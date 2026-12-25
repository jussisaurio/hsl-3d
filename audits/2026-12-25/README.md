# The audit repeated, 25 December 2026

The first audit is in [audits/2026-12-24](../2026-12-24/README.md) and looked at commit d2bf1d9f. This one goes through its 60 faults and limits again, closes the open questions as far as one computer can, and repeats the measurements.

@@TOP@@

## Pictures

Left the city of 24 December (d2bf1d9f), right the one of 25 December (a4da35bc). Same place, same direction, same fixed clock. The window has 1440 x 900 points at density 2, the pictures here are smaller, so the gain in sharpness hardly shows in them.

| | |
| --- | --- |
| ![Kruunuvuorensilta before and after](kruunuvuorensilta.jpg) | **Kruunuvuorensilta.** The road lay on the water and the pylon was drawn as a house with windows. Now it has its deck, piers and cables. |
| ![Kulosaarensilta before and after](kulosaari.jpg) | **Kulosaarensilta.** The motorway stands above the sea, next to the metro bridge that always did. |
| ![Hakaniemensilta before and after](hakaniemi.jpg) | **Hakaniemensilta.** From the street, with cars on it. |
| ![Pasila before and after](pasila.jpg) | **Pasila.** Measured heights for houses, tracks on the railway yard, and a road that passes over it. |
| ![Kallio church before and after](kallio.jpg) | **Kallio.** The church had the windows of a block of flats. |
| ![Street at the station before and after](street.jpg) | **Kaivokatu.** Dark asphalt, true lane arrows, more cars. |
| ![Rooftops before and after](rooftops.jpg) | **Rooftops.** The dark stains on the square on the left are the fault in the map of light, see "What the first audit missed". |
| ![Natural shore before and after](shore.jpg) | **A shore at Suomenlinna.** Rock where a flat strip met the water. |
| ![Centre from the air before and after](air.jpg) | **From the air.** The dark ground on the left is the same fault. Streets and tracks can be told apart now. |
| ![Street at night before and after](street-night.jpg) | **Night.** The lamps light walls and paving more evenly. |

## What each old fault looks like now

**Solved** means the cause is gone and a calculation, a test or a picture shows it. **Better** means that a part is left, and the row names the part. **Unchanged** means the code still does the same. *Calculated* means worked out with the modules and data of the app. *Measured* means timed or counted in the running app. *Read* means found in the source only. Numbers with a commit come from the work that made it, all others were worked out again for this report.

@@COUNT@@

### Geometry and geography (17)

