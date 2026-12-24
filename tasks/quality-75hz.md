# Full quality on 70, 72 and 75 Hz screens
status: review
branch: r5/join
priority: critical
area: performance

The 60 FPS limiter draws 60 of 75 refreshes, so a quarter of the intervals are 26.7 ms. `pacing.js` counts every interval over 25 ms as a missed frame. Running the real module with perfect timing at 70, 72 and 75 Hz takes quality from 1.00 to 0.55 in 5.2 s, and it never recovers: 30 % of the pixels, no effects, a shorter radius. 50, 60, 90, 100, 120, 144 and 165 Hz keep 1.00. Simulated, not yet seen on a real screen.

Done when: `tests/pacing.test.js` runs ten refresh rates with perfect timing and quality stays at its ceiling, while a real overload still lowers it.

Notes: simulated with the real module from 50 to 240 Hz, moving and at rest, with and without overload. Not seen on a real 75 or 120 Hz screen yet.
