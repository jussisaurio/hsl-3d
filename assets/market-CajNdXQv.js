import{h as A,s as F}from"./index-CY11y0iV.js";import{a8 as S,D,cl as L,g as j,ck as C,ci as q,cf as B,C as T,cm as _,aa as G,an as z}from"./core-DLfC1AW6.js";import{b as I,s as P,c as V,d as O,k as M}from"./look-Br_c8Dvj.js";import{d as K}from"./three-D744ao5d.js";import"./fleet-buffers-D6y7bERu.js";import"./street-strips-BBuwB2Cd.js";import"/hsl-3d/assets/data-dbd7fee93cc0b2a56a87cfd3.js";import"./surface-5cTpeqpc.js";import"./carriage-materials-CMhW1ZzH.js";const{stalls:w}=M;function N(y){const u=[],x=[],b=[];function l(e,o,t,a,i,s=1,n=1){const c=u.length/3;u.push(...e,...o,...t,...a),x.push(0,0,i,s,0,i,s,n,i,0,n,i),b.push(c,c+1,c+2,c,c+2,c+3)}function r(e,o,t,a,i,s,n){const c=e-a/2,d=e+a/2,p=o-i/2,v=o+i/2,k=t-s/2,g=t+s/2;for(const f of[k,g])l([c,p,f],[d,p,f],[d,v,f],[c,v,f],n,a,i);for(const f of[c,d])l([f,p,k],[f,p,g],[f,v,g],[f,v,k],n,s,i);l([c,v,k],[d,v,k],[d,v,g],[c,v,g],n,a,s)}const h=y?10:2;for(let e=0;e<4;e++){let t=function(a,i,s){const n=1.506*a*i,c=1.506*i;return[Math.cos(o)*n+Math.sin(o)*c,3.35-1.03*i-.078*(1-a*a)*i-s,Math.cos(o)*c-Math.sin(o)*n]};const o=e*Math.PI/2;for(let a=0;a<h;a++){const i=2*a/h-1,s=2*(a+1)/h-1,n=y?3:1;for(let c=0;c<n;c++){const d=c/n,p=(c+1)/n;l(t(i,d,0),t(s,d,0),t(s,p,0),t(i,p,0),0)}l(t(i,1,0),t(s,1,0),t(s,1,.225),t(i,1,.225),1)}}for(const e of[-1.4,1.4])for(const o of[-1.4,1.4])r(e,1.043,o,.041,2.52,.041,2);if(r(0,.35,1.024,2.61,.91,.72,3),r(0,.831,1.024,2.68,.062,.76,4),y){for(const e of[-1.4,1.4]){r(0,2.2,e,2.84,.041,.045,2);for(const o of[-1.4,1.4]){r(o,.09,e,.176,.18,.176,12),r(o,1.89,e,.066,.136,.066,12),r(o,2.18,e,.071,.113,.071,12);const t=o*.61;l([o,1.89,e],[t,2.186,e],[t,2.215,e],[o,1.919,e],2)}}for(const e of[-1.4,1.4])r(e,2.19,0,.041,.045,2.8,2);l([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),l([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),l([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),r(0,1.874,-.854,2.77,.044,.048,20);for(const e of[-1.34,1.34])r(e,1.329,-.854,.038,1.112,.044,20);for(let e=0;e<5;e++){const o=(e-2)*.522;for(let t=0;t<3;t++)r(o+.016*Math.sin(e+t),.913+t*.109,1.036,.488-t*.023,.103,.58-t*.022,16+t);for(let t=0;t<8;t++){const a=(i,s)=>[o+(i-4)*.059,s,-.854+.041*Math.sin(i*1.35+e)];l(a(t,1.03),a(t+1,1.03),a(t+1,1.871),a(t,1.871),19)}r(o,.916,1.02,.504,.135,.688,5),l([o-.236,1.113,.706],[o+.236,1.113,.706],[o+.236,.988,1.337],[o-.236,.988,1.337],6+e);for(const t of[-.244,.244])r(o+t,1.031,.817,.021,.185,.27,5);r(o,1.056,.694,.499,.188,.024,5),r(o,1.164,.803,.014,.214,.011,4),l([o-.132,1.185,.84],[o+.132,1.185,.84],[o+.132,1.317,.81],[o-.132,1.317,.81],11)}r(0,.417,-1.19,2.38,.88,.48,4);for(const e of[-.91,-.28,.61])r(e,1.02,-1.18,.53,.321,.405,5)}const m=new G;return m.setIndex(b),m.setAttribute("position",new z(u,3)),m.setAttribute("detail",new z(x,3)),m}function Y(y){const u={value:null},x={value:!1},b=new S({uniforms:{waveTime:O,signs:u,ready:x,...V},side:D,vertexShader:`
attribute float textiles;
uniform float waveTime;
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
const bool daylight=true;
uniform sampler2D signs;
uniform bool ready;
uniform float waveTime;
varying vec3 p,local;
varying vec2 uv0;
flat varying vec3 cloth;
flat varying float kind,seed,knit;
  ${I}
  ${P}
float hash(vec2 p){return fract(sin(dot(p,vec2(57.21,3.98)))*4381.5);}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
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
float lit=.32+.68*abs(dot(n,sunVector));
c+=vec3(.136,.102,.049)*lit;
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
if((kind==15.&&mod(style,3.)==0.)||!ready) discard;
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
float shading=.62+.21*max(n.y,0.)+.32*sun;
if(kind==11.||kind>=14.)shading+=.25;
c*=shading*(.59+.41*smoothstep(.0,.4,local.y));
c+=cloth*max(0.,n.y)*.065;
}
#ifdef SNOW
if(kind<1.5)c=snowCap(c,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),l=new L,{x:r,z:h,width:m,depth:e}=M.frame,o=new j(r+m/2,0,h+e/2);l.position.copy(o);for(const t of[!0,!1]){const a=new C(N(t),b,w.length);a.geometry.setAttribute("textiles",new q(Uint8Array.from(w,s=>+(s.canopy.goods==="textiles")),1)),a.position.copy(o).multiplyScalar(-1);const i=new B;for(const[s,n]of w.entries())i.position.set(n.x,A(n.x,n.z),n.z),i.rotation.y=n.heading,i.updateMatrix(),a.setMatrixAt(s,i.matrix),a.setColorAt(s,new T(...n.canopy.color));t&&(a.onBeforeRender=()=>{a.onBeforeRender=()=>{},F("/torikauppa.webp",!0,s=>{u.value=s,x.value=!0})}),a.layers.enable(1),a.name=t?"Kauppatori stalls":"Kauppatori roofs",l.addLevel(a,t?0:145,.1)}return l.addLevel(new _,1480,.08),l.visible=K.value,y.add(l),l}export{Y as market,N as stand};
