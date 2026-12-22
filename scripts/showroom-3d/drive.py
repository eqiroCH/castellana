"""Drive-in: kinematic bicycle model integrated BACKWARDS from the parked pose, so the last frame is the still."""
import math
import bpy
from mathutils import Vector

FPS, FRAMES = 30, 72          # 2.4 s
T_STOP = 2.02                 # wheels stand still here, the body settles until the end


def path(final_loc, rot_deg, y_front, y_rear, start_heading, decel=3.15, turn_len=2.9, steer_end=-9.0, straight_end=0.25, ramps=(0.28, 0.28), crab=0.0):
    """returns list per frame: dict(loc, rot, steer, dist, pitch)
    ramps: how gently the steering comes out of the turn / goes into it (share of turn_len).
    crab: metres the car runs further away from the wall at the start; it loses them while turning (rear axle steering)."""
    L = y_rear - y_front; psi = math.radians(rot_deg)
    def h(p): return Vector((math.sin(p), -math.cos(p)))
    rear = Vector(final_loc) - h(psi) * y_rear
    want = math.radians(rot_deg - start_heading)
    # steering profile over distance-to-go, scaled so that the heading change matches
    def shape(d):
        a, b = straight_end, straight_end + turn_len
        if d < a or d > b: return 0.0
        x = (d - a) / (b - a)
        s = min(1, x / ramps[0], (1 - x) / ramps[1]); return s * s * (3 - 2 * s)
    n = 4000; D = 0.5 * decel * T_STOP ** 2
    lo, hi = 0.0, math.radians(46)
    for _ in range(50):
        mid = (lo + hi) / 2
        tot = sum(math.tan(mid * shape((i + .5) * D / n)) / L * D / n for i in range(n))
        lo, hi = (mid, hi) if tot < want else (lo, mid)
    dmax = (lo + hi) / 2
    # integrate back
    tab = [(0.0, rear.copy(), psi, 0.0)]; p = rear.copy(); a = psi
    for i in range(n):
        ds = D / n; d = (i + .5) * ds; st = dmax * shape(d)
        am = a - math.tan(st) / L * ds / 2
        p = p - h(am) * ds; a = a - math.tan(st) / L * ds
        tab.append(((i + 1) * ds, p.copy(), a, dmax * shape((i + 1) * ds)))
    out = []
    for f in range(FRAMES):
        t = f / FPS; tau = max(0.0, T_STOP - t); d = 0.5 * decel * tau * tau
        k = min(n, int(round(d / D * n))); _, r, ang, st = tab[k]
        loc = r + h(ang) * y_rear
        if crab: z = min(1.0, max(0.0, (d - 0.25) / turn_len)); loc.y -= crab * z * z * (3 - 2 * z)
        # nose dips while braking, releases with one soft overshoot after the stop
        if t < T_STOP: dive = 1.0 * (1 - math.exp(-t / 0.12))
        else:
            q = t - T_STOP; dive = math.exp(-q / 0.105) * math.cos(2 * math.pi * 2.1 * q)
        if f == FRAMES - 1: dive = 0.0
        e = min(1.0, max(0.0, (t - (T_STOP - 0.62)) / 0.62)); e = e * e * (3 - 2 * e)
        out.append(dict(t=t, loc=(loc.x, loc.y), rot=ang, steer=st + math.radians(steer_end) * e, dist=d, dive=dive, v=decel * tau))
    return out, math.degrees(dmax), D
