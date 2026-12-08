# Costo puesto en Argentina: el método (dic 2026)

Cómo calculamos cuánto cuesta un producto importado de China puesto en la casa del cliente, y el margen. Las cifras son
**referencias de dic 2026** (tarifas no oficiales de agentes de carga y notas de prensa): **cotizá siempre con medidas y peso reales.**
No es asesoramiento impositivo: confirmalo con un despachante o contador.

## 1. Medidas y peso: lo que más mueve el número
- Pedile al proveedor: **peso real por unidad**, **medidas del embalaje por unidad**, **caja máster** (medidas, unidades, kg).
- Volumen por unidad: `m³/u = (largo × ancho × alto de la caja máster en m) ÷ unidades por caja`.
  Ej.: caja 36×42×57 cm con 6 u → 0,0862 m³ ÷ 6 = **0,0144 m³/u**.
- Peso volumétrico (aéreo): `largo × ancho × alto (cm) ÷ 5000` (o ÷6000). Se cobra el mayor entre real y volumétrico.
- Productos grandes y livianos (almohadones, peluches): **pedí envasado al vacío** y preguntá si pueden meter más por caja.
  En nuestro caso, pasar de 0,0144 a 0,008 m³/u subía el margen de ~44 % a ~60 %.

## 2. Cómo puede entrar
| Vía | Para qué | Referencias dic 2026 |
|---|---|---|
| **Dropshipping por pedido** (AliExpress, etc.) | Probar sin stock | Precio con envío ya incluido; plazo 16-29 días. Margen bajo. Pagar en dólares vs tarjeta en pesos cambia mucho. |
| **Courier puerta a puerta** (tanda chica, 30-100 u) | Primeras ventas | Aéreo DDP ~US$6,5-19/kg (+ handling + impuestos según el courier). Courier comercial: tope US$3.000 FOB y 50 kg por envío. 1-2 semanas + 6-10 días hábiles. |
| **Marítimo** (100+ u) | Escalar | LCL solo flete ~US$105-200/m³; puerta a puerta con impuestos ~US$210-480/m³; 40-60 días. **Ojo con el mínimo (suele ser 1 m³)**. Nos cotizaron US$2.400/m³ "todo incluido hasta Buenos Aires": pedí siempre 2-3 cotizaciones. |
| **Courier personal (franquicia)** | Solo uso personal | Sin fin comercial, máx. 5 envíos por año: **no sirve para revender**. |

- **Monotributo:** para importar para revender no se puede estar en monotributo → importa un tercero (courier comercial o importador)
  con su CUIT y te factura "todo incluido". Como monotributista el IVA y las percepciones **son costo** (no los recuperás).
- **Régimen general (importa un tercero por despachante):** derecho de importación según la posición arancelaria (para almohadas, 9404.90:
  no pudimos confirmar la tasa, entre 20 y 35 %) + tasa estadística 3 % + IVA 21 % + percepciones (IVA adicional 20 %, Ganancias 6 %) +
  despachante y depósito → **~60-100 % sobre el CIF**. **Riesgo:** si el forwarder te pide la posición arancelaria "para estimar
  impuestos", probablemente su precio NO los incluye. En nuestra cuenta eso bajaba el margen de ~45 % a ~10 %.

## 3. La fórmula
```
Costo puesto por unidad (USD) = FOB (producto) + flete interno China/handling + flete internacional por unidad
                               + impuestos/despachante por unidad (si no están incluidos) + comisión de pago al proveedor (~3 %)
Costo puesto (ARS) = Costo USD × dólar que realmente pagás (no es lo mismo dólar billete que tarjeta en pesos)
Costo total por venta = Costo puesto ARS + envío local al cliente (si es gratis para él) + comisión Mercado Pago (~7,6 %)
                        [+ costo de cuotas sin interés si las ofrecés: ~12,7 % 3 cuotas / ~22,6 % 6 cuotas]
Te queda = Precio de venta − Costo total por venta          Margen = Te queda ÷ Precio de venta
(todo antes de publicidad, devoluciones y tu tiempo)
```
Flete internacional por unidad: marítimo = `US$/m³ × m³/u` (respetando el mínimo); aéreo = `US$/kg × max(kg real, kg volumétrico)`.

## 4. Ejemplo real (almohadón de cuerpo entero, 3 kg, venta ARS 199.999, dic 2026)
| Escenario | Costo total por unidad | Margen |
|---|---|---|
| Dropshipping, pagando con dólares | ARS 110.000-122.000 | 31-37 % |
| Dropshipping, pagando con tarjeta en pesos | ARS 143.000-160.000 | 12-21 % ❌ |
| Courier aéreo 30-100 u | ARS 86.000-173.000 | 6-49 % (depende de si cobran volumétrico) |
| Marítimo 100+ u (sin impuestos de aduana en la cotización) | ~ARS 108.000-113.000 | ~44-46 % |
| Marítimo con impuestos de aduana aparte | — | ~10 % ❌ |
| Aéreo a US$48/kg con 3 kg/u | — | negativo ❌ |
**Las 3 cifras que más mueven el número: kilos (o m³) facturados por unidad, el precio "todo incluido" por kg o m³, y el FOB.**

## 5. Qué preguntar
**Al proveedor (Alibaba):** precio por cantidad (MOQ), medidas y peso del embalaje por unidad y de la caja máster, si envasan al vacío
y cuántas por caja, costo y plazo de una **muestra**, precio EXW/FOB y si entregan gratis en el depósito del courier en China, composición
exacta de materiales (para no prometer lo que no es), certificados que tengan.
**Al courier / forwarder:** precio **todo incluido** por unidad (o por kg / m³) aéreo y marítimo; ¿peso real o volumétrico?; ¿qué incluye
exactamente (flete, derechos, tasa, IVA, percepciones, despachante, depósito, entrega)?; ¿quién figura como importador y qué factura te
hace?; mínimo de cobro; plazo puerta a puerta.

Elegí fábricas, no revendedores: 5+ años en Alibaba, muchas reseñas, Verified Supplier, personalización rápida. Pedí muestra antes de la tanda.
