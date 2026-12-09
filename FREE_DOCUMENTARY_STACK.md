# Peculiar Artefact — 100% Free Documentary Stack

This is the production standard for this repository. No paid API, paid stock, subscription voice, or AI video credits are permitted by default.

## Toolchain

| Stage | Primary tool | Purpose |
|---|---|---|
| Research | Browser research + source ledger | Primary/credible sources, dates, claims and citations |
| Footage & stills | Wikimedia Commons, Pexels, Pixabay, NASA Image and Video Library, Internet Archive | Real footage, archival images and maps; verify each item's licence |
| Image preparation | GIMP | Crop, clean, annotate and prepare stills |
| 3D / reconstruction | Blender | Original camera moves, terrain, architecture and scene animation |
| Editing | Kdenlive | Multitrack assembly, transitions, captions, colour and audio mix |
| Narration | Piper TTS (offline) or recorded human narration | No subscription or API key; voice-model licence must be checked |
| Audio cleanup | Audacity | Noise cleanup, EQ, compression and loudness checks |
| Encoding / QA | FFmpeg + ffprobe + MediaInfo | Proxy generation, final H.264/AAC export and technical validation |
| Automation | Python + GitHub Actions | Asset manifests, repeatable checks and render jobs |

## Windows setup

Run `scripts/setup-free-stack.ps1` in PowerShell on the Windows PC. It uses winget where available. Review the script before running; it installs software on that PC, not on GitHub's temporary runner. If winget/package IDs are unavailable, install from the official links below.

- Kdenlive: https://kdenlive.org/en/download/
- Blender: https://www.blender.org/download/
- Audacity: https://www.audacityteam.org/download/
- GIMP: https://www.gimp.org/downloads/
- FFmpeg: https://ffmpeg.org/download.html
- MediaInfo: https://mediaarea.net/en/MediaInfo/Download
- Piper: https://github.com/rhasspy/piper

## Asset rules

1. Never assume that a search result is reusable. Open the individual asset page and record creator, source URL, exact licence, attribution text and download date in `videos/<project>/ASSET_LEDGER.csv`.
2. Prefer public-domain or CC0 material. CC BY requires attribution. Avoid NC assets for a monetized channel and avoid ND assets for edits/derivatives unless clearly permitted.
3. Do not use random YouTube downloads, watermarked stock, or copyrighted film footage.
4. Every shot in the edit must map to a real asset or an original Blender scene. Repeated stills must not be used to fake visual variety.
5. Keep narration, music, ambience and effects on separate tracks. Check every music/SFX licence independently.

## Production gates

- Research: claims have reliable source URLs; disputed claims are labelled.
- Script: narration has a hook, clear chronology, context and payoff.
- Visual plan: every scene has a shot type, asset/source, movement, duration and transition.
- Asset QA: all files open, resolution is adequate, licence is logged, no watermarks.
- Edit: shot changes follow the narration; maps, archival material, 3D and real footage are mixed intentionally.
- Audio: intelligible narration, no clipping, music below voice, consistent loudness.
- Final QA: inspect beginning, middle, end and every scene boundary; decode entire file with FFmpeg; verify dimensions, duration and frame rate.

## PC-aware defaults

For the Ryzen 5 5600G / integrated graphics class PC: edit with 720p or 1080p proxies, use 1080p timelines, keep Blender scenes modest, render heavy 3D shots individually, then assemble in Kdenlive/FFmpeg. 60 fps is a delivery setting, not a reason to force every source clip to 60 fps; use optical flow only when it looks clean. Long-form renders should be chunked by scene and joined after QA.

## Honest limitations

Free tools do not automatically provide unlimited generative video, premium stock, or a studio voice actor. The free workflow relies on real licensed footage, original Blender graphics, offline TTS or recorded narration, and deliberate editing. GitHub Actions runners are temporary; they do not install apps on the user's PC or provide a persistent desktop editor.
