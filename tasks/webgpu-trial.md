# Would a renderer of our own on WebGPU make the city faster and end the stutters?
status: active
priority: high
area: performance
branch: r8/webgpu

The graphics card is the limit, not our scripts: in 13 views it needs up to 16.65 ms for the slowest 5 % of frames, JavaScript at most 4.8 ms (`audits/2026-12-24/README.md`). Most pauses that are left come from the driver, which builds a WebGL program when it is first drawn. So faster scripts (Rust in WebAssembly) can win little, and a renderer that uses the card better might win a lot. WebGPU offers what WebGL lacks: pipelines built beside the page (`createRenderPipelineAsync`), compute shaders that cull small groups of triangles on the card, indirect draws, and room for a visibility buffer that shades every pixel once.

A trial, not a port: one page outside the release build that draws the buildings and the ground around the station from the shipped files, in WGSL written by hand.

Done when: a table answers, on the reference Mac in the quiet queue, for street, rooftop and aerial by day at the same number of pixels and samples: (1) milliseconds of the card for the same picture of the same content in WebGL and in WebGPU, (2) the longest pause when a pipeline as large as the wall shader is built while the camera moves, cold, (3) milliseconds of script, and a recommendation says port, port a part, or drop, with its price in work and the browsers that would be left out.

Notes:
