---
name: seedance-drop-reveal
description: Build a ~5-second Seedance 2.5 "shocked drop reveal" prompt — an avatar in a store holds an object (usually a drink), reacts with open-mouth shock, lets the object fall out of frame, flings an arm out to point to the side, and the camera obeys with a single HORIZONTAL pan that lands on a shelf or pallet stack of the product. Use whenever the user asks for a "shocked drop reveal", "drink drop reveal", "shocked drop", "drop and point reveal", "shelf reveal", "store reveal", "aisle reveal", or a concept where someone in a store drops what they hold in shock and the camera pans to the product — even if he doesn't say "Seedance". Needs a START image (avatar holding the object) and a PAN TARGET image (the shelf/stack), both passed as references (no start/end frame slots).
---

# Seedance 2.5 — Shocked Drop Reveal Prompt

Source: course skill `seedance-drop-reveal`, adapted to the user's rules: Seedance 2.5 (not 2.0), 480p, **no start-frame
or end-frame slots — the start image and the pan target both go in as references**, frames made with Nano
Banana 2.1 (thinking high, 2k) one at a time, plan + cost before submitting (one OK per complete plan). "Shocked in store" is a classic concept (12/20 viral in our 151-reel study).

Builds one ~5-second Seedance 2.5 prompt for the shocked-drop-and-pan format. Output uses the full four-section effects
format (shot-by-shot timeline → master effects inventory → density map → energy arc) — that's what separates it from
`seedance-321-reveal`, which uses a simpler brief. Do not merge the two.

## The mechanic — non-negotiable

ONE continuous clip. No cuts, no jump between the avatar and the boxes — the pan animates on screen. The spine:

1. **Shock** — open-mouth shocked face, wide eyes, locked forward. Natural handheld sway only.
2. **Drop** *(only if the avatar holds something)* — without pausing, the holding hand opens and the object falls
   straight down out of the bottom of frame. Real gravity, clean release. Eyes stay forward, still shocked. Dropped,
   not thrown.
3. **Point** — in one continuous motion the arm flings up and out, index finger pointing off to the side toward the
   product. Body turns slightly with the point. This gesture cues the camera.
4. **Pan (signature beat)** — the camera obeys the point: one decisive HORIZONTAL move along the arm line, natural
   handheld motion blur, travelling off the avatar and across to the product stack. No whip, no orbit, no second move,
   no zoom.
5. **Land** — frame settles on the product on its shelf/pallet, front-face-out and readable. Small handheld settle.
   Hold. End.

Handheld first-person phone feel throughout — the filming person never appears. Real-time, vertical 9:16.

## Two modes — object vs. no-object

Read the START frame:
- **Object mode (5 beats)** — the avatar holds something (drink, phone…). Full spine. Default.
- **No-object mode (4 beats)** — empty hands, or a hand already at the mouth (pure gasp). Cut the drop beat: shock
  (with hand-to-mouth gasp) → point → pan → land. Locks flip to "no object in hands at any point — nothing to drop."
  Never invent an object to fill the drop beat.
If the user says "no cup / hand on mouth / empty hands", that's no-object mode. Everything else is identical.

## The pan is horizontal — top failure mode

Seedance drifts into a tilt, orbit or whip if not pinned. State it in the header, in the pan shot and in NEGATIVE
LOCKS: one horizontal move, in the point direction only.

## Why the pan target image is required (as a reference)

The shelf isn't in the start frame, so Seedance doesn't know what the pan lands on. **An image of the shelf/stack is
required** — the only thing that tells the model the packaging, wordmark, logo and layout. Without it the pan lands
on garbage. pass it as a **reference image** ("Image 2 shows where the pan lands — reference only"); no slots at all
(forced end frames glitch at the end).

If he has only a start frame, stop and propose making the shelf image first: Nano Banana 2.1 (thinking high, 2k), one generation, from
the start frame's store (same light and racking) + the master product image; boxes in the product's/club's colours,
**no store signs or store logos** (the crest projector rule; also the IP filter). His OK first (or inside his approved plan).

## Reference assignment

Always two refs, keyed by number, never described in prose:
- **REF 1 = START frame** = avatar + setting (face, hair, clothing, the object in hand, the aisle).
- **REF 2 = PAN TARGET** = the shelf/pallet stack or product copies the pan lands on. Reproduce verbatim — boxes
  front-face-out, wordmark, logo, printed graphics, exactly as shown. No re-lettering, no drift.
Describing a referenced product in prose fights the lock: "arrives on the stack exactly as in Image 2 — same boxes,
wordmark, logo, graphics, legible." Our own brand name may appear (header, wordmark); never a store's or another
brand's name in the prompt.

## The dropped object

