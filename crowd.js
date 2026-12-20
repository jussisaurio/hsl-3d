import { stationTile } from "./domain/grid.js";
import { pedestrian } from "./pedestrian-state.js";
import { outsideView, withinDetail } from "./visibility.js";
import { attendance, crowdLevel } from "./crowd-hours.js";
import {walkingSurface} from "./island-spans.js";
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
import { person } from "./pedestrian-model.js";
import { headPaint } from "./pedestrian-head.js";
import { wardrobeGLSL, outerwearGLSL } from "./wardrobe.js";
import { locate, poseWalker, steer } from "./walk-cycle.js";
import * as T from "three";

import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";

const limit = 460;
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
 attribute vec3 origin,axisScale,coatTint;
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
   vec3 toBody=cameraPosition-origin;
   toBody.y-=clamp(toBody.y,0.,1.9);
   eyeCoverage=smoothstep(1.42,2.24,length(toBody));
   vec3 p=position,n=normal;
   float kind=joint.x;
   float stride=cos(gait.x-.22)*joint.y*gait.y;
   cloth=position;
   vec3 jacket=coatTint;
   vec3 skin=mix(vec3(.39,.248,.18),vec3(.894,.691,.545),gait.z);
   vec3 hair=mix(vec3(.123,.092,.057),vec3(.67,.512,.329),gait.w*gait.w);
   float style=fract(gait.z*33.33+gait.w*3.1);
   garment=vec2(kind,style);
   bool seated=shoes.z<-.18;waiting=seated?1.:0.;
   float attention=seated?grip.z:0.;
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
     // Seat the case in the palm as the forearm drops.
     p.yz-=vec2(.031,.011);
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
       if(kind>7.)bend(p,n,1.16,-1.86+.018*stride+.62*attention);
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
     if(face){
       float pitch=checking?.32:(.076+.067*sin(shoes.w*1.35+gait.w*54.))*(1.-gait.y);
       bend(p,n,1.535,mix(pitch,-.13,attention));
     }
     float glance=checking?-.17:.195*sin(shoes.w+gait.w*21.);
     if(face){
       float jaw=smoothstep(1.5,1.58,position.y);
       p.y-=.008*jaw;
     }
     float turn=face?glance : -.078*cos(gait.x)*gait.y;
     if(seated)turn=mix(turn,grip.y*(face?1.:.22),attention);
     turn*=smoothstep(.97,1.44,position.y);
     mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
     p.xz=rot*p.xz;n.xz=rot*n.xz;
     float idle=1.-gait.y;
     float breath=sin(shoes.w*2.15+gait.z*37.);
     float weight=idle*(.032*sin(gait.z*61.)+.008*breath);
     float free=1.-abs(grip.x)*step(.1,grip.x*joint.y);
     p.y+=idle*.004*breath*smoothstep(1.,1.4,p.y)*free;
     p.x+=weight*smoothstep(.86,1.54,p.y)*free;
     bend(p,n,.948,(.044+.026*gait.w+.016*idle*breath+(seated?.095*grip.w:0.))*free);
   }
   p.y+=shoes.z;
   p.x+=.018*sin(gait.x)*gait.y*smoothstep(.15,.83,position.y);
   // The IK solver plants the bottom of the sole at 18 mm in model
   // coordinates. Match the local pavement plane below the knee.
   p.y-=.018;
   mat3 basis=mat3(axisScale.x,0.,-axisScale.y,0.,axisScale.z,0.,axisScale.y,0.,axisScale.x);
   wPos=basis*p+origin;
   wPos.y+=dot(grade,wPos.xz-origin.xz)*(1.-smoothstep(.15,.83,p.y));
   N=basis*n;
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
 attribute vec3 origin,axisScale,pavement;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 void main(){
   foot=origin;
   forward=axisScale.yx;
   size=length(forward);
   vec2 sun=vec2(-.72,-.54)*size;
   vec2 side=vec2(axisScale.x,-axisScale.y)*.091;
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
   // Keep the original depth interpolation at ground contact. Outside
   // the sole capsules and ambient disc, night shading is fully clear.
   if(!daylight){
     float reach=.235*size+.057;
     vec2 lo=min(vec2(-.541),min(soles.xy,soles.zw)-reach);
     vec2 hi=max(vec2(.541),max(soles.xy,soles.zw)+reach);
     if(any(lessThan(offset,lo))||any(greaterThan(offset,hi))){
       gl_FragColor=vec4(0.);
       return;
     }
   }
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
let closeWalker, middleWalker, walker, shadows, crowdScene, batches;
let requestedMiddle = false;

// Only the index buffer changes. Keep the high-detail mesh until the
// optional asset arrives, including on slow connections and offline.
export function installMiddle(indices) {
  if (middleWalker || !closeWalker) return;
  const g = new T.InstancedBufferGeometry();
  for (const name of ["position", "normal", "joint"])
    g.setAttribute(name, closeWalker.geometry.attributes[name]);
  g.setIndex(new T.BufferAttribute(indices, 1));
  middleWalker = bodyBatch(g, closeLimit);
  batches.push(middleWalker);
  crowdScene.add(middleWalker);
}
function requestMiddle() {
  if (requestedMiddle || typeof document === "undefined") return;
  requestedMiddle = true;
  fetch(new URL("./walker-mid.bin", import.meta.url))
    .then(r => {
      if (!r.ok) throw Error(r.statusText);
      return r.arrayBuffer();
    })
    .then(bytes => {
      const ids = new Uint16Array(bytes);
      if (ids.length && ids.length % 3 === 0 &&
          ids.every(i => i < closeWalker.geometry.attributes.position.count))
        installMiddle(ids);
    })
    .catch(() => {}); // Full detail is already resident.
}
// Match the old yaw-only matrices exactly, including their independently
// rounded vertical scale. Bodies and shadows share the first 12 floats.
const common = { origin: 3, axisScale: 3, legs: 4 };
const body = { ...common, grade: 2, coatTint: 3, gait: 4, shoes: 4, grip: 4 };
const shadow = { ...common, pavement: 3 };
class CrowdBatch extends T.Mesh {
  constructor(source, material, capacity, layout) {
    const g = source.isInstancedBufferGeometry
      ? source
      : new T.InstancedBufferGeometry();
    if (g !== source) {
      g.setIndex(source.index);
      for (const [name, attr] of Object.entries(source.attributes))
        g.setAttribute(name, attr);
      g.boundingSphere = source.boundingSphere;
    }
    super(g, material);
    const stride = Object.values(layout).reduce((a, b) => a + b, 0);
    const stream = (this.stream = new T.InstancedInterleavedBuffer(
      new Float32Array(capacity * stride),
      stride,
    ).setUsage(T.DynamicDrawUsage));
    let offset = 0;
    for (const [name, size] of Object.entries(layout)) {
      g.setAttribute(
        name,
        new T.InterleavedBufferAttribute(stream, size, offset),
      );
      offset += size;
    }
    this.range = { start: 0, count: 0 };
    this.frustumCulled = this.visible = false;
    this.count = 0;
  }
  get count() {
    return this.geometry.instanceCount;
  }
  set count(n) {
    this.geometry.instanceCount = n;
  }
  upload() {
    this.visible = this.count > 0;
    if (!this.visible) return;
    const stream = this.stream;
    this.range.count = this.count * stream.stride;
    stream.updateRanges[0] = this.range;
    stream.needsUpdate = true;
  }
}
function bodyBatch(geometry, capacity) {
  return new CrowdBatch(geometry, shader, capacity, body);
}
function createCrowd(near, far) {
  closeWalker = bodyBatch(near, closeLimit);
  walker = bodyBatch(far, limit);
  shadows = new CrowdBatch(
    new T.PlaneGeometry(2.4, 2.4)
      .rotateX(-Math.PI / 2)
      .translate(-0.52, 0.012, -0.42),
    shade,
    limit,
    shadow,
  );
  batches = [walker, closeWalker, shadows];
  crowdScene.add(walker, closeWalker, shadows);
}
const position = new T.Vector3();
const paths = new Map();
export function installCrowd(scene, background = false) {
  crowdScene = scene;
  if (!background) createCrowd(person(true), person());
  return (near, far) => {
    if (!walker) createCrowd(near, far);
    return [shadows, walker];
  };
}
export function walkers(entry, lanes, prepared) {
  if (!lanes) {
    paths.delete(entry);
    return;
  }
  paths.set(entry, prepared ?? prepareWalkers(entry, lanes));
}

export function prepareWalkers(entry, lanes) {
  let seed = 997 + (entry.x + 26) * 263 + (entry.y + 23) * 151;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const people = [];
  const baseRank = seed;
  const original = lanes.length,
    central = entry.key === stationTile;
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
      people.push(pedestrian({
        attendance: attendance(baseRank + people.length),
        market: i >= original,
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
      }));
    }
  }
  if (central) {
    for (const p of people) if (!p.market) p.crosses = crossesStalls(p);
    for (const s of stalls) {
      if (random() < 0.18) continue;
      people.push(pedestrian({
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
        size: 0.88 + random() * 0.17,
        skin: Math.sqrt(random()),
        hair: random(),
        coat: coat[Math.floor(random() * coat.length)],
      }));
    }
  }
  return people;
}
// Return small integers even when distances are fractional.
function byDistance(a, b) {
  return a.distance < b.distance ? -1 : a.distance > b.distance ? 1 : 0;
}
const visible = [];
const reflectedOnly = [];
let frontNear=0,frontMiddle=0,frontFar=0;
export function forwardCrowd(){
  if (!walker) return;
  closeWalker.count=frontNear;
  walker.count=frontFar;
  if (middleWalker) {
    middleWalker.count = frontMiddle;
    middleWalker.visible = frontMiddle > 0;
  }
  shadows.count=frontNear+frontMiddle+frontFar;
  walker.visible = frontFar > 0;
  closeWalker.visible = frontNear > 0;
  shadows.visible = shadows.count > 0;
}
const pedestrianBounds = new T.Sphere(new T.Vector3(), 4);
function collectWalkers(people, x, z, radius, time, eye, level, used) {
  for (const p of people) {
    if (p.attendance >= level || used?.has(p)) continue;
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
export function updateCrowd(x, z, dist, time, eye, level, frustum, mirrorView, platform, umbrellas) {
  frontNear=frontMiddle=frontFar=0;
  reflectedOnly.length=0;
  visible.length = 0;
  if (!walker) {
    // If a street-level launch beats the worker, build once on demand.
    if (dist >= 540 || !paths.size) return visible;
    createCrowd(person(true), person());
  }
  if (dist < 540) {
    level ??= crowdLevel();
    syncSteps(time);
  }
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
      collectWalkers(people, x, z, radius, time, eye, level, platform?.update?.used);
    }
    if (platform?.update) {
      platform.clock = time;
      const returned = platform.update.released;
      if (platform.live && returned.length) {
        for (let i = returned.length - 1; i >= 0; i--) {
          const p = returned[i];
          if ((p.px - eye.x) ** 2 + (p.pz - eye.z) ** 2 > 140 ** 2) returned.splice(i, 1);
        }
        collectWalkers(returned, x, z, radius, time, eye, level, platform.update.used);
      }
    }
    collectSeats(visible, coat, eye, x, z, radius, level, platform, time);
    // The head and clothing sheets only contribute to the 52 m batch.
    // Prefetch on approach, skipping aerial views above every pedestrian.
    if (dist < 175 && visible.some(p => p.distance < 72 ** 2)) {
      loadPortraits();
      requestMiddle();
    }
    visible.sort(byDistance);
    if (visible.length > limit) {
      for (let j = limit; j < visible.length; j++) visible[j].time = undefined;
      visible.length = limit;
    }
    steer(visible, false);
    if (platform) platform.capacity = limit;
    platform?.update?.(visible, eye, platform);
  }
  writeCrowd(time, eye, frustum, mirrorView, umbrellas);
  umbrellas?.finish();
  return visible;
}

// Separate the per-tile scan from per-instance animation and buffer writes.
// The latter is only hot at street level.
const footing = new Float64Array(3);
function writeCrowd(time, eye, frustum, mirrorView, umbrellas) {
  let n = 0,
    near = 0,
    middle = 0,
    far = 0;
  // Keep the main view first. Both cameras draw prefixes of the same
  // instance data, with a single upload covering their union.
  for (let index = 0; index < visible.length + reflectedOnly.length; index++) {
    const front = index < visible.length;
    const p = front ? visible[index] : reflectedOnly[index - visible.length];
    if (p.market && !p.seller && obstructed(p.px, p.pz)) {
      p.px = p.ax;
      p.pz = p.az;
    }
    const px = p.px,
      pz = p.pz;
    if (front && p.riding) reflectCommuter(p);
    const ground = p.ground ?? 1;
    if (
      front &&
      ground === 1 &&
      frustum?.planes &&
      outsideView(frustum.planes, px, pz, p.raise, 4) &&
      (!mirrorView ||
        (mirrorView.planes && outsideView(mirrorView.planes, px, pz, p.raise, 4)))
    )
      continue;
    if (ground) walkingSurface(px, pz, footing);
    const base = ground === 1 ? footing[0] + p.raise : p.y;
    // Cull only the draw. Keep the complete list for steering and cars.
    if (front && frustum) {
      pedestrianBounds.center.set(px, base + 1, pz);
      if (!frustum.intersectsSphere(pedestrianBounds)) {
        if (mirrorView?.intersectsSphere(pedestrianBounds))
          reflectedOnly.push(p);
        continue;
      }
    }
    poseWalker(p);
    position.set(px, base + 0.002, pz);
    // Yaw and uniform scale only. Reuse the same transform for shadows.
    const yaw = p.dir + p.lean;
    const c = Math.cos(yaw) * p.size,
      s = Math.sin(yaw) * p.size;
    const distance = eye.distanceTo(position);
    const close =
      near + middle < closeLimit && withinDetail(distance, 52, p.detailed, 7);
    p.detailed = close;
    // A six-millimetre simplification error projects to about a third
    // of a pixel at 25 m with the standard 45-degree lens and 1103 rows.
    p.fine = close && withinDetail(distance, 25, p.fine, 5);
    const mid = close && middleWalker && !p.fine;
    const batch = mid ? middleWalker : close ? closeWalker : walker,
      i = mid ? middle++ : close ? near++ : far++;
    const data = batch.stream.array,
      o = i * batch.stream.stride;
    const shadeData = shadows.stream.array,
      h = n * shadows.stream.stride;
    const angles = p.angles;
    data[o] = shadeData[h] = px;
    data[o + 1] = shadeData[h + 1] = position.y;
    data[o + 2] = shadeData[h + 2] = pz;
    data[o + 3] = shadeData[h + 3] = c;
    data[o + 4] = shadeData[h + 4] = s;
    data[o + 5] = shadeData[h + 5] = p.size;
    data[o + 6] = shadeData[h + 6] = angles[0];
    data[o + 7] = shadeData[h + 7] = angles[1];
    data[o + 8] = shadeData[h + 8] = angles[3];
    data[o + 9] = shadeData[h + 9] = angles[4];
    data[o + 10] = shadeData[h + 10] = ground ? footing[1] * ground : 0;
    data[o + 11] = shadeData[h + 11] = ground ? footing[2] * ground : 0;
    data[o + 21] = shadeData[h + 12] = p.lift;
    data[o + 12] = p.coat[0];
    data[o + 13] = p.coat[1];
    data[o + 14] = p.coat[2];
    data[o + 15] = p.phase * Math.PI * 2;
    data[o + 16] = p.walk;
    data[o + 17] = p.skin;
    data[o + 18] = p.hair;
    data[o + 19] = angles[2];
    data[o + 20] = angles[5];
    data[o + 22] = time * 0.76;
    const grip = p.grip ?? umbrellas?.carry(p, position.y, c, s, eye);
    data[o + 23] = grip?.[0] ?? 0;
    data[o + 24] = grip?.[1] ?? 0;
    data[o + 25] = grip?.[2] ?? 0;
    data[o + 26] = grip?.[3] ?? 0;
    if (front) {
      frontNear = near;
      frontMiddle = middle;
      frontFar = far;
    }
    n++;
  }
  walker.count = far;
  closeWalker.count = near;
  if (middleWalker) middleWalker.count = middle;
  shadows.count = n;
  for (const batch of batches) batch.upload();
  if (mirrorView) {
    // Drop trailing instances outside the reflection. The upload ranges
    // above still cover every walker needed after forwardCrowd restores
    // the primary counts, including when a mirror prefix is empty.
    trimMirror(closeWalker, mirrorView);
    if (middleWalker) trimMirror(middleWalker, mirrorView);
    trimMirror(walker, mirrorView);
    trimMirror(shadows, mirrorView);
  }
}
function trimMirror(batch, view) {
  const { array: data, stride } = batch.stream;
  while (batch.count) {
    pedestrianBounds.center.fromArray(data, (batch.count - 1) * stride);
    pedestrianBounds.center.y += 1;
    if (view.intersectsSphere(pedestrianBounds)) break;
    batch.count--;
  }
  batch.visible = batch.count > 0;
}
