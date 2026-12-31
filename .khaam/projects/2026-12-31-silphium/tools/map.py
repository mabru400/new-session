"""السلفيوم: the exact map -> src/maplines.js + assets/img/relief.jpg
   python -I tools/map.py <ne_50m_countries.geojson> <ne_10m_admin1_libya.geojson> <folder of terrarium z8 tiles>
   Borders: Natural Earth, public domain. Heights and sea depths: Terrain Tiles on AWS (terrarium). Towns: Wikipedia coordinates."""
import json, math, sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter as gf
K, CX, CY, LON0, LAT0 = 56.0, 540, 1140, 17.3, 26.5
CK = K * math.cos(math.radians(27))
X = lambda p: (CX + (p[0] - LON0) * CK, CY - (p[1] - LAT0) * K)
def path(g, tol=1.2):
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    out = ''
    for poly in polys:
        keep = []
        for p in poly[0]:
            a, b = X(p); a = max(-700, min(2600, a)); b = max(-900, min(3600, b))
            if not keep or math.hypot(a - keep[-1][0], b - keep[-1][1]) > tol: keep.append((a, b))
        out += 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in keep) + 'Z'
    return out
C = {f['properties'].get('ADMIN'): f['geometry'] for f in json.load(open(sys.argv[1], encoding='utf-8'))['features']}
A = {f['properties']['name']: f['geometry'] for f in json.load(open(sys.argv[2], encoding='utf-8'))['features']}
EAST = ['Benghazi', 'Al Marj', 'Al Jabal al Akhdar', 'Al Qubbah', 'Al Butnan', 'Ajdabiya', 'Al Kufrah']
def utm(e, n, cm=21.0):   # WGS84 UTM north -> lon, lat
    a, f = 6378137.0, 1 / 298.257223563; k0 = .9996; e2 = f * (2 - f); ep = e2 / (1 - e2); x = e - 500000.0; m = n / k0
    mu = m / (a * (1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256)); e1 = (1 - math.sqrt(1 - e2)) / (1 + math.sqrt(1 - e2))
    p = mu + (1.5 * e1 - 27 * e1 ** 3 / 32) * math.sin(2 * mu) + (21 * e1 ** 2 / 16 - 55 * e1 ** 4 / 32) * math.sin(4 * mu) + 151 * e1 ** 3 / 96 * math.sin(6 * mu)
    c = ep * math.cos(p) ** 2; t = math.tan(p) ** 2; N = a / math.sqrt(1 - e2 * math.sin(p) ** 2); R = a * (1 - e2) / (1 - e2 * math.sin(p) ** 2) ** 1.5; d = x / (N * k0)
    la = p - N * math.tan(p) / R * (d * d / 2 - (5 + 3 * t + 10 * c - 4 * c * c - 9 * ep) * d ** 4 / 24)
    lo = (d - (1 + 2 * t + c) * d ** 3 / 6) / math.cos(p)
    return cm + math.degrees(lo), math.degrees(la)
