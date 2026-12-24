# Switching between night and day without a freeze
status: active
priority: critical
area: performance
branch: r4/day-switch

Reported by the owner on the live site: pressing Day while the map shows Night freezes it for several seconds. Suspects, none of them measured: shaders that the light field needs for the first time (`city-light.js`: `create()` and the `heights` override material, which gets one program per kind of geometry), 16 drawings of the city that upload geometry never drawn before, and day variants of the city's own shaders that are linked all at once.

Done when: with a cold shader cache no frame takes longer than 50 ms from the click until the day picture has settled, in both directions, on the desktop and compact profiles. The first switch may take a second or two longer to complete if the picture keeps moving. A tool in `tools/` measures it so that it stays fixed.
