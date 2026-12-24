# No light rebuilds for tiles that are out of reach
status: review
priority: medium
area: performance
branch: r6/engine

Every evicted tile calls `invalidateSun()` (`world.js:877`), but evicted tiles are 3,400 m away or more and both light maps reach 1,024 m. Each group costs a full sun map, 16 city renders, 8 sweeps at 2048 squared in one frame and 12 gathers. The field is also solved again after every 128 m of travel at any height.

Done when: eviction beyond the reach of the maps invalidates nothing, sweeps are spread over frames, and a flight at 600 m shows fewer long frames.

Notes: eviction out of reach no longer invalidates (r5/join). Left: spread the sweeps over frames, and solve less often at height.

Done (engine, r6/engine). Eviction out of reach was cured before (r5/join). Now the field of city light lies ahead of a view that travels, the eight or so sweeps are spread at two a frame, and stops and benches renew only the sun map, since the field smooths away what is that thin.

Counted on flights of 20 s by day, before and after. Times the field was solved: 600 m high at 60 m/s 10 and 7, 250 m at 40 m/s 16 and 4, 1,800 m at 150 m/s 13 and 9, street at 15 m/s 4 and 1. Most sweeps in one frame: 7 and 2. `tests/city-light.test.js` holds both.

Not shown: fewer long frames at 600 m. Frames with more than 16 ms of script were 2 before and 4 after out of 1,200, on a shared machine, and the time of the graphics card was not measured. The sun map is drawn as often as before (17 times at 600 m). No picture was taken of the edge of the field in flight.
