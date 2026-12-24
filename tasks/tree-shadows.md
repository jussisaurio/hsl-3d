# Trees that shade walls, cars and people
status: review
branch: r6/shade
priority: medium
area: light

Only layer 1 is in the sun map, so trees and vehicles cast ground cards and never shade a wall or each other.

Done when: a wall behind a tree, a tram under an avenue and a walker in a park carry its shade in summer and hardly any in winter, pictures at 9, 14 and 19 o'clock show it, and the time per drawing in a park and a street stays within 3 % of today's.

Notes: - The shadow map of the light field has three more channels: density of the crowns that the sun ray crosses, and middle and half height of that shade (`crown-shade.js`). A pixel still reads it once. A wall is shaded where the shadow meets it and lit below.
- Leaves count 2.2, needles 2.4, bare crowns .45 as optical depth. These are chosen by eye, not measured on trees.
- Failed: density by position alone falls down a wall in straight stripes, because the map has one value per spot. Two sines with the height break it up, only where there is shade.
- The ground keeps its shadow cards and ignores the new channels (`sunTrees=0.`), otherwise it is dark twice. Crowns are lit in the vertex stage and take no shade from each other this way.
- Memory: 24 MB more on a computer, 6 MB on a phone (one map with four channels instead of one of three with one).
- Drawing cost, 3bb19c23 against this: park in July 2.16 and 2.17 ms (+0.3 %), Esplanadi in September 6.25 and 6.29 ms (+0.6 %), rooftops 6.76 and 6.84 ms (+1.3 %). Timed at bc118425. After that only the solving of the field changed.
- Not done: vehicles still shade no wall and nobody. They move every frame and this map is solved only when the sun or the tiles change. Bushes are left out. The pattern does not sway with the leaves.
