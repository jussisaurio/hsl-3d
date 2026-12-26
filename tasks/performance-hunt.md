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
| **Height of the ground under each car**, four looks a car in every picture | `car-fleet.js`, `settle` and `bank` | 0.17 ms dragging | Repaired, fd05546b, see area B | Done |
| **Three looks at every attribute of every object** although nearly none changes | Three, `WebGLGeometries.update` | 0.27 ms dragging, 0.34 riding, 0.14 at rest | Most of it | Tried, no gain, see "What failed" |
| **Materials marked as moving twice in every picture**, with a new object each | `temporal.js`, `markMoving` | about 0.03 ms walking, and garbage | Garbage | Measured, open |
| **The last pass draws into an image that is then copied** to the canvas upside down | `gpu/context.js`, `finish` | 0.09 ms of the card, 20 MB (sharp, street) | Both | Measured. Open, belongs to the context |
| **Tiles made again** when the view returns | `tile.worker.js` | 5.2 s of one worker in a drag of 20 s that goes to and fro | Not known | Measured, but not whether tiles repeat. Open |
| **Ground cover painted on every visit**, although the map of the 56 tiles of the centre is the same for everybody | `ground-cover.js`, `paintCover` | A third of the work of the tile workers, 2.3 s in the first 30 s on this Mac, all beside the page | Most of it, for 21.5 KB more to download a tile (gzip, five bits a pixel). Softening and colouring would stay | Measured on 14 tiles. Open: loading may take its time, but on a phone the workers share their cores with the page |

## Area A: main.js, application/, presentation/

Counted at phone size, 402 x 714 at density 3 with touch, in Chromium on the busy Mac, dev server, without the feed of the ships. Bytes and calls are exact, times only compare. Nothing here was counted on an iPhone.

| What | Where | How often, what it costs | State |
| --- | --- | --- | --- |
| **The flat map was built on phones although nobody had asked for it**: a second WebGL context, its own canvas and MapLibre with its tiles. The warm-up saw the distance of the opening, 2300 m, and took it for a visitor zooming out | `application/regional-map.js`, `warm` and `update` | Before the first touch, at the home view: canvas of 669 x 1137, 1,268 draws. This way needs `requestIdleCallback`, which Safari does not have. There one short zoom past 1800 m was enough, and the map was then built at the next rest anywhere above 1000 m | Repaired: a phone loads it from 1800 m on and builds it from 2700 m on, or at rest between 1800 and 2000 m. Zoomed out in five pinches from home to the flat map, before and after: context before the first touch, now at the third pinch; draws at 1000 to 2700 m 1,007, now 0; longest gap 17 ms in every pinch both times on this Mac. New risk: it is built during the pinch, and how long that takes on an iPhone is not measured |
| **Three asks for every attribute of every object** in the picture whether it has changed | Three, `WebGLGeometries.update` | 0.66 of 9.2 ms, slowed four times, map dragged, four runs on a quiet Mac: 7 %. The 0.83 of 3.26 ms that stood here came from a busy Mac | Closed. A field in place of the WeakMap gained nothing, see "What failed" |
| **Cars are written to the card whole in every picture**, each with a matrix of 16 numbers and 11 more | `car-fleet.js` (area B) | While dragging about 32 KB a picture, 103 of the 246 MB of corners and instances in 77 s. A place, a turn and a lean would be 7 numbers instead of 16 | Open, small: writing takes under 0.1 ms a picture |
| **Values for the shaders** are put together anew for each draw | `gpu/context.js` (webgpu) | About 41 KB a picture while dragging, 56 KB in a run with the film | Open. The report on the phone does not count them |
| **The film visits the station**: all 22 layers of light for its hall, 17 MB on the card, though at most six are used at a time and only two at night | `great-hall.js` (area D) | Once, when the eye comes within 320 m and low | Open. Bringing the layers around the present sun would save about 12 MB |

**The question from the iPhone's report, who writes about 10 MB a second late in a visit:** no single thing does it again and again. In this count it is the arriving blocks (ground pictures of 9 MB and 2.25 MB each, houses, landmarks), then the cars. The share of each on the iPhone is not known.

Small ones, read and not counted unless it says so:

- `presentation/behind-houses.js`, `lookAhead`: joins the names of the blocks in every picture, also high up where its answer is not used.
- `presentation/map-overlay.js`: clears and paints the whole canvas in every picture. Counted: 0.07 ms.
- `presentation/navigation-warmup.js`, `scan`: joins whole shader texts and starts again after each interruption. It does nothing in Safari.
- `presentation/lamp-view.js`: new lists for each plane whenever the camera moves.

What was suspected and is not so:

- **People written whole in every picture** (`presentation/crowd-instances.js`): 25 MB in 115 s with the film, none worth naming from above.
- **The sheet of line signs sent whole for each new sign** (`presentation/vehicle-signs.js`): sent once in 77 s of dragging and pinching. A walk in a busy street was not counted.

Read from top to bottom: `main.js`, all of `application/`, and all of `presentation/` but for these, which were read in part: `christmas-models.js`, `street-kit-models.js`, `yard-models.js` (shapes built once), `ground-surface.js` and `poster-art.js` (shader text).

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

### The street, 26 December

View 245,420,22,.225,1.53, Christmas season. Counted on the built page with a copy of `tools/phone-budget-check.js` (moving, 402 x 716 at density 3), 854c2b01 against 2a30a90f. The aim is 250,000 triangles and 150 draws.

| | Triangles | Draws |
| --- | --- | --- |
| Day | 474,388 to 229,283 | 116 to 111 |
| Night | 493,582 to 265,814, still over the aim | 122 to 118 |

All of it is the city pass. The sun map and reflections draw nothing in most pictures here. Main pass alone by day on this Mac, one run on a busy machine: 0.614 to 0.516 ms best, 0.694 to 0.602 best quarter. From above nothing changed (211,185 triangles by day in both). Nothing is measured on an iPhone.

| What was drawn | Triangles in this view | Now |
| --- | --- | --- |
| Every lamp of the squares, in full | 92,600 | 2,400, by size, view and houses |
| Christmas lights of the whole centre as one thing, by day too | 68,000 | Pieces of 160 m, none in this view. One joined list from above |
| All pieces of the 64 nearest stops | 28,300 | Ranges of one standing list, `clipCopies` |
| The great hall of the station, as soon as its sphere was in view | 23,400 | 8,100, counted in Node |
| Wires up to the edge of the tile, though the shader fades them at 310 m | 19,400 | Ranges of one standing list, within 311 m |
| Signals of a whole tile | 12,800 | Cut like the walls of the survey |
| Far people in full because one stood nearer | 536 each | 210 each from where a person is 8 pixels tall |

- **Trams and buses** end their list before edges thinner than 0.4 pixels, 14,482 to 7,495 triangles from about 95 m. The nearest decides for all.
- **Flat transparent cards were drawn twice.** Three does that with every transparent material of two sides, and looks up its program anew twice in each picture. Five materials say `forceSinglePass` now, `tests/one-pass.test.js` finds the next one. Their shaders change by a define, so the table of shaders has to be made anew.
- **Hiding people behind houses brings nothing in this view**: up to 166 m no open place is hidden, from 500 m 88 of 100 are.
- **Still large**: the station in full view 34,100, three people close by 26,100, roof fittings 20,800, at night the light under the Christmas lamps 17,200 (two passes on purpose) and bulbs 17,900.
- The count from above with the budget tool did not come to rest in 420 s, in neither version, so above is counted with `tools/replay-picture.js`.

### What reaches a sample in the street, 26 December

Each picture was recorded in the page and drawn again in pieces of 32 triangles or single copies with a visibility query, main pass, 402 x 714 at density 1.23, by day, Chrome for Testing. 923d172d, 20 views beside trams and on foot:

| Triangles a picture | Mean |
| --- | --- |
| Drawn | 389,838 |
| With at least one sample in view | 29,349 |
| Hidden by houses alone | 73,373 (19 %; 12 to 26 %) |
| Hidden by other things, or between the samples | 6,553 |
| Outside of the picture, facing away or thrown away by the shader | 280,563 (72 %) |

- **Not built: sets of what can be seen, baked for each cell of the street.** The rule was a third hidden by houses, it is a fifth, with `presentation/behind-houses.js` already at work.
- **Built instead: `clipCopies` in `survey-view.js`.** Meshes of many standing copies were drawn whole as soon as a corner was in view. Now groups of neighbours have boxes, each picture draws ranges of the same list (`HSL_copies` in `gpu/context.js`, firstInstance), and houses hide them too. No buffer is written when the view turns. It serves wires, stops, masts (both forms share one list), lawn, market stalls, doors, balconies, the station terminal and, as points in plots of 16 sorted by place, trees from afar.
- **Brings**, a322eba8 with plain's cuts of the same night: 376,817 to 219,088 triangles over the same 23 views, what reaches a sample stays 33,000 to 34,000. The view of the budget 475,602 to 279,219.
- **Costs** 14 microseconds of page time for 1,000 boxes on this Mac, and ranges: 408 a picture for all kinds, about 40 of them from this. 185 come from street strips and street parts, which `clipSurvey` cuts finely. In the count of the budget one draw with many ranges is one.
- **Ranges against triangles**, built page, street by day and at night, all passes. Gaps of 64 triangles in the lists of `clipSurvey`: 259,929 and 267,800 triangles, 499 and 505 calls. 96: 270,012 and 269,382, 430 and 439 calls, taken. 192, on a state a little older: 294,720 and 322,374, 324 and 334 calls. What a call costs an iPhone against 100 triangles is not measured, so the limit of the budget decided.
- **Nothing left out would have been seen**: 25 views, everything drawn and each piece asked; none of those left out had a sample.
- **Nothing pops**: four ways in Kaivokatu, Rautatientori and Senaatintori, 7 to 69 m long, turning up to 3 degrees a picture, 78 moments each by day, at night and in low sun, 402902e4. Each moment was drawn with the selection, with everything (no ranges, no hiding, no frustum) and with the selection again, each time with a new sun map. 222,292 against 846,108 triangles by day, 241,044 against 930,284 at night. At most 9 pixels of 434,000 clearly different between selection and everything, 11 between two pictures with the selection. With one piece in 40 taken out on purpose the same test showed up to 626. Only every fifth or sixth picture of a way was compared.
- *A mistake on the way*: `Mesh.count` is 1 in Three, so of the wires only the first eight were looked at. The query found it, no test had. *The first moving test was void*: three of the four ways stood still, now it stops when no triangle is drawn.
- **Not checked**: Safari and an iPhone, time on the card, reflections in shop windows by themselves.
- **Left outside of the view** after this: trees, roof fittings, waterfront, ground, street kit. See the next part.

### Trees, roofs and the water front, 26 December

Same way of counting, main pass, 494 x 878, June, Chrome for Testing. "Yards" are nine yards and six views from above in Lauttasaari.

