---
name: nano-banana-2-1-prompting
description: "How to prompt Nano Banana 2.1 (Higgsfield model id nano_banana_2_1, Gemini image) for EVERY image generation or edit, since Nano Banana 2.1 is now the only image model we use: editing real phone frames with numbered reference images (remove a person, swap a person for our avatar, change the view outside the windows or the car interior, add small props), keeping camera, perspective and product shape identical, mask inpainting, settings (thinking high, 2k), phone-photo realism, failure modes and fixes. Use before writing any image prompt, frame, reference prep, edit or product shot."
---

# Nano Banana 2.1: prompting for frames and edits

Researched 1/12/2026 (sources at the end). `CLAUDE.md` wins on any conflict. Product physics comes from
`products/<slug>/README.md`; perspective rules from `knowledge/perspectiva-y-angulos.md`. Prompts always in English.

## 0. Settings (always)
| Param | Value | Why |
|---|---|---|
| model | `nano_banana_2_1` | Only image model now. |
| thinking_level | `high` | 2.1 has minimal / medium (default) / high. High = more reasoning before rendering: better spatial layout, multi-subject scenes, many references. It does NOT replace clear "keep" clauses (tests found the "nothing else" clauses did more work than the thinking level). |
| resolution | `2k` | 1k blurs small detail (print icons, faces at distance). 4k only if asked. |
| aspect_ratio | same as the base frame (9:16) | Set it explicitly; some API versions take the ratio from the last image if you don't. |
| image_references | as few as the job needs (usually 2-4; max 14) | Multi-reference quality drops as the count rises (MultiBanana benchmark, CVPR 2026). Google states consistency for up to ~4 characters and ~10 objects. |
| enable_web_search / enable_image_search | `false` | Our references are the truth; image search can pull in other products, brands or text. |
| seed | save it; reuse it for a one-change A/B | Isolates the effect of a prompt change. |
| is_inpaint + mask | only for a local fix (section 4) | Keeps pixels outside the region. |

Batch rule: 1 generation per round for video frames; 3-10 only to explore designs or the master image.

## 1. Core rules (with the why)
1. **Full sentences, not keyword lists.** Gemini is a language model that reads a brief; Google's guides say narrative
   description beats tag lists. Typical length: 80-200 words for an edit, 120-250 for a new frame. Longer is fine if every
   sentence is a fact the model needs; contradictions hurt more than length.
