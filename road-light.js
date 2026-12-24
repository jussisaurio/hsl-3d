import { isCoach } from "./domain/fleet-assets.js";
// Nearest buses and trams illuminate the actual terrain triangles. Bound
// the number of fragment evaluations regardless of fleet size.
const limit = 3;
export const roadUniforms = {
  roadFilm: { value: 0 },
  coachCount: { value: 0 },
  coachPose: { value: new Float32Array(limit * 4) },
  coachGrade: { value: new Float32Array(limit * 4) },
  coachLamps: { value: new Float32Array(limit * 4) },
  coachShape: { value: new Float32Array(limit * 4) },
  coachAxles: { value: new Float32Array(limit * 4) },
  // Distance of the joints from the middle, angle of the front and rear end.
  coachJoints: { value: new Float32Array(limit * 3) },
  tailPower: { value: new Float32Array(limit) },
};
const near = [],
  scores = new Float64Array(limit);
let runnerUp = Infinity;
export function selectCoaches(vehicles, selected, x, z, range, eye) {
  near.length = 0;
  runnerUp = Infinity;
  roadUniforms.coachCount.value = 0;
  if (range > 140) return near;
  const radius = (eye ? 75 : Math.min(75, range * 2.7)) ** 2;
  if (eye) { x = eye.x; z = eye.z; }
  for (const v of vehicles) {
    if (!isCoach(v.mode)) continue;
    let d = (v.x - x) ** 2 + (v.z - z) ** 2;
    if (!(d <= radius)) continue;
    if (v === selected) d = -1;
    let i = near.length;
    while (i > 0 && scores[i - 1] > d) i--;
    if (near.length === limit) runnerUp = Math.min(runnerUp, i === limit ? d : scores[limit - 1]);
    if (i === limit) continue;
    for (let j = Math.min(near.length, limit - 1); j > i; j--) {
      near[j] = near[j - 1];
      scores[j] = scores[j - 1];
    }
    near[i] = v;
    scores[i] = d;
  }
  return near;
}
// How much of its shadow a chosen coach throws. It reaches nothing before the
// coach leaves the list, by distance or because another one came closer, so
// that no shadow appears or goes at once.
const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function coachShare(v) {
  const i = near.indexOf(v);
  if (i < 0) return 0;
  if (scores[i] < 0) return 1;
  const d = Math.sqrt(scores[i]);
  return (1 - ease(56, 74, d)) * ease(0, 8, Math.sqrt(runnerUp) - d);
}
export function projectCoach(v, yaw, level, slope, bank, layout, braking = false) {
  const i = 4 * roadUniforms.coachCount.value++;
  const p = roadUniforms.coachPose.value,
    g = roadUniforms.coachGrade.value;
  p[i] = v.x;
  p[i + 1] = v.z;
  p[i + 2] = Math.cos(yaw);
  p[i + 3] = Math.sin(yaw);
  // Compute once per coach. The road, pedestrians and traffic share it.
  roadUniforms.tailPower.value[i >> 2] = braking ? 2.45 : 1;
  const { lamps, cars, width, segment, pitch, wheelHalfTrack } = layout;
  const lights = roadUniforms.coachLamps.value;
  lights[i] = lamps.front.offset;
  lights[i + 1] = lamps.front.height;
  lights[i + 2] = lamps.rear.offset;
  lights[i + 3] = lamps.rear.height;
  const shape = roadUniforms.coachShape.value;
  shape[i] = width / 2;
  shape[i + 1] = segment;
  shape[i + 2] = pitch * cars[0].bays.length;
  shape[i + 3] = pitch;
  // compileCoach supports a rigid body or front, middle and rear sections.
  const axles = roadUniforms.coachAxles.value;
  for (let section = 0; section < 3; section++)
    axles[i + section] = cars[section]?.axle ?? 0;
  axles[i + 3] = wheelHalfTrack;
  const { rail } = layout, bends = v.hinges;
  roadUniforms.coachJoints.value.set(rail
    ? [rail.rear.pivot, bends?.[rail.front.lane] || 0, bends?.[rail.rear.lane] || 0]
    : [1e4, 0, 0], (i >> 2) * 3);
  g[i] = layout.length * 0.5;
  g[i + 1] = level;
  g[i + 2] = Math.tan(slope);
  g[i + 3] = Math.tan(bank);
}
const lightUniforms = `
uniform int coachCount;
uniform float tailPower[${limit}];
uniform vec4 coachPose[${limit}],coachGrade[${limit}],coachLamps[${limit}];`;
export const coachGLSL = `
uniform vec4 coachShape[${limit}],coachAxles[${limit}];
uniform vec3 coachJoints[${limit}];
uniform float roadFilm;
// Grain and wear are already filtered in world space. A broad water film
// darkens the substrate. Local hollows become smoother and catch the sky
// and projected headlamps at shallow angles. No new texture taps or passes.
// Returns the share of the surface under water for the caller's mirror.
float damp(inout vec3 base, vec3 eye, inout vec2 slope, inout float gloss,
          float pores, float pool, float exposure, float amount){
 float wet=roadFilm*amount*(1.-smoothstep(80.,160.,length(eye)));
 float water=smoothstep(.08,.44,pores+pool+wet*.23);
 float skin=wet*(.42+.58*water);
 slope*=1.-.77*skin;
 float cosine=clamp(dot(normalize(eye),vec3(slope.x,1.,slope.y)),0.,1.);
 float grazing=1.-cosine;
 grazing*=grazing;
 // At a shallow angle a street mirrors its own facades, not the sky.
 vec3 sky=daylight?mix(vec3(.36,.37,.385),vec3(.66,.73,.80),smoothstep(.10,.42,cosine))*(.7+.3*exposure):vec3(.13,.17,.25);
 base=mix(base*(1.-.42*wet),sky,(.035+.74*grazing*grazing)*skin);
 gloss=mix(gloss,1.,skin);
 return skin;
}
${lightUniforms}
float squareFalloff(float x){return 1./(1.+x*x);}
// View-dependent reflection of a pair of finite lenses. For a rough
// surface the highlights stretch towards the observer at grazing angles.
float lampPair(vec3 q, vec3 eye, vec2 slope, float spacing, float polish){
 vec2 a=vec2(q.x-spacing,q.z);
 vec2 b=vec2(q.x+spacing,q.z);
 float f=max(q.z,0.);
 float width=.33+f*.188;
 float lobe=squareFalloff(a.x/width)+squareFalloff(b.x/width);
 float spread=squareFalloff(q.x/(1.56+f*.335));
 float dip=smoothstep(.03,1.29,f/max(.32,q.y));
 float diffuse=(.135+.865*dip)*(.51*lobe+.29*spread)*squareFalloff(f*.154);
 vec3 ray=reflect(-normalize(eye),normalize(vec3(slope.x,1.,slope.y)));
 vec3 l=normalize(vec3(-a.x,q.y,a.y));
 vec3 r=normalize(vec3(-b.x,q.y,b.y));
 float shine=max(dot(l,ray),dot(r,ray));
 float highlight=pow(clamp(shine,0.,1.),mix(38.,126.,polish));
 return diffuse+highlight*(.115+.42*polish)*squareFalloff(f*.087);
}
vec3 roadResponse(vec3 base,vec3 eye,vec2 slope,float polish){
 vec3 p=cameraPosition-eye;
 for(int i=0;i<${limit};i++){
   if(i>=coachCount)break;
   vec4 pose=coachPose[i],g=coachGrade[i];
   mat2 frame=mat2(pose.z,pose.w,-pose.w,pose.z);
   vec2 q=frame*(p.xz-pose.xy);
   float halfBody=g.x;
   // Beyond a joint, measure along the section that turned with the track.
   vec3 joint=coachJoints[i];
   if(abs(q.y)>joint.x){
     float bend=q.y<0.?joint.y:joint.z,at=sign(q.y)*joint.x,cs=cos(bend),sn=sin(bend);
     q=vec2(cs*q.x-sn*(q.y-at),sn*q.x+cs*(q.y-at)+at);
   }
   float x=abs(q.x),z=abs(q.y);
   if(x>7.||q.y>halfBody+8.||q.y< -halfBody-22.)continue;
   vec4 shape=coachShape[i],lamps=coachLamps[i];
   float h=g.y-q.y*g.z+q.x*g.w-p.y;
   float width=shape.x;
   // Only the footprint plus the .92 m contact ramp can darken the
   // pavement. The tyre lobes sit inside it. Keep the much larger lamp
   // and sun footprints independent of this test.
   float nearBody=0.;
   if(x<width+.74&&z<halfBody+.65&&abs(h)<.78){
     vec2 d=vec2(x-width,z-halfBody);
     float clearance=length(max(d+vec2(.19,.28),vec2(0.)));
     float contact=1.-smoothstep(.0,.92,clearance);
     vec4 axles=coachAxles[i];
     float section=clamp(floor((q.y+halfBody)/shape.y),0.,round(2.*halfBody/shape.y)-1.);
     float along=q.y+halfBody-(section+.5)*shape.y;
     float wheel=abs(along)-axles[int(section)];
     float axleDistance=length(vec2((x-axles.w)*1.5,wheel));
     float tire=z<halfBody?1.-smoothstep(.12,.57,axleDistance):0.;
     nearBody=max(contact*.84,tire*.94)*(1.-smoothstep(.12,.78,abs(h)));
   }
   base*=1.-nearBody;
   if(daylight)continue;
   float front=-q.y-halfBody;
   float rear=q.y-halfBody;
   // Light through the cabin bays falls across the platform lip.
   // Keep the cadence aligned with the glass panels on each segment.
   if(z<halfBody&&x>width&&x<width+3.4){
     float segment=shape.y,span=shape.z,unit=shape.w;
     float along=mod(q.y+halfBody,segment)-segment*.5;
     float windowU=(along+.5*span)/unit;
     float spill=smoothstep(.0,.57,x-width)*(1.-smoothstep(.64,3.4,x-width));
     spill*=1.-smoothstep(.5*span-.31,.5*span+.22,abs(along));
     spill*=.68+.32*smoothstep(.0,.37,abs(fract(windowU+.5)-.5));
     base+=vec3(.102,.079,.047)*spill*(1.-nearBody);
   }
   if(max(front,rear)<-.25)continue;
   vec2 localView=frame*eye.xz;
   vec2 normal=frame*slope;
   float fade=1.-smoothstep(5.,7.,x);
   vec3 tint;
   float amount;
   if(front>-.25){
     float height=lamps.y;
     amount=lampPair(vec3(q.x,height+h,front),vec3(localView.x,eye.y,localView.y),normal,lamps.x,polish);
     amount*=smoothstep(-.25,.25,front)*(1.-smoothstep(14.,22.,front));
     tint=vec3(.309,.351,.405);
   }else{
     amount=lampPair(vec3(q.x,lamps.w+h,rear),vec3(localView.x,eye.y,-localView.y),vec2(normal.x,-normal.y),lamps.z,polish);
     amount*=smoothstep(-.25,.12,rear)*(1.-smoothstep(.65,7.8,rear));
     tint=vec3(.125,.009,.004)*tailPower[i];
   }
   float albedo=clamp(dot(base,vec3(.8,2.,.5)),.13,1.06);
   base+=tint*amount*fade*(.32+.94*albedo+roadFilm*.55*polish);
 }
 return base;
}`;

