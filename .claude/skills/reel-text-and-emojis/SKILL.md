---
name: reel-text-and-emojis
description: "Write and place on-screen text on a reel in the user's style — white letters with a thick black outline (Metropolis 500), Argentine Spanish slang, big real iOS emojis in every text block, loop texts. Use whenever Claude adds or changes text or emojis on any video (edit step of competitor-reel-swap, text swaps, reply videos, reposts)."
---

# Reel text and emojis

Our own text style. Claude does the full edit, including text.

## Fixed rules
- **Style:** white fill, thick black outline, like his published videos. **Metropolis 500** by default, same size
  and outline as the brand's published reels — don't switch fonts per video. Ask once if a brand should get its own font.
- **Every text block carries emojis**, and they are **real iOS (Apple) emojis, big** — never Noto/Google/Twemoji or a
  system font, never scaled down to the text height.
- **Argentine Spanish**: voseo and local slang ("Jodaaa" instead of "Es broma", "CORRAN", "boludeces", "re").
  Interpret the idea; don't translate English hooks word for word.
- No health/safety claims we can't prove ("recomendado por veterinarios", "le salvó la vida").
- **Text ALWAYS in the same place ("que el texto vaya siempre en el mismo lugar, un poco más abajo"):**
  every text block of every reel (hook, middle, CTA) uses the SAME fixed position from "Fixed style numbers" below —
  never move it per block or per video, never push it to the very top. If it would cover a face or the product in one
  shot, tell him instead of moving it. Short (one to three lines), changes 3–4 times (one per part). Keep it away from
  the Instagram buttons on the right and the caption area at the bottom.
- Show him the wording, timings and emojis before rendering when it's new copy (unless he said to act on his own).

## Fixed style numbers (1080x1920)
- Font: Metropolis 500 — `npm pack @fontsource/metropolis` → `files/metropolis-latin-500-normal.woff` (PIL reads .woff).
- 78 px, white, black outline `stroke_width=6`.
- **Fixed position:** baselines **y=430, 510, 590** (line 1, 2, 3; 80 px apart so the 👸 crown doesn't touch the
  line above). Same y for every block and every video. A 1-line block uses y=430; 2 lines 430/510; 3 lines 430/510/590.
  Prefer 2 lines; use 3 instead of shrinking the font when a line is too long. (y=265/340 was too high.)
