# python3 -I tools/sheet.py : cache/v2 -> renders/stills (4K stills numbered, the sheet of 15, the sheet of the 8 real-photo moments)
import glob, os, shutil
from PIL import Image, ImageDraw, ImageFont
A = '3.6 6.6 8.9 10.95 15.3 18.95 21.5 24.2 25.9 28.4 30.7 32.2 34.2 38.9 44.95'.split(); B = '1.4 9.7 12.95 16.5 19.9 22.35 36.6 43.95'.split()
O = 'renders/stills/'; os.makedirs(O, exist_ok=True)
g = lambda t: sorted(glob.glob(f'cache/v2/{t}/frame-*.png'))[0]
F = lambda s: ImageFont.truetype('assets/fonts/display.ttf', s); k = dict(direction='rtl', language='ar')
def sheet(ts, cols, W, title, names, out):
    H = W * 16 // 9; G = 30; TOP = 190; ROW = 118; rows = (len(ts) + cols - 1) // cols
    o = Image.new('RGB', (cols * W + (cols + 1) * G, TOP + rows * (H + ROW)), '#fff3d6'); d = ImageDraw.Draw(o)
    d.text((o.width / 2, TOP / 2 + 6), title, font=F(84), fill='#5a3a1e', anchor='mm', **k)
    for i, t in enumerate(ts):
        c, r = i % cols, i // cols; x = o.width - G - W - c * (W + G); y = TOP + r * (H + ROW)
        o.paste(Image.open(g(t)).convert('RGB').resize((W, H), Image.LANCZOS), (x, y))
        d.text((x + W / 2, y + H + 54), names[i], font=F(60 if len(names[i]) < 3 else 46), fill='#b8322a', anchor='mm', **k)
    o.save(out, quality=90); print(out, o.size, os.path.getsize(out) // 1024, 'KB')
num = lambda n: ''.join('٠١٢٣٤٥٦٧٨٩'[int(q)] for q in str(n))
sheet(A, 5, 560, 'السلفيوم: الصور بالترتيب، من اليمين لليسار', [num(i + 1) for i in range(15)], O + 'السلفيوم v2 - كل الصور.jpg')
sheet(B, 4, 640, 'الصور الحقيقية لما تطلع كبيرة وواضحة', ['روما', 'برقة من الفضاء', 'شحات', 'سوسة', 'عملة قورينا', 'الجبل الأخضر', 'برقة، سوسة', 'نيرون'], O + 'السلفيوم v2 - الصور الحقيقية.jpg')
for i, t in enumerate(A): shutil.copy(g(t), O + f'السلفيوم v2 - {i + 1:02d}.png')
print(Image.open(g('3.6')).size)
