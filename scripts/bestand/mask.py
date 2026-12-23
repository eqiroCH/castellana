"""mask.py <birefnet.onnx> <out dir> <photo ...>: soft mask of the car in the full resolution of the photo (about 20 s each on 4 cores)"""
import os, sys, time
import numpy as np, onnxruntime as ort
from PIL import Image

model, out, *photos = sys.argv[1:]; os.makedirs(out, exist_ok=True)
o = ort.SessionOptions(); o.intra_op_num_threads = 4; o.enable_cpu_mem_arena = False
net = ort.InferenceSession(model, o, providers=["CPUExecutionProvider"]); name = net.get_inputs()[0].name
MEAN, DEV = np.array([.485, .456, .406], np.float32), np.array([.229, .224, .225], np.float32)
for f in photos:
    t = time.time(); img = Image.open(f).convert("RGB")
    a = (np.asarray(img.resize((1024, 1024), Image.LANCZOS), np.float32) / 255 - MEAN) / DEV
    m = 1 / (1 + np.exp(-net.run(None, {name: a.transpose(2, 0, 1)[None]})[0][0, 0]))
    m = np.clip(np.asarray(Image.fromarray(m.astype(np.float32)).resize(img.size, Image.BICUBIC)), 0, 1)
    Image.fromarray((m * 255).round().astype(np.uint8)).save(f"{out}/{os.path.splitext(os.path.basename(f))[0]}.png"); print(f, round(time.time() - t, 1), "s", flush=True)