- Emojis 92 px (96 px when placed beside the user's own text), right after the last word of line 2, 10 px gap,
  6 px between emojis. Line 2 + emojis centred together as one block. Shrink the font automatically if a line is over
  1000 px wide.

## iOS emoji images
- `npm pack apple-color-emoji@1.0.1` in a new empty folder → `package/images/` (96x96 PNG, transparent).
- File name = UTF-16 code units in lowercase hex joined by hyphens, variation selectors removed:
  `b=e.replace('️','').encode('utf-16-be'); '-'.join(b[i:i+2].hex() for i in range(0,len(b),2))`.
  Examples: 😱 d83d-de31, 😉 d83d-de09, 🔗 d83d-dd17, 😅 d83d-de05, 🚗 d83d-de97, 😳 d83d-de33, 🎁 d83c-df81,
  🔥 d83d-dd25, 👀 d83d-dc40, 👆 d83d-dc46, 🤮 d83e-dd2e, 🤩 d83e-dd29, 😴 d83d-de34.
- Newer emojis missing there (🥹🥰🥺🫣❤️‍🩹🩷): `emoji-datasource-apple` (64 px) — say it was upscaled. GitHub release
  downloads of Apple emoji fonts are usually blocked; don't rely on them.

## Render (PIL → transparent 1080x1920 PNG → ffmpeg overlay)
```python
from PIL import Image, ImageDraw, ImageFont
F = "<path>/metropolis-latin-500-normal.woff"; E = "<path>/package/images/"
def code(e):
    b = e.replace('️', '').encode('utf-16-be'); return '-'.join(b[i:i+2].hex() for i in range(0, len(b), 2))
def overlay(l1, l2, emojis, out, size=78, stroke=6, es=92):
    im = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(F, size)
    while max(f.getlength(l1), f.getlength(l2) + len(emojis) * (es + 6)) > 1000: size -= 2; f = ImageFont.truetype(F, size)
    Y1, Y2 = 430, 510  # fixed position: always these baselines
    d.text((540, Y1), l1, font=f, fill="white", anchor="ms", stroke_width=stroke, stroke_fill="black")
    w2 = f.getlength(l2); tot = w2 + (len(emojis) * (es + 6) + 6 if emojis else 0); x0 = 540 - tot / 2
    d.text((x0, Y2), l2, font=f, fill="white", anchor="ls", stroke_width=stroke, stroke_fill="black")
    x = x0 + w2 + 10
    for e in emojis:
        em = Image.open(E + code(e) + ".png").convert("RGBA").resize((es, es), Image.LANCZOS)
        im.alpha_composite(em, (int(x), Y2 - es + 14)); x += es + 6
    im.save(out)
```
Overlay only for its seconds: `-loop 1 -i text.png` … `[v][N:v]overlay=0:0:enable='between(t,A,B)'`. Use TIME (`t`),
not `between(n,…)`: with looped images `n` can drift ~16 frames; for frame-exact sync use t = (frame ± 0.5)/fps. Encode libx264 CRF 16–18, yuv420p, 30 fps, `-c:a copy` when only text changes,
+faststart.

## Emojis on the user's own text
He often leaves a dot where each emoji goes (his editor can't show them). Find dots with numpy (5x5 centre > 225 and
≥12 brighter than the outline around it, per frame), remove each with
`delogo=x=DOTX-10:y=DOTY-10:w=21:h=21:enable='between(n,A,B)'` (a tiny dot only — check the crop shows no smudge), then
overlay the emoji ~8 px after the last word, centre ~8 px below the line's centre. Change only the emojis; don't
reword or restyle his text.

## Text formulas that worked
- 151-reel study: "La idea 🤮" (0–3 s) → "Vs…" (3–4.8 s) → "El producto final 🤩" (from the reveal) → 'Comentá
  "<PALABRA>"…' from the middle, over the product working (78/95 viral reels asked for a comment word).
- Fan-product hook (football example): "NO LE MUESTRES esto a un" / "hincha de <club>" + emoji; "<Hinchas>," / "CORRAN al súper 😱";
  payoff "Jodaaa, solo lo" / "vendemos nosotros 😉🔗".
- **Loop ending (worked for a fan product):** loop the final product shot (only the clip loops, the song keeps playing) — 1st loop
  `Comentá "<CLUB>" si querés uno` + emoji, 2nd loop `Enlace del producto en nuestro perfil 👆🔗`.
- Contrast reels "lo que creen que vendemos vs lo que vendemos": what they think first, it leaves, "Vs…" appears, and
  what we sell appears when the design  shows.
- Reply videos: "Link en bio" big in the MIDDLE of the screen for the last 3–4 s, with emoji.

## CTA on screen
- **"Link en bio" on screen only in two reel types:** "<fans>, CORRAN, no caminen" (end of the reel) and reply videos.
- **Every other reel: the comment CTA** ('Comentá "<PALABRA>"…' from the middle, over the product working).
- The link itself lives in the bio.
- Text-only variants of a viral (cheap reposts): change one thing — the hook wording, or one emoji vs two.

## Check before sending
Check the text baseline is at the fixed y (430/510/590) in every block. Crop the text area of one frame of the new video next to a published video of the same brand: font, size, outline,
emoji size and position must match. Every block has emojis, all iOS, sharp, no dot or smudge left, no overlap with
text, inside the safe area. Duration unchanged. Say if any emoji came from the 64 px set.

## Formato meme "X dice… / Yo" 
- La frase de la otra persona arriba ENTRE COMILLAS y "Yo:" (CON dos puntos) en el medio del video (o un poco arriba al costado, según el video). Los dos en pantalla AL MISMO TIEMPO, nunca uno después del otro.

- si se achica la letra, el borde negro se achica en la misma proporción (7 px con 88 px → 5 px con 66 px). Si no, se ve "taaan grueso" (usuario).

- el CTA va del MISMO tamaño que el resto del texto del reel. El texto principal (POV, etc.) NO se mueve en medio del video: siempre en la misma posición, aunque roce caras.
