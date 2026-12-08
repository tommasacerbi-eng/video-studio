---
name: seedance-321-reveal
description: "Build a Seedance 2.5 '3-2-1' reveal hook: a person holds or sits next to a product hidden under a towel/cloth (or in a box), says 'Tres, dos, uno, a ver cómo quedó' in one continuous Argentine line, and the product is revealed on the last word. Use whenever the user asks for a 3-2-1, 'tres dos uno', cloth/towel reveal or any countdown reveal of a covered product."
---

# 3-2-1 reveal (our recipe)

Two of our 3-2-1 hooks were approved first try ("salió perfecto"). This is what worked.

## The rule
- One continuous line, no frozen pauses: **"Tres, dos, uno, a ver cómo quedó"**. The product appears on the last word.
  ~6 s. Small teasing tugs on the cloth on each number are fine (short and tiny).
- **Always Seedance 2.5 with audio on**, so the voice comes out Argentine and on the lips.
- **No start/end slots.** Pass the covered frame and the revealed frame as numbered references
  ("Image 1 shows how the shot starts… Image 2 shows how it should end, reference only").
- Don't use MAGI with an end frame here: it "teleports" to reach the end (the product mutated, the towel flew to the ceiling).

## Two routes
**A. From frames (omni_reference)** — when there is no real video to edit.
Refs: Image 1 = covered frame (approved), Image 2 = revealed frame (approved, same person/set/camera). 480p draft, 9:16,
6–7 s, `generate_audio: true`. Prompt that worked (adapt person, set, product):
```
Casual handheld iPhone ultra-wide selfie video in real time, slight natural handheld shake, ordinary warm light.
Image 1 shows how the shot starts; Image 2 shows how it should end (reference only).
The young man looks into the camera with a playful smile, holding the top of the striped beach towel that covers something
on the seat. He says in one continuous relaxed Argentine Rioplatense line: "Tres, dos, uno, a ver cómo quedó", giving the
towel a small teasing tug on each number. On "quedó" he lifts the towel in one quick natural motion and throws it back over
his shoulder, where it lands crumpled with real weight. Underneath, already there the whole time, is the <product> from
Image 2; it never moves, grows or changes shape. He ends like Image 2 with a satisfied half smile.
Same face, same place. Naturalistic phone footage. Real-time speed, no slow motion. No warping, no morphing, no glitches.
Keep it subtitle-free, no logo or watermark.
```

**B. Over a real video (video_edit)** — when a competitor/our video already has the 3-2-1 motion.
Clean its on-screen text first (`cleaner`), then Seedance 2.5 `video_edit`, 480p, audio on: "Keep everything exactly the
same: <person, clothes, place, camera, timing, motion>. Only change <the object> to the one in @Image 1 … She speaks in
Argentine Rioplatense Spanish, lips matching each word where her mouth moves: {Tres...} {dos...} {uno...} {¡a ver cómo
quedó!}. No music. Keep it subtitle-free." Image 1 = our product on flat mid-grey.

## Check
- Transcribe word by word (faster-whisper in the sandbox) and compare the reveal time with the end of "quedó". In one run the
  line came with 0.3–0.45 s pauses and the reveal ~0.1 s late: trim in the edit or retry only with his OK.
- Product identical to the master image in the revealed part; cloth physics believable.
- Costs: omni 6 s ≈ 18 cr, 7 s ≈ 21 cr; video_edit ≈ 14–16 cr.
