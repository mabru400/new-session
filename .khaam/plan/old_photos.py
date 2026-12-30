#!/usr/bin/env python3
"""صور قديمة حقيقية من مكتبة الكونغرس ومتحف المتروبوليتان، بدون حساب ولا مفتاح.

  python3 .khaam/plan/old_photos.py "Tripoli Libya" [--n 24] [--met] [--sheet out.jpg]
  python3 .khaam/plan/old_photos.py --get 2004674279 --to <مجلد>      # صورة من المكتبة برقمها

الحكم على كل صورة:
  ✔ عام   : المكتبة ما تعرفش عليها قيود، وفوق هذا يا إما عمرها أكتر من ٩٥ سنة (PD_YEAR)، يا إما تصوير حكومة أمريكا
             (FSA/OWI). وفي المتحف: كاتب عليها Public Domain.
  ؟ راجع  : المكتبة تقول «No known restrictions» بس، والتاريخ مش مؤكد أو جديد. ما تدخلش في فيديو قبل ما نتأكدوا.
  ✖ ممنوع : عليها قيد. ما تتنزّلش.
التاريخ يتاخذ من بيانات الصورة ومن الملاحظات: لو الملاحظات فيها سنة أجدد من المدى المكتوب، الحكم «؟».
"""
import argparse, concurrent.futures as cf, datetime, json, pathlib, re, subprocess, sys

UA = 'Mozilla/5.0 (compatible; reader)'
PD_YEAR = datetime.date.today().year - 95      # في أمريكا: المنشور قبل ٩٥ سنة صار ملكية عامة
GOV = re.compile(r'Farm Security Administration|Office of War Information|FSA/OWI', re.I)


def fetch(url, out=None):
    cmd = ['curl', '-sS', '-L', '--fail', '-m', '40', '-A', UA] + (['-o', str(out)] if out else []) + [url]
    r = subprocess.run(cmd, capture_output=True)
    if r.returncode:
        raise RuntimeError(r.stderr.decode('utf-8', 'replace').strip()[:160])
    return r.stdout


def verdict(item, restricted):
    rights = ' '.join(str(item.get(k) or '') for k in ('rights_advisory', 'rights_information', 'rights'))
    if restricted:
        return '✖ ممنوع', 'عليها قيد في المكتبة'
    if 'no known restrictions' not in rights.lower():
        return '؟ راجع', 'ما فيش كلام واضح على الحقوق'
    if GOV.search(rights + json.dumps(item.get('notes') or '')):
        return '✔ عام', 'تصوير حكومة أمريكا'
    dates = ' '.join(str(item.get(k) or '') for k in ('created_published', 'created_published_date', 'date'))
    years = [int(y) for y in re.findall(r'\b(1[5-9]\d\d|20\d\d)\b', dates)]
    noted = [int(y) for n in (item.get('notes') or []) for y in re.findall(r'\b(1[89]\d\d|20\d\d)\b', str(n))
             if re.match(r'^[\d\s.]+$', str(n))]
    if years and max(years + noted) <= PD_YEAR:
        return '✔ عام', f'قبل {PD_YEAR + 1}'
    return '؟ راجع', f'التاريخ يوصل لـ {max(years + noted)}' if years else 'بدون تاريخ'


def loc_item(num):
    return json.loads(fetch(f'https://www.loc.gov/item/{num}/?fo=json&at=item'))['item']


def loc(q, n):
    from urllib.parse import quote_plus
    d = json.loads(fetch(f'https://www.loc.gov/photos/?q={quote_plus(q)}&fo=json&c={n}'))
    rows = [r for r in d['results'] if re.search(r'/item/[^/]+', r.get('id') or '') and 'tile.loc.gov' in str(r.get('image_url'))]

    def one(r):
        num = re.search(r'/item/([^/]+)', r['id']).group(1)
        try:
            it = loc_item(num)
            v, why = verdict(it, r.get('access_restricted'))
            date = it.get('created_published') or it.get('date') or r.get('date')
        except Exception as e:                       # ما نحكموش على صورة ما قريناش بياناتها
            v, why, date = '؟ راجع', f'البيانات ما انقرتش ({e})', r.get('date')
        return dict(src='loc', id=num, title=r['title'], date=date[0] if isinstance(date, list) else date,
                    v=v, why=why, img=r['image_url'][-1].split('#')[0], page=f'https://www.loc.gov/item/{num}/')
    with cf.ThreadPoolExecutor(3) as ex:
        return d['pagination'].get('of'), list(ex.map(one, rows))


