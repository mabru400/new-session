#!/usr/bin/env python3
"""فاحص السكريبت: يراجع كتابة الحكاية قبل أي تسجيل. بلاش، وما يتصل بالنت.

  python3 .khaam/plan/script_check.py <سكريبت.txt> [--changed "النهاية"] [--words <vo.words.json>] [--no-dialect]

القواعد الست (تجربة): script-rules.md. في راس ملف السكريبت سطرين يبدوا بـ # وما يتقروش في الصوت:
  # الحكاية: مين؟ يبي شني؟ شني يمنعه؟
  # المصادر: ويكيبيديا <رابط> | <مصدر تاني>

⚠ يتصلّح : شفناه في خط المشاهدة متاعنا (البداية، البداية بالمكان، جملة المكان، الختام).
💡 يتجرّب : نصيحة كتابة ما ثبتتش بأرقامنا: نجرّبوها ونقارنوا. (غدامس فيها قايمة معلومات وطولها 50 ث، وهي الأقوى.)
الأساس: غدامس ودرج في إنستغرام، و٩ فيديوهات في يوتيوب (.khaam/analytics/، ديسمبر 2026). قليل: لما تجي أرقام جديدة تتبدّل الحدود.
الفاحص يعدّ كلمات بس: ما يعرفش هل الحكاية حلوة، وما يتأكدش من المعلومات. القراية بصوت عالي تبقى لازمة.
الوقت محسوب بسرعة صوت أحمد (RATE، من تسجيلاتنا 2.1–2.4 كلمة في الثانية)، ولا بالضبط من --words.
"""
import argparse, json, pathlib, re, subprocess, sys, tempfile

RATE = 2.3
WORDS_MIN, WORDS_MAX = 75, 105        # حوالي ٣٣–٤٥ ثانية: اقتراح، مش مثبت
OPEN_MAX = 10                         # كلمات أول جملة (غدامس ٩، عزوزة ٣، درج ٨)
PLACE_BEFORE = 12.0                   # ث: جملة المكان قبلها طيّحت غدامس ودرج
LEAD_MAX = 1.0                        # ث: كلام عن المكان في أول الفيديو. غدامس 1.9 ث: راح 25% قبل «النساء»
DROP = (3.0, 10.0)                    # ث: وين يطلعوا الناس (القاعدة 4)
RUN = 4                               # جمل ورا بعض بلا ولا رابط حكاية
LONG = 15                             # كلمات في جملة وحدة
LINKS = set("لكن ولكن بس باش فجأة وفجأة لأن لأنه لأنها لأنهم لين لما ولما بعدها وبعدها وقتها ساعتها ونهار ومن وهم وهو وهي إلا علشان بعد وبعد".split())
SELF = set("أنا انا وانا وأنا أمي وأمي بوي حني جدي جدتي قلبي سمعت لقيت قالتلي قالي قلت عرفت ريت شفت".split())
WONDER = set("تخيلوا تصوروا علاش وعلاش كيف وكيف معقولة غريبة شني وشني شن وشن والله".split())
PLACE = re.compile(r'(?<!\w)و?(?:شرق|غرب|شمال|جنوب|كيلو|حدود|طرف|بعيدة على|بعيد على)(?!\w)')   # خريطة ومسافة
IN = set("في من وسط داخل جنب قريب عند".split())
SPOT = set("مدينة قرية بلاد بلد دولة واحة صحرا جبل جبال وادي جزيرة نجع".split())                     # مكان بلا اسم
TOWN = set("""ليبيا برقة فزان طرابلس بنغازي مصراتة غدامس غات درج نالوت كاباو جادو يفرن غريان ككلة زوارة صبراتة صرمان الزاوية
ترهونة زليتن لبدة الخمس سرت اجدابيا المرج البيضا شحات قورينا سوسة درنة طبرق طلميثة توكرة الكفرة سبها مرزق جرمة زويلة اوباري هون ودان
سوكنة اوجلة جالو اكاكوس تونس الجزاير المغرب مصر السودان تشاد روما ايطاليا اليونان قرطاج مالطا اسطنبول تركيا الشام العراق بغداد
اليمن الحجاز مكة الاندلس اسبانيا فرنسا بريطانيا لندن امريكا الصين الهند افريقيا اوروبا اسيا""".split())
TOWN_IN = set("درج الزاوية الخمس سرت المرج البيضا هون ودان المغرب".split())                          # ليها معنى تاني: تنحسب بعد «في» بس
FILL = set("في فيه فيها وفيه هناك كان كانت وكانت اسمها اسمه قديمة كبيرة صغيرة ليبية ليبي عربية".split())
NEAR = re.compile(r'(?<!\w)و?(?:جنب|قريب|قريبة)(?!\w)')
TALK = re.compile(r'(?<!\w)و?(?:سأل|قال|تقول)\w*')
ASK_OUT = re.compile(r'التعليقات|اشتركو|(?<!\w)و?اكتبوا?(?:ه|ها)?(?!\w)|تابعو')
UNITS = "واحد اتنين زوز تلاتة ثلاثة أربعة خمسة ستة سبعة تمنية ثمنية تسعة عشرة حداش طناش تلطاش اربعطاش خمسطاش سطاش سبعطاش تمنطاش ثمنطاش تسعطاش عشرين تلاتين ثلاثين أربعين خمسين ستين سبعين تمانين ثمانين تسعين مية ميتين تلتمية ربعمية خمسمية ستمية سبعمية تمنمية تسعمية ألف ألفين آلاف خمستاشر ستاش"
NUMS = {p + w for w in UNITS.split() for p in ('', 'و')}


