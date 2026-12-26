# Every pass of the picture on WebGPU: what each one needs
status: review
priority: critical
area: performance
branch: r8/gpu-passes

Part of `tasks/webgpu-renderer.md`. Everything that is not the main pass: shadows, mirrors, the temporal pass, finish, air, the cached scenery, clouds and light fields. They keep running through Three's `WebGLRenderer`, and `gpu/context.js` stands in for WebGL2 below it. This file says what they ask of that context.

Done when: each pass shows the same picture as WebGL from the same view, by day and night, with its milliseconds of the card beside those of WebGL, and none is slower.

Read from the code of 21b56572 and compared with a recording of the real WebGL calls in street and coast by day, street by night and a pan at 1,300 m. What is a guess says so.

Notes:

## What will break first

The recording agreed with the table and found two things more, both repaired in `gpu/` since: Three asks `texStorage2D` for a broken number of levels (10.58 for 768 × 896, WebGL cuts it off), and `paving.js` uses `RGB5_A1`.

1. **Clears inside a scissor.** WebGPU can only clear a whole target. Three places clear a part and need the rest: the sun map in strips (`sunlight.js`, depth 16 bit), the plots of the light field (`city-light.js`, R16F and depth), the renewed part of a kept view (`presentation/kept-view.js`, RGBA8 and depth with 4 samples, then one sample). Clearing there has to be a drawn rectangle that writes colour and depth, with `loadOp: "load"`.
2. **Images that are drawn once and kept.** A draw left out because its pipeline is not there yet leaves a hole that stays: the sun map (`dirty` is already false), deck shadows, cloud tiles, light field, sky for the sea, kept scenery. `ready-draw.js` reports only what Three itself leaves out. These passes need a number they can read directly after `renderer.render()`, such as `context.missing` counted at the draw call and not at the end of the picture. Then they stay dirty and draw again. That change is mine, in the passes.
3. **The canvas is read in the same task.** `drawImage(canvas)` directly after the drawing: `presentation/film.js` (dissolve), `light-change.js` (`curtain`), `presentation/vehicle-portrait.js` (several tiles of one portrait, each drawn and copied in turn). If a pass is sent only at the end of the task, all three copy an old or empty picture. Needs `context.flush()`, or a flush in a wrapper that they call.
4. **`alphaToCoverage` in targets with one sample.** The `copy` material of `aerial-cache.js` has it and is drawn into 4 samples and into one. Trees, meadow, crowd and lights have it too and are drawn into one sample while the map pans and on phones without samples. WebGL ignores it there, WebGPU refuses the pipeline. Switch it off when the target has one sample.
5. **Depth written by the fragment shader** (`copy` in `aerial-cache.js`) together with `alphaToCoverage`, `depthFunc: Always` and different blending for colour and alpha, 4 samples. Must be one value for all samples, as in WebGL.
6. **Depth resolved from 4 samples to 1.** WebGL gives one of the samples. The pass that does it should take sample 0 with `textureLoad`, not a mean: `finish.js`, `air.js` and `temporal.js` compare with exactly 1.0 for the sky. That WebGL on this Mac takes sample 0 is a guess, to be checked by picture.
7. **Shadow comparison with `RepeatWrapping`** on a 16 bit depth texture, linear, `LEQUAL`. The window scrolls round in 8 × 8 cells, so clamping shows seams.
8. **Viewport and scissor** have to be cut to the target. WebGPU treats a rectangle outside as an error.
9. **Polygon offset** on 16 bit and 32 bit depth. One unit means a different distance per format. Three asks for `DEPTH_COMPONENT16` and `DEPTH_COMPONENT24`, on Apple cards the second is stored as `depth32float`, as far as I know. Offsets for squares made from points stay valid, for real points and lines WebGPU refuses them.
10. **Mip levels** are asked for in every drawing of the water mirror (RGBA8) and in rain (RGBA16F, two targets), once per finished cloud map (RGBA8, 3456 × 768) and once for the cloud noise, a 3D texture. `gpu/volume.js` makes the levels of the last one, within half a step of 255 of the mean of eight texels.

## The passes

Sizes for the desktop, small devices in brackets. `s` is `renderer.sceneSamples`: 4, or 0 on small devices that are not touch screens. The main picture is 1766 × 1103 here, the canvas 2880 × 1800. Depth is a texture where it says so, otherwise a buffer nobody reads. All small targets are linear, `clear` means the whole target.

| Pass | Target | Reads | When | Asks for |
| --- | --- | --- | --- | --- |
| **Sun map** `sunlight.js` | 2048² (1024²). R8 that nobody reads. Depth texture 16 bit, compare `LEQUAL`, linear, repeat | - | Only when the sun, the houses or the cell change. Whole, or 1 to 4 strips from the air | Scissored clear, offset 1.6 / 1, colour mask off, one material for all, multi-draw. **Survives** |
| **Deck shadow** `deck-light.js` | 1024² (512²) per ship type. R8 that nobody reads. Depth texture 24 bit, compare `LEQUAL`, linear, clamp | - | Heading changes by 0.5° or a new hull | Clear, offset 1.1 / 3, colour mask off. **Survives** |
| **Light field** `city-light.js` | City 2048² (1024²) R16F with depth buffer, nearest. Three of R16F, one of RGBA16F, linear. Two atlases 2048 × 1536 RGBA8, linear | Each other, R16F and RGBA16F filtered | A step per picture after the city or the sun changes: 16 plots, 2 filters, up to 11 sweeps, 12 levels | Scissored clear to (0, 0, 0, 1), drawing on without a clear, ping-pong, **blending into RGBA16F**. **Survives**, also half finished |
| **Clouds** `clouds.js` | Two of 3456 × 768 (1728 × 384) RGBA8, trilinear | The other map, 3D noise RG8 with mip levels | One tile per picture, 240 (64) tiles and 8 strips | Viewport and scissor, no clear, mip levels with the last tile. **Survives** |
| **Sky for the sea** `sea-sky.js` | 2 : 1 RGBA16F, linear, no depth | - | Each 200 ms or when the sky changes | Two halves of 256², no clear. **Survives** |
| **Vehicle surroundings** `vehicle-reflections.js` | Sheet 256² (96²) RGBA8, `s` samples, depth buffer. Cube 256² (96²) RGBA8, linear, one level | - | One of 4 faces per update | `blitFramebuffer` from samples to a cube face, bound directly through `state` and `properties`. Cube **survives** |
| **Mirror of the water** `reflection.js` | 480 × 288 (224 × 160) RGBA8, `s` samples, depth buffer, trilinear | Sun map | Each 48 to 80 ms by the water, 550 ms at rest | Clear to transparent, resolve, mip levels, front faces as in the main pass. **Survives** |
| **Mirror of a window** `glazing.js` | 640 × 384 (320 × 192) RGBA8, `s` samples, depth buffer, linear | Sun map | Each 60 to 240 ms near a pane | Clear, resolve. **Survives** |
| **Main picture** `optics.js` | `full` RGBA8, `s` samples, plus a border of 36 or 68 px. Depth texture 24 bit, nearest | All above, the wet mirror of the drawing before | Each picture | Resolve of colour, of depth only when somebody reads it (`resolveDepthBuffer`) |
| **Kept scenery** `aerial-cache.js`, `presentation/kept-view.js` | RGBA8, linear, one sample. Depth texture 24 bit, nearest | `full` with its depth | At rest each 490 ms, moving vehicles renew a part, panning from the air up to 3 pictures | Writes depth, coverage, scissored clear, blending of alpha alone. Then the moving things are drawn on top, into `full` or, panning, into this target with one sample. **Survives** |
| **Mirror on wet roads** `wet-mirror.js` | Two of up to 1080 px width, RGBA16F, trilinear, one with anisotropy 8, no depth | `full` and depth, the other one at levels 0 to 6, lamps 96² RGBA32F nearest | In rain, every second drawing | Mip levels twice. Read by the **next** drawing |
| **Air** `air.js` | Two at 1/4, RGBA8, no depth | Depth, sun map with comparison | Each picture when the air is not clear | - |
| **Contact shade and glow** `optics.js`, `sun-shafts.js` | 1/2, 1/6 and 1/12, RGBA8, no depth | `full`, depth, each other | Each picture, not when a kept one is shown unchanged | - |
| **Survey** `temporal.js` | Four at once, at the size of the picture, one sample: RGBA8 × 3, RG16F. 28 bytes per pixel, the limit is 32 | `full` 9 times, depth 5 times, glow, air | Each picture | 4 outputs, own filter per texture |
| **Collect** `temporal.js` | Two of canvas size, RGB10_A2, linear | Survey, the picture before | Each picture, not when nothing is new | Ping-pong. **Survives** |
| **Present** `temporal.js`, or `finish.js` | Canvas | Collected image, glow, air | Each picture | Canvas turned round |
| **Portrait of a vehicle** `optics.js`, `presentation/vehicle-portrait.js` | `full` of its own, no depth texture, then canvas | - | Once per selected vehicle | Canvas read in the same task, viewport in a corner |

Without samples and passes (small devices) the city goes straight to the canvas, which then has a depth buffer of its own (`depth: !smooth` in `renderer.js`).

Targets of 1 × 1 to 4 × 4 in `metro.js`, `prime-mesh.js`, `variant-warmup.js`, `world.js`, `light-change.js`, `presentation/first-minute.js`, `presentation/moving-layer.js` and `presentation/rehearsal.js` exist only to build WebGL programs. On WebGPU they still work as a way to ask for pipelines, but only if format **and** samples match those of the real target. They go when WebGL goes.

## Raw calls outside Three

| Call | Where | Meaning |
| --- | --- | --- |
| `multiDrawElementsWEBGL`, also instanced | `harbor.js`, `monument-draw.js`, `presentation/regional-backdrop.js`, `reflected-bank.js`, `survey-view.js`, `carriage-view.js` | More ranges with the state of the draw before. Without the extension each has a loop, so it can be missing |
| `blitFramebuffer`, `__webglFramebuffer` | `vehicle-reflections.js` | See above |
| `fenceSync`, `getSyncParameter`, `deleteSync` | `presentation/ready-draw.js`, `presentation/phone-pace.js`, `overview-programs.js` | Is the card done? `onSubmittedWorkDone` answers it. `phone-pace.js` measures with it, so nothing may be left out while it does |
| `beginQuery(TIME_ELAPSED_EXT)` | `frame-monitor.js`, `gpu-stages.js` | Local measuring only |
| `copyTexSubImage`, `readPixels` | nowhere in the app | - |
| `copyTextureToTexture` | `great-hall.js` (layers of an array, R8 from an `ImageBitmap`), `presentation/night-ground.js` (strips, mip levels with the last) | Uploads |
| `getContextAttributes().antialias` | `crowns-afar.js`, `meadow.js`, `vegetation.js` | Must be false |
| `webglcontextrestored` | `sunlight.js`, `city-light.js`, `clouds.js`, `sea-sky.js`, `temporal.js`, `stops.js` | Marks kept images as empty |

## What the core can rely on

- **No buffer with 4 samples is needed after its resolve.** Everything drawn into one afterwards starts with a clear. The one that looks like an exception, the renewed part of a kept view, clears its own rectangle and nobody reads beside it. So colour and depth can be thrown away without asking (`storeOp: "discard"`). Three itself asks for that only on one headset browser, so no `invalidateFramebuffer` will come.
- Nothing reads a target while drawing into it. All ping-pongs use two textures.
- No integer targets, no stencil, no blending of more than one output.

## The same picture?

Every render target read back from both, the same view, build e10d8495, mean difference per value of 255.

| | Street by day | Harbour by night | Coast by day |
| --- | --- | --- | --- |
| Main picture, 0.1 % of the values differ by more than 2 | 0.02 to 0.04 | 0.02 to 0.04 | 0.02 to 0.04 |
| Collected picture | 0.03 | 0.09 | 0.22 |
| Screenshot | 0.155 | 0.129 | 0.289 |
| Values of the screenshot that differ by more than 2 | 0.22 % | 0.49 % | 1.27 % |

Light field, glow, sky for the sea, air, depth of the city and the mirror of the water are practically equal (mean below 0.02). WebGPU reported no faults and no missing draws. Enlarged crops look the same to the eye.

WebGL compared with itself gives a difference of zero in every target of the street by day, so the method is exact. Only the cloud maps differ there too, and by far more (mean 21 instead of 0.2), so their edges depend on the moment and are no fault of the port.

The sun map is the same in every value (mean 0.000, real depths from 0.467 to 1), read again from build 4a087a82.

Not compared: rain, snow, a moving camera and rides. The city moved to WebGPU for everybody before that, and from then on the live picture counts.

One quiet run, turning picture, whole picture with its script, WebGL to WebGPU: street by day 4.60 to 5.22 ms, harbour by night 5.61 to 5.61, coast by day 4.40 to 4.89. So by day it was slower by 0.5 to 0.6 ms.

## What each pass costs

`tools/pass-times.js` puts the timer of WebGPU into each pass of the running picture. Quiet machine, camera turning, 90 pictures, canvas 2880 × 1800, milliseconds of the card for each picture. Passes overlap on Apple cards, so each is counted from the end of the one before.

| Pass | Street, day | Street, night | Coast, low sun | Harbour, night |
| --- | --- | --- | --- | --- |
| Main picture | 2.62 | 2.56 | 2.30 | 3.54 |
| Collect | 0.84 | 0.93 | 0.96 | 0.52 |
| Present | 0.29 | 0.36 | 0.30 | 0.29 |
| Clouds, one tile | 0.25 | 0.28 | 0.27 | 0.27 |
| Survey | 0.15 | 0.15 | 0.15 | 0.15 |
| Copy to the canvas (`finish` in `gpu/context.js`) | 0.09 | 0.12 | 0.10 | 0.10 |
| Depth from 4 samples | 0.06 | 0.09 | 0.06 | 0.06 |
| Air, contact shade, glow, five passes | 0.09 | 0.14 | 0.10 | 0.09 |
| Mirror of the water | - | - | 0.02 | 0.05 |
| **All** | **4.37** | **4.53** | **4.20** | **4.93** |

Three runs of the street by day gave 4.35, 4.37 and 4.55 ms. A fourth, the first of its turn, gave 7.77 with every pass slower, so the first view of a run is not to be trusted. Differences below 0.1 ms mean nothing.

Tried and taken back: a tile of the clouds drawn beside the map and copied into it, so that the card need not load and store the whole map of 10 MB. A tile cost 0.289 ms there and 0.279 to 0.289 in the map. The march through the cloud is what costs. What would help is fewer tiles: the map is drawn again without a pause, also where no sky is to be seen.

The canvas now gets its depth in `gpu/context.js` only once a draw tests one. Before, each picture cleared and stored 20 MB for the last pass, which has no use for it. The 367 cases of `tools/gl-proof.js` give the same result with and without it.

## On a phone

The iPhone of the owner (Safari 27.2, build e0076ac1) reported 36.8 ms of the card for a picture of 353 x 628 with 4 samples, in 10 passes. Below is the same page in Chrome for Testing on a Mac (M4 Pro), 402 x 714 drawn at 353 x 627, where a visit begins, by day, with the camera moving. **The machine was busy: read the shares, not the milliseconds.** `node tools/pass-times.js --views opening,opening-night --grade .549` lists them. A pass counts from the end of the one before, since passes overlap on Apple cards.

| Pass | Target | Load, store | Runs in | Draws | Triangles | ms when it runs |
| --- | --- | --- | --- | --- | --- | --- |
| City | 353 x 627, RGBA8 and depth 32, 4 samples | clear; colour resolved and thrown away, depth stored | every picture | 198 | 571,000 | 1.25 |
| Clouds | 1728 x 384, RGBA8, fixed | load, store | 35 to 51 % | 1 | 1 | 0.76 |
| Kept city | 353 x 627, RGBA8 and depth 32 | clear, store | every picture | 1 | 1 | 0.01 |
| To the screen | 353 x 627, BGRA8 | clear, store | every picture | 1 | 1 | 0.01 |
| Sky for the sea | 512 x 256, RGBA16F, fixed | load, store | 8 % | 1 | 1 | 0.03 |
| Sun map | 1024 x 1024, depth 16, fixed | clear, store | 34 times under the title | about 113 | 4 million in all | not known |
| Ship shadow | 1024 x 1024, R16F and depth, fixed | clear or load, store | 80 times under the title | about 48 | 2.3 million in all | not known |
| Light field | 1024 x 1024, RGBA16F and R16F, fixed | clear, store | 45 times under the title | 1 to 8 | 0.1 million in all | not known |

No survey and no collect pass runs there. After the title nothing but the first five ran in 32 s at rest.

