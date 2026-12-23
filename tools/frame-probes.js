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

// Named comments let the ride trace and pass timings observe the same
// boundaries without depending on statement spelling or formatting.
function instrumentRide(src, stages, emit) {
  const found = [];
  const code = src.replace(
    /^([ \t]*)\/\/ @(?:ride|frame) ([a-z-]+)[ \t]*$/gm,
    (marker, indent, name) => {
      if (!stages.includes(name)) return marker;
      found.push(name);
      return marker + "\n" + indent + emit(name);
    },
  );
  assert.deepEqual(
    found,
    stages,
    "Missing, duplicated or reordered ride stages",
  );
  return code;
}

export const rideStages = {
  name: "ride-stages",
  enforce: "pre",
  transform(src, id) {
    const stages = id.endsWith("/main.js")
      ? [
          "focus",
          "stops",
          "signals",
          "glazing",
          "crowd",
          "cars",
          "streetdraw",
          "sound",
          "lights",
          "sun",
          "street-ready",
          "fleet",
          "fleet-ready",
          "bind",
          "rendered",
        ]
      : id.endsWith("/stops.js")
        ? [
            "islands",
            "nearest",
            "labels",
            "guides",
            "shelter-glass",
            "furniture",
            "atlas",
          ]
        : null;
    if (!stages) return;
    return instrumentRide(
      src,
      stages,
      (name) =>
        `if (window.phaseTimes.length < 110) window.phaseTimes.push([${JSON.stringify(name)}, performance.now()]);`,
    );
  },
};

export function ridePasses(src) {
  const setup = `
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
  `;
  const passes = `
  const timings = work.rideFrame && !regional ? {} : null;
    let passStamp = performance.now();
    function lap(key) {
      if (!timings) return;
      const end = performance.now();
      timings[key] = +(end-passStamp).toFixed(2);
      passStamp = end;
    }
    if(timings) (window.rideTimings ??= []).push(timings);
  `;
  const completed = {
    signals: "stops",
    glazing: "signals",
    crowd: "glassPlan",
    cars: "crowd",
    streetdraw: "traffic",
    sound: "streetDraw",
    lights: "sound",
    sun: "lights",
    "street-ready": "sun",
    "fleet-ready": "fleet",
    reflection: "birds",
    glass: "water",
    forward: "glass",
    render: "tiles",
    rendered: "city",
  };
  const hooks = {
    setup,
    begin: "window.rideDraws = null;",
    scheduled:
      "if (work.rideCut) (window.firstDraws ??= []).push(window.rideDraws=[]);",
    passes,
  };
  return instrumentRide(
    src,
    [...Object.keys(hooks), ...Object.keys(completed)],
    (name) => hooks[name] ?? `lap("${completed[name]}");`,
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

// Use the same verified lifecycle markers as ride captures. A changed
// frame signature must never leave the reporting code without counters.
export function performanceFrame(
  src,
  { settlePair, desktopStreet, surface } = {},
) {
  const events = {
    setup: `
      const counts = {draws:0,tri:0};
      const submit = renderer.renderBufferDirect;
      renderer.renderBufferDirect = function(...args) {
        const material = args[3], object = args[4], geo = args[2];
        const kind = object.renderOrder === .5 ? "terrain" :
          (material.uniforms?.foliage || material.uniforms?.bough || material.uniforms?.leaves) ? "trees" :
          object.isInstancedMesh ? "instances" :
          material.uniforms?.wallRecords ? "walls" : "rest";
        if (window.cut === kind) return;
        counts.draws++;
        const instances=object.isInstancedMesh ? object.count : geo.isInstancedBufferGeometry ? geo.instanceCount : 1;
        const vertices=Math.min(geo.drawRange.count,(geo.index || geo.attributes.position)?.count);
        counts.tri += vertices / 3 * instances;
        if(window.capture) window.capture.push([Math.round(vertices * instances / 3),kind,instances,vertices,object.name||material.name||material.type,Object.keys(geo.attributes).join(",")]);
        return submit.apply(this,args);
      };
`,
    begin:
      "window.batchDraws = window.batchTriangles = counts.draws = counts.tri = 0;",
    overlay:
      "window.work = {sunWork:window.sunWork||0,draws:counts.draws+window.batchDraws,triangles:Math.round((counts.tri+window.batchTriangles)/1000)};",
  };
  src = instrumentRide(src, Object.keys(events), (name) => events[name]);
  function replace(source, hook, replacement) {
    assert.equal(
      source.split(hook).length,
      2,
      "Missing or ambiguous performance hook " + hook,
    );
    return source.replace(hook, () => replacement);
  }
  src = replace(src, "clockRate.rate(now, moving, dist)", "60");
  src = replace(src, "if (now > 2700 && !regional)", "if (false)");
  src = replace(
    src,
    "overlay.draw({",
    'if(window.cut!=="overlay") overlay.draw({',
  );
  if (desktopStreet) {
    // Reproduce the rejected multisample cache experiment.
    src = replace(src, "samples: renderer.sceneSamples", "samples: 0");
  }
  const draw = cityDraw(src);
  let candidate = replace(
    draw,
    "quality, parked ? now : 0",
    'window.cut==="post"?0:quality, 0',
  );
  if (!settlePair) candidate = replace(candidate, "settling ? now : 0", "0");
  candidate = 'if(window.cut!=="city") ' + candidate;
  return replace(src, draw, surface ? surface(candidate) : candidate);
}
