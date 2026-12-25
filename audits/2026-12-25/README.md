# The audit repeated, 25 December 2026

The first audit is in [audits/2026-12-24](../2026-12-24/README.md) and looked at commit d2bf1d9f. This one goes through its 60 faults and limits again, closes the open questions as far as one computer can, and repeats the measurements. The list of what to look for is [audits/CHECKLIST.md](../CHECKLIST.md).

## In plain words

**What a visitor gains.** The bridges stand above the water. 3,778 houses that were guessed to be 5 m high have a real height. The Kallio church is a church. Traffic fills the lanes. Shadows point away from the sun, for trams too. A city at rest is drawn in the full resolution of the screen instead of 38 % of it. Phones have smooth edges. Screens of any rate get even steps. Rides near Kerava no longer tremble.

**What it costs.** The city holds more: about 130 MB more on the graphics card at the station (582 instead of about 450) and 30 to 50 MB more script memory. In motion there are about half as many draws again, and the script needs about 1 ms more for each picture. A full drawing of the coast takes 63 % longer than on 24 December, the harbour from the air about 40 %, by day and by night, the view from the air by day 10 to 23 %. While the camera turns, the street costs 16 % more by day and 28 % by night.

**Where it got cheaper.** Rooftops by day take 13 % less. A street by day takes the same time, with all that is new in it. A resting street gives the graphics card a little less to do in each second than before, because it keeps the picture of its houses.

**What is still weak.** The zoom from the street up to the air stops once for more than a tenth of a second. The first visit on a phone is slower. Moving pictures are less sharp than resting ones. Nobody has measured a phone, an older laptop or a screen above 60 Hz. One person has reported that the site runs well on a real phone.

**All in all.** On this computer every view still gets 60 pictures a second. The room above that has become smaller by the water and from the air, and larger over the rooftops.

## Before and after in numbers

Before is d2bf1d9f, after is a4da35bc. Two numbers with "to" are the lowest and highest of the runs, so they show the noise. All ran on a quiet machine: the old version three times (the flights, the zoom and the slow processor twice), the new one twice.

### A full drawing

This is the fairest test. Forty drawings in a row, both versions in turns, nothing kept from the last picture. Where a view was tested twice, both results are shown. The milliseconds of two tests differ because the card chose another clock speed, the change in per cent is what counts. "Doubt" is the margin that `tools/compare.js` gives. **Drawing** is the city image alone, **turning** is all the work of a picture while the camera turns.

| View | Drawing, before | now | Change | Turning, before | now | Change |
| --- | --- | --- | --- | --- | --- | --- |
| Street, day | 4.13 ms | 4.18 ms | none (doubt 1.8 %) | 3.34 ms | 3.88 ms | **+16 %** (4.2) |
| Rooftop, day | 5.74 | 5.02 | **-13 %** (0.5) | 4.47 | 4.36 | none (3.1) |
| Aerial, day | 7.59 | 9.37 | **+23 %** (13.9) | 6.97 | 9.78 | **+36 %** (7.0) |
| The same again | 4.72 | 5.21 | **+10 %** (2.8) | 4.13 | 5.70 | **+35 %** (4.9) |
| Coast, day | 4.22 | 6.71 | **+63 %** (6.0) | 3.96 | 6.77 | **+74 %** (10.8) |
| The same again | 2.23 | 3.59 | **+61 %** (2.0) | 2.04 | 3.70 | **+81 %** (8.2) |
| Street, night | 4.97 | 5.37 | **+9 %** (3.5) | 3.80 | 4.94 | **+28 %** (7.7) |
| Rooftop, night | 7.87 | 8.29 | none (5.1) | 6.21 | 7.74 | **+21 %** (7.3) |
| Harbour from the air, night | 5.38 | 7.80 | **+43 %** (4.1) | 4.89 | 7.32 | **+52 %** (6.0) |
| Harbour from the air, day | 3.42 | 4.75 | **+39 %** (0.7) | 2.99 | 4.36 | **+48 %** (5.4) |

The city is drawn with the same number of pixels in both. Only the last step, which collects the picture, works in the full resolution. The cause of the rise at the water is not proven here, the work on `sea-cost` looks for it.

### The running app

