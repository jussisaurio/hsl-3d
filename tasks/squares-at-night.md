# Squares that glow at night
status: active
priority: high
area: streets
branch: r8/squares

After dark the open squares are the darkest part of the centre, although in reality they are lit all night. Lamps stand only along carriageways, so Rautatientori, Senaatintori, Kauppatori, Hakaniemi, Narinkkatori, Kansalaistori, pedestrian streets and platforms have none. Station square, view `156.9,501.4,146.1,0.0116,-2.499` at `2026-09-18T21:20`: our paving measures 28 39 54, a photograph from the same place 144 102 59 (critic, #1443). The exposure differs, but blue against orange does not come from the exposure.

Done when: `node --test tests/squares.test.js` passes (every lamp stands on mapped ground and clear of tracks, crossings, trees, stops, monuments and stalls, and the pools near the eye have the shape of those on the ground maps), the paving in the view above is warm (more red than blue) in September and in snow at `2026-12-25T15:40`, streets away from squares keep their picture, and street, rooftop and aerial at night cost at most +2 % against the commit before.

Allowed: the lamp field and the night maps that exist, no new pass, no new light for each pixel, no new texture. ARCHITECTURE.md says what is illustrative.

Notes:
