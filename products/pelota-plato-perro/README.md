# Pelota-plato para perros (se transforma en plato volador, con luces LED) — `products/pelota-plato-perro/README.md`

## Estado
- Fecha de arranque: 8/12/2026 (el usuario cambió de producto: "vamos a cambiar de producto, a este"). Reemplaza a la carpa del
  portón (`products/cambiador-playa/`, en pausa).
- Etapa: investigación + proveedores (sin créditos gastados). Reels publicados: 0.
- Reel de referencia (lo pasó el usuario): https://www.instagram.com/reel/DgqYtKtBZ9K/ — @tranquican, 7/12/2026, 12,4 s, 28 likes,
  1 comentario. Caniche rojo jugando en un living luminoso; texto "Le compré el regalo de Navidad perfecto 🎄🎁"; final
  'Comenta "salta" si quieres uno'.

## Producto
- Pelota azul de plástico blando que al pisarla/tirarla se aplasta y queda como plato volador de 6 "pétalos", con luces LED de
  colores. Medidas no confirmadas (buscador: ~16 cm, 210-240 g). Tipo de pila no confirmado (si es de litio puede complicar el courier).
- **Línea de física (borrador, confirmar con la muestra):** "The toy is one soft plastic ball made of six curved petals; when a dog
  steps on it or it hits the floor it flattens into a round flat disc and later pops back into a ball; it rolls and bounces, it never
  floats; LED lights glow inside the petals."

## Proveedores y costo (detalle: `proveedores-2026-12-08.md`)
- Royaumann (mejor en general, LED, US$ 0,83-1,37, MOQ 10); Bothwinner (muestras, MOQ 2 a US$ 3,02); Hefei We-Do (volumen, ~US$ 1).
  Años y Verified NO se vieron en Alibaba.
- **Mensaje listo** (`mensaje-proveedores-2026-12-09.md`): falta que el usuario lo mande a Bothwinner y Royaumann.
- Costo puesto courier aéreo: ~US$ 3-9/u (ARS ~5.000-15.000, dólar ~$1.600 sin verificar). Manda el flete, no el producto.
- Lo que queda por unidad (100 u, con MP y envío al cliente $6-10k): a $24.999 ~$7.500 (medio); a $29.999 ~$12.000 (medio).

## Competidores (aprobados por el usuario 8/12: "ok")
| Cuenta | Por qué | Mejores reels |
|---|---|---|
| https://www.tiktok.com/@pettrove | Vende la pelota con reels | sin vistas confirmadas |
| https://www.tiktok.com/@pawsmore.co | Ídem | sin vistas confirmadas |
| https://www.tiktok.com/@fami.dog | Hispana, CTA "comenta PELOTA" | sin vistas confirmadas |
(IG estaba bloqueado en la sesión: no se vieron cuentas de IG.)

## Investigación del nicho (detalle: `research-2026-12-08.md`)
- **Mercado Libre AR:** ya está (≥5 publicaciones, una "más vendido"), ~$28-45k típico (hasta ~$63k); vendedores locales e
  internacionales. Listado no se pudo abrir: falta ver vendedores y ventas reales.
- **Amazon EE.UU.:** notas bajas 2,2-2,8★ (ej. 836 opiniones a 2,5★); queja principal: se rompe rápido. Riesgo de devoluciones.
- A favor: muy visual, regalo de Navidad/Reyes, precio bajo con margen. En contra: competencia y durabilidad.

## Reglas propias del producto
- Probar la muestra (pisar, morder, tirar 20 veces) antes de prometer nada de durabilidad. No decir "irrompible".

## Plan de créditos hasta fin de mes (9/12/2026: saldo 607 cr)
- Ritmo: 1-2 reels por día. Tope promedio ~22 cr/día. Reserva fija 60 cr (arreglos/imprevistos).
- **Gratis:** re-usar los 3 videos ya limpios con textos/ganchos nuevos (solo edición en el sandbox).
- **Barato (~25 cr):** copiar un reel de competidor borrando textos con Flash (recortar a ≤10 s antes).
- **Caro (~50-70 cr):** reel desde cero (solo 1-2 en el mes, cuando haya un ganador claro).
| Semana | Qué | Cr |
|---|---|---|
| 9-15/12 | 3 limpios con 2-3 ganchos nuevos c/u (gratis) + 4 copias nuevas | ~100 |
| 16-24/12 (pico Navidad) | 6 copias + variantes gratis del que mejor ande | ~150 |
| 25-31/12 (Reyes) | 1 reel desde cero del concepto ganador + 3 copias | ~140 |
| Reserva | | 60 |
| Libre para duplicar el ganador | | ~150 |

