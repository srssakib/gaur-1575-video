# Code templates and implementation notes

Read when implementing timing, captions, scene layout, reusable components, and Remotion animation.

## Timing and caption helpers
Use real audio-derived word timestamps wherever possible. Do not distribute words proportionally across a cue and describe that as word-level sync; proportional timing is only a fallback and must be labelled approximate.

A word chunker should:
- group normally up to 3 words and about 24 characters;
- break on punctuation;
- break at a pause greater than roughly 0.45 seconds;
- retain exact word start/end times;
- expose the active word for highlighting.

SRT parsing must handle CRLF, comma or period millisecond separators, cue text with markup, malformed cues, overlaps, and out-of-order cues. Sort cues and report/correct overlaps only under the project's approved policy. Never silently change the approved narration wording.

## Project structure
Suggested Remotion structure:
```
src/
  theme.ts          // semantic colour tokens
  layout.ts         // ratio-specific canvas, zones, caption metrics
  motion.ts         // spring/easing presets
  timing.json       // word and cue timing
  corrections.json  // subtitle correction log and uncertainties
  scenes.ts         // scene list and cue associations
  art/              // reusable illustrated objects
  components/       // captions, paths, chips, cards, labels
  scenes/           // scene implementations
  Root.tsx
```

## Layout presets
For this Angkor project use native 16:9 1920×1080 at 60 fps, unless the project owner changes it. Keep all coordinates and sizes in a shared layout file. Compose for widescreen rather than shrinking a vertical design into the middle of a horizontal canvas. Safe margins should be at least 100 px. A practical starting stage is y=160–850 and captions around y=940, adjusted after a full-size proof.

## Motion and paths
- Use spring motion for hero object entrances and smooth easing for labels, line drawing, colour changes, and camera movement.
- Hero entrance: fade + rise + subtle scale-in over about 0.5–0.7 s.
- Annotation entrance: fade + slight rise over about 0.25–0.45 s.
- Route drawing: about 0.6–1.0 s, tied to the narration cue.
- Scene transition: restrained morph/crossfade around 0.4–0.6 s.
- Limit significant camera moves to two per scene.
- Use path-length helpers to position moving dots on a curve. Keep path geometry and dot positions deterministic across renders.
- Use SVG patterns or memoized components for repeated structures such as window grids.

## Audio and captions
- Preserve the supplied voiceover; do not time-stretch it to force a runtime.
- Validate SRT cue boundaries against the actual audio duration.
- Align words with ASR/forced-alignment timestamps where available.
- If only cue-level timestamps exist, any intra-cue word timing is approximate and must be reported.
- Keep captions concise and readable, normally up to 3 words per chunk, with punctuation and pauses respected.
- Verify that the final cue ends near the end of the audio and that captions do not cover essential artwork.

## Rendering and QA
- Keep audio intact and mux it into the final render.
- Use H.264, CRF around 18, yuv420p, and AAC as practical delivery defaults.
- Inspect first, middle, and final frames plus a contact sheet of all scenes.
- Check black gaps, missing frames, caption clipping, resolution, fps, audio continuity, and actual runtime.
- A successful render command is not evidence of visual quality; inspect the result at full resolution before approval.
