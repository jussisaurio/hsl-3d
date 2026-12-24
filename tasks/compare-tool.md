# One command that compares two versions
status: active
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
