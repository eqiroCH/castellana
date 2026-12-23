"""flat.py <photo> <mask> <out.png> [--shadow] [--grey]: a photo without its background, in its own resolution
--shadow  car seen from the side on a dark floor: soft shadow and mirror image below the tyres, built from its outline
--grey    black and white
--edge    fades the first 26 px where the photo itself cuts someone off at the left
Nothing else is changed: no scaling, no retouching."""
import sys
import cv2, numpy as np
from car import cutout, lin, over, srgb

photo, mask, out = sys.argv[1:4]; C, A = cutout(photo, mask)
if "--grey" in sys.argv: C = np.repeat((C @ np.array([.30, .59, .11]))[..., None], 3, 2)
if "--edge" in sys.argv: t = np.clip(np.arange(A.shape[1]) / 26, 0, 1); A = A * (t * t * (3 - 2 * t))[None]
if "--shadow" in sys.argv:
    pad = 60; H, W = A.shape; C = cv2.copyMakeBorder(C, 0, pad, 0, 0, cv2.BORDER_REPLICATE); A = cv2.copyMakeBorder(A, 0, pad, 0, 0, cv2.BORDER_CONSTANT, value=0); H += pad
    b = A > .5; ys = H - 1 - b[::-1].argmax(0); cols = np.where(b.any(0))[0]; half = (cols[0] + cols[-1]) // 2
    l = cols[0] + ys[cols[0]:half].argmax(); r = half + ys[half:cols[-1]].argmax()              # lowest point of the rear and the front tyre
    X, Y = np.arange(W, dtype=np.float32)[None], np.arange(H, dtype=np.float32)[:, None]; g = np.interp(X[0], [l, r], [ys[l], ys[r]]).astype(np.float32)[None]
    ease = lambda t: (lambda q: q * q * (3 - 2 * q))(np.clip(t, 0, 1)); ends = ease((X - cols[0]) / 70) * ease((cols[-1] - X) / 70); blur = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
    under = ((Y > g - 26) & (Y <= g + 1)) * ends; tyre = sum(np.exp(-((X - x) / 46) ** 2) * np.exp(-((Y - g - 1) / 5) ** 2) for x in (l, r))
    sh = 1 - (1 - .85 * blur(under, 5)) * (1 - .55 * blur(under, 16)) * (1 - .9 * tyre)
    mx = np.repeat(X, H, 0).astype(np.float32); my = (2 * g - Y).astype(np.float32); d = np.maximum(Y - g, 0)
    RA = np.where(Y > g, cv2.remap(A.astype(np.float32), mx, my, cv2.INTER_LINEAR), 0) * np.exp(-d / 26) * ends; RC = cv2.remap(lin(C).astype(np.float32), mx, my, cv2.INTER_LINEAR)
    RQ = blur(RA, 3); RC = blur(RC * RA[..., None], 3) / np.maximum(RQ, 1e-4)[..., None]
    fade = ease((H - 2 - Y) / 30); C, A = over(C, A, *over(srgb(RC), RQ * .30, np.zeros_like(C), sh)); A = np.where(Y > g, A * fade, A); print("ground", int(ys[l]), int(ys[r]))
a = np.where(A.max(1) > .01)[0]; k = np.where(A.max(0) > .01)[0]; box = (k[0], a[0], k[-1] + 1, a[-1] + 1); o = np.dstack([C, A])[box[1]:box[3], box[0]:box[2]]
cv2.imwrite(out, (np.clip(o[..., [2, 1, 0, 3]], 0, 1) * 255).round().astype(np.uint8)); print(out, o.shape[1], "x", o.shape[0], "from", box)
