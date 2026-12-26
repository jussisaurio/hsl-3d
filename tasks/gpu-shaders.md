# WGSL made at build time
status: ready
priority: critical
area: performance
branch: r8/phone-lists

`gpu/context.js` hands over the final GLSL of every program (`gpu/interface.js`). Translating it takes about 5 ms a program, and that must not happen in the visitor's browser. Part of `tasks/webgpu-renderer.md`.

Done when: a table made at build time holds the WGSL of every program of the city, by day, dusk and night, with snow and rain, outside and on board. A program that is not in it is translated in a worker and reported, and a check fails for it. Every WGSL compiles in WebGPU in a test. The size of the download is written down here.

- [x] several colour outputs, points as squares (`tests/gpu-wgsl.test.js`)
- [x] `gpu/words.js`: `wordsNow`, `wordsFor`, the worker (`tests/gpu-words.test.js`)
- [x] a tour that writes down every program and pipeline, opening view and street first (`tools/program-tour.js`)
- [x] the whole tour, 36 stops, with the first minute of a phone
- [x] the tour finds what the page prepares beside the picture, and what only a release page has (`--built`)
- [x] the table again for r8/christmas 245055aa, with r8/gpu, r8/hunt and r8/no-webgl
- [x] uniforms: one block for each program stays, measured below
- [x] the table in the build (`gpu/shipped-words.js`), and the check for programs that are missing in it (`--against`)
- [x] one command makes the table when the shaders have changed (`tools/make-words.js`)
- [x] fewer bytes for each corner of the walls, the ground and the halls
- [x] day and dusk share their text in the table
- [ ] fewer programs: merge those that differ only a little

Notes:

