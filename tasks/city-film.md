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

- **Fewer pauses at first use.** `presentation/rehearsal.js` draws new kinds off screen, small ones during a shot, large ones behind a short black before the cut.
- **Clean cuts.** The last picture stays on top as a copy until the next place has been drawn five times, 0.25 s at most. Before that a wet street was pale for one to three pictures, name signs showed the street of the last place and cars were missing. New streets have to stand for 0.7 s, and the place keeps its tiles until the cut.
- **From a passenger's seat** (`seat` in `film-shots.js`): tram or bus, where no wall is close for 13 s, more often in rain and at night. Trams on the Kruunusillat bridges are among them.
- **People on the ferry.** The camera beside a ferry rises until it looks over the rail at the open deck, and a ferry at its quay has a shot of its own (`berth`), because that is where it mostly is.

`node tools/film-check.js --sky 2026-06-21T20:00 --minutes 6 --hand 5` watches it, prints the numbers and saves contact sheets.

## Measured

On r5/join a4da35bc with this branch, in real time in Chrome, 1280 x 720, 4.4 minutes each on a quiet machine, counted from the press of the button. Memory after a garbage collection:

| | 20 June 14:00 | 24 December 19:00 |
| --- | --- | --- |
| heap at 20 s, 2 min, 4.4 min | 61, 92, 100 MB | 68, 92, 92 MB |
| GL programs | 105, 107, 110 | 100, 102, 102 |
| textures | 243, 283, 320 | 323, 349, 339 |
| buffers | 2091, 2617, 2964 | 1816, 2299, 2607 |
| frames per second | 59.7 | 60.0 |
| 99.9 % of frames within | 33.3 ms | 16.8 ms |
| frames over 50 ms | 8 | 1 |
| of these after the first shot began | 2 (167 and 83 ms) | 1 (167 ms) |
| cuts | 22 | 22 |

Both runs still had a preparation before the first shot that is gone now (see below). It caused six of the eight long frames by day, all in the first 2.4 s. Without it a system that has kept no pipeline stops for 100 to 250 ms at the first cut, in two of four runs again for 183 ms a little later. That stall was always there: an earlier measurement here left out the first half second and missed it.

Buffers still grow with the quarters that the film visits, by 13 % in the last two and a half minutes. No run of more than 4.4 minutes was made.

Faster than real time, `film-check.js` with five minutes each on 21 June 14:00 (seed 306) and 24 December 22:00 (seed 304): 26 and 23 shots, all different, no wall, tree or vehicle met, no cut to streets that do not stand. Earlier seeds showed a bus window that went through a house at Kamppi, a tram 0.35 m from the lens beside its published line, twigs inside a window and posts before the lens. Each has its rule now. The night sheet is one step older than the rule for twigs.

`npm run test:offline`: 1,383 tests pass.

## What failed

- **A crash was live.** If an understudy stepped in while the plan was still being prepared, the director lost the plan, and every later picture threw: the map stood still. Seen once, about two minutes into an evening in rain. Fixed, with a test that fails without the fix.
- **One program for each frame cannot hide the large ones.** A cabin, the walls or the ground of a quay take the driver 180 to 280 ms each, in one piece. Hence the black. The first version was dark for up to 4.5 s at the start. Now the film opens on a view whose programs the title has built.
- **Preparing the first view of the city from above.** `aerial-cache.js` draws it without multisampling, which is a pipeline of its own for each program. Drawing these one by one before the first shot was meant to hide the 100 to 250 ms at the first cut. Cold and in turns, two runs each by day and by night on a quiet machine, it made 16 to 21 stops of up to 350 ms instead of 1 to 5, and began two seconds later. Taken out.
- **Positions in the feed jump** by several metres in one picture. Along the flank of a tram the camera evens that out, but once the tram jumped into the lens (`flank 4 28`, rain, seed 201). From a seat the view jumps with the vehicle, as on a ride by hand.
- Places come again after about five minutes. There are 19 of them.
- In quarters whose tiles are not bundled `film-check.js` shows bare ground, because it runs without the network.
- **A ferry under way** has never been seen. The recording holds one ferry, and it lies at its berth. Only that shot is judged by its picture, the other one by its test.
- A walker, a cyclist or a car can stand in the foreground of a low camera. The director knows only the vehicles of the feed.
- At night Chrome sometimes reports `glGetProgramiv: Expected a program name`. Not traced to its source.
- Low cameras in unlit parks are dark at night.
- A cut of less than 50 m in almost the same direction keeps the collected image of the shot before (`glide 11 44`, night, seed 304). The copy covers the first five pictures. `temporal.js` can clear itself, but `optics.js` does not offer that yet.
- When the recording begins again, a shot ends early. A live feed does not do that.
- No depth of field and no music.
