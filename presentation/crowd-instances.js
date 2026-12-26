import * as T from "three";
import { angleCount, legs } from "../domain/pedestrian-rig.js";
const common = { origin: 3, axisScale: 3, legs: 4 };
const body = { ...common, grade: 4, coatTint: 3, gait: 4, shoes: 4, grip: 4 };
const shadow = { ...common, pavement: 4 };
export const closeLimit = 64,
  crowdLimit = 460;
function layout(fields) {
  let stride = 0;
  const offsets = {};
  for (const [name, size] of Object.entries(fields)) {
    offsets[name] = stride;
    stride += size;
  }
  return { fields, offsets, stride };
}
export const bodyLayout = layout(body);
const shadowLayout = layout(shadow);
const profiles = {
  near: { capacity: closeLimit, layout: bodyLayout },
  middle: { capacity: closeLimit, layout: bodyLayout },
  far: { capacity: crowdLimit, layout: bodyLayout },
  plain: { capacity: crowdLimit, layout: bodyLayout },
  afar: { capacity: crowdLimit, layout: bodyLayout },
  shadow: { capacity: crowdLimit, layout: shadowLayout },
};
export class CrowdBatch extends T.Mesh {
  constructor(source, material, role) {
    const {
      capacity,
      layout: { fields, offsets, stride },
    } = profiles[role];
    const g = source.isInstancedBufferGeometry
      ? source
      : new T.InstancedBufferGeometry();
    if (g !== source) {
      g.setIndex(source.index);
      for (const [name, attr] of Object.entries(source.attributes))
        g.setAttribute(name, attr);
      g.boundingSphere = source.boundingSphere;
    }
    super(g, material);
    this.name = role;
    const stream = (this.stream = new T.InstancedInterleavedBuffer(
      new Float32Array(capacity * stride),
      stride,
    ).setUsage(T.DynamicDrawUsage));
    for (const [name, size] of Object.entries(fields)) {
      g.setAttribute(
        name,
        new T.InterleavedBufferAttribute(stream, size, offsets[name]),
      );
    }
    this.range = { start: 0, count: 0 };
    this.frustumCulled = this.visible = false;
    this.count = 0;
  }
  get count() {
    return this.geometry.instanceCount;
  }
  set count(n) {
    this.geometry.instanceCount = n;
  }
  upload() {
    this.visible = this.count > 0;
    if (!this.visible) return;
    const stream = this.stream;
    this.range.count = this.count * stream.stride;
    stream.updateRanges[0] = this.range;
    stream.needsUpdate = true;
  }
}

const [positive, negative] = legs;
function place(attrs, i, position, c, s, actor, a) {
  attrs.origin.setXYZ(i, position.x, position.y, position.z);
  attrs.axisScale.setXYZ(i, c, s, actor.size);
  attrs.legs.setXYZW(
    i,
    a[positive.hip],
    a[positive.knee],
    a[negative.hip],
    a[negative.knee],
  );
}

// One scratch record per renderer, consumed immediately by both streams.
export function pedestrianFrame() {
  return {
    position: new T.Vector3(),
    angles: new Float32Array(angleCount),
    lift: 0,
    footing: new Float64Array(3),
    c: 0,
    s: 0,
    ground: 0,
    time: 0,
    grip: null,
    // Overrides what the person brings along.
    prop: null,
  };
}
export function writePedestrian(batch, i, shadows, h, p, frame) {
  const { position, c, s, ground, footing, time, grip } = frame;
  const body = batch.geometry.attributes,
    shadow = shadows.geometry.attributes;
  place(body, i, position, c, s, p, frame.angles);
  place(shadow, h, position, c, s, p, frame.angles);
  // The road card of a bicycle holds its rider's shadow as well.
  if (p.ride) shadow.axisScale.setXYZ(h, 0, 0, 0);
  const dx = ground ? footing[1] * ground : 0,
    dz = ground ? footing[2] * ground : 0;
  const prop = frame.prop ?? p.prop;
  // The slope, then what the person brings along and where they look.
  body.grade.setXYZW(i, dx, dz, prop, p.gaze);
  // The fraction tells one breath from another. Nobody seated shows any.
  shadow.pavement.setXYZW(h, dx, dz, frame.lift, p.seated ? 9 : prop + 0.49 * p.hair);
  body.coatTint.setXYZ(i, p.coat[0], p.coat[1], p.coat[2]);
  body.gait.setXYZW(i, p.phase * Math.PI * 2, p.walk + p.run, p.skin, p.hair);
  body.shoes.setXYZW(
    i,
    frame.angles[positive.ankle],
    frame.angles[negative.ankle],
    frame.lift,
    time * 0.76,
  );
  // A seated actor has no carried prop. Only the GPU shares these lanes.
  const pose = p.bench?.pose;
  if (pose) body.grip.setXYZW(i, 0, pose.turn, pose.focus, pose.open);
  else if (grip) body.grip.setXYZW(i, grip[0], grip[1], grip[2], grip[3]);
  else body.grip.setXYZW(i, 0, 0, 0, 0);
}
