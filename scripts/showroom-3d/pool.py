"""The free spot: a framed light on the floor, exactly where and as large as the car stands in the other pictures.
The key light already hits the whole floor in its own layer, so the frame is only a mask in floor coordinates."""
import math
import numpy as np

# same numbers as VIEWS in hero.py: car position, heading, camera, target, lens
VIEW = {"desk": ((1.42, .60), -52, (-1.35, -8.9, .86), (.20, .6, 1.06), 52.5), "mob": ((.06, .55), -37, (-1.25, -10.0, 1.00), (-.02, .6, 1.80), 65)}
WALL_Y, HALF_W, SOFT = 3.6, 1.28, .16
HALF_L = {"desk": 2.45, "mob": 2.30}


def smooth(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)


def pool(view, w, h):
    """-> floor mask 0..1 (framed light), wall mask 0..1 (its reflection on the wall above)"""
    car, rot, cam, aim, lens = VIEW[view]; C = np.array(cam); f = np.array(aim) - C; f /= np.linalg.norm(f)
    L = HALF_L[view]; r = np.cross(f, (0, 0, 1)); r /= np.linalg.norm(r); u = np.cross(r, f); k = 36 / lens / max(w, h)
    sx = (np.arange(w) + .5 - w / 2) * k; sy = (h / 2 - np.arange(h) - .5) * k
    d = f[None, None] + sx[None, :, None] * r + sy[:, None, None] * u
    t = np.where(d[..., 2] < -1e-5, -C[2] / np.minimum(d[..., 2], -1e-5), 1e9); tw = (WALL_Y - C[1]) / d[..., 1]; floor = t < tw
    p = C[None, None, :2] + t[..., None] * d[..., :2] - np.array(car); a = math.radians(rot)
    along = np.abs(p @ np.array((math.sin(a), -math.cos(a)))); across = np.abs(p @ np.array((math.cos(a), math.sin(a))))
    m = smooth((L + SOFT - along) / (2 * SOFT)) * smooth((HALF_W + SOFT - across) / (2 * SOFT)) * (1 - .22 * (along / L) ** 2)
    q = C[None, None] + tw[..., None] * d
    wall = np.exp(-((q[..., 0] - car[0] - .3) / 2.5) ** 2) * np.exp(-np.maximum(q[..., 2], 0) / 1.7)
    return np.where(floor, m, 0).astype(np.float32)[..., None], np.where(floor, 0, wall).astype(np.float32)[..., None]
