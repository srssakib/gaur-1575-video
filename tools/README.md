# Tool Inventory

| Capability | Tool | Availability / limitation |
|---|---|---|
| Web research | Active AI assistant web search | Active session required; not a background process |
| English narration | Edge TTS, `scripts/voice-full.sh` | Online service; listen and review voice quality |
| Animation | Remotion in `src/` | Available in GitHub Actions |
| Encoding | FFmpeg | Installed by GitHub Actions |
| Inspection | ffprobe | Installed with FFmpeg |
| Decode validation | `scripts/qa-video.sh` | Technical validation only |
| Cloud render | GitHub Actions | Triggered by production source changes or manual dispatch |
| YouTube upload | None | Owner uploads manually |

No paid image/video generation provider, local GPU model, music-generation API, or YouTube publishing integration is configured. Do not claim these capabilities.