2. **Start with the operation verb**: Edit, Remove, Replace, Add, Change, Create (Google Cloud guide: "start with a strong
   verb that tells the model the primary operation").
3. **Number every reference and give it ONE job**, in upload order: "Image 1 is the scene to edit… Image 2 is the product
   master: copy only its shape, fabric and print… ignore its background." Always say what to IGNORE in each reference,
   or the model copies it (repo lesson: a "fake" reference passed "only for the level" was copied whole).
4. **Image 1 = the base scene to edit** (the real frame). It carries camera, lens, framing and light. Put it first and say
   "edit Image 1". Every other image is a source of one thing only.
5. **"Change only X" + an explicit keep-list.** Google: "be explicit about what to keep exactly the same". Name the
   things that tend to drift: camera position, lens, framing/crop, horizon angle, car interior, seat, the person's face,
   hair, every garment, the pillow's shape/size/print, props, light direction, colours. NB 2.1 has been seen changing
   clothes when asked only for a background: name every garment and prop that must stay.
6. **One change per pass.** Overloaded edits drift (repo: pillow + towel + people + outside in one pass → failed;
   separate passes worked). Order of passes: geometry/people → product → props → outside/light.
7. **Branch from the cleanest image, don't chain edits forever.** Each pass re-renders the whole image and adds loss
   (softer detail, colour shift, face drift). After ~3 passes on the same lineage, go back to the best clean version.
8. **Describe the result positively.** "an empty passenger seat with its grey fabric, stitching and seat belt visible"
   instead of "no person". Google: "empty street" instead of "no cars" (a "no X" can plant X). Keep short exclusions only
   for overlays: end with "No text, no logos, no watermark."
9. **Say where things are in IMAGE terms and car terms both**: "in the cup holder between the front seats, at the lower
   centre-left of the image". NB 2.1 sometimes swaps left/right; check placement on every output.
10. **Paste the product physics line** from the product README in every prompt that shows the product, plus the
    approved master image as a reference (CLAUDE.md rule).
11. **No brands, clubs or characters** in prompts (describe colours and shapes). Clothing always described.
12. **Never ask for a camera move inside a real photo** (zoom out, new angle, reframe, rotate the pillow). NB keeps the
    source geometry and invents the rest badly (repo v56/v57: no zoom-out and a giant arm). Start from a real frame that
    already has the right camera; if an object must rotate, rotate the reference in code first.

## 2. Identity, faces and product shape
- **Avatar swap:** Image 1 = scene; Image 2 = the avatar (one clean, well-lit, front-facing reference beats several mixed
  ones). Say: "Replace the woman in Image 1 with the woman from Image 2: her face, hair, skin tone and body build from Image 2;
  keep Image 1's pose, hand positions, gaze direction, clothing, scale in the frame, light and shadows." If the avatar's own
  outfit must stay (user-given avatar), say so and drop "clothing" from the Image 1 keep-list.
- **Product:** the model tends to copy the OLD shape already in the scene (repo v54/v55: all models kept the old pillow
  even when the prompt forbade it). Fixes, in order: (a) start from a frame where our pillow is already right and edit
  around it; (b) mask the old product region and inpaint with the master as reference; (c) describe the shape in
  geometry (letter G, where each end sits relative to the seat) and in what it is NOT; (d) say "same size relative to
  the seat as in Image 1".
- Repeat the identity lock ("same face as Image 2, unchanged") on every pass, not only the first.

## 3. Perspective and camera (see `knowledge/perspectiva-y-angulos.md`)
- One photo = one camera. When changing the outside view, the outside must tilt and vanish WITH the car: "the horizon is
  not level in the frame; it tilts by the same angle and direction as the window sills and roof line; posts, people and
  umbrellas lean by the same angle too."
- Keep horizon height at the photographer's eye level (seated in a car ≈ middle of the side window) and continuous across
  all windows.
- Outside light must match inside light (hard sun outside → sun patches and hard shadows inside).
- Lens words: "phone main camera (1x, ~26 mm equivalent)" unless the base frame is clearly 0.5x ultra-wide.

## 4. Mask inpainting (`is_inpaint` + mask)
- Use for local jobs: remove a person or object, add props in one spot, fix a hand. The mask protects everything outside.
- Mask a little larger than the object and include its **shadow, reflection and contact area** (seat dent, belt over the
  shoulder). Too tight = halo/leftover shadow; far too big = the model reinvents the seat.
- Prompt = what the masked area becomes + how it blends: "Inside the masked area, show … matching the surrounding fabric,
  lighting, grain and perspective of Image 1. Everything outside the mask stays unchanged."
- Without a mask, NB 2.1 still does "semantic masking" from text ("change only the …"); fine for small edits, but it
  re-renders the whole image, so check the unchanged parts too.
- Mask and doodle edits can drop part of the instruction: one change per masked pass.

## 5. Phone-photo realism
- Editing a real frame: realism is inherited. Ask to MATCH it: "match Image 1's phone-camera look exactly: same grain,
  sharpness, slight noise, colour balance and exposure, so the edit is invisible."
- New frame: "an ordinary, unposed photo taken by someone with a phone (main camera, 1x), natural daylight through the
  car windows, slightly uneven exposure, light sensor noise, real fabric texture and dust, slight handheld tilt." Real
  people: "natural skin texture, no retouching, no beauty filter".
- Avoid polish words: studio, cinematic, 8k, hyper-detailed, professional photography, bokeh-heavy, perfect.
- Tilt: real reels are often shot with the phone slightly rotated; if so, the whole image tilts together (section 3).

## 6. Template: edit of a real frame
```
Edit Image 1. Change only <one thing>.
Image 1 is the scene to edit: a real phone photo <short description>. Keep its camera position, lens, framing, crop,
horizon angle, car interior, seats, <person: face, hair, clothes, pose>, <product> and lighting exactly as they are.
Image 2 is <role>: use only its <shape/face/fabric/print>; ignore its background, people, light and any text.
Image 3 is <role>: use only <…>; ignore <…>.
The change: <precise, positive description of the result: what, where (image terms + car terms), size relative to
nearby things, material, how it touches/rests on what, light and shadows matching Image 1>.
<Product physics line from products/<slug>/README.md, if the product is visible.>
Match Image 1's phone-camera look: same grain, sharpness, colour and exposure. Everything else stays identical.
No text, no logos, no watermark.
```

## 7. Template: new frame
```
Create a vertical 9:16 photo that looks like an ordinary phone picture taken by <who> <where>.
Image 1 is <set/car reference>: use its <car model shape, interior colours, seat fabric>; ignore <…>.
Image 2 is our product master: copy its exact shape, size, fabric and print. <Product physics line.>
Image 3 is <avatar>: same face, hair and <clothes>.
Scene: <subject + action + where the product is and how the body touches it (from the competitor analysis)>.
Camera: phone main camera (1x), held at <height>, <slightly rotated / level>, <framing>; the outside view tilts and
recedes together with the car.
Light: <time of day>, <direction>, consistent inside and outside.
Look: unposed, natural skin texture, slight sensor noise, no studio lighting. No text, no logos, no watermark.
```

## 8. Examples (Travel pillow, car pillow)
**A. Remove the person, keep everything** (mask: the boy + his shadow on the seat, slightly larger)
```
Remove the young man sitting in the passenger seat of Image 1. Image 1 is the scene to edit: a real phone photo taken
from the open passenger door. Keep the camera position, lens, framing, horizon tilt, dashboard, windows, the outside view,
the seat belt and the cream G-shaped pillow exactly as they are, same size and position on the seat.
Inside the masked area, show the empty passenger seat: its grey fabric, seams and headrest continue naturally where his
body was, with the soft dent of the pillow on the cushion and no leftover shadow, hands or clothing. The seat belt hangs
in its normal resting position along the door pillar. Match Image 1's light, grain, sharpness and colour so the edit is
invisible. Everything outside the masked area stays unchanged. No text, no logos, no watermark.
```

**B. Add a mate and a thermos in the cup holder** (mask: the cup holder area between the front seats)
```
Add a mate gourd and a thermos to the cup holder of Image 1. Change nothing else.
Image 1 is the scene to edit: keep its camera, framing, horizon tilt, both seats, the woman (face, hair, clothes, pose)
and the cream G-shaped pillow exactly as they are.
Image 2 is the mate reference: use only its shape and colours; ignore its background and hand.
Image 3 is the thermos reference: use only its shape and colour; ignore its background and any text or logo on it.
In the front cup holder between the two front seats (lower centre-left of the image), the thermos stands upright in the
rear holder, about as tall as the gear lever, and the mate sits in the front holder with its metal straw leaning toward the
passenger seat. Both are seen from the same angle and with the same perspective as the console in Image 1, sit down
inside the holders (not floating), and catch the same window light, with small soft shadows on the console.
Match Image 1's phone-camera grain and colour. No text, no logos, no watermark.
```

**C. Change the view outside the windows** (no mask, or mask the window glass only)
```
Edit Image 1. Change only what is seen through the windows. Keep the car, interior, camera position, lens, framing,
the woman and the pillow exactly. Outside: a sunny Argentine beach-town seafront: a low stone wall, sand, sea and a few
people with striped umbrellas, far away. The phone was held slightly rotated, so the horizon is NOT level: it tilts by
the same angle and direction as the window sills and roof line; posts, people and umbrellas lean by the same angle.
The horizon sits at mid-window height and is one continuous line across all windows. Hard sunlight also falls inside:
bright patches on the dashboard and seat matching the sun direction outside. Same grain and colour as Image 1.
```

## 9. Failure modes and fixes
| Failure | Likely cause | Fix |
|---|---|---|
| Output almost identical to Image 1, edit missing | Vague change, keep-list stronger than the change | Lead with the verb and the one change; describe the end state concretely; use a mask |
| Things changed that we did not ask (clothes, props, seat colour) | NB re-renders the whole image | Name every garment/prop in the keep-list; use a mask; branch from the clean version |
| Old product shape copied / product redesigned | Scene already contains a product; shape is hard to describe | Section 2 fixes (start from a frame with our pillow, mask + master, geometry words) |
| Product duplicated (two pillows) | Product appears in two references | Only the master shows the product; remove/crop it from other references |
| Background or outside flat, level horizon in a tilted car | Two cameras in one photo | Section 3 wording; measure angles in QA |
| Asked to zoom out / new angle, got same framing or a broken car | NB keeps source geometry | Don't ask; start from a real frame with the right camera |
| Objects not rotated / moved | NB rarely moves or rotates objects | Rotate the reference in code, or mask and redraw that object |
| Left/right swapped | Known NB 2.1 quirk | Give image-terms + car-terms positions; check every output |
| Extra or missing arm/hand, hand with no arm | People edits, crowded refs | Mandatory anatomy QA (hand → shoulder); mask the hand area and fix in a separate pass |
| Face drifts from the avatar | Weak or multiple face refs, chained edits | One clean face ref; repeat the identity lock; branch back |
| Text, labels or brand marks appear | Text in a reference, words like "brand" | Clean the reference first (skill `cleaner`); end with "No text, no logos, no watermark" |
| Soft/waxy/over-smooth look | Too many passes, 1k, polish words | 2k; fewer passes; "match Image 1's grain"; drop polish words |
| Mask halo or leftover shadow | Mask too tight | Grow the mask to include shadow and contact area |
| Wrong aspect ratio | Ratio taken from a reference | Set aspect_ratio explicitly |

## 10. Nano Banana 2.1 vs GPT Image (for reading old notes)
- Old notes say "GPT Image 2.6 for inserting/replacing odd-shaped products, zooming out, moving/rotating objects".
  With NB 2.1 as the only model, use the workarounds above (mask, start from the right frame, rotate references in code).
- GPT Image preferred labeled blocks (Scene / Subject / Constraints) and changed fewer pixels outside the edit in some
  tests; NB prefers a narrative brief, is better at phone-photo realism and multi-reference scenes, but re-renders more
  of the image, so the keep-list and mask matter more.

## 11. QA before showing (CLAUDE.md: very strict with frames)
Subagent with zoom: anatomy (every hand to its shoulder), product shape vs master (G, gap, no piping, icon size), keep-list
items unchanged (compare side by side with Image 1), perspective angles measured in pixels, left/right placement, text or
logos, grain/sharpness match. List every flaw; never call a frame "usable" with flaws.

## Sources (accessed 1/12/2026; ai.google.dev and deepmind.google could not be opened from this container, so their
content comes from search snippets)
- Google Cloud blog, "Ultimate prompting guide for Nano Banana" (2025, updated 2026):
  https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
