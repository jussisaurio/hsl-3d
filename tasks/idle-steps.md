# Traffic that glides in views at rest
status: active
priority: medium
area: performance
branch: r6/engine

`pacing.js:79-85` draws a view at rest at 30 FPS from 110 m and at 12 FPS from 500 m, so vehicles step. Measured: 30.0 and 12.0 drawn frames a second. The aerial cache makes most of those frames cheap (median 2.0 ms GPU), a full redraw costs about 16 ms.

Done when: vehicles in rooftop and aerial views move at 60 FPS while the scenery comes from the cache, and the energy profile stays close to what it was.
