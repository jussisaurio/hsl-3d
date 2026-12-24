# Does memory grow without end?
status: review
priority: medium
area: performance
branch: r6/engine

In the audit tour (12 places, 3 laps) the JavaScript heap was about 3 MB higher on the third lap than on the second at 11 of 12 stops, and there were 8 to 25 more graphics buffers. Texture memory stayed level. Either caches were still filling or something leaks slowly.

Done when: a tour of at least ten laps shows the heap and the buffer count level off, or the leak is found and fixed.

Numbers (horizon, 24 December): 12 laps over four places (street by the station, Kalasatama, Pasila, Suomenlinna), 3.6 s of city time at each stop, heap read after a forced garbage collection, by day, desktop, production build of `tools/compare.js`.

| Stop | Heap in lap 2, 7, 12 | Geometries | Textures |
|---|---|---|---|
| Street | 58.9, 59.6, 59.8 MB | 298, 299, 300 | 183, 183, 183 |
| Kalasatama | 56.0, 56.7, 57.4 MB | 272, 275, 275 | 151, 151, 151 |
| Pasila | 57.9, 58.6, 59.1 MB | 262, 264, 264 | 135, 135, 135 |
| Suomenlinna | 54.5, 54.3, 55.7 MB | 266, 264, 268 | 141, 135, 141 |

The heap rises by about 0.1 MB a lap and the buffers are level after the second. So no sign of the 3 MB a lap here. Not covered: rides, night, the other eight places of the audit, and more than 95 s.

A trap: the builds of `tools/compare.js` remember every walker and car ever made (`LAB.remember`), which alone adds 11 MB a lap. Switch that off (`LAB.remember = () => {}`) before measuring memory with them.

Done (engine, r6/engine). It was a leak: `mirror-cull.js` keeps a list of meshes that water does not mirror and let go of a mesh when its geometry was disposed. The shadow meshes of roofs share one geometry (`shell` in roofs.js), which is never disposed. So every tile ever loaded left its mesh and matrices behind, and each capture of the water walked the list.

Measured with twelve places a lap (centre, harbour, Suomenlinna, Kalasatama, Pasila, Töölö, Hakaniemi, two views from the air), day, production build, after a forced garbage collection: array buffers grew by 1.05 MB in every lap, at Suomenlinna 304.9, 306.0, 307.1, 308.1, 309.1, 310.2 MB. Objects of the class InstancedMesh that hang in no scene: 80 after six laps, 5.8 MB. Now none, and the buffers read 303.4 MB in laps 4 to 8. By night they do not grow either, over six laps. Geometries and textures were level before and are now. `tests/mirror-cull.test.js` fails without the fix.

What is left: the heap rises by 0.1 to 0.2 MB a lap. A comparison of two heap snapshots shows compiled code and the message ports and timing entries of the measuring tool, no objects of ours.

What misled: a tour that stays in the centre is level (56.7 MB over 14 laps), because no tile leaves. And the JavaScript heap alone does not show it, the matrices are array buffers outside of it.
