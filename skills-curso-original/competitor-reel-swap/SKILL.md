---
name: competitor-reel-swap
description: "Replicate a winning UGC reel/TikTok shot-for-shot, swapping ANY subset of product / avatar / background (one, two, or all three) with the user's own, using an AI image/video MCP (Higgsfield). Use when the user shares a competitor reel/ad and asks to recreate/replicate/copy it or swap elements for their own product/variant."
---

# Reel Replicator

Turn a proven competitor reel into your own version: same shots, same pacing —
with YOUR swaps applied. Frames first, videos second, with an approval gate
between (a bad frame costs cents; a bad video costs real money).

## Swap scope — modular, user's choice
The user picks WHICH elements to swap: product, avatar, background — any one,
any two, or all three. Never assume all three.
- Read the swap scope from the user's message (ask only if unclear) before
  collecting references.
- Elements NOT being swapped are preserved exactly as they appear in the source
  frames: pass the source frame as a reference and state in the prompt what
  stays unchanged.
- Background swaps can be scoped to a frame range (e.g. only the at-home
  section); frames outside the range keep the source background.
- Multiple different backgrounds across one reel are fine: assign each frame
  range its own background reference, keeping continuity WITHIN each
  continuous-scene chain (one room per chain — switch rooms only at natural
  scene breaks).

## Quality defaults — ALWAYS apply, never ask
Organic UGC wins on looking like REAL phone footage, not maximal polish.
- Images: model gpt_image_2, 9:16, 2K. End every prompt with:
  "candid iPhone photo, natural window light, photorealistic, no text overlays."
  Never 4K studio looks — they over-polish and read as "AI ad."
- Video: model seedance_2_0 (best start-frame + product identity, cheaper,
  supports unlimited), 1080p, mode std (never fast — fast looks soft),
  start_image = the approved frame. Clip length = the source shot's duration.
- Text: never bake caption/hook text into frames or video; ignore any text in
  the source frame. User adds captions + trending audio in their editor.

## Media intake — NEVER make the user re-upload generated frames
The upload widget (media_upload_widget) is ONLY for media that exists on the
user's own device: their real product photos, avatar, and background. Call it
ONCE, early, with type auto + multiple, and reuse those confirmed media_ids for
the whole session.
- Collect references ONLY for the elements being swapped; nothing is needed for
  an element that stays as-is.
- NO minimum counts: always set the widget's min_files to 1, regardless of what
  is being swapped. ONE photo per swapped element is enough to proceed — one
  product photo, one avatar photo, one background photo. Extra product angles
  (3–4) improve identity lock, so recommend them in one line, but never require
  them or block on them.
- Product references must be REAL photos of the actual product (never
  AI-invented for a real product). Avatar and background references may be real
  photos, or generated/AI interiors if the user prefers or uploads nothing for
  them.

Frames that Claude itself produced — extractor output, edited frames, any image
file in the workspace — are agent files, not user attachments. Upload them
programmatically, never through the widget:
1. media_upload with files[] (batch up to 20 frames in one call)
2. PUT the bytes to each presigned upload_url from the shell (curl)
3. media_confirm → collect the media_ids
Then pass those media_ids as references for edits or as start frames.

Media generated inside Higgsfield already has an id — reuse it directly.
Never ask the user to manually upload frames one by one; if a frame lacks a
media_id, the automatic media_upload path above is the fix, not the widget.

## Steps
1. Extract source frames from the mp4 (use the reel-extractor skill:
   dense sample + dedupe so no short beat like the in-store product shot is missed).
   Note each shot's duration for the video step.
2. Confirm the swap scope (which of product / avatar / background, plus any
   frame ranges for background swaps), then import ONLY the needed references
   into Higgsfield via ONE widget call with min_files 1. Reuse media ids across
   a session. Extracted frames go up via media_upload (see Media intake), not
   the widget.
3. Lock swapped identities:
   - Product in scope: generate ONE hero frame (product in its target setting),
     get approval, then use that hero as the anchor reference for every other
     frame so the product stays identical (no size/shape drift).
   - Avatar-only or background-only swaps: the first approved swapped frame
     becomes the anchor for that element.
4. Generate all frames with gpt_image_2, 9:16, per the quality defaults —
   editing each source frame to change ONLY the elements in the swap scope:
   - Pass the source frame as a reference so composition, pose, and unswapped
     elements match it exactly.
   - Store/retail hook shots: keep the store unless background is in scope for
     those frames; swap only what the user chose.
   - Sequential shots in one scene: chain off the previous generated frame for continuity.
   - Pin recurring subjects (e.g. golden retriever, or black cat) so they stay
     consistent; swapping the subject follows the same anchor rules as an avatar swap.
5. STOP for approval before any video. Regenerate rejects with a sharper prompt.
6. Multiply: on approval and if the user wants variants, batch the full set
   across new backgrounds/avatars in parallel.
7. Animate approved frames (seedance_2_0, 1080p std, start_image = frame, motion
   described from the source shot, duration matched). Stitch in source order, deliver.

## Verification
Every frame matches its source composition; swapped elements consistent across
all frames (product identical; same avatar; per-range backgrounds coherent);
unswapped elements faithful to the source; no baked-in text; all 9:16;
continuous-scene frames share room/lighting/subject. No widget was shown to the
user except the single reference-import at the start, and it never demanded more
files than the swap scope needs (min_files 1).