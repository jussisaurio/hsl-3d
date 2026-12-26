import * as T from "three";
import { hipHeight, thigh, shin } from "./domain/pedestrian-rig.js";
import { bookshopFrame } from "./presentation/bookshop-frame.js";
import { atmosphereGLSL } from "./look.js";
import { onGround, passingLightGLSL } from "./road-light.js";
import { lampGLSL } from "./street-irradiance.js";
import { sunlight, sunlightGLSL } from "./sunlight.js";
import { portraits } from "./portrait.js";
import { walkerVertex, walkerSurface, lensFade } from "./pedestrian-shader.js";

// The materials of the crowd and of its shadows. crowd.js loads them on
// demand and owns the uniforms.
const crowdFade = `
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`;

// Beyond this many metres nothing of a figure is dressed: cloth, hair and skin are one colour each.
export const plainRange = 52;
// All that the surface of somebody so far away needs.
const plainSurface = `
 varying vec3 pigment,wPos,N,cloth;
 varying vec2 shading;
 flat varying vec4 garment;flat varying float waiting,eyeCoverage;`;

export function crowdPaint(uniforms, chill) {
  // A program of its own for those far away. What a branch leaves out still takes its
  // place in the registers and is loaded with the rest.
  const figureOf = (plain) => new T.ShaderMaterial({
  defines: plain ? { MOVES: 1, PLAIN: 1 } : { MOVES: 1 },
  uniforms: { ...uniforms, ...portraits, chill },
  vertexShader: walkerVertex,
  // Edges of hair and a figure's brief fade resolve in the samples of a
  // pixel instead of a pattern of dots.
  alphaToCoverage: true,
  fragmentShader: `
 uniform bool daylight;
 ${plain ? plainSurface : walkerSurface}
 ${plain ? sunlightGLSL : sunlight(true)}
 ${lampGLSL}
${passingLightGLSL}
${bookshopFrame}
 ${atmosphereGLSL}
 ${crowdFade}
 void main(){
  float coverage=eyeCoverage<0.?-eyeCoverage:pedestrianCoverage(wPos.xz)*eyeCoverage;
  if(coverage<=0.)discard;
  vec3 n=normalize(N);
  vec3 dye=pigment;
  vec3 eye=cameraPosition-wPos;
  float range=length(eye);
  #ifdef PLAIN
  bool flesh=garment.x==1.||garment.x==19.5;
  const float open=1.,brim=0.,rooted=0.;
  sunCoarse=true;
  #else
  float gloss=0.;
  if(range<${plainRange}.)gloss=dress(dye,n,eye/range,range);
  coverage*=opacity;
  flesh=flesh||(garment.x==1.&&range>=34.)||garment.x==19.5;
  // From some 25 m on the edge of a shadow is narrower than a pixel of the figure.
  sunEase=1.-smoothstep(21.,28.,range);
  sunCoarse=sunEase<=0.;
  #endif
  if(flesh)dye*=mix(vec3(1.,.955,.89),vec3(1.),rooted);
  float slope=dot(n,sunVector),lit;
  vec3 sun;
  if(flesh){
    // Light bleeds a little past the terminator on skin, red the furthest.
    lit=exposureAt(wPos,normalize(n+.24*sunVector),1.);
    #ifndef PLAIN
    if(garment.x==1.&&daylight&&lit>0.&&range<14.){
      vec3 ray=vec3(dot(sunVector,headRight),dot(sunVector,headUp),dot(sunVector,cross(headRight,headUp)));
      float own=faceShade(cloth,ray)*(1.-.8*brim*smoothstep(-.1,.4,ray.y));
      // The jaw stands over the neck, further in front than at the sides.
      float drop=mix(.004,.045,smoothstep(.2,.95,cloth.z/length(cloth.xz)))*max(0.,ray.y)/max(.2,length(ray.xz));
      // Below the ear there is no edge to cast it, only a round corner.
      float front=smoothstep(.1,.8,cloth.z/length(cloth.xz)),edge=mix(.034,.003,front);
      own*=1.-.9*smoothstep(-.004,.004,drop-abs(1.566-cloth.y))*(1.-smoothstep(1.566-edge*.6,1.566+edge*.4,cloth.y));
      lit*=mix(own,1.,smoothstep(9.,14.,range));
    }
    if(garment.x!=1.&&daylight&&lit>0.&&slope>-.22&&range<17.)lit*=mix(ownShade(sunVector),1.,smoothstep(11.,17.,range));
    #endif
    vec3 bleed=vec3(.22,.1,.07);
    sun=lit*.86*pow(max(vec3(0.),(slope+bleed)/(1.+bleed)),vec3(1.2));
    #ifndef PLAIN
    if(garment.x==1.&&garment.z>1.5&&daylight&&slope<.1&&range<9.){
      // The rim of an ear lets the sun through, unless the head is in the way.
      float side=dot(sunVector,headRight)*sign(cloth.x);
      if(side>-.25)sun+=exposureAt(wPos,sunVector,1.)*smoothstep(-.25,.1,side)*smoothstep(.1,-.3,slope)*
        smoothstep(.5,.95,shading.x)*vec3(.62,.15,.07)*(1.-smoothstep(6.,9.,range));
    }
    #endif
    // Asking for the light also sets how sunny the colours are graded.
    sunHit=sunUsed=lit*max(0.,slope);
    sun=mix(sun,vec3(sunHit),rooted);
  }else{
    lit=exposureAt(wPos,n,1.);
    #ifndef PLAIN
    if(daylight&&lit>0.&&slope>0.&&range<17.&&garment.x<35.&&garment.x!=2.&&garment.x!=15.&&garment.x!=16.){
      lit*=mix(ownShade(sunVector),1.,smoothstep(11.,17.,range));
      sunHit=sunUsed=lit*max(0.,slope);
    }
    #endif
    sun=vec3(lit*max(slope,0.));
  }
  vec3 key=daylight?vec3(.56,.64,.745)*shading.x*(.86+.30*n.y)+vec3(.09,.075,.058)*max(0.,-n.y)+sun*vec3(1.02,.87,.61)*(.6+.4*shading.x):
    (vec3(.44,.397,.38)+n.y*.18)*shading.x;
  #ifndef PLAIN
  if(gloss>0.&&daylight){
    float spec=max(0.,dot(n,normalize(sunVector+eye/range)));
    dye+=gloss*lit*pow(spec,garment.x==17.?90.:22.)*vec3(1.,.93,.8);
  }
  // The sky gives hair a dull version of the same shine.
  dye+=shine*(daylight?.2+lit*smoothstep(-.1,.3,slope):.3);
  if(range<${plainRange}.){
    float rim=1.-max(0.,dot(n,eye/range));
    key+=.16*rim*rim*max(.0,n.y+.3)*shading.x;
  }
  #endif
  if(!daylight){
    // Lamps stand overhead. Lit paving and walls send their light back up,
    // so a figure is bright on the side of a lamp and never a silhouette.
    key+=1.5*localLamp(wPos,normalize(n+vec3(0.,.3+.5*max(0.,-n.y),0.)),eye/range,.12)+passingLight(wPos,n);
    if(wPos.x>232.&&wPos.x<278.&&wPos.z>722.&&wPos.z<736.){
      float z=shopCoords(wPos.xz).y;
      float bounce=smoothstep(-3.,.0,z)*(1.-smoothstep(.0,7.,z));
      key+=vec3(.69,.46,.263)*bounce*max(.0,.32-.61*n.z+.24*n.y);
    }
    if(waiting>.5){
     key+=vec3(.47,.523,.547)*(.58+.42*n.y)*smoothstep(.24,1.71,cloth.y);
     if(flesh)key+=vec3(.164,.209,.248)*max(0.,-n.y)*(1.-rooted);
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
  if(flesh){
    if(daylight){
      // Paving and clothes send warm light back up under brow and chin.
      key+=vec3(.15,.105,.07)*(.6-.4*n.y)*(1.-rooted);
      // Without the sun the eye opens up to a face. The light itself jumps where
      // a surface turns away, so the change follows the slope and draws no line.
      key*=mix(mix(1.,open,.75)*(1.-.42*brim)*mix(1.04,.86,lit*smoothstep(-.24,.35,slope)),1.,rooted);
    }else{
      key+=vec3(.162,.143,.126)*(1.-smoothstep(.68,1.33,key.g))*smoothstep(1.51,1.59,cloth.y)*(1.-rooted);
      key*=1.-.42*brim*(1.-rooted);
    }
  }
  if(garment.x==41.)key=vec3(1.);
  gl_FragColor=vec4(airlight(eye,dye*key*(daylight?1.:.91+.18*n.y)),
   coverage);
 }`,
});
  const figure = figureOf(false), plain = figureOf(true);
  const ground = new T.ShaderMaterial({
  defines: { MOVES: 1 },
  uniforms: { ...uniforms, chill },
  transparent: true,
  depthWrite: false,
  ...onGround,
  side: T.DoubleSide, forceSinglePass: true,
  vertexShader: `
 uniform float chill,breathClock;
 flat varying vec2 breath;
 attribute vec4 legs;
 attribute vec3 origin,axisScale;
 attribute vec4 pavement;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 flat varying vec4 load;
 flat varying vec2 bulk;
 void main(){
   foot=origin;
   forward=axisScale.yx;
   size=length(forward);
   vec2 sun=sunThrow()*size;
   vec2 side=vec2(axisScale.x,-axisScale.y)*.078;
   vec2 hip=sun*(${hipHeight}+pavement.z);
   knees.xy=hip+side-${thigh}*(forward*sin(legs.x)+sun*cos(legs.x));
   knees.zw=hip-side-${thigh}*(forward*sin(legs.z)+sun*cos(legs.z));
   ankles.xy=knees.xy-${shin}*(forward*sin(legs.x+legs.y)+sun*cos(legs.x+legs.y));
   ankles.zw=knees.zw-${shin}*(forward*sin(legs.z+legs.w)+sun*cos(legs.z+legs.w));
   vec2 thighAngle=legs.xz;
   vec2 shinAngle=legs.xz+legs.yw;
   vec2 elevation=vec2(${hipHeight}+pavement.z)-${thigh}*cos(thighAngle)-${shin}*cos(shinAngle);
   // Remove the cast shadow displacement from each ankle. The planted
   // sole darkens only its own footprint, independent of sun direction.
   soles=ankles-vec4(sun*elevation.x,sun*elevation.y);
   weight=1.-smoothstep(vec2(.104),vec2(.174),elevation);
   // The card reaches from the feet to the shadow of the head.
   // Turned that way, a long one covers no more ground than it has to.
   vec2 middle=.84*sun,span=vec2(length(middle)+.74,.74),dir=normalize(sun);
   mat2 along=mat2(dir,vec2(-dir.y,dir.x));
   // What stands beside or ahead: a line on the ground, its radius and height.
   bulk=vec2(0.);
   load=vec4(9.);
   breath=vec2(0.);
   if(position.y>1.){
     // A puff leaves the mouth every few seconds, drifts ahead and thins.
     float seed=fract(pavement.w)*37.;
     float age=2.4*fract(breathClock*.27+seed);
     vec3 mouth=origin+vec3(forward.x,0.,forward.y)*(.17+.26*sqrt(age))+vec3(0.,size*(1.58+.07*age),0.);
     breath=vec2(.5*smoothstep(.72,1.1,chill)*pow(max(0.,1.-age),1.5)*smoothstep(0.,.15,age)*
       (1.-smoothstep(12.,20.,distance(cameraPosition,origin))),seed+floor(breathClock*.27+seed));
     if(breath.x<.004||pavement.w>=9.){gl_Position=vec4(2.,2.,2.,1.);return;}
     offset=position.xz;
     gl_Position=projectionMatrix*(viewMatrix*vec4(mouth,1.)+vec4(position.xz*(.045+.13*age),0.,0.));
     return;
   }
   if(pavement.w>.5&&pavement.w<3.5){
     float moving=smoothstep(.02,.2,max(abs(legs.x-legs.z),max(abs(legs.y),abs(legs.w))));
     vec3 line=pavement.w<1.5?vec3(.27,mix(-.1,-.72,moving),mix(-.18,-.95,moving)):
               pavement.w<2.5?vec3(0.,.5,1.1):vec3(.44,-.08,.36);
     bulk=pavement.w<1.5?vec2(.13,.35):pavement.w<2.5?vec2(.27,.65):vec2(.1,.3);
     vec2 across=vec2(axisScale.x,-axisScale.y)*line.x;
     load=vec4(across+forward*line.y,across+forward*line.z);
     vec2 beside=.5*(load.xy+load.zw)-middle;
     span=max(span,abs(beside*along)+.5*abs((load.xy-load.zw)*along)+vec2(bulk.y*length(sun),0.)+bulk.x+.12);
   }
   offset=middle+along*(position.xz*span);
   vec3 surface=foot+vec3(offset.x,position.y+dot(offset,pavement.xy),offset.y);
   gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 flat varying vec2 breath;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 flat varying vec4 load;
 flat varying vec2 bulk;
 ${sunlightGLSL}
 ${lensFade}
 ${crowdFade}
 float capsule(vec2 a,vec2 b,float radius,float blur){
   vec2 ab=b-a;
   float t=clamp(dot(offset-a,ab)/max(.00001,dot(ab,ab)),0.,1.);
   return 1.-smoothstep(radius*size-blur,radius*size+blur,length(offset-a-ab*t));
 }
 void main(){
   if(breath.x>0.){
     vec2 q=offset*3.+breath.y;
     float wisp=.5+.25*sin(q.x+2.*sin(q.y*1.3))+.25*sin(q.y*1.7+1.5*sin(q.x*.9));
     float r=dot(offset,offset);
     gl_FragColor=vec4(daylight?vec3(.86,.89,.93):vec3(.5,.5,.53),
       breath.x*(.45+.9*wisp)*exp(-3.*r)*(1.-smoothstep(.5,1.,r))*lensCoverage(foot));
     return;
   }
   // Keep the original depth interpolation at ground contact. Outside
   // the sole capsules and ambient disc, night shading is fully clear.
   if(!daylight){
     float reach=.235*size+.057;
     vec2 lo=min(vec2(-.541),min(soles.xy,soles.zw)-reach);
     vec2 hi=max(vec2(.541),max(soles.xy,soles.zw)+reach);
     if(bulk.x>0.){lo=min(lo,min(load.xy,load.zw)-.6);hi=max(hi,max(load.xy,load.zw)+.6);}
     if(any(lessThan(offset,lo))||any(greaterThan(offset,hi))){
       gl_FragColor=vec4(0.);
       return;
     }
   }
   vec2 d=sunThrow()*size;
   float ao=.28*(1.-smoothstep(.0,.54,length(offset)));
   // Dark under the shoe and gone a hand's breadth beside it. A wider spot looks
   // like a black streak from a seat, where the ground is seen flat.
   float contact=max(weight.x*capsule(soles.xy-.05*forward,soles.xy+.135*forward,.052,.05),
                     weight.y*capsule(soles.zw-.05*forward,soles.zw+.135*forward,.052,.05));
   if(bulk.x>0.)ao=max(ao,.4*capsule(load.xy,load.zw,bulk.x,.12));
   float shadow=0.;
   if(daylight){
     float upper=max(capsule(.85*d,1.39*d,.239,.088),capsule(1.47*d,1.68*d,.128,.083));
     float lower=max(capsule(.93*d,knees.xy,.116,.06),capsule(.93*d,knees.zw,.116,.06));
     lower=max(lower,max(capsule(knees.xy,ankles.xy,.082,.041),capsule(knees.zw,ankles.zw,.082,.041)));
     if(bulk.x>0.)upper=max(upper,capsule(load.xy+bulk.y*d,load.zw+bulk.y*d,bulk.x,.07));
     shadow=.45*max(upper,lower)*min(1.,sunLight.r)*sunThrown();
     // Only sunlit paving can show it. One comparison tells.
     sunCoarse=true;
     if(shadow>.004)shadow*=exposureAt(foot+vec3(offset.x,.4,offset.y),vec3(0.,1.,0.),1.);
   }
   gl_FragColor=vec4(.023,.037,.058,max(ao+.63*contact,shadow)*pedestrianCoverage(foot.xz)*lensCoverage(foot));
 }`,
});
  return { figure, plain, ground };
}
