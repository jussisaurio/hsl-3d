import{K as A,L as C}from"./index-CZoDM8_D.js";import{af as z,D,cr as L,V as P,co as F,cm as _,ck as j,C as B,cq as I,b4 as O,Q as T,I as G,aX as V,M as K,B as U,F as S}from"./core-sJdwnwAa.js";import{b as N,d as R,e as W,k as q,h as M}from"./kauppatori-Bg1SxNCW.js";import{w as X,b as $,s as Q,c as E}from"./three-BCFa43L4.js";import"./large-parts-EDdkbuuV.js";import"./card-only-BB7kUKy5.js";import"./vehicle-datum-BL1Nox2Y.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";const{stalls:h}=q;function H(x){const m=[],y=[],w=[];function c(f,e,t,a,o,i=1,s=1){const n=m.length/3;m.push(...f,...e,...t,...a),y.push(0,0,o,i,0,o,i,s,o,0,s,o),w.push(n,n+1,n+2,n,n+2,n+3)}function l(f,e,t,a,o,i,s){const n=f-a/2,r=f+a/2,v=e-o/2,d=e+o/2,k=t-i/2,b=t+i/2;for(const p of[k,b])c([n,v,p],[r,v,p],[r,d,p],[n,d,p],s,a,o);for(const p of[n,r])c([p,v,k],[p,v,b],[p,d,b],[p,d,k],s,i,o);c([n,d,k],[r,d,k],[r,d,b],[n,d,b],s,a,i)}const g=x?10:2;for(let f=0;f<4;f++){let t=function(a,o,i){const s=1.506*a*o,n=1.506*o;return[Math.cos(e)*s+Math.sin(e)*n,3.35-1.03*o-.078*(1-a*a)*o-i,Math.cos(e)*n-Math.sin(e)*s]};const e=f*Math.PI/2;for(let a=0;a<g;a++){const o=2*a/g-1,i=2*(a+1)/g-1,s=x?3:1;for(let n=0;n<s;n++){const r=n/s,v=(n+1)/s;c(t(o,r,0),t(i,r,0),t(i,v,0),t(o,v,0),0)}c(t(o,1,0),t(i,1,0),t(i,1,.225),t(o,1,.225),1)}}for(const f of[-1.4,1.4])for(const e of[-1.4,1.4])l(f,1.043,e,.041,2.52,.041,2);if(l(0,.35,1.024,2.61,.91,.72,3),l(0,.831,1.024,2.68,.062,.76,4),x){for(const e of[-1.4,1.4]){l(0,2.2,e,2.84,.041,.045,2);for(const t of[-1.4,1.4]){l(t,.09,e,.176,.18,.176,12),l(t,1.89,e,.066,.136,.066,12),l(t,2.18,e,.071,.113,.071,12);const a=t*.61;c([t,1.89,e],[a,2.186,e],[a,2.215,e],[t,1.919,e],2)}}for(const e of[-1.4,1.4])l(e,2.19,0,.041,.045,2.8,2);const f=(e,t,a,o)=>{const i=[[o,0],[0,o],[-o,0],[0,-o]];for(let s=0;s<4;s++){const[n,r]=i[s],[v,d]=i[(s+1)%4];c([e+n,t,a+r],[e,t+o*1.3,a],[e+v,t,a+d],[e,t-o*1.3,a],21)}};f(0,2.22,.55,.085),l(0,2.62,.55,.012,.68,.012,12);for(const e of[-1.56,1.56])for(let t=0;t<7;t++)f((t-3)*.46,2.12-.05*Math.abs(Math.sin(t*Math.PI/2)),e,.036);c([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),c([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),c([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),l(0,1.874,-.854,2.77,.044,.048,20);for(const e of[-1.34,1.34])l(e,1.329,-.854,.038,1.112,.044,20);for(let e=0;e<5;e++){const t=(e-2)*.522;for(let a=0;a<3;a++)l(t+.016*Math.sin(e+a),.913+a*.109,1.036,.488-a*.023,.103,.58-a*.022,16+a);for(let a=0;a<8;a++){const o=(i,s)=>[t+(i-4)*.059,s,-.854+.041*Math.sin(i*1.35+e)];c(o(a,1.03),o(a+1,1.03),o(a+1,1.871),o(a,1.871),19)}l(t,.916,1.02,.504,.135,.688,5),c([t-.236,1.113,.706],[t+.236,1.113,.706],[t+.236,.988,1.337],[t-.236,.988,1.337],6+e);for(const a of[-.244,.244])l(t+a,1.031,.817,.021,.185,.27,5);l(t,1.056,.694,.499,.188,.024,5),l(t,1.164,.803,.014,.214,.011,4),c([t-.132,1.185,.84],[t+.132,1.185,.84],[t+.132,1.317,.81],[t-.132,1.317,.81],11)}l(0,.417,-1.19,2.38,.88,.48,4);for(const e of[-.91,-.28,.61])l(e,1.02,-1.18,.53,.321,.405,5)}const u=new U;return u.setIndex(w),u.setAttribute("position",new S(m,3)),u.setAttribute("detail",new S(y,3)),u}function ct(x){const m={value:null},y={value:!1},w=new z({uniforms:{daylight:$,waveTime:X,signs:m,ready:y,...W},side:D,vertexShader:`
attribute float textiles;
uniform float waveTime;
uniform bool ready;
attribute vec3 detail;
varying vec3 p,local;
varying vec2 uv0;
flat varying vec3 cloth;
flat varying float kind,seed,knit;
void main(){
vec3 a=position;
seed=fract(instanceMatrix[3].x*.4781+instanceMatrix[3].z*.1547);
cloth=instanceColor*(.91+.14*seed);
kind=detail.z;uv0=detail.xy;
knit=textiles;
if(knit>.5 && ((kind>=5.&&kind<=11.)||(kind==4.&&a.y>1.)))a=vec3(0.);
if(knit<.5&&kind>=16.)a=vec3(0.);
if(knit>.5&&kind==19.)a.y+=.16*sin(floor(a.x/.522+.5)*7.+seed*21.)*(1.-uv0.y);
if(knit>.5&&kind==14.)a.y+=.135;

float style=knit>.5?6.+floor(seed*2.):floor(seed*8.);
if((kind==14.||kind==15.)&&!ready||kind==15.&&mod(style,3.)==0.)a=vec3(0.);
if(kind==13.)a.z+=.033*sin(a.x*12.+seed*4.)*(1.-uv0.y);
if(kind==11.)a.y+=.05*sin(seed*30.+a.x*6.);
if(kind==1.){
float wave=sin(a.x*4.+a.z*4.-waveTime*2.7+seed*9.);
a.y+=.019*uv0.y*wave;
a.xz*=1.+.014*uv0.y*wave;
}
local=a;
p=(instanceMatrix*vec4(a,1.)).xyz;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D signs;
uniform bool ready;
uniform float waveTime;
varying vec3 p,local;
varying vec2 uv0;
flat varying vec3 cloth;
flat varying float kind,seed,knit;
  ${N}
  ${R}

const vec3 lamp=vec3(1.5,.93,.47);
float reach(vec3 n){
vec3 to=vec3(0.,2.2,.55)-local;
return (.35+.65*abs(dot(n,normalize(to))))/(1.+.42*dot(to,to));
}
float hash(vec2 p){return fract(sin(dot(p,vec2(57.21,3.98)))*4381.5);}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
if(kind>20.5){
gl_FragColor=vec4(airlight(cameraPosition-p,daylight?vec3(.86,.84,.76):vec3(1.5,1.2,.74)),1.);
return;
}
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=cloth;
vec3 eye=cameraPosition-p;
float dist=length(eye);
if(kind<1.5){
float d=max(abs(local.x),abs(local.z));
float ridge=abs(abs(local.x)-abs(local.z));

float aa=max(.001,fwidth(ridge));
float seam=1.-smoothstep(.007,.017+aa,ridge);
float t=local.x+local.z;
float folding=.042*cos(t*18.+.78*sin(t*34.)+seed*9.+local.y*1.6);
folding+=.019*sin(t*45.+sin(t*12.)+waveTime*1.7);
float ripple=folding*(1.-smoothstep(14.,55.,dist));
float pass=gl_FrontFacing?1.:.88;
c*=pass*(.84+.3*sun+ripple*(kind==1.?2.:.62*d))*(1.-.19*seam*(1.-smoothstep(.01,.21,aa)));
if(kind==1.)c*=.78+.14*uv0.y-.24*smoothstep(.88,1.,uv0.y);
if(daylight){
float lit=.32+.68*abs(dot(n,sunVector));
c+=vec3(.136,.102,.049)*lit;
}else{

vec2 off=local.xz-vec2(0.,.55);
float glow=.16+.95*exp(-dot(off,off)*.95);
if(kind==1.)glow=.2+.16*exp(-local.x*local.x*local.z*local.z*.3);
c=c*vec3(.15,.19,.28)+cloth*(.9+ripple)*lamp*glow*(gl_FrontFacing?.72:1.05)*(1.-.3*seam);
}
c*=1.-.19*(1.-smoothstep(.0,.024+aa,abs(uv0.y-.924)))*step(.5,kind);
}else{
c=kind==2.?vec3(.72,.726,.69):kind==3.?cloth*.73:kind==4.?vec3(.694,.57,.424):vec3(.42,.302,.23);
float style=floor(seed*8.);
if(kind==3.||kind==13.){
c=mix(cloth,vec3(.89,.84,.739),kind==13.?.46:.1);
if(kind==3.&&mod(style,3.)<.5)c=mix(c,vec3(.988,.932,.821),.95*step(.5,fract(uv0.x*6.)));
c*=.93+.063*cos(local.x*27.+.84*sin(local.x*33.+local.y))+.032*sin(local.x*64.);
}
if(kind==4.||kind==5.)c*=.91+.106*cos(uv0.y*164.+2.*sin(uv0.x*3.+seed*11.));
if(kind==12.)c=vec3(.175,.179,.17);
if(kind==2.)c+=.23*pow(max(0.,dot(normalize(normalize(eye)+sunVector),n)),15.);
if(kind==14.||kind==15.){
if(knit>.5)style=6.+floor(seed*2.);
vec2 uv=vec2(.252+.746*uv0.x,(7.-style+uv0.y)*.125);
c=texture2D(signs,uv).rgb;
if(!gl_FrontFacing)c=vec3(.65,.53,.398);
}
float col=floor(local.x/.522+.5);
float crop=mod(col+floor(seed*31.)+8.,8.);
if(kind==20.)c=vec3(.39,.357,.28);
if(kind>=16.&&kind<=19.){
float tone=mod(crop+kind,6.);
vec3 yarn=tone<1.?vec3(.712,.128,.09):tone<2.?vec3(.097,.23,.369):tone<3.?vec3(.255,.39,.344):tone<4.?vec3(.71,.431,.237):tone<5.?vec3(.32,.288,.345):vec3(.521,.604,.642);
vec2 st=vec2(local.x*35.,(local.y+local.z)*17.);
float aa=fwidth(st.y);
float band=abs(fract(st.y*.24)-.5);
float weave=abs(fract(st.x)-.5)+abs(fract(st.y)-.5);
float motif=max(1.-smoothstep(.26,.41,weave),step(.44,band));
c=mix(yarn,vec3(.941,.884,.779),mix(motif,.296,smoothstep(.22,.92,aa)));
if(kind==19.)c*=.82+.17*cos(local.x*21.+seed*5.);
else c*=.77+.23*smoothstep(.0,.018,mod(local.y-.861,.109));
}
if(kind==5.)c*=.86+.14*cos(uv0.y*67.);
if(kind>5.5 && kind<10.5){

c=crop<1.?vec3(.83,.119,.06):crop<2.?vec3(.17,.21,.39):crop<3.?vec3(.99,.52,.064):crop<4.?vec3(.47,.615,.134):crop<5.?vec3(.72,.045,.134):crop<6.?vec3(.85,.026,.072):crop<7.?vec3(.24,.112,.209):vec3(.98,.46,.046);
vec2 st=uv0*vec2(10.,14.)*(crop==0.?1.:1.65);
st.x+=floor(st.y)*.47;
float aa=fwidth(st.y);
vec2 cell=floor(st),q=fract(st)-.5;
float f=hash(cell+seed);
float r=length(q+vec2(f-.5,hash(cell.yx)-.5)*.47);
float fruit=(.78+.4*f)*(.47+.57*(1.-smoothstep(.21,.56,r)));
vec3 shine=vec3(.5,.4,.37)*exp(-65.*dot(q+.15,q+.15));
c=mix(c*fruit+shine,c*.82,smoothstep(.19,1.24,aa));
}
if(kind==11.){
c=vec3(.98,.913,.808);
if(ready&&gl_FrontFacing)c=texture2D(signs,vec2(.002+.246*uv0.x,(7.-crop+uv0.y)*.125)).rgb;
}
if(daylight){
float shading=.62+.21*max(n.y,0.)+.32*sun;
if(kind==11.||kind>=14.)shading+=.25;
c*=shading*(.59+.41*smoothstep(.0,.4,local.y));
c+=cloth*max(0.,n.y)*.065;
}else c*=vec3(.16,.2,.3)+lamp*1.7*reach(n)*(kind==3.||kind==15.?.45:1.);
}
#ifdef SNOW
if(kind<1.5)c=snowCap(c,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),c=new L,{x:l,z:g,width:u,depth:f}=q.frame,e=new P(l+u/2,0,g+f/2);c.position.copy(e);for(const o of[!0,!1]){const i=new F(H(o),w,h.length);i.geometry.setAttribute("textiles",new _(Uint8Array.from(h,n=>+(n.canopy.goods==="textiles")),1)),i.position.copy(e).multiplyScalar(-1);const s=new j;for(const[n,r]of h.entries())s.position.set(r.x,M(r.x,r.z),r.z),s.rotation.y=r.heading,s.updateMatrix(),i.setMatrixAt(n,s.matrix),i.setColorAt(n,new B(...r.canopy.color));o&&(i.onBeforeRender=()=>{i.onBeforeRender=()=>{},A("/torikauppa.webp",!0,n=>{m.value=n,y.value=!0})}),i.layers.enable(1),i.name=o?"Kauppatori stalls":"Kauppatori roofs",c.addLevel(i,o?0:145,.1)}c.addLevel(new I,1480,.08);const t=new F(new O(9,9).rotateX(-Math.PI/2),new z({uniforms:{lampMix:Q.lampMix},vertexShader:`varying vec2 q;varying float far;
void main(){q=position.xz/4.5;vec4 p=viewMatrix*instanceMatrix*vec4(position,1.);far=smoothstep(900.,1400.,-p.z);gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 q;varying float far;
void main(){float r=dot(q,q);if(r>1.)discard;
gl_FragColor=vec4(vec3(1.25,.74,.36)*lampMix*(1.-far)*(1.-r)*(1.-r)*(.35+.65*smoothstep(.0,.14,r)),1.);}`,blending:V,blendSrc:G,blendDst:T,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),h.length);t.name="Kauppatori lamplight",t.position.copy(e).multiplyScalar(-1);for(const[o,i]of h.entries())t.setMatrixAt(o,new K().makeTranslation(i.x,M(i.x,i.z)+.03,i.z));c.add(t);const{update:a}=c;return c.update=o=>{a.call(c,o),t.visible=E()&&!c.levels[2].object.visible},x.add(c),C(h.map(o=>({x:o.x,z:o.z,y:M(o.x,o.z),c:Math.cos(o.heading),s:-Math.sin(o.heading),boxes:[{x:0,z:0,halfLength:1.43,halfDepth:1.43}]}))),c}export{ct as market,H as stand};
