# Aprendizajes de frames (errores → arreglos)

Destilado de ~85 errores reales con Nano Banana 2.1 (nov-dic 2026: almohadón de viaje, taza, juguete para perro,
proyector, caja con discos). Lo lee el agente `prompt-fixer` antes de corregir un prompt. Sumá tus filas abajo
(fecha | producto | error | causa | arreglo | resultado) y, cuando un arreglo funciona 2+ veces, pasalo como regla a la skill
`nano-banana-2-1-prompting`.

## 1. Mover, sacar, agrandar
- **El modelo mueve poco.** "Ponelo a la izquierda" lo deja casi en el mismo lugar. Arreglo: "REMOVE it from <lugar>
  (only <lo que hay detrás> there)" + "ADD it at <lugar visible del encuadre, entre X e Y>".
- Para mover una cabeza o un objeto grande: dar la medida en la imagen ("one fifth of the image width further left,
  centred just right of the pillar") y tratarlo como quitar + poner.
- **Sacar un objeto grande:** "Remove … completely" + describir qué hay detrás (asiento, respaldo, tablero) + dónde queda el
  brazo que se apoyaba en él + "no <objeto> anywhere".
- Al destapar fondo, el modelo **inventa**: duplicó un respaldo con dos apoyacabezas, puso etiquetas con letras a envases
  lisos. Nombrar cada cosa visible ("plain, unlabeled") y en el QA **contar** (un respaldo por asiento).
- Cambiar el tamaño del producto: pasada SOLO de tamaño, con Image 1 sola, y medidas contra el cuerpo ("1.3 × her head,
  3 × her forearm"). Nada de maestra ni otras escenas en esa pasada.

## 2. Forma del producto
- **Describir la forma con letras ("G", "U", "C") falla**: dibuja la letra o una herradura. Mejor: pasar una foto real
  del producto **rotada en código** a la orientación de la escena y pedir "copy its outline EXACTLY in this same
  orientation"; o describir la geometría tramo por tramo (abajo, lado izq., arriba, bajada, hueco).
- Para copiar "literal" lo que sostiene la persona del competidor: 2 pasadas (tela sobre el cuadro del competidor → persona).
  Ver skill `copia-literal-producto`.
- Si el usuario marca un defecto ("se desinfló en el medio"): describir la **geometría buscada** ("el tramo de arriba apoya
  encima del de abajo, como dos salchichas gordas apiladas, mismo diámetro"), nunca el problema ("no knot" empeoró).
- Decir **qué es producto y qué no** (dónde arranca y termina; el costado del asiento queda gris). Si no, lo alarga.
- Objetos debajo de algo tapado en un ángulo cenital no salen: mostrar esa parte en otro frame/ángulo.
- Con persona sentada, la parte de abajo del producto se pide **escondida** bajo los muslos con solo la punta asomando.
- Escala falsa (pelota pegada y del doble de tamaño): pasar foto real del proveedor (forma) + mockup (solo estampa) + algo
  para medir (el perro) con medidas en cm. Antes de pedir un acomodo, chequear que entre con los tamaños reales.
- Cantidades exactas con muchas referencias (8 discos, 9 tapas) fallan: una referencia por elemento, atada a su posición
  ("record 1 gets Image 2…"), o una hoja numerada sobre gris.

## 3. Estampados y telas
- Recolorear un estampado ya puesto no funciona (3 intentos, íconos idénticos). Rehacer la cadena desde el cuadro del
  competidor con el producto liso + recorte **solo-tela** de la maestra (sin bordes ni ribete).
- Íconos inventados en la tela: "only these five icons: … any other small drawing is replaced by one of them".
- **El color deriva en cada pasada** (más rosado cada vez): hacer la pasada de tela lo más tarde posible y en cada
  keep-list poner "the <product> keeps exactly the same <color> fabric".

## 4. Personas
- **Nunca pasar una referencia donde aparece otra persona** cuando el frame lleva un avatar: la copia.
- **Cambiar persona en 2 pasadas:** (a) solo caras + pelo (con la pose escrita "stays exactly as in Image 1"), (b) solo ropa
  con Image 1 SOLA y la ropa escrita prenda por prenda. En una sola pasada rearma la escena, la endereza o separa a la gente.
- Una máscara (`is_inpaint`) **no** protege la pose: igual redibuja a la persona entera.
- Abrir con "**The most important thing to keep is <X>**" + su recorrido completo en el cuadro (de dónde a dónde, qué toca):
  si no, al cambiar personas el producto se achica.
- **Manos:** decir que es LA MISMA mano/brazo que se mueve (si no, deja la mano y agrega un brazo nuevo). Ubicar la mano por
  lo que se ve detrás ("covers the black backrest, just under the headrests, level with her chin") — dos anclas a la vez.
  Para un brazo raro: pasada solo del brazo, con el cuadro del competidor "copy only how she holds her left arm" + la pose
  escrita hombro → codo → antebrazo → mano.
- **QA de anatomía siempre:** seguir cada mano hasta el hombro. Salieron 3 manos, brazos sin codo, dos antebrazos del mismo hombro.
- Reacciones actuadas (ojos muy abiertos, boca en "o"): describir músculos + causa + negativo corto ("her head just knocked
  against the window… eyes squeezed half shut, eyebrows pulled together, mouth in a tight wince. Not wide-eyed, not surprised").
- Cambiar solo expresión con "facial expression" la enderezó: pedir "only the eyes and mouth" + "the most important thing to
  keep is her pose".
- Ropa: "high-waisted, fully buttoned and zipped"; remeras blancas finas transparentan → pedir tela gruesa.

## 5. Referencias
- **Nunca pasar como referencia secundaria un frame terminado de la MISMA escena**: o es Image 1 (la base) con un solo
  cambio, o no va. Si no, devuelve casi lo mismo o hace un **collage** de 2-3 fotos.
- **Nunca pasar una referencia que tenga el error** que querés arreglar: lo copia.
- Una foto de nuestro auto/casa con otro encuadre "le gana" a Image 1 en la cámara: describir el material en texto.
- Para pedir "copy only X" de otra imagen, decir también qué ignorar ("ignore its people, background and text").
- Si un intento arruinó otra cosa, volver a la última imagen aprobada. Nunca acumular errores.
- Preparar referencias en código está bien (recortar, rotar, tapar con gris liso lo que cambia y pedir "fill only the flat
  grey area… the grey is only a placeholder"); limpiar texto/medidas de una foto de proveedor en código también.

## 6. Pantallas, textos, props
- "Noticiero/zócalo/broadcast" trae letras y logos aunque digas "no text": describir la pantalla como bokeh (silueta + fondo
  azul + banda lisa) + "no letters, numbers, logos or symbols anywhere on the screen".
- "No scoreboard" apagó la tele: pedir "TV is ON… green pitch, small players" + aparte "no on-screen graphics in the corners".
- Un mapa doblado "lleva" letras: cambiarlo por un rollo de papel mostrando el dorso liso.
- Lo que aparece solo (un celular en soporte abajo, una cara en el retrovisor): pasada aparte "REMOVE … continue what is
  already behind them".

## 7. Luz, estación, fondo
- Invierno → verano: pasada aparte "Change only what is seen outside… through side windows, rear windows and the sunroof"
  + "same position, horizon height, perspective" + "everything inside stays exactly".
- Cambios de luz: fijar con una línea propia cada zona chica u oscura (cabeza, mano del conductor, pantalla prendida).
- Cambiar solo el fondo de un packshot aprobado: Image 1 = la foto misma + "Change ONLY the background and the surface…
  keep the <product> pixel-for-pixel" + "Keep the camera, framing and crop identical" (3 de 3 bien).
- Perspectiva: ver `perspectiva-y-angulos.md`.

## Tus filas
| Fecha | Producto | Error | Causa | Arreglo | Resultado |
|---|---|---|---|---|---|

## 2026-12-08 — cambiador-playa: el logo del competidor se "filtra"
- Error: al pasar el cuadro del competidor como Image 1 (referencia de pose), Nano Banana 2.1 copió su logo blanco al tubo,
  aunque el producto de referencia (maestra) no tenía logo.
- Arreglo: una pasada extra "Edit Image 1. The only change: remove the small white printed logo… fill it with the same plain
  fabric" (funcionó a la primera). Prevención: en todo prompt que use un cuadro del competidor con marca, escribir
  "Do NOT copy any logo from Image 1" y "plain fabric with no logo".