| Fault | On 24 December | Now | Verdict | Commit |
| --- | --- | --- | --- | --- |
| Depth steps far away | 0.35 to 0.50 m at 1 km in walking and cabin views | The same, `domain/projection.js` has not changed | Unchanged | |
| Rounding on suburban trains | A cabin wall moves by up to 5.3 px at Kerava and 3.0 px at the airport | At most 0.01 px everywhere (calculated). No film of a ride at Kerava was made | Solved | 8a505729 |
| Missing wall at tile cuts | A slit wherever the two halves of a house differ in height | The halves no longer differ in the 56 bundled tiles, see the next row. Streamed tiles further out still have it | Better | bd218c62 |
| Seams between halves of a house | 325 of 573 joints had a step, up to 5.5 m within one house (the first audit matched only 141 pairs) | No step in floor or height at any of the 573 joints (calculated, held by a test). A guessed gable can still bend at the edge. Streamed tiles are not evened out | Better | bd218c62, 871d9744 |
| Overlapping footprints | 174 mapped houses overlap surveyed roofs by 5 to 36 % | Same threshold, same data | Unchanged | |
| Open edges in the survey | 78,481 open edges, no visible effect found | Same data | Unchanged | |
| Tiles that pop in | A tile appears whole, without a fade | The same (read) | Unchanged | |
| Ground that changes with detail | Rises by a median of 3.7 m when a fine tile replaces the backdrop | The same (read) | Unchanged | |
| Map scale | North to south is 0.17 % longer | The same. Nothing on screen depends on it | Unchanged | |
| Steps in terrain shading | 5.5 % of edge points differ by more than 0.05 | The same (calculated) | Unchanged | |
| Sunken ground floors | The uphill corner is more than 1 m deep at 13.2 % of the houses | 13.2 % (calculated). One floor for each house does not change that | Unchanged | |
| Bridges without height | 7.8 km of bridge lay on the water | 0.18 km is left, all of it short pieces at the ends of bridges and one small street bridge west of Töölö. On land 8.6 km of bridge lay on the ground, now 0.6 km (calculated). 79 bridges have a deck from laser scans or published figures | Better | 446bfb0b, 587a752f |
| Default heights of 5 m | 5,113 of 8,533 houses without survey, 29 % of their area | 1,335 houses, 2.9 % of the area (calculated). They have no source and are listed, not guessed. Houses further out: 48,590 of 74,081 in Helsinki measured, none in Espoo and Vantaa | Better | 8c5269b9, 871d9744 |
| Water that climbs the shore | Ground over 0.5 m high at 2.1 % of the points in the sea | The ground is the same. Quays, rocks and islands now have real edges that hide it in many places. The strip of sea behind the quay stone is gone | Better | 9ad44f66, 2e202763 |
| Gaps in the far ground | 53 % of 832 views had a hole within 5 km | No hole inside the haze (calculated by a test from a grid of cameras). In the first 5 to 7 seconds of a visit the horizon still has its old gap | Solved | 36fb851a, 0a02ecfa |
| Precision at the edge of the region | As for the suburban trains | As for the suburban trains | Solved | 8a505729 |
| Floating building parts | The first audit counted 38 parts, the largest 24.7 m up at Hakaniemi | A better count, with the houses of the map and across tile edges, finds 10. Eight have walls to the ground now, one lies on the hall below it, one stays 5.5 m up in Länsisatama because the map says so too. Their lower walls are made up like other fronts | Solved | 81eaa540 |

### Image, light and materials (24)

| Fault | On 24 December | Now | Verdict | Commit |
| --- | --- | --- | --- | --- |
| No edge smoothing on phones | No multisampling and no filter | Four samples for each pixel on phones and tablets with a touch screen and more than 2 GB of memory (read). Not seen on a real phone | Better | 9fa0b345 |
| Pixel limits | A Retina window of 1440 x 900 got 38 % of its pixels | A view at rest is collected in the full resolution of the screen, up to 5.2 million pixels. Each drawing still has 1.95 million at most, and a moving view three quarters of that in each direction. Phones still get 17 % | Better | be7be913, bca96a06 |
| Glints that sparkle | Fixed exponents of 420 and 900 on lacquer and glass | The same exponents. At rest the collected image averages them, moving it does not | Unchanged | |
| Fine line patterns | Slats of car grilles and shelves in shops without a filter | The same (read) | Unchanged | |
| Bands in the night sky | Noise is added after the rounding that causes the bands | The same for the sky. The new clouds and glows cover a part of it. Open task `night-banding` | Unchanged | |
| Shadow direction | Shadows of trams, buses and legs pointed 126° off the sun | One function gives the direction for all of them. No fixed direction is left in the source (read) | Solved | 280c4cef |
| Light on trams and buses | White paint in shade: tram 0.58, bus 0.45, car 0.40, plaster 0.39 | Tram 0.40, bus 0.34, car 0.40, plaster 0.39 (measured on pictures by the work itself). Panes in a shaded street may still mirror a bright front | Solved | 483e1d74 |
| Shadows from the air | End 860 to 1,014 m from the centre of view | The field of light grows to 4 and 8 km with height. No edge at 1,800, 3,000 and 3,800 m | Solved | 64f7ded0 |
| Short shadows in low sun | People, cars, trees: 1.3 m for each metre of height | 4 m for each metre, right down to a sun of 14°. Below that they fade, so at noon in late December they are weak rather than long | Better | 483e1d74 |
| Things that throw no shadow on walls | Trees, vehicles and people | Trees shade walls, cars and people. The three nearest buses and trams shade walls, people and each other. Cars, trains, ferries and people still darken only the ground, and bushes nothing | Better | 64f7ded0, 1f78308a |
| Gap at the foot of thin posts | 16 to 29 cm | Same bias, same depth (read) | Unchanged | |
| One shadow map for all distances | Changes its width at three distances | The same (read) | Unchanged | |
| Corner shade in fog | About five times too strong at 300 m | Scaled by what shows through the haze, faded out before 2,300 m. It still darkens direct sun as well | Better | bf70405c, c6bd142a |
| Fixed exposure | No adaptation of the eye | The same, by design | Unchanged | |
| Strong tone curve on pale walls | Slope 0.29 at white | Slope 0.30 (calculated) | Unchanged | |
| Light on screen colours | Outdoor light multiplies encoded colours | The same, by design. Vehicles now share the grade of the street | Unchanged | |
| Dark floor | A grey of .10 left as 15.8 of 255 by day | 19.8 of 255 (calculated with the same skylight for both) | Better | ffa24fd1 |
| Clouds over wires and lamps | The cloud layer hid 77 to 99 % of them | The sky is drawn before everything transparent | Solved | 280c4cef |
| Glass that blends in the wrong order | Fleet glass is one unsorted batch | The same (read) | Unchanged | |
| Tree edges on phones | Hard cut-outs | The same smoothing softens leaves and roof edges (read, and pictures by the work itself in a phone window) | Better | 9fa0b345 |
| Materials tuned by hand | Ambient light of walls, balconies and street furniture up to 18 % apart | The same constants. Vehicles left this list | Unchanged | |
| Fixed gloss | Fixed for all but sea and wet roads | The same | Unchanged | |
| Few things in reflections on vehicles | Buildings only, renewed about twice a second | The same | Unchanged | |
| Windows that mirror the wrong thing | One window at a time is true, all others show made-up houses | The same for windows. New: wet streets mirror what stands on the screen, and at night a ride shows the street through its panes | Better | d114682c, 6c6296d5 |

