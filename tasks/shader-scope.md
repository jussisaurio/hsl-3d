# See what a shader costs without a quiet machine
status: review
priority: high
area: performance
branch: r6/shaders

One small function in the distant windows (`distantRoom` in `facade-engine.js`, five lines that run at night only) made the rooftops 30 % slower by day, 6.90 to 8.97 ms. It took six builds and an hour in the queue to find. Such steps come from the compiler: registers, spills, branches it flattens. Xcode is on this machine, so the translated Metal source of each program can be compiled and its registers, instructions and spills read off.

Done when: one command prints for each program and variant what the compiler made of it and what changed against another commit, the numbers explain the known step above, a check fails when a program crosses such a step, and `tasks/facade-time.md` is reached with its help.

Notes (24 December):

- `node tools/shader-scope.js . main --views rooftop,street --time` prints the table. `PERFORMANCE.md`, "Calls and loops in large shaders", has the proof. The step was a function that was no longer inlined. With two versions the second says what changed.
- `--check` fails on a call. It needs macOS and Chrome, so it is not part of the offline tests.
- Failed: the rule "loops are slow", taken from one case. It held for `roofing()` only. Coaches written out cost the street 24 %, sun taps gained nothing, boats cost 3 %. No number of the compiler tells these apart, so the tool cannot see every step.
- Failed: registers, spills and instruction counts as an explanation. Few long readings or minima as a timing method on a busy machine: only pairs in one page held. `getTranslatedShaderSource` is empty for programs from Chrome's cache, so they are translated again in a blank page.
- Not reached: the check sees calls, not every step. The loop of the roofs was found by leaving parts out and timing, not by a number of the compiler.
- What the shaders cost by day at 910ee842, in ms saved when one is left out. Opening 5.65 in all: distant walls and roofs (`municipal.js`) 1.52, ground from the air (`world.js`) 0.81. Street 4.95: street surface 0.65, near walls 0.57, ground 0.18. Rooftops 5.60: near walls 1.32, distant ones 0.23, trees 0.17. Aerial 6.15: distant walls 1.87, ground 0.58 and 0.25. Readings include JavaScript.
- What comes next: the distant walls, now the dearest in the opening and from the air, find out what makes some loops dear, and a ride view (`cabinMirror()` is called, not inlined, in two programs of the interior).
