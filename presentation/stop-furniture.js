import { shelterLayout } from "../domain/shelter.js";
import { finish } from "./stop-surfaces.js";
// Loaded together, after the opening view.
export { posterArtGLSL } from "./poster-art.js";
export { floorGLSL, posterPinGLSL } from "./stop-surfaces.js";

// Pole and shelter have separate terrain anchors. Compile their independent
// options once so adding hardware also updates the instance budget.
export function compileStopFurniture(layout = shelterLayout) {
  const { slab, roof, glass, bench } = layout;
  const steel = 0x24302f,
    trim = 0x59686a,
    timber = [0xa8774a, 0xb58252],
    enamel = 0xe6e5d7,
    dark = 0x18272a;

  function build(draw, options) {
    const parts = [];
    function piece(
      batch,
      x,
      y,
      z,
      w,
      h,
      d,
      hex,
      kind = finish.frame,
      turn = 0,
    ) {
      // Brackets and trims under a hand's width vanish first with distance.
      const [, middle, largest] = [w, h, d].sort((a, b) => a - b);
      const fine = kind === finish.frame && middle < 0.1 && largest < 1.4;
      parts.push({ batch, x, y, z, w, h, d, hex, kind, turn, fine });
    }
    const box = (x, y, z, w, h, d, colour, kind = finish.frame) =>
      piece("frame", x, y, z, w, h, d, colour, kind);
    const pole = (x, y, z, r, h, colour) =>
      piece("poles", x, y, z, r * 2, h, r * 2, colour);
    const panel = (x, y, z, w, h, kind, rot = Math.PI) =>
      piece("signs", x, y, z, w, h, 1, enamel, kind, rot);

    draw(options, { piece, box, pole, panel });
    return parts;
  }
  function drawPole({ mode, bin }, { pole, box, panel }) {
    pole(0, 1.52, 0, 0.052, 3.54, 0x939fa1);
    pole(0, 0.29, 0, 0.076, 0.75, 0x596062);
    // The sign case is deeper than the pole, so nothing crosses its print.
    box(0, 2.95, 0, 0.124, 0.535, 0.72, steel);
    box(0, 3.31, 0, 0.126, 0.171, 0.72, mode === "tram" ? 0x00985f : 0x007ac9);
    for (const sign of [-1, 1])
      panel(
        sign * 0.0645,
        2.95,
        0,
        0.685,
        0.48,
        finish.pole,
        (sign * Math.PI) / 2,
      );
    box(0, 1.56, 0, 0.28, 0.515, 0.14, steel);
    box(0, 1.56, -0.075, 0.248, 0.476, 0.017, enamel);
    if (bin) {
      pole(0.25, 0.68, 0.18, 0.174, 0.61, steel);
      pole(0.25, 1, 0.18, 0.187, 0.055, trim);
      pole(0.25, 1.027, 0.18, 0.141, 0.009, dark);
      pole(0.25, 0.498, 0.18, 0.176, 0.039, trim);
    }
  }
  function drawShelter({ bench: seated, display, map }, { piece, box, panel }) {
    // Open toward the roadway. The platform and posts extend into the ground
    // to accommodate mild gradients without levitating the bench.
    box(
      0,
      slab.top - slab.thickness / 2,
      0,
      slab.length,
      slab.thickness,
      slab.depth,
      0x89857e,
      seated ? finish.benchFloor : finish.floor,
    );
    // A thin roof on four blades, with a lit ceiling between its edge beams.
    box(0, roof.y + 0.012, 0, roof.length, roof.thickness * 0.62, roof.depth, steel);
    box(0, roof.y + 0.05, 0, roof.length - 0.3, roof.thickness * 0.55, roof.depth - 0.3, trim);
    box(0, 2.461, 0, 4.087, 0.026, 1.367, 0xdcdcd2);
    for (const z of [-0.692, 0.692]) box(0, 2.5, z, roof.length, 0.125, 0.036, steel);
    for (const x of [-1.935, -0.645, 0.645, 1.935]) {
      box(x, 1.276, glass.back, 0.05, 2.404, 0.07, steel);
      box(x, 0.1, glass.back, 0.13, 0.05, 0.12, trim);
      box(x, 2.421, 0, 0.05, 0.07, 1.35, steel);
    }
    for (const sign of [-1, 1]) {
      const x = sign * glass.end;
      box(x, 1.3, -0.596, 0.05, 2.41, 0.07, steel);
      if (sign > 0) continue;
      for (const z of [-0.529, 0.519])
        for (const y of [0.309, 2.239]) {
          box(x, y, z, 0.041, 0.092, 0.081, 0x939fa1);
          box(x, y, z, 0.052, 0.026, 0.026, 0x445252);
        }
    }
    // The poster case, lit from inside on both faces.
    box(glass.end, 1.29, 0, 0.13, 1.96, 1.16, steel);
    box(glass.end, 0.19, 0, 0.09, 0.26, 0.9, trim);
    for (const sign of [-1, 1])
      panel(glass.end + sign * 0.068, 1.31, 0, 1.06, 1.8, finish.poster, (sign * Math.PI) / 2);
    for (const pane of glass.panes) {
      if (pane.poster) continue;
      piece(
        "glass",
        pane.x,
        glass.y,
        pane.z,
        pane.width,
        glass.height,
        1,
        enamel,
        pane.side ? finish.sideGlass : finish.rearGlass,
        pane.side ? Math.PI / 2 : 0,
      );
    }
    box(0, 0.248, 0.585, 3.9, 0.05, 0.058, steel);
    for (const x of [-1.87, -0.71, -0.58, 0.58, 0.71, 1.87])
      box(x, 0.937, glass.back, 0.084, 0.093, 0.043, 0xa9aba8);
    for (const z of [-0.36, 0.3]) box(0, 2.443, z, 3.74, 0.02, 0.085, 0xffecc9, finish.light);
    // The name hangs beside the departure display, never in front of it.
    const header = display ? -0.62 : 0;
    box(header, 2.37, -0.742, 1.76, 0.309, 0.065, steel);
    panel(header, 2.368, -0.779, 1.69, 0.27, finish.header);
    // Printed district diagram on the outer face of the timetable case.
    if (map) {
      panel(-1.28, 1.422, 0.573, 0.718, 1.077, finish.map, 0);
    }
    // Backlit timetable with the platform's own name and route numbers.
    box(-1.28, 1.422, 0.51, 0.787, 1.14, 0.116, steel);
    box(-1.28, 1.42, 0.445, 0.736, 1.073, 0.023, 0xe2e1cd, finish.light);
    panel(-1.28, 1.42, 0.427, 0.721, 1.06, finish.timetable);
    if (display) {
      // Deep case with a visor and side cheeks around a recessed screen.
      box(1.11, 2.129, -0.581, 1.44, 0.392, 0.11, dark);
      box(1.11, 2.335, -0.655, 1.48, 0.024, 0.2, steel);
      box(1.11, 1.934, -0.64, 1.44, 0.02, 0.07, steel);
      for (const x of [0.385, 1.835]) box(x, 2.13, -0.65, 0.02, 0.4, 0.09, steel);
      panel(1.11, 2.129, -0.644, 1.339, 0.348, finish.departure);
      box(1.11, 2.365, -0.581, 0.094, 0.291, 0.094, steel);
    }
    if (seated) {
      for (const x of bench.supports) {
        box(
          x,
          0.306,
          bench.supportZ,
          bench.supportWidth,
          0.45,
          bench.supportDepth,
          steel,
        );
        box(x, 0.679, 0.45, 0.069, 0.573, 0.052, steel);
      }
      for (let i = 0; i < bench.slats.length; i++)
        box(
          bench.x,
          bench.y,
          bench.slats[i],
          bench.length,
          bench.thickness,
          bench.slatDepth,
          timber[i % 2],
          finish.wood,
        );
      for (let i = 0; i < 3; i++)
        box(
          bench.x,
          0.744 + i * 0.085,
          bench.back,
          bench.length,
          0.068,
          0.054,
          timber[0],
          finish.wood,
        );
      for (const x of bench.supports) box(x, 0.7, 0.2, 0.032, 0.032, 0.36, trim);
      box(bench.x, 0.64, 0.233, 0.038, 0.22, 0.33, steel);
    }
    piece(
      "contacts",
      0,
      slab.top + 0.005,
      0,
      slab.length - 0.01,
      1,
      slab.depth - 0.03,
      dark,
      finish.contact,
    );
    // The ceiling light spills over the kerb and the pavement behind.
    piece("contacts", 0, slab.top + 0.05, -0.1, 7.6, 1, 5.2, dark, finish.pool);
  }

  const capacity = {};
  // Each anchor contributes its largest variant to each shared batch.
  function variants(draw, enumerate) {
    const peak = {};
    const table = enumerate((options) => {
      const parts = build(draw, options);
      const count = {};
      for (const { batch } of parts) count[batch] = (count[batch] ?? 0) + 1;
      for (const [batch, n] of Object.entries(count))
        peak[batch] = Math.max(peak[batch] ?? 0, n);
      return parts;
    });
    for (const [batch, n] of Object.entries(peak))
      capacity[batch] = (capacity[batch] ?? 0) + n;
    return table;
  }
  const toggle = (make) => ({ false: make(false), true: make(true) });
  const poles = variants(drawPole, (make) => ({
    bus: toggle((bin) => make({ mode: "bus", bin })),
    tram: toggle((bin) => make({ mode: "tram", bin })),
  }));
  const shelters = variants(drawShelter, (make) =>
    toggle((bench) =>
      toggle((display) => toggle((map) => make({ bench, display, map }))),
    ),
  );
  return {
    capacity,
    pole: ({ mode, bin }) => poles[mode][!!bin],
    shelter: ({ bench, display }, map) => shelters[!!bench][!!display][!!map],
  };
}
