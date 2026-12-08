# Reel de la nena — borradores (8/12/2026)

Pedidos del usuario: sin audio; agacharse dentro del tubo lento y natural; ángulo frontal como ALKOVA 8 s ("frontal como el del 08");
tubo más alto (hombros de la mamá); mantener gestos de calor del hook; cuadros numerados.

Referencias ALKOVA (https://www.instagram.com/p/DgnJqAsMnpV/), media IDs: t6.1 f8bc9519-cdbf-475e-a989-7beb79d9dfb3 · t8.1 a8d2f206-a365-4011-84e6-cd3d48bb4e77 ·
t9.6 1b594a84-4ed2-4d1a-be37-e3d382ef5de0 · t10.6 9596daec-7445-4d76-8d87-3d468535a6f0 · t13.6 e0647367-b6c4-4e55-94c3-990b4c1c5cc4

| # | Cuadro | Jobs | Estado / fallas |
|---|---|---|---|
| 1 | Hook (frontal, detrás de la pickup) | e6fc158b (falla: pickup con portón de SUV, imposible) → 3534f03b (camioneta arreglada) → dc00f117 (gestos de calor) | El pase de gestos casi no cambió: cara apenas más roja. Los gestos fuertes se piden en el clip. Cielo grande arriba (lugar para el texto). |
| 2 | Nena descalza en el aro, mamá agachada | ef088290-0751-4f82-8c0d-965f7cf54ea6 | Cámara un poco más baja que el 1. |
| 3 | Tubo arriba, nena tapada | f2f01553-cbd1-4ad0-8238-3ec4fdecae67 | Borde apenas debajo de los hombros de la mamá. |
| 4 | Mamá pasa la malla, manito la agarra | 6f7f33db-dac4-4488-a565-8e30ba10a248 | — |
| 5 | Tubo abajo, nena con malla turquesa | 7ee26abb-b3e8-41c8-be07-a5a61cfa677f | Aro algo grueso. |
| 6 | Nena corre al mar | 00cc6b98-ad52-4cb7-a282-d2f754ad0d0a | La nena queda chica (lejos), a la izquierda. |

Hoja numerada (arriba ALKOVA, abajo NUESTRO 1–6): media 1467494a-05a9-47ed-a759-6cea35bbb856
https://d2ol7oe51mr4n9.cloudfront.net/user_3NAguj2xwM7liiLr4k49WOglUNU/1467494a-05a9-47ed-a759-6cea35bbb856.jpg

## Clips planeados (sin audio, 480p) — NO mandados, esperan el visto final
C1 4 s (12) · C2 5 s (15, la nena se agacha lento mientras sube el tubo) · C3 5 s (15, corte duro) · C4 4 s (12) = 54 cr + Topaz ~12.

## Envíos (OK del usuario: "ok" a la hoja numerada y los 4 clips, 8/12/2026)
- C1 5bfdb730-04c3-4948-8c97-579cb4008ccc (4 s) · C2 917ff4e5-867d-4b9a-8291-39694718690d (5 s) · C3 fb527d25-5df4-4356-99bd-a3bbda8d8b53 (5 s) · C4 4b14d2f6-e683-4681-9792-adf826006a12 (4 s). Sin audio. 54 cr.

## Resultado
- QA clips: C1 nena se abanica/se seca la frente, cámara fija; C2 tubo sube y la nena se agacha despacio; C3 malla por arriba → corte → ya cambiada; C4 corre al mar. Sin fallas grandes.
- Topaz 1080p: ee485d9b-d8c0-43fd-889d-69f02c6f2c4b · 3879b398-bf0c-4a74-8a49-751dc899d191 · e29bec11-6ef8-4b98-aa9f-e6f7f9c52e52 · fd515462-a5e3-4c5b-86e0-9a6e7685109c.
- **Final:** media d00db87f-b194-46a1-b3fd-4ef9c5ecb011 — 1080×1920, 18 s, 9,3 MB, pista de audio muda (la canción se pone en la app). Mismos textos que el nene.
- Falla menor: en el plano cercano de C3 (9–11,5 s) el texto "¡Listo en segundos!" toca el pelo de la mamá.
- Costo del reel: cuadros ~18 cr + clips 54 + Topaz ~12 ≈ 84 cr.

## v02 (corrección del usuario: "en el segundo 14 hay un corte en el cual se mueve la caminoneta hacia la derecha, quitalo y que la cmaioneta este igual en todo momento")
- Arreglo sin créditos: C4 estabilizado cuadro por cuadro (OpenCV ORB + affine parcial, zona de arriba = camioneta/médanos) contra el último cuadro de C3; recorte igual en los 4 clips (crop 1020×1813 en x=1,y=48 → zoom ~6 %) para que no queden bordes negros.
- **Final v02:** media c81820c5-7c60-451b-9890-105351c40e25 — 1080×1920, 18 s, 9,3 MB. Reemplaza a v01 (d00db87f).
- **v02 → usuario (8/12):** "para el cambio al frame 29 … la parte izquierda de la camioneta se achica … se nota que es IA". Medido: C4 ~20 px más abajo y 0,5 % más chico que C3; además C3 deriva ~16 px en su último segundo (la referencia de v02 era el último cuadro, que ya estaba corrido).
- **Final v03:** media 7f584402-1008-4c12-974f-764a754fc2c8 — sin créditos: cola de C3 (cuadros 96-120) y todo C4 fijados al cuadro 96 de C3 (ORB + affine, `stab2.py`/`stab3.py` en el sandbox), mismo recorte. Corte medido: escala 0,996-1,000 y ≤2 px (antes 1,024→0,994 y ~30 px). También se sacó un cuadro donde se pisaban dos textos a los 14 s.
- **v03 → usuario:** "Sigue pasando lo mismo. La camioneta se sigue achicando. La camioneta tiene que mantener el mismo grosor todo el video." Causa real: el fondo estaba alineado, pero Seedance dibujó en C4 el costado IZQUIERDO de la camioneta ~90 px más angosto (luz trasera 62→150, rueda 125→180; el lado derecho, la nena y la mamá no cambian). Alinear el fondo no lo arregla.
- **Final v04:** media f9866a44-0049-4ccd-848b-e221d7ec8dad, sin créditos: deformación horizontal fija (`warp4.py`, remap) solo en C4, columnas x 0-372 y filas 652-1180 (en las 650 de arriba no, para no doblar el auto estacionado), desplazamiento 88→0 px. Verificado: luz trasera y rueda en el mismo lugar a los dos lados del corte; la nena cruzando la zona al correr se ve bien.
- **v04 → usuario:** "Ahora deformaste la camioneta directamente … una luz quede más gruesa y la otra más finita. Necesito que la camioneta se mantenga igual en todo el video." Lección: estirar una parte del objeto rompe su simetría; no corregir así.
- **Final v05:** media 2d443d82-98d3-4bf8-8989-8706821d4e6b, sin créditos: se sacó el clip 4 (la nena corriendo al mar, con la camioneta redibujada) y el reel termina en la revelación con la malla. 14,1 s, 7,4 MB. Textos: 4 "¡Listo en segundos!" 9-11,6 s y CTA desde 11,6 s. Si quiere el final corriendo: regenerar solo C4 con el último cuadro de C3 como Image 1 (~12 cr + Topaz ~3 cr), solo con su OK.
- **No se rehace la actuación** (nena y mamá miran a cámara): el usuario dijo "si esto genera un gasto de tokens, no lo utilizamos". Regla para los próximos reels en CLAUDE.md.
