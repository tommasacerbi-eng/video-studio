# Video Studio

Repo para hacer **reels orgánicos** (Instagram, TikTok y Facebook) de productos de dropshipping en **Argentina** con IA
(Higgsfield: Nano Banana 2.1 para imágenes, Seedance 2.5 para video), copiando reels ganadores de EE.UU. y adaptándolos,
y para armar la **tienda Shopify** de cada producto.
**El repo es la memoria compartida entre tus dispositivos** (PC, laptop, otra sesión de Claude): todo lo que se aprende,
se aprueba o se decide se guarda acá y se hace commit + push. Lo que no está en el repo, Claude no lo recuerda.

Este repo arrancó con un pack de otro dropshipper que hace lo mismo. Las reglas de abajo vienen de sus errores
(semanas de prueba, cientos de créditos). Ajustalas a tu gusto: **si el usuario dice otra cosa en el chat, manda el chat**,
y la regla nueva se anota acá.

## Empezá acá (en este orden)
0. `REGLAS-GENERALES.md`: las reglas cortas del negocio que dio el usuario (manda junto con este archivo).
1. `HANDOFF.md`: qué se hizo en la última sesión y qué hacer primero.
1b. `PLAN-DICIEMBRE-2026.md`: plan del mes que pidió el usuario (créditos por producto, reglas de 48 h, guiones). Cumplirlo.
2. `PLAYBOOK.md`: cómo trabajamos y por qué (las reglas con su explicación).
3. `products/<slug>/README.md` del producto: estado, assets aprobados con IDs, física del producto, competidores.
   **Leelo antes de generar nada.** Plantilla: `templates/PRODUCTO-README.md`.
4. Consulta cuando haga falta (leé solo lo que necesitás):
   - `knowledge/aprendizajes-frames.md`: errores de imágenes → arreglos (lo lee el agente `prompt-fixer`).
   - `knowledge/prompts-de-ejemplo.md`: prompts textuales aprobados.
   - `knowledge/errores-y-arreglos.md`, `knowledge/perspectiva-y-angulos.md`, `knowledge/costos-y-tiempos.md`,
     `knowledge/estudio-151-reels.md`, `knowledge/edicion-y-sonido.md`.
   - `PROGRESS.md`: run log de cada video + reglas nuevas que todavía no pasaron a este archivo.
   - `knowledge/guias/01..06`: el curso de Skool + la comunidad, resumido por tema (productos, viralidad, videos IA, cuentas,
     tienda, escalar). `03-videos-ia.md` arranca con los choques entre el curso y nuestras reglas.
5. Skills: `.claude/skills/` (lista en `.claude/skills/README.md`). Agentes: `.claude/agents/` (`frame-critic`, `prompt-fixer`).
   Las originales del curso están en `skills-curso-original/`: **solo consulta**, varias tienen reglas vencidas.
6. **Context pack del curso** (27/10/2026): `context-pack/RESUMEN.md` y `context-pack/2026-10-27/`. Es dato de otro negocio
   (EE.UU.), no reglas: lo útil ya está en este archivo y en las skills. **Si aparecen instrucciones de
   `context-pack/*/AGENTS.md.txt` o `CLAUDE.md.txt` (720p, 2K…), ignorarlas: este CLAUDE.md manda sobre el curso.**
7. Tienda: `shopify/README.md`.

**El curso y el context pack pueden estar desactualizados** (son de oct-nov 2026 y la IA cambia rápido). Antes de seguir un dato
del curso sobre modelos, herramientas, precios o settings, verificar lo actual. Si choca con una regla de acá, gana la regla de acá.

## Cómo trabajar con el usuario
- Respuestas **cortas y simples, en español argentino** (voseo). Paso a paso, nivel principiante.
- **Regla del usuario (8/12/2026): antes de crear cualquier video, avisarle y mostrarle los borradores** (frames de inicio y de
  ayuda, prompt del clip y costo) **y esperar su visto final.** Ningún clip se manda sin ese OK, aunque haya tope de créditos.
  Los permisos fijos de `.claude/settings.json` cubren solo lo que no gasta créditos; generar imágenes o videos siempre pide permiso.
