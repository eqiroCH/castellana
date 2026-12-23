"""car.py <photo dir> <mask dir> <out dir> <id ...>: listing photo -> two transparent pictures
  <id>.png        for the dark stage: car + its shadow + its mirror image in the slate
  <id>-klein.png  for the row below: car + soft shadow
The car itself is only scaled and lightly sharpened, never recoloured or retouched. Shadow and mirror image are built
from its own outline. Units as in showroom-3d/stage.py: car centred on x = 1000, front tyre on y = 806; the layer covers
x 460..1540 and y 270..900 of the 2400 x 900 stage. The same numbers stand in globals.css under «Bestand»."""
import os, sys
import cv2, numpy as np
from pymatting import estimate_foreground_ml

K, BOX, CX, BASE = 1.5, (460, 270, 1540, 900), 1000, 806
SMALL = (515, 285, 1485, 855)                              # part of the stage that goes into the small picture
# Width of the car on the stage. A long saloon needs more, an old 911 less, otherwise 900 is right.
WIDTH = {"21038651": 905, "20799277": 890, "20973159": 940, "20964694": 890, "20546699": 900, "11986512": 910, "20575836": 850, "20244590": 930}


def lin(a): return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
def srgb(a): a = np.clip(a, 0, 1); return np.where(a <= .0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - .055)
def over(c1, a1, c0, a0): a = a1 + a0 * (1 - a1); return (c1 * a1[..., None] + c0 * (a0 * (1 - a1))[..., None]) / np.maximum(a, 1e-6)[..., None], a


def cutout(photo, mask):
    """colour with the old background removed from the edge pixels, and alpha"""
    img = cv2.imread(photo)[..., ::-1].astype(np.float64) / 255; a = cv2.imread(mask, 0).astype(np.float64) / 255
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > .35).astype(np.uint8)); keep = lab == 1 + st[1:, 4].argmax()
    a = np.where(cv2.dilate(keep.astype(np.uint8), np.ones((5, 5))) > 0, a, 0); a = np.clip((a - .06) / .90, 0, 1)
    return estimate_foreground_ml(img, a), a


def place(fg, a, width):
    """the car in the size and at the place of the stage"""
    b = a > .5; xs = np.where(b.any(0))[0]; ys = np.where(b.any(1))[0]; W, H = round((BOX[2] - BOX[0]) * K), round((BOX[3] - BOX[1]) * K)
    s = width * K / (xs[-1] - xs[0]); M = np.array([[s, 0, (CX - BOX[0]) * K - s * (xs[0] + xs[-1]) / 2], [0, s, (BASE - BOX[1]) * K - s * ys[-1]]])
    C = np.clip(cv2.warpAffine(fg, M, (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE), 0, 1); A = np.clip(cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_CUBIC), 0, 1)
    return np.clip(C + (C - cv2.GaussianBlur(C, (0, 0), 1.6)) * .45, 0, 1), A


def ground(b):
    """The line on which the car meets the floor: a string from tyre to tyre to bumper, running on flat beyond both ends.
    Also returns where the car touches the floor first and last."""
    H, W = b.shape; cols = np.where(b.any(0))[0]; yb = H - 1 - b[::-1].argmax(0); hull = []
    for x in cols:
        p = (x, yb[x])
        while len(hull) > 1 and (hull[-1][0] - hull[-2][0]) * (p[1] - hull[-2][1]) - (hull[-1][1] - hull[-2][1]) * (p[0] - hull[-2][0]) >= 0: hull.pop()
        hull.append(p)
    hull = np.array(hull, float); sl = np.diff(hull[:, 1]) / np.maximum(np.diff(hull[:, 0]), 1); lo, hi = 0, len(hull) - 1
    while sl[lo] > .75: lo += 1                            # steep pieces run up to the bumper corner, not along the floor
    while sl[hi - 1] < -.95: hi -= 1
    x, y = hull[lo:hi + 1, 0], hull[lo:hi + 1, 1]; X = np.arange(W); g = np.interp(X, x, y)
    g = np.where(X < x[0], y[0] - (x[0] - X) * .10, g); g = np.where(X > x[-1], y[-1] - (X - x[-1]) * .45, g)
    return g.astype(np.float32), x[0], x[-1]


