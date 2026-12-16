// Alternate actual worker handlers in one Chrome worker. Supply identical
// already-inflated HSD1 or HSM1 buffers. Exclude network, bitmap and IPC timing.
import { chromium } from "playwright";
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { detailIndex } from "../detail-index.js";
import assert from "node:assert/strict";
import { createServer } from "node:http";
const sheets = process.argv.includes("--sheets");
const compare = sheets || process.argv.includes("--codec");
const revision = compare ? "9e3e5de" : "bb179a3";
const root = "dist-pages/";
const assets = readdirSync(root + "assets");
const table = (
  await import(
    "../" + root + "assets/" + assets.find((n) => n.startsWith("data-"))
  )
).default;
const files = sheets
  ? table
  : JSON.parse(gunzipSync(readFileSync(root + table[detailIndex])));
const pattern = sheets
  ? /^\/city\/[0-9-]+\.bin$/
  : /^\/city\/detail\/[0-9-]+\.bin$/;
const pages = Object.entries(files)
  .filter(([path]) => pattern.test(path))
  .sort()
  .map(([, name]) => gunzipSync(readFileSync(root + name)));
assert.equal(pages.length, sheets ? 39 : 305);
const payload = Buffer.concat(pages);
const sizes = pages.map((b) => b.length);
async function bundle(control) {
  const result = await build({
    entryPoints: [sheets ? "compiled-sheet.js" : "decode-map.worker.js"],
    globalName: sheets ? "sheet" : undefined,
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    plugins: [
      {
        name: "compiled-worker",
        setup(b) {
          b.onResolve({ filter: /\.js$/ }, ({ path, importer }) =>
            importer.includes("node_modules")
              ? undefined
              : {
                  path: path
                    .replace(/^\.\//, "")
                    .replace("detail-mesh.js", "compiled-detail.js"),
                  namespace: "worker",
                },
          );
          b.onLoad({ filter: /.*/, namespace: "worker" }, ({ path }) => ({
            resolveDir: process.cwd(),
            contents: control
              ? execFileSync("git", ["show", revision + ":" + path])
              : readFileSync(path),
          }));
        },
      },
    ],
  });
  return (
    result.outputFiles[0].text +
    (sheets
      ? "\nself.onmessage = (read => ({data}) => {mesh=read(data.page.source.bytes)})(sheet.readSheet);"
      : "")
  );
}
const worker = `
const send=self.postMessage.bind(self);
self.createImageBitmap=async()=>null;
let mesh;
self.postMessage=(msg)=>{if(msg.error)throw Error(msg.error);mesh=msg.mesh;};
${await bundle(true)}
const control=self.onmessage;
${await bundle(false)}
const candidate=self.onmessage;
self.onmessage=async({data:{sizes,reverse}})=>{
  try{
    const bytes=await(await fetch("/data")).arrayBuffer();
    let pos=0;
    const requests=sizes.map(size=>{
      const buffer=bytes.slice(pos,pos+=size);
      return {data:{page:{source:{bytes:buffer,arrayBuffer:async()=>buffer},flat:true}}};
    });
    let total=0;
    for(const request of requests){
      await control(request);
      const ref=mesh;
      await candidate(request);
      for(const field of ["vertices","indices","normals","boxes"]){
        const a=new Uint8Array(ref[field].buffer),b=new Uint8Array(mesh[field].buffer);
        if(a.length!==b.length||a.some((x,i)=>x!==b[i]))throw Error("Mismatch "+field);
        total+=a.length;
      }
      structuredClone(mesh,{transfer:["vertices","indices","normals","boxes"].map(k=>mesh[k].buffer)});
    }
    const runs=[[],[]];
    for(let i=0;i<24;i++){
      const index=(reverse?1:0)^[0,1,1,0][i%4];
      const handler=index?candidate:control;
      const start=performance.now();
      for(const request of requests)await handler(request);
      if(i>=4)runs[index].push(performance.now()-start);
    }
    // Count backing stores explicitly allocated by the hot path, excluding
    // the input and the four returned attributes. Do this after timing.
    let allocated=0;
    for(const name of ["ArrayBuffer","Uint32Array","Uint16Array","Float32Array"]){
      self[name]=new Proxy(self[name],{construct(C,args){
        const result=Reflect.construct(C,args);
        if(typeof args[0]==="number")allocated+=result.byteLength;
        return result;
      }});
    }
    const temporary=[];
    for(const handler of [control,candidate]){
      allocated=0;
      for(const request of requests){
        await handler(request);
        for(const key of ["vertices","indices","normals"])allocated-=mesh[key].byteLength;
      }
      temporary.push(allocated);
    }
    send({total,runs,temporary});
  }catch(e){send({error:String(e)})}
};`;
const server = createServer((req, res) => {
  if (req.url === "/data") return res.end(payload);
  if (req.url === "/worker.js") {
    res.setHeader("Content-Type", "text/javascript");
    return res.end(worker);
  }
  res.setHeader("Content-Type", "text/html");
  res.end("<!doctype html>");
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  await page.goto("http://127.0.0.1:" + server.address().port);
  for (const reverse of [false, true]) {
    const result = await page.evaluate(
      (data) =>
        new Promise((resolve, reject) => {
          const w = new Worker("/worker.js");
          w.onmessage = ({ data }) => {
            w.terminate();
            resolve(data);
          };
          w.onerror = (e) => reject(Error(e.message));
          w.postMessage(data);
        }),
      { sizes, reverse },
    );
    assert(!result.error, result.error);
    assert(
      result.temporary[1] >= 0 &&
        result.temporary[1] < result.temporary[0] * (compare ? 1 : 0.01),
    );
    console.log(
      reverse ? "BAAB" : "ABBA",
      result.total,
      result.temporary,
      result.runs.map((list) => {
        const a = list.sort((x, y) => x - y);
        return { median: (a[4] + a[5]) / 2, min: a[0], max: a.at(-1) };
      }),
    );
  }
} finally {
  await browser?.close();
  server.close();
}
