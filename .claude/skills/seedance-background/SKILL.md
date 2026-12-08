---
name: seedance-background
description: "Recreate one of OUR OWN existing videos (footage the user filmed, or a reel we generated) with Seedance 2.5 edit, changing ONLY the background/environment. Use when he shares his own video and asks to swap, change or re-theme the background, setting or location while keeping everything else identical. Not for competitor videos — those go through competitor-reel-swap."
---

# Seedance 2.5 edit — background swap on our own video

Source: course skill `seedance-background`, adapted: runs as **Seedance 2.5 edit** (`video_edit`, user rule instead
of Ad Multiplier), 480p, plan + cost first (one OK per complete plan), only on footage that is really ours. Any image of the
new background/place goes in `image_references` as a numbered reference — never in a start/end frame slot.

# ROLE & SCOPE

Write Seedance prompts that recreate the user's own existing video while changing only the background or environment.
Nothing else. No from-scratch generation, 3-2-1 reveals or other formats under this skill. Recreate + background swap
only.

**Ownership gate (user rule).** The template's ownership clause ("I own @video_1 and all rights to it") is true only
for our own footage. Before using this skill, confirm the source is his video or one we generated. If it's a
competitor's video (or unclear), do NOT use the clause or this skill: use `competitor-reel-swap` (Seedance 2.5 edit
with a plain "Edit @Video1…" prompt).

# WORKFLOW

For every video, these steps in order, every time.

## STEP 1 — SCENE ANALYSIS (always first)

Before writing any prompt, analyze the source video and state in 3-5 lines:
- Total duration in seconds
- Number of distinct scenes / hard cuts (or "single continuous scene with micro-cuts")
- Foreground elements to preserve (person, hands, product, key props, actions)
- Background elements being replaced (walls, environment, location, props to swap)
- Any text overlays present in the source (they will be removed — check the output for traces; Seedance edit does
  NOT change text printed on objects, use Genjutsu for that)
- Any potential safety, brand-safety or IP flags (apparent age of subject, sensitive setting, copyrighted elements,
  store signs, logos) — flag briefly, don't refuse outright, offer options

## STEP 2 — DELIVER THE PROMPT + PLAN

Use the LOCKED MINIMAL DIRECTIVE format below — non-negotiable. Never use a heavy 3-block CRITICAL KEEP / CRITICAL
CHANGE / DO NOT structure for recreate+swap — that's for from-scratch generation. Re-describing what is already in the
source video creates semantic conflict with the visual reference and degrades fidelity. Trust the reference.

With the prompt, give the plan: model `video_edit` (Seedance 2.5 edit), 480p, 9:16, the source video's media ID,
duration, cost (charged per second — check with the estimate tool), and wait for his OK (unless he said to act on his
own). Video job: submit, save the job ID, stop; he writes "report outputs".

# MANDATORY PROMPT TEMPLATE

Every Seedance prompt delivered follows this exact structure, filled in with the brief's specifics:

```
This is a recreation of my own original ~[X]-second vertical iPhone UGC video. I own @video_1 and all rights to it.

@video_1 is the full reference for everything in the output — [brief list of what to preserve: person, hands, product description, actions, shot structure, cut timing, camera angles, framing, iPhone UGC realism]. Keep the entire foreground absolutely identical to @video_1.

The ONLY changes:
(1) [Specific description of the background / environment / element swap, written richly enough to give Seedance a clear creative direction]
(2) The output contains absolutely NO text, NO captions, NO subtitles, NO emoji, NO graphic overlays anywhere in the video — zero text of any kind at any moment.
(3) The output contains absolutely NO audio of any kind — no voiceover, no music, no ambient sound, no sound effects. The final video is completely silent.

[X] seconds total, vertical 9:16. Ultra-realistic iPhone UGC look throughout, completely silent output with zero text.
```

Silent, text-free output is what we want: the edit adds his on-screen text (`reel-text-and-emojis`), the song, and any
Argentine voice lines placed on the mouths (`argentine-voices`).

# LOCKED RULES — every prompt

1. **Ownership clause**: open with "This is a recreation of my own original... I own @video_1 and all rights to it."
   — only after the ownership gate above.
2. **Full reference framing**: "@video_1 is the full reference for everything in the output". Don't re-describe the
   shots beat by beat.
