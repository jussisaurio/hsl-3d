import{aZ as L,a_ as V,a$ as F,b0 as T,b1 as O,b2 as q,b3 as I,b4 as p,b5 as o,aq as l,b6 as C,b7 as f,b8 as N,ap as _}from"./index-BPfxA8Jh.js";import{aa as $,ab as k,ac as z,a8 as D,D as S,z as u,Z as G,u as M,aT as B,cu as P,cv as b}from"./core-DWkOksyo.js";import{t as x,J as a,K as y,L as m,M as U,N as j,O as H,P as Z,Q as R,R as J,S as K}from"./kauppatori-B_GPhL9D.js";import{g as Q,s as E}from"./three-BgMn9ldl.js";import"./fleet-buffers-BQ71bzTE.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";const X=new D({uniforms:{byDay:E.dayMix,whitened:Q},blending:B,blendSrc:M,blendDst:u,blendSrcAlpha:G,blendDstAlpha:u,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,side:S,vertexShader:`
attribute vec3 lane;
flat varying float kind;
varying vec2 st;
varying vec3 pos,eye;
void main(){
kind=floor(lane.z/${y}.);
st=lane.xy;
pos=position;
vec4 world=modelMatrix*vec4(position,1.);
eye=cameraPosition-world.xyz;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform float byDay,whitened;
flat varying float kind;
varying vec2 st;
varying vec3 pos,eye;
float band(float offset,float radius,float pixel){
return clamp((radius+.5*pixel-abs(offset))/pixel,0.,min(1.,2.*radius/pixel));
}
void main(){

if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>${x}.)discard;
float range=length(eye),gain;
vec2 pixel=max(fwidth(st),vec2(.01));
if(kind==${a.road}.){


float dash=band((fract(st.y/7.5)-.5)*7.5,1.55,pixel.y);
dash=mix(dash,.413,smoothstep(2.5,4.5,pixel.y));
gain=1.95*dash*band(st.x,.063,pixel.x)*byDay*step(470.,range);
}else{


gain=.7*band(abs(st.x)-${m.railway.gauge/2},.075,pixel.x)+.15*band(st.x,1.25,pixel.x);
gain*=mix(.55,1.,byDay)*max(smoothstep(.12,.5,max(pixel.x,pixel.y)),smoothstep(300.,460.,range));
}

gain*=(1.-.85*whitened)*exp2(-.00022*length(eye.xz));
gl_FragColor=vec4(gain*vec3(.97,1.,1.04),1.);
}`});function Y(e,i,n){if(!(n!=null&&n.length))return;const c=new $;for(const h of["position","lane"])c.setAttribute(h,i.attributes[h]);c.setIndex(new k(n,1)),c.boundingSphere=i.boundingSphere;const t=new z(c,X);t.name="City lines",t.renderOrder=1.5,t.visible=!1,t.position.copy(e.ground.position),e.group.add(t),e.lines=t}const aa=N({declarations:"attribute vec3 lane; flat varying float kind, halfWidth;",uv:"lane.xy",attributes:`
    kind=floor(lane.z/${y}.);
    halfWidth=(lane.z-kind*${y}.)/${R}.;`}),g=J.toFixed(1),w=K.toFixed(1),ea="vec3(.470,.455,.430)",r=e=>"vec3("+_[e].map(i=>i.toFixed(3))+")";function fa(e,i,n){const{road:c,roadIndex:t,roadBounds:h,roadBoxes:A}=i,v=new P(c,U),d=new $;d.setAttribute("position",new b(v,3,0)),d.setIndex(new k(t,1)),d.boundingSphere=L(h),d.setAttribute("lane",new b(v,3,3));const W=new D({defines:e.key===j?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:S,vertexShader:aa,fragmentShader:n+`
flat varying float kind, halfWidth;
uniform sampler2D base,dayMap;
uniform sampler2D grain;
 ${V}
 ${F}
 ${T}
 ${O}
 ${q}
#ifdef STATION
 ${I}
#endif
float band(float offset, float radius, float footprint){
float w=max(.001,footprint);
return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
}
float hash(float n){return fract(sin(n*12.9898)*43758.5453);}



vec3 pavementAt(float u,float t,vec2 dx,vec2 dy,vec2 aa,vec3 light,mat2 frame,out vec2 slope){
bool curb=u<.3;
vec3 m=detail(curb?${o("asphalt")}:${o("rows")},curb?1.1:2.4,curb?.05:.18,curb?vec2(u,t):vec2(t,u-.3),
curb?dx:dx.yx,curb?dy:dy.yx,reachOf(dx,dy));
float tone=curb?hash(floor(t/1.2))-.5:0.;
vec3 tint=curb?vec3(.60,.592,.578):${r(l.rows)};
float lum=dot(light,vec3(.3,.59,.11));
vec3 c=(daylight?tint*(.5+lum):light*tint*2./(1.+.5*lum))*(1.+(curb?.95:1.5)*m.x+.13*tone);
slope=curb?m.yz*.45:m.zy;

slope.x-=.7*band(u-.014,.018,aa.x);
c*=1.-(curb?.6:.0)*band((fract(t/1.2)-.5)*1.2,.006,aa.y);
c*=1.-.55*band(u-.3,.009,aa.x);
if(daylight)c*=1.+.8*dot(slope,frame*sunVector.xz);
return c;
}
void main(){
if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>${x}.)discard;
 ${C(!0)}
vec2 lightUV=vec2(pos.x,${x}.-pos.z)/${x}.;
vec3 light=daylight?vec3(.5):texture2D(base,lightUV).rgb;
bool road=kind==${a.road}.;
bool mouth=kind==${a.junction}.;

if(!daylight)light=mix(light,road||mouth?vec3(.404,.29,.255):vec3(.263,.255,.318),smoothstep(.115,.173,light.b-light.r));
bool tactile=kind==${a.tactile}.;
bool pavement=kind==${a.pavement}.;
bool mapped=kind==${a.kerb}.;
bool garden=kind==${a.garden}.;
bool exposed=kind==${a.exposedTram}.;
bool tram=kind==${a.tram}.||exposed;
bool terminal=kind==${a.terminal}.;
bool railway=terminal||kind==${a.railway}.;
bool marking=kind==${a.zebra}.||kind==${a.line}.||kind==${a.hatch}.||
kind==${a.border}.||kind==${a.speed30}.;
if((mapped&&dist>330.)||(exposed&&(abs(abs(st.x)-${(m.tram.gauge/2-.013).toFixed(3)})>.105||fwidth(st.x)>.2)))discard;

if(!daylight&&(road||mouth||marking||mapped))light=mix(vec3(.07,.085,.11),light,max(smoothstep(.20,.42,light.r),smoothstep(300.,460.,dist)));


vec3 plain=garden&&halfWidth<.6?${ea}:tactile||pavement||garden?${r(l.slabs)}:tram?${r(l.rows)}*(1.-.42*(exposed?1.:band(abs(st.x)-${(m.tram.gauge/2-.013).toFixed(3)},.105,fwidth(st.x)))):railway?${r(l.ballast)}:${r(l.yard)};

plain=daylight?plain*vec3(.91,.922,.932):pavement||tactile||railway||garden?groundNight(light,plain):light;
if(!daylight&&(pavement||tactile||exposed))light=groundNight(light,vec3(.55));
float x=abs(st.x),edge=halfWidth-x;
float lum=dot(light,vec3(.3,.59,.11));
vec2 aa=fwidth(st);
vec2 laneDx=dFdx(st),laneDy=dFdy(st);
vec2 mapDx=dFdx(pos.xz),mapDy=dFdy(pos.xz);

float patches=texture2D(grain,pos.xz/240.).r-.5;
float reach=reachOf(mapDx,mapDy),foot=max(length(mapDx),length(mapDy));
float wear=foot<1.?textureGrad(grain,pos.xz/56.,mapDx/56.,mapDy/56.).r-.5:0.;
float grit=wear;
float micro=1.-smoothstep(60.,150.,dist);
sunCoarse=foot>sunParams.y;
sunTrees=0.;
float shade=daylight&&sunParams.z<1.?clamp((texture2D(dayMap,lightUV).a-.4)/.6,0.,1.):1.;
float exposure=daylight?exposureAt(cameraPosition-eyeVector,vec3(0.,1.,0.),shade):0.;
float settle=max(smoothstep(.12,.5,foot),smoothstep(300.,460.,dist));
float raking=.25+.75*exposure;

float det=laneDx.x*laneDy.y-laneDy.x*laneDx.y;
vec2 along=mapDy*laneDx.x-mapDx*laneDy.x;
along*=sign(det)/max(length(along),.0000001);
vec2 across=vec2(-along.y,along.x);
mat2 frame=mat2(across.x,along.x,across.y,along.y);
float polish=max(0.,dot(normalize(eyeVector),reflect(-sunVector,vec3(0.,1.,0.))));
float lowSun=daylight?pow(polish,24.)*exposure:0.;
vec2 ripple=vec2(wear,patches)*.05;
float gloss=.21,pores=.08*wear+.95*patches;
vec3 c;

vec3 mineral=vec3(0.);
if(!pavement&&!railway&&!garden)
mineral=detail(${o("asphalt")},${f("asphalt")},.05,pos.xz,mapDx,mapDy,reach);
vec3 tar=daylight?${r(l.yard)}*vec3(.89,.904,.914)*(.42+1.12*lum):(vec3(.079,.092,.112)+light*vec3(.40,.36,.30))*.82;
tar*=1.+.22*patches+.10*wear+1.55*mineral.x+(daylight?.8*raking*dot(mineral.yz,sunVector.xz):0.);


float v=-edge,rise=0.,lift=0.;
bool kerbs=mapped||(road||pavement)&&halfWidth>=3.5&&halfWidth<=6.;
vec2 shift=vec2(0.);
if(kerbs&&dist<130.){
rise=.125*(1.-smoothstep(70.,130.,dist));
shift=vec2(sign(st.x)*dot(eyeVector.xz,across),dot(eyeVector.xz,along))/max(eyeVector.y,.05);
shift*=min(1.,.62/max(rise*abs(shift.x),.0001));
lift=v+rise*shift.x;
}else lift=v;

if((mapped&&lift>.3)||(pavement&&lift>1.02))discard;

float dash=0.;
if(settle>=1.&&!marking)c=mapped&&v>0.?mix(plain,daylight?vec3(.60,.592,.578):groundNight(light,vec3(.60,.592,.578)),band(v-.15,.15,aa.x)):plain;
else if(marking){
float coverage=band(fract(st.x+.5)-.5,.25,aa.x);
bool yellow=false;
#ifdef STATION
if(kind!=${a.zebra}.){
yellow=kind==${a.hatch}.||kind==${a.border}.;
coverage=band(st.x,st.y,aa.x);
if(kind==${a.hatch}.){
vec2 grid=mat2(.7071,.7071,-.7071,.7071)*st;
vec2 d=fract(grid/1.26+.5)*1.26-.63;
float w=.7071*(aa.x+aa.y);
coverage=max(band(d.x,.073,w),band(d.y,.073,w));
}
if(kind==${a.speed30}.){
vec2 p=st*vec2(1.,.72);
float w=max(aa.x,aa.y*.72);
float ring=band(length(p)-1.21,.087,w);
vec2 q=p-vec2(.385,0.);
float zero=band(length(vec2(q.x,max(abs(q.y)-.412,0.)))-.26,.083,w);
q=p-vec2(-.406,0.);
q.y=abs(q.y)-.335;
float three=band(length(q)-.328,.089,w);
three*=smoothstep(-.05,.05,max(q.x,abs(q.y)-.15));
coverage=max(ring,max(zero,three));
}
}
#endif
if(coverage<.04)discard;

float lost=smoothstep(.05,.13,mineral.x*.9+wear*.22+patches*.55-.05)*.75*micro+(1.-micro)*.2;
vec3 binder=yellow?vec3(.88,.66,.25):vec3(.86,.86,.835);
float bead=daylight?(.5+.92*lum)*(1.+.12*lowSun):.24+.62*light.r;
ripple=mineral.yz*.5;
gloss=.6;
float fade=1.-smoothstep(360.,470.,dist);
tar=mix(tar,plain,settle);
c=mix(tar,binder*bead*(1.+.35*mineral.x),coverage*fade*(1.-lost));
}else if(garden){


bool bed=halfWidth<.6;
const mat2 turn=mat2(.99854,.05397,-.05397,.99854);
vec2 q=turn*pos.xz;
vec3 m=detail(bed?${o("gravel")}:${o("slabs")},bed?1.9:2.4,bed?.10:.5,bed?q:bond(q/.6)*.6,turn*mapDx,turn*mapDy,reach);
c=plain*(1.+(bed?1.9:1.45)*m.x+(daylight?.8*raking*dot(m.yz,sunVector.xz):0.)+.16*patches);
if(!bed)c*=1.+slabTone(q/.6,reach);
ripple=m.yz;
c=mix(c,plain*(bed?1.28:1.09)*(1.+.5*wear),band(edge-.035,.035,aa.x));
c*=1.-.35*exp(-9.*(bed?x:9.));
}else if(tactile){

float u=x-halfWidth;
vec2 cell=(fract(vec2(u-.36,st.y)/.06)-.5)*.06;
float r=length(cell),fine=1.-smoothstep(.012,.05,max(aa.x,aa.y));
float studs=step(.36,u)*step(u,.96)*step(abs(st.y),(halfWidth>=5.?2.08:1.6)-.12);
float dome=(1.-smoothstep(.014,.019,r))*fine;
vec2 local=cell/.017*dome*studs;
ripple=(across*sign(st.x)*local.x+along*local.y)*.6+mineral.yz*.3;
vec3 flags=daylight?vec3(.66,.645,.60)*(.5+lum):light*1.35;
vec3 stone=daylight?vec3(.58,.565,.55)*(.5+lum):light*1.15;
c=mix(stone,flags*(1.+.10*dome-.09*(1.-dome)*fine),studs);
c*=1.+.7*mineral.x+(daylight?raking*.55*dot(ripple,sunVector.xz):-.2*ripple.y);
c*=1.-.42*(band(u-.35,.006,aa.x)+band(u-.965,.006,aa.x)+studs*band((fract(st.y/.3+.5)-.5)*.3,.004,aa.y));
c=mix(tar,c,smoothstep(-.02,.0,u));
c*=1.-.30*exp(-26.*max(0.,-u))*step(u,0.);
}else if(kerbs&&lift>0.&&(pavement||mapped||rise>0.)){
vec2 local;
vec2 q=vec2(lift,st.y+rise*shift.y);
float hand=sign(st.x);
vec2 flip=vec2(hand,1.);
c=pavementAt(q.x,q.y,laneDx*flip,laneDy*flip,aa,pavement?light:light*1.15,mat2(flip.x,0.,0.,flip.y)*frame,local);
ripple=across*hand*local.x+along*local.y;
float stain=smoothstep(.1,.42,patches+.5*wear);
c*=1.+.20*patches-.10*stain;
}else if(kerbs&&v>0.){

float h=clamp(-v/min(-.001,shift.x),0.,rise)/max(rise,.001);
float t=st.y+h*rise*shift.y;
float facing=max(0.,dot(-across*sign(st.x),sunVector.xz));
vec3 stone=vec3(.60,.592,.578)*(.5+lum*1.05);
c=stone*(daylight?.50+.62*facing*raking:.10+.6*lum)*(1.+.5*wear+.3*patches);
c*=(.55+.45*smoothstep(.0,.45,h))*(1.+.45*smoothstep(.80,1.,h));
c*=1.-.5*band((fract(t/1.2)-.5)*1.2,.006,aa.y);
}else if(pavement){

vec2 local;
c=pavementAt(max(0.,v),st.y,laneDx,laneDy,aa,light,frame,local);
}else if(tram||railway){

float gauge=tram?${m.tram.gauge/2}:${m.railway.gauge/2};
float u=x-gauge;
if(tram){
float steel=exposed?1.:band(u+.013,.105,aa.x);
if(steel<1.){


float rim=halfWidth-.17,across_=step(rim,x);
vec2 lay=across_>0.?st.yx:st;
vec3 stones=detail(${o("rows")},${f("rows")},.18,lay,across_>0.?laneDx.yx:laneDx,across_>0.?laneDy.yx:laneDy,reach);
vec3 granite=daylight?${r(l.rows)}*(.45+1.05*lum):(vec3(.105,.112,.126)+light*vec3(.36,.32,.27))*.9;
ripple=across_>0.?across*stones.z+along*stones.y:across*stones.y+along*stones.z;
granite*=1.+vec3(.045,-.004,-.028)*smoothstep(.02,.12,stones.x);
c=granite*(1.+1.5*stones.x+.26*patches+.12*wear+(daylight?.85*raking*dot(ripple,sunVector.xz):-.3*ripple.y));

c*=1.-.16*(1.-smoothstep(.08,.42,abs(u)))-.5*band(x-rim,.007,aa.x);
}
if(steel>0.){


float scale=daylight?1.:.53;
vec3 beside=c;
c=vec3(.085,.08,.077)*scale;


c*=1.-.86*band(u+.030,.021,aa.x);
float head=band(u-.034,.031,aa.x);
vec3 view=normalize(eyeVector);
float graze=pow(1.-view.y,3.);
vec3 sky=daylight?mix(vec3(.50,.53,.57),vec3(.80,.86,.93),graze):vec3(.13,.16,.21)+light*.55;
float streaks=1.+.22*wear+.10*sin(u*620.)*(1.-smoothstep(.001,.004,aa.x));
gloss=mix(.24,1.,head);
ripple=mix(ripple,ripple*.1,head);
c=mix(c,sky*streaks*(.62+.38*raking)+vec3(.9,.82,.68)*lowSun*.6,head);

c=mix(c,vec3(.31,.262,.215)*scale*(1.+wear),band(u+.060,.011,aa.x));
c+=vec3(.20)*scale*band(u-.005,.004,aa.x);
c=mix(beside,c,steel);
}
}else{
float scale=daylight?1.:.47;
float y=(fract(st.y/.62)-.5)*.62;

vec3 stones=detail(${o("gravel")},3.1,.16,pos.xz,mapDx,mapDy,reach);
float sleeper=band(y,.105,aa.y);
c=light*.24+vec3(.215,.20,.185)*scale;
c*=1.+1.9*stones.x+.36*patches+(daylight?1.1*raking*dot(stones.yz,sunVector.xz):0.);
ripple=stones.yz;
c*=1.-.22*band(y+.032,.163,aa.y)*band(x,1.31,aa.x);
float tie=sleeper*band(x,1.29,aa.x);
vec3 concrete=(vec3(.415,.39,.353)+patches*.14+wear*.12)*(1.+.5*stones.x)*scale;
c=mix(c,concrete,tie);
c+=.102*scale*band(y-.094,.012,aa.y)*tie;
c*=1.-.38*band(u,.255,aa.x);
float chair=band(u,.184,aa.x)*band(y,.106,aa.y);
c=mix(c,vec3(.184,.117,.088)*scale,chair);
float clip=band(abs(u)-.117,.027,aa.x)*band(y,.058,aa.y);
c+=vec3(.217,.179,.149)*clip*scale;

c*=1.-.34*(1.-smoothstep(.12,.46,x+.5*wear))*smoothstep(-.10,.16,patches+.4*wear);
c*=1.-.72*band(u+.036,.09,aa.x);
c+=vec3(.23,.144,.086)*band(u,.071,aa.x)*scale;
c+=vec3(.54,.6,.678)*band(u,.037,aa.x)*(scale+.34*lowSun);
#ifdef STATION
if(terminal){


float t=st.y;
float contact=exp(-4.3*max(0.,abs(u)-${p.shoe.width/2})-2.4*max(0.,abs(t-${p.shoe.centre})-${p.shoe.length/2}));
float beam=exp(-.85*abs(t-${p.beam.centre})-1.2*max(0.,x-${p.beam.width/2}));
c*=1.-.56*contact-.218*beam;
}
vec2 hall=westHallPosition(pos.xz);
float covered=westHallCover(hall);
if(covered>0.){
c=mix(c,c*(daylight?.55:.76)+vec3(.133,.102,.069)*(.48+.52*westHallLight(hall)),covered);
}
#endif
}
}else{
if(mouth)edge=9.;



float run=st.y,stretch=floor(run/${g}),own=hash(stretch+halfWidth);
float within=run-stretch*${g};
float seam=band(within-.02,.018,aa.y);
float lay=mouth||mapped?1.:.93+.14*own;
if(road&&own>.62){
float dig=hash(own*91.);
vec2 cut=abs(vec2(st.x-(dig-.5)*halfWidth*1.1,within-8.-14.*fract(own*17.)))-vec2(.45+.8*fract(dig*7.),1.2+5.*fract(dig*13.));
float inner=max(cut.x,cut.y)+.02*wear,wide=max(aa.x,aa.y);
lay*=1.+(dig>.4?-.15:.12)*clamp(.5-inner/wide,0.,1.);
lay*=1.-.30*band(inner,.022,wide);
}
c=tar;
float worn=step(.70,hash(stretch*1.7+halfWidth*3.))*smoothstep(0.,.3,.5-abs(within/${g}-.5));
if(worn>0.&&!mouth&&!mapped&&reach<.07){
vec3 slow=material(${o("wear")},vec2(st.x*(own>.5?1.:-1.),run)/${f("wear")}+vec2(own*7.,own*3.),
laneDx/${f("wear")},laneDy/${f("wear")});

float crack=clamp(-slow.x*1.3-.03,0.,.3);
c*=1.-worn*1.5*crack;
pores+=.4*crack*worn;
}
if(road)lay*=1.-.22*seam;
ripple=mineral.yz;


float rut=abs(x-halfWidth*.5);
float lanes=mouth||mapped?0.:step(3.,halfWidth);
float track=(1.-smoothstep(.12,.52,abs(rut-.78)+wear*.14))*lanes;
float drip=(1.-smoothstep(.05,.34,rut+wear*.2))*lanes;
gloss=.21+.44*track;
lay*=1.+lanes*.05-.15*track-.07*drip;
vec3 face=normalize(vec3(mineral.y,1.,mineral.z));
float sparkle=pow(max(0.,dot(normalize(eyeVector),reflect(-sunVector,face))),26.)*exposure;
c+=vec3(.24,.23,.197)*mix(lowSun,daylight?sparkle:0.,micro)*(.28+track*.44+grit*.18);
if(road||mapped){


if(road){
float joint=band(x-halfWidth*.5+.92+.03*wear,.011,aa.x);
lay*=1.-.24*joint*smoothstep(-.12,.2,patches+own-.5);
}
float gutter=1.-smoothstep(.10,.55,edge+wear*.7+patches*.5);
lay*=1.-.20*gutter;
gloss+=.25*gutter;
float drift=(1.-smoothstep(.25,1.7,edge+patches*1.6))*(1.-smoothstep(14.,38.,dist));
if(drift>.02){

vec2 cell=pos.xz*62.,id=floor(cell);
float pick=fract(sin(dot(mod(id,511.),vec2(12.9898,78.233)))*4375.85);
float chip=step(1.-.15*drift*(.4+wear*2.4),pick)*(1.-smoothstep(.22,.46,length(cell-id-.5)));
c=mix(c,(daylight?vec3(.50,.49,.475)*(.65+.55*fract(pick*97.))*(.5+lum):c*2.2),chip*.85*(1.-smoothstep(.006,.02,foot)));
}
}
c*=lay;

plain*=mix(lay,1.,smoothstep(.3,.5,foot));
if(road){


if(micro>0.){
float span=39.7+halfWidth*.78;
float sectionID=floor((st.y+3.1)/span);
float hand=1.-2.*mod(sectionID+floor(halfWidth),2.);
vec2 lid=vec2(st.x-hand*halfWidth*.68,mod(st.y+3.1,span)-span*.5);
float cover=length(lid),lidAA=max(aa.x,aa.y);

vec2 cut=abs(lid)-.56;
c*=1.-.13*step(max(cut.x,cut.y),0.)-.4*band(max(cut.x,cut.y),.012,lidAA);
float cap=band(cover,.335,lidAA);
vec2 diamond=fract(mat2(.707,.707,-.707,.707)*lid*15.)-.5;
float tread=band(min(abs(diamond.x),abs(diamond.y)),.11,lidAA*15.);
vec3 iron=daylight?vec3(.182,.174,.167)*(.5+lum):tar*.72;
iron*=1.+.75*tread*step(cover,.25)+.5*band(cover-.318,.014,lidAA)-.8*band(cover-.297,.008,lidAA);
iron*=1.+1.6*lowSun;
c=mix(c,iron,cap);
c*=1.-.8*band(length(vec2(abs(lid.x)-.19,lid.y)),.02,lidAA)*cap;
if(edge<.45 && halfWidth>=3.5 && halfWidth<=6.){
float longitudinal=mod(st.y+sign(st.x)*7.24,28.6)-14.3;
float drain=band(edge-.22,.17,aa.x)*band(longitudinal,.29,aa.y);
float slot=band(edge-.22,.13,aa.x)*band((fract(longitudinal/.058)-.5)*.058,.016,aa.y);
float frameLine=max(1.-band(edge-.22,.15,aa.x),1.-band(longitudinal,.27,aa.y));
c=mix(c,(daylight?vec3(.18,.172,.166)*(.5+lum):tar*.75)*(1.+.35*frameLine)*(1.-.88*slot),drain*micro);
}
}
dash=band((fract(st.y/${w})-.5)*${w},1.55,aa.y)*band(x,.063,aa.x)*step(4.,halfWidth);
float paint=1.-.75*smoothstep(.05,.13,mineral.x*.9+wear*.22+patches*.55-.05)*micro;
#ifdef STATION
if((pos.x>45.&&pos.x<318.&&abs(pos.z+.046*pos.x-438.)<19.)||
(pos.x>236.&&pos.x<266.&&pos.z>396.&&pos.z<416.)||
(pos.x>319.&&pos.x<345.&&pos.z>305.&&pos.z<391.))paint=0.;
#endif
dash*=paint*.92;
}

if(kerbs)c*=1.-.45*exp(-max(edge,0.)*11.);
else if(road)c*=.7+.3*smoothstep(0.,.32,edge);
}

if(!marking)c=mix(c,plain,settle);
if(dash>0.)c=mix(c,vec3(.86,.86,.835)*(daylight?.5+.92*lum:.24+.62*light.r),dash);
#ifdef SNOW
c=snowStreet(c,kind,st,halfWidth,cameraPosition-eyeVector,eyeVector,patches,wear);
#endif
#ifdef STATION
c=shopLight(arcadeLight(c,pos.xz,grit),pos.xz,grit);
#endif
if(daylight){c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);groundSun(exposure);}
Wet wet=Wet(0.,0.,vec2(0.));
bool rained=roadFilm>0.&&!railway;
if(rained){

float low=road||mouth?.30*(1.-smoothstep(.0,.8,edge))+.22*(gloss-.21):marking?0.:-.10;
wet=damp(c,eyeVector,grain,ripple,gloss,.22*wear+2.2*mineral.x,low,road||mouth?1.:marking?.72:.9);
}
if(!daylight&&roadFilm<=0.&&dist<110.&&!railway)
c+=dryLamps(eyeVector,mineral)*(pavement?.3:1.)*(1.-smoothstep(70.,110.,dist));
if(coachCount>0)c=roadResponse(c,eyeVector,ripple,gloss);
gl_FragColor=atmosphere(lampSpill(c));
if(rained)gl_FragColor.rgb=mirrored(gl_FragColor.rgb,eyeVector,wet);
}`}),s=new z(d,W);s.name=H,s.renderOrder=1,s.userData.places=[1,-3.2],s.position.copy(e.ground.position),e.group.add(s),Z(s,A,void 0,!0),e.street=s,Y(e,d,i.roadLines)}export{fa as mountStreetSurface};
