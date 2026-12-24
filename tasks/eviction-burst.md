# Quality changes that do not throw the city away
status: review
priority: medium
area: performance
branch: r6/engine

Crossing quality 0.8 moves the eviction limit from 4,600 to 3,400 m, and `detail()` (`world.js:1010-1014`) then drops up to 20 tiles in one call. They load again later. Below 0.8 the moving picture is also shaded at full instead of three quarters per axis, which costs a slow card 45 % more pixels.

Done when: the eviction radius no longer depends on live quality, at most two tiles go per update, and the resolution has no upward step at 0.8.

Notes: eviction no longer follows quality and takes two tiles per update (r5/join). Left: the resolution step at quality 0.8.

Done (engine, r6/engine). Eviction was cured before (r5/join). The passes of the finished picture now stay at every quality, so a moving view keeps its three quarters per axis. Pixels shaded in a moving view at quality 0.84, 0.76, 0.70, 0.62, 0.55, in millions: before 0.77, 1.13, 0.95, 0.75, 0.59, after 0.77, 0.63, 0.54, 0.42, 0.33. Contact shade no longer vanishes when the quality falls.

What did not come true: it is not faster on an M4 Pro. Both versions in turns, lower quartile, on a shared machine: quality 0.76 moving 8.1 before and 7.4 ms after, at rest 7.7 and 8.2, quality 0.62 moving 7.0 and 7.1, at rest 6.9 and 7.2. An earlier run with more load had the new version slower at rest by up to a quarter, with 10 % between the two where they do the same work. This chip is not short of pixels. A card that is, and that has to pay for the passes at rest, was not measured. If one turns out slower, `usesPipeline` in optics.js is the place.