The same 14 views as on 24 December. At rest the app now draws the scenery about ten times a second and only what moves in between. So the median shows a cheap picture and the 95th a full one. The work in each second is the fairer number there. It was recorded in one run before, not for the flights.

| View | Pictures drawn a second, before | now | Graphics median (ms), before | now | 95th, before | now | Graphics work a second (ms), before | now |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Street, centre, day | 60 | 60 | 6.5 to 7.1 | 2.6 to 3.8 | 7.3 to 11.1 | 9.2 to 12.9 | 383 | 297 to 369 |
| Street, centre, night | 60 | 60 | 6.2 to 8.1 | 2.6 to 3.9 | 7.5 to 10.5 | 9.8 to 13.1 | 479 | 306 to 369 |
| Street, Kumpula, day | 60 | 60 | 3.0 to 6.6 | 3.0 to 3.3 | 6.2 to 11.8 | 10.1 to 11.2 | 368 | 310 to 347 |
| Rooftop, centre, day | 30 | 60 | 8.1 to 9.1 | 1.9 to 2.9 | 9.7 to 10.6 | 8.3 to 13.8 | 263 | 219 to 295 |
| Rooftop, centre, night | 30 | 60 | 6.6 to 10.9 | 2.3 to 2.6 | 9.2 to 12.2 | 10.2 to 11.9 | 246 | 246 to 284 |
| Coast, day | 60 | 60 | 5.4 to 7.5 | 7.0 to 8.3 | 7.4 to 9.6 | 7.8 to 9.5 | 334 | 421 to 488 |
| Aerial, day | 12 | 30 | 2.0 to 2.4 | 2.0 to 2.5 | 16.6 to 18.1 | 10.2 to 12.8 | 56 | 99 to 105 |
| Aerial, night | 12 | 30 | 2.9 to 8.1 | 3.0 to 3.3 | 13.0 to 15.9 | 8.5 to 8.7 | 53 | 114 to 122 |
| Aerial coast, day | 12 | 60 | 2.5 | 2.2 to 2.5 | 15.8 to 17.1 | 6.3 to 6.9 | 54 | 193 to 206 |
| Street, turning around | 60 | 60 | 6.8 to 8.0 | 8.0 to 9.2 | 10.0 to 12.4 | 10.3 to 12.2 | 450 | 480 to 545 |
| Street flight, 40 m/s | 60 | 60 | 7.1 to 7.6 | 6.4 to 7.6 | 9.0 to 10.7 | 9.4 to 11.2 |  | 358 to 440 |
| Rooftop flight, 120 m/s | 40 to 41 | 60 | 7.6 to 8.1 | 6.3 to 7.3 | 11.1 to 11.6 | 9.4 to 9.7 |  | 404 to 453 |
| Zoom from street to aerial | 40 | 58 | 6.0 | 6.2 to 6.5 | 13.9 to 15.1 | 10.4 to 13.4 |  | 393 to 409 |
| Street, processor 4x slower | 60 | 60 | 6.9 to 9.5 | 2.4 to 2.5 | 8.2 to 11.3 | 9.4 to 10.8 |  | 257 to 261 |

