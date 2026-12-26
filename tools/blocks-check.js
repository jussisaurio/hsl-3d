// Pictures made smaller by gpu/blocks.js, read back as the card shows them: how far off each
// one is, and the time on the card.
//   node tools/blocks-check.js [picture.webp ...] [--bc1] [--out folder]
// Without a picture: a soft gradient, stones, noise and a coloured edge. As ASTC, or as
// BC1. A Mac with an Apple card reads both.
import { chromium } from "./browser.js";
import { alone } from "./stage.js";
import { createServer } from "node:http";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
const args = process.argv.slice(2), at = args.indexOf("--out"), out = at < 0 ? null : args.splice(at, 2)[1];
const bc = args.indexOf("--bc1"), feature = bc < 0 ? "texture-compression-astc" : (args.splice(bc, 1), "texture-compression-bc");
const types = { js: "text/javascript", webp: "image/webp", png: "image/png", jpg: "image/jpeg" };
const server = createServer((q, r) => {
  if (q.url === "/favicon.ico") return r.writeHead(404).end();
  const file = q.url === "/blocks.js" ? new URL("../gpu/blocks.js", import.meta.url) : args[q.url.slice(1)];
  r.writeHead(200, { "Content-Type": q.url === "/" ? "text/html" : types[String(file).split(".").pop()] }).end(q.url === "/" ? "<!doctype html>" : readFileSync(file));
}).listen(0, "127.0.0.1");
await new Promise((done) => server.on("listening", done));
const browser = await chromium.launch({ args: [alone] });
try {
  const page = await browser.newPage();
  page.on("console", (m) => console.log("page:", m.text().slice(0, 800)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  const rows = await page.evaluate(async ({ given, feature }) => {
    const { makeBlocks } = await import("/blocks.js"), side = 768, levels = 10;
    const adapter = await navigator.gpu.requestAdapter(), device = await adapter.requestDevice({ requiredFeatures: [feature] });
    device.addEventListener("uncapturederror", ({ error }) => console.log("WebGPU: " + error.message));
    let encoder = device.createCommandEncoder(), garbage = [];
    const submit = async () => { device.queue.submit([encoder.finish()]); encoder = device.createCommandEncoder(); await device.queue.onSubmittedWorkDone(); for (const o of garbage.splice(0)) o.destroy(); };
    const { TEXTURE_BINDING, COPY_DST, COPY_SRC, RENDER_ATTACHMENT } = GPUTextureUsage, U = GPUBufferUsage;
    const gl = { device, quiet: () => true, epoch: 0, encoder: () => encoder, later: (o) => garbage.push(o), swapFor(t, format) { garbage.push(t.gpu); return t.gpu = device.createTexture({ size: [t.w, t.h], mipLevelCount: t.levels, format, usage: TEXTURE_BINDING | COPY_DST }); } };
    const work = {
      buffer: (size) => device.createBuffer({ size, usage: U.STORAGE | U.COPY_SRC }),
      numbers(values) { const b = device.createBuffer({ size: values.byteLength, usage: U.UNIFORM | U.COPY_DST }); device.queue.writeBuffer(b, 0, values); return { buffer: b }; },
      kernel({ code }) {
        const module = device.createShaderModule({ code }), kernel = { ready: false };
        module.getCompilationInfo().then(({ messages }) => { for (const m of messages) console.log(`${m.type} ${m.lineNum}: ${m.message}`); });
        kernel.built = device.createComputePipelineAsync({ layout: "auto", compute: { module, entryPoint: "main" } }).then((pipeline) => {
          kernel.ready = true;
          kernel.run = (steps) => { const pass = encoder.beginComputePass(); pass.setPipeline(pipeline); for (const { bind, groups } of steps) { pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: bind.map((r, binding) => ({ binding, resource: r instanceof GPUBuffer ? { buffer: r } : r })) })); pass.dispatchWorkgroups(...groups); } pass.end(); };
        });
        return this.made = kernel;
      },
    };
    const blocks = makeBlocks(gl, work);
    await work.made.built;
    const module = device.createShaderModule({ code: `@group(0)@binding(0)var t:texture_2d<f32>;
      @vertex fn v(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(select(-1f,3f,i==1u),select(-1f,3f,i==2u),0f,1f);}
      @fragment fn f(@builtin(position)p:vec4f)->@location(0)vec4f{return vec4f(textureLoad(t,vec2u(p.xy),0).rgb,1f);}` });
    const plain = device.createRenderPipeline({ layout: "auto", vertex: { module }, fragment: { module, targets: [{ format: "rgba8unorm" }] } });
    async function read(texture, level) {
      const w = side >> level, to = device.createTexture({ size: [w, w], format: "rgba8unorm", usage: RENDER_ATTACHMENT | COPY_SRC }), row = Math.ceil(w * 4 / 256) * 256, b = device.createBuffer({ size: row * w, usage: U.COPY_DST | U.MAP_READ });
      const pass = encoder.beginRenderPass({ colorAttachments: [{ view: to.createView(), loadOp: "clear", storeOp: "store" }] });
      pass.setPipeline(plain);
      pass.setBindGroup(0, device.createBindGroup({ layout: plain.getBindGroupLayout(0), entries: [{ binding: 0, resource: texture.createView({ baseMipLevel: level, mipLevelCount: 1 }) }] }));
      pass.draw(3); pass.end();
      encoder.copyTextureToBuffer({ texture: to }, { buffer: b, bytesPerRow: row }, [w, w]);
      await submit(); await b.mapAsync(GPUMapMode.READ);
      const all = new Uint8Array(b.getMappedRange()), data = new Uint8ClampedArray(w * w * 4);
      for (let y = 0; y < w; y++) data.set(all.subarray(y * row, y * row + w * 4), y * w * 4);
      return data;
    }
    const painted = {
      gradient: (g) => { const a = g.createLinearGradient(0, 0, side, side); a.addColorStop(0, "#140c04"); a.addColorStop(1, "#c89060"); g.fillStyle = a; g.fillRect(0, 0, side, side); },
      stones: (g) => { for (let y = 0; y < side; y += 7) for (let x = 0; x < side; x += 11) { const v = 90 + (x * 31 + y * 17) % 50; g.fillStyle = `rgb(${v},${v - 6},${v - 14})`; g.fillRect(x, y, 10, 6); } },
      noise: (g) => { const i = g.createImageData(side, side); let s = 1; for (let k = 0; k < i.data.length; k++) i.data[k] = k % 4 === 3 ? 255 : (s = s * 16807 % 2147483647) & 255; g.putImageData(i, 0, 0); },
      edge: (g) => { g.fillStyle = "#3a6b2a"; g.fillRect(0, 0, side, side); g.fillStyle = "#b8a890"; g.beginPath(); g.arc(300, 300, 211, 0, 7); g.fill(); },
    };
    const rows = [], pictures = given.length ? given.map((name, i) => [name, async (g) => g.drawImage(await createImageBitmap(await (await fetch("/" + i)).blob()), 0, 0, side, side)]) : Object.entries(painted);
    for (const [name, paint] of pictures) {
      const texture = device.createTexture({ size: [side, side], mipLevelCount: levels, format: "rgba8unorm", usage: TEXTURE_BINDING | COPY_DST | RENDER_ATTACHMENT }), before = [];
      for (let level = 0; level < levels; level++) {
        // The mean of four, as the card makes them in the city.
        const w = side >> level, last = before.at(-1), data = new Uint8ClampedArray(w * w * 4);
        if (last) for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) {
          const at = (y * 2 * w * 2 + x * 2) * 4 + c;
          data[(y * w + x) * 4 + c] = (last[at] + last[at + 4] + last[at + w * 8] + last[at + w * 8 + 4]) / 4;
        } else {
          const g = new OffscreenCanvas(w, w).getContext("2d", { willReadFrequently: true });
          await paint(g);
          data.set(g.getImageData(0, 0, w, w).data);
        }
        before.push(data);
        device.queue.writeTexture({ texture, mipLevel: level }, data, { bytesPerRow: w * 4 }, [w, w]);
      }
      const t = { gpu: texture, w: side, h: side, levels }, times = [];
      await submit();
      for (const run = blocks.shrink(t); ;) { const start = performance.now(), { done } = run.next(); await submit(); times.push(+(performance.now() - start).toFixed(1)); if (done) break; }
      const off = [];
      let shown;
      for (let level = 0; level < levels; level++) {
        const data = await read(t.gpu, level); shown ??= data;
        let sum = 0; for (let i = 0; i < data.length; i++) if (i % 4 < 3) sum += (data[i] - before[level][i]) ** 2;
        off.push(+Math.sqrt(sum / (data.length * .75)).toFixed(2));
      }
      const canvas = new OffscreenCanvas(side * 2, side), g = canvas.getContext("2d");
      g.putImageData(new ImageData(before[0], side), 0, 0); g.putImageData(new ImageData(shown, side), side, 0);
      rows.push({ name, off, times, png: btoa(Array.from(new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer()), (c) => String.fromCharCode(c)).join("")) });
    }
    return rows;
  }, { given: args.map((file) => basename(file)), feature });
  if (out) mkdirSync(out, { recursive: true });
  for (const { name, off, times, png } of rows) {
    console.log(`${name.padEnd(16)} off by ${off[0]} of 255 (root of the mean square), smaller levels ${off.slice(1).join(" ")}; steps ${times.join(" ")} ms`);
    if (out) writeFileSync(join(out, name + ".png"), Buffer.from(png, "base64"));
  }
} finally { await browser.close(); server.close(); }
