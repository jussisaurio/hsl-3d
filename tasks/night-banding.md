# Smooth night skies
status: ready
priority: low
area: image

Dither is added after the scene is stored in 8 bits (`finish.js:41-42`), so it cannot hide bands that are already there. Phones have none.

Done when: the noise is added in the sky, cloud and haze shaders.
