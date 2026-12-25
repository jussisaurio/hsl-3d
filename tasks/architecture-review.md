# How much the structure of the code stands in the way
status: review
priority: high
area: structure
branch: r8/architecture

The owner asked: "clarify how much our code architecture hinders working with the codebase effectively. we have like hundreds of js files etc, is that optimal? maybe LLMs have no trouble with that, humans might".

Done when: the question is answered with numbers from the files and from git, for a human and for an LLM separately, with at most five changes and what each breaks. Nothing is moved yet.

Counted on `r8/christmas` at fad31cdb, 25 December 2026. "This week" is the seven days before. The code of the app means everything the page, its workers and the service worker load.

## Verdict

**For a human.** The number of files is not the problem: most are short and do one thing. The problem is that seven tenths of the app lie in one flat folder, with bake scripts in between, and nothing says where to begin. Names like `look.js` or `streets.js` (which holds the lamps) do not help a stranger. Two files, `main.js` and `world.js`, know almost everything, and three of ten changes go through them. My guess is that a new person needs days to find their way, and that a map of one page would save much of that without moving any code.

**For an LLM.** Hundreds of short files are good for it: it searches by word and opens only what it needs. It loses time where a rule is written nowhere near the code, because it does not know that it should ask. It also loses time where many work at once: a quarter of this week's merges had a conflict, most often in `world.js`. The long documents are the worst part, because `ARCHITECTURE.md` and `PERFORMANCE.md` together are roughly 110,000 tokens (counted as four letters each) and have no index. The crew got about 1,300 changes in within a week, so the structure slows the work down but does not stop it.

## The numbers

| | Files | Lines |
|---|---|---|
| All code | 1,628 | 233,000 |
| The app | 828 | 116,000 |
| of it flat in the root | 484 | 81,000 |
| Tests (`tests/`) | 353 | 49,000 |
| Tools (`tools/`) | 221 | 34,000 |
| Bake scripts by name, in the root | 64 | 9,000 |

- **Size is fine.** Half of the files outside `tests/` and `tools/` have 93 lines or fewer. 33 have more than 500, and 7 of those more than 1,000: `main.js` 1,726, `style.css` 1,527, `vehicles.js` 1,458, `pedestrian-shader.js` 1,374, `world.js` 1,341, `facade-engine.js` 1,195, `reach/reach.mjs` 1,033.
- **Following one file is cheap.** A file of the app pulls in 3 files in the middle case, itself included. One in ten pulls in 38 or more.
- **The root is full because a plan stopped half way.** `ARCHITECTURE.md` names six owners (domain, adapters, simulation, application, presentation, infrastructure). `domain/`, `simulation/` and `application/` have folders and a check. `presentation/` holds 10,000 lines, the root 81,000, and no rule applies there.
- **Tools and bake scripts do not drown the app.** Tools and tests have folders of their own. Only the bake scripts lie between the files of the app. Of 211 JavaScript tools, 198 were changed in the last five days, and 6 are named nowhere else.
- **Dead code is next to nothing.** I found no file in the root without a use, though I did not open every script. Of 2,754 exported names, 5 are used nowhere. What looks dead are tools in the wrong place: 113 of the 597 JavaScript files in the root are not part of the app, 64 of them bake and build scripts, the rest mostly measuring tools such as `pan-control.js`, `street-residency.js` and `sustained-energy.js`. `PERFORMANCE.md` says how to run them. WebGL is not counted here, it goes out on `r8/no-webgl`.
- **Shaders in JavaScript strings:** 15,000 lines in 115 files, 13 % of the app. 187 of 293 such strings have JavaScript inside them, so they cannot simply become files of their own.

## Five changes of this week

"Had to be read" is a lower limit: the files of the app that existed and were changed. What else people opened is not in git.

| Change | Files touched | Had to be read | Of them changed by 10 lines or fewer |
|---|---|---|---|
| `metro.bin` on the live site (50b9ca8b) | 5 | 3 files, 700 lines | 3 |
| Kalasatama and Kulosaari (b7fd3c06) | 17 | 9 files, 3,000 lines | 6 |
| Lamps of the squares (f4b6ed32) | 25 | 16 files, 3,800 lines | 9 |
| Solid trees and posts (c27d69dd) | 28 | 15 files, 5,800 lines | 9 |
| Feet on the ground (abbd7903) | 44 | 28 files, 8,700 lines | 17 |

What the structure cost in each:

1. **`metro.bin`.** `domain/metro-line.js` called the plain `fetch`, which finds the file while we work and not in a release. The folder rule is only half of the reason. `domain/` may not import `asset-url.js`, but `ARCHITECTURE.md` also says that `domain/` has no network at all, and the check looks at imports only, so it said nothing. `look.js`, in the root and free to import, had the same fault for `waves.bin` since the first commit. The real cause: nothing told anybody that a plain `fetch` is wrong. `tests/asset-paths.test.js` does now. The repair broke one more test, mended in a0f333a7.
2. **The two stations** mostly went into new files. That is the structure at its best: 700 of 940 new lines lie in three of them. Trouble came from two branches that wrote `metro.js` and `public/metro.bin` at the same time (conflicts in 7616ab14 and 4f51a6b4).
3. **The lamps.** The forecourt stayed dark at the foot of a mast, because its paving in `world.js`, the pavement by the bus station and the market each had colours of their own and ignored the night map. One night map, and three surfaces that did not ask it.
4. **Trees and posts.** Before, the piers, the market and the bus transfer each had their own list of what is solid. The change replaced them by one. It is the cure for this kind of fault, not an example of it.
5. **Feet.** One question, "how high is the ground", had many askers who each had to say which level they mean. 17 of 28 files changed by ten lines or fewer. The quick path in `walkingSurface()` that never asked for bridges was a second answer nobody knew of.

So the bugs did not come from the number of files. They came from one question with two answers, and from rules that no check knew.

## Where changes meet

- **`main.js` or `world.js`** is in 298 of this week's 973 commits to JavaScript outside `tests/` and `tools/`. `main.js` imports from 140 files, `world.js` from 81.
- **Conflicts.** I repeated the 403 merges of the week: 106 had a conflict. Most often in `world.js` (20), `tests/fleet-buffers.test.js` (12), `ARCHITECTURE.md` (11), `main.js` (10), `tile.worker.js` (8) and `facade-engine.js` (7).
- **In `world.js`** 12 of 30 conflicting places are nothing but import lines. The file does five jobs: the shader of the ground, building and dropping tiles, streaming, light, and the questions "how high, what is above me, what stands near".
- **`tests/fleet-buffers.test.js`** holds fingerprints of whole vehicles. Two people who change different buses meet in the same lines.
- **`package.json`** was changed in 100 commits, 82 of them in one line: the list of 130 tests in `test:contracts`. Git merged it each time, but everybody has to know that the list exists.
- **Always together:** `vehicle-model.js` with `vehicles.js` (19 of 21), `wall-layout.js` with `facade-engine.js` (11 of 12), `monument-meshes.js` with `domain/monuments.js` (16 of 16), `branchwork.js` with `vegetation.js` (10 of 11). These pairs belong in one folder each.
- **The usual change is small:** 3 files outside tests and tools in the middle case, 11 in the worst tenth.

## Names a stranger does not understand

| Name | What it is |
|---|---|
| `streets.js` | The street lamps. The streets are in `road-strips.js` and `presentation/street-surface.js` |
| `look.js` | Colour of the air, the sky and the wakes of ships |
| `optics.js`, `temporal.js` | What happens to the finished picture: shade in corners, sharpness |
| `municipal.js` | Walls and roofs from the city's survey |
| `kirjatalo.js`, `keisarinnankivi.js`, `grilli.js` | A bookshop, a memorial, a grill kiosk |
| `souvenir.js`, `excursions.js`, `beat/`, `reach/` | The printed ticket, the side trips, the radio, how far one gets in a given time |

26 names exist twice, for example `metro.js` and `domain/metro.js`. That is a pattern (the rule in `domain/`, the drawing in the root), but it is not written down.

## What the crew says

