"""قبرعون: the real pictures and the map -> src/photos.js, src/gabmap.js, src/ink.js.   python3 -I tools/photos.py
   Nothing in a picture is altered or cropped: only sized for the screen (the two satellite views are our own framing of a Landsat scene). Sources: IMAGES.md.
   The map is the one made for the Silphium video (tools/map.py there): Natural Earth borders, Terrain Tiles heights. Here only the exact points are added."""
import base64, io, json, math, os
from PIL import Image, ImageFont
P = {'umm': ('umm-al-maa', 1600), 'lakes': ('space-lakes', 1333), 'near': ('space-close', 1080), 'print': ('lake-1826', 1000), 'artemia': ('artemia-1840', 886)}
out = {}
for k, (f, w) in P.items():
    p = f'assets/img/{f}.jpg'; im = Image.open(p); b = open(p, 'rb').read()
    out[k] = dict(src='data:image/jpeg;base64,' + base64.b64encode(b).decode(), w=im.width, h=im.height); print(k, im.size, len(b) // 1024, 'KB')
rel = base64.b64encode(open('assets/img/relief.jpg', 'rb').read()).decode()
open('src/photos.js', 'w').write('/* real pictures and the relief map, sources in IMAGES.md (tools/photos.py) */\nwindow.GAB_PHOTOS=' + json.dumps(out) + ';\nwindow.SLF_RELIEF="data:image/jpeg;base64,' + rel + '";\n')
# exact points (lon, lat) from Wikipedia, in the map page's pixels
K, CX, CY, LON0, LAT0 = 56.0, 540, 1140, 17.3, 26.5; CK = K * math.cos(math.radians(27))
X = lambda lon, lat: [round(CX + (lon - LON0) * CK, 1), round(CY - (lat - LAT0) * K, 1)]
pt = dict(gaberoun=X(13.54, 26.80), ubari=X(12.77, 26.59), sebha=X(14.43, 27.04), tripoli=X(13.19, 32.89), benghazi=X(20.07, 32.12), ghadames=X(9.50, 30.13), ghat=X(10.18, 24.96))
open('src/gabmap.js', 'w').write('/* towns at their real coordinates (Wikipedia), tools/photos.py */\nwindow.GAB_PT=' + json.dumps(pt) + ';\n'); print(pt)
# the ink of each label in the display font at 100 px: left, right, top, bottom, advance
F = ImageFont.truetype('assets/fonts/display.ttf', 100); k = dict(direction='rtl', language='ar'); ink = {}
for s in ['قبرعون', 'الدوادة', 'أهل الدود', 'رملة أوباري', 'دود؟', 'حيشان جديدة', 'قرية خراب', 'جمبري أحمر', 'قد الضفر', 'فزّان']:
    a = F.getbbox(s, anchor='ls', **k); ink[s] = [a[0], a[2], a[1], a[3], round(F.getlength(s, **k), 1)]
open('src/ink.js', 'w', encoding='utf-8').write('/* measured with PIL + raqm (tools/photos.py) */\nwindow.GAB_INK=' + json.dumps(ink, ensure_ascii=False) + ';\n'); print(ink)
