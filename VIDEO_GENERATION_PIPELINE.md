# Actual five-repository video generation pipeline

This is the execution contract for the five tools. It is not a claim that a 49-minute film has already rendered.

## Responsibilities

1. **YTB Edit Kit** performs voiceover word timing, pause tightening, caption/SRT generation, edit-project creation, storyboard generation and final HyperFrames project assembly.
2. **Video Shotcraft** supplies the shot recipe library and its agent skill. The production agent must read the installed skill and select/adapt recipes for documentary scenes (maps, archival-photo treatments, timelines, evidence boards, diagrams, cinematic typography and camera moves). It is a recipe/agent toolkit, not a standalone text-to-video generator.
3. **HyperFrames** checks and renders the HTML/CSS/JS edit project to MP4.
4. **GSAP** provides deterministic motion for code-built scenes. In Remotion scenes, use the repository's `src/gsap-frame.ts` hook so each frame is sought from the composition frame; do not use wall-clock animation.
5. **Earshot** generates original procedural SFX through `scripts/earshot-make.ps1`. Keep SFX, ambience, music and narration as separate tracks.

## Windows workflow

Install once:

```powershell
npm run setup:video-stack
```

Prepare a voiceover project and generate word timings plus captions/SRT:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\run-ytb-edit.ps1 -ProjectPath videos\angkor-wat -Voiceover public\narration.mp3 -PrepareOnly
```

Then the production agent must read:
- `.local-integrations/ytb-edit-kit/.agents/skills/` (voiceover/edit workflow)
- `.local-integrations/video-shotcraft/SKILL.md`
- `INTEGRATED_VIDEO_STACK.md`

It then creates the project's `shots.py` using the actual narration timings and selected Shotcraft recipes. Render:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\run-ytb-edit.ps1 -ProjectPath videos\angkor-wat -Voiceover public\narration.mp3
```

Generate a bespoke sound effect:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\earshot-make.ps1 -Prompt "low stone temple door grinding open, deep resonant rumble" -Output "assets/audio/sfx/temple-door.wav"
```

## Important current-state warning

The repository's currently active `src/FullVideo.tsx`, narration, and GitHub Actions workflow describe a **15-minute Shackleton/Endurance** film, not the planned 49-minute Angkor Wat documentary. Do not run that workflow and call it the Angkor film. The Angkor narration, scene manifest, Remotion composition, duration, audio and QA target must be aligned before the 49-minute deliverable can be rendered.

The runner intentionally stops if the Shotcraft-authored `shots.py` is missing. This prevents an empty or generic video from being presented as a completed documentary. No paid APIs are used by this pipeline; speech generation must be configured separately and reviewed for voice quality and service terms.
