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

## What the main pass is made of, kind by kind

One picture of the city from above, recorded in the page while it was dragged, then drawn again with one kind alone, 40 passes in a row, 12 rounds in turn. 356 x 635 with 4 samples, by day, Chrome for Testing on this Mac, 5c03a903. `tools/` has nothing for it yet. **The machine was busy**, so the best round and the best quarter are given. Under 0.1 ms they say nothing. Alone a kind also shades what others would hide, so the parts add up to more than the whole. The whole: 2.02 best, 2.67 best quarter. An empty pass: 0.00 and 0.07. Nothing of this is measured on an iPhone.

Corners are what the draws ask for, distinct ones what is left when each is used again within its draw. The shader column has the length of the source, places that read a texture and loops, read from the text and not counted at run time.

| Kind: name and attributes | Draws | Corners | Distinct | Vertex shader: length / reads / loops | ms, best | ms, best quarter |
| --- | --- | --- | --- | --- | --- | --- |
| `- position,uv,normal,wall` | 81 | 589,911 | 384,290 | 1,009 / 6 / 0 | 1.07 | 1.25 |
| `- uv,position,normal` | 9 | 113,760 | 19,757 | 284 / 0 / 0 | 0.34 | 0.62 |
| `Crowns from afar position,build,tint` | 9 | 108,120 | 108,120 | 9,338 / 2 / 2 | 0.14 | 0.27 |
| `- position,uv,normal` | 2 | 29,268 | 5,152 | 284 / 0 / 0 | 0.11 | 0.22 |
| `- position,normal,uv,coat,lineCode,offsets,grades` | 1 | 28,896 | 16,064 | 4,710 / 0 / 0 | 0.10 | 0.19 |
| `- position,normal,uv,paint` | 6 | 18,636 | 18,636 | 639 / 0 / 0 | 0.10 | 0.18 |
| `- position,normal,uv,kind` | 1 | 5,778 | 5,778 | 187 / 0 / 0 | 0.09 | 0.14 |
| `roofs position,normal,slot` | 2 | 18,954 | 12,636 | 1,358 / 1 / 0 | 0.09 | 0.13 |
| `- position,normal,uv,surfaceId` | 30 | 101,898 | 75,102 | 385 / 0 / 0 | 0.08 | 0.25 |
| `finlandia position,normal,uv,finish` | 1 | 32,976 | 11,512 | 640 / 1 / 0 | 0.08 | 0.19 |
| `- position,normal,uv,coat,lineCode,hinges` | 1 | 20,124 | 11,232 | 4,710 / 0 / 0 | 0.07 | 0.17 |
| `Cars 3 position,corner,design1,design2,design3,design4,design5,styl` | 1 | 96,600 | 56,000 | 2,770 / 0 / 0 | 0.07 | 0.19 |
| `- position` | 3 | 29,781 | 23,163 | 10,190 / 2 / 2 | 0.06 | 0.23 |
| `parliament position,normal,uv,finish` | 2 | 72,852 | 19,699 | 640 / 1 / 0 | 0.06 | 0.23 |
| `- position,uv` | 4 | 106,272 | 18,468 | 236 / 0 / 0 | 0.06 | 0.16 |
| `- position,normal,uv,color` | 3 | 3,024 | 2,016 | 0 / 0 / 0 | 0.05 | 0.13 |
| `- position,wall,normal` | 11 | 33,816 | 24,568 | 1,091 / 6 / 0 | 0.03 | 0.12 |
| `- position,normal,uv` | 1 | 6 | 4 | 217 / 0 / 0 | 0.03 | 0.07 |
| `City lines position,lane` | 8 | 122,490 | 38,506 | 254 / 0 / 0 | 0.03 | 0.14 |
| `waterfront position,uv,finish` | 12 | 32,037 | 16,648 | 260 / 0 / 0 | 0.02 | 0.11 |
| `- anchor,yaw,position,nightTint,dayTint` | 2 | 74,484 | 49,656 | 314 / 0 / 0 | 0.02 | 0.13 |
| `uspenski position,normal,uv,finish` | 1 | 20,976 | 6,220 | 640 / 1 / 0 | 0.02 | 0.07 |
| `- position,finish` | 4 | 11,973 | 7,993 | 304 / 0 / 0 | 0.02 | 0.05 |
| `- position,normal,uv,coat,lineCode` | 1 | 11,760 | 6,720 | 4,710 / 0 / 0 | 0.02 | 0.19 |
| `- position,normal,uv,coat` | 1 | 1,530 | 1,324 | 4,710 / 0 / 0 | 0.01 | 0.17 |
| `helsinki-cathedral position,normal,uv,finish` | 1 | 19,578 | 6,515 | 640 / 1 / 0 | 0.01 | 0.14 |
| `Keisarinnankivi position,normal,finish` | 1 | 15,192 | 3,948 | 221 / 0 / 0 | 0.01 | 0.08 |
| `masts position,normal,tint,role,anchor,turn` | 2 | 15,792 | 3,999 | 388 / 0 / 0 | 0.01 | 0.01 |

