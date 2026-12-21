---
name: toon-color
description: Colour standard for the channel's code-rendered toon videos. Stops the washed-out / hazy / faded look - tone mapping, bloom, lights, set colours, bt709 encoding and a pass/fail colour check. Load before building any scene, palette or storyboard, and whenever colours look pale, faded or باهتة.
---
# Toon colour

## Why the old videos looked faded (measured on BTS2, Dec 2026)
50-86% of the frame was light grey-white. Three causes, all in the render:
1. ACES tone mapping at exposure 1.25 pushes bright colours towards white.
2. Bloom threshold 0.86 with white walls: the whole wall glows and lays a haze over the characters.
3. White / near-white walls, floor and background.
Saturation added afterwards cannot recover it. Fix the render.

## Rules
- Run `clay-short/kit/tools/color_fix.py web/story.js` after every assembly (Khronos Neutral, exposure 1.0, bloom 0.05 / 1.0, white lights). Day levels: hemi 1.3, key 2.6. The shots file sets these per frame, so set them there too.
- No white or near-white on walls, floor, sky or background. White is only for small things: eyes, paper, a shirt, a screen.
- Bright Studio, corrected: sky `#58b4ff > #8fd0ff > #c4e6ff`, wall `#9fd4ff`, floor `#ffc95c`, stage `#3d6fe0`, accents `#f8d040` `#ff7aa0` `#7fe0b0`.
- Each shot: one dominant set colour, one contrasting floor, and the hero in a colour that appears nowhere else in the shot.
- Character colours never change. If one blends in, change the wall.
- Close-ups need a coloured wall too; an empty pale background was the worst case (85% washed).
- Encode as bt709 and tag it: `-vf "...,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv` on EVERY encode in the chain. The old files were untagged.

## Gate
- Storyboard: `color_qa.py stills/*.png` before the full render.
- Final: `color_qa.py out/FINAL.mp4`. It must pass (washed <= 25%, chroma >= 0.25 on day shots, <= 15% failing frames).
- Then look at a contact sheet: skin must stay natural, not orange.

## Re-colouring a finished episode (done on BTS2)
Example: `clay-short/kit/examples/bts2_strike/recolor.py`. It patches the assembled story.js, so motion, voice, captions and timing stay the same; only the frames are rendered again.
- Set `castShadow = false` on overhead rigs and on transparent light beams. They were throwing grey shadows on faces and walls.
- When remapping set colours, skip PlaneGeometry with a texture (posters), or white posters turn into flat colour.
- Night shots: saturated purple walls with hemi 0.95 / key 0.8 / night grade 0.6. Pale walls at night turn grey.
- `render.mjs` ignores the theme parameter; use `render_q.mjs`.
