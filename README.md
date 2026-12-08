# Peculiar Artefact — Bangla Video Production System

A focused, zero-budget, agent-driven production workspace for Bangla animated history documentaries. Its architecture is inspired by [OpenMontage](https://github.com/OpenMontageInc/OpenMontage): pipeline manifests, stage-director skills, canonical production artifacts, reusable tools, and a strict QA/delivery contract.

**This is a tailored implementation, not a full copy of OpenMontage.** It keeps the production path aligned with this channel: Bangla storytelling, bespoke 2D Remotion animation, free narration, 60 fps long-form output, and manual YouTube upload.

## Production architecture

```text
AI agent
  ├── reads AGENT_GUIDE.md + pipeline_defs/
  ├── follows skills/pipelines/ stage instructions
  ├── discovers topic and researches sources
  ├── writes story, Bangla script, storyboard and asset manifest
  └── updates production files
         |
         v
Remotion + Edge TTS + FFmpeg
         |
         v
GitHub Actions → MP4 validation → downloadable artifact
         |
         v
Owner downloads and uploads manually to YouTube
```

## Channel defaults

| Setting | Default |
|---|---|
| Channel | Peculiar Artefact |
| Language | Bangla |
| Long-form | 5–8 minutes, 1920×1080, 60 fps |
| Shorts | 35–60 seconds, 1080×1920, 30 fps |
| Visual style | Cinematic 2D documentary animation |
| Narration | Natural Bangla storyteller |
| Budget | ৳0; no paid APIs, credits, subscriptions, or vidIQ |
| Publishing | Manual upload by channel owner |

## Start here

1. Read [AGENT_GUIDE.md](AGENT_GUIDE.md).
2. Read [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).
3. Follow [pipeline_defs/bangla-documentary.yaml](pipeline_defs/bangla-documentary.yaml).
4. Read the relevant stage instructions in [skills/INDEX.md](skills/INDEX.md).
5. Use [styles/peculiar-artefact.yaml](styles/peculiar-artefact.yaml) for visual/audio consistency.
6. Build and render using the existing Remotion project and GitHub Actions workflow.

## Current production files

- `src/FullVideo.tsx` — current Antikythera documentary composition.
- `content/full-video-narration.txt` — current Bangla narration.
- `content/full-video-research.md` — research notes and source links.
- `scripts/voice-full.sh` — online Edge TTS narration generation.
- `.github/workflows/render-full-documentary.yml` — cloud render and artifact upload.
- `scripts/qa-video.sh` — local/runner MP4 validation helper.

## Render a documentary

1. Open the repository **Actions** tab.
2. Select **Render full Bangla documentary**.
3. Choose **Run workflow** on `main`.
4. Wait for a green check.
5. Open the run and download `peculiar-artefact-antikythera-full-documentary`.

Pushes to production source paths also trigger the render workflow. Changes to documentation and skills do not trigger a render.

## Important limitations

- The AI agent performs research and creative decisions during an active session; GitHub Actions is the renderer, not an always-on AI researcher.
- Edge TTS is an online service and depends on network/service availability.
- No paid media-generation provider is configured. Visuals are created with Remotion and original artwork.
- No automatic YouTube publishing or 24/7 topic monitoring is configured.
- A render is complete only after the MP4 artifact exists and has passed validation.
- Claude mobile does not automatically read this GitHub repository unless the repo/files are made available to that Claude Project. The root `CLAUDE.md` is the instruction entry point for a Claude environment that can access the repository.

## OpenMontage inspiration

OpenMontage's public architecture and documentation informed this project's pipeline/skills layout: [OpenMontage repository](https://github.com/OpenMontageInc/OpenMontage). Its full platform has many more pipelines, providers, and tools; this repo deliberately implements only the subset that can be honestly supported with the current zero-budget Remotion workflow.
