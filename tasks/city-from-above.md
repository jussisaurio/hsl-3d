# The city from above by day
status: active
priority: high
area: aerial
branch: r6/city-from-above

This is the first picture of most visits. By day, from about 600 to 2,000 m, houses lose every window and become beige blocks with smeared stripes, parks look like camouflage cloth, the railway yard is one brown slab, and roads have neither markings nor traffic (critic, forum topic #249). From 230 m the same city looks good, so the steps in between lose it.

Done when: from 600, 1,200 and 2,000 m, by day and in low sun, houses show windows as tone, parks read as trees, the yard shows its tracks and large roads their lanes, with no visible jump between steps and the time per drawing within 5 % of today's.

What lost what:
- **Tracks and lane marks**: `street-surface.js` ends every strip at 470 m, and its rails settle to plain ballast from 300 m. Below lies the painted map with 1.58 m per texel, too coarse for a rail.
- **Trees**: the cards ended between 1,240 and 1,600 m. Beyond were only flat dark discs in the map, which made the camouflage.
- **Windows**: `farFacade()` gave up panes from 0.45 m per pixel, although a bay is about 3 m wide. The mean colour of the walls was already right.
- **Lawns**: the green of a close-up. The orthophotos in `public/ortho` show city lawns far greyer (middle of all lawn pixels 86, 92, 76).
- **Cars**: the simulation stopped at a camera distance of 1,550 m.

What changed:
- `air-lines.js`, `presentation/city-lines.js`: a second list of triangles over the vertices of the strips draws tracks and lane dashes as a factor on the ground, each as the share of the pixel it covers. 1.6 MB for all 56 tiles, at most 3.7 ms in the tile worker.
- `crowns-afar.js`: one lit point per tree from 1,180 to 5,200 m, from the transforms of the cards.
- `farFacade()`: bays and storeys fade each by the share a pixel covers, by day from 0.34 to 0.60. Night is as before.
- `turf.js`: up to a third less colour from 0.15 to 0.7 m per pixel. Ballast slightly greyer.
- `street-frame.js`: the existing traffic is drawn up to 2,300 m.

What failed on the way:
- Trees that write alpha below 1 get mint white rims in the cached view, because `aerial-cache.js` divides by alpha. Leaving the alpha alone made them black, since they were drawn before the ground, where it is still 0. Now they come after the ground.
- The rails of turnouts were twice as bright, because both tracks lie on one line there. Pieces within 1 m of another track are drawn once.
- Lines with the draw order of the strips vanished below 470 m, covered by them.
- Rails with a gain of 1.35 looked like chalk, now 0.7.

Checked by looking, before and after: 600, 1,200 and 2,000 m by day, in low sun and at night, dusk and snow after only, and 14 steps down from 2,000 to 220 m. No step jumps out.

Shimmer, third difference in time of the luminance while the view slides by about a tenth of a pixel per drawing, before and after: 700 m 0.512 and 0.527, 1,200 m 0.575 and 0.619, 2,000 m 0.540 and 0.585 of 255. The pictures hold 11 to 22 % more detail. The share of pixels that jump by more than 10 is the same.
