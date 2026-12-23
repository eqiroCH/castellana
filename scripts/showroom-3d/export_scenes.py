"""export_scenes.py <outdir> <scene>...   scene = bay | yard | yard-box | skin-a..c, skin-w | stand | cover-desk | cover-mob | wheel
Raw light layers -> graded PNG masters. Dark scenes that sit on the slate surface of the page are screened over the
page colour, so an unlit corner is exactly the page and no picture edge shows."""
import sys
from grade import *
from grade import _aux, _filter
from faders import BAY, SKIN, YARD, YARD_OFF
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
SLATE = np.array([0x15, 0x19, 0x1b], np.float32) / 255


def smooth(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)


def save(lin, name, top=0.0, bottom=0.0, sides=(0, 0), below=0.0, screen=False, exposure=0.0, seed=7, crop=None):
    from PIL import Image
    a = view_transform(np.maximum(lin, 0), exposure); h, w = a.shape[:2]; y = np.linspace(0, 1, h, dtype=np.float32)
    if screen: a = SLATE + a * (1 - SLATE)
    t = np.zeros(h, np.float32)
    if top: t = np.maximum(t, 1 - smooth(y / top))
    if bottom: t = np.maximum(t, smooth((y - 1 + bottom) / bottom))
    x = np.linspace(0, 1, w, dtype=np.float32); q = np.zeros(w, np.float32)
    if sides[0]: q = np.maximum(q, 1 - smooth(x / sides[0]))
    if sides[1]: q = np.maximum(q, smooth((x - 1 + sides[1]) / sides[1]))
    q = (1 - q)[None] * (smooth((y - below) / .02)[:, None] if below else 1) + (1 - smooth((y - below) / .02)[:, None] if below else 0)   # sides fade below this line only
    t = 1 - (1 - t)[:, None] * q
    a = a * (1 - t)[..., None] + SLATE * t[..., None]
    rng = np.random.default_rng(seed)
    a = a + rng.standard_normal((h, w, 1), np.float32) * .55 / 255 + (rng.random((h, w, 3), np.float32) - .5) / 255
    if crop: a = a[:, round(crop[0] * w):round(crop[1] * w)]
    Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(f"{out}/{name}.png", compress_level=1); print("EXPORT", name, a.shape, flush=True)


def layers(npz): L = load(npz); return L, _aux(L["_alb"], b"albedo"), _aux(L["_nor"], b"normal")


def nosky(L):
    """the plain sky seen through the slits between the containers turns black"""
    f = L["fill"]; L["fill"] = np.where(np.all(np.abs(f - np.array([.031, .039, .05], np.float32)) < 6e-4, axis=-1, keepdims=True), 0, f); return L


def level(a):
    """container end for the tiles: the sheet gets one even tone from top to bottom, so its pieces fit together at any height (see scripts/export-renders.mjs)"""
    h = a.shape[0]; e = 130; k = np.hanning(33); row = np.convolve(np.pad(a[:, 120:-120].mean((1, 2)), 16, "edge"), k / k.sum(), "valid"); tone = row[h // 2 - 60:h // 2 + 60].mean(); g = np.ones(h, np.float32)
    g[e:h - e] = tone / row[e:h - e]; g[:e] = 1 + (g[e] - 1) * smooth((np.arange(e) - 50) / (e - 50)); g[h - e:] = 1 + (g[h - e - 1] - 1) * smooth((e - 50 - np.arange(e)) / (e - 50)); return a * g[:, None, None]


for s in sys.argv[2:]:
    if s == "bay":
        L, alb, nor = layers("stage.npz")
        # above the bonnet the strip dims away to the right, that is where the data sheet stands
        x = np.linspace(0, 2400, L["glow"].shape[1], dtype=np.float32)
        for g in ("glow", "glowr"): L[g] = L[g] * (1 - .96 * smooth((x - 1150) / 420))[None, :, None]
        lin = _filter(mix(L, BAY), alb, nor, clean=True); look = dict(top=.34, sides=(.16, .16), screen=True)
        save(lin, "bay-desk", **look); save(lin, "bay-mob", crop=(400 / 2400, 1600 / 2400), **look)
    if s == "yard":       # whole wall; -aus = the same with the lights in the box still off
        L, alb, nor = layers("yard_wall.npz"); nosky(L); look = dict(top=.07, bottom=.085, sides=(.05, .05), screen=True)
        lin = _filter(mix(L, YARD), alb, nor, clean=True); save(lin, "yard", **look); h, w = lin.shape[:2]
        save(lin[round(.467 * h):, round(.304 * w):round(.971 * w)], "yard-hero", bottom=.16, screen=True)   # the lower row alone, for /import/
        save(_filter(mix(L, YARD_OFF), alb, nor, clean=True), "yard-aus", **look)
    if s == "yard-box":   # the open container alone, for phones
        L, alb, nor = layers("yard_box.npz"); nosky(L); look = dict(bottom=.07, sides=(.14, .14), below=.868, screen=True)
        save(_filter(mix(L, YARD), alb, nor, clean=True), "yard-box", **look); save(_filter(mix(L, YARD_OFF), alb, nor, clean=True), "yard-box-aus", **look)
    if s.startswith("skin"):
        L, alb, nor = layers("yard_" + s.replace("-", "_") + ".npz"); save(level(_filter(mix(L, SKIN), alb, nor, clean=True)), s, screen=True, exposure=.45 * s.endswith("w"))
    if s == "stand":
        L, alb, nor = layers("stand.npz")
        # the acrylic in front of the sheet adds an even haze: take it out, so black print is black again
        from PIL import Image, ImageDraw
        n = L["nose"]; m = Image.new("L", (n.shape[1], n.shape[0])); q = n.shape[1] / 1440; ImageDraw.Draw(m).polygon([(x * q, y * q) for x, y in ((222, 673), (499, 673), (461, 1068), (162, 1060))], fill=1); on = np.asarray(m) > 0
        haze = np.percentile(n[on], .5, axis=0); paper = np.percentile(n[on], 80, axis=0); print("haze", haze, "paper", paper)
        L["nose"] = np.where(on[..., None], np.clip(n - .90 * haze, 0, None) * paper / (paper - .90 * haze), n)
        save(_filter(mix(L, dict(key=.42, wash=(.95, .86, .75), nose=.62, rim=.45, fill=1.2)), alb, nor, clean=True), "stand")
    if s.startswith("cover"):
        L, alb, nor = layers(s.replace("-", "_") + ".npz")
        save(_filter(mix(L, dict(key=.85, rim=.9, nose=.35, flank=.5, wash=(.30, .27, .23), fill=1.2)), alb, nor, clean=True), s, bottom=.20, screen=True, exposure=.15)
    if s == "wheel":
        from PIL import Image
        Image.open("final_wheel.png").convert("RGB").save(f"{out}/wheel.png"); print("EXPORT wheel")
