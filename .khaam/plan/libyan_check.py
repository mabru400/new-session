#!/usr/bin/env python3
"""Check a narration script against the channel's Libyan dictionary
(.khaam/plan/libyan-dictionary.md) before any paid recording.

  python3 libyan_check.py script.txt                  # report only
  python3 libyan_check.py script.txt --voice-out v.txt  # also write the voice text

The report lists: words that are not Libyan (with the Libyan word to use),
words with ق (proposed ڨ, since Libyans say g), and words with ث ذ ظ
(western Libyan says ت د ض). The voice text applies only the sound rules
(ق→ڨ except the keep list, ث→ت, ذ→د, ظ→ض); word choices stay the writer's.
Update the lists below the same day the channel owner corrects a word.
"""
import re, sys, argparse

# not Libyan (or heavy Fusha) -> Libyan; the choice is ours (the owner, 2026-12-30), his corrections win
REPLACE = {
    # owner's own corrections
    "الرياجيل": "التريس", "رياجيل": "تريس", "الرجال": "التريس", "رجال": "تريس",
    "حياش": "حيشان", "الحياش": "الحيشان",
    # Fusha in speech
    "هذا": "هادا", "هذه": "هادي", "ذلك": "هداك", "تلك": "هديك",
    "الآن": "توّا", "الان": "توّا", "سوف": "بـ (بيمشي) / توّا",
    "ماذا": "شني / شن", "لماذا": "علاش", "كثير": "هلبا", "كثيرا": "هلبا", "كثيراً": "هلبا", "جدا": "هلبا", "جداً": "هلبا",
    "أريد": "نبّي", "اريد": "نبّي", "هكذا": "هكي", "نعم": "ايه", "لكي": "باش",
    "يوجد": "فيه", "لايوجد": "مفيش", "النساء": "النسوان", "نساء": "نسوان",
    "الذي": "اللي", "التي": "اللي", "الذين": "اللي", "اللذين": "اللي",
    "أبي": "بوي", "ابي": "بوي", "أمي": "يمّا", "الماء": "الميّة", "ماء": "ميّة", "ماي": "ميّة", "الماي": "الميّة",
    "جلس": "ڨعمز", "قفز": "نڨز", "سرق": "خنب", "صعب": "وعر",
    # other dialects
    "وش": "شني", "ايش": "شني", "إيش": "شني", "مب": "مش", "يبغى": "يبي", "أبغى": "نبّي", "زين": "باهي",
    "إزاي": "كيف", "ازاي": "كيف", "دلوقتي": "توّا", "عايز": "يبي", "كده": "هكي", "أوي": "هلبا",
    "هلق": "توّا", "هلّق": "توّا", "شو": "شني", "كتير": "هلبا", "بدي": "نبّي", "بدّي": "نبّي",
    "برشا": "هلبا", "شنوة": "شني", "شنوّة": "شني", "ياسر": "هلبا",
    "بزاف": "هلبا", "واش": "(سؤال بدون واش)", "دابا": "توّا",
    "واجد": "هلبا (واجد شرقي، أحمد غربي)",
    # chosen 2026-12-30: the owner's picks, then counts over 7,930 Libyan comments (dictionary, 📊)
    "ليش": "علاش", "علشان": "باش", "عشان": "باش",
    "لسه": "مازال", "لسا": "مازال", "لساته": "مازال", "لساتها": "مازالت", "لساتهم": "مازالوا",
    "بكرة": "غدوة", "بكره": "غدوة", "بكرا": "غدوة", "امبارح": "البارح",
    "دائما": "ديما", "دائماً": "ديما", "دايما": "ديما", "دايماً": "ديما",
    "فين": "وين", "مين": "منو", "محد": "مفيش حد", "بتاع": "متاع", "هيك": "هكي", "الحين": "توّا",
    "يسوي": "يدير", "نسوي": "ندير", "تسوي": "تدير", "سوي": "دير", "سوى": "دار",
    "تولد": "انولد (كان معناها وُلِد)",
    "احداشر": "حداش", "حداشر": "حداش", "اتناشر": "طناش", "اثناشر": "طناش", "تلتاشر": "تلطاش", "ثلاثاشر": "تلطاش",
    "اربعتاشر": "اربعطاش", "أربعتاشر": "اربعطاش", "خمستاشر": "خمسطاش", "ستاشر": "سطاش", "ستاش": "سطاش",
    "سبعتاشر": "سبعطاش", "تمنتاشر": "تمنطاش", "تسعتاشر": "تسعطاش",
}
PHRASES = {  # several words; checked on the whole line
    "لا يوجد": "مفيش", "ما فيه حد": "مفيش حد",
    "حد ما يشوفهم": "مفيش حد يشوف فيهم (قالها صاحب القناة)",
}
PATTERNS = [  # regex on the unmarked text -> what to write
    (r"(?<![\u0621-\u06D3])[وف]?شن (?:[يتن][\u0621-\u06D3]{2,}|[\u0621-\u06D3]{2,}وا|كان[\u0621-\u06D3]*|صار[\u0621-\u06D3]*|خلا[\u0621-\u06D3]*)(?![\u0621-\u06D3])",
     "قبل الفعل «شني» (شني خلّاك)، وقبل الاسم «شن»"),
    (r"(?<![\u0621-\u06D3])[وفبل]?هال(?!ة(?![\u0621-\u06D3]))[\u0621-\u06D3]{3,}", "«الـ… هادي / هادا» (القصة هادي)"),
]
# words that keep ق in the voice text (Fusha words, known names); add as the owner says
KEEP_Q = {
    "القرآن", "قرآن", "القدس", "قانون", "القانون", "استقلال", "الاستقلال", "القاهرة", "قرطاج",
    "القرن", "قرن", "قصر", "القصر", "قائد", "القائد", "قسنطينة", "قبرص", "قورينا",
    "تعليق", "تعليقات", "التعليقات", "التعليق", "حقيقة", "حقيقية", "الحقيقة", "وثيقة", "الوثيقة", "الوثائق",
}
# names the voice says wrong without marks: the voice text gets these marks, on the name only
# (the owner, 2026-12-29: marks on the rest of the words spoil the Libyan sound)
NAMES = {
    "غدامس": "غَدَامِس",
}
PREFIXES = ("وال", "فال", "بال", "كال", "لل", "ال", "و", "ف", "ب", "ل")
TASHKEEL = re.compile(r"[\u064B-\u0652\u0670\u0640]")

