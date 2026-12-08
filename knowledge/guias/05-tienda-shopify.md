# 05 — Tienda Shopify

Guía armada del curso (Skool, sección Website Optimization) + comunidad The Vitality. Fuentes entre corchetes:
`[e_website_01]` = nota de lección, `[comunidad: Autor MM-DD]` = post. Lo de la comunidad son reportes de campo.
Al final: adaptaciones Argentina vs EE.UU. y **alertas legales/éticas** (no copiar lo engañoso).

---

## 0. Cuándo armar la tienda

- La web se arma cuando un video empieza a viralizar (el modelo: postear primero, web después) [a_products_01]. Cuando viralizás: armala **inmediatamente** si no está (un par de horas) y posteá el primer reply video apenas esté lista y en la bio [b_virality_05].
- Comunidad: armar la tienda cuando el producto muestra demanda, pero rápido. Una tienda lleva ~1 hora con Claude + Shopify MCP. Umbrales: 50-100k views con comentarios de demanda (Finley) o 0.1% de comentarios con intención de compra (Sai); Azer tuvo ventas con todos los videos abajo de 20k [comunidad: Laisvydas, Max].
- Ya se puede vender en cuanto la página de producto está armada: no hacen falta reseñas ni apps para empezar; las apps solo suben CR y AOV [e_website_01].
- Optimizar todo (fotos, marca) recién al llegar a ~$5-10k en ventas (sobre todo si fue en un mes: probablemente llegues a $20-30k; la optimización completa puede ser la diferencia entre ~$25k y ~$33k). Detalles chicos (ej. el handle de la URL) importan pasando ~$50k [e_website_01].
- Su historial: 50+ tiendas, a veces pasó 5% de conversión; ajustes chicos llevan una tienda de ~3% a ~3.5% [e_website_01].

## 1. Cuenta y plan [e_website_01]

- Saltear todas las preguntas del onboarding.
- **Solo plan Basic.** Los planes más altos solo bajan comisiones (importa a 7 cifras) y dan más cuentas de staff. Subir al plan del medio solo cuando un agente de atención o proveedor necesita acceso (5 cuentas de staff extra).
- Sin plan activo la tienda queda con contraseña y no podés comprar dominio; la tarjeta se pide igual de entrada.
- **Una tienda por producto viral** (una tienda de un producto convierte mucho mejor que una general). Misma tienda solo si dos productos son muy cercanos de nicho y se compran juntos.
- Tienda general de "test" con muchos productos solo si testeás ~9-10 productos a la vez / muchos creadores; sin viral, ~1-2 ventas/semana como mucho (quizás 1/día con ~10k views por video en YouTube Shorts y producto de alta conversión).

## 2. Pagos [e_website_01] [comunidad]

- **Conectá PayPal primero** (Settings > Payments). Una vez se viralizó sin PayPal; al agregarlo vendió ~1.5x.
- Tarjetas: **Shopify Payments** (mayor de edad, SSN completo) o **Stripe** (solo últimos 4 del SSN; aprobación ~24 h). Stripe no aparece para tiendas de EE.UU. en Shopify.
- ⚠️ **No copiar**: para menores, él cambia temporalmente el país de facturación a Rusia / Saratov / 125076, conecta Stripe ("no disponible en tu país" pero anda) y vuelve a poner EE.UU. Es falsear el país de la tienda para saltear reglas del proveedor.
- Tarjetas + Apple Pay + PayPal cubren todos los países.
- Comunidad: **PayPal puede banear y congelar fondos después de un mes grande** (Tobias). Varios desactivan PayPal; ~10% de los ingresos viene de ahí y los compradores usan otros métodos [comunidad: /paypal-account-issues].
- Whop: algunos lo usan para checkout/procesamiento junto a Shopify; no se le puede hacer test order (los números de pedido son distintos) [comunidad: Pau /whop-vs-shopify].

## 3. Ajustes [e_website_01]

