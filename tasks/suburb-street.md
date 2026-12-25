# A suburb without a pause, without blue trees, and worth standing in
status: review
priority: high
area: suburbs
branch: r8/yards

1. On a ride through Lauttasaari (`tasks/yards-at-night.md`, step 3) one picture takes 180 to 288 ms. It came back in all three runs, also with the door lamps switched off.
2. Spruces and pines glow blue on snowy nights: `?sky=night&snow`, from above at x -4513, z 672.
3. Nobody has looked at the yards from the ground by day and at dusk, apart from the five places of `suburb-life.md`.

Done when: a trace names what the pause is, and three runs of the same ride have no picture over 50 ms there. Conifers on a snowy night are no bluer than the snow on the ground beside them. Five yards that were not looked at before are listed with what looks cheap, and the worst faults are repaired, with pictures before and after by day and at dusk.

Allowed: the files of the yards and whatever the trace points at. The tree shader belongs to aerial and is only touched after asking. No download, nothing invented about the real place.

Notes:

**1. The pause.** A trace shows the page idle and the graphics process busy for 300 ms in one flush. A log of all WebGL calls names the cause: 0.5 s before, the tile of the West Harbour comes into range, across the water from Lauttasaari. It was the only one with the define `PORT_APRON`, so the driver had to build a second copy of the whole ground program (87,000 characters) for 25 lines of paving. They are now a branch on a uniform in the program that all tiles share, and a test in `terminal-frame.test.js` keeps it so.

The same ride, 14 s at 60 m/s, longest picture in Lauttasaari:

| | night with snow | day |
| --- | --- | --- |
| before | 261, 412 and 60 ms | 60 ms |
| after | 21.9, 21.5 and 21.0 ms | 23.8 ms |

Not repaired, reported to engine (forum #1358): in Munkkiniemi one picture takes 60 to 100 ms in five of six night rides, with the old code (21, 89 and 100 ms) as with the new one (78, 70 and 60 ms). It falls on the first draw of the wall program of `municipal.js`. The ride begins with a jump of 4 km, after which no municipal tile is left and Three deletes that program. The frame of the terminal (`terminal-frame.js`) also has a program of its own. It is first drawn within 730 m, where this ride does not go.

**2. The blue conifers** are repaired by aerial. Cause: `expose()` in `vegetation.js` lights white snow at night with the blue meant for dark leaves.

**3. Five yards from the ground** (x, z, yaw at distance 18, elevation .08): 3613,-969,4.71; 600,-3481,4.71; -829,-2805,.79; 4744,213,2.36; -2303,-3323,4.71. What looks cheap, worst first:

1. A hedge is a shiny green tarpaulin with a seam every two metres and spikes on top. Repaired: single leaves in the shader of the street kit, bare twigs in winter.
2. Blades of grass lie on asphalt and paving, up to a metre from the lawn, in three of the five. Repaired in `meadow.js`: the map is soft at the edges, and the threshold let tufts stand far beyond them. A few still lie on the asphalt in Kaisaniemi (330,-200), where map and street geometry disagree by more than that.
3. Closed walls of timber houses and sheds are a blur of rain streaks. Repaired in `wall-layout.js`: they keep their boards.
4. A door roof hangs in the air. Houses of the register overlap, and the wall of one hides the door of another. Repaired in `bake-yards.js`: 83 of 15,456 roofs are gone. The path to such a door still ends at a wall or a window.
5. Not repaired: rows of windows that nothing distinguishes, lawns without a worn path, flagpoles a little too thick.

The cost of the leaves, of the boards and of the uniform branch is not measured. The night pictures of `bake.js` still hold the light of the 83 doors, until the next bake.
