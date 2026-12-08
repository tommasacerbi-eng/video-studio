---
name: cleaner
description: "Clean up screenshotted images for repurposing: recreate the exact same image with gpt_image_2 while stripping ALL overlays (text, captions, emojis, UI icons, account bars, watermarks) and fixing motion blur from screenshotted video frames. Use whenever the user says \"clean this image up\", \"clean up\", \"remove the overlays/text/watermark\", or uploads screenshots of reels/TikToks/ads they want as clean frames."
---

# Clean Up

"Clean an image up" means one thing: redo the EXACT same image, but with every
type of overlay removed and any screenshot artifacts fixed, so the frame can be
repurposed (as a reference, a start frame, or an asset). The image content -
subject, pose, setting, lighting, colors, framing - stays identical. Nothing
gets reinterpreted or restyled.

## What gets removed

Enumerate what is actually visible in THIS image - never a generic list. Typical
offenders on reel/TikTok/ad screenshots:
- Hook/caption text and emojis burned into the frame
- Platform UI: mute/speaker icons, progress bars, like/share buttons
- Account rows: profile picture, handle, Follow button
- Audio credit lines, comment CTAs ("Comment X to get it"), link stickers
- Watermarks and logos
- Motion blur from screenshotting a moving video frame - reconstruct the
  subject sharp and crisp, as if the frame were captured cleanly

Natural photographic depth-of-field is NOT an artifact - leave it alone.

## Generation settings - always

- Model: gpt_image_2
- aspect_ratio: 9:16 (always, regardless of the input's shape)
- resolution: 2k
- The source screenshot is the only reference (role image_references), unless
  extra edits need more refs (see below)

## The prompt structure (proven - keep this shape)

> Clean up the reference image by removing every overlay element: [enumerate
> each visible overlay specifically - the text caption, the emoji, the mute
> icon in the top corner, the account name row with profile picture and Follow
> button, the audio credit line, the comment call-to-action at the bottom,
> etc.]. Reconstruct the scene naturally behind the removed elements. [If the
> frame has motion blur: Render the subject sharp and in focus, removing the
> motion blur from the captured video frame.] Keep everything else
> pixel-identical: [one or two sentences describing the subject, clothing,
> setting, and lighting exactly as they appear], same framing and colors.
> photorealistic, no text overlays, no UI elements, no watermarks.

Why the shape matters: enumerating the specific overlays tells the model what
to touch; the "pixel-identical" clause with a concrete scene description locks
everything else down. Skipping either half is what causes drift.

## Media intake

Screenshots live on the user's device, so they enter through media_upload_widget
(type image, multiple enabled, min_files 1) - call it once when the user's
images have no confirmed media_id yet. Images already in Higgsfield (media_ids
or job_ids from this session) are reused directly, no re-upload.

## Multiple screenshots

Each screenshot is its own job - one generation per image, each with its own
enumerated-overlay prompt written from looking at THAT image. Never batch
several screenshots into one generation. For 2+ images use generate_image_batch
(indexes matching the user's numbering), wait with jobs_wait, and present all
results with one show_generation_by_ids call. Different screenshots may need
different work - one may be clean-up only, another may also carry a requested
edit - handle each per its own instructions.

## Optional extra edits - only when asked

If the user requests more than clean-up IN THE SAME MESSAGE (swap the avatar,
swap the product, change the background), fold that edit into the same
generation: add the needed reference images (e.g. the user's locked master
product refs - a real product is never invented, always anchored to its real
reference photo) and extend the prompt with the swap while keeping the
pixel-identical lock on everything not being changed. If the user asked only
for clean-up, deliver the cleaned image and stop - do not offer swaps.

## When the model keeps hallucinating

If a region refuses to come out clean after a regeneration attempt (e.g. the
model keeps re-inventing a background), stop burning generations on prompt
tweaks. Go deterministic: remove_background to cut the subject out, then
composite onto the intended backdrop with ImageMagick in sandbox_exec, and
verify pixels (corner sampling) rather than eyeballing. Generative edits drift;
pixel operations don't.

## Delivery

Show a single result with job_display; show a multi-image set with one
show_generation_by_ids call ordered by the user's numbering. Name what was
removed in one line per image so the user can spot anything missed.

## Verification

Before presenting: no text or UI remnants anywhere in the frame, subject and
scene match the source exactly, motion blur resolved to sharp where it existed,
9:16, and nothing invented that was not in the original scene.