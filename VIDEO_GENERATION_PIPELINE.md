# Actual five-repository video generation pipeline

This is the execution contract for the five tools. It is not a claim that a 49-minute film has already rendered.

## Responsibilities

1. **YTB Edit Kit** performs voiceover word timing, pause tightening, caption/SRT generation, edit-project creation, storyboard generation and final HyperFrames project assembly.
2. **Video Shotcraft** supplies the shot recipe library and agent skill. The production agent adapts recipes for documentary scenes: maps, archival-photo treatments, timelines, evidence boards, diagrams, cinematic typography and camera moves. It is a recipe/agent toolkit, not a standalone text-to-video generator.
3. **HyperFrames** checks and renders the HTML/CSS/JS edit project to MP4.
4. **GSAP** provides deterministic motion for code-built scenes. In Remotion scenes, use `src/gsap-frame.ts` so animation is sought from the exact composition frame.
5. **Earshot** generates original procedural SFX through `scripts/earshot-make.ps1`. Keep SFX, ambience, music and narration on separate tracks.

## Windows workflow

Install once:

```powershell
npm run setup:video-stack
```

Generate English narration from the existing 49-minute Angkor script. This uses Edge TTS, which requires an internet connection:

```powershell
npm run voice:angkor
```

The script extracts spoken paragraphs from `content/angkor-wat/ANGKOR_WAT_FULL_49MIN_SCRIPT.md`, removes headings and visual-hold directions, and writes `public/angkor/narration.mp3`. It reports the actual duration; it does not stretch audio to force 49:00.

Prepare a separate YTB Edit Kit project, then generate word timings and SRT/captions:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\run-ytb-edit.ps1 -ProjectPath videos\angkor-wat-production -Voiceover public\angkor\narration.mp3 -PrepareOnly
```

The installed skill locations are:
- `.agents/skills/` and `.claude/skills/` (YTB Edit Kit, HyperFrames and Video Shotcraft skills, where provided)
- `.local-integrations/ytb-edit-kit/tools/` (YTB scripts)
- `.local-integrations/video-shotcraft/references/` and `demos/` (shot recipes and examples)

The production agent must read the Video Shotcraft skill and use the actual word timings plus the Angkor narration to create `videos/angkor-wat-production/shots.py`. Then render:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\run-ytb-edit.ps1 -ProjectPath videos\angkor-wat-production -Voiceover public\angkor\narration.mp3
```

Generate a bespoke sound effect:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\earshot-make.ps1 -Prompt "low stone temple door grinding open, deep resonant rumble" -Output "assets/audio/sfx/temple-door.wav"
```

## Important current-state warning

The repository's active `src/FullVideo.tsx`, narration and GitHub Actions workflow still describe a **15-minute Shackleton/Endurance** film. The 49-minute Angkor script exists, but the current Angkor Remotion composition is only a short visual proof, not a 49-minute scene sequence. Do not run the Shackleton workflow and call it the Angkor film.

The runner intentionally stops if the Shotcraft-authored `shots.py` is missing. The 49-minute scene plan, asset manifest, narration sync, final render target and QA must be completed before a final Angkor MP4 can be claimed. No paid APIs are added by this pipeline; voice generation and local transcription still need internet/model setup and quality review.
