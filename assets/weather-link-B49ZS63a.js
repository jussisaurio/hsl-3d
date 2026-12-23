const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/precipitation-CTmF-lfm.js","assets/fleet-buffers-X_6k7_md.js","assets/core-BeBOqBH0.js","assets/street-strips-xeaxPStP.js","assets/index-fZNi-tGK.js","assets/three-CkKr9rKU.js","assets/kauppatori-D4q3aOS4.js","assets/surface-B-QZI3vF.js","assets/carriage-materials-DrGggX4B.js","assets/index-1tEmmjT3.css","assets/fmi-weather-C-ia-21e.js"])))=>i.map(i=>d[i]);
import{o as H,_ as ye,p as we,q as xe,r as be}from"./three-CkKr9rKU.js";import{i as Me,d as ge,b as se}from"./fmi-weather-C-ia-21e.js";import{bS as ke,aA as B}from"./index-fZNi-tGK.js";import{f as _e,e as ze}from"./street-strips-xeaxPStP.js";import{a8 as Fe,a9 as Se,ac as Ie,b0 as Ce}from"./core-BeBOqBH0.js";import{b as Le}from"./kauppatori-D4q3aOS4.js";const J=6e4,re=e=>Math.max(0,Math.min(1,e)),Pe={rain:{t2m:8,ws_10min:5,wd_10min:242,rate:6,vis:3e3,n_man:8},snow:{t2m:-5,ws_10min:2,wd_10min:55,rate:2,vis:3400,n_man:6,cover:.64},frost:{t2m:-14,ws_10min:1,wd_10min:20,rate:0,vis:3e4,n_man:0,cover:0}},ae=(e,i,t)=>e&&e.time<=t&&t-e.time<=i*J?e:null;function Re(e,i,t,n,o){const r=e==="live"&&o,s=Pe[e],u=r?ae(i.station,30,n):null,v=r?ae(i.grid,20,n):null,b=_e(t.z),F=ze(t.x),x=(s==null?void 0:s.rate)??Me(v,b,F,n),d=s||u,l=d==null?void 0:d.vis,w=d==null?void 0:d.n_man,I=Number.isFinite(l)?re((7500-l)/7e3):0,S=w===9?1:re((w??0)/8),f=(s==null?void 0:s.cover)??Math.max(S*S*.87,I*.74,x?Math.min(.99,.48+Math.sqrt(x)*.24):0),c=d==null?void 0:d.wd_10min,a=d==null?void 0:d.ws_10min,m=Number.isFinite(c)&&Number.isFinite(a)?a:0,h=(c||0)*Math.PI/180;return{mode:e,grid:v,station:u,rate:x,demo:s,lat:b,lon:F,online:o,cover:f,mist:I,windX:-Math.sin(h)*m,windZ:Math.cos(h)*m}}function We(e,i=Date.now,t){const n={grid:null,station:null},o={grid:5,station:10},r=new Set,s={grid:0,station:0},u={grid:0,station:0};let v,b;function F(l){b&&t.finish(b,l,i()),b=0}function x(l=!0){if(l)for(const w of r)s[w]=Math.min(s[w],i()+15e3);F(null),v==null||v.terminate(),v=null,r.clear()}function d(){var I,S;const l=i();for(const f of["grid","station"])((I=n[f])==null?void 0:I.time)>l&&(n[f]=null,s[f]=0);const w=t==null?void 0:t.read(l);w&&(!n.station||w.time>n.station.time)&&(n.station=w);for(const f of["grid","station"])if(!(r.has(f)||l<s[f])&&!(t&&f==="station"&&(b=t.reserve(l),!b))){if(s[f]=l+o[f]*J*Math.min(4,2**u[f]),!v){try{v=e()}catch{F(null),u[f]++;continue}const c=v;v.onmessage=({data:a})=>{if(!(c!==v||!r.delete(a.key)))if(a.key==="station"&&F(a.value),a.value&&a.value.time<=i()&&(!n[a.key]||n[a.key].time<=a.value.time)&&(n[a.key]=a.value),a.value||a.repeat)u[a.key]=0;else{const m=a.key;u[m]++,s[m]=i()+o[m]*J*Math.min(4,2**u[m])}},v.onerror=()=>{c===v&&x(!1)}}r.add(f),v.postMessage({key:f,time:(S=n[f])==null?void 0:S.time})}}return{cache:n,due:d,pause:x,pending:r}}function $e(e,i){if(!e||!i)return null;let t=null;for(let n=0;n<e.values.length;n++){const o=e.values[n];if(o===65535||o<10||t&&o<=t.code)continue;const r=ge(n,i);r&&(t={...r,code:o,time:e.time})}return t}function je(e){if(!e||!(e.rate>0)||!Number.isFinite(e.rate))return 0;const i=1-e.snow;return i>0&&i<=1?i*Math.sqrt(e.rate/(e.rate+1.2)):0}function le(){let e=0,i=-1/0,t=0,n=0;return(o,r,s)=>{const u=o-i;return u<0||u>1e3||(s.x-t)**2+(s.z-n)**2>120**2?e=r:r!==e&&(e+=(r-e)*(1-Math.exp(-u/410))),Math.abs(e-r)<.002&&(e=r),t=s.x,n=s.z,i=o,e}}function qe(e,i){const t=([n,o,r],s)=>{const u=(.3*n+.6*o+.1*r)*s;return[n+(u*.97-n)*i,o+(u-o)*i,r+(u*1.04-r)*i]};e.away=t(e.away,.97),e.glow=t(e.glow,.88),e.zenith=t(e.zenith,1.25),e.sun=e.sun.map(n=>n*(1-.92*i)),e.ambient=e.ambient.map((n,o)=>n*(1+[.3,.2,.08][o]*i)),e.veil*=1-i}const De=`
varying vec3 direction;
void main(){
 vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
 direction=ray*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
}`,Ee=`
uniform bool daylight;
varying vec3 direction;
uniform sampler2D noiseMap;
uniform vec2 drift;
uniform float cover,mist,flakes;
${Le}
float puff(vec2 uv,int octaves){
 mat2 turn=mat2(1.63,1.22,-1.22,1.63);
 float sum=0.,amp=.54;
 for(int i=0;i<octaves;i++){sum+=amp*texture2D(noiseMap,uv).r;uv=turn*uv;amp*=.5;}
 return sum;
}
void main(){
 vec3 ray=normalize(direction);
 float up=clamp(ray.y,0.,1.);
 vec2 at=ray.xz/max(.08,up+.055);
 vec2 low=(cameraPosition.xz+at*620.-drift)/64000.;
 vec2 high=(cameraPosition.xz+at*2100.-drift*.45)/190000.+.37;
 float mass=puff(low,5),sheet=puff(high,3);
 // Compare with the deck one step towards the sun: thinner there means
 // this side is lit.
 vec2 side=daylight?sunSide:vec2(.8,.6);
 float relief=clamp((mass-puff(low+side*.0011,3)-.06)*3.4,-1.,1.);
 float edge=smoothstep(.70-.42*cover,.92-.42*cover,mass+.10);
 float veil=smoothstep(.62-.5*cover,1.02-.5*cover,sheet+.12);
 float toward=max(0.,dot(ray,daylight?sunRay:moonRay));
 vec3 body,back;
 if(daylight){
   vec3 lit=mix(skyAway,skyGlow,.35+.4*pow(toward,2.))*1.03;
   vec3 dark=mix(skyZenith,skyAway,.42)*.80;
   back=mix(lit,mix(dark,lit,.55),sheet);
   body=mix(mix(dark,lit,.60),dark,smoothstep(.35,.85,mass))+relief*vec3(.085,.08,.07)*(.4+.6*skyLight);
   // The sun burns through thin cloud and rims the torn edges.
   vec3 gold=vec3(.55,.46,.33)*min(vec3(1.4),sunLight+.12);
   back+=gold*pow(toward,24.)*(1.-.7*veil);
   body+=gold*pow(toward,10.)*(4.*edge*(1.-edge))*.8;
 }else{
   // Street light, and snow that returns it, glow on the cloud base.
   float city=exp2(-3.2*up);
   vec3 glow=mix(vec3(.105,.112,.165),vec3(.292,.248,.216),city)*(1.+.28*flakes)+flakes*mix(vec3(.034,.034,.046),vec3(.105,.080,.052),city);
   back=glow*(.62+.20*sheet);
   body=glow*(.72+.62*mass+.16*relief);
   body+=vec3(.20,.22,.25)*pow(toward,40.)*(1.-edge)*step(0.,moonRay.y);
 }
 float a=1.-(1.-min(.97,cover*(.42+.62*veil)))*(1.-min(.95,cover*(.30+.75*edge)));
 vec3 c=mix(back,body,edge*(.55+.45*cover));
 float low_=exp2(-(11.-6.*mist)*up);
 c=mix(c,horizonColor(ray),low_);
 gl_FragColor=vec4(c,min(.988,max(a*smoothstep(0.,.05,up+.03),max(mist,.5*cover)*low_)));
}`;function Ne(e,i){const t={noiseMap:{value:i},cover:{value:0},mist:{value:0},flakes:{value:0},drift:{value:new Se}},n=new Fe({vertexShader:De,fragmentShader:Ee,uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1}),o=new Ie(new Ce(2,2),n);o.name="Weather sky",o.renderOrder=100.5,o.frustumCulled=!1,o.visible=!1,e.add(o);let r,s={cover:0,mist:0};function u(){o.visible=!1}function v(F,x,d){var a,m;u();const l=r==null?0:Math.min(1,Math.max(0,F-r)/1e3);r=F;const w=l?1-Math.exp(-l*1.35):1,I=Math.max(0,Math.min(1,(1300-d)/650));for(const h of["cover","mist"]){const M=s[h]+(x[h]-s[h])*w;s[h]=Math.abs(M-x[h])<.002?x[h]:M,t[h].value=s[h]*I}t.flakes.value=((a=x.demo)==null?void 0:a.t2m)<0||((m=x.station)==null?void 0:m.t2m)<0?1:0;const S=Math.max(0,Math.min(1,(s.cover-.5)/.4)),f=7500-7e3*s.mist;if(H(S*S*(3-2*S),s.mist?(4.3/f-4.3/7500)*(.2+.8*Math.max(0,1-d/700)):0,qe),t.cover.value<.005&&t.mist.value<.005)return;const c=t.drift.value;c.x+=l*x.windX,c.y+=l*x.windZ,o.visible=!0}function b(){H(0,0),o.removeFromParent(),n.dispose(),o.geometry.dispose()}return{dispose:b,update:v,hide:u}}function Oe({skyNoise:e,scene:i,camera:t,renderer:n,heightAt:o,roofAt:r,shelters:s,daylight:u,compact:v,wake:b,attach:F,live:x,snowfall:d},l={}){const w=We(l.worker??(()=>new Worker(new URL("/hsl-3d/assets/weather.worker-B6XBCrfv.js",import.meta.url),{type:"module"})),l.clock??Date.now,l.stationCache??ke),I=l.load??(()=>ye(()=>import("./precipitation-CTmF-lfm.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]))),S=l.clock??Date.now,f=l.doc??document;let c="off",a,m,h,M,P,y,k,G,W,E,N=-1/0,T,U,K,R;const O={};let j=0,Q=le(),q=0;function Y(){Q=le(),j=0,w.pause(),N=-1/0,H(0,0),te()}function A(){f.hidden?Y():b()}function ce(p){["off","rain","snow","frost","live"].includes(p)&&(c!==p&&(Y(),c==="off"&&f.addEventListener("visibilitychange",A),c=p,k=null,W=null,c==="off"&&(f.removeEventListener("visibilitychange",A),a==null||a.dispose(),M==null||M.dispose(),M=null,h==null||h.dispose(),h=null,m==null||m.dispose(),m=null,a=null,d==null||d(0)),F(c==="off"?null:ie)),V(x()),b())}function V(p){var C,X,Z;c==="live"&&p&&!f.hidden?w.due():E&&w.pause(),E=c==="live"&&p;const z=t.position,_=S();T=z.x,U=z.z,K=se(T,U),y=Re(c,w.cache,z,_,p),we((C=y.demo||y.station)==null?void 0:C.t2m)&&be(),k=null,y.rate&&P?k=P.conditions(y.grid,y.station,y.lat,y.lon,_,y.demo):y.rate&&!G&&!W&&(G=!0,I().then(D=>{P=D,N=-1/0,b()}).catch(()=>{W="Precipitation unavailable"}).finally(()=>{G=!1})),q=je(k),c!=="off"&&(d==null||d(c==="snow"||c==="frost"?1:c==="live"?xe((X=y.station)==null?void 0:X.snow_aws):0)),(Z=l.status)==null||Z.call(l,y,w.pending.size,W),R==null||R(y,w.pending.size,W)}function ee(p,z){const _=t.position,C=T!==_.x||U!==_.z;(p-N>500||E!==(c==="live"&&z)||E&&C&&y.grid&&se(_.x,_.z)!==K)&&(N=p,V(z))}function ue(p,z){if(f.hidden||c==="off"||(ee(p,z),!q||!k||k.snow>=.5||c==="live"&&!z))return;const _=t.position;if(!(_.y-o(_.x,_.z)>80))return M||(M=P.umbrellas(v,r),i.add(M.mesh)),M.begin(q,u.value),M}function fe(p,z){const{cabin:_,online:C,regional:X,view:Z,cars:D,actors:$}=z;if(j=0,B.roadFilm.value=0,f.hidden||c==="off")return;ee(p,C);const g=t.position;if(X||c==="live"&&!C||!y.cover&&!y.mist&&!k&&!a||g.y>1600)return;const L=g.y-o(g.x,g.z),ne=L<125&&r(g.x,g.z,!0)>g.y+.1&&r(g.x,g.z,!0,!0)>g.y+.1;if((y.cover||y.mist)&&(a??(a=Ne(i,e))),a&&a.update(p,y,L),!ne&&L<180){const he=Q(p,q,g);(y.demo||y.grid)&&(B.roadFilm.value=he)}if(!k||ne||L>=180)return;m||(m=P.precipitation({compact:v}),i.add(m.mesh));const oe=B.roadFilm.value;Z&&q>0&&oe>.02&&L<60&&(D!=null&&D.length||$!=null&&$.length)&&(h||(h=P.tyreSpray(v,o,r),i.add(h.mesh)),h.update(p,k,oe,u.value,g,z)),O.cabin=_,O.day=u.value,O.eye=g;const{width:de,height:pe}=n.domElement;m.cover.refresh(p,g,r,s==null?void 0:s.roofs,o),m.update(p,k,de,pe,L,O)&&(j=Math.min(1,Math.sqrt(k.rate/6))*(1-k.snow)*Math.max(0,1-L/70))}function te(){B.roadFilm.value=0,a==null||a.hide(),m&&(m.mesh.visible=!1),h&&(h.mesh.visible=!1),M&&(M.mesh.visible=!1)}function me(p){return R=p,V(x()),{dispose(){R===p&&(R=null)}}}function ve(p){j&&c!=="off"&&k&&(m==null||m.cover.sound(t,j,p))}const ie={sound:ve,select:ce,prepareCrowd:ue,update:fe,hide:te,subscribe:me};return ie}function Xe(e){const i=document.createElement("small");return i.className="wx-badge",document.querySelector("#trips").append(i),Oe(e,{status({mode:t,online:n,station:o,grid:r},s,u){const v=t==="off"?"":u?"Weather error":t==="rain"?"Rain preview":t==="snow"||t==="frost"?"Snow preview":n?o&&r?"FMI live":s?"FMI…":o||r?"FMI partial":"FMI offline":"FMI paused";i.textContent!==v&&(i.textContent=v)}})}const He=Object.freeze(Object.defineProperty({__proto__:null,weatherWithBadge:Xe},Symbol.toStringTag,{value:"Module"}));export{He as a,$e as s,Xe as w};
