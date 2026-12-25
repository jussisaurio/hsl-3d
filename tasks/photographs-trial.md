# Suburban plots that look like the real ones: a trial in Lauttasaari
status: active
priority: high
area: suburbs
branch: r8/photos

Between the houses of the suburbs the ground was read in cells of 5.4 m from photographs whose roads are masked. Driveways, courtyards and car parks behind the houses do not exist, no car stands on a plot, trees within 2 m of a road are missing, and every hedge is invented (`tasks/yards-at-night.md` in git, step 2). The owner allowed map files on 25 December 2026.

The trial is one tile, 9324-4743: of 31 outer tiles with houses it has the most car parks (330 points in the map), the most road (33 km), and the mask hides 34 % of its open land.

Done when: pictures before and after from the air and from the street, the bytes for a visitor before and after, and the time of a picture before and after are on the forum, and the lead has decided whether the other tiles follow.

Sources, fetched on 25 December 2026 by `plot-sources.js`, 74 MB for the tile, kept outside the repository:

| What | Publisher | Licence |
| --- | --- | --- |
| Orthophotos 2025, 5 cm, unmasked | City of Helsinki, City Survey Services | CC BY 4.0 |
| Land cover 2024, ten classes | HSY and the municipalities | CC BY 4.0 |
| Outlines of car parks, lines of hedges | OpenStreetMap contributors | ODbL 1.0 |

How it is made: `plot-sources.js` fetches, `read-plots.js` reads trees and hedges into `plots/<tile>.json`, `find-cars.js` proposes cars that somebody looks at before they go into the same file, `bake-plots.js` writes `public/plots/<tile>.bin` (ground and cars), `bake-yards.js` plants the trees and hedges. A new tile is added to `plotTiles` in `domain/plots.js`.

Notes:

- The land cover was worth as much as the photograph: it has sharp outlines in the shade and under crowns, where a photograph shows nothing. The photograph tells gravel from asphalt, single crowns in a closed canopy, and cars.
- Cars: of 364 finds that had not been judged before, 328 were cars in the right place (90 %). Wrong were boats on land, containers, roofs and shadows. Only the 571 that were looked at are used, and 505 of them stand clear of streets, lanes, bays and the walls of the map. 55 of those stood with at least three of five points on ground that is drawn as lawn or rock, although the photograph shows them. They are left out, so 450 remain, none of them on a lawn, a roof or water and none with a trunk in it. Cars in deep shade or under crowns are missed. How many is not measured.
- Only places are taken from the photograph. Which car stands there is illustrative.
- Trees: 1,641 at surveyed places instead of about 620 estimated ones. Thinning them out was tried on paper and dropped. Mapped woods are left to the layer of woods anyway, and the trees between the houses stand so far apart that even a strict rule (at most two larger ones within 8 m) would take away only 136 of the 1,745 trees of the yards.
- What a yard tree costs from above on a phone lies in how trees are drawn everywhere: crowns with 232 triangles reach 240 m, on phones too (`branchRange` in `vegetation.js`), and the card, the shade and the distant point of a tree are drawn as well. Not changed here, reported to those who work on it.
- A first rule for conifers, dark and not green, took shaded broad trees for conifers. The older score decides now.

## The next tiles, if this one succeeds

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

- **Size.** 74 MB a tile, measured on one. The 18 tiles above are about 1.3 GB, all 31 about 2.3 GB. That is over 1 GB together, so it is announced on the forum first, although a district is fetched, read and deleted before the next and never more than about 450 MB lie on the disk.
- **Time.** Fetching took 2 min 40 s for the photographs of one tile, one request at a time, reading and baking under a minute, the search for cars about ten minutes of work for the processor, all without waiting for the machine. The bake of all yards takes a minute and is needed once for a district.
- **Cars without looking at each.** `find-cars.js --sure` keeps only finds inside a car park that OpenStreetMap maps, with a score over 2. In Lauttasaari that is right in 178 of 184 cases (97 %), counted on finds that had not been judged before. Finds elsewhere are right in 85 to 95 % and are left out. That gives about half as many cars. Of each district 50 are looked at. Fewer than 47 right means that its cars stay out until the finder has learned from it. The weights come from one tile, taken on one flight, so the first new tile is the real test.
- **Second witness.** The land cover must call the ground sealed, or OpenStreetMap a car park. Streets, lanes, bays, walls and water rule a car out in `carsOf()`.
- **Private things.** Kept are only places, sizes and kinds. No piece of a photograph, no colour of a car and no plate goes into the repository or to a visitor. The folder with the raw files is deleted after each district.
