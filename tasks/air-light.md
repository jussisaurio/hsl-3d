# Sunbeams and lamp glow in the haze
status: active
priority: high
area: light
branch: radiance

A quarter-resolution pass marches from the eye to the scene and adds what haze scatters: sunlight between roofs, and street lamps at night (`air.js`).

Done when: tests pass, the cost is measured by day and night, and it is live.

Notes: tests/temporal.test.js fails on this branch. One of six pictures once showed the scene tiled in the lower left; four repeats were fine. Find out why before release.
