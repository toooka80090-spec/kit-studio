---
name: content-writing
description: Writes short history content for the channel. A 30-40 second English voice-over script in short, simple sentences with accurate facts (dates and numbers checked against sources, disputed claims flagged), a shot breakdown with the timing of each shot, then the publishing pack — title, description, hashtags, posting time and a pinned comment. Covers single Shorts and multi-part series. Use when the user picks a story idea, asks for a script, a voice-over, a series, a description or a title, or when ideas are suggested.
---

# Content-writing: short history content

> **Standing direction:** before any new story, script, scene list or visual prompt, load the `visual-brief` skill (Tarek History 88 brief) and follow its workflow and output format. Never redesign existing characters.

The order: idea → hook (skill `hook`) → script → fact check → shot breakdown → user records the voice → `motion` → publishing pack.
Reply to the user in Egyptian Arabic; the voice-over itself in English.

## 1. Who we write for (from channel analytics)
- Countries: Philippines (22.7%), Egypt, Nigeria, South Africa, Ghana — English is understood but is **not the first language** for most. Simple words, short sentences.
- Ages 25-44 is the core (70%), with 17% under 25; female 46% (cartoon humour + no heavy violence).
- The winning formula: **a great power whose plan backfires / an animal or a small thing beats the strong / a numerical contradiction**. Stories close to the audience come first (Egypt, Africa, the Philippines, Asia).

## 2. The script (30-40 seconds)
- **Length**: the user's measured pace ≈ **2.6 words/s** with short pauses → 30 s ≈ 78 words · 35 s ≈ 90 · 40 s ≈ 100. Over 100 words = split into a series.
- **Structure**:
  1. Hook (≤ 2.5 s) from the `hook` skill.
  2. Stakes, not exposition (seconds 3-10): who/where/when folded into one conflict sentence. No run of dates and counts here (`hook` §6; this window lost 46% of viewers in Magellan Part 1).
  3. Escalation: 2-4 beats (rule of three, "But", "So", "Then").
  4. Turn: "You see," or "But" + the mechanism in one picture.
  5. Ending: the twist (≤ 12 words, a callback to the hook) or, in a series, the question that sends the viewer to the next part. **No spoken "Subscribe…" line** (`hook` §5): the last word is a story beat that loops into the hook, and the subscribe button is on screen only.
- **Style**: sentences of **5-12 words**, one idea per sentence; everyday words; numbers written as words ("thirteen twenty-four"); contractions (it's, didn't); no stage directions in the text; every sentence can be filmed.
- **Series**: each part 30-40 s with its own hook, a short recap of no more than one line if needed, and parts 1..n-1 end with a question (no spoken subscribe line).

## 3. Fact check (mandatory before giving the script)
1. Search the web for the chosen story (1-2 standard searches; extended if the details are thin).
2. Fill in a claims table:
   | Claim | Status | Source |
   |---|---|---|
   | The date (year/month) | Verified / disputed / legend / not verified | link |
   - **Check every date and every number** against two sources if possible. If the numbers differ (caravan size, number of soldiers) write it without a number ("Chroniclers describe thousands…").
3. Phrasing rules:
   - Disputed or from a single source → "Chroniclers say…" / "According to …".
   - Legend → "Legend says…".
   - Not verified and the story does not need it → delete it (as with the "$2 bonus" for the microwave inventor).
4. Tell the user plainly which points were not verified, and list the sources as links under the script (not inside the voice-over text).
5. No living people by name, no ridicule, no gore; politics is presented as a neutral historical event.

## 4. Shot breakdown (with the time of each shot)
Estimated time = number of words ÷ 2.6 (corrected later by `timing.py` after the voice arrives). Shot = 1.5-3 s.
```
| # | Time (s) | Words | Picture (place / who / what they do) | Light | Effect/sound |
|---|---|---|---|---|---|
| 1 | 0.0-2.4 | "In 1324, a king walked…" | ECU gold chest on a camel → pull back to the caravan | day | coin ting |
| 2 | 2.4-4.8 | … | … | … | … |
```
- Frame 0 = the hook picture. A white flash only for a time jump. The last shot links back to the first if the video loops.
- The explanation lives inside the scene (a scale, a map, a ledger), not a floating card.

## 5. Recording notes (to the user)
ElevenLabs: speed **1.15**, stability **45%**; pauses ≤ 0.3 s between sentences (I cannot trim the voice later), one longer pause before the twist; WAV/MP3 with no music; the same narrator every time. For a series: record all parts in one session.