| View | Script median (ms), before | now | 95th, before | now | Slowest frame (ms), before | now | Slowest 1 % (frames a second), before | now |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Street, centre, day | 1.5 to 1.8 | 1.5 to 1.9 | 1.8 to 2.3 | 2.9 to 3.6 | 17 | 17 | 60 | 60 |
| Street, centre, night | 1.6 to 2.0 | 1.4 to 1.5 | 2.2 to 2.5 | 3.1 | 17 | 17 | 60 | 60 |
| Street, Kumpula, day | 1.0 to 1.4 | 1.4 | 1.4 to 2.7 | 2.9 to 3.2 | 17 | 17 | 60 | 60 |
| Rooftop, centre, day | 1.8 to 2.7 | 2.2 | 2.1 to 3.5 | 4.0 to 4.3 | 17 | 17 | 60 | 60 |
| Rooftop, centre, night | 1.7 to 2.6 | 1.5 | 2.0 to 3.5 | 3.6 | 17 | 17 | 60 | 60 |
| Coast, day | 1.3 to 1.6 | 2.3 to 2.4 | 1.8 to 2.0 | 2.8 to 2.9 | 17 | 17 | 60 | 60 |
| Aerial, day | 0.5 to 1.5 | 1.2 to 1.5 | 1.5 to 4.8 | 3.4 to 3.9 | 17 | 17 | 60 | 60 |
| Aerial, night | 0.5 to 1.1 | 1.2 to 1.4 | 1.6 to 3.7 | 3.9 to 4.0 | 17 | 17 | 60 | 60 |
| Aerial coast, day | 1.0 to 1.3 | 0.6 to 0.7 | 3.5 to 3.9 | 2.4 to 2.5 | 17 | 17 | 60 | 60 |
| Street, turning around | 1.8 to 2.1 | 3.0 | 2.9 to 3.0 | 3.9 | 17 | 17 | 60 | 60 |
| Street flight, 40 m/s | 1.7 to 1.9 | 2.6 | 2.6 to 2.7 | 3.6 | 17 | 17 | 60 | 60 |
| Rooftop flight, 120 m/s | 2.2 to 2.7 | 3.2 to 3.4 | 4.0 to 4.1 | 4.3 to 4.5 | 17 to 117 | 17 to 100 | 43 to 60 | 45 to 60 |
| Zoom from street to aerial | 2.0 to 2.5 | 3.0 to 3.4 | 3.5 to 4.1 | 4.2 to 4.6 | 17 to 33 | 117 to 133 | 55 to 60 | 36 |
| Street, processor 4x slower | 5.2 to 6.0 | 4.8 to 5.0 | 6.5 to 7.9 | 9.6 to 10.7 | 17 | 17 | 60 | 60 |

| View | Draws, before | now | Triangles (thousand), before | now | Shader programs, before | now | Textures (MB), before | now | Buffers (MB), before | now | Script memory (MB), before | now |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Street, centre, day | 143 to 147 | 23 | 819 to 850 | 111 to 115 | 76 to 77 | 87 | 275 to 290 | 412 | 80 to 82 | 91 | 220 to 222 | 258 to 261 |
| Street, centre, night | 151 to 158 | 27 | 866 to 901 | 63 | 69 to 70 | 80 | 272 to 275 | 370 to 375 | 80 | 87 to 88 | 231 to 232 | 266 to 269 |
| Street, Kumpula, day | 78 to 81 | 19 to 20 | 621 to 628 | 61 to 62 | 62 to 63 | 74 | 238 to 239 | 362 | 39 to 41 | 50 to 51 | 175 to 176 | 211 |
| Rooftop, centre, day | 140 to 145 | 18 to 19 | 830 to 872 | 104 to 105 | 77 to 79 | 88 to 90 | 254 to 263 | 387 to 388 | 79 to 81 | 90 to 91 | 219 to 221 | 253 to 254 |
| Rooftop, centre, night | 149 to 154 | 22 to 23 | 876 to 913 | 81 to 84 | 70 to 73 | 83 | 243 | 345 | 76 to 81 | 89 to 90 | 227 to 229 | 261 to 262 |
| Coast, day | 105 to 107 | 167 | 678 to 848 | 900 | 79 to 80 | 88 to 89 | 256 to 270 | 373 | 58 | 62 to 63 | 175 to 176 | 206 to 207 |
| Aerial, day | 7 to 11 | 13 | 1 to 14 | 46 to 49 | 81 to 82 | 89 | 281 | 391 to 393 | 95 to 98 | 114 | 251 to 252 | 299 |
| Aerial, night | 15 to 19 | 17 | 46 to 61 | 37 to 39 | 73 to 74 | 85 | 273 | 361 | 96 to 99 | 112 | 259 to 260 | 307 |
| Aerial coast, day | 8 to 11 | 13 | 3 to 14 | 8 to 9 | 74 to 76 | 85 to 87 | 262 | 371 | 82 to 84 | 94 to 95 | 213 to 215 | 245 |
| Street, turning around | 124 to 129 | 192 | 763 to 803 | 855 to 857 | 79 to 80 | 90 | 392 to 395 | 504 to 505 | 114 to 116 | 131 | 326 to 327 | 370 to 372 |
| Street flight, 40 m/s | 119 to 124 | 187 | 750 to 758 | 790 | 79 to 80 | 89 | 332 to 343 | 458 to 459 | 104 | 119 | 280 to 284 | 322 |
| Rooftop flight, 120 m/s | 157 to 165 | 234 | 937 to 961 | 1009 to 1016 | 79 to 80 | 90 | 363 to 364 | 483 to 484 | 119 | 144 | 350 to 353 | 395 |
| Zoom from street to aerial | 128 to 137 | 187 | 830 to 855 | 902 to 903 | 98 to 99 | 108 | 377 to 378 | 475 | 104 to 105 | 130 to 131 | 309 to 310 | 347 |
| Street, processor 4x slower | 143 to 149 | 22 | 818 to 847 | 103 | 76 to 77 | 86 to 87 | 290 to 293 | 410 | 83 to 84 | 89 | 223 to 224 | 258 |

