# One answer to "may I stand here" for the player and the crowd
status: ready
priority: high
area: people

Found by the audit of special cases on 25 December 2026. Trees, lamp posts and the piers of Pasila stop only a passenger who changes buses. The player and the crowd walk through trunks and posts: up to 453 trunks stand inside walking lanes, counted without the building mask. And the player has four mechanisms for "may one walk below this" (openings of tiles, Pasila, passages, station doors), the crowd has only the plain test for a roof, so nobody waits or changes in arcades.

Best after `r8/footing`, which settles the height of the ground in one lookup.

Done when: trunks, posts and piers are published as footprints that player, crowd and waiting people all read, one `ceilingAt(x, z, level)` serves player and crowd, a count over all walking lanes finds no trunk or post in the way of a walker, nobody gets stuck in a walk of ten minutes through eight places, and the time of the crowd on Kaivokatu has not grown by more than 0.05 ms.

Notes:
