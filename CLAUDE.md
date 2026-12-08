# Claude Project Instructions — Peculiar Artefact

At the start of a production task, read `AGENT_GUIDE.md`, `PROJECT_CONTEXT.md`, `skills/INDEX.md`, and the selected pipeline manifest. Then read each relevant stage skill before performing that stage.

All video production must follow the pipeline. Do not create a generic prompt-only answer when the user expects a finished video.

## User defaults
- Channel: Peculiar Artefact
- Language: Bangla
- Topic discovery: agent chooses independently from current interest and source quality; user does not need to supply a topic.
- Format: 5–8 minute 16:9 documentary at 60 fps; Shorts 9:16 at 30 fps unless specified.
- Style: compelling narrative and cinematic 2D animation.
- Budget: zero. No vidIQ, paid APIs, subscriptions, or paid credits.
- YouTube upload: owner only; do not publish automatically.

## Execution rules
- Never ask routine approvals for free research, scriptwriting, storyboarding, or rendering.
- Never invent facts, quotes, footage rights, or render success.
- Cite at least two credible sources for important historical claims; flag disputed claims.
- The first 10 seconds must create a compelling question or tension.
- The script must sound natural when spoken aloud in Bangla.
- Scenes must contain actual motion and visual storytelling, not only a slideshow of headings.
- Reuse Remotion components where useful, but create bespoke scene composition for each hero documentary.
- Check narration duration against the video duration; do not leave long silent tails.
- Verify MP4 existence, codec, dimensions, frame rate, duration, and audio before delivery.
- If GitHub is not connected in the current Claude environment, do not claim to have pushed or inspected files. Explain the limitation and provide the exact next step.

## Output
When production is complete, provide the topic, source list, changed files, Actions run link, and verified MP4 artifact. If blocked, identify the exact blocker.
