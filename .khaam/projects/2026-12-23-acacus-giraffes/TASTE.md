# TASTE – زرافات أكاكوس (دفتر فضول)
Updated: 2026-12-23 · by: Claude · current version: v1 → جاهز/زرافات أكاكوس v1.mp4
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** a true subject: the rock art of the Acacus mountains near Ghat in south-west Libya: giraffes, elephants, ostriches, hunters and dancers painted on the rock, the oldest more than 10000 years old, from when the Sahara was green; the ages that follow on the rock (cattle and herders, the horse, the camel) tell how the water dried; today it is UNESCO world heritage, on the danger list since 2016 after vandalism.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 51.3 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، تتخيلوا صحرا ليبيا خضرا؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (104 words), sources in plan/facts.md. The paintings in the video are our own drawings in the rock-art manner, never copies of real panels.
- **Places (compositions/story.html, 12):** A hook: the sandstone wall with big ochre giraffes, a light band slides over on «الصخر» · B the notebook map: Libya drawn in ink, «ليبيا», Tripoli, Acacus ringed in orange, Ghat · C the Acacus towers and the arch at golden light, small paintings appear over the near rock on «آلاف» · D a rock shelter, the dark ceiling in front, the tag «أكثر من ١٠٠٠٠ سنة» on «عشرة» · E the panel: giraffe, elephant, ostrich, hunters, dancers painted on their words while the camera pulls back · F a live giraffe alone in the dunes, «؟» on «الصحرا» · G «خضرا»: the green Sahara opens in a circle from the giraffe (clip-path on the place div), grass grows on «عشب», the lake fills on «وبحيرات», the river runs on «ووديان», birds, the elephant and a far giraffe · I the ages down one rock face: giraffe → cattle and herder → horse and rider → camel, the camera going down with them (pan), a dotted trail between, the ages two back go dim under the words; on «دفتر» the camera stands back (push 1.2 → 0.7) and the notebook's ruled lines and margin draw over the rock · K the green world dries: the lake shrinks to a cracked pan on «نشفت», the green goes on «راحت» (relight to a dry palette), the sand rolls in on «غطّت», the animals walk away · L the arch at sunset, the tag «تراث عالمي» · M a painted giraffe, scratches cut over it on «تخرّبت», the red stamp «في خطر» · N the notebook end card (bubble, dots, Fudool).
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/acacus.js).

## 2. Theme & feel
- **Mood:** wonder · ancient · discovery.
- **World:** red-orange sandstone, ochre paint, the golden hour over the towers; the green savanna in a clean bright day; the notebook for the map, the page and the end.

