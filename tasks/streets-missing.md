# Streets are always there
status: review
priority: medium
area: streets
branch: r7/hunts

Twice on 24 December a picture on a busy machine came out with no street strips at all: buses stand on a field of snow, no asphalt, kerbs or tram bed. Once on the build before `r7/polish2`, once on the one after. Three repeats of the second view had their streets. Whether a visitor ever sees it is not known.

Ruled out, on 77c7a5f5 by day at 245,420,22,.225,1.53: the code of the streets (`presentation/street-surface.js`) arriving 20 s late, and its first request failing. The streets appear in both cases.

Not looked at: the snow program of the streets while it links on a slow machine (`lit-shader.js` keeps the last variant until the next is ready, and an object without a linked program is not drawn), and a street mounted while the weather changes.

Done when: the cause is reproduced on purpose and fixed with a test, or a run of 30 loads in snow on a busy machine shows no picture without streets.

Notes:
- Cause, reproduced on purpose in snow at 245,420,22,.225,1.53: the pictures were taken too early. `presentation/ready-draw.js` leaves an object out until its program has linked. The tools called the city at rest when the numbers of tiles, geometries, textures and programs stood still, and none of them moves while a program links. With the link of the street program held back, that rule was met after 16 s with three objects missing, and the picture is the reported field of snow. Once the program was let go the streets came by themselves.
- `renderer.absent()` now tells how many objects of the city the last picture went without, and `settle` in `tools/stage.js` waits for none. `tests/ready-draw.test.js` covers the count. The wait itself has not been run in a real comparison on a busy machine, nor were the 30 loads.
- A visitor can see the same for as long as the link takes: the ground is there and its streets follow. It heals without help. How long that lasts on a slow machine was not measured.
- Weather that changes while a street is mounted was only read, not run: a street already on screen waits for its new program instead of vanishing.
- Other tools that take pictures with a check of their own do not ask `renderer.absent()` yet.