def norm(s):
    return re.sub('[\u064b-\u0652\u0640]', '', s).replace('ڨ', 'ق')


def words(s):
    return re.findall('[\u0621-\u064a\u0660-\u0669\\d]+', norm(s))


def lead_place(s):
    """(كم كلمة، فيها اسم؟) لو الجملة تبدا بالمكان: «في ليبيا فيه مدينة… النساء» = 4. لو لا: (0، لا)."""
    w = [re.sub('اء$', 'ا', re.sub('[أإآ]', 'ا', x)) for x in words(s)]
    bare = lambda x: x[2:] if x.startswith('ال') else x
    town = lambda x, after: x in TOWN and (after or x not in TOWN_IN)
    spot = lambda x: bare(x) in SPOT
    if not w:
        return 0, False
    if w[0] in IN:                                                  # «في ليبيا»، «في خزنة روما»، «وسط صحرا ليبيا»
        k = next((i for i in (1, 2) if i < len(w) and (town(w[i], True) or spot(w[i]))), None)
        if k is None or (k == 2 and w[1] in IN):
            return 0, False
    elif town(w[0], False) or spot(w[0]):
        k = 0
    else:
        return 0, False
    while k + 1 < len(w) and (w[k + 1] in FILL or spot(w[k + 1]) or town(w[k + 1], w[k] in IN or spot(w[k]))):
        k += 1
    return k + 1, any(x in TOWN for x in w[:k + 1])


def linked(s):
    """رابط حكاية في أول كلمتين من أي جزء («ستة آلاف بس» مش رابط)، ولا الراوي نفسه في المشهد."""
    return any(LINKS & set(words(c)[:2]) for c in re.split('[،:…]', s)) or bool(SELF & set(words(s))) or s.endswith(('؟', '?'))


def numbers(s):
    """كلمات الأرقام؛ «واحد» و«مية» (الميّة!) تنحسب كان جنبها رقم."""
    w = words(s); isn = lambda i: 0 <= i < len(w) and (w[i] in NUMS or w[i].isdigit())
    return [x for i, x in enumerate(w) if isn(i) and (x not in ('واحد', 'وواحد', 'مية', 'ومية') or isn(i - 1) or isn(i + 1))]


def header(text):
    """سطور # (الحكاية، المصادر) تتشال من الكلام المقري."""
    head, body = {}, []
    for line in text.lstrip('\ufeff').split('\n'):
        if line.lstrip().startswith('#'):
            k, _, v = line.lstrip('# \t').partition(':')
            head[k.strip()] = v.strip()
        else:
            body.append(line)
    return head, '\n'.join(body)


