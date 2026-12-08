---
name: recrear-hook-competidor
description: The proven end-to-end recipe (approved 5/12 by the user: "me parecieron increíbles") to recreate a competitor's short HOOK (2-5 s) for one of our products: download the reel, take the exact competitor frames, build start/help frames in passes with Nano Banana 2.1 (product fabric → faces → clothes), clean the competitor video's on-screen text with Seedance 2.5 edit, generate the clip with Seedance 2.5 omni using frames + avatar sheets + the clean video as motion guide, then trim it in the edit so the action lines up with the competitor. Use whenever the user sends a competitor reel/hook to copy ("copiá este", "hacé este hook", "also make this one"), or asks to recreate hooks for any product.
---

# Recrear un hook del competidor (receta aprobada 5/12)

Caso real: Travel pillow, hooks H1–H7 (`projects/<producto>/hooks-guardados-2026-12-04/`). El usuario: "LITERALMENTE QUEDÓ perfecto, increíble" (H4) y "me parecieron increíbles" (los 6). Todo lo de abajo salió de ahí.
Archivos de ejemplo para copiar: `clips-plan/H4-resultado.md` (prompt de clip que salió perfecto), `clips-plan/RESUMEN.md` (lecciones), `v4-avatares-playa/README.md` (prompts de frames), `knowledge/aprendizajes-frames.md`.

## 0. Antes de empezar
- Quiz corto (AskUserQuestion): avatares (rotar entre hooks para no saturar), ropa del ICP, tope de créditos. Repetir en una línea.
- Avatares: hojas aprobadas sobre gris (cuerpo entero + cara + 3/4), vestidos como el comprador real (travel pillow: argentinos yendo a la playa, gorro/piluso, anteojos en la cabeza). Rotarlos entre hooks.

## 1. Bajar el reel y sacar los cuadros (0 cr)
- Sandbox de Higgsfield: `yt-dlp -o "<code>.%(ext)s" https://www.instagram.com/p/<code>/` (el contenedor no llega a IG).
- Subir el mp4 a Higgsfield (`media_upload` → `curl -f -X PUT -H 'Content-Type: video/mp4' -H 'If-None-Match: *' --upload-file … '<url>'` en el MISMO comando → `media_confirm`). Desde el contenedor también se puede hacer el PUT a upload.higgsfield.ai.
- Hoja de cuadros cada 0,05–0,25 s; ubicar el corte del hook. Frame de inicio = primer cuadro real; frame de ayuda = el momento clave (golpe, empujón, mirada a cámara). Subir esos cuadros.
- Análisis cuadro por cuadro (`clips-plan/H#-clip.md`): cámara, qué hace cada persona por segundo, quién toca qué, causa → efecto, diálogo (faster-whisper), texto en pantalla.

## 2. Frames por pasadas (NB 2.1, high, 2k, 9:16, count 1; ~2 cr c/u)
Siempre Image 1 = cuadro del competidor (o el frame anterior aprobado). Un cambio por pasada:
1. **Producto/materiales:** solo la tela del producto (recorte de la tela de la maestra como Image 2, "copy only the fabric color and print", listar los íconos permitidos). Si el hook no tiene producto: cuero/auto + sacar texto.
2. **Invierno → verano** (si hace falta) en pasada aparte: "change only what is seen outside, same horizon and perspective".
3. **Caras + pelo + gorros + reacción** de los avatares ("nothing else moves"; para la ayuda, el inicio nuevo como Image 2 "copy only faces, hair, hats; ignore poses").
4. **Ropa** con Image 1 sola, prenda por prenda, repitiendo la expresión.
Reglas que salvaron frames:
- Abrir con "The most important thing to keep is the pillow" + recorrido completo con medidas del cuerpo (si no, lo achica).
- Si la forma del producto generado no es fiel, **encuadrar como el competidor para que parte del producto quede fuera de cuadro** (H2: "continues to the left… goes off the left edge").
- Reacciones genuinas: describir músculos de la cara + causa + "Not wide-eyed, not surprised, no open 'o' mouth". Dormidos: "jaw loose, lips slightly parted, no smile".
- Brazo/mano: pasada solo de ese brazo con el cuadro competidor como Image 2; anclar la altura con dos cosas del fondo, nunca "above <objeto>".
- NB 2.1 no cambia un estampado ya dibujado: si el color está mal, rehacer desde el cuadro competidor (tela primero).
- No pasar otro frame de la misma escena como referencia de forma: repetir el prompt de texto que funcionó.
- QA con zoom: cada mano hasta el hombro, un solo producto, caras = avatares. Mostrar SIEMPRE al lado del competidor (izq. rojo / der. verde).

