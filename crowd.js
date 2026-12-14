import { withinDetail } from "./visibility.js";
import { attendance, crowdLevel } from "./crowd-hours.js";
import {walkingHeight} from "./island-spans.js";
import {passingLightGLSL,roadUniforms} from "./road-light.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import { skirtShelter, collectSeats } from "./shelter-life.js";
import {
  stalls,
  marketLanes,
  obstructed,
  crossesStalls,
} from "./market-layout.js";
import {
  loadPortraits,
  portraits,
  portraitVertex,
  portraitFragment,
} from "./portrait.js";
import {
  commuters,
  sampleCommuter,
  syncSteps,
  reflectCommuter,
} from "./station-flow.js";
import { head, headPaint } from "./pedestrian-head.js";
import { wardrobe, wardrobeGLSL, outerwearGLSL } from "./wardrobe.js";
import { locate, steer } from "./walk-cycle.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";

const limit = 460;
// Each figure is one instanced mesh. Joint centre and segment type are
// packed into vertex attributes so the gait requires no per-person draw.
function person(close = false) {
  const parts = [];
  function add(g, x, y, z, part, side = 0) {
    g.translate(x, y, z);
    g.deleteAttribute("uv");
    const joints = new Float32Array(g.attributes.position.count * 2);
    for (let i = 0; i < joints.length; i += 2) {
      joints[i] = part;
      joints[i + 1] = side;
    }
    g.setAttribute("joint", new T.BufferAttribute(joints, 2));
    if (close && !g.index) {
      const ids = new Uint16Array(g.attributes.position.count);
      for (let i = 0; i < ids.length; i++) ids[i] = i;
      g.setIndex(new T.BufferAttribute(ids, 1));
    }
    parts.push(g);
  }
  function oval(x, y, z, w, h, d, id, side = 0) {
    add(new T.IcosahedronGeometry(1, 0).scale(w, h, d), x, y, z, id, side);
  }
  function tube(x, y, z, r, s, h, id, side = 0, ratio = 1) {
    add(
      new T.CylinderGeometry(r, s, h, 7).scale(ratio, 1, 1).toNonIndexed(),
      x,
      y,
      z,
      id,
      side,
    );
  }
  if (close) {
    // Sectioned elliptical profiles give the jacket sloping shoulders,
    // a gathered hem, bent sleeves and a raised collar. +Z points forward.
    function rings(part, side, x, z, rows, steps = 10) {
      const v = [],
        idx = [];
      for (const [y, w, d, forward = 0] of rows) {
        for (let i = 0; i < steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const shoulder = part === 7 ? Math.max(0, y - 1.355) : 0;
          const fold =
            part === 10
              ? 0.014 * Math.sin(a * 2 + y * 24) + 0.013 * Math.sin(a)
              : 0;
          v.push(
            x + w * Math.sin(a) - side * shoulder * 0.45,
            y + fold,
            z + forward + d * Math.cos(a),
          );
          if (v.length <= steps * 3) continue;
          const c = v.length / 3 - 1,
            b = i === steps - 1 ? c - steps + 1 : c + 1;
          idx.push(c - steps, b - steps, c, c, b - steps, b);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      add(g, 0, 0, 0, part, side);
    }
    rings(
      0,
      0,
      0,
      0,
      [
        [0.85, 0, 0],
        [0.86, 0.203, 0.151],
        [0.894, 0.206, 0.149],
        [0.91, 0.198, 0.143],
        [0.97, 0.201, 0.147],
        [1.118, 0.171, 0.128],
        [1.24, 0.185, 0.141, 0.007],
        [1.34, 0.194, 0.148, 0.014],
        [1.414, 0.222, 0.131, 0.013],
        [1.47, 0.178, 0.098],
        [1.505, 0.094, 0.084],
        [1.51, 0, 0],
      ],
      14,
    );
    head({ oval, add, indexed: true });
    wardrobe({ rings, add });
    // Grip, case and inset display are posed with the right forearm.
    add(
      new T.BoxGeometry(0.074, 0.011, 0.147).rotateX(0.84).toNonIndexed(),
      0.192,
      0.845,
      0.083,
      40,
      1,
    );
    add(
      new T.BoxGeometry(0.063, 0.002, 0.131).rotateX(0.84).toNonIndexed(),
      0.192,
      0.852,
      0.088,
      41,
      1,
    );
    rings(
      10,
      0,
      0,
      0,
      [
        [1.405, 0.137, 0.108],
        [1.464, 0.122, 0.136],
        [1.512, 0.119, 0.134],
        [1.551, 0.105, 0.117],
        [1.559, 0.085, 0.087],
        [1.526, 0.048, 0.049],
      ],
      12,
    );
    rings(3, 0, 0, -0.165, [
      [0.998, 0, 0],
      [1.025, 0.138, 0.086],
      [1.091, 0.15, 0.094],
      [1.242, 0.161, 0.103],
      [1.37, 0.144, 0.08],
      [1.41, 0.09, 0.064],
      [1.427, 0, 0],
    ]);
    for (const side of [-1, 1]) {
      rings(4, side, side * 0.091, 0, [
        [0.46, 0.057, 0.06],
        [0.504, 0.07, 0.08],
        [0.567, 0.07, 0.081],
        [0.712, 0.082, 0.099],
        [0.86, 0.1, 0.127],
        [0.954, 0.106, 0.119],
        [0.99, 0, 0],
      ]);
      rings(5, side, side * 0.091, 0, [
        [0.089, 0.057, 0.068],
        [0.138, 0.061, 0.071],
        [0.155, 0.054, 0.062],
        [0.264, 0.062, 0.07, -0.009],
        [0.35, 0.067, 0.08, -0.013],
        [0.418, 0.06, 0.073],
        [0.51, 0.068, 0.079],
        [0.54, 0.065, 0.068],
      ]);
      rings(6, side, side * 0.091, 0, [
        [0.016, 0, 0, 0.051],
        [0.018, 0.073, 0.15, 0.051],
        [0.045, 0.075, 0.151, 0.051],
        [0.074, 0.071, 0.147, 0.05],
        [0.121, 0.064, 0.096, 0.004],
        [0.149, 0.058, 0.079],
        [0.16, 0, 0],
      ]);
      rings(7, side, side * 0.209, 0, [
        [1.107, 0.046, 0.048],
        [1.144, 0.063, 0.071],
        [1.176, 0.068, 0.078],
        [1.199, 0.071, 0.084],
        [1.213, 0.068, 0.081],
        [1.234, 0.073, 0.085],
        [1.346, 0.078, 0.092],
        [1.393, 0.077, 0.086],
        [1.422, 0.068, 0.079],
        [1.442, 0.051, 0.062],
        [1.463, 0.028, 0.04],
        [1.472, 0, 0],
      ]);
      rings(8, side, side * 0.213, 0, [
        [0.886, 0.039, 0.045],
        [0.914, 0.049, 0.048],
        [0.93, 0.05, 0.058],
        [0.942, 0.048, 0.057],
        [1.031, 0.057, 0.067],
        [1.132, 0.066, 0.079],
        [1.188, 0.056, 0.067],
      ]);
      rings(
        9,
        side,
        side * 0.213,
        0.012,
        [
          [0.776, 0, 0, 0.002],
          [0.79, 0.019, 0.027, 0.002],
          [0.826, 0.027, 0.043, 0.007],
          [0.86, 0.029, 0.045, 0.009],
          [0.887, 0.024, 0.032],
          [0.91, 0.026, 0.031],
          [0.923, 0, 0],
        ],
        8,
      );
      oval(side * 0.194, 0.842, 0.052, 0.016, 0.034, 0.016, 9, side);
    }
    return mergeGeometries(parts);
  }
  tube(0, 1.18, 0, 0.151, 0.146, 0.59, 0, 0, 1.52);
  oval(0, 1.446, 0, 0.267, 0.119, 0.162, 0);
  tube(0, 1.55, 0, 0.072, 0.077, 0.14, 1);
  oval(0, 1.671, 0.022, 0.121, 0.155, 0.14, 1);
  oval(0, 1.732, -0.005, 0.129, 0.117, 0.146, 2);
  oval(0, 1.666, 0.145, 0.024, 0.035, 0.032, 1);
  oval(0, 1.23, -0.163, 0.184, 0.259, 0.1, 3);
  for (const s of [-1, 1]) {
    tube(0.099 * s, 0.719, 0, 0.105, 0.078, 0.467, 4, s);
    tube(0.099 * s, 0.305, 0, 0.078, 0.052, 0.456, 5, s);
    oval(0.099 * s, 0.079, 0.055, 0.083, 0.086, 0.165, 6, s);
    tube(0.236 * s, 1.31, 0, 0.083, 0.064, 0.315, 7, s);
    tube(0.236 * s, 1.028, 0.028, 0.065, 0.054, 0.289, 8, s);
    oval(0.236 * s, 0.852, 0.045, 0.054, 0.081, 0.062, 9, s);
  }
  return mergeGeometries(parts);
}
const coat = [
  [0.11, 0.16, 0.22],
  [0.36, 0.34, 0.29],
  [0.102, 0.106, 0.13],
  [0.15, 0.235, 0.32],
  [0.36, 0.22, 0.21],
  [0.214, 0.22, 0.237],
  [0.36, 0.45, 0.44],
  [0.718, 0.32, 0.16],
  [0.616, 0.594, 0.526],
  [0.096, 0.28, 0.28],
  [0.77, 0.57, 0.13],
  [0.5, 0.12, 0.17],
];
const gait = new T.InstancedBufferAttribute(
  new Float32Array(limit * 4),
  4,
).setUsage(T.DynamicDrawUsage);
// Keep the shadow and body on the same coverage ramp.
const crowdExtent = { value: new T.Vector4() };
const crowdFade = `
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`;
const uniforms = { crowdExtent, daylight, ...lampUniforms, ...roadUniforms, ...sunUniforms };
const shader = new T.ShaderMaterial({
  uniforms: { ...uniforms, ...portraits },
  vertexShader: `
 uniform bool faceReady,fabricReady;
 attribute vec2 joint;
 attribute vec4 gait,legs,shoes,grip;
 attribute vec2 grade;
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 varying vec3 pigment,wPos,N;
 void bend(inout vec3 p,inout vec3 n,float y,float a){
   float c=cos(a),s=sin(a);
   mat2 rot=mat2(c,s,-s,c);
   p.y-=y;p.yz=rot*p.yz;p.y+=y;
   n.yz=rot*n.yz;
 }
 // Shortest rotation from the hanging sleeve axis to a posed bone.
 vec3 aimDown(vec3 v,vec3 axis){
   vec3 k=vec3(-axis.z,0.,axis.x);
   return v+cross(k,v)+cross(k,cross(k,v))/max(.001,1.-axis.y);
 }
 void main(){
   // Fade the entire figure, rather than slicing a face at the near plane.
   vec3 toBody=cameraPosition-instanceMatrix[3].xyz;
   toBody.y-=clamp(toBody.y,0.,1.9);
   eyeCoverage=smoothstep(1.42,2.24,length(toBody));
   vec3 p=position,n=normal;
   float kind=joint.x;
   float stride=cos(gait.x-.22)*joint.y*gait.y;
   cloth=position;
   vec3 jacket=instanceColor;
   vec3 skin=mix(vec3(.39,.248,.18),vec3(.894,.691,.545),gait.z);
   vec3 hair=mix(vec3(.123,.092,.057),vec3(.67,.512,.329),gait.w*gait.w);
   float style=fract(gait.z*33.33+gait.w*3.1);
   garment=vec2(kind,style);
   bool seated=shoes.z<-.18;waiting=seated?1.:0.;
   bool checking=fract(21.79*gait.z+8.78*gait.w)<(seated?.59:.195);
   bool device=kind==40.||kind==41.;
   float haircut=fract(4.79*gait.z+17.26*gait.w);
   ${portraitVertex}
   float bulk=.84+.217*fract(17.23*gait.w+7.61*gait.z);
   p.x*=kind==1.||kind==2.||(kind>=11.&&kind<=17.)?.98+.07*style:bulk;
   pigment=jacket;
   if(kind==0.){
     if(!seated)p.y-=smoothstep(.59,.62,style)*.158*(1.-smoothstep(.87,1.19,p.y));
     pigment*=.88+.12*smoothstep(.88,1.18,p.y);
   }
   if(kind==10.){
     float wrap=fract(6.52*gait.z+gait.w*3.1);
     pigment=mix(jacket*.55,vec3(.57,.48,.34),step(.74,gait.w));
     if(wrap<.43){
       p.y=1.489+(p.y-1.477)*.69;
       p.xz*=.88;
       pigment=mix(jacket,vec3(.156,.158,.18),.34);
     }else{
       pigment=mix(pigment,vec3(.418,.377,.342),.21);
     }
     p.y-=(wrap<.43?.012:.036)*fract(5.2*gait.w);
   }
   ${headPaint}
   if(kind==9.)pigment=skin;
   if(device){
     if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${wardrobeGLSL}
   // Carry the hem over the forward thigh without dragging the entire
   // coat along with the leading leg. The welt pockets follow the cloth.
   if(kind==0.||kind==22.||kind==32.){
     float drape=1.-smoothstep(.72,1.04,p.y);
     float reach=max(0.,.99-p.y);
     float lead=mix(-legs.z,-legs.x,smoothstep(-.095,.095,p.x));
     p.z+=reach*lead*.88;
     p.z*=1.+.21*drape;
     p.x*=1.+.12*drape;
   }
   if(kind>=4.&&kind<=6.){
     pigment=mix(vec3(.09,.11,.146),vec3(.205,.27,.325),gait.w);
     vec2 angles=joint.y>0.?legs.xy:legs.zw;
     if(kind==4.){
       float top=smoothstep(.57,.84,p.y);
       p.z*=1.-.16*top;
       p.x*=1.-.09*top;
     }
     if(kind==6.){
        pigment=style<.35?vec3(.44,.45,.43):vec3(.103,.091,.084);
        bend(p,n,.096,joint.y>0.?shoes.x:shoes.y);
     }
     if(kind>4.)bend(p,n,.507,angles.y);
     bend(p,n,.948,angles.x);
   }else{
     if(checking&&joint.y>0.&&((kind>=7.&&kind<=9.)||device)){
       float forearm=clamp((1.16-position.y)/.32,0.,1.);
       p.x-=forearm*.111;
       if(kind>7.)bend(p,n,1.16,-1.86+.018*stride);
       bend(p,n,1.42,-.082+.041*stride);
     }else if(kind>=7.&&kind<=9.){
       if(seated)p.x-=joint.y*.138*clamp((1.36-position.y)/.5,0.,1.);
       if(kind>7.)bend(p,n,1.16,seated?-.72:-.31+.12*stride);
       bend(p,n,1.42,seated?-.29:.257*stride+.13);
       if(!seated)p.x+=joint.y*.047*clamp((1.45-position.y)*2.5,0.,1.);
     }
     // Analytic two-link reach. Keep the elbow behind the hand, with a
     // small outward bend so the sleeve clears the torso and backpack.
     if(grip.x*joint.y>0. && kind>=7. && kind<=9. && !(checking&&joint.y>0.)){
       vec3 shoulder=vec3(.209*bulk*joint.y,1.42,0.);
       vec3 wrist=grip.yzw;
       vec3 axis=normalize(wrist-shoulder);
       float span=length(wrist-shoulder);
       vec3 pole=vec3(joint.y*.22,0.,-1.);
       vec3 outDir=normalize(pole-axis*dot(axis,pole));
       float along=(span*span+.26*.26-.32*.32)/max(.01,2.*span);
       vec3 elbow=shoulder+along*axis+sqrt(max(.0,.26*.26-along*along))*outDir;
       vec3 bone=kind==7.?normalize(elbow-shoulder):normalize(wrist-elbow);
       vec3 src=vec3(position.x*bulk,position.yz);
       vec3 anchor=kind==7.?shoulder:vec3(joint.y*.213*bulk,1.16,0.);
       vec3 posed=(kind==7.?shoulder:elbow)+aimDown(src-anchor,bone);
       if(kind==9.)posed=wrist+aimDown(src-vec3(joint.y*.213*bulk,.84,.019),bone);
       p=mix(p,posed,abs(grip.x));
       n=mix(n,aimDown(normal,bone),abs(grip.x));
     }
     bool face=kind==1.||kind==2.||(kind>=11.&&kind<=17.);
     if(face&&checking)bend(p,n,1.535,.32);
     else if(face)bend(p,n,1.535,(.076+.067*sin(shoes.w*1.35+gait.w*54.))*(1.-gait.y));
     float glance=checking?-.17:.195*sin(shoes.w+gait.w*21.);
     if(face){
       float jaw=smoothstep(1.5,1.58,position.y);
       p.y-=.008*jaw;
     }
     float turn=face?glance : -.078*cos(gait.x)*gait.y;
     turn*=smoothstep(.97,1.44,position.y);
     mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
     p.xz=rot*p.xz;n.xz=rot*n.xz;
     float idle=1.-gait.y;
     float breath=sin(shoes.w*2.15+gait.z*37.);
     float weight=idle*(.032*sin(gait.z*61.)+.008*breath);
     float free=1.-abs(grip.x)*step(.1,grip.x*joint.y);
     p.y+=idle*.004*breath*smoothstep(1.,1.4,p.y)*free;
     p.x+=weight*smoothstep(.86,1.54,p.y)*free;
     bend(p,n,.948,(.044+.026*gait.w+.016*idle*breath)*free);
   }
   p.y+=shoes.z;
   p.x+=.018*sin(gait.x)*gait.y*smoothstep(.15,.83,position.y);
   // The IK solver plants the bottom of the sole at 18 mm in model
   // coordinates. Match the local pavement plane below the knee.
   p.y-=.018;
   wPos=(instanceMatrix*vec4(p,1.)).xyz;
   wPos.y+=dot(grade,wPos.xz-instanceMatrix[3].xz)*(1.-smoothstep(.15,.83,p.y));
   N=mat3(instanceMatrix)*n;
   gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);
 }`,
  fragmentShader: `
 varying vec3 pigment,wPos,N;
 ${portraitFragment}
 ${outerwearGLSL}
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 uniform bool daylight;
 ${sunlightGLSL}
 ${lampGLSL}
${passingLightGLSL}
 ${atmosphereGLSL}
 ${crowdFade}
 void main(){
  float coverage=pedestrianCoverage(wPos.xz)*eyeCoverage;
  if(coverage<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>=coverage)discard;
  vec3 n=normalize(N);
  float sun=exposureAt(wPos,n,1.)*max(dot(n,sunVector),0.);
  vec3 key=daylight?vec3(.67,.752,.86)+sun*vec3(.71,.61,.43):vec3(.44,.397,.38)+n.y*.18;
  vec3 dye=pigment;
  vec3 eye=cameraPosition-wPos;
  if(dot(eye,eye)<2704.){
    float fabric=garment.x;
    float h=cloth.y;
    float x=abs(cloth.x);
    float aa=max(.001,fwidth(cloth.x));
    if(faceReady&&fabric==1.&&h>1.54&&cloth.z>.029){
      dye=complexion(cloth,dye,identity);
    }
    if(fabricReady && (fabric==0.||fabric==7.||fabric==8.||fabric==26.||fabric==25.)){
      dye=outerwear(cloth,dye,fabric,garment.y,n,normalize(eye),length(eye));
    }
    if(fabric==0.){
      float opening=1.-smoothstep(.004,.006+aa,x);
      dye*=1.-(fabricReady?.17:.67)*opening*step(.082,cloth.z);
      float hem=abs(h-.90);
      dye*=.83+.17*smoothstep(.002,.011+aa,hem);
      float fold=sin(39.*h+cloth.x*13.+sin(24.*cloth.z));
      dye*=1.+.065*fold*(1.-smoothstep(1.05,1.38,h));
      dye*=.79+.21*smoothstep(.04,.165,1.498-h+abs(cloth.x)*.39);
    }
    if(!fabricReady&&garment.y<.27&&(fabric==0.||fabric==7.||fabric==8.)){
      float rib=h*10.+cloth.x*cloth.x*1.93;
      float quilt=abs(fract(rib)-.5);
      float focus=1.-smoothstep(.15,.83,fwidth(rib));
      float stitch=1.-smoothstep(.0,.056+fwidth(rib)*.35,quilt);
      dye*=1.+focus*(.087*sin(6.283*quilt)-.31*stitch);
    }
    if(fabric==17.){
      dye+=.275*pow(max(0.,dot(n,normalize(vec3(.46,.79,.43)+normalize(eye)))),21.);
    }
    if(fabric==2.||fabric==15.){
      // Follow the fall of the hair around the head, curving into the part.
      float angle=atan(cloth.x,cloth.z-.022);
      float part=sin(identity.x*3.74)*.51;
      float flow=angle+part*smoothstep(1.63,1.79,h)+.057*sin(13.*angle+h*23.);
      flow+=.038*cos(angle*8.-h*77.+identity.x);
      float stripe=flow*14.;
      float aa=max(.001,fwidth(stripe));
      float locks=.071*cos(stripe)+.065*sin(stripe*2.7+.51);
      locks+=.048*sin(4.5*stripe+cos(stripe*2.2));
      dye*=1.+locks*(1.-smoothstep(.42,1.8,aa));
      dye*=1.+.117*sin(stripe*8.)*(1.-smoothstep(.06,.32,aa));
      float sheen=pow(max(0.,dot(n,normalize(vec3(.33,.67,.2)+normalize(eye)))),14.);
      dye+=vec3(.091,.081,.069)*sheen;
    }
    if(fabric==3.||fabric==20.||fabric==27.){
      float a=atan(cloth.x,cloth.z-.05);
      float weave=sin(h*534.+sin(71.*a))*cos(a*115.);
      float focus=1.-smoothstep(.0012,.006,fwidth(h));
      dye*=.94+focus*.13*weave+.035*sin(a*37.+h*31.);
      dye+=vec3(.076,.079,.086)*pow(1.-clamp(dot(n,normalize(eye)),0.,1.),2.);
    }
    if(fabric==10.||fabric==16.){
      float knit=atan(cloth.x,cloth.z)*14.+sin(49.*h)*.12;
      float weft=sin(h*460.+sin(knit)*1.7);
      dye*=.91+.11*sin(92.*h+cloth.x*39.)+.095*weft*(1.-smoothstep(.004,.012,fwidth(h)));
      dye*=1.+.118*cos(knit*6.283)*(1.-smoothstep(.22,.96,fwidth(knit)));
    }
    if(fabric==4.||fabric==5.||fabric==8.){
      float jointY=fabric==8.?1.14:.51;
      float bunch=exp(-abs(jointY-h)*10.)+.65*exp(-abs(h-.17)*17.);
      dye*=1.+.15*bunch*sin(h*96.+x*21.+cloth.z*28.)*(1.-smoothstep(.016,.052,fwidth(h)));
    }
    if(fabric==6.)dye=mix(vec3(.48,.45,.399),dye,smoothstep(.032,.047,h));
    if(fabric==3.)dye*=.64+.36*smoothstep(.004,.079,abs(h-1.128));
    float rim=1.-max(0.,dot(n,normalize(eye)));
    key+=.134*rim*rim*max(.0,n.y+.3);
  }
  if(!daylight){
    key+=localLamp(wPos,n,normalize(eye),.12)+passingLight(wPos,n);
    if(wPos.x>232.&&wPos.x<278.&&wPos.z>722.&&wPos.z<736.){
      float z=wPos.z-727.2268+(wPos.x-234.878)*.04933;
      float bounce=smoothstep(-3.,.0,z)*(1.-smoothstep(.0,7.,z));
      key+=vec3(.69,.46,.263)*bounce*max(.0,.32-.61*n.z+.24*n.y);
    }
    if(waiting>.5){
     key+=vec3(.47,.523,.547)*(.58+.42*n.y)*smoothstep(.24,1.71,cloth.y);
     if(garment.x==1.)key+=vec3(.164,.209,.248)*max(0.,-n.y);
    }
    // Light spilling from the concourse onto people crossing the forecourt.
    vec2 local=mat2(.9985,.054,-.054,.9985)*(wPos.xz-vec2(140.5,395.5));
    float pool=(1.-smoothstep(27.,36.,abs(local.x)))*exp(-.235*abs(local.y-3.));
    key+=vec3(.92,.62,.345)*pool*(.56+.42*n.y-.31*n.z);
  }
  if(wPos.x>99.&&wPos.x<184.&&wPos.z>390.&&wPos.z<405.){
    vec2 delta=wPos.xz-vec2(140.5,395.5);
    vec2 q=mat2(.99854,.05397,-.05397,.99854)*delta;
    float d=34.5-abs(q.x);
    float lit=smoothstep(-3.,.5,d)*(1.-smoothstep(2.,3.45,abs(q.y-1.8)))*(1.-smoothstep(16.,21.,d));
    key=mix(key,vec3(1.06,.852,.647)*(.76+.26*n.y+.09*cos(d*5.37)),lit);
  }
  if(garment.x==1.){
    vec3 fill=daylight?vec3(.154,.122,.106):vec3(.162,.143,.126);
    key+=fill*(1.-smoothstep(.68,1.33,key.g))*smoothstep(1.51,1.59,cloth.y);
  }
  if(garment.x==41.)key=vec3(1.);
  gl_FragColor=vec4(airlight(eye,dye*key*(.91+.18*n.y)),1.);
 }`,
});
const shade = new T.ShaderMaterial({
  uniforms,
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  vertexShader: `
 attribute vec4 legs;
 attribute vec3 pavement;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 void main(){
   foot=instanceMatrix[3].xyz;
   forward=instanceMatrix[2].xz;
   size=length(forward);
   vec2 sun=vec2(-.72,-.54)*size;
   vec2 side=instanceMatrix[0].xz*.091;
   vec2 hip=sun*(.948+pavement.z);
   knees.xy=hip+side-.441*(forward*sin(legs.x)+sun*cos(legs.x));
   knees.zw=hip-side-.441*(forward*sin(legs.z)+sun*cos(legs.z));
   ankles.xy=knees.xy-.411*(forward*sin(legs.x+legs.y)+sun*cos(legs.x+legs.y));
   ankles.zw=knees.zw-.411*(forward*sin(legs.z+legs.w)+sun*cos(legs.z+legs.w));
   vec2 thighAngle=legs.xz;
   vec2 shinAngle=legs.xz+legs.yw;
   vec2 elevation=vec2(.948+pavement.z)-.441*cos(thighAngle)-.411*cos(shinAngle);
   // Remove the cast shadow displacement from each ankle. The planted
   // sole darkens only its own footprint, independent of sun direction.
   soles=ankles-vec4(sun*elevation.x,sun*elevation.y);
   weight=1.-smoothstep(vec2(.104),vec2(.174),elevation);
   offset=position.xz;
   vec3 surface=foot+position;
   surface.y+=dot(offset,pavement.xy);
   gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 ${sunlightGLSL}
 ${crowdFade}
 float capsule(vec2 a,vec2 b,float radius,float blur){
   vec2 ab=b-a;
   float t=clamp(dot(offset-a,ab)/max(.00001,dot(ab,ab)),0.,1.);
   return 1.-smoothstep(radius*size-blur,radius*size+blur,length(offset-a-ab*t));
 }
 void main(){
   vec2 d=vec2(-.72,-.54)*size;
   float ao=.28*(1.-smoothstep(.0,.54,length(offset)));
   float contact=max(weight.x*capsule(soles.xy-.062*forward,soles.xy+.146*forward,.089,.056),
                     weight.y*capsule(soles.zw-.062*forward,soles.zw+.146*forward,.089,.056));
   float shadow=0.;
   if(daylight){
     float light=exposureAt(foot+vec3(0.,1.,0.),vec3(0.,1.,0.),1.);
     float upper=max(capsule(.85*d,1.39*d,.239,.088),capsule(1.47*d,1.68*d,.128,.083));
     float lower=max(capsule(.93*d,knees.xy,.116,.06),capsule(.93*d,knees.zw,.116,.06));
     lower=max(lower,max(capsule(knees.xy,ankles.xy,.082,.041),capsule(knees.zw,ankles.zw,.082,.041)));
     shadow=.45*max(upper,lower)*light;
   }
   vec3 toBody=cameraPosition-foot;
   toBody.y-=clamp(toBody.y,0.,1.9);
   gl_FragColor=vec4(.023,.037,.058,max(ao+.63*contact,shadow)*pedestrianCoverage(foot.xz)*smoothstep(1.42,2.24,length(toBody)));
 }`,
});
const closeLimit = 64;
const closeWalker = new T.InstancedMesh(person(true), shader, closeLimit);
closeWalker.setColorAt(0, new T.Color());
const closeGait = new T.InstancedBufferAttribute(
  new Float32Array(closeLimit * 4),
  4,
).setUsage(T.DynamicDrawUsage);
closeWalker.geometry.setAttribute("gait", closeGait);
closeWalker.frustumCulled = false;
closeWalker.count = 0;
const walker = new T.InstancedMesh(person(), shader, limit);
walker.setColorAt(0, new T.Color());
walker.geometry.setAttribute("gait", gait);
walker.instanceMatrix.setUsage(T.DynamicDrawUsage);
for (const batch of [walker, closeWalker]) {
  batch.geometry.setAttribute(
    "grade",
    new T.InstancedBufferAttribute(
      new Float32Array(batch.instanceMatrix.count * 2),
      2,
    ).setUsage(T.DynamicDrawUsage),
  );
  for (const name of ["legs", "shoes", "grip"])
    batch.geometry.setAttribute(
      name,
      new T.InstancedBufferAttribute(
        new Float32Array(batch.instanceMatrix.count * 4),
        4,
      ).setUsage(T.DynamicDrawUsage),
    );
}
const shadows = new T.InstancedMesh(
  new T.PlaneGeometry(2.4, 2.4)
    .rotateX(-Math.PI / 2)
    .translate(-0.52, 0.012, -0.42),
  shade,
  limit,
);
for (const [name, width] of [
  ["legs", 4],
  ["pavement", 3],
])
  shadows.geometry.setAttribute(
    name,
    new T.InstancedBufferAttribute(
      new Float32Array(limit * width),
      width,
    ).setUsage(T.DynamicDrawUsage),
  );
shadows.instanceMatrix.setUsage(T.DynamicDrawUsage);
walker.frustumCulled = shadows.frustumCulled = false;
walker.count = shadows.count = 0;
const obj = new T.Object3D(),
  color = new T.Color();
const paths = new Map();
export function installCrowd(scene) {
  scene.add(walker, closeWalker, shadows);
}
export function walkers(entry, lanes) {
  if (!lanes) {
    paths.delete(entry);
    return;
  }
  let seed = 997 + (entry.x + 26) * 263 + (entry.y + 23) * 151;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const people = [];
  const baseRank = seed;
  const original = lanes.length,
    central = entry.key === "9327-4742";
  if (central) {
    const both = new Float32Array(original + marketLanes.length * 6);
    both.set(lanes);
    both.set(marketLanes.flat(), original);
    lanes = both;
  }
  for (let i = 0; i < lanes.length; i += 6) {
    const [x, z, u, v, density, raise] = lanes.subarray(i, i + 6);
    const length = Math.hypot(u - x, v - z),
      yaw = Math.atan2(u - x, v - z);
    const n = Math.floor((length * density) / 24 + random());
    for (let j = 0; j < n; j++) {
      people.push({
        attendance: attendance(baseRank + people.length),
        market: i >= original,
        angles: new Float32Array(6),
        x: x + entry.x * 1216,
        z: z + entry.y * 1216,
        dx: (u - x) / length,
        dz: (v - z) / length,
        yaw,
        length,
        raise,
        start: random() * 2 * length,
        speed: 0.88 + random() * 0.72,
        offset:
          (random() - 0.5) * (i >= original ? 0.65 : density > 2 ? 2.54 : 0.85),
        size: 0.856 + random() * 0.198,
        skin: Math.sqrt(random()),
        hair: random(),
        coat: coat[Math.floor(random() * coat.length)],
      });
    }
  }
  if (central) {
    for (const p of people) if (!p.market) p.crosses = crossesStalls(p);
    for (const s of stalls) {
      if (random() < 0.18) continue;
      people.push({
        attendance: attendance(baseRank + people.length),
        market: true,
        seller: true,
        locked: true,
        walk: 0,
        dx: 0,
        dz: 0,
        vx: 0,
        vz: 0,
        dt: 0,
        px: s.x,
        pz: s.z,
        ax: s.x,
        az: s.z,
        x: s.x,
        z: s.z,
        length: 0,
        raise: 0,
        yaw: s.yaw + (s.front < 0 ? Math.PI : 0),
        phase: random(),
        angles: new Float32Array(6),
        size: 0.88 + random() * 0.17,
        skin: Math.sqrt(random()),
        hair: random(),
        coat: coat[Math.floor(random() * coat.length)],
      });
    }
  }
  paths.set(entry, people);
}
const visible = [];
const reflectedOnly = [];
let frontNear=0,frontFar=0;
export function forwardCrowd(){
  closeWalker.count=frontNear;
  walker.count=frontFar;
  shadows.count=frontNear+frontFar;
}
const pedestrianBounds = new T.Sphere(new T.Vector3(), 4);
export function updateCrowd(x, z, dist, time, eye, level = crowdLevel(), frustum, reflect = false) {
  frontNear=frontFar=0;
  reflectedOnly.length=0;
  syncSteps(time);
  visible.length = 0;
  let n = 0,
    near = 0,
    far = 0;
  if (dist < 540) {
    const radius = Math.min(455, Math.max(245, dist * 1.65 + 60));
    crowdExtent.value.set(x,z,radius,1 - T.MathUtils.smoothstep(dist,420,540));
    for (const [tile, people] of paths) {
      if (
        Math.hypot((tile.x + 0.5) * 1216 - x, (tile.y + 0.5) * 1216 - z) >
        radius + 870
      )
        continue;
      if (
        tile.concourse &&
        Math.abs(x - 140) < radius + 65 &&
        Math.abs(z - 399) < radius + 14
      ) {
        tile.riders ??= commuters(coat);
        for (const p of tile.riders) {
          if (p.attendance >= level) continue;
          if (!sampleCommuter(p, time)) continue;
          if ((p.ax - x) ** 2 + (p.az - z) ** 2 > radius * radius) continue;
          p.distance = (p.ax - eye.x) ** 2 + (p.az - eye.z) ** 2;
          visible.push(p);
        }
      }
      for (const p of people) {
        if (p.attendance >= level) continue;
        if (
          Math.abs(p.x - x) > radius + p.length ||
          Math.abs(p.z - z) > radius + p.length
        )
          continue;
        if (daylight.value ? p.crosses : p.market) continue;
        if (p.seller) {
          p.dir = p.yaw + 0.38 * Math.sin(time * 0.93 + p.phase * 42);
          p.avoidX = p.avoidZ = 0;
        } else {
          locate(p, time);
          if (!p.market) skirtShelter(p);
        }
        const dx = p.ax - x,
          dz = p.az - z;
        if (dx * dx + dz * dz > radius * radius) {
          p.time = undefined;
          continue;
        }
        p.distance = (p.ax - eye.x) ** 2 + (p.az - eye.z) ** 2;
        visible.push(p);
      }
    }
    collectSeats(visible, coat, eye, x, z, radius, level);
    // The head and clothing sheets only contribute to the 52 m batch.
    // Prefetch on approach, skipping aerial views above every pedestrian.
    if (dist < 175 && visible.some(p => p.distance < 72 ** 2)) loadPortraits();
    visible.sort((a, b) => a.distance - b.distance);
    if (visible.length > limit) {
      for (let j = limit; j < visible.length; j++) visible[j].time = undefined;
      visible.length = limit;
    }
    steer(visible);
    // Pack the forward view first. The mirror can draw the entire buffer,
    // then the camera draws its prefix without a second buffer upload.
    for(let index=0;index<visible.length+reflectedOnly.length;index++){
      const front=index<visible.length;
      const p=front?visible[index]:reflectedOnly[index-visible.length];
      if (p.market && !p.seller && obstructed(p.px, p.pz)) {
        p.px = p.ax;
        p.pz = p.az;
      }
      const px = p.px,
        pz = p.pz;
      if (front && p.riding) reflectCommuter(p);
      const ground = p.ground ?? 1;
      const base = ground === 1 ? walkingHeight(px, pz) + p.raise : p.y;
      // Cull only the draw. Keep the complete list for steering and cars.
      if (front && frustum) {
        pedestrianBounds.center.set(px, base + 1, pz);
        if (!frustum.intersectsSphere(pedestrianBounds)) {
          if(reflect)reflectedOnly.push(p);
          continue;
        }
      }
      obj.position.set(px, base + 0.002, pz);
      obj.rotation.y = p.dir + p.lean;
      obj.scale.setScalar(p.size);
      obj.updateMatrix();
      shadows.setMatrixAt(n, obj.matrix);
      const close =
        near < closeLimit && withinDetail(eye.distanceTo(obj.position), 52, p.detailed, 7);
      p.detailed = close;
      const batch = close ? closeWalker : walker,
        i = close ? near++ : far++;
      batch.setMatrixAt(i, obj.matrix);
      batch.setColorAt(i, color.setRGB(...p.coat));
      (close ? closeGait : gait).setXYZW(
        i,
        p.phase * Math.PI * 2,
        p.walk,
        p.skin,
        p.hair,
      );
      const grip = p.grip;
      batch.geometry.attributes.grip.setXYZW(
        i,
        grip?.[0] ?? 0,
        grip?.[1] ?? 0,
        grip?.[2] ?? 0,
        grip?.[3] ?? 0,
      );
      const angles = p.angles;
      shadows.geometry.attributes.legs.setXYZW(
        n,
        angles[0],
        angles[1],
        angles[3],
        angles[4],
      );
      const gx = walkingHeight(px + 0.5, pz) - walkingHeight(px - 0.5, pz);
      const gz = walkingHeight(px, pz + 0.5) - walkingHeight(px, pz - 0.5);
      shadows.geometry.attributes.pavement.setXYZ(
        n,
        gx * ground,
        gz * ground,
        p.lift,
      );
      batch.geometry.attributes.grade.setXY(i, gx * ground, gz * ground);
      batch.geometry.attributes.legs.setXYZW(
        i,
        angles[0],
        angles[1],
        angles[3],
        angles[4],
      );
      batch.geometry.attributes.shoes.setXYZW(
        i,
        angles[2],
        angles[5],
        p.lift,
        time * 0.76,
      );
      if(front){
        frontNear=near;
        frontFar=far;
      }
      n++;
    }
  }
  walker.count = far;
  closeWalker.count = near;
  shadows.count = n;
  for (const batch of [walker, closeWalker, shadows]) {
    if (!batch.count) continue;
    for (const a of [
      batch.instanceMatrix,
      batch.instanceColor,
      batch.geometry.attributes.gait,
      batch.geometry.attributes.grade,
      batch.geometry.attributes.legs,
      batch.geometry.attributes.shoes,
      batch.geometry.attributes.grip,
      batch.geometry.attributes.pavement,
    ]) {
      if (!a) continue;
      a.clearUpdateRanges();
      a.addUpdateRange(0, batch.count * a.itemSize);
      a.needsUpdate = true;
    }
  }
  return visible;
}
