# No light rebuilds for tiles that are out of reach
status: active
priority: medium
area: performance
branch: r6/engine

Every evicted tile calls `invalidateSun()` (`world.js:877`), but evicted tiles are 3,400 m away or more and both light maps reach 1,024 m. Each group costs a full sun map, 16 city renders, 8 sweeps at 2048 squared in one frame and 12 gathers. The field is also solved again after every 128 m of travel at any height.

Done when: eviction beyond the reach of the maps invalidates nothing, sweeps are spread over frames, and a flight at 600 m shows fewer long frames.

Notes: eviction out of reach no longer invalidates (r5/join). Left: spread the sweeps over frames, and solve less often at height.
