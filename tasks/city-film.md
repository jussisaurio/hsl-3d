# A film that the city directs itself
status: review
priority: high
area: camera
branch: r6/film

The flyover is one fixed path. A visitor who opens the page for the first time should be able to press one button, or do nothing, and watch Helsinki as a film: shots that find real traffic, real light and real weather, cut and move like a camera crew would, and never repeat.

Done when: ten minutes of it run without a shot through a wall, a cut to a place that is not loaded, a pause or a dull moment, any touch gives the visitor the camera where it stands, and it draws no slower than the same views by hand.

## State

The button starts a film (`presentation/film.js`, loaded on demand); `?film` opens the page with it, `?flyover` links still play the fixed flight. `simulation/film-director.js` picks the shots, `film-shots.js` holds the seven live kinds, `film-sets.js` the places, `film-clearance.js` says what is in the way. With reduced motion every shot is a still camera with a dissolve.

It does not start by itself. People leave this map open to watch one stop or one tram, and a film that takes the camera from them would be a fault.

`node tools/film-check.js --sky 2026-06-21T20:00 --minutes 6 --hand 5` watches it, prints the numbers and saves contact sheets.

## Measured

On the recording, nine films of six minutes on the last code: June evening, December dusk and night, April morning, overcast, rain, snow, a phone, still pictures.

- 30 to 33 shots each, about half of them places and half running vehicles. No fault in any film: no wall, tree or vehicle met, no cut to streets that did not stand.
- Hand-over, ten times: the eye moves at most 0.26 m and the view turns at most 0.22 degrees between two pictures.
- Jolts: tracking shots used to jump 0.3 to 0.5 m at the joints of a route, now less than 0.08 m.
- Real time in Chrome, 1280 x 720, pieces of 1 to 1.5 minutes: 60 frames per second, 99 % of frames within 16.8 ms, evening and night.
- The first download grows by 0.9 KB of gzip. The film itself loads on demand.

## What failed

- **Long frames when the system has not kept the GPU pipelines yet.** In 5 of 16 evening pieces the longest frame took 150 to 233 ms, usually at the cut to the first vehicle, sometimes within a shot. A trace shows one WebGL flush in the GPU process and an idle page. PERFORMANCE.md describes the same stall for a first ride. In the runs by hand the longest frame was 33 ms, so the limit of the brief is not met on a cold start.
- **Ten minutes in one go in real time** have not been run, only pieces.
- **No shot from a passenger's seat.** The shot along the flank of a tram stands in for it.
- **A ferry leaving** has never been seen. The recording holds one ferry, and it lies at its berth. The shot passes a test with a made-up ferry under way; it needs a look at the live feed.
- A walker, a cyclist or a parked car can stand in the foreground of a low camera. The director knows only the vehicles of the feed.
- Trams in the feed jump by up to 3 m in one picture. The camera evens that out, so the tram slips a little in a shot along its flank.
- Once in the rain a tram was missing from the first picture of its shot (`glide 4 26`). Not explained.
- At night Chrome sometimes reports `glGetProgramiv: Expected a program name`. The film does not touch GL. It has not been traced to its source.
- Low cameras in unlit parks are dark at night.
- No depth of field and no music.
- `tools/city-check.js` starts and stops the film and goes through all its views without an error, then ends with `Missing /ortho/`. The app no longer loads those pictures and `perf-budget.js` forbids them, so that line was out of date before this branch. Left as it is.
