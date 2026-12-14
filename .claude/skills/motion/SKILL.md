---
name: motion
description: The channel's animation style and delivery checks for history Shorts and long videos (cartoon-audio-short engine). Static characters and sets with calm motion, short shots with direct cuts, ground layers with a fixed draw order (no shimmer), word-by-word captions with the spoken word highlighted, a PART X/3 badge in the first 2 seconds, a subscribe button in the last 2 seconds, audio locked at -14.5 LUFS, and a final check (black frames, freezes, covered faces) before delivery. Use whenever a story video is planned, rendered, captioned or checked, after the script and the voice-over exist.
---

# Motion: the channel's animation style

> **Standing direction:** before any new story, script, scene list or visual prompt, load the `visual-brief` skill (Tarek History 88 brief) and follow its workflow and output format. Never redesign existing characters.

This skill sets **how the video looks and moves**, and the final checks. The script comes from `content-writing` and the hook from `hook`.
The engine and tools live in `.claude/skills/cartoon-audio-short/` (the full pipeline is in its SKILL.md). This skill does not copy them: it sets the rules and the order of use.

Tool paths (`$K` = `.claude/skills/cartoon-audio-short/kit`):
| What | File |
|---|---|
| Full character library (Egyptians, Malians, Mamluks, Persians, Napoleonic soldiers, animals, props) | `$K/engine/roman_extended.js` → copy to `web/roman.js` |
| Layered ground + series lighting + camera that never stops | `$K/example/musa/world.js` and `common.js` (the reference example) |
| Captions + badge + subscribe button in one command | `$K/tools/post_short.sh` |
| Word captions / subscribe button | `$K/tools/captions2.py` / `$K/tools/cta.py` |
| Encode + loudness + first check | `$K/tools/finish.sh` |
| Final check of the delivered file | `.claude/skills/motion/scripts/qa_final.sh` |

## 1. Characters and sets: static with calm motion
- Characters are flat 2D cards (`R(T, outfit, opts, pos)`); they do not run complex animation. Motion comes from: breathing `bob: breathe(f, seed)`, blinking `blinkAt`, a small head tilt, mouth/expression changes on the stressed words, and a slow walk only when the story needs it.
- Sets are fixed 3D boxes and simple shapes. Only small secondary motion (flag, flame, water, falling coins).
- **The camera never stops**: `finishCam` in `common.js` adds a gentle push every ~0.9 s (27 frames) with a 1-2% zoom. Any shot whose camera and characters stay still for 0.4 s or more fails the check (freeze).
- Each drawing stays inside the 600x1000 card (the rat and emu faces were cut before because they spilled over). Use `hair2` (top cap only) with hats, not `hair`.

## 2. Short shots with direct cuts
- Shot = **1.5-3 s** (one sentence or half a sentence). A 30-40 s Short = **12-18 shots**.
- Direct cut at each sentence/clause boundary from `work/phrases.json`; never cut in the middle of a word.
- A white flash (6 frames) only for a time jump (e.g. "Fifty years later") or a big change of place.
- Do not repeat the shot size twice in a row: close-up ← wide ← two-shot ← insert of the object ← close-up.
- **Seconds 3-10 are the danger zone** (Magellan Part 1 lost 46% of viewers there): a cut or a clear new action every ~1.5 s, push-ins on the key words, no static wide shot longer than 2 s.
- **Frame 0 = the hook picture** (no fade-in): an extreme close-up of the key object or the moment of conflict.
- Light follows the acts: `day` setup, `night` tension/cliffhanger, `golden`/`interior` explanation, `sunset` ending (`LIGHTS` in `common.js`).

## 3. Ground: fixed draw order (no shimmer)
The real cause of the "shaking ground" was **depth overlap (z-fighting)**: two ground planes 1 cm apart, so the renderer swaps them every frame.
- Base ground at `y = -0.04` only.
- Each layer above it (river, road, room floor, field) is drawn with `layer(x0, x1, z0, z1, colour, k)` from `example/musa/world.js`: at `y = 0` with `polygonOffset` increasing with `k`.
- Never place two planes at the same height or at heights a few centimetres apart.
- Flat ground colours (no fine repeating textures). Fixed shadow camera per shot (`shadowAt` from the first key of the shot) — `finishCam` does this.

## 4. Captions, PART badge and subscribe button
Everything is added after `finish` with one command:
```bash
$K/tools/post_short.sh PROJECT NAME CTA_START_SEC "LINE UNDER THE BUTTON" "PART 1/3"
```
- **Captions** (`captions2.py`): 1-2 words, Poppins ExtraBold, **the spoken word turns yellow with a small pop** at its onset. Placed over the character at **70% of the height** (chest level, below the face).
  - If a close-up puts the face in the caption band, write `work/capy.json`: `[{"s": 29.4, "e": 31.8, "y": 0.84}]` to drop the captions at that moment only (do not go below 0.86: the Shorts buttons sit there). `CAPTION_Y` changes the default height.