SAT = (431000, 659500, 3686800, 3586600)   # the satellite photo's box (tools/photos.py): west, east, north, south
corners = [utm(SAT[0], SAT[2]), utm(SAT[1], SAT[2]), utm(SAT[1], SAT[3]), utm(SAT[0], SAT[3])]
pt = dict(tripoli=(13.19, 32.89), cyrene=(21.86, 32.82), benghazi=(20.07, 32.12), derna=(22.64, 32.77), tobruk=(23.96, 32.08), sebha=(14.43, 27.04))
j = {n.lower(): path(C[n], 2.0) for n in ('Libya', 'Egypt', 'Tunisia', 'Algeria', 'Niger', 'Chad', 'Sudan')}
j['east'] = [path(A[n]) for n in EAST]
j['pt'] = {k: [round(c, 1) for c in X(v)] for k, v in pt.items()}; j['sat'] = [[round(c, 1) for c in X(v)] for v in corners]
j['proj'] = [CX, CY, LON0, LAT0, round(CK, 4), K]
open('src/maplines.js', 'w', encoding='utf-8').write('/* coast and borders: Natural Earth, public domain; towns from Wikipedia coordinates (tools/map.py) */\nwindow.SLF_MAP=' + json.dumps(j) + ';\n')
print(j['pt'], j['sat'], [tuple(round(c, 3) for c in q) for q in corners])
# the relief, coloured like a painted map, in page pixels (100..980, 684..1884) at 2.5x
D = sys.argv[3]; Z = 256; xs, ys = range(134, 147), range(101, 120)
H = np.zeros((len(ys) * 256, len(xs) * 256), np.float32)
for r, y in enumerate(ys):
    for c, x in enumerate(xs):
        a = np.asarray(Image.open(os.path.join(D, f'{x}_{y}.png')).convert('RGB')).astype(np.float32)
        H[r * 256:r * 256 + 256, c * 256:c * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
S, x0, y0, w, h = 2.5, 100, 684, 880, 1200
px = x0 + (np.arange(int(w * S)) + .5) / S; py = y0 + (np.arange(int(h * S)) + .5) / S
lon = LON0 + (px - CX) / CK; lat = LAT0 - (py - CY) / K
gx = ((lon + 180) / 360 * Z - xs[0]) * 256 - .5; gy = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * Z - ys[0]) * 256 - .5
GY, GX = np.meshgrid(gy, gx, indexing='ij'); E = map_coordinates(H, [GY, GX], order=1, mode='nearest')
LO, LA = np.meshgrid(lon, lat)
s = gf(E, 1.0); dy, dx = np.gradient(s); shade = np.clip((-dx - dy) / 26, -1, 1)   # light from the north-west
broad = gf(E, 7); by, bx = np.gradient(broad); shade = np.clip(.62 * np.tanh(shade * 1.5) + .6 * np.tanh((-bx - by) / 7), -1, 1)
def ramp(v, stops):
    k = np.array([a for a, _ in stops]); c = np.array([[int(q[i:i + 2], 16) for i in (1, 3, 5)] for _, q in stops], float)
    return np.stack([np.interp(v, k, c[:, i]) for i in range(3)], -1)
land = ramp(E, [(-60, '#d9c58a'), (0, '#f2dca6'), (200, '#f0cf8c'), (500, '#e6b56c'), (900, '#cf9250'), (1800, '#b0703a')])
g1 = np.clip((E - 90) / 260, 0, 1) * np.clip((LA - 31.75) / .55, 0, 1) * np.clip((LO - 20.1) / .4, 0, 1) * np.clip((23.35 - LO) / .5, 0, 1)   # the Green Mountain: high, near the sea, in the east
g2 = np.clip((LA - 31.9) / .7, 0, 1) * np.clip((15.2 - LO) / .8, 0, 1) * np.clip((LO - 11.4) / .6, 0, 1) * .55   # the western coast and hills
land = land * (1 - g1[..., None]) + np.array([112, 158, 62.]) * g1[..., None]; land = land * (1 - g2[..., None]) + np.array([170, 184, 100.]) * g2[..., None]
sea = ramp(E, [(-3500, '#2f86b4'), (-1500, '#4ea6c8'), (-300, '#7cc6d6'), (-60, '#a6dedd'), (0, '#c8eee2')])
base = np.where((E > 0)[..., None] | ((LA < 30.2) & (E > -140))[..., None] | ((LO > 20.6) & (LA < 31.3))[..., None], land, sea)
wet = ~((E > 0) | ((LA < 30.2) & (E > -140)) | ((LO > 20.6) & (LA < 31.3)))
k = np.where(wet, shade * .28, shade)[..., None]; out = np.where(k > 0, base + (255 - base) * k * .42, base * (1 + k * .46))
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save('assets/img/relief.jpg', quality=88)
print('relief', out.shape, os.path.getsize('assets/img/relief.jpg') // 1024, 'KB')
