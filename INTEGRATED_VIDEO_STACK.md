# Integrated documentary video stack

This repository keeps Remotion as the primary 49-minute documentary renderer. The five requested projects are added as complementary tools rather than replacing the existing pipeline.

## Integrated projects

| Project | Repository | Role in this project |
|---|---|---|
| YTB Edit Kit | https://github.com/Mohcen56/ytb-edit-kit | Voiceover-first edit workflow, word timing, storyboard generation, captions and final checks |
| Video Shotcraft | https://github.com/Vincentwei1021/video-shotcraft | Reusable cinematic shot recipes, camera moves, data visualisations, rhythm and transition references |
| HyperFrames | https://github.com/heygen-com/hyperframes | HTML/CSS/JS-to-MP4 renderer for self-contained motion sequences and alternate edit projects |
| GSAP | https://github.com/greensock/GSAP | Deterministic frame-seekable motion inside Remotion scenes and HTML/HyperFrames compositions |
| Earshot | https://github.com/Leonxlnx/earshot | CPU-based procedural Foley, ambience and designed sound effects |

## Why both Remotion and HyperFrames remain

The existing 49-minute Angkor Wat production is already built around Remotion. Replacing its renderer would risk breaking working scenes and workflows. Shotcraft is also Remotion-based, so its shot recipes can feed the current renderer directly. HyperFrames is installed as a second renderer for self-contained HTML compositions and YTB Edit Kit projects.

## Install on Windows

From the repository root in PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\install-video-stack.ps1
```

The installer:
- checks Git, Node.js 22.19+, Python 3.10+ and FFmpeg;
- shallow-clones the required skill/tool folders from all five upstream projects into the ignored `.local-integrations/` directory, including the official GSAP skill pack and Earshot skill;
- installs the HyperFrames CLI and GSAP in the existing Node project;
- creates an isolated `.venv-video-tools` Python environment;
- installs YTB Edit Kit's transcription/caption dependencies and Earshot's base CPU-only sound generator;
- copies the complete upstream skill folders for YTB Edit Kit, Video Shotcraft, HyperFrames, GSAP and Earshot into `.agents/skills` and `.claude/skills`.

No listening-model extras are installed for Earshot. Those extras pull large model dependencies and are not needed to generate procedural SFX. The installer does not download a Whisper model until transcription is actually run.

## Existing Angkor Wat production

- Keep `content/angkor-wat/ANGKOR_WAT_FULL_49MIN_SCRIPT.md` and the existing SRT as the source of truth.
- Keep the existing Remotion composition and 1920x1080 / 60 fps long-form target.
- Use YTB Edit Kit's word-level timing and storyboard workflow after the final English voiceover is available.
- Use Shotcraft's shot cards as a visual vocabulary; adapt each recipe to archaeology, maps, ruins, evidence, timelines and reconstruction rather than copying product-promo scenes.
- Use GSAP only through frame seeking; do not rely on wall-clock timers, requestAnimationFrame or GSAP's free-running ticker during a render.
- Use HyperFrames for separate HTML-based sequences or an alternate edit project. Do not silently switch the current Remotion composition to HyperFrames.
- Use Earshot for original generated effects. Keep narration, music, ambience and effects on separate tracks.

## Commands

Generate a sound effect:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\earshot-make.ps1 -Prompt "deep stone door grinding open in an ancient temple" -Output "assets/audio/sfx/stone-door.wav"
```

Render an existing HyperFrames project:

```powershell
npx hyperframes render .\path\to\hyperframes-project -o .\out\sequence.mp4
```

Use the YTB Edit Kit tools from the local checkout at `.local-integrations/ytb-edit-kit/tools/`. Its upstream README documents the voiceover transcription, tightening, storyboard, caption and final-check commands.

## Hardware and quality safeguards

The current PC has 4 GB RAM and integrated graphics. The installer deliberately avoids Earshot's optional listening-model extras. Use Whisper's small/tiny CPU model for initial transcription tests, generate effects one at a time, and render long films scene-by-scene. The 60 fps output target does not mean every source clip must be artificially interpolated to 60 fps.

## Licensing

- YTB Edit Kit: MIT
- Video Shotcraft: Apache-2.0
- HyperFrames: Apache-2.0
- Earshot: MIT
- GSAP skills: MIT; GSAP animation library: GreenSock's standard no-charge license. Review its current terms before distributing GSAP-based products or bundling it into another product.

Upstream repositories remain separate projects. Their code is not copied wholesale into this repository; the installer fetches selected source folders and retains upstream licences.
