# Edición, música y mezcla (cómo lo hacemos)

1. Hojas de cuadros a 2 fps (todo) y 8–10 fps (en la acción) con `tools/strip.sh`; medir el audio de cada clip.
2. Canción: argentina o en español, de moda en el nicho (la del competidor solo si es instrumental). Encontrar golpes
   (picos de volumen), largo del beat y cambios de sección (librosa en el sandbox).
3. **Momento clave:** inicio de la canción = momento de la canción − dónde cae el momento visual en el edit.
4. Hook de 3–5,6 s, producto visible antes de ~4 s, el hook termina en un beat. Corte de revelación ~5 cuadros después de
   que aparece el producto.
5. Mezcla base: música 0,8 con sidechain bajo la voz (`sidechaincompress threshold=0.04 ratio=6 attack=5 release=250`),
   `amix normalize=0` → `alimiter 0.9` → `loudnorm I=-14:TP=-1.5:LRA=11` → fade 0,35 s. En hooks con voz la canción queda
   ~9–10 dB debajo de la voz. **Pero decidí el balance a propósito en cada video** (Claude no escucha: avisá qué hiciste).
6. Render por segmento: `trim, setpts=PTS-STARTPTS, fps=30, scale=1080:1920:flags=lanczos, setsar=1`; concat; H.264 CRF 18,
   yuv420p, AAC 192k, `+faststart`. Herramienta: `tools/edit.py timeline.json`.
7. Chequeo final: ffprobe 1080×1920 30 fps, duración ±0,1 s; hoja de cuadros; el golpe cae donde se planeó; texto en la
   misma posición en todos los bloques; emojis iOS nítidos.
8. Loop al final (sirve en productos de fans): loopear solo la toma final (la canción sigue), 1.er loop
   'Comentá "<PALABRA>"…', 2.º loop "Enlace del producto en nuestro perfil 👆🔗".