## 6. Publishing pack (after delivery)
- **Title**: ≤ 60 characters, from the hook, one emoji at most. In a series **"(Part N/3)" is mandatory** in the published title. Example: "He Gave Away So Much Gold, He Broke Egypt (Part 2/3) 💰".
  - Why: the Mansa Musa parts with "(Part N/3)" got 1,300+ views each in 2 days; Magellan Part 1 went out without it and got 300 (with good retention).
- **Description**: 2-3 sentences summing up the story with the true numbers + a series line ("Part 3 is next. Subscribe to see it!") + the hashtags.
- **Hashtags — strict rule, never publish without them**: at least **3 hashtags** in the title or the description, and they must include **`#shorts`** and **`#history`**, plus the topic (`#mansamusa`) or the place (`#egypt` / `#africa`). Example: `#shorts #history #mansamusa`.
  - Why: a Mansa Musa episode went out on another channel with no hashtags and got almost no views; once the hashtags were added back it performed like the earlier videos.
  - **Only hashtags that match this story.** No generic or unrelated tags (Magellan Part 1 went out with `#romanempire` and `#story`: it was shown to the wrong audience, who swiped away, and reach fell to a quarter of the channel's usual).
  - Copy the title and hashtags from `out/publish.txt` exactly; do not retype them in YouTube Studio.
  - Save the pack (title + description with the hashtags + pinned comment) in **`out/publish.txt`** next to the video. The final check (`motion` → `qa_final.sh`) **fails** if this file is missing or its hashtags break the rule, and the video is not delivered or published until it passes.
- **Posting time**: **2:00 PM Cairo time** (peak in the Philippines 7-10 PM + afternoon in Africa); series parts **3 days apart**.
- **Pinned comment**: an engagement question tied to the story ("Would you have farmed the rats? 👀") or, in a series, "Part 2 is out 👉" + link once it is published.
- **Series**: a playlist with the series name + Related video from each part to the next and from the last part to the first.
- Optional: title/description translations from YouTube Studio → Languages (Arabic/Tagalog) — flag any translation nobody has reviewed.

## 7. Output format to the user
1. The chosen hook (from `hook`) in one line.
2. The voice-over in a code block + word count + estimated duration.
3. The fact table + sources.
4. The shot breakdown table.
5. Recording notes.
6. (After the video is ready) the publishing pack for each part.

## RETENTION LESSON (channel analytics, Dec 2026)
20k-view sample: most viewers left after the first QUARTER of the video and only ~40% finished. The 60-80 s scripts spent seconds 6-20 on context (dates, sizes, quantities).
- Target length 35-45 s (~95-115 English words). Longer only when every beat escalates.
- Context = ONE short line max, right after the hook. No paragraph of dates and numbers.
- Re-hook at ~25% and ~50% ("Then it got worse." / a new number, an answer that raises the stakes).
- A new visual gag or a new fact every 3-4 s; comedy beats land on short lines with a pause before the punchline.
- The last line pays off the hook AND loops into it (e.g. "Total casualties: one pig." -> "Two empires almost went to war… over one pig.").

## LANGUAGE DEFAULT (creator decision, Dec 2026) — overrides "English by default" anywhere in these skills
- ALL new videos are ARABIC, Egyptian colloquial (عامية مصرية), recorded by the creator in his OWN voice. No English version unless he asks.
- Deliver the script with tashkeel on key words, short lines, and marked pauses (…) where SFX/punchlines land. Tell him: leave ~0.5 s between sentences.
- His recordings arrive as WAV/MP3/MP4 with digital-silence gaps and fast delivery: extract mono 48 kHz, light clean-up (highpass 75 Hz, +2 dB @3.5 kHz, gentle 2:1 compression, loudnorm -18 LUFS), then time phrases from the gaps; where sentences run together, split by energy dips / proportional to text length and say so.
- Captions: captions_ar.py (Lalezar, RTL, tashkeel stripped). On-screen hook text and counters in Arabic.
- Always two outputs: YouTube (post_short_ar.sh, «اشترك») and TikTok (post_short_tt.sh, «تابِع»). Arabic title/description/pinned comment; hashtags: #shorts #history plus Arabic tags.
- Hooks: write 6 Arabic hooks across archetypes (viral-hooks skill); keep them 5-9 words, spoken in ≤ 2.5 s.
