# Suburban plots that look like the real ones: a trial in Lauttasaari
status: review
priority: high
area: suburbs
branch: r8/photos

Between the houses of the suburbs the ground was read in cells of 5.4 m from photographs whose roads are masked. Driveways, courtyards and car parks behind the houses do not exist, no car stands on a plot, trees within 2 m of a road are missing, and every hedge is invented (`tasks/yards-at-night.md` in git, step 2). The owner allowed map files on 25 December 2026.

The trial is one tile, 9324-4743: of 31 outer tiles with houses it has the most car parks (330 points in the map), the most road (33 km), and the mask hides 34 % of its open land.

Done when: pictures before and after from the air and from the street, the bytes for a visitor before and after, and the time of a picture before and after are on the forum, and the lead has decided whether the other tiles follow.

Sources, fetched on 25 December 2026 by `plot-sources.js`, 64 MB for the tile, kept outside the repository:

| What | Publisher | Licence |
| --- | --- | --- |
| Orthophotos 2025, 5 cm, unmasked | City of Helsinki, City Survey Services | CC BY 4.0 |
| Land cover 2024, ten classes | HSY and the municipalities | CC BY 4.0 |
| Outlines of car parks, lines of hedges | OpenStreetMap contributors | ODbL 1.0 |

How it is made: `plot-sources.js` fetches, `read-plots.js` reads trees and hedges into `plots/<tile>.json`, `find-cars.js` proposes cars that somebody looks at before they go into the same file, `bake-plots.js` writes `public/plots/<tile>.bin` (ground and cars), `bake-yards.js` plants the trees and hedges. A new tile is added to `plotTiles` in `domain/plots.js`.

Notes:

- The land cover was worth as much as the photograph: it has sharp outlines in the shade and under crowns, where a photograph shows nothing. The photograph tells gravel from asphalt, single crowns in a closed canopy, and cars.
- Cars: of 364 finds that had not been judged before, 328 were cars in the right place (90 %). Wrong were boats on land, containers, roofs and shadows. Only the 571 that were looked at are used, and 505 of them stand clear of streets, lanes, bays and the walls of the map. 140 of those stood, with at least three of five points, on ground that is drawn as lawn or rock (55) or as pavement (85), although the photograph shows them there: the streets of the map are narrower than some real ones. They are left out, so 365 remain, none with a trunk in it. Cars in deep shade or under crowns are missed. How many is not measured.
- Only places are taken from the photograph. Which car stands there is illustrative.
- `find-cars.js` is the tidy form of the scripts that found these cars. Run once from start to end it proposed 557 places, 428 of them among the 571, so it finds a quarter fewer than the scripts did. Dropping weak candidates later (limit -6 instead of -2.5) was stopped twice, after 8 and 6 minutes of computing, without a result. `--sure` has been run on this tile since: 248 places, 225 of them among the 571. Of a sample of 50, 47 were cars in the right place, one was a shrub and two were cars at a wrong angle.
- Trees: 1,572 in the yards, instead of about 620 estimated ones. Thinning them out was tried on paper and dropped. Mapped woods are left to the layer of woods anyway, and the trees between the houses stand so far apart that even a strict rule (at most two larger ones within 8 m) would take away only 136 of the 1,745 trees of the yards.
- What a yard tree costs from above on a phone lies in how trees are drawn everywhere: crowns with 232 triangles reach 240 m, on phones too (`branchRange` in `vegetation.js`), and the card, the shade and the distant point of a tree are drawn as well. Not changed here, reported to those who work on it.
- The survey gives the middle of a crown, not the trunk. 173 trees with hard ground for 2 m all round looked wrong in a drive and are left out.
- `bake.js` was not run here, so the lamps at doors in `public/ground/9324-4743.webp` belong to the porches of an earlier bake.
- A first rule for conifers, dark and not green, took shaded broad trees for conifers. The older score decides now.

## What it costs

Bytes, packed: 17.0 KB for the tile when it is entered, 4.1 KB more in `yards.bin` for everybody who reaches the suburbs, nothing in the opening.

A phone (390 x 844 at 3), state 8501e0a7. Triangles are what the page asks for in one picture, in all passes. The middle column has only the repair of the trees, without the new tile:

| View | Before | Trees repaired | With the tile | MB on the card before | after |
| --- | --- | --- | --- | --- | --- |
| From above, 330 m | 166,812 | 116,077 | 119,649 (+3.1 % of the middle) | 140.8 | 141.0 |
| Street, beside a hedge and cars | 303,378 | 303,378 | 317,179 (+4.5 %) | 194.4 | 192.5 to 195.3 |

The first count from above showed 13,859 triangles more for the tile. Most of them were never seen: crowns with branches (232 triangles each) and the shade at their roots were drawn for the whole tile as soon as its box was within 240 m of the eye, while from 268 m up no tree was. It also kept trees outside the picture from being left out. `nearestCrown()` in `vegetation.js` asks for the nearest tree instead. Four views at phone size with and without it: at most 0.01 % of the pixels clearly differ. What is left are the cards of more trees, their shade in the light of the city, and 17 cars, most of 14 triangles each.

The time of the card is not settled. Measured on the older state 5f09d5e5 with 505 cars, on a loaded Mac: the same version gave 1.6 to 8.2 ms for a whole picture. In the main pass alone the median from above is 0.94 ms before and 0.93 after (five runs each). At the street it was higher in each of four pairs, by about 0.2 ms. This version always ran second. Nothing was measured on a phone.

## The rest of Lauttasaari, 26 December 2026

Four more tiles: 9324-4744, 9323-4743, 9323-4742, 9324-4742. Their cars come from `find-cars.js --sure`, trees and hedges as before. Of each tile up to 50 finds were looked at: 50 of 50, 47 of 50, 40 of 40 and 13 of 13 were cars. 201 of 306 finds are drawn, the others would stand on lawn, pavement or too near a street. The search finds fewer cars than an eye does, about two in five on the trial tile.

Bytes, packed: 8.5, 11.6, 5.6 and 2.5 KB with the tiles, 6.9 KB more in `yards.bin`.

Triangles of one picture on a phone (390 x 844 at 3), without and with the four tiles:

| View | Before | After |
| --- | --- | --- |
| 330 m over the south | 110,055 | 112,239 (+2.0 %) |
| 330 m over the west | 78,937 | 82,474 (+4.5 %) |
| 1,400 m over all of it | 158,998 | 162,483 (+2.2 %) |
| A yard that was empty, now with cars | 332,161 | 361,072 (+8.7 %) |

At most one draw and 2.3 MB on the card more. Weak: a car may stand with its nose on the lawn, since two of its five points may.

## Six tiles in the north, 26 December 2026

9327-4739, 9326-4739, 9328-4739, 9324-4739, 9325-4739 and 9324-4740. Of 50 finds looked at for each tile 50, 49, 48, 50, 50 and 47 were cars, 294 of 300. 1,035 of 1,517 finds are drawn. Packed the tiles take 13.4, 13.9, 16.8, 19.8, 14.9 and 11.1 KB, and `yards.bin` grew from 220.7 to 242.9 KB.

Triangles of one picture on a phone, before and after:

| View | Before | After |
| --- | --- | --- |
| 330 m over 9327-4739 | 47,036 | 48,005 (+2.1 %) |
| 330 m over 9326-4739 | 53,502 | 55,829 (+4.3 %) |
| 330 m over 9328-4739 | 57,445 | 57,880 (+0.8 %) |
| 1,400 m over the north | 127,183 | 128,781 (+1.3 %) |
| A yard, now with cars | 252,822 | 279,566 (+10.6 %) |

The yard in Lauttasaari that had 361,072 has 265,506 after the work of others. Trees are 46 % of it: 66,800 near ones with branches, about 42,900 as cards, 12,800 from afar. Cars are 20,800.

What went wrong:

- The first row and column of the land cover came out empty and became a green strip of 3 m along the west and north edge of all eleven tiles. Repaired in `plot-sources.js`. The photographs were deleted by then, so the first two rows and columns of the stored tiles were taken from the third. On 9326-4739 a new bake with the repair gives the same share of green there. A new bake may differ by a pixel along these edges.
- Long hedges were stored with one coarse direction and drifted into a wall. A row is at most 16 m now.

## Five tiles in the east, 26 December 2026

9330-4740, 9330-4742, 9329-4740, 9329-4741 and 9330-4741. Of the finds looked at 47 of 50, 49 of 50, 50 of 50, 41 of 41 and 9 of 9 were vehicles, 196 of 200, four of them campers. 219 of 332 finds are drawn, in 9330-4742 only 21 of 72. The reason first given here, streets drawn too narrow, was wrong: they are on the whole too wide (`tasks/street-widths.md`). Packed the tiles take 13.2, 7.2, 7.5, 7.9 and 9.4 KB, and `yards.bin` grew from 242.8 to 256.5 KB.

Triangles of one picture on a phone, before and after:

| View | Before | After |
| --- | --- | --- |
| 330 m over 9330-4740 | 25,691 | 26,274 (+2.3 %) |
| 330 m over 9330-4742 | 49,604 | 49,935 (+0.7 %) |
| 330 m over 9329-4740 | 73,047 | 73,141 (+0.1 %) |
| 1,400 m over the east | 68,664 | 70,718 (+3.0 %) |
| A yard, now with cars | 203,966 | 236,529 (+16.0 %) |

The built page under /hsl-3d/ was opened in the east, the north and Lauttasaari: no file missing, the cars stand there. Until aa54b020 the live site never found a yard, because `tree-register.js` asked for a bare path. The dev server does not show that, so the built page belongs to every hand-in.

