# A sea that belongs to this sky
status: active
priority: high
area: water
branch: r8/sea

Helsinki is a city by the sea, and the opening view is half water. The sky has volume since `living-sky`, the water has not followed: from the air it is one flat blue green, near the quay the waves repeat, the shore has no wet edge, and at night the lamps of the quays and ferries barely reach it.

Done when: pictures from the opening view, 340 m over the harbour, the quay of the market square and the deck of the Suomenlinna ferry, by day, at sunset, at night, in rain and in wind, before and after, show depth (shallow over light ground, dark over deep), wind streaks and calm lee sides that follow the observed wind, clouds and their shade on the water, long broken reflections of lamps, the Uspenski side and the Ferris wheel at night, foam where waves meet stone and behind ships, and ice where the data says ice. No visible repetition at any height. The street view does not get slower, the opening view by at most 3 %.

Notes: `sea-shader.js`, `water-view.js`, `reflection.js`, `cloud-sky.js`. Facts about depth only from data that is in the repository, otherwise the look of depth follows the distance to the shore and is described as such.

Done so far:
- Shade on the water. A shadow of a house or a cloud takes the sparkle of the sun and part of the light that comes back out of the water, less the lower the sun stands. The mirrored sky stays as it is.

What failed:
- The dark ragged shapes on the harbour at sunset were first blamed on the lightened cloud shade in `streetLight()` and then on the haze. Neither was it: one build and one picture with `?no-air` showed no difference. The shade of houses was multiplied on the finished water in `world.js`, mirrored sky included.
