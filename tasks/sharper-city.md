# The city in the screen's own resolution
status: active
priority: high
area: image
branch: r5/sharp

`presentation/map-viewport.js:3-4` caps the city at 1.95 million pixels and 1.6 per CSS pixel. A 1440x900 window on a Retina screen is drawn at 1766x1103 of 2880x1800 (38 %), a 2560x1440 window at 1862x1047. The browser stretches that, and while moving `temporal.js` draws only three quarters of it per axis. Nothing else costs the picture as much.

Direction: temporal super-resolution. The scene is drawn with about as many samples as today, shifted by a fraction of a pixel each frame, and combined over frames into an image at the resolution of the screen. A view at rest converges to a native, supersampled picture. Wires, window bars and railings stop crawling.

- `temporal.js` keeps one source-resolution sample on purpose: an earlier version that fed its own result back went soft. The usual answers are a sharp history filter, clipping to the neighbourhood of the new samples, and a weight from the distance to the nearest sample.
- Terrain at rest comes from `aerial-cache.js`, and vehicles, people and water are drawn over it. The cached layer can converge by itself while the moving things stay correct. They have no motion vectors: no ghosts behind trams, walkers, snow, birds or water.
- `optics.js` computes contact shadows, glow and sharpening at the size of the drawing. Those stay at the source size, only the last pass runs at the screen size.
- Labels, the overlay and the picking of objects use CSS pixels and must not move with the shift.
- `facade-engine.js` and other shaders fade detail by the footprint of a pixel. `detailScale` in `lit-shader.js` exists for this: detail should follow the output resolution, but only as far as the samples can carry it.
- With enough history, four samples per pixel may be more than needed. If two or none look the same, that pays for the output pass.
- Memory grows with the output size. Give numbers, and leave phones as they are unless it is a clear gain there.
- A slow graphics card has to step down by itself: `pacing.js` lowers `quality`. Output resolution goes first, samples next.

Done when: on a 1440x900 window with two pixels per CSS pixel a resting view matches a native drawing closely (give the difference, and pictures side by side of wires, a facade, trees and the skyline), a moving view is sharper than today and free of ghosts, the time per drawing is at most 5 % above today's on the street, rooftop and aerial views, and all tests pass.

Notes:
