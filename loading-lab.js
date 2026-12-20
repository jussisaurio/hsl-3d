// Instrument a local Pages build only. Record adjacent callback phases so
// the interval between label draws isn't mistaken for a CPU duration.
const phases = {
  "main.js": [
    ["frame", "monitor?.begin(now, targetRate, rideFrame);"],
    ["tiles", "if (rideFrame !== 1 && now - lastTiles > tileInterval)"],
    ["street", "if (!regional) monitor?.gpu();"],
    ["crowd", "const pedestrians = updateCrowd(street.x"],
    ["cars", "cars = updateTraffic(street.x"],
    ["lampsUpdate", "if (!regional) updateStreet(street.x"],
    ["sun", "if (!regional) updateSun(renderer,"],
    ["fleet", "monitor?.mark(6);"],
    ["effects", "monitor?.mark(7);"],
    ["bind", "bindTile(renderer, camera);"],
    ["render", "renderCity(renderer, scene, camera, quality,"],
    ["overlay", "draw(activePath, v, inRange);"],
    ["end", "monitor?.finish(regional, dist, x, z);"],
  ],
  "streets.js": [
    ["irradiance", "if (!daylight.value) updateField("],
    ["prefix", "updatePrefix(bulbs, m);"],
  ],
  "world.js": [
    ["mount", "assembleTile(entry, data, tex);"],
    ["wires", "mountCatenary(entry, data.wires);"],
    ["bank", "reflectBank(group,ground,entry.grid);"],
    ["roofs", "mountRoofs(entry);"],
    ["matrix", "lockTile(entry.group);"],
    ["retire", "retireOpening(entry.key);"],
  ],
  "tile-residency.js": [
    ["lamps", "setLamps(key, x, y, data.lamps);"],
    ["rails", "tramTile(entry, data.rails,"],
    ["fallbacks", "showFallbacks(data.landmarks,"],
    ["mounted", "active.set(entry.key, entry);"],
  ],
};

export function loadingLab() {
  return {
    name: "loading-lab",
    enforce: "pre",
    transform(src, id) {
      if (id.endsWith("/municipal.js")) {
        const upload = "renderer.initTexture(part.photo);";
        const prepare = "prepare?.(step++);";
        if (!src.includes(upload) || !src.includes(prepare)) throw Error("Missing staging probes");
        return src
          .replace(upload, '(window.loadTrace??=[]).push(["photo"+step,performance.now()]);' + upload)
          .replace(prepare, 'window.loadTrace.push(["prepare"+step,performance.now()]);' + prepare +
            'window.loadTrace.push(["prepared",performance.now()]);');
      }
      const points = phases[id.split("/").pop()];
      if (!points) return;
      for (const [label, needle] of points) {
        if (src.split(needle).length !== 2) throw Error("Missing or ambiguous probe " + label);
        src = src.replace(needle, '(window.loadTrace??=[]).push(["' + label + '",performance.now()]);' + needle);
      }
      return src;
    },
  };
}
