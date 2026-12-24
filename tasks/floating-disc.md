# Walls under the round roof in Hakaniemi
status: review
branch: r6/horizon
priority: medium
area: city

At x 549, z -671 a large round building part hangs 24.7 m in the air with nothing below it, only its dark footprint on the ground. Seen in a picture from 60 m. Up to 37 other survey parts may float too: 1105,-586 (4.7 m), -371,2113 (3.9), -1595,2461 (2.7) and -391,-2140 (2.4) are the largest gaps in the calculation.

Done when: the calculation is repeated and each part over 0.3 m either has walls to the ground or is confirmed to stand on something.

Notes:
- Calculated again over all 3,831 connected parts, with the houses that the map draws and across tile edges: 10 hang more than 0.3 m clear, not 37. The rest touch something that stands.
- `bake-survey-feet.js` stores the ground below the lowest corners of 8 of them in `survey-feet.json`, and the walls grow down to it when a sheet loads. The façade then fits its storeys to the full height. The real lower storeys are not in the survey, so what they look like is made up in the same way as all other fronts.
- x 75, z -1498 is a flat roof without walls, 2.2 m over a hall that the map draws. It now lies on the hall.
- x -1413, z 2869 (West Harbour) stays 5.5 m up: the map too gives its underside as 5 m. What carries it is unknown, nothing is drawn.
- `node bake-survey-feet.js --list` shows what still hangs. Run the script again after a change to `terrain.bin` or `public/city`.
- Failed first: corners rounded to centimetres, some of which no longer matched, and feet set before `fitWalls`, which counts the walls to colour them.
- Running `node bake-survey-feet.js` again drops the entry `9327-4740-1`, a flat roof at 75,-1498 (found by bridges). Since the houses have measured heights the hall below reaches up to it, so it no longer hangs. Pictures of both: the roof lies on the hall either way. The stored entry sinks it into the hall, which also hides its brown patches, so it stays.
