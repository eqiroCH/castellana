"""film.py <view> <w> <h> <spp> <outdir> [first] [last] [step]  -> one npz with clean light groups per frame"""
import sys
from hero import *
from drive import path, FPS, FRAMES
import mix as M

view, w, h, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
first = int(sys.argv[6]) if len(sys.argv) > 6 else 0; last = int(sys.argv[7]) if len(sys.argv) > 7 else FRAMES - 1; step = int(sys.argv[8]) if len(sys.argv) > 8 else 1
os.makedirs(out, exist_ok=True)
sc, c, v = build(view, "gruen")
cam = camera(v["cam"], v["aim"], v["lens"], w, h)

# merge lights that share a cue, premultiplied with the faders of the still
from faders import NIGHT, CUE
for o in sc.objects:
    g = o.lightgroup
    if not g: continue
    k = NIGHT.get(g, 0)
    if g in ("day",): o.hide_render = True; continue
    if o.type == "LIGHT":
        gain = k if hasattr(k, "__len__") else (k, k, k); m = max(gain)
        o.data.energy *= m; o.data.color = tuple(a * b / m for a, b in zip(o.data.color, gain))
    o.lightgroup = CUE.get(g, g)
for m in bpy.data.materials:      # emissive meshes: same premultiplication
    if m.name.startswith("lens_") or m.name in ("led", "drl", "drlbar"):
        e = [n for n in m.node_tree.nodes if n.type == "EMISSION"]
        if not e: continue
        e = e[0]
        g = {"led": "sign", "drl": "head", "drlbar": "head"}.get(m.name) or m.name[5:]
        k = NIGHT.get(g, 0); k = max(k) if hasattr(k, "__len__") else k; e.inputs[1].default_value *= k
bpy.data.materials["square"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value *= NIGHT["sign"]
sc.world.node_tree.nodes["Background"].inputs[1].default_value *= NIGHT["fill"]
vl = bpy.context.view_layer
for g in list(vl.lightgroups):
    if g.name not in set(CUE.values()): vl.lightgroups.remove(g)

P, dmax, D = path(v["car"], v["rot"], c.wheel_y[0] if c.wheel_y[0] < 0 else c.wheel_y[1], c.wheel_y[1] if c.wheel_y[1] > 0 else c.wheel_y[0], v["start"], turn_len=v.get("turn", 2.9), **v.get("drive", {}))
print("steer max %.1f deg, distance %.2f m, v0 %.1f km/h" % (dmax, D, P[0]["v"] * 3.6), flush=True)
sc.render.fps = FPS; sc.frame_start, sc.frame_end = 0, FRAMES - 1
for f in range(-1, FRAMES + 1):
    q = P[min(max(f, 0), FRAMES - 1)]
    c.root.location = (*q["loc"], 0); c.root.rotation_euler = (0, 0, q["rot"])
    c.root.keyframe_insert("location", frame=f); c.root.keyframe_insert("rotation_euler", frame=f)
    c.body.rotation_euler = (R(0.95) * q["dive"], 0, 0); c.body.location = (0, 0, -0.006 * q["dive"])
    c.body.keyframe_insert("rotation_euler", frame=f); c.body.keyframe_insert("location", frame=f)
    for st, sp in zip(c.steer, c.spin):
        if st.location.y < 0: st.rotation_euler = (0, 0, q["steer"]); st.keyframe_insert("rotation_euler", frame=f)
        sp.rotation_euler = (-q["dist"] / c.wheel_r * -1, 0, 0); sp.keyframe_insert("rotation_euler", frame=f)
for a in bpy.data.actions:
    for layer in getattr(a, "layers", []):
        for strip in layer.strips:
            for bag in strip.channelbags:
                for fc in bag.fcurves:
                    for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.5
for o in sc.objects:
    if o.parent in c.spin: o.cycles.motion_steps = 3

for f in range(first, last + 1, step):
    npz = os.path.join(out, f"{f:03d}.npz")
    if os.path.exists(npz): continue
    sc.frame_set(f)
    sc.render.use_motion_blur = f < FRAMES - 1
    exr = os.path.abspath(os.path.join(out, f"{f:03d}.exr"))
    render_exr(exr, spp, thresh=0.07, bounces=5)
    M.pack(exr)
print("FILM DONE", view, flush=True)
