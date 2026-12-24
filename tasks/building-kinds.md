# Buildings that look like what they are
status: review
priority: high
area: city
branch: r4/building-kinds

Reported by the owner: buildings that are clearly churches have apartment fronts with rows of windows. Treat it as a class of faults. Any building whose use is known and is not housing or offices can get the wrong front: churches and chapels, halls, sports buildings, stations, depots, warehouses, factories, power plants, silos, garages, kiosks, towers, greenhouses, pavilions.

Done when: a script lists every building in the bundled area whose known use (city register, map tags, survey names) disagrees with the front it is drawn with, the list is empty or each exception has a reason, a test keeps it that way, and pictures show at least ten churches and one of each other kind before and after. Only what the data says: no invented signs, names, crosses or openings where the source does not support the kind of building.

Notes: builds on `r3/houses`, which joined the register to footprints by map position and reports that some steep church spires are drawn as brick.

Cause. `bake-building-styles.js` joins the city register, but kept only the age and material family of a house. The use was dropped there, and every wall then went through `houseStyle` or `quarterStyle` and `layoutWall`, which know only houses. Surveyed walls (municipal worker, `wall-frames.js`) and mapped ones (tile worker, `buildings.js`) lost it in the same place. Parts of one church on the map also had a paint each. Hand-made monuments were not affected. Tiles streamed from outside the bundle have no register data at all and still have only the shed rule.

Change. `bake-building-kinds.js` writes the use, material and paint per building into `public/props`; `wall-kinds.js` has a front for each kind. `npm run audit:kinds` is the list, checked against `register-extract.json`; `-- --without` shows the city as it was.

Measured with the register, buildings whose front contradicts their use, before and after (drawn footprints): church 116 of 123, now 0 of 132; hall 68 of 68; public 2186 of 2410; store 284 of 311; works 96 of 96; garage 40 of 41; shed 370 of 529; pavilion 60 of 145; greenhouse 19 of 20; closed 34 of 34, now 0 of 50; all others 0. For public buildings the fault is curtains of homes and 771 with balconies; they keep the storeys of the houses beside them. One exception stands in `building-uses.js`: a congregation that calls itself a church and meets in a house of seven storeys.

Rules where the register is silent, with the share of homes among known footprints like it: low and under 40 m2 is a shed (22% are homes); places and land of the map (0 to 4%); bell tower beside a church (no counterexample, 8 towers); narrow tower on industrial land (0 of 4, too few to trust).

What failed:
- "Narrow and at least 25 m high is no home": 35% are homes, so there is no such rule.
- Commercial, school and military land as a sign of use: 6 to 19% homes.
- Red brick from the hue of the survey photographs: red walls measure as blue-grey as others. The register counts rendered brick as brick, so a rendered church can come out red unless its photograph is bright.
- Spires from the shape of single triangles, then from the point they share: the survey cuts them into pieces and the edge of a tile halves one. Connected steep facets whose directions cancel work on every surveyed church.
- Overpass refused the query for map tags, so only the places and land in the tiles are used.

Roofs: the parts of a church, hall or store share one covering, also with the roof tones of `r3/roofs`; greenhouses get glass, and churches, sheds, stores and garages no chimneys or skylights. `bake.js` keeps every field that later bakes add.

Cost: no new shader program, texture or texture read; a few comparisons per pixel. Start code +297 bytes gzip before the merge with `r5/join`, +367 after it, slightly above the 0.3 KB wished for. Forty drawings of one view, `r5/join` against the merge, two turns: street 4.92 and 4.92 ms, then 6.55 and 6.23; aerial 5.35 and 5.49, then 5.37 and 5.42; rooftop 7.76 and 7.53; night 4.46 and 4.43. The other turn of rooftop (9.98 and 7.63) and of night (4.58 and 6.81) jumped within itself and says nothing.

Weak: window shapes are a type, not the real ones. Up to 115 of 4933 mapped shops lie in kinds without a shop floor and may have lost their window. Steep crack triangles of the survey still show beside some towers. The bake downloaded the public register again (11.7 MB, as `bake:finishes` does) and keeps an extract in the repository; the finishes were not baked anew, because ids in the register had changed.
