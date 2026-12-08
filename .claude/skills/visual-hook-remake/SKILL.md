---
name: visual-hook-remake
description: "Rebuild a still visual hook (a screenshot or photo of a competitor's hook moment — a meme-style image, a cover frame, a single striking shot) with our swaps (product / person / background) as a new realistic image. Use when the user sends a screenshot of a hook image and asks to recreate it for our product, or wants a still hook rebuilt. For full reels use competitor-reel-swap; for removing overlays only use cleaner."
---

# Visual hook remake (still)

Source: course context pack `context-pack/2026-10-27/workflows/visual-hook-remake.txt` + `CREATIVE-RULES.txt`
("reference-use exception"), adapted to the user's rules: Nano Banana 2.1 9:16 (thinking high, 2k), 1 generation per round, plan + cost + prompt → OK (one OK per complete plan), wait once and show with flaws, never regenerate outside the
plan without OK, real reference images numbered. NB 2.1 doesn't move/rotate objects or zoom out: start from a real frame
with the right camera (see `nano-banana-2-1-prompting`).

## Steps
1. Inspect the screenshot yourself (subagent if image-heavy): the hook moment, composition, lens/perspective, subject
   positions, expressions, hand contact, product, setting, light. Ask only about the swap choices that are missing.
2. Write the scene **in words** (detailed): what the viewer sees in the first second and why it stops the scroll.
3. References: only the ones for the swaps — master product image (product role), avatar (identity role), chosen set
   (environment role).
   - **Pack rule:** never pass the source screenshot itself to the generator; rebuild from words. Our competitor-reel-swap
     passes the competitor frame ("Copy image N exactly"), which worked for us. in reels we keep passing
     the frame; for a still photo hook, the **first time** try the pack method (words only) and also offer passing the
     screenshot (cleaned with `cleaner`) for comparison — he picks, and we note which won. 
4. Prompt in the image block order; preserve the source interaction, apply only the requested swaps, remove all social
   overlays (no text in the image; text goes in the edit), ordinary phone finish.
5. QA: composition vs source, exact product, anatomy, light, phone finish. Don't infer motion from a still.
6. Save prompt, references with roles, job ID and his feedback (exact words) in `projects/<p>/<date>_vNN/`.
