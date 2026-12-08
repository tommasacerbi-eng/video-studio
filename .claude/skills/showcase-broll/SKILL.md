---
name: showcase-broll
description: "Make animation-ready product frames and animate them into short product B-roll (push-in, slide, small arc) for a reel — detail shots, side angles, the product on a table in a real room. Use when the user asks for B-roll, product shots, a product showcase, 'tomas del producto', structural clips of the product alone, or filler shots between hooks. Not for competitor recreations (competitor-reel-swap) or reveals (seedance-321-reveal / seedance-drop-reveal)."
---

# Showcase B-roll (frames + video)

Source: course context pack `context-pack/2026-10-27/workflows/showcase-broll-image.txt` and `showcase-broll-video.txt`,
adapted to the user's rules (`CLAUDE.md` wins): Nano Banana 2.1 (thinking high, **2k**), 9:16, **1 generation per round**; video
**480p** (MAGI first if it won't be worse, else Seedance 2.5), fewest seconds; plan + cost + prompts → his OK (one OK per
complete plan); never regenerate outside the plan without his OK; images: one short `jobs_wait` and show, videos:
submit, save ID, stop; Topaz only after he approves.

## 1. Frames (images)
- Read `products/<slug>/README.md`: approved **master product image** (job ID), product physics, chosen set/background.
  The set already chosen for the product is used in every B-roll frame (user rule).
- References: the master product image (ONLY the product: "do not use its studio background") + the approved set frame (ONLY
  the room/light). A Pinterest/background photo is analysed into words unless he wants that exact room as a reference.
- Prompt in the image block order (PLAYBOOK.md / pack `IMAGE-TEMPLATE.txt`): scene → camera/composition → (person) →
  product (exact reference, orientation, scale, what supports it) → light/finish (ordinary light, real textures, contact
  shadows, no AI glare) → text (none).
- Frame the **whole product** at a believable distance, with **margin for the camera move** (foreground, product plane,
  background depth). Correct scale, support/mounting and contact shadows.
- A set (showcase / detail / side angle) only when he asks; otherwise one frame per round. Coherent set: reuse the accepted
  frame as the scene anchor + the real product reference each time.
- Check product shape/print, contact and framing at zoom before any animation (subagent QA).

## 2. Video
- One move per shot, chosen for the shot: **physical push-in**, **left-to-right slide**, or a **small arc** for the angle view.
  Say "physical camera move, not a lens zoom". Steady human speed, small handheld sway, soft settle.
- Single shot: fewest seconds (4 s min). Pack default "one 6 s Seedance clip with three 2 s shots (A/B/C)": **untested
  for us — try it once, with the user's OK**, and compare with our ≤5 s groups. Until
  that test is judged, other products group 2 views in ≤5 s or do them solo.
- Silent output (B-roll is for the edit), no text. Preserve geometry, markings, background and real product behaviour
  (light turns on at full strength, steam from where it really comes out).
- Prompt in the 2.5 block order (`competitor-reel-swap/references/clips.md`). No start/end frame slots: the approved
  frame and any end image go in `image_references`, numbered ("Image 1 shows how the shot starts…").
- QA: cuts, drift, camera speed, product identity; check with ffprobe that the clip has no audio track (or that it's silent). Failure → report with the fix and cost; no automatic regeneration.
- Save: job IDs (`context-pack/2026-10-27/templates/GENERATION-RECORD.json`), approved clips into the product README as **structural clips**.
