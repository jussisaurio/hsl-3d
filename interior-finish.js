import { carriageFinish as railFinish, chartFinishes, rackSlots } from "./domain/carriage-materials.js";
import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { vehicleProfiles } from "./domain/fleet-assets.js";
import { headFinish } from "./domain/head-parts.js";
import { train } from "./domain/train.js";
import { riderDeclare, riderDefines, riderDye, riderMotion, riderShine, riderSurface, riderVaryings, seatUniforms } from "./rider-finish.js";
import { coaches } from "./domain/coach.js";
import { signShader } from "./presentation/vehicle-signs.js";
import { cabDisplay } from "./cab-display.js";
import { cabLighting, cabLightingGLSL } from "./cab-light.js";
import { carriageLighting } from "./carriage-light.js";
import { cabinSway } from "./simulation/cabin-sway.js";
import { roadUniforms } from "./road-light.js";
import { snowCover } from "./snow.js";
import { Quaternion, Vector3 } from "three";

// Everything a passenger sees from their seat. The module arrives with the
// first cabin, so none of it weighs on the opening map. `vehicles.js` keeps
// the shared shell program and leaves named slots for these fragments.
const sign = signShader();
const bakedCarriage = chartFinishes.map((id) => `finish==${id}.`).join("||");
const is = (...names) => names.map((k) => `finish==${coachFinish[k]}.`).join("||");
const glsl = (x) => x.toFixed(6);

const dashboard = cabDisplay();
const sway = cabinSway();

// One reading for the mounted vehicle: its instruments and its straps.
export function instruments(v, path, time, priority, next) {
  sway.update(v, performance.now());
  dashboard.update(v, path, time, priority, next);
}

// A seated rider gives a little to every stop and curve. The head moves by a
// few centimetres and tips by less than a degree. Nobody who asked the system
// for less motion gets any.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const ahead = new Vector3(), right = new Vector3(), tip = new Quaternion();
export function lean(camera, now) {
  const { side, along, shake, heading } = sway.lean;
  if (still.matches || !(side || along || shake)) return;
  // Rails and joints: a slow roll of the body with a fine tremor on top.
  const roll = shake * (0.6 * Math.sin(now * 0.0043) + 0.4 * Math.sin(now * 0.0101 + 2));
  const heave = shake * (Math.sin(now * 0.0127) + 0.5 * Math.sin(now * 0.0311 + 1));
  // In the frame of the vehicle, so a look out of the side window feels a
  // right-hand bend as a pull backwards and not as a tilt.
  const s = Math.sin(heading), c = Math.cos(heading);
  ahead.set(s, 0, -c);
  right.set(c, 0, s);
  camera.position.addScaledVector(right, -0.13 * side + 0.004 * roll).addScaledVector(ahead, -0.16 * along);
  camera.position.y += 0.0011 * heave;
  camera.quaternion.premultiply(tip.setFromAxisAngle(right, 0.045 * along + 0.0003 * heave))
    .premultiply(tip.setFromAxisAngle(ahead, -0.06 * side + 0.0012 * roll));
  camera.updateMatrixWorld();
}

// Glazing and lamps of a coach section, in the frame of the straight body.
function saloonDefines(layout) {
  const { width, pitch, depth, segment, design } = layout;
  return {
    HALF_WIDTH: glsl(width / 2),
    BAY_PITCH: glsl(pitch),
    BAY_PHASE: glsl(((design.bayCount - 1) / 2) % 1),
    CAR_PITCH: glsl(segment),
    CAR_HALF: glsl(depth / 2),
  };
}

// The unit axes of the section under this vertex, so a fragment can turn
// the sun, a street lamp or a mirrored ray into the frame of the cabin.
const varyings = `
 varying vec3 cabinX,cabinZ;
 uniform vec2 sway;
 ${riderVaryings}
 #if defined(CABIN) || defined(GLAZING)
 varying vec4 lampRay;
 uniform sampler2D lampField;
 uniform vec2 lampCorner;
 #endif
 #ifdef CABIN
 varying vec3 room;
 // Light from the window bands, from the ceiling strips and off the walls.
 // It changes over a hand's width, so the corners of each part carry it.
 vec3 saloonField(vec3 p,vec3 n){
   vec2 a=vec2(-HALF_WIDTH-p.x,2.03-p.y),b=vec2(HALF_WIDTH-p.x,a.y);
   float da=dot(a,a),db=dot(b,b);
   float sky=max(0.,.34+.66*dot(n.xy,a)*inversesqrt(da+.01))/(.62+1.25*da)
            +max(0.,.34+.66*dot(n.xy,b)*inversesqrt(db+.01))/(.62+1.25*db);
   vec2 u=vec2(-CEILING_LIGHT.x-p.x,CEILING_LIGHT.y-p.y),w=vec2(CEILING_LIGHT.x-p.x,u.y);
   float lu=inversesqrt(dot(u,u)+.012),lw=inversesqrt(dot(w,w)+.012);
   float strip=max(0.,.2+.8*dot(n.xy,u)*lu)*lu+max(0.,.2+.8*dot(n.xy,w)*lw)*lw;
   // Seats and riders shade the floor and the lower wall.
   float low=smoothstep(.6,1.75,p.y);
   float ao=(.36+.64*low)*(1.-.42*smoothstep(.36,.6,abs(p.x))*(1.-smoothstep(.72,1.12,p.y)));
   return ao*vec3(sky,strip,.3-.1*n.y);
 }
 #endif`;
const motion = `
 ${riderMotion}
 #ifdef CABIN
 if(coat.a==${coachFinish.strap}.){
   // UV.y is the drop below the rail in metres. Neighbours swing apart.
   vec2 swing=(${sign.active}?sway:vec2(0.))+.022*vec2(sin(waveTime*2.3+p.z*5.),cos(waveTime*1.9+p.z*9.));
   p.xz+=uv.y*swing;
   p.y+=.5*uv.y*dot(swing,swing);
 }
 #endif`;
const axes = `
 cabinX=m[0].xyz;cabinZ=m[2].xyz;
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 cabinX=mat3(m)*vec3(joint[0].x,0.,joint[0].y);
 cabinZ=mat3(m)*vec3(joint[1].x,0.,joint[1].y);
 #endif
 #ifdef CABIN
 // The middle ceiling panel spans both strips. Its corners sit right beside
 // them, so read the light nearer to the centre of the panel.
 room=saloonField(normal.y<-.9&&abs(position.x)<.6?vec3(.3*position.x,position.yz):position,normal);
 #endif
 #if defined(CABIN) || defined(GLAZING)
 // The nearest street lamp, seen from this corner of the cabin or the pane.
 lampRay=vec4(0.);
 vec2 st=(wp.xz-lampCorner)/384.;
 if(all(greaterThan(st,vec2(.01)))&&all(lessThan(st,vec2(.99)))){
   vec4 field=textureLod(lampField,st,0.);
   if(field.a>.014){
     vec3 source=field.rgb/field.a;
     vec3 l=vec3((source.x-.5)*36.,max(.4,source.z*128.-10.-wp.y),(source.y-.5)*36.);
     lampRay=vec4(dot(l,cabinX),l.y,dot(l,cabinZ),field.a);
   }
 }
 #endif`;

