# PROGRESS — run log + reglas nuevas

## Run log (una entrada por video/sesión)
### <fecha> — <producto>: <qué video>
- Competidor: <link> · tomas: · costo total: · resultado: · aprobado por el usuario: "<sus palabras>"

## Reglas nuevas (escritas como reglas generales; cuando se confirman, pasan a CLAUDE.md o a la skill)
-

### 8/12/2026 — cambiador-playa, reel del nene v01
Copia del reel de 68,5 M de @theportablechangingroom en la costa argentina. 4 clips Seedance 2.5 480p con voces + Topaz + textos.
Final: media a28ea146-bbd4-4137-98c8-838d793d3e50 (~80 cr). Detalle: `projects/cambiador-playa/2026-12-08_v01/borradores-nene.md`.
- Regla nueva: en clips con frame de inicio + frame de ayuda, Seedance respetó bien la acción del tubo (sube/queda parado/baja) con la línea de física en el prompt.
- Regla nueva: el pack apple-color-emoji 1.0.1 no tiene 🥵 ni 🤯; elegir emojis que estén o bajar emoji-datasource-apple.

### 8/12/2026 — cambiador-playa, reel de la nena v01
Ángulo frontal (ALKOVA 8 s), sin audio, tubo más alto, nena se agacha lento. Final: media d00db87f-b194-46a1-b3fd-4ef9c5ecb011 (~84 cr).
- Regla nueva: al pedir "de frente, detrás del vehículo" con una referencia de SUV y un set con pickup, NB 2.1 mezcló los dos (pickup con portón de SUV). Arreglo: una pasada que dice "a pickup has no liftgate", con la pickup del set como referencia.
- Regla nueva: los gestos (calor exagerado) NB 2.1 los suaviza en la foto; pedirlos en el prompt del clip de Seedance, donde sí salen.
- Regla nueva (8/12): en cortes entre clips de una misma cámara fija, comparar último cuadro del clip A con el primero del B antes de entregar; si el fondo salta, estabilizar B contra A (OpenCV, sin créditos) y aplicar el mismo recorte a todos los clips.

### 2026-12-08 — cambiador-playa, reel nena v03 (sin créditos)
- Usuario marcó que la camioneta se achica en el corte 28→29 (C3→C4). Arreglo: fijar la cola de C3 y todo C4 a UN cuadro estable de C3 (no al último cuadro: los clips de Seedance derivan en su último segundo). Final media 7f584402.
- Regla nueva: en cortes de toma fija, medir escala y posición con ORB/affine a ambos lados del corte (meta: escala 1,000 ± 0,005 y ≤3 px). Y en los textos, que los rangos de tiempo no se pisen (un cuadro con dos textos se nota).
- Regla nueva del usuario: actuación natural, nadie mira a cámara ni hace demostración (ver CLAUDE.md).
- v04 (media f9866a44): el "achique" era de la camioneta misma, no de la cámara: Seedance redibujó más angosto un costado en el clip siguiente. **Regla:** en cada corte, comparar los bordes del objeto principal (luces, ruedas) con grilla, no solo el fondo; si un costado cambia, corregir gratis con una deformación horizontal fija solo en esa franja (con transición fuera de los objetos del fondo).
- v05 (media 2d443d82): el estiramiento de v04 deformó la camioneta (una luz más gruesa que la otra). **Regla:** nunca deformar una parte del objeto principal para igualarlo; si un clip redibuja el objeto distinto, sacarlo del corte o regenerarlo (con OK y costo). Se sacó C4 y el reel termina en la revelación.
- Métricas reel nene v01 (IG+FB, <24 h): 1.274 vistas, 838 espectadores, 10 s promedio de 18 s, 15 likes, 2 comentarios, 0 compartidos/enviados, 1 guardado. Retención ok, compartidos flojos. Anotado en `products/cambiador-playa/resultados.csv`.

### 2026-12-08 — cambiador-playa → carpa del portón, reel v01 (copia de Sideline Shed DgoZe0GMzkP)
- Producto cambiado a la carpa que cuelga del portón (proveedor Xinqiu). Imagen maestra + 5 frames (1 rehecho por color de auto y ángulo) + 2 clips agrupados (3 y 2 tomas con cortes duros) + Topaz. ~44 cr. Final media adeb70fd, 6,8 s.
- Regla: en tomas de 2-3 cortes dentro de un clip de 4 s, Seedance alarga la primera toma y achica las últimas; contar con ~1 s menos en la última toma o pedir los tiempos más marcados.
- Regla: decir siempre "the SAME light silver-grey SUV (not beige)" cuando el auto ya está aprobado: NB lo cambió de color en una pasada.

### 2026-12-08 — carpa del portón, reel con NENE (v03)
- Misma receta que la nena: frames de la nena como Image 1 + avatar nene; 5 frames (1 rehecho: hombro desnudo en el borde) + 2 clips + Topaz ≈ 42 cr. Final media 354d66ba, 6,7 s.
- Regla: pedir tiempos más marcados en el prompt NO alcanzó: Seedance igual alargó la 1ª toma (2,1 s en vez de 1,3). Si la última toma importa, conviene que sea un clip aparte.
- Regla: en tomas de manos adentro del cambiador, pedir la manga de la remera puesta: sin eso NB dibujó hombro desnudo (no se muestra a un chico desvistiéndose).

### 2026-12-08 — CambiaFácil, reel estilo publicidad de TV (v04)
- Presentador nuevo reutilizable (job 95d26ae3) mira a cámara solo en el hook (excepción aprobada); su voz de Seedance va en off sobre la familia (reuso de v03, 0 cr). ~61 cr. Final media 7e3a244f, 12,8 s.
- Regla: un solo clip largo del presentador con todo el texto (10 s) y usar su audio en off = más barato y la misma voz en todo el reel.
- Regla: chequear con whisper el voseo y las palabras clave ("bio"): Seedance puede decir "Encuéntralo" aunque el prompt diga "Encontralo".

