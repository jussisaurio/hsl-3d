import{cq as re,af as ae,ah as oe,b4 as ne,cr as ie,M as se,V as x,ag as A,B as le,D as ce,f as H,a as fe,bR as de,bg as ue,$ as me,ck as he,cm as pe,ce as ve}from"./core-ChOuTcgi.js";import{b as ye,e as ge,f as xe,d as be,n as we,U as ze,G as ke,I as Ae}from"./kauppatori-BwfPte_c.js";import{b as U,d as _,e as g,f as E,g as qe,h as G,i as Se,j as Me}from"./hall-folk-CMrRPS7C.js";import{P as Pe,b as Le,s as V}from"./three-DzayzWXj.js";import{b as De,r as Fe,e as Te,a as O}from"./rail-feed-C-E8E4ln.js";import{cB as $e,cC as Re,bk as Ce,cD as J,bj as Ge,cE as Z,cF as Be,ag as Ie}from"./index-BuyJCRCI.js";import"/hsl-3d/assets/data-a284653b35435449759f708d.js";import"./card-only-RD6dG7wJ.js";import"./shelter-life-BG0mqDWq.js";import"./pedestrian-rig-jLGnYWnM.js";import"./report-window-CbqQcfEv.js";import"./street-life-CqPZC9zx.js";import"./walk-cycle-DheGyXF5.js";import"./street-random-BXc0GSDN.js";import"./platform-profile-hGgZhnVH.js";import"./broad-list-C_Dn5mp3.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-pilaA_pG.js";const Ne=1024,We=780,je=[82692,72750,40340,43822,43476,46590,41374,42572,46242,46194,73456,65450,50460,45994,43912,42412,46418,46386,40448,40962,42688,46462],He=[.64331,1.364,.11326,.09772,.070153,.040414,.16171,.12024,.072106,.048033,.08028,.039184,.045777,.053452,.16159,.12046,.072007,.051624,.11364,.097676,.071769,.040557],F={width:Ne,height:We,lengths:je,peaks:He},D={u:-.55,y:8.86,wide:7.5,high:1.9},I={wide:1600,high:406},N=2,T=8,Y=38,Ue=75;function _e(e,i){return!e||i-e.received>Te?[]:e.rows.filter(t=>t.at>i-45e3).slice(0,N*T).map(t=>({time:O(t.scheduled,i),late:!t.cancelled&&t.delay>0?"~"+O(t.at,i):"",label:t.label,to:t.destination,track:t.cancelled?"":t.track,cancelled:t.cancelled}))}function K(e,i){const{wide:t,high:s}=I,l=t/N,f=(s-Y)/T;e.fillStyle="#0b1420",e.fillRect(0,0,t,s);const r=(o,c,d,n,a,u="left",h=400)=>{e.font=`${n>=28?600:400} ${n}px Arial`,e.textAlign=u,e.fillStyle=a,e.fillText(o,c,d,h)};e.textBaseline="middle";for(let o=0;o<N;o++){const c=o*l;for(const[d,n,a]of[["Lähtee  Departs",22],["Juna  Train",226],["Määränpää  To",356],["Raide  Track",l-24,"right"]])r(d,c+n,20,18,"#8fa6bd",a);for(let d=0;d<T;d++){const n=Y+(d+.5)*f,a=i[o*T+d];if(d%2&&(e.fillStyle="#121f2f",e.fillRect(c+8,n-f/2,l-16,f)),!a)continue;const u=a.cancelled?"#8a97a5":"#f3f7fb";r(a.time,c+22,n,32,u,"left",96),a.cancelled?r("Peruttu",c+122,n,24,"#ff8a70","left",96):a.late&&r(a.late,c+122,n,27,"#ffcf57","left",98),r(a.label,c+226,n,32,u,"left",122),r(a.to,c+356,n,32,u,"left",l-356-80),r(a.track,c+l-24,n,32,u,"right",60)}}}function Ee(){const e=document.createElement("canvas");e.width=I.wide,e.height=I.high;const i=e.getContext("2d"),t=new re(e);t.anisotropy=4,K(i,[]);const s=new ae({uniforms:{picture:{value:t}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb*1.04+.012,1.);}"}),l=new oe(new ne(D.wide,D.high),s);l.position.set(D.u,D.y,U.north+.42);let f="[]",r=-1/0,o=-1/0,c;const d=new AbortController;return{mesh:l,update(n){const a=Date.now();if(l.visible=n.z>U.north&&n.distanceTo(l.position)<Ue,!l.visible||document.hidden||(a-r>De&&(r=a,Fe.board(d.signal).then($=>{c=$,o=-1/0}).catch(()=>{})),a-o<5e3))return;o=a;const u=_e(c,a),h=JSON.stringify(u);h!==f&&(f=h,K(i,u),t.needsUpdate=!0,Pe())},release(){d.abort(),t.dispose(),s.dispose(),l.geometry.dispose()}}}const Ve=`
attribute float finish;attribute vec2 lit;uniform vec3 colours[15];uniform vec2 lightSize;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind;
flat varying float reached;
uniform highp sampler2DShadow sunDepth;uniform mat4 sunMatrix;uniform vec2 sunScroll;uniform vec3 sunParams;


float freeWindow(float u,float y){
vec3 p=vec3(140.5+.998542*u+.053974*1.6,y,395.5-.053974*u+.998542*1.6);
vec3 q=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
if(sunParams.z<=0.||max(abs(q.x-.5),abs(q.y-.5))>.49)return 1.;
q.xy+=sunScroll;
return texture(sunDepth,q);
}
void main(){at=position;
reached=.2*(freeWindow(-3.2,10.4)+freeWindow(2.7,10.4)+freeWindow(-.24,13.)+freeWindow(-3.2,15.6)+freeWindow(2.7,15.6));facing=normal;tone=colours[int(finish+.5)];kind=finish;spot=lit/lightSize;
vec4 world=modelMatrix*vec4(position,1.);P=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,Oe=`

float bars(float x,float pitch,float wide,float blur){
float n=wide/pitch,a=(x+.5*(blur+wide))/pitch,b=(x+.5*(wide-blur))/pitch;
return 1.-(floor(a)+min(fract(a)/n,1.)-floor(b)-min(fract(b)/n,1.))*n*pitch/blur;
}
float arch(vec2 q,float blur){
float d=max(length(vec2(q.x,max(0.,q.y-13.45)))-5.5,8.6-q.y);
return 1.-smoothstep(-.5*blur,.5*blur,d);
}
float panes(vec2 q,float blur){
float open=arch(q,blur);
if(open<=0.)return 0.;
open*=smoothstep(-.5*blur,.5*blur,max(abs(q.x),abs(q.y-10.37))-1.);
return open*bars(q.x,.354,.035,blur)*bars(q.x,1.062,.2,blur)*bars(q.y-8.42,.536,.04,blur)*bars(q.y-8.5,1.072,.08,blur);
}`,Je=e=>e.map(i=>i.toFixed(3)).join(","),Ze=`
precision highp sampler2DArray;
uniform bool daylight;
uniform sampler2DArray baked;uniform sampler2D minerals;
uniform float peaks[22];uniform vec4 sunLayers,sunShares;

uniform vec3 sunAt,eyeAt;uniform float haze,used;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind,reached;
${ye}
${ge}
${Oe}
float stored(float layer){float v=texture(baked,vec3(spot,layer)).r;return v*v*peaks[int(layer)];}
float edge(float d,float blur){return smoothstep(-.5*blur,.5*blur,d);}



float pastHouses(vec3 p){
if(sunParams.z<=0.)return 1.;
vec3 q=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
if(max(abs(q.x-.5),abs(q.y-.5))>.49)return 1.;
q.xy+=sunScroll;vec3 d=vec3(vec2(.34,.17)*sunParams.x,0.);
return .5*(texture(sunDepth,q+d)+texture(sunDepth,q-d));
}

float sunPatch(vec3 p,vec3 n){
float f=dot(n,sunAt);
if(f<=0.||sunAt.z<=.03||sunAt.y<=.01||p.z>1.)return 0.;

if(p.z>-1.32&&p.y<7.5)return 0.;
float t=(1.05-p.z)/sunAt.z;
vec3 q=p+sunAt*t;
float x=q.x+.24,soft=max(.012,.0095*t);
if(abs(x)>5.7||q.y<8.3||q.y>19.2)return 0.;
float open=1.;

if(p.z<-1.3){
vec3 c=p+sunAt*(-1.3-p.z)/sunAt.z;
open*=edge(c.y-8.9,soft)*edge(7.-length(vec2(c.x+.24,max(0.,c.y-13.45))),soft);
}
float u=p.x+.24;
if(abs(u)>9.03&&p.z>-30.02){
vec3 c=p+sunAt*(sign(u)*9.-u)/sunAt.x;
open*=edge(c.z+26.5,soft)*edge(-12.5-c.z,soft)*edge(13.7-c.y,soft);
}else if(p.z<-30.02){
vec3 c=p+sunAt*(-30.-p.z)/sunAt.z;
open*=edge(8.-abs(c.x+.24),soft)*edge(12.6-c.y,soft);
if(p.z<-36.){
c=p+sunAt*(-36.4-p.z)/sunAt.z;
float middle=c.x+.24;middle-=4.9*clamp(floor(middle/4.9+.5),-1.,1.);
open*=edge(1.65-abs(middle),soft)*max(edge(8.9-c.y,soft),.7*edge(c.y-9.4,soft)*edge(11.9-c.y,soft)*bars(middle,.85,.14,soft));
}
}
if(open<=0.)return 0.;

vec3 low=(vec3(-2.19,4.22,-9.24)-p)/sunAt,high=(vec3(4.19,5.33,-3.41)-p)/sunAt,near=min(low,high),far=max(low,high);
float in0=max(near.x,max(near.y,near.z)),out0=min(far.x,min(far.y,far.z));
bool within=p.x>-2.12&&p.x<4.12&&p.z>-9.22&&p.z<-3.48;
if(!within&&in0>.02&&in0<out0)return 0.;
if(within&&p.y<4.2){
vec3 c=p+sunAt*(5.3-p.y)/sunAt.y;
open*=edge(-3.5-c.z,soft)*edge(c.x+2.1,soft)*edge(4.1-c.x,soft);
}
open*=panes(vec2(x,q.y),soft);
if(open<=.002)return 0.;

vec2 ground=vec2(140.5,395.5)+mat2(.998542,-.053974,.053974,.998542)*vec2(q.x,1.5+.2*sunAt.z);
return f*open*pastHouses(vec3(ground.x,q.y+.2*sunAt.y,ground.y));
}


vec3 mirrored(vec3 p,vec3 r,vec3 sky,float level){
bool back=p.z<-36.2,arm=p.z<-12.5&&p.z>-26.5;
float side=back?33.5:arm?17.6:p.z<-30.?8.:9.;
float wall=min((side-(p.x+.24)*sign(r.x))/max(1e-3,abs(r.x)),r.z>0.?((back?-36.9:-1.3)-p.z)/max(1e-3,r.z):((back?-52.5:-36.)-p.z)/min(-1e-3,r.z));
float height=p.y+r.y*wall,blur=.12+.045*wall;
vec3 seen=mix(vec3(.13,.17,.15),vec3(.80,.72,.55),edge(height-5.4,blur))*level;
if(r.z>0.&&!back){
float t=(1.05-p.z)/r.z;vec3 q=p+r*t;
seen=mix(seen,sky,panes(vec2(q.x+.24,q.y),.15+.03*t)*edge(9.-abs((p+r*(-1.3-p.z)/r.z).x+.24),.3));
}
if(r.z<0.){

float t=((back?-52.5:-35.9)-p.z)/r.z,soft=.2+.045*t;vec3 q=p+r*t;
float x=q.x+(back?.2:.24),open;
if(back)open=edge(q.y-9.9,soft)*edge(12.7-q.y,soft)*bars(x+1.16,2.32,.97,soft);
else{x-=4.9*clamp(floor(x/4.9+.5),-1.,1.);open=edge(1.7-abs(x),soft)*edge(q.y-9.4,soft)*edge(11.9-q.y,soft)*.8;}
seen=mix(seen,sky*.85,open);
}
vec3 lamp=daylight?vec3(1.05,1.,.9):vec3(4.6,3.5,2.1);
float middles[3]=float[3](${Je(_.places)});
for(int i=0;i<3;i++){
vec3 c=vec3(-.24,${_.height.toFixed(2)},middles[i])-p;
float t=dot(c,r);
if(t<=0.||back)continue;
vec3 miss=r*t-c;float soft=.25+.045*t;
float ring=length(miss.xz)-1.3;
seen=mix(seen,lamp,(daylight?.35:.85)*(1.-smoothstep(.12,.45+soft,abs(ring)))*(1.-smoothstep(.5,1.+soft,abs(miss.y))));
}
if(back){
float t=(${g.height.toFixed(2)}-p.y)/max(.02,r.y),soft=.1+.045*t;vec3 q=p+r*t;
float row=min(abs(q.z-(${g.rows[0].toFixed(2)})),abs(q.z-(${g.rows[1].toFixed(2)})));
float x=abs(mod(q.x+.2+${(g.pitch/2).toFixed(2)},${g.pitch.toFixed(2)})-${(g.pitch/2).toFixed(2)});
seen=mix(seen,lamp,(daylight?.3:.9)*edge(.2-row,soft)*edge(${g.half.toFixed(2)}-x,soft)*min(1.,.4/soft));
}
return seen;
}

vec3 outdoors(vec3 n,vec3 view){
float facing=max(dot(n,sunVector),0.),sun=facing*min(citySun(P,n,1.),pastHouses(P+n*sunParams.y));
sunHit=sunUsed=sun;
float grain=texture2D(minerals,vec2(at.x+at.z,at.y)/3.1).r-.5,wash=texture2D(minerals,vec2(at.x*.21,at.y*.017)).r-.5;
vec3 r=reflect(-view,n);
if(kind==9.||kind==14.){
vec3 sky=horizonColor(vec3(r.x,abs(r.y),r.z));
return daylight?mix(vec3(.10,.13,.15),sky,.42+.4*pow(1.-max(0.,dot(n,view)),3.)):vec3(1.,.76,.46)*(.62+.2*grain)+.1*sky;
}
vec3 c=tone;
if(kind==12.){


c=mix(c,vec3(.60,.575,.54),edge(at.y-8.34,.02)*edge(9.72-at.y,.02));
c*=1.+.10*grain+.09*wash-.13*edge(8.34-at.y,.8)*edge(at.y-7.4,.8);
c*=.82+.18*smoothstep(3.9,6.,at.y);
}else c*=1.+.2*grain;
c*=daylight?skyTone+sun*sunTone:vec3(.35,.47,.72)+vec3(.85,.56,.28)*(.25+.75*exp(-.35*abs(at.y-7.)));
return c;
}
#ifdef CLEAR


void paint(){
vec3 n=normalize(facing),view=normalize(eyeAt-at),eye=cameraPosition-P;
if(dot(n,view)<0.)n=-n;
if(at.z<-52.62){
vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x),r=reflect(-normalize(eye),N);
vec3 seen=horizonColor(vec3(r.x,abs(r.y),r.z));
gl_FragColor=vec4(airlight(eye,daylight?tone*.7+.2*seen:tone*vec3(.40,.45,.5)),.2);
return;
}
vec3 r=reflect(-view,n);
float bare=1.-max(0.,dot(n,view));
vec3 glow=daylight?skyLight*vec3(.93,.98,1.04)*1.2:vec3(.10,.13,.20);
vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*.62);
gl_FragColor=vec4(inAir(eye,shown(seen*min(.55,.06+.7*pow(bare,4.)))),.10+.6*pow(bare,4.));
}
#else
void paint(){
vec3 n=normalize(facing),view=normalize(eyeAt-at);
if(dot(n,view)<0.)n=-n;
vec3 eye=cameraPosition-P;
#if PART==0
vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x);
gl_FragColor=vec4(airlight(eye,outdoors(N,normalize(eye))),1.);
#else
vec3 sky=skyLight*vec3(.93,.98,1.04),light,shade;
float direct=0.,steady;
if(daylight){
steady=stored(0.)*GAIN;
float round=dot(sunShares,vec4(stored(sunLayers.x),stored(sunLayers.y),stored(sunLayers.z),stored(sunLayers.w)));
direct=sunPatch(at,n);
light=sky*steady+sunLight*vec3(1.,.93,.82)*(round*reached*SUNGAIN)+vec3(1.,.82,.56)*stored(1.)*LAMPS*mix(.16,.5,smoothstep(-33.,-38.,at.z));
}else{
steady=stored(1.)*LAMPS;
light=vec3(1.,.80,.53)*steady+vec3(.20,.27,.40)*stored(0.)*GAIN*.35;
}


light*=1.24/(.42+max(light.r,max(light.g,light.b)))*used*(1.-.14*reached*float(daylight));

light+=sunLight*vec3(1.,.93,.80)*direct*1.7;
vec3 c=tone;
float far=length(eyeAt-at),near=1.-smoothstep(14.,45.,far);
vec3 w=abs(n);
vec2 flat2=w.y>.7?at.xz:w.x>w.z?at.zy:at.xy;
float grain=texture2D(minerals,flat2/2.3).r-.5,cloud=texture2D(minerals,flat2/19.).r-.5;
float mirror=0.;vec3 glossy=n;
#if PART==1
if(kind==10.){


bool bow=at.z>-1.4;
vec2 q=bow?vec2(atan(at.y-13.45,at.x+.24)*22.,at.z*4.76+n.z*length(vec2(at.x+.24,at.y-13.45))*4.76):vec2((w.x>w.z?at.z:at.x)/.21,at.y/.29);
q.x+=.5*mod(floor(q.y),2.);
vec2 cell=fract(q)-.5,aa=fwidth(q);
float r2=dot(cell*vec2(2.3,2.05),cell*vec2(2.3,2.05)),fade=1.-smoothstep(.3,.9,max(aa.x,aa.y));
vec2 slope=cell*exp(-r2*1.6)*4.2;
vec3 side=w.x>w.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
vec3 to=normalize((daylight?vec3(-.24,13.5,1.):vec3(-.24,13.1,-15.))-at);
float bump=dot(slope,vec2(bow?.2:dot(side,to),to.y));
c*=1.+fade*(bump*.42-.14*smoothstep(.7,1.6,r2))+.05*grain;
}else if(kind<1.5){

c*=1.+.04*grain*near+.05*cloud;
c*=mix(.93,1.,smoothstep(5.4,7.2,at.y));
if(kind>.5&&w.y+w.x>.5){

float along2=atan(at.x+.24,at.y-14.2)*9./1.18,bay=(-1.3-at.z)/1.9133;
float aa=max(.001,fwidth(along2)),d=abs(fract(along2+.5*mod(floor(bay),2.))-.5),b=abs(fract(bay*3.)-.5),ab=max(.001,fwidth(bay*3.));
c*=1.-.13*(1.-smoothstep(.012,.03+aa,d))*(1.-smoothstep(.2,.7,aa))-.06*smoothstep(.485-ab,.5,b)*(1.-smoothstep(.2,.7,ab));
}
}
#elif PART==2
{
vec2 slab=at.xz/.6,cell=floor(slab),cut=abs(fract(slab)-.5),aa=max(vec2(.001),fwidth(slab));
float each=textureLod(minerals,(cell+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*1.7).r-.5;
vec2 line=smoothstep(.5-.004-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.25,.8,max(aa.x,aa.y)));

float worn=exp(-pow((at.x+.24-.9*sin(at.z*.13))/3.4,2.))*(.75+.5*cloud);
c*=1.+.12*each+.22*speck*near+.08*cloud+.06*worn;
c*=1.-.26*joint;
mirror=(1.-.8*joint)*(1.-.35*worn)*(.85+.5*cloud);
glossy=normalize(n+vec3(.010*each+.010*cloud,0.,.010*(each*7.-floor(each*7.)-.5)+.012*grain*near));
}
#else
if(kind<3.5){

vec2 brick=vec2(flat2.x/.11,at.y/.235),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5;
vec2 line=smoothstep(.46-aa,vec2(.5),cut);
float fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
c*=1.+(.7*each-.45*max(line.x,line.y))*fade+.2*cloud;
mirror=.55*(1.-max(line.x,line.y)*fade);glossy=normalize(n+vec3(.03*each,.04*each,.03*each)*fade);
}else if(kind<4.5){
bool upright=w.y<.7&&kind>0.;
float streak=texture2D(minerals,upright?vec2(flat2.x*.9,at.y*.045):vec2(flat2.y*.9,flat2.x*.045)).r-.5,fine=texture2D(minerals,upright?vec2(flat2.x*4.3,at.y*.11):vec2(flat2.y*4.3,flat2.x*.11)).r-.5;
c*=1.+.75*streak+.35*fine*near;
mirror=.35;glossy=normalize(n+vec3(.02*fine));
}else if(kind<5.5){mirror=2.;}
else if(kind==7.&&at.y<4.2&&at.z>-9.3&&at.z<-1.5&&n.y>.3){

float step=fract((at.z+9.2)/.4),rib=abs(fract(at.x/.045)-.5);
c=mix(vec3(.05),vec3(.24,.245,.25)*(1.-.35*smoothstep(.25,.4,rib)*near),smoothstep(.04,.12,step))*(.7+.6*step);
}else if(kind>7.5&&kind<8.5){
vec2 brick=vec2(flat2.x/.26,at.y/.075);brick.x+=.5*mod(floor(brick.y),2.);
vec2 aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(vec2(.47,.42)-aa,vec2(.5),cut);
c*=1.+fade*.5*each+.2*grain*near;
c=mix(c,vec3(.45,.42,.38),.55*fade*max(line.x,line.y));
}
#endif
vec3 glow=sky*1.2;
if(!daylight)glow=vec3(.10,.13,.20);
c*=light;
if(kind==6.)c=daylight?vec3(.98,.94,.84)*(.78+.3*min(1.,steady)):vec3(1.34,1.13,.80);
else if(kind==9.)c=(daylight?vec3(.90,.96,1.)*sky:vec3(.09,.12,.19))*(.93+.2*cloud);
else if(kind==14.){c=vec3(.03,.035,.035);mirror=2.2;}
#if PART!=1
if(mirror>0.){
vec3 r=reflect(-view,glossy);
float bare=1.-max(0.,dot(glossy,view)),shine=mirror*(.045+.62*pow(bare,4.));
vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*(.30+.45*min(1.,dot(light,vec3(.33)))));
if(kind==5.)c=c*.45+seen*tone*1.1;
else c=mix(c,seen,min(.55,shine));
}
#endif
#ifdef HAZE


if(daylight&&sunAt.z>.05&&sunAt.y>.02){
vec3 to=eyeAt-at;float sum=0.;
for(int i=0;i<8;i++){
vec3 p=at+to*((float(i)+.5)/8.);
if(p.z>1.||p.z<-36.||abs(p.x+.24)>9.)continue;
vec3 q=p+sunAt*(1.05-p.z)/sunAt.z;
sum+=arch(vec2(q.x+.24,q.y),1.6);
}
c+=sunLight*vec3(1.,.9,.74)*haze*sum*min(30.,far)/8.;
}
#endif
gl_FragColor=vec4(inAir(eye,shown(c)),1.);
#endif
}
#endif

void main(){paint();}`,Q=Math.PI/180;function X(e,i){let t=0;for(;t<e.length-2&&i>e[t+1];)t++;return[t,Math.min(1,Math.max(0,(i-e[t])/(e[t+1]-e[t])))]}function ee({x:e,y:i,z:t}){const s=Math.atan2(e,t)/Q,l=Math.asin(Math.min(1,i))/Q,[f,r]=X(qe,s),[o,c]=X(E,l),d=E.length,n=(u,h)=>2+u*d+h,a=Math.min(1,Math.max(0,(88-Math.abs(s))/24))*Math.min(1,Math.max(0,(l+1)/4));return{layers:[n(f,o),n(f,o+1),n(f+1,o),n(f+1,o+1)],shares:[(1-r)*(1-c),(1-r)*c,r*(1-c),r*c].map(u=>u*a)}}const B=({layers:e,shares:i})=>[0,1,...e.filter((t,s)=>i[s]>0)];function Ye(e,i){const t=new Set,s=new Set;let l=Promise.resolve();const f=r=>{for(const o of r)o<e&&!s.has(o)&&(s.add(o),l=l.then(()=>i(o)).then(()=>t.add(o)));return l};return{bring:f,all(r){return r.every(o=>t.has(o))?!0:(f(r).catch(o=>{l=Promise.resolve(),console.warn("Light of the station hall unavailable",o)}),!1)}}}const Ke=[[.8,.72,.55],[.79,.715,.56],[.43,.42,.405],[.1,.16,.135],[.34,.19,.105],[.66,.49,.21],[1,.95,.84],[.09,.1,.1],[.36,.2,.15],[.8,.86,.9],[.82,.74,.57],[.3,.22,.16],[.555,.445,.365],[.62,.72,.74],[.13,.17,.19]],Qe={GAIN:"22.",LAMPS:"2.4",SUNGAIN:"26.",HAZE:!0};async function te(e){const i=await Ae("/great-hall-light.bin");if(!i.ok)throw Error("Light of the station hall unavailable");const t=await i.blob(),{width:s,height:l,lengths:f}=F,r=new de(null,s,l,f.length);r.format=ue,r.minFilter=r.magFilter=me,r.source.dataReady=!1,r.needsUpdate=!0;const o=Ye(f.length,async c=>{const d=f.slice(0,c).reduce((a,u)=>a+u,0),n=await createImageBitmap(t.slice(d,d+f[c],"image/webp"),{premultiplyAlpha:"none",colorSpaceConversion:"none"});await Ie(),e.copyTextureToTexture(new ve(n),r,null,new x(0,0,c)),n.close()});return{map:r,here:o}}const Xe=()=>ke(()=>new Worker(new URL("/hsl-3d/assets/metro-mesh.worker-BziBPqYT.js",import.meta.url),{type:"module"}),"great hall"),et=([e,i,t,s,l,f])=>new he(new x(e,i,t),new x(s,l,f)).getBoundingSphere(new pe);async function xt(e,i,t){const s=new ie,[[l,f],r]=await Promise.all([Xe(),te(e)]);s.position.set(G.x,0,G.z),s.rotation.y=G.yaw,s.updateMatrixWorld(!0);const o=new se().copy(s.matrixWorld).invert(),c=new x,d=()=>ee(c.copy(V.sunRay.value).transformDirection(o));let n=r;await n.here.bring(B(d()));const a={daylight:Le,minerals:$e,...xe,colours:{value:Ke.map(m=>new x(...m))},baked:{value:n.map},lightSize:{value:new fe(F.width,F.height)},peaks:{value:F.peaks},sunLayers:{value:new H(2,2,2,2)},sunShares:{value:new H},sunAt:{value:new x(0,1,0)},eyeAt:{value:new x},haze:{value:.007},used:{value:1}},u=[];for(const m of[l,f]){const{position:p,normal:S,lit:v,ids:M,draws:R}=m,y=m===f,w={position:new A(p,3),normal:new A(S,3,!0),lit:new A(v,2),finish:new A(M,1)};for(const{kind:b,index:z,box:k}of R){const C=y?{CLEAR:!0}:{PART:b},P=new le;for(const j in w)P.setAttribute(j,w[j]);P.setIndex(new A(z,1)),P.boundingSphere=et(k);const L=new oe(P,new ae({vertexShader:Ve,fragmentShader:Ze,uniforms:a,defines:{...Qe,...C},transparent:y,depthWrite:!y,side:ce}));y&&(L.renderOrder=be.hallGlass),b&&u.push(L),b&&!y&&we(L,ze(p,3,z),void 0,!0),s.add(L)}}const h=Ee(),$=[...s.children];s.add(h.mesh),await Re(e,s.children,i,1,t);let q="";const W=Be({bring:async()=>{const m=await te(e);await m.here.bring(B(d())),n=m,a.baked.value=m.map,q=""},drop:()=>a.baked.value.dispose()});return{group:s,lit:(m,p)=>W.there(m,p),open(){Ge([J]),Z({...Me,people:Se()})},update(m){h.update(a.eyeAt.value.copy(m).applyMatrix4(o));const{x:p,y:S,z:v}=a.eyeAt.value,M=Math.max(v-.5,-56-v,Math.abs(p)-34,S-23),R=M<=0||S<45&&(v>0?v<190:v<-50&&v>-170);for(const C of u)C.visible=R;a.used.value=1-.38*Math.min(1,Math.max(0,M/7));const[y,w,b]=V.sunRay.value,z=`${y},${w},${b}`;if(z===q)return;const k=ee(c.set(y,w,b).transformDirection(o));!n.here.all(B(k))&&q||(q=z,a.sunAt.value.copy(c),a.sunLayers.value.set(...k.layers),a.sunShares.value.set(...k.shares))},release(){Z(),Ce([J]),W.end();for(const{geometry:m,material:p}of $)m.dispose(),p.dispose();h.release()}}}export{xt as greatHall};