Object mode only. Use the object the user names; otherwise whatever the avatar holds in the START frame (a drink is
the archetype, not forced). ONE object, drops ONCE, straight down out of frame.

## Inputs to collect

- **Two images**: Image 1 (avatar mid-scene) + Image 2 (shelf/stack, reference). Hard requirement.
- **Product / brand name** — header only.
- **The object** — named, or read from the start frame.
- **Setting** — for AUDIO and ambience. Read from the frame if not given.
- **Dialogue** — default NONE: natural gasp/breath only. If he wants a line, it's Argentine Rioplatense Spanish
  (e.g. "¡¿Qué es esto?!") spoken by Seedance (`generate_audio: true`)(`argentine-voices`).
Don't interrogate on setting/object — but the prompt, references, settings and cost go to him for OK before submitting
(unless he said to act on his own).

## Settings
`seedance_2_5`, `omni_reference`, 480p draft, 9:16, 5 s, **no `start_image` / `end_image`**,
`image_references` = [Image 1 start, Image 2 pan target (+ master product image if the stack is small in Image 2)].
`generate_audio: false` unless there's a line (the gasp and drop sound can be added in the edit; a spoken line uses
Seedance's Argentine voice). Video job: submit, save the job ID, stop. Topaz only after he approves.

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

Other durations: keep all beats and rescale — the pan always gets the longest block, the point stays quick, the land
stays short.

## Output structure — exact order

Plain text in ONE code block:
1. **Header** — `SEEDANCE 2.5 — [Ns] SHOCKED DROP REVEAL ([product])`, then the camera/continuity line: handheld
   first-person phone feel, single continuous clip, no cuts, one directed horizontal pan. Then `Image 1 shows how
   the shot starts (...). Pan target: Image 2 (...) — shows where the pan lands; reference only, not a forced last frame.` with the
   REF 1 / REF 2 assignment and the "reproduce verbatim, no re-lettering" note. Then pace + vertical 9:16.
2. **SHOT-BY-SHOT EFFECTS TIMELINE** — five blocks (object) or four (no-object). Each: `SHOT [N] ([timestamp]) —
   [name]`, an `EFFECT:` line, what happens, an `EXIT:` line handing off. Mark the pan `(SIGNATURE BEAT)`.
3. **DIALOGUE** — default `none — natural gasp/breath only. No spoken line.`
4. **MASTER EFFECTS INVENTORY** — numbered effects with count and one-line purpose.
5. **EFFECTS DENSITY MAP** — time ranges tagged LOW / LOW-MEDIUM / MEDIUM with the effect count.
6. **ENERGY ARC** — Act 1 = the reaction (shock peaks, object drops, arm flings out); Act 2 = the payoff (camera obeys
   the point, pans across, lands on a clean readable product frame).
7. **AUDIO** — ambience matching the setting, soft drop sound, natural gasp. No music (music goes in the edit), no
   dialogue unless asked.
8. **NEGATIVE LOCKS** — always, verbatim intent: ONE continuous clip, no cuts, the pan animates on screen; camera moves
   ONCE, horizontal, point direction only — no whip, orbit, second move, zoom, tilt; avatar doesn't morph (clothing/
   face/hair from Image 1); product/box design doesn't change — wordmark, logo, graphics from Image 2 identical and
   legible, no re-lettering, no drift; object mode ONE object dropping once / no-object mode nothing in hands; hands
   and fingers don't morph or change count; setting, racking, floor, lighting fixed; real-time only; no text, no
   subtitles, no watermark; no warping, no glitches.
9. **Closing line** — `Ultra realistic UGC iPhone quality.`

## From the course context pack (27/10)
Source: `context-pack/2026-10-27/workflows/seedance-drop-reveal.txt`, `context/LESSONS.txt` #9–#10.
- One continuous take: shock → release the held object ONCE under gravity → point → ONE horizontal pan in the pointing
  direction through the real space in between → settle on the product. No cut, downward chase, zoom or second move.
- **Empty hands → no drop and no impact sound**; don't invent a drink.
- Start and landing geometry must be compatible (same store, plausible distance). A product-only image controls the design,
  not an exact landing frame; never claim end-frame control we didn't use.
- Audio default: natural gasp + store ambience, impact only if something drops; no spoken countdown (an Argentine line only if
  he wants one).
- Don't invent extra preparation: if he only wants the video, a separate shelf image is proposed only if the tool can't
  build the shelf from the product reference (with cost).

## Reference template

`references/reference-drop-prompt.txt` — the course's approved 5 s output with the overrides applied (Seedance 2.5,
reference-only pan target, text/warping locks). Match structure and depth; don't copy its frame-relative details.
Original: `skills-curso-original/seedance-drop-reveal/references/`.

## Style

Direct, technical, director's-notes tone. No hype words. Every line earns its place. Fewer words is better.
