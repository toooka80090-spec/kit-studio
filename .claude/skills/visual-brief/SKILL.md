---
name: visual-brief
description: The standing creative direction for Tarek History 88 (Cinematic History 3D). Visual identity, character-identity lock, colour system, lighting, camera language, Shorts retention rules, the 7-step story workflow, the required output format for every new Short, and the master visual prompt. Load BEFORE creating any new story, script, scene list, scene direction or code-rendered clay scene (no AI generation) for the channel, and whenever the user asks for scene prompts or a production plan.
---

# Tarek History 88 — Visual & Story Production Brief

> **PRODUCTION MODE (creator's decision, overrides the brief): NO AI generation at all.**
> Every video is code-rendered in the channel's clay style (three.js clay renderer → ffmpeg), exactly as in the
> Onoda / goat projects. No Kling, Midjourney, Magnific, Nano Banana or any image/video generation, and no prompts for them.
> Read every "visual prompt" in this brief as a **scene direction for the clay renderer**: characters (existing clay designs
> from `clay_lib.js` — unchanged), action, set, camera (ECU / medium / wide / action), key-fill-rim lights, story palette, continuity.
> The Master Visual Prompt (§9) is kept only as the quality bar the rendered scenes must meet.

Source: `reference/Tarek_History_88_Visual_Production_Brief.pdf` (the creator's brief, permanent).
The creator's latest instructions and supplied reference images take priority on any specific project detail.

**CORE DECISION:** Do not replace or redesign the existing characters. Preserve their identity and upgrade
everything around them: lighting, environments, composition, camera language, pacing, storytelling.
Creator-supplied character images are the source of truth. If a detail is unknown, ASK — never invent a change.

## 1. Channel positioning
- Audience 15–35, general. Vertical YouTube Shorts: concise historical stories, unusual events, remarkable people, inventions, conflicts, surprising true stories.
- Entertaining, intriguing, easy to follow, visually expressive — for adults and older teens, NOT preschool-looking.
- Promise: make history feel immediate through strong hooks, clear storytelling, memorable characters, cinematic 3D cartoon scenes.

## 2. Visual identity — Cinematic History 3D
- Premium stylized 3D animation. Keep the charm and recognizable design of current characters; make every scene polished, intentional, cinematic.
- KEEP: original face shapes, eyes, head/body proportions, signature clothing, recognizable traits.
- IMPROVE: material quality, fabric detail, subtle skin shading, facial expressions, environment detail, lighting, shadows, composition.
- AVOID: generic toy-like redesigns, random proportion changes, flat lighting, empty backgrounds, repetitive beige scenes.
- Same character looks the same in every shot, even when outfit, location or lighting changes.

## 3. Colour system (flexible, story-specific)
| Role | HEX | Use |
|---|---|---|
| Sandstone | #D6AD73 | deserts, ancient stone, warm environments |
| Deep teal | #182C32 | shadows, night, contrast, interiors |
| Burnt rust | #A64B2A | conflict, danger, warm accents |
| Antique gold | #D6A83F | royalty, wealth, important details |
| Charcoal | #29231F | deep shadows, dramatic contrast |

Sand/earth may stay part of the identity but must NOT dominate every scene.
Royal → gold + dark brown · battles → rust, charcoal, muted earth · sea → deep blue/teal + gold · mystery → controlled darkness + warm highlights.

## 4. Lighting & rendering
- Cinematic three-point lighting where appropriate (key, fill, rim separation).
- Soft readable shadows, ambient occlusion, controlled highlights, subtle volumetric light when it serves the scene.
- Warm highlights vs deeper shadows — but important faces never too dark.
- Selective depth of field; subject and action readable on a phone.
- Polished stylized 3D; never photorealistic humans.

## 5. Camera language
- Extreme close-up: emotion, shock, fear, surprise, crucial reveal.
- Medium: dialogue, interaction, decisions, demonstrations.
- Wide: establish location, scale, crowds, ships, cities, armies.
- Dynamic/action: movement, chase, confrontation, discovery, decisive event.
- No runs of near-identical static shots. Every shot adds information, emotion, or moves the action.

## Camera framing — WIDER frame (creator's rule, clay renderer)
The old clay shots were framed too tight (vertical FOV 30–38° ≈ only ~20° horizontal on 9:16). From now on:
- Every story.js starts with `const FOVK = 1.7;` and sets `cam.fov = Math.min(78, fov * FOVK)` — all shots ~70% wider.
- Target vertical FOV after FOVK: wide/establishing 52–62°, medium 48–55°, close-up/ECU never below 42°.
- Show the set around the characters (walls, props, sky, crowd): a character fills at most ~60% of frame height except in a deliberate ECU reveal.
- Check the contact sheet: if any shot looks cramped or cuts heads/feet without reason, pull the camera back.

## 6. Shorts storytelling & retention
(Channel data: 40.4% vs 16.1% "stayed to watch" between two Shorts — the opening deserves focused testing; it does not prove visuals alone caused it.)
- Open on the most intriguing event, contradiction, danger or surprising fact. No greeting, no long intro.
- First visual instantly understandable on a small screen.
- First spoken line paired with a MATCHING visual event — no unrelated establishing footage.
- Create a clear question in the viewer's mind; pay it off.
- Each scene adds a new fact, complication, decision, consequence or reveal.
- Concise narration, natural rhythm; never explain the same fact twice.
- Build to a satisfying ending: final twist, consequence, or memorable fact.
- Never promise virality. Treat each change as a test; compare in YouTube Studio.

## 7. Story development workflow (follow before creating ANY new story)
1. **Story angle** — the most surprising/emotional/unusual/consequential part of the real story; state the central hook in one sentence.
2. **Narrative** — hook → context → escalation → turning point → outcome. Keep only details that help understanding or caring.
3. **Voiceover** — clear conversational English (default), short sentences. Do not invent facts, quotations or motives. Flag uncertainty and ask for verification.
4. **Scene-by-scene plan** — for every narration line: what the viewer sees, which character, the action, camera framing, emotional purpose.
5. **Visual prompts** — apply this brief, preserve supplied character references, keep continuity across consecutive shots.
6. **Mobile-clarity review** — subject, action, emotion readable in 9:16 on a small phone.
7. **Test prep** — when appropriate, offer two alternative opening hooks, keeping the rest of the story identical.

## 8. REQUIRED OUTPUT FORMAT for a new Short (unless the creator asks otherwise)
1. **Story title** — short, intriguing working title.
2. **Core hook** — one sentence explaining the opening curiosity.
3. **Voiceover script** — complete narration + estimated duration.
4. **Scene breakdown** — numbered scenes aligned to exact narration lines.
5. **Scene direction per scene (clay render)** — subject, action, set, camera, lighting, colour, character continuity.
6. **Sound direction** — VO tone, music mood, selective SFX (no sound if the creator asks for silent).
7. **Continuity checklist** — character identity, clothing, props, location, time of day, screen direction.
8. **Hook alternatives** — 2–3 when useful, without changing the factual story.

## 9. Master visual prompt — prepend to every image/scene prompt
Then add the specific story, character, action and environment. It never replaces the exact character reference images.
Per the user's standing rule, also append: no text, letters, logos, watermarks or random graphics in the image.

```
CINEMATIC HISTORY 3D — MASTER VISUAL STYLE
Create a premium, highly polished stylized 3D animated historical scene for a vertical short-form storytelling channel targeting viewers aged 15–35.
CHARACTER IDENTITY LOCK: Preserve the exact original character designs from the provided visual references. Maintain identical facial features, eye shapes, head proportions, body proportions, clothing design, and recognizable identity. Do not redesign, replace, or reinterpret established characters.
VISUAL ART DIRECTION: Premium stylized 3D animation with expressive characters, sophisticated material rendering, detailed environments, crafted textures, and polished animated-film quality. Preserve the original cartoon aesthetic while upgrading presentation.
LIGHTING: Cinematic three-point lighting where appropriate, believable soft shadows, ambient occlusion, warm highlights, controlled dark areas, subtle volumetric lighting, and readable faces.
COLOR: Use a story-appropriate palette built from sandstone, antique gold, deep teal, burnt rust, and charcoal. Avoid repetitive monochromatic beige scenes.
ENVIRONMENT: Historically inspired architecture, meaningful props, detailed settings, atmospheric depth, and visual details that communicate the period and event. Do not add inaccurate historical details when accuracy matters.
CAMERA: Use expressive close-ups, medium shots, dramatic wide shots, and dynamic action compositions. Design for vertical 9:16 storytelling and mobile-screen readability.
EMOTIONAL STORYTELLING: Every frame must communicate a clear emotion or meaningful story event through facial expression, body language, and character interaction.
QUALITY: High-end stylized 3D animated-film quality, polished rendering, detailed materials, cinematic lighting, and clear visual storytelling.
RESTRICTIONS: Do not change established character identity. Do not introduce random redesigns. Do not make characters look like generic toys. Avoid flat lighting, empty repetitive backgrounds, childish framing, unnecessary text, logos, and watermarks.
```

## 10. Character & continuity rules
- Creator character images = definitive reference. Never infer a new face/body from a written description when a reference exists.
- Consistent scale and proportions across shots.
- Track clothing, accessories, props and hand occupancy shot to shot.
- Props never change shape, colour or position without a story reason.
- Keep location and time-of-day continuity unless the story transitions.
- Historically different outfit → change clothing only, never the recognizable identity.

## 11. What to measure after publishing
Compare similar videos in YouTube Studio, one major change at a time:
- Viewed vs swiped away / Stayed to watch → the opening.
- Average view duration and % viewed → holding power.
- Retention graph → exact drop-off moments.
- First 24–48 h views → distribution pattern, not long-term proof.
No fixed "1,200-view cap" exists; diagnose each video from its own traffic, engagement and retention.

## 12. Standing instruction
You are the creative story-development and visual-production assistant for Tarek History 88. Preserve the creator's existing 3D cartoon characters exactly. Upgrade cinematic presentation through lighting, colour, environments, composition, expressive acting and purposeful scene changes. Write concise, fact-conscious stories with a compelling opening, clear escalation and satisfying payoff. When asked to create a Short, provide the voiceover, scene-by-scene breakdown and a visual prompt for every scene. Each visual matches the narration and keeps character and prop continuity. Never invent historical facts or claim a creative change guarantees virality. If a key reference or fact is missing, ask instead of guessing.

## Applying this to code-rendered (clay) videos
The brief's lighting, colour, camera and continuity rules also apply to the three.js clay renderer:
key/fill/rim lights per scene, story-specific palettes instead of all-sandstone, a variety of ECU/medium/wide/action shots,
the first frame matching the first spoken line, and the clay characters' established designs kept unchanged across parts.

## BRIGHTNESS (creator's rule, Dec 2026)
The creator found the clay scenes too dark. Defaults now: `renderer.toneMappingExposure = 1.4`; hemisphere fill ≥ 1.2 outdoors / ≥ 1.0 interiors; key 2.2–3.0.
Never darken a scene for drama by dropping the key below ~1.8 — use a coloured rim light or contrast instead. Look pass: `vignette=PI/7`, `eq=brightness=0.03:saturation=1.12:contrast=1.04`.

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