| Triangles a picture | Before (8602bf50) | Trees and roofs (7f3f017f) |
| --- | --- | --- |
| Street, 20 and 18 views | 233,835 | 155,273 |
| Yards | 199,929 | 101,323 |
| Yards, with at least one sample | 15,918 | 14,911 |
| Yards, trees with branches | 71,415 (8,405 seen) | 22,179 |
| Yards, cards and shade of trees | 31,418 | 5,416 |

- **Built**: roof fittings, roof vents and all levels of the trees draw from standing lists through `clipCopies`. The water front, the ground and the things of the street are cut by clusters of 32 triangles (`openRanges` and `clipSurvey` in `survey-view.js`).
- **What a thin branch costs**: little, once trees are cut to the view. Limbs of the medium trees are at most about 2,600 of 94,000 triangles in a yard, all wood of the finest trees at most about 6,300.
- **Branches behind leaves stay in summer**: leaving them out needs a second draw for each tile, for less than a tenth of the picture. Bare trees keep all of theirs in any case.
- **Tried and dropped: cards from 150 m on phones** instead of 240 m. 5,500 triangles less in a yard, but bare trees become pale blots without trunks and leafy ones become round.
- **Nothing pops, for trees and roofs (7f3f017f)**: 156 moments in the street by day and in low sun differ in at most 2 pixels from a picture of everything, two equal drawings in at most 11. 78 moments in yards by day and at night: at most 3, equal ones at most 3. With one box in 40 left out on purpose the same test finds up to 10,975 pixels.
- *Void*: the films from above and in the park. They came from the picture kept for views from above (`aerial-cache.js`), so all drawings were the same one. The counter-check showed it, with 0 pixels.
- **All of it together** (cc95e8fe, r8/christmas a939b340 or later merged in): the street 143,938 to 137,905 triangles over the same 25 views by the water front and the street kit, main pass. Street kit alone 5,197 to 410, in yards 4,841 to 459: it is one mesh around the eye and was drawn whole; now it is laid down by direction and cut by clusters.
- **Budget**, built page, all passes: street by day 221,987 triangles, 127 draws, 435 calls; at night 217,437, 132, 436.
- **Tried and dropped: the ground in finer pieces.** Not one triangle less, 5,200 in the street and 9,001 in the yards both ways, most of it behind houses.
- **"Above, night, at rest"**, about 1,230 triangles more than at a2ecaea0: the Christmas bulbs of the streets and of the centre are one list from above since 5251b395 (11,270 to 12,510 a picture, one draw less). The nearer of the two places now decides how many bulbs both show. Left as it is.

### Five places at night, 26 December

Built page at phone size (402 x 716, density 3), camera moving, on a Mac, one run each. Before is d6bd570c, after is 2b955320. Two runs of one build differ by up to 3.5 %.

| Night | Triangles | Draws |
| --- | --- | --- |
| Kaivokatu | 248,514 to 230,210 | 119 to 124 |
| Kauppatori, walking | 229,670 to 205,995 | 106 to 110 |
| Kauppatori, 22 m | no count (browser did not start) to 204,552 | 110 after |
| The market itself, 22 m | 242,505 to 206,884 | 106 to 111 |
| The market itself, walking | 187,723 to 175,071 | 103 to 108 |
| Aleksanterinkatu, 22 m | 227,582 to 200,551 | 110 to 115 |
| Aleksanterinkatu, walking | 183,949 to 128,785 | 93 to 97 |
| Kamppi, 22 m | 155,138 to 151,908 | 83 to 82 |
| Kamppi, walking | 160,239 to 154,421 | 81 to 81 |
| Hakaniemi, 22 m | 182,512 to 186,334 | 82 to 84 |
| Hakaniemi, walking | 162,369 to 163,177 | 83 to 83 |

Kamppi and Hakaniemi did not change beyond the noise. At 48f72c8d, before copies were cut to the view, Kauppatori had 298,847 from 22 m and 334,992 walking.

- **Market stalls**, 94 with 1,254 triangles each: every stall carried the goods of both kinds of seller, and a flat canvas in three rows. 117,876 to 67,276 for all of them.
- **Light under the Christmas lamps**, 17,220 in every view: now cut to the view, one mesh for each of its two passes.
- **People in full**, 8,692 each: a phone shows at most two, from 9 instead of 13.6 m. The middle form is 6 mm off, half a pixel there.
- **Christmas bulbs**, 17,900 in Kaivokatu: pieces of 80 instead of 160 m, about 6,000 left. Costs up to five draws.
- Left: the station in full view, 34,140 in one piece. Two buses with their insides in Kamppi, 52,900. The city hall, 19,700.

Pictures at night: no more than 0.01 % of the pixels clearly differ at street level, beyond what a build differs from itself (0.56 % in the water of Kauppatori). From 330 m 0.26 %: the same garlands light other bulbs of theirs. Not checked: an iPhone, a walk past the people and the Christmas lights, and the moment at 300 m of height when one list of bulbs takes over.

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

## Sky, light, sea, halls and the rest (area D of the sweep)

Counted at phone size (390 x 844 at 3) by day, camera still, first 60 s and 6 s of rest, Chromium on the Mac, build 76ef507a, unless it says "read". Who started a pass comes from a copy of the build that notes the caller. Nothing of this was measured on an iPhone.

| What | Where | How often, how much | State |
| --- | --- | --- | --- |
| **The still city was captured again and again.** Its picture lived 100 ms on a phone, and each tiny draw of the warm-up that had to wait for its pipeline declared the whole city out of date | `application/street-frame.js`, `presentation/whole-picture.js`, `presentation/pipelines.js`, `stage-draw.js` | 573 captures in 60 s, 101 in the last 10 s. 115 of the calls came from the warm-up, 25 in the last 10 s | Repaired, 5d32aa89 and bf75edb7. Traced again on f3fcbce7: 63 captures, 7 in the last 10 s. Pictures after 30 s of rest, old against new: 0.02 % of the pixels clearly differ, two runs of the old build 0.12 % |
| **The sun map was drawn again with every picture while the city arrived**, because it reported its own missing pipelines as a change, and the light of the city with it. Roofs, tiles and landmarks each started both again | `main.js` `missed`, `sunlight.js`, `city-light.js`, `world.js` | 37 sun maps, most of them in the first seconds. 11 surveys of the city | Repaired, 5d32aa89, f97f2e11 and 52f6abf6. Traced again: 13 maps, 4 surveys. These traces had no title, for `index.html` leaves it out for an automated browser. With one: a map at 0.5 s, one with the last tile, two more 150 ms apart for pipelines that were missing |
| **Each landmark and each roof with equipment started the map and the city light anew after the title** | `main.js` `frame`, `world.js` `partsComing`, `landmarks.js`, `monuments.js` | First 13 s with a title: 12 maps and 7 surveys | Repaired, 803ebf54: 8 and 4. The outlines of the landmarks cast their shadow meanwhile |
| **Light of the great hall kept for good** once somebody had been near the station | `great-hall.js`, `lightMap` | 17 MB (read, from its format and size) | Repaired for phones, b140ed11: gone after a minute beyond 900 m, back from 700 m. The hall shows from 420 m |
| **What the light of the city needs only while it is solved** | `city-light.js` | 13 of 27 MB on a phone, 54 of 109 elsewhere (from formats and sizes) | Repaired, 4b2129b0: gone 5 s after the last solution |
| **Surface line of the metro in one block**, when a metro is chosen or near its line, not for everybody | `metro.js` `trackGeometry`, `metro-tunnel.js` `grain` | 66,924 corners: 275 ms cold in Node, 17 to 30 warm. The rock: 119 ms cold | Repaired, 1cfbff97: 732 and 11 steps, up to 3.4 ms warm. Cold single steps still took up to 161 ms in Node while the code was compiled |
| **Sky for the sea painted five times a second**, though its clouds move a quarter of a texel in two seconds | `sea-sky.js` | 297 passes of 256 x 256 in 60 s | Repaired, 670a55f8, and again at once when fog drifts in |
| **Clouds and the sky for the sea drawn on under the flat map** | `main.js` `frame` | 256 cloud tiles and 38 pieces of sky in 7.7 s (counted by an earlier entry) | Repaired, f3fcbce7 |
| Heights of the ground under vehicles, asked for in every picture also from above | `floorAt` through `surfaceAt`: `car-fleet.js` `settle` and `bank`, `domain/rail-profile.js` `railGrades` and `railLevel`, `main.js` `screen` | 2.7 million looks in 60 s, about 750 a picture. Cars 58 %, trams and trains 26 %, labels 11 % | Repaired, fd05546b, see area B |
| Sun map drawn again every 150 ms while one of its pipelines is missing | `sunlight.js` `updateSun` | 2 to 3 maps at each change of place | Open, small. It could wait for the pipeline instead |
| The whole recording was unpacked also when live reports arrive | `infrastructure/packed-replay.js`, `feed.js`, `line-hops.js` | 133 KB, 70 ms in 13 slices, 4.7 MB (Node, packed much as the build does) | Repaired, a3bd9fb2: fetched as before, unpacked only when no reports come for 8 s, or when a direct ride asks for it |
| Heights under the fog, 16,384 at once on the page | `fog-map.js` `fogTops` | Once when fog or a shower comes, again when the wide terrain arrives. First time 35 to 350 ms in Node on a busy machine, then 3 to 27 | Open, small. Nothing in clear weather |
| Colour image of the sun map, which nobody reads | `sunlight.js` `sunTarget`, the same in `deck-light.js` | 1 MB on a phone, 4 MB elsewhere (read) | Open. Three gives every target a colour, so `gpu/` would have to leave it out |
| Bollards, benches and bins: buffers for 96,000 corners, and the whole selection again for each tile that arrives | `street-kit.js` | About 3 MB (read) | Open |
| Heights and colours of all trees of a tile worked out on the page | `vegetation.js` | Once a tile (read) | Open, could go into the tile worker |
| Floors of the streets laid again for each tile | `streets.js` `layFloor` | Once a tile (read) | Open |
| Whole buffers sent for a few ships | `ais-ships.js` | With each change of a ship (read) | Open, small |
| Market, harbour, obelisk and Christmas come for everybody, wherever the view opens | `main.js` `startMap` | One time each. The harbour is the largest | Open. `horizon` has reduced the harbour |

**The sun map by cells, 26 December.** A tile that comes or goes, a roof and a landmark give `invalidateSun` their box, and only the cells of the map under it are drawn. The map looks along the rays, so a shadow of any length lies in the same cells as its house. Benches, stops and the full forms of landmarks wait until the scale has rested for 100 ms.

Each tile with casters that stood was taken out and brought back, quiet Mac, `done` is until the card is through. Mean of a tile that arrives, with those that touch no cell and now cost nothing:

| View | Sun | Tiles that touch the map | Draws | Triangles | Page, ms | Done, ms |
| --- | --- | --- | --- | --- | --- | --- |
| Street, 160 m | high | 2 of 12 | 54 to 9 | 234,000 to 37,000 | 0.30 to 0.06 | 0.70 to 0.13 |
| Street, 160 m | 17 degrees | 3 of 12 | 55 to 12 | 303,000 to 63,000 | 0.30 to 0.07 | 0.90 to 0.20 |
| 800 m up, 2,048 m | high | 7 of 12 | 72 to 31 | 488,000 to 120,000 | 0.30 to 0.13 | 0.97 to 0.39 |
| 800 m up, 2,048 m | 17 degrees | 9 of 12 | 73 to 41 | 595,000 to 196,000 | 0.34 to 0.22 | 0.94 to 0.52 |
| Phone size, 448 m | high | 2 of 8 | 59 to 15 | 360,000 to 83,000 | 0.35 to 0.10 | 1.05 to 0.25 |
| Phone size, 448 m | 17 degrees | 4 of 8 | 69 to 32 | 396,000 to 145,000 | 0.42 to 0.18 | 1.15 to 0.49 |

- One pinch from the opening view to the station square, two runs each: 18 and 20 maps before, 9 and 7 after. In the seconds until the first pinch nothing is gained: 23 and 22 before, 23 and 22 after.
- Near the street the tile under the eye still costs a whole map, 0.7 to 1.2 ms. Differences of 0.1 to 0.2 ms are noise here.
- Texels against a whole map from the same place: at most 639 of 4.2 million differ, at most 10 of them by more than 50 of 65,535. From 800 m, high sun, the picture differs from the whole map in 1,265 pixels, two loads of the same in 1,233, and without the tile in 162,703. In low sun 537,286, 536,745 and 807,322.
- One comparison of eleven, during a flight over the city, had 2,206 texels off by more. Not seen again. A guess: the street furniture goes out of sight from high up without saying so, as before.
- Not measured on an iPhone.

**Draws at rest:** 34.8 a picture on 76ef507a, 4.7 on 803ebf54. The second includes the work of the others that was merged by then. The card held 298 and 240 MB after the first minute, with the same remark.

**Nothing to repair:** `rooms.js`, `wall-props.js`, `meadow.js` and `masts.js` pack only what is near and send only that part. Weather, side trips, radio, finder, postcards, history and the travel map start nothing before somebody asks. `setInterval` runs only in the departure board, the event panel and the radio, while they are open.

**Tried without gain:** a box for each triangle in `floorAt` (`floor-grid.js`). Over floors 82 ns a look before and after, elsewhere 26 and 29. Small integer keys: 79 and 18, within the noise of a busy machine. Reverted. With 242 of 4,714 ms it still has the largest time of its own on the page. The number of looks is what counts, not the look itself.

### Where the page spends its time while somebody drags

Phone size (390 x 844 at 3), processor slowed 5 times, 60 s of touches on `#overlay` from the home view to the street and up again, three times, with the recording. Chromium on a Mac on which others were working, **not an iPhone**. The sampler starved: 23 to 35 of 61 s lay in gaps over 5 ms and are left out, so the times are too small and only their order counts. Long tasks come from the browser itself and are complete.

| Build | Runs | Long tasks | Together | Longest |
| --- | --- | --- | --- | --- |
| 4889727f, before | 3 | 35, 42, 45 | 3.0, 3.5, 3.8 s | 182 ms in the run looked at closely |
| 1dd72549, with the first four repairs | 3 | 16, 18, 18 | 1.2, 1.3, 1.3 s | 141, 168, 213 ms |
| 5da4f885, with the cars as well | 1 | 10 | 0.7 s | 186 ms |

Garbage 36.5, 29.5 and 28.5 MB a second, one run each.

**The 25 functions with the most time of their own**, 5da4f885, ms in the 26 s that count. Time of the browser (1,746) and idle (2,333) not listed.

| ms | Function | Owner |
| --- | --- | --- |
| 914 | `update` of Three's attributes | opening |
| 551 | `renderBufferDirect` of Three | opening |
| 437 | `updateMatrixWorld` of Three | opening |
| 398 | `multiplyMatrices` of Three | opening |
| 388 | `step`, `simulation/cyclists.js` | people |
| 348 | `projectObject` of Three | opening |
| 341 | `collectWalkers`, `simulation/foot-traffic.js` | people |
| 338 | `draw`, `gpu/context.js` | webgpu |
| 310 | `upload` of Three | opening |
| 288 | `skirt`, `domain/footprints.js` | people |
| 269 | `setValueV4fArray` of Three | opening |
| 267 | `draw`, `presentation/map-overlay.js` | polish, open |
| 265 | `locate`, `simulation/walk-cycle.js` | people |
| 264 | `floorAt`, `floor-grid.js` | people now. 648 and 649 before the repairs of the cars |
| 258 | `sample`, `infrastructure/fleet-sampler.js` | polish, open |
| 257 | `writeBuffer` of the browser | webgpu |
| 252 | `inView`, `survey-view.js` | horizon |
| 250 | `renderBufferDirect`, `presentation/whole-picture.js` | webgpu |
| 244 | second `update` of Three | opening |
| 240 | `look`, `simulation/traffic-motion.js` | opening |
| 226 | `end`, `gpu/context.js` | webgpu |
| 207 | `advanceTraffic`, `simulation/traffic-motion.js` | opening |
| 195 | `setProgram` of Three | opening |
| 189 | `samplePose`, `simulation/traffic-routes.js` | opening |
| 173 | `steer`, `simulation/walk-cycle.js` | people |

**The longest tasks.** Before the repairs at least 13 of the 18 longest were one thing, the paving of an arriving tile. The last run had only 10, so the list goes on with those of the two runs before it.

| ms | At | Cause | Owner |
| --- | --- | --- | --- |
| 186 | 8.3 s | First picture of the street: people, cyclists, first draws. 95 of it not explained by samples | people, opening |
| 70 | 8.9 s | Second one: first draws of new things | opening |
| 65 | 28.1 s | Mixed, half not explained | - |
| 63 | 2.5 s | Trees of a tile, and the cars | polish, opening |
| 62 | 21.1 s | The flat map starts, `overview.js`. Mostly not explained here, 48 ms in the run before | opening |
| 57 | 1.5 s | Labels 14 ms, parked cars 8 | polish |
| 54 | 1.0 s | First picture | opening |
| 54 | 47.9 s | People | people |
| 53 | 7.8 s | Roofs of a tile | plain |
| 53 | 28.2 s | Not explained, the sampler saw nothing | - |
| 91 | 8.6 s, 1dd72549 | People and the outlines of houses they walk round | people |
| 89 | 19.9 s, 1dd72549 | Textures of new things, 25 ms in `spread16` even now | stall |
| 83 | 27.4 s, 1dd72549 | Bicycles and cars at the street | people |
| 79 | 7.9 s, 1dd72549 | Garbage collector 15 ms, roofs 5 | all |
| 66 | 20.8 s, 1dd72549 | The flat map reads its style | opening |

**Most garbage**, KB a second, 5da4f885: `step` of the cyclists 1,380 (people), `multiplyMatrices` 1,210 (opening), `Math.hypot` 943 and `next` of loops 917 (many callers), `draw` of the parked cars 847 (polish, open), `advanceTraffic` 825 and `yieldTo` 643 (opening), `draw` of `gpu/context.js` 714 (webgpu), `vehicles.js` 712 (polish, open), `rejoin` 562, `clear` of the footprints 448 (people), labels 448 (polish, open).

Repaired from these lists:

- 825585ed: `spread16` in `gpu/textures.js` made an array for each texel. 1024 x 1024 in Node: 49 to 279 ms before, 3 to 22 after, same bytes for all 65,536 values.
- 91565802: the trees of a tile get a picture of their own. 1dd72549: instruments keep their last values, the harbour uses no `Math.hypot`.
- 395cc9ea: a parked car is placed once, and again only when the ground has changed. 5da4f885: the fall across the road is looked up only up to 250 m on phones and 700 m elsewhere.

The recording in a release build with an imitated feed (a3bd9fb2): packed during 20 s of live reports, unpacked at 34 s after they stopped. Without any report at 8.2 s, while its first part shows from the start as before.

Pictures of 4889727f and 5da4f885, three views by day: one identical, two with 0.00 % of the pixels clearly different.

For the cyclists: `step` works out angle, sine, cosine and kind of every vehicle again for each rider. Once a picture would do (read, not tried).

**Read from top to bottom:** `aerial-cache`, `air`, `air-lines`, `ais-data`, `ais-feed`, `ais-motion`, `ais-mqtt`, `ais-ships`, `ais-trail`, `ais-wash`, `ambience`, `api-client`, `asset-url`, `atmosphere`, `aurora`, `boot-assets`, `city-light`, `city-pulse`, `clouds`, `clouds.worker`, `concourse`, `counts-store`, `crown-shade`, `deck-height`, `deck-light`, `decode-map`, `decode-map.worker`, `device`, `feature-slot`, `ferry`, `finder`, `finder-keys`, `finish`, `fmi-weather`, `frame-monitor`, `gesture-load`, `gpu-residency`, `great-hall`, `harbor`, `harbor.worker`, `harbour-layer`, `harbour-watch`, `idle-fleet`, `lamp-field`, `lamp-paths`, `lamp-view`, `landmarks`, `light-change`, `light-field`, `light-rays`, `lighting`, `lighting-preview`, `look`, `main`, `map-pixels`, `market`, `market-front`, `market-light`, `metrics`, `metro`, `metro-cabin`, `metro-hall`, `metro-mesh.worker`, `metro-model`, `metro-ride`, `metro-tunnel`, `metro-way`, `monument-draw`, `monuments`, `moorings`, `nearby-poles`, `on-demand`, `optics`, `pack-harbor`, `paving`, `perf-budget`, `platforms`, `precipitation`, `radar-data`, `radar-image`, `rain-cover`, `rain-splash`, `rain-veil`, `reflection`, `road-light`, `roofs`, `sea-sky`, `sea-winter`, `season`, `self-start`, `shore-batch`, `shore-glow`, `sky-uniforms`, `snow`, `snow-banks`, `snow-cover`, `sound-layers`, `square-glow`, `stars`, `station-cache`, `stop-grid`, `stop-label`, `stop-led`, `stop-register`, `stop-source`, `stops`, `street-irradiance`, `street-register`, `street-sound`, `streets`, `sun-shafts`, `sunlight`, `surface-platforms`, `surface-rain`, `sustained-energy`, `temporal`, `terrain`, `traffic`, `traffic-ahead`, `tyre-spray`, `umbrellas`, `vegetation`, `weather-code`, `weather-layer`, `weather-sky`, `weather.worker`, `wet-mirror`, `wet-street`, `world` (`.js` or `.mjs`, all in the main folder), `infrastructure/*`, `backend/*`, `gpu/*` except `wgsl.js`, `interface.js` and parts of `words*.js`, and `aerial-atlas.js`, `atmosphere.mjs`, `branch-view.js`, `building-survey.js`, `buildings.js`, `cloud-noise.js`, `cloud-sky.js`, `energy-windows.js`, `feed.js`, `field-notes.js`, `fmi-weather.mjs`, `grove-view.js`, `gulls.js`, `harbor-meshes.js`, `harbour-chart.js`, `infrastructure/early-worker.js`, `infrastructure/street-sources.js`, `infrastructure/tile-scheduler.js`, `island-spans.js`, `islands.js`, `keisarinnankivi.js`, `lanterns.js`, `markers.js`, `massing.js`, `masts.js`, `meadow.js`, `metro-synth.js`, `opening-region.js`, `overview-programs.js`, `overview-schedule.js`, `overview.js`, `pacing.js`, `pages-sw.js`, `pin-map.js`, `places.js`, `prepare.js`, `presentation/warmup-state.js`, `rail-feed.js`, `relief-index.js`, `road-strips.js`, `rooms.js`, `route-poles.js`, `sea-spectrum.js`, `sea-wind.js`, `sea.worker.js`, `stage-draw.js`, `station-east.js`, `station-meshes.js`, `station-portal.js`, `station.js`, `street-kit.js`, `street-kit.worker.js`, `street-residency.js`, `subway-entry.js`, `surface.js`, `survey-bounds.js`, `survey-codec.js`, `survey-envelope.js`, `survey-feet.js`, `survey-index.js`, `survey-normals.js`, `survey-openings.js`, `survey-sheet.js`, `survey-view.js`, `suspension.js`, `tile-props.js`, `turf.js`, `uploads.js`, `variant-warmup.js`, `visibility.js`, `wall-props.js`, `weather-controller.mjs`, `weather-state.mjs`.

**Read in the second round:** `ambience-synth.js`, `asset-index.js`, `beat/beat-engine.mjs`, `beat/beat.mjs`, `behind-houses.worker.js`, `building-footprints.js`, `building-mesh.js`, `christmas.js`, `clock.worker.js`, `crossings.js`, `detail-flat.js`, `detail-index.js`, `early-tile.js`, `excursions.js`, `exterior.worker.js`, `facade-engine.js`, `fleet-envelope.js`, `fleet-packet.js`, `fleet-radar.js`, `gpu-stages.js`, `gpu/word-table.js`, `gpu/words.js`, `gpu/words.worker.js`, `ground-cover.js`, `helsinki-time.js`, `hfp-batch.js`, `hfp-stream.js`, `hfp.worker.js`, `infrastructure/far-motion.js`, `infrastructure/fleet-sampler.js`, `infrastructure/fleet-stream.js`, `infrastructure/foot-router.js`, `infrastructure/live-subscription.js`, `infrastructure/packed-replay.js`, `infrastructure/tile-images.js`, `infrastructure/tile-residency.js`, `infrastructure/tile-slot.js`, `infrastructure/traffic-channel.js`, `infrastructure/traffic-step.js`, `infrastructure/vehicle-stream.js`, `infrastructure/worker-errors.js`, `infrastructure/worker-job.js`, `late.worker.js`, `market-hall.js`, `mirror-cull.js`, `monument-meshes.js`, `monument-outlines.js`, `monument-parts.js`, `monument.worker.js`, `municipal.js`, `municipal.worker.js`, `night-room.js`, `opening-stream.js`, `optics-lab.js`, `precipitation.mjs`, `prime-hours.js`, `pulse-map.js`, `radar-cell.mjs`, `radar-map.mjs`, `rail-board.js`, `rain-cover.mjs`, `rain-splash.mjs`, `rain-veil.mjs`, `reach/reach.mjs`, `recorder.js`, `regional-style.js`, `relief-view.js`, `renderer.js`, `replay-codec.js`, `replay-stream.js`, `ride-camera.js`, `road-station.mjs`, `roof-engine.js`, `roof-kit.js`, `route-codec.js`, `route-data.js`, `service-notices.js`, `surface-rain.mjs`, `tile-layers.js`, `walk-hud.js`, `wall-clock.js`, `weather-link.js`, `weather-sky.mjs`, `weather.worker.mjs`. Most of these run only once somebody opens or asks for something, or it rains.

**Not read, only searched** for timers, buffers and textures sent whole, and images that are kept. Many belong to the areas of the others: `ais-hull.js`, `alight.js`, `api-contract.js`, `arcade.js`, `ateneum.js`, `boards.js`, `branchwork.js`, `bridge-model.js`, `building-kind.js`, `building-register.js`, `building-style.js`, `bus-apertures.js`, `bus-wheel.js`, `cab-display.js`, `cab-light.js`, `cab-radio.js`, `cab-shapes.js`, `cab-view.js`, `cabin-clutter.js`, `cabin-loader.js`, `cabin-model.js`, `cabin.js`, `cabin.worker.js`, `car-fleet.js`, `car-matrix.js`, `car-model.js`, `car-paint.js`, `carriage-atlas.js`, `carriage-light.js`, `carriage-view.js`, `carriage.js`, `catenary.js`, `catenary.worker.js`, `cathedral.js`, `central-layout.js`, `centre-grid.js`, `classical.js`, `coach-door.js`, `coach-seat.js`, `coach-shade.js`, `concourse-details.js`, `crowd-draw.js`, `crowd-hours.js`, `crowd-live.js`, `crowd-paint.js`, `crowd.js`, `crowns-afar.js`, `cycle-model.js`, `cycles.js`, `deck-meshes.js`, `departures.js`, `doorway.js`, `driver-cab.js`, `driver-hands.js`, `entry-geometry.js`, `esplanade-palaces.js`, `event-display.js`, `event-panel.js`, `finlandia.js`, `fleet-buffers.js`, `fleet-instances.js`, `floor-grid.js`, `foot-route.js`, `foot-route.worker.js`, `foot-sheets.js`, `footways.js`, `frame-schema.js`, `garden.js`, `gate-opening.js`, `glazing.js`, `gpu/wgsl.js`, `great-hall-board.js`, `great-hall-meshes.js`, `great-hall-shader.js`, `grilli.js`, `hfp-events.js`, `history/lost-time.mjs`, `history/time-machine-core.mjs`, `history/time-machine.mjs`, `history/viewpoints.mjs`, `house-paint.js`, `indoor-sheets.js`, `inspection-round.js`, `inspection.js`, `interior-finish.js`, `island-church.js`, `island-profile.js`, `island-walls.js`, `jetty.js`, `journey.js`, `kaivokatu.js`, `kamppi-chapel.js`, `kiasma.js`, `kiosk-footprint.js`, `kirjatalo.js`, `lane-levels.js`, `line-hops.js`, `lit-shader.js`, `marine-map.js`, `mesh-sphere.js`, `metric-names.js`, `metro-hall-meshes.js`, `metro-way-meshes.js`, `metro-way-shader.js`, `monument-kit.js`, `monument-material.js`, `music-centre.js`, `national-museum.js`, `national-theatre.js`, `oodi.js`, `palace-paving.js`, `palace-trim.js`, `palace.js`, `parked-cars.js`, `parliament.js`, `pasila.js`, `passengers.js`, `path.js`, `pedestrian-head.js`, `pedestrian-model.js`, `pedestrian-shader.js`, `pitched-roof.js`, `platform-furniture.js`, `platform-profile.js`, `platform-search.js`, `pohjoisesplanadi.js`, `port-calls.js`, `port-panel.js`, `portrait.js`, `postcard-album.js`, `postcard-sheet.js`, `postcard-store.js`, `prime-mesh.js`, `promenade.js`, `pulse-activity.js`, `pulse-data.js`, `pulse-insights.js`, `pulse-pairs.js`, `quay-visit.js`, `radar-scan.js`, `rail-curves.js`, `rail-data.js`, `rail-shader.js`, `railway-wires.js`, `reach/deadline.mjs`, `reach/destination.mjs`, `reach/meeting.mjs`, `reach/reach-engine.mjs`, `reach/reach.worker.mjs`, `reach/shore.mjs`, `recorder-data.js`, `reflected-bank.js`, `retail-print.js`, `ride-connections.js`, `ride-exit.js`, `ride-framing.js`, `ride-links.js`, `ride-notices.js`, `ride-postcard.js`, `ride-reminder.js`, `ride-stops.js`, `rider-finish.js`, `road-clearance.js`, `rock-church.js`, `roof-frames.js`, `roof-kinds.js`, `roof-profile.js`, `roof-tones.js`, `root-shade.js`, `route-line.js`, `saved-stops.js`, `sculpture.js`, `sea-shader.js`, `seated-passenger.js`, `ship-camera.js`, `ship-card.js`, `ship-details.js`, `ship-material.js`, `shoal.js`, `shop-places.js`, `shop-signs.js`, `shore-meshes.js`, `shown-moment.js`, `signal-geometry.js`, `signal-sites.js`, `signals.js`, `skywheel.js`, `sm5.js`, `sound-writers.js`, `souvenir.js`, `stadium-tower.js`, `stamp-sheet.js`, `station-bays.js`, `station-cache.mjs`, `station-flow.js`, `station-paint.js`, `station-tower.js`, `station-wire.js`, `stop-label.worker.js`, `stop-search.js`, `street-company.js`, `street-crowd.js`, `street-cycles.js`, `street-fronts.js`, `street-lines.js`, `street-notices.js`, `street-photo.js`, `street-population.js`, `street-raster.js`, `street-stop-codec.js`, `surface-palette.js`, `survey-landmarks.js`, `swedish-names.js`, `terminal-frame.js`, `terrain-blocks.js`, `terrain-grid.js`, `terrain-mesh.js`, `terrain.worker.js`, `tile-bounds.js`, `tile-package.js`, `tile.worker.js`, `timeline.js`, `touch-stick.js`, `track-end-geometry.js`, `track-ends.js`, `traffic-ahead.worker.js`, `traffic.worker.js`, `train-cab.js`, `train-cushion.js`, `train-door.js`, `train-nose.js`, `tram.js`, `tramspotting.js`, `transit-endpoint.js`, `transit-fm.js`, `tree-register.js`, `trip-book.js`, `trip-menu.mjs`, `trip-reveal.js`, `trunks.js`, `tyre-spray.mjs`, `umbrellas.mjs`, `uspenski.js`, `vehicle-ends.js`, `vehicle-front.js`, `vehicle-model.js`, `vehicle-radio.js`, `vehicle-reflections.js`, `vehicle-roofs.js`, `vehicle-shell.js`, `vehicles.js`, `walk-board.js`, `walk-clearance.js`, `walk-corridor.js`, `walk-departure.js`, `walk-doors.js`, `walk-guide.js`, `walk-height.js`, `walk-trail.js`, `wall-dress.js`, `wall-frames.js`, `wall-height.js`, `wall-kinds.js`, `wall-layout.js`, `wall-record.js`, `wall-style.js`, `wall-twins.js`, `wardrobe.js`, `water-view.js`, `west-hall.js`, `west-terminal.js`, `window-records.js` are among them. So are the files that only bake data or test.

### Long tasks while the map is dragged (area D, second round)

Chromium on a busy Mac, phone size, processor 5 times slower, 60 s of drags, three runs each by turns, 2233523d against 5c64e292. Not an iPhone.

| Tasks over 50 ms | Before | After |
| --- | --- | --- |
| Number | 14, 9, 11 | 10, 9, 12 |
| Together, ms | 1,056, 727, 752 | 661, 690, 815 |
| Longest, ms | 177, 186, 167 | 142, 158, 155 |