- **Walls of the tiles are about half of the pass.** `placeWall` in `facade-engine.js` read six texels of the wall records for each corner and handed five flat vec4 on to every pixel. (On phones each pixel reads them since ba215a42.) That is about 2.3 million reads a picture for walls a few pixels high. Neighbours share few corners: 65 of 100 are distinct. Not tried: a plain wall from above without the records, or reading them in the fragment shader.
- **Distant trees** ran the light of the city six times each. With four corners and one look at the sun map: 0.51 to 0.14 ms best, 0.80 to 0.27 best quarter, one run each at the same size. At 29 x 52 pixels they still showed 0.76, so the number is not settled. Not built: working out light and shade once for each tile when the sun moves, and reading one colour.
- **A kind left out of the running page** was the first way. It is worthless on a busy machine: leaving out nothing gave up to 0.18 ms, and walls came out near zero although they had been left out.

### Walls and Christmas lights, later the same evening

Measured with `tools/replay-picture.js`: it records one picture, stops the page and draws each kind alone, versions in turns. 353 x 628, from 1,800 m, opened as a phone, this Mac under load. Best round and best quarter in ms. Nothing of it is measured on an iPhone.

| What | Before | After | Whole main pass |
| --- | --- | --- | --- |
| Christmas lights at night, 37792edc | 1.52 + 1.40 + 0.53 + 0.08 for the four sites | 0.08 + 0.10 + 0.03 + 0.01 | 2.20 to 0.74 (quarter 2.43 to 0.79) |
| Walls by day, shared corners, d282245b | 0.365 (0.578) | 0.320 (0.527) | no change that stands out of the noise |
| Walls by day, a far form of their own, c1aff574, not taken | 0.365 (0.578) | 0.160 (0.273) | 0.85 to 0.65 (1.40 to 1.04) |

- **Christmas lights.** 44,336 bulbs were drawn one by one from any height, each an eighth of a pixel wide, blown up to 2.6 pixels and dimmed to a hundredth. Now some stand for all while they are that fine (`presentation/bulb-share.js`).
- **Two repairs of the same bulbs.** 88252f01 had drawn one for 2, 4 or 8, on phones only. Both rules for every device on the same base, whole main pass at night: from 1,800 m all bulbs 1.77, that one 0.81, this one 0.78 ms. In a view from 500 m every bulb is still drawn, 0.86, 0.89 and 0.83. This one stayed, it also changes bulb by bulb and not by half at once. In heights between, where the other draws fewer bulbs, the time was not measured. Its larger cells of ground light and its hidden garlands stayed too.
- **Shared corners** (`first-corners.js`). What a face carries is flat, so only its first corner has to know it. All 39 sheets: 981,229 to 367,208 corners, 31.3 to 13.2 MB with their indices, 1 to 2 ms a sheet in Node. Every face is the same, a test compares them.
- **The far form** lies on the branch `r8/plain-far-form`. It is faster because its pixels do less, not because of its corners. It lit other windows than the full form, so a house would have changed its windows while one zooms in, and it took 8.5 MB more. Not tried: a short program on the shared corners that reads the seed of the wall at night and so lights the same windows.
- **One look at the sun map** for walls from afar, as the ground does it: nothing (quarter 0.589 and 0.590). Taken back.
- **Stars and street lamps** at night: 0.01 and at most 0.03 ms.

## Small ones

| What | Where | Costs | Sure |
| --- | --- | --- | --- |
| Clouds and the sky for the sea are drawn on while the flat map covers the city from high up and no picture of the city is drawn | `main.js`, `updateClouds` and `paintSeaSky` in `frame` | 256 cloud tiles and 38 pieces of sky in 7.7 s | Counted. Repaired, 743bee5c, not counted again |
| Depth with 4 samples is stored and joined by a pass of its own, for one value a pixel | `gpu/context.js`, `small.depth` in `end` | A store and a load of 3.5 MB at 353 x 628, one pass more | Counted, its time on a phone not known. Open |
| Each cloud tile loads and stores the whole map of 1728 x 384 for a 64th of it | `clouds.js` | Three times the pixels of the main picture, in 4 to 6 of 10 pictures | Counted. Its time on a phone not known. Open |
| The flat map keeps its canvas of 1338 x 2280 after one is back in the street | `overview.js` | 12 MB for one image, more if the browser holds several | It is still there, its real memory not measured. Open |
| The class of the page's body is written again with each move of the finger | listener that adds `touched` | About one write a picture, no time measured | Counted. Open |
| Landmarks drew cells of 1.2 m where a pixel covers more | `monument-draw.js` | About 91,000 to 55,000 triangles a picture at 495 x 882 | Repaired, b0f34498. 0.15 % of the pixels clearly differ |

## What the page itself holds

`node tools/page-memory.js <out.json> --built <folder> --scenes load`, Chromium at phone size (390 x 844 at density 3), by day, one run each on a quiet Mac on 26 December. Before is r8/christmas 1e32885f, after is r8/memory c57cbb4f, which has it merged in. MB on the page, without the workers:

| Scene | Arrays before | after | Pictures and canvases before | after | Objects before | after |
| --- | --- | --- | --- | --- | --- | --- |
| After the start | 212.3 | 98.7 | 34.0 | 10.3 | 63.7 | 55.3 |
| After a drag | 242.2 | 108.2 | 33.6 | 12.6 | 72.0 | 60.8 |
| After a zoom | 324.1 | 123.3 | 60.8 | 21.3 | 90.4 | 81.4 |

So the arrays are less than half and grow by 25 instead of 112 MB from the first scene to the last. The objects lost 8 to 11 MB. Much of the rest is code and the text of the shaders. The heap picture after the zoom comes 4 s after the last tiles, so six ground maps of 1.2 MB were still unpacked in it. Not measured on an iPhone or in Safari.

Nearly all of the arrays were one thing: Three keeps the arrays of every shape and every decoded picture after the card has them. `presentation/card-only.js` lets both go after the upload. A lost card starts the page over, so nobody needs them again. The rest: the search for kerbs under snow banks runs in the tile worker (`domain/snow-kerbs.js`), and the lanes of the cars are in single precision (8.9 to 4.5 MB in their worker).

Then three owners one by one:

- **Walkers.** Every loaded tile had its people, about 1 MB and 2 ms each, 19,418 people and 57 MB for the 56 tiles of the centre in Node, although they are seen within 455 m only. Now the tiles near the camera get them, one every sixth picture, the nearest first (`simulation/foot-traffic.js`).
- **Ground maps.** 1.18 MB a tile became 117 KB deflated and 46 KB of runs for the sound of steps. The picture worker packs them 8 s after the tile came, in 7 to 39 ms (`presentation/tile-cover.js`).
- **Floors.** Triangles share their corners: 8.2 to 5.2 MB with the same height at 200,000 places and the same time a look.

**Whoever writes a new shape:** `cardOnly(geometry)` if nobody reads or changes it later and it is not drawn after `dispose()`. An array that has gone reads as a few zeros, without an error. That nearly took the vehicles away from above on phones: `presentation/far-bodies.js` read their corners later. Its short list now comes from the worker.

Still held. Sizes after a zoom, mostly from state 5f4eae38, all open:

| What | Where | MB |
| --- | --- | --- |
| Floors of the waterfront and the platforms | `floor-grid.js` | 5.5 |
| Shapes that were not sent to the card yet, probably those of the waterfront that wait until somebody comes near | `harbor.js` | about 9 |
| Recorded trips of the replay | `application/replay.js` | 7 |
| Picture of the night, held by day too, 0.59 a tile, 2.36 for one outside the bundle | `world.js`, `tex` | 5.9 |
| Models of the street furniture | `street-kit.js` | 5.9 |
| Terrain of the region, packed already | `regional-backdrop.js` | 5.6 |
| Decoded pictures of the backdrop that wait for the card | `regional-backdrop.js` | 5 to 9 |
| Parked cars in a table of cells, each in about nine | `cells` of the footprints | 4.9 |
| Samples of the cars | `car-fleet.js` | 4.4 |
| Ring for the uniforms | `gpu/context.js` | 4.2 |
| Sheet of the stop names | `stops.js` | 4.2 |
| Canvas of the guide boards, 1024 x 1024, printed on again when the stops change | `boards.js`, `guideContext` | 4.2 |
| Canvas of the flat map | `overview.js` | 3.4 |
| Canvas of the board in the great hall | `great-hall.js`, `hallBoard` | 2.6 |

Passed by on the way, not memory of the page:

- Buffers sent whole again although little changed, `street-kit.js` (`lampBatch`), `vehicle-model.js` (`assemble`), instance matrices. Counted by the size of the array, so perhaps too high: 298 MB, 146 MB and 1,564 MB in about 100 s.
- `drawOne` (`presentation/pipelines.js`) also draws shapes of a tile that has just left, which makes their buffers anew. In eight scenes that was all that asked for an array after it had gone, and nothing of it is in the picture.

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

## Area B: people, vehicles, ferries, their insides, simulation and reach

Read file by file at 76ef507a. **Nothing here explains a slow phone.** From above few of these things are in view and the page spends under a millisecond on them. Counted in Node with the real lanes of three places and the recorded fleet, picture 353 x 628, 45 degrees. No time on a card and nothing on an iPhone was measured.

| What | Where | How often and how much | Repaired or open |
| --- | --- | --- | --- |
| People of 2.5 to 3.7 pixels drawn with 536 triangles | `crowd.js`, `writeCrowd` | Each picture. 40 to 195 people at 350 to 530 m: 22,000 to 105,000 triangles | 284580e4 and the commit after it: 214 triangles under 8 pixels, so 9,000 to 42,000. Counted |
| Seats and cabs of buses and trams built from 500 m on, though drawn within 63 m only | `vehicles.js`, `draw` | Once a visit. About 4 MB, a worker, new shaders | 239a886e: phones wait until 220 m, an eye under 130 m or a ride. The size is counted, the gain is not |
| Shells of vehicles to 302 m, whatever the pixels | `domain/fleet-detail.js`, `fleetTier` | Each picture. To 121 m on phones would save about 5,600 triangles in the mean at 220 m | Open, belongs with the vehicles from above. Counted |
| Buffers for street furniture sized for the busiest place | `street-kit.js:35` | Always. 3.2 MB on the card and again in memory, 0.07 to 0.45 MB used on a phone (yards not counted) | Open. Needs a count with yards |
| Room for 1,024 vehicles in every batch | `fleet-instances.js:7` | Always. 64 to 100 KB a batch, 292 vehicles in the whole city | Open. Counted |
| 380 to 720 people steered from 250 m up, 134 to 264 at 87 m for 1 to 7 in view | `street-crowd.js`, `street-population.js` | Each picture, 0.05 to 0.5 ms together | Open. Waste, but small. Counted |
| Parked cars written to the card again although they stand still | `parked-cars.js`, `draw`; `car-fleet.js`, `park` | Each picture | Open. Only read |
| From 850 m up the state of all cars goes to the worker and back | `traffic-ahead.js`, `infrastructure/traffic-step.js` | Each picture | Open. Only read |
| New lists and closures | `selectCoaches`, `detailedTrains`, `withRiders` | Each picture, some small objects | Open. Only read |

