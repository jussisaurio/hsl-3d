# Bake the soil again and look at the whole city
status: ready
priority: low
area: ground

`node bake-soil.js` no longer gives the stored `props/soil.json`. Baked without any change of the rule at 10105346, 51 of 56 tiles differ. Of the cells that the map leaves open about 14,300 of 380,000 differ. Another 175,000 differ where the map already names the ground, and nobody sees those.

The likely cause, not proven: the baker asks `paintCover()` which ground the map names, and `ground-cover.js` has changed since the last bake (fa6f95be).

The rule for quays (`paveQuays`) was therefore applied to the stored cells and not by a full bake.

Done when: the file is what the baker gives, a list of the largest changed places has been compared with the photographs in `public/ortho`, and wrong ones are repaired in the rule. `public/yards.bin` follows the painted ground and must be baked afterwards.

Notes: bare ground behind the walls 653692302 and 117426265 was judged by eye (`bareWalls`).
