import { parseAst } from "vite";
import assert from "node:assert/strict";

// Dev-only Vite transforms. Stage comments are erased from the normal build.
// Derive the report headers and sample offsets from the same frame sequence.
const marker = /^([ \t]*)\/\/ @frame ([a-z]+)[ \t]*$/gm;

export function frameStages(src) {
  const names = [...src.matchAll(marker)].map((match) => match[2]);
  assert.equal(names.at(0), "begin");
  assert.equal(names.pop(), "end");
  assert.equal(new Set(names).size, names.length, "Duplicate frame stage");
  return names;
}

export function trackpadProbe(stages) {
  return {
    name: "measure-map",
    enforce: "pre",
    transform(src, id) {
      if (!id.endsWith("/main.js")) return;
      assert.deepEqual(frameStages(src), stages);
      let index = 0;
      return src.replace(
        marker,
        (_, indent) =>
          indent + "window.markStage(" + index++ + "," + stages.length + ");",
      );
    },
  };
}

export const streetProbe = {
  name: "street-audit",
  enforce: "pre",
  transform(src, id) {
    if (!id.endsWith("/main.js")) return;
    assert.ok(frameStages(src).includes("overlay"));
    return src.replace(marker, (original, indent, name) =>
      name === "end"
        ? indent +
          "window.sample(camera.position, view.lift, cars, vehicles, pedestrians);\n" +
          original
        : original,
    );
  },
};

export const routeProbe = {
  name: "route-overlay",
  enforce: "pre",
  transform(src, id) {
    if (id.endsWith("/presentation/route-overlay.js")) {
      const hook = "strokeRoute(ctx);";
      assert(src.includes(hook));
      return src.replace(
        hook,
        `if(window.useBlur){
        ctx.shadowColor=color; ctx.shadowBlur=9;
        ctx.lineWidth=3.5; ctx.stroke(); ctx.shadowBlur=0;
      }else{strokeRoute(ctx);}`,
      );
    }
    if (!id.endsWith("/main.js")) return;
    return (
      src +
      '\nimport {trace} from "./presentation/route-overlay.js";window.overlayTest={project,screen,camera,trace,get regional(){return regional},set regional(value){regional=value}};'
    );
  },
};

// Expose samples only in instrumented builds. Readers must fail on an
// overwritten frame instead of attributing another frame's work to it.
export function exposeFrameLab(src) {
  const hook = "  function event(e) {";
  assert.equal(src.split(hook).length, 2);
  return (
    'import {framePhases} from "./frame-schema.js";\n' +
    src.replace(
      hook,
      `
  function sampleFrame(frame) {
    if (!Number.isInteger(frame) || frame < Math.max(0, n-count) || frame >= n)
      throw Error("Unavailable frame " + frame);
    const base = (frame % count) * stride;
    return Object.fromEntries(fields.map(name => [name, ring[base + column[name]]]));
  }
  window.lab = () => ({ n, sampleFrame, framePhases, capacity: count });
` + hook,
    )
  );
}

export const rideStages = {
  name: "ride-stages",
  enforce: "pre",
  transform(src, id) {
    const stages = id.endsWith("/main.js")
      ? [
          "streetFocus(street,",
          "updateStops(street.",
          "updateSignals(street.",
          "const mirrorView = planGlazing",
          "const crowd = sampleCrowd",
          "cars = traffic.sample",
          "updateAmbience(now, camera",
          "if (!regional) updateStreet",
          "if (!regional) updateSun",
          "monitor?.mark('street')",
          "models.draw({",
          "monitor?.mark('fleet')",
          "bindTile(renderer, camera)",
          "monitor?.mark('render')",
        ]
      : id.endsWith("/stops.js")
        ? [
            "updateIslands(x, z, dist);",
            "nearby = nearestStops(",
            "const next = new Set(nearby);",
            "updateGuides(nearby, x, z, dist, labels);\n  const mirrors",
            "setGlass(group, mirrors);",
            "for (const row of nearby) furniture",
            "if (changed) atlas.needsUpdate",
          ]
        : null;
    if (!stages) return;
    for (const stage of stages) {
      assert.equal(src.split(stage).length, 2, stage);
      src = src.replace(
        stage,
        "if (window.phaseTimes.length < 110) window.phaseTimes.push([" +
          JSON.stringify(stage.slice(0, 23)) +
          ",performance.now()]); " +
          stage,
      );
    }
    return src;
  },
};

export function ridePasses(src) {
  assert(src.includes("  let cars, pedestrians;\n  if (!regional) {"));
  assert(src.includes("function frame(now) {"));
  let code = src.replace(
    "  let cars, pedestrians;\n  if (!regional) {",
    `  let cars, pedestrians;
  const timings = work.rideFrame && !regional ? {} : null;
    let passStamp = performance.now();
    function lap(key) {
      if (!timings) return;
      const end = performance.now();
      timings[key] = +(end-passStamp).toFixed(2);
      passStamp = end;
    }
    if(timings) (window.rideTimings ??= []).push(timings);
  if (!regional) {`,
  );
  for (const [key, needle] of Object.entries({
    stops: "updateSignals(street.",
    signals: "const mirrorView = planGlazing",
    glassPlan: "const crowd = sampleCrowd",
    crowd: "cars = traffic.sample",
    traffic: "updateAmbience(now, camera",
    sound: "if (!regional) updateStreet",
    lights: "if (!regional) updateSun",
    sun: "monitor?.mark('street')",
    fleet: "monitor?.mark('fleet')",
    birds: "updateReflection(\n      renderer",
    water: "renderGlazing(renderer",
    glass: "forwardCrowd();",
    tiles: "renderCity(renderer, scene, camera, quality, parked",
    city: "monitor?.mark('render')",
  })) {
    assert.equal(code.split(needle).length, 2, needle);
    code = code.replace(needle, `lap("${key}"); ` + needle);
  }
  assert(code.includes("if (work.tiles) {"));
  code = code.replace(
    "if (work.tiles) {",
    `
    if (work.rideCut) (window.firstDraws ??= []).push(window.rideDraws=[]);
    if (work.tiles) {`,
  );
  return code.replace(
    "function frame(now) {",
    `
            const submit = renderer.renderBufferDirect;
            renderer.renderBufferDirect = function(camera,scene,geometry,material,object,group) {
              if (!window.rideDraws || window.rideDraws.length >= 32)
                return submit.apply(this, arguments);
              const t = performance.now();
              const ret = submit.apply(this, arguments);
              const elapsed = performance.now()-t;
              if(elapsed >= .25) window.rideDraws.push([
                +(elapsed.toFixed(2)),object.name || material.type,
                Object.keys(geometry.attributes).join(","),
                Object.keys(material.uniforms || {}).slice(0,5).join(",")
              ]);
              return ret;
            };
            function frame(now) {
              window.rideDraws = null;
          `,
  );
}

// Render probes replace one draw statement. Preserve the surrounding
// simulation, motion hints and weather clean-up for both treatments.
export function cityDraw(src) {
  const calls = [];
  function visit(node) {
    if (!node?.type) return;
    if (
      node.type === "ExpressionStatement" &&
      node.expression.type === "CallExpression" &&
      node.expression.callee.name === "renderCity"
    )
      calls.push(node);
    for (const child of Object.values(node)) {
      if (Array.isArray(child)) child.forEach(visit);
      else if (typeof child === "object") visit(child);
    }
  }
  visit(parseAst(src));
  assert.equal(calls.length, 1, "Expected one city draw");
  const [call] = calls;
  return src.slice(call.start, call.end);
}

export function adjacentDrawProbe(src) {
  const draw = cityDraw(src);
  const hook = "renderCity(renderer, scene, camera, quality,";
  assert(draw.includes(hook));
  const treatment = draw.replace(
    hook,
    "renderCity(renderer, scene, camera, cut===7 ? 0 : quality,",
  );
  return src.replace(
    draw,
    `try {
    ${treatment}
  } finally {
    const hidden = window.streetHidden;
    for (let i=0; i<hidden.length; i+=2) hidden[i].layers.mask=hidden[i+1];
    hidden.length=0;
  }`,
  );
}
