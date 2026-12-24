# Trams and buses in the same light as the street
status: review
branch: r5/transit
priority: medium
area: light

Vehicles have a light model of their own (`vehicles.js:631,930,942`) without haze, relighting or bounced light. The same white paint in shade has luminance .640 on a bus, .468 on a car and .499 on a wall, so buses glow in the shade.

Done when: vehicles use `cityLight` and the factors of `airlight`, and the liveries still match their photographs.

Notes: - `airlight` in `look.js` is split into `streetLight` (the grade) and `inAir` (the haze). The arithmetic for everything else is unchanged. Vehicles use both, with `cityLight`, by day. Night keeps its own constants.
- The same white paint on vertical faces in one shaded street, display luminance: tram .58 before and .40 now, bus .45 and .34, car .40, pale plaster beside them .39. The blue cast is gone. In the sun a tram side went from .71 to .81, beside a wall at .79.
- Reflections in the paint dim when the front opposite is in shade (`wallSun`) and show sunlit paving. The glass pass does not do this yet, so panes in a shaded street may still reflect a bright front.
- Failed: carrying the street grade into linear light without a limit washed the green livery out in full sun. The light now rolls off above 1, the paint does not.
- Drawing cost, commit 280c4cef against this, 40 draws per number, three turns each: tram stop by day 3.58 and 3.58 ms, by night 3.13 and 3.17, tram ride 6.08 and 6.23.
- Liveries were compared by eye with the earlier pictures, not measured against photographs.
- Programs with a cabin use 15 of 16 texture units. One more sampler fits, not two.
- Found on the way: vehicle programs did not compile at dusk, because the twilight rewrite in `lit-shader.js` assigned varyings that exist only behind `#ifdef`. Fixed here, with a test.
- Not touched: the white line on suburban trains frays along its lower edge, before this change too. `carriage.js:88-89` overlap by 6 mm in one plane.
