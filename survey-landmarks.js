import { landmarksFor, surveyLandmarks } from "./domain/survey-landmarks.js";
import { stationGrill } from "./grilli.js";
import { frontage } from "./pohjoisesplanadi.js";
import { palaceFacade } from "./palace.js";
import { kaivokatu } from "./roofs.js";
import { terminalFrame } from "./terminal-frame.js";
import { jettyArch } from "./jetty.js";
import { churchCrown } from "./island-church.js";

function releaseMesh(mesh) {
  mesh.geometry.dispose();
  mesh.material.dispose();
}

const models = {
  grill: { build: stationGrill, release: (mesh) => mesh.release() },
  palace: { build: palaceFacade, release: releaseMesh },
  frontage: { build: frontage, release: releaseMesh },
  lattice: {
    build: kaivokatu,
    release(mesh) {
      // The roof material is shared across tiles.
      mesh.geometry.dispose();
      mesh.dispose();
    },
  },
  terminal: {
    build: () => terminalFrame(),
    release(mesh) {
      releaseMesh(mesh);
      mesh.dispose();
    },
  },
  jetty: { build: jettyArch, release: releaseMesh },
  church: { build: churchCrown, release: (group) => group.release() },
};

export function mountLandmark(entry, name) {
  if (!landmarksFor(entry.key).includes(name)) return;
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