The longest task is shorter in all three runs. The number and the sum overlap between the builds, so no gain is proved there.

**Again on a quiet Mac, five runs each by turns,** e3fc27b6 against 50103479 (paving, flat map; the earlier repairs are in both):

| Tasks over 50 ms | Before | After |
| --- | --- | --- |
| Number | 4, 4, 2, 4, 3 | 3, 5, 2, 5, 3 |
| Together, ms | 233, 226, 107, 219, 164 | 167, 291, 120, 277, 209 |
| Longest, ms | 66, 62, 55, 62, 56 | 63, 67, 62, 63, 97 |

**No gain.** These drags end each round beyond 3,900 m, so the flat map is needed there and is still built, at about 20 s. What a visitor saves who stays below that is not measured: they no longer load or build it at all. The tasks at 20 s are left.

- Done: trees grouped in typed arrays, the great hall built in a worker (it was a task of 130 ms in one run), labels of stops painted a few per picture, the flat map started between gestures, smaller levels only for written layers (one new label took 448 passes), the edge beside a tree without garbage (191 to 67 ms for 100,000 places in Node).
- Left: the first street picture, 142 to 158 ms. The largest part is the first crowd (83 of 209 ms in an earlier run). The start of the flat map still makes tasks of 62 to 85 ms at 20 s.
- Garbage: 24.9 MB/s on the page and 65 MB/s in the workers, but collecting it took the page only 411 ms of 60 s. Fewer objects alone bring little there.
- Most called in 60 s: `paving` in `ground-cover.js` 36.9 million in the workers, `wrap` in `traffic-motion.js` 9.8 million on the page. **Many calls are not much time:** the engine puts such small functions into the loop by itself.
  - Paving: bit masks instead of functions make the sweep 22.6 to 17 ms a tile in Node (made-up tiles, same bytes). It runs in a worker, so no picture gets shorter by it.
  - Car step: 0.05 ms for 117 shown cars and 0.17 for 461 in Node. Working out the grid cell once a row brought nothing (0.050 and 0.174 to 0.176 ms, same cars). Taken back.
- The flat map on phones is loaded only when somebody zooms out to 3,900 m, where it is shown. It was loaded from 1,800 m. The 2D button does not need it: it tilts the city. The first time out there the city stands until the map is ready. In Chromium at phone size, 5 times slower and with a local server, it came 1,538 to 1,935 ms after the first pinch instead of 1,362 to 1,460 (three runs each). The file has 1.06 MB, so on a real network it takes longer. Not measured on a phone.
- **Brought nothing:** `hides` in `domain/behind-houses.js` without logarithm and hypot. Same answers, 44 instead of 45 ms for 400,000 boxes. Taken back.

### The owner's visit, replayed (area D, third round)

Loading, the settling after the title, a pinch over Kluuvi down to the street, two drags. Phone size, Chromium, processor slowed five times, live data off. Nothing of it was measured on an iPhone.

**What went in.** Counts of work. None of the three makes the replay visibly smoother.

| Cause | Repair | Number |
| --- | --- | --- |
| Smaller levels were made for layers of a picture that hold nothing yet | Only for those that were written | The picture with all stop labels: 451 to 311 passes, still 61 to 74 ms |
| All 22 layers of the station hall's light were sent | The four to six that count for the present sun | The hall looks the same, at most 10 of 255 apart |
| A tile that came or went had all 16 plots of the light from above drawn again | Only those it touches | 2 to 4 of 16 |

**What failed.** Pictures above 33 ms in the two drags, each line one quiet set by turns, one number a run:

| Tried | Before | After | Why |
| --- | --- | --- | --- |
| Everything together, with a zoom that lasts until the fingers are up and no station hall during it | 1 0 1 0 | 3 5 3 4 | What waits for the end of the pinch comes in the drag |
| The hall allowed during the zoom again | 0 1 1 | 10 2 2 | Stop labels |
| The same, and pictures allowed after 0.7 s | 0 1 1 | 7 5 8 | Stop labels |
| Stop labels all at once again, as before | 1 0 0 | 1 2 1 | The long zoom |
| The long zoom out too | 1 0 0 | 1 0 0 | |

- **Stop labels in shares** were not through before the first gesture. 100 to 340 passes then came in one picture of the pinch or the drags instead of six seconds earlier.
- **Pictures of tiles in strips of 256 rows** made the title half a second later (7.0 7.2 7.0 to 7.5 7.7 7.7 s). Whether they help Safari is not known.
- **Lanes worked out in the worker:** the picture of 80 to 90 ms in the first second stayed. Not named.
- The last set shows no gain in the pinch (25 32 27 to 30 23 28) or the settling (3 3 7 to 5 4 11). All of this is on r8/sweep-e.

### What a picture of a drag costs the page, 26 December

Base fbddb036, Chromium at phone size, page 5 times slower, quiet Mac, not an iPhone. Sixteen drags at the street, begun 2.5 s after the pinch, three runs: 16.7 ms a picture, the pace of the screen, none over 33 ms without the profiler. A drag 0.3 s after the pinch has 18.0 to 18.2 ms on average, with 13 to 20 of 94 pictures over 20 ms.

The page is busy for 13.9, 13.2 and 13.6 ms a picture, with the profiler on:

| Part | ms | Who has it |
| --- | ---: | --- |
| Drawing the city, Three and our layer | 5.5 | Kept draws: r8/retained |
| People | 1.5 | r8/people-index |
| Cars and cyclists | 1.2 | Cars: r8/retained |
| Browser | 1.2 | |
| Where the vehicles are | 1.0 | Nobody |

No function has more than 0.41 ms of its own.

**Dropped: matrices of things that stand still** (r8/standing, 9b860fa6). Three works out 483 a picture, 470 of them for things that never moved in the drag (one run), most of them small moored boats and Christmas bulbs that are hidden in June. All matrices of the main pass take 0.48 ms together, so locking the still ones cannot bring the 0.5 ms that were asked for. Built and tested, not measured, not merged.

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
| **The ground under vehicles asked for again in every picture.** Four looks for each driving car, 25 for each train, and four for each parked car whenever the camera had gone 60 m | `lane-heights.js`, `car-fleet.js`, `parked-cars.js`, `domain/rail-profile.js` | Looks a picture at phone size, counted by the browser: 383 to 108 at rest, 1,122 to 205 dragging, 168 to 45 going down to the street. Time slowed 4 times, on a busy machine, so only roughly: 0.19 to 0.39 ms before and 0.10 to 0.16 after at rest, 0.45 to 0.53 and 0.22 to 0.40 dragging | Repaired, fd05546b. A lane is asked once every 2 m, until more of the city arrives. 767 cars compared: 99 % within 1.2 cm, at most 9. Nearer than 140 m a car asks as before. What is left are mostly labels of vehicles, 58 to 99 looks |
| **The first crowd of a street in one call**: ways and people of all tiles, outlines of houses, seats, commuters | `simulation/foot-traffic.js`, `domain/footprints.js`, `street-company.js`, `domain/work-slice.js` | Zoom to the street, phone size, processor slowed 5 times. Before, two runs: 77 and 79 ms in `sampleCrowd`, 81 and 88 with drawing | Mostly repaired, d1e5a7c8 to 631c6da2. Nobody is shown before the pieces on the ways are known. The first repair left the street empty for 1.5 to 2.1 s; in the run that was looked at all tiles were there, so none of it was waiting for tiles. Now people are prepared from 864 m on and come some 160 a picture, the nearest tile first. Five runs on a quiet Mac: the first after 0 to 144 ms, nine tenths after 159 to 262 ms. Dearest picture of the whole way down 10.4 to 13.6 ms in `sampleCrowd`, 13.6 to 19.1 with drawing. **The aim of 8 ms is missed** in 5 to 11 of some 675 pictures (17 to 22 with drawing). No single thing is left in them: 500 to 680 people walk, 3 to 6 ms, and new tiles come on top. The outlines are sorted on the page |
| **Which of two things one sees through lies on top depended on which had loaded first.** Three orders them by number, then by the distance of their origins, then by age, and most origins here are the same. Sixteen kinds had the number 0, among them shade under trees, vehicles, cars and people, snow banks, wires, balconies, gulls, glass of stops, entries, halls and metro, lamp halos and christmas bulbs. Seen in pictures: shadows of the trains over the glass roof of the station, about 0.4 % of the pixels, and a snow bank painted over the halo of a lamp. Counted in the page at night: lamp halos with the shadows of people, and with a layer at the market | `domain/draw-order.js`, new | Every picture | Repaired, e744355e and 8b024106: one table, a number for each. `tests/draw-order.test.js` reads all sources and fails for a new one without its own |
| Cars near a street lamp at night half transparent, with a trail | `streets.js`, `island-church.js` | The halo of a lamp is a square of up to 104 pixels that added to alpha too, and alpha says what stands still (`temporal.js`). Whatever drove within the square counted as still | Repaired, 2c8588b7: halos leave alpha alone. Seen in stopped pictures of two places. On main before |
| Shells of vehicles to 302 m, whatever the pixels | `domain/fleet-detail.js`, `fleetTier` | Each picture | Tried and taken back, 1c4b1724. With 126 m on a phone (six pixels a metre) 14,000 of 392,000 and 15,000 of 444,000 triangles fewer at 353x628, nothing in two other views, no time that could be proven. The tram changed its look: pale roof with equipment near, yellow roof with six panels far. Worth another try once the far tram has the right roof |
| Buffers for street furniture sized for the busiest place | `street-kit.js:35` | Always. 3.2 MB on the card and again in memory, 0.07 to 0.45 MB used on a phone (yards not counted) | Open. Needs a count with yards |
| Room for 1,024 vehicles in every batch | `fleet-instances.js:7` | Always. 64 to 100 KB a batch, 292 vehicles in the whole city | Open. Counted |
| 380 to 720 people steered from 250 m up, 134 to 264 at 87 m for 1 to 7 in view | `street-crowd.js`, `street-population.js` | Each picture, 0.05 to 0.5 ms together | Open. Waste, but small. Counted |
| **People out of view worked out in every picture** | `simulation/foot-traffic.js`, `mayCoast`; `simulation/walk-cycle.js`, `coast` | Phone size, processor slowed five times, flight down to the street with new tiles, five runs in the queue each: `sampleCrowd` 3.1 to 3.5 ms in the median, 10.4 to 13.6 in the dearest picture, 5 to 11 of about 675 over 8 ms | f90daa5f: every eighth picture out of view, every fourth beyond 150 m, the rest walk straight on. 2.4 to 2.5 in the median, 8.8 to 12.5 in the dearest, 1 to 4 of about 715 over 8 ms. **The aim of 4 ms in the dearest picture is not reached**: what is left there is sorting the outlines of a new tile (2 to 7 ms) and making its people (2 to 5) |
| **Far people coloured with the whole program**, cloth, faces, own shade and up to 14 comparisons in the sun map, most of it off behind a branch | `crowd-paint.js`, `crowd.js` | People drawn alone in a recorded main pass, M4 Pro, quiet queue, best of 10 rounds, crowd before the station. Batch of the far ones by day 0.092 ms at 353x628, 0.119 at 1802x1140 | 6c6f275d: beyond 55 m a program of their own, with one comparison. 0.051 and 0.072. The whole pass 0.511 to 0.493 and 1.284 to 1.275, at night 0.342 to 0.335. The program of its own does it: with only the single comparison the whole pass stayed the same. Whoever is nearer costs what they did. Not measured on an iPhone |
| **The trees of a new tile sorted by the page, and its people made in steps that were sometimes too long** | `domain/footprints.js`, `trunks.js`, `tile.worker.js`, `simulation/foot-traffic.js` | Flight down to the street, phone size, processor slowed five times, six runs each by turns in the queue, medians: 6 of about 630 pictures with `sampleCrowd` over 8 ms, the dearest 11.3 ms, the first people after 252 ms | 0f185ea1, trees sorted in the worker: 3.5 pictures over 8 ms, the dearest 10.9, the first people after 122 ms. ad67d60b, lanes sorted in the worker and the market cut up: the longest step in Node 0.22 to 0.06 ms, but in the browser nothing more to see (3.5 pictures, 10.2 ms, 97 ms, ranges overlap). **Left:** 3 to 5 ms in the first question about a tile, probably the street furniture, which is unpacked and sorted there |
| Parked cars written to the card again although they stand still | `parked-cars.js`, `draw`; `car-fleet.js`, `park` | Each picture, all of `draw` 0.03 to 0.13 ms at rest with the processor slowed 4 times. About 100 cars at rest, under 500 with the pan, some 200 bytes each (read) | Left. It could only be saved while the camera stands still, and needs batches of their own |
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

