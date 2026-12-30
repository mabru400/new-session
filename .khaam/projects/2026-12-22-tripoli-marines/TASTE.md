# TASTE – طرابلس في نشيد المارينز (دفتر فضول)
<!--
  TASTE MEMORY of this motion-graphics project. Written and kept up to date by the AI agent.
  PURPOSE: a brand-new chat (any agent, any model) must be able to read ONLY this file
  (+ PROGRESS.md) and continue making scenes that look, move and sound exactly like the
  approved ones — same theme, same concept, same design system, same feel.
  RULES FOR THE AI:
   - Fill it as soon as a decision is approved (style board, preview, feedback). Never leave "TBD" for something already decided.
   - Write concrete, buildable values (hex codes, font files, px sizes, ms timings, easing names, dB levels, file paths), not vague words.
   - Overwrite sections 1–8 when a decision changes (note the old value in §10). Section 9 (feedback rules) is append-only.
   - Read this file BEFORE planning, before building any new scene, and first thing in every new chat.
-->
Updated: 2026-12-22 · by: Claude · current version: v1 → renders/final/طرابلس في نشيد المارينز v1.mp4
Status of this file: draft (the channel style of the earlier stories, in 16:9) ← only "approved" values may be reused without asking
Visual version for the user: plan/design.html (same values as §2–§5 — always update both together)

