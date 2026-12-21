---
name: clay-short
description: The channel's CURRENT production method — code-rendered claymation Shorts (three.js clay renderer, 12 fps stop-motion, no AI generation at all). Full kit (clay_lib.js, render.mjs, SFX library, Arabic/TikTok caption + button tools, examples Onoda / Goat / Saidi-Arabic goat) and the exact build pipeline from voice to FINAL mp4. Use for every new story video, any Arabic or Saidi version, any re-voice/retime, and whenever the user says "same style as before" / clay / claymation.
---

# Clay Short — production kit (Tarek History 88)

> Read `visual-brief` first (story workflow + output format). **NO AI image/video generation — ever.** Everything is rendered by code.
> Do not redesign existing clay characters (`person()` in clay_lib.js). Upgrade lighting, sets, palette, camera only.

## 0. Setup in a fresh container (~/shorts is wiped between sessions)
```bash
K=/home/user/kit-studio/.claude/skills/clay-short/kit
mkdir -p ~/shorts/tools ~/shorts/fonts ~/shorts/sfxlib
cp $K/tools/* ~/shorts/tools/ && cp /home/user/kit-studio/.claude/skills/cartoon-audio-short/kit/fonts/*.ttf ~/shorts/fonts/
for f in $K/sfx/lib/*.ogg; do ffmpeg -v error -y -i $f ~/shorts/sfxlib/$(basename ${f%.ogg}).wav; done
# new project P
P=~/shorts/NAME_clay; mkdir -p $P/{web,frames,work,out,sfx}
cp $K/engine/clay_lib.js $K/engine/index.html $P/web/ && cp /home/user/kit-studio/.claude/skills/cartoon-audio-short/kit/vendor/three.module.js $P/web/
cp $K/engine/render.mjs $P/ && ln -s ~/shorts/sfxlib $P/sfx/lib
cd $P && npm init -y >/dev/null && npm i playwright@$(node -p "require('/opt/pw-browsers/../node_modules/playwright/package.json').version" 2>/dev/null || echo latest)  # or symlink an existing node_modules that has playwright
```
Playwright: Chromium is pre-installed; render.mjs only needs `node_modules/playwright` resolvable from the project dir (a symlink to any node_modules with playwright works).

## 1. Story file (web/story.js) — start from an example
- `examples/goat2/story.js` + `common.js` — newest English clay story (shot list `SH = [{t:[a,b], sc, id, cam:[[from],[to]], look:[[from],[to]], fov, punch}]`, `window.draw(k)`).
- `examples/onoda1/story.js` — jungle/soldier story.
- `examples/goat_saidi/p1|p2/story.js` — retime to a NEW voice: `MAP = [[id, start, end], …]` builds `SH2`; draw returns early for unmapped times. Two frame sets rendered into one `frames/` folder.
- Characters: `person({shirt, pants, skin, hat:'field'|'kepi'|'turban'|'fez'|'tophat', hatColor, hair, glasses, mustache, beard, beardColor, robe, sash, blush})`. Helpers: blink, talkMouth, look, browDown, lidsDown, mouthShape, rifle, paper, palm, plant, lights, backdrop, boil. Goat: `makeGoat`, `goatHop` in goat2 common.js.
- Ground: `ground()` top surface must sit at y=0 → mesh y = -0.335.

### Camera — WIDER frame (creator's rule)
- First line of story.js: `const FOVK = 1.7;` and in draw: `cam.fov = Math.min(78, fov * FOVK);`
- Effective vertical FOV: wide 52–62°, medium 48–55°, ECU ≥ 42°. Character ≤ ~60% of frame height unless a deliberate ECU reveal.
- Portrait = narrow horizontal view: keep subjects near the camera centre line; follow moving subjects.

