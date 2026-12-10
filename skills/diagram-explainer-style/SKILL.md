---
name: diagram-explainer-style
description: Convert an approved voiceover and its SRT into a complete animated 2D illustrated explainer documentary. Use for voiceover-to-video, animated diagrams, Remotion scenes, and caption-synced explainers. This skill does not write the script or generate narration.
---

# Diagram Explainer Style

## Purpose and boundary
Use this skill only after the narration audio is generated and available, with its matching SRT when available. The output is a complete MP4. It translates what the narrator actually says into illustrated scenes, object animation, diagrams, annotations, and word-synchronised captions.

This skill edits video; it does not write or rewrite stories, hooks, scripts, or voiceovers. Do not add factual claims, numbers, labels, or visual events that are absent from the approved narration. Do not use talking-head, photorealistic, or 3D-render workflows. The intended visual language is original flat 2D illustration with recognisable icon-like silhouettes; animate whole objects rather than detached limbs.

## Project-specific overrides
The repository's AGENTS.md and AGENT_GUIDE.md take priority over this skill. For Peculiar Artefact long-form YouTube documentaries:
- Use 16:9, 1920x1080, 60 fps, unless the owner explicitly requests another ratio.
- English-only narration-derived captions, labels, graphics, titles, and metadata.
- $0 tools only; no paid API, credits, watermark services, or unapproved services.
- Use the approved documentary voiceover and its actual matching SRT. Never use an Act I-only subtitle file for the full film.
- Keep the original audio intact. Do not speed-change or time-stretch narration to force a target runtime.
- Use the existing Remotion/OpenMontage project conventions and pipeline approval gates. Do not replace the pipeline with an unrelated renderer.
- Use original vector/code illustrations. Any external media must be verified as public-domain, CC0, or appropriately licensed and recorded in the asset ledger.
- No background music or SFX unless the owner supplies or approves the assets.

## Inputs and stop conditions
Required: final voiceover audio. Usually required: matching SRT. Optional: approved script, logo, reference images, fonts, palette.
If the audio is missing, inaccessible, or not the final narration, stop and request the correct file. If SRT is missing, continue using audio transcription/word timestamps and clearly report that fallback. Do not create a video from a script alone.

Read these references before planning/coding when they are available:
- references/illustration-kit.md — drawing recipes and illustration complexity.
- references/scene-patterns.md — translating narration sentences into visual scene patterns.
- references/components.md — annotation and component sizing.
- references/code.md — timing, SRT, captions, helpers, and Remotion code patterns.

## Visual system
Use role-based theme tokens, never scattered hard-coded colour values:
- bg: darkest background.
- surface / surfaceHi: object fills and cards.
- border: low-opacity outlines.
- text / muted: primary and secondary text.
- accent: the single focus/highlight colour.
- data: information/source marks.
- flow: connecting paths and flow lines.
- good / warn / bad: positive / caution / problem states.
Keep semantic meanings consistent across the full film. Use one accent colour throughout. Ensure caption and data contrast is readable; do not rely on colour alone to communicate meaning.

Default mood for this documentary: restrained, cinematic, archival-modern, high contrast but not neon-heavy. A dark charcoal base, warm sandstone/ivory, muted teal-blue for data and a single restrained gold accent may be proposed unless the project owner specifies a palette. This is a suggested palette, not permission to override owner preferences.

## Typography and frame
For 16:9 1920x1080:
- Keep essential text within safe margins (at least 100 px horizontally).
- Main stage: approximately y=160–850.
- Captions: stable position near y=940; caption pill width no more than about 1200 px.
- Keep essential text and objects above y=1000 to avoid player controls.
- Caption type should remain large and legible (roughly 52–56 px at 1080p as a starting point); labels should not fall below 20–24 px without a compelling reason.
- Use one coherent English type family suitable for the subject. Check glyph coverage and first-frame rendering.
- Compose natively for widescreen. Do not simply shrink a vertical composition into the centre of a horizontal canvas.

## Scene design rules
1. Illustrate the subject, not a stock montage. Draw the actual subject of the narration: temples, gateways, canals, reservoirs, landscape, people, tools, inscriptions, maps, or other objects explicitly mentioned.
2. Large, readable hero objects. The main object should be large enough to recognise at normal playback size. For widescreen, distribute environmental objects across the width rather than stacking everything in the centre.
3. Use depth. Build foreground hero objects, midground environment, and subdued background context. Anchor physical objects to a ground line or clear plane.
4. Show actions. Translate verbs into visible events. If water flows, animate its path. If a structure is assembled, reveal the construction stages. If a map route is described, draw the route. If a feature is discovered, reveal it progressively. Do not substitute static icons for described actions.
5. One central event per beat. Avoid clutter. Add no more than four new annotations in one beat.
6. Scene density. Introduce a meaningful illustrated event every 2–4 seconds when the narration supports it. Caption chunks may update more frequently. Major scene changes usually span 8–20 seconds.
7. Continuity. Reuse the same object design, map geometry, colour meanings, and labels throughout the film.
8. Truthfulness. Visuals must match narration. Do not invent statistics, population figures, building methods, exact dates, or archaeological conclusions. If a figure is illustrative, label it clearly as an illustration/example and ensure the voiceover supports it.
9. Full-stage illustration. Scenes should inhabit the full stage. Use cards only for genuine comparisons, data panels, device screens, or source material—not as a substitute for illustrating the subject.
10. Transitions. Prefer morphs, crossfades with subtle blur, or restrained wipes. Avoid repetitive hard cuts and slideshow pacing.
11. Motion. Main objects enter with gentle spring motion; small labels and lines use smooth easing. Add subtle micro-motion to prevent dead stillness, but avoid distracting loops.
12. No unlicensed asset shortcuts. Do not use random stock footage, famous documentary clips, creator thumbnails, or copyrighted music as filler.

