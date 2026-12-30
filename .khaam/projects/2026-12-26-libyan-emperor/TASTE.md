# TASTE – الإمبراطور الليبي (دفتر فضول)
Updated: 2026-12-26 · by: Claude · current version: v1 (delivered)
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** Septimius Severus, born in Leptis Magna (by Al-Khums) in 145, who spoke Punic as a child and Latin with an African accent all his life; in 193 the Praetorian Guard sold the throne at auction, his legions on the Danube called him emperor, he marched on Rome, reigned 18 years, beat his rivals, enlarged and adorned Leptis (forum, harbour, the arch in his name), died far away in Britain (York) in 211; Leptis and its arch still stand.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 50.4 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، زرتوا لبدة قبل؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (103 words), sources in plan/facts.md. Neutral history only.
- **Places (compositions/story.html, 12):** A rome: golden dusk, the Colosseum and a temple, the emperor in white and purple with a gold laurel (faceless), two eagle standards, legionaries in bronze helmets with red crests; spears thrust on «حكمها», an orange ink ring on «ليبي» · B birth: the notebook map, Rome, then Leptis on «تولّد», ringed on «لبدة», «(الخمس)», the tag «سنة ١٤٥» · C youth: Leptis by the sea, a colonnade, a lighthouse, a palm; a boy with a bubble of Punic letters on «البونيقية», he grows into a man on «وطول», «SALVE!» on «اللاتيني» that wobbles with orange squiggles on «بلهجة» · D auction: the palace hall at night, the empty throne, two praetorians (white tunics, blue oval shields) slide in on «الحرس», a «للبيع» sign drops and swings on «باعوا», the gavel strikes on «مزاد»، «لأعلى»، «سعر», gold coins rain · E danube: dusk on the river, tents and a fire, the legion raises hands and spears on «نادوه», the general's red cloak turns purple and the laurel lands on «إمبراطور», the tag «نهر الدانوب» · F march: the map, the Danube, the Alps, the red route to Rome drawn on «ومشى بيهم على روما» · G reign: the throne room, 18 orange tally marks on «ثمنطاش», «١٩٣ – ٢١١», the rivals' banners fall on «وغلب», the purple eagle rises on «نافسوه» · H build: Leptis rebuilt: the tag «لبدة», the columns rise on «كبّرها», the beam drops on «وزيّنها», the forum's paving on «بساحة», the lighthouse rises and a ship sails in on «وميناء», the arch with «SEPTIMIVS · SEVERVS» pops on «وقوس» and glows on «اسمه» · I city: the finished city at golden hour, walkers, palms, birds, a light sweep on «أجمل» · J north: the map from Leptis to York, the route on «بعيد», York and the tag «بريطانيا» · K today: the ruins by the sea, the arch standing, a visitor pointing and a boy looking up, Fudool on a fallen drum, an orange ring on «وقوسه» · L end: the notebook, the bubble with three dots, Fudool, a small ink arch in the page corner.
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/barbary.js + src/independence.js + src/rome.js).

## 2. Theme & feel
- **Mood:** majestic · ancient · imperial.
- **World:** golden-hour Rome, the cream notebook map, Leptis in daylight by a blue sea, a dark-red palace hall, a dusk river camp, the restored ruins under a noon sky.

