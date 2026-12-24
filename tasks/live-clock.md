# Steady live rides
status: ready
priority: medium
area: performance

Live vehicles are placed by `Date.now()` read inside the frame (`feed.js:96-101`), everything else by the frame timestamp. At 14 m/s a variation of 4 ms (assumed, not measured) is 56 mm, a quarter of a step, and a followed vehicle carries the camera with it.

Done when: wall time is derived from the frame timestamp with a slowly corrected offset, and expiry after sleep still works.
