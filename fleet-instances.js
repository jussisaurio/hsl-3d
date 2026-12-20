import { DynamicDrawUsage, InstancedBufferAttribute } from "three";
import { vehicleProfiles } from "./domain/fleet-assets.js";
import { uploadInstances } from "./fleet-buffers.js";

// All instance streams take their capacity from the transform buffer.
// Shared attributes follow a vehicle into the transparent pass by reference.
export const fleetCapacity = 1024;
const rail = {
  offsets: { size: 4, shared: true },
  grades: { size: 4, shared: true },
};
const streams = {
  lineCode: { size: 4, type: Uint8Array, shared: true },
  hinges: { size: 2, shared: true },
  doorSlide: { size: 1, shared: true, dynamic: true },
  motion: { size: 4, dynamic: true },
  fleetCode: { size: 4, type: Uint8Array },
  footprint: { size: 2 },
  ...rail,
};

function attach(mesh, name, glass) {
  const { size, type = Float32Array, shared, dynamic } = streams[name];
  const attribute = new InstancedBufferAttribute(
    new type(mesh.instanceMatrix.count * size),
    size,
  );
  if (dynamic) attribute.setUsage(DynamicDrawUsage);
  mesh.geometry.setAttribute(name, attribute);
  if (glass && shared) glass.geometry.setAttribute(name, attribute);
  return attribute;
}

export function vehicleInstances(mesh, mode, near, glass) {
  const profile = vehicleProfiles[mode];
  const active = [mesh.instanceMatrix];
  if (glass) glass.instanceMatrix = mesh.instanceMatrix;
  function add(name) {
    active.push(attach(mesh, name, glass));
  }
  if (profile.cabin) add("lineCode");
  if (profile.articulated) add("hinges");
  if (profile.family === "rail") {
    for (const name of Object.keys(rail)) add(name);
  }
  if (profile.family === "coach") {
    if (near) add("doorSlide");
    if (glass) {
      add("motion");
      add("fleetCode");
    }
  }
  mesh.userData.instanceStreams = active;
}

export function uploadVehicle(mesh) {
  for (const attr of mesh.userData.instanceStreams)
    uploadInstances(attr, mesh.count);
}

// A contact shadow knows its actual half-width and whether to bend with
// rail samples. Length alone cannot distinguish a train from a long tram.
export function lightInstances(mesh) {
  attach(mesh, "footprint");
  for (const name of Object.keys(rail)) attach(mesh, name);
}

export function uploadLights(mesh, railCount) {
  const { footprint, offsets, grades } = mesh.geometry.attributes;
  if (railCount) {
    uploadInstances(offsets, railCount);
    uploadInstances(grades, railCount);
  }
  if (mesh.count) {
    uploadInstances(footprint, mesh.count);
    uploadInstances(mesh.instanceMatrix, mesh.count);
  }
}
