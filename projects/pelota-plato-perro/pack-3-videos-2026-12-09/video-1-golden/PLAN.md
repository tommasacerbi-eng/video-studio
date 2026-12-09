# Video 1: golden retriever grande, copia del ganador @brinko_es

**Base:** https://www.instagram.com/reel/Dfz6lKfBaxs/ (65.451 likes y 4.559 comentarios, 12,4 s, sin voz).
**Limpio sin texto:** job `2ef84068-c60d-410e-bdf8-8469273b8591` (0-9,7 s, 480p).
**Qué cambia:**
- el perro caramelo pasa a ser un **golden retriever adulto grande**;
- el patio pasa a ser uno **bien argentino** (con la vía A queda casi igual, y ya parece de casa argentina: medianera blanca, pasto y luz de pared);
- los textos, que van en argentino.

**Qué NO cambia:** cámara, tiempos, recorrido del perro, la pelota y sus luces, la noche.

## Tomas (ver `refs/00b_cuadros_numerados.jpg`)
| Toma | Tiempo | Qué pasa | Cuadros |
|---|---|---|---|
| 1 | 0,0-6,9 s | De noche, en el patio, la pelota azul brilla en el pasto. El perro llega, la pisa y queda **plato** con luces. Se cierra, salta de nuevo a bola y el perro la empuja con el hocico. Cámara en mano, a la altura del pecho, que sigue al perro. | 01, 02, 03, 04 |
| 2 | 6,9-12,4 s | Otro ángulo del mismo patio (soga con toallas, farol). El perro trae la pelota en la boca, la pisa y queda plato con luces de colores. Al final, la pelota sale volando y el perro salta a atraparla. | 05, 06, 07 |

## Perro (para la imagen de referencia del perro, Nano Banana, 2 cr)
"A large adult golden retriever with a thick wavy light-golden coat, feathered tail and ears, friendly face, healthy weight,
realistic proportions; full body side view standing on short green grass at night lit by a warm wall lamp; candid phone photo."
- Mostrale la imagen al usuario y que dé el OK antes del video.
- **Ojo con la escala:** el golden es más alto que el caramelo, así que la pelota (~16 cm) se ve más chica a su lado. Está bien que sea así, no hay que agrandarla.

## Vía A (recomendada): cambiar el perro en el video limpio
1. Prueba barata: recortá 1,5-6,5 s del limpio (el perro pisa la pelota y queda plato) → `video_edit` Flash 480p.
2. Si pasa, hacé el video entero (0-9,7 s).
3. El final de 9,7 a 12,4 s (el salto) tiene texto del competidor. Si se quiere usar, primero se limpia (skill `cleaner`, ~7 cr) y después se cambia el perro.

**Prompt en borrador (inglés):**
> Replace only the dog in @video_1 with the dog from Image 1: a large adult golden retriever (thick wavy light-golden coat,
> feathered tail). Keep everything else exactly as in the video: the camera movement, the timing, the dog's path and every action,
> the night garden, the lights and shadows. The toy is the one in Image 2 (ball) and Image 3 (flat disc): one soft blue plastic
> ball made of six curved petals with a yellow center; when the dog steps on it, it flattens into a round flat disc with glowing
> LED lights, later pops back into a ball; it rolls and bounces, it never floats. Keep the toy's size, shape, color and lights
> exactly as in the video. Candid home phone video, nobody looks at the camera, natural dog movement.

Images: 1 = el perro aprobado · 2 = `referencias-producto/producto_bola.jpg` · 3 = `producto_plato.jpg`.
**No escribas "I own @video_1".**

## Vía B (solo si A falla dos veces)
Frames de inicio de cada toma: el cuadro 01 y el 05 como Image 1, con el perro nuevo y la pelota, de a uno. Después, dos clips en Seedance `omni_reference` de ~7 s y ~5,5 s, con estos cuadros como referencia numerada. Costo aproximado: 4 frames ×2 + clips 21+17 = ~46-60 cr.

## Texto en pantalla (igual que nuestra v01, que ya funcionó en el competidor)
- 0 a ~8,6 s: "Le compré el regalo de / Navidad perfecto 🎄🎁"
- de ~8,6 s al final: 'Comentá "SALTA" y / te paso el link 👇'. Que dure **al menos 2 s**: en v01 quedó corto.
- Arriba, en la misma posición que en v01 (líneas de base y = 430 / 510 / 590 sobre 1080×1920).

## Caption y hashtags
Ahora no quiere entrar a dormir 😅 Etiquetá a alguien con un golden 👇 Comentá "SALTA" y te paso el link 🛸
#perros #perrosdeargentina #goldenretriever #golden #mascotas #perrosgraciosos #regalosnavidad #navidad2026 #juguetesparaperros #perrhijos #argentina

## Costo estimado (verificar con `estimate_*`)
| Paso | Cr |
|---|---|
| Imagen del perro | 2-4 |
| Prueba de 5 s | ~13 |
| Video entero, 9,7 s, Flash | ~25 |
| (opcional) limpiar y cambiar el perro del final, 9,7-12,4 s | ~15 |
| **Total** | **~40-57** |

## Checklist de QA (como espectador en el celular)
- [ ] Siempre el mismo golden: sin manchas que aparecen, sin patas de más, con la cola entera.
- [ ] La pelota se pisa, queda plato y vuelve a bola sin deformarse.
- [ ] Las luces siguen igual.
- [ ] No quedó texto ni manchas del competidor.
- [ ] El texto se lee y no tapa al perro ni la pelota cuando pasa algo importante.
