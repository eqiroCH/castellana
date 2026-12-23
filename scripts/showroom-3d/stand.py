"""stand.py <w> <h> <spp> <out.npz>  the free spot: lit empty floor, in front of it the price stand with a blank data sheet"""
import sys
from rig import *
import mix as M
w, h, spp, out = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
sc = reset(); build_room(sign_x=None, col_l=-4.1, col_r=9, height=8.5)
steel = mat("steel", **{"Base Color": (.018, .019, .021, 1), "Metallic": .9, "Roughness": .34})
SX, SY = -.14, -1.75
box("base", SX - .17, SX + .17, SY - .12, SY + .12, 0, .010, steel, .003)
box("pole", SX - .011, SX + .011, SY - .011, SY + .011, .01, 1.06, steel, .003)
# tilted plate with the sheet
PW, PH, T = .315, .445, R(62)          # 90 = upright
up = Vector((0, math.cos(T), math.sin(T))); nrm = Vector((0, -math.sin(T), math.cos(T))); c0 = Vector((SX, SY - .02, 1.20))
yaw = Matrix.Rotation(R(-4), 3, "Z")
def P(u, v, d): return tuple(c0 + yaw @ (Vector((u, 0, 0)) + up * v + nrm * d))
def slab(name, hw, hh, d0, d1, m):
    pts = [P(x, y, d) for d in (d0, d1) for y in (-hh, hh) for x in (-hw, hw)]
    me = bpy.data.meshes.new(name); me.from_pydata(pts, [], [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)])
    o = bpy.data.objects.new(name, me); link(o); me.materials.append(m); b = o.modifiers.new("b", "BEVEL"); b.width = .002; b.segments = 2; return o
slab("plate", PW / 2, PH / 2, -.006, 0, steel)
sw, sh = .297 / 2, .420 / 2
me = bpy.data.meshes.new("sheet"); me.from_pydata([P(-sw, -sh, .0012), P(sw, -sh, .0012), P(sw, sh, .0012), P(-sw, sh, .0012)], [], [(0, 1, 2, 3)])
uv = me.uv_layers.new(); [setattr(uv.data[i], "uv", q) for i, q in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
so = bpy.data.objects.new("sheet", me); link(so)
pm = mat("paper", **{"Roughness": .5, "Specular IOR Level": .3}); nt = pm.node_tree; tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(os.path.join(HERE, "sheet", "sheet.png")); nt.links.new(tx.outputs[0], nt.nodes["Principled BSDF"].inputs["Base Color"]); me.materials.append(pm)
# light: one long lamp over the free spot, wall wash behind, a small lamp for the sheet
CX, CY = .55, 1.15
k = area("key", (CX, CY, 3.3), (CX, CY, 0), 4.3, 1.5, 420, (1, .97, .93), spread=64, group="key")
for x in (CX - 1.9, CX, CX + 1.9): twin_spot(x, WALL_Y - .42, 5.6, (x, WALL_Y - .06, .7), 210, "wash", size=48, blend=1.0)
s = area("s", (SX - .5, SY - 1.4, 2.7), c0, .35, .35, 5.5, (1, .97, .93), spread=40, group="nose"); exclude_room(s, floor=True)
rm = area("r", (SX + 1.6, SY + 1.4, 2.0), c0, .2, 1.0, 5, (.94, .97, 1), group="rim"); exclude_room(rm, floor=True)
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.70, .83, 1, 1); bg.inputs[1].default_value = .03; sc.world.lightgroup = "fill"
cam = camera((.30, -3.62, 1.46), (.17, .9, .93), 41, w, h)
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = (Vector((.30, -3.62, 1.46)) - c0).length; cam.data.dof.aperture_fstop = 3.2
exr = os.path.abspath(out.replace(".npz", ".exr")); render_exr(exr, spp, thresh=.04, bounces=6); M.pack(exr)
M.develop(M.finish(M.load(out), dict(key=1.15, wash=(.60, .53, .45), nose=.55, rim=.8, fill=1.2)), os.path.abspath(out.replace(".npz", ".png")))
