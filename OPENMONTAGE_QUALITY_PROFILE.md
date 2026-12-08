# OpenMontage quality profile — Peculiar Artefact

This profile adapts the upstream OpenMontage skills to this repository's existing Remotion documentary renderer. It is a quality contract, not a claim that a provider or tool is installed.

## Required skill references
Read these upstream skills before authoring or revising a video:
- `vendor/OpenMontage/.agents/skills/remotion-best-practices/SKILL.md`
- `vendor/OpenMontage/.agents/skills/hyperframes-core/SKILL.md`
- `vendor/OpenMontage/.agents/skills/hyperframes-animation/SKILL.md`
- `vendor/OpenMontage/.agents/skills/hyperframes-creative/SKILL.md`
- `vendor/OpenMontage/.agents/skills/hyperframes-media/SKILL.md`
- `vendor/OpenMontage/.agents/skills/ffmpeg/SKILL.md`
- `vendor/OpenMontage/.agents/skills/media-use/SKILL.md`
- `vendor/OpenMontage/.agents/skills/character-animation-qa/SKILL.md`

## Visual quality requirements
1. No repeated generic still-image pan/zoom scene as the main visual language. Each narration beat needs a distinct visual purpose.
2. Build a scene plan before coding: shot type, subject, camera movement, foreground/midground/background, on-screen data/text, transition, narration span, and asset provenance.
3. Use a deliberate visual grammar: animated maps and routes, archaeological site reconstructions, cutaway diagrams, timelines, artifact close-ups, scale comparisons, location labels, evidence callouts, and purposeful cinematic establishing shots.
4. Use layered compositions, parallax, controlled camera moves, motivated transitions, varied shot scale, and meaningful motion. Avoid random motion, template repetition, and decorative clutter.
5. Typography must be legible at 1080p, consistently aligned, contrast-checked, and limited to short useful labels. Captions must be timed to speech and safe-area aware.
6. Audio must be listened to/reviewed: natural narration, consistent loudness, no clipping, no abrupt cuts, controlled ambience/music under speech, and intentional sound effects.
7. Source every factual visual and claim. Use original generated diagrams/art or verified public-domain/CC0/licensed media; retain source/provenance records.

## Technical render requirements
- 1920x1080, 60fps, H.264 MP4, AAC audio, yuv420p, faststart.
- Use Remotion's frame-deterministic animation and supported sequencing/transition patterns.
- Render a short representative preview before full-length rendering.
- Inspect multiple sampled frames across the whole timeline, not just the opening.
- Run ffprobe metadata checks and full decode; check duration, dimensions, fps, audio stream, black frames, frozen sections, and silence.
- Compare adjacent sampled frames to ensure intended motion actually changes.
- Fail QA on missing media, repeated placeholder scenes, unreadable text, narration mismatch, broken sync, wrong duration, or decode errors.

## Do not
- Do not use HeyGen, ElevenLabs, image/video APIs, or any paid provider without explicit approval and configured credentials.
- Do not use another creator's video, script, voice, or copyrighted footage as source assets.
- Do not claim creative QA passed based only on ffprobe or a successful render.
- Do not pad narration with silence to hit a requested duration.
