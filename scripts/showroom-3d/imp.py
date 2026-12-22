"""imp.py <w> <h> <spp> <out.npz>  side profile under six lamps, one light group per lamp"""
import sys
from rig import *
import mix as M
w, h, spp, out = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
sc = reset()
build_room(sign_x=None, col_l=-9, col_r=9, height=6.5)
c = rig_car("gruen"); set_paint(c, "gruen")
c.root.rotation_euler = (0, 0, R(90)); c.root.location = (0, 0.4, 0)
FRAME = 6.30                                   # metres across the picture at the car
lens, dist = 90, None
dist = FRAME * lens / 36
cam = camera((0, 0.4 - dist, 0.98), (0, 0.4, 0.98), lens, w, h)
cam.data.shift_y = -0.004
xs = [FRAME * ((k + .5) / 6 - .5) * 0.945 for k in range(6)]
for k, x in enumerate(xs):
    g = f"s{k+1}"
    # grazing light down the blockwork
    ld = bpy.data.lights.new("w", "SPOT"); ld.energy = 210; ld.color = (1.0, .93, .84); ld.spot_size = R(40); ld.spot_blend = 1.0; ld.shadow_soft_size = .05
    o = bpy.data.objects.new("w", ld); link(o, g); o.location = (x, WALL_Y - .34, 4.3)
    o.rotation_euler = (Vector((x, WALL_Y - .10, 0.4)) - o.location).to_track_quat("-Z", "Y").to_euler()
    # panel straight above this sixth of the car
    a = area("p", (x, 0.15, 3.0), (x, 0.30, 0), .92, 1.2, 74, (1, .975, .94), spread=95, group=g)
    # narrow front strip so the flank and the lettering read too
    b = area("q", (x, -3.6, 2.5), (x, 0.3, 0.45), .92, .20, 19, (.95, .975, 1), spread=70, group=g)
    exclude_room(b)
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.70, .83, 1, 1); bg.inputs[1].default_value = .02; sc.world.lightgroup = "fill"
# rear light glow
for m in bpy.data.materials:
    if m.name.startswith("tailin"): m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 2.2
for o in sc.objects:
    if o.name.startswith("Object_10_0"): o.lightgroup = "head"
exr = os.path.abspath(out.replace(".npz", ".exr"))
render_exr(exr, spp, thresh=.04, bounces=6); M.pack(exr)