const shared = `
 varying vec3 cabinX,cabinZ;
 uniform float roadFilm,halt,frost;
 // Backlit pictogram on a moulded cap. The whole part of U picks it.
 vec3 switchCap(vec3 c){
   vec2 q=vec2(fract(mapUV.x)-.5,mapUV.y-.5),a=abs(q);
   float id=floor(mapUV.x),px=length(fwidth(mapUV));
   float d=id<1.?abs(length(q)-.2):id<2.?abs(max(a.x,a.y)-.17):id<3.?max(a.x-.04,a.y-.22):max(a.y-.04,a.x-.22);
   float mark=1.-smoothstep(.035,.05+px,d);
   return c*(.75+.5*smoothstep(.5,.36,max(a.x,a.y)))+mark*(daylight?vec3(.4,.43,.42):vec3(.3,.37,.3));
 }
 // Newsprint: a masthead, a picture and columns of lines too small to read.
 // All of it greys out before the lines alias.
 float newsprint(){
 vec2 q=vec2(mapUV.x,fract(mapUV.y*2.));
 float fine=1.-smoothstep(.25,.7,fwidth(q.y*46.));
 float column=step(abs(fract(q.x*4.)-.5),.455)*step(abs(q.x-.5),.46);
 float line=step(.45,fract(q.y*46.))*step(.12,fract(sin(floor(q.y*46.)*12.9+floor(q.x*4.)*78.2)*437.5)*1.2+.5-fract(q.x*4.)*.6);
 float ink=mix(.4,line,fine)*column*step(q.y,.8)*step(.05,q.y);
 if(mapUV.y>.5){
   vec2 photo=abs(q-vec2(.68,.55))-vec2(.25,.17);
   if(max(photo.x,photo.y)<0.)ink=.45+.35*sin(q.x*19.+2.*sin(q.y*13.));
   ink=max(ink,step(abs(q.y-.9),.045)*step(abs(q.x-.4),.32)*.95);
 }
   return ink;
 }
 vec3 toCabin(vec3 d){return vec3(dot(d,cabinX),d.y,dot(d,cabinZ));}
 // Eyes in the street are used to the dark, and find this room bright. Those
 // of its own passengers are not.
 float seenLit(){
   vec3 seat=local+toCabin(V);
   return ${sign.active}&&abs(seat.x)<1.5&&abs(seat.y-1.9)<.95?0.:litWithin();
 }
 vec3 hash3(vec2 p){
   return fract(sin(vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))))*43758.5453);
 }
 // Follow a ray out of the cabin. One where it leaves through a pane and
 // zero where it meets a wall, a window post or the roof.
 float opening(vec3 p,vec3 d,float soft){
   float s=d.x<0.?-1.:1.;
   #ifdef EMU
   float t=(1.59-s*p.x)/max(.001,abs(d.x));
   vec2 q=vec2(p.z,p.y)+vec2(d.z,d.y)*t;
   float b=soft+.006*t;
   return smoothstep(1.62-b,1.66+b,q.y)*(1.-smoothstep(2.71-b,2.75+b,q.y));
   #elif defined(HALF_WIDTH)
   float t=(HALF_WIDTH-s*p.x)/max(.001,abs(d.x));
   float ahead=(p.z-(CAB_NOSE)-.12)/max(.001,-d.z);
   if(ahead<t){
     vec2 screen=p.xy+d.xy*ahead;
     float b=soft+.006*ahead;
     return step(p.z,CAB_NOSE+1.3)*smoothstep(1.34-b,1.38+b,screen.y)*(1.-smoothstep(2.6-b,2.64+b,screen.y))
       *(1.-smoothstep(1.06-b,1.1+b,abs(screen.x)));
   }
   vec2 q=vec2(p.z,p.y)+vec2(d.z,d.y)*t;
   float b=soft+.006*t;
   #ifdef ARTICULATED
   float along=q.x-CAR_PITCH*floor(q.x/CAR_PITCH+.5);
   #else
   float along=q.x;
   #endif
   float post=abs(fract(along/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
   return smoothstep(1.38-b,1.41+b,q.y)*(1.-smoothstep(2.6-b,2.64+b,q.y))
     *smoothstep(.05-b,.06+b,post)*(1.-smoothstep(CAR_HALF-.27-b,CAR_HALF-.25+b,abs(along)));
   #else
   return 0.;
   #endif
 }
 // Warm patches from the street lamps outside. They sweep the seats as
 // the vehicle passes each pole, because the field is fixed to the street.
 vec3 lampSweep(vec3 world,vec3 p,vec3 n){
   vec2 st=(world.xz-lampCorner)/384.;
   if(any(lessThan(st,vec2(.01)))||any(greaterThan(st,vec2(.99))))return vec3(0.);
   vec4 field=textureLod(lampField,st,0.);
   if(field.a<.014)return vec3(0.);
   vec3 source=field.rgb/field.a;
   vec3 l=normalize(toCabin(vec3((source.x-.5)*36.,max(.4,source.z*128.-10.-world.y),(source.y-.5)*36.)));
   return field.a*vec3(1.,.66,.34)*opening(p,l,.09)*(.22+max(0.,dot(n,l)));
 }`;

// Lighting shared by every coach fitting. Sky through both window bands,
// two ceiling strips, sun through the actual panes and lamps at night.
const saloon = `
 ${cabLightingGLSL}
 const float stripX=CEILING_LIGHT.x, stripY=CEILING_LIGHT.y;
 varying vec3 room;
 varying vec4 lampRay;
 vec3 saloonLight(vec3 p,vec3 n,float key){
   float lamps=room.y*.3+room.z*.72,seen=seenLit();
   if(daylight){
     // A little under the street, as it is to eyes used to the daylight.
     vec3 light=vec3(.63,.72,.835)*skyLight*(.78*room.x+room.z)+vec3(.09,.081,.067)*room.y+2.6*seen*lamps*saloonLamp;
     return key>.001?light+vec3(1.9,1.68,1.36)*sunLight*key*opening(p,toCabin(sunVector),.004):light;
   }
   vec3 light=vec3(1.,.83,.62)*lamps*(1.+2.2*seen);
   // Patches of lamplight sweep the seats with every pole outside.
   if(lampRay.w>.014){
     vec3 l=normalize(lampRay.xyz);
     light+=lampRay.w*vec3(2.3,1.52,.78)*opening(p,l,.09)*(.22+max(0.,dot(n,l)));
   }
   return light;
 }
 // Long highlight of the two strips on anything glossy.
 float stripShine(vec3 p,vec3 r,float sharp){
   vec2 u=vec2(-stripX-p.x,stripY-p.y),w=vec2(stripX-p.x,u.y);
   vec2 a=max(vec2(0.),vec2(dot(r.xy,u),dot(r.xy,w)));
   float reach=dot(r.xy,r.xy);
   // Squared cosines save the square roots. Halve the exponent to match.
   a=pow(a*a/(max(1.e-5,reach)*vec2(dot(u,u),dot(w,w))+1.e-6),vec2(.5*sharp));
   return (a.x+a.y)*smoothstep(.01,.25,reach);
 }
 // What a polished surface mirrors: bright panes, lamps or a dim cabin.
 vec3 cabinMirror(vec3 p,vec3 r,float sharp){
   vec3 out_=daylight?vec3(.82,.93,1.08)*skyLight*smoothstep(-.35,.3,r.y):vec3(.05,.06,.1);
   vec3 room=daylight?vec3(.2,.22,.24)*skyLight:vec3(.17,.14,.105);
   return mix(room,out_,opening(p,r,.05))+vec3(1.,.87,.66)*stripShine(p,r,sharp)*(daylight?.5:1.25);
 }
 #ifdef ARTICULATED
 const vec3 threadA=vec3(.24,.42,.09),threadB=vec3(.5,.46,.32),cardInk=vec3(.0,.24,.13);
 #else
 const vec3 threadA=vec3(.14,.36,.62),threadB=vec3(.62,.25,.07),cardInk=vec3(.0,.16,.42);
 #endif
 // Woven moquette: short coloured dashes at four angles over a ribbed
 // pile. Both layers fade before they get finer than the pixel grid.
 vec3 moquette(vec2 q,vec3 base){
   vec2 g=q*61.;
   float aa=length(fwidth(g));
   // Broad soft blocks a hand wide, which also carry the pattern far away.
   vec2 block=sin(q*vec2(41.,37.)+1.3*sin(q.yx*19.));
   base*=1.+.2*smoothstep(-.25,.25,block.x*block.y)-.1;
   if(aa<1.5){
     vec2 id=floor(g),f=fract(g)-.5;
     vec3 h=hash3(id);
     float a=floor(h.x*4.)*.7854,c=cos(a),s=sin(a);
     vec2 d=abs(vec2(c*f.x+s*f.y,c*f.y-s*f.x)-vec2(0.,.12*(h.z-.5)));
     float dash=(1.-smoothstep(.075-.4*aa,.085+.5*aa,d.y))*(1.-smoothstep(.29-.4*aa,.3+.5*aa,d.x));
     base=mix(base,h.y<.42?threadA:h.y<.6?threadB:base*2.4,dash*step(.5,h.z)*(.35+.45*h.x)*(1.-smoothstep(.6,1.5,aa)));
     vec2 yarn=q*vec2(930.,1150.);
     float fine=1.-smoothstep(.7,2.4,length(fwidth(yarn)));
     base*=1.+fine*(.2*sin(yarn.x)*sin(yarn.y)+.1*sin(yarn.x*.31+7.*h.y));
   }
   return base;
 }`;

