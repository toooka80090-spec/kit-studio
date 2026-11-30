---
name: content-writing
description: Writes short history content for the channel. A 30-40 second English voice-over script in short, simple sentences with accurate facts (dates and numbers checked against sources, disputed claims flagged), a shot breakdown with the timing of each shot, then the publishing pack — title, description, hashtags, posting time and a pinned comment. Covers single Shorts and multi-part series. Use when the user picks a story idea, asks for a script, a voice-over, a series, a description or a title, or when ideas are suggested.
---

# Content-writing: short history content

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
  2. Context: who/where/when in one or two sentences.
  3. Escalation: 2-4 beats (rule of three, "But", "So", "Then").
  4. Turn: "You see," or "But" + the mechanism in one picture.
  5. Ending: the twist (≤ 12 words, a callback to the hook) or, in a series, the question that sends the viewer to the next part + the subscribe line.
- **Style**: sentences of **5-12 words**, one idea per sentence; everyday words; numbers written as words ("thirteen twenty-four"); contractions (it's, didn't); no stage directions in the text; every sentence can be filmed.
- **Series**: each part 30-40 s with its own hook, a short recap of no more than one line if needed, and parts 1..n-1 end with a question + "Subscribe…".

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
- **Title**: ≤ 60 characters, from the hook, one emoji at most, + "(Part N/3)" in a series. Example: "He Gave Away So Much Gold, He Broke Egypt (Part 2/3) 💰".
- **Description**: 2-3 sentences summing up the story with the true numbers + a series line ("Part 3 is next. Subscribe to see it!") + the hashtags.
- **Hashtags — strict rule, never publish without them**: at least **3 hashtags** in the title or the description, and they must include **`#shorts`** and **`#history`**, plus the topic (`#mansamusa`) or the place (`#egypt` / `#africa`). Example: `#shorts #history #mansamusa`.
  - Why: a Mansa Musa episode went out on another channel with no hashtags and got almost no views; once the hashtags were added back it performed like the earlier videos.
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
