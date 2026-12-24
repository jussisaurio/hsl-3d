# Rain that wets the city
status: review
priority: high
area: weather
branch: r6/rain

Critic, 24 December (forum topic #248): in rain the asphalt only turns black. It mirrors no sky, no walls and no lamps, there are no puddles, walls stay sunny cream under a grey sky, and the drops are a few dozen identical white needles.

Done when: by day and at night wet streets mirror sky, house fronts, lamps, signals and vehicles, with puddles where the ground is low, walls lose their sun under a grey sky, rain has depth, and the time per drawing in rain is within 10 % of a dry street and unchanged in dry weather.

## State, 24 December

Done on r6/rain, with r5/join of nine in the evening merged in. How it works: `PAVING.md` and the entry "Rain" in `ARCHITECTURE.md`. The files are `wet-street.js`, `wet-mirror.js` and `rain-veil.mjs`.

- The dry street view by day is the same picture to the pixel as before. All 1,157 offline tests pass.
- Time: Kaivokatu at night, camera turning, quiet machine, rain against dry within one build. Before the savings 3.87 against 3.42 ms (+13 %). With a trace after every second drawing, 3.61 against 2.95 ms (+22 %) in one run and 3.66 against 3.42 ms (+7 %) in the next. The dry page alone differs by 16 % between two loads, so the limit of 10 % is not proven. Leaving out the mirror, the sheets, the drops or the splashes changed nothing that could be measured. Leaving out the film saved 0.15 ms. The last changes to the look came after these runs. With the camera at rest, before the savings, rain and dry took the same time.
- There is no timing against r5/join and none by day on a quiet machine. The lead times every merge.

What failed on the way:

- Rays that left the picture sideways, or met the street further up a hill, mirrored the ground in itself and grew white. They now follow the edge, a hit has to lie above the street, and lamps far off get no extra light.
- Taking lamps from the averages in the lamp field gave spots where no lamp hangs. `nearestLamps` uses the real ones.
- A film cover that followed the broad wear of the asphalt looked like camouflage.
- The images of the mirror stayed in memory after the street had dried. The test found it.

Still weak, and what comes next:

- The browser reported "glGetProgramiv: Expected a program name, but found a shader name" once in each of two early runs, both Esplanadi at night in rain. Not seen in the later runs, cause unknown. Look at `programReady` first.
- The mirror only knows what the picture shows. House fronts above its upper edge are a blur, and the back of things is missing.
- Straight down, asphalt shows little water by day, and the edges of puddles are grainy close by.
- Walls lose their warm light but do not get wet. That belongs in `facade-engine.js`.
- Not looked at: phones, a rainy street while it dries, and a moving tram in the mirror together with the collected image of r5/sharp.
- Umbrellas and tyre spray still link their programs when they first appear.