### Look (from visual-brief)
Key + fill + rim light per scene (`lights()` + an extra rim DirectionalLight behind subject). Story-specific palette (sandstone #D6AD73, deep teal #182C32, burnt rust #A64B2A, antique gold #D6A83F, charcoal #29231F) — avoid all-beige scenes. Vary ECU / medium / wide / action; first frame matches the first spoken line.

## 2. Render
```bash
cd $P && node render.mjs frames "0-947" > work/render.log 2>&1   # 12 fps: k = t*12 ; frames = ceil(dur*12)
```
Check a contact sheet (every 40th frame) before building. Look for: black frames at shot boundaries, off-frame subjects, cramped framing, faces covered.

## 3. Timing + audio
- `pipeline/short.sh timing` (timing.py) → `work/phrases.json` from voice.mp3 + script.txt (silence alignment). For non-English voices without a script match, redistribute words proportionally over speech chunks between pauses.
- SFX: write `sfx/cues.json` rows `[name, start, dur, gain_dB, fadeIn, fadeOut, offsetInFile]`, then
```bash
python3 ~/shorts/tools/sfx_mix.py voice.mp3 sfx/cues.json sfx/lib work/mix.wav -5
I=$(ffmpeg -hide_banner -nostats -i work/mix.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-14.5-($I))"); ffmpeg -v error -y -i work/mix.wav -af "volume=${G}dB,alimiter=limit=0.78:level=false" -ar 48000 work/mix_m.wav
```
New synthetic SFX: `pipeline/synth.py`. Library (sfx/lib): arrows bell bleat boing boom cheer chug coins crack creak crickets crumple ding drip fanfare fire globe gongs grind gunshot harbor hooves map mutiny oars paper phone plane pop rain rockfall sail shh ship snareroll splash squelch steps stomach storm … (51 files).

## 4. Look pass + mux (DUR = voice length)
```bash
ffmpeg -v error -y -framerate 12 -i frames/k%04d.png -vf "fps=30,format=yuv420p" -c:v libx264 -crf 14 work/raw.mp4
ffmpeg -v error -y -i work/raw.mp4 -filter_complex "[0:v]split[a][b];[b]gblur=sigma=9[bl];color=black:s=1080x1920,format=gray,geq=lum='255*clip(abs(Y-1050)/650-0.35,0,1)'[m];[bl][m]alphamerge[blm];[a][blm]overlay=format=auto,eq=saturation=1.12:contrast=1.04,vignette=PI/5,noise=alls=5:allf=t,format=yuv420p[v]" -map "[v]" -t $DUR -c:v libx264 -crf 18 work/look.mp4
ffmpeg -v error -y -i work/look.mp4 -i work/mix_m.wav -t $DUR -c:v copy -c:a aac -b:a 192k out/NAME.mp4
```
(Optional overlay PNG, e.g. a comic word: add `-loop 1 -i over.png` and `overlay=0:0:enable='between(t,a,b)'`.)

## 5. Captions, badge, end button
- English: `post_short.sh . NAME <cta_start> ...` (from cartoon-audio-short kit) — PART X/N badge, word captions, subscribe button last ~2 s.
- Arabic YouTube: `bash ~/shorts/tools/post_short_ar.sh . NAME <DUR-2> "لمزيد من الحكايات" "<badge>"` → اشترك / تم الاشتراك.
- Arabic TikTok: `cp out/NAME.mp4 out/NAME-TT.mp4; bash ~/shorts/tools/post_short_tt.sh . NAME-TT <DUR-2> ...` → red #FE2C55 تابِع / تمت المتابعة.
- Arabic captions: Lalezar, RTL via raqm, tashkeel stripped. NO emoji in badge text (Lalezar has none).
- Compress: `-c:v libx264 -crf 21 -preset slow -c:a copy -movflags +faststart` (send limit 400 MB).

## 6. QA + thumbnail + publish
- `bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/NAME_FINAL.mp4` → −14.5 LUFS ±0.5, TP ≤ −1 dB, no black/freeze, hashtags.
- Thumbnail: `thumb_vertical_ar.py frame.png out/thumbnail.jpg Lalezar.ttf "line1" "line2"` (pick the most expressive face frame, not an empty set). English: cartoon-audio-short `thumb_vertical.py`.
- `out/publish.txt`: title (Part N/M for series), description, story-relevant hashtags incl. #shorts #history, pinned comment, TikTok caption. Examples in `examples/*/publish.txt`.

## Delivered so far (for reference)
Magellan 1–3 (+promo, +Arabic YT/TT) · Onoda clay 1–3 EN + AR · Goat clay 1–2 EN · Goat Saidi comedic AR (YT + TT).

## BRIGHTNESS (creator's rule, Dec 2026)
The creator found the clay scenes too dark. Defaults now: `renderer.toneMappingExposure = 1.4`; hemisphere fill ≥ 1.2 outdoors / ≥ 1.0 interiors; key 2.2–3.0.
Never darken a scene for drama by dropping the key below ~1.8 — use a coloured rim light or contrast instead. Look pass: `vignette=PI/7`, `eq=brightness=0.03:saturation=1.12:contrast=1.04`.

## TOON style (cel-shaded + ink outlines)
Same clay pipeline, but at the end of scene building call `inkify(scene)`: every MeshStandardMaterial becomes MeshToonMaterial (3-step gradientMap, mottle maps dropped) and every mesh gets an inverted-hull BackSide ink shell (thickness ~0.018/r, skip planes, tiny and huge meshes). Exposure 1.25, light vignette PI/8, no tilt-shift blur. Example: `kit/examples/wojtek_toon/story.js` (zones laid out along x, one scene, per-shot background colour).

## v3 QUALITY STANDARD (creator approved direction, Dec 2026) — applies to every new video
Framing (creator: "the frame is too close, not nice for the eye"):
- `const FOVK = 1.85;` and `cam.fov = Math.min(88, fov * FOVK)`.
- Auto pull-back for close shots, right before setting the camera: if camera→target distance < 3.5, scale it by `1 + 0.4 * (1 - d / 3.5)`. ECUs stay readable but never fill the frame edge to edge.
Render & look (example: `clay-short/kit/examples/v3_upgrade/`):
- 24 fps (draw(j / 2) wrapper), not 12 fps.
- three.js post-processing via importmap (`three/addons/` → `jsm/` copied from npm three@0.160.0): RenderPass → SSAOPass (kernelRadius 0.18) → BokehPass (focus = camera-to-target distance, aperture 0.0022 for close-ups / 0.0009 wide) → UnrealBloom (0.22, 0.5, 0.88) → OutputPass → grade ShaderPass (+12% saturation, warm lift, soft vignette). No ffmpeg tilt-shift.
- Eyes: two catchlights per pupil (MeshBasic white, in front of the pupil) + iris ring for animals. Fur tufts on head edges, claws, tails.
- Environments: sky clouds, 3 layers of distant terrain, ground clutter (stones, grass), floating dust in light.
Motion principles:
- Anticipation (dip before the action), overshoot (easeOutBack), follow-through (head/cap settle with a damped sine), breathing on every visible character, blinks.
- Gentle handheld camera drift (two sines, amplitude ~0.012).

## LANGUAGE DEFAULT (creator decision, Dec 2026) — overrides "English by default" anywhere in these skills
- ALL new videos are ARABIC, Egyptian colloquial (عامية مصرية), recorded by the creator in his OWN voice. No English version unless he asks.
- Deliver the script with tashkeel on key words, short lines, and marked pauses (…) where SFX/punchlines land. Tell him: leave ~0.5 s between sentences.
- His recordings arrive as WAV/MP3/MP4 with digital-silence gaps and fast delivery: extract mono 48 kHz, light clean-up (highpass 75 Hz, +2 dB @3.5 kHz, gentle 2:1 compression, loudnorm -18 LUFS), then time phrases from the gaps; where sentences run together, split by energy dips / proportional to text length and say so.
- Captions: captions_ar.py (Lalezar, RTL, tashkeel stripped). On-screen hook text and counters in Arabic.
- Always two outputs: YouTube (post_short_ar.sh, «اشترك») and TikTok (post_short_tt.sh, «تابِع»). Arabic title/description/pinned comment; hashtags: #shorts #history plus Arabic tags.
- Hooks: write 6 Arabic hooks across archetypes (viral-hooks skill); keep them 5-9 words, spoken in ≤ 2.5 s.

## TikTok version = trending song under the voice (creator rule, Dec 2026) — SUPERSEDED 17 Dec 2026: NO MUSIC on TikTok any more (see below)
- The creator supplies trending TikTok songs (zip "اغاني تيك توك"). Library in the container: `~/shorts/tt_music/lib/*.wav` (NOT committed to git — copyrighted; if the container is fresh, ask him to re-upload the zip). Tempo/loudness analysis: `kit/tools/tt_music_analysis.json`.
- Pick per video: tempo that fits the cut rhythm and mood (comedy/war ~110-130 BPM, calm/sad ~80-95), and a track at least as long as the video (avoid looping 20 s clips over a 50 s video).
- Build: `bash kit/tools/tt_music.sh PROJECT ~/shorts/tt_music/lib/SONG.wav DUR` → `work/mix_tt.wav`, then mux it into `NAME-TT.mp4` before `post_short_tt.sh`. YouTube version stays WITHOUT the song (copyright).
- Check: song ~20 dB under the narrator during speech, ~12 dB under in pauses; final -14.5 LUFS.
- Library (Dec 2026): Natural Emotions 97 s ~119 BPM (soft, long — default for 40-90 s stories) · Countless 75 s ~80 BPM (slow/emotional) · Asian Power 27 s ~133 BPM · Trippin 27 s ~159 BPM · LA LA LAND 22 s ~100 BPM · Fadeaway 21 s ~93 BPM (short ones only for ≤ 25 s videos).

## TikTok FIRST-SECOND RULES (TikTok Studio data, Dec 2026)
Data: bear video (59 s) avg watch 10.3 s, 8% full views, retention drops 100% → ~25% in the first 2-3 s ("most viewers left at 0:01"), then flat; For You 85.6%. Mexico/pastry (52 s) avg 14.2 s, 17.8% full (YouTube avg 25 s). => The swipe happens in the FIRST SECOND, before the hook line finishes.
1. Voice starts at 0.00 s: trim any leading silence (pastry voice started at 0.14 s) and start the picture with it.
2. Frame 0 is MOTION and instantly readable: the hook's image already moving (cannon firing, emus scattering, army running). Never a static shot, a title card, or a big dark shape filling the frame (the pastry hook opened on a black cannon muzzle = unreadable).
3. The first spoken word is the strange word («طيور…», «الجيش الأمريكي…», «أرانب…»), inside the first 0.5 s.
4. Hook text BIG in the middle of the screen for muted scrollers: `HOOK_Y=0.38 HOOK_SCALE=1.7 HOOK_DUR=2.6` env on post_short_tt.sh / post_short_ar.sh.
5. TikTok cut = 30-35 s: drop middle context lines from the recording (cut whole phrases at pause boundaries) and get to the payoff faster; YouTube keeps the full version.
6. Episodes structure v2: `NOCTA=1` (no end button) on both versions, hard cut on the last word.
7. TikTok gets Arabic episodes only.

## TikTok audio (creator rule, 17 Dec 2026)
NO song/music on TikTok versions from now on. TikTok gets the same voice + SFX mix as YouTube (work/mix_m.wav, cut to the TikTok segments). Do not run tt_music.sh unless the creator asks again.

## v4 motion standard (Dec 2026 — after the emu-legs / cut-bear complaints)
- **Framing guard before every full render:** `node guard.mjs [step] [range]` (kit/tools/guard.mjs). Story must expose `window.__S`, `__cam`, `__shot()`, `__subjects()` (main subjects per shot). Fix every CUT (top/left/right), SINK and BLOCK before rendering; bottom crops on close-ups are allowed.
- **Feet on the ground:** `plant(group, groundY)` puts the lowest mesh exactly on the floor; never sink characters to fake crouching — bend legs (kneel) and plant.
- **Pose-to-pose:** `K(t, keys)` with easing (`EZ.back` for overshoot), `SP(t, steps)` spring settles for reactions; anticipation before every big move.
- **Lip-sync from the recording:** per-speaker RMS envelope (24 fps) in `web/env.json`, mouth = `vox(speaker, t)`. No random sine mouths.
- **New SFX library:** `tools/sfx_synth.py` (clapper, lightclunk, scratch, trombone, slide whistles, kettle, whip, ka-ching, calc, shutter, rimshot, kazoo, zip, stampede…). Use fresh sounds, not the same five every episode.
- 16:9 example: `examples/bts_wide_v4` (lower-third name tags, caption pops, whip-pan cuts).

## Long multi-voice episodes (Dec 2026, «إضراب النجوم»)
- Arabic transcription works here: `tools/transcribe_ar.py` (faster-whisper medium; needs the env hosts us.aws.cdn.hf.co + cas-server.xethub.hf.co).
- Per-character recordings → `lines.py` (energy split + manual split/merge plan, checked against the transcript) → `timeline.py` (sequence, chorus layering, per-speaker 24 fps envelopes in web/env.json, events in web/tl.json).
- Colour: sets use a palette theme (`_theme.js`, palette C «Bright Studio» chosen: white / cobalt / yellow). Characters keep their episode colours. No brown-dominated sets.
- Cut-culling: any non-main character partly outside the frame is hidden for that shot automatically; the framing guard must still be clean.
- Overlays for long videos: build ONE caption track with an ffconcat image list (60+ looped PNG inputs make ffmpeg crawl).
- Never overwrite a build script while a bash process is still executing it (bash reads scripts incrementally → two encoders wrote the same file).

## Caption sync rule (Dec 2026 — «الكابشن بيسبق الصوت»)
- Never distribute caption words by syllables/characters. Transcribe the processed voice (`tools/transcribe_ar.py`), clamp every word start to the first voiced 10 ms frame (no caption during silence), align script words ↔ whisper words with difflib (`examples/ep6_jenkins_v4/align.py`), and show each caption group from its first word's onset to its last word's end, never overlapping the next.
- Build captions as an ffconcat track (mktracks.py) — not via post_short_ar.sh's internal captions.
- Guard now also flags OVERLAP (two characters' bodies intersecting > 18%). Fix spacing until clean.
- roundedBox bevel grows the outline by 0.9·r on every side: hulls/decks/benches with big r stand taller than their nominal height — compute deck tops from the geometry bbox and plant characters on it.

## Colour and story gates (Dec 2026)
- Load `toon-color` before any set or palette work: `kit/tools/color_fix.py` after each assembly, `kit/tools/color_qa.py` on the storyboard and on the final. A colour FAIL blocks delivery.
- Load `story-engine` before proposing stories or writing a script.
