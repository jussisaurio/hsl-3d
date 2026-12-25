# Walls, windows and snow light the street around the eye
status: active
priority: high
area: graphics
branch: r8/compute

Until now light bounced by day only, and every wall was grey: a red brick house and a white one lit the street alike. At night nothing came back from a lit shop window, a lamp or the snow.

`bounce-light.js` keeps a memory of the light around the eye, 192 x 192 x 24 m in cells of 1.5 m (a phone half as far). Four compute passes work after each picture: some of its pixels go into the cells where their surfaces lie, the cells remember them, each cell gathers what the walls and the ground around it send, for six directions, and the result goes into the last third of `cityGlow`. The next picture reads it there, by day in `cityLight()`, at night in `localLamp()`. A wall that nobody has looked at yet counts as grey, in the light of the sun, the sky and the lamps, as before. `?no-bounce` switches it off.

Budget: 1.5 ms on an M4 Pro at 2880 x 1800, passes and lookups together. A phone gets a smaller one that is measured. Only the default limits of WebGPU.

Done when: pictures of the street by day, at dusk and at night with and without it differ at first glance, the budget is measured with old and new in turns, and nothing stops in the first minute.

Notes:
