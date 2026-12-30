#!/usr/bin/env python3
"""يتفرّج على فيديو ويكتب شني فيه: رابط يوتيوب عام، ولا ملف فيديو. بمفتاح Gemini المحفوظ في إعدادات البيئة.

  python3 .khaam/plan/watch_video.py "https://www.youtube.com/watch?v=..." [--ask "سؤال"] [--out تحليل.md]
  python3 .khaam/plan/watch_video.py فيديو.mp4 --from 0 --to 15

- المفتاح ما يظهرش هني: البروكسي يزيده (Authorization: Bearer) على /v1beta/openai/ بس. العنوان العادي يرد 401.
- يوتيوب: العام بس (مش Private ولا Unlisted). إنستغرام وتيك توك: لا، يبوا ملف الفيديو ولا vidIQ.
- الملف يتصغّر لـ 480 قبل ما يتبعت. وعلى الباقة المجانية جوجل تقدر تستعمل اللي نبعتوه: ما نبعتوش حاجة خاصة.
- التحليل كلام نموذج: الأوقات والكلام المسموع يتراجعوا قبل ما نعتمدوا عليهم.
"""
import argparse, base64, json, pathlib, re, subprocess, sys, tempfile, time

URL = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
MODELS = ['gemini-3.5-flash', 'gemini-3.7-flash', 'gemini-3.5-flash-lite']   # الأول أحسن، والباقي لو فيه زحمة
MAX_MB = 14
ASK = """اتفرّج على الفيديو كله واكتب بالعربي البسيط، بالاختصار، واللي تشوفه وتسمعه بس، بدون تخمين:
1. **الفكرة** في سطر، و**الطول**.
2. **أول ٣ ثواني**: شني على الشاشة، شني ينقال، وشني يخلّي الواحد يكمّل.
3. **جدول المشاهد**: الوقت | الصورة وحركة الكاميرا | الكتابة على الشاشة | الصوت والموسيقى.
4. **شكل الرسم أو التصوير**: الألوان، الخطوط، طريقة الانتقال.
5. **الإيقاع**: كم مرة تتبدّل الصورة، ووين يبطى.
6. **النهاية**.
لو حاجة مش باينة ولا مش مسموعة، اكتب «مش واضح»."""


def content(src, a):
    m = re.search(r'(?:youtu\.be/|[?&]v=|/shorts/|/live/|/embed/)([\w-]{11})', src)
    if m and re.match(r'https?://(?:[\w-]+\.)?youtu(?:be\.com|\.be)/', src):
        return f'https://www.youtube.com/watch?v={m.group(1)}'
    p = pathlib.Path(src)
    if not p.is_file():
        sys.exit('نبي رابط يوتيوب، ولا ملف فيديو موجود. (روابط إنستغرام وتيك توك ما تخدمش هني)')
    with tempfile.TemporaryDirectory() as t:
        out = pathlib.Path(t) / 'v.mp4'
        cut = (['-ss', str(a.start)] if a.start else []) + (['-to', str(a.end)] if a.end else [])
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', *cut, '-i', str(p), '-vf', "scale='if(gt(iw,ih),-2,480)':'if(gt(iw,ih),480,-2)'",
                            '-c:v', 'libx264', '-crf', '28', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '64k', str(out)], capture_output=True)
        if r.returncode:
            sys.exit('الملف ما انقراش: ' + r.stderr.decode('utf-8', 'replace')[-200:])
        raw = out.read_bytes()
    if len(raw) > MAX_MB * 1024 * 1024:
        sys.exit(f'الفيديو كبير ({len(raw) / 1048576:.0f} ميغا). قصّه بـ --from و--to.')
    return 'data:video/mp4;base64,' + base64.b64encode(raw).decode()


def ask(url, question, limit):
    body = {'messages': [{'role': 'user', 'content': [{'type': 'text', 'text': question}, {'type': 'image_url', 'image_url': {'url': url}}]}]}
    why, end = '', time.time() + limit
    for m in MODELS * 2:
        left = end - time.time()
        if left < 10:
            break
        r = subprocess.run(['curl', '-sS', '-m', str(int(min(left, 90))), '-H', 'Content-Type: application/json', '-d', '@-', URL],
                           input=json.dumps({**body, 'model': m}).encode(), capture_output=True)
        try:
            d = json.loads(r.stdout); d = d[0] if isinstance(d, list) else d
            if 'choices' in d and d['choices'][0]['message'].get('content'):
                return m, d['choices'][0]['message']['content'], d.get('usage') or {}
            e = d.get('error') or {}; why = f"{m}: {e.get('code')} {str(e.get('message'))[:200]}"
            if e.get('code') in (400, 401, 403):
                break
        except (ValueError, KeyError, IndexError):
            why = f'{m}: ما فيش رد ({r.stderr.decode("utf-8", "replace").strip()[:120]})'
        print('…', why, file=sys.stderr)
    sys.exit('ما زبطش: ' + why)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('src'); p.add_argument('--ask', default=ASK); p.add_argument('--out')
    p.add_argument('--from', dest='start', type=float); p.add_argument('--to', dest='end', type=float)
    p.add_argument('--limit', type=int, default=170, help='أطول وقت بالثواني'); a = p.parse_args()
    if a.out and pathlib.Path(a.out).exists():
        sys.exit(f'{a.out} موجود، ما بدّلتهاش.')
    model, text, use = ask(content(a.src, a), a.ask, a.limit)
    if a.out:
        o = pathlib.Path(a.out); o.parent.mkdir(parents=True, exist_ok=True); o.write_text(f'المصدر: {a.src}\nالنموذج: {model}\n\n{text}\n', encoding='utf-8')
    print(text, f"\n[{model} · {use.get('total_tokens')} توكن]")
