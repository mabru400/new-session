# python3 -I tools/sheet.py : cache/k1 -> renders/stills (4K stills numbered, the sheet of 16, the sheet of the five picture moments)
import glob, os, shutil
from PIL import Image, ImageDraw, ImageFont
A = '4.0 7.1 9.95 13.15 14.85 19.15 22.42 26.4 27.12 30.3 33.1 37.2 40.6 43.75 48.75 51.55'.split(); B = '11.5 16.6 21.1 35.3 45.5'.split()
O = 'renders/stills/'; os.makedirs(O, exist_ok=True)
g = lambda t: sorted(glob.glob(f'cache/k1/{t}/frame-*.png'))[0]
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
if __name__ == '__main__':
    sheet(A, 4, 620, 'قبرعون: الصور بالترتيب، من اليمين لليسار', [num(i + 1) for i in range(16)], O + 'قبرعون v1 - كل الصور.jpg')
    sheet(B, 5, 560, 'الصور الحقيقية لما تطلع كبيرة وواضحة', ['البحيرات من الفضاء', 'رسمة علمية ١٨٤٠', 'بحيرة أم الماء', 'رسمة ١٨٢٦', 'قبرعون من الفضاء'], O + 'قبرعون v1 - الصور الحقيقية كبيرة.jpg')
    for i, t in enumerate(A): shutil.copy(g(t), O + f'قبرعون v1 - {i + 1:02d}.png')
    print(Image.open(g(A[0])).size)
