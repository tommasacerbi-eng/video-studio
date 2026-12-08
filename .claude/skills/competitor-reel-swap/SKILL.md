---
name: competitor-reel-swap
description: "Replicate a winning competitor reel shot-for-shot for one of our products, swapping ANY subset of product / avatar / background (one, two, or all three), with Higgsfield. The main recreate pipeline: extract → plan + cost + questions → master product image → frames one by one → approval → clips → QA → edit → save. Use whenever the user shares a competitor reel and asks to recreate/replicate/copy it, says \"make a video for <product>\", or wants elements swapped for his own product/variant."
---

# Reel Replicator (recreate mode)

Our main pipeline, built from our own runs (Oct–Dec 2026). `CLAUDE.md` wins on any conflict.
Details live in `references/` (read the one for the step you are on):
`frames.md` (references + frame prompts), `clips.md` (models, settings, video prompts), `qa.md` (checklists),
`edit.md` (cut, sound, render, deliver).

Turn a proven competitor reel into our version: same shots, same pacing — with OUR swaps applied. Frames first,
videos second, with an approval gate between (a bad frame costs cents; a bad video costs real money).
Competitors: 3 accounts per product — his, or ones Claude proposes by searching the product name in
English (IG first, then TikTok) for his approval. Never scroll the For You feed.

## Rules (apply at every step)
- **Plan + cost first.** Unless the user said to act on his own ("autónomo"), show the plan and the cost and wait
  for his OK before generating or launching anything. Put 3–5 questions (short, with options) inside the
  plan, plus the prompts, and repeat what you understood in one line. When he gives autonomy, respect his credit
  cap. Talk to him in short, simple Argentine Spanish (voseo); prompts are written in English.
- **One OK per complete plan.** Once he approves the plan with its cost, carry out every step of THAT plan without
  asking again, inside its cap; stop as soon as something fails QA or would leave the plan.
- **Never regenerate outside the plan without consent.** Show every result with its flaws noted (what and where); propose
  the fix and its cost; he decides. What looks wrong to Claude may be fine to him. Never call a flawed image "usable".
- **Images:** ONLY **Nano Banana 2.1** (`nano_banana_2_1`), thinking_level **high**, **2k**, 9:16, **count 1** (one image
  per round, with an excellent, well-thought prompt — check first what worked in `knowledge/`); several outputs only if the
  user asks (e.g. to explore a new product design). Frames **one by one,
  in order**; each uses the previous approved frame as a reference; the prompt says what the frame is for and what
  each reference image is. Always pass the actual images (media/job IDs), never just names. Interpret what he
  wants; never paste his words in as the prompt. Never Kling O1 Image. **Code only to prepare references** (crop, rotate,
  grey background); never composites, crops-and-pastes or pixel patches in a final image (the model makes it; a
  plain crop of an approved frame for a close-up worked and is fine).
  NB 2.1 does not move, rotate or zoom out objects: start from a real frame that already has the right camera, rotate the
  reference in code, or REMOVE + ADD at a visible spot (see `nano-banana-2-1-prompting`).
