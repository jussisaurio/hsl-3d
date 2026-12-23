import { finishStride, leafTags } from "../domain/coach-doors.js";

const tracks = Object.entries(leafTags).flatMap(([style, tags]) =>
  Object.entries(tags).map(([side, tag]) => ({
    tag,
    define: (style + "_" + side).toUpperCase(),
  })),
);
const number = (value) => value.toFixed(7);
const vector = (...values) =>
  `vec${values.length}(${values.map(number).join(",")})`;

// One set of constants per material, shared by shell, cabin and glazing.
// Worker bounds use the same compiled layout in metres.
export function coachDefines(layout) {
  const {
    entrance,
    driver,
    wheel,
    rail,
    runningGear,
    cars,
    segment,
    diffuser,
  } = layout;
  const shift = (tag) => {
    const { unplug, travel } = entrance.motions[tag];
    return vector(-unplug, travel);
  };
  const defines = {
    ROUTE_SIGN: 1,
    DRIVER_PIVOT: vector(driver.x, driver.headZ),
    CAB_NOSE: number(layout.nose),
    DRIVER_Z: number(driver.z),
    AXLE_HEIGHT: number(runningGear.height),
    AXLE_OFFSET: number(cars[0].axle),
    BODY_LENGTH: number(layout.length),
    CAR_LENGTH: number(segment),
    HALF_WIDTH: number(layout.width / 2),
    // Panel pitch, phase of the joints and the top of the painted skirt.
    PANEL: vector(layout.pitch, cars[0].bays.length / 2, 1.03),
    CEILING_LIGHT: vector(
      diffuser.offset,
      diffuser.height - diffuser.thickness / 2,
      diffuser.length / 2,
    ),
  };
  const active = new Set();
  for (const car of cars)
    for (const bay of car.bays)
      if (bay.leaves) for (const leaf of bay.leaves) active.add(leaf.tag);
  for (const { tag, define } of tracks)
    if (active.has(tag)) defines[define] = shift(tag);
  if (rail) {
    defines.ARTICULATED = 1;
    defines.HINGE_PIVOT = number(rail.anchors.rearJoint);
    defines.HINGE_BLEND = number(layout.design.jointGap / 2);
    defines.INNER_AXLE = number(cars[1].axle);
  } else defines.BUS_BODY = 1;
  if (wheel) {
    defines.STEERING_HUB = vector(wheel.x, wheel.y, wheel.z);
    defines.STEERING_PITCH = number(wheel.pitch);
  }
  return defines;
}

export const doorShader = `
 if(coat.a>=${finishStride}.){
   float track=floor(coat.a/${finishStride}.);
   vec2 shift=vec2(0.);
   ${tracks
     .map(
       ({ tag, define }) => `
   #ifdef ${define}
   if(track==${tag / finishStride}.)shift=${define};
   #endif
   `,
     )
     .join("\n")}
   p.xz+=shift*vec2(smoothstep(0.,.26,doorSlide),smoothstep(.24,1.,doorSlide));
 }`;
