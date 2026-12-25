# Lamps, trams and cars light the snow and rain that falls through their light
status: review
priority: high
area: graphics
branch: r8/air

Step 2 of `tasks/compute.md`. At night a flake took its light from a map of the nearest lamp, trams and cars lit nothing in the air, and shop windows did not glow in snowfall.

`lamp-air.js` fills one volume along the view, 160 x 96 columns of 64 slices from 0.5 to 120 m, 64 x 64 columns on a phone. For each column the kernel (`lamp-air-wgsl.js`) adds the light of at most 64 street lamps, headlights, tail lamps and lit cars of trams and buses, and of the cells around the eye from `bounce-light.js`, which hold shop windows and lit walls. It writes two volumes: the light at each place, and what has gathered up to there in the thin haze of falling snow or rain. Flakes, drops and their crowns read the first, the last pass reads the second. By day, in dry weather and in places without lamps nothing runs.

Budget: 1.0 ms on the M4 Pro at 2880 x 1800.

Done when: a pair of pictures at Rautatientori in heavy snow at night shows the cone under a lamp, a tram and a car send beams towards the eye, no flake falls through a roof, and the cost is measured before and after.

Measured on 26 December 2026, M4 Pro, Chrome, quiet machine, four variants by turns, 480 pictures for each view, medians of the timer of the card:

| | square in snow | oncoming tram and car |
| --- | --- | --- |
| volume, 2880 x 1800 | 0.24 ms | 0.36 ms |
| 60,000 instead of 6,144 seeds of flakes | 0.06 ms | 0.09 ms |
| the lookup in the last pass | 0.04 ms or less, within the noise | not visible in the noise |
| volume at phone size, 353 x 628 | 0.08 ms | 0.15 ms |
| 9,000 seeds instead of about 900 at phone size | 0.02 ms | 0.02 ms |

Beams of cars and trams are 0.01 to 0.16 ms of the volume. In dry air nothing runs. No phone has measured it: an iPhone is several times slower than this Mac.

Notes:

- Three.js does not look up the source of a volume that a compute pass has made. It read as black until `gpu/compute.js` told it.
- A comparison of two pages showed nothing: the same version took 6.3 ms once and 13.7 ms the next time. Only variants by turns within one page gave numbers.
- The first strength of headlights was below that of a street lamp, and no beam was to be seen.
- A flake that catches no light was a dark spot on bright snow. It now fades.

Weak: a beam from the side is only shown by its flakes, not as a shaft. Light goes through walls, for the kernel knows no houses. The splashes on the ground are small. The maps of roofs know houses, not trees or the roofs of trams.