## 8/12/2026 — Pelota-plato v01 (textos nuevos sobre el reel ganador de @brinko_es)
- Recorte a 10 s + Seedance 2.5 **Flash** video_edit 480p "remove all text" = 25 cr (vs 44 cr con Seedance 2.5 normal y 91 con
  Genjutsu). Salió limpio. **Regla nueva:** para borrar textos de un video, probar primero Flash y recortar antes (se cobra por segundo).
- El paquete apple-color-emoji@1.0.1 no tiene 🛸.

### 9/12/2026: pack para otro Claude, 3 reels de la pelota-plato (golden, dogo, caniche)
- `projects/pelota-plato-perro/pack-3-videos-2026-12-09/`: LEEME-PRIMERO, competidores y un PLAN.md por video, con refs numeradas. El zip no va a git.
- Base de cada video:
  - golden: el ganador @brinko_es (65k likes);
  - dogo: Problema → VS → Solución de @auraw_arm;
  - caniche: @tranquican.
- Vía recomendada: cambiar solo el perro con Seedance video_edit Flash sobre los videos ya limpios. Estimado ~125-150 cr en total, a verificar con `estimate_*`.
- 0 créditos gastados.
- @pettrove ya no vende la pelota (ahora vende arneses). En TikTok, @pawsmore.co y @fami.dog no se pudieron listar con yt-dlp.
- Se habilitó el host de archivos de Higgsfield (d2ol7oe51mr4n9.cloudfront.net) en el entorno, para bajar al repo lo que se hace en el sandbox.
- Quedan pendientes las fotos ilustrativas de la tienda (plan aprobado, ~18 cr). Las refs del producto están en el pack, en `referencias-producto/`.

### 9/12/2026: fotos ilustrativas de la tienda SmartPet (18 cr)
- 9 fotos con Nano Banana 2.1, todas en la primera vuelta, sin rehacer ninguna.
- Cada foto lleva el cartel "Imagen ilustrativa" puesto con PIL.
- Ya están en `shopify/tienda-smartpet/assets/` y en la vista previa (45/45 OK). `tema-smartpet.zip` rehecho. Los IDs están en el README del producto.
- **Regla nueva (usuario):** sin fotos reales, una tienda puede usar fotos IA solo si cada una lleva el cartel "Imagen ilustrativa".
- **Transferencias sandbox → repo:**
  - El repo baja desde d2ol7oe51mr4n9.cloudfront.net (ese host está habilitado en el entorno).
  - Los PUT a upload.higgsfield.ai se hacen desde el sandbox, porque desde acá están bloqueados.

## 9/12/2026 — v04-v06 perros + plan del mes
- Perros golden/dogo/caniche (76 cr) terminados con textos y CTA SALTA. Saldo 513.
- Datos del usuario: carpa "Que no lo vea una mamá de playa…" 61 mil en FB; perros máx. 1.412 (IG, "El problema…").
- Plan del mes en `PLAN-DICIEMBRE-2026.md`. Regla general nueva: cuando un video pega, primero repost tal cual en las otras redes y remix gratis
  (texto/primer cuadro/música) antes de gastar créditos; con poco presupuesto, `video_edit` Flash sobre el ganador (~25 cr/10 s).

## 10/12/2026: perros v07 (playa), v08 (ovejero) y v09 (Navidad)
- Costo total ~54 cr:
  - playa: 2 de frame + 24 de clip + ~8 de Topaz;
  - ovejero: 4 de frames + 16 de clip + ~8 de Topaz;
  - Navidad: 6 de frames + 8 de clip + ~4 de Topaz.
- Reglas nuevas:
  - **Gancho de reacción sin voz:** la persona solo reacciona y la frase va escrita en pantalla. Pedido del usuario; además el clip sin audio es más barato.
  - **Clip de gancho barato + final de perro reusado:** 4 s a 8 cr. Un mismo gancho sirve para varios reels.
  - **Seedance Flash con referencias:** pasar `mode: "omni_reference"` explícito. Generando solo desde el quote daba error 422 "t2v".
  - **Interfaz de cámara inventada:** Nano Banana puede agregar "REC" y esquinas de cámara. Revisarlo siempre y sacarlo en una pasada de limpieza.
  - **Si la persona mira a cámara al final del clip:** cortar antes, en la edición (gratis).


### 10/12: números de los perros
- Regla nueva (general): cuando un formato anda, duplicarlo cambiando una sola cosa (el perro / la persona) antes de probar formatos nuevos.
- Pelota: ganó "cachorro + cartón vs pelota, adentro" (1.426 IG, 2.651 FB); el resto ≤413. Kill rule todavía no aplica (~8 conceptos en 3 días).
- 10/12 noche: dogo FB ~2.700. Prueba de un solo cambio para IG: v05b = mismo dogo con gancho corto y emocional "El problema… 😭💔" (el del cachorro de ovejero, 1.426 en IG). Plan: 1 cachorro nuevo por día con el mismo formato, medir a las 48 h, corte el 23/12.

## 12/12 — Pelota: lectura de números (capturas del usuario)
- Ovejero parque (v08): 966 IG + 831 FB. Es el primero que anda en las dos redes. Los 2 mejores de IG son ovejeros (1.440 y 966). El dogo va 2.819 en FB.
- **Hipótesis (pocos datos):** el ovejero rinde más que el golden y el caniche, y el perro jugando con la pelota rinde más que Navidad, POV regalo o golden de noche.
- Próximo: ovejero adulto adentro con el formato cartón vs pelota (raza ganadora + formato ganador), solo con el OK del usuario.