## Houses of the survey and pieces that come late

| What | Where | Costs | Sure |
| --- | --- | --- | --- |
| Floors of surveyed houses, which lie on the ground and look down | `survey-floors.js`, from `tile.worker.js` | 65,291 of 481,127 triangles in the 39 sheets, and 62,531 of 366,841 corners after sharing | Repaired. Counted in Node. 171 ms of a worker for all sheets, on a busy Mac |
| Trees later than 6 s and surveyed houses later than 15 s were left out for good | `early-tile.js`, `municipal.worker.js`, `tree-register.js`, `infrastructure/tile-scheduler.js` | Blocks without their houses on a slow network | Repaired on r8/late-pieces, seen in the browser with a slow server. The block is built a second time, and what that costs a phone is not measured |

- **Floors, the pictures.** 423aa12b against 133e9e66, by day, 2880 x 1800, all surveyed sheets there on both sides: 0.007 % of the pixels clearly differ from 1,800 m and 0.003 % from 260 m. The largest spot is a group of people at a stop. The time of the card was not measured.
- **The order counts.** `dropFloors` runs before `shareCorners`, which keeps the order of the triangles.
- **A trap for pictures.** Two pictures of the same place differed by 6.6 % because blocks stood without their surveyed houses on a busy machine. Count the sheets in both before comparing.
- **Sorting walls by the way they face, not built.** At best 8 % fewer triangles from above, more near the ground, and twice the ranges to draw. That was sorting within the ranges of 96 indices; a second index for afar is another matter.
- **City lines and cars with fewer triangles, withdrawn.** a52a7122 does both.
- **The nine sheets with `uv,position,normal` are the ground**, one grid of 76 x 76 cells for each block. Found by reading the code and from the attributes, not in the running page. Counted in Node: joining cells of 16 m that lie in one plane leaves at least 8,940 of 11,552 triangles a block in the nine blocks around the station, so at most 23 % fewer, before the seams between large and small cells are closed. With 10 cm of error it is 28 %, and then the ground could come through the streets that lie on it. Not built. That most of its 0.34 ms is pixels and not corners is a guess: the ground is drawn after walls and roofs, so alone it also paints what they hide.
- **A block that is replaced late has no street strips for 0.1 s.** b0fd823b with a slow server, eye near the ground at the cathedral, phone size, Chrome for Testing on the Mac, one run: surveyed houses at 61.37 s, strips again at 61.47 s. `stripsSent` in `world.js` starts empty and only `detail()` sets it, which does not run in every picture. Repaired in c77638b2 as proposed. With surveyed sheets 25 s late, at the cathedral: three blocks replaced, no picture without strips, one run.
- **The whole picture is black for 1.6 to 2 s when a phone first gives up its effects** (quality below `phoneFloor`, drawn 353 x 628), also in 854c2b01. Seen on boarding, where the quality falls. `renderCity` then changes to the last pass `resolve`, but `draw.link` in `optics.js` prepares only `compose`. Tried on a copy: prepare `resolve` as well and keep the effects until it is there. Black in 3 of 3 runs before, in none of 3 after. Open, belongs to the passes (webgpu).
- **Landmarks waited for the surveyed houses of their block.** Repaired in c77638b2: in the same run the model of the cathedral stood at 28.8 s, the first surveyed sheets at 59.6 s. Market hall, palace and city hall still wait, their models only dress a surveyed house.
- **Landmarks wait for the surveyed houses of their block.** In the same run the cathedral stood as its light copy for a minute, because `landmarks.js` asks for models only with the first sheet. Open. Not tried: a block with houses that is replaced for its late trees.
- **Faces that no eye above sees** are in the bake of `r8/gpu-passes` (22428bca, `bake-from-above.js`), courtyards included. Checked in Node on three tiles, from seven directions between its own: at 6 to 16 degrees at most 7 holes of two by two pixels in all pictures of an angle, at 20 degrees 15, at 45 degrees 157, at 75 degrees 877 of 9.3 million pixels of houses. The bake looks from 20, 35 and 60 degrees, so a steeper one is missing.

## Area C: tiles and everything a tile brings

Bytes are what lay on the card, every buffer counted, in Chromium at 402 x 714 and density 3 by day. Not an iPhone. "Above" is the opening view after 45 s, "street" 12 s after zooming down to the pavement.

| State | Above | Street |
| --- | --- | --- |
| Before the sweep | 109.7 MB | 122.2 MB |
| Waterfront split (5663a9e9) | 103.2 | 114.1 |
| Landmarks and strips (c0f1fc94, e28f74e2) | 70.9 | 103.5 |
| With r8/christmas 055ff3ae, whose walls share corners, and strips from 650 m (31c8acce) | **57.2** | **93.4** |
| ae9a186f: with everything of r8/christmas to 923d172d, not only area C | **47.5** | **87.4** |

| What | Where | Costs | State |
| --- | --- | --- | --- |
| **Landmarks went to the card whole** although above 420 m only the light copies are drawn | `monuments.js`, `monument-parts.js` | 19.4 MB for all models, 4.2 of them light copies (counted in Node) | Repaired, c0f1fc94. The full form is built when the eye is within 504 m, or will be in 2.5 s at its present pace, and goes 15 s after it is beyond 546 m (first 700 and 1,000 m, which held 11 MB on the station square that nobody saw). After a jump the light copy shows until the worker is done |
| **Landmarks modelled in the browser** on every visit, the same for everybody | `monuments.js`, `tools/bake-monuments.js`, `presentation/landmark-files.js` | First visit at phone size, 9 Mbit, page 5 times slower, workers not, two visits each: all light copies stood 3.6 and 3.5 s after the title lifted, now 1.3 and 1.3. | Repaired on r8/landmarks. Shipped ready made: 711 KB of light copies in six files, 1.54 MB of full forms in 18, each fetched when the eye is within 700 m. Before, the worker's code was 76 KB. The full forms do not come much sooner on such a line |
| **Street strips on the card from the start**, though they show from 520 m only | `world.js`, `detail`; `presentation/street-surface.js` | 9.2 MB of corners and 1.8 of index | Repaired, e28f74e2 and 31c8acce: sent from 650 m, one tile in a picture. The city lines have corners of their own, 1 MB |
| **Bollards and ladders shared meshes with walls that show from far** | `shore-batch.js` | 17.3 MB of the waterfront on the card, 10.5 after | Repaired, 5663a9e9 |
| **Edges of roofs tried against every other edge** | `roof-frames.js`, `nearEdges` | 1,057 ms of a worker for the 39 sheets of the centre, 124 after. All roofs 3,281 to 2,315 (Node, one run, busy machine) | Repaired, ee3156a2, same output for 567,232 cells |
| **Walls and roofs of surveyed houses worked out on every visit**, the same for everybody | `municipal.worker.js`, `wall-frames.js`, `roof-frames.js` | 1.9 s of the workers for 22 tiles without the photographs (Node) | Stays: all of it baked is 12.3 MB more to download, on top of about 10 |
| **Insides of vehicles loaded from above**, where none is drawn | `presentation/navigation-warmup.js` sent for them at rest, on phones too | Tram and bus 4.1 MB on the card, with the train probably 8. Read from the attributes in the count | Repaired: a phone sends for them within 220 m, below 130 m or when a vehicle is picked. Counted: none on the card from above, still there beside vehicles in the street. Boarding then waited 2.1 s on the map (tram; bus 1.5, train 1.4; processor four times slower, 10 Mbit), so the one inside of the offer comes after a second of rest: one picture again. The metro waited 5 s before all this, now 0.4 s. It does not wait for `requestIdleCallback`, which Safari may not have |
| **Joined copies of attributes beside the originals** | `gpu/vertices.js`, `join` | 3.2 MB above, 7.4 street, 2.1 of them one coach with more than eight buffers | Open. The originals may not go: a shadow pass that comes later reads them. Better one interleaved buffer from the start |
| **Positions of the waterfront in full precision** | `harbor-meshes.js` | 12 of 21 bytes a corner, 4.2 MB above | Open. Sixteen bits over a mesh of 3 km are steps of 5 cm, too coarse where parts lie on each other |
| **Normals of the halls as three floats** | `station-meshes.js`, mesh with `surfaceId` | 1.9 MB, a third as bytes | Open, read from the count |
| **Photographs of the survey fetched and decoded only to choose paint** | `municipal.worker.js` | 39 pictures, 1,928 KB for the centre. Looking up the colours was 1.7 of 3.7 s of the work on walls and roofs (Node, one profile) | Repaired: a release sends the colours, 484 KB. Against the code of 854c2b01 all walls are the same on the 39 sheets, roofs and fittings to 6 in 100 million. About 3.2 to 1.9 s in Node, measured with the first form. That form had a byte for each part of a colour (153 KB) and turned a copper roof beside the station grey |
| **Night picture fetched by day** for every bundled tile | `tile.worker.js:294` | 24.8 KB a tile on average, 59 files | Open |
| **Banks of snow made and sent again whole** every 21 m on a phone | `snow-banks.js:117` | About 0.5 MB each time, with a walk through the whole scene. Snow only | Open |
| **One changed label makes the small copies of all 64 layers again** | `stops.js:234` | Not counted | Open, only read |
| **Lawn mask read back twice**, heights of patches and lamps looked up on the page | `tile.worker.js`, `terrain-blocks.js`, `vegetation.js` | Not counted | Open, only read |

### What a phone holds as textures, one by one

