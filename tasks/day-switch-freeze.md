# Switching between night and day without a freeze
status: review
priority: critical
area: performance
branch: r4/day-switch

Reported by the owner on the live site: pressing Day while the map shows Night froze it for several seconds.

Done when: with a cold shader cache no frame takes longer than 50 ms from the click until the day picture has settled, in both directions, on the desktop and compact profiles. The first switch may take a second or two longer to complete if the picture keeps moving. A tool in `tools/` measures it so that it stays fixed.

Cause, measured with `node tools/long-frames.js --night --cold --scenes=open,rest,day,night`: one frame of 2,383 ms, 4.3 s of late frames in all. The press (already the pointer over the button) handed the driver about 60 programs for a dusk at once, and any question about one program waits for all of them. After that the day's own programs stalled the map for 50 to 870 ms each: the shadow map (asked for in the very frame that needed it), the height map, and the ground program for distant views.

After, on a quiet machine with every shader changed, longest frame from the press until 14 s later:

| View | Night to day | Day to night | Day shows after |
| --- | ---: | ---: | ---: |
| Desktop, on foot | 17 ms | 17 ms | 1.5 s |
| Desktop, above the roofs | 17 ms | 17 ms | 1.5 s |
| Desktop, high up | 17 ms | 17 ms | 1.5 s |
| Compact, on foot, two runs | 33 and 50 ms | 17 ms | 1.6 s |
| Compact, above the roofs | 33 ms | 33 ms | 1.6 s |
| Compact, high up | 17 ms | 17 ms | 1.5 s |
| Desktop visit that opens by day | 17 ms | 17 ms | 0.8 s |

Notes:
- Building the set for dusk one by one still costs 80 to 220 ms for each pipeline, so no order of work keeps a sunrise within 50 ms on a first visit. The switch dissolves between the two pictures on screen instead. The sun still rises and sets where that set exists already: when the visit began in twilight, or after the clock's dial or the live sky had it built.
- `?sky=` and image checks keep the exact light at once.
- The ground program for distant views saves 0.1 to 0.2 ms a frame and costs two frames of about 110 ms. A visit that changes from night to day goes without it.
- Failed: a first version of the street scene in the tool used plain wheel steps, which pan. Its clean result was worthless. Look at the pictures (`--shots=`).
- Failed: preparing at the idle frame rate. It took up to 3.8 s until the day showed.
- The compact row above the roofs first showed 300 ms on the way to night. That frame ended before the press: the profiler was starting on a page throttled four times. The tool now counts from the press.
- Still weak: after a switch out of twilight the settled programs are built while the map rests, and a pipeline of theirs can hold up one frame (117 ms seen once). The clock's dial builds the dusk set the same way.
- Compact on foot has no room to spare: a run beside other work showed 67 ms, 0.16 s after the press, on the main thread at a quarter of its speed. Not traced further.
- Not measured: a real phone, the size of the startup code, and a cold switch that starts in twilight.