## Three tiles in the west, 26 December 2026

9323-4739, 9323-4741 and 9323-4740. All 110 finds looked at (50 of 56, 37 of 37, 23 of 23) were cars, 87 of 116 finds are drawn. Packed the tiles take 11.8, 6.9 and 6.5 KB, and `yards.bin` grew from 256.5 to 261.8 KB.

Triangles of one picture on a phone, before and after:

| View | Before | After |
| --- | --- | --- |
| 330 m over 9323-4739 | 41,312 | 42,029 (+1.7 %) |
| 330 m over 9323-4741 | 26,879 | 28,325 (+5.4 %) |
| 330 m over 9323-4740 | 36,995 | 38,889 (+5.1 %) |
| 1,400 m over the west | 36,402 | 37,171 (+2.1 %) |
| Beside a car park at the shore | 225,306 | 257,325 (+14.2 %) |

The last one is above the aim of 250,000. The built page under /hsl-3d/ was opened in the west and the east, no file missing.

With this 19 tiles are done and the plan below is finished.

## The next tiles

What counts as success (from the coordinating session): the city stays as fast, about 18 KB for a tile and nothing in the opening, and nothing wrong in the picture: no car on a lawn, a roof or in the water, no tree in a street or a wall.

Order, by what people see. Numbers for each tile: doors of homes that the yards know, bus and tram stops, kilometres of tram, metro and light rail above ground, car parks in the map.

| Step | Tiles | Doors, stops, rail km, car parks |
| --- | --- | --- |
| 1. The rest of Lauttasaari | 9324-4744 | 998, 5, 0, 121 |
| | 9323-4743 | 677, 14, 0, 166 |
| | 9323-4742 | 317, 4, 0, 82 |
| | 9324-4742 | 97, 0, 0, 106 |
| 2. Along the trams in the north | 9325-4739 | 1409, 17, 8.1, 140 |
| | 9326-4739 | 1565, 25, 6.5, 133 |
| | 9327-4739 | 1168, 24, 7.5, 186 |
| | 9328-4739 | 1259, 29, 6.1, 150 |
| | 9324-4739 | 1609, 40, 2.7, 148 |
| | 9324-4740 | 622, 21, 1.8, 69 |
| 3. Along the metro and the light rail in the east | 9330-4740 | 792, 11, 3.0, 88 |
| | 9330-4742 | 694, 12, 4.5, 40 |
| | 9329-4740 | 274, 3, 2.6, 59 |
| | 9329-4741 | 332, 1, 2.4, 40 |
| | 9330-4741 | 452, 2, 0, 43 |
| 4. The west | 9323-4739, 9323-4741, 9323-4740 | 897, 25, 0.5, 127 together |

The other 12 outer tiles have fewer than 130 doors each, mostly islands and shore, and can stay as they are.

- **The next ten** are steps 1 and 2. Open land that the mask of the old photograph hides, in hectares: 9326-4739 54, 9328-4739 45, 9324-4739 41, 9327-4739 38, 9323-4743 33, 9325-4739 32, 9324-4740 24, 9324-4744 19, 9323-4742 17, 9324-4742 10 (the trial tile: 47). By that and by car parks the largest gains are 9327-4739, 9326-4739, 9328-4739, 9324-4739 and, in Lauttasaari, 9323-4743. 9324-4742 is 85 % water and gains least.
- **Size.** 64 MB a tile, measured on one. The next ten are about 0.65 GB, the 18 tiles above about 1.2 GB, all 31 about 2 GB. More than 1 GB is announced on the forum first. A district is fetched, read and deleted before the next, so never more than about 400 MB lie on the disk.
- **Time**, worked out from one tile: 2 min 40 s to fetch the photographs, 3 min 15 s of computing for the search for cars, about a minute for the ground, and one bake of all yards for a district, a minute of computing. Ten tiles one after the other are about 1¼ hours on a free Mac. On a busy one the search alone took 13 minutes, so 3 hours or more. Looking at the samples comes on top.
- **Cars without looking at each.** `find-cars.js --sure` keeps only finds inside a car park that OpenStreetMap maps, with a score over 2. In Lauttasaari that is right in 178 of 184 cases (97 %), counted on finds that had not been judged before. Finds elsewhere are right in 85 to 95 % and are left out. That gives about half as many cars. Of each district 50 are looked at. Fewer than 47 right means that its cars stay out until the finder has learned from it. The weights come from one tile, taken on one flight, so the first new tile is the real test.
- **Second witness.** The land cover must call the ground sealed, or OpenStreetMap a car park. Streets, lanes, bays, walls and water rule a car out in `carsOf()`.
- **Private things.** Kept are only places, sizes and kinds. No piece of a photograph, no colour of a car and no plate goes into the repository or to a visitor. The folder with the raw files is deleted after each district.
