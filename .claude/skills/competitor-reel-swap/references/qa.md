# QA (every avatar, frame, clip and final video)

From our own QA runs. Look at the actual pixels
(sandbox `image_paths`, ≤512 KiB per call, ~4 images at 540 px), never judge from a prompt or a job status. Be as strict
as the user: if a viewer would notice it on a phone, it's a flaw. Run image-heavy QA in a subagent that returns text.

## How to look
- Images: `tools/qa_sheet.sh file.png out/x`; compare side by side with the source frame and the previous approved frame.
- Clips: `tools/qa_sheet.sh clip.mp4 out/x` (3 fps grid + middle frame); `tools/strip.sh` 6–10 fps around each beat;
  full-res crops of faces/hands/product (`ffmpeg -ss <t> -i clip.mp4 -frames:v 1 -vf "crop=…" z.jpg`).
- Trim each clip to the shot's real length before judging (models invent things past it).
- Final: 2 fps grid of ours stacked over the reference's; watch the whole reel 3+ times; compare side by side with the
  competitor (background, light, motion, edit).

## Checklist
**Hook**: product at least partly visible in frame 1, roughly centred; frame 1 intriguing; final result not shown first;
new cut/angle every ~1–2 s; reveal on the beat drop.
**Product**: same shape, size, colour, print and print scale as the master image in every clip and frame; same place
between clips; right state for the moment (light off before the press); right behaviour (steam from the exhaust);
no morphing in motion; doesn't promise an effect the real product can't give.
**Interaction** (step 2 notes): connections visible (nothing floats), over/under correct, the competitor's pre-action
present, expression right.
**People**: same face as the avatar sheet — crop the face at 4 times across a clip side by side (a grid hides drift);
five natural fingers; outfit identical in every shot (gloves, sleeves, hats); no garbled text, logos or price tags on
clothes; person fits the buyer; nothing too perfect.
**Camera and pace**: no unrequested zoom (first vs last frame at the same size); first used frame matches the shot's
first-frame state; the kept window shows the whole action; pace matches a 6 fps strip of the reference (speed ≤1.5×, or
propose tighter time codes); no slow-motion look.
**Action script**: every beat visible, in order, within ~±0.5 s. Report the beat checklist.
**Grouped clips**: `tools/find_cuts.py` — cuts exist, no dissolves/extra cuts; same face/outfit/product on both sides.
**Scene**: same set in every shot; product orientation and mounting side never jump; nothing appears or vanishes;
background people consistent and moving; props the model added on its own checked.
**Image/video**: no leftover text, watermark or competitor item; **no blurred or smudged area**; 9:16; crowds at 480p
look mushy? → tell him and offer 720p for that shot with the extra cost. Topaz sharpens only: it won't fix a face or
letters.

## Verdicts (user rules: never regenerate without consent, never call a flawed result usable)
- **Pass** — no flaws found; say what was checked.
- **Trim** — the flaw is outside the window we need; propose the in-point that avoids it.
- **Flawed** — list each flaw (what, where, second), how visible at full speed, and the proposed fix with its cost
  (images: targeted edit "Keep everything in image 1 exactly the same. Change only <X>."; clips: redo with the failure
  named, or the beat marked IMPORTANT). He decides. Face and product errors are always flagged.

## Known failure patterns (add to this list whenever he rejects something)
- Old object already in the reference scene → old shape kept or blended.
- Product reference from another scene → Seedance ignores the start frame (new angle, giant or duplicated product).
- No references on hard clips → product morphs. Forced end frame → glitch at the end. Forced helper frames → morphing.
- Seedance 2.5 omni_reference can re-frame (zoom in) or invent logos → compare first frame with the start frame.
- Untimed prompts on 4 s clips → 1 s action stretched (slow motion). "slight handheld shake" → push-in.
- Hands warp in the last 1–2 s of 4 s clips → prefer early in-points.
- Bag/box turns into the product mid-clip → closed-bag line. Object appears when another falls → permanence line.
- Set switched, product flipped direction, fixture jumped walls → continuity sheet + board.
- Seedance 2.0 Mini warps faces → not for shots with faces.
- Text/logos leak from references (WARNING, Honda, airbag sticker); the competitor's person still visible in the back.
- Snowy competitor backgrounds when the product is for Argentine summer → change them (with his OK).

## More checks
- **Say what was not verified.** Sampled frames don't prove continuous motion, and Claude can't hear: write "no verificado:
  audio / movimiento entre cuadros" in every report. Never "lo vi" / "suena bien" from metadata or stills.
- **States:** borrador / revisado por Claude / aprobado por él. His picking a frame for the next step ≠ approving every
  detail. A defect he accepts stays written in the record .
- **Product in every state:** back, folded, covered, reflections, close-ups and EVERY reappearance — not just the easy front
  view. Packaging identical through reposes and room changes. Printed numbers/letters that drift = flaw.
- **Motion realism:** grip before lift, believable weight, contact shadows, gentle acceleration/deceleration; smooth ≠ slow or
  stiff. Environment motion must have a reason (scenery passes only if the car moves). Reactions: trigger → gaze →
  expression change → recovery; a frozen open mouth is not a performance.
- **One text policy and one audio policy per clip,** checked through cuts and motion (text that comes back mid-clip = flaw).
- **Finish:** polished studio light, beauty smoothing, AI gloss → flaw . Normal fans in normal homes,
  not costumes, unless asked.