### Speed, memory, camera and simulation (19)

| Fault | On 24 December | Now | Verdict | Commit |
| --- | --- | --- | --- | --- |
| Pixel load that jumps with quality | One step down could shade 45 % more pixels | Millions of pixels at quality 0.84, 0.76, 0.70, 0.62, 0.55: before 0.77, 1.13, 0.95, 0.75, 0.59, now 0.77, 0.63, 0.54, 0.42, 0.33 (calculated by the work itself). It is not faster on an M4 Pro, which is not short of pixels | Solved | c79fd568 |
| 70, 72 and 75 Hz screens | Quality fell to 0.55 with perfect timing | Keeps its ceiling at all sixteen rates tried from 50 to 240 Hz, on desktops and phones (calculated with the real module). This audit found the same fall at 81 to 85 Hz, it is gone too | Solved | 77426c65, 058842d2 |
| Light solved again for tiles out of reach | Every tile that left restarted it | Only tiles within reach do. On a flight at 250 m the light is solved 4 times instead of 16, and at most 2 sweeps run in one frame instead of 7 (counted) | Solved | 128b8d83, 8db5e794 |
| Large render targets | About 227 MB | More: about 94 MB of new images to draw into at the station, two of them in the full resolution of the screen (39.6 MB), one for the light (32 MB) and three kept views (22 MB). What each is for is judged by its size. The field of light still has 2048 x 2048 points | Worse | be7be913, 06d63f82, 64f7ded0 |
| Texture memory | No limit but distance | Still no limit but distance, and more to hold: 412 MB at the station, 275 before. That includes the images of the row above. Highest on a tour of twelve places: 507 MB, 395 before | Worse | |
| Uncompressed textures | RGBA8 everywhere | The same | Unchanged | |
| Tiles dropped in bulk | Up to 20 in one call | At most 2 (read) | Solved | 280c4cef |
| Eviction follows quality | A slow moment threw away far tiles | The radius is fixed (read) | Solved | 280c4cef |
| Lost graphics context | The city stayed almost black for at least 10 s | The same test, 10 s after the context came back: the street looks as it did before (picture). The light on the deck of a ferry still has no such repair (read) | Solved | 56fa352c |
| Uneven frame pacing | Uneven at 75, 90, 144 and 165 Hz | Even at sixteen rates from 50 to 240 Hz, on desktops and phones (calculated). A desktop draws every refresh, also at 120 Hz. A phone of 90 Hz draws every refresh only if it has time to spare, else every second one: 45 even pictures a second. A view at rest draws 60 times a second up to 1,550 m away instead of 30 and 12 | Solved | 77426c65, 7dd504e1, 058842d2 |
| Two clocks on live rides | A late callback of 6 ms moved a vehicle by 51 mm | Under 5 mm (simulated by the work itself) | Solved | f99abfb5 |
| No detail levels for far houses | Every triangle is drawn at any distance | The same. The roof and front shaders cost less now, see below | Unchanged | |
| No merged far city | A flat photograph beyond 3.65 km | The same | Unchanged | |
| Double-sided walls | Survey and roofs | The same | Unchanged | |
| Small allocations in each frame | About 154 KB for each frame, documented | Not counted in KB. The collector for short-lived objects runs 90 times in a minute of walking instead of 25, so more is thrown away. Each run takes 0.6 ms at most and no picture came late | Worse | |
| Whole buffers sent again | Tree colours and near trees | The same (read) | Unchanged | |
| Slow walking below 20 frames | The step is cut at 50 ms | The same (read) | Unchanged | |
| Straight lines between reports | Speed jumps at each report. In the recording trams also jumped by up to 6.6 m, 1,498 times by more than 0.1 m | A smooth way through places and speeds, along the rails. Jumps of more than 0.1 m: none left on trams, 4 on one bus. Trains still step on 4 of 39 (all counted by the work itself in the recording, no real live feed) | Better | d826165a, dc707a3f, 4af1ff89 |
| Shader switch at 627 m | No margin | The same (read) | Unchanged | |

