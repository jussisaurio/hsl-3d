// Instrument a local Pages build only. Record adjacent callback phases so
// the interval between label draws isn't mistaken for a CPU duration.
const phases = {
  "main.js": [
    ["frame", "monitor?.begin(now, targetRate);"],
    ["sampleFeed", "const { feed, vehicle: v, waitingChanged, lost } = transit.sample("],
    ["afterFeed", "const { vehicles, online, time: feedTime } = feed;"],
    ["camera", "// @frame camera"],
    ["tiles", "const work = streetSchedule.sample("],
    ["street", "if (!regional) monitor?.gpu();"],
    ["stops", "// @frame stops"],
    ["transfer", "const localRange = regional ? Infinity : street.range;"],
    ["platform", "platform.sample(feed, now * 0.001,"],
    ["signals", "// @ride signals"],
    ["glazing", "// @ride glazing"],
    ["crowd", "// @frame crowd"],
    ["cars", "// @ride cars"],
    ["streetDraw", "// @frame streetdraw"],
    ["trafficDraw", "traffic.draw(cars, street,"],
    ["sound", "// @ride sound"],
    ["lampsUpdate", "if (city) updateStreet(street.x"],
    ["sun", "if (city && !below.afoot) updateSun(renderer,"],
    ["fleet", "monitor?.mark('street');"],
    ["effects", "monitor?.mark('fleet');"],
    ["bind", "bindTile(renderer, camera);"],
    ["render", "renderCity(renderer, scene, camera, quality,"],
    ["overlay", "overlay.draw({"],
    ["end", "monitor?.finish(regional, dist, x, z, work.rideFrame);"],
  ],
  "traffic.js": [
    ["cycles", "const riders = cycles?.step("],
    ["forecast", "return (actors = sample(street,"],
    ["fleetBegin", "fleet.begin(eye, frustum, mirror);"],
    ["moving", "if (actors) drive(actors, street);"],
    ["parking", "if (street.range < trafficRange) parked?."],
    ["fleetEnd", "fleet.finish();"],
  ],
  "street-population.js": [
    ["walkers", "const actors = below.afoot || below.company"],
    ["passengers", "const company = radius ? aboard("],
    ["indoors", "const indoors = company ? peopleIndoors("],
  ],
  "crowd.js": [
    ["selectCrowd", "const visible = selectCrowd("],
    ["writeCrowd", "writeCrowd(visible, time, eye, frustum, mirrorView, umbrellas, fineRange);"],
  ],
  "stops.js": [
    ["islands", "// @ride islands"],
    ["nearest", "// @ride nearest"],
    ["lettering", "const { next, fresh, waiting } = coming,"],
    ["guides", "// @ride guides"],
    ["glass", "// @ride shelter-glass"],
    ["furniture", "// @ride furniture"],
    ["atlas", "// @ride atlas"],
  ],
  "streets.js": [
    ["irradiance", "    updateField(eye);"],
    ["prefix", "updatePrefix(bulbs, m);"],
  ],
  "world.js": [
    ["mount", "assembleTile(entry, data, tex);"],
    ["wires", "overhead?.mountCatenary(entry, data.wires);"],
    ["bank", "reflectBank(group,ground,entry.grid);"],
    ["roofs", "fittings?.mountRoofs(entry);"],
    ["matrix", "lockTile(entry.group);"],
    ["retire", "retireOpening(entry.key);"],
    ["grove", "s.updateGrove?.(camera);"],
    ["lawn", "s.updateLawn(camera);"],
    ["roof", "fittings?.trimRoofs(s, camera);"],
    ["walls", "chooseWalls(s, camera.position,"],
    ["detail", "// Continue streaming base tiles through intermediate pinch levels."],
    ["concourse", "s.updateConcourse?.(camera.position, renderer, camera, scene);"],
    ["cover", "showCover(s, s.surveyed);"],
    ["strips", "if (s.street && !s.stripsSent && !sending &&"],
    ["ground", "if (s.local) nightGround.update(s, range,"],
    ["landmarks", "landmarksFrom(camera.position);"],
  ],
  "tile-residency.js": [
    ["lamps", "setLamps(key, x, y, data.lamps, data.yard, data.masts);"],
    ["rails", "tramTile(entry, data.rails,"],
    ["mounted", "active.set(entry.key, entry);"],
  ],
};

import { recipeProbes } from "./tools/recipe-trace.js";

export function loadingLab({ recipes = process.argv.includes("--recipes") } = {}) {
  return {
    name: "loading-lab",
    enforce: "pre",
    transform(src, id) {
      if (recipes) return recipeProbes(src, id);
      if (id.endsWith("/gpu/textures.js")) {
        const expand = "spread16(bytesOf(data), type === 0x8033)";
        const write = src.split("\n").find(line => line.includes("device.queue.writeTexture(") && line.includes("from.subarray(start, need)"));
        if (!write || !src.includes(expand)) throw Error("Missing texture upload probe");
        return src.replace("const size = [w, h], source = device.createTexture(", "const unpackAt = performance.now(), size = [w, h], source = device.createTexture(")
          .replace("gl.small.unpack5551(source.createView(), part(t));", `$&
            if (globalThis.visit) (visit.pixelTimes ??= []).push(["gpu", unpackAt, performance.now() - unpackAt, w, h, d]);`)
          .replace(expand, `(() => {
          const at = performance.now(), expanded = ${expand};
          if (globalThis.visit) (visit.pixelTimes ??= []).push(["expand", at, performance.now() - at, w, h, d]);
          return expanded;
        })()`).replace(write, `const at = performance.now();
          ${write}
          if (globalThis.visit && need - start >= 262144)
            (visit.pixelTimes ??= []).push(["send", at, performance.now() - at, w, h, d]);`);
      }
      if (id.endsWith("/gpu/context.js")) {
        const call = "textures.mipmap(t);";
        if (!src.includes(call)) throw Error("Missing mipmap probe");
        return src.replace(call, `const before = performance.now(), layers = t.changed?.size ?? t.d;
          ${call}
          (window.mipTrace ??= []).push([before, performance.now() - before, t.w, t.h, layers]);`);
      }
      if (id.endsWith("/municipal.js")) {
        const prepare = "prepare?.(step);";
        if (!src.includes(prepare)) throw Error("Missing staging probe");
        return src
          .replace(prepare, '(window.loadTrace??=[]).push(["prepare"+step,performance.now()]);' + prepare +
            'window.loadTrace.push(["prepared",performance.now()]);');
      }
      const points = phases[id.split("/").pop()];
      if (!points) return;
      for (const [label, needle] of points) {
        if (src.split(needle).length !== 2) throw Error("Missing or ambiguous probe " + label);
        // A probe after a receiver such as 'overhead?.' still parses, but
        // splits its method call and breaks the instrumented build at runtime.
        const start = src.indexOf(needle);
        if (src.slice(src.lastIndexOf("\n", start) + 1, start).trim())
          throw Error("Probe inside statement: " + label);
        const view = label === "frame" ? ",now,dist" : "";
        src = src.replace(needle, '(window.loadTrace??=[]).push(["' + label + '",performance.now()' + view + ']);' + needle);
      }
      return src;
    },
  };
}
