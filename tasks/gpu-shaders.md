# WGSL made at build time
status: active
priority: critical
area: performance
branch: r8/gpu-wgsl

`gpu/context.js` hands over the final GLSL of every program (`gpu/interface.js`). Translating it takes about 5 ms a program, and that must not happen in the visitor's browser. Part of `tasks/webgpu-renderer.md`.

Done when: a table made at build time holds the WGSL of every program of the city, by day, dusk and night, with snow and rain, outside and on board. A program that is not in it is translated in a worker and reported, and a check fails for it. Every WGSL compiles in WebGPU in a test. The size of the download is written down here.

- [x] several colour outputs, points as squares (`tests/gpu-wgsl.test.js`)
- [x] `gpu/words.js`: `wordsNow`, `wordsFor`, the worker (`tests/gpu-words.test.js`)
- [ ] a tour that writes down every program, opening view and street first
- [x] uniforms: one block for each program stays, measured below
- [ ] the table in the build (`gpu/shipped-words.js`, written, not yet used), and the check for programs that are missing in it
- [ ] fewer programs: merge those that differ only a little

Notes:

- The city has four programs with points, not two: lamps from afar, Christmas lights, trees from afar, stars.
- Points and several outputs were drawn with WebGL2 and WebGPU from the same GLSL (4 points, 3 images of 64x48): no pixel differed, also where the edge cuts a point.
- The 57 different programs in the captures of the trial all compile in WebGPU. One did not at first: WGSL has no minus in front of a matrix.
- How it goes: `tools/program-tour.js` visits the views of `tools/switch-views.js` by day, at dusk and at night and writes down the GLSL of every program. `--ship` leaves the table in `.words/`, named after the mark of the shaders. `build-pages.js` takes it only for exactly these shaders, and says so when there is none.
- A program is found by a hash of its GLSL and whether it draws points. Attributes that arrive as whole numbers need no entry of their own: the shader converts every attribute, so only one word differs, and it is changed when somebody asks.
- The web server packs with gzip, which looks back 32 KB. Each function is written down once, and functions of the same name stand together. 57 programs: 381 KB as plain JSON, 233 KB with shared functions, 184 KB sorted.
- Uniforms by scene, material and object were considered and dropped. Street, 204 draws: 1,042 bytes a draw on average, 1,968 at most, 227 KB a picture. Copying 210 blocks of 1.5 KB takes under 0.01 ms in Node. One block is simpler and costs nothing worth saving.
- Phones: only about half of Android devices take more than 16 values from the vertices to the pixels (forum #2056). The coach had 18. Small values of one kind now share a place, and no program of the captures needs more than 15.
