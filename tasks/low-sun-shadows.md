# Long shadows for people, cars and trees in winter
status: review
branch: r5/transit
priority: medium
area: light

`lit-shader.js:50-53` caps ground shadows at 1.3 m per metre of height, right only above 37.6 degrees. At 14 degrees it should be 4.0. Buildings beside them have full length.

Done when: shadows reach a factor of about 4 and fade below that, without a cost that shows in the ride profile.

Notes: - `sunThrow()` stops at 4 m per metre of height, a sun 14 degrees high. `sunThrown()` fades what would be longer, so at noon in late December shadows are weak rather than too short.
- Cards of people, cars and near trees lie along the shadow, otherwise their area grows with the square of its length. They ask for sunlight per pixel, so a shadow ends where that of a house begins.
- Failed: the first version cost 8.4 % in a park full of trees under a February sun (3.81 to 4.13 ms). Each pixel read the soft shadow map up to 14 times. Now it reads it once, and not at all where the card is bare: 3.79 to 3.93 ms (+3.7 %). That is still over 3 %, in the most unfavourable view I found. The same park in June went from 2.11 to 1.99 ms. Tram ride 6.08 and 6.23 ms.
- Weak: the far tree card (beyond about 140 m) gets longer but does not fade. On steep ground the end of a long card follows the slope at the foot of the tree, not the ground below it.