Looked at and not guilty:

- **Vehicles from above:** 0 to 10 in view, 7,700 triangles in the mean, 15,216 at most. Shells hold about 3 MB, insides of bus and tram about 4 MB, so they are not the 125 MB of geometry in the phone's report.
- **Cars:** 161 to 639 solved, 0 to 270 in view, about 1 ms or less for the page. From high up at most 700 boxes with 46 triangles.
- **Street furniture:** at most 4 fine pieces on a phone, about 700 triangles.
- **Reach** works in a worker, and only when its panel is open. **The camera crew of the film** holds itself to 1.2 ms a picture. The way of a vehicle is worked out once for each report.

Files read whole:

- People and vehicles at the top level: crowd, crowd-hours, crowd-live, crowd-draw, crowd-paint, street-population, street-crowd, street-company, compile-walker, pedestrian-model, pedestrian-head, wardrobe, passengers, seated-passenger, portrait, vehicles, vehicle-model, vehicle-shell, vehicle-front, vehicle-ends, vehicle-roofs, vehicle-reflections, fleet-buffers, fleet-instances, fleet-packet, fleet-envelope, fleet-radar, idle-fleet, exterior.worker, late.worker, traffic, traffic-ahead with its worker, traffic.worker, car-fleet, car-model, car-paint, parked-cars, road-light, bus-wheel, bus-apertures, suspension, sm5, train-cab, train-cushion, train-door, train-nose, ferry, promenade, deck-light, gulls, cycles, cycle-model, street-cycles.
- Insides: cabin, cabin-loader, cabin-model, cabin.worker, cabin-clutter, coach-door, coach-seat, coach-shade, carriage, carriage-atlas, carriage-light, carriage-probe, carriage-view, cab-view, cab-light, cab-display, cab-radio, cab-shapes, driver-hands.
- Metro: metro, metro-ride, metro-hall, metro-hall-meshes, metro-model, metro-cabin, metro-mesh.worker, metro-way, metro-way-shader, metro-tunnel, station-flow.
- Rides, walks and street: ride-camera, ride-framing, ride-links, ride-exit, ride-reminder, ride-notices, ride-connections, ride-stops, ride-postcard, ride-render-lab, tramspotting, walk-hud, walk-board, walk-departure, walk-doors, walk-guide, walk-height, walk-trail, street-kit with its worker, street-register, island-spans, visibility, uploads.
- `simulation/`: traffic-motion, traffic-routes, foot-traffic, cyclists, waiting, bus-transfer, ferry-motion, ferry-link, shelter-life, footpath, metro-folk, metro-drive, platform-folk, hall-folk, christmas-folk, wheel-motion, walk-cycle, pavement, bench, bus-door-motion, body-lean, cabin-sway, pedestrian-state, stroll, rejoin, route-progress, trail-progress, pass-by, rail-ride, rail-tremor, ride-pose, gentle-stop, flyover, street-random, sound-field, film-path, film-route, film-clearance, film-sets.
- `domain/`: fleet, fleet-detail, fleet-assets, footprints, vehicle-instruments, motion-plan, lane-graph, lane-path, lane-crossings, junction-lights, behind-houses, camera, coach-grade, ferry, rail-profile, boarding. `reach/`: reach-engine, reach.worker, meeting, destination, deadline, shore.

Read in part: tram, metro-way-meshes, streets, street-sound, metro-synth, interior-finish, rider-finish, pedestrian-shader, driver-cab, walk-corridor, walk-clearance, subway-entry, surface-platforms; `simulation/` deck-company, signal-cycle, street-audio, film-director; `domain/` service, metro-way, prediction, surface-stations, parking, street-kit; reach.mjs.

In the files read last, lines were cut off after 170 to 200 characters. **Not read:** `simulation/` film-shots; most other tables in `domain/`; the bakes and checks in `reach/`.

## Area C: tiles and everything a tile brings

Bytes are what lay on the card, every buffer counted, in Chromium at 402 x 714 and density 3 by day. Not an iPhone. "Above" is the opening view after 45 s, "street" 12 s after zooming down to the pavement.

