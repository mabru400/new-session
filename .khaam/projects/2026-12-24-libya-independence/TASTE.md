# TASTE – استقلال ليبيا (دفتر فضول)
Updated: 2026-12-24 · by: Claude · current version: v1 (draft)
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** Libya's independence for its 75th anniversary (24 Dec 2026): the first country to become independent by a United Nations decision; Italy from 1911, the resistance and Omar al-Mukhtar in the Green Mountain, the country split after the Second World War (Britain in Tripolitania and Cyrenaica, France in Fezzan), UN resolution 289 (IV) of 21 Nov 1949, King Idris proclaiming independence from Benghazi on 24 Dec 1951, the three regions united under one flag.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 52.7 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، كيف تحتفلوا بعيد الاستقلال؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (104 words), sources in plan/facts.md. Politically neutral: the history of 1951 and the celebration only (no 1969, no 2011, no meanings of the colours). The king is not drawn: the balcony shows its microphone.
- **Places (compositions/story.html, 11):** A hook: the independence flag waving high in the morning sky, hand flags rising at the bottom, a light band runs over the cloth on «ليبيا» · B 1911 in sepia: Tripoli's castle, two steam warships with a small tricolour glide in with smoke, tags «١٩١١» and «٣٢ سنة» · C the Green Mountain at dusk: people on the slope raise their arms on «قاوموا», a man in white (faceless, from the side) points at the mountain · D the notebook map: the Italian ship leaves north on «طلعوا», the borders draw on «مقسومة», the British tint on «الإنجليز», the French on «والفرنسيين», the three names on their words, a small legend · E the assembly hall (a plain globe of our own, not the UN emblem): the voting cards go up on «صوّتت», the tag «٢١ نوفمبر ١٩٤٩», the stamp «قرار ٢٨٩» on «تستقل» · F a tear-off calendar: three pages torn, «٢٤» ringed, «ديسمبر ١٩٥١» underlined · G Benghazi: the palace with its balcony, the microphone's radio waves on «أعلن», the crowd cheers on «الاستقلال», the tag «بنغازي» · H the map: the borders wiped on «وتوحّدت», one colour, each name nods, «ليبيا» · I the flag builds on its words: red, black, green, the crescent, the star · J today: night, the castle, fireworks, «٧٥» and «١٩٥١ – ٢٠٢٦» · K the notebook end card (bubble, dots, Fudool with a small flag).
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/barbary.js + src/independence.js).

## 2. Theme & feel
- **Mood:** proud · celebratory · triumphant.
- **World:** a clear morning sky for the flag, sepia for 1911, a green mountain at dusk, the notebook for the map, a warm wall and a gold hall, a white palace in the sun, a night of fireworks.

## 3. Visual design system
- **The flag (K.IND in src/independence.js):** red #d8262f, black #1d1b1b, green #2b9a4a, 1:2 with stripes 1:2:1, the white crescent opening to the fly with the star beside it; it waves as 64 clipped strips of one drawing (S.wave on y), its parts can be built one by one (svgMove inside the drawing).
- **Map:** K.LIBYA_D with stylised provinces: the Tripolitania/Cyrenaica border at x 566, the Fezzan line at y 990; British tint #c0504a, French #4a72b0, united #e0a040.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c, top 320. Numbers without the ٬ separator.
- **Rules kept:** suns at y ≥ 720; notebook pages at top ≥ 690; nothing at rest in the caption band (250–560).
- **Cover (cover/index.html):** the waving flag in the morning sky, hand flags at the bottom, Fudool with a small flag, the dark panel «استقلال ليبيا / ٢٤ ديسمبر ١٩٥١», the orange tag «الذكرى ٧٥», «دفتر فضول» at the bottom.

## 4. Motion language
- A new place every sentence or two; cuts, fades and a whip; a push, a pan or both in every place; meaning moves: the glint on «ليبيا», the ships on «دخلوا», the tags on «ألف» and «ثلاثين», arms up on «قاوموا», the ship leaving on «طلعوا», the borders on «مقسومة», the tints and names on their words, the cards on «صوّتت», the stamp on «تستقل», the calendar on «ويوم», the radio on «أعلن», the cheer on «الاستقلال», the borders wiped on «وتوحّدت», the flag's parts on «أحمر»، «وأسود»، «وأخضر»، «هلال»، «ونجمة», «٧٥» on «وسبعين».

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (259 credits, XIYnCthAkKMmHa43o8yu), tightened to 50.47 s (`--hold "هي=0.5" "كل=0.6" --stop 0.3 --comma 0.2 --gain "اكتبوا..التعليقات=2.5"`).
- **Music:** «Solis Triumphi» by Vrymaa (Freesound 770059, CC0), from 0 s; mood proud · celebratory · triumphant; why: the 75th independence day, a victorious piece with horns and drums for the flag and the celebration; not Acacus's kalimba, Tripoli's duduk or Juha's pizzicato. It dips 7 dB under the ship's horn (6.7–9.6 s).
- **Bed:** desert wind (Freesound 104320, CC0) over the Green Mountain only. The flag-waving and sea recordings were tried and dropped: each left a steady floor (static-floor WARN).
- **Effects (5):** ship horn (Freesound 208714, one blast) 6.7 on «دخلوا» · stamp-press 27.86 on «تستقل» · paper-tear 28.2 on the calendar · crowd cheering (Freesound 221568) 33.3 on «الاستقلال» · fireworks (Freesound 235338, 21.0–25.9 s of it) 42.6.

## 5b. Checks (draft v1)
- check_mix: PASSED, no WARN: −14.0 LUFS, −2.2 dBTP. The flag-waving and sea beds gave a static-floor WARN and were dropped; the ship's horn first sank under the music, then at 0 dB buzzed (253 Hz) and topped the voice: one blast at −6 dB with a 7 dB music dip fixed both.
- check_pace: P1 0.1 s · P2 2.07 words/s · P3 2.5% (longest gap 0.54 s) · P4 13 changes, mean gap 3.8 s (longest 7.5) · P5 longest big-change gap 7.6 s · P6 6.42% · P7 2 dead seconds (23–25, the hall before the cards) · end hold 0.0 s. All ok.
- check_frames, check_workers, check_layout: PASSED.
- The waving flag (K.IND.flag): 64 strips, each one rectangle filled with the whole flag as a pattern (a clipped <use> per strip left a thin dark line at every strip edge on the white crescent: Chrome blends each shape of a clipped group at the soft edge); each strip leans by skewY so neighbours meet edge to edge (no steps), on an exact sine (I.wave: the kit's S.wave eases its first piece sine.out, which pulled neighbours up to 5 px apart in the first second); the light on the folds is a repeating gradient inside the cloth, moving with the wave.
- After the draft: the calendar moved down 100 px (its top had sat close under the two-line caption), and «ليبيا» on the united map pops 0.65 s after the borders go (it came late, on «وفزان»).

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 7. Technical setup
- HyperFrames 0.8.225 (`HYPERFRAMES_NO_TELEMETRY=1`), index.html 52.7 s, compositions/story.html + word-lit.html, timing.js from assets/vo/vo.words.json, assets/mix.wav from plan/sound.json.

## 8. Do / Don't
- No face on any person; the king is not drawn; Omar al-Mukhtar only as a faceless man in white from the side.
- Neutral history: nothing about later politics.

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.

## 10. Decision history
- 2026-12-24: «شي رايك هيك تدير لنا ريلز؟ عن استقلال ليبيا، لأن اليوم هو عيد الاستقلال.»: a 9:16 Reel for every platform, built whole at once.

## 11. Continue-in-a-new-chat checklist
- Read PROGRESS.md; the take is paid: never generate it again.
