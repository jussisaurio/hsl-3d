// Nominal metres in the unmirrored model. -Z is forward, -X is the curb.
// A section's bays have equal pitch. A door takes the curb bank only.
// The occupied driver partition replaces the first offside bank.
export const coachDesigns = {
  bus: {
    // Radius and axle height in metres. Tread offsets are relative to the flank.
    runningGear: { radius: 0.533, height: 0.512, inner: -0.204, outer: 0.006 },
    operator: { control: "wheel", seed: 88, columnPitch: 0.83 },
    length: 12.8,
    width: 2.55,
    floor: 0.626,
    recess: 0.165,
    bayCount: 9,
    jointGap: 0,
    endMargin: 0.23,
    driverX: 0.614,
    raisedAfter: 2,
    defaultRoof: "battery",
    windscreen: { eyeX: 0.35, aimX: 0.56, aimInset: 0.91 },
    doorStyle: "stack",
    sections: [{ doors: [0, 5], axleInset: 2.54 }],
    seat: { fabric: "#25568a", shell: "#728597", pad: "#244e7a" },
  },
  tram: {
    runningGear: { radius: 0.346, height: 0.346 },
    operator: { control: "lever", seed: 17 },
    length: 28,
    width: 2.4,
    floor: 0.626,
    recess: 0.09,
    bayCount: 6,
    jointGap: 0.46,
    endMargin: 0.23,
    driverX: 0,
    doorStyle: "split",
    windscreen: { eyeX: 0.64, aimX: 0, aimInset: 1.14 },
    sections: [
      { roof: "frontCooler", doors: [0, 3], reverse: [2, 5], axleInset: 1.75 },
      { roof: "collector", doors: [1, 4], reverse: [2, 5], axleInset: 0.96 },
      { roof: "rearCooler", doors: [2], reverse: [2, 5], axleInset: 1.75 },
    ],
    seat: { fabric: "#187087", shell: "#6c8387", pad: "#8a4037" },
  },
};

// Street transit types participating in the road solver and its worker.
export const roadModes = Object.freeze(Object.keys(coachDesigns));
