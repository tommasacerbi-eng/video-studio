# Reglas generales (leelas antes de preguntar)

Las reglas cortas del negocio, con las respuestas a las dudas de siempre. Si algo no está acá, preguntale primero a tu Claude:
tiene todo en `CLAUDE.md`, `PLAYBOOK.md`, `knowledge/` y los skills.

## 1. Cómo funciona el negocio
- Elegís un producto que ya funciona en EE.UU.: que haya cuentas con reels de **100k+ vistas** de ese producto.
- Copiás los videos que mejor les fueron, cuadro por cuadro, pero con cosas de Argentina: personas de acá, casas, autos, rutas y
  playas de acá, voces argentinas, jerga ("Jodaaa", "posta", "boludo") y textos en argentino.
- Lo publicás orgánico, sin pagar publicidad, en IG, TikTok y FB.
- Si un video explota, vendés con una tienda Shopify simple: **una sola página del producto**.

## 2. Producto
- Antes del primer video: investigación del nicho (skill `market-niche-research`): quién compra, quién lo regala, qué dicen en
  los comentarios, qué música usan.
- Buenos productos: se entienden en 1 segundo; tienen un momento "wow" que se puede filmar; son lindos para regalar; el margen deja ganar.
- Malos productos: los que necesitan explicación, los que hay en cualquier kiosco y los muy baratos.
- **3 cuentas competidoras** por producto: buscalas en inglés en IG; Claude las propone. Nunca scrollear el For You para buscar
  ideas (se ensucia el algoritmo).
- **Cuándo cortarlo:** si en ~2 semanas subiste 15-20 reels de ideas distintas y ninguno pasó las 50k vistas, se corta y se pasa a otro.

## 3. Videos
- Volumen: al principio, 1 reel por día. Más adelante, 1-2 por día por producto.
- Siempre copiar un video que ya funcionó. Inventar de cero casi nunca anda.
- El hook (primeros 1-2 s) es el 80 % del video. Si el hook es flojo, no hay edición que lo salve.
- Hooks que mejor anduvieron: idea vs resultado final; "3, 2, 1, a ver cómo quedó"; el accidente; la demo en una sola toma;
  la reacción en un negocio.
- Que parezca grabado con el celular: se mueve un poco, la gente del fondo se mueve natural, luz real. Nada de "comercial".
- Voces: siempre las argentinas de Seedance 2.5 (el audio que hace el mismo video). No usar otras.
- Textos en pantalla: letras blancas con borde negro grueso; emojis de iPhone grandes; jerga argentina; nunca marcas, clubes ni personajes.
- Música: canción argentina o en español que esté de moda en el nicho.

## 4. Créditos y plata (Higgsfield)
- Precios aproximados: imagen (Nano Banana 2.1, 2k) ~2 cr; clip (Seedance 2.5, 480p) ~12-14 cr; Topaz ~3 cr, solo después de aprobar el clip.
- **Un reel entero: 40-80 créditos.** Si va a costar más, Claude avisa antes.
- El usuario pone un tope ("podés gastar hasta 100 créditos sin preguntarme"): Claude no pregunta dentro del tope y no se pasa.
- Siempre 480p. Más resolución cuesta más y en el celular no se nota.

## 5. Cómo trabajar con Claude (para que no pregunte de más)
- OK al plan completo, con su costo, de una vez. Con eso sigue solo y frena solo si algo falla o se pasa del tope.
- Antes de generar: 3-5 preguntas con opciones (ahorran créditos después).
- Imágenes de a una, bien pensadas, no 5 juntas.
- Siempre mostrar el resultado con las fallas marcadas. El usuario decide si sirve.
- Videos: dejar el trabajo mandado; el usuario escribe "report outputs" cuando quiere verlo. No esperar mirando.
- El repo es la memoria: al cerrar cada sesión, guardar (README del producto, HANDOFF, PROGRESS), commit y push. Un chat por video o por producto.
- Cuando algo le gusta o no al usuario, anotarlo con sus palabras y convertirlo en regla.

## 6. Publicar
- Instagram: siempre vertical 9:16, nunca cuadrado. TikTok: portada = primer cuadro. Facebook: también se sube.
- Etiqueta de IA: nunca ponerla; apagarla en las 3 redes.
- Link del producto en la bio, no en el texto. TikTok: texto sin link; a los comentarios "está en la bio".
- Archivo de menos de 10 MB.

## 7. Tienda (Shopify)
- Base: tema Dawn + nuestras secciones (`shopify/tema-ejemplo/`). Seguir `shopify/README.md`.
- Página del producto: fotos reales o generadas **del producto real que vas a mandar**; precio grande; 3 beneficios; cómo se usa;
  preguntas frecuentes; envío gratis.
- Honesta siempre: nada de reseñas falsas; nada de "precio anterior" que nunca existió; casillas de extras sin tildar; urgencia real.
- Antes de publicar: `shopify/CHECKLIST-PRE-LANZAMIENTO.md` (políticas en español, botón de arrepentimiento 10 días Ley 24.240,
  Mercado Pago, datos legales).
- Precio: costo puesto con `shopify/COSTO-PUESTO-IMPORTACION.md` (producto, flete, impuestos de aduana, envío local, comisión de
  Mercado Pago). **Si el margen queda por debajo del 40 %, revisarlo.**

## 8. Proveedores (Alibaba)
- Buscar fábricas, no productos: 5+ años en Alibaba, muchas reseñas, Verified Supplier.
- **Pagar siempre dentro de Alibaba (Trade Assurance)**, nunca por transferencia aparte.
- Antes de pagar, preguntarle al forwarder: si los impuestos de importación están incluidos y si hay mínimo de cobro (ej. 1 m³).
  Es lo que más cambia la ganancia.

## 9. Lo que nunca se hace
- Poner contraseñas, CBU o datos bancarios en el chat o en el repo.
- Que Claude mande mensajes a proveedores o haga pedidos sin el OK del usuario.
- Entregar un video con una parte borrosa o manchada.
- Usar nombres de marcas o clubes en los prompts.
- Publicar sin revisar el video en el celular.

## 10. Dudas de siempre
- **"¿Este frame sirve?"** Control de calidad: seguir cada mano hasta el hombro; si un brazo no existe o no llega, el frame falla.
- **"Salió raro el producto."** Pasar siempre la foto real del producto como referencia + la descripción física, en cada imagen.
- **"El video no tiene voz argentina."** Seedance la hace si el prompt pide la línea textual en español rioplatense: regenerar con
  la línea escrita tal cual.
- **"¿Cuánto espero para ver si un video funciona?"** 48-72 h. Si en 3 días no pasó las 5-10k, seguir con otro concepto. No borrarlo.
- **"¿Subo el mismo video otra vez?"** Si anduvo bien, sí: repostearlo días después con otro hook suele volver a andar.
