# Bare yards, roof blades and cuts at tile edges
status: review
priority: high
area: suburbs
branch: r6/yards

With real heights the suburbs stand up, and the ground between them now looks the poorest: bare beige around every house, without grass, paths or trees (camera -3700,-2450,420,.5,.5). Critic also found, 24 December: pieces of roof that stab through house fronts, one on the recorded tram 7 ride and one above the Ateneum (forum topic #261), and lane markings, cracks and asphalt tone cut off with a ruler where two tiles meet in Töölö (#264).

Done when: ground outside the centre shows what the data in the repository knows about it, and where nothing is known a quiet, plausible surface that claims nothing; no roof point lies outside its footprint by more than its eaves, checked over all tiles; markings and tone run on across tile edges.

Roof blades. Tram 7: the survey closes the cut corner of a house with a leaning piece that points down (9327-4742-0, triangle 18536). The older rule for such cracks began at 5 m of height. The new one has no height: a steep piece that ends in a point between two walls is wall. 738 pieces. Ateneum: our own model, whose roofs ended open. They now have the hips and gables of the survey, and the east wing its true length. `tests/roof-blades.test.js` checks both kinds over all tiles.

Yards. No download was needed: `bake-soil.js` reads the ground from the orthophotos in the repository, see PAVING.md. The page had slabs and asphalt where 60 % of the ground outside the centre is green.

Tile edges. Every tile counted the metres of a street from its own start. `runOn` takes them from the crossing point. Checked on more than 1,300 pairs in the bundle, to within 11 cm.

Tried and dropped: cells of 4 m and a fourth kind for deep shade (2.5 KB per tile, over the limit of the tile package). Guessed lawns in closed yards where the photograph shows hard ground.

Weak: 6 % of the streets run the other way in the next tile. Dashes still meet there, but the pattern is mirrored. Drives, terraces, hedges and paths in gardens are missing, because no source in the repository names them. 147 flatter pieces between two walls (41 to 53 degrees) are still roof.
