# TASTE – الطيارة في الصحرا · Lady Be Good (دفتر فضول)
Updated: 2026-12-21 · by: Claude · current version: v1 → جاهز/الطيارة في الصحرا v1.mp4
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** the true story of the B-24 «Lady Be Good»: 1943, nine men on their first mission from a base near Benghazi overshoot it in the dark, think they are still over the sea, fly south until the fuel runs out, bail out; the plane lands alone in the sand; 15 years later an oil survey plane sees it, empty; in 1960 five are found who walked north, with a small diary; one walked more than 180 km, one was never found.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 52.3 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، لو كنتوا معاهم، تمشوا ولا تستنوا عند الطيارة؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (118 words). Every line from plan/facts.md (sources there); items we could not verify were left out. The diary's pages on screen are made-up scribble, not his words.
- **Places (compositions/story.html, 17):** A hook: the bleached broken bomber alone in the sand, sun, wind · B dusk airfield, the bomber rolls and takes off · C nine airmen by the plane · D night flight past the base lights, a ghost sea · E notebook map (Italy, Sicily, Libya, Benghazi, the route going south past the coast, «؟», the fuel needle) · F nine parachutes under the moon · G the plane glides in alone and lands broken in the dust · H «طاحوا في البحر»: a night sea and a searchlight boat · I 1958: the survey plane and its shadow · I2 top view of the wreck · J the open hatch, empty · K dawn: five men walking with long shadows · L1 the diary on the sand · L2 its pages written in pencil · M1 notebook map of the walk north, the X · M2 empty dunes, footprints fade · N the notebook end card (bubble, dots, Fudool).
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/plane.js).

## 2. Theme & feel
- **Mood:** true · lonely · quiet wonder.
- **World:** the Libyan desert (Calanscio sand sea) by day, dusk, night and dawn; the notebook for the maps.

## 3. Visual design system
- **The bomber (src/plane.js):** B-24D, olive top / grey belly fresh, bleached sand-olive (K.PLANE.bleached) as the wreck, a night tone in story.html; «LADY BE GOOD» and «64» on the nose, counter-flipped when it faces left; stopped propellers are three filled blades, spinning ones a disc.
- **The survey plane:** small, silver and red, twin engines. **Parachutes:** cream canopy, a small faceless man.
- **People:** nine faceless airmen (leather-brown jackets, khaki trousers, hair), never a face.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c.
- **Rules kept:** moons and suns at y ≥ 720 (under the caption band); notebook pages at top 690 so they never touch the caption.
- **Cover (cover/index.html):** the wreck in the sand under the sun, footprints going north, the dark panel «الطيارة / في الصحرا», the orange tag «وين راح الطاقم؟», «دفتر فضول» at the bottom, Fudool sitting small at the left.

## 4. Motion language
- A new place every sentence or two; cuts and fades; a push or a track in every place; meaning moves: the take-off on «طلعت», the landing on «ونزلت» (the broken copy crossfades in under the dust), the push into the hatch on «والطاقم», the footprints fading on «لقوهش».

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (seed 11, 268 credits), tightened to 50.18 s.
- **Music:** calm-ambient («relaxation music #12», ZHRØ, CC0) from 1.2 s; mood lonely · reflective · spacious; why: a sad true story wants a calm, wide track, not the channel's playful tune.
- **Bed:** none (no real desert wind recording here: Openverse is blocked from this machine).
- **Effects (6):** page-flip 16.98, 36.2, 40.3, 45.3 · footsteps-sand 33.2 · pencil-strokes 37.35.
- **No plane-engine sound:** the library has none and Openverse is blocked here.

## 5b. Checks (draft v1)
- check_mix: PASSED, no WARN: −13.99 LUFS, −2.27 dBTP.
- check_pace: P1 0.06 s · P2 2.36 words/s · P3 1.1% (longest gap 0.54 s) · P4 16 changes, mean gap 3.1 s (longest 7.0) · P5 longest big-change gap 7.8 s · P6 5.22% · P7 6 dead seconds, longest run 3 s (the hook) · end hold 0.2 s. All ok.
- check_frames, check_workers: PASSED. check_layout: the spinning prop disc covered «LADY BE GOOD» at 14 and 16 s; the name moved to x 372 at 14 px (plane.js), then PASSED.

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.