Counted at each `createTexture` with the place that made it, and whether a draw of a turning picture bound it. Chromium, 402 x 714 at density 3, effects on, by night, before the changes of this chapter. Not an iPhone.

| What | Above, MB (pieces) | Street, MB (pieces) | In the street, in the picture |
| --- | --- | --- | --- |
| Painted ground of a tile, 768 with small copies, `world.js` `groundMesh` | 21.0 (7) | 30.0 (10) | 3 of 10 |
| Region beyond the city, 1024 and 512, `regional-backdrop.js` | 21.3 (4) | 24.0 (6) | 2 of 6 |
| Ground by lamp light, 1536, `night-ground.js` | 24.0 (2) | 24.0 (2) | 2 of 2 |
| Targets of the picture | 20.5 | 20.6 | all |
| Walls: tables and signs, `municipal.js`, `shop-signs.js` | 15.5 (24) | 20.0 (39) | 12 of 39 |
| Light of the station hall, 22 layers, `great-hall.js` | 0 | 16.8 (1) | bound |
| Photographs, `street-photo.js` | 0 | 13.7 (4) | 3 of 4 |
| Classes of the ground, 768, `paving.js` | 6.8 (3) | 11.3 (5) | 2 of 5 |
| Night ground from afar, 384 | 6.6 (9) | 10.8 (14) | 3 of 14 |
| Clouds, two sheets | 7.3 | 7.3 | 1 of 2 at a time |
| Light by the houses, 608, `horizonMap` | 4.9 (7) | 7.1 (10) | 4 of 10 |
| Everything else | 27 | 50 | |
| **All textures** | **155** | **235** | 153 |
| Buffers beside them | 49 | 89 | |

**The pictures of 768 x 768** are two families: the painted ground of each tile (3.0 MB with its small copies) and the classes of its ground (2.3 MB). **The six of 1024 x 1024** are three to four sheets of the region (5.3 MB each), the leaves (`vegetation.js`) and the sheet of the street signs (`boards.js`).

| What can go | Gain in the street | State |
| --- | --- | --- |
| Classes of the ground where a pixel is too large to show them, seen at the slant of a street (`domain/ground-pixel.js`) | 11.3 to 4.5 MB, counted. Above nothing: there all are used | Repaired, bd14599a |
| Region at half size where a pixel covers more ground than a point of it | 4 MB counted at 385 x 685: one sheet from 5.3 to 1.3. Nothing at 495 x 879. A second sheet is near the limit at 353 x 628 (worked out, not counted) | Repaired, bd14599a and 8ce78a5f |
| Hall light: two to six of 22 layers at a time | up to 12 MB, 17 where the hall is only seen from the street | Open, see area A |
| Painted ground of far tiles at 384, by day | about 16 MB for seven tiles | Open: the worker paints it and the page keeps no copy, so coming nearer means painting again |
| Photograph of the grill kiosk, 1200 x 900, loaded within 390 m, where it is 8 pixels wide | 5.5 MB, or 4.1 at half size | Open: at half size it is softer from close by |
| Colours and depth with four samples, 13 MB, never read back | 13 MB where the browser knows `TRANSIENT_ATTACHMENT` | Open, `gpu/`. Not tried |

At 385 x 685 the street went from 219.0 to 204.3 MB of textures. About 11 of that are the two repairs, 3 are a tile that one run held and the other did not. The picture is the same: four views at 390 x 560 as a phone by a low sun, at most 0.02 % of the pixels differ at all, by up to 15 of 255 (`tools/compare.js`). Not compared at night.

**Pictures in blocks, made on the card** (`gpu/blocks.js`, `presentation/smaller-pictures.js`, 9b413574). The night picture of the ground and the sheets of the region are sent as before, get their smaller levels, and are then turned into ASTC 4 x 4 (BC1 where a card has no ASTC), 24 rows of blocks in each picture of the screen and never while a hand or a flight moves the map. A quarter of the bytes, an eighth with BC1. Phone, 385 x 685:

| | Textures before | After | Buffers |
| --- | --- | --- | --- |
| Night, above | 139.0 MB | 107.9 MB | 46 |
| Night, street | 198.0 MB | 170.8 MB | 81 |
| Day, above | 136.5 MB | 120.5 MB | 46 |
| Day, street | 191.8 MB | 173.6 MB | 89, then 95 |

One run each. By day the run after was on 80f79215, which has other work merged and held other tiles: the pictures in blocks explain about 16 MB of the 16 above, but only about 10 of the 18 in the street.

Old beside new as on a phone, 390 x 844 at density 3, share of the pixels that clearly differ: night 0.02 to 0.22 %, snow at night 0.01 to 0.22 %, a low sun by day 0.01 to 0.02 %. **The sea at night differs more: open coast 0.00 %, harbour 2.37 %, 900 m above the shore 2.72 %, by up to 173 of 255.** Its gold has the same pattern, but is 4 to 8 % darker in the worst field and ends a little nearer to the shore: `sea-shader.js` compares the smallest levels with narrow thresholds. The 0.22 is a pool beside the station from above: its gold patch, which `sea-shader.js` means to leave out of pools, is nearly gone, because the colour there lies on the threshold. A step takes 0.2 to 1 ms on an M4 Pro, waiting included; **not measured on a phone**, nor on a slowed processor. BC1 was only checked by its error, never looked at in the city.

What failed: ETC2, an eighth. Half a block has one hue, and from above lit streets got teeth where orange meets blue (7 % of the pixels), though the mean error was only 2 to 9 of 255. **The mean error hides this, look at the city.** The day picture as ASTC: its alpha holds the shadows of the houses, colour and shadow then share one line of steps, and kerbs frayed by a low sun. It stays rgba8, 27 MB in the street, and could go if colour and shadow were two textures. The class map (`paving.js`) cannot become one channel: its three are blended, and between class 1 and 3 the card would read 2.

Still rgba8 and opaque, so next in line: photographs (`street-photo.js`, about 14 MB in the street), leaves, signs.

**150 MB is out of reach with this alone.** All rows together are about 60 MB of 324 in the street. The largest rest is geometry.

### What is not there the first time

`node tools/first-turns-check.js` goes through 35 turns in one visit at the size of a phone, the processor slowed four times, watches what the browser shows, and fails on a black picture, on one that flashes up between two others, and when the last pass was left out. It pretends not to be automated: for an automated browser the page does not hold back light and snow (`holdVariants` in main.js), and then snow takes the houses for up to 2.4 s and the street for 4.5. **No visitor sees that**, but whoever tests with Playwright does.

| Turn | Shown | State |
| --- | --- | --- |
| Quality down, without effects, and back | Whole. Was 1.6 to 2 s of black | Repaired before, 4ff04133 |
| Dusk, night, day, rain, fog, snow, clear | Whole: old light stays until the new one is built. Rain on the ground 0.3 s later than the rain | |
| Flat view, region, home, fly, film | Whole | |
| Walk, station hall, way to the metro | Whole. One landmark up to 0.5 s late | |
| **Ride a tram, bus, ferry; from one metro to another** | The seat without its cabin, on the bare road: 67, 100, 283 and 50 ms (processor slowed four times) | Repaired, 6d95dda5 and c849a037: none in ten turns with rides. Between two rides the old picture stays for one picture more, a ferry is boarded once its near body can be drawn, at the latest after 5 s as before |
| Trams, buses and trains coming near | Their near body missing, 0.6 to 1 s after a tap on a ride | Repaired, 6d95dda5: the light body for afar stands in. 2 ms or less in the same turns. On the way down to the street something with the same attributes is still left out for 0.7 to 1.5 s: open, not looked into |
| **Ride a metro that is under ground, from the street** | The eye flew through the rock: 0.8 s of pictures that are 70 to 97 % black, the tunnel as a tube in it, then the open roof of the train | Changed, be50abb6: the eye arrives close to the seat. Seen on 27004e61 by day and at night, one run each: at most 14 % dark points. By day the first 83 ms in the car are too dark, open |
| Tunnel walls on a ride that starts in the rock | 37 ms late, black behind the windows | Open, hardly to be seen |

**The black on boarding a metro** was one picture too: `camera-blend.js` lets the old camera go on for one picture, to learn the speed of the new one, while the new train is already the seat. By day from the map it was black, from another metro the bare shell. The black itself was seen in one run and not again. Its cause may as well have been the way through the rock, see the table: not proved for either.

**The class of faults:** `compileAsync` only says that a shader is there. The pipeline is asked for by the first draw, and that draw is left out. Whoever waits for "linked" and then shows something has a gap. `presentation/link-whole.js` links and draws three corners on a stamp until nothing is left out. Tiles go another way: the blocks they replace stay until all their houses are known.

**Joining the originals away** was the first plan for the joined copies. It fails where a second program with fewer attributes comes later.

**Files read from top to bottom**: world.js, tile.worker.js, infrastructure/tile-scheduler.js, infrastructure/tile-residency.js, domain/street-coverage.js, municipal.js, municipal.worker.js, survey-view.js, survey-codec.js, survey-landmarks.js, survey-index.js, survey-feet.js, survey-sheet.js, survey-openings.js, survey-envelope.js, survey-bounds.js, survey-normals.js, aerial-cache.js, aerial-atlas.js, vegetation.js, crowns-afar.js, crown-shade.js, grove-view.js, branch-view.js, branchwork.js, root-shade.js, reflected-bank.js, turf.js, meadow.js, street-kit.js, street-kit.worker.js, streets.js, street-raster.js, street-photo.js, street-irradiance.js, street-lines.js, road-strips.js, ground-cover.js, paving.js, roofs.js, roof-kit.js, roof-frames.js, roof-kinds.js, roof-tones.js, roof-profile.js, roof-engine.js, pitched-roof.js, buildings.js, building-mesh.js, building-kind.js, building-footprints.js, building-survey.js, building-style.js, building-uses.js, wall-record.js, wall-frames.js, wall-layout.js, wall-props.js, wall-dress.js, wall-height.js, wall-style.js, wall-twins.js, wall-kinds.js, wall-clock.js, harbor.js, harbor.worker.js, harbor-meshes.js, shore-batch.js, moorings.js, jetty.js, islands.js, island-walls.js, masts.js, deck-meshes.js, floor-grid.js, domain/squares.js, snow-banks.js, landmarks.js, monuments.js, domain/monuments.js, monument-draw.js, monument-meshes.js, monument.worker.js, monument-outlines.js, monument-parts.js, monument-kit.js, monument-material.js, stops.js, stop-grid.js, stop-label.js, stop-label.worker.js, stop-led.js, stop-register.js, stop-search.js, stop-source.js, signals.js, terrain.js, terrain-grid.js, terrain-blocks.js, terrain-mesh.js, terrain-profile.js, terrain.worker.js, lane-levels.js, tile-package.js, tile-layers.js, tile-props.js, early-tile.js, opening-stream.js, skyline-lod.js, tree-register.js, footways.js, tram.js, shoal.js, garden.js, catenary.js, parked-cars.js, shop-places.js, street-notices.js, yard-crowns.js, survey-ride-lab.js, history/time-machine.mjs, time-machine-core.mjs, viewpoints.mjs, lost-time.mjs; in presentation/: tile-binding.js, stage-draw.js, tile-bounds.js, uploads.js, street-kit-models.js, night-ground.js, regional-backdrop.js, stop-card.js, stop-furniture.js, stop-guide.js, stop-label-cache.js, stop-pin.js, stop-surfaces.js, stop-watch.js.

