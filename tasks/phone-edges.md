# Smooth edges on phones
status: review
priority: high
area: image
branch: r8/phones

`renderer.js:9-17` gives compact devices no multisampling, and `optics.js` gives them no filter pass. Trees and roofs fall back to hard cutouts. A 390x844 phone draws 17 % of its pixels.

Done when: roof lines, railings and trees are antialiased on the compact profile and the mobile profile stays inside its limits.

Notes: Alpha-to-coverage materials must leave their cutout mode. Needs a real phone before it is called fast.

What was done: touch screens with more than 2 GB of memory get the four samples of desktops (`smoothTouch` in `device.js`), and coverage materials leave their cutout mode with them. Other compact devices stay without samples. Nobody has measured it on a real phone.
