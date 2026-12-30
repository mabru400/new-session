# TASTE – غدامس (دفتر فضول)
Updated: 2026-12-28 · by: Claude · current version: v1 (delivered: جاهز/غدامس v1.mp4)
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** Ghadames, the pearl of the desert in western Libya by the borders of Tunisia and Algeria: the legend of «عين الفرس» (a horse dug with its hoof and a spring came up); joined houses and covered alleys, dark and cool even at noon; men below in the alleys, women above, roof to roof, unseen; the water shared with «القادوس» (a copper bowl with a small hole) and a knot in a palm frond each time it empties; the white rooms painted red by the women, mirrors sending the light; World Heritage since 1986; today people live in the new town and go back to the old one in summer, because it is cooler.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 52.3 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، زرتوا غدامس قبل؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (110 words), sources in plan/facts.md. Neutral heritage only; the horse told as a legend («تقول الحكاية»).
- **Places (compositions/story.html, 13):** A roofs: the white rooftops in the morning, palms and dunes, two women in white wraps walk left and the camera walks with them (S.track, the town slides), birds, an orange ring on «السطوح» · B map: the notebook map of Libya, Ghadames ringed at the western tip on «غدامس», the tag «جوهرة الصحرا», the borders drawn in orange on «تونس» and «والجزاير» · C legend: golden dusk dunes, the horse paws the sand three times on «حفر»، «برجله»، «الرملة», rears as the water bursts on «وطلعت», the pool spreads, palms and grass grow on «سمّوها», the tag «عين الفرس» · D1 joined: six houses slide together on «لاصقة» · D2 alley: the covered alley, palm-beam ceiling with two holes of light, a man walks toward the bright exit, a cool blue breath on «وباردة», the noon sun and heat lines outside on «القايلة» · E levels: the section: men walk in the dark alley below, women walk on the roofs above, one steps from roof to roof on «من سطح لسطح», a man looks up on «يشوفهم», orange arrows down on «تحت» and up on «فوق» · F qadus: the copper bowl hanging from a beam in the palm garden, a thread of water into the stone basin, the ring and push to the hole on «خرم», it empties on «تفضى» · G1 knots: a palm frond on a wooden table, pale knots pop on «عقدة» one by one · G2 gardens: from above, the spring and the main channel, three gardens take their water on «جنان»، «ياخذ»، «نصيبه» · H room: the white room, a woman in deep red paints red zigzags and triangles on «تزوّقها بالأحمر», the skylight's beam goes to a mirror and on to the copper pots on «ترجّع الضو» · I heritage: the notebook, the town drawn in ink, the stamp «التراث العالمي ١٩٨٦» slams on «دخلت» · J today: the new town (flats, a road), a family walks in, the tag «المدينة الجديدة», the sun glows on «الصيف», the camera walks with them to the old town gate on «بس … يرجعوا للقديمة», the thermometer drops red to blue on «أبرد» · K end: the notebook, the bubble with three dots, Fudool, a small ink Ghadames roof in the page corner.
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/ghadames.js).

## 2. Theme & feel
- **Mood:** calm · warm · desert.
- **World:** whitewashed tops over mud walls with pointed corner horns, palms and dunes, a golden-dusk legend, a dark cool alley, a palm garden, a white room with red patterns and copper, the cream notebook.

## 3. Visual design system
- **Ghadames kit (K.GHD in src/ghadames.js):** lime #f6f0e4 / limeSh #ddd0ba, mud #c99a66 / mudSh #a67a4c, door #6a4428, water #4aa3c8, copper #c06a32, red #b8322a, horse #9a5530, leaf #5f8a3a; Q.block (mud body, white top, horns, triangle windows, arched door), Q.town, Q.terrace, Q.woman (abaya, hijab, white), Q.horse (side view, an eye: an animal), Q.spring, Q.qadus, Q.frond + Q.knot (pale, outlined), Q.flats, Q.thermo (bulbs cross-fade, columns scale), Q.stamp, Q.pot; K.LIBYA_D for the map.
- **People:** faceless kit figures only; women in white wraps on the roofs, a woman in deep red in the room; men in white or brown thobes and white kufis.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c. Numbers spoken as words shown in digits (١٩٨٦).
- **Rules kept:** nothing at rest in the caption band (y 150–790); notebook pages at top ≥ 690; no face, no speck over a head; walkers at real walk speed: when they must stay in frame, the camera tracks them (Ah.track, Jt.track) instead of a faster walk.
- **Cover (cover/index.html):** the morning rooftops, two women in white walking, a copper jug, Fudool on the roof, the dark panel «النساء يمشوا / فوق السطوح!», the orange tag «غدامس، ليبيا», «دفتر فضول» at the bottom.

