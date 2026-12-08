---
name: cleaner
description: "Remove overlays (captions, emojis, stickers, UI, watermarks) from competitor screenshots and reference videos so they can be used as references: Nano Banana 2.1 for images, Seedance 2.5 edit 'remove all text' for videos. Never blur. Use when the user says 'limpiá esta imagen', 'sacale el texto', or a reference video needs its burned-in text removed before Genjutsu or Seedance edit."
---

# Cleaner (our method)

## Images (screenshots / competitor frames)
- Nano Banana 2.1, thinking high, 2k, 9:16, count 1. Image 1 = the screenshot. Prompt:
  "Recreate Image 1 exactly: same people, faces, clothes, pose, objects, camera, framing and light. Remove only the
  overlays: all captions, emojis, stickers, app buttons, account names and watermarks. Where they were, continue what is
  behind them naturally. Fix motion blur so it looks like a sharp phone photo. Change nothing else. No text anywhere."
- Often you don't need a separate clean pass: in the frame prompt itself add "Remove the on-screen caption text at the top"
  (the model handles it while doing the swap).
- Crop the app bars off in code first if they are big (code is only for preparing references: crop/rotate/grey background).

## Videos
- **Seedance 2.5 edit (`video_edit`)**, 480p, prompt starting with: "Remove all on-screen text, captions, emojis and
  stickers. Keep everything else exactly the same: people, motion, timing, camera, light." Put it as the FIRST block if the
  edit does more things.
- It does not change text PRINTED on objects (boxes, shirts, book spines). For that: Genjutsu with a grey reference of the object.
- It can't remove small badges reliably, and it can't change the actor's performance.
- The output can come back a slightly different length: re-stretch it to the source duration before using it as a guide.
- Cost ≈ 14 cr per 4 s.

## Never
- **Never blur, smear or "delogo" a zone and deliver it.** A blurred patch reads as fake. If it can't be cleaned, say so.
- Never claim ownership of a competitor's video in a prompt ("I own @video_1").
