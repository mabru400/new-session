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

# not Libyan (or heavy Fusha) -> Libyan; "?" marks a suggestion the owner has not confirmed
REPLACE = {
    # owner's own corrections
    "الرياجيل": "التريس", "رياجيل": "تريس", "الرجال": "التريس", "رجال": "تريس",
    # Fusha in speech
    "هذا": "هادا", "هذه": "هادي", "ذلك": "هداك", "تلك": "هديك",
    "الآن": "توّا", "الان": "توّا", "سوف": "بـ (بيمشي) / توّا",
    "ماذا": "شني / شن", "لماذا": "علاش ?", "كثير": "هلبا", "كثيرا": "هلبا", "كثيراً": "هلبا", "جدا": "هلبا", "جداً": "هلبا",
    "أريد": "نبّي", "اريد": "نبّي", "هكذا": "هكي", "نعم": "ايه", "لكي": "باش",
    "يوجد": "فيه", "لايوجد": "مفيش", "النساء": "النسوان", "نساء": "نسوان",
    "الذي": "اللي", "التي": "اللي", "الذين": "اللي", "اللذين": "اللي",
    "أبي": "بوي", "ابي": "بوي", "أمي": "يمّا", "الماء": "الماي", "ماء": "ماي",
    "جلس": "ڨعمز", "قفز": "نڨز", "سرق": "خنب", "صعب": "وعر",
    # other dialects
    "وش": "شني", "ايش": "شني", "إيش": "شني", "مب": "مش", "يبغى": "يبي", "أبغى": "نبّي", "زين": "باهي ?",
    "إزاي": "كيف", "ازاي": "كيف", "دلوقتي": "توّا", "عايز": "يبي", "كده": "هكي", "أوي": "هلبا",
    "هلق": "توّا", "هلّق": "توّا", "شو": "شني", "كتير": "هلبا", "بدي": "نبّي", "بدّي": "نبّي",
    "برشا": "هلبا", "شنوة": "شني", "شنوّة": "شني", "ياسر": "هلبا",
    "بزاف": "هلبا", "واش": "(سؤال بدون واش)", "دابا": "توّا",
    "واجد": "هلبا (واجد شرقي، أحمد غربي)",
}
PHRASES = {  # several words; checked on the whole line
    "لا يوجد": "مفيش", "ما فيه حد": "مفيش حد",
    "حد ما يشوفهم": "مفيش حد يشوف فيهم (قالها صاحب القناة)",
}
# words that keep ق in the voice text (Fusha words, known names); add as the owner says
KEEP_Q = {
    "القرآن", "قرآن", "القدس", "قانون", "القانون", "استقلال", "الاستقلال", "القاهرة", "قرطاج",
    "القرن", "قرن", "قصر", "القصر", "قائد", "القائد", "قسنطينة", "قبرص",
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
    if "ق" in w and not keep_q(w):
        w = w.replace("ق", "ڨ")
    return w.replace("ث", "ت").replace("ذ", "د").replace("ظ", "ض")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("--voice-out")
    a = ap.parse_args()
    text = open(a.script, encoding="utf-8").read()
    words = re.findall(r"[\u0600-\u06FF\u06A0-\u06FF]+", text)
    bad, qs, tdz = [], [], []
    for w in words:
        hit = next((p + REPLACE[s] if p and not REPLACE[s].startswith("(") else REPLACE[s]
                    for p, s in split(w) if s in REPLACE), None)
        if hit and (w, hit) not in bad: bad.append((w, hit))
        if "ق" in w and not keep_q(w) and w not in [x for x, _ in qs]: qs.append((w, voice_word(w)))
        if re.search("[ثذظ]", w) and w not in [x for x, _ in tdz]: tdz.append((w, voice_word(w)))
    for ph, rep in PHRASES.items():
        if ph in bare(text): bad.append((ph, rep))
    print("١) كلمات مو ليبية (بدّلها في السكريبت):" if bad else "١) كلمات مو ليبية: ما فيه")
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
    print("❓ أي بديل عليه «?» ما أكّده صاحب القناة: اسأله قبل التسجيل.")

if __name__ == "__main__":
    main()