## The questions that were still open

The first audit left 15 items unverified. All have an answer now, for one computer, an M4 Pro. Two of them rest on calculation or on the source alone, the row says so.

| Question | Answer | Evidence |
| --- | --- | --- |
| Do road markings flicker? | A little, about 35 % less than before | Same measure as in the next row, at walking speed towards the station: crossings and arrows at 20 to 60 m 4.32 before and 2.84 now, at 40 to 120 m 2.70 and 1.72 |
| Does the picture shimmer in motion? | Yes, less than before | In a very slow turn, difference of each picture to the mean of its neighbours: rooftops 4.49 before and 1.56 now, tram stop with wires 3.28 and 2.77 of 255. The street is as before, 2.39 and 2.40. New: in a steady turn the sharpness swings by about 2 % from picture to picture. It was even before |
| Does the sharpness jump when motion stops? | It did, now it grows | Before: one jump, 7.5 of 255 on average, in the seventh picture after the stop. Now no step is larger than 2.9, and the resting picture ends almost 80 % sharper than the resting one of before. One small dip is left, about 0.7 s after the stop |
| Do leaves bleed into each other? | They did, solved | Leaf pictures touched their neighbours in the shared image (alpha up to 1.0 at the edge). The new ones end before the left and right edge on all cells (calculated from the image) |
| Does light leak through thin wings? | Only through wings thinner than 4.4 m, and then at most 35 % of it | Calculated from the code, no picture was compared. A wall reads the light 2.6 m in front of it, on a lattice of 4 m. So only cells up to 1.4 m behind the wall take part, and those look for free air no further than 3 m first |
| Steps at the shoreline? | Before yes, now mostly hidden | At a natural shore the water used to end in torn foam. Rocks and quays with real edges stand there now (pictures, 9ad44f66). Where neither stands, the old edge is left |
| Does the script leak memory? | It did, solved | See "What the first audit missed" |
| Does graphics memory leak? | No | Geometries and textures level after the second lap of twelve places, in eight laps (measured by the work on `memory-growth`). The tour of the first audit, three laps of twelve places, shows the same as then: the third lap ends about 2 MB of script memory above the second, 3 before, with up to 33 more buffers, 25 before. But all of it lies higher: script memory at most 432 MB, 388 before, and 2,600 buffers instead of 1,290 |
| Would hiding covered houses help? | Hardly, on this computer | Drawing everything a second time costs 1.0 ms over the rooftops and up to 0.3 ms in the street. That is the most that sorting or hiding could save. Apple's graphics chips find the front surface before they shade. Other chips may differ |
| Are pixels shaded several times? | Not worth fixing, on this computer | The same test |
| What do the walls cost? | A quarter over the rooftops | Survey walls and roofs took 1.32 of 5.60 ms over the rooftops and 0.57 of 4.95 ms in the street before the shaders were rebuilt (PERFORMANCE.md) |
| How large is the scene? | Four times larger than before: worse | 2,315 objects at the station, 549 before. Going through them took 0.23 ms a picture at first, 0.02 before. About 540 are parts of the harbour that never move. This audit found them, and since 41b50073 they are worked out once. Now it takes 0.05 ms |
| Does garbage collection stop the picture? | No | 60 s of walking: longest pause 5.9 ms, 7.1 before. Small collections rose from 25 to 90 a minute, so more is thrown away in each frame than before |
| Do tiles load and leave in turn near quality 0.8? | Cannot happen any more | The radius no longer follows quality |
| Do large pictures stop the frame at night? | Less than before | Largest amount in one frame of a night flight: 8.0 MB, before 9.3. Frames with more than 4 MB: 11, before 22. No frame came late, the slowest took 16.8 ms, 100 before |

