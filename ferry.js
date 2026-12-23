import { vehicleFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";
import { passenger } from "./seated-passenger.js";

import { ferryLayout } from "./domain/ferry.js";

function promenade(part, riders) {
  for (const { direction, x, y, z, slot: seed } of riders) {
    const trousers = seed % 2 ? "#424855" : "#354761";
    function seated(g, px, py, pz, colour) {
      // UV is unused on cloth. It carries a common phase for each person.
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, seed, 0);
      part(g, px, py, pz, colour, vehicleFinish.matte);
    }
    passenger(seated, x, y, z, direction, seed);
    for (const side of [-1, 1]) {
      const leg = x + side * 0.094;
      seated(
        new T.CylinderGeometry(0.079, 0.065, 0.388, 6).rotateX(
          (-direction * Math.PI) / 2,
        ),
        leg,
        y + 0.051,
        z + direction * 0.187,
        trousers,
      );
      seated(
        new T.CylinderGeometry(0.069, 0.045, 0.432, 6).rotateX(
          direction * 0.09,
        ),
        leg,
        y - 0.226,
        z + direction * 0.37,
        trousers,
      );
      seated(
        new T.BoxGeometry(0.106, 0.092, 0.257),
        leg,
        y - 0.456,
        z + direction * 0.426,
        "#25252a",
      );
    }
  }
}

// Representative Suomenlinna II. The HFP heading determines which end
// leads. All sections are measured from the waterline in metres.
const white = "#e8ebe7",
  shade = "#b7c3ca",
  rail = "#d1d9d9",
  seal = "#29343a",
  rubber = "#1d2428",
  deck = "#5d706f",
  glass = "#244358",
  orange = "#e44919",
  lamp = "#ffedc2";

