# Draw the city with WebGPU, so that nothing freezes when it is first seen
status: active
priority: critical
area: performance
branch: r8/gpu

WebGL stops the picture for 0.43 to 0.5 s when a large shader is drawn for the first time, WebGPU does not (`tasks/webgpu-trial.md`). To hide that, the loading screen draws every program once and has become long. The owner decided on 25 December 2026: the city moves to WebGPU, WebGL does not have to survive, and browsers without WebGPU get a short, friendly page.

The cut is below Three: `gpu/context.js` has the methods of a WebGL2 context and speaks WebGPU underneath. Scene, materials and passes stay as they are. The contracts are in `gpu/interface.js`.

Done when: the city runs on WebGPU alone with the same picture as `main` in the views of the comparison tool, by day, dusk, night, rain and snow, outside and on board. On a cold first visit the loading screen lasts a few seconds and no gap between two pictures is over 50 ms on the opening, on the way down to the station and while the sky dial turns. WebGL and what only served it are deleted.

Steps, each committed and compared with WebGL from the same view:

- (a) opening view and street by day in the real app with streaming
- (b) shadows, mirrors, temporal pass, finish, air
- (c) dusk, night, rain, snow, rides, great hall, people, signs, sprites, points
- (d) phones, loss of the device, resize, memory
- (e) switch over, delete WebGL

| Files | Owner | Branch |
| --- | --- | --- |
| `gpu/interface.js`, `gpu/context.js`, `gpu/textures.js`, `gpu/vertices.js`, `renderer.js`, merging | webgpu | r8/gpu |
| `gpu/wgsl.js`, `gpu/words.js`, its worker, the table made at build time, points, their tests | shaders | r8/gpu-wgsl |
| `discard` out of opaque shaders: `island-walls.js`, `world.js`, `presentation/street-surface.js`, `presentation/city-lines.js` and the meshes | unseen | r8/gpu-discard |
| Every pass: `optics.js`, `temporal.js`, `finish.js`, `aerial-cache.js`, shadows, mirrors. First a table of what each needs, then checking each against WebGL, then what WebGPU can do cheaper | sharp | r8/gpu-passes |
| `tools/`: test browser, comparison view by view, tools that read pixels | engine | r8/gpu-tools |
| `gpu/calls.md` and `gpu/calls.json` (what the city really calls), `tools/gl-calls.js`, `tools/gl-listen.js`, `tools/gl-cases.js`, `tools/gl-proof.js` (each call on WebGL2 and on the context, pixels compared), script time of the context | clouds | r8/gpu-proof |
| Page for browsers without WebGPU, phones, lost device, resize, `main.js` around the title, the readiness code that exists only because of WebGL | opening | r8/gpu-visitors |

Notes:

## Tools at the switch

`HSL_WEBGPU=1 node tools/<name>.js` lets any tool see the city drawn with WebGPU. The calls of `gpu/context.js` go through `WebGL2RenderingContext.prototype` then, so the tools that count or change calls there still work (`tools/browser.js`). After the switch this must stay on for all.

| Tool | Why | What to do |
| --- | --- | --- |
| `link-check.js` | Links GLSL and counts textures for the WebGL driver | Delete. `program-tour.js --compile` builds every program with WebGPU |
| `shader-cost.js`, `shader-scope.js` | Read what ANGLE makes of GLSL, and its link times | Delete, or write anew for WGSL when somebody needs it |
| `gl-cases.js`, `gl-proof.js`, `gl-calls.js`, `gl-listen.js`, `wgsl-check.js` | Compare the context with real WebGL2 | Keep as long as Chrome has WebGL2: they prove `gpu/context.js`, not the old renderer |
| `compare.js --gpu`, `webgpu-trial/` | Compare or try both | Delete with WebGL. `compare.js` with two versions stays |
| `long-frames.js --exact`, and its part for WebGL | Asks the WebGL driver to finish | Delete that part |
| `canvas-check.js` | Loses and restores a WebGL context, reads pixels at once | Write anew for a lost device and `context.read()` |
| `perf-lab.js`, `ride-render-lab.js` | Read pixels at once, which WebGPU cannot | Use `context.read()` as `color-check.js` does |
| `survey-batch-lab.js`, `frame-monitor.js` | Timer queries of WebGL | Work if the timer of the context measures whole passes, not tried |
