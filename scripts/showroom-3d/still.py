"""still.py <view> <w> <h> <spp> <outdir> <paint|empty>[,<paint>...]   first paint = full frame, the rest only the car region"""
import sys
from hero import *
import mix as M
view, w, h, spp, out, names = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5], sys.argv[6].split(",")
os.makedirs(out, exist_ok=True)
sc, c, v = build(view, "gruen")
camera(v["cam"], v["aim"], v["lens"], w, h)
REGION = {"desk": (0.35, 0.985, 0.0, 0.60), "mob": (0.0, 1.0, 0.0, 0.47)}   # x0 x1 y0 y1 (from the bottom)
for n in names:
    npz = os.path.join(out, f"{view}_{n}.npz")
    if os.path.exists(npz): print("skip", npz); continue
    hide = n == "empty"
    for o in sc.objects:
        r = o
        while r.parent: r = r.parent
        if r == c.root: o.hide_render = hide
    if not hide: set_paint(c, n)
    full = hide or n == "gruen"
    sc.render.use_border = not full; sc.render.use_crop_to_border = False
    if not full: sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = REGION[view]
    exr = os.path.abspath(npz.replace(".npz", ".exr"))
    render_exr(exr, spp, thresh=0.025, bounces=7)
    M.pack(exr)
print("STILLS DONE", view, flush=True)