- The city has four programs with points, not two: lamps from afar, Christmas lights, trees from afar, stars.
- Points and several outputs were drawn with WebGL2 and WebGPU from the same GLSL (4 points, 3 images of 64x48): no pixel differed, also where the edge cuts a point.
- The 57 different programs in the captures of the trial all compile in WebGPU. One did not at first: WGSL has no minus in front of a matrix.
- How it goes: `tools/program-tour.js` visits the opening and the views of `tools/switch-views.js` with `?webgpu`, by day, at dusk and at night. The page itself says which programs it asked for (`HSL_WORDS`) and which pipelines it drew with (`HSL_GL.recipes()`). `--compile` builds them all on a device with a phone's limits. `--ship` writes `gpu/words-table.json`, which is in the repository. `build-pages.js` takes it also when some shaders have changed since: each program is found by its own GLSL, so only the changed ones are missing. It refuses a table of another `gpu/wgsl.js`.
- A program is found by a hash of its GLSL and whether it draws points. Attributes that arrive as whole numbers need no entry of their own: the shader converts every attribute, so only one word differs, and it is changed when somebody asks.
- The web server packs with gzip, which looks back 32 KB. Each function is written down once, and functions of the same name stand together. 57 programs: 381 KB as plain JSON, 233 KB with shared functions, 184 KB sorted.
- Uniforms by scene, material and object were considered and dropped. Street, 204 draws: 1,042 bytes a draw on average, 1,968 at most, 227 KB a picture. Copying 210 blocks of 1.5 KB takes under 0.01 ms in Node. One block is simpler and costs nothing worth saving.
- Phones: only about half of Android devices take more than 16 values from the vertices to the pixels (forum #2056). The coach had 18. Small values of one kind now share a place, and no program of the captures needs more than 15.
- Why the download is large: of 1,677 KB for opening and street, 1,124 KB were text that only one program uses. Day and dusk had the same body twice, with another name for the entry, another word for `daylight` and helper variables numbered through. Evened out in the table, 319 KB with gzip became 234 KB for 179 programs and 195 pipelines. Every program comes back exactly as it was translated.
- 170 of these 179 programs are different. The other nine differ only in defines that nobody uses. The families with the most variants: Three's own basic materials, buses and trams (kind of vehicle, glass or body, day or dusk), and small lit things with one or two sides.
- The mark of the shaders depended on the folder of the checkout, because `shader-build.js` sorted Three by a path cut at the wrong place. A table from a tour would never have fitted the release. Repaired, with a test.
- The release build was opened with WebGL and 80 of its 95 programs were in the table of one street view. Most of the others were the flat map, which keeps its own WebGL. The rest was the plain opening view, which is now the first stop of the tour.
- The full table of 25 December, for shaders a8ac0ac6: 325 programs, 469 pipelines, 2,286,827 bytes, 310,644 with gzip. All 325 build on a device with a phone's limits. The order is that of a visit: 224 pipelines for the first minute, 157 for that minute at dusk or in snow, 88 for the rest. 102 of them are for slow phones, which draw with one sample, 64 only for those.
- A release build with this table lacked 4 to 7 programs on the phone and 9 on the desktop in 45 to 105 seconds (before: 96 to 127, counted on the live page). They are the double-decker bus, three variants with AERIAL_ATLAS, two for snow at dusk, the skyline at the start and one pass for slow phones. They come from what the page prepares beside the picture, and the tour does not wait for that.
- A program with 32 bit textures was described differently on a Mac than on a device without `float32-filterable`. Such a texture has its own letter now, and `prepare` translates it.
- Found on the way: tiles that had left were still drawn when the light of the evening was prepared. Their textures were empty, WebGPU refused the draw, and the whole picture went with it. Repaired in `first-whole.js` and `variant-warmup.js`, and `gpu/context.js` puts an empty depth where the shader wants one.
- Found on the way: phone visits of the tour never came to rest. A phone asked for blocks up to 3650 m away and let go of them at 3400. At rest near the street it loaded 4.1 tiles a second without end, and none after the repair (`retirementRange`).
- Not measured: what any of this does for the first minute on a real iPhone.
- The table for r8/christmas 245055aa, shaders 9e7406f2: 350 programs, 489 pipelines, 327 KB with gzip, all built in WebGPU without a fault. 38 stops, then a visit of the release page. In the tour the clock moves with the pictures, so the page never rests and prepares nothing. The two stops for that open the page like a visitor. The rough houses of the first second exist only in a release, so `--built dist-pages` visits one and adds what its table lacks. A long visit in evening snow then still missed one, the rough houses at dusk with snow, so `--built` goes there too. After the last build nothing was missing in 12 short and 2 long visits (75 s, phone size and desktop), with no fault.
- To make it: `node tools/program-tour.js <commit> --out <folder> --keep <folder>`, then `--no-visit --out <folder> --ship`, `node build-pages.js`, and `--out <folder> --built dist-pages --compile --ship`.
- Not explained: with three visits at the same time, two stops at the station hung while opening until their time was up. Alone they took 8 and 13 seconds.
- In the first minute of a phone 12 large programs (facades, sea, streets) are built twice, once for an image without samples. It was the first tile, prepared for the canvas instead of the image with four samples, repaired in f7fb85eb: 126 pipelines for that minute before, 111 after, in two tours of different states. Merging programs that differ by a uniform would save about 8 to 10 of 91 there (estimated from the texts, not tried).
- The table for r8/christmas 4be519f7 with the change below, shaders of d546c3d2: 364 programs, 448 pipelines, 351 KB with gzip, all built without a fault. The opening view of a phone and its first minute draw 111 pipelines. The release page lacked nothing in 12 short and 2 long visits, phone size and desktop.
- What a corner hands on to the pixels, on phones: a card that works in tiles keeps all of it until the picture is drawn. From above a phone has about as many corners as pixels, so each pixel now works out what it can. Counted in the picture itself, in numbers of 32 bits, on average over all triangles 17.5 before and 10.5 after (the masts became lighter in the same time):

| Program | Triangles from above | Before | After | How |
| --- | --- | --- | --- | --- |
| Walls of the survey | 108,000 | 32 | 9 | the pixel reads the record of the wall, a corner read 6 texels before. Phones only |
| Landmarks | 93,000 | 21 | 12 | place and normal go once, in the frame of the building; the finish is read by its number |
| Ground | 47,000 | 11 | 8 | the way to the eye follows from the place, streets too |
| Simple walls | 7,000 | 33 | 7 | both of these |
| Cars | 16,000 | 46 | 21 | the rows of the design follow from its number |

- Measured with two builds that take turns in one browser, phone at 34 x 60 pixels, 12 rounds, busy machine: the city pass 1.89 to 1.38 ms, by round 0.45 less (quartiles 0.30 and 0.55). That included points with four corners and the far trees with one look at the sun map (5c03a903). Not measured on a phone.
- The change alone, 4be519f7 against d546c3d2, same method, city pass in ms, difference by round with its quartiles:

| View, phone | Pixels | Before | After | Difference |
| --- | --- | --- | --- | --- |
| Opening, day | 34 x 60 | 1.70 | 1.50 | -0.15 (-0.39, -0.01) |
| Opening, day | 566 x 1005 | 1.65 | 1.45 | -0.21 (-0.34, -0.11) |
| Street, day | 566 x 1005 | 1.50 | 1.36 | -0.11 (-0.27, +0.07), not certain |
| Opening, night | 34 x 60 | 18.52 | 18.33 | -0.19 (-0.25, -0.19) |

- Why the night takes 18 ms at 34 x 60: the picture without one program at a time says the Christmas lights from afar (`christmas.js`, about 81,000 points, `gl_PointSize` at least 2.6 pixels). Without them 18.1 ms less. That is mostly the tiny picture, where so many points lie on 2,000 pixels. At sharpness 0.88 they take 1.1 of 2.9 ms, one run on a busy machine, and are still the dearest program there. So the tiny size does not measure corners alone at night. Not changed here. To try: fewer lamps on phones from far away.
- The same pictures before and after, phone size: at most 0.1 % of the pixels differ by more than 8 of 255 at blue hour, at night, in the street and at the fortress.
- `flat` values come from the first corner of a triangle (`@interpolate(flat)`), so a mesh needs its data only there. Tried on an Apple card in three orders.
- Found on the way: the roof and a wall of the Music Centre have two surfaces in one place, which fight for the pixels. Not repaired.
- `node tools/make-words.js` makes the table: it builds the pages, visits all stops of the tour, builds again and visits the release until nothing is missing. If the shaders are those of the table it ends after the first build. 882 s with three lanes for cef48d0a: 362 programs, 450 pipelines, 354 KB with gzip, no fault. Made twice from nothing for 1e32885f, all 363 texts were the same, and 448 of 450 pipelines.
- The mark of the table changes also when a shader only moves to another file, as metro's rails did in 854c2b01. Such a table still fits.
- What a corner holds on the card, in bytes: surveyed walls 28 to 20, ground 32 to 20, halls 27 to 23. Normals have 16 bits a number (`packed-normals.js`). The walls have no place in a photograph any more, only a sign after the normal for faces without one. The ground works its place in the picture out from its position. The tiles of the distant ground share one list.
- Measured on ceab125a against 17797102, phone size, geometry on the card: opening 46.8 to 43.6 MB, street 79.9 to 77.4 MB. City pass in ms, two builds in turns, difference by round with its quartiles:

| View, phone, day | Pixels | Before | After | Difference |
| --- | --- | --- | --- | --- |
| Opening | 566 x 1005 | 1.053 | 1.039 | -0.007 (-0.014, +0.009) |
| Street | 566 x 1005 | 0.860 | 0.845 | -0.015 (-0.031, +0.002) |
| From high above | 566 x 1005 | 1.260 | 1.275 | +0.018 (-0.003, +0.047) |
| Opening | 34 x 60 | 0.423 | 0.421 | -0.003 (-0.004, 0.000) |

- So the time does not change on a Mac. The gain is memory. Not measured on a phone.
- 13 pairs of pictures: at most 0.07 % of the pixels differ by more than 8 of 255 in the eight at full size. In five high views at low resolution at most 0.28 %, at blue hour from above, none of them by more than 32.
- What failed: the first version left the boxes of the walls from above (`from-above.js`) at five numbers a corner. The pictures were right, but a phone drew 216,000 triangles of these walls instead of 25,000. Only the count of triangles in the timing showed it. Repaired in 17797102, with a test.
- Seen on the way, before and after alike: two flat places beside Kiasma have ragged patches of light at blue hour. Not looked into.
- The table with packed corners, shaders 727d6c68: 362 programs, 441 pipelines, 356 KB with gzip, no fault, the release page lacked nothing. Made with one lane in 993 s. `phone-beside` counted as failed although its record is whole: since 01dce285 a phone prepares nothing beside the picture, and the tour still expected that. Now it expects nothing there.
- The opening script was 235 bytes heavier with this and 108 over the limit. `portrait.js` needed one line of `domain/face-shape.js`, which brought the shape of the whole head along. That line has its own file now (`domain/face-relief.js`): 470,108 to 468,650 bytes.

## A phone on its way to the street

A report from an iPhone in low power mode (build d0912327) had a gap of 782 ms on the way from the overview down to the street, with 3 pipelines and one shader text made in the same ten seconds. `tools/phone-way-check.js` goes this way on a release build, with the browser taken for Safari and for a visitor, by the light of three hours. It fails for a shader that is not in the table and for a pipeline that nobody built ahead.

- Build d0912327 by day: 144 pipelines, none late, no text missing. So the owner's missing text is not found. His 148 pipelines built ahead fit the list of the day.
- The same build at 07:57 on 26 December: 65 pipelines of 59 programs were late, 43 of them built after the title. All were in the table. They are the programs of twilight, group 1, and a phone built only group 0 ahead. Everybody with a phone and the light of the hour got this at dawn and at dusk.
- Repaired: `opensAtDusk` in `gpu/words.js` works out the height of the sun before the app runs, and a phone then builds the list of twilight (`use` 4) in place of that of the day. A test compares it with `inTwilight` every six minutes of a day in each month.
- Then two of twilight and seven of the night were still late. `tools/make-words.js` now takes this way into the table as well. The list of twilight also has what a desktop draws in its first minute at dusk, as that of the day already had.
- Counted at 07:57 after this: 142 pipelines in the visit in place of 209, and none late in three visits. Under the title 142 in place of 166. The seconds of the title were not comparable, the machine was busy with other work (6 to 13 s before, 7 to 10 s after). Not measured on a phone.
- Chromium without the imitation of Safari has the same 59 programs late on the old build. The cause was the phone's shorter list, not Safari.
- Then twice in a visit by day a commuter train passed so close that its seats were drawn. The tour only knew them from on board. Trains and the metro with seats now belong to the first minute. This could be what the owner's phone built at 25 s. Not proven.
- Which vehicles pass is chance, so another pipeline was late in about one visit of five. The check gives every visit the same chance now, and the table is made from the same visits. It proves this one way, not every one.
- A visit of a phone asks for 132 pipelines by day and at night, and for 113 to 117 at dusk. The limit in `tools/phone-budget.json` could go down to 140. It was left as it is, to be lowered later.
- What failed: a build was ended by its time limit and the check visited an old `dist-pages`. It reported a missing shader that had long been in the table. The folder has to go before a build.
- Not covered: snow that begins during a visit, and a visit that opens by day and stays until dusk.

- One program still came late in one morning of three: the front of the bookshop, whose rooms and glass are two pipelines. No stop of the tour looked at it, so chance decided whether the table had them. The first minute of the tour goes there now, and to the harbour, which was late at night twice in three visits. The tour also left each place after 2.5 s, before the glass of the shop was built. It waits now.
- Of 163 pipelines that a phone built ahead by day, only computers ever drew 34, and 32 of 145 at dusk. Phones have lists of their own now (`use` 4 and 8), from the visits of phones alone.

- Last round on r8/christmas 34e592e0: nothing late in eight of nine visits. In one morning a small shader for a picture, 1365dob-byaipc, was late by one draw. So the check can still fail now and then on its first attempt.
- `r8/phone-way` must not be merged: it took in `r8/station-west` in the 39 seconds that this was in r8/christmas. `r8/phone-lists` has the same work without it.

Open: the owner's missing text and 3 pipelines by day, once a report names them. Similar programs that could be merged are counted, not listed: 48 families, 140 programs, at most 363 to 271.

### State on 26 December, evening: `r8/phone-lists` is not merged

- Last base: r8/christmas 34e592e0. `tools/hand-in.js` has not run its checks there. It stopped because r8/christmas had moved on and has a table of its own again.
- To do: merge r8/christmas and take its `gpu/words-table.json`. Then make the table with the tools of this branch. If the shaders are those of the table, `tools/make-words.js` ends without making the lists for phones, and dusk stays late. So the records of the tour have to be packed again: the stops of the first minute and `tools/phone-way-check.js --records`, then `tools/program-tour.js --no-visit --ship`.
- Then `tools/phone-way-check.js` and `tools/hand-in.js`.
- Known gap: the board in the hall of the station (`great-hall-board.js`) has one shader for every light. It is on the list of the day and not on that of dusk. Programs without a variant for dusk should be on both.
- Whoever merges makes the table once after the merge. Handing in a table of its own means another round each time r8/christmas moves.