## Narration-to-storyboard process
1. Probe the final audio duration and technical properties with ffprobe.
2. Parse the supplied SRT and validate it against audio duration: first cue, final cue, overlaps, gaps, malformed cues, and cues outside the audio.
3. Run speech recognition with word timestamps even when an SRT exists, where available. Align SRT words to ASR words; preserve the supplied script wording when it is the approved narration. Report uncertain mismatches instead of silently rewriting.
4. Produce timing metadata (for example timing.json) containing audio duration, cue boundaries, word timings, chapter markers, and any alignment warnings.
5. Read the complete narration/SRT in sequence. Extract nouns, places, people/roles, materials, processes, actions, dates, quantities, and stated uncertainties.
6. Translate each beat into a storyboard entry with: time range, narration cue, foreground/midground/background objects, ground plane, visible action, annotations, transition, and source/claim note.
7. Read the scene-pattern and illustration references before coding. Choose patterns such as reveal, misconception correction, process, cause chain, comparison, map journey, mechanism, timeline, recap, callback, and outro.
8. Keep one coherent visual world. Reuse the same Angkor Wat silhouette, moat geometry, map, baray/reservoir shapes, and water-flow language wherever they recur.
9. Implement the storyboard in the project's Remotion pipeline.
10. Render a short representative proof first. Review it at full 1920x1080 size. Do not render the entire 49-minute film until visual quality, captions, and timing pass review.

## Audio, SRT, and captions
- The voiceover must remain intact. Do not trim meaningful words or alter playback speed.
- Use the supplied SRT as the textual source, but compare it with ASR word timestamps and the approved script.
- Correct only high-confidence transcription errors. If the audio cannot be directly inspected, do not pretend uncertain corrections are confirmed; list them for review.
- Captions should be broken into short readable chunks (normally up to 3 words and about 24 characters, with punctuation breaks honoured). Keep captions in a consistent safe area.
- Word highlight and scene entrances must be aligned to the actual spoken word start, not proportional estimates.
- If ASR is unavailable, use SRT cue boundaries and report the limitation; do not fabricate word-level precision.
- Verify that the last subtitle ends close to the audio end and that no cue is placed over long silence.

## Motion defaults
Use gentle spring motion for hero objects and cards; use smooth easing for small labels, colour changes, camera movement, and path drawing. Avoid elastic overshoot that makes a serious historical documentary feel like a children's cartoon.
- Hero object: fade + rise + subtle scale-in over roughly 0.5–0.7 s.
- Annotation/card: fade + slight rise over roughly 0.25–0.45 s.
- Path/route: animate stroke over roughly 0.6–1.0 s.
- Scene transition: morph or crossfade/blur over roughly 0.4–0.6 s.
- Limit camera moves; no more than two significant moves in one scene.
- Micro-motion should be subtle and support the subject.

## Review and delivery gates
Before delivery:
- Check factual fidelity: every visual claim is supported by narration or cited research.
- Check all scenes against storyboard and narration timing.
- Check captions for exact wording, spelling, punctuation, and sync.
- Check sampled frames throughout the video, not only the opening.
- Check frame size, fps, audio continuity, clipping, black gaps, missing frames, and final duration.
- Watch the complete render or perform a verified full-file playback check. A successful render command alone is not proof of quality.
- Confirm the output MP4 exists and has the expected duration and dimensions.
- Report limitations, unresolved SRT/ASR mismatches, and any illustrative assumptions.
- Never call a render professional, viral-quality, or million-view quality without evidence and review.

## Required deliverables
- storyboard / scene plan
- timing metadata
- final MP4
- final aligned captions (SRT or embedded captions as requested)
- asset ledger with provenance for any external media
- concise QA report: duration, resolution, fps, audio status, subtitle status, and known limitations

## Source package
The owner supplied the original diagram-explainer-style.skill package with four reference files. Keep the package's Bengali reference terminology and detailed drawing recipes available to the production agent. If the package references are not present in this repository checkout, ask the owner to attach/extract them before implementing fine-grained illustration patterns; do not claim that the four reference documents have been copied into the repo unless they are actually present.
