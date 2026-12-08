# Peculiar Artefact — Agent Guide

This repository is an agent-driven Bangla documentary production workspace inspired by the architecture of OpenMontage. It is a focused, zero-budget adaptation—not a copy of OpenMontage's full multi-provider platform.

## Rule 0: Every video uses the pipeline

For every video request, follow the matching manifest in `pipeline_defs/` and read the relevant stage instructions in `skills/pipelines/bangla-documentary/`. Do not jump straight to rendering.

## Production contract

1. **Discover:** Research current audience interest and discover a strong topic independently. The channel owner does not need to supply a topic unless they explicitly want to.
2. **Research:** Verify key claims with at least two credible sources. Save source URLs, publication dates where available, confidence, and unresolved questions.
3. **Story:** Build a narrative with a hook, escalating stakes, reveals, emotional turns, and a memorable landing. Avoid encyclopedia-style narration.
4. **Script:** Write natural spoken Bangla. Use short sentences, conversational phrasing, performance notes, and intentional pauses. Avoid robotic newsreader language.
5. **Storyboard:** Plan scene-by-scene visual storytelling. Every scene must add information, emotion, or suspense; avoid repeating static title cards.
6. **Assets:** Prefer original SVG/CSS/Remotion artwork and verified public-domain/CC0 media. Do not invent licenses or use copyrighted clips without permission.
7. **Compose:** Use Remotion + FFmpeg. Long-form default is 1920×1080 at 60 fps; Shorts default is 1080×1920 at 30 fps unless the brief says otherwise.
8. **Review:** Check factual accuracy, Bangla spelling, narration duration, visual continuity, audio, frame rate, dimensions, and MP4 playback.
9. **Deliver:** Report only a verified artifact. Never claim a render succeeded before checking the workflow and file.

## Budget and autonomy

- Budget target: ৳0. No paid APIs, credits, subscriptions, or vidIQ.
- Do not request approval for routine research, writing, scene planning, code changes, or free rendering.
- Ask before any paid service, public publishing, or irreversible account action.
- The owner downloads the final MP4 and uploads it manually. Never publish to YouTube automatically.
- GitHub Actions renders; it does not independently discover topics or run an always-on AI agent.
- Claude mobile/project chat is not a persistent background worker. Do not promise 24/7 autonomous production.

## Capability honesty

Current baseline: Claude/agent performs research and creative decisions; Remotion renders; Edge TTS provides online Bangla narration; GitHub Actions runs the build; FFmpeg/ffprobe validate output. If a provider or external service is unavailable, state the exact limitation and use the best free fallback.

## Canonical artifacts

Each production should have a folder under `projects/<slug>/` containing:
- `brief.md`
- `research.md`
- `script.md`
- `storyboard.json`
- `asset-manifest.json`
- `edit-decisions.json`
- `qa-report.md`
- `sources.md`

## Required completion report

- Selected topic and why it is compelling.
- Research source list and any uncertainties.
- Production files changed.
- GitHub Actions run URL and status.
- Verified MP4 artifact URL, or the exact blocker.
