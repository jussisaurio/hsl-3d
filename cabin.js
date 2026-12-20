import * as T from "three";
import { rider } from "./passengers.js";

// Local -Z is forward. The fleet mirrors authored -X to the curb side.
// Bay indices agree with both the outside frames and the aisle clearances.
export function boardingBay(bus, j, i, s) {
  if (s > 0) return false;
  return bus
    ? i === 0 || i === 5
    : j === 0
      ? i === 0 || i === 3
      : j === 1
        ? i === 1 || i === 4
        : i === 2;
}
export function cabin({ part, box, w, d, z, j, bus, panes, step }) {
  const side = w / 2;
  const pillar = "#18212b",
    gold = bus ? "#fdba38" : "#e6b431",
    metal = "#aeb6ba";
  const fixture = (x, y, t, a, b, c, colour, finish = 15, angle = 0) =>
    // Reserve finish 29 for moulded rectangular parts with 0..1 face UVs.
    box(x, y, z + t, a, b, c, colour, 0, finish === 15 ? 29 : finish, angle);
  const start = -d * 0.5,
    end = d * 0.5;
  const floor = 0.626;
  fixture(0, floor - 0.036, 0, w - 0.08, 0.072, d - 0.04, "#333f4d", 30);
  for (const s of [-1, 1]) {
    fixture(s * (side - 0.078), 0.965, 0, 0.112, 0.84, d - 0.09, "#485767");
    fixture(0, 0.965, s * (end - 0.078), w - 0.12, 0.84, 0.112, "#374552");
  }
  fixture(0, 2.733, 0, w - 0.065, 0.094, d - 0.05, "#d4d7d2");
  for (const s of [-1, 1]) {
    // Ceiling coves, inset light diffusers and grab rails.
    fixture(0.84 * s, 2.628, 0, 0.49, 0.136, d - 0.16, "#b5bdbe");
    fixture(0.59 * s, 2.625, 0, 0.106, 0.066, d - 0.18, "#ffeecd", 16);
    const clearCab = j === 0 ? 1.27 : 0;
    fixture(
      0.47 * s,
      2.368,
      clearCab * 0.5,
      0.034,
      0.034,
      d - 0.28 - clearCab,
      gold,
    );
    fixture((side - 0.055) * s, 1.306, 0, 0.112, 0.171, d - 0.27, "#354554");
    for (const a of [-1, 1])
      fixture(
        (side - 0.077) * s,
        2.012,
        a * (end - 0.12),
        0.162,
        1.567,
        0.275,
        pillar,
        0,
      );
  }
  // These fixtures are flush against a solid surface. Exclude the
  // hidden end faces from the worker mesh. BoxGeometry groups are
  // ordered +X, -X, +Y, -Y, +Z, -Z.
  const fixtures = new Map();
  function mount(x, y, t, width, height, depth, colour, omitTop = false) {
    const key = width + "/" + height + "/" + depth + "/" + omitTop;
    let block = fixtures.get(key);
    if (!block) {
      block = new T.BoxGeometry(width, height, depth);
      block.setIndex(Array.from(block.index.array).filter(
        (_, i) => i < (omitTop ? 12 : 18) || i >= 24,
      ));
      fixtures.set(key, block);
    }
    part(block, x, y, z + t, colour, 29);
  }
  function seat(x, t, index, facing, occupied, y) {
    const blue = bus ? "#25568a" : "#187087";
    const shell = bus ? "#728597" : "#6c8387";
    fixture(x, y - 0.05, t, 0.414, 0.109, 0.456, blue);
    fixture(
      x,
      y + 0.284,
      t - 0.225 * facing,
      0.439,
      0.661,
      0.084,
      shell,
      15,
      -0.096 * facing,
    );
    fixture(
      x,
      y + 0.292,
      t - 0.184 * facing,
      0.384,
      0.567,
      0.062,
      blue,
      17,
      -0.096 * facing,
    );
    if (index === 8) {
      // The seat directly ahead of the passenger lens fills the foreground.
      // Keep these parts in the existing worker-built cabin draw.
      const contour = new T.Shape();
      contour.moveTo(-.19, -.04);
      contour.lineTo(.19, -.04);
      contour.lineTo(.2, -.03);
      contour.lineTo(.2, .019);
      contour.lineTo(.183, .036);
      contour.lineTo(-.183, .036);
      contour.lineTo(-.2, .019);
      contour.lineTo(-.2, -.03);
      contour.closePath();
      const pad = new T.ExtrudeGeometry(contour, {
        depth: .098, bevelThickness: .009, bevelSize: .009, bevelSegments: 1,
      });
      const back = z + t + .253;
      part(pad, x, y + .624, back - .049, bus ? "#244e7a" : "#8a4037", 32);
      const path = new T.CatmullRomCurve3([
        [-.134, .646], [-.134, .696], [-.114, .724],
        [0, .73], [.114, .724], [.134, .696], [.134, .646],
      ].map(([u, v]) => new T.Vector3(u, v, 0)));
      part(new T.TubeGeometry(path, 10, .016, 6), x, y, back, "#a9b5b9", 31);
    } else {
      fixture(
        x,
        y + 0.624,
        t - 0.253 * facing,
        0.419,
        0.087,
        0.114,
        bus ? "#264b74" : "#944438",
      );
      mount(x, y + 0.681, t - 0.247 * facing, 0.279, 0.033, 0.055, metal);
    }
    if (occupied)
      rider(
        (g, a, b, c, colour, finish) => {
          // Encode seat identity and height for subtle independent motion
          // without animating or duplicating the seat or adjacent passengers.
          const uv = g.attributes.uv;
          for (let n = 0; n < uv.count; n++)
            uv.setXY(n, index, g.attributes.position.getY(n));
          part(g, a, b, c, colour, finish === 15 ? 19 : finish);
        },
        x,
        y,
        z + t,
        facing,
        index,
        false,
        true,
      );
  }
  // Seats sit behind the dark window sill. Leave the articulation, door
  // pockets and driver partition clear of passengers.
  for (let i = 0; i < panes; i++) {
    const t = start + 0.23 + (i + 0.5) * step;
    for (const s of [-1, 1]) {
      const door = boardingBay(bus, j, i, s);
      if (door) {
        for (const dir of [-1, 1]) {
          fixture(
            -side + 0.24,
            1.602,
            t + dir * (step * 0.5 - 0.109),
            0.041,
            1.954,
            0.042,
            gold,
          );
          fixture(
            -side + 0.24,
            1.472,
            t + dir * (step * 0.5 - 0.109),
            0.088,
            0.142,
            0.077,
            "#dc4533",
          );
        }
        fixture(-side + 0.198, 2.546, t, 0.159, 0.18, step - 0.03, metal);
        fixture(
          -side + 0.196,
          2.45,
          t,
          0.129,
          0.025,
          step - 0.14,
          "#fff4d6",
          16,
        );
        continue;
      }
      if (i === 0 && j === 0) continue;
      if (i % 2 === 0) {
        fixture(0.47 * s, 1.602, t - 0.21, 0.037, 1.966, 0.037, gold);
        fixture(0.47 * s, 2.345, t - 0.21, 0.073, 0.065, 0.069, pillar);
        fixture(0.47 * s, 1.542, t - 0.21, 0.068, 0.107, 0.081, "#bd3431");
      }
      const plinth = bus && t > 2 ? 1.125 : 0.977;
      // Half-height wheel housings stop below knee height. The aisle
      // between the two banks remains open through each section.
      const rise = plinth - 0.977;
      if (rise > 0)
        fixture(
          s * (side - 0.51),
          floor + rise / 2,
          t,
          0.915,
          rise,
          step - 0.003,
          "#394656",
        );
      for (let row = 0; row < 2; row++) {
        const a = t + (row - 0.5) * step * 0.5;
        const facing = !bus && i % 3 === 2 ? 1 : -1;
        const y = plinth + 0.097;
        mount(
          s * (side - 0.51),
          plinth - 0.18,
          a,
          0.83,
          0.36,
          0.276,
          "#253341",
          true,
        );
        const k = j * 52 + i * 8 + row * 4 + (s > 0 ? 2 : 0);
        for (let n = 0; n < 2; n++) {
          const x = s * (side - 0.287 - n * 0.452);
          // Reserve the curb-side window for the camera, moving its
          // passenger to the otherwise empty seat across the aisle.
          const id = k + n;
          const occupied = id === 14 || (id !== 12 && (id * 37 + 3) % 17 < (n ? 4 : 9));
          seat(x, a, id, facing, occupied, y);
        }
      }
    }
  }
  if (!j) {
    const x = bus ? 0.614 : 0,
      t = start + 0.91;
    const graphite = "#202932",
      surround = "#374552",
      trim = "#526372";
    fixture(x, 0.986, t - 0.29, bus ? 1.18 : 1.26, 0.73, 1.295, graphite);
    // A solid driver partition with a narrow inset door, ventilation
    // louvers, and an upholstered seat with separate head restraint.
    fixture(x, 1.98, t + 0.375, bus ? 1.17 : 1.26, 1.46, 0.092, surround);
    for (const s of [-1, 1]) {
      fixture(x + s * 0.511, 1.958, t + 0.314, 0.037, 1.458, 0.038, graphite);
      fixture(x + s * 0.392, 2.117, t + 0.313, 0.181, 0.807, 0.039, "#26303b");
      fixture(x + s * 0.394, 2.115, t + 0.286, 0.15, 0.775, 0.014, "#16212a");
      fixture(x + s * 0.394, 1.604, t + 0.284, 0.156, 0.036, 0.033, trim);
      fixture(x + s * 0.222, 1.734, t + 0.177, 0.066, 0.515, 0.152, graphite);
      fixture(x + s * 0.305, 1.499, t + 0.043, 0.098, 0.061, 0.434, graphite);
    }
    fixture(x, 2.446, t + 0.294, 0.535, 0.148, 0.056, graphite);
    for (let i = 0; i < 5; i++)
      fixture(x, 2.396 + 0.024 * i, t + 0.259, 0.482, 0.007, 0.022, trim);
    fixture(
      x,
      1.587,
      t + 0.227,
      0.5,
      0.819,
      0.116,
      bus ? "#38516c" : "#78363a",
      17,
    );
    fixture(x, 2.051, t + 0.186, 0.344, 0.202, 0.149, graphite);
    fixture(
      x,
      2.066,
      t + 0.102,
      0.293,
      0.156,
      0.024,
      bus ? "#37526a" : "#82444a",
      17,
    );
    fixture(0, 1.297, start + 0.153, w - 0.16, 0.193, 0.318, "#24303c");
    fixture(
      x,
      1.409,
      start + 0.282,
      bus ? 0.727 : 1.286,
      0.211,
      0.37,
      graphite,
    );
    fixture(x, 1.508, start + 0.27, bus ? 0.78 : 1.333, 0.047, 0.46, surround);
    rider(part, x, 1.263, z + t, -1, bus ? 88 : 17, true, true, !bus);
    // Display faces turn towards the operator. From the street the
    // monitor backs show their mount, edge trim and ventilation slots.
    function monitor(a, b, c, width, height) {
      fixture(a, b - 0.113, c, 0.046, 0.169, 0.054, graphite);
      fixture(a, b, c, width, height, 0.052, graphite, 15, -0.194);
      fixture(
        a,
        b + 0.004,
        c + 0.028,
        width - 0.03,
        height - 0.029,
        0.009,
        "#46667b",
        16,
        -0.194,
      );
      fixture(
        a,
        b,
        c - 0.027,
        width * 0.58,
        height * 0.57,
        0.034,
        surround,
        15,
        -0.194,
      );
      for (let i = 0; i < 5; i++)
        fixture(
          a + 0.019 * (i - 2),
          b + 0.012,
          c - 0.046,
          0.007,
          0.04,
          0.008,
          graphite,
          15,
          -0.194,
        );
    }
    if (bus) {
      monitor(x - 0.333, 1.746, start + 0.411, 0.209, 0.183);
      fixture(x, 1.58, start + 0.37, 0.298, 0.078, 0.009, "#254559", 16, -0.24);
      fixture(
        x,
        1.556,
        start + 0.276,
        0.346,
        0.091,
        0.171,
        "#171f27",
        15,
        -0.24,
      );
      part(
        new T.TorusGeometry(0.193, 0.018, 6, 24).rotateX(-0.83),
        x,
        1.585,
        z + t - 0.417,
        pillar,
        15,
      );
      // Fit the column behind the hub. Work in the tilted wheel plane
      // so switch caps stay attached as the spokes rotate.
      const wheelPart = (a, b, h, sx, sy, sz, color, kind = 27) =>
        fixture(
          x + a,
          1.585 + b * Math.cos(0.83) + h * Math.sin(0.83),
          t - 0.417 - b * Math.sin(0.83) + h * Math.cos(0.83),
          sx,
          sy,
          sz,
          color,
          kind,
          -0.83,
        );
      wheelPart(0, 0, -0.116, 0.074, 0.072, 0.191, pillar, 15);
      wheelPart(0, 0, 0, 0.389, 0.036, 0.035, graphite);
      wheelPart(0, -0.106, 0, 0.051, 0.172, 0.028, graphite);
      wheelPart(0, 0, 0.004, 0.116, 0.111, 0.066, surround);
      wheelPart(0, 0, 0.038, 0.108, 0.103, 0.008, graphite);
      wheelPart(0, 0.01, 0.043, 0.039, 0.009, 0.003, "#98a7af");
      for (const s of [-1, 1]) {
        wheelPart(s * 0.099, 0, 0.019, 0.081, 0.042, 0.009, trim);
        wheelPart(s * 0.099, 0, 0.024, 0.077, 0.038, 0.005, pillar);
        for (const offset of [-0.024, 0, 0.024]) {
          wheelPart(s * 0.099 + offset, 0, 0.027, 0.02, 0.031, 0.004, surround);
          wheelPart(
            s * 0.099 + offset,
            0.004,
            0.029,
            0.009,
            0.002,
            0.001,
            "#ccd6dc",
          );
        }
      }
      fixture(x - 0.246, 1.592, t - 0.453, 0.144, 0.012, 0.014, pillar);
    } else {
      for (const s of [-1, 1]) {
        monitor(s * 0.381, 1.645, start + 0.237, 0.292, 0.179);
        fixture(s * 0.251, 1.539, t - 0.333, 0.148, 0.044, 0.259, graphite);
        fixture(s * 0.251, 1.611, t - 0.333, 0.039, 0.151, 0.041, trim);
        fixture(s * 0.251, 1.665, t - 0.333, 0.112, 0.046, 0.062, graphite);
        for (let i = 0; i < 4; i++)
          fixture(
            s * (0.19 + 0.047 * i),
            1.543,
            start + 0.389,
            0.029,
            0.026,
            0.026,
            i === 0 ? "#bc4435" : trim,
          );
      }
      fixture(
        0,
        1.589,
        start + 0.317,
        0.378,
        0.111,
        0.008,
        "#254559",
        16,
        -0.155,
      );
      fixture(
        0,
        1.583,
        start + 0.242,
        0.419,
        0.142,
        0.133,
        graphite,
        15,
        -0.155,
      );
    }
    for (const s of [-1, 1]) {
      fixture(
        x + s * (bus ? 0.373 : 0.641),
        1.494,
        start + 0.279,
        0.017,
        0.106,
        0.424,
        graphite,
      );
      fixture(
        x + s * (bus ? 0.37 : 0.638),
        1.551,
        start + 0.277,
        0.009,
        0.009,
        0.408,
        trim,
      );
    }
    const stalk = bus ? 0.333 : 0.381;
    for (const s of bus ? [-1] : [-1, 1]) {
      const a = x + s * stalk,
        b = bus ? 1.746 : 1.645,
        c = start + (bus ? 0.411 : 0.237);
      const half = bus ? 0.1045 : 0.146;
      // Protective surround and a narrow row of physical keys.
      fixture(
        a,
        b + 0.089,
        c + 0.016,
        half * 2 + 0.008,
        0.012,
        0.069,
        "#111925",
        15,
        -0.194,
      );
      for (let j = 0; j < 5; j++) {
        const key = a + (j - 2) * 0.028;
        fixture(
          key,
          b - 0.077,
          c + 0.054,
          0.024,
          0.009,
          0.008,
          j === 0 ? "#329e89" : "#4d5866",
          15,
          -0.194,
        );
      }
    }
    // Demister vents, windscreen seals and a metal trim on the dash.
    fixture(x, 1.475, start + 0.042, bus ? 0.751 : 1.28, 0.012, 0.021, trim);
    for (const s of [-1, 1]) {
      fixture(
        x + s * (bus ? 0.299 : 0.493),
        1.531,
        start + 0.162,
        0.123,
        0.012,
        0.141,
        graphite,
      );
      for (let i = 0; i < 6; i++)
        fixture(
          x + s * (bus ? 0.299 : 0.493),
          1.539,
          start + 0.108 + i * 0.019,
          0.108,
          0.006,
          0.007,
          trim,
        );
    }
    for (let i = 0; i < 8; i++)
      fixture(
        x + (i - 3.5) * 0.045,
        1.516,
        start + 0.033,
        0.029,
        0.009,
        0.061,
        "#101a23",
      );
  }
}