// Horizontal shell stations with chamfered ends. Independent faces keep
// the chines crisp without coincident layers at the waterline or fenders.
function section([y, w, l, cut]) {
  const x = w - cut,
    z = l - cut;
  return [
    [-x, y, -l],
    [x, y, -l],
    [w, y, -z],
    [w, y, z],
    [x, y, l],
    [-x, y, l],
    [-w, y, z],
    [-w, y, -z],
  ];
}
function shell(a, b, top) {
  const xyz = [],
    uv = [],
    lower = section(a),
    upper = section(b);
  function face(p, q, r) {
    xyz.push(...p, ...q, ...r);
    uv.push(0, 0, 0, q[1] === b[0] ? 1 : 0, 1, r[1] === b[0] ? 1 : 0);
  }
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    face(lower[i], upper[i], upper[j]);
    face(lower[i], upper[j], lower[j]);
    if (top) face([0, b[0], 0], upper[j], upper[i]);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

export function ferry({ part, box, near, layout = ferryLayout }) {
  const {
    lower,
    saloon,
    seating,
    deck: {
      height,
      towerEnd,
      rail: upperRail,
      edge,
      lamp: deckLamp,
      raft,
      ring,
    },
    bridge,
  } = layout;
  const {
    halfWidth: beam,
    halfLength: end,
    height: floor,
    rail: lowerRail,
  } = lower;
  const { sill, glazingEnd, side: bridgeSide, end: bridgeEnd } = bridge;
  const sides = [-1, 1];
  function stack(start, rows) {
    for (let i = 0; i < rows.length; i++) {
      const [color, end, finish] = rows[i];
      part(shell(start, end, i === rows.length - 1), 0, 0, 0, color, finish);
      start = end;
    }
  }
  stack(
    [-1.5, beam - 0.9, end - 2.5, 1.8],
    [
      ["#342c2b", [0.12, beam - 0.34, end - 0.6, 1.68]],
      [rubber, [0.37, beam - 0.22, end - 0.35, 1.63]],
      ["#aebabc", [0.61, beam - 0.2, end - 0.22, 1.63]],
      [rubber, [0.69, beam, end, 1.62]],
      [rubber, [0.99, beam, end, 1.62]],
      [seal, [1.06, beam - 0.16, end - 0.17, 1.57]],
      [white, [floor - 0.05, beam - 0.16, end - 0.17, 1.57]],
      [deck, [floor, beam - 0.17, end - 0.18, 1.56]],
    ],
  );
  part(new T.PlaneGeometry(4.2, 0.7), 0, floor - 0.49, end - 0.155, white, 9);
  // Saloon, recessed gasket strip, drip edge and promenade deck.
  const wall = (y) => [y, saloon.side, saloon.end, 0.66];
  stack(wall(floor - 0.02), [
    [shade, wall(floor + 0.19)],
    [white, wall(saloon.sill - 0.08)],
    [seal, wall(saloon.sill)],
    [glass, wall(saloon.lintel), 10],
    [seal, wall(saloon.lintel + 0.09)],
    [shade, wall(height - 0.38)],
    [seal, [height - 0.35, edge.x, edge.z, 0.91]],
    [white, [height - 0.03, edge.x, edge.z, 0.91]],
    [deck, [height, edge.x - 0.01, edge.z - 0.01, 0.91], 29],
  ]);
  // Central wheelhouse projects over the narrower stair tower.
  stack(
    [height - 0.01, 2.38, towerEnd, 0.5],
    [
      [shade, [height + 0.35, 2.38, towerEnd, 0.5]],
      [white, [height + 0.97, 2.38, towerEnd, 0.5]],
      [glass, [height + 2.11, 2.38, towerEnd, 0.5], 10],
      [shade, [height + 2.37, 2.38, towerEnd, 0.5]],
      [shade, [bridge.base, bridgeSide, bridgeEnd, 0.85]],
      [white, [sill - 0.08, bridgeSide, bridgeEnd, 0.85]],
      [seal, [sill, bridgeSide, bridgeEnd, 0.85]],
      [glass, [sill + 1.25, bridgeSide + 0.25, glazingEnd, 0.85], 1],
      [seal, [sill + 1.33, bridgeSide + 0.36, glazingEnd + 0.12, 0.87]],
      [white, [sill + 1.59, bridgeSide + 0.36, glazingEnd + 0.12, 0.87]],
      ["#b2bdbd", [sill + 1.64, bridgeSide + 0.31, glazingEnd + 0.07, 0.87]],
    ],
  );
  box(0, sill + 3.14, 0, 0.16, 3.1, 0.16, white);
  box(0, sill + 3.21, 0, 3.4, 0.12, 0.17, white);
  box(0, sill + 4.77, 0, 0.18, 0.21, 0.18, lamp, 0, 2);
  if (!near) return;
  promenade(part, layout.riders);

  for (const { x, y, z, direction, width: span } of layout.benches) {
    box(x, y - 0.285, z, seating.baseWidth, 0.43, seating.baseDepth, "#35484c");
    for (const dz of [-0.17, 0, 0.17])
      box(x, y - 0.035, z + dz, span - 0.02, 0.075, 0.148, "#b28b60", 0, 28);
    box(
      x,
      y + 0.225,
      z - direction * 0.26,
      seating.backWidth,
      0.56,
      0.091,
      "#916e4a",
      0,
      27,
      -direction * 0.14,
    );
    box(
      x,
      y + 0.512,
      z - direction * 0.299,
      span,
      0.047,
      0.099,
      "#b18a62",
      0,
      28,
    );
  }

  // Straight guardrails with separate midrails and teak cap.
  function fence(x, y, z, length, side) {
    const n = Math.ceil(length / 1.53);
    for (let i = 0; i <= n; i++) {
      const along = length * (i / n - 0.5);
      box(
        x + (side ? 0 : along),
        y + 0.54,
        z + (side ? along : 0),
        0.059,
        1.08,
        0.059,
        rail,
      );
    }
    for (const dy of [0.34, 0.69, 1.08])
      box(
        x,
        y + dy,
        z,
        side ? 0.068 : length,
        0.059,
        side ? length : 0.068,
        dy === 1.08 ? "#947357" : rail,
      );
  }
  function guard(profile, y, start = 0) {
    const { x, z, endWidth, sideEnd, corner } = profile;
    for (const s of sides) {
      fence(0, y, s * z, endWidth, false);
      if (!start) fence(s * x, y, 0, 2 * sideEnd, true);
      for (const q of sides) {
        if (start)
          fence(q * x, y, (s * (sideEnd + start)) / 2, sideEnd - start, true);
        for (const h of [0.34, 0.69, 1.08]) {
          part(
            new T.BoxGeometry(corner.length, 0.059, 0.068).rotateY(
              q * s * corner.angle,
            ),
            q * corner.x,
            y + h,
            s * corner.z,
            h === 1.08 ? "#947357" : rail,
          );
        }
      }
    }
  }
  guard(upperRail, height);
  guard(lowerRail, floor, saloon.end - 0.11);
  for (const s of sides) {
    for (const q of sides) {
      box(
        q * (upperRail.x - 0.8),
        (floor + height - 0.37) / 2,
        s * (upperRail.z - 0.25),
        0.14,
        height - floor - 0.32,
        0.14,
        white,
      );
      box(
        q * (upperRail.x - 0.79),
        height - 0.87,
        s * (upperRail.z - 0.78),
        0.13,
        1.36,
        0.14,
        shade,
        0,
        0,
        -s * 0.81,
      );
      box(
        q * deckLamp.x,
        deckLamp.y,
        s * deckLamp.z,
        0.48,
        0.09,
        0.21,
        lamp,
        0,
        2,
      );
      // Mooring bollards and vertical rubber buffers.
      box(q * (beam - 1.69), 2.08, s * (end - 1.19), 0.66, 0.16, 0.53, seal);
      for (const dx of [-0.16, 0.16]) {
        part(
          new T.CylinderGeometry(0.102, 0.102, 0.34, 8),
          q * (beam - 1.69) + dx,
          2.33,
          s * (end - 1.19),
          seal,
        );
        part(
          new T.CylinderGeometry(0.14, 0.14, 0.05, 8),
          q * (beam - 1.69) + dx,
          2.5,
          s * (end - 1.19),
          rubber,
        );
      }
      box(
        q * (beam - 1.87),
        1.13,
        s * (end - 0.14),
        0.29,
        1.59,
        0.28,
        rubber,
        0.055,
      );
      box(
        q * (beam - 1.87),
        1.57,
        s * (end + 0.01),
        0.17,
        0.16,
        0.022,
        "#eab144",
      );
      // Upper deck raft canisters, saddles and securing bands.
      const z = q * raft.z;
      for (const dz of [-0.54, 0.54]) {
        box(s * raft.x, height + 0.23, z + dz, 0.83, 0.44, 0.105, shade);
        part(
          new T.CylinderGeometry(0.399, 0.399, 0.08, 12).rotateX(Math.PI / 2),
          s * raft.x,
          height + 0.73,
          z + dz,
          seal,
        );
      }
      part(
        new T.CylinderGeometry(0.38, 0.38, 1.75, 12).rotateX(Math.PI / 2),
        s * raft.x,
        height + 0.73,
        z,
        white,
      );
      // Lifebuoys on the railings.
      part(
        new T.TorusGeometry(0.298, 0.077, 5, 16),
        q * ring.x,
        ring.y,
        s * ring.z,
        orange,
      );
      for (const sign of sides) {
        box(
          q * ring.x + sign * 0.297,
          ring.y,
          s * ring.z,
          0.161,
          0.1,
          0.161,
          white,
        );
        box(
          q * ring.x,
          ring.y + sign * 0.297,
          s * ring.z,
          0.1,
          0.161,
          0.161,
          white,
        );
      }
    }
    // Mullions, doors and saloon glazing.
    const crown = (saloon.lintel + saloon.sill) / 2;
    const frameHeight = saloon.lintel - saloon.sill + 0.24;
    const span = saloon.end - 0.76;
    const bays = Math.max(1, Math.round(span / 1.5));
    for (let j = -bays; j <= bays; j++)
      box(
        s * (saloon.side + 0.01),
        crown,
        (j * span) / bays,
        j % 4 === 0 ? 0.12 : 0.082,
        frameHeight,
        j % 4 === 0 ? 0.23 : 0.095,
        white,
      );
    for (let j = -2; j <= 2; j++) {
      box(
        (j * (saloon.side - 0.77)) / 2,
        crown - 0.01,
        s * (saloon.end + 0.01),
        0.145,
        frameHeight,
        0.107,
        white,
      );
      box(
        s * 2.39,
        height + 1.55,
        (j * (towerEnd - 0.66)) / 2,
        0.086,
        1.23,
        0.19,
        white,
      );
      box(
        (j * (bridgeSide - 0.94)) / 2,
        sill + 0.625,
        s * (glazingEnd - 0.118),
        0.08,
        1.33,
        0.071,
        rail,
        0,
        0,
        s * 0.197,
      );
      box(
        s * (bridgeSide + 0.132),
        sill + 0.625,
        (j * (glazingEnd - 1.19)) / 2,
        0.071,
        1.33,
        0.08,
        rail,
        0,
        0,
        0,
        -s * 0.197,
      );
    }
    box(0, 3.17, s * (saloon.end + 0.08), 2.34, 2.34, 0.135, seal);
    box(0, 3.17, s * (saloon.end + 0.16), 2.17, 2.26, 0.072, shade);
    for (const q of sides) {
      box(
        0.54 * q,
        3.34,
        s * (saloon.end + 0.21),
        0.91,
        1.57,
        0.048,
        glass,
        0,
        10,
      );
      box(0.22 * q, 3.03, s * (saloon.end + 0.26), 0.051, 0.48, 0.063, rail);
      box(q * 1.49, height + 1.56, s * towerEnd, 0.13, 1.24, 0.11, shade);
    }
    box(0, 4.27, s * (saloon.end + 0.24), 1.37, 0.11, 0.08, lamp, 0, 2);
    // Stair door out to the promenade, a lamp over it, and lockers for the
    // lifejackets on both sides where nobody needs to walk.
    const wall = s * towerEnd;
    box(0, height + 1.06, wall + s * 0.02, 1.08, 2.12, 0.07, seal);
    box(0, height + 1.05, wall + s * 0.05, 0.94, 2.02, 0.07, white);
    box(0, height + 1.5, wall + s * 0.07, 0.5, 0.62, 0.07, glass, 0, 10);
    box(0.36, height + 1.02, wall + s * 0.12, 0.045, 0.26, 0.07, rail);
    box(0, height + 2.2, wall + s * 0.09, 0.62, 0.08, 0.13, lamp, 0, 2);
    for (const q of sides) {
      box(q * 1.6, height + 0.27, wall + s * 0.3, 1.2, 0.52, 0.46, white);
      box(q * 1.6, height + 0.56, wall + s * 0.3, 1.26, 0.07, 0.52, orange);
    }
    box(s * 0.82, height + 1.12, wall + s * 0.1, 0.17, 0.5, 0.16, "#c2241c");
    // Boarding plate at the end gate, with yellow edges underfoot.
    box(0, floor + 0.03, s * (end - 1.35), 2.2, 0.05, 1.3, shade);
    for (const dz of [-0.58, 0.58])
      box(0, floor + 0.062, s * (end - 1.35) + dz, 2.2, 0.02, 0.12, "#eab144");
    // Wipers parked across the wheelhouse glass and a pair of floodlights.
    for (const x of [-1.3, 0, 1.3])
      box(x, sill + 0.36, s * (glazingEnd - 0.12), 0.72, 0.035, 0.05, seal, 0, 0, 0, 0.3);
    part(
      new T.CylinderGeometry(0.15, 0.11, 0.2, 8).rotateX((s * Math.PI) / 2),
      s * 1.2, sill + 1.8, s * (glazingEnd - 0.2), lamp, 2,
    );
    // Ventilation louvres, exhaust pipes and mast aerials.
    box(s * 2.26, sill + 2.06, 0, 1.18, 0.92, 1.97, white, 0.09);
    for (let j = 0; j < 5; j++)
      box(s * 2.858, sill + 1.83 + j * 0.113, 0, 0.056, 0.064, 1.69, seal);
    for (const z of [-0.43, 0.43]) {
      part(
        new T.CylinderGeometry(0.219, 0.219, 0.6, 12),
        s * 2.26,
        sill + 2.76,
        z,
        seal,
      );
      part(
        new T.CylinderGeometry(0.175, 0.175, 0.038, 12),
        s * 2.26,
        sill + 3.07,
        z,
        rubber,
      );
    }
    box(
      s * 1.53,
      sill + 3.41,
      0,
      0.15,
      0.25,
      0.16,
      s < 0 ? "#fa2510" : "#16e88b",
      0,
      2,
    );
    box(s * 2.97, sill + 2.7, s * 1.92, 0.036, 2.2, 0.036, seal);
    box(0, sill + 1.93, s * 2.32, 0.19, 0.61, 0.19, shade);
    part(
      new T.CylinderGeometry(0.42, 0.47, 0.3, 12),
      0,
      sill + 2.35,
      s * 2.32,
      white,
    );
    box(0, sill + 2.64, s * 2.32, 2.05, 0.16, 0.19, white);
  }
  box(0, height + 1.37, upperRail.z - 0.03, 0.064, 2.84, 0.064, rail);
  for (const back of [false, true]) {
    const flag = new T.PlaneGeometry(1.8, 1.1, 14, 4);
    if (back) {
      const idx = flag.index.array;
      for (let i = 0; i < idx.length; i += 3)
        [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
      flag.computeVertexNormals();
    }
    flag.translate(0.9, 0, 0).rotateY(-0.48);
    part(flag, 0, height + 2.17, upperRail.z - 0.03, white, 11);
  }
}
