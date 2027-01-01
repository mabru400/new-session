# the sticker's white cut-out edge on a transparent background: sticker-raw.png → sticker.png
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
a = np.asarray(Image.open('sticker-raw.png').convert('RGBA')).astype(np.float32); k = a.shape[1] / 1080
pad = int(40 * k); a = np.pad(a, ((pad, pad), (pad, pad), (0, 0)))
solid = nd.binary_fill_holes(a[..., 3] > 245)
solid = nd.binary_opening(solid, iterations=1)
d = nd.distance_transform_edt(~solid); r = 20 * k
big = d < r * 1.5                                   # closes the gaps between the fringe threads, then back to the edge's width
inn = nd.distance_transform_edt(big); edge = nd.gaussian_filter((inn > r * 0.5).astype(np.float32), 1.6 * k)
edge = np.clip((edge - 0.5) * 5 * k / 2 + 0.5, 0, 1)
al = a[..., 3:] / 255 * edge[..., None]; rgb = a[..., :3] * al + 255 * (1 - al)
out = np.dstack([rgb, edge * 255]).round().clip(0, 255).astype(np.uint8)
ys, xs = np.where(out[..., 3] > 0); m = int(6 * k)
out = out[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m]
Image.fromarray(out, 'RGBA').save('sticker.png', optimize=True); print(out.shape)
