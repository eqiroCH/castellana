"""pathcheck.py: smallest gap between car and wall during the drive-in, both views. Run it before film.py, takes seconds."""
import sys
from hero import *
from drive import path

POINTS = {"nose": (0.75, -2.15), "headlamp": (0.692, -1.844), "mirror": (0.99, -0.4), "flank": (0.94, 1.3), "tail": (0.80, 2.2)}   # half width, y in car space

reset(); c = rig_car("gruen"); front, rear = min(c.wheel_y), max(c.wheel_y)
for view, v in VIEWS.items():
    frames, steer, dist = path(v["car"], v["rot"], front, rear, v["start"], turn_len=v.get("turn", 2.9), **v.get("drive", {}))
    low = {}
    for f, q in enumerate(frames):
        s, k = math.sin(q["rot"]), math.cos(q["rot"])
        for name, (x, y) in POINTS.items():
            gap = min(WALL_Y - (q["loc"][1] + s * side * x + k * y) for side in (-1, 1))
            if gap < low.get(name, (9, 0))[0]: low[name] = (gap, f)
    print(f"{view}: steering up to {steer:.0f} deg, {dist:.2f} m. Smallest gap to the wall in metres:", ", ".join(f"{n} {g:.2f} (frame {f})" for n, (g, f) in low.items()), flush=True)