const cabinLight = `
   ${riderSurface}
   // The driver's camera sits inside their own jacket. From there only the
   // forearms are in view, cut straight at the elbow.
   if((finish==${vehicleFinish.matte}.||finish==${coachFinish.sleeve}.)&&length(V)<.75
     &&(local.z>DRIVER_Z-.14||abs(local.x-DRIVER_PIVOT.x)<.125))discard;
   vec3 cn=normalize(coachNormal);
   vec3 rl=toCabin(r);
   float nail=0.;
   if(finish==${coachFinish.hand}.){
     // U runs across the part and V along it. A palm starts at two.
     float across=mapUV.x*2.-1.,t=mapUV.y;
     if(t<1.01){
       // Two creased joints, a flushed tip and a nail set into it.
       float mid=(t-.43)*30.,far=(t-.72)*38.;
       float crease=(.55+.45*cos(mid*7.))*exp(-mid*mid)+.7*(.5+.5*cos(far*7.))*exp(-far*far);
       albedo*=mix(vec3(1.),vec3(1.07,.83,.8),.75*exp(-mid*mid*.12)+.7*smoothstep(.72,.95,t));
       albedo*=1.-.2*crease;
       vec2 q=vec2(across/.7,(t-.905)/.068);
       float d=dot(q*q,q*q),aa=fwidth(d)+.05;
       nail=1.-smoothstep(1.-aa,1.+aa,d);
       float rim=nail*smoothstep(.35,1.,d);
       albedo=mix(albedo,mix(albedo,vec3(.62,.42,.37),.55),nail)*(1.-.28*rim);
       albedo=mix(albedo,vec3(.68,.6,.53),nail*smoothstep(.55,.8,q.y)*.7);
     }else{
       // Tendons fan out to the knuckles, with a little shade between them.
       float k=smoothstep(2.35,2.95,t),lane=across*2.35;
       float ridge=cos(6.2832*lane)*k;
       albedo*=(1.+.07*ridge)*mix(vec3(1.),vec3(1.05,.88,.85),k*.7);
     }
     // Fine pores break up the highlight on the back of the hand.
     vec2 pore=local.xz*1700.+local.y*900.;
     albedo*=1.+.045*sin(pore.x)*sin(pore.y)*(1.-smoothstep(.7,2.4,length(fwidth(pore))));
   }
   vec3 fill=saloonLight(local,cn,key);
   c=albedo*fill;
   if(finish==${headFinish.skin}.||finish==${headFinish.ear}.||finish==${coachFinish.hand}.)
     c*=vec3(1.1,1.05,1.);
   c=insideLight(c,albedo,local,n,v,key,finish);
   if(finish==${coachFinish.hand}.){
     // The portrait grade is too warm for bare skin this close.
     c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,vec3(.74,.76,.8));
     // Oily sheen towards the sky, tighter on the nails. Light bleeds red
     // around the thin edge of a finger.
     float gloss=pow(max(0.,rl.y),mix(5.,26.,nail))*smoothstep(.15,-.5,rl.z);
     c+=(daylight?vec3(.75,.85,.95)*skyLight:vec3(.1,.1,.12))*gloss*mix(.045,.2,nail);
     float edge=1.-abs(dot(v,n));
     c+=albedo*vec3(.13,.028,.012)*edge*edge*(daylight?1.:.25);
   }`;

const cabinFinish = `
   ${riderShine}
   if(finish==${coachFinish.diffuser}.){
     // A prismatic cover, brightest along the tube behind it.
     float tube=1.-smoothstep(.1,.52,abs(mapUV.x-.5));
     c=albedo*(daylight?1.05:1.5)*(.82+.3*tube);
     if(riding&&${sign.active}&&h<2.1&&coachNormal.z>.71){
       #ifdef ARTICULATED
       float band=abs(local.x)<.21?2.:local.x>0.?1.:0.;
       #else
       float band=local.x>.44?2.:0.;
       #endif
       vec2 q=vec2(mapUV.x,(2.-band+mapUV.y)/3.);
       vec3 lcd=texture2D(instruments,q).rgb;
       c=lcd*lcd*(daylight?1.06:.86)+vec3(.003,.008,.012);
       c+=.05*cabinMirror(local,rl,30.)*(.4+fres);
     }
   }else if(${is("grip", "pole")}){
     // Brushed steel mirrors the room along its length. Powder coat keeps
     // its own colour under a thin clear film.
     bool steel=finish==${coachFinish.grip}.;
     vec3 mirror=cabinMirror(local,rl,steel?26.:44.);
     // Rails face a dark floor and bright glass, which gives them contrast.
     float brush=.45+.55*smoothstep(-.35,.5,rl.y);
     c=steel?albedo*(.3*fill+.95*mirror)*brush+.2*fres*mirror
            :c+mirror*(.07+.6*fres);
   }else if(${is("ceiling")}){
     // Panels between the strips, with ventilation slots and shadow gaps.
     float z=local.z*.78,x=abs(local.x);
     float seam=abs(fract(z)-.5)/.78,aa=fwidth(local.z);
     float gap=1.-smoothstep(.0025,.004+aa,seam);
     float edge=x<.62?1.-smoothstep(.003,.006+fwidth(x),abs(x-.36)):0.;
     vec2 slot=vec2(fract(local.z*64.)-.5,(x-.44)*9.);
     float vent=x<.62&&abs(fract(z*.5)-.5)<.17?step(abs(slot.x),.24)*step(abs(slot.y),.38)*(1.-smoothstep(.25,.7,fwidth(local.z*64.))):0.;
     float near=exp(-7.*abs(x-stripX));
     c+=albedo*near*(daylight?vec3(.16,.145,.12):vec3(.5,.41,.29));
     c*=1.-.55*max(gap,edge)-.6*vent;
   }else if(${is("floor")}){
     // Years of boots: paler tracks along the aisle, scuffs and winter grit.
     float worn_=sin(local.x*5.3+1.9*sin(local.z*2.1))*sin(local.z*3.1+2.3*sin(local.x*3.7));
     float walked=1.-smoothstep(.12,.34,abs(local.x));
     c*=.93+.09*worn_+.06*walked;
     vec2 smear=vec2(local.x*7.+3.*sin(local.z*.9),local.z*2.3);
     vec3 mark=hash3(floor(smear));
     vec2 at=fract(smear)-.5;
     c*=1.-.3*step(.72,mark.x)*(1.-smoothstep(.01,.03+fwidth(smear.x),abs(at.x+.25*(mark.y-.5)-.35*at.y*(mark.z-.5))))*(1.-smoothstep(.1,.42,abs(at.y)));
     // Speckled safety vinyl, polished along the aisle and wet by the doors.
     vec2 g=local.xz*105.;
     float aa=length(fwidth(g));
     vec3 chip=hash3(floor(g));
     c*=1.+(1.-smoothstep(.5,1.6,aa))*(chip.x>.83?1.1*chip.y:-.2*chip.z);
     float x=abs(local.x);
     float rib=abs(fract(local.x*31.)-.5);
     c*=1.-.32*(1.-smoothstep(.3,.6,fwidth(local.x*31.)))*(1.-smoothstep(.07,.13,rib))*(1.-smoothstep(.3,.36,x));
     float gloss=.05+.5*fres;
     float wet=max(roadFilm,.8*frost);
     if(wet>.02){
       // Trodden in from the street: a damp film along the aisle, puddles in
       // the hollows and grey slush by the doors when there is snow.
       float well=max(1.-smoothstep(.25,.5,x),smoothstep(.45,.7,-local.x)*.8);
       float blot=sin(local.x*9.+2.1*sin(local.z*3.7))*sin(local.z*5.3+1.7*sin(local.x*6.1))+.35*sin(local.z*17.+3.*sin(local.x*13.));
       // Broad soft edges. A wet floor changes in shine far more than in colour.
       float pool=smoothstep(-.1,1.,blot)*well*wet;
       c*=1.-.14*wet*well-.13*pool;
       gloss+=wet*well*(.04+.3*fres)+pool*(.05+.4*fres);
       float slush=frost*well*smoothstep(.75,.95,blot+.5*chip.z);
       c=mix(c,fill*vec3(.5,.52,.55),.6*slush);
     }
     c+=gloss*cabinMirror(local,normalize(rl+vec3(0.,0.,.02*(chip.x-.5))),20.);
   }else if(${is("poster")}){
     // Illustrative line map. Coloured routes, interchange dots, a header.
     vec2 q=mapUV*vec2(1.5,1.);
     float px=length(fwidth(q));
     c=vec3(.84,.85,.82);
     c=mix(c,cardInk,smoothstep(.86-px,.86,q.y));
     vec3 inks[4]=vec3[4](vec3(.0,.35,.18),vec3(.02,.24,.62),vec3(.78,.2,.05),vec3(.45,.06,.35));
     for(int i=0;i<4;i++){
       float k=float(i);
       float y=.16+.17*k+.1*clamp((q.x-.35-.13*k)*4.,-1.,1.)*(k>1.5?-1.:1.);
       float d=abs(q.y-y);
       c=mix(inks[i],c,smoothstep(.011,.013+px,d));
       vec2 stop_=vec2((fract(q.x*7.+.3*k)-.5)/7.,q.y-y);
       c=mix(vec3(.93),c,smoothstep(.009,.011+px,length(stop_)));
     }
     float frame=min(min(mapUV.x,1.-mapUV.x)*1.5,min(mapUV.y,1.-mapUV.y));
     c*=smoothstep(.0,.03,frame)*fill;
     c+=.05*cabinMirror(local,rl,60.)*(.5+4.*fres);
   }else if(${is("paper")}){
     c*=1.-.62*newsprint();
   }else if(${is("screen")}){
     vec2 q=vec2(mapUV.x,(1.+mapUV.y)/3.);
     c=riding&&${sign.active}?pow(texture2D(instruments,q).rgb,vec3(2.))*(daylight?1.5:1.15):vec3(.004,.012,.018);
     c+=.06*cabinMirror(local,rl,60.)*(.4+3.*fres);
   }else if(${is("signal")}){
     // Stop request: a yellow cap in a red housing. A lit ring at night.
     vec2 q=mapUV-.5;
     float d=length(q),px=fwidth(d);
     float face=step(.5,abs(cn.z));
     vec3 cap=mix(vec3(.8,.52,.05),vec3(.25,.03,.02),smoothstep(.1+px,.1,max(abs(q.x)*.45,abs(q.y)*1.9)));
     c=mix(c,cap*fill,face*(1.-smoothstep(.3-px,.3,d)));
     // The whole cap lights once the vehicle brakes for its stop.
     bool lit=${sign.active}&&halt>.5;
     c+=face*(daylight?.2:.8)*(lit?2.6:1.)*vec3(1.,.13,.04)*(1.-smoothstep(.0,.04+px,abs(d-.36)));
     if(lit)c+=face*vec3(.75,.16,.05)*(1.-smoothstep(.1,.42,d));
     c+=.05*stripShine(local,rl,20.);
   }else if(${is("strap")}){
     float web=sin(mapUV.y*1450.)*(1.-smoothstep(.001,.004,fwidth(mapUV.y)));
     float hem=1.-smoothstep(.0,.1,min(mapUV.x,1.-mapUV.x)-.05);
     c*=1.+.22*web-.3*hem;
     c+=.05*stripShine(local,rl,9.);
   }else if(${is("gloss")}){
     c=c*.35+(.045+.7*fres)*cabinMirror(local,rl,70.);
   }else if(${is("key")}){
     if(coachNormal.y>.3||coachNormal.z>.5)c=switchCap(c);
     c+=.06*stripShine(local,rl,12.);
   }else if(${is("dash", "hide")}){
     // Leather-grain skin over foam, with a broad sheen from the screen.
     vec2 g=(abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*1500.;
     float aa=length(fwidth(g));
     float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6));
     c*=1.+.14*grain*(1.-smoothstep(.8,2.6,aa));
     float sheen=pow(1.-abs(dot(v,n)),3.);
     c+=vec3(.05,.058,.066)*(daylight?skyLight:vec3(.1))*(.4*sheen+.5*smoothstep(.55,1.,cn.y))*(1.+.3*grain*(1.-smoothstep(.8,2.6,aa)));
     c+=(daylight?.045:.02)*stripShine(local,rl,8.);
     if(finish==${coachFinish.hide}.){
       // Saddle stitch along the inside of the rim.
       float dash=smoothstep(.2,.35,abs(fract(mapUV.x*88.)-.5));
       c+=fill*.34*dash*(1.-smoothstep(.012,.02+fwidth(mapUV.y),abs(mapUV.y-.5)));
     }
   }else if(${is("pad", "upholstery")}){
     vec2 q=abs(cn.x)>.72?local.zy:vec2(local.x,abs(cn.y)>.62?local.z:local.y);
     vec3 cloth=moquette(q,albedo);
     // Velvet scatters towards grazing angles and loses the head-on sheen.
     float rim=1.-abs(dot(v,n));
     c*=cloth/max(albedo,vec3(.004));
     c*=.84+.3*rim*rim;
     if(finish==${coachFinish.upholstery}.){
       vec2 e=min(mapUV,1.-mapUV)*vec2(.43,.5);
       float d=min(e.x,e.y),aa=max(.0008,fwidth(d));
       // Piped border and a line of stitches just inside it.
       float pipe=1.-smoothstep(.006,.006+aa,d);
       float seam=1.-smoothstep(.0012,.0014+aa,abs(d-.0095));
       c=mix(c,fill*albedo*.55+.05*stripShine(local,rl,6.),pipe*.85);
       c*=1.-.55*seam*min(1.,.003/aa);
     }
   }else if(${is("moulding", "seatback")}){
     float px=length(fwidth(local));
     // Rolled edges and grain are a millimetre or two. Skip each beyond the
     // distance where a pixel covers it.
     if(px<.011){
       // UV derivatives convert each face to metres without another
       // attribute. Keep the 2 mm rolled edges stable at grazing angles.
       vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
       float det=abs(du.x*dv.y-du.y*dv.x);
       vec3 dx=dFdx(local), dy=dFdy(local);
       vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
       vec2 edge=min(mapUV,1.-mapUV)*size;
       float d=min(edge.x,edge.y);
       if(d<.012){
         float aa=max(.0006,.6*px);
         float bevel=min(1.,.0022/aa)*(1.-smoothstep(.0022-aa,.0022+aa,d))*smoothstep(.011,.007,px);
         c+=fill*(.05+.12*albedo)*bevel*((edge.y<edge.x ? mapUV.y : .39)-.15);
       }
     }
     // Spark-eroded texture on moulded plastic, with a soft lamp sheen.
     if(px<.00139){
       vec2 g=floor((abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*720.);
       c*=1.+(1.-smoothstep(.35,1.,px*720.))*.13*(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-.5);
     }
     if(finish==${coachFinish.seatback}.&&abs(cn.x)<.6){
       // A recessed panel in the shell, a kick plate and the scuffs of knees.
       vec2 q=vec2(abs(mapUV.x-.5)*.422,mapUV.y*.715);
       vec2 in_=vec2(.165,.27)-abs(vec2(q.x,q.y-.37));
       float d=min(in_.x,in_.y),aa=max(.0012,fwidth(d));
       c*=1.-.34*(1.-smoothstep(.0015,.0015+aa,abs(d)))-.05*smoothstep(0.,aa,d);
       float rub=sin(local.x*47.+3.*sin(local.y*31.))*sin(local.y*23.+2.*sin(local.x*61.));
       c*=1.-.1*smoothstep(.2,.9,rub)*smoothstep(.5,.2,q.y);
       c*=1.-.3*smoothstep(.09,.085,q.y);
     }
     // The largest surface of all, so it mirrors the lamps without tracing panes.
     c+=(.02+.2*fres)*((daylight?.4*skyLight:vec3(.12))+(daylight?.5:1.25)*vec3(1.,.87,.66)*stripShine(local,rl,9.));
   }`;

const carriageLight = `
   ${riderSurface}
   vec3 p=local;
   float x=abs(p.x);
   float ceiling=1.-smoothstep(.0,1.63,x);
   float edge=1.-smoothstep(1.18,1.53,x);
   float up=smoothstep(.86,2.88,h);
   float panel=abs(fract(p.z/1.69)-.5);
   vec3 cn=vec3(dot(n,cabinX),n.y,dot(n,cabinZ));
   vec3 rl=toCabin(r);
   float warmth=(.44+.33*up+.14*n.y+.18*ceiling)*(1.-.16*smoothstep(.36,.5,panel)*up);
   float shadow=1.-.28*smoothstep(1.21,1.48,x);
   shadow*=1.-.27*exp(-abs(h-2.67)*7.)*smoothstep(.97,1.37,x);
   shadow*=1.-.32*exp(-abs(h-1.58)*12.)*smoothstep(1.24,1.48,x);
   vec3 indirect=mix(vec3(.24,.275,.34),vec3(.44,.49,.59),edge);
   float seen=seenLit();
   vec3 lit=vec3(1.,.817,.614)*warmth*((daylight?.54:1.)+1.3*seen)+indirect*(daylight?.9*skyLight:vec3(.34));
   // Ray-traced visibility is stored in the undeformed carriage frame.
   // Preserve the dynamic solar patch, passengers and emissive fittings.
   bool baked=litCarriage&&(${bakedCarriage});
   if(baked){
     vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
     vec3 skylight=energy.x*vec3(.89,1.04,1.27);
     vec3 lamp=energy.y*vec3(1.,.844,.677);
     lit=daylight?1.31*skylight*skyLight+(.47+2.4*seen)*lamp:(1.55+1.6*seen)*lamp+.12*skylight;
     shadow=.95+.05*shadow;
   }
   vec3 surface=albedo;
   vec3 coat_=vec3(0.);
   // The centre lamp is one long line above the aisle.
   vec2 lampAxis=normalize(vec2(-p.x,2.947-h)+.0001);
   float lampLine=max(0.,dot(rl.xy,lampAxis));
   vec3 pane=daylight?vec3(.8,.92,1.08)*skyLight*smoothstep(-.35,.3,rl.y):vec3(.04,.05,.09);
   if(finish==${railFinish.floor}.){
     // Speckled linoleum. The lamp and the panes stretch into it.
     vec2 g=p.xz*95.;
     vec3 chip=hash3(floor(g));
     surface*=1.+(1.-smoothstep(.5,1.6,length(fwidth(g))))*(chip.x>.82?.7*chip.y:-.12*chip.z);
     float aisle=1.-smoothstep(.18,.37,abs(p.x-.235));
     if(!baked){
       surface*=.43+.58*aisle;
       shadow*=.53+.47*aisle;
     }
     coat_=(.05+.55*fres)*(pane*opening(p,rl,.12)+vec3(1.,.82,.6)*pow(lampLine,30.)*2.2);
   }
   if(finish==${railFinish.upholstery}.){
     // Seat pitch is 47 cm in both banks. Bolsters turn away at each side
     // and channels run across the backrest, like a real sewn cover.
     float across=(p.x+(p.x<.18?.29:-.755))/.47+.5;
     float centre=abs(fract(across)-.5);
     vec2 q=vec2(p.x,abs(cn.y)>.62?p.z:h);
     vec2 g=vec2(q.x+q.y,q.x-q.y)*74.;
     float aa=length(fwidth(g));
     vec2 f=abs(fract(g)-.5);
     vec3 seed=hash3(floor(g));
     float check=smoothstep(.36-aa,.36+aa,max(f.x,f.y));
     surface*=1.+(1.-smoothstep(.4,1.2,aa))*(.34*(seed.x-.45)-.3*check);
     surface=mix(surface,vec3(.42,.055,.1),(1.-smoothstep(.2,.7,aa))*step(.9,seed.y)*(1.-check)*.75);
     vec2 yarn=q*1050.;
     surface*=1.+.16*sin(yarn.x)*sin(yarn.y)*(1.-smoothstep(.7,2.4,length(fwidth(yarn))));
     if(!baked)surface*=.65+.35*smoothstep(1.28,1.62,h);
     float bolster=smoothstep(.27,.36,centre);
     float seam=1.-smoothstep(.004,.007+fwidth(across),abs(centre-.335));
     surface*=1.-.45*seam;
     shadow*=1.-.36*smoothstep(.41,.5,centre)+.1*bolster*(1.-smoothstep(.4,.46,centre));
     shadow*=1.-.44*exp(-15.*abs(h-1.809))*(1.-smoothstep(.28,.37,centre));
     surface*=.88+.4*pow(1.-abs(dot(v,n)),2.);
   }
   if(finish==${railFinish.headrest}.){
     // Dyed leather. Grain, a double row of stitches and a soft lamp sheen.
     float centre=abs(fract((p.x+(p.x<.18?.29:-.755))/.47+.5)-.5)*.47;
     vec2 g=(abs(cn.y)>.6?p.xz:abs(cn.x)>.6?p.zy:p.xy)*610.;
     float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
     surface*=1.+.16*grain;
     float px=fwidth(centre);
     float row=1.-smoothstep(.0009,.0011+px,abs(centre-.138));
     surface=mix(surface,vec3(.55,.36,.33),row*step(.6,abs(cn.z))*step(.35,fract(h*130.))*min(1.,.0018/max(px,.0002)));
     coat_=vec3(1.,.85,.66)*(.1*pow(lampLine,9.)+.2*pow(lampLine,60.))*(1.+.5*grain)+pane*.1*opening(p,rl,.15)*(.3+fres);
     coat_+=vec3(.039,.022,.018)*(1.-smoothstep(.0,.053,abs(h-2.059)));
   }
   if(finish==${railFinish.paper}.)surface*=1.-.62*newsprint();
   if(finish==${railFinish.threshold}.){
     vec2 grid=p.xz*48.;
     float d=length(fract(grid)-.5);
     float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
     surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
   }
   if(finish==${railFinish.partition}.){
     vec2 q=vec2(x-1.189,h-2.32);
     float seam=max(abs(q.x)-.172,abs(q.y)-.281);
     surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
     float latch=length(vec2(q.x-.128,q.y));
     surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
     surface*=.7+.3*smoothstep(.637,.74,x);
     coat_=.035*pane*opening(p,rl,.2);
   }
   if(finish==${railFinish.metal}.){
     // Satin steel picks up the panes, the lamp line and a dark floor.
     float brush=1.+.06*sin(p.z*4200.+h*700.)*(1.-smoothstep(.0003,.0012,length(fwidth(p))));
     vec3 room=daylight?vec3(.3,.32,.35)*skyLight:vec3(.3,.25,.19);
     lit=lit*.22+brush*(mix(room*(.55+.6*max(0.,rl.y)),pane,opening(p,rl,.08))+vec3(1.,.85,.64)*pow(lampLine,34.)*1.5);
     coat_=vec3(.12,.109,.105)*fres;
   }
   if(finish==${railFinish.passenger}.||finish==${headFinish.skin}.||finish==${headFinish.hair}.){
     shadow*=.76+.24*n.y+.13*abs(dot(n,v));
     shadow*=.6+.4*smoothstep(1.3,1.81,h);
   }
   if(finish==${railFinish.grille}.){
     float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
     surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
   }
   if(finish==${railFinish.rack}.){
     // A grid of round rods over two runners. Gaps close with distance
     // before they turn to noise.
     float u=p.z*${rackSlots.frequency.toFixed(6)},wide=fwidth(u);
     float gap=${rackSlots.halfGap}*(1.-smoothstep(.22,.6,wide));
     float off=abs(fract(u)-.5);
     float runner=min(abs(x-1.13),abs(x-1.33));
     if(off<gap&&runner>.006&&x<${rackSlots.edge})discard;
     float turn=runner<.006&&off<gap?runner/.006:clamp((.5-off)/(.5-gap),0.,1.);
     float round_=sqrt(max(0.,1.-turn*turn));
     surface*=mix(.42+.62*round_,.5,smoothstep(.22,.6,wide));
     coat_=(daylight?vec3(.3,.33,.37)*skyLight:vec3(.3,.25,.19))*pow(round_,9.)*(1.-smoothstep(.2,.5,wide))*.6;
   }
   if(finish==${railFinish.bellows}.)surface*=.78+.22*cos(p.z*56.);
   if(daylight){
     // Ray to the sun meets the side glazing or the solid roof.
     float rise=(1.59+sign(roofCast.x)*p.x)/max(.001,abs(roofCast.x));
     float stanchion=abs(fract((p.z-roofCast.y*rise+.29)/2.055+.5)-.5);
     float sun=key>.001?key*opening(p,toCabin(sunVector),.004)*smoothstep(.027,.058,stanchion):0.;
     lit+=vec3(.89,.99,1.21)*skyLight*.12*smoothstep(.32,1.5,x)+vec3(2.5,2.24,1.85)*sunLight*sun;
   }else lit+=2.1*lampSweep(cameraPosition-V,p,cn);
   c=surface*lit*shadow+coat_;`;

