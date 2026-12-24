# Tram, bus and leg shadows that follow the sun
status: review
branch: r5/join
priority: high
area: light

The old sun direction (.72, 1, .54) is still written into `road-light.js:148` (the only shadow of the three nearest buses and trams), `crowd-paint.js:117` (legs, while the torso uses the real sun) and `vehicles.js:237` (pantograph). In Day that is 126 degrees off. Live light had the fault before c49b4c51 turned the Day sun. The walker card (`crowd.js:76`) also cuts the shadow at 0.55 m of body height.

Done when: all three use `sunThrow()`, a test finds no shader with the old numbers, and a picture of a tram stop shows parallel shadows.
