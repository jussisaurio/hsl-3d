# Lamps lie on the night water as long narrow paths
status: review
priority: high
area: sky
branch: r8/sea-night

At night the water before a lit shore was an even gold field cut into blotches, and it ended in a straight line where a ground tile ends. Real lamps give one long, narrow path each towards the eye, broken by the waves, with dark water between.

Done when: harbour, 900 m, Töölönlahti, Hakaniemi and eye level at the quay show one path for each lamp, calm and windy, at dusk and with ice, no gold lies in pools, and a pixel of water takes no more texture lookups than before.

## Where it stands

Handed in on 26 December, with r8/christmas of that afternoon merged. Looked at, old beside new: harbour, Hakaniemi, quay and 900 m at night as on a phone, the first three at 1440 x 900, dusk, snow with ice, calm beside windy, Töölönlahti (before the last change of colour) and the blocks beside the station from above. The ice has no paths, as before.

## What it was

The shader looked for gold in the ground picture of its own tile, up to 0.21 of a tile away, and multiplied it with the swell. The pools of light on the ground are 20 to 40 m wide and run together, so no lookup could find single lamps, and the search stopped at the edge of the tile.

## What was done

`lamp-paths.js` already knew which lamps have open water before them, but drew their paths only into the small mirror that phones do not have. It now paints them into a picture of 512 x 64 around the eye (384 x 64 on a phone), for every device, and the sea reads that once.

Lookups a pixel of night water makes for the light of lamps, read from both shaders:

| | Before | After |
| --- | --- | --- |
| Ground picture, near lamps | 7 to 9, most of them stretched and so up to four times | 0 |
| Ground picture, open sea | 2 or 3 | 0 |
| Mirror picture (computers, ferry) | 5 | 1 |
| Picture of the paths | 0 | 1 |

What the picture of the paths fills, worked out from the lamps and houses in the data (`openWater`, 384 x 64 texels, before the edge got wider for `stillGood()`), in pictures of 353 x 628 as a phone draws them:

| | Harbour | 900 m | Hakaniemi | Töölönlahti | Quay | From above |
| --- | --- | --- | --- | --- | --- | --- |
| 1.2 m/s | 0.22 | 0.28 | 0.12 | 0.28 | 0.20 | 0.16 |
| 5.2 m/s, the usual breeze | 0.39 | 0.47 | 0.27 | 0.48 | 0.35 | 0.22 |
| 13 m/s | 0.61 | 0.72 | 0.43 | 0.78 | 0.55 | 0.31 |

A dot of it is some arithmetic and no lookup, and it is painted only when the camera, the wind or the lamps change, at most every 120 ms while the camera moves smoothly.

Time on the card, `tools/pass-times.js --phone --sky night --grade .88 --frames 60` with these places as `--view`, 57a11889 against bebecae2, camera turning slowly, one quiet run in the order old, new, new, old, on a Mac at phone size. The clock of the card changes between runs, so the city pass (with the new pass, by its share of the pictures) is given as a multiple of the effects passes of the same run, which are the same in both. Median of 60 pictures, two runs each:

| | Harbour | Hakaniemi | Quay | 900 m |
| --- | --- | --- | --- | --- |
| Before | 6.68, 6.40 | 4.83, 4.70 | 3.85, 3.60 | 9.65, 9.46 |
| After, with the new pass | 6.25, 6.32 | 4.67, 4.69 | 3.47, 3.41 | 9.94, 9.21 |
| New pass, ms when it runs | 0.017 | 0.020 | 0.025 | 0.030 to 0.048 |
| In how many pictures | 12 % | 12 % | 17 % | 12 % |

So it costs no more than before. The runs differ by up to 8 %, so the gain itself is not certain. Painted in every picture, the quay had cost 4 % more than before. In the check for a phone, above the city at night with the camera spinning, there are 7.67 passes a picture (7.46 before, limit 7.76). **Not measured on an iPhone.**

## What failed on the way

- Light by the square of the distance alone: right, and too dark to see. Raised to the power of 0.72 it is as a photograph shows it.
- That power for each colour by itself turned the paths grey. It is worked out once now, and the hue stays.
- Slopes for the open sea (0.031): the paths of the harbour ran into a haze. 0.012 keeps them apart.
- Moving the lookup by the whole slope of a wave tore the paths into blotches again from above.
- The first picture of the paths was 512 x 128 from a quarter of the height of the eye on. It filled 16 phone pictures over the harbour, most of it nearer than the lower edge of the screen. It starts at the nearest water in view now.
- The list held 1,600 lamps. 3,986 have open water in the 49 tiles around the station.
- The width of a path, worked out at the corners of its strip, made it too wide in between. Each dot works it out now.
- Strips outside the picture were left out corner by corner. The far corner of a strip is wider, so a slanted piece of it stayed, a brown beam across the water at the quay. Found by reading the picture back from the card.
- The first hand-in (0b1123a0) failed in `phone-budget-check.js`: above, night, moving had 8.28 passes a picture, the limit is 7.76. The base has 7.46, the new pass made 0.79 of the rest. It should have run in every second picture, but the arrow key turns the camera 117 degrees a second, and each picture counted as a jump. The sea now looks the paths up around the eye they were painted for (`lampEye`), so they stay at their lamps, and high above the city one picture lasts through two more of that turn. `stillGood()` has the limits.
- A lamp colour of 1, 0.62, 0.27 looked grey-brown over the blue water in a wide window, beside the old orange. It is 1, 0.55, 0.18 now, more yellow near the lamp, and brighter.

The foam at night was a field of blue blotches at 13 m/s. It has a third of the light now.

## Weak

- The south shore of Töölönlahti stays dark: no lamp in the data stands within 60 m of it.
- Lit walls have no path of their own, only the baked sheen, and on computers the mirror.
- The wheel at Katajanokka lays one wide pale sheen instead of a line for each light.
- At eye level beside a quay with lamps the nearest paths run together into a wide brown haze.
- Only lamps in the reach of `streets.js` count, about 1.1 to 2.1 km around the middle of the view.

Compared by eye with photographs from Wikimedia Commons, which are not in the repository: "Bremerhaven, Atlantic Hotel Sail City -- 2024 -- 211732" (CC BY-SA 4.0), "Helsinki by night (15444341938)" (CC BY-SA 2.0), "Vista general del Kremlin, Moscú, Rusia, 2016-10-03, DD 18-19 HDR" (CC BY-SA 4.0).
