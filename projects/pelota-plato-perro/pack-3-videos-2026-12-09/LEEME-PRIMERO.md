# Pack para otro Claude: 3 reels nuevos de la pelota-plato (9/12/2026)

Sos un Claude que va a hacer **3 reels orgánicos** (IG, TikTok y FB, Argentina) de la **pelota-plato para perros con luces LED**,
copiando reels de competidores que ya funcionaron. Solo cambia **el perro** y se adapta el lugar y el texto a Argentina.

| # | Perro | Reel base | Carpeta |
|---|---|---|---|
| 1 | **Golden retriever grande** | @brinko_es, **el ganador** (65.451 likes) | `video-1-golden/` |
| 2 | **Dogo argentino** | @auraw_arm, formato Problema → VS → Solución | `video-2-dogo/` |
| 3 | **Caniche** | @tranquican, living luminoso (copia del ganador) | `video-3-caniche/` |

## 0. Antes de nada
1. Si estás en el repo `video-studio`, leé `CLAUDE.md` y `REGLAS-GENERALES.md`: **mandan sobre este pack**. Después
   `products/pelota-plato-perro/README.md` y `projects/pelota-plato-perro/2026-12-08_v01/README.md`, que tiene lo que ya se hizo con estos 3 reels.
2. Si solo tenés el zip, este archivo trae las reglas importantes copiadas abajo.
3. Hablale al usuario **corto, en español argentino (voseo) y nivel principiante.**

## 1. Reglas que no se rompen
- **Nada se genera sin su OK.** Antes de cada video:
  - mostrale el plan, los prompts y el costo (verificado con `estimate_*`);
  - hacele un quiz corto (3-5 preguntas con opciones);
  - repetí en una línea lo que entendiste;
  - esperá su "ok".
- **Un OK sirve para el plan entero, con su tope.** Si algo falla o se sale del plan, pará y avisá.
- **Créditos:**
  - Saldo al 9/12: ~607 cr.
  - Plan del mes: ~22 cr por día, con 60 cr de reserva.
  - Estos 3 videos cuestan **~125-150 cr en total por la vía A** (que es la recomendada; ver el costo en cada PLAN). Avisale antes, porque se come varios días del plan.
- **Imágenes:**
  - Siempre **Nano Banana 2.1** (`nano_banana_2_1`): thinking_level "high", 2k, 9:16, count 1.
  - De a una, y cada una pasa por el agente `frame-critic`.
  - Al mostrarlas, van en hojas con números visibles.
- **Video:**
  - **Seedance 2.5 a 480p**, sin slots `start_image` / `end_image`. Todo va como **referencias numeradas** ("Image 1 shows how the shot starts…").
  - Nunca terminar un clip a 1080p dentro de Seedance (cuesta 80 cr). Si el usuario aprueba el clip, se sube con Topaz a 1080p (~3 cr cada 4 s).
- **Mostrá cada resultado con sus fallas anotadas.** Nunca digas "usable" de algo que tiene fallas. Mostralo **al lado del cuadro del competidor** (izquierda COMPETIDOR, derecha NUESTRO).
- **Videos:** mandá el trabajo, guardá el ID y pará. Cuando el usuario diga "¿salieron?", bajalo, revisalo y mostralo.
- **Actuación natural:** nadie mira a cámara, nadie hace una demostración, parece un video casero.
  - Va en cada prompt: "candid home phone video, nobody looks at the camera".
  - Las personas siempre con ropa.
- **Prompts en inglés, sin marcas, clubes ni personajes.** Los colores y las formas se describen.
- **Producto:**
  - Usá siempre las 2 referencias de `referencias-producto/` y esta línea de física:
    > "The toy is one soft plastic ball made of six curved petals; when a dog steps on it or it hits the floor it flattens
    > into a round flat disc and later pops back into a ball; it rolls and bounces, it never floats; LED lights glow inside the petals."
  - Color: **azul**, con el centro amarillo. Las luces LED son blancas o amarillas y de colores cuando está en plato.
- **PROHIBIDO decir "irrompible"**, "indestructible" o cualquier promesa de que aguanta. La regla del producto es probar la muestra antes de prometer nada. En Amazon la queja #1 es que se rompe.
- **Texto en pantalla** (skill `reel-text-and-emojis`):
  - Letras blancas con borde negro grueso: Metropolis 500, 78 px, borde 6.
  - Siempre en la misma posición, con emojis de iOS reales y grandes.
  - Jerga argentina.
  - Los textos se ponen con PIL y ffmpeg en el sandbox, gratis. No hace falta IA para el texto.
