# Gaur 1575 Video

A free/open-source workflow for producing Bangla animated history Shorts with Remotion and GitHub Actions.

## Current build

- First Short topic: Mahasthangarh and ancient Pundranagara.
- Output: vertical 1080 × 1920 MP4, 30 fps.
- Narration: generated during the GitHub Actions run using Edge TTS.
- Animation: Remotion scenes rendered on a GitHub-hosted runner.
- MP4 delivery: GitHub Actions artifact (not automatically uploaded to YouTube).

## Render the first Short

1. Open the **Actions** tab in this repository.
2. Select **Render first Bangla Short**.
3. Press **Run workflow** and choose the `main` branch.
4. Wait for the workflow to finish with a green check.
5. Open the completed run and download the artifact named `mahasthangarh-first-short`.

The workflow also runs on pushes to `main`.

## Important limitations

- This repository does not yet have an unattended AI agent that researches YouTube trends or writes new scripts by itself.
- Claude can be used as the research and script-writing assistant, but the Claude app is not currently connected to this repository as an autonomous background service.
- GitHub Actions renders the project; it does not provide the AI research or topic-selection model.
- Edge TTS is an online service. Voice generation requires network access during the workflow and may be subject to service availability or terms.
- No video is uploaded to YouTube automatically.

## Project layout

- `src/`: Remotion composition and animation.
- `scripts/voice.sh`: creates the Bangla narration MP3.
- `content/`: researched scripts and source notes.
- `.github/workflows/`: GitHub Actions render workflow.

## First Short research sources

See [content/first-short-mahasthangarh.md](content/first-short-mahasthangarh.md).
