# A sea that belongs to this sky
status: review
priority: high
area: water
branch: r8/sea

Helsinki is a city by the sea, and the opening view is half water. The sky has volume since `living-sky`, the water has not followed: from the air it is one flat blue green, near the quay the waves repeat, the shore has no wet edge, and at night the lamps of the quays and ferries barely reach it.

Done when: pictures from the opening view, 340 m over the harbour, the quay of the market square and the deck of the Suomenlinna ferry, by day, at sunset, at night, in rain and in wind, before and after, show depth (shallow over light ground, dark over deep), wind streaks and calm lee sides that follow the observed wind, clouds and their shade on the water, long broken reflections of lamps, the Uspenski side and the Ferris wheel at night, foam where waves meet stone and behind ships, and ice where the data says ice. No visible repetition at any height. The street view does not get slower, the opening view by at most 3 %.

Notes: `sea-shader.js`, `water-view.js`, `reflection.js`, `cloud-sky.js`. Facts about depth only from data that is in the repository, otherwise the look of depth follows the distance to the shore and is described as such.

Done so far:
- Shade on the water. A shadow of a house or a cloud takes the sparkle of the sun and part of the light that comes back out of the water, less the lower the sun stands. The mirrored sky stays as it is.
- Wind. Waves, streaks and whitecaps follow the direction and the force the station reports (`sea-wind.js`), without a reading the breeze of before. When the wind turns the sea falls calm first, otherwise the whole pattern would swing around. Water behind houses and hills upwind lies calmer, from the open sky in the light field.
- No tiles from above: swell and chop are two sets each that never line up.
- Colour: less green, grey under a closed sky, and a low sun leaves the water to the colours of the sky.
- Night. `lamp-paths.js` draws the path of light of every lamp near open water into the small picture that the sea mirrors, also for the wheel and for Uspenski. The waves break it up. The moon leaves softer glints.
- Shore. The wet band on the quays climbs and falls with the swell, foam at stone grows with the wind and stays away from the lee.

What failed:
- The dark ragged shapes on the harbour at sunset were first blamed on the lightened cloud shade in `streetLight()` and then on the haze. Neither was it: one build and one picture with `?no-air` showed no difference. The shade of houses was multiplied on the finished water in `world.js`, mirrored sky included.
- Pushing the short waves about with the squalls, to hide their tiles, curled them like marble, worst in a light wind.
- At sunset the first darker body turned the harbour black. It mirrors more of the sky now instead.
- Lamp paths that add up made a searchlight of a row of lamps seen from its end. The brightest one wins now.
- Lamps beyond the far plane of the mirror picture were cut away, which was most of Kaivopuisto as seen from the market.

Measured, a54b4189 against d1beaace, by day, 1440x900 at density 2, milliseconds per drawing: street 4.20 and 4.21 (no difference), opening view 4.58 and 4.67 (+2.0 %), quay 3.18 and 3.25 (+2.1 %). Night, rain and snow were not timed. The opening scripts grow by about 1.1 KB.

Weak:
- From 340 m the harbour is still dark at night, only the basin at the market hall glows. Lamp paths there were either a false beam or not to be seen. The opening view has none, the sea mirrors no picture beyond 1,000 m.
- From the air 11 m/s looks only a little rougher than 5 m/s.
- The look of depth is the old one, 15 m from the shore, with new colours. There are no soundings in the repository.
- The wake of ferries is unchanged and was not looked at: the only ferry of the recording lies at the quay, and its deck looks at the town.
- The lee was not looked at by itself, only its rule was written.
- The open sea beyond the street tiles still mirrors the sky without clouds.
- The change of the wind was tested in numbers, not watched. Phones were not looked at.

Seen on the way, not touched: the painted ground reaches out from under the pontoons of the market and draws two dark bands in the water off Katajanokka (view 960,860,60,.06,1.9).
