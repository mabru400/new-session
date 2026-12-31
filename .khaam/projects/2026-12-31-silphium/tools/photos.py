"""السلفيوم: the real photos -> assets/img/*.jpg, then src/photos.js (window.SLF_PHOTOS). python -I tools/photos.py <folder of the downloads>
   Nothing in a photo is altered: only sized for the screen, and the scan's black mount round the Rome print is left out."""
import sys, os, io, base64, json
from PIL import Image
D = sys.argv[1]; P = {}
def put(key, im, w, q=88):
    im = im.convert('RGB')
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    f = f'assets/img/{key}.jpg'; im.save(f, quality=q); P[key] = (f, im.width, im.height)
t = Image.open(D + '/tif/saturn.tif'); k = t.width / 1200          # the print inside its mount
put('saturn', t.crop((round(38 * k), round(25 * k), round(1165 * k), round(847 * k))), 1900)
c = lambda n: Image.open(f'{D}/cand/{n}.jpg')
put('coin', c('coin'), 900, 93); put('nero', c('nero-aureus'), 1500); put('gebel', c('l7'), 900, 93); put('propylaea', c('l3'), 900, 93)
put('port', c('m0'), 900, 93); put('land', c('m1'), 900, 93); put('barqa', Image.open(D + '/barqa_sat.png'), 1900)
out = {}
for key, (f, w, h) in P.items():
    b = open(f, 'rb').read(); out[key] = dict(src='data:image/jpeg;base64,' + base64.b64encode(b).decode(), w=w, h=h); print(key, w, h, len(b) // 1024, 'KB')
b = open('assets/img/relief.jpg', 'rb').read(); rel = 'data:image/jpeg;base64,' + base64.b64encode(b).decode()
open('src/photos.js', 'w').write('/* real photos and the relief map, sources in IMAGES.md (tools/photos.py) */\nwindow.SLF_PHOTOS=' + json.dumps(out) + ';\nwindow.SLF_RELIEF="' + rel + '";\n')
print(os.path.getsize('src/photos.js') // 1024, 'KB')
