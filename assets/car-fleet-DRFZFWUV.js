import{a8 as be,cy as Te,r as Oe,z as Ee,aT as Be,D as Re,ck as pe,C as _e,aa as Pe,an as ye,cj as me,ci as We,g as Ue,cg as je}from"./core-bq6CZGIr.js";import{r as L,c as F,a as Ne,i as Ge}from"./surface-BG9W0aKo.js";import{carFinish as d}from"./car-model-BetkRHgi.js";import{d as Ve}from"./three-IEhsUcIu.js";import{c as He,l as Ye,h as Ke,s as ge,e as Ze,b as Je,g as Qe,d as Xe}from"./kauppatori-B4Rn5kxy.js";import{bf as ea,bg as aa,a_ as ta,bh as oa,bi as ia,h as R,a9 as na,bj as xe}from"./index-CZiY3Wul.js";import{u as _}from"./fleet-buffers-BHxLg-nM.js";import"./street-strips-DtaqybPs.js";import"./BufferGeometryUtils-DAjQ8SGl.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import"./carriage-materials-KurRai1H.js";function ve(e,o,n,i,s,y){const w=1/Math.sqrt(L.supportLength*L.supportLength+s*s),z=1/Math.sqrt(L.supportWidth*L.supportWidth+y*y),f=L.supportLength*w,b=s*w,c=i.dz,m=i.dx,k=L.supportWidth*z,q=y*z;e[o]=c*k+m*q*b,e[o+1]=f*q,e[o+2]=c*q*b-m*k,e[o+3]=0,e[o+4]=m*k*b-c*q,e[o+5]=f*k,e[o+6]=m*q+c*k*b,e[o+7]=0,e[o+8]=f*m,e[o+9]=-b,e[o+10]=f*c,e[o+11]=0,e[o+12]=n.x,e[o+13]=n.y,e[o+14]=n.z,e[o+15]=1}const we=e=>Number(e).toFixed(3),T=(e,o)=>`const vec4 ${e}[${F.length}]=vec4[${F.length}](${F.map(n=>`vec4(${o(n).map(we)})`)});`,sa=[T("BODY",e=>[e.half,e.width,e.front,e.rear]),T("CABIN",e=>[e.radius,e.belt[0],e.belt[1],e.top[3][1]]),T("HEAD",e=>e.lamps.slice(0,4)),T("TAIL",e=>e.lamps.slice(4)),T("DOOR",e=>[e.top[5][0]-(e.cargo?.3:.16),e.pillars[0],e.pillars[1],e.top[1][0]])].join(`
`),ze=`
attribute vec4 style;   // packed design, opacity, brake and indicator, lamps and pace
attribute vec4 motion;  // wheel turn, steering, pitch, roll
${sa}`,J={daylight:Ve,waveTime:Xe,registration:{value:null},...Ke,...Ye,...aa,...He,...ea},la=new be({uniforms:J,vertexShader:`
attribute float corner;
attribute vec4 ${F.slice(1).map((e,o)=>"design"+(o+1))};
${ze}
varying vec3 world,norm,local,inward;
flat varying vec3 pigment;
flat varying float finish,plate;
flat varying vec4 body,cabin,head,tail,door,state,pose;
void main(){
float code=style.x;
int k=int(mod(code,8.));
vec4 g=vec4(position,corner);
 ${F.slice(1).map((e,o)=>`if(k==${o+1})g=design${o+1};`).join("else ")}
float taxi=mod(floor(code/8.),2.);
plate=mod(floor(code/16.),16.);

float flake=mod(floor(code/256.),2.),parked=floor(code/512.);
finish=floor(g.w/1048576.);
float packed=g.w-finish*1048576.;
vec2 o=vec2(floor(packed/1024.),mod(packed,1024.))/511.5-1.;
vec3 n=vec3(o.x,1.-abs(o.x)-abs(o.y),o.y);
if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x<0.?-1.:1.,n.z<0.?-1.:1.);
n=normalize(n);
body=BODY[k];cabin=CABIN[k];head=HEAD[k];tail=TAIL[k];door=DOOR[k];
vec3 p=g.xyz;
if(finish==${d.sign}.&&taxi<.5)p.y=.6;
local=p;
if(finish==${d.rubber}.||finish==${d.rim}.){
float side=p.x<0.?-1.:1.,axle=p.z>0.?body.z:body.w;
vec2 hub=vec2(side*(body.y-${we(.125)}),axle);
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
pose=vec4(motion.x,flake,parked,taxi);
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
flat varying float finish,plate;
flat varying vec4 body,cabin,head,tail,door,state,pose;
${ge}
${Ze}
${ta}
${Je}
${Qe}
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
if(range<75.)above=photographedSky(normalize(vec3(r.x,max(.015,h),r.z)),sharp?1.6:3.);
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

float open=finish==${d.rubber}.||finish==${d.rim}.?.62:mix(.45,1.,smoothstep(.12,.62,y+max(0.,n.y)));
vec3 light=(fill*open+key)+lampLight*open;
vec3 base=pigment,glow=vec3(0.);
float coat=1.,polish=1.,flake=pose.y;
bool sharp=finish==${d.glass}.||finish==${d.screen}.;
if(finish==${d.well}.){base=vec3(.018);coat=0.;flake=0.;}
else if(finish==${d.trim}.){base=vec3(.035,.037,.042);coat=.35;flake=0.;}
else if(finish==${d.rubber}.){
float d=length(local.yz);
base=vec3(.034,.035,.038)*(1.+.25*detail*sin(d*330.))+.03*detail*line(d-cabin.x*.86,.004,px);
coat=.12;flake=0.;
}else if(finish==${d.rim}.){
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
}else if(finish==${d.sign}.){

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
}else if(finish==${d.mirror}.){
base=mix(base,vec3(.02),step(.9,-norm.y));
}
bool shell=finish==${d.paint}.;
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
float blink=signal>.5&&(signal>1.5?sides<0.:sides>0.)?step(.5,fract(waveTime*1.45)):0.;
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
vec3 ink=texture2D(registration,vec2(tag.x,(plate+tag.y)/16.)).rgb;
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
if(finish==${d.screen}.){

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
c=mix(c,env,min(1.,coat*(fresnel*(daylight?1.:1.7)+(daylight?0.:.16))));
c+=base*coat*.10*env;
}
float glint=pow(max(0.,dot(r,sunVector)),sharp?900.:420.)*hit;
if(daylight)c+=vec3(1.,.95,.86)*glint*2.2*min(1.,coat)*min(1.,sunLight.r+.0);
else if(range<40.&&coat>.3){


c+=localLamp(world,n,view,7.)*.15*coat;
}
#ifdef SNOW
if(finish!=${d.rubber}.&&finish!=${d.rim}.&&finish!=${d.well}.){
vec3 up=vec3(n.x,n.y-(pose.z>.5?0.:.24),n.z);
c=snowOn(c,up,eye);
}
#endif
if(dot(glow,glow)>0.){
selfLit=clamp(max(glow.r,glow.g),0.,1.);
c=mix(c,vec3(0.),selfLit*.5)+glow;
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),ra=new be({uniforms:J,transparent:!0,depthWrite:!1,side:Re,blending:Be,blendSrc:Ee,blendDst:Oe,vertexShader:`
attribute float part;
${ze}
uniform float roadFilm;
varying vec3 at;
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
throwing=lean;tint=vec3(roof,CABIN[k].y,0.);
vec2 low=vec2(-body.y-.6,-body.x-.7),high=-low;

if(dayMix>0.){low+=min(vec2(0.),lean*roof);high+=max(vec2(0.),lean*roof);}
if(lampMix>0.&&lamps){low=min(low,vec2(-body.y-2.5,-body.x-2.3));high=max(high,vec2(body.y+2.5,body.x+14.));}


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
at=vec3(q.x,0.,q.y);
float lift=.045+.004*max(0.,q.y-3.);
gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(q.x,lift,q.y,1.);
return;
}

float front=part<2.5?1.:-1.,hand=mod(part,2.)<.5?1.:-1.;
vec4 lamp=part<2.5?HEAD[k]:TAIL[k];
lens=vec4(0.);viewer=vec3(0.);
vec3 p=vec3(hand*(lamp.x*.62+min(lamp.y,body.y)*.38),.5*(lamp.z+lamp.w),front*(body.x-.02));
p.y+=p.z*motion.z-p.x*motion.w;
vec4 w=instanceMatrix*vec4(p,1.);
vec3 eye=cameraPosition-w.xyz;
float range=length(eye);
float aim=dot(eye/range,normalize(instanceMatrix[2].xyz)*front);
float power=part<2.5?smoothstep(.10,.98,aim):.55*smoothstep(-.05,.6,aim)*(1.+1.3*min(1.,mod(style.z,2.)));
power*=lampMix+(1.-lampMix)*(part<2.5?.16:.10*mod(style.z,2.));
if(!lamps||range<1.2)power=0.;
tint=part<2.5?vec3(.86,.93,1.):vec3(1.,.07,.03);
tint*=power*style.y;
float size=(part<2.5?.34:.25)+range*.0052;
vec4 v=viewMatrix*vec4(w.xyz+eye/range*.22,1.);
vec2 c=position.xz*2.-1.;
v.xy+=c*size*(power>.004?1.:0.);
at=vec3(c,0.);throwing=vec2(0.);
gl_Position=projectionMatrix*v;
}`,fragmentShader:`
uniform bool daylight;
uniform float roadFilm;
varying vec3 at;
flat varying float kind;
flat varying vec4 body,state,lens;
flat varying vec3 foot,tint,viewer;
flat varying vec2 throwing;
${ge}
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
float sun=exposureAt(foot+vec3(0.,1.4,0.),vec3(0.,1.,0.),1.)*min(1.,sunLight.r);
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
float pair=exp(-pow((a.x-.62)/width,2.))+.35*exp(-pow(a.x/(1.1+ahead*.22),2.));
float limit=11.5+2.*smoothstep(.0,2.5,-q.x);
float throwLight=smoothstep(.1,1.7,ahead)*(1.-smoothstep(limit*.42,limit,ahead))/(1.+ahead*.085);
float side=1.-smoothstep(body.y+1.5,body.y+2.4,a.x);
glow=vec3(.15,.158,.168)*pair*throwLight*side*(1.+.5*roadFilm);
}
float behind=-q.y-body.x+.12;
if(behind>0.){
float pool=exp(-pow((a.x-.6)/.62,2.)-behind*1.15)*smoothstep(0.,.25,behind);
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
gl_FragColor=vec4(vec3(.010,.011,.020)*dark*state.y+glow*state.y*(1.-dark),dark*state.y*.92);
}`});function ca(){const e=document.createElement("canvas"),o=16;e.width=192,e.height=o*48;const n=e.getContext("2d");n.textAlign="center";for(let s=0;s<o;s++){const y=s*48;n.fillStyle="#14181b",n.fillRect(0,y,192,48),n.fillStyle="#e9ebe8",n.fillRect(2,y+2,188,44),n.fillStyle="#214c99",n.fillRect(2,y+2,20,44),n.fillStyle="white",n.font="bold 10px Arial",n.fillText("FIN",12,y+39),n.fillStyle="#101416",n.font="bold 35px Arial",n.fillText(["SIM","VIS","HSL","MAP"][s%4]+"-"+(101+347*s%893),106,y+37,160)}const i=new Te(e);return i.anisotropy=4,J.registration.value=i,i}const A=[[[.27,.285,.305],1,17],[[.53,.55,.57],1,15],[[.045,.048,.054],0,11],[[.07,.078,.092],1,9],[[.8,.805,.8],0,17],[[.075,.135,.25],1,9],[[.17,.27,.39],1,5],[[.5,.055,.05],0,6],[[.3,.05,.06],1,3],[[.32,.29,.25],1,4],[[.14,.2,.17],1,3],[[.6,.56,.47],1,1]],da=A.reduce((e,[,,o])=>e+o,0);function fa(e,o){if(o&&e<.62)return A[4];let n=(o?(e-.62)/.38:e)*da;return A.find(([,,i])=>(n-=i)<0)??A[0]}const pa=[A[3],A[1],A[4],A[0]];function ya({shape:e,paint:o},n=!1){const i=Ne(e),s=!n&&Ge(e),[y,w]=s?pa[Math.floor(o*4)]:fa(o,F[i].cargo),z=Math.floor(o*7919%16);return{kind:i,rgb:y,code:i+8*s+16*z+256*w+512*n}}const ma=e=>e?[[15,24],[44,90],[120,260],[1/0,700]]:[[24,48],[72,180],[190,420],[1/0,1800]],xa=Math.PI*2,va=1600;function Da(e,o,n){const i=ca(),s=ma(n).map(([a,t],l)=>{const r=new pe(o[l],la,t);return r.name="Cars "+l,r.setColorAt(0,new _e),{mesh:r,range:a,capacity:t}}),y=s.reduce((a,{capacity:t})=>a+t,0),w=new Pe,z=[],f=[],b=[];for(let a=0;a<5;a++){b.push(...[0,2,1,1,2,3].map(t=>a*4+t));for(const[t,l]of[[0,0],[1,0],[0,1],[1,1]])z.push(t,0,l),f.push(a)}w.setAttribute("position",new ye(z,3)),w.setAttribute("part",new ye(f,1)),w.setIndex(b);const c=new pe(w,ra,y);c.name="Car shadows and lamps";for(const a of[...s.map(({mesh:t})=>t),c]){a.count=0,a.visible=a.frustumCulled=!1,a.instanceMatrix.setUsage(me);for(const t of["style","motion"]){const l=new We(new Float32Array(a.instanceMatrix.count*4),4);a.geometry.setAttribute(t,l.setUsage(me))}e.add(a)}const m=new Ue,k=new je(m,6),q=L.supportLength/2,O=L.supportWidth/2,E=new Float32Array(16),g=new Float32Array(4),M=new Float32Array(4);let P,W,$,D;const U=(a,t)=>{if(P&&xe(P,a,t,0,6)&&(!$||$.planes&&xe($.planes,a,t,0,6)))return!0},Q=()=>W&&!W.intersectsSphere(k)&&!($!=null&&$.intersectsSphere(k));function X(a,t,l){const r=R(t+q*a.dx,l+q*a.dz),v=R(t-q*a.dx,l-q*a.dz);return m.set(t,(r+v)/2+.018,l),v-r}const ee=(a,t,l)=>R(t+O*a.dz,l-O*a.dx)-R(t-O*a.dz,l+O*a.dx);function j(a,t,l){const{style:r,motion:v}=a.geometry.attributes,u=t*16,I=t*4,N=a.instanceMatrix.array;for(let p=0;p<16;p++)N[u+p]=E[p];for(let p=0;p<4;p++)r.array[I+p]=g[p],v.array[I+p]=M[p];if(l)for(let p=0;p<3;p++)a.instanceColor.array[t*3+p]=l[p]}function ae(a,t,l){let r=0;for(;r<3&&!na(a,s[r].range,t<=r,s[r].range*.15);)r++;for(;r<3&&s[r].mesh.count>=s[r].capacity;)r++;const{mesh:v,capacity:u}=s[r];return v.count>=u||(j(v,v.count++,l),a<620&&j(c,c.count++)),r}let te=0;function ue(a){const t=new Uint8Array(a),l=new Array(a),r=new Float32Array(a),v=new Float32Array(a),u=new Float32Array(a),I=new Float64Array(a),N={};return function($e,ie){const B=performance.now()/1e3,G=Math.min(.1,Math.max(.001,B-te));te=B;const Ce=oa(ie.range);for(const x of $e){const{id:h,x:ne,z:se}=x;if(U(ne,se))continue;const le=ia(x,ie,Ce);if(le<=.01)continue;const V=l[h]??(l[h]=ya(x)),S=F[V.kind],re=Math.hypot(ne-D.x,se-D.z),ce=x.samples&&re<140,C=ce?wa(x,S.rear,Math.min(1,(140-re)/30),N):x,Fe=X(C,C.x,C.z);if(Q())continue;ve(E,0,m,C,Fe,ee(C,C.x,C.z));const Se=m.distanceTo(D),H=B-I[h]>.5;I[h]=B;const De=H?1:1-Math.exp(-G*5),Ie=H?0:Math.max(-5,Math.min(3,(x.speed-r[h])/G));r[h]=x.speed,v[h]+=(Ie-v[h])*De,u[h]+=(+x.braking-u[h])*(H?1:1-Math.exp(-G*(x.braking?18:2.6)));let Y=0,de=0;if(ce){Y=he(x,S.rear-1.5,S.rear+1.5)/3;const fe=he(x,2,26);de=fe>.36?2:fe<-.36?4:0}g[0]=V.code,g[1]=le,g[2]=Math.min(.99,u[h])+de,g[3]=1+Math.min(.99,x.speed/26),M[0]=x.t/S.radius%xa,M[1]=Math.max(-.55,Math.min(.55,Math.atan(Y*(S.front-S.rear)))),M[2]=Math.max(-.028,Math.min(.022,v[h]*.0062)),M[3]=Math.max(-.045,Math.min(.045,-Y*x.speed*x.speed*.014)),t[h]=ae(Se,t[h],V.rgb)}}}function ke(){for(const{mesh:a}of s)oe(a);oe(c)}function oe(a){const t=a.count;if(a.visible=t>0,!t)return;const{style:l,motion:r}=a.geometry.attributes;_(a.instanceMatrix,t),_(l,t),_(r,t),a.instanceColor&&_(a.instanceColor,t)}function qe(a,t,l){D=a,W=t,P=t==null?void 0:t.planes,$=l;for(const{mesh:r}of s)r.count=0,r.visible=!1;c.count=0,c.visible=!1}function Me(a,t){const{x:l,z:r}=a;if(U(l,r))return;m.set(l,a.matrix[13],r);const v=m.distanceTo(D);if(t*=Math.min(1,(va-v)/300),!(t<=.01||Q())){for(let u=0;u<16;u++)E[u]=a.matrix[u];g[0]=a.look.code,g[1]=t,g[2]=g[3]=0,M[0]=a.spin,M[1]=a.steer,M[2]=M[3]=0,a.level=ae(v,a.level,a.look.rgb)}}function Le(a,t){if(!(c.count>=c.instanceMatrix.count)){for(let l=0;l<16;l++)E[l]=a.matrix[l];g[0]=1,g[1]=t,g[2]=g[3]=0,j(c,c.count++)}}function Ae(a){const t=X(a,a.x,a.z);ve(a.matrix??(a.matrix=new Float32Array(16)),0,m,a,t,ee(a,a.x,a.z))}return{map:i,moving:ue,begin:qe,park:Me,place:Ae,shade:Le,hidden:U,finish:ke,group:e}}const K=5,ha=2;function Z({samples:e,t:o,length:n},i,s){const y=Math.max(0,Math.min(n,o+i))/ha,w=Math.min(Math.floor(y),e.length/K-2),z=y-w,f=w*K,b=f+K,c=e[f+3]+(e[b+3]-e[f+3])*z,m=e[f+4]+(e[b+4]-e[f+4])*z,k=1/Math.hypot(c,m);return s.x=e[f]+(e[b]-e[f])*z,s.z=e[f+1]+(e[b+1]-e[f+1])*z,s.dx=c*k,s.dz=m*k,s}const ba={},ga={};function he(e,o,n){const i=Z(e,o,ba),s=Z(e,n,ga);return i.dz*s.dx-i.dx*s.dz}function wa(e,o,n,i){Z(e,o,i),i.x+=(e.x-i.x+i.dx*o)*(1-n)-i.dx*o,i.z+=(e.z-i.z+i.dz*o)*(1-n)-i.dz*o,i.dx+=(e.dx-i.dx)*(1-n),i.dz+=(e.dz-i.dz)*(1-n);const s=1/Math.hypot(i.dx,i.dz);return i.dx*=s,i.dz*=s,i}export{Da as carFleet,ya as carLook,he as curve,wa as rolling};
