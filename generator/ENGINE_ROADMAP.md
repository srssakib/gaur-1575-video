# Engine build order

The goal is a reusable generator that accepts a topic/script and produces a complete documentary package. Old project-specific scripts are not the engine.

## Current foundation
- Structured documentary and scene schema.
- First-pass narration-to-scenes planner.
- 1080p60 Remotion composition with frame-based GSAP animation.
- CLI to generate a scene manifest, validate it and render the current motion-graphics composition.

## Next engine modules
1. Research and source manifest: fact-checked claims, citations, asset licensing/source tracking, visual references.
2. Story/shot planner: use Video Shotcraft recipes to create scene-specific shot descriptions, not generic alternating cards.
3. Narration: voice adapter with duration measurement, pronunciation dictionary and retakes.
4. Captions: word-level alignment, SRT and ASS generation using YTB Edit Kit.
5. Visual asset pipeline: maps, charts, timelines, archival-image treatment, diagrams and generated footage/stills with cache and attribution.
6. Audio: Earshot SFX, licensed/original music, ambience, ducking and loudness normalization.
7. Render orchestration: Remotion/GSAP primary renderer; HyperFrames as an additional backend; resumable scene renders and 60fps final assembly.
8. QA: duration, missing media, subtitle sync, audio clipping, black frames, decode errors, scene coverage and sampled visual review.

## Definition of done
A topic/script must be able to run from one command without hand-editing source code. It must create a reviewable project, generate all required media, render a full-length MP4, and produce a machine-readable QA report. A sample short render must pass before attempting a feature-length render.

## Current honest status
This is an engine foundation, not a finished one-command documentary generator. Only the schema, basic planner and motion-graphics renderer exist today. TTS, research, visual asset acquisition, full Shotcraft planning, YTB captions, Earshot orchestration, full soundtrack mix and final QA remain to be implemented and tested.