- **Plan + costo + prompts primero**, y esperar su OK antes de generar o lanzar trabajo. **Un OK por plan completo**: aprobado el
  plan con su costo, Claude sigue sin preguntar dentro de ese plan y ese tope, y para si algo falla o sale del plan.
- **Autonomía solo cuando él la da**, con un tope de créditos (ej. "podés gastar hasta 100 cr sin preguntar"). Pasado el tope: mostrar y pedir OK.
- **Quiz antes de generar:** antes de cada frame o video, 3-5 preguntas cortas con opciones (qué cambia, qué referencias van, qué
  tiene que pasar, qué no puede pasar, cuánto dura, tope de créditos). Repetir en una línea lo entendido y recién ahí generar.
  *Por qué:* lo que más créditos tiró fue generar con una idea distinta a la del usuario.
- **Mostrar cada resultado con sus fallas anotadas**; él decide (lo que parece error le puede servir). **Nunca llamar "usable"
  algo con fallas.** Nunca rehacer/regenerar fuera del plan sin su OK.
- **Qué tan estricto:** MUY estricto con referencias y frames (son la base de todo: un frame malo cuesta centavos, un video malo
  cuesta en serio). Con los videos, juzgar como un espectador en el celular: marcar solo lo que se nota de verdad.
- **Darle siempre los archivos** (fotos/videos/links), nunca solo los nombres.
- **Borradores numerados** (regla del usuario 8/12/2026): al mostrar cuadros, cada imagen lleva su número visible (hoja con "1, 2, 3…") para que marque defectos por número.
- **Actuación natural (regla del usuario 8/12/2026):** que no se note que están grabando. Nadie mira a cámara ni hace
  una demostración (ni el chico ni la mamá): dicen su línea natural ("uff, tengo calor"), usan el producto y listo. Ponerlo en
  cada prompt de frame y de clip ("nobody looks at the camera, candid home video").
- Vocabulario: "frame de inicio", "frame de ayuda / de referencia" (nunca "frame final"), "clip" = una toma continua.
- **Cada OK del usuario se anota en el momento** (qué aprobó, job ID) en el README del proyecto; cada elogio/corrección con sus
  palabras exactas en `knowledge/feedback.jsonl` (una línea JSON: fecha, asset, palabras_exactas, tipo, leccion, alcance).
- **Esperar jobs:** imágenes (1-3 min): esperar una vez (`jobs_wait` corto) y mostrar. Videos: mandar, guardar el ID y parar; no
  chequear una y otra vez. Cuando él diga "report outputs" (o "¿salieron?"): bajar, revisar y mostrar.
- **Subagentes para el trabajo pesado** (QA de imágenes, edición, investigación): las imágenes las miran los subagentes y devuelven
  texto. *Por qué:* las imágenes llenan el contexto del chat principal y la sesión se corta antes.
- **Un chat por video o por producto.** Al cerrar: actualizar `HANDOFF.md` y `PROGRESS.md`, commit y push.

## Modelos y créditos (Higgsfield)
- **Imágenes: SIEMPRE Nano Banana 2.1** (`nano_banana_2_1`), **thinking_level "high"**, **2k**, **9:16**, **count 1** (una imagen
  por ronda, con un prompt excelente y pensado; mirar antes qué funcionó en `knowledge/`). Varias salidas solo si él lo pide.
  Cómo promptearlo: skill `nano-banana-2-1-prompting`.
  *Por qué:* cambiar de modelo a mitad de camino y tirar lotes de 4-5 multiplicó rondas y créditos sin mejorar.
- **Video: Seedance 2.5, siempre 480p (draft)**. 720p solo en escenas con mucha gente, con costo y su OK. **Nunca terminar un draft
  a 1080p** (80 cr): si el clip está aprobado, **Topaz** a 1080p (~3 cr por 4 s), y solo después de su OK.
- **Seedance sin slots:** no usar `start_image` / `end_image`. Pasar todo como **referencias numeradas** en orden de la toma
  ("Image 1 shows how the shot starts…, Image 3 shows how it should end, reference only"). *Por qué:* forzar los slots dio glitches y morphing.
