# Vista previa local de la tienda (sin tocar Shopify, sin créditos)

Sirve para **ver cómo queda la tienda antes de subirla**: renderiza el tema de `shopify/tema-ejemplo/` (o el tuyo) con
liquidjs y saca capturas de celular y compu con Playwright.

## Cómo se usa
```bash
cd shopify/tools/preview
npm install                                    # una sola vez (instala liquidjs)
npx playwright install chromium                # una sola vez, si no lo tenés
node render.js configs/tema-ejemplo.json       # arma out/tema-ejemplo/*.html (inicio, producto, carritos, contacto)
node shoot-tienda.js tema-ejemplo ../../capturas-AAAA-MM-DD    # capturas + pruebas.txt
```
- La primera vez baja Dawn de GitHub (`.cache/dawn`) y las fuentes de Google Fonts. Necesita internet.
- Para mirarla en el navegador: `npx serve out/tema-ejemplo` y abrir la URL.
- `shoot-tienda.js` simula el carrito (`/cart.js`, `/cart/add.js`, `/cart/clear.js`) y prueba: add-ons **sin tildar**, que
  se agregan solo los tildados, el botón del extra, el temporizador real de 5 min, el pie fijo y el precio. Deja `pruebas.txt`.
  También prueba la preventa (sin las 2 casillas no se agrega nada). Los precios/textos esperados salen de `"expect"` en el
  config (ver `configs/tienda-smartpet.json`); sin `"expect"` usa los del tema de ejemplo.

## El config (`configs/<nombre>.json`)
- `theme_dir`: carpeta del tema (desde la raíz del repo).
- `product`: título, handle, precio en centavos (`19999900` = $199.999), `compare_at_price` (**solo si es un precio anterior
  real**), galería. Imágenes: `"repo:<ruta desde la raíz>"` = una foto real; `"falta:<qué falta>|4/5"` = cuadro gris "FALTA".
- `addons`: productos extra por handle (envío prioritario, envío protegido, un accesorio).
- `pages`: qué páginas armar (`template`, `out`, `cart` con productos por handle, `cart_discount` con `percent` o `amount` en centavos).
- `menus`, `payment_types`, `overrides` (qué imagen va en cada sección).

## Qué tan fiel es
- Muy parecida: es el código real de Dawn y del tema. Diferencias: sin app de reseñas, sin checkout real, fuentes de Google
  Fonts, emojis del sistema (en iPhone se ven los de Apple), los videos no se reproducen.
- Si algo se rompe, mirar los errores que imprime `render.js` ("ERROR en la sección …").
