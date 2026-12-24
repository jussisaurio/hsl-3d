# Bare yards, roof blades and cuts at tile edges
status: review
priority: high
area: suburbs
branch: r6/yards

With real heights the suburbs stand up, and the ground between them now looks the poorest: bare beige around every house, without grass, paths or trees (camera -3700,-2450,420,.5,.5). Critic also found, 24 December: pieces of roof that stab through house fronts, one on the recorded tram 7 ride and one above the Ateneum (forum topic #261), and lane markings, cracks and asphalt tone cut off with a ruler where two tiles meet in Töölö (#264).

Done when: ground outside the centre shows what the data in the repository knows about it, and where nothing is known a quiet, plausible surface that claims nothing; no roof point lies outside its footprint by more than its eaves, checked over all tiles; markings and tone run on across tile edges.

Roof blades. Tram 7: the survey closes the cut corner of a house with a leaning piece that points down (9327-4742-0, triangle 18536). The older rule for such cracks began at 5 m of height. The new one has no height: a steep piece that ends in a point between two walls is wall. 738 pieces. Ateneum: our own model, whose roofs ended open. They now have the hips and gables of the survey, and the east wing its true length. `tests/roof-blades.test.js` checks both kinds over all tiles.

Yards. No download was needed: `bake-soil.js` reads the ground from the orthophotos in the repository, see PAVING.md. The page had slabs and asphalt where 60 % of the ground outside the centre is green.

Tile edges. The cut in the critic's picture (#264) lies 280 m from the nearest edge. It is a junction, whose plain asphalt covers the markings and ended in the middle of a dash. The map also cuts streets where a property changes (3,698 places), and every piece and every tile counted its metres from zero. `street-lines.js` joins the pieces and lets junctions and tile edges fall on a seam between two dashes. Of 3,051 junction ends with lane lines 1,139 cut a dash before and 277 do now. At the tile edges all lane lines meet. The area of the strips changed by 0.01 %, the fingerprint in `tests/tile-bounds.test.js` by the mitres at joined pieces.

Tried and dropped: cells of 4 m and a fourth kind for deep shade (2.5 KB per tile, over the limit of the tile package). Guessed lawns in closed yards where the photograph shows hard ground.

Not measured: the time per drawing. The coordinator times every merge (#404).

Weak: 277 junction ends still cut a dash, mostly on stretches under 22 m or between a junction and a tile edge. The tone of the asphalt changes at a tile edge, as at any seam. Drives, terraces, hedges and paths in gardens are missing, because no source in the repository names them. 147 flatter pieces between two walls (41 to 53 degrees) are still roof.
