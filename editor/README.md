# Documentary Studio — Editor UI

A local-first documentary editing workspace prototype in plain HTML/CSS/JavaScript. No build step or subscription is required.

## Open
Open `index.html` in a modern desktop browser. This is an editor UI prototype, not yet a full nonlinear video renderer.

## Available now
- Import video, audio and image files into a media bin (drag/drop or browse).
- Add scene cards and media clips to a multi-track timeline.
- Select clips and edit name, on-screen text, notes, start, duration and track.
- Split a selected clip at the playhead, delete clips, reorder by dragging clips.
- Preview monitor, playhead controls and timeline zoom.
- Save project metadata to browser local storage and export a portable project JSON.

## Current limitations
- Browser object URLs are session-only; imported media must be re-linked after a browser restart.
- Playback currently advances the timeline playhead; it does not yet composite all media tracks into a real-time video preview.
- MP4 rendering, effects processing, frame-accurate audio mixing, waveform display, subtitle renderer and full undo/redo are not implemented yet.
- Project JSON is an editing manifest, not a rendered video.

## Planned integration
- Remotion: final frame-accurate 60 FPS renderer.
- GSAP: motion graphics and keyframed animation.
- HyperFrames: additional composition/render pipeline.
- Video Shotcraft: shot planning and visual asset orchestration.
- YTB-Editit: editing workflow utilities.
- Earshot: audio and voice processing.

The editor UI is the first tangible application layer. The next milestones are media relinking, actual synchronized preview, renderer adapter, audio/caption tracks, and export validation.