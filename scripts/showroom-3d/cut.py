"""cut.py <desk|mob> <framesdir> <outdir> [step]  light cues over time -> graded PNG frames (finished frames are kept)"""
import sys
from grade import *
from drive import FPS, FRAMES
from faders import NIGHT, CUE

REST = 67      # from here on the body moves about a pixel: these frames come from the still, so film and picture match
SETTLE = {64: .25, 65: .5, 66: .75}      # share of the still in the frames before, so neither the nose nor the sharpness jumps


def ramp(t, a, b, lo=0.0, hi=1.0):
    x = min(1, max(0, (t - a) / (b - a))); x = x * x * (3 - 2 * x); return lo + (hi - lo) * x


def cues(t):
    # headlights lead, the room follows, the sign is the full stop
    return dict(fill=ramp(t, 0, .9, 1.6, 1.0),
                head=ramp(t, 0, .12) * ramp(t, 1.5, 2.35, 1.5, 1.0),
                beam=ramp(t, 0, .12) * ramp(t, 1.2, 2.35, 5.4, 1.0),
                key=ramp(t, .45, 2.1, .05, 1.0),
                wash=ramp(t, 1.15, 2.3, 0.0, 1.0),
                sign=ramp(t, 1.62, 2.02, 0.0, 1.12) if t < 2.02 else ramp(t, 2.02, 2.36, 1.12, 1.0))


def still_layers(view, w, h):
    """the light groups of the finished still in film size, merged like film.py does it"""
    from PIL import Image
    small = lambda a: np.stack([np.asarray(Image.fromarray(a[..., i]).resize((w, h), Image.BOX)) for i in range(3)], -1)
    L = load(f"stills/{view}_gruen.npz"); out = {"_alb": small(L["_alb"]), "_nor": small(L["_nor"])}
    for g, gain in NIGHT.items():
        if g in L: k = CUE.get(g, g); out[k] = out.get(k, 0) + small(L[g]) * np.array(gain if hasattr(gain, "__len__") else (gain,) * 3, np.float32)
    return out


if __name__ == "__main__":
    view, src, out = sys.argv[1:4]; step = int(sys.argv[4]) if len(sys.argv) > 4 else 1
    os.makedirs(out, exist_ok=True); rest = None
    for f in range(0, FRAMES, step):
        p = os.path.join(src, f"{min(f, REST - 1):03d}.npz"); dst = os.path.abspath(os.path.join(out, f"{f:03d}.png"))
        if not os.path.exists(p) or os.path.exists(dst): continue
        cue = cues(f / FPS if f < FRAMES - 1 else 9); share = 1.0 if f >= REST else SETTLE.get(f, 0.0); lin = 0
        if share < 1: lin = (1 - share) * np.maximum(finish(load(p), cue), 0)
        if share > 0: rest = rest or still_layers(view, *load(p)["_alb"].shape[1::-1]); lin = lin + share * np.maximum(finish(rest, cue), 0)
        lin = boost_square(lin, view, (2.9, 2.6, 2.6)); t = None
        if view == "mob": lin, t = falloff(lin)
        finish_png(lin, dst, seed=f, t=t, grain=.35)
    print("CUT", view, len([n for n in os.listdir(out) if n.endswith(".png")]), "of", FRAMES, flush=True)
