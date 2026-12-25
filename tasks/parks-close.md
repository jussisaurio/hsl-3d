# Parks worth walking in
status: review
priority: medium
area: ground
branch: r8/trees

The trees are real now, what stands under them is not: lawns are one green cloth with an edge like paper, paths have no worn border, no leaves lie under trees in October, trunks go into the grass without a foot, bark is the same for all species. The critic (#278): the same bench, bin and flower tub stand in the same threes everywhere, too many of them. Left from `trees-close`: a fine pattern of dots on thin crowns at 100 to 200 m while the picture settles, smeared leaf sprays at 12 m, the change of model on approach was not looked at in motion.

Done when: Kaisaniemi, Esplanadi and a suburb wood hold up at 1.7 m eye height in June, October, December and snow (pictures before and after); trunks have a foot and bark of their species; furniture stands where the data has it, and what we add ourselves is half as much and varied; the dots are gone; an approach from 200 m to 10 m shows no jump; the park views cost at most 3 % more.

Step 1, the dots, is done:
- There were two causes. The card spreads coverage in a pattern fixed to the pixels, so the average kept it. And the crowns went on swaying while up to 64 drawings were averaged, so the longer a view rested, the more its twigs turned to fog.
- Now crowns round their coverage themselves with a noise that changes with each drawing, and the wind in the trees dies down over the first 20 drawings of a resting view. It goes on from there when the camera moves (`calm` in `lit-shader.js`, set in `temporal.js`). Where nothing is collected, as on phones today, coverage and wind stay as they were. The branch r8/phones collects on touch screens too, so it takes the change over when both are merged; that was not looked at.
- Dots in the crown of the view `stop`, 24 December, mean contrast of 255: 0.53 before and 0.35 now after 300 frames, 0.22 and 0.20 in a slow turn.
- Trees stand still in a resting view. Before, they were a blur there.

Steps 2 and 3:
- Trunks stand in a ragged patch of bare earth, needles lie under pines and spruces all year, and moss creeps up the northern side of the foot. Each species has its own bark: plates on pines, furrows on oaks, willows and aspens, a smooth skin on rowans and fruit trees. The old bark was drawn out three times too long and looked like planks.
- Fallen leaves have the shape and colour of the tree above them (stars under maples), lie in drifts and become a tint of the lawn where they are smaller than a pixel. None lie on the sea and the bays any more, on small ponds inland a few still do.
- Gravel paths have a worn, wandering edge. Lawns held in by granite keep it.
- Winter lawns had flat patches: the winter tone took every lush green for a painted summer crown. It does that only from afar now.
- Pine tufts between 20 and 60 m closed to the outline of maple leaves, and read as green leaves in December. They keep their needles.
- Benches, bins, tubs and picnic tables come from OpenStreetMap (`bake-seats.js`, `mapped-seats.json`): 3,039 mapped benches instead of 2,449 invented ones, with or without a back and in the material that is tagged. Of ours, tubs stand at every other terrace only, and fewer tables and bins in the yards. The map rarely says where a sitter looks, so that is still a guess.
- What lies under the trees moved out of the opening scripts into `root-shade.js`, fetched beside the first tile. Opening scripts: 448,389 bytes, limit in build-pages.js 449,500.
- The shade of far trees drew a hatched pattern on lawns at 200 m. It is broken up like the crowns now, a little grain is left.
- Approach to a maple from 200 to 25 m, 14 still pictures each in October and December: the mean colour of the crown moves by at most 6 of 255 from one to the next, no level of detail stands out. Nobody watched it in motion.

Step 4, snow at night and leaves in autumn:
- Spruces and pines glowed blue on snowy nights, and so did the snow on every trunk: at night `expose()` tints all it lights as dark leaves. Snow on trees now has the tone of the snow on the ground (`fresh()` in `vegetation.js`), near, far and from the air, and takes the light of the street lamps.
- Leaves used to end at two thirds of the crown. They reach its edge now, most of them when the crowns are half bare, more on grass than on paving, few on a carriageway.
- They gather at the nearest edge of the paving, on the side the wind blows from round the trunk, and under benches beside trees. The tile worker looks up the edge for each tree in the ground map (`domain/leaf-drift.js`). That map has a texel for every 1.6 m, so a drift can miss a kerb by as much.
- "Swept in the busiest streets" is a guess from the map: where the carriageway beside a tree is at least 13 m wide, 0.3 to 0.35 times as many leaves lie. The number of cars is not used.
- The wind is that of the harbour station when it reports, else the usual breeze.
- Under drifts lies a brown mat. Seen closely it is a stain, not leaves.

Open:
- In autumn the ground card of a tree within 60 m is up to three times as large. Not timed. Dearest view: Kaisaniemi at eye height in the middle of October.
- Not timed. The limit of 3 % for park views is not checked.
- Seen: Kaisaniemi, the western end of Esplanadi and a wood in the north in October, June, December, the last two also in snow. The middle of Esplanadi only in October.
- Pine tufts are better but still soft clumps in low sun. Sprays of a spruce right before the eye still smear.
- The foot of a trunk is a polygon with a hard lower edge when one stands beside it.