## 1. Brief, concept & story (what we are making and why)
- **One-line concept:** why the US Marines' hymn names Tripoli: the true story of the First Barbary War (1801–1805) told in Libyan by «الكاتب».
- **Video type / platform / format:** YouTube long video, 16:9 1920×1080, 30 fps, 267.4 s (the channel's first long one).
- **Audience & goal / CTA:** Libyan and Arab viewers; «كنتوا تعرفوا هالقصة؟ اكتبوا في التعليقات».
- **Story world:** Tripoli's castle and harbour, the Mediterranean, the frigate Philadelphia, the ketch Intrepid, the desert road from Alexandria to Derna; faceless figures (marines, Americans, Libyans); the notebook pages carry the dates, maps and stamps; Fudool on the last page.
- **Narrative structure:** hook (the hymn line, 0–16 s) → 1801 and the tribute (16–55) → the Philadelphia (55–94) → the burning (94–144) → the Intrepid (144–164) → Eaton, Ahmad and Derna (164–220) → the treaty (220–240) → the hymn line and the sword (240–252) → «طرابلس» was the whole country, ending on the question (252–267).
- **Pipeline:** A, code-drawn (HyperFrames + kit + src/barbary.js).

## 2. Theme & feel (the "sense" of the video)
- **Mood words:** historical · adventurous · warm · a little mysterious.
- **Theme / visual world:** the channel's notebook (cream ruled paper, brown ink #5a3a1e, orange #e07b2a) cut with full drawn places: day sea, night harbour, desert.
- **Must NOT feel like:** a war film; no blood, no faces, no prophets or companions.

## 3. Visual design system
- **Palette:** ink #5a3a1e · Fudool orange #e07b2a · stamp red #b8372e · night water #121d42 · paper day palette · gold and US blue from barbary.js (BC).
- **Typography:** Display (assets/fonts/display.ttf, Aref Ruqaa) for titles, tags and stamps; Text (assets/fonts/text.ttf, Markazi) for subtitles; English hymn lines in Georgia italic on the notebook.
- **Arabic:** Libyan dialect, Arabic-Indic numerals on screen (١٨٠١، ٣٠٧، ١٩ شهر).
- **Layout:** subtitles (compositions/word-lit.html) at the bottom, 16:9 safe area; tags on cream paper strips.

## 4. Motion language
- **Camera:** a push or pan in every place (1.05–1.14), Stage.track for the marches; shakes only on the blast, the fall of the pole and Derna's bombardment.
- **Devices:** stamps that pop on a spoken word; ink drawn on (drawOn) under key words; flags rising; ships bobbing; fire built of 4-layer flames with smoke columns.
- **Pace:** 62 places in 267 s (a new place every 4.3 s on average). check_pace on draft v2: P1 0.04 s · P2 2.25 words/s · P3 true silence 2.5% · P4 64 changes, mean gap 4.1 s, longest 7.2 s · P5 57 big changes, longest gap 8.5 s · P6 6.52% of the screen moving · P7 18.4% dead seconds, longest run 4 s, end hold 0.4 s. PASSED.
- **WARNs that stand, with their reason:** P5 one gap of 8.5 s (202.7–211.2, Derna's bombardment into the charge): half a second over, the cannon smoke and the camera shake keep it moving. P3 11 gaps over 0.35 s (9 allowed, longest 0.74 s): the joins between the 8 paid narration chunks are the chapter breaks, held on purpose; never regenerated.
- **Draft v1 → v2 (pace):** v1 failed P5 (no big change for 22.4 s from 109.5 s: four night-sea places alike). Fixed: the disguise became a notebook page (the ketch drawn cut open), the boarding a low close shot of the frigate's flank; the hymn's camera dives into «Tripoli» on «لين شطوط طرابلس»; Eaton's plan sits on a kraft card (a tinted section after two pale pages); the army marches in warm late light.
- **Seek-safe:** check_workers on draft v1 (the whole video, one worker against four): two moments differed, 48.9 and 49.3–49.4 s, the axe man's walk still running when his chop began (two pose moves on his paths). Fixed: he walks in earlier and stands before he chops. The changed spans (flagpole, hymn, disguise, boarding, plan, army) checked again with one worker against four.

## 5. Sound identity
- **Bed:** real recordings of the place shown, only where it is shown: day sea (Freesound 352356, CC0) over the Mediterranean, the harbour and the Philadelphia chapters; night water on boats (637945) for the Intrepid nights; fire crackle (181563) while the frigate burns; desert wind (104320) for the march; none on the notebook pages. Set by the mixer about 20 dB under the voice.
- **Effects (50 in 267 s, at most 5 in any 10 s):** paper and ink (page-flip, pen-underline, stamp-press from sounds/library); wood (ship creak 456814, axe chop 536736); water (big splash 442773 for the cannons thrown over); fire (match-ignite-flare); the Intrepid explosion (235968), distant cannon fire at Derna (209769), musket (244345); camels (385912), a marching squad (333907), footsteps-sand, a flag in the wind (221090), coins (184372). All CC0, the Freesound pages kept in assets/sfx/*.source.json.
- **Music:** «duduk, kanun. loop» by muri_kuri (Freesound 690455, CC0), the 100-beat section 0.534–63.374 s looped, 18 dB under the voice and ducked under words, dipped 6 dB under 13 effects so they are heard. **Mood:** historical, mysterious, Mediterranean: a qanun and a duduk for a true story of Tripoli in 1801, not the channel's playful pizzicato (Juha) or the calm ambient (Lady Be Good). The track's last-second hit (64.0 s) is cut out of the loop.
- **Check numbers (check_mix):** −14.0 LUFS, −2.1 dBTP, LRA 1.6, loudest 400 ms −10.3, 2–6 kHz of bed+effects −36, voice on top ≥ 8 dB. WARN that stands: static floor on the bed stem (87/105 windows, at most −52 LUFS): the sea, night water and wind beds are the places the picture shows. WARN: the coin spill brightens at its end, kept quiet (−39 LUFS top).
- **Banned sounds:** code-made beds and effects; whooshes on camera moves.

## 6. Voice
- **Whose voice:** «الكاتب - دفتر فضول», a voice designed for the user (ElevenLabs Voice Design, sample 3 of design 1), voice_id AKLtAW8QXFHS88KfCdv6, saved in the user's account (the channel's voice).
- **VO:** model `eleven_v4`, Stability 0.5, Similarity 0.75, seed 11, language ar, Libyan dialect written as spoken; 8 whole takes (plan/vo/ch1..ch7 + ch4b → assets/vo/*.mp3, 1403 credits), joined and tightened into assets/vo/vo.wav (264.78 s), word timings assets/vo/vo.words.json. Never generated again.
- **Script style:** short spoken Libyan lines, numbers said as words and shown as digits on screen, «…» rarely; facts only from plan/facts.md (sources listed there and in the caption).

## 7. Technical setup (so a new chat can render immediately)
- **Render:** `HYPERFRAMES_NO_TELEMETRY=1 npx --yes hyperframes@0.8.225 render --quality draft --workers 4 --output "renders/previews/<name>.mp4"` (about 10–15 min for 267 s on 4 cores; auto picks 1 worker here, slow: always pass --workers). Final: same without --quality draft.
- **Key code files:** compositions/story.html (62 places, timed by cue() from timing.js), compositions/word-lit.html (subtitles), src/barbary.js (ships, castle, flags, camel, map, notebook), src/libya.js (Fudool), kit/.
- **Assets that must be reused:** assets/vo/vo.wav, assets/music/duduk-kanun.mp3, assets/sfx/* (CC0, each with .source.json), plan/sound.json → assets/mix.wav.

## 8. Do / Don't (quick rules)
- DO: alternate notebook pages with drawn places; a big change (a new light, a new framing, a tinted card) at least every 8 s; faceless people; climbers and crowds as silhouettes with no specks on the head.
- DON'T: two pose moves on one figure at once (walk + chop); draw a prophet or a companion; put a fact on screen that is not in plan/facts.md.

## 9. Feedback rules log (append-only — the user's taste, learned round by round)
| Date | Version | User said | Rule we keep from now on |
|---|---|---|---|
| YYYY-MM-DD | v1 | "<quote/paraphrase>" | <general rule, e.g. "every caption word ≥ 4.5:1 contrast on its real background"> |

## 10. Decision history (what changed and why)
- 2026-12-22 · v2 · disguise night sea → notebook page; boarding wide → close; plan page → kraft card; army day → warm late light, column mostly Arabs and Greeks (3 Marines) · because P5 failed (22 s with no big change) and the column showed mostly Marines while the narration says only 8 of about 400.
- 2026-12-22 · v2 · flagpole: the axe man walks in earlier, the axe sound on his two blows · because check_workers found his walk and chop overlapping.
- 2026-12-22 · final · hymn ring on «Tripoli» alone (a gap before the word) and a softer dive (1.6) that keeps both pages whole; «صخر ما يبانش» over the rock; the ketch page split (boat left, names right); the dream's red cross drawn right after «ما كمّلتش» · because the final v1 look found: the ring on «of», the Arabic line cut at the edge, a tag under the subtitle, words on the notebook's gutter, a cross cut mid-draw by the next scene. Rule for this channel: no word on a notebook's gutter, nothing in the subtitle band, and a mark the narration needs is finished 0.5 s before the cut.

## 11. Continue-in-a-new-chat checklist (for the next AI)
1. Read this file fully, then PROGRESS.md (next step) and the tail of LOG.md.
2. Open plan/design.html (screenshot it) + the latest approved render / contact sheets (renders/previews/) to SEE the style before writing code.
3. Reuse the modules/assets in §7 — don't rebuild the look from scratch, don't change fonts/palette/SFX set.
4. Any new scene must pass: palette only from §3 · fonts only from §3 · motion devices from §4 · sounds from §5 · all §9 rules.
5. If something new is needed that this file doesn't cover, propose it to the user in the same style, then add it here once approved.
