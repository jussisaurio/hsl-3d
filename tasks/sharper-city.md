# The city in the screen's own resolution
status: review
priority: high
area: image
branch: r7/sharp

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
- Two commits: the resting view, then the moving view. Figures are in `PERFORMANCE.md` under "The image in the resolution of the screen".
- The limit of 5 % more time does not hold: at rest a drawing takes about 40 % longer on the street and the rooftop and 5 % from high up, moving 20 to 35 %, a sideways sweep twice as long. It was agreed to pay for that with the time that came free in the shaders.
- An image that feeds on itself went soft, so a view at rest is a plain average.
- Vehicles in the collected image left ghosts. Everything that moves by itself stays out, marked with `MOVES`. A new moving material without the mark leaves a trail.
- The shadow of a passing car has the colours of rough asphalt and was collected with it. A comparison of whole neighbourhoods finds it.
- Dotted wires while moving were no fault of the collecting. They took their width from the canvas instead of the smaller drawing.
- Reading the range of allowed colours for each sample alone put fine beads along moving edges. It is interpolated now.
- 65 % of the pixels in each direction while moving, with weaker sharpening, was nearly as clean and about 14 % faster on the street. 75 % was chosen for the sharper picture.
- Two samples per pixel save about 10 % at rest. The picture has not been judged.
- Phones are unchanged.
- Black dots beside people when a view came to rest were 0/0 in `collect`: something moving stood on a place where nothing had been collected. Averaging of thin lamps and the range of allowed colours were blamed first, both wrongly.
- **A city at rest**, asked for later: once the image is complete, houses, streets and trees come from the cache. See `PERFORMANCE.md`, "A city at rest".
- Keeping the scenery alone froze the shadow and the lamps of trams, because the ground draws them. The first rule against that drew everything while any tram was near, and then the cache was never filled.
- Only the rectangle a shadow can reach is drawn anew now. Without half a second of patience it left the shadow as a trail.
- A fainter trail was there before, from the average itself. The first check looked at cars, people and trams that stood, not at a tram that drives.
- At night a passing tram lights two thirds of a street view, so little is saved then.
- The Christmas carousel turned inside the collected image, half ghost, because it shared a mesh with the still huts. It has its own mesh with `MOVES` now, and the huts are kept.
- Since the windows of trams light the road, also under dark cloud by day, the rectangle is wider then.
- Bright lines round the shadows of cars, seen by two people on the live site: whatever something moving covered was kept from the first drawing on, with the light of that moment. It showed only where cars stand before the image is complete, and the checks used moving ones.
- Still walls flickered beside windows and cornices, before the cache as well as with it. The contact shade turns with each drawing, and both checks for changes took it for one.
- Still to look at: flags, awnings and water belong to the still scenery and are drawn anew 10 times a second, 20 below 110 m or where water fills more than 3 % of the picture. Below 110 m with that much water nothing is kept.
