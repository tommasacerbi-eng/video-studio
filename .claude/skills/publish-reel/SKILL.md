---
name: publish-reel
description: "Publish a finished reel on Instagram, TikTok and/or the Facebook page via Chrome, for any of the user's brands: file under 10 MB, Instagram strictly vertical 9:16, TikTok cover = the video's first frame, FB-only in Business Suite, captions and CTA rules, scheduling and reposts. Use only when the user explicitly asks to post, schedule or repost a reel."
---

# Publish a reel

Our own posting routine (Chrome connector). `CLAUDE.md` wins on any conflict.

## Before anything
- Publish **only when he explicitly asks**, and from the **main conversation** (subagents get publish/delete clicks
  blocked).
- Check which account Chrome is logged into on each platform (it happened to us: TikTok Studio was logged into another brand) before
  uploading. Wrong account → stop and tell him.
- Never type passwords, CBU or bank data. Don't delete or block anyone. Don't answer Instagram DMs unless
  asked (an auto-reply tool may be handling them).
- Platforms: **Instagram + TikTok + Facebook for every brand.** If a brand is missing an account
  tell him and give him the steps to open it (one real email per brand, never temp-mail ;
  max 1 new account per platform every 24 h). Creating accounts is his task on his phone; we don't post to the wrong account.
- A new account's first day: max 2 posts. Never post a weak reel to fill a slot — skipping beats a filler.

## 0. Prepare the files
- Chrome uploads max ~10.4 MB. Re-encode a copy under 10 MB (also strips metadata, required on TikTok/YouTube for
  reposts):
  `ffmpeg -i in.mp4 -map_metadata -1 -c:v libx264 -crf 23 -preset medium -maxrate 5M -bufsize 10M -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart <name>_post.mp4`
- Confirm 1080x1920 (9:16) with ffprobe.
- First frame for the TikTok cover:
  `ffmpeg -ss 0 -i <name>_post.mp4 -frames:v 1 -q:v 2 <name>_frame0.jpg`

## Captions and CTA
- Short, Argentine Spanish, voseo, emojis.
- Comment-word CTA in every caption: `Comentá "<PALABRA>" si querés más info` . Prefer "para el link"
  phrasing over "si querés uno" in captions when it could read as free. When a reel goes viral, offer to change its
  caption to the shop link.
- Example that worked for a football-fan product: line 1 "Mandáselo a ese amigo que se lo merece" + emojis; 1–2 lines of
  hook copy; the CTA; few hashtags.
- Links: the link lives in the bio. TikTok captions without a link; TikTok replies say "está en la bio".
- "Link en bio" inside the video: only in "corran, no caminen" and reply videos; in every other reel, the comment CTA.
- Reply videos (post when a viral hits 50k–100k): answer a "¿Dónde lo consigo?" comment, pin it.

## 1. Instagram (instagram.com)
1. Create → Post → upload into the hidden file input with file_upload.
2. Crop: open the crop menu (bottom-left icon) and pick **9:16** explicitly ("Original" didn't stick once and the reel
   went out square). Take a screenshot and confirm the preview is vertical before Next. **Never square.**
3. Next → Edit: keep "Sound on" → Next.
4. Caption: click the caption box and type it. Close hashtag suggestions by clicking the account name header, never
   Escape (opens the discard dialog). Check the text with JS (`[contenteditable="true"]`.innerText).
5. "Add AI label": **NEVER add the AI label — keep it OFF** (user rule, same on TikTok and FB). Check it's off before sharing.
6. Share. Wait for "Your reel has been shared". Get the link from the profile's reels tab.

## 2. TikTok (tiktok.com/tiktokstudio/upload)
1. Upload with file_upload into the hidden file input.
2. Description: click it, ctrl+a, Delete, type the caption.
3. **Cover = first frame, ALWAYS** (the default cover can be a blank green frame): Portada → "Editar portada" →
   "Cargar portada" (file input) → upload `<name>_frame0.jpg` → click the uploaded thumbnail so it's selected →
   "Guardar" (the dialog is taller than the screen; click it with JS: the dialog's button whose text is "Guardar").
   Check the cover preview shows the first frame.
4. "Contenido generado por IA" (in "Más opciones"/"Configuración avanzada"): leave it **OFF**.
5. Check the description with JS, then Publicar ("Ahora", "Todo el mundo"). "Contenido en revisión" is normal.

## 3. Facebook page (business.facebook.com/latest/reels_composer)
1. Before clicking "Añadir vídeo", patch the file input so it stays in the DOM:
   `const o=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'){if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}return;}return o.apply(this,arguments)}`
   Then click "Añadir vídeo", find the file input and file_upload.
2. "Publicar en": uncheck the Instagram account so only the Facebook page posts (when IG was posted separately).
3. If an AI-content label option appears, leave it **OFF**.
4. Type the caption in the reel text box → Siguiente → Siguiente → Compartir. "Se está procesando el reel" = done.

## Scheduling and rhythm
- Schedule natively (Meta Business Suite for IG+FB, TikTok's own scheduler), not with Claude reminders.
- Posting times matter little on IG/FB. Look at the account's own insights for its best hours. Space posts ≥1 h.

## Reposts (0 credits)
For a reel with ~500k+ views: repost the same video after 5–6 new posts, then every 10–15 posts; stop after 3 flops
in a row (or pause ~30 posts). Variations without new footage: change only the music, or only the hook text, or the
emojis, or swap first/second halves between two virals. Always strip metadata (`-map_metadata -1`). New accounts keep
posts unique during the first ~2 weeks.

## After
- Close your tabs.
- Write a PUBLISHED line (platform, link, status, date/time) in the project README and the run log (`PROGRESS.md`).
- Tell him in one short Spanish message: link per platform and status.

## Deleting old posts
Permanent: only when he explicitly asks, and confirm it's the right post (caption + date) first. If the permission
system blocks the delete click, tell him and let him delete it himself.
