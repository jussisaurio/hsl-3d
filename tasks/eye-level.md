# Streets that hold up at eye level
status: review
priority: high
area: ground
branch: r8/banks

Follows `ground-seams`.

1. The quay before the Palace (camera 743,1003,76,.118,1.63) is one plain area of asphalt. Give it the joints, patches and wear that the bundled data supports, with nothing invented.
2. A thin bright line runs along the coping at the Suomenlinna gate in low sun (2558,2826,34,.084,3.054 on 2026-06-21 at 20:30).
3. Walk ten streets at eye level that nobody has photographed, by day and at dusk. List the ten ugliest things here with pictures, and repair them from the worst down.
4. `tests/reflection.test.js` waits 40 ms of real time and failed once under load. Make it independent of the clock.

Done when: points 1, 2 and 4 are finished, the list of ten is below with what was repaired and what was not, no view costs more than 1 % more, and all tests pass.

## The ten ugliest things

Walked at eye level on 25 December, by day (21 June, 14:00) and at dusk: Iso Roobertinkatu (-68,1374), Vaasankatu (995,-1564), Fleminginkatu (765,-1797), Museokatu (-569,-49), Luotsikatu (1402,711), Huvilakatu (263,2027), Snellmaninkatu (782,44), Tehtaankatu (-123,1831), Itämerenkatu (-1575,1237) and Castréninkatu (381,-1134). Worst first.

1. **Leaning windows, Tehtaankatu, Huvilakatu.** Whole windows, sills and courses of stone stand at a slant. Repaired: at a cut corner the survey puts the foot of a wall up to 2.6 m beside its eaves, and the tall triangles between them passed for fronts. `plumbCorners()` in `wall-frames.js` moves such a foot under its eaves. 2,623 feet move in the city, slanted triangles go from 3,083 to 1,972, fronts that lean by more than 2.5 degrees from 937 to 498. The rest stays.
2. **A bright line round every parked car's shadow.** By day, in shade and at dusk, in a view at rest. Reported, `sharp` repairs it.
3. **Black smears round balconies, Castréninkatu, Vaasankatu.** They are the ambient shade of the screen: with `?no-ao` they are gone. Reported to `sharp`.
4. **Twin number plates, Fleminginkatu.** Two cars side by side were both VIS-448, there were 16 plates in the whole city. Now there are 256.
5. **Junctions that the street does not know, Itämerenkatu.** Map tiles straighten long streets and drop the points where others join them. About 3,800 side streets ended on a street that knew nothing of them, so lane dashes ran on across the mouth or were cut to a stub. `shareNodes()` in `street-lines.js` gives both a common point, and stretches below 22 m now hold whole dashes. Cut stubs go from 265 to 46.
6. **Wine red asphalt at dusk, Museokatu, Snellmaninkatu, Iso Roobertinkatu.** The twilight mix takes the brighter of day and lamp in each channel. Amber lamplight and blue sky lack green between them, and the correction for that faded with the brightness. Dim grey surfaces under a lamp now lose most of their colour. The wine red is gone, but the asphalt is a warm brown and not quite neutral: 45, 34, 35 became 42, 34, 33 on Iso Roobertinkatu, 65, 48, 44 became 52, 41, 39 on Museokatu. Lit brick loses 3 of 96 steps of red.
7. **A crease in the ground, Tehtaankatu.** Both tracks bend in one line across the street. The map has them dead straight there, so it is the slope that changes at once. Not repaired: the ground carries everything that stands on it.

Four entries of the first list were wrong. The wedge of asphalt on Iso Roobertinkatu is a mapped driveway into the gateway of a house. The bicycles on Huvilakatu stand clear of the car, it only looks otherwise from behind. The straight shadow of a car on Fleminginkatu is right. The candles on Castréninkatu stand on ordinary sills, 0.82 m above the ground. The bright line round the shadows was missing from that list, because it looked like paint. So seven entries are left and not ten.

## Points 1, 2 and 4

- **Quay before the Palace.** Setts along the water and asphalt inside, read from the photographs. The visible quay ground has the light and warmth of the mapped paved squares (0.60 and 0.13 against 0.58 and 0.12), the asphalt beside it does not (0.54 and 0.06). The bundled data holds no rails, kerbs or markings there. The photograph shows parking lines only south of the view, and they are not drawn. Lanes of 5.5 m, joints and cracks in the asphalt are the general look of asphalt and not data. Seen from the Palace the change is small: the middle is still a large plain area.
- **Suomenlinna gate.** The coping sinks into its slabs, the line is gone.
- **Reflection test.** It uses no clock any more. Passed 30 of 30 under load, and fails when the lock is taken out of `reflection.js`.

## What failed

- Making plain wall of the slanted triangles: whole corner fronts lost their windows and their stone base.
- Two repairs of the red asphalt. Taking the red out of the night map changed nothing, and more green alone changed hardly anything (45, 34, 35 became 44, 35, 33 on Iso Roobertinkatu). What helps is less colour on dim grey surfaces. Doing that on brighter surfaces too took 7 steps of red from the brick and nothing more from the asphalt.
- A load test of mine left 14 loops running from 05:54 to 06:27 and spoilt the measurements of others. Load tests need a time limit.

## Cost, not measured

Street strips have 6.8 % more vertices (835,390 to 892,288) and there are 22,921 junction covers instead of 11,594. They are made in the tile worker, nothing more is downloaded. `plumbCorners()` runs once per survey sheet in the worker. The twilight mix has about ten operations more for each pixel, only between day and night. Open asphalt has a few operations more, without a loop or a texture read.

The limit of 1 % for each view is therefore still open until the joined state is timed.
