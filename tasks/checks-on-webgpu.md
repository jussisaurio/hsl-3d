# Five release checks that can judge a WebGPU picture again
status: review
priority: high
area: tooling
branch: r8/release-checks

Since WebGPU is the default (0aa38588, 25 December 2026) `tools/release-steps.js` leaves out `color-check.js` with `--station`, `--landmarks`, `--signals` and `--harbor`, and `overview-ride-check.js`. They held the switch up, and what they guard is not checked in a release until they are back.

- `color-check.js` compares two pictures of one moment, 0 bytes may differ. With WebGPU the pixels arrive later and the check waits between them. 29,703, 6,634 and 80,457 of 778,800 bytes differed for the station, the landmarks and the signals. Not proven, but likely: the city moves on in between, since only the clock stands still. The geometry these checks guard was the same as in 50b9ca8b, where they passed with WebGL. `--harbor` did not get its turn.
- `overview-ride-check.js` waits 30 s in vain for the first paint of the regional map in the background (line 51). By hand the map of the same build opens, with roads, lines and vehicles. Whether it still warms up on its own is open: that would be a slower first opening for visitors.

Done when: all five are back in `tools/release-steps.js`, pass three times in a row on the live version, and `color-check.js` fails when one colour of a palette is changed by hand.

## Done on 26 December 2026

All five are back in `tools/release-steps.js`, with `tools/phone-budget-check.js` beside them. Each passed three rounds in a row on a build with the city of 423aa12b, in Chrome for Testing on the Mac, while others worked on the machine: `--station` 17 to 27 s, the other three groups together 22 to 32 s, the ride 13 to 18 s, the budget 30 to 42 s. With `--break`, colours a tenth brighter in the page, every view fails.

- **Why the bytes differed.** Not proven to be one thing. The check now stops the frames of the page while it reads, waits until no pipeline is missing and nothing new has come for two seconds, and takes a second picture of the same moment, which must be equal to the byte.
- **The ride.** The regional map does warm up by itself, after about 24 s in a full build. The check waited 30 s, too little on a busy machine. It waits 90 s now.
- **The harbour** found nothing to compare after the waterfront began to choose its parts in each picture: it made itself visible again. The check hides by layer now.
- **Signals** are the one group that may differ, by at most 8 steps in fewer than 5 % of their bytes (42 to 46 bytes, 3 to 6 steps were seen). Without an index the card rounds a few edges the other way.

What failed on the way and what is weak:

- The budget check once waited 140 s for a request whose end the browser never told. One request no longer counts after 15 s, and its address is printed. The same guard is in the colour check.
- An early run of `westtracks` by day differed in 91 bytes. It was not seen again and has no explanation.
- The budget limits stand 6 % above the highest of three counts, memory 8 %, bytes sent 12 %. Triangles in the street differ by up to 3.5 % from run to run, because the traffic is not quite the same.
- The budget knows Chrome on a Mac. It counts work, it does not say how long an iPhone takes for it.
