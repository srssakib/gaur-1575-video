# Tool Inventory

This is a truthful inventory of the current supported execution tools, not a mock registry.

| Capability | Tool | Availability / limitation |
|---|---|---|
| Web research | Active AI assistant web search | Requires an active assistant session; not a background process |
| Bangla narration | Edge TTS, `scripts/voice-full.sh` | Online service; may be unavailable or change |
| Animation | Remotion in `src/` | Available in GitHub Actions after npm install |
| Video encoding | FFmpeg | Installed by GitHub Actions |
| Video inspection | ffprobe | Installed with FFmpeg |
| Decode validation | `scripts/qa-video.sh` | Run after render |
| Cloud render | GitHub Actions | Triggered by production source changes or manual dispatch |
| YouTube upload | None | Owner uploads manually |

No paid image/video generation provider, local GPU model, music-generation API, or YouTube publishing integration is configured. Do not report these capabilities as available.
