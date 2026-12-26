# Lamps lie on the night water as long narrow paths
status: active
priority: high
area: sky
branch: r8/sea-night

At night the water before a lit shore was an even gold field cut into blotches, and it ended in a straight line where a ground tile ends. Real lamps give one long, narrow path each towards the eye, broken by the waves, with dark water between.

Done when: harbour, 900 m, Töölönlahti, Hakaniemi and eye level at the quay show one path for each lamp, calm and windy, at dusk and with ice, no gold lies in pools, and a pixel of water takes no more texture lookups than before.

## Where it stands (26 December, paused at the usage limit)

Nothing is handed in. The last commit makes the paths thinner, longer and warmer and the wheel at Katajanokka dimmer, because 070734a7 drew them too wide and dull, and a white blob under the wheel in a wide window. Its five own tests of the paths pass and the phone pictures were taken without errors, but **nobody has looked at them yet**, and the wide window was not finished.

Looked at, on e6c67187: the five views at night, calm (1.2 m/s) beside windy (13 m/s), dusk and ice (three or four views each), all as on a phone. The change after it needs these again.

Next, in this order:

1. Look at harbour, Hakaniemi and the quay, phone and 1440 x 900, against 3e98e666. In the wide window the old streaks from the mirror were long, thin and orange: the new ones must not be worse.
2. Count again what the picture of the paths fills. The numbers below are for 256 texels across and wider paths.
3. The other views again: 900 m, Töölönlahti (`-280,-1100,560,.1,0`), the pool beside the station from above, calm and windy, dusk, ice.
4. Pictures old beside new on the forum, merge r8/christmas, then `node tools/hand-in.js`.

Seen on the way and not touched: at 13 m/s the foam on the open harbour is a field of blue blotches at night.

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

What the picture of the paths fills, worked out from the lamps and houses in the data, in pictures of 353 x 628 as a phone draws them: harbour 0.47, 900 m 0.55, Hakaniemi 0.32, Töölönlahti 0.59, quay 0.42, from above 0.23. A dot of it is some arithmetic and no lookup, and it is painted only in pictures in which the camera, the wind or the lamps change. **Milliseconds on a card were not measured**, neither here nor on a phone.

## What failed on the way

- Light by the square of the distance alone: right, and too dark to see. Raised to the power of 0.72 it is as a photograph shows it.
- That power for each colour by itself turned the paths grey. It is worked out once now, and the hue stays.
- Slopes for the open sea (0.031): the paths of the harbour ran into a haze. 0.012 keeps them apart.
- Moving the lookup by the whole slope of a wave tore the paths into blotches again from above.

- The first picture of the paths was 512 x 128 from a quarter of the height of the eye on. It filled 16 phone pictures over the harbour, most of it nearer than the lower edge of the screen. It starts at the nearest water in view now.
- The list held 1,600 lamps. 3,986 have open water in the 49 tiles around the station.

## Weak

- The south shore of Töölönlahti stays dark: no lamp in the data stands within 60 m of it.
- Lit walls have no path of their own, only the baked sheen, and on computers the mirror.
- Only lamps in the reach of `streets.js` count, about 1.1 to 2.1 km around the middle of the view.

Compared by eye with photographs from Wikimedia Commons, which are not in the repository: "Bremerhaven, Atlantic Hotel Sail City -- 2024 -- 211732" (CC BY-SA 4.0), "Helsinki by night (15444341938)" (CC BY-SA 2.0), "Vista general del Kremlin, Moscú, Rusia, 2016-10-03, DD 18-19 HDR" (CC BY-SA 4.0).
