# TASTE – درج (دفتر فضول)
Updated: 2026-12-30 · by: Claude · current version: stills only (step 1 of the owner's way of working)
Status of this file: draft (the owner has not answered on the stills yet)

## 1. Brief, concept & story
- **One-line concept:** «درج» makes everyone think of stairs; in Libya it is an oasis town east of Ghadames, with a wall, three gates, Bani Hilal watch towers and sweet water running under the ground.
- **Format:** 9:16, 1080×1920, 30 fps, about 45 s, YouTube Shorts + TikTok + Instagram Reels. Way of working: stills, stop; silent video, stop; voice.
- **Goal / CTA:** comments: «شن المدينة اللي تبونا نحكوا عليها؟».
- **Story:** plan/vo/script.txt (10 sentences, 96 words), facts from Arabic Wikipedia only (plan/facts.md).
- **Places (compositions/story.html, 12):** stairs and Fudool · the town · the map · the wall from above and its gates · the tower at dusk · Bani Hilal arrive and build · the water under the ground · الجابية · the carved rock by lamp · crafts on a mat · the town at night · the notebook.
- **Pipeline:** A, all code-drawn; no photo (IMAGES.md).

## 2. Theme & feel
- Mood: curious · warm · proud. Mud, palm and desert light; the wooden table and the notebook of the channel.

## 3. Visual design system
- Channel colours: ink #5a3a1e, orange #e07b2a (the hand-drawn ring), red #b8322a, paper #f3e6c8; captions Aref Ruqaa #fffaf0, keys #ffb25c.
- src/tex.js: ten grey textures laid with overlay on every wall, rock, ground, cloth (made by tools/tex.py). The base colour must be drawn inside the same clip group as its texture, or it turns grey.
- src/derj.js: tower, wall, houses, camel, carving, straight staff; its own feather palm and long soft clouds replace the kit's.
- Labels: paper tags, the word centred by its measured ink (INKBOX in story.html); a new word needs its box measured first.
- Caption plate: a smooth bell fall-off (word-lit.html), so no oval edge shows in a clear sky.
- Men wear a white head cloth or a cap; no red check (it is not Libyan). No cross-like sign among the carvings.

## 4. Motion language
- Written, not reviewed yet: a push or a pan in every place, one move on a meaning word. No pace check yet.

## 5. Sound identity
- Voice: Ahmed by the handoff's recipe (take 1, 2026-12-30), 2.26 words/s, one held beat before «اكتبوها». The town's name is said دَرَج (Arabic Wikipedia's harakat).
- Music: «Arabian style soundtrack» (MusicByMisterbates, CC0): warm, curious, oriental; it comes in full on «درج مدينة!». Not the bed of Ghadames, Acacus or Tripoli.
- Real recordings: an Atlas stream under the spring and the pool, night crickets, a camel, a card landing with the photos, a pen on the map, cloth for the wool rug. check_mix PASSED (−14.0 LUFS, voice 15.8 dB over bed and effects).
- Pace on the draft: P1 0.05 s, P2 2.26, P4 mean 2.5 s (longest 6.4 s, the end page), P6 11.8%, P7 0%: PASSED.

- v2 (2026-12-30, two festivals, 56.4 s): take 2 kept, one new sentence (the festival night) joined in the pause after «النخلة». P1 0.05 s, P2 2.18, P4 mean 2.7 s (longest 6.4 s, the end page), P6 11.3%, P7 0%: PASSED. Real people clapping along (CC0, xv920, Freesound 548027) placed on the music's own beat (0.6316 s); the drawn hands meet on the same beat. check_mix PASSED (−14.0 LUFS, voice 9.2 dB over bed and effects on a phone at the clapping).
- The festival's name is on its cloth, so it is not repeated in the caption; the caption sits in the sky above it.

## 8. Do / Don't
- What the real carvings show is not in the source: the marks are plain signs (spiral, sun, zigzag, dots, palm, hand), never claimed as the real ones. The town's look is drawn from the article's words, not from photos.

## 9. Feedback rules (append-only)
- 2026-12-30: real photos go INSIDE the drawn scene, beside the drawing, never in its place: «الصورة الحقيقية ما تلغيش شيء». No scene of photos alone on a table or a wall («كأنها جدار محطوط عليه صور فقط»). When he sends material to add, the pictures he already saw stay exactly as they were.
- 2026-12-30, his words: «الصور خليه بي حجم متوسط يكون وضح وبعدين يصغر علشان المشهد يشوف الصور الحقيقه لي المدينه»: a real photo first arrives at a medium size, clear, holds about a second, then shrinks into its place in the drawing (`real(..., {big: {x, y, w, until}})`).
- 2026-12-30, on the two festival-night stills: «فانتاستيك، حلو كتير». A drawing made from a reference he sends: the stage, people and instruments, no political sign, no channel mark, no faces, the festival's name written on it, one or two shots.
