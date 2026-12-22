"""export_scenes.py <outdir> <scene>...   scene = stand | import | cover-desk | cover-mob | wheel
Raw light layers -> graded PNG masters. Dark scenes that sit on the slate surface of the page are screened over the
page colour, so an unlit corner is exactly the page and no picture edge shows."""
import sys
from grade import *
from grade import _aux, _filter
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
SLATE = np.array([0x15, 0x19, 0x1b], np.float32) / 255


def smooth(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)


def save(lin, name, top=0.0, bottom=0.0, screen=False, exposure=0.0, seed=7):
    from PIL import Image
    a = view_transform(np.maximum(lin, 0), exposure); h, w = a.shape[:2]; y = np.linspace(0, 1, h, dtype=np.float32)
    if screen: a = SLATE + a * (1 - SLATE)
    t = np.zeros(h, np.float32)
    if top: t = np.maximum(t, 1 - smooth(y / top))
    if bottom: t = np.maximum(t, smooth((y - 1 + bottom) / bottom))
    a = a * (1 - t)[:, None, None] + SLATE * t[:, None, None]
    rng = np.random.default_rng(seed)
    a = a + rng.standard_normal((h, w, 1), np.float32) * .55 / 255 + (rng.random((h, w, 3), np.float32) - .5) / 255
    Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(f"{out}/{name}.png", compress_level=1); print("EXPORT", name, a.shape, flush=True)


def layers(npz): L = load(npz); return L, _aux(L["_alb"], b"albedo"), _aux(L["_nor"], b"normal")


for s in sys.argv[2:]:
    if s == "stand":
        L, alb, nor = layers("stand.npz")
        # the acrylic in front of the sheet adds an even haze: take it out, so black print is black again
        from PIL import Image, ImageDraw
        n = L["nose"]; m = Image.new("L", (n.shape[1], n.shape[0])); q = n.shape[1] / 1440; ImageDraw.Draw(m).polygon([(x * q, y * q) for x, y in ((222, 673), (499, 673), (461, 1068), (162, 1060))], fill=1); on = np.asarray(m) > 0
        haze = np.percentile(n[on], .5, axis=0); paper = np.percentile(n[on], 80, axis=0); print("haze", haze, "paper", paper)
        L["nose"] = np.where(on[..., None], np.clip(n - .90 * haze, 0, None) * paper / (paper - .90 * haze), n)
        save(_filter(mix(L, dict(key=.42, wash=(.95, .86, .75), nose=.62, rim=.45, fill=1.2)), alb, nor, clean=True), "stand")
    if s == "import":
        L, alb, nor = layers("imp.npz")
        for k in range(1, 7):
            f = {f"s{i}": (1.18 if i == k else .80) for i in range(1, k + 1)} if k < 6 else {f"s{i}": 1.0 for i in range(1, 7)}
            f.update(fill=1.0, head=1.0 if k == 6 else 0.0, beam=.5 if k == 6 else 0.0)
            save(_filter(mix(L, f), alb, nor, clean=True), f"import-{k}", top=.17, bottom=.10, screen=True, seed=7)
    if s.startswith("cover"):
        L, alb, nor = layers(s.replace("-", "_") + ".npz")
        save(_filter(mix(L, dict(key=.85, rim=.9, nose=.35, flank=.5, wash=(.30, .27, .23), fill=1.2)), alb, nor, clean=True), s, bottom=.20, screen=True, exposure=.15)
    if s == "wheel":
        from PIL import Image
        Image.open("final_wheel.png").convert("RGB").save(f"{out}/wheel.png"); print("EXPORT wheel")
