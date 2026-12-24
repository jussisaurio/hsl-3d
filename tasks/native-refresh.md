# Motion at the screen's own refresh rate
status: review
branch: r5/join
priority: high
area: performance

`pacing.js` `cadence.rate` never returns more than 60, so a 120 Hz screen shows every picture twice. At 90 Hz the intervals alternate 11 and 22 ms, at 144 Hz 14 and 21 ms.

Done when: moving views follow the refresh rate or an even divisor of it where the measured GPU time has room, intervals are even at 60 to 165 Hz in the simulation, and the ride and pan profiles have no more missed frames than before.

Notes: Competes with `sharper-city` for the same GPU time. Measure both together.

On r5/join: moving views on a computer take every refresh, up to 120 Hz and beyond, and fall back for a minute when the card misses. Phones stay near 60.