- **CTA:** 'Comentá "SALTA" y te paso el link 👇'. La palabra es SALTA en los 3 videos. Nada de "link en bio" en pantalla.
- **Música:** canción argentina o en español que esté en tendencia, cumbia o RKT liviano, o un villancico remix. La del competidor solo si es instrumental. **Vos no podés escuchar:** decile qué pusiste para que lo chequee.
- **Al publicar:** la etiqueta de IA va **apagada** en IG, TikTok y FB. Solo se publica si el usuario lo pide.
- **Nunca commitees** links firmados (`X-Amz-…`), contraseñas ni datos personales.

## 2. Dos maneras de hacer cada video (elegí con el usuario)
- **A. Cambiar solo el perro sobre el video del competidor ya limpio (RECOMENDADA, la más barata y la más fiel).**
  - Ya tenemos los 3 videos sin texto, como jobs de Higgsfield (ver abajo).
  - **Seedance 2.5 `video_edit` a 480p**, `generate_audio: false`. Una pasada que cambia solo el perro y lo deja **igual en todo lo demás**.
  - Imágenes de referencia: el perro nuevo (una imagen del perro hecha antes con Nano Banana) y las de la pelota.
  - Precio de referencia: Flash costó ~25 cr por 10 s y ~34 cr por 13,5 s; el normal, ~44 cr por 12 s. **Cotizalo.**
  - **Probá primero 4-5 s del tramo más difícil** (el perro pisa la pelota y queda plato). Si sale bien, hacés el resto.
  - Si el cambio de perro deforma la pelota, probá Genjutsu `hf_mult_replace_object` (más caro, ~91 cr por 12 s; solo con OK).
- **B. Desde cero:** frames con Nano Banana y clips con Seedance `omni_reference`, ~3 cr por segundo. Sale **~50-70 cr por video** y es menos fiel. Usala solo si la A falla dos veces.

## 3. Lo que ya existe en Higgsfield (misma cuenta)
| Reel | Original | Recortado | **Limpio sin texto (job)** | Nuestra versión con texto (sin audio) |
|---|---|---|---|---|
| @brinko_es (ganador) | c85aa771-ffed-4922-b0b0-4fc7f019f6e6 | d0d1c6e6-d096-4c45-828d-f46be8655154 (0-10 s) | **2ef84068-c60d-410e-bdf8-8469273b8591** | fe8b04c9-cac6-4906-9663-7c6d3c916771 |
| @tranquican | 70f83e74-3ee4-4d81-8e8f-2a0489f3671f | 628313d5-cf4f-41c5-b977-7827d0f82df0 (0-10 s) | **6a214edb-3032-4acb-b163-0589000e86f3** | 6d9f8877-955c-40dc-9d86-ac05c2663c48 |
| @auraw_arm | e779edf8-4bf5-40e8-b862-70d23c00acfb | d0faacb4-2afb-4b02-8c9f-2f39e6c4f157 (0-13,5 s) | **db8cacc8-0217-4382-8089-8dfbefa75221** | bf125117-edd5-496d-861f-5a1e4bc4bcb0 |

Los limpios llegan hasta 9,7 s (brinko y tranquican) y 13,4 s (auraw). Los originales duran 12,4 s, 12,4 s y 14,1 s. El final, de ~10 a ~12,4 s, tiene texto del competidor.

## 4. Qué hay en este pack
- `competidores.md`: links, métricas y qué se pudo verificar.
- `referencias-producto/`: `producto_bola.jpg` y `producto_plato.jpg`, recortes de cuadros del competidor. Van siempre como referencia del producto.
- `video-N-*/PLAN.md`: el plan de cada video (tomas, qué cambia, prompts en borrador, textos, caption, hashtags y costo).
- `video-N-*/refs/`:
  - `00_hoja…`: todos los cuadros del reel a 2 por segundo, numerados (número ÷ 2 = segundo).
  - `00b_cuadros_numerados.jpg`: los cuadros clave.
  - `01…09`: los cuadros clave sueltos, con el segundo en el nombre. Salen del video limpio; los `CON_TEXTO_DEL_COMPETIDOR` no se pasan como Image 1 sin limpiarlos.

## 5. Al terminar cada video (guardar)
Todo esto va en el repo:
- `projects/pelota-plato-perro/<fecha>_vNN/README.md`, con los jobs, los IDs, cada OK del usuario con la hora y las fallas;
- una línea en `knowledge/feedback.jsonl` por cada elogio o corrección, con sus palabras exactas;
- una entrada en `PROGRESS.md`;
- las métricas a las 48 h en `products/pelota-plato-perro/resultados.csv`.

Después, commit y push.
