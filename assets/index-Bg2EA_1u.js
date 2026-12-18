const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/doorway-YU9BGKXJ.js","assets/core-5oVeKtH8.js","assets/three-BEVOIndP.js","assets/vehicle-model-9lVCQqps.js","assets/market-front-pnf5hXnW.js","assets/temporal-Ca1lvjm-.js","assets/ortho-stream-D7cgfjan.js","assets/street-sound-6L9V1Xrv.js","assets/traffic-ahead-z2nsPcUs.js","assets/harbor-meshes-DtSdG28Y.js","assets/mesh-sphere-DSP8yTmR.js","assets/landmark-meshes-DGCz9nnk.js","assets/overview-Vsz3BVSr.js","assets/overview-B-YMMjus.css","assets/ride-exit-Don_nnV1.js","assets/boarding-Wx5tFCAM.js","assets/stop-search-DWz3TFVx.js","assets/ride-exit-CHxuN0bK.css","assets/departures-L6gjzeHR.js","assets/api-client-CB06npTg.js","assets/transit-endpoint-Dm1_vx67.js","assets/stop-register-B0KpLBhO.js","assets/walk-hud-CN2gILL1.js","assets/walk-hud-DEzAL0gt.css","assets/touch-stick-BM4nhQeu.js","assets/touch-stick-mHNZr24E.css","assets/finder-zmCsd9Dm.js","assets/finder-CqNVtNca.css","assets/recorder-2Bcxcf-s.js","assets/recorder-DVX09qvB.css","assets/excursions-D9oW_x_4.js","assets/excursions-CNKyvrXE.css"])))=>i.map(i=>d[i]);
import{c as _e,W as hm,S as ul,U as hl,t as pm,r as ve,a as mn}from"./three-BEVOIndP.js";import{cy as ho,b as co,K as wt,ai as yc,am as wc,aa as Ae,an as xe,ac as re,a8 as G,aN as mm,M as pe,a9 as qt,cj as Fi,g as F,au as bc,cb as eo,V as Ft,a as to,ct,ap as n0,cz as i0,D as Ze,I as Uo,a0 as Yu,bc as Ri,az as po,L as kn,cA as vm,cB as gm,b0 as fo,cg as Fe,C as tt,cp as Nt,ci as xm,cC as ym,ax as s0,a_ as bo,cf as Wt,cD as Sn,cE as wm,ab as de,cF as $t,cG as Mc,cH as Re,cq as Qe,cI as bm,ck as bi,cs as Mm,cr as Ku,cl as zm,cJ as zc,cK as Mi,b3 as km,cL as An,cM as Ra,cN as Sm,aX as Zu,cO as Am,ch as Mo,f as Pm,aj as _m,bN as Cm,ah as Qu,ca as Tm,cP as Ju,cQ as eh,c2 as Lm,S as th,cR as Im,aW as r0,cS as Dm,cT as l0,cw as cd}from"./core-5oVeKtH8.js";import bt from"/hsl-3d/assets/data-c3bfd0091c83dded85f7a164.js";import{s as Ke,e as rn,d as xs,u as yt,c as Em,o as Fm,h as Rm,w as Um,p as Nl,t as zi,f as Vi,g as jm,j as qm,k as Bi,r as fd,i as Wm,m as Vm,n as Bm,q as Nm,v as dd,x as $m,y as ta,l as Om,z as Gm,A as Hm,B as so}from"./vehicle-model-9lVCQqps.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function o(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=o(n);fetch(n.href,i)}})();const Xm="modulepreload",Ym=function(e){return"/hsl-3d/"+e},ud={},Je=function(t,o,a){let n=Promise.resolve();if(o&&o.length>0){let r=function(f){return Promise.all(f.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));n=r(o.map(f=>{if(f=Ym(f),f in ud)return;ud[f]=!0;const c=f.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${u}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":Xm,c||(d.as="script"),d.crossOrigin="",d.href=f,l&&d.setAttribute("nonce",l),document.head.appendChild(d),c)return new Promise((h,m)=>{d.addEventListener("load",h),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${f}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return n.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})},Km=new Set(["loads","touch","walk","fly","search","watch","planner","route","no_route","route_error","ride","bus","tram","train","ferry","photo","album","derby","spotting","lost","quiz","inspect","print","music","radio","skyline_under_2s","skyline_2_to_5s","skyline_over_5s","active_under_30","active_30_to_49","active_50_plus","live","context_lost","script_error"]),c0=!navigator.webdriver&&location.origin==="https://jussisaurio.github.io",$l="hsl-counts-off",Wf=navigator.globalPrivacyControl===!0||navigator.doNotTrack==="1";function kc(){try{return c0&&!Wf&&!localStorage.getItem($l)}catch{return!1}}let Ko=kc(),Vf;const hd=new Set,ui=new Set;function Zt(e){!Ko||!Km.has(e)||hd.has(e)||(hd.add(e),ui.add(e),Vf??(Vf=setTimeout(Bf,15e3)))}function Bf(){if(clearTimeout(Vf),Vf=void 0,!ui.size||!kc())return;const e=JSON.stringify([...ui].sort());ui.clear(),fetch("https://hsl-3d-journey.hsl3d.workers.dev/api/counts?api=1",{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:!0,body:e}).catch(()=>{})}c0&&(Zt("loads"),matchMedia("(pointer:coarse)").matches&&Zt("touch"),document.addEventListener("visibilitychange",()=>{document.hidden&&Bf()}),window.addEventListener("pagehide",Bf),window.addEventListener("error",()=>Zt("script_error")),document.addEventListener("webglcontextlost",()=>Zt("context_lost"),!0),document.addEventListener("click",e=>{var o,a;const t=(a=(o=e.target).closest)==null?void 0:a.call(o,"#excursion .trip-row");t&&Zt(t.dataset.go)},!0),window.addEventListener("storage",e=>{(e.key===$l||e.key===null)&&(Ko=kc(),Ko||ui.clear())}));let pd=!1;function Zm(e,t){if(!Ko||(t&&Zt("live"),pd||document.hidden||performance.now()<3500))return;const o=performance.getEntriesByName("hsl-skyline")[0];o&&(pd=!0,Zt(o.startTime<2e3?"skyline_under_2s":o.startTime<5e3?"skyline_2_to_5s":"skyline_over_5s"),Zt(e<30?"active_under_30":e<50?"active_30_to_49":"active_50_plus"))}function Qm(e){if(!c0)return;const t=document.createElement("button"),o=document.createElement("small");function a(){t.textContent="Usage counts · "+(Ko?"On":Wf?"Off by browser":"Off"),t.setAttribute("aria-pressed",String(Ko))}t.disabled=Wf,t.onclick=()=>{try{Ko?localStorage.setItem($l,"1"):localStorage.removeItem($l),Ko=kc(),Ko?Zt("loads"):ui.clear(),a()}catch{t.disabled=!0}},a(),o.textContent="We count loads, features, speed and errors. A daily secret helps estimate distinct IPs without saving addresses or individual hashes. We keep totals for 30 days.",e.append(t,o)}const md=36e5,Jm=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let vd;const Xa=new Map;function f0(e){const t=Math.floor(e/md);if(!Xa.has(t)){vd??(vd=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"}));let o,a;for(const n of vd.formatToParts(t*md))n.type==="weekday"&&(o=Jm.indexOf(n.value)),n.type==="hour"&&(a=Number(n.value));Xa.size>=24&&Xa.delete(Xa.keys().next().value),Xa.set(t,{hour:t,day:o,h:a})}return Xa.get(t)}function e4(e){const{h:t}=f0(e),o=a=>String(a).padStart(2,"0");return o(t)+":"+o(Math.floor(e/6e4)%60)+":"+o(Math.floor(e/1e3)%60)}function oh(e){for(const t of e)Xa.set(t.hour,t)}const Nf=[];function Rs(e){let t=!0;function o(){t&&(e(),t=!1)}return Nf.push(o),o}function ah(){if(!Nf.length)return;const e=()=>{Nf.shift()(),ah()};globalThis.requestIdleCallback?requestIdleCallback(e,{timeout:100}):setTimeout(e,0)}const U={value:!1};var Nu;const vn=new URLSearchParams((Nu=globalThis.location)==null?void 0:Nu.search).has("sunset"),d0=vn?[-.68,.145,-.733]:[.72,1,.54],u0=`normalize(vec3(${d0.map(e=>e.toFixed(3)).join(",")}))`,h0=vn?u0:"vec3(.53517,.743294,.401379)",nh=vn?`
vec3 sunsetTint(float facing){
return mix(vec3(.74,.665,.68),vec3(1.,.817,.557),facing*facing);
}
float sunsetTransmission(float facing,float vertical,float distanceXZ){
float veil=(1.-smoothstep(80.,660.,cameraPosition.y))*(1.-smoothstep(.2,.8,abs(vertical)));
return exp2(-distanceXZ*veil*(.0017+.004*pow(facing,6.)));
}
vec3 sunsetGrade(vec3 color){
return color*vec3(1.025,.902,.814)+vec3(.029,.024,.048);
}
`:"";class t4 extends ho{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Pt=new t4;let $f=0;function Sc(){$f++}Pt.addEventListener("childadded",Sc);Pt.addEventListener("childremoved",Sc);const o4=24;function ih(){return U.value?18:34}const zo=new F;function a4(e,t,o,a,n){const i=e.matrixWorld.elements,r=e.projectionMatrix.elements,s=1/r[0],l=1/r[5],f=Math.abs(i[9])+Math.abs(i[1])*s+Math.abs(i[5])*l;zo.subVectors(e.position,t);const c=Math.abs(zo.x*i[0]+zo.y*i[1]+zo.z*i[2]),u=Math.abs(zo.x*i[4]+zo.y*i[5]+zo.z*i[6]),d=Math.abs(zo.x*i[8]+zo.y*i[9]+zo.z*i[10]),h=(e.position.y-150)/f-d;return Math.max(o*(c/s+d),a*(u/l+d))<2*(n-2)*h}function n4(){}function i4({child:e}){e.updateMatrixWorld(!0),Sc()}function s4(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=n4,e.addEventListener("childadded",i4),e.addEventListener("childremoved",Sc)}let le;function r4(){const e=new co(1,1,{depthTexture:new yc(1,1,wc),minFilter:wt,magFilter:wt}),t=new Ae;t.setAttribute("position",new xe([-1,-1,0,3,-1,0,-1,3,0],3));const o=new re(t,new G({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new qt},border:{value:0},cubic:{value:!1},toOld:{value:new pe},toNew:{value:new pe},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D image;
uniform highp sampler2D depths;
uniform mat4 toOld,toNew;
uniform vec2 inverseSize;
uniform float border;
uniform bool cubic;
uniform bool fresh;
vec4 resolveCity(vec2 uv) {


vec2 p=uv/inverseSize-.5;
vec2 f=fract(p), a=floor(p)+.5;
vec2 l=-.5*f*(1.-f)*(1.-f), r=-.5*f*f*(1.-f);
vec2 mid=1.-l-r;
vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)*inverseSize;
vec4 c=textureLod(image,m,0.)*mid.x*mid.y;
c+=textureLod(image,vec2((a.x-1.)*inverseSize.x,m.y),0.)*l.x*mid.y;
c+=textureLod(image,vec2((a.x+2.)*inverseSize.x,m.y),0.)*r.x*mid.y;
c+=textureLod(image,vec2(m.x,(a.y-1.)*inverseSize.y),0.)*l.y*mid.x;
c+=textureLod(image,vec2(m.x,(a.y+2.)*inverseSize.y),0.)*r.y*mid.x;
return c/(1.-(l.x+r.x)*(l.y+r.y));
}
void main(){
vec2 at=gl_FragCoord.xy+vec2(border);
ivec2 px=ivec2(at);
float depth=texelFetch(depths,px,0).r;
if(fresh){
gl_FragDepth=depth;
gl_FragColor=texelFetch(image,px,0);
return;
}


vec2 dest=at*inverseSize*2.-1.;
vec4 q=toOld*vec4(dest,depth*2.-1.,1.);
vec2 uv=q.xy/q.w*.5+.5;
float z=textureLod(depths,uv,0.).r;
vec4 back=toNew*vec4(uv*2.-1.,z*2.-1.,1.);
uv+=(dest-back.xy/back.w)*.5;
z=textureLod(depths,uv,0.).r;
back=toNew*vec4(uv*2.-1.,z*2.-1.,1.);
gl_FragDepth=z==1.?1.:back.z/back.w*.5+.5;
gl_FragColor=cubic?resolveCity(uv):textureLod(image,uv,0.);
}`,depthFunc:mm}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new pe,view:new pe,stamp:-1/0,lens:new bc,eye:new F,orientation:new Fi,previous:new pe,current:new pe,remaining:0}}function l4(e){le!=null&&le.borrowed&&le.full===e&&(le.version=-1)}function pl(e,t,o,a,n=null,i=!1,r=490){var M;le||(le=r4(),t.add(le.copy));const{copy:s,target:l,projection:f,view:c}=le,{width:u,height:d}=e.domElement,h=s.material.uniforms,m=!!n&&i,p=n?i?ih():0:U.value?0:o4,v=u+2*p,g=d+2*p,x=n?u:v,y=n?d:g,w=le.full===n&&le.day===U.value&&le.version===$f&&le.border===p&&l.width===x&&l.height===y&&f.equals(o.projectionMatrix)&&a>=le.stamp,b=w&&c.equals(o.matrixWorldInverse),z=p?le.lens:o;if(p&&!b){z.copy(o,!1);const A=z.projectionMatrix.elements;A[0]*=u/v,A[5]*=d/g,A[8]*=u/v,A[9]*=d/g,z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),le.current.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)}const k=i&&o.position.y>=500&&!((M=o.view)!=null&&M.enabled)&&(!!n||!U.value),S=k&&w&&!b&&le.remaining>0&&a-le.stamp<37&&Math.abs(le.orientation.dot(o.quaternion))>.99999999&&le.eye.distanceTo(o.position)*d*o.projectionMatrix.elements[5]<(n?2*(p-2):40)*(o.position.y-150)&&a4(o,le.eye,u,d,p);if(h.fresh.value=!S,h.border.value=p,h.cubic.value=m&&U.value,S)le.remaining--,h.toOld.value.multiplyMatrices(le.previous,le.current.invert()),h.toNew.value.copy(h.toOld.value).invert();else if(!b||a-le.stamp>=r){le.borrowed=m,le.border=p,l.setSize(x,y),h.inverseSize.value.set(1/v,1/g),le.remaining=k?2:0,le.eye.copy(o.position),le.orientation.copy(o.quaternion),le.previous.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),le.full=n,le.day=U.value,le.stamp=a,le.version=$f,f.copy(o.projectionMatrix),c.copy(o.matrixWorldInverse);try{e.setRenderTarget(n||l),e.render(Pt,z),n&&!m&&(e.setRenderTarget(l),h.image.value=n.texture,h.depths.value=n.depthTexture,s.visible=!0,e.render(s,o))}catch(A){throw le.version=-1,A}finally{e.setRenderTarget(n),s.visible=!1,h.image.value=l.texture,h.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(l),h.image.value=n.texture,h.depths.value=n.depthTexture,s.material.uniformsNeedUpdate=!0),Pt.visible=!1,s.visible=!0;try{return e.render(t,o),m?l:n}finally{Pt.visible=!0,s.visible=!1}}const Of="/detail-index.pack",c4="/detail-compact.pack";function f4(e){return typeof e=="string"&&(e.startsWith("/city/walls/")||e.startsWith("/city/openings/")||e.startsWith("/roofs/survey/")||e.startsWith("/city/detail/")&&!e.endsWith(".json"))}function sh(e,t,o=Of){let a;return function(){return a??(a=t(o).then(async i=>{if(!i.ok)throw Error("Detail index HTTP "+i.status);const r=await i.json();Object.assign(e,r)}).catch(i=>{throw a=void 0,i}))}}var $u;const ys=(($u=bt)==null?void 0:$u[Of])&&sh(bt,()=>ke(_e()?c4:Of));function d4(){ys==null||ys().catch(()=>{})}function lr(e){return!bt||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(bt[e]??e.slice(1))}let rh=!0;queueMicrotask(()=>{rh=!1});async function ke(e,t){var n,i;rh&&await Promise.resolve(),ys&&!bt[e]&&f4(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await ys(),(i=t==null?void 0:t.signal)==null||i.throwIfAborted());const o=lr(e),a=await globalThis.fetch(o,t);return!bt||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}function u4(e,t=!1,o,a=!1){const n=t?o??new Int8Array(e.length/5*4):o??new Float32Array(e.length/5*3);for(let i=0,r=0;i<e.length;i+=15){const s=e[i+5]-e[i],l=e[i+6]-e[i+1],f=e[i+7]-e[i+2],c=e[i+10]-e[i],u=e[i+11]-e[i+1],d=e[i+12]-e[i+2],h=l*d-f*u,m=f*c-s*d,p=s*u-l*c,v=Math.sqrt(h*h+m*m+p*p)||1,g=t?Math.round(127*h/v):h/v,x=t?Math.round(127*m/v):m/v,y=t?Math.round(127*p/v):p/v;for(let w=0;w<(a?1:3);w++)n[r++]=g,n[r++]=x,n[r++]=y,t&&(n[r++]=0)}return n}const gd=827085640,h4=843862856,xd=860640072,p4=877417288,$c=128,yd=Uint16Array.from({length:216},(e,t)=>512|t%6|Math.floor(t/6)%6<<3|Math.floor(t/36)<<6);function m4(e,t=0,o){const a=new Uint8Array(e,t),n=new DataView(e,t);if(a.length<8&&!t)return e;const i=n.getUint32(0,!0),r=i===p4;if(!r&&i!==xd&&i!==h4&&i!==gd){if(t)throw Error("Missing survey stream");return e}const s=n.getUint32(4,!0);if(!s||s%3||s>(r?1.5:.5)*a.length)throw Error("Invalid survey size");const l=new Uint32Array(new ArrayBuffer(s*20),0,s*5),f=new Float32Array(l.buffer),c=new Float32Array(2),u=new Float32Array(2);let d=8;for(const h of[0,3]){const m=h===0?3:2,p=n.getUint32(d,!0),v=n.getUint32(d+4,!0);d+=8;const g=h===3&&(r||i===xd),x=d+v;let y=x+(g?6*p+8*Math.ceil(p/$c):p*m*4);if(p>s||y>a.length)throw Error("Truncated survey");const w=new Uint32Array(p);let b=0,z=d,k=1;if(r&&(d+=s/3,d>x))throw Error("Truncated survey tags");if(r&&!h){let M=0,A=0,P=0;for(let _=0;_<l.length;_+=15){let L=yd[a[z++]];if(!L)throw Error("Invalid survey tags");for(let C=_;C<_+15;C+=5,L>>>=3){const E=L&7;if(E){let j=C-E*5;if(E===5){let N=0,J=0,Y;do{if(d>=x||J>21)throw Error("Invalid survey code");Y=a[d++],N|=(Y&127)<<J,J+=7}while(Y&128);if(!N||N>b)throw Error("Invalid survey reference");j=w[b-N]}else if(j<0)throw Error("Invalid recent corner");l[C]=l[j],l[C+1]=l[j+1],l[C+2]=l[j+2]}else{if(b>=p)throw Error("Missing survey literal");const j=x+b;M=M+Oc(a,j,p)|0,A=A+Oc(a,j+4*p,p)|0,P=P+Oc(a,j+8*p,p)|0,l[C]=M,l[C+1]=A,l[C+2]=P,w[b++]=C}}}if(b!==p||d!==x)throw Error("Invalid survey dictionary");d=y;continue}const S=new Uint32Array(m);for(let M=h;M<l.length;M+=5){let A=5,P;if(r){if(k===1&&(k=yd[a[z++]],!k))throw Error("Invalid survey tags");A=k&7,k>>>=3}let _=-1;if(A===5){let L=0,C=0;do{if(d>=x||C>21)throw Error("Invalid survey code");P=a[d++],L|=(P&127)<<C,C+=7}while(P&128);if(L>b||r&&!L)throw Error("Invalid survey reference");L&&(_=w[b-L])}else if(A&&(_=M-5*A,_<h))throw Error("Invalid recent corner");if(_>=0)l[M]=l[_],l[M+1]=l[_+1],m===3&&(l[M+2]=l[_+2]);else{if(b>=p)throw Error("Missing survey literal");if(g){if(b%$c===0){const L=x+6*p+8*(b/$c);c[0]=n.getFloat32(L,!0),c[1]=n.getFloat32(L+4,!0)}for(let L=0,C=x+b;L<2;L++,C+=3*p){const E=a[C]|a[C+p]<<8,j=E>>>1^-(E&1);let N=a[C+2*p];if(N===255){N=0;let J=0;do{if(y>=a.length||J>28||(P=a[y++],J===28&&P>15))throw Error("Invalid atlas correction");N|=(P&127)<<J,J+=7}while(P&128)}f[M+L]=u[L]+j*c[L],l[M+L]+=N>>>1^-(N&1),u[L]=Number.isFinite(f[M+L])?f[M+L]:0}}else for(let L=0,C=x+b;L<m;L++,C+=4*p){const E=a[C]|a[C+p]<<8|a[C+2*p]<<16|a[C+3*p]<<24;i===gd?l[M+L]=E:l[M+L]=S[L]=S[L]+(E>>>1^-(E&1))}w[b++]=M}}if(b!==p||d!==x)throw Error("Invalid survey dictionary");d=y}if(d!==a.length)throw Error("Unexpected survey bytes");return l.buffer}function Oc(e,t,o){const a=e[t]|e[t+o]<<8|e[t+2*o]<<16|e[t+3*o]<<24;return a>>>1^-(a&1)}const v4=826561352,Gc=96;async function g4({source:e},t){const o=await e.arrayBuffer();if(o.byteLength<Gc)throw Error("Short detail header");const[a,n,i,r]=new Uint32Array(o,0,4),s=Gc+r*4;if(a!==v4||i>1||!n||n%3||r!==Math.ceil(n/96)*6||s+8>o.byteLength||new DataView(o).getUint32(s+4,!0)!==n)throw Error("Invalid compiled detail");const l=new Float64Array(o,16,10);if(!l.every(Number.isFinite)||l[9]<0)throw Error("Invalid detail bounds");const f=new Float32Array(m4(o,s),0,n*5);return{vertices:f,normals:u4(f),boxes:new Float32Array(o,Gc,r).slice(),bookshop:!!i,min:[l[0],l[1],l[2]],max:[l[3],l[4],l[5]],center:[l[6],l[7],l[8]],radius:l[9]}}let Un,x4=0,Hc=!1;const jn=new Map;function fa(e,t={},o){async function a(){const n=o&&await g4(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:n}:i}return Hc||typeof Worker>"u"?a():new Promise((n,i)=>{const r=()=>a().then(n,i);if(!Un){try{Un=new Worker(new URL("/hsl-3d/assets/decode-map.worker-BaR8rl_i.js",import.meta.url),{type:"module"})}catch{Hc=!0,r();return}Un.onmessage=({data:{id:l,image:f,mesh:c,error:u}})=>{const d=jn.get(l);jn.delete(l),u?d.reject(new Error(u)):d.resolve(c?{image:f,mesh:c}:f)},Un.onerror=()=>{Hc=!0,Un.terminate();for(const l of jn.values())l.fallback();jn.clear()}}const s=++x4;jn.set(s,{resolve:n,reject:i,fallback:r});try{Un.postMessage({id:s,source:e,options:t,page:o})}catch{jn.delete(s),r()}})}async function lh(e,t){const o=await ke(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const a=await fa(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(a.close(),t.throwIfAborted()),a}const hi=[];let ch=-1/0,wd=-1/0,bd=-1/0;function Us(e){ch=e+85}function Vt(e=performance.now()){return e<ch}function y4(e=performance.now()){return Ac(e)||Vt(e)&&e<bd?!0:(bd=e+330,!1)}function Gf(e){const t=hi[0];if(!t.opening&&Ac(e)||Vt(e)&&e-wd<t.interval){requestAnimationFrame(Gf);return}wd=e,hi.shift().resolve(),hi.length&&requestAnimationFrame(Gf)}function dt(e=125,t=!1){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(o=>{const a={resolve:o,interval:e,opening:t};t?hi.unshift(a):hi.push(a),hi.length===1&&requestAnimationFrame(Gf)})}let p0=-1/0,js=-1/0;function fh(e){Us(e),e-js>120&&(p0=e),js=e}function Ac(e=performance.now()){return e-js<100&&e-p0<720}function Pc(e=performance.now()){return e-js<2800}function w4(e=performance.now()){return e-js<620&&e-p0<1450}function da(e,t,o,a=4){const n=new eo,i=new AbortController;n.flipY=!1,n.anisotropy=a,n.addEventListener("dispose",()=>{var s;i.abort(),(s=n.image)==null||s.close()});async function r(){const s=await ke(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await fa(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await dt(),i.signal.aborted){l.close();return}n.image=l,n.needsUpdate=!0,o==null||o(n)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),n}const b4=[1,2,0,3,4,5,0,2,3,4,0,5,2,3,0,4,5,1];function M4(e){let t,o=1/0,a=1/0,n=0;for(let i=0;i<e.length;i+=8){if(e[i]>=0)continue;const r=~e[i]&3,s=e[i+1],l=e[i+3];let f;if(r===1)f=b4[Math.round((1045.781-l)/3.6465)];else{if(r===2||e[i+6]<1.65||e[i+7]<2.3||(s-o)**2+(l-a)**2<6.2**2)continue;f=6+Math.abs(Math.round(s*13+l*7))%3,f===n&&(f=f===8?6:f+1),n=f,o=s,a=l}f&&(t??(t=new Uint8Array(e.length/8)),t[i/8]=f)}return t}let Md=0,Xc;const Yc={value:null};function z4(e){Md++||(Xc=da("/city/prints.webp",!1,o=>{Yc.value=o})),e.uniforms.prints=Yc;function t(){e.removeEventListener("dispose",t),--Md||(Xc.dispose(),Xc=Yc.value=null)}e.addEventListener("dispose",t)}const Sr=32,Ar=[87,73,78,1];function dh(e){if(!(e.byteLength%Sr))return new Float32Array(e);const t=new Uint8Array(e);if(t.length%Sr!==Ar.length||Ar.some((n,i)=>t[i]!==n))throw Error("Invalid window tile");const o=new Uint8Array(t.length-Ar.length);let a=Ar.length;for(let n=0;n<Sr;n++){let i=0;for(let r=n;r<o.length;r+=Sr)o[r]=i+=t[a++]}return new Float32Array(o.buffer)}const k4=10.68,S4=`
vec3 westOffices(vec3 base,vec3 p,vec3 n,vec3 view){
vec2 q=mat2(.9985,.05475,-.05475,.9985)*(p.xz-vec2(92.72,167.45));
if(abs(q.y)>.045||q.x>0.02||q.x< -83.16||abs(n.z)<.96||p.y<10.67||p.y>25.87)return base;
float u=-q.x;
float z=(23.62-p.y)/3.533;
float row=floor(z+.5);
float cell=u/1.003;
float x=fract(cell)-.5;
float y=(z-row)*3.533;
vec2 w=max(fwidth(vec2(cell,z*3.533)),vec2(.004));
float frame=smoothstep(.454-.5*w.x,.454+.5*w.x,abs(x));
float edge=1.-smoothstep(.59-.5*w.y,.59+.5*w.y,abs(y));
float sill=1.-smoothstep(.035,.035+w.y,abs(y-.692));
float join=1.-smoothstep(.006,.006+w.x,abs(x+.16));
float bay=floor(cell);
float seed=fract(sin(dot(vec2(bay,row),vec2(41.759,5.691)))*482.9);
vec3 ray=reflect(-view,n);
float sky=smoothstep(-.05,.14,ray.y+.018*sin(17.*ray.x));
vec3 glass=mix(vec3(.096,.144,.171),horizonColor(ray)*vec3(.62,.715,.782),sky);
float blind=step(.73,seed)*smoothstep(-.13,.01,.9-y-seed*1.14);
glass=mix(glass,vec3(.563,.574,.546),blind*.78);
if(!daylight){
float room=floor(bay/3.);
float lit=step(.615,fract(sin(room*3.42+row*18.78)*96.27));
float ceiling=.35+.51*smoothstep(-.14,.44,-y+ray.y*.42);
glass=glass*.54+mix(vec3(1.,.712,.45),vec3(.705,.824,.958),step(.65,seed))*lit*(ceiling+.24*blind);
}
glass*=.77+.28*seed;
glass*=1.-.44*smoothstep(.4,.61,-y);
vec3 metal=daylight?vec3(.235,.254,.258):vec3(.091,.118,.165);
float err=max(step(21.,u)*step(u,36.),step(53.,u)*step(u,67.));
vec3 panel=mix(base,metal,.61+.39*err);
panel*=1.-.18*join-.21*exp(-abs(y-.78)*7.);
panel+=sill*metal*.51;
panel=mix(panel,mix(glass,metal*.58,frame),edge);
float flashing=1.-smoothstep(.075,.075+w.y,abs(p.y-25.62));
return mix(panel,metal*1.93,flashing);
}`;function uh(e,t){let o=0;for(let a=0;a<e.length;a+=8){const n=a+t,i=e[n],r=e[n+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(a!==o&&e.copyWithin(o,a,a+8),o+=8)}return e.subarray(0,o)}const Kc=e=>Math.abs(Math.sin(e)*43758.5453)%1;function A4(e,t,o){return[Kc(e*7+t*13+o*2),.21+.65*Kc(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),Kc(o*7+e*3)]}const Pn={paneImage:{value:null},panePlane:{value:new Ft},paneRect:{value:new Ft}},cr=`
uniform sampler2D paneImage;
uniform vec4 panePlane,paneRect;
vec3 streetImage(vec3 fallback,vec3 p,vec3 n,vec2 warp){
if(panePlane.w<=0.||dot(n.xz,panePlane.xy)<.9996)return fallback;
float gap=abs(dot(p.xz,panePlane.xy)-panePlane.z);
vec2 local=vec2(dot(p.xz,vec2(panePlane.y,-panePlane.x)),p.y);
vec2 uv=(local-paneRect.xy+warp)*paneRect.zw;
float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
float weight=panePlane.w*smoothstep(.0,.038,edge)*(1.-smoothstep(.06,.18,gap));
if(weight<=0.)return fallback;
vec3 image=textureLod(paneImage,vec2(1.-uv.x,uv.y),0.).rgb;
return mix(fallback,image,weight);
}
`;function Da(e,t,o,a,n,i,r,s=1){const l=Math.hypot(o,a);o/=l,a/=l;const f=e*a-t*o;return{nx:o,nz:a,offset:e*o+t*a,left:f-n/2,right:f+n/2,bottom:i,top:r,density:s}}function qn(e,t,o,a,n,i,r){const s=Math.sin(i),l=Math.cos(i);return Da(e+r*s,t+r*l,s,l,o,a,n,.72)}const P4=[qn(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),qn(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),qn(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),qn(140.26,395.51,11.12,8.02,19.01,.054,1.05),qn(177.3,382.35,35,4.57,13.95,.054,.4445),qn(107.08,386.46,27.56,5,13.35,.054,.2805),Da(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],Hf=new Map;function qs(e,t){t!=null&&t.length?Hf.set(e,t):Hf.delete(e)}function _4(e){const t=new Map;for(let a=0;a<e.length;a+=8){const[,n,i,r,s,l,f,c]=e.subarray(a,a+8),u=Da(n+.048*s,r+.048*l,s,l,f,i-c/2,i+c/2),d=Math.round(u.nx*2e3)+":"+Math.round(u.nz*2e3)+":"+Math.round(u.offset*10),h=t.get(d);if(!h){u.area=f*c,t.set(d,u);continue}h.left=Math.min(h.left,u.left),h.right=Math.max(h.right,u.right),h.bottom=Math.min(h.bottom,u.bottom),h.top=Math.max(h.top,u.top),h.area+=f*c}const o=[...t.values()];for(const a of o)a.density=Math.min(.83,a.area/((a.right-a.left)*(a.top-a.bottom)));return o}const hh=new to,Ol=new pe,Ni=new F,Oo=new Float64Array(24),C4=new Float64Array(24);function T4(e){Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),hh.setFromProjectionMatrix(Ol)}function L4(e,t){const{nx:o,nz:a,offset:n,left:i,right:r,bottom:s,top:l}=e,f=o*t.x+a*t.z-n;if(f<.38||f>104)return 0;const c=t.x*a-t.z*o;if(c<i-105||c>r+105||t.y>l+78)return 0;let u=Oo,d=C4,h=8;Oo[0]=Oo[6]=i,Oo[2]=Oo[4]=r,Oo[1]=Oo[3]=s,Oo[5]=Oo[7]=l;for(const g of hh.planes){const x=g.normal,y=x.x*a-x.z*o,w=g.constant+n*(x.x*o+x.z*a);let b=0,z=u[h-2],k=u[h-1],S=y*z+x.y*k+w;for(let A=0;A<h;A+=2){const P=u[A],_=u[A+1],L=y*P+x.y*_+w;if(S<0!=L<0){const C=S/(S-L);d[b++]=z+C*(P-z),d[b++]=k+C*(_-k)}L>=0&&(d[b++]=P,d[b++]=_),z=P,k=_,S=L}if(b<6)return 0;h=b;const M=u;u=d,d=M}let m=0,p,v;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let g=0;g<=h;g+=2){const x=u[g%h],y=u[g%h+1];Ni.set(o*n+a*x,y,a*n-o*x).applyMatrix4(Ol),g&&(m+=p*Ni.y-v*Ni.x),p=Ni.x,v=Ni.y,e.lo=Math.min(e.lo,x),e.hi=Math.max(e.hi,x),e.min=Math.min(e.min,y),e.max=Math.max(e.max,y)}return Math.abs(m)*.125*e.density*(1-ct.smoothstep(f,65,104))}function I4(e,t,o,a){const{nx:n,nz:i,offset:r}=o,s=n*t.x+i*t.z-r,l=t.x*i-t.z*n;e.position.set(t.x-2*s*n,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-n,-i),0);const f=.11+.06*(o.hi-o.lo),c=.11+.06*(o.max-o.min),u=o.lo-f,d=o.hi+f,h=o.max+c,m=o.min-c;a.set(u,m,1/(d-u),1/(h-m)),e.near=s+.21,e.far=s+480;const p=e.near/s;e.projectionMatrix.makePerspective((l-d)*p,(l-u)*p,(h-t.y)*p,(m-t.y)*p,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const ws=new bc,zd=new F;ws.isGlazingCamera=!0;let Xf,Go,Zc,kd=-1/0,Sd=-1/0,Ad=-1/0;const ml=new Ft,ph=new Ft,Yf=new to;let bs=!1;function D4(e,t,o,a){var x;bs=!1;const{panePlane:n}=Pn,i=e.position,r=_e(),s=Math.min(60,a-Ad);Ad=a;const l=n.value.w;if(ml.copy(n.value).w=0,t>155||i.y>94||o<.69){Go=null;return}T4(e);let f=0,c=0,u;function d(y){for(const w of y){const b=L4(w,i),z=b*(w===Go?1.26:1);w===Go&&(c=b),z>f&&(f=z,u=w)}}d(P4);for(const[y,w]of Hf)y.visible&&((x=y.parent)!=null&&x.visible)&&d(w);const h=r?.065:.018;if(f<h){Go=null;return}if(u!==Go&&c>h&&Zc===U.value&&l>.03){ml.w=Math.max(0,l-s/92);return}const m=u;m!==Go&&(Sd=a-(Go?0:136));const p=m!==Go||Zc!==U.value,g=zd.distanceToSquared(i)<4e-4?r?82:32:r?32:12;return(p||a-kd>=g)&&(Go=m,Zc=U.value,kd=a,zd.copy(i),I4(ws,i,m,ph),Yf.setFromProjectionMatrix(Ol.multiplyMatrices(ws.projectionMatrix,ws.matrixWorldInverse)),bs=!0,Xf??(Xf=new co(r?320:640,r?192:384,{minFilter:wt}))),ml.set(m.nx,m.nz,m.offset,ct.smoothstep(f,h,h*2.7)*ct.smoothstep(a-Sd,0,136)),bs?Yf:null}function E4(e,t,o){const{paneImage:a,panePlane:n,paneRect:i}=Pn;if(bs){bs=!1,n.value.w=0,i.value.copy(ph);const r=e.getRenderTarget();a.value=null;try{o==null||o(Yf),e.setRenderTarget(Xf),e.render(t,ws)}finally{o==null||o(),e.setRenderTarget(r),a.value=Xf.texture}}n.value.copy(ml)}const vt=new n0(-1,1,1,-1,.5,2400),mh=new F(...d0).normalize();vt.position.copy(mh);vt.lookAt(0,0,0);vt.layers.set(1);const F4=new i0({side:Ze,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),me={sunScroll:{value:new qt},sunDepth:{value:null},sunMatrix:{value:new pe},sunParams:{value:new F(0,0,0)}},we=`
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec2 sunScroll;
uniform vec3 sunParams;
float exposureAt(vec3 p,vec3 normal,float outside){
if(sunParams.z<=0.)return outside;
vec3 q=(sunMatrix*vec4(p+normal*sunParams.y,1.)).xyz*.5+.5;
float edge=max(abs(q.x-.5),abs(q.y-.5));
if(edge>.497)return outside;


q.xy+=sunScroll;
q.z-=.000023;
vec2 d=vec2(.57,.24)*sunParams.x;
vec2 r=vec2(-d.y,d.x);
float sun=.25*(texture(sunDepth,q+vec3(d,0.))+texture(sunDepth,q-vec3(d,0.))+
texture(sunDepth,q+vec3(r,0.))+texture(sunDepth,q-vec3(r,0.)));
return mix(outside,sun,(1.-smoothstep(.35,.495,edge))*sunParams.z);
}
`;function R4(e,t,o,a,n){const i=e>0?8-e:0,r=t>0?8-t:0;e&&Pd(i,0,Math.abs(e),8,o,a,n),t&&Pd(Math.max(0,-e),r,8-Math.abs(e),Math.abs(t),o,a,n)}function Pd(e,t,o,a,n,i,r){for(let s=t;s<t+a;){const l=s+i&7,f=Math.min(8-l,t+a-s);for(let c=e;c<e+o;){const u=c+n&7,d=Math.min(8-u,e+o-c);r(c,s,u,l,d,f),c+=d}s+=f}}let Pr,_r,_d,Kf=850,vh=!1,mo,Ms=!0,Zf,Qf,ni;const _a=new F,U4=vt.quaternion.clone().invert();function Ua(){Ms=!0}function j4(e,t,o,a,n,i=!1){const r=me.sunParams.value;if(r.z=U.value?1-ct.smoothstep(n,850,1550):0,!r.z)return;const s=vh&&n<Kf;if(i&&mo&&ni&&!s)return;if(!mo){const m=_e()?1024:2048;m===1024&&(Kf=1300);const p=new yc(m,m,wc);p.wrapS=p.wrapT=Uo,p.compareFunction=Yu,p.magFilter=p.minFilter=wt,mo=new co(m,m,{format:Ri,depthTexture:p}),r.x=1/m}const l=n<86||ni===160&&n<116,f=n>440||ni===1024&&n>=300,c=l?160:f?1024:448,u=c/8;_a.set(o,18,a).applyQuaternion(U4);const d=Math.round(_a.x/u)*u,h=Math.round(_a.y/u)*u;!Ms&&!s&&Zf===d&&Qf===h&&ni===c||q4(e,t,d,h,c,n)}function q4(e,t,o,a,n,i){const r=me.sunParams.value,s=n/8,l=(o-Zf)/s,f=(a-Qf)/s,c=!Ms&&n===ni&&n===1024&&Math.abs(o-Pr)<=n&&Math.abs(a-_r)<=n&&i>=Kf&&Math.abs(_a.z-_d)<400&&Math.abs(l)+Math.abs(f)===1;c||(Pr=o,_r=a,_d=_a.z,_a.set(o,a,_a.z).applyQuaternion(vt.quaternion),vt.position.copy(_a).addScaledVector(mh,1200),vt.updateMatrixWorld());const u=(o-Pr)/s&7,d=(a-_r)/s&7,h=o-Pr-n/2,m=a-_r-n/2,p=mo.width/8;function v(b,z,k,S){vt.left=h+b*s,vt.bottom=m+z*s,vt.right=vt.left+k*s,vt.top=vt.bottom+S*s,vt.updateProjectionMatrix()}function g(b,z,k,S,M,A){v(b,z,M,A),mo.viewport.set(k*p,S*p,M*p,A*p),mo.scissor.copy(mo.viewport),mo.scissorTest=c,e.setRenderTarget(mo),e.render(t,vt)}Ms=!1;const x=e.getRenderTarget(),y=t.overrideMaterial,w=t.background;try{t.background=null,t.overrideMaterial=F4,c?R4(l,f,u,d,g):g(0,0,0,0,8,8),v(0,0,8,8),me.sunScroll.value.set(u/8,d/8),r.y=n/mo.width*1.35,me.sunMatrix.value.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),vh=c,Zf=o,Qf=a,ni=n,me.sunDepth.value=mo.depthTexture}catch(b){throw Ms=!0,b}finally{e.setRenderTarget(x),t.overrideMaterial=y,t.background=w}}function Cd(e,t){const{width:o,height:a}=t;e.drawImage(t,0,0);const{data:n}=e.getImageData(0,0,o,a);for(let i=3;i<n.length;i+=4)n[i]=(n[i]-128)*2.008;return{data:new Uint8Array(n.buffer),width:o,height:a}}function W4(){var c,u,d;const e=new po(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=kn,e.magFilter=wt,e.needsUpdate=!0;const t="/facades.webp",o="/facades-small.webp";let a=!1,n=0,i;const r=(u=(c=globalThis.document)==null?void 0:c.getElementById)==null?void 0:u.call(c,"city"),s=e.image;function l(h,m){h.width<=e.image.width||(e.dispose(),i=m,e.image=h,e.source.dataReady=!0,e.needsUpdate=!0)}r&&typeof createImageBitmap=="function"&&(e.onUpdate=()=>{!i||e.image===s||(e.image.data=null,e.source.dataReady=!1)},r.addEventListener("webglcontextlost",()=>e.dispose()),r.addEventListener("webglcontextrestored",async()=>{if(e.image.data||!i)return;const h=i;e.image=s,e.source.dataReady=!0,e.needsUpdate=!0;try{const m=await createImageBitmap(h);try{const p=new OffscreenCanvas(m.width,m.height);l(Cd(p.getContext("2d"),m),h)}finally{m.close()}}catch{if(i!==h)return;a=!1,n=0,e.userData.upgrade()}}));function f(h){function m(){h===o?e.userData.upgrade():(a=!1,n=performance.now()+3e4)}function p(){new vm().load(lr(h),v=>{const g=document.createElement("canvas");g.width=v.width,g.height=v.height,l(Cd(g.getContext("2d"),v))},void 0,m)}if(typeof OffscreenCanvas>"u")return p();ke(h).then(v=>v.blob()).then(v=>{const g=new Worker(new URL("/hsl-3d/assets/facade.worker-BK1sIShR.js",import.meta.url),{type:"module"});g.onmessage=({data:x})=>{g.terminate(),x?l(x,v):p()},g.onerror=()=>{g.terminate(),p()},g.postMessage(v)}).catch(p)}return e.userData.upgrade=()=>{a||performance.now()<n||(a=!0,f(t))},(d=bt)!=null&&d[o]&&_e()?f(o):e.userData.upgrade(),e}const be=`
${nh}
const vec3 sunVector = ${h0};
vec3 horizonColor(vec3 ray) {
 ${vn?`if(daylight){
   return sunsetTint(clamp(dot(ray,sunVector),0.,1.));
 }`:""}
float facing = max(0.,dot(ray.xz,vec2(.8,.6)));
float lobe = facing*facing;
if(daylight) return mix(vec3(.64,.77,.87),vec3(.99,.88,.716),lobe*lobe);
return mix(vec3(.122,.196,.321),vec3(.335,.232,.262),lobe*lobe);
}
vec3 airlight(vec3 eye, vec3 color) {
float rangeXZ=length(eye.xz);
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));


float haze=1.-exp2(-rangeXZ*(.000235+.00022*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(3500.,9400.,rangeXZ)*(1.-aerial));
if(daylight) {

vec2 p=(cameraPosition-eye).xz;
float shadow=sin(dot(p,vec2(.0031,-.002)))+.57*sin(dot(p,vec2(.0028,.0067)));
color*=mix(vec3(1.02,1.,.959),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow));
color=max(vec3(.008),1.116*color-vec3(.069,.058,.042));
   ${vn?`
   float forward=max(0.,dot(ray,sunVector));
   haze=1.-(1.-haze)*sunsetTransmission(forward,ray.y,rangeXZ);
   color=sunsetGrade(color);
   `:""}
}else{
color=max(vec3(.006),color*vec3(1.065,1.072,1.14)-vec3(.025,.022,.021));
}

vec3 excess=max(color-.78,vec3(0.));
color=min(color,vec3(.78))+excess/(1.+excess*4.4);
return mix(color,horizonColor(ray),haze);
}
`,Ve={value:0},en={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new Ft)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function V4(e,t,o,a){let n=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,a-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(en.ferries.value[n].set(i.x,i.z,-Math.sin(r),Math.cos(r)),en.bends.value[n]=i.bend||0,en.speeds.value[n]=ct.smoothstep(i.speed||0,.35,5.6),++n===4)break}en.boatCount.value=n}const pi={cloudDome:{value:null},domeReady:{value:!1}},_c=`
uniform sampler2D cloudDome;
uniform bool domeReady;
vec3 photographedSky(vec3 ray,float lod){


float cosine=dot(ray,sunVector);
vec2 wind=vec2(sin(waveTime*.018),cos(waveTime*.013))*.077;
ray=normalize(ray+vec3(wind.x,0.,wind.y)*ray.y*(1.-smoothstep(.82,.99,cosine)));
vec2 axis=vec2(dot(ray.xz,vec2(.8,.6)),dot(ray.xz,vec2(-.6,.8)));
vec2 uv=vec2(.5+atan(axis.y,axis.x)*.15915494,asin(clamp(ray.y,0.,1.))*.63661977);
vec3 radiance=textureLod(cloudDome,uv,lod).rgb;
vec3 horizon=horizonColor(ray);
  ${vn?`if(daylight){
    float glow=max(0.,cosine);
    float clear=smoothstep(.03,.54,ray.y);
    vec3 clouds=mix(vec3(1.,.724,.53),vec3(.77,.787,.963),clear)*radiance;
    vec3 sky=mix(horizon,clouds,smoothstep(.012,.31,ray.y));
    sky+=vec3(.22,.152,.11)*pow(glow,24.)+vec3(.18,.18,.16)*pow(glow,330.);
    return mix(sky,vec3(1.,1.,.957),smoothstep(.99994,.99998,cosine));
  }`:""}
if(!daylight){


float overcast=1.-smoothstep(.02,.31,radiance.b-radiance.r);
vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,ray.y));
vec3 bounce=mix(vec3(.28,.211,.195),vec3(.085,.096,.156),smoothstep(.0,.47,ray.y));
radiance=mix(clear,bounce*(1.34-.62*radiance.g),overcast);
}
return mix(horizon,radiance,smoothstep(.002,.145,ray.y));
}
`,B4=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${_c}
vec3 harbor(vec3 eye, sampler2D noise, vec3 base, float weight) {


vec2 p=(cameraPosition-eye).xz;
vec2 wind=vec2(dot(p,vec2(.8,.6)),dot(p,vec2(-.6,.8)));

vec2 dx=dFdx(wind),dy=dFdy(wind);
if(weight<=.001)return base;


vec2 drift=vec2(1.,.12)*waveTime;
vec4 longWave=textureGrad(waveField,(wind-drift*2.7)/86.,dx/86.,dy/86.)-.5;
vec4 chop=textureGrad(waveField,(wind-drift*1.1)/24.,dx/24.,dy/24.)-.5;
mat2 skew=mat2(.8,-.6,.6,.8);
vec4 fine=textureGrad(waveField,(skew*wind-drift*.53)/6.,skew*dx/6.,skew*dy/6.)-.5;
vec2 slope=.21*longWave.xy+.32*chop.xy+.31*(fine.xy*skew);
vec3 normal=normalize(vec3(dot(slope,vec2(-.8,.6)),1.,dot(slope,vec2(-.6,-.8))));
vec3 view=normalize(eye);
vec3 reflection=reflect(-view,normal);


vec2 band=vec2(840.,362.);
vec4 gust=textureGrad(waveField,(wind-drift*4.6)/band,dx/band,dy/band)-.5;
float breeze=clamp(.5+gust.z*1.52,0.,1.);
float footprint=max(length(dx),length(dy));
float rough=smoothstep(.3,8.,footprint);
float fresnel=pow(1.-clamp(dot(view,normal),0.,1.),4.);
fresnel*=1.-rough*(.094+.19*breeze);
float facing=max(0.,dot(reflection,sunVector));
float glint=pow(facing,35.)*.16+pow(facing,310.)*1.65;
vec3 sky=mix(horizonColor(reflection),daylight?vec3(.29,.50,.75):vec3(.045,.065,.132),smoothstep(.0,.77,reflection.y));
if(domeReady&&fresnel>.01) sky=mix(sky,photographedSky(reflection,3.8),smoothstep(.01,.08,fresnel));
float windStreaks=.28*longWave.z+.41*chop.z+.13*fine.w;
vec3 sea=daylight ? vec3(.047,.227,.268) : vec3(.032,.077,.124);
sea+=windStreaks*(daylight?.21:.067);
sea=mix(sea,sky,.106+.79*fresnel);
#ifndef AERIAL_ATLAS
if(shoreStrength>0.){
vec4 projection=shoreProject*vec4(p.x,0.,p.y,1.);
vec2 lookup=.5+.5*projection.xy/max(.01,projection.w);
float falloff=smoothstep(.04,.11,min(min(lookup.x,lookup.y),min(1.-lookup.x,1.-lookup.y)));



float lod=rough*(1.24+1.31*smoothstep(8.,95.,footprint)+.58*breeze);
vec2 offset=vec2(.059,.174)*slope+rough*vec2(.006,.019)*gust.xy;
vec4 shore=textureLod(shoreImage,lookup+offset,lod);
vec4 smear=textureLod(shoreImage,lookup+offset*.72,lod+.58);
vec4 reflected=mix(shore,smear,.36);
vec3 tint=daylight?vec3(.67,.756,.805):vec3(.91,.855,.769);

float strength=shoreStrength*falloff*(.46+.47*fresnel)*(1.-.24*rough);
sea+=strength*(reflected.rgb*tint-reflected.a*sea);
if(!daylight)sea+=shoreStrength*falloff*max(reflected.rgb-.27,vec3(0.))*.44;
}
#endif
sea+=glint*(daylight?vec3(1.,.968,.852):vec3(.081,.109,.137));
for(int i=0;i<boatCount;i++){
vec2 delta=p-ferries[i].xy;
vec2 aft=ferries[i].zw;
float along=dot(delta,aft);
float track=max(0.,along-15.);
float across=abs(dot(delta,vec2(aft.y,-aft.x))-bends[i]*track*track);
float s=speeds[i];
float t=along+16.;
float lengthM=54.+112.*s;
if(t< -9.||t>lengthM||across>62.)continue;
float gap=length(vec2(across,max(0.,abs(along)-12.)))-4.25;
sea*=1.-.56*exp(-max(0.,gap)*.57);
if(s==0.||t<0.)continue;
vec2 local=vec2(dot(delta,vec2(aft.y,-aft.x)),along-waveTime*2.4);
float foam=textureGrad(noise,local*.048,dx*.048,dy*.048).r;
float bubbles=textureGrad(noise,local*.016,dx*.016,dy*.016).r;
float rough=chop.z+.54*longWave.z+.5*fine.w;
float crest=across-min(3.2,t*1.25)-t*.30+(.87+.033*t)*rough;
float wash=exp(-abs(crest)/(.64+.023*t))*(.67+.33*cos(crest*3.1));
float wake=max(0.,along-15.);
float trail=across-1.68+rough*(1.2+.034*wake);
float churn=exp(-abs(trail)/(1.46+.085*wake))*smoothstep(14.,17.,along);
float froth=clamp(foam+bubbles*.63+rough*.5-.24,.0,1.3);
float run=s*smoothstep(.0,3.,t)*(1.-smoothstep(26.,lengthM,t));
sea+=vec3(.045,.21,.185)*(daylight?1.:.32)*churn*run;
sea=mix(sea,daylight?vec3(.93,.985,.99):vec3(.36,.44,.53),clamp((wash+1.6*churn)*run*froth,0.,.98));
}
return mix(base,sea,weight);
}
`;async function N4(){try{return await new Promise((e,t)=>{const o=new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"});o.onmessage=({data:a})=>e(a),o.onerror=o.onmessageerror=()=>{o.terminate(),t(Error("Sea worker unavailable"))}})}catch{const e=await ke("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function $4(e){const t=new po(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Uo,t.generateMipmaps=!0,t.anisotropy=_e()?1:2,t.magFilter=wt,t.minFilter=kn,t.needsUpdate=!0,en.waveField.value=t,N4().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=new po(o,256,256,Ri);n.wrapS=n.wrapT=Uo,n.generateMipmaps=!0,n.magFilter=wt,n.minFilter=gm,n.needsUpdate=!0;const i=_e();lh(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new eo(s);l.wrapS=Uo,l.needsUpdate=!0,pi.cloudDome.value=l,pi.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new re(new fo(2,2),new G({depthWrite:!1,uniforms:{daylight:U,waveTime:Ve,...pi,weather:{value:n}},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D weather;
uniform float waveTime;
float clouds(vec2 uv){
mat2 r=mat2(1.71,1.19,-1.19,1.71);
float sum=0.,amp=.48;
for(int i=0;i<6;i++){
sum+=amp*texture2D(weather,uv).r;
uv=r*uv;
amp*=.535;
}
return sum;
}
varying vec3 direction;
      ${be}
      ${_c}
void main(){
vec3 ray=normalize(direction);
if(domeReady){
gl_FragColor=vec4(photographedSky(ray,0.),1.);
return;
}
vec3 horizon=horizonColor(ray);
vec3 zenith=daylight?vec3(.176,.451,.722):vec3(.018,.035,.092);
vec3 sky=mix(horizon,zenith,sqrt(clamp(ray.y*1.7,0.,1.)));
if(daylight)sky+=vec3(.31,.22,.11)*pow(max(0.,dot(ray,sunVector)),16.);
vec2 p=(cameraPosition.xz+ray.xz*1350./max(.045,ray.y+.035)+vec2(8.,3.)*waveTime)/184000.;
float layer=clouds(p);
float depth=smoothstep(.45,.7,layer)*smoothstep(.0,.11,ray.y);
float shade=clamp(.75+3.*(layer-clouds(p+.00062))-.63*(layer-.44),0.,1.);
vec3 vapor=daylight?mix(vec3(.58,.68,.78),vec3(1.,.992,.956),shade):mix(vec3(.19,.168,.197),vec3(.086,.112,.173),shade);
sky=mix(sky,vapor,depth*.94);
gl_FragColor=vec4(sky,1.);
}`}));r.renderOrder=100,r.frustumCulled=!1,e.add(r)}function O4(){const e=[],t=[],o=[];for(const[r,s,l,f]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[c,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c*r,u*s,l),t.push(f);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,f=r*4+(s+1)%4;o.push(l,f,f+4,l,f+4,l+4)}const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(a,a+1,a+2,a,a+2,a+3);const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(n,n+1,n+2,n,n+2,n+3);const i=new Ae;return i.setAttribute("position",new xe(e,3)),i.setAttribute("part",new xe(t,1)),i.setIndex(o),i}const gh=O4(),xh=`
uniform bool daylight;
attribute float part;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${be}
 ${we}
void main(){
vec3 center=instanceMatrix[3].xyz;
normalXZ=instanceMatrix[2].xz;
vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
if(distance(cameraPosition,center)>106.||dot(n,cameraPosition-center)<.3){
gl_Position=vec4(2.,2.,2.,1.);return;
}

vec3 profile=position;
if(instanceColor.y>1.){
if(abs(profile.x)==.458)profile.x=sign(profile.x)*(.5-.033/length(instanceMatrix[0].xz));
if(abs(profile.y)==.469)profile.y=sign(profile.y)*(.5-.048/instanceMatrix[1].y);
if(part==1.)profile.z+=.048;
}
extent=vec2(length(instanceMatrix[0].xz),instanceMatrix[1].y);


if(part==4.)profile.xy=sign(position.xy)*(.5+vec2(.23,position.y<0.?.34:.07)/extent);
vec4 p=instanceMatrix*vec4(profile,1.);
if(part==1.&&position.y<-.49)p.xyz+=n*.084;
eye=cameraPosition-p.xyz;
surface=part;
uvLocal=profile.xy;
variation=vec4(instanceColor.xy,fract(instanceColor.z),floor(instanceColor.z));


if(daylight&&instanceColor.y<1.)
variation.w=-.5-.5*sin(dot(center.xz,normalXZ)*.37);
beam=exposureAt(center+n*.16,n,1.)*max(0.,dot(n,sunVector));
gl_Position=projectionMatrix*viewMatrix*p;
}`,yh=`
uniform sampler2D facades,horizon,prints;
uniform vec2 origin;
uniform bool daylight;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${be}
 ${cr}
float strip(float x,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(x));}
void main(){
float d=length(eye);
float fade=1.-smoothstep(66.,104.,d);
vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
vec3 tangent=vec3(n.z,0.,-n.x);
vec3 v=normalize(eye);
vec3 ray=vec3(-dot(tangent,v),-v.y,max(.03,dot(v,n)));
vec3 plaster=mix(vec3(.27,.235,.19),vec3(.69,.655,.566),variation.y);
vec3 paint=plaster*(daylight?vec3(.73,.77,.83)+beam*vec3(.45,.39,.29):vec3(.30,.34,.47));
bool shop=variation.y>1.;
bool signPane=variation.y>2.&&variation.y<3.;
bool door=variation.y>3.&&variation.y<4.;
if(daylight&&!shop){
float finish=smoothstep(.03,.52,-variation.w*.78+variation.y*.22);
vec3 enamel=mix(vec3(.32,.273,.225),vec3(.90,.874,.805),finish);
paint=enamel*(vec3(.75,.79,.82)+beam*vec3(.38,.31,.23));
}
if(shop)paint=vec3(.21,.236,.253)*(daylight?.93+beam*.65:.62);
if(signPane)paint=daylight?vec3(.69,.66,.54):vec3(.33,.31,.215);
vec3 col=paint;
float opacity=.91;
if(surface>3.5){
vec2 outside=(abs(uvLocal)-.5)*extent;
vec2 offset=uvLocal*extent;
vec2 footprint=fwidth(offset);
if(max(outside.x,outside.y)<0.)discard;
float below=max(0.,(-uvLocal.y-.5)*extent.y);
float reach=min(.14,extent.y*.15);
float side=1.-smoothstep(.0,.11,max(0.,outside.x));
float sill=(1.-smoothstep(.01,reach,below))*side*step(.5,-uvLocal.y);
float recess=1.-smoothstep(.0,.06,length(max(outside,vec2(0.))));
col=vec3(.034,.031,.028);
opacity=.26*recess+.23*sill;
if(daylight&&beam>.0){


vec2 slope=vec2(dot(tangent,sunVector),sunVector.y)/max(.18,dot(n,sunVector));
vec2 halfSize=extent*.5;
vec2 projected=clamp(slope*(shop?.135:.087),vec2(-.18,0.),vec2(.18,.26));
vec2 delta=abs(offset+.5*projected)-halfSize-.5*abs(projected);

vec2 across=normalize(vec2(projected.y,-projected.x));
float bevel=abs(dot(offset,across))-dot(halfSize,abs(across));
float soft=clamp(.65*(footprint.x+footprint.y),.013,.044);
float shade=1.-smoothstep(-soft,soft,max(bevel,max(delta.x,delta.y)));
float lip=min(.28,slope.y*(shop?.22:.17));
float skew=clamp(below*slope.x/max(slope.y,.001),-.16,.16);
float ledge=(1.-smoothstep(lip-soft,lip+soft,below))*step(.5,-uvLocal.y)
*(1.-smoothstep(-soft,soft,abs(offset.x+skew)-halfSize.x));
opacity+=.52*beam*max(shade,ledge)*(1.-opacity);
}
}else if(surface<2.5){
col*=1.-.52*abs(surface-1.);
vec2 edge=(.5-abs(uvLocal))*extent;
float trim=min(edge.x,edge.y);
float width=max(.002,fwidth(trim)*.6);
col*=1.02+.26*strip(trim-.012,.006,width)-.38*strip(trim-.024,.004,width);
if(uvLocal.y<-.469)col*=1.24;
if(!shop&&daylight){


vec2 bead=edge-extent*vec2(.042,.031);
float inset=-min(bead.x,bead.y);
float sharp=1.-smoothstep(.01,.04,width);
float ledge=step(uvLocal.y,-.469);
float joint=strip(inset-.009,.004,width);
float glint=strip(inset-.016,.004,width);
col*=1.+sharp*(.29*glint-.45*joint);
vec3 metal=vec3(.52,.56,.58)*(.85+.46*beam);
metal*=1.+sharp*(.41*strip(edge.y-.009,.007,width)-.53*strip(edge.y-.019,.004,width));
col=mix(col,metal,ledge*.88);
}
}else{

vec2 local=uvLocal*extent;
vec2 box=vec2(max(1.7,extent.x*.8),max(1.61,extent.y*.69));
vec2 t=(box-sign(ray.xy)*local)/max(abs(ray.xy),vec2(.0001));
float back=(3.6+variation.z*1.65)/ray.z;
float hit=min(back,min(t.x,t.y));
vec3 q=vec3(local,0.)+ray*hit;
float ceiling=step(t.y,min(back,t.x))*step(0.,q.y);
float lit=smoothstep(.56,.735,variation.x);
vec3 light=mix(vec3(1.,.616,.305),vec3(.98,.877,.691),smoothstep(.38,.93,variation.z));
float wall=.66+.16*step(back,min(t.x,t.y))+.21*ceiling;
float corner=min(box.x-abs(q.x),box.y-abs(q.y));
if(hit==t.y)corner=min(box.x-abs(q.x),back*ray.z-q.z);
if(hit==t.x)corner=min(box.y-abs(q.y),back*ray.z-q.z);
wall*=.64+.36*smoothstep(0.,.42,corner);
float fixture=ceiling*strip(q.x,.56,.05)*strip(q.z-2.27,.14,.045);
vec3 room=daylight?vec3(.125,.129,.135)*wall:mix(vec3(.093,.116,.176),light*(.315+.56*variation.y),lit)*wall+fixture*lit*light*.49;


vec2 behind=(local+.18*ray.xy/ray.z)/extent;
float folds=.79+.21*sin(behind.x*61.+variation.z*18.);
float curtain=smoothstep(.25+.15*variation.z,.34+.14*variation.z,abs(behind.x));
room=mix(room,(daylight?vec3(.23,.223,.201):mix(vec3(.127,.14,.181),light*.82,lit))*folds,curtain);


float closed=smoothstep(.68,.75,variation.z);
float edge=.19-.34*variation.y;
float blind=closed*smoothstep(edge-.008,edge+.008,behind.y);
float line=behind.y*extent.y/.052;
float slat=.83+.16*cos(line*6.283)*(1.-smoothstep(.15,.55,fwidth(line)));
vec3 fabric=daylight?vec3(.387,.399,.387):mix(vec3(.146,.159,.178),light*.74,lit);
room=mix(room,fabric*slat,blind);
if(shop){


vec2 p=vec2(dot(tangent,cameraPosition-eye),local.y);
vec2 display=p+1.24*ray.xy/ray.z;
vec2 cell=display*vec2(4.,2.65);
vec2 fw=fwidth(cell);
float detail=1.-smoothstep(.24,.75,max(fw.x,fw.y));
float seed=fract(sin(dot(floor(cell),vec2(7.43,45.66)))*4136.);
float goods=step(.12,fract(cell.x))*step(fract(cell.y),.52+.39*seed);
float shelf=strip(fract(cell.y+.5)-.5,.052,max(.003,fw.y*.6));
vec3 item=mix(vec3(.57,.24,.14),vec3(.24,.46,.39),seed);
item=mix(item,vec3(.82,.71,.44),step(.74,seed));
vec3 rack=mix(vec3(.11,.12,.12),item,goods*.7);
rack=mix(rack,vec3(.49,.43,.33),shelf);
float bay=1.-smoothstep(.88,.96,abs(fract(display.x*.174)*2.-1.));
float stock=bay*(1.-smoothstep(.08,.14,display.y))*smoothstep(-1.22,-1.13,display.y);
vec2 lightPos=p+3.1*ray.xy/ray.z;
float rail=strip(lightPos.y-.92,.043,max(.004,fwidth(lightPos.y)*.5));
float spot=1.-smoothstep(.38,.43,abs(fract(lightPos.x*.28)-.5));
room=mix(vec3(.082,.098,.107),mix(vec3(.26,.22,.18),rack,detail),stock);
room*=daylight?.56:1.28;
float table=strip(display.y+.34,.047,max(.004,fwidth(display.y)*.5));
float post=strip(fract(display.x*.55)-.5,.025,max(.002,fwidth(display.x)*.33));
float counter=max(table,post*step(display.y,-.34));
if(variation.y>3.){
room=vec3(.124,.15,.156)+vec3(.11,.076,.044)*smoothstep(.85,1.,abs(sin(lightPos.x*.82)));
if(!door)room+=vec3(.39,.27,.15)*counter;
}
room+=mix(vec3(1.,.73,.42),vec3(.89,.94,1.),variation.x)*spot*rail*(daylight?.48:.98);
}


bool printed=variation.w>.5&&textureSize(prints,0).x>1;
if(printed){
vec2 size=signPane?extent:vec2(1.08,.90);
vec2 at=(local+ray.xy/ray.z*(signPane?.026:.19))/size;
vec2 fw=max(vec2(.001),fwidth(at));
float edge=max(abs(at.x),abs(at.y));
float aa=max(fw.x,fw.y)*.55;
float tile=variation.w-1.;
vec2 cell=vec2(mod(tile,4.),floor(tile*.25));
vec2 uv=(cell+.5+clamp(at,vec2(-.485),vec2(.485))*vec2(1.,-1.))*vec2(.25,.5);
vec3 ink=textureLod(prints,uv,clamp(log2(max(fw.x*384.,fw.y*320.)),0.,3.)).rgb;
ink*=daylight?.84+.16*beam:signPane?.82:.61;
if(signPane)room=ink*(.76+.24*smoothstep(0.,.065,.49-edge));
else{
float wire=strip(abs(at.x)-.38,.003,fw.x)*step(.5,at.y);
room*=1.-.7*wire;
vec3 paper=mix(ink,vec3(.76,.72,.64),smoothstep(.465-aa,.465+aa,edge));
room=mix(room,paper,1.-smoothstep(.5-aa,.5+aa,edge));
}
}
vec3 reflected=reflect(-v,n);
vec3 pos=cameraPosition-eye;
vec3 opposite=pos+reflected*(32./max(.3,ray.z));
float skyline=textureLod(horizon,(opposite.xz-origin)/1216.,0.).r*255.;
float sky=smoothstep(-3.,4.,opposite.y-skyline);
vec2 uv=vec2(dot(tangent,opposite),opposite.y)/vec2(23.,20.);
vec3 buildings=textureGrad(facades,fract(uv)*.328+vec2(.336,.669),dFdx(uv)*.328,dFdy(uv)*.328).rgb;
vec3 reflection=mix(buildings*(daylight?.69:.18),horizonColor(reflected),sky);
reflection=streetImage(reflection,pos,n,.013*(variation.xz-.5));
float fresnel=pow(1.-ray.z,4.);
col=mix(room,reflection,(daylight?.36:.105)+.47*fresnel);



vec2 aa=max(vec2(.002),.61*fwidth(local));
float relief=1.-smoothstep(27.,58.,d);
vec2 shift=ray.xy/ray.z*(shop?.062:.046)*relief;
vec2 front=local-shift;
vec2 mid=local-.5*shift;
vec2 radius=.5*abs(shift);
float barY=extent.y*(shop?.31:.20);
float rail=shop?.019:.025;
float face=strip(front.y-barY,rail,aa.y);
float body=strip(mid.y-barY,rail+radius.y,aa.y);
float seal=strip(local.y-barY,rail+.011,aa.y);
if(!shop&&extent.x>1.){
float pitch=extent.x*.24;
float center=extent.x>1.82?clamp(floor(mid.x/pitch+.5),-1.,1.)*pitch:0.;

if(extent.x>1.82&&extent.x<2.36)center=(mid.x<0.?-1.:1.)*extent.x*.157;
float width=abs(center)>.0?.021:.026;
face=max(face,strip(front.x-center,width,aa.x));
body=max(body,strip(mid.x-center,width+radius.x,aa.x));
seal=max(seal,strip(local.x-center,width+.012,aa.x));
}
vec2 surround=(.5-abs(uvLocal))*extent-(shop?vec2(.033,.048):vec2(.042,.031)*extent);
col*=.60+.40*smoothstep(0.,.068,min(surround.x,surround.y));
col*=1.-.56*seal;
col=mix(col,paint*.42,body);
col=mix(col,paint*(.93+.26*strip(front.y-barY-rail+.004,.004,aa.y)*relief),face);
if(door){
float mark=strip(local.y+.03,.038,max(.003,.61*fwidth(local.y)));
col=mix(col,vec3(.85,.89,.87),.63*mark);
}
if(signPane)col=printed?mix(room,reflection,.135+.48*fresnel)
:reflection*(daylight?.74:.2)+vec3(.17,.18,.16);


opacity=signPane?(printed?.987:.19):shop?(daylight?.87:.93):.973;
if(!signPane)opacity=mix(opacity,.98,max(face,body));
}
gl_FragColor=vec4(airlight(eye,col),opacity*fade);
}`;let Cr;function G4(){return Cr||(Cr=new Fe(gh,new G({vertexShader:xh,fragmentShader:yh,transparent:!0,depthWrite:!1}),1),Cr.setColorAt(0,new tt)),Cr}function H4(e,t,o){const a=new G({uniforms:{daylight:U,...me,...Pn,prints:{value:null},facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:xh,fragmentShader:yh}),n=new Fe(gh,a,e.length/8);return n.name="Recessed windows",n.renderOrder=-2,n.userData.layout=M4(e),wh(n,e,o),n}function wh(e,t,o){var l;let a=0,n=!1;const i=o?new Float32Array(t.length):t,r=new pe,s=new tt;for(let f=0;f<t.length;f+=8){const[,c,u,d,h,m,p,v]=t.subarray(f,f+8);if(!(o&&(c-o.x)**2+(d-o.z)**2>21025)){if(o&&i.set(t.subarray(f,f+8),a*8),r.set(m*p,0,h,c,0,v,0,u,-h*p,0,m,d,0,0,0,1),e.setMatrixAt(a,r),s.fromArray(A4(c,u,d)),t[f]<0){const g=~t[f]&3;s.g+=1+g;const x=(l=e.userData.layout)==null?void 0:l[f/8];x&&(n=!0,s.b=x+Math.min(.99999,s.b)),s.r=Math.abs(Math.sin(Math.round((h*c+m*d)*2)*7.31))}e.setColorAt(a++,s)}}n&&!e.userData.prints&&(z4(e.material),e.userData.prints=!0),e.count=a,e.visible=a>0,e.boundingSphere=null;for(const f of[e.instanceMatrix,e.instanceColor])!f||!a||(f.clearUpdateRanges(),f.addUpdateRange(0,a*f.itemSize),f.needsUpdate=!0);qs(e,_4(i.subarray(0,a*8))),o&&(e.userData.center={x:o.x,z:o.z})}function bh(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.doors&&(t.doors.removeFromParent(),t.doors.dispose(),t.doors.geometry.dispose(),t.doors.material.dispose()),t.front&&(t.front.removeFromParent(),t.front.geometry.dispose(),t.front.material.dispose()),t.panes&&(qs(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}const X4=new Set(["18-149234-75875","17-74617-37943","17-74619-37942","17-74620-37941"]);function Mh(e,t,o){var s;if(t>131){bh(e);return}const a=e.userData.windowJob;if(a){const l=(s=a.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&wh(a.panes,a.data,o);return}if(t>98)return;const n=e.userData.windowJob={controller:new AbortController},i=n.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;ke("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)&&(await dt(),!i.aborted&&(n.data=dh(l),e.name==="17-74616-37937"&&(n.data=uh(n.data,1)),n.panes=H4(n.data,r,o),e.add(n.panes),r.grain&&X4.has(e.name)&&Je(async()=>{const{doorwayDetails:f}=await import("./doorway-YU9BGKXJ.js");return{doorwayDetails:f}},__vite__mapDeps([0,1,2,3])).then(({doorwayDetails:f})=>{i.aborted||(n.doors=f(e.name,n.data,r.grain),n.doors&&e.add(n.doors))}).catch(f=>{i.aborted||console.warn("Door details unavailable",f)}),e.name==="17-74619-37942"))){const{marketFront:f}=await Je(async()=>{const{marketFront:c}=await import("./market-front-pnf5hXnW.js");return{marketFront:c}},__vite__mapDeps([4,1,2,3]));if(i.aborted)return;n.front=f(),e.add(n.front)}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function Y4(){const e=new Map,t=new Map;function o(a,n,i,r,s=i/2){let l=e.get(a);if(!l){l=document.createElement("canvas"),l.width=Math.ceil(n*2),l.height=i*2;const f=l.getContext("2d");f.setTransform(2,0,0,2,l.width/2,s*2),r(f),e.size>=80&&e.delete(e.keys().next().value),e.set(a,l)}return l}return{district(a,n,i,r){const s=o("district/"+r,180,32,l=>{l.textAlign="center",l.textBaseline="middle",l.font="600 11px Arial",l.letterSpacing="2.6px",l.fillStyle="#f1f7ffcc",l.shadowColor="black",l.shadowBlur=7,l.fillText(r,0,0)});a.drawImage(s,n-90,i-16,180,32)},city(a,n,i,r){const s=o("city/"+r,150,26,l=>{l.textAlign="center",l.textBaseline="middle",l.font="bold 13px Arial",l.letterSpacing="2px",l.lineWidth=3.5,l.lineJoin="round",l.strokeStyle="#ffffffed",l.fillStyle="#233847",l.strokeText(r,0,0),l.fillText(r,0,0)});a.drawImage(s,n-75,i-13,150,26)},regional(a,n,i,r){let s=t.get(r);if(!s){const l=typeof OffscreenCanvas<"u"&&OffscreenCanvas.prototype.transferToImageBitmap,f=l?new OffscreenCanvas(20,20):document.createElement("canvas");f.width=f.height=20;const c=f.getContext("2d");c.setTransform(2,0,0,2,10,10),c.fillStyle=r,c.strokeStyle="white",c.beginPath(),c.arc(0,0,3.5,0,2*Math.PI),c.fill(),c.stroke(),s=l?f.transferToImageBitmap():f,t.set(r,s)}a.drawImage(s,n-5,i-5,10,10)},dot(a,n,i,r){const s=o(r,42,42,l=>{l.fillStyle=l.shadowColor=r,l.shadowBlur=14,l.beginPath(),l.arc(0,0,4,0,7),l.fill(),l.shadowBlur=0,l.fillStyle="white",l.beginPath(),l.arc(0,0,2,0,7),l.fill()});a.drawImage(s,n-21,i-21,42,42)},badge(a,n,i,r,s,l,f,c,u){const d=s+(l?"s":"n")+(f?u?"m":"r":"l")+c,h=f&&!l,m=h?25:32,p=o(d,2*r+36,64,v=>{h&&(v.fillStyle=s,v.fillRect(-.8,0,1.6,u?31:37)),v.shadowColor="#030819",v.shadowBlur=f?4:12,v.shadowOffsetY=4,v.beginPath(),v.roundRect(-r,-13,r*2,26,9),v.fillStyle=l?s:"#091526",v.fill(),v.shadowBlur=v.shadowOffsetY=0,v.strokeStyle=l?"white":s,v.lineWidth=1.6,v.stroke(),v.fillStyle=l?"#071221":"white",v.textAlign="center",v.textBaseline="middle",v.font="bold 14px Arial",v.fillText(c,0,1)},m);a.drawImage(p,n-p.width/4,i-m,p.width/2,64)}}}const fs=[0,-18,18,-34,34],Tr=new Uint32Array(fs.length);function K4(e,t){Tr.fill(0);for(const a of t){if(Math.abs(a.x-e.x)>=55)continue;const n=a.y-e.y;if(!(Math.abs(n)>=46))for(let i=0;i<fs.length;i++)Math.abs(n-fs[i])<12&&Tr[i]++}let o=0;for(let a=1;a<fs.length;a++)Tr[a]<Tr[o]&&(o=a);return fs[o]}function Z4(e,t,o,a,n,i){for(const l of e)if(Math.abs(l.x-o)<n+52&&Math.abs(l.y-a)<24)return!0;const r=n+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-a)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}function Lr(e,t){return t.priority-e.priority||t.p.y-e.p.y||e.index-t.index}function Q4(e,t,o){if(o!==e.length){e.length=o;for(let n=0;n<o;n++)e[n]=t[n];e.sort(Lr);return}let a=32;for(let n=1;n<o;n++){const i=e[n];if(Lr(e[n-1],i)<=0)continue;let r=n;do e[r]=e[r-1],r--,a--;while(r&&Lr(e[r-1],i)>0);if(e[r]=i,a<=0){e.sort(Lr);return}}}const zh=(e,t)=>(t.angle-e.angle+540)%360-180;function kh(e,t,o,a={}){const n=e.points;let i=Math.min(e.cursor??0,n.length-1);for(;i>0&&n[i].time>t;)i--;for(;i+1<n.length&&n[i+1].time<=t;)i++;e.cursor=i;const r=n[i],s=n[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return a.id=e.id,a.mode=e.mode,a.line=r.line,a.to=r.to,a.x=r.x+(s.x-r.x)*l,a.z=r.z+(s.z-r.z)*l,a.time=r.time,a.angle=r.angle+zh(r,s)*l,a.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,a.delay=r.delay,a}function J4(e,t,o){const a=e.from,n=e.until,i=e.pose;if(a&&t>=a.time&&t<n.time&&e.points[e.cursor]===a&&e.points[e.cursor+1]===n){if(t-a.time>35)return null;const s=(t-a.time)/e.duration;return i.x=a.x+e.dx*s,i.z=a.z+e.dz*s,i.angle=a.angle+e.turn*s,i}const r=kh(e,t,o,i);if(e.from=null,r&&e.mode!=="ferry"&&e.cursor+1<e.points.length){const s=e.points[e.cursor],l=e.points[e.cursor+1];e.from=s,e.until=l,e.duration=l.time-s.time,e.dx=l.x-s.x,e.dz=l.z-s.z,e.turn=zh(s,l)}return r}function e5(){const e={},t={};let o,a=0,n=0;return(i,r,s,l,f,c=.85,u,d)=>{const h=o;o={now:i,x:r,z:s,id:l==null?void 0:l.id};const m=(i-(h==null?void 0:h.now))/1e3;if(!h||m<=0||m>.6||h.id!==o.id){a=n=0;return}const p=(r-h.x)/m,v=(s-h.z)/m,g=p*a+v*n>.85*Math.hypot(p,v)*Math.hypot(a,n);if(a=p,n=v,u){const k=Math.min(d+2.5,u.points.at(-1).time);if(e.points=u.points,e.cursor=u.cursor,k-d>=.75&&kh(e,k,!1,t)&&t.line===l.line){const S=u.railBuffer,M=t.x-((S==null?void 0:S.rawX)??l.x),A=t.z-((S==null?void 0:S.rawZ)??l.z),P=Math.hypot(M,A);return P>=5&&P<=145&&P<=60*(k-d)?{x:r+M,z:s+A,turn:(((S==null?void 0:S.rawAngle)??l.angle)-t.angle)*Math.PI/180}:void 0}}const x=Math.hypot(p,v);if(!g||x<(l?2:12)||x>(l?60:450))return;const y=Math.min(145,x*(l?2.5:c)),w=p/x,b=v/x,z=l&&(f==null?void 0:f.line);if(z){let k=625,S,M,A;for(let P=1;P<z.length;P++){const _=z[P-1],L=z[P],C=L[0]-_[0],E=L[1]-_[1],j=C*w+E*b;if(j<=0||j*j<.36*(C*C+E*E))continue;const N=Math.max(0,Math.min(1,((r-_[0])*C+(s-_[1])*E)/(C*C+E*E))),J=_[0]+N*C,Y=_[1]+N*E,q=(J-r)**2+(Y-s)**2;q<k&&(k=q,S=P,M=J,A=Y)}if(S){let P=y,_=M,L=A;for(let C=S;C<z.length;C++){const E=z[C][0]-_,j=z[C][1]-L,N=Math.hypot(E,j);if(N>=P)return{x:r+_-M+E*P/N,z:s+L-A+j*P/N};P-=N,_=z[C][0],L=z[C][1]}return}}return{x:r+y*w,z:s+y*b}}}function t5(){const e={},t={},o={};let a;return(n,i,r,s,l,f)=>{if(!l){a=void 0;return}const c=l.matrixWorld.elements,u=l.position,d=a;if(a=d===e?t:e,a.now=n,a.x=i,a.z=r,a.distance=s,a.eyeX=u.x,a.eyeY=u.y,a.eyeZ=u.z,a.backX=c[8],a.backY=c[9],a.backZ=c[10],a.down=!1,!d)return;const h=(n-d.now)*.001;if(h<=0||h>.6||s>=d.distance||u.y>=d.eyeY||c[8]*d.backX+c[9]*d.backY+c[10]*d.backZ<.9999)return;const m=u.x-d.eyeX,p=u.y-d.eyeY,v=u.z-d.eyeZ,g=Math.hypot(m,p,v),x=Math.log(s/d.distance)/h;if(x<-1.2||x>-.08||g/h>d.distance*1.1||-(c[8]*m+c[9]*p+c[10]*v)<.98*g||(a.down=!0,!d.down))return;const y=Math.min(145/g,s*Math.expm1(x*f)/(s-d.distance));return o.fast=x<-.75,o.x=i+(i-d.x)*y,o.z=r+(r-d.z)*y,o.distance=s+(s-d.distance)*y,o.dx=m*y,o.dy=p*y,o.dz=v*y,o}}function o5(){let e,t,o=0,a=0;function n(i){e.controller.abort(),e=null,o=i+1e4}return{demand(i){a+=i?1:-1},take(i){if((e==null?void 0:e.page)!==i)return;const r=e.task;return e=null,r},discard(i){(e==null?void 0:e.state)===i&&n(performance.now()),(t==null?void 0:t.state)===i&&(t=null)},update(i,r,s,l,f=!1,c=!1){if(e&&(i-e.time>25e3||i-e.time>4e3&&!e.ready)&&n(i),f&&!a&&t&&i-t.time<=550){if(!t.confirmed||!c)return;({state:r,page:s}=t)}if(!s||a||e||i<o){t=null;return}if((t==null?void 0:t.page)!==s||i-t.time>550){t={page:s,state:r,time:i};return}if(c&&!t.confirmed){t.confirmed=!0,t.time=i;return}t=null;const u=new AbortController,d=e={state:r,page:s,controller:u,time:i};d.task=l(s,r,u.signal).then(h=>(d.ready=!0,h)).catch(()=>(e===d&&n(performance.now()),null))}}}const a5=96,tn=a5;function n5(e,t=5,o,a){const n=o?o.length:e.length/t,i=a??new Float32Array(Math.ceil(n/tn)*6);for(let r=0,s=0;r<n;r+=tn){let l=1/0,f=1/0,c=1/0,u=-1/0,d=-1/0,h=-1/0;for(let m=r,p=Math.min(r+tn,n);m<p;m++){const v=(o?o[m]:m)*t;l=Math.min(l,e[v]),u=Math.max(u,e[v]),f=Math.min(f,e[v+1]),d=Math.max(d,e[v+1]),c=Math.min(c,e[v+2]),h=Math.max(h,e[v+2])}i[s++]=l-.1,i[s++]=f-.1,i[s++]=c-.1,i[s++]=u+.1,i[s++]=d+.1,i[s++]=h+.1}return i}const Gl=new to,ds=Gl.planes.slice(),Qc=new pe,Jc=new pe,Td=new pe,Ld=new pe;let Id=!1;function i5(e,t){if(!(Id&&Qc.equals(e.projectionMatrix)&&Jc.equals(e.matrixWorldInverse)&&Td.equals(t))){Qc.copy(e.projectionMatrix),Jc.copy(e.matrixWorldInverse),Td.copy(t),Ld.multiplyMatrices(Qc,Jc),Gl.setFromProjectionMatrix(Ld.multiply(t));for(const o of Gl.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;Id=!0}}let Ya=6;function Ws(e,t){for(let o=0;o<Ya;o++){const a=ds[o],n=a.normal;if(n.x*e[t+a.xCorner]+n.y*e[t+a.yCorner]+n.z*e[t+a.zCorner]+a.constant<0)return o&&(ds[o]=ds[0],ds[0]=a),!1}return!0}const Cc=16,ia=Cc*6;function Dd(e,t){const o=t??new Float32Array(Math.floor(e.length/ia)*6);for(let a=0,n=0;n<o.length;a+=ia,n+=6)for(let i=0;i<3;i++){let r=e[a+i],s=e[a+i+3];for(let l=a+i+6;l<a+ia;l+=6)r=Math.min(r,e[l]),s=Math.max(s,e[l+3]);o[n+i]=r,o[n+i+3]=s}return o}function Ed(e,t,o,a){for(;o<a;)if(o%ia===0&&o+ia<=a&&!Ws(t,o/Cc))o+=ia;else{if(Ws(e,o))break;o+=6}return o}function Fd(e,t,o,a){for(;o>a;)if(o%ia===0&&o-ia>=a&&!Ws(t,o/Cc-6))o-=ia;else{if(Ws(e,o-6))break;o-=6}return o}const Rd=new F;function s5(e,t,o){const a=new Nt,n=new Nt,i=new pe;for(let r=0;r<o.length;r+=3)a.expandByPoint(Rd.fromArray(o,r));for(let r=o.length*Cc;r<t.length;r+=3)a.expandByPoint(Rd.fromArray(t,r));return n.copy(a),e.intersectsFrustum=function(r){return r.intersectsObject(this)?(i.equals(this.matrixWorld)||(i.copy(this.matrixWorld),n.copy(a).applyMatrix4(i)),r.intersectsBox(n)):!1},a}function r5(e,t,o){var a;for(let n=0;n<e.length;n++){if(o&&!o.has(n))continue;const i=(a=e[n].geometry.userData).hidden??(a.hidden=[]);i.length=0;for(const r of t.keys())for(const s of r.ranges)s[0]===n&&i.push(s);i.sort((r,s)=>r[1]-s[1])}}function Ui(e,t,o,a=!1){const n=e.geometry,i=Dd(t),r=!o&&t.length?s5(e,t,i):null,s=288,l=12,f=1+Math.floor(t.length/((a?l:s)+6)),c=f+(a?9:0);let u=new Int32Array(c),d=new Int32Array(c),h,m,p,v,g,x;function y(w,b){for(;v&&g<v.length;){const z=v[g],k=z[1],S=k+z[2];if(k>=b)break;if(k>w&&(u[p]=w*x,d[p++]=k-w),S>=b)return;w=Math.max(w,S),g++}b>w&&(u[p]=w*x,d[p++]=b-w)}return e.onBeforeRender=function(w,b,z,k,S,M){var N,J;o==null||o(w,b,z),p=0,m=n.drawRange.count;const A=Math.min(m,((N=n.index)==null?void 0:N.count)??n.attributes.position.count);if(!A)return;i5(z,this.matrixWorld),Ya=0;for(let Y=0;Y<6;Y++){const q=Gl.planes[Y],ie=q.normal;r&&ie.x*(ie.x>0?r.min.x:r.max.x)+ie.y*(ie.y>0?r.min.y:r.max.y)+ie.z*(ie.z>0?r.min.z:r.max.z)+q.constant>=0||(ds[Ya++]=q)}if(v=n.userData.hidden,!Ya&&!(v!=null&&v.length)){n.setDrawRange(0,A);return}const P=Ya?Ed(t,i,0,t.length):0;if(P===t.length){n.setDrawRange(0,0);return}const _=Ya?Fd(t,i,t.length,P+6):t.length;let L=P/6*tn;const C=Math.min(A,_/6*tn);if(g=0,v!=null&&v.length&&f+v.length>u.length){const Y=f+Math.max(8,v.length*2);u=new Int32Array(Y),d=new Int32Array(Y)}h=a&&n.index&&!M&&!(S!=null&&S.wireframe)&&!(S!=null&&S.transparent)&&((J=w==null?void 0:w.extensions)==null?void 0:J.has("WEBGL_multi_draw"))&&w.extensions.get("WEBGL_multi_draw");const E=z.userData.riding||z.position.y>=500,j=h?E?48:l:s;x=h?n.index.array.BYTES_PER_ELEMENT:1;for(let Y=P+j;Y<_-6&&Ya;Y+=j){if(Ws(t,Y))continue;const q=Ed(t,i,Y+6,_),ie=Fd(t,i,Y,P);Y=q,!(q-ie<j)&&(y(L,Math.min(C,ie/6*tn)),L=q/6*tn)}y(L,C),n.setDrawRange(p?u[0]/x:0,p?d[0]:0)},e.onAfterRender=function(w,b,z,k,S,M){try{if(p<2)return;if(h){const A=w.getContext(),P=n.index.array.BYTES_PER_ELEMENT===2?A.UNSIGNED_SHORT:A.UNSIGNED_INT;h.multiDrawElementsWEBGL(A.TRIANGLES,d,1,P,u,1,p-1);let _=0;for(let L=1;L<p;L++)_+=d[L];w.info.update(_,A.TRIANGLES,1);return}for(let A=1;A<p;A++)n.setDrawRange(u[A],d[A]),w.renderBufferDirect(z,b,n,S,this,M)}finally{n.setDrawRange(0,m)}},()=>{const w=n.attributes.position;n5(w.data.array,w.data.stride,n.index.array,t),Dd(t,i)}}function Sh(e){const t=new i0(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const l5=`
varying vec2 st;
void main(){
st=position.xy*.5+.5;
gl_Position=vec4(position.xy,0.,1.);
}`,Ah=`uniform vec2 pixel, sourceScale;
vec2 sourceUV(vec2 uv){
return min(uv,vec2(1.)-.5*pixel)*sourceScale;
}`,c5=`
varying vec2 st;
uniform sampler2D frame,depths;
${Ah}
uniform vec2 rayScale,depthScale;
uniform vec3 rayOrigin;
uniform bool daylight;


vec3 positionAt(vec2 uv,vec3 ray){
float d=textureLod(depths,sourceUV(uv),0.).r;
return ray/(depthScale.x*(d*2.-1.)+depthScale.y);
}
vec3 gradient(vec3 p,vec2 origin,vec3 ray,vec2 stepUV){
vec3 delta=vec3(2.*rayScale*stepUV,0.);
vec3 l=p-positionAt(origin-stepUV,ray-delta);
vec3 r=positionAt(origin+stepUV,ray+delta)-p;
return abs(l.z)<abs(r.z)?l:r;
}
float contact(){
vec2 uv=(floor(st/pixel)+.5)*pixel;
vec3 ray=rayOrigin+vec3(rayScale*(uv*2.-1.),0.);
vec3 p=positionAt(uv,ray);
if(p.z< -2300.)return 0.;
vec3 tangent=gradient(p,uv,ray,vec2(pixel.x,0.));
vec3 bitangent=gradient(p,uv,ray,vec2(0.,pixel.y));
vec3 N=normalize(cross(tangent,bitangent));


float radius=min(10.,max(.085,-p.z*mix(.039,.019,smoothstep(8.,65.,-p.z))));
float pixels=clamp(radius/(-p.z*pixel.y*.8284),3.,48.);


vec2 tile=mod(floor(gl_FragCoord.xy),4.);
float phase=6.2831853*fract(dot(tile,vec2(.25,.5625)));
vec2 direction=vec2(cos(phase),sin(phase));
float ao=0.;
for(int i=0;i<12;i++){
float t=(float(i)+1.)/12.;
vec2 offset=round(direction*(1.+pixels*t*t))*pixel;
vec3 v=positionAt(uv+offset,ray+vec3(2.*rayScale*offset,0.))-p;
float d2=max(dot(v,v),.0001);
float weight=1.-smoothstep(.0,radius*radius,d2);
ao+=max(dot(N,v)*inversesqrt(d2)-.13,0.)*weight;
direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
}
return min(.62,ao*.249);
}
void main(){
vec3 c=texture2D(frame,sourceUV(st)).rgb;
float peak=max(c.r,max(c.g,c.b));
float energy=daylight?smoothstep(.72,.975,peak):smoothstep(.34,.91,peak);
gl_FragColor=vec4(c*energy,contact());
}`,Ud=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
vec4 sum=vec4(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
gl_FragColor=sum/9.;
}`,f5=`
uniform sampler2D frame,glow,wide;
uniform bool daylight;
${Ah}
varying vec2 st;
void main(){
vec3 c=texture2D(frame,sourceUV(st)).rgb;
vec2 dx=vec2(1.,1.)*pixel*1.35;
vec2 dy=vec2(dx.x,-dx.y);
vec4 filtered=.25*(texture2D(glow,st+dx)+texture2D(glow,st-dx)+texture2D(glow,st+dy)+texture2D(glow,st-dy));
vec3 scatter=texture2D(wide,st).rgb;
vec3 micro=.25*(texture2D(frame,sourceUV(st+dx)).rgb+texture2D(frame,sourceUV(st-dx)).rgb+texture2D(frame,sourceUV(st+dy)).rgb+texture2D(frame,sourceUV(st-dy)).rgb);
c+=clamp((c-micro)*.15,-.026,.026);
c*=vec3(1.)-filtered.a*(daylight?vec3(.84,.80,.72):vec3(.65,.66,.69));
vec3 spill=daylight?.045*filtered.rgb+.117*scatter:.21*filtered.rgb+.68*scatter;
c+=spill*max(1.-c,0.);
gl_FragColor=vec4(c,1.);
}`,d5=`
uniform sampler2D frame;
void main(){
gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;function Ph(e,t=!1){const o=new yc(1,1,wc),a=new co(1,1,{depthTexture:t?null:o,resolveDepthBuffer:!t,samples:e}),n=new co(1,1,{depthBuffer:!1}),i=new co(1,1,{depthBuffer:!1}),r=new co(1,1,{depthBuffer:!1}),s=new Ae;s.setAttribute("position",new xe([-1,-1,0,3,-1,0,-1,3,0],3));const l={daylight:U,frame:{value:a.texture},depths:{value:o},pixel:{value:new qt},sourceScale:{value:new qt(1,1)},rayScale:{value:new qt},rayOrigin:{value:new F},depthScale:{value:new qt},glow:{value:n.texture},wide:{value:r.texture}},f=new xm;function c(x,y=l){const w=new re(s,new G({vertexShader:l5,fragmentShader:x,uniforms:y,depthWrite:!1,depthTest:!1}));return w.frustumCulled=!1,w}const u=c(c5),d=c(f5),h=c(d5),m={value:new qt},p={value:new qt},v=c(Ud,{glow:l.glow,tap:m}),g=c(Ud,{glow:{value:i.texture},tap:p});return(x,y,w,b,z,k,S,M=!1,A,P=!1)=>{const _=t||M?0:2*ih();a.setSize(k+_,S+_),a.viewport.set(0,0,P?a.width:k,P?a.height:S),x.setRenderTarget(a),P||l4(a);let L=a;if(b?L=pl(x,y,w,b,a,P,A):x.render(y,w),l.frame.value=L.texture,l.depths.value=L.depthTexture,!z){x.setRenderTarget(null),x.render(h,f);return}n.setSize(Math.ceil(k/2),Math.ceil(S/2)),i.setSize(Math.ceil(k/6),Math.ceil(S/6)),r.setSize(Math.ceil(k/12),Math.ceil(S/12)),l.pixel.value.set(1/k,1/S),l.sourceScale.value.set(k/L.width,S/L.height);const C=w.projectionMatrixInverse.elements;if(l.rayScale.value.set(C[0],C[5]),l.rayOrigin.value.set(C[12],C[13],C[14]),l.depthScale.value.set(C[11],C[15]),m.value.set(2/k,2/S),p.value.set(8/k,8/S),x.setRenderTarget(n),x.render(u,f),x.setRenderTarget(i),x.render(v,f),x.setRenderTarget(r),x.render(g,f),M)return l;x.setRenderTarget(null),x.render(d,f)}}let Ir,jd,Hn;const ef=new F,qd=new Fi;var Ou;const Wd=new URLSearchParams((Ou=globalThis.location)==null?void 0:Ou.search).has("nativePan");var Gu;new URLSearchParams((Gu=globalThis.location)==null?void 0:Gu.search).has("temporal")&&!_e()&&Je(()=>import("./temporal-Ca1lvjm-.js"),__vite__mapDeps([5,1,2,3])).then(e=>{Hn=e.temporalCity()}).catch(console.warn);function u5(e,t,o,a,n){if(!e.sceneSamples)return e.render(t,o);jd??(jd=Ph(e.sceneSamples,!0)),jd(e,t,o,0,!1,a,n)}function _h(e,t){return t>=.8&&!_e()&&e.capabilities.maxSamples>=4}function ji(e,t){return e.sceneSamples||_h(e,t)?new co(1,1):null}function Tc(e,t,o,a,n){const i=ji(e,a),r=e.getRenderTarget();try{return i&&e.setRenderTarget(i),e.compileAsync(t,o,n).catch(()=>{})}finally{i&&(e.setRenderTarget(r),i.dispose())}}function h5(e,t,o,a,n=0,i=0,r=0,s=100){var m,p;const l=_h(e,a),f=r&&ef.equals(o.position)&&qd.equals(o.quaternion),c=i?ef.distanceTo(o.position):0;if(ef.copy(o.position),qd.copy(o.quaternion),!l&&!e.sceneSamples){i&&!Wd&&!U.value&&o.position.y>=500&&!((m=o.view)!=null&&m.enabled)&&c>0&&c*e.domElement.height*o.projectionMatrix.elements[5]<24*(o.position.y-150)?pl(e,t,o,i,null,!0):n?pl(e,t,o,n):f?pl(e,t,o,r,null,!1,s):e.render(t,o);return}Ir??(Ir=Ph(e.sceneSamples||4));const{width:u,height:d}=e.domElement;if(Hn&&l&&!n)return Hn(Ir,e,t,o,u,d);if(Hn==null||Hn.reset(),i&&!Wd&&o.position.y>=500&&!((p=o.view)!=null&&p.enabled)&&c>0&&c*d*o.projectionMatrix.elements[5]<32*(o.position.y-150))return Ir(e,t,o,i,l,u,d,!1,37,!0);Ir(e,t,o,f?r:n,l,u,d,!1,f?s:void 0)}const Jf="/ground.pack";function p5(e,t){if(!(e<-4||e>3||t<-3||t>3))return e>=-2&&e<2&&t>=-2&&t<3||e>=1&&e<=2&&t>=2?Jf:e<0?"/west-ground.pack":"/east-ground.pack"}const m0=new po(new Uint8Array(4),1,1);m0.needsUpdate=!0;const v0=()=>({value:m0});function m5(){return{aerial:v0(),resident:{value:0},pageTable:{value:new Float32Array(16)},patches:{value:null}}}const Ch=`
uniform sampler2D aerial;
uniform highp sampler2DArray patches;
uniform mat4 pageTable;
uniform int resident;
vec4 groundImage(vec2 uv,vec2 dx,vec2 dy){

if(resident!=0){
vec2 p=clamp(uv*4.,0.,3.99999);
ivec2 cell=ivec2(p);
float layer=pageTable[cell.y][cell.x];
if(layer>0.){
const float k=64./66.;
return textureGrad(patches,vec3((fract(p)-.5)*k+.5,layer-1.),dx*(4.*k),dy*(4.*k));
}
}
return textureGrad(aerial,uv,dx,dy);
}
`,Th=Ch+`
vec3 survey(vec3 base,vec2 coord,float weight){
vec4 image=groundImage(coord,dFdx(coord),dFdy(coord));
float m=image.a*weight;
vec3 photo=image.rgb;
float lum=dot(photo,vec3(.27,.62,.11));
vec3 lifted=mix(photo,vec3(lum),.08)*vec3(1.11,1.1,1.07)+.026;
if(daylight){

float shade=smoothstep(.22,.6,base.r);
return mix(base,lifted*mix(.81,1.,shade),m*.89);
}

vec3 cool=photo*vec3(.214,.297,.435)+vec3(.011,.026,.057);
float pools=smoothstep(.17,.53,base.r);
return mix(base,cool+base*pools*.86,m*.74);
}
`;let tf=0;function g0(e){e!==m0&&(e.image.close(),e.dispose())}function v5(e){var t,o;(t=e.patchUpdate)==null||t.call(e),(o=e.orthoFetch)==null||o.abort(),e.previewBlob=null,g0(e.ground.material.uniforms.aerial.value)}function g5(e,t,o,a,n){const i=p5(e.x,e.y);if(!i||tf>=3||e.orthoFetch||e.noPhoto)return;const r=e.ground.material.uniforms.aerial,s=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),l=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,f=e.photoSize||0,c=s>1750?512:1024;if(f&&n&&l<190&&a<(e.patchUpdate?790:610)?e.patchUpdate?e.patchUpdate(t,o):e.loadingPatches||(e.loadingPatches=!0,Je(()=>import("./ortho-stream-D7cgfjan.js"),__vite__mapDeps([6,1,2,3])).then(m=>e.patchUpdate=m.stream(e,n)).catch(()=>e.loadingPatches=!1)):e.patchUpdate&&!(l<340&&Pc())&&(e.patchUpdate(),e.patchUpdate=null,e.loadingPatches=!1),i!==Jf&&l>Math.min(720,190+a)||f===c||c<1024&&f===1024&&s<1900)return;const u=e.orthoFetch=new AbortController;tf++;const d=AbortSignal.any([u.signal,AbortSignal.timeout(14e3)]);async function h(){if(e.previewBlob)return e.previewBlob;i!==Jf&&(await(await Je(async()=>{const{prepareGround:v}=await import("./ortho-stream-D7cgfjan.js");return{prepareGround:v}},__vite__mapDeps([6,1,2,3]))).prepareGround(e.x,e.y),d.throwIfAborted());const m=await ke("/ortho/low/"+e.key+".webp",{signal:d});if(!m.ok)throw Error(m.status);const p=await m.blob();return d.throwIfAborted(),e.previewBlob=p,p}h().then(m=>fa(m,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:c,resizeQuality:"high"})).then(async m=>{if(await dt(),u.signal.aborted){m.close();return}const p=new eo(m);p.anisotropy=4,p.needsUpdate=!0,n!=null&&n.properties.has(e.ground.material.uniforms.base.value)&&n.initTexture(p),g0(r.value),r.value=p,e.photoSize=c}).catch(m=>{u.signal.aborted||(e.previewBlob=null,e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,m))}).finally(()=>{tf--,e.orthoFetch=null})}async function x5(e,t,o){const a=t.image,n=new eo(a),i=new ym,r=new qt,s=Math.max(1,Math.floor(1048576/a.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<a.height;l+=s){await dt(),o.throwIfAborted();const f=Math.min(a.height,l+s);i.min.set(0,l),i.max.set(a.width,f),r.set(0,l),t.mipmapsAutoUpdate=f===a.height,e.copyTextureToTexture(n,t,i,r)}t.source.dataReady=!0}async function Lh(e,t,o,a){let n=!1;try{return await x5(e,t,o),n=!o.aborted&&a(),n}catch(i){if(!o.aborted)throw i}finally{n||g0(t)}return!1}function Jt(e,t,o,a){return e<t+(o?a:0)}function ki(e,t,o,a,n){for(let i=0;i<4;i++){const{normal:r,constant:s}=e[i],l=a+(r.y>0?121:0);if(r.x*t+r.y*l+r.z*o+s<-n-.001)return!0}return!1}function y5(e,t,o,a){return o&&Jt(e,a?105:63,t===2,14)?2:Jt(e,302,t>0,60)?1:0}function w5(e,t,o){const a=e.x-t.x*o,n=e.z-t.y*o;return Math.hypot(Math.max(-a,a-o,0),Math.max(-n,n-o,0))}function Ih(e,t,o){let a=e.size-t.size;if(!(a<=0)){for(const n of e.keys())if(!t.has(n)&&(o(n),--a===0))break}}function b5(e,t,o,a,n){const i=Math.hypot(n.x-t,n.z-o),r=Math.sqrt(Math.max(0,a*a-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,a)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(n.x-t)*l,e.z=o+(n.z-o)*l,e.range=a+(Math.min(a,r*2+35)-a)*l,e}const Xt=192,To=2,ao=18,oa=new Uint8Array(Xt*Xt*4),aa=new Float32Array(oa.length),Vs=new po(oa,Xt,Xt,s0);Vs.minFilter=Vs.magFilter=wt;Vs.needsUpdate=!0;const _n={lampField:{value:Vs},lampCorner:{value:new qt(1e6,1e6)}};function M5(e,t,o,a){const n=Math.floor(e/To)*To-Xt,i=Math.floor(t/To)*To-Xt;_n.lampCorner.value.set(n,i),aa.fill(0);for(let r=0;r<a*3;r+=3){const s=o[r]-n,l=o[r+2]-i,f=o[r+1];s<-ao||l<-ao||s>2*Xt+ao||l>2*Xt+ao||z5(s,l,f)}oa.fill(0);for(let r=0;r<oa.length;r+=Xt*4)k5(r,r+Xt*4);return Vs.needsUpdate=!0,oa}function z5(e,t,o){const a=Math.min(Xt-1,Math.floor((e+ao)/To)),n=Math.min(Xt-1,Math.floor((t+ao)/To));for(let i=Math.max(0,Math.floor((t-ao)/To));i<=n;i++)for(let r=Math.max(0,Math.floor((e-ao)/To));r<=a;r++){const s=e-(r+.5)*To,l=t-(i+.5)*To,f=s*s+l*l;if(f>=ao*ao)continue;const c=1-f/(ao*ao),u=c*c/(1+f/55),d=4*(i*Xt+r);aa[d]+=s*u,aa[d+1]+=l*u,aa[d+2]+=o*u,aa[d+3]+=u}}function k5(e,t){for(let o=e;o<t;o+=4){const a=aa[o+3];if(a<=0)continue;const n=Math.min(255,Math.round(128*a));oa[o]=Math.round(n*(.5+aa[o]/(36*a))),oa[o+1]=Math.round(n*(.5+aa[o+1]/(36*a))),oa[o+2]=Math.round(n*Math.max(0,Math.min(1,(aa[o+2]/a+10)/128))),oa[o+3]=n}}const fr=`
uniform sampler2D lampField;
uniform vec2 lampCorner;
vec3 localLamp(vec3 p,vec3 n,vec3 viewDir,float gloss){
vec2 uv=(p.xz-lampCorner)/384.;
if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return vec3(0.);
vec4 sampleLight=textureLod(lampField,uv,0.);
if(sampleLight.a<.014)return vec3(0.);
vec3 source=sampleLight.rgb/sampleLight.a;
vec2 delta=(source.xy-.5)*36.;
float dy=source.z*128.-10.-p.y;
float weight=sampleLight.a*smoothstep(-1.5,2.,dy)*(1.-smoothstep(8.,13.,dy));
weight*=1.-smoothstep(59.,96.,length(p.xz-cameraPosition.xz));
vec3 l=normalize(vec3(delta.x,max(.2,dy),delta.y));
float diffuse=max(0.,dot(n,l));
float shine=max(0.,dot(reflect(-viewDir,n),l));
return weight*vec3(1.,.726,.438)*(.22+1.06*diffuse+gloss*pow(shine,29.));
}
`,S5="17-74617-37940",ln=.04933181,cn=.99878245,A5=234.87806,P5=727.2268,vl=(e,t)=>[A5+cn*e+ln*t,P5-ln*e+cn*t];function _5(){const e=[],t=[],o=[.232,.208,.164],a=[.115,.123,.114],n=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(d,h,m,p,v,g,x,y=0,w=[0,0,0,0]){const[b,z]=vl((d+h)/2,(v+g)/2),k=h-d,S=p-m,M=g-v,A=new pe().set(cn*k,0,ln*M,b,0,S,0,(m+p)/2,-ln*k,0,cn*M,z,0,0,0,1);(y===5?t:e).push({matrix:A,color:x,kind:y,region:w})}const f=[.34,.372,.338],c=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,f);for(let d=0;d<15;d++){const h=.24+d*2.777;if(l(h-.097,h+.097,10.72,31.12,.202,.443,o),l(h-.052,h+.052,10.72,31.12,.438,.46,f),d!==14)for(let m=0;m<5;m++){const p=11.42+m*4.038;l(h+.114,h+2.665,p,p+2.91,.222,.278,c),l(h+.21,h+2.569,p+.111,p+2.806,.276,.29,a,6),l(h+.108,h+2.67,p-.066,p+.04,.242,.447,f),l(h+.108,h+2.67,p-.095,p-.058,.425,.456,o),l(h+.108,h+2.67,p+2.911,p+2.946,.22,.33,o)}}for(const[d,h]of[[0,25.44],[30.9,40.09]])l(d,h,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,n),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const d of[25.39,30.81]){l(d,d+.12,5.08,9.18,-12,-6.35,r);for(let h=0;h<5;h++)l(d-.04,d+.16,6.1,9.16,-7.2-h,-7.14-h,n)}for(let d=0;d<6;d++)l(25.5,30.81,6.42+d*.38,6.76+d*.38,-11.95,-11.72,r,2,[0,96+d%4*128,1800,124]),l(25.47,30.82,6.36+d*.38,6.42+d*.38,-12,-11.69,n),l(26.02,30.2,9.11,9.16,-6.71-d*.86,-6.63-d*.86,s,1);for(const d of[0,39.96])l(d,d+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,a);for(let d=1;d<30;d++)l(d*1.345,d*1.345+.009,10.06,10.64,.225,.238,a);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function u(d,h,m,p,v=!1){l(d,h,m,9.91,p-.025,p,r,5);for(const g of[d,h])l(g-.046,g+.046,m-.04,9.97,p-.09,p+.062,o);for(const g of[m+.06,9.84,...v?[8.76]:[]])l(d,h,g-.044,g+.044,p-.06,p+.055,a);if(v){const g=(d+h)/2;l(g-.038,g+.038,m,8.76,p-.077,p+.068,o);for(const x of[g-.142,g+.142]){l(x-.018,x+.018,6.91,7.77,p+.115,p+.148,[.801,.648,.391]);for(const y of[7.03,7.65])l(x-.016,x+.016,y,y+.03,p+.02,p+.14,o)}l(d+.07,h-.07,8.94,9.43,p+.017,p+.033,r,2,[0,850,1024,160])}}for(let d=0;d<6;d++)u(.17+d*2.78,.17+(d+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let d=0;d<8;d++)u(17.06+d*2.85,17.06+(d+1)*2.85,6.098,-3.14,d===3||d===4);for(const d of[22.47,33.47])l(d-.31,d+.31,5.12,9.96,-.73,-.125,i),l(d-.32,d+.32,5.11,6.46,-.75,-.1,a),l(d-.32,d+.32,9.74,9.96,-.75,-.1,o);for(let d=0;d<4;d++)for(let h=0;h<24;h++){const m=.86+h*1.66,p=-.67-d*1.56;l(m-.17,m+.17,9.857,9.94,p-.17,p+.17,a),l(m-.115,m+.115,9.848,9.861,p-.115,p+.115,s,1)}for(let d=0;d<22;d++){if(d>=14&&d<=16)continue;const h=.25+d*1.8,m=-5.85+d%3*.07;l(h,h+.045,6.16,9.14,-6.28,m+.04,n);for(let p=0;p<7;p++){const v=6.25+p*.407;l(h,h+1.79,v,v+.044,-6.29,m+.04,n),l(h+.05,h+1.78,v+.045,v+.406,-6.26,m,r,2,[(d*3+p)%4*512,96+128*((d+p)%4),505,124])}l(h,h+1.79,9.13,9.2,-6.3,m+.1,n)}for(let d=0;d<11;d++){const h=d<6?.61+d*2.78:17.65+(d-6)*2.84+(d>=9?5.7:0),m=d<6?-.43:-3.7,p=d<6?6.96:6.23;l(h,h+1.85,p,p+.52,m-.91,m,n);for(let v=0;v<3;v++){const g=p+.52+v*.32,x=m-v*.305;l(h-.035,h+1.89,g,g+.04,x-.33,x+.04,r);for(let y=0;y<6;y++){const w=h+.047+y*.303,b=.165+.035*((y+v+d)%3),z=(d*7+v*3+y*5)%16;l(w,w+b,g+.04,g+.285+b*.3,x-.115,x-.044,r,2,[z*128+2,642,124,188])}}}return{solids:e,glass:t}}const C5=`
attribute float kind;
attribute vec4 crop;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
void main(){
p=(instanceMatrix*vec4(position,1.)).xyz;
if(kind==4.&&p.y>6.){


float depth=dot(p.xz-vec2(234.87806,727.2268),vec2(.04933181,.99878245));
p.y=6.404-.016*(p.x-251.88)+.089*clamp(-depth/3.15,0.,1.);
}
n=normalize(mat3(instanceMatrix)*normal);
base=instanceColor;
st=(crop.xy+vec2(uv.x,1.-uv.y)*crop.zw)/vec2(2048.,1024.);
k=kind;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,T5=`
uniform bool daylight,ready;
uniform sampler2D grain,ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
 ${be}
 ${we}
 ${fr}
 ${cr}
void main(){
vec3 eye=cameraPosition-p;
vec3 v=normalize(eye);
vec2 rel=p.xz-vec2(234.87806,727.2268);
vec2 axis=vec2(.04933181,.99878245);
float x=dot(rel,vec2(axis.y,-axis.x)),z=dot(rel,axis);
float facing=dot(axis,n.xz);
float inside=1.-smoothstep(-.57,.14,z);
float y=p.y;
vec2 coord=vec2(x+z,y+z);
float grit=texture2D(grain,coord*.24).r-.5;
float stain=texture2D(grain,coord*vec2(.153,.011)).r-.5;
vec3 color=base;
float alpha=1.;
if(k>5.5){
vec3 ray=reflect(-v,n);
float row=floor((y-11.)/4.038);
float col=floor((x-.24)/2.777);
float seed=fract(sin(row*13.+col*43.)*328.18);
float blind=smoothstep(.57,.61,seed)*smoothstep(.0,.045,y-(12.2+row*4.038+seed*1.6)-.16*v.y);
float sky=smoothstep(.12,.58,ray.y);
vec3 env=streetImage(mix(daylight?vec3(.21,.26,.25):vec3(.049,.061,.099),horizonColor(ray),sky),p,n,vec2(.004*seed));
float light=step(.73,fract(seed*7.));
vec3 room=daylight?vec3(.16,.18,.184):mix(vec3(.061,.083,.127),vec3(.94,.677,.375),light);

float localY=y-(11.42+4.038*row);
float slope=max(.02,-v.y);
float ceiling=(3.24-localY)/slope;
float back=4.8/max(.05,dot(axis,v.xz));
float t=min(ceiling,back);
float across=x-t*dot(vec2(axis.y,-axis.x),v.xz);
float inward=t*dot(axis,v.xz);
float cell=fract((across-.24)/2.777);
float band=fract(inward/2.4);
float panel=1.-smoothstep(.0,.06,min(min(cell,1.-cell),min(band,1.-band)));
float tube=(1.-smoothstep(.19,.225,abs(cell-.5)))*(1.-smoothstep(.05,.074,abs(band-.5)));
room*=.76+.18*seed;
if(ceiling<back){
room*=.93-.29*panel;
room+=vec3(.62,.54,.42)*tube*(daylight?.17:light);
}else{
room*=.8+.23*step(.38,cell);
}
float slats=1.-smoothstep(.043,.13,fwidth(y));
room=mix(room,vec3(.26,.26,.226)+light*vec3(.44,.26,.144),blind*.81);
room*=1.+blind*slats*.08*cos(y*95.);
room*=.61+.39*smoothstep(.07,.38,min(localY,2.95-localY));

color=mix(room,env,(daylight?.53:.16)+.34*pow(1.-clamp(dot(n,v),0.,1.),4.));
}else if(k>4.5){
vec3 r=reflect(-v,n);
vec3 fallback=mix(daylight?vec3(.17,.24,.22):vec3(.087,.113,.135),horizonColor(r),smoothstep(.0,.45,r.y));
vec3 env=streetImage(fallback,p,n,.002*vec2(sin(x*5.),sin(y*6.)));
float edge=pow(1.-clamp(dot(n,v),0.,1.),4.);
color=env*vec3(.88,.975,1.);
alpha=(daylight?.37:.16)+.54*edge;
if(z< -3. && abs(y-7.34)<.023 && abs(x-28.46)<2.84){
alpha=.63;color=vec3(.88,.87,.803);
}
}else{
vec3 pic=texture2D(ink,st).rgb;
float sun=daylight?max(dot(n,sunVector),0.)*exposureAt(p,n,1.):0.;
float skylight=(.78+.22*n.y)*(1.-.44*inside);
vec3 streetLight=daylight?vec3(.73,.80,.92)*skylight+sun*vec3(.48,.408,.34):vec3(.234,.31,.466)*skylight;


if(!daylight && z> -3.2 && y<12.)
streetLight+=smoothstep(-3.2,.0,z)*localLamp(p,n,v,.08);
vec2 d=mod(vec2(x-.86,z+.67)+vec2(.83,.78),vec2(1.66,1.56))-vec2(.83,.78);
float spots=.46+.54*exp(-dot(d,d)*3.);
vec3 warm=vec3(1.,.819,.568);
vec3 light=streetLight+warm*(.34+.42*spots)*inside*(.85+.15*n.y);
float contact=.57+.43*smoothstep(0.,.26,abs(y-6.15));
if(k==2.&&ready&&facing>.97)color=pic;
if(z< -5.3)light*=.8+.17*sin(x*1.04+y*.68);
if(k==2.&&z< -5.3){
float edge=fract((y-6.295)/.407);
light*=.66+.34*smoothstep(.0,.17,min(edge,1.-edge));
}
if(y<9.91 && y>8.9 && n.y<-.9)light+=warm*.48*exp(-dot(d,d)*6.);
if(base.r==.66)color*=.93+.065*sin(y*245.+.8*sin(x*2.9)+grit*.6);
color*=light*contact*(1.+grit*.092+stain*.069);
if(k==1.)color=vec3(1.,.969,.824);
if(k==3.&&ready&&facing>.97){
float glyph=smoothstep(.22,.83,pic.r);
color=mix(vec3(.166,.176,.157)*light,daylight?vec3(.98,.976,.91):vec3(1.,.942,.799),glyph);
}
if(k==0.&&base.r<.3)color+=.12*pow(1.-abs(dot(v,n)),3.)*vec3(.77,.85,.89);
if(k==4.&&n.y>.95){
vec2 tile=fract(vec2(x,z)/.65);
vec2 joint=min(tile,1.-tile);
color*=.72+.28*smoothstep(.0,.012,min(joint.x,joint.y));
color+=warm*.17*spots;
color*=1.-.52*exp(-2.7*abs(z+.44)-2.4*min(abs(x-22.47),abs(x-33.47)));
}
}
gl_FragColor=vec4(airlight(eye,color),alpha);
}`;function Dh(){const e={value:!1},t={value:null};return typeof document<"u"&&(t.value=da("/kirjatalo.webp",!1,()=>{e.value=!0})),{ink:t,ready:e}}function L5(e,t,{ink:o,ready:a}=Dh()){const n=new ho;e.add(n);const{solids:i,glass:r}=_5();for(const s of[i,r]){const l=new bo;l.setAttribute("kind",new Wt(Float32Array.from(s,u=>u.kind),1)),l.setAttribute("crop",new Wt(new Float32Array(s.flatMap(u=>u.region)),4));const f=new G({vertexShader:C5,fragmentShader:T5,uniforms:{...me,..._n,...Pn,daylight:U,grain:t??{value:null},ink:o,ready:a},transparent:s===r,depthWrite:s!==r}),c=new Fe(l,f,s.length);s.forEach(({matrix:u,color:d},h)=>{c.setMatrixAt(h,u),c.setColorAt(h,new tt(...d))}),c.name=s===r?"Bookstore glass":"Kirjatalo",s===r?c.renderOrder=-1:c.layers.enable(1),n.add(c)}return qs(n,[Da(...vl(20,.29),ln,cn,39.2,11.42,30.52,.62),Da(...vl(8.5,.041),ln,cn,16.7,6.93,9.91),Da(...vl(28.46,-3.14),ln,cn,22.8,6.18,9.91)]),()=>{var s;qs(n,null),n.removeFromParent();for(const l of n.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=o.value)==null||s.dispose()}}const I5="9326-4741-15-18652-9482";function D5(e){const t=[],o=[.855,.837,.781],a=[.632,.624,.595],n=[.295,.285,.255],i=[.52,.535,.516];function r(u,d,h,m,p,v,g){t.push({x:(u+d)/32,y:-(h+m)/32,z:(p+v)/2,w:(d-u)/16,h:(m-h)/16,d:v-p,color:g})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,a);for(const[u,d,h]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(u,d,9,58,.028,.111,a);for(const[m,p]of[287,242,197,151,106].map((v,g)=>[v,g])){r(u,d,m-3,m,0,1.63,a),r(u,d,m-18,m-2,1.5,1.61,o),r(u,d,m-18.7,m-18,1.47,1.65,i),r(u,d,m-3.7,m-3,1.615,1.643,n);for(const v of[u,d-1.6])r(v,v+1.6,m-18,m-3,.02,1.51,o),r(v-.25,v+1.85,m-18.7,m-18,0,1.55,i);for(let v=u+14;v<d-2;v+=14)r(v,v+.29,m-18,m-4,1.609,1.621,a);if(r(h-12,h+12,m-46,m-3,.04,1.53,o),r(h+11,h+12.6,m-45,m,1.5,1.665,i),Math.sin(p*37+d)>.26){r(d-14,d-3,m-19,m-14,1.61,1.84,[.5,.273,.185]),r(d-14.4,d-2.6,m-20,m-19,1.6,1.86,[.29,.17,.126]);for(let v=0;v<45;v++){const g=v*2.39996+p+d,x=d-13.9+v%9*1.21,y=1.65+Math.sin(g)*.67,w=v%8===0;r(x,x+.94,m-20-y*1.52,m-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(g),.32+.11*Math.cos(g),.109]),t.at(-1).tilt=g}}}r(u-1,d+1,58,62,0,1.71,a),r(u-1,d+1,57.4,59,0,1.74,n)}for(const u of[6,150,332,514,695,773]){r(u,u+1.6,7,301,.015,.133,n);for(let d=18;d<286;d+=45)r(u-.18,u+1.78,d,d+1,.012,.15,i)}const s=new G({uniforms:{daylight:U,...me,grain:e},vertexShader:`
varying vec3 pos,N,tint;
void main(){
vec4 p=instanceMatrix*vec4(position,1.);
pos=p.xyz;
N=normalize(mat3(instanceMatrix)*normal);
tint=instanceColor;
gl_Position=projectionMatrix*viewMatrix*p;
}`,fragmentShader:`
varying vec3 pos,N,tint;
uniform sampler2D grain;
uniform bool daylight;
 ${we}
 ${be}
void main(){
vec3 eye=cameraPosition-pos;
float sun=exposureAt(pos,N,1.)*max(0.,dot(N,sunVector));
float d=dot(pos.xz-vec2(-781.12039,-815.10386),vec2(.81942387,-.57318803));
float ao=mix(.78,1.,smoothstep(.0,1.55,d))*(.87+.13*N.y);
float x=dot(pos.xz-vec2(-781.12039,-815.10386),vec2(-.57318803,-.81942387));
float bay=x<9.?abs(x-5.)+.88:abs(mod(x-9.97,11.44)-5.72);
float height=29.5551-pos.y;
if(d<.039){
float shadow=(1.-smoothstep(2.48,3.54,bay))*smoothstep(3.13,3.91,height);
float lift=1.-smoothstep(.01,.84,abs(mod(height+.46,2.833)-1.416));
ao*=1.24-shadow*(.24+.32*lift);
float gap=abs(fract(height/2.833+.165)-.5);
ao*=1.-.19*(1.-smoothstep(.001,.01,gap));
}
vec2 uv=vec2(dot(pos.xz,vec2(-.57318803,-.81942387)),pos.y)+d*.74;
float grit=texture2D(grain,uv*.17).r-.5;
float traces=texture2D(grain,uv*vec2(.09,.004)).r-.5;
vec3 light=daylight?vec3(.69,.78,.87)*ao+sun*vec3(.5,.42,.3):vec3(.276,.362,.531)*ao;
vec3 c=tint*light*(1.+.085*grit+.043*traces);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),l=new Fe(new bo,s,t.length),f=.81942387,c=-.57318803;return t.forEach(({x:u,y:d,z:h,w:m,h:p,d:v,color:g},x)=>{if(l.setMatrixAt(x,new pe().set(c*m,0,f*v,-781.120387+c*u+f*h,0,p,0,29.555105+d,-f*m,0,c*v,-815.103864-f*u+c*h,0,0,0,1)),t[x].tilt!==void 0){const y=t[x].tilt,w=new pe;l.getMatrixAt(x,w);const b=new pe().makeRotationFromEuler(new Sn(.87*Math.sin(y),y,.7*Math.cos(y)));w.scale(new F(1/m,1/p,1/v)).multiply(b).scale(new F(m,p,v)),l.setMatrixAt(x,w)}l.setColorAt(x,new tt(...g))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const E5={"17-74615-37938":222,"17-74615-37939":33,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":24,"17-74619-37936":108,"17-74619-37939":232,"17-74619-37940":129,"17-74619-37943":297,"17-74620-37935":25,"17-74620-37936":81,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":76,"17-74624-37940":73,"17-74624-37942":99,"18-149234-75875":260,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1310,"9325-4740-15-18650-9481":113,"9325-4740-15-18651-9480":808,"9325-4740-15-18651-9481":2612,"9325-4741-15-18651-9482":309,"9325-4741-15-18651-9483":302,"9325-4742-15-18650-9485":542,"9325-4742-15-18651-9485":206,"9325-4743-15-18650-9486":292,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1128,"9325-4743-15-18651-9487":3110,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":115,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":105,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2205,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":299,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":45,"9326-4741-15-18652-9482":3539,"9326-4741-15-18652-9483":5083,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1078,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3610,"9326-4742-15-18652-9485":1864,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":472,"9326-4742-16-37306-18969":1566,"9326-4742-16-37306-18970":1191,"9326-4742-16-37306-18971":862,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":118,"9326-4742-17-74614-37940":210,"9326-4742-17-74614-37941":322,"9326-4742-17-74614-37942":291,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":522,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":307,"9326-4742-17-74615-37941":130,"9326-4742-17-74615-37942":278,"9326-4742-17-74615-37943":136,"9326-4742-17-74615-37944":27,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2542,"9326-4743-15-18652-9487":391,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":223,"9326-4743-16-37306-18972":232,"9326-4743-16-37306-18973":106,"9326-4743-16-37307-18973":1083,"9326-4743-17-74614-37944":218,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":201,"9326-4743-17-74615-37945":192,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2094,"9327-4740-15-18654-9481":1350,"9327-4740-15-18655-9479":81,"9327-4740-15-18655-9480":1484,"9327-4740-15-18655-9481":4571,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":183,"9327-4741-15-18654-9482":1999,"9327-4741-15-18654-9483":735,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3567,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":804,"9327-4741-16-37311-18966":125,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":219,"9327-4741-17-74622-37934":145,"9327-4741-17-74622-37935":248,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":270,"9327-4743-15-18654-9487":515,"9327-4743-15-18655-9487":200,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":364,"9327-4743-16-37309-18973":493,"9327-4743-16-37310-18973":174,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":34,"9327-4743-17-74616-37944":231,"9327-4743-17-74616-37945":214,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":306,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":341,"9327-4743-17-74619-37944":107,"9327-4743-17-74619-37945":142,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":86,"9328-4740-15-18655-9480":79,"9328-4740-15-18656-9480":861,"9328-4740-15-18656-9481":1878,"9328-4740-15-18657-9480":350,"9328-4740-15-18657-9481":2968,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1643,"9328-4741-15-18657-9483":355,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":79,"9328-4742-15-18657-9485":306,"9328-4742-16-37313-18970":305,"9328-4742-16-37313-18971":81,"9328-4742-17-74624-37940":280,"9328-4742-17-74624-37941":174,"9328-4742-17-74624-37942":287,"9328-4742-17-74625-37940":307,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":135,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":106,"9329-4744-15-18658-9488":101,"9329-4744-15-18658-9489":157},F5=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],e1=[8,16,24],ii=608;async function R5(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),a=await new Response(o).arrayBuffer();if(a.byteLength!==4+ii*ii*e1.length||new DataView(a).getUint32(0,!0)!==U5(t))throw Error("Stale city sections");return new Uint8Array(a,4)}function U5(e){let t=2166136261;for(const{key:o}of e)for(const a of o)t=Math.imul(t^a.charCodeAt(0),16777619);return t>>>0}function j5(e,t){const{x:o,z:a}=t.position,n=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const f=(l+.5)*2/s-1,c=(f+i[8])/i[0],u=n[0]*c-n[8],d=n[2]*c-n[10],h=1.6/Math.hypot(u,d),m=u*h,p=d*h;let v=(1<<e1.length)-1;for(let g=1;g<=470&&v;g++){const x=Math.floor((o+g*m)*.5),y=Math.floor((a+g*p)*.5);if(!(x<0||y<0||x>=ii||y>=ii))for(let w=0;w<e1.length;w++){if(!(v&1<<w))continue;const b=e[x+(y+w*ii)*ii];if(!b||(v&=~(1<<w),g<95))continue;const z=(w===0?1.95:w===1?.79:.46)*(1-.68*f*f)*(1-.00155*g);r.set(b-1,(r.get(b-1)||0)+z)}}}return r}const t1=new WeakMap;function Eh(e,t){var d,h,m;const o=e.geometry;let a=t1.get(e);if(!a){if(!t.length)return;a={material:e.material,uv:o.attributes.uv,corners:(d=o.index)==null?void 0:d.array.slice()},t1.set(e,a);const p=a.uv.count;o.index||o.setIndex(new de(p>65535?new Uint32Array(p):new Uint16Array(p),1).setUsage($t)),o.setAttribute("uv",new de(new Float32Array(p*2),2).setUsage($t))}o.clearGroups();const n=a.corners,i=(n==null?void 0:n.length)??a.uv.count,r=o.index.array,s=o.attributes.uv,l=new Uint8Array(i/3),f=[a.material];for(const{group:p,material:v}of t){const g=f.length;f.push(v);for(const[x,y,w,b,z,k]of p.spans){l.fill(g,x/3,(x+y)/3);for(let S=x;S<x+y;S++){const M=n?n[S]:S;s.setXY(M,a.uv.getX(M)*w+z,a.uv.getY(M)*b+k)}}}const c=new Uint32Array(f.length);for(const p of l)c[p]+=3;let u=0;c.forEach((p,v)=>{p&&o.addGroup(u,p,v),c[v]=u,u+=p});for(let p=0;p<i;p+=3){const v=l[p/3],g=c[v];for(let x=0;x<3;x++){const y=n?n[p+x]:p+x;r[g+x]=y,v||s.setXY(y,a.uv.getX(y),a.uv.getY(y))}c[v]+=3}(m=(h=e.userData).refitWalls)==null||m.call(h),s.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?f:a.material}const us=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])us.push({x:t,y:e,ray:new wm,hit:null,d:0});const $i=new Nt,Vd=new F;function q5(e,t,o,a=105){const n=t.position;for(const i of us)i.ray.origin.copy(n),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(n).normalize(),i.hit=null,i.d=a;for(const i of e){i.score=0;for(const r of i.group.spans)if($i.min.fromArray(r,6),$i.max.fromArray(r,9),!(!o.intersectsBox($i)||$i.distanceToPoint(n)>a))for(const s of us){if(!s.ray.intersectBox($i,Vd))continue;const l=Vd.distanceTo(n);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of us)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of us)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function Fh(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function W5(e,t){Eh(e,t.filter(o=>o.material))}function V5(e,t){var a,n;bh(e);const o=e.userData.wallGroups;if(o){Eh(e,[]);for(const i of o)i.wanted=!1,(a=t==null?void 0:t.residentWalls)==null||a.delete(i),(n=t==null?void 0:t.wantedWalls)==null||n.delete(i),i.material&&Fh(i);delete e.userData.wallGroups}}async function Rh(e,t){const o=await ke("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function Uh(e,t){Ih(e.residentWalls,e.wantedWalls,o=>{Fh(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)W5(o,o.userData.wallGroups)}async function B5(e,t,o){var l;const a=await(await Rh(e.group.key+".webp",t)).blob();if(!e.wanted)return;const n=await fa(a,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await dt(),!e.wanted||t.controller.signal.aborted){n.close();return}const i=new eo(n);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=t1.get(r))==null?void 0:l.material)??r.material;e.material=new G({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),Uh(t,new Set([r]))}function N5(e,t,o,a,n){var u;if(!a||!n)return;const i=d=>{const h=d.geometry;return h.boundingBox||h.computeBoundingBox(),Math.max(o,h.boundingBox.distanceToPoint(a.position))},r=a.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(d=>i(d)<=s+1))return;e.requestedWalls=!0,Rh(e.blockPhotos?"blocks.json":"index.json",e).then(d=>d.json()).then(d=>{e.wallIndex=d}).catch(d=>{e.controller.signal.aborted||console.warn("Native wall unavailable",d)});return}const l=[];for(const d of e.active.values()){const h=e.wallIndex[d.name];if(h){if(e.blockPhotos||Mh(d,i(d)),!d.userData.wallGroups){const m=((u=d.geometry.index)==null?void 0:u.count)??d.geometry.attributes.position.count;if(!h.every(p=>p.spans.every(([v,g])=>v>=0&&g>0&&v+g<=m&&v%3===0&&g%3===0)))continue;d.userData.wallGroups=h.map(p=>({mesh:d,group:p}))}for(const m of d.userData.wallGroups)m.failed||l.push(m)}}if(!l.length)return;const f=o<s+23?q5(l,a,n,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(f),e.residentWalls=new Set;for(const d of l)d.wanted=e.wantedWalls.has(d),d.material&&e.residentWalls.add(d);if(Uh(e,new Set),e.wallBusy)return;const c=f.find(d=>!d.material);c&&(e.wallBusy=!0,B5(c,e,t).catch(d=>{e.controller.signal.aborted||(c.failed=!0,console.warn("Native wall unavailable",d))}).finally(()=>{e.wallBusy=!1}))}function x0(e,t,o){Ua(),r5(e.city,t.active,o)}function jh(e,t){var n,i;V5(e,t),(i=(n=e.userData).releaseShop)==null||i.call(n);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const a=e.material.uniforms.photo.value;a.image.close(),a.dispose(),e.material.dispose()}function qh(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,Bs.discard(t),t.controller.abort();for(const o of t.active.values())jh(o,t);t.active.clear(),x0(e,t)}}async function Hl(e,t,o){const a=await ke("/city/detail/"+e,{priority:o?"low":"auto",signal:AbortSignal.any([...o?[o]:[],t.controller.signal,AbortSignal.timeout(12e3)])});if(!a.ok)throw Error(e+" HTTP "+a.status);return a}function Wh(e,t){Ih(e.active,e.wanted,o=>{jh(e.active.get(o),e),e.active.delete(o);for(const[a]of o.ranges)t.add(a)})}const Dr=new WeakMap;function $5(e,t,o){var n;if(!o||!((n=t==null?void 0:t.extensions)!=null&&n.has("WEBGL_provoking_vertex"))||!t.extensions.has("KHR_parallel_shader_compile"))return;const a=e.city[0];if(!Dr.has(a)){const{uniforms:i,defines:r,side:s,vertexShader:l,fragmentShader:f}=a.material,c=new G({uniforms:i,defines:{...r,DETAIL_FLAT:1},side:s,vertexShader:l,fragmentShader:f});a.material.addEventListener("dispose",()=>{Dr.delete(a),c.dispose()});const u=new re(a.geometry,c);Dr.set(a,Tc(t,u,o,e.quality).then(()=>{var d;t.properties.has(c)&&((d=t.properties.get(c).currentProgram)==null||d.getUniforms())}).catch(()=>{}))}return Dr.get(a)}async function O5(e,t,o,a,n){var l;const i=G5(e,t,o,a,n),r=o.key===S5?Dh():void 0;let s;try{s=await i}finally{s!=null&&s.prepared.bookshop||(l=r==null?void 0:r.ink.value)==null||l.dispose()}s&&H5(e,t,o,s,r)}function Vh(e,t,o){return Promise.all([Hl(e.key+".bin",t,o).then(a=>a.blob()),Hl(e.key+".webp",t,o).then(a=>a.blob())])}async function G5(e,t,o,a,n){const i=$5(e,a,n),r=Bs.take(o),[s,l]=r&&await r||await Vh(o,t);if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:f,mesh:c}=await fa(l,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:s,key:o.key,centre:e.key==="9327-4742",flat:!!i});if(c.indices&&await i,await dt(),!t.wanted.has(o)||t.controller.signal.aborted){f.close();return}const u=new eo(f);if(u.flipY=!1,u.anisotropy=4,u.needsUpdate=!0,!(a&&f.width>=2048&&!await Lh(a,u,t.controller.signal,()=>t.wanted.has(o))))return{prepared:c,photo:u}}function H5(e,t,o,{prepared:a,photo:n},i){const r=new Ae,{vertices:s,bookshop:l,normals:f,min:c,max:u,center:d,radius:h}=a;a.indices&&r.setIndex(new de(a.indices,1));const m=new Mc(s,5);r.setAttribute("position",new Re(m,3,0)),r.setAttribute("uv",new Re(m,2,3)),r.setAttribute("normal",new de(f,3)),r.boundingBox=new Nt(new F(...c),new F(...u)),r.boundingSphere=new Qe(new F(...d),h);const p=e.city[0].material,v=new G({uniforms:{...p.uniforms,roofLimit:{value:u[1]},photo:{value:n}},side:p.side,defines:r.index?{...p.defines,DETAIL_FLAT:1}:p.defines,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),g=new re(r,v);if(g.userData.refitWalls=Ui(g,a.boxes),r.index){const y=g.onBeforeRender,w=g.onAfterRender;g.onBeforeRender=function(b,z,k,S,M,A){y.call(this,b,z,k,S,M,A);const P=b.extensions.get("WEBGL_provoking_vertex");P.provokingVertexWEBGL(P.FIRST_VERTEX_CONVENTION_WEBGL)},g.onAfterRender=function(b,z,k,S,M,A){try{w.call(this,b,z,k,S,M,A)}finally{const P=b.extensions.get("WEBGL_provoking_vertex");P.provokingVertexWEBGL(P.LAST_VERTEX_CONVENTION_WEBGL)}}}if(g.layers.enable(1),g.name=o.key,l&&(g.userData.releaseShop=L5(g,p.uniforms.grain,i)),o.key===I5){const y=D5(p.uniforms.grain);g.userData.balconies=y,g.add(y)}t.active.set(o,g),e.group.add(g);const x=new Set(o.ranges.map(([y])=>y));Wh(t,x),x0(e,t,x)}const X5=new Set(F5);function Y5(e){d4();const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return Hl(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(a=>a.ranges.every(([n,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[n])==null?void 0:s.geometry.index.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const Bd={matrixWorld:new pe},Nd=new to,of=new pe,Wn=new Nt,Vn=new F;function Bh(e,t,o,a,n,i,r){var y;if(!((y=e.city)!=null&&y.length))return;const s=e.key==="9327-4742",l=s?390:480,f=t-(e.x??0)*1216,c=o-(e.y??0)*1216,u=Math.hypot(Math.max(-f,f-1216,0),Math.max(-c,c-1216,0));if(a>l+100&&u<340&&Pc())return;if(a>l+100||u>190){qh(e);return}if(!e.detailPhotos&&(a>l||u>155))return;const d=e.detailPhotos||Y5(e);if(!d.pages)return;const h=n==null?void 0:n.position,m=s&&h&&i&&a<120&&h.y<22&&Math.abs(n.matrixWorld.elements[9])<.32&&t>550&&o>670;m&&!d.sectionsRequested&&(d.sectionsRequested=!0,Hl("sections.bin",d).then(w=>R5(w,d.pages)).then(w=>{d.sections=w}).catch(()=>{d.controller.signal.aborted||console.warn("Using distance-based city detail")}));const p=m&&d.sections?j5(d.sections,n):null;y0=!0;const v=af(e,d,t,o,a,n,i,s,u,p);d.wanted=new Set(v.map(w=>w.page));const g=new Set;if(Wh(d,g),g.size&&x0(e,d,g),!s&&!d.blockPhotos){for(const w of d.active.values())if(X5.has(w.name)){d.blockPhotos=!0;break}}if((s||d.blockPhotos)&&N5(d,e.compact,a,n,i),h)for(const w of d.active.values())E5[w.name]&&(w.geometry.boundingBox||w.geometry.computeBoundingBox(),Mh(w,Math.max(a,w.geometry.boundingBox.distanceToPoint(h)),h));if(d.loading)return;const x=v.find(w=>!d.active.has(w.page));if(!x){if(De&&!m&&u===0){const w=De.turn&&a<112&&n&&i;if(w){const k=Bd.matrixWorld.makeTranslation(De.x,0,De.z).multiply(of.makeRotationY(De.turn)).multiply(of.makeTranslation(-t,0,-o)).multiply(n.matrixWorld);Nd.setFromProjectionMatrix(of.copy(k).invert().premultiply(n.projectionMatrix))}const z=(w?af(e,d,De.x,De.z,a,Bd,Nd,s,u,null):af(e,d,De.x,De.z,De.distance??a,n,i,s,u,null,De.dx??De.x-t,De.dz??De.z-o,De.dy??0)).find(k=>!d.active.has(k.page));z&&(Xo={state:d,page:z.page})}return}Bs.demand(!0),d.loading=!0,O5(e,d,x.page,r,n).catch(w=>{d.controller.signal.aborted||(d.failed.add(x.page),console.warn("Using base municipal detail",w))}).finally(()=>{Bs.demand(!1),d.loading=!1})}function af(e,t,o,a,n,i,r,s,l,f,c=0,u=0,d=0){let h=0;const m=i&&n>112?i.position.y+d:0;if(r&&n>112&&m>38){const g=i.position;Vn.set(0,-.93,.5).unproject(i).sub(g),Vn.y<0&&(Vn.multiplyScalar((22-m)/Vn.y).add(g),h=ct.smoothstep(n,112,175)*(1-ct.smoothstep(m,142,250)))}const p=[];for(const[g,x]of t.pages.entries()){if(t.failed.has(x))continue;const[y,w,b,z]=x.bounds,k=Math.hypot(Math.max(y-o,0,o-b),Math.max(w-a,0,a-z)),S=t.active.has(x)?32:0,M=(f==null?void 0:f.get(g))||0;if(M>=3){const A=1+.64*(1-ct.smoothstep(Math.min(b-y,z-w),55,138));p.push({score:-130-M*11*A-S,page:x})}else if(k-S<225){let A=0;if(i&&r&&n<175&&(Wn.min.set(y-c,-2-d,w-u),Wn.max.set(b-c,60-d,z-u),r.intersectsBox(Wn))){const L=i.matrixWorld.elements,C=o-L[8]*132,E=a-L[10]*132,j=Math.hypot(Math.max(y-C,0,C-b),Math.max(w-E,0,E-z));A=(1-ct.smoothstep(n,60,175))*(67+Math.max(0,157-j)*1.32)}if(h>0&&(Wn.min.set(y-c,-d,w-u),Wn.max.set(b-c,48-d,z-u),r.intersectsBox(Wn))){const L=Vn.x+c,C=Vn.z+u,E=Math.hypot(Math.max(y-L,0,L-b),Math.max(w-C,0,C-z));A+=h*166*(1-ct.smoothstep(E,0,72))}const P=s?0:105*(1-ct.smoothstep(Math.min(b-y,z-w),10,105)),_=Math.hypot((y+b)*.5-o,(w+z)*.5-a);p.push({score:k-S+_*.15-A+P,page:x})}}const v=s?e.compact?2:4:e.compact||l>0?1:2;return p.sort((g,x)=>g.score-x.score).slice(0,v)}const K5=t5(),Z5=e5(),Bs=o5();let De,Xo,y0,o1;function Q5(e,t,o,a,n,i,r,s,l){var d;y0=!1,Xo=De=null;const f=navigator.connection;if(e<5e3||a>300||(d=globalThis.document)!=null&&d.hidden||!navigator.onLine||f!=null&&f.saveData||f!=null&&f.effectiveType&&f.effectiveType!=="4g"||f!=null&&f.downlink&&f.downlink<5)return;const c=o1?1.05:.85,u=Z5(e,t,o,n,i,c,s,l);if(De=K5(e,t,o,a,r,.55)??u,r&&u&&De===u&&Math.hypot(u.x-t,u.z-o)>60*c){const h=.66/c;return u.x=t+(u.x-t)*h,u.z=o+(u.z-o)*h,!0}}function J5(e){o1=!!De&&!y0,Bs.update(e,Xo==null?void 0:Xo.state,Xo==null?void 0:Xo.page,Vh,o1,De==null?void 0:De.fast),Xo=De=null}bm.setURLModifier(lr);"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{setTimeout(()=>{var e;return(e=navigator.serviceWorker.controller)==null?void 0:e.postMessage({type:"retain-opening"})},3500)},{once:!0}),setTimeout(()=>navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e)),0));function ev(e,t,o){if(o<610)return[];const a=Math.floor(e/304),n=Math.floor(t/304),i=e/304-a,r=t/304-n,s=(l,f)=>"/ortho/pages/"+(9327+Math.floor(l/4))+"-"+(4742+Math.floor(f/4))+"-"+((l&3)+4*(f&3))+".webp";return[s(a,n),Math.abs(i-.5)>Math.abs(r-.5)?s(a+(i<.5?-1:1),n):s(a,n+(r<.5?-1:1))]}let $d,Od=0,nf=!1;function tv(e,t,o,a){var r;const n=navigator.connection;if(o<610||nf||Od>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||n!=null&&n.saveData||n!=null&&n.effectiveType&&n.effectiveType!=="4g"||n!=null&&n.downlink&&n.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if($d!==i){$d=i;return}nf=!0,window.requestIdleCallback(async s=>{var l;try{if(s.timeRemaining()<4||!a()||(await(await Je(async()=>{const{prepareGround:f}=await import("./ortho-stream-D7cgfjan.js");return{prepareGround:f}},__vite__mapDeps([6,1,2,3]))).prepareGround(Math.floor(e/1216),Math.floor(t/1216)),!a()))return}catch{return}finally{nf=!1}for(const f of ev(e,t,o)){const c=lr(f);if(!(!c.startsWith("/hsl-3d/data/")||Gd.has(c))){Gd.add(c),Od++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:c});break}}})}const Gd=new Set;function ov(e,t=[]){const o=e?.77:1;let a=o,n=0,i=0,r=0,s=0,l,f=12e3,c=!1,u=0,d,h=!1;function m(p,v){const g=p-d;d=p,g>0&&g<25?(u=0,c=!1):h&&(g>=32&&g<=35?++u>=6&&(c=!0):u=0),h=v}for(const p of t)m(p,!0);return h=!1,{ceiling:o,tick:m,sample(p,v=!1){const g=p-l;return l=p,v||!(g>0)||g>350?(r=i=n=s=0,a):(s+=g,r++,g>(c?42:25)&&i++,s<850||(i>=Math.max(4,r*.09)?(a=Math.max(.55,a-(i>r*.35?.15:.08)),n<3e3&&(f=Math.min(45e3,f*1.5)),n=0):(n=i<=1?n+s:0,n>=f&&a<o&&(a=Math.min(o,a+.05),n=0)),r=i=s=0),a)}}}function av(){let e,t=0,o=1e3/60;return(a,n)=>{const i=a-e;if(e=a,!n||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function nv(e){let t=0,o=0,a,n=0;return{wake(i){t=i+1300,n<30&&(o=0)},rate(i,r,s){return r||i<t?60:s>3900?8:!e&&s<110?60:s<500?30:e?10:12},ready(i,r){const s=1e3/r,l=i-a;return a=i,n!==r&&(o=0),n=r,r===60&&Math.abs(l-s)<.16&&o>i&&(o=i),i+1<o?!1:(o=(i-o>s?i:o)+s,!0)}}}const iv=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],sv=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let Hd,sf,Xd;function Nh(e=Date.now()){const t=Math.floor(e/36e5);return t!==Hd&&(sf=Yd(t),Xd=Yd(t+1),Hd=t),sf+(Xd-sf)*(e/36e5-t)}function Yd(e){const{day:t,h:o}=f0(e*36e5);return(t===6||t===0?sv:iv)[o]}function Xl(e){return(e+.5)*.618033988749895%1}function Yl(e){const t=globalThis.__hslBoot,o=lr(e),a=t==null?void 0:t.get(o);return a&&t.delete(o),a}async function $h(e){const t=await Yl(e);if(t)return t;const o=await ke(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Fo=40*Ke+1,Ns=32*Ke+1;function rf(e){const t=new Int8Array(e),o=new Int16Array(Ns*Fo);let a=0;for(let i=0;i<Ns;i++){let r=0,s=0;for(let l=i*Fo;l<(i+1)*Fo;l++){const f=i?o[l-Fo]:0;let c=t[a++];c===-128&&(c=t[a++]&255|t[a++]<<8),r=o[l]=r+f-s+c,s=f}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)n.set(r+","+i,Oh(o,r,i));return{heights:o,regions:n}}const Si=Ke*8/4;function Oh(e,t,o,a){const n=Si+1,i=new Float32Array(n*n);if(!e&&!a)return i.fill(-2);const r=(t+23)*Ke,s=(o+22)*Ke,l=new Int16Array(n+1);l.fill(32767);for(let f=-1;f<n;f++){const c=s+f*4,u=Math.max(c,0),d=Math.min(Ns-1,c+4);let h=32767;for(let m=-1;m<n;m++){const p=r+m*4,v=Math.max(p,0),g=Math.min(Fo-1,p+4);let x=32767;for(let w=u;w<=d;w++){if(a){for(let z=v;z<=g;z++)x=Math.min(x,w0(a,z,w));continue}const b=w*Fo+g;for(let z=w*Fo+v;z<=b;z++)x=Math.min(x,e[z])}const y=Math.min(l[m+1],x);l[m+1]=x,m>=0&&f>=0&&(i[f*n+m]=Math.min(y,h)*.1-2),h=y}}return i}const rv=Math.ceil(Fo/8);function w0(e,t,o){const a=(o>>3)*rv+(t>>3),n=e.address[a];if(!n)return e.base[a];const i=(o&7)*8+(t&7);return n>0?e.base[a]+e.bytes[(n-1)*64+i]:e.full[(-n-1)*64+i]}const Ro=4*Ke+4,He=Ro*2+1,hs=2,on=(4-hs)*Ke,si=He-on,lv=[[on,on,si,si]],cv=[[0,0,He,on],[0,on,on,si],[si,on,He,si],[0,si,He,He]];function Gh(e,t,o=new Int16Array(He*He)){const a=new Int8Array(e);let n=0;for(const[i,r,s,l]of t)for(let f=r;f<l;f++){let c=0,u=0;for(let d=f*He+i,h=f*He+s;d<h;d++){const m=f>r?o[d-He]:0;let p=a[n++];p===-128&&(p=a[n++]&255|a[n++]<<8),c=o[d]=p+c+m-u,u=m}}if(n!==a.length)throw Error("Invalid centre grid");return o}function fv(e){const t=new Map,o=Si+1,a=new Float32Array(o*o).fill(-2);for(let n=-22;n<10;n+=8)for(let i=-23;i<17;i+=8){if(i>=4||i+8<=-4||n>=4||n+8<=-4){t.set(i+","+n,a);continue}const r=a.slice();t.set(i+","+n,r);for(let s=0;s<o;s++){const l=n*Ke+s*4;if(!(Math.abs(l)>Ro-4))for(let f=0;f<o;f++){const c=i*Ke+f*4;if(Math.abs(c)>Ro-4)continue;let u=32767;for(let d=-4;d<=4;d++){const h=(Ro+l+d)*He+Ro+c;for(let m=h-4;m<=h+4;m++)u=Math.min(u,e[m])}r[s*o+f]=u*.1-2}}}return t}let ri;async function dv(e){if(typeof Worker>"u")return rf(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-BymPVhww.js",import.meta.url),{type:"module"}),await new Promise((o,a)=>{t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=a,t.postMessage(e,[e])})}catch{return e.byteLength?rf(e):rf(await b0())}finally{t==null||t.terminate()}}let yo,sa,uv,fn=Fo,zs=Ns,$s=23*Ke,Lc=22*Ke;async function b0(e="/terrain.bin"){return $h(e)}let io=!1,Os=!1,gl,lf,Er=0;async function Kl(e){const t=await b0(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(yo=Gh(t,lv),io=Os=!0):({heights:yo,blocks:sa,regions:ri}=await dv(t),io=Os=!1),fn=io?He:Fo,zs=io?He:Ns,$s=io?Ro:23*Ke,Lc=io?Ro:22*Ke}async function Hh(){const e=await b0("/surround.bin");Gh(e,cv,yo),ri=void 0,Os=!1,performance.mark("hsl-surround")}async function M0(){await Xh(),Os&&(gl??(gl=Hh().catch(async()=>{try{await Kl()}finally{gl=void 0}})),await gl)}function hv(e,t){return Os?(!gl&&performance.now()>=Er&&M0().catch(()=>{Er=performance.now()+5e3}),e>=-hs&&e<hs&&t>=-hs&&t<hs):!io||e>=-4&&e<4&&t>=-4&&t<4?!0:(!lf&&performance.now()>=Er&&(lf=Kl().catch(o=>{lf=null,Er=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Kd(){return io}async function pv(){var e,t;if((e=bt)!=null&&e["/centre.bin"])try{await Kl("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Hh();return}catch(o){console.warn("Loading full terrain",o)}return Kl()}function Xh(){return uv??(uv=pv().catch(e=>{console.warn("Terrain unavailable",e)}))}function Zo(e,t){return(sa?w0(sa,e,t):yo[t*fn+e])*.1}function H(e,t){if(!yo&&!sa)return 0;const o=e/rn,a=t/rn,n=Math.floor(o),i=Math.floor(a),r=o-n,s=a-i,l=n+$s,f=i+Lc;if(io&&(l<0||f<0||l>=fn||f>=zs))return 0;const c=Math.max(0,Math.min(fn-1,l)),u=Math.max(0,Math.min(zs-1,f));if(r===0&&s===0)return Zo(c,u);const d=l<0||l>=fn-1?c:c+1,h=f<0||f>=zs-1?u:u+1,m=Zo(d,u),p=Zo(c,h);if(r+s<=1){const g=Zo(c,u);return g+(m-g)*r+(p-g)*s}const v=Zo(d,h);return v+(p-v)*(1-r)+(m-v)*(1-s)}function mv(){if(io)return yo.slice();const e=new Int16Array(He*He);if(!yo&&!sa)return e;for(let t=0;t<He;t++){const o=Lc-Ro+t;if(sa)for(let a=0;a<He;a++)e[t*He+a]=w0(sa,$s-Ro+a,o);else{const a=o*fn+$s-Ro;e.set(yo.subarray(a,a+He),t*He)}}return e}function vv(e,t){return io&&(ri??(ri=fv(yo))),(ri==null?void 0:ri.get(e+","+t))??Oh(io?null:yo,e,t,sa)}function Oi(e,t,o,a,n,i){return n+i<=1?e+(t-e)*n+(o-e)*i:a+(o-a)*(1-n)+(t-a)*(1-i)}function gv(e,t,o){const a=e/rn,n=t/rn,i=Math.floor(a),r=Math.floor(n),s=a-i,l=n-r,f=.5/rn,c=i+$s,u=r+Lc;if(!yo&&!sa||c<0||u<0||c>=fn-1||u>=zs-1||s<=f||s>=1-f||l<=f||l>=1-f)return!1;const d=Zo(c,u),h=Zo(c+1,u),m=Zo(c,u+1),p=Zo(c+1,u+1);return o[0]=Oi(d,h,m,p,s,l),o[1]=Oi(d,h,m,p,s+f,l)-Oi(d,h,m,p,s-f,l),o[2]=Oi(d,h,m,p,s,l+f)-Oi(d,h,m,p,s,l-f),!0}const cf=e=>Math.min(1,Math.max(0,e)),a1=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;a1.push([e*Math.cos(o),e*Math.sin(o)])}function xv(e,t,o,a,n=H){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,f=(y,w)=>(y*l[0]+w*l[2])/Math.sqrt(64+y*y+w*w),c=Math.max(0,r-n(i,s)),u=1/(1+(c/105)**2);let d=0,h=0;for(const[y,w]of a1){const b=cf(1-n(i+y,s+w));d+=b,h+=b*f(y,w)}h=.84*h/Math.max(1,d),d=cf(d/(a1.length*.63));const m=1/(1+((i-175)**2+(s-388)**2)/22500),p=1/(1+(i*i+s*s)/32e5),v={wind:[.004+.09*(1-u)+d*.012,0],surf:[d*u*.47,h-.23],swell:[d*u*.32,h+.23],city:[u*(1-d)*(.009+.045*p+.061*m)*(.43+.57*a),f(141-i,425-s)*m*.64],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function g(y,w,b,z){const k=v[y];if(w<=0)return;const S=k[0]**2+w**2,M=w**2/S;k[0]=Math.sqrt(S),k[1]+=M*(b-k[1]),k[2]+=M*(z-k[2])}function x(y){if(y.mode==="metro"||y.mode==="ferry")return;const w=y.x-i,b=y.z-s,z=w*w+b*b;if(!(z<14400))return;const k=f(w,b),S=cf((y.speed||0)/16),M=(y.alpha??1)/(1+(z+c*c)/420);y.mode==="train"||y.mode==="tram"?g("rail",M*(.075+S*.63),k,.65+S*.79):(g("motor",M*(.065+.11*S),k,.74+.78*S),g("wheels",M*.21*S,k,.72+.5*S))}c<160&&(t.forEach(x),o==null||o.forEach(x));for(const y of Object.values(v))y[0]=Math.min(.61,y[0]),y[1]=Math.min(.94,Math.max(-.94,y[1]));return v}function yv(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,a,n,i,r,s,l=!1,f=-1/0;const c={};function u(p){console.warn("Environmental sound unavailable",p),s==null||s.quiet(),i==null||i.terminate(),o==null||o.close().catch(()=>{}),l=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function d(){o=new t({latencyHint:"playback"}),n=o.createBiquadFilter(),n.type="lowpass",a=o.createGain(),a.gain.value=0,n.connect(a).connect(o.destination),i=new Worker(new URL("/hsl-3d/assets/ambience-synth-D22x8Fhe.js",import.meta.url),{type:"module"}),Je(async()=>{const{streetSound:p}=await import("./street-sound-6L9V1Xrv.js");return{streetSound:p}},__vite__mapDeps([7,2,1,3])).then(({streetSound:p})=>{o.state!=="closed"&&(s=p(o,n))}).catch(p=>console.warn("Street effects unavailable",p)),i.onerror=u,i.onmessage=({data:{name:p,pcm:v,sampleRate:g}})=>{const x=o.createBuffer(1,v.length,g);x.copyToChannel(v,0);const y=o.createBufferSource(),w=o.createGain(),b=o.createStereoPanner();y.buffer=x,y.loop=!0,w.gain.value=0,y.connect(w).connect(b).connect(n),y.start(),c[p]={source:y,gain:w,pan:b}}}function h(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function m(){if(!(!o||o.state==="closed")){if(clearTimeout(r),(!l||document.hidden)&&(s==null||s.quiet()),document.hidden){a.gain.cancelScheduledValues(o.currentTime),a.gain.value=0,h();return}f=-1/0,l?o.resume().catch(u):r=setTimeout(h,210),a.gain.setTargetAtTime(l?.82:0,o.currentTime,l?.16:.026)}}return e.addEventListener("click",()=>{try{o||d(),l=!l,e.title=l?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(l)),m()}catch(p){u(p)}}),e.addEventListener("stop-chime",()=>{if(!l||document.hidden||(o==null?void 0:o.state)!=="running")return;const p=o.currentTime;for(const[v,g]of[[784,0],[587,.18]]){const x=o.createOscillator(),y=o.createGain(),w=p+g;x.frequency.value=v,y.gain.setValueAtTime(0,w),y.gain.linearRampToValueAtTime(.07,w+.012),y.gain.exponentialRampToValueAtTime(1e-4,w+.79),x.connect(y).connect(a),x.start(w),x.stop(w+.8)}}),document.addEventListener("visibilitychange",m),function(v,g,x,y,w,b,z,k,S){if(!l||v-f<100||document.hidden)return;f=v;const M=xv(g,x,b,Nh());w?s==null||s.quiet():s==null||s.update(g,x,b,z,k,S);const A=o.currentTime;n.frequency.setTargetAtTime(y?970:10300,A,.16);for(const P in c){const{gain:_,pan:L,source:C}=c[P],[E,j,N]=M[P];_.gain.setTargetAtTime(w?0:E*(y?.66:1),A,.17),L.pan.setTargetAtTime(j,A,.1),N&&C.playbackRate.setTargetAtTime(N,A,.18)}}}function wv(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new xe(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,f=0){const c=new bi(l/Math.SQRT2,s/Math.SQRT2,r,4);t(c.rotateY(Math.PI/4).translate(0,i+r/2,0),f)}function a(i,r,s,l,f,c,u=2,d=0,h=10){t(new zm(1,h,Math.ceil(h*.68)).scale(l,f,c).rotateZ(d).translate(i,r,s),u)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),a(0,10.76,0,.49,.49,.49,2,0,24),a(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){a(.115*i,11.87,0,.085,.181,.086,2,-i*.39),a(.204*i,12.01,0,.109,.081,.09),a(.3*i,11.99,0,.081,.032,.041,3,-i*.34),a(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;a(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}a(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new bi(.076,.097,.58,10).translate(s,.93,r*1.68),1),a(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let f=0;f<=12;f++){const c=f/6-1;l.push(new F(r*1.68,.824+.35*c*c,c*1.68))}if(i<0)for(const f of l)[f.x,f.z]=[f.z,f.x];t(new Mm(new Ku(l),16,.018,5,!1),1)}}const n=new re(xs(e),new G({uniforms:{daylight:U,...me},vertexShader:`
attribute float finish;
varying vec3 p,n,q;
flat varying float k;
void main(){
k=finish;q=position;
p=(modelMatrix*vec4(position,1.)).xyz;
n=mat3(modelMatrix)*normal;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 p,n,q;
flat varying float k;
 ${be}
 ${we}
float fleck(vec3 v){
v=fract(v*vec3(.1031,.11369,.13787));
v+=dot(v,v.yzx+19.19);
return fract((v.x+v.y)*v.z)-.5;
}
void main(){
vec3 N=normalize(n),eye=cameraPosition-p;
float sun=daylight?max(dot(N,sunVector),0.)*exposureAt(p,N,1.):0.;
float spec=pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),31.);
vec3 c=k<.5?vec3(.643,.45,.399):k<1.5?vec3(.212,.21,.205):k<2.5?vec3(.227,.282,.242):vec3(.876,.623,.22);
if(k<.5){
float m=length(eye);
c*=1.+.27*fleck(floor(q*22.))*(1.-smoothstep(20.,57.,m))+.52*fleck(floor(q*109.))*(1.-smoothstep(6.,19.,m));
c*=.81+.19*smoothstep(.0,.22,abs(q.y-2.75));
}
if(k==1.&&q.y>1.05&&q.y<3.01&&max(abs(q.x),abs(q.z))<1.13)
c*=1.24+.32*cos((q.x+q.z)*58.);
if(daylight)c=c*(.588+.15*N.y+.54*sun)+spec*sun*(k<.5?.083:.62);
else c*=vec3(.39,.415,.518)+vec3(.684,.368,.134)*max(.0,dot(N,normalize(vec3(.44,-.54,.8))))*(.54+.46*exp(-abs(q.y-4.)*.2));
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));return n.name="Keisarinnankivi",n.position.set(856.37,H(856.37,739.4),739.4),n.rotation.y=.046,n.layers.enable(1),n}const bv=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],z0=.046,Zd=Math.cos(z0),Qd=Math.sin(z0),Gs=[];for(const[e,t,o]of bv){const a=o.split("/");a.forEach((n,i)=>{for(let r=0;r<n.length;r++){if(n[r]===" ")continue;const s=(r-(n.length-1)*.5)*3.1,l=(i-(a.length-1)*.5)*3.08;Gs.push({x:750+e*.1+s*Zd+l*Qd,z:726+t*.1+l*Zd-s*Qd,tone:n[r],yaw:z0,front:i===0&&(a.length>1||t>220)?-1:1})}})}const Jd=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function Yh(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&Gs.some(a=>Math.abs(a.x-e)<o&&Math.abs(a.z-t)<o)}function Mv(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,a=t+e.dx*e.length,n=o+e.dz*e.length;if(Math.max(t,a)<750||Math.min(t,a)>905||Math.max(o,n)<730||Math.min(o,n)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(Yh(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function zv(e){const t=[],o=[],a=[];function n(l,f,c,u,d,h=1,m=1){const p=t.length/3;t.push(...l,...f,...c,...u),o.push(0,0,d,h,0,d,h,m,d,0,m,d),a.push(p,p+1,p+2,p,p+2,p+3)}function i(l,f,c,u,d,h,m){const p=l-u/2,v=l+u/2,g=f-d/2,x=f+d/2,y=c-h/2,w=c+h/2;for(const b of[y,w])n([p,g,b],[v,g,b],[v,x,b],[p,x,b],m,u,d);for(const b of[p,v])n([b,g,y],[b,g,w],[b,x,w],[b,x,y],m,h,d);n([p,x,y],[v,x,y],[v,x,w],[p,x,w],m,u,h)}const r=e?10:2;for(let l=0;l<4;l++){let c=function(u,d,h){const m=1.506*u*d,p=1.506*d;return[Math.cos(f)*m+Math.sin(f)*p,3.35-1.03*d-.078*(1-u*u)*d-h,Math.cos(f)*p-Math.sin(f)*m]};const f=l*Math.PI/2;for(let u=0;u<r;u++){const d=2*u/r-1,h=2*(u+1)/r-1,m=e?3:1;for(let p=0;p<m;p++){const v=p/m,g=(p+1)/m;n(c(d,v,0),c(h,v,0),c(h,g,0),c(d,g,0),0)}n(c(d,1,0),c(h,1,0),c(h,1,.225),c(d,1,.225),1)}}for(const l of[-1.4,1.4])for(const f of[-1.4,1.4])i(l,1.043,f,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const f of[-1.4,1.4]){i(f,.09,l,.176,.18,.176,12),i(f,1.89,l,.066,.136,.066,12),i(f,2.18,l,.071,.113,.071,12);const c=f*.61;n([f,1.89,l],[c,2.186,l],[c,2.215,l],[f,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);n([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),n([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),n([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const f=(l-2)*.522;for(let c=0;c<3;c++)i(f+.016*Math.sin(l+c),.913+c*.109,1.036,.488-c*.023,.103,.58-c*.022,16+c);for(let c=0;c<8;c++){const u=(d,h)=>[f+(d-4)*.059,h,-.854+.041*Math.sin(d*1.35+l)];n(u(c,1.03),u(c+1,1.03),u(c+1,1.871),u(c,1.871),19)}i(f,.916,1.02,.504,.135,.688,5),n([f-.236,1.113,.706],[f+.236,1.113,.706],[f+.236,.988,1.337],[f-.236,.988,1.337],6+l);for(const c of[-.244,.244])i(f+c,1.031,.817,.021,.185,.27,5);i(f,1.056,.694,.499,.188,.024,5),i(f,1.164,.803,.014,.214,.011,4),n([f-.132,1.185,.84],[f+.132,1.185,.84],[f+.132,1.317,.81],[f-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new Ae;return s.setIndex(a),s.setAttribute("position",new xe(t,3)),s.setAttribute("detail",new xe(o,3)),s}function kv(e){const t={value:null},o={value:!1},a=new G({uniforms:{waveTime:Ve,signs:t,ready:o,...me},side:Ze,vertexShader:`
uniform float waveTime;
attribute vec3 detail;
varying vec3 p,local;
varying vec2 uv0;
flat varying vec3 cloth;
flat varying float kind,seed;
void main(){
vec3 a=position;
seed=fract(instanceMatrix[3].x*.4781+instanceMatrix[3].z*.1547);
cloth=instanceColor*(.91+.14*seed);
kind=detail.z;uv0=detail.xy;
bool knit=instanceColor.b>.41;
if(knit && ((kind>=5.&&kind<=11.)||(kind==4.&&a.y>1.)))a=vec3(0.);
if(!knit&&kind>=16.)a=vec3(0.);
if(knit&&kind==19.)a.y+=.16*sin(floor(a.x/.522+.5)*7.+seed*21.)*(1.-uv0.y);
if(knit&&kind==14.)a.y+=.135;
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
flat varying float kind,seed;
  ${be}
  ${we}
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
if(cloth.b>.41)style=6.+floor(seed*2.);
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
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),n=new zc,i=new F(825,0,755);n.position.copy(i);for(const r of[!0,!1]){const s=new Fe(zv(r),a,Gs.length);s.position.copy(i).multiplyScalar(-1);const l=new Mi;for(const[f,c]of Gs.entries())l.position.set(c.x,H(c.x,c.z),c.z),l.rotation.y=c.yaw+(c.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(f,l.matrix),s.setColorAt(f,new tt(...c.tone==="w"?[.94,.935,.914]:c.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},da("/torikauppa.webp",!0,f=>{t.value=f,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",n.addLevel(s,r?0:145,.1)}return n.addLevel(new ho,1480,.08),n.visible=U.value,e.add(n),n}function Sv(e,t,o,a,n){const i=a-o.time;if(o===n&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:n,time:a,dx:0,dz:0,turn:0,start:a};if(t&&a>=t.time&&a-t.time<.5){if(t.latest!==n){const f=t.x-e.x,c=t.z-e.z;f*f+c*c<225&&(r.dx=f,r.dz=c,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(a-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function Av(e,t,o){const a=e.angle*Math.PI/180,n=Math.sin(a),i=Math.cos(a);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,f=l*i-s*n;if(!(f<35))return Math.max(-.003,Math.min(.003,(s*i+l*n)/(f*f)))}return 0}function Kh(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function Zh(e,t,o,a,n){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=a(e.x-r*i,e.z-s*i),f=a(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-f,i*2),bank:Math.atan2(a(e.x+s,e.z-r)-a(e.x-s,e.z+r),2),level:Math.max(n,(l+f)*.5)}}function Pv(e,t,o,a,n=!1,i=!1){var b;const r=e.mode==="bus",s=-e.angle*Math.PI/180,l=a(e.x,e.z),{slope:f,bank:c,level:u}=Zh(e,s,t,a,l),d=new Sn(f,s,c,"YXZ"),h=r?0:((b=e.hinges)==null?void 0:b[0])??0,m=-t/6;function p(z,k,S){i||(z=-z);const M=Math.cos(h),A=Math.sin(h),P=new F(M*z+A*(S-m),k,m+M*(S-m)-A*z).applyEuler(d);return P.y+=u-l+.025,P}const v=-t*.5+(r?0:.23),g=r?(t-.46)/9:(t/3-.92)/6,x=v+.23+1.75*g,y=i?p(r?.94:.86,1.83,x-.06):n?p(r?.614:0,1.966,v+.842):p(r?.35:.64,2.035,-t/2-(o?2.16:1.55)),w=i?p(4.2,1.54,x-(o?3.2:3.75)):n?p(r?.614:0,o?.344:-.48,v-7.5):p(r?.56:0,1.935,-t/2+(r?.91:1.14));return{yaw:Math.atan2(y.x,y.z),pitch:Math.atan2(y.y,Math.hypot(y.x,y.z)),distance:y.length(),aim:w}}function _v(e,t,o,a="deck"){const{level:n,slope:i,bank:r}=Kh(e,t),s=new Sn(i,-e.angle*Math.PI/180,r,"YXZ");function l(d,h,m=0){const p=new F(m,d,h).applyEuler(s);return p.y+=n+.025-o,p}const f=a==="bridge",c=a==="bench",u=f?l(9.08,-3.86):c?l(6.1,-8.3,-2.04):l(6.51,-5.18);return{yaw:Math.atan2(u.x,u.z),pitch:Math.atan2(u.y,Math.hypot(u.x,u.z)),distance:u.length(),aim:f?l(7.5,-23):c?l(5.55,-15,-11.2):l(5.1,-21)}}function Cv(e,t,o,a=!1,n="roof"){var g,x;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((g=e.railOffsets)==null?void 0:g[1])??0,f=-t/4,c=l*s+f*r,u=f*s-l*r,d=o(e.x+c,e.z+u)-o(e.x,e.z),h=(y,w,b)=>{const z=-y/f;return{x:z*c+s*w,y:z*d+b+.025,z:z*u-r*w}};if(n==="driver"){const y=((x=e.railOffsets)==null?void 0:x[0])??0,w=y*s+2*f*r,b=2*f*s-y*r,z=o(e.x+w,e.z+b)-o(e.x,e.z),k=(M,A)=>({x:w+(w-c)*M/-f,y:z+(z-d)*M/-f+A+.025,z:b+(b-u)*M/-f}),S=k(.18,2.64);return{yaw:Math.atan2(S.x,S.z),pitch:Math.atan2(S.y,Math.hypot(S.x,S.z)),distance:Math.hypot(S.x,S.y,S.z),aim:k(18,1.3)}}const m={side:[h(2.2,4.8,2.15),h(5.8,1.5,2.04)],seat:[h(3.67,.23,2.126),h(9.4,a?-.75:.18,2.22)],window:[h(4.65,1.01,2.05),h(5.48,2.4,2.015)],roof:[h(a?1.04:2.94,1.14,5.34),h(8.35,a?.24:.04,a?4.35:5.14)]},[p,v]=m[n];return{yaw:Math.atan2(p.x,p.z),pitch:Math.atan2(p.y,Math.hypot(p.x,p.z)),distance:Math.hypot(p.x,p.y,p.z),aim:v}}const k0={streetscape:{value:null},probeEye:{value:new F},probeWeight:{value:0}},Tv=[0,4,1,5],e2=new tt;let ma,Fr,va=0,t2=-1/0,o2,a2=-1/0;function Lv(e,t,o,a,n,i,r,s,l=!1){const{probeEye:f,probeWeight:c,streetscape:u}=k0,d=_e();if(!s||n>165||(d?!l||i<.72:i<.8)){c.value=0,va=0;return}if(d&&r-a2<25)return;const h=f.value;if((o2!==U.value||Math.hypot(o-h.x,a-h.z)>26)&&(va=0,c.value=0),va===0&&c.value>0&&r-t2<420&&Math.hypot(o-h.x,a-h.z)<1.5)return;ma||(Fr=new hm(d?96:256,{generateMipmaps:!1,minFilter:wt}),ma=new km(.35,d?105:185,Fr),ma.layers.set(1),ma.coordinateSystem=e.coordinateSystem,ma.updateCoordinateSystem(),u.value=Fr.texture),va===0&&(o2=U.value,t2=r,h.set(o,H(o,a)+2.35,a),ma.position.copy(h),ma.updateMatrixWorld()),a2=r;const m=Tv[va%4],p=e.getRenderTarget(),v=t.background,g=e.getClearAlpha();e.getClearColor(e2);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Fr,m),e.render(t,ma.children[m])}finally{e.setRenderTarget(p),e.setClearColor(e2,g),t.background=v}va=(va+1)%4,va||(c.value=1)}const n2=new Nt,Rr=new F;class Qh extends An{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new xe(t,3)),this.setAttribute("uv",new xe(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,a=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),a.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Ra(o,6,1);return this.setAttribute("instanceStart",new Re(a,3,0)),this.setAttribute("instanceEnd",new Re(a,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Ra(o,6,1);return this.setAttribute("instanceColorStart",new Re(a,3,0)),this.setAttribute("instanceColorEnd",new Re(a,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Sm(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),n2.setFromBufferAttribute(o),this.boundingBox.union(n2))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let n=0;for(let i=0,r=t.count;i<r;i++)Rr.fromBufferAttribute(t,i),n=Math.max(n,a.distanceToSquared(Rr)),Rr.fromBufferAttribute(o,i),n=Math.max(n,a.distanceToSquared(Rr));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}hl.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new qt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ul.line={uniforms:Zu.merge([hl.common,hl.fog,hl.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class S0 extends G{constructor(t){super({type:"LineMaterial",uniforms:Zu.clone(ul.line.uniforms),vertexShader:ul.line.vertexShader,fragmentShader:ul.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ff=new Ft,i2=new F,s2=new F,ht=new Ft,pt=new Ft,ko=new Ft,df=new F,uf=new pe,gt=new Am,r2=new F,Ur=new Nt,jr=new Qe,So=new Ft;let Io,dn;function l2(e,t,o){return So.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),So.multiplyScalar(1/So.w),So.x=dn/o.width,So.y=dn/o.height,So.applyMatrix4(e.projectionMatrixInverse),So.multiplyScalar(1/So.w),Math.abs(Math.max(So.x,So.y))}function Iv(e,t){const o=e.matrixWorld,a=e.geometry,n=a.attributes.instanceStart,i=a.attributes.instanceEnd,r=Math.min(a.instanceCount,n.count);for(let s=0,l=r;s<l;s++){gt.start.fromBufferAttribute(n,s),gt.end.fromBufferAttribute(i,s),gt.applyMatrix4(o);const f=new F,c=new F;Io.distanceSqToSegment(gt.start,gt.end,c,f),c.distanceTo(f)<dn*.5&&t.push({point:c,pointOnLine:f,distance:Io.origin.distanceTo(c),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function Dv(e,t,o){const a=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,f=s.attributes.instanceEnd,c=Math.min(s.instanceCount,l.count),u=-t.near;Io.at(1,ko),ko.w=1,ko.applyMatrix4(t.matrixWorldInverse),ko.applyMatrix4(a),ko.multiplyScalar(1/ko.w),ko.x*=i.x/2,ko.y*=i.y/2,ko.z=0,df.copy(ko),uf.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,h=c;d<h;d++){if(ht.fromBufferAttribute(l,d),pt.fromBufferAttribute(f,d),ht.w=1,pt.w=1,ht.applyMatrix4(uf),pt.applyMatrix4(uf),ht.z>u&&pt.z>u)continue;if(ht.z>u){const y=ht.z-pt.z,w=(ht.z-u)/y;ht.lerp(pt,w)}else if(pt.z>u){const y=pt.z-ht.z,w=(pt.z-u)/y;pt.lerp(ht,w)}ht.applyMatrix4(a),pt.applyMatrix4(a),ht.multiplyScalar(1/ht.w),pt.multiplyScalar(1/pt.w),ht.x*=i.x/2,ht.y*=i.y/2,pt.x*=i.x/2,pt.y*=i.y/2,gt.start.copy(ht),gt.start.z=0,gt.end.copy(pt),gt.end.z=0;const p=gt.closestPointToPointParameter(df,!0);gt.at(p,r2);const v=ct.lerp(ht.z,pt.z,p),g=v>=-1&&v<=1,x=df.distanceTo(r2)<dn*.5;if(g&&x){gt.start.fromBufferAttribute(l,d),gt.end.fromBufferAttribute(f,d),gt.start.applyMatrix4(r),gt.end.applyMatrix4(r);const y=new F,w=new F;Io.distanceSqToSegment(gt.start,gt.end,w,y),o.push({point:w,pointOnLine:y,distance:Io.origin.distanceTo(w),object:e,face:null,faceIndex:d,uv:null,uv1:null})}}}class Ev extends re{constructor(t=new Qh,o=new S0({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,a=t.attributes.instanceEnd,n=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)i2.fromBufferAttribute(o,r),s2.fromBufferAttribute(a,r),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+i2.distanceTo(s2);const i=new Ra(n,2,1);return t.setAttribute("instanceDistanceStart",new Re(i,1,0)),t.setAttribute("instanceDistanceEnd",new Re(i,1,1)),this}raycast(t,o){const a=this.material.worldUnits,n=t.camera;if(n===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Io=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;dn=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),jr.copy(s.boundingSphere).applyMatrix4(r);let f;if(a)f=dn*.5;else{const u=Math.max(n.near,jr.distanceToPoint(Io.origin));f=l2(n,u,l.resolution)}if(jr.radius+=f,Io.intersectsSphere(jr)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),Ur.copy(s.boundingBox).applyMatrix4(r);let c;if(a)c=dn*.5;else{const u=Math.max(n.near,Ur.distanceToPoint(Io.origin));c=l2(n,u,l.resolution)}Ur.expandByScalar(c),Io.intersectsBox(Ur)!==!1&&(a?Iv(this,o):Dv(this,n,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(ff),this.material.uniforms.resolution.value.set(ff.z,ff.w))}}class n1 extends Qh{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setPositions(a),this}setColors(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setColors(a),this}setFromPoints(t){const o=t.length-1,a=new Float32Array(6*o);for(let n=0;n<o;n++)a[6*n]=t[n].x,a[6*n+1]=t[n].y,a[6*n+2]=t[n].z||0,a[6*n+3]=t[n+1].x,a[6*n+4]=t[n+1].y,a[6*n+5]=t[n+1].z||0;return super.setPositions(a),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class Fv extends Ev{constructor(t=new n1,o=new S0({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function Rv(e,t=H){const o=[];function a(n,i){o.push(n,t(n,i)+.18,i)}for(let n=0;n<e.length;n++){const[i,r]=e[n];if(!n){a(i,r);continue}const[s,l]=e[n-1],f=Math.ceil(Math.hypot(i-s,r-l)/3);for(let c=1;c<=f;c++)a(s+(i-s)*c/f,l+(r-l)*c/f)}return o}function Uv(e){let t,o;const a=[6,3].map((n,i)=>{const r=new S0({linewidth:n,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new Fv(new n1,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(n,i,r)=>{if(n!==t){if(o&&o.dispose(),t=n,o=null,n){const s=Rv(n.line);s.length>=6&&(o=new n1().setPositions(s),a[1].material.color.set(i))}for(const s of a)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<a.length;s++)a[s].material.linewidth=(s?3:6)*r}}function Jh(e,t,o,a){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(a,o,t).then(()=>{var n;(n=window.requestIdleCallback)==null||n.call(window,()=>{if(!a.parent||a.visible||Vt()||document.hidden)return;const i=e.getRenderTarget(),r=new co(1,1);try{a.visible=!0,e.setRenderTarget(r),e.render(a,o)}finally{a.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}function jv({vertices:e,index:t}){const o=new Ae,a=new Mc(e,10);o.setIndex(new de(t,1));for(const[n,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(n,new Re(a,i,r));return o}function qv(e){const t=new G({uniforms:{daylight:U,waveTime:Ve,...me},side:Ze,vertexShader:`
attribute vec4 fixture;
varying vec4 lamp;
varying vec3 vNormal,world;
void main(){
lamp=fixture;world=position;vNormal=normal;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying vec4 lamp;
varying vec3 vNormal,world;
  ${we}
  ${be}
float link(vec2 p,vec2 a,vec2 b){
vec2 d=b-a;
return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
}
float person(vec2 p,float walk){
float torso=link(p,vec2(0.,.32),vec2(.01,-.13))-.132;
float head=length(p-vec2(.0,.56))-.148;
float arms=link(vec2(abs(p.x),p.y),vec2(.09,.28),vec2(.215+.13*walk,-.07+.06*walk))-.063;
float legs=link(vec2(abs(p.x),p.y),vec2(.056,-.12),vec2(.091+.27*walk,-.65))-.081;
return min(min(torso,head),min(arms,legs));
}
void main(){
vec3 n=normalize(vNormal),eye=cameraPosition-world;
float k=floor(lamp.x+.5),d=length(eye);
float shade=daylight?exposureAt(world,n,1.):0.;
float light=daylight?.59+.54*max(0.,dot(n,sunVector))*shade+.11*n.y:.24+.13*n.y;
vec3 c=k==0.?vec3(.49,.53,.55):k==2.?vec3(.87,.86,.81):k==11.?vec3(.91,.594,.056):vec3(.093,.116,.135);
c*=light;
if(k==0.)c+=.21*shade*pow(max(0.,dot(normalize(eye),reflect(-sunVector,n))),26.);
if(k>=3.&&k<=10.){
if(!gl_FrontFacing)discard;
float t=mod(waveTime-abs(lamp.y),48.);
if(lamp.y<0.)t=mod(t+17.,48.);
float stop=lamp.y<0.?11.:26.;
bool red=t>=stop+3.,amber=(t>=stop&&t<stop+3.)||t>47.,green=t<stop;
bool go=t>=stop+4.&&t<44.;
bool on=k==3.||k==8.?red:k==4.||k==9.?amber:k==5.||k==10.?green:k==6.?!go:go;
vec3 tint=k>=8.?vec3(1.,.959,.86):k==3.||k==6.?vec3(1.,.061,.014):k==4.?vec3(1.,.588,.013):vec3(.025,.96,.548);
vec2 p=lamp.zw;
float near=1.-smoothstep(15.,52.,d);
float icon=1.;
if(k==6.||k==7.)icon=1.-smoothstep(-.063,.063,person(p,k-6.));
if(k==9.)icon=1.-smoothstep(.059,.16,abs(p.y));
if(k==10.)icon=1.-smoothstep(.059,.16,abs(p.x));
if(k==8.){
vec2 q=p*sign(p.y);
icon=1.-smoothstep(.07,.17,abs(length(q-vec2(0.,.306))-.297)+step(.105,q.x)*step(.32,q.y));
}
float grille=.89+.11*cos(54.*p.x)*cos(54.*p.y)*near;
c=vec3(.032,.039,.043)+.064*tint;
if(on)c+=tint*mix(1.,icon,near)*grille*(daylight?1.58:2.49);
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`});let o;return(a,n,i,r,s=!1)=>{const l=Jt(i,495,o==null?void 0:o.visible,50)&&Jt(Math.abs(a-195),528,o==null?void 0:o.visible,55)&&Jt(Math.abs(n-413),390,o==null?void 0:o.visible,40);return(l||s)&&!o&&r&&(o=new re(jv(r),t),o.layers.enable(1),e.add(o)),o&&(o.visible=l),o}}function Wv(e,t,o,a,n,i){const r=1/Math.sqrt(7.839999999999999+n*n),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,f=n*r,c=a.dz,u=a.dx,d=1.76*s,h=i*s,m=.91+.17*a.shape;e[t]=(c*d+u*h*f)*.98,e[t+1]=l*h*.98,e[t+2]=(c*h*f-u*d)*.98,e[t+3]=0,e[t+4]=u*d*f-c*h,e[t+5]=l*d,e[t+6]=u*h+c*d*f,e[t+7]=0,e[t+8]=l*u*m,e[t+9]=-f*m,e[t+10]=l*c*m,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}const Hs=3,Ea={coachCount:{value:0},coachPose:{value:new Float32Array(Hs*4)},coachGrade:{value:new Float32Array(Hs*4)}},ga=[],qr=new Float64Array(Hs);function Vv(e,t,o,a,n,i,r){if(ga.length=0,Ea.coachCount.value=0,i>140)return ga;const s=(r?75:Math.min(75,i*2.7))**2;r&&(a=r.x,n=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let f=(l.x-a)**2+(l.z-n)**2;if(!(f<=s))continue;l===o&&(f=-1);let c=ga.length;for(;c>0&&qr[c-1]>f;)c--;if(c!==Hs){for(let u=Math.min(ga.length,Hs-1);u>c;u--)ga[u]=ga[u-1],qr[u]=qr[u-1];ga[c]=l,qr[c]=f}}return ga}function Bv(e,t,o,a,n,i){const r=4*Ea.coachCount.value++,s=Ea.coachPose.value,l=Ea.coachGrade.value;s[r]=e.x,s[r+1]=e.z,s[r+2]=Math.cos(t),s[r+3]=Math.sin(t),l[r]=i*.5,l[r+1]=o,l[r+2]=Math.tan(a),l[r+3]=Math.tan(n)}const A0=`
uniform int coachCount;
uniform vec4 coachPose[3],coachGrade[3];
float squareFalloff(float x){return 1./(1.+x*x);}


float lampPair(vec3 q, vec3 eye, vec2 slope, float spacing, float polish){
vec2 a=vec2(q.x-spacing,q.z);
vec2 b=vec2(q.x+spacing,q.z);
float f=max(q.z,0.);
float width=.33+f*.188;
float lobe=squareFalloff(a.x/width)+squareFalloff(b.x/width);
float spread=squareFalloff(q.x/(1.56+f*.335));
float dip=smoothstep(.03,1.29,f/max(.32,q.y));
float diffuse=(.135+.865*dip)*(.51*lobe+.29*spread)*squareFalloff(f*.154);
vec3 ray=reflect(-normalize(eye),normalize(vec3(slope.x,1.,slope.y)));
vec3 l=normalize(vec3(-a.x,q.y,a.y));
vec3 r=normalize(vec3(-b.x,q.y,b.y));
float shine=max(dot(l,ray),dot(r,ray));
float highlight=pow(clamp(shine,0.,1.),mix(38.,126.,polish));
return diffuse+highlight*(.115+.42*polish)*squareFalloff(f*.087);
}
vec3 roadResponse(vec3 base,vec3 eye,vec2 slope,float polish,float sun){
vec3 p=cameraPosition-eye;
for(int i=0;i<3;i++){
if(i>=coachCount)break;
vec4 pose=coachPose[i],g=coachGrade[i];
mat2 frame=mat2(pose.z,pose.w,-pose.w,pose.z);
vec2 q=frame*(p.xz-pose.xy);
float halfBody=g.x;
float x=abs(q.x),z=abs(q.y);
if(x>7.||q.y>halfBody+8.||q.y< -halfBody-22.)continue;
bool tram=halfBody>10.;
float h=g.y-q.y*g.z+q.x*g.w-p.y;
float width=tram?1.18:1.266;
vec2 d=vec2(x-width,z-halfBody);
float clearance=length(max(d+vec2(.19,.28),vec2(0.)));
float contact=1.-smoothstep(.0,.92,clearance);
float wheel=tram?abs(mod(q.y+halfBody,halfBody/1.5)-halfBody/3.)-(halfBody/3.-1.98):z-(halfBody-2.54);
float axleDistance=length(vec2((x-width+.055)*1.5,wheel));
float tire=z<halfBody?1.-smoothstep(.12,.57,axleDistance):0.;
float nearBody=max(contact*.77,tire*.94)*(1.-smoothstep(.12,.78,abs(h)));
float shade=0.;
if(daylight){
vec2 shadowReach=frame*vec2(-.72,-.54)*max(.01,3.27+h);
vec2 axis=normalize(vec2(-shadowReach.y,shadowReach.x));
vec2 centre=q-shadowReach*.5;
vec2 bounds=vec2(width,halfBody);
vec2 box=abs(centre)-bounds-abs(shadowReach)*.5;
float edge=max(max(box.x,box.y),abs(dot(centre,axis))-dot(abs(axis),bounds));
shade=(1.-smoothstep(-.095,.135,edge))*sun;
}
base*=mix(vec3(1.),vec3(.53,.606,.719),shade)*(1.-nearBody);
if(daylight)continue;
float front=-q.y-halfBody;
float rear=q.y-halfBody;


if(z<halfBody&&x>width&&x<width+3.4){
float segment=2.*halfBody/(tram?3.:1.);
float span=segment-(tram?.92:.46);
float unit=span/(tram?6.:9.);
float along=mod(q.y+halfBody,segment)-segment*.5;
float windowU=(along+.5*span)/unit;
float spill=smoothstep(.0,.57,x-width)*(1.-smoothstep(.64,3.4,x-width));
spill*=1.-smoothstep(.5*span-.31,.5*span+.22,abs(along));
spill*=.68+.32*smoothstep(.0,.37,abs(fract(windowU+.5)-.5));
base+=vec3(.102,.079,.047)*spill;
}
if(max(front,rear)<-.25)continue;
vec2 localView=frame*eye.xz;
vec2 normal=frame*slope;
float fade=1.-smoothstep(5.,7.,x);
vec3 tint;
float amount;
if(front>-.25){
float height=tram?1.158:.832;
amount=lampPair(vec3(q.x,height+h,front),vec3(localView.x,eye.y,localView.y),normal,tram?.606:1.014,polish);
amount*=smoothstep(-.25,.25,front)*(1.-smoothstep(14.,22.,front));
tint=vec3(.309,.351,.405);
}else{
amount=lampPair(vec3(q.x,.93+h,rear),vec3(localView.x,eye.y,-localView.y),vec2(normal.x,-normal.y),.99,polish);
amount*=smoothstep(-.25,.12,rear)*(1.-smoothstep(.65,7.8,rear));
tint=vec3(.248,.028,.011);
}
float albedo=clamp(dot(base,vec3(.8,2.,.5)),.13,1.06);
base+=tint*amount*fade*(.32+.94*albedo);
}
return base;
}`,e3=`
uniform int coachCount;
uniform vec4 coachPose[3],coachGrade[3];
vec3 passingLight(vec3 p,vec3 n){
vec3 lit=vec3(0.);
for(int i=0;i<3;i++){
if(i>=coachCount)break;
vec4 pose=coachPose[i],g=coachGrade[i];
mat2 frame=mat2(pose.z,pose.w,-pose.w,pose.z);
vec2 q=frame*(p.xz-pose.xy);
float side=abs(q.x);
float dz=abs(q.y)-g.x;
if(side>7.||dz>22.)continue;
float h=p.y-(g.y-q.y*g.z+q.x*g.w);
vec2 normal=frame*n.xz;
if(dz<0.){
float reach=1.-smoothstep(1.48,4.6,side);
float facing=max(.0,-normal.x*sign(q.x)+.26*n.y);
lit+=vec3(.39,.293,.177)*reach*facing*smoothstep(-.2,.95,h)*(1.-smoothstep(2.42,3.8,h));
}else{
bool front=q.y<0.;
bool tram=g.x>10.;
float height=front?(tram?1.158:.832):.93;
float off=side-(front&&tram?.606:1.014);
vec3 toLamp=vec3(-off*sign(q.x),height-h,-sign(q.y)*dz);
float face=max(0.,dot(vec3(normal.x,n.y,normal.y),toLamp)/max(.1,length(toLamp)));
float lobe=off/(.42+dz*.226);
float strength=smoothstep(.0,.48,dz)/(1.+lobe*lobe+.018*dz*dz);
float cut=1.-smoothstep(height+.22,height+.72+.024*dz,h);
float fade=front?1.-smoothstep(14.,22.,dz):1.-smoothstep(1.8,7.8,dz);
lit+=(front?vec3(1.,1.04,1.12):vec3(.42,.046,.017))*face*strength*fade*cut;
}
}
return lit;
}
`,Nv=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function $v(e,t){return(e+48-t)%48}function Ov(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,a,n,i]of Nv){const r=o-e.x,s=a-e.z;if(Math.abs(r)>36||Math.abs(s)>36||$v(t,i)<26)continue;const f=Math.cos(n),c=Math.sin(n);if(f*e.dx+c*e.dz<.86||Math.abs(c*r-f*s)>4.4)continue;const u=r*f+s*c-e.half-.95;if(u<-.45||u>31||u<e.speed*e.speed/10-.45)continue;const d=Math.max(0,u);return e.desired=Math.min(e.desired,Math.sqrt(6*d),1.85*d),!0}return!1}const Gv=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],Hv=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function Xv(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const a=o>0?Hv:Gv;for(let n=1;n<a.length;n++){const[i,r]=a[n-1],[s,l]=a[n];if(e<i||e>s)continue;const f=r+(l-r)*(e-i)/(s-i);if(Math.abs(f-t)<2.12)return f}return t}function Yv(e,t=!0){let o=38127;const a=()=>(o=o*16807%2147483647)/2147483647,n=[];for(const[i,r]of e){let c=function(g){g=Math.max(0,Math.min(f,g));let x=0,y=s-1;for(;y-x>1;){const k=x+y>>1;l[k]>g?y=k:x=k}const w=(g-l[x])/(l[y]-l[x]||1),b=(r[x*2]*(1-w)+r[y*2]*w)*.1,z=(r[x*2+1]*(1-w)+r[y*2+1]*w)*.1;return[b,Xv(b,z,r[y*2]-r[x*2])]};const s=r.length/2,l=new Float32Array(s);for(let g=1;g<s;g++)l[g]=l[g-1]+Math.hypot(r[g*2]-r[g*2-2],r[g*2+1]-r[g*2-1])*.1;const f=l[s-1],u=[];for(let g=0;g<=f+2;g+=2){const[x,y]=c(g-2.2),[w,b]=c(g+2.2),z=Math.hypot(w-x,b-y),[k,S]=c(g);u.push({x:(2*k+x+w)/4,z:(2*S+y+b)/4,dx:(w-x)/z,dz:(b-y)/z})}const d=5.7+i*1.04+a()*.45;for(let g=0;g<u.length;g++){const x=u[Math.max(0,g-2)],y=u[Math.min(u.length-1,g+5)];u[g].speed=d*Math.max(.47,1-1.6*(1-x.dx*y.dx-x.dz*y.dz))}const h=new Float64Array(u.length*5);for(let g=0;g<u.length;g++){const x=u[g];h[g*5]=x.x,h[g*5+1]=x.z,h[g*5+2]=x.speed,h[g*5+3]=x.dx,h[g*5+4]=x.dz}const m=Math.max(1,Math.floor(f/(i>=3?128:172))),p=f/m,v=a();for(let g=0;g<m;g++)n.push({path:t?u:null,samples:h,grade:i,length:f,t:p*(g+v+a()*.35)%f,speed:d,paint:a(),shape:a(),alpha:0,waiting:0,half:2.45,x:-0,z:-0,desired:-0,dx:-0,dz:-0,next:null,shown:!1,braking:!1})}return n}function Kv(e,t,o,a){const n=e.t*.5|0,i=n*5,r=e.t*.5-n,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,f=s[i+4]+(s[i+9]-s[i+4])*r,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function Zv(e,t,o,a){if(e.samples)return Kv(e,t,o,a);const n=Math.floor(e.t/2),i=e.path[n],r=e.path[n+1],s=e.t/2-n;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=i.dx+(r.dx-i.dx)*s,f=i.dz+(r.dz-i.dz)*s,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function i1(e,t,o,a){const n=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+a*e.dz)-e.half-n*t.half-i*r,Math.abs(o*e.dz-a*e.dx)-1.04-i*t.half-n*r,Math.abs(o*t.dx+a*t.dz)-t.half-n*e.half-i*1.04,Math.abs(o*t.dz-a*t.dx)-r-i*e.half-n*1.04)}function Qv(e,t){const o=t.x-e.x,a=t.z-e.z;if(Math.abs(o)>46||Math.abs(a)>46)return;const n=o*e.dx+a*e.dz;if(n<0||n>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+a*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const f=i1(e,t,o,a);if(f<1.6||i1(e,t,o+s*i,a+s*r)<.85){const c=l>.85?Math.max(0,(f-2)*.75+.6*t.speed):Math.max(0,(f-2)*.41);e.desired=Math.min(e.desired,c)}}const mi=new Array(4096),t3=new Uint16Array(mi.length),hf=[],Jv=[];let s1=0;const Ic=(e,t)=>e&63|(t&63)<<6;function c2(e){const t=Ic(Math.floor(e.x/48),Math.floor(e.z/48));mi[t]||(t3[s1++]=t),e.next=mi[t],mi[t]=e}function f2(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=20;for(let i=a-1;i<=a+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=mi[Ic(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,f=s.z-e.z;Math.abs(l)<24&&Math.abs(f)<24&&(n=Math.min(n,i1(e,s,l,f)))}else e!==s&&(s.hsl||s.alpha>.25)&&Qv(e,s);return n}const xl=new Int32Array(4096);let yl=new Int32Array(512);function eg(e){xl.fill(-1),yl.length<e.length&&(yl=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const a=Ic(Math.floor(o.px/48),Math.floor(o.pz/48));yl[t]=xl[a],xl[a]=t}}function tg(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=1/0;for(let i=a-1;i<=a+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=xl[Ic(r,i)];s>=0;s=yl[s]){const l=t[s],f=l.px-e.x,c=l.pz-e.z,u=f*e.dx+c*e.dz;if(u<-e.half-1||u>32)continue;const d=c*e.dx-f*e.dz;if(Math.abs(d)>7||(n=Math.min(n,Math.max(Math.abs(u)-e.half-.32,Math.abs(d)-1.29)),u<0))continue;const h=l.vx||0,m=l.vz||0,p=m*e.dx-h*e.dz,v=Math.max(2,e.speed-h*e.dx-m*e.dz),g=Math.min(2.5,(u+e.half)/v);if(Math.abs(d)>1.48&&Math.sign(d)*(d+g*p)>1.48)continue;const x=Math.max(0,u-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*x),x*1.8)}return n}function og(e,t,o,a,n,i,r,s,l=[]){var m;const f=Math.max(0,Math.min(.1,n)),c=Jv;let u=0,d=0,h=0;for(;s1;)mi[t3[--s1]]=null;s!=null&&s.length&&eg(s);for(const p of i){if(p.mode!=="bus"&&p.mode!=="tram"||(t-p.x)**2+(o-p.z)**2>(a+55)**2)continue;const v=p.angle*Math.PI/180,g=hf[m=u++]??(hf[m]={hsl:!0});g.x=p.x,g.z=p.z,g.dx=Math.sin(v),g.dz=-Math.cos(v),g.speed=p.speed||0,g.half=p.mode==="bus"?6.9:14.5,c2(g)}for(const p of e){if(p.t+=p.speed*f,p.t>=p.length&&(p.t%=p.length),!Zv(p,t,o,(a+30)**2)){p.alpha=0,p.speed=p.desired,p.waiting=0;continue}p.shown=!1,c2(p),c[d++]=p}c.length=d;for(const p of c)f2(p,!1);for(const p of c){const v=s!=null&&s.length?tg(p,s):1/0,g=Ov(p,r)||p.desired<1.1&&(s==null?void 0:s.length)&&v<3,x=p.speed-p.desired>1;p.speed+=Math.max(-5*f,Math.min(2.1*f,p.desired-p.speed)),p.waiting=!g&&p.speed<1.1?p.waiting+f:0,p.waiting>5&&(p.speed=5),p.braking=x||p.speed<1.2;const y=Math.min(f2(p,!0),v*3),w=Math.min(1,p.t/15,(p.length-p.t)/15,(a-Math.hypot(t-p.x,o-p.z))/64,y/1.35,p.waiting>4?0:1);p.alpha=Math.max(0,Math.min(p.alpha+f*2,w)),p.alpha>.01&&(p.shown=!0,l[h++]=p)}for(const p of c)p.next=null;return l.length=h,l}const Wr=180,d2=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]],o3={daylight:U,..._n,...Ea,...me,...k0},wl=new G({uniforms:o3,vertexShader:`
attribute float finish;
attribute vec4 style;
varying vec3 world,norm,pigment,local;
varying float kind,alpha,brake;
varying vec2 idSpin;
void main(){
vec3 p=position;local=position;

float upper=smoothstep(.87,1.4,p.y);
p.z-=upper*style.x*smoothstep(.4,1.25,-p.z)*.49;
p.y+=style.x*upper*.165;
world=(instanceMatrix*vec4(p,1.)).xyz;
norm=mat3(instanceMatrix)*normal;
idSpin=style.xw;
pigment=instanceColor;kind=finish;alpha=style.y;brake=style.z;
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D skyline,registration;
uniform samplerCube streetscape;
uniform vec3 probeEye;
uniform float probeWeight;
varying vec3 world,norm,pigment,local;
varying float kind,alpha,brake;
varying vec2 idSpin;
${we}
${fr}
${e3}
${be}
void main(){
if(alpha<.999&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>alpha)discard;
vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
float sky=clamp(.5+.5*reflect(-view,n).y,0.,1.);
float f=pow(1.-clamp(dot(n,view),0.,1.),4.);
float sun=exposureAt(world,n,1.)*max(0.,dot(n,sunVector));
float shine=pow(max(0.,dot(n,normalize(sunVector+view))),64.)*sun;
vec3 base=kind<.5?pigment:kind>4.5?vec3(.69,.701,.71):vec3(.065,.079,.095);
vec3 c=base*(daylight?vec3(.6,.68,.78)+vec3(.67,.58,.52)*sun:vec3(.354,.357,.4));
float range=length(eye);
float detail=1.-smoothstep(27.,72.,range);
float side=abs(local.x),z=local.z,y=local.y;
if(kind<1.5){
vec3 r=reflect(-view,n);
vec3 env=texture2D(skyline,vec2(atan(r.x,r.z)*.63662,.50+r.y*.51)).rgb;
vec3 delta=world-probeEye;
if(probeWeight>.0&&dot(delta,delta)<2304.){
vec3 q=normalize(r+delta*.033);
float horizontal=1.-smoothstep(.76,1.,abs(q.y)/max(.001,max(abs(q.x),abs(q.z))));
vec4 real=textureCube(streetscape,q);
env=mix(env,real.rgb+env*(1.-real.a),horizontal*probeWeight*(1.-smoothstep(19.,48.,length(delta))));
}
env*=env*(daylight?1.:.265);
if(kind<.5){
c*=.77+.2*smoothstep(.15,.83,y);
c+=env*(.117+.59*f)+shine*.92;
if(side>.80&&y<.927){
float hub=length(vec2(y-.338,abs(z)-1.395));
float gap=min(abs(z+.281),abs(z-.99+.29*(y-.52)));
float seam=1.-smoothstep(.006,.02+range*.00023,gap);
c*=1.-.53*detail*seam;
c*=.25+.75*smoothstep(.354,.375,hub);
c+=.073*detail*(1.-smoothstep(.0,.028,abs(hub-.398)));
c+=.069*detail*(1.-smoothstep(.0,.027,abs(y-.78)));
}
}else{
float rear=1.-smoothstep(-1.5,-1.26,z);
float rim=min(y-.9,1.39-y);
float seal=smoothstep(.016,.043,rim);
float heat=1.-smoothstep(.0,.14,abs(fract(y*28.)-.5));
c=vec3(.043,.061,.084)*(daylight?1.:.4)+env*(.265+.42*f)+shine*.56;
c*=.35+.65*seal;
c+=vec3(.065,.038,.019)*heat*rear*detail;
c+=vec3(.22,.24,.25)*detail*(1.-smoothstep(.0,.012,abs(y-.93)));
}
}
else if(kind>2.5&&kind<3.5)c=vec3(1.,.959,.86)*(daylight?1.:1.38);
else if(kind>3.5&&kind<4.5)c=vec3(.92,.048,.012)*((daylight?.67:1.04)+brake*.65);
if(kind>4.5&&abs(z)>2.17&&y>.38){
vec2 plate=vec2(.5+local.x*sign(z)/.48,.5+(y-(z<0.?.514:.54))/.116);
float row=floor(idSpin.x*32.);
vec3 ink=texture2D(registration,vec2(plate.x,(row+plate.y)/32.)).rgb;
c=mix(c,ink*(daylight?.84:.68),detail);
}
if(side>.927&&y<.69){
vec2 hub=vec2(y-.338,z-(z<0.?-1.4:1.39));
float r=length(hub);
float angle=atan(hub.y,hub.x)-idSpin.y;
float ring=cos(angle*5.);
if(r<.225){
float arched=abs(ring-.38-.51*r);
float spoke=1.-smoothstep(.20,.29,arched);
float metal=max(spoke,step(.197,r));
float lug=1.-smoothstep(.005,.011,length(vec2(r-.043,(1.-ring)*.055)));
float glint=.5+.5*hub.x/.224;
vec3 silver=vec3(.39,.415,.439)+glint*.31+.24*spoke;
vec3 alloy=mix(vec3(.104,.111,.121),silver,metal);
if(r<.06)alloy=mix(silver*.85,vec3(.12),clamp(lug+step(r,.021),0.,1.));
c=mix(vec3(.458,.47,.49),alloy,detail)*(daylight?.91:.32);
}else if(r<.34){
c=vec3(.079,.088,.098)*(daylight?.94:.39)*(1.+.21*sin(r*214.)+.38*hub.x);
}
}
if(!daylight && kind<2.5)c+=(localLamp(world,n,view,1.3)+passingLight(world,n))*(base*.52+.12);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),ag=new G({uniforms:o3,transparent:!0,depthWrite:!1,vertexShader:`
attribute vec4 style;
varying vec2 offset;
varying float fade;
varying vec3 foot;
void main(){
foot=instanceMatrix[3].xyz;fade=style.y;
offset=position.xz;
gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec2 offset;
varying float fade;
varying vec3 foot;
 ${we}
void main(){
float x=abs(offset.x),z=offset.y;
float occlusion=1.-smoothstep(.0,.63,length(max(vec2(x-.83,abs(z)-1.9),vec2(0.))));
if(daylight){
float sun=exposureAt(foot+vec3(0.,1.,0.),vec3(0.,1.,0.),1.);
gl_FragColor=vec4(.036,.054,.077,occlusion*(.46+.25*sun)*fade);
}else{
float reach=z-2.14;
float beam=smoothstep(0.,.39,reach)*(1.-smoothstep(.68,7.,reach))*(1.-smoothstep(.05,.49+max(0.,reach)*.28,abs(x-.6)));
float tail=exp(-length(vec2(x-.61,z+2.25)*vec2(3.2,2.9)));
vec3 tint=vec3(.015,.018,.036)+vec3(.76,.80,.85)*smoothstep(.02,.31,beam)+vec3(.97,.062,.015)*tail;
gl_FragColor=vec4(tint,(occlusion*.74+beam*.34+tail*.35)*fade);
}
}`});async function ng(e){await Promise.resolve();let t;try{return await new Promise((o,a)=>{t=new Worker(new URL("/hsl-3d/assets/traffic.worker-DDof70ZX.js",import.meta.url),{type:"module"}),t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=()=>{a(Error("Traffic worker unavailable"))},e.then(n=>t==null?void 0:t.postMessage(n)).catch(a)})}catch{return Yv(await e,!1)}finally{t==null||t.terminate(),t=void 0}}function ig(e,t,o,a){let n,i,r=!1;const s=ke("/traffic.json").then(u=>u.json()),l=ng(s),f=s.then(async()=>{await dt(32);const u=new ho,d=sg(u,t,i);return r=!0,i=void 0,o.extensions.has("KHR_parallel_shader_compile")&&o.compile(u,a,e),o.initTexture(wl.uniforms.registration.value),{group:u,animate:d}});Promise.all([f,l]).then(async([{group:u,animate:d},h])=>{await dt(32),e.add(u),n=d(h,await s),performance.mark("hsl-traffic",{detail:h.length})}).catch(u=>console.warn("Simulated traffic unavailable",u));const c=(u,d,h,m,p,v,g,x,y,w)=>n==null?void 0:n(u,d,h,m,p,v,g,x,y,w);return c.prepare=u=>{r||(i=u)},c}function sg(e,t,o){wl.uniforms.skyline=t;const a=document.createElement("canvas");a.width=224,a.height=1792;const n=a.getContext("2d");n.textAlign="center";for(let x=0;x<32;x++){const y=x*56;n.fillStyle="#101416",n.fillRect(0,y,224,56),n.fillStyle="#f2f4f3",n.fillRect(2,y+2,220,52),n.fillStyle="#214c99",n.fillRect(2,y+2,23,52),n.fillStyle="white",n.font="bold 11px Arial",n.fillText("FIN",13,y+45),n.fillStyle="#101416",n.font="bold 41px Arial",n.fillText(["SIM","VIS","HSL","MAP"][x%4]+"-"+(101+347*x%893),122,y+43,185)}const i=new Mo(a);i.anisotropy=4,wl.uniforms.registration={value:i};let r=0;function s(x){const y=new Fe((o==null?void 0:o[x?0:1])??Em(x),wl,Wr),w=new Fe(new fo(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),ag,Wr),b=new Wt(new Float32Array(Wr*4),4).setUsage($t);for(const z of[y,w])z.count=0,z.visible=!1,z.frustumCulled=!1,z.geometry.setAttribute("style",b),e.add(z);return y.setColorAt(0,new tt),y.instanceMatrix.setUsage($t),w.instanceMatrix=y.instanceMatrix,{bodies:y,shadows:w,style:b}}const l=s(!0),f=s(!1),c=[l,f],u=_e()?47:76,d=new F,h=new tt,m=new Qe(d,6),p=[];let v,g=!1;return(x,y)=>(w,b,z,k,S,M,A,P,_,L)=>{var Y;const C=k-r;r=k;for(const{bodies:q,shadows:ie}of c)q.count=ie.count=0,q.visible=ie.visible=!1;if(z>=1550||!x.length){v==null||v();return}L&&z>850&&!g&&k>6&&!((Y=navigator.connection)!=null&&Y.saveData)&&(g=!0,Je(async()=>{const{ahead:q}=await import("./traffic-ahead-z2nsPcUs.js");return{ahead:q}},__vite__mapDeps([8,2,1,3])).then(({ahead:q})=>{v=q(y,x)}).catch(()=>{}));const E=Math.min(930,Math.max(600,350+z*.73));let j=0;const N=z>850&&!(A!=null&&A.length)?L||(C>.014&&C<.019?1/60:0):0,J=(v==null?void 0:v(w,b,E,k,N,S,C))??og(x,w,b,E,C,S,k,A,p);for(const q of J){if(j>=Wr)break;const ie=q.x,Mt=q.z;if(P!=null&&P.planes&&ki(P.planes,ie,Mt,.035,6)&&(!_||_.planes&&ki(_.planes,ie,Mt,.035,6)))continue;const Rt=H(ie+1.4*q.dx,Mt+1.4*q.dz),ot=H(ie-1.4*q.dx,Mt-1.4*q.dz);if(d.set(ie,(Rt+ot)/2+.035,Mt),P&&!P.intersectsSphere(m)&&!(_!=null&&_.intersectsSphere(m)))continue;j++;const Ut=H(ie-.88*q.dz,Mt+.88*q.dx),Tn=H(ie+.88*q.dz,Mt-.88*q.dx);q.detailed=Jt(d.distanceTo(M),u,q.detailed,14);const{bodies:ha,style:Ln}=q.detailed?l:f,No=ha.count++;Wv(ha.instanceMatrix.array,No*16,d,q,ot-Rt,Tn-Ut),ha.setColorAt(No,h.setRGB(...d2[Math.floor(q.paint*d2.length)])),Ln.setXYZW(No,q.shape,q.alpha*Math.min(1,(1550-z)/350),+q.braking,q.t/.337%(Math.PI*2))}for(const{bodies:q,shadows:ie,style:Mt}of c)ie.count=q.count,q.count&&(q.visible=ie.visible=!0,yt(Mt,q.count),yt(q.instanceMatrix,q.count),yt(q.instanceColor,q.count));return J}}const bl={shoreImage:{value:null},shoreProject:{value:new pe},shoreStrength:{value:0}},mt=new bc;mt.layers.set(1);mt.layers.enable(2);const Ml=new F,rg=new F,u2=new F,h2=new tt,p2=new Fi,m2=new Fi,v2=new F;let g2,x2,pf,Vr=-1/0,y2=-1/0,w2,b2=!1,ps=0;function lg(){ps=3}function cg(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let a=0;a<5;a++){const n=Ml.set((o-2)*.44,(a-2)*.44,0).unproject(e).sub(e.position).normalize();if(n.y>=-.01)continue;const i=-e.position.y/n.y;if(!(i>t*2.7+60)&&(n.multiplyScalar(i).add(e.position),H(n.x,n.z)<.22))return!0}return!1}function fg(e,t,o,a,n,i,r=!1){const s=bl.shoreStrength,l=_e();if(a>1e3||(l?!r||n<.75:n<.8)){s.value=0;return}const f=o.projectionMatrix.elements,c=g2!==f[0]||x2!==f[5];if((i-y2>160||v2.distanceToSquared(o.position)>2600||Math.abs(m2.dot(o.quaternion))<.998||c)&&(v2.copy(o.position),m2.copy(o.quaternion),g2=f[0],x2=f[5],b2=cg(o,a),y2=i),!b2){s.value=0;return}const u=Math.abs(p2.dot(o.quaternion)),d=!s.value||w2!==U.value||c||u<.996;if(s.value=1-ct.smoothstep(a,640,1e3),l&&!d&&i-Vr<180||!d&&!ps&&i-Vr<550&&(i-Vr<50||u>.99996&&u2.distanceToSquared(o.position)<.02))return;ps&&(ps=l?0:ps-1),Vr=i,w2=U.value,u2.copy(o.position),p2.copy(o.quaternion),pf??(pf=new co(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:kn})),mt.position.copy(o.position),mt.position.y*=-1,mt.up.copy(rg.set(0,1,0).applyQuaternion(o.quaternion)),mt.up.y*=-1,Ml.set(0,0,-1).applyQuaternion(o.quaternion),Ml.y*=-1,mt.lookAt(Ml.add(mt.position)),mt.projectionMatrix.copy(o.projectionMatrix),mt.projectionMatrix.elements[0]*=.9,mt.projectionMatrix.elements[5]*=.9,mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.updateMatrixWorld(),bl.shoreProject.value.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse);const h=t.background,m=e.getRenderTarget(),p=e.getClearAlpha();e.getClearColor(h2);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(pf),e.render(t,mt)}finally{e.setRenderTarget(m),e.setClearColor(h2,p),t.background=h}bl.shoreImage.value=pf.texture}const Zl=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function dg(){const e=[],t=[],o=[],a=[.98,.985,.99],n=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[f,c,u,d]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let h=0;h<10;h++){const m=h*Math.PI/5,p=Math.cos(m);if(e.push(u*Math.sin(m),c+d*p,f),t.push(...s<3?r:s>=6&&s<=8&&p>.3?n:a,0),s){const v=s*10+h,g=s*10+(h+1)%10;o.push(v-10,v,g,v-10,g,g-10)}}s++}for(const f of[-1,1])for(const[c,u,d,h]of[[.035,-.084,.105,n],[.2,-.068,.129,n],[.34,-.109,.096,n],[.51,-.053,.099,n],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,a],[.71,.151,.154,i]]){const m=e.length/3;for(let p=0;p<3;p++)if(e.push(f*c,[.019,.032,.009][p],[u,u*.64+d*.36,d][p]),t.push(...p===2&&h===n?a:h,1),c>.035&&p){const v=m+p;o.push(v-4,v-3,v,v-4,v,v-1)}}const l=new Ae;return l.setAttribute("position",new xe(e,3)),l.setAttribute("feather",new xe(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function ug(){const e=dg();e.setAttribute("bend",new Wt(new Float32Array(Zl.length*4),4).setUsage($t));const t=new G({side:Ze,transparent:!0,forceSinglePass:!0,vertexShader:`
attribute vec4 feather;
attribute vec4 bend;
varying vec3 p, tint, smoothN;
varying vec4 local;
void main() {
vec3 q = position;
if(feather.w > .5) {
float arm = max(0., abs(q.x)-.035);
vec2 offset = min(.305, arm)*bend.xy + max(0.,arm-.305)*bend.zw;
q.xy = vec2(sign(q.x)*(.035+offset.x), q.y+offset.y);
}
local = vec4(position,feather.w);
smoothN = mat3(instanceMatrix)*normal;
tint = feather.rgb;
vec4 world = instanceMatrix*vec4(q,1.);
p = world.xyz-cameraPosition;
gl_Position = projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
varying vec3 p, tint, smoothN;
varying vec4 local;
void main(){
vec3 n = normalize(cross(dFdx(p),dFdy(p)));
vec3 base = tint;
float eye = distance(local.yz,vec2(.055,-.214));
float aa = max(.0001,fwidth(eye));
if(local.w < .5){
n = normalize(smoothN);
float pupil = 1.-smoothstep(.004-aa*.5,.004+aa*.5,eye);
base = mix(base,vec3(.06,.046,.025),pupil*step(.02,abs(local.x)));
}else{

float vane = abs(local.x)*32.-max(0.,abs(local.x)-.35)*local.z*34.;
float lines = .5+.5*cos(vane*6.283);
base *= 1.-.13*lines*lines*smoothstep(-.02,.105,local.z)
*(1.-smoothstep(5.,22.,length(p)));
}
float sun = max(0.,dot(n,${h0}));
vec3 c = base*(vec3(.62,.68,.77)+sun*vec3(.47,.40,.31));
float d = length(p);
gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
}`}),o=new Fe(e,t,Zl.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage($t),o.frustumCulled=!1,o}function hg(e){const t=new Mi,o=new Qe(t.position,.8),a=new pe,n=new to;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!U.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let f=0,c=!1;for(let u=0;u<Zl.length;u++){const d=Zl[u];if((l.x-d[0])**2+(l.z-d[1])**2>390**2)continue;const[h,m,p,v,g,x,y]=d,w=2*x/(v+g),b=w*s+y,z=.53*s+u*1.4,k=Math.cos(b),S=Math.sin(b);if(t.position.set(h+v*k,p+1.25*Math.sin(z),m+g*S),t.position.distanceToSquared(l)>286**2||(c||(n.setFromProjectionMatrix(a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),c=!0),!n.intersectsSphere(o)))continue;i||(i=ug(),e.add(i));const M=-v*w*S,A=g*w*k,P=Math.sqrt(M*M+A*A);t.rotation.set(Math.atan2(.6625*Math.cos(z),P),Math.atan2(-M,-A),-Math.atan(v*g*w**3/(9.81*P)),"YXZ"),t.updateMatrix(),i.setMatrixAt(f,t.matrix);const _=s*(21+u*.31)+y,L=ct.smoothstep(Math.sin(z*1.6),.48,.95),C=.19+L*.59*Math.sin(_),E=-.16+L*.85*Math.sin(_-.65);i.geometry.attributes.bend.setXYZW(f++,Math.cos(C),Math.sin(C),Math.cos(E),Math.sin(E))}f&&(i.visible=!0,i.count=f,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const pg=new G({uniforms:{daylight:U,...me},side:Ze,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
varying vec2 grain;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
grain=uv;
kind=finish;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
    ${be}
    ${we}
flat varying float kind;
varying vec3 p;
varying vec2 grain;
float joint(float u,float w){
float a=max(.001,fwidth(u));
return (1.-smoothstep(w-.5*a,w+.5*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.15,.83,a));
}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 light=daylight?vec3(.62,.69,.79)+vec3(.62,.52,.41)*sun:
vec3(.32,.43,.57)+vec3(.29,.145,.045)*max(0.,n.y);
vec3 c=vec3(.23,.245,.253);
if(kind<.5){
float row=grain.y*2.35;
float u=grain.x*.76;
float a=joint(row,.028);
float b=mix(joint(u,.014),joint(u+.5,.014),mod(floor(row),2.));
c=vec3(.49,.456,.427)*(1.-.33*max(a,b));
c+=.038*cos(grain.x*5.+p.y*2.)*cos(grain.x*1.6);
}else if(kind<1.5){
c=vec3(.64,.62,.57)*(1.-.28*joint(grain.x*.66,.011));
}else if(kind<2.5||kind>10.){
if(!daylight&&kind>10.){
float spacing=(kind-10.)*.1;
vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
}
c=vec3(.562,.487,.397)*(1.-.48*joint(grain.x*5.7,.045));
c+=.052*cos(grain.x*17.+grain.y*.12)*(1.-smoothstep(.04,.31,fwidth(grain.x)));
}else if(kind<3.5)c=vec3(.245,.224,.205);
else if(kind<4.5)c=vec3(.124,.139,.151);
else if(kind<5.5)c=vec3(.905,.59,.126);
else if(kind<6.5)c=vec3(1.,.232,.057);
else c=vec3(.93,.93,.84);
c*=light*mix(vec3(.32,.445,.419),vec3(1.),smoothstep(-.05,.48,p.y));
if(kind>7.5&&kind<8.5&&!daylight)c=vec3(1.,.823,.53);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});function mg(e,t){const{xyz:o,uv:a,finish:n,index:i,bounds:[r,s,l,f]}=t,c=new Ae;c.setAttribute("position",new de(o,3)),c.setAttribute("uv",new de(a,2)),c.setAttribute("finish",new de(n,1)),c.setIndex(new de(i,1)),c.boundingSphere=new Qe(new F(r,s,l),f);const u=new re(c,pg);u.layers.enable(1);const d=new zc;d.position.copy(c.boundingSphere.center),u.position.copy(d.position).multiplyScalar(-1),d.addLevel(u,0),d.addLevel(new ho,f+(t.detail?320:1700),.08),e.add(d)}async function vg(e){const t=new Worker(new URL("/hsl-3d/assets/harbor.worker-BLBttyE6.js",import.meta.url),{type:"module"});try{const o=mv();return await new Promise((a,n)=>{t.onmessage=({data:i})=>a(i),t.onerror=t.onmessageerror=n,t.postMessage({bytes:e,heights:o},[o.buffer])})}finally{t.terminate()}}async function gg(e){try{const t=await ke("/harbor.json");if(!t.ok)throw Error(t.status);const[o]=await Promise.all([t.arrayBuffer(),M0()]);let a;try{a=await vg(o)}catch{const{harborMeshes:i}=await Je(async()=>{const{harborMeshes:r}=await import("./harbor-meshes-DtSdG28Y.js");return{harborMeshes:r}},__vite__mapDeps([9,10,2,1,3]));a=i(JSON.parse(new TextDecoder().decode(o)),H)}let n=performance.now();for(const i of a)i&&mg(e,i),!(performance.now()-n<3)&&(await new Promise(requestAnimationFrame),n=performance.now());Ua(),performance.mark("hsl-harbor",{detail:Array.isArray(a)?"worker":"fallback"})}catch(t){console.warn("Harbour unavailable",t)}}function Ql(e){return{attendance:e.attendance,size:e.size,skin:e.skin,hair:e.hair,coat:e.coat,choice:e.choice,x:e.x??-0,z:e.z??-0,yaw:e.yaw??-0,length:e.length??-0,start:e.start??-0,speed:e.speed??-0,offset:e.offset??-0,route:e.route,duration:e.duration??-0,seated:!!e.seated,market:!!e.market,seller:!!e.seller,locked:!!e.locked,riding:!1,crosses:!1,detailed:!1,fine:!1,shelters:void 0,next:null,grip:e.grip,angles:new Float32Array(6),time:void 0,dt:-0,distance:-0,dx:e.dx??-0,dz:e.dz??-0,vx:-0,vz:-0,ax:e.ax??-0,az:e.az??-0,px:e.px??-0,pz:e.pz??-0,lastX:-0,lastZ:-0,lastAx:-0,lastAz:-0,avoidX:-0,avoidZ:-0,y:e.y??-0,ground:e.ground,raise:e.raise??-0,dir:e.dir??-0,lean:-0,walk:-0,lift:-0,phase:e.phase??-0}}const a3=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,a,n,i,r,s])=>{const l=Math.hypot(a-t,n-o);return{id:e,x:t,z:o,d:l,u:(a-t)/l,v:(n-o)/l,r:i/2,h:r,lit:s}});function zl(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function kl(e,t,o){if(t<0||t>e.d){const a=t<0?-10:e.d+10,n=o(...zl(e,a))+.04;return e.h-.42+(n-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function X7(e,t,o,a){const{d:n,r:i,lit:r}=o,s=(c,u,d)=>{const[h,m]=zl(o,c,u);return[h,kl(o,c,a)+d,m]};function l(c,u,d,h,m,p,v,g){const x=s(u,h,v),y=s(d,h,v),w=s(d,m,v),b=s(u,m,v),z=s(u,h,p),k=s(d,h,p),S=s(d,m,p),M=s(u,m,p),A=r&&g===2&&u>=0&&d<=n?10+Math.round(100*n/f):g;c.quad(x,y,w,b,A,u,d,m-h),c.quad(z,M,S,k,3),c.quad(x,z,k,y,g===2?3:g),c.quad(w,S,M,b,g===2?3:g),c.quad(x,b,M,z,g),c.quad(y,k,S,w,g)}const f=Math.ceil(n/4)*2;for(const[c,u]of[[-10,0],[0,n/2],[n/2,n],[n,n+10]]){l(e,c,u,-i,i,-.23,0,2);for(const d of[-1,1]){const h=d*(i-.14);l(e,c,u,h-.12,h+.12,-.56,-.21,3),l(e,c,u,h-.11,h+.11,0,.135,3),l(e,c,u,h-.068,h+.068,1.08,1.18,3);for(const m of[.4,.64,.88])l(t,c,u,h-.024,h+.024,m,m+.04,4);if(c<0||u>n)for(let m=1;m<=5;m++){const p=c<0?-m*2:n+m*2;l(t,p-.045,p+.045,h-.045,h+.045,.13,1.08,4)}}}for(let c=0;c<=f;c++){const u=c*n/f;for(const d of[-1,1]){const h=d*(i-.14);l(t,u-.052,u+.052,h-.052,h+.052,.125,1.08,4),(c===0||c===f||c%5===0)&&e.post(zl(o,u,h*.87),0,[[.23,-.5],[.23,kl(o,u,a)-.47,3]])}if((c===0||c===f||c%5===0)&&l(e,u-.22,u+.22,-i,i,-.8,-.52,3),r&&c%10===5){const d=i-.14;t.post(zl(o,u,d),kl(o,u,a),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}function n3(e,t=!1){return a3.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
vec2 axis=vec2(${o.u},${o.v});
vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
}`).join(`
`)}function xg(e,t,o){(e<2167.5||e>2700.5||t<2767.5||t>3296.5)&&gv(e,t,o)||(o[0]=Gi(e,t),o[1]=Gi(e+.5,t)-Gi(e-.5,t),o[2]=Gi(e,t+.5)-Gi(e,t-.5))}function Gi(e,t){const o=H(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const a of a3){const n=(e-a.x)*a.u+(t-a.z)*a.v;if(n>=-10&&n<=a.d+10&&Math.abs((t-a.z)*a.u-(e-a.x)*a.v)<=a.r)return Math.max(o,kl(a,n,H))}return o}const ms=new Map,r1=[],i3=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function yg(e,t){ms.clear(),r1.length=0;for(const[,,o,a,n,,,i,r]of e){if(!(a&2))continue;const s=Math.cos(o),l=Math.sin(o),f={x:i,z:r,c:s,s:l};for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++){const g=i3(i,r)+p+v*65536;ms.has(g)||ms.set(g,[]),ms.get(g).push(f)}if(!(a&4))continue;let c=127;for(const p of n)c=(c*173+p.charCodeAt(0))%2147483647;const u=c;let d=0;const h=()=>(c=c*16807%2147483647)/2147483647,m=h();if(!(m>.49&&n!=="H2044"))for(const p of m<.095?[-.194,1.008]:[.121+h()*.687]){const v=i+p*s-.174*l,g=r+p*l+.174*s,x=Ql({attendance:Xl(u+d++),seated:!0,locked:!0,dx:0,dz:0,px:v,pz:g,ax:v,az:g,raise:0,ground:0,y:t(i,r)+.074,dir:Math.PI-o,phase:h(),size:.908+h()*.13,skin:Math.sqrt(h()),hair:h(),choice:h()});r1.push(x)}}}function wg(e,t,o,a,n,i,r=1){for(const s of r1)s.attendance>=r||(s.ax-a)**2+(s.az-n)**2>i*i||(s.distance=(s.ax-o.x)**2+(s.az-o.z)**2+(s.y-o.y)**2,s.coat=t[Math.floor(s.choice*t.length)],e.push(s))}function bg(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const a=o?-.268:.096,n=-Math.acos((t-.078-.411*Math.cos(a))/.441),i=o*3;e.angles[i]=n,e.angles[i+1]=a-n,e.angles[i+2]=-a}}function Mg(e){const t=ms.get(i3(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:a,c:n,s:i}of t){const r=e.ax-o,s=e.az-a;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,f=r*e.dz-s*e.dx,c=Math.abs(e.dx*n+e.dz*i),u=Math.abs(e.dz*n-e.dx*i),d=2.1*c+.71*u+.4,m=2.1*u+.71*c+.42-Math.abs(f);if(m<=0)continue;const p=Math.max(0,Math.min(1,1-(Math.abs(l)-d)/(2.3+m*1.35))),v=(f<-1e-4?-1:1)*m*p*p*(3-2*p);e.ax+=e.dz*v,e.az-=e.dx*v}e.dt||(e.px=e.ax,e.pz=e.az)}}function zg(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:a,s:n}of e.shelters){const i=(e.px-t)*a+(e.pz-o)*n,r=(e.pz-o)*a-(e.px-t)*n,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*a,e.pz+=Math.sign(i)*s*n):(e.px-=Math.sign(r||1)*l*n,e.pz+=Math.sign(r||1)*l*a))}}const kg=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),li={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:kg}};let M2=!1;function s3(){if(M2||typeof document>"u")return;M2=!0;const e=_e();for(const[t,o,a]of[["/commuters.webp",li.faceSheet,li.faceReady],["/outerwear.webp",li.fabricSheet,li.fabricReady]])ke(t).then(n=>{if(!n.ok)throw Error(n.statusText);return n.blob()}).then(n=>fa(n,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async n=>{const i=new eo(n);i.flipY=!1,i.anisotropy=4,await dt(),i.needsUpdate=!0,o.value=i,a.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const Sg=`


float id=min(15.,floor(gait.z*16.));
float timer=shoes.w*(.51+.27*gait.z)+gait.w*21.31;
float blink=1.-smoothstep(.007,.045,abs(fract(timer)-.5));
identity=vec2(id,blink);
if(faceReady){
if(id<8.)hair*=vec3(.39,.412,.45);
if(id==11.||id==13.||id==15.)hair=mix(hair,vec3(.388,.375,.354),.79);
if(id==12.||id==14.)hair=mix(hair,vec3(.484,.346,.229),.38);
if(id==9.||id==1.||id==2.||id==11.)haircut=min(.68,haircut);
if(id==10.||id==8.||id==14.||id==5.)haircut=haircut<.23?haircut:max(haircut,.78);
if(kind>=11.&&kind<=14.&&position.z>.06){
gl_Position=vec4(2.,2.,2.,1.);return;
}
}
`,l1=`
uniform sampler2D faceSheet;
uniform bool faceReady;
uniform vec4 landmarks[16];
vec3 complexion(vec3 coord,vec3 base,vec2 person){
vec4 reg=landmarks[int(person.x)];
vec2 centre=vec2(mod(person.x,4.),floor(person.x/4.))+.5;
float x=coord.x;
float y=coord.y;
float dx=abs(x);
float lift=y-1.665;
float skinMask=smoothstep(.024,.068,coord.z)*smoothstep(1.548,1.58,y)*(1.-smoothstep(1.703,1.724,y));
skinMask*=1.-smoothstep(.057,.078,dx);

float vertical=lift+.44*max(0.,1.60-y);
float eye=1.-smoothstep(.010,.021,abs(dx-.032));
float lid=person.y*eye*(1.-smoothstep(.004,.012,abs(lift)));
vertical-=.14*eye*lift*(1.-smoothstep(.005,.016,abs(lift)));
vertical+=.008*lid;
vec2 source=reg.xy+vec2(x*reg.z/.064,-vertical*(reg.w-reg.y)/.061);
vec2 uv=clamp(source/1254.,(centre-.474)*.25,(centre+.474)*.25);
vec3 texel=texture2D(faceSheet,uv).rgb;
float crease=(1.-smoothstep(.0007,.002+fwidth(y),abs(lift+.0025)))*lid;
texel*=1.-crease*.63;
texel=mix(vec3(dot(texel,vec3(.25,.60,.15))),texel,.89);
texel*=1.-.087*smoothstep(1.686,1.718,y);
texel+=eye*(1.-person.y)*exp(-abs(lift)*178.)*vec3(.043,.045,.047);
return mix(base,texel,skinMask);
}
`,dr=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}],P0=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),r3={value:0};function l3(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const a of dr){const n=e-a.x,i=t-a.z,r=Math.cos(a.yaw),s=Math.sin(a.yaw),l=Math.abs(-n*s-i*r-4.85)-4.85,f=Math.abs(r*n-s*i)-a.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,f))+Math.min(0,Math.max(l,f)))}return o}function Ag(e,t,o=0){return l3(e,t)<=o}function c3(e,t){const o=Math.max(0,Math.min(1,(2.5-l3(e,t))/1.48));return 4.93*o*o*(3-2*o)}let Hi;function Pg(){if(Hi)return Hi;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,a]of dr.entries()){const n=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,n,1024,128),t.fillStyle="#cf1525",t.fillRect(0,n,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,n+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,n+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,n+43,288),t.fillStyle="#10549b",t.fillRect(0,n+75,65,53),t.fillRect(957,n+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(a.code,17,n+105),t.fillText(a.code,973,n+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,n+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,a]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const n=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(n,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(a,n-28,i+27,98)}return Hi=new Mo(e),Hi.anisotropy=4,Hi}function _g(e,t,o){for(const[a,n]of dr.entries())o[a].forEach((i,r)=>{const s=r===1,l=new G({uniforms:{daylight:U,...me,treadPhase:r3,...P0[n.code==="K"?0:1],signs:{value:Pg()}},transparent:s,depthWrite:!s,side:s?Ze:Pm,vertexShader:`
uniform float treadPhase;
attribute vec4 paint;
varying vec4 tint;
varying vec3 P,N,local,toEye;
varying vec2 plate;
void main(){
plate=uv;tint=paint;
local=position;
if(paint.a==5.||paint.a==6.){
float shift=treadPhase*(paint.a==5.?-1.:1.);
float stepIndex=round((-position.z-1.61)/.38);
local.zy-=vec2(.38,.19)*shift;
local.z=clamp(local.z,-9.38,-1.622);
float j=clamp(stepIndex+shift,0.,20.);
local.y=position.y+stepIndex*.19-.0025+.069-j*(3.863/20.);
}
P=(modelMatrix*vec4(local,1.)).xyz;
toEye=(cameraPosition-P)*mat3(modelMatrix);
N=mat3(modelMatrix)*normal;
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:`
uniform sampler2D signs;
uniform vec4 riders[5];
uniform vec3 coats[5];
uniform int occupants;
uniform bool daylight;
varying vec4 tint;
varying vec3 P,N,local,toEye;
varying vec2 plate;
    ${be}
    ${we}
void main(){
vec3 eye=cameraPosition-P,V=normalize(eye);
vec3 n=gl_FrontFacing?N:-N;
float sun=max(dot(n,sunVector),0.)*exposureAt(P,n,1.);
float under=smoothstep(.03,1.3,-local.z)*(1.-smoothstep(2.75,3.,local.y));
float lamps=(.87+.13*cos((local.z+.65)*5.37))*under;
vec3 light=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.4):vec3(.27,.34,.49);
light+=vec3(1.,.79,.52)*lamps*(daylight?.21:.73);
float depth=mix(.33,1.,smoothstep(-3.9,.35,local.y));
float tunnel=smoothstep(8.,11.,-local.z);
depth+=tunnel*(.38+.17*cos((local.z+10.)*3.59));
light=mix(light,vec3(.94,.82,.68),tunnel);
vec3 c=tint.rgb*light*depth;
float alpha=1.;
float detail=1.-smoothstep(16.,65.,length(eye));
if(tint.a>8.5){
vec2 q=2.*plate-1.;
float radius=length(q);
float mark=tint.a>9.5?max(abs(q.x)-.56,abs(q.y)-.145):min(max(abs(q.y-.31+abs(q.x)),abs(q.x)-.34),max(abs(q.x),abs(q.y+.05)-.45))-.107;
vec3 led=tint.a>9.5?vec3(1.,.04,.012):vec3(.014,.964,.509);
c=mix(vec3(.085,.091,.088),led,(1.-smoothstep(.76,.92,radius))*.29);
c+=led*(1.-smoothstep(.0,.11,mark));
}else if(tint.a>7.5){
float grooves=local.x*97.;
float ridges=cos(grooves*6.283)*(1.-smoothstep(.2,.8,fwidth(grooves)));
float panel=abs(fract(local.x*3.)-.5);
float seam=1.-smoothstep(.004,.016+fwidth(panel),panel);
c*=.81+detail*(.106*ridges-.24*seam);
c+=vec3(.12,.107,.081)*smoothstep(.35,.5,abs(plate.y-.5));
}else if(tint.a>6.5)c=texture2D(signs,plate).rgb*(local.z < -8.?.79:(daylight?.95:1.04));
else if(tint.a>4.5){
float groove=local.x*97.;
float rib=cos(groove*6.283)*(1.-smoothstep(.2,.8,fwidth(groove)));
c*=.93+.18*rib;
c+=vec3(.22,.203,.174)*smoothstep(.445,.499,abs(plate.x-.5))*depth;
c*=N.y>.9?1.18:.57;
if(N.y>.9){
float width=clamp(.5*fwidth(plate.y),.012,.35);
float nose=smoothstep(.932-width,.932+width,plate.y);
c=mix(c,vec3(.97,.684,.111)*depth,nose*detail);
}
}else if(tint.a>3.5){
vec3 r=reflect(-V,n);
float sky=smoothstep(.03,.39,r.y);
float edge=pow(1.-clamp(dot(n,V),0.,1.),4.);
c=mix(c,horizonColor(r),.22+.47*sky);
alpha=.24+.28*sky+.44*edge;
}else if(tint.a>1.5){
vec2 st=(abs(n.y)>.5?local.xz:vec2(local.x+local.z,local.y))*vec2(1.05,2.4);
vec2 fw=max(fwidth(st),vec2(.001));
vec2 joint=1.-smoothstep(vec2(0.),fw+.006,abs(fract(st+.5)-.5));
float noise=fract(52.982*fract(dot(floor(st*149.),vec2(.06711,.00584))));
c*=1.+(noise-.5)*.16*(1.-smoothstep(.004,.012,max(fw.x,fw.y)));
if(tint.a<2.5)c*=1.-.24*max(joint.x,joint.y)*detail;
else {


float runoff=sin(local.x*123.+sin(local.z*.71))*sin(local.x*53.);
float oxidation=sin(local.z*1.63+local.x*2.7)*sin(local.z*2.66-local.x*1.82);
c*=.95+(.063*runoff+.057*oxidation+.043*cos(local.x*13.))*detail;
c+=vec3(.017,.039,.028)*oxidation*detail;
}
}else if(tint.a>.5)c=tint.rgb*1.35;
else{
float spec=pow(max(0.,dot(n,normalize(V+sunVector))),52.);
c+=sun*spec*.47;
if(tint.r>.25&&local.y<1.17){
float rail=local.y-.5*local.z;
float strip=exp(-11.*abs(rail-1.51))+exp(-21.*abs(rail-1.03));
c+=(vec3(.37,.349,.307)*strip+.14*pow(abs(n.y),3.))*depth;
}
c+=vec3(.27,.19,.12)*lamps*pow(abs(dot(n,V)),8.)*depth;
if(abs(tint.r-.28)<.001 && abs(n.x)<.1 && local.z< -1.6 && local.z> -9.3 && local.y<1.){
float seam=abs(fract(local.z*.76)-.5);
c*=1.-.26*detail*(1.-smoothstep(.001,.008+fwidth(seam),seam));

vec2 slope=toEye.yz/max(.015,abs(toEye.x));
for(int i=0;i<5;i++){
if(i>=occupants)break;
vec4 r=riders[i];
float dx=r.x-local.x;
if(dx*toEye.x<=0.||abs(dx)>1.65)continue;
vec2 uv=(local.yz-r.yz-abs(dx)*slope)/r.w;
float body=length(vec2(uv.x-clamp(uv.x,.18,1.42),uv.y));
float head=length(uv-vec2(1.66,0.));
float shape=min(body-.17,head-.12);
float blur=.12+abs(dx)*.19;
vec3 coat=mix(vec3(.128,.15,.18),coats[i],smoothstep(.77,1.,uv.x));
c=mix(c,coat*depth,.56*(1.-smoothstep(-blur,blur,shape))*detail);
}
}
}
gl_FragColor=vec4(airlight(eye,c),alpha);
}`});l.forceSinglePass=!0;const f=new re(i,l);f.rotation.y=n.yaw,f.position.set(n.x,t(n.x,n.z)+.01,n.z),s||f.layers.enable(1),e.group.add(f),e.concourse.push(f)})}const[ro,Cg]=dr,Xn=216,Xs=.76,ks=20,Sl=e=>Math.max(0,Math.min(1,e));function Do(e){const t=Sl(e);return t*t*(3-2*t)}const Na=(e,t,o)=>new F(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),Jl=1.61,z2=9.21;function _0(e,t){return t?.995:e===ro?-.995:1.835}function C0(e){return H(e.x,e.z)+.01}function f3(e){const t=_0(e,!1),o=e===ro?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],a=new Ku([Na(e,t,Jl),Na(e,t,.15),Na(e,t,-3.3),...o.map(([n,i])=>new F(n,0,i)),Na(ro,.995,-6.8),Na(ro,.995,-3.6),Na(ro,.995,.15),Na(ro,.995,Jl)]);return a.arcLengthDivisions=512,{path:a,length:a.getLength(),p:e}}const Tg=f3(ro),Lg=f3(Cg),ec=new F,tc=new F,It=new F;function Ig(e){return Array.from({length:Xn/12},(t,o)=>{const a=o*7%18;return Ql({attendance:Xl(o),route:o%2?Lg:Tg,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*a,skin:.38+.033*a,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],grip:new Float32Array(4)})})}function c1(e,t){const a=Math.min(.82,e);return .5*e+(t-.5)*(e-a+a*a/(2*.82))}function Dg(e,t){const{path:o,length:a,p:n}=e.route,i=e.duration*Xs,r=(a-.41)/(i-.82),s=i-t,l=t<i/2?c1(t,r):a-c1(s,r),f=Math.min(l,a-l),c=l<a/2?n:ro,u=Jl-f;o.getPointAt(Sl(l/a),It),o.getPointAt(Sl((l-.05)/a),ec),o.getPointAt(Sl((l+.05)/a),tc);const d=-Math.sign(_0(c,l>a/2))*.435*(1-Do(f/1.26));It.x+=d*Math.cos(c.yaw),It.z-=d*Math.sin(c.yaw);const h=.05*e.size*(1-Do(Math.min(t,s)/.76)),m=l>a/2?-1:1;It.x-=m*h*Math.sin(c.yaw),It.z-=m*h*Math.cos(c.yaw);const p=Do((f-1.6)/.49),v=C0(c)+.03+.039*Do((u-1.06)/.15);e.y=v+(H(It.x,It.z)-v)*p,e.walk=Do(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=f<3.3,e.ground=p,e.riding=!1,e.raise=0}function k2(e,t,o,a){const n=o?a:ks-a,i=Jl+.38*n,r=_0(t,o),s=.069-3.863*Math.min(20,n)/20;e.riding=n<=ks,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=C0(t)+s;let l=i;const f=-Math.sign(r)*.435;let c=r+f,u=t.yaw+(o?Math.PI:0);if(!e.riding){const p=(n-ks)*Xs,v=t===ro?11.55:14.15,g=c1(p,1.21),x=Do((g+z2-v-1.92)/1.52);if(c=(r+f*(1-Do(g/1.55)))*(1-x),l=z2+g,l>v+3.46)return!1;u+=Math.atan2(Math.sign(r)*x*1.35,1),e.walk=Do(p/.78),e.phase=(1+(o?g:-g)/(1.27*e.size)%1)%1}if(e.riding){const p=t===ro?1:-1,v=o?.085:.146,g=-.978+.055+(5.508-i-(o?1:-1)*(v-.05*e.size))*.5;e.grip[0]=p*Do((n-.25)/1.47)*Do((19.92-n)/1.47),e.grip[1]=p*((t===ro?.846:.876)-.435)/e.size,e.grip[2]=(g+.034-s)/e.size,e.grip[3]=v/e.size}const d=Math.sin(u),h=Math.cos(u),m=.05*e.size*(1-e.walk);return It.set(t.x+c*Math.cos(t.yaw)-l*Math.sin(t.yaw)-d*m,0,t.z-c*Math.sin(t.yaw)-l*Math.cos(t.yaw)-h*m),ec.copy(It),tc.set(It.x+d,0,It.z+h),e.raise=e.y-H(It.x,It.z),!0}function Eg(e,t){e.grip[0]=0;let a=((t/Xs-e.offset)%Xn+Xn)%Xn;a>Xn/3&&(a-=Xn);const n=a+e.duration+ks;if(a>=0){if(!k2(e,ro,!0,a))return!1}else if(n<=ks){if(!k2(e,e.route.p,!1,n))return!1}else Dg(e,(a+e.duration)*Xs);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(tc.x-ec.x,tc.z-ec.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=It.x,e.az=It.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function Fg(e){if(!e.riding)return;const t=e.px<140?0:1,o=dr[t],a=P0[t],n=a.occupants.value;if(n>=5)return;a.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),f=a.riders.value;f[4*n]=i*s-r*l,f[4*n+1]=e.y-C0(o),f[4*n+2]=i*l+r*s,f[4*n+3]=e.size,a.coats.value.set(e.coat,n*3)}function Rg(e){for(const t of P0)t.occupants.value=0;r3.value=e/Xs%1}const Br=.441,Xi=.411,Bn=.53,oc=1.27,Ug=Math.PI*2,d3=e=>Math.max(0,Math.min(1,e));function Ca(e){const t=d3(e);return t*t*(3-2*t)}function jg(e){const t=e.phase%1,o=e.walk,n=-.008-.046*(.5+.5*Math.cos(Ug*2*(t-.022)))*o;e.lift=n;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,f;if(r<=Bn)s=(Bn*.5-r)*oc,f=-.175*(1-Ca(r/.115))+.43*Ca((r-.395)/.135),l=0;else{const g=(r-Bn)/(1-Bn);s=oc*(Ca(g)-g*(1-Bn)-Bn/2),f=.43+.29*Math.sin(Math.PI*g)-.605*Ca(g/.86),l=.075*Math.sin(Math.PI*g)**2}s*=o,f*=o;const c=f>0?.2:-.099,u=.078*Math.cos(f)+.018+c*Math.sin(f)+l*o,d=.948+n-u,h=s*s+d*d,m=Math.acos(Math.max(-1,Math.min(1,(h-Br*Br-Xi*Xi)/(2*Br*Xi)))),p=-Math.atan2(s,d)-Math.atan2(Xi*Math.sin(m),Br+Xi*Math.cos(m)),v=i*3;e.angles[v]=p,e.angles[v+1]=m,e.angles[v+2]=f-m-p}}function qg(e,t){const o=(e.start+t*e.speed)%(e.length*2),a=o<e.length?1:-1,n=Math.min(o,e.length*2-o),i=Math.min(n,e.length-n),r=n+(n<e.length*.5?-1:1)*i*(1-d3(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(a<0?Math.PI:0)+a*(r>e.length*.5?1:-1)*(1-Ca(i/.83))*Math.PI*.5,e.walk=Ca(i/.68),e.vx=a*e.dx*e.speed,e.vz=a*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(oc*e.size)%1),e.avoidX=e.avoidZ=0}const Nr=new Array(256*256).fill(null),S2=[],A2=(e,t)=>e&255|(t&255)<<8;function Wg(e,t,o,a){const n=e.vx-t.vx,i=e.vz-t.vz,r=-(o*n+a*i)/(n*n+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*n,f=a+s*i,c=l*l+f*f;if(c>.96*.96)return;const u=Math.sqrt(c),d=Math.sqrt(n*n+i*i),h=d>.08?1/d:0,m=l*i-f*n<-.015?-1:1,p=h?i*h*m:e.dz,v=h?-n*h*m:-e.dx,g=.52*(.96-u)*(1-Ca((r-.4)/.76))*(r<0?1-Ca(-r/.64):1);e.locked&&t.locked||(e.avoidX+=p*g,e.avoidZ+=v*g,t.avoidX-=p*g,t.avoidZ-=v*g)}function Vg(e,t){const o=e.px-t.px,a=e.pz-t.pz,n=.337*(e.size+t.size),i=o*o+a*a;if(i>=n*n||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(n-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,f=(r>1e-4?a/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=f),t.locked||(t.px-=l,t.pz-=f)}const mf=[],vf=[];function u3(e){e.seated?bg(e):jg(e)}function Bg(e,t=!0){let o=0,a=0;for(const n of e){const i=Math.floor(n.ax/4),r=Math.floor(n.az/4),s=A2(i,r);for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++)for(let c=Nr[A2(i+f,r+l)];c;c=c.next){const u=n.ax-c.ax,d=n.az-c.az;Math.abs(u)>3.8||Math.abs(d)>3.8||Math.abs(n.raise-c.raise)>.38||(Wg(n,c,u,d),Math.abs(u)<2.5&&Math.abs(d)<2.5&&(mf[a]=n,vf[a++]=c))}n.next=Nr[s],n.next||(S2[o++]=s),Nr[s]=n}for(let n=0;n<o;n++)Nr[S2[n]]=null;for(const n of e){const i=n.dt?1-Math.exp(-n.dt*6.4):1,r=n.avoidX*n.avoidX+n.avoidZ*n.avoidZ,s=r>.75*.75?.75/Math.sqrt(r):1;n.lastX=n.px,n.lastZ=n.pz,n.locked||(n.px=n.ax+(n.px-(n.lastAx??n.ax))*(1-i)+n.avoidX*i*s,n.pz=n.az+(n.pz-(n.lastAz??n.az))*(1-i)+n.avoidZ*i*s),n.lastAx=n.ax,n.lastAz=n.az}for(let n=0;n<4;n++)for(let i=0;i<a;i++)Vg(mf[i],vf[i]);mf.fill(null,0,a),vf.fill(null,0,a);for(const n of e){if(n.next=null,n.shelters&&zg(n),n.dt&&!n.locked){const i=n.px-n.lastX,r=n.pz-n.lastZ,s=Math.sqrt(i*i+r*r);n.route||(n.phase=(n.phase+Math.min(s,2*n.dt)/(oc*n.size))%1);const l=Math.atan2(i,r)-n.dir,f=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(l),Math.cos(l))));n.lean+=(f*n.walk-n.lean)*(1-Math.exp(-n.dt*7))}else n.lean=0;t&&u3(n)}}const Ss=460,ci=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],h3={value:new Ft},p3=`
uniform vec4 crowdExtent;
float pedestrianCoverage(vec2 pos){
return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
}`,m3={crowdExtent:h3,daylight:U,..._n,...Ea,...me},Ng=new G({uniforms:{...m3,...li},vertexShader:`
uniform bool faceReady,fabricReady;
attribute vec3 origin,axisScale,coatTint;
attribute vec2 joint;
attribute vec4 gait,legs,shoes,grip;
attribute vec2 grade;
varying vec3 cloth;
flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
varying vec3 pigment,wPos,N;
void bend(inout vec3 p,inout vec3 n,float y,float a){
float c=cos(a),s=sin(a);
mat2 rot=mat2(c,s,-s,c);
p.y-=y;p.yz=rot*p.yz;p.y+=y;
n.yz=rot*n.yz;
}

vec3 aimDown(vec3 v,vec3 axis){
vec3 k=vec3(-axis.z,0.,axis.x);
return v+cross(k,v)+cross(k,cross(k,v))/max(.001,1.-axis.y);
}
void main(){

vec3 toBody=cameraPosition-origin;
toBody.y-=clamp(toBody.y,0.,1.9);
eyeCoverage=smoothstep(1.42,2.24,length(toBody));
vec3 p=position,n=normal;
float kind=joint.x;
float stride=cos(gait.x-.22)*joint.y*gait.y;
cloth=position;
vec3 jacket=coatTint;
vec3 skin=mix(vec3(.39,.248,.18),vec3(.894,.691,.545),gait.z);
vec3 hair=mix(vec3(.123,.092,.057),vec3(.67,.512,.329),gait.w*gait.w);
float style=fract(gait.z*33.33+gait.w*3.1);
garment=vec2(kind,style);
bool seated=shoes.z<-.18;waiting=seated?1.:0.;
bool checking=fract(21.79*gait.z+8.78*gait.w)<(seated?.59:.195);
bool device=kind==40.||kind==41.;
float haircut=fract(4.79*gait.z+17.26*gait.w);
   ${Sg}
float bulk=.84+.217*fract(17.23*gait.w+7.61*gait.z);
p.x*=kind==1.||kind==2.||(kind>=11.&&kind<=17.)?.98+.07*style:bulk;
pigment=jacket;
if(kind==0.){
if(!seated)p.y-=smoothstep(.59,.62,style)*.158*(1.-smoothstep(.87,1.19,p.y));
pigment*=.88+.12*smoothstep(.88,1.18,p.y);
}
if(kind==10.){
float wrap=fract(6.52*gait.z+gait.w*3.1);
pigment=mix(jacket*.55,vec3(.57,.48,.34),step(.74,gait.w));
if(wrap<.43){
p.y=1.489+(p.y-1.477)*.69;
p.xz*=.88;
pigment=mix(jacket,vec3(.156,.158,.18),.34);
}else{
pigment=mix(pigment,vec3(.418,.377,.342),.21);
}
p.y-=(wrap<.43?.012:.036)*fract(5.2*gait.w);
}
   ${Rm}
if(kind==9.)pigment=skin;
if(device){
if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
}
   ${Um}


if(kind==0.||kind==22.||kind==32.){
float drape=1.-smoothstep(.72,1.04,p.y);
float reach=max(0.,.99-p.y);
float lead=mix(-legs.z,-legs.x,smoothstep(-.095,.095,p.x));
p.z+=reach*lead*.88;
p.z*=1.+.21*drape;
p.x*=1.+.12*drape;
}
if(kind>=4.&&kind<=6.){
pigment=mix(vec3(.09,.11,.146),vec3(.205,.27,.325),gait.w);
vec2 angles=joint.y>0.?legs.xy:legs.zw;
if(kind==4.){
float top=smoothstep(.57,.84,p.y);
p.z*=1.-.16*top;
p.x*=1.-.09*top;
}
if(kind==6.){
pigment=style<.35?vec3(.44,.45,.43):vec3(.103,.091,.084);
bend(p,n,.096,joint.y>0.?shoes.x:shoes.y);
}
if(kind>4.)bend(p,n,.507,angles.y);
bend(p,n,.948,angles.x);
}else{
if(checking&&joint.y>0.&&((kind>=7.&&kind<=9.)||device)){
float forearm=clamp((1.16-position.y)/.32,0.,1.);
p.x-=forearm*.111;
if(kind>7.)bend(p,n,1.16,-1.86+.018*stride);
bend(p,n,1.42,-.082+.041*stride);
}else if(kind>=7.&&kind<=9.){
if(seated)p.x-=joint.y*.138*clamp((1.36-position.y)/.5,0.,1.);
if(kind>7.)bend(p,n,1.16,seated?-.72:-.31+.12*stride);
bend(p,n,1.42,seated?-.29:.257*stride+.13);
if(!seated)p.x+=joint.y*.047*clamp((1.45-position.y)*2.5,0.,1.);
}


if(grip.x*joint.y>0. && kind>=7. && kind<=9. && !(checking&&joint.y>0.)){
vec3 shoulder=vec3(.209*bulk*joint.y,1.42,0.);
vec3 wrist=grip.yzw;
vec3 axis=normalize(wrist-shoulder);
float span=length(wrist-shoulder);
vec3 pole=vec3(joint.y*.22,0.,-1.);
vec3 outDir=normalize(pole-axis*dot(axis,pole));
float along=(span*span+.26*.26-.32*.32)/max(.01,2.*span);
vec3 elbow=shoulder+along*axis+sqrt(max(.0,.26*.26-along*along))*outDir;
vec3 bone=kind==7.?normalize(elbow-shoulder):normalize(wrist-elbow);
vec3 src=vec3(position.x*bulk,position.yz);
vec3 anchor=kind==7.?shoulder:vec3(joint.y*.213*bulk,1.16,0.);
vec3 posed=(kind==7.?shoulder:elbow)+aimDown(src-anchor,bone);
if(kind==9.)posed=wrist+aimDown(src-vec3(joint.y*.213*bulk,.84,.019),bone);
p=mix(p,posed,abs(grip.x));
n=mix(n,aimDown(normal,bone),abs(grip.x));
}
bool face=kind==1.||kind==2.||(kind>=11.&&kind<=17.);
if(face&&checking)bend(p,n,1.535,.32);
else if(face)bend(p,n,1.535,(.076+.067*sin(shoes.w*1.35+gait.w*54.))*(1.-gait.y));
float glance=checking?-.17:.195*sin(shoes.w+gait.w*21.);
if(face){
float jaw=smoothstep(1.5,1.58,position.y);
p.y-=.008*jaw;
}
float turn=face?glance : -.078*cos(gait.x)*gait.y;
turn*=smoothstep(.97,1.44,position.y);
mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
p.xz=rot*p.xz;n.xz=rot*n.xz;
float idle=1.-gait.y;
float breath=sin(shoes.w*2.15+gait.z*37.);
float weight=idle*(.032*sin(gait.z*61.)+.008*breath);
float free=1.-abs(grip.x)*step(.1,grip.x*joint.y);
p.y+=idle*.004*breath*smoothstep(1.,1.4,p.y)*free;
p.x+=weight*smoothstep(.86,1.54,p.y)*free;
bend(p,n,.948,(.044+.026*gait.w+.016*idle*breath)*free);
}
p.y+=shoes.z;
p.x+=.018*sin(gait.x)*gait.y*smoothstep(.15,.83,position.y);


p.y-=.018;
mat3 basis=mat3(axisScale.x,0.,-axisScale.y,0.,axisScale.z,0.,axisScale.y,0.,axisScale.x);
wPos=basis*p+origin;
wPos.y+=dot(grade,wPos.xz-origin.xz)*(1.-smoothstep(.15,.83,p.y));
N=basis*n;
gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);
}`,fragmentShader:`
varying vec3 pigment,wPos,N;
 ${l1}
 ${Fm}
varying vec3 cloth;
flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
uniform bool daylight;
 ${we}
 ${fr}
${e3}
 ${be}
 ${p3}
void main(){
float coverage=pedestrianCoverage(wPos.xz)*eyeCoverage;
if(coverage<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>=coverage)discard;
vec3 n=normalize(N);
float sun=exposureAt(wPos,n,1.)*max(dot(n,sunVector),0.);
vec3 key=daylight?vec3(.67,.752,.86)+sun*vec3(.71,.61,.43):vec3(.44,.397,.38)+n.y*.18;
vec3 dye=pigment;
vec3 eye=cameraPosition-wPos;
if(dot(eye,eye)<2704.){
float fabric=garment.x;
float h=cloth.y;
float x=abs(cloth.x);
float aa=max(.001,fwidth(cloth.x));
if(faceReady&&fabric==1.&&h>1.54&&cloth.z>.029){
dye=complexion(cloth,dye,identity);
}
if(fabricReady && (fabric==0.||fabric==7.||fabric==8.||fabric==26.||fabric==25.)){
dye=outerwear(cloth,dye,fabric,garment.y,n,normalize(eye),length(eye));
}
if(fabric==0.){
float opening=1.-smoothstep(.004,.006+aa,x);
dye*=1.-(fabricReady?.17:.67)*opening*step(.082,cloth.z);
float hem=abs(h-.90);
dye*=.83+.17*smoothstep(.002,.011+aa,hem);
float fold=sin(39.*h+cloth.x*13.+sin(24.*cloth.z));
dye*=1.+.065*fold*(1.-smoothstep(1.05,1.38,h));
dye*=.79+.21*smoothstep(.04,.165,1.498-h+abs(cloth.x)*.39);
}
if(!fabricReady&&garment.y<.27&&(fabric==0.||fabric==7.||fabric==8.)){
float rib=h*10.+cloth.x*cloth.x*1.93;
float quilt=abs(fract(rib)-.5);
float focus=1.-smoothstep(.15,.83,fwidth(rib));
float stitch=1.-smoothstep(.0,.056+fwidth(rib)*.35,quilt);
dye*=1.+focus*(.087*sin(6.283*quilt)-.31*stitch);
}
if(fabric==17.){
dye+=.275*pow(max(0.,dot(n,normalize(vec3(.46,.79,.43)+normalize(eye)))),21.);
}
if(fabric==2.||fabric==15.){

float angle=atan(cloth.x,cloth.z-.022);
float part=sin(identity.x*3.74)*.51;
float flow=angle+part*smoothstep(1.63,1.79,h)+.057*sin(13.*angle+h*23.);
flow+=.038*cos(angle*8.-h*77.+identity.x);
float stripe=flow*14.;
float aa=max(.001,fwidth(stripe));
float locks=.071*cos(stripe)+.065*sin(stripe*2.7+.51);
locks+=.048*sin(4.5*stripe+cos(stripe*2.2));
dye*=1.+locks*(1.-smoothstep(.42,1.8,aa));
dye*=1.+.117*sin(stripe*8.)*(1.-smoothstep(.06,.32,aa));
float sheen=pow(max(0.,dot(n,normalize(vec3(.33,.67,.2)+normalize(eye)))),14.);
dye+=vec3(.091,.081,.069)*sheen;
}
if(fabric==3.||fabric==20.||fabric==27.){
float a=atan(cloth.x,cloth.z-.05);
float weave=sin(h*534.+sin(71.*a))*cos(a*115.);
float focus=1.-smoothstep(.0012,.006,fwidth(h));
dye*=.94+focus*.13*weave+.035*sin(a*37.+h*31.);
dye+=vec3(.076,.079,.086)*pow(1.-clamp(dot(n,normalize(eye)),0.,1.),2.);
}
if(fabric==10.||fabric==16.){
float knit=atan(cloth.x,cloth.z)*14.+sin(49.*h)*.12;
float weft=sin(h*460.+sin(knit)*1.7);
dye*=.91+.11*sin(92.*h+cloth.x*39.)+.095*weft*(1.-smoothstep(.004,.012,fwidth(h)));
dye*=1.+.118*cos(knit*6.283)*(1.-smoothstep(.22,.96,fwidth(knit)));
}
if(fabric==4.||fabric==5.||fabric==8.){
float jointY=fabric==8.?1.14:.51;
float bunch=exp(-abs(jointY-h)*10.)+.65*exp(-abs(h-.17)*17.);
dye*=1.+.15*bunch*sin(h*96.+x*21.+cloth.z*28.)*(1.-smoothstep(.016,.052,fwidth(h)));
}
if(fabric==6.)dye=mix(vec3(.48,.45,.399),dye,smoothstep(.032,.047,h));
if(fabric==3.)dye*=.64+.36*smoothstep(.004,.079,abs(h-1.128));
float rim=1.-max(0.,dot(n,normalize(eye)));
key+=.134*rim*rim*max(.0,n.y+.3);
}
if(!daylight){
key+=localLamp(wPos,n,normalize(eye),.12)+passingLight(wPos,n);
if(wPos.x>232.&&wPos.x<278.&&wPos.z>722.&&wPos.z<736.){
float z=wPos.z-727.2268+(wPos.x-234.878)*.04933;
float bounce=smoothstep(-3.,.0,z)*(1.-smoothstep(.0,7.,z));
key+=vec3(.69,.46,.263)*bounce*max(.0,.32-.61*n.z+.24*n.y);
}
if(waiting>.5){
key+=vec3(.47,.523,.547)*(.58+.42*n.y)*smoothstep(.24,1.71,cloth.y);
if(garment.x==1.)key+=vec3(.164,.209,.248)*max(0.,-n.y);
}

vec2 local=mat2(.9985,.054,-.054,.9985)*(wPos.xz-vec2(140.5,395.5));
float pool=(1.-smoothstep(27.,36.,abs(local.x)))*exp(-.235*abs(local.y-3.));
key+=vec3(.92,.62,.345)*pool*(.56+.42*n.y-.31*n.z);
}
if(wPos.x>99.&&wPos.x<184.&&wPos.z>390.&&wPos.z<405.){
vec2 delta=wPos.xz-vec2(140.5,395.5);
vec2 q=mat2(.99854,.05397,-.05397,.99854)*delta;
float d=34.5-abs(q.x);
float lit=smoothstep(-3.,.5,d)*(1.-smoothstep(2.,3.45,abs(q.y-1.8)))*(1.-smoothstep(16.,21.,d));
key=mix(key,vec3(1.06,.852,.647)*(.76+.26*n.y+.09*cos(d*5.37)),lit);
}
if(garment.x==1.){
vec3 fill=daylight?vec3(.154,.122,.106):vec3(.162,.143,.126);
key+=fill*(1.-smoothstep(.68,1.33,key.g))*smoothstep(1.51,1.59,cloth.y);
}
if(garment.x==41.)key=vec3(1.);
gl_FragColor=vec4(airlight(eye,dye*key*(.91+.18*n.y)),1.);
}`}),$g=new G({uniforms:m3,transparent:!0,depthWrite:!1,side:Ze,vertexShader:`
attribute vec4 legs;
attribute vec3 origin,axisScale,pavement;
varying vec2 offset;
flat varying vec3 foot;
flat varying vec4 knees,ankles,soles;
flat varying vec2 weight;
flat varying vec2 forward;
flat varying float size;
void main(){
foot=origin;
forward=axisScale.yx;
size=length(forward);
vec2 sun=vec2(-.72,-.54)*size;
vec2 side=vec2(axisScale.x,-axisScale.y)*.091;
vec2 hip=sun*(.948+pavement.z);
knees.xy=hip+side-.441*(forward*sin(legs.x)+sun*cos(legs.x));
knees.zw=hip-side-.441*(forward*sin(legs.z)+sun*cos(legs.z));
ankles.xy=knees.xy-.411*(forward*sin(legs.x+legs.y)+sun*cos(legs.x+legs.y));
ankles.zw=knees.zw-.411*(forward*sin(legs.z+legs.w)+sun*cos(legs.z+legs.w));
vec2 thighAngle=legs.xz;
vec2 shinAngle=legs.xz+legs.yw;
vec2 elevation=vec2(.948+pavement.z)-.441*cos(thighAngle)-.411*cos(shinAngle);


soles=ankles-vec4(sun*elevation.x,sun*elevation.y);
weight=1.-smoothstep(vec2(.104),vec2(.174),elevation);
offset=position.xz;
vec3 surface=foot+position;
surface.y+=dot(offset,pavement.xy);
gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec2 offset;
flat varying vec3 foot;
flat varying vec4 knees,ankles,soles;
flat varying vec2 weight;
flat varying vec2 forward;
flat varying float size;
 ${we}
 ${p3}
float capsule(vec2 a,vec2 b,float radius,float blur){
vec2 ab=b-a;
float t=clamp(dot(offset-a,ab)/max(.00001,dot(ab,ab)),0.,1.);
return 1.-smoothstep(radius*size-blur,radius*size+blur,length(offset-a-ab*t));
}
void main(){


if(!daylight){
float reach=.235*size+.057;
vec2 lo=min(vec2(-.541),min(soles.xy,soles.zw)-reach);
vec2 hi=max(vec2(.541),max(soles.xy,soles.zw)+reach);
if(any(lessThan(offset,lo))||any(greaterThan(offset,hi))){
gl_FragColor=vec4(0.);
return;
}
}
vec2 d=vec2(-.72,-.54)*size;
float ao=.28*(1.-smoothstep(.0,.54,length(offset)));
float contact=max(weight.x*capsule(soles.xy-.062*forward,soles.xy+.146*forward,.089,.056),
weight.y*capsule(soles.zw-.062*forward,soles.zw+.146*forward,.089,.056));
float shadow=0.;
if(daylight){
float light=exposureAt(foot+vec3(0.,1.,0.),vec3(0.,1.,0.),1.);
float upper=max(capsule(.85*d,1.39*d,.239,.088),capsule(1.47*d,1.68*d,.128,.083));
float lower=max(capsule(.93*d,knees.xy,.116,.06),capsule(.93*d,knees.zw,.116,.06));
lower=max(lower,max(capsule(knees.xy,ankles.xy,.082,.041),capsule(knees.zw,ankles.zw,.082,.041)));
shadow=.45*max(upper,lower)*light;
}
vec3 toBody=cameraPosition-foot;
toBody.y-=clamp(toBody.y,0.,1.9);
gl_FragColor=vec4(.023,.037,.058,max(ao+.63*contact,shadow)*pedestrianCoverage(foot.xz)*smoothstep(1.42,2.24,length(toBody)));
}`}),T0=64;let wo,Yt,uo,xo,L0,I0,P2=!1;function Og(e){if(Yt||!wo)return;const t=new An;for(const o of["position","normal","joint"])t.setAttribute(o,wo.geometry.attributes[o]);t.setIndex(new de(e,1)),Yt=f1(t,T0),I0.push(Yt),L0.add(Yt)}function Gg(){P2||typeof document>"u"||(P2=!0,fetch(new URL("/hsl-3d/assets/walker-mid-CwY6FHjW.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>{const t=new Uint16Array(e);t.length&&t.length%3===0&&t.every(o=>o<wo.geometry.attributes.position.count)&&Og(t)}).catch(()=>{}))}const v3={origin:3,axisScale:3,legs:4},Hg={...v3,grade:2,coatTint:3,gait:4,shoes:4,grip:4},Xg={...v3,pavement:3};class g3 extends re{constructor(t,o,a,n){const i=t.isInstancedBufferGeometry?t:new An;if(i!==t){i.setIndex(t.index);for(const[f,c]of Object.entries(t.attributes))i.setAttribute(f,c);i.boundingSphere=t.boundingSphere}super(i,o);const r=Object.values(n).reduce((f,c)=>f+c,0),s=this.stream=new Ra(new Float32Array(a*r),r).setUsage($t);let l=0;for(const[f,c]of Object.entries(n))i.setAttribute(f,new Re(s,c,l)),l+=c;this.range={start:0,count:0},this.frustumCulled=this.visible=!1,this.count=0}get count(){return this.geometry.instanceCount}set count(t){this.geometry.instanceCount=t}upload(){if(this.visible=this.count>0,!this.visible)return;const t=this.stream;this.range.count=this.count*t.stride,t.updateRanges[0]=this.range,t.needsUpdate=!0}}function f1(e,t){return new g3(e,Ng,t,Hg)}function d1(e,t){wo=f1(e,T0),uo=f1(t,Ss),xo=new g3(new fo(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),$g,Ss,Xg),I0=[uo,wo,xo],L0.add(uo,wo,xo)}const gf=new F,ac=new Map;function Yg(e,t=!1){return L0=e,t||d1(Nl(!0),Nl()),(o,a)=>(uo||d1(o,a),[xo,uo])}function x3(e,t,o){if(!t){ac.delete(e);return}ac.set(e,o??u1(e,t))}function u1(e,t){let o=997+(e.x+26)*263+(e.y+23)*151;const a=()=>(o=o*16807%2147483647)/2147483647,n=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+Jd.length*6);l.set(t),l.set(Jd.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[f,c,u,d,h,m]=t.subarray(l,l+6),p=Math.hypot(u-f,d-c),v=Math.atan2(u-f,d-c),g=Math.floor(p*h/24+a());for(let x=0;x<g;x++)n.push(Ql({attendance:Xl(i+n.length),market:l>=r,x:f+e.x*1216,z:c+e.y*1216,dx:(u-f)/p,dz:(d-c)/p,yaw:v,length:p,raise:m,start:a()*2*p,speed:.88+a()*.72,offset:(a()-.5)*(l>=r?.65:h>2?2.54:.85),size:.856+a()*.198,skin:Math.sqrt(a()),hair:a(),coat:ci[Math.floor(a()*ci.length)]}))}if(s){for(const l of n)l.market||(l.crosses=Mv(l));for(const l of Gs)a()<.18||n.push(Ql({attendance:Xl(i+n.length),market:!0,seller:!0,locked:!0,dx:0,dz:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:a(),size:.88+a()*.17,skin:Math.sqrt(a()),hair:a(),coat:ci[Math.floor(a()*ci.length)]}))}return n}function Kg(e,t){return e.distance<t.distance?-1:e.distance>t.distance?1:0}const xt=[],Al=[];let As=0,Ps=0,_s=0;function Zg(){uo&&(wo.count=As,uo.count=_s,Yt&&(Yt.count=Ps,Yt.visible=Ps>0),xo.count=As+Ps+_s,uo.visible=_s>0,wo.visible=As>0,xo.visible=xo.count>0)}const vi=new Qe(new F,4);function Qg(e,t,o,a,n,i,r){for(const s of e){if(s.attendance>=r||Math.abs(s.x-t)>a+s.length||Math.abs(s.z-o)>a+s.length||(U.value?s.crosses:s.market))continue;s.seller?(s.dir=s.yaw+.38*Math.sin(n*.93+s.phase*42),s.avoidX=s.avoidZ=0):(qg(s,n),s.market||Mg(s));const l=s.ax-t,f=s.az-o;if(l*l+f*f>a*a){s.time=void 0;continue}s.distance=(s.ax-i.x)**2+(s.az-i.z)**2,xt.push(s)}}function Jg(e,t,o,a,n,i,r,s){if(As=Ps=_s=0,Al.length=0,xt.length=0,!uo){if(o>=540||!ac.size)return xt;d1(Nl(!0),Nl())}if(o<540&&(i??(i=Nh()),Rg(a)),o<540){const l=Math.min(455,Math.max(245,o*1.65+60));h3.value.set(e,t,l,1-ct.smoothstep(o,420,540));for(const[f,c]of ac)if(!(Math.hypot((f.x+.5)*1216-e,(f.y+.5)*1216-t)>l+870)){if(f.concourse&&Math.abs(e-140)<l+65&&Math.abs(t-399)<l+14){f.riders??(f.riders=Ig(ci));for(const u of f.riders)u.attendance>=i||Eg(u,a)&&((u.ax-e)**2+(u.az-t)**2>l*l||(u.distance=(u.ax-n.x)**2+(u.az-n.z)**2,xt.push(u)))}Qg(c,e,t,l,a,n,i)}if(wg(xt,ci,n,e,t,l,i),o<175&&xt.some(f=>f.distance<72**2)&&(s3(),Gg()),xt.sort(Kg),xt.length>Ss){for(let f=Ss;f<xt.length;f++)xt[f].time=void 0;xt.length=Ss}Bg(xt,!1)}return ex(a,n,r,s),xt}const $r=new Float64Array(3);function ex(e,t,o,a){let n=0,i=0,r=0,s=0;for(let l=0;l<xt.length+Al.length;l++){const f=l<xt.length,c=f?xt[l]:Al[l-xt.length];c.market&&!c.seller&&Yh(c.px,c.pz)&&(c.px=c.ax,c.pz=c.az);const u=c.px,d=c.pz;f&&c.riding&&Fg(c);const h=c.ground??1;if(f&&h===1&&(o!=null&&o.planes)&&ki(o.planes,u,d,c.raise,4)&&(!a||a.planes&&ki(a.planes,u,d,c.raise,4)))continue;h&&xg(u,d,$r);const m=h===1?$r[0]+c.raise:c.y;if(f&&o&&(vi.center.set(u,m+1,d),!o.intersectsSphere(vi))){a!=null&&a.intersectsSphere(vi)&&Al.push(c);continue}u3(c),gf.set(u,m+.002,d);const p=c.dir+c.lean,v=Math.cos(p)*c.size,g=Math.sin(p)*c.size,x=t.distanceTo(gf),y=i+r<T0&&Jt(x,52,c.detailed,7);c.detailed=y,c.fine=y&&Jt(x,25,c.fine,5);const w=y&&Yt&&!c.fine,b=w?Yt:y?wo:uo,z=w?r++:y?i++:s++,k=b.stream.array,S=z*b.stream.stride,M=xo.stream.array,A=n*xo.stream.stride,P=c.angles;k[S]=M[A]=u,k[S+1]=M[A+1]=gf.y,k[S+2]=M[A+2]=d,k[S+3]=M[A+3]=v,k[S+4]=M[A+4]=g,k[S+5]=M[A+5]=c.size,k[S+6]=M[A+6]=P[0],k[S+7]=M[A+7]=P[1],k[S+8]=M[A+8]=P[3],k[S+9]=M[A+9]=P[4],k[S+10]=M[A+10]=h?$r[1]*h:0,k[S+11]=M[A+11]=h?$r[2]*h:0,k[S+21]=M[A+12]=c.lift,k[S+12]=c.coat[0],k[S+13]=c.coat[1],k[S+14]=c.coat[2],k[S+15]=c.phase*Math.PI*2,k[S+16]=c.walk,k[S+17]=c.skin,k[S+18]=c.hair,k[S+19]=P[2],k[S+20]=P[5],k[S+22]=e*.76;const _=c.grip;k[S+23]=(_==null?void 0:_[0])??0,k[S+24]=(_==null?void 0:_[1])??0,k[S+25]=(_==null?void 0:_[2])??0,k[S+26]=(_==null?void 0:_[3])??0,f&&(As=i,Ps=r,_s=s),n++}uo.count=s,wo.count=i,Yt&&(Yt.count=r),xo.count=n;for(const l of I0)l.upload();a&&(Or(wo,a),Yt&&Or(Yt,a),Or(uo,a),Or(xo,a))}function Or(e,t){const{array:o,stride:a}=e.stream;for(;e.count&&(vi.center.fromArray(o,(e.count-1)*a),vi.center.y+=1,!t.intersectsSphere(vi));)e.count--;e.visible=e.count>0}const h1=new po(new Uint8Array([128,128,128,255]),1,1);h1.needsUpdate=!0;const D0={slabMap:{value:h1},asphaltMap:{value:h1}};let _2=!1;function tx(e){if(_2||e>540)return;_2=!0;const t=_e();for(const[o,a]of Object.entries(D0)){const n="/paving/"+o.replace("Map",t?"-512":"")+".webp";da(n,!0,i=>{i.wrapS=i.wrapT=Uo,a.value=i},t?2:8)}}const E0=`
uniform sampler2D slabMap,asphaltMap;


vec3 aggregate(sampler2D source,vec2 uv,vec2 dx,vec2 dy) {
vec3 packRGB=textureGrad(source,uv,dx,dy).rgb;
float luma=dot(packRGB,vec3(.299,.587,.114));
return vec3(luma-.502,(packRGB.rb-luma)*vec2(1.34,-1.34));
}

float scoreLine(float d,float w,float pixel) {
float f=max(.0001,pixel);
return clamp((w+.5*f-abs(d))/f,0.,min(1.,2.*w/f));
}
vec3 flagstone(vec2 uv,vec2 dx,vec2 dy,vec3 base,vec2 sunXZ,out vec2 slope){


float sampleID=floor(textureLod(grain,(floor(uv)+.5)/256.,0.).r*35.999);
vec2 slab=vec2(mod(sampleID,6.),floor(sampleID/6.));
vec3 scan=aggregate(slabMap,(slab+fract(uv))/6.,dx/6.,dy/6.);
vec2 footprint=max(abs(dx)+abs(dy),vec2(.0001));
vec2 joint=fract(uv+.5)-.5;
float near=1.-smoothstep(.15,.83,max(footprint.x,footprint.y));
float grout=max(scoreLine(joint.x,.006,footprint.x),scoreLine(joint.y,.006,footprint.y));
vec2 bevel=vec2(scoreLine(abs(joint.x)-.011,.005,footprint.x),scoreLine(abs(joint.y)-.011,.005,footprint.y));
float block=sampleID/35.-.5;
slope=scan.yz-.38*sign(joint)*bevel*near;
float rake=daylight?dot(slope,sunXZ):-.36*slope.y;
float shade=1.+scan.x*(.34+.53*near)+.67*rake+near*(.065*block-.39*grout);
vec3 colour=base*shade;
colour+=vec3(.028,.009,-.014)*block*near;
return colour;
}
`,ox=`


vec2 stationView=mat2(.99854,.05397,-.05397,.99854)*eyeVector.xz;
vec3 viewer=normalize(vec3(stationView.x,eyeVector.y,stationView.y));
vec2 tileSize=vec2(.665,.559);
vec2 slope;
vec3 stone=flagstone(q/tileSize,qdx/tileSize,qdy/tileSize,paving,vec2(.513,.43),slope);
float fadeScan=1.-smoothstep(42.,130.,dist);
paving=mix(paving,stone,fadeScan);
vec3 face=normalize(vec3(slope.x,1.,slope.y));
if(!daylight && abs(q.x)<36.){
float emitter=clamp(q.x-stationView.x*3.48/max(.45,eyeVector.y),-10.5,10.5);
vec3 path=vec3(emitter-q.x,3.48,6.35-q.y);
vec3 halfRay=normalize(viewer+normalize(path));
float reflection=pow(max(0.,dot(halfRay,face)),52.);
float attenuation=1./(1.+.014*dot(path,path));
float sheen=reflection*attenuation;
for(int i=0;i<2;i++){
vec3 toLamp=vec3((i==0?-15.28:14.8)-q.x,7.7,5.98-q.y);
float lobe=pow(max(0.,dot(normalize(viewer+normalize(toLamp)),face)),68.);
sheen+=lobe/(1.+.012*dot(toLamp,toLamp));
}
paving+=vec3(.39,.223,.111)*sheen*fadeScan;
}
`,p1=new Uint8Array(256*256);let xf=574;for(let e=0;e<p1.length;e++)xf=xf*16807%2147483647,p1[e]=xf>>>23;const gn=new po(p1,256,256,Ri);gn.wrapS=gn.wrapT=Uo;gn.minFilter=kn;gn.magFilter=wt;gn.generateMipmaps=!0;gn.needsUpdate=!0;const Ai=new G({uniforms:{daylight:U,landmarkFinishes:{value:null},...me,aerial:v0(),grain:{value:gn},hands:{value:new Ft}},vertexShader:`
uniform highp sampler2D landmarkFinishes;
attribute float finishId;
varying vec4 surface;
varying vec3 n, p;
varying vec2 dial;
void main() {
vec4 finish=texelFetch(landmarkFinishes,ivec2(int(finishId),0),0);
p = (modelMatrix * vec4(position,1.)).xyz;
n = mat3(modelMatrix) * normal;


if(finish.w>6.5 && finish.w<8.5){
float nearWeight=1.-smoothstep(42.,95.,length(cameraPosition-p));
p.y+=nearWeight*uv.x;
if(uv.y==0.)n=mix(mat3(modelMatrix)*vec3(0.,.935,.355),n,nearWeight);
}
surface = finish;
dial = uv * 2. - 1.;
gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform vec4 hands;
uniform sampler2D aerial,grain;
    ${be}
${we}
varying vec4 surface;
varying vec3 n, p;
varying vec2 dial;

float hand(vec2 dir, float len, float width, float aa) {
float d = length(dial - dir * clamp(dot(dial,dir),-.1,len));
return 1. - smoothstep(width-aa,width+aa,d);
}
float joint(float phase,float halfWidth,float footprint){
float w=max(.001,footprint);
float d=abs(fract(phase+.5)-.5);
float coverage=clamp((halfWidth+.5*w-d)/w,0.,min(1.,2.*halfWidth/w));
return mix(coverage,2.*halfWidth,smoothstep(.32,.85,w));
}
float blocks(vec2 coord,vec2 widths){
vec2 aa=fwidth(coord);
coord.x+=.5*mod(floor(coord.y),2.);
return max(joint(coord.x,widths.x,aa.x),joint(coord.y,widths.y,aa.y));
}
void main(){
vec3 N = normalize(n);
vec3 view = cameraPosition - p;
vec3 L = ${u0};
float sun = max(0.,dot(N,L))*exposureAt(p,N,1.);
float ao = .67 + .33 * smoothstep(0.,6.,p.y);
vec3 light = daylight ? vec3(.64,.7,.8) + vec3(.56,.49,.37)*sun :
vec3(.34,.43,.58) + vec3(.47,.32,.16) * max(0.,.78-N.y)*(.9+.28*N.x);
vec3 col = surface.rgb * light * ao;
float kind = surface.w;
vec2 q=(p.xz-vec2(730.96,437.06))*mat2(.99861,-.05272,.05272,.99861);
vec2 plane=q+p.y*vec2(.714,-1.082);
float grains=texture2D(grain,plane/6.4).r-.5;
float flecks=texture2D(grain,plane/43.).r-.5;
float wear=texture2D(grain,plane/703.).r-.5;
float dirt=texture2D(grain,plane/2117.).r-.5;
col*=1.+grains*.19+flecks*.081+wear*.052+dirt*.045;
if(kind>9.5){
float r=length(dial);
float aa=max(.001,.5*length(fwidth(dial)));
float a=atan(dial.y,dial.x);
vec2 ticks=vec2(sin(a*6.)*r/6.,r-.84);
float bead=length(vec2(sin(a*30.)*r/30.,r-.973));
float minute=1.-smoothstep(.013-aa,.013+aa,bead);
float outline=1.-smoothstep(.104-aa,.104+aa,length(ticks));
float ring=1.-smoothstep(.012-aa,.012+aa,abs(r-.714));
float fill=1.-smoothstep(.088-aa,.088+aa,length(ticks));
float tick=1.-smoothstep(.024-aa,.024+aa,abs(ticks.x));
vec3 black=vec3(.042,.062,.07);
vec3 enamel=daylight?vec3(.91,.952,.96):vec3(1.,.817,.485)*1.24;
float patina=texture2D(grain,vec2(dial.x*.036,dial.y*.004)).r-.5;
col*=1.+.39*patina+.23*wear;
col=mix(col,black,.65*max(ring,outline));
col=mix(col,mix(enamel,black,tick),fill);
col+=vec3(.98,.77,.398)*minute*(1.-smoothstep(.02,.096,aa));
float h=dot(dial,hands.xy);
float m=dot(dial,hands.zw);
float wh=.053+.031*smoothstep(.15,.43,h)-.046*smoothstep(.43,.69,h);
float wm=.034+.021*smoothstep(.18,.67,m)-.038*smoothstep(.67,.91,m);
float border=max(hand(hands.xy,.665,wh+.028,aa), hand(hands.zw,.9,wm+.024,aa));
float core=max(hand(hands.xy,.665,wh,aa),hand(hands.zw,.9,wm,aa));
col=mix(col,black,max(border,1.-smoothstep(.117-aa,.117+aa,r)));
col=mix(col,enamel,max(core,1.-smoothstep(.068-aa,.068+aa,r)));
}else if(kind>8.5){

vec2 sheets=(dial+1.)*vec2(24.,6.);
vec2 aa=fwidth(sheets);
float seam=joint(sheets.x,.022,aa.x);
float edge=joint(sheets.x-.038,.013,aa.x);
float overlap=joint(sheets.y,.012,aa.y);
float runoff=texture2D(grain,sheets*vec2(.041,.0023)).r-.5;
col*=vec3(1.09,1.,.945)*(1.+runoff*.31+wear*.3-.29*seam-.25*overlap+.22*edge);
float spec=pow(max(0.,dot(N,normalize(L+normalize(view)))),13.);
col+=vec3(.128,.152,.151)*spec*sun;
if(!daylight)col+=vec3(.082,.083,.061)*(1.-smoothstep(.0,.65,N.y));
}else if(kind>6.5){
bool upper=kind>7.5;
float phase=upper?(q.y-28.79)/.42:(q.y-40.)*(36./17.);
float aa=fwidth(phase);
float nose=joint(phase,.045,aa);
float line=joint(phase-.118,.057,aa);
float joins=joint(q.x*.64+.5*mod(floor(phase),2.),.006,fwidth(q.x)*.64);
col*=.94-.24*nose+.105*line-.16*joins*(1.-smoothstep(.25,.68,aa));
col*=1.+.14*wear+.08*dirt;
if(!upper)col*=.72+.28*smoothstep(.0,3.8,31.43-abs(q.x));
}else if(kind>4.5){
vec4 photo=texture2D(aerial,vec2(p.x,1216.-p.z)/1216.);
float luma=dot(photo.rgb,vec3(.27,.63,.1));
if(kind>5.5){
float gutter=blocks(q*vec2(.82,1.58),vec2(.006,.011));
col*=1.-.33*gutter+.11*wear;

if(N.y>.9)col*=mix(1.,clamp(.65+.59*luma,.77,1.15),photo.a);
float baseShadow=length(max(abs(q)-vec2(11.9,29.3),vec2(0.)));
col*=.67+.33*smoothstep(.1,2.4,baseShadow);
}else{
float jointMask=blocks(q*vec2(3.92,6.45),vec2(.029,.044));
vec2 grid=(q-vec2(0.,97.))/3.07;
vec2 w=fwidth(grid);
float stripe=max(joint(grid.x,.021,w.x),joint(grid.y,.021,w.y));
float r=length(q-vec2(0.,97.));


vec3 stone=clamp(photo.rgb*1.04,vec3(.35),vec3(.85));
col=mix(col,light*stone,photo.a*.78*smoothstep(4.,8.,r));
col*=.97-.32*jointMask+.14*stripe+.12*wear+.091*dirt;
col*=.68+.32*smoothstep(4.,10.,r);
}
} else if (kind > 3.5) {

float aa = max(.001, .5*length(fwidth(dial)));
float r = length(dial);
float a = atan(dial.y,dial.x);
float marks = abs(sin(a * 6.)) * r / 6.;
float ink = (1.-smoothstep(.025-aa,.025+aa,marks))*smoothstep(.72-aa,.72+aa,r);
ink = max(ink,max(hand(hands.xy,.55,.047,aa), hand(hands.zw,.82,.029,aa)));
ink = max(ink,1.-smoothstep(.085-aa,.085+aa,r));
col = mix(daylight ? vec3(.93,.88,.77) : vec3(1.,.83,.47),vec3(.12,.13,.14),ink*(1.-smoothstep(.08,.33,aa)));
} else if (kind > 2.5) {
float angle=atan(N.x,N.z);
vec2 above=vec2(dial.x*1.5,p.y*1.52);
float lead=max(joint(above.x,.027,fwidth(above.x)),joint(above.y,.024,fwidth(above.y)));
float rim=smoothstep(.58,1.,max(abs(dial.x),abs(dial.y)));
if(daylight){
vec3 reflection=reflect(-normalize(view),N);
float fresnel=pow(1.-abs(dot(N,normalize(view))),4.);
col=mix(vec3(.092,.132,.16),horizonColor(reflection),.24+.52*fresnel);
col*=.92-.26*rim+.095*wear+.18*sun;
}else{
float bay=.59+.19*sin(7.*angle+2.)+.154*cos(angle*3.);
float pool=smoothstep(-1.,.25,dial.y)*(1.-smoothstep(.4,.99,dial.y));
float luminosity=bay*(.51+.61*pool)*(1.-rim*.66);
col=mix(vec3(.077,.129,.19),vec3(1.22,.71,.302),luminosity);
}
col*=1.-.54*lead;
} else if (kind > 1.5) {
vec2 stone=vec2(abs(N.x)>.7?p.z:p.x,p.y);
float seams=blocks(stone*vec2(.86,1.67),vec2(.008,.015));
col*=1.-.38*seams+.17*wear+.12*dirt;
if(q.y>53.&&q.y<56.){
col*=.62+.38*smoothstep(9.8,12.6,p.y);
col*=.78+.22*smoothstep(.125,.66,16.98-p.y);
col*=1.+.16*(texture2D(grain,stone*vec2(.037,.0011)).r-.5);
}
} else if (kind > .5) {
float spec = pow(max(0.,dot(N,normalize(L+normalize(view)))),24.);
float edge = pow(1.-clamp(dot(N,normalize(view)),0.,1.),3.);
col += vec3(.6,.81,1.)*(spec*.27+edge*.18)*(daylight?1.:.53);
}
gl_FragColor=vec4(airlight(view,col),1.);
}`}),ax=Ai.uniforms.hands,y3=Ai.uniforms.grain;let yf=-1;function F0(){const e=Date.now();if(yf===Math.floor(e/6e4))return;yf=Math.floor(e/6e4);const{h:t}=f0(e),o=yf%60,a=(t+o/60)*Math.PI/6,n=o*Math.PI/30;Ai.uniforms.hands.value.set(Math.sin(a),Math.cos(a),Math.sin(n),Math.cos(n))}const w3=[],R0=[];let b3=[];function nx(e,t){R0.forEach((o,a)=>{e[a]>25&&!o.visible&&t(new re(o.geometry,o.material))})}function M3(e=[],t=v0()){b3=e,Ai.uniforms.aerial=t,w3.forEach((o,a)=>o.visible=!(e[a]>25)),R0.forEach((o,a)=>o.visible=e[a]>25)}async function ix(e,t){const o=new Float64Array((Ke+1)**2);let a=0;for(let s=0;s<=Ke;s++)for(let l=0;l<=Ke;l++)o[a++]=H(l*rn,s*rn);const n=await(t==null?void 0:t(o))??(await Je(async()=>{const{landmarkMeshes:s}=await import("./landmark-meshes-DGCz9nnk.js");return{landmarkMeshes:s}},__vite__mapDeps([11,1,3]))).landmarkMeshes(o);await dt(32);const i=n[0].palette,r=new po(i,i.length/4,1,s0,_m);r.needsUpdate=!0,Ai.uniforms.landmarkFinishes.value=r;for(const s of n){const l=new Ae;for(const[u,{array:d,itemSize:h}]of Object.entries(s.attributes))l.setAttribute(u,new de(d,h));l.setIndex(new de(s.index,1)),l.boundingSphere=new Qe(new F(...s.center),s.radius);const f=new re(l,Ai);f.rotation.y=s.yaw,f.position.set(s.x,s.y,s.z),f.layers.enable(1),s.clock&&(f.onBeforeRender=F0);const c=s.detail?R0:w3;f.visible=s.detail===b3[c.length]>25,c.push(f),e.add(f)}performance.mark("hsl-landmarks")}function sx(e){let t=0,o=1,a=0;for(const[s,l]of e)for(const[f,c]of e){const u=Math.hypot(f-s,c-l);u>t&&(t=u,o=(f-s)/u,a=(c-l)/u)}const n=e.map(([s,l])=>[s*o+l*a,l*o-s*a]),i=[...new Set(n.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],f=i[s],c=(l+f)/2;if(f-l<1e-7)continue;const u=[];n.forEach(([h,m],p)=>{const[v,g]=n[(p+1)%n.length];h<c!=v<c&&u.push(x=>m+(g-m)*(x-h)/(v-h))}),u.sort((h,m)=>h(c)-m(c));const d=Math.ceil((f-l)/2.5);for(let h=0;h<u.length;h+=2){let m=function(v){const g=u[h](v),x=u[h+1](v);return[g,x].map(y=>[v*o-y*a,v*a+y*o,v-i[0],y-g,x-y])},p=m(l);for(let v=1;v<=d;v++){const g=m(l+(f-l)*v/d);r.push([...p,...g]),p=g}}}return r}function rx(e,t,o){let a=!1;for(let n=0;n<e.length;n++){const[i,r]=e[n],[s,l]=e[(n+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(a=!a)}return a}function lx(e,t,o){const a=sx(e);let n=0,i;for(const p of a)n+=i===p[0]?1:2,i=p[2];const r=new Float32Array(n*18),s=new Float32Array(n*24),l=n*6>65535?Uint32Array:Uint16Array,f=new l(a.length*18);let c=0,u=0;function d([p,v,g,x,y]){const w=t(p,v)+o;for(let b=0;b<3;b++){const z=c++;r[3*z]=p,r[3*z+1]=w-(b===1?.46:0),r[3*z+2]=v,s[4*z]=g,s[4*z+1]=x,s[4*z+2]=y,s[4*z+3]=b}}function h(p,v,g,x,y,w){f[u++]=p,f[u++]=v,f[u++]=g,f[u++]=x,f[u++]=y,f[u++]=w}function m(p,v){h(p+2,v+2,v+1,p+2,v+1,p+1)}i=void 0;for(const[p,v,g,x]of a){p!==i&&(d(p),d(v));const y=c-6;d(g),d(x),h(y,y+3,y+6,y+6,y+3,y+9),m(y,y+6),m(y+3,y+9),i=g}return{position:r,profile:s,index:f}}const U0=[],z3=.18;function xn(e,t){return U0.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&rx(o,e,t))?z3-.074:0}const cx=new G({uniforms:{daylight:U,...me,...Ea,...D0,grain:y3},side:Ze,vertexShader:`
attribute vec4 profile;
varying vec4 st;
varying vec3 world;
void main(){
world=position;
st=profile;
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec4 st;
varying vec3 world;
    ${be}
    ${we}
uniform sampler2D grain;
    ${E0}
    ${A0}
float seam(float cell){
float a=max(.003,fwidth(cell));
return (1.-smoothstep(.0,.018+a*.55,abs(fract(cell+.5)-.5)))*(1.-smoothstep(.16,.64,a));
}
void main(){
vec3 eye=cameraPosition-world;
float edge=min(st.y,st.z);
float aa=max(.005,fwidth(edge)*.65);
vec2 uv=vec2(st.x/.40,st.y/.20);
vec2 dx=dFdx(uv),dy=dFdy(uv);
vec2 slope;
vec3 slab=flagstone(uv,dx,dy,vec3(.54,.533,.51),vec2(.34,.48),slope);
float dirt=texture2D(grain,world.xz/26.).r-.5;
float graininess=texture2D(grain,world.xz/5.).r-.5;
float seed=fract(sin(dot(floor(uv),vec2(17.39,59.22)))*1934.);
vec3 stone=slab*(.95+.10*seed);
float rim=1.-smoothstep(.235-aa,.235+aa,edge);
stone=mix(stone,vec3(.78,.764,.71)*(1.-.44*seam(st.x)),rim);
float warning=1.-smoothstep(.115-aa,.115+aa,abs(edge-.425));
vec2 dots=fract(vec2(st.x,edge)/.057)-.5;
float relief=(1.-smoothstep(.18,.32,length(dots)))*dots.y*(1.-smoothstep(.006,.026,aa));
stone=mix(stone,vec3(.86,.765,.48)*(.91+relief-.27*seam(st.x/.4)),warning);
stone*=.74+.26*smoothstep(.0,.028,edge);
if(st.w>.5) stone=vec3(.41,.405,.38)*(.72+.28*smoothstep(.5,.75,st.w-1.)-.3*seam(st.x));
stone*=1.+.21*dirt+.163*graininess-.19*exp(-edge*8.);
vec3 light=vec3(.365,.414,.52);
float exposure=daylight?exposureAt(world,vec3(0.,1.,0.),1.):0.;
if(daylight) light=vec3(.67,.72,.81)+vec3(.53,.46,.38)*exposure;
vec3 c=stone*light;
if(coachCount>0)c=roadResponse(c,eye,vec2(dirt,graininess)*.086,.16,exposure);
gl_FragColor=vec4(airlight(eye,c),1.);
}`});async function fx(e,t){const o=[];let a=0;for(const n of t){performance.now()>=a&&(await new Promise(c=>setTimeout(c,0)),a=performance.now()+3);const{position:i,profile:r,index:s}=lx(n,H,z3),l=new Ae;l.setAttribute("position",new de(i,3)),l.setAttribute("profile",new de(r,4)),l.setIndex(new de(s,1));const f=new re(l,cx);f.visible=!1,o.push({mesh:f,p:n})}for(const n of o)U0.push(n),e.add(n.mesh)}function dx(e,t,o){for(const{mesh:a,p:n}of U0)a.visible=Jt(o,650,a.visible,65)&&(n[0][0]-e)**2+(n[0][1]-t)**2<(a.visible?930:850)**2}const yn={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]};for(const e of Object.values(yn))for(let t=0;t<e.length;t++)e[t]<<=3;for(const[e,t,o]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])yn[e]=yn[t].map((a,n)=>a|o[n]);function ux(e){let t=-1;for(let o=0;o<e.length;o++)t+=(yn[e[o]]??yn["?"]).length+1;return t}function fi(e,t,o,a){t=t.toUpperCase();const n=Math.min(a,118/ux(t));let i=0;for(let r=0;r<t.length;r++){const s=yn[t[r]]??yn["?"];for(let l=0;l<s.length;l++,i++){const f=Math.round(i*n),c=Math.max(1,Math.round((i+1)*n)-f);for(let u=s[l],d=o*128+5+f;u;u>>=1,d+=128*a)if(u&1)for(let h=0;h<a;h++){const m=d+128*h;e[m]=4294967295,c>1&&(e[m+1]=4293783021),c>2&&(e[m+2]=4290624957)}}i++}}function hx(e){if(e.length<=17)return-1;const t=e.length/2,o=e.lastIndexOf(" ",t),a=e.indexOf(" ",t);return o<0||a>=0&&a-t<t-o?a:o}function px(e,t,o){fi(e,t,70,2);const a=hx(o);a<0?fi(e,o,88,3):(fi(e,o.slice(0,a),85,2),fi(e,o.slice(a+1),100,2))}function mx(e,t){e.fill(4278190080,8192),fi(e,t[0],71,3),t[1]&&fi(e,t[1],96,3)}function vx(e,[,,,t,o,a,n]){e.fillStyle="#faf9ed",e.fillRect(0,0,128,64),e.fillStyle=t&1?"#007d59":"#007ac4",e.fillRect(0,0,128,21),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(o,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(n,5,56,117),e.fillStyle="#000",e.fillRect(0,64,128,64);const i=e.getImageData(0,0,128,128).data,r=new Uint32Array(i.buffer,i.byteOffset,16384);return px(r,a,n),i}function gx(e,t,o,a){e.fill(o[0],t,t+2688),e.fill(o[1],t+2688,t+8192),e.fill(o[2],t+8192,t+16384);for(let n=3;n<o.length;n++){const i=o[n];e[t+(i&16383)]=a[i>>>14]}}const k3=5120,Gr=1600,Hr=e=>Math.floor((e-200)/k3+.5),Xr=e=>Math.floor((e-450)/k3+.5),C2=(e,t)=>"/stops/"+e+"_"+t+".pack";function xx(e){let t=0,o=0,a=0;return e.map(n=>{a+=n[0],t+=n[1],o+=n[2];const i=[t/100,o/100,n[3]/1e4,...n.slice(4,8)];return n.length===10&&i.push((t+n[8])/100,(o+n[9])/100),i.rank=a,i})}function yx(e,t){const o=new Map;let a,n,i,r,s=1/0;function l(f){o.has(f)||(o.set(f,[]),e(f).then(c=>{if(!c.length)return;const u=xx(c);o.set(f,u),t(u.length)}).catch(c=>{console.warn("Stop detail unavailable",f,c),o.delete(f),s=Math.min(s,performance.now()+15e3)}))}return{prepare(f,c){const u=Hr(f-Gr),d=Hr(f+Gr),h=Xr(c-Gr),m=Xr(c+Gr);if(!(u===a&&d===n&&h===i&&m===r&&(s===1/0||performance.now()<s))){a=u,n=d,i=h,r=m,s=1/0;for(let p=u;p<=d;p++)for(let v=h;v<=m;v++)l(C2(p,v))}},nearby(f,c,u=540,d=!1){const h=[];for(let m=Hr(f-u);m<=Hr(f+u);m++)for(let p=Xr(c-u);p<=Xr(c+u);p++){const v=C2(m,p);d&&l(v);const g=o.get(v);g&&h.push(...g)}return h}}}const Yn={guideSheet:{value:null},guideSlots:{value:new Ft(-1,-1,-1,-1)}};let Nn,T2=!1,wf,Yi="",Yr=null,L2=1/0,I2=1/0;function wx(e,t,[,,,o,a,n,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function f(p,v,g,x,y){e.fillStyle=y,e.fillRect(p,v,g,x)}function c(p,v,g,x,y,w,b=!1){e.font=(b?"bold ":"")+x+"px Arial",e.fillStyle=y,e.fillText(p,v,g,w)}f(0,0,512,512,"#f7f8f4"),f(0,0,344,60,s),c("HSL",13,41,33,"white",124,!0),c(a,220,40,28,"white",109,!0),c(n,16,104,33,l,307,!0),f(15,119,311,2,s),c("Linjat / Linjer",16,145,17,l,300,!0);const u=r!=null&&r.length?r:i.split(" ").map(p=>[p,""]);let d=171;for(const[p,v]of u)c(p,16,d,21,s,62,!0),c(v,86,d,17,l,238,!0),d+=25;const[h,,...m]=u[0];if(m.length&&d<379){f(15,d,311,2,"#b7c8ce"),c(h+"   Seuraavat pysäkit / Följande hållplatser",16,d+25,15,l,309,!0),d+=51;const p=Math.min(m.length,Math.floor((478-d)/26)+1);f(24,d-6,4,(p-1)*26,s);for(const v of m.slice(0,p))e.beginPath(),e.arc(26,d-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),c(v,43,d,17,l,273),d+=26}f(0,483,344,29,"#dde8ef"),c("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),f(0,0,508,82,"#fafbf9"),f(0,0,123,82,s),c(a,9,38,33,"white",105,!0),c("HSL   HRT",11,66,19,"white",99,!0),c(n,138,39,35,l,353,!0),c(i,140,71,26,s,352,!0),e.restore()}function D2(e,t,o,a,n=e){if(a>83||!e.length){Yi&&(Yi=Yr=null,Yn.guideSlots.value.set(-1,-1,-1,-1));return}if(T2||(T2=!0,ke("/stop-boards.json").then(s=>s.json()).then(s=>{Nn=s,Yr=null}).catch(()=>console.warn("Using local stop labels"))),Yr===e&&Math.hypot(L2-t,I2-o)<10)return;Yr=e,L2=t,I2=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!Nn+":"+i.map(s=>n.indexOf(e[s])+":"+e[s][4]).join();Yi!==r&&(Yi=r,Yn.guideSlots.value.set(-1,-1,-1,-1),i.length&&dt().then(()=>{var s;if(r===Yi){if(!wf){const l=document.createElement("canvas");l.width=l.height=1024,wf=l.getContext("2d",{alpha:!1});const f=new Mo(l);f.anisotropy=4,Yn.guideSheet.value=f}for(const[l,f]of i.entries()){const c=e[f],u=(s=Nn==null?void 0:Nn.boards[c[4]])==null?void 0:s.map(d=>d.map(h=>Nn.words[h]));wx(wf,l,c,u),Yn.guideSlots.value.setComponent(l,n.indexOf(c))}Yn.guideSheet.value.needsUpdate=!0}}))}const vo=64,nc={value:null},S3={value:!1};let m1=!1,j0=!1,Pl;function bx(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Po=[];const Y7=()=>lo?Dc:wn.length,K7=(e,t)=>lo?lo.nearby(e,t,100,!0):wn,_o=new Array(vo);let lo,Dc=0,wn=[],Cs=1/0,E2=1/0,Lt,ja,v1,A3,P3,_3,g1,C3,T3;const F2=new Map;function Ki(e,t,o=!1){const a=new Wt(new Float32Array(t*2),2);e.setAttribute("kind",a);const n=new G({uniforms:{daylight:U,...Pn,...Yn,...me,labels:{value:ja},board:nc,printed:S3},transparent:o,depthWrite:!o,side:Ze,forceSinglePass:!0,vertexShader:`
attribute vec2 kind;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 surface;
void main(){
vec4 p=instanceMatrix*vec4(position,1.);
world=p.xyz;
n=normalize(mat3(instanceMatrix)*normal);
st=uv;
tint=instanceColor;
surface=kind;
gl_Position=projectionMatrix*viewMatrix*p;
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D board,guideSheet;
uniform highp sampler2DArray labels;
uniform vec4 guideSlots;
uniform bool printed;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 surface;
    ${be}
    ${we}
    ${cr}
void main(){
vec3 eye=cameraPosition-world;
vec3 view=normalize(eye);
vec3 N=gl_FrontFacing?n:-n;
float sun=max(0.,dot(N,sunVector));
if(daylight && sun>0.)sun*=exposureAt(world,N,1.);
vec3 halfVector=normalize(view+sunVector);
float glint=pow(max(0.,dot(N,halfVector)),29.);
vec3 light=daylight ? vec3(.638,.705,.79)+vec3(.69,.57,.45)*sun : vec3(.38,.47,.61)+max(0.,-N.y)*vec3(.28,.164,.085);
vec3 base=tint*light+.16*glint;
float alpha=1.;
if(surface.x==1.)base=tint*(daylight?.93:1.55);
if(surface.x==2.||surface.x==3.){
vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
vec2 custom=surface.x==2.?vec2(.02,.53)+uv*vec2(.96,.45):vec2(.02,.06)+uv*vec2(.96,.39);
base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
if(surface.x==3.)base=vec3(.065,.067,.067)+base*vec3(1.43,.816,.09);
else if(!daylight)base*=.84;
}
if(surface.x==7.||surface.x==8.){
vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
bool strip=surface.x==8.;
vec2 custom=vec2(.02,.53)+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*vec2(.96,.45);
base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
if(!strip&&uv.y<.666){
float row=abs(fract(uv.y*22.)-.5);
base=mix(vec3(.864,.903,.924),vec3(.397,.483,.598),step(.39,row)*step(.09,uv.x)*step(uv.x,.9));
}
for(int i=0;i<4;i++)if(surface.y==guideSlots[i]){
vec2 offset=vec2(mod(float(i),2.),1.-floor(float(i)*.5));
vec2 texel=strip?vec2(363.+80.*(1.-uv.y),3.+506.*uv.x):vec2(2.+338.*uv.x,3.+506.*uv.y);
base=texture2D(guideSheet,(offset+texel/512.)*.5).rgb;
}
base*=strip?(daylight?.91:.78):(daylight?.94:.84);
base*=.98+.02*cos(uv.x*3.86);
base+=.043*glint;
}
if(surface.x==4.){
vec3 r=reflect(-view,N);
float edge=pow(1.-abs(dot(N,view)),3.);

vec2 motif=vec2((st.x-.5)*(surface.y<0.?15.:51.),(st.y-.32)*61.);
float stripe=1.-smoothstep(.86,.95+fwidth(motif.y),abs(motif.y));
float wing=abs(abs(fract(motif.x)-.5)-.238);
float mark=abs(motif.y-.39+3.1*wing);
float cut=1.-smoothstep(.161,.191+.5*fwidth(mark),mark);
stripe*=1.-.86*cut*(1.-smoothstep(.11,.46,fwidth(motif.x)));
vec2 border=min(st,1.-st);
float grime=exp(-19.*border.y)+.61*exp(-49.*border.x);
float streak=sin(233.*st.x+sin(54.*st.x))*.018;
float dust=grime*(.105+streak);
base=mix(vec3(.073,.164,.186),horizonColor(r),smoothstep(-.4,.15,r.y))+.26*glint;
base=streetImage(base,world,N,vec2(0.))*vec3(.871,.974,.989);
base=mix(base,vec3(.895,.925,.914)*(daylight?.94:.52),stripe);
base+=dust*vec3(.41,.364,.266);
alpha=min(.91,.18+.48*edge+.52*stripe+dust);
}
if(surface.x==6.){


vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
vec2 pin=(uv*vec2(1024.,1536.)-vec2(512.,752.))-world.xz*vec2(.4,-.4);
float d=length(pin);
float aa=max(1.,fwidth(d));
vec3 paper=printed?texture2D(board,uv).rgb:vec3(.152,.299,.268);
if(printed){
paper=mix(paper,vec3(1.),1.-smoothstep(15.-aa,16.+aa,d));
paper=mix(paper,vec3(.878,.035,.111),1.-smoothstep(11.-aa,12.+aa,d));
}
base=paper*(daylight?vec3(.87,.884,.914)+sun*.08:vec3(.59,.62,.654));
base*=.88+.12*smoothstep(0.,.04,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
base+=.09*glint;
}
if(surface.x==9.&&N.y>.9){
vec2 q=(st-.5)*vec2(4.14,-1.36);
float seam=abs(fract(q.x/1.035+.5)-.5);
float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
float cover=exp(-max(0.,abs(q.x-.46)-1.12)*6.-abs(q.y-.25)*3.);
vec2 support=abs(vec2(abs(q.x-.449)-.821,q.y-.23));
float feet=length(max(support-vec2(.042,.16),0.));
base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
if(!daylight)base+=vec3(.143,.157,.165)*(1.-.8*cover)*(.85+.15*cos(q.x*1.5));
}
if(surface.x==5.){
vec2 q=abs(st*2.-1.);
alpha=(1.-smoothstep(.52,1.,max(q.x,q.y)))*.5;
base=vec3(.01,.022,.035);
}
gl_FragColor=vec4(airlight(eye,base),alpha);
}`}),i=new Fe(e,n,t);return i.setColorAt(0,new tt),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,Lt.add(i),i}function Mx(e){const t=new Cm(new Uint8Array(vo*128*128*4),128,128,vo);return t.generateMipmaps=!0,t.minFilter=kn,t.magFilter=wt,t.anisotropy=4,e==null||e.addEventListener("webglcontextrestored",()=>{for(let o=0;o<vo;o++)t.addLayerUpdate(o);t.needsUpdate=!0}),t}function zx(e){var o;Lt=new ho,e.add(Lt);const t=document.createElement("canvas");if(t.width=t.height=128,A3=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),ja=Mx((o=document.getElementById)==null?void 0:o.call(document,"city")),v1=new Uint32Array(ja.image.data.buffer),P3=Ki(new bo,vo*90),_3=Ki(new bi(.5,.5,1,10),vo*8),g1=Ki(new fo,vo*3,!0),C3=Ki(new fo,vo*6),T3=Ki(new fo().rotateX(-Math.PI/2),vo*2,!0),Promise.all([ke("/islands.json").then(a=>a.json()),M0()]).then(async([a])=>{await fx(e,a),Cs=1/0}).catch(a=>console.warn("Platform detail unavailable",a)),bt){lo=yx(async a=>{if(!bt[a])return[];const n=await ke(a);if(!n.ok)throw Error(n.status);return n.json()},a=>{Dc+=a,Cs=1/0});return}ke("/stops.json").then(a=>a.json()).then(a=>{wn=a,Cs=1/0}).catch(a=>console.warn("Stop detail unavailable",a))}const Ho=new Map;let Zi=!1,R2=!1,U2=!1,j2=1/0,q2=1/0,W2=-1;function kx(e,t,o,a){const n=lo?Dc:wn.length;if(!n||Zi||R2||o>1600||!globalThis.OffscreenCanvas||!globalThis.Worker||!globalThis.requestIdleCallback||W2===n&&(e-j2)**2+(t-q2)**2<700**2)return;const i=_e();U2||(U2=a||o<540),!(i&&!U2||Vt())&&(Zi=!0,requestIdleCallback(()=>{if(Zi=!1,document.hidden||Vt())return;j2=e,q2=t,W2=n;const r=!i&&e*e+t*t<900**2,s=r?2700:1400,l=r?0:e,f=r?0:t,c=x=>(x[0]-l)**2+(x[1]-f)**2,u=lo?lo.nearby(l,f,s):wn,d=i?128:448,h=u.filter(x=>c(x)<=s**2).sort((x,y)=>c(x)-c(y)).slice(0,d),m=h.filter(x=>!Ho.has(x[4]));if(!m.length)return;let p;function v(){p==null||p.terminate(),Zi=!1}function g(){R2=!0,v()}try{Zi=!0,p=new Worker(new URL("/hsl-3d/assets/stop-label.worker--WClK-42.js",import.meta.url),{type:"module"}),p.onmessage=({data:x})=>{for(const y of h){const w=y[4],b=Ho.get(w);b&&(Ho.delete(w),Ho.set(w,b))}for(const[y,w]of x.layers)Ho.size>=d&&Ho.delete(Ho.keys().next().value),Ho.set(y,{layer:w,palette:x.palette});v()},p.onerror=p.onmessageerror=g,p.postMessage(m)}catch{g()}}))}const x1=new Map;function Z7(e,t){t?x1.set(e,t):x1.delete(e);const o=_o.findIndex(a=>(a==null?void 0:a[4])===e&&a[3]&8);o<0||(L3(o,_o[o]),ja.needsUpdate=!0)}function L3(e,t){const o=Ho.get(t[4]),a=e*128*128;o?gx(v1,a,o.layer,o.palette):ja.image.data.set(vx(A3,t),a*4);const n=x1.get(t[4]);n&&mx(v1.subarray(a,a+16384),n),ja.addLayerUpdate(e)}function Sx(e,t){const[o,a,n,i,,,,r,s]=e,l=Math.cos(n),f=Math.sin(n);let c=o,u=a,d=H(o,a)+xn(o,a);const h=2118217,m=6719361,p=15132119,v=1582890;function g(b,z,k,S,M,A,P,_,L=0,C=0){const E=b.count++,j=C?Math.cos(C-n):l,N=C?Math.sin(C-n):-f,J=b.instanceMatrix.array,Y=E*16;J[Y]=j*M,J[Y+2]=-N*M,J[Y+5]=A,J[Y+8]=N*P,J[Y+10]=j*P,J[Y+12]=c+z*l-S*f,J[Y+13]=d+k,J[Y+14]=u+z*f+S*l;let q=F2.get(_);q||(q=new tt(_).convertLinearToSRGB(),F2.set(_,q)),b.setColorAt(E,q),b.geometry.attributes.kind.setXY(E,L,L===4&&C!==0?-1:t)}const x=(b,z,k,S,M,A,P,_=0)=>g(P3,b,z,k,S,M,A,P,_),y=(b,z,k,S,M,A)=>g(_3,b,z,k,S*2,M,S*2,A),w=(b,z,k,S,M,A,P=Math.PI)=>g(C3,b,z,k,S,M,1,p,A,P);y(0,1.52,0,.052,3.54,9674657),y(0,.29,0,.076,.75,5857378),y(0,3.31,0,.071,.084,h),x(0,2.95,0,.092,.535,.72,h),x(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(x(0,1.56,0,.28,.515,.14,h),x(0,1.56,-.075,.248,.476,.017,p),i&16&&(y(.25,.68,.18,.174,.61,h),y(.25,1,.18,.187,.055,m),y(.25,1.027,.18,.141,.009,v),y(.25,.498,.18,.176,.039,m)),!!(i&2)){c=r,u=s,d=H(r,s)+xn(r,s),x(0,-.106,0,4.14,.36,1.36,9012606,9),x(0,2.528,0,4.18,.111,1.42,h),x(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])x(0,2.567,b,4.21,.021,.058,m);x(0,2.619,0,3.96,.053,1.21,m),x(0,2.515,-.722,4.19,.046,.026,m);for(const b of[-1.935,-.645,.645,1.935])x(b,1.276,.586,.068,2.404,.076,h),x(b,.183,.586,.093,.142,.093,m),x(b,2.421,0,.069,.083,1.35,h);for(const b of[-1,1]){const z=b*1.94;x(z,1.3,-.596,.061,2.41,.063,h);for(const k of[-.529,.519])for(const S of[.309,.937,2.239])x(z,S,k,.041,.092,.081,9674657),x(z,S,k,.052,.026,.026,4477522);g(g1,z,1.324,0,1.121,2.14,1,p,4,Math.PI/2)}g(g1,0,1.324,.586,3.81,2.14,1,p,4),x(0,.248,.585,3.9,.05,.058,h);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])x(b,.937,.586,.084,.093,.043,11119528);if(x(0,2.441,-.28,3.34,.033,.104,16772035,1),x(0,2.37,-.742,1.76,.309,.065,h),w(0,2.368,-.779,1.69,.27,8),bx(r,s)&&(j0=!0,w(-1.28,1.422,.573,.718,1.077,6,0)),x(-1.28,1.422,.51,.787,1.14,.116,h),x(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(x(1.11,2.129,-.581,1.44,.392,.11,v),w(1.11,2.129,-.644,1.339,.348,3),x(1.11,2.365,-.581,.094,.291,.094,h)),i&4){for(const b of[-.372,1.27])x(b,.306,.23,.087,.45,.315,h),x(b,.679,.45,.069,.573,.052,h);for(let b=0;b<4;b++)x(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)x(.46,.744+b*.085,.42,2.36,.068,.054,2516309);x(.46,.64,.233,.038,.22,.33,h)}g(T3,0,.079,0,4.13,1,1.33,v,5)}}function V2(e){!j0||m1||typeof Image>"u"||e>900&&_e()||(m1=!0,da("/stop-map.webp",!0,t=>{Lt.visible||Pl==null||Pl.initTexture(t),nc.value=t,S3.value=!0}))}function Ax(e,t,o,a,n,i){return!(Dc||wn.length)||!Lt||Lt.visible?!1:(Pl=e,I3(a,n,i,!0),nc.value&&e.initTexture(nc.value),e.initTexture(ja),Jh(e,t,o,Lt),!0)}function I3(e,t,o,a=!1){if(!Lt)return;lo==null||lo.prepare(e,t),kx(e,t,o,a),dx(e,t,o);const n=Jt(o,540,Lt.visible,55);if(Lt.visible!==n&&Ua(),Lt.visible=n,m1||V2(o),!Lt.visible&&!a)return;const i=Math.hypot(Cs-e,E2-t);if(!a&&Ac()&&i<245)return;if(i<68){D2(Po,e,t,o,_o);return}Cs=e,E2=t,Po=(lo?lo.nearby(e,t):wn).filter(([c,u])=>(c-e)**2+(u-t)**2<540**2).sort((c,u)=>(c[0]-e)**2+(c[1]-t)**2-(u[0]-e)**2-(u[1]-t)**2||(c.rank??0)-(u.rank??0)).slice(0,vo);const r=new Set(Po),s=Po.filter(c=>!_o.includes(c));let l=!1;for(let c=0;c<vo;c++)r.has(_o[c])||(_o[c]=s.pop(),_o[c]&&(L3(c,_o[c]),l=!0));D2(Po,e,t,o,_o);const f=[];for(const[,,c,u,,,,d,h]of Po){if(!(u&2))continue;const m=Math.cos(c),p=Math.sin(c),v=H(d,h)+xn(d,h);for(const g of[-1,1]){f.push(Da(d-.586*p,h+.586*m,-p*g,m*g,3.81,v+.254,v+2.394,.83));for(const x of[-1,1])f.push(Da(d+1.94*m*x,h+1.94*p*x,m*g,p*g,1.121,v+.254,v+2.394,.76))}}qs(Lt,f),yg(Po,(c,u)=>H(c,u)+xn(c,u));for(const c of Lt.children)c.count=0;j0=!1;for(const c of Po)Sx(c,_o.indexOf(c));V2(o),Ua(),l&&(ja.needsUpdate=!0);for(const c of Lt.children)c.visible=c.count>0,c.count&&(yt(c.instanceMatrix,c.count),yt(c.instanceColor,c.count),yt(c.geometry.attributes.kind,c.count))}const _l=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],Px=_l.length*5;function _x(e){const t=e%Px/5,o=Math.floor(t),a=t-o,n=f=>_l[(o+f+_l.length)%_l.length],i=n(-1),r=n(0),s=n(1),l=n(2);return r.map((f,c)=>f+.5*a*(s[c]-i[c]+a*(2*i[c]-5*f+4*s[c]-l[c]+a*(3*(f-s[c])+l[c]-i[c]))))}function B2(e,t,o,a,n,i,r){const s=2*Math.tan(r*Math.PI/360)/a,l=(e-o/2)*s,f=(t-a/2)*s,c=Math.max(.15,Math.sin(i)+f*Math.cos(i)),u=l*Math.sin(i)/c,d=f/c;return[u*Math.cos(n)+d*Math.sin(n),d*Math.cos(n)-u*Math.sin(n)]}function D3(e){let t=-1/0,o;return(a,n=!1)=>{const i=a.timeStamp-t;if(t=a.timeStamp,a.ctrlKey)o="pinch";else if(a.altKey)o="orbit";else if(i>140||!o||o==="pinch"){const r=a.deltaMode!==0||!a.deltaX&&Math.abs(a.deltaY)>=100&&(a.deltaY%100===0||a.deltaY%120===0);o=e&&!r?"pan":"wheel"}return n&&(o==="pan"||o==="wheel"&&a.deltaMode===0&&a.deltaX)&&(o="look"),o}}function Cx(e,t,o,a){const n=t.clientX-e.clientX,i=t.clientY-e.clientY,r=a.clientX-o.clientX,s=a.clientY-o.clientY,l=Math.hypot(n,i),f=Math.hypot(r,s);return Math.min(l,f)<2?null:{rotation:Math.atan2(n*s-i*r,n*r+i*s),scale:l/f,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+a.clientX)/2,endY:(o.clientY+a.clientY)/2}}function ur(e,t,o){let a=-1/0;for(let n=-2;n<=2;n+=2)for(let i=-2;i<=2;i+=2){const r=o(e+n,t+i,!1);r&&(a=Math.max(a,r+5))}return a}function q0(e,t,o,a,n,i){let r=e.x,s=e.z;const l=t-r,f=o-s,c=Math.ceil(Math.max(Math.abs(l),Math.abs(f))/.75);if(!c||c>256)return null;const u=e.y+.001,d=(v,g)=>ur(v,g,a)<=u&&(!n||n(v,g)<=u)&&(!i||!i(v,g));if(!d(r,s))return null;const h=l/c,m=f/c;let p=!1;for(let v=0;v<c;v++){if(d(r+h,s+m)){r+=h,s+=m;continue}if(p=!0,h&&d(r+h,s))r+=h;else if(m&&d(r,s+m))s+=m;else break}return p?{x:r,z:s}:null}function Tx(e,t,o,a,n,i,r,s,l,f=()=>0){if(n>600)return{angle:a,range:n,lift:0};const c=Math.sin(o),u=Math.cos(o);let d=a;if(i)for(let w=4;w<n*Math.cos(a);w+=1.5){const b=e+c*w,z=t+u*w,k=f(b,z);k>0&&(d=Math.max(d,Math.min(Math.atan2(k+.12,w),Math.acos(w/n))));const S=r(b,z);S&&(d=Math.max(d,Math.min(Math.atan2(S+3,w),Math.acos(w/n))))}const h=Math.exp(-l*4);i&&(d=Math.max(d,(s.orbit??s.angle)*h+a*(1-h)));const m=n*Math.cos(d),p=e+c*m,v=t+u*m,g=Math.max(0,ur(p,v,r),f(p,v)+1.4),x=n*Math.sin(d),y=Math.max(0,g-x,s.lift*h);return{orbit:d,angle:Math.atan2(x+y,m),range:Math.hypot(x+y,m),lift:y}}function Lx(e,t,o,a,n){const i=n?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const f=e+l,c=Math.sin(f),u=Math.cos(f);let h=(1-Math.cos(f-t))*4+Math.abs(l-.095)*.39;if(n){for(let m=4;m<=o+1.5;m+=1.5)if(n(c*m,u*m)){h+=90+(o-m);break}}for(let m=0;m<a.length;m+=3){const p=a[m],v=a[m+1],g=a[m+2],x=p*c+v*u;if(x<1||x>o+g)continue;const y=Math.abs(u*p-c*v),w=g<.15?Math.min(4,1.3+.44*(o-x)):1.07*g+.79,b=Math.max(0,w-y);h+=b**2*Math.min(1,x/12)}h<r&&(r=h,s=f)}return s}function W0(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function V0(e,t,o,a){if(!e)return 0;const n=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(a-90)/120));return Math.min(.82*a,e.height)*(1-n*n*(3-2*n))}function Ix(e,t,o,a,n){const i=t-e.x,r=a-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const f=1.6/l;let c=!1;for(let u=3/l;u<1-3/l;u+=f){const d=n(e.x+i*u,e.z+r*u)>e.y+s*u+1;if(d&&c)return!0;c=d}return!1}function Dx(e,t,o,a,n,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=a/2,f=s*l*l/t;if(r<.2||t<=l+n)return-f;const c=m=>Math.atan2((l+i)*r+m*s,t-(l+i)*s+m*r),u=Math.max(c(-n/2),c(n/2)),d=Math.atan(.84*o*Math.tan(Math.PI/8)),h=Math.tan(Math.max(0,u-d));return-Math.max(f,Math.min(l,t*h/Math.max(.01,r+s*h)))}function Ex(e){let t=0,o=0,a,n;function i(){t&&e(Math.exp(t),a,n),t=o=0}return{flush:i,push(r,s,l,f){Number.isFinite(r)&&(a=s,n=l,t=Math.max(Math.log(5.5/f),Math.min(Math.log(32e3/f),t+r)))},step(r){if(!t){o=0;return}const s=Math.max(1,r),l=Math.sign(t)*Math.max(0,Math.min(Math.abs(t),Math.sign(t)*o)),f=(t-l)*Math.exp(-s/17)+l*Math.exp(-s/7.5);if(Math.abs(f)<15e-5)return i();e(Math.exp(t-f),a,n),t=o=f}}}const E3=["KeyW","KeyA","KeyS","KeyD"];function bf(e){const t=E3.map(o=>e==null?void 0:e.get(o));return t.every(o=>(o==null?void 0:o.length)===1&&o.trim())?t.join("").toUpperCase():"WASD (ZQSD on AZERTY)"}const Fx=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];function Rx(){const e=new Set;return{press(t,o=!1){return t.code==="ShiftLeft"||t.code==="ShiftRight"?(t.repeat||e.add(t.code),!1):!Fx.includes(t.code)&&(o||!E3.includes(t.code))?!1:(t.repeat||e.add(t.code),!0)},release(t){e.delete(t.code)},clear(){e.clear()},get active(){return e.size>Number(e.has("ShiftLeft"))+Number(e.has("ShiftRight"))},step(t,o,a,n,i=!1){const r=Math.min(50,Math.max(0,t))*.001,s=e.has("ArrowLeft")-e.has("ArrowRight"),l=e.has("ArrowUp")-e.has("ArrowDown");(s||l)&&n(s*r*Math.PI*.65,l*r*Math.PI*.4);const f=e.has("KeyD")-e.has("KeyA"),c=e.has("KeyS")-e.has("KeyW");if(!f&&!c)return;const u=e.has("ShiftLeft")||e.has("ShiftRight"),h=(i?u?5:1.7:Math.max(20,o)*(u?3:1))*r,m=f&&c?h*Math.SQRT1_2:h;a(f*m,c*m)}}}function F3(e,t,o,a){const n=Math.cos(t),i=Math.sin(t);e.x+=o*n+a*i,e.z+=-o*i+a*n}function Ux(e,t,o,a){function n(i,r){return ur(i,r,o)<=a(i,r)+1.7}if(n(e,t))return null;for(let i=2;i<=96;i+=2)for(let r=0;r<32;r++){const s=e+i*Math.sin(r*Math.PI/16),l=t+i*Math.cos(r*Math.PI/16);if(n(s,l))return{x:s,z:l}}return!1}function jx(e,t,o){const a=t.doors===1&&Number.isFinite(t.speed)&&t.speed>=0&&t.speed<=1?1:0;let n=e.get(t);if(!n){if(!a&&t.doors!==0)return 0;n={value:a,now:o},e.set(t,n)}const i=o-n.now;return n.now=o,i>=0&&i<.45?a?n.value=Math.min(1,n.value+i/1.18):n.value=Math.max(0,n.value-i/.98):n.value=a,n.value}function N2(){return new Worker(new URL("cabin.worker-i3Iwswai.js",import.meta.url).href,{type:"module"})}function qx(e,t){const{width:o,height:a,signature:n}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==a||i.getUint32(8,!0)!==n||e.byteLength!==12+2*o*a)throw Error("Lightmap and train geometry differ");const r=new po(new Uint8Array(e,12),o,a,Qu);return r.minFilter=r.magFilter=wt,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Wx(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function a(){if(!(o||!e)){o=!0;try{const n=await ke("/carriage-light.bin");if(!n.ok)throw Error("Train lightmap unavailable");const i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=qx(i,e);await dt(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:a}}function Vx(){const e={value:null},t={value:!1};let o,a,n=-1/0;function i(l,f,c,u,d="#e1eff9",h=470){o.font="600 "+u+"px Arial",o.fillStyle=d,o.fillText(l,f,c,h)}function r(l,f,c,u,d){o.fillStyle=d,o.fillRect(l,f,c,u)}function s(l,f,c){if(t.value=!!l,!l)return;if(!o){const g=document.createElement("canvas");g.width=512,g.height=768,o=g.getContext("2d");const x=new Mo(g);x.anisotropy=4,e.value=x}if(c-n<.25&&(a==null?void 0:a.id)===l.id)return;n=c;const u=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),d=l.mode==="train",h=d?Bx(l,f):Cl(l,f),m=[l.id,l.mode,l.line,l.to,u,h].join("/");if((a==null?void 0:a.key)===m)return;if(a={key:m,id:l.id},d){r(0,0,512,768,"#edf1ee");const g="#192837",x="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,g,382),r(0,102,512,3,"#a4abb2"),h>=0){const y=Math.min(4,f.stops.length-h);r(55,153,9,83*(y-1),"#864388");for(let w=0;w<y;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(f.stops[h+w][2],102,b+15,45,g,396)}}else i(l.to||l.line,35,288,54,g,436);r(0,430,512,82,x),i(h>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(u+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const p=l.mode==="tram",v=p?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(u,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let g=0;g<32;g++)r(209+g*9,193,6,26,g*2.5<u?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),h>=0){const g=Math.max(0,h-1),x=Math.min(3,f.stops.length-g);r(35,345,5,(x-1)*60,v);for(let y=0;y<x;y++){const w=y+g===h,b=346+60*y;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?v:"#c6d4de",o.fill(),i(f.stops[g+y][2],69,b+11,34,w?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(u,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),i(l.line,363,597,49,v,114);for(let g=0;g<48;g++)r(37+g*9,711,6,17,g*1.6667<u?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function Cl(e,t){let o=-1,a=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[n,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<a&&(a=s,o=n)}return o}function Bx(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,a=o.findIndex(l=>l[2]==="Lentoasema");if(a<1||o[0][2]!==o.at(-1)[2])return Cl(e,t);const n=e.to===o.at(-1)[2];if(!n&&e.to!=="Lentoasema")return Cl(e,t);const i=n?a:0,r=o.slice(i,n?void 0:a+1);return i+Cl(e,{id:e.id,stops:r})}function Nx(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let n=0;n<354816;n++){o[4*n+3]=255;const i=e[2*n]*256+e[2*n+1];o[4*n]=Math.round(255*(i>>10)/63),o[4*n+1]=Math.round(255*(i>>5&31)/31),o[4*n+2]=Math.round(255*(i&31)/31)}const a=new Tm(o,88,56,72);return a.format=s0,a.magFilter=a.minFilter=wt,a.needsUpdate=!0,a}function $x(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function a(){if(!o){o=!0;try{const n=await ke("/"+e+"-irradiance.bin");if(!n.ok)throw Error("Missing coach light volume");const i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=Nx(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:a}}const Ox=`
uniform highp sampler3D cabLight;
uniform bool litCab;
varying vec3 coachNormal;
vec3 insideLight(vec3 c,vec3 albedo,vec3 pos,vec3 normal,vec3 v,float key,float kind){
#ifdef ARTICULATED
float depth=pos.z+13.77;
float seat=0.;
#else
float depth=pos.z+6.4;
float seat=.614;
#endif
if(!litCab||depth>=1.875||kind==16.)return c;
vec3 N=normalize(coachNormal);
vec3 cell=vec3(pos.x+1.375,pos.y-1.125,depth+.375);
vec3 sampleAt=(cell+N*.048)*32./vec3(88.,56.,72.);
vec3 light=texture(cabLight,sampleAt).rgb;
float ao=smoothstep(.15,.94,light.r);
float openLight=light.g;
float strip=light.b;
float facing=max(0.,dot(N,normalize(vec3(-.32*pos.x,.36,-1.))));
float lateral=smoothstep(.28,1.3,abs(pos.x))*max(0.,N.x*sign(pos.x));
vec3 sky=vec3(.69,.85,1.09)*(.38+1.17*facing)*openLight;
vec3 ceiling=vec3(1.,.928,.81)*strip*(.43+.75*max(N.y,0.));
vec3 base=daylight?vec3(.346,.395,.469):vec3(.236,.224,.211);
vec3 lighting=base*(.34+.87*ao);
if(daylight){
lighting+=sky+vec3(.54,.677,.815)*lateral+.21*ceiling;
lighting+=key*vec3(.98,.85,.67)*min(1.,openLight*1.52+lateral);
}else{
lighting+=ceiling*1.42+openLight*vec3(.192,.273,.466);
float hand=length(vec3(abs(pos.x-seat)-.35,pos.y-1.69,depth-.37));
lighting+=vec3(.084,.282,.541)*exp(-hand*3.48)*(.65+.4*facing);
}
vec3 result=albedo*lighting;
float mask=1.-smoothstep(1.38,1.87,depth);
float rim=pow(1.-clamp(dot(normal,v),0.,1.),3.);
if(kind==22.||kind==25.||kind==26.){

result*=daylight?vec3(1.04,.89,.79):vec3(1.29,1.24,1.21);
result+=albedo*vec3(.094,.133,.188)*(.44+.56*facing)*(1.-openLight);
result+=vec3(.036,.024,.021)*pow(facing,12.)*openLight;
}else{
float edge=pow(max(0.,dot(reflect(-v,normal),vec3(.37,.891,.26))),18.);
result+=vec3(.079,.091,.111)*(rim*.44+edge)*(.11+openLight+strip);
if(kind==17.||kind==24.)result+=.19*c;
if(kind==15. || kind==28.){

vec2 centre=vec2(pos.x-seat, depth-.91);
bool uniformCoat=abs(centre.x)<.26 && centre.y<.13 && centre.y>-.36 && pos.y<1.92;
if(uniformCoat){
float phase=163.*pos.y+28.*abs(centre.x)+84.*depth;
result*=.93+.065*sin(phase)*(1.-smoothstep(1.,3.,fwidth(phase)));
if(albedo.r>.28)result*=daylight?.78:.54;
result+=vec3(.015,.021,.029)*rim;
}
}
}
return mix(c,result,mask);
}`,y1={timber:{value:null},hasTimber:{value:!1}};let $2=!1;function Gx(){$2||($2=!0,new Ju().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=Uo,e.anisotropy=4,y1.timber.value=e,y1.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const Hx=`
uniform sampler2D timber;
uniform bool hasTimber;
vec3 promenadeSurface(vec3 base,vec3 p,float material, vec2 uv){
vec2 q=abs(p.xz);
if(material==27. || material==28.){
float row=floor((q.y-6.1)/1.44);
float age=fract(row*.384+p.z*.013+sign(p.x)*.31);
vec2 wood=vec2((material==27.?p.y:q.y+p.y*.71)*.87+age,p.x*.52+age*3.);
float grain=hasTimber?texture2D(timber,wood).r:.23;
base*=clamp(.19+grain*3.4,.33,1.76)*(.8+.24*age);
if(material==27.){

vec2 m=uv*vec2(2.59,.56);
float dy=.56/3.;
float y=mod(m.y,dy);
float aa=clamp(fwidth(m.y),.0005,.027);
float joint=min(y,dy-y);
base*=.26+.74*smoothstep(.002,.006+aa,joint);
base+=.072*(1.-smoothstep(.0,.004+aa,abs(y-.009)));
float dx=min(m.x,2.59-m.x);
float r=length(vec2(dx-.122,y-dy*.5));
float bolt=1.-smoothstep(.008,.014+aa,r);
base=mix(base,vec3(.39,.42,.43)*(.52+.4*step(y,dy*.5)),bolt);
base*=1.-.33*exp(-abs(r-.016)*320.);
base*=.78+.22*smoothstep(.0,.18,m.y);
}
}else if(material==29.){

float pixels=min(.1,fwidth(p.z)+fwidth(p.x));
vec2 cell=floor(p.xz*114.);
float grit=fract(52.982*fract(dot(cell,vec2(.06711,.005837))));
float wear=hasTimber?texture2D(timber,p.xz*.19).r:.23;
base*=.85+wear*.59+.37*(grit-.5)*(1.-smoothstep(.004,.032,pixels));
base*=1.+.21*(1.-smoothstep(.18,.79,q.x));
float dz=abs(q.y-6.82-1.44*clamp(round((q.y-6.82)/1.44),0.,4.));
float contact=length(max(vec2(abs(q.x-2.04)-1.145,dz-.17),0.));
base*=1.-.64*exp(-contact*6.);

float seam=abs(q.x-.69);
base*=1.-.41*(1.-smoothstep(.004,.01+pixels,seam));
}
return base;
}
`;function Xx(e,t,o,a){if(e.x!==void 0){const n=(t-e.x)*Math.sin(a)+(o-e.z)*Math.cos(a);Math.abs(n)<4&&(e.angle=(e.angle+n/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function Yx(e,t,o,a){const n=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(n>=0&&n<.4)||a>=4)return e.steer=0;if(!n)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=a>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(n*1.6,a)):0;return e.steer+=(s-e.steer)*-Math.expm1(-n*6)}const xa=new n0(-19,19,19,-19,.1,70),Kx=new i0({side:Ze,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let Kr,O2,G2;const gi={deckDepth:{value:null},deckProjection:{value:new pe},shipCenter:{value:new F}};function Zx(e,t,o){gi.shipCenter.value.copy(o.position);const n=o.rotation.y;if(Kr&&Math.abs(G2-n)<.009)return;if(!Kr){const r=_e()?512:1024,s=new yc(r,r,wc);s.compareFunction=Yu,s.minFilter=s.magFilter=wt,Kr=new co(r,r,{format:Ri,depthTexture:s}),O2=new re(t,Kx),gi.deckDepth.value=s}G2=n,xa.position.set(...d0).applyAxisAngle(xa.up,-n).multiplyScalar(23),xa.position.y+=5,xa.lookAt(0,5,0),xa.updateMatrixWorld(),gi.deckProjection.value.multiplyMatrices(xa.projectionMatrix,xa.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(Kr),e.render(O2,xa)}finally{e.setRenderTarget(i)}}function R3(e,t){const o=t==="tram",a=768,n=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(M,A,P,_,...L){const C=e.createLinearGradient(M,A,P,_);return L.forEach((E,j)=>C.addColorStop(j/(L.length-1),E)),C}const l=(M,A,...P)=>s(0,M,0,M+A,...P),f=(...M)=>s(0,0,a,0,...M);function c(M,A,P,_,L,C,E,j=1){const N=new Path2D;return N.roundRect(M,A,P,_,L),u(N,C,E,j),N}function u(M,A,P,_=1){return A&&(e.fillStyle=A,e.fill(M)),P&&(e.lineWidth=_,e.strokeStyle=P,e.stroke(M)),M}function d(M,A,P,_){return u(new Path2D(M),A,P,_)}function h(M,A,P,_,L,C=700){e.fillStyle=L,e.font=C+" "+_+"px Arial, sans-serif",e.textAlign="center",e.fillText(M,A,P)}function m(M,A){c(M-4,A-4,8,8,4,"#121c27"),c(M-3,A-3,6,6,3,l(A-3,6,"#d1d6d5","#51606b")),c(M-1.6,A-.7,3.2,1.4,.4,"#29323d")}function p(M,A,P,_){e.save(),e.translate(M,A),e.scale(P,P),e.lineWidth=3.1,e.strokeStyle=_;for(let L=0;L<3;L++)e.beginPath(),e.ellipse(0,0,27,11,L*Math.PI/3,0,Math.PI*2),e.stroke();h("HSL",61,-2,25,_,800),h("HRT",61,22,25,_,800),e.restore()}function v(M,A,P,_){c(M-4,A-4,P+8,_+8,6,"#131924","#677381",1.3);const L=c(M,A,P,_,4,l(A,_,"#ca1120","#ff4644","#dc0716","#990912"));i.push(L);for(let C=M+4;C<M+P-2;C+=6)c(C,A+_*.3,3,_*.32,1,"#ffaf84")}function g(M,A,P,_){const L=e.createRadialGradient(M,A,0,M,A,P);L.addColorStop(0,_?"#91111c":"#5f6361"),L.addColorStop(.54,_?"#bd1421":"#9d9685"),L.addColorStop(.66,_?"#ff4834":"#eec483"),L.addColorStop(.82,_?"#ff1322":"#dd822b"),L.addColorStop(1,_?"#710f1e":"#4a2d21");const C=c(M-P,A-P,2*P,2*P,P,L,"#080f17",3);_&&i.push(C);for(let E=0;E<16;E++){const j=E*Math.PI/8;c(M+P*.75*Math.sin(j)-1.9,A+P*.75*Math.cos(j)-1.9,3.8,3.8,2,_?"#ff9b85":"#f2a14e")}}const x="#111922",y=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=f("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=f("#005d48","#007357","#04785a","#007354","#00553f"),z=l(590,75,"#ffe28a","#ffc239","#e9a426"),k=l(838,19,"#485563","#a2b0b9","#505a60");c(0,0,a,n,0,o?b:w),c(0,0,a,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),c(0,41,a,6,0,x),c(0,47,a,134,0,y),c(72,57,624,116,12,"#080d12","#29323a",2),c(78,64,612,102,5,"#060a0d");for(const M of[38,678])v(M,17,52,10);function S(M){c(355,M,58,22,9,"#101a23","#586572",1.7),c(374,M+1,20,20,10,"#070b13","#75818a"),c(379,M+5,9,9,5,"#29465a"),c(380,M+5,4,4,2,"#b6d2e7")}if(o){d("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",y),d("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",z,"#74541f",2);const M=d("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(M),e.save(),e.clip(M);for(const A of[86,171,500,585])c(A,421,91,157,24,"#162837","#25394a",5),c(A+7,435,77,126,17,"#192e42");for(const A of[151,602])c(A,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),c(A-8,207,27,13,4,"#15232b");for(let A=0;A<15;A++)c(67,238+A*19,634,1,0,"#67706c55");e.restore(),S(176),v(286,595,196,10);for(const A of[92,676])c(A-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),c(A-38,670,76,122,36,x,"#6e8685",2),g(A,706,29,!0),g(A,763,21,!1),c(A-28,819,56,12,5,"#a62128","#550c11",2);p(353,714,.98,"#f8f6df"),c(176,761,416,92,11,"#176249","#003f36",3),c(180,765,408,85,9,b,"#4d9881",1.5);for(const A of[200,568])m(A,779),m(A,838),c(A+9,790,25,7,3,"#183730");c(302,782,164,92,15,"#123e35","#0a2c25",3),c(315,790,138,84,12,"#142026"),c(324,801,120,59,9,l(801,59,"#455058","#12191e")),c(348,808,72,48,13,"#080f14","#677277",3),c(360,820,48,22,6,"#55626a","#292f32",3),c(0,856,a,9,0,"#e7b847"),c(0,865,a,31,0,l(865,31,"#263638","#101e21"))}else{c(0,171,a,445,0,y),c(0,606,a,52,0,w),c(0,600,a,7,0,"#232e37");const M=c(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(M),e.save(),e.clip(M);for(const A of[100,221,342,463,584])c(A,390,93,131,18,"#0e1f31","#364354",5),c(A+7,396,80,121,15,"#243a50");for(const A of[180,577])c(A,202,9,180,4,"#465059");for(let A=230;A<470;A+=18)c(83,A,602,1,0,"#7f706355");e.restore(),S(173),v(269,509,230,12),c(106,535,556,58,8,"#080f16","#24313a",2);for(let A=0;A<5;A++){const P=538+A*11;c(114,P,540,6,2,l(P,6,"#5b6870","#26313a","#151f28"))}for(const A of[205,381,558])c(A,536,5,55,1,"#151f27");c(105,620,558,186,8,"#9ca8af","#68747e",2),c(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const A of[129,639])m(A,644),m(A,786),c(A-8,710,16,30,3,"#56616a"),c(A-5,711,10,24,2,"#bec8cd");p(328,683,1.34,"#007fc5"),d("M463 705H492Q508 705 508 689V685",null,"#1488be",6),c(494,661,28,25,8,"#1488be");for(const A of[500,511])c(A,649,5,16,2,"#1488be");for(const A of[62,706])c(A-35,584,70,222,31,"#151c25","#384a53",3),c(A-29,591,58,207,27,"#35111a"),g(A,623,25,!0),g(A,682,22,!1),c(A-21,715,42,18,6,"#b8c5cb","#51565b",2),v(A-22,746,44,37);c(0,809,a,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),c(0,870,a,26,0,l(870,26,"#253341","#111821"));for(const A of[59,709])c(A-34,831,68,16,5,"#b12329","#64141c",2);c(287,742,194,61,7,"#182631"),c(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),c(295,748,18,42,1,"#164f9a"),h("FIN",304,782,9,"#fff");for(const A of[323,339,355,393,409,425])c(A,758,11,22,2,"#5c6872");c(375,768,11,4,1,"#49555f"),c(253,820,262,14,5,k);for(const A of[143,229,539,625])m(A,841)}e.globalCompositeOperation="destination-out";for(const[M,A]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-A/255)+")";for(const P of M)e.fill(P)}e.restore()}const Tl=[];function qa(e,t,o){const a={value:null};return Tl.push(Rs(()=>{a.value=U3(e,t,o)})),a}function U3(e,t,o){const a=document.createElement("canvas");a.width=e,a.height=t;const n=a.getContext("2d",pm?{willReadFrequently:!0}:void 0);o(n);const i=new Mo(a);return i.wrapS=Uo,i.anisotropy=4,i}function Ys(e,t,...o){const a=e.createLinearGradient(0,0,0,t);o.forEach((n,i)=>a.addColorStop(i/(o.length-1),n)),e.fillStyle=a}const Qx=qa(1024,256,e=>{Ys(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),Ys(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let a=0;a<2;a++){const n=o+39+a*73;[1,4,8].includes(t*2+a)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(n+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(n+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(n,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(n+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(n+12,161,34,6)}}}),j3={value:U3(1024,256,e=>{Ys(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,a=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,a,64,178-a),e.fillStyle="#3c4657",e.fillRect(o,a,64,7);for(let n=a+13;n<145;n+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+n)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,n,9,12)}})},Jx=qa(2048,128,e=>{Ys(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),ey=qa(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),ty=qa(768,896,e=>R3(e,"bus")),oy=qa(768,896,e=>R3(e,"tram")),ay=qa(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<dd.length;t++)e.fillText(dd[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),q3=`
attribute vec4 offsets,grades;
vec2 railPair(vec4 values,float z){
float q=abs(z)/${(zi/4).toFixed(3)};
vec2 ends=z<0.?values.yx:values.zw;
return q<1.?vec2(0.,ends.x):ends;
}
float railShift(vec2 pair,float z){
float q=abs(z)/${(zi/4).toFixed(3)};
return mix(pair.x,pair.y,q<1.?q:q-1.);
}
`,jt=new G({uniforms:{daylight:U,..._n,...me,...k0,...li,waveTime:Ve,stern:qa(768,128,e=>{Ys(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:qa(768,922,$m),busBack:ty,tramBack:oy,digits:ay,interior:Qx,skyline:j3,panel:Jx,condenser:ey},vertexShader:`
#if defined(ARTICULATED) && defined(USE_INSTANCING)
attribute vec2 hinges;
#endif
#if defined(EMU) && defined(USE_INSTANCING)
 ${q3}
#endif
uniform float waveTime;
attribute vec4 coat;
#ifdef BUS_BODY
attribute float doorSlide;
#endif
#ifdef CARRIAGE
uniform bool faceReady;
varying vec3 restHead;
flat varying vec2 identity;
#endif
#ifdef CABIN
varying vec3 coachNormal;
attribute vec4 motion;
uniform bool faceReady;
varying vec3 restHead;
flat varying vec2 identity;
flat varying float row;
attribute vec4 fleetCode;
#endif
#if defined(USE_INSTANCING) && defined(ROUTE_SIGN)
attribute vec4 lineCode;
#endif
#ifdef DECK
flat varying float onDeck;
uniform vec3 shipCenter;
#endif
flat varying vec4 service;
varying vec3 tint,N,V,local;
varying vec2 mapUV;
varying float lateralView;
#ifdef EMU
flat varying vec2 roofCast;
#ifdef CARRIAGE
varying float acrossView;
flat varying vec3 carriageRight;
#endif
#endif
flat varying float finish;
void main(){
mat4 m=modelMatrix;
#if defined(USE_INSTANCING) && defined(ROUTE_SIGN)
service=lineCode;
#else
service=vec4(0.);
#endif
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
#ifdef DECK
onDeck=float(distance(m[3].xyz,shipCenter)<.1);
#endif
#ifdef EMU
roofCast=-vec2(dot(m[0].xz,vec2(.72,.54)),dot(m[2].xz,vec2(.72,.54)));
#endif
vec3 p=position,nn=normal;
#ifdef BUS_BODY
if(coat.a>=64.){
bool leading=coat.a>=128.;
p.x-=(leading?.235:.105)*smoothstep(0.,.26,doorSlide);
p.z+=(leading?1.408:.741)*smoothstep(.24,1.,doorSlide);
}
#endif
#ifdef CABIN
coachNormal=normal;
row=motion.z;
if(coat.a==21.)service=fleetCode;
if(coat.a==14.){
vec2 axle=vec2(.512,sign(p.z)*3.86);
float cs=cos(motion.x),sn=sin(motion.x);
mat2 roll=mat2(cs,sn,-sn,cs);
p.yz=axle+roll*(p.yz-axle);
nn.yz=roll*nn.yz;
}
#ifndef ARTICULATED


if(coat.a==26.||coat.a==27.||coat.a==28.){
vec3 axis=vec3(0.,sin(.83),cos(.83));
vec3 hub=vec3(.614,1.585,-5.907);
float angle=motion.w*(coat.a==28.?smoothstep(.085,.297,-p.z-5.49):1.);
float c=cos(angle),s=sin(angle);
vec3 q=p-hub;
p=hub+c*q+s*cross(axis,q)+(1.-c)*axis*dot(axis,q);
nn=c*nn+s*cross(axis,nn)+(1.-c)*axis*dot(axis,nn);
}
#endif
bool head=coat.a>=22.&&coat.a<=25.;
float seat=floor(uv.x);
float seed=fract(seat*.618034+motion.y);
restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-22.25);
float blinkPhase=waveTime*(.217+.093*seed)+seed*31.7;
identity=vec2(min(15.,floor(seed*16.)),1.-smoothstep(.004,.023,abs(fract(blinkPhase)-.5)));
if(coat.a==23.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
if(head&&seat==200.){
#ifdef ARTICULATED
vec2 pivotHead=vec2(0.,-12.89);
#else
vec2 pivotHead=vec2(.614,-5.52);
#endif
float turn=.049*sin(waveTime*.87+seed*51.)+.104*pow(max(0.,sin(waveTime*.54+seed*7.)),18.);
mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
p.xz=pivotHead+rot*(p.xz-pivotHead);
nn.xz=rot*nn.xz;
}
if(coat.a==19.||(head&&seat<200.)){
if(seed<.14){gl_Position=vec4(0.,0.,2.,1.);return;}
float tilt=head?.94:smoothstep(.22,.96,uv.y);
p.z+=.028*tilt*sin(waveTime*(.81+seed)+seed*31.);
p.x+=.014*tilt*cos(waveTime*1.52+seed*17.);
}
#endif
#ifdef CARRIAGE
restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-22.25);
float seatSeed=fract(floor(uv.x)*.618034+(service.x>=128.?0.:.328));
float phase=waveTime*(.219+.084*seatSeed)+seatSeed*23.;
identity=vec2(floor(16.*seatSeed),1.-smoothstep(.004,.023,abs(fract(phase)-.5)));
if(coat.a==23.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
if((coat.a>=22.&&coat.a<=25.)||coat.a==41.){
if(service.x<128. && seatSeed<.41){gl_Position=vec4(0.,0.,2.,1.);return;}
float weight=coat.a==41.?smoothstep(.14,.55,uv.y):1.;
p.z+=.013*weight*sin(phase*4.);
p.x+=.008*weight*cos(phase*6.);
}
#endif
#ifdef DECK
if(coat.a==15.){
float lean=smoothstep(5.43,6.21,p.y);
p.x+=.025*lean*sin(waveTime*.89+uv.x);
p.z+=.021*lean*cos(waveTime*1.19+uv.x*2.7);
}
#endif
if(coat.a==11.){
float phase=uv.x*9.-waveTime*6.2+uv.y;
float fold=sin(phase)+.27*sin(phase*2.7);
p+=uv.x*vec3(-.14*fold,.07*sin(phase*.56)-.16,.11*fold);
nn.xz+=sign(nn.z)*vec2(.45,.56)*uv.x*cos(phase);
}
#if defined(ARTICULATED) && defined(USE_INSTANCING)
float pivot=sign(p.z)*4.6666667;
float bend=(p.z<0.?hinges.x:hinges.y)*smoothstep(4.44,4.89,abs(p.z));
float cs=cos(bend),sn=sin(bend);
mat2 joint=mat2(cs,-sn,sn,cs);
p.xz=joint*(p.xz-vec2(0.,pivot))+vec2(0.,pivot);
nn.xz=joint*nn.xz;
#endif
#if defined(EMU) && defined(USE_INSTANCING)


float wheelbase=${(zi/4).toFixed(3)};
vec2 lateral=railPair(offsets,p.z),vertical=railPair(grades,p.z);
p.x+=railShift(lateral,p.z);
p.y+=railShift(vertical,p.z);
nn.z-=dot(nn.xy,vec2(lateral.y-lateral.x,vertical.y-vertical.x))*sign(p.z)/wheelbase;
#endif
vec4 wp=m*vec4(p,1.);
N=mat3(m)*nn;
V=cameraPosition-wp.xyz;
lateralView=dot(V,m[2].xyz);
#ifdef CARRIAGE
acrossView=dot(V,m[0].xyz);
carriageRight=m[0].xyz;
#endif
local=position;mapUV=uv;
tint=coat.rgb;finish=coat.a;
#if defined(CABIN) || defined(CARRIAGE)
finish=floor(coat.a);
if(coat.a==24.&&faceReady){
if(identity.x<8.)tint*=.44;
if(identity.x==11.||identity.x==13.||identity.x==15.)tint=mix(tint,vec3(.143,.132,.107),.78);
}
#endif
#if defined(BUS_BODY) || defined(PREVIEW)
if(coat.a>=64.)finish=mod(coat.a,64.);
#endif
gl_Position=projectionMatrix*viewMatrix*wp;
}`,fragmentShader:`
#ifdef DECK
 ${Hx}
uniform highp sampler2DShadow deckDepth;
uniform mat4 deckProjection;
#endif
uniform bool daylight;
uniform sampler2D stern,interior,skyline,panel,condenser,trainCab,busBack,tramBack,digits;
#ifdef EMU
uniform sampler2D trainDisplay;
#ifdef CARRIAGE
uniform sampler2D instruments;
uniform bool riding;
uniform sampler2D carriageLight;
uniform bool litCarriage;
varying vec3 restHead;
flat varying vec2 identity;
 ${l1}
#endif
#endif
#if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
#define ROAD_FRONT
uniform sampler2D frontDisplay;
#ifdef CABIN
uniform sampler2D nearbyDisplay;
varying vec3 restHead;
flat varying vec2 identity;
 ${l1}
 ${Ox}
uniform sampler2D instruments;
uniform bool riding;
flat varying float row;
#endif
#endif
uniform samplerCube streetscape;
uniform vec3 probeEye;
uniform float probeWeight;
#ifdef DECK
flat varying float onDeck;
uniform vec3 shipCenter;
#endif
flat varying vec4 service;
 ${we}
 ${fr}
varying vec3 tint,N,V,local;
varying vec2 mapUV;
varying float lateralView;
#ifdef EMU
flat varying vec2 roofCast;
#ifdef CARRIAGE
varying float acrossView;
flat varying vec3 carriageRight;
#endif
#endif
flat varying float finish;
#ifdef EMU
float linkShadow(vec2 p,vec2 a,vec2 b,float radius,float blur){
vec2 axis=b-a;
float t=clamp(dot(p-a,axis)/max(.0001,dot(axis,axis)),0.,1.);
return 1.-smoothstep(radius*.5,radius+blur,length(p-a-t*axis));
}
float collectorShadow(vec2 p,float h,float blur){
float occlusion=0.;
for(int i=0;i<2;i++){
float s=i==0?-1.:1.;
vec2 foot=vec2(.56*s,-7.95)+roofCast*(4.411-h);
vec2 elbow=vec2(.56*s,-10.51)+roofCast*(5.02-h);
vec2 head=vec2(.41*s,-8.25)+roofCast*(5.635-h);
occlusion=max(occlusion,linkShadow(p,foot,elbow,.054,blur));
occlusion=max(occlusion,linkShadow(p,elbow,head,.035,blur+.015));
vec2 q=p-roofCast*(5.76-h);
occlusion=max(occlusion,linkShadow(q,vec2(-.99,-8.25+.171*s),vec2(.99,-8.25+.171*s),.041,blur+.026));
}
return occlusion;
}
#endif
 ${nh}
void main(){
vec3 n=normalize(N),v=normalize(V);
vec3 sun=daylight?${u0}:normalize(vec3(-.6,.8,-.4));
float beam=1.;
#ifndef PREVIEW
if(daylight)beam=exposureAt(cameraPosition-V,n,1.);
#endif
#ifdef DECK
if(daylight && onDeck>.5){
vec3 uvw=(deckProjection*vec4(local,1.)).xyz*.5+.5;
uvw.z-=.00038;
vec3 d=vec3(.00089,.00039,0.);
vec3 e=vec3(-d.y,d.x,0.);
beam*=.25*(texture(deckDepth,uvw+d)+texture(deckDepth,uvw-d)+texture(deckDepth,uvw+e)+texture(deckDepth,uvw-e));
}
#endif
float key=max(0.,dot(n,sun))*beam;
vec3 r=reflect(-v,n);
float fres=pow(1.-clamp(dot(v,n),0.,1.),4.);
float h=local.y;
vec3 albedo=tint;
if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;
if(finish==9.){
#ifndef ROUTE_SIGN
albedo=texture2D(stern,mapUV).rgb;
albedo*=albedo;
#endif
}else if(finish==11.){
vec2 bars=abs(mapUV*vec2(18.,11.)-vec2(6.5,5.5));
albedo=mix(vec3(.004,.04,.22),vec3(.92),smoothstep(1.42,1.56,min(bars.x,bars.y)));
}
bool cab=finish==8.;bool rear=finish==6.||finish==7.||cab;
float glassFraction=0.,emission=0.;
if(rear){


#ifdef EMU
vec4 layer=texture2D(trainCab,mapUV);
#elif defined(ARTICULATED)
vec4 layer=texture2D(tramBack,mapUV);
#elif defined(ROUTE_SIGN)
vec4 layer=texture2D(busBack,mapUV);
#else
vec4 layer=cab?texture2D(trainCab,mapUV):finish==6.?texture2D(tramBack,mapUV):texture2D(busBack,mapUV);
#endif
albedo=layer.rgb*layer.rgb;
glassFraction=1.-smoothstep(.06,.14,abs(layer.a-.706));
emission=1.-smoothstep(.44,.55,layer.a);
}
#ifdef CABIN
if(rear&&glassFraction>.48&&mapUV.y>.32&&mapUV.y<.815)discard;
#endif
#ifdef GLAZING
if(rear&&(glassFraction<=.48||mapUV.y<=.32||mapUV.y>=.815))discard;
#endif
if(finish==3.) {
vec2 panelUV=vec2(local.z/12.8+.5,(h-.32)/.72);
if(local.x<0. && abs(panelUV.x-.365)<.065)panelUV.x=.73-panelUV.x;
albedo=texture2D(panel,panelUV).rgb;
albedo*=albedo;
float wheel=distance(vec2(abs(local.z),h),vec2(3.86,.512));
albedo*=.19+.81*smoothstep(.57,.71,wheel);
}
#ifdef ROAD_FRONT
if(finish==20.){
vec3 logo=texture2D(panel,mapUV).rgb;
albedo=mix(tint,vec3(.94),smoothstep(.17,.91,logo.r));
}
#endif
if(finish==4.){
albedo=texture2D(condenser,mapUV).rgb;
albedo*=albedo;
}
vec3 ambient=daylight?vec3(.44,.55,.69):vec3(.19,.28,.46);
vec3 direct=daylight?vec3(.71,.64,.53):vec3(.43,.36,.25);
float ao=.48+.52*smoothstep(.19,1.3,h);
#ifdef EMU
if(h>3.97 && finish==0.){


vec2 p=local.xz;
vec2 cell=p*vec2(8.,1./1.14);
vec2 aa=fwidth(cell);
vec2 seam=abs(fract(cell+.5)-.5);
vec2 rib=(1.-smoothstep(vec2(.012),vec2(.045)+aa,seam))*(1.-smoothstep(.15,.55,aa));
float stain=sin(p.x*21.+sin(p.y*2.7))*.033+sin(p.y*7.+.7*sin(p.x*3.))*.038;
albedo*=.92+stain;
if(h<4.03 && abs(p.x)<.94){
albedo*=.79+.18*rib.x+.43*rib.y;
vec2 foot=vec2(abs(p.x)-.56,abs(p.y+9.)-1.07);
ao*=1.-.73*exp(-dot(foot,foot)*21.);
ao*=1.-.27*exp(-abs(foot.x)*5.)*(1.-smoothstep(.0,.45,foot.y));
}
if(daylight && h<4.39 && p.y> -12. && p.y< -6. && n.y>.55){
float footprint=max(aa.x*.125,aa.y*1.14);
float occlusion=collectorShadow(p,h,.018+min(.16,footprint))*(1.-smoothstep(.07,.28,footprint));
key*=1.-occlusion;
ao*=1.-.24*occlusion*beam;
}
if(h>4.38)albedo*=.81+.32*abs(n.y);
}
#endif
#ifdef DECK
albedo=promenadeSurface(albedo,local,finish,mapUV);
vec2 side=abs(local.xz);
float ceiling=clamp(min(4.0-side.x,14.22-side.y)*2.,0.,1.)*smoothstep(2.,4.6,h)*(1.-step(4.65,h));
float bridge=clamp(min(3.55-side.x,3.8-side.y),0.,1.)*smoothstep(4.8,7.5,h)*(1.-step(7.5,h));
ambient*=1.-.53*ceiling-.45*bridge;
if(!daylight){
float glow=length(vec3(abs(side.x-2.99),h-4.41,side.y-13.57));
ambient+=vec3(.82,.53,.23)*exp(-1.28*glow);
}
#endif
vec3 c=albedo*(ambient*(.87+.28*n.y)+direct*key)*ao;
#if !defined(PREVIEW) && !defined(DECK)
if(!daylight)c+=localLamp(cameraPosition-V,n,v,.92)*(albedo*.87+.04)*ao;
#endif
float spec=max(0.,dot(r,sun))*beam;
#ifdef DECK
if(finish==15.)spec*=.1;
#endif
c+=vec3(.69,.75,.81)*pow(spec,58.)*.6;
if(finish==13. || finish==1. || finish==10. || finish==5. || glassFraction>.001){

vec2 st=vec2(atan(r.x,r.z)*.63662,.48+r.y*.54+.12*(h-2.));
#ifdef GLAZING


vec3 env=texture2D(skyline,st,3.8*(1.-smoothstep(4.,9.,length(V)))).rgb;
#else
vec3 env=texture2D(skyline,st).rgb;
#endif
env*=env;
#ifndef PREVIEW
vec3 delta=cameraPosition-V-probeEye;
if(probeWeight>.0&&length(delta)<50.){

vec3 direction=normalize(r+delta*.033);
float edge=1.-smoothstep(.84,1.,abs(direction.y)/max(.001,max(abs(direction.x),abs(direction.z))));
vec4 real=textureCube(streetscape,direction);
#ifdef GLAZING


if(length(V)<7.){
vec3 u=normalize(vec3(direction.z,0.,-direction.x))*.0064;
vec3 t=cross(direction,u);
vec3 a=.87*u+.5*t,b=.87*t-.5*u;
real=real*.28+.18*(textureCube(streetscape,direction+a)+textureCube(streetscape,direction-a)
+textureCube(streetscape,direction+b)+textureCube(streetscape,direction-b));
}
#endif
vec3 sky=daylight?vec3(.59,.72,.83):vec3(.032,.065,.114);
vec3 street=mix(vec3(.24,.23,.21),sky,smoothstep(-.31,.04,direction.y));


vec3 colour=street+edge*(real.rgb-real.a*street);
env=mix(env,colour*colour*(daylight?1.:3.4),probeWeight*(1.-smoothstep(20.,50.,length(delta))));
}
#endif
#ifdef GLAZING
float incidence=abs(dot(v,n));
float edgeFade=pow(1.-clamp(incidence,0.,1.),3.);
float strip=pow(max(0.,dot(r,sun)),98.);
vec3 tintGlass=daylight?vec3(.015,.044,.061):vec3(.006,.014,.026);
vec3 shine=env*(daylight?.72:.194);
float alpha=(daylight?.46:.275)+.39*edgeFade;
if(!gl_FrontFacing){alpha=.73;shine*=.29;}
bool onboard=service.x>=128. && length(V)<1.9 && !gl_FrontFacing;
if(onboard){alpha=.085+.14*edgeFade;shine*=.24;}
vec3 coated=tintGlass+shine*(.47+.53*edgeFade)+strip*.31*beam;
#ifdef EMU
if(!gl_FrontFacing){

float across=max(.05,abs(dot(n,v)));
float slope=-v.y/across;
float y=h+slope*1.59;
float z=local.z-lateralView/max(.01,length(V)*across)*1.59;
float led=(1.-smoothstep(.021,.055,abs(y-2.95)))*(1.-smoothstep(.43,.49,abs(fract(z/1.69)-.5)));
float rack=1.-smoothstep(.018,.056,abs(h+2.6*slope-2.68));
float film=exp(-abs(y-2.91)*3.);
coated+=vec3(1.,.823,.614)*(.5*led+.13*rack+.093*film);
alpha+=daylight?.04:.17;
}
#endif
if(rear)coated+=albedo*.25;

#ifdef ARTICULATED
bool screen=local.z < -14.;
#else
bool screen=local.z < -6.4;
#endif
#ifdef EMU
screen=false;
if(!gl_FrontFacing){alpha=.136+.24*edgeFade;shine*=.52;}
else alpha=(daylight?.405:.257)+.38*edgeFade;
#endif
if(screen){
alpha*=.83+.17*edgeFade;
vec2 margin=min(mapUV,1.-mapUV)*vec2(2.,1.21);
float rim=1.-smoothstep(.017,.043,min(margin.x,margin.y));
float shade=smoothstep(.71,.99,mapUV.y);
coated=mix(coated,vec3(.003,.011,.016)+shine*.12,max(rim,.52*shade));
alpha=mix(alpha,.96,max(rim,.33*shade));
}
if(onboard&&screen){


vec2 glass=vec2(local.x,h-1.29);
float radius=length(glass);
float smear=smoothstep(.98,1.12,radius);
float arcs=.5+.5*cos(radius*345.+.42*sin(radius*131.));
vec2 dotUV=glass*98.;
vec2 cell=floor(dotUV);
float seed=fract(sin(dot(cell,vec2(16.197,75.61)))*4371.53);
float dust=step(.956,seed)*(1.-smoothstep(.017,.169,length(fract(dotUV)-vec2(seed*.56,fract(seed*49.)))));
alpha+=.037*smear+.013*arcs+.19*dust;
coated+=vec3(.195,.183,.16)*dust+.038*smear;
}
gl_FragColor=vec4(coated,alpha);
gl_FragColor=sRGBTransferOETF(gl_FragColor);
return;
#endif
vec2 cabinUV=vec2((local.z-.74*lateralView/length(V))/8.9,(h-1.42)/1.31);
if(finish==10.) cabinUV=vec2((local.z+local.x)/8.9+.08*v.x,mapUV.y);
vec3 cabin=texture2D(interior,cabinUV).rgb;
cabin*=cabin;
vec3 light=daylight?vec3(.42,.54,.64):vec3(1.,.73,.42);
vec3 original=c;
c=albedo*(rear?1.06:.25)+(finish==5.?cabin*light:vec3(.003));
#if defined(ROUTE_SIGN) && !defined(EMU)

if(finish==1. && abs(n.y)<.5){
float bay=local.z/1.49;
float mullion=1.-smoothstep(.035,.035+max(.01,fwidth(bay)),abs(fract(bay)-.5));
c+=cabin*light*(1.-mullion)*.58;
env*=1.-.7*mullion;
}
#endif
if(finish==10.){
c=(.04+cabin)*(daylight?vec3(.16,.29,.34):vec3(1.55,1.03,.54));
env*=.48;
}
if(rear){
float paneX=(mapUV.x-.5)*2.;
float cabinWidth=abs(paneX);
float depth=smoothstep(.44,.8,mapUV.y);
c+=vec3(.98,.786,.49)*smoothstep(.707,.722,mapUV.y)*(1.-smoothstep(.743,.752,mapUV.y))*(.1+.4*cabinWidth);
c+=texture2D(interior,vec2(paneX*.163+.45-.05*dot(v,n),depth)).rgb*light*.058;
env*=.39+.32*depth;
}
c=mix(c,env*(daylight?.83:.25),.34+.56*fres);
c+=.013*vec3(.7,.95,1.)+.43*pow(spec,120.);
if(rear)c=mix(original,c,glassFraction);
}else if(finish==2.) c=tint*(daylight?.76:1.75);
else c+=vec3(.6,.79,1.)*(.018+.12*fres)*smoothstep(-.28,.56,r.y);
#ifdef CABIN
if((finish>=15. && finish<20.)||finish>=22.){
if(faceReady&&finish==22.){


vec3 neutral=identity.x<3.?vec3(.663,.48,.408):vec3(.758,.582,.531);
vec3 detail=complexion(restHead,neutral,identity)/neutral;
albedo*=pow(clamp(detail,vec3(.07),vec3(1.68)),vec3(1.87));
}
vec3 fill=daylight?vec3(.68,.76,.82):vec3(1.,.844,.63);
float lightBar=1.-smoothstep(.0,.83,abs(abs(local.x)-.59));
float falloff=smoothstep(.88,2.5,h);
float diffuse=.57+.32*n.y+.24*falloff+.19*lightBar;
c=albedo*fill*diffuse;
if(daylight)c+=albedo*key*.23;
if(finish==22.||finish==25.||finish==26.) {
c*=vec3(1.09,1.08,1.06);
if(!daylight)c+=albedo*vec3(.14,.211,.342)*max(0.,-n.y+.34);
}
c=insideLight(c,albedo,local,n,v,key,finish);
if(finish==24.) {


#ifdef ARTICULATED
float sweep=-1.;
#else
float sweep=1.;
#endif
float t=local.y-2.067;
float u=local.x+sweep*(.49*t+2.7*t*t)+.002*sin(111.*local.y);
float phase=491.*u+1.8*sin(165.*u)+.67*sin(394.*u+local.y*92.);
float fine=1210.*u+2.*sin(phase);
float locks=sin(phase)*(1.-smoothstep(.95,3.8,fwidth(phase)));
float fibre=sin(fine)*(1.-smoothstep(.95,3.8,fwidth(fine)));
float satin=pow(max(0.,dot(normalize(coachNormal),normalize(vec3(.24,.56,-1.)))),12.);
c*=.71+.135*locks+.215*fibre+.22*max(0.,n.y);
c+=vec3(.018,.016,.014)*satin*(1.+.44*locks+.57*fibre);
}
if(finish==22. && faceReady){

float x=abs(restHead.x), y=restHead.y;
float eye=1.-smoothstep(.003,.010,abs(y-1.665));
eye*=1.-smoothstep(.008,.018,abs(x-.032));
eye*=smoothstep(.06,.099,restHead.z)*(1.-identity.y);
c*=1.-.33*eye;
vec2 shine=vec2(restHead.x-sign(restHead.x)*.032+.002,y-1.667);
c+=vec3(.55,.64,.76)*eye*(1.-smoothstep(.0005,.0018+fwidth(y)*.44,length(shine)));
}
if(finish==16.){
c=albedo*(daylight?1.:1.55);
if(riding&&service.x>=128.&&h<2.1&&coachNormal.z>.71){
#ifdef ARTICULATED
float band=abs(local.x)<.21?2.:local.x>0.?1.:0.;
#else
float band=local.x>.44?2.:0.;
#endif
vec2 q=vec2(mapUV.x,(2.-band+mapUV.y)/3.);
vec3 lcd=texture2D(instruments,q).rgb;
c=lcd*lcd*(daylight?1.06:.86)+vec3(.003,.008,.012);
c+=vec3(.024,.037,.052)*pow(1.-abs(dot(v,n)),2.);
}
}
if(finish==30.){

float x=abs(local.x), groove=abs(fract(local.z*.71)-.5);
float joint=1.-smoothstep(.0008,.0018+fwidth(groove),groove);
float wear=1.-smoothstep(.07,.38,x);
float bar=exp(-19.*abs(x-.59));
c=c*(.55+.45*wear-.21*joint)+vec3(.034,.031,.027)*bar*fres;
}
if(finish==29. || finish==17.){


vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
float det=abs(du.x*dv.y-du.y*dv.x);
vec3 dx=dFdx(local), dy=dFdy(local);
vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
vec2 edge=min(mapUV,1.-mapUV)*size;
float d=min(edge.x,edge.y);
float aa=max(.0006,.6*fwidth(d));
if(finish==29.){
float lip=1.-smoothstep(.0012-aa,.0012+aa,d);
float bevel=min(1.,.0018/aa)*lip;
float glint=edge.y<edge.x ? mapUV.y : .39;
c+=vec3(.042,.051,.06)*bevel*(glint-.19);
if(min(size.x,size.y)>.11){

float radius=length(edge-.012);
float screw=1.-smoothstep(.004-aa,.004+aa,radius);
c=mix(c,vec3(.009)+.047*step(.012,edge.y)*smoothstep(.001,.002,abs(edge.x-edge.y)),screw*min(1.,.002/aa));
}
}else{
float seam=1.-smoothstep(.0008,.0016+aa,abs(d-.009));
c*=1.-.56*seam*min(1.,.002/aa);
vec2 weave=vec2(local.x+local.y,local.y-local.x)*187.;
c*=1.+.17*sin(weave.x)*sin(weave.y)*(1.-smoothstep(1.,3.,length(fwidth(weave))));
}
}
}
#endif
if(rear||finish==18.||finish==12.||finish==21.){
c=mix(c,albedo*(daylight?1.13:2.14),emission);
#ifdef EMU
if(service.x>=128.){

vec2 uv=(mapUV-vec2(.5,.869))/vec2(.462,.077)+.5;
vec3 signColour=texture2D(trainDisplay,clamp(uv,.0,1.)).rgb;
if(all(lessThan(abs(uv-.5),vec2(.5)))) c=signColour*(daylight?1.18:2.);
}else{
#endif
float count=1.+step(.5,service.y)+step(.5,service.z)+step(.5,service.w);
vec2 grid=(cab?(mapUV-vec2(.5,.869))*vec2(13.,12.):(mapUV-vec2(.5,.871))*vec2(12.,9.85))+vec2(.5*count,.5);
if(finish==18.){
grid=(mapUV-.5)*vec2(4.32,1.08)+vec2(.5*count,.5);
c=vec3(.003,.005,.006);
}
if(finish==12.){
grid=(mapUV-.5)*vec2(10.,1.24)+vec2(.5*count,.5);
c=vec3(.002,.004,.006);
}
if(finish==21.)grid=(mapUV-.5)*vec2(4.,1.)+vec2(.5*count,.5);
float id=mod(service[clamp(int(floor(grid.x)),0,3)],128.);
vec2 st=(vec2(mod(id,8.),5.-floor(id/8.))+fract(grid))/vec2(8.,6.);
float led=textureGrad(digits,st,dFdx(grid)/vec2(8.,6.),dFdy(grid)/vec2(8.,6.)).r;
if(grid.x>=0.&&grid.x<count&&grid.y>=0.&&grid.y<1.){
if(finish==21.){
#ifdef ARTICULATED
c=mix(c,vec3(.009,.025,.02),led);
#else
c=mix(c,vec3(daylight?.84:.38),led);
#endif
}else{
vec3 hue=vec3(1.,.51,.068);
#if !defined(ARTICULATED) && !defined(EMU)
if(finish==12.||finish==18.)hue=vec3(.87,.97,1.);
#endif
c+=led*hue*(daylight?1.:1.65);
}
}
#ifdef EMU
}
#endif
#ifdef ROAD_FRONT
#ifdef PREVIEW
bool selectedFront=true;
#else
bool selectedFront=service.x>=128.;
#endif
bool readable=selectedFront;
#ifdef CABIN
readable=readable || row>=0.;
#endif
if(finish==12. && readable){
vec2 uv=clamp(mapUV*1.07-.035,.0,1.);
vec3 pixels;
#ifdef CABIN
if(!selectedFront){
vec2 st=vec2(uv.x,(15.-row+clamp(uv.y,.042,.958))/16.);
pixels=texture2D(nearbyDisplay,st).rgb;
}else
#endif
pixels=texture2D(frontDisplay,uv).rgb;
vec2 cell=uv*vec2(128.,24.);
float detail=1.-smoothstep(.33,1.,length(fwidth(cell)));
float dotMask=1.-smoothstep(.29,.55,length(fract(cell)-.5));
c=pixels*(daylight?1.13:1.75)*mix(1.,.51+.77*dotMask,detail);
c+=vec3(.004,.006,.009)*(.5+fres);
}
#endif
}
#ifdef CARRIAGE
if(finish>=31. || (finish>=22.&&finish<=25.)){
if(finish==22. && faceReady){
vec3 neutral=identity.x<3.?vec3(.663,.48,.408):vec3(.758,.582,.531);
albedo*=pow(clamp(complexion(restHead,neutral,identity)/neutral,vec3(.07),vec3(1.68)),vec3(1.87));
}
vec3 p=local;
float x=abs(p.x);
float ceiling=1.-smoothstep(.0,1.63,x);
float edge=1.-smoothstep(1.18,1.53,x);
float up=smoothstep(.86,2.88,h);
float panel=abs(fract(p.z/1.69)-.5);
float warmth=(.44+.33*up+.14*n.y+.18*ceiling)*(1.-.16*smoothstep(.36,.5,panel)*up);
float shadow=1.-.28*smoothstep(1.21,1.48,x);
shadow*=1.-.27*exp(-abs(h-2.67)*7.)*smoothstep(.97,1.37,x);
shadow*=1.-.32*exp(-abs(h-1.58)*12.)*smoothstep(1.24,1.48,x);
vec3 indirect=mix(vec3(.24,.275,.34),vec3(.44,.49,.59),edge);
vec3 lit=vec3(1.,.817,.614)*warmth*(daylight?.54:1.)+indirect*(daylight?.9:.34);


bool baked=litCarriage&&((finish>=31.&&finish<=34.)||finish==37.||finish==39.||finish==40.||finish==44.||finish==45.);
if(baked){
vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
vec3 skylight=energy.x*vec3(.89,1.04,1.27);
vec3 lamp=energy.y*vec3(1.,.844,.677);
lit=daylight?1.31*skylight+.47*lamp:1.55*lamp+.12*skylight;
shadow=.95+.05*shadow;
}
vec3 surface=albedo;
if(finish==32.){
float aisle=1.-smoothstep(.18,.37,abs(p.x-.235));
float lampDistance=abs(p.x-2.08*acrossView/max(.1,V.y));
float glint=exp(-lampDistance*5.7);
float floorGrain=sin(177.*p.x+85.*p.z)*sin(p.z*212.-67.*p.x);
surface*=1.+.055*floorGrain*(1.-smoothstep(.004,.012,length(fwidth(p.xz))));
if(!baked){
surface*=.43+.58*aisle;
shadow*=.53+.47*aisle;
}
lit+=vec3(.68,.53,.39)*glint;
}
if(finish==33.||finish==34.){
vec2 weave=vec2(p.x,h+p.z)*116.;
float fade=1.-smoothstep(.2,.82,length(fwidth(weave)));
float thread=sin(weave.x*6.28)*sin(weave.y*6.28);
surface*=1.+.139*thread*fade;
if(!baked)surface*=.65+.35*smoothstep(1.28,1.62,h);
float centre=abs(fract((p.x+(p.x<.18?.29:-.755))/.47+.5)-.5);
shadow*=1.-.29*smoothstep(.39,.5,centre);
if(finish==33.)shadow*=1.-.44*exp(-15.*abs(h-1.809))*(1.-smoothstep(.28,.37,centre));
}
if(finish==44.){
vec2 grid=p.xz*48.;
float d=length(fract(grid)-.5);
float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
}
if(finish==45.){
vec2 q=vec2(x-1.189,h-2.32);
float seam=max(abs(q.x)-.172,abs(q.y)-.281);
surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
float latch=length(vec2(q.x-.128,q.y));
surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
surface*=.7+.3*smoothstep(.637,.74,x);
}
if(finish==35.)lit*=.21+.84*abs(r.y)+.81*fres;
if(finish==41.||finish==22.||finish==24.){
shadow*=.76+.24*n.y+.13*abs(dot(n,v));
shadow*=.6+.4*smoothstep(1.3,1.81,h);
}
if(finish==37.){
float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
}
if(finish==39. && abs(n.y)>.3 && abs(fract(p.z*10.)-.5)<.303 && x<1.46)discard;
if(finish==40.)surface*=.78+.22*cos(p.z*56.);
if(daylight){

float rise=(1.59+sign(roofCast.x)*p.x)/max(.001,abs(roofCast.x));
float hit=h+rise;
float pane=1.-smoothstep(.47,.57,abs(hit-2.191));
float stanchion=abs(fract((p.z-roofCast.y*rise+.29)/2.055+.5)-.5);
float sunPatch=pane*smoothstep(.027,.058,stanchion);
lit+=vec3(.89,.99,1.21)*(.12*smoothstep(.32,1.5,x)+2.12*key*sunPatch);
}
c=surface*lit*shadow;
if(finish==24.){
float sweep=local.x+.18*local.y+.008*sin(19.*local.y);
float lock=sin(367.*sweep+sin(595.*sweep))*(1.-smoothstep(.003,.011,fwidth(sweep)));
c*=.53+.15*lock+.29*max(0.,n.y);
c+=vec3(.034,.031,.028)*pow(max(0.,dot(n,normalize(vec3(.39,.75,.49)))),7.);
}
if(finish==34.||finish==35.){


vec2 axis=normalize(vec2(-p.x,2.947-h)+.0001);
float alignment=dot(vec2(dot(r,carriageRight),r.y),axis);
float band=pow(max(0.,alignment),finish==34.?13.:38.);
c+=vec3(.53,.452,.347)*band*(finish==34.?.26:1.04)+vec3(.12,.109,.105)*fres;
if(finish==34.){
float top=1.-smoothstep(.0,.053,abs(h-2.059));
c+=vec3(.039,.022,.018)*top;
}
}
if(finish==36.){
float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
}
if(finish==43.){
vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
vec3 screen=texture2D(instruments,q).rgb;
c=service.x>=128. && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
c+=.02*fres;
}
if(finish==42.)c=service.x>=128.?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);
}
#endif
#ifndef PREVIEW

float airDistance=length(V.xz);
float mist=(1.-exp2(-.00042*airDistance))*smoothstep(165.,550.,airDistance);
vec3 horizon=daylight?vec3(.64,.77,.87):vec3(.122,.196,.321);
c=mix(c,horizon,mist*(1.-.72*smoothstep(.45,.94,v.y)));
#endif
gl_FragColor=vec4(c,1.);
gl_FragColor=sRGBTransferOETF(gl_FragColor);
 ${vn?`
 #ifndef PREVIEW
 if(daylight){
   float facing=max(0.,dot(-v,sun));
   float fog=1.-sunsetTransmission(facing,v.y,airDistance);
   gl_FragColor.rgb=mix(sunsetGrade(gl_FragColor.rgb),sunsetTint(facing),fog);
 }
 #endif`:""}
}`});function ny(e){const t=document.createElement("canvas");t.width=512,t.height=96,W3(t.getContext("2d"),e);const o=new Mo(t);return o.colorSpace=th,o.anisotropy=4,o}function W3(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function iy(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new Mo(e);o.colorSpace=th;const a=Array.from({length:16},()=>({last:-1}));let n=0;return{texture:o,begin(){n++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=a.findIndex(l=>l.key===r);if(s<0){let l=n;if(a.forEach((f,c)=>{f.last<l&&(l=f.last,s=c)}),s<0)return-1;a[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),W3(t,i),o.needsUpdate=!0}return a[s].last=n,s}}}function V3(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function B3(e){for(const t of["offsets","grades"])e.setAttribute(t,new Wt(new Float32Array(4096),4))}function sy(e){const t=new fo(1,1,1,6).rotateX(-Math.PI/2);B3(t);const o=new G({uniforms:{daylight:U},transparent:!0,depthWrite:!1,vertexShader:`
  ${q3}
varying vec2 offset;
varying float halfLength, lightWeight;
varying vec2 sunCast;
void main(){
float depth=length(instanceMatrix[2].xyz);
halfLength=depth*.5-12.;
lightWeight=1.-smoothstep(575.,845.,distance(cameraPosition,instanceMatrix[3].xyz));
vec3 shadow=vec3(-.72,0.,-.54)*3.27;
sunCast=vec2(dot(shadow,instanceMatrix[0].xyz)/12.,dot(shadow,instanceMatrix[2].xyz)/depth);
vec3 p=position;
if(depth>90.){
if(abs(p.z)<.49)p.z*=3.*halfLength/depth;
float z=p.z*depth;
p.x+=railShift(railPair(offsets,z),z)/12.;
p.y+=railShift(railPair(grades,z),z);
}
offset=vec2(position.x*12.,p.z*depth);
gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec2 offset;
varying float halfLength, lightWeight;
varying vec2 sunCast;
void main(){
float x=abs(offset.x),z=offset.y;

float rail=step(33.,halfLength);
float width=1.25+rail*(.35-.26*smoothstep(halfLength-2.,halfLength,abs(z)));
float ao=1.-smoothstep(.0,1.05,length(max(vec2(x-width+.17,abs(z)-halfLength+.25),vec2(0.))));
float f=-z-halfLength;
float beam=smoothstep(-.05,.5,f)*(1.-smoothstep(1.,11.,f))*(1.-smoothstep(.0,.85+max(f,0.)*.36,abs(x-.89)));

float tail=exp(-length(vec2(x-.95,z-halfLength-.55*rail)*vec2(1.8,1.1)))
*mix(1.,.24*smoothstep(-.35,.72,z-halfLength),rail);
if(daylight){

vec2 halfBody=vec2(width,halfLength);
vec2 q=offset-sunCast*.5;
vec2 boxDist=abs(q)-halfBody-abs(sunCast)*.5;
vec2 axis=vec2(-sunCast.y,sunCast.x)/2.943;
float diagonal=abs(dot(q,axis))-dot(abs(axis),halfBody);
float edge=max(diagonal,max(boxDist.x,boxDist.y));
float shadeCoverage=1.-smoothstep(-.19,.25,edge);
gl_FragColor=vec4(.055,.105,.17,lightWeight*(.48*shadeCoverage+ao*(.76-.38*shadeCoverage)));
return;
}
vec3 color=mix(vec3(.008,.015,.037),vec3(.76,.87,1.),smoothstep(0.,.26,beam));
color+=vec3(.95,.06,.012)*tail;
gl_FragColor=vec4(color,lightWeight*(ao*.79+beam*.48+tail*.36));
}`}),a=new Fe(t,o,1024);return V3(e,a),a}function ry(e,t,o,a,n,i=()=>1){const r=sy(e),s=new Mi,l=jt.clone();l.uniforms=jt.uniforms,l.defines={PREVIEW:1};const f=jt.clone();f.uniforms=jt.uniforms,f.defines={ARTICULATED:1,ROUTE_SIGN:1};const c=jt.clone();c.uniforms=jt.uniforms,c.defines={ROUTE_SIGN:1,BUS_BODY:1},c.defaultAttributeValues.doorSlide=[0];const u=jt.clone();u.uniforms={...jt.uniforms,trainDisplay:{value:null}},u.defines={EMU:1,ROUTE_SIGN:1};const d=jt.clone();d.uniforms={...jt.uniforms,...y1,...gi},d.defines={DECK:1};const h=new Map,m=new Mi,p=Vx(),v=iy();jt.uniforms.nearbyDisplay={value:v.texture};const g=new Map,x=new Map,y=new WeakMap,w=new Set,b=new Map,z=new Map;let k=!0;const S=globalThis.__hslShell??N2();globalThis.__hslShell=null;const M=(I,ue,oe)=>I+ue+oe;function A({mode:I,parts:ue}){h.has(M(I,!1,!1))||z.set(I,Vi(ue[0]))}for(const I of S.opening??[])A(I);S.opening=null;let P=!1,_;S.onmessage=({data:I})=>{if(Array.isArray(I)){S.terminate(),_(I),_=void 0;return}const{mode:ue,parts:oe,opening:nt}=I;if(nt)return A({mode:ue,parts:oe});if(ue==="cars"){n(oe.map(Vi));return}if(ue==="pedestrians"){a(...oe.map(Vi)),performance.mark("hsl-crowd");return}b.set(ue,Vi(oe[0])),b.size===4&&(k=!1)},S.onerror=S.onmessageerror=()=>{S.terminate(),P=!0,_==null||_(null),_=void 0,k=!1},S.postMessage("shells");const L=new Set;function C(I=!1){if(L.has(I))return;L.add(I);const ue=I?["train"]:["bus","tram"];let oe=ue.length;const nt=N2();nt.onmessage=({data:{mode:it,parts:te,layout:$o}})=>{const Te=te.map(Vi);$o&&(Te[0].userData.layout=$o),g.set(it,Te),--oe===0&&nt.terminate();const Ne=E(it,!0,!0);te[0].boxes&&Nm(Ne,te[0].boxes),Ne.userData.linking=!0,Ne.visible=Ne.glazing.visible=!1;const st=t.getRenderTarget(),$e=ji(t,i());try{$e&&t.setRenderTarget($e),Promise.all([Ne,Ne.glazing].map(oo=>t.compileAsync(oo,N,e))).then(()=>{Ne.userData.linking=!1,w.add(it)}).catch(()=>console.warn("Cabin detail unavailable"))}finally{$e&&(t.setRenderTarget(st),$e.dispose())}},nt.postMessage(ue),nt.onerror=()=>{nt.terminate(),console.warn("Cabin detail unavailable")}}function E(I,ue,oe=!1){if(Tl.length){for(const it of Tl)it();Tl.length=0}const nt=M(I,ue,oe);if(!h.has(nt)){I==="ferry"&&ue&&Gx();const it=oe?g.get(I):null,te=new Fe(it?it[0]:(ue?b:z).get(I)||Wm(Vm(I,ue)),I==="train"?u:I==="tram"?f:I==="bus"?c:I==="ferry"&&ue?d:jt,1024);if(I==="bus"&&ue&&te.geometry.setAttribute("doorSlide",new Wt(new Float32Array(1024),1).setUsage($t)),I==="tram"&&te.geometry.setAttribute("hinges",new Wt(new Float32Array(2048),2)),I==="ferry"&&te.layers.enable(2),I==="train"&&B3(te.geometry),(I==="tram"||I==="bus"||I==="train")&&te.geometry.setAttribute("lineCode",new Wt(new Uint8Array(4096),4)),oe&&I!=="train"&&(te.geometry.setAttribute("motion",new Wt(new Float32Array(4096),4).setUsage($t)),te.geometry.setAttribute("fleetCode",new Wt(new Uint8Array(4096),4))),oe){const $o=st=>{const{vertexShader:$e,fragmentShader:oo,uniforms:Ct,defines:Dn}=te.material;return new G({vertexShader:$e,fragmentShader:oo,uniforms:Ct,defines:{...Dn,[st]:1}})},Te=$o("GLAZING");Te.transparent=!0,Te.depthWrite=!1,Te.side=Ze,Te.forceSinglePass=!0;const Ne=new Fe(it[1],Te,1);Ne.instanceMatrix=te.instanceMatrix;for(const st of["lineCode","hinges","offsets","grades","doorSlide"]){const $e=te.geometry.attributes[st];$e&&Ne.geometry.setAttribute(st,$e)}if(Ne.frustumCulled=!1,Ne.renderOrder=3,Ne.count=0,e.add(Ne),te.glazing=Ne,I==="train"){te.material=$o("CARRIAGE");const st=Wx(te.geometry.userData.layout);te.material.uniforms={...te.material.uniforms,...st.uniforms,...p.uniforms},te.loadLight=st.load}else{te.material=$o("CABIN");const st=$x(I);te.material.uniforms={...te.material.uniforms,...st.uniforms,...p.uniforms},te.loadLight=st.load}}(I==="bus"||I==="tram")&&(te.scale.x=-1,te.glazing&&(te.glazing.scale.x=-1)),te.userData.mirrorRadius=Bm[I],V3(e,te),h.set(nt,te)}return h.get(nt)}const j=new eh,N=new n0(-1,1,1,-1,.1,200);j.background=new tt("#0d192b"),t.outputColorSpace===Lm&&j.background.convertLinearToSRGB();let J,Y,q,ie,Mt,Rt,ot,Ut;function Tn(I){J=I==null?void 0:I.id,Y=I==null?void 0:I.line,q=I==null?void 0:I.mode,ie=I==null?void 0:I.to,Mt=U.value,Rt=!1,ot&&(Ut&&(Ut.material.map=null),ot.dispose(),u.uniforms.trainDisplay.value=null,jt.uniforms.frontDisplay.value=null,ot=null),j.clear(),I&&I.mode!=="ferry"&&(ot=ny(I),I.mode==="train"?(Ut||(Ut=new re(new fo(1.39,.269),Sh({map:ot})),Ut.position.set(0,3.535,-zi/2+1.44),Ut.rotation.set(.59,Math.PI,0)),Ut.material.map=ot,j.add(Ut),u.uniforms.trainDisplay.value=ot):jt.uniforms.frontDisplay.value=ot)}function ha(I,ue){if(((I==null?void 0:I.id)!==J||(I==null?void 0:I.line)!==Y||(I==null?void 0:I.to)!==ie||(I==null?void 0:I.mode)!==q||U.value!==Mt)&&Tn(I),!I||ue||Rt)return;Rt=!0;const oe=I.mode==="bus"||I.mode==="tram",nt=new re(E(I.mode,!0).geometry,l);oe&&(nt.scale.x=-1),j.add(nt);const[it,te,$o]=Bi[I.mode],Te=it<=34?0:-it/2+10,Ne=I.mode==="ferry"?4:1.75;N.position.set(oe?29:-29,Ne+9,Te-22),N.lookAt(0,Ne,Te);const st=(it<=34?it:21)*.87+te*.76+1,$e=Math.min(660,t.domElement.width),oo=Math.floor($e*.43),Ct=t.getPixelRatio();N.left=-st/2,N.right=st/2,N.top=st*.215,N.bottom=-N.top,N.updateProjectionMatrix(),t.setViewport(0,0,$e/Ct,oo/Ct),u5(t,j,N,$e,oo),o.width=$e,o.height=oo,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-oo,$e,oo,0,0,$e,oo);const Dn=t.getSize(new qt);t.setViewport(0,0,Dn.x,Dn.y)}const Ln=[0,0,0,0],No=[0,0,0,0],ee=[-2,-1,1,2];function at(I,ue){I.geometry.attributes.offsets.setXYZW(I.count,...ue),I.geometry.attributes.grades.setXYZW(I.count,...No)}if(t.extensions.has("KHR_parallel_shader_compile")&&Rs(()=>{if(h.has(M("ferry",!1,!1)))return;const I=E("ferry",!1);I.visible=!1,I.userData.linking=!0,Tc(t,I,N,i(),e).finally(()=>{I.userData.linking=!1})}),_e()&&t.extensions.has("KHR_parallel_shader_compile"))for(const I of["bus","tram","train"])Rs(()=>{const ue=E(I,!1);t.properties.has(ue.material)||t.compileAsync(ue,N,e).then(()=>{var oe;t.properties.has(ue.material)&&((oe=t.properties.get(ue.material).currentProgram)==null||oe.getUniforms())}).catch(()=>{})});const ne=new WeakMap,Ce=new Qe,zt=new to,In=new pe,_t=(I,ue,oe,nt,it,te,$o=!1,Te,Ne=!1,st=!1)=>{var od,ad,nd;Te&&zt.setFromProjectionMatrix(In.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse)),te<105&&s3(),(te<500||oe||(Te==null?void 0:Te.position.y)<130)&&C(),(oe==null?void 0:oe.mode)==="train"&&C(!0);const $e=(oe==null?void 0:oe.mode)==="metro";if(o.hidden!==$e&&(o.hidden=$e),ha($e?void 0:oe,st),Ne)return;v.begin();const oo=qm(I,oe,nt,it,te,$o),Ct=Te==null?void 0:Te.position,Dn=Te?Math.tan(Te.fov*Math.PI/360)/Math.tan(Math.PI/8):1,td=Vv(I,ue,oe,nt,it,te,Ct);r.count=0;let xr=0;gi.shipCenter.value.set(0,-100,0);for(const R of h.values())R.count=0;for(const[R,ut]of x)Ve.value-ut.last>15&&x.delete(R);for(const R of I){if(R.mode==="metro"||ue&&R.mode!==ue||te>5800)continue;const ut=Bi[R.mode][0],En=R.x-((Ct==null?void 0:Ct.x)??nt),Tt=R.z-((Ct==null?void 0:Ct.z)??it),Bc=En*En+Tt*Tt,id=Math.max(R.mode==="ferry"?8e3:3600,te*2.7);if(Bc>id*id&&R!==oe)continue;const sd=R.mode==="train"&&oo.includes(R),rd=Te&&!sd&&R!==oe&&R.mode!=="ferry"&&!td.includes(R);if(rd&&Bc>7225&&ki(zt.planes,R.x,R.z,2,ut*.5+21))continue;const yr=H(R.x,R.z),Fn=Math.sqrt(Bc+(((Ct==null?void 0:Ct.y)??yr+te)-yr-2)**2);if(rd&&Fn>85&&(Ce.center.set(R.x,yr+2,R.z),Ce.radius=ut*.5+21,!zt.intersectsSphere(Ce)))continue;R.mode==="train"&&Fn<145&&!oe&&C(!0);const cm=Math.max(0,Fn-ut*.25)*Dn,fm=w.has(R.mode)&&(R.mode==="bus"||R.mode==="tram"),Nc=sd&&w.has("train")?2:y5(cm,ne.get(R),fm,R===oe);ne.set(R,Nc);const wr=Nc===2,dm=!k||b.has(R.mode)||R===oe,Pe=E(R.mode,wr||dm&&Nc>0,wr);wr&&((od=Pe.loadLight)==null||od.call(Pe));const Va=-R.angle*Math.PI/180;let Ba=yr,br=0,Mr=0;const zr=R.railOffsets??Ln;if(R.mode==="train"){const Wi=Math.sin(Va),Ue=Math.cos(Va);for(let pa=0;pa<4;pa++){const kr=ee[pa]*zi/4;No[pa]=H(R.x+kr*Wi+zr[pa]*Ue,R.z+kr*Ue-zr[pa]*Wi)-Ba}}else R.mode==="ferry"?{level:Ba,slope:br,bank:Mr}=Kh(R,Ve.value):Fn<1050&&({slope:br,bank:Mr,level:Ba}=Zh(R,Va,Bi[R.mode][0],H,Ba));if(m.rotation.set(br,Va,Mr,"YXZ"),m.position.set(R.x,Ba+.025,R.z),m.updateMatrix(),Pe.material===d&&U.value&&(R===oe||!oe&&Fn<125&&gi.shipCenter.value.y===-100)&&Zx(t,Pe.geometry,m),td.includes(R)?Bv(R,Va,Ba,br,Mr,Bi[R.mode][0]):Fn<850&&R.mode!=="ferry"&&r.count<1024&&(s.position.set(R.x,Ba+.12,R.z),s.rotation.copy(m.rotation),s.scale.set(12,1,24+Bi[R.mode][0]),s.updateMatrix(),R.mode==="train"&&(at(r,zr),xr=r.count+1),r.setMatrixAt(r.count++,s.matrix)),Pe.count<1024){const Wi=Pe.geometry.attributes.doorSlide;if(Wi&&Wi.setX(Pe.count,jx(y,R,Ve.value)),wr&&R.mode!=="train"){let Ue=x.get(R.id);if(!Ue){let Rn=0;for(const um of R.id)Rn=Math.imul(Rn^um.charCodeAt(0),16777619);Rn=Math.imul(Rn^Rn>>>16,2246822507);const ld=R.id.split("-").at(-1);Ue={number:/^[0-9]{1,4}$/.test(ld)?ld:"",seed:(Rn>>>0)/4294967296,angle:0},x.set(R.id,Ue)}fd(Pe.geometry.attributes.fleetCode,Pe.count,Ue.number),Ue.last=Ve.value;const pa=R.mode==="bus"?Yx(Ue,Va,Ve.value,Math.hypot(R.x-Ue.x,R.z-Ue.z)):0,kr=Xx(Ue,R.x,R.z,Va);Pe.geometry.attributes.motion.setXYZW(Pe.count,kr,Ue.seed,R===oe?-1:v.index(R),-pa)}if(R.mode==="tram"&&Pe.geometry.attributes.hinges.setXY(Pe.count,-(((ad=R.hinges)==null?void 0:ad[0])||0),-(((nd=R.hinges)==null?void 0:nd[1])||0)),R.mode==="train"&&at(Pe,zr),Pe.geometry.attributes.lineCode&&fd(Pe.geometry.attributes.lineCode,Pe.count,R.line),R===oe&&Pe.geometry.attributes.lineCode){const Ue=Pe.geometry.attributes.lineCode;Ue.setX(Pe.count,Ue.getX(Pe.count)+128)}if(Pe.scale.x<0){const Ue=m.matrix.elements;Ue[1]*=-1,Ue[2]*=-1,Ue[4]*=-1,Ue[8]*=-1,Ue[12]*=-1}Pe.setMatrixAt(Pe.count++,m.matrix)}}r.visible=r.count>0||!r.userData.resident,xr&&(yt(r.geometry.attributes.offsets,xr),yt(r.geometry.attributes.grades,xr)),r.count&&yt(r.instanceMatrix,r.count);for(const R of h.values()){const{count:ut,glazing:En}=R;if(R.visible=ut>0||!R.userData.resident&&!R.userData.linking,En&&(En.visible=R.visible,En.count=ut),!ut)continue;const Tt=R.geometry.attributes;Tt.doorSlide&&yt(Tt.doorSlide,ut),Tt.motion&&(yt(Tt.motion,ut),yt(Tt.fleetCode,ut)),Tt.lineCode&&yt(Tt.lineCode,ut),Tt.offsets&&(yt(Tt.offsets,ut),yt(Tt.grades,ut)),Tt.hinges&&yt(Tt.hinges,ut),yt(R.instanceMatrix,ut)}};return _t.mirror=I=>jm(h,I),_t.prepareOpening=()=>{for(const I of["bus","tram","train"])E(I,!1)},_t.openingLandmarks=I=>P?null:new Promise(ue=>{_=ue,S.postMessage({landmarks:I})}),_t.warmCabins=()=>{C(),C(!0)},_t.instruments=p.update,_t.ready=I=>w.has(I),_t}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N3=([e,t,o])=>{const a=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(n=>{a.setAttribute(n,String(t[n]))}),o!=null&&o.length&&o.forEach(n=>{const i=N3(n);a.appendChild(i)}),a},hr=(e,t={})=>{const a={...ly,...t};return N3(["svg",a,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Ll=new Map,_y=[["#596175","#947758","#404758","#ffe6b2"],["#939ca0","#555e62","#687173","#c5ced4"]].map(e=>e.map(t=>new tt(t))),Cy=[[0,3.56,.118,7.12,.118,0],[.92,7.12,.78,.135,.36,1],[0,.37,.21,.74,.21,2],[.33,7.09,.66,.086,.086,0],[.92,7.025,.67,.066,.296,3]],Ty=new G({uniforms:{daylight:U},vertexShader:`
uniform bool daylight;
attribute vec3 anchor, dayTint, nightTint;
attribute vec2 yaw;
varying vec3 tint;
void main() {
tint = daylight ? dayTint : nightTint;
vec3 p = position;
p.xz = mat2(yaw.x,-yaw.y,yaw.y,yaw.x) * p.xz;
gl_Position = projectionMatrix * (modelViewMatrix * vec4(anchor + p, 1.));
}`,fragmentShader:`
varying vec3 tint;
void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`});function $3(e){const t=new bo,{position:o,normal:a}=t.attributes,n=[],i=[],r=[[],[]];for(let c=0;c<e;c++){const[u,d,h,m,p,v]=Cy[c];for(const g of t.index.array)i.push(g+c*o.count);for(let g=0;g<o.count;g++){n.push(u+o.getX(g)*h,d+o.getY(g)*m,o.getZ(g)*p);const x=Math.fround(.48+.42*a.getY(g)+.19*a.getX(g));for(let y=0;y<2;y++){const w=_y[y][v];r[y].push(x*Math.fround(w.r),x*Math.fround(w.g),x*Math.fround(w.b))}}}const s=new An;s.setIndex(i),s.setAttribute("position",new xe(n,3)),s.setAttribute("nightTint",new xe(r[0],3)),s.setAttribute("dayTint",new xe(r[1],3));const l=new Ra(new Float32Array(6e3*5),5);l.setUsage($t),s.setAttribute("anchor",new Re(l,3,0)),s.setAttribute("yaw",new Re(l,2,3)),s.instanceCount=0;const f=new re(s,Ty);return f.frustumCulled=!1,f.visible=!1,{mesh:f,transforms:l}}const Ts=$3(5),Ls=$3(2),qi=new Ae,ic=new Im(qi,new G({uniforms:{scale:{value:1}},vertexShader:`
uniform float scale;
void main(){
vec4 v=modelViewMatrix*vec4(position,1.);
gl_Position=projectionMatrix*v;
gl_PointSize=clamp(scale/max(1.,-v.z),2.,48.);
}`,fragmentShader:`
void main(){
float r=length(gl_PointCoord-.5)*2.;
float strength=.13*pow(max(0.,1.-r),2.)+.82*exp(-20.*r);
gl_FragColor=vec4(vec3(1.,.61,.23)*strength,1.);
}`,transparent:!0,blending:r0,depthWrite:!1}));ic.frustumCulled=!1;const sc=new de(new Float32Array(18e3),3);qi.setAttribute("position",sc);qi.setDrawRange(0,0);let H2=!1;function Ly(e){if(!H2){H2=!0;for(const{mesh:t}of[Ts,Ls])t.visible=!0,e(t)}}function Iy(e){e.add(Ts.mesh,ic,Ls.mesh)}function O3(e,t,o,a){const n=Ll.get(e),i=Math.max(0,Math.abs(bn-((n==null?void 0:n.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(Ks-((n==null?void 0:n.z)??(o+.5)*1216))-608);if(i*i+r*r<=(w1+100)**2&&(bn=1/0),!a){Ll.delete(e);return}Ll.set(e,{batch:a,x:(t+.5)*1216,z:(o+.5)*1216})}let bn=1/0,Ks=1/0,w1=0,X2=!1,Zs=!1;function b1(e){if(e&&(Math.abs(e.x-bn)>384||Math.abs(e.z-Ks)>384)){_n.lampCorner.value.set(1e6,1e6),Zs=!0;return}M5(bn,Ks,sc.array,qi.drawRange.count),Zs=!1}let Y2=!1;function Dy(e){Y2||!Zs||U.value||!Number.isFinite(bn)||!qi.drawRange.count||e.timeRemaining()<6||(b1(),Y2=!0)}function Ey(e,t,o,a,n,i){const r=!U.value;ic.visible=r,ic.material.uniforms.scale.value=n*11;const s=a<.78?470:o<820?870:1480;if(Math.hypot(e-bn,t-Ks)<85&&s===w1&&X2===U.value){Zs&&b1(i);return}X2=U.value,bn=e,Ks=t,w1=s;let l=0;Ts.mesh.geometry.instanceCount=Ls.mesh.geometry.instanceCount=0;for(const f of Ll.values()){if(Math.abs(f.x-e)>s+624||Math.abs(f.z-t)>s+624)continue;const c=f.batch,u=f.x-608,d=f.z-608;for(let h=0;h<c.length;h+=3){const m=u+c[h],p=d+c[h+1],v=c[h+2]/100,g=(m-e)**2+(p-t)**2;if(g>s*s||l>=6e3||(l++,!r&&g>660**2))continue;const x=H(m,p),y=Math.cos(v),w=Math.sin(v);if(r&&sc.setXYZ(l-1,m+y*.92,x+6.99,p-w*.92),g>660**2)continue;const b=g<375**2?Ts:Ls,z=b.mesh.geometry.instanceCount++*5,k=b.transforms.array;k[z]=m,k[z+1]=x,k[z+2]=p,k[z+3]=y,k[z+4]=w}}qi.setDrawRange(0,r?l:0),Zs=!1,r&&(b1(i),G3(sc,l)),K2(Ts),K2(Ls)}function K2({mesh:e,transforms:t}){const o=e.geometry.instanceCount;e.visible=o>0,G3(t,o,5)}function G3(e,t,o=e.itemSize){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*o),e.needsUpdate=!0)}let Ao,Z2,Q2,J2,eu;function Fy(e,t,o){if((Ao==null?void 0:Ao.id)===e.id&&Ao.key===t&&Ao.to===e.to)return Ao;if(Z2===o&&Math.hypot(e.x-Q2,e.z-J2)<eu)return null;let a=1/0,n=1/0;Ao=null;for(let i of o){const r=i.line;let s=1/0;for(let f=1;f<r.length;f++){const[c,u]=r[f-1],d=r[f][0]-c,h=r[f][1]-u,m=Math.max(0,Math.min(1,((e.x-c)*d+(e.z-u)*h)/(d*d+h*h||1)));s=Math.min(s,Math.hypot(c+d*m-e.x,u+h*m-e.z))}n=Math.min(n,s);const l=s+(i.to===e.to?0:60);s<100&&l<a&&(a=l,Ao={id:e.id,key:t,to:e.to,line:r,stops:i.stops})}return Z2=Ao?null:o,Q2=e.x,J2=e.z,eu=n-100,Ao}const tu="/route-index.pack";function Ry(e,t){let o=e.indexOf(10);if(o<0)throw Error("Missing route header");const a=JSON.parse(new TextDecoder().decode(e.subarray(0,o)));o++;function n(){let s=0,l=0,f;do{if(o>=e.length||l>21)throw Error("Invalid route delta");f=e[o++],s|=(f&127)<<l,l+=7}while(f&128);return s>>>1^-(s&1)}function i(s,l){if(!Number.isInteger(s)||s<0||2*s>e.length-o)throw Error("Invalid route length");const f=new Array(s);let c=0,u=0;for(let d=0;d<s;d++){c+=n(),u+=n();const h=t(c/1e5,u/1e5);l&&h.push(l[d]),f[d]=h}return f}const r=a.map(([s,l,f])=>({to:s,line:i(l),stops:i(f.length,f)}));if(o!==e.length)throw Error("Trailing route data");return r}var Hu;const xi=((Hu=bt)==null?void 0:Hu[tu])&&sh(bt,e=>ke(e,{priority:"low"}),tu);function Uy(){xi==null||xi().catch(()=>{})}const ou=(e,t)=>[e,t];async function jy(e,t=ou){const o="/routes/"+e+".json";if(xi&&!bt[o]&&(await xi(),!bt[o]))return[];const a=await ke(o);if(!a.ok)throw Error("Route HTTP "+a.status);if(xi)return Ry(new Uint8Array(await a.arrayBuffer()),t);const n=await a.json();if(t!==ou)for(const i of n)i.line=i.line.map(([r,s])=>t(r,s)),i.stops=i.stops.map(([r,s,l])=>[...t(r,s),l]);return n}const qy=`
void facadeDetail(inout vec4 a, vec2 st, int style, vec2 footprint) {
const vec2 opening[9]=vec2[](vec2(53,76),vec2(78,62),vec2(62,68),
vec2(84,58),vec2(48,66),vec2(111,79),vec2(57,79),vec2(96,88),vec2(74,83));
vec2 p=vec2(fract(st.x),1.-(st.y<4.?st.y:1.+mod(st.y-1.,3.))*.25);
p=(.004+.992*p)*512.;
vec2 center=mod(p,128.)-vec2(64.,54.);
vec2 halfSize=opening[style]*.5;
float bay=floor(p.x/128.);
bool upstairs=p.y<384.;
bool entry=!upstairs&&bay==(style==4?1.:2.);
bool balcony=upstairs&&((style==1&&bay==3.)||((style==3||style==8)&&bay==1.));
if(balcony){
center.y-=42.-halfSize.y;
halfSize.y=42.;
}
vec2 edge=halfSize-abs(center);
float rim=min(edge.x,edge.y);
float aa=max(.12,max(footprint.x,footprint.y)*.55);
float resolve=1.-smoothstep(.38,1.35,aa);
if(!entry&&(!balcony||mod(p.y,128.)<66.)&&rim>-1.2){
vec2 pane=(halfSize-vec2(4.,4.5))-abs(center-vec2(1.,1.5));
float seal=min(pane.x,pane.y);
float dark=1.-smoothstep(.4-aa,.4+aa,abs(seal+.4));
float lip=1.-smoothstep(.43-aa,.43+aa,abs(seal+1.23));
a.rgb=mix(a.rgb,a.rgb*(1.-.56*dark)+.13*lip,resolve);
float frame=1.-smoothstep(.49-aa,.49+aa,abs(rim+.42));
a.rgb*=1.-.58*frame*resolve;
a.a=mix(a.a,smoothstep(.22,.78,a.a),resolve);
float ratio=(style==8||style==5)?.18:(style==1||style==3)?.22:0.;
if(ratio>0.&&seal>0.){
float dx=abs(center.x-1.)-(2.*halfSize.x-8.)*ratio;
float mullion=1.-smoothstep(.9-aa,.9+aa,abs(dx));
float glint=1.-smoothstep(.22-aa,.22+aa,abs(dx+.7));
vec3 paint=style==1||style==3?vec3(.85,.815,.75):vec3(.19,.2,.205);
a.rgb=mix(a.rgb,paint+.21*glint,resolve*mullion);
a.a*=1.-mullion*resolve;
}
}else if(p.y<481.&&
(entry?abs(center.x)>36.:balcony?abs(center.x)>51.:rim< -1.2)){
float pipe=p.x-128.;
if(style!=5&&abs(pipe)<3.){
float band=1.-smoothstep(.88-aa,.88+aa,abs(mod(p.y+20.,64.)-32.));
float cylinder=1.-smoothstep(2.-aa,2.+aa,abs(pipe));
float shine=exp(-3.*abs(pipe+.63));
vec3 metal=vec3(.39,.395,.374)*(.97-.19*abs(pipe)+.58*shine);
a.rgb=mix(a.rgb,metal*(1.-.4*band),resolve*max(band,cylinder));
return;
}
if(style==2||style==7||style==8){
float u=p.x+mod(floor(p.y*.25),2.)*5.9;
float joint=min(abs(mod(u+6.12,11.8)-5.9),abs(mod(p.y+2.19,4.)-2.));
float mortar=1.-smoothstep(.2-aa,.2+aa,joint);
a.rgb=mix(a.rgb,vec3(.735,.662,.566),.58*mortar*resolve);
}else if(style==4){
float groove=mod(p.y+2.5,5.)-2.5;
a.rgb*=1.+resolve*(.12*exp(-abs(groove-1.)*3.)-.38*exp(-abs(groove)*4.));
}
}
}
`;function Wy(){const e=[],t=[],o=[];function a(i,r,s,l,f,c,u){for(let d=0;d<3;d++)for(const h of[-1,1]){const m=[0,0,0],p=e.length/3;m[d]=h;for(const[v,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const x=[...m];x[(d+1)%3]=v*h,x[(d+2)%3]=g,e.push(i+x[0]*l/2,r+x[1]*f/2,s+x[2]*c/2),t.push(...m,u)}o.push(p,p+1,p+2,p,p+2,p+3)}}a(0,.02,.624,1,.04,1.31,0),a(0,.161,1.217,.98,.253,.061,1),a(0,.332,1.218,.996,.014,.078,2);for(const i of[-1,1])a(i*.479,.161,.601,.024,.253,1.196,1),a(i*.479,.332,.6,.027,.014,1.2,2),a(i*.479,.31,1.216,.015,.05,.038,2);a(0,.201,.015,.984,.4,.044,3);const n=new An;return n.setAttribute("position",new xe(e,3)),n.setAttribute("face",new Dm(t,4)),n.setIndex(o),n}let Vy;function By(e){return Vy??(Vy=new G({uniforms:{grain:e,daylight:U,...me},vertexShader:`
attribute vec4 anchor,span,face;
varying vec3 pos,N,local;
flat varying vec3 detail;
void main(){
vec3 center=(modelMatrix*vec4(anchor.xyz,1.)).xyz;
vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
float range=length(cameraPosition-center);
float near=1.-smoothstep(52.,102.,range);
if(near<=0.||dot(cameraPosition-center,n)<-.1){
gl_Position=vec4(2.,2.,2.,1.);return;
}
local=position*vec3(span.zw,1.);
pos=center+r*local.x+n*(.011+max(0.,local.z)*near);
pos.y+=local.y;
N=r*face.x+n*face.z;
N.y=face.y;
detail=vec3(face.w,anchor.w,fract(sin(dot(anchor.xyz,vec3(4.17,8.52,3.55)))*1356.));
gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D grain;
varying vec3 pos,N,local;
flat varying vec3 detail;
    ${we}
    ${be}
void main(){
vec3 eye=cameraPosition-pos;
float sun=daylight?exposureAt(pos,N,1.)*max(0.,dot(N,sunVector)):0.;
vec3 light=daylight?vec3(.69,.76,.84)+sun*vec3(.56,.46,.34):vec3(.25,.33,.47);
vec3 color=vec3(.665,.651,.607);
float kind=detail.x;
bool dark=detail.y>7.;
if(kind==1.){
float u=(local.x+local.z)*(dark?1.56:14.5);
float aa=max(.002,fwidth(u));
float rib=abs(fract(u)-.5);
float line=1.-smoothstep(.05-aa*.55,.05+aa*.55,rib);
float strength=1.-smoothstep(.15,.83,aa);
color=dark?vec3(.31,.38,.43):vec3(.80,.79,.745);
color*=1.-strength*.43*line;
color+=.043*sin(6.283*u)*strength;
color*=.93+.09*detail.z;
if(dark){
float rim=1.-smoothstep(.009,.029,abs(fract(u)-.5));
color*=1.-.36*rim*strength;
}
color*=.81+.19*smoothstep(.12,.33,local.y);
}else if(kind==2.)color=vec3(.18,.21,.23);
else if(kind==3.){
float frame=1.-smoothstep(.018,.04,abs(local.x));
color=mix(vec3(.145,.172,.191),vec3(.32,.33,.32),frame);
}
vec2 uv=vec2(local.x+local.z,local.y+local.z*.54);
float wear=texture2D(grain,uv*.42).r-.5;
color*=1.+wear*(kind==0.?.18:.08);
if(kind==0.)color*=.86+.14*smoothstep(.03,.095,local.y);
color*=light*(.74+.26*smoothstep(.0,.91,local.z))*(1.+.38*min(0.,N.y));
if(kind==2.||dark&&kind==1.){
vec3 ray=reflect(-normalize(eye),N);
float angle=1.-max(0.,dot(normalize(eye),N));
color+=horizonColor(ray)*(.042+.22*angle*angle+.085*smoothstep(-.2,.37,ray.y));
}
gl_FragColor=vec4(airlight(eye,color),1.);
}`}))}function Ny(e,t){let o=1/0,a=1/0,n=1/0,i,r;const s=e.ground.position;function l(f){const c=Wy(),u=new Ra(new Float32Array(f*8),8);u.setUsage($t),c.setAttribute("anchor",new Re(u,4,0)),c.setAttribute("span",new Re(u,4,4)),i?(u.array.set(r.array),i.geometry.dispose(),i.geometry=c):(i=e.decks=new re(c,By(e.ground.material.uniforms.grain)),i.position.copy(s),i.frustumCulled=!1,i.name="Apartment balconies",e.group.add(i)),r=u}return f=>{const c=f.position.x-s.x,u=f.position.z-s.z,d=f.position.y;if((c-o)**2+(u-n)**2+(d-a)**2<12**2){i&&(i.visible=i.geometry.instanceCount>0);return}o=c,a=d,n=u;let h=0;for(let m=0;m<t.length;m+=8){const p=o-t[m],v=n-t[m+2],g=115**2-p*p-v*v;if(g<0||p*t[m+4]+v*t[m+5]<-13)continue;const x=t[m+3],y=x>>4;for(let w=0;w<y;w++){const b=t[m+1]+w*t[m+7];if((a-b)**2>g)continue;(!r||h===r.array.length)&&l(h?h/4:128);const z=r.array;z[h++]=t[m],z[h++]=b,z[h++]=t[m+2],z[h++]=x&15;for(let k=4;k<8;k++)z[h++]=t[m+k]}}i&&(i.visible=h>0,i.geometry.instanceCount=h/8,h&&(r.clearUpdateRanges(),r.addUpdateRange(0,h),r.needsUpdate=!0))}}const H3=`
vec4 elevation(vec2 t, float finish, vec2 dx, vec2 dy){
float kind=floor(finish), tint=fract(finish);
vec2 cell=vec2(mod(kind,3.),2.-floor(kind/3.));
vec2 uv=vec2(fract(t.x),t.y<4.?t.y:1.+mod(t.y-1.,3.));
uv.y*=.25;
vec4 a=textureGrad(facades,(cell+.004+.992*uv)/3.,dx*.330667,dy*.330667);
vec3 dye=mix(vec3(.82,.87,.91),vec3(1.09,1.02,.91),tint);

if(kind==4.)dye=tint<.17?vec3(.69,.31,.31):tint<.34?vec3(.62,.95,1.24):
tint<.54?vec3(1.07,1.,.82):vec3(1.15,1.42,2.06);
if(kind==6.||kind==0.)dye=tint<.2?vec3(.71,.91,1.12):tint<.46?
vec3(1.03,.86,.92):mix(vec3(1.),vec3(1.11,1.19,1.34),tint);
if(kind==2.||kind==8.)dye=tint<.24?vec3(.75,.77,.8):tint<.65?vec3(.99,.97,.99):vec3(1.17,1.35,1.46);
a.rgb*=mix(vec3(1.),dye,(1.-a.a)*smoothstep(.07,.31,a.r)*(1.-smoothstep(.76,.91,a.b)));
return a;
}
`;function au(e){e.fragmentShader=`#define AERIAL_ATLAS
`+e.fragmentShader}const $y=new F;function X3(e,t){return e&&e.distanceToPoint($y.setFromMatrixPosition(t.matrixWorld))>627}function Oy(e,t){var o;for(const a of e)if(X3((o=a.geometry)==null?void 0:o.boundingBox,t))return!0;return!1}function Gy(e,t,o,a){var n;e.compact&&!a||e.atlasPending||!e.city.length||!globalThis.requestIdleCallback||!((n=t==null?void 0:t.extensions)!=null&&n.has("KHR_parallel_shader_compile"))||o.position.y<627&&!Oy(e.city,o)||(e.atlasPending=!0,K3(e,t,o,e.city[0],!1))}function Y3(e,t){const o=t.material.uniforms;return o.daylight.value&&e.matrixWorld.elements[13]>t.userData.high+247&&!o.coachCount.value&&!o.shoreStrength.value}function Hy(e,t,o){var n;const a=e.ground;e.compact||e.groundPending||!a||!globalThis.requestIdleCallback||!((n=t==null?void 0:t.extensions)!=null&&n.has("KHR_parallel_shader_compile"))||!Y3(o,a)||(e.groundPending=!0,K3(e,t,o,a,!0))}function K3(e,t,o,a,n){let i=!1,r;a.material.addEventListener("dispose",()=>{i=!0,r==null||r.dispose(),r=null}),requestIdleCallback(()=>{if(i||t.getRenderTarget())return;const{defines:s,uniforms:l,vertexShader:f,fragmentShader:c,side:u}=a.material;r=new G({defines:s,uniforms:l,vertexShader:f,fragmentShader:c,side:u}),r.onBeforeCompile=au;const d=ji(t,e.quality);try{d&&t.setRenderTarget(d),t.compileAsync(new re(a.geometry,r),o).then(()=>{if(!i)for(const{material:h,geometry:m}of n?[a]:e.city){const p=h.onBeforeCompile,v=n?0:h.uniforms.roofLimit.value+627;h.onBeforeRender=(g,x,y)=>{const b=(n?Y3(y,a):y.matrixWorld.elements[13]>v||X3(m==null?void 0:m.boundingBox,y))?au:p;h.onBeforeCompile!==b&&(h.onBeforeCompile=b,h.needsUpdate=!0)}}}).catch(()=>{r==null||r.dispose(),r=null})}catch(h){r.dispose(),r=null,console.warn("Aerial shader unavailable",h)}finally{d&&(t.setRenderTarget(null),d.dispose())}})}function Xy(){let e,t,o,a;const n=new Promise(l=>{e=l}),i=new Promise(l=>{t=l});function r(){e&&(clearTimeout(o),o=setTimeout(s,3e3))}function s(){e&&(clearTimeout(o),t(),e(),e=null)}return{ready:n,imagery:i,release:s,progress:r,downloaded:t,get pending(){return!!e},begin(l){l?r():s()},allow(l){return e?(a===void 0&&(a=l),a===l):!0},focus(l){a!==void 0&&l!==a&&s()}}}function B0(e,t,o=!1){const a=t+1,n=a*a,i=new Float32Array(n*3),r=new Float32Array(n*2),s=new Uint16Array(t*t*6),l=e/t;let f=0;for(let u=0;u<=t;u++)for(let d=0;d<=t;d++){const h=u*a+d;i[3*h]=d*l,i[3*h+2]=u*l,r[2*h]=d/t,r[2*h+1]=1-u/t,!(o||u===t||d===t)&&(s[f++]=h,s[f++]=h+a,s[f++]=h+1,s[f++]=h+a,s[f++]=h+a+1,s[f++]=h+1)}const c=new Ae;return c.setAttribute("position",new de(i,3)),c.setAttribute("uv",new de(r,2)),c.setIndex(new de(s,1)),c}const Yy={"1165-592":[-2,-3],"1166-592":[1,-3]},Z3=8;function Ky(e){const t=B0(e,Z3),o=t.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,-2);return t}function Zy(e){const t=Math.abs(e)*128,o=1024-t,a=t+o/8,n=e>0?t:o,i=e>0?t:o/8;return{size:a,split:n,edge:i}}function nu(e,t){const o=new Float64Array(t+1);for(let a=0;a<=t;a++){const n=a/t;if(!e)o[a]=n;else{const{split:i,edge:r,size:s}=e,l=n*1024;o[a]=(l<=i?l*r/i:r+(l-i)*(s-r)/(1024-i))/s}}return o}function iu(e,t,o){var l;const a=(l=Yy[o])==null?void 0:l.map(Zy),n=nu(a==null?void 0:a[0],t),i=nu(a==null?void 0:a[1],t),r=e.attributes.uv;let s=0;for(let f=0;f<=t;f++)for(let c=0;c<=t;c++)r.array[s++]=n[c],r.array[s++]=1-i[f];r.needsUpdate=!0}function Qy(){}function su(e,t,o,a=null){if(!(o!=null&&o.isMesh)||o.children.length||!o.visible||!o.layers.test(t.layers)||e.getRenderTarget()!==a)return;const{geometry:n,frustumCulled:i,onBeforeRender:r,onAfterRender:s}=o,{start:l,count:f}=n.drawRange,c=e.autoClear;try{e.autoClear=!1,o.frustumCulled=!1,o.onBeforeRender=o.onAfterRender=Qy,n.setDrawRange(0,0),e.render(o,t)}finally{n.setDrawRange(l,f),o.onBeforeRender=r,o.onAfterRender=s,o.frustumCulled=i,e.autoClear=c}}function Jy(e,t,o,a){const n=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&a&&(a[r/8]=i);const l=r*n+s;let f=!0;for(let c=0;f&&c<=8;c++)for(let u=0;u<=8;u++)if(t[l+c*n+u]!==t[l]){f=!1;break}if(f){const c=l+4*n+4;let u=l;for(const d of[n,1,-n,-1])for(let h=0;h<8;h++)e[i++]=c,e[i++]=u,u+=d,e[i++]=u}else for(let c=0;c<8;c++)for(let u=0;u<8;u++){const d=l+c*n+u;e[i++]=d,e[i++]=d+n,e[i++]=d+1,e[i++]=d+n,e[i++]=d+n+1,e[i++]=d+1}}return i}const ru=new pe,Mf=new to;function e6(e,t,o,a){ru.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),Mf.setFromProjectionMatrix(ru.multiply(this.matrixWorld));const{rows:n,offsets:i}=a.userData;let r=0,s=n.length;for(;r<s&&!Mf.intersectsBox(n[r]);)r++;for(;s>r&&!Mf.intersectsBox(n[s-1]);)s--;a.setDrawRange(i[r],i[s]-i[r])}function t6(e,t,o,a){return o6(e,t,o,a,8)}function o6(e,t,o,a,n,i){const r=o/n,s=[],l=new Uint32Array(r+1),f=Jy(e.index.array,t,o,l);for(let c=0;c<r;c++){const u=new Nt,d=c*n*(o+1);let h=1/0,m=-1/0;for(let p=d;p<d+(n+1)*(o+1);p++)h=Math.min(h,t[p]),m=Math.max(m,t[p]);u.min.set(0,h,a*c/r),u.max.set(a,m,a*(c+1)/r),s.push(u.expandByScalar(.1))}return l[r]=f,e.userData={rows:s,offsets:l},e.setDrawRange(0,f),e6}const vs=Ke+1,Q3=[];for(let e=0;e<1024;e++){let t=0,o=0;for(let a=1,n=e;a<32;a*=2,n>>=2){const i=n>>1&1,r=(n^i)&1;if(!r){const s=t;t=i?a-1-o:o,o=i?a-1-s:s}t+=a*i,o+=a*r}t<Ke/4&&o<Ke/4&&Q3.push(4*t+4*o*vs)}function a6(e){const t=e.index.array;let o=0;for(const a of Q3)for(let n=0;n<4;n++)for(let i=0;i<4;i++){const r=a+n*vs+i;t[o++]=r,t[o++]=r+vs,t[o++]=r+1,t[o++]=r+vs,t[o++]=r+vs+1,t[o++]=r+1}return e}let Zr;class n6 extends Ae{dispose(){this.setIndex(null),this.deleteAttribute("uv"),super.dispose()}}function i6(e){Zr??(Zr=a6(B0(ta,Ke,!0)));const t=new n6;return t.setIndex(Zr.index),t.setAttribute("uv",Zr.attributes.uv),t.setAttribute("position",e??Zr.attributes.position.clone()),t}function s6({position:e,normal:t,low:o,high:a,index:n,uv:i}){const r=new de(e,3),s=n?new Ae:i6(r);return n&&(s.setIndex(new de(n,1)),s.setAttribute("position",r),s.setAttribute("uv",new de(i,2))),s.setAttribute("normal",new de(t,3)),s.boundingSphere=new Qe(new F(ta/2,(o+a)/2,ta/2),Math.hypot(ta,ta,a-o)/2+.001),s}function*r6(e){const t=new Int16Array(e);let o=0;for(const[a,n]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let h=o;h<r;){const m=t[h],p=t[h+1];if(m<3||p<3)throw Error("Invalid skyline geometry");s+=m*2,l+=p+m*6,h+=4+2*m+t[h+2]+p}const f=new Float32Array(s*3),c=s>65535?new Uint32Array(l):new Uint16Array(l);let u=0,d=0;for(;o<r;){const h=t[o++],m=t[o++],p=t[o++],v=t[o++]*.25,g=u/3,x=o+2*h;let y=0,w=0;for(let b=0;b<h;b++){const z=u/3,k=t[o++]*.25,S=t[o++]*.25;f[u++]=k,f[u++]=v,f[u++]=S,f[u++]=k,f[u++]=-3,f[u++]=S;const M=b+1===(y<p?t[x+y]:h),A=M?g+w*2:z+2;c[d++]=z+1,c[d++]=z,c[d++]=A,c[d++]=A,c[d++]=A+1,c[d++]=z+1,M&&(w=b+1,y++)}o+=p;for(let b=0;b<m;b+=3)c[d++]=g+t[o]*2,c[d++]=g+t[o+2]*2,c[d++]=g+t[o+1]*2,o+=3}yield{x:a,z:n,positions:f,indices:c}}}const l6=new G({uniforms:{daylight:U},vertexShader:`
varying vec3 eye;
varying float altitude;
void main(){
vec4 world=modelMatrix*vec4(position,1.);
altitude=world.y;
eye=cameraPosition-world.xyz;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform bool daylight;
varying vec3 eye;
varying float altitude;
    ${be}
void main(){
if(altitude<.06)discard;
vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
}`});function c6(e,t,o){if(!o.some(n=>n>.06))return;const a=new re(t.geometry,l6);return a.intersectsFrustum=t.intersectsFrustum,a.onBeforeRender=t.onBeforeRender,a.onAfterRender=t.onAfterRender,a.position.copy(t.position),a.layers.set(2),e.add(a),a}const f6=new fo(2,2),d6=new G({uniforms:{daylight:U},vertexShader:`
uniform bool daylight;
varying vec2 crown;
varying vec3 leaf;
    ${be}
void main(){
vec3 origin=(modelMatrix*instanceMatrix)[3].xyz;
vec3 eye=cameraPosition-origin;
vec4 v=viewMatrix*vec4(origin,1.);
float radius=length(instanceMatrix[0].xz);
v.xy+=position.xy*vec2(radius,instanceMatrix[1].y)*1.13;
crown=position.xy;
vec3 tint=daylight?fract(instanceColor)*.86:vec3(.05,.095,.126);
leaf=airlight(eye,tint);
gl_Position=projectionMatrix*v;
}`,fragmentShader:`
varying vec2 crown;
varying vec3 leaf;
void main(){
if(dot(crown,crown)>1. && (crown.y>0.||abs(crown.x)>.06))discard;
gl_FragColor=vec4(leaf*(.84+.16*crown.y),1.);
}`});function u6(e,t){const o=new Fe(f6,d6,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new Qe(new F(0,40,0),880),e.add(o),o}const h6=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],rc=304,p6=new Set(h6),Za=Array.from({length:4},()=>({source:{value:null},area:new Ft(1e6,1e6,0,0)})),m6=Object.fromEntries(Za.map((e,t)=>["roofPage"+t,e.source])),v6={...m6,roofClock:Ve,roofArea:{value:Za.map(e=>e.area)}},g6=`
uniform sampler2D roofPage0,roofPage1,roofPage2,roofPage3;
uniform float roofClock;
uniform vec4 roofArea[4];
vec3 roofFinish(vec3 base, vec3 world, float strength, vec2 dx, vec2 dy){
if(strength<=0.||world.y<5.)return base;
for(int i=0;i<4;i++){
vec2 uv=(world.xz-roofArea[i].xy)/304.;
if(any(lessThan(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.))))continue;
vec2 gx=dx/304.,gy=dy/304.;
vec4 texel;
if(i==0)texel=textureGrad(roofPage0,uv,gx,gy);
else if(i==1)texel=textureGrad(roofPage1,uv,gx,gy);
else if(i==2)texel=textureGrad(roofPage2,uv,gx,gy);
else texel=textureGrad(roofPage3,uv,gx,gy);
float border=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))*304.;
float fade=smoothstep(.02,.39,roofClock-roofArea[i].z);
if(roofArea[i].w>0.)fade*=1.-smoothstep(0.,.26,roofClock-roofArea[i].w);
float weight=fade*smoothstep(.12,2.1,border)*strength*texel.a;
vec3 surface=texel.rgb;
float luma=dot(surface,vec3(.27,.62,.11));
surface=surface*vec3(1.11,1.105,1.13)+.043*(1.-smoothstep(.2,.52,luma));
return mix(base,surface,.93*weight);
}
return base;
}`,Qi=new F;function x6(e,t,o,a){const n=e.position;if(t>740||n.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(Qi.set(s/6.2,r/4.15,0).unproject(e).sub(n).normalize(),Qi.y>=-.025)continue;const l=(Math.min(n.y*.62,23)-n.y)/Qi.y;if(l>625)continue;const f=Math.floor((n.x+Qi.x*l)/rc)+"_"+Math.floor((n.z+Qi.z*l)/rc);p6.has(f)&&i.set(f,(i.get(f)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(a.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function J3(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const ep=new Map,$a=new Map;async function y6(e,t,o){const a=e.controller=new AbortController;e.key=t;let n;try{let i=$a.get(t);if(!i){const f=await ke("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([a.signal,AbortSignal.timeout(14e3)])});if(!f.ok)throw Error(f.status);if(i=await f.blob(),a.signal.aborted)return}if(n=await fa(i,{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),a.signal.aborted)return;for($a.delete(t),i.size<=8e5&&$a.set(t,i);$a.size>(o?3:4);)$a.delete($a.keys().next().value);if(await dt(),a.signal.aborted)return;const r=new eo(n);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*rc,l*rc,performance.now()*.001,0),e.source.value=r,e.controller=null,n=null}catch(i){a.signal.aborted||($a.delete(t),ep.set(t,performance.now()+3e4),J3(e),console.warn("Roof survey unavailable",t,i))}finally{n==null||n.close()}}function w6(e,t){const o=_e();if(t>740&&Pc())return;const a=x6(e,t,o,new Set(Za.map(s=>s.key))),n=performance.now();for(const s of Za)s.key&&(a.includes(s.key)?s.area.w=0:s.controller||!a.length||s.area.w&&s.area.w+.26<n*.001?J3(s):s.area.w||(s.area.w=n*.001));if(Za.some(s=>s.controller))return;const i=Za.find(s=>!s.key),r=a.find(s=>!Za.some(l=>l.key===s)&&!(ep.get(s)>n));if(i&&r)return y6(i,r,o)}const Qs=new Set;let M1=!1;function b6(e,t,o=2){const a=t&&t.length,n=a?t[0]*o:e.length;Qs.size&&Qs.clear();let i=tp(e,0,n,o,!0);const r=[];if(!i||i.next===i.prev)return r;let s=0,l=0,f=0;if(a&&(i=A6(e,t,i,o)),e.length>80*o){s=e[0],l=e[1];let c=s,u=l;for(let d=o;d<n;d+=o){const h=e[d],m=e[d+1];h<s&&(s=h),m<l&&(l=m),h>c&&(c=h),m>u&&(u=m)}f=Math.max(c-s,u-l),f=f!==0?32767/f:0}return z1(i,r,s,l,f),r}function tp(e,t,o,a,n){let i=null;if(n===q6(e,t,o,a)>0)for(let r=t;r<o;r+=a)i=fu(r/a|0,e[r],e[r+1],i);else for(let r=o-a;r>=t;r-=a)i=fu(r/a|0,e[r],e[r+1],i);return i&&Js(i,i.next)&&(tr(i),i=i.next),i}function Mn(e,t=e){const o=t===e;let a=e,n;do n=!1,a!==a.next&&(Qs.size===0||!Qs.has(a))&&(Js(a,a.next)||Ye(a.prev,a,a.next)===0)?((o||a===t)&&(t=a.prev),M1=!0,tr(a),a=a.prev,n=!0):(o||a!==t)&&(a=a.next,n=!o);while(n||a!==t);return t}function z1(e,t,o,a,n){n&&D6(e,o,a,n);let i=e,r=!1;for(;e.prev!==e.next;){const s=e.prev,l=e.next;if(Ye(s,e,l)<0&&(n?z6(e,o,a,n):M6(e))){t.push(s.i,e.i,l.i),tr(e),e=l,i=l;continue}if(e=l,e===i){if(M1=!1,e=Mn(e),M1){i=e;continue}if(!r){e=k6(e,t),i=e,r=!0;continue}S6(e,t,o,a,n);break}}}function M6(e){const t=e.prev,o=e,a=e.next,n=t.x,i=o.x,r=a.x,s=t.y,l=o.y,f=a.y,c=Math.min(n,i,r),u=Math.min(s,l,f),d=Math.max(n,i,r),h=Math.max(s,l,f);let m=a.next;for(;m!==t;){if(m.x>=c&&m.x<=d&&m.y>=u&&m.y<=h&&!(n===m.x&&s===m.y)&&cc(n,s,i,l,r,f,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function z6(e,t,o,a){const n=e.prev,i=e,r=e.next,s=n.x,l=i.x,f=r.x,c=n.y,u=i.y,d=r.y,h=Math.min(s,l,f),m=Math.min(c,u,d),p=Math.max(s,l,f),v=Math.max(c,u,d),g=P1(h,m,t,o,a),x=P1(p,v,t,o,a);let y=e.prevZ;for(;y&&y.z>=g;){if(y.x>=h&&y.x<=p&&y.y>=m&&y.y<=v&&y!==r&&!(s===y.x&&c===y.y)&&cc(s,c,l,u,f,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let w=e.nextZ;for(;w&&w.z<=x;){if(w.x>=h&&w.x<=p&&w.y>=m&&w.y<=v&&w!==r&&!(s===w.x&&c===w.y)&&cc(s,c,l,u,f,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function k6(e,t){let o=e,a=!1;do{const n=o.prev,i=o.next.next;np(n,o,o.next,i,!1)&&er(n,i)&&er(i,n)&&(t.push(n.i,o.i,i.i),tr(o),tr(o.next),o=e=i,a=!0),o=o.next}while(o!==e);return a?Mn(o):o}function S6(e,t,o,a,n){let i=e;do{let r=i.next.next;for(;r!==i.prev;){if(i.i!==r.i&&R6(i,r)){let s=ip(i,r);i=Mn(i,i.next),s=Mn(s,s.next),z1(i,t,o,a,n),z1(s,t,o,a,n);return}r=r.next}i=i.next}while(i!==e)}let k1=!1;function A6(e,t,o,a){const n=[];for(let i=0,r=t.length;i<r;i++){const s=t[i]*a,l=i<r-1?t[i+1]*a:e.length,f=tp(e,s,l,a,!1);f===f.next&&Qs.add(f),n.push(F6(f))}n.sort(P6),C6(e.length/a,t.length),ap(o,o),k1=!0;for(let i=0;i<n.length;i++)o=_6(n[i],o);return k1=!1,Mn(o)}function P6(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function _6(e,t){const o=L6(e,t);if(!o)return t;const a=ip(o,e),n=a.next;return ap(o,n.next),Mn(a,a.next),Mn(o,o.next)}const op=16;let qe=new Float64Array(0),lc=0;const S1=[],A1=[];function C6(e,t){const o=Math.ceil((e+2*t)/op)+t+2;qe.length<o*4&&(qe=new Float64Array(o*4)),lc=0}function ap(e,t){let o=e;do{const a=lc++;S1[a]=o;let n=o.x,i=o.y,r=o.x,s=o.y,l=0;do{const c=o.next;o.z=a,c.x<n&&(n=c.x),c.x>r&&(r=c.x),c.y<i&&(i=c.y),c.y>s&&(s=c.y),o=c}while(++l<op&&o!==t);A1[a]=o;const f=a*4;qe[f]=n,qe[f+1]=i,qe[f+2]=r,qe[f+3]=s}while(o!==t)}function T6(e,t){const o=e.z*4;t.x<qe[o]&&(qe[o]=t.x),t.y<qe[o+1]&&(qe[o+1]=t.y),t.x>qe[o+2]&&(qe[o+2]=t.x),t.y>qe[o+3]&&(qe[o+3]=t.y)}function lu(e){let t=A1[e];for(;t.prev.next!==t;)t=t.next;return A1[e]=t,t}function cu(e){let t=S1[e];for(;t.prev.next!==t;)t=t.next;return S1[e]=t,t}function L6(e,t){let o=t;const a=e.x,n=e.y;let i=-1/0,r;if(Js(e,o))return o;for(let d=0,h=0;d<lc;d++,h+=4){if(n<qe[h+1]||n>qe[h+3]||qe[h]>a||qe[h+2]<=i)continue;const m=lu(d);o=cu(d);do{if(o.prev.next===o){if(Js(e,o.next))return o.next;if(n<=o.y&&n>=o.next.y&&o.next.y!==o.y){const p=o.x+(n-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=a&&p>i&&(i=p,r=o.x<o.next.x?o:o.next,p===a))return r}}o=o.next}while(o!==m)}if(!r)return null;const s=r.x,l=r.y,f=Math.min(n,l),c=Math.max(n,l);let u=1/0;for(let d=0,h=0;d<lc;d++,h+=4){if(qe[h+2]<s||qe[h]>a||qe[h+3]<f||qe[h+1]>c)continue;const m=lu(d);o=cu(d);do{if(o.prev.next===o&&a>=o.x&&o.x>=s&&a!==o.x&&cc(n<l?a:i,n,s,l,n<l?i:a,n,o.x,o.y)){const p=Math.abs(n-o.y)/(a-o.x);(er(o,e)||o.y===n&&o.next.y===n&&o.next.x>a)&&(p<u||p===u&&(o.x>r.x||o.x===r.x&&I6(r,o)))&&(r=o,u=p)}o=o.next}while(o!==m)}return r}function I6(e,t){return Ye(e.prev,e,t.prev)<0&&Ye(t.next,e,e.next)<0}const Ot=[];let Kn=[],Oa=new Uint32Array(0),Ji=new Uint32Array(0);const es=new Uint32Array(256);function D6(e,t,o,a){let n=e,i=0;do n.z=P1(n.x,n.y,t,o,a),Ot[i++]=n,n=n.next;while(n!==e);E6(i);let r=null;for(let s=0;s<i;s++){const l=Ot[s];l.prevZ=r,r&&(r.nextZ=l),r=l}r.nextZ=null,Ot.fill(null,0,i),Kn.fill(null,0,i)}function E6(e){if(e<=32){for(let t=1;t<e;t++){const o=Ot[t],a=o.z;let n=t-1;for(;n>=0&&Ot[n].z>a;)Ot[n+1]=Ot[n],n--;Ot[n+1]=o}return}Oa.length<e&&(Oa=new Uint32Array(e),Ji=new Uint32Array(e),Kn=new Array(e));for(let t=0;t<e;t++)Oa[t]=Ot[t].z;Qr(e,Ot,Oa,Kn,Ji,0),Qr(e,Kn,Ji,Ot,Oa,8),Qr(e,Ot,Oa,Kn,Ji,16),Qr(e,Kn,Ji,Ot,Oa,24)}function Qr(e,t,o,a,n,i){es.fill(0);for(let s=0;s<e;s++)es[o[s]>>>i&255]++;let r=0;for(let s=0;s<256;s++){const l=es[s];es[s]=r,r+=l}for(let s=0;s<e;s++){const l=o[s],f=es[l>>>i&255]++;a[f]=t[s],n[f]=l}}function P1(e,t,o,a,n){return e=(e-o)*n|0,t=(t-a)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function F6(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function cc(e,t,o,a,n,i,r,s){return(n-r)*(t-s)>=(e-r)*(i-s)&&(e-r)*(a-s)>=(o-r)*(t-s)&&(o-r)*(i-s)>=(n-r)*(a-s)}function R6(e,t){const o=Js(e,t)&&Ye(e.prev,e,e.next)>0&&Ye(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||er(e,t)&&er(t,e)&&(Ye(e.prev,e,t.prev)!==0||Ye(e,t.prev,t)!==0))&&!U6(e,t)&&(o||j6(e,t))}function Ye(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function Js(e,t){return e.x===t.x&&e.y===t.y}function np(e,t,o,a,n=!0){const i=Ye(e,t,o),r=Ye(e,t,a),s=Ye(o,a,e),l=Ye(o,a,t);return(i>0&&r<0||i<0&&r>0)&&(s>0&&l<0||s<0&&l>0)?!0:n?!!(i===0&&Jr(e,o,t)||r===0&&Jr(e,a,t)||s===0&&Jr(o,e,a)||l===0&&Jr(o,t,a)):!1}function Jr(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function U6(e,t){const o=Math.min(e.x,t.x),a=Math.max(e.x,t.x),n=Math.min(e.y,t.y),i=Math.max(e.y,t.y);let r=e;do{const s=r.next;if(r.x>a&&s.x>a||r.x<o&&s.x<o||r.y>i&&s.y>i||r.y<n&&s.y<n){r=s;continue}if(r.i!==e.i&&s.i!==e.i&&r.i!==t.i&&s.i!==t.i&&np(r,s,e,t))return!0;r=s}while(r!==e);return!1}function er(e,t){return Ye(e.prev,e,e.next)<0?Ye(e,t,e.next)>=0&&Ye(e,e.prev,t)>=0:Ye(e,t,e.prev)<0||Ye(e,e.next,t)<0}function j6(e,t){let o=e,a=!1;const n=(e.x+t.x)/2,i=(e.y+t.y)/2;do{const r=o.next;o.y>i!=r.y>i&&n<(r.x-o.x)*(i-o.y)/(r.y-o.y)+o.x&&(a=!a),o=r}while(o!==e);return a}function ip(e,t){const o=_1(e.i,e.x,e.y),a=_1(t.i,t.x,t.y),n=e.next,i=t.prev;return e.next=t,t.prev=e,o.next=n,n.prev=o,a.next=o,o.prev=a,i.next=a,a.prev=i,a}function fu(e,t,o,a){const n=_1(e,t,o);return a?(n.next=a.next,n.prev=a,a.next.prev=n,a.next=n):(n.prev=n,n.next=n),n}function tr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),k1&&T6(e.prev,e.next)}function _1(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function q6(e,t,o,a){let n=0;for(let i=t,r=o-a;i<o;i+=a)n+=(e[r]-e[i])*(e[i+1]+e[r+1]),r=i;return n}function W6(e,t,o,a,n){function i(u,d,h,m,p,v,g){const x=u-m/2,y=u+m/2,w=d-p/2,b=d+p/2,z=h-v/2,k=h+v/2;for(const S of[x,y])t([S,w,z],[S,w,k],[S,b,k],[S,b,z],g);for(const S of[w,b])t([x,S,z],[y,S,z],[y,S,k],[x,S,k],g);for(const S of[z,k])o(x,y,w,b,S,g)}o(0,e,1.43,8.15,.095,3);for(let u=0;u<60;u++)i((u+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const u of[2.41,4.92,5.23,7.77])i(e*.5,u,.16,e,.095,.096,1);for(let u=0;u<12;u++){const d=3.12+u*6.82;for(const h of[-1,1])i(d+h*.31,4.85,.539,.442,6.56,.74,4);i(d,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[u,d]of[[7.5,14.4],[67.6,26.8]])i(u,5.24,1.19,d,.22,2.03,4),i(u,5.09,1.2,d-.05,.08,2,6),i(u,5.22,2.23,d,.139,.068,1);for(const[u,d,h,m]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((h+m)/2,u+1.01,d,m-h,.059,.063,1),i((h+m)/2,u+.14,d,m-h,.046,.048,1);for(let p=h;p<m;p+=1.46)i(p,u+.52,d,.033,1.04,.045,1)}const r={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},s=1.96,l=33.57,f=-4.15,c=27.8;i(c,l-.084,f-.16,11.86,.098,.128,1),i(c,l+.77,f-.22,11.86,.075,.075,1);for(const[u,d]of[..."PALACE"].entries()){const h=r[d],m=h.flat(),p=c+(2.5-u)*2.02+.76;i(p-.72,l+.44,f-.22,.075,1.15,.075,1);const v=([x,y],w)=>[p-s*x,l+s*y,w],g=b6(m.flat(),h.length>1?[h[0].length]:[]);for(const x of[f,f-.155]){const y=a(...v(m[0],x),5);for(const w of m.slice(1))a(...v(w,x),5);for(const w of g)n.push(y+w)}for(const x of h)x.forEach((y,w)=>{const b=x[(w+1)%x.length];t(v(y,f),v(b,f),v(b,f-.155),v(y,f-.155),5)})}}const du=73,uu=962.57,V6=1044.04;function B6(){const e=[],t=[],o=[];function a(d,h,m,p){const v=uu+d;return e.push(743.07+(v-1004.25)*.06035+m,h,v-m*.06035),t.push(d,h,m,p),e.length/3-1}function n(d,h,m,p,v){const g=e.length/3;for(const x of[d,h,m,p])a(...x,v);o.push(g,g+1,g+2,g,g+2,g+3)}const i=V6-uu,r=i/du;function s(d,h,m,p,v,g){n([d,m,v],[d,p,v],[h,p,v],[h,m,v],g)}function l(d,h,m){n([0,d,.09],[i,d,.09],[i,d,h],[0,d,h],m)}for(let d=0;d<6;d++){const h=9.74+d*2.965,m=h-.89,p=h+.89;s(0,i,m,p,.09,0);for(let v=0;v<=du;v++){const g=v*r;s(g-.041,g+.041,m,p,.162,1);for(const x of[g-.041,g+.041])n([x,m,.09],[x,p,.09],[x,p,.162],[x,m,.162],1)}for(const v of[m,p])l(v,.27,2),s(0,i,v-.034,v+.034,.273,1);s(0,i,p,d===5?26.59:m+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const d of[0,i])n([d,8.15,.04],[d,26.59,.04],[d,26.59,.27],[d,8.15,.27],2);W6(i,n,s,a,o);const f=new Ae;f.setIndex(o),f.setAttribute("position",new xe(e,3)),f.setAttribute("panel",new xe(t,4)),f.computeBoundingBox();const c=new G({uniforms:{daylight:U,...Pn,...pi,...me,waveTime:Ve},side:Ze,vertexShader:`
attribute vec4 panel;
varying vec3 p;
varying vec3 st;
flat varying float kind;
void main(){
p=position;st=panel.xyz;kind=panel.w;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
varying vec3 p;
varying vec3 st;
flat varying float kind;
uniform bool daylight;
uniform float waveTime;
   ${be}
   ${we}
   ${_c}
   ${cr}
float hash(float n){return fract(sin(n*15.361)*1896.73);}
void main(){
vec3 eye=cameraPosition-p;
vec3 v=normalize(eye);
vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
vec3 n=normalize(vec3(1.,0.,-.06035));
float sun=exposureAt(p+n*.1,n,1.)*max(0.,dot(normal,sunVector));
float bay=st.x/${r.toFixed(7)};
float band=(st.y-9.74)/2.965;
float row=round(band);
float id=floor((floor(bay)+mod(row*7.,4.))/(2.+floor(hash(row+37.)*3.)))+row*41.;
float aa=max(.001,fwidth(st.x));
float py=max(.001,fwidth(st.y));
float y=st.y-9.74-row*2.965;
float x=fract(bay)-.5;
vec3 tint;
float pool=pow(.5+.5*cos((st.x-3.1)*.9213),5.);
if(kind>5.5){
tint=vec3(.32,.204,.123)*(.64+.36*sin(st.x*40.));
if(!daylight)tint+=vec3(.82,.56,.27)*smoothstep(.88,.965,cos(st.x*2.7));
}else if(kind>4.5){
float edge=.52+.48*max(0.,dot(normal,n));
tint=edge*(daylight?vec3(.96,.72,.24)*(.72+.68*sun):vec3(1.,.693,.22));
}else if(kind>3.5){
float side=.6+.4*max(0.,dot(normal,n));
tint=side*(daylight?vec3(.65,.66,.66)*(.66+.39*sun):vec3(.48,.415,.36)*(.53+.47*smoothstep(2.,6.,p.y)));
}else if(kind>2.5){
vec2 slope=vec2(dot(normalize(vec3(.06035,0.,1.)),v),v.y)/max(.2,dot(n,v));
vec2 back=st.xy-3.3*slope;
float storey=step(5.2,st.y);
float cell=floor(st.x/6.82);
float lit=step(.24,hash(cell+storey*21.+5.));
float mullion=smoothstep(.03,.065+aa,abs(fract(back.x*.28)-.5));
float ceiling=smoothstep(4.35,4.62,back.y-storey*2.75);
float lamp=step(.84,cos(back.x*2.65))*ceiling;
float wall=(.57+.21*cos(back.x*.78)+.13*ceiling+.67*lamp)*(.55+.45*mullion);
tint=daylight?vec3(.193,.238,.253)*(.79+.47*wall):vec3(.058,.093,.162)+vec3(.96,.68,.422)*lit*wall*.77;
tint+=vec3(.52,.46,.39)*(.084+.072*cos(st.x*.9))*smoothstep(3.,7.,st.y);
tint*=.44+.56*smoothstep(1.7,3.3,st.y);
}else if(kind>1.5){
float top=abs(normal.y);
float joint=abs(fract(bay*.5+.5)-.5)*2.23;
float edge=1.-smoothstep(.005,.012+aa,joint);
float shade=mix(.69,1.,smoothstep(.89,1.04,abs(y)));
float grit=hash(floor(st.x*135.)+132.*floor(st.y*141.));
float grain=(grit-.5)*.11*(1.-smoothstep(.005,.032,aa));
float stone=.79+grain+.038*hash(floor(bay*.5)+17.*floor(band));
tint=vec3(1.,.992,.952)*stone*shade*(1.-.39*edge*(1.-smoothstep(.03,.37,aa)));
tint*=daylight?vec3(.69,.75,.81)+sun*vec3(.35,.29,.26):vec3(.24,.32,.49);
tint*=1.-top*.32;
if(!daylight)tint+=vec3(.28,.155,.069)*(.35+.65*pool)*exp(-.12*(st.y-8.));
}else if(kind>.5){
tint=vec3(.134,.158,.17)*(daylight?.78+sun*.6:.46);
tint+=vec3(.26,.26,.23)*pow(max(0.,dot(reflect(-v,normal),sunVector)),29.)*sun;
}else{
vec3 tangent=normalize(vec3(.06035,0.,1.));
vec2 slope=vec2(dot(tangent,v),v.y)/max(.2,dot(n,v));
float lit=step(.51,hash(id+17.));
float pane=floor(bay)+row*89.;
vec2 back=vec2(st.x,y)-slope*3.1;
float desk=smoothstep(-.31,-.27,back.y);
float ceiling=smoothstep(.86,.95,back.y);
float stripe=abs(fract(back.x*.32)-.5);
float divider=1.-smoothstep(.025,.034+aa,stripe);
float line=abs(fract((back.y+.32)*.37)-.5);
float tube=(1.-smoothstep(.024,.033+py,line))*step(.15,stripe);
float cabinet=(1.-smoothstep(.08,.14,abs(fract(back.x*.64)-.5)))*(1.-smoothstep(-.21,.04,back.y));
float fixture=.84+.16*hash(floor(back.x*.32)+row*36.);
float wall=(.44+.25*desk+.18*ceiling-.28*divider+.46*tube-.22*cabinet)*fixture;
float blind=hash(id*4.77+4.)*.88+.12*hash(pane+18.);
float lowered=smoothstep(.56,.91,blind);
float fabric=smoothstep(.91-lowered*1.72-py,.91-lowered*1.72+py,y-slope.y*.15);
float slat=.91+.09*cos((y-slope.y*.15)*140.)*(1.-smoothstep(.012,.05,py));
vec3 light=mix(vec3(1.,.66,.35),vec3(.82,.92,1.),hash(id*.47));
vec3 interior=daylight?vec3(.17,.22,.24)*wall:mix(vec3(.038,.071,.122),light*wall*(.54+.34*hash(id+28.)),lit);
interior=mix(interior,(daylight?vec3(.41,.46,.437):light*(.081+.3*lit))*slat,fabric);
vec3 reflection=reflect(-v,normalize(n+vec3(0.,.008*(hash(pane)-.5),.004*x)));
vec3 sky=domeReady?photographedSky(reflection,2.4):horizonColor(reflection);
float fres=pow(1.-max(0.,dot(v,n)),4.);
vec3 water=daylight?vec3(.23,.317,.342):vec3(.031,.055,.091);
vec3 outside=mix(water,sky,smoothstep(-.03,.026,reflection.y));
outside=streetImage(outside,p,n,vec2(x*.016,.026*(hash(pane)-.5)));
tint=mix(interior,outside*vec3(.79,.94,.98),(daylight?.39:.13)+.46*fres);
tint*=.71+.29*smoothstep(-.02,.16+py,.89-abs(y));
tint*=.85+.15*smoothstep(.0,.13+aa,.5-abs(x));
}
gl_FragColor=vec4(airlight(eye,tint),1.);
}`}),u=new re(f,c);return u.name="Palace · Eteläranta 10",u.layers.enable(1),u}const N6=`
vec3 arcadeLight(vec3 color,vec2 at,float grit){
if(at.y<960.||at.y>1047.||at.x<738.||at.x>757.)return color;
float s=at.y-962.57;
float d=at.x-743.07-(at.y-1004.25)*.06035;
float falloff=(1.-smoothstep(6.,11.,d))*smoothstep(-.35,.03,d)
*smoothstep(-1.,1.,s)*(1.-smoothstep(80.6,82.6,s));
if(falloff<.001)return color;
float pier=abs(mod(s-3.12+3.41,6.82)-3.41);
float occlusion=1.-smoothstep(.41,1.22+.24*d,pier);
float cover=max(1.-smoothstep(7.,8.,abs(s-7.5)),1.-smoothstep(12.9,14.,abs(s-67.6)));
float canopy=cover*(1.-smoothstep(1.75,2.52,d));
color*=1.-falloff*(.39*exp(-d*.84)+.41*occlusion*exp(-abs(d-.8))+.17*canopy);
if(!daylight){
float lobby=step(.24,fract(sin((floor(s/6.82)+5.)*15.361)*1896.73));
float glow=(.36+.64*lobby)*(.49+.51*(1.-occlusion))*exp(-.39*abs(d-1.42));
float stripe=.91+.09*cos(s*4.63+.32*grit);
float spots=.46*canopy*(.55+.45*cos(s*2.7));
color+=vec3(.385,.253,.139)*falloff*(glow+spots)*(stripe+.41*grit);
}
return color;
}
`;function $6(){const e=[],t=[],o=[],a=[];let n=893;const i=()=>(n=n*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const f=(l+i())/16,c=(s+i())/16,u=.061+.055*i(),d=i()*6.283;for(let h=0;h<2;h++){const m=u*(1-h*.114),p=d+h*1.57,v=.106+.051*i(),g=.79+.36*i(),x=e.length/3,y=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((y+.5+.48*w)*.25,b),e.push(f,w,c),a.push(m,p,v,g);o.push(x,x+1,x+2,x+2,x+1,x+3)}}const r=new Ae;return r.setAttribute("position",new xe(e,3)),r.setAttribute("blade",new xe(a,4)),r.setAttribute("uv",new xe(t,2)),r.setIndex(o),r}let hu,pu;function O6(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const a=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*a(),l=a()*2-1,f=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),c=5+51*a(),u=1+a()*2;t.fillStyle="rgb("+Math.round(98+a()*157)+",0,0)",t.beginPath(),t.moveTo(s-u,96),t.quadraticCurveTo(s-u+l*8,c+18,f,c),t.quadraticCurveTo(s+u+l*8,c+18,s+u,96),t.fill()}const n=new Mo(e);return n.premultiplyAlpha=!0,n}function C1(e,t){const{ground:o,grid:a}=e,i=e.compact?6:10,r=i+6;pu??(pu=O6());const s=new G({uniforms:{daylight:U,waveTime:Ve,turf:{value:pu},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:Ze,alphaToCoverage:!0,vertexShader:`
uniform sampler2D dayMap,aerial,base;
uniform bool daylight;
uniform float waveTime;
attribute vec4 blade;
varying vec3 color; varying vec2 bladeUV;
void main(){
vec2 cell=instanceMatrix[3].xz;
vec2 t=fract(position.xz+instanceMatrix[1].xy);
vec2 point=cell+2.*t;
vec2 st=vec2(point.x,1216.-point.y)/1216.;
vec3 field=textureLod(dayMap,st,0.).rgb;
float green=field.g-max(field.r,field.b);
vec4 h=instanceMatrix[0];
float y=t.x+t.y<1.?h.x+dot(t,h.yz-h.xx):h.w+dot(1.-t,h.zy-h.ww);
vec3 root=(modelMatrix*vec4(point.x,y,point.y,1.)).xyz;
float dist=length(cameraPosition-root);
if(green<.039||dist>${i}.){gl_Position=vec4(2.,2.,2.,1.);return;}
vec4 photo=textureLod(aerial,st,0.);
float lush=1.-smoothstep(.018,.114,max(photo.r,photo.b)-photo.g);
float size=(1.-smoothstep(${i*.54},${i}.,dist))*smoothstep(.039,.067,green)*mix(1.,lush,photo.a);
bladeUV=uv; float tip=uv.y;
float phase=dot(root.xz,vec2(.34,.23))-waveTime*1.52;
float lengthBlade=blade.x*size*(.91+.12*sin(root.x*3.+root.z*2.7));
vec2 axis=vec2(cos(blade.y),sin(blade.y));
root.xz+=position.y*blade.z*vec2(axis.y,-axis.x)*size;
root.xz+=tip*lengthBlade*(axis*.19+vec2(.21,.105)*sin(phase));
vec2 slope=(t.x+t.y<1.?h.yz-h.xx:h.ww-h.zy)*.5;
root.y+=dot(slope,position.y*blade.z*vec2(axis.y,-axis.x)*size)+tip*(lengthBlade+.005)-.005;
vec3 soil=daylight?field:textureLod(base,st,0.).rgb;
vec3 lift=daylight?photo.rgb:photo.rgb*vec3(.21,.30,.43)+vec3(.011,.026,.057);
vec3 tint=mix(soil,lift,.88*photo.a);
color=tint*blade.w*mix(vec3(.86,.95,.75),vec3(1.59,1.63,1.06),tip);
gl_Position=projectionMatrix*viewMatrix*vec4(root,1.);
}`,fragmentShader:`
varying vec3 color; varying vec2 bladeUV;
uniform sampler2D turf;
void main(){
vec4 m=texture2D(turf,bladeUV);
if(m.a<.14)discard;
gl_FragColor=vec4(color*(.66+.62*m.r/m.a),smoothstep(.12,.79,m.a));
}
  `});hu??(hu=$6());const l=new Fe(hu,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let f,c;const u=(h,m)=>Om(a,h,m),d=new pe;return h=>{const m=h.position.x-l.position.x,p=h.position.z-l.position.z;if(m<-i||m>ta+i||p<-i||p>ta+i||Math.abs(h.position.y-u(m,p))>i+3){l.visible=!1;return}const v=Math.floor(m/2),g=Math.floor(p/2);if(v!==f||g!==c){f=v,c=g;let x=0;for(let y=v-r/2;y<v+r/2;y++)for(let w=g-r/2;w<g+r/2;w++){if(y<0||w<0||y>=608||w>=608||(y-v)**2+(w-g)**2>(i/2+2)**2)continue;const b=y*2,z=w*2,k=Math.floor((b+1)*768/ta)+768*Math.floor((z+1)*768/ta);t[k>>3]&1<<(k&7)&&(d.elements[0]=u(b,z),d.elements[1]=u(b+2,z),d.elements[2]=u(b,z+2),d.elements[3]=u(b+2,z+2),d.elements[4]=(y*71+w*937)%1021/1021,d.elements[5]=(y*581+w*43)%1031/1031,d.setPosition(b,0,z),l.setMatrixAt(x++,d))}l.count=x,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}let Il=0;const T1=new Map,L1=new Map,an=32,Zn=1216/an,mu=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function I1(e,t,o){return[vu(e,t,6),vu(e,o,9)]}function sp(e,t,o,a){Il++;const n=e.y*65536+e.x,[i,r]=a??I1(e,t,o);i?T1.set(n,i):T1.delete(n),r?L1.set(n,r):L1.delete(n)}function vu({x:e,y:t},o,a){if(!(o!=null&&o.length))return;const n=new Array(Zn*Zn),i=new Map,r=e*1216,s=t*1216;function l(c){var p;const u=Math.max(0,Math.floor((Math.min(c.a,c.u)-r-a)/an)),d=Math.min(Zn-1,Math.floor((Math.max(c.a,c.u)-r+a)/an)),h=Math.max(0,Math.floor((Math.min(c.b,c.v)-s-a)/an)),m=Math.min(Zn-1,Math.floor((Math.max(c.b,c.v)-s+a)/an));for(let v=h;v<=m;v++)for(let g=u;g<=d;g++)(n[p=v*Zn+g]??(n[p]=[])).push(c)}function f(c,u,d,h){const m=mu(c,u);i.has(m)||i.set(m,[]);const p=Math.hypot(d-c,h-u);if(p<.1)return;const v={a:c,b:u,u:d,v:h,length:p,dx:(d-c)/p,dz:(h-u)/p};return i.get(m).push(v),v}for(let c=0;c<o.length;c+=4){const u=o[c]+1216*e,d=o[c+1]+1216*t,h=o[c+2]+1216*e,m=o[c+3]+1216*t,p=f(u,d,h,m);p&&(p.reverse=f(h,m,u,d),p.reverse.reverse=p,l(p))}for(const c of i.values())for(const u of c){let d=.59;for(const h of i.get(mu(u.u,u.v))||[]){const m=u.dx*h.dx+u.dz*h.dz;m>d&&(d=m,u.next=h)}}return{cells:n,left:r,top:s}}const D1=Array.from({length:4},()=>new Float64Array(2));function gu(e,t,o){for(let a=0;a<24&&t>e.length&&e.next;a++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const zf=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),xu=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function el(e,t,o,a){return o+t>=0?gu(e,t+o,D1[a]):gu(e.reverse,e.length-t-o,D1[a])}function G6(e,t,o,a,n){const i=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!i)return;const r=i.cells[Math.floor((t.x-i.left)/an)+Zn*Math.floor((t.z-i.top)/an)];if(!r)return;const s=t.angle*Math.PI/180,l=Math.sin(s),f=-Math.cos(s);let c=1/0,u,d;for(const w of r){const b=w.dx*l+w.dz*f;if(Math.abs(b)<.64)continue;const z=Math.min(w.length,Math.max(0,(t.x-w.a)*w.dx+(t.z-w.b)*w.dz)),k=w.a+z*w.dx,S=w.b+z*w.dz,M=(t.x-k)**2+(t.z-S)**2;if(M>(a?81:36))continue;const A=o?Math.min(a?26:5,Math.abs((k-o.x)*w.dz-(S-o.z)*w.dx)*(a?6:1.6)):0,P=M+12*(1-Math.abs(b))+A;P>=c||(c=P,u=b>0?w:w.reverse,d=b>0?z:w.length-z)}if(!u)return;const h=a?zi/2:14,m=a?h/2:h/3,p=el(u,d,h,0),v=el(u,d,m,1),g=el(u,d,-m,2),x=el(u,d,-h,3),y=zf(v,g);if(a){t.x=u.a+d*u.dx,t.z=u.b+d*u.dz;const w=Math.cos(y),b=Math.sin(y),z=(n==null?void 0:n.bends)??[0,0,0,0];for(let k=0;k<4;k++){const S=D1[k];z[k]=(S[0]-t.x)*w-(S[1]-t.z)*b}t.railOffsets=z}else{t.x=(v[0]+g[0])*.5,t.z=(v[1]+g[1])*.5;const w=(n==null?void 0:n.bends)??[0,0];w[0]=xu(zf(p,v),y),w[1]=xu(zf(g,x),y),t.hinges=w}return t.angle=(360-y*180/Math.PI)%360,n?(n.x=t.x,n.z=t.z,n):{x:t.x,z:t.z}}function H6(e,t,o,a){const n=e.mode==="train",i=o>=e.lastTime&&o-e.lastTime<(n?5:4),r=e.railBuffer??(e.railBuffer={x:-0,z:-0,angle:-0,bends:n?[-0,-0,-0,-0]:[-0,-0],rawX:-0,rawZ:-0,rawAngle:-0,stable:!1,revision:Il,platforms:a});if(e.lastTime=o,i&&r.stable&&r.revision===Il&&r.platforms===a&&t.x===r.rawX&&t.z===r.rawZ&&t.angle===r.rawAngle){t.x=r.x,t.z=r.z,t.angle=r.angle,n?t.railOffsets=e.track?void 0:r.bends:t.hinges=r.bends;return}const s=r.x,l=r.z,f=e.track,c=i&&e.rail;r.rawX=t.x,r.rawZ=t.z,r.rawAngle=t.angle,r.revision=Il,r.platforms=a,n?(t.railOffsets=void 0,e.track=Gm(t,a,i?e.track:void 0),e.track&&(r.x=t.x,r.z=t.z,e.rail=r)):t.hinges=void 0,e.track||(e.rail=G6(n?L1:T1,t,c,n,r)),r.angle=t.angle,r.stable=!!(c&&e.rail&&f===e.track&&s===r.x&&l===r.z)}function X6(e){const t=[],r=u=>459.96-(u-110)*.0476;function s(u,d,h,m,p,v,g,x=0){const y=new Fi().setFromEuler(new Sn(0,.0475,x,"YXZ"));t.push([new pe().compose(new F(u,d,h),y,new F(m,p,v)),new tt(g).convertLinearToSRGB()])}const l=82.5/40;for(let u=0;u<=40;u++){const d=110.35+u*l;if(s(d,34.71,r(d)+.99,.088,1.93,.11,11318711),u===40)break;const h=d+l/2;for(const m of[-1,1])s(h,35.04,r(h)+.99,Math.hypot(l,1.18),.063,.075,11318711,m*Math.atan2(1.18,l));s(d,34.18,r(d)+1.48,.11,.14,1.27,6186345)}for(const u of[34.45,35.65])s(151.6,u,r(151.6)+.99,82.64,.092,.125,11318711);for(const u of[133,169.5]){const d=u===133?43.9:28.6;s(u,34.73,r(u)+8,d,.15,.86,6186345);for(const h of[7.6,8.4]){s(u,35.46,r(u)+h,d,.04,.045,3356995);for(let m=-d/2;m<d/2;m+=2.5)s(u+m,34.8,r(u+m)+h,.044,1.42,.043,6186345)}}for(const[u,d,h,m,p]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(u,34.84,d,h+.35,1.11,m+.34,3356995),s(u,35.67,d,h,.92,m,11318711),s(u,36.16,d,h+.09,.07,m+.09,p?3356995:14277071);for(const v of[-1,1]){for(let g=0;g<6;g++)s(u+v*h*.5,35.41+.09*g,d,.046,.048,m-.16,6186345);s(u,36.22,d+v*(m*.5-.08),h,.055,.067,6186345)}if(p){for(let v=0;v<20;v++){const g=(v+.5)*Math.PI/10,x=.82*Math.cos(g),y=.82*Math.sin(g);s(u+x,36.26,d+y,.082,.14,.08,11318711)}for(let v=-6;v<=6;v++)s(u,36.22,d+v*.12,2*Math.sqrt(.62-(v*.12)**2),.034,.058,6186345)}else s(u,36.21,d,h,.052,.044,6186345)}const f=new bo;f.setAttribute("part",new l0(new Uint8Array(f.attributes.position.count).fill(6),1));const c=new Fe(f,e,t.length);return t.forEach(([u,d],h)=>{c.setMatrixAt(h,u),c.setColorAt(h,d)}),c.layers.enable(1),c.computeBoundingSphere(),c}function Ga(e,t,o,a,n){const i=new bo(t,a-o,n).translate(0,(a+o)/2,0);return i.setAttribute("part",new l0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const rp=[xs([Ga(0,1.42,-.07,.06,.92),Ga(1,1.32,.06,.21,.82)]),xs([Ga(0,2.1,-.08,.14,1.28),Ga(2,1.96,.14,1.02,1.16),Ga(3,2,1.02,1.09,1.19)]),xs([Ga(4,.64,-.42,.84,.56),Ga(5,.78,.84,.94,.72)])],lp={uniforms:{daylight:U,...me},vertexShader:`
flat varying vec3 pigment;
attribute float part;
flat varying float kind;
varying vec3 p;
varying vec2 st;
void main(){
#ifdef USE_INSTANCING_COLOR
pigment=instanceColor;
#else
pigment=vec3(.225,.247,.251);
#endif
kind=part; st=uv;
vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
vec3 anchor=(modelMatrix*instanceMatrix[3]).xyz;

world.y-=1.65*smoothstep(430.,750.,length(cameraPosition-anchor));
p=world.xyz;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform bool daylight;
flat varying vec3 pigment;
flat varying float kind;
varying vec3 p;
varying vec2 st;
   ${be}
   ${we}
float line(float d,float w){
float aa=max(.0001,fwidth(d));
return (1.-smoothstep(w-.5*aa,w+.5*aa,abs(d)))*(1.-smoothstep(.05,.2,aa));
}
void main(){
vec3 N=normalize(cross(dFdx(p),dFdy(p)));
vec3 eye=cameraPosition-p;
float sun=max(0.,dot(N,sunVector))*exposureAt(p,N,1.);
vec3 base=pigment;
float spec=0.;
vec2 uv=st-.5;
if(kind==1. && N.y>.8){
float frame=max(max(abs(uv.x),abs(uv.y))>.432?1.:0.,line(uv.x,.023));
float fresnel=pow(1.-clamp(dot(N,normalize(eye)),0.,1.),4.);
base=mix(vec3(.188,.283,.354)+vec3(.33,.352,.368)*fresnel,vec3(.484,.49,.48),frame);
spec=(1.-frame)*.48;
}else if(kind==2.){
float louver=.5+.5*cos(st.y*56.55);
base=vec3(.582,.585,.569);
if(max(abs(uv.x),abs(uv.y))<.39)base*=.63+.22*louver*(1.-smoothstep(.03,.13,fwidth(st.y)));
}else if(kind==3.){
base=vec3(.651,.659,.653);
if(N.y>.7){
vec2 q=vec2((abs(uv.x)-.24)*1.68,uv.y);
float r=length(q);
float fan=1.-smoothstep(.328,.368,r);
float grille=cos(76.*r)*(1.-smoothstep(.021,.11,fwidth(r)));
base=mix(base,vec3(.215,.23,.241)+.09*grille,fan);
}
}else if(kind==4.){
base=mix(vec3(.34,.315,.29),vec3(.565,.497,.428),.5+.45*sin(dot(floor(p.xz),vec2(.52,.38))));
base*=.62+.38*st.y;
}else if(kind==5. && N.y>.7){
base=max(abs(uv.x),abs(uv.y))<.29?vec3(.078,.08,.08):vec3(.40,.389,.362);
}
vec3 c=base*(daylight?vec3(.63,.704,.783)+sun*vec3(.52,.44,.37):vec3(.36,.43,.57));
if(daylight)c+=spec*sun*pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),28.);
gl_FragColor=vec4(airlight(eye,c),1.);
}`},Y6=new G(lp),K6=new G(lp);function Z6(){return X6(K6)}function Q6(e,t){const o=new Fe(rp[t],Y6,e.length),a=new pe;for(let s=0;s<e.length;s++){const[l,f,c,u,d,h,,m]=e[s],p=Math.cos(u)*m,v=Math.sin(u)*m,g=t===2?0:d*p+h*v,x=t===2?0:h*p-d*v;a.set(p,0,-v,l,g,m,x,f,v,0,p,c,0,0,0,1),o.setMatrixAt(s,a)}o.layers.enable(1),o.computeBoundingSphere();const{center:n,radius:i}=o.boundingSphere,r=new zc;return r.position.copy(n),o.position.copy(n).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new ho,i+780,.03),r}async function J6(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const a=await ke("/roofs/"+e.key+".json",{signal:t.signal});if(!a.ok)throw Error(a.status);const n=await a.json();if(t.signal.aborted)return;for(let i=0;i<rp.length;i++){const r=n.filter(([l,,f,,,,c])=>c===i&&!(e.copper&&l>175&&l<180&&f>457&&f<463));if(!r.length)continue;const s=Q6(r,i);e.group.add(s),o.groups.push(s)}Ua()}catch(a){t.signal.aborted||console.warn("Roof details unavailable",a)}}function e8(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,Ua()}}const cp=new qt,t8=new G({uniforms:{daylight:U,viewport:{value:cp}},transparent:!0,depthWrite:!1,side:Ze,forceSinglePass:!0,vertexShader:`
uniform vec2 viewport;
attribute vec3 startPoint,endPoint;
attribute vec2 gauge;
varying float offset,radius,category,visibility;
void main(){
vec3 a=(modelViewMatrix*vec4(startPoint,1.)).xyz;
vec3 b=(modelViewMatrix*vec4(endPoint,1.)).xyz;

if(a.z>=-.05&&b.z>=-.05){gl_Position=vec4(2.,2.,2.,1.);return;}
if(a.z>-.05)a=mix(a,b,(-.05-a.z)/(b.z-a.z));
if(b.z>-.05)b=mix(b,a,(-.05-b.z)/(a.z-b.z));
vec4 p=projectionMatrix*vec4(a,1.),q=projectionMatrix*vec4(b,1.);
vec2 axis=(q.xy/q.w-p.xy/p.w)*viewport;
vec2 side=vec2(-axis.y,axis.x)*inversesqrt(max(.0000001,dot(axis,axis)));
vec4 clip=mix(p,q,position.x);
radius=clamp(.25*viewport.y*projectionMatrix[1][1]*gauge.x/clip.w,.0,18.);
offset=(radius+.8)*position.y;
category=gauge.y;
visibility=1.-smoothstep(122.,310.,length(mix(a,b,position.x)));
clip.xy+=side*offset*2.*clip.w/viewport;
gl_Position=clip;
}`,fragmentShader:`
uniform bool daylight;
varying float offset,radius,category,visibility;
void main(){
float aa=clamp(fwidth(offset),.88,1.42);
float cover=clamp((radius+.5*aa-abs(offset))/aa,0.,min(1.,2.*radius/aa));
float t=offset/max(.5,radius);
vec3 colour=daylight?vec3(.07,.085,.09):vec3(.031,.041,.058);
if(category>.5){
float glow=exp(-6.*(t+.27)*(t+.27));
colour+=vec3(.135,.15,.152)*(.86+glow*1.52)*(daylight?1.:.46)*(category>1.5?.6:1.);
}
gl_FragColor=vec4(colour,cover*visibility);
}`});function o8(e,t){if(!(t!=null&&t.length))return;const o=new An;o.setAttribute("position",new xe([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const a=new Ra(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new Re(a,3,0)),o.setAttribute("endPoint",new Re(a,3,3)),o.setAttribute("gauge",new Re(a,2,6)),o.boundingSphere=new Qe(new F(608,55,608),870);const n=new re(o,t8);n.position.set(e.x*1216,0,e.y*1216),n.onBeforeRender=i=>i.getDrawingBufferSize(cp),n.visible=!1,e.group.add(n),e.wires=n}function a8(e,t){const o=[],a=[];function n(f,c,u,d,h){for(const m of[f,c,u,f,u,d])o.push(...m),a.push(h)}function i(f,c,u,d,h){const m=(v,g,x)=>[f+v*h+x*d,c+g,u-v*d+x*h];function p(v,g,x,y,w,b,z,k=0){const S=N=>m(v+(N&1?y:-y)*.5,g+(N&2?w:-w)*.5+(N&4?k:-k)*.5,x+(N&4?b:-b)*.5),M=S(0),A=S(1),P=S(2),_=S(3),L=S(4),C=S(5),E=S(6),j=S(7);n(M,P,_,A,z),n(L,C,j,E,z),n(P,E,j,_,z),n(M,A,C,L,z),n(M,L,E,P,z),n(A,_,j,C,z)}return{pt:m,box:p}}for(const{ux:f,uz:c,stop:u}of e){if(!u)continue;const{x:d,z:h,tail:m}=u,p=t(d,h),{box:v,pt:g}=i(d,p,h,f,c);for(const x of[-1,1]){const y=x*.762;for(let w=-12;w<m;w+=4){const b=Math.min(w+4,m),z=A=>{const[P,,_]=g(y,0,A);return t(P,_)-p},k=z(w),S=z(b),M=(k+S)/2;v(y,M+.017,(w+b)/2,.083,.15,b-w,1,S-k),v(y,M+.102,(w+b)/2,.073,.035,b-w,2,S-k)}v(y,.18,2.25,.25,.19,4.14,3),v(y,.33,2.25,.165,.22,4.08,4),v(y,.85,.58,.21,1.08,.29,4),v(y,1.35,1.14,.2,.17,1.43,4),v(y,.874,2.57,.196,.24,2.26,4,-.92),v(y,.86,1.63,.153,.18,1.71,4,.86),v(y,.5,3.8,.26,.23,.49,4);for(const w of[.47,1.15,2.4,3.45,4.04])v(y,.229,w,.34,.23,.149,3),v(y+x*.176,.25,w,.034,.074,.079,2);v(y,1.105,.255,.47,.48,.29,1),v(y,1.105,.114,.52,.52,.15,3),v(y,1.1,.022,.49,.49,.044,0)}for(const x of[.55,1.67,3.84])v(0,x>2?.48:1.32,x,1.53,.174,.159,4);v(0,1.082,.524,2.3,.345,.216,4),v(0,1.107,.388,.79,.292,.061,3),v(0,1.107,.348,.68,.193,.038,5);for(const x of[-1,1])v(x*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,k4-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let f=0;f<5;f++){const c=f===0?.032:-12.54-(f-1)*15.96;s(c,10.15,18.54,.8,.68,37.05,7);for(const u of[1.05,13.54,26.03,36.4])s(c,6.95,u,.56,6.99,.64,7),s(c,4.86,u,.62,1.25,.7,3),s(c,5.46,u,.625,.102,.706,4),s(c,9.71,u,.87,.49,.94,7)}for(let f=0;f<8;f++){const c=-4.63-f*8;for(let u=0;u<6;u++){const d=3.12+u*6.04;s(c,10.28,d,.37,.28,3.66,3),s(c,10.108,d,.28,.09,3.55,10)}}for(let f=0;f<6;f++)s(-32,9.85,1.14+6.04*f,64,.31,.22,3);const l=new Ae;return l.setAttribute("position",new xe(o,3)),l.setAttribute("finish",new l0(a,1)),l}function n8(e,t,o=a8(e,H)){const a=new G({uniforms:{daylight:U,grain:t,...me},side:Ze,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
uniform bool daylight;
uniform sampler2D grain;
flat varying float kind;
varying vec3 p;
    ${be}
    ${we}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
vec3 eye=cameraPosition-p;
vec3 view=normalize(eye);
vec2 uv=mat2(.9985,.05473,-.05473,.9985)*(p.xz-vec2(92.72,167.45));
float indoor=smoothstep(-1.,5.,uv.y)*step(uv.x,0.)*step(-64.5,uv.x)*step(uv.y,37.6);
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.)*(1.-indoor);
vec2 lamp=vec2(mod(uv.x+8.63,8.)-4.,mod(uv.y-.1,6.04)-3.02);
float pool=exp(-dot(lamp,lamp)*.082);
vec3 light=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.4):vec3(.35,.47,.72);
light=mix(light,vec3(.29,.33,.41)+vec3(.54,.44,.319)*pool,indoor*.86);
float spec=pow(max(0.,dot(n,normalize(sunVector+view))),34.)*sun;
vec2 sampleAt=vec2(uv.x+.56*uv.y,uv.y*.76+p.y);
float patina=texture2D(grain,sampleAt/4.7).r-.5;
float dust=texture2D(grain,sampleAt/27.).r-.5;
float scuff=texture2D(grain,sampleAt*vec2(.031,.01)).r-.5;
vec3 c=vec3(.071,.077,.081);
if(kind==1.)c=vec3(.323,.193,.132);
if(kind==2.)c=mix(vec3(.409,.434,.449),horizonColor(reflect(-view,n)),.54);
if(kind==3.)c=vec3(.195,.229,.244);
if(kind==4.)c=vec3(.994,.742,.18);
if(kind==5.)c=vec3(.923,.891,.813);
if(kind==6.)c=vec3(.822,.124,.086);
if(kind==7.)c=vec3(.56,.555,.53);
if(kind==8.){
float along=abs(n.x)>.5?uv.y:uv.x;
vec2 grid=abs(fract(vec2(along/1.53,(p.y-4.)/3.15))-.5);
float frame=smoothstep(.454,.486,max(grid.x,grid.y));
c=mix(vec3(.135,.202,.24)+pool*vec3(.345,.221,.1),vec3(.392,.423,.451),frame);
if(p.y>8.1)c=vec3(.35,.372,.38);
}
if(kind==9.)c=vec3(.543,.537,.515)*(1.-.24*smoothstep(.46,.51,max(abs(fract(uv.x*1.26)-.5),abs(fract(uv.y*1.26)-.5))));
float facet=dot(n,normalize(vec3(-.413,.86,-.286)));
float coat=.894+.184*facet+.16*patina+.114*dust;
if(kind==4.){
float wear=smoothstep(.32,.54,dust+.72*scuff+.47*patina);
c=mix(c,vec3(.375,.226,.103),wear*.74);
c*=.81+.19*smoothstep(4.05,4.87,p.y);
}
if(kind==7.){
float groove=1.-smoothstep(.01,.024+fwidth(p.y),abs(fract(p.y*.63)-.5));
c*=1.+.23*scuff-.18*groove-.28*exp(-abs(p.y-9.78)*3.);
}
c*=light*coat;
if(kind==0.) c+=vec3(.069,.077,.081)*(.55+.35*facet+.22*patina);
if(kind==2.) c+=vec3(.14,.147,.152)*max(0.,n.y);
if(kind==3.||kind==4.) c+=vec3(.18,.156,.118)*pow(max(0.,dot(n,normalize(view+vec3(.15,1.,-.1)))),12.);
c+=spec*(kind==2.?.47:.127);
if(kind==10.)c=vec3(1.,.945,.799)*1.24;
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),n=new re(o,a);return n.name="Central station track ends",n.layers.enable(1),n}let ts;const fp={value:null},dp={value:!1};let yu=!1;function i8(e,t,o){F0(),!(yu||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(yu=!0,da("/ravintola.jpg",!0,a=>{fp.value=a,dp.value=!0}))}function s8(){if(ts)return ts;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return ts=new Mo(e),ts.anisotropy=4,ts}function kf({index:e,attributes:t,center:o,radius:a}){const n=new Ae;for(const[i,{array:r,itemSize:s}]of Object.entries(t))n.setAttribute(i,new de(r,s));return e&&n.setIndex(new de(e,1)),n.boundingSphere=new Qe(new F().fromArray(o),a),n}function E1(e,t,o,a){e.concourse=o.map((i,r)=>{const s=r===1,l=kf(i),f=new G({uniforms:{daylight:U,...me,hands:ax,minerals:y3,...Pn,granitePhoto:fp,graniteReady:dp,signs:{value:s8()},finishes:{value:i.palette}},transparent:s,depthWrite:!s,vertexShader:`
uniform vec4 finishes[64];
attribute float surfaceId;
varying vec2 plate;varying vec4 tint;varying vec3 N,P;
void main(){vec4 pigment=finishes[int(surfaceId)];plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${be}
 ${cr}
${we}
void main(){
vec3 eye=cameraPosition-P;
float sun=max(dot(N,sunVector),0.)*exposureAt(P,N,1.);
vec3 c=tint.rgb*(daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.4):vec3(.35,.47,.72));
vec3 view=normalize(eye);
float detail=1.-smoothstep(42.,175.,length(eye));
float u=dot(P.xz,vec2(.99854,-.05397));
if(tint.a>5.5){
vec2 local=mat2(.99854,.05397,-.05397,.99854)*(P.xz-vec2(140.5,395.5));
float x=local.x+.24;
vec2 plane=vec2(x+.68*local.y,P.y-.43*local.y);
float grain=texture2D(minerals,plane/5.6).r-.5;
float stain=texture2D(minerals,plane/87.).r-.5;
float wash=texture2D(minerals,plane*vec2(.006,.00087)).r-.5;
float ao=.74+.26*smoothstep(4.2,5.25,P.y);
float shine=pow(max(0.,dot(N,normalize(view+sunVector))),28.)*sun;
float uplight=exp(-abs(P.y-9.)*.125)*(.57+.43*pow(abs(cos(x*.65)),3.));
if(tint.a>16.5){
float strip=local.y*1.72;
float aa=max(.001,fwidth(strip));
float d=fract(strip+.5)-.5;
float fold=1.-smoothstep(.008,.025+aa*.5,abs(d));
float line=1.-smoothstep(.014,.047+aa*.5,abs(d-.036));
float zinc=textureLod(minerals,vec2(.173,floor(strip+.5)/256.),0.).r;
c*=.93+.13*zinc+stain*.14+grain*.115+(.32*fold-.31*line)*(1.-smoothstep(.14,.55,aa));
c+=.31*shine;
}else if(tint.a>14.5){


vec2 tangent=vec2(.05388,.998547);
float pos=dot(vec2(194.27,361.61)-P.xz,tangent);
float axis=abs(N.x)>.7?pos:dot(P.xz,vec2(.998547,-.05388));
float row=P.y*2.;
float bond=axis*1.35+.5*mod(floor(row),2.);
vec2 tile=vec2(bond,row);
vec2 width=max(vec2(.001),fwidth(vec2(axis*1.35,row)));
vec2 edge=abs(fract(tile+.5)-.5);
float seam=max(1.-smoothstep(.004,.012+width.x*.5,edge.x),1.-smoothstep(.004,.012+width.y*.5,edge.y));
float r=textureLod(minerals,(floor(tile)+.5)/256.,0.).r;
vec2 pixel=vec2(r>.5?826.:264.,37.+102.*floor(fract(r*7.)*7.))+vec2(106.,79.)*vec2(fract(bond),1.-fract(row));
if(tint.a>15.5)pixel=vec2(600.+pos*209.,(7.205-P.y)*209.);

if(tint.a>15.5 && pixel.y>755.){
float delta=pixel.y-755.;
pixel.y=755.-(abs(pos)>.835?delta:min(26.,delta*.28));
}
vec2 at=vec2(pixel.x/1200.,1.-pixel.y/800.);
vec2 slopes=tint.a>15.5?vec2(pos/1200.,P.y/800.)*209.:vec2(axis*.137,P.y*.2175);
vec3 stone=graniteReady?textureGrad(granitePhoto,at,dFdx(slopes),dFdy(slopes)).rgb:vec3(.601,.529,.501);
if(!graniteReady&&tint.a>15.5&&abs(pos)<.82&&P.y<6.05)stone=vec3(.39,.251,.139);
if(tint.a>15.5){
stone*=vec3(1.09,.93,.825);
if(P.y>5.09&&P.y<5.55&&abs(pos)<1.04&&abs(N.x)<.075)
stone=vec3(.194,.184,.174)*(1.+grain*.29);
if(P.y<3.63)stone*=.7+.3*smoothstep(3.12,3.63,P.y);
if(P.y<5.09&&abs(pos)<.59)stone*=vec3(1.,1.065,1.12);
}else{
stone=mix(vec3(.601,.529,.501),stone,detail)*tint.rgb*vec3(1.72,1.87,1.89);
stone*=1.+grain*.14+stain*.13+.129*(r-.5)-.27*seam*(1.-smoothstep(.19,.62,max(width.x,width.y)));
}
float ambient=.83+.17*smoothstep(3.,4.7,P.y)+.11*N.y;
float pool=exp(-.51*abs(P.y-5.3)-.74*abs(pos));
vec3 night=vec3(.31,.36,.48)+vec3(.67,.394,.153)*(pool+uplight*.51);
c=stone*ambient*(daylight?vec3(.82,.886,.98)+sun*vec3(.644,.54,.408):night)+shine*.057;
}else if(tint.a>13.5){


vec3 n=normalize(N);
float phase=atan(n.z,n.x)*1.909859;
float height=acos(clamp(n.y,-1.,1.))*1.909859;
vec2 grid=vec2(phase,height);
vec2 dist=abs(fract(grid+.5)-.5);
vec2 fw=max(vec2(.001),fwidth(grid));
fw.x=min(fw.x,.19);
vec2 metal=1.-smoothstep(.021-fw*.5,.037+fw*.5,dist);
float cage=max(metal.x,metal.y);
float rim=pow(1.-max(0.,dot(n,view)),2.);
vec3 ray=reflect(-view,n);
float gleam=pow(max(0.,dot(ray,sunVector)),72.);
float seam=max(exp(-dist.x*13.),exp(-dist.y*13.));
vec3 glass=daylight ? mix(vec3(.475,.499,.475),vec3(.92,.922,.845),smoothstep(-.86,.75,n.y)) + .11*sun + .35*gleam + rim*.16*horizonColor(ray)
: vec3(1.,.817,.539)*(1.56-.55*rim-.28*seam);
glass*=1.+grain*.045-.115*seam;
vec3 rib=vec3(.112,.172,.158)*(.56+.58*sun+.28*n.y)+.075*rim;
if(!daylight)rib+=vec3(.158,.088,.034);
c=mix(glass,rib,cage);
}else if(tint.a>12.5){

vec2 q=abs(plate);
float edge=max(max(q.x,q.y),dot(q,vec2(.7071)));
float blur=max(.01,.58*fwidth(edge));
float rim=1.-smoothstep(.77-blur,.77+blur,edge);
float pane=1.-smoothstep(.65-blur,.65+blur,edge);
vec3 metal=vec3(.41,.288,.133)*(.85-.44*plate.y+.28*plate.x);
float band=sin(x*14.+view.x*18.+.4*P.y);
vec3 glass=daylight?vec3(.084,.131,.162)+.023*band:vec3(1.,.693,.34)*(.78+.18*band);
c=mix(mix(c*(.81+.16*wash),metal,rim),glass,pane);
}else if(tint.a>11.5){
float streak=texture2D(minerals,plane*vec2(.26,.018)).r;
c=c*(.83+.28*streak)+.16*shine;
if(!daylight)c+=tint.rgb*vec3(.69,.411,.187);
}else if(tint.a>10.5){
vec2 dial=plate;
float aa=max(.001,.5*length(fwidth(dial)));
float r=length(dial);
float marks=abs(sin(atan(dial.y,dial.x)*6.))*r/6.;
float ink=(1.-smoothstep(.025-aa,.025+aa,marks))*smoothstep(.71-aa,.71+aa,r);
float h=length(dial-hands.xy*clamp(dot(dial,hands.xy),-.15,.56));
float m=length(dial-hands.zw*clamp(dot(dial,hands.zw),-.15,.84));
ink=max(ink,1.-smoothstep(-aa,aa,min(h-.052,m-.037)));
c=mix(daylight?vec3(.936,.912,.823):vec3(1.,.844,.536),vec3(.086,.092,.093),ink*(1.-smoothstep(.07,.31,aa)));
}else if(tint.a>9.5){
float runoff=texture2D(minerals,plane*vec2(.046,.0014)).r;
c*=1.+grain*.18+stain*.14+wash*.38;
if(local.y>6.16&&P.y<8.3)c*=.65+.74*runoff+.42*smoothstep(8.05,8.29,P.y);
c+=vec3(.33,.32,.27)*shine;
if(!daylight)c+=vec3(.09,.084,.061)*uplight;
}else if(tint.a>8.5){
vec2 projected=vec2(x,P.y)-vec2(view.x-.054*view.z,view.y)*6./max(.28,dot(view,N));
float hall=smoothstep(.047,.12,abs(fract(projected.x*.286)-.5));
float window=cos(2.6*x)*.061+.94;
vec3 reflected=reflect(-view,N);
float sky=smoothstep(.08,.31,reflected.y);
float sparkle=pow(max(0.,dot(reflected,sunVector)),43.);
vec3 outside=mix(vec3(.172,.218,.273),vec3(.397,.525,.624),sky);
outside=streetImage(outside,P,N,vec2(.004*sin(12.*x),.003*cos(7.*P.y)));
float ribs=abs(fract(x*2.82486)-.5);
float contact=1.-.41*smoothstep(.32,.5,ribs)*(1.-smoothstep(.16,.42,fwidth(ribs)));
vec3 lit=daylight?outside*(.63+.26*hall)+.51*sparkle:vec3(1.,.632,.284)*(.36+.38*hall+.105*sin(projected.y*1.52));
if(!daylight)lit+=outside*vec3(.135,.181,.235);
vec2 cell=abs(fract(vec2(x/.354,(P.y-8.42)/.536))-.5);
float bead=1.-smoothstep(.024,.024+min(.21,fwidth(cell.x)),abs(cell.x-.31));
float rosette=1.-smoothstep(.074,.21,length(cell-vec2(.29,.26)));
c=mix(lit*window*contact,vec3(.51,.416,.28),(.44*bead+.54*rosette)*detail);
}else{
float radius=length(vec2(x,max(0.,P.y-13.45)));
vec2 grid=vec2(plane.x*.85,P.y*1.98);
if(tint.a>7.5&&P.y>=13.45)grid=vec2(atan(P.y-13.45,x)*14.0056,(radius-6.34)*1.8868);
vec2 stepSize=max(vec2(.001),fwidth(grid));
if(tint.a<7.5)grid.x+=.5*mod(floor(grid.y),2.);
vec2 dist=abs(fract(grid+.5)-.5);
vec2 joints=1.-smoothstep(vec2(.003),.011+stepSize*.65,dist);
float mortar=max(joints.x,joints.y)*(1.-smoothstep(.21,.82,max(stepSize.x,stepSize.y)));
float randomStone=textureLod(minerals,(floor(grid)+.5)/256.,0.).r-.5;
float variation=1.+grain*.28+stain*.105+wash*.121;
if(tint.a>6.5)variation+=randomStone*.13-.145*mortar;
if(tint.a>7.5){
ao*=.66+.34*smoothstep(5.96,7.12,radius);
ao*=1.-.37*smoothstep(8.94,9.54,radius);
if(radius>9.52)ao*=.65+.53*(1.-smoothstep(.12,1.,fract((radius-9.52)/.239)));
}
if(tint.a<6.5){

vec3 n=normalize(N),weights=n*n;
vec3 sampleAt=P*.232;
vec3 grains=vec3(texture2D(minerals,sampleAt.zy).r,texture2D(minerals,sampleAt.xz).r,texture2D(minerals,sampleAt.xy).r)-.5;
variation=1.+dot(weights,grains)*.29+.073*stain;
float course=(P.y-6.329)/.737;
float w=max(.001,fwidth(course));
if(P.y>6.7&&P.y<10.35)
variation*=1.-.33*(1.-smoothstep(.006,.013+w,abs(fract(course+.5)-.5)))*(1.-smoothstep(.09,.3,w));
float under=1.-smoothstep(-.75,.26,n.y);
ao*=(.61+.39*smoothstep(4.38,4.99,local.y))*(1.-.29*under);
if(P.y>12.98)ao*=1.-plate.x;
vec3 fromLamp=vec3(abs(abs(x)-15.05)-1.3,P.y-11.85,local.y-5.96);
ao*=.52+.48*smoothstep(.64,1.14,length(fromLamp));
c*=.93+.18*n.y;
}
vec3 bounce=vec3(.083,.064,.043)*max(0.,-N.y);
c=(c+bounce+shine*.091)*ao*variation;
if(!daylight){
vec2 lamp=vec2(abs(abs(x)-15.05)-1.3,P.y-11.85);
float glow=exp(-1.22*length(vec3(lamp,local.y-5.96)));
if(tint.a<6.5){
float group=local.x<0.?-15.05:14.5;
float offset=local.x-group;
vec3 ray=vec3(sign(offset)*1.255-offset,11.85-P.y,5.96-local.y);
vec3 n=normalize(N);
n.xz=mat2(.99854,.05397,-.05397,.99854)*n.xz;
float received=clamp(.19+.81*dot(normalize(ray),n),.035,1.);
glow=1.38*received*exp(-1.42*length(ray))*variation;
uplight*=ao*(.68-.45*n.y);
}
c+=tint.rgb*vec3(.95,.567,.264)*uplight*variation+vec3(1.,.64,.32)*glow;
}
}
}else if(tint.a>4.5){

c=texture2D(signs,plate).rgb*(daylight?.94:1.04);
}else if(tint.a>2.5){
vec2 slab=vec2(u,dot(P.xz,vec2(.05397,.99854)));
float grid=tint.a>3.5?11.:1.26;
vec2 wearUV=vec2(slab.x+.45*slab.y,slab.y+P.y);
float weather=texture2D(minerals,wearUV/4.4).r-.5;
float patchValue=texture2D(minerals,wearUV/43.).r-.5;
float slabTone=textureLod(minerals,(floor(slab*1.26)+.5)/256.,0.).r-.5;
c*=1.+detail*(.21*weather+.148*patchValue+.105*slabTone);
vec2 f=slab*grid;
vec2 w=max(fwidth(f),vec2(.001));
vec2 joint=1.-smoothstep(vec2(0.),w*.7+.014,abs(fract(f+.5)-.5));
c*=1.-.23*max(joint.x,joint.y)*(1.-smoothstep(.26,.8,max(w.x,w.y)));
if(!daylight){
float pool=abs(mod(P.z+65.,32.)-16.);
c+=vec3(.29,.187,.08)*exp(-pool*pool*.023);
}
vec2 hall=mat2(.9985,.05473,-.05473,.9985)*(P.xz-vec2(92.72,167.45));
if(hall.x<1.&&hall.x> -64.&&hall.y> -4.&&hall.y<37.){
vec2 lamp=vec2(mod(hall.x+8.63,8.)-4.,mod(hall.y-.10,6.04)-3.02);
float pool=exp(-dot(lamp,lamp)*.082);
c=mix(c,c*(daylight?.59:.77)+vec3(.212,.157,.102)*pool,smoothstep(-4.,3.,hall.y));
}
}else if(tint.a>1.5){

vec2 slope=vec2(dot(view.xz,vec2(N.z,-N.x)),view.y)/max(.21,dot(view,N));
float tangent=dot(P.xz,vec2(N.z,-N.x));

vec2 front=vec2(tangent,P.y);
float ceilingDistance=(14.7-P.y)/max(.001,-slope.y);
float floorDistance=(P.y-4.)/max(.001,slope.y);
float depth=clamp(min(ceilingDistance,floorDistance),0.,10.);
vec2 hall=front-slope*depth;
float column=smoothstep(.04,.09,abs(fract(hall.x*.25)-.5));
float grain=.5+.5*cos(hall.x*1.7+sin(hall.x*.8));
float wainscot=.53+.47*smoothstep(7.7,7.81,hall.y);
float light=(.49+.18*grain)*mix(.26,1.,column)*wainscot;
float trims=abs(fract((hall.y-4.)*.52)-.5);
light*=.73+.27*smoothstep(.023,.055,trims);
if(depth<10.){
vec2 grid=abs(fract(vec2(hall.x,depth)*vec2(.24,.36))-.5);
float beam=smoothstep(.42,.48,max(grid.x,grid.y));
float lamp=exp(-dot(grid,grid)*17.);
light=ceilingDistance<floorDistance?.42+.52*lamp-.23*beam:.27+.22*lamp;
}
vec2 nearHall=front-slope*3.1;
float pier=abs(fract(nearHall.x*.168)-.5);
float halo=length(vec2(pier*5.95,nearHall.y-9.37));
float bulb=1.-smoothstep(.15,.295,halo);
float cable=(1.-smoothstep(.002,.009,pier))*step(9.37,nearHall.y);
if(depth>3.1){
light*=1.-.84*cable;
light+=.61*exp(-halo*1.16)+1.2*bulb;
}
float pane=sin(floor(tangent*1.35)*123.41+floor(P.y*.79)*5.3);
light*=.93+.055*pane;
float fresnel=pow(1.-clamp(dot(N,view),0.,1.),4.);
vec2 city=vec2(tangent,P.y)+vec2(-slope.x,slope.y)*19.;
float blocks=smoothstep(.25,.33,abs(fract(city.x*.28)-.5))*smoothstep(.2,.3,abs(fract(city.y*.32)-.5));
float sky=smoothstep(14.,15.,city.y+sin(city.x*.5)*2.);
vec3 outside=mix(vec3(.17,.247,.302)+blocks*.109,vec3(.56,.71,.83),sky);
vec2 warp=vec2(.008*pane,.004*sin(9.*tangent+.6*P.y));
outside=streetImage(daylight?outside:outside*.22,P,N,warp);
vec3 tintGlass=outside*vec3(.82,.94,.997);
c=daylight?mix(tint.rgb*light,tintGlass,.62+.35*fresnel):vec3(1.,.705,.412)*light*(1.-.7*fresnel)+tintGlass*(.31+.46*fresnel);
c=mix(daylight?vec3(.178,.26,.28):vec3(.55,.303,.132),c,detail);
}else if(tint.a>.5)c=daylight?vec3(.92,.916,.8):tint.rgb*1.35;
else{
float spec=pow(max(0.,dot(N,normalize(view+sunVector))),35.);
c+=spec*sun*.28;
if(!daylight)c+=tint.rgb*vec3(.69,.351,.135)*exp(-abs(P.y-6.)*.46);
if(P.z>380.&&P.z<389.&&P.x>157.&&tint.r>.4){
vec2 stone=vec2(u*.83,P.y*1.78);
stone.x+=mod(floor(stone.y),2.)*.5;
vec2 seam=abs(fract(stone)-.5);
c*=1.-detail*.19*smoothstep(.46,.5,max(seam.x,seam.y));
}
}
 ${s?"c+=horizonColor(normalize(eye))*.24+pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),42.)*.52;":""}
gl_FragColor=vec4(airlight(eye,c),${s?".43":"1."});}`}),c=new re(l,f);return r===2&&(e.entrance=c),s||(c.layers.enable(1),Ui(c,i.boxes,r===2?i8:F0,!0)),e.group.add(c),c});const n=n8(t,e.ground.material.uniforms.grain,kf(a.ends));e.trackEnds=n,e.group.add(n),e.concourse.push(n),_g(e,H,a.entries.map(i=>i.map(kf)))}const wu=[2558.06,2825.84],r8=Math.atan2(.0609,.99814),l8=`
#ifdef SUOMENLINNA
vec3 jettyWall(vec3 base,vec3 p,vec3 n,vec3 view,float sun){
vec2 q=mat2(.99814,-.0609,.0609,.99814)*(p.xz-vec2(2558.06,2825.84));
float x=q.x,z=q.y,y=p.y;
if(abs(x)>60.62||z<-.14||z>19.38||y>13.61||y<1.6)return base;
float radius=2.45;
float arch=length(vec2(x,max(0.,y-6.04)))-radius;
if((abs(z-6.8)<.06||abs(z-19.18)<.06)&&arch<0.)discard;
float aa=max(.008,length(fwidth(p))*.58);
float rough=textureLod(grain,vec2(x,y)*.117,clamp(log2(aa*29.),0.,6.)).r-.5;
float trace=textureLod(grain,vec2(x*.08,y*.011),clamp(log2(aa*36.),0.,6.)).r-.5;
vec3 light=daylight?vec3(.69,.754,.84)+vec3(.51,.42,.29)*sun:vec3(.23,.305,.46);
if(n.y>.25){
float t=x/.62,w=max(.001,fwidth(t));
float seam=churchLine(fract(t+.5)-.5,.035,w)*(1.-smoothstep(.2,.8,w));
return vec3(.26,.291,.296)*(1.+.21*rough-.33*seam)*light;
}
if(abs(n.y)>.15)return base;
bool front=abs(z)<.08;
bool gate=abs(x)<3.83&&z<7.;
bool rear=abs(z-19.18)<.06;
float foot=1.-smoothstep(3.92,4.01,y);
float cornice=churchLine(y-9.57,.14,aa);
vec3 colour=vec3(.831,.532,.442)*(1.+.115*rough+.11*trace);
colour=mix(colour,vec3(.423,.388,.369),foot);
colour=mix(colour,vec3(.917,.822,.679),cornice);
colour*=1.-.23*exp(-abs(y-9.27)*6.)-.3*exp(-abs(y-9.91)*9.);
vec3 c=colour*light;
if(gate)c*=.65+.35*smoothstep(0.,2.,abs(x)-2.);
if(!(front||rear))return c;
if(abs(x)<3.84)return c;
float along=abs(x)-3.83, pitch=3.15;
float u=mod(along,pitch)-.5*pitch;
bool door=front&&(abs(floor(along/pitch)-3.)<.1||abs(floor(along/pitch)-14.)<.1);
float bottom=door?2.54:4.65;
float d=max(abs(u)-.79,max(bottom-y,y-7.45));
float w=max(.005,fwidth(d));
float trim=churchLine(d-.136,.126,w);
float sill=churchLine(y-bottom,.093,aa)*step(abs(u),1.114);
float cap=churchLine(y-7.8,.11,aa)*step(abs(u),1.124);
float vent=max(abs(u)-.32,abs(y-8.73)-.203);
c*=1.-.37*(1.-smoothstep(-aa,aa,vent));
c=mix(c,vec3(.896,.827,.711)*light,max(trim,max(sill,cap)));
c*=1.-.23*churchLine(d-.312,.052,w);
float rail=max(churchLine(u,.045,aa),churchLine(y-6.51,.049,aa));
float panes=churchLine(abs(u)-.385,.018,aa);
vec3 glass=daylight?mix(vec3(.073,.111,.145),horizonColor(reflect(-view,n)),.25+.09*cos(floor(along/pitch)*7.52)):vec3(.92,.56,.27)*(.54+.32*sin(floor(along/pitch)*2.65+x*.015));
if(door){
glass=vec3(.185,.174,.144)*light*(1.+.12*sin(u*44.));
rail=churchLine(u,.04,aa);
}
glass=mix(glass,vec3(.848,.794,.702)*light,max(rail,panes*.64));
glass*=.5+.5*smoothstep(.04,.31,-d);
c=mix(c,glass,1.-smoothstep(-.5*w,.5*w,d));
if(!daylight)c+=vec3(.155,.077,.037)*exp(-abs(y-4.)*.52)*(.5+.5*cos(along*.665));
return c;
}
#endif`;function c8(){const e=[],t=[];function o(r,s,l,f,c){for(const u of[r,s,l,r,l,f])e.push(...u),t.push(c)}const a=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);a.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}a.push([2.45,1.58,1,0]);for(let r=1;r<a.length;r++){const s=(c,u,d)=>{const[h,m,p,v]=a[c];return[h+p*u,m+v*u,d]},l=r-1,f=r;o(s(l,0,6.8),s(f,0,6.8),s(f,0,19.18),s(l,0,19.18),0);for(const[c,u]of[[6.8,-1],[19.18,1]]){const d=c+u*.27;o(s(l,0,c),s(f,0,c),s(f,0,d),s(l,0,d),1),o(s(l,0,d),s(f,0,d),s(f,.47,d),s(l,.47,d),r%2===0?2:1),o(s(l,.47,d),s(f,.47,d),s(f,.47,c-u*.08),s(l,.47,c-u*.08),1)}}const n=new Ae;n.setAttribute("position",new xe(e,3)),n.setAttribute("tone",new xe(t,1));const i=new re(n,new G({uniforms:{daylight:U,...me},side:Ze,vertexShader:`
attribute float tone;
flat varying float finish;
varying vec3 p,local;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
local=position; finish=tone;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying float finish;
varying vec3 p,local;
    ${we}
    ${be}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return i.position.set(wu[0],0,wu[1]),i.rotation.y=-r8,i.layers.enable(1),i.layers.enable(2),i}const bu=[2622.58,2941.96],f8=Math.atan2(.475,.88),d8=`
#ifdef SUOMENLINNA
float churchLine(float d,float w,float pixel){
return 1.-smoothstep(w-.5*pixel,w+.5*pixel,abs(d));
}
vec3 churchFinish(vec2 q,float y,vec3 n,vec3 view,float sun){
vec2 N=mat2(.88,-.475,.475,.88)*n.xz;
float px=max(.003,length(fwidth(q))*.68);
float py=max(.003,fwidth(y));
vec3 light=daylight?vec3(.69,.754,.84)+vec3(.45,.37,.28)*sun:vec3(.19,.254,.415);
if(y>44.32||n.y>.38){
bool dome=y>44.32;
float u=dome?atan(q.y,q.x)*10.1859:dot(q,normalize(vec2(-N.y,N.x)+.0001))*1.68;
float aa=max(.002,fwidth(u));
float seam=churchLine(fract(u+.5)-.5,.034,aa)*(1.-smoothstep(.15,.83,aa));
float fold=cos(u*6.28318)*(1.-smoothstep(.13,.75,aa));
float weather=textureLod(grain,q*.053+y*.014,clamp(log2(px*15.),0.,6.)).r-.5;
vec3 tint=dome?vec3(.398,.568,.553):vec3(.337,.264,.245);
float spec=pow(max(0.,dot(normalize(view+sunVector),n)),19.);
return tint*light*(1.+.15*weather-.28*seam-.036*fold)+.19*spec*sun;
}
bool tower=y>30.45;
bool endFace=abs(N.y)>abs(N.x);
float u=endFace?q.x:q.y;
vec2 plane=vec2(u,y);
float grainSize=max(.001,max(px,py));
float rough=textureLod(grain,plane*.125,clamp(log2(grainSize*52.),0.,6.)).r-.5;
float streak=textureLod(grain,plane*vec2(.093,.008),clamp(log2(grainSize*35.),0.,6.)).r-.5;
float under=max(0.,(tower?44.39:29.62)-y);
vec3 plaster=vec3(.879,.838,.768)*(1.+.115*rough+.089*streak);
plaster*=1.-.29*exp(-under*1.94)-.12*exp(-abs(under-.78)*16.);
plaster+=.054*churchLine(under-.58,.12,py);
if(!tower){
float plinth=1.-smoothstep(13.45,13.55,y);
vec2 course=vec2(u/1.26,y/.49);
course.x+=.5*mod(floor(course.y),2.);
vec2 mortar=abs(fract(course)-.5);
float joint=smoothstep(.467,.5,max(mortar.x,mortar.y))*(1.-smoothstep(.05,.4,grainSize));
plaster=mix(plaster,vec3(.385,.353,.35)*(1.+.31*rough-.43*joint),plinth);
}
vec3 wall=plaster*light;
if(!daylight){
float wash=.38+.62*pow(.5+.5*cos(u*.92),3.);
wall+=plaster*vec3(.6,.355,.157)*wash*exp(-.105*abs(y-(tower?31.:13.)));
}

bool door=!tower&&q.y>14.&&abs(u-.4)<2.&&y<20.;
float x=u;
if(!tower){
if(endFace && q.y>14.)x=u-.4;
else if(endFace && q.y>0.)x=abs(u)-8.;
else if(endFace)x=abs(u-.2)>4.4?abs(u-.2)-6.48:abs(u-.2)-2.25;
else if(abs(q.x)<7.)x=u-13.29;
else x=mod(u+2.,4.)-2.;
}
float radius=tower?1.18:door?1.53:.87;
float spring=tower?39.85:door?17.48:23.1;
float bottom=door?12.08:16.;
float d=tower?length(vec2(x,y-spring))-radius:max(bottom-y,length(vec2(x,max(0.,y-spring)))-radius);
if(!tower&&endFace&&q.y>14.&&!door)d=length(vec2(x,y-25.42))-1.14;
float aa=max(.003,fwidth(d));
float rim=churchLine(d-.14,.155,aa);
float shadow=churchLine(d-.34,.055,aa);
wall=wall*(1.-.19*shadow)+.085*rim*light;
vec3 frame=vec3(.135,.155,.16);
float mullion=max(churchLine(fract(x/.49+.5)-.5,.042,px/.49),churchLine(fract((y-spring)/.63+.5)-.5,.043,py/.63));
mullion*=1.-smoothstep(.12,.6,grainSize);
vec3 glass=daylight?mix(vec3(.066,.113,.139),horizonColor(reflect(-view,n)),.22):vec3(.84,.515,.222)*(.57+.17*sin(y+u));
if(tower)glass*=daylight?.67:.27;
vec3 panel=mix(glass,frame,mullion);
if(door){
panel=vec3(.286,.165,.099)*light*(.88+.12*cos(x*43.)*(1.-smoothstep(.04,.18,px)));
panel*=1.-.4*churchLine(x,.04,px);
}
panel*=.4+.6*smoothstep(.04,.32,-d);
return mix(wall,panel,1.-smoothstep(-.5*aa,.5*aa,d));
}
#endif`;function u8(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function h8(){const e=[];function n(c,u,d,h,m,p=0){const v=c.index?c.toNonIndexed():c;v.translate(u,d,h);const g=v.attributes.position.count,x=new Float32Array(g*4),y=new tt(m).convertLinearToSRGB();for(let w=0;w<g;w++)x.set([y.r,y.g,y.b,p],4*w);v.setAttribute("finish",new de(x,4)),e.push(v)}function i(c,u,d,h,m,p=0,v=32){n(new bi(u,c,h-d,v),0,(h+d)/2,0,m,p)}for(const[c,u,d,h]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])n(new bo(u,d,u-.08),-.04,c,.1,h);for(let c=0;c<4;c++){const u=c*Math.PI/2,d=(m,p)=>[Math.sin(u)*m-.04,p,Math.cos(u)*m+.1],h=new cd(1.33,.11,6,40).rotateY(u);n(h,...d(6.095,39.85),13945534);for(const m of[0,Math.PI/2])n(new bo(2.36,.071,.056).rotateZ(m).rotateY(u),...d(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let c=0;c<16;c++){const u=c*Math.PI/8;for(const[d,h,m,p]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])n(new bi(p,p,m,6),d*Math.sin(u),h+m/2,d*Math.cos(u),3425863)}for(const c of[53.53,54.04])n(new cd(1.55,.026,5,32).rotateX(Math.PI/2),0,c,0,3425863);const r=new ho;r.position.set(bu[0],0,bu[1]),r.rotation.y=-f8;const s={value:0},l=new re(xs(e),new G({uniforms:{daylight:U,...me,lamp:s},vertexShader:`
attribute vec4 finish;
varying vec4 pigment; varying vec3 p,N;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
N=mat3(modelMatrix)*normal;
pigment=finish;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float lamp;
varying vec4 pigment; varying vec3 p,N;
    ${we}
    ${be}
void main(){
vec3 n=normalize(N), eye=cameraPosition-p;
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const f=new re(new fo(1,1),new G({uniforms:{lamp:s,daylight:U},depthWrite:!1,transparent:!0,blending:r0,vertexShader:`varying vec2 v;
void main(){
v=uv-.5;
vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
p.z+=1.02;
p.xy+=position.xy*clamp(-p.z*.052,8.,115.);
gl_Position=projectionMatrix*p;
}`,fragmentShader:`varying vec2 v;uniform float lamp;uniform bool daylight;
void main(){
float r=dot(v,v);
float halo=exp(-r*37.)*.34+exp(-r*540.)*.92;
gl_FragColor=vec4(vec3(1.,.97,.865),halo*lamp*(daylight?.49:1.));
}`}));return f.position.y=54,f.layers.enable(2),r.add(f),l.onBeforeRender=()=>{s.value=u8(Ve.value)?1:0},r.release=()=>{for(const c of r.children)c.geometry.dispose(),c.material.dispose();r.removeFromParent()},r}const Mu=1/(.883**2+.469**2),Ha=10266285,ya=13949146,os=3621709,zu=9868431;function p8(){const e=[];function t(n,i,r,s,l,f,c,u=0,d=0,h=0){const m=new Fi().setFromEuler(new Sn(0,-Math.atan2(.469,.883)-u,d,"YXZ")),p=new pe().compose(new F(-1357+(.883*n-.469*r)*Mu,i,2730+(.469*n+.883*r)*Mu),m,new F(s,l,f));e.push({mat:p,color:c,emit:h})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let n=1;n<o.length;n++){let m=function(v,g,x,y,w,b,z,k=0,S=0){t(i+(l-i)*v-Math.sin(u)*x,g,r+(f-r)*v+Math.cos(u)*x,y,w,b,z,u,k,S)};const[i,r,s]=o[n-1],[l,f,c]=o[n],u=Math.atan2(f-r,l-i),d=Math.hypot(l-i,f-r),h=Math.round(d/1.56);m(.5,11.67,.04,d,.33,.41,os),m(.5,11.91,.16,d,.14,.21,ya);const p=Math.atan2(c-s,d);m(.5,(s+c)/2-.32,.1,Math.hypot(d,c-s),.57,.3,Ha,p),m(.5,(s+c)/2-.63,.18,Math.hypot(d,c-s),.058,.09,ya,p,1);for(let v=0;v<h;v++){const g=v/h,x=s+(c-s)*g;m(g,(x+11.62)/2,.035,.063,x-11.62,.145,os),v%4===0&&m(g,(x+11.7)/2,.158,.104,x-11.7,.22,Ha)}if(n===1||n===4)for(const v of[.18,.55,.88])m(v,6.45,-3,.82,10.48,1.08,zu),m(v,11.18,-3,1.38,.96,2.1,os),m(v,3.06,-3,1.09,1.12,1.37,zu),m(v,3.72,-3,.93,.27,1.16,15181359)}const a=(n,i,r,s,l,f,c=.18,u=0)=>t(10.415+n,i,-64.64+.00234*n-c,r,s,l,f,.00234,0,u);for(let n=-9;n<=9;n++)a(n*1.55,11.3,.085,16.35,.18,n%3===0?Ha:os,.088),n%3===0&&a(n*1.55,15.28,.14,8.48,.36,ya,.24);for(const n of[6.65,10.8,15.2,19.49])a(0,n,29.88,.124,.23,Ha,.12);a(0,11.38,29.94,1.15,.42,7424050,.24);for(let n=-95;n<=95;n++)a(n*.155,11.38,.129,1.12,.055,n%3?11500626:11633755,.474);a(0,10.84,29.92,.057,.086,ya,.49,1),a(0,19.6,30.2,.23,.44,ya,.16);for(const n of[-9.3,-3.1,3.1,9.3]){a(n,6.23,4.76,.64,1.26,os,.72),a(n,5.92,4.54,.08,.23,ya,1.2,1),a(n,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])a(n+i*2.25,4.48,.14,3.08,1.25,Ha,.72),a(n+i*.045,4.48,.075,2.92,.122,Ha,.33),a(n+i*1.12,3.34,2.19,.24,.135,Ha,.33),a(n+i*1.12,4.44,2.19,.078,.135,ya,.33),a(n+i*.17,4.4,.046,.64,.077,ya,.44)}return e}function m8(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new Mo(e);return o.anisotropy=4,o}function v8(e=m8()){const t=p8(),o=new bo;o.setAttribute("emit",new Wt(Float32Array.from(t,i=>i.emit),1));const a=new G({uniforms:{daylight:U,signMap:{value:e},...me},vertexShader:`
attribute float emit;
flat varying vec3 pigment;
flat varying float strip;
varying vec3 p;
varying vec2 panelUV;
void main(){
p=(instanceMatrix*vec4(position,1.)).xyz;
panelUV=uv; pigment=instanceColor; strip=emit;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D signMap;
flat varying vec3 pigment;
flat varying float strip;
varying vec3 p;
varying vec2 panelUV;
    ${be}
    ${we}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});a.addEventListener("dispose",()=>e.dispose());const n=new Fe(o,a,t.length);return t.forEach(({mat:i,color:r},s)=>{n.setMatrixAt(s,i),n.setColorAt(s,new tt(r).convertLinearToSRGB())}),n.computeBoundingSphere(),n.layers.enable(1),n.layers.enable(2),n}const g8=`
#ifdef WEST_TERMINAL
float jointAt(float x,float halfWidth,float pixel){
float p=max(.001,pixel);
return (1.-smoothstep(halfWidth-.5*p,halfWidth+.5*p,abs(fract(x+.5)-.5)))*
min(1.,2.*halfWidth/p)*(1.-smoothstep(.42,1.3,p));
}
vec3 westFinish(vec3 base,vec3 p,vec3 n,vec3 view,float sun,float sky){
vec2 uv=mat2(.883,-.469,.469,.883)*(p.xz-vec2(-1357.,2730.));
float across=uv.x-10.4, along=uv.y, h=p.y;
bool hall=abs(across)<50.&&along> -67.&&along<70.;
bool gallery=(uv.x>59.&&uv.x<111.&&along<151.&&along> -546.)||
(uv.x< -37.&&uv.x> -48.&&along> -18.&&along<154.);
bool apron=uv.x> -51.&&uv.x<113.&&along> -80.&&along<186.;
if(!(hall||gallery||apron)||abs(n.y)>.48)return base;

vec3 tangent=normalize(vec3(-n.z,0.,n.x));
float u=dot(p-vec3(-1357.,0.,2730.),tangent);
float px=max(.002,fwidth(u)),py=max(.002,fwidth(h));
float head=along< -46.?19.55:26.7-abs(across)*.154;
float metal=jointAt(u/1.48,.008,px/1.48);
float seam=jointAt(h/.72,.014,py/.72);
float relief=1.-.4*metal-.22*seam+.04*cos(floor(u/1.48)*.65);
vec3 light=daylight?vec3(.69,.78,.9)*(.74+.26*sky)+sun*vec3(.56,.45,.32):vec3(.21,.3,.475);
vec3 aluminium=vec3(.6,.64,.65)*relief*light;
vec3 concrete=vec3(.43,.438,.433)*light*(.81+.19*smoothstep(2.,5.,h))*(1.-.29*jointAt(u/5.,.006,px/5.));
bool upper=hall&&h>11.95;
bool entrance=hall&&along< -45.&&abs(across)<16.&&h<11.;
bool ribbon=gallery&&h>12.2&&h<16.55;
if(!(upper||entrance||ribbon)){
if(gallery&&h<10.9){
float pier=jointAt(u/10.,.043,px/10.);
float grille=jointAt(h/.17,.15,py/.17);
return concrete*(.4+.12*grille+.48*pier+.17*smoothstep(3.,4.,h));
}
if(hall&&along< -11.&&h<11.95)
return vec3(.56,.355,.215)*light*(1.-.5*jointAt(u/.14,.08,px/.14));
return h<4.2?concrete:aluminium;
}
if(upper&&h>head-.69)return aluminium;
float pitch=ribbon?1.68:1.55;
float sill=ribbon?12.2:entrance?3.2:12.1;
float bay=floor(u/pitch);
float fine=jointAt(u/pitch,.026,px/pitch);
float post=jointAt(u/(pitch*4.),.014,px/(pitch*4.));
float bar=jointAt((h-sill)/2.16,.016,py/2.16);
vec3 ray=reflect(-view,n);
float fresnel=pow(1.-clamp(dot(n,view),0.,1.),4.);
float ripple=.5+.5*sin(bay*17.273);
ray.y+=(ripple-.5)*.022;
vec3 reflected=mix(vec3(.095,.176,.215),horizonColor(ray)*vec3(.64,.74,.81),smoothstep(-.16,.04,ray.y));
float farSide=ribbon?5.8:12.;
float offset=farSide/max(.2,dot(n,view));
float back=u-offset*dot(tangent,view);
float height=h-offset*view.y;
float columns=jointAt(back/6.2,.027,px/6.2);
float inner=jointAt(back/1.55,.026,px/1.55);
float ceiling=ribbon?16.45:entrance?10.8:head-1.;
float overhead=smoothstep(ceiling-.35,ceiling+.12,height);
float floorLit=1.-smoothstep(sill-.3,sill+.16,height);
float fixture=jointAt(back/4.65,.052,px/4.65)*smoothstep(ceiling-1.6,ceiling-.55,height);
vec3 pine=vec3(.77,.48,.25)*(.86+.14*cos(back*6.));
vec3 interior=mix(vec3(.26,.35,.37),pine,overhead);
interior=mix(interior,vec3(.19,.21,.23),floorLit);
interior*=1.-.5*columns-.26*inner;
vec3 glass=daylight?mix(interior*.58,reflected,.58+.35*fresnel):interior*vec3(1.,.79,.58)+vec3(.14,.083,.045);
glass*=.89+.15*ripple;
glass+=vec3(1.,.76,.46)*fixture*(daylight?.19:1.25);
if(!daylight)glass+=vec3(.46,.29,.12)*exp(-abs(h-ceiling+.56)*1.7);
vec3 frame=mix(vec3(.12,.15,.17)*light,aluminium,post);
return mix(glass,frame,max(post,max(fine,bar)));
}
#endif
`;function x8(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new An,o=new Ra(e,8);t.setAttribute("aperture",new Re(o,4,0)),t.setAttribute("radiance",new Re(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const a=new Nt().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=a.expandByScalar(16).getBoundingSphere(new Qe);const n={value:1},i=new G({uniforms:{height:n,daylight:U},transparent:!0,depthWrite:!1,blending:r0,vertexShader:`
attribute vec4 aperture,radiance;
uniform bool daylight;
uniform float height;
varying vec2 offset,halfPane;
varying vec3 emission;
void main(){
vec3 eye=cameraPosition-aperture.xyz;
float d=length(eye);
vec3 n=vec3(sin(aperture.w),0.,cos(aperture.w));
float facing=dot(n,eye)/max(1.,d);
if(daylight||facing<.085||d<68.||d>3900.){
gl_Position=vec4(0.,0.,2.,1.);return;
}
vec3 centre=aperture.xyz+n*.135;
vec4 view=modelViewMatrix*vec4(centre,1.);
float pixel=max(.001,-2.*view.z/(height*projectionMatrix[1][1]));
halfPane=radiance.xy*vec2(.431,.443);
offset=position.xy*(halfPane+min(vec2(8.),vec2(1.15+pixel*1.35/max(.19,facing))));
vec3 world=centre+vec3(n.z,0.,-n.x)*offset.x+vec3(0.,offset.y,0.);
gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
float fade=smoothstep(68.,110.,d)*smoothstep(.085,.29,facing)*(1.-smoothstep(2900.,3900.,d));
vec3 colour=mix(vec3(1.,.559,.216),vec3(.959,.846,.625),radiance.w);
emission=colour*radiance.z*fade*exp2(-.00029*d)*mix(.88,2.4,smoothstep(170.,1350.,d));
}`,fragmentShader:`
varying vec2 offset,halfPane;
varying vec3 emission;
void main(){
vec2 p=abs(offset), footprint=max(fwidth(offset),vec2(.001));
vec2 overlap=clamp(min(halfPane,p+.5*footprint)-max(-halfPane,p-.5*footprint),vec2(0.),footprint)/footprint;
float frame=1.-.62*(1.-smoothstep(.012,.036+footprint.x,p.x))*(1.-smoothstep(.03,.24,footprint.x));
float top=smoothstep(.22,.6,offset.y/halfPane.y)*(1.-smoothstep(.12,.77,footprint.y));


vec2 sigma=.48+.48*footprint;
vec2 outside=max(vec2(0.),p-halfPane)/sigma;
vec2 area=halfPane/(halfPane+sigma);
float halo=.37*area.x*area.y*exp(-dot(outside,outside));
float coverage=(frame+.32*top)*overlap.x*overlap.y;
gl_FragColor=vec4(emission,coverage+halo);
}`}),r=new re(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new Ft;return r.onBeforeRender=l=>{n.value=l.getCurrentViewport(s).w},r}function y8(e){if(e.nightWindows&&(e.nightWindows.visible=!U.value),U.value||e.nightJob)return;const t=e.nightJob=new AbortController;ke("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let a=dh(o);if(e.key==="9327-4742"&&(a=uh(a,0)),!a.length)return;const n=x8(a);n.visible=!U.value,e.nightWindows=n,e.group.add(n)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function w8(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function b8(e){const t=[],o=[],a=[],n=[],i=e(219.56,399.54),r=new bo,s=new bi(.5,.5,1,12),l=.05786,f=l+Math.PI/4,c=new F,u=new F,d=new Sn;let h=l;function m(x,y,w,b,z,k,S,M,A=0){const P=Math.cos(h),_=Math.sin(h),L=219.56+y*P+b*_,C=399.54+b*P-y*_;d.set(A,h,0,"YXZ");for(const E of x.index.array)c.fromBufferAttribute(x.attributes.position,E),c.set(c.x*z,c.y*k,c.z*S).applyEuler(d),u.fromBufferAttribute(x.attributes.normal,E).applyEuler(d),t.push(c.x+L,c.y+i+w,c.z+C),o.push(u.x,u.y,u.z),a.push(x.attributes.uv.getX(E),x.attributes.uv.getY(E)),n.push(M)}const p=(...x)=>m(r,...x),v=5.98-i;p(0,v-.073,0,7.92,.055,7.92,2);for(let x=0;x<4;x++){h=l+Math.PI/2*x,p(0,v-.147,3.951,8,.296,.113,0),p(0,v-.017,3.955,8,.032,.144,1),p(3.84,(v-.61)/2,3.84,.186,v+.39,.186,0),p(3.85,.106,3.85,.254,.49,.254,1),m(s,3.663,v/2-.13,3.755,.119,v+.23,.119,1);for(const y of[.26,1.58,2.77])p(3.715,y,3.76,.241,.038,.15,0);p(0,v-.23,.094,7.83,.21,.174,0);for(let y=1;y<=5;y++)p(y*.657,v-.102,1.968,.039,.096,3.91,0);p(0,v-.264,2.855,4.35,.055,.046,1)}for(let x=0;x<4;x++){h=l+x*Math.PI/2;for(const y of[-1.724,1.724])p(y,v-.182,2.855,.018,.162,.018,0);p(0,v-.296,2.855,4.35,.014,.025,0)}h=f,p(0,1.228,0,2.648,2.45,2.19,3),p(0,.026,0,2.55,.305,2.14,0),p(0,2.487,0,2.75,.102,2.28,1),p(0,2.56,0,2.77,.061,2.31,0);for(const[x,y,w,b,z]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const k=new fo,S=k.attributes.uv;for(let M=0;M<4;M++){const A=S.getY(M),P=S.getX(M);S.setXY(M,(304+P*641)/1200,1-(w+(b-w)*A)/900)}m(k,0,(x+y)/2,z,2.612,y-x,1,x===.126?4:5)}for(const x of[-1.322,1.322]){for(const y of[-1.086,1.108])p(x,1.317,y,.041,2.49,.044,1);for(let y=0;y<9;y++)p(x,1.29,-.953+y*.225,.019,2.27,.015,0)}for(const x of[-.429,.429])p(x,1.44,1.135,.045,.65,.051,0),p(x,.99,1.146,.025,.225,.039,1);for(const x of[.111,1.765,2.54])p(0,x,1.132,2.686,.032,.048,1);p(0,1.107,1.238,2.776,.046,.33,1),p(0,1.082,1.365,2.778,.028,.049,0);for(const x of[-.707,.707])p(x,2.588,1.186,1.41,.066,.094,1),p(x,2.574,1.209,1.31,.048,.077,6);for(const x of[-1.1,1.1])p(x,2.727,1.12,.041,.225,.041,1);m(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),p(0,1.141,-1.099,1.054,2.19,.047,0),p(0,1.141,-1.13,.97,2.128,.035,3);for(let x=0;x<13;x++)p(.07,1.59+x*.029,-1.156,.516,.019,.036,0);for(const x of[-1.06,0,1.06])p(1.369,2.734,x,.035,.15,.043,0);h=l,m(s,3.172,.414,3.657,.549,1.063,.549,1),m(s,3.172,.943,3.657,.561,.078,.561,0),m(s,3.172,.984,3.657,.432,.017,.432,7);const g=new Ae;for(const[x,y,w]of[["position",t,3],["normal",o,3],["uv",a,2],["kind",n,1]])g.setAttribute(x,new xe(y,w));return g}function M8(e){const t={value:null},o={value:!1},a=new G({uniforms:{daylight:U,...me,grain:e,picture:t,ready:o},vertexShader:`
attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
varying float id;varying vec3 world,n;varying vec2 st;
uniform bool daylight,ready;
uniform sampler2D picture,grain;
   ${we}
   ${be}
void main(){
vec3 eye=cameraPosition-world;
vec3 v=normalize(eye);
float sun=daylight?max(dot(n,sunVector),0.)*exposureAt(world,n,1.):0.;
float fres=pow(1.-clamp(dot(n,v),0.,1.),4.);
float wear=texture2D(grain,world.xz*.19+world.y*.28).r-.5;
vec3 c=id<.5?vec3(.143,.188,.196):id<1.5?vec3(.568,.582,.55):id<3.5?vec3(.491,.167,.121):vec3(.066);
c*=daylight?.72+.42*sun+.13*n.y:.38+.16*n.y;
if(id<1.5){
c+=vec3(.33,.378,.42)*(.14+fres)*(daylight?1.:.57);
c+=pow(max(0.,dot(n,normalize(sunVector+v))),42.)*sun*.47;
}else if(id<2.5){
float edge=smoothstep(.0,.13,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
c=(daylight?vec3(.732,.801,.781):vec3(.308,.365,.382))*(.817+.18*edge+.09*wear);
if(n.y>.5)c*=.72;
}else if(id>3.5&&id<5.5){
c=ready?texture2D(picture,st).rgb:vec3(.615,.214,.107);
c*=daylight?vec3(.951,.956,.97)+sun*.17:id>4.5?vec3(1.43,1.285,1.07):vec3(.638,.515,.432);
c+=vec3(.151,.182,.208)*fres;
}else if(id==6.)c=daylight?vec3(.953,.917,.832):vec3(1.84,1.644,1.21);
if(!daylight&&id<3.5){
vec2 q=mat2(.665,.747,-.747,.665)*(world.xz-vec2(219.56,399.54));
float glow=exp(-.64*length(vec3(q.x*.63,q.y-1.35,world.y-4.9)));
c+=vec3(.352,.231,.107)*glow;
}
c*=.758+.242*smoothstep(2.77,3.12,world.y);
c*=1.+wear*.091;
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),n=new re(b8(H),a);n.layers.enable(1);let i;return n.updatePhoto=()=>{i??(i=da("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},n.release=()=>{i==null||i.dispose(),n.geometry.dispose(),a.dispose()},n}const z8=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function k8(e={value:null}){const t=[],o=[],a=[];for(const[s,l,f,c,u]of z8){let p=function(x,y,w,b,z){const k=t.length/3;for(const[S,M,A,P=0,_=0]of[x,y,w,b])t.push(s+S*h-A*m,M,l+S*m+A*h),o.push(P,_,z,S);a.push(k,k+1,k+2,k,k+2,k+3)},v=function(x,y,w,b,z,k){p([x,w,z,0,0],[y,w,z,1,0],[y,b,z,1,1],[x,b,z,0,1],k)},g=function(x,y,w,b,z,k=1,S=.162){v(x,y,w,b,z,k);for(const M of[x,y])p([M,w,S],[M,b,S],[M,b,z],[M,w,z],k);for(const M of[w,b])p([x,M,S],[y,M,S],[y,M,z],[x,M,z],k);S>.19&&v(x,y,w,b,S,k)};const d=Math.hypot(c-l,f-s),h=(f-s)/d,m=(c-l)/d;g(0,d,1.66,19.09,.166,0,-.08);for(const[x,y,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])g(0,d,x,y,w,b);for(let x=0;x<d-.52;x+=.57)g(x,x+.15,17.92,18.82,.38,1,.313);if(u.length>1){const x=s<850?.194:d-.194;g(x-.062,x+.062,2.51,17.92,.47,5,.329);for(let y=3;y<17.5;y+=2.38)g(x-.087,x+.087,y,y+.056,.494,2,.294)}for(const x of u){const y=x/16,w=u.length===1,b=x===39||x===239;for(const[z,k]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const S=z===11.03;if(z===6.51&&w)continue;const M=b&&z===6.51?7.53:z;v(y-.65,y+.65,M,k,.192,3);for(const A of[-1,1]){const P=y+A*.705;g(P-.075,P+.075,M-.06,k+.085,.315),S&&g(P-.055,P+.055,M-.44,M-.08,.37)}if(g(y-.65,y+.65,k,k+.083,.315),g(y-.809,y+.809,M-.137,M,.391),S&&(g(y-.903,y+.903,k+.12,k+.25,.421),g(y-.969,y+.969,k+.25,k+.34,.501),b||w))for(const A of[-1,1]){const P=y+A*.99;p([P,k+.32,.42],[y,k+.89,.42],[y,k+1.02,.42],[P,k+.45,.42],1)}}if(w||b){const z=w?1.27:.723,k=w?6.97:4.99;v(y-z,y+z,2.1,k,.293,4);for(const S of[-1,1]){const M=y+S*.124;g(M-.028,M+.028,3.54,3.91,.37,8,.296);const A=y+S*(z+.15);g(A-.135,A+.135,2.17,k+.16,.48),g(A-.21,A+.21,k-.13,k+.18,.567)}if(g(y-z-.43,y+z+.43,k+.18,k+.41,.62),w){for(const S of[-1,1]){const M=y+S*1.52;g(M-.116,M+.116,2.33,6.83,2.488,2,2.256),g(M-.178,M+.178,2.2,3.012,2.55,1,2.19)}for(const S of[-1,1]){const M=y+S*1.859;p([M,7.165,2.74],[M,7.165,.24],[M,8.295,.24],[M,7.747,1.49],5)}g(y-1.83,y+1.83,6.83,7.17,2.74,5,.24),p([y-1.88,7.17,2.74],[y+1.88,7.17,2.74],[y+1.88,8.295,.24],[y-1.88,8.295,.24],5),g(y-.051,y+.051,18.9,27.34,0,1,-.101);for(let S=0;S<24;S++){const M=(A,P)=>[y+A*.143,24.93+P*2.15,0,A/24,P];p(M(S,0),M(S+1,0),M(S+1,1),M(S,1),6)}}}else v(y-.532,y+.532,3.065,3.84,.236,7),g(y-.61,y+.61,3.84,3.93,.273)}}const n=new Ae;n.setIndex(a),n.setAttribute("position",new xe(t,3)),n.setAttribute("panel",new xe(o,4));const i=new G({uniforms:{grain:e,daylight:U,...pi,...me,waveTime:Ve},side:Ze,vertexShader:`
uniform float waveTime;
attribute vec4 panel;
varying vec3 p;
varying vec2 uv0;
flat varying float k;
void main(){
p=position;uv0=panel.xy;k=panel.z;
if(k==6.){
float t=uv0.x;
p.z+=t*(.33*sin(t*9.-waveTime*3.4)+.125*sin(t*18.-waveTime*5.));
p.y-=.53*t*t+.115*t*sin(t*10.-waveTime*4.);
p.x-=t*t*.31;
}
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform sampler2D grain;
uniform bool daylight;
uniform float waveTime;
varying vec3 p;
varying vec2 uv0;
flat varying float k;
  ${be}
  ${_c}
  ${we}
void main(){
vec3 eye=cameraPosition-p;
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=daylight?max(0.,dot(n,sunVector))*exposureAt(p,n,1.):0.;
float lamp=.38+.62*pow(.5+.5*cos((p.x-854.)*1.087),2.);
float wash=exp(-abs(p.y-6.)*.118)*lamp;
vec3 light=daylight?vec3(.729,.762,.815)+vec3(.433,.403,.322)*sun:vec3(.248,.309,.431)+vec3(.654,.418,.23)*wash;
vec3 c=vec3(.918,.752,.557);
float stucco=texture2D(grain,p.xy/5.6).r-.5;
float rain=texture2D(grain,p.xy/vec2(29.,294.)).r-.5;
float warp=texture2D(grain,p.xy/104.).r-.5;
if(k==0.){
c*=1.+.144*stucco+.078*rain+.098*warp;
c*=.81+.19*smoothstep(4.31,5.86,p.y);
c*=1.-.092*smoothstep(.22,.4,rain)*exp(-abs(p.y-15.)*.75);
float a=abs(p.y-9.6);
c*=.81+.19*smoothstep(.0,.44,a);
c*=.73+.27*smoothstep(0.,.86,17.55-p.y);
}
if(k==1.)c=vec3(.912,.873,.778);
if(k==2.){
vec2 joint=fract(p.xy*vec2(.913,2.31));
c=vec3(.576,.54,.495)*(.84+.16*smoothstep(.0,.043,min(joint.x,joint.y)));
}
if(k==5.)c=vec3(.271,.416,.397)*(.83+.17*smoothstep(.0,.045,fract(p.x*2.17)));
if(k==6.)c=min(abs(uv0.x-.375)*1.6,abs(uv0.y-.5))<.1?vec3(1.,.839,.042):vec3(.031,.379,.624);
c*=light*(.82+.18*max(n.y,0.)+.12*abs(n.z));
if(k==8.)c=vec3(.914,.684,.315)*(.78+.18*n.y);
if(k==4.){
vec2 m=abs(fract(uv0*vec2(2.,3.))-.5);
float edge=max(m.x,m.y);
float moulding=smoothstep(.316,.34,edge)-smoothstep(.341,.363,edge);
c=light*vec3(.351,.208,.126)*(.72+.38*smoothstep(.356,.428,edge)+.68*moulding+.26*rain);
c+=vec3(.138,.089,.036)*step(.805,uv0.y);
}
if(k==3.||k==7.){
vec2 q=uv0-.5;
float seed=fract(floor(p.x-q.x*1.3+.38)*.417+(p.y>15.?3.:p.y>10.?2.:1.)*.31);
float lit=step(.49,seed);
vec3 v=normalize(eye);
vec3 ray=reflect(-v,normalize(n+vec3(.076*(seed-.5),.05*warp,.0)));
float blind=step(.73,fract(seed*6.37));
vec3 reflected=domeReady&&daylight?photographedSky(ray,2.6):horizonColor(ray);
vec2 room=q-.16*v.xy/max(.16,dot(n,v));
float folds=.74+.26*sin(room.x*83.);
vec3 glass=daylight?vec3(.123,.143,.162):mix(vec3(.065,.088,.146),vec3(.94,.642,.312)*(.62+.38*seed),lit);
glass*=1.-.33*abs(room.y);
float slats=1.+.078*cos(p.y*109.)*(1.-smoothstep(.01,.055,fwidth(p.y)));
glass=mix(glass,(daylight?vec3(.564,.535,.453):glass*.72)*slats,blind*smoothstep(.25-seed*.48,.27-seed*.48,room.y));
glass*=mix(1.,folds,smoothstep(.18,.47,abs(room.x)));
float skyline=smoothstep(-.215,.096,ray.y+.021*warp);
reflected=mix(daylight?vec3(.261,.304,.325):vec3(.09,.103,.119),reflected,skyline);
glass=mix(glass,reflected,(daylight?.37:.12)+.37*pow(1.-abs(dot(v,n)),3.));
vec2 grid=uv0*vec2(k==7.?5.:3.,k==7.?1.:p.y>15.?2.:p.y>10.?5.:4.);
vec2 aa=max(vec2(.002),fwidth(grid)*.56);
vec2 bars=smoothstep(.463-aa,.463+aa,abs(fract(grid)-.5));
float rim=max(abs(q.x),abs(q.y));
c=mix(glass,vec3(.77,.756,.697)*light,max(max(bars.x,bars.y),smoothstep(.428,.464,rim)));
c*=1.-.27*smoothstep(.38,.5,rim);
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),r=new re(n,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}const S8=`
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
void main(){
world=position;faceNormal=normal;
st=uv;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,A8=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,copperRoof,grain;
${H3}
${Ch}
uniform vec2 origin;
uniform bool daylight;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
${be}
${we}
${fr}
${g6}
${g8}
${d8}
${l8}
#ifdef WEST_OFFICES
${S4}
#endif
void main(){
vec3 eye=cameraPosition-world;
vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
vec3 view=normalize(eye);


#ifdef AERIAL_ATLAS
const bool farAtlas=true;
#else
bool farAtlas=cameraPosition.y>roofLimit+626.;
#endif
vec3 albedo=texture2D(photo,st).rgb;
float luma=dot(albedo,vec3(.26,.65,.09));
float vertical=1.-smoothstep(.15,.55,abs(n.y));
vec2 coord=(world.xz-origin+1.6*n.xz)/1216.;
float blocker=textureLod(horizon,coord,0.).r*255.;
float openSky=smoothstep(-1.5,2.,world.y+2.-blocker);

float sun=max(dot(n,sunVector),0.);
if(sun>0.)sun*=.04+.96*exposureAt(world,n,openSky);
float ambient=1.-.19*smoothstep(0.,18.,blocker-world.y);

vec2 footprint=fwidth(st);
bool fitted=st.x<-.5;
bool placeholder=fitted||max(footprint.x,footprint.y)<.0000005;
vec2 plane=vec2(dot(world.xz,normalize(vec2(-n.z,n.x)+.00001)),world.y);
vec2 tile=plane/vec2(13.68,3.25);
float code=floor(-st.x-1.5);
float style=mod(code,64.);
float finish=st.x< -2.?mod(style,9.)+(floor(style/9.)+.5)/7.:
mod(floor(abs(st.x)*2048.+.5),4.)+.5;
if(fitted){


float angle=floor(atan(-n.x,n.z)/.39269908+.5)*.39269908;
tile.x=dot(world.xz,vec2(cos(angle),sin(angle)))/13.68;
tile.y=clamp(st.y,.001,.999)*(st.x< -2.?floor(code/64.):4.);
}
vec2 dx=dFdx(tile)*vec2(1.,.25),dy=dFdy(tile)*vec2(1.,.25);
vec2 gx=dFdx(world.xz),gy=dFdy(world.xz);
float lamp=0.;
if(placeholder){
float seed=mod(floor(finish),4.);
vec4 face=vec4(0.);
if(vertical>0.)face=elevation(tile,finish,dx,dy);
lamp=face.a*vertical;
vec3 facade=face.rgb;
vec3 roofing=mix(vec3(.37,.39,.395),vec3(.32,.425,.416),seed*.25);
vec2 uv=(world.xz-origin)/1216.;
vec4 ortho=vec4(0.);
if(n.y>.15)ortho=groundImage(vec2(uv.x,1.-uv.y),gx*vec2(1.,-1.)/1216.,gy*vec2(1.,-1.)/1216.);
roofing=mix(roofing,ortho.rgb*1.08+.03,ortho.a*.92*smoothstep(.15,.55,n.y));
albedo=mix(roofing,facade,vertical);
luma=dot(albedo,vec3(.26,.65,.09));
}


float mean=0.,opening=0.,nearWall=0.,paneMask=0.,closeRange=0.;
if(farAtlas){
if(!placeholder){
if(vertical>0.){
float lum=dot(textureLod(photo,st,3.8).rgb,vec3(.26,.65,.09));
float shade=1.-smoothstep(.162,.44,lum);
albedo*=mix(vec3(1.),vec3(1.76,1.57,1.33),shade*vertical);
}
albedo=max(vec3(.02),albedo);
}
if(!daylight)mean=dot(texture2D(photo,st,1.5).rgb,vec3(.26,.65,.09));
}else{
vec3 filtered=texture2D(photo,st,1.5).rgb;
vec3 block=textureLod(photo,st,3.8).rgb;
mean=dot(filtered,vec3(.26,.65,.09));
float baseLum=dot(block,vec3(.26,.65,.09));
float inShade=1.-smoothstep(.162,.44,baseLum);
closeRange=1.-smoothstep(230.,540.,length(eye));



vec2 texels=vec2(textureSize(photo,0));
vec2 du=dFdx(st)*texels,dv=dFdy(st)*texels;
vec2 wallDx=dFdx(plane),wallDy=dFdy(plane);
vec2 slopeLum=vec2(dFdx(luma),dFdy(luma));
float texelArea=abs(du.x*dv.y-du.y*dv.x);
float surfaceArea=max(.0000001,length(cross(dFdx(world),dFdy(world))));
float metre=.5*log2(max(1.,texelArea/surfaceArea));
nearWall=vertical*(1.-smoothstep(80.,225.,length(eye)));


float recoverable=daylight?smoothstep(.155,.265,baseLum)*(1.-smoothstep(.048,.15,block.b-block.r)):0.;
float localContrast=(mean-luma)/max(.16,baseLum);
opening=smoothstep(.094,.305,localContrast)*smoothstep(.093,.22,baseLum);

if(nearWall>0.&&!placeholder){
vec3 channel=vec3(.26,.65,.09);
float centre=dot(textureLod(photo,st,clamp(metre-2.,.4,3.3)).rgb,channel);
float frame=dot(textureLod(photo,st,clamp(metre+.93,2.4,5.55)).rgb,channel);
float exposure=max(.113,frame);
float cavity=smoothstep(.134,.32,(frame-centre)/exposure);
float edges=smoothstep(.09,.325,(frame-luma)/exposure);
float tinted=smoothstep(-.056,.045,albedo.b-albedo.r);
paneMask=edges*cavity*(.49+.51*tinted)*(1.-smoothstep(.37,.59,luma));
opening=mix(opening,paneMask,nearWall);


float magnified=1.-smoothstep(.33,1.15,max(dot(du,du),dot(dv,dv)));
float band=luma-centre;
float relief=band/(1.+8.*abs(band));


float det=wallDx.x*wallDy.y-wallDx.y*wallDy.x;
vec2 slope=(slopeLum.x*vec2(wallDy.y,-wallDy.x)
+slopeLum.y*vec2(-wallDx.y,wallDx.x))*sign(det)/max(1.e-8,abs(det));
vec2 light=vec2(dot(sunVector.xz,vec2(-n.z,n.x)),sunVector.y);
float bevel=-dot(slope,light)*inversesqrt(9.+dot(slope,slope));
albedo+=nearWall*magnified*(relief*.84+bevel*(.036+.073*sun)*cavity);
float lift=(1.-recoverable)*(1.-smoothstep(.095,.33,baseLum));
albedo+=nearWall*lift*(1.-.72*paneMask)*vec3(.101,.078,.054);
}
if(!placeholder){
vec3 recover=vec3(1.76,1.57,1.33)*inShade+vec3(1.-inShade);
if(recoverable*nearWall>0.){



float level=max(luma,baseLum);
float shade=max(0.,1.-1.08*level);
float bounce=shade*shade/(1.+.55*level);
vec3 balance=1.+vec3(2.94,2.17,1.78)*bounce;
recover=mix(recover,balance,recoverable*nearWall*(1.-.73*paneMask));
}
vec3 high=clamp(albedo-filtered,vec3(-.12),vec3(.12));
albedo=max(vec3(.02),(albedo+high*.51*closeRange)*mix(vec3(1.),recover,vertical));
}


vec2 sx=wallDx,sy=wallDy;
if(nearWall>0.){
vec2 streak=vec2(.068,.0027);
float runoff=textureGrad(grain,plane*streak,sx*streak,sy*streak).r-.5;
float grit=textureGrad(grain,plane*.235,sx*.235,sy*.235).r-.5;
float stucco=textureGrad(grain,plane*.059,sx*.059,sy*.059).r-.5;
float weather=textureGrad(grain,plane*.006,sx*.006,sy*.006).r-.5;
float relief=(.096+.045*sun)*grit+.046*stucco+.028*weather+.023*runoff;
albedo*=1.+nearWall*(1.-.86*paneMask)*relief;
}
}

vec2 station=world.xz-vec2(140.5,395.5);
station=mat2(.9985,.054,-.054,.9985)*station;
bool terminal=abs(station.x)<60.&&station.y<6.&&station.y> -64.;
if(terminal){
float copper=smoothstep(.33,.66,n.y)*smoothstep(13.,18.,world.y);
if(world.y>34.38&&station.x>46.&&abs(station.y+31.)<5.)copper=1.;
if(world.y<14.&&abs(station.x)<10.)copper=0.;
float blend=1.-smoothstep(57.5,60.,abs(station.x));
albedo*=mix(vec3(1.),mix(vec3(.898,.735,.659),vec3(.368,.515,.491),copper),blend);
}


if(!farAtlas){
float roof=smoothstep(.35,.76,n.y);
albedo=roofFinish(albedo,world,roof*(1.-smoothstep(390.,625.,length(eye))),gx,gy);
vec2 slope=n.xz/max(.01,length(n.xz));
vec2 axis=mix(vec2(.99854,-.05397),vec2(slope.y,-slope.x),step(.08,length(n.xz)));
float seamU=dot(axis,world.xz)/.597;
float fw=max(.0001,fwidth(seamU));
float phase=fract(seamU+.5)-.5;
float rib=1.-smoothstep(.012-fw*.5,.012+fw*.5,abs(phase));
float lip=1.-smoothstep(.012-fw*.5,.012+fw*.5,abs(phase-.03));
float strength=roof*(1.-smoothstep(.07,.53,fw))*(1.-smoothstep(100.,310.,length(eye)));
albedo*=1.+strength*(.21*lip-.32*rib+.034*sin(3.43*floor(seamU+.5)));


float across=world.z-459.96+(world.x-110.)*.0476;
if(world.x>110.&&world.x<194.&&across>0.&&across<9.8&&world.y>33.6&&world.y<35.3&&roof>.5){
vec2 atlas=(world.xz-vec2(104.,452.))/vec2(96.,24.);
vec4 measured=textureGrad(copperRoof,atlas,gx/vec2(96.,24.),gy/vec2(96.,24.));
float edge=min(min(world.x-110.,194.-world.x),min(across,9.8-across));
float mask=measured.a*smoothstep(.03,.61,edge)*(1.-smoothstep(220.,470.,length(eye)));
albedo=mix(albedo,measured.rgb*vec3(1.,1.014,1.042),mask);
}
}
vec3 c;
if(daylight){
vec3 indirect=mix(vec3(.64,.73,.85),vec3(.85,.89,.97),max(n.y,0.));
c=pow(albedo,vec3(1.13))*vec3(1.03,1.,.945)*(indirect*ambient+vec3(.39,.335,.245)*sun);
float glass=vertical*smoothstep(.0,.11,albedo.b-albedo.r)*(1.-smoothstep(.47,.67,luma));
float fresnel=pow(1.-clamp(dot(view,n),0.,1.),4.);
c+=glass*vec3(.10,.17,.23)*(.5+fresnel);
if(placeholder) paneMask=lamp;
if(nearWall*paneMask>.001){


vec3 ray=reflect(-view,n);
float skyline=textureLod(horizon,(world.xz-origin+ray.xz*32.)/1216.,0.).r*255.;
float sky=smoothstep(-3.,8.,world.y+32.*ray.y-skyline);
vec3 env=mix(vec3(.185,.218,.243),horizonColor(ray)*vec3(.68,.77,.88),sky);
float amount=nearWall*paneMask*(.30+.47*fresnel);
c=mix(c,env,amount);
}
float spec=pow(max(0.,dot(n,normalize(sunVector+view))),34.);
c+=vec3(.25,.208,.135)*spec*sun;
}else{
c=(albedo+.07)*vec3(.32,.43,.65)*(.86+.24*n.y)*ambient;


if(vertical>0.){
float pane=placeholder?lamp:mix(smoothstep(.044,.17,mean-luma)*smoothstep(.18,.43,mean),opening,closeRange*.84);

float lightPool=exp(-.094*max(0.,world.y-4.));
vec2 along=abs(n.x)>abs(n.z)?world.zy:world.xy;
float occupancy=smoothstep(-.5,.4,sin(along.x*.69+along.y*.41)+.68*sin(along.y*1.53+along.x*.35));
c+=albedo*vec3(.48,.225,.086)*vertical*lightPool;
if(nearWall>0.)c+=nearWall*albedo*localLamp(world,n,view,.08);
float aperture=terminal?mix(.15,.55,smoothstep(6.,11.,world.y)):1.;
float cool=.5+.5*sin(along.x*1.14+floor(along.y*.27)*16.);
vec3 bulb=mix(vec3(1.,.57,.246),vec3(.91,.859,.765),smoothstep(.65,.97,cool));
float room=smoothstep(-.32,.68,sin(along.x*.49+sin(along.y*.74)*.69)+.72*sin(along.y*.71+along.x*.22));
float ceiling=.83+.17*cos(along.y*1.52+sin(along.x*.32));
float glow=mix(.066+1.34*occupancy,(.026+.34*room)*ceiling,nearWall);
c+=bulb*vertical*pane*glow*aperture;
if(terminal){
float wash=.38+.62*pow(abs(cos(station.x*.53)),4.);
c+=albedo*vertical*vec3(.95,.567,.264)*wash*exp(-abs(world.y-8.)*.096);
}
}
}
#ifdef WEST_OFFICES
c=westOffices(c,world,n,view);
#endif
#ifdef SUOMENLINNA
c=jettyWall(c,world,n,view,sun);
vec2 parish=mat2(.88,-.475,.475,.88)*(world.xz-vec2(2622.58,2941.96));
if(placeholder&&dot(parish,parish)<24.*24.&&world.y>11.8)
c=churchFinish(parish,world.y,n,view,sun);
#endif
#ifdef WEST_TERMINAL
if(placeholder)c=westFinish(c,world,n,view,sun,openSky);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`;function N0(e){const t=new eo(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function P8(e,t,o,a,n){if(!t)return;let i=0;for(const r of e){if(await dt(n?64:a&&r.small?48:125,n),!o())return;r.photo??(r.photo=N0(r.bitmap)),t.initTexture(r.photo),a==null||a(i++)}}function F1(e,t){const o=["grill","palace","frontage","lattice"][t];if(e[o])return;const a=e.ground.material.uniforms.grain,n=[M8,B6,k8,Z6][t](a);return e[o]=n,e.group.add(n),n}function up(e){return e==="9327-4742"?"WEST_OFFICES":e==="9329-4744"?"SUOMENLINNA":/^932[56]-474[34]$/.test(e)?"WEST_TERMINAL":""}function Dl(e,t,o,a){const n=up(e.key);if(e.key==="9327-4742"&&(e.copper=da("/roofs/kaivokatu.jpg",!1,null,8),!e.bindings))for(let i=0;i<4;i++)F1(e,i);e.key==="9325-4744"&&(e.terminalFrame=v8(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=c8(),e.group.add(e.jetty),e.church=h8(),e.group.add(e.church));for(const i of t)i.photo??(i.photo=N0(i.bitmap));e.city=t.map(({vertices:i,indices:r,boxes:s,blob:l,small:f,normals:c,min:u,max:d,center:h,radius:m,photo:p},v)=>{const g=new Ae;g.setIndex(new de(r,1)),g.setDrawRange(0,r.length);const x=new Mc(i,5);g.setAttribute("position",new Re(x,3,0)),g.setAttribute("uv",new Re(x,2,3)),g.setAttribute("normal",new de(c,4,!0)),g.boundingBox=new Nt(new F(...u),new F(...d)),g.boundingSphere=new Qe(new F(...h),m);const y=new G({defines:n?{[n]:1}:{},vertexShader:S8,fragmentShader:A8,side:Ze,uniforms:{daylight:U,..._n,...me,...v6,roofLimit:{value:d[1]},photo:{value:p},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:a},aerial:e.ground.material.uniforms.aerial,patches:e.ground.material.uniforms.patches,pageTable:e.ground.material.uniforms.pageTable,resident:e.ground.material.uniforms.resident,horizon:{value:o},origin:{value:new qt(e.x*1216,e.y*1216)}}}),w=new re(g,y);return w.layers.enable(1),Ui(w,s,void 0,!0),w.userData.source=l,f&&(w.userData.upgrade="/city/base/"+e.key+"-"+v+".webp"),w.userData.original="/city/"+e.key+"-"+v+".webp",e.group.add(w),w})}function hp(e){var t,o,a;w8(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),qh(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const n of e.city||[]){(a=n.userData.fetch)==null||a.abort(),n.userData.source=null,n.userData.full=null;const i=n.material.uniforms.photo.value;i.image.close(),i.dispose(),n.geometry.dispose(),n.material.dispose()}}let Sf=0;function _8(e,t,o,a,n,i,r,s){if(!e.city)return;Gy(e,r,n,s),y8(e),e.grill&&Math.hypot(t-219.56,o-399.54,a)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,a)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,a)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,a)<1200),e.lattice&&(e.lattice.visible=a<590&&Math.hypot(t-152,o-463)<575),Bh(e,t,o,a,n,i,r);const l=e.compact?1024:2048;for(const f of e.city){if(Sf>=2)return;const{min:c,max:u}=f.geometry.boundingBox,d=Math.hypot(Math.max(c.x-t,t-u.x,0),Math.max(c.z-o,o-u.z,0),a*.6),h=f.material.uniforms.photo,m=d<440?l:d>690?l/2:h.value.image.width;if(m<h.value.image.width&&a>720&&Math.max(c.x-t,t-u.x,c.z-o,o-u.z)<440&&Pc())continue;const p=f.userData;if(p.loading||m===h.value.image.width||!p.source)continue;p.loading=!0,Sf++;const v=m===1024&&p.upgrade?ke(p.upgrade,{signal:(p.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}).then(g=>(p.source&&(p.source=g,p.upgrade=null),g)):m<=1024?p.source:p.full??(p.full=ke(p.original,{signal:(p.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}));Promise.resolve(v).then(g=>fa(g,{resizeWidth:m,resizeQuality:"high"})).then(async g=>{if(await dt(),!p.source){g.close();return}const x=N0(g);if(r&&g.width>=2048&&!await Lh(r,x,p.fetch.signal,()=>!!p.source))return;const y=h.value;h.value=x,y.image.close(),y.dispose()}).catch(()=>{p.source=null}).finally(()=>{Sf--,p.loading=!1})}}const Af=new to,C8=new pe,ku=new F,T8=24;function L8(e){const t=new to,o=new F;let a;function n(r,s){if(s){if(Af.setFromProjectionMatrix(C8.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),a&&o.distanceToSquared(r.position)<40**2){let f=0;for(;f<6;f++){const c=Af.planes[f],u=t.planes[f];if(c.distanceToPoint(o)-u.distanceToPoint(o)+(e+40)*c.normal.distanceTo(u.normal)>=T8)break}if(f===6)return!1}t.copy(Af),o.copy(r.position)}const l=a!==s||s;return a=s,l}function i(r,s,l){if(!a)return!1;ku.set(r,s,l);for(let f=0;f<6;f++)if(t.planes[f].distanceToPoint(ku)<-57)return!0;return!1}return{refresh:n,outside:i}}const Su=new to,I8=new pe,tl=new F,Qn=6,Au=1216/Qn;function D8(e,t,o,a){const n=new Uint8Array(e.count),i=new Array(Qn*Qn),r=e.instanceMatrix;for(let h=0;h<e.count;h++){tl.fromArray(r.array,16*h+12);const m=Math.max(0,Math.min(Qn-1,Math.floor((tl.x+608)/Au))),p=Math.max(0,Math.min(Qn-1,Math.floor((tl.z+608)/Au))),v=n[h]=m+Qn*p;(i[v]??(i[v]=new Nt)).expandByPoint(tl.add(t))}for(const h of i)h==null||h.expandByScalar(32);const s=new Uint8Array(i.length);a.instanceMatrix=o.instanceMatrix,a.instanceColor=o.instanceColor;let l=-1;a.boundingSphere=e.boundingSphere,a.onBeforeRender=e.onBeforeRender,a.visible=!1,a.count=0;let f=-1;function c(h){h.clearUpdateRanges(),h.addUpdateRange(0,a.count*h.itemSize),h.needsUpdate=!0}function u(h){return new Wt(new Float32Array(e.count*h.itemSize),h.itemSize).setUsage($t)}function d(h,m=!1){Su.setFromProjectionMatrix(I8.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let p=l!==a.instanceMatrix.version,v=!0,g=!1;for(let y=0;y<i.length;y++){const w=i[y];if(!w)continue;const b=Su.intersectsBox(w)&&w.distanceToPoint(h.position)<1601;b?g=!0:v=!1,s[y]!==+b&&(p=!0),s[y]=+b}if(e.visible=v,a.visible=g&&!v,!a.visible||(m&&a.instanceMatrix===o.instanceMatrix&&(a.instanceMatrix=u(r),a.instanceColor=u(e.instanceColor),p=!0),!p&&f===e.instanceColor.version))return;f=e.instanceColor.version;let x=0;for(let y=0;y<n.length;y++)s[n[y]]&&(p&&a.instanceMatrix.copyAt(x,r,y),a.instanceColor.copyAt(x++,e.instanceColor,y));a.count=x,p&&c(a.instanceMatrix),l=a.instanceMatrix.version,c(a.instanceColor)}return{partial:a,update:d}}function E8(){const e=[],t=[],o=[],a=[],n=new F(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(d,h,m,p){e.push(d.x,d.y,d.z),t.push(h.x,h.y,h.z),o.push(m,p)}function l(d,h){let m=new F(0,0,1),p=0;for(let v=0;v<d.length;v++){const[g,x]=d[v],y=d[Math.min(d.length-1,v+1)][0].clone().sub(d[Math.max(0,v-1)][0]).normalize();m.addScaledVector(y,-m.dot(y)).normalize();const w=y.clone().cross(m);v&&(p+=g.distanceTo(d[v-1][0]));const b=e.length/3;for(let z=0;z<=h;z++){const k=2*Math.PI*z/h,S=m.clone().multiplyScalar(Math.cos(k)).addScaledVector(w,Math.sin(k)),M=d===c?[.083,.062,.015][v]??0:0,A=5*k+.48*Math.sin(2*k)+.22*v,P=.5+.5*Math.cos(A),_=x*(1+.095*Math.sin(3*k+.42*v))+M*P*P,L=S.clone();if(M){const C=M*P*Math.sin(A)*3/_;L.addScaledVector(m,-Math.sin(k)*C).addScaledVector(w,Math.cos(k)*C).addScaledVector(y,.23+.31*P).normalize()}if(s(g.clone().addScaledVector(S,_),L,-2+z/h,p*1.6),z&&v){const C=b+z,E=C-h-1;a.push(E-1,E,C,C,C-1,E-1)}}}}function f(d,h,m,p){const v=e.length/3,g=h.clone().sub(d).normalize(),x=g.clone().cross(n).normalize().applyAxisAngle(g,p);for(const y of[0,.5,1]){const w=d.clone().lerp(h,y);w.y+=.043*Math.sin(Math.PI*y);for(const b of[0,1]){const z=w.clone().addScaledVector(x,(b-.5)*m),k=z.clone().addScaledVector(g,.23).addScaledVector(x,(b-.5)*.49).normalize();s(z,k,b,y)}}for(const y of[v,v+2])a.push(y,y+1,y+2,y+1,y+3,y+2)}const c=[];for(const[d,h,m,p]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])c.push([new F(d,h,m),p]);l(c,20);for(let d=0;d<17;d++){const h=d/17,m=d*2.39996+.28*r(),p=new F(Math.cos(m),0,Math.sin(m)),v=p.clone().cross(n),g=c[4+Math.floor(h*4)][0].clone(),x=.56*Math.sqrt(1-h*h)+r()*.13,y=g.clone().addScaledVector(p,x*.32).addScaledVector(v,.14*r()-.07),w=p.clone().multiplyScalar(x).addScaledVector(v,.17*r()-.085);w.y=-.32+.98*h+.17*r(),y.y=Math.max(g.y+.055,w.y-.16);const b=y.clone().lerp(w,.58).addScaledVector(v,.11*r()-.055);b.y+=.09*r()-.045,l([[g,.023-.012*h],[y,.018-.008*h],[b,.011],[w,.004]],5);for(let k=0;k<4;k++){const S=k%2===0?1:-1,M=k<2?y:b,A=M.clone().lerp(w,.58).addScaledVector(v,S*(.13+.14*r()));A.y+=.22*r()-.054,l([[M,.009],[A,.0025]],3);const P=A.clone().addScaledVector(p,.26+.22*r()).addScaledVector(v,.14*S);P.y+=.36*r()-.09;const _=M.clone().lerp(A,.38),L=r()*Math.PI;f(_,P,.45+.26*r(),L),P.y+=.14,f(_,P,.44+.15*r(),L+1.45)}const z=w.clone().addScaledVector(p,.22);z.y+=.25,f(b,z,.48,m),f(b,z,.48,m+1.55)}const u=new Ae;for(const[d,h,m]of[["position",e,3],["normal",t,3],["uv",o,2]])u.setAttribute(d,new xe(h,m));return u.setIndex(a),u.computeBoundingSphere(),u}function F8(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const a=()=>(o=o*16807%2147483647)/2147483647;function n(r,s,l,f,c){t.strokeStyle="rgb(78,100,0)",t.lineWidth=c,t.beginPath(),t.moveTo(r,s),t.lineTo(l,f),t.stroke()}n(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,f=256+s*(89+115*a())*(.62+.38*Math.sin(r/18*Math.PI)),c=Math.max(51,l-62-95*a());n(252,l,f,c,2.4);for(let u=0;u<16;u++){const d=.14+.85*a(),h=252+(f-252)*d,m=l+(c-l)*d,p=(u%2?1:-1)*a()*1.34,v=Math.atan2(c-l,f-252)+p,g=19+25*a(),x=g*(.23+.14*a()),y=90+89*a()+37*d;t.save(),t.translate(h,m),t.rotate(v);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,x*w,g*.46,x*w,g,0),t.closePath(),t.fillStyle="rgb("+Math.round(y+w*24)+","+Math.round(128+w*85*Math.cos(v))+",255)",t.fill();t.restore()}}const i=new Mo(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const pp=new Ju().load("/bough.png");pp.premultiplyAlpha=!0;const mp={value:null};let Pu=!1;function R8(){Pu||(Pu=!0,da("/bark.webp",!0,e=>{e.wrapS=e.wrapT=Uo,e.anisotropy=4,mp.value=e,yi.uniforms.hasBark.value=!0}))}function vp(e){const t=[],o=[],a=[];function n(s,l,f,c,u){const d=t.length/3;for(const[h,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,.32+.8*l,f),o.push(h,m,c*.86,u);a.push(d,d+1,d+2,d,d+2,d+3)}function i(s,l,f,c){const u=t.length/3,d=l.clone().sub(s).normalize(),h=d.clone().cross(new F(1,0,0)).normalize(),m=d.clone().cross(h);for(let p=0;p<5;p++){const v=p*Math.PI*.4,g=h.clone().multiplyScalar(Math.cos(v)).addScaledVector(m,Math.sin(v));for(const[w,b]of[[s,f],[l,c]])t.push(...w.clone().addScaledVector(g,b).toArray()),o.push(g.x,g.z,-1,0);const x=u+p*2,y=u+(p+1)%5*2;a.push(x,y,y+1,x,y+1,x+1)}}if(e){i(new F(0,-1.23,0),new F(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new F(.01,-.86+s*.093,.012),new F(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,f=(s+.5)/15,c=.65*Math.sqrt(4*f*(1-f));n(Math.cos(l)*c,(f-.5)*1.27,Math.sin(l)*c,.458+.123*Math.sin(s*7.23),l)}n(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,f=(s+.5)/4,c=.44*Math.sqrt(4*f*(1-f));n(Math.cos(l)*c,(f-.5)*.88,Math.sin(l)*c,.89,-1-l)}n(0,0,0,.82,-1.39)}const r=new Ae;return r.setAttribute("position",new xe(t,3)),r.setAttribute("cluster",new xe(o,4)),r.setIndex(a),r.boundingSphere=new Qe(new F,1.42),r}const gp=`
float streetLight(vec3 center,vec3 p,vec3 n){
float code=floor(instanceColor.g);
if(code<1.)return 0.;
vec2 shift=(vec2(mod(code,64.),floor(code/64.))-32.)*.75;
vec3 ray=center+vec3(shift.x,6.99-1.143*instanceMatrix[1].y,shift.y)-p;
float d2=dot(ray,ray);
float angular=.34+.66*max(0.,dot(n,ray)*inversesqrt(.01+d2));
float cone=.19+.81*smoothstep(-1.6,3.,ray.y);
return angular*cone*(1.-smoothstep(196.,484.,d2))/(1.+.037*d2);
}
`;let xp;const $0={value:null},U8=Rs(()=>{xp=E8()}),j8=Rs(()=>{$0.value=F8()}),un=_e()?53:91,yi=new G({uniforms:{daylight:U,waveTime:Ve,...me,leaves:$0,bark:mp,hasBark:{value:!1}},side:Ze,alphaToCoverage:!0,vertexShader:`
uniform bool daylight;
uniform float waveTime;
    ${gp}
    ${we}
    ${be}
varying vec2 st;
varying vec3 tint;
varying vec3 illumination;
varying float detail;
void main(){
mat4 placement=modelMatrix*instanceMatrix;
vec3 center=placement[3].xyz;
detail=1.-smoothstep(${un-30}.,${un}.,distance(cameraPosition,center));
vec3 p=position;
st=uv;
bool wood=uv.x<0.;


if(wood){

if(detail<=.30){gl_Position=vec4(2.,2.,2.,1.);return;}
detail+=.30*clamp(position.y+.66,-.56,.56);
}
else detail+=detail*(1.-detail)*1.95*(fract(dot(position,vec3(19.3,37.7,11.1)))-.5);
float seed=instanceMatrix[0].x+instanceMatrix[2].x;
float spread=smoothstep(-.86,.34,p.y);
float genus=floor(instanceColor.b);
bool birch=genus==3.;
bool pine=genus==4.||genus==12.||genus==15.||genus==17.||genus==18.;
float branch=length(p.xz);
float reach=smoothstep(.15,.83,branch);
p.y+=reach*(.088*sin(seed+5.*p.z+3.*p.x)-(birch?.18:.025));
p.xz*=1.+reach*(.088*sin(seed*3.+4.*p.y)+(genus==7.?.138:0.));
if(genus==13.)p.y-=.37*reach*reach;
if(pine)p.xz*=.91-.63*p.y;
p.xz+=spread*vec2(.076*sin(3.*p.y+seed),.065*cos(4.*p.y+seed));
float gust=waveTime*1.52-dot(center.xz,vec2(.34,.23));
float wind=sin(gust)+.3*sin(2.94*gust+3.*p.y);
p.xz+=spread*vec2(.012,.006)*wind;
vec4 world=placement*vec4(p,1.);
if(!wood)world.y+=uv.y*.019*sin(gust*3.+dot(position.xz,vec2(8.,4.)));
vec3 n=normalize(mat3(placement)*normal);
float ndl=dot(n,sunVector);
float beam=daylight?exposureAt(world.xyz,vec3(0.,1.,0.),1.):0.;
float upper=smoothstep(-.48,.78,p.y);
vec3 view=normalize(cameraPosition-world.xyz);
if(wood){
float root=smoothstep(-1.15,-1.,p.y);
float sky=.44+.56*root;
float direct=max(ndl,0.)*beam*(.62+.38*upper);
tint=daylight?vec3(.269,.226,.188)*(.72+direct)*sky:vec3(.093,.086,.091)*sky;
float white=birch?1.-smoothstep(-.8,.4,p.y):0.;
tint=mix(tint,daylight?vec3(.71,.70,.645)*(.76+.5*direct)*sky:vec3(.21,.22,.26)*sky,white);

vec3 tangent=normalize(vec3(n.z,0.,-n.x)+vec3(.0001,0.,0.));
illumination=vec3(white,root,beam*dot(sunVector,tangent));
st.y*=.125*length(placement[1].xyz);
st.y+=fract(seed*.317);
st.x=-1.-(st.x+2.)*2.;
}else{
float occlusion=.54+.28*upper+.18*smoothstep(.22,.96,length(p.xz));
vec3 base=fract(instanceColor);
float scatter=pow(max(0.,dot(-view,sunVector)),4.);
float transmission=beam*scatter*(.54+.46*upper);
illumination=vec3(beam*max(ndl,0.),transmission,occlusion);
tint=daylight?base*vec3(.64,.74,.72):base*vec3(.31,.38,.68);
}
if(!daylight){
float pool=streetLight(center,world.xyz,n);
tint+=pool*(wood?vec3(.39,.245,.14):vec3(.53,.44,.092));
}
tint=airlight(cameraPosition-world.xyz,tint);
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform sampler2D leaves,bark;
uniform bool hasBark;
varying vec2 st;
varying vec3 tint;
varying vec3 illumination;
varying float detail;
void main(){
if(st.x<0.){

if(detail<=.47)discard;
float grain=sin(97.*st.x+2.3*sin(28.*st.x+st.y*6.)+.78*sin(st.y*14.));
float ridges=sin(192.*st.x+.71*grain+sin(st.y*16.));
float split=sin(63.*st.x+2.7*sin(11.*st.y+st.x*47.)+.53*sin(st.y*56.));
float marks=smoothstep(.77,1.,sin(st.y*173.+.52*split))*smoothstep(.26,.68,grain);
float fissures=.15*grain+.15*ridges+.14*split;
float surface=1.+mix(fissures,-.78*marks+.12*grain,illumination.x)*(1.-smoothstep(.004,.045,fwidth(st.x)));
if(hasBark){
vec3 b=texture2D(bark,vec2(-st.x,st.y)).rgb;
float l=dot(b,vec3(.299,.587,.114));
vec2 slope=b.rb-l;
float relief=dot(slope,vec2(illumination.z,.55));
float rough=clamp(.99+1.54*(l-.502)+.81*relief,.29,1.81);
surface*=mix(rough,1.,illumination.x*.84);
}
gl_FragColor=vec4(tint*surface,1.);
return;
}
vec4 m=texture2D(leaves,st);
float coverage=smoothstep(.085,.72,m.a)*detail;
#ifdef CUTOUT
if(coverage<.4)discard;
#else
if(coverage<.025)discard;
#endif
vec3 data=m.rgb/max(.03,m.a);
float direct=illumination.x;
float sky=illumination.z;
float variation=.49+.79*data.r;
vec3 surface=tint*(.94+.28*(data.g-.5))*variation;
surface+=vec3(.263,.339,.124)*(direct+.18*direct*data.g)*variation;
surface+=vec3(.28,.29,.04)*illumination.y*data.r;
gl_FragColor=vec4(mix(tint*.55,surface,data.b)*sky,coverage);
}`});function q8(e,t,o,a){const n=Math.min(t.count,un<60?64:128),i=new Fe(xp,yi,n);i.setColorAt(0,new tt),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Float32Array(n*3),s=new Float32Array(n),l=new Uint32Array(n),f=new Nt,c=new pe,u=new to;let d=0;const h=un+23,m=40,p=new F(1/0,0,0),v=new Uint32Array(t.count),g=new Uint32Array(n),x=[];let y=0;const w=t.instanceMatrix.array;let b,z,k;function S(_){const L=16*_;return(w[L+12]-b)**2+(w[L+13]-z)**2+(w[L+14]-k)**2}function M(_,L){return S(_)-S(L)}e.add(i);function A(_){if(!d||!_.layers.test(i.layers))return;u.setFromProjectionMatrix(c.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let L=0,C=!1;const E=un-(yi.alphaToCoverage?1.98:9.1);for(let j=0;j<d;j++){const N=g[j],J=N*16,Y=w[J+12]+o+608,q=w[J+13],ie=w[J+14]+a+608;if((Y-_.position.x)**2+(q-_.position.y)**2+(ie-_.position.z)**2>E*E)continue;const Rt=s[j],ot=2*w[J+5]+.1;f.min.set(Y-Rt,q-ot,ie-Rt),f.max.set(Y+Rt,q+ot,ie+Rt),u.intersectsBox(f)&&((L>=i.count||l[L]!==N)&&(l[L]=N,i.instanceMatrix.copyAt(L,t.instanceMatrix,N),i.instanceColor.setXYZ(L,r[3*j],r[3*j+1],r[3*j+2]),C=!0),L++)}i.count=L,i.visible=L>0,C&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function P(_){if(b=_.position.x-o-608,z=_.position.y,k=_.position.z-a-608,x.length=0,z<h+95&&Math.abs(b)<608+h&&Math.abs(k)<608+h){if(p.distanceToSquared(_.position)>=m*m){p.copy(_.position),y=0;for(let C=0;C<t.count;C++)S(C)<(h+m+1)**2&&(v[y++]=C)}for(let C=0;C<y;C++){const E=v[C];S(E)<h*h&&x.push(E)}x.length>n&&(x.sort(M),x.length=n)}if(d===x.length){let C=0;for(;C<x.length&&x[C]===g[C];)C++;if(C===x.length)return}const L=t.instanceColor;for(let C=0;C<d;C++){const E=g[C];L.setX(E,L.getX(E)-1)}g.set(x),d=x.length,i.visible=!1,i.count=0;for(let C=0;C<x.length;C++){const E=x[C],j=Math.floor(L.getZ(E)),N=j===4||j===12||j===15||j===17||j===18;s[C]=(N?2.5:1.65)*Math.hypot(w[E*16],w[E*16+2])+.1,r[3*C]=L.getX(E),r[3*C+1]=L.getY(E),r[3*C+2]=L.getZ(E),L.setX(E,r[3*C]+1)}L.needsUpdate=!0,d&&R8()}return{select:P,draw:A}}const fc=293,W8=vp(!0),V8=vp(!1),Aa=new G({uniforms:{daylight:U,waveTime:Ve,...me,bough:{value:pp}},alphaToCoverage:!0,vertexShader:`
attribute vec4 cluster;
uniform float waveTime;
    ${gp}
    ${we}
uniform bool daylight;
varying vec4 offset;
varying vec3 tint;
varying vec3 growth;
varying float wood,coverage;
varying vec2 turn;
    ${be}
void main(){
vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
float keep=instanceColor.r>1.?smoothstep(${un-30}.,${un}.,distance(cameraPosition,center)):1.;
float rangeToTree=distance(cameraPosition,center);
float coarse=smoothstep(181.,${fc}.,rangeToTree);
keep*=cluster.w<0.?coarse:1.-coarse;
keep*=1.-smoothstep(1240.,1600.,rangeToTree);
if(keep<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
coverage=keep;
vec3 anchor=position;
float genus=floor(instanceColor.b);
bool conifer=genus==4.||genus==12.||genus==15.||genus==17.||genus==18.;
float seed=instanceMatrix[0].x+instanceMatrix[2].x;
float spread=1.;
if(cluster.z>0.){
float phase=seed+3.1*position.z+5.3*position.x;
float reach=smoothstep(.03,.52,length(position.xz));
spread=1.+.21*sin(phase*3.+position.y*4.1);
anchor.xz*=1.+reach*(.19*sin(phase+4.*position.y)+(genus==7.?.15:0.));
anchor.y+=reach*(.15*cos(phase)-(genus==3.?.18:genus==13.?.30:.025));
anchor.xz+=smoothstep(-.86,.34,anchor.y)*vec2(.11*sin(seed+3.*anchor.y),.10*cos(seed+4.*anchor.y));
if(conifer)anchor.xz*=.96-.49*anchor.y;
}
vec4 world=modelMatrix*instanceMatrix*vec4(anchor,1.);
vec2 d=cameraPosition.xz-world.xz;
float nearWeight=1.-smoothstep(80.,290.,length(d));
if(cluster.z>0.&&nearWeight>0.){
float phase=dot(world.xz,vec2(.31,.18))-1.6*waveTime;
float gust=sin(phase)+.39*sin(phase*2.7+world.y);
world.xz+=nearWeight*vec2(.043,.024)*gust*(.77+.53*position.y);
}
vec4 camera=viewMatrix*world;
wood=step(cluster.z,0.);
if(wood>.5){
if(keep<.30){gl_Position=vec4(2.,2.,2.,1.);return;}
vec3 n=mat3(instanceMatrix)*vec3(cluster.x,0.,cluster.y);
float diffuse=max(0.,dot(normalize(n),sunVector));
tint=daylight ? vec3(.26,.205,.157)*(.68+.73*diffuse) : vec3(.055,.058,.068);
if(genus==3.) tint=mix(tint,daylight?vec3(.62,.61,.56):vec3(.21,.22,.26),1.-smoothstep(-.8,.4,position.y));
growth=vec3(0.);turn=vec2(1.,0.);
offset=vec4(0.);
coverage-=.30*clamp(position.y+.66,-.56,.56);
}else{
coverage+=keep*(1.-keep)*(.47*cluster.x+.31*cluster.y+.21*(fract(cluster.w*3.71)-.5));
float a=(cluster.w<0.?-1.-cluster.w:cluster.w)+instanceMatrix[0].z;
float c=cos(a),s=sin(a);
float radius=length(instanceMatrix[0].xyz);
turn=vec2(c,s);
offset=vec4(mat2(c,s,-s,c)*cluster.xy,cluster.xy);
float extent=cluster.z*(conifer?.95-.46*anchor.y:1.04);
camera.xy+=offset.xy*radius*extent*spread;
growth=mat3(instanceMatrix)*anchor/radius;
tint=fract(instanceColor)*(daylight?vec3(1.):vec3(.39,.50,.84));
}
if(daylight&&nearWeight>0.){
float sky=exposureAt(world.xyz,vec3(0.,1.,0.),1.);
tint*=mix(vec3(1.),vec3(.53,.61,.76),(1.-sky)*nearWeight);
}
if(!daylight&&nearWeight>0.){
vec3 face=wood>.5?normalize(mat3(instanceMatrix)*vec3(cluster.x,0.,cluster.y)):normalize(growth+vec3(.01,.06,0.));
float pool=streetLight(center,world.xyz,face);
tint+=nearWeight*pool*(wood>.5?vec3(.39,.245,.14):vec3(.44,.35,.08));
}
tint=airlight(cameraPosition-world.xyz,tint);
gl_Position=projectionMatrix*camera;
}`,fragmentShader:`
uniform sampler2D bough;
uniform bool daylight;
varying vec4 offset;
varying vec3 tint;
varying vec3 growth;
varying float wood,coverage;
varying vec2 turn;
void main(){


if(wood>.5){gl_FragColor=vec4(tint,step(.47,coverage));return;}
vec4 leaf=texture2D(bough,offset.zw*.5+.5);
vec3 decoded=leaf.rgb/max(leaf.a,.01);
float diffuse=decoded.b;
vec2 bump=mat2(turn.x,turn.y,-turn.y,turn.x)*(2.*decoded.rg-1.);
vec3 lobe=vec3(offset.xy,sqrt(max(.01,1.-dot(offset.xy,offset.xy))))*mat3(viewMatrix);
vec3 n=normalize(growth+.42*lobe+.89*vec3(bump,0.)*mat3(viewMatrix));
float light=max(0.,dot(n,${h0}));
float occlusion=clamp(.86+.28*growth.y,.57,1.);
vec3 lit=tint*((.74+light*.65)*occlusion)*(.32+diffuse*1.21);
if(daylight)lit+=vec3(.047,.031,.003)*light*diffuse*occlusion;
gl_FragColor=vec4(lit,smoothstep(.04,.77,leaf.a)*coverage);
}`});function yp(e){var t;Aa.userData.checked||(Aa.userData.checked=!0,!e.sceneSamples&&!((t=e.getContext().getContextAttributes())!=null&&t.antialias)&&(yi.alphaToCoverage=!1,yi.defines={CUTOUT:1},yi.needsUpdate=!0,Aa.alphaToCoverage=!1,Aa.transparent=!0,Aa.depthWrite=!1,Aa.needsUpdate=!0))}const B8=new fo(1,1).rotateX(-Math.PI/2),N8=new G({uniforms:{daylight:U,...me,foliage:$0,waveTime:Ve},transparent:!0,depthWrite:!1,vertexShader:`
varying vec2 delta;
varying float street;
varying vec3 origin;
varying vec2 crown;
void main(){
street=instanceColor.z;
crown=vec2(length(instanceMatrix[0].xyz),instanceMatrix[1].y);
origin=(modelMatrix*instanceMatrix*vec4(0.,-1.143,0.,1.)).xyz;
if(distance(cameraPosition,origin)>225.){
gl_Position=vec4(2.,2.,2.,1.);return;
}
delta=position.xz*vec2(crown.x*2.7+crown.y*.82,crown.x*2.5+crown.y*.62)-vec2(.41,.31)*crown.y;
vec3 p=origin+vec3(delta.x,.049+dot(delta,instanceColor.xy),delta.y);
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D foliage;
uniform float waveTime;
varying float street;
varying vec2 delta,crown;
varying vec3 origin;
 ${we}
void main(){
float farFade=1.-smoothstep(80.,225.,length(cameraPosition-origin));
if(farFade<=0.)discard;
float d=length(delta);
float shade=.68*(1.-smoothstep(.11,.66,d))+.15*exp(-d*.8);
if(daylight){
vec2 q=delta+vec2(.82,.616)*crown.y;
float t=clamp(dot(delta,vec2(-.8,-.6)),0.,crown.y);
float trunk=1.-smoothstep(.05,.17,length(delta+t*vec2(.8,.6)));
q+=vec2(.036,.024)*sin(dot(origin.xz,vec2(.34,.23))-waveTime*1.52);
vec2 st=q/crown.x;
float mottling=texture2D(foliage,st*.44+.5).a;
mottling+=texture2D(foliage,mat2(.31,-.27,.27,.31)*st+.5).a;
float leaves=(.38+.53*mottling)*(1.-smoothstep(.47,1.21,length(st)+.07*sin(q.x*5.)*sin(q.y*4.)));
shade=max(shade,(.29*leaves+.33*trunk)*exposureAt(origin+vec3(0.,1.,0.),vec3(0.,1.,0.),1.));
}


float pixel=max(.001,fwidth(d));
float outer=clamp(.53+.08*crown.x,.66,.97);
float rim=1.-smoothstep(outer-pixel,outer+pixel,d);
float collar=street*rim*(1.-smoothstep(55.,115.,length(cameraPosition-origin)));
vec3 color=vec3(.036,.054,.072);
if(collar>.001){
float ring=abs(fract(d*16.)-.5);
float holes=1.-smoothstep(.11,.23,ring);
holes*=smoothstep(.03,.07,abs(fract(atan(delta.y,delta.x)*2.54648)-.5));
holes=mix(holes,.28,smoothstep(.011,.068,pixel));
vec3 iron=vec3(.247,.255,.263)*(1.-.77*holes);
iron+=.11*smoothstep(outer-.045,outer-.023,d);
vec3 soil=vec3(.172,.127,.089);
float inside=max(.29,crown.x*.102);
vec3 grate=mix(soil,iron,smoothstep(inside-pixel,inside+pixel,d));
color=mix(color,grate*(daylight?1.:.45)*(1.-shade*.63),collar);
shade=max(shade,collar);
}
gl_FragColor=vec4(color,shade*farFade);
}`});function $8(e,t,o){const n=new F(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage($t),e.instanceColor=new Wt(new Float32Array(t.count*3),3).setUsage($t);let r=-1,s=-1;const l=L8(fc+1);return(f,c)=>{const u=f.position;if(l.refresh(f,c)||s!==e.instanceMatrix.version||u.distanceToSquared(n)>=1600){n.copy(u);const d=t.instanceMatrix,h=u.x-o.x,m=u.z-o.z;e.count=0;for(let p=0;p<t.count;p++){const v=p*16;(d.array[v+12]-h)**2+(d.array[v+13]-u.y)**2+(d.array[v+14]-m)**2>(fc+40+1)**2||l.outside(d.array[v+12]+o.x,d.array[v+13],d.array[v+14]+o.z)||(i[e.count]=p,e.instanceMatrix.copyAt(e.count++,d,p))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,s=e.instanceMatrix.version,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let d=0;d<e.count;d++)e.instanceColor.copyAt(d,t.instanceColor,i[d]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function O8(e,t,o,a,n,i,r){U8(),j8();const[s,l]=t.split("-").map(Number),f=(s-9327)*1216,c=(l-4742)*1216,u=new Mi,d=new tt,h=new Fe(V8,Aa,o.length/5),m=new Nt;for(let M=0;M<o.length;M+=5){const A=o[M],P=o[M+1],_=o[M+2],L=o[M+3],C=o[M+4],E=(A*17+P*5)%31/31,J=[4,12,15,17,18].includes(C)?[.119,.236,.192]:C===1||C===3||C===6?[.214,.307,.176]:[.202,.292,.179],Y=n[M/5]/255,q=.69+.31*Y,ie=.023*Math.sin(A*1.81+P*.45);u.position.set(A-608,H(f+A,c+P)+L*1.143,P-608),m.expandByPoint(u.position),u.scale.set(_,L,_),u.rotation.y=M,u.updateMatrix(),h.setMatrixAt(M/5,u.matrix),h.setColorAt(M/5,d.setRGB((J[0]+.06*E+ie)*q,i[M/5]+(J[1]+.027*E+ie*.6)*q,C+(J[2]-.018*E-ie*.58)*(.85+.15*Y)))}const p=new Fe(h.geometry,h.material,0),v=new Fe(W8,Aa,h.count),g=new Fe(B8,N8,0);g.count=h.count,g.instanceMatrix=h.instanceMatrix;for(let M=0;M<o.length;M+=5){const A=f+o[M],P=c+o[M+1];g.setColorAt(M/5,d.setRGB((H(A+2,P)-H(A-2,P))*.25,(H(A,P+2)-H(A,P-2))*.25,a[M/5]??0))}g.frustumCulled=!1;const x=new ho;x.add(v,g),h.boundingSphere=m.getBoundingSphere(new Qe),h.boundingSphere.radius+=32,v.boundingSphere=h.boundingSphere,v.onBeforeRender=h.onBeforeRender=yp,r==null||r(h);const y=new zc;y.add(x,h),m.translate(new F(f+608,0,c+608)),y.position.set(f+608,0,c+608),e.add(y);const w=u6(y,h),b=$8(v,h,y.position),z=D8(h,y.position,v,p);y.add(z.partial);let k;const S=q8(x,h,f,c);return y.update=M=>{const A=m.distanceToPoint(M.position);x.visible=A<fc+1,h.visible=A<1601,z.partial.visible=!1,h.visible&&M===k&&(!x.visible||M.userData.riding)&&z.update(M,x.visible),x.visible&&(S.draw(M),b(M,k===M||M.isGlazingCamera===!0),g.visible=A<245)},M=>{k=M,w.visible=M.position.distanceToSquared(y.position)<2150*2150,S.select(M)}}let wp=[];const he=1216,pr=(e,t)=>[(t/360*16384+8192-9327)*he,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*he],mr=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
pos=position;st=uv;
vec4 v=modelViewMatrix*vec4(position,1.);
eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*v;
}`,vr=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${be}
${we}
#ifdef STATION
${N6}
vec3 shopLight(vec3 c,vec2 at,float grit){
if(at.x<232.||at.x>278.||at.y<721.||at.y>736.)return c;
vec2 v=at-vec2(234.87806,727.2268);
float x=dot(v,vec2(.99878245,-.04933181));
float z=dot(v,vec2(.04933181,.99878245));
float side=smoothstep(-1.,1.,x)*(1.-smoothstep(39.,41.,x));
float d=max(.0,z);
float reach=side*exp(-d*.65)*smoothstep(-3.6,-2.5,z);
float pier=min(abs(x-22.47),abs(x-33.47));
c*=1.-.52*reach*exp(-1.7*pier);
if(!daylight){
float col=.72+.28*cos((x-.86)*3.785);
float pool=.73+.27*col-.42*exp(-1.37*pier);
c+=vec3(.39,.267,.147)*pool*reach*(.93+.26*grit);
}
return c;
}
#endif
vec4 atmosphere(vec3 c){
return vec4(airlight(eyeVector,c),1.);
}`,hn=W4(),G8=new G({uniforms:{daylight:U,facades:{value:hn},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+mr.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:vr+`
uniform sampler2D facades,grain;
${H3}
${qy}
uniform sampler2D horizon;
flat varying vec2 info;
flat varying vec3 face;
void main(){
if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
vec3 n=normalize(face);
vec3 col;
float variant=info.x;
float sunlight=max(0.,dot(n,sunVector));
if(daylight && sunlight>0.){

vec2 p=pos.xz+n.xz*1.35;
float shadowHeight=textureLod(horizon,p/1216.,0.).r*255.;
sunlight*=.07+.93*exposureAt(cameraPosition-eyeVector,n,smoothstep(-1.5,1.5,pos.y+2.-shadowHeight));
}
if(st.y<-.5){
float r=fract(variant*37.31);
col=mix(vec3(.115,.145,.20),vec3(.35,.38,.43),r);
if(r<.19)col=vec3(.115,.245,.238);
if(r>.93)col=vec3(.32,.175,.15);

vec2 axis=normalize(vec2(cos(variant*15.),sin(variant*15.)));
if(n.y>.5&&n.y<.999)axis=normalize(vec2(-n.z,n.x));
float u=dot(pos.xz,axis)*1.48;
float width=max(.004,fwidth(u));
float seam=abs(fract(u)-.5);
float band=1.-smoothstep(.032-width*.5,.032+width*.5,seam);
col*=1.-.33*(band-.064)*(1.-smoothstep(.12,.75,width));
col+=.014*sin(u*1.43)*(1.-smoothstep(.25,2.,width));
col+=.022*sin(pos.x*.31+pos.z*.61)*sin(pos.z*.37);
if(daylight){
vec3 skyFill=vec3(.64,.72,.83);
vec3 direct=vec3(1.04,.897,.746)*sunlight;
col=col*(skyFill+direct)+vec3(.068,.095,.123);
vec3 halfway=normalize(normalize(eyeVector)+sunVector);
float specular=max(0.,dot(n,halfway));
col+=vec3(.365,.305,.237)*sunlight*pow(specular,17.+45.*r);
}else{
col*=vec3(.68,.754,.861);
col+=vec3(.038,.054,.072)*pow(1.-abs(normalize(eyeVector).y),2.);
}
if(n.y<0.)col*=.32;
}else if(st.y<0.){
float stone=.24+.021*sin(dot(pos,vec3(13.71,17.1,7.23)));
if(st.y<-.25)stone=info.y-pos.y<-.79?.12:.35;
col=vec3(stone)*(daylight?vec3(.69,.75,.82)+.48*sunlight:vec3(.34,.41,.58));
}else{
vec2 grad=st*vec2(1.,.25);
vec4 a=elevation(st,variant,dFdx(grad),dFdy(grad));
float groundFloor=1.-smoothstep(0.,.9,st.y);
float ao=(1.-.32*groundFloor)*(.70+.30*smoothstep(0.,1.4,info.y-pos.y));
vec2 room=floor(vec2(st.x*4.,st.y));
float seed=fract(sin(dot(room,vec2(41.3,17.1))+variant*72.)*4375.);


float closeWall=1.-smoothstep(42.,105.,dist);
vec2 tangent=vec2(-n.z,n.x);
vec2 wall=vec2(dot(tangent,pos.xz),pos.y);
vec2 wx=dFdx(wall),wy=dFdy(wall);
vec2 footprint=fwidth(grad)*508.;
if(closeWall>0.){
if(max(footprint.x,footprint.y)<2.46)facadeDetail(a,st,int(variant),footprint);
float rough=textureGrad(grain,wall*.25,wx*.25,wy*.25).r-.5;
a.rgb*=1.+.14*rough*(1.-a.a)*closeWall;
float kind=floor(variant);
if(kind==1.||kind==3.||kind==8.){
float bay=abs(fract(st.x)-(kind==1.?.875:.375))*4.;
float contact=1.-smoothstep(.38,.57,bay);
float under=1.-smoothstep(.01,.24,mod(.15-st.y,1.));
ao*=1.-closeWall*contact*under*step(.91,st.y)*(.24+.23*sunlight);
}
}
if(daylight){
vec3 light=vec3(.62,.71,.83)+sunlight*vec3(.55,.45,.32);
if(a.a==0.){
col=a.rgb*light*ao;
}else{
vec3 view=normalize(eyeVector);
float cosine=dot(view,n);
float fresnel=pow(1.-clamp(cosine,0.,1.),4.);
vec3 ray=reflect(-view,n);
vec3 skyColor=horizonColor(ray)*.73;
vec3 reflection=skyColor;

if(closeWall<1.||a.a<=.01){
float edge=textureLod(horizon,(pos.xz+ray.xz*32.)/1216.,0.).r*255.;
float sky=smoothstep(-3.,8.,pos.y+32.*ray.y-edge);
reflection=mix(vec3(.13,.176,.21),skyColor,sky);
}
if(closeWall>0.&&a.a>.01){


float scale=28./max(.4,dot(eyeVector,n));
vec2 mirror=wall-scale*vec2(dot(tangent,eyeVector.xz),eyeVector.y);
vec2 filterScale=.328*(1.+scale)/vec2(23.,20.);
float skyline=textureLod(horizon,(pos.xz+28.*ray.xz/max(.22,cosine))/1216.,0.).r*255.;
float above=smoothstep(-1.,2.,mirror.y-skyline);
vec3 environment=skyColor;
if(above<1.){
vec2 uv=fract(mirror/vec2(23.,20.))*.328+vec2(.336,.669);
vec3 opposite=textureGrad(facades,uv,wx*filterScale,wy*filterScale).rgb;
environment=mix(opposite*vec3(.70,.78,.85),skyColor,above);
}
reflection=mix(reflection,environment,closeWall);
a.rgb*=1.-.26*closeWall*a.a;
}
col=mix(a.rgb*light,a.rgb*(.64+.24*seed)+reflection*(.31+.35*fresnel),a.a)*ao;
}
}else{
float sky=.52+.26*dot(n,vec3(.65,0.,-.7))+.13*fract(variant*3.);
col=a.rgb*vec3(.68,.81,1.1)*sky*ao;
vec3 warmth=mix(vec3(1.,.55,.238),vec3(1.,.84,.63),fract(seed*7.6));
float lit=smoothstep(.43,.58,seed);
float far=smoothstep(100.,520.,dist);
col+=warmth*a.a*mix(lit*(.31+a.r*1.52),.61,far);
col+=vec3(.165,.092,.046)*groundFloor*(.5+.5*cos(st.x*6.28));
}

float depth=info.y-pos.y,aa=max(.008,fwidth(depth));
float rim=1.-smoothstep(.23-aa,.23+aa,depth);
float shade=1.-smoothstep(.18-aa,.18+aa,abs(depth-.38));
col=mix(col*(1.-.32*shade),daylight?vec3(.38,.39,.395)*(.76+sunlight):vec3(.14,.16,.21),rim*(1.-smoothstep(.32,1.2,aa)));
}
gl_FragColor=atmosphere(col);
}`});function _u(e,t){const o=B0(he*8,Si,!0),a=vv(e,t),n=o.getAttribute("position");return X8(o,n,a,he*8),{geo:o,trim:t6(o,a,Si,he*8)}}const bp=(()=>{const e=new Uint8Array(65536);let t=317;for(let a=0;a<e.length;a++)t=t*16807%2147483647,e[a]=t>>>23;const o=new po(e,256,256,Ri);return o.wrapS=o.wrapT=Uo,o.generateMipmaps=!0,o.magFilter=wt,o.minFilter=kn,o.needsUpdate=!0,{value:o}})();function Mp([e,t,o,a]){return new Qe(new F(e,t,o),a)}function H8(e,t,o,a,n){const i=new Mc(t,6),r=new Ae;r.setAttribute("position",new Re(i,3,0)),r.setIndex(new de(o,1)),r.boundingSphere=Mp(a),r.setAttribute("lane",new Re(i,3,3));const s=new G({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:Ze,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+mr.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:vr+`
varying float halfWidth;
uniform sampler2D base;
uniform sampler2D grain;
 ${E0}
 ${A0}
 ${Th}
float band(float offset, float radius, float footprint){
float w=max(.001,footprint);
return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
}
void main(){
if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${n3(e.key,!0)}
vec3 light=texture2D(base,vec2(pos.x,1216.-pos.z)/1216.).rgb;


if(halfWidth<0.) light=survey(light,vec2(pos.x,1216.-pos.z)/1216.,1.);
float x=abs(st.x),edge=halfWidth-x;
vec2 aa=fwidth(st);
vec2 laneDx=dFdx(st),laneDy=dFdy(st);
vec2 mapDx=dFdx(pos.xz),mapDy=dFdy(pos.xz);
float grit=texture2D(grain,pos.xz/16.).r-.5;
float patches=texture2D(grain,pos.xz/240.).r-.5;
float wear=texture2D(grain,pos.xz/56.).r-.5;
float chips=texture2D(grain,pos.xz/4.5).r-.5;
float surface=grit*.085+patches*.047+wear*.04+chips*.128;
float polish=max(0.,dot(normalize(eyeVector),reflect(-sunVector,vec3(0.,1.,0.))));
float lowSun=daylight?pow(polish,24.):0.;
vec2 ripple=vec2(grit,chips)*.066;
float gloss=.21;
vec3 c;
if(halfWidth< -20. && halfWidth> -45.){
if(dist>158.)discard;
float coverage=band(fract(st.x+.5)-.5,.245,aa.x);
bool yellow=false;
#ifdef STATION
if(halfWidth<=-39.){
yellow=halfWidth==-41.||halfWidth==-42.;
coverage=band(st.x,st.y,aa.x);
if(halfWidth==-41.){
vec2 grid=mat2(.7071,.7071,-.7071,.7071)*st;
vec2 d=fract(grid/1.26+.5)*1.26-.63;
float w=.7071*(aa.x+aa.y);
coverage=max(band(d.x,.073,w),band(d.y,.073,w));
}
if(halfWidth==-43.){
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
vec3 mineral=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
float craters=smoothstep(.12,.31,-mineral.x-chips*.107-grit*.107);
float fade=1.-smoothstep(80.,158.,dist);
float pigment=clamp(.895+grit*.17+chips*.19+wear*.28-craters*.8,.075,1.);
vec3 binder=yellow?vec3(.895,.685,.282):vec3(.852,.844,.793);
vec3 road=daylight?light*.75+vec3(.059,.057,.055):vec3(.116,.134,.159)+light*vec3(.43,.39,.33);
float bead=daylight?.93+.12*lowSun:.28+.69*light.r;
ripple=mineral.yz*.82;
gloss=.74;
c=mix(road,binder*bead,coverage*fade*pigment)*(1.+mineral.x*.65+surface*.6);
}else if(halfWidth<0. && halfWidth> -45.){

float u=x+halfWidth;
vec2 slope;
vec2 unit=vec2(.565,.62);
vec2 start=vec2(st.x-sign(st.x)*(.245-halfWidth),st.y);
float det=laneDx.x*laneDy.y-laneDy.x*laneDx.y;
vec2 along=mapDy*laneDx.x-mapDx*laneDy.x;
along*=sign(det)/max(length(along),.0000001);
vec2 normal=vec2(-along.y,along.x);
vec2 key=vec2(dot(normal,sunVector.xz),dot(along,sunVector.xz));
c=flagstone(start/unit,laneDx/unit,laneDy/unit,light*.969,key,slope);
ripple=normal*slope.x+along*slope.y;
float curb=band(u-.12,.12,aa.x);
float course=band((fract(st.y/1.26)-.5)*1.26,.009,aa.y);
float side=band(u-.035,.035,aa.x);
float highlight=band(u-.085,.012,aa.x);
vec3 granite=light*(1.12-.33*course-.42*side+.26*highlight)+surface*.76;
c=mix(c,granite,curb);
c*=1.-.39*band(u-.237,.016,aa.x);
c=mix(c,light,smoothstep(1.65,1.95,u));
}else if(halfWidth<2.){

bool tram=halfWidth<1.;
float gauge=tram?.5:.762;
float sleeper=band((fract(st.y/.62)-.5)*.62,.105,aa.y);
c=light*.44+vec3(.17,.17,.18)*(daylight?1.:.48)+surface;
if(tram){


float u=x-gauge;

if(halfWidth< -44. && (abs(u+.013)>.105||dist>158.))discard;
vec3 mixStone=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
float joint=band((fract(st.y/4.5)-.5)*4.5,.012,aa.y);
c*=1.+mixStone.x*1.17-.27*joint-.29*band(u,.154,aa.x);
float scale=daylight?1.:.53;
c=mix(c,vec3(.103,.082,.062)*scale,.85*band(u+.013,.105,aa.x));
c*=1.-.74*band(u+.024,.022,aa.x);
vec3 steel=mix(vec3(.39,.412,.448),vec3(.825,.858,.877),.59+.37*lowSun+.26*wear);
gloss=mix(.19,1.,band(u-.034,.034,aa.x));
ripple=mix(mixStone.yz,ripple*.16,gloss);
c+=scale*(steel*band(u-.034,.034,aa.x)+vec3(.285,.266,.241)*band(u+.065,.013,aa.x));
c+=vec3(.245)*band(u-.013,.008,aa.x)*scale;
}else{
float scale=daylight?1.:.47;
float y=(fract(st.y/.62)-.5)*.62;
float u=x-gauge;

float stone=texture2D(grain,(pos.xz+vec2(.032,.026))/16.).r-.5;
float speck=clamp(.24*(grit-stone)+.28*chips+.11*wear,-.23,.23);
c=light*.28+vec3(.225,.216,.204)*scale+scale*(speck+patches*.085);
c*=1.-.22*band(y+.032,.163,aa.y)*band(x,1.31,aa.x);
float tie=sleeper*band(x,1.29,aa.x);
vec3 concrete=(vec3(.415,.39,.353)+patches*.14+wear*.094+grit*.067)*scale;
c=mix(c,concrete,tie);
c+=.102*scale*band(y-.094,.012,aa.y)*tie;
c*=1.-.38*band(u,.255,aa.x);
float chair=band(u,.184,aa.x)*band(y,.106,aa.y);
c=mix(c,vec3(.184,.117,.088)*scale,chair);
float clip=band(abs(u)-.117,.027,aa.x)*band(y,.058,aa.y);
c+=vec3(.217,.179,.149)*clip*scale;
c*=1.-.72*band(u+.036,.09,aa.x);
c+=vec3(.23,.144,.086)*band(u,.071,aa.x)*scale;
c+=vec3(.54,.6,.678)*band(u,.037,aa.x)*(scale+.34*lowSun);
#ifdef STATION


vec2 rail=vec2(pos.x-.054*pos.z,pos.z+.054*pos.x);
if(rail.x>26.&&rail.x<175.&&rail.y>103.&&rail.y<332.){
float head=rail.x<87.?174.43:rail.x<151.?304.02:rail.x<167.?128.65:116.68;
float t=rail.y-head;
float contact=exp(-4.3*max(0.,abs(u)-.096)-2.4*max(0.,abs(t-2.25)-2.15));
float beam=exp(-.85*abs(t-.57)-1.2*max(0.,x-1.1));
c*=1.-.56*contact-.218*beam;
if(rail.x<87.){
float covered=smoothstep(-5.,2.,t);
float lamp=.5+.5*cos((t-1.1)*1.04);
c=mix(c,c*(daylight?.55:.76)+vec3(.133,.102,.069)*(.48+.52*lamp),covered);
}
}
#endif
}
}else{
float rut=abs(x-halfWidth*.5);
c=vec3(.116,.134,.159)+light*vec3(.43,.39,.33);
if(daylight)c=light*.75+vec3(.059,.057,.055);

vec3 mineral=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
float micro=1.-smoothstep(48.,140.,dist);
float glint=dot(mineral.yz,sunVector.xz);
c*=1.+micro*(mineral.x*1.67+glint*(daylight?.69:.36));
c+=surface*(1.-.63*micro);
ripple=mineral.yz;
float track=1.-smoothstep(.07,.37,abs(rut-.78)+wear*.12);
gloss=.21+.44*track;
c*=1.-.094*track;
vec3 face=normalize(vec3(mineral.y,1.,mineral.z));
float sparkle=pow(max(0.,dot(normalize(eyeVector),reflect(-sunVector,face))),26.);
c+=vec3(.24,.23,.197)*mix(lowSun,daylight?sparkle:0.,micro)*(.28+track*.44+grit*.18);

float repair=band(x-halfWidth*.38+.039*wear,.022,aa.x);
float resurfaced=1.-smoothstep(.73,.79,abs(x-halfWidth*.38));
float section=1.-smoothstep(1.3,1.34,abs(fract(st.y/21.7)*21.7-8.));
c*=1.-.28*repair*(.42+.5*patches)-resurfaced*section*.097;
float gutter=1.-smoothstep(.075,.32,edge);
c+=gutter*vec3(.074,.068,.056)*(1.+wear*.86);


float span=39.7+halfWidth*.78;
float sectionID=floor((st.y+3.1)/span);
float hand=1.-2.*mod(sectionID+floor(halfWidth),2.);
vec2 lid=vec2(st.x-hand*halfWidth*.68,mod(st.y+3.1,span)-span*.5);
float cover=length(lid);
float cap=band(cover,.312,max(aa.x,aa.y));
c=mix(c,c*.54+.028,cap*(1.-smoothstep(.08,.27,aa.y)));
float lidAA=max(aa.x,aa.y);
float groove=band(cover-.259,.011,lidAA);
vec2 diamond=fract(mat2(.707,.707,-.707,.707)*lid*19.)-.5;
float tread=band(min(abs(diamond.x),abs(diamond.y)),.087,lidAA*19.);
float keyhole=length(vec2(abs(lid.x)-.193,lid.y));
float metal=band(cover-.284,.015,lidAA)-.89*groove+.42*tread*cap;
c+=vec3(.148,.139,.118)*metal*(1.-smoothstep(.03,.16,lidAA));
c*=1.-.82*band(keyhole,.023,lidAA);
if(edge<.4 && halfWidth>=3.5 && halfWidth<=6.){
float longitudinal=mod(st.y+sign(st.x)*7.24,28.6)-14.3;
float drain=band(edge-.17,.13,aa.x)*band(longitudinal,.272,aa.y);
float slot=band(edge-.17,.099,aa.x)*band((fract(longitudinal/.052)-.5)*.052,.014,aa.y);
float seam=band(edge-.17,.011,aa.x);
c=mix(c,c*(.6-.42*slot*(1.-seam))+.02,drain*micro);
}
float line=band(x,.063,aa.x);
float stripe=band((fract(st.y/7.5)-.5)*7.5,1.55,aa.y)*line*step(4.,halfWidth);
float margin=band(edge-.36,.053,aa.x)*step(3.,halfWidth);
float paint=clamp(.79+wear*.35+grit*.28+min(0.,mineral.x*1.92),0.,1.);
#ifdef STATION
if((pos.x>45.&&pos.x<318.&&abs(pos.z+.046*pos.x-438.)<19.)||
(pos.x>236.&&pos.x<266.&&pos.z>396.&&pos.z<416.)||
(pos.x>319.&&pos.x<345.&&pos.z>305.&&pos.z<391.))paint=0.;
#endif
c+=vec3(.51,.49,.43)*max(margin*.68,stripe)*paint;
c*=.62+.38*smoothstep(.0,.32,edge);
}
c=mix(c,light,smoothstep(165.,460.,dist));
#ifdef STATION
c=shopLight(arcadeLight(c,pos.xz,grit),pos.xz,grit);
#endif
float exposure=daylight?exposureAt(cameraPosition-eyeVector,vec3(0.,1.,0.),1.):0.;
if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
if(coachCount>0)c=roadResponse(c,eyeVector,ripple,gloss,exposure);
gl_FragColor=atmosphere(c);
}`}),l=new re(r,s);l.renderOrder=1,l.position.copy(e.ground.position),e.group.add(l),Ui(l,n,void 0,!0),e.street=l}function X8(e,t,o,a){let n=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),n=Math.min(n,s),i=Math.max(i,s)}e.boundingSphere=new Qe(new F(a/2,(n+i)/2,a/2),Math.hypot(a,a,i-n)/2+.001)}function R1(e,t,o){const{key:a,x:n,y:i,group:r}=e;if(e.tex=o,t.marketLight){const l=new po(t.marketLight,1280,512,Qu);l.generateMipmaps=!0,l.minFilter=kn,l.magFilter=wt,l.needsUpdate=!0,e.marketLight=l}e.sun=new eo(t.sun),e.sun.anisotropy=4,e.sun.needsUpdate=!0,o.anisotropy=4;const s=new re(s6(t.terrain),new G({defines:a==="9327-4742"?{STATION:1}:a==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+mr.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:U,grain:bp,...D0,...Ea,waveTime:Ve,...en,...pi,...bl,...me,marketLight:{value:e.marketLight??null},...m5(),base:{value:U.value?e.sun:o}},fragmentShader:vr+`
uniform sampler2D base;
uniform sampler2D grain;
 ${E0}
 ${A0}
 ${B4}
 ${Th}
#ifdef STATION
uniform sampler2D marketLight;
#endif
varying vec3 terrainNormal;
void main(){
vec3 c=texture2D(base,st).rgb;
float soil=texture2D(grain,pos.xz/32.).r-.5;
float field=texture2D(grain,pos.xz/608.).r-.5;
float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${n3(a)}


float park=smoothstep(.027,.083,c.g-c.r)*(1.-smoothstep(.0,.04,c.b-c.g));
c=survey(c,st,1.-water);
vec2 p=pos.xz;
vec2 dx=dFdx(p),dy=dFdy(p);
#ifndef AERIAL_ATLAS
if(dist<150.&&water<.01){
float green=max(park,smoothstep(.012,.065,c.g-max(c.r,c.b)));
float grit=textureGrad(grain,p/6.,dx/6.,dy/6.).r-.5;
vec2 cut=vec2(12.,4.);
float blades=textureGrad(grain,p/cut,dx/cut,dy/cut).r-.5;
float tufts=textureGrad(grain,p/72.,dx/72.,dy/72.).r-.5;
float edge=1.-smoothstep(50.,150.,dist);
float cover=smoothstep(.0,.88,green+.35*soil+.15*tufts);
vec3 moss=mix(vec3(.76,.87,.61),vec3(1.11,1.05,.95),.58+tufts);
c*=mix(vec3(1.),moss,cover*edge);
c*=1.+edge*(grit*.27+cover*(.18*soil+.39*blades+.12*tufts));
}
#endif
float relief=dot(normalize(terrainNormal),sunVector)-sunVector.y;
if(daylight)c*=vec3(.91,.922,.932)*clamp(1.+relief*1.14,.58,1.26);
else c*=clamp(1.+relief*.46,.74,1.16);
c+=soil*.066+field*.035;
c=harbor(eyeVector,grain,c,water);
#ifdef PORT_APRON


vec2 hall=mat2(.883,-.469,.469,.883)*(pos.xz-vec2(1075.,298.))-vec2(10.4,0.);
float lateral=abs(hall.x);
float lobby=max(lateral-17.,abs(hall.y+72.)-12.);
float wings=max(lateral-50.,max(hall.y-53.-.35*lateral,1.+lateral*.69-hall.y));
float pavement=min(lobby,wings);
if(pavement<5.&&water<.01){
vec2 course=hall/(lobby<wings?vec2(.8,.4):vec2(4.,6.));
vec2 pixel=max(fwidth(course),vec2(.0001));
vec2 gap=smoothstep(.486-.5*pixel,.486+.5*pixel,abs(fract(course)-.5));
float joints=max(gap.x,gap.y)*(1.-smoothstep(.15,.85,max(pixel.x,pixel.y)));
float fleck=textureGrad(grain,p/5.,dx/5.,dy/5.).r-.5;
float shade=1.-smoothstep(-6.,4.,pavement);
vec3 tint=daylight?vec3(.46,.463,.47):vec3(.115,.145,.20);
tint*=1.+.23*fleck+.14*soil-.23*joints-.34*shade;
if(lobby<wings){
float glow=exp(-abs(hall.y+66.)*.18)*(.73-.26*cos(hall.x*1.0134));
tint+=daylight?vec3(.045):vec3(.45,.32,.18)*glow;
}
c=mix(c,tint,1.-smoothstep(.3,5.,pavement));
}
#endif
#ifdef STATION
c=shopLight(arcadeLight(c,pos.xz,soil),pos.xz,soil);

vec2 mp=pos.xz-vec2(825.,749.);
mp.y+=mp.x*.046;
float apron=min(max(abs(mp.x)-75.,abs(mp.y+2.)-18.),max(abs(mp.x-48.)-41.,abs(mp.y-21.)-23.));
if(apron<0. && water<.01){
vec2 st=mp*vec2(4.5,6.6);
vec2 fw=max(fwidth(st),vec2(.001));
st.x+=mod(floor(st.y),2.)*.5;
vec2 line=smoothstep(.467-fw*.5,.467+fw*.5,abs(fract(st)-.5));
float stoneColor=textureLod(grain,(floor(st)+.5)/256.,0.).r-.5;
float fade=1.-smoothstep(.21,.98,max(fw.x,fw.y));
vec3 setts=daylight?vec3(.612,.58,.539):vec3(.164,.177,.212);
if(!daylight){
float wash=exp(-abs(mp.y+18.)*.108)*(.68+.32*cos(mp.x*.32));
float lamp=exp(-.094*length(mp-vec2(-34.,28.)))+exp(-.131*length(mp-vec2(31.,-8.)));
setts+=vec3(.417,.258,.115)*(wash+.72*lamp);
}
setts*=1.+soil*.33+field*.18+(textureGrad(grain,p/6.,dx/6.,dy/6.).r-.5)*.17+fade*(stoneColor*.28-.31*max(line.x,line.y));
if(daylight){
vec2 size=vec2(160.,64.);
vec2 shade=textureGrad(marketLight,(p-vec2(750.,726.))/size,dx/size,dy/size).rg;
setts*=1.-shade.r;
setts+=shade.g*vec3(.118,.038,-.014)*(1.-shade.r);
}
c=mix(c,setts,1.-smoothstep(-4.3,0.,apron));
}
#ifndef AERIAL_ATLAS

vec2 square=mat2(.9985,.054,-.054,.9985)*(pos.xz-vec2(274.,350.));
float edge=max(abs(square.x)-54.,abs(square.y)-67.);
if(edge<0.&&dist<245.){
vec2 stone=square*vec2(3.84,5.86);
vec2 fw=max(fwidth(stone),vec2(.002));
stone.x+=mod(floor(stone.y),2.)*.5;
vec2 border=abs(fract(stone)-.5);
vec2 joint=smoothstep(.475-fw*.5,.475+fw*.5,border);
float shade=textureLod(grain,(floor(stone)+.5)/256.,0.).r-.5;
float focus=1.-smoothstep(.16,.88,max(fw.x,fw.y));
float setts=(1.-.26*max(joint.x,joint.y)+shade*.25);
float lane=1.-smoothstep(.15,.24,abs(mod(square.x,10.)-5.));
vec3 tint=daylight?vec3(.555,.537,.501):vec3(.13,.144,.172);
vec3 paving=mix(c,tint,daylight?.53:.23);
paving*=mix(1.,setts,focus)+soil*.19+.095*lane;
c=mix(c,paving,(1.-smoothstep(-6.,0.,edge))*(1.-smoothstep(86.,245.,dist)));
}


mat2 eastFrame=mat2(.99855,.05386,-.05386,.99855);
vec2 walk=eastFrame*(p-vec2(194.27,361.61));
float kerb=8.81-2.85*smoothstep(-9.,-5.,walk.y)-1.75*smoothstep(16.,19.,walk.y);
float limit=max(max(walk.x-kerb,-walk.x-5.3),abs(walk.y+11.)-30.5);
if(limit<1.&&dist<210.){
float base=walk.y< -22.1? .20:walk.y< -4.55? -2.65:walk.y<4.6?.51:walk.y<7.15?.48:2.06;
float gap=max(0.,walk.x-base);
float stepEdge=length(max(abs(walk-vec2(.91,0.))-vec2(1.22,1.1),vec2(0.)));
float contact=.29*exp(-gap*1.67)+.43*exp(-stepEdge*4.8);
vec3 tint=daylight?vec3(.554,.527,.495):vec3(.121,.142,.185);
vec2 slope;
mat2 tiles=eastFrame/.603;
vec3 slab=flagstone(walk/.603,tiles*dx,tiles*dy,tint,sunVector.xz,slope);
float strip=abs(walk.x-kerb+.26);
slab*=1.+.117*(1.-smoothstep(.064,.12,strip))+.105*soil;
if(!daylight){
float bay=clamp(walk.y,-20.,-6.);
vec3 toHall=vec3(-2.51-walk.x,5.9,bay-walk.y);
vec3 toDoor=vec3(1.25-walk.x,2.52,-walk.y);
vec3 ray=normalize(vec3(eastFrame*eyeVector.xz,eyeVector.y).xzy);
vec3 n=normalize(vec3(slope.x,1.,slope.y));
float door=exp(-.51*length(toDoor.xz))*(.34+.85*pow(max(0.,dot(n,normalize(ray+normalize(toDoor)))),26.));
float light=exp(-.25*length(toHall.xz))*(.26+.43*pow(max(0.,dot(n,normalize(ray+normalize(toHall)))),32.));
slab+=vec3(.91,.527,.236)*(door+light);
}
c=mix(c,slab*(1.-contact),(1.-smoothstep(-.4,.95,limit))*(1.-smoothstep(102.,210.,dist)));
}


vec2 booth=mat2(.99833,.05783,-.05783,.99833)*(p-vec2(219.56,399.54));
float canopyEdge=max(abs(booth.x),abs(booth.y));
if(canopyEdge<7. && dist<180.){
vec2 grill=mat2(.7071,.7071,-.7071,.7071)*booth;
float gap=length(max(abs(grill)-vec2(1.32,1.10),vec2(0.)));
float foot=length(max(abs(abs(booth)-3.84)-.126,vec2(0.)));
float barrel=max(0.,length(booth-vec2(3.172,3.657))-.273);
float shadow=.48*exp(-5.*gap)+.65*exp(-8.*min(foot,barrel));
float spill=length(vec2(max(0.,abs(grill.x)-1.12),grill.y-1.6));
vec3 tint=daylight?vec3(.542,.524,.479):vec3(.137,.153,.18)+vec3(.511,.325,.174)*exp(-.51*spill);
vec2 slope;
mat2 pavement=mat2(.99833,.05783,-.05783,.99833)/.59;
vec3 slab=flagstone(booth/.59,pavement*dx,pavement*dy,tint,sunVector.xz,slope);
vec2 drain=abs(abs(booth)-vec2(3.85,3.85));
float grate=step(min(drain.x,drain.y),.075)*step(canopyEdge,3.85);
slab*=1.-grate*.56;
c=mix(c,slab*(1.-shadow),(1.-smoothstep(4.05,6.6,canopyEdge))*(1.-smoothstep(114.,180.,dist)));
}
#endif
vec2 q=pos.xz-vec2(140.5,395.5);
q=mat2(.9985,.054,-.054,.9985)*q;
vec2 qdx=dFdx(q),qdy=dFdy(q);
if(q.x> -99. && q.x<66. && q.y> -22. && q.y<22.){
float pattern=smoothstep(.03,.16,abs(fract(q.x*.094)-.5));
float spill=exp(-abs(q.y-2.)*.16)*(.4+.16*cos(q.x*.34))*(1.-smoothstep(41.,60.,abs(q.x)));
vec3 paving=daylight?vec3(.564,.538,.502):vec3(.115,.139,.184)+vec3(.49,.26,.097)*spill;
paving*=.94+.06*pattern+.085*soil;
vec2 canopy=vec2(min(abs(q.x)-10.5,abs(abs(q.x)-29.5)-5.),abs(q.y-1.8)-mix(2.41,3.28,step(15.,q.x)));
paving*=.57+.43*smoothstep(-.4,1.3,max(canopy.x,canopy.y));
if(!daylight){
float light=exp(-.47*max(0.,canopy.x)-.27*abs(q.y-4.));
light+=.8*exp(-abs(abs(q.x)-34.5)*.33-.56*max(0.,canopy.y));
float streak=pow(.5+.5*cos(q.x*2.91+soil*.32),3.);
paving+=vec3(.48,.263,.102)*light*(.72+.35*streak+soil*.32);
}
#ifndef AERIAL_ATLAS
   ${ox}
#endif
float fade=1.-smoothstep(0.,2.8,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
c=mix(c,paving,fade);
}
#endif
float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
#ifndef AERIAL_ATLAS
if(coachCount>0)c=roadResponse(c,eyeVector,vec2(soil,field)*.045,.14,exposure);
#endif
gl_FragColor=atmosphere(c);
}`}));Ui(s,t.terrain.boxes),s.position.set(n*he,0,i*he),s.renderOrder=.5,s.userData.high=t.terrain.high,e.ground=s,r.add(s),t.road.length&&H8(e,t.road,t.roadIndex,t.roadBounds,t.roadBoxes)}function El(e,t){const o=new po(t.horizon,608,608,Ri);return o.minFilter=o.magFilter=wt,o.needsUpdate=!0,e.shadow=o,o}function U1(e,t,o){e.updateGrove=O8(e.group,e.key,t.grove,t.streetMask,t.irradiance,t.lightCells,o)}function Y8(e,t,o,a){const{key:n,x:i,y:r}=t;t.range<1600&&(Ua(),lg());const{tracks:s,grove:l,lamps:f}=o;s&&(wp=s),o.poles&&(dc??(dc=o.poles));const c=t.group??(t.group=new ho);e.add(c),O3(n,i,r,f),x3(t,o.walks,o.people),sp(t,o.rails,o.railway,o.graph),o8(t,o.wires),t.grove=l,t.posts=o.posts,l.length&&!t.updateGrove&&U1(t,o),t.ground||R1(t,o,a);const u=t.ground;if(u.material.uniforms.base.value=U.value?t.sun:a,c6(c,u,t.grid),t.updateLawn??(t.updateLawn=C1(t,o.lawn)),!o.horizon)return;const d=t.shadow??El(t,o);t.heights=o.heights,o.parts.length&&(t.city||Dl(t,o.parts,d,hn),J6(t),o.landmarks&&(M3(o.landmarks,u.material.uniforms.aerial),s&&!t.concourse&&E1(t,s,o.station,o.extras))),t.buildings||j1(t,o,d)}function j1(e,t,o){var d;const{xyz:a,uv:n,styles:i,vents:r}=t,{group:s,ground:l}=e;if(!(a!=null&&a.length))return;const f=new Ae;f.boundingSphere=Mp(t.buildingBounds),f.setIndex(new de(t.buildingIndex,1)),f.setAttribute("position",new de(a,3)),f.setAttribute("uv",new de(n,2)),f.setAttribute("style",new de(i,2)),f.setAttribute("normal",new de(t.normals,3,!0));const c=G8.clone();Object.assign(c.uniforms,me),c.uniforms.daylight=U,c.uniforms.facades.value=hn,c.uniforms.grain=bp,c.uniforms.horizon.value=o;const u=new re(f,c);if(u.position.copy(l.position),u.renderOrder=.25,s.add(u),Ui(u,t.buildingBoxes,void 0,!0),e.buildings=u,(d=t.decks)!=null&&d.length&&(e.updateDecks=Ny(e,t.decks)),u.layers.enable(1),r.length){const h=new Fe(O0,zp,r.length),m=new Mi;r.forEach(([p,v,g],x)=>{m.position.set(p,v+.75,g),m.scale.set(x%3?1.18:2.55,1.8,x%2?1.4:2.2),m.updateMatrix(),h.setMatrixAt(x,m.matrix)}),h.position.copy(u.position),s.add(h),e.roofs=h,h.layers.enable(1)}}const O0=new bo,zp=Sh({vertexColors:!0}),kp=[];for(let e=0;e<24;e++){const t=O0.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);kp.push(o,o*1.1,o*1.28)}O0.setAttribute("color",new xe(kp,3));const ft=new Map,Pf=new Map,Sp=new Map,q1=[];let Cu=!0,Pi,Co=[],W1=new Set,_f=0;const Ta={west:-23,east:17,north:-22,south:10},Qt=[Ta.west*he,Ta.east*he,Ta.north*he,Ta.south*he],Fl=new Map,Eo=Xy();async function K8(){var o;if(!((o=bt)!=null&&o["/skyline.bin"]))return;const e=await $h("/skyline.bin"),t=new G({uniforms:{daylight:U},vertexShader:mr,fragmentShader:vr+`
void main(){
if(min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
float roof=step(.7,n.y);
float paint=fract(pos.y*.173);
vec3 c;
if(daylight){
vec3 wall=mix(vec3(.65,.55,.44),vec3(.85,.82,.75),paint);
c=mix(wall,vec3(.25,.30,.34)+.11*paint,roof);
c*=.64+.57*max(0.,dot(n,sunVector));
}else{
c=mix(vec3(.091,.123,.19),vec3(.14,.18,.243)+paint*.046,roof);
vec2 uv=vec2(dot(pos.xz,vec2(n.z,-n.x))*.29,pos.y*.28);
vec2 cell=abs(fract(uv)-.5);
float lit=step(.81,fract(dot(floor(uv),vec2(.391,.739))));
c+=vec3(.55,.35,.15)*lit*(1.-roof)*(1.-smoothstep(.17,.33,max(cell.x,cell.y)));
}
gl_FragColor=atmosphere(c);
}`});for(const{x:a,z:n,positions:i,indices:r}of r6(e)){const s=9327+a+"-"+(4742+n);if(ft.has(s))continue;const l=new Ae;l.setAttribute("position",new de(i,3)),l.setIndex(new de(r,1));const f=new re(l,t);f.position.set(a*he,0,n*he),Pi.add(f),Fl.set(s,f)}performance.mark("hsl-skyline")}function Z8(e){const t=Fl.get(e);t&&(Fl.delete(e),Pi.remove(t),t.geometry.dispose(),Fl.size||t.material.dispose())}let Lo;function Tu(e,t,o=!1){if(!Lo||e.getRenderTarget())return;const{bindings:a}=Lo,n=performance.now();for(let i=a.length;i>0;i--){const r=a.shift(),s=e.properties.get(r.material).currentProgram;if(s&&!s.isReady()){if(a.push(r),performance.now()-n>2)break;continue}if(o||Lo.linear){const l=Lo.staging??(Lo.staging=new co(1,1));e.setRenderTarget(l);try{su(e,t,r,l)}finally{e.setRenderTarget(null)}}else su(e,t,r);if(performance.now()-n>2)break}}function Q8(e,t,o,a,n){if(!t.parts.length&&(e.compact||e.range>1600))return;const i=a.extensions.has("KHR_parallel_shader_compile");if(!e.compact){let l=function(f){var u;const c=t.station&&e.first&&t.parts.length===8;if(!f){e.group=new ho,R1(e,t,o);const d=El(e,t);t.parts.length&&Dl(e,t.parts,d,hn),j1(e,t,d)}t.station&&(f===(c?1:0)&&E1(e,t.tracks,t.station,t.extras),f===2&&(t.graph=I1(e,t.rails,t.railway)),f===3&&(t.people=u1(e,t.walks)),f===4&&e.marketLight&&a.initTexture(e.marketLight),f===5&&(e.updateLawn=C1(e,t.lawn)),f===6&&t.grove.length&&U1(e,t),c&&f===2&&(Lo=e,e.staging=ji(a,e.quality),e.linear=!!e.staging,e.bindings=[...e.concourse,e.ground,e.city[0],e.city[1]]),(u=e.bindings)==null||u.push(e.city[f])),f===(c?2:0)&&(e.linking=!0,Tc(a,e.group,n,e.quality,Pi).then(()=>{e.linking=!1}))};if(!i||!t.horizon)return;const s=e.key==="9325-4744"?"port":t.parts.length?up(e.key):"fallback";e.tileProgram=s;for(const f of ft.values())if(f.tileProgram===s&&f.quality===e.quality)return;return t.parts.length?l:l(0)}function r(s){!i||!s||(a.compile(s,n,Pi),e.bindings&&s.isMesh&&e.bindings.push(s))}return s=>{var l;if(s?t.landmarks&&(s<=4&&!(e.bindings&&s===3)&&r(F1(e,s-1)),e.bindings&&s===5&&r(F1(e,2)),s===1&&(t.graph=I1(e,t.rails,t.railway)),s===(e.bindings?6:2)&&(t.people=u1(e,t.walks)),s===(e.bindings?7:3)&&(e.updateLawn=C1(e,t.lawn))):(e.group=new ho,i&&t.landmarks&&t.horizon&&t.parts.length===8&&(Lo=e,e.bindings=[]),R1(e,t,o),a.initTexture(U.value?e.sun:o),r(e.ground),r(e.street)),t.station&&s===(e.bindings?3:5)){E1(e,t.tracks,t.station,t.extras);for(const f of e.concourse)r(f)}e.bindings?(s===0&&(Dl(e,t.parts,El(e,t),hn),a.initTexture(e.shadow)),r(e.city[s]),s===1&&nx(t.landmarks,r),s===5&&((l=t.lamps)!=null&&l.length)&&Ly(r),s===2&&(j1(e,t,e.shadow),r(e.buildings),r(e.roofs)),s===4&&t.grove.length&&(yp(a),U1(e,t,r))):s===t.parts.length-1&&t.horizon&&(Dl(e,t.parts,e.shadow??El(e,t),hn),a.initTexture(e.shadow),r(e.city[0]))}}function J8(e){var t,o,a,n,i,r;e.group.traverse(s=>{s.isInstancedMesh&&s.dispose()}),(t=e.blades)==null||t.material.dispose(),(o=e.buildings)==null||o.geometry.dispose(),(a=e.buildings)==null||a.material.dispose();for(const s of[e.ground,e.street,...e.concourse||[]])s==null||s.geometry.dispose(),s==null||s.material.dispose();(n=e.shadow)==null||n.dispose(),(i=e.sun)==null||i.dispose(),(r=e.marketLight)==null||r.dispose(),hp(e)}function e7(e,t,o){Pi=e,e.add(Pt),K8().catch(n=>console.warn("Opening skyline unavailable",n));const a=_e()?2:3;Eo.begin(_e()&&bt&&!location.search),Eo.ready.then(V1);for(let n=0;n<a;n++){const i=new Worker(new URL("/hsl-3d/assets/tile.worker-Gcl6tMvq.js",import.meta.url),{type:"module"});q1.push(i),i.onmessage=async({data:r})=>{var f,c,u,d,h;const s=i.entry;if(r.openingProgress)return Eo.progress();if(r.openingDownloaded)return Eo.downloaded();s.grid=r.grid,Eo.release();let l;try{if(r.error)throw Error(r.error);const m=()=>W1.has(s.key);if(!m()||(l=new eo(r.bitmap),l.needsUpdate=!0,await P8(r.parts,t,m,Q8(s,r,l,t,o),s.first),!m()))return;for(let p=0;s.linking&&p<24&&m();p++)await new Promise(requestAnimationFrame);await dt(125,s.first);for(let p=0;p<8&&((f=s.bindings)!=null&&f.length)&&m();p++)await new Promise(requestAnimationFrame);if(!m())return;Y8(Pt,s,r,l),s4(s.group),Z8(s.key),ft.set(s.key,s),s.key==="9327-4742"&&performance.mark("hsl-station",{detail:r.parts.length})}catch(m){Sp.set(s.key,performance.now()+3e4),console.warn("Tile unavailable",s.key,m)}finally{if(Lo===s&&(Lo=void 0,(c=s.staging)==null||c.dispose(),s.staging=void 0,s.bindings=void 0),ft.get(s.key)!==s&&(s.group&&!s.group.parent&&J8(s),l==null||l.dispose(),(u=r.bitmap)==null||u.close(),(d=r.sun)==null||d.close(),!s.city))for(const m of r.parts||[])(h=m.photo)==null||h.dispose(),m.bitmap.close();i.grid=s.grid,s.grid=void 0,i.entry=null,V1()}}}}function V1(){for(const e of q1)if(!e.entry)for(;Co.length;){const t=Co.shift();if(!(ft.has(t.key)||q1.some(o=>{var a;return((a=o.entry)==null?void 0:a.key)===t.key})||Sp.get(t.key)>performance.now())&&!(t.range>1800&&w4())){if(!Eo.allow(t.key)){Co.unshift(t);return}t.grid=Hm(t.x,t.y,H,e.grid),e.entry=t,t.opening=Eo.pending,e.postMessage(t,[t.grid.buffer]),t.first=Cu&&!t.compact,Cu=!1;break}}}function Lu(e){var t,o,a,n,i,r,s,l,f,c,u,d;Ua(),Pt.remove(e.group),e.group.traverse(h=>{h.isInstancedMesh&&h.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(a=e.buildings)==null||a.geometry.dispose(),(n=e.decks)==null||n.geometry.dispose();for(const h of e.concourse||[])h.geometry.dispose(),h.material.dispose();e8(e),hp(e),v5(e),(i=e.shadow)==null||i.dispose(),e.key==="9327-4742"&&M3(),(r=e.buildings)==null||r.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(s=e.marketLight)==null||s.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(f=(l=e.tex.image)==null?void 0:l.close)==null||f.call(l),(c=e.hi)==null||c.image.close(),(u=e.hi)==null||u.dispose(),O3(e.key),x3(e),sp(e),(d=e.wires)==null||d.geometry.dispose(),ft.delete(e.key)}function t7(e,t,o){var a;for(let n=1163;n<=1167;n++)for(let i=590;i<=593;i++){const r=n+"-"+i,s=n*8-9327,l=i*8-4742,f=Pf.get(r),c=Math.hypot((s+4)*he-e,(l+4)*he-t);if(c<9e3+o*1.6&&!f){let w=function(k,S){if(h.aborted)return k.close();u.image&&(u.dispose(),u.image.close()),(S||z.userData.preview)&&(z.userData.preview=S?r:void 0,iu(z.geometry,z.userData.partial?Z3:Si,z.userData.preview)),u.image=k,u.needsUpdate=!0};const u=new eo,d=new AbortController,{signal:h}=d,m="/region/"+r+".webp",p=Kd(),{geo:v,trim:g}=p?{geo:Ky(he*8)}:_u(s,l),x=Yl("/opening/"+r+".webp"),y=x??Yl(m);async function b(){const k=(y==null?void 0:y.image)??(y&&await y);if(k&&(w(k,!!x),!x||h.aborted||(await Eo.imagery,h.aborted)))return;const S=await lh(m,h);await dt(),w(S,!1)}const z=new re(v,new G({vertexShader:mr,uniforms:{daylight:U,base:{value:u},waveTime:Ve,waveField:en.waveField},fragmentShader:vr+`
uniform sampler2D base,waveField;
uniform float waveTime;
void main(){
vec3 c=texture2D(base,st).rgb;
float sea=smoothstep(.115,.173,c.b-c.r)*(1.-smoothstep(.067,.10,c.r));
vec3 world=cameraPosition-eyeVector;
vec3 n=normalize(cross(dFdx(world),dFdy(world)));
vec3 ray=-normalize(eyeVector);
vec2 wind=vec2(dot(world.xz,vec2(.8,.6)),dot(world.xz,vec2(-.6,.8)));
float gust=texture2D(waveField,(wind-vec2(4.6,.552)*waveTime)/vec2(840.,362.)).b-.5;
float breeze=clamp(.5+gust*1.52,0.,1.);
vec3 sky=mix(horizonColor(ray),daylight?vec3(.29,.50,.75):vec3(.045,.065,.132),smoothstep(.0,.77,-ray.y));
vec3 water=daylight?vec3(.047,.227,.268):vec3(.032,.077,.124);
float fresnel=pow(1.-clamp(-ray.y,0.,1.),4.)*(.906-.19*breeze);
water=mix(water,sky,.106+.79*fresnel);
if(daylight){
float trees=smoothstep(.0,.065,c.g-c.b+.022);
float road=smoothstep(.22,.54,c.r);
c=mix(vec3(.425,.426,.397),vec3(.225,.318,.225),trees);
c=mix(c,vec3(.54,.515,.476),road);
c*=clamp(.93+dot(n,sunVector)-sunVector.y,.60,1.24);
}else c*=.77;
gl_FragColor=atmosphere(mix(c,water,sea));
}
 `}));z.position.set(s*he,0,l*he),g&&(z.onBeforeRender=g),z.userData.partial=p,z.userData.request=d,z.renderOrder=2,Pt.add(z),Pf.set(r,z),b().catch(k=>{h.aborted||console.warn("Regional photo unavailable",r,k)})}else if(f!=null&&f.userData.partial&&!Kd()){const{geo:u,trim:d}=_u(s,l);f.userData.preview&&iu(u,Si,f.userData.preview),f.geometry.dispose(),f.geometry=u,f.onBeforeRender=d,f.userData.partial=!1}else c>12e3+o*1.6&&f&&(Pt.remove(f),f.userData.request.abort(),(a=f.material.uniforms.base.value.image)==null||a.close(),f.material.uniforms.base.value.dispose(),f.material.dispose(),f.geometry.dispose(),Pf.delete(r))}}function G0(e,t){var a;const o=c3(e,t);return o&&((a=ft.get("9327-4742"))!=null&&a.concourse)?H(e,t)+o+1.4:-1/0}function jo(e,t){var o;return H(e,t)+((o=ft.get("9327-4742"))!=null&&o.concourse?c3(e,t):0)}let Iu=0,Du=0,Eu="9327-4742";function na(e,t,o=!0){var l,f;if(o&&Ag(e,t)&&((l=ft.get("9327-4742"))!=null&&l.concourse))return H(e,t)+3.94;const a=Math.floor(e/he),n=Math.floor(t/he);(a!==Iu||n!==Du)&&(Iu=a,Du=n,Eu=9327+a+"-"+(4742+n));const i=(f=ft.get(Eu))==null?void 0:f.heights,r=Math.max(Math.abs(e-731),Math.abs(t-437)),s=r<9?60:r<18?37:r<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(s?H(e,t)+s:-1/0,Math.abs(e-2622.58)<1.8&&Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(i==null?void 0:i[Math.floor((t-n*he)/2)*608+Math.floor((e-a*he)/2)])||-1/0)}let dc;function Ap(){return ft.has("9327-4742")}let ol;function o7(e,t,o,a,n,i,r){var u,d;if(a>=3900){Eo.release(),ol==null&&(ol=performance.now(),Co.length=0,W1.clear()),performance.now()-ol>(_e()?4e3:8e3)&&ft.size&&Lu(ft.values().next().value);return}ol=void 0;const s=y4();s||w6(n,a),a<850&&hn.userData.upgrade(),tx(a),a<3900&&t7(e,t,a);const l=o<.8?2450:3650,f=new to().setFromProjectionMatrix(new pe().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));if(Co=[],a<3900)for(let h=Math.floor(e/he)-4;h<=Math.floor(e/he)+4;h++)for(let m=Math.floor(t/he)-4;m<=Math.floor(t/he)+4;m++){if(h<Ta.west||h>=Ta.east||m<Ta.north||m>=Ta.south)continue;const p=(h+.5)*he,v=(m+.5)*he,g=Math.hypot(p-e,v-t);if(g>l||g>1300&&!f.intersectsSphere(new Qe(new F(p,25,v),960))||!hv(h,m))continue;const x=9327+h+"-"+(4742+m),y=h>=-4&&h<4&&m>=-3&&m<4;Co.push({key:x,x:h,y:m,range:g,quality:o,local:y,compact:_e(),url:y?"/tiles/"+x+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+h)+"/"+(4742+m)+".pbf"})}Co.sort((h,m)=>h.range-m.range),Eo.focus((u=Co[0])==null?void 0:u.key),W1=new Set(Co.map(h=>h.key));const c=!s&&(!_e()||Co.every(h=>ft.has(h.key)));for(const h of ft.values()){const m=Math.hypot((h.x+.5)*he-e,(h.y+.5)*he-t);if(m>l+950){Lu(h);continue}if((d=h.updateGrove)==null||d.call(h,n),h.updateLawn(n),s?r&&Bh(h,e,t,a,n,f,i):(c&&Hy(h,i,n),_8(h,e,t,a,n,f,i,c),g5(h,e,t,a,i)),h.trackEnds&&(h.trackEnds.visible=n.position.distanceToSquared(h.trackEnds.geometry.boundingSphere.center)<900*900),h.entrance){const g=n.position;h.entrance.visible=Math.hypot(g.x-140,g.y-12,g.z-396)<950}const p=w5(n.position,h,he),v=Math.hypot(p,Math.max(0,n.position.y-35));h.updateDecks&&(v<150?h.updateDecks(n):h.decks&&(h.decks.visible=!1)),h.wires&&(h.wires.visible=Jt(v,340,h.wires.visible,70)),h.street&&(h.street.visible=Jt(v,520,h.street.visible,90)),h.roofs&&(h.roofs.visible=Jt(v,1050,h.roofs.visible,180)),h.local&&(m>1850&&h.hi&&(U.value||(h.ground.material.uniforms.base.value=h.tex),h.hi.image.close(),h.hi.dispose(),h.hi=null),m<(o<.8?950:1520)&&!U.value&&!h.hi&&!(h.retryNight>performance.now())&&!h.loading&&_f<2&&(_f++,h.loading=!0,ke("/ground/"+h.key+".webp").then(g=>{if(!g.ok)throw Error("Ground HTTP "+g.status);return g.blob()}).then(g=>fa(g,{imageOrientation:"flipY"})).then(async g=>{if(await dt(),ft.get(h.key)!==h||U.value){g.close();return}const x=new eo(g);x.anisotropy=4,x.needsUpdate=!0,i.properties.has(h.ground.material.uniforms.base.value)&&i.initTexture(x),h.hi=x,h.ground.material.uniforms.base.value=x}).catch(g=>{h.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",h.key,g)}).finally(()=>{_f--,h.loading=!1})))}V1()}function a7(e){U.value=e,Pi.background.set(e?"#c2daea":"#314b70"),zp.color.setScalar(e?2.45:1);for(const t of ft.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const al=[];function n7(e,t,o,a){al.length=0;const n=o+9;for(const i of ft.values()){const r=i.grove,s=i.x*he-e,l=i.y*he-t;if(!(s>n||l>n||s+he<-n||l+he<-n)){if(a){const f=i.posts;for(let c=0;c<(f==null?void 0:f.length);c+=2){const u=f[c]+s,d=f[c+1]+l,h=u*u+d*d;h<(o+1)**2&&h>(o-8)**2&&al.push(u,d,.09)}}if(r)for(let f=0;f<r.length;f+=5){const c=r[f]+s,u=r[f+1]+l;Math.abs(c)<n&&Math.abs(u)<n&&al.push(c,u,r[f+2])}}}return al}const as=new Map;function Ec(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;as.has(t)||(as.set(t,null),jy(t,pr).then(a=>as.set(t,a)).catch(()=>as.set(t,[])));const o=as.get(t);if(o!=null&&o.length)return Fy(e,t,o)}function i7(e){const t=e.globalAlpha;e.globalAlpha=t*.16,e.lineWidth=11,e.stroke(),e.globalAlpha=t,e.lineWidth=3.5,e.stroke()}const Fu={};function s7(e,t,o,a,n,i=!1,r,s,l){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let c=!1;e.beginPath();for(const u of o.line){const d=t(u[0],u[1],1,Fu);d.visible&&e[c?"lineTo":"moveTo"](d.x,d.y),c=d.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=a,i7(e)}e.strokeStyle=a,e.lineWidth=2,e.fillStyle="white";const f=[];for(const c of o.stops){const[u,d,h]=c,m=t(u,d,1,Fu);if(!m.visible||m.x<-160||m.x>r+160||m.y<-32||m.y>s+32)continue;e.beginPath(),e.arc(m.x,m.y,4,0,Math.PI*2),e.fill(),e.stroke();const p=n<=800&&!f.some(v=>Math.abs(v.x-m.x)<138&&Math.abs(v.y-m.y)<25);l==null||l(m.x,m.y,c,p),p&&(f.push({x:m.x,y:m.y}),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(h,m.x,m.y+17),e.fillText(h,m.x,m.y+17),e.restore())}e.restore()}function r7(e,t,o,a=Math.random){const n=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=n.get(r.mode);l||n.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(n.size>1&&n.delete(o==null?void 0:o.mode),!n.size)return;const i=r=>r[Math.floor(a()*r.length)];return i(i([...n.values()]))}function l7(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function c7(e,t,o){const a=e[t];let n="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==a.line||l.to!==a.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const f=120-(o-l.time)*3,c=l.speed*3.6;r=Math.max(r,c),n+=(i===void 0||i-l.time>5?"M":"L")+f+" "+c.toFixed(1)+"h-.1",i=l.time}return{path:n,scale:Math.max(40,Math.ceil(r/20)*20)}}function f7(e){return e===1?"Door open":e===0?"Doors closed":""}function Q7(e,t){if(!(!e||e.line!==t.line||e.to!==t.to||!(t.time>e.time&&t.time-e.time<=3)||!(t.speed>=0&&t.speed<=1)||!Number.isFinite(t.speed))){if(e.doors===0&&t.doors===1)return"open";if(e.doors===1&&t.doors===0)return"close"}}function d7(){if(typeof Worker>"u")return;let e,t;const o=()=>{clearTimeout(t),e==null||e.terminate(),e=void 0};try{return e=new Worker(new URL("/hsl-3d/assets/clock.worker-CPGgeGtC.js",import.meta.url),{type:"module"}),e.onerror=o,t=setTimeout(o,15e3),e.onmessage=({data:a})=>{oh(a.hours),a.done&&o()},(a,n)=>e==null?void 0:e.postMessage([a,n])}catch{o()}}function u7(){var e,t;return((t=(e=globalThis.scheduler)==null?void 0:e.yield)==null?void 0:t.call(e))??new Promise(o=>setTimeout(o,0))}async function h7(e,t,o,a,n=u7){let i=performance.now(),r=0,s=1;const l=new Map;for(const[c,u]of e)l.set(c,{id:c,mode:u.mode,points:u.points.slice()});const f=a.bind(null,l);for(const c of t?[t,o]:[o])for(;!c.read(f,256);){const u=performance.now()-i;u<2||(r=Math.max(r,u),await n(),i=performance.now(),s++)}for(const[c,u]of l){const d=e.get(c);d?d.points=u.points:e.set(c,u)}return{slices:s,peak:Math.max(r,performance.now()-i),reports:o.count}}const $n=[1,1,1e6,1e6,1,100,1],p7=827475528;function Ru(e){const t=new DataView(e),o=new Uint8Array(e),a=8+$n.length*4;if(o.length<a||t.getUint32(0,!0)!==p7)throw Error("Invalid replay header");let n=a+t.getUint32(4,!0);const{services:i,count:r,metadata:s}=JSON.parse(new TextDecoder().decode(o.subarray(a,n))),l=new Uint32Array($n.length),f=new Uint32Array($n.length);for(let m=0;m<$n.length;m++){l[m]=n;const p=t.getUint32(8+m*4,!0);if(n+=p,p<r||n>o.length)throw Error("Truncated replay column");f[m]=n}if(n!==o.length||!Number.isSafeInteger(r)||r<0)throw Error("Invalid replay size");const c=i.length,u=new Float64Array(c*$n.length);function d(m,p){let v=l[m];const g=f[m];if(v>=g)throw Error("Missing replay value");let x=o[v++];if(x>=128){x&=127;let w=7,b;do{if(v>=g||w>28)throw Error("Invalid replay delta");b=o[v++],x|=(b&127)<<w,w+=7}while(b&128)}if(x===1){if(v+8>g)throw Error("Truncated replay literal");return l[m]=v+8,t.getFloat64(v,!0)}return l[m]=v,x?(x-=2,(u[m*c+p]+=x>>>1^-(x&1))/$n[m]):null}let h=0;return{metadata:s,count:r,read(m,p=r){const v=Math.min(r,h+p);for(;h<v;h++){const g=d(0,0),x=d(1,0),y=i[x];if(!y)throw Error("Invalid replay service");m(g,y[0],y[1],y[2],y[3],d(2,x),d(3,x),d(4,x),d(5,x),d(6,x))}if(h<r)return!1;if(l.some((g,x)=>g!==f[x]))throw Error("Unused replay bytes");return!0}}}function m7(e,t,o,a){return e.mode!=="ferry"&&(e.x-t)**2+(e.z-o)**2>1500**2&&ki(a,e.x,e.z,2,300)}const Uu=e=>Math.max(3600,e*2.7)+e;function v7(){const e=[],t=[];let o,a=-1/0,n,i,r,s,l,f;return{poses:t,begin(c,u,d,h,m,p=!1,v=0){const g=r-Uu(m)-180;return m&&c===o&&c.size===i&&(!p||v===n)&&u>=a&&u-a<(p?.2:.5)&&(p?g>=0&&(d-s)**2+(h-l)**2<=g**2:d===s&&h===l&&m===f)?e:(o=m?c:null,n=v,i=c.size,r=Uu(m)+300,s=d,l=h,f=m,t.length=e.length=0,a=u,null)},add(c,u){f&&(u.mode==="ferry"||(u.x-s)**2+(u.z-l)**2<=r*r)&&(e.push(c),t.push(u))}}}const ra=new Map,nn=new Map;let B1=0,Pp=-1/0,Qa,za,ka;const Fc=["bus","tram","train","metro","ferry"];function Rl(e,t,o,a,n,i,r,s,l,f,c,u,d,h){var x;if(!Fc.includes(o)||!n||n==="000"||!r||!s)return;const[m,p]=pr(r,s);if(m<Qt[0]||m>Qt[1]||p<Qt[2]||p>Qt[3])return;let v=e.get(a);if(v||(v={mode:o,id:a,points:[],pose:{id:a,mode:o,line:n,to:i,x:m,z:p,time:t,angle:-0,speed:f,delay:c,bend:-0,hinges:void 0,railOffsets:void 0},from:null,until:null,dx:-0,dz:-0,turn:-0,duration:-0},e.set(a,v)),((x=v.points.at(-1))==null?void 0:x.time)>=t)return;const g={line:n,to:i,x:m,z:p,time:t,angle:l||0,speed:f,delay:c,nextStop:u};return e===ra&&(g.doors=d,g.acceleration=h),v.points.push(g),e===ra&&v.points.length>45&&v.points.shift(),!0}let sn,di,Pa,g7=0;function J7(e,t,o){const a=sn={id:e.id,mode:e.mode,line:t,token:++g7};return di=o,Pa==null||Pa.postMessage(a),()=>{a===sn&&(sn=di=null,Pa==null||Pa.postMessage(null))}}function x7(){var i;if(globalThis.__HSL_REPLAY__||new URLSearchParams((i=globalThis.location)==null?void 0:i.search).has("recording"))return;let e,t,o=0;function a(){clearTimeout(t),e==null||e.terminate(),e=Pa=void 0,di==null||di({status:"offline"})}function n(){if(clearTimeout(t),e||document.hidden)return;const r=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-CJxhBFhZ.js",import.meta.url),{type:"module"});Pa=r,sn&&r.postMessage(sn),r.onerror=()=>{e===r&&(a(),t=setTimeout(n,15e3))},r.onmessage=({data:s})=>{if(e!==r)return;if(!Array.isArray(s)){sn&&s.token===sn.token&&di(s);return}const l=Date.now()/1e3;let f=!1;for(const c of s)Rl(ra,...c)&&Math.abs(l-c[0])<30&&(f=!0);if(f&&(B1||Uy(),B1++,Pp=performance.now()),l>o){for(const[c,u]of ra)l-u.points.at(-1).time>120&&ra.delete(c);o=l+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(t),t=setTimeout(a,2e4)):n()}),window.addEventListener("pagehide",a),window.addEventListener("pageshow",n),n()}function y7(){return nn.size>0||ra.size>2}async function w7(e=!1,t=null){var r;let o=document.hidden?performance.now():null;function a(){o??(o=performance.now())}function n(){document.hidden||o===null||(ka!=null&&(ka+=performance.now()-Math.max(ka,o)),o=null)}document.addEventListener("visibilitychange",()=>document.hidden?a():n()),document.addEventListener("freeze",a),document.addEventListener("resume",n),!e&&!t&&x7();const i=d7();if(!e&&((r=bt)!=null&&r["/replay-start.pack"])){const s=async v=>{const g=await ke(v);if(!g.ok)throw Error(v+" HTTP "+g.status);return g.arrayBuffer()},l="/replay-start.pack",f=Yl(l)??s(l),c=s("/replay.pack").then(v=>({bytes:v}),v=>({error:v})),u=Ru(await f??await s(l)),d=u.metadata;oh(d.hours);const h=Rl.bind(null,nn);i==null||i(d.start,d.end),t||(u.read(h),Qa=d.start,za=d.cutoff,ka=performance.now());const m=await c;if(m.error)throw m.error;const p=await h7(nn,t?u:null,Ru(m.bytes),Rl);if(performance.mark("hsl-replay-ready",{detail:p}),!t){const v=1e3*(za-Qa-5);ka+=Math.floor((performance.now()-ka)/v)*v,za=d.end;return}za=d.end}else{const s=await(await ke(e?"/crossing.json":"/replay.json")).json();s.forEach(l=>Rl(nn,...l)),Qa=s[Math.floor(s.length*.005)][0],za=s.at(-1)[0],i==null||i(Qa,za)}if(t){const s=nn.get(t).points,l=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;Qa=s.find(f=>f.time>=l).time,za=s.at(-1).time}ka=performance.now()}const nl=[],ns=v7();function b7(e,t,o,a=0,n=!1,i,r){const s=e-Pp<12e3&&ra.size>2,l=r??s,f=l?Date.now()/1e3-3:Qa+4+(e-ka)/1e3%(za-Qa-5),c=l?ra:nn,u=ns.begin(c,f,t,o,a,n,l?B1:0);let d=0;for(const h of u||c.values()){if(u&&i&&m7(h.pose,t,o,i))continue;const m=J4(h,f,l);if(m){if(l){const p=h.points[h.cursor],v=f>=p.time&&f-p.time<4;m.doors=v?p.doors:null,m.acceleration=v?p.acceleration:null}if(h.mode==="ferry"){const p=h.points,v=h.cursor;l&&(h.sailing=Sv(m,h.sailing,p[v],f,p.at(-1))),m.bend=Av(m,p,v)}(h.mode==="tram"||h.mode==="train")&&H6(h,m,f,wp),u?ns.poses[d++]=m:(nl[d++]=m,a&&ns.add(h,m))}}return u?ns.poses.length=d:nl.length=d,{online:l,connected:s,time:f,vehicles:nl,local:a?ns.poses:nl}}function la(e,t){return(t?ra:nn).get(e)}const T=e=>document.querySelector(e),qo={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},N1={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},_p=[cy,Sy,ky,Ay,by];for(const[e,t]of Object.entries({search:wy,plus:gy,minus:hy,home:dy,close:Py,help:fy,region:uy,left:xy,right:yy}))T("#"+e).append(hr(t));const We=new eh,W=new bc(45,1,1,9e4);We.background=new tt("#314b70");Iy(Pt);const M7=Uv(We);zx(Pt);const z7=Yg(We,!0);function k7(e,t){var a;const o=z7(e,t);(a=window.requestIdleCallback)==null||a.call(window,n=>{if(!document.hidden&&(!Vt()||n.timeRemaining()>8)&&!fe&&!Z&&ve.extensions.has("KHR_parallel_shader_compile"))for(const i of o)Np(i,ji(ve,Gt),!0)})}const Cp=ig(We,j3,ve,W),Tp=qv(We);e7(We,ve,W);const S7=yv();$4(We);const A7=hg(We),gs=T("#lighting");let $1;function Lp(e){$1&&($1.visible=e),a7(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",gs.replaceChildren(hr(e?py:zy),t),gs.title=e?"Switch to night":"Switch to daylight",gs.setAttribute("aria-label",gs.title)}let Ip=!1;try{Ip=localStorage.getItem("hsl3d-light")==="day"}catch{}const Be=new URLSearchParams(location.search);let ye;Be.has("perf")&&Je(async()=>{const{frameMonitor:e}=await import("./frame-monitor-CDt63JGC.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{ye=e(ve)});const O1=Be.get("flyover"),G1=Be.get("crossing");function Dp(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const H1=Be.get("harbor"),Ep=H1==="day"||H1==="night",X1=Be.get("district"),Fp=X1==="night"||X1==="day",Y1=Ep?H1:Fp?X1:Be.get("esplanadi"),Rp=[["kasarmitori","Kaartinkaupunki · Kasarmitori",527.26,1039,13,1.63,.133,3.35],["shopfronts","Eteläranta · Shopfronts",734.2,838,15,1.29,.135,3.4],["ground-floor","Arkadiankatu · Street windows",-1008.7,342.16,19,-1.42,.12,4.2],["sashes","Arkadiankatu · Window detail",-1008.7,342.16,6,-.62,.12,4.2],["oak","Rautatientori · Oak doors",190.71,innerWidth<innerHeight?288.96:287.1,10.8,1.18,.084,2.9],["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["wood","Kumpula · Limingantie",885,-3403,41,2.1,.35,5],["balconies","Pasila · Balcony rows",-317.359,-2548.746,26,2.4,.15,18],["panel","Kalasatama · Concrete panels",2547.781,-1599.637,20,2.48,.12,10],["brick","Lauttasaari · Brick courtyard",-3042.746,2730.285,16,.91,.16,8],["west-roofs","Lauttasaari · West roofs",-4344,1802,145,-.63,.47,10],["ridges","Lauttasaari · Harjakatot",-3310,1952,142,-.63,.48,12],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],Up=Y1==="night"||Y1==="day",uc=Up?Y1:Be.get("station"),jp=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],ua=G1==="day"||G1==="night",Is=ua?null:Be.get("ride"),Wo=Is==="bus"?"6-1082":Is==="tram"?"40-633":Is==="train"?"90-1020":null,H0=!!Wo&&Is!=="train",qp=Is==="train"?Be.get("view"):null,K1=Be.get("view"),Z1=(!!Wo||ua)&&["passenger","operator","seat"].includes(K1),P7=K1==="operator"||H0&&K1==="seat";let go=!1;const _7=Z1||qp==="window"||H0&&Be.get("view")==="driver";let lt=!1;const or=H0&&Be.get("view")==="front";let At=!1;const Wp=2.99;let Ul=ua||!!Wo;const Rc=!Ul&&(O1==="day"||O1==="night");Lp(Wo?Be.get("light")!=="night":ua?G1==="day":Rc?O1==="day":uc==="night"?!1:uc==="day"||Be.has("sunset")||Ip);gs.onclick=()=>{const e=!document.body.classList.contains("day");Lp(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};w7(ua,Wo).catch(console.error);const Ee=T("#overlay"),ze=Ee.getContext("2d"),_i=_e(),il=new to,C7=new pe,jl=ov(_i,window.__hslTicks);delete window.__hslTicks;const hc=nv(_i),ar=()=>hc.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,ar,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&ar()},{passive:!0});const T7=av();let Gt=jl.ceiling,B,V,wa,D,ae,Q,K,$,O,Wa="",Se,fe=!1,Le=[],Yo=[],je=!1,Jn=0,Cf=-1;const Qo=3900;let Z=!1,On,ql,Q1=!1;const J1=()=>Z||D>2700||ae>=Qo,Vp=()=>!document.hidden&&!fe&&Oe===null&&D>1e3&&!Vt()&&hc.rate(performance.now(),!1,D)<=12;function Bp(){Q1||(Q1=!0,Je(()=>import("./overview-Vsz3BVSr.js"),__vite__mapDeps([12,2,1,3,13])).then(e=>e.loadOverview(T("#atlas"),J1,Vp)).then(e=>{ql=e}).catch(e=>{console.warn("Regional map unavailable",e)}))}let Wl=!1,e0=!1,pc=!1;function Np(e,t,o=!1){const a=e.material,n=ve.getRenderTarget();try{t&&ve.setRenderTarget(t),ve.compileAsync(e,W,We).then(()=>{var i;ve.properties.has(a)&&((i=ve.properties.get(a).currentProgram)==null||i.getUniforms())}).catch(()=>{})}finally{t&&ve.setRenderTarget(n),o&&(t==null||t.dispose())}}function L7(){if(pc=!0,!ve.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=G4();e.set(o.material,o);function a(s){const l=s.material;if(s.isMesh&&!s.children.length&&(l!=null&&l.isMaterial)&&!ve.properties.has(l)){if(l.isShaderMaterial){const f=l.vertexShader+l.fragmentShader+JSON.stringify(l.defines)+!!s.isInstancedMesh+!!s.instanceColor+l.side;if(t.has(f))return;t.add(f)}e.set(l,s)}}const n=s=>{var l;return s.isInstancedMesh||((l=s.geometry)==null?void 0:l.isInstancedBufferGeometry)};for(const s of We.children)n(s)&&a(s);We.traverse(s=>{(s.parent!==We||!n(s))&&a(s)});const i=ji(ve,Gt);function r(s){if(document.hidden||Vt()||Z||Oe!==null||fe){i==null||i.dispose(),pc=!1;return}if(s.timeRemaining()>2){const[l,f]=e.entries().next().value;e.delete(l),(f===o||f.parent&&We.getObjectById(f.id)===f)&&f.material===l&&!ve.properties.has(l)&&Np(f,i)}e.size?requestIdleCallback(r):i==null||i.dispose()}e.size&&requestIdleCallback(r)}function I7(e){var t;if(!(document.hidden||Vt()||Oe!==null||fe)&&!(_i&&!Ap()&&performance.now()<9500)){if(D>=540&&D<1600&&(_i||Dy(e),pc||L7(),Ia.warmCabins()),!Wl&&D>=540&&D<1600){if(Wl=Ax(ve,We,W,$,O,D),Wl&&dc&&Math.hypot($-195,O-413)<850){const o=Tp($,O,D,dc,!0);Jh(ve,We,W,o)}return}!e0&&!Q1&&D>(mn?1800:1e3)&&!((t=navigator.connection)!=null&&t.saveData)&&(e0=!0,Bp())}}function mc(e=D){const t=Xe((e-2300)/(Qo-2300),0,1);return Q+(Math.PI/2-1e-6-Q)*t*t*(3-2*t)}function gr(e){if(et(!1),e.mode==="metro"){ae=720,Q=1.5707;return}const t=so(e.mode)[0]*V/(.69*B);ae=Math.max(e.mode==="bus"?53:125,t),Q=.64,K=-2.24-e.angle*Math.PI/180}const Xe=(e,t,o)=>Math.min(o,Math.max(e,t));let pn=!1,Vo=null,Jo=0;function $p(){pn=!1,Vo=null,$=185,O=515,ae=D=1370,Q=.55,K=-2.38,fe=!1}$p();const ei=T("#flyover");let Oe=null,Ci=null;function vc(e){e&&(Vo=null),Oe=e?Ci??0:null,ei.setAttribute("aria-pressed",String(e)),ei.title=e?"Pause flyover":"Fly over Helsinki",ei.setAttribute("aria-label",ei.title);const t=document.createElement("span");t.textContent=e?"Pause":Ci!==null?"Resume":"Flyover",ei.replaceChildren(hr(e?my:vy),t)}vc(Rc);ei.onclick=()=>{if(et(!1),Oe!==null){Ci=Oe,vc(!1);return}Bo(""),T("#finder").hidden=T("#source").hidden=!0,vc(!0),Fa=-1/0};function Ti(){Oe===null&&Ci===null||(Ci=null,vc(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,a;t.type!=="keydown"&&((a=(o=t.target).closest)!=null&&a.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||Ti()},{capture:!0,passive:!0});const sl=T("#viewport");let Li=0,Ii=0;function Uc(){const e=window.visualViewport;Li=(e==null?void 0:e.offsetLeft)||0,Ii=(e==null?void 0:e.offsetTop)||0,sl.style.left=Li+"px",sl.style.top=Ii+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===B&&o===V||(B=t,V=o,sl.style.width=B+"px",sl.style.height=V+"px",Op())}function Op(){wa=Math.min(devicePixelRatio,1.6),ve.setPixelRatio(Gt*Math.min(wa,Math.sqrt((_i?135e4:195e4)/(B*V)))),ve.setSize(B,V),!(Ee.width===Math.floor(B*wa)&&Ee.height===Math.floor(V*wa))&&(Ee.width=B*wa,Ee.height=V*wa,Ee.style.width=B+"px",Ee.style.height=V+"px",ze.setTransform(wa,0,0,wa,0,0),W.clearViewOffset(),W.aspect=B/V,W.updateProjectionMatrix())}Uc();for(const e of["resize","pageshow","focus"])window.addEventListener(e,Uc);var Xu;for(const e of["resize","scroll"])(Xu=window.visualViewport)==null||Xu.addEventListener(e,Uc);document.addEventListener("visibilitychange",()=>{document.hidden||Uc()});const Gp=()=>innerWidth<600?.225:.41;let se=!1,rt=!1,Ds=0,nr=0,gc=1;const is=new Sn(0,0,0,"YXZ");function Hp(){Ds=nr=0,gc=1}function jc(e,t){Ds+=e,nr=Xe(nr+t,-1.18,1.18)}let Kt,Tf;function D7(e){if(Kt)return Kt.refresh();!e||Tf||(Tf=Je(async()=>{const{installExit:t}=await import("./ride-exit-Don_nnV1.js");return{installExit:t}},__vite__mapDeps([14,15,16,2,1,3,17])).then(({installExit:t})=>{Kt=t(()=>{const o=At&&Le.find(n=>n.id===Se);return{v:(lt||(o==null?void 0:o.mode)==="train")&&o,vehicles:Le,time:ea,rows:Po,online:je,history:la,board:zn,frame:ve.info.render.frame}},so,Ec,(o,a)=>ur(o,a,na)<=jo(o,a)+1.7,xn,o=>{et(!0,!0),$=o.x,O=o.z,K=o.yaw,ar()}),Kt.refresh()}).catch(t=>{Tf=null,console.warn("Stop exit unavailable",t)}))}let X0=!1;function Xp(e){X0=e;const t=T("#info"),o=T("#vehicle-details");t.classList.toggle("vehicle-strip",e),t.scrollTop=0,o.setAttribute("aria-expanded",String(!e)),o.setAttribute("aria-label",e?"Show vehicle details":"Hide vehicle details"),e?T("#seat").textContent="Ride":lt||(T("#seat").textContent="Seat")}T("#vehicle-details").onclick=()=>Xp(!X0);function qc(e,t=!1,o=!1,a=!1,n=!1){var f;Hp(),T("#north").title=e?"Centre ride view":"Face north",T("#follow").title=e?"Unlock camera · Esc to leave ride":"",lt=e&&o&&a;const i=(f=Le.find(c=>c.id===Se))==null?void 0:f.mode;T("#info").classList.toggle("rail",i==="train"),e&&(Zt("ride"),Zt(i)),go=lt&&n;const r=lt||i==="train"&&e&&o;document.body.classList.toggle("seated",r),T("#seat-selector").hidden=!r,T("#passenger").setAttribute("aria-pressed",String(lt&&!go)),T("#operator").setAttribute("aria-pressed",String(go)),T("#operator").textContent=i==="ferry"?"Captain":"Driver",T("#seat").setAttribute("aria-pressed",String(lt)),T("#seat").textContent=lt?"Orbit":"Seat",T("#seat").title=lt?"Return to orbit":"Take a passenger seat",T("#line").dataset.id="",At=e&&o,D7(r),rt=e&&t;const s=rt&&!At;i==="train"&&!lt&&(T("#seat").title="Ride in the passenger compartment");const l=i==="ferry";T("#cab").setAttribute("aria-pressed",String(At&&!lt)),T("#cab").textContent=At&&!lt?"Orbit":i==="train"?"Window":"Cab",T("#cab").title=At&&!lt?"Return to orbit":i==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",T("#alongside").setAttribute("aria-pressed",String(s)),T("#alongside").textContent=s?"Orbit":i==="train"?"Roof":l?"Deck":or?"Front":"Side",T("#alongside").title=s?"Return to orbit":i==="train"?"Follow the overhead wire from the train roof":l?"Look forward from the upper deck":or?"Track the cab from ahead":"Travel alongside at street level",e&&et(!1),se!==e&&Ht.clear(),mn&&(e!==se||!e)&&Xp(!e&&!!Se),mn&&se!==e&&(T("#info").classList.toggle("ride-pocket",e),T("#close").title=e?"Hide controls and stay aboard":"Close",T("#close").setAttribute("aria-label",T("#close").title)),se=e,W.userData.riding=e,document.body.classList.toggle("chasing",e),T("#chase").setAttribute("aria-pressed",String(e&&!rt)),T("#chase").textContent=e&&!rt?"Orbit":"Chase"}T("#chase").onclick=()=>Cn(!1);T("#alongside").onclick=()=>Cn(!0);T("#cab").onclick=()=>Cn(!0,!0);T("#seat").onclick=()=>Cn(!0,!0,!0,go);function Yp(e){(!lt||go!==e)&&Cn(!0,!0,!0,e)}T("#passenger").onclick=()=>Yp(!1);T("#operator").onclick=()=>Yp(!0);function Cn(e,t=!1,o=!1,a=!1){const n=Le.find(i=>i.id===Se);if(!(!n||n.mode==="metro")){if(fe=!0,qc(!se||e!==rt||t!==At||lt!==o||go!==a,e,t,o,a),!se){gr(n);return}if(rt){if(n.mode==="train"){ae=6.2,Q=1.04;return}if(n.mode==="ferry"){ae=8.35,Q=.9,K=-n.angle*Math.PI/180+Math.PI;return}if(or||At){ae=so(n.mode)[0]/2+(At?B<V?2.16:1.55:B/V<.8?11:6.4),Q=Math.asin(2.05/ae),K=-n.angle*Math.PI/180-Wp;return}ae=n.mode==="bus"?14.9:25.5,Q=Math.asin(2.73/ae),K=-n.angle*Math.PI/180-2.13;return}ae=so(n.mode)[0]*.5+(n.mode==="bus"?15:22),n.mode==="train"&&(ae-=24),Q=n.mode==="train"?.215:.19,n.mode==="ferry"&&(ae=innerWidth<600?63:48,Q=.255),K=-n.angle*Math.PI/180+(n.mode==="ferry"?Gp():.095)}}const Es=[];let La=0,Fs=0,Me,ju,Vl,wi,St;document.addEventListener("visibilitychange",()=>{!document.hidden&&wi!=null&&(wi=performance.now())});function Bt(e){La=0,Fs++,Me==null||Me.clear(),e&&(Vo=null),St&&(Jn=0),Se=e,Vl=e&&je?la(e,!0):null,wi=St=null,qc(!1),fe=!1,T("#info").hidden=!e}function Bo(e){Wa=e,Bt(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const Lf=Object.create(null);function rl(e,t){const o=T(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...Fc].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(hr(_p[e-1])),o.style.setProperty("--color",qo[t]);let a=document.createElement("span");a.textContent=N1[t],o.append(a),o.title=N1[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>Bo(Wa===t?"":t),T("nav").append(o)}Bo("");T("#region").onclick=()=>{et(!1),Vo=null,Bt(null),K=0,Q=1.5707,$=-2800,O=-7800,ae=D=3e4};T("#home").onclick=()=>{et(!1),$p(),Bo("")};function Kp(e,t){se?jc(e,t):Ie?Wc(e,-t):(K+=e,t&&(Q=W0(Q,-t)))}function Zp(e){Kp(-e*Math.PI/12,0)}T("#left").onclick=()=>Zp(-1);T("#right").onclick=()=>Zp(1);T("#north").onclick=()=>se?Hp():Ie?Wc(-K,0):K=0;T("#tilt").onclick=()=>{et(!1),se&&(qc(!1),fe=!1),Z?(ae=1800,Q=.76):Q=Q>1.5?.76:1.5707};T("#ride-open").onclick=()=>{var t;const e=T("#info");e.classList.contains("ride-mini")&&((t=T("#ride-fold"))==null||t.click()),e.classList.remove("ride-pocket"),e.scrollTop=0};T("#ride-leave").onclick=()=>Bt(null);T("#close").onclick=()=>{if(!mn||!se)return Bt(null);T("#info").classList.add("ride-pocket");const e=T("#ride-stops");e&&(e.open=!1)};T("#follow").onclick=()=>{if(se){qc(!1),fe=!1;return}if(fe=!fe,fe){const e=Le.find(t=>t.id===Se);e&&gr(e)}};function Di(e){if(ge){xc=Xe(xc*e,.45,1.3);return}if(se){gc=Xe(gc*e,.45,1.25);return}if(fh(performance.now()),Ie){const t=jo(ce.x,ce.z);ce.y=t+(ce.y-t)*e;return}ae=Xe(ae*e,5.5,32e3)}T("#plus").onclick=()=>Di(.7);T("#minus").onclick=()=>Di(1.43);const Y0=/Mac/.test(navigator.platform);let Qp=D3(Y0);const Ht=Rx();let Gn,Ie=!1,ge=!1,Ei=0,xc=1;const ce=new F;let K0=1,Jp=45;const ba={x:0,z:0},ss={x:0,y:0,z:0};let Et,no;function em(){return!ge||Se||X!=null&&X.active||!T("#finder").hidden||!T("#source").hidden?[]:Et.boardingOptions(Le,ea,$,O,Po,so,Ec,Wa)}function E7(e){const t=em().find(({v:a})=>a.id===e);if(!t)return;const{v:o}=t;et(!1),o.mode==="metro"?(Bo(""),Bt(e),fe=!0,gr(o)):zn(o)}function et(e,t=!1){if(!(Ie===e&&ge===t)){if(e||Ht.clear(),t?(Ti(),Bt(null),Vo=null,Jo=0,Ei=0,xc=1,(D<50||D<150&&W.position.y-jo(W.position.x,W.position.z)<15)&&($=W.position.x,O=W.position.z),D=ae=5.5,Fa=-1/0):ge&&!e&&(D=ae=5.5,Q=Math.asin(1.7/D),$-=Math.sin(K)*D*Math.cos(Q),O-=Math.cos(K)*D*Math.cos(Q),Bl={angle:Q,lift:0}),e&&!t)fe=!1,Vo=null,Jo=0,ce.copy(W.position),Q=ge?-Ei:Math.asin(Xe(W.matrixWorld.elements[9],-1,1)),Jp=ge?W.fov:45,K0=Xe((ce.y-jo(ce.x,ce.z))/D,.02,4),ae=D;else if(!e&&Ie&&!ge&&!Z){const o=Math.max(1.4,ce.y-H($,O)),a=D*Math.cos(Q);Q=Math.atan2(o,a),D=ae=Math.max(5.5,Math.hypot(a,o))}e&&Zt(t?"walk":"fly"),ge=t,ge&&!Gn?Je(()=>import("./departures-L6gjzeHR.js"),__vite__mapDeps([18,19,20,21,16,2,1,3])).then(o=>{Gn=o.walkBoards,ge&&Gn(()=>je&&{x:$,z:O})}).catch(()=>{}):Gn==null||Gn(ge?()=>je&&{x:$,z:O}:null),ge&&!Et&&Je(()=>import("./walk-hud-CN2gILL1.js"),__vite__mapDeps([22,15,23])).then(o=>Et=o).catch(()=>{}),ge||Et==null||Et.update(),pn=!1,Ie=e,mn&&(e&&!no?Je(async()=>{const{stick:o}=await import("./touch-stick-BM4nhQeu.js");return{stick:o}},__vite__mapDeps([24,25])).then(({stick:o})=>{no=o,o.show(Ie)}).catch(()=>{Ie&&ca("Movement stick unavailable. Switch to Pan and try again.")}):no==null||no.show(e)),Qp=D3(Y0),T("#mode-pan").setAttribute("aria-pressed",String(!e)),T("#mode-fly").setAttribute("aria-pressed",String(e&&!ge)),T("#mode-walk").setAttribute("aria-pressed",String(ge)),T("#steer").hidden=!e}}T("#mode-pan").onclick=T("#steer").onclick=()=>et(!1);T("#mode-fly").onclick=()=>et(!0);T("#mode-walk").onclick=()=>et(!0,!0);function Wc(e,t){if(fe=!1,ge){K+=e,Ei=Xe(Ei-t,-1.45,1.45);return}K+=e,Q=Xe(Q+t,-1.5707,1.5707)}function qu(e,t){if(ce.y<150&&Math.hypot(e,t)>180){const a=180/Math.hypot(e,t);e*=a,t*=a}F3(ce,K,e,t*Math.cos(Q));const o=t*Math.sin(Q);ce.y+=o,!Z&&o>0&&(ce.y=Math.min(ce.y,jo(ce.x,ce.z)+(Qo-1)*K0))}function F7(){ce.x=Xe(ce.x,Qt[0]+100,Qt[1]-100),ce.z=Xe(ce.z,Qt[2]+100,Qt[3]-100);const e=ce.y<150&&q0(W.position,ce.x,ce.z,na,G0);e&&(ce.x=e.x,ce.z=e.z);const t=jo(ce.x,ce.z);ce.y=Xe(ce.y,Math.max(t+1.4,ur(ce.x,ce.z,na)),32e3),D=ae=Xe((ce.y-t)/K0,5.5,32e3),D>=Qo&&(Q=1.5707);const o=D*Math.cos(Q);$=ce.x-o*Math.sin(K),O=ce.z-o*Math.cos(K)}function t0(e,t){fe=!1,ba.x=$,ba.z=O,F3(ba,K,e,t),ge&&(ss.x=$,ss.y=jo($,O)+1.7,ss.z=O);const o=ge&&q0(ss,ba.x,ba.z,na,G0,Et==null?void 0:Et.walkObstacles(ss,ba,Le,Wa,so));$=o?o.x:ba.x,O=o?o.z:ba.z}let tm=-1/0,ti;function om(e,t){tm=performance.now(),e*e+t*t>16&&Us(performance.now());const o=2*D*Math.tan(W.fov*Math.PI/360)/V;t/=Math.max(.22,Math.sin(mc())),t0(e*o,t*o)}function Z0(e,t,o,a=0,n=t,i=o){var l;if(Ie){Di(e),K+=a;return}if(se){Di(e),jc(a+(n-t)*.004,(i-o)*.004);return}e!==1&&(ti??(ti=D)),Math.abs(e-1)>.001?fh(performance.now()):Math.abs(a)>.004&&Us(performance.now()),t-=Li,o-=Ii;const r=(l=W.view)!=null&&l.enabled?W.view.offsetY:0;o+=r,i+=r,n-=Li,i-=Ii;const s=B2(t,o,B,V,K,mc(),W.fov);if(K+=a,ae=Xe(D*e,5.5,32e3),!fe){const f=B2(n,i,B,V,K,mc(ae),W.fov);$+=s[0]*D-f[0]*ae,O+=s[1]*D-f[1]*ae}D=ae}const ir=Ex(Z0);for(const e of["pointerdown","wheel","keydown","gesturestart"])window.addEventListener(e,()=>Fs++,{capture:!0,passive:!0});for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,ir.flush,!0);let Ge=null;Ee.addEventListener("wheel",e=>{if(e.preventDefault(),Ge)return;const t=Qp(e,Ie),o=e.deltaMode===1?16:e.deltaMode===2?V:1,a=e.deltaX*o,n=e.deltaY*o;if(se){e.ctrlKey||e.metaKey?Di(Math.exp(n*.01)):jc(-a*.004,-n*.004);return}if(t==="pinch"){ir.push(n*.01,e.clientX,e.clientY,D);return}ir.flush(),t==="look"||Ie&&t==="orbit"?Wc(a*.008,-n*.003):t==="orbit"?(K+=a*.004,Q=W0(Q,-n*.003)):t==="pan"?om(a,n):Di(Math.exp(n*.0018))},{passive:!1});const am={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==Ee&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(Dt.size>=2||[...Dt.values()].some(t=>t.pointerType==="touch"))&&(Ge={scale:1,rotation:0,x:e.clientX??B/2,y:e.clientY??V/2}))},am);window.addEventListener("gesturechange",e=>{if(!Ge)return;e.preventDefault();const t=e.scale>0?e.scale:Ge.scale,o=Number.isFinite(e.rotation)?e.rotation:Ge.rotation;ir.push(Math.log(Ge.scale/t),Ge.x,Ge.y,D),o!==Ge.rotation&&Z0(1,Ge.x,Ge.y,(o-Ge.rotation)*Math.PI/180),Ge.scale=t,Ge.rotation=o},am);window.addEventListener("gestureend",()=>Ge=null,!0);window.addEventListener("blur",()=>{Ge=null,Dt.clear()});Ee.oncontextmenu=e=>e.preventDefault();let Dt=new Map,sr=0;("GestureEvent"in window||!CSS.supports("touch-action","none")||!CSS.supports("overscroll-behavior","none"))&&(Ee.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1}),Ee.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}));Ee.onpointerdown=e=>{Ee.title&&(Ee.title=""),e.pointerType==="touch"&&(Ge=null),Ee.setPointerCapture(e.pointerId),Dt.set(e.pointerId,e),sr=Dt.size>1?10:0,T("#finder").hidden=T("#source").hidden=!0};Ee.onpointermove=e=>{const t=Dt.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;const n=nm(e);Ee.style.cursor=n?"pointer":"grab";const i=n!=null&&n.stop?n.stop[2]+" · Watch stop":"";Ee.title!==i&&(Ee.title=i);return}let o=e.clientX-t.clientX,a=e.clientY-t.clientY;if(sr+=Math.abs(o)+Math.abs(a),Dt.size>1){if(Dt.size>2){Dt.set(e.pointerId,e);return}let n;for(const r of Dt.values())r!==t&&(n=r);const i=Cx(t,n,e,n);if(i&&!Ge){const{scale:r,rotation:s,startX:l,startY:f,endX:c,endY:u}=i;Z0(r,l,f,s,c,u)}sr+=10}else se?jc(o*.005,a*.005):!Ie&&e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(K-=o*.006,Q=W0(Q,a*.005)):Ie?Wc(-o*.005,a*.005):om(-o,-a);Dt.set(e.pointerId,e)};function R7(e,t,o,a){const n=Es[La]??(Es[La]={});n.x=e,n.y=t,n.stop=o,n.label=a?Math.min(69,o[2].length*3.1):0,La++}function U7(e){let t,o=e.pointerType==="touch"?20:11;for(let a=0;a<La;a++){const n=Es[a],i=Math.abs(n.x-e.clientX+Li),r=e.clientY-Ii-n.y,s=n.label&&i<n.label&&Math.abs(r-17)<8?Math.min(7,Math.abs(r-17)+i*.06):Math.hypot(i,r);s<o&&(t=n,o=s)}return t}async function j7(e){const t=++Fs,o=Le.find(l=>l.id===Se);if(!o)return;const{mode:a,line:n,id:i}=o,r=[e.stop];for(let l=0;l<La;l++){const f=Es[l];f!==e&&Math.hypot(f.x-e.x,f.y-e.y)<7&&r.push(f.stop)}if(Me||await Q0(),!!(t===Fs&&Se===i&&o.line===n)){if(!Me)return ca("Stop data unavailable. Try again.");Me.inspect(r,a,n,()=>Fs)}}function nm(e){return Yo.find(t=>Math.abs(t.x-e.clientX+Li)<t.w&&Math.abs(t.y-e.clientY+Ii)<(t.h||20))??U7(e)}Ee.onpointerup=e=>{if(Dt.delete(e.pointerId)&&!se&&sr<6&&!e.button){const t=nm(e);if(t!=null&&t.stop&&!(X!=null&&X.active))return j7(t);const o=t==null?void 0:t.id;if(o&&typeof o=="object")return Me.pick(o);if(X!=null&&X.active&&!o)return;o&&(X==null||X.close()),Bt(o)}};Ee.onlostpointercapture=Ee.onpointercancel=e=>{Dt.delete(e.pointerId)&&(sr=10)};function ca(e){let t=T("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}const oi=e=>T("#help-"+e).content.textContent;T("#help").onclick=()=>{var n,i;const e=T("#source");if(!e.hidden&&e.querySelector("button"))return e.hidden=!0;const t=matchMedia("(pointer: coarse)").matches,o=se||Ie?"look around":"pan";if(ca([oi(t?"touch":Y0?"mac":"mouse").replace("ACTION",o),t&&!se&&"Choose Walk or Fly. Use the left stick to move and swipe the view to look around. Push the stick fully to speed up.",!t&&!se&&oi("move").replace("KEYS",bf()),!t&&oi("keys"),oi(se?"ride":"map"),oi("counts")].filter(Boolean).join(" ")),t&&!ge&&!se){const r=document.createElement("button");r.textContent="Walk at street level",r.onclick=()=>{e.hidden=!0,et(!0,!0)},e.prepend(r)}if(!t&&!se){const r=e.firstChild;(i=(n=navigator.keyboard)==null?void 0:n.getLayoutMap)==null||i.call(n).then(s=>{r.data=r.data.replace(bf(),()=>bf(s))}).catch(()=>{})}const a=document.createElement("button");a.textContent=Ie?"Switch to pan":"Look around",a.onclick=()=>{et(!Ie),e.hidden=!0},se||e.prepend(a),Qm(e)};T("#status").onclick=()=>ca(oi(Wo?"recording":ua?"crossing":je?"live":"replay"));T("#search").onclick=()=>{Zt("search"),Me==null||Me.clear(),T("#finder").hidden=!T("#finder").hidden,!T("#finder").hidden&&(T("input").focus(),Vc())};T("input").oninput=Vc;function Vc(){if(Me)return Me.results();Q0()}function im(){const e=fe&&Le.find(a=>a.id===Se),t=e||(Ie&&!ge?ce:{x:$,z:O}),o=e?e.mode+" "+e.line:ge?"on foot":Ie?"below camera":"map centre";return{x:t.x,z:t.z,name:"My location · "+o}}function Q0(){return ju??(ju=Je(async()=>{const{createFinder:e}=await import("./finder-zmCsd9Dm.js");return{createFinder:e}},__vite__mapDeps([26,20,16,21,2,1,3,27])).then(({createFinder:e})=>{Me=e({stationViews:sm,harborViews:Dp,districtViews:Rp,streetViews:jp,cities:rm,colors:qo,limits:Qt,project:pr,goToPlace:J0,board:zn,myLocation:im,state:()=>({vehicles:Le,time:ea,online:je,x:$,z:O,w:B,h:V,history:la}),followService(t){Bo(""),Bt(t.id),fe=!0,gr(t)}}),T("#finder").hidden||Me.results(Be.get("stop"))}).catch(()=>{ju=null,T("#results").textContent="Search unavailable. Try again."}))}function sm(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*V/B)),.12,.064,8.6],["Railway clock",190.34,361.61,B<V?58:52,.415,B<V?.71:.88,38.3],["Station forecourt",141,405,30,B<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,B<V?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,B<V?24:15,1.29,.155,1.62],["Station lantern bearers",B<V?124.65:125.76,401.67,B<V?11.6:10.8,-.34,B<V?.78:.91,8.52],["Station · Hall windows",191.45,348.35,B<V?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,B<V?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,B<V?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,B<V?361.59:361.66,B<V?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,B<V?361.72:361.66,B<V?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,B<V?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,B<V?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,B<V?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,B<V?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",B<V?238.25:235,B<V?419.45:420,B<V?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2],["Lasipalatsi · H0101",-68.6,430.4,16,.7,.116,2.45]]}function J0(e,t,o,a,n,i){et(!1),pn=!1,Bo(""),$=e,O=t,ae=o,Vo=i?{x:e,z:t,height:i}:null,a!==void 0&&(K=a),Q=n??(a===void 0?.76:.39),Fa=-1/0}let Ja,ea,If,Wu,Vu;T(".speed-history").onclick=async()=>{const e=Se,t=je;try{const{recorder:o}=await Je(async()=>{const{recorder:n}=await import("./recorder-2Bcxcf-s.js");return{recorder:n}},__vite__mapDeps([28,21,16,2,1,3,29]));if(Se!==e||je!==t||St)return;const a=la(e,t);if(!a||document.querySelector("#recorder"))return;o(a,Ja,t,Ec(a.pose),qo[a.mode],n=>{var i;return je&&Se===e&&!St&&((i=la(e,!0))==null?void 0:i.pose.line)===n})}catch(o){console.error(o),ca("Trip recorder unavailable")}};const ed=T("#shuffle");ed.prepend(hr(My));let Sa=0;function zn(e){X==null||X.close();const t=e??r7(Le,Ja,Le.find(o=>o.id===Se));if(!t){ed.hidden||T("#finder").hidden?ca("No moving services near central Helsinki right now."):T("#shuffle small").textContent="No nearby rides yet · Try again";return}Ti(),pn=!1,Bo(""),Bt(t.id),T("#finder").hidden=T("#source").hidden=!0,T("input").blur(),Fa=-1/0,Sa=1,Cn(!0,!0,!0),D=ae}ed.onclick=()=>zn();let X,Df=!1;const o0=T("#trips");async function rr(e=!1,t,o=!1){if(X!=null&&X.active&&!e)return X.close();if(!Df){Me==null||Me.clear(),Df=!0,o0.setAttribute("aria-busy","true"),T("#finder").hidden=T("#source").hidden=!0,T("input").blur(),Ti();try{X??(X=(await Je(async()=>{const{excursions:a}=await import("./excursions-D9oW_x_4.js").then(n=>n.e);return{excursions:a}},__vite__mapDeps([30,31]))).excursions({myLocation:im,history:la,colors:qo,icons:_p,modes:Fc,state:()=>({vehicles:Le,selected:Se,online:je,time:ea,w:B,h:V}),project:(a,n)=>ai(a,n,H(a,n)+5),view:(...a)=>{J0(...a),D=ae,Jo=V0(Vo,$,O,D),ar()},walk:(a,n,i)=>{X.close(),Bo(""),et(!0,!0),$=a,O=n,K=i,Fa=-1/0,ar()},ride:a=>{const n=Le.find(i=>i.id===a);return n?(n.mode==="metro"?(Bo(""),Bt(n.id),fe=!0,gr(n)):zn(n),!0):!1},board:()=>zn()})),X.open(e,t,o)}catch(a){console.error(a),ca("Side trips could not load. Please reload the map.")}finally{Df=!1,o0.removeAttribute("aria-busy")}}}o0.onclick=()=>rr();T("#punch").onclick=()=>rr(!0);const Bu=Be.get("challenge");/^[a-z0-9]{1,12}$/i.test(Bu??"")?window.addEventListener("load",()=>rr(!1,Bu),{once:!0}):Be.get("sheet")==="1"&&window.addEventListener("load",()=>rr(!1,null,!0),{once:!0});document.addEventListener("click",e=>{var t,o;X!=null&&X.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&X.close()},!0);window.addEventListener("keyup",Ht.release);for(const e of["blur","focusin","visibilitychange"])window.addEventListener(e,Ht.clear,!0);window.onkeydown=e=>{var t,o,a,n;if(!(e.defaultPrevented||e.isComposing||e.target.isContentEditable||(o=(t=e.target).matches)!=null&&o.call(t,"textarea,select"))&&((e.key==="Escape"||e.metaKey||e.ctrlKey||e.altKey)&&Ht.clear(),!(e.key==="Escape"&&e.repeat))){if(e.key==="Escape"&&!T("#finder").hidden){e.preventDefault(),T("#finder").hidden=!0,T("#search").focus({preventScroll:!0});return}if(!e.repeat&&!e.altKey&&e.target.tagName!=="INPUT"&&(e.key==="/"&&!e.metaKey&&!e.ctrlKey||(e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==="k")){e.preventDefault(),T("#finder").hidden&&T("#search").click(),T("input").focus(),T("input").select();return}if(!(e.key!=="Escape"&&((n=(a=e.target).closest)!=null&&n.call(a,"#finder")))){if(e.key==="Escape"&&et(!1),!(X!=null&&X.active)&&e.target.tagName!=="INPUT"&&!e.altKey&&!e.metaKey&&!e.ctrlKey){if(e.code==="KeyE"&&!e.repeat&&T("#finder").hidden&&T("#source").hidden&&(ge?Et!=null&&Et.boardNearest():se&&(Kt!=null&&Kt.exit()))){e.preventDefault();return}if(Ht.press(e,se)){!e.repeat&&!Ie&&!se&&!e.code.startsWith("Arrow")&&et(!0),Ti(),e.preventDefault();return}if(!se&&e.key.toLowerCase()==="l"&&!e.repeat)return Ti(),T("#source").hidden=!0,et(!Ie)}if(e.key==="Escape"&&(X!=null&&X.active))return X.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return rr(e.key.toLowerCase()==="t");e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&zn()}e.key==="Escape"&&(T("#finder").hidden=T("#source").hidden=!0,Bt(null))}}};const rs=new F;function ai(e,t,o=4,a={}){return rs.set(e,Z?0:H(e,t)+o,t).project(W),a.x=(1+rs.x)*B/2,a.y=(1-rs.y)*V/2,a.visible=rs.z<1&&rs.z>0,a}const rm=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...pr(t,o)]),q7=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...pr(t,o)]);function lm(e){return!Z&&D<850&&e.mode!=="metro"}const ls=Y4();let Ef=!0;const Ff=[],Ka=[],ll=[],cl=[],Rf=[],cs=new Set,W7={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},fl=new Map;function V7(e){let t=fl.get(e);return t===void 0&&(t=Math.max(18,ze.measureText(e).width/2+10),fl.size>=1024&&fl.clear(),fl.set(e,t)),t}function dl(e,t,o,a,n,i){var s;const r=Rf[s=Yo.length+Ka.length]??(Rf[s]={});r.x=t,r.y=o,r.w=a,r.h=i,r.id=n,e.push(r)}function B7(e,t,o){if(La=0,se||X!=null&&X.quiet||Oe!==null||Ci!==null){Ef||(ze.clearRect(0,0,B,V),Yo.length=0,cs.clear(),Ef=!0);return}if(Ef=!1,ze.clearRect(0,0,B,V),ze.textAlign="center",ze.textBaseline="middle",ll.length=0,Me!=null&&Me.map)return Yo.length=Ff.length=Ka.length=0,cs.clear(),Me.map.draw(ze,ai,xn,B,V,$,O,Yo,dl);if(D>720)for(let[s,l,f]of Z?rm:q7){let c=ai(l,f,35);c.visible&&c.x>=-130&&c.x<B+130&&c.y>=-60&&c.y<V+60&&(Z||ls.district(ze,c.x,c.y,s),ll.push({...c,name:s}))}e&&s7(ze,ai,e,qo[t.mode],D,lm(t),B,V,R7),Yo.length=Ka.length=0;let a=0;const i=Math.max(130,D*1.35)**2,r=ct.smoothstep(D,215,285);for(let s of o){if(Wa&&s.mode!==Wa)continue;const l=(s.x-$)**2+(s.z-O)**2;if(!Z&&s.id!==Se&&l>i)continue;const f=cl[a]??(cl[a]={p:{},v:null,index:a,priority:0,opacity:1}),c=ai(s.x,s.z,4,f.p);if(!c.visible||c.x<0||c.x>B||c.y<0||c.y>V||D<220&&s.id!==Se&&s.mode!=="metro"&&Ix(W.position,s.x,H(s.x,s.z)+4,s.z,na)||(f.priority=s.id===Se?2:Number(cs.has(s.id)),f.opacity=Z||s.id===Se?1:1-ct.smoothstep(l/i,.62,1),f.opacity<.05))continue;f.v=s,a++;const u=qo[s.mode];if(Z){ls.regional(ze,c.x,c.y,W7[s.mode]),dl(Ka,c.x,c.y,6.5,s.id,6.5);continue}if(s.mode==="metro"){ze.globalAlpha=f.opacity;const d=s.id===Se?9:6;ze.fillStyle=u,ze.strokeStyle="white",ze.lineWidth=2,ze.beginPath(),ze.arc(c.x,c.y,d,0,Math.PI*2),ze.fill(),ze.stroke(),dl(Ka,c.x,c.y,d+3,s.id,d+3);continue}r&&(ze.globalAlpha=f.opacity*r,ls.dot(ze,c.x,c.y,u))}if(ze.globalAlpha=1,Z)for(const s of ll)s.y+=K4(s,Ka),ls.city(ze,s.x,s.y,s.name);cs.clear(),Q4(Ff,cl,a),ze.font="bold 14px Arial";for(let{v:s,p:l,opacity:f}of Ff){const c=qo[s.mode],u=s.id===Se;let d=l.x,h=l.y-(u&&s.mode!=="metro"?Math.max(57,Math.min(V*.32,V*so(s.mode)[0]*.63/D)):37),m=V7(s.line);if(!u&&Z4(ll,Yo,d,h,m,D>5e3)||h<20||d<m||d>B-m||!u&&(h<100&&(d<280||d>B-285)||h>V-110&&Math.abs(d-B/2)<340||d>B-96&&Math.abs(h-V/2)<238))continue;Z||(ze.globalAlpha=f),cs.add(s.id),dl(Yo,d,h,m,s.id);const p=s.mode==="metro";if(!Z||u){ze.fillStyle=c;const v=p?l.y-6:ct.lerp(h+22,l.y,r);ze.fillRect(d-.8,h,1.6,v-h)}ls.badge(ze,d,h,m,c,u,Z,s.line,p)}ze.globalAlpha=1,Z||Me==null||Me.draw(ze,ai,xn),Yo.push(...Ka)}const Ia=ry(We,ve,T("#portrait"),k7,Cp.prepare,()=>Gt),kt={};let Fa=-1/0,Uf,jf=0,qf=0,Bl={angle:0,lift:0},Ma=0;function a0(e){var Tn,ha,Ln,No;Ht.active&&(Oe!==null||X!=null&&X.active||document.hidden)&&Ht.clear();const t=Ht.active||(no==null?void 0:no.active)||Oe!==null||fe||Dt.size>0||Ge!==null||Math.abs(D-ae)>.001*D||Vt(e),o=hc.rate(e,t,D);if(document.hidden||!hc.ready(e,o)){jl.tick(e,!document.hidden),!document.hidden&&!Z&&Tu(ve,W,!0),requestAnimationFrame(a0);return}jl.tick(e,!1),ye==null||ye.begin(e,o,Sa),Ve.value=e*.001,ir.step(e-Ma),no!=null&&no.active&&(Us(e),no.move(Math.min(50,e-Ma),ge?t0:qu,ge,D)),Ht.active&&(Us(e),Ht.step(e-Ma,D,ge?t0:qu,Kp,ge)),Oe===null?Uf=void 0:Uf??(Uf=e);const a=Oe!==null&&(Oe>0||Ap()||e-Uf>3200),n=T7(e,a&&!document.hidden);Oe!==null?(Oe+=n,[$,O,D,Q,K]=_x(Oe),D*=Xe(.85*V/B,1,1.85),ae=D):D+=(1-Math.exp(-11.9*Math.min(.09,(e-Ma)*.001)))*(ae-D);const i=Ie&&!ge;i&&F7();const r=D<2e3&&!Z&&!Se&&!(X!=null&&X.active)&&!Ul&&T("#finder").hidden,s=o<=12&&r,l=s&&D>850&&D<1550&&Q>=.54?il.planes:null,f=b7(e,$,O,r?D:0,!s,l,fe&&Se?je:void 0),c=f.local;Le=f.vehicles,(f.online!==je||!ea&&f.time)&&(Jn=0),je=f.online,ea=f.time,Ja=Math.floor(ea),ye==null||ye.mark(3),Ul&&Le.length&&(Ul=!1,Bt(Wo||Le[0].id),Cn(!!Wo||Z1||ua&&Be.get("view")==="deck",_7,Z1,P7),D=ae);let u=Le.find(ee=>ee.id===Se);const d=!!St;if(fe&&Se&&je&&Vl&&(!f.connected||!u||ea-u.time>12)?(wi??(wi=e),e-wi<6e4?(St??(St={...Vl.pose,speed:null,delay:null,doors:null,acceleration:null}),u?Le[Le.indexOf(u)]=St:Le.push(St),u=St):(Bt(null),u=null,ca("No new reports from this vehicle. Ride ended."))):(u&&fe&&je&&(Vl=la(u.id,!0)),wi=St=null),d!==!!St&&(Jn=0,If=Cf=-1),(e-Jn>500||!Jn)&&(Jn=e,f.time)){const ee=e4(f.time*1e3);T("time").textContent!==ee&&(T("time").textContent=ee);const at=St?"Reconnecting":je?"Live":"Replay";T("#status").textContent!==at&&(T("#status").textContent=at),T("#status").classList.toggle("live",je&&!St);for(const ne of Fc)Lf[ne]=0;for(const ne of Le)Lf[ne.mode]++;for(const ne of T("nav").children){const Ce=String(ne.dataset.mode?Lf[ne.dataset.mode]:Le.length);ne.lastChild.textContent!==Ce&&(ne.lastChild.textContent=Ce)}}Se&&!u&&Bt(null);const h=Ec(u),m=Math.floor(e/250);if(u){const ee=u.mode!=="bus"&&u.mode!=="tram"&&u.mode!=="train";if(rl("#chase",u.mode==="metro"),rl("#cab",ee),rl("#seat",u.mode==="metro"),rl("#alongside",ee&&u.mode!=="ferry"),fe){if(se&&!At&&!(rt&&(u.mode==="ferry"||u.mode==="train"))){const ne=-u.angle*Math.PI/180,zt=(u.mode==="ferry"?ne+Gp():rt&&or?ne-Wp:Lx(rt?ne+2.225:ne,K,ae,n7(u.x,u.z,ae,rt),rt?(I,ue)=>Number.isFinite(na(u.x+I,u.z+ue)):void 0))-K,In=Math.atan2(Math.sin(zt),Math.cos(zt)),_t=Xe((e-Ma)*.001,0,.1);K+=Xe(In*(1-Math.exp(-_t*5)),-1.7*_t,1.7*_t)}if($=u.x,O=u.z,se&&!rt&&u.mode==="train"){const ne=-u.angle*Math.PI/180,Ce=((Tn=u.railOffsets)==null?void 0:Tn[2])??0;$+=Math.sin(ne)*24+Math.cos(ne)*Ce,O+=Math.cos(ne)*24-Math.sin(ne)*Ce}}if(Cf!==m||!T("#line").textContent||T("#line").dataset.id!==u.id){Cf=m,At&&(Kt==null||Kt.refresh(m));const ne=T("#line"),Ce=N1[u.mode]+"  "+u.line;ne.dataset.id!==u.id&&(ne.dataset.id=u.id),ne.textContent!==Ce&&(ne.textContent=Ce,ne.style.color=qo[u.mode]);const zt=T("#info h2"),In=T("#info p");zt.textContent!==u.to&&(zt.textContent=u.to);const _t=(u.speed==null?"—":Math.round(u.speed*3.6))+" km/h";mn&&ne.dataset.speed!==_t&&(ne.dataset.speed=_t);const I=_t+"   ·   Vehicle "+u.id+(At?lt&&!go?" · Passenger":u.mode==="ferry"?" · Bridge":u.mode==="train"&&!go?" · Simulated carriage":" · Simulated driver":h?" · Estimated route":"");In.textContent!==I&&(In.textContent=I)}if(St&&!d&&(T("#telemetry").hidden=!1,T(".speed-history").disabled=!0,T("#speed-path").setAttribute("d",""),T(".timing strong").textContent="Last known position",T(".timing small").textContent="Waiting for a report"),!St&&(If!==Ja||Wu!==u.id||Vu!==je)){If=Ja,Wu=u.id,Vu=je;const ne=la(u.id,je),Ce=c7(ne.points,ne.cursor,Ja),zt=Ja-u.time;T("#telemetry").hidden=!Ce.path&&!Number.isFinite(u.delay),T(".speed-history").disabled=!Ce.path,T(".speed-history").style.color=qo[u.mode],T("#speed-path").setAttribute("d",Ce.path),T("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/Ce.scale+")"),T(".timing strong").textContent=zt>9?"Stale report":zt<0?"Awaiting data":l7(u.delay),T(".timing small").textContent=zt>9?zt+" s behind":f7(u.doors)||"vs schedule"}const at=se?"Unlock":fe?"Stop following":"Follow vehicle";T("#follow").textContent!==at&&(T("#follow").textContent=at)}if($=Xe($,Qt[0]+100,Qt[1]-100),O=Xe(O,Qt[2]+100,Qt[3]-100),(D>2700||ae>=(mn?1800:Qo))&&Bp(),ql&&(J1()||s&&Vp())){try{On=ql(),D<Qo&&On($,O,Qo,K,B,V)}catch(ee){console.warn("Regional map unavailable",ee)}ql=null}const p=D>=Qo+(Z?0:100)&&!!On;p!==Z&&(Z=p,document.body.classList.toggle("regional",Z),Fa=-1/0),!Z&&On&&(s||J1())&&On.resume();const v=rt&&(u==null?void 0:u.mode)==="train",g=v&&!At,x=rt&&(u==null?void 0:u.mode)==="ferry",y=(lt||v&&At)&&u&&(x||Ia.ready(u.mode))&&D<105,w=ge?68*xc:i?Jp:(g?54:y?B<V?86:74:45)*gc,b=ge||i&&D<30?.12:y||g?.169:1;(W.fov!==w||W.near!==b)&&(W.fov=w,W.near=b,W.updateProjectionMatrix());const z=!Ie&&!y&&!g&&!x&&Se&&!Z&&B<660&&V>B?Math.min(V*.19,154):0;z&&!((ha=W.view)!=null&&ha.enabled)?W.setViewOffset(B,V,0,z,B,V):!z&&((Ln=W.view)!=null&&Ln.enabled)&&W.clearViewOffset();const k=!Ie&&!fe&&!se&&Oe===null&&D<600;if(pn&&k&&D*Math.sin(Q)<70){const ee=D*Math.cos(Q),at=$+ee*Math.sin(K),ne=O+ee*Math.cos(K);if(Math.abs(at-W.position.x)+Math.abs(ne-W.position.z)>1e-5){const Ce=q0(W.position,at,ne,na,G0);Ce&&($+=Ce.x-at,O+=Ce.z-ne)}}if(pn=k&&(pn||Math.abs(ae-D)<.01),ge){const ee=Ux($,O,na,jo);ee===!1?(et(!0),ca("No open ground nearby. Try Walk over a street or square.")):ee&&($=ee.x,O=ee.z)}const S=Z?0:H($,O),M=v?Cv(u,so(u.mode)[0],H,B<V,y?go?"driver":lt?"seat":"window":qp==="side"?"side":"roof"):x?_v(u,Ve.value,S,y?go?"bridge":"bench":"deck"):At&&u?Pv(u,so(u.mode)[0],B<V,H,y,y&&!go):null;M&&(K=M.yaw),Bl=Ie?{angle:ge?-Ei:Q,range:D,lift:0}:v||x||y?{angle:M.pitch,range:M.distance,lift:0}:Tx($,O,K,(M==null?void 0:M.pitch)??mc(),(M==null?void 0:M.distance)??D,fe,(ee,at)=>Math.max(0,na(ee,at,!!fe)-S),Bl,(e-Ma)*.001,(ee,at)=>(fe?H:jo)(ee,at)-S);const A=1-Math.exp(-.01046*Math.min(90,e-Ma));Ma=e;const{angle:P,range:_}=Bl;W.position.set($+_*Math.cos(P)*Math.sin(K),S+_*Math.sin(P),O+_*Math.cos(P)*Math.cos(K));const L=V0(Vo,$,O,_);Jo+=(L-Jo)*A,Math.abs(Jo-L)<.001&&(Jo=L);const C=rt?-u.angle*Math.PI/180:0,E=M?0:rt&&or?1.6-so(u.mode)[0]/2:rt?Dx(K-C,_*Math.cos(P),B/V,so(u.mode)[0],u.mode==="bus"?3.37:so(u.mode)[1],u.mode==="bus"?.34:.65):0;ge?(Et==null||Et.update(e,$,O,K,em,E7),W.position.set($,jo($,O)+1.7,O),W.rotation.set(Ei,K,0,"YXZ")):i?(W.position.copy(ce),W.rotation.set(-Q,K,0,"YXZ")):M?W.lookAt($+M.aim.x,S+M.aim.y,O+M.aim.z):W.lookAt($+Math.sin(C)*E,S+(rt?1.35:se?u.mode==="ferry"?4.1:1.8:Jo),O+Math.cos(C)*E),se&&(Ds||nr)&&(is.setFromQuaternion(W.quaternion,"YXZ"),is.y+=Ds,is.x=Xe(is.x+nr,-1.52,1.52),W.quaternion.setFromEuler(is)),W.updateMatrixWorld(),ye==null||ye.mark(4);const j=s&&D>850&&e>6500?640:180;if(Sa!==1&&e-Fa>j){const ee=Q5(e,$,O,D,fe?u:null,h,i?W:null,fe&&M&&u&&!St?la(u.id,je):null,ea);o7($,O,Gt,Z?D:Math.min(D,Qo-1),W,ve,ee),J5(e),Fa=e}ye==null||ye.mark(5);const N=M?Math.atan2(W.position.x-$-M.aim.x,W.position.z-O-M.aim.z):K;T("#north svg").style.transform="rotate("+(N+Ds)+"rad)";const J=Z||Q>1.5?"3D":"2D";T("#tilt").textContent!==J&&(T("#tilt").textContent=J);let Y=_*.828/V,q=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(ee=>ee/Y>45)||1e3;const ie=Math.round(q/Y)+"px";T("#scale").style.width!==ie&&(T("#scale").style.width=ie);const Mt=q<1e3?q+" m":q/1e3+" km";T("#scale").textContent!==Mt&&(T("#scale").textContent=Mt),Z||ye==null||ye.gpu();let Rt,ot;if(!Z){b5(kt,$,O,_,W.position),I3(kt.x,kt.z,kt.range),Tp(kt.x,kt.z,kt.range,dc),il.setFromProjectionMatrix(C7.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));const ee=D4(W,D,Gt,e);ot=Jg(kt.x,kt.z,kt.range,e*.001,W.position,void 0,il,ee),Rt=Cp(kt.x,kt.z,kt.range,e*.001,c,W.position,ot,il,ee,s?1/o:0)}S7(e,W,Le,y,Z,Rt,ot,y&&u,Kt==null?void 0:Kt.nextStop),Z||Ey(kt.x,kt.z,kt.range,Gt,ve.domElement.height,W.position),Z||j4(ve,We,$,O,D,Ac()||Sa===1),ye==null||ye.mark(6);const Ut=At&&!y&&!x&&!v&&M;if(Lv(ve,We,Ut?$+M.aim.x:$,Ut?O+M.aim.z:O,D,Gt,e,!Sa&&fe&&u&&!Z&&u.mode!=="metro",!!Ut),Ia.instruments(y||(u==null?void 0:u.mode)==="train"&&D<105?u:null,h,m*.25),Ia(c,Wa,u,$,O,D,y,W,Z,se||X0||V<=650),M7(!se&&h&&lm(u)?h:null,u&&qo[u.mode],ve.domElement.height/V),Sa&&++Sa>2&&(Sa=0),ye==null||ye.mark(7),Z)On($,O,D,K,B,V,!0);else{V4(c,Wa,$,O),A7(W,e*.001),fg(ve,We,W,D,Gt,e,se&&(u==null?void 0:u.mode)==="ferry"),E4(ve,We,Ia.mirror),Zg();const ee=o<=12&&D>850&&e>5500;Tu(ve,W);const at=ti!==void 0&&D<2300&&Math.abs(D-ti)<=.002*ti,ne=(ti!==void 0?at:Ht.active||e-tm<55)&&!fe&&Oe===null&&D>850,Ce=!ve.sceneSamples&&D>=22&&o>=30,zt=!ee&&(D>850||Ce)&&e>5500&&!fe&&Oe===null&&!Ht.active&&!Ge&&!Dt.size;h5(ve,We,W,Gt,ee?e:0,ne?e:0,zt?e:0,D>850?100:46)}if(ti=void 0,ye==null||ye.mark(8),B7(h,u,c),X!=null&&X.active&&X.frame(e),ye==null||ye.mark(9),ye==null||ye.finish(Z,D,$,O),e>2700&&!Z){const ee=jl.sample(e,o<60);ee!==Gt&&!Vt()&&(Gt=ee,Op())}if(++jf&&e-qf>1e3){const ee=Math.round(jf*1e3/(e-qf));o>=60&&Zm(ee,je),T("#fps").textContent=ee+" FPS"+(o<=15?" · idle":""),e>1500&&(!Wl||!e0||!pc)&&!Z&&((No=window.requestIdleCallback)==null||No.call(window,I7)),!_i&&e>5e3&&ee>=11&&o===12&&D<1750&&!Z&&!Vt()&&tv($,O,D,()=>!document.hidden&&!Vt()&&Oe===null&&!fe&&!Z),jf=0,qf=e,T("#finder").hidden||(T("#results").children.length?Me==null||Me.refreshSaved():Vc())}requestAnimationFrame(a0)}if(!Rc&&!ua&&!Wo&&(uc==="day"||uc==="night")){const e=Be.get("view"),t=sm(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks","lasipalatsi"],a=Ep?Dp():Fp?Rp:Up?jp:null,n=a?(a.find(([i])=>i===e)??a[0]).slice(1):t[o.indexOf(e)]??t[0];J0(...n.slice(1)),D=ae,Jo=V0(Vo,$,O,D)}Xh().then(N7);function N7(){var o;const e=Be.get("stop"),t=Be.get("appUpdate");t&&Q0().then(()=>Me==null?void 0:Me.recover(t)),e&&(e==="nearby"||new RegExp("^\\p{L}{1,2}\\d{4}(?:-\\d{7})?$","u").test(e))&&!Rc&&!Wo&&!ua&&(T("input").value=e,T("#finder").hidden=!1,Vc()),y7()&&Ia.prepareOpening(),ve.extensions.has("KHR_parallel_shader_compile")&&Tc(ve,We,W,Gt),(o=window.requestIdleCallback)==null||o.call(window,()=>{!document.hidden&&!Vt()&&Ia.warmCabins()}),ix(Pt,Ia.openingLandmarks),gg(Pt),requestAnimationFrame(a=>{a0(a),ah(),setTimeout(()=>{$1=kv(Pt)},0),setTimeout(()=>{Pt.add(wv())},0)})}export{lr as A,Y7 as B,K7 as C,hr as D,xy as R,My as S,Sy as T,Py as X,Je as _,we as a,be as b,Pn as c,me as d,U as e,sh as f,cr as g,H as h,ke as i,p5 as j,fa as k,Q7 as l,a3 as m,Po as n,b6 as o,l7 as p,og as q,i1 as r,Z7 as s,Zt as t,dt as u,e4 as v,X7 as w,f7 as x,J7 as y,jy as z};
