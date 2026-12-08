---
name: seedance-drop-reveal
description: Generate a ~5-second Seedance 2.0 "shocked drop reveal" video prompt — an avatar in a store holds an object (usually a drink), reacts with an open-mouth shock, lets the object fall out of frame, flings an arm out to point off to the side, and the camera obeys the point with a single decisive HORIZONTAL pan that lands on a shelf or pallet stack of the product. Use this whenever the user asks for a "shocked drop reveal", "drink drop reveal", "shocked drop", "drop and point reveal", "shelf reveal", "store reveal", "aisle reveal", or describes a concept where someone in a store drops what they're holding in shock and the camera pans to the product on a shelf. Trigger even if they don't say "Seedance" — if the concept is a shocked reaction + dropped object + horizontal pan to a product shelf, this is the skill. Requires two reference frames — a START frame (avatar mid-scene holding the object) and an END frame (the shelf/stack the pan lands on).
---

# Seedance 2.0 — Shocked Drop Reveal Prompt

Builds one ~5-second Seedance 2.0 video prompt for the shocked-drop-and-pan reveal format. Output uses the full four-section effects format (shot-by-shot timeline → master effects inventory → density map → energy arc) — that's what separates this from the 3-2-1 reveal skill, which uses a simpler brief. Do not merge the two.

## The mechanic — non-negotiable

The whole thing is ONE continuous clip. No cuts, no jump between the avatar and the boxes — the pan animates on screen. The spine, in order:

1. **Shock** — open-mouth shocked face, wide eyes, locked forward. Natural handheld sway only.
2. **Drop** *(only if the avatar is holding something)* — without pausing, the holding hand opens and the object falls straight down out of the bottom of frame. Real gravity, clean release. Eyes stay forward, still shocked. The object is dropped, not thrown.
3. **Point** — in one continuous motion the arm flings up and out, index finger pointing off to the side toward the product. Body turns slightly with the point. This gesture cues the camera.
4. **Pan (signature beat)** — the camera obeys the point: one decisive HORIZONTAL move along the arm line, natural handheld motion blur, travelling off the avatar and across to the product stack. No whip, no orbit, no second move, no zoom.
5. **Land** — frame settles on the product on its shelf/pallet, front-face-out and readable. Small handheld settle. Hold. End.

Handheld first-person phone feel throughout — the filming person never appears. Real-time pace, no slow/fast motion, vertical 9:16.

## Two modes — object vs. no-object

Read the START frame. The drop beat is conditional:

- **Object mode (5 beats)** — the avatar is holding something (a drink, a phone, whatever the frame shows). Keep the full spine above: shock → drop → point → pan → land. This is the default.
- **No-object mode (4 beats)** — the avatar has empty hands, or a hand already raised to the mouth (a pure gasp reaction). There's nothing to drop, so cut the drop beat. The spine becomes shock (with a hand-to-mouth gasp) → point → pan → land. In this mode the shock beat carries the hand-to-mouth motion, and the locks flip to "no object in hands at any point — nothing to drop." Do not invent an object just to fill the drop beat.

Detect the mode from the frame; if the user says "no cup / hand on mouth / empty hands," that's no-object mode. Everything else — pan, refs, locks, output structure — is identical across both modes.

## The pan is horizontal — top failure mode

The single most important lock is that the pan is **horizontal**. Seedance will drift into a tilt, an orbit, or a whip if not pinned. State it in the header, in the pan shot, and in NEGATIVE LOCKS: one horizontal move, in the point direction only.

## Why two frames are mandatory

The product shelf isn't visible in the start frame, so Seedance has no idea what the pan should land on. **The end frame showing the shelf/stack is required** — it's the only thing that tells the model the product's packaging, wordmark, logo, and layout. No end frame = the pan lands on garbage.

If the user has only a start frame, stop and tell them to produce the end frame first (the shelf or the individual product copies, via GPT Image 2 with their product reference). Don't generate the prompt without it.

## Reference assignment

Always two refs, keyed by slot, never described in prose:

- **REF 1 = START frame** = the avatar + setting (face, hair, clothing, the object in hand, the aisle). Reference it; don't re-describe it.
- **REF 2 = END frame** = the shelf/pallet stack, or the individual product copies, that the pan lands on. Reproduce it verbatim — boxes front-face-out, wordmark, logo, printed graphics, exactly as shown. No re-lettering, no drift.

Describing a referenced product in prose fights the lock. Key everything to the frames: "arrives on the stack exactly as in Image 2 — same boxes, wordmark, logo, graphics, legible."

## The dropped object