def bare(w):
    return TASHKEEL.sub("", w)

def split(w):
    """(prefix, stem) pairs: the word itself first, then without و ف ب ل ال."""
    w = bare(w); out = [("", w)]
    for p in PREFIXES:
        if w.startswith(p) and len(w) - len(p) >= 2:
            out.append((p, w[len(p):]))
    return out

def stems(w):
    return [s for _, s in split(w)]

def keep_q(w):
    return any(s in KEEP_Q or ("ال" + s) in KEEP_Q for s in stems(w))

def voice_word(w):
    for p, st in split(w):
        if st in NAMES:
            return p + NAMES[st]
    # water, not the number 100 (written مية, no shadda)
    w = w.replace("ميّة", "مَيّة")
    if "ق" in w and not keep_q(w):
        w = w.replace("ق", "ڨ")
    return w.replace("ث", "ت").replace("ذ", "د").replace("ظ", "ض")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("--voice-out")
    a = ap.parse_args()
    text = open(a.script, encoding="utf-8").read()
    words = re.findall(r"[\u0621-\u0652\u0670-\u06D3]+", text)  # letters and marks, never ، ؟ ؛
    bad, qs, tdz = [], [], []
    for w in words:
        hit = next((p + REPLACE[s] if p and not REPLACE[s].startswith("(") else REPLACE[s]
                    for p, s in split(w) if s in REPLACE), None)
        if hit and (w, hit) not in bad: bad.append((w, hit))
        if "ق" in w and not keep_q(w) and w not in [x for x, _ in qs]: qs.append((w, voice_word(w)))
        if re.search("[ثذظ]", w) and w not in [x for x, _ in tdz]: tdz.append((w, voice_word(w)))
    for ph, rep in PHRASES.items():
        if ph in bare(text): bad.append((ph, rep))
    for rx, rep in PATTERNS:
        for m in dict.fromkeys(re.findall(rx, bare(text))): bad.append((m, rep))
    print("١) كلمات مش ليبية (بدّلها في السكريبت):" if bad else "١) كلمات مش ليبية: ما فيه")
    for w, r in bad: print(f"   {w}  ←  {r}")
    print(f"٢) كلمات فيها ق، تنكتب ڨ في نص الصوت ({len(qs)}):" if qs else "٢) كلمات فيها ق: ما فيه")
    for w, r in qs: print(f"   {w}  ←  {r}")
    kept = sorted({w for w in words if "ق" in w and keep_q(w)})
    if kept: print("   تبقى ق (قائمة «تبقى ق»): " + "، ".join(kept))
    print(f"٣) ث ذ ظ ← ت د ض ({len(tdz)}):" if tdz else "٣) ث ذ ظ: ما فيه")
    for w, r in tdz: print(f"   {w}  ←  {r}")
    if a.voice_out:
        out = re.sub(r"[\u0621-\u0652\u0670-\u06D3]+", lambda m: voice_word(m.group(0)), text)
        open(a.voice_out, "w", encoding="utf-8").write(out)
        print(f"نص الصوت انكتب: {a.voice_out}")
    print("القرار من القاموس: بدّل بروحك، وما تسألش صاحب القناة على كل كلمة. تصحيحاته هي الأقوى.")

if __name__ == "__main__":
    main()