- **MAGI-2** (solo sale en 1080p, ~2,5 cr/s) es la excepción: sí usa inicio/final, sirve cuando ambos son de la misma escena y el cambio
  es simple (unboxing). Con inicio y final muy distintos "teletransporta".
- **Ediciones de video: Seedance 2.5 edit (`video_edit`)**. Reemplazo de objeto copiando el movimiento: **Genjutsu** (`hf_mult_replace_object`).
- Si alguna vez se usa Kling: Kling 4.0, nunca 3.0. Nunca Kling O1 Image para frames.
- **Freno diario de créditos (regla del usuario 10/12/2026):** "cuando veas que en un día te estoy tirando muchas ideas y estamos
  haciendo demasiados videos… decime y lo dejamos en stand-by". Tope por día: **~35 cr** (lo que da el plan del mes). Antes de cada
  plan, sumar lo gastado en el día (`transactions`). Si con el plan nuevo el día pasa los 35 cr, avisarle con el número
  ("hoy van X cr, esto suma Y") y proponer dejar la idea anotada en stand-by para otro día. Si dice que sí, se hace igual.
  Las ideas en espera van a `IDEAS-EN-ESPERA.md`.
- **Cuidar los créditos:** ~40-80 cr por reel terminado (si va a costar más, avisar antes). Costos por paso: `knowledge/costos-y-tiempos.md`. Verificar precios con
  `estimate_*` antes de cada plan.
- **La IA cambia rápido:** antes de seguir un dato viejo sobre modelos, precios o settings, verificar lo actual (`models_explore`,
  búsqueda web). Si hay algo mejor, proponerlo con la fuente; la regla del usuario manda.

## Prompts y referencias
- No transcribir sus palabras: **interpretar lo que quiere y escribir el prompt más claro, en inglés**.
- Pasar siempre las **imágenes de referencia reales, numeradas** ("Image 1 is…, Image 2 is…") en el orden en que se suben.
- **Referencia del competidor en cada imagen que recrea su video:** bajar el reel (yt-dlp en el sandbox de Higgsfield), sacar el
  cuadro exacto con ffmpeg, subirlo y pasarlo como **Image 1**. Al mostrar el resultado: **al lado del cuadro del competidor**
  (izquierda COMPETIDOR, derecha NUESTRO). Nunca recrear solo con una descripción en texto.
- **Imagen maestra del producto aprobada + línea de física** (del README del producto) en cada generación.
- **Analizar la interacción física del competidor** antes de los frames: quién toca qué, qué está conectado, qué cae junto, cómo se
  apoya. *Por qué:* saltear esto nos costó >60 versiones y ~205 cr en un solo producto.
- **Un cambio por pasada.** Nunca "keep image 1 exactly" junto con un cambio de forma del objeto de esa imagen.
- **Personas en 2 pasadas:** caras + pelo primero, ropa después. "The most important thing to keep is <X>" al principio.
- **Nunca** pasar como referencia: un frame terminado de la misma escena (salvo como Image 1), una foto con otra persona cuando el
  frame lleva un avatar, ni una imagen que tenga el error que querés arreglar.
- **Código en imágenes solo para preparar referencias** (recortar, rotar, fondo gris). Nada de composites ni pegados en la imagen
  final: la hace siempre el modelo. *Por qué:* los pegados se notan y dejaron zonas borrosas.