- General: nombre de tienda = nombre del producto (ej. "Gym Lamp"); dirección de facturación de vuelta a EE.UU.
- **Políticas**: reembolso, privacidad, términos: "Insert template" > publicar. La de envíos no tiene plantilla: él pega su texto (en la descripción del video, no en la transcripción). Obligatorias: sin ellas hay riesgo legal.
- Markets: que el mercado International esté activo.
- **Textos para copiar del autor** (estaban en la descripción del video, no en la transcripción): ahora completos en `knowledge/curso/lecciones/e_website_01_descripcion.md` [desc How To Make A Top Converting Website]:
  - Política de envíos ("SHIPPING & DELIVERY POLICY"): opciones de envío; un proveedor tercero puede manejar stock y envío; **envío gratis a todo el mundo, hasta 15 días**; en envíos internacionales impuestos/aduanas a cargo del cliente; contacto por email.
  - Bloque de envío: 7-15 días hábiles según ubicación + **"leve demora durante el Año Nuevo Chino"**. Bloque de garantía: 30 días de satisfacción, reembolso completo ("™️" = nombre de la marca).
  - 🇦🇷 Adaptar: plazos reales (Andreani 3-7 días hábiles; preventa desde China con plazos reales y el aviso de Año Nuevo Chino solo ahí), sin "worldwide" si no enviamos a todos lados, botón de arrepentimiento (Ley 24.240). Garantía solo si se cumple (ver §13).
- Links de afiliado del autor en la lección: Shrine 15% off y **Shopify a $1/mes por 3 meses** (útil para tiendas nuevas; lo decide el usuario) [desc How To Make A Top Converting Website].
- Política de envío para preventa (Max): dice preventa, al menos 8 semanas de producción, tránsito EE.UU. 5-15 e internacional 10-30 días hábiles [comunidad: Max 09-20]. Útil si vendemos antes de tener stock (diseños personalizados de taza Biblia).

## 4. Receta de la página de producto [e_website_01]

- **Descripción**: buscá un competidor con el producto, copiá su descripción (no se puede copiar de tiendas con tema Shrine), pegala en ChatGPT con:
  > "Make me a description for my product called [branded name]. Make it three paragraphs in 6th grade reading level."
  > luego: "make three headings for these paragraphs."
  También podés pedirle que "mix it up a little" para que no sea copia. Leé cada línea y corregí lo que no encaje (su ejemplo de arreglo: "Up high, so you can get the perfect angle"). Escribí la tuya propia una vez viral.
- Por qué: la gente que llega de TikTok no lee texto largo ni complejo y rebota.
- **Una imagen entre cada párrafo.** La primera, idealmente un **GIF** de 3 s hecho con un video real del producto en uso (GIF maker online). Fotos reales en uso con fondo natural le ganan por lejos a fondo blanco/mockups de Photoshop. Antes/después donde encaje (lo usó para la gym lamp).
- **Centrar todo el texto**; imágenes del mismo tamaño.
- Imágenes que no suben: convertir a JPG/JPEG o PNG. Borrosas: pasarlas por un upscaler IA (borroso = parece estafa). "Nunca te olvides de guardar" después de cada edición.
- Cuando viralices: sacá tus propias fotos reales de calidad, coloridas (ej. producto de exterior sobre pasto; foto con trípode/espejo mostrando el uso).
- **Precio** (ver §9). Mantener "Charge tax" tildado. Destildar "Track quantity". Limpiar el handle de la URL (sin espacios/guiones); rehacer después de cambiar el dominio.
- **Media**: la imagen principal (la primera) es la que más importa. Él reutiliza imágenes de competidores sacando marcas de agua en **Photopea** (Photoshop gratis: rasterizar, spot healing brush; fácil sobre fondo liso, difícil con líneas o patrones detrás) + upscaler. Alternativas: buscar imágenes sin marca de agua en Google Images (términos relacionados, ej. "demon slayer LED sword", y "imágenes visualmente similares"), Amazon, Walmart, o sacar las tuyas. Una sola imagen alcanza para productos simples (millones vendidos con una foto; imágenes extra confunden).
- 🇦🇷 Para nosotros: no sacarle la marca de agua a fotos de competidores. Exportar un loop de 3 s de un clip Seedance/MAGI (ffmpeg) como primera imagen de la descripción; usar nuestros frames realistas "foto de celular" de Nano Banana Pro como fotos en uso [e_website_01 APPLY]. Mostrar envío y tiempo de entrega temprano en la página [comunidad: APPLY 6].
- Página de producto como landing: el link de la bio va directo ahí; home mínima [e_website_01 APPLY].
- Productos simples: página lo más simple posible; productos complicados: más antes/después, explicación, testimonios [e_website_01].

