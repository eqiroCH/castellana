"""export_still.py <view> <paint|empty>[,<paint>] <outdir> -> <view>-<paint|leer>-nacht.png and -tag.png"""
import sys
from grade import *
from grade import _aux, _filter
from faders import NIGHT, DAY
from pool import pool
view, paints, out = sys.argv[1], sys.argv[2].split(","), sys.argv[3]; os.makedirs(out, exist_ok=True)
REGION = {"desk": (0.35, 0.985, 0.0, 0.60), "mob": (0.0, 1.0, 0.0, 0.47)}
base = load(f"stills/{view}_gruen.npz"); h, w = base["_alb"].shape[:2]


def region_mask(f=24):
    x0, x1, y0, y1 = REGION[view]; X0, X1, Y0, Y1 = round(x0 * w), round(x1 * w), h - round(y1 * h), h - round(y0 * h)
    x, y = np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)
    mx = np.minimum(np.clip((x - X0 - 3) / f, 0, 1) if X0 > 0 else 1, np.clip((X1 - 4 - x) / f, 0, 1) if X1 < w else 1) * ((x >= X0) & (x < X1))
    my = np.minimum(np.clip((y - Y0 - 3) / f, 0, 1) if Y0 > 0 else 1, np.clip((Y1 - 4 - y) / f, 0, 1) if Y1 < h else 1) * ((y >= Y0) & (y < Y1))
    return (my[:, None] * mx[None, :])[..., None].astype(np.float32)


# By day the glossy flank mirrors the bright front of the room and swallows the lettering. The day light on painted
# panels is turned down per colour (same panels in every version, found by the albedo of the green car).
PANEL = {"gruen": .25, "schwarz": .22, "dunkelblau": .22, "castellana-rot": .2, "silbergrau": .7, "weiss": 1.0}
_a = base["_alb"]; _g = np.clip((_a[..., 1:2] / np.maximum(_a[..., 0:1], 1e-4) - 1.10) / .12, 0, 1) * region_mask(8)
from PIL import Image, ImageFilter
# The green albedo misses the roof (seen at a grazing angle it turns grey), so above the foot of the wall the painted
# panels are where the red and the green car differ at all.
_d = np.abs(load(f"stills/{view}_castellana-rot.npz")["_alb"] - _a).max(-1); _d[round({"desk": .74, "mob": .70}[view] * h):] = 0
_g = np.maximum(_g[..., 0], np.clip((_d - .02) / .05, 0, 1) * region_mask(6)[..., 0])
# whole car incl. glass for the composite: every trace of difference, 2 px wider, holes closed
_c = np.asarray(Image.fromarray(((_d * region_mask(6)[..., 0]) > .004).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(5))) > 0
_run = np.maximum.accumulate
_c = _run(_c, 1) & _run(_c[:, ::-1], 1)[:, ::-1] & _run(_c, 0) & _run(_c[::-1], 0)[::-1]
car = (np.asarray(Image.fromarray(_c.astype(np.uint8) * 255).filter(ImageFilter.GaussianBlur(1)), np.float32) / 255)[..., None]
panels = (np.asarray(Image.fromarray((_g * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)), np.float32) / 255)[..., None]


def wall_falloff():
    """1 at the car, dying away with the distance on the wall behind it (on the floor always 1: that is the mirror image)"""
    q = 16; c = np.asarray(Image.fromarray((car[..., 0] * 255).astype(np.uint8)).resize((w // q, h // q), Image.BOX)) > 127
    ys, xs = np.nonzero(c); gy, gx = np.mgrid[0:c.shape[0], 0:c.shape[1]]
    d = np.sqrt(((gy[..., None] - ys) ** 2 + (gx[..., None] - xs) ** 2).min(-1)).astype(np.float32) * q
    f = np.asarray(Image.fromarray(np.exp(-(d / (.10 * w)) ** 2)).resize((w, h), Image.BICUBIC))
    up = np.clip((({"desk": .745, "mob": .70}[view] * h) - np.arange(h, dtype=np.float32)) / (.03 * h), 0, 1)[:, None]
    return 1 - up * (1 - f)


# the lettering on the door, as fractions of the picture (x0, x1, y0, y1)
SCRIPT = {"desk": (.7215, .8600, .704, .768), "mob": (.6165, .7970, .736, .782)}[view]


def script_day(alb, paint):
    """How much of the day light stays on the lettering. The daylit room washes out dark letters on light paint and turns
    the red square pink, so both keep only a little of it."""
    out = np.ones((h, w, 1), np.float32); x0, x1, y0, y1 = SCRIPT; sl = np.s_[round(y0 * h):round(y1 * h), round(x0 * w):round(x1 * w)]
    a = alb[sl]; red = np.clip((a[..., 0:1] / np.maximum(a[..., 1:2], 1e-3) - 2.4) / 2, 0, 1) if paint != "castellana-rot" else 0
    if paint in ("weiss", "silbergrau"): g = np.median(a[..., 1]); out[sl] = 1 - .90 * np.clip((g - a[..., 1:2]) / (g - .02), 0, 1)
    else: out[sl] = 1 - .75 * red
    return out


def soft_mask(ramp):
    """1 on painted panels, elsewhere rising from the border of the re-rendered window: the colour that the car throws
    on wall and floor fades out instead of ending in a straight edge"""
    x0, x1, y0, y1 = REGION[view]; X0, X1, Y0, Y1 = round(x0 * w), round(x1 * w), h - round(y1 * h), h - round(y0 * h)
    x, y = np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32); inf = np.full(1, 1e9, np.float32)
    dx = np.minimum(x - X0 - 4 if X0 > 0 else inf, X1 - 5 - x if X1 < w else inf); dy = np.minimum(y - Y0 - 4 if Y0 > 0 else inf, Y1 - 5 - y if Y1 < h else inf)
    ax, ay = (np.clip(d / ramp, 0, 1) for d in (np.broadcast_to(dx, (w,)), np.broadcast_to(dy, (h,))))
    s = lambda t: t * t * (3 - 2 * t)
    soft = s(ay)[:, None] * s(ax)[None, :] * wall_falloff()
    return np.maximum(np.maximum(soft[..., None], panels * region_mask(6)), car).astype(np.float32)


for p in paints:
    empty = p == "empty"
    if p == "gruen": L = base
    elif empty: L = load(f"stills/{view}_empty.npz")
    else:
        r = load(f"stills/{view}_{p}.npz"); m = soft_mask(.09 * w if view == "desk" else .14 * w)
        L = {k: base[k] * (1 - m) + (r[k] if k in r else 0) * m for k in base}
    alb, nor = _aux(L["_alb"], b"albedo"), _aux(L["_nor"], b"normal")
    for name, f, sq in (("nacht", NIGHT, (2.9, 2.6, 2.6)), ("tag", DAY, (1.15, 1.0, 1.0))):
        l = dict(L)
        if empty:                                           # the light over the free spot, framed in the size of a car
            floor, wall = pool(view, w, h); a, b, c = (.35, 10, 7) if name == "nacht" else (.6, 4, 0); l["key"] = L["key"] * (a + b * floor + c * wall)
        elif name == "tag": l["day"] = L["day"] * (1 - panels * (1 - PANEL[p])) * script_day(L["_alb"], p)
        lin = _filter(mix(l, f), alb, nor, clean=True); lin = boost_square(np.maximum(lin, 0), view, sq); t = None
        if view == "mob": lin, t = falloff(lin, .86 if empty else .80)
        finish_png(lin, os.path.abspath(f"{out}/{view}-{'leer' if empty else p}-{name}.png"), t=t)
    print("EXPORT", view, p, flush=True)
