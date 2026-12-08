# Clips (competitor-reel-swap step 10)

From our own runs (`knowledge/`).

## Which tool per shot
| Situation | Tool (480p always) |
|---|---|
| Realistic source, ≤2 changes (product ± avatar/background), motion stays | **Genjutsu** (`hf_mult_replace_object` / `hf_mult_motion_control`) — no frames; he often runs it free on the web (give him the guide video, what goes in each @image, the prompt) |
| Change people, hands, clothes or dialogue keeping the motion | **Seedance 2.5 edit** (`video_edit`) |
| Object with printed text (box, book spines, logo) | Genjutsu with a grey reference — Seedance edit keeps printed text as it was |
| New scene between our frames, unrealistic source, or our own idea | **MAGI** if it won't be worse (cheaper; MAGI-2 only comes in 1080p — the one allowed exception to 480p — and with start+end it forces the end frame and "teleports"), else **Seedance 2.5** `omni_reference` with the approved frame passed as a reference (no slots) |
| IP flags or 1:1 motion copy keeps failing | Kling 4.0 (never 3.0) or another model — only with the user's OK |
Only copy extremely realistic sources: Genjutsu copies the lack of realism too.

## Seedance 2.5 settings (from frames)
`model: "seedance_2_5"`, `mode: "omni_reference"`, `draft: true` (480p, ~3 cr/s, 12 cr per 4 s), `aspect_ratio: "9:16"`,
`generate_audio: false` (true when Seedance must speak — a 3-2-1 line, any dialogue: Seedance's Argentine voice is the
the only voice we use), `duration` = the fewest seconds
possible (min 4; ≤4.3 s shot → 4 s), (if Higgsfield answers that a preset applies, the item comes back `submission_failed` at no charge — resubmit passing
that preset id as `declined_preset_id`).
**No `start_image` / `end_image` slots** (forcing them gave glitches and morphing). Every image goes in `image_references` (job IDs) in **timeline order** (how the shot
starts = the approved frame, refs in order, how it should end), numbered the same way in the prompt ("Image 1 shows how
the shot starts…") and shown in that order in Higgsfield. 720p only for crowd scenes, with cost and his OK per clip. Never finalize a draft at 1080p (80 cr): Topaz 1080p
(3 cr per 4 s) after his OK. Check prices with the estimate tools before the plan.

## Video prompt (time-coded, from the action script)
```
Real-time iPhone video at natural speed, filmed on a real phone. <Camera line copied from the reference>.
[0-<t1> s] <beat 1, start state → end state>. [<t1>-<t2> s] IMPORTANT: <short gesture / key product moment, ≥0.8 s>. [...-4 s] <natural idle: breathing, small movements>.
<Interaction lines from step 2>. <Object permanence: what moves together, what is left>.
The <product> looks exactly like image <N> and keeps exactly the same shape, size, direction and position the whole video; it never turns or morphs. <Outfit line>. Image <N> shows how the shot should end (reference only).
The other references are only for the person and the product; ignore their backgrounds — the background comes from image 1 (how the shot starts).
Background people keep moving naturally. No warping, no glitches, no morphing. Real-time speed, no slow motion. Keep it subtitle-free, no logo or watermark.
```
- Camera: static reference → "Static phone camera, locked framing: no zoom, no push-in, no pan; same framing as the
  image 1 throughout." Never "slight handheld shake" with a static reference (it pushed in). Only add a move the
  reference has. Product-showing shots may get a slow camera move when the product README says so .
- Only write movements that are in the reference. Fill spare seconds with "stays still, just breathing", then trim
  (an added "bounce" made her jump). Never "everyone stays still" for background people (frozen look).
- Don't describe the product in prose; point to the image. Name all moving elements (water, steam from the exhaust,
  light glow — light turning on needs full-strength wording or it barely changes).
- Products in bags/boxes: "the bag stays a closed, zipped fabric bag the whole time; it never opens".
- Reuse a prompt that worked word for word; only add a fix line. Never redesign a working setup.