## 3. Visual design system
- **Rock and paint (K.ACA in src/acacus.js):** rock #b06b42 / #8a4b2c / #5e301c, ochre paint #8e2e1b (cattle #7e2a18, horse #6e2414, camel #9c4a2a), pale paint #eadcc2; the paint look is one filter per stage (K.paintFX: turbulence displacement 7 + eroded speckle).
- **Coloured animals:** giraffe #e2a65a with #8f4f26 patches, elephant #8f8a84; animals may have eyes; painted people are rock-art silhouettes with nothing on the head.
- **Palettes:** goldP for the towers and the arch (sky #4a5f8c → #c88470 → #eda065 → #ffc77e, ground #c98a58); greenP for the savanna; dryP the same world dried.
- **Flat walls** sit on the front layer (or ground under a front ceiling) so a push is seen whole; the wall's own layer depth would shrink a push to a third.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c, top 320, size 84. Numbers without the ٬ separator (the display font has no glyph for it): «١٠٠٠٠».
- **Rules kept:** suns at y ≥ 720; notebook pages at top ≥ 690; nothing at rest in the caption band (250–560): in the ages scene the painting two back fades out while it is up there.
- **Cover (cover/index.html):** the sandstone wall with a big ochre giraffe, a small one, a hunter and an ostrich, Fudool sitting at the bottom right, the dark panel «زرافات / في صحرا ليبيا!» (word-spacing 0.22em so the two words never touch), the orange tag «مرسومة على الصخر», «دفتر فضول» at the bottom.

## 4. Motion language
- A new place every sentence or two; cuts, fades, whips and one circle reveal; a push, a pan or both in every place; meaning moves: the light band on «الصخر», the ring on «أكاكوس», the paintings on «آلاف», the tag on «عشرة», each animal painted on its word, «؟» on «الصحرا», the green circle on «خضرا», the lake on «وبحيرات», the river on «ووديان», the camera down the ages on «البقر»/«الخيل»/«الجمل», the page on «دفتر», the lake drying on «نشفت», the green gone on «راحت», the sand on «غطّت», the scratches on «تخرّبت», the stamp on «الخطر».

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (245 credits, jhVfR6bL3R0WPWL8eXs5), tightened to 49.08 s (`--hold "لأن=0.6" "الجمل=0.55" --stop 0.3 --comma 0.2 --gain "اكتبوا..التعليقات=2.5"`).
- **Music:** «Kalimba Ambient Expansion – Evolving Resonant Soundscape» by bassimat (Freesound 884041, CC0), from 0 s; mood wonder · ancient · discovery; why: an old world and a green Sahara, a soft resonant kalimba (an African instrument) for giraffes and savanna; not Tripoli's duduk and kanun nor Juha's pizzicato. The music dips 6 dB under the stream (24.0–25.4 s).
- **Bed:** real recordings of the place shown, only where it is shown: desert wind (Freesound 104320, CC0) on the towers, the lone giraffe, the drying and the arch; the library's dawn birds over the green Sahara; none on the rock walls and the notebook.
- **Effects (4):** stream (Freesound 829672) 24.05 on «ووديان تجري» · pen-underline 34.02 on «دفتر» · stone scratching on sandstone (Freesound 354101) 42.7 on «تخرّبت» · stamp-press 44.94 on «الخطر».

## 5b. Checks (draft v1)
- check_mix: PASSED, no WARN: −14.0 LUFS, −2.2 dBTP, voice over all 11.0 dB (phone 8.8 dB), the music 23.9 dB under the voice (middle). A second bird span at 34.9 s gave a static-floor WARN and was dropped; the stream first came up against the voice on a phone, then sank under the music: −5 dB with a music dip fixed both.

- check_pace (draft v3): P1 0.04 s · P2 2.13 words/s · P3 2.7% (longest gap 0.56 s) · P4 17 changes, mean gap 2.8 s (longest 5.9) · P5 longest big-change gap 5.9 s · P6 6.31% · P7 0 dead seconds · end hold 0.0 s. All ok. Draft v1 had 16 dead seconds and a 9.1 s gap in the ages scene: fixed with the light sweep from frame 0, the lone giraffe walking in, slower longer camera moves down the ages, a warm light for the horse and a pale one for the camel, the cave and the arch on nearer layers, the end bubble breathing.
- check_frames, check_workers (v3), check_layout: PASSED. check_workers on v2 found the lone giraffe's neck moved by the walk and by its own sway at once; the sway now starts when the walk ends.
- In the ages scene the herder and the dotted trails dim with the age they belong to, so nothing rests under the words.

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 7. Technical setup
- HyperFrames 0.8.225 (`HYPERFRAMES_NO_TELEMETRY=1`), index.html 51.3 s (loads kit/paper.js for S.ink), compositions/story.html + word-lit.html, timing.js from assets/vo/vo.words.json, assets/mix.wav from plan/sound.json.

## 8. Do / Don't
- No face on any person; the painted people are silhouettes.
- The paintings are ours, in the manner of Saharan rock art; never trace a real panel.

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.

## 10. Decision history
- 2026-12-23: chosen from three proposals («زرافات كاكوس. ريلز لجميع المنصات.»), built whole at once and delivered (final looked at in full: a far butte through the arch read as a face in profile; moved behind the arch leg).

## 11. Continue-in-a-new-chat checklist
- Read PROGRESS.md; the take is paid: never generate it again.
