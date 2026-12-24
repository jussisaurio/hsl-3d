# One command that compares two versions
status: review
priority: high
area: tools
branch: r5/tools

From the friction log of 24 December. Every agent wrote private scripts to photograph and time two versions, and most of them were wrong at first: pictures taken before the city had loaded, a camera over the islands instead of the street, timings that changed with the load of the machine, a dev server that reloaded in the middle.

Wanted: `node tools/compare.js <checkout or commit> <checkout or commit> --views street,rooftop` (names and own coordinates) that

- builds both sides (a commit in a temporary worktree, labelled with its hash), never uses a dev server, and removes what it created;
- waits until the city stands: tiles, light field and draw counts at rest, title and panels gone;
- writes pictures side by side with an enlarged difference, one sheet per view, at a chosen time of day, weather and pixel density;
- times each view by drawing it 40 times in one frame and waiting for the card, in turns, and prints the median and the spread;
- can follow a given vehicle id and second of the recording, or a named ride;
- finds a free line of sight to a building from its coordinates (`--at x,z`), so that nobody photographs the house in front;
- fails when the page reports an error or a shader does not link.

And a check that links every program at day, dusk and night (15:35 in December is dusk) and fails on any shader error. The vehicles did not compile at dusk for hours and no test said so.

Done when: the scripts under `tools/` cover what is listed, PERFORMANCE.md says which one to use, older tools that it replaces are gone, and two agents have used it.

Notes:
- `tools/stage.js` builds a version with a handle and holds the clock of the page, `tools/compare.js` and `tools/link-check.js` stand on it. PERFORMANCE.md has a table of which tool answers what.
- No worktree: `git archive` for the code, `git show` for the city data. A version costs 20 MB instead of 515. The disk was full on the day this was written.
- Failed: comparing pictures with the clock of the page running. Cars, cyclists, walkers, clouds and snowflakes remember where they have been, so the same version differed in 2 % of the pixels. Now all start again at one instant. A version against itself, seven views by day, two of them several times: usually identical, sometimes a few pixels by up to 3 of 255, and in `street` twice 0.01 % of the pixels by up to 91. The second time that was the print on one distant tram shelter. Why that print is not always the same is not known.
- Failed: the median of one pair of pages. Main against main at night came out 14 % apart, with a spread of 3 %, and never did it again. The cause is not known. Hence three pairs and ratios of neighbouring readings.
- With the present method 7e594bb7 against itself gives -0.1 % ± 0.4 in the street and +0.2 % ± 1.5 over the rooftops. 56fa352c against 7e594bb7 gives +9.4 % ± 0.5, +16.6 % ± 0.4 and from the air +0.7 % ± 0.4. The lead got 9, 16 and about even from a run of his own.
- Used by horizon, critic and the lead on the same day.
- Failed: the median of a against the median of b with the range as the doubt. The card changed speed under both, and a real difference of 15 % was called noise.
- Failed: the link check without a graphics card. In Chrome's software renderer two of three visits were not ready after a minute.
- The link check finds the fault it was asked for: 98a868a0^ (vehicles at dusk) fails, 1e5e4806, which has the repair, passes. It also fails on a type error put into vehicles.js on purpose. It covers a street, the harbour in snow and the inside of a tram. Materials that exist only elsewhere, such as trains and ferries from inside, are not covered.
- Open: in five early runs a page reported `glGetProgramiv: Program object expected`, once with the present way of asking, which leaves deleted programs out. Ten loads with a trap for it caught nothing. Whether the app or the tool asks is not known.
- Removed: `tools/grove-cost.js` and `tools/sunset-check.js`, which nothing called and `compare.js` covers. Kept, although they overlap: `idle-compare.js` (energy at rest of Pages builds), `street-cost.js` and `perf-lab.js` (cost of single passes), `shader-cost.js` (link time), `scene-cost.js` (cost per system), `tile-compare.js` (worker output).
- Not in it: phones, other browsers, movement through the city. `long-frames.js` covers late frames.