- Google AI for Developers, "Nano Banana image generation" (prompting strategies, thinking levels, NB 2.1 model id):
  https://ai.google.dev/gemini-api/docs/image-generation
- Google Developers Blog, "How to prompt Gemini 2.5 Flash Image Generation for the best results" (Aug 2025; semantic
  masking example "change only the blue sofa…"):
  https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/
- Vertex AI, "Gemini image generation best practices" and "limitations":
  https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-best-practices
  https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-limitations
- Google DeepMind, Nano Banana prompt guide: https://deepmind.google/models/gemini-image/prompt-guide/
- Google blog, "7 tips to get the most out of Nano Banana Pro" (Nov 2025):
  https://blog.google/products/gemini/prompting-tips-nano-banana-pro/
- Google AI (dev.to), "Getting the most out of Nano Banana 2" (Mar 2026): https://dev.to/googleai/getting-the-most-out-of-nano-banana-2-502k
- Android Authority, NB 2.1 launch (Oct 6, 2026): https://www.androidauthority.com/google-launches-nano-banana-2-1-3719823/
- fal.ai, "How to use Nano Banana 2.1" (2026; refs by position, 4 characters / 10 objects, left-right swap):
  https://fal.ai/learn/tools/how-to-use-nano-banana-2-1
- Morphic, "Nano Banana 2.1 complete prompt guide" (Oct 2026; thinking levels, mask and sketch edits):
  https://morphic.com/resources/how-to/nano-banana-2-1-guide