- **Video:** always **480p** (only exception: MAGI-2, which only comes in 1080p). MAGI before Seedance when it won't be worse (cheaper, but not if it causes more
  redos). **Seedance 2.5 edit** (`video_edit`) instead of Ad Multiplier. If Kling is ever used: **Kling 4.0 only**, never 3.0. **No start/end frame slots:** every image — how the shot starts, how it
  should end, product, person — goes in as a numbered reference ("Image 1 shows how the shot starts… Image N shows how
  the shot should end"). 720p only for crowd scenes, proposed with cost and his OK per clip. With him, call it "frame de ayuda / de referencia", **never "frame final"**. Topaz 1080p **only after the user approved the clip**.
- **Genjutsu:** no generated frames; object references on plain **mid-grey (#808080)**; the source video must have
  **no on-screen text** (clean it with `cleaner` first); short prompt, numbered images. Zero letters from the competitor
  or the scene; keep our real brand marks (our own logo, licensed crests) from their clean reference.
- **Burned-in competitor text:** Seedance 2.5 edit "remove all text" (cost in the plan); it does not
  change text printed on objects (Genjutsu for that). **Never blur; never deliver a blurred or smudged area.**
- **Music:** Argentine / Spanish-language song trending in the niche; the competitor's only if instrumental.
- **Voices:** ONLY Seedance's own Argentine voice generated in the clip (`argentine-voices`). No external or cloned voices.
- **Never write "I own @video_1" / ownership claims on a competitor's video** — it's false. Only on our own footage.
- **No brand, club, store or character names in prompts** (IP filter); describe colours and shapes.
- Higgsfield credits are the ones to conserve. **Waiting:** images (1–3 min): one short `jobs_wait`, then show them.
  Long video jobs: submit, save the job ID, stop; he writes "report outputs". No polling loops, no scheduled check-ups. Production work goes to subagents; tell the user at once if something goes wrong.
  Subagents look at images and return text verdicts, so images don't pile up in the main chat.

## Swap scope — identical copies by default
Default: an **identical copy** of the competitor's video — only the product changes, plus the adaptation to Argentina
(language, text, song, local details). The "non-original content" risk on Instagram is known and accepted by him.
If he asks for more, he picks WHICH extra elements to swap: avatar, background — any one or both. Never assume.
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
  scene breaks). Once a background is chosen for a product, keep it in all its clips and frames.
- Don't push avatar/place changes to dodge "non-original content": he chose identical copies. Mention the risk
  only if a takedown or warning actually happens.

## Media intake — never make the user re-upload
- Media on his device (real product photos, avatar photos, backgrounds): if readable here (uploads, connected
  folders), upload it yourself; otherwise ONE media_upload_widget call, early, type auto + multiple, **min_files 1**.
  Collect references only for the swapped elements. ONE photo per element is enough; 3–4 product angles help
  (recommend in one line, never require).
- Product references are REAL photos of the actual product (never AI-invented for a real product). Avatars and
  backgrounds may be real or generated.
- Frames Claude produced (extractor output, edited frames, workspace files): media_upload with files[] (≤20) →
  curl PUT each presigned URL with `-H "If-None-Match: *"` → media_confirm. Generated media already has an id:
  reuse it (job IDs work directly as references). Never commit signed upload URLs.

## Steps
0. **Setup.** Read `HANDOFF.md`, `PLAYBOOK.md`, `products/<slug>/README.md` (approved assets with IDs, product
   physics, competitors, own rules). New product: create `products/<slug>/README.md`. `balance`. Project id `<product-slug>_<YYYY-MM-DD>_vNN`; sandbox dir
   `~/vs/<project-id>/` with `ref/ frames/ clips/ out/`.
1. **Extract + break down** (`reel-extractor` + `tools/breakdown.py`): every beat, cut times to 3 decimals,
   `shot_NN_first.jpg` (2 frames after the cut) and `shot_NN_last.jpg`, durations, on-screen text (wording, timing,
   position), music/tempo, audio (speech or music only). Then the **action script**: every main action per shot as
   timed beats (person + verb + object), from 6–10 fps strips zoomed on hands/faces. And the **detail pass**:
   connections, what moves together, orientation, fixtures, moving elements (water, steam, light), camera
   micro-motion. Label the hook type.
   Write the **shot map** (`projects/<p>/<date>_vNN/shot-map.md`): one row per real shot,
   classified **swap / limpieza (text cleanup only) / pasa-igual (clean pass-through)**. Keep EVERY real shot and beat in
   scope, including those without a swap. Check the entry AND the return of every short
   cutaway; a pose change is not automatically a new shot (see `reel-extractor`).
2. **Analyse the competitor's physical interaction with the product — before generating anything** (our pillow saga:
   >60 versions, ~205 cr, ~10 h, because this was skipped). Per shot, from zoomed frames, write:
   how the person holds/places/sits on/wears it; which body part touches which part of the product; what is over
   and under what (her legs pass OVER the tube); what they do to it before the main action (she pulls the bottom
   part aside before sitting); how it's attached (tape sleeve around the pipe, the C hugs the seatbelt/neck); real
   scale against the body; expression (asleep, not smiling). Describe the product's real shape with a letter or
   simple word if that fits (a "G", not a "U"/donut) — look closely at the user's own photo/cut-out first.
   These lines go into every frame and clip prompt and into QA. Add/confirm the one-line "product physics" in the product README.
3. **Rate shots and pick keyframes** (see `references/frames.md`): hard = 3 frames (start, just before the peak,
   end), medium = 2 (start, end), easy = 1 (start + motion line). One continuous take = one clip. Choose the tool
   per shot (`references/clips.md` → decision table).
4. **References** for the swap scope only (`references/frames.md` → reference rules + IP check).
5. **Plan + cost + questions → STOP.** On the board/whiteboard: per shot, source frame → what changes → reference
   → tool → frames needed → cost. Ask the 3–5 questions that matter (angle, background, who holds the product,
   what changes vs the previous frame, swap scope if unclear). Total credits (aim 50–100 cr per finished reel). Wait for OK — one OK covers the whole plan.
