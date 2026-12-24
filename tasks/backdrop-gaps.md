# Ground all the way to the haze
status: active
branch: r6/horizon
priority: medium
area: city

A 9.7 km backdrop patch loads when its centre is within 9,000 m + 1.6 x the camera distance (`regional-backdrop.js:176-190`), although its edge can be much closer. Calculated first gap at 150 m: Kalasatama 4.2 km, Pasila 4.4, Lauttasaari 4.6. 53 % of 832 targets have one within 5 km. Fresh starts and deep links only.

Done when: distance is measured to the nearest edge of the patch and the calculation finds no gap inside the haze.