## 3. Visual design system
- **Rome kit (K.ROME in src/rome.js):** marble and stone sets (lit/mid/sh/dk), gold #e0b450 (goldD, goldL), purple #5b2a6e, red #a8322a, bronze #b8873e; temple, Colosseum, colonnade, the Leptis tetrapylon front with its Latin inscription, lighthouse, merchant ship, eagle standard (raised feathered wings, head in profile with a hooked beak), throne, gavel, tent, shield, laurel, Punic-like glyphs, bubbles, coins; the Mediterranean, Atlantic and Danube drawn by hand (M.proj, M.map).
- **People:** the emperor is S.figure(bisht, robe #efe8da, cloak purple, gold trim, hair) with M.laurel placed by M.headOf, which reads the head from the figure's own path (figureJoints alone put it 15–20 px off). Legionaries: thobe tunic red, a bronze helmet drawn over the cap (dome, neck guard, a red crest), spear and shield in a kit group.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c, top 320. Numbers spoken as words shown in digits.
- **Rules kept:** nothing at rest in the caption band (the rising eagle was lowered to h 640 to stay under y 800); notebook pages at top ≥ 690; no face, no speck over a head.
- **Cover (cover/index.html):** golden Rome, the temple and the Colosseum, the emperor in purple with his laurel, two eagle standards, Fudool, the dark panel «إمبراطور ليبي / حكم روما!», the orange tag «من لبدة», «دفتر فضول» at the bottom.

## 4. Motion language
- A new place every sentence or two (12 places in 50 s); whips, fades and cuts; a push, a pan or both in every place; meaning moves on the words listed in §1.
- Seek-safe: one tween per property, fromTo with immediateRender false, svgMove for any move with an origin (a GSAP tween of y with svgOrigin and scale left a 33 px offset on the laurel at the end: never mix them).

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (245 credits, Cr1iZq5gtZxnLclxr2Tf), tightened from 51.6 s to 48.2 s.
- **Music:** «Imperial Orchestra» by Tomentum+ (Freesound 719374, CC0), from 0 s; mood majestic · ancient · imperial; why: a Roman emperor from Leptis, an imperial orchestral piece for the legions, the throne and the arch; not the independence trumpets, Acacus's kalimba, Tripoli's qanun or Juha's pizzicato. It dips 5 dB under the coins (19.4–21.6 s).
- **Bed:** none (the music carries the whole length).
- **Effects (6, at most 5 in any 10 s):** three gavel knocks (Freesound 173941) on «مزاد» 18.29, «لأعلى» 18.97, «سعر» 19.49 · coin spill (Freesound 184372) 19.55 · war cry (Freesound 521831) 23.2 on «نادوه» · seagulls (Freesound 510917, 4–8 s of it) 33.3 on «وميناء».

## 5b. Checks (draft v1, v2 and the final)
- check_mix: PASSED, no WARN after the coin dip: −14.0 LUFS, −2.2 dBTP, voice over music middle 21.5 dB.
- check_pace: P1 0.04 s · P2 2.15 words/s · P3 3.1% (longest gap 0.56 s) · P4 13 changes, mean gap 3.6 s (longest 5.2) · P5 longest big-change gap 6.0 s · P6 7.94% · P7 3 dead seconds (longest run 1 s) · end hold 0.0 s. All ok.
- check_frames: PASSED. check_layout: the route to York crossed «يورك»: it now goes up the North Sea and comes in from the north-east; Rome's name on that map moved beside its dot. PASSED.
- v2: check_workers PASSED (1512 frames the same from one worker). The reign eagle peeked from the floor before rising: now hidden (op 0) until it rises.
- Final: check_final looked at at full size, check_frames and check_mix PASSED. Nobody has listened to it yet.

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 7. Technical setup
- HyperFrames 0.8.225 (`HYPERFRAMES_NO_TELEMETRY=1`), index.html 50.4 s, compositions/story.html + word-lit.html, timing.js from assets/vo/vo.words.json, assets/mix.wav from plan/sound.json.

## 8. Do / Don't
- No face on any person; the emperor only as a faceless figure in purple with a laurel.
- Neutral history: no unreliable anecdotes (Historia Augusta's sister story, last words).

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.

## 10. Decision history
- 2026-12-26: after «الفيديو القدام» (read as «the next video»), three proposals; he picked «الإمبراطور الليبي اللي حكم روما»: a 9:16 Reel for every platform, built whole at once.

## 11. Continue-in-a-new-chat checklist
- Read PROGRESS.md; the take is paid: never generate it again.
