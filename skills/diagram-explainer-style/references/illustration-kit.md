# Illustration kit: flat 2D objects and whole-object animation

Read before storyboarding and before building reusable artwork components.

## Core visual language
- Draw recognisable, flat icon-like silhouettes with theme fills, 3–5 px outlines at the 1080×1920 reference scale, and only one or two highlights.
- Silhouette first: a bus must read as a bus, a building as a building, a road as a road. Add details only after the silhouette works at normal playback size.
- Reuse the same design, scale logic, colours, and names throughout the film.
- Hero objects receive the most detail; environment objects are simpler; background silhouettes are subdued.
- Do not depict real people, celebrities, copyrighted characters, or company logos/packaging unless approved assets are supplied.
- Set each object's local origin at its ground-contact point (bottom centre) where practical, so it can sit naturally on a ground line.

## Fallback ladder
1. Full illustrated object: hero people, vehicles, buildings, devices, animals, trees, roads.
2. Simple silhouette: background environment, crowds, secondary objects.
3. Small outline symbol: only supporting symbols or abstract concepts.
4. Dots, particles, paths, and colour fields: only when the subject itself is data, signal, heat, crowd, or wave. Never replace a narrated person or physical object with a dot.

## Whole-object motion vocabulary
- Move: translate the complete object along an eased path; optional subtle 2–6 px bob and ±2° tilt.
- Pop in: rise, fade, and scale from about 0.9 to 1.
- Idle: subtle 2–3 px drift over about two seconds.
- Pulse: scale 1 → 1.08 → 1 to emphasise a narrated event.
- Tilt: rotate the whole object about ±10–15° when weight or impact is described.
- Flip: horizontal direction change.
- State change: interpolate fill colour or use lit/dim variants.
- Swap: crossfade between complete static poses (e.g. standing/pointing/holding); do not rig individual limbs.
- Optional single loop: wheels, gears, propellers, or drifting clouds.
- Moving environment: scroll road markings or background buildings to reinforce vehicle movement.

## Object recipes
- Person: simple full-body icon with head, hair, torso, legs and arms; use complete static poses such as stand, point, or hold. Crowds reuse the component with varied scale/colour and lower contrast.
- Vehicle: side silhouette with body, windows, door, wheels, and one stripe. Train uses linked carriages; boat uses hull and sail/roof.
- Aircraft: elongated fuselage, tail, wing shapes, and small window dots.
- Road: broad asphalt strip, edge lines, moving dashed centre line; rail is parallel lines with sleepers; river is a wavy band.
- Building: block silhouette, roofline, window grid, door, and a restrained sign shape. Use typology-specific details sparingly.
- Device/machine: recognisable phone, laptop, server rack, camera, clock, gear, pump, or panel. Show UI only if the narration mentions a screen/app.
- Nature: tree, mountain, cloud, sun, wave, leaf, or flower from simple grouped shapes.
- Small props: book, cup, bag, box, coin, note, letter, lock/key, or bulb.
- Abstract concepts: use familiar metaphors (coins for money, clock/calendar for time, file/dot flow for data, speech bubbles for opinions).

## Making invisible things visible
Use cutaways, magnifier lenses, exploded layers, signal/heat waves, animated particles, sequential path lines, paired comparison states, and scale transitions. Every metaphor must be clearly illustrative and must not imply facts absent from the narration.

## Reaction rules
- Touch/press: ring pulse at contact point and a visible state response if the narration says it works.
- Failed action: same attempted contact but no target response; do not add an unsupported X mark.
- Pick up/carry: move the whole prop with the person/object and show a slight tilt.
- Send/speak: animate a bubble or dotted path to the target; target responds on arrival.
- Switch on: illuminate components one by one.

## Illustration QA
Create a contact sheet with captions and annotations disabled. Can the event be understood from the drawing alone? Hero objects should be recognisable and generally at least 120 px (90 px in 16:9 at the equivalent scale). All motion should affect complete objects, not detached limbs.
