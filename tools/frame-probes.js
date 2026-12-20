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