## What the first audit missed

- **The map of light was upside down.** The audited commit itself had begun to draw the height map in 16 pieces, each mirrored from north to south. The shade of one block fell on another, and the ground of the centre was dark from the air. So a part of the darkness in the pictures of 24 December below is this fault, not the usual look of that day. Solved in 56fa352c.
- **A memory leak.** Every tile ever loaded left a small object behind, about 1 MB for each lap of twelve places. The first audit saw growth and could not name it. Solved, and held by a test (`tests/mirror-cull.test.js`).
- **Only 141 of the 573 joints** between halves of a house were found.
- **28 of the 38 floating parts** stood on something the count did not know.

## Still open, and worth doing

In the order in which I would take them.

1. **The first visit on a phone.** With shaders that the phone has not stored yet it takes about a second longer than before (measured by the work itself, eaeea75f).
2. **The dip in sharpness 0.7 s after a stop.** The resting picture begins from nothing instead of from what the moving one had.
3. **Bands in the night sky.** The task `night-banding` has been ready since 24 December.
4. **Tiles that appear at once.** With the city now sharp up to the horizon, a block that pops in shows more than it did.
5. **Slats and glints that sparkle in motion.** At rest the collected image hides them now.
6. **Houses in Espoo and Vantaa** still have the default height wherever the map has none.

Not worth doing, after what was measured: sorting or hiding covered houses, reversed depth, the open edges of the survey, the 0.17 % of the map scale.

## How it was measured

- **Subjects.** Before is d2bf1d9f. After is a4da35bc, live since 07:03 on 25 December. All measurements, pictures and counts of today come from it unless a row says otherwise. Runs that had begun on earlier commits of the morning were thrown away.
- **Same tools.** The scripts of the first audit with the same 14 views, window (1440 x 900 at density 2), clock, 15 s of waiting and 10 to 25 s of recording, in Chrome on the same M4 Pro Mac at 60 Hz, with a production build and a local server. Nobody else used the graphics card during the timing runs.
- **Two differences.** Live feeds were blocked in all runs of today. And both versions were built with one added line that places the camera, as in the first audit.
- **Noise.** Each version was measured twice. The table shows both numbers instead of a margin.
- **Fixed work.** The timer of the graphics card depends on the clock speed that the card chooses, and at 60 pictures a second it chooses a low one. So the same view can take twice as long a day later. `tools/compare.js` draws forty pictures in a row, in turns between both versions, which keeps the card awake. Its numbers decide which version is faster.
