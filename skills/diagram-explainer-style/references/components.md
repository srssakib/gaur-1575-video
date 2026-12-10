# Annotation component specifications

Read after storyboard and before implementation. These are supporting annotations layered over the main illustration; they must not replace the hero artwork.

## Scaling and placement
The original reference measurements use a 1080 px wide 9:16 canvas. For this project, use the native 1920×1080 widescreen layout and calculate all component sizes from a shared layout preset. Do not scatter hard-coded coordinates across scenes.

## Background
Use the project background token. A subtle dotted grid and low-opacity central glow may be used if they do not compete with the hero illustration.

## Step tabs
Use three centred capsule tabs with consistent height, spacing, and type size. Active tab uses the accent token and on-accent text; inactive tabs use a raised surface, border, and muted text. Advance only when the narration advances.

## Caption pill
Use a stable safe-area position and a readable pill with a subtle border. Words sit inline with generous spacing. Highlight the currently spoken word with the accent token; past words use primary text; upcoming words use muted text. Keep captions clear of the YouTube player controls.

## Flow paths and lanes
Use a broad band for a major flow, with a restrained dashed centre line. Use narrower paths for secondary signals. Animate the path progressively and make moving dots follow its geometry. Do not use a path as decoration: it must represent a narrated route or process.

## Cards, chips, labels, stamps
- Cards are for real comparisons, source extracts, data panels, or device screens—not a default container for every scene.
- Metric chips show only values stated in the narration.
- Labels attach to the relevant object with a clear leader line where needed.
- Stamps communicate a clearly narrated status; avoid decorative badges.
- Rulers and measurement marks require a stated scale or explicitly illustrative labelling.
- Keep no more than four new annotations in a single beat.

## Layout and legibility
- Keep essential text inside safe margins.
- Use one coherent type family and consistent type scale.
- Main illustration should occupy the stage; annotations should remain secondary.
- Check captions, labels, and small diagram text at actual playback size, not only in a zoomed editor preview.
- Do not rely on colour alone to distinguish states; combine colour with shape, label, or position.
