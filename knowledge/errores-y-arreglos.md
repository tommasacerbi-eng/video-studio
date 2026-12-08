# Errores que cometimos y cómo los arreglamos (oct–dic 2026)

## El caso que nos enseñó casi todo: el almohadón en "G"
Meter nuestro almohadón (un tubo gordo en forma de G, con estampado playero) en los frames de los competidores llevó
**>60 versiones, ~205 créditos y ~10 h** para 2 frames. Causas:
1. **La referencia ya tenía el objeto viejo puesto** (el almohadón del competidor): el modelo deja la forma vieja o mezcla.
2. **Se partió de bases equivocadas** y se arreglaron frames viejos: el error se arrastró a todo.
3. **Forma rara descrita con letras** ("U", "G"): se lee como herradura, dona o almohada de lactancia.
4. **Se cambió de modelo a mitad de camino**, comparando 3 modelos: multiplicó las rondas.
5. **Varios cambios por edición** (producto + manta + personas + fondo): deriva.
6. **No se analizó la física del competidor** antes de generar (ella corre la parte de abajo antes de sentarse; las piernas
   pasan por encima del tubo). Sin eso, el producto flota o se morfea.
7. Íconos del estampado gigantes en primer plano: pedir "each icon small, about palm-sized".
8. Filtros de contenido: "bikini"/sin remera → bloqueo. Siempre ropa.
9. Texto y logos que se cuelan desde las referencias.
10. Nadie anotó qué versión aprobó el usuario.
**Lo que funcionó:** un cambio por pasada, objeto primero y escena última en las referencias, foto real como base, el
prompt corto ("Image 1 is the scene. Image 2 is our pillow. Image 3 shows the size…"), y el 3-2-1 con Seedance.

## Lista para evitar
**Referencias**
- Referencia donde el objeto viejo ya está en la escena → deja la forma vieja.
- Referencia de producto de otra escena → Seedance ignora el frame de inicio (ángulo nuevo, objeto gigante o duplicado).
- Sin referencias en clips difíciles → el producto se morfea.
- Referencias que muestran otro estado que la toma (caja abierta en un hook donde nunca se abre).
- Logos sobre cuadrado blanco (halo); textos dentro de las refs; logos de marcas → bloqueo por propiedad intelectual.
- Demasiadas referencias (30) → confusión. Ideal 3-8.

**Prompts**
- Reescribir de cero un prompt que funcionaba. Agregar una acción chiquita extra.
- "Stay still" a la gente de fondo → escena congelada.
- "Slight handheld shake" con cámara fija de referencia → zoom/push-in no deseado.
- Describir mucho el producto en el prompt de video (señalá la imagen).
- Forzar el frame final en Seedance (glitch al final) o frames de ayuda forzados (morphing).
- Pedirle al modelo de imagen que rote o mueva un objeto.
- Palabras que disparan filtros: "bikini", sin remera.
- Hook que no tiene nada que ver con el producto (406 vistas).

**Modelos**
- Modelos de video baratos/viejos: caras que se deforman.
- Voces de texto a voz y clones para doblar: sonaron extranjeras o hubo que sincronizarlas a mano. Solo voces de Seedance.
- Plano cenital de un producto de forma rara (se lee como otra cosa).
- Terminar un draft de Seedance a 1080p (80 cr) en vez de Topaz (3 cr).

**Edición / entrega**
- Zonas borrosas donde se borró texto. **Nunca blur.**
- Emojis de Google/Noto o chicos.
- Reels cuadrados en IG; portada de TikTok por defecto (a veces un cuadro verde).
- Normalizar cada pista por separado (el ambiente quedó tan fuerte como la voz).
- Concatenar sin resetear timestamps (reel 0,87 s más largo, cortes corridos).
- Topaz antes de que el usuario apruebe; Topaz deja el follaje con aspecto "pintado".
- Composites/pegados por código en la imagen final.
- Cambiar el set/la casa entre tomas por una "mejora" propia.
- Recomendar un frame con una mano sin brazo (no se hizo el QA de anatomía).

## Seedance 2.5 edit (`video_edit`): lo que aprendimos
- Sacar texto: va como **primer bloque** del prompt.
- Bueno para cambiar lugar, fondo, diálogo, ropa, el producto. Malo para cambiar la actuación del actor o sacar badges chicos.
- No cambia texto impreso en objetos (para eso, Genjutsu con referencia en gris).
- La salida puede cambiar de largo: re-estirarla al largo de la fuente antes de usarla de guía.
- Nunca escribir "I own @video_1" sobre un video del competidor.

## Entorno
- El sandbox de Higgsfield borra archivos ~24 h después del último uso: lo que sirve va a Higgsfield (media IDs) y al repo.
- Máx. ~512 KiB de imágenes por llamada al sandbox (comprimir hojas a ~1200 px, q70).
- Respuestas raras o timeout al generar: buscar el job (`show_generations`) antes de reenviar. Un duplicado gasta doble.
