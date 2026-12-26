# Every lamp, headlight and lit tram window lights what stands near it
status: idea
priority: medium
area: graphics

Lamps reach the street through a map of the ground (`lampAt`), and the light that bounces (`tasks/bounce-light.md`) starts at houses and ground only. The lit windows of a tram beside a snowbank give no light to it, seen in pictures on r8/compute.

A compute pass sorts the lamps and lit windows in view into tiles. The result goes into rows of a map that the city reads already, because some of its shaders use all 16 textures.

Budget, a guess: 0.7 ms on an M4 Pro at 2880 x 1800, off on phones until one is measured.

Done when: a tram with lit windows visibly lights snow and people beside it at blue hour, nothing trails behind it, and the budget is measured with old and new in turns.

Notes: `tasks/one-lamp.md` comes first, or this makes another lamp light. Only lamps and windows that are in the data or drawn already.
