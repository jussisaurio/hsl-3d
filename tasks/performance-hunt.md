# The hunt for wasted time: what costs the page, the card and the memory
status: active
priority: critical
area: performance
branch: r8/hunt

The owner wants everything found that takes too much time or memory. This is the list, largest first, with what was repaired. The passes of the card are measured one by one in `tasks/webgpu-passes.md`.

Done when: every entry is repaired or has a measured reason to stay, and nothing looks worse.

Notes:

## How it was measured

`node tools/page-cost.js <folder>`, real clock, Chromium on the Mac, 1440 x 900 at density 2, by day, state fad31cdb with WebGPU. **The machine was busy.** So counts and bytes are exact, milliseconds are only good for comparing entries with each other. They are the time of the page's own thread for each picture. Not measured yet: the phone size, night, rain, and what becomes garbage.

| Scene | page, ms a picture | of it drawing (Three and `gpu/`) | cars and vehicles |
| --- | --- | --- | --- |
| At rest from above | 1.1 | 0.43 | 0.4 |
| Dragging the city | 4.0 | 2.0 | 1.0 |
| Zooming | 3.1 | 1.2 | not added up |
| Walking | 3.2 | 1.7 | 0.7 |
| Riding | 3.1 | 1.8 | 0.7 |

## The list

| What | Where | Costs | Brings | Sure |
| --- | --- | --- | --- | --- |
| **Images of the last passes allocated anew** while dragging, because two sizes of the drawing shared one set | `optics.js`, `reduced` | 1,217 images, 393 MB in 2,306 pictures of one drag | All but the first of each size | Repaired. Counted again: 0.61 to 0.18 new textures a picture, 251 to 78 KB. What is left are tiles that arrive |
| **Buses joined anew in every picture**: a submit, a compute pass, 7 new buffers | `gpu/vertices.js`, `layoutOf` | 7 of 7 at rest and dragging | All of it | Repaired. Counted again at rest: 7 to 0 joined, 7 to 0 new buffers, 2 to 1 submits a picture |
| **A text put together for every draw** | `presentation/whole-picture.js`, `kindKey` | 0.13 ms dragging, 0.05 ms more for `knows` when walking | 170 to 9 µs for 220 draws in Node | Measured. Repaired |
| **Every vehicle of the city planned in every picture** on a ride, with a vehicle selected, while searching and from 2 km up, because the distance of the eye arrived as 0 | `application/street-frame.js`, `infrastructure/far-motion.js` | 0.45 ms riding, 0.17 walking | 546 to 124 planned on a ride, 546 to 88 from above, about 0.2 ms (Node, the recording) | Repaired |
| **First tile of a phone prepared for the canvas** instead of the target with four samples that the city is drawn into. From then on the canvas also had a depth buffer that every last pass cleared and stored | `presentation/tile-binding.js`, was `world.js` | Phone size, first 30 s: 17 pipelines of that kind, 4 drawn with. 1.07 last passes a picture with depth, 2 MB each at 480 x 1039 | 17 to 1 pipelines, last pass without depth in every picture | Repaired, counted |
| **Three looks at every attribute of every object** although nearly none changes | Three, `WebGLGeometries.update` | 0.27 ms dragging, 0.34 riding, 0.14 at rest | Most of it | Measured. Needs a change in Three or fewer objects, open |
| **Height of the ground under each car**, four looks a car in every picture | `car-fleet.js`, `settle` and `bank` | 0.17 ms dragging | See "What failed" | Measured, open |
| **Materials marked as moving twice in every picture**, with a new object each | `temporal.js`, `markMoving` | about 0.03 ms walking, and garbage | Garbage | Measured, open |
| **The last pass draws into an image that is then copied** to the canvas upside down | `gpu/context.js`, `finish` | 0.09 ms of the card, 20 MB (sharp, street) | Both | Measured. Open, belongs to the context |
| **Tiles made again** when the view returns | `tile.worker.js` | 5.2 s of one worker in a drag of 20 s that goes to and fro | Not known | Measured, but not whether tiles repeat. Open |
| **Ground cover painted on every visit**, although the map of the 56 tiles of the centre is the same for everybody | `ground-cover.js`, `paintCover` | A third of the work of the tile workers, 2.3 s in the first 30 s on this Mac, all beside the page | Most of it, for 21.5 KB more to download a tile (gzip, five bits a pixel). Softening and colouring would stay | Measured on 14 tiles. Open: loading may take its time, but on a phone the workers share their cores with the page |

## What the card holds

By day at 2880 x 1800, after 15 s: 626 MB, after a drag 697 MB. The largest parts:

| What | MB |
| --- | --- |
| Light field of the city, `city-light.js`: one map of 2048 x 2048 with 16 bit times four, four with one value, a depth buffer, two atlases | about 110 |
| Main picture with 4 samples and its depth | 82 |
| Textures of the tiles and vehicles | about 85, 105 after the drag |
| Geometry | about 115, 145 after the drag |
| Two collected pictures of the size of the canvas | 42 |
| Two cloud maps | 28 |

The depth buffer of the light field (16.8 MB) is needed only while a plot is drawn. Open.

## What failed

- **Smaller cells for floors** (`floor-grid.js`). 4 m instead of 8 m cells answer in 262 instead of 372 ns, but take twice the memory. Sorting by height brought nothing.
- **Looking up a car's sideways lean only every 3 m** from 140 m on. One look takes 0.15 µs, so it brings less than 0.1 ms. In one of a hundred places the lean would have been off by 1.75 degrees or more, up to 10.
- `getImageData` in `ground-cover.js` looks expensive (0.7 s in a drag), but its canvas already draws on the processor. The time is the drawing itself.
- **Faster loops for the ground cover.** Same bytes on all 56 tiles, but 143 instead of 147 ms a tile. A third of it is the drawing on the canvas.
- **Faster rays for the light of the monuments** (`monument-kit.js`, `bake`), 1.7 s of one worker in the first 30 s. With the bounds checks gone the result was the same byte for byte, and no faster: 630,945 corners take 2.3 to 2.6 s in Node either way. It is spread over rays (1.3 s), voxels (0.35 s) and the modelling. Shipping the light instead would mean three bytes a corner.
