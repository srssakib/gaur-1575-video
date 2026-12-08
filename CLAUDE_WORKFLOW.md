# Unified Claude Video Production Orchestrator

This repository is the production workspace for the user's Bangla YouTube channel. Use the two installed Claude Skills and the GitHub/Remotion production resources together. Do not replace them with a generic prompt-only workflow.

## Components and responsibility

### Claude Skills (must use both)
1. **Ancient Story Research / Story Research** — research current audience interest and YouTube demand; select the topic; verify history and facts with at least two reliable sources; identify uncertainty; provide source URLs.
2. **Bangla Animated History Master Production** — turn the approved-by-evidence research into a natural Bangla documentary script, timed storyboard, scene descriptions, narration text, visual prompts, sound plan, and production package.

### GitHub production resources (use together)
1. **Claude Remotion Skill** (the uploaded `remotion-motion-graphics.skill`) — follow its Remotion animation, scene, transition, caption, sound-design and rendering practices.
2. **This repository** (`srssakib/gaur-1575-video`) — store scripts, scene data, Remotion components, reusable assets and production code.
3. **GitHub Actions workflow** (`.github/workflows/render-short.yml`) — install dependencies, generate narration, render with Remotion and publish the MP4 as a downloadable workflow artifact.

The two Claude Skills do the thinking and creative planning; the Remotion Skill guides implementation; this repository stores the project; GitHub Actions performs the cloud render. These are complementary parts of one pipeline, not alternatives.

## End-to-end workflow (no stage-by-stage approval)

1. Invoke/use the **Ancient Story Research** skill for independent topic discovery. Search current public interest and YouTube demand using available web search. Do not use vidIQ, paid research services, or paid APIs.
2. Select one compelling topic in Bangladeshi history, ancient mysteries, archaeology, or overlooked historical events. The user does not provide a topic.
3. Fact-check every important claim against at least two credible sources (UNESCO, Banglapedia, museums, academic publications, government heritage sources). Keep source URLs with the content. Do not invent facts or overstate disputed interpretations.
4. Invoke/use the **Bangla Animated History Master Production** skill to create a natural, engaging Bangla script and complete timed scene plan. Do not ask the user to approve research, script, scenes, or routine production decisions.
5. Use the **Claude Remotion Skill** guidance to implement the storyboard as polished 2D Remotion scenes: visual variety, motion, transitions, captions, pacing and sound design. Prefer original SVG/CSS/vector artwork and legitimately free assets; do not use paid stock or copyrighted material without permission.
6. Add/update the content package and Remotion source in this repository. Keep components reusable so future videos can be produced by changing content data rather than rebuilding the project.
7. Generate Bangla narration with a free method available in the GitHub Actions environment. Treat online TTS as dependent on service availability; never claim it is offline or guaranteed. Add suitable royalty-free/public-domain background music and sound effects only when licensing can be verified. If no suitable legal audio is available, use narration-only rather than inventing a license.
8. Run the GitHub Actions workflow and inspect its result. Fix build/render errors independently where possible, commit the fix, and rerun.
9. Confirm the final MP4 artifact exists before saying the video is ready. Report the exact Actions run/artifact link. The artifact may expire according to workflow retention settings, so do not promise permanent hosting.
10. The user's responsibility is only to download the finished MP4 and upload it to YouTube.

## Channel defaults

- Language: Bangla.
- Niche: Bangladeshi history, ancient stories and mysteries, archaeology, overlooked historical events.
- Visual style: 2D animated documentary.
- Long-form target: 5–8 minutes.
- First test format: YouTube Short, vertical 9:16, 1080×1920, 30 fps, approximately 35–45 seconds.
- Budget: ৳0. No subscriptions, paid APIs, paid credits, or vidIQ.
- User uploads the finished video; do not publish to YouTube.

## Operating rules and honest limitations

- No repeated permission requests for normal production stages. Use sensible defaults and complete the pipeline end-to-end.
- Never claim a task is done unless the corresponding files, workflow run, and MP4 artifact have been verified.
- A Claude Skill is an instruction package, not a background agent, video renderer, or guaranteed integration. The skills must be installed/enabled in Claude for Claude to use them.
- GitHub Actions runs only when triggered by a configured event or manually; it does not itself research topics or continuously create new videos.
- A normal Claude chat does not stay active 24/7. Do not promise autonomous continuous trend monitoring unless a separate, actually configured scheduler/agent exists.
- If a required capability is unavailable in the free environment, state the precise blocker and implement the best working free alternative. Do not fabricate completion.

## Required completion report

Return only a concise production report containing:
- chosen topic and reason;
- source list;
- script/content file and scene implementation changed;
- GitHub Actions run status;
- verified MP4 artifact link, or the exact blocker if no artifact exists.

Never invent source URLs, historical quotations, workflow statuses, or artifact links.