Only applies in object mode. Use the object the user names. If they don't name one, use whatever the avatar is already holding in the START frame. A drink (a clear cup, juice) is the archetype but not forced — read the frame. It's ONE object, it drops ONCE, straight down out of the bottom of frame. If the frame shows empty hands or a hand at the mouth, there's no object — switch to no-object mode (see above) and don't add one.

## Inputs to collect

- **Two frames**: Image 1 (avatar mid-scene) + Image 2 (the shelf/stack). Referenced by slot, not described. Hard requirement.
- **Product / brand name** — for the header line only, not the prose body.
- **The object** — named, or read from the start frame (see above).
- **Setting** — for AUDIO and ambience (warehouse, aisle, street). Read from the frame if not given.
- **Dialogue** — default is NONE: natural gasp/breath from the avatar only, no spoken line. Only add a line if the user asks.

If the user hasn't given setting or object, read them off the frames and move — don't interrogate. Frames are the only hard requirement.

## Duration

Default **~5 seconds**.

**Object mode (5 beats):**

- SHOT 1 (0.0–1.2s) — the shock
- SHOT 2 (1.2–2.2s) — drops the object
- SHOT 3 (2.2–3.0s) — the point
- SHOT 4 (3.0–4.2s) — camera follows the point ← SIGNATURE BEAT
- SHOT 5 (4.2–5.0s) — land on the stack

**No-object mode (4 beats):**

- SHOT 1 (0.0–1.4s) — the shock + hand-to-mouth
- SHOT 2 (1.4–2.4s) — the point
- SHOT 3 (2.4–4.2s) — camera follows the point ← SIGNATURE BEAT
- SHOT 4 (4.2–5.0s) — land on the stack

If the user specifies another duration, keep all beats and rescale proportionally — the pan always gets the longest single block, the point stays a quick beat, the land stays short.

## Output structure — exact order

Output as plain text in ONE code block. Sections, in order:

1. **Header** — concept name, then the camera/continuity line: handheld first-person phone feel, single continuous clip, no cuts, one directed horizontal pan. Then `Start frame: Image 1 (...). Pan target: Image 2 (...).` with the REF 1 / REF 2 assignment and the "reproduce verbatim, no re-lettering" note. Then pace + vertical 9:16.
2. **SHOT-BY-SHOT EFFECTS TIMELINE** — five blocks in object mode, four in no-object mode (drop beat omitted, shock beat carries the hand-to-mouth gasp). Each block: `SHOT [N] ([timestamp]) — [name]`, an `EFFECT:` line, what happens, and an `EXIT:` line handing off to the next beat. Mark the pan block `(SIGNATURE BEAT)` — it's SHOT 4 in object mode, SHOT 3 in no-object mode.
3. **DIALOGUE** — default: `none — natural gasp/breath only. No spoken line.`
4. **MASTER EFFECTS INVENTORY** — numbered list of the effects with their count and one-line purpose (e.g. `Single directed horizontal pan + motion blur — 1x (Shot 4) — the camera follows the point. Signature beat.`).
5. **EFFECTS DENSITY MAP** — time ranges tagged LOW / LOW-MEDIUM / MEDIUM with the effect count, matching the timeline.
6. **ENERGY ARC** — two acts: Act 1 = the reaction (shock peaks, object drops, arm flings out to point); Act 2 = the payoff (camera obeys the point, pans across, lands on a clean readable product frame).
7. **AUDIO** — ambience matching the setting, soft object-drop sound, the avatar's natural gasp. No music, no dialogue (unless the user asked).
8. **NEGATIVE LOCKS** — the constraint list. Always include, verbatim intent: ONE continuous clip, no cuts, the pan animates on screen; camera moves ONCE, horizontal, point direction only — no whip, no orbit, no second move, no zoom, no tilt; avatar doesn't morph (clothing/face/hair from Image 1 stay identical); product/box design doesn't change — wordmark, logo, graphics from Image 2 stay identical and legible, no re-lettering, no drift; in object mode only ONE object and it drops once, in no-object mode no object in hands at any point — nothing to drop; hands and fingers don't morph or change count; setting, racking, floor, lighting stay fixed; real-time only, no slow/fast motion.
9. **Closing line** — `Ultra realistic UGC iPhone quality.`

## Reference template

The file below is a complete, approved 5s output. Read it to match structure and depth, then adapt to the user's frames and setting. Do not copy its specific product/setting details — those are frame-relative.

`references/reference-drop-prompt.txt`

## Style

Direct, technical, director's-notes tone. No hype words. Every line earns its place. Fewer words is better.
