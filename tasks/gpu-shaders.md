# WGSL made at build time
status: active
priority: critical
area: performance
branch: r8/gpu-wgsl

`gpu/context.js` hands over the final GLSL of every program (`gpu/interface.js`). Translating it takes about 5 ms a program, and that must not happen in the visitor's browser. Part of `tasks/webgpu-renderer.md`.

Done when: a table made at build time holds the WGSL of every program of the city, by day, dusk and night, with snow and rain, outside and on board. A program that is not in it is translated in a worker and reported, and a check fails for it. Every WGSL compiles in WebGPU in a test. The size of the download is written down here.

- [x] several colour outputs, points as squares (`tests/gpu-wgsl.test.js`)
- [ ] `gpu/words.js`: `wordsNow`, `wordsFor`, the worker
- [ ] a tour that writes down every program, opening view and street first
- [ ] the table in the build, and the check for programs that are missing in it
- [ ] fewer programs: merge those that differ only a little

Notes:

- The city has four programs with points, not two: lamps from afar, Christmas lights, trees from afar, stars.
- Points and several outputs were drawn with WebGL2 and WebGPU from the same GLSL (4 points, 3 images of 64x48): no pixel differed, also where the edge cuts a point.
- The 57 different programs in the captures of the trial all compile in WebGPU. One did not at first: WGSL has no minus in front of a matrix.
