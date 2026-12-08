---
name: frame-loop
description: Autonomous image loop for REFERENCES and FRAMES only (not videos): generate with Nano Banana 2.1 → frame-critic agent reviews (3-level criteria) → if FALLA, prompt-fixer agent writes the corrected prompt and logs the lesson → regenerate; max 3 attempts per frame, 30 credits per batch; when a frame PASSES, show it to the user for the final OK before the next frame. Use when the user approves a plan of frames/references and says to run it, "que corra solo", "loop de frames", "crítico".
---

# Frame loop (crítico + arreglador), aprobado por el usuario el 3/12/2026

Usuario: "un agente que sea el crítico o revisor de imágenes y resultados… si salió mal hace un informe y se lo manda a otro agente que hace el prompt en base a los errores… y que trabaje solo… principalmente para imágenes; para videos voy a estar más activo porque son más caros".
Decisiones del quiz (3/12): **3 intentos por frame**, **tope 30 créditos por tanda**, crítico **muy estricto** (con los niveles de abajo), el usuario **da el OK final de cada frame aprobado** antes de pasar al siguiente, agentes en el modelo más fuerte que tengas.

## Salidas por ronda (regla 4/12)
Cada generación del loop = **1 imagen** (count 1; antes 2) con el prompt más trabajado posible. Nunca 4-5 por ronda salvo pedido del usuario.

## Solo para imágenes
Referencias, imágenes maestras, frames de inicio y de ayuda. **Nunca** videos/clips (los videos siguen con plan + OK del usuario).

## Antes de arrancar
- Un plan aprobado por el usuario (qué frames, en qué orden, referencias, qué cambia en cada uno). Si no hay plan, armarlo y mostrarlo.
- Leer `products/<slug>/README.md` (maestra + línea de física) y `knowledge/aprendizajes-frames.md`.

## El ciclo, por frame (en orden, uno por uno)
1. **Generar** (lo hace el orquestador = la conversación principal, que controla los créditos): `nano_banana_2_1`, thinking high, 9:16, resolución del plan.
2. **Criticar:** lanzar el agente `frame-critic` (Opus) con: la imagen/job, el prompt, qué tenía que cambiar, las referencias (Image N con archivos/URLs), la maestra y el frame anterior aprobado.
3. **Si PASA:** guardar en `projects/<...>/RESULTADOS.md` (job, refs, prompt, QA del crítico), y **mostrárselo al usuario** con las notas de nivel 3. Esperar su OK antes del frame siguiente (salvo que él diga "seguí sin esperar").
4. **Si FALLA y quedan intentos:** lanzar `prompt-fixer` (Opus) con el informe, el prompt fallado, el historial y el intento. Usar el prompt que devuelve, volver al paso 1.
5. **Si FALLA en el intento 3 o se llega al tope de 30 cr:** parar y mostrarle al usuario todos los intentos con sus informes y qué haría distinto.
6. Al terminar cada arreglo, actualizar la columna "Resultado" de esa fila en `knowledge/aprendizajes-frames.md` (funcionó / no funcionó). Si un arreglo funcionó 2+ veces, pasarlo como regla a `.claude/skills/nano-banana-2-1-prompting/SKILL.md`.

## Criterios del crítico (regla del usuario, 3/12)
"Cosas mínimas en el fondo no cambian nada, pero si algo principal que se tiene que ver bien se ve mal, está mal."
- 🔴 **Nivel 1, falla siempre:** producto distinto de la maestra o con escala falsa · el cambio pedido no pasó · la acción no se entiende · anatomía de lo principal (mano → hombro, 5 dedos, perros con 4 patas, caras sin deformar) · letras o marcas que no van · se nota falso a primera vista.
- 🟡 **Nivel 2, falla si se nota en el celular sin zoom:** cambios no pedidos, perspectiva rara, luz o sombras que no cierran, incoherencia con el frame anterior.
- 🟢 **Nivel 3, se anota y no falla:** detalles chicos del fondo, texturas, mínimas diferencias de color.

## Costos y control
- Imagen 1k ≈ 1,5 cr; 2k ≈ 2 cr. Llevar la cuenta de la tanda y del día (tope de autonomía del usuario: 100 cr).
- Los subagentes NO generan ni gastan créditos: solo miran y escriben. Así el gasto queda en la conversación principal.
- Cada intento queda registrado (job_id, prompt, veredicto) en el RESULTADOS.md del frame.
