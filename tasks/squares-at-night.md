# Squares that glow at night
status: review
priority: high
area: streets
branch: r8/squares

After dark the open squares are the darkest part of the centre, although in reality they are lit all night. Lamps stand only along carriageways, so Rautatientori, Senaatintori, Kauppatori, Hakaniemi, Narinkkatori, Kansalaistori, pedestrian streets and platforms have none. Station square, view `156.9,501.4,146.1,0.0116,-2.499` at `2026-09-18T21:20`: our paving measures 28 39 54, a photograph from the same place 144 102 59 (critic, #1443). The exposure differs, but blue against orange does not come from the exposure.

Done when: `node --test tests/squares.test.js` passes (every lamp stands on mapped ground and clear of tracks, crossings, trees, stops, monuments and stalls, and the pools near the eye have the shape of those on the ground maps), the paving in the view above is warm (more red than blue) in September and in snow at `2026-12-25T15:40`, streets away from squares keep their picture, and street, rooftop and aerial at night cost at most +2 % against the commit before.

Allowed: the lamp field and the night maps that exist, no new pass, no new light for each pixel, no new texture. ARCHITECTURE.md says what is illustrative.

Notes:

What failed on the way:
- Pools painted as colour over the night map had hard edges and looked like separate discs. The shader reads the map through `lit * smoothstep(.20, .62, lit.r)`, so thin light vanishes. `square-glow.js` now adds light with the inverse of that curve.
- The station forecourt stayed dark at the foot of a mast. Its paving in `world.js`, that of the pavement beside the bus station and that of the market have colours of their own and ignored the night map. They read it now.
- The full strength of the pools in the lamp field, on top of the map, made paving near the eye 200 152 112 and put a haze over the sky (8 14 31 became 30 30 45). The field now adds `nearShare` = 0.32 of them.
- In snow the joints of the lit forecourt shone through the snow, and from above the snow took hardly any light. Snow now gets an even light from the paving and the pools of the map directly.
- `buckets().near` looks only one cell of 16 m around, too little for the distance between lamps. The bake compares with every lamp instead.
- The lamps are 14 kB in the packed tiles and broke the limit of 2.5 MB in `tests/tile-package.test.js`, which had 4 kB left. The limit stays: lamps of streets and squares now travel as bytes like the trees, without loss, and all tiles together are 45 kB smaller than with text.

- A merge of the new lamp view was clean as text and still broke `streets.js`: both sides had a `standing`. Run the lamp tests after every merge.

Measured:
- Paving in the view of the critic, 2026-09-18T21:20: near 26 37 52 before, 153 119 94 after, far 32 41 55 before, 109 89 76 after. The photograph has 144 102 59. The square from above (`230,430,170,.75,.6`): 19 25 34 before, 106 79 57 after.
- Time at night, 2880 x 1800, quiet machine, cfa0f4c2 against 155e7143: street -2.9 % +- 4.0, rooftop +0.5 % +- 0.2 (0.02 ms), aerial -0.2 % +- 0.4, on Rautatientori +0.6 % +- 0.3 (0.02 ms). Three more draws and about 95,000 more triangles in every view, also from 1,800 m.
- Placing the lit ground floors takes 26 to 36 ms more in the worker of the station tile, and nothing in a frame.

Open:
- The view of the critic at `2026-12-25T15:40` with snow has no valid picture of the last code: the tile was missing in it (`missing-tile.md`). An older state measured 183 150 119. From above the pools show in the snow. So this point of "Done when" is not proven.
- Lamps beyond the reach of the eye are still drawn. `mastRange` in `masts.js` is not used yet and could drop them from the aerial view.
- Snow close to a mast at 22:00 is bright, 215 174 135.
- The final `tools/link-check.js` (dba2a4bd) and the suite after its last change to two tool files have not run.
- The large dark ground east of Hakaniemi (view `1000,-560,140,.35,.4`) has no class in the vector tile, so the rule puts no lamps there.
- `litFront` is still drawn with the white light and the shelves of a shop. Two small changes in `facade-engine.js` are asked of polish (forum #1580).
