"""stage.py <w> <h> <spp> <out.npz>  the empty bay for real listing photos: same height (1.34 m) and lens as the dealer's phone.
Picture geometry in units: 2400 x 900, horizon at y = 400, focal length 913 (= 961 px of a 1280 px photo at scale .95),
the front tyre of every car stands on y = 806, the middle of the car on x = 1000 (see scripts/bestand/car.py)."""
import sys
from rig import *
import mix as M
w, h, spp, out = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
CAM_H, F, HOR, D, UW, UH, CX = 1.34, 913, 400, 7.0, 2400, 900, 1000   # camera height, focal length, horizon, distance of the wall, picture, car
GROUPS += ["glow", "glowl", "glowr"]
sc = reset(); build_room(sign_x=None, col_l=-9.6, col_r=12.6, height=6.4)
cam = camera((0, WALL_Y - D, CAM_H), (0, WALL_Y, CAM_H), F / UW * 36, w, h)
cam.data.shift_y = -(UH / 2 - HOR) / UW; cam.data.shift_x = (UW / 2 - CX) / UW      # uprights stay upright, the car stands on x = 0
br = next(n for n in bpy.data.materials["slate"].node_tree.nodes if n.type == "TEX_BRICK"); br.inputs["Mortar"].default_value = (.115, .115, .117, 1)
# a light strip in the skirting: brightest behind the car, so every silhouette stands out, dark above for the headline
def strip(x0, x1, power, group):
    o = area(f"strip{x0}", ((x0 + x1) / 2, WALL_Y - .20, .035), ((x0 + x1) / 2, WALL_Y - .02, .9), x1 - x0, .05, power, (1, .93, .84), spread=150, group=group); o.visible_camera = False; return o
strip(-2.7, 2.7, 140, "glow"); strip(-7.6, -2.7, 126, "glowl"); strip(2.7, 11.5, 227, "glowr")
box("lip", -9.5, 12.5, WALL_Y - .27, WALL_Y - .24, 0, .085, mat("lip", **{"Base Color": (.012, .012, .013, 1), "Roughness": .5}), .004)
for x in (-6.0, -4.0, -2.0, 0.0, 2.0, 4.0, 6.0, 8.0, 10.0):
    twin_spot(x, WALL_Y - .46, 5.3, (x, WALL_Y - .06, .4), 230, "wash" if abs(x) < 3 else "washl", size=54, blend=1.0)
area("key", (0, .2, 3.7), (0, .2, 0), 5.2, 1.6, 420, (1, .97, .93), spread=95, group="key")
area("day", (9.5, -1.5, 2.4), (0, 1.0, .6), 3.4, 3.0, 300, (.88, .95, 1.0), spread=120, group="day")
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.70, .83, 1, 1); bg.inputs[1].default_value = .03; sc.world.lightgroup = "fill"
exr = os.path.abspath(out.replace(".npz", ".exr")); render_exr(exr, spp, thresh=.025, bounces=6); M.pack(exr)
