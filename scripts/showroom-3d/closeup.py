"""closeup.py <wheel|lamp|side|nose> <w> <h> <spp>  details of the car on the slate floor -> final_<name>.png"""
import sys
from rig import *
which = sys.argv[1]; W, H, S = (int(x) for x in sys.argv[2:5])
sc = reset(); groups()
quad("f", [(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)], floor_material())
c = rig_car("silbergrau"); set_paint(c, "silbergrau")
area("key", (0.4, 0, 3.6), (0, 0, 0.4), 1.6, 6, 420, group="key")
area("front", (2.5, -5, 1.8), (0, 0, 0.6), 3, 1.2, 160, group="key")
area("side", (-5, 1, 1.8), (0, 0, 0.6), 5, 1.0, 160, group="key")
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (.5, .55, .6, 1); sc.world.node_tree.nodes["Background"].inputs[1].default_value = .12
if which == "lamp": camera((-1.9, -4.1, 0.95), T(1.72, 0.60, 0.66), 85, 900, 560)
if which == "wheel": camera((-3.6, -2.0, 0.62), T(1.02, 0.44, 0.8), 66, W, H)
if which == "side": camera((-7.5, 0, 0.9), (0, 0, 0.55), 60, 1000, 460)
if which == "nose": camera((0.0, -5.4, 0.7), (0, 0, 0.5), 60, 900, 560)
render(os.path.abspath(f"final_{which}.png"), spp=S, thresh=0.03, bounces=6)
