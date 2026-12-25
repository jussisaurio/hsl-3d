# Walls, windows and snow light the street around the eye
status: review
priority: high
area: graphics
branch: r8/compute

Until now light bounced by day only, and every wall was grey: a red brick house and a white one lit the street alike. At night nothing came back from a lit shop window, a lamp or the snow.

`bounce-light.js` keeps a memory of the light around the eye, 192 x 192 x 24 m in cells of 1.5 m (a phone half as far). Four compute passes work after each picture: some of its pixels go into the cells where their surfaces lie, the cells remember them, each cell gathers what the walls and the ground around it send, for six directions, and the result goes into the last third of `cityGlow`. The next picture reads it there, by day in `cityLight()`, at night in `localLamp()`. A wall that nobody has looked at yet counts as grey, in the light of the sun, the sky and the lamps, as before. `?no-bounce` switches it off.

Budget: 1.5 ms on an M4 Pro at 2880 x 1800, passes and lookups together. A phone gets a smaller one that is measured. Only the default limits of WebGPU.

Done when: pictures of the street by day, at dusk and at night with and without it differ at first glance, the budget is measured with old and new in turns, and nothing stops in the first minute.

Notes:

- Phones: off for now. A report from an iPhone on 25 December (build 92bc7ec4) says 23.8 ms of the card for each picture, with one every 31 ms. Nothing can be added there before the main picture is cheaper. `?bounce&report` switches it on to measure it.
- First strength was invisible by day and in snow. Paving multiplied the light by its night colour, and snow has its own lookup and never asked.
- At dusk it was off at first, without a fault to be seen: the sun moves, `city-light.js` solves its field again and again, and the bounce waited for a pause that never came. It only has to wait while the houses are drawn anew.
- Light is added as light (`lightUp`), not as display values. Added directly, bright facades burnt out.
- White spots beside pillars and an orange arcade came from one mistake: light under roofs was stored without its weight, and the shader divides by the weight.
- By day the gain is small, because grey bounced light was there already: shaded walls in a courtyard get warmer, a wide square hardly changes. It shows most in snow at dusk.
- Only houses and the ground send light. The lit windows of a passing tram do not.
- Walking and turning for 7 s, and a tram passing: the added light changes gradually, without a jump of its own.
- Measured on an M4 Pro in a quiet turn, with and without it by turns, 40 rounds: 0.31 ms more by day (rounds between 0.13 and 0.38) and 0.32 ms at night (0.29 to 0.35) at 2880 x 1800, lookups included. The kernels alone, by day: unroll 0.36, trace 0.13, splat 0.02, settle 0.02 ms. They sum to more than the difference, probably because passes overlap on the card and the timer then counts that time twice (not checked). Trace and unroll do a quarter of the storeys a picture; an earlier, disturbed measurement before that said 1.25 and 1.33 ms.
- Phone size on the same Mac with `?bounce`: 0.09 ms, but rounds between -1.28 and 0.19, so this is no number for a phone. Nobody has measured one yet.
- Cold visit, one run each: 8 stops on the screen while it opens with and without it, the longest 24 ms in both. The longest frame was 50 ms with it and 33 ms without.
- At a tram shelter at blue hour the roof takes the cold light of the snow. An arcade, a narrow street in low sun (Sofiankatu, 10 April 17:00) and the underside of balconies hardly change. The gain is at dusk with snow and at night, so "differs at first glance" holds there and not by day.
- The test pictures of a walker looked north from the first point for a long time, whatever direction was asked for: the fixed view of `tools/stage.js` wins over `LAB.walk` until `LAB.aim` is cleared.
