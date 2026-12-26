# At dusk each material is worked out once and only lit twice
status: review
priority: high
area: graphics
branch: r8/dusk-once

At dusk `litSource()` runs a whole material twice, by day and by night, and mixes the two. The comment there said the driver would do the equal part once. It does not: the large wall has 110 texture samples, 46 loads and 19,445 operations against 55, 23 and 9,698 by day. In a Helsinki winter dusk is a large part of the afternoon.

`gpu/dusk-once.js` makes one run of the two, in the tree that `gpu/wgsl.js` reads from the GLSL. No material changes. A variable has a second value only from the line on where the light makes a difference, a structure only in the fields where it does. Functions that the light reaches get a copy for both. Where one of the two leaves a function early, its result is put aside and the rest runs once for both.

Aim: at most 15 % above the program of the day. Same picture to half a step of 8 bits in ten views.

Done when: counts before and after, ten pairs of pictures at dusk, the city pass in turns with the old one, `tests/dusk-once.test.js`.

Result, r8/dusk-once on efc774fc:

| | before | after | day alone |
| --- | --- | --- | --- |
| City pass, street at dusk, 2880 x 1800, two quiet turns | 2.35 and 2.41 ms | 1.63 and 1.69 ms | 1.20 and 1.22 ms |
| Whole picture, the same turns | 4.72 and 4.81 ms | 3.95 and 4.06 ms | 3.44 and 3.47 ms |
| City pass at the size of a phone, on the same Mac | 1.38 and 1.59 ms | 1.43 and 1.37 ms | 0.90 and 1.10 ms |
| Texture samples, loads and operations of 148 dusk programs | 7,668, 318, 557,873 | 4,208, 178, 330,340 | |
| Large wall 1oapzzy | 110, 46, 19,445 | 60, 25, about 12,500 | 55, 23, 9,698 |

**The aim of 15 % is not reached: 38 % above the day.** What is left is mostly light that really is different: the map of the sun and the clouds by day, the lamps and their field at night. The phone size scatters too much between turns to claim a gain, and no phone has been measured.

Pictures, twelve frozen moments at dusk (streets, stop, park, roofs, high above, coast, harbour, fortress, snow, rain, later, from a tram), each with `?no-bounce`: old against new differs by 0.0062 of 255 at most on average, the tram by 0.09, and that one differs as much between two old pictures. Not every pixel holds the half step: up to 0.08 % are off by more than 2, single ones by 65, on twigs, shores and other outlines. It is rounding: when the old programs get their vertices moved by one last digit (1e-7), the average differs by 0.04 to 0.11 and single pixels by 204 (three views tried). Two old programs could not be swapped in, because night never reads the moon in them and the new ones leave it out. On made-up numbers they agree.

Notes:

- The most that can be had, measured by leaving out one half (2880 x 1800, street, M4 Pro): city pass 2.32 ms, day alone 1.18, night alone 1.04.
- `tests/glsl-run.js` runs both versions of a shader on numbers, without a card. It found six mistakes that no compiler would have reported: values of the day read by the night, a loop that never ended, outputs that are not blended.
- Treating a structure as two as a whole made the large walls 2.5 times as long. Now each field counts for itself.
- When one of the two left early, the rest was first copied for each. The ground stayed at 51 to 65 % that way.
- Old and new differ in one thing on purpose: the night used to begin with what the day had left in global variables that nobody sets anew. Now both begin with the same values.
- Pictures: two pages never stand at quite the same instant, a car is always some centimetres further. So one page draws one frozen moment with the old programs, with the new ones and with the old ones again. A first try drew nothing after the switch and reported no difference at all. A counter and a wrong program that has to show (day and night mixed 0.02 off) found that. The bounced light gathers from the picture and drifts from one drawing to the next (a market stall by up to 127 of 255), so the exact comparison runs with `?no-bounce`: old against old is then the same to the last bit.
- The table of shaders grew from 361 to 581 KB with gzip, because dusk shares less text with the day. So `build-pages.js` cuts it in two (`splitWords`): 344 KB for everybody, less than before, and 287 KB that are fetched when the first program of dusk is asked for. Neither is in the opening script. In four visits to the built pages a phone by day never asked for it, and a computer by day did after 10.7 s, because it builds "the other light" at rest (`workAhead` in main.js). At dusk both fetch it within 0.3 s. No program was missing in the table and none failed.
- Open: whether a computer by day should build dusk ahead at all. Without it the 287 KB would wait until the evening, and the change of light would then have to build its programs while somebody looks.
- Names that count through the whole program made the table worse, so a copy is called after what it is for.
- The page translates a program itself when it cannot wait. That one still runs twice: same picture, dearer.
- Not tried: asking `exposureAt` only by day in walls and roofs, as other materials do. Whether the driver already leaves it out at night is not known.