## Grouped shots (cheaper and more consistent)
Consecutive short shots in the same scene/light (each ≤2.5 s) go into ONE clip with hard cuts: groups of **4–5 s,
never 6 s+** (untested; try once with the user's OK); the
hook and shots ≥3 s stay solo. `image_references` = first shot's frame (Image 1), each later shot's first frame in order,
then the face sheet — no slots.
```
Multi-shot real-time iPhone video with <N-1> hard cuts, no transitions, no dissolves. <camera line>. Natural real-time speed, quick movements.
Shot 1 [0.0-1.0 s], starts exactly like image 1: <action>. HARD CUT.
Shot 2 [1.0-2.4 s], starts exactly like image 2: <action>. HARD CUT.
Same <people>, same <outfits>, same <product> in every shot. No text.
```
Cuts drift ±0.5 s → find real cuts with `tools/find_cuts.py --thresh 0.12` and set in-points (cut + ~0.05 s). One bad
sub-shot → propose redoing only that shot solo. Jump cuts inside a clip are fine; don't write "no cuts" when the
reference has them. Consecutive clips of one continuous take: the exact last frame of one is the start of the next.

## Seedance 2.5 edit (`video_edit`) on a competitor clip
Frame-by-frame analysis first. Prompt: "Edit @Video1. Replace <X> with <Y> from @Image N … Keep every hand movement,
the camera and the timing of @Video1 exactly the same. Real handheld phone footage. No warping, no glitches, no
watermark." (No ownership clause — it's not our video.) Known failures: one generation = one
shot (a reference with 2–3 cuts makes it invent an extra shot); reference clips under ~1.5 s fail (pad to 3 s); it
copies small details from the reference (a ring, a car logo) — remove them from the reference first, without leaving
any smudge in what we deliver; worse on timing past ~3 s; audio comes out muted.

## Removing the competitor's burned-in text
**Seedance 2.5 edit** (`video_edit`) on the source clip with "Remove all text" — e.g. "Edit @Video1. Remove all
on-screen text, captions, stickers and emojis. Keep everything else exactly the same: people, product, camera, timing.
Real handheld phone footage. No watermark." Cost goes in the plan. It does NOT change text printed on objects (for that,
Genjutsu). Never blur or inpaint; QA at zoom for any smudge before using it. Details in `cleaner`.

## Genjutsu (object replace)
Zero letters from the competitor or the scene (signs, labels, captions); our real brand marks (our own logo, licensed crests)
stay, passed in their clean reference and named in the prompt as part of our product.
Source video without on-screen text, trimmed to the part to recreate, scanned for brands. One reference per object,
same state and view as in the shot, plain mid-grey (#808080), realistic photo look ("Using the provided image, show only
the <object> exactly as it is… on a plain seamless mid-grey studio background"); optionally a second image of the
object in use (an approved frame) for size and position. Try grey-only first (0 cr of frames). Prompt:
"This is a real <setting> phone video. Make exactly these replacements and keep everything else identical: 1) <object>
→ the object in @image1 from <t> s … Real phone footage, natural light, no watermark." If something fails: a second
pass only for that. Results show up in show_generations.

## Block order for long Seedance 2.5 prompts
When a shot is complex, order the prompt in blocks (the time-coded prompt above goes in ACTION):
1. Camera line copied from the reference + "Single continuous clip" or the real cut plan. Format, seconds, real-time speed.
2. REFERENCES: what each Image N is and what to take from it (Image 1 = how the shot starts; product image = shape/print only,
   ignore its background; last image = how it should end, reference only).
3. TARGET OBJECT: the exact object, where it is, what is next to it, the product physics line.
4. ACTION: time-coded beats (first contact before any lift → movement → payoff → soft hold).
5. CONTACT: which hand grips what, what supports it, what moves together, "exactly ONE <x> is lifted".
6. LOCKS: same shape/size/print of the product, same outfit/room/light, natural motion, no warping/morphing/extra fingers.
7. REALISM + AUDIO: ordinary phone exposure; ONE audio choice (silent / handling sounds / the Argentine line); no captions or watermark.
Keep only the blocks the scene needs. Settings stay ours: 480p draft, 9:16, fewest seconds, references only (no slots) —
except MAGI, which does use the start/end slots.

## Uncertain responses
Timeout, odd error or no job ID → find the job (`show_generations` / by time and prompt) before any resubmission; a
duplicate spends credits twice. Never a "free" or automatic quality retry.
