// Weather that has a place: a bank of fog with a top, and showers with an edge.
// Everything outdoors asks inAir() in look.js for the air in front of it, and
// that asks here. Without fog or showers it is one branch on a uniform.
export const placed = {
  // Fog for each metre, its top in metres above the sea, how soft that is, and
  // how far its billows rise and fall.
  fogBank: { value: new Float32Array([0, 34, 5, 9]) },
  // How far the wind has carried it.
  fogDrift: { value: new Float32Array(2) },
  // Two showers: middle in metres, radius, what falls hides for each metre.
  showerA: { value: new Float32Array(4) },
  showerB: { value: new Float32Array(4) },
  // How far a flake drifts for each metre it falls, and how high the cloud is.
  showerFall: { value: new Float32Array([0, 0, 1100]) },
};
export const showery = () => placed.showerA.value[3] > 0 || placed.showerB.value[3] > 0;
const f = (x) => x.toFixed(6);
// Five waves, each turned, shorter and bent by those before it, so that no
// pattern shows. Wavelength in metres, height, direction.
const waves = [[1700, .8, .5], [760, 1, 1.35], [390, .62, 2.75], [187, .36, 3.9], [83, .17, 5.2]];

// Fog for each metre at a height above the sea.
export function fogAt(y) {
  const [density, top, soft] = placed.fogBank.value;
  return density / (1 + Math.exp(Math.min(40, (y - top) / soft)));
}

// How much fog lies between two heights, for each metre of height: the bank
// has the same density up to its top and ends within a few metres there.
export const fogGLSL = `
float fogBelow(float y,vec4 bank){return bank.z*log(1.+exp(min(40.,(bank.y-y)/bank.z)));}
float fogAlong(float from,float to,float way,vec4 bank){
 float rise=to-from;
 if(abs(rise)<.4)rise=rise<0.?-.4:.4;
 return bank.x*way*max(0.,(fogBelow(from,bank)-fogBelow(from+rise,bank))/rise);
}
`;
export const placedGLSL = `
// Height of the billows, -1 to 1, and their slope.
vec3 billows(vec2 p,float foot){
 vec3 sum=vec3(0.);
 vec2 q,c,s;
 float a;
${waves.map(([length, high, turn], i) => {
    const k = 2 * Math.PI / length, x = Math.cos(turn) * k, z = Math.sin(turn) * k;
    // What comes near the size of a pixel, or lies in rows behind each other
    // under a flat sight, has to go before it shows as stripes.
    return ` a=${f(high / 2)}*exp2(-foot*${f(9 / length)});
 q=vec2(dot(p,vec2(${f(x)},${f(z)})),dot(p,vec2(${f(-z)},${f(x)})))+${f(.9 + .35 * i)}*sum.x+${f(1.7 * i)};
 s=sin(q);c=cos(q);
 sum+=a*vec3(s.x*c.y,vec2(c.x*c.y*${f(x)}+s.x*s.y*${f(z)},c.x*c.y*${f(z)}-s.x*s.y*${f(x)}));
