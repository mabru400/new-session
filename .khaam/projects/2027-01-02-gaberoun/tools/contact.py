"""a quick side-by-side of test frames: contact.py <cache folder> <out.jpg> <times…>"""
import sys, glob
from PIL import Image
d, out, ts = sys.argv[1], sys.argv[2], sys.argv[3:]
w, h = 640, 1138
im = Image.new("RGB", (len(ts) * w, h))
for i, t in enumerate(ts):
    im.paste(Image.open(glob.glob(f"cache/{d}/{t}/frame-*.png")[0]).convert("RGB").resize((w, h), Image.LANCZOS), (i * w, 0))
im.save(out, quality=90)