## 4. Motion language
- A new place every sentence or two (13 places in 52 s); whips, fades and cuts; a push, a pan or a track in every place; meaning moves on the words listed in §1.
- Seek-safe: one tween per property, fromTo with immediateRender false, svgMove for any move with an origin; a pop that grows starts at op 0.

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (260 credits, EMAFkb2auq66TegxgPwo), tightened from 56.1 s to 50.07 s.
- **Music:** «Long journey Sahara - Ambient EQ Mastered» by szegvari (Freesound 558196, CC0), from 0 s; mood calm · warm · desert; why: an old desert town and the legend of a spring, a calm desert journey; not the emperor's orchestra, the independence trumpets, Acacus's kalimba, Tripoli's qanun or Juha's pizzicato. It dips 5 dB under the qadus water (25.1–27.4 s).
- **Bed:** dawn birds (library amb-dawn-birds) under the first shot only (0–4.7 s), where birds fly over the roofs.
- **Effects (4, at most 2 in any 10 s):** shovel-sand (library) on the third hoof strike 11.06 · a horse neigh (Freesound 269571, CC0) 11.45 on «وطلعت» · water-pour (library) 25.2 under the qadus · stamp-press (library) 39.88 on «دخلت».

## 5b. Checks
- check_mix: PASSED: −14.0 LUFS, −2.1 dBTP; voice over music middle 28.6 dB (the qadus water first sat 3 dB over the music: raised and the music dipped).
- check_pace (draft v1): P1 0.04 s · P2 2.20 words/s · P3 2.0% (longest gap 0.54 s) · P4 15 changes, mean gap 3.3 s (longest 6.1) · P5 longest big-change gap 6.0 s · P6 8.75% · P7 4 dead seconds (longest run 2 s) · end hold 0.0 s. All ok.
- check_frames: PASSED (0 glitches). check_layout: PASSED (again after the fixes below).
- check_workers (draft v1): PASSED (1569 frames the same from one worker).
- First final, looked at at full size: the down arrow in the levels scene came down on a walking man's head and the men crossed the man who stops: the two men now walk left, away from him, and every arrow draws its shaft first, then its head · the room's red triangles ran behind the copper pots on the shelf: lifted above it · the father's swinging hand passed over the girl's head in the today scene: she walks a step ahead. Rendered again.
- Stills before the draft: the walkers left the frame in 3 s at a true walk speed: the roofs and the today scene now track them; the map's «تونس» sat on the border line: moved out; the knots read as green beads: now pale and outlined; the thermometer bulb would have squashed: the bulbs cross-fade.

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 7. Technical setup
- HyperFrames 0.8.225 (`HYPERFRAMES_NO_TELEMETRY=1`), index.html 52.3 s, compositions/story.html + word-lit.html, timing.js from assets/vo/vo.words.json, assets/mix.wav from plan/sound.json.

## 8. Do / Don't
- No face on any person. Neutral heritage: no politics, no rulers, no number of kilometres (the sources differ).
- Every story on the channel is Libyan (the user, 2026-12-28).

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.
- From غدامس: «كل القصص ليبي»: every story on the channel is Libyan.
- Corrected later on 2026-12-28: the channel is history: Libya's history above all, then Arab history (the Arabian Peninsula, the Levant, Jerusalem) and world history. History only, no present-day politics.

## 10. Decision history
- 2026-12-28: after «للفيديو الجاي.», three proposals; «كل القصص ليبي»; three Libyan ideas; he picked «غدامس: المدينة اللي نساها يمشوا فوق السطوح»: a 9:16 Reel for every platform, built whole at once.

## 11. Continue-in-a-new-chat checklist
- Read PROGRESS.md; the take is paid: never generate it again.
