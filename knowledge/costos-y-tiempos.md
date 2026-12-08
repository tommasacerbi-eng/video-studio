# Costos y tiempos (Higgsfield, dic 2026 — verificá precios con las herramientas `estimate_*` antes de cada plan)

## Por paso
| Paso | Modelo / ajuste | Costo aprox. |
|---|---|---|
| Imagen (frame, referencia, maestra) | Nano Banana 2.1, thinking high, 2k, 9:16, count 1 | ~2 cr (1k ~1,5 cr) |
| Clip desde frames | Seedance 2.5 `omni_reference`, 480p draft | ~3 cr/s → 4 s 12 · 5 s 15 · 6 s 18 · 7 s 21 cr |
| Editar un video existente | Seedance 2.5 `video_edit`, 480p | ~14 cr por 4 s |
| Sacar texto de un video de referencia | Seedance 2.5 edit "remove all text" | ~14 cr |
| Clip con frame de inicio y final forzados | MAGI-2 (solo sale 1080p) | ~2,5 cr/s (5 s = 12,5 cr) |
| Reemplazo de objeto / motion control | Genjutsu, 480p | varía; en la web a veces hay generaciones gratis |
| Upscale (solo después de aprobar el clip) | Topaz 1080p | ~3 cr por 4 s |
| Voz | La genera Seedance dentro del clip (`generate_audio: true`) | incluida en el clip |
| **Evitar:** terminar un draft de Seedance a 1080p | — | 80 cr (vs 3 cr con Topaz) |

## Por reel
- Objetivo: **50–100 cr por reel terminado**.
- Hook corto copiado del competidor (2-5 s): ~6–10 imágenes (~15–20 cr) + limpiar texto (~14 cr) + clip (~12–15 cr) ≈ 45 cr.
- 3-2-1: 2 frames (~4 cr) + clip 6–7 s (18–21 cr) ≈ 25 cr.
- Agrupar tomas cortas de la misma escena en UN clip de 4–5 s con cortes duros: en un caso 21 cr en vez de 60.

## Lo caro que nos pasó (para no repetir)
- Un producto de forma rara (almohadón en "G"): **>60 versiones, ~205 cr y ~10 h** en 2 frames, por no analizar la física
  del competidor antes, cambiar de modelo a mitad de camino y meter varios cambios por edición.
- Regenerar una referencia que ya existía: 9 imágenes, ~18 cr tirados.
- `outpaint_image` para alejar la cámara: no aleja (créditos perdidos).

## Tiempos
- Imagen: 1-3 min → esperar una vez (`jobs_wait` corto) y mostrar.
- Video: varios minutos → mandar, guardar el ID y parar. Revisar cuando el usuario diga "report outputs" (o similar).
- Sandbox: trabajos de >60 s en background.