def met(q, n):
    from urllib.parse import quote_plus
    base = 'https://collectionapi.metmuseum.org/public/collection/'
    d = json.loads(fetch(f'{base}v1.1/search?hasImages=true&isPublicDomain=true&q={quote_plus(q)}&limit={n}'))

    def one(i):
        try: o = json.loads(fetch(f'{base}v1/objects/{i}'))
        except RuntimeError as e:                    # رقم يطلع في البحث وصفحته ممسوحة
            return dict(src='met', id=str(i), title='بدون بيانات', date='', v='؟ راجع', why=str(e), img='', page='')
        ok = o.get('isPublicDomain') and o.get('primaryImage')
        return dict(src='met', id=str(i), title=f"{o.get('title')} ({o.get('culture') or o.get('department')})", date=o.get('objectDate'),
                    v='✔ عام' if ok else '✖ ممنوع', why='المتحف كاتبها Public Domain' if ok else 'مش عام أو بدون صورة',
                    img=o.get('primaryImageSmall') or '', page=o.get('objectURL'))
    with cf.ThreadPoolExecutor(3) as ex:
        return d.get('total'), list(ex.map(one, d.get('objectIDs') or []))


def sheet(rows, out):
    from io import BytesIO
    from PIL import Image, ImageDraw
    rows = [r for r in rows if r['img'] and not r['v'].startswith('✖')]
    if not rows:
        return print('ما فيش صور تنحط في الورقة')

    def pic(r):
        try: return Image.open(BytesIO(fetch(r['img']))).convert('RGB')
        except Exception: return None
    with cf.ThreadPoolExecutor(3) as ex:
        ims = list(ex.map(pic, rows))
    cols, w, h = 5, 360, 380
    S = Image.new('RGB', (cols * w, -(-len(rows) // cols) * h), (245, 240, 228)); d = ImageDraw.Draw(S)
    for k, (r, im) in enumerate(zip(rows, ims)):
        x, y = k % cols * w, k // cols * h
        if im:
            im.thumbnail((w - 20, h - 50)); S.paste(im, (x + (w - im.width) // 2, y + 8))
        d.text((x + 10, y + h - 34), f"{r['id']}  {'OK' if r['v'].startswith('✔') else '??'}  {str(r['date'])[:34]}", fill=(40, 30, 20))
    pathlib.Path(out).parent.mkdir(parents=True, exist_ok=True); S.save(out, quality=88); print('الورقة:', out)


def get(num, to):
    it = loc_item(num); v, why = verdict(it, it.get('access_restricted'))
    if not v.startswith('✔'):
        sys.exit(f'{v}: {why}. ما نزّلتهاش.')
    rs = json.loads(fetch(f'https://www.loc.gov/item/{num}/?fo=json&at=resources'))['resources']
    files = [f for r in rs for fs in r.get('files', []) for f in fs if f.get('mimetype') == 'image/jpeg' and f.get('url')]
    if not files:
        sys.exit('ما لقيتش ملف jpg للصورة.')
    best = max(files, key=lambda f: (f.get('width') or 0) * (f.get('height') or 0))
    to = pathlib.Path(to); to.mkdir(parents=True, exist_ok=True); out = to / f'loc-{num}.jpg'
    if out.exists():
        sys.exit(f'{out} موجود، ما بدّلتهاش.')
    fetch(best['url'], out)
    meta = dict(source='Library of Congress', page=f'https://www.loc.gov/item/{num}/', file=best['url'], title=it.get('title'),
                date=it.get('created_published'), author=it.get('contributor_names'), rights=it.get('rights_advisory'),
                verdict=f'{v}: {why}', day=str(datetime.date.today()))
    out.with_suffix('.source.json').write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding='utf-8')
    print(out, best.get('width'), 'x', best.get('height'), '|', v, why)


if __name__ == '__main__':
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('query', nargs='?'); a.add_argument('--n', type=int, default=24); a.add_argument('--met', action='store_true')
    a.add_argument('--sheet'); a.add_argument('--get'); a.add_argument('--to', default='assets/img'); a = a.parse_args()
    if a.get:
        get(a.get, a.to); sys.exit()
    if not a.query:
        sys.exit('اكتب كلمة البحث بالإنجليزي')
    total, rows = (met if a.met else loc)(a.query, a.n)
    print(f'النتايج كلها: {total} · هني: {len(rows)}')
    for r in rows:
        print(f"{r['v']} | {r['id']} | {r['date']} | {r['title'][:90]} | {r['why']}")
    if a.sheet:
        sheet(rows, a.sheet)
