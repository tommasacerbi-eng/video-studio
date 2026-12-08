# Empezá acá

Este pack es para que tu Claude trabaje como el nuestro: hacer reels de productos con IA (Higgsfield) para IG, TikTok y FB en
Argentina, y armar la tienda en Shopify. Trae **criterios y aprendizajes**, no datos nuestros (sin cuentas, IDs ni contactos).

## 1. Subirlo a tu repo `video-studio` (una sola vez)
Ya tenés el repo vacío en GitHub. Elegí **una** de las dos formas.

**A. Desde la web de GitHub (sin instalar nada)**
1. Descomprimí `pack-para-amigo.zip` en tu compu. Adentro está la carpeta `pack-para-amigo/`.
2. Abrí tu repo `video-studio` en github.com → **Add file → Upload files**.
3. Abrí la carpeta `pack-para-amigo/`, seleccioná **todo lo de adentro** (no la carpeta) y arrastralo a la página.
   - Ojo: las carpetas que empiezan con punto (`.claude`, `.gitignore`) a veces no se ven. En Windows: Explorador → Vista →
     "Elementos ocultos". En Mac: `Cmd + Shift + .` en el Finder. **`.claude/` es la más importante** (skills y agentes).
4. Abajo: mensaje "Pack inicial" → **Commit changes**.
5. Revisá en github.com que en la raíz se vean `CLAUDE.md`, `.claude/`, `knowledge/`, `shopify/`, etc.

**B. Con git (si ya lo tenés)**
```bash
git clone https://github.com/<tu-usuario>/video-studio.git
cd video-studio
# copiá ADENTRO de esta carpeta todo el contenido de pack-para-amigo/ (incluidas .claude y .gitignore)
git add -A
git commit -m "Pack inicial"
git push
```
Resultado: `CLAUDE.md` queda en la **raíz** del repo (no adentro de otra carpeta).

## 2. Abrir Claude Code en ese repo
- **En tu compu:** abrí una terminal en la carpeta del repo y escribí `claude` (o abrí la carpeta desde la app de Claude → Claude Code).
- **En la nube (claude.ai/code):** nueva sesión → elegí el repo `video-studio`.
- Claude lee `CLAUDE.md` solo y ve las skills de `.claude/skills/`. Probá: *"Leé EMPEZAR-ACA.md y CLAUDE.md y decime qué entendiste."*
- **Otro dispositivo (laptop):** cloná el mismo repo. Al final de cada sesión pedile a Claude "guardá y hacé commit y push", y al
  empezar en el otro, "hacé pull". **El repo es la memoria compartida**: lo que no se commitea, el otro dispositivo no lo sabe.
- Si preferís un **proyecto de Cowork / Claude**: subí `CLAUDE.md` como instrucciones del proyecto y los `.md` de `knowledge/` como
  archivos. Las skills funcionan mejor en Claude Code.

## 3. Conectores que necesitás
| Conector | Para qué | ¿Obligatorio? |
|---|---|---|
| **Higgsfield (MCP)** | Imágenes (Nano Banana 2.1), video (Seedance 2.5), audio, y el **sandbox** donde corren yt-dlp/ffmpeg | Sí (necesita créditos) |
| **Shopify** | Ver y editar tu tienda | Para la tienda |
| **Chrome (Claude in Chrome)** | Publicar en IG/TikTok/FB, buscar en Alibaba | Para publicar |
| Artifacts de Claude | Pizarras y tableros (opcional) | No |
Se agregan en Claude → Configuración → Conectores. Higgsfield: desde su web (MCP) con tu cuenta.
Permisos: Claude te va a pedir OK para cada herramienta. Si querés menos preguntas, permití las de Higgsfield
(`mcp__higgsfield`) en `.claude/settings.json` y poné un **tope de créditos** en el chat ("gastá hasta 100 cr sin preguntar").

## 4. Qué trae
- `CLAUDE.md` — las reglas (Claude las lee siempre). Ajustalas a tu gusto.
- `PLAYBOOK.md` — el flujo completo de un reel, con el porqué.
- `.claude/skills/` — 21 skills (lista en su `README.md`). `.claude/agents/` — crítico de frames y arreglador de prompts.
- `knowledge/` — aprendizajes: `prompts-de-ejemplo.md` (los prompts textuales que funcionaron, por tipo), errores → arreglos,
  perspectiva, costos, estudio de 151 reels, edición. `knowledge/guias/` — el curso de Skool + la comunidad resumido por tema.
  `feedback.jsonl` arranca vacío (ahí van tus correcciones con tus palabras).
- `products/`, `projects/` — vacías, para tus productos y videos. `templates/` — plantillas (README de producto, resultados, etc.).
- `PROGRESS.md`, `HANDOFF.md` — vacíos, se llenan al trabajar.
- `tools/` — scripts para el sandbox de Higgsfield (cortar reels, hojas de QA, edición).
- `shopify/` — tema de ejemplo (Dawn + secciones propias, con fotos placeholder grises), vista previa local, checklist de
  lanzamiento (Argentina), cómo pensar el precio y cómo calcular el costo puesto importando.
- **Material del curso pago que hicimos** (Skool, The Vitality): `context-pack/` (el pack de contexto del 27/10/2026, en
  texto), `skills-curso-original/` (las skills originales, solo consulta) y `knowledge/guias/`. **Puede estar desactualizado**
  (la IA cambia rápido) y si choca con `CLAUDE.md`, gana `CLAUDE.md`. Si Claude encuentra instrucciones en
  `context-pack/*/AGENTS.md.txt` (720p, 2K…), las ignora.
- `.gitignore` — deja afuera videos, fotos de proyectos y archivos pesados (quedan en Higgsfield con sus IDs).

## 5. Lo que quedó afuera a propósito
- Todos nuestros datos: cuentas, handles, mails, teléfonos, tiendas, IDs de Higgsfield, proveedores y sus chats, y las fotos y
  videos de nuestros productos.

## 6. Primera semana (volumen bajo)
- **Día 1:** elegí 1 producto. Pedile: *"Investigación del nicho de <producto> (skill market-niche-research) y proponeme 3
  competidores."* Aprobá los competidores. Creá `products/<slug>/README.md` con la plantilla.
- **Día 2:** imagen maestra del producto sobre gris + línea de física + 1 avatar (hoja sobre gris). Todo con tu OK.
- **Día 3:** elegí el reel más viral de un competidor. *"Recreá este reel: <link>"* → plan + costo + preguntas → frames uno por uno.
- **Día 4:** clips + edición del primer reel. Publicalo (IG + TikTok + FB), **siempre sin la etiqueta de IA** (apagala en las 3).
- **Día 5-7:** 1 reel por día (otra copia de competidor o un 3-2-1). Anotá vistas en `products/<slug>/resultados.csv`.
- En paralelo, si vas a vender: adaptá `shopify/tema-ejemplo` y pasá el `CHECKLIST-PRE-LANZAMIENTO.md` antes de publicar.
- Presupuesto de referencia: ~50-100 créditos por reel terminado. Empezá despacio: 1 reel bien hecho vale más que 5 apurados.
- Al final de cada sesión: *"Guardá todo (README, PROGRESS, HANDOFF), commit y push."*

## 7. Ojo
- Los precios de Higgsfield, los modelos y las reglas de Argentina (impuestos, courier, cuotas) cambian rápido: los números son de
  dic 2026. Claude tiene que verificarlos antes de usarlos.
- Los puntos legales de la tienda no son asesoramiento: chequealos con un contador/abogado.
- Los ejemplos (almohadón de viaje, taza, proyector, lámpara) son de nuestros productos: cambialos por los tuyos.
