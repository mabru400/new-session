# TASTE – عيشة قنديشة (دفتر فضول)
Updated: 2026-12-20 · by: Claude · current version: v1 (being built)
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** who «عيشة قنديشة» is in Moroccan folklore (as the sources say, hedged: a beautiful woman in white with hooves, by the rivers, who calls lone walkers; maybe a brave woman who fought the Portuguese until they thought her a jinniya, maybe much older), then Yassine's childhood night: his grandfather warns him off the wadi, he hears his name from the reeds, sees something white, does not turn round and runs home. Morning: his cousin was laughing behind the reeds, and the white thing was a sheet on the line. Since then he laughs at the name.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 49.6 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، سمعتوا بعيشة قنديشة قبل؟ اكتبوا في التعليقات».
- **Story:** script plan/vo/script.txt (108 words). Folklore facts from plan/facts.md; Yassine, his grandfather, his cousin and the sheet are ours.
- **Places (compositions/story.html, 14):** A hook: the woman in white (mono #cfd6ee) across the moonlit wadi, reeds front and back, her reflection, the arm beckons on «ناداك» · B a Moroccan town gate at night (red wall, merlons, zellige band, horseshoe arch, lanterns), she glows in the lane · C close: the haik sways, the camera drops ×2.7 to the hooves on «حوافر» · D the bank: a lone man walks and stops on «بروحه», she beckons small on the far bank · E the notebook page: sketch 1 (sea, fort, the ship slides in on «البرتغاليين», she raises a sword on «حاربت», orange hooves and sparks on «جنّية»), orange «؟» on «أصلها» · F ruins under the moon (columns, a lintel, an arch, fallen drums): cut in on «وفيه», she fades into them on «بواجد» (added after the first pace check: the page alone held 8.6 s with no big change) · G dusk: the grandfather on a bench wags and points on «للوادي», the boy nods · H the reed path at night: the boy stops on «وسمع», the reeds rustle on each «ياسين» · I the far sheet glows white behind the reeds, the boy walks stiffly on · I2 he runs into the lit door, it shuts, two heartbeats on «وقلبه يدق» · J morning: the cousin steps out of the reeds on «بنت» and laughs from «تضحك» · K tight on the sheet, pulls back on «ملاية» · L grandfather, boy and girl laugh · M the notebook end card (bubble, dots, Fudool).
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/qandisha.js).

## 2. Theme & feel
- **Mood:** a night tale · a little scary · then funny and warm.
- **World:** a Moroccan wadi with tall reeds under a full moon, a red town wall, a sandy morning by the sea.

## 3. Visual design system
- **She (src/qandisha.js):** a white haik #ece8de (shade #c7c2b8, light #fbf9f3) from the crown to the hem, the hood opening only dark #0a0b14 (never a face), pale hands #d8c6b6, goat legs #5a4a40 / #7a6656 with cloven hooves #1b1514; moonlit rim #c9d8ff. Far away she is one pale colour (#cfd6ee); on the page she is ink #86603f with orange hooves.
- **Reeds:** night #2a3350-ish canes, morning #6a8a3a / #4e6e2a with plumes #efe2b0; each clump sways and rustles (K.rustle).
- **The sheet:** white cloth on a rope between two poles, the cloth morphs and its flap waves.
- **Moroccan house (maHouse):** red-ochre wall, stepped merlons, a diamond band, a horseshoe door.
- **People:** faceless kit figures. Boy (Yassine) #c8553d / #33456a; girl dress #e0a43a, long hair; grandfather thobe_brown, white kufi, seated, a stick.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c.
- **Rule found on the final look:** no moon or sun under the caption band: they sit at y ≥ 720 (bank 800, path 820, white 730, ruins 880, morning 820–840); a white thing that fills the top of a close-up gets a night scrim (#scrim, rgba(10,13,30,0.8) down to 72% of 1000 px) while it is there.

## 4. Motion language
- A new place every sentence or two; cuts (one into the ruins on «وفيه»), fades into E, G, J and M.
- Camera: a push in every place; meaning moves: the drop to the hooves (×2.7, origin from aim()), the push into the path on «ياسين», the heartbeat thumps, the pull-back from the sheet on «ملاية».
- The reveal: a figure that must hide behind reeds stands on the same layer as the reeds, drawn before them (the ground layer covers anything on "near" below the horizon).

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (seed 11, 245 credits), tightened to 47.63 s, 2.28 words/s, held beat 0.58 s before «الصبح».
- **Music:** playful-pizzicato (younoise, CC0) from 0.254 s, +1 dB, dips: 6 dB in the hook, 8 dB under the night (3.2–12.3), 3 under the grandfather, 10 under the reed path (25.5–32.3), 6 under the run, 5 under the rooster.
- **Beds:** amb-night-crickets (0–12.29 offset 6; 25.53–34.83 offset 30), amb-dawn-birds (34.83–44.19).
- **Effects (8):** page-flip 12.35, 44.3 · pencil-strokes 13.5 · footsteps-sand 25.62 (walk), 32.34 (run) · door-creak 33.56 · rooster-crow 35.0 · cloth-rustle 38.25 (the sheet).

## 5b. Checks (draft v1)
- check_pace: P1 0.01 s · P2 2.28 words/s · P3 1.2% · P4 mean gap 3.1 s (longest 5.8) · P5 longest big-change gap 6.8 s · P6 7.6% · P7 1 dead second. All ok.
- check_mix: PASSED, no WARN: −14.0 LUFS, −2.2 dBTP, voice 13.1 dB over bed + effects, 8.5 dB on a phone.
- check_frames, check_workers, check_layout: PASSED (the page «؟» moved to [445, 1010], the page lowered 50 px and its push aimed at [560, 700] so the paper never rises into the second caption line).
- Sound fix found here: a bed "offset" must leave the length it plays inside the recording (all three beds are 30 s); offset 30 hung the mixer.

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.
