# Documentary Studio — Main Editor

Open `index.html` in a modern desktop browser (or serve the repository folder locally).

## Editing
- Import video, audio and image assets by browsing or drag-and-drop.
- Seven independent tracks: Video, B-roll, Graphics, Voiceover, Music, SFX and Subtitles.
- Add media to the timeline, add title/graphic cards with **+ Scene**, and double-click the Graphics or Subtitles lane to create a clip at that time.
- Drag clips to move them between times/tracks; drag the gold handles to trim. The Inspector edits timing, source in-point, track, volume, title text and captions.
- Split at playhead, delete, zoom, seek and play/pause. Space toggles playback, S splits, Delete removes a selected clip, and arrow keys move one frame.
- Video/image preview and audio playback are synchronized to the timeline playhead. Captions appear over the monitor.
- Save stores the edit decision list in browser local storage. Export downloads the project JSON and a 60-fps render manifest.

## Project interchange
The `.documentary.json` file contains a frame-rate-locked project model (1920×1080, 60 fps), media metadata and track/clip timing. Original media files are not embedded; keep them separately and re-import them after opening a project.

## Current boundary
This is the working browser editor and edit-decision-list stage. It does **not yet** encode a final MP4, package media into a portable project, provide GPU effects, or render the five upstream tools' pipelines as a single export. The exported render manifest is the stable hand-off contract for the next Remotion/HyperFrames render integration.

## Phone + cloud workflow
- The editor has a phone layout; open `editor/index.html` from the deployed GitHub Pages site or a static host.
- Import media and export the `.documentary.json` project. Each imported asset now receives a planned path such as `media/asset-id-filename.mp4`.
- In the repository, upload each original media file into `public/media/` using that exact filename, and commit the exported project JSON at `generator/output/editor-project.json`. Keep the `publicPath` values matching those uploaded files.
- On GitHub, open **Actions → Cloud Render Documentary Studio → Run workflow**. Keep the default project path or enter the committed JSON path. The MP4 is rendered on GitHub's cloud runner; download it from the completed run's **Artifacts** section.
- Cloud render is currently a manual GitHub Actions workflow. It does not yet upload phone-selected files directly from the editor, and the browser preview's temporary media links are not saved into the project.
- Large source videos may exceed GitHub's normal file upload limits. This workflow needs the project JSON and all referenced media committed in the repository before it can render.