- Atlas Cloud, "Nano Banana 2.1 halves the price and changes how you prompt" (Oct 2026; medium default, "nothing else"
  clauses): https://www.atlascloud.ai/blog/tips/nano-banana-2.1-whats-new
- Atlas Cloud, "Nano Banana 2.1 can restyle a real room and leave the windows where they are" (2026):
  https://www.atlascloud.ai/blog/tips/nano-banana-interior-design
- Higgsfield, Nano Banana 2.1 intro: https://higgsfield.ai/nano-banana-2-1-intro ; Nano Banana Pro inpaint:
  https://higgsfield.ai/blog/Top-Editing-Tool-in-2025-Nano-Banana-Pro-Inpaint
- Picsart, "GPT Image 2.6 Sunburst vs Nano Banana 2.1" (2026; NB changed clothes on a background-only edit):
  https://picsart.com/blog/gpt-image-2-6-sunburst-vs-nano-banana-2-1/
- visiomake, "GPT Image 2.5 vs Nano Banana Pro: render editing test" (2026; pixel drift outside the edit):
  https://visiomake.com/en/blog/gpt-image-2-5-render-editing-test
- MultiBanana benchmark (arXiv 2511.22989, CVPR 2026; quality drops as references increase): https://arxiv.org/abs/2511.22989v1
- gptimg.co, "Why is Nano Banana image quality bad" (Apr 2026; generation loss from chained edits):
  https://gptimg.co/blog/why-nano-banana-image-quality-bad
- Repo: `knowledge/` (v54-v59 pillow tests, NB doesn't rotate/move objects),
  `knowledge/perspectiva-y-angulos.md` (30/11).