The browser refreshed 60 times a second in every view, 95 % of the frames within 16.8 ms. Draws and triangles are medians, so a resting view shows a picture without its scenery.

### Loading and memory

| Test | Before | Now |
| --- | --- | --- |
| First picture, local server, three visits | 199, 208, 210 ms | 202, 239, 243 ms |
| Longest task while loading | 65, 86, 87 ms | 78, 106, 106 ms |
| Requests in a visit | 225 to 226 | 280 to 281 |
| Script memory on the tour of twelve places, highest | 388 MB | 432 MB |
| The same, third lap against the second | about +3 MB | about +2 MB |
| Textures on the tour, highest | 395 MB | 507 MB |
| Small waste collections in a minute of walking | 25 | 90 |
| Longest pause for waste collection | 7.1 ms | 5.9 ms |
| Late frames in that minute | 0 | 0 |
| Largest upload in one frame of a night flight | 9.3 MB | 8.0 MB |
| Slowest frame of that flight | 100 ms | 17 ms |

### Picture size

How the card copes with more pixels in each drawing, while the camera sways, one run each. 5.18 million is the full screen. The app itself stays at 1.95 million. The first audit did this test with the camera moving in the same way.

| View and pixels | Pictures drawn a second, before | now | Graphics median (ms), before | now | 95th, before | now |
| --- | --- | --- | --- | --- | --- | --- |
| Street, 1.95 million | 60 | 60 | 8.1 | 6.3 | 10.7 | 7.5 |
| Rooftop, 1.95 million | 35 | 60 | 6.3 | 7.1 | 10.1 | 8.6 |
| Aerial, 1.95 million | 12 | 40 | 18.2 | 7.2 | 30.8 | 8.9 |
| Street, 5.18 million | 60 | 60 | 8.9 | 9.1 | 10.6 | 10.4 |
| Rooftop, 5.18 million | 35 | 60 | 11.6 | 8.4 | 20.2 | 11.1 |
| Aerial, 5.18 million | 12 | 40 | 14.0 | 10.7 | 24.1 | 11.7 |

In the full size, 95 % of the pictures now stay under 12 ms in all three views. On 24 December the rooftops and the view from the air passed 20 ms. This does not mean that the view from the air got cheaper, the table of full drawings says the opposite. It is drawn 40 times a second now instead of 12, and a card with little to do probably runs at a lower clock speed and takes longer for each picture.

### What could not be repeated

- **Two of the four picture sizes.** 2.6 and 3.5 million pixels were left out, to keep the quiet time short.
- **Hidden houses and pixels painted twice.** Their timing belongs to the work on `unseen-work` (r8/unseen), so there is none here.
- **Phones and fast screens.** They were not measured on 24 December either. Rates other than 60 Hz are calculated.
- **Time until the title lifts.** The first audit had no number for it.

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

Of the 60: **16 solved, 14 better, 27 unchanged, 3 worse.** Every item of the checklist, also those that were never a fault, has its verdict in [checklist.md](checklist.md).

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

The first audit left these items unverified. All but two have an answer now, for one computer, an M4 Pro. Two of them rest on calculation or on the source alone, the row says so.

