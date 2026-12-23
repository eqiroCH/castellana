"""cover.py <view> <w> <h> <spp> <out.npz>  the covered car"""
import sys
from rig import *
import numpy as np, mix as M
view, w, h, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
V = {"desk": dict(car=(-1.55, .5), rot=50, cam=(1.2, -9.4, .92), aim=(.22, .6, 1.00), lens=47),
     "mob": dict(car=(0.0, .5), rot=42, cam=(1.0, -9.8, .95), aim=(0.0, .6, 1.10), lens=66)}[view]
sc = reset(); build_room(sign_x=None, col_l=-9, col_r=9, height=6.5)
z = np.load("cloth.npz"); me = bpy.data.meshes.new("cloth"); me.from_pydata(z["co"].tolist(), [], z["fa"].tolist())
o = bpy.data.objects.new("cloth", me); link(o)
sm = o.modifiers.new("sm", "SMOOTH"); sm.iterations = 2; sm.factor = .5
ss = o.modifiers.new("ss", "SUBSURF"); ss.levels = ss.render_levels = 1
so = o.modifiers.new("so", "SOLIDIFY"); so.thickness = .004
for p in me.polygons: p.use_smooth = True
f = mat("fabric", **{"Base Color": (.155, .158, .165, 1), "Roughness": .62, "Sheen Weight": .55, "Sheen Roughness": .35, "Specular IOR Level": .3})
nt = f.node_tree; tc = nt.nodes.new("ShaderNodeTexCoord"); wv = nt.nodes.new("ShaderNodeTexNoise"); wv.inputs["Scale"].default_value = 420; nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .12; bp.inputs["Distance"].default_value = .002; nt.links.new(wv.outputs[0], bp.inputs["Height"]); nt.links.new(bp.outputs[0], nt.nodes["Principled BSDF"].inputs["Normal"])
me.materials.append(f)
o.location = (*V["car"], 0); o.rotation_euler = (0, 0, R(V["rot"]))
cx, cy = V["car"]; fwd = Vector((math.sin(R(V["rot"])), -math.cos(R(V["rot"])), 0)); side = Vector((-fwd.y, fwd.x, 0)); side = side if side.y < 0 else -side
k = area("key", (cx - .2, cy + .2, 3.4), (cx, cy, .3), .5, 5.4, 330, (1, .975, .94), group="key"); k.rotation_euler = (R(6), R(8), R(V["rot"]))
p = Vector((cx, cy, 0)) - side * 2.6 + Vector((0, 0, 2.8)); r = area("rim", p, (cx, cy, .7), 5.5, .4, 300, (.94, .97, 1), group="rim")
p = Vector((cx, cy, 0)) + fwd * 5.2 + side * 1.2 + Vector((0, 0, 1.8)); n = area("nose", p, Vector((cx, cy, .5)) + fwd * 1.2, 2.2, .4, 60, (.94, .97, 1), group="nose")
p = Vector((cx, cy, 0)) + side * 4.6 + fwd * .4 + Vector((0, 0, 2.3)); fl = area('flank', p, (cx, cy, .55), 4.2, .5, 70, (.94, .97, 1), group='flank')
exclude_room(k, n, fl); exclude_room(r, floor=True)
for x in (cx - 1.7, cx, cx + 1.7):
    twin_spot(x, WALL_Y - .42, 5.8, (x, WALL_Y - .06, .6), 190, "wash", size=52, blend=1.0)
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.70, .83, 1, 1); bg.inputs[1].default_value = .025; sc.world.lightgroup = "fill"
camera(V["cam"], V["aim"], V["lens"], w, h)
exr = os.path.abspath(out.replace(".npz", ".exr")); render_exr(exr, spp, thresh=.04, bounces=6); M.pack(exr)
M.develop(M.finish(M.load(out), dict(key=.85, rim=.9, nose=.35, flank=.5, wash=(.30, .27, .23), fill=1.2)), os.path.abspath(out.replace(".npz", ".png")))
