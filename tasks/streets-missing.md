# Streets are always there
status: ready
priority: medium
area: streets

Twice on 24 December a picture on a busy machine came out with no street strips at all: buses stand on a field of snow, no asphalt, kerbs or tram bed. Once on the build before `r7/polish2`, once on the one after. Three repeats of the second view had their streets. Whether a visitor ever sees it is not known.

Ruled out, on 77c7a5f5 by day at 245,420,22,.225,1.53: the code of the streets (`presentation/street-surface.js`) arriving 20 s late, and its first request failing. The streets appear in both cases.

Not looked at: the snow program of the streets while it links on a slow machine (`lit-shader.js` keeps the last variant until the next is ready, and an object without a linked program is not drawn), and a street mounted while the weather changes.

Done when: the cause is reproduced on purpose and fixed with a test, or a run of 30 loads in snow on a busy machine shows no picture without streets.
