# Compute shaders: what we build once the city runs on WebGPU
status: idea
priority: high
area: graphics

The owner wants the move to WebGPU finished first (`tasks/webgpu-renderer.md`) and then the largest visible steps that compute shaders allow. Nothing here goes into the move itself.

In order of what a visitor would notice most. None of it is measured unless it says so:

1. Light that bounces: a sunlit wall lights the street, shop windows and headlights light walls and wet asphalt. Many real lamps per view, sorted into tiles or clusters by a compute pass.
2. Light in the air: glow around lamps in snowfall, beams between houses, sea fog over the harbour, in one coarse volume that is filled per frame.
3. Surfaces that remember: tracks of trams and people in snow that fill again, puddles that grow and dry, wakes in the harbour.
4. Large crowds and flocks that are moved and sorted on the card.
5. A sharper picture for less: better smoothing of edges, one sample instead of four (a fifth to a third of the main pass in WebGL2, edges unsolved), fewer pixels shaded.

What the trial measured (`tasks/webgpu-trial.md`): culling groups of triangles on the card saved nothing. A visibility buffer took 1.38 ms instead of 3.59 ms for walls and ground from the air, but lost on the street and had jagged edges.

Done when: each of the five has a task of its own with a budget in milliseconds, or a `Dropped:` line with the reason.

Notes: start with 1 and 2 together in December at dusk, where the city is seen most and lamps matter most. Nothing may claim something about Helsinki that is not in the data.
