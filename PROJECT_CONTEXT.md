# Project Context — Peculiar Artefact

## Identity
Bangla-language YouTube documentary channel focused on strange history, archaeology, forgotten inventions, mysteries, and overlooked historical events.

## Architecture
Agent-first, instruction-driven production. The agent makes creative decisions by following pipeline manifests and stage skills. Scripts are deterministic utilities for voice generation, rendering, and QA—not a substitute for research or creative judgement.

```
Topic discovery → research brief → story/script → storyboard → assets
→ edit decisions → Remotion render → FFmpeg/ffprobe QA → MP4 artifact
```

## Source of truth
- `AGENT_GUIDE.md`: operating contract.
- `CLAUDE.md`: Claude-specific entry point.
- `pipeline_defs/`: production workflows.
- `skills/INDEX.md`: skill map.
- `skills/pipelines/`: stage instructions.
- `styles/`: channel visual and audio rules.
- `schemas/artifacts/`: canonical artifact formats.
- `src/`: Remotion compositions.
- `content/`: active narration and research.
- `.github/workflows/`: cloud rendering and artifact delivery.

## Current capabilities
- Research and scriptwriting: performed by the connected AI assistant during a work session.
- Narration: Edge TTS with Bangla voice in GitHub Actions (online service).
- Visuals: Remotion React/SVG/CSS animation; no paid image/video API required.
- Render: GitHub Actions, Remotion, FFmpeg.
- Validation: ffprobe and scripted QA.
- Delivery: downloadable Actions artifact; manual YouTube upload by owner.

## Defaults
- Language: natural Bangla.
- Channel: Peculiar Artefact.
- Long video: 5–8 minutes, 16:9, 1920×1080, 60 fps.
- Short: 35–60 seconds, 9:16, 1080×1920, 30 fps (unless specified).
- Visual language: cinematic 2D documentary animation, layered compositions, moving camera, maps, diagrams, timelines, silhouettes, object close-ups, and meaningful transitions.
- Narration: conversational storyteller with varied pacing, pauses, emphasis, and emotional dynamics.
- Cost: zero budget; no paid keys or subscriptions.

## Deliberate scope
This is not the full OpenMontage platform. It does not include 12 pipelines, 100+ provider tools, a local Backlot UI, or a large plugin registry. Add those only when a real free use case and execution environment exist. Do not add non-working stubs that pretend to generate media.