const carriageFinish = `
   ${riderShine}
   if(finish==${railFinish.lamp}.){
     float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
     c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
   }
   if(finish==${railFinish.monitor}.){
     vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
     vec3 screen=texture2D(instruments,q).rgb;
     c=${sign.active} && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
     c+=.02*fres+.05*pane*opening(p,rl,.03);
   }
   if(finish>=${railFinish.desk}.&&finish<=${railFinish.toggle}.){
     // The desk belongs to the driver's camera. Nobody else sees it.
     if(!riding||!${sign.active}||length(V)>3.2)discard;
     vec2 g=(abs(cn.y)>.6?p.xz:p.xy)*1500.;
     float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
     float up=.5+.5*cn.y,rim=pow(1.-abs(dot(v,n)),3.);
     vec3 sky=daylight?vec3(.62,.74,.9)*skyLight:vec3(.13,.145,.185);
     c=albedo*(sky*(.35+.75*up)+(daylight?vec3(1.,.87,.68)*key*.8:vec3(0.)))*(1.+.13*grain);
     c+=sky*(daylight?1.:.5)*(.035*rim+.03*smoothstep(.55,1.,cn.y)*(1.+.3*grain));
     if(finish==${railFinish.toggle}.)c=switchCap(c);
     if(finish==${railFinish.gauge}.){
       vec3 lcd=texture2D(instruments,mapUV).rgb;
       c=lcd*lcd*(daylight?.8:.36)+.03*sky;
     }
   }
   if(finish==${railFinish.destination}.)c=${sign.active}?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);`;

