# Suburban yards that are not dark at night
status: active
priority: high
area: suburbs
branch: r8/yards

After dark the ground between suburban houses is one dark plane from the kerb to the wall. The lamps over the doors glow (`presentation/yard-models.js`) but light neither lawn nor snow, and nothing shows where a stairwell is. To see it: `?sky=night`, from above at x -3088, z 1711 (Lauttasaari).

Done when: from a bus seat and from 40 m up, in five suburbs at night, with and without snow, the ground in front of the doors is lit, and the views cost at most +2 % against the commit before. `node --test tests/yards.test.js tests/street-irradiance.test.js` checks that the light lies in front of the doors and nowhere else.

Allowed: the light field that exists, no new pass, no new light for each pixel. ARCHITECTURE.md says what is illustrative. Afterwards, each with a hand-in of its own: trees right beside roads and cars on plots, only as far as the photographs support them, and one ride of 4.5 minutes through three suburbs with the memory at its start and end.

Notes: `light-field.js` and `city-light.js` hold the light of the day and rest at night. The field for the night is `lamp-field.js`, which `localLamp()` reads. It already takes lit shop fronts beside the street lamps.

Step 1, night. Done: door lamps and lit stairs in `lamp-field.js`, the same pools in `public/ground` through `bake.js`, windows of the stairs in `facade-engine.js`, and snow that returns the light where the grass below is dark (`world.js`). What failed:

- The field reaches 96 m from the eye. From 40 m up the yards stayed dark until the pools were painted into the ground map as well.
- Painted before the houses, the pools vanished under the shadow that each house has on that map. Painted with `lighter`, they went white on asphalt. They now lie over the paint, like the pools of the street lamps.
- Snow took its light from the brightness of the lawn below it, so the pools did not show from above.
- Solving the field takes 0.4 ms more with 1,200 doors in reach (0.41 to 0.86 ms, busy machine). The doors of a new tile take 1 to 6 ms once, so only one tile is worked out in a frame.
- The cost per picture is not timed. No pass and no texture was added, and one comparison per window plus one `max` per pixel of snow, so it should stay below 1 %.
