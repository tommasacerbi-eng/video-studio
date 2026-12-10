# Pelota-plato v04: le tiran el plato al ovejero (10/12/2026)

## Pedido
"haceme otro video que sea con alguien que le está tirando la pelota a un Doberman o un ovejero alemán".
Quiz:
- ovejero alemán;
- parque;
- solo la mano (POV);
- vuela como plato.

Sin video del competidor: se hizo desde frames.

## Frames (Nano Banana 2.1, high, 2k, 9:16, 2 cr cada uno)
Hoja numerada: `frames-ovejero.jpg` (media `d17bc76c-726b-4e49-bd91-762dbf3a4bf3`).

1. Inicio, job `c4f266e3-d1c0-4e78-b855-8c03a28a04ec`.
   - Lo que está bien: la mano tiene 5 dedos y el brazo se sigue hasta la manga, el plato es igual al producto con el LED prendido, y el ovejero está bien.
   - Fallas: la manga gris de abajo a la izquierda ocupa mucho lugar, y la gente del fondo se ve bastante nítida.
2. Ayuda, job `68fc7a00-10fa-46cc-8a8b-fb034c214135`.
   - Mismo parque, cámara y perro, con el plato en la boca.
   - Falla: las patas de atrás tocan el pasto; no es un salto.

## Clip
- Seedance 2.5 Flash `omni_reference`, 480p, 8 s, sin audio, 16 cr.
- Job `b32f534d-e7fe-4741-b59e-54185678ed42`.
- Refs: 1 = inicio, 2 = ayuda, 3 = plato `5a918ebc…`, 4 = bola `0ed26e6d…`.
- Lo mandé con el plan aprobado por el usuario (ExitPlanMode, 10/12).
- Ojo: con el quote solo daba error 422 "t2v does not accept reference media"; hay que pasar `mode: "omni_reference"` explícito.

## Pendiente
Cuando pregunte "¿salieron?":
- QA del clip;
- si lo aprueba, Topaz (~8 cr);
- textos: propuesta "POV: tu ovejero cuando sacás el plato 🥏🐶" + CTA SALTA.

## Resultado del clip (10/12, 01:11)
- 8,0 s, 480p. En el repo: `ovejero_480p.mp4` (media `df5da15c-…`) y hoja `ovejero_hoja.jpg`.
- Lo que está bien:
  - la mano tira el plato y el brazo sale del cuadro;
  - el plato planea;
  - el ovejero salta y lo atrapa en el aire (4,0-4,7 s);
  - vuelve trotando con el plato en la boca hasta la cámara;
  - es el mismo perro en todo el clip.
- Fallas:
  - 2,0-4,0 s: el plato sube muy alto y queda casi quieto arriba unos 2 s (planea demasiado lento);
  - a los 4,0 s, en el salto, el perro se ve algo borroso.
- Estado: esperando qué decide el usuario.
