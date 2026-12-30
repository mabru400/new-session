# TASTE – دفتر فضول (افتتاحية القناة)
Updated: 2026-12-19 · current version: معاينة v1 → renders/previews/افتتاحية دفتر فضول - معاينة v1.mp4
Status of this file: draft (waiting for the user's notes on preview v1)

## 1. Brief
- Channel intro for «دفتر فضول» (Arabic stories, real and fictional, Libyan dialect, narrated by «الكاتب»). 9:16, 1080×1920, 30 fps, 9.5 s, no voice, music.
- Story: a closed leather notebook with the label «دفتر فضول / قصص بالليبي» (frame 0 = thumbnail) → Fudool's ginger tail wags from between the pages → it slides in, the cover opens on its right edge → a fountain pen writes «دفتر فضول» stroke by stroke → «قصص حقيقية وخيالية… بالليبي» word by word → Fudool peeks over the page's top edge, paws on it → the writer sketched small (faceless) in the bottom-left corner → blink, ear twitch.
- Pipeline A (code-drawn, HyperFrames 0.8.225, GSAP local in assets/gsap.min.js because jsDelivr is blocked in the cloud session).

## 2–3. Look
- Desk #3a271a (radial to #5a3c26 / #1f140c) with feTurbulence wood grain; leather cover #6e3f22 with a dashed stitch, a dark band, a cream label #ead9b6.
- Page #efe2c4, ruled lines rgba(120,95,60,.28) every 79 px, red margin on the right. Ink #5a3a1e. Fudool ginger #e07b2a, stripes #b5581a, muzzle #f6d1a8, inner ears #f2a7a0.
- Fonts: Aref Ruqaa Bold (assets/fonts/display.ttf, OFL) for the name, 190 px written on; Markazi Text (text.ttf, OFL) 600, 60 px for the tagline.

## 4. Motion
- Camera: 1.00→1.05 (0–2 s), 1.05→1.12 (2.1–3.5 s), then a keyframed drift 1.12→1.2→1.15 with a small pan to the end.
- Writing with kit/write-on.js (assets/write/title.js), the pen follows the real pen line. Tagline words fade/rise 0.35 s power3.out, 0.18 s apart. Cat back.out(1.6).
- Pace (check_pace on v1): PASSED. WARN P4 (one picture change only, mean gap 4.8 s): it is one continuous shot of one notebook on purpose.

## 5. Sound
- Music: playful-pizzicato (younoise, CC0), mood playful · curious · light; why: a story channel with a curious cat. -15.2 LUFS finished mix, -2.1 dBTP.
- Motion sound (motion_sfx.py, 12 moves) + real recordings: page-flip on the cover, pencil-strokes on the writer sketch, the real pen on the writing.
- check_mix PASSED. WARN: a few light pops (tail at 1.05 s, blink at 8.45 s, one tagline tick) sit near the music level: kept light on purpose, they are small moves.

## 9. Feedback rules (append-only)
- 2026-12-19: the user approved preview v1 as it was («أطلع النسخة النهائية»).
