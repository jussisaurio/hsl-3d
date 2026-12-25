import{a8 as ye,co as Ae,r as Se,z as Ce,aT as Fe,D as Te,cn as re,C as Ie,aa as De,an as ce,cm as de,cl as Oe,g as Ee,ck as _e}from"./core-BkOVT5Ga.js";import{r as L,c as A,a as Re,i as Be}from"./road-car-BxvHQ4fO.js";import{bO as Pe,ar as Ne,bP as We,bQ as Ge,bR as Ue,bd as Ve,bS as fe,bT as Ye}from"./index-D1hIROYf.js";import{j as je,w as He,b as Ke,c as Ze}from"./three-B0yUZc18.js";import{f as Xe}from"./road-footings-B7-1hThJ.js";import{carFinish as x}from"./car-model-BbUkiNj0.js";import{e as Qe,l as Je,d as xe,f as et,b as tt,n as at,Z as pe}from"./kauppatori-C8aQz7XX.js";import{u as _}from"./fleet-buffers-D9Jdkqx0.js";import{trafficRadius as ot,trafficOpacity as it}from"./street-traffic-DC37X9u-.js";import"./vehicle-datum-BI5ijPIe.js";import"./coach-_CHf2vE4.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";import"./BufferGeometryUtils-Rs_SVsTN.js";import"./traffic-motion-DfhOB_1k.js";import"./traffic-routes-DvG0cu5F.js";import"./street-random-BXc0GSDN.js";import"./signal-cycle-DJ2pfZrc.js";function me(e,a,i,n,l,h){const p=1/Math.sqrt(L.supportLength*L.supportLength+l*l),k=1/Math.sqrt(L.supportWidth*L.supportWidth+h*h),m=L.supportLength*p,w=l*p,d=n.dz,b=n.dx,q=L.supportWidth*k,M=h*k;e[a]=d*q+b*M*w,e[a+1]=m*M,e[a+2]=d*M*w-b*q,e[a+3]=0,e[a+4]=b*q*w-d*M,e[a+5]=m*q,e[a+6]=b*M+d*q*w,e[a+7]=0,e[a+8]=m*b,e[a+9]=-w,e[a+10]=m*d,e[a+11]=0,e[a+12]=i.x,e[a+13]=i.y,e[a+14]=i.z,e[a+15]=1}const Y=e=>Number(e).toFixed(3),O=(e,a,i)=>`const vec4 ${e}[${i.length}]=vec4[${i.length}](${i.map(n=>`vec4(${a(n).map(Y)})`)});`,j=e=>[O("BODY",a=>[a.half,a.width,a.front,a.rear],e),O("CABIN",a=>[a.radius,a.belt[0],a.belt[1],a.top[3][1]],e),O("HEAD",a=>a.lamps.slice(0,4),e),O("TAIL",a=>a.lamps.slice(4),e)].join(`
`),nt=O("DOOR",e=>[e.top[5][0]-(e.cargo?.3:.16),e.pillars[0],e.pillars[1],e.top[1][0]],A),H=100/192,ve=`
attribute vec4 style;   // packed design, opacity, brake and indicators, lamps and pace
attribute vec4 motion;  // wheel turn, steering, pitch, roll
`,Z={daylight:Ke,waveTime:He,registration:{value:null},...je,...Je,...Ne,...Qe,...Pe},st=new ye({defines:{MOVES:1},uniforms:Z,vertexShader:`
attribute float corner;
attribute vec4 ${A.slice(1).map((e,a)=>"design"+(a+1))};
${ve}${j(A)}
varying vec3 world,norm,local,inward;
flat varying vec3 pigment;
flat varying float finish,spin;
flat varying vec4 state;
void main(){
float code=style.x;
int k=int(mod(code,8.));
vec4 g=vec4(position,corner);
 ${A.slice(1).map((e,a)=>`if(k==${a+1})g=design${a+1};`).join("else ")}
float taxi=mod(floor(code/8.),2.);
finish=floor(g.w/1048576.);
float packed=g.w-finish*1048576.;
vec2 o=vec2(floor(packed/1024.),mod(packed,1024.))/511.5-1.;
vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);
if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.);
n=normalize(n);
vec4 body=BODY[k],cabin=CABIN[k];
vec3 p=g.xyz;
if(finish==${x.sign}.&&taxi<.5)p.y=.6;
local=p;
if(finish==${x.rubber}.||finish==${x.rim}.){
float side=p.x<0.?-1.:1.,axle=p.z>0.?body.z:body.w;
vec2 hub=vec2(side*(body.y-${Y(.125)}),axle);
vec3 q=vec3(p.x-hub.x,p.y,p.z-hub.y);
local=vec3(q.x*side,q.y-cabin.x,q.z);
if(p.z>0.){
float c=cos(motion.y),s=sin(motion.y);
q.xz=vec2(c*q.x+s*q.z,c*q.z-s*q.x);
n.xz=vec2(c*n.x+s*n.z,c*n.z-s*n.x);
p.xz=hub+q.xz;
}
}else{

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
}`,fragmentShader:`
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


${j(A)}
${nt}
float plate,digits;
vec4 body,cabin,head,tail,door,pose;
void known(){
float code=state.x;
int k=int(mod(code,8.));
body=BODY[k];cabin=CABIN[k];head=HEAD[k];tail=TAIL[k];door=DOOR[k];
plate=mod(floor(code/16.),16.);digits=floor(code/1024.);

pose=vec4(spin,mod(floor(code/256.),2.),mod(floor(code/512.),2.),mod(floor(code/8.),2.));
}
${xe}
${et}
${We}
${tt}
${at}
float line(float d,float w,float px){return (1.-smoothstep(w,w+px,abs(d)))*w/(w+px*.5);}
float inside(float d,float px){return 1.-smoothstep(-px,px,d);}
float slab(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}


vec3 street(vec3 r,float hit,float range,bool sharp){
vec3 road=daylight?vec3(.27,.265,.26)*(.62+.38*hit):vec3(.21,.17,.155);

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


glass=mix(.26,glass,sharp?1.-smoothstep(.22,.75,fwidth(r.y)*26.):0.);
float lit=!sharp?.24:step(.70,fract(sin(dot(floor(cell),vec2(3.1,7.7))+block)*91.7));
wall=mix(wall,daylight?vec3(.12,.15,.19):mix(vec3(.02,.025,.04),vec3(1.05,.68,.32),lit),glass);
vec3 env=mix(wall,above,smoothstep(roof-(sharp?.02:.09),roof+(sharp?.02:.09),h));
if(!daylight){

vec2 bulb=vec2((fract(az*.875+world.x*.043+world.z*.051)-.5)*.42,h-.50);
env+=vec3(1.5,1.02,.58)*exp(-dot(bulb,bulb)*(sharp?900.:260.));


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


vec3 interior(vec3 at,vec3 ray,vec3 outside,float hit){
vec3 cloth=daylight?vec3(.075,.078,.085)*(.7+.6*hit):vec3(.012,.013,.018);
float waist=mix(cabin.y,cabin.z,.5);
ray=normalize(ray);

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

if(!daylight){
if(range<96.)lampLight=1.9*localLamp(world,n,view,0.);
lampLight+=passingLight(world,n);
}

float open=finish==${x.rubber}.||finish==${x.rim}.?.62:mix(.45,1.,smoothstep(.12,.62,y+max(0.,n.y)));
vec3 light=(fill*open+key)+lampLight*open;
vec3 base=pigment,glow=vec3(0.);
float coat=1.,polish=1.,flake=pose.y;
bool sharp=finish==${x.glass}.||finish==${x.screen}.;
if(finish==${x.well}.){base=vec3(.018);coat=0.;flake=0.;}
else if(finish==${x.trim}.){base=vec3(.035,.037,.042);coat=.35;flake=0.;}
else if(finish==${x.rubber}.){
float d=length(local.yz);
base=vec3(.034,.035,.038)*(1.+.25*detail*sin(d*330.))+.03*detail*line(d-cabin.x*.86,.004,px);
coat=.12;flake=0.;
}else if(finish==${x.rim}.){
float R=cabin.x*.69,d=length(local.yz)/R;
float turn=atan(local.z,local.y)-pose.x;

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

base=mix(base,vec3(.14,.135,.13),(1.-metal)*(1.-smoothstep(.62,.66,d))*.8);
float bolts=length(vec2(d-.17,(fract(turn*.7957747)-.5)*1.2566*.17));
base*=1.-.7*detail*(1.-smoothstep(.025,.04,bolts))*(1.-blur);
base*=.72+.28*smoothstep(.2,1.,d);
n=normalize(n+.35*norm.y);
coat=.5*metal;flake=metal;
}else if(finish==${x.sign}.){

base=vec3(.95,.70,.08);
coat=.2;flake=0.;
vec2 q=vec2(local.x*(z>.02?1.:-1.)/.44+.5,(y-cabin.w-.075)/.078+.5);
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
}else if(finish==${x.mirror}.){
base=mix(base,vec3(.02),step(.9,-norm.y));
}
bool shell=finish==${x.paint}.;
float lens=0.;
if(shell){

float hub=length(vec2(y-cabin.x,min(abs(z-body.z),abs(z-body.w))));
float skirt=inside(y-(body.y>.92?.33:.245),px+.004);
if(body.y>.92)skirt=max(skirt,inside(hub-cabin.x-.115,px+.004)*step(.9*body.y,side));
float gap=0.,shade=0.;
float flank=smoothstep(.45,.6,abs(norm.y)<.72&&side>body.y*.86?1.:0.);
float arch=hub-cabin.x-.10;
if(flank>.5&&detail>0.){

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

base=mix(base,vec3(.03),line(y-mix(cabin.y,cabin.z,clamp((z+1.6)/2.6,0.,1.))+.004,.008,px)*step(door.w,z)*step(z,door.x));
}
if(norm.y>.5&&z>door.x-.1&&detail>0.){

gap=max(gap,line(side-body.y*.80+.05*(z-door.x),.0035,px)*step(z,hl-.24));
gap=max(gap,line(z-hl+.22+.12*side*side,.0035,px)*step(side,body.y*.80));
}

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

bool van=body.y>.95;
float grille=slab(vec2(side,y-mid.y+(van?.0:.055)),vec2(at.x-.05,van?.05:.075),.03);
if(plate>10.)grille=slab(vec2(side,y-mid.y),vec2(at.x-.02,.026),.02);
float intake=slab(vec2(side*(1.+.25*(y-.31)),y-.315),vec2(.58,.055),.03);
float vent=slab(vec2(s-.86,y-.36),vec2(.085,.055),.03);
float dark=max(max(inside(grille,px),inside(intake,px)),inside(vent,px));
float slats=smoothstep(.25,.5,abs(fract(y*42.)-.5))*detail;
base=mix(base,vec3(.012)+.05*slats,dark);
flake*=1.-dark;coat*=1.-.75*dark;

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

float recess=slab(vec2(side,y-(body.y>.95?.62:mid.y-.175)),vec2(.32,.085),.03);
base*=1.-.35*inside(recess,px)*detail;
gap=max(gap,line(abs(slab(vec2(side,y-1.10),vec2(body.y*.80,.52),.10)),.0035,px)*step(.45,y));
if(body.y>.95)gap=max(gap,line(side,.004,px)*step(.5,y));
float valance=inside(slab(vec2(side,y-.27),vec2(.62,.075),.04),px);
base=mix(base,vec3(.02),valance);coat*=1.-.8*valance;flake*=1.-valance;
base=mix(base,vec3(.42,.02,.015),inside(slab(vec2(s-.80,y-.40),vec2(.10,.016),.01),px));
}

vec2 tag=vec2(local.x*(nose?1.:-1.)/.47+.5,(y-(nose?.44:(body.y>.95?.62:mid.y-.175)))/.112+.5);
if(tag.x>0.&&tag.x<1.&&tag.y>0.&&tag.y<1.&&turned>.0){
vec3 ink=texture2D(registration,vec2(tag.x,((tag.x<${Y(H)}?plate:digits)+tag.y)/16.)).rgb;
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
if(finish==${x.screen}.){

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

vec3 h=normalize(sunVector+view);
float broad=pow(max(0.,dot(n,h)),14.)*sun;
c=base*light*(1.-.22*flake)+base*flake*(daylight?broad*1.1+.30*env:.35*env);
c=mix(c,env,min(1.,coat*(fresnel*(daylight?1.15:1.7)+(daylight?.08:.16))));

if(!daylight)c+=vec3(.040,.043,.056)*min(1.,coat)*(.35+.65*max(0.,n.y))*(1.-smoothstep(.1,.45,dot(base,vec3(.333))));
c+=base*coat*.10*env;
}
float glint=pow(max(0.,dot(r,sunVector)),sharp?900.:420.)*hit;
if(daylight)c+=vec3(1.,.95,.86)*glint*2.2*min(1.,coat)*min(1.,sunLight.r+.0);
else if(range<40.&&coat>.3){


c+=localLamp(world,n,view,7.)*.15*coat;
}
#ifdef SNOW
if(finish!=${x.rubber}.&&finish!=${x.rim}.&&finish!=${x.well}.){
vec3 up=vec3(n.x,n.y-(pose.z>.5?0.:.24),n.z);
c=snowOn(c,up,eye);
}
#endif
if(dot(glow,glow)>0.){
selfLit=clamp(max(glow.r,glow.g),0.,1.);
c=mix(c,vec3(0.),selfLit*.5)+glow;
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),lt=new ye({defines:{MOVES:1},uniforms:Z,transparent:!0,depthWrite:!1,...Ge,side:Te,blending:Fe,blendSrc:Ce,blendDst:Se,vertexShader:`
attribute float part;
${ve}${j([...A,...Xe])}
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

vec2 box=high;
if(dayMix>0.){low+=min(vec2(0.),lean*roof);high+=max(vec2(0.),lean*roof);}
if(lampMix>0.&&(lamps||style.z>=6.)){low=min(low,vec2(-body.y-2.5,-body.x-2.3));high=max(high,vec2(body.y+2.5,body.x+14.));}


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

float front=part<2.5?1.:-1.,hand=mod(part,2.)<.5?1.:-1.;
vec4 lamp=part<2.5?HEAD[k]:TAIL[k];
lens=vec4(0.);viewer=vec3(0.);
vec3 p=vec3(hand*(lamp.x*.62+min(lamp.y,body.y)*.38),.5*(lamp.z+lamp.w),front*(body.x-.02));
p.y+=p.z*motion.z-p.x*motion.w;

if(body.y<.5)p.yz=front>0.?vec2(.9+.09*motion.x,.42):vec2(.69-.44*motion.x,-.75);
vec4 w=instanceMatrix*vec4(p,1.);
vec3 eye=cameraPosition-w.xyz;
float range=length(eye);
float aim=dot(eye/range,normalize(instanceMatrix[2].xyz)*front);
float power=part<2.5?smoothstep(.10,.98,aim):.55*smoothstep(-.05,.6,aim)*(1.+1.3*min(1.,mod(style.z,2.)));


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
}`,fragmentShader:`
uniform bool daylight;
uniform float roadFilm,waveTime;
varying vec3 at;
varying vec2 where;
flat varying float kind;
flat varying vec4 body,state,lens;
flat varying vec3 foot,tint,viewer;
flat varying vec2 throwing;
${xe}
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

if(state.z>=6.){
float round=length(max(a-body.yx*.8,0.)),beat=step(.5,fract(waveTime*1.45));
glow+=vec3(.30,.135,.016)*exp(-round*round*.9)*beat*(1.-smoothstep(body.y+1.6,body.y+2.4,a.x));
}

glow*=1.+2.2*tint.z;
gl_FragColor=vec4(vec3(.010,.011,.020)*dark*state.y+glow*state.y*(1.-dark),dark*state.y*.92);
}`});function rt(){const e=document.createElement("canvas"),a=16;e.width=192,e.height=a*48;const i=e.getContext("2d"),n=["SIM","VIS","HSL","MAP","CIT","DAY","GEO","KEY","LOD","NET","PIX","RAY","SKY","SUN","TEX","ZIP"];for(let h=0;h<a;h++){const p=h*48;i.fillStyle="#14181b",i.fillRect(0,p,192,48),i.fillStyle="#e9ebe8",i.fillRect(2,p+2,188,44),i.fillStyle="#214c99",i.fillRect(2,p+2,20,44),i.fillStyle="white",i.font="bold 10px Arial",i.textAlign="center",i.fillText("FIN",12,p+39),i.fillStyle="#101416",i.font="bold 35px Arial",i.textAlign="right",i.fillText(n[h],H*192,p+37,70),i.textAlign="left",i.fillText("-"+(101+347*h%893),H*192,p+37,80)}const l=new Ae(e);return l.anisotropy=4,Z.registration.value=l,l}const S=[[[.27,.285,.305],1,17],[[.53,.55,.57],1,15],[[.045,.048,.054],0,11],[[.07,.078,.092],1,9],[[.8,.805,.8],0,17],[[.075,.135,.25],1,9],[[.17,.27,.39],1,5],[[.5,.055,.05],0,6],[[.3,.05,.06],1,3],[[.32,.29,.25],1,4],[[.14,.2,.17],1,3],[[.6,.56,.47],1,1]],ct=S.reduce((e,[,,a])=>e+a,0);function dt(e,a){if(a&&e<.62)return S[4];let i=(a?(e-.62)/.38:e)*ct;return S.find(([,,n])=>(i-=n)<0)??S[0]}const ft=[S[3],S[1],S[4],S[0]];function pt({shape:e,paint:a},i=!1){const n=Re(e),l=!i&&Be(e),[h,p]=l?ft[Math.floor(a*4)]:dt(a,A[n].cargo),k=Math.floor(a*7919%16),m=Math.floor(a*104729%16);return{kind:n,rgb:h,code:n+8*l+16*k+256*p+512*i+1024*m}}const mt=e=>e?[[15,24],[44,90],[120,260],[1/0,700]]:[[24,48],[72,180],[190,420],[1/0,1800]],yt=Math.PI*2,xt=1600,vt=620,ht=1150,bt=6;function Gt(e,a,i){const n=rt(),l=mt(i).map(([t,o],r)=>{const s=new re(a[r],st,o);return s.name="Cars "+r,s.setColorAt(0,new Ie),{mesh:s,range:t,capacity:o}}),h=l.reduce((t,{capacity:o})=>t+o,0)+120,p=new De,k=[],m=[],w=[];for(let t=0;t<5;t++){w.push(...[0,2,1,1,2,3].map(o=>t*4+o));for(const[o,r]of[[0,0],[1,0],[0,1],[1,1]])k.push(o,0,r),m.push(t)}p.setAttribute("position",new ce(k,3)),p.setAttribute("part",new ce(m,1)),p.setIndex(w);const d=new re(p,lt,h);d.name="Car shadows and lamps";for(const t of[...l.map(({mesh:o})=>o),d]){t.count=0,t.visible=t.frustumCulled=!1,t.instanceMatrix.setUsage(de);for(const o of["style","motion"]){const r=new Oe(new Float32Array(t.instanceMatrix.count*4),4);t.geometry.setAttribute(o,r.setUsage(de))}e.add(t)}const b=new Ee,q=new _e(b,6),M=L.supportLength/2,T=L.supportWidth/2,E=new Float32Array(16),g=new Float32Array(4),z=new Float32Array(4);let R,B,C,D;const P=(t,o)=>{if(R&&fe(R,t,o,0,6)&&(!C||C.planes&&fe(C.planes,t,o,0,6)))return!0},X=()=>B&&!B.intersectsSphere(q)&&!(C!=null&&C.intersectsSphere(q));function Q(t,o,r){const s=pe(t.dx,t.dz),f=s(o+M*t.dx,r+M*t.dz),v=s(o-M*t.dx,r-M*t.dz);return b.set(o,(f+v)/2+.018,r),v-f}const J=(t,o,r)=>{const s=pe(t.dx,t.dz),f=s(o+T*t.dz,r-T*t.dx)-s(o-T*t.dz,r+T*t.dx);return 2*T*Math.tan(Ue(Math.atan2(f,2*T),Ye.car.across))};function N(t,o,r){const{style:s,motion:f}=t.geometry.attributes,v=o*16,$=o*4,c=t.instanceMatrix.array;for(let y=0;y<16;y++)c[v+y]=E[y];for(let y=0;y<4;y++)s.array[$+y]=g[y],f.array[$+y]=z[y];if(r)for(let y=0;y<3;y++)t.instanceColor.array[o*3+y]=r[y]}function ee(t,o,r){let s=0;for(;s<3&&!Ve(t,l[s].range,o<=s,l[s].range*.15);)s++;for(;s<3&&l[s].mesh.count>=l[s].capacity;)s++;const{mesh:f,capacity:v}=l[s];return f.count>=v||(N(f,f.count++,r),t<(g[3]>0&&Ze()?ht:vt)&&N(d,d.count++)),s}let te=0;function be(){const t={};return function(r,s){const f=performance.now()/1e3,v=Math.min(.1,Math.max(.001,f-te));te=f;const $=ot(s.range);for(const c of r){const{x:y,z:oe}=c;if(P(y,oe))continue;const ie=it(c,s,$);if(ie<=.01)continue;const u=c.drawn??(c.drawn={look:pt(c),level:0,pace:0,dive:0,glow:0,seen:0}),W=u.look,I=A[W.kind],ne=Math.hypot(y-D.x,oe-D.z),se=c.samples&&ne<140,F=se?kt(c,I.rear,Math.min(1,(140-ne)/30),t):c,qe=Q(F,F.x,F.z);if(X())continue;me(E,0,b,F,qe,J(F,F.x,F.z));const Me=b.distanceTo(D),G=f-u.seen>.5;u.seen=f;const $e=G?1:1-Math.exp(-v*5),Le=G?0:Math.max(-5,Math.min(3,(c.speed-u.pace)/v));u.pace=c.speed,u.dive+=(Le-u.dive)*$e,u.glow+=(+c.braking-u.glow)*(G?1:1-Math.exp(-v*(c.braking?18:9)));let U=0,le=0;se&&(U=he(c,I.rear-1.5,I.rear+1.5)/3,le=ut(c)),g[0]=W.code,g[1]=ie,g[2]=Math.min(.99,u.glow)+le,g[3]=1+Math.min(.99,c.speed/26),z[0]=c.t/I.radius%yt,z[1]=Math.max(-.55,Math.min(.55,Math.atan(U*(I.front-I.rear)))),z[2]=Math.max(-.028,Math.min(.022,u.dive*.0062)),z[3]=Math.max(-.045,Math.min(.045,-U*c.speed*c.speed*.014)),u.level=ee(Me,u.level,W.rgb)}}}function ge(){for(const{mesh:t}of l)ae(t);ae(d)}function ae(t){const o=t.count;if(t.visible=o>0,!o)return;const{style:r,motion:s}=t.geometry.attributes;_(t.instanceMatrix,o),_(r,o),_(s,o),t.instanceColor&&_(t.instanceColor,o)}function we(t,o,r){D=t,B=o,R=o==null?void 0:o.planes,C=r;for(const{mesh:s}of l)s.count=0,s.visible=!1;d.count=0,d.visible=!1}function ze(t,o){const{x:r,z:s}=t;if(P(r,s))return;b.set(r,t.matrix[13],s);const f=b.distanceTo(D);if(o*=Math.min(1,(xt-f)/300),!(o<=.01||X())){for(let v=0;v<16;v++)E[v]=t.matrix[v];g[0]=t.look.code,g[1]=o,g[2]=t.hazard?bt:0,g[3]=0,z[0]=t.spin,z[1]=t.steer,z[2]=z[3]=0,t.level=ee(f,t.level,t.look.rgb)}}function ue(t,o,r,s=0,f=0,v=0){if(!(d.count>=d.instanceMatrix.count)){for(let $=0;$<16;$++)E[$]=t[$];g[0]=o,g[1]=r,g[2]=s,g[3]=f,z[0]=v,z[1]=z[2]=z[3]=0,N(d,d.count++)}}function ke(t){const o=Q(t,t.x,t.z);me(t.matrix??(t.matrix=new Float32Array(16)),0,b,t,o,J(t,t.x,t.z))}return{map:n,moving:be,begin:we,park:ze,place:ke,shade:ue,hidden:P,finish:ge,group:e}}const V=5,gt=2;function K({samples:e,t:a,length:i},n,l){const h=Math.max(0,Math.min(i,a+n))/gt,p=Math.min(Math.floor(h),e.length/V-2),k=h-p,m=p*V,w=m+V,d=e[m+3]+(e[w+3]-e[m+3])*k,b=e[m+4]+(e[w+4]-e[m+4])*k,q=1/Math.hypot(d,b);return l.x=e[m]+(e[w]-e[m])*k,l.z=e[m+1]+(e[w+1]-e[m+1])*k,l.dx=d*q,l.dz=b*q,l}const wt={},zt={};function he(e,a,i){const n=K(e,a,wt),l=K(e,i,zt);return n.dz*l.dx-n.dx*l.dz}function ut(e){const a=he(e,-1,24);return a>.5?2:a<-.5?4:0}function kt(e,a,i,n){K(e,a,n),n.x+=(e.x-n.x+n.dx*a)*(1-i)-n.dx*a,n.z+=(e.z-n.z+n.dz*a)*(1-i)-n.dz*a,n.dx+=(e.dx-n.dx)*(1-i),n.dz+=(e.dz-n.dz)*(1-i);const l=1/Math.hypot(n.dx,n.dz);return n.dx*=l,n.dz*=l,n}export{Gt as carFleet,pt as carLook,he as curve,ut as indicator,kt as rolling};
