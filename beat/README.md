# Beat the tram

In **Side trips → Play**, pick a nearby heat or search the city. Starting leaves a ride, switches to Walk and faces the finish. Hold **Shift + W** or push the stick fully up during the three-second countdown. Stay on the marked pavement. **Escape** and **×** close the race and leave you in Walk. **R** starts a ride and **G** opens Side trips.

Each heat uses the tram currently shown on the map. The ticket labels live and recorded opponents. The runner receives a shorter lane of 23–48 m. The tram continues through the countdown. Both cross the same virtual plane, using the tram's displayed reference position. The lane and gate are simulated. The game has no real-world racing or pedestrian safety guidance.

The preview searches within 2.6 km of the in-app location. Starting rechecks the match, so the opponent can change. Eligibility uses the reported heading, speed, recent acceleration and age, plus enough remaining recording time. A slight thumb angle is straightened without increasing speed. The engine interpolates crossings and calls a tie within 0.35 seconds. It waits briefly for reports bracketing the feed clock before scoring. A stale signal, route change, implausible motion, replay wrap, background tab or unloaded street voids the result. A heat lasts at most 25 seconds after GO.

Only the menu and integration hooks load ahead of selection. The engine, 1,463 course candidates and race artwork load on demand. The race uses the existing animation frame, position stream, walking controls and lifecycle events. It opens no connection and saves no score.

## Checks

Run from the repository root.

```sh
node --test beat/beat.test.mjs tests/trip-menu.test.mjs tests/suspension.test.js
node beat/prove-beat.mjs --quick
node beat/prove-beat.mjs
node beat/check.mjs
```

The quick simulation exercises six starts at Rautatientori in the checked-in replay. It uses actual keyboard and touch movement, rail alignments and building masks on a flat reference elevation. The full simulation checks starts across the recording. Neither models every dynamic obstacle.

The browser check requires Chrome. It uses an isolated Vite server, pins the initial replay instant while controls and scenery load and releases the real app clock for the race. It exercises ride transitions, an interrupted race and a rematch, desktop keys and an emulated phone touch stick. It writes screenshots to a temporary directory or the path in `BEAT_OUT`. Run separately from performance benchmarks.

## Data

Run `node beat/bake-beat.mjs` to regenerate the course index after changing map or route data. Candidate lanes use the project's OpenStreetMap footways, road and rail clearances, building footprints, HSL route geometry and stop names. Map coverage and trip reports can be incomplete. The finish is independent of real stops.

Derived data uses © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0 and [HSL](https://www.hsl.fi/en/opendata) via Digitransit under CC BY 4.0. See `public/credits.html`.
