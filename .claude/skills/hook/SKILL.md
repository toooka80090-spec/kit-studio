---
name: hook
description: Writes the hook for the first 2-3 seconds of a history Short (or of each part of a series) and the closing line of each episode. One short English line drawn from the story itself — a question, a shocking number or a paradox, with no introduction — three alternatives for every story/part, picking the strongest with the reason, a frame-0 picture and on-screen text, and an episode ending with a question that sends the viewer to the next part. Use before writing any script, and when the user asks for a hook, a series opening or a better hook.
---

# Hook: the first 2-3 seconds

> **Standing direction:** before any new story, script, scene list or visual prompt, load the `visual-brief` skill (Tarek History 88 brief) and follow its workflow and output format. Never redesign existing characters.

The viewer decides in the first 2 seconds. The hook is a single line, spoken from frame 0, together with a picture that shows it.
The channel's evidence: "Australia declared war on birds. And lost." (a paradox + a loss) = **1,200 views**; "Your microwave exists because a man ruined his snack." (a light fact with no conflict) = **500**. Conflict and contradiction beat a nice fact.

## 1. Hook rules
- **English, one line, 5-10 words** (said in ≤ 2.5 s at the voice's pace, ~2.6 words/s).
- **From the story itself**: its real event, number or contradiction. No generic sentence that fits any story.
- **No introduction at all**: forbidden "In this video", "Let me tell you", "Did you know that…" as a crutch, "Wait for the end", "Hey guys", greetings and the channel name.
- Concrete words that can be filmed: a king, gold, rats, a war, a map. No abstract words.
- True: the number or claim in the hook passes the same fact check (`content-writing`). Legends are phrased "Legend says…" or kept out of the hook.

## 2. The three types (write one of each for every story or part)
| Type | Pattern | Channel example |
|---|---|---|
| **Question** | A short question whose answer is surprising (not "Have you ever wondered…") | "How did a king break Egypt with gift money?" |
| **Shocking number** | A real number + its result | "One cent per rat tail. Hanoi got more rats." |
| **Paradox** | A cause and the opposite result, or a loss for the stronger side | "Hanoi paid people to kill rats… and got more rats." |

## 3. Choosing the strongest (score out of 10 for each criterion)
1. **Contradiction/conflict** (a strong side loses, a plan backfires, a strange number).
2. **Clarity in 2 seconds** for a non-native English speaker (the audience: Philippines, Egypt, Nigeria, South Africa, Ghana): simple words, no idioms.
3. **Can be filmed in frame 0**: one clear picture shows it.
4. **Truth** with no exaggeration.
5. **Fits the series**: each part has its own hook that works even if the viewer never saw the earlier part.

Pick the highest total; on a tie, prefer the paradox, then the number, then the question. State the reason in one line (which criterion decided it).

## 4. The frame-0 picture and on-screen text
- **Frame 0**: an extreme close-up of the hook's object (a gold chest, a coin, a rat tail) or the moment of conflict, moving from frame 0.
- **On-screen text** (top, first 2.2 s via `post_short.sh`): `PART X/3` in series; for a single video, 2-4 words of the hook ("PAID TO KILL RATS…").

## 5. The episode ending (no spoken subscribe line)
Channel evidence (Magellan Part 1, YouTube analytics): viewers held at ~40% until the narrator said "Subscribe, so you don't miss part two", then fell to 14% in the last 5 s. A spoken CTA tells the viewer the video is over, and kills the loop.
- **Never write a spoken "Subscribe…" sentence.** The subscribe ask is on screen only (the button in the last ~2 s, see `motion`).
- **The last spoken line is a story beat** that leads straight back into the hook when the Short loops (Part 2: "And Lapulapu was ready." → loops to "Magellan had cannons.").
- **Series parts 1..n-1**: end on a **question or an unfinished event** from the next part, ≤ 12 words; never reveal the answer.
  - "But the strangest part? That happened on his way home."
  - "So what happens when a tiny island says no to an empire?"
- **Last part / single video**: the twist in ≤ 12 words that calls back to the first hook ("Magellan never sailed around the world. But Lapulapu? Today, he's a national hero.").

## 6. Right after the hook (seconds 3-10)
The same analytics showed the biggest drop at 0:04-0:10 (102% → 56%), where the script switched from the paradox to exposition (year, five ships, 270 men).
- The sentence after the hook carries **conflict or stakes**, not a list of facts.
- Dates and numbers go **inside** a conflict sentence, one per sentence at most ("In 1519, Spain gave him five ships to beat Portugal to the spices.").
- Something new must happen on screen every ~1.5 s in this window (cut, push-in, action).

## 7. Output format (every time)
```
### Part N/M — <topic>
1. Question: "…"           score: x/50
2. Number:   "…"           score: x/50
3. Paradox:  "…"           score: x/50
✅ Chosen: <number> — reason: <one line>
Frame 0: <description of the opening picture>
On-screen text: <PART N/M or 2-4 words>
Episode ending: "<question/half event or callback twist>" (no spoken subscribe line; it loops into the hook)
```
Then pass the chosen hook and ending to `content-writing` to build the full script.
