# Lamps, trams and cars light the snow and rain that falls through their light
status: active
priority: high
area: graphics
branch: r8/air

Step 2 of `tasks/compute.md`. At night a flake took its light from a map of the nearest lamp, trams and cars lit nothing in the air, and shop windows did not glow in snowfall.

`lamp-air.js` fills one volume along the view, 160 x 96 columns of 64 slices from 0.5 to 120 m, 64 x 64 columns on a phone. For each column the kernel (`lamp-air-wgsl.js`) adds the light of at most 64 street lamps, headlights, tail lamps and lit cars of trams and buses, and of the cells around the eye from `bounce-light.js`, which hold shop windows and lit walls. It writes two volumes: the light at each place, and what has gathered up to there in the thin haze of falling snow or rain. Flakes, drops and their crowns read the first, the last pass reads the second. By day, in dry weather and in places without lamps nothing runs.

Budget: 1.0 ms on the M4 Pro at 2880 x 1800.

Done when: a pair of pictures at Rautatientori in heavy snow at night shows the cone under a lamp, a tram and a car send beams towards the eye, no flake falls through a roof, and the cost is measured before and after.

Notes: The fog of r8/fog (`tasks/fog-and-showers.md` there) marches its own density. It should read the light from this volume and leave out its nearest lamp, so that there is one light in the air and not two.