**Is there an edge where a tile based card runs out of room for its corners?** A guess of mine, and the Mac does not confirm it: small random triangles in one pass of 353 x 628 take about as much longer as there are more of them, up to 3.5 million. 224 bytes between the shaders instead of 32 cost 2.6 to 4.4 times as much from 570,000 triangles up. No samples at 1.5 times the pixels were 6 % dearer to 22 % cheaper than 4 samples. An iPhone has less room and may behave differently, only a run on it can tell.

What was done for phones:

- **Clouds rest.** A finished sky stays for 10 s, then one tile in every second picture, and never more than one a picture, where a flight of over 2 km asked for 4 to 7. Nothing is drawn below the ground, on a computer neither. Counted: 848 to 202 passes in 32 s at rest.
- **Masts.** The lamps of squares have 196 to 970 triangles each. Where their stem is thinner than 1.5 pixels, on that screen from 100 m up, a phone draws plain ones of at most 20, and none below a quarter of a pixel, from 600 m up. 278 masts from 316 m: 86,990 to 4,326 triangles. The first picture of a visit: 400,625 to 312,107 triangles for everything. Pictures from 316 m by day and night and from 720 m differ by 0.02 of 255 in the mean. Not looked at: the moment when they go at 600 m.

**Counts before this line are too low or too high.** Three leaves out what walls, landmarks and the harbour draw in further ranges after an object (144,000 triangles in 99 draws of that view), and the tool took a point for 1.33 triangles where the card gets 2. Both are repaired, `counts.triangles` in `gpu/context.js` too, and all three ways give the same number now: 566,676 by night.

The first picture of a visit on a phone, camera moving, triangles that the card gets:

| | Before | After |
| --- | --- | --- |
| By night, in the Christmas season | 566,676 | 422,986 |
| By day | 452,274 | 405,062 |

- **The night** was dearer by the Christmas lights (109,000) and stars (3,600). A bulb is a third of a pixel there. A phone draws one for eight, four or two with their light, the ground light in cells of 7 m instead of 3.5, and no garlands or lanterns below three pixels: 109,000 to 16,000. Nobody draws stars while the picture shows no sky.
- **City lines**, 34,800 to 8,000. Four fifths were marks of large roads. The shader multiplies them with zero at night, so no device draws them then, and on a phone they are a fifth of a pixel by day.
- **Vehicles**, 34,000 to 13,400. Cars below twelve pixels have 14 triangles instead of 46, trams, trains and buses lose the parts below 60 cm.
- **Masts** grow out of the ground between 380 and 600 m. Before, one saw them go at 600 m by day.

Old and new pictures at the owner's size, opening and 300 m by day and night and 150 m by night, differ by 0.01 to 0.09 of 255 in the mean.

What is left by night, largest first: walls 105,500 in 31 draws, landmarks 62,000 in 5, crowns of trees from afar 40,300 in 7, one mesh of a tile with `surfaceId` 34,400 in 3, one of a group with only places and `uv` 32,100 in 4, waterfront 21,600 in 16. The two without a name have not been looked up. The budget of 150,000 is still far away.

### The same picture, two rounds later

All counts from here on: `gl.counts.triangles`, phone size, camera moving, Chrome for Testing on a Mac. No iPhone has measured what they save in time.

| | Before | f2d5afc3 | 423aa12b (merged) | This round |
| --- | --- | --- | --- | --- |
| By night | 422,986 | | 348,101 in 177 draws | 270,709 in 157 draws |
| By day | 405,062 | 322,879 (at 0db5e600) | 329,851 in 168 draws | 252,459 in 148 draws |

The first of the two rounds: station and waterfront have their wide surfaces first in the index (`broad-first.js`), the backdrop is triangulated to within 1 m (`relief-index.js`), far trees are pairs, fours and eights of a phone (`crown-groups.js`), landmarks have copies with larger cells (`monument-draw.js`).

The second, by night:

| Kind | 423aa12b | Now | How |
| --- | --- | --- | --- |
| Surveyed walls | 105,505 | 72,965 | `from-above.js`: a second index over the same corners, for the eye of a phone 600 m above the roofs or more |
| Street lamps, the plain poles | 19,584 | 0 | not drawn from 600 m up, the light stays |
| Ground of the tiles | 32,124 | 23,996 | `flat-ground.js`: sea, quays and level squares are fans, streets keep the triangles they lie on |
| Landmarks | 40,748 | 34,145 | cells of four pixels of a phone instead of three |
| Stone on Kauppatori | 5,064 | 104 | thin parts last in the index |
| Trees from afar | 33,646 | 33,646 | joining them sooner won 3,200 and made the forests of the suburbs coarser, taken back |
| Station and waterfront | 27,937 | 22,360 | surfaces below .6 pixels go instead of .4 |

