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

- **Walls of the tiles are about half of the pass.** `placeWall` in `facade-engine.js` reads six texels of the wall records for each corner and hands five flat vec4 on to every pixel. That is about 2.3 million reads a picture for walls a few pixels high. Neighbours share few corners: 65 of 100 are distinct. Not tried: a plain wall from above without the records, or reading them in the fragment shader.
- **Distant trees** ran the light of the city six times each. With four corners and one look at the sun map: 0.51 to 0.14 ms best, 0.80 to 0.27 best quarter, one run each at the same size. At 29 x 52 pixels they still showed 0.76, so the number is not settled. Not built: working out light and shade once for each tile when the sun moves, and reading one colour.
- **A kind left out of the running page** was the first way. It is worthless on a busy machine: leaving out nothing gave up to 0.18 ms, and walls came out near zero although they had been left out.

## Small ones

| What | Where | Costs | Sure |
| --- | --- | --- | --- |
| Clouds and the sky for the sea are drawn on while the flat map covers the city from high up and no picture of the city is drawn | `main.js`, `updateClouds` and `paintSeaSky` in `frame` | 256 cloud tiles and 38 pieces of sky in 7.7 s | Counted. Open |
| Depth with 4 samples is stored and joined by a pass of its own, for one value a pixel | `gpu/context.js`, `small.depth` in `end` | A store and a load of 3.5 MB at 353 x 628, one pass more | Counted, its time on a phone not known. Open |
| Each cloud tile loads and stores the whole map of 1728 x 384 for a 64th of it | `clouds.js` | Three times the pixels of the main picture, in 4 to 6 of 10 pictures | Counted. Its time on a phone not known. Open |
| The flat map keeps its canvas of 1338 x 2280 after one is back in the street | `overview.js` | 12 MB for one image, more if the browser holds several | It is still there, its real memory not measured. Open |
| The class of the page's body is written again with each move of the finger | listener that adds `touched` | About one write a picture, no time measured | Counted. Open |
| Landmarks drew cells of 1.2 m where a pixel covers more | `monument-draw.js` | About 91,000 to 55,000 triangles a picture at 495 x 882 | Repaired, b0f34498. 0.15 % of the pixels clearly differ |

## Sky, light, sea, halls and the rest (area D of the sweep)

Counted at phone size (390 x 844 at 3) by day, camera still, first 60 s and 6 s of rest, Chromium on the Mac, build 76ef507a, unless it says "read". Who started a pass comes from a copy of the build that notes the caller. Nothing of this was measured on an iPhone.

