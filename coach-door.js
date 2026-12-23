import * as T from "three";
import { vehicleFinish } from "./domain/vehicle-finishes.js";

// HFP reports any door. All curbside bays move together, each following
// its own tracks. Only the frame, button and sill stay on the chassis.
export function coachDoor({
  writer,
  bay,
  flank,
  side,
  open,
  layout,
  ink,
  glass,
  accent,
  rim,
}) {
  const { pitch, entrance } = layout;
  const { z, leaves } = bay;
  const x = flank - 0.075;
  const span = pitch * 0.474;
  for (const { tag, centre, post } of leaves) {
    const moving = writer(tag);
    moving.box(x + 0.043, 0.844, centre, 0.032, 1.05, pitch * 0.49, ink);
    const pane = new T.PlaneGeometry(span - 0.058, 1.971).rotateY(-Math.PI / 2);
    moving.part(
      pane,
      x,
      1.5405,
      centre,
      glass,
      open ? vehicleFinish.glazing : vehicleFinish.window,
    );
    for (const lip of [-1, 1])
      moving.box(
        x,
        1.515,
        centre + lip * (span / 2 - 0.031),
        0.055,
        2.258,
        0.071,
        rim,
      );
    moving.box(x, 2.587, centre, 0.061, 0.142, span, rim);
    moving.box(x, 0.465, centre, 0.061, 0.188, span, rim);
    moving.box(x - 0.033, 1.164, centre, 0.022, 0.046, span, accent);
    moving.box(
      x,
      0.377,
      centre,
      0.053,
      0.059,
      span,
      "#ffb128",
    );
    if (post) moving.box(x, 1.52, z, 0.05, 2.36, 0.053, ink);
  }
  const fixed = writer();
  fixed.box(x, 2.663, z, 0.091, 0.092, pitch, ink);
  for (const dir of [-1, 1])
    fixed.box(
      flank,
      1.526,
      z + dir * (pitch / 2 - 0.016),
      0.135,
      2.424,
      0.076,
      ink,
    );
  // Black bezel around a small illuminated push.
  for (const [r, depth, c, finish] of [
    [0.052, 0.02, "#181c20", 0],
    [0.029, 0.03, "#62e492", vehicleFinish.lamp],
  ])
    fixed.part(
      new T.CylinderGeometry(r, r, depth, 12).rotateZ(Math.PI / 2),
      x - 0.049, 1.295, z + pitch * 0.5 - 0.056, c, finish,
    );
  // Fill the vestibule until the open cabin is available.
  if (!open)
    fixed.box(entrance.shellCut + 0.04, 1.6, z, 0.025, 2.02, pitch, ink);
  fixed.box(
    -side + 0.045,
    entrance.floor - 0.027,
    z,
    entrance.sillDepth,
    0.052,
    pitch - 0.052,
    "#ffb128",
  );
}
