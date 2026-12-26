import { pictureOnly } from "./presentation/card-only.js";
import * as T from "three";
import { carDesigns } from "./domain/road-car.js";
import { footings } from "./domain/road-footings.js";
import { carFinish as f } from "./car-model.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, domeGLSL, skyUniforms, waveTime } from "./look.js";
import { onGround, passingLightGLSL, roadUniforms } from "./road-light.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { vehicleEnvironment } from "./vehicle-reflections.js";

const number = (v) => Number(v).toFixed(3);
const table = (name, row, cars) =>
  `const vec4 ${name}[${cars.length}]=vec4[${cars.length}](${cars.map((car) => `vec4(${row(car).map(number)})`)});`;
// The designs in metres, shared by the mesh and everything the shader draws
// on it. No texture, so lamps and seams stay sharp at any distance.
const outlines = (cars) => [
  table("BODY", (c) => [c.half, c.width, c.front, c.rear], cars),
  table("CABIN", (c) => [c.radius, c.belt[0], c.belt[1], c.top[3][1]], cars),
  table("HEAD", (c) => c.lamps.slice(0, 4), cars),
  table("TAIL", (c) => c.lamps.slice(4), cars),
].join("\n");
// Front door edge, central pillar, rear pillar and the window base.
const doors = table("DOOR", (c) => [c.top[5][0] - (c.cargo ? 0.3 : 0.16), c.pillars[0], c.pillars[1], c.top[1][0]], carDesigns);

// Where the letters of a plate end, as a share of its width.
const plateSplit = 100 / 192;

const instance = `
attribute vec4 style;   // packed design, opacity, brake and indicators, lamps and pace
attribute vec4 motion;  // wheel turn, steering, pitch, roll
`;

const uniforms = {
  daylight, waveTime, registration: { value: null },
  ...skyUniforms, ...lampUniforms, ...roadUniforms, ...sunUniforms, ...vehicleEnvironment,
};

export const paint = new T.ShaderMaterial({
  defines: { MOVES: 1 },
  uniforms,
  vertexShader: `
attribute float corner;
attribute vec4 ${carDesigns.slice(1).map((_, i) => "design" + (i + 1))};
${instance}${outlines(carDesigns)}
varying vec3 world,norm,local,inward;
flat varying vec3 pigment;
flat varying float finish,spin;
flat varying vec4 state;
void main(){
 float code=style.x;
 int k=int(mod(code,8.));
 vec4 g=vec4(position,corner);
 ${carDesigns.slice(1).map((_, i) => `if(k==${i + 1})g=design${i + 1};`).join("else ")}
 float taxi=mod(floor(code/8.),2.);
 finish=floor(g.w/1048576.);
 float packed=g.w-finish*1048576.;
 vec2 o=vec2(floor(packed/1024.),mod(packed,1024.))/511.5-1.;
 vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);
 if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.);
 n=normalize(n);
 vec4 body=BODY[k],cabin=CABIN[k];
 vec3 p=g.xyz;
 if(finish==${f.sign}.&&taxi<.5)p.y=.6;
 local=p;
 if(finish==${f.rubber}.||finish==${f.rim}.){
   float side=p.x<0.?-1.:1.,axle=p.z>0.?body.z:body.w;
   vec2 hub=vec2(side*(body.y-${number(0.125)}),axle);
   vec3 q=vec3(p.x-hub.x,p.y,p.z-hub.y);
   local=vec3(q.x*side,q.y-cabin.x,q.z);
   if(p.z>0.){
     float c=cos(motion.y),s=sin(motion.y);
     q.xz=vec2(c*q.x+s*q.z,c*q.z-s*q.x);
     n.xz=vec2(c*n.x+s*n.z,c*n.z-s*n.x);
     p.xz=hub+q.xz;
   }
 }else{
   // The body leans on its springs. Wheels stay on the road.
   p.y+=p.z*motion.z-p.x*motion.w;
   p.x+=(p.y-.35)*motion.w;
   p.z-=(p.y-.35)*motion.z;
 }
 mat3 turn=mat3(instanceMatrix);
 world=(instanceMatrix*vec4(p,1.)).xyz;
 norm=turn*n;
 inward=(world-cameraPosition)*turn;
 pigment=instanceColor;
 spin=motion.x;
 state=style;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,
  fragmentShader: `
uniform bool daylight;
uniform float waveTime;
uniform sampler2D registration;
uniform samplerCube streetscape;
uniform vec3 probeEye;
uniform float probeWeight;
varying vec3 world,norm,local,inward;
flat varying vec3 pigment;
flat varying float finish,spin;
flat varying vec4 state;
// The first number of the state names the design, the plate and the coat. So a corner
// need not hand on five rows of a table that every pixel can look up.
${outlines(carDesigns)}
${doors}
float plate,digits;
vec4 body,cabin,head,tail,door,pose;
void known(){
 float code=state.x;
 int k=int(mod(code,8.));
 body=BODY[k];cabin=CABIN[k];head=HEAD[k];tail=TAIL[k];door=DOOR[k];
 plate=mod(floor(code/16.),16.);digits=floor(code/1024.);
 // Metallic flake or a solid coat, and a parked car under its own snow.
 pose=vec4(spin,mod(floor(code/256.),2.),mod(floor(code/512.),2.),mod(floor(code/8.),2.));
}
${sunlightGLSL}
${lampGLSL}
${passingLightGLSL}
${atmosphereGLSL}
${domeGLSL}
float line(float d,float w,float px){return (1.-smoothstep(w,w+px,abs(d)))*w/(w+px*.5);}
float inside(float d,float px){return 1.-smoothstep(-px,px,d);}
float slab(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
// The street a car would mirror: paving below, a row of facades around the
// horizon and the real sky above them.
vec3 street(vec3 r,float hit,float range,bool sharp){
 vec3 road=daylight?vec3(.27,.265,.26)*(.62+.38*hit):vec3(.21,.17,.155);
 // Sixteen blocks close the circle, so the pattern has no seam behind.
 float az=atan(r.x,r.z)*2.54648;
 float h=r.y;
 float block=mod(floor(az+world.x*.021+world.z*.027),16.),along=fract(az+world.x*.021+world.z*.027);
 float tone=fract(sin(block*12.99)*437.5);
 if(!sharp)tone=mix(tone,fract(sin(mod(block+1.,16.)*12.99)*437.5),smoothstep(0.,1.,along));
 float roof=.20+.17*tone;
 vec3 above;
 if(range<75.)above=photographedSky(normalize(vec3(r.x,max(.015,h),r.z)),sharp?.6:2.);
 else above=mix(horizonColor(r),daylight?skyZenith:vec3(.013,.026,.072),smoothstep(0.,.62,h));
 vec3 wall=daylight?mix(vec3(.60,.52,.41),vec3(.70,.68,.64),tone)*(.62+.32*hit):mix(vec3(.115,.088,.078),vec3(.075,.075,.105),tone);
 vec2 cell=vec2(along*7.,h*26.);
 vec2 pane=abs(fract(cell)-.5);
 float glass=(1.-smoothstep(.20,.30,pane.x))*(1.-smoothstep(.27,.36,pane.y));
 // Curved panels compress whole rows of windows. Only flat glass is even
 // enough to show them one by one.
 glass=mix(.26,glass,sharp?1.-smoothstep(.22,.75,fwidth(r.y)*26.):0.);
 float lit=!sharp?.24:step(.70,fract(sin(dot(floor(cell),vec2(3.1,7.7))+block)*91.7));
 wall=mix(wall,daylight?vec3(.12,.15,.19):mix(vec3(.02,.025,.04),vec3(1.05,.68,.32),lit),glass);
 vec3 env=mix(wall,above,smoothstep(roof-(sharp?.02:.09),roof+(sharp?.02:.09),h));
 if(!daylight){
   // Street lamps strung along both kerbs leave warm points on the paint.
   vec2 bulb=vec2((fract(az*.875+world.x*.043+world.z*.051)-.5)*.42,h-.50);
   env+=vec3(1.5,1.02,.58)*exp(-dot(bulb,bulb)*(sharp?900.:260.));
   // Lit shops run along the foot of most facades. They draw the shoulder,
   // the bonnet edge and the lower glass as one bright, broken line.
   float bay=abs(fract(along*3.)-.5);
   float shops=smoothstep(.0,.025,h)*(1.-smoothstep(.075,sharp?.085:.15,h))*(1.-(sharp?1.:.4)*smoothstep(sharp?.36:.22,.47,bay));
   env+=vec3(1.0,.70,.41)*shops*smoothstep(.22,.55,tone);
 }
 vec3 delta=world-probeEye;
 if(probeWeight>0.&&dot(delta,delta)<2304.){
   vec3 q=normalize(r+delta*.033);
   float horizontal=1.-smoothstep(.76,1.,abs(q.y)/max(.001,max(abs(q.x),abs(q.z))));
   vec4 real=textureCube(streetscape,q);
   env=mix(env,real.rgb+env*(1.-real.a),horizontal*probeWeight*(1.-smoothstep(19.,48.,length(delta))));
 }
 return mix(road,env,smoothstep(-.05,.02,h));
}
// Look through a pane into the cabin: seat backs with head restraints, the
// dashboard and the bright windows on the far side.
vec3 interior(vec3 at,vec3 ray,vec3 outside,float hit){
 vec3 cloth=daylight?vec3(.075,.078,.085)*(.7+.6*hit):vec3(.012,.013,.018);
 float waist=mix(cabin.y,cabin.z,.5);
 ray=normalize(ray);
 // Leave the cabin through the side, an end or the floor.
 float x=(sign(ray.x)*(body.y-.14)-at.x)/(abs(ray.x)<.001?.001:ray.x);
 float z=((ray.z>0.?door.x+.05:door.w+.2)-at.z)/(abs(ray.z)<.001?.001:ray.z);
 float t=min(max(x,0.),max(z,0.));
 vec3 far=at+ray*t;
 float glow=smoothstep(waist-.02,waist+.05,far.y)*(1.-smoothstep(cabin.w-.17,cabin.w-.09,far.y));
 if(x<z)glow*=1.-(1.-step(.07,abs(far.z-door.y)))-(1.-step(.09,abs(far.z-door.z)));
 vec3 c=mix(cloth*.7,outside,clamp(glow,0.,1.)*.62);
 for(int i=0;i<2;i++){
   float seat=(i==0?door.y-.10:door.z+.06);
   float s=(seat-at.z)/(abs(ray.z)<.001?.001:ray.z);
   if(s<0.||s>t)continue;
   vec3 p=at+ray*s;
   float u=abs(p.x)-body.y*.42,v=p.y-waist;
   float back=slab(vec2(u,v+.30),vec2(.25,.40),.12);
   float rest=slab(vec2(u,v-.22),vec2(.13,.085),.05);
   float d=min(back,rest);
   // Somebody drives a car that is under way.
   if(i==0&&pose.z<.5&&p.x>0.)d=min(d,min(length(vec2(u,(v-.23)*.82))-.105,slab(vec2(u,v+.16),vec2(.23,.24),.16)));
   float cover=inside(d,.012);
   c=mix(c,cloth*(1.15+.8*smoothstep(-.1,.3,v)),cover);
 }
 return c;
}
void main(){
 if(state.y<.999&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>state.y)discard;
 known();
 vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
 float range=length(eye),px=range*.0009+.0008;
 float detail=1.-smoothstep(34.,95.,range);
 float hit=exposureAt(world,n,1.);
 float sun=hit*max(0.,dot(n,sunVector));
 float facing=clamp(dot(n,view),0.,1.);
 vec3 r=reflect(-view,n);
 float fresnel=.06+.94*pow(1.-facing,4.6);
 float side=abs(local.x),y=local.y,z=local.z,hl=body.x;
 bool lamps=state.w>0.;
 float brake=min(1.,mod(state.z,2.)),signal=floor(state.z*.5);
 vec3 key=daylight?vec3(.70,.60,.52)*sun:vec3(0.);
 vec3 fill=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y):mix(vec3(.12,.105,.11),vec3(.40,.405,.49),smoothstep(-.35,1.,n.y));
 vec3 lampLight=vec3(0.);
 // The lamp field ends at 96 m, so cars further away do not read it at all.
 if(!daylight){
   if(range<96.)lampLight=1.9*localLamp(world,n,view,0.);
   lampLight+=passingLight(world,n);
 }
 // Light under the sills and arches is blocked by the car itself.
 float open=finish==${f.rubber}.||finish==${f.rim}.?.62:mix(.45,1.,smoothstep(.12,.62,y+max(0.,n.y)));
 vec3 light=(fill*open+key)+lampLight*open;
 vec3 base=pigment,glow=vec3(0.);
 float coat=1.,polish=1.,flake=pose.y;
 bool sharp=finish==${f.glass}.||finish==${f.screen}.;
 if(finish==${f.well}.){base=vec3(.018);coat=0.;flake=0.;}
 else if(finish==${f.trim}.){base=vec3(.035,.037,.042);coat=.35;flake=0.;}
 else if(finish==${f.rubber}.){
   float d=length(local.yz);
   base=vec3(.034,.035,.038)*(1.+.25*detail*sin(d*330.))+.03*detail*line(d-cabin.x*.86,.004,px);
   coat=.12;flake=0.;
 }else if(finish==${f.rim}.){
   float R=cabin.x*.69,d=length(local.yz)/R;
   float turn=atan(local.z,local.y)-pose.x;
   // Spokes smear once they pass more than a fraction of a turn per frame.
   float blur=smoothstep(.10,.42,fract(state.w));
   float kind=mod(plate,3.);
   float count=kind<.5?5.:kind<1.5?10.:7.;
   if(body.y>.95)count=6.;
   float a=abs(fract(turn*count*.1591549)-.5)/count*6.2832*d;
   float w=kind<.5?.17+.05*d:.075+.03*d;
   float slot=kind<.5?line(a,.035*d,px/R):0.;
   float spoke=max(0.,(1.-smoothstep(w,w+px/R+.02,a))-.8*slot*step(.3,d));
   if(body.y>.95)spoke=1.-inside(length(vec2(a-.26,d-.63))-.12,.02);
   spoke=mix(spoke,kind<.5?.55:.42,blur*detail+1.-detail);
   float metal=max(max(spoke,step(.90,d)),1.-smoothstep(.27,.29,d));
   vec3 silver=kind>1.5?vec3(.115,.12,.13):vec3(.66,.675,.70);
   base=mix(vec3(.016,.017,.02),silver,metal);
   // Brake disc behind the openings.
   base=mix(base,vec3(.14,.135,.13),(1.-metal)*(1.-smoothstep(.62,.66,d))*.8);
   float bolts=length(vec2(d-.17,(fract(turn*.7957747)-.5)*1.2566*.17));
   base*=1.-.7*detail*(1.-smoothstep(.025,.04,bolts))*(1.-blur);
   base*=.72+.28*smoothstep(.2,1.,d);
   n=normalize(n+.35*norm.y);
   coat=.5*metal;flake=metal;
 }else if(finish==${f.sign}.){
   // Lit roof sign with block letters.
   base=vec3(.95,.70,.08);
   coat=.2;flake=0.;
   vec2 q=vec2(local.x*(z>.02?1.:-1.)/.44+.5,(y-cabin.w-.045)/.078+.5);
   if(abs(norm.y)<.6&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&abs(z-.02)>.07){
     float i=floor(q.x*4.);vec2 p=vec2(fract(q.x*4.)*1.25-.125,q.y);
     float w=.12,ink=0.;
     if(p.x>0.&&p.x<1.){
       if(i<.5)ink=max(step(1.-w*1.4,p.y),step(abs(p.x-.5),w));
       else if(i<1.5)ink=max(step(abs(abs(p.x-.5)-.46*(1.-p.y)),w),step(abs(p.y-.32),w*.6)*step(abs(p.x-.5),.3));
       else if(i<2.5)ink=step(abs(abs(p.x-.5)-abs(p.y-.5)*.86),w);
       else ink=step(abs(p.x-.5),w);
     }
     base=mix(base,vec3(.03),ink*detail);
   }
   glow=base*(daylight?.22:.95)*(pose.z>.5?.0:1.);
 }else if(finish==${f.mirror}.){
   base=mix(base,vec3(.02),step(.9,-norm.y));
 }
 bool shell=finish==${f.paint}.;
 float lens=0.;
 if(shell){
   // Wear a black lower edge. Arches and sills of taller cars are clad.
   float hub=length(vec2(y-cabin.x,min(abs(z-body.z),abs(z-body.w))));
   float skirt=inside(y-(body.y>.92?.33:.245),px+.004);
   if(body.y>.92)skirt=max(skirt,inside(hub-cabin.x-.115,px+.004)*step(.9*body.y,side));
   float gap=0.,shade=0.;
   float flank=smoothstep(.45,.6,abs(norm.y)<.72&&side>body.y*.86?1.:0.);
   float arch=hub-cabin.x-.10;
   if(flank>.5&&detail>0.){
     // Door shuts, a rear door that steps round the arch, handles, filler.
     float doors=step(.27,y)*step(y,mix(cabin.y,cabin.z,.5)+.03);
     gap=line(z-door.x+.10*(y-.6),.0035,px)*doors;
     gap=max(gap,line(z-door.y+.02*(y-.6),.0035,px)*doors);
     float back=min(body.w+.30,door.z-.02);
     if(body.y<.95)gap=max(gap,line(max(abs(z-body.w)-.02,0.)>0.?min(hub-cabin.x-.15,99.):9.,.0035,px)*step(body.w,z)*doors*step(y,.80));
     if(body.y<.95)gap=max(gap,line(z-back+.0*y,.0035,px)*step(.80,y)*doors);
     gap=max(gap,line(y-.29,.0035,px)*step(body.w+cabin.x+.12,z)*step(z,door.x+.03));
     for(int i=0;i<2;i++){
       float at=(i==0?door.y+.17:back+.17);
       if(i==1&&body.y>.95)break;
       float d=slab(vec2(z-at,y-mix(cabin.y,cabin.z,.5)+.125),vec2(.105,.016),.014);
       shade=max(shade,inside(d-.012,px)*.30);
       base=mix(base,base*1.25+.05,inside(d,px)*detail);
     }
     if(local.x<0.)gap=max(gap,line(slab(vec2(z-body.w+.36,y-.80),vec2(.075,.075),.03),.003,px));
     // Indicator repeater and rubbing strip.
     base=mix(base,vec3(.03),line(y-mix(cabin.y,cabin.z,clamp((z+1.6)/2.6,0.,1.))+.004,.008,px)*step(door.w,z)*step(z,door.x));
   }
   if(norm.y>.5&&z>door.x-.1&&detail>0.){
     // Bonnet shut line and two pressed creases.
     gap=max(gap,line(side-body.y*.80+.05*(z-door.x),.0035,px)*step(z,hl-.24));
     gap=max(gap,line(z-hl+.22+.12*side*side,.0035,px)*step(side,body.y*.80));
   }
   // Round the corners by unrolling the plan of each end.
   float end=hl-abs(z);
   if(end<.62){
     bool nose=z>0.;
     vec4 at=nose?head:tail;
     float s=side+end*.55;
     float turned=smoothstep(.1,.4,abs(nose?1.-abs(norm.y):1.-abs(norm.y)));
     vec2 mid=vec2(.5*(at.x+at.y),.5*(at.z+at.w)),size=vec2(.5*(at.y-at.x),.5*(at.w-at.z));
     vec2 q=vec2(s,y)-mid;
     if(nose)q.y-=q.x*.10;
     float d=slab(q,size,min(size.x,size.y)*.6);
     lens=inside(d,px)*smoothstep(.12,.3,1.-abs(norm.y));
     float sides=sign(local.x);
     float blink=signal>.5&&(signal>2.5||(signal>1.5?sides<0.:sides>0.))?step(.5,fract(waveTime*1.45)):0.;
     if(nose){
       // Grille, lower intake, skid plate and fog lamp recess.
       bool van=body.y>.95;
       float grille=slab(vec2(side,y-mid.y+(van?.0:.055)),vec2(at.x-.05,van?.05:.075),.03);
       if(plate>10.)grille=slab(vec2(side,y-mid.y),vec2(at.x-.02,.026),.02);
       float intake=slab(vec2(side*(1.+.25*(y-.31)),y-.315),vec2(.58,.055),.03);
       float vent=slab(vec2(s-.86,y-.36),vec2(.085,.055),.03);
       float dark=max(max(inside(grille,px),inside(intake,px)),inside(vent,px));
       float slats=smoothstep(.25,.5,abs(fract(y*42.)-.5))*detail;
       base=mix(base,vec3(.012)+.05*slats,dark);
       flake*=1.-dark;coat*=1.-.75*dark;
       // The bumper meets the wings below the lamps.
       gap=max(gap,line(y-mid.y+size.y+.075,.0035,px)*step(at.x,s)*.7);
       base*=1.-.16*(1.-smoothstep(0.,.02,abs(y-.50)))*step(s,.62);
       vec3 bowl=vec3(.16,.17,.19);
       float strip=line(abs(q.y+q.x*.0)-size.y*.62,.011,px)*step(q.y,0.)+line(q.x+size.x*.86,.012,px);
       float eye1=length(vec2(q.x*1.+size.x*.18,q.y-.008))-size.y*.52,eye2=length(vec2(q.x-size.x*.38,q.y-.008))-size.y*.46;
       float cup=inside(min(eye1,eye2),px);
       bowl=mix(bowl*.35,vec3(.34,.36,.40),cup);
       vec3 lit=lamps?vec3(1.,.98,.93)*((strip*(daylight?.95:1.15))+cup*(daylight?.42:1.5)):vec3(0.);
       if(range>45.&&lamps)lit=mix(lit,vec3(daylight?.62:1.25),smoothstep(45.,110.,range));
       base=mix(base,bowl,lens);
       glow+=lens*lit;
       glow+=lens*blink*vec3(1.,.46,.05)*step(size.x*.45,q.x)*1.2;
     }else{
       float wide=(plate>8.&&body.y<.95)?line(y-mid.y-size.y*.35,.014,px)*step(side,at.x+.02):0.;
       vec3 ruby=vec3(.20,.008,.010)*(1.+.5*sin(q.x*190.)*detail);
       float ring=max(line(d+.018,.010,px),line(q.y,.008,px)*step(0.,-d-.01));
       float amber=step(size.x*.30,q.x)*step(q.y,0.);
       vec3 lit=vec3(0.);
       if(lamps)lit=vec3(1.,.055,.022)*((daylight?.26:.62)*mix(1.,ring*1.35+.35,detail)+brake*(.95*step(-size.y*.2,q.y)+.25));
       lens=max(lens,wide);
       base=mix(base,mix(ruby,vec3(.30,.10,.02),amber*detail),lens);
       glow+=lens*mix(lit,vec3(1.,.42,.03)*1.25,blink*max(amber,1.-detail));
       // Boot shut, plate recess, diffuser and reflectors.
       float recess=slab(vec2(side,y-(body.y>.95?.62:mid.y-.175)),vec2(.32,.085),.03);
       base*=1.-.35*inside(recess,px)*detail;
       gap=max(gap,line(abs(slab(vec2(side,y-1.10),vec2(body.y*.80,.52),.10)),.0035,px)*step(.45,y));
       if(body.y>.95)gap=max(gap,line(side,.004,px)*step(.5,y));
       float valance=inside(slab(vec2(side,y-.27),vec2(.62,.075),.04),px);
       base=mix(base,vec3(.02),valance);coat*=1.-.8*valance;flake*=1.-valance;
       base=mix(base,vec3(.42,.02,.015),inside(slab(vec2(s-.80,y-.40),vec2(.10,.016),.01),px));
     }
     // Fictional plates. Rear plates carry a lamp.
     vec2 tag=vec2(local.x*(nose?1.:-1.)/.47+.5,(y-(nose?.44:(body.y>.95?.62:mid.y-.175)))/.112+.5);
     if(tag.x>0.&&tag.x<1.&&tag.y>0.&&tag.y<1.&&turned>.0){
       vec3 ink=texture2D(registration,vec2(tag.x,((tag.x<${number(plateSplit)}?plate:digits)+tag.y)/16.)).rgb;
       base=mix(base,ink,detail+.6*(1.-detail));coat=.1;flake=0.;
       if(!daylight&&lamps&&!nose)glow+=ink*.34*(.6+.4*tag.y);
     }
     coat=mix(coat,1.3,lens);flake*=1.-lens;
   }
   base=mix(base,vec3(.034,.036,.04),skirt*(1.-lens));
   coat*=1.-.8*skirt;flake*=1.-skirt;
   base*=1.-.88*gap*detail-shade*detail;
   coat*=1.-gap*detail;
 }
 vec3 env=street(r,hit,range,sharp);
 vec3 c;
 if(sharp){
   vec3 outside=daylight?vec3(.40,.44,.48)*(.5+.5*hit):vec3(.075,.07,.08)+.55*lampLight;
   c=detail>0.?mix(vec3(.05,.058,.068)*(daylight?1.:.3),interior(local,inward,outside,hit),detail):vec3(.05,.058,.068)*(daylight?1.:.3);
   c*=vec3(.80,.90,.88);
   if(finish==${f.screen}.){
     // Black ceramic edge, heater lines and wipers.
     bool back=z<0.;
     float low=back?mix(cabin.y,cabin.z,0.)+.045:cabin.z+.085;
     float edge=max(inside(y-low,.012),inside(cabin.w-(back?.115:.085)-y,.012));
     c=mix(c,vec3(.012),edge*detail);
     if(back)c+=vec3(.05,.035,.02)*line((fract(y*24.)-.5)/24.,.0012,px)*detail*(1.-edge);
     if(back&&lamps&&brake>0.)glow+=vec3(1.,.05,.02)*brake*inside(slab(vec2(side,y-cabin.w+.135),vec2(.17,.012),.008),px);
     if(!back){
       float w=line(y-low-.02-.10*abs(fract((local.x+.62)/.72)-.0)*.45,.008,px)*step(side,.60);
       c*=1.-.75*w*detail;
     }
   }
   c=mix(c,env,min(1.,fresnel*1.25+(daylight?.10:.06)));
   c+=lampLight*.05;
 }else{
   // Flake gathers light near the mirror direction, a solid coat does not.
   vec3 h=normalize(sunVector+view);
   float broad=pow(max(0.,dot(n,h)),14.)*sun;
   c=base*light*(1.-.22*flake)+base*flake*(daylight?broad*1.1+.30*env:.35*env);
   c=mix(c,env,min(1.,coat*(fresnel*(daylight?1.15:1.7)+(daylight?.08:.16))));
   // The whole sky over a lit town reflects in a dark roof and shoulder.
   if(!daylight)c+=vec3(.040,.043,.056)*min(1.,coat)*(.35+.65*max(0.,n.y))*(1.-smoothstep(.1,.45,dot(base,vec3(.333))));
   c+=base*coat*.10*env;
 }
 float glint=pow(max(0.,dot(r,sunVector)),sharp?900.:420.)*hit;
 if(daylight)c+=vec3(1.,.95,.86)*glint*2.2*min(1.,coat)*min(1.,sunLight.r+.0);
 else if(range<40.&&coat>.3){
   // Lacquer returns the lamp itself, whatever the colour under it. This
   // second lookup is only worth it where a highlight is several pixels.
   c+=localLamp(world,n,view,7.)*.15*coat;
 }
 #ifdef SNOW
 if(finish!=${f.rubber}.&&finish!=${f.rim}.&&finish!=${f.well}.){
   vec3 up=vec3(n.x,n.y-(pose.z>.5?0.:.24),n.z);
   c=snowOn(c,up,eye);
 }
 #endif
 if(dot(glow,glow)>0.){
   selfLit=clamp(max(glow.r,glow.g),0.,1.);
   c=mix(c,vec3(0.),selfLit*.5)+glow;
 }
 gl_FragColor=vec4(airlight(eye,c),1.);
}`,
});

// One card per car carries the contact shadow, the sun shadow, the pools of
// its lamps and four lens halos. Premultiplied, so a single draw can both
// darken and brighten the road.
export const ground = new T.ShaderMaterial({
  defines: { MOVES: 1 },
  uniforms,
  transparent: true,
  depthWrite: false,
  ...onGround,
  side: T.DoubleSide, forceSinglePass: true,
  blending: T.CustomBlending,
  blendSrc: T.OneFactor,
  blendDst: T.OneMinusSrcAlphaFactor,
  vertexShader: `
attribute float part;
${instance}${outlines([...carDesigns, ...footings])}
uniform float roadFilm;
varying vec3 at;
varying vec2 where;
flat varying float kind;
flat varying vec4 body,state,lens;
flat varying vec3 foot,tint,viewer;
flat varying vec2 throwing;
void main(){
 int k=int(mod(style.x,8.));
 body=BODY[k];state=style;kind=part;
 float roof=CABIN[k].w;
 foot=instanceMatrix[3].xyz;
 bool lamps=style.w>0.;
 mat3 turn=mat3(instanceMatrix);
 if(part<.5){
   vec2 lean=(vec3(sunThrow(),0.).xzy*turn).xz;
   throwing=lean;tint=vec3(roof,CABIN[k].y,smoothstep(110.,380.,length(cameraPosition-foot)));
   vec2 low=vec2(-body.y-.6,-body.x-.7),high=-low;
   // In twilight the card has to hold both the shadow and the beams.
   vec2 box=high;
   if(dayMix>0.){low+=min(vec2(0.),lean*roof);high+=max(vec2(0.),lean*roof);}
   if(lampMix>0.&&(lamps||style.z>=6.)){low=min(low,vec2(-body.y-2.5,-body.x-2.3));high=max(high,vec2(body.y+2.5,body.x+14.));}
   // On a wet road the lamps at this end streak towards the eye. The mirror
   // point lies at the height ratio, and roughness draws it out from there.
   viewer=(cameraPosition-foot)*turn;
   bool nose=viewer.z>0.;
   vec4 lamp=nose?HEAD[k]:TAIL[k];
   lens=vec4(lamp.x*.62+min(lamp.y,body.y)*.38,.5*(lamp.z+lamp.w),(nose?1.:-1.)*body.x,0.);
   float away=length(viewer);
   if(roadFilm>.02&&lampMix>0.&&lamps&&away<140.){
     lens.w=roadFilm*(1.-smoothstep(90.,140.,away));
     vec2 path=viewer.xz-vec2(0.,lens.z);
     path*=min(.8,2.6*lens.y/(lens.y+max(.4,viewer.y)));
     path*=min(1.,16./max(.1,length(path)));
     vec2 end=vec2(0.,lens.z)+path;
     low=min(low,end-vec2(body.y+.4,.4));high=max(high,end+vec2(body.y+.4,.4));
   }
   vec2 q=mix(low,high,position.xz);
   if(lampMix<=0.){
     // Lay the card along a long shadow where that covers less ground.
     float reach=length(lean)*roof;
     vec2 dir=normalize(lean+1e-5),side=vec2(-dir.y,dir.x),half_=vec2(dot(abs(dir),box),dot(abs(side),box));
     if(2.*half_.y*(2.*half_.x+reach)<(high.x-low.x)*(high.y-low.y))
       q=dir*mix(-half_.x,half_.x+reach,position.x)+side*mix(-half_.y,half_.y,position.z);
   }
   at=vec3(q.x,0.,q.y);
   float lift=.045+.004*max(0.,q.y-3.);
   where=(turn*at).xz+foot.xz;
   gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(q.x,lift,q.y,1.);
   return;
 }
 // Lens halos face the camera and fade as the beam turns away.
 float front=part<2.5?1.:-1.,hand=mod(part,2.)<.5?1.:-1.;
 vec4 lamp=part<2.5?HEAD[k]:TAIL[k];
 lens=vec4(0.);viewer=vec3(0.);
 vec3 p=vec3(hand*(lamp.x*.62+min(lamp.y,body.y)*.38),.5*(lamp.z+lamp.w),front*(body.x-.02));
 p.y+=p.z*motion.z-p.x*motion.w;
 // A bicycle carries its lamps inside its wheels, a scooter high and low.
 if(body.y<.5)p.yz=front>0.?vec2(.9+.09*motion.x,.42):vec2(.69-.44*motion.x,-.75);
 vec4 w=instanceMatrix*vec4(p,1.);
 vec3 eye=cameraPosition-w.xyz;
 float range=length(eye);
 float aim=dot(eye/range,normalize(instanceMatrix[2].xyz)*front);
 float power=part<2.5?smoothstep(.10,.98,aim):.55*smoothstep(-.05,.6,aim)*(1.+1.3*min(1.,mod(style.z,2.)));
 // From the air the beams point elsewhere, yet every lens still scatters some
 // light upwards. It keeps a street legible as two strings of lamps.
 float aloft=smoothstep(110.,380.,range);
 power=max(power,(part<2.5?1.15:.95)*aloft);
 power*=lampMix+(1.-lampMix)*(part<2.5?.16:.10*min(1.,mod(style.z,2.)));
 if(!lamps||range<1.2)power=0.;
 tint=part<2.5?vec3(.86,.93,1.):vec3(1.,.07,.03);
 tint*=power*style.y;
 bool cycle=body.y<.5;
 float size=((part<2.5?.34:.25)+range*.0052)*(cycle?.45:1.+.6*aloft);
 vec4 v=viewMatrix*vec4(w.xyz+eye/range*.22,1.);
 vec2 c=position.xz*2.-1.;
 v.xy+=c*size*(power>.004?1.:0.);
 at=vec3(c,0.);throwing=where=vec2(0.);
 gl_Position=projectionMatrix*v;
}`,
  fragmentShader: `
uniform bool daylight;
uniform float roadFilm,waveTime;
varying vec3 at;
varying vec2 where;
flat varying float kind;
flat varying vec4 body,state,lens;
flat varying vec3 foot,tint,viewer;
flat varying vec2 throwing;
${sunlightGLSL}
float sweep(vec2 q,vec2 size,vec2 reach,float soft){
 vec2 axis=normalize(vec2(-reach.y,reach.x)+1e-5);
 vec2 c=q-reach*.5;
 vec2 b=abs(c)-size-abs(reach)*.5;
 float edge=max(max(b.x,b.y),abs(dot(c,axis))-dot(abs(axis),size));
 return 1.-smoothstep(-soft,soft,edge);
}
void main(){
 if(kind>.5){
   float d=dot(at.xy,at.xy);
   if(d>1.)discard;
   float core=exp(-d*26.),veil=(1.-d)*(1.-d);
   float streak=exp(-abs(at.y)*26.)*(1.-abs(at.x))*.35;
   selfLit=1.;
   gl_FragColor=vec4(tint*(core*.85+veil*.16+streak*veil),0.);
   return;
 }
 vec2 q=at.xz,a=abs(q);
 vec2 d=max(a-vec2(body.y-.16,body.x-.22),0.);
 float under=1.-smoothstep(0.,.52,length(d));
 float wheel=min(length((a-vec2(body.y-.13,0.)-vec2(0.,q.y>0.?body.z:-body.w))*vec2(1.4,1.)),9.);
 float dark=max(under*.80,(1.-smoothstep(.10,.42,wheel))*.85);
 vec3 glow=vec3(0.);
 if(daylight){
   // Only sunlit paving can show the shadow. A long one may reach into that
   // of a house. One comparison tells.
   sunCoarse=true;
   float sun=exposureAt(vec3(where.x,foot.y+.4,where.y),vec3(0.,1.,0.),1.)*min(1.,sunLight.r)*sunThrown();
   vec2 low=vec2(body.y-.04,body.x-.06);
   float thrown=max(sweep(q,low,throwing*tint.y,.05),
     sweep(q-vec2(0.,-.22)-throwing*tint.y*.9,vec2(body.y-.26,body.x*.52),throwing*(tint.x-tint.y*.9),.07));
   dark=1.-(1.-dark)*(1.-.60*thrown*sun);
   gl_FragColor=vec4(vec3(.030,.047,.075)*dark*state.y,dark*state.y);
   return;
 }
 if(state.w>0.){
   float ahead=q.y-body.x+.05;
   if(ahead>0.){
     // Dipped beams: a bright foreground, a flat cutoff, a kerbside kick.
     float width=.42+ahead*.21;
     float pair=(body.y<.5?.3:1.)*exp(-pow((a.x-body.y*.68)/width,2.))+.35*exp(-pow(a.x/(1.1+ahead*.22),2.));
     float limit=11.5+2.*smoothstep(.0,2.5,-q.x);
     float throwLight=smoothstep(.1,1.7,ahead)*(1.-smoothstep(limit*.42,limit,ahead))/(1.+ahead*.085);
     float side=1.-smoothstep(body.y+1.5,body.y+2.4,a.x);
     glow=vec3(.19,.198,.208)*pair*throwLight*side*(1.+.5*roadFilm);
   }
   float behind=-q.y-body.x+.12;
   if(behind>0.){
     float pool=(body.y<.5?.25:1.)*exp(-pow((a.x-body.y*.66)/.62,2.)-behind*1.15)*smoothstep(0.,.25,behind);
     glow+=vec3(.31,.016,.008)*pool*(.55+1.5*min(1.,mod(state.z,2.)))*(1.+roadFilm);
   }
   if(lens.w>0.){
     // The film scatters around the mirror direction. At a grazing view the
     // same lobe becomes a long streak without any extra shape.
     vec3 p=vec3(q.x,0.,q.y),toEye=normalize(viewer-p);
     vec2 place=foot.xz+q;
     float grain=.5+.25*(sin(place.x*7.3+place.y*3.1)+sin(place.y*9.7-place.x*4.3+2.*sin(place.x*1.9)));
     float streak=0.;
     for(int i=0;i<2;i++){
       vec3 h=normalize(normalize(vec3(i==0?lens.x:-lens.x,lens.yz)-p)+toEye);
       streak+=exp(-dot(h.xz,h.xz)/max(.0001,h.y*h.y)*(32.+46.*grain));
     }
     float schlick=.10+.90*pow(1.-max(0.,toEye.y),5.);
     bool nose=lens.z>0.;
     vec3 lamp=nose?vec3(1.05,1.08,1.12):vec3(1.,.055,.025)*(.62+.9*min(1.,mod(state.z,2.)));
     float aim=smoothstep(.02,.55,abs(toEye.z))*smoothstep(-.4,.25,nose?q.y-body.x:-q.y-body.x);
     glow+=lamp*streak*schlick*aim*lens.w*(.45+.75*grain)*1.5;
   }
 }
  // Amber lamps tint the road around a stopped van.
 if(state.z>=6.){
   float round=length(max(a-body.yx*.8,0.)),beat=step(.5,fract(waveTime*1.45));
   glow+=vec3(.30,.135,.016)*exp(-round*round*.9)*beat*(1.-smoothstep(body.y+1.6,body.y+2.4,a.x));
 }
 // A street full of beams still shows as a pale ribbon from the air.
 glow*=1.+2.2*tint.z;
 gl_FragColor=vec4(vec3(.010,.011,.020)*dark*state.y+glow*state.y*(1.-dark),dark*state.y*.92);
}`,
});

// Small fictional registrations, shared by every car. The letters come from one
// row and the digits from another, which makes 256 plates out of 16.
export function registrationSheet() {
  const sheet = document.createElement("canvas"), rows = 16;
  sheet.width = 192;
  sheet.height = rows * 48;
  const ctx = sheet.getContext("2d");
  const words = ["SIM", "VIS", "HSL", "MAP", "CIT", "DAY", "GEO", "KEY", "LOD", "NET", "PIX", "RAY", "SKY", "SUN", "TEX", "ZIP"];
  for (let i = 0; i < rows; i++) {
    const y = i * 48;
    ctx.fillStyle = "#14181b";
    ctx.fillRect(0, y, 192, 48);
    ctx.fillStyle = "#e9ebe8";
    ctx.fillRect(2, y + 2, 188, 44);
    ctx.fillStyle = "#214c99";
    ctx.fillRect(2, y + 2, 20, 44);
    ctx.fillStyle = "white";
    ctx.font = "bold 10px Arial";
    ctx.textAlign = "center";
    ctx.fillText("FIN", 12, y + 39);
    ctx.fillStyle = "#101416";
    ctx.font = "bold 35px Arial";
    ctx.textAlign = "right";
    ctx.fillText(words[i], plateSplit * 192, y + 37, 70);
    ctx.textAlign = "left";
    ctx.fillText("-" + (101 + ((347 * i) % 893)), plateSplit * 192, y + 37, 80);
  }
  const map = pictureOnly(new T.CanvasTexture(sheet));
  map.anisotropy = 4;
  uniforms.registration.value = map;
  return map;
}
