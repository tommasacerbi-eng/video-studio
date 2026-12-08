---
name: argentine-voices
description: "Make Argentine-Spanish spoken lines in reels using ONLY Seedance 2.5's own generated voices (the audio Seedance makes inside the clip): how to write the line in the prompt, fit it to the shot's timing, check sync, and mix it with the song. Use whenever a reel needs a spoken line, dialogue, a 3-2-1 count or a reaction in Argentine Spanish."
---

# Argentine voices (Seedance only)

**Rule:** the only voices are the ones **Seedance 2.5 generates inside the clip** (`generate_audio: true`). No external
voices, no text-to-speech, no cloned voices, no dubbing. *Why:* Seedance's Argentine voices sound local and land on the lips
by construction; every other route sounded foreign or needed hand-syncing.

## 1. Script
- Who is on screen and who speaks. One short line per speaker, sized to the shot: ~4–5 syllables per second
  (a 0.7 s moment fits "¡Ya va!", not "¡Dale, ya te la traigo!").
- Casual Rioplatense: voseo, "che", "dale", "re", "boludo" only if the niche talks like that. Interpret the idea; don't translate
  the English line word for word.
- Lines that worked: "Tres, dos, uno, a ver cómo quedó" (one continuous line, reveal on "quedó"); "¡¿Qué es esto?!"; "Mirá lo
  que me compré".

## 2. How to write it in the prompt
- `generate_audio: true` on `seedance_2_5` (`omni_reference` or `video_edit`).
- Name the language and accent and match the person: "<She/He> speaks in Argentine Rioplatense Spanish, <tone: relaxed and
  teasing / surprised>, natural casual <female/male> voice from Buenos Aires".
- Put the exact words in braces, in order, tied to the action: `{"Tres..."} … {"Dos..."} … {"Uno..."} … {"¡a ver cómo quedó!"}`.
  For `video_edit` over a real video: "with her lips matching each word exactly where her mouth moves in the video".
- One audio choice only: the line + soft ambience ("soft night street ambience, no music"). **Always "no music"**: the song goes
  in the edit.
- Several people talking: name who says each line and when ("[1.0–2.0 s] the man says {…}; [2.2–3.0 s] the woman answers {…}").
- Example (approved): see `knowledge/prompts-de-ejemplo.md` → 3-2-1.

## 3. Check
- Transcribe word by word in the Higgsfield sandbox:
  ```
  ffmpeg -i clip.mp4 -ac 1 -ar 16000 a.wav
  python3 -c "from faster_whisper import WhisperModel;m=WhisperModel('small',compute_type='int8');s,i=m.transcribe('a.wav',language='es',word_timestamps=True);[print(round(w.start,2),round(w.end,2),w.word) for x in s for w in x.words]"
  ```
- Words right? Accent Argentine (voseo, no neutral/Spanish-from-Spain)? Pauses: in one run the 3-2-1 came with 0.3–0.45 s gaps
  and the reveal ~0.1 s late → trim in the edit.
- Sync: a 10 fps strip (`tools/strip.sh`) around each line — the mouth opens with the first word and closes by the last.
- **Claude cannot hear:** say so, list what the transcript shows, and ask the user to listen to the accent and naturalness.
- If the voice comes out wrong (foreign accent, wrong words): show it with that flaw; a new generation only with his OK
  (same prompt + one fix line, e.g. stronger accent wording or a shorter line).

## 4. Mix with the song
- Keep Seedance's audio track as the voice track. Song under it: sidechain duck while the voice speaks
  (`sidechaincompress threshold=0.04 ratio=6 attack=5 release=250`), song ~9–10 dB under the voice in hooks.
- `amix normalize=0` → `alimiter=limit=0.89` → `loudnorm I=-14:TP=-1.5:LRA=11`. Never normalise each track separately (the
  ambience ended as loud as the voice).
- Decide song vs voice volume on purpose for each video and tell the user what you chose.
- Clips without speech (`generate_audio: false`, or muted Genjutsu/edits): just the song + any natural sound you keep.

## 5. Deliver
2–3 short Spanish lines: each line with its second, what the transcript says, credits spent, anything to check by ear.
Log job IDs and the chosen take in the project README.