## Tienda SmartPet (9/12)
Tema: `shopify/tienda-smartpet/` (copia adaptada de `tema-ejemplo`). Zip para subir: `shopify/tema-smartpet.zip` (no va a git,
se arma con `cd shopify/tienda-smartpet && zip -qr -X ../tema-smartpet.zip assets config layout locales sections snippets templates`).
Vista previa: `shopify/tools/preview/configs/tienda-smartpet.json`; capturas y pruebas: `shopify/capturas-2026-12-09-smartpet/`.

**Decisiones**
- Marca **SmartPet** (la eligió el usuario). Producto: "Pelota Plato SmartPet con luces LED" (handle `producto-estrella`).
- **Preventa**: las 2 casillas obligatorias prendidas (no deja agregar al carrito ni pagar sin tildarlas); plazo = `[PLAZO]`.
- Precio **$29.999** la unidad; **Pack x2 $49.999** (ahorro real $9.999). Sin precio de comparación ni tachados (tienda nueva).
- Sin reseñas (no hay reales), sin reels, sin accesorio en el carrito. Envío prioritario/protegido: opcionales y sin tildar,
  solo aparecen si se crean esos productos (y solo si lo que prometen es verdad en preventa).
- Textos honestos: medida "aprox. 16 cm", sin peso, "no es irrompible", "ideal para perros chicos y medianos; con perros
  grandes, siempre jugá vos con él", pila "el tipo exacto lo confirmamos antes del despacho".
- **Fotos pendientes**: todas las fotos son cuadros grises "FALTA: …" (`assets/cop-foto-*.jpg`, `cop-hero-principal.jpg`).
  Nada de fotos de la competencia. Reemplazar con fotos reales de la muestra con el MISMO nombre de archivo, y cargar la galería
  del producto en Shopify (bola, plato, luces de noche, perro jugando, medida en la mano).

**Pendiente antes de publicar**
- [ ] Cuenta Shopify Basic.
- [ ] Mail de soporte (reemplazar `[MAIL DE SOPORTE]` en Contacto y en las preguntas frecuentes).
- [ ] `[PLAZO]` real (Configuración del tema > SmartPet: preventa, carrito, textos de producto/inicio/regalo/garantía/FAQ).
- [ ] Fotos reales de la muestra (y confirmar medida, pila, que no flota, cuánto aguanta).
- [ ] Mercado Pago activado.
- [ ] Descuento automático del pack x2: Descuentos > Automático > Monto fijo en productos $9.999, cantidad mínima 2, una vez por pedido
      (si no, la página miente).
- [ ] Envío gratis real (tarifa $0) o apagar "ENVÍO GRATIS".
- [ ] Botón de arrepentimiento (página `/pages/arrepentimiento` con formulario) y políticas en español.
- [ ] Datos del vendedor + Data Fiscal.
- [ ] INPI: chequear/registrar la marca SmartPet.

## Marca SmartPet — búsqueda INPI (9/12/2026): riesgo ALTO
Buscador público INPI ("contiene"): SMARTPET exacta 0, pero **SMARTPETS** en trámite (ago-2026) cl. 35/5/31 (actas 4766998,
4767000, 4767176); **SMART PET** cl. 31 concedida (Nacami S.A., acta 4210789, hasta 2033); **SMART PET CANCAT cl. 28** concedida
(acta 3946115, hasta 2032); RUDOLPH SMART PET cl. 35 (acta 4779661); **SMART-DOG cl. 28** (Ditoys, acta 3751540). Control
"SMART" = 2712. Alternativas con 0 resultados: **LADRIPLAY** (0 total), PELUDOX (0 exacta, hay "PELUD…": riesgo medio-bajo).
Sin búsqueda fonética; no reemplaza a un agente de marcas. Decisión del nombre: pendiente del usuario.

## Fotos ilustrativas de la tienda (9/12/2026), 18 cr
- **Regla del usuario (9/12):** "ponele imagenes hechas por vos pero con un cartel que diga imagenes ilustrativas". Mientras no haya fotos
  reales, la tienda puede usar fotos hechas con IA, pero **cada una lleva el cartel "Imagen ilustrativa"**, puesto con código (PIL), abajo a la derecha.
  Cuando llegue la muestra, se reemplazan por fotos reales.
- Refs del producto en Higgsfield: bola `0ed26e6d-0a19-4f12-9120-e495d8d2ace8` · plato `5a918ebc-09c3-4492-8526-7d19047bf492`
  (recortes de cuadros de @tranquican). Nano Banana 2.1, high, 2k, 4:5, count 1.
- Jobs (archivo en `shopify/tienda-smartpet/assets/`):
  1 hero `9ae1d87e-96e6-4aa3-a992-677fedcd95f0` (cop-hero-principal) · 2 bola `67fe15d7-fb74-4bd8-90ab-cac955988c02` ·
  3 plato `678acccc-ff49-4277-ae88-e59df69c9be6` · 4 luces de noche `a9a950ed-d335-48a2-afd0-7e2a16381b85` ·
  5 perro jugando `c8b33c07-e9f2-4706-83b6-5ed85634a6ef` · 6 medida en la mano `ecfd5795-d883-4483-844b-1ab72faea689` ·
  7 pisándola `a393b19b-77bb-477b-bf4e-9474f4419af4` · 8 juguete roto `f784cadb-de38-4386-bdbf-3237a47ac81a` ·
  9 regalo `8e8cf274-f18e-49c4-9d7c-bdc3e2abe80f`.
- Fallas anotadas:
  - #5: la pelota en el aire queda a mitad de camino entre bola y plato.
  - #6: el tamaño (~16 cm) no está confirmado.
  - #2 y #6: el centro amarillo se ve cuando está hecha bola; falta confirmarlo con la muestra.
  - #9: es una caja de cartón con papel de regalo, no una caja envuelta.
  - Ninguna se rehízo.

## Ideas nuevas del usuario (9/12/2026, para usar más adelante, sin generar todavía)
Sus palabras: "usar este tipo de pelota con cualquier tipo de perro en la playa… que se vea gente de fondo, pero no en gran
calidad… un poco de gente caminando, pero hasta ahí… el perro jugando con la pelota ahí en la arena… de fondo esté el mar.
Otra es en un parque… un poquito de gente… Y otras en una plaza… 2 perros jugando alrededor de esta pelota".
| # | Lugar | Qué se ve | Notas para el prompt |
|---|---|---|---|
| I1 | Playa | Un perro (cualquier raza) juega con la pelota en la arena; el mar de fondo | Poca gente caminando atrás, chica y desenfocada; candid, nadie mira a cámara |
| I2 | Parque | Un perro juega con la pelota en el pasto | Poca gente de fondo, desenfocada |
| I3 | Plaza | Un perro juega con la pelota en una plaza argentina | Poca gente de fondo, desenfocada |
| I4 | (cualquiera de los 3) | **Dos perros** jugando alrededor de la pelota | Ojo física: la pelota es una sola; ver quién la pisa/patea |
- Gente de fondo con movimiento natural (nunca quieta). Línea de física de la pelota y CTA "SALTA" como siempre; Topaz a 1080p tras su OK.

## Competencia principal (elegida por el usuario, 9/12/2026)
- IG @walkpal.us — https://www.instagram.com/walkpal.us
- IG @dogbball — https://www.instagram.com/dogbball
- Sus palabras: "toma ideas de estas dos cuentas, que serían mi principal competencia. Pero no gastes muchos créditos hoy."
- 9/12: no se pudieron ver los perfiles (IG pide login; yt-dlp de perfil roto; TikTok @dogbball sin videos, @walkpal.us no se encontró).
  Los links de reels sueltos sí bajan con yt-dlp → pedirle al usuario 3-5 links de sus reels con más vistas o capturas de la grilla.


## Qué anduvo (10/12, capturas del usuario)
- **Ganador:** cachorro + juguete de cartón vs la pelota, adentro con arbolito, gancho problema → producto. v03 (cachorro de ovejero) 1.426 en IG; v05 (dogo) 2.651 en FB.
- Golden de noche, POV, Navidad y caniche: 2-413. Los perros se suben a la página FB de Novex Ar, que no tiene seguidores: las vistas vienen de recomendados (no es un tema de "público de la carpa").
- Próximos: el mismo formato con otros cachorros (golden 11/12, después caniche, salchicha, bulldog francés), 1 por día.
