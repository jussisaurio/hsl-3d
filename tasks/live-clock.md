# Steady live rides
status: review
branch: r5/join
priority: medium
area: performance

Live vehicles are placed by `Date.now()` read inside the frame (`feed.js:96-101`), everything else by the frame timestamp. At 14 m/s a variation of 4 ms (assumed, not measured) is 56 mm, a quarter of a step, and a followed vehicle carries the camera with it.

Done when: wall time is derived from the frame timestamp with a slowly corrected offset, and expiry after sleep still works.

Notes: `wall-clock.js`. A simulated callback that runs 0 to 6 ms late moved a vehicle at 14 m/s unevenly by up to 51 mm per frame, now by under 5 mm. The real lateness in a browser is not measured.
