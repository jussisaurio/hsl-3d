# A film that the city directs itself
status: active
priority: high
area: camera
branch: r6/film

The flyover is one fixed path. A visitor who opens the page for the first time should be able to press one button, or do nothing, and watch Helsinki as a film: shots that find real traffic, real light and real weather, cut and move like a camera crew would, and never repeat.

Done when: ten minutes of it run without a shot through a wall, a cut to a place that is not loaded, a pause or a dull moment, any touch gives the visitor the camera where it stands, and it draws no slower than the same views by hand.

## State

The button starts a film (`presentation/film.js`, loaded on demand); `?film` opens the page with it. `simulation/film-director.js` picks the shots, `film-shots.js` holds the live ones, `film-sets.js` the places, `film-clearance.js` says what is in the way. `node tools/film-check.js` watches ten minutes and saves contact sheets.

It does not start by itself. People leave this map open to watch one stop or one tram, and a film that takes the camera from them would be a fault.

## What comes next

- Ten minutes by evening, night, snow, rain and on a phone; look at every sheet.
- Check the hand-over frame by frame, also after a long lens.
- A dip in the sound on a cut.
- Ten minutes in a real browser with a frame log.
- `tools/city-check.js` and a section in ARCHITECTURE.md.
