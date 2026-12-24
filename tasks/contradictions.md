# Things that contradict each other
status: review
priority: medium
area: experience
branch: r6/sense

Critic, 24 December:
- Recorded rides show 21:35 on the clock in full sunshine.
- Walk opens with a pixel dashboard (KAHVI, SISU, SAUNA) over the lower middle of the picture (#263). It should be hidden and turn up as a secret.
- The aurora link opens on a view without any sky (#277).
- The same bench, bin and flower tub stand everywhere in the same threes, some scattered over lawns (#278).

Done when: clock and light agree in every ride, Walk starts with a free view and the dashboard can be found by those who look for it, the aurora link starts under the aurora, and street furniture stands where the data has it or not at all.

## What changed

- **Clock and light.** A recording shows its date and no running seconds ("13 Dec 21:35"). A recorded ride opens in the light of its own hour. Whenever the light is not that of the hour, a note beside the clock says so (`presentation/sky-note.js`). On phones the clock is hidden, there only the word Replay tells.
- **Walk.** The view is free. The dashboard comes with a second press on Walk (mouse, touch or Enter), or with its old codes. After 250 m on foot a small cup on the button hints at it. Leaving Walk forgets everything.
- **Links.** `?aurora` starts low over the South Harbour, looking north. `?sunset`, `?christmas`, `?rain` and `?esplanadi=` had the same fault and now open where the sight is. `?snow` stays above the city. `?station=`, `?harbor=`, `?district=` and `?sky=` were looked at and left alone.
- **Street furniture.** 38,420 pieces became 10,917, the file 335 KB became 114 KB. Bins, racks and bollards stand only where OpenStreetMap has them. Tables need a mapped cafe, restaurant or bar, flower tubs belong to tables. The map tiles hold no benches, so single ones by paths, promenades and quays remain illustrative.
- **Market huts** had snow on their roofs over bare cobbles. Now it lies there only while it lies on the square.

Tests: `tests/clock-and-light.test.js`, and in `tests/street-kit.test.js` that mapped pieces stand near their map point and nothing comes in sets.

## What failed

- Asking for the nearest edge at every candidate made the bake take minutes. One question per map point takes 17 s for all tiles.
- Benches 2.6 m from the middle line of a path stood in the middle of the 12 m wide promenade. They now look for the lawn first.
- `tools/navigation-check.js` stops at the Kasarmitori wall: 0.23 s of flight carry the camera 4.7 m past the place where the walker was stopped. The state before this branch does the same, and stops one assertion earlier (0.94 m walked instead of more than 1 m).
- `tools/touch-controls-check.js` stops at the line name in the ride sheet at 320 or 844 px width, also before this branch.

## What comes next

- The two checks above. Whether the flight goes through a wall or only past a piece of furniture is not known.
- The startup script grew by 0.44 KB gzip (261,318 to 261,755 bytes), a little more than the 0.3 KB wanted.
- Drawing time was not measured.
- Tables and parasols stand outside in December and in snow. The models belong to street-kit.js.
- `?district=` without a view opens close to a shop front.
- The needles of the market tree keep a little rime without snow.
- Fewer benches mean fewer places for people to sit. Nobody has counted the sitters.
