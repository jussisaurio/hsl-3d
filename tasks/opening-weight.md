# Keep room in the opening script
status: review
priority: high
area: opening
branch: r8/sweep-a

The scripts that a visitor needs before the first picture may weigh 470,000 bytes, compressed (`scriptLimit` in `build-pages.js`). They stood at 468,027 to 470,061, so that every merge broke a release over some hundred bytes.

Done when: at least 15 KB are free, nothing that one sees comes later than before, and nothing of what moved is fetched for the first time during a drag.

## Result

451,043 bytes, 16,984 fewer than the tip it was merged with (d129aad0). 18,957 bytes are free.

Each build prints the ten heaviest modules. `OPENING_WEIGHT=<file> npm run build:pages` writes all of them. A chunk is compressed as one, so the share of a module is an estimate: its own compressed size, scaled to the chunk.

## Moved out

| What | Bytes | What the first picture needs of it | When it comes now |
| --- | --- | --- | --- |
| File table: routes, stops more than one page from the station, flat map, plots | 4,700 | nothing | with the two later tables, after the first picture |
| `portrait.js`, `domain/portrait-sheet.js`, `domain/face-shape.js` | 4,050 | names of the uniforms (`portrait-uniforms.js`) | with the walkers, under the title |
| `signals.js`, `catenary.js` | 3,400 | nothing, they show from 495 m and 340 m on | `street-overhead.js`, with the roofs; `application/late-signals.js` keeps the junctions until then |
| `glazing.js` | 2,360 | uniforms and shader text (`pane-image.js`) | under the title, it works from 155 m on |
| `simulation/shelter-life.js`, `bench.js` and what only they used | 2,270 | nothing | under the title |
| `presentation/vehicle-panel.js` and the recorder's request | 1,580 | nothing | after the first picture, or with the first vehicle chosen |
| `carriage-view.js` | 1,380 | nothing, only cabins are cut | after the first picture |

`gpu/compute.js` left with the merge and is not part of this work. The shape of a head left on the tip at the same time, so it counts in the table but not in the 16,984.

The mark of the shaders (`shader-build.js`) is made from the sorted texts. Moving a text to another file, as here with `pane-image.js`, no longer shows returning visitors the whole title again. Values that are put into a text (`${…}`) were never part of the mark and still are not.

Whoever adds a route, stop or plot file: `isDetail` in `detail-index.js` decides which table names it. `assetFetch` waits for the later table by itself. Code that needs only the address awaits `detailsKnown()` first, as `overview.js` does.

## Stays, and why

| What | Bytes | Why |
| --- | --- | --- |
| Three.js (`three`, `core`) | 132,000 | draws everything |
| `harbor.worker` | 17,200 | builds the harbour just before the title goes. It is loaded by a dynamic import and counted on purpose |
| `facade-engine.js`, `roof-engine.js`, `municipal.js` | 20,100 | the houses |
| `vehicles.js` and the bodies (`vehicle-model.js`, `sm5.js`, `ferry.js`, …) | 28,500 | a worker builds the bodies that drive in the first picture |
| `main.js`, `world.js` | 24,100 | set-up and tiles |
| `vegetation.js`, `concourse.js`, `sea-shader.js` | 18,900 | trees, station and sea are in the picture |

## Next, if room is needed again

- `domain/metro-plan.js` and `domain/metro-line.js`, 2,740: only metros use them. Their markers move before the tracks are there, and may jump when the code arrives. Not tried.
- `metrics.js`, 1,310: a visitor who leaves under the title would no longer be counted. Not tried.
- `line-hops.js`, 1,010, and walking and boarding (`walk-clearance.js`, `domain/boarding.js`), 1,560: a link into a ride needs them at once. Not tried.

Shorter hashes in the file names would save more, but every returning visitor would download everything again.