| What | Where | How often, how much | State |
| --- | --- | --- | --- |
| **The still city was captured again and again.** Its picture lived 100 ms on a phone, and each tiny draw of the warm-up that had to wait for its pipeline declared the whole city out of date | `application/street-frame.js`, `presentation/whole-picture.js`, `presentation/pipelines.js`, `stage-draw.js` | 573 captures in 60 s, 101 in the last 10 s. 115 of the calls came from the warm-up, 25 in the last 10 s | Repaired, 5d32aa89 and bf75edb7. AFTER1 |
| **The sun map was drawn again with every picture under the title**, because it reported its own missing pipelines as a change, and the light of the city with it. Roofs, tiles and landmarks each started both again | `main.js` `missed`, `sunlight.js`, `city-light.js`, `world.js` | 37 sun maps, 23 of them under the title. 11 surveys of the city | Repaired, 5d32aa89, f97f2e11 and 52f6abf6. AFTER2 |
| **Light of the great hall kept for good** once somebody had been near the station | `great-hall.js`, `lightMap` | 17 MB (read, from its format and size) | Repaired for phones, b140ed11: gone after a minute beyond 900 m, back from 700 m. The hall shows from 420 m |
| **What the light of the city needs only while it is solved** | `city-light.js` | 13 of 27 MB on a phone, 54 of 109 elsewhere (from formats and sizes) | Repaired, 4b2129b0: gone 5 s after the last solution |
| **Surface line of the metro in one block**, when a metro is chosen or near its line, not for everybody | `metro.js` `trackGeometry`, `metro-tunnel.js` `grain` | 66,924 corners: 275 ms cold in Node, 17 to 30 warm. The rock: 119 ms cold | Repaired, 1cfbff97: 732 and 11 steps, up to 3.4 ms warm. Cold single steps still took up to 161 ms in Node while the code was compiled |
| **Sky for the sea painted five times a second**, though its clouds move a quarter of a texel in two seconds | `sea-sky.js` | 297 passes of 256 x 256 in 60 s | Repaired, 670a55f8 |
| **Clouds and the sky for the sea drawn on under the flat map** | `main.js` `frame` | 256 cloud tiles and 38 pieces of sky in 7.7 s (counted by an earlier entry) | Repaired, CLOUDS |
| Colour image of the sun map, which nobody reads | `sunlight.js` `sunTarget`, the same in `deck-light.js` | 1 MB on a phone, 4 MB elsewhere (read) | Open. Three gives every target a colour, so `gpu/` would have to leave it out |
| Bollards, benches and bins: buffers for 96,000 corners, and the whole selection again for each tile that arrives | `street-kit.js` | About 3 MB (read) | Open |
| Heights and colours of all trees of a tile worked out on the page | `vegetation.js` | Once a tile (read) | Open, could go into the tile worker |
| Floors of the streets laid again for each tile | `streets.js` `layFloor` | Once a tile (read) | Open |
| Whole buffers sent for a few ships | `ais-ships.js` | With each change of a ship (read) | Open, small |
| Market, harbour, obelisk and Christmas come for everybody, wherever the view opens | `main.js` `startMap` | One time each. The harbour is the largest | Open. `horizon` has reduced the harbour |

**Nothing to repair:** `rooms.js`, `wall-props.js`, `meadow.js` and `masts.js` pack only what is near and send only that part. Weather, side trips, radio, finder, postcards, history and the travel map start nothing before somebody asks. `setInterval` runs only in the departure board, the event panel and the radio, while they are open.

**Tried without gain:** a box for each triangle in `floorAt` (`floor-grid.js`). Over floors 82 ns a look before and after, elsewhere 26 and 29. Small integer keys: 79 and 18, within the noise of a busy machine. Reverted. With 242 of 4,714 ms it still has the largest time of its own on the page. The number of looks is what counts, not the look itself.