**Read only in part:** presentation/street-surface.js (its shader), building-register.js (without the first part), facade-engine.js (without the last 2 KB), shore-meshes.js (without the crane), catenary.worker.js (first 100 lines), balconies.js (the start). **Not read:** history/check.mjs, the styles, the data files and the models of the single landmarks.

## What failed

**The first crowd in slices, first try.** The rehearsal that finds the pieces before anybody is shown also started everybody's clock. When they appeared they stood up to 31 cm behind their way for a while, some too near to the stalls of Kauppatori. `tests/market.test.js` caught it, only the whole suite runs that. People now begin when they are shown (13b128ca).

**Less for the crowd's dearest pictures**, ae6862d2: 1.5 instead of 3 ms for what is new once everybody walks, and a tile whose pieces changed is not sorted at once for one person. Five quiet runs before, 6 to 12 pictures over 8 ms and 10.8 to 13.9 at most, five after, 5 to 11 and 10.4 to 13.6. No gain that could be proven. Kept, for it is the right order of things. One run with 41 such pictures did not come again in ten quiet ones, and two on a Mac with a load of 22 to 26 had 40 and 48, so it was the machine.

**Less page time while the map is dragged, by changing Three and the car step.** Phone size, processor slowed four times, pointer really dragging, 12 s a run, before and after by turns on a quiet Mac, not an iPhone:

| | Before, four runs | After, four runs |
| --- | --- | --- |
| Page time a picture | 9.71, 9.27, 8.13, 9.53 ms | 7.58, 10.65, 9.25, 10.08 ms |
| Asking for attributes, mean | 0.66 | 0.66 |
| Car step, mean | 0.98 | 0.95 |

- *A field on the attribute, material and picture instead of three WeakMaps in Three*, put in by the build: no gain. What costs is reading some 360 objects that lie apart in memory, not the table.
- *Skipping whole shapes whose arrays were let go*: not built. 56 of 107 shapes in sight, 192 of 363 attributes, so at best half of the 0.66 ms. A shape that changes after all would then stay old on the card.
- *Far cars take several steps at once*: 692 instead of 1,742 cars looked at a picture, and still no gain in the page.
- One run on a loaded Mac had shown the opposite each time (car step 2.9 to 0.5 ms, attributes 0.3 to 3.6 ms). Such profiles say nothing here about single functions.
- All of Three's own code is about 3.2 of the 9.2 ms. To save a third of the page time, all of it would have to go. Fewer draws is what is left: 128 a picture, about 60 % of the page time with everything around them.
- On a phone the worker for the cars is only fetched once the map has rested. Whoever drags from the start has the whole car step on the page (`period` in `application/street-traffic.js`). Not changed.

- **Rows of kerbs sent from the worker as plain numbers.** 0.95 MB for the largest tile. They are packed to 10 bytes a row now, and only made when snow is near.
- **Less in the workers.** A tile worker has 9 to 10 MB of objects, mostly its own code, and under 1 MB of arrays. Nothing cheap there.
- **Smaller cells for floors** (`floor-grid.js`). 4 m instead of 8 m cells answer in 262 instead of 372 ns, but take twice the memory. Sorting by height brought nothing.
- **Looking up a car's sideways lean only every 3 m** from 140 m on. One look takes 0.15 µs, so it brings less than 0.1 ms. In one of a hundred places the lean would have been off by 1.75 degrees or more, up to 10.
- `getImageData` in `ground-cover.js` looks expensive (0.7 s in a drag), but its canvas already draws on the processor. The time is the drawing itself.
- **Faster loops for the ground cover.** Same bytes on all 56 tiles, but 143 instead of 147 ms a tile. A third of it is the drawing on the canvas.
- **Faster rays for the light of the monuments** (`monument-kit.js`, `bake`), 1.7 s of one worker in the first 30 s. With the bounds checks gone the result was the same byte for byte, and no faster: 630,945 corners take 2.3 to 2.6 s in Node either way. It is spread over rays (1.3 s), voxels (0.35 s) and the modelling. Shipping the light instead would mean three bytes a corner. That was the wrong sum: the light copies as a whole, light included, are 711 KB, and the work is gone. See area C, "Landmarks modelled in the browser".

## What houses hide, known too late, 26 December

Branch r8/late-houses.

A worker finds out what houses hide from the eye (`presentation/behind-houses.js`). Until it answers, everything is drawn, about 90,000 triangles more in the street.

- **How often it is late**, share of all pictures of a scene with its pauses, street by day at phone size, built page, Chrome for Testing, real clock, machine shared with others:

  | Scene | Unslowed, old | Page and worker 5 times slower, old, two runs | The same, new, one run |
  | --- | --- | --- | --- |
  | Drag, eight times | 6 % | 40, 40 % | 15 % |
  | Turn with two fingers | 0 % | 38, 34 % | 22 % |
  | Pinch | 0 % | 16, 18 % | 2 % |
  | Arrow key held for 3 s | 0 % | 62, 61 % | 40 % |
  | Walk, stuck at a bus after 8 m | 0 % | 0 % | 0 % |

  The slowing exaggerates: it takes the whole way of an answer times five, though the slowed page is already in it. An answer came after 100 to 130 ms that way, unslowed after 10 to 12.
- **Done**: `?report` says how many pictures near the street came too early for the answer (`hidingPictures`). The forecast goes around the point that is looked at instead of straight on, and sixteen answers are kept instead of two. What moved since an answer is never hidden by it, `tests/hiding.test.js` fails without that rule. `tools/hidden-check.js --way drag` is new.
- **Nothing visible is missing**, day, Chrome for Testing, square pictures of 1000: drag 243 pictures, ride 300, flight 236 without a gap. Walk 241: no gap, at 12 eyes a rest of 1 to 24 values by at most 8 of 255. 50 standing eyes: at one of them 6 pixels on a lawn change by up to 29, seen in the picture, nothing is missing there. The standing eyes and the drag had such specks on r8/christmas 7708a0b6 as well.
- **The check had been broken since the move to WebGPU**: it read pixels in a way that WebGPU does not have. Repaired, it also said "gap" where there was none. Measured: a mesh drawn in other ranges gives other pixels even with everything in it, in the drag in 194 values at the median, while leaving out what is hidden changed 5. So it now compares with seven to sixty-seven pictures that contain everything in other ranges. An answer that is never renewed, put in on purpose, still gives gaps in 7 of 19 pictures, by up to 164. Why other ranges give other pixels is not known. It is not a tie of two surfaces at the same depth: moving the near plane by up to 0.8 % did not change those pixels.
- **Rest of the walk**: of five pieces that could be traced, four do not lie on the ray through the pixel at all. A treetop 3.5 km away may, 2 values by 2.
- Of the sixteen answers the one farthest from the eye goes first, no longer the one unused for longest: on the way back an answer 7 m away was gone while one 23 m away stayed. The test for it failed in 7 of 25 runs before and in none of 40 after.
- **Open**: two requests on their way at once. A model on the recorded paths says 26 to 6 % for the arrow key, but 11 to 19 % for two fingers when an answer takes 120 ms.
- **Failed**: one wider answer for the time until the exact one is there. For 4.9 m around instead of 2 it hides 8 to 48 % of random boxes instead of 57 to 92 %, for 7.8 m 2 to 31 %.
- **Failed**: the guess that answers are thrown away when tiles go. That happened in none of the scenes.

The street had not grown by 43,000 triangles between e89bf68e and 04651727, as first said: the check counted late answers. Repaired in r8/steady-count (0adebab4, handed in). With that check 209,677 and 211,412 by day, means of three visits. One visit in a few still draws up to 8 % more, probably a tile more that stands, not proven.

## Two branches that wait, 26 December

Neither is in a release. Both need a merge of the newest state first.

### Ranges that hold: r8/held-ranges

It only serves kept draws in a drag (r8/retained), which are not built. Alone it brings nothing and draws more triangles.

- **Why**: a list of kept draws is lost when the ranges of a mesh change. Street by day at phone size, about 50 meshes with ranges, 900 pictures a way, counted on a01936bf:

  | | Meshes changed a picture | Share of pictures with a change |
  | --- | ---: | ---: |
  | At rest | 0.02 | 0.2 % |
  | Pan, cut by view and by what houses hide | 1.4 | 56 % |
  | Turn, the same | 13 | 96 % |
  | Pan, cut only by what houses hide | 1.8 | 14 % |
  | Turn, the same | 3.8 | 23 % |

- **The cut by the view cannot go**: 111,000 triangles in a pan with both cuts, 245,000 without the view.
- **Worked out, not drawn**: ranges cut for a wider view that stay until something is missing in them. First number: times as wide and high.

  | Wider by | Pan: meshes changed, triangles | Turn | Both |
  | --- | --- | --- | --- |
  | 1.15 and 4 m | 0.12, 183,000 | 3.1, 160,000 | 3.4, 146,000 |
  | 1.3 and 8 m | 0.12, 201,000 | 2.7, 179,000 | 3.0, 157,000 |
  | 1.6 and 12 m | 0.12, 224,000 | 2.6, 220,000 | 3.1, 180,000 |

- **Built**: `holding` in `survey-view.js`, at 1.05 and 1 m, which is a guess. `mesh.clusters.held` goes up when the ranges change. `tests/held-ranges.test.js` draws 600 random pictures with changing answers, everything needed is always there, and it fails with a mistake put in on purpose. Not looked at in a browser.
- **Plan**: `stillHeld(mesh, camera)` for r8/retained, without side effects and callable before the draw. Smaller margins (1 to 1.08, 0 to 2 m), and tight ranges for the finest forms near the eye with wide ones only for the cheap far ones. Then the card in quiet, tight against wide, and `tools/hidden-check.js`. It goes if the card pays more than 0.1 ms at phone size on the Mac, or if the kept list saves less than that is worth.

### Trees in 16 bytes: r8/tree-records

Its notes are in this file on the branch. Worked out from the code, a tree takes about 46 instead of 173 bytes on a phone and 24 instead of 124 on a computer. By day it differs from before only by rounding, and the time on the card is the same. 963d7cfd has r8/christmas 4e9ff410 merged in, 97 tests of the trees pass.

**Missing**: pictures by night, in low sun and in snow, the old version against itself, the megabytes counted in a page, the whole suite, `tools/hand-in.js`, and a new table of shaders, since five tree shaders and `sunCoarse` changed.

### Also open

- A dark window seen in the park by night, up to 15 pixels, cause unknown.
- Low sun was not filmed on the final commit of the trees and roofs cut to the view (e89bf68e).
- Counts above scatter by whole runs of `tools/phone-budget-check.js`: calls 176 to 181 by day, 177 to 184 by night, for the same commit up to 5 apart. Cause unknown, draws and triangles rise along.
