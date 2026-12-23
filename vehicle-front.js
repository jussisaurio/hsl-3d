import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";

// Local Z runs toward the rear. A transverse loft joins the belts of the
// existing coach to a convex windscreen. The roof and sill share the same
// cross sections as the pillars, including the returns beside the doors.
export function vehicleFront({ bus, lamp, w, end, open, paint, accent, box, part }) {
  const black = "#0d131b",
    rubber = "#24282c",
    chrome = "#bbc6ca";
  const side = w * 0.5 + 0.031;
  const edge = bus ? 0.877 : 0.797;
  const stations = [
    0,
    0.14,
    0.28,
    0.42,
    0.56,
    0.67,
    0.74,
    edge,
    0.911,
    0.956,
    0.982,
    0.996,
    1,
  ];
  const cols = stations
    .slice(1)
    .reverse()
    .map((x) => -x)
    .concat(stations);
  const bow = bus ? 0.092 : 0.292;
  const setback = bus ? 0.25 : 0.476;
  const glassBase = bus ? 0.232 : 0.399;
  const rake = bus ? 0.047 : 0.079;
  const depth = (y) => glassBase - rake * (y - 1.31);
  function face(u, d) {
    const t = Math.max(0, (Math.abs(u) - edge) / (1 - edge));
    const curve = Math.sqrt(Math.max(0, 1 - t * t));
    return (d - bow * u * u) * curve - setback * (1 - curve);
  }
  function skin(rows, colour, finish = 0, xs = cols) {
    const pos = [],
      uv = [],
      idx = [];
    for (const [j, [y, d, scale = 1]] of rows.entries()) {
      for (const [i, u] of xs.entries()) {
        pos.push(side * u * scale, y, -face(u, d));
        uv.push((xs.at(-1) - u) / (xs.at(-1) - xs[0]), j / (rows.length - 1));
        const b = pos.length / 3 - 1,
          a = b - xs.length;
        if (i && j) idx.push(a - 1, b, a, a - 1, b - 1, b);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    part(g, 0, 0, end, colour, finish);
  }
  const sill = 1.36,
    header = 2.57;
  if (bus) {
    skin(
      [
        [0.282, -0.04, 0.93],
        [0.305, 0.146, 0.973],
        [0.345, 0.221, 0.995],
        [0.37, 0.236, 0.998],
      ],
      "#1a2027",
      vehicleFinish.rubber,
    );
    skin(
      [
        [0.37, 0.236, 0.998],
        [0.405, 0.248],
        [0.97, 0.25],
        [1.108, 0.239],
      ],
      paint,
    );
    // Recessed cooling intake with a bright lower blade.
    const grille = cols.filter((u) => Math.abs(u) <= 0.56);
    skin([[0.385, 0.253], [0.43, 0.259]], "#0a0d11", vehicleFinish.rubber, grille);
    skin([[0.602, 0.254], [0.61, 0.262], [0.634, 0.262], [0.642, 0.254]], "#0a0d11", 0, grille);
    skin(
      [
        [1.108, 0.239],
        [1.149, 0.264],
        [1.217, 0.267],
        [sill, depth(sill)],
      ],
      black,
    );
  } else {
    skin(
      [
        [0.242, -0.21, 0.86],
        [0.257, 0.36, 0.91],
        [0.293, 0.49, 0.931],
        [0.356, 0.54, 0.945],
      ],
      black,
    );
    skin(
      [
        [0.356, 0.54, 0.945],
        [0.49, 0.561, 0.96],
        [0.58, 0.563, 0.97],
        [0.786, 0.551, 0.99],
        [0.965, 0.475],
      ],
      paint,
    );
    skin(
      [
        [0.965, 0.475],
        [1.045, 0.464],
      ],
      accent,
    );
    skin(
      [
        [1.045, 0.464],
        [1.273, 0.431],
        [sill, depth(sill)],
      ],
      black,
    );
    const bumper = cols.filter((u) => Math.abs(u) <= 0.74);
    skin(
      [
        [0.532, 0.55],
        [0.554, 0.627],
        [0.581, 0.655],
        [0.758, 0.646],
        [0.792, 0.613],
        [0.813, 0.498],
      ],
      rubber,
      vehicleFinish.rubber,
      bumper,
    );
    skin(
      [
        [0.567, 0.657],
        [0.586, 0.659],
      ],
      "#40474d",
      0,
      bumper,
    );
    for (const s of [-1, 1])
      box(s * 0.887, 0.671, end - 0.444, 0.062, 0.235, 0.127, rubber, 0.025);
  }
  if (open) {
    // Continue the inner sill from the actual curved glazing to the
    // console. Surface normals face up on top and aft on the liner.
    const positions = [],
      indices = [];
    const row = cols.filter((u) => Math.abs(u) <= edge);
    for (const [i, u] of row.entries()) {
      const x = u * side,
        front = -face(u, depth(sill)) + 0.009;
      const back = bus ? 0.17 : 0.4;
      const k = i * 5;
      positions.push(
        x,
        sill - 0.003,
        front,
        x,
        1.403,
        front + 0.037,
        x,
        1.404,
        front + 0.057,
        x,
        1.39,
        back,
        x,
        1.16,
        back,
      );
      if (i)
        for (let j = 0; j < 4; j++) {
          const a = k - 5 + j;
          indices.push(a, a + 1, a + 5, a + 1, a + 6, a + 5);
        }
    }
    const liner = new T.BufferGeometry();
    liner.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    liner.setAttribute(
      "uv",
      new T.Float32BufferAttribute(
        new Float32Array((positions.length / 3) * 2),
        2,
      ),
    );
    liner.setIndex(indices);
    liner.computeVertexNormals();
    part(liner, 0, 0, end, "#26333e", vehicleFinish.matte);
  }
  const panes = [
    [sill, depth(sill)],
    [header, depth(header)],
  ];
  skin(
    panes,
    "#223849",
    open ? vehicleFinish.glazing : vehicleFinish.window,
    cols.filter((u) => Math.abs(u) <= edge),
  );
  for (const s of [-1, 1]) {
    skin(
      panes,
      black,
      0,
      cols.filter((u) => s * u >= edge),
    );
    box(
      s * (side - 0.072),
      1.955,
      end + setback - 0.09,
      0.147,
      1.31,
      0.23,
      black,
    );
  }
  skin(
    [
      [header, depth(header)],
      [2.98, depth(2.98)],
    ],
    black,
    coachFinish.frontDisplay,
    cols.filter((u) => Math.abs(u) <= edge),
  );
  for (const s of [-1, 1])
    skin(
      [
        [header, depth(header)],
        [2.98, depth(2.98)],
      ],
      black,
      0,
      cols.filter((u) => s * u >= edge),
    );
  skin(
    [
      [2.98, depth(2.98)],
      [3.026, depth(2.98) - 0.006],
      [3.101, 0.075, 0.989],
      [3.165, -0.056, 0.961],
      [3.174, -setback, 0.91],
    ],
    bus ? paint : "#bac4ca",
  );
  // Move lens rings and their glass together onto the curved headlamp band.
  function lens(x, y, d, r, colour, finish = 0, stretch = 0, optic) {
    // Include the tangent points on both half circles so each side of
    // the running light is a continuous strip, even at grazing angles.
    const g = new T.CircleGeometry(r, stretch ? 18 : 16).rotateY(Math.PI);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let u = x + p.getX(i),
        v = p.getY(i);
      if (stretch && i) {
        const top = i <= 9 || i === 19;
        const theta = Math.PI * (top ? ((i - 1) % 18) / 8 : 1 + (i - 10) / 8);
        u = x - r * Math.cos(theta);
        v = r * Math.sin(theta) + (top ? stretch : -stretch);
      }
      p.setXYZ(i, u, y + v, -face(u / side, d));
    }
    g.computeVertexNormals();
    // UVs outside the unit square ask the shader for a full headlamp.
    if (optic) for (let i = 0, { uv } = g.attributes; i < uv.count; i++) uv.setX(i, uv.getX(i) + 2);
    part(g, 0, 0, end, colour, finish);
  }
  function strip(a, b, colour, r = 0.012, finish = 0) {
    const v = new T.Vector3(...a),
      delta = new T.Vector3(...b).sub(v);
    const g = new T.CylinderGeometry(r, r, delta.length(), 6, 1, true);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        delta.clone().normalize(),
      ),
    );
    v.addScaledVector(delta, 0.5);
    part(g, v.x, v.y, end + v.z, colour, finish);
  }
  for (const s of [-1, 1]) {
    const x = s * lamp.offset;
    if (bus) {
      lens(x, 0.709, 0.265, 0.133, black, 0, 0.148);
      lens(x, 0.709, 0.273, 0.114, "#edfaff", vehicleFinish.lamp, 0.148);
      lens(x, 0.709, 0.281, 0.092, "#162331", 0, 0.148);
      for (const offset of lamp.offsets) {
        const cx = s * offset;
        lens(cx, lamp.height, 0.288, 0.079, chrome);
        lens(cx, lamp.height, 0.296, 0.069, "#e7f8ff", vehicleFinish.lamp, 0, true);
      }
      lens(x, 0.594, 0.288, 0.061, "#576775");
      lens(x, 0.594, 0.294, 0.046, "#17212b");
      lens(x, 0.46, 0.297, 0.022, "#ff9b23", vehicleFinish.lamp);
      strip(
        [s * 0.004, 0.949, -0.262],
        [s * 0.686, 0.949, -0.241],
        chrome,
        0.019,
      );
      strip(
        [s * 0.686, 0.949, -0.241],
        [s * 0.778, 1.01, -0.227],
        chrome,
        0.019,
      );
      // Mirror stalk, hinge, painted hood and detachable head.
      strip([s * 1.17, 2.77, 0.106], [s * 1.5, 2.74, -0.182], rubber, 0.041);
      strip([s * 1.5, 2.74, -0.182], [s * 1.58, 2.55, -0.234], black, 0.041);
      box(s * 1.58, 2.333, end - 0.232, 0.207, 0.536, 0.202, black, 0.084);
      box(
        s * 1.58,
        2.326,
        end - 0.127,
        0.169,
        0.448,
        0.022,
        "#64869b",
        0.01,
        vehicleFinish.window,
      );
    } else {
      const xs = [0.34, 0.46, 0.56, 0.66, 0.74, 0.797, 0.843]
        .map((u) => s * u)
        .sort((a, b) => a - b);
      skin(
        [
          [1.074, 0.47],
          [1.247, 0.449],
        ],
        "#3d4a51",
        0,
        xs,
      );
      skin(
        [
          [1.092, 0.477],
          [1.223, 0.459],
        ],
        "#15212c",
        0,
        xs,
      );
      for (const offset of lamp.offsets) {
        const cx = s * offset;
        lens(cx, lamp.height, 0.479, 0.074, chrome);
        lens(cx, lamp.height, 0.49, 0.064, "#e2f5ff", vehicleFinish.lamp, 0, true);
      }
      strip(
        [s * 0.8, 1.16, -0.374],
        [s * 0.976, 1.16, -0.309],
        "#faffff",
        0.018,
        vehicleFinish.lamp,
      );
      box(s * 1.254, 2.738, end + 0.396, 0.142, 0.094, 0.222, accent, 0.043);
      box(s * 1.312, 0.867, end + 0.374, 0.019, 0.052, 0.109, "#ff9212", 0, vehicleFinish.lamp);
    }
    // A parked blade follows the curvature at three stations.
    const tip = bus ? s * 0.93 : s * 0.139 - 0.63;
    const root = bus ? s * 0.24 : s * 0.104;
    const at = (t) => {
      const u = root + (tip - root) * t,
        y = 1.288 + t * (bus ? 0.548 : 1.027);
      return [u, y, -face(u / side, depth(y)) - 0.061];
    };
    strip(at(0), at(0.49), rubber, 0.018, vehicleFinish.rubber);
    strip(at(0.35), at(0.69), black, 0.013, vehicleFinish.rubber);
    strip(at(0.69), at(1), black, 0.013, vehicleFinish.rubber);
    lens(root, 1.287, depth(1.287) + 0.058, 0.031, black);
  }
  if (open) {
    if (bus)
      skin(
        [
          [1.004, 0.26],
          [1.101, 0.258],
        ],
        paint,
        coachFinish.fleetNumber,
        [-0.88, -0.8, -0.71, -0.64],
      );
    else
      skin(
        [
          [0.968, 0.485],
          [1.043, 0.475],
        ],
        accent,
        coachFinish.fleetNumber,
        [-0.117, 0, 0.117],
      );
  }
  if (bus) {
    for (const s of [-1, 1]) {
      strip(
        [s * 0.842, 0.353, -0.208],
        [s * 0.842, 1.103, -0.211],
        "#114372",
        0.006,
      );
      strip([s * 0.842, 0.353, -0.208], [0, 0.353, -0.242], "#004e89", 0.007);
      strip([s * 1.14, 1.198, -0.206], [0, 1.198, -0.28], "#293542", 0.008);
    }
    box(0, 0.499, end - 0.271, 0.534, 0.142, 0.019, black);
    box(0, 0.499, end - 0.284, 0.508, 0.113, 0.012, "#dae3eb");
    box(0.228, 0.499, end - 0.292, 0.056, 0.11, 0.008, "#184899");
    // Printed fleet mark samples the same atlas as the side livery.
    const g = new T.PlaneGeometry(0.473, 0.19).rotateY(Math.PI);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(
        i,
        1 - (831 - uv.getX(i) * 227) / 2048,
        0.5 + (uv.getY(i) - 0.5) * 0.705,
      );
    part(g, 0, 0.751, end - 0.261, paint, coachFinish.badge);
  }
}
