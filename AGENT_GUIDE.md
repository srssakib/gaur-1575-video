# Peculiar Artefact — Agent Guide

English-only, agent-led documentary production workspace. The upstream OpenMontage system is the required production framework; it is NOT vendored into this repository yet.

## Mandatory OpenMontage bootstrap
Before production, clone the pinned upstream source into the workspace:
```bash
bash scripts/bootstrap-openmontage.sh
```
Then read `vendor/OpenMontage/AGENT_GUIDE.md`, `PROJECT_CONTEXT.md`, the relevant `pipeline_defs/*.yaml`, stage-director skills, reviewer skill, and all referenced Layer 3 skills.

## Production contract
1. Discover tools using OpenMontage's registry and support envelope. Never invent tools or provider availability.
2. Select the correct pipeline and follow its serial stages: research -> proposal -> script -> scene_plan -> assets -> edit -> compose. Respect approval gates; do not bypass the pipeline with ad-hoc scripts.
3. For reference videos, use them to understand subject, audience, pacing, and broad story beats only. Create original research, script, narration, visual design, scene construction, and edit. Never reuse another creator's script, voice, or copyrighted footage.
4. Verify key claims against credible sources and preserve citations/provenance.
5. Write natural spoken English for a global audience. Match requested runtime with properly timed script and narration; never pad a short narration with long silence.
6. Storyboard every narration beat. Each scene must add visual information; avoid slideshow-like output.
7. Use original artwork and verified public-domain/CC0/licensed media with provenance.
8. Review factual accuracy, language, visual variety, narration timing, audio mix, sampled frames, dimensions, fps, subtitles, and full playback.
9. Deliver only a verified artifact. If a required provider/key/tool is unavailable, state the blocker and use only a validated fallback.

## Channel defaults
- English only.
- Long-form: 1920x1080, 60 fps; runtime set per reference/request.
- Shorts: 1080x1920, 30 fps.
- $0 by default. Paid services/API usage require explicit approval.
- Owner uploads manually; never auto-publish.
- GitHub Actions is a renderer/CI runner, not an always-on autonomous research agent.
