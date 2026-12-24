import { landmarksFor, surveyLandmarks } from "./domain/survey-landmarks.js";

function releaseMesh(mesh) {
  mesh.geometry.dispose();
  mesh.material.dispose();
}

const models = {};
// The lattice shows within 575 m and shares the code of the roof equipment,
// which follows the first tile. A tile never waits for it.
export function bringLattice(kaivokatu) {
  models.lattice = {
    build: kaivokatu,
    release(mesh) {
      // The roof material is shared across tiles.
      mesh.geometry.dispose();
      mesh.dispose();
    },
  };
}
// The rest load with the tile they stand on, after the first picture.
const outlying = {
  grill: () => import("./grilli.js").then(({ stationGrill }) => ({ build: stationGrill, release: (mesh) => mesh.release() })),
  palace: () => import("./palace.js").then(({ palaceFacade }) => ({ build: palaceFacade, release: releaseMesh })),
  frontage: () => import("./pohjoisesplanadi.js").then(({ frontage }) => ({ build: frontage, release: releaseMesh })),
  terminal: () => import("./terminal-frame.js").then(({ terminalFrame }) => ({
    build: () => terminalFrame(),
    release(mesh) {
      releaseMesh(mesh);
      mesh.dispose();
    },
  })),
  jetty: () => import("./jetty.js").then(({ jettyArch }) => ({ build: jettyArch, release: releaseMesh })),
  church: () => import("./island-church.js").then(({ churchCrown }) => ({
    build: churchCrown,
    release: (group) => group.release(),
  })),
};

// Await before staging a tile. A failed download leaves only the model out,
// and the next visit asks again.
export function landmarkModels(key) {
  const missing = landmarksFor(key).filter((name) => !models[name] && outlying[name]);
  if (!missing.length) return;
  return Promise.all(missing.map(async (name) => {
    try { models[name] = await outlying[name](); } catch (error) {
      console.warn("Landmark unavailable", name, error);
    }
  }));
}

export function mountLandmark(entry, name) {
  if (!models[name] || !landmarksFor(entry.key).includes(name)) return;
  const owned = (entry.surveyModels ??= new Map());
  if (owned.has(name)) return;
  const { build, release } = models[name];
  const mesh = build(entry.ground.material.uniforms.grain);
  // Register before publishing so tile rollback covers an interrupted add.
  owned.set(name, { mesh, release, site: surveyLandmarks[name] });
  entry.group.add(mesh);
  return mesh;
}

export function mountLandmarks(entry) {
  for (const name of landmarksFor(entry.key)) mountLandmark(entry, name);
}

export function updateLandmarks(entry, x, z, distance) {
  if (!entry.surveyModels) return;
  for (const { mesh, site } of entry.surveyModels.values()) {
    if (!site.visibleWithin && !site.photoWithin) continue;
    const range = Math.hypot(x - site.x, z - site.z, distance);
    if (site.visibleWithin) mesh.visible = range < site.visibleWithin;
    if (range < site.photoWithin) mesh.updatePhoto();
  }
}

export function disposeLandmarks(entry) {
  if (!entry.surveyModels) return;
  const owned = entry.surveyModels;
  entry.surveyModels = undefined;
  for (const { mesh, release } of Array.from(owned.values()).reverse()) {
    mesh.removeFromParent();
    release(mesh);
  }
}
