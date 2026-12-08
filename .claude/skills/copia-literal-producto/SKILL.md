---
name: copia-literal-producto
description: Copy a competitor frame LITERALLY (same camera, pose, product shape, folds and how it is held) while putting OUR product design and OUR person in it, in two separate passes with Nano Banana 2.1 - pass 1 = competitor frame + only our flat fabric/print design ("keep the product EXACTLY, change only its fabric"); pass 2 = swap only the person. Use whenever the user wants a competitor frame recreated "literalmente igual" with our product/avatar (a travel pillow, any soft product with a print), when product-shape descriptions ("G", "U") keep failing, or when he says "lo que sostiene la mujer pero con nuestro diseño".
---

# Copia literal: el producto del competidor con NUESTRA tela, después nuestra persona

Aprobado por el usuario el 4/12/2026 ("siii perfectooooooo, hacé una skill sobre esto así no te olvidás").
Pedido textual: "LITERALMENTE quiero lo que sostiene la mujer pero con nuestro diseño".
Es lo mismo que ya había salido "literalmente perfecto" antes (almohadón de la competencia con nuestra tela).

## Por qué fallaba lo otro (no repetir)
- **Pasar la foto del producto entero** (la imagen maestra, o un frame con la chica ya sentada con el almohadón): el modelo
  impone ESA forma y ESA pose → cambia cómo lo sostiene, sale herradura/aro, rearma la escena. 4 de 5 fallaron así.
- **Describir la forma con palabras** ("capital G", "U", "arch over the headrest"): el modelo se confunde (6 intentos fallados).
- **Cambiar persona + producto en una sola pasada**: rearma la escena entera; deja de ser "literalmente igual".

## Receta (2 pasadas, un cambio por pasada)
**Paso 1 — solo la tela.** Refs: Image 1 = cuadro del competidor (sin limpiar, el modelo saca el texto), Image 2 = **el diseño plano de
la tela** (en nuestro caso, la tela con estampado playero en plano). Nada más: ni maestra, ni nuestra persona.
Prompt base (funcionó):
```
Edit Image 1, a real phone video frame. Keep the pillow the woman is holding EXACTLY as it is: the same shape, the same size,
the same thickness, the same folds and creases, the same position in the frame, and exactly the same way her arms and hands
hold it. Change only its fabric: the light-blue plush fabric becomes the smooth cream fabric with the small beach print from
Image 2 (striped umbrellas, mates, thermoses, flip-flops, beach chairs), printed small and evenly all over the pillow and
following its folds and curves. Image 2 is only the fabric design: do not copy its shape.

Keep everything else in Image 1 exactly as it is: the same woman, her face, hair, clothes, pose and hands, the camera, the
framing, the car interior, the open door, the grass, the field, the sky and the light. Remove the on-screen caption text at
the top. No letters or logos anywhere, the gear knob is plain. Real phone-camera look.
```
(cambiar "pillow / woman / light-blue plush / car…" por lo que haya en el cuadro). **1 salida** (count 1, ~2 cr).

**Paso 2 — solo la persona.** Refs: Image 1 = el resultado aprobado del paso 1, Image 2/3 = nuestra persona SOLA (hoja de ella de frente y de
costado sobre gris; nunca una foto donde ella ya
tenga el producto). Prompt: "Replace only the woman… same pose, same arms and hands, same position; keep the pillow EXACTLY as it
is in Image 1 (shape, folds, fabric, print, position)…" + ropa escrita (remera blanca manga larga suelta + short de jean) + sin letras.
1 salida. Funcionó (el usuario: "YES PERFECT"). Para que la mano no cambie: "the hands stay in exactly the same positions as Image 1, holding the pillow's weight".

## Cantidad por ronda
**1 imagen a la vez.** Mejor un prompt excelente que muchas salidas. Si no pasa: el arreglador (`prompt-fixer`)
corrige el prompt y otra ronda de 1.

## QA (agente frame-critic, comparar SUPERPONIENDO con el original)
- El producto coincide con el original superpuesto (grosor, pliegues, posición, cómo se sostiene). Si es más fino o tiene un nudo
  retorcido en un pliegue → FALLA.
- Tela nuestra, nada del color viejo. Sin texto en pantalla ni letras (perilla de cambios, etc.).
- Persona: cada mano hasta el hombro; en el paso 1 la persona NO cambia.
- Guardar una comparación lado a lado (original + salidas) y mandársela al usuario con la recomendada en grande.

## Ojo: qué es producto y qué no (4/12, frame 4)
En cuadros chicos/borrosos o donde el producto tiene un color parecido al asiento, el modelo pinta con nuestra tela cosas que NO son
el producto (ej.: el costado gris-azul del asiento con los botones de reclinar → almohadón "larguísimo"; el usuario lo marcó).
En el prompt del paso 1 decir QUÉ partes son el producto (dónde arranca y dónde termina) y QUÉ partes vecinas NO lo son y quedan
iguales. El crítico tiene que medir el LARGO contra el original y contra las fotos de tamaño.

## Reglas que siguen valiendo
- Si el usuario marca algo para arreglar (ej. "se desinfló en el medio"): describir la GEOMETRÍA buscada ("el tramo de arriba apoya
  encima del de abajo como dos salchichas gordas apiladas, mismo diámetro"), nunca el problema ("no knot").
- Guardar cada frame con su prompt, referencias y QA en `projects/<...>/RESULTADOS.md`. Anotar la lección en `knowledge/aprendizajes-frames.md`.
- Para la escena entera (frames siguientes del mismo video) se repite: paso 1 tela sobre el cuadro del competidor → paso 2 persona,
  usando el frame anterior aprobado como referencia de la persona para que sea la misma.
