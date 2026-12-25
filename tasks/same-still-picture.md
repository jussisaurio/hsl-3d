# The same still picture on every visit
status: ready
priority: low
area: tools

`tools/late-check.js` holds back one late part of the code at a time and compares the city that stands in the end. In the rooftop view it calls every part DIFFERENT, because the picture is not the same twice even with nothing held back. So it proves nothing there.

Measured on 2be76b4b (`--view=rooftop --only=roofs,crowd-live,monument --delays=0,300`), two runs of four visits: 863,041, 852,865, 863,521, 857,537 and 860,321, 863,521, 852,865, 862,401 triangles, with 150 people and 214 to 216 draws each time. The first number of each run is the visit with no delay. The same view on r8/title spreads as much. On cf6028b7 the view in front of the station had 1,036,095 triangles in five of five visits, and on 0c890408 it varied by up to 96.

The counts that differ belong to unnamed meshes with the attributes `position,uv,finish`, `position,uv,normal,wall`, `position,wall,normal`, `uv,position,normal` and `position,uv`.

Done when: five visits to each view of the check with `--delays=0` give the same number of triangles, or the check leaves out by name what may differ and says why.

Notes: the cause is not known. Unverified guess: something chosen by time or by the order in which files arrive, such as levels of detail or what houses hide.
