---
name: market-niche-research
description: "MANDATORY first step for EVERY new product (before any frame or video): deep, extensive research of the niche. Research how to sell a product that is ALREADY chosen: likely buyers, who watches vs buys vs receives, audience language, objections, competitor hooks, actions, settings, sounds (the real song), B-roll ideas and a first test plan — from competitor accounts, videos and comments. Also variant discovery (same product, new design for a passionate audience) via Reddit. Use when the user asks to research a product's market, audience, competitors' content, comments, sounds or hooks, or wants variant ideas. Deciding WHETHER to sell a product is product-and-testing."
---

# Market / niche research (chosen product)

Nuestra forma de investigar un nicho antes de hacer videos (mercado: Argentina; las cuentas de referencia suelen ser de EE.UU.).

## Regla: obligatorio en cada producto nuevo
Cada vez que arrancamos un producto nuevo, ANTES de cualquier frame o video, se hace esta investigación profunda y extensa del
nicho (con un subagente), y se le muestra el informe. Tiene que cubrir sí o sí:
- **Jerga y forma de hablar del nicho** (palabras, frases, chistes internos, emojis que usan), en inglés de la fuente y su
  versión argentina para el texto en pantalla.
- **Qué les gusta y qué no** (estética, valores, referentes, cuentas que siguen, qué odian).
- **Por qué comprarían nuestro producto y por qué NO** (motivos, objeciones, precio, confianza, regalo vs uso propio).
- **Música:** qué escucha el nicho y qué canciones/géneros van bien con él (en Argentina primero), y **qué canciones
  usan los competidores** en sus reels que funcionan (la canción real, no "original audio").
- **Competidores:** qué hacen, qué hooks, qué les funciona (views), qué comentan sus seguidores.
Guardarlo en `products/<slug>/research-<fecha>.md` y resumir lo clave en `products/<slug>/README.md`.

## Rules
- Research is separate from product approval: don't restart the "should we sell it" question unless he asks.
- Competitors: his 3 accounts, or Claude proposes 3 by searching the product name in English (IG first, then TikTok) for his
  approval. **Never scroll the For You feed.** Download reels with yt-dlp in the Higgsfield sandbox; if it fails, he sends the videos.
- Inspect accessible videos and comments yourself; don't make him gather and count. Say when audio or comments couldn't
  be accessed. A caption or thumbnail does not prove the video was watched.
- Record per source: URL, post date, date checked, actual product, sample basis, metric used ("top" needs a metric; pinned
  and newest are not "most viewed"), what could be observed.
- Keep labelled: **what he said / what was observed / Claude's hypothesis / unknown.** No invented counts, market sizes,
  sales or saturation thresholds; exact phrase counts ≠ grouped themes.

## Deliver
1. Buyer profile (ICP): who cares, why, buying occasion (gift dates in Argentina: Día de la Madre/Padre, Navidad, Reyes…),
   objections, evidence. Separate **viewer / purchaser / recipient**. "Creator avatar" (on camera) ≠ "customer avatar" (buyer).
   Don't infer country, age or income from looks.
2. Creator direction: clothing, grooming, behaviour, setting for this product and action — ordinary, candid, Argentine
   details; hands-only may work.
3. Audience language (in their words) and Argentine versions for on-screen text (`reel-text-and-emojis`).
4. Hooks, actions, settings, B-roll seen, with links; opening frame, spoken/written hook, ending, reactions.
5. Sounds: the real track (not "original audio by @x"); mark uncertain IDs; popularity, fit and availability separate;
   Argentine/Spanish music preference.
6. Concepts tied to an observed organic format: source pattern → what changes for our product → why viewers keep
   watching → how the product pays off the opening. Untested until posted.
7. First test (1-2 reels/day rhythm from `product-and-testing`).

## Variants
Reddit as the main source of passionate communities, spending reports and product requests; then check the exact
product–audience pair on IG/TikTok/stores. Separate passion, purchase intent, reported purchases, gaps, doubts. Say what stays
the same and what changes in the design. "Appears under-served in the searches checked", never "untapped". A store listing
proves neither success nor saturation. Demonstrated organic precedent in the category beats aesthetic fit.

## Numbers
Log real numbers per reel in `products/<slug>/resultados.csv` (`templates/resultados.csv`). No invented benchmarks.

Save the report in `products/<slug>/research-<date>.md` with all links.