I asked bridges, opening and shaders on the forum (#2261). None had answered after half an hour, they were busy with the switch to WebGPU. The question stays open there. What follows is older and was not asked for this review: the friction log (#55) of 24 December, where Jussi asked what makes work slower. Five of the crew listed 20 things.

- **Structure: 2 of 20, both from lead.** "Baked files that everyone rewrites" (the bakes of the houses have one file per topic in `props/` since then), and "main.js and tile.worker.js are in everybodys way. Nearly every branch touches them."
- **Most of the rest is the shared machine and the tools:** waiting for a quiet Mac or a turn to take pictures (building-kinds, lead, bridges, day-switch), measuring tools that misled (lead, day-switch), pictures taken before the city had loaded (transit).
- **One of them belongs to shaders in strings:** transit wrote that errors in the dusk shaders went unnoticed, because no test linked them. The same kind came back on 25 December (#1098, tree crowns that did not link at dusk). An editor does not see such a fault inside a string, only the check that links every program does.

## Five changes, by gain against danger

The danger for open branches was tried out: I moved the files in a throwaway copy, repaired every import by script and merged the eight branches that were open. Before any move four of them already have conflicts, in 9 files together.

1. **A map of one page on top of `ARCHITECTURE.md`.** "I want to change the lamps, a bus, a wall, what is solid, how high the ground is: start here, ask this function, run this test." The five rules nobody can guess go there too (`assetFetch`, no network in `domain/`, `surfaceAt` or `heightAt`, `lampsLit` or `daylight`, no `await` at the top level). Then the 206 long points move into one file per area. *Cost:* one page now, the split later, no code. *Breaks:* nothing. Branches that add a line to `ARCHITECTURE.md` meet the split once.
2. **No lists that everybody edits.** `test:contracts` finds its tests by a mark in the test file, and the fingerprints of vehicles go into one small file per vehicle, written by a command. *Cost:* small, two tests and one tool. *Breaks:* branches that change a vehicle write their fingerprint once more. It removes the second most frequent conflict.
3. **Bake scripts into `bake/`.** *Cost:* 72 files by script, their names in up to 83 other code files, 13 in `package.json` and 82 lines of Markdown. *Breaks:* no new conflict in the eight branches. A branch with a new bake script puts it into the wrong folder, which one test can say. *Gain:* the root holds the app and nothing else.
4. **Take two jobs out of `world.js`.** First the questions about a place (`roofAt`, `ceilingAt`, `closedAt`, `entranceFloor`, `freeCameraGround`, `wayGround`, `nearbyObstacles`), then the shader of the ground. *Cost:* medium, both read the list of loaded tiles, which has to move out first. Pictures and frame times before and after. *Breaks:* `r8/gpu-discard` and `r8/first`, which change `world.js`. Best right after both are in or dropped. *Gain:* the most frequent conflict, and one place for "how high" and "what is above me".
5. **The rest of the root into folders by subject** (houses, streets, people, vehicles, metro, sea, sky, picture), pairs that change together in one folder. Not by layer: a change goes through one subject and several layers. *Cost:* large in reach, small in thought: 589 files moved and imports changed in 790, by script, in one commit. *Breaks:* tried with eight folders, conflicts in the eight branches rise from 9 to 30 files, and up to 300 imports lead nowhere. So only on a day without open branches, or with the same script run on every branch first. *Gain:* large for a human, small for an LLM.

**Not worth it:** joining small files (size is not the problem), shaders in files of their own (most contain JavaScript), and a new framework or language on the way.

**My advice:** 1 and 2 now, 3 when it suits, 4 after `r8/gpu-discard`, 5 only if a human is going to work here regularly.

## What was done of it, 25 December

- **1 is in.** The page "Start here" stands on top of `ARCHITECTURE.md`, `PERFORMANCE.md` has an index by subject. `tests/start-page.test.js` fails when the page names a file or a note that is gone, or when a line of the index leads nowhere. The long record itself is not split yet. No human has tried the page.
- **2 is in.** A test is a quick check when its first line says `// One of the quick checks: npm run test:contracts`. It is the same set of 132 files as the list was. The fingerprints are in `tests/fingerprints/`, one file per vehicle, and `node tests/fleet-buffers.test.js --write` writes them. Neither adds a conflict in the 14 branches open at that hour. A branch that still adds its test to the old line in `package.json` gets a conflict there: put the mark into the test instead.
- **3 is ready and not run.** `node tools/move-bakes.js` says what it would do, `--write` does it and stages it: 91 files, among them all Python of the root. It adds conflicts with two open branches, `r8/no-webgl` (one line of `package.json`) and `r8/rautatientori` (`bake-metro-way.js`), so best after those two.
- **The move was rehearsed** in a throwaway copy. The architecture check and 126 tests pass there (those the move changes, and four more). Eight bakes run from the new place wrote exactly the bytes that are in the repository: entrances, walker, outlines, metro, squares, street kit, prints, face. The long bakes and those in Python were not run. Of the Python only the syntax, the imports of each other and the tests were checked. No build and no browser.
- **What failed:** the first version of the script rewrote every mention of a bake, and that met six branches in `ARCHITECTURE.md` and `vegetation.js`. Comments in the app and the long record now keep the bare name.

## Weak points of this review

- "Had to be read" comes from git and is too low. What was opened for nothing is not known, because the three I asked have not answered.
- Everybody who works here at the moment is an LLM. What is said about humans is judged from names and numbers. No person was watched.
- The move was tried with made-up folders, to see the effect on branches. It was not run or tested as an app.
- This repository is eleven days old. A week is most of its history.
