# 03 — Videos con IA (la guía más importante)

Guía armada del curso (Skool), los 7 skills originales del curso (`skills-curso-original/`) y la comunidad The Vitality.
Fuentes entre corchetes: `[c_aivideo_05]` = nota de lección, `[skill: seedance-321-reveal]` = skill del curso,
`[comunidad: Autor MM-DD]` = post. Los prompts y plantillas quedan **en inglés, textuales**.
Lo de la comunidad son reportes de campo, no hechos.

---

## 0. Choques con las reglas del usuario

Las reglas del usuario **mandan**. Esta sección no cambia ninguna regla: lista dónde el curso o la comunidad dicen otra cosa,
para que el usuario decida. Formato: **Curso/comunidad dice** → **Regla del usuario** → **Recomendación**.

1. **Modelo de imagen para frames**
   - Curso/comunidad: "ChatGPT Image 2 / 2.5 para básicamente todo; ChatGPT domina la generación de imágenes" [c_aivideo_08]; imagen de producto hecha en la app de ChatGPT [c_aivideo_03]; Adonis usa Nano Banana 2.1 [c_aivideo_05]; todos los skills del curso usan `gpt_image_2` [skill: cleaner] [skill: competitor-reel-swap] y piden el frame final "via GPT Image 2" [skill: seedance-321-reveal] [skill: seedance-drop-reveal]; en la comunidad, Max: "Nano Banana buns most of the time, GPT Image 2.6 is fire", Eric C: "Sunburst 2.6 looks more realistic" [comunidad: 11-22].
   - Regla del usuario: frames solo con Nano Banana Pro (nada de GPT Image 2.6).
   - Recomendación: mantener Nano Banana Pro. El curso mismo dice que el modelo "no importa tanto"; lo que importa es una primera imagen realista [c_aivideo_08]. Si un tipo de toma falla seguido con NBP, ofrecerle al usuario una comparación (con Nano Banana 2.1, que él permite en comparaciones) en vez de cambiar de modelo por nuestra cuenta.

2. **Resolución de imagen**
   - Curso/comunidad: Adonis 9:16, **2K**, "medium" [c_aivideo_05]; los skills `cleaner` y `competitor-reel-swap` en 2K [skill: cleaner] [skill: competitor-reel-swap]; Max: rehacer el frame "at 2k" [comunidad: Max Monaldi].
   - Regla del usuario: imágenes en **1k** hasta que él diga otra cosa.
   - Recomendación: mantener 1k. Si algún frame héroe o la imagen maestra del producto sale con detalle pobre, proponer 2k solo para esa imagen y esperar su OK.

3. **Una generación por ronda**
   - Curso/comunidad: Adonis genera lotes de ~4 (y de 3) copias por llamada y elige la mejor [c_aivideo_05]; la comunidad genera 10 diseños de producto a la vez [comunidad: Anthony 11-16, Max]; `competitor-reel-swap` paso 6 "batch the full set across new backgrounds/avatars in parallel" [skill: competitor-reel-swap].
   - Regla del usuario: 1 sola generación de imagen por ronda, con prompts muy específicos.
   - Recomendación: mantener 1 por ronda. Proponerle al usuario, como excepción a decidir, el lote de 10 diseños solo para explorar diseños nuevos de producto (ej. variantes de la taza the mug brand).

4. **Frames uno por uno, en orden**
   - Curso/comunidad: "generá todos los frames" y multiplicá en paralelo [skill: competitor-reel-swap]; "varias pestañas generando 3, 4, 5+ videos al mismo tiempo — 100% deberías hacerlo" [c_aivideo_01]; varias pestañas de Claude a la vez [comunidad: Finley /warming].
   - Regla del usuario: frames de un video uno por uno, en orden, cada uno usando el frame anterior aprobado como referencia; el prompt dice para qué es el frame y qué es cada referencia.
   - Recomendación: mantener la regla. No choca con el paralelismo si se paraleliza **entre productos o entre videos distintos** (subagentes), y nunca dentro de la secuencia de frames de un mismo video. El "hero frame lock" del curso (§9.2) coincide con la regla del usuario.

5. **Resolución de video**
   - Curso/comunidad: los skills usan `seedance_2_0` a **1080p**, modo std ("nunca fast") [skill: competitor-reel-swap]; Sai pasó a Seedance 2.0 directo a 1080p [comunidad: Sai J 11-09]; Finley y Sai prefieren 720p + upscale; "480p sale pastoso con multitudes o varias personas" [comunidad: Finley 10-23, Sai]. A favor de la regla: Adonis "usá la calidad más baja y los segundos mínimos" [c_aivideo_05]; Soufiane y Max: Seedance 2.5 480p + Topaz 1080p es lo de mejor relación precio/calidad [comunidad: 11-15].
   - Regla del usuario: recreaciones/generaciones de video siempre a **480p**.
   - Recomendación: mantener 480p (+ Topaz como en nuestro pipeline). Para tomas con multitud o varias personas (ej. escenas de restaurante de the waiter lamp), preguntarle al usuario si acepta 720p como excepción, mostrando el costo extra.

6. **MAGI antes que Seedance**
   - Curso/comunidad: el curso nunca menciona MAGI; dice "la mayoría usa Genjutsu + Seedance 2.5" [c_aivideo_05]. Ranking de Fortuna Boy: 1) Seedance 2.5 480p + upscale, 2) Genjutsu, 3) Kling 4.0; Wan y otros andaban ~1 de cada 10 [comunidad: Fortuna Boy 11-08]. Fallbacks mencionados: Wan 3.0, Genjutsu Lite, Gemini Omni Flash [comunidad: varios].
   - Regla del usuario: usar MAGI antes que Seedance cuando se pueda porque es más barato, salvo que un modelo más barato cause más errores y termine costando más.
   - Recomendación: mantener. No hay datos de la comunidad sobre MAGI, así que conviene anotar en una tabla por tipo de toma cuándo MAGI salió peor que Seedance (es el tip 2 de Claude del curso [c_aivideo_07]). Wan 3.0 / Genjutsu Lite / Gemini Omni Flash no están en las reglas del usuario: solo con su OK.

7. **Versión de Seedance y "edit" en vez de Ad Multiplier**
   - Curso/comunidad: los skills del curso están escritos para **Seedance 2.0** [skill: seedance-321-reveal] [skill: seedance-drop-reveal] [skill: seedance-replicator]; el video de Adonis usa **Seedance 2.5** para el "background swap"/edición con referencia de video [c_aivideo_05]. El curso no menciona Ad Multiplier.
   - Regla del usuario: no usar Higgsfield Ad Multiplier; usar Seedance 2.5 (edit).
   - Recomendación: no hay choque real: el método de Adonis (producto + video de referencia + instrucción corta) ya es Seedance 2.5 edit. Usar las plantillas del curso con Seedance 2.5 y cambiar el encabezado "SEEDANCE 2.0" por la versión que se use.

8. **El frame final solo como referencia**
   - Curso/comunidad: `seedance-321-reveal` y `seedance-drop-reveal` dicen que el END frame es **obligatorio** ("No end frame = broken reveal"; si falta, "stop", no escribas el prompt) y lo ponen como "End frame: Image 2" [skill: seedance-321-reveal] [skill: seedance-drop-reveal]. A favor de la regla: Adonis: "nunca uses los slots de start o end frame"; pasá la imagen como referencia [c_aivideo_05]; Sai: los end frames hacen que todo se deforme, salvo que el end frame sea exactamente la misma imagen con solo el cambio [comunidad: Sai J 11-11].
   - Regla del usuario: en Seedance, el frame final se pasa solo como referencia de cómo debe terminar la toma, nunca como último frame obligatorio.
   - Recomendación: mantener. La imagen del producto revelado o de la góndola sigue siendo necesaria (es lo único que le muestra al modelo el producto oculto), pero va como **imagen de referencia** ("Image 2 shows how the shot should end"), no en el slot de end frame. Los "size locks" de las plantillas siguen valiendo.

9. **Kling solo 4.0**
   - Curso/comunidad: la comunidad usa Kling 4.0 (a 1080p, 12 cr / 3 s) y también "Kling video edit pro" (6 cr) sin decir versión [comunidad: Sai J 11-09]; Finley: Kling 4.0 para clips cortos básicos o con problemas de copyright en Seedance; Laisvydas y Nikolai: no les gustó el movimiento de Kling 4.0 (cinematográfico, rígido) [comunidad: 10-22].
   - Regla del usuario: Kling siempre 4.0, nunca 3.0. Además, los créditos de Kling se terminaron (16/11/2026) y el video va a Seedance en Higgsfield. El modelo de imagen de Kling (Kling O1 Image) no se usa nunca.
   - Recomendación: si se usa Kling, que sea 4.0, a 480p, y solo como fallback (IP flags o "edit" que copia el movimiento 1:1). Confirmar la versión antes de usar "video edit pro".

10. **Genjutsu sin frames generados y con referencias en fondo gris medio**
    - Curso/comunidad: "Para trabajos de Genjutsu que necesitan una imagen nueva (otro producto/fondo), hacela con ChatGPT" [c_aivideo_08]; si el producto se deforma en el hook de origen, rehacé el hook con un primer frame nuevo [c_aivideo_05]; Genjutsu muchas veces no borra captions por prompt → limpiar con VMake o "rehacer con imágenes de referencia sin texto" [comunidad: 11-13].
    - Regla del usuario: Genjutsu no necesita frames generados; usa referencias del objeto sobre fondo gris medio.
    - Recomendación: mantener. Para Genjutsu: video fuente sin texto (regla del usuario) + foto del producto sobre gris medio (skill reference-selection), sin generar frames. Si el hook de origen está deformado, esa toma se pasa a Seedance/MAGI desde un frame, y eso entra en el plan con costo para que el usuario lo apruebe.

