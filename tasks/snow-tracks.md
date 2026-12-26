# Trams, cars and people leave tracks in the snow, and new snow fills them
status: idea
priority: medium
area: graphics

Step 3 of `tasks/compute.md`. Snow lies the same, whoever has passed. Puddles that grow and dry and wakes in the harbour can use the same way later.

A compute pass keeps a height map of the snow around the eye that wheels and feet press down and snowfall fills.

Budget, a guess: 0.3 ms on an M4 Pro at 2880 x 1800, off on phones until one is measured.

Done when: a tram that passes leaves a track that is still there a minute later and fills in falling snow, and it does not move when the eye does.

Notes: `gpu/compute.js` gives the passes, `bounce-light.js` shows how a map follows the eye without a jump. The place for it in the shader must be a map that is read already.
