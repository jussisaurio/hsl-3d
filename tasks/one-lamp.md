# One lamp light for street, snow, rain, walls and air
status: ready
priority: medium
area: image

Found by the audit of special cases on 25 December 2026. Seven shaders unpack the same lamp texture with their own range (59 to 96 m, 56 to 94 m, none), their own height limit and four different colours: `street-irradiance.js`, `snow-cover.js`, `air.js`, `interior-finish.js` twice, `precipitation.mjs`, `rain-splash.mjs`. Snow below a high bridge is lit by the lamps on its deck, the paving beside it is not. Beside that `domain/street-glow.js` hangs every lamp at 7 m while the classic ones hang at 5.4 m, the bookshop lights the street all night on a path of its own (`world.js`, `crowd-paint.js`), and `car-fleet.js` asks the daylight flag instead of `lampsLit()`, so the pools of far cars appear 79 to 221 minutes after the lamps.

Done when: one GLSL block unpacks a lamp and gives its colour, range and height limit, all seven use it, the bookshop goes through the shop points of the lamp field, the pools of cars follow `lampsLit()`, and street, rooftop and aerial at dusk and at night are not slower.

Notes:
