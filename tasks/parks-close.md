# Parks worth walking in
status: active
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