**How the walls are chosen.** `bake-from-above.js` draws the houses of each tile from 32 directions at 20, 35, 60 and 80 degrees, with the pixels of a phone at 600 m. A face stays if it fills nine pixels of one picture, or if a hole of two by two pixels would open without it, in a roof even of one. 354,479 of 481,127 faces stay. The 80 degrees brought back 3,531 of them, the closed roofs 12,724: before, lit walls shone through dark roofs as single dots by night. It costs 60 KB of download, on phones only, and an index of about 0.7 of the first one on the card. Filmed in 20 single pictures at phone size, all walls against the short list: pixels that blink (there and back by more than 16 of 255) are 0.252 against 0.244 % in a slow drag by night and 0.109 against 0.108 % in a slow drag and turn at 74 degrees, 760 m away, by day.

**Tried and not taken for the walls.** Only the faces that look at the eye: 79,000 triangles in 418 ranges with cells of 150 m, too many draws. A list for each quarter of the horizon: a sheet spans up to 90 degrees seen from the opening, so little is won for four more indices. Snapping corners to 1 m: 98,301 to 73,800, but 60,000 more corners. Collapsing edges on top of the list, three tiles tried: 110,787 to 90,025 faces at 0.7 m and 87,911 at 1 m, about a fifth. The opening would have about 59,000 instead of 73,000 (worked out, not counted) and needs a file of its own; two thirds of what is left are faces over 8 m², so the houses themselves are the number. 2.5 m gives 30 % and is plainer. A list sorted by where the faces look: 73,000 to 79,000 with more draws.

### Station and landmarks

Counted in Node at phone size, triangles and ranges:

| Station seen from | Before | Now |
| --- | --- | --- |
| Kaivokatu | 57,041 in 64 | 32,977 in 38 |
| End of a platform | 42,272 in 57 | 20,864 in 29 |
| On a platform | 18,944 in 138 | 16,128 in 66 |
| More than 100 m up | 66,373 | 45,563 |

Platforms and wires are cut only where they bend (`straighten`), the sides of boxes that lie in others are left out (`buried-faces.js`), and each cluster knows from how far its widest triangle is still seen (`clusterReaches`), so that far ends go although the eye stands in the station. The part of the fewer ranges that comes from joining short gaps is not from here.

The far copies of the landmarks are no longer made of cells of 2.4 and 4.8 m but by joining edges (`join-edges.js`), with the surface at most 0.3, 0.75, 1.5, 2.2 and 3.2 m off; the last that is less than 1.4 pixels of a phone or 0.7 of a computer is drawn. Every corner that goes stays known to its triangle: finish, direction and light there must still fit where the triangle is wide. Without that Oodi's roof had dark wedges by night. The opening in Node: 30,719 to 18,489 on a phone, 110,625 to 45,202 on a computer. The solar panels of the music centre are separate rows again. So are the windows of Ateneum, which the cells had torn into patches. Joining and the cells before it take about a third of the processor time of the landmarks' worker while the page loads, none in the picture.

Filmed in 24 single pictures at phone size, pixels that blink, before and after: slow zoom across the change of a copy 4.15 and 4.09 % by day, 3.67 and 3.63 % by night; slow turn, 760 to 740 m away by night, 0.194 and 0.208 %.

In the browser, against c5b35685, moving: the opening by night 276,837 to 254,789 (landmarks 34,145 to 18,467, station 12,440 to 6,070), by day 257,707 to 235,659. Kaivokatu at eye level by day, city pass: 419,632 triangles in 480 calls to 406,122 in 425. The base stood 6,100 higher than in the table above; joined short gaps, which save calls, are part of that.

**Where it stops without a plainer picture:** about 255,000 by night, 240,000 with joined walls. Of that the walls are 73,000 and the far trees 33,600 triangles. 150,000 needs coarser houses or fewer trees.

Still open: the depth of the city pass is stored with all 4 samples only to be resolved in a pass of its own. No time saved on phones has been measured on a phone.

### Is the phone ten times slower than it should be?