## 5. Dominio [e_website_01]
- Settings > Domains > Buy new: ~$15/año ($8-15). Probar `productname.com`, después `theproductname.com`, después `shopproductname.com` / `productnameco.com`.
- **Destildar la renovación automática** (la tienda probablemente esté muerta en un año).

## 6. Envíos [e_website_01]
- Borrar las tarifas default. Crear una zona EE.UU. y una zona resto del mundo (tildar todos los continentes).
- Tarifa 1: **"Free Worldwide Shipping" = $0**.
- Tarifa 2: **"Insured Express Shipping" = $7.99** (él lo llama estrategia "grey hat" para subir AOV; muchos lo eligen "por qué no").
- Con Shrine Pro, en vez de eso, un checkbox de **protección de envío pre-tildado** en el carrito (funciona mejor que la opción del checkout) — ver alertas legales.
- Envío/tiempo mostrado solo al final mata compras (ver §12).

## 7. Tema y funciones [e_website_01]

- Sacar la contraseña de la tienda, comprar el tema **Shrine**. Recomienda **Shrine Pro** ("2x conversión", también sube AOV; "2x mejor que los otros dos juntos"); los tiers baratos igual son ~2x un tema normal. Pago único, licencia de por vida, una tienda a la vez, transferible. Lo usa hace 2 años (con ads lo llevó de break-even a rentable).
- Instalación (menos de un minuto): en el dashboard de Shrine, clic en tu key > whitelist de la tienda (URL myshopify + dominio) > get token > bajar zip > Online Store > Add theme > Upload zip > Publish > Theme settings > Authentication > pegar token > Save.
- Shrine Pro incluye add-to-cart fijo (sticky), widgets de carrito y ticker que si no serían apps pagas separadas.
- **No usar Shrine pirateado** de Discords (licencia, riesgo de malware); Sean Goh: que Claude arme un tema propio [comunidad: /freecheaper-shrine-alternatives].
- Comunidad: la mayoría usa Shrine + Claude + Shopify MCP + archivos liquid propios (Max). Notion de Max con extensiones liquid: https://level-cannon-599.notion.site/2092d06c310880f6921ad3a858328796 [comunidad: Max Monaldi 11-06]. Abdullah Karatas posteó una imagen de plantilla de landing mobile "probada" para pegar en Claude [comunidad: 10-28]. Darle a Claude una tienda competidora para que la rearme para tu producto (Laisvydas, Mohammad) — **solo el layout, con textos propios** [comunidad: APPLY 6].

### Personalización (editar en vista mobile: la mayoría compra desde el celular) [e_website_01]
- **La home no importa** (el tráfico cae en la página de producto desde la bio). Borrar todas las secciones salvo una imagen: una foto real del producto (no fondo blanco), título "Product Name™" (copia el símbolo ™), botón "Buy here" a la página de producto. Optimizar la home recién pasando ~$50-60k.
- **Cajón del carrito (Shrine)**: temporizador de "reserva del carrito" ("subió mucho mi conversión en todas mis tiendas"). Barra de anuncios/progreso:
  - Si hay un ítem secundario barato que se compra con el producto: **barra de Checkpoints** (gastá $5 más para regalo / envío gratis).
  - Si no, textos de la barra: "Free worldwide shipping" + "50% OFF sale ends midnight"; borrar el tercer slot.
- **Colores**: un color sólido acorde al producto, bastante oscuro; evitar colores brillantes, rojo, marrones feos, violetas verdosos (parecen estafa). Aplicar a todos los ajustes de color.
- Borrar la sección antes/después salvo que encaje (99% no).
- **Testimonios**: él deja 3 inventados con nombres acordes al género del comprador (Bill J., Andrew M., Anthony), reescribe lo que suena "femenino" para un producto masculino, y pone al menos uno "compré 2 más para mis otros cuartos / para regalar". Ejemplos que tipeó: "Works perfectly": "I bought it two weeks ago. It arrived yesterday and I love it."; "Crazy transformation": "I didn't know I looked like that LOL"; "Best purchase ever": "Came in 12 days and I just bought two more for my other rooms." (alternativa: "...I bought two more for my friends"). Una reseña corta arriba de la descripción. ⚠️ Reseñas inventadas: ver alertas legales.
- **Bloques de confianza** (desplegables, justo arriba de la descripción; íconos de la biblioteca del tema guardados como PNG):
  - Corazón (dice ~+0.5 puntos de conversión):
    > "We stand behind the quality of our products, that's why we offer a 30 day satisfaction guarantee. If you're not completely satisfied with your [brand] product, simply return it for a full refund."
  - Camión (solo si no tenés el widget de fecha de entrega de Shrine Pro):
    > "We offer fast and reliable shipping on all [brand] products. You can expect to receive it within 7 to 15 business days based on location. Please contact our customer service team for assistance if you have any questions or concerns about your shipping."
  - ⚠️ Él dice que la garantía es real "más o menos" pero que hay que "hacerlo un sufrimiento" para quien pide reembolso. No hacer esto (ver alertas legales).
- Sacar elementos decorativos raros (puntitos, divisor de olas) y el widget de reseñas default bajo el título (lo reemplaza Loox). Footer: "(c) 2025 Product Name".
- **Navegación**: menú principal sin página de catálogo ("ni siquiera tendría home"); link a la página de producto con el nombre del producto, después "Track your order" (§8), después Contact. Footer: borrar búsqueda, agregar políticas en este orden: Refund, Shipping, Privacy, Terms.

### Logo de la web [e_website_02] [d_technical_03]
- Lección vieja: en **Canva** — buscar un ícono del producto (ej. "flexing gym icon"; "la mayoría son basura"), capturarlo, Upload files, achicarlo "súper chiquito" al lado del nombre en una fuente "cool"; capturar el logo pegado a los bordes (sin margen vacío que lo achique en el header). Ícono del color del producto (amarillo para la gym lamp); negro si no hay uno de color. Si la cuenta social ya tiene buen ícono, reusarlo + nombre para que tienda y cuenta coincidan.
- Lección nueva (preferir): generarlo con ChatGPT (imagen). Para el header, versión de una línea con:
  > "Now, take the glasses icon and put it next to the AI glasses text image. And the same way you did it in that picture."
  Si sale mal: recortar solo la parte del texto del primer logo, o achicar el ícono al lado del texto en Photoshop.
- Subir: Theme editor > Settings > Logo > select image; "lo más grande posible sin que sea demasiado". **Agregar el logo también en el checkout** (Checkout settings/branding) y revisar el tamaño ahí.
- 🇦🇷 Mismo ícono que la foto de perfil de IG + wordmark de la marca, para que reel → bio → tienda se sienta una sola marca. PNG transparente, formato ancho para header y checkout; tarea de 10 minutos [e_website_02 APPLY].

## 8. Apps [e_website_03]

