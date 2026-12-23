import { carriageFinish as railFinish, chartFinishes, rackSlots } from "./domain/carriage-materials.js";
import { vehicleFinish, coachFinish } from "./domain/vehicle-finishes.js";
import { vehicleProfiles } from "./domain/fleet-assets.js";
import { headFinish } from "./domain/head-parts.js";
import { coaches } from "./domain/coach.js";
import { signShader } from "./presentation/vehicle-signs.js";
import { cabDisplay } from "./cab-display.js";
import { cabLighting, cabLightingGLSL } from "./cab-light.js";
import { carriageLighting } from "./carriage-light.js";
import { cabinSway } from "./simulation/cabin-sway.js";
import { roadUniforms } from "./road-light.js";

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
export function instruments(v, path, time, priority) {
  sway.update(v, performance.now());
  dashboard.update(v, path, time, priority);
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
 uniform vec2 sway;`;
const motion = `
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
 #endif`;

const shared = `
 varying vec3 cabinX,cabinZ;
 uniform float roadFilm;
 vec3 toCabin(vec3 d){return vec3(dot(d,cabinX),d.y,dot(d,cabinZ));}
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
 vec3 saloonLight(vec3 world,vec3 p,vec3 n,float key){
   vec2 a=vec2(-HALF_WIDTH-p.x,2.03-p.y),b=vec2(HALF_WIDTH-p.x,a.y);
   float da=dot(a,a),db=dot(b,b);
   float sky=max(0.,.34+.66*dot(n.xy,a)*inversesqrt(da+.01))/(.62+1.25*da)
            +max(0.,.34+.66*dot(n.xy,b)*inversesqrt(db+.01))/(.62+1.25*db);
   vec2 u=vec2(-stripX-p.x,stripY-p.y),w=vec2(stripX-p.x,u.y);
   float lu=inversesqrt(dot(u,u)+.012),lw=inversesqrt(dot(w,w)+.012);
   float strip=max(0.,.2+.8*dot(n.xy,u)*lu)*lu+max(0.,.2+.8*dot(n.xy,w)*lw)*lw;
   // Seats and riders shade the floor and the lower wall.
   float low=smoothstep(.6,1.75,p.y);
   float ao=(.36+.64*low)*(1.-.42*smoothstep(.36,.6,abs(p.x))*(1.-smoothstep(.72,1.12,p.y)));
   float bounce=.3-.1*n.y;
   if(daylight){
     float sun=key>.001?key*opening(p,toCabin(sunVector),.004):0.;
     return ao*(vec3(.72,.82,.95)*skyLight*(.78*sky+bounce)+vec3(1.,.9,.74)*strip*.09)
       +vec3(1.9,1.68,1.36)*sunLight*sun;
   }
   return ao*vec3(1.,.83,.62)*(strip*.3+bounce*.72)+2.3*lampSweep(world,p,n);
 }
 // Long highlight of the two strips on anything glossy.
 float stripShine(vec3 p,vec3 r,float sharp){
   vec2 u=normalize(vec2(-stripX-p.x,stripY-p.y)),w=normalize(vec2(stripX-p.x,stripY-p.y));
   float reach=length(r.xy);
   vec2 d=r.xy/max(.001,reach);
   return (pow(max(0.,dot(d,u)),sharp)+pow(max(0.,dot(d,w)),sharp))*smoothstep(.1,.5,reach);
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
   vec2 g=q*52.;
   float aa=length(fwidth(g));
   if(aa<1.5){
     vec2 id=floor(g),f=fract(g)-.5;
     vec3 h=hash3(id);
     float a=floor(h.x*4.)*.7854,c=cos(a),s=sin(a);
     vec2 d=abs(vec2(c*f.x+s*f.y,c*f.y-s*f.x)-vec2(0.,.12*(h.z-.5)));
     float dash=(1.-smoothstep(.075-.4*aa,.085+.5*aa,d.y))*(1.-smoothstep(.29-.4*aa,.3+.5*aa,d.x));
     base=mix(base,h.y<.42?threadA:h.y<.6?threadB:base*2.4,dash*step(.42,h.z)*.8*(1.-smoothstep(.6,1.5,aa)));
     vec2 yarn=q*vec2(930.,1150.);
     float fine=1.-smoothstep(.7,2.4,length(fwidth(yarn)));
     base*=1.+fine*(.2*sin(yarn.x)*sin(yarn.y)+.1*sin(yarn.x*.31+7.*h.y));
   }
   return base;
 }`;

const cabinLight = `
   vec3 cn=normalize(coachNormal);
   vec3 rl=toCabin(r);
   vec3 fill=saloonLight(cameraPosition-V,local,cn,key);
   c=albedo*fill;
   if(finish==${headFinish.skin}.||finish==${headFinish.ear}.||finish==${coachFinish.hand}.)
     c*=vec3(1.1,1.05,1.);
   c=insideLight(c,albedo,local,n,v,key,finish);`;

const cabinFinish = `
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
     // Speckled safety vinyl, polished along the aisle and wet by the doors.
     vec2 g=local.xz*105.;
     float aa=length(fwidth(g));
     vec3 chip=hash3(floor(g));
     c*=1.+(1.-smoothstep(.5,1.6,aa))*(chip.x>.83?1.1*chip.y:-.2*chip.z);
     float x=abs(local.x);
     float rib=abs(fract(local.x*31.)-.5);
     c*=1.-.32*(1.-smoothstep(.3,.6,fwidth(local.x*31.)))*(1.-smoothstep(.07,.13,rib))*(1.-smoothstep(.3,.36,x));
     float gloss=.05+.5*fres+roadFilm*(.05+.3*fres);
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
     c+=face*(daylight?.2:.8)*vec3(1.,.13,.04)*(1.-smoothstep(.0,.04+px,abs(d-.36)));
     c+=.05*stripShine(local,rl,20.);
   }else if(${is("strap")}){
     float web=sin(mapUV.y*1450.)*(1.-smoothstep(.001,.004,fwidth(mapUV.y)));
     float hem=1.-smoothstep(.0,.1,min(mapUV.x,1.-mapUV.x)-.05);
     c*=1.+.22*web-.3*hem;
     c+=.05*stripShine(local,rl,9.);
   }else if(${is("gloss")}){
     c=c*.35+(.045+.7*fres)*cabinMirror(local,rl,70.);
   }else if(${is("key")}){
     // Backlit pictogram on a moulded cap.
     // The whole part of U picks the symbol.
     vec2 q=vec2(fract(mapUV.x)-.5,mapUV.y-.5);
     float id=floor(mapUV.x),px=length(fwidth(mapUV));
     vec2 a=abs(q);
     float d=id<1.?abs(length(q)-.2):id<2.?abs(max(a.x,a.y)-.17):id<3.?max(a.x-.04,a.y-.22):max(a.y-.04,a.x-.22);
     float mark=1.-smoothstep(.035,.05+px,d);
     if(coachNormal.y>.3||coachNormal.z>.5){
       c*=.75+.5*smoothstep(.5,.36,max(a.x,a.y));
       c+=mark*(daylight?vec3(.4,.43,.42):vec3(.5,.62,.5));
     }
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
     vec2 q=vec2(local.x,abs(cn.y)>.62?local.z:local.y);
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
   }else if(${is("moulding")}){
     // UV derivatives convert each face to metres without another
     // attribute. Keep the 2 mm rolled edges stable at grazing angles.
     vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
     float det=abs(du.x*dv.y-du.y*dv.x);
     vec3 dx=dFdx(local), dy=dFdy(local);
     vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
     vec2 edge=min(mapUV,1.-mapUV)*size;
     float d=min(edge.x,edge.y);
     float aa=max(.0006,.6*fwidth(d));
     float bevel=min(1.,.0022/aa)*(1.-smoothstep(.0022-aa,.0022+aa,d));
     c+=fill*(.05+.12*albedo)*bevel*((edge.y<edge.x ? mapUV.y : .39)-.15);
     // Spark-eroded texture on moulded plastic, with a soft lamp sheen.
     vec2 g=floor((abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*720.);
     float fine=1.-smoothstep(.35,1.,length(fwidth(local))*720.);
     c*=1.+fine*.13*(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-.5);
     c+=(.02+.2*fres)*cabinMirror(local,rl,9.);
   }`;

const carriageLight = `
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
   vec3 lit=vec3(1.,.817,.614)*warmth*(daylight?.54:1.)+indirect*(daylight?.9*skyLight:vec3(.34));
   // Ray-traced visibility is stored in the undeformed carriage frame.
   // Preserve the dynamic solar patch, passengers and emissive fittings.
   bool baked=litCarriage&&(${bakedCarriage});
   if(baked){
     vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
     vec3 skylight=energy.x*vec3(.89,1.04,1.27);
     vec3 lamp=energy.y*vec3(1.,.844,.677);
     lit=daylight?1.31*skylight*skyLight+.47*lamp:1.55*lamp+.12*skylight;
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
     vec2 g=vec2(p.x+.3*p.z,h)*520.;
     float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
     surface*=1.+.16*grain;
     float px=fwidth(centre);
     float row=1.-smoothstep(.0009,.0011+px,abs(centre-.138));
     surface=mix(surface,vec3(.55,.36,.33),row*step(.35,fract(h*130.))*min(1.,.0018/max(px,.0002)));
     coat_=vec3(1.,.85,.66)*(.1*pow(lampLine,9.)+.2*pow(lampLine,60.))*(1.+.5*grain)+pane*.1*opening(p,rl,.15)*(.3+fres);
     coat_+=vec3(.039,.022,.018)*(1.-smoothstep(.0,.053,abs(h-2.059)));
   }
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
   if(finish==${railFinish.rack}. && abs(n.y)>.3 && abs(fract(p.z*${rackSlots.frequency.toFixed(6)})-.5)<${rackSlots.halfGap} && x<${rackSlots.edge})discard;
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
   if(finish==${railFinish.destination}.)c=${sign.active}?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);`;

// Beads that stay put and drops that gather, slide and leave a trail.
// Each cell carries at most one. Offset and coverage come back together.
const water = `
 vec3 waterDrops(vec2 g,float amount){
   vec2 q=g*62.;
   float aa=length(fwidth(q));
   if(aa>1.1)return vec3(0.);
   vec2 id=floor(q),f=fract(q)-.5;
   vec3 h=hash3(id);
   vec2 d=f-(h.xy-.5)*.55;
   float size=(.08+.24*h.z*h.z)*step(h.x*.62+.38*h.y,.2+.55*amount);
   float bead=1.-smoothstep(size-.07-.3*aa,size+.01+.3*aa,length(d));
   vec3 drop=vec3(d/max(.05,size)*bead,bead*step(.01,size));
   vec2 lane=g*vec2(21.,5.2);
   float k=floor(lane.x);
   vec3 s=hash3(vec2(k,7.));
   float fall=waveTime*(.12+.3*s.x)+s.y*9.;
   float row=floor(lane.y+fall);
   vec3 e=hash3(vec2(k,row));
   vec2 w=vec2(fract(lane.x)-.5-.22*sin(lane.y*2.6+s.z*6.)*(.4+e.y),fract(lane.y+fall)-.24-.3*e.x);
   vec2 metres=w/vec2(21.,5.2);
   float r=.0044+.0034*e.z;
   float live=step(e.y,.12+.62*amount);
   float head=(1.-smoothstep(r-.0012,r+.0008,length(metres*vec2(1.,.82))))*live;
   float trail=(1.-smoothstep(.2*r,.7*r,abs(metres.x)))*smoothstep(0.,.01,metres.y)*(1.-smoothstep(.02,.13,metres.y))*live;
   drop.xy=mix(drop.xy*(1.-trail),metres/r,head);
   drop.z=max(max(drop.z*(1.-trail),head),.42*trail);
   return drop*(1.-smoothstep(.5,1.1,aa));
 }`;

const windowDeclare = shared + `
 uniform float waveTime;
 ${water}
 #ifdef HALF_WIDTH
 // Look back into the lit cabin along the ray mirrored by the inner pane.
 // Ceiling strips, the far window band, seat backs and the grab poles.
 vec3 mirroredCabin(vec3 p,vec3 d){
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
   if(pole<.018||abs(q.y-2.368)<.017)return vec3(.5,.34,.07);
   float t=min(far,min(roof,ground));
   q=p+d*t;
   if(t==roof){
     float band=abs(abs(q.x)-CEILING_LIGHT.x);
     return vec3(1.,.86,.66)*(1.9*(1.-smoothstep(.05,.075,band))+.42+.3*exp(-9.*band));
   }
   vec3 near=vec3(.05,.075,.08);
   if(t==ground)return mix(vec3(.05,.05,.052),near,seat);
   float post=abs(fract(q.z/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
   float hole=smoothstep(1.38,1.42,q.y)*(1.-smoothstep(2.6,2.64,q.y))*smoothstep(.045,.06,post);
   return mix(vec3(.3,.27,.22)*(1.-hole),near,seat);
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
   if(onboard&&!rear&&side>.5)film=mirroredCabin(local,rl);
   #endif
   #ifdef EMU
   if(onboard){
     // Ceiling lamps, luggage shelves and red headrests in the inner pane.
     float across=max(.05,abs(rl.x));
     float slope=rl.y/across;
     float y=h+slope*1.59;
     float z=local.z+rl.z/across*1.59;
     float led=(1.-smoothstep(.021,.055,abs(y-2.95)))*(1.-smoothstep(.43,.49,abs(fract(z/1.69)-.5)));
     float rack=1.-smoothstep(.018,.056,abs(h+2.6*slope-2.68));
     float high=h+slope*.75;
     float seat=(1.-smoothstep(1.92,2.08,high))*(1.-smoothstep(.13,.27,abs(fract((local.z+rl.z/across*.75)/1.065)-.5)));
     film=vec3(1.,.823,.614)*(1.5*led+.3*rack+.3*exp(-abs(y-2.91)*3.)+.1*smoothstep(2.3,2.9,y));
     film=mix(film,mix(vec3(.05,.05,.065),vec3(.16,.025,.035),smoothstep(1.7,1.82,high)),seat);
   }
   #endif
   if(onboard){
     float mirror=(daylight?.02:.17)+(daylight?.22:.7)*edgeFade;
     film*=mirror*(1.+.3*smudge);
     float bright=max(film.r,max(film.g,film.b));
     // Blending happens in display space. Encode less than a full gamma
     // because the street behind the glass is rarely black.
     float cover=clamp(pow(bright,daylight?.95:.72),0.,.8);
     coated=mix(coated,film/max(.001,bright),cover/(alpha+cover+.0001));
     alpha+=cover*(1.-alpha);
     float glint=daylight?pow(max(0.,dot(-v,sun)),6.)*beam:.12;
     coated+=vec3(.3,.29,.26)*smudge*glint*.4;
     alpha+=.06*smudge*glint;
   }
   #ifdef CAB_NOSE
   float swept=side>.5?0.:1.-smoothstep(.95,1.06,length(vec2(local.x,h-1.29)));
   #else
   float swept=0.;
   #endif
   if(roadFilm>.02&&${sign.active}&&!gl_FrontFacing&&length(V)<5.){
     // Each drop is a small lens. It shows the bright sky at its foot and
     // the dark street at its crown, with a glint from the lamps.
     vec3 drop=waterDrops(pane,roadFilm*(1.-.75*swept));
     if(drop.z>.003){
       vec3 through=normalize(-v+vec3(0.,-drop.y*1.15,0.)-cabinZ*drop.x*.8*side);
       float lift=smoothstep(-.55,.5,through.y);
       vec3 seen=daylight?mix(vec3(.05,.055,.055),.85*skyAway*skyAway+.1,lift)
                         :mix(vec3(.012,.012,.02),vec3(.1,.085,.09),lift);
       #ifndef PREVIEW
       if(probeWeight>0.){
         vec4 street=textureCube(streetscape,through);
         seen=mix(seen,mix(seen,street.rgb*street.rgb*(daylight?1.:3.4),street.a),probeWeight);
       }
       #endif
       float shine=smoothstep(.45,.0,length(drop.xy-vec2(-.35,.45)));
       seen+=(daylight?vec3(.7):vec3(.75,.55,.33))*shine;
       seen*=1.-.6*smoothstep(.6,1.,length(drop.xy));
       float wet=.86*drop.z;
       coated=mix(coated,seen,wet/(alpha+wet));
       alpha+=wet*(1.-alpha);
     }
   }`;

const slots = {
  INTERIOR_VARYINGS: varyings,
  INTERIOR_MOTION: motion,
  INTERIOR_AXES: axes,
  CABIN_DECLARE: shared + saloon,
  CABIN_LIGHT: cabinLight,
  CABIN_FINISH: cabinFinish,
  CARRIAGE_DECLARE: shared,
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
  for (const material of [body, glass]) {
    for (const key of ["vertexShader", "fragmentShader"])
      material[key] = material[key].replace(slot, (_, name) => slots[name]);
    Object.assign(material.defines, { FURNISHED: 1 }, !rail && saloonDefines(coaches[mode]));
    material.uniforms = {
      ...material.uniforms, roadFilm, sway: sway.uniform,
      ...(material === body && { ...lighting.uniforms, ...dashboard.uniforms }),
    };
  }
  return lighting.load;
}