11. **Mostrar plan + costo y esperar el OK**
    - Curso/comunidad: los skills del curso dicen "Quality defaults — ALWAYS apply, never ask" y "don't interrogate, use the defaults and move" [skill: competitor-reel-swap] [skill: seedance-321-reveal] [skill: seedance-drop-reveal]. A favor de la regla: "Antes de cualquier generación, haceme 3-5 preguntas" [c_aivideo_07] [comunidad: Dylan Cantley 10-26].
    - Regla del usuario: salvo que diga "autónomo", mostrar el plan (y el costo) y esperar su OK antes de generar.
    - Recomendación: mantener. Meter las 3-5 preguntas del curso adentro del plan (ángulo, fondo, quién sostiene el producto, qué cambia respecto al frame anterior), con el costo estimado.

12. **Nunca regenerar sin consentimiento**
    - Curso/comunidad: "rehacelo un millón de veces hasta que esté perfecto" [b_virality_01] [a_products_08]; "regenerá ese clip y listo" [c_aivideo_08]; "describí qué salió mal y regenerá" [c_aivideo_04]; "Regenerate rejects with a sharper prompt" [skill: competitor-reel-swap]; una cuenta nueva necesita 3-4 regeneraciones por video bueno [c_aivideo_06].
    - Regla del usuario: nunca rehacer/regenerar nada sin su consentimiento. Se muestra cada resultado con notas de defectos y él decide (lo que Claude ve como error puede estar bien para él).
    - Recomendación: mantener. El "fix loop" del curso se convierte en: mostrar el resultado, anotar el defecto puntual y dónde está, proponer el prompt de arreglo y su costo, y esperar el OK. Ojo: `CLAUDE.md` dice "Claude juzga la calidad y arregla fallas dentro de los límites de reintentos y créditos", lo que choca con esta regla de memoria. El usuario tiene que decidir cuál vale.

### Otros choques menores (también los decide el usuario)
- **Composites con código**: el skill `cleaner`, si la IA sigue alucinando, propone `remove_background` + composición con ImageMagick y verificar píxeles [skill: cleaner]. Regla del usuario: nada de composites, recortes ni pegado con código; pasar las referencias completas al modelo. → No usar ese fallback.
- **Fondo como referencia "solo interna"**: Adonis usa la foto de Pinterest solo para que Claude entienda la escena y NO la pasa a la generación [c_aivideo_05]. Reglas del usuario: dar siempre las imágenes de referencia reales, y mantener el fondo elegido en todos los clips/frames. → Primer frame de un producto nuevo: Pinterest como guía está bien. Una vez aprobado un fondo, el frame aprobado va como referencia.
- **Texto en pantalla**: los skills del curso nunca ponen texto ("el usuario agrega captions y audio en su editor") [skill: competitor-reel-swap] [skill: seedance-background]. Memoria del usuario: Claude hace la edición completa con texto (blanco con borde negro, Metropolis 500 en the crest projector, emojis iOS). `CLAUDE.md` todavía dice "sin texto en pantalla". → Generar sin texto está bien en todos los casos (el texto va en la edición). El usuario tiene que resolver la contradicción entre `CLAUDE.md` y su memoria.
- **Diálogo**: la plantilla 3-2-1 trae la línea en inglés "Three, two, one — let's see how it comes out." [skill: seedance-321-reveal]; `seedance-background` fuerza salida muda [skill: seedance-background]. Regla nuestra: SOLO voces argentinas generadas por Seedance en el clip → la línea en argentino ("Tres, dos, uno, a ver cómo quedó").
- **Slot de start frame**: Adonis tampoco usa el slot de start frame; pasa la imagen inicial y el producto como referencias [c_aivideo_05]. Nuestro pipeline (shot-clips) usa start_image. → Probarlo como test A/B solo si el usuario quiere.
- **Cláusula de propiedad**: `seedance-background` abre con "I own @video_1 and all rights to it" para pasar los clasificadores [skill: seedance-background]. Es verdad solo con videos **propios**. → Nunca usarla con el video de un competidor: sería una afirmación falsa.

---

## 1. Dónde está el video IA en el negocio

- El video IA está "cerca del fondo de la lista": importan mucho más la investigación/testeo de productos y la estrategia de testeo/viralidad. **75% productos / 25% video** [c_aivideo_01] [c_aivideo_05].
- Es una habilidad de principiante y cambiante: cada uno termina con su propio método [c_aivideo_01].
- Primera prioridad: **videos súper realistas**. Diseño elegante, sistemas propios y eficiencia avanzada vienen después [c_aivideo_01].
- El realismo es el factor #1 del video una vez que tenés buen producto; videos poco realistas = depender solo del producto [a_products_01].
- Meta: en la **primera semana**, 8-10 videos lo bastante realistas como para que la mayoría no note que son IA y puedan viralizarse. No te quedes más tiempo en "modo aprender video" [c_aivideo_01] [c_aivideo_05].
- "Todo lo que necesitás para videos top es Higgsfield" + videos virales de competidores (o cualquier viral de un producto del rubro) para basarte. Claude + skills + MCP solo optimizan [c_aivideo_02].
- Comunidad: "video creation is the easy part"; todos coinciden en que la calidad de la imagen es todo: frames perfectos primero, después animar [comunidad: 11-17/11-22].

## 2. Setup

- Claude Pro **$20/mes**; si te pasás de uso, **$100/mes** ("nunca te vas a quedar sin uso") [c_aivideo_02]. Adonis usa un plan de ~$200/mes porque tiene muchos creadores; no hace falta [c_aivideo_05].
- Skills: bajalos de los recursos de la lección → Claude → Customize → Skills → Add → Upload skill → subí todos. Funcionan pasivos: no hace falta nombrarlos [c_aivideo_02].
- MCP: Customize → Connectors → Add → Custom connector → pegar `https://mcp.higgsfield.ai` → nombre "Higgs Field MCP" → Continue → Add → iniciar sesión en Higgsfield [c_aivideo_02].
- Los 7 skills del curso: cleaner, competitor-reel-swap, seedance-321-reveal, seedance-background, seedance-drop-reveal, reel-extractor, seedance-replicator [c_aivideo_02]. Se pisan con los nuestros: conviene fusionar sus mejores ideas en nuestros skills y no instalarlos al lado (evitar que dos skills se disparen con el mismo pedido, ej. competitor-reel-swap vs make-video) [c_aivideo_02 APPLY].
- Claude Code vs Claude chat: "literalmente lo mismo", respuestas un poco mejores y más fácil con cosas con copyright; los primeros seis dígitos se hicieron en Claude normal [c_aivideo_05]. Comunidad: Claude Code para todo; no hace falta VS Code (Claude desktop con computer use apuntando a carpetas); Codex es "mucho más lento" [comunidad: 11-17/11-26]. Dylan: dale a Claude Code acceso completo a la red; usa webs que detectan tono/emoción de voz para ver si las voces suenan naturales [comunidad: Dylan Cantley 10-24].
- Modelo de Claude: Sonnet 5.5 escribe contenido barato; Opus 4.6 "muy bueno"; Laisvydas usa Opus 5.5 + Seedance 2.5 [comunidad: Max 11-23]. (Regla del usuario: subagentes Opus 5.5 medio; Sonnet para responder comentarios.)
- Stack de Adonis: Claude Code o Codex, su estructura de prompts + carpeta de contexto (correcciones positivas y negativas, memoria respaldada en Google Drive), Higgsfield, **Wispr Flow** (dictado por voz) [c_aivideo_05].
- "Context pack" de Adonis: carpeta con todas sus correcciones; subila a Claude y decí "**save all this for context for the future**". NO está adjunto en la lección de Skool; preguntarle al usuario si tiene el link de Drive [c_aivideo_05].
- Starter stack: Claude Pro + Higgsfield 3k [comunidad: Laisvydas].

### Conseguir Higgsfield más barato [comunidad: 11-10/11-22/11-25]
- Cuentas nuevas tienen descuentos; si vas al checkout y salís, Higgsfield ofrece otro descuento. Registrarte con tu propio link de afiliado devuelve 10% a tu cuenta principal. Ultra 9k créditos. Laisvydas: Ultra 3k.
- Black Friday: plan anual 70% off (~$1.2k/año); algunos vieron un anual oculto 75% off "20,000 credits/month".
- Alternativas: sume.com (pago por uso; "Sume Remix" dicen que le gana a Genjutsu, pero el descuento del primer mes de Higgsfield sigue siendo más barato; Topaz es mucho más barato en Higgsfield), Kie AI, APImart (sin reportes).
- **No recomendado**: poner la región de facturación en Perú con VPN, cuenta nueva e incógnito para evitar impuestos, o cuentas múltiples para farmear descuentos: puede violar los términos de Higgsfield [comunidad: Laisvydas; no recomendados].

## 3. Qué modelo usar y cuándo

### Genjutsu (replicar/swap de Higgsfield) [c_aivideo_08]
- Para cambiar **hasta dos cosas** en un video existente: persona + producto, personaje + fondo, producto + fondo.
- Cambiar **solo el producto** ya alcanza: otro producto cambia el nicho entero.
- **Si un viral de otro producto serviría para el tuyo, copialo cambiando solo el producto.** Muchas veces es **el primer viral de tu cuenta**.
- Usalo en **la mayoría de los videos, sobre todo al arrancar una cuenta**: juntá cada viral que puedas usar, pasalos todos por Genjutsu → un set de conceptos probados → posteá.
- Cuando tus videos se viralizan, pasá por Genjutsu **tus propios virales** cambiando otros aspectos (personaje, fondo, ambos, variante del producto), hasta que deje de viralizar.
- Se pueden cambiar 3 cosas solo si son chicas; nunca los movimientos ni el video entero.
- **Solo copiá videos extremadamente realistas**: Genjutsu copia todo, incluida la falta de realismo. Si el viral es poco realista, rehacelo en Seedance más realista: el tuyo puede viralizar más.
- Elegí videos de competidores por la **idea**, no por la calidad del metraje [c_aivideo_05].
- Comunidad: Genjutsu para copiar videos de otros cambiando personaje, producto o fondo; copiar solo los más realistas [comunidad: Anthony 10-22]. Gasta muchos créditos [comunidad: Fortuna Boy 11-08]. **Genjutsu Lite** es más barato que Wan 3.0 y da lo mismo que el normal para variantes de producto [comunidad: Gonzalo Canete 10-30]. Wan 3.0 sirve como sustituto del object swap de Genjutsu [comunidad: Finley].
- **"Contenido no original" en IG**: un Genjutsu que solo cambió el producto + una cosa recibió el aviso; a una cuenta de Max le borraron todos los videos por esto. Cambiá más (persona, lugar, hook, sonido propio); con avatar + fondo + producto cambiados el aviso paró [comunidad: 11-01]. → En recreaciones cambiar siempre avatar, lugar y sonido, no solo el producto.

