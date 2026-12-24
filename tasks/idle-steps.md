# Traffic that glides in views at rest
status: review
priority: medium
area: performance
branch: r6/engine

`pacing.js:79-85` draws a view at rest at 30 FPS from 110 m and at 12 FPS from 500 m, so vehicles step. Measured: 30.0 and 12.0 drawn frames a second. The aerial cache makes most of those frames cheap (median 2.0 ms GPU), a full redraw costs about 16 ms.

Done when: vehicles in rooftop and aerial views move at 60 FPS while the scenery comes from the cache, and the energy profile stays close to what it was.

Done (engine, r6/engine): a view at rest draws 60 pictures a second up to 1,550 m (30 on compact devices), half of that beyond. "At rest" is now a state of the clock (`rests()` in pacing.js) and no longer read from the frame rate. From 110 m the scenery comes from the cache, on desktops too.

Counted over six seconds: rooftop at 260 m 30 to 60 pictures with 20 instead of 30 drawings of the scenery, opening view 12 to 60 pictures with 2 drawings of the scenery as before. Work for one second of city, processor and card: rooftop 430 to 424 ms, opening view 83 to 221 ms, 700 m 118 to 377 ms. So the rooftop costs the same, the aerial views cost more than before but less than a rooftop.

What failed: moving the cached depth back by its slope, so that shadows under vehicles are not hidden in parts. It changed the corner shade over the whole picture by 0.7 to 1.7 levels. Now the three shadow materials have a depth offset instead. And taking the depth of the neighbour at the edge to the sky drew a dark band along grazing roofs; the plane beside it is continued now.

Weak: overhead wires do not cross a train in front of them while the view rests, because they leave no depth. Phones go from 10 to 30 pictures a second above 500 m, which nobody measured on a phone. Foliage and water move at 20 instead of 30 steps a second in a rooftop view at rest.