// Illuminate vertical subjects with the same three coach transforms as the
// pavement. Keep the low-beam cutoff relative to the road on hills.
export const passingLightGLSL = `
${lightUniforms}
vec3 passingLight(vec3 p,vec3 n){
 vec3 lit=vec3(0.);
 for(int i=0;i<${limit};i++){
   if(i>=coachCount)break;
   vec4 pose=coachPose[i],g=coachGrade[i];
   mat2 frame=mat2(pose.z,pose.w,-pose.w,pose.z);
   vec2 q=frame*(p.xz-pose.xy);
   float side=abs(q.x);
   float dz=abs(q.y)-g.x;
   if(side>7.||dz>22.)continue;
   float h=p.y-(g.y-q.y*g.z+q.x*g.w);
   vec2 normal=frame*n.xz;
   if(dz<0.){
     float reach=1.-smoothstep(1.48,4.6,side);
     float facing=max(.0,-normal.x*sign(q.x)+.26*n.y);
     lit+=vec3(.39,.293,.177)*reach*facing*smoothstep(-.2,.95,h)*(1.-smoothstep(2.42,3.8,h));
   }else{
     bool front=q.y<0.;
     vec2 lamp=front?coachLamps[i].xy:coachLamps[i].zw;
     float height=lamp.y;
     float off=side-lamp.x;
     vec3 toLamp=vec3(-off*sign(q.x),height-h,-sign(q.y)*dz);
     float face=max(0.,dot(vec3(normal.x,n.y,normal.y),toLamp)/max(.1,length(toLamp)));
     float lobe=off/(.42+dz*.226);
     float strength=smoothstep(.0,.48,dz)/(1.+lobe*lobe+.018*dz*dz);
     float cut=1.-smoothstep(height+.22,height+.72+.024*dz,h);
     float fade=front?1.-smoothstep(14.,22.,dz):1.-smoothstep(1.8,7.8,dz);
     lit+=(front?vec3(1.,1.04,1.12):vec3(.30,.024,.009)*tailPower[i])*face*strength*fade*cut;
   }
 }
 return lit;
}
`;
