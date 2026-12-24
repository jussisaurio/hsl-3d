# The city from above by day
status: review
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
- `crowns-afar.js`: one lit point per tree from 950 to 5,200 m. They are the trees of the cards in a list of their own, 36 bytes each. For 76,000 trees that is 2.7 MB on the card and as much in memory (calculated, not measured).
- `farFacade()`: bays and storeys fade each by the share a pixel covers, by day from 0.31 to 0.52. Night is as before. Where a pixel is wider than 0.7 m only the plain grid of windows is looked up, without doors and shops.
- `turf.js`: up to a third less colour from 0.15 to 0.7 m per pixel. Ballast slightly greyer.
- `street-frame.js`: the existing traffic is drawn up to 2,300 m. At rest the view still drops to 30 draws a second at 1,550 m (`glideRange`).
- `aerial-cache.js`: the moving view is divided by its alpha beside the sky only, as the resting one is.

What failed on the way:
- Trees that write alpha below 1 get mint white rims in the cached view, because `aerial-cache.js` divides by alpha. Leaving the alpha alone made them black, since they were drawn before the ground, where it is still 0. Drawing them after the ground with blending looked right and cost too much, see below. The cure was in the cache.
- **Time**: the first version was 20 % slower at 1,800 m, 15 % at 1,200 and 10 % at 700. An instance per tree with one vertex is slow, a plain list saved about 0.3 ms (with the points starting nearer). Of the 0.38 ms left, 0.26 was the blending. Lighting each crown once instead of twice, or fewer trees far away, saved nothing more.
- The rails of turnouts were twice as bright, because both tracks lie on one line there. Pieces within 1 m of another track are drawn once.
- Lines with the draw order of the strips vanished below 470 m, covered by them.
- Rails with a gain of 1.35 looked like chalk, now 0.7.

Time per drawing on a quiet machine, r5/join at 5ef9808c against this branch with it merged (fcc00110), by day: 600 m 3.16 and 3.20 ms (+1.1 %), 1,200 m 3.92 and 3.93 (+0.2 %, within the noise), 2,000 m 4.59 and 4.74 (+3.4 %), the overview at 1,800 m 4.51 and 4.69 (+4.0 %). Whole frames of a turning camera: at most +4.2 %. Not timed: night, snow, phones, and the first seconds while tiles arrive.

Checked by looking, before and after: 600, 1,200 and 2,000 m by day, in low sun and at night, and 14 steps down from 2,000 to 220 m, where no step jumps out. Trees in the middle of a drag at 1,000, 1,800 and 1,200 m have no rims. Dusk and snow were only looked at in an earlier version of the branch.

Shimmer, third difference in time of the luminance while the view slides by about a tenth of a pixel per drawing, before (a2769e09) and after (the same shaders, before the last merge): 700 m 0.498 and 0.516, 1,200 m 0.536 and 0.588, 2,000 m 0.498 and 0.555 of 255. The pictures hold 11 to 21 % more detail. The share of pixels that jump by more than 10 is the same.

Still weak:
- At 2,000 m most windows are a tone, not a rhythm. They take less than two pixels there.
- Lane dashes are hardly visible above 1,200 m.
- The Christmas lights of Esplanadi are dimmer from 2,000 m, since crowns now hide those behind.
- Some walls show no windows at any height. I did not look for the cause.
