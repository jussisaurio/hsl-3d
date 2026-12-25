# WGSL made at build time
status: active
priority: critical
area: performance
branch: r8/gpu-wgsl

`gpu/context.js` hands over the final GLSL of every program (`gpu/interface.js`). Translating it takes about 5 ms a program, and that must not happen in the visitor's browser. Part of `tasks/webgpu-renderer.md`.

Done when: a table made at build time holds the WGSL of every program of the city, by day, dusk and night, with snow and rain, outside and on board. A program that is not in it is translated in a worker and reported, and a check fails for it. Every WGSL compiles in WebGPU in a test. The size of the download is written down here.

- [x] several colour outputs, points as squares (`tests/gpu-wgsl.test.js`)
- [x] `gpu/words.js`: `wordsNow`, `wordsFor`, the worker (`tests/gpu-words.test.js`)
- [x] a tour that writes down every program and pipeline, opening view and street first (`tools/program-tour.js`)
- [ ] the whole tour, all 29 views
- [x] uniforms: one block for each program stays, measured below
- [x] the table in the build (`gpu/shipped-words.js`), and the check for programs that are missing in it (`--against`)
- [ ] the release makes the tour by itself when the shaders have changed (`tools/release-steps.js`), once WebGPU is what visitors get
- [x] day and dusk share their text in the table
- [ ] fewer programs: merge those that differ only a little

Notes:

- The city has four programs with points, not two: lamps from afar, Christmas lights, trees from afar, stars.
- Points and several outputs were drawn with WebGL2 and WebGPU from the same GLSL (4 points, 3 images of 64x48): no pixel differed, also where the edge cuts a point.
- The 57 different programs in the captures of the trial all compile in WebGPU. One did not at first: WGSL has no minus in front of a matrix.
- How it goes: `tools/program-tour.js` visits the opening and the views of `tools/switch-views.js` with `?webgpu`, by day, at dusk and at night. The page itself says which programs it asked for (`HSL_WORDS`) and which pipelines it drew with (`HSL_GL.recipes()`). `--compile` builds them all on a device with a phone's limits. `--ship` leaves the table in `.words/`, named after the mark of the shaders. `build-pages.js` takes it only for exactly these shaders, and says so when there is none.
- A program is found by a hash of its GLSL and whether it draws points. Attributes that arrive as whole numbers need no entry of their own: the shader converts every attribute, so only one word differs, and it is changed when somebody asks.
- The web server packs with gzip, which looks back 32 KB. Each function is written down once, and functions of the same name stand together. 57 programs: 381 KB as plain JSON, 233 KB with shared functions, 184 KB sorted.
- Uniforms by scene, material and object were considered and dropped. Street, 204 draws: 1,042 bytes a draw on average, 1,968 at most, 227 KB a picture. Copying 210 blocks of 1.5 KB takes under 0.01 ms in Node. One block is simpler and costs nothing worth saving.
- Phones: only about half of Android devices take more than 16 values from the vertices to the pixels (forum #2056). The coach had 18. Small values of one kind now share a place, and no program of the captures needs more than 15.
- Why the download is large: of 1,677 KB for opening and street, 1,124 KB were text that only one program uses. Day and dusk had the same body twice, with another name for the entry, another word for `daylight` and helper variables numbered through. Evened out in the table, 319 KB with gzip became 234 KB for 179 programs and 195 pipelines. Every program comes back exactly as it was translated.
- 170 of these 179 programs are different. The other nine differ only in defines that nobody uses. The families with the most variants: Three's own basic materials, buses and trams (kind of vehicle, glass or body, day or dusk), and small lit things with one or two sides.
- The mark of the shaders depended on the folder of the checkout, because `shader-build.js` sorted Three by a path cut at the wrong place. A table from a tour would never have fitted the release. Repaired, with a test.
- The release build was opened with WebGL and 80 of its 95 programs were in the table of one street view. Most of the others were the flat map, which keeps its own WebGL. The rest was the plain opening view, which is now the first stop of the tour.