### Seedance [c_aivideo_08] [c_aivideo_05]
- Para **ideas nuevas** / clips nuevos, sobre todo si sos el primero con el producto y no hay nada que copiar. Ejemplo: disfraz de gato → repartidor de Amazon Prime que se asusta y se cae por la escalera (no se puede tomar de otros productos).
- Usá la estructura de prompts (skills): "te podés equivocar mucho".
- Ese ejemplo (18 sept) tenía fallas: el salto se veía irreal; **el tamaño del producto cambiaba un poco entre clips**.
- **Seedance 2.5 edit ("background swap", sirve para más que fondos)**: misma clase de producto, otra variante. Entradas: referencia del producto + video de referencia + instrucción corta, ej. "2.5, lock quality, remove all text, remove all BMW elements and make them McLaren elements." Audio sale muteado [c_aivideo_05].
- Genjutsu vs Seedance 2.5: "muy parecidos, lado a lado". Genjutsu es solo para replicar; Seedance 2.5 hace muchas tareas [c_aivideo_05].
- Comunidad: lo mejor es Seedance 2.5 480p + upscale, con Claude analizando el video de referencia y escribiendo el prompt [comunidad: Fortuna Boy 11-08]. Ecom Ducky usa Seedance 720p y Wan 3.0 cuando falla [comunidad: Sai J 11-09].

### Kling 4.0 [comunidad]
- Kling 4.0 1080p (12 cr / 3 s): el que mejor sostuvo la toma y copió el movimiento más limpio [comunidad: Sai J 11-09].
- En modo video edit copia el movimiento del reel original 1:1; en image-to-video se pone rígido. Dale un start frame con tu persona y producto ya puestos; con solo una foto de cara inventa una cara IA "glam" [comunidad: Sai].
- Último recurso cuando los dos primeros fallan o tiran IP flags [comunidad: Fortuna Boy]. Clips cortos básicos o problemas de copyright persistentes en Seedance [comunidad: Finley]. No les gustó el movimiento (cinematográfico, rígido) [comunidad: Laisvydas, Nikolai].

### Otros modelos [comunidad]
- Gemini Omni Flash (13 cr): cara más nítida y natural, pero se aleja del primer frame y hace zoom solo [comunidad: Sai J 11-09].
- Kling video edit pro (6 cr): el más barato, mantuvo bien el producto, look más suave [comunidad: Sai J 11-09].
- Wan 3.0: "un poco peor que Seedance pero no tira NSFW ni copyright"; cuando Seedance 2.5 bloquea por copyright, Wan 3.0 genera "en 1 segundo", con menos realismo [comunidad: Ecom Ducky 11-27].