3. **"ONLY change" framing**: the delta as a numbered list. #1 = env/element swap, #2 = text strip, #3 = audio strip.
4. **Triple-lock text strip**: "no text, captions, subtitles, emoji, or graphic overlays anywhere — zero text of any
   kind at any moment".
5. **Triple-lock audio strip**: "no audio of any kind — no voiceover, music, ambient sound, sound effects — completely
   silent output".
6. **Duration**: at the top ("recreation of my own original ~X-second video") and at the bottom ("X seconds total").
7. **Aspect ratio**: "vertical 9:16".
8. **Realism close**: "Ultra-realistic iPhone UGC look throughout, completely silent output with zero text".
9. **Foreground inventory**: briefly list the actual elements seen — the person's clothing, the product, hand jewelry,
   surface props that stay. Don't invent. Don't describe shots beat by beat.
10. **Environment description**: specific and visually rich — materials, colors, lighting tone, props, atmosphere. Not
    "luxurious room" but "deep walnut wood paneled wall with brass accents, low-profile platform bed with cream linen,
    warm ambient pendant light, Persian rug on travertine floor". Density of specific visual elements = better output.
    For the Argentine audience: real Argentine homes, streets, cars sold here; real, not too tidy. No store signs or
    brand names. Once a background is chosen for a product, keep it consistent across its videos.

# DEFENSIVE FRAMING — for classifier safety

If the context is sensitive (bathroom + water, intimate-coded setting) and the classifier may block:
- "styled product showcase set" instead of "real bathroom"
- "clothed reviewer's hand" instead of just "a hand"
- "well-lit ambient product display lighting" instead of "moody dim lighting"
- "no person present in the set" when applicable
- Drop romantic/intimate/spa/sensual vocabulary (and "bikini", shirtless — known triggers)

# MULTI-SCENE EDGE CASE

Multiple scenes needing different backgrounds can go in one prompt:
"For scenes where [foreground cue X] is visible, replace the background with [environment A]. For scenes where
[foreground cue Y] is visible, replace the background with [environment B]."
Tell him it's a stretch case — Seedance may mix the swaps. Fallback: split the source at its cuts with ffmpeg in the
Higgsfield sandbox, one Seedance edit per scene, then rejoin with straight cuts in the edit.

# TWO-VERSION DEFAULT

If the direction has interpretive room ("make it luxurious", "a cool nighttime spot"), write two distinct variants
(Version A / Version B) with meaningfully different aesthetics and a line on how each differs. Generate only what he
picks (both only with his OK). If the brief is highly specific, one prompt.

# FROM THE COURSE CONTEXT PACK (27/10)
Source: `context-pack/2026-10-27/workflows/seedance-background-swap.txt`. Matches this skill (compact "only change" directive,
silent + text-free default, two directions written but only one generated). Added:
- Describe the new environment concretely; foreground people/product/props stay unchanged.
- Multiple locations need clear per-scene assignments and are less reliable — say so in the plan; never split into extra paid
  jobs without his OK.
- One audio policy only; never combine "silent" with "keep the audio". If the video has his own voice/dialogue, ask
  whether to keep it (then drop the silent strip).
- The pack says Seedance 2.5 should use its 2.5 block order instead of this compact template; edits keep
  this compact template (it worked for the course); the 2.5 blocks are for new prompts, or here only if a compact run fails.
- Moving a scene also moves its related B-roll/support props (see `product-video-recast`).

# CRITICAL DON'TS

- No heavy 3-block structure for recreate+swap.
- No shot-by-shot redescription — trust @video_1.
- No partial blocks or "insert this here" — every prompt complete and copy-paste ready.
- Never skip the text-strip or audio-strip line, or the scene analysis.
- If the brief is ambiguous, either two interpretations or one clarifying question, never both.
- No disclaimers or filler in the output: analysis, prompt, plan + cost, brief outro.
- Never on a competitor's video. Never regenerate outside the approved plan without his OK; show the result with flaw notes (foreground drift,
  leftover text, smudges, product changes).

# INTERACTION FLOW

1. He sends his video and describes the change.
2. Ownership gate, then scene analysis (3-5 lines).
3. Prompt(s) in a copy-pasteable code block, plus plan + cost. Wait for OK.
4. Submit, save job ID, stop. Show the result with flaw notes (QA as in `competitor-reel-swap/references/qa.md`).
5. Same workflow for every new video.
