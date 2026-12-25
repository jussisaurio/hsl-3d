// How the city is drawn with WebGPU: the plan and the contracts. Comments only.
//
// THE CUT IS BELOW THREE, NOT INSIDE IT.
//
//   scene, materials, onBeforeCompile, shadows, mirrors, temporal.js ... unchanged
//   Three's WebGLRenderer ............................................. unchanged
//   gpu/context.js: an object with the methods of WebGL2RenderingContext  NEW
//   WebGPU
//
// The app and Three together use about 100 methods of WebGL2, no pixel is read
// back while the page waits, there is no stencil, no line and no compressed
// texture. That is far less than a renderer: no scene, no sorting, no material,
// no uniform of Three has to be written again, and raw GL calls (monument-draw.js,
// harbor.js, survey-view.js, vehicle-reflections.js) work as they stand.
//
//   renderer.js:  const context = await openContext(canvas);
//                 new WebGLRenderer({ canvas, context, ... })
//
// ---------------------------------------------------------------- gpu/context.js
// openContext(canvas, { alpha }) -> Promise<context>, or throws NoWebGPU.
//
// All of WebGL2 that we use, and besides:
//   context.device          the GPUDevice, for code written for WebGPU itself
//   context.missing         draws left out of the last picture because their
//                           pipeline is not built yet. 0: the picture is whole
//   context.waiting         shaders in translation and pipelines being built
//   context.whole()         -> Promise, resolves when waiting is 0
//   context.lost            -> Promise of the device's loss
//   context.read(target)    -> Promise<{ width, height, pixels }>, for the tools.
//                           gl.readPixels into memory cannot work (WebGPU never
//                           blocks) and throws. Into a PIXEL_PACK_BUFFER, with a
//                           fence and getBufferSubData, it works: Three's
//                           readRenderTargetPixelsAsync does it that way.
//   context.counts          { passes, draws, triangles, pipelines, uploads } of a frame
//
// WHEN IS SOMETHING READY
//   gl.linkProgram          hands both sources to gpu/words.js (table, else worker).
//   COMPLETION_STATUS_KHR   true once the WGSL is there. Any other question about
//                           the program before that translates it on the spot.
//   first draw              state, vertex layout and formats of the target are only
//                           known now. createRenderPipelineAsync starts, the draw is
//                           LEFT OUT and counted in context.missing. Nothing blocks.
//   later draws             drawn.
// So "draw everything once behind the title" builds all of it at the same time and
// without stopping the page, and the title waits for context.waiting === 0.
//
// HOW A PASS GOES
//   Draws are collected in a list, not sent. The pass ends when the framebuffer
//   changes, on blitFramebuffer, on a write to something the pass has already used,
//   and at the end of the task. Only then the WebGPU pass is begun, because only then
//   it is known whether it is resolved, cleared or thrown away afterwards.
//     clear before the first draw           -> loadOp "clear"
//     blit of a 4 sample target into 1      -> resolveTarget of the same pass (colour)
//                                              and one small pass for the depth
//     invalidateFramebuffer                 -> storeOp "discard"
//
// WHICH WAY IS UP
//   Everything is stored as WebGL does: row 0 of a texture is the BOTTOM of the
//   picture, depth goes from 0 to 1. The translated vertex shader turns y and the
//   front face, so gl_FragCoord, derivatives and texture coordinates mean the same
//   as before. Only the canvas is turned round, in one last copy.
//
// ----------------------------------------------- gpu/wgsl.js, gpu/words.js (shaders)
// translate(vertex, fragment, variant) -> words, pure text, runs in Node, page, worker
//   variant.ints     names of attributes that arrive as whole numbers (bytes that
//                    count, not normalised), "name:int" when they have a sign.
//                    A Set or a list
//   variant.points   true: every point is a square of two triangles. Attributes step
//                    per instance, the corner comes from vertex_index 0 to 5, the size
//                    from gl_PointSize and U.viewport_, gl_PointCoord is passed along
//   words = {
//     vertex, fragment     WGSL, entry point "main" in both
//     size, layout         one uniform block at @group(0) @binding(0):
//                          [{ name, type, size, offset, stride }], size 0: no array
//     slots                [{ name, type, size, stages, texture, sampler }] bindings
//     attributes           [{ name, type, location, columns }]
//     outputs              locations the fragment shader writes, [0] or [0, 1, 2, 3]
//   }
// wordsNow(vertex, fragment, variant) -> words
// wordsFor(vertex, fragment, variant) -> Promise<words>
//   First the table made at build time (key: hash of the text and the variant), then
//   a worker. How the table is filled is up to the owner: Three puts the programs
//   together at run time, so I expect a run of the page that writes them down.
//   A missing entry must only cost time, never a fault. The same program gives the
//   same object every time, also for two GLSL texts that differ only in defines that
//   nobody uses: pipelines can be kept by it.
//
// ------------------------------------------------------------ gpu/textures.js (core)
// Formats, uploads (memory, ImageBitmap, canvas, UNPACK_FLIP_Y, PREMULTIPLY),
// mip levels, copies between textures. RGB without A is widened to RGBA.
//
// ------------------------------------------------------------ gpu/vertices.js (core)
// Vertex layouts. Strides that are no multiple of 4 and more vertex buffers than the
// card has are put together by a small compute pass, again only when they change.
//
// -------------------------------------------------------------- what stays different
//   - The first vertex decides flat varyings, not the last. Give all three the same.
//   - gl.getError() is always 0. Faults go to the console and context.faults.
//   - Timer queries: EXT_disjoint_timer_query_webgl2 is offered on top of
//     timestamp-query, whole passes only.
//   - After loss of the device nothing can be restored in place. See `lost`.
