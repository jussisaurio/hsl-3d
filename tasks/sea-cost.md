# The sea at its old price
status: review
priority: high
area: sky
branch: r8/sea-cost

The audit compared the state before all the work (d2bf1d9f) with a4da35bc, everything drawn anew: the coast by day (804,752,30) went from 4.22 to 6.71 ms, the harbour at night from the air (1000,1000,700) from 5.38 to 7.80. Each release looked harmless, the sum is not.

Done when: a table says what each part of the water costs in both views, both views cost at most 15 % more than d2bf1d9f on a quiet machine, before and after pictures by day, with a low sun, at dusk and at night cannot be told apart, all tests pass and all shaders link.

Allowed: `sea-shader.js`, `look.js` and `world.js` (what the ground does under water), their tests, PERFORMANCE.md.

## What was measured

Quiet machine, M-series laptop, 1440 x 900 at density 2, a4da35bc against d2bf1d9f, one page each, 45 s of readings in turns. A part is switched off between two readings with it.

| | Coast by day | Harbour at night from the air |
|---|---|---|
| Whole picture | 3.45 to 5.15 ms | 4.20 to 5.95 ms |
| Ground programs, with the water in them | 0.40 to 0.46 | 1.10 to 1.41 |
| The three passes that collect the sharp picture (temporal.js) | 0 to 1.05 | 0 to 0.99 |
| In no program at all: script, draws, ends of passes | 1.34 to 2.95 | 1.21 to 2.25 |

So the water is not what got dearer at the coast. All of it together costs 0.17 ms there, because only 7 % of that picture is water. Over the harbour it is 41 % and 1.08 ms.

Parts of the water, ms saved without them, coast and harbour. About 0.03 is noise: lamp paths 0.01 and 0.19, clouds and sky mirrored 0.05 and 0.16, mirrored shore 0.04 and 0.13, swell and chop 0.04 and 0.12, wake 0.03 and 0.05, ground under water 0.02 and 0.04. Squalls, windrows, second waves, shelter, glitter, foam, shore glow, bottom and cloud shadows: 0.04 or less each.

## What was done

- The waterfront (quays, bridges, shores) was 538 parts with a level of detail each. They are 13 meshes now, joined in the worker, and one call draws the visible parts of each. 17.9 MB of buffers in all, 20 ms in the worker.
- The mirrored sky with its clouds is painted five times a second into 512 x 256 pixels (1 MB), day on the left, night on the right. Each pixel of water needs one lookup instead of the sky's gradients, halo and cloud map.
- From high up two long lookups for the lamp paths do for four.

## What failed on the way

- The first claim, that the new version draws 2.7 times the pixels, was wrong: that is the size of the canvas. Both draw the sea with the same number.
- Timing the parts on a busy machine gave nonsense, lamp paths "cost" 13 % by day.
- The joined waterfront lost the shadows of its bollards: the sun's camera chose the levels of detail anew, from its own distance. Levels are now chosen only for the viewer's eye, and the sun and the mirror use the same ones. A test holds it.
- A part without a lighter copy flickered at the edge of its range until it got the same slack as the others.

## Where it stands

Quiet machine, the versions in turns in one run, 72 and 58 rounds, whole picture in ms and against 24 December. "Before" is r5/join at 2be76b4b, "after" is ccdceaf6.

| | Coast by day | Harbour at night from the air |
|---|---|---|
| 24 December (d2bf1d9f) | 2.21 | 2.93 |
| Before | 3.48, +57 % | 4.28, +46 % |
| After | 3.42, +55 % | 4.06, +39 % |
| After, without collecting (`?no-upscale`) | 2.45, +11 % | 3.04, +4 % |
| Script alone, before to after | 0.70 to 0.56 | 0.57 to 0.47 |
| Draws, before to after | 169 to 137 | 159 to 146 |

The goal of 15 % is **not met** as the app runs. What is left is almost all in the three passes of temporal.js that collect the sharp picture: 0.97 ms at the coast, 1.02 over the harbour. They are not part of the sea.

Not built, because the timing gave no reason: shore distance, depth, foam and glow in a baked texture (0.04 ms or less each), wave normals as tiles (0.04 at the coast, 0.12 over the harbour), water as a mesh of its own (the audit found the street only 1 % dearer).

Weak: from the air at night the lamp patches near the terminals are slightly paler than before. The mirrored sky moves in steps of 200 ms, which I could not see. Only this laptop was timed, no phone.
