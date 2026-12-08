# Edit, render and deliver (competitor-reel-swap step 12–13)

Claude does the full edit — text, song and cuts. From our runs (`knowledge/`).

## Timeline
`~/vs/<project>/timeline.json` (format in `tools/edit.py`):
one entry per shot — `clip`, `in` (in-point from QA), `dur` = the **reference shot's** duration, optional `speed`
(0.85–1.5). Cuts land on the reference's cut times. Grouped clips: several entries on one clip with `in`s from
`tools/find_cuts.py`. Straight cuts only unless the reference uses transitions/zooms/speed ramps; no Ken Burns,
reframing, grading or filters unless asked; don't change the reference's shot order or durations.

## Music and the key moment
- Song: what the user chose; otherwise 3–4 options (inside the plan). an Argentine / Spanish-language song trending in
  the niche; the competitor's song only if it is instrumental; never another country's language. Check his reel link for its song before assuming. Song ID: shazamio in the sandbox.
- Analyse the song (mono wav, 22,050 Hz, 512-sample hop): hits = peaks of positive volume change above mean + 1.5–2σ;
  beat length = strongest autocorrelation 0.25–1.0 s; dips and section changes.
- **Key moment:** song start = song hit time − where the visual key moment falls in the edit. No clear hit → put a
  section change on the hook → structure cut.
- Hook ~3–5.6 s, product visible by ~4 s, hook ends on a beat. Structure durations = whole beats (action 0.7–0.8 s,
  product 1.4–1.5 s). If the song runs out, shorten the last shot; never end in silence.
- the crest projector: loop the final crest shot (only the clip loops, the song keeps playing), texts per `reel-text-and-emojis`.

## Mix (decide song vs clip/character volume on purpose, every video)
Starting points: hook key sounds 1.0, handovers 0.9, walking/POV 0.7–0.8, endings 0.5, static 0.3; music 0.8, ducked by
clip sound (`sidechaincompress=threshold=0.04:ratio=6:attack=5:release=250`); `amix normalize=0` → `alimiter=limit=0.9`
→ `loudnorm=I=-14:TP=-1.5:LRA=11` → 0.35 s fade out. Dialogue reels: voices on top, song low or removed, ambience
(see `argentine-voices`). Never normalise each track separately. Claude cannot hear: say so and ask him to check.

## Render (Higgsfield sandbox, background run)
Per segment: `trim=A:B, setpts=PTS-STARTPTS, fps=30, scale=1080:1920:flags=lanczos, setsar=1, trim=duration=B-A,
setpts=PTS-STARTPTS` (+ `atrim, asetpts, aresample=48000`), then concat; reset timestamps or the reel drifts (0.87 s
long once). H.264 CRF 17–18, yuv420p, AAC 192k, +faststart. `tools/edit.py timeline.json` does this; wait for its
`.exit` file. Text and emoji PNGs are overlaid after (`overlay=0:0:enable='between(t,A,B)'`).

## Checks before sending
ffprobe 1080x1920, 30 fps, duration ±0.1 s of plan; frame sheet: right shots/order, text correct and in style, emojis
iOS and big; volume over time: the planned hit lands where planned; no blurred/smudged area; final QA from `qa.md`.

## Deliver
media_upload → PUT (`-H "Content-Type: video/mp4" -H "If-None-Match: *"`) → media_confirm (permanent links; never commit
signed URLs). Copy to /mnt/user-data/outputs when it should reach his computer. Tell him in a few short Spanish lines:
links, length, song and start point, where the hit lands, credits spent, flaws in one line each.
