# Shopify: tema de ejemplo + cómo adaptarlo

Lo que hay acá:
| Archivo / carpeta | Qué es |
|---|---|
| `tema-ejemplo/` | Tema completo listo para subir: **Dawn 16.2.0** (el tema gratis de Shopify) + nuestras secciones de producto, inicio, carrito y contacto. Las fotos son **placeholders grises**: poné las tuyas. |
| `tienda-smartpet/` | Tienda de la Pelota Plato SmartPet (9/12/2026): preventa, $29.999 / pack x2 $49.999, fotos "FALTA" hasta tener la muestra. Detalle: `products/pelota-plato-perro/README.md`. |
| `tools/preview/` | Vista previa local (ver la tienda antes de subirla, con pruebas del carrito). |
| `CHECKLIST-PRE-LANZAMIENTO.md` | Todo lo que revisamos antes de publicar (legal Argentina, precios honestos, carrito, peso). |
| `PRECIO-PREMIUM.md` | Cómo hacer que un precio alto no parezca caro, sin trucos engañosos. |
| `COSTO-PUESTO-IMPORTACION.md` | Cómo calcular el costo puesto en Argentina (m³, kg, impuestos, margen). |

## El tema por dentro
- **Secciones propias** (`sections/`):
  - Producto: `producto-oferta` (precio, packs, add-ons), `producto-historia`, `producto-problema-solucion` ("la idea vs el
    resultado"), `producto-partes`, `producto-pasos` (cómo se usa en 3 pasos), `producto-comparacion`, `producto-regalo`,
    `producto-garantia`, `producto-faq`, `producto-resenas` (solo con una app de reseñas reales), `producto-reels` (2-3 videos
    tuyos), `producto-sticky-atc` (barra fija de compra en el celular).
  - Inicio y otras: `tienda-home-hero` (portada / llamado final con botón que agrega al carrito), `tienda-beneficios`,
    `tienda-contacto` (WhatsApp primero; mientras diga `[NUMERO_WHATSAPP]` el botón no anda, a propósito).
- **Plantillas:** `templates/product.producto-estrella.json` (página del producto), `index.json` (inicio), `page.contact.json`.
- **Preventa (8/12/2026):** `snippets/cop-preventa-avisos.liquid` + `assets/cop-preventa.js`: 2 casillas OBLIGATORIAS ("estoy
  comprando en preventa" y "plazo estimado [PLAZO]") antes de agregar al carrito o pagar, desde cualquier botón (producto, barra
  fija, portada, carrito). La aceptación queda en el pedido (atributos del carrito). En preventa se esconden los botones de pago
  rápido. Se prende/apaga y se editan los textos en Configuración del tema > **"Tu Marca: preventa"**.
- **Contacto:** mail primero (`tienda-contacto`); WhatsApp opcional, solo si cargás el número.
- **Snippets/assets:** `cop-cart-extras.liquid` + `assets/cop-cart.js` + `assets/cop.css` (carrito), `cop-asset-img.liquid`
  (foto por defecto desde `assets/` si el editor está vacío), `cop-product-block.liquid`.
- **Cambios a Dawn:** `main-product` (bloque de 3 beneficios, línea "Ahorrás $X" sale del precio de comparación real),
  `buy-buttons` (texto del botón + nota chica debajo), cajón del carrito y página del carrito (temporizador, add-ons,
  resumen fijo), `header` (logo de `assets/logo.png` si no cargaste uno), `theme.liquid` (favicon, CSS/JS propios),
  grupo de ajustes **"Tu Marca: carrito"** en Configuración del tema.

## Lo que hace el carrito (y por qué es honesto)
- **Add-ons por handle**, siempre **SIN tildar**: `envio-prioritario`, `envio-protegido` (casillas) y un accesorio (`antifaz-gris`,
  tarjeta "Completá tu …"). Si el producto con ese handle no existe, no aparece nada. Quedan fijos en cantidad 1.
  Lo que prometen tiene que ser verdad (prioritario = se despacha antes; protegido = si llega roto/se pierde, reenviás sin vueltas).
- **Temporizador de 5 minutos real:** cuando vence, vacía el carrito de verdad. Se apaga en Configuración del tema. (Para un look
  premium conviene apagarlo; decidilo vos.)
- **Resumen fijo:** "Ahorrás $X" (sale del precio de comparación **real** + descuentos reales), "Envío GRATIS" (apagalo si no es $0),
  total, botón "Finalizar compra 🔒", medios de pago activos y línea de garantía.
- Nada de reseñas, contadores, "X personas mirando" ni stock inventados.

## Cómo adaptarlo a tu producto
1. **Fotos:** reemplazá `tema-ejemplo/assets/cop-*.jpg` por las tuyas **con el mismo nombre** (JPG 1080×1350, <200 KB cada una;
   portada `cop-hero-principal.jpg` 1200×1500). `cop-reel-1..3.mp4/.jpg` = 2-3 videos cortos tuyos y su póster (o borrá esa
   sección). `logo.png` y `favicon.png` = los tuyos. **Las fotos tienen que mostrar el producto real que vendés** (forma, color, tamaño).
2. **Textos:** buscá "Tu Marca" y cambialo por tu marca; revisá los textos de cada sección (están como `default` en el `{% schema %}`
   de cada `.liquid` y en `templates/product.producto-estrella.json`). Están escritos para un almohadón de viaje: cambialos todos.
3. **Pedile a Claude** que lo adapte: "Adaptá `shopify/tema-ejemplo` a <producto>: textos, secciones que sirven y cuáles sacar".
4. **Probalo local** con `tools/preview` (ver su README) y mirá las capturas de celular.
5. **Armá el zip** (sin este README ni la licencia):
   ```bash
   cd shopify/tema-ejemplo && zip -qr -X ../tema.zip assets config layout locales sections snippets templates
   ```
   Tiene que quedar <~10 MB. Fotos livianas: la página de producto pesaba 6,4 MB por un WebP animado de 5,7 MB (usá MP4 o un JPG).

## Subirlo a Shopify (en la tienda nueva, ~1 h)
1. **Tienda online > Temas > Agregar tema > Subir archivo .zip** → `tema.zip`. No lo publiques todavía.
2. **Producto principal:** título, descripción, precio, **precio de comparación solo si es real**, inventario (si es preventa,
   destildá "seguimiento"), **Plantilla del tema: `producto-estrella`**, y en "Vista previa del motor de búsqueda" el **handle**
   (el inicio lo busca por handle: `producto-estrella` o cambiá el handle en el config de la portada).
3. **Add-ons:** productos ocultos con handle exacto (`envio-prioritario`, `envio-protegido`, tu accesorio), sin precio de
   comparación, estado "No listado" (o Activo sin colección; nunca Borrador). Los de servicio: destildá "Es un producto físico".
4. **Vista previa** del tema → si está bien, **Publicar**.
5. **Envío gratis de verdad:** Configuración > Envíos > zona Argentina > tarifa "Envío gratis" $0 y borrar las pagas. Si no, sacá la barra "ENVÍO GRATIS".
6. **Descuentos que la página promete** (ej. "Llevá 2: 15 % off"): crealos como descuento automático. Si no, la página miente.
7. **Contacto, menús, botón de arrepentimiento, políticas:** ver `CHECKLIST-PRE-LANZAMIENTO.md`.
8. Buscá que no quede ningún `[` ni `]` (placeholders: `[PLAZO]`, `[MAIL DE SOPORTE]`, `[FECHA FIN LANZAMIENTO]`).
9. Compra de prueba en el celular hasta el checkout (sin pagar).

## Más adelante: conectar el tema con GitHub
Repo aparte con el contenido de `tema-ejemplo/` en la raíz → Shopify: Temas > Agregar tema > Conectar desde GitHub.
Lo que cambies en el editor también se guarda en GitHub: no edites el mismo archivo en los dos lados a la vez.

Licencia de Dawn: `tema-ejemplo/LICENSE-dawn.md` (MIT, Shopify).