def sentences(text):
    text = re.sub(r'\[[^\]]*\]', ' ', text)                        # [snappy]
    return [p.strip() for p in re.findall(r'[^.!؟?\n]+[.!؟?]*', text) if words(p)]


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('script'); p.add_argument('--changed'); p.add_argument('--words'); p.add_argument('--no-dialect', action='store_true')
    a = p.parse_args()
    head, body = header(pathlib.Path(a.script).read_text(encoding='utf-8'))
    S = sentences(body)
    if not S:
        sys.exit('السكريبت فاضي')
    n = [len(words(s)) for s in S]; total = sum(n)
    ends = None
    if a.words:
        j = json.loads(pathlib.Path(a.words).read_text(encoding='utf-8')); w = j if isinstance(j, list) else j['words']
        if len(w) == total:
            ends = [x.get('end', x.get('e')) for x in w]
        else:
            print(f'(ملف الوقت فيه {len(w)} كلمة والسكريبت {total}: حسبنا بالسرعة)')
    at = lambda k: 0.0 if k <= 0 else (ends[k - 1] if ends else k / RATE)
    start = [at(sum(n[:i])) for i in range(len(S))]; end = [at(sum(n[:i + 1])) for i in range(len(S))]
    fix, tryit, good = [], [], []
    if head.get('الحكاية'):
        good.append('جملة الحكاية مكتوبة: ' + head['الحكاية'])
    else:
        tryit.append('القاعدة 1: اكتب في الراس «# الحكاية: مين؟ يبي شني؟ شني يمنعه؟» قبل السكريبت')
    src = [x for x in head.get('المصادر', '').split('|') if x.strip()]
    if len(src) >= 2:
        good.append(f'المصادر {len(src)}')
    else:
        tryit.append(f'القاعدة 2: «# المصادر:» فيها {len(src)}، نبوا اتنين مفصولين بـ | (ويكيبيديا الأول)')
    last = len(S)                                                   # أول جملة من الختام
    while last > 1 and (ASK_OUT.search(norm(S[last - 1])) or (S[last - 1].endswith(('؟', '?')) and words(S[last - 1])[0].startswith('وانتو'))):
        last -= 1
    story = range(last)

    if n[0] > OPEN_MAX:
        fix.append(f'البداية طويلة: {n[0]} كلمة ({end[0]:.1f} ث). نبوها {OPEN_MAX} بالكتير: «{S[0]}»')
    elif re.search(r'(?<!\w)كلمة(?!\w)|في بالك', norm(S[0])):
        fix.append(f'البداية على كلمة، مش على ناس يديروا حاجة (درج: أكتر من النص راحوا في أول 3 ث): «{S[0]}»')
    else:
        good.append(f'البداية قصيرة ({end[0]:.1f} ث)')

    lead, named = lead_place(S[0])
    if lead:
        t, said = at(lead), ' '.join(re.sub(r'\[[^\]]*\]', ' ', S[0]).split()[:lead]).strip('،…:!. ')
        if t >= LEAD_MAX:
            fix.append(f'يبدا بالمكان: «{said}» واخدة {t:.1f} ث قبل الحاجة الغريبة (غدامس: راح 25% في أول ثانيتين هكي). الحاجة الغريبة أول كلمة، والمكان بعدها')
        elif named:
            tryit.append(f'أول كلمة اسم مكان («{said}»، {t:.1f} ث): نبدوا بالحاجة الغريبة، والمكان بعدها؟')
    else:
        good.append('ما يبداش باسم المكان')

    place = [i for i in story if start[i] < PLACE_BEFORE and PLACE.search(norm(S[i]))]
    near = [i for i in story if i not in place and start[i] < PLACE_BEFORE and NEAR.search(norm(S[i]))]
    for i in place:
        fix.append(f'جملة مكان في الثانية {start[i]:.0f}: تنكتب على الشاشة، ولا تتأخر بعد الثانية 12: «{S[i]}»')
    for i in near:
        tryit.append(f'اسم مكان في الثانية {start[i]:.0f}، ينفع على الشاشة بس؟ «{S[i]}»')
    if not place and not near and not lead:
        good.append('ما فيش جملة مكان ومسافة في الأول')

    run, runs = [], []
    for i in list(story)[1:]:
        if linked(S[i]):
            runs.append(run); run = []
        else:
            run.append(i)
    runs = [r for r in runs + [run] if len(r) >= RUN]
    for r in runs:
        tryit.append(f'{len(r)} جمل ورا بعض معلومات بلا رابط ({start[r[0]]:.0f}–{end[r[-1]]:.0f} ث): ننقّصوا، ولا نربطوا بـ«لكن / باش / وفجأة»:\n'
                   + '\n'.join(f'      - {S[i]}' for i in r))
    if not runs:
        good.append('الجمل مربوطة ببعضها')

    num = [w for s in S for w in numbers(s)]
    years = sum(w[i] == 'سنة' and w[i + 1] in NUMS for w in map(words, S) for i in range(len(w) - 1))
    if len(num) / total > .08:
        tryit.append(f'الأرقام واخدة {len(num)} كلمة من {total} (حوالي {len(num) / RATE:.0f} ث، والتواريخ {years}): ننقلوا منها للشاشة. (الميلاد والوفاة في الشخصيات طلبهم صاحب القناة: يقعدوا)')
    else:
        good.append('الأرقام قليلة في الصوت')

    if total > WORDS_MAX or total < WORDS_MIN:
        tryit.append(f'الطول {total} كلمة، حوالي {end[-1]:.0f} ث: نبوه بين {WORDS_MIN} و{WORDS_MAX} كلمة (33–45 ث)')
    else:
        good.append(f'الطول {total} كلمة، حوالي {end[-1]:.0f} ث')
    for i in story:
        if n[i] >= LONG:
            tryit.append(f'جملة طويلة ({n[i]} كلمة)، نقسموها: «{S[i]}»')

    if any(ASK_OUT.search(norm(s)) for s in S[last:]):
        q = next((s for s in S[last:] if s.endswith(('؟', '?'))), '')
        fix.append(f'الختام فيه «اكتبوا في التعليقات» (غدامس: أكتر من نص اللي باقيين طلعوا وقتها). نوقفوا على: «{S[last - 1]}»' + (f'\n      والسؤال للتعليق المثبّت: «{q}»' if q else ''))
    elif last < len(S):
        tryit.append(f'الختام سؤال للمشاهد: ينفع في التعليق المثبّت، ونوقفوا على «{S[last - 1]}»')
    else:
        good.append('الختام على الحكاية نفسها')

    qs = [i for i in story if S[i].endswith(('؟', '?')) and DROP[0] <= end[i] <= DROP[1]]
    if qs:
        good.append(f'فيه سؤال وين يطلعوا الناس: «{S[qs[0]]}» ({end[qs[0]]:.0f} ث)')
    else:
        later = next((i for i in story if S[i].endswith(('؟', '?')) and end[i] > DROP[1] and not TALK.search(norm(S[i]))), None)
        tryit.append('ما فيش سؤال بين الثانية 3 و10، وين يطلعوا الناس' + (f'. عندنا واحد في الثانية {end[later]:.0f}، نقدّموه؟ «{S[later]}»' if later is not None else ''))
    toks = {w for i in story for w in words(S[i])}
    if toks & SELF:
        good.append('الراوي حاضر: ' + '، '.join(sorted(toks & SELF)[:4]))
    elif (toks := {w for i in story if not TALK.search(norm(S[i])) for w in words(S[i])}) & WONDER:
        good.append('الراوي يسأل ويستغرب: ' + '، '.join(sorted(toks & WONDER)[:4]))
    else:
        tryit.append('الراوي يحكي زي الأخبار: يستغرب ولا يسأل مرة. في القصص الحقيقية ما نخترعوش ذكريات')
    if a.changed:
        good.append(f'الحاجة الوحدة اللي بدّلناها هذي المرة: {a.changed}')
    else:
        tryit.append('شني الحاجة الوحدة اللي بدّلناها هذي المرة؟ (--changed) باش نقارنوا الأرقام')

    print(f'# {a.script}\n{total} كلمة · {len(S)} جملة · حوالي {end[-1]:.0f} ث\n')
    for mark, name, rows in (('⚠', 'يتصلّح', fix), ('💡', 'يتجرّب', tryit), ('✔', 'باهي', good)):
        if rows:
            print(f'{mark} {name} ({len(rows)})'); print('\n'.join(f'  {i}. {r}' for i, r in enumerate(rows, 1)) + '\n')
    print('بالعين في الصور: أول صورة فيها حركة وحاجة غريبة (القاعدة 3).\n')
    if not a.no_dialect:
        print('— اللهجة —', flush=True)
        with tempfile.TemporaryDirectory() as d:            # سطور الراس ما تنفحصش لهجتها
            t = pathlib.Path(d, 'script.txt'); t.write_text(body, encoding='utf-8')
            subprocess.run([sys.executable, str(pathlib.Path(__file__).with_name('libyan_check.py')), str(t)])


if __name__ == '__main__':
    main()
