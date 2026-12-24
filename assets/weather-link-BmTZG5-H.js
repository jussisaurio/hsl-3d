const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/precipitation-1vK73IHq.js","assets/index-Sn65xIFo.js","assets/three-HoNuNNXC.js","assets/core-C_w0crWR.js","assets/fleet-buffers-DlZxEpdy.js","assets/surface-DOSZVC3J.js","assets/kauppatori-BCimmEFt.js","assets/landmarks-CJTgqJ01.js","assets/carriage-materials-mGIbAFnD.js","assets/index-B5sukK0b.css","assets/fmi-weather-CNI5qoUS.js"])))=>i.map(i=>d[i]);
import{t as A,_ as ze,u as Se,v as Fe,w as Ce}from"./three-HoNuNNXC.js";import{i as Ie,d as Pe,b as me}from"./fmi-weather-CNI5qoUS.js";import{k as Le}from"./station-cache-B8kzxIBG.js";import{i as Re,h as We}from"./surface-DOSZVC3J.js";import{aC as q,bP as Y}from"./index-Sn65xIFo.js";import{a8 as je,a9 as De,ac as Ee,b0 as qe}from"./core-C_w0crWR.js";import{e as Ne}from"./kauppatori-BCimmEFt.js";const ee=6e4,ve=t=>Math.max(0,Math.min(1,t)),Oe={rain:{t2m:8,ws_10min:5,wd_10min:242,rate:6,vis:3e3,n_man:8},snow:{t2m:-5,ws_10min:2,wd_10min:55,rate:2,vis:3400,n_man:6,cover:.64},frost:{t2m:-14,ws_10min:1,wd_10min:20,rate:0,vis:3e4,n_man:0,cover:0}},de=(t,n,e)=>t&&t.time<=e&&e-t.time<=n*ee?t:null;function Xe(t,n,e,i,o){const r=t==="live"&&o,s=Oe[t],f=r?de(n.station,30,i):null,u=r?de(n.grid,20,i):null,w=Re(e.z),S=We(e.x),M=(s==null?void 0:s.rate)??Ie(u,w,S,i),p=s||f,v=p==null?void 0:p.vis,b=p==null?void 0:p.n_man,I=Number.isFinite(v)?ve((7500-v)/7e3):0,C=b===9?1:ve((b??0)/8),d=(s==null?void 0:s.cover)??Math.max(C*C*.87,I*.74,M?Math.min(.99,.48+Math.sqrt(M)*.24):0),m=p==null?void 0:p.wd_10min,l=p==null?void 0:p.ws_10min,c=Number.isFinite(m)&&Number.isFinite(l)?l:0,y=(m||0)*Math.PI/180;return{mode:t,grid:u,station:f,rate:M,demo:s,lat:w,lon:S,online:o,cover:d,mist:I,windX:-Math.sin(y)*c,windZ:Math.cos(y)*c}}function Ze(t,n=Date.now,e){const i={grid:null,station:null},o={grid:5,station:10},r=new Set,s={grid:0,station:0},f={grid:0,station:0};let u,w;function S(v){w&&e.finish(w,v,n()),w=0}function M(v=!0){if(v)for(const b of r)s[b]=Math.min(s[b],n()+15e3);S(null),u==null||u.terminate(),u=null,r.clear()}function p(){var I,C;const v=n();for(const d of["grid","station"])((I=i[d])==null?void 0:I.time)>v&&(i[d]=null,s[d]=0);const b=e==null?void 0:e.read(v);b&&(!i.station||b.time>i.station.time)&&(i.station=b);for(const d of["grid","station"])if(!(r.has(d)||v<s[d])&&!(e&&d==="station"&&(w=e.reserve(v),!w))){if(s[d]=v+o[d]*ee*Math.min(4,2**f[d]),!u){try{u=t()}catch{S(null),f[d]++;continue}const m=u;u.onmessage=({data:l})=>{if(!(m!==u||!r.delete(l.key)))if(l.key==="station"&&S(l.value),l.value&&l.value.time<=n()&&(!i[l.key]||i[l.key].time<=l.value.time)&&(i[l.key]=l.value),l.value||l.repeat)f[l.key]=0;else{const c=l.key;f[c]++,s[c]=n()+o[c]*ee*Math.min(4,2**f[c])}},u.onerror=()=>{m===u&&M(!1)}}r.add(d),u.postMessage({key:d,time:(C=i[d])==null?void 0:C.time})}}return{cache:i,due:p,pause:M,pending:r}}function it(t,n){if(!t||!n)return null;let e=null;for(let i=0;i<t.values.length;i++){const o=t.values[i];if(o===65535||o<10||e&&o<=e.code)continue;const r=Pe(i,n);r&&(e={...r,code:o,time:t.time})}return e}function Be(t){if(!t||!(t.rate>0)||!Number.isFinite(t.rate))return 0;const n=1-t.snow;return n>0&&n<=1?n*Math.sqrt(t.rate/(t.rate+1.2)):0}function pe(t=2200,n=14e3){let e=0,i=-1/0,o=0,r=0;return(s,f,u)=>{const w=s-i;return w<0||w>1e3||(u.x-o)**2+(u.z-r)**2>120**2?e=f:f!==e&&(e+=(f-e)*(1-Math.exp(-w/(f>e?t:n)))),Math.abs(e-f)<.002&&(e=f),o=u.x,r=u.z,i=s,e}}function Ge(t,n){const e=([i,o,r],s)=>{const f=(.3*i+.6*o+.1*r)*s;return[i+(f*.97-i)*n,o+(f-o)*n,r+(f*1.04-r)*n]};t.away=e(t.away,.97),t.glow=e(t.glow,.88),t.zenith=e(t.zenith,1.25),t.sun=t.sun.map(i=>i*(1-.92*n)),t.ambient=t.ambient.map((i,o)=>i*(1+[-.17,-.13,-.09][o]*n)),t.veil*=1-n}const Te=`
varying vec3 direction;
void main(){
 vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
 direction=ray*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
}`,Ue=`
uniform bool daylight;
varying vec3 direction;
uniform sampler2D noiseMap;
uniform vec2 drift;
uniform float cover,mist,flakes;
${Ne}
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
}`;function Ve(t,n){const e={noiseMap:{value:n},cover:{value:0},mist:{value:0},flakes:{value:0},drift:{value:new De}},i=new je({vertexShader:Te,fragmentShader:Ue,uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1}),o=new Ee(new qe(2,2),i);o.name="Weather sky",o.renderOrder=-11,o.frustumCulled=!1,o.visible=!1,t.add(o);let r,s={cover:0,mist:0};function f(){o.visible=!1}function u(S,M,p){var l,c;f();const v=r==null?0:Math.min(1,Math.max(0,S-r)/1e3);r=S;const b=v?1-Math.exp(-v*1.35):1,I=Math.max(0,Math.min(1,(1300-p)/650));for(const y of["cover","mist"]){const k=s[y]+(M[y]-s[y])*b;s[y]=Math.abs(k-M[y])<.002?M[y]:k,e[y].value=s[y]*I}e.flakes.value=((l=M.demo)==null?void 0:l.t2m)<0||((c=M.station)==null?void 0:c.t2m)<0?1:0;const C=Math.max(0,Math.min(1,(s.cover-.5)/.4)),d=7500-7e3*s.mist;if(A(C*C*(3-2*C),s.mist?(4.3/d-4.3/7500)*(.2+.8*Math.max(0,1-p/700)):0,Ge),e.cover.value<.005&&e.mist.value<.005)return;const m=e.drift.value;m.x+=v*M.windX,m.y+=v*M.windZ,o.visible=!0}function w(){A(0,0),o.removeFromParent(),i.dispose(),o.geometry.dispose()}return{dispose:w,update:u,hide:f}}function $e({skyNoise:t,scene:n,camera:e,renderer:i,heightAt:o,roofAt:r,shelters:s,daylight:f,compact:u,wake:w,attach:S,live:M,snowfall:p},v={}){const b=Ze(v.worker??(()=>new Worker(new URL("/hsl-3d/assets/weather.worker-B6XBCrfv.js",import.meta.url),{type:"module"})),v.clock??Date.now,v.stationCache??Le),I=v.load??(()=>ze(()=>import("./precipitation-1vK73IHq.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]))),C=v.clock??Date.now,d=v.doc??document;let m="off",l,c,y,k,L,x,z,V,N,B,G=-1/0,$,H,te,D;const T={};let O=0;const ie=()=>({film:pe(),pools:pe(6e3,26e3)});let X=ie(),R=0,P=0,F;function ne(){X=ie(),P=0,O=0,b.pause(),G=-1/0,A(0,0),re()}function oe(){d.hidden?ne():w()}function he(a){if(["off","rain","snow","frost","live"].includes(a)){if(m!==a){const h=P>.02&&!d.hidden&&X;ne(),m==="off"&&d.addEventListener("visibilitychange",oe),m=a,z=null,N=null,m==="off"&&(d.removeEventListener("visibilitychange",oe),l==null||l.dispose(),k==null||k.dispose(),k=null,y==null||y.dispose(),y=null,c==null||c.dispose(),c=null,l=null,p==null||p(0),h?X=h:F==null||F.dispose(),P=h?1:0),P&&(R=0),S(m==="off"&&!P?null:le)}J(M()),w()}}function J(a){var W,Z,U;m==="live"&&a&&!d.hidden?b.due():B&&b.pause(),B=m==="live"&&a;const h=e.position,g=C();$=h.x,H=h.z,te=me($,H),x=Xe(m,b.cache,h,g,a),Se((W=x.demo||x.station)==null?void 0:W.t2m)&&Ce(),z=null,x.rate&&L?z=L.conditions(x.grid,x.station,x.lat,x.lon,g,x.demo):x.rate&&!V&&!N&&(V=!0,I().then(E=>{L=E,G=-1/0,!u&&i.extensions&&ye(E),w()}).catch(()=>{N="Precipitation unavailable"}).finally(()=>{V=!1})),R=Be(z),m!=="off"&&(p==null||p(m==="snow"||m==="frost"?1:m==="live"?Fe((Z=x.station)==null?void 0:Z.snow_aws):0)),(U=v.status)==null||U.call(v,x,b.pending.size,N),D==null||D(x,b.pending.size,N)}function ye({wetMirror:a}){a(i).then(h=>{F=h,Y.mirror=m==="off"&&!P?null:F}).catch(console.warn)}function se(a,h,g){P=X.film(a,h,g),q.roadFilm.value=P,q.puddles.value=X.pools(a,h,g),q.rainClock.value=R>0?a*.001%600:-1,Y.mirror=F??null,F==null||F.expire(performance.now())}function xe(a){const h=e.position;se(a,0,h),!P&&(Y.mirror=null,F==null||F.dispose(),S(null))}function ae(a,h){const g=e.position,W=$!==g.x||H!==g.z;(a-G>500||B!==(m==="live"&&h)||B&&W&&x.grid&&me(g.x,g.z)!==te)&&(G=a,J(h))}function we(a,h){if(d.hidden||m==="off"||(ae(a,h),!R||!z||z.snow>=.5||m==="live"&&!h))return;const g=e.position;if(!(g.y-o(g.x,g.z)>80))return k||(k=L.umbrellas(u,r),n.add(k.mesh)),k.begin(R,f.value),k}function be(a,h){const{cabin:g,online:W,regional:Z,view:U,cars:E,actors:K}=h;if(O=0,q.roadFilm.value=0,d.hidden)return;if(m==="off")return Z?void 0:xe(a);ae(a,W);const _=e.position;if(Z||m==="live"&&!W||!x.cover&&!x.mist&&!z&&!l||_.y>1600)return;const j=_.y-o(_.x,_.z),ue=j<125&&r(_.x,_.z,!0)>_.y+.1&&r(_.x,_.z,!0,!0)>_.y+.1;if((x.cover||x.mist)&&(l??(l=Ve(n,t))),l&&l.update(a,x,j),!ue&&j<700&&(x.demo||x.grid)&&se(a,R,_),!z||ue||j>=180)return;if(!c){c=L.precipitation({compact:u,noise:t});const{mesh:fe}=c,Q=()=>{(c==null?void 0:c.mesh)===fe&&n.add(fe),w()};i.extensions?L.linkRain(i,c,e,n).then(Q,Q):Q()}const ce=q.roadFilm.value;U&&R>0&&ce>.02&&j<60&&(E!=null&&E.length||K!=null&&K.length)&&(y||(y=L.tyreSpray(u,o,r),n.add(y.mesh)),y.update(a,z,ce,f.value,_,h)),T.cabin=g,T.day=f.value,T.eye=_;const{width:ke,height:_e}=i.domElement;c.cover.refresh(a,_,r,s==null?void 0:s.roofs,o),c.update(a,z,ke,_e,j,T)&&(O=Math.min(1,Math.sqrt(z.rate/6))*(1-z.snow)*Math.max(0,1-j/70))}function re(){q.roadFilm.value=0,l==null||l.hide(),c&&(c.mesh.visible=!1),y&&(y.mesh.visible=!1),k&&(k.mesh.visible=!1)}function Me(a){return D=a,J(M()),{dispose(){D===a&&(D=null)}}}function ge(a){O&&m!=="off"&&z&&(c==null||c.cover.sound(e,O,a))}const le={sound:ge,select:he,prepareCrowd:we,update:be,hide:re,subscribe:Me};return le}function He(t){const n=document.createElement("small");return n.className="wx-badge",document.querySelector("#trips").append(n),$e(t,{status({mode:e,online:i,station:o,grid:r},s,f){const u=e==="off"?"":f?"Weather error":e==="rain"?"Rain preview":e==="snow"||e==="frost"?"Snow preview":i?o&&r?"FMI live":s?"FMI…":o||r?"FMI partial":"FMI offline":"FMI paused";n.textContent!==u&&(n.textContent=u)}})}const nt=Object.freeze(Object.defineProperty({__proto__:null,weatherWithBadge:He},Symbol.toStringTag,{value:"Module"}));export{nt as a,it as s,He as w};
