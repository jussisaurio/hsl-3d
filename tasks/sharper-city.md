# A sharper picture where the graphics card has room
status: ready
priority: high
area: image

`presentation/map-viewport.js:3-4` caps the city at 1.95 million pixels and 1.6 per CSS pixel. A 1440x900 window on a Retina screen is drawn at 1766x1103 of 2880x1800 (38 %), a 2560x1440 window at 1862x1047. Three quarters of that per axis while moving.

Done when: the cap follows the measured GPU time, a view at rest is drawn at native resolution, and the smoothness checks do not get worse.