| App | Para qué | Plan / precio | Ajustes clave |
|---|---|---|---|
| **BEAST Currency Converter** (buscá "BEAST", "beast, not best") | Precios en la moneda del visitante; sin esto perdés muchas ventas internacionales | **Elite, $10/mes**, 30 días gratis ("si no vendés en 30 días, probablemente no deberías tener la tienda") | Auto switch ON (un widget manual "los desconcierta y no compran"); "Hide currency converter" ON; todas las monedas (top 10 = ~99% de compradores); activar el app embed en Customize theme y **Save**; editar formatos de dinero (abajo) |
| **Loox** | Reseñas con fotos; "las reseñas multiplican las ventas ~4x"; sin reseñas tenés ~1/4 de tu conversión posible. Las apps gratis limitan a ~10 reseñas o tienen reglas raras | Beginner (~$10-15/mes implícito) | Color de estrellas default (estrellas del color de la marca parecen estafa); mail de pedido de reseña a **70 días del fulfillment** (14 días default llega antes que el producto: proveedores privados o AutoDS entregan en 2-3 semanas o más; desactivarlo si entran malas reseñas); descuento por reseña con foto **10%**; activar con script; Save. Widget Product Reviews + **estrellas justo debajo del título** |
| **Track123** | Página "Track your order"; la tienda se ve confiable | Gratis | "Start my journey", copiar el link de la página de tracking > Online Store > Navigation > Main menu > Add menu item "Track your order", arriba de Contact us, debajo del producto |
| **"X Checkbox"** (nombre exacto no confirmado) | Add-on pre-compra en la página de producto, **pre-tildado** | ~$10/mes | Trigger product = producto principal; upsell product = add-on barato; activar + Save |
| **ReConvert** | Upsell post-compra (un clic, tarjeta guardada) + downsells + página de gracias | no dicho | Agregar productos de upsell a la tienda, etiquetarlos en ReConvert; hasta 2 downsells (no cargó en su grabación) |

- Costo total: ~$30-35/mes (+ dominio ~$15/año); primer mes ~$45. "2 ventas a $15 de ganancia lo cubren."
- Formato de dinero del conversor: en la app, "Edit your money formats - click here to see how": copiar el snippet de apertura → Shopify Settings > General > Store currency > Change currency formatting: ponerlo **antes** de los formatos "HTML with currency" y "HTML without currency", y el snippet de cierre **después**. Necesario para que funcione.
- Reseñas, su método ⚠️ (ver alertas): bookmarklet importador de AliExpress de Loox → importar reseñas de 4 estrellas o más, incluso de otro producto "que se parece al mío"; si no, escribirlas él: arrancar con ~12-13 (no 10 exactas, parece falso), foto acorde al texto (no "lo uso afuera" en foto de interior), nombre random y mail falso; después ~100 más, o pagarle a alguien en Upwork; pasando $500/día, ~200 más. Ejemplo: "Love the product. It makes me look huge."
- Comunidad: "dejá un área de reseñas y que Claude las escriba" (Mohammad) — riesgoso; mejor reseñas reales [comunidad: APPLY 6].
- **Shopify Messaging** (app): automatizaciones de checkout abandonado, carrito abandonado y navegación abandonada desde plantillas, ~3 minutos, con métricas. Un popup de mail con 10% off le dio 3 ventas en días; 259 mails de descuento enviados en 3 días con 4.5k sesiones [comunidad: Laisvydas 11-05]. → Instalar en cada tienda.
- Siempre **Save** después de cada cambio de app/tema (su advertencia repetida) [e_website_03].

## 9. Precios [e_website_04] [e_website_01]

- Mal precio puede costar **20-35% de la ganancia total**.
- **Precio inicial**: si un competidor se está viralizando con el producto, copiá su precio (probablemente ya lo testeó), siempre que sea **al menos 2x tu costo**. Sin competidor: 2x costo, o el valor percibido si lo sabés. Un competidor viral a $20-25 ya testeó el precio por vos [comunidad: Sai].
- Reglas de margen: orgánico = al menos **2x costo** (≥50% de margen para productos de $10-60); con ads = al menos **3x**. Productos caros (ej. costo $80 / precio $140): nunca menos de 35%, y solo si convierten muy alto. Si no se puede vender a 2x, le falta valor percibido [e_website_01].
- **Ir por el precio más alto cuando el valor percibido lo banca**: costo $5 que claramente se vende a $25 → $25, no $10. Vender un producto de $50 percibidos a $30 suele dar la misma conversión → +$20 por pedido [e_website_04].
- **Precio bajo puede bajar la conversión**: una cámara retro (costo ~$15) a $35-40 parece de poco valor; a $60+ encaja con su valor percibido (las cámaras se venden por cientos) y puede convertir mejor. Pero no te vuelvas loco: un masajeador chiquito no se vende a $120 [e_website_04].
- No intentes vender más barato que la competencia: quien vio tu viral no compara precios (~1/100). Meta = mejor relación conversión × precio [e_website_01].
- Ejemplo: competidores a $20 y $27/28, costo ~$9 → **$24.99 / compare-at $49.99** (50% off; $50 es creíble porque esas luces se venden hasta ~$150). Para productos caros, 30% off. **El compare-at tiene que ser un precio al que el producto se podría vender de verdad** [e_website_01].
- **Split test por semana**, solo cuando hacés **$2-3k de ingresos por semana** (antes no hay datos; enfocate en volumen):
  - Semana 1: precio A 7 días. Métrica = **ganancia por sesión = (ingresos − costo de la mercadería) / sesiones de la web** (también lo llama "ganancia por view").
  - Semana 2: precio B, misma métrica. Quedate con el mejor. Repetir.
  - Máx. **3-4 rondas** (también dice 2-3): las ventanas virales son cortas; terminá en 2-3 semanas y pasá a testear otras cosas.
  - **Cambiá una variable por vez** (no precio + página + oferta juntos).
- Bundles ("2 por X") suben el AOV en productos baratos [comunidad: Sai].

## 10. Upsells y AOV [e_website_03]

### Add-on pre-compra (checkbox)
- El add-on tiene que ser **mucho más barato** que el producto principal, relacionado **con cómo se usa el producto** (no solo con el nicho), sin talles (nada de ropa), alto valor percibido.
- Ejemplos: mini cámara → tarjeta SD a $8 (cuesta $2). Gym lamp (lámpara para posar) → rechazó grips de gimnasio (no tienen que ver con posar) y un espejo (muy caro); eligió una mini pistola de masaje: $10 → **$12.99, compare-at $19.99 → $25.99** (~$5 de ganancia).
- Crear el add-on como producto simple: una foto, descripción de ChatGPT ("3 paragraphs and 7th grade reading"), precio cargado, track quantity off.
- ⚠️ Él lo describe como una forma "secreta" de "meter el producto en el carrito" (lo aceptan sin hacer nada). Ver alertas.

### Upsell post-compra (ReConvert)
- Después del pago, ofrecer otro producto "5 minutos, 20% off"; un clic porque la tarjeta queda guardada. Puede ser más caro, cerca del precio del principal, mismo nicho. Puede duplicar el valor del pedido.
- Downsell si lo rechaza: el mismo producto más barato, u otro producto con el mismo descuento. Hasta 2 downsells, después página de gracias.
- A menudo el mejor upsell es **el mismo producto viral otra vez con descuento**.
- Split test de productos de upsell (cambiar cada pocos días, quedarse con el ganador); uno bueno suma ~20% de AOV.

## 11. Confianza
- Reseñas con estrellas bajo el título [e_website_03]; página "Track your order" [e_website_03]; bloques de garantía y envío con íconos [e_website_01]; colores sobrios [e_website_01]; imágenes nítidas (borroso = estafa) [e_website_01]; logo también en el checkout [e_website_02]; políticas publicadas y linkeadas en el footer [e_website_01]; marca coherente cuenta ↔ tienda [e_website_02].
- Pocos contracargos = mandar lo que muestra el video [comunidad: Soufiane, Finley].