def layers(C, A, reflect=.34):
    """-> (dark stage, light row), both straight RGBA in sRGB"""
    H, W = A.shape; b = A > .5; g, x0, x1 = ground(b); Y = np.arange(H, dtype=np.float32)[:, None]; X = np.arange(W, dtype=np.float32); car_h = np.ptp(np.where(b.any(1))[0])
    blur = lambda m, s: cv2.GaussianBlur(m, (0, 0), s * K); shift = lambda m, d: cv2.warpAffine(m, np.float32([[1, 0, 0], [0, 1, d * K]]), (W, H))
    # the shadow runs out softly under both overhangs
    ease = lambda t: (lambda q: q * q * (3 - 2 * q))(np.clip(t, 0, 1)); ends = lambda a, b: (ease((X - x0) / (a * K) + 1) * ease((x1 - X) / (b * K) + 1))[None]
    f = ((Y <= g[None]) & (Y > g[None] - car_h * .17)).astype(np.float32) * ends(80, 60)
    sh = 1 - (1 - .82 * blur(shift(f, 2), 3.2)) * (1 - .60 * blur(shift(f, 6), 13)) * (1 - .48 * blur(shift(f, 14), 40))
    sh = np.clip(sh * np.clip((Y - (g[None] - car_h * .30)) / (car_h * .16), 0, 1), 0, .97)
    # mirror image, softer and weaker with the distance
    mx = np.repeat(X[None], H, 0); my = (2 * g[None] - Y).astype(np.float32); d = np.maximum(Y - g[None], 0)
    RA = cv2.remap(A.astype(np.float32), mx, my, cv2.INTER_LINEAR); RC = cv2.remap(lin(C).astype(np.float32), mx, my, cv2.INTER_LINEAR)
    RA = np.where(Y > g[None], RA, 0) * ends(60, 60) * np.exp(-d / (88 * K)); soft = lambda m: cv2.GaussianBlur(m.astype(np.float32), (0, 0), sigmaX=2.6 * K, sigmaY=5.5 * K)
    RP = soft(RC * RA[..., None]); RQ = soft(RA); RC = RP / np.maximum(RQ, 1e-4)[..., None]; lum = RC @ np.array([.2126, .7152, .0722], np.float32); RQ = RQ * reflect * (1 - .45 * np.clip(lum, 0, 1))
    # nothing but the car itself may touch the frame of the picture
    def done(c, a, box=BOX, m=30):
        l, t, r, b = ((box[0] - BOX[0]) * K, (box[1] - BOX[1]) * K, (box[2] - BOX[0]) * K - 1, (box[3] - BOX[1]) * K - 1)
        fade = ease((X - l) / (m * K))[None] * ease((r - X) / (m * K))[None] * ease((b - Y) / (26 * K)); return np.dstack([np.clip(c, 0, 1), np.clip(np.where(A > .02, a, a * fade), 0, 1)])
    black = np.zeros((H, W, 3)); return done(*over(C, A, *over(srgb(RC), RQ, black, sh))), done(*over(C, A, black, sh * .62), SMALL, 22)


def save(path, o): cv2.imwrite(path, (o[..., [2, 1, 0, 3]] * 255).round().astype(np.uint8))


if __name__ == "__main__":
    photos, masks, out, *ids = sys.argv[1:]; os.makedirs(out, exist_ok=True)
    for i in ids:
        dark, light = layers(*place(*cutout(f"{photos}/{i}.jpg", f"{masks}/{i}.png"), WIDTH.get(i, 900))); save(f"{out}/{i}.png", dark)
        x0, y0, x1, y1 = (round(v * K) for v in (SMALL[0] - BOX[0], SMALL[1] - BOX[1], SMALL[2] - BOX[0], SMALL[3] - BOX[1])); save(f"{out}/{i}-klein.png", light[y0:y1, x0:x1]); print(i, "done", flush=True)
