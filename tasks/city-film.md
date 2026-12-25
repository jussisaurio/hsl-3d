# A film that the city directs itself
status: review
priority: high
area: camera
branch: r8/film

The flyover is one fixed path. A visitor who opens the page for the first time should be able to press one button, or do nothing, and watch Helsinki as a film: shots that find real traffic, real light and real weather, cut and move like a camera crew would, and never repeat.

Done when: ten minutes of it run without a shot through a wall, a cut to a place that is not loaded, a pause or a dull moment, any touch gives the visitor the camera where it stands, and it draws no slower than the same views by hand.

## State

The button starts a film (`presentation/film.js`, loaded on demand); `?film` opens the page with it, `?flyover` links still play the fixed flight. `simulation/film-director.js` picks the shots, `film-shots.js` holds the nine live kinds, `film-sets.js` the places, `film-clearance.js` says what is in the way. With reduced motion every shot is a still camera with a dissolve.

On a visit with a title it begins by itself twelve seconds after that, if the address asks for nothing and nobody has touched, scrolled, typed or moved the pointer (`application/self-start.js`, one test for each condition). Not with reduced motion or saved data, and once in a visit. A line says that a touch takes over. Visits without a title never start it: whoever comes back wants a stop or a tram.

Round 8 added:

- **No pause at first use.** `presentation/rehearsal.js` draws new kinds off screen, small ones during a shot, large ones behind a short black before the cut.
- **Clean cuts.** The last picture stays on top as a copy until the next place has been drawn five times, 0.25 s at most. Before that a wet street was pale for one to three pictures, name signs showed the street of the last place and cars were missing. New streets have to stand for 0.7 s, and the place keeps its tiles until the cut.
- **From a passenger's seat** (`seat` in `film-shots.js`): tram or bus, where no wall is close for 13 s, more often in rain and at night. Trams on the Kruunusillat bridges are among them.
- **People on the ferry.** The camera beside a ferry rises until it looks over the rail at the open deck, and a ferry at its quay has a shot of its own (`berth`), because that is where it mostly is.

`node tools/film-check.js --sky 2026-06-21T20:00 --minutes 6 --hand 5` watches it, prints the numbers and saves contact sheets.

## Measured

In real time in Chrome, 1280 x 720, two runs of 4.4 minutes on a quiet machine. Memory after a garbage collection:

| | 24 Dec 15:05, dry | 5 Oct 19:40, rain |
| --- | --- | --- |
| heap at 20 s, 2 min, 4.4 min | 60, 80, 82 MB | 54, 70, 77 MB |
| GL programs | 115, 112, 117 | 102, 98, 103 |
| textures | 283, 314, 314 | 263, 295, 315 |
| buffers | 2421, 2982, 3169 | 1753, 2386, 2562 |
| frames per second | 60.0 | 59.9 |
| 99.9 % of frames within | 16.8 ms | 16.8 ms |
| longest frame, frames over 50 ms | 133 ms, 1 | 133 ms, 2 |
| cuts | 24 | 23 |

Heap and programs stand still after two minutes. Buffers still grow by 6 to 7 %, with the quarters that the film visits.

Faster than real time, six minutes each, rain and Christmas Eve on the last code: 31 shots each, 30 of them different, no wall or tree met, no cut to streets that do not stand, no cut that would carry the collected image over. Hand-over: the eye moves at most 0.46 m and the view turns at most 0.33 degrees between two pictures.

The first download grows by 0.54 KB of gzip, for the start by itself and the mount in a vehicle.

COLD

## What failed

- **A crash was live.** If an understudy stepped in while the plan was still being prepared, the director lost the plan, and every later picture threw: the map stood still. Seen once, about two minutes into an evening in rain. Fixed, with a test that fails without the fix.
- **One program for each frame cannot hide the large ones.** A cabin, the walls or the ground of a quay take the driver 180 to 280 ms each, in one piece. Hence the black. The first version was dark for up to 4.5 s at the start. Now the film opens on a view whose programs the title has built.
- **Positions in the feed jump** by several metres in one picture. Along the flank of a tram the camera evens that out, but once the tram jumped into the lens (`flank 4 28`, rain, seed 201). From a seat the view jumps with the vehicle, as on a ride by hand.
- Places come again after about five minutes. There are 19 of them.
- In quarters whose tiles are not bundled `film-check.js` shows bare ground, because it runs without the network.
- **A ferry leaving** has never been seen. The recording holds one ferry, and it lies at its berth.
- A walker, a cyclist or a car can stand in the foreground of a low camera. The director knows only the vehicles of the feed.
- At night Chrome sometimes reports `glGetProgramiv: Expected a program name`. Not traced to its source.
- Low cameras in unlit parks are dark at night.
- No depth of field and no music.
