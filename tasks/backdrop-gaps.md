# Ground all the way to the haze
status: review
branch: r6/horizon
priority: medium
area: city

A 9.7 km backdrop patch loads when its centre is within 9,000 m + 1.6 x the camera distance (`regional-backdrop.js:176-190`), although its edge can be much closer. Calculated first gap at 150 m: Kalasatama 4.2 km, Pasila 4.4, Lauttasaari 4.6. 53 % of 832 targets have one within 5 km. Fresh starts and deep links only.

Done when: distance is measured to the nearest edge of the patch and the calculation finds no gap inside the haze.

Notes:
- A patch now counts by its nearest edge, seen from the camera, against the distance where the haze of `look.js` closes: 9.4 km, or twice the height of the camera. `tests/regional-backdrop.test.js` looks from a grid over the whole city at 30, 600 and 5,000 m and finds every patch in place. It also fails when the haze formula changes.
- What it looked like: a dent in the horizon with a hard edge, by up to 39 of 255. Best seen at x -3900, z 900, 1,500 m away, yaw 1.89. From the street the houses hide it.
- Far patches wait until the streets around stand and the programs of the first minute are built (20 s at most), then come one every 0.2 s. Beyond 3.5 km they are decoded at 512 instead of 1,024 pixels and grow when the camera comes near. No difference was visible in the pictures.
- Memory of the photos with their bitmaps: Kalasatama 20 to 37 MB, station 39 to 49 MB, Lauttasaari 39 to 37 MB.
- Drawing: street and rooftop unchanged, from 600 to 1,500 m up to 0.08 ms more (4 to 6 %).
- The first seconds, compact profile with cold shaders, three runs each on a quiet machine: the title leaves after 2.48 to 2.66 s before and 2.47 to 2.78 s now, late time 3.1 s both. Desktop, two runs each: 1.96 and 2.04 s before, 1.99 and 2.34 s after, measured before the last change. A first version that waited for the streets only cost the compact title 0.35 s, because the title waits for each new material in view.
- The last far patch is asked for about 5 s after opening on desktop and 7 s on compact, over a local connection. Until then the horizon has its old gap.
