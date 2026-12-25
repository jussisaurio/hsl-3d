# The harbour at night from the air, clouds on the open sea, wakes and pontoons
status: active
priority: high
area: water
branch: r8/sea

From 340 m and in the opening view the sea is black at night, only the basin at the market hall glows. Beyond the street tiles the sea mirrors a sky without clouds. The wake of the ferry was never looked at. The painted ground reaches out from under the pontoons of the market and draws two dark bands in the water off Katajanokka (view 960,860,60,.06,1.9).

Done when: before and after pictures show
1. at night from 340 m and in the opening view the glow of the lit shore on the water near it, long soft reflections of quarters of lamps, moon and sky on the open sea, from maps that exist already, without a new pass and for at most 2 % more time at night from the air,
2. clouds mirrored on the open sea beyond the street tiles, without an edge where the tiles end,
3. the wake of the sailing ferry (`?crossing=day`) from its deck and from the air,
4. no painted ground around the pontoons of the market and no dark bands off Katajanokka.
All tests pass and all shaders link after each step, each step is handed in by itself, the coordinating session does the timing.

Allowed: `sea-shader.js`, `sea-wind.js`, `lamp-paths.js`, `lamp-field.js` and the lookups of its map, `reflection.js`, `shoal.js`, `harbor.js`, the call of the lamps in `streets.js`, the sea and the backdrop in `world.js`, the painting of water and decks in the tile worker.
