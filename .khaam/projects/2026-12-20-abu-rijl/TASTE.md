# TASTE – أبو رجل مسلوخة (دفتر فضول)
Updated: 2026-12-20 · by: Claude · current version: v1 → renders/final/أبو رجل مسلوخة v1.mp4
Status of this file: draft (the user delegated every choice and asked for the whole thing at once; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** what the Egyptian bogeyman «أبو رجل مسلوخة» is (as the sources say: parents scare kids with him, nobody saw him, nobody knows his story), then a friend's childhood night: a dragging sound, a long shadow dragging one leg on the wall… it is عم سعيد the night guard, his leg bandaged, a lantern in his hand. Since then he laughs at the name.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 48.2 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «شن الحاجة اللي كانوا يخوّفوكم بيها؟ اكتبوها في التعليقات».
- **Story:** script plan/vo/script.txt (102 words). Folklore facts from plan/facts.md; the friend, عم سعيد and the shadow are ours.
- **Places (compositions/story.html, 12):** A hook: the tall hooded man (mono #0c0a12) drags a leg across a huge moon in an Egyptian village (dovecote, palm, mud houses with stalks on the roofs) · A2 «زي عزوزة القايلة»: Azouza's shadow with the stick on the white Libyan noon wall (story 1's look) · B the night lane under a wall lantern: he walks in, stops, the camera drops to the raw leg on «مسلوخة» · B3 kids jump on the mattress in a lamp-lit room, his shape passes the window, they freeze on «الكلام» · C the notebook page: his ink sketch wipes up, three orange «؟» pop on «شافه» «يعرف» «بالضبط» · D1 the café at night (bulb string, tea glasses with steam): my Egyptian friend talks, I listen · D2 his mother wags a finger, raises her hands on «بيجيك», the boy dives down; the room darkens · E midnight, moonbeam room: he sits up on «سمع», the cat lifts its head on «تنجرّ» · F the boy at the window: two heartbeats on «طاح» (red vignette + camera thumps), he leans in on «طلّ», a warm glow grows outside · G through the window bars: the long shadow (عم سعيد, mono #231a2c, skewX 14, ×1.05/×1.5, multiply 0.82) drags a leg along the lit wall · H عم سعيد comes round the corner, the camera drops to the bandage on «رجله», back up and the lantern lifts on «فنار» · I morning lane: the boy laughs beside him · J the notebook end card (bubble, typing dots, Fudool).
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/abu.js).

## 2. Theme & feel
- **Mood:** a night tale · a little scary · then funny and warm.
- **World:** an Egyptian village in mud brick at night (moonlit blue-violet), wooden doors painted teal, a lamp-lit room, a sandy morning.

## 3. Visual design system
- **Egyptian night colours (EGN):** wall #5d5c7e / #45456a / lit #77779c · door #2f4c5e / #203646 · wood #3a2e2a. **Egyptian day (EGD):** wall #dcb98e / #bf9a70 / lit #f0d6b0 · door #3d8a8e / #2a6266. Houses: flat, brick courses, palm-trunk beams, a stack of dried stalks #c9a55e on the roof.
- **The bogeyman (src/abu.js, look "dark"):** dark galabiya #1c1724 with a rim #4a4672 (#ffcf86 under the lantern), a hood #0c0a12 whose opening is only dark (never a face), long grey hands #3a3442, one bare leg raw-pink #c4746c with darker lines #8e3e3a (no blood, no gore).
- **عم سعيد (look "guard"):** brown galabiya #7a5a3c, white turban #efe9dc over a faceless tan head #b07a52, shin wrapped in a bandage #f1ece0, stick #6a4a2a, lantern with a #ffc070 glow.
- **People:** faceless kit figures. Boy #e9c46a / #3d6e9e; girl #e08a6a; mother dress #2f6a5e, hijab #efe2c8; me: modern #3d5a73; the friend: grey galabiya.
- **Captions:** word-lit as in the other stories: Aref Ruqaa, top 320, words #fffaf0, keys #ffb25c.

## 4. Motion language
- A new place every sentence or two; cuts, fades into A2→, C, D1, E, I and J.
- Camera: a push in every place; meaning moves: the drop to the raw leg (×2.2, origin [625, 2015]), the jolt on «بيجيك», the heartbeat thumps, the drop to the bandage (×2.1, origin [618, 2083]).
- Close-up rule found here: a push keeps its origin still, so to bring a point to the frame centre solve origin = (screen − s·point)/(1 − s), with s = 1 + (to − 1)·(0.15 + 0.85·depth); actors depth 0.78.

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (seed 11, 238 credits), tightened to 46.25 s, 2.36 words/s, held beat 0.6 s before «لقى».
- **Music:** playful-pizzicato (younoise, CC0) from 0.254 s, +1 dB, dips: 5 dB in the hook, 8 dB under the lane (6.2–12.6), 6 dB under «بيجيك», 9 dB under the night (22–32.1), 5 dB under عم سعيد, 6 dB under the rooster.
- **Beds:** amb-night-crickets (0–4.56, offset 24), amb-night-far-dog (6.18–10.18 offset 20; 22.13–37.01 offset 5), amb-dawn-birds (37.01–41.93).
- **Effects (11):** footsteps-sand 0.1 (hook), 9.95 (the leg close-up), 24.5 (the drag outside, far right), 32.2 (عم سعيد) · sit-on-bed 10.3 (kids), 23.18 (he sits up) · page-flip 12.7, 42.05 · cup-set-down 16.4 · cloth-rustle 20.48 · rooster-crow 37.3.
- **Mix:** PASSED; one WARN stands: phone voice 7.6 dB over the bed at 28.2 s (target 8).

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; every caption says «الصوت مولّد بالذكاء الاصطناعي».

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).
- From الغولة: when he approves a preview as the last version, the preview file is the final.

## Cover and title (2026-12-20)
- cover/index.html: the hooded man before a huge moon in the village, the raw leg trailing (lit warm from the right), Fudool at the bottom left with ears back. Ink panel #2b1a0f with a #e07b2a border: «أبو رجل» 150 px over «مسلوخة» 196 px #ffb25c; orange tag «شكون هو؟» 80 px; «دفتر فضول» label. Grid tile checked.
- Title: «أبو رجل مسلوخة… شكون هو بالضبط؟ | حكاية بالليبي». The YouTube description lists the three sources and says عم سعيد's tale is the notebook's own.
