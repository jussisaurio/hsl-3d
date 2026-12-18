import { followPath } from "./trail-progress.js";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  DoubleSide,
} from "three";
import { roofFloor } from "./camera.js";
import { stopLift } from "./islands.js";

// Depth-tested ground chevrons. The border and the face share one batch.
// Amber marks mapped crossings and stairs. Dots mark estimated joins.
const firstMark = 1.6,
  spacing = 2.25;
function trailMesh(path, ground) {
  const pos = [],
    rgb = [];
  let next = firstMark;
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1],
      [u, v, flags] = path[i],
      d = Math.hypot(u - x, v - z);
    if (!d) continue;
    const dx = (u - x) / d,
      dz = (v - z) / d;
    for (; next < d; next += spacing) {
      const a = x + dx * next,
        b = z + dz * next;
      const y = ground(a, b) + stopLift(a, b) + 0.21;
      const dot = flags & 4;
      function vertex(s, t, color) {
        pos.push(a + t * dx - s * dz, y, b + t * dz + s * dx);
        rgb.push(...color);
      }
      const fill = flags & 3 ? [1, 0.63, 0.1] : [0.16, 1, 0.87],
        edge = [0.008, 0.06, 0.12];
      for (const side of [-1, 1]) {
        const outline = dot
          ? [
              [0, 0.17],
              [side * 0.14, 0],
              [side * 0.14, 0],
              [0, -0.17],
            ]
          : [
              [0, 0.49],
              [side * 0.38, -0.16],
              [side * 0.38, -0.52],
              [0, 0.07],
            ];
        const face = dot
          ? [
              [0, 0.12],
              [side * 0.1, 0],
              [side * 0.1, 0],
              [0, -0.12],
            ]
          : [
              [0, 0.4],
              [side * 0.31, -0.15],
              [side * 0.31, -0.36],
              [0, 0.16],
            ];
        for (const k of [0, 1, 2, 0, 2, 3]) vertex(...face[k], fill);
        for (let k = 0; k < 3; k++) {
          for (const p of [
            outline[k],
            outline[k + 1],
            face[k],
            face[k],
            face[k + 1],
            outline[k + 1],
          ])
            vertex(...p, edge);
        }
      }
    }
    next -= d;
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new Float32BufferAttribute(rgb, 3));
  return new Mesh(
    geo,
    new MeshBasicMaterial({
      side: DoubleSide,
      vertexColors: true,
      toneMapped: false,
    }),
  );
}

let worker,
  seq = 0,
  timeout;
function request(x, z, u, v, done, avoid) {
  worker ??= new Worker(new URL("./foot-route.worker.js", import.meta.url), {
    type: "module",
  });
  const id = ++seq;
  clearTimeout(timeout);
  function release() {
    worker?.terminate();
    worker = null;
  }
  function finish(path) {
    if (id !== seq) return;
    seq++;
    clearTimeout(timeout);
    timeout = setTimeout(release, 45000);
    done(path);
  }
  worker.onerror = () => finish();
  worker.onmessage = ({ data }) => {
    if (data.id === id) finish(data.path);
  };
  timeout = setTimeout(() => finish(), 12000);
  worker.postMessage({ id, x, z, u, v, avoid });
}

// Keep the path out of mapped walls, including the same camera clearance
// margin used when moving on foot. Refuse rather than draw through a wall.
function obstruction(path, ground, roof) {
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1],
      [u, v] = path[i];
    const steps = Math.max(1, Math.ceil(Math.hypot(u - a, v - b) / 0.75));
    for (let k = 1; k <= steps; k++) {
      const x = a + ((u - a) * k) / steps,
        z = b + ((v - b) * k) / steps,
        y = ground(x, z) + 1.7;
      if (roofFloor(x, z, roof, y, ground) > y) return [x, z];
    }
  }
}
export function beginTrail(row, scene, ground, roof, x, z, finish) {
  let mesh,
    closed = false,
    follow;
  const [u, v] = row;
  const trip = {
    row,
    text: "Finding path…",
    x: u,
    z: v,
    close() {
      closed = true;
      if (mesh) {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
        mesh = null;
      }
    },
    update(x, z) {
      if (!follow) return;
      const step = follow(x, z);
      if (!step || step.distance < 5) {
        finish(step ? "At stop" : "Left path");
        return;
      }
      // Two sides of six face and eighteen border vertices each.
      // Clip passed marks in the existing batch. Restore them on backtracking.
      const passed = Math.max(
        0,
        Math.ceil((step.progress - firstMark) / spacing),
      );
      mesh.geometry.setDrawRange(passed * 48, Infinity);
      Object.assign(trip, step);
    },
  };
  const avoid = [];
  function receive(path) {
    if (closed) return;
    const blocked = path && obstruction(path, ground, roof);
    if (blocked && avoid.length < 4) {
      avoid.push(blocked);
      return request(x, z, u, v, receive, avoid);
    }
    if (!path || blocked) {
      finish("No clear path");
      return;
    }
    follow = followPath(path);
    mesh = trailMesh(path, ground);
    scene.add(mesh);
    trip.update(x, z);
  }
  request(x, z, u, v, receive, avoid);
  return trip;
}
