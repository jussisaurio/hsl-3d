# Edges as smooth as now with one sample instead of four
status: idea
priority: medium
area: performance

Step 5 of `tasks/compute.md`. In WebGL2 one sample saved a fifth to a third of the main pass, with edges unsolved. It has not been measured on WebGPU.

Budget: it must make the whole picture cheaper by at least 0.5 ms at 2880 x 1800 on an M4 Pro (a guess), or it is not worth it.

Done when: wires, railings and window bars are no worse in motion than now, in left and right pictures and a film, and the saving is measured in turns.

Notes: `tasks/webgpu-trial.md` tried a visibility buffer: cheaper from the air, dearer on the street, jagged edges. `tasks/phone-edges.md` and `tasks/sharper-city.md` are about the same edges.