**Read from top to bottom:** `aerial-cache`, `air`, `air-lines`, `ais-data`, `ais-feed`, `ais-motion`, `ais-mqtt`, `ais-ships`, `ais-trail`, `ais-wash`, `ambience`, `api-client`, `asset-url`, `atmosphere`, `aurora`, `boot-assets`, `city-light`, `city-pulse`, `clouds`, `clouds.worker`, `concourse`, `counts-store`, `crown-shade`, `deck-height`, `deck-light`, `decode-map`, `decode-map.worker`, `device`, `feature-slot`, `ferry`, `finder`, `finder-keys`, `finish`, `fmi-weather`, `frame-monitor`, `gesture-load`, `gpu-residency`, `great-hall`, `harbor`, `harbor.worker`, `harbour-layer`, `harbour-watch`, `idle-fleet`, `lamp-field`, `lamp-paths`, `lamp-view`, `landmarks`, `light-change`, `light-field`, `light-rays`, `lighting`, `lighting-preview`, `look`, `main`, `map-pixels`, `market`, `market-front`, `market-light`, `metrics`, `metro`, `metro-cabin`, `metro-hall`, `metro-mesh.worker`, `metro-model`, `metro-ride`, `metro-tunnel`, `metro-way`, `monument-draw`, `monuments`, `moorings`, `nearby-poles`, `on-demand`, `optics`, `pack-harbor`, `paving`, `perf-budget`, `platforms`, `precipitation`, `radar-data`, `radar-image`, `rain-cover`, `rain-splash`, `rain-veil`, `reflection`, `road-light`, `roofs`, `sea-sky`, `sea-winter`, `season`, `self-start`, `shore-batch`, `shore-glow`, `sky-uniforms`, `snow`, `snow-banks`, `snow-cover`, `sound-layers`, `square-glow`, `stars`, `station-cache`, `stop-grid`, `stop-label`, `stop-led`, `stop-register`, `stop-source`, `stops`, `street-irradiance`, `street-register`, `street-sound`, `streets`, `sun-shafts`, `sunlight`, `surface-platforms`, `surface-rain`, `sustained-energy`, `temporal`, `terrain`, `traffic`, `traffic-ahead`, `tyre-spray`, `umbrellas`, `vegetation`, `weather-code`, `weather-layer`, `weather-sky`, `weather.worker`, `wet-mirror`, `wet-street`, `world` (`.js` or `.mjs`, all in the main folder), `infrastructure/*`, `backend/*`, `gpu/*` except `wgsl.js`, `interface.js` and parts of `words*.js`, and `aerial-atlas.js`, `atmosphere.mjs`, `branch-view.js`, `building-survey.js`, `buildings.js`, `cloud-noise.js`, `cloud-sky.js`, `energy-windows.js`, `feed.js`, `field-notes.js`, `fmi-weather.mjs`, `grove-view.js`, `gulls.js`, `harbor-meshes.js`, `harbour-chart.js`, `infrastructure/early-worker.js`, `infrastructure/street-sources.js`, `infrastructure/tile-scheduler.js`, `island-spans.js`, `islands.js`, `keisarinnankivi.js`, `lanterns.js`, `markers.js`, `massing.js`, `masts.js`, `meadow.js`, `metro-synth.js`, `opening-region.js`, `overview-programs.js`, `overview-schedule.js`, `overview.js`, `pacing.js`, `pages-sw.js`, `pin-map.js`, `places.js`, `prepare.js`, `presentation/warmup-state.js`, `rail-feed.js`, `relief-index.js`, `road-strips.js`, `rooms.js`, `route-poles.js`, `sea-spectrum.js`, `sea-wind.js`, `sea.worker.js`, `stage-draw.js`, `station-east.js`, `station-meshes.js`, `station-portal.js`, `station.js`, `street-kit.js`, `street-kit.worker.js`, `street-residency.js`, `subway-entry.js`, `surface.js`, `survey-bounds.js`, `survey-codec.js`, `survey-envelope.js`, `survey-feet.js`, `survey-index.js`, `survey-normals.js`, `survey-openings.js`, `survey-sheet.js`, `survey-view.js`, `suspension.js`, `tile-props.js`, `turf.js`, `uploads.js`, `variant-warmup.js`, `visibility.js`, `wall-props.js`, `weather-controller.mjs`, `weather-state.mjs`.

**Not read, only searched** for timers, buffers and textures sent whole, and images that are kept. Many belong to the areas of the others: `ais-hull.js`, `alight.js`, `ambience-synth.js`, `api-contract.js`, `arcade.js`, `asset-index.js`, `ateneum.js`, `beat/beat-engine.mjs`, `beat/beat.mjs`, `behind-houses.worker.js`, `boards.js`, `branchwork.js`, `bridge-model.js`, `building-footprints.js`, `building-kind.js`, `building-mesh.js`, `building-register.js`, `building-style.js`, `bus-apertures.js`, `bus-wheel.js`, `cab-display.js`, `cab-light.js`, `cab-radio.js`, `cab-shapes.js`, `cab-view.js`, `cabin-clutter.js`, `cabin-loader.js`, `cabin-model.js`, `cabin.js`, `cabin.worker.js`, `car-fleet.js`, `car-matrix.js`, `car-model.js`, `car-paint.js`, `carriage-atlas.js`, `carriage-light.js`, `carriage-view.js`, `carriage.js`, `catenary.js`, `catenary.worker.js`, `cathedral.js`, `central-layout.js`, `centre-grid.js`, `christmas.js`, `classical.js`, `clock.worker.js`, `coach-door.js`, `coach-seat.js`, `coach-shade.js`, `concourse-details.js`, `crossings.js`, `crowd-draw.js`, `crowd-hours.js`, `crowd-live.js`, `crowd-paint.js`, `crowd.js`, `crowns-afar.js`, `cycle-model.js`, `cycles.js`, `deck-meshes.js`, `departures.js`, `detail-flat.js`, `detail-index.js`, `doorway.js`, `driver-cab.js`, `driver-hands.js`, `early-tile.js`, `entry-geometry.js`, `esplanade-palaces.js`, `event-display.js`, `event-panel.js`, `excursions.js`, `exterior.worker.js`, `facade-engine.js`, `finlandia.js`, `fleet-buffers.js`, `fleet-envelope.js`, `fleet-instances.js`, `fleet-packet.js`, `fleet-radar.js`, `floor-grid.js`, `foot-route.js`, `foot-route.worker.js`, `foot-sheets.js`, `footways.js`, `frame-schema.js`, `garden.js`, `gate-opening.js`, `glazing.js`, `gpu-stages.js`, `gpu/wgsl.js`, `gpu/word-table.js`, `gpu/words.js`, `gpu/words.worker.js`, `great-hall-board.js`, `great-hall-meshes.js`, `great-hall-shader.js`, `grilli.js`, `ground-cover.js`, `helsinki-time.js`, `hfp-batch.js`, `hfp-events.js`, `hfp-stream.js`, `hfp.worker.js`, `history/lost-time.mjs`, `history/time-machine-core.mjs`, `history/time-machine.mjs`, `history/viewpoints.mjs`, `house-paint.js`, `indoor-sheets.js`, `infrastructure/far-motion.js`, `infrastructure/fleet-sampler.js`, `infrastructure/fleet-stream.js`, `infrastructure/foot-router.js`, `infrastructure/live-subscription.js`, `infrastructure/packed-replay.js`, `infrastructure/tile-images.js`, `infrastructure/tile-residency.js`, `infrastructure/tile-slot.js`, `infrastructure/traffic-channel.js`, `infrastructure/traffic-step.js`, `infrastructure/vehicle-stream.js`, `infrastructure/worker-errors.js`, `infrastructure/worker-job.js`, `inspection-round.js`, `inspection.js`, `interior-finish.js`, `island-church.js`, `island-profile.js`, `island-walls.js`, `jetty.js`, `journey.js`, `kaivokatu.js`, `kamppi-chapel.js`, `kiasma.js`, `kiosk-footprint.js`, `kirjatalo.js`, `lane-levels.js`, `late.worker.js`, `line-hops.js`, `lit-shader.js`, `marine-map.js`, `market-hall.js`, `mesh-sphere.js`, `metric-names.js`, `metro-hall-meshes.js`, `metro-way-meshes.js`, `metro-way-shader.js`, `mirror-cull.js`, `monument-kit.js`, `monument-material.js`, `monument-meshes.js`, `monument-outlines.js`, `monument-parts.js`, `monument.worker.js`, `municipal.js`, `municipal.worker.js`, `music-centre.js`, `national-museum.js`, `national-theatre.js`, `night-room.js`, `oodi.js`, `opening-stream.js`, `optics-lab.js`, `palace-paving.js`, `palace-trim.js`, `palace.js`, `parked-cars.js`, `parliament.js`, `pasila.js`, `passengers.js`, `path.js`, `pedestrian-head.js`, `pedestrian-model.js`, `pedestrian-shader.js`, `pitched-roof.js`, `platform-furniture.js`, `platform-profile.js`, `platform-search.js`, `pohjoisesplanadi.js`, `port-calls.js`, `port-panel.js`, `portrait.js`, `postcard-album.js`, `postcard-sheet.js`, `postcard-store.js`, `precipitation.mjs`, `prime-hours.js`, `prime-mesh.js`, `promenade.js`, `pulse-activity.js`, `pulse-data.js`, `pulse-insights.js`, `pulse-map.js`, `pulse-pairs.js`, `quay-visit.js`, `radar-cell.mjs`, `radar-map.mjs`, `radar-scan.js`, `rail-board.js`, `rail-curves.js`, `rail-data.js`, `rail-shader.js`, `railway-wires.js`, `rain-cover.mjs`, `rain-splash.mjs`, `rain-veil.mjs`, `reach/deadline.mjs`, `reach/destination.mjs`, `reach/meeting.mjs`, `reach/reach-engine.mjs`, `reach/reach.mjs`, `reach/reach.worker.mjs`, `reach/shore.mjs`, `recorder-data.js`, `recorder.js`, `reflected-bank.js`, `regional-style.js`, `relief-view.js`, `renderer.js`, `replay-codec.js`, `replay-stream.js`, `retail-print.js`, `ride-camera.js`, `ride-connections.js`, `ride-exit.js`, `ride-framing.js`, `ride-links.js`, `ride-notices.js`, `ride-postcard.js`, `ride-reminder.js`, `ride-stops.js`, `rider-finish.js`, `road-clearance.js`, `road-station.mjs`, `rock-church.js`, `roof-engine.js`, `roof-frames.js`, `roof-kinds.js`, `roof-kit.js`, `roof-profile.js`, `roof-tones.js`, `root-shade.js`, `route-codec.js`, `route-data.js`, `route-line.js`, `saved-stops.js`, `sculpture.js`, `sea-shader.js`, `seated-passenger.js`, `service-notices.js`, `ship-camera.js`, `ship-card.js`, `ship-details.js`, `ship-material.js`, `shoal.js`, `shop-places.js`, `shop-signs.js`, `shore-meshes.js`, `shown-moment.js`, `signal-geometry.js`, `signal-sites.js`, `signals.js`, `skywheel.js`, `sm5.js`, `sound-writers.js`, `souvenir.js`, `stadium-tower.js`, `stamp-sheet.js`, `station-bays.js`, `station-cache.mjs`, `station-flow.js`, `station-paint.js`, `station-tower.js`, `station-wire.js`, `stop-label.worker.js`, `stop-search.js`, `street-company.js`, `street-crowd.js`, `street-cycles.js`, `street-fronts.js`, `street-lines.js`, `street-notices.js`, `street-photo.js`, `street-population.js`, `street-raster.js`, `street-stop-codec.js`, `surface-palette.js`, `surface-rain.mjs`, `survey-landmarks.js`, `swedish-names.js`, `terminal-frame.js`, `terrain-blocks.js`, `terrain-grid.js`, `terrain-mesh.js`, `terrain.worker.js`, `tile-bounds.js`, `tile-layers.js`, `tile-package.js`, `tile.worker.js`, `timeline.js`, `touch-stick.js`, `track-end-geometry.js`, `track-ends.js`, `traffic-ahead.worker.js`, `traffic.worker.js`, `train-cab.js`, `train-cushion.js`, `train-door.js`, `train-nose.js`, `tram.js`, `tramspotting.js`, `transit-endpoint.js`, `transit-fm.js`, `tree-register.js`, `trip-book.js`, `trip-menu.mjs`, `trip-reveal.js`, `trunks.js`, `tyre-spray.mjs`, `umbrellas.mjs`, `uspenski.js`, `vehicle-ends.js`, `vehicle-front.js`, `vehicle-model.js`, `vehicle-radio.js`, `vehicle-reflections.js`, `vehicle-roofs.js`, `vehicle-shell.js`, `vehicles.js`, `walk-board.js`, `walk-clearance.js`, `walk-corridor.js`, `walk-departure.js`, `walk-doors.js`, `walk-guide.js`, `walk-height.js`, `walk-hud.js`, `walk-trail.js`, `wall-clock.js`, `wall-dress.js`, `wall-frames.js`, `wall-height.js`, `wall-kinds.js`, `wall-layout.js`, `wall-record.js`, `wall-style.js`, `wall-twins.js`, `wardrobe.js`, `water-view.js`, `weather-link.js`, `weather-sky.mjs`, `weather.worker.mjs`, `west-hall.js`, `west-terminal.js`, `window-records.js`. The folders `beat/`, `reach/` and `history/` are among them. So are the files that only bake data or test.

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
