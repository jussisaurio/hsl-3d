# One answer to "may I stand here" for the player and the crowd
status: review
priority: high
area: people
branch: r8/solid

Found by the audit of special cases on 25 December 2026. Trees, lamp posts and the piers of Pasila stop only a passenger who changes buses. The player and the crowd walk through trunks and posts: up to 453 trunks stand inside walking lanes, counted without the building mask. And the player has four mechanisms for "may one walk below this" (openings of tiles, Pasila, passages, station doors), the crowd has only the plain test for a roof, so nobody waits or changes in arcades.

Best after `r8/footing`, which settles the height of the ground in one lookup.

Done when: trunks, posts and piers are published as footprints that player, crowd and waiting people all read, one `ceilingAt(x, z, level)` serves player and crowd, a count over all walking lanes finds no trunk or post in the way of a walker, nobody gets stuck in a walk of ten minutes through eight places, and the time of the crowd on Kaivokatu has not grown by more than 0.05 ms.

Notes:

**What it is now.** `domain/footprints.js` is the one list for player, crowd, waiting people, landings and the film camera. New in it: trunks, lamp posts, traffic lights, wire masts and the piers of Pasila (`trunks.js`, by tile), the stalls of the market, the grill on the square, the memorial and the signs of stops (`addFootprints()`). Benches, bins, tables, columns, cars and scooters were in it before. The lists of their own that the piers, the market and the bus transfer had are gone. `closedAt()` asks the one `ceilingAt()`. The stalls stand on the market at night too, so the lanes through their rows are now empty at night as by day, and longer ways avoid them.

**Counted.**
- `node tools/solid-lanes.js`, offline, 56 tiles, 18,664 lanes, middle and both edges, 1,804 km, 221,000 trunks and posts: people walked through something on 1,658 lanes, now on none. Steering between people is not part of this count, it is part of the next.
- `node tools/solid-check.js`, nine places, 68 s each, 1,707 people: 26 people went through a post or trunk, now nobody. A player who runs about at random and every other time straight at a post was inside something in 88 steps, now in none, and got stuck nowhere (3 km, 10 minutes). The places: Kaivokatu, Esplanadi, Bulevardi, Hakaniemi, Kallio, Kauppatori, Töölö, Pasila, Ruoholahti.

- Crowd on Kaivokatu, quiet Mac, 340 people, each number the mean of 45 s without the slowest twentieth: 0.200 and 0.200 ms before (this branch without the new pieces and with the old lookup), 0.183 and 0.186 with everything new. Trunks and stalls cost 0.02 ms, asking all owners once per cell saves 0.04.
- The first question about a tile sorts its trees: 0.3 ms in the middle of all tiles, up to 3.5 once in the suburbs (Node, not the browser). It was 5.9 while the ground was asked for at the same time.

**What failed.**
- Pieces were only looked for in the tile of the walker, so a post within a step of the seam stopped nobody on the other side. Street furniture had this fault before. Now the neighbours are asked beside the seam.
- The player of the first version of the check stood still: the stage put it back at every frame. Its first "never stuck" was worth nothing.
- A trunk as a square box: people jumped up to 0.54 m from side to side at its corners. A curve with a remembered side was worse (up to 1.2 m), because steering already remembers where somebody was. A round push is enough.
- Every owner asked for every person: 0.072 and 0.080 ms more on a quiet machine, over the limit of 0.05.

**Weak.**
- Where a lane turns within a metre of a post, somebody still slides up to 1 m sideways in one frame: 59 such steps in 30 hours of walking together, 26 before. The detour is measured across the lane, and the lane changes its direction at once.
- Bushes stop nobody. Trees below a bridge stop nobody either, because the crowd above would be stopped too.
- A new tree or stall counts for the crowd within about a second, for the player at once.
- Whether more people wait in arcades than before was not counted.