## 12. Arreglar conversión (CVR) [comunidad: /how-to-get-cvr-up, /high-traffic-but-no-sales]
- Mirar dónde abandonan; envío o tiempo de entrega que se muestran recién en el último paso matan compras; probar el checkout completo en el celular; temporizador de FOMO, mejor oferta; lo caro convierte menos.
- 5% add-to-cart y cero compras → países con poco poder de compra: sesiones por país en Shopify [comunidad: Ridge D].
- La preventa (sin stock / envío largo) casi no baja el CVR; la audiencia es la mayor palanca [comunidad: Laisvydas 11-26].
- Sin link, los productos convierten ~70% menos [comunidad: Tiago call].
- IVA UE/UK: pedirle al proveedor envío DDP para que no le cobren al cliente al recibir; IOSS UE para pedidos de hasta €150 [comunidad: /european-uk-customers].

---

## 13. ⚠️ Alertas legales y éticas (no copiar)

| Lo que dice el curso/comunidad | Problema | Qué hacemos |
|---|---|---|
| Testimonios inventados en el tema; importar reseñas de AliExpress (aun de otro producto); escribir reseñas con nombres y mails falsos; "que Claude escriba las reseñas" [e_website_01] [e_website_03] [comunidad: Mohammad] | **Reseñas falsas.** En EE.UU. la regla de la FTC de 2024 prohíbe reseñas/testimonios falsos o escritos por IA, con multas civiles por cada infracción; las políticas de Shopify y Loox prohíben reseñas engañosas; en Argentina la Ley 24.240 prohíbe la publicidad engañosa | Solo reseñas reales: pedido de reseña tras la entrega real (Andreani llega en días → ~10-14 días en AR; demora larga para pedidos de China en EE.UU.), 10% off por reseña con foto, UGC de los primeros compradores. El ángulo "compré 2 para regalar" se hace como **oferta real de bundle** ("Llevá 2, regalá 1"), no como reseña inventada |
| "50% OFF sale ends midnight" permanente; temporizador de reserva del carrito [e_website_01] | **Urgencia falsa** = práctica engañosa | Promos con fecha de fin real; timers solo si reflejan algo verdadero |
| Garantía de 30 días pero "hacerlo un sufrimiento" para quien pide reembolso [e_website_01] | Garantía que no se cumple = afirmación engañosa (FTC). En Argentina obstaculizar el reembolso viola la ley de defensa del consumidor | Garantía honesta y simple de cumplir |
| Checkbox de add-on **pre-tildado** "para meterlo en el carrito"; protección de envío pre-tildada en el carrito [e_website_03] [e_website_01] | **Add-ons forzados / "sneak into basket"**: prohibido en la UE (Directiva de Derechos del Consumidor, art. 22), patrón oscuro bajo la lupa de la FTC en EE.UU.; en Argentina la Ley 24.240 exige consentimiento expreso para cada cargo (trato digno / información clara) | Checkbox **sin tildar** que el comprador marca, o botón "Sumalo por $X". Se mantiene casi toda la suba de AOV sin el riesgo legal |
| Compare-at inflado [e_website_01] | Precio de referencia falso = engañoso | Solo compare-at creíble (él mismo lo pide) |
| Sacar marcas de agua de fotos de competidores en Photopea [e_website_01] | Uso de imágenes ajenas | Fotos propias / frames IA propios / fotos del proveedor con permiso |
| Copiar la descripción del competidor [e_website_01]; rearmar su tienda entera [comunidad] | Copia de texto ajeno | Solo layout; textos propios |
| Truco de Stripe con país falso (Rusia) [e_website_01] | Falsear el país ante el proveedor de pagos | Entidad real (LLC de EE.UU.) |
| Shrine pirateado [comunidad] | Licencia, malware | Comprado o tema propio con Claude |
| Test order con "reembolso o contracargo instantáneo" [comunidad: Gonzalo, David Lopez] | Abuso de contracargos | No usar |
| "Correr primero y reembolsar si no se consigue" [comunidad: Max] [a_products_05] | En Argentina: consumo + contracargos | Preventa clara, plazos reales, plan de reembolso listo |

