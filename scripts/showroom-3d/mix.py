"""Light mixer: denoise every light group once, then mix them like faders on a desk. Linear in, AgX out (Blender's own OCIO config)."""
import OpenEXR, numpy as np, os, sys, time, ctypes, glob
from importlib.util import find_spec

BPY = find_spec("bpy").submodule_search_locations[0]      # its denoiser and colour configuration are used directly


def read_exr(path):
    f = OpenEXR.File(path, separate_channels=True)
    out = {}
    for p in f.parts:
        for k, c in p.channels.items():
            out[k] = c.pixels
    return out


def group_layers(ch):
    """-> {group: HxWx3}, albedo, normal"""
    names = {}
    for k in ch:
        parts = k.split(".")
        names.setdefault(".".join(parts[:-1]), {})[parts[-1]] = ch[k]
    def stack(d, order):
        return np.stack([d[c] for c in order], -1).astype(np.float32)
    groups, albedo, normal, combined = {}, None, None, None
    for n, d in names.items():
        low = n.lower()
        if low.endswith("denoising albedo"): albedo = stack(d, "RGB")
        elif low.endswith("denoising normal"): normal = stack(d, "XYZ")
        elif "combined_" in low: groups[n.split("ombined_")[1]] = stack(d, "RGB")
        elif low.endswith("combined"): combined = stack(d, "RGB")
    return groups, albedo, normal, combined


_oidn = None
def oidn():
    global _oidn
    if _oidn: return _oidn
    libdir = os.path.join(BPY, "lib")
    for dep in ("libtbb.so.12",):
        p = os.path.join(libdir, dep)
        if os.path.exists(p): ctypes.CDLL(p, mode=ctypes.RTLD_GLOBAL)
    L = ctypes.CDLL(os.path.join(libdir, "libOpenImageDenoise.so.2"), mode=ctypes.RTLD_GLOBAL)
    L.oidnNewDevice.restype = ctypes.c_void_p; L.oidnNewDevice.argtypes = [ctypes.c_int]
    L.oidnCommitDevice.argtypes = [ctypes.c_void_p]
    L.oidnNewFilter.restype = ctypes.c_void_p; L.oidnNewFilter.argtypes = [ctypes.c_void_p, ctypes.c_char_p]
    L.oidnSetSharedFilterImage.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_void_p, ctypes.c_int, ctypes.c_size_t, ctypes.c_size_t, ctypes.c_size_t, ctypes.c_size_t, ctypes.c_size_t]
    L.oidnSetFilterBool.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_bool]
    L.oidnCommitFilter.argtypes = [ctypes.c_void_p]; L.oidnExecuteFilter.argtypes = [ctypes.c_void_p]; L.oidnReleaseFilter.argtypes = [ctypes.c_void_p]
    L.oidnGetDeviceError.argtypes = [ctypes.c_void_p, ctypes.POINTER(ctypes.c_char_p)]; L.oidnGetDeviceError.restype = ctypes.c_int
    dev = L.oidnNewDevice(0); L.oidnCommitDevice(dev)
    _oidn = (L, dev)
    return _oidn


def _filter(color, albedo=None, normal=None, hdr=True, clean=False):
    L, dev = oidn()
    h, w = color.shape[:2]
    color = np.ascontiguousarray(color, np.float32); out = np.empty_like(color)
    f = L.oidnNewFilter(dev, b"RT")
    def img(name, a): L.oidnSetSharedFilterImage(f, name, a.ctypes.data, 3, w, h, 0, 0, 0)
    img(b"color", color)
    keep = []
    if albedo is not None:
        a = np.ascontiguousarray(albedo, np.float32); keep.append(a); img(b"albedo", a)
        n = np.ascontiguousarray(normal, np.float32); keep.append(n); img(b"normal", n)
        L.oidnSetFilterBool(f, b"cleanAux", clean)
    img(b"output", out)
    L.oidnSetFilterBool(f, b"hdr", hdr)
    L.oidnCommitFilter(f); L.oidnExecuteFilter(f)
    e = ctypes.c_char_p()
    if L.oidnGetDeviceError(dev, ctypes.byref(e)): raise RuntimeError(e.value)
    L.oidnReleaseFilter(f)
    return out


def _aux(img, name):
    L, dev = oidn(); h, w = img.shape[:2]
    a = np.ascontiguousarray(img, np.float32); out = np.empty_like(a)
    f = L.oidnNewFilter(dev, b"RT")
    L.oidnSetSharedFilterImage(f, name, a.ctypes.data, 3, w, h, 0, 0, 0)
    L.oidnSetSharedFilterImage(f, b"output", out.ctypes.data, 3, w, h, 0, 0, 0)
    L.oidnCommitFilter(f); L.oidnExecuteFilter(f); L.oidnReleaseFilter(f)
    return out


def denoise_file(path):
    """EXR -> npz with clean light groups (float16)."""
    t = time.time()
    g, alb, nor, comb = group_layers(read_exr(path))
    alb2, nor2 = _aux(alb, b"albedo"), _aux(nor, b"normal")
    out = {k: _filter(v, alb2, nor2, clean=True).astype(np.float16) for k, v in g.items() if v.max() > 1e-6}
    np.savez(path.replace(".exr", ".npz"), **out)
    print(f"DENOISE {os.path.basename(path)} {list(out)} {time.time()-t:.1f}s", flush=True)
    return out


def pack(path):
    """EXR -> npz: raw light groups + guides (float16), EXR removed."""
    g, alb, nor, comb = group_layers(read_exr(path))
    out = {k: v.astype(np.float16) for k, v in g.items() if v.max() > 1e-6}
    out["_alb"] = alb.astype(np.float16); out["_nor"] = nor.astype(np.float16)
    np.savez(path.replace(".exr", ".npz"), **out); os.remove(path)
    return out


def finish(layers, faders):
    """mix the raw groups, then denoise the result once"""
    lin = mix(layers, faders)
    return _filter(lin, _aux(layers["_alb"], b"albedo"), _aux(layers["_nor"], b"normal"), clean=True)


def load(path):
    z = np.load(path)
    return {k: z[k].astype(np.float32) for k in z.files}


def mix(groups, faders):
    out = None
    for k, v in faders.items():
        if k not in groups: continue
        gain = np.array(v if hasattr(v, "__len__") else (v, v, v), np.float32)
        out = groups[k] * gain if out is None else out + groups[k] * gain
    return out


_view = {}
def develop(lin, path, exposure=0.0, look="AgX - Medium High Contrast", fmt="PNG"):
    """View transform through Blender (AgX) and save."""
    import bpy
    sc = bpy.context.scene
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = look; sc.view_settings.exposure = exposure
    if hasattr(sc.render.image_settings, "media_type"): sc.render.image_settings.media_type = "IMAGE"
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGB"; sc.render.image_settings.color_depth = "8"; sc.render.image_settings.compression = 30
    h, w = lin.shape[:2]
    im = bpy.data.images.new("mix", w, h, alpha=False, float_buffer=True)
    im.colorspace_settings.name = "Linear Rec.709"
    buf = np.ones((h, w, 4), np.float32); buf[..., :3] = lin[::-1]
    im.pixels.foreach_set(buf.ravel())
    im.save_render(path, scene=sc)
    bpy.data.images.remove(im)
