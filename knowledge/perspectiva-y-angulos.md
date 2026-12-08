# Perspectiva, ángulos y cámara en los frames (aprendido el 30/11/2026, almohadón de viaje)

Fuente: una sesión donde se fueron ~10 frames hasta entenderlo (un clip dentro de un auto, con el mar afuera).
Usuario, al final: "PERFECTO LO ENTENDISTE".

## La regla de oro
**Una foto real es UNA sola cámara: todo lo que está en la foto (el auto Y lo de afuera) sigue la misma perspectiva y la
misma inclinación.** Si el modelo arma el interior con una cámara y el fondo con otra, el ojo lo nota enseguida aunque no
sepa explicar por qué ("parece que el auto está levantado de atrás", "las ventanas están para arriba", "el fondo está derecho").

## Por qué funcionó al final
- La cámara de los reels reales (y de la competencia) **está girada** (el celular un poco rotado a la
  derecha). Entonces **toda la imagen se inclina junta**: las líneas del auto (techo, ventanas, asiento) y las de afuera
  (horizonte, cordón, vereda, murito, baranda) bajan para el mismo lado, con el mismo ángulo. Eso se ve real.
- Nosotros pedíamos "horizonte derecho y nivelado" mientras el interior seguía inclinado → dos cámaras distintas en la
  misma foto → se veía falso. Con el horizonte inclinado igual que el auto el usuario lo aprobó.

## Errores que cometimos (y qué no hacer)
1. **Pedir el fondo "de frente" (playa derecha, horizonte horizontal) con un interior en diagonal.** El fondo tiene que
   seguir el ángulo del auto. Nunca "horizonte derecho" si el interior está inclinado.
2. **Pedirle al modelo de imagen que "mueva/reencuadre la cámara" adentro de un auto.** Inventa autos imposibles: puertas que no
   abren así, zócalo que falta, asiento detrás del pilar, todo plano como un render .
   → Partir siempre de una **foto real** (frame de la competencia o un frame que ya tenga geometría real) y cambiar solo
   lo de adentro/afuera.
3. **Pasar una versión "falsa" como referencia** (aunque sea "solo para el nivel"): el modelo la copia entera.
4. **Echarle la culpa al fondo** cuando el problema eran las líneas de adentro: mirar primero las líneas del auto y el lente.

## Cómo pensar la perspectiva (para revisar un frame)
- **Inclinación (roll) de la cámara:** si el celular está girado, TODO se inclina igual: horizonte, techo, ventanas,
  cordón, y también lo vertical (postes, personas, sombrillas, pilares). Si el horizonte está inclinado pero los postes y
  la gente están derechos, parece que "el mar está en bajada", no que la cámara está girada.
- **Cuánto:** el horizonte se inclina **lo mismo** que las líneas horizontales del auto (en la competencia, lo de afuera
  incluso un poco menos). En un intento quedó ~18° vs ~12° del auto: demasiado.
- **Punto de fuga:** las líneas paralelas al auto (cordón, vereda, murito, baranda si el auto está paralelo a la playa)
  van al mismo punto que las líneas del auto que van hacia atrás (zócalo, línea de ventanas, techo). Con la cámara
  derecha, ese punto está sobre el horizonte: lo que está arriba del horizonte baja hacia él y lo de abajo sube.
- **Gran angular (0.5x) de cerca:** deforma; las líneas cerca de los bordes se van en diagonal fuerte. Si algo "se ve
  levantado", probar 1x o alejar la cámara antes de tocar el fondo.
- **Altura del horizonte en la ventana:** a la altura de los ojos de quien saca la foto (sentado en un auto ≈ medio de
  la ventana).
- **Coherencia entre ventanas:** el horizonte es UNA línea continua que pasa por todas las ventanas a la misma altura (o con
  la misma inclinación). Una ventana que muestra otra cosa (edificios del lado del mar, solo cielo) rompe la ilusión.
- **Nivel del suelo:** el auto tiene que estar apoyado sobre la calle (cordón y vereda a la altura correcta), nunca
  "flotando" sobre la arena.
- **Luz:** si afuera hay sol fuerte, adentro también entra (sombras, zonas claras); luz suave adentro + sol duro afuera = falso.

## Cómo pedirlo en el prompt (lo que funcionó)
```
Image 1 is the scene to edit: keep its car, interior, camera position, lens, framing, woman and pillow exactly.
Image 2 is a real phone photo of the same kind of shot: look only at how the outside view is tilted together with
the car, because the phone was held slightly rotated; ignore its people, product, text and the house itself.
Scene: change only what is seen outside the car. The outside must lean exactly the same way as the car, as one
single photo taken with a rotated phone: the horizon is NOT level in the frame; it tilts by the same angle and in
the same direction as the car's window sills and roof line. [...lugar...], all tilted together with the car.
```
Agregar en la próxima: "posts, people and umbrellas lean by the same angle too".

## Herramientas
- **Una pizarra/dibujo** donde marques encima (rojo = cómo está, verde = cómo tiene que ir): fue lo que destrabó todo.
  Puede ser un artifact de Claude o una captura rayada en el celular.
- QA con subagente: pedirle que **mida** ángulos (horizonte vs líneas del auto vs postes) en píxeles, no que opine.
