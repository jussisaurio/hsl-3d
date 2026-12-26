# Eight people in the passage to Sokos and Forum
status: review
priority: medium
area: people
branch: r8/west-folk

The passage from Rautatientori to exits S and F (`domain/west-passage.js`) has nobody in it.

Done when: eight people come and go there by the clock alone, nobody passes a shut door or leaves the floor, and a phone stays well below 100,000 triangles. `node --test tests/west-passage.test.js`.

## Built

`simulation/west-folk.js`, an estimate like everybody else below ground. Four walk between the street and the western corridor of the station, two by S and two by F. Two come in by S, wait at the fork and leave by F. Two come from the station, wait at the fork and go back. All keep to the right.

About 5.6 of the eight are in the passage at a time, the others in the western corridor or behind a door.

## Measured

A walk through the app at the size of a phone, eight places, 16 moments at each: at most 88,952 triangles a picture, 82,299 without them, both looking from the bend towards the station. In the passage itself at most 34,079 instead of 12,250.

## Left

- Two who go the same way can walk very close together, unless the visitor is near (`tasks/make-way.md`).
- Whoever climbs the stairs of S or F keeps his place, one can walk through him there.

## What failed

- The line of a way is rounded by a quarter of every stretch (`trace` in `simulation/hall-folk.js`). Stretches of 40 m cut through the walls at the bends, so long ones get a point 1 m from either end.
- Waiting inside the bend of the fork, people stood in the way of those who go to S and F. They stand in the mouth of the way to Sokos now, which nobody walks because its door is shut.
