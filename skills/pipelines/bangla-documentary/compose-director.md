# Compose Director

1. Read the storyboard and asset manifest before editing code.
2. Implement bespoke scene motion in Remotion; reuse rendering infrastructure, not generic finished scenes.
3. Match the selected output profile exactly. Long-form default is 1920×1080 at 60 fps.
4. Use meaningful camera movement, layered depth, transitions, and scene-specific animation.
5. Generate narration with the configured free online TTS only when network is available; disclose provider limitations.
6. Keep narration, scene durations, subtitles, and music synchronized.
7. Render H.264 video with AAC audio.
8. Use FFmpeg/ffprobe for output validation.
9. Do not create an artifact claim until the workflow has uploaded a real artifact.
