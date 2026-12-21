import { finishStride, leafTags } from "../domain/coach-doors.js";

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
    STACK_REAR: shift(leafTags.stack.rear),
    STACK_FRONT: shift(leafTags.stack.front),
    DRIVER_PIVOT: vector(driver.x, driver.headZ),
    CAB_NOSE: number(layout.nose),
    DRIVER_Z: number(driver.z),
    AXLE_HEIGHT: number(runningGear.height),
    AXLE_OFFSET: number(cars[0].axle),
    BODY_LENGTH: number(layout.length),
    CEILING_LIGHT: vector(
      diffuser.offset,
      diffuser.height - diffuser.thickness / 2,
      diffuser.length / 2,
    ),
  };
  if (cars.some((car) => car.bays.some((bay) => bay.door && bay.split))) {
    defines.SPLIT_REAR = shift(leafTags.split.rear);
    defines.SPLIT_FRONT = shift(leafTags.split.front);
  }
  if (rail) {
    defines.ARTICULATED = 1;
    defines.HINGE_PIVOT = number(rail.anchors.rearJoint);
    defines.HINGE_BLEND = number(layout.design.jointGap / 2);
    defines.CAR_LENGTH = number(segment);
  } else defines.BUS_BODY = 1;
  if (wheel) {
    defines.STEERING_HUB = vector(wheel.x, wheel.y, wheel.z);
    defines.STEERING_PITCH = number(wheel.pitch);
  }
  return defines;
}

export const doorShader = `
 if(coat.a>=${finishStride}.){
   vec2 shift=coat.a>=${leafTags.stack.front}. ? STACK_FRONT : STACK_REAR;
   #ifdef SPLIT_REAR
   if(coat.a>=${leafTags.split.rear}.)
     shift=coat.a>=${leafTags.split.front}. ? SPLIT_FRONT : SPLIT_REAR;
   #endif
   p.xz+=shift*vec2(smoothstep(0.,.26,doorSlide),smoothstep(.24,1.,doorSlide));
 }`;
