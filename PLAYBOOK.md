# PLAYBOOK — cómo hacemos un reel, paso a paso (y por qué)

Las reglas cortas están en `CLAUDE.md`. Acá va el flujo completo con el porqué de cada paso. Todo sale de errores reales.

## 0. La idea general
- Copiamos **reels que ya fueron virales** (cuentas de EE.UU. del mismo producto o de la misma familia), los rehacemos con
  **nuestro producto, nuestra persona y escenarios argentinos**, y los publicamos en IG, TikTok y FB.
- *Por qué:* un formato probado tiene muchas más chances que una idea nueva. Las ideas propias, recién cuando hay tracción.
- **El producto pesa más que el video**, pero un video que se nota falso no se hace viral nunca. Realismo primero.
- Familias de hooks que más rindieron (estudio de 151 reels): idea vs producto final 82 %, accidente/problema 80 %, demo 68 %,
  POV + texto 64 %, shock en tienda 60 %, 3-2-1 50 %. Ver `knowledge/estudio-151-reels.md`.

## 1. Producto nuevo
1. **Investigación del nicho** (skill `market-niche-research`): quién compra (¿para sí o de regalo?), jerga, objeciones, música,
   3 competidores aprobados por el usuario. *Por qué:* sin esto los textos y escenarios no le hablan a nadie.
2. **Puntaje viral** (skill `product-and-testing`): si da ≤3/6, decirlo antes de gastar créditos.
3. **Imagen maestra del producto** aprobada (sobre gris, Nano Banana 2.1, 2k) + **línea de física** en el README del producto
   (cómo se apoya, qué lo sostiene, qué se mueve junto, qué no hace). Va en cada prompt. *Por qué:* sin una maestra el producto
   cambia de forma en cada frame.
4. **Avatares**: hoja sobre gris (cuerpo entero + cara + 3/4), vestidos como el comprador real. Misma persona en todo el reel.
5. **Set**: la casa/auto/lugar elegido, el mismo en todos los clips del producto.

## 2. Analizar el reel del competidor (skill `reel-extractor`)
- Bajarlo con yt-dlp en el sandbox; cortes, duraciones, primer cuadro limpio de cada toma (~2 cuadros después del corte), palabras.
- **Mapa de tomas** (`shot-map.md`): qué pasa, cámara, quién toca qué, qué cambiamos.
- **Física de la interacción**: cómo agarra el producto, qué parte toca, qué pasa por encima/debajo. *Por qué:* fue la causa #1 de
  nuestro peor desastre (>60 versiones de 2 frames).
- **Cohesión** (skill `reel-cohesion`): que cada clip siga al anterior en lugar, luz, persona y estado del producto.

## 3. Plan + costo + quiz → OK
- Plan con cada frame y clip, modelo, referencias, prompt y costo. Quiz de 3-5 preguntas con opciones. Repetir lo entendido.
- **Un OK por plan completo**; dentro del plan se sigue sin preguntar, y se para si algo falla.

## 4. Frames (uno por uno)
- Base = **el cuadro real del competidor** (Image 1). Cambios en pasadas separadas: producto/tela → caras + pelo → ropa → afuera/luz.
  *Por qué:* varios cambios juntos hacen que el modelo rearme la escena entera.
- Recetas: `copia-literal-producto` (copiar literal lo que sostiene la persona con nuestro diseño), `recrear-hook-competidor`
  (hook corto completo), `frame-de-ayuda` (frame de inicio + el momento siguiente coherente).
- **QA de cada frame** (agente `frame-critic`): producto igual a la maestra, el cambio pedido pasó, anatomía (cada mano hasta el
  hombro), sin letras ni marcas, sin cosas pegadas o flotando, perspectiva de una sola cámara.
- Mostrar al usuario **al lado del cuadro del competidor**, con las fallas anotadas. Él da el OK.
- Si falla: el agente `prompt-fixer` corrige UN cambio y anota la lección. Máx. 3 intentos; después, parar y mostrar.

## 5. Clips
| Situación | Herramienta (480p) |
|---|---|
| Fuente realista, cambio de 1-2 objetos, el movimiento se queda | Genjutsu (referencias sobre gris medio, video sin texto) |
| Cambiar personas, manos, ropa, lugar o diálogo manteniendo el movimiento | Seedance 2.5 edit (`video_edit`) |
| Escena nueva desde nuestros frames | Seedance 2.5 `omni_reference` con frames como referencias numeradas |
| Inicio y final de la misma escena, cambio simple (unboxing) | MAGI-2 (sí usa slots de inicio/final) |
- Prompt de video con **tiempos** ([0-1.5 s] …), cámara copiada de la referencia, solo los movimientos que hay en la referencia,
  el producto **señalado por imagen** (no descripto), "Real-time speed, no slow motion", "no warping, no morphing", sin subtítulos.
- La menor cantidad de segundos posible (mín. 4). Tomas cortas seguidas → un clip de 4-5 s con cortes duros.
- Mandar, guardar el job ID, parar. Revisar cuando el usuario avise.
- **QA de video como espectador**: ¿se nota en el celular? Producto que muta, manos raras, gente congelada, texto residual.

## 6. Edición (Claude la hace completa)
- Cortes al ritmo de la canción, revelación ~5 cuadros después de que aparece el producto, hook de 3-5 s con el producto antes de ~4 s.
- Texto blanco con borde negro, siempre en el mismo lugar, emojis iOS grandes, jerga argentina; un bloque por parte; CTA de comentario.
- Mezcla a −14 LUFS; en hooks con voz la canción ~9-10 dB debajo. Avisar que Claude no escucha.
- Topaz a 1080p solo de los clips aprobados. Entrega 1080×1920, 30 fps, <10 MB para subir por Chrome.
- Detalle: `knowledge/edicion-y-sonido.md`, skill `reel-text-and-emojis`.

## 7. Publicar y medir
- Solo cuando él lo pide (skill `publish-reel`). IG vertical 9:16, TikTok con el primer cuadro de portada, link en la bio.
- **NUNCA poner la etiqueta de IA** (apagarla en IG, TikTok y FB).
- Anotar vistas en `products/<slug>/resultados.csv`. Outlier → variaciones de ese concepto ya. Split test: un cambio por vez.
- Kill rule: 15-20 reels de conceptos distintos en 2 semanas sin ninguno >50k → proponer cortar el producto.

## 8. Guardar (siempre)
README del producto, carpeta del proyecto, `knowledge/feedback.jsonl`, `PROGRESS.md`, `HANDOFF.md`, commit y push.
*Por qué:* el repo es la memoria entre dispositivos y sesiones. Lo que no se guardó, se pierde (nos pasó con herramientas que
vivían solo en el sandbox y se borraron a las 24 h).

## Lo que más nos costó aprender (resumen)
1. Analizar la física del competidor antes de generar.
2. Un cambio por pasada; partir siempre de una foto real; nunca de una base con errores.
3. Nunca pasar referencias que contradicen lo que querés (otra persona, el objeto viejo, el error).
4. No cambiar de modelo a mitad de camino; una imagen por ronda con un prompt excelente.
5. QA de anatomía en cada frame con personas.
6. Una foto = una cámara (perspectiva).
7. Nunca blur, nunca composites, nunca "usable" con fallas.
8. Mostrar todo al lado del competidor; el usuario decide.