`;
  }).join("")} return sum;
}
// The bank before a colour that is \`far\` metres away, and how much it hides.
vec4 inFog(vec3 from,vec3 ray,float far,vec3 color){
 vec4 bank=fogBank;
 // Where the sight goes in, or comes out again.
 float slant=abs(ray.y)<.002?.002:abs(ray.y);
 float way=min(far,abs(bank.y-from.y)/slant);
 vec3 wave=billows(from.xz+ray.xz*way-fogDrift,way*.0016/slant);
 bank.y+=bank.w*wave.x;
 float share=1.-exp(-fogAlong(from.y,from.y+ray.y*far,far,bank));
 if(share<.002)return vec4(color,0.);
 // Light has come through whatever lies above the part that is seen.
 float seen=min(from.y,bank.y)+ray.y*min(far,.8/bank.x);
 float under=max(0.,bank.y-seen)*bank.x;
 vec3 fog;
 if(daylight){
  float toward=max(0.,dot(ray,sunRay)),up=max(.12,sunRay.y);
  // The side of a billow that faces the sun is brighter, all the more late in the day.
  float slope=clamp(1.-bank.w*dot(wave.yz,sunSide)*1.1*sqrt(1.-up*up)/up,.5,1.6);
  float sun=exp(-.42*under/up)*slope*(1.-.5*weatherAir.x);
  vec3 above=mix(skyZenith,skyAway,.70);
  above=mix(vec3(dot(above,vec3(.3,.55,.15))),above,.48);
  fog=skyFire*sun*vec3(.40,.385,.365)*(1.+.7*pow(toward,6.))+above*(.72+.12*exp(-under));
 }else{
  float moon=smoothstep(-.03,.12,moonRay.y)*(.5-.5*dot(moonRay,sunRay));
  // The lit city shines into it from below, and fades out over the open sea.
  // From inside only what is near can be seen.
  vec2 town=(from.xz+ray.xz*(from.y<bank.y?min(way,2./bank.x):way)-vec2(300.,-300.))/2600.;
  fog=(mix(horizonColor(ray),vec3(.205,.180,.165),.55)+vec3(.115,.074,.030)*exp(-dot(town,town)))*(.95+.20*wave.x)+vec3(.10,.12,.16)*moon*exp(-under);
  // Lamps and lit walls glow through it for longer than anything dark.
  share*=1.-.30*smoothstep(.30,1.1,max(color.r,color.g));
 }
 return vec4(mix(color,fog,share),share);
}
// A curtain hangs from the cloud and trails behind it: a round column that
// thins out over its last few hundred metres and frays into streaks there.
float throughShower(vec3 from,vec3 ray,float far,vec4 shower,inout vec3 seen){
 if(shower.w<=0.)return 0.;
 float level=max(1e-4,dot(ray.xz,ray.xz)),wide=sqrt(level),near=-dot(from.xz-shower.xy,ray.xz)/level;
 // It trails in a curve, upright where it lands. Taken at the height at which
 // the sight comes closest.
 float y=clamp(from.y+ray.y*max(near,0.),0.,showerFall.z);
 vec2 off=from.xz-shower.xy-showerFall.xy*y*y*.6/showerFall.z;
 near=-dot(off,ray.xz)/level;
 // How far beside the middle the sight goes by, in metres.
 float s=dot(off,vec2(-ray.z,ray.x))/wide,radius=shower.z;
 float half_=radius*radius-s*s;
 if(half_<=0.)return 0.;
 half_=sqrt(half_);
 float a=max(0.,near-half_/wide),b=min(far,near+half_/wide);
 if(ray.y>0.)b=min(b,(showerFall.z-from.y)/ray.y);
 if(b<=a)return 0.;
 float high=clamp((from.y+ray.y*.5*(a+b))/showerFall.z,0.,1.);
 // Streaks hang side by side. Fine ones only show from near.
 float fine=exp2(-max(0.,near)*.00025);
 float streak=.44*sin(s*.0067+1.9*sin(s*.0023+shower.x))+.26*sin(s*.0173+2.1*sin(s*.0061)+y*.0019)
  +.12*sin(s*.041+2.3*sin(s*.0137)-y*.0031)+fine*.07*sin(s*.113+2.*sin(s*.037)+y*.0043);
 float depth=half_/radius,thick=shower.w*(b-a)*pow(depth,2.6)*max(.12,1.+streak*(1.35-.8*depth))*(1.-smoothstep(.55,1.,high));
 seen+=thick*vec3(high,streak,a);
 return thick;
}
// Lies over the hazy distance, with only the haze before it.
vec3 inShowers(vec3 from,vec3 ray,float far,vec3 color){
 vec3 seen=vec3(0.);
 float thick=throughShower(from,ray,far,showerA,seen)+throughShower(from,ray,far,showerB,seen);
 if(thick<.002)return color;
 seen/=thick;
 vec3 grey;
 if(daylight){
  vec3 above=mix(skyZenith,skyAway,.70);
  above=mix(vec3(dot(above,vec3(.3,.55,.15))),above,.40);
  // With the sun behind you it is white against its cloud, against the sun grey.
  float lit=.5-.5*dot(ray.xz,sunSide)/max(.01,length(ray.xz));
  grey=above*mix(1.10,.74,seen.x)+sunLight*vec3(.20,.185,.165)*lit*lit*(1.-.6*seen.x);
 }else grey=horizonColor(ray)*mix(1.12,.8,seen.x);
 grey*=1.+.045*seen.y;
 grey=mix(horizonColor(ray),grey,exp2(-seen.z*.00016));
 return mix(color,grey,1.-exp(-thick));
}
`;