6. **Lock identities.**
   - Product: copied product → the real product-page/supplier photo is the fixed reference. Original product → spend
     the generations up front on ONE perfect **master product image**, compare it against the reference (not "is it
     pretty"), keep designs "simple and slick", save its job ID in the product README and reuse it. Fixing the product
     inside every frame instead is where 7 hours went.
   - **Hero frame**: product in its target setting; get approval; it becomes the anchor reference for every other
     frame so the product stays identical (no size/shape drift). Avatar-only or background-only swaps: the first
     approved swapped frame is the anchor for that element.
   - Avatars (when in scope): photos he gives are the avatars — keep their clothes and accessories as in the photo.
     Otherwise create one per person (Nano Banana 2.1 sheet on grey: full body + face + 3/4, realistic phone photo; the buyer,
     not the user — the mom, not the kid; no logos, no price tags), one per round unless he OKs options. Fan avatars:
     official club jersey images as the clothing reference; his face photos as strong inspiration for faces, never
     their clothing. Save IDs + look in the product README; reuse them in every video of the product.
7. **Frames, one by one, in order** (`references/frames.md`). Each: source frame + previous approved frame + the
   refs it needs; one change per edit; wait once (`jobs_wait`), QA it, show it with flaw notes. Inside an approved
   plan, go on to the next frame if it passes QA; if it fails, stop and show — redoing is outside the plan.
   - Store/retail hook shots: keep the store unless background is in scope for those frames.
   - Pin recurring subjects (dog, cat, second person) so they stay consistent.
8. **Continuity board → approval gate.** All approved frames side by side (set, product orientation and size,
   outfits, light). STOP for approval before any video. Rejects get a sharper prompt only with his OK.
9. **Multiply** — only if he wants variants: other avatars/backgrounds as separate videos (subagents in parallel
   across videos is fine; never parallel inside one video's frame sequence).
10. **Clips** (`references/clips.md`): per shot or 4–5 s group, 480p, prompt from the action script and interaction
    notes in the **Seedance 2.5 block order** (`clips.md` → "Plantilla de bloques 2.5"), each reference with ONE role,
    start and end images as references only (no slots). Submit, save job IDs (one line each in `jobs.json`: model, settings, refs with role, prompt, cost, job ID, status), stop. Error or
    timeout → look the job up first; never resubmit blindly.
11. **QA** (`references/qa.md`) every clip like the user would; show each with flaw notes, in-point and proposed
    fix + cost. Topaz only after his OK.
12. **Edit** (`references/edit.md`): reference cut points, song on the beat, deliberate song/clip volume, on-screen
    text in his style (`reel-text-and-emojis`), voices on the mouths (`argentine-voices`), 1080x1920 30 fps.
13. **Deliver + save.** Run the delivery check in `qa.md`. Links, length, credits spent, flaws in one line each, beat
    checklist, state (borrador / revisado / aprobado) and what could NOT be verified (audio, continuous motion). Then (CLAUDE.md
    "Guardar el trabajo"): product README updates (every OK noted at the moment, with job_id), `projects/<product>/<date>_vNN/` (README with links, timeline.json, QA
    notes incl. regenerations per approved asset and why it worked/failed), run log + general rules in PROGRESS.md (create it if missing),
    HANDOFF.md when the session ends. The main session commits. Publishing only when he asks (`publish-reel`).

## Learning loop
Log every praise/correction/rejection/selection with his exact words in `feedback.jsonl`
(one JSON line: date, asset, his exact words, kind, lesson, scope); never invent the reason for a praise; one case is not a universal rule.
Turn every correction into a general rule (not product-specific) in the skill that owns it and in PROGRESS.md;
product-only facts go to `products/<product>/`. Feedback he gives once must not need repeating. Keep a per-shot-type
table of which model failed where ("Genjutsu struggles with X → try Seedance next time").

## Verification
Every frame matches its source composition; swapped elements consistent across all frames (product identical in
shape, size, print scale and position; same avatar and outfit; per-range backgrounds coherent); unswapped elements
faithful to the source; the competitor's physical interaction reproduced (connections, over/under, pre-actions);
no baked-in text; all 9:16; continuous-scene frames share room/lighting/subject; clips 480p, start/end images used as
references only (no slots); no blurred/smudged area; every result was shown with its flaws and nothing was regenerated
outside the approved plan without his OK. The upload widget was shown at most once, with min_files 1.
