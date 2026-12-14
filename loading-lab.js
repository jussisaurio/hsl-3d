// Instrument a local Pages build only. Record adjacent callback phases so
// the interval between label draws isn't mistaken for a CPU duration.
const phases = {
  "main.js": [
    ["frame", "monitor?.begin(now, targetRate);"],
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
    ["mount", "mount(terrainLayer, entry, data, tex);"],
    ["lamps", "setLamps(key, x, y, lamps);"],
    ["rails", "tramTile(entry, data.rails,"],
    ["wires", "mountCatenary(entry, data.wires);"],
    ["bank", "reflectBank(group,ground,entry.grid);"],
    ["roofs", "mountRoofs(entry);"],
    ["fallbacks", "showFallbacks(data.landmarks,"],
    ["matrix", "entry.group.updateMatrixWorld(true);"],
    ["retire", "retireOpening(entry.key);"],
    ["mounted", "active.set(entry.key, entry);"],
  ],
};

export function loadingLab() {
  return {
    name: "loading-lab",
    enforce: "pre",
    transform(src, id) {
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
