# Quality changes that do not throw the city away
status: active
priority: medium
area: performance
branch: r6/engine

Crossing quality 0.8 moves the eviction limit from 4,600 to 3,400 m, and `detail()` (`world.js:1010-1014`) then drops up to 20 tiles in one call. They load again later. Below 0.8 the moving picture is also shaded at full instead of three quarters per axis, which costs a slow card 45 % more pixels.

Done when: the eviction radius no longer depends on live quality, at most two tiles go per update, and the resolution has no upward step at 0.8.

Notes: eviction no longer follows quality and takes two tiles per update (r5/join). Left: the resolution step at quality 0.8.
