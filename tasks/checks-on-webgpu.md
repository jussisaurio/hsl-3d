# Five release checks that can judge a WebGPU picture again
status: ready
priority: high
area: tooling

Since WebGPU is the default (0aa38588, 25 December 2026) `tools/release-steps.js` leaves out `color-check.js` with `--station`, `--landmarks`, `--signals` and `--harbor`, and `overview-ride-check.js`. They held the switch up, and what they guard is not checked in a release until they are back.

- `color-check.js` compares two pictures of one moment, 0 bytes may differ. With WebGPU the pixels arrive later and the check waits between them. 29,703, 6,634 and 80,457 of 778,800 bytes differed for the station, the landmarks and the signals. Not proven, but likely: the city moves on in between, since only the clock stands still. The geometry these checks guard was the same as in 50b9ca8b, where they passed with WebGL. `--harbor` did not get its turn.
- `overview-ride-check.js` waits 30 s in vain for the first paint of the regional map in the background (line 51). By hand the map of the same build opens, with roads, lines and vehicles. Whether it still warms up on its own is open: that would be a slower first opening for visitors.

Done when: all five are back in `tools/release-steps.js`, pass three times in a row on the live version, and `color-check.js` fails when one colour of a palette is changed by hand.
