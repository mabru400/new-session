# TASTE – مسمار جحا (دفتر فضول)
Updated: 2026-12-21 · by: Claude · current version: v1 → جاهز/مسمار جحا v1.mp4
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** the folk tale of Juha's nail, told in Libyan: Juha sells his hosh but keeps one nail in the wall; he comes every day to «check on his nail», morning, evening and midnight; one day he ties a dead donkey to it; the smell drives the buyer out and the house goes back to Juha; the lesson «مسمار جحا» for a small excuse to meddle in your life.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 50.4 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «وانتوا، عندكم مسمار جحا في حياتكم؟ اكتبوا في التعليقات».
- **Story:** plan/vo/script.txt (114 words), sources in plan/facts.md. Our own touch: the jard, the lunch and the Libyan hosh; the version where he drives the nail in to raise the price was left out.
- **Places (compositions/story.html, 17):** A hook: the whitewashed wall, the nail with the orange «لجحا» tag, the «مباع» board · B lane, «للبيع» sign · C the buyer comes, the condition · D the room, Juha points at the nail · E the buyer laughs, shrugs · F notebook «عقد بيع», scribble lines, stamp «المسمار لجحا» · G next morning: sun, the rooster on the wall, two knocks, the door opens · H1 the jard on the nail · H2 lunch at the meida, Fudool watching · morning / dusk / night at the door (multiply tints, moon and stars) · J Juha drags the dead donkey in, the rope to the nail · K the stink: green waves, flies, haze, the buyer holds his nose, Fudool runs off · L the buyer leaves with his bundle, Juha waves · M notebook lesson: ink house, the small nail grows, stamp «مسمار جحا» · N the notebook end card (bubble, dots, Fudool).
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/juha.js).

## 2. Theme & feel
- **Mood:** playful · cheeky · folksy.
- **World:** a Libyan old-town hosh: whitewashed walls, blue arched doors with studs, tile bands, cobbles; noon, morning, dusk and night; the notebook for the contract and the lesson.

## 3. Visual design system
- **Juha:** thobe, robe #efe8d8, red kufi #b03a32, skin tan, faceless. **The buyer:** thobe_navy, robe #3d5a78, white kufi, skin wheat, faceless.
- **Props (src/juha.js):** K.drawNail, K.drawJard (cream with a red band), K.drawDonkey (grey, on its back, X eye: an animal may have eyes), K.drawMeida (bazeen bowl), K.drawBundle, K.drawContract.
- **The nail's ring and tags:** orange #e07b2a, the tag text «لجحا» in cream.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, words #fffaf0, keys #ffb25c, top 320, size 84.
- **Rules kept:** moons and suns at y ≥ 720; notebook pages at top ≥ 690 (push origins [540, 700]) so they never touch the caption.
- **Cover (cover/index.html):** the whitewashed wall and blue door, the big nail in an orange ring with the «لجحا» tag, Juha (faceless) pointing at it, Fudool sitting at the right, the dark panel «مسمار / جحا», the orange tag «باع الحوش… إلا مسمار!», «دفتر فضول» at the bottom.

## 4. Motion language
- A new place every sentence or two; cuts and fades; a push or a pan in every place; meaning moves: the «مباع» board on «باع», the expo push and the ring on «إلا مسمار», the finger up on «بشرط», the stamp on «العقد», the knocks on «طق طق», the jard on «علّق», the donkey dragged in on «جاب», the nail growing on «يتدخل», the stamp «مسمار جحا» on «مسمار».
- **GSAP lesson:** a y or x tween on an SVG element with its own transform attribute replaces its translate: wrap it in a bare `<g>` and tween the wrapper.

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (248 credits, NjnkNc1HY6Y8JD0hiznt), tightened to 48.23 s (`--hold "ونهار=0.6" --stop 0.3 --comma 0.2`).
- **Music:** playful-pizzicato («Celestial Journey Of Phaethon (Mythology, Pizzicato)», younoise, CC0) from 30.26 s to its natural end (81 s); mood playful · curious · light; why: a funny folk tale; the same shelf bed as عزوزة but its second half, not the opening (the last video had calm-ambient).
- **Bed:** none.
- **Effects (11):** stamp-press 17.81, 43.39 · rooster-crow 18.2 · door knocks 19.12, 27.45, 28.29, 29.17 (the ghoula's CC0 knock files) · door-creak 19.78 · cord-pull 32.12 · footsteps-sand 36.6 · page-flip 38.63. A page-flip at 44.3 was dropped: it came up against the voice on a phone speaker.

## 5b. Checks (draft v1)
- check_mix: PASSED, no WARN: −14.0 LUFS, −2.1 dBTP, voice over all 13.9 dB (phone 9.9 dB), the music 30.5 dB under the voice (middle).
- check_pace: P1 0.03 s · P2 2.37 words/s · P3 1.6% (longest gap 0.48 s) · P4 17 changes, mean gap 2.8 s (longest 6.0) · P5 longest big-change gap 6.8 s · P6 6.59% · P7 1 dead second · end hold 0.2 s. All ok.
- check_frames, check_workers, check_layout (23 times): PASSED.
- Final check: the rope to the nail sat on the wall layer and the floor layer hid its lower half, and the drag rope stopped short of Juha's hand; both ropes and the nails moved to the actors layer, the drag rope ends at `jJ.handAt(null, "near", {at: mid})`. Second final checked and delivered.

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 7. Technical setup
- HyperFrames 0.8.225 (`HYPERFRAMES_NO_TELEMETRY=1`), index.html 50.4 s, compositions/story.html + word-lit.html, timing.js from assets/vo/vo.words.json, assets/mix.wav from plan/sound.json.

## 8. Do / Don't
- No face on any person; Juha is a folk figure, drawn faceless like the rest.

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.
- From أبو رجل مسلوخة: «كل شي مرة وحدة»: video, cover, titles and descriptions together, no review stops.

## 10. Decision history
- 2026-12-21: chosen from three proposals («٣) مسمار جحا (حكاية خفيفة)»), built whole at once.

## 11. Continue-in-a-new-chat checklist
- Read PROGRESS.md; the take is paid: never generate it again.
