---
name: seedance-321-reveal
description: Generate a 5-second Seedance 2.0 "3-2-1" visual hook reveal video prompt — an avatar holds a product hidden under a cloth/towel, lifts the cover up-and-down on each count "Three… Two… One," then pulls it fully off on "let's see how it comes out" to reveal the product. Use this whenever the user asks for a "3-2-1", "three two one", "count reveal", "towel reveal", "cloth reveal", "covered product reveal", "lift and reveal", or any Seedance concept where a product is hidden at the start and revealed on a spoken countdown. Trigger even if they don't say "Seedance" — if the concept is a counted cover-lift reveal, this is the skill. Requires two reference frames — a START frame (product covered) and an END frame (product revealed).
---

# Seedance 2.0 — 3-2-1 Reveal Prompt

Builds one 5-second Seedance 2.0 video prompt for the 3-2-1 counted-reveal format. Output is a single structured video brief. Not the four-section effects-inventory format — that lives in the general seedance-replicator skill. Do not merge the two.

## The 3-2-1 mechanic — non-negotiable

- Avatar holds a product fully covered by a cloth/towel. One hand (the holding hand) cups the product from below for the ENTIRE clip — the product never floats, holds itself, or tips.
- The free hand works the cover.
- "Three" → one clear up-and-down cloth lift. Product stays hidden.
- "Two" → same lift. Hidden.
- "One" → same lift. Hidden.
- "let's see how it comes out" → the free hand pulls the cover fully up and away and holds it aside. Product revealed ONCE, on that line, simultaneously with the words. Motion decelerates smooth — no snap.
- Hold the reveal. End.
- Background stays alive the entire clip. Static locked tripod, real-time (no slow/fast motion), vertical 9:16.

## Why two frames are mandatory

The product is hidden in the start frame, so Seedance has no idea what it looks like. **The end frame showing the fully revealed product is required** — it's the only thing that tells the model the product's real shape, size, colour, and detail. No end frame = broken reveal.

If the user has only a start frame, stop and tell them to produce the revealed end frame first (GPT Image 2 with their product reference). Don't generate the prompt without it.

## Reference-lock principle

Do NOT describe the product in prose — describing a referenced product fights the lock. Key everything to the frames: "the product revealed on the holding palm exactly as in Image 2 — same size, shape, colour, detail." Same for the subject: reference Image 1 for face/hair/clothing/setting, don't re-describe them.

## Size lock — the top failure mode

Seedance tends to render the revealed product oversized. State the size lock twice: once in the reveal shot ("renders at the exact size shown in Image 2") and once in LOCKS ("do not scale it up. No oversized product.").

## Inputs to collect

Before writing, you need:
- **Two frames**: Image 1 (covered) + Image 2 (revealed). Referenced by slot, not described.
- **Product name** (for the header line only — not the prose body).
- **Setting** (for BACKGROUND LIFE — what stays alive: shoppers, cart, street, ambient motion).
- **Spoken line** — default is `"Three, two, one — let's see how it comes out."` in English. Confirm language if the brand is Greek-facing.
- **Hand convention** — default: holding hand cups from below, free hand works the cover. Only change if the frames show otherwise.

If the user hasn't given setting or line, use the defaults and move — don't interrogate. Frames are the only hard requirement.

## Duration

Default **5 seconds**. Use this timing skeleton:

- SHOT 1 (0.0–0.5s) — Settle
- SHOT 2 (0.5–1.3s) — "Three" + lift
- SHOT 3 (1.3–2.1s) — "Two" + lift
- SHOT 4 (2.1–2.9s) — "One" + lift
- SHOT 5 (2.9–4.5s) — reveal (signature beat)
- SHOT 6 (4.5–5.0s) — hold

If the user specifies another duration, keep all six beats and rescale proportionally — the reveal always gets the longest single block, the three counts get even beats, settle and hold stay short.

## Output structure — exact order

Output as plain text in a code block. Sections, in order:

1. **Header** — `SEEDANCE 2.0 — [Ns] UGC 3-2-1 REVEAL ([product/brand])`
2. **Frame + camera line** — Start frame: Image 1 (covered). End frame: Image 2 (revealed). Static tripod, locked composition, zero camera movement. Real-time pace, no slow/fast motion. Vertical 9:16.
3. **BACKGROUND LIFE** — one paragraph: what stays alive the whole clip, lighting steady, nothing freezes, only subject + product controlled.
4. **SHOT blocks** — six blocks per the skeleton. Each block: `SHOT [N] ([timestamp]) — [name]`, then an `EFFECT:` line, then what happens, then `Camera locked.` Mark SHOT 5 as `← SIGNATURE BEAT`.
5. **DIALOGUE** — the line, lip-synced, subject's own voice, plus cadence notes (even beats, each number lands on its own lift, not clipped/robotic, done speaking ~0.3s before end).
6. **AUDIO** — low ambient matching the setting, soft fabric rustle on each lift + the pull-off, spoken line, no music (unless the user asks).
7. **LOCKS / DO NOT** — the constraint list. Always include, verbatim intent: holding hand cups the whole clip; product hidden until the reveal; each number = one visible up-and-down lift, reveal happens once; product renders at exact Image 2 size, no oversizing; background stays alive; face/hair/clothing/setting from Image 1 don't morph; hands and fingers don't morph or change count; product doesn't change shape/size/colour from Image 2; camera doesn't move, no zoom/pan/tilt/drift/shake, real-time only.

## Reference template

The file below is a complete, approved 5s output. Read it to match structure and depth, then adapt to the user's frames and setting. Do not copy its specific product/setting details — those are frame-relative.

`references/reference-321-prompt.txt`

## Style

Direct, technical, director's-notes tone. No hype words. Every line earns its place. Fewer words is better.
