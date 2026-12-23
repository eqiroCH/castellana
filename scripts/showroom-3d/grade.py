"""Shared grading: sign square, floor fall-off on the phone picture, AgX, fine grain. Used for stills and film alike."""
from mix import *
from mix import _aux, _filter
import numpy as np

# red acrylic square of the sign, in fractions of the picture (x0, x1, y0, y1 from the top)
SQUARE = {"desk": (.5215, .5535, .150, .212), "mob": (.182, .234, .381, .420)}


def boost_square(lin, view, gain):
    h, w = lin.shape[:2]; x0, x1, y0, y1 = SQUARE[view]
    a, b, c, d = int(y0 * h), int(y1 * h), int(x0 * w), int(x1 * w)
    p = lin[a:b, c:d]
    r, g = p[..., 0:1], np.maximum(p[..., 1:2], 1e-5)
    m = np.clip((r / g - 2.2) / 2.2, 0, 1)              # only the red acrylic, never the white halo
    lin[a:b, c:d] = p * (1 + (np.array(gain, np.float32) - 1) * m)
    return lin


PAGE = np.array([((v / 255 + .055) / 1.055) ** 2.4 for v in (0x15, 0x19, 0x1b)], np.float32)   # --c-slate


def falloff(lin, start=.80):
    """phone: the light on the floor runs out towards the bottom edge, so picture and page meet in one colour"""
    h = lin.shape[0]; y = np.linspace(0, 1, h, dtype=np.float32)
    t = np.clip((y - start) / (1 - start), 0, 1); t = t * t * (3 - 2 * t)
    return lin * (1 - t)[:, None, None], t


_cpu = None
def view_transform(lin, exposure=0.0, look="AgX - Medium High Contrast"):
    """linear Rec.709 -> sRGB display through Blender's own AgX config, in float (no 8 bit steps in between)"""
    global _cpu
    import PyOpenColorIO as ocio
    if _cpu is None:
        cfg = ocio.Config.CreateFromFile(glob.glob(os.path.join(BPY, "*/datafiles/colormanagement/config.ocio"))[0])
        vp = ocio.LegacyViewingPipeline(); vp.setDisplayViewTransform(ocio.DisplayViewTransform(src="Linear Rec.709", display="sRGB", view="AgX"))
        vp.setLooksOverrideEnabled(True); vp.setLooksOverride(look); _cpu = vp.getProcessor(cfg, cfg.getCurrentContext()).getDefaultCPUProcessor()
    a = np.ascontiguousarray(lin * (2.0 ** exposure), np.float32).copy(); _cpu.applyRGB(a); return a


def finish_png(lin, path, seed=7, t=None, grain=.55, exposure=0.0):
    """AgX, blend into the page colour, fine grain + dither, 8 bit"""
    from PIL import Image
    a = view_transform(lin, exposure)
    if t is not None:
        page = np.array([0x15, 0x19, 0x1b], np.float32) / 255
        a = a * (1 - t)[:, None, None] + page * t[:, None, None]
    rng = np.random.default_rng(seed); h, w = a.shape[:2]
    n = rng.standard_normal((h, w, 1), np.float32) * grain / 255 + (rng.random((h, w, 3), np.float32) - .5) / 255
    Image.fromarray((np.clip(a + n, 0, 1) * 255 + .5).astype(np.uint8)).save(path, compress_level=1)
