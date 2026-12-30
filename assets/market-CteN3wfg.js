import{S as q,t as D}from"./index-CsrdqJAD.js";import{b as O,e as P,f as _,k as L,h as z,g as j,i as I,d as T}from"./kauppatori-CFjjepqL.js";import{af as F,D as B,cs as G,V,cr as S,cp as C,cn as K,cl as U,C as N,b4 as W,Q as X,I as $,aX as Q,M as E,B as H,F as A}from"./core-ChOuTcgi.js";import{w as J,b as R,s as Y,e as Z}from"./three-Dj-6U9jR.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const{stalls:w}=L;function tt(M,y){const h=[],g=[],f=[];function d(r,o,t,a,e,i=1,s=1){if(y&&(e>=5&&e<=11||e===4&&[r,o,t,a].every(([,v])=>v>1))||y===!1&&e>=16)return;const n=h.length/3;h.push(...r,...o,...t,...a),g.push(0,0,e,i,0,e,i,s,e,0,s,e),f.push(n,n+1,n+2,n,n+2,n+3)}function c(r,o,t,a,e,i,s){const n=r-a/2,v=r+a/2,m=o-e/2,l=o+e/2,p=t-i/2,b=t+i/2;for(const u of[p,b])d([n,m,u],[v,m,u],[v,l,u],[n,l,u],s,a,e);for(const u of[n,v])d([u,m,p],[u,m,b],[u,l,b],[u,l,p],s,i,e);d([n,l,p],[v,l,p],[v,l,b],[n,l,b],s,a,i)}const k=M?10:2;for(let r=0;r<4;r++){let t=function(a,e,i){const s=1.506*a*e,n=1.506*e;return[Math.cos(o)*s+Math.sin(o)*n,3.35-1.03*e-.078*(1-a*a)*e-i,Math.cos(o)*n-Math.sin(o)*s]};const o=r*Math.PI/2;for(let a=0;a<k;a++){const e=2*a/k-1,i=2*(a+1)/k-1,s=h.length/3;h.push(...t(e,0,0),...t(i,1,0),...t(e,1,0)),g.push(0,0,0,1,1,0,0,1,0),f.push(s,s+1,s+2),d(t(e,1,0),t(i,1,0),t(i,1,.225),t(e,1,.225),1)}}for(const r of[-1.4,1.4])for(const o of[-1.4,1.4])c(r,1.043,o,.041,2.52,.041,2);if(c(0,.35,1.024,2.61,.91,.72,3),c(0,.831,1.024,2.68,.062,.76,4),M){for(const o of[-1.4,1.4]){c(0,2.2,o,2.84,.041,.045,2);for(const t of[-1.4,1.4]){c(t,.09,o,.176,.18,.176,12),c(t,1.89,o,.066,.136,.066,12),c(t,2.18,o,.071,.113,.071,12);const a=t*.61;d([t,1.89,o],[a,2.186,o],[a,2.215,o],[t,1.919,o],2)}}for(const o of[-1.4,1.4])c(o,2.19,0,.041,.045,2.8,2);const r=(o,t,a,e)=>{const i=[[e,0],[0,e],[-e,0],[0,-e]];for(let s=0;s<4;s++){const[n,v]=i[s],[m,l]=i[(s+1)%4];d([o+n,t,a+v],[o,t+e*1.3,a],[o+m,t,a+l],[o,t-e*1.3,a],21)}};r(0,2.22,.55,.085),c(0,2.62,.55,.012,.68,.012,12);for(const o of[-1.56,1.56])for(let t=0;t<7;t++)r((t-3)*.46,2.12-.05*Math.abs(Math.sin(t*Math.PI/2)),o,.036);d([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),d([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),d([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),c(0,1.874,-.854,2.77,.044,.048,20);for(const o of[-1.34,1.34])c(o,1.329,-.854,.038,1.112,.044,20);for(let o=0;o<5;o++){const t=(o-2)*.522;for(let a=0;a<3;a++)c(t+.016*Math.sin(o+a),.913+a*.109,1.036,.488-a*.023,.103,.58-a*.022,16+a);for(let a=0;a<8;a++){const e=(i,s)=>[t+(i-4)*.059,s,-.854+.041*Math.sin(i*1.35+o)];d(e(a,1.03),e(a+1,1.03),e(a+1,1.871),e(a,1.871),19)}c(t,.916,1.02,.504,.135,.688,5),d([t-.236,1.113,.706],[t+.236,1.113,.706],[t+.236,.988,1.337],[t-.236,.988,1.337],6+o);for(const a of[-.244,.244])c(t+a,1.031,.817,.021,.185,.27,5);c(t,1.056,.694,.499,.188,.024,5),c(t,1.164,.803,.014,.214,.011,4),d([t-.132,1.185,.84],[t+.132,1.185,.84],[t+.132,1.317,.81],[t-.132,1.317,.81],11)}c(0,.417,-1.19,2.38,.88,.48,4);for(const o of[-.91,-.28,.61])c(o,1.02,-1.18,.53,.321,.405,5)}const x=new H;return x.setIndex(f),x.setAttribute("position",new A(h,3)),x.setAttribute("detail",new A(g,3)),x}function dt(M){const y={value:null},h={value:!1},g=new F({uniforms:{daylight:R,waveTime:J,signs:y,ready:h,..._},side:B,vertexShader:`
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
  ${O}
  ${P}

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
}`}),f=new G,{x:d,z:c,width:k,depth:x}=L.frame,r=new V(d+k/2,0,c+x/2);f.position.copy(r);const o=new S;f.addLevel(o,0,.1);for(const e of[!1,!0,void 0]){const i=e!==void 0,s=i?w.filter(l=>l.canopy.goods==="textiles"===e):w,n=new C(tt(i,e),g,s.length);n.geometry.setAttribute("textiles",new K(Uint8Array.from(s,l=>+(l.canopy.goods==="textiles")),1)),n.position.copy(r).multiplyScalar(-1);const v=new U;for(const[l,p]of s.entries())v.position.set(p.x,z(p.x,p.z),p.z),v.rotation.y=p.heading,v.updateMatrix(),n.setMatrixAt(l,v.matrix),n.setColorAt(l,new N(...p.canopy.color));let m=!i;j(n,1,()=>{m||(m=!0,q("/torikauppa.webp",!0,l=>{y.value=l,h.value=!0}))})(I(n,1,1)),n.layers.enable(1),n.name=i?"Kauppatori stalls":"Kauppatori roofs",i?o.add(n):f.addLevel(n,145,.1)}f.addLevel(new S,1480,.08);const t=new C(new W(9,9).rotateX(-Math.PI/2),new F({uniforms:{lampMix:Y.lampMix},vertexShader:`varying vec2 q;varying float far;
void main(){q=position.xz/4.5;vec4 p=viewMatrix*instanceMatrix*vec4(position,1.);far=smoothstep(900.,1400.,-p.z);gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 q;varying float far;
void main(){float r=dot(q,q);if(r>1.)discard;
gl_FragColor=vec4(vec3(1.25,.74,.36)*lampMix*(1.-far)*(1.-r)*(1.-r)*(.35+.65*smoothstep(.0,.14,r)),1.);}`,blending:Q,blendSrc:$,blendDst:X,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),w.length);t.name="Kauppatori lamplight",t.renderOrder=T.marketLamps,t.position.copy(r).multiplyScalar(-1);for(const[e,i]of w.entries())t.setMatrixAt(e,new E().makeTranslation(i.x,z(i.x,i.z)+.03,i.z));f.add(t);const{update:a}=f;return f.update=e=>{a.call(f,e),t.visible=Z()&&!f.levels[2].object.visible},M.add(f),D(w.map(e=>({x:e.x,z:e.z,y:z(e.x,e.z),c:Math.cos(e.heading),s:-Math.sin(e.heading),boxes:[{x:0,z:0,halfLength:1.43,halfDepth:1.43}]}))),f}export{dt as market,tt as stand};