// Water on the outside of a pane. Beads of every size cling in uneven
// patches and join where they touch. A few heavy drops creep down and wipe a
// path. Returns the slope of the surface and its coverage.
const water = `
 vec3 beads(vec2 q,float px,float amount,float cut){
   vec2 id=floor(q),f=fract(q)-.5;
   vec3 h=hash3(id);
   // Patches a hand wide hold more water than their surroundings.
   float patch_=.5+.5*sin(id.x*cut+2.*sin(id.y*cut*.7))*sin(id.y*cut*1.3+1.7*sin(id.x*cut*.6));
   float live=step(h.z,(.2+.75*amount)*(.25+.95*patch_));
   if(live<.5)return vec3(0.);
   vec3 k=hash3(id+31.);
   // A main drop and a smaller one. Their fields add up, so close
   // neighbours flow together into one odd shape.
   vec2 a=f-(h.xy-.5)*.42,b=a-(k.xy-.5)*.5;
   a+=.035*sin(a.yx*17.+h.xy*6.);
   a.y*=a.y>0.?.82:1.12;
   float r=.09+.23*k.z*k.z,s=r*(.4+.45*h.x);
   float u=max(0.,1.-dot(a,a)/(r*r)),w=max(0.,1.-dot(b,b)/(s*s));
   float body=u+w,soft=min(1.,px/r);
   return vec3((u*a/r+w*b/s)/max(.02,body),smoothstep(.02,.1+soft,body))*(1.-smoothstep(.45,1.1,soft));
 }
 vec4 waterDrops(vec2 g,float px,float amount){
   float streak=0.;
   vec3 drop=beads(g*vec2(118.,109.)+3.7,px*114.,amount,.31);
   drop.z*=.7;
   vec3 large=beads(mat2(.96,-.28,.28,.96)*g*33.,px*33.,amount*.8,.67);
   drop=mix(drop,large,step(.02,large.z));
   vec2 lane=g*vec2(8.5,2.1);
   vec3 s=hash3(vec2(floor(lane.x),7.));
   // Creep, hang on for a moment, then let go. Never upwards.
   float t=waveTime*(.05+.17*s.x)+s.y*9.;
   float fall=t+.13*sin(6.2832*t);
   vec3 e=hash3(vec2(floor(lane.x),floor(lane.y+fall)));
   float live=step(e.y,.2+.7*amount);
   if(live>.5){
     float bend=.16*sin(g.y*7.+s.z*6.)+.07*sin(g.y*23.+s.x*9.);
     vec2 m=vec2(fract(lane.x)-.5-bend-.3*(s.z-.5),fract(lane.y+fall)-.14-.2*e.x)/vec2(8.5,2.1);
     float r=.003+.0028*e.z*e.z;
     vec2 q=vec2(m.x,m.y*(m.y>0.?.55:1.))/r;
     float head=1.-smoothstep(.75-px/r,1.+px/r,length(q));
     // The wet path thins out and breaks into beads.
     float up=smoothstep(0.,.006,m.y)*(1.-smoothstep(.04,.27,m.y));
     float path=(1.-smoothstep(.45*r,.95*r+px,abs(m.x)))*up;
     float pearl=smoothstep(.25,.8,sin(g.y*310.+4.*sin(g.y*83.)))*smoothstep(.05,.12,m.y);
     drop.z*=1.-.95*path;
     drop=mix(drop,vec3(m.x/r,.35,(.5+.5*pearl)*(1.-smoothstep(.12,.27,m.y))),path);
     drop=mix(drop,vec3(q,1.),head);
     streak=path*(1.-head);
   }
   return vec4(drop,streak);
 }`;

const windowDeclare = shared + `
 uniform float waveTime;
 varying vec4 lampRay;
 ${water}
 #ifdef HALF_WIDTH
 // Look back into the lit cabin along the ray mirrored by the inner pane.
 // Ceiling strips, the far window band, seat backs and the grab poles.
 // A pane returns a few percent. Only the tubes themselves are bright enough
 // to stand against a street at night, so everything else stays a hint.
 vec3 mirroredCabin(vec3 p,vec3 d,float px){
   float s=p.x<0.?-1.:1.;
   if(d.x*s>-.02)return vec3(0.);
   float inward=-d.x*s;
   float far=(abs(p.x)+HALF_WIDTH)/inward;
   float roof=d.y>.001?(2.66-p.y)/d.y:1.e3,ground=d.y<-.001?(p.y-.63)/-d.y:1.e3;
   // Nearest rows stand between this pane and the aisle.
   vec3 q=p+d*((abs(p.x)-.62)/inward);
   float row=abs(fract(q.z/BAY_PITCH*2.+BAY_PHASE*2.)-.5);
   float seat=(1.-smoothstep(1.76,1.8,q.y))*(1.-smoothstep(.16,.22,row));
   q=p+d*((abs(p.x)-.47)/inward);
   float pole=abs(fract(q.z/(BAY_PITCH*2.)+.4)-.5)*BAY_PITCH*2.;
   if(pole<.018||abs(q.y-2.368)<.017)return vec3(.1,.07,.018);
   float t=min(far,min(roof,ground));
   q=p+d*t;
   if(t==roof){
     float band=abs(abs(q.x)-CEILING_LIGHT.x);
     // The tube is a thin line behind its cover. Drivers dim the lamps at
     // the front, where they would see them in the windscreen.
     float aa=.0015+px*t/max(.12,d.y);
     float tube=min(1.,.02/aa)*(1.-smoothstep(.02-aa,.02+aa,band));
     float cover=1.-smoothstep(.053-aa,.053+aa,band);
     #ifdef CAB_NOSE
     tube*=.25+.75*smoothstep(1.5,6.5,q.z-(CAB_NOSE));
     #endif
     return vec3(1.,.86,.66)*(2.1*tube+.2*cover+.045+.07*exp(-14.*band));
   }
   vec3 near=vec3(.012,.018,.02);
   if(t==ground)return mix(vec3(.014),near,seat);
   float post=abs(fract(q.z/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
   float hole=smoothstep(1.38,1.42,q.y)*(1.-smoothstep(2.6,2.64,q.y))*smoothstep(.045,.06,post);
   return mix(vec3(.05,.045,.037)*(1.-hole),near,seat);
 }
 #endif`;

