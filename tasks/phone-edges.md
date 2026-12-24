# Smooth edges on phones
status: ready
priority: high
area: image

`renderer.js:9-17` gives compact devices no multisampling, and `optics.js` gives them no filter pass. Trees and roofs fall back to hard cutouts. A 390x844 phone draws 17 % of its pixels.

Done when: roof lines, railings and trees are antialiased on the compact profile and the mobile profile stays inside its limits.

Notes: Alpha-to-coverage materials must leave their cutout mode. Needs a real phone before it is called fast.
