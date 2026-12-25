# No hole in the city when a tile fails to load
status: ready
priority: high
area: engine

Twice a whole tile was missing: the houses across Kaivokatu, the kiosk and the metro entrance. View `156.9,501.4,146.1,0.0116,-2.499` at `2026-12-25T15:40` with snow, build 155e7143 (r8/squares with cfa0f4c2 inside). The page reported "Tile unavailable". Eleven other visits to the same place and hour had the tile, on five builds: two more on 155e7143, six on aa5903a5, one each on cfa0f4c2, live ddf5bd2a and 3ecfbc2d.

Known:
- Every failure of a tile ends in `failed()` in `infrastructure/tile-scheduler.js`. The tile was asked for again after 30 s. Since 713f93e4 it is after 2, 8 and then 30 s, so a hole should close sooner. That is tested offline only.
- `detail()` in `world.js` renews the plan on a schedule, also in a still view, so the second attempt does come. Read in the code, not seen in the browser.
- One late file is enough: map, survey sheets and night ground of a tile succeed or fail together in `tile.worker.js`.

Not known: the error itself. `tools/stage.js` replaced it with a hint about `--network`. Since 713f93e4 it prints the real text.

Guess: a file or the worker ran into its limit (12 s for the map, 15 s for the ground, 30 s of silence) while several pages rendered at once. Against it: nobody has seen the message. Five visits one after the other on aa5903a5 all had the tile.

Done when: the message of a real failure is known, its cause is repaired or shown to be only a busy machine, and a browser check that makes one file of a tile fail once sees the houses stand within 10 s.

Notes: the next step was to open the view 24 times with three pages at once on 155e7143 and to print the message. It was cancelled before it ran.