| State | Above | Street |
| --- | --- | --- |
| Before the sweep | 109.7 MB | 122.2 MB |
| Waterfront split (5663a9e9) | 103.2 | 114.1 |
| Landmarks and strips (c0f1fc94, e28f74e2) | 70.9 | 103.5 |
| With r8/christmas 45d8902c, whose walls share corners, and strips from 650 m (31c8acce) | **57.4** | **93.4** |

| What | Where | Costs | State |
| --- | --- | --- | --- |
| **Landmarks went to the card whole** although above 420 m only the light copies are drawn | `monuments.js`, `monument-parts.js` | 19.4 MB for all models, 4.2 of them light copies (counted in Node) | Repaired, c0f1fc94. The full form is built when the eye is within 700 m and goes 15 s after it is beyond 1,000 m. After a jump the light copy shows until the worker is done |
| **Street strips on the card from the start**, though they show from 520 m only | `world.js`, `detail`; `presentation/street-surface.js` | 9.2 MB of corners and 1.8 of index | Repaired, e28f74e2 and 31c8acce: sent from 650 m, one tile in a picture. The city lines have corners of their own, 1 MB |
| **Bollards and ladders shared meshes with walls that show from far** | `shore-batch.js` | 17.3 MB of the waterfront on the card, 10.5 after | Repaired, 5663a9e9 |
| **Edges of roofs tried against every other edge** | `roof-frames.js`, `nearEdges` | 1,057 ms of a worker for the 39 sheets of the centre, 124 after. All roofs 3,281 to 2,315 (Node, one run, busy machine) | Repaired, ee3156a2, same output for 567,232 cells |
| **Walls and roofs of surveyed houses worked out on every visit**, the same for everybody | `municipal.worker.js`, `wall-frames.js`, `roof-frames.js` | About 4.3 and 5 to 7 s of the workers for 22 tiles (Node, busy machine) | Open: bake them |
| **Vehicles that are never shown from above lie on the card** | drawn once by the warm-up, `presentation/pipelines.js`, `drawOne` | 4.1 MB: a coach with moving doors 2.5, another 1.6 | Open. A tiny shape with the same layout would build the same pipeline |
| **Joined copies of attributes beside the originals** | `gpu/vertices.js`, `join` | 3.2 MB above, 7.4 street, 2.1 of them one coach with more than eight buffers | Open. The originals may not go: a shadow pass that comes later reads them. Better one interleaved buffer from the start |
| **Positions of the waterfront in full precision** | `harbor-meshes.js` | 12 of 21 bytes a corner, 4.2 MB above | Open. Sixteen bits over a mesh of 3 km are steps of 5 cm, too coarse where parts lie on each other |
| **Normals of the halls as three floats** | `station-meshes.js`, mesh with `surfaceId` | 1.9 MB, a third as bytes | Open, read from the count |
| **Photographs of the survey fetched and decoded only to choose paint** | `municipal.worker.js:47` | 39 pictures of 512 px, 1,928 KB for the centre. At 128 px 152 KB | Open: bake the colours |
| **Night picture fetched by day** for every bundled tile | `tile.worker.js:294` | 24.8 KB a tile on average, 59 files | Open |
| **Banks of snow made and sent again whole** every 21 m on a phone | `snow-banks.js:117` | About 0.5 MB each time, with a walk through the whole scene. Snow only | Open |
| **One changed label makes the small copies of all 64 layers again** | `stops.js:234` | Not counted | Open, only read |
| **Lawn mask read back twice**, heights of patches and lamps looked up on the page | `tile.worker.js`, `terrain-blocks.js`, `vegetation.js` | Not counted | Open, only read |

**Joining the originals away** was the first plan for the joined copies. It fails where a second program with fewer attributes comes later.

