# Video 2: dogo argentino, formato Problema → VS → Solución (@auraw_arm)

**Base:** https://www.instagram.com/reel/Dgse6EOxxcR/ (8/12/2026, 69 likes, 14,1 s, sin voz). El formato está probado en el nicho, pero este reel todavía no tiene números.
**Limpio sin texto:** job `db8cacc8-0217-4382-8089-8dfbefa75221` (0-13,4 s, 480p).
**Plan B:** si el usuario prefiere ir a lo seguro, el dogo puede ir con el formato del ganador. Es el mismo plan que `video-1-golden`, cambiando el perro.

## Preguntale al usuario antes (quiz)
1. **¿Cachorro o adulto?**
   - En el reel base hay un cachorro de ovejero, y un **cachorro de dogo** (blanco, orejas caídas) mantiene la escala con la pelota y el sillón. Es lo recomendado.
   - Un dogo adulto es enorme al lado de la pelota y cambia todas las proporciones.
2. ¿Dejamos la Navidad del original (árbol y pijama escocés) o lo pasamos a un living argentino de verano?
   - Con la vía A, el lugar queda como está.
3. ¿Qué pelota se ve? En la parte de la solución del original la pelota es **roja**, mientras que en la del VS y la tienda es azul.
   - Opciones: dejar la roja (vía A, más barato) o pasarla a azul (otro cambio en la misma pasada, con más riesgo).
   - En v03 la dejamos roja y lo anotamos como falla.

## Tomas (ver `refs/00b_cuadros_numerados.jpg`)
| Toma | Tiempo | Qué pasa | Cuadros |
|---|---|---|---|
| Problema | 0,0-4,0 s | Cámara baja detrás de una columna. El cachorro pisa un juguete de cartón en forma de bola y lo aplasta: queda roto. | 01, 02, 03 |
| VS | 4,0-6,9 s | Vista en primera persona: la dueña, en el sillón con pijama escocés, saca la pelota azul de una bolsa de plástico y se la muestra hecha plato al cachorro, que mira desde el sillón. | 04, 05, 06 |
| Solución | 6,9-14,1 s | Living con árbol de Navidad. El cachorro corre a la pelota, la pisa, queda plato, se echa sobre ella y después salta y juega. | 07, 08, 09 |

## Perro (imagen de referencia, Nano Banana, 2 cr)
"A dogo argentino puppy about 3 months old: pure white short coat, muscular stocky body, broad head, short muzzle, pink nose
edges, natural floppy ears (not cropped); full body three-quarter view on a grey tiled floor indoors; candid phone photo."
- Las orejas van **naturales, nunca cortadas.**
- Mostrale la imagen al usuario y que dé el OK.

## Vía A (recomendada): cambiar el perro en el video limpio
- **Prueba barata:** de 6,9 a 11 s (la solución: pisa, queda plato y se echa encima) → `video_edit` Flash 480p.
- Si pasa, hacé las 3 partes. Las 3 son del mismo cachorro, así que conviene una sola pasada de 0 a 13,4 s, que costó ~34 cr con Flash.
- **Prompt en borrador:**
  > Replace only the puppy in @video_1 with the puppy from Image 1: a white dogo argentino puppy (pure white short coat, stocky
  > muscular body, broad head, natural floppy ears). It is the same puppy in every shot. Keep everything else exactly as in the
  > video: camera, cuts and timing, the cardboard toy, the woman's hands, the bag, the sofa, the room, the Christmas tree, every
  > action. The toy in the hands is the one in Image 2 / Image 3: one soft blue plastic ball of six curved petals with a yellow
  > center that flattens into a round flat disc. Candid home phone video, nobody looks at the camera.
- **Ojo:** las manos de la dueña tienen que seguir enteras (5 dedos y brazos que llegan al hombro). No agregues nada sobre la persona.

## Textos (los mismos tiempos que nuestra v03; **nunca "irrompible"**)
- 0-3,95 s: "Lo rompe todo… 😭💔". Otra opción: "Le dura 5 minutos todo 😭".
- 3,95-6,9 s: "VS". Ponelo **más abajo o al costado**: en v03 tapaba la cara del perro.
- 6,9-11,3 s: "Esto lo vuelve loco 😍"
- 11,3 s al final: 'Comentá "SALTA" y / te paso el link 👇'

## Caption y hashtags
¿Tu perro se aburre de todo en 5 minutos? 😅 Mirá cómo se pone con esto 🎁 Comentá "SALTA" y te paso el link
#dogoargentino #dogo #cachorro #perros #perrosdeargentina #mascotas #regalosnavidad #navidad2026 #juguetesparaperros #perrhijos #argentina

## Costo estimado (verificar)
| Paso | Cr |
|---|---|
| Imagen del perro | 2-4 |
| Prueba de 4 s | ~11 |
| Video entero, 13,4 s, Flash | ~34 |
| **Total** | **~47-50** |

## Checklist de QA
- [ ] El mismo cachorro blanco en las 3 partes, con orejas naturales y proporciones de cachorro.
- [ ] Las manos y los dedos están bien en el VS.
- [ ] El cartón se ve roto en el problema.
- [ ] La pelota hace bola → plato sin deformarse.
- [ ] Ningún texto promete que la pelota aguanta.
