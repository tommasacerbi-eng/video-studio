# Skills del pack

Cada carpeta es una skill (21 en total) de Claude Code (Claude la usa sola cuando el pedido coincide con su `description`).
Si una skill dice algo distinto de `CLAUDE.md`, **manda `CLAUDE.md`**. Los ejemplos (almohadón de viaje, taza, proyector
de escudos, lámpara de mozo) son de nuestros productos: cambialos por los tuyos.

| Skill | Para qué |
|---|---|
| `market-niche-research` | Investigar el nicho ANTES de cualquier frame (obligatorio en cada producto nuevo) |
| `product-and-testing` | Puntaje viral, qué hooks hacer, ritmo de prueba, cuándo cortar un producto |
| `reel-extractor` | Bajar el reel del competidor y sacar cada toma (sandbox de Higgsfield) |
| `competitor-reel-swap` | El pipeline principal: copiar un reel ganador cambiando producto/persona/fondo |
| `reel-cohesion` | Que los clips cuenten una historia coherente (lugares, persona, luz) |
| `nano-banana-2-1-prompting` | Cómo escribir cada prompt de imagen |
| `copia-literal-producto` | Copiar un cuadro del competidor literal con nuestro diseño (2 pasadas) |
| `frame-de-ayuda` | Frame de inicio + frame de ayuda coherentes |
| `frame-loop` | Loop automático generar → criticar → corregir (usa los agentes `frame-critic` y `prompt-fixer`) |
| `recrear-hook-competidor` | Receta completa para un hook corto del competidor |
| `seedance-321-reveal` | Hook "Tres, dos, uno, a ver cómo quedó" |
| `cleaner` | Sacar textos/emojis de capturas y videos de referencia (nunca blur) |
| `argentine-voices` | Voces argentinas y ponerlas justo en la boca |
| `reel-text-and-emojis` | Texto en pantalla: blanco con borde negro, emojis iOS, jerga argentina |
| `publish-reel` | Publicar en IG, TikTok y FB con Chrome (solo cuando lo pedís) |
| `seedance-drop-reveal` | Hook "sorprendido en la tienda": se le cae lo que tiene, señala, la cámara panea a la góndola |
| `seedance-replicator` | Prompt de Seedance plano por plano para una idea propia (sin reel del competidor) |
| `seedance-background` | Cambiar solo el fondo de un video PROPIO |
| `product-video-recast` | Mejorar o mudar de lugar un video de producto sin cambiar la actuación |
| `showcase-broll` | Tomas del producto solo (B-roll) para rellenar entre hooks |
| `visual-hook-remake` | Rehacer un hook de foto (captura) con nuestro producto/persona |

Herramientas que usan (copiar al sandbox con heredoc): `tools/breakdown.py`, `find_cuts.py`, `qa_sheet.sh`, `strip.sh`, `edit.py`.

Las últimas 6 y varias otras salieron del curso pago que hicimos, adaptadas a nuestras reglas. Las originales del curso, sin
tocar, están en `skills-curso-original/` (**solo consulta**: tienen reglas vencidas, no se cargan como skills).