- **PART X/3 badge**: yellow at the top for the first **2.2 s** (the last argument). For a single, non-series video write the hook text instead of PART.
- **Subscribe button** (`cta.py`): on screen only, over the **last ~2 s of the final story beat** (`CTA_START_SEC` = video end − 2). There is no spoken subscribe sentence (`hook` §5), and the video ends on the last story word so the Short loops straight back into the hook. At 20% of the height, it pops in, the cursor clicks it, it turns to SUBSCRIBED and the bell rings. If an old voice-over still has a spoken "Subscribe…" sentence, cut the video at the end of the shot before it (fade the audio over the last 0.12 s) and drop that phrase from `work/phrases.json` before `post_short.sh`. The line under it:
  - Parts 1..n-1: `to see Part N` / `to see the ending`
  - Last part or a single video: `for more history stories`
- Long 16:9 video: no PART badge; a small button after the first minute (`--scale 0.75 --y 0.15`) + a 5-second end card ("ENJOYED THE STORY?" + button) for YouTube end-screen elements.

## 5. Sound: fixed at -14.5 LUFS
- `finish.sh`: one linear gain to **-14.5 LUFS** (`TARGET_LUFS`) + one peak limiter at -1 dBFS. If the final file lands more than 0.2 off, the same gain is recalculated once. Accepted: **-14.5 ±0.3**, true peak ≤ -1 dBFS.
- Music and effects at -6 dB below the voice (`mix.py`), the music stops at the twist. The voice is never edited (no trim, no speed-up).
- 16:9: `SIZE=1920x1080 ./short.sh finish "..."`.

## 6. Final check before delivery (mandatory)
1. `./short.sh finish "Title"` must print `RESULT PASS` (frames complete, duration = voice, no freeze/black, loudness).
2. After `post_short.sh`, on the delivered file itself:
   ```bash
   .claude/skills/motion/scripts/qa_final.sh out/NAME_FINAL.mp4            # 16:9: add 1920x1080
   ```
   It checks size, black frames, freezes, loudness and peak, and draws `faces_sheet.jpg` (one frame per second, the caption band in red and the button band in yellow).
   It also checks the publishing pack `out/publish.txt` (or `PUBLISH=path`): **FAIL** if the file is missing or has fewer than 3 hashtags, or lacks `#shorts` or `#history` (rule in `content-writing` §6). Never deliver or publish without it.
3. **Look at faces_sheet.jpg yourself**: no face inside the red or yellow band, the badge shows in the first two seconds, and the button in the last two. Any covered face ← `work/capy.json` and re-run `post_short.sh` (no new render).
4. Report the results to the user as they are (loudness, any repair you made), and do not say "PASS" before looking at the sheet.

## 7. Typical order for one episode
```bash
bash $K/tools/setup.sh ~/shorts/<slug>; cd ~/shorts/<slug>
cp <voice> voice.mp3 && printf '%s' "<script>" > script.txt && cp $K/engine/roman_extended.js web/roman.js
./short.sh timing                       # shots = sentence boundaries
# world.js + story.js from example/musa (layer() + finishCam) → ./short.sh stills "..." a → review → fix
./short.sh sound && WORKERS=2 ./short.sh render && ./short.sh wait
./short.sh finish "Title"
$K/tools/post_short.sh . NAME <CTA_START> "to see Part 2" "PART 1/3"
.claude/skills/motion/scripts/qa_final.sh out/NAME_FINAL.mp4
```

## Camera framing — WIDER frame (creator's rule, clay renderer)
The old clay shots were framed too tight (vertical FOV 30–38° ≈ only ~20° horizontal on 9:16). From now on:
- Every story.js starts with `const FOVK = 1.7;` and sets `cam.fov = Math.min(78, fov * FOVK)` — all shots ~70% wider.
- Target vertical FOV after FOVK: wide/establishing 52–62°, medium 48–55°, close-up/ECU never below 42°.
- Show the set around the characters (walls, props, sky, crowd): a character fills at most ~60% of frame height except in a deliberate ECU reveal.
- Check the contact sheet: if any shot looks cramped or cuts heads/feet without reason, pull the camera back.

## BRIGHTNESS (creator's rule, Dec 2026)
The creator found the clay scenes too dark. Defaults now: `renderer.toneMappingExposure = 1.4`; hemisphere fill ≥ 1.2 outdoors / ≥ 1.0 interiors; key 2.2–3.0.
Never darken a scene for drama by dropping the key below ~1.8 — use a coloured rim light or contrast instead. Look pass: `vignette=PI/7`, `eq=brightness=0.03:saturation=1.12:contrast=1.04`.

## Overlays vs end button
The subscribe/follow button sits at ~20% height for the last 2 s. Any on-screen panel shown in the last 2 s (e.g. "CASUALTIES: 1 PIG") must sit at y >= 640 px so the button never covers it.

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