| Question | Answer | Evidence |
| --- | --- | --- |
| Do road markings flicker? | A little, a fifth to a third less than before | Same measure as in the next row, at walking speed towards the station: crossings and arrows at 20 to 60 m 4.32 before and 3.46 now, at 40 to 120 m 2.70 and 1.72 |
| Does the picture shimmer in motion? | Yes, over rooftops much less than before, in the street as much | In a very slow turn, difference of each picture to the mean of its neighbours: rooftops 4.49 before and 1.57 now, tram stop with wires 3.28 and 2.77 of 255. The street has not gained, 2.39 and 2.53. New: in a steady turn the sharpness swings by about 2 % from picture to picture. It was even before |
| Does the sharpness jump when motion stops? | It did, now it grows | Before: one jump, 7.5 of 255 on average, in the seventh picture after the stop. Now no step is larger than 3.2, and the resting picture ends almost 80 % sharper than the resting one of before. One small dip is left, about 0.7 s after the stop |
| Do leaves bleed into each other? | They did, solved | Leaf pictures touched their neighbours in the shared image (alpha up to 1.0 at the edge). The new ones end before the left and right edge on all cells (calculated from the image) |
| Does light leak through thin wings? | Only through wings thinner than 4.4 m, and then at most 35 % of it | Calculated from the code, no picture was compared. A wall reads the light 2.6 m in front of it, on a lattice of 4 m. So only cells up to 1.4 m behind the wall take part, and those look for free air no further than 3 m first |
| Steps at the shoreline? | Before yes, now mostly hidden | At a natural shore the water used to end in torn foam. Rocks and quays with real edges stand there now (pictures, 9ad44f66). Where neither stands, the old edge is left |
| Does the script leak memory? | It did, solved | See "What the first audit missed" |
| Does graphics memory leak? | No | Geometries and textures level after the second lap of twelve places, in eight laps (measured by the work on `memory-growth`). The tour of the first audit, three laps of twelve places, shows the same as then: the third lap ends about 2 MB of script memory above the second, 3 before, with up to 33 more buffers, 25 before. But all of it lies higher: script memory at most 432 MB, 388 before, and 2,600 buffers instead of 1,290 |
| Would hiding covered houses help? | **Still open** | The work on `unseen-work` (r8/unseen) has this question and does the timing. It found that 213,000 of 869,000 triangles at the station belong to draws that change no pixel. An early estimate here, drawing the city twice, gave 1.0 ms over the rooftops at most. It leaves out shadows and mirrors, so it decides nothing |
| Are pixels shaded several times? | **Still open** | The same work has it |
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

1. **The water and the view from the air.** A full drawing costs 10 to 63 % more than on 24 December, and up to 81 % more while the camera turns. Work on both has begun.
2. **The stop in the zoom.** 117 and 133 ms in two runs, once each, somewhere between the street and 2.5 km. Script takes at most 24 ms in any frame, so the wait is elsewhere. Cause unknown.
3. **The first visit on a phone.** With shaders that the phone has not stored yet it takes about a second longer than before (measured by the work itself, eaeea75f).
4. **The dip in sharpness 0.7 s after a stop.** The resting picture begins from nothing instead of from what the moving one had.
5. **Bands in the night sky.** The task `night-banding` has been ready since 24 December.
6. **Tiles that appear at once.** With the city now sharp up to the horizon, a block that pops in shows more than it did.
7. **Slats and glints that sparkle in motion.** At rest the collected image hides them now.
8. **Houses in Espoo and Vantaa** still have the default height wherever the map has none.

Not worth doing, after what was measured: reversed depth, the open edges of the survey, the 0.17 % of the map scale.

## How it was measured

- **Subjects.** Before is d2bf1d9f. After is a4da35bc, live since 07:03 on 25 December. All measurements, pictures and counts of today come from it unless a row says otherwise. Exception: the calculations of geometry ran on f3839994, the next state of the branch. Times measured between 05:54 and 06:27, when the computer was slow, were thrown away.
- **Same tools.** The scripts of the first audit with the same 14 views, window (1440 x 900 at density 2), clock, 15 s of waiting and 10 to 25 s of recording, in Chrome on the same M4 Pro Mac at 60 Hz, with a production build and a local server. Nobody else used the graphics card during the timing runs.
- **Two differences.** Live feeds were blocked in all runs of today. And both versions were built with one added line that places the camera, as in the first audit.
- **Noise.** The old version was measured two or three times, the new one twice. The tables show the lowest and the highest number instead of a margin.
- **Fixed work.** The timer of the graphics card depends on the clock speed that the card chooses, and at 60 pictures a second it chooses a low one. So the same view can take twice as long a day later. `tools/compare.js` draws forty pictures in a row, in turns between both versions, which keeps the card awake. Its numbers decide which version is faster.
