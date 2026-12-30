# TASTE – الغولة والعجوز الذكية (دفتر فضول)
Updated: 2026-12-20 · by: Claude · current version: v1 preview → renders/previews/الغولة والعجوز الذكية - معاينة v1.mp4
Status of this file: draft (the user delegated every choice, as for عزوزة القايلة; nothing approved by ear yet)

## 1. Brief, concept & story
- **One-line concept:** a Libyan خرّافة the narrator's grandma told: why the ghoula never comes near a house with a cat. A lone old woman lights the lantern, sets her orange cat before it and opens the door a crack: the ghoula sees a huge cat shadow with glowing eyes, hears «ادخلي يا غولة، غولي جيعان من الصبح!» and runs to the desert.
- **Format:** one 9:16 file, 1080×1920, 30 fps, 44.2 s, for YouTube Shorts, TikTok and Instagram Reels.
- **Goal / CTA:** comments: «شن الخرّافة اللي كانت حنّاكم تحكيها؟ اكتبوها في التعليقات».
- **Story:** script plan/vo/script.txt (99 words). Fiction; the trick is our own (plan/facts.md).
- **Places (compositions/story.html):** A hook: moonlit house, Fudool on the step, the ghoula walks in and rears back on «قطوس» · B grandma (white farrashiya) tells it by the kanoun with the tea pot, two children · C dusk hamlet in the dunes, the old woman on her doorstep with the cat, big push on «ما عندها» · D night room, she sleeps, two knocks shake the door, she sits up on «الباب» · E the ghoula at the door under the moon: arms up «حلّي», bangs the door, lunges on «ناكلك» · F dark room; she lights the lantern («شعلت», the room warms), the cat hops before it, its shadow rises on the wall, she opens the door a crack (moonlight blade) · G over the ghoula's shoulder at the door edge: the shadow grows on «كبير» «كبير», the ears stretch on «وذانه طوال», the eyes glow on «تلمع», she snaps back · H the old woman invites her in, then points at the shadow «غولي»; hair and claws in the door gap · I the ghoula runs over the dunes (track 900 px/s), dashes off on «الصحرا» · J a row of houses, a cat at every door (orange, grey, black, cream); the ghoula comes in, rears back, turns away on «تقرّبلهش» · K the notebook page, comment bubble with typing dots, Fudool.
- **Pipeline:** A, code-drawn (Khaam kit + src/libya.js + src/ghoula.js).

## 2. Theme & feel
- **Mood:** a night tale · a little scary · clever · funny at the end.
- **World:** a far Libyan hamlet in the dunes: whitewashed houses with blue doors at night (moonlit blue), a warm lamp-lit room, dusk sand.

## 3. Visual design system
- **Night libya colours (NIGHTC):** wall #6d7ca3 / #4b5880 / lit #8f9fc6 · blue door #294e7e / #1a3357 · tiles #2a5a64 #8f8152. **Dusk (DUSKC):** wall #e8c2a6 / #c0958a · blue #3a5a8c.
- **Night palette:** kit "night" with sand duneLit #4b5588, duneShade #272e54, ground #283056 / top #4a5584. **Lamp room:** wall #3e2a1e → #6e4c34 → #9a7050, floor #4a3220, lamp glow #ff9a40.
- **The ghoula (src/ghoula.js):** hunched, ragged robe #191324 with a rim #4a4672, grey-green arms and bony legs #5d6651 / #3f4638, pale hooked claws #e6dfc8, black hair #0a0710 hanging over where a face would be: never a face, never eyes.
- **The cat's shadow:** catSit-shaped silhouette #2a1a2a, multiply 0.82, blur 1.6; eyes #ffe46b with a #ffd23a glow; scale 2.8 → 3.6 → 4.15 in G.
- **People:** faceless kit figures. Old woman: dress #7a3b2e, hijab #e8dcc4, skin tan. Grandma: white farrashiya #f3eee2. Boy: #e9c46a / #3d6e9e; girl: #e08a6a.
- **Captions:** word-lit as in عزوزة القايلة: Aref Ruqaa Bold, 84 px (hook 92, end 96), top 320, plate 0.5, words #fffaf0, keys #ffb25c.

## 4. Motion language
- A new place every sentence or two; cuts, one whip (invite → run), fades into C, D, J and K.
- Camera: a push in every place; meaning moves: the push into the old woman and the cat on «ما عندها», the jolt on «ناكلك», the jolt on «تلمع», the track of the run.
- **Pace (check_pace with plan/sound.json, preview v1):** first motion 0.1 s · 15 changes of 12%+, mean gap 2.8 s, longest 6.2 s · 10 big changes, longest gap 6.8 s · 6% of the screen in motion · 4 dead seconds (9.1%), longest run 1 s · end hold 0.2 s. All ok. Birds cross the dusk sky in C; the ghoula's shoulder is already in view on the cut into G.

## 5. Sound identity
- **Voice:** «الكاتب» (AKLtAW8QXFHS88KfCdv6), Eleven v4, take 1 (seed 11, 228 credits), tightened to 42.38 s, 2.35 words/s, held beat 0.6 s before «الغولة» #3.
- **Music:** playful-pizzicato (younoise, CC0) from 0.254 s, +1 dB, dipped 9 dB under the knocks and the ghoula's shout (10.3–16.6), 8 dB under the shadow (21.8–27.7), 6 dB under the match and the creak.
- **Bed:** amb-night-crickets for the night outside (0–3.18, 10.48–16.48, 31.19–38.04).
- **Effects:** cloth-rustle (the ghoula rears back 2.62, snaps back 27.22) · door knocks «طق طق» 11.50 + 11.72 (CC0 Kenney wood impacts, assets/sfx/door-knock-*.flac, one moment in layers) · sit-on-bed 12.14 · knock 14.24 (she bangs the door) · match-strike-and-light 18.25 · door-creak 20.69 · footsteps-sand 31.3 (1.3 s) · page-flip 38.06.
- **Mix:** −14.0 LUFS, −2.1 dBTP, PASSED. WARN stands: the creak and the footsteps 3.4–3.8 dB over the crickets (target 4).

## 6. Voice
- As writer-voice/TASTE.md §6: v4 only, Libyan spelling; the caption says «الصوت مولّد بالذكاء الاصطناعي».

## 9. Feedback rules (append-only)
- From عزوزة القايلة: captions short and plain («بدون فلسفة زايدة»).

## Cover and title (2026-12-20)
- The cover is designed, not a frame: cover/index.html (the lamp room redrawn: the cat's shadow ×3.2 with ears ×1.4 and shining eyes, Fudool before the lantern, the ghoula's hair (curved tufts, no profile) and claws at the door edge at the left). Ink panel #2b1a0f with a #e07b2a border (the dark wall needs the bright edge): «الغولة» 200 px #ffb25c over «والعجوز الذكية» 104 px; orange tag «شن اللي خوّفها؟» 80 px; «دفتر فضول» label. Text inside the 3:4 grid crop; grid tile readable.
- Title pattern for the channel (as story 1): «<story name>… <a short Libyan question>».
- The user approved the preview as the last version and asked not to redo it: when he says so, the preview file is the final (no re-render).