- **Argentina — botón de arrepentimiento**: la Ley 24.240 da **10 días de derecho de revocación** en ventas online, y el "botón de arrepentimiento" visible es obligatorio [e_website_01 APPLY].

## 14. Argentina vs EE.UU.

| Tema | 🇦🇷 Tienda Argentina | 🇺🇸 Tienda EE.UU. (LLC + Shopify Payments) |
|---|---|---|
| Pagos | Transferencia bancaria; probar "10% off pagando por transferencia" como variable separada [e_website_04 APPLY] | Shopify Payments + PayPal (~1.5x ventas) [e_website_01]; ojo congelamientos de PayPal [comunidad: Tobias] |
| Envío | Andreani. "Free worldwide shipping" no aplica → "Envío gratis a todo el país" (si el margen lo permite) + opción paga más rápida/asegurada de Andreani, **sin pre-tildar**. Tiempos reales (ej. 3-7 días hábiles), no 7-15 [e_website_01 APPLY] | Free shipping + opción "insured express" $7.99 (sin pre-tildar) [e_website_01 APPLY] |
| Moneda | Solo ARS: no hace falta conversor [e_website_03 APPLY] | Conversor solo si vendés internacional [e_website_03 APPLY] |
| Upsell post-compra | ReConvert necesita tarjeta guardada: **no anda con transferencia**. Usar: add-on en el carrito (Liquid, sin app), bundles ("Llevá 2 con 15% off"), oferta en la página de gracias con link de WhatsApp/transferencia [e_website_03 APPLY] | ReConvert/AfterSell + checkbox de add-on valen la pena [e_website_03 APPLY] |
| Tracking | Página Liquid con link al tracking de Andreani (o Track123) en el menú [e_website_03 APPLY] | Track123 gratis |
| Reseñas | Pedido a ~10-14 días (Andreani llega en días) | Pedido más tarde (envío desde China) |
| Idioma | Descripción en español argentino, muy simple | Inglés, nivel 6to grado |
| Precio | Comparar con MercadoLibre para valor percibido; con la inflación, revisar costos y precios seguido (igual una variable por test) [e_website_04 APPLY] | Copiar precio del competidor viral si ≥2x costo |
| Legal | Ley 24.240: botón de arrepentimiento, 10 días, consentimiento expreso por cargo, sin publicidad engañosa | Regla FTC 2024 de reseñas; patrones oscuros |

### Nuestro stack (Claude Code + Liquid, sin Shrine) [e_website_01 APPLY]
- Rearmar en nuestro tema las funciones de Shrine: add-to-cart fijo, temporizador en el carrito (solo si es veraz), barra de checkpoints/progreso, add-on en el carrito (sin pre-tildar), estimación de fecha de entrega, bloques desplegables de garantía + envío con íconos de corazón/camión, descripción centrada de 3 párrafos con 3 títulos e imágenes/GIF entre párrafos. Reutilizable por tienda (una tienda por producto: the mug brand, the waiter lamp, Travel pillow…).
- Checklist Liquid: hero "Producto™" con botón "Comprar"; descripción centrada de 3 párrafos con GIF primero; una reseña (real) arriba de la descripción; bloques de garantía y envío; barra de progreso; links de políticas en el footer en orden Refund, Shipping, Privacy, Terms; sin página de catálogo; probar todo en vista mobile.
- Una imagen principal fuerte alcanza para lanzar; optimizar después de ~$5-10k.
- Add-ons por uso: taza the mug brand → posavasos o caja de regalo/tarjeta; lámpara the waiter lamp → pilas extra/segunda lámpara; almohada Travel pillow → aromatizante de auto o segunda almohada; mini máquina de helado → bowl extra/pack de recetas; disco UFO → segundo disco [e_website_03 APPLY].
- Todas las tiendas en un mismo mail de soporte, para que un VA lo tome después [d_technical_06 APPLY].