The question: the city pass took 0.5 to 0.7 ms on an M4 Pro and 13.7 ms on an iPhone 18 Pro in low power mode, both at 353 x 628. **The two numbers did not mean the same.** One recorded picture drawn 40 times in a row, against the same picture alone after a rest, as the phone times it. Chrome on the M4 Pro, quiet machine, one run for each view, by day, 60 pictures (10 rounds for the 40), median ms with the best in brackets:

| | 1,400 m, 208,046 triangles | Street, 200,230 triangles |
| --- | --- | --- |
| 40 in a row, each | 0.54 (0.52) | 0.34 (0.32) |
| One, 60 pictures a second | 1.31 (0.63) | 0.95 (0.45) |
| One, 30 pictures a second | 2.75 (0.96) | 1.99 (1.81) |

The same work reads 5 to 6 times higher at 30 pictures a second, most likely because a card with little to do lowers its clock. Against 2.75 ms the phone's 13.7 is a factor of 5, not 25. The views differ, and the phone's number is a median of 9 pictures between 11 and 2,415 m. A phone's card in low power mode can explain that much, so there is no sign of a hidden 10x, but it is no proof that there is none.

The stamps of the phone are in doubt too. The report without low power mode said "passes 9.1 ms" and "done 4 ms later", with low power mode 13.1 and 8. Work cannot take longer than the wait for it. But the two came from different pictures, some of them at rest. `?report` now gives both for the same pictures. On the Mac with a real clock: passes 0.8 ms, wait 1.8 ms, 15 pictures.

Counted from recorded moving pictures at phone size by day, 1,400 m, 330 m and street:

| Suspect | Count | Verdict |
| --- | --- | --- |
| Loading and storing attachments | 7.1 MB for the whole picture in 9 passes. Loaded is only the sky for the sea, 1 MB in and out, in 2 of 24 pictures. The 4 samples of colour are dropped, those of depth stored (3.4 MB) because the next pass resolves them | Too little for milliseconds |
| `discard`, alpha to coverage, blending | Opaque first: 160,000 of 208,000 triangles from 1,400 m, 115,000 of 190,000 from 330 m, 92,000 of 200,000 on the street. `frag_depth` nowhere | Order is right. On the street 38,000 triangles use `discard` with alpha to coverage |
| Numbers from vertex to fragment | Mostly 7 to 13 for a corner, at most 25 MB if no corner is shared | Not large. One kind passes 46, for 4,700 triangles |
| Texture reads in the vertex stage | At most 3 in the text of a program, uniforms up to 2 KB | Small |
| Compute between passes | In 1 of 24 pictures, before the first pass of the picture | No |
| Index ranges that Safari checks again | Slow turn: 0.1 to 7 % of the corners in each picture, at most 3.8 % with `+range blocks`, which doubles the draws from 1,400 m | Not the constant cost. A fast drag was not counted |

WebKit can also split a pass after many such checks. By its source that is for older Macs, not for iPhones.

Not done: the same by night, and none of it on a phone. No new switch came out of it for `?report=parts`: "one pixel", "1/4 triangles", "+city twice", "4 samples", "backs" and "+range blocks" already ask what is left.

## What can go or be merged on WebGPU

Not before the picture is the same. The savings are guesses until measured.

| Change | Why |
| --- | --- |
| Draw vehicle surroundings straight into the cube face, resolved by the pass | Drops the sheet and the copy |
| Sun map and deck shadow without a colour target | Drops 4 MB and 1 MB of R8 that nobody reads |
| Throw away the depth of the 4 samples when nobody resolves it | Three keeps it, about 32 MB per picture |
| Survey and collect in one compute shader | Drops up to 28 bytes per pixel of the picture between the two |
| Depth read from the 4 samples directly | Drops the pass that resolves it, where only a few pixels are read (contact shade, air) |
| Contact shade, glow and both blurs in one compute shader | Three passes less |
| Kept scenery with bundles for what moves | Script only |
| All passes that only build programs, and their 1 × 1 targets | `createRenderPipelineAsync` does it without drawing |

From the unfinished work on `r7/sharp` (`tasks/sharper-city.md` there), for later: a picture at rest beside water can be collected every fifth time only. At rest that took the temporal passes from 3.54 to 2.83 ms at the coast by day and from 4.47 to 3.82 ms at the harbour by night in WebGL. It is not ready.
