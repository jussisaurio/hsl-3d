import { coachJoint } from "./domain/coach.js";

// The nearest buses and trams stand between the sun and everything else:
// paving, walls, people, cars. Each rigid section is one box, so a pixel asks
// for a ray against a few boxes and no vehicle needs a shadow map of its own.
export const castLimit = 3;
const sections = 3, boxes = castLimit * sections;
export const castUniforms = {
  castCount: { value: 0 },
  // Highest point of all of them. Nothing above it asks any further.
  castTop: { value: -1e4 },
  // Centre in the street plane, cosine and sine of the heading.
  castPose: { value: new Float32Array(boxes * 4) },
  // Half width, half length, height of the road, its fall along the section.
  castBody: { value: new Float32Array(boxes * 4) },
  // Height of the roof, radius in the street plane, strength.
  castRoof: { value: new Float32Array(boxes * 4) },
};
export const castGLSL = `
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${boxes}],castBody[${boxes}],castRoof[${boxes}];
// Keep this small. A loop over coaches around one over sections skipped more
// pixels, but the compiler stopped inlining it and the street cost 14 to 38 %
// more instead of 2.
float coachSun(vec3 p){
 float lit=1.;
 for(int i=0;i<castCount;i++){
  vec4 at=castPose[i],roof=castRoof[i];
  vec2 d=p.xz-at.xy;
  // Nearly every pixel leaves here: beside the shadow or on the sunny side.
  if(abs(d.x*sunRay.z-d.y*sunRay.x)>roof.y||dot(d,sunRay.xz)>roof.y)continue;
  vec4 body=castBody[i];
  mat2 frame=mat2(at.z,at.w,-at.w,at.z);
  vec2 q=frame*d,s=frame*sunRay.xz;
  float h=p.y-body.z+q.y*body.w;
  // The skin and the cabin of the section itself have their own shading.
  if(h>roof.x||h>.12&&abs(q.x)<body.x+.12&&abs(q.y)<body.y+.12)continue;
  vec3 ray=vec3(s.x,max(.03,sunRay.y),s.y)+1e-5;
  vec3 mid=-vec3(q.x,h-.5*roof.x+.25,q.y)/ray;
  vec3 half_=abs(vec3(body.x-.1,.5*roof.x+.25,body.y-.1)/ray);
  vec3 a=mid-half_,b=mid+half_;
  float near=max(0.,max(a.x,max(a.y,a.z))),path=min(b.x,min(b.y,b.z))-near;
  if(path<=0.)continue;
  // Low sun shines in through one row of windows and out through the other.
  float pane=h+ray.y*mid.x;
  float glass=smoothstep(1.3,1.5,pane)*(1.-smoothstep(2.45,2.65,pane));
  // An edge softens with the distance it fell from.
  lit*=1.-roof.z*(1.-.26*glass)*smoothstep(0.,.08+.04*near,path);
 }
 return lit;
}`;

export function clearCasts() {
  castUniforms.castCount.value = 0;
  castUniforms.castTop.value = -1e4;
}

// Top of the shell above the road. The fittings on it are left out.
const height = 3.27;
export function castCoach({ x, z, yaw, level, slope, hinges, layout, strength }) {
  if (strength <= 0) return;
  const { castCount, castTop, castPose, castBody, castRoof } = castUniforms;
  const half = layout.length / 2, fall = Math.tan(slope), rail = layout.rail;
  castTop.value = Math.max(castTop.value, level + height + half * Math.abs(fall));
  const cuts = rail ? [-half, rail.front.pivot, rail.rear.pivot, half] : [-half, half];
  for (let k = 1; k < cuts.length && castCount.value < boxes; k++) {
    const middle = (cuts[k - 1] + cuts[k]) / 2, long = (cuts[k] - cuts[k - 1]) / 2;
    const joint = coachJoint(rail, middle);
    // As the camera at a seat does it. The shell itself is drawn mirrored
    // and takes the opposite angle.
    const bend = joint ? hinges?.[joint.lane] || 0 : 0, pivot = joint?.pivot ?? 0;
    const side = Math.sin(bend) * (middle - pivot), along = Math.cos(bend) * (middle - pivot) + pivot;
    const c = Math.cos(yaw), s = Math.sin(yaw), i = 4 * castCount.value++;
    castPose.value.set([x + c * side + s * along, z - s * side + c * along, Math.cos(yaw + bend), Math.sin(yaw + bend)], i);
    castBody.value.set([layout.width / 2, long, level - along * fall, fall], i);
    castRoof.value.set([height, Math.hypot(layout.width / 2, long), strength, 0], i);
  }
}
