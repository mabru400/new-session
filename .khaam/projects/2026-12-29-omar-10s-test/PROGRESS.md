# PROGRESS – عمر المختار - تجربة ١٠ ثواني   (updated 2026-12-30)
Phase: CLOSED at the stills (2026-12-30). To «نعدّل الصور، ولا نسكّر التجربة ونبقوا على v3؟» he answered «لا», read as: close it, keep v3. Reopen only if he asks. Before that: Stills sent; to «نكمّل للفيديو بدون صوت، ولا تبي تعديل في الصور؟» he answered «no» (2026-12-30), no reason given. Do not render, add sound or touch v3 without his word.
Request: «سوي لي نفس فيديو عمر المختار، هيك أول 10 ثواني. نشوف الفرق بينك وبين 5.5.»
Current version: stills only (renders/stills/). No video yet, no sound yet.
Done:
- Same words, same captions and same word times as v3 (assets/vo/vo10.words.json → timing.js). No new credits: the voice is v3's own paid take.
- One desk in real 3D (src/desk3d.js, WebGL2; compositions/desk.html paints it at t): the real 10-dinar whole with Fudool's paw, his 1931 photo taped down, the notebook opening on the map of Libya (Natural Earth), the pen writing ١٨٥٨, the dive to زاوية جنزور.
- HyperFrames lint: 0 errors, 0 warnings. Five stills looked at.
Next step (ONLY on his order): step 2 = the silent 10 s video (render --quality draft; blurred frames take 13–25 s each on this machine, about 100 of 300, so run it in the background, then check_workers, check_frames, check_layout). Then stop. Step 3 = sound: first ~9.9 s of ../2026-12-29-omar-mukhtar/assets/vo/vo.wav, the same music, 3–5 real effects, then check_mix and check_pace.
Not checked yet: motion between the stills (cuts at 2.18–2.78, 4.50–5.22, 7.36–8.30 were seen as single frames only).
Open: v3's map (and v2's) puts زاوية جنزور just south-west of Tobruk; Wikipedia's position is on the coast about 75 km east. The new stills use the right place; offered to fix v3. Also: is the 10-dinar picture his own photo?
Test files stay out of «جاهز».
Key files: index.html, compositions/, src/, tools/, IMAGES.md, assets/ATTRIBUTION.md
