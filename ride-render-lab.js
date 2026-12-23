import { cityDraw } from "./tools/frame-probes.js";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Compare the renderCity invocation and optical pipeline on one simulation.
// Only load code already in this checkout's main history. This does not
// compare startup, workers, asset selection or other simulation changes.
export function rideRenderLab(revision, images) {
  const fine = revision === "fine";
  if (fine) revision = "HEAD";
  else assert(/^[a-f0-9]{7,40}$/.test(revision));
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  git("merge-base", "--is-ancestor", revision, "HEAD");
  const source = (file) => git("show", revision + ":" + file);
  const old = source("optics.js");
  return rideRenderTransform({ fine, old, images, main: fine ? null : source("main.js") });
}

export function rideRenderTransform({ fine, old, images, main }) {
  const control = fine
    ? null
    : cityDraw(main).replace("renderCity(", "controlCity(");
  assert(fine || control.includes("controlCity("));
  return (src, id) => {
    if (fine && id.endsWith("/survey-view.js")) {
      const hook = "wide ? 8 * 6 : fine";
      assert(src.includes(hook));
      return src.replace(hook, "window.oldStride ? 8 * 6 : fine");
    }
    if (id.endsWith("/optics.js?ride-reference"))
      return old + "\nexport {renderCity as controlCity};";
    if (!id.endsWith("/main.js")) return;
    if (images) {
      assert(src.includes("if (nextQuality !== mapView.quality && !navigating())"));
      src = src.replace("if (nextQuality !== mapView.quality && !navigating())", "if(false)");
    }
    const body = cityDraw(src);
    const reference = fine ? "window.oldStride=true;\n" + body : control;
    const candidate = fine ? "window.oldStride=false;\n" + body : body;
    return (
      `
import {controlCity} from "./optics.js?ride-reference";
const referenceLog=window.referenceLog=[];
const compareFrames=window.compareFrames=[];
let comparedBoarding=0;
` +
      src.replace(
        body,
        `
    if(!session.follow){
      ${candidate}
    }else{
      const k=referenceLog.length%4;
      const control=k===0||k===3;
      referenceLog.push([now,Number(control)]);
      if(window.starts.length!==comparedBoarding){
        comparedBoarding=window.starts.length;
        window.rideIndex=0;
      }
      const frame=window.rideIndex++;
      if(${images} && [0,8,36,64].includes(frame)){
        const gl=renderer.getContext();
        const {width,height}=renderer.domElement;
        const buffers=window.pixels??=Array.from({length:4},()=>new Uint8Array(width*height*4));
        const work=[],clock=waveTime.value;
        const auto=renderer.info.autoReset;
        renderer.info.autoReset=false;
        try{
          for(let pass=0;pass<4;pass++){
            if(waveTime.value!==clock)throw Error("Clock changed during draw");
            renderer.info.reset();
            if((pass>=2)===control){
              ${reference}
            }else{
              ${candidate}
            }
            const {calls,triangles,lines,points}=renderer.info.render;
            work.push([calls,triangles,lines,points]);
            gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,buffers[pass]);
          }
          if(waveTime.value!==clock)throw Error("Clock changed during draw");
        }finally{renderer.info.autoReset=auto}
        let changed=[0,0,0],bright=0;
        for(let i=0;i<buffers[0].length;i++){
          for(let k=0;k<3;k++)if(buffers[k][i]!==buffers[k+1][i])changed[k]++;
          if(i%4!==3 && buffers[0][i]>60)bright++;
        }
        compareFrames.push({boarding:comparedBoarding,frame,changed,bright,work,width,height});
      }else if(control){
        ${reference}
      }else{
        ${candidate}
      }
    }`,
      )
    );
  };
}

export async function reportRideRender(page, active, name, index, images) {
  if (images) {
    const checks = await page.evaluate(
      (n) => window.compareFrames.filter((row) => row.boarding === n),
      index + 1,
    );
    assert.equal(checks.length, 4);

    for (const { frame, work, changed, bright, width, height } of checks) {
      console.log(
        "Matched render",
        name,
        frame,
        width,
        height,
        work[0],
        changed,
      );
      assert(width >= 1766 && bright > 100 && work[0][1] > 10000);
      if (process.argv.includes("--compare-render=fine")) {
        assert.deepEqual(work[0], work[1]);
        assert.deepEqual(work[2], work[3]);
        console.log("Alternate stride", work[2]);
      } else for (const row of work) assert.deepEqual(row, work[0]);
      assert.deepEqual(changed, [0, 0, 0]);
    }
    return;
  }
  assert(
    active.every((row) => row[15] >= 1766),
    "Downscaled ride comparison",
  );
  const log = new Map(
    await page.evaluate(() =>
      window.referenceLog.map(([t, k]) => [t.toFixed(3), k]),
    ),
  );
  for (const k of [1, 0]) {
    const ms = active
      .filter((r) => log.get(r[0].toFixed(3)) === k && r[11] > 0)
      .map((r) => r[11])
      .sort((a, b) => a - b);
    assert(ms.length >= 72, "Missing paired GPU samples");
    console.log(
      "Ride renderer",
      name,
      k ? "reference" : "candidate",
      ms.length,
      "mean",
      +(ms.reduce((a, b) => a + b) / ms.length).toFixed(3),
      "p95",
      ms[Math.floor(0.95 * ms.length)],
    );
  }
}
