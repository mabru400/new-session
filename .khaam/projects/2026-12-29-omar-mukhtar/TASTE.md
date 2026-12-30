# TASTE – عمر المختار (دفتر فضول)
Updated: 2026-12-29 · by: Claude · current version: v3 (delivered: جاهز/عمر المختار v3.mp4; the voice with harakat)
Status of this file: draft (the owner picked the subject and asked for the whole video at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** the sheikh on the ten-dinar note: Omar al-Mukhtar, «أسد الصحرا», a Quran teacher who at 53 took up arms when Italy landed in 1911, fought twenty years in the Jebel Akhdar with small groups that struck and vanished, lost his glasses and horse in a battle, was wounded and taken on 11 September 1931, answered «من أجل ديني ووطني», and was sentenced to death at 73; today his name is on streets in many Arab cities, and his film.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 44.8 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا شفتوا فيلمه وانتوا صغار؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (101 words), every fact from Wikipedia ar + en as the owner asked (plan/facts.md). History only (1911–1931); no hanging, no blood, no dead bodies.
- **Real photos (the owner asked 2026-12-29: «ادمج صور حقيقية… لا تولد كل شي بالذكاء الاصطناعي»):** his portrait of about 1931 (assets/img/portrait.jpg) on «هادا», and his arrest in 1931 (assets/img/arrest.jpg) on «وشدّوه»; both public domain from Wikimedia Commons (IMAGES.md), shown as old prints taped on the wooden table, never put into a drawn scene. The real 10-dinar picture on Commons is CC BY-SA 3.0: refused, so the note stays drawn; a phone photo of a real note from the owner can replace it.
- **Places (compositions/story.html, 17):** A note: the drawn ten-dinar note on the wooden table, a tea glass and a pen, Fudool's paw, rings on «صورته» and «العشرة» · B photo: whip to the real portrait print dropping on the table, the tag «أسد الصحرا» · B2 zawiya: the elder sits with his board, two boys with boards, a barred window and its beam · C shore 1911: two Italian steamers come in with smoke, the white town, the tag «١٩١١» · C2 door: the elder at his door at dusk, takes the rifle on «وشال», the tag «٥٣ سنة» · D map: the notebook map of Libya, the Jebel Akhdar hills and red X marks pop, «بنغازي», the tag «٢٠ سنة» · D2 hills: horsemen ride across the green hills and are gone on «وتختفي» · E sand: the glasses on the sand with a crack and a glint, the pan to the saddle · E2 tent: the officer holds up the glasses by a lamp, his shadow huge on the tent wall · F calendar: pages tear to «١١ سبتمبر ١٩٣١», the ring · F2 capture: dusk dunes, the elder sits on the ground, smoke, shadows of soldiers slide in · R arrest: the real arrest print, push toward him · G court: the barred window, Omar seated, the officer points; the quote card «من أجل ديني ووطني» still (31.3–34.0 s) · H sunset: a dark horse under an acacia at sunset on «بالإعدام» · I streets: a pan over street signs «شارع عمر المختار» with city names · J TV room: night window, two children on a mattress watching the film on an old TV, Fudool · K end: the notebook, the bubble with three dots, Fudool, his glasses drawn in the corner.
- **Pipeline:** B mixed: code-drawn (Khaam kit + src/libya.js + src/ghadames.js + src/independence.js + src/mukhtar.js) and two real public-domain photos (src/photos.js).

## 2. Theme & feel
- **Mood:** solemn · heroic · sorrowful.
- **World:** the wooden table and the cream notebook of the channel; dusk deserts, green hills, a dark court, sunset.

## 3. Visual design system
- **Omar kit (K.OMR in src/mukhtar.js):** the turban (a round wound cloth wider than the head, the edge dipping over the brow, a short tail at the nape, three wind strokes; never a helmet), the white wrap and beard as shapes only, the note (C.noteM greens), the board, the glasses, the street sign; photoPrint() in story.html for the prints (cream border, age wash #c8a070 at 0.22 multiply, grit, two tapes).
- **People:** faceless kit figures only; Omar in white; the Italian officer in khaki with a cap. The real photos show real faces as photos only.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c. Numbers spoken as words shown in digits (١٩١١، ١٩٣١، ٥٣، ٧٣).
- **Quote card:** verified-card.html, «قال عمر المختار / من أجل ديني ووطني / ويكيبيديا: عمر المختار، عن مذكرات غراتسياني، ص ٢٧٩», top 700, its plate solid #100e16 so nothing behind shows through.
- **Rules kept:** nothing at rest in the caption band (y 150–790); no face, no speck over a head; photos only as photos.
- **Cover:** from the hook frame (the note with the rings), like the channel's covers.

## 4. Motion language
- A new place every sentence or two (17 places in 44.8 s); whips, fades and cuts; a push or a pan in every place; meaning moves on «صورته»، «العشرة»، «هادا»، «وشال»، «وتختفي»، «انجرح»، «وشدّوه»، «بالإعدام».
- Seek-safe: one tween per property, fromTo with immediateRender false, svgMove in wrapper groups; the photos preloaded at frame 0.

## 5. Sound identity
- **Voice:** «أحمد - ليبي (مكتبة)» (TzmKct9wn8R4HWZmEvsU, named by the owner), Eleven v4, take 1 (238 credits, X9zmytCX6sbsTgzMGfQe), cleaned with the recipe in .khaam/plan/voice-options/notes.md, tightened to 42.69 s.
- **Music:** «Emotional Lil Orchestra.wav» by luhenriking (Freesound 435924, CC0 1.0), from 9.5 s in the track; mood solemn · heroic · sorrowful; why: a sheikh who fought twenty years and was sentenced to death: a sad orchestra with dignity and tension, not Ghadames' calm Sahara, the emperor's orchestra or the independence trumpets. It dips 5 dB under the quote (31.3–33.3 s) and 6 dB under the shot (26.15–26.9 s).
- **Bed:** a desert wind (assets/sfx/desert-wind.mp3, CC0) under the glasses on the sand only (18.0–20.9 s).
- **Effects (4):** card-deal (library) 2.72 the photo lands · ship horn (Freesound 208714, CC0) 6.15 on «لما دخلوا» · paper-tear (library) 24.2 the calendar · musket (Freesound 244345, CC0) 26.31 on «انجرح».
- **check_mix:** PASSED: −14.0 LUFS, −3.4 dBTP, LRA 2.0 LU; voice over music middle 26.7 dB, 10th percentile 20.5 dB. The shot first sat 2.6 dB over the music: raised 5 dB and the music dipped under it.

## 5b. Checks
- check_pace (draft v1): P1 0.07 s · P2 2.38 words/s · P3 0.7% (0 gaps over 0.35 s) · P4 17 changes, mean gap 2.5 s (longest 3.5) · P5 longest big-change gap 3.5 s · P6 10.08% · P7 5 dead seconds (11.4%, longest run 1 s) · end hold 0.0 s; the quote card 31.3–34.0 not judged. All ok.
- check_frames (draft v1): PASSED (0 glitches).
- check_layout: the tag «١٩١١» touched the caption plate: lowered to y 860; PASSED again.
- Looked at the draft: the window and its rays showed through the quote card: the plate made 0.97, and on the first final the bars still showed faintly: the plate is now solid #100e16. The warm glow on «وشال» never showed (a tween on the kit's {el} object, GSAP «Invalid property opacity»): it now fades the element itself.
- check_workers (draft v1): PASSED (1344 frames the same from one worker). Final: check_frames and check_mix PASSED (−14.0 LUFS, −3.5 dBTP), looked at in full.

## v2 (2026-12-29)
- Script: plan/vo/script-v2.txt, 133 words: + born 1858 at Zawiyat Janzur near Tobruk, studied at Jaghbub; + «ومن آخر كلامه: نحن لا نستسلم، ننتصر أو نموت» (Arabic Wikipedia's wording) on a second still card (compositions/verified-card-2.html, TOP 620, over the sunset); + executed at Suluq on 16 September 1931, aged 73.
- Places added or changed: N birth (the notebook map of the east at 2.4×: Benghazi, Tobruk, the orange ring on Zawiyat Janzur, a dashed road to Jaghbub, the tag ١٨٥٨) · E his horse saddled and riderless instead of the empty saddle (the owner: «الخيل مش مرسوم كويس») · H2 death (the calendar's pages go 11 → 16 September 1931, tags «سلوق» and «٧٣ سنة») · A the owner's real 10-dinar note, the whole side with his portrait, untouched, in place of the drawn note; B without the note under the photo.
- Voice: take v2 (307 credits, PBjFEq4DjvO5IklN7ZIC, seed 11), cleaned with Ahmed's recipe, tightened --stop 0.34 --comma 0.2 --default 0.14 --hold حكموا=0.6 → 2.39 words/s, 55.7 s; video 57.9 s.
- Sound: the same music from 8.7 s, dips under the shot and both cards; 5 effects (card-deal, ship horn, two paper tears, musket); the wind under the glasses and the horse.
- Commons answered 429 to every download for hours: the public-domain photos found (him teaching boys, with the mujahideen…) are not in v2.

## 6. Voice
- As the handoff's «هوية المشروع»: Ahmed, Eleven v4, Libyan spelling with ڨ in the voice text; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 7. Technical setup
- HyperFrames 0.8.225 (`HYPERFRAMES_NO_TELEMETRY=1`), index.html 44.8 s, compositions/story.html + word-lit.html + verified-card.html, timing.js from assets/vo/vo.screen.words.json, assets/mix.wav from plan/sound.json.

## 8. Do / Don't
- No face on any drawn person; real faces only in the two real photos. No hanging, blood or dead bodies. History only, no present-day politics.

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together.
- 2026-12-28: the channel is history: Libya above all, then the Arabs and the world.
- 2026-12-29: «خذ المعلومات من ويكيبيديا»: facts from Wikipedia ar + en.
- 2026-12-29: «ادمج صور حقيقية مع الذكاء الاصطناعي»: real public-domain photos where they exist (CC0 or public domain only), the rest drawn.
- 2026-12-29 (v1 → v2): «الفيديو جبار، الصوت جبار». The 10-dinar must be a real picture. A story about a person says when and where he was born and when and where he died. New order of work, each step on his word: (1) frames, stop; (2) the video without sound, stop; (3) the sound. More Wikipedia and more real photos, in this video and the next ones; the same colours and design.

## 10. Decision history
- 2026-12-29: picked «عمر المختار» from three ideas; built whole at once with Ahmed's voice; then asked for real photos: two added, the note stayed drawn (its photo is share-alike).

## 11. Continue-in-a-new-chat checklist
- Read PROGRESS.md; take 1 is paid: never generate it again.
