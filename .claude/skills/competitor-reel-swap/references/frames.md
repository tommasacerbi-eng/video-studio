# Frames and references (competitor-reel-swap steps 3, 4, 6, 7)

From our own keyframe, reference and frame work and the pillow-saga lessons (`knowledge/`).

## Keyframes per shot
Rate every shot (or each movement inside a long take) and write the reason. When unsure, pick the harder rating.
- **Hard → 3 frames** (start, the moment just before the action peaks, end): a person enters/walks/changes position a
  lot; something is thrown, caught, falls or flies; an object changes state in a way the model can't guess; big scale
  changes; several things moving; continuous action longer than ~2 s.
- **Medium → 2 frames** (start, end): one clear hand/object action with a known start and end in one place (pull a
  box out, open a lid, turn it to show the side).
- **Easy → 1 frame** (start + a motion line in the prompt): a hold, product on a table, small sway, tiny gesture.
- Start frame = the shot's first clean frame (`shot_NN_first`), never a later "nicer" one. A state the viewer must see
  (door closed, logo readable) needs a frame. Fast actions: ≤1–1.5 s between frames. Helper/middle frames only when
  needed, **never forced** (forced helper frames caused morphing).
- Output a table: # | shot | rating | time in ref | role (start/middle/end/only) | what it shows | must match.
  Then: number of frames, tool per shot, credits.

## Reference rules (every generation)
1. Inventory the exact seconds being generated (4–10 fps sheet): one row per thing that changes —
   second | what is there now | what it becomes | state (closed, folded, worn, held) | view (front, side, top, 3/4).
   Only things in that table get a reference. Can't name the second it appears → drop it (open-box photo for a hook
   where the box never opens; shorts nobody asked for).
2. Few images, **one job each** — identity, product, environment, composition, motion or finish — and say it in the
   prompt ("Image 2 is ONLY the product reference; do not use its studio background"). 5–8, never 30. Same object at several angles is fine (box closed + open).
3. **Object first, scene last** in the reference order (img 1 = product shape/size, img 2 = print/design,
   last = the competitor frame as scene). A reference where the competitor's object is already in the scene makes the
   model keep the old shape or blend the two — so state clearly which image is the authority on the product.
4. Never pass a reference that shows a different product or state than the shot (the master frame with the Supra turned
   the toy into the Supra at 1.5 s).
5. References carry their whole frame: no bars, borders, labels ("Imagen ilustrativa"), stray logos; crests on
   transparent/grey, not a white square (halo).
6. Passing the Higgsfield **job ID** of an approved image as a reference works.
7. Never start from a wrong base (v52/v59 dragged a wrong shape into everything after) and don't "fix" an old frame
   when the approved one exists. Note which version he approved, every time.
8. **IP check** before submitting: Higgsfield scans the prompt, every reference AND the source video (store signs,
   garment logos, captions with brand names, club crests). No brand/club/store/league names in the prompt. When
   blocked: change ONE thing per retry and write down the result. Filters also trip on "bikini", shirtless, sometimes
   "bending" → dress people (white long-sleeve tee + denim shorts worked).
9. Show the user the reference table (shot frame | what changes | reference | why) before spending.

## Frame prompts (Nano Banana 2.1, thinking high, 2k, 9:16, count 1)
Copy-the-source template (worked; don't paraphrase poses in your own words):
```
This frame is <what it is for: first frame of shot N, she is about to sit>. Image 1 is <role>. Image 2 is <role>. Image 3 is <role, scene last>.
Copy image <scene> exactly: same camera angle, framing, composition, <setting in 4-6 words>, <key objects>, and the same pose - <one short line: what the people are doing>.
Change only <the swapped elements>: <the woman becomes the woman in image N (same face and hair) wearing <outfit>> / <the product is exactly the product in image 1: same shape, size and print>. <Interaction line from step 2: how it is held/sat on, what is over/under, how it is connected>.
Remove all on-screen text and emoji<, and remove <competitor-only item>>. Nothing else changes. candid iPhone photo, natural window light, photorealistic, no text overlays.
```
Rules:
- **One change per edit.** Separate passes beat one big edit (pillow: P1 product → P1b blanket→towel → P2 people →
  P3 outside/light). Repeat the keep-list on every pass.
- Describe in positive terms ("empty black foam slot", not "no car"). Never contradict yourself ("copy it exactly" +
  "a little longer" + "keep image 1 exactly" in v54).
- Put the product's shape + size line in **every** prompt (e.g. "a single thick tube shaped like a capital G, the size
  shown in image 1"). Proportion numbers didn't help; a letter and the tube's path did.
- Print/pattern scale: "each icon small, about palm-sized" — close-ups otherwise make icons huge.
- **State at the start** of the shot (a light that turns on during the shot is OFF in the frame).
- Name the outfit every time, even on hands-only frames.
- Nano Banana doesn't move, rotate or zoom out objects ("put the pillow against the backrest" failed twice;
  outpaint_image didn't zoom out either). Start from a real frame with the right camera; to move something use
  "REMOVE it from X" + "ADD it at <visible spot>".
- Difficult angle (top-down of an odd shape read as a donut twice): after one failure, propose another angle instead of
  insisting.
- Drop distinctive competitor-only items (flags, logos, their brand tag) so it isn't a pixel copy.
- Real-world look: ordinary indoor/natural light, slightly uneven exposure, nothing too perfect (skin, makeup, tidy
  room). Avoid "cinematic"; "casual iPhone photo, natural lighting" helps.
- Crop every output of the reel to the same exact 9:16 (NB/GPT give 1536x2752 or 1520x2688).

## Continuity sheet (write `continuity.md` before the first frame)
ONE set for the whole video (walls/tiles, colours, fixtures, light), the product's orientation ("nose points LEFT,
arm from the RIGHT wall"), mounting position, outfits, the chosen background. Paste the relevant lines into every frame
prompt. Our own "improvements" never change the set or product orientation mid-video. If the competitor changes set
between shots, follow our sheet. Every attached object visibly connected — a floating product fails.

## Per-frame check before showing (details in qa.md)
Zoom on: product shape and size vs master image, physical connection, print scale, letters, hands/fingers, faces,
outfit, leaked text/logos (WARNING, Honda, airbag sticker), competitor's person still visible in the back, background
and sun. Compare side by side with the source frame and the previous approved frame. Show it on the board with its
flaws. A job that fails with no reason: propose a calmer rewording ("fully dressed woman … about to sit down").
