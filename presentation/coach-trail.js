import { Matrix4 } from "three";
import { castGLSL, castUniforms } from "../coach-shade.js";
import { daylight, inTwilight, sky } from "../lighting.js";
import { windowsShine } from "./kept-view.js";

// The ground draws the shadow and the lamps of the nearest buses and trams, so
// both are in the collected image and would stay behind as a trail. But they
// are formulas: where the shadow differs from the one two drawings ago, the
// image is out of date, and right around a moving vehicle it may not be old.
const fields = ["castPose", "castBody", "castRoof"];
const state = () => ({ count: 0, top: -1e4, ...Object.fromEntries(fields.map((name) => [name, castUniforms[name].value.slice()])) });
export function coachTrail() {
  const uniforms = {
    ...castUniforms,
    trailRay: sky.sunRay,
    goneCount: { value: 0 },
    goneTop: { value: -1e4 },
    ...Object.fromEntries(fields.map((name) => [name.replace("cast", "gone"), { value: castUniforms[name].value.slice() }])),
    trailing: { value: false },
    // Metres around a vehicle: beside it and beyond its ends.
    around: { value: [1, 1] },
    toWorld: { value: new Matrix4() },
  };
  const gone = (name) => uniforms[name.replace("cast", "gone")];
  // The last two drawings. An edge that lies a little off is caught by both.
  const past = [state(), state()];
  return {
    uniforms,
    // Once for each drawing whose scenery is new.
    step(view) {
      const count = castUniforms.castCount.value, before = past.shift();
      gone("castCount").value = before.count;
      let moved = before.count !== count;
      for (const name of fields) {
        const now = castUniforms[name].value;
        gone(name).value.set(before[name]);
        for (let i = 0; i < 4 * Math.max(count, before.count); i++) moved ||= Math.abs(now[i] - before[name][i]) > 1e-3;
        before[name].set(now);
      }
      gone("castTop").value = before.top;
      past.push(Object.assign(before, { count, top: castUniforms.castTop.value }));
      uniforms.trailing.value = moved;
      uniforms.around.value = !daylight.value || inTwilight() ? [7, 22] : windowsShine() ? [7, 1] : [1, 1];
      uniforms.toWorld.value.copy(view.matrixWorld);
    },
  };
}
// Under its own name the ray would call for the whole light of the city.
const newer = castGLSL.replaceAll("sunRay", "trailRay");
const older = newer.replace(/cast(?=Count|Top|Pose|Body|Roof)/g, "gone").replace("coachSun", "goneSun");
export const trailGLSL = `
uniform highp vec3 trailRay;
uniform bool trailing;
uniform vec2 around;
uniform highp mat4 toWorld;
${newer}
${older}
// How many drawings may be left of the image at this place.
float notOlder(highp vec3 p){
  if(p.y<max(castTop,goneTop)&&abs(coachSun(p)-goneSun(p))>.01)return 0.;
  for(int i=0;i<max(castCount,goneCount);i++){
    if(i<castCount&&i<goneCount&&distance(castPose[i],gonePose[i])<.001)continue;
    vec4 at=i<castCount?castPose[i]:gonePose[i],body=i<castCount?castBody[i]:goneBody[i];
    vec2 d=p.xz-at.xy,q=abs(mat2(at.z,at.w,-at.w,at.z)*d)-body.xy;
    if(q.x<around.x&&q.y<around.y&&abs(p.y-body.z)<4.)return 5.;
  }
  return 99.;
}`;