const windowFinish = `
   vec3 rl=toCabin(r);
   vec3 film=vec3(0.);
   float side=step(.5,abs(dot(n,cabinX)));
   vec2 pane=vec2(mix(local.x,local.z,side),h);
   // Fingerprints and dried spray. Only a passing light reveals them.
   float smudge=onboard?.5+.5*sin(pane.x*7.+3.1*sin(pane.y*5.3))*sin(pane.y*11.+2.3*sin(pane.x*4.1)):0.;
   #ifdef HALF_WIDTH
   if(onboard&&!daylight&&!rear&&side>.5)film=mirroredCabin(local,rl,length(fwidth(rl)));
   #endif
   #ifdef EMU
   if(onboard&&!daylight){
     // Ceiling lamps, luggage shelves and red headrests in the inner pane.
     float across=max(.05,abs(rl.x));
     float slope=rl.y/across;
     float y=h+slope*1.59;
     float z=local.z+rl.z/across*1.59;
     float led=(1.-smoothstep(.012,.02+fwidth(y),abs(y-2.95)))*(1.-smoothstep(.43,.49,abs(fract(z/1.69)-.5)));
     float rack=1.-smoothstep(.018,.056,abs(h+2.6*slope-2.68));
     float high=h+slope*.75;
     float seat=(1.-smoothstep(1.92,2.08,high))*(1.-smoothstep(.13,.27,abs(fract((local.z+rl.z/across*.75)/1.065)-.5)));
     film=vec3(1.,.823,.614)*(1.9*led+.05*rack+.07*exp(-abs(y-2.91)*9.)+.03*smoothstep(2.3,2.9,y));
     film=mix(film,mix(vec3(.014,.014,.018),vec3(.05,.008,.011),smoothstep(1.7,1.82,high)),seat);
   }
   #endif
   if(onboard){
     if(!daylight){
       film*=(.15+.75*edgeFade*sqrt(edgeFade))*(1.+.3*smudge);
       float bright=max(film.r,max(film.g,film.b));
       // Blending happens in display space. Light adds up, so a dim mirror
       // image must vanish over a lit street and a lamp must stay a line.
       float cover=clamp(1.7*bright/(1.+bright),0.,.8);
       coated=mix(coated,film/max(.001,bright),cover/(alpha+cover+.0001));
       alpha+=cover*(1.-alpha);
     }
     float glint=daylight?pow(max(0.,dot(-v,sun)),6.)*beam:.12;
     coated+=vec3(.3,.29,.26)*smudge*glint*.4;
     alpha+=.06*smudge*glint;
   }
   #ifdef CAB_NOSE
   float swept=side>.5?0.:1.-smoothstep(.95,1.06,length(vec2(local.x,h-1.29)));
   #else
   float swept=0.;
   #endif
   if(frost>.02&&onboard&&!rear){
     // Warm breath on cold glass. It clings to the sill and the corners and
     // leaves the middle of the pane clear.
     float cling=.05*sin(pane.x*13.+2.*sin(pane.y*9.))+.02*sin(pane.x*41.);
     vec2 rim=vec2(min(mapUV.x,1.-mapUV.x)*1.3,h-1.4);
     #if defined(HALF_WIDTH) && !defined(EMU)
     // One long pane runs behind several posts.
     #ifdef ARTICULATED
     float along=local.z-CAR_PITCH*floor(local.z/CAR_PITCH+.5);
     #else
     float along=local.z;
     #endif
     if(side>.5)rim.x=min(rim.x,abs(fract(along/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH);
     #elif defined(EMU)
     rim.y=h-1.66;
     #endif
     float fog=frost*max(smoothstep(.34,.02,rim.y+cling),.85*smoothstep(.24,.04,rim.x+cling-.12*smoothstep(1.2,.2,rim.y)));
     vec3 breath=daylight?vec3(.6,.66,.72)*skyLight:vec3(.13,.115,.1);
     coated=mix(coated,breath,.72*fog/(alpha+.72*fog+.001));
     alpha+=.72*fog*(1.-alpha);
   }
   // Uniform branch: a dry city never runs any of this.
   if(roadFilm>.02){
     float px=length(fwidth(pane));
     if(${sign.active}&&!gl_FrontFacing&&length(V)<5.&&px<.012){
       vec4 drop=waterDrops(pane,px,roadFilm*(1.-.75*swept));
       if(drop.z>.004){
         // Each drop is a clear lens. It turns the street upside down: pale
         // sky low in the drop, dark ground in a thin line along its top.
         float bend=min(1.,length(drop.xy));
         vec3 through=normalize(-v*vec3(1.,.4,1.)+vec3(0.,-drop.y*1.1,0.)-cabinZ*drop.x*(daylight?.7:1.3)*side);
         float lamp=0.;
         vec3 seen=daylight?mix(vec3(.1,.105,.105),.6*skyAway*skyAway+.12,smoothstep(-.6,.5,through.y))
                           :mix(vec3(.012,.012,.02),vec3(.07,.062,.07),smoothstep(-.6,.5,through.y));
         #ifndef PREVIEW
         if(probeWeight>0.){
           vec4 street=textureCube(streetscape,through);
           vec3 light=street.rgb*street.rgb;
           // The whole street shrinks into a drop. After dark what remains of
           // it is a spark wherever a lamp or a lit front stands behind.
           if(!daylight){
             float peak=max(light.r,light.g);
             lamp=probeWeight*street.a*smoothstep(.1,.5,peak);
             light*=3.4+5.*lamp;
           }
           seen=mix(seen,mix(seen,light,street.a),probeWeight);
         }
         #endif
         float shade=smoothstep(.55,1.,bend)*smoothstep(-.1,.75,drop.y);
         seen*=1.-.65*shade;
         if(!daylight&&lampRay.w>.014){
           // The nearest street lamp hangs in every drop, upside down.
           vec3 to=normalize(lampRay.xyz),along=-toCabin(v);
           vec2 off=side>.5?vec2(to.z-along.z,to.y-along.y):vec2(to.x-along.x,to.y-along.y);
           vec2 at=-.62*off/max(.62,length(off));
           float outside=smoothstep(0.,.2,dot(to,along)+.35);
           float spark=outside*min(1.,5.*lampRay.w)*(1.-smoothstep(.05,.42,length(drop.xy-at)));
           seen+=vec3(1.3,.78,.34)*spark;
           lamp=max(lamp,2.*spark);
         }
         float shine=1.-smoothstep(.06,.2,length(drop.xy-vec2(-.28,.42)));
         seen+=(daylight?vec3(.5)*skyLight:vec3(.42,.32,.2))*shine;
         // Mostly transparent. The outline and the glint carry the shape.
         float wet=drop.z*clamp(.2+.16*bend*bend+.34*shade+.4*shine+.22*drop.w+.5*lamp*(1.-bend*bend),0.,.85);
         coated=mix(coated,seen,wet/(alpha+wet));
         alpha+=wet*(1.-alpha);
       }
     }
   }`;

const slots = {
  INTERIOR_VARYINGS: varyings,
  INTERIOR_MOTION: motion,
  INTERIOR_AXES: axes,
  INTERIOR_DYE: riderDye,
  CABIN_DECLARE: shared + saloon + riderDeclare,
  CABIN_LIGHT: cabinLight,
  CABIN_FINISH: cabinFinish,
  CARRIAGE_DECLARE: shared + riderDeclare,
  CARRIAGE_LIGHT: carriageLight,
  CARRIAGE_FINISH: carriageFinish,
  WINDOW_DECLARE: windowDeclare,
  WINDOW_FINISH: windowFinish,
};
const slot = new RegExp("\\b(" + Object.keys(slots).join("|") + ");", "g");

// Furnish the two layers of a cabin before their programs link. Returns the
// loader for the lighting baked for this vehicle.
export function furnish(mode, body, glass, layout) {
  const rail = vehicleProfiles[mode].family === "rail";
  const lighting = rail ? carriageLighting(layout) : cabLighting(mode);
  const { roadFilm } = roadUniforms;
  const riders = rail ? seatUniforms(train.seats, 5) : seatUniforms(coaches[mode].seats, 4);
  for (const material of [body, glass]) {
    for (const key of ["vertexShader", "fragmentShader"])
      material[key] = material[key].replace(slot, (_, name) => slots[name]);
    Object.assign(material.defines, { FURNISHED: 1 }, !rail && saloonDefines(coaches[mode]),
      material === body && { ...riders.defines, ...riderDefines(rail) });
    material.uniforms = {
      ...material.uniforms, roadFilm, frost: snowCover, halt: dashboard.uniforms.halt, sway: sway.uniform,
      ...(material === body && { ...riders.uniforms, ...lighting.uniforms, ...dashboard.uniforms }),
    };
  }
  return lighting.load;
}
