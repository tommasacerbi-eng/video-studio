# Golden en la playa (idea I1) — 10/12/2026
- Pedido: "Haceme el video de la playa y el perro". Quiz: golden (el de la v04), atardecer, misma acción del golden
  (pisa → plato → bola), gancho "POV: lo llevaste a la playa con su pelota nueva 🏖️🐶" + CTA SALTA.
- Enfoque: `video_edit` Flash del golden aprobado (job 1635fb74-b18c-44b7-ad3a-ff5d72041423) cambiando solo el lugar.
- Frame 1 del golden: media 33babe9b-1824-40dc-a97a-283a8acd28bb.
- **Frame de referencia playa:** job 0065470c-7c42-4de0-9a3f-c21dec0cc750 (2 cr). Hoja: `playa-comparacion.jpg` (media 9faab68c).
  QA Claude: mismo golden y pelota con LEDs, mar y arena OK, poste y deck pasan a pasarela de madera. Fallas: la cámara se acercó un
  poco (perro más grande y a la derecha); la gente de fondo es un grupo de 5 bastante nítido y cortado en el borde derecho.
  **Esperando OK del usuario** antes del clip (24 cr cotizados, quote ZbZzh0fZHYievzu6My9kVg sin el frame; se recotiza con él).
- **OK del usuario al frame + clip ("si, mandalo", 10/12).** Clip mandado: Seedance 2.5 Flash video_edit 480p sin audio, 24 cr →
  job **6f7fbb4b-52c0-4d03-a65f-c66d5f963068** (medias: video 1635fb74 + frame 0065470c + bola 0ed26e6d + plato 5a918ebc).
  Falta: QA, Topaz (~8 cr, tras su OK), textos, entrega.

## Resultado del clip (10/12, 01:10)
- Job `6f7fbb4b`, 9,0 s, 480×854, 24 fps. En el repo: `playa_golden_480p.mp4` (media `dcac8af0-…`) y hoja `playa_hoja.jpg`.
- Lo que está bien:
  - playa al atardecer con el mar;
  - el mismo golden en todo el clip;
  - la pelota hace bola → plato → bola, con los LED.
- Fallas:
  - a los 4,1 s la pelota queda en el aire al lado del perro (parece que flota);
  - a los 5,0 s el perro se ve borroso, como una mancha;
  - 5,8-7,5 s: humo de colores (violeta) cerca de la boca del perro;
  - la gente del fondo está quieta y nítida.
- Estado: esperando qué decide el usuario.
