# A film that the city directs itself
status: active
priority: high
area: camera
branch: r6/film

The flyover is one fixed path. A visitor who opens the page for the first time should be able to press one button, or do nothing, and watch Helsinki as a film: shots that find real traffic, real light and real weather, cut and move like a camera crew would, and never repeat.

Done when: ten minutes of it run without a shot through a wall, a cut to a place that is not loaded, a pause or a dull moment, any touch gives the visitor the camera where it stands, and it draws no slower than the same views by hand.

## State

The button starts a film (`presentation/film.js`, loaded on demand); `?film` opens the page with it, `?flyover` links still play the fixed flight. `simulation/film-director.js` picks the shots, `film-shots.js` holds the seven live kinds, `film-sets.js` the places, `film-clearance.js` says what is in the way. With reduced motion every shot is a still camera with a dissolve.

It does not start by itself. People leave this map open to watch one stop or one tram, and a film that takes the camera from them would be a fault.

`node tools/film-check.js --sky 2026-06-21T20:00 --minutes 6 --hand 5` watches it, prints the numbers and saves contact sheets.

## What comes next

- A shot from a passenger's seat. The shot along the flank of a tram stands in for it.
- Ten minutes in one go in real time.
