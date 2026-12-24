# Corner shade that respects fog
status: review
priority: medium
area: light
branch: r6/engine

Ambient occlusion multiplies the finished picture (`finish.js:32`), after haze. At 300 m in full mist it is about five times too strong. It also darkens direct sun and stops at 2,300 m without a fade.

Done when: occlusion is scaled by how much of the surface shows through the haze and fades out before 2,300 m.

Done (engine, r6/engine). `hazeShare()` in sky-uniforms.js is now the one formula for haze, for the colours and for the contact pass in optics.js, which multiplies its shade by what shows through and fades it out from 1,700 to 2,300 m.

Measured on pictures with and without the shade, mean darkening in levels of 255, visibility 500 m, before and after: rooftop at 260 m 6.96 and 1.95, from 1,700 m away 6.79 and 0.03, street at 22 m 1.55 and 0.87. In clear air: 5.48 and 4.79, 5.17 and 4.13, 1.20 and 1.14, because clear air has some haze too.

What is left: the shade still darkens direct sun, it multiplies the finished picture. `tests/optics.test.js` only checks that both use the formula, the proof is the pictures. Not looked at after a merge with the collected image of r5/sharp: roof edges against the sky.
