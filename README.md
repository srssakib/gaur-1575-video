# Peculiar Artefact — English Documentary Production System

A focused, zero-budget, agent-led workspace for English-language history and mystery documentaries, targeting cinematic 30–60 minute films. Inspired by [OpenMontage](https://github.com/OpenMontageInc/OpenMontage), it uses pipeline manifests, stage skills, Remotion, FFmpeg, and GitHub Actions.

## Defaults
| Setting | Default |
|---|---|
| Language | English only |
| Audience | Global English-speaking viewers |
| Long-form | 30–60 min target; first Angkor Wat documentary ~49 min, 1920×1080, 60 fps |
| Shorts | 35–60 sec, 1080×1920, 30 fps |
| Visuals | Cinematic documentary and bespoke 2D animation |
| Narration | Natural, expressive English |
| Budget | $0 by default; paid services require approval |
| Publishing | Manual upload only |

Start with `AGENT_GUIDE.md`, `PROJECT_CONTEXT.md`, `pipeline_defs/english-documentary.yaml`, `skills/INDEX.md`, and `styles/peculiar-artefact.yaml`. See `research/REFERENCE_BENCHMARK_TOP10.md` for the ten million-view documentary benchmarks and the first Angkor Wat production decision.

Active files: `src/FullVideo.tsx`, `content/full-video-narration.txt`, `content/full-video-research.md`, `scripts/voice-full.sh`, `.github/workflows/render-full-documentary.yml`, and `scripts/qa-video.sh`.

A green render is not proof of a good documentary. Review sampled frames, visual variety, voice naturalness, captions, audio balance, facts, and ending before delivery.

## Integrated cinematic production tools

The five-tool production stack (YTB Edit Kit, Video Shotcraft, HyperFrames, GSAP and Earshot) is documented in [INTEGRATED_VIDEO_STACK.md](INTEGRATED_VIDEO_STACK.md). On Windows, install the local tools and agent skills with:

```powershell
npm run setup:video-stack
```

Remotion remains the primary renderer for the existing 49-minute Angkor Wat documentary; HyperFrames is available for separate HTML-based sequences.


## Core Documentary Generator

The reusable engine lives in [`generator/`](generator/README.md). It is separate from legacy project-specific scripts.

Install and generate a first-pass scene manifest:

```powershell
npm run generator:install
# Put narration in generator/input/narration.txt
npm run generator:generate -- --input input/narration.txt --title "Documentary Title" --minutes 49
npm run generator:validate
npm run generator:render
```

See [ENGINE_ROADMAP.md](generator/ENGINE_ROADMAP.md) for what is implemented and what remains before full automatic documentary generation.
