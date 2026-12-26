# Clutter finds itself
status: active
priority: high
area: structure
branch: r8/clean

The owner wants dead code, copies and outdated documents out of the way of everybody else, and found by a command instead of by somebody who is watchful.

Done when: every kind of clutter that we know has a check that finds it without help, the list of known cases only gets shorter, and what is left in it has an owner or a reason.

## The check

`node tools/clean-check.js` takes 2 seconds, without a browser, a network or a build. `tests/clean-check.test.js` runs it as one of the quick checks, so it is part of `npm run test:contracts`, of the whole suite and of `tools/hand-in.js`. The test puts in one case of each kind on purpose and expects exactly that one.

| Kind | Finds | On 26 December | Now |
|---|---|---|---|
| module | files that only tests load, or nothing | 7 | 6 |
| export | exported names that nobody imports | 157 | 149 |
| tested | code that only tests use | 19 | 14 |
| unused | names declared or imported and never read | 52 | 11 |
| switch | switches in the address that nothing names | 0 | 0 |
| global | `__name` and `HSL_NAME`, only set or only read | 3 | 2 |
| uniform, define | in shaders, declared and never read, or asked for and never set | 0 | 0 |
| style | classes and ids in style sheets that no page has | 0 | 0 |
| script | commands in `package.json` that point to nothing | 0 | 0 |
| selector | tools that look for an element the app no longer has | 0 | 0 |
| document | documents that name files or commands that are gone | 17 | 0 |
| double | the same function in two files, from 120 characters on, also under other names | 18 | 14 |
| root | files in the root folder | 764 | 761 |

- `tools/clean-known.txt` holds what was there, one case a line, with cases of the branches that were open that morning. Something new fails. Something that is gone may stay in the list, so nobody has to touch the list to hand in work.
- `--lower` takes what is gone out of the list and never adds. Run it after a release, when the open branches are in. Before that it also takes out what they still bring.
- An exception stands in `allowed` in the tool, with its reason. There are six.
- A file counts only once git knows it (`git add`).
- Moving a file with known cases makes them new. Repair them on the way.

**What it does not find, on purpose:**

- Functions that are nearly the same. Only a true copy counts, names aside. Two that only look alike are often right to be two.
- An `id` in `index.html` without use: 13 were found by name, and at least the panels of the help get theirs put together at run time. All false alarms.
- Tasks that name files which are gone. They also name what is planned and what was thrown away on purpose. Of tasks only `npm run` commands are checked.
- A function that is called only by one that is dead. It shows once the first is gone.
- Whether a tool still runs. It only sees names.
- Files in `public/` that nobody asks for, because paths are put together in many ways.

## What the counting says

A build with Rollup, without shortening names, leaves out 700 lines of 904 modules. Most of them pack data for the bake scripts. So the app itself is nearly clean, and the clutter lies in the documents, in the tools and in what belonged to the photographs of the houses.

## Done

- Out: `balconies.js`, `sightlines.js`, `bake-sightlines.js`, eleven functions and constants nobody used, 40 unused names.
- `PERFORMANCE.md` from 3,157 to 2,368 lines: 26 sections about drawing with photographs became one with what they measured. The rest is in git, commit 0460d993.
- `CITY-DETAIL.md` says at its beginning that the photographs are no longer drawn.

## For others to decide

- **The photographs of the houses: about 4,200 lines and 345 MB.** `city_detail.py`, `district_*.py`, `openings.py`, `native_walls.py`, `window_infill.py`, `repeated_openings.py`, all of `tools/corridors/`, and `compile-detail.js`, `compiled-detail.js`, `detail-mesh.js`, `detail-flat.js` make or check `public/city/detail` (189 MB) and `public/city/walls` (156 MB). Nothing draws them. `build-pages.js` calls them a source for measuring, so everything stays until the owner says otherwise.
- **Published and never asked for:** 22 files in `public/city/night` (1.1 MB) and all but one of the 218 in `public/city/openings` (3.4 MB). Only the market front in `rooms.js` asks for its own. Found by reading the code, not in the network of a running page. No visitor waits for them.
- **`HSL_AHEAD` and `HSL_ONE_LANE`** in `gpu/context.js` are read and never set (webgpu).
- **`tools/stage.js` asks `typeof tilesReady`** in `main.js`, which does not import it. So `LAB.late()` always answers no (engine). Found by reading, not tried.

## Next

- The 11 unused names that are left lie in files with open work.
- 5 tools that no document names: `pasila-check.js`, `passage-check.js`, `stop-label-check.js`, `journey-position-check.js`, `bake-rail-names.js`. First see whether they still run.
- `rooms.js` still handles pages other than the market front, and nobody passes one.
- "Is this point inside the ring" is written ten times in the bake scripts, each a little different. One function in `domain/` would do. Prove it by baking the same bytes.
- `clamp` is written in 9 files of the app, one line each. Left alone: an import is no shorter.
