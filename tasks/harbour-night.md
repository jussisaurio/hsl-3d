# The harbour at night from the air, clouds on the open sea, wakes and pontoons
status: review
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

Allowed: `sea-shader.js`, `sea-wind.js`, `lamp-paths.js`, `lamp-field.js` and the lookups of its map, `reflection.js`, `shoal.js`, `harbor.js`, the call of the lamps in `streets.js`, the sea and the backdrop in `world.js`, the painting of water and decks in the tile worker and its bakes (`bake.js`, `region.js`, `street-raster.js`, `shore-glow.js`, `bake-piers.js` and the maps they write), `domain/pier-area.js`, their tests, HARBOR.md.

## Result
1. The lamps of all bundled tiles light the water in front of them, baked into the green channel of the night maps by `shore-glow.js`: no lookup, no seams, houses stop the light. From high up three wide lookups gather whole quarters into long soft reflections. The night sea mirrors clouds, sky and moon.
2. The backdrop beyond the street tiles mirrors the clouds with the same function as the harbour.
3. The wake: arms of feathered crests, waves across the track, a race of torn foam that thins astern, a smooth pale lane. The foam stays where it is in the water. All simulated.
4. Both faults were one: `street-raster.js` drew the outline of every pier polygon on the water. The two bands off Katajanokka were the outline of the sea pool, which had no deck because `bake-harbor.py` leaves out relations. `bake-piers.js` takes such piers from the bundled vector tiles, 22 in all: the pool with its three basins and gangways, and the jetties off Eira. Where every pier has a deck (`domain/pier-area.js`) none is painted.

## What failed
- The first glow was saturated and looked like sand near the eye. It now fades towards the eye by distance, not by pixel size, which left the near basins dark.
- Long lookups for reflections under a threshold of brightness found nothing, warmth (red less blue) did.
- The first race of foam looked like a sheet of ice.
- Rounding the older decks to 10 cm to stay under the size limit of `harbor.json` saved too little, and more would have moved the simulated boats.

- The release of 05:06 with points 1 and 2 cost 8 % more at night over the harbour (forum #1139), the limit was 2 %. Not known how much of it is the water. From high up three round lookups now replace four long ones and the last two of the near ones, for nearly the same picture. This is not timed yet: view 1000,1000,700,.5,-2.6 at night, clear, against 026b46cb.

## Weak or open
- The limit of `harbor.json` went from 49,000 to 53,000 bytes in `tests/harbor.test.js` and PERFORMANCE.md, for the 22 piers. The digest of the harbour geometry in the same test is new for the same reason.
- About 40 more simulated winter boats lie at the new jetties (440 instead of 399 before the check of the depth), none at the pool.
- Outside the area in `domain/pier-area.js` piers are still painted.
- Suburbs outside the bundled tiles have no glow.
- The deck view of the ferry is fixed forwards, so a passenger sees the arms but cannot turn to the race.
- `bake.js` and `region.js` must run again after a merge with a branch that also baked the night maps, such as r8/yards.
- Times are measured by the coordinating session. Phones, rain and snow with the new night water were not looked at.
