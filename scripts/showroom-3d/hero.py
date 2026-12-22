"""Hero scene. Usage: hero.py <out> <w> <h> <spp> [paint] [view]"""
import sys
from rig import *

VIEWS = {
    # name: car loc, car heading, camera loc, target, lens, sign x/z/width
    "desk": dict(car=(1.42, 0.60), rot=-52, cam=(-1.35, -8.9, 0.86), aim=(0.20, 0.6, 1.06), lens=52.5, sign=(2.66, 2.50, 3.95), start=-90, turn=3.3),
    "mob": dict(car=(0.06, 0.55), rot=-37, cam=(-1.25, -10.0, 1.00), aim=(-0.02, 0.6, 1.80), lens=65, sign=(0.42, 2.74, 4.0), height=10.5, start=-90, turn=3.2, drive=dict(straight_end=0.0, ramps=(0.16, 0.25), crab=0.27), col_r=4.3),
}


def build(view="desk", paint="silbergrau"):
    v = VIEWS[view]
    sc = reset()
    sx, sz, sw = v["sign"]
    H = v.get("height", 5.6); build_room(sign_x=sx, sign_z=sz, sign_w=sw, height=H, col_r=v.get("col_r", 6.4))
    c = rig_car(paint); set_paint(c, paint)
    c.root.location = (*v["car"], 0); c.root.rotation_euler = (0, 0, R(v["rot"]))
    for i, st in enumerate(c.steer):
        if st.location.y < 0: st.rotation_euler = (0, 0, R(-9))
    fwd = Vector((math.sin(R(v["rot"])), -math.cos(R(v["rot"])), 0))
    cx, cy = v["car"]
    # key: narrow, very bright strip above the car -> crisp highlight from nose to tail
    L = []
    k = area("key", (cx + 0.25, cy - 0.35, 3.3), (cx, cy, 0.3), 0.42, 5.8, 300, (1, 0.985, 0.955), group="key")
    k.rotation_euler = (R(5), R(-8), R(v["rot"]))
    L.append(k)
    side = Vector((-fwd.y, fwd.x, 0)); side = side if side.y < 0 else -side
    # rim: from the wall side, over the roof line towards the camera -> outline of roof, wing and front lid
    p = Vector((cx, cy, 0)) - side * 2.5 + fwd * 0.4 + Vector((0, 0, 3.1))
    r = area("rim", p, Vector((cx, cy, 0.9)), 6.0, 0.35, 330, (0.95, 0.975, 1.0), group="rim")
    # low strip on the visible flank: doors, wheels, lettering
    p = Vector((cx, cy, 0)) + side * 4.4 + fwd * 0.4 + Vector((0, 0, 1.30))
    L.append(r); fl = area("flank", p, (cx, cy, 0.42), 5.2, 0.30, 130, (0.93, 0.965, 1.0), group="flank")
    # nose light from the front left
    p = Vector((cx, cy, 0)) + fwd * 5.0 - side * 1.2 + Vector((0, 0, 1.9))
    L.append(fl); no = area("nose", p, Vector((cx, cy, 0.5)) + fwd * 1.6, 2.2, 0.36, 80, (0.93, 0.965, 1.0), group="nose")
    L.append(no)
    # edge: long thin tube on the door side, mirrored as one crisp line along doors and rear quarter
    e = area("edge", (cx + 6.2, cy + 0.9, 2.05), (cx + 0.6, cy, 0.75), 4.6, 0.16, 150, (0.95, 0.975, 1.0), group="edge")
    L.append(e)
    L.remove(r); exclude_room(*L); exclude_room(r, floor=True)
    # wall washers around the sign only: the left part of the wall stays dark for the headline
    for x in (sx - 1.6, sx, sx + 1.6, sx + 3.2):
        twin_spot(x, WALL_Y - 0.42, H - 0.7, (x, WALL_Y - 0.06, 0.6), 120 * ((H - 0.7) / 4.9) ** 2, "wash", size=58, blend=1.0)
    for x in (sx - 6.6, sx - 4.9, sx - 3.2):
        twin_spot(x, WALL_Y - 0.42, H - 0.7, (x, WALL_Y - 0.06, 0.6), 120 * ((H - 0.7) / 4.9) ** 2, "washl", size=58, blend=1.0)
    area("day", (13.0, -2.2, 2.7), (0, 0.8, 1.1), 10, 4.8, 2600, (0.86, 0.94, 1.0), group="day")
    area("dayfill", (-4, -12, 5.2), (0, 1, 0.8), 9, 4, 700, (0.92, 0.96, 1.0), group="day")
    bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.70, 0.83, 1, 1); bg.inputs[1].default_value = 0.03; sc.world.lightgroup = "fill"
    return sc, c, v


if __name__ == "__main__":
    out, w, h, spp = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
    paint = sys.argv[5] if len(sys.argv) > 5 else "silbergrau"; view = sys.argv[6] if len(sys.argv) > 6 else "desk"
    sc, c, v = build(view, paint)
    camera(v["cam"], v["aim"], v["lens"], w, h)
    render_exr(os.path.abspath(out), spp, thresh=0.05, bounces=6)