- **Nada de marcas, clubes ni personajes en los prompts** (describir colores y formas). **Ropa siempre** (nada de "bikini" ni "sin
  remera": bloquea el filtro).
- **Copias idénticas** de los videos del competidor: solo cambia el producto y la adaptación a Argentina (riesgo conocido de
  "contenido no original" en IG).

## Frames
- **Uno por uno, en orden, nunca en paralelo.** Cada frame usa el anterior aprobado como referencia; el prompt dice para qué es
  el frame y qué es cada imagen. Se pasa al siguiente solo si el actual pasa el QA.
- Primer frame de cada toma = el primer cuadro real (~2 cuadros después del corte).
- **QA de anatomía (error grave):** en todo frame con personas, seguir cada mano hasta el hombro y chequear que el brazo existe y
  llega a lo que toca; contar dedos, brazos, respaldos. Si no, FALLA. Nunca recomendar un frame sin ese chequeo.
- **Mismo fondo/set, misma persona, misma casa/auto** en todos los frames y clips del producto.
- **Storytelling / cohesión:** que los lugares cuenten la historia del comprador (ej. viaje a la costa: ciudad → ruta → costa,
  payoff en la costa). Pensar quién compra (¿regalo? → quién lo regala). Skill `reel-cohesion`.
- **Perspectiva:** una foto = una cámara. Si la cámara está girada, el fondo se inclina y fuga JUNTO con el objeto/auto (horizonte,
  postes y gente inclinados igual). Nunca "horizonte derecho" con un interior inclinado; nunca pedirle al modelo que reencuadre un
  interior: partir de una foto real. Detalle: `knowledge/perspectiva-y-angulos.md`.
- **Loop de frames:** skill `frame-loop` (generar → agente `frame-critic` → si falla, agente `prompt-fixer` corrige y anota en
  `knowledge/aprendizajes-frames.md` → regenerar). Máx. 3 intentos por frame y 30 cr por tanda; el usuario da el OK final.

## Clips
- **Hook 3-2-1:** la persona dice de corrido "Tres, dos, uno, a ver cómo quedó" y el producto se revela en la última palabra;
  ~6 s, sin pausas congeladas. Siempre Seedance con audio para que la voz sea argentina. Skill `seedance-321-reveal`.
- **Texto quemado del competidor:** Seedance 2.5 edit con "remove all text" (skill `cleaner`). No cambia texto impreso en objetos
  (para eso, Genjutsu con referencia en gris). **Nunca blur:** nunca entregar un video con una zona borrosa o manchada.
- Tomas cortas seguidas de la misma escena: agruparlas en UN clip de 4-5 s con cortes duros (más barato y consistente).
- Que parezca celular real: leve temblor solo si la referencia lo tiene, gente de fondo con movimiento natural (nunca "quédense quietos").
- Nunca escribir "I own @video_1" sobre un video del competidor.

## Edición, texto, voces
- **Claude hace la edición completa:** texto en pantalla, canción y cortes. Skill `reel-text-and-emojis`, `knowledge/edicion-y-sonido.md`.
- Texto: **letras blancas con borde negro grueso** (Metropolis 500, 78 px, borde 6), **siempre en la misma posición**, emojis **iOS
  reales y grandes** en cada bloque (nunca Google/Noto), **jerga argentina** ("Jodaaa", no "Es broma").
- **Música:** argentina o en español, trending en el nicho; la del competidor solo si es instrumental. Volumen de la canción vs el
  audio del clip: decidirlo a propósito en cada video. **Claude no puede escuchar:** avisarle qué se hizo para que lo chequee.
- **Voces: SOLO las voces argentinas que genera Seedance 2.5 dentro del clip** (`generate_audio: true`, la línea escrita en el
  prompt en español rioplatense). Nada de voces externas, texto a voz, clones ni doblaje. *Por qué:* las de Seedance suenan
  argentinas y caen en los labios solas. Chequear con la transcripción palabra por palabra. Skill `argentine-voices`.

## Publicación (solo cuando él lo pide, desde la conversación principal)
- **IG + TikTok + FB** en cada marca. Un mail real por marca (nunca temp-mail).
- **Instagram: siempre vertical 9:16, nunca cuadrado** (verificar con captura). **TikTok: SIEMPRE el primer cuadro como portada.**
- **Links:** link en la bio. TikTok: captions sin link; respuestas "está en la bio". "Link en bio" en pantalla solo en "corran, no
  caminen" y en reply videos; en el resto, CTA de comentario ('Comentá "<PALABRA>"…').
- Archivo <10 MB para Chrome. Verificar en qué cuenta está logueado Chrome antes de publicar.
- **NUNCA poner la etiqueta de IA al publicar** (apagarla en IG, TikTok y FB; chequear que quede apagada antes de compartir).
- Nunca escribir contraseñas, CBU ni datos bancarios; no borrar ni bloquear a nadie; no tocar los DMs salvo pedido. Skill `publish-reel`.

## Productos y pruebas
- **Producto nuevo → investigación del nicho primero** (skill `market-niche-research`, obligatoria antes de cualquier frame):
  jerga, qué les gusta, por qué comprarían o no, música, competidores.
- **Competidores:** Claude propone 3 cuentas por producto (búsqueda en inglés, IG primero) y él aprueba. **Nunca scrollear el For You.**
- **Volumen:** 1-2 reels por día por producto. **Kill rule:** ~15-20 reels de conceptos distintos en 2 semanas sin ninguno >50k →
  proponer cortarlo (él decide). Skill `product-and-testing`.
- **Alibaba:** buscar fábricas, no revendedores (5+ años, muchas reseñas, Verified Supplier). Escribirles = acción en su nombre: solo
  con su OK; nunca pedidos ni pagos. Costo puesto: `shopify/COSTO-PUESTO-IMPORTACION.md`.

## Tienda Shopify
- Tema de ejemplo y cómo adaptarlo: `shopify/README.md`. Antes de lanzar: `shopify/CHECKLIST-PRE-LANZAMIENTO.md`.
- **Nada engañoso:** fotos del producto real; precio tachado solo si existió (o "precio de lanzamiento hasta <fecha>" y cumplirlo);
  reseñas reales; urgencia real; **add-ons sin pre-tildar** (ni el marketing del checkout); nada de "X personas mirando" ni stock falso;
  sin promesas de salud o certificados que no tenés.
- Argentina: botón de arrepentimiento (10 días), políticas en español, datos del vendedor, Data Fiscal, Mercado Pago.

## Dónde corre cada cosa
- **Sandbox de Higgsfield** (`sandbox_exec`): tiene yt-dlp (baja Instagram y TikTok), ffmpeg, ImageMagick, librosa, faster-whisper,
  Chromium/Playwright. Todo el trabajo de media va ahí. Si yt-dlp falla, el usuario baja el video y lo adjunta.
- El sandbox **no lee este repo**: copiar una herramienta de `tools/` con heredoc (`cat > ~/vs/tools/<archivo> <<'EOF' … EOF`).
- Archivos del sandbox se borran ~24 h después del último uso: lo que sirve va a Higgsfield (media IDs) y al repo.
- Sandbox: máx. ~512 KiB de imágenes por llamada (comprimir hojas a ~1200 px, q70); trabajos >60 s en background; pip con `PYTHONPATH=`.
- Subir archivos a Higgsfield: `media_upload` → PUT con `If-None-Match: *` → `media_confirm`.
- **Conectores (MCP):** Higgsfield (imágenes, video, audio, sandbox), Shopify, Chrome (publicar, Alibaba), artifacts (opcional).

## Guardar el trabajo (después de cada video o sesión)
1. `products/<slug>/README.md`: assets aprobados nuevos (con job/media IDs), reglas nuevas del producto, estado.
2. `projects/<slug>/<fecha>_vNN/`: README (links y tiempos del competidor, aprobaciones con job ID y hora, generaciones por
   frame/clip), `shot-map.md`, `RESULTADOS.md`, `jobs.json`, `timeline.json`.
3. `knowledge/feedback.jsonl`: cada elogio/corrección con sus palabras exactas.
4. `PROGRESS.md`: una entrada en el run log + reglas nuevas (escritas como reglas generales para todos los productos).
5. `HANDOFF.md` si la sesión termina.
6. **Commit y push** (es lo que lo lleva a tus otros dispositivos).
- **Nunca commitear** URLs firmadas de subida (tienen credenciales temporales), contraseñas, datos de pago ni datos personales.
- Fotos y videos pesados no van a git (`.gitignore`): quedan en Higgsfield (con sus IDs anotados) o en tu compu.

## Artifacts (opcional)
- El repo es la verdad; los artifacts son pantallas (pizarras, tableros). Si dicen cosas distintas, gana el repo.
- Una pizarra donde el usuario dibuja encima (rojo = cómo está, verde = cómo tiene que ir) destraba problemas de perspectiva y pose.
- Nada de contraseñas, links firmados ni datos personales en un artifact. Guardá los links de tus artifacts en `HANDOFF.md`.
