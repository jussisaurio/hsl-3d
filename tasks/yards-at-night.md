# Suburban yards that are not dark at night
status: review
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

Step 2, trees beside roads and cars on plots. Nothing was added, because the photographs in `public/ortho` do not carry it:

- Roads are masked with a soft edge. Of the ground up to 2 m from a road 2 to 6 % can be seen, at 2 to 3 m 56 %, beyond that about 90 % (9,000 sample places in each of the 34 tiles). `bake-yards.js` already takes every crown it can tell in the visible part. The city's tree register has 985 larger trees within 2 m of a road there, and they are planted.
- Cars can be seen on open car parks, at 2.5 pixels to the metre. A search for patches of 4.5 by 1.8 m with clear asphalt on both sides, three or more in a row, was tried in two versions. The strict one finds 203 cars in 34 tiles. On the one car park checked by eye it found 13 of about 35 and nothing false. The loose one finds 718, but only about 19 of 48 places checked by eye hold cars. The others are shadows of halls, boats on land and playgrounds.
- Single cars in front of houses lie in shade or under the mask and cannot be told from bushes.
- What would help: the unmasked photographs, which `bake-ortho.js` downloads from the city, at 5 cm to the pixel. Mapped outlines of car parks would do for illustrative rows, but `public/tiles` has only points.

Step 3, the ride. 78 s each along a bus line in Munkkiniemi, Lauttasaari and Niemenmäki at 12 m/s, snowy night, 1440x900, development server of d256c075, quiet machine, no network, 274 s in all:

- The middle picture took 16.7 ms and 99 % at most 18.8 ms. One pause of 239 ms, in Lauttasaari. It came back in both later runs (288 and 180 ms), the last of them with the door lamps switched off, so those are not the cause. The cause is not known.
- Memory at the start and back at the same place: heap 334 and 399 MB, buffers in the scene 92 and 97 MB, geometries 151 and 331, textures 117 and 162. That is the first visit filling the caches: a separate run round the same three places had 366 MB after the first lap and 367 MB after the second, with the same 328 geometries and 160 textures.

Open: the limit of +2 % at night has not been measured. The view to time is `-3088,1711,95,.45,1.76` at night with snow, against 1f1d1bff.