## 3. Guía de movimiento sin texto (Seedance 2.5 edit, 480p, sin audio; ~14 cr)
- **Un clip por edición** (pegar dos hooks en un video falló: solo borró el primero).
- Recortar a **4,00 s justos** (más de 4 cobra 15). Prompt: "Remove all on-screen text, captions, emojis and watermarks. Keep everything else exactly the same… Do not blur; reconstruct the background naturally."
- `video_edit` acelera ~6-10 %: re-estirar a velocidad real midiendo el corte y subir **sin pista de audio**.

## 4. Clip (Seedance 2.5 omni, 480p, 9:16, 4 s; H con diálogo 5 s; ~12-15 cr)
Sin slots start/end. Referencias en orden de línea de tiempo. Estructura del prompt (copiar `H4-resultado.md`):
- Cámara (apoyado = fijo + vibración del auto; en mano = leve balanceo), "No zoom. No pan. No angle change. Single continuous clip".
- REFERENCE ROLES: Image 1 = FIRST FRAME ("the video starts exactly like Image 1"); Image 2 = ayuda "about X s later… reference only, not an end frame"; Image 3+ = SOLO identidad de cara (hoja); tela "ONLY the fabric print" si hay producto; Video 1 = "ONLY the motion and timing… Do NOT copy its person, face, hair, clothes, its surprised face or its light".
- ACTION TIMELINE segundo a segundo hasta el último cuadro ("keeps moving until the last frame"), acción clave con IMPORTANT. Causa → efecto escrita como UN solo movimiento.
- PHYSICAL GEOMETRY AND CONTACT (qué toca qué, brazo continuo, cuántas personas, producto que no cambia de forma/tamaño/color).
- MOTION AND SCENE LOCKS (peso real, ruta moviéndose, misma cara/ropa, no warping/extra arms/frozen frames/slow motion).
- AUDIO: ambiente real; voz solo argentina con las líneas textuales; "No music, no English". Sin texto/letras/logos. Reacción genuina.
- No pasar la imagen maestra de otra escena si el producto del frame tiene la forma del competidor (pasar solo la tela).

## 5. QA y edición
- Hojas cada 0,25 s + mirar como espectador en el celular. Fallas solo si se notan.
- **Seedance deja la acción para el final** con guía corta (~1-1,5 s tarde): medir el desfase y **recortar** el tramo que coincide con el competidor (H4: 1,6–4,04 s). Con guía del mismo largo que el clip (H7) salió sincronizado.
- Entregar: clip entero + recortado + comparación lado a lado (competidor sin texto izq. roja | nuestro der. verde, audio nuestro). Avisar que escuche el audio (Claude no oye).
- Guardar: `clips-plan/H#-resultado.md` (prompt exacto, refs, jobs, costo, QA con tiempos), videos en `clips/`, feedback textual en `feedback.jsonl`.

## Costos de referencia (5/12)
Frames ~2 cr c/u (un hook completo ~8-12 cr con pasadas). Limpieza 14 cr. Clip 12 cr (4 s) / 15 cr (5 s). Seedance devuelve "cashback": controlar con `balance` + `transactions`.