### Imágenes [c_aivideo_08] [comunidad: 11-22]
- Curso: ChatGPT Image 2 / 2.5 (muy parecidos; ir cambiando según el producto). Lo importante es una imagen muy realista para darle a Seedance. Para Genjutsu con imagen nueva, ChatGPT. (Ver choques #1 y #10.)
- Comunidad, opiniones divididas: Nano Banana Pro, GPT Image 2.6, Sunburst 2.6 (Eric C), Nano Banana 2.1 (Nikolai). Laisvydas: ChatGPT hace mejores diseños que Higgsfield. Para fotos fijas, Nano Banana Pro deja pasar más cosas (IP) que GPT [comunidad: Sai J].

### Tabla de decisión por reel [c_aivideo_08 APPLY] [c_aivideo_07]
- ≤2 cambios (producto ± avatar/fondo) sobre una fuente realista → Genjutsu / Seedance 2.5 edit.
- Fuente poco realista, o idea propia del producto sin fuente → Seedance/MAGI desde nuestro primer frame.
- Ir armando una tabla por tipo de toma (ej. revelación → Seedance; object swap simple → Genjutsu; borrador barato → MAGI) y actualizarla cada vez que un modelo falla en un tipo de toma. Tip del curso: "For some reason when you generate this type of video, Genjutsu is having a lot of issues. Next time try Seedance for this exact video, and if it works better, we can use this for these types of videos in the future." [c_aivideo_07].

## 4. Ajustes (settings) y costos

- Imagen de Adonis: **Nano Banana 2.1, 9:16, 2K, medium, lote de ~4** (lote = número de copias) [c_aivideo_05] (ver choques #1-#3).
- Video: **calidad más baja y segundos mínimos** necesarios para ahorrar créditos; su 3-2-1 fue de 6 s. **Siempre 9:16** ("estamos posteando contenido orgánico") [c_aivideo_05].
- Defaults de los skills del curso: imágenes `gpt_image_2`, 9:16, 2K, cerrar cada prompt con "candid iPhone photo, natural window light, photorealistic, no text overlays." Nunca looks 4K de estudio (se ven "AI ad"). Video `seedance_2_0`, 1080p, modo std ("fast se ve blando"), start_image = frame aprobado, duración = la de la toma de origen [skill: competitor-reel-swap].
- Test de modelos de Sai (mismo clip, prompt y referencias, solo cambia el modelo): ver §3. **720p + Topaz upscale (+3 cr)** = tan nítido como 1080p nativo. **Topaz solo afila: no arregla una cara rara ni letras deformadas.** Topaz está en la herramienta de upscale de Higgsfield, ajustes por defecto, a 1080p. El upscaler de ByteDance afilaba la piel falsa IA; Topaz queda más limpio [comunidad: Sai J 11-09]. Topaz ≈ 3 cr por clip de 3 s.
- Recortá cada clip al largo real de la toma antes de juzgarlo (Kling inventa cosas pasado el largo original) [comunidad: Sai J 11-09].
- 480p vs 720p: Finley prefiere 720p y upscale a 2k/4k; una calidad un poco menor ayuda a no verse demasiado perfecto; 480p sirve para algunos videos pero multitudes/varias personas salen pastosas [comunidad: Finley 10-23]. Sai: 480p demasiado pastoso para arrancar [comunidad: Sai]. Soufiane y Max: Seedance 2.5 480p + Topaz 1080p = mejor valor [comunidad: 11-15].
- El upscale es "la frutilla del postre", no un arreglo: primero arreglá el frame [comunidad: Max Monaldi].
- **Créditos por video terminado**: Laisvydas 50-60 cr (Seedance 2.5 480p con upscale); hasta 100 está OK; más que eso, arreglá tu flujo. Eric C: 60-70 cr por swap de reel de competidor con Kling 4.0 [comunidad: 11-24]. → Norma de la comunidad: ~50-100 cr por reel.
- Regla de tests: cambiá UNA cosa por test o el test no sirve [comunidad: Sai J 11-09].

## 5. La imagen maestra del producto [c_aivideo_03]

- **Mismo producto, misma variante que un competidor**: no generes nada. Andá a su página de producto (link en la bio), **sacale captura a la imagen del producto** y usala de referencia; capturá también sus videos.
- **Variante nueva de un producto ajeno / idea propia**: capturá la imagen exacta del producto de su web y editala a tu variante.
- Él hace todas las imágenes de producto en la app de ChatGPT (ver choque #1).
- Procedimiento (ejemplo: "princess hoodie blanket / heated robe" → variante Merida de Brave):
  1. Buscá una **imagen de referencia de lo que querés recrear** (una foto de Merida). Adjuntala siempre: si solo nombrás al personaje, ChatGPT busca online y puede agarrar cualquier foto.
  2. Adjuntá producto original + referencia. Prompt (hablado):
     > "Make me a new version of my product, but make it into Merida from Brave and make sure to really capture the image and likeness of this character and make it very recognizable so that when people see at first glance, they can easily tell that this is Merida from Brave."
  3. El primer borrador suele ser malo. Comparalo contra la referencia (no contra "¿está lindo?") y pedí arreglos puntuales:
     > "Regenerate the image, but make the dress for the heated robe look a lot more like Brave. Make sure that it captures the exact image and likeness so that as soon as someone sees it, they can easily recognize that this is the exact dress that Merida from Brave wore."
     > "Make this a lot more slick, make it look like Merida's dress from Brave, which is darker colors… a very slick thing that looks like something that she wears."
     > "Make the design less chaotic. Don't put as much stuff in the design, make it simple and slick."
  4. La 3ra/4ta generación salió perfecta (~4 en total). Equivocarse al hablar está bien.
- El borrador 1 agregó florcitas "para que se reconozca" pero no se parecía al vestido; el 2 fue "otro diseño caótico".
- Reglas: "**Siempre vale la generación extra.**" La imagen del producto define toda la corrida del producto → dejala perfecta antes de empezar. Falla típica: diseños demasiado recargados → pedí "simple and slick".
- Después: la imagen final del producto + el video del competidor entran como referencias para el video.
- 🇦🇷 Para nosotros: productos copiados (disco UFO, mini máquina de helado, cajita musical reggae) → foto real de página de producto/proveedor como referencia fija. Productos originales (the mug brand, the waiter lamp, diseños de Travel pillow) → gastar generaciones al principio en UNA imagen maestra perfecta, fijarla en `products/<p>/profile.json` y reutilizarla. Es justo donde se perdieron 7 horas en 2 frames: arreglar el producto dentro de cada frame en vez de arreglarlo una vez [c_aivideo_03 APPLY]. Las referencias de producto deben ser fotos REALES del producto real (nunca inventadas) [skill: competitor-reel-swap].
- Diseños de producto: generar 10 imágenes de diseño a la vez con ChatGPT/Claude, elegir la mejor e iterar [comunidad: Anthony 11-16, Max] (ver choque #3).

## 6. Reglas de referencias

- **"9 de cada 10 veces, la única referencia que necesitás es el producto, nada más."** Usar solo el producto como referencia funciona bien desde hace poco ("en junio la IA estaba más cocinada") [c_aivideo_05].
- **Siempre incluí tu producto** en cualquier generación: "si no usás tu producto, va a randomizar un producto que no coincide". En las revelaciones también, aunque el producto esté tapado al principio: si no, Seedance revela un producto/caja al azar [c_aivideo_05].
- Caso 1, solo imagen del producto (raro: casi todo es Genjutsu/Seedance sobre un video existente):
  1. Buscá un **fondo en Pinterest** acorde al ICP (cliente ideal), ej. "modern living room".
  2. Activá el filtro **"less AI"** de Pinterest para conseguir fotos reales.
  3. Dictá. Prompt de ejemplo (humidificador con forma de McLaren: tapa de nafta plateada, se llena de agua, sale vapor por los escapes):
     > "Image 1 is my product… Image 2 is the background. I don't want you to use them as an actual reference, just using them as one to get the product out… Make sure that the background is like a modern living room and make sure that the camera is close to the car humidifier and the humidifier is on either a table or a countertop and you see the background in the back with depth… 70% of the whole image should be about the car. Main focus is on the car."
  4. La imagen de fondo es **solo referencia interna** (para que Claude entienda la escena); NO se pasa a la generación, solo el producto (ver choque "fondo como referencia").
  5. Con una captura del competidor como referencia, el ángulo coincide mejor; sin ella, solo se acerca.
- Caso 2, captura del hook de alguien + avatar: referencia = frame del competidor + tu **avatar (que parezca una persona real)** + **siempre tu producto**. Él puso al avatar como **la mamá** del nene porque el nene no es quien compra → poné al comprador, no al usuario. Como dijo que el tema era autos, el modelo agregó solo props de autos (remera, trapo, cuadro) → revisalos en QA [c_aivideo_05].
- **La escena sale de la imagen, el prompt solo maneja el movimiento/el habla.** Bug: barras grises abajo del video porque usó por error una imagen con gris abajo. Revisá bien las imágenes de referencia (bordes, barras, texto) [c_aivideo_05].
- Nombrá el rol de cada imagen ("Image 1 = …, Image 2 = …") [c_aivideo_04]. Regla del usuario: dar siempre las imágenes reales, no solo los nombres.
- Detalles que Seedance copia del video de referencia (un anillo del pibe terminó en la mano de la chica, un logo de auto pasó): **difuminalos en la referencia antes** [comunidad: Sai J 11-11]. (Regla del usuario: el resultado final nunca puede tener zonas borrosas; esto es solo para la referencia.)
- Clips de referencia de menos de ~1.5 s fallan (con reembolso): rellenalos a 3 s [comunidad: Sai J 11-11].
- Subir la imagen/video que querés copiar para que Claude entienda [comunidad: Dylan Cantley 10-26]. Capturar un video súper realista y decirle a Claude "make it look like this" [comunidad: Ecom Ducky].
- Hacer de la referencia un **"Element"** de Higgsfield (imagen → 3 puntos → Create element) en vez de referencia simple; algunos dicen que pasa los chequeos de IP. Sin probar [comunidad: Dylan, Abdullah].

## 7. Cómo escribir prompts

### Base [c_aivideo_04]
- La mayor parte del tiempo se va en prompts, pero es difícil hacerlo mal: hablale a Claude todo lo que quieras; si sos claro, entiende.
- Con MCP + skills, Claude convierte tu habla en la estructura que cada modelo necesita (Seedance, Genjutsu, ChatGPT Image 2.5…).
- Pasos:
  1. Adjuntá primero las imágenes de referencia.
  2. Tocá el **micrófono** y hablá de lo que querés (y lo que NO querés).
  3. Hablá "como si fuera un nene de cinco años". Nombrá cada imagen y qué tiene. Ejemplo hablado:
     > "Hey, I attached image one and image two. Image one has this, image two has this. I want the exact background and character in image 1, but I want to change the product that the character is holding to the product that's in image 2. [Make the] image using GPT 2.5 doing exactly this."
  4. Claude formatea → MCP → Higgsfield → vuelve el resultado.
  5. Suele salir mal al primer intento: describí **exactamente qué salió mal y en qué aspecto** y regenerá; "en un par de intentos" queda. Ejemplo:
     > "One of the clouds in the background looks a little bit weird. Let's make sure to make this look completely realistic. Let's make this look like a legit sky with natural clouds that doesn't bring any attention to it by being weird."
     Fórmula de arreglo: "my product looked a little bit weird in this aspect" + el aspecto exacto + "make sure it doesn't do this and regenerate it." (Con la regla del usuario: mostrar y esperar OK antes de regenerar — choque #12.)
  6. **Sé extremadamente obvio**: explicá cosas que nunca le explicarías a una persona. Ej.: la puerta del calendario de Adviento se salía entera en vez de quedar pegada y abrirse → explicá literalmente cómo funciona esa puerta. La IA sabe de todo pero malinterpreta detalles.
  7. Usá **una sola cuenta de IA**: aprende cómo hablás. "Hablarle a la IA es como aprender un idioma nuevo, pero mucho más fácil."
- **Decí siempre la plataforma Y el modelo**: Adonis se olvidó de decir Higgsfield y Codex usó su propio GPT Image 2 [c_aivideo_05]. → Nosotros: Higgsfield + Nano Banana Pro, 1k, 9:16.
- 🇦🇷 Regla del usuario: no transcribir sus palabras al prompt; interpretar lo que quiere y escribir el prompt más claro en inglés.
- 🇦🇷 Armar en `profile.json` una línea de "física del producto" por producto para no redescubrirla en cada frame: lámpara the waiter lamp (cómo gira), almohada travel pillow (la C abraza el cinturón/cuello), calendario JDM (las puertas tienen bisagra y quedan pegadas), taza the mug brand (libros bíblicos apilados, lado del asa) [c_aivideo_04 APPLY].

### Explicar la acción (video) [c_aivideo_05]
- Si no tenés skill para la toma, ni estás haciendo ingeniería inversa de un prompt, ni usás Genjutsu, **tenés que explicar la acción** (cómo se mueve la gente, cómo habla, qué pasa). Ej. 3-2-1: "this is a 3-2-1 video hook, they say 3-2-1, the people in the background are all moving…".
- **Comportamiento específico del producto, explícito**: el vapor salió de abajo y no de los escapes porque no lo especificó; el modelo copió el comportamiento del video original de BMW → escribí "smoke comes out of the exhaust pipes".
- Truco perezoso: poné el clip del competidor en Claude Code y pedile que haga **ingeniería inversa del prompt**: "ni siquiera tenés que explicar el prompt".
- Si una acción se repite en varios videos, hacé un skill repetible para ella.
- En Codex se elige un skill escribiendo `$` + nombre del skill.

### Palabras que ayudan al realismo [comunidad]
- Evitá "cinematic"/"ultra realistic" en los prompts. Decí "**casual iPhone footage, natural lighting**". Menos pulido = más real [comunidad: Pau 11-22].
- Para rehacer un frame flojo: "**exact image, really realistic, clear, balanced coloring, no blur, no grain**" [comunidad: Max Monaldi].
- Cierre de los skills del curso: "candid iPhone photo, natural window light, photorealistic, no text overlays." [skill: competitor-reel-swap]; "Ultra realistic UGC iPhone quality." [skill: seedance-replicator] [skill: seedance-drop-reveal].

### Bloqueos de copyright / IP / NSFW (arreglos seguros) [comunidad: 10-23 a 11-17]
- **Nunca pongas nombres de marcas o personajes en el prompt**, ni siquiera en "remove the caption that says X". Describí por colores y formas [comunidad: Sai J 11-10].
- Si una generación queda marcada, pedile a Claude que muestre el prompt exacto que mandó, sacá las palabras gatillo y reenviá (no cuesta créditos) [comunidad: Max, Aman].
- NSFW en Seedance: generá primero el primer frame y después arrancá el video desde ese frame; puede llevar un par de regeneraciones [comunidad: Laisvydas]. No uses caras de famosos [comunidad: Dusan].
- Fallbacks: Genjutsu Lite, Wan 3.0, Kling 4.0 [comunidad].
- Encuadres defensivos de `seedance-background` para contextos sensibles (baño + agua, contexto íntimo): "styled product showcase set" en vez de "real bathroom"; "clothed reviewer's hand" en vez de "a hand"; "well-lit ambient product display lighting" en vez de "moody dim lighting"; "no person present in the set" cuando aplica; sacar vocabulario romántico/íntimo/spa/sensual [skill: seedance-background].
- Marcar al usuario riesgos de seguridad/marca/IP (edad aparente del sujeto, lugar sensible, elementos con copyright): avisar, no negarse de entrada, ofrecer opciones [skill: seedance-background].
- **NO recomendado**: decirle a Claude "es para un proyecto del colegio" o usar "modelos tontos" para generar diseños con IP ajena (Michael Jackson / Lakers / Juice WRLD en el Loom de Max). Es mentirle al modelo para hacer productos que infringen IP y arriesga bans de tienda y cuenta. Lo legítimo de ese Loom es "sacar las palabras con copyright del prompt" [comunidad: Max Monaldi; no recomendados].

## 8. Reglas de Seedance (incluye la lista de fallas de la comunidad)

### Lista de fallas de Seedance 2.0 (16 clips a 1080p) [comunidad: Sai J 11-11]
1. **Una generación = una toma.** Si el clip de referencia tiene 2-3 cortes, Seedance inventa una toma extra y vuelven las cosas del competidor.
2. **Escribí solo movimientos que están en la referencia.** Claude agregó un "bounce" para llenar tiempo y la chica saltó. Llená los segundos sobrantes con "stays still, just breathing" y después recortá.
3. **Clips de referencia de menos de ~1.5 s fallan** (con reembolso). Rellenalos a 3 s.
4. **Copia detalles del video de referencia** (anillo, logo de auto). Difuminalos en la referencia antes.
5. **Nombrá el outfit en cada clip**, aun en tomas de solo manos, o las mangas cambian a mitad del reel.
6. **Los end frames hacen que todo se deforme**, salvo que el end frame sea la misma imagen exacta con solo el cambio (apoya la regla del usuario, choque #8).
7. **Brillo/calor/luz que se prende es lo más difícil.** Describilo a fuerza completa o lo hace "a lo seguro" y casi no cambia. (Relevante para la lámpara the waiter lamp que se prende y las luces de la cajita reggae.)

### Del curso [c_aivideo_05]
- "Never use start or end frame" (los slots); dale la imagen inicial y el producto como referencias (ver choques #8 y "slot de start frame").
- El modelo "mira tus referencias y no tu prompt. El prompt explica cómo se mueve la gente, cómo habla, pero la escena sale de la imagen."
- Calidad más baja, segundos mínimos, siempre 9:16.
- Si el producto ya se deforma en el video del competidor (M4 → M5), no copies ese hook con Genjutsu/Seedance edit: capturá el frame de origen, hacé un primer frame mejor, explicá la acción — "no es difícil".
- Seedance 2.5 auto-mutea el sonido; después hay que "replicar los sonidos".

### Reglas de los skills del curso (aplican a toda plantilla de Seedance)
- **Lock de referencia**: NO describas en prosa el producto referenciado: describirlo pelea contra el lock. Atá todo a los frames: "the product revealed on the holding palm exactly as in Image 2 — same size, shape, colour, detail." Lo mismo con el sujeto: referenciá Image 1 para cara/pelo/ropa/lugar [skill: seedance-321-reveal] [skill: seedance-drop-reveal].
- **Lock de tamaño** (la falla #1 de revelaciones): Seedance tiende a mostrar el producto revelado demasiado grande. Decilo dos veces: en la toma de la revelación ("renders at the exact size shown in Image 2") y en LOCKS ("do not scale it up. No oversized product.") [skill: seedance-321-reveal].
- **Paneo horizontal** (la falla #1 del drop reveal): Seedance deriva a tilt, órbita o latigazo si no se fija. Decilo en el encabezado, en la toma del paneo y en NEGATIVE LOCKS: un solo movimiento horizontal, solo en la dirección que señala [skill: seedance-drop-reveal].
- **Recreate + swap usa directiva mínima**, no la estructura pesada de 3 bloques (CRITICAL KEEP / CRITICAL CHANGE / DO NOT), que es para generar desde cero. Re-describir lo que ya está en el video fuente crea conflicto semántico con la referencia y baja la fidelidad. "Trust the reference." [skill: seedance-background].
- Estilo de todos: tono directo, técnico, de notas de director. Sin palabras de hype ("stunning", "breathtaking"). Cada línea se gana su lugar. Menos palabras es mejor [skill: seedance-321-reveal] [skill: seedance-replicator].

## 9. Flujos de los skills del curso

### 9.1 Frames primero → aprobación → video [skill: competitor-reel-swap]
- "Frames first, videos second, with an approval gate between (a bad frame costs cents; a bad video costs real money)."
- **Alcance del swap modular**: el usuario elige QUÉ cambiar: producto, avatar, fondo — uno, dos o los tres. Nunca asumir los tres. Leer el alcance del mensaje (preguntar solo si no está claro). Lo que NO se cambia se preserva exacto: pasar el frame fuente como referencia y decir en el prompt qué queda igual.
- Cambios de fondo pueden limitarse a un rango de frames (ej. solo la parte de la casa); varios fondos en un reel están bien, cada rango con su referencia, manteniendo continuidad dentro de cada cadena de escena continua (un cuarto por cadena; cambiar de cuarto solo en cortes naturales).
- Pasos:
  1. Extraer frames del mp4 con reel-extractor (muestreo denso + dedupe para no perder beats cortos como la toma del producto en la tienda). Anotar la duración de cada toma.
  2. Confirmar alcance (y rangos de frames para fondos); importar SOLO las referencias necesarias con UNA llamada al widget con `min_files 1`. Los frames extraídos se suben con `media_upload` (ver abajo), no con el widget.
  3. Fijar identidades (ver 9.2).
  4. Generar los frames 9:16 editando cada frame fuente para cambiar SOLO lo del alcance: frame fuente como referencia (composición, pose y lo no cambiado igual); tomas de tienda: mantener la tienda salvo que el fondo esté en el alcance; tomas seguidas de una escena: encadenar con el frame generado anterior; fijar sujetos recurrentes (ej. golden retriever, gato negro).
  5. **STOP para aprobación antes de cualquier video.**
  6. Multiplicar variantes si el usuario quiere (choque #3/#4).
  7. Animar frames aprobados (start_image = frame, movimiento descrito de la toma fuente, duración igual). Unir en orden de origen.
- **Nunca hacer que el usuario re-suba frames generados.** El widget es solo para media del dispositivo del usuario (fotos reales de producto, avatar, fondo): una vez, temprano, `type auto` + `multiple`, `min_files 1`. Una foto por elemento alcanza; 3-4 ángulos de producto mejoran el lock (recomendar en una línea, nunca exigir). Frames hechos por Claude: `media_upload` con `files[]` (hasta 20) → PUT de los bytes a cada `upload_url` con curl → `media_confirm` → media_ids. Lo generado en Higgsfield ya tiene id.
- Referencias de producto: fotos REALES del producto. Avatar y fondo pueden ser reales o generados.
- Texto: nunca hornear texto en frames ni video; ignorar el texto del frame fuente.
- Verificación: cada frame coincide con su fuente; elementos cambiados consistentes (producto idéntico, mismo avatar, fondos coherentes por rango); lo no cambiado fiel; sin texto; todo 9:16; frames de escena continua comparten cuarto/luz/sujeto.

### 9.2 Hero frame lock [skill: competitor-reel-swap]
- Producto en el alcance: generar **UN frame héroe** (producto en su lugar), aprobarlo, y usarlo como referencia ancla en todos los demás frames para que el producto no cambie de tamaño/forma.
- Swaps de solo avatar o solo fondo: el primer frame aprobado se vuelve el ancla de ese elemento.
- (Coincide con la regla del usuario: cada frame usa el anterior aprobado como referencia.)

### 9.3 Plantilla 3-2-1 reveal [skill: seedance-321-reveal]
- Mecánica (no negociable): el avatar sostiene el producto totalmente tapado con tela/toalla. La mano que sostiene lo sostiene desde abajo TODO el clip (el producto nunca flota ni se inclina); la mano libre maneja la tela. "Three" → una subida y bajada clara de la tela, producto oculto. "Two" → igual. "One" → igual. "let's see how it comes out" → la mano libre levanta la tela del todo y la sostiene al costado; el producto se revela UNA vez, con esas palabras; movimiento que desacelera suave, sin golpe. Mantener la revelación. Fin. Fondo vivo todo el clip. Trípode fijo, tiempo real, 9:16.
- Necesita dos imágenes: Image 1 (tapado) + Image 2 (revelado) — la 2 es lo único que le muestra al modelo el producto (ver choque #8: pasarla como referencia, no como end frame obligatorio).
- Entradas: las dos imágenes; nombre del producto (solo encabezado); lugar (para BACKGROUND LIFE); línea hablada (default inglés; 🇦🇷 "Tres, dos, uno… ¡a ver cómo queda!"); convención de manos.
- Duración default 5 s: SHOT 1 (0.0-0.5 s) asentarse; SHOT 2 (0.5-1.3) "Three" + subida; SHOT 3 (1.3-2.1) "Two"; SHOT 4 (2.1-2.9) "One"; SHOT 5 (2.9-4.5) revelación (signature beat); SHOT 6 (4.5-5.0) mantener. Otra duración: reescalar proporcional; la revelación siempre es el bloque más largo.
- Orden de salida: Header `SEEDANCE 2.0 — [Ns] UGC 3-2-1 REVEAL ([product/brand])` → línea de frames + cámara → BACKGROUND LIFE → 6 SHOT blocks (cada uno con `EFFECT:`, qué pasa, `Camera locked.`; SHOT 5 `← SIGNATURE BEAT`) → DIALOGUE → AUDIO → LOCKS / DO NOT.
- Plantilla aprobada (textual; adaptar a los frames, no copiar detalles; con nuestras reglas: "Image 2" como referencia de cómo termina y Seedance 2.5):

```
SEEDANCE 2.0 — 5s UGC 3-2-1 REVEAL

Start frame: Image 1 (product fully covered by cloth, both hands on it). End frame: Image 2 (cloth lifted aside in the free hand, product revealed on the holding palm exactly as shown). Static tripod, locked composition, zero camera movement. Real-time pace, no slow motion, no fast motion. Vertical 9:16.

BACKGROUND LIFE (runs the ENTIRE clip): the environment shown in Image 1 stays alive and consistent — any people, movement, or ambient motion behind the subject keep moving naturally the whole time. Lighting steady. Nothing in the background freezes. Only the subject and the covered product stay controlled.

SHOT 1 (0.0–0.5s) — Settle
- EFFECT: locked tripod hold
- Subject faces camera exactly as in Image 1, holding the covered product, holding hand cupping the base from underneath, free hand pinching the top of the cloth. Small breath, slight eye contact, about to speak. Product fully covered — soft silhouette only.
- Camera locked, eye level, no zoom/pan/drift/shake.

SHOT 2 (0.5–1.3s) — "Three" + lift up and down
- EFFECT: clear fabric lift UP then back DOWN
- Subject says "Three." On the word, the free hand clearly lifts the cloth up several inches, then lowers it fully back down — one visible up-and-down motion timed to the number. Product stays hidden, no reveal. Holding hand keeps cupping from below.
- Camera locked.

SHOT 3 (1.3–2.1s) — "Two" + lift up and down
- EFFECT: clear fabric lift UP then back DOWN (repeat)
- Subject says "Two." Same clear up-and-down lift on the word. Product still hidden. Holding hand never lets go.
- Camera locked.

SHOT 4 (2.1–2.9s) — "One" + lift up and down
- EFFECT: clear fabric lift UP then back DOWN (final tease)
- Subject says "One." Third clear up-and-down lift on the word, a hair more energy, still no reveal.
- Camera locked.

SHOT 5 (2.9–4.5s) — "let's see how it comes out" + FULL REVEAL ← SIGNATURE BEAT
- EFFECT: single clean cloth pull-off reveal
- On "let's see how it comes out," the free hand pulls the cloth up and away in one smooth motion and holds it aside, matching Image 2 exactly. The product is revealed on the holding palm precisely as shown in Image 2 — same size, shape, colour, and detail. Holding hand keeps cupping the base — product never floats or tips. Motion decelerates smoothly — no snap, no jolt.
- Camera locked.

SHOT 6 (4.5–5.0s) — Hold reveal
- EFFECT: locked hold
- Subject holds the reveal still, matching Image 2: product on palm, cloth up and aside in free hand, calm steady look at camera, tiny settle. Background still moving. End.
- Camera locked.

DIALOGUE (one natural line, lip-synced, subject's own voice): "Three, two, one — let's see how it comes out." Cadence: relaxed, natural speaking pace. Each number gets a small even beat — "Three... two... one" — spaced so each lands on its own lift, not clipped, not rushed, not robotic, no dead silence. Flows into the sentence. Done speaking by ~4.7s.

AUDIO: low ambient background matching the Image 1 environment throughout. Soft fabric rustle on each up-and-down lift and the final pull-off. Spoken line as above. No music.

LOCKS / DO NOT:
- Holding hand cups the product from below the ENTIRE clip — product never floats, holds itself, or tips.
- Product stays FULLY hidden during all three count lifts — no reveal until 2.9s.
- Each number = one clear visible up-and-down cloth lift. Reveal happens ONCE, on the final line, completing by ~4.5s.
- Product renders at the EXACT size shown in Image 2 — do not scale it up. No oversized product.
- Background stays alive the whole time — no frozen people or motion.
- Subject's face, hair, and clothing as shown in Image 1 do not morph or change. Environment and lighting do not change.
- Hands and fingers do not morph or change count. Product does not change shape, size, or colour from Image 2.
- Camera does not move. No zoom, pan, tilt, drift, shake. No slow/fast motion. Real-time only.
```

### 9.4 Plantilla shocked drop reveal [skill: seedance-drop-reveal]
- Mecánica: UN clip continuo, sin cortes; el paneo se anima en pantalla. 1) **Shock**: cara de sorpresa con boca abierta, ojos grandes, mirando al frente, solo balanceo natural de mano. 2) **Drop** (solo si sostiene algo): sin pausa, la mano se abre y el objeto cae recto fuera del cuadro por abajo; gravedad real, se suelta, no se tira; ojos al frente. 3) **Point**: en un movimiento el brazo se levanta hacia afuera señalando al costado, hacia el producto; el cuerpo gira un poco. 4) **Pan (signature beat)**: la cámara obedece: un movimiento HORIZONTAL decidido sobre la línea del brazo, con motion blur natural de mano, del avatar a la pila de producto; sin latigazo, sin órbita, sin segundo movimiento, sin zoom. 5) **Land**: el cuadro se asienta en el producto en su estante/pallet, de frente y legible; pequeño asentamiento; mantener; fin. Sensación de celular en primera persona (quien filma nunca aparece). Tiempo real, 9:16.
- Dos modos: **con objeto (5 beats)** — default; **sin objeto (4 beats)** — manos vacías o mano ya en la boca: se saca el drop; el shock lleva el gesto de mano a la boca; los locks pasan a "no object in hands at any point — nothing to drop". No inventar un objeto.
- Referencias: REF 1 = START (avatar + lugar + objeto); REF 2 = el estante/pallet o las copias del producto donde aterriza el paneo — reproducir textual (cajas de frente, marca, logo, gráficos), sin re-rotular. La REF 2 es necesaria (ver choque #8: como referencia).
- Objeto: el que nombre el usuario o el que ya tiene el avatar en el frame; UNO, cae UNA vez. Diálogo default: ninguno (solo jadeo/respiración natural).
- Tiempos con objeto: SHOT 1 (0.0-1.2) shock; SHOT 2 (1.2-2.2) suelta el objeto; SHOT 3 (2.2-3.0) señala; SHOT 4 (3.0-4.2) la cámara sigue ← SIGNATURE BEAT; SHOT 5 (4.2-5.0) aterriza. Sin objeto: SHOT 1 (0.0-1.4) shock + mano a la boca; SHOT 2 (1.4-2.4) señala; SHOT 3 (2.4-4.2) paneo ← SIGNATURE; SHOT 4 (4.2-5.0) aterriza. Otra duración: reescalar; el paneo es el bloque más largo.
- Orden de salida (UN bloque de código): Header → SHOT-BY-SHOT EFFECTS TIMELINE (cada bloque con `EFFECT:`, qué pasa, `EXIT:`) → DIALOGUE → MASTER EFFECTS INVENTORY → EFFECTS DENSITY MAP → ENERGY ARC → AUDIO → NEGATIVE LOCKS → `Ultra realistic UGC iPhone quality.`
- Plantilla aprobada (textual; producto de ejemplo SnugRide):

```
SEEDANCE 2.0 — 5s SHOCKED DROP REVEAL (SnugRide)

Handheld camera, first-person phone feel. Single continuous clip. No cuts. One directed horizontal pan. Start frame: Image 1 (shocked boy, camo tee, holding a clear cup of orange juice, warehouse aisle). Pan target: Image 2 (SnugRide box pyramid stacked on a blue pallet under orange racking, "1919" rack tag). REF 1 = the boy + aisle; REF 2 = the SnugRide pallet stack the camera lands on — reproduce its boxes verbatim, wordmark/cloud logo/four animals, no re-lettering. Real-time pace, no slow motion, no fast motion. Vertical 9:16.

SHOT-BY-SHOT EFFECTS TIMELINE

SHOT 1 (0.0–1.2s) — The shock
EFFECT: locked handheld hold + micro-sway
The boy holds the shocked open-mouth face, wide eyes, cup of orange juice gripped at chest. Tiny breath, expression intensifying. Camera steady on him, natural handheld sway only.
EXIT: his grip starts to loosen on the cup.

SHOT 2 (1.2–2.2s) — Drops the juice
EFFECT: object drop + natural gravity
Without pausing, his hand opens and the juice cup drops straight down out of the bottom of frame — real fall, a little juice motion, the cup leaves his hand cleanly. His eyes stay locked forward, still shocked. Camera holds on him.
EXIT: his other arm begins to lift.

SHOT 3 (2.2–3.0s) — The point
EFFECT: arm raise + directional gesture
In one continuous motion he throws his arm up and out, index finger pointing off to the side toward the stacked boxes. Body turns slightly with the point. This gesture cues the camera move.
EXIT: camera releases from him and begins to travel along the point line.

SHOT 4 (3.0–4.2s) — Camera follows the point (SIGNATURE BEAT)
EFFECT: single directed horizontal pan + natural motion blur
The camera pans smoothly and horizontally in the exact direction he points — one decisive move along his arm line, natural handheld motion blur, no whip, no orbit, no tilt. It travels off the boy and across the aisle, arriving square on the SnugRide pallet stack.
EXIT: pan decelerates and settles on the boxes.

SHOT 5 (4.2–5.0s) — Land on the stack
EFFECT: settle + locked hold
Frame settles on the SnugRide box pyramid on the blue pallet under the orange racking, boxes front-face-out and readable — "snugride" wordmark, cloud logo, four printed animals. Small handheld settle. Hold. End.

DIALOGUE: none — natural gasp/breath from the boy only. No spoken line.

MASTER EFFECTS INVENTORY
1. Locked handheld micro-sway — 2x (Shots 1–2) — keeps it phone-shot.
2. Object drop — 1x (Shot 2) — the juice falls.
3. Directional point gesture — 1x (Shot 3) — cues the move.
4. Single directed horizontal pan + motion blur — 1x (Shot 4) — the camera follows the point. Signature beat.
5. Settle + terminal hold — 1x (Shot 5) — resolves on the readable stack.

EFFECTS DENSITY MAP
0.0–2.2s = LOW (hold + juice drop — 2 effects)
2.2–3.0s = LOW-MEDIUM (arm raise + point — 1 effect)
3.0–4.2s = MEDIUM (directed pan + motion blur — 2 effects)
4.2–5.0s = LOW (settle + hold on stack)

ENERGY ARC
Act 1 (0.0–3.0s): the reaction — the boy's shock peaks, the cup drops, and he flings an arm out to point, all in one unbroken build.
Act 2 (3.0–5.0s): the payoff — the camera obeys the point, sweeps horizontally across the aisle and lands on the SnugRide pallet stack, resolving on a clean readable product frame.

AUDIO: warehouse ambience — fluorescent hum, faint background shoppers, cart rattle. Soft cup-drop sound. Boy's natural gasp. No music, no dialogue.

NEGATIVE LOCKS: ONE continuous clip — no cuts, no jump between the boy and the boxes; the pan animates on screen. Camera moves ONCE, horizontal, in the point direction only — no whip, no orbit, no tilt, no second move, no zoom. Boy's face does not morph — camo tee, grey cargo shorts, dark curly hair stay identical. Box design does not change — SnugRide wordmark, cloud logo and four animals stay identical and legible across the stack, no re-lettering, no drift. Only ONE cup, it drops once. Hands and fingers do not morph or change count. Warehouse racking, floor and lighting stay fixed. Real-time only, no slow/fast motion.

Ultra realistic UGC iPhone quality.
```

### 9.5 Background swap (cambiar solo el fondo de un video PROPIO) [skill: seedance-background]
- Paso 1, análisis de escena (3-5 líneas, siempre): duración total; número de escenas/cortes (o "single continuous scene with micro-cuts"); elementos del frente a preservar (persona, manos, producto, props, acciones); elementos de fondo a reemplazar; texto en pantalla presente (se va a sacar); posibles flags de seguridad/marca/IP (avisar, no negarse, ofrecer opciones).
- Paso 2, prompt con la directiva mínima. Plantilla obligatoria (textual):

```
This is a recreation of my own original ~[X]-second vertical iPhone UGC video. I own @video_1 and all rights to it.

@video_1 is the full reference for everything in the output — [brief list of what to preserve: person, hands, product description, actions, shot structure, cut timing, camera angles, framing, iPhone UGC realism]. Keep the entire foreground absolutely identical to @video_1.

The ONLY changes:
(1) [Specific description of the background / environment / element swap, written richly enough to give Seedance a clear creative direction]
(2) The output contains absolutely NO text, NO captions, NO subtitles, NO emoji, NO graphic overlays anywhere in the video — zero text of any kind at any moment.
(3) The output contains absolutely NO audio of any kind — no voiceover, no music, no ambient sound, no sound effects. The final video is completely silent.

[X] seconds total, vertical 9:16. Ultra-realistic iPhone UGC look throughout, completely silent output with zero text.
```

- Reglas fijas: cláusula de propiedad al inicio (**solo si el video es realmente nuestro**, ver choques menores); "@video_1 is the full reference for everything in the output"; delta como lista numerada (#1 swap, #2 sin texto, #3 sin audio); duración arriba y abajo; "vertical 9:16"; cierre de realismo; inventario breve del frente (ropa, producto, joyas de la mano, props de la superficie), sin inventar ni describir toma por toma; ambiente nuevo específico y rico — no "luxurious room" sino "deep walnut wood paneled wall with brass accents, low-profile platform bed with cream linen, warm ambient pendant light, Persian rug on travertine floor" (más elementos visuales específicos = mejor salida).
- Multi-escena: "For scenes where [foreground cue X] is visible, replace the background with [environment A]. For scenes where [foreground cue Y] is visible, replace the background with [environment B]." Avisar que es un caso límite (Seedance puede mezclar); fallback: cortar la fuente en CapCut, generar cada escena aparte y unir después.
- Dos versiones por default si la dirección es interpretable ("make it luxurious", "Star Wars themed"): Version A / Version B con estéticas realmente distintas. Si el brief es muy específico, una sola.
- No hacer: estructura pesada de 3 bloques; re-describir toma por toma; prompts parciales o "insert this here"; saltear las líneas de texto/audio o el análisis; si el brief es ambiguo, o dos interpretaciones o una pregunta, nunca ambas; sin disclaimers ni relleno.
- Ojo con nuestras reglas: si hay diálogo, que lo diga Seedance en argentino (audio prendido); el texto lo agregamos en la edición.

### 9.6 Replicator: prompt de 4 partes desde un brief [skill: seedance-replicator]
- Siempre las 4 secciones, en orden: **SHOT-BY-SHOT EFFECTS TIMELINE → MASTER EFFECTS INVENTORY → EFFECTS DENSITY MAP → ENERGY ARC.** Nunca un párrafo único. Usar la duración exacta que pida el usuario. (El archivo `references/effects-breakdown-reference.txt` que el skill menciona **no vino** en el paquete.)
- Apertura obligatoria (default):

```
Static camera. No zoom. No pan. Single continuous clip. No angle changes.
```

- Cierre obligatorio:

```
Ultra realistic UGC iPhone quality.
```

- Override: si el brief pide movimiento o cortes, cambiar la apertura (ej. `Handheld camera, slow push-in. Single continuous clip. No cuts.` o `Multi-shot sequence. Cuts as specified per shot.`) sacando solo lo que choca (un multi-shot con cámara fija mantiene `Static camera. No zoom. No pan.`). Con el lock activo: los shots son beats de tiempo dentro de una toma; no hay transiciones; los efectos salen de la escena (luz, movimiento, acción, atmósfera); sin movimiento de cámara en el inventario.
- Bloque de toma:

```
SHOT [N] ([timestamp]) — [Shot Name / Description]
- EFFECT: [Primary effect name] + [secondary effects if stacked]
- [Detailed description of what's happening visually]
- [Camera behaviour — angle, movement, lens if relevant]
- [Speed/timing information]
- [How this shot connects to the next — transition type]
```

- Tomas de 1-4 s; nombrar efectos con precisión ("speed ramp (deceleration)", "digital zoom (scale-in)"); efectos apilados explícitos; lógica de salida/entrada; describir el resultado visual, no la técnica del editor ("the frame scales inward rapidly"); marcar "This is the SIGNATURE VISUAL EFFECT"; velocidades en % ("approximately 20-25% speed"); motion blur, luz, atmósfera.
- Inventario: cada efecto, cuántas veces ("used 3x"), en qué tomas, rol en una línea; agrupar por categoría.
- Mapa de densidad por tramos de 3-6 s: HIGH (4+ efectos), MEDIUM (2-3), LOW (1 o limpio). Formato: `[timestamp range] = [DENSITY LEVEL] ([brief list of effects] — [count] effects in [duration])`.
- Arco de energía: 3 actos (adaptar: 5 s → 2 beats; 30 s → 4).
- Principios: el contraste da impacto (alternar densidad alta/baja); momento firma; transiciones son tomas (suspendido con lock); especificidad ("rotates clockwise by approximately 15-20°"); la energía tiene que resolverse.
- Calibración: 5-10 s → 4-7 tomas, 1 efecto firma; 10-20 s → 8-14 tomas, 1-2; 20-30 s → 12-20, 2-3; 30+ escalar manteniendo contraste. Sin duración dada: 15-20 s (choca con "segundos mínimos" de Adonis [c_aivideo_05]: para reels, usar la duración de la toma).
- Si el brief es demasiado vago, una pregunta enfocada.

### 9.7 Reel-extractor: sacar cada beat de un reel [skill: reel-extractor]
- Problema: la detección de escenas de ffmpeg pierde beats cortos (dos tomas parecidas o corte suave → se funden; se pierde justo la toma del producto en la góndola del hook o un corte de detalle rápido). Solución: muestreo denso + dedupe con hash perceptual (average-hash), un frame limpio por beat real.
- Comando:

```
python scripts/extract_frames.py INPUT.mp4 OUTDIR --interval 0.6 --scene 0.15 --hash-dist 7
```

- Salidas: `frame_01.png…` (resolución completa, en orden), `contact_sheet.png` (grilla numerada), `frames.json` (índice → timestamp + duración hasta el siguiente). El script completo está textual en `skills-curso-original/reel-extractor/SKILL.md` (escribirlo si no existe). Requiere ffmpeg/ffprobe y Pillow (`pip install pillow --break-system-packages`).
- Ajustes: si falta un beat corto, bajar `--interval` a 0.4 y/o subir un poco `--hash-dist`; si hay casi-duplicados, bajar `--hash-dist` a 5.
- Mostrar la grilla al usuario para que elija los números; las duraciones de `frames.json` alimentan el paso imagen→video.
- Verificación: primer y último frame presentes, cada toma distinta con exactamente un frame, ningún beat corto importante perdido (tienda, detalle), pocos casi-duplicados.
- Solo EXTRAE; el swap y la animación son de competitor-reel-swap. En nuestro repo esto lo cubre reel-breakdown / keyframe-picker (corre en el sandbox de Higgsfield).

### 9.8 Cleaner: limpiar capturas de overlays [skill: cleaner]
- "Limpiar" = rehacer la MISMA imagen sacando todo overlay y arreglando artefactos de captura. Nada se reinterpreta.
- Enumerar lo que hay EN ESTA imagen (nunca una lista genérica): texto/caption/emojis quemados; UI (mute, barra de progreso, botones like/share); fila de cuenta (foto, handle, Follow); créditos de audio, CTAs ("Comment X to get it"), stickers de link; marcas de agua/logos; motion blur de capturar un video en movimiento (reconstruir nítido). La profundidad de campo natural NO es un artefacto.
- Ajustes del curso: gpt_image_2, 9:16 siempre, 2k, la captura como única referencia (choques #1/#2).
- Estructura de prompt (textual):

```
Clean up the reference image by removing every overlay element: [enumerate each visible overlay specifically - the text caption, the emoji, the mute icon in the top corner, the account name row with profile picture and Follow button, the audio credit line, the comment call-to-action at the bottom, etc.]. Reconstruct the scene naturally behind the removed elements. [If the frame has motion blur: Render the subject sharp and in focus, removing the motion blur from the captured video frame.] Keep everything else pixel-identical: [one or two sentences describing the subject, clothing, setting, and lighting exactly as they appear], same framing and colors. photorealistic, no text overlays, no UI elements, no watermarks.
```

- Por qué la forma importa: enumerar los overlays le dice qué tocar; la cláusula "pixel-identical" con descripción concreta fija el resto. Saltear cualquiera de las dos mitades causa drift.
- Varias capturas: un trabajo por imagen, nunca juntar varias en una generación; si hay 2+, `generate_image_batch` (índices = numeración del usuario), `jobs_wait`, un solo `show_generation_by_ids`.
- Ediciones extra solo si las pide en el mismo mensaje (swap de avatar/producto/fondo): sumar las referencias necesarias (producto real fijado) y extender el prompt manteniendo el lock en lo demás. Si solo pidió limpiar, entregar y frenar.
- Fallback del curso con composite por código: **no usar** (choque menor).
- Entrega: una línea por imagen diciendo qué se sacó. Verificación: sin restos de texto/UI, igual a la fuente, blur resuelto, 9:16, nada inventado.
- Comunidad: para limpiar captions de un VIDEO antes de Genjutsu, VMake (removedor gratis) [comunidad: 11-13]. Nosotros: skill reel-text-swap; regla del usuario: nada de zonas borrosas.

## 10. Realismo

- **Nada demasiado perfecto**: ni personas IA impecables ni fondos prolijos de más; gente y cuartos reales del nicho; el espectador detecta lo IA inconscientemente [b_virality_01].
- Avatar que parezca persona real; comprador del producto, no usuario (la mamá, no el nene) [c_aivideo_05].
- Fondos reales de Pinterest con filtro "less AI" acordes al ICP (🇦🇷 casas/autos/restaurantes argentinos) [c_aivideo_05].
- "casual iPhone footage, natural lighting"; nada de "cinematic" [comunidad: Pau]. Organic UGC gana pareciendo metraje real de celular, no con máximo pulido; nunca looks 4K de estudio [skill: competitor-reel-swap]. Un poco menos de calidad ayuda a no verse perfecto [comunidad: Finley].
- Copiar solo fuentes súper realistas; si la fuente es irreal, rehacer en Seedance más realista [c_aivideo_08].
- Comportamiento del producto explícito y física "extremadamente obvia" [c_aivideo_04] [c_aivideo_05].
- El metraje real convierte ~2x: cuando un producto vende, filmar unos clips reales y mezclarlos [comunidad: Anthony].

## 11. Checklist de QA (antes de mostrar o publicar)

Gancho y estructura
- [ ] Producto visible (al menos en parte, más o menos al centro) en el **frame 1**; idealmente en 0.2 s [b_virality_03] [comunidad: Obaid Mehar].
- [ ] Primer frame raro/intrigante; no muestra el resultado final al principio [b_virality_03].
- [ ] Corte/ángulo nuevo cada ~1-2 s; revelación sobre el drop del beat [b_virality_03].
- [ ] ¿Es "intrínsecamente viral"? (hook, realismo, claridad del producto, emoción), no solo sin fallas técnicas [a_products_07 APPLY].
Producto
- [ ] Mismo tamaño del producto en todos los clips [c_aivideo_08].
- [ ] Producto en el mismo lugar entre clips [comunidad: Obaid Mehar].
- [ ] Producto igual a la referencia (forma, color, letras; sin morph); comportamiento correcto (ej. vapor por los escapes) [c_aivideo_05].
- [ ] No promete un efecto que el producto real no da (advertencia de proyectores) [a_products_04].
Personas y física
- [ ] Manos/dedos sin deformar ni cambiar de cantidad; caras sin morph [skill: seedance-321-reveal].
- [ ] Outfit igual en todos los clips (nombrarlo en cada prompt) [comunidad: Sai J 11-11].
- [ ] Movimientos naturales (el salto del ejemplo del gato se veía irreal) y solo los de la referencia [c_aivideo_08] [comunidad: Sai J 11-11].
- [ ] Lógica física: puertas que se abren bien, hombros que no atraviesan la ropa; texto con lógica [b_virality_01].
- [ ] Nada "demasiado perfecto" (piel, maquillaje, cuarto prolijo) [b_virality_01].
- [ ] Persona acorde al comprador (género, ropa) [b_virality_01].
- [ ] Props agregados solos por el modelo, revisados [c_aivideo_05].
Imagen y video
- [ ] Referencias sin barras, bordes, texto ni detalles ajenos (anillo, logo) [c_aivideo_05] [comunidad: Sai J 11-11].
- [ ] Clip recortado al largo real de la toma antes de juzgarlo [comunidad: Sai J 11-09].
- [ ] Ninguna zona borrosa/manchada (regla del usuario).
- [ ] 9:16; sin texto quemado de la generación.
- [ ] Multitudes a 480p: ¿pastosas? → avisar y proponer 720p [comunidad: Finley].
Final
- [ ] Mirar el reel completo **3+ veces** [b_virality_01] [c_aivideo_08].
- [ ] Ponerlo **al lado** del reel del competidor y comparar fondo, luz, movimiento, edición [a_products_08].
- [ ] Recordar: Topaz no arregla caras ni letras [comunidad: Sai J 11-09].
- [ ] Mostrar al usuario cada resultado con notas de defectos; él decide si se rehace (regla del usuario).

## 12. Velocidad (paralelo)

- Primera semana: hasta **~4 horas por video** es normal [c_aivideo_01]. "Al principio probablemente te lleve horas hacer un video" [c_aivideo_07].
- Dropshippers con experiencia: **2-3 videos por hora**, con **varias pestañas generando 3, 4, 5+ videos a la vez** — la velocidad sale del paralelo, no de hacer más rápido un video [c_aivideo_01].
- Adonis podría hacer su video en ~1 hora (el tutorial tardó 20 min) [c_aivideo_05].
- Finley: varias pestañas de Claude a la vez para que una genere mientras otra espera — su tip principal de velocidad [comunidad: Finley /warming]. Abrir un chat nuevo por cada prompt/tarea para ahorrar uso; tener archivos MD comprimidos con reglas de prompting en el proyecto [comunidad: Finley].
- Los creadores del autor aprendieron solos en ~1 semana, sobre todo con prueba y error en Claude; él casi no sabía de video IA sus primeros 2 meses [c_aivideo_01].
- 🇦🇷 Para nosotros: medir el ritmo por hora entre trabajos paralelos (mandar frames/clips de 3 productos, revisar a medida que terminan) en vez de pulir un frame por vez. Paralelo entre productos/videos con subagentes; secuencial dentro de los frames de un video (choque #4). El día de 7 horas para 2 frames es la "primera joroba" que debería quedar atrás después de la semana 1 [c_aivideo_01 APPLY].
- Simplificar conceptos para llegar al volumen (3 reels/día/producto): tela 3-2-1, one-liner, store shock antes que escenas complejas con varias personas; reutilizar un personaje y fondo aprobados [b_virality_01 APPLY].
- El frame 1 lleva el hook (se juzga en 0.5 s): ahí sí vale la perfección; los frames del medio solo necesitan ángulo nuevo cada 1-2 s [b_virality_03 APPLY].

## 13. Entrenar a Claude (correcciones como reglas generales)

- "Dejá que la IA genere tus videos, no vos." Al principio entrenás mucho; con el tiempo la IA hace casi todo [c_aivideo_01].
- Cada error (tuyo o de la IA): decile **exactamente cuál fue el error** y **qué recordar la próxima vez** [c_aivideo_06].
- Formulá cada corrección para que aplique **no solo a este producto sino a todos los productos futuros** [c_aivideo_06].
- Frases que usa el dueño: "Next time make sure to not do it like this. Save your memories so in the future you won't do this again." [c_aivideo_05]; "don't do this in the future, do this instead" / "when I tell you to do this, make sure you do it like this instead of like this." [c_aivideo_07].
- Números: cuenta fresca, **3-4 regeneraciones** (a veces más) por video bueno; entrenada después de **1-2 semanas**, **una generación → resultado perfecto** [c_aivideo_06]. Después de ~una semana de tips constantes: "make a video that does this, this and this" + dos imágenes de referencia → sale de una [c_aivideo_07].
- Aun con skills 10/10 hay que entrenar; un sistema pre-entrenado subible quizás "en los próximos meses", todavía no [c_aivideo_07].
- ~70% de la calidad viene de la estructura de prompts + contexto (que te dan) y ~30% de tu entendimiento de la IA/experiencia (ej. saber cuándo ayuda una captura de referencia) [c_aivideo_05].
- **Tip 1: preguntas antes de generar.** Decile: "always, before any generation that you do, ask me a set of questions to know exactly what I want before generating it." Hace 3-5 preguntas ("¿querés que el producto se vea así o así?", "¿el personaje con la mano al costado?") [c_aivideo_07]. Comunidad igual: pedirle a Claude que te pregunte exactamente qué tiene que ser la imagen/clip antes de escribir el prompt [comunidad: Dylan Cantley 10-26].
- **Tip 2: usar el mejor modelo y registrarlo** (ver §3) [c_aivideo_07].
- Ser perfeccionista al principio para que aprenda más rápido; después de cada clip/imagen terminado, decile que guarde lo que funcionó en skills/MD. Finley: guardar notas de sesión cada vez — qué funcionó, POR QUÉ, y qué no [comunidad: Dylan Cantley 10-24, Finley].
- Kostify: dale videos de referencia y skills/prompts existentes; "lock in for a few days" y se pone bueno [comunidad: Kostify].
- Memoria entre chats: bóveda de Obsidian (https://www.youtube.com/watch?v=OBxTncUn0k8) [comunidad: Jonathan Armalin 11-05]. Nosotros ya tenemos MD en el repo + memoria.
- 🇦🇷 Para nosotros: cada corrección del usuario → regla general (sin producto) en `PROGRESS.md`/skills; nota de producto en `products/<p>/` solo si es realmente específica. Registrar regeneraciones por frame/clip aprobado en las notas de QA para ver si el entrenamiento funciona (meta: tender a 1). Agregar una línea "por qué funcionó / qué falló" por frame en el log [c_aivideo_06 APPLY] [comunidad: APPLY 1.3].

## 14. Uso y tokens (Carl Domingo)

- [comunidad: Carl Domingo 11-29] Cada mensaje re-manda TODO el chat. Su chat de reel tenía 300k tokens y 60 imágenes → cada mensaje costaba ~300k tokens. Los skills eran solo ~3%.
- Arreglos:
  1. **Subagentes miran las imágenes y devuelven solo texto**, así las imágenes nunca caen en el chat principal.
  2. `"autoCompactWindow": 250000` en `settings.json` para que resuma mucho antes (no a 1M).
  3. Un skill **"handoff"**: escribís "handoff", Claude escribe un resumen corto y abre un chat nuevo.
- 🇦🇷 Para nosotros: explica las sesiones lentas y caras (el día de 7 horas, 2 frames). Todo el QA de frames/clips (mirar imágenes) en subagentes que devuelven veredictos en texto; sesión nueva por video o por producto con nota de handoff en `PROGRESS.md`. El ajuste de `autoCompactWindow` es un cambio de configuración: lo decide el usuario.
- Abrir chat nuevo por tarea; MD comprimidos de reglas [comunidad: Finley].

## 15. Varios útiles

- Emojis iOS en ediciones de Claude: Claude le dijo a Carl que solo podía usar emojis de Google; arreglo de Pau: darle a Claude PNGs de emojis de Apple y superponerlos (FFmpeg) en vez de usar la fuente. Para voces: nosotros usamos solo las de Seedance en el clip. (= nuestro skill ios-emoji-overlay.)
- Webs/modelos que puntúan qué tan humana suena una voz, para revisar diálogos argentinos antes de mezclar [comunidad: Dylan Cantley].
- Bajar el video del competidor: copiar link → sitio de descarga tipo SnapInsta [c_aivideo_05]. Nosotros: yt-dlp en el sandbox.
- Videos para mirar: Kostify, flujo completo de creación de video https://youtu.be/nGoG00m2aEY ; David Lopez, copyright en Claude y Higgs https://youtu.be/jiHmjt2T5oQ (ojo con la parte de "saltear" restricciones) [comunidad: links].