**Files read from top to bottom**: world.js, tile.worker.js, infrastructure/tile-scheduler.js, infrastructure/tile-residency.js, domain/street-coverage.js, municipal.js, municipal.worker.js, survey-view.js, survey-codec.js, survey-landmarks.js, survey-index.js, survey-feet.js, survey-sheet.js, survey-openings.js, survey-envelope.js, survey-bounds.js, survey-normals.js, aerial-cache.js, aerial-atlas.js, vegetation.js, crowns-afar.js, crown-shade.js, grove-view.js, branch-view.js, branchwork.js, root-shade.js, reflected-bank.js, turf.js, meadow.js, street-kit.js, street-kit.worker.js, streets.js, street-raster.js, street-photo.js, street-irradiance.js, street-lines.js, road-strips.js, ground-cover.js, paving.js, roofs.js, roof-kit.js, roof-frames.js, roof-kinds.js, roof-tones.js, roof-profile.js, roof-engine.js, pitched-roof.js, buildings.js, building-mesh.js, building-kind.js, building-footprints.js, building-survey.js, building-style.js, building-uses.js, wall-record.js, wall-frames.js, wall-layout.js, wall-props.js, wall-dress.js, wall-height.js, wall-style.js, wall-twins.js, wall-kinds.js, wall-clock.js, harbor.js, harbor.worker.js, harbor-meshes.js, shore-batch.js, moorings.js, jetty.js, islands.js, island-walls.js, masts.js, deck-meshes.js, floor-grid.js, domain/squares.js, snow-banks.js, landmarks.js, monuments.js, domain/monuments.js, monument-draw.js, monument-meshes.js, monument.worker.js, monument-outlines.js, monument-parts.js, monument-kit.js, monument-material.js, stops.js, stop-grid.js, stop-label.js, stop-label.worker.js, stop-led.js, stop-register.js, stop-search.js, stop-source.js, signals.js, terrain.js, terrain-grid.js, terrain-blocks.js, terrain-mesh.js, terrain-profile.js, terrain.worker.js, lane-levels.js, tile-package.js, tile-layers.js, tile-props.js, early-tile.js, opening-stream.js, skyline-lod.js, tree-register.js, footways.js, tram.js, shoal.js, garden.js, catenary.js, parked-cars.js, shop-places.js, street-notices.js, yard-crowns.js, survey-ride-lab.js, history/time-machine.mjs, time-machine-core.mjs, viewpoints.mjs, lost-time.mjs; in presentation/: tile-binding.js, stage-draw.js, tile-bounds.js, uploads.js, street-kit-models.js, night-ground.js, regional-backdrop.js, stop-card.js, stop-furniture.js, stop-guide.js, stop-label-cache.js, stop-pin.js, stop-surfaces.js, stop-watch.js.

**Read only in part:** presentation/street-surface.js (its shader), building-register.js (without the first part), facade-engine.js (without the last 2 KB), shore-meshes.js (without the crane), catenary.worker.js (first 100 lines), balconies.js (the start). **Not read:** history/check.mjs, the styles, the data files and the models of the single landmarks.

## What failed

- **Rows of kerbs sent from the worker as plain numbers.** 0.95 MB for the largest tile. They are packed to 10 bytes a row now, and only made when snow is near.
- **Less in the workers.** A tile worker has 9 to 10 MB of objects, mostly its own code, and under 1 MB of arrays. Nothing cheap there.
- **Smaller cells for floors** (`floor-grid.js`). 4 m instead of 8 m cells answer in 262 instead of 372 ns, but take twice the memory. Sorting by height brought nothing.
- **Looking up a car's sideways lean only every 3 m** from 140 m on. One look takes 0.15 µs, so it brings less than 0.1 ms. In one of a hundred places the lean would have been off by 1.75 degrees or more, up to 10.
- `getImageData` in `ground-cover.js` looks expensive (0.7 s in a drag), but its canvas already draws on the processor. The time is the drawing itself.
- **Faster loops for the ground cover.** Same bytes on all 56 tiles, but 143 instead of 147 ms a tile. A third of it is the drawing on the canvas.
- **Faster rays for the light of the monuments** (`monument-kit.js`, `bake`), 1.7 s of one worker in the first 30 s. With the bounds checks gone the result was the same byte for byte, and no faster: 630,945 corners take 2.3 to 2.6 s in Node either way. It is spread over rays (1.3 s), voxels (0.35 s) and the modelling. Shipping the light instead would mean three bytes a corner.
