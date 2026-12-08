---
name: product-video-recast
description: "Improve or relocate an existing product video (ours or a supplied one) without changing its performance: fix light, an unclear reaction, poor hand contact, an irrelevant setting or identity drift; move the whole scene to a new place; add a persistent layer that must stay in every frame; change what is shown inside a window or screen; change a material or colour variant. Use when the user gives a video and says 'mejoralo', 'pasalo a otro lugar', 'que se vea X en la ventana/pantalla', 'cambiá el color del producto', or similar. Background-only swaps of our own footage → seedance-background; competitor reels → competitor-reel-swap."
---

# Product video recast / remake

Source: course context pack `context-pack/2026-10-27/workflows/product-video-recast.txt` + `seedance-video-remake.txt`,
adapted to the user's rules: 480p, Seedance 2.5 edit (`video_edit`) or Genjutsu (`hf_mult_replace_object`), plan + cost +
prompt → OK (one OK per complete plan), one generation per request, never regenerate outside the plan without OK,
never "I own" claims on footage that isn't ours, no blurred areas. Images (new place, product, person) always go in as
numbered references — no start/end frame slots. Burned-in text in the source: Seedance 2.5 edit "remove all text".

## 1. Shot map + permitted changes (always first)
- Shot map of the source (`reel-extractor` → `projects/<slug>/<date>_vNN/shot-map.md`): duration, real beats, signature action, camera.
- **KEEP inventory:** every object with material, colour and position that must not change.
- Write exactly what may change. "Make it look better" does not allow a new performance, script, camera move or edit.
- Diagnose concrete weaknesses: light, unclear reaction, poor contact, irrelevant setting, identity drift.

## 2. Recast (improve / relocate)
- Moving a scene also moves its related B-roll and support props; unrelated locations stay.
- If he asks for real Pinterest photos as the new place: inspect real candidates, keep their links; don't silently generate
  substitutes. Present a source → target board when a choice remains (his OK); match product use, pose, geometry, light.
- Tool: Genjutsu for object swaps (mid-grey references, text-free source, short numbered prompt — PLAYBOOK.md);
  Seedance 2.5 edit for people/hands/light/place changes.

## 3. Remake (persistent layer, window/screen, material/variant)
- **Added layer** (e.g. snow falling, a sticker on the box, steam): state it is present in every relevant frame, define the
  visible failure ("the layer disappears after the cut"), assign it to each beat including the ending. Never replace the
  objects underneath the layer.
- **Window/screen:** lock the frame, edges, size and position; change only the content inside. Light colour/behaviour from it
  stays consistent across cuts.
- **Material/variant:** list exactly which surfaces change; everything else from the KEEP inventory.
- Plan at most two visual changes per generation (pack heuristic for control) — not permission for staged extra jobs.
- Default silent and text-free unless he says otherwise; one audio policy only.

## 4. Prompt, QA, save
- Seedance 2.5 prompt in the 2.5 block order (`competitor-reel-swap/references/clips.md`); Genjutsu in the 3-part form
  (1 visual swaps, 2 text = zero letters from the competitor or the scene, keeping only our own product's real marks —
our own logo, licensed crests, 3 audio = ONE option).
- QA at matching times source vs result: back turns, hoods, hands, reappearances, adjacent close-ups — not just the easy
  front view. Say what couldn't be verified (audio).
- Video jobs: submit, save the job ID, stop. Save job IDs, source vs result notes and his exact feedback (`templates/`).
