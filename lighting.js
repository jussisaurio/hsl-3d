// Shared by city and vehicle materials so a switch does not recompile shaders.
export const daylight = { value: false };
// A fixed lighting rig for the low-sun camera preview. Keep the shadow
// projection and every material on the same axis throughout the session.
export const sunset = new URLSearchParams(globalThis.location?.search).has(
  "sunset",
);
export const sunAxis = sunset ? [-0.68, 0.145, -0.733] : [0.72, 1, 0.54];
export const directSunGLSL = `normalize(vec3(${sunAxis.map((n) => n.toFixed(3)).join(",")}))`;
export const sunGLSL = sunset ? directSunGLSL : "vec3(.53517,.743294,.401379)";

export const sunsetAirGLSL = sunset
  ? `
vec3 sunsetTint(float facing){
  return mix(vec3(.74,.665,.68),vec3(1.,.817,.557),facing*facing);
}
float sunsetTransmission(float facing,float vertical,float distanceXZ){
  float veil=(1.-smoothstep(80.,660.,cameraPosition.y))*(1.-smoothstep(.2,.8,abs(vertical)));
  return exp2(-distanceXZ*veil*(.0017+.004*pow(facing,6.)));
}
vec3 sunsetGrade(vec3 color){
  return color*vec3(1.025,.902,.814)+vec3(.029,.024,.048);
}
`
  : "";
