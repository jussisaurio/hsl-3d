const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/overview-fkshDv2o.js","assets/three-ova6ty7_.js","assets/mqtt-Bl5e9DQA.js","assets/overview-B-YMMjus.css"])))=>i.map(i=>d[i]);
var e3=Object.defineProperty;var t3=(e,t,o)=>t in e?e3(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var ki=(e,t,o)=>t3(e,typeof t!="symbol"?t+"":t,o);import V0 from"/hsl-3d/assets/data-83c6d5a897035f0d3c33e9b5.js";import{D as o3,P as Dr,V as zt,a as U,W as ho,L as vt,M as Fe,b as Ge,F as Er,B as re,c as Se,d as Vt,e as tn,I as a3,R as uo,f as on,g as n3,T as Gs,h as be,i as xe,S as J,O as Rr,j as jr,k as Ve,l as Ur,U as qr,m as mc,C as ae,n as Vn,o as Oa,p as Do,q as Z,r as Nt,s as Os,t as Pe,u as mo,v as De,G as $o,E as an,w as i3,x as s3,y as Vr,z as Xn,A as $e,H as r3,J as xo,K as Bt,N as Ki,Q as vc,X as Qt,Y as Qi,Z as l3,_ as Xs,$ as le,a0 as Yn,a1 as gc,a2 as Dt,a3 as ct,a4 as kt,a5 as xa,a6 as Ys,a7 as c3,a8 as f3,a9 as d3,aa as h3,ab as u3,ac as p3,ad as xc,ae as m3,af as Hn,ag as v3,ah as g3,ai as yc,aj as wc,ak as x3,al as Nr,am as y3,an as w3}from"./three-ova6ty7_.js";import{C as b3}from"./mqtt-Bl5e9DQA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function o(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(n){if(n.ep)return;n.ep=!0;const s=o(n);fetch(n.href,s)}})();const M3="modulepreload",z3=function(e){return"/hsl-3d/"+e},S1={},bc=function(t,o,a){let n=Promise.resolve();if(o&&o.length>0){let i=function(f){return Promise.all(f.map(c=>Promise.resolve(c).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));n=i(o.map(f=>{if(f=z3(f),f in S1)return;S1[f]=!0;const c=f.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${d}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":M3,c||(u.as="script"),u.crossOrigin="",u.href=f,l&&u.setAttribute("nonce",l),document.head.appendChild(u),c)return new Promise((h,p)=>{u.addEventListener("load",h),u.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return n.then(i=>{for(const r of i||[])r.status==="rejected"&&s(r.reason);return t().catch(s)})};function Br(e){return!V0||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(V0[e]??e.slice(1))}async function Ee(e,t){const o=Br(e),a=await globalThis.fetch(o,t);return!V0||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}o3.setURLModifier(Br);"serviceWorker"in navigator&&navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e));function k3(e,t,o){const n=Math.floor(e/1216),s=Math.floor(t/1216),i=e-n*1216,r=t-s*1216,l=(u,h)=>"/ortho/"+(9327+u)+"-"+(4742+h)+".webp",f=o>=610?[l(n,s)]:[],c=Math.min(i,1216-i),d=Math.min(r,1216-r);return Math.min(c,d)<280&&Math.min(c,d)>55&&f.push(c<d?l(n+(i<608?-1:1),s):l(n,s+(r<608?-1:1))),f}let A1,P1=0,s0=!1;function S3(e,t,o,a){var i;const n=navigator.connection;if(s0||P1>=2||!window.requestIdleCallback||!((i=navigator.serviceWorker)!=null&&i.controller)||!navigator.onLine||n!=null&&n.saveData||n!=null&&n.effectiveType&&n.effectiveType!=="4g"||n!=null&&n.downlink&&n.downlink<5)return;const s=[Math.round(e/40),Math.round(t/40),o>=610].join();if(A1!==s){A1=s;return}s0=!0,window.requestIdleCallback(r=>{var l;if(s0=!1,!(r.timeRemaining()<4||!a()))for(const f of k3(e,t,o)){const c=Br(f);if(!(!c.startsWith("/hsl-3d/data/")||C1.has(c))){C1.add(c),P1++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:c});break}}})}const C1=new Set,xs=[];let Mc=-1/0,T1=-1/0,_1=-1/0;function Wr(e){Mc=e+85}function Zt(e=performance.now()){return e<Mc}function A3(e=performance.now()){return Hs(e)||Zt(e)&&e<_1?!0:(_1=e+330,!1)}function N0(e){if(Hs(e)||Zt(e)&&e-T1<125){requestAnimationFrame(N0);return}T1=e,xs.shift()(),xs.length&&requestAnimationFrame(N0)}function gt(){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(e=>{xs.push(e),xs.length===1&&requestAnimationFrame(N0)})}let zc=-1/0,B0=-1/0;function kc(e){Wr(e),e-B0>120&&(zc=e),B0=e}function Hs(e=performance.now()){return e-B0<100&&e-zc<720}function It(e,t,o,a){return e<t+(o?a:0)}function P3(e,t,o,a){return o&&It(e,a?105:63,t===2,14)?2:It(e,302,t>0,60)?1:0}function C3(e,t,o){const a=e.x-t.x*o,n=e.z-t.y*o;return Math.hypot(Math.max(-a,a-o,0),Math.max(-n,n-o,0))}function Sc(e,t,o){let a=e.size-t.size;if(!(a<=0)){for(const n of e.keys())if(!t.has(n)&&(o(n),--a===0))break}}function T3(e,t,o,a,n){const s=Math.hypot(n.x-t,n.z-o),i=Math.sqrt(Math.max(0,a*a-s*s)),r=Math.min(1,Math.max(0,(s/Math.max(1,a)-.78)/.2)),l=r*r*(3-2*r);return e.x=t+(n.x-t)*l,e.z=o+(n.z-o)*l,e.range=a+(Math.min(a,i*2+35)-a)*l,e}var hc,uc;const _3=((uc=(hc=globalThis.matchMedia)==null?void 0:hc.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:uc.matches)===!0;function Oe(e=navigator,t=_3){return Ac||t||e.hardwareConcurrency<=4||e.deviceMemory<=4}function I3(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let Ac=!1;function L3(e){const t=e.getExtension("WEBGL_debug_renderer_info");Ac=!!t&&I3(e.getParameter(t.UNMASKED_RENDERER_WEBGL))}function F3(e){const t=e?.77:1;let o=t,a=0,n=0,s=0,i=0,r,l=12e3;return{ceiling:t,sample(f,c=!1){const d=f-r;return r=f,c||!(d>0)||d>350?(s=n=a=i=0,o):(i+=d,s++,d>25&&n++,i<850||(n>=Math.max(4,s*.09)?(o=Math.max(.55,o-(n>s*.35?.15:.08)),a<3e3&&(l=Math.min(45e3,l*1.5)),a=0):(a=n<=1?a+i:0,a>=l&&o<t&&(o=Math.min(t,o+.05),a=0)),s=n=i=0),o)}}}function D3(){let e,t=0,o=1e3/60;return(a,n)=>{const s=a-e;if(e=a,!n||!(s>0)||s>250)return t=0,0;o+=.1*(Math.min(s,40)-o),t+=Math.min(s,20);const i=Math.min(1,t/650);return .001*o*i*i*(3-2*i)}}function E3(e){let t=0,o=0,a=0;return{wake(n){t=n+1300,a<30&&(o=0)},rate(n,s,i){return s||n<t?60:i>3900?8:!e&&i<110?60:i<500?30:e?10:12},ready(n,s){const i=1e3/s;return a!==s&&(o=0),a=s,n+1<o?!1:(o=(n-o>i?n:o)+i,!0)}}}const R3=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],j3=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let Pc,I1,r0,L1;function Cc(e=Date.now()){const t=Math.floor(e/36e5);return t!==I1&&(Pc??(Pc=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"})),r0=F1(t),L1=F1(t+1),I1=t),r0+(L1-r0)*(e/36e5-t)}function F1(e){let t,o;for(const a of Pc.formatToParts(e*36e5))a.type==="weekday"&&(t=a.value),a.type==="hour"&&(o=Number(a.value));return(t==="Sat"||t==="Sun"?j3:R3)[o]}function ys(e){return(e+.5)*.618033988749895%1}const ca=1216,ma=16,mt=ca/ma,co=mt+1;function U3(e,t,o){const a=new Float32Array(co*co);for(let n=0;n<co;n++)for(let s=0;s<co;s++)a[n*co+s]=o(e*ca+ma*s,t*ca+ma*n);return a}function D1(e,t,o,a,n){return e+(t-e)*a+(o-e)*n}function q3(e,t,o){const a=Math.min(mt,Math.max(0,t/ma)),n=Math.min(mt,Math.max(0,o/ma)),s=Math.min(mt-1,Math.floor(a)),i=Math.min(mt-1,Math.floor(n)),r=i*co+s,l=a-s,f=n-i;return l+f<=1?D1(e[r],e[r+1],e[r+co],l,f):D1(e[r+co+1],e[r+co],e[r+1],1-l,1-f)}const qt=40*mt+1,Zn=32*mt+1;function l0(e){const t=new Int8Array(e),o=new Int16Array(Zn*qt);let a=0;for(let s=0;s<Zn;s++){let i=0,r=0;for(let l=s*qt;l<(s+1)*qt;l++){const f=s?o[l-qt]:0;let c=t[a++];c===-128&&(c=t[a++]&255|t[a++]<<8),i=o[l]=i+f-r+c,r=f}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(let s=-22;s<10;s+=8)for(let i=-23;i<17;i+=8)n.set(i+","+s,Tc(o,i,s));return{heights:o,regions:n}}const W0=mt*8/4;function Tc(e,t,o){const a=W0+1,n=new Float32Array(a*a);if(!e)return n.fill(-2);const s=(t+23)*mt,i=(o+22)*mt,r=new Int16Array(a+1);r.fill(32767);for(let l=-1;l<a;l++){const f=i+l*4,c=Math.max(f,0),d=Math.min(Zn-1,f+4);let u=32767;for(let h=-1;h<a;h++){const p=s+h*4,m=Math.max(p,0),x=Math.min(qt-1,p+4);let y=32767;for(let g=c;g<=d;g++){const w=g*qt+x;for(let b=g*qt+m;b<=w;b++)y=Math.min(y,e[b])}const v=Math.min(r[h+1],y);r[h+1]=y,h>=0&&l>=0&&(n[l*a+h]=Math.min(v,u)*.1-2),u=v}}return n}let Ji;async function V3(e){if(typeof Worker>"u")return l0(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-qxcrSFKs.js",import.meta.url),{type:"module"}),await new Promise((o,a)=>{t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=a,t.postMessage(e,[e])})}catch{return e.byteLength?l0(e):l0(await _c())}finally{t==null||t.terminate()}}let na,N3;async function _c(){const e=await Ee("/terrain.bin");if(!e.ok)throw Error("Terrain HTTP "+e.status);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function B3(){({heights:na,regions:Ji}=await V3(await _c()))}function Ic(){return N3??(N3=B3().catch(e=>{console.warn("Terrain unavailable",e)}))}function Q(e,t){if(!na)return 0;const o=e/ma,a=t/ma,n=Math.floor(o),s=Math.floor(a),i=o-n,r=a-s,l=n+23*mt,f=s+22*mt,c=Math.max(0,Math.min(Zn-1,f))*qt+Math.max(0,Math.min(qt-1,l)),d=l>=0&&l<qt-1?1:0,u=f>=0&&f<Zn-1?qt:0,h=na[c+d]*.1,p=na[c+u]*.1;if(i+r<=1){const x=na[c]*.1;return x+(h-x)*i+(p-x)*r}const m=na[c+d+u]*.1;return m+(p-m)*(1-i)+(h-m)*(1-r)}function W3(e,t){return(Ji==null?void 0:Ji.get(e+","+t))??Tc(na,e,t)}const c0=e=>Math.min(1,Math.max(0,e)),$0=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;$0.push([e*Math.cos(o),e*Math.sin(o)])}function $3(e,t,o,a,n=Q){const{x:s,y:i,z:r}=e.position,l=e.matrixWorld.elements,f=(w,b)=>(w*l[0]+b*l[2])/Math.sqrt(64+w*w+b*b),c=Math.max(0,i-n(s,r)),d=1/(1+(c/105)**2);let u=0,h=0;for(const[w,b]of $0){const z=c0(1-n(s+w,r+b));u+=z,h+=z*f(w,b)}h=.84*h/Math.max(1,u),u=c0(u/($0.length*.63));const p=1/(1+((s-175)**2+(r-388)**2)/22500),m=1/(1+((s-840)**2+(r-753)**2)/16e3),x=1/(1+(s*s+r*r)/32e5),y={wind:[.038+.38*(1-d)+u*.056,0],surf:[u*d*.47,h-.23],swell:[u*d*.32,h+.23],city:[d*(1-u)*(.075+.24*x+.26*p)*(.43+.57*a),f(141-s,425-r)*p*.64],crowd:[d*a*.46*(p+.77*m),.77*(p>m?f(175-s,386-r):f(840-s,753-r))],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function v(w,b,z,A){const P=y[w];if(b<=0)return;const k=P[0]**2+b**2,M=b**2/k;P[0]=Math.sqrt(k),P[1]+=M*(z-P[1]),P[2]+=M*(A-P[2])}function g(w){if(w.mode==="metro"||w.mode==="ferry")return;const b=w.x-s,z=w.z-r,A=b*b+z*z;if(!(A<14400))return;const P=f(b,z),k=c0((w.speed||0)/16),M=(w.alpha??1)/(1+(A+c*c)/420);w.mode==="train"||w.mode==="tram"?v("rail",M*(.075+k*.63),P,.65+k*.79):(v("motor",M*(.125+.18*k),P,.74+.78*k),v("wheels",M*.56*k,P,.72+.5*k))}c<160&&(t.forEach(g),o==null||o.forEach(g));for(const w of Object.values(y))w[0]=Math.min(.61,w[0]),w[1]=Math.min(.94,Math.max(-.94,w[1]));return y}function G3(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,a,n,s,i,r=!1,l=-1/0;const f={};function c(p){console.warn("Environmental sound unavailable",p),s==null||s.terminate(),o==null||o.close().catch(()=>{}),r=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function d(){o=new t({latencyHint:"playback"}),n=o.createBiquadFilter(),n.type="lowpass",a=o.createGain(),a.gain.value=0,n.connect(a).connect(o.destination),s=new Worker(new URL("/hsl-3d/assets/ambience-synth-CVsxsSMJ.js",import.meta.url),{type:"module"}),s.onerror=c,s.onmessage=({data:{name:p,pcm:m,sampleRate:x}})=>{const y=o.createBuffer(1,m.length,x);y.copyToChannel(m,0);const v=o.createBufferSource(),g=o.createGain(),w=o.createStereoPanner();v.buffer=y,v.loop=!0,g.gain.value=0,v.connect(g).connect(w).connect(n),v.start(),f[p]={source:v,gain:g,pan:w}}}function u(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function h(){if(!(!o||o.state==="closed")){if(clearTimeout(i),document.hidden){a.gain.cancelScheduledValues(o.currentTime),a.gain.value=0,u();return}l=-1/0,r?o.resume().catch(c):i=setTimeout(u,210),a.gain.setTargetAtTime(r?.82:0,o.currentTime,r?.16:.026)}}return e.addEventListener("click",()=>{try{o||d(),r=!r,e.title=r?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(r)),h()}catch(p){c(p)}}),document.addEventListener("visibilitychange",h),function(m,x,y,v,g,w){if(!r||m-l<100||document.hidden)return;l=m;const b=$3(x,y,w,Cc()),z=o.currentTime;n.frequency.setTargetAtTime(v?970:10300,z,.16);for(const A in f){const{gain:P,pan:k,source:M}=f[A],[S,I,D]=b[A];P.gain.setTargetAtTime(g?0:S*(v?.66:1),z,.17),k.pan.setTargetAtTime(I,z,.1),D&&M.playbackRate.setTargetAtTime(D,z,.18)}}}const $={value:!1},nn={paneImage:{value:null},panePlane:{value:new zt},paneRect:{value:new zt}},pi=`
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
`;function Uo(e,t,o,a,n,s,i,r=1){const l=Math.hypot(o,a);o/=l,a/=l;const f=e*a-t*o;return{nx:o,nz:a,offset:e*o+t*a,left:f-n/2,right:f+n/2,bottom:s,top:i,density:r}}function Ma(e,t,o,a,n,s,i){const r=Math.sin(s),l=Math.cos(s);return Uo(e+i*r,t+i*l,r,l,o,a,n,.72)}const O3=[Ma(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),Ma(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),Ma(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),Ma(140.26,395.51,11.12,8.02,19.01,.054,1.05),Ma(177.3,382.35,35,4.57,13.95,.054,.4445),Ma(107.08,386.46,27.56,5,13.35,.054,.2805),Uo(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],G0=new Map;function Kn(e,t){t!=null&&t.length?G0.set(e,t):G0.delete(e)}function X3(e){const t=new Map;for(let a=0;a<e.length;a+=8){const[,n,s,i,r,l,f,c]=e.subarray(a,a+8),d=Uo(n+.048*r,i+.048*l,r,l,f,s-c/2,s+c/2),u=Math.round(d.nx*2e3)+":"+Math.round(d.nz*2e3)+":"+Math.round(d.offset*10),h=t.get(u);if(!h){d.area=f*c,t.set(u,d);continue}h.left=Math.min(h.left,d.left),h.right=Math.max(h.right,d.right),h.bottom=Math.min(h.bottom,d.bottom),h.top=Math.max(h.top,d.top),h.area+=f*c}const o=[...t.values()];for(const a of o)a.density=Math.min(.83,a.area/((a.right-a.left)*(a.top-a.bottom)));return o}const Lc=new Er,O0=new Ge,cn=new U,to=new Float64Array(24),Y3=new Float64Array(24);function H3(e){O0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Lc.setFromProjectionMatrix(O0)}function Z3(e,t){const{nx:o,nz:a,offset:n,left:s,right:i,bottom:r,top:l}=e,f=o*t.x+a*t.z-n;if(f<.38||f>104)return 0;const c=t.x*a-t.z*o;if(c<s-105||c>i+105||t.y>l+78)return 0;let d=to,u=Y3,h=8;to[0]=to[6]=s,to[2]=to[4]=i,to[1]=to[3]=r,to[5]=to[7]=l;for(const y of Lc.planes){const v=y.normal,g=v.x*a-v.z*o,w=y.constant+n*(v.x*o+v.z*a);let b=0,z=d[h-2],A=d[h-1],P=g*z+v.y*A+w;for(let M=0;M<h;M+=2){const S=d[M],I=d[M+1],D=g*S+v.y*I+w;if(P<0!=D<0){const C=P/(P-D);u[b++]=z+C*(S-z),u[b++]=A+C*(I-A)}D>=0&&(u[b++]=S,u[b++]=I),z=S,A=I,P=D}if(b<6)return 0;h=b;const k=d;d=u,u=k}let p=0,m,x;e.lo=i,e.hi=s,e.min=l,e.max=r;for(let y=0;y<=h;y+=2){const v=d[y%h],g=d[y%h+1];cn.set(o*n+a*v,g,a*n-o*v).applyMatrix4(O0),y&&(p+=m*cn.y-x*cn.x),m=cn.x,x=cn.y,e.lo=Math.min(e.lo,v),e.hi=Math.max(e.hi,v),e.min=Math.min(e.min,g),e.max=Math.max(e.max,g)}return Math.abs(p)*.125*e.density*(1-Fe.smoothstep(f,65,104))}function K3(e,t,o,a){const{nx:n,nz:s,offset:i}=o,r=n*t.x+s*t.z-i,l=t.x*s-t.z*n;e.position.set(t.x-2*r*n,t.y,t.z-2*r*s),e.rotation.set(0,Math.atan2(-n,-s),0);const f=.11+.06*(o.hi-o.lo),c=.11+.06*(o.max-o.min),d=o.lo-f,u=o.hi+f,h=o.max+c,p=o.min-c;a.set(d,p,1/(u-d),1/(h-p)),e.near=r+.21,e.far=r+480;const m=e.near/r;e.projectionMatrix.makePerspective((l-u)*m,(l-d)*m,(h-t.y)*m,(p-t.y)*m,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const E1=new Dr,R1=new U;let f0,oo,d0,j1=-1/0,U1=-1/0,q1=-1/0;function Q3(e,t,o,a,n,s){var z;const{paneImage:i,panePlane:r,paneRect:l}=nn,f=o.position,c=Oe(),d=Math.min(60,s-q1);q1=s;const u=r.value.w;if(r.value.w=0,a>155||f.y>94||n<.69){oo=null;return}H3(o);let h=0,p=0,m;function x(A){for(const P of A){const k=Z3(P,f),M=k*(P===oo?1.26:1);P===oo&&(p=k),M>h&&(h=M,m=P)}}x(O3);for(const[A,P]of G0)A.visible&&((z=A.parent)!=null&&z.visible)&&x(P);const y=c?.065:.018;if(h<y){oo=null;return}if(m!==oo&&p>y&&d0===$.value&&u>.03){r.value.w=Math.max(0,u-d/92);return}const v=m;v!==oo&&(U1=s-(oo?0:136));const g=v!==oo||d0!==$.value,b=R1.distanceToSquared(f)<4e-4?c?82:32:c?32:12;if(g||s-j1>=b){oo=v,d0=$.value,j1=s,R1.copy(f),K3(E1,f,v,l.value),f0??(f0=new ho(c?320:640,c?192:384,{minFilter:vt}));const A=e.getRenderTarget();i.value=null;try{e.setRenderTarget(f0),e.render(t,E1)}finally{e.setRenderTarget(A),i.value=f0.texture}}r.value.set(v.nx,v.nz,v.offset,Fe.smoothstep(h,y,y*2.7)*Fe.smoothstep(s-U1,0,136))}function Lt(e,t=!1){const o=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),s={},i={},r=e[0].morphTargetsRelative,l=new re;l.morphTargetsRelative=r;let f=0;for(let c=0;c<e.length;++c){const d=e[c];let u=0,h=0;if(o!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(d.morphAttributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(o)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,p,c),f+=p}}if(o){let c=0;const d=[];for(let u=0;u<e.length;++u){const h=e[u].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+c);c+=e[u].attributes.position.count}l.setIndex(d)}for(const c in s){const d=V1(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in i){const d=i[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){const h=[];for(let m=0;m<i[c].length;++m)h.push(i[c][m][u]);const p=V1(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function V1(e){let t,o,a,n=-1,s=0;for(let f=0;f<e.length;++f){const c=e[f];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=c.itemSize),o!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=c.normalized),a!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*o}const i=new t(s),r=new Se(i,o,a);let l=0;for(let f=0;f<e.length;++f){const c=e[f];if(c.isInterleavedBufferAttribute){const d=l/o;for(let u=0,h=c.count;u<h;u++)for(let p=0;p<o;p++){const m=c.getComponent(u,p);r.setComponent(u+d,p,m)}}else i.set(c.array,l);l+=c.count*o}return n!==void 0&&(r.gpuType=n),r}function J3(){const e=new Vt(new Uint8Array([107,114,132,0]),1,1);return e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=tn,e.magFilter=vt,e.needsUpdate=!0,new a3().load("/facades.png",t=>{const{width:o,height:a}=t,n=document.createElement("canvas");n.width=o,n.height=a;const s=n.getContext("2d");s.drawImage(t,0,0);const{data:i}=s.getImageData(0,0,o,a);for(let r=0;r<i.length;r+=4){const l=i[r],f=i[r+2],c=Math.min(1,Math.max(0,(l-f-20)/61));i[r+3]=c*Math.max(0,l-157)*2.6}e.dispose(),e.image={data:new Uint8Array(i.buffer),width:o,height:a},e.needsUpdate=!0}),e}const ye=`
const vec3 sunVector = vec3(.53517,.743294,.401379);
vec3 horizonColor(vec3 ray) {
 float facing = max(0.,dot(ray.xz,vec2(.8,.6)));
 float lobe = facing*facing;
 if(daylight) return mix(vec3(.64,.77,.87),vec3(.99,.88,.716),lobe*lobe);
 return mix(vec3(.122,.196,.321),vec3(.335,.232,.262),lobe*lobe);
}
vec3 airlight(vec3 eye, vec3 color) {
 float rangeXZ=length(eye.xz);
 vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
 // A shallow view traverses far more of the marine boundary layer than
 // an aerial view. Vertical zooming should never wash out the whole map.
 float haze=1.-exp2(-rangeXZ*(.000235+.00022*(1.-abs(ray.y))));
 float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
 haze=mix(haze, haze*.28,aerial);
 haze=mix(haze,1.,smoothstep(3500.,9400.,rangeXZ)*(1.-aerial));
 if(daylight) {
   // Broken cloud cover projected in world coordinates across tile boundaries.
   vec2 p=(cameraPosition-eye).xz;
   float shadow=sin(dot(p,vec2(.0031,-.002)))+.57*sin(dot(p,vec2(.0028,.0067)));
   color*=mix(vec3(1.02,1.,.959),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow));
   color=max(vec3(.008),1.116*color-vec3(.069,.058,.042));
 }else{
   color=max(vec3(.006),color*vec3(1.065,1.072,1.14)-vec3(.025,.022,.021));
 }
 // Soft highlight shoulder keeps warm lamps and sun glints coloured.
 vec3 excess=max(color-.78,vec3(0.));
 color=min(color,vec3(.78))+excess/(1.+excess*4.4);
 return mix(color,horizonColor(ray),haze);
}
`,qe={value:0},fa={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new zt)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function e4(e,t,o,a){let n=0;if(!t||t==="ferry")for(const s of e){if(s.mode!=="ferry"||Math.hypot(o-s.x,a-s.z)>3800)continue;const i=s.angle*Math.PI/180;if(fa.ferries.value[n].set(s.x,s.z,-Math.sin(i),Math.cos(i)),fa.bends.value[n]=s.bend||0,fa.speeds.value[n]=Fe.smoothstep(s.speed||0,.35,5.6),++n===4)break}fa.boatCount.value=n}const Xa={cloudDome:{value:null},domeReady:{value:!1}},Zs=`
uniform sampler2D cloudDome;
uniform bool domeReady;
vec3 photographedSky(vec3 ray,float lod){
  // Solar azimuth is +X towards +Z. Constrain slow cloud drift near the
  // sun so the highlights stay aligned with the directional shadow map.
  float cosine=dot(ray,sunVector);
  vec2 wind=vec2(sin(waveTime*.018),cos(waveTime*.013))*.077;
  ray=normalize(ray+vec3(wind.x,0.,wind.y)*ray.y*(1.-smoothstep(.82,.99,cosine)));
  vec2 axis=vec2(dot(ray.xz,vec2(.8,.6)),dot(ray.xz,vec2(-.6,.8)));
  vec2 uv=vec2(.5+atan(axis.y,axis.x)*.15915494,asin(clamp(ray.y,0.,1.))*.63661977);
  vec3 radiance=textureLod(cloudDome,uv,lod).rgb;
  vec3 horizon=horizonColor(ray);
  if(!daylight){
    // Separate neutral cloud from blue air. At night the underside
    // picks up city light while the upper sky remains dark.
    float overcast=1.-smoothstep(.02,.31,radiance.b-radiance.r);
    vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,ray.y));
    vec3 bounce=mix(vec3(.28,.211,.195),vec3(.085,.096,.156),smoothstep(.0,.47,ray.y));
    radiance=mix(clear,bounce*(1.34-.62*radiance.g),overcast);
  }
  return mix(horizon,radiance,smoothstep(.002,.145,ray.y));
}
`,t4=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${Zs}
vec3 harbor(vec3 eye, sampler2D noise, vec3 base, float weight) {
 // Periodic world-space wind waves and capillary ripples. The mip chain
 // filters wave normals rather than sampling unresolved glints at distance.
 vec2 p=(cameraPosition-eye).xz;
 vec2 wind=vec2(dot(p,vec2(.8,.6)),dot(p,vec2(-.6,.8)));
 // Compute gradients before branching at the shoreline.
 vec2 dx=dFdx(wind),dy=dFdy(wind);
 if(weight<=.001)return base;
 // Three bands travel at different phase velocities. Preserve the derivative
 // direction when rotating the short chop back into wind coordinates.
 vec2 drift=vec2(1.,.12)*waveTime;
 vec4 longWave=textureGrad(waveField,(wind-drift*2.7)/86.,dx/86.,dy/86.)-.5;
 vec4 chop=textureGrad(waveField,(wind-drift*1.1)/24.,dx/24.,dy/24.)-.5;
 mat2 skew=mat2(.8,-.6,.6,.8);
 vec4 fine=textureGrad(waveField,(skew*wind-drift*.53)/6.,skew*dx/6.,skew*dy/6.)-.5;
 vec2 slope=.21*longWave.xy+.32*chop.xy+.31*(fine.xy*skew);
 vec3 normal=normalize(vec3(dot(slope,vec2(-.8,.6)),1.,dot(slope,vec2(-.6,-.8))));
 vec3 view=normalize(eye);
 vec3 reflection=reflect(-view,normal);
 // Unresolved facets at grazing angles still scatter skylight. A slower
 // wind field makes long streaks visible across otherwise flat open water.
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
 if(shoreStrength>0.){
   vec4 projection=shoreProject*vec4(p.x,0.,p.y,1.);
   vec2 lookup=.5+.5*projection.xy/max(.01,projection.w);
   float falloff=smoothstep(.04,.11,min(min(lookup.x,lookup.y),min(1.-lookup.x,1.-lookup.y)));
   // The mipmapped normal converges to vertical at grazing angles.
   // Preserve the unresolved roughness by broadening the reflected image
   // over the wave footprint instead of reverting to a perfect mirror.
   float lod=rough*(1.24+1.31*smoothstep(8.,95.,footprint)+.58*breeze);
   vec2 offset=vec2(.059,.174)*slope+rough*vec2(.006,.019)*gust.xy;
   vec4 shore=textureLod(shoreImage,lookup+offset,lod);
   vec4 smear=textureLod(shoreImage,lookup+offset*.72,lod+.58);
   vec4 reflected=mix(shore,smear,.36);
   vec3 tint=daylight?vec3(.67,.756,.805):vec3(.91,.855,.769);
   // Transparent black clear gives premultiplied samples across silhouettes.
   float strength=shoreStrength*falloff*(.46+.47*fresnel)*(1.-.24*rough);
   sea+=strength*(reflected.rgb*tint-reflected.a*sea);
   if(!daylight)sea+=shoreStrength*falloff*max(reflected.rgb-.27,vec3(0.))*.44;
 }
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
`;function o4(e){const t=new Vt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=uo,t.generateMipmaps=!0,t.anisotropy=Oe()?1:2,t.magFilter=vt,t.minFilter=tn,t.needsUpdate=!0,fa.waveField.value=t,Ee("/waves.bin").then(async r=>{const l=new Uint8Array(await r.arrayBuffer());if(!r.ok||l.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:l,width:256,height:256},t.needsUpdate=!0}).catch(r=>console.warn("Using calm water",r));const o=new Uint8Array(256*256);let a=8125;for(let r=0;r<o.length;r++)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a>>>24;const n=new Vt(o,256,256,on);n.wrapS=n.wrapT=uo,n.generateMipmaps=!0,n.magFilter=vt,n.minFilter=n3,n.needsUpdate=!0;const s=Oe();new Gs().load(s?"/sky-2048.webp":"/sky-4096.webp",r=>{r.wrapS=uo,Xa.cloudDome.value=r,Xa.domeReady.value=!0},void 0,()=>console.warn("Using procedural cloud cover"));const i=new be(new xe(2,2),new J({depthWrite:!1,uniforms:{daylight:$,waveTime:qe,...Xa,weather:{value:n}},vertexShader:`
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
      ${ye}
      ${Zs}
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
      }`}));i.renderOrder=100,i.frustumCulled=!1,i.onBeforeRender=()=>{qe.value=performance.now()*.001},e.add(i)}const st=new Rr(-1,1,1,-1,.5,2400),Fc=new U(.72,1,.54).normalize();st.position.copy(Fc);st.lookAt(0,0,0);st.layers.set(1);const a4=new jr({side:Ve,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),pe={sunDepth:{value:null},sunMatrix:{value:new Ge},sunParams:{value:new U(0,0,0)}},we=`
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec3 sunParams;
float exposureAt(vec3 p,vec3 normal,float outside){
 if(sunParams.z<=0.)return outside;
 vec3 q=(sunMatrix*vec4(p+normal*sunParams.y,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 if(edge>.497)return outside;
 q.z-=.000023;
 vec2 d=vec2(.57,.24)*sunParams.x;
 vec2 r=vec2(-d.y,d.x);
 float sun=.25*(texture(sunDepth,q+vec3(d,0.))+texture(sunDepth,q-vec3(d,0.))+
 texture(sunDepth,q+vec3(r,0.))+texture(sunDepth,q-vec3(r,0.)));
 return mix(outside,sun,(1.-smoothstep(.35,.495,edge))*sunParams.z);
}
`;let za,X0=!0,N1,B1,fn;const ka=new U,n4=st.quaternion.clone().invert();function Bo(){X0=!0}function i4(e,t,o,a,n,s=!1){const i=pe.sunParams.value;if(i.z=$.value?1-Fe.smoothstep(n,850,1550):0,!i.z||s&&za&&fn)return;if(!za){const x=Oe()?1024:2048,y=new Ur(x,x,qr);y.compareFunction=mc,y.magFilter=y.minFilter=vt,za=new ho(x,x,{format:on,depthTexture:y}),i.x=1/x}const r=n<86||fn===160&&n<116,l=n>440||fn===1024&&n>=300,f=r?160:l?1024:448,c=f/8;ka.set(o,18,a).applyQuaternion(n4);const d=Math.round(ka.x/c)*c,u=Math.round(ka.y/c)*c;if(!X0&&N1===d&&B1===u&&fn===f)return;X0=!1,N1=d,B1=u,fn=f,ka.set(d,u,ka.z).applyQuaternion(st.quaternion),st.position.copy(ka).addScaledVector(Fc,1200),st.left=st.bottom=-f/2,st.right=st.top=f/2,st.updateProjectionMatrix(),st.updateMatrixWorld(),i.y=f/za.width*1.35,pe.sunMatrix.value.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse);const h=e.getRenderTarget(),p=t.overrideMaterial,m=t.background;try{t.background=null,t.overrideMaterial=a4,e.setRenderTarget(za),e.render(t,st)}finally{e.setRenderTarget(h),t.overrideMaterial=p,t.background=m}pe.sunDepth.value=za.depthTexture}function s4(){const e=[];function t(s,i=0){s.deleteAttribute("uv"),s.setAttribute("finish",new Z(new Float32Array(s.attributes.position.count).fill(i),1)),e.push(s)}function o(s,i,r,l=r,f=0){const c=new ae(l/Math.SQRT2,r/Math.SQRT2,i,4);t(c.rotateY(Math.PI/4).translate(0,s+i/2,0),f)}function a(s,i,r,l,f,c,d=2,u=0,h=10){t(new Do(1,h,Math.ceil(h*.68)).scale(l,f,c).rotateZ(u).translate(s,i,r),d)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),a(0,10.76,0,.49,.49,.49,2,0,24),a(0,11.56,0,.234,.38,.175);for(const s of[-1,1]){a(.115*s,11.87,0,.085,.181,.086,2,-s*.39),a(.204*s,12.01,0,.109,.081,.09),a(.3*s,11.99,0,.081,.032,.041,3,-s*.34),a(.383*s,11.775,0,.159,.319,.086,2,-s*.87);for(let i=0;i<9;i++){const r=i/8;a(s*(.313+r*.42),11.62+r*.236,-.02,.067,.25+.087*r,.043,2,s*(.4+r*.53),8)}a(0,11.55,.16*s,.125,.165,.04,3);for(const i of[-1,1]){const r=s*1.68;t(new ae(.076,.097,.58,10).translate(r,.93,i*1.68),1),a(r,1.247,i*1.68,.112,.112,.112,1);const l=[];for(let f=0;f<=12;f++){const c=f/6-1;l.push(new U(i*1.68,.824+.35*c*c,c*1.68))}if(s<0)for(const f of l)[f.x,f.z]=[f.z,f.x];t(new Vn(new Oa(l),16,.018,5,!1),1)}}const n=new be(Lt(e),new J({uniforms:{daylight:$,...pe},vertexShader:`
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
 ${ye}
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
 }`}));return n.name="Keisarinnankivi",n.position.set(856.37,Q(856.37,739.4),739.4),n.rotation.y=.046,n.layers.enable(1),n}const r4="17-74617-37940",qo=.04933181,Vo=.99878245,Dc=234.87806,Ec=727.2268,es=(e,t)=>[Dc+Vo*e+qo*t,Ec-qo*e+Vo*t];function l4(e){for(let o=420;o<510;o+=5){const[a,n,s]=e.subarray(o,o+3);if(Math.abs((a-Dc)*qo+(s-Ec)*Vo)>.01||Math.min(Math.abs(n-31.193),Math.abs(n-5.11))>.003)return!1}for(let o=420;o<510;o+=5)e[o+1]>10.63||(e[o+3]+=(.36437428-e[o+3])*(10.63-e[o+1])/(31.193-e[o+1]),e[o+1]=10.63);return!0}const ts=10.68,c4=[[9.71,172],[92.72,167.45],[94.76,204.78]];function f4(e){let t=0;for(let o=0;o<e.length;o+=15){if(e[o]<9.6||e[o]>95||e[o+2]<167||e[o+2]>205)continue;let a=0,n=-1,s=-1;for(let l=o;l<o+15;l+=5){const f=c4.findIndex(([c,d])=>Math.abs(e[l]-c)<.03&&Math.abs(e[l+2]-d)<.03);if(f<0){a=0;break}a|=1<<f;for(let c=o;c<o+15;c+=5)e[l+1]<4&&Math.abs(e[c+1]-25.86)<.05&&Math.abs(e[l]-e[c])<.01&&Math.abs(e[l+2]-e[c+2])<.01&&(n=l,s=c)}if(a!==3&&a!==6||n<0)continue;const i=(e[s+3]-e[n+3])/(e[s+1]-e[n+1]),r=(e[s+4]-e[n+4])/(e[s+1]-e[n+1]);for(let l=o;l<o+15;l+=5)e[l+1]>=4||(e[l+3]+=i*(ts-e[l+1]),e[l+4]+=r*(ts-e[l+1]),e[l+1]=ts);t++}return t}const d4=`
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
}`;function Rc(e,t){let o=0;for(let a=0;a<e.length;a+=8){const n=a+t,s=e[n],i=e[n+2];s>=9.68&&s<=92.76&&Math.abs(i-167.45+.05481*(s-92.72))<.095||(a!==o&&e.copyWithin(o,a,a+8),o+=8)}return e.subarray(0,o)}function h4(e){let t=0;for(let o=0;o<e.length;o+=15){let a=!0;for(let n=o;n<o+15;n+=5){const s=e[n]-219.56,i=e[n+2]-399.54,r=s*.99832-i*.05784,l=s*.05784+i*.99832;if(Math.abs(Math.abs(r)-3.98)>.05||Math.abs(Math.abs(l)-3.99)>.05||e[n+1]>6.02){a=!1;break}}if(a){t++;for(let n=0;n<3;n++)e[o+5+n]=e[o+10+n]=e[o+n]}}return t}function u4(e){const t=new Map,o=[];function a(n){for(;n.parent;)n=n.parent;return n}for(let n=0;n<e.length;n+=15){const s=e[n+3],i=e[n+4];if(s<0||s!==e[n+8]||s!==e[n+13]||i!==e[n+9]||i!==e[n+14])continue;const r=e[n+5]-e[n],l=e[n+7]-e[n+2],f=e[n+6]-e[n+1],c=e[n+10]-e[n],d=e[n+12]-e[n+2],u=e[n+11]-e[n+1];if(Math.abs(r*d-l*c)>.16*Math.hypot(f*d-l*u,r*u-f*c))continue;let h={min:1/0,max:-1/0,size:1};for(let p=n;p<n+15;p+=5){const m=[s,i,e[p],e[p+1],e[p+2]].join(","),x=t.get(m);if(x){let y=a(x);y!==h&&(h.size<y.size&&([h,y]=[y,h]),y.parent=h,h.size+=y.size,h.min=Math.min(h.min,y.min),h.max=Math.max(h.max,y.max))}h.min=Math.min(h.min,e[p+1]),h.max=Math.max(h.max,e[p+1]),t.set(m,h)}o.push({i:n,a:h})}for(const{i:n,a:s}of o){const{min:i,max:r}=a(s);if(!(r-i<3))for(let l=n;l<n+15;l+=5)e[l+3]=-1-e[l+3],e[l+4]=(e[l+1]-i)/(r-i)}}function p4(e){const t=new Float32Array(e.length/5*3),o=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let i=0,r=0;i<e.length;i+=15){const l=e[i+5]-e[i],f=e[i+6]-e[i+1],c=e[i+7]-e[i+2],d=e[i+10]-e[i],u=e[i+11]-e[i+1],h=e[i+12]-e[i+2],p=f*h-c*u,m=c*d-l*h,x=l*u-f*d,y=Math.sqrt(p*p+m*m+x*x)||1;for(let v=i;v<i+15;v+=5){t[r++]=p/y,t[r++]=m/y,t[r++]=x/y;for(let g=0;g<3;g++)o[g]=Math.min(o[g],e[v+g]),a[g]=Math.max(a[g],e[v+g])}}const n=o.map((i,r)=>(i+a[r])*.5);let s=0;for(let i=0;i<e.length;i+=5){const r=e[i]-n[0],l=e[i+1]-n[1],f=e[i+2]-n[2];s=Math.max(s,r*r+l*l+f*f)}return{normals:t,min:o,max:a,center:n,radius:Math.sqrt(s)}}async function m4({source:e,key:t,centre:o}){const a=new Float32Array(await e.arrayBuffer());u4(a);const n=t===r4&&l4(a);return o&&h4(a),t==="17-74616-37937"&&f4(a),{vertices:a,bookshop:n,...p4(a)}}let Sa,v4=0,h0=!1;const Aa=new Map;function Go(e,t={},o){async function a(){const n=o&&await m4(o),s=await createImageBitmap(e,t);return o?{image:s,mesh:n}:s}return h0||typeof Worker>"u"?a():new Promise((n,s)=>{const i=()=>a().then(n,s);if(!Sa){try{Sa=new Worker(new URL("/hsl-3d/assets/decode-map.worker-wVY1erws.js",import.meta.url),{type:"module"})}catch{h0=!0,i();return}Sa.onmessage=({data:{id:l,image:f,mesh:c,error:d}})=>{const u=Aa.get(l);Aa.delete(l),d?u.reject(new Error(d)):u.resolve(c?{image:f,mesh:c}:f)},Sa.onerror=()=>{h0=!0,Sa.terminate();for(const l of Aa.values())l.fallback();Aa.clear()}}const r=++v4;Aa.set(r,{resolve:n,reject:s,fallback:i});try{Sa.postMessage({id:r,source:e,options:t,page:o})}catch{Aa.delete(r),i()}})}function Oo(e,t,o,a=4){const n=new Nt,s=new AbortController;n.flipY=!1,n.anisotropy=a,n.addEventListener("dispose",()=>{var r;s.abort(),(r=n.image)==null||r.close()});async function i(){const r=await Ee(e,{signal:s.signal});if(!r.ok)throw Error(r.status);const l=await Go(await r.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await gt(),s.signal.aborted){l.close();return}n.image=l,n.needsUpdate=!0,o==null||o(n)}return i().catch(r=>{s.signal.aborted||console.warn("Street photo unavailable",e,r)}),n}const g4=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],$r=.046,W1=Math.cos($r),$1=Math.sin($r),Qn=[];for(const[e,t,o]of g4){const a=o.split("/");a.forEach((n,s)=>{for(let i=0;i<n.length;i++){if(n[i]===" ")continue;const r=(i-(n.length-1)*.5)*3.1,l=(s-(a.length-1)*.5)*3.08;Qn.push({x:750+e*.1+r*W1+l*$1,z:726+t*.1+l*W1-r*$1,tone:n[i],yaw:$r,front:s===0&&(a.length>1||t>220)?-1:1})}})}const G1=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function jc(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&Qn.some(a=>Math.abs(a.x-e)<o&&Math.abs(a.z-t)<o)}function x4(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,a=t+e.dx*e.length,n=o+e.dz*e.length;if(Math.max(t,a)<750||Math.min(t,a)>905||Math.max(o,n)<730||Math.min(o,n)>785)return!1;const s=Math.ceil(e.length/.6);for(let i=0;i<=s;i++){const r=i*e.length/s;if(jc(e.x+r*e.dx+e.dz*e.offset,e.z+r*e.dz-e.dx*e.offset,2.4))return!0}return!1}function y4(e){const t=[],o=[],a=[];function n(l,f,c,d,u,h=1,p=1){const m=t.length/3;t.push(...l,...f,...c,...d),o.push(0,0,u,h,0,u,h,p,u,0,p,u),a.push(m,m+1,m+2,m,m+2,m+3)}function s(l,f,c,d,u,h,p){const m=l-d/2,x=l+d/2,y=f-u/2,v=f+u/2,g=c-h/2,w=c+h/2;for(const b of[g,w])n([m,y,b],[x,y,b],[x,v,b],[m,v,b],p,d,u);for(const b of[m,x])n([b,y,g],[b,y,w],[b,v,w],[b,v,g],p,h,u);n([m,v,g],[x,v,g],[x,v,w],[m,v,w],p,d,h)}const i=e?10:2;for(let l=0;l<4;l++){let c=function(d,u,h){const p=1.506*d*u,m=1.506*u;return[Math.cos(f)*p+Math.sin(f)*m,3.35-1.03*u-.078*(1-d*d)*u-h,Math.cos(f)*m-Math.sin(f)*p]};const f=l*Math.PI/2;for(let d=0;d<i;d++){const u=2*d/i-1,h=2*(d+1)/i-1,p=e?3:1;for(let m=0;m<p;m++){const x=m/p,y=(m+1)/p;n(c(u,x,0),c(h,x,0),c(h,y,0),c(u,y,0),0)}n(c(u,1,0),c(h,1,0),c(h,1,.225),c(u,1,.225),1)}}for(const l of[-1.4,1.4])for(const f of[-1.4,1.4])s(l,1.043,f,.041,2.52,.041,2);if(s(0,.35,1.024,2.61,.91,.72,3),s(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){s(0,2.2,l,2.84,.041,.045,2);for(const f of[-1.4,1.4]){s(f,.09,l,.176,.18,.176,12),s(f,1.89,l,.066,.136,.066,12),s(f,2.18,l,.071,.113,.071,12);const c=f*.61;n([f,1.89,l],[c,2.186,l],[c,2.215,l],[f,1.919,l],2)}}for(const l of[-1.4,1.4])s(l,2.19,0,.041,.045,2.8,2);n([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),n([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),n([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),s(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])s(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const f=(l-2)*.522;for(let c=0;c<3;c++)s(f+.016*Math.sin(l+c),.913+c*.109,1.036,.488-c*.023,.103,.58-c*.022,16+c);for(let c=0;c<8;c++){const d=(u,h)=>[f+(u-4)*.059,h,-.854+.041*Math.sin(u*1.35+l)];n(d(c,1.03),d(c+1,1.03),d(c+1,1.871),d(c,1.871),19)}s(f,.916,1.02,.504,.135,.688,5),n([f-.236,1.113,.706],[f+.236,1.113,.706],[f+.236,.988,1.337],[f-.236,.988,1.337],6+l);for(const c of[-.244,.244])s(f+c,1.031,.817,.021,.185,.27,5);s(f,1.056,.694,.499,.188,.024,5),s(f,1.164,.803,.014,.214,.011,4),n([f-.132,1.185,.84],[f+.132,1.185,.84],[f+.132,1.317,.81],[f-.132,1.317,.81],11)}s(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])s(l,1.02,-1.18,.53,.321,.405,5)}const r=new re;return r.setIndex(a),r.setAttribute("position",new Z(t,3)),r.setAttribute("detail",new Z(o,3)),r}function w4(e){const t={value:null},o={value:!1},a=new J({uniforms:{waveTime:qe,signs:t,ready:o,...pe},side:Ve,vertexShader:`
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
  ${ye}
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
  }`}),n=new Os,s=new U(825,0,755);n.position.copy(s);for(const i of[!0,!1]){const r=new Pe(y4(i),a,Qn.length);r.position.copy(s).multiplyScalar(-1);const l=new mo;for(const[f,c]of Qn.entries())l.position.set(c.x,Q(c.x,c.z),c.z),l.rotation.y=c.yaw+(c.front<0?Math.PI:0),l.updateMatrix(),r.setMatrixAt(f,l.matrix),r.setColorAt(f,new De(...c.tone==="w"?[.94,.935,.914]:c.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));i&&(r.onBeforeRender=()=>{r.onBeforeRender=()=>{},Oo("/torikauppa.webp",!0,f=>{t.value=f,o.value=!0})}),r.layers.enable(1),r.name=i?"Kauppatori stalls":"Kauppatori roofs",n.addLevel(r,i?0:145,.1)}return n.addLevel(new $o,1480,.08),n.visible=$.value,e.add(n),n}function b4(e,t,o,a,n){const s=a-o.time;if(o===n&&s>0&&Number.isFinite(o.angle)){const r=o.angle*Math.PI/180,l=Math.min(9,s)*Math.max(0,o.speed??0);e.x+=Math.sin(r)*l,e.z-=Math.cos(r)*l,s>9&&(e.speed=(o.speed??0)*Math.max(0,10-s))}const i={latest:n,time:a,dx:0,dz:0,turn:0,start:a};if(t&&a>=t.time&&a-t.time<.5){if(t.latest!==n){const f=t.x-e.x,c=t.z-e.z;f*f+c*c<225&&(i.dx=f,i.dz=c,i.turn=(t.angle-e.angle+540)%360-180)}else i.dx=t.dx,i.dz=t.dz,i.turn=t.turn,i.start=t.start;const r=Math.min(1,(a-i.start)/1.5),l=1-r*r*(3-2*r);e.x+=i.dx*l,e.z+=i.dz*l,e.angle+=i.turn*l}return i.x=e.x,i.z=e.z,i.angle=e.angle,i}function M4(e,t,o){const a=e.angle*Math.PI/180,n=Math.sin(a),s=Math.cos(a);for(let i=o;i>=0;i--){const r=t[i].x-e.x,l=t[i].z-e.z,f=l*s-r*n;if(!(f<35))return Math.max(-.003,Math.min(.003,(r*s+l*n)/(f*f)))}return 0}function Uc(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function qc(e,t,o,a,n){const s=o*.39,i=Math.sin(t),r=Math.cos(t),l=a(e.x-i*s,e.z-r*s),f=a(e.x+i*s,e.z+r*s);return{slope:Math.atan2(l-f,s*2),bank:Math.atan2(a(e.x+r,e.z-i)-a(e.x-r,e.z+i),2),level:Math.max(n,(l+f)*.5)}}function z4(e,t,o,a,n=!1){var v;const s=e.mode==="bus",i=-e.angle*Math.PI/180,r=a(e.x,e.z),{slope:l,bank:f,level:c}=qc(e,i,t,a,r),d=new an(l,i,f,"YXZ"),u=s?0:((v=e.hinges)==null?void 0:v[0])??0,h=-t/6;function p(g,w,b){const z=Math.cos(u),A=Math.sin(u),P=new U(z*g+A*(b-h),w,h+z*(b-h)-A*g).applyEuler(d);return P.y+=c-r+.025,P}const m=-t*.5+(s?0:.23),x=n?p(s?.614:0,1.966,m+.842):p(s?.35:.64,2.035,-t/2-(o?2.16:1.55)),y=n?p(s?.614:0,o?.344:-.48,m-7.5):p(s?.56:0,1.935,-t/2+(s?.91:1.14));return{yaw:Math.atan2(x.x,x.z),pitch:Math.atan2(x.y,Math.hypot(x.x,x.z)),distance:x.length(),aim:y}}function k4(e,t,o){const{level:a,slope:n,bank:s}=Uc(e,t),i=new an(n,-e.angle*Math.PI/180,s,"YXZ");function r(f,c){const d=new U(0,f,c).applyEuler(i);return d.y+=a+.025-o,d}const l=r(6.51,-5.18);return{yaw:Math.atan2(l.x,l.z),pitch:Math.atan2(l.y,Math.hypot(l.x,l.z)),distance:l.length(),aim:r(5.1,-21)}}function S4(e,t,o,a=!1,n="roof"){var y;const s=-e.angle*Math.PI/180,i=Math.sin(s),r=Math.cos(s),l=((y=e.railOffsets)==null?void 0:y[1])??0,f=-t/4,c=l*r+f*i,d=f*r-l*i,u=o(e.x+c,e.z+d)-o(e.x,e.z),h=(v,g,w)=>{const b=-v/f;return{x:b*c+r*g,y:b*u+w+.025,z:b*d-i*g}},p={side:[h(2.2,4.8,2.15),h(5.8,1.5,2.04)],seat:[h(3.67,.23,2.126),h(9.4,a?-.75:.18,2.22)],window:[h(4.65,1.01,2.05),h(5.48,2.4,2.015)],roof:[h(a?1.04:2.94,1.14,5.34),h(8.35,a?.24:.04,a?4.35:5.14)]},[m,x]=p[n];return{yaw:Math.atan2(m.x,m.z),pitch:Math.atan2(m.y,Math.hypot(m.x,m.z)),distance:Math.hypot(m.x,m.y,m.z),aim:x}}const Gr={streetscape:{value:null},probeEye:{value:new U},probeWeight:{value:0}},A4=[0,4,1,5],O1=new De;let wo,Si,bo=0,X1=-1/0,Y1,H1=-1/0;function P4(e,t,o,a,n,s,i,r,l=!1){const{probeEye:f,probeWeight:c,streetscape:d}=Gr,u=Oe();if(!r||n>165||(u?!l||s<.72:s<.8)){c.value=0,bo=0;return}if(u&&i-H1<25)return;const h=f.value;if((Y1!==$.value||Math.hypot(o-h.x,a-h.z)>26)&&(bo=0,c.value=0),bo===0&&c.value>0&&i-X1<420&&Math.hypot(o-h.x,a-h.z)<1.5)return;wo||(Si=new i3(u?96:256,{generateMipmaps:!1,minFilter:vt}),wo=new s3(.35,u?105:185,Si),wo.layers.set(1),wo.coordinateSystem=e.coordinateSystem,wo.updateCoordinateSystem(),d.value=Si.texture),bo===0&&(Y1=$.value,X1=i,h.set(o,Q(o,a)+2.35,a),wo.position.copy(h),wo.updateMatrixWorld()),H1=i;const p=A4[bo%4],m=e.getRenderTarget(),x=t.background,y=e.getClearAlpha();e.getClearColor(O1);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Si,p),e.render(t,wo.children[p])}finally{e.setRenderTarget(m),e.setClearColor(O1,y),t.background=x}bo=(bo+1)%4,bo||(c.value=1)}const Z1=new xo,Ai=new U;class Vc extends Vr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new Z(t,3)),this.setAttribute("uv",new Z(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,a=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),a.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Xn(o,6,1);return this.setAttribute("instanceStart",new $e(a,3,0)),this.setAttribute("instanceEnd",new $e(a,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Xn(o,6,1);return this.setAttribute("instanceColorStart",new $e(a,3,0)),this.setAttribute("instanceColorEnd",new $e(a,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new r3(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xo);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Z1.setFromBufferAttribute(o),this.boundingBox.union(Z1))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let n=0;for(let s=0,i=t.count;s<i;s++)Ai.fromBufferAttribute(t,s),n=Math.max(n,a.distanceToSquared(Ai)),Ai.fromBufferAttribute(o,s),n=Math.max(n,a.distanceToSquared(Ai));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Qi.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Qt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ki.line={uniforms:vc.merge([Qi.common,Qi.fog,Qi.line]),vertexShader:`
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
		`};class Or extends J{constructor(t){super({type:"LineMaterial",uniforms:vc.clone(Ki.line.uniforms),vertexShader:Ki.line.vertexShader,fragmentShader:Ki.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const u0=new zt,K1=new U,Q1=new U,Xe=new zt,Ye=new zt,Wt=new zt,p0=new U,m0=new Ge,Ze=new l3,J1=new U,Pi=new xo,Ci=new Bt,$t=new zt;let Xt,ha;function el(e,t,o){return $t.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),$t.multiplyScalar(1/$t.w),$t.x=ha/o.width,$t.y=ha/o.height,$t.applyMatrix4(e.projectionMatrixInverse),$t.multiplyScalar(1/$t.w),Math.abs(Math.max($t.x,$t.y))}function C4(e,t){const o=e.matrixWorld,a=e.geometry,n=a.attributes.instanceStart,s=a.attributes.instanceEnd,i=Math.min(a.instanceCount,n.count);for(let r=0,l=i;r<l;r++){Ze.start.fromBufferAttribute(n,r),Ze.end.fromBufferAttribute(s,r),Ze.applyMatrix4(o);const f=new U,c=new U;Xt.distanceSqToSegment(Ze.start,Ze.end,c,f),c.distanceTo(f)<ha*.5&&t.push({point:c,pointOnLine:f,distance:Xt.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function T4(e,t,o){const a=t.projectionMatrix,s=e.material.resolution,i=e.matrixWorld,r=e.geometry,l=r.attributes.instanceStart,f=r.attributes.instanceEnd,c=Math.min(r.instanceCount,l.count),d=-t.near;Xt.at(1,Wt),Wt.w=1,Wt.applyMatrix4(t.matrixWorldInverse),Wt.applyMatrix4(a),Wt.multiplyScalar(1/Wt.w),Wt.x*=s.x/2,Wt.y*=s.y/2,Wt.z=0,p0.copy(Wt),m0.multiplyMatrices(t.matrixWorldInverse,i);for(let u=0,h=c;u<h;u++){if(Xe.fromBufferAttribute(l,u),Ye.fromBufferAttribute(f,u),Xe.w=1,Ye.w=1,Xe.applyMatrix4(m0),Ye.applyMatrix4(m0),Xe.z>d&&Ye.z>d)continue;if(Xe.z>d){const g=Xe.z-Ye.z,w=(Xe.z-d)/g;Xe.lerp(Ye,w)}else if(Ye.z>d){const g=Ye.z-Xe.z,w=(Ye.z-d)/g;Ye.lerp(Xe,w)}Xe.applyMatrix4(a),Ye.applyMatrix4(a),Xe.multiplyScalar(1/Xe.w),Ye.multiplyScalar(1/Ye.w),Xe.x*=s.x/2,Xe.y*=s.y/2,Ye.x*=s.x/2,Ye.y*=s.y/2,Ze.start.copy(Xe),Ze.start.z=0,Ze.end.copy(Ye),Ze.end.z=0;const m=Ze.closestPointToPointParameter(p0,!0);Ze.at(m,J1);const x=Fe.lerp(Xe.z,Ye.z,m),y=x>=-1&&x<=1,v=p0.distanceTo(J1)<ha*.5;if(y&&v){Ze.start.fromBufferAttribute(l,u),Ze.end.fromBufferAttribute(f,u),Ze.start.applyMatrix4(i),Ze.end.applyMatrix4(i);const g=new U,w=new U;Xt.distanceSqToSegment(Ze.start,Ze.end,w,g),o.push({point:w,pointOnLine:g,distance:Xt.origin.distanceTo(w),object:e,face:null,faceIndex:u,uv:null,uv1:null})}}}class _4 extends be{constructor(t=new Vc,o=new Or({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,a=t.attributes.instanceEnd,n=new Float32Array(2*o.count);for(let i=0,r=0,l=o.count;i<l;i++,r+=2)K1.fromBufferAttribute(o,i),Q1.fromBufferAttribute(a,i),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+K1.distanceTo(Q1);const s=new Xn(n,2,1);return t.setAttribute("instanceDistanceStart",new $e(s,1,0)),t.setAttribute("instanceDistanceEnd",new $e(s,1,1)),this}raycast(t,o){const a=this.material.worldUnits,n=t.camera;if(n===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Xt=t.ray;const i=this.matrixWorld,r=this.geometry,l=this.material;ha=l.linewidth+s,r.boundingSphere===null&&r.computeBoundingSphere(),Ci.copy(r.boundingSphere).applyMatrix4(i);let f;if(a)f=ha*.5;else{const d=Math.max(n.near,Ci.distanceToPoint(Xt.origin));f=el(n,d,l.resolution)}if(Ci.radius+=f,Xt.intersectsSphere(Ci)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),Pi.copy(r.boundingBox).applyMatrix4(i);let c;if(a)c=ha*.5;else{const d=Math.max(n.near,Pi.distanceToPoint(Xt.origin));c=el(n,d,l.resolution)}Pi.expandByScalar(c),Xt.intersectsBox(Pi)!==!1&&(a?C4(this,o):T4(this,n,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(u0),this.material.uniforms.resolution.value.set(u0.z,u0.w))}}class Y0 extends Vc{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setPositions(a),this}setColors(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setColors(a),this}setFromPoints(t){const o=t.length-1,a=new Float32Array(6*o);for(let n=0;n<o;n++)a[6*n]=t[n].x,a[6*n+1]=t[n].y,a[6*n+2]=t[n].z||0,a[6*n+3]=t[n+1].x,a[6*n+4]=t[n+1].y,a[6*n+5]=t[n+1].z||0;return super.setPositions(a),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class I4 extends _4{constructor(t=new Y0,o=new Or({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function L4(e,t=Q){const o=[];function a(n,s){o.push(n,t(n,s)+.18,s)}for(let n=0;n<e.length;n++){const[s,i]=e[n];if(!n){a(s,i);continue}const[r,l]=e[n-1],f=Math.ceil(Math.hypot(s-r,i-l)/3);for(let c=1;c<=f;c++)a(r+(s-r)*c/f,l+(i-l)*c/f)}return o}function F4(e){let t,o;const a=[6,3].map((n,s)=>{const i=new Or({linewidth:n,color:464946,transparent:!0,opacity:s?.86:.61,depthWrite:!1});i.fragmentShader=i.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const r=new I4(new Y0,i);return r.visible=!1,r.renderOrder=40+s,e.add(r),r});return(n,s,i)=>{if(n!==t){if(o&&o.dispose(),t=n,o=null,n){const r=L4(n.line);r.length>=6&&(o=new Y0().setPositions(r),a[1].material.color.set(s))}for(const r of a)r.visible=!!o,o&&(r.geometry=o)}for(let r=0;r<a.length;r++)a[r].material.linewidth=(r?3:6)*i}}function Nc(e,t,o,a){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(a,o,t).then(()=>{var n;(n=window.requestIdleCallback)==null||n.call(window,()=>{if(!a.parent||a.visible||Zt()||document.hidden)return;const s=e.getRenderTarget(),i=new ho(1,1);try{a.visible=!0,e.setRenderTarget(i),e.render(a,o)}finally{a.visible=!1,e.setRenderTarget(s),i.dispose()}})}).catch(()=>{})}const D4=[[666739890,137.2,427.07,6,null,177],[666739908,192.54,424.14,12,null,177],[1691951446,192.65,435.9,12,null,-3],[1691951493,191.58,417.01,12,null,-3],[1691951498,324.72,406.89,24,124,-34],[2090858233,202.94,424.71,12,93,177],[2090858234,215.4,416.47,-12,177,-3],[2090858235,205.48,405.94,-12,null,93],[2090858236,213.77,405.66,-12,null,-87],[2090860425,84.09,422.62,0,93,-3],[2090860426,145.53,419.82,6,null,-3],[2090861584,49.71,435.49,0,103,null,93],[2090861585,74.56,430.91,0,93,177],[2090861815,46.07,429.97,0,105],[2092472341,217.3,426.56,12,93,177],[2310482494,325.04,379.09,24,177,93],[2310482495,333.13,377.99,24,null,-87,177],[2310482785,333.86,387.37,24,177],[2310482934,332.32,412.05,24,null,null,-57],[2310482942,267.89,431.99,18,-87,null,-87],[2310483646,229.34,426.07,12,93,177,93],[2310484637,202.95,435.64,12,-87,-3],[2310484638,218.6,433.96,12,null,-3],[2310484639,228.7,416.33,12,93,-3],[2310484641,229.65,433.67,12,null,-3],[2310484947,260.59,424.5,-18,-139],[2310485510,276.82,423.64,18,93],[2310485511,268.03,413.36,18,93],[2310486668,298.59,428.32,24,null,null,-72],[2310486671,316.4,422.71,24,-58],[2310486673,313.5,414.76,24,-58,30],[2311033984,219.14,446.73,12,null,177],[2311033985,242.4,406,-18,-140,121],[2311042793,307.41,405.56,24,null,30],[2311042794,318.57,397.79,24,125,-56],[3043179467,216.77,461.4,-12,0],[3044416406,274.71,443.2,18,-87],[3044516549,274.73,440.85,18,-87],[3044516552,322.66,428.74,24,-58,30],[3170187265,75.16,453.79,0,-87]];function E4(e){const t=[],o=new ae(.042,.061,1,9),a=new le,n=new ae(.119,.119,.133,10,1,!0,-Math.PI*.5,Math.PI).rotateX(-Math.PI/2),s=new Yn(.098,16);for(const[,i,r,l,f,c,d]of D4){let m=function(g,w,b,z=0,A=0,P=1,k=1,M=1){const{position:S,normal:I}=g.attributes;for(const D of g.index.array){const C=z+S.getX(D)*P,T=A+S.getZ(D)*M;t.push(i+p*C+h*T,u+w+S.getY(D)*k,r-h*C+p*T,p*I.getX(D)+h*I.getZ(D),I.getY(D),-h*I.getX(D)+p*I.getZ(D),b,l,S.getX(D)*10,S.getY(D)*10)}},v=function(g,w,b,z,A=0){if(g==null)return;const P=g*Math.PI/180;h=Math.sin(P),p=Math.cos(P),m(a,w,1,A,.132,.291,.27*z+.048,.19),m(a,w,2,A,.231,.326,.27*z+.076,.023),m(a,w,1,A,.248,.3,.27*z+.047,.018),A&&m(a,w,0,A/2,.016,Math.abs(A)+.09,.075,.088);for(let k=0;k<z;k++){const M=w+.27*((z-1)*.5-k);m(n,M,1,A,.321),m(s,M,b+k,A,.261)}};const u=e(i,r);let h=0,p=1;const y=f!=null||d!=null?3.77:2.79;m(o,y*.5,0,0,0,1,y),m(o,.17,1,0,0,1.94,.34),m(o,y-.041,1,0,0,1.26,.092),v(f,3.271,3,3),v(c,2.351,6,2),v(d,3.271,8,3,f==null?0:.379),c!=null&&(h=Math.sin(c*Math.PI/180),p=Math.cos(c*Math.PI/180),m(a,1.095,11,0,.101,.136,.252,.112),m(a,1.1,1,0,.161,.085,.144,.012),m(s,1.1,2,0,.17,.313,.313))}return new Float32Array(t)}function R4(e,t=E4(e)){const o=new re,a=new Xs(t,10);for(const[n,s,i]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(n,new $e(a,s,i));return o}function j4(e,t){const o=new J({uniforms:{daylight:$,waveTime:qe,...pe},side:Ve,vertexShader:`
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
  ${ye}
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
  }`});let a;return(n,s,i,r,l=!1)=>{const f=It(i,495,a==null?void 0:a.visible,50)&&It(Math.abs(n-195),528,a==null?void 0:a.visible,55)&&It(Math.abs(s-413),390,a==null?void 0:a.visible,40);return(f||l)&&!a&&r&&(a=new be(R4(t,r),o),a.layers.enable(1),e.add(a)),a&&(a.visible=f),a}}const Jn=3,No={coachCount:{value:0},coachPose:{value:new Float32Array(Jn*4)},coachGrade:{value:new Float32Array(Jn*4)}},Mo=[],Ti=new Float64Array(Jn);function U4(e,t,o,a,n,s,i){if(Mo.length=0,No.coachCount.value=0,s>140)return Mo;const r=(i?75:Math.min(75,s*2.7))**2;i&&(a=i.x,n=i.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let f=(l.x-a)**2+(l.z-n)**2;if(!(f<=r))continue;l===o&&(f=-1);let c=Mo.length;for(;c>0&&Ti[c-1]>f;)c--;if(c!==Jn){for(let d=Math.min(Mo.length,Jn-1);d>c;d--)Mo[d]=Mo[d-1],Ti[d]=Ti[d-1];Mo[c]=l,Ti[c]=f}}return Mo}function q4(e,t,o,a,n,s){const i=4*No.coachCount.value++,r=No.coachPose.value,l=No.coachGrade.value;r[i]=e.x,r[i+1]=e.z,r[i+2]=Math.cos(t),r[i+3]=Math.sin(t),l[i]=s*.5,l[i+1]=o,l[i+2]=Math.tan(a),l[i+3]=Math.tan(n)}const Xr=`
uniform int coachCount;
uniform vec4 coachPose[3],coachGrade[3];
float squareFalloff(float x){return 1./(1.+x*x);}
// View-dependent reflection of a pair of finite lenses. For a rough
// surface the highlights stretch towards the observer at grazing angles.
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
   // Light through the cabin bays falls across the platform lip.
   // Keep the cadence aligned with the glass panels on each segment.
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
}`,Bc=`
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
`,jt=192,Gt=2,St=18,ro=new Uint8Array(jt*jt*4),ao=new Float32Array(ro.length),ei=new Vt(ro,jt,jt,gc);ei.minFilter=ei.magFilter=vt;ei.needsUpdate=!0;const mi={lampField:{value:ei},lampCorner:{value:new Qt(1e6,1e6)}};function V4(e,t,o,a){const n=Math.floor(e/Gt)*Gt-jt,s=Math.floor(t/Gt)*Gt-jt;mi.lampCorner.value.set(n,s),ao.fill(0);for(let i=0;i<a*3;i+=3){const r=o[i]-n,l=o[i+2]-s,f=o[i+1];if(r<-St||l<-St||r>2*jt+St||l>2*jt+St)continue;const c=Math.min(jt-1,Math.floor((r+St)/Gt)),d=Math.min(jt-1,Math.floor((l+St)/Gt));for(let u=Math.max(0,Math.floor((l-St)/Gt));u<=d;u++)for(let h=Math.max(0,Math.floor((r-St)/Gt));h<=c;h++){const p=r-(h+.5)*Gt,m=l-(u+.5)*Gt,x=p*p+m*m;if(x>=St*St)continue;const y=1-x/(St*St),v=y*y/(1+x/55),g=4*(u*jt+h);ao[g]+=p*v,ao[g+1]+=m*v,ao[g+2]+=f*v,ao[g+3]+=v}}ro.fill(0);for(let i=0;i<ro.length;i+=4){const r=ao[i+3];if(r<=0)continue;const l=Math.min(255,Math.round(128*r));ro[i]=Math.round(l*(.5+ao[i]/(36*r))),ro[i+1]=Math.round(l*(.5+ao[i+1]/(36*r))),ro[i+2]=Math.round(l*Math.max(0,Math.min(1,(ao[i+2]/r+10)/128))),ro[i+3]=l}return ei.needsUpdate=!0,ro}const Ks=`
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
`,N4=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function B4(e,t){return(e+48-t)%48}function W4(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,a,n,s]of N4){const i=o-e.x,r=a-e.z;if(Math.abs(i)>36||Math.abs(r)>36||B4(t,s)<26)continue;const f=Math.cos(n),c=Math.sin(n);if(f*e.dx+c*e.dz<.86||Math.abs(c*i-f*r)>4.4)continue;const d=i*f+r*c-e.half-.95;if(d<-.45||d>31||d<e.speed*e.speed/10-.45)continue;const u=Math.max(0,d);return e.desired=Math.min(e.desired,Math.sqrt(6*u),1.85*u),!0}return!1}const $4=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],G4=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function O4(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const a=o>0?G4:$4;for(let n=1;n<a.length;n++){const[s,i]=a[n-1],[r,l]=a[n];if(e<s||e>r)continue;const f=i+(l-i)*(e-s)/(r-s);if(Math.abs(f-t)<2.12)return f}return t}function X4(e){let t=38127;const o=()=>(t=t*16807%2147483647)/2147483647,a=[];for(const[n,s]of e){let f=function(m){m=Math.max(0,Math.min(l,m));let x=0,y=i-1;for(;y-x>1;){const b=x+y>>1;r[b]>m?y=b:x=b}const v=(m-r[x])/(r[y]-r[x]||1),g=(s[x*2]*(1-v)+s[y*2]*v)*.1,w=(s[x*2+1]*(1-v)+s[y*2+1]*v)*.1;return[g,O4(g,w,s[y*2]-s[x*2])]};const i=s.length/2,r=new Float32Array(i);for(let m=1;m<i;m++)r[m]=r[m-1]+Math.hypot(s[m*2]-s[m*2-2],s[m*2+1]-s[m*2-1])*.1;const l=r[i-1],c=[];for(let m=0;m<=l+2;m+=2){const[x,y]=f(m-2.2),[v,g]=f(m+2.2),w=Math.hypot(v-x,g-y),[b,z]=f(m);c.push({x:(2*b+x+v)/4,z:(2*z+y+g)/4,dx:(v-x)/w,dz:(g-y)/w})}const d=5.7+n*1.04+o()*.45;for(let m=0;m<c.length;m++){const x=c[Math.max(0,m-2)],y=c[Math.min(c.length-1,m+5)];c[m].speed=d*Math.max(.47,1-1.6*(1-x.dx*y.dx-x.dz*y.dz))}const u=Math.max(1,Math.floor(l/(n>=3?128:172))),h=l/u,p=o();for(let m=0;m<u;m++)a.push({path:c,grade:n,length:l,t:h*(m+p+o()*.35)%l,speed:d,paint:o(),shape:o(),alpha:0,waiting:0,half:2.45})}return a}function Y4(e,t,o,a){const n=Math.floor(e.t/2),s=e.path[n],i=e.path[n+1],r=e.t/2-n;if(e.x=s.x+(i.x-s.x)*r,e.z=s.z+(i.z-s.z)*r,e.desired=s.speed+(i.speed-s.speed)*r,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=s.dx+(i.dx-s.dx)*r,f=s.dz+(i.dz-s.dz)*r,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function H0(e,t,o,a){const n=Math.abs(e.dx*t.dx+e.dz*t.dz),s=Math.abs(e.dx*t.dz-e.dz*t.dx),i=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+a*e.dz)-e.half-n*t.half-s*i,Math.abs(o*e.dz-a*e.dx)-1.04-s*t.half-n*i,Math.abs(o*t.dx+a*t.dz)-t.half-n*e.half-s*1.04,Math.abs(o*t.dz-a*t.dx)-i-s*e.half-n*1.04)}function H4(e,t){const o=t.x-e.x,a=t.z-e.z;if(Math.abs(o)>46||Math.abs(a)>46)return;const n=o*e.dx+a*e.dz;if(n<0||n>24+t.half)return;const s=t.dx*t.speed-e.dx*Math.max(3,e.speed),i=t.dz*t.speed-e.dz*Math.max(3,e.speed),r=Math.max(0,Math.min(1.95,-(o*s+a*i)/(s*s+i*i+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const f=H0(e,t,o,a);if(f<1.6||H0(e,t,o+r*s,a+r*i)<.85){const c=l>.85?Math.max(0,(f-2)*.75+.6*t.speed):Math.max(0,(f-2)*.41);e.desired=Math.min(e.desired,c)}}const ws=new Array(4096),Qs=(e,t)=>e&63|(t&63)<<6;function tl(e){const t=Qs(Math.floor(e.x/48),Math.floor(e.z/48));e.next=ws[t],ws[t]=e}function ol(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=20;for(let s=a-1;s<=a+1;s++)for(let i=o-1;i<=o+1;i++)for(let r=ws[Qs(i,s)];r;r=r.next)if(t){if(!r.hsl&&!r.shown)continue;const l=r.x-e.x,f=r.z-e.z;Math.abs(l)<24&&Math.abs(f)<24&&(n=Math.min(n,H0(e,r,l,f)))}else e!==r&&(r.hsl||r.alpha>.25)&&H4(e,r);return n}const os=new Int32Array(4096);let as=new Int32Array(512);function Z4(e){os.fill(-1),as.length<e.length&&(as=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const a=Qs(Math.floor(o.px/48),Math.floor(o.pz/48));as[t]=os[a],os[a]=t}}function K4(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=1/0;for(let s=a-1;s<=a+1;s++)for(let i=o-1;i<=o+1;i++)for(let r=os[Qs(i,s)];r>=0;r=as[r]){const l=t[r],f=l.px-e.x,c=l.pz-e.z,d=f*e.dx+c*e.dz;if(d<-e.half-1||d>32)continue;const u=c*e.dx-f*e.dz;if(Math.abs(u)>7||(n=Math.min(n,Math.max(Math.abs(d)-e.half-.32,Math.abs(u)-1.29)),d<0))continue;const h=l.vx||0,p=l.vz||0,m=p*e.dx-h*e.dz,x=Math.max(2,e.speed-h*e.dx-p*e.dz),y=Math.min(2.5,(d+e.half)/x);if(Math.abs(u)>1.48&&Math.sign(u)*(u+y*m)>1.48)continue;const v=Math.max(0,d-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*v),v*1.8)}return n}function Q4(e,t,o,a,n,s,i,r){const l=Math.max(0,Math.min(.1,n)),f=[];ws.fill(null),r!=null&&r.length&&Z4(r);for(const d of s){if(d.mode!=="bus"&&d.mode!=="tram"||(t-d.x)**2+(o-d.z)**2>(a+55)**2)continue;const u=d.angle*Math.PI/180;tl({x:d.x,z:d.z,dx:Math.sin(u),dz:-Math.cos(u),speed:d.speed||0,half:d.mode==="bus"?6.9:14.5,hsl:!0})}for(const d of e){if(d.t=(d.t+d.speed*l)%d.length,!Y4(d,t,o,(a+30)**2)){d.alpha=0,d.speed=d.desired,d.waiting=0;continue}d.shown=!1,tl(d),f.push(d)}for(const d of f)ol(d,!1);const c=[];for(const d of f){const u=r!=null&&r.length?K4(d,r):1/0,h=W4(d,i)||d.desired<1.1&&(r==null?void 0:r.length)&&u<3,p=d.speed-d.desired>1;d.speed+=Math.max(-5*l,Math.min(2.1*l,d.desired-d.speed)),d.waiting=!h&&d.speed<1.1?d.waiting+l:0,d.waiting>5&&(d.speed=5),d.braking=p||d.speed<1.2;const m=Math.min(ol(d,!0),u*3),x=Math.min(1,d.t/15,(d.length-d.t)/15,(a-Math.hypot(t-d.x,o-d.z))/64,m/1.35,d.waiting>4?0:1);d.alpha=Math.max(0,Math.min(d.alpha+l*2,x)),d.alpha>.01&&(d.shown=!0,c.push(d))}for(const d of f)d.next=null;return c}const _i=180,al=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]];function J4(e=!0){const t=[];function o(s,i,r=0,l=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.translate(r,l,f),s.setAttribute("finish",new Se(new Float32Array(s.attributes.position.count).fill(i),1)),t.push(s)}function a(s,i,r,l,f,c,d){o(new le(f,c,d),s,i,r,l)}function n(s,i){const r=[],l=[],f=e?3:1,c=4*(f+1);e||(i=i.length>5?[i[0],i[2],i[4],i.at(-1)]:[i[0],i.at(-1)]);for(const[x,[y,v,g,w,b]]of i.entries()){for(let z=0;z<4;z++){const A=z<2?1:-1,P=z===0||z===3?-1:1;for(let k=0;k<=f;k++){const M=(z-1+k/f)*Math.PI/2;r.push(A*(v-b)+b*Math.cos(M),y,(P<0?g:w)-P*b+b*Math.sin(M))}}if(x)for(let z=0;z<c;z++){const A=(x-1)*c+z,P=(x-1)*c+(z+1)%c;l.push(A,A+c,P+c,A,P+c,P)}}const d=r.length/3-c,[,,u,h]=i.at(-1),p=r.length/3;r.push(0,i.at(-1)[0]+.021,(h+u)*.5);for(let x=0;x<c;x++)l.push(p,d+(x+1)%c,d+x);const m=new re;m.setAttribute("position",new Z(r,3)),m.setIndex(l),m.computeVertexNormals(),o(m,s)}n(0,[[.159,.787,-2.049,2.067,.207],[.237,.856,-2.137,2.173,.235],[.358,.878,-2.16,2.207,.224],[.527,.887,-2.167,2.194,.197],[.715,.904,-2.151,2.164,.181],[.78,.899,-2.141,2.13,.189],[.817,.887,-2.115,2.066,.197],[.875,.855,-2.053,1.82,.156],[.928,.832,-1.979,1.24,.148]]),n(1,[[.898,.857,-1.989,1.312,.157],[1.01,.827,-1.863,1.16,.155],[1.304,.733,-1.471,.707,.16],[1.385,.704,-1.323,.557,.163]]),n(0,[[1.362,.719,-1.404,.602,.175],[1.414,.687,-1.335,.51,.202],[1.454,.62,-1.22,.373,.232],[1.469,.532,-1.031,.22,.25]]),e&&(a(2,0,.698,-2.16,1.281,.083,.029),a(4,0,1.358,-1.425,.506,.023,.052),a(5,0,.703,-2.185,.08,.063,.017),a(2,0,.501,-2.173,.555,.166,.019),a(2,0,.375,2.19,1.507,.128,.05),a(2,0,.445,2.207,1.21,.19,.04),a(5,0,.54,2.235,.47,.108,.019),a(2,0,.252,-2.14,1.467,.121,.046),a(2,0,1.375,-1.426,1.245,.025,.1),a(2,0,1.013,-1.869,.462,.02,.025),a(5,0,.297,-2.167,1.423,.014,.014),a(5,0,.514,-2.187,.48,.115,.029));for(const s of[-1,1]){if(!e){a(3,s*.61,.677,2.179,.31,.099,.063),a(4,s*.602,.741,-2.16,.403,.094,.052),a(2,s*.788,1.16,-.28,.074,.53,.085);for(const r of[-1.4,1.39])o(new ae(.337,.337,.203,9).rotateZ(Math.PI/2),2,.835*s,.338,r),o(new Yn(.21,9).rotateY(s*Math.PI/2),5,.948*s,.338,r);continue}const i=new le(.061,.55,.085).rotateZ(s*.289);o(i,2,s*.788,1.16,-.28),o(new le(.055,.54,.097).rotateZ(s*.29),0,s*.788,1.16,-1.11),a(2,s*.857,.986,.836,.126,.069,.074),a(0,s*.936,.994,.83,.176,.111,.142),a(3,s*.61,.677,2.179,.31,.099,.063),a(2,s*.602,.728,-2.15,.42,.154,.064),a(4,s*.602,.766,-2.171,.408,.048,.045),a(4,s*.693,.698,-2.171,.202,.036,.042),a(4,s*.78,.732,-2.17,.039,.096,.049),a(2,s*.833,.748,-1.99,.107,.144,.23),a(4,s*.85,.762,-2.004,.095,.044,.207),a(5,s*.915,1.014,.747,.119,.074,.028),a(2,s*.562,1.425,-.405,.033,.051,1.605),a(2,s*.87,.249,0,.065,.114,2.34);for(const r of[-1.4,1.39])o(new ae(.337,.337,.203,22).rotateZ(Math.PI/2),2,.835*s,.338,r),o(new ae(.225,.225,.024,20).rotateZ(Math.PI/2),5,.949*s,.338,r),a(5,s*.9,.77,r*.55,.014,.032,.17)}return Lt(t)}const Wc={daylight:$,...mi,...No,...pe,...Gr},v0=new J({uniforms:Wc,vertexShader:`
attribute float finish;
attribute vec4 style;
varying vec3 world,norm,pigment,local;
varying float kind,alpha,brake;
varying vec2 idSpin;
void main(){
 vec3 p=position;local=position;
 // Mix compact hatchbacks with longer, taller estate bodies.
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
${Ks}
${Bc}
${ye}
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
}`}),ed=new J({uniforms:Wc,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`});function td(e,t){v0.uniforms.skyline=t;const o=document.createElement("canvas");o.width=224,o.height=1792;const a=o.getContext("2d");a.textAlign="center";for(let p=0;p<32;p++){const m=p*56;a.fillStyle="#101416",a.fillRect(0,m,224,56),a.fillStyle="#f2f4f3",a.fillRect(2,m+2,220,52),a.fillStyle="#214c99",a.fillRect(2,m+2,23,52),a.fillStyle="white",a.font="bold 11px Arial",a.fillText("FIN",13,m+45),a.fillStyle="#101416",a.font="bold 41px Arial",a.fillText(["SIM","VIS","HSL","MAP"][p%4]+"-"+(101+347*p%893),122,m+43,185)}const n=new Dt(o);n.anisotropy=4,v0.uniforms.registration={value:n};let s=[],i=0;Ee("/traffic.json").then(p=>p.json()).then(p=>{s=X4(p)}).catch(p=>console.warn("Simulated traffic unavailable",p));function r(p){const m=new Pe(J4(p),v0,_i),x=new Pe(new xe(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),ed,_i),y=new ct(new Float32Array(_i*4),4).setUsage(kt);for(const v of[m,x])v.count=0,v.frustumCulled=!1,v.geometry.setAttribute("style",y),e.add(v);return m.setColorAt(0,new De),m.instanceMatrix.setUsage(kt),x.instanceMatrix=m.instanceMatrix,{bodies:m,shadows:x,style:y}}const l=r(!0),f=r(!1),c=[l,f],d=Oe()?47:76,u=new mo,h=new De;return(p,m,x,y,v,g,w)=>{const b=y-i;i=y;for(const{bodies:k,shadows:M}of c)k.count=M.count=0;if(x>=1550||!s.length)return;const z=Math.min(930,Math.max(600,350+x*.73));let A=0;const P=Q4(s,p,m,z,b,v,y,w);for(const k of P){if(A++>=_i)break;const M=k.x,S=k.z,I=Q(M+1.4*k.dx,S+1.4*k.dz),D=Q(M-1.4*k.dx,S-1.4*k.dz),C=Q(M-.88*k.dz,S+.88*k.dx),T=Q(M+.88*k.dz,S-.88*k.dx);u.position.set(M,(I+D)/2+.035,S),u.rotation.set(-Math.atan2(I-D,2.8),Math.atan2(k.dx,k.dz),Math.atan2(T-C,1.76),"YXZ"),u.scale.set(.98,1,.91+.17*k.shape),u.updateMatrix(),k.detailed=It(u.position.distanceTo(g),d,k.detailed,14);const{bodies:F,style:_}=k.detailed?l:f,L=F.count++;F.setMatrixAt(L,u.matrix),F.setColorAt(L,h.setRGB(...al[Math.floor(k.paint*al.length)])),_.setXYZW(L,k.shape,k.alpha*Math.min(1,(1550-x)/350),+k.braking,k.t/.337%(Math.PI*2))}for(const{bodies:k,shadows:M,style:S}of c)M.count=k.count,k.count&&(S.needsUpdate=k.instanceMatrix.needsUpdate=k.instanceColor.needsUpdate=!0);return P}}const ns={shoreImage:{value:null},shoreProject:{value:new Ge},shoreStrength:{value:0}},He=new Dr;He.layers.set(1);He.layers.enable(2);const is=new U,od=new U,nl=new U,il=new De,sl=new xa,rl=new xa,ll=new U;let cl,fl,g0,Ii=-1/0,dl=-1/0,hl,ul=!1,En=0;function ad(){En=3}function nd(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let a=0;a<5;a++){const n=is.set((o-2)*.44,(a-2)*.44,0).unproject(e).sub(e.position).normalize();if(n.y>=-.01)continue;const s=-e.position.y/n.y;if(!(s>t*2.7+60)&&(n.multiplyScalar(s).add(e.position),Q(n.x,n.z)<.22))return!0}return!1}function id(e,t,o,a,n,s,i=!1){const r=ns.shoreStrength,l=Oe();if(a>1e3||(l?!i||n<.75:n<.8)){r.value=0;return}const f=o.projectionMatrix.elements,c=cl!==f[0]||fl!==f[5];if((s-dl>160||ll.distanceToSquared(o.position)>2600||Math.abs(rl.dot(o.quaternion))<.998||c)&&(ll.copy(o.position),rl.copy(o.quaternion),cl=f[0],fl=f[5],ul=nd(o,a),dl=s),!ul){r.value=0;return}const d=Math.abs(sl.dot(o.quaternion)),u=!r.value||hl!==$.value||c||d<.996;if(r.value=1-Fe.smoothstep(a,640,1e3),l&&!u&&s-Ii<180||!u&&!En&&s-Ii<550&&(s-Ii<50||d>.99996&&nl.distanceToSquared(o.position)<.02))return;En&&(En=l?0:En-1),Ii=s,hl=$.value,nl.copy(o.position),sl.copy(o.quaternion),g0??(g0=new ho(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:tn})),He.position.copy(o.position),He.position.y*=-1,He.up.copy(od.set(0,1,0).applyQuaternion(o.quaternion)),He.up.y*=-1,is.set(0,0,-1).applyQuaternion(o.quaternion),is.y*=-1,He.lookAt(is.add(He.position)),He.projectionMatrix.copy(o.projectionMatrix),He.projectionMatrix.elements[0]*=.9,He.projectionMatrix.elements[5]*=.9,He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.updateMatrixWorld(),ns.shoreProject.value.multiplyMatrices(He.projectionMatrix,He.matrixWorldInverse);const h=t.background,p=e.getRenderTarget(),m=e.getClearAlpha();e.getClearColor(il);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(g0),e.render(t,He)}finally{e.setRenderTarget(p),e.setClearColor(il,m),t.background=h}ns.shoreImage.value=g0.texture}const Yr=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,a,n,s,i,r])=>{const l=Math.hypot(a-t,n-o);return{id:e,x:t,z:o,d:l,u:(a-t)/l,v:(n-o)/l,r:s/2,h:i,lit:r}});function $c(e,t=!1){return Yr.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
 vec2 axis=vec2(${o.u},${o.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
 }`).join(`
`)}function ss(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function rs(e,t){if(t<0||t>e.d){const o=t<0?-10:e.d+10,a=Q(...ss(e,o))+.04;return e.h-.42+(a-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function dn(e,t){const o=Q(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const a of Yr){const n=(e-a.x)*a.u+(t-a.z)*a.v;if(n>=-10&&n<=a.d+10&&Math.abs((t-a.z)*a.u-(e-a.x)*a.v)<=a.r)return Math.max(o,rs(a,n))}return o}function sd(e,t,o){const{d:a,r:n,lit:s}=o,i=(f,c,d)=>{const[u,h]=ss(o,f,c);return[u,rs(o,f)+d,h]};function r(f,c,d,u,h,p,m,x){const y=i(c,u,m),v=i(d,u,m),g=i(d,h,m),w=i(c,h,m),b=i(c,u,p),z=i(d,u,p),A=i(d,h,p),P=i(c,h,p),k=s&&x===2&&c>=0&&d<=a?10+Math.round(100*a/l):x;f.quad(y,v,g,w,k,c,d,h-u),f.quad(b,P,A,z,3),f.quad(y,b,z,v,x===2?3:x),f.quad(g,A,P,w,x===2?3:x),f.quad(y,w,P,b,x),f.quad(v,z,A,g,x)}const l=Math.ceil(a/4)*2;for(const[f,c]of[[-10,0],[0,a/2],[a/2,a],[a,a+10]]){r(e,f,c,-n,n,-.23,0,2);for(const d of[-1,1]){const u=d*(n-.14);r(e,f,c,u-.12,u+.12,-.56,-.21,3),r(e,f,c,u-.11,u+.11,0,.135,3),r(e,f,c,u-.068,u+.068,1.08,1.18,3);for(const h of[.4,.64,.88])r(t,f,c,u-.024,u+.024,h,h+.04,4);if(f<0||c>a)for(let h=1;h<=5;h++){const p=f<0?-h*2:a+h*2;r(t,p-.045,p+.045,u-.045,u+.045,.13,1.08,4)}}}for(let f=0;f<=l;f++){const c=f*a/l;for(const d of[-1,1]){const u=d*(n-.14);r(t,c-.052,c+.052,u-.052,u+.052,.125,1.08,4),(f===0||f===l||f%5===0)&&e.post(ss(o,c,u*.87),0,[[.23,-.5],[.23,rs(o,c)-.47,3]])}if((f===0||f===l||f%5===0)&&r(e,c-.22,c+.22,-n,n,-.8,-.52,3),s&&f%10===5){const d=n-.14;t.post(ss(o,c,d),rs(o,c),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}const ti=new Set;let Z0=!1;function Gc(e,t,o=2){const a=t&&t.length,n=a?t[0]*o:e.length;ti.size&&ti.clear();let s=Oc(e,0,n,o,!0);const i=[];if(!s||s.next===s.prev)return i;let r=0,l=0,f=0;if(a&&(s=dd(e,t,s,o)),e.length>80*o){r=e[0],l=e[1];let c=r,d=l;for(let u=o;u<n;u+=o){const h=e[u],p=e[u+1];h<r&&(r=h),p<l&&(l=p),h>c&&(c=h),p>d&&(d=p)}f=Math.max(c-r,d-l),f=f!==0?32767/f:0}return K0(s,i,r,l,f),i}function Oc(e,t,o,a,n){let s=null;if(n===kd(e,t,o,a)>0)for(let i=t;i<o;i+=a)s=vl(i/a|0,e[i],e[i+1],s);else for(let i=o-a;i>=t;i-=a)s=vl(i/a|0,e[i],e[i+1],s);return s&&oi(s,s.next)&&(ni(s),s=s.next),s}function va(e,t=e){const o=t===e;let a=e,n;do n=!1,a!==a.next&&(ti.size===0||!ti.has(a))&&(oi(a,a.next)||Ue(a.prev,a,a.next)===0)?((o||a===t)&&(t=a.prev),Z0=!0,ni(a),a=a.prev,n=!0):(o||a!==t)&&(a=a.next,n=!o);while(n||a!==t);return t}function K0(e,t,o,a,n){n&&xd(e,o,a,n);let s=e,i=!1;for(;e.prev!==e.next;){const r=e.prev,l=e.next;if(Ue(r,e,l)<0&&(n?ld(e,o,a,n):rd(e))){t.push(r.i,e.i,l.i),ni(e),e=l,s=l;continue}if(e=l,e===s){if(Z0=!1,e=va(e),Z0){s=e;continue}if(!i){e=cd(e,t),s=e,i=!0;continue}fd(e,t,o,a,n);break}}}function rd(e){const t=e.prev,o=e,a=e.next,n=t.x,s=o.x,i=a.x,r=t.y,l=o.y,f=a.y,c=Math.min(n,s,i),d=Math.min(r,l,f),u=Math.max(n,s,i),h=Math.max(r,l,f);let p=a.next;for(;p!==t;){if(p.x>=c&&p.x<=u&&p.y>=d&&p.y<=h&&!(n===p.x&&r===p.y)&&Ms(n,r,s,l,i,f,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ld(e,t,o,a){const n=e.prev,s=e,i=e.next,r=n.x,l=s.x,f=i.x,c=n.y,d=s.y,u=i.y,h=Math.min(r,l,f),p=Math.min(c,d,u),m=Math.max(r,l,f),x=Math.max(c,d,u),y=tr(h,p,t,o,a),v=tr(m,x,t,o,a);let g=e.prevZ;for(;g&&g.z>=y;){if(g.x>=h&&g.x<=m&&g.y>=p&&g.y<=x&&g!==i&&!(r===g.x&&c===g.y)&&Ms(r,c,l,d,f,u,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.prevZ}let w=e.nextZ;for(;w&&w.z<=v;){if(w.x>=h&&w.x<=m&&w.y>=p&&w.y<=x&&w!==i&&!(r===w.x&&c===w.y)&&Ms(r,c,l,d,f,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function cd(e,t){let o=e,a=!1;do{const n=o.prev,s=o.next.next;Hc(n,o,o.next,s,!1)&&ai(n,s)&&ai(s,n)&&(t.push(n.i,o.i,s.i),ni(o),ni(o.next),o=e=s,a=!0),o=o.next}while(o!==e);return a?va(o):o}function fd(e,t,o,a,n){let s=e;do{let i=s.next.next;for(;i!==s.prev;){if(s.i!==i.i&&bd(s,i)){let r=Zc(s,i);s=va(s,s.next),r=va(r,r.next),K0(s,t,o,a,n),K0(r,t,o,a,n);return}i=i.next}s=s.next}while(s!==e)}let Q0=!1;function dd(e,t,o,a){const n=[];for(let s=0,i=t.length;s<i;s++){const r=t[s]*a,l=s<i-1?t[s+1]*a:e.length,f=Oc(e,r,l,a,!1);f===f.next&&ti.add(f),n.push(wd(f))}n.sort(hd),pd(e.length/a,t.length),Yc(o,o),Q0=!0;for(let s=0;s<n.length;s++)o=ud(n[s],o);return Q0=!1,va(o)}function hd(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function ud(e,t){const o=vd(e,t);if(!o)return t;const a=Zc(o,e),n=a.next;return Yc(o,n.next),va(a,a.next),va(o,o.next)}const Xc=16;let Ie=new Float64Array(0),bs=0;const J0=[],er=[];function pd(e,t){const o=Math.ceil((e+2*t)/Xc)+t+2;Ie.length<o*4&&(Ie=new Float64Array(o*4)),bs=0}function Yc(e,t){let o=e;do{const a=bs++;J0[a]=o;let n=o.x,s=o.y,i=o.x,r=o.y,l=0;do{const c=o.next;o.z=a,c.x<n&&(n=c.x),c.x>i&&(i=c.x),c.y<s&&(s=c.y),c.y>r&&(r=c.y),o=c}while(++l<Xc&&o!==t);er[a]=o;const f=a*4;Ie[f]=n,Ie[f+1]=s,Ie[f+2]=i,Ie[f+3]=r}while(o!==t)}function md(e,t){const o=e.z*4;t.x<Ie[o]&&(Ie[o]=t.x),t.y<Ie[o+1]&&(Ie[o+1]=t.y),t.x>Ie[o+2]&&(Ie[o+2]=t.x),t.y>Ie[o+3]&&(Ie[o+3]=t.y)}function pl(e){let t=er[e];for(;t.prev.next!==t;)t=t.next;return er[e]=t,t}function ml(e){let t=J0[e];for(;t.prev.next!==t;)t=t.next;return J0[e]=t,t}function vd(e,t){let o=t;const a=e.x,n=e.y;let s=-1/0,i;if(oi(e,o))return o;for(let u=0,h=0;u<bs;u++,h+=4){if(n<Ie[h+1]||n>Ie[h+3]||Ie[h]>a||Ie[h+2]<=s)continue;const p=pl(u);o=ml(u);do{if(o.prev.next===o){if(oi(e,o.next))return o.next;if(n<=o.y&&n>=o.next.y&&o.next.y!==o.y){const m=o.x+(n-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=a&&m>s&&(s=m,i=o.x<o.next.x?o:o.next,m===a))return i}}o=o.next}while(o!==p)}if(!i)return null;const r=i.x,l=i.y,f=Math.min(n,l),c=Math.max(n,l);let d=1/0;for(let u=0,h=0;u<bs;u++,h+=4){if(Ie[h+2]<r||Ie[h]>a||Ie[h+3]<f||Ie[h+1]>c)continue;const p=pl(u);o=ml(u);do{if(o.prev.next===o&&a>=o.x&&o.x>=r&&a!==o.x&&Ms(n<l?a:s,n,r,l,n<l?s:a,n,o.x,o.y)){const m=Math.abs(n-o.y)/(a-o.x);(ai(o,e)||o.y===n&&o.next.y===n&&o.next.x>a)&&(m<d||m===d&&(o.x>i.x||o.x===i.x&&gd(i,o)))&&(i=o,d=m)}o=o.next}while(o!==p)}return i}function gd(e,t){return Ue(e.prev,e,t.prev)<0&&Ue(t.next,e,e.next)<0}const bt=[];let Da=[],Zo=new Uint32Array(0),hn=new Uint32Array(0);const un=new Uint32Array(256);function xd(e,t,o,a){let n=e,s=0;do n.z=tr(n.x,n.y,t,o,a),bt[s++]=n,n=n.next;while(n!==e);yd(s);let i=null;for(let r=0;r<s;r++){const l=bt[r];l.prevZ=i,i&&(i.nextZ=l),i=l}i.nextZ=null,bt.fill(null,0,s),Da.fill(null,0,s)}function yd(e){if(e<=32){for(let t=1;t<e;t++){const o=bt[t],a=o.z;let n=t-1;for(;n>=0&&bt[n].z>a;)bt[n+1]=bt[n],n--;bt[n+1]=o}return}Zo.length<e&&(Zo=new Uint32Array(e),hn=new Uint32Array(e),Da=new Array(e));for(let t=0;t<e;t++)Zo[t]=bt[t].z;Li(e,bt,Zo,Da,hn,0),Li(e,Da,hn,bt,Zo,8),Li(e,bt,Zo,Da,hn,16),Li(e,Da,hn,bt,Zo,24)}function Li(e,t,o,a,n,s){un.fill(0);for(let r=0;r<e;r++)un[o[r]>>>s&255]++;let i=0;for(let r=0;r<256;r++){const l=un[r];un[r]=i,i+=l}for(let r=0;r<e;r++){const l=o[r],f=un[l>>>s&255]++;a[f]=t[r],n[f]=l}}function tr(e,t,o,a,n){return e=(e-o)*n|0,t=(t-a)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function wd(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function Ms(e,t,o,a,n,s,i,r){return(n-i)*(t-r)>=(e-i)*(s-r)&&(e-i)*(a-r)>=(o-i)*(t-r)&&(o-i)*(s-r)>=(n-i)*(a-r)}function bd(e,t){const o=oi(e,t)&&Ue(e.prev,e,e.next)>0&&Ue(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||ai(e,t)&&ai(t,e)&&(Ue(e.prev,e,t.prev)!==0||Ue(e,t.prev,t)!==0))&&!Md(e,t)&&(o||zd(e,t))}function Ue(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function oi(e,t){return e.x===t.x&&e.y===t.y}function Hc(e,t,o,a,n=!0){const s=Ue(e,t,o),i=Ue(e,t,a),r=Ue(o,a,e),l=Ue(o,a,t);return(s>0&&i<0||s<0&&i>0)&&(r>0&&l<0||r<0&&l>0)?!0:n?!!(s===0&&Fi(e,o,t)||i===0&&Fi(e,a,t)||r===0&&Fi(o,e,a)||l===0&&Fi(o,t,a)):!1}function Fi(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function Md(e,t){const o=Math.min(e.x,t.x),a=Math.max(e.x,t.x),n=Math.min(e.y,t.y),s=Math.max(e.y,t.y);let i=e;do{const r=i.next;if(i.x>a&&r.x>a||i.x<o&&r.x<o||i.y>s&&r.y>s||i.y<n&&r.y<n){i=r;continue}if(i.i!==e.i&&r.i!==e.i&&i.i!==t.i&&r.i!==t.i&&Hc(i,r,e,t))return!0;i=r}while(i!==e);return!1}function ai(e,t){return Ue(e.prev,e,e.next)<0?Ue(e,t,e.next)>=0&&Ue(e,e.prev,t)>=0:Ue(e,t,e.prev)<0||Ue(e,e.next,t)<0}function zd(e,t){let o=e,a=!1;const n=(e.x+t.x)/2,s=(e.y+t.y)/2;do{const i=o.next;o.y>s!=i.y>s&&n<(i.x-o.x)*(s-o.y)/(i.y-o.y)+o.x&&(a=!a),o=i}while(o!==e);return a}function Zc(e,t){const o=or(e.i,e.x,e.y),a=or(t.i,t.x,t.y),n=e.next,s=t.prev;return e.next=t,t.prev=e,o.next=n,n.prev=o,a.next=o,o.prev=a,s.next=a,a.prev=s,a}function vl(e,t,o,a){const n=or(e,t,o);return a?(n.next=a.next,n.prev=a,a.next.prev=n,a.next=n):(n.prev=n,n.next=n),n}function ni(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Q0&&md(e.prev,e.next)}function or(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function kd(e,t,o,a){let n=0;for(let s=t,i=o-a;s<o;s+=a)n+=(e[i]-e[s])*(e[s+1]+e[i+1]),i=s;return n}const Sd=new J({uniforms:{daylight:$,...pe},side:Ve,vertexShader:`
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
    ${ye}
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
    }`}),ii=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),ls=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o],it=(e,t)=>[e[0],t,e[1]],Na=e=>Q(e[0],e[1]);class gl{constructor(){ki(this,"xyz",[]);ki(this,"st",[]);ki(this,"kind",[])}triangle(t,o,a,n,s){this.xyz.push(...t,...o,...a),this.st.push(...s),this.kind.push(n,n,n)}quad(t,o,a,n,s,i=0,r=1,l=1){this.triangle(t,o,a,s,[i,0,r,0,r,l]),this.triangle(a,n,t,s,[r,l,i,l,i,0])}post([t,o],a,n){for(let s=0;s<8;s++){const i=s*Math.PI/4,r=i+Math.PI/4,l=(f,[c,d])=>[t+Math.cos(f)*c,a+d,o+Math.sin(f)*c];for(let f=1;f<n.length;f++){const c=n[f-1],d=n[f];d[0]===0?this.triangle(l(i,c),l(r,c),l(i,d),d[2],[0,0,1,0,0,1]):this.quad(l(i,c),l(r,c),l(r,d),l(i,d),d[2])}}}mesh(){const t=new re;t.setAttribute("position",new Z(this.xyz,3)),t.setAttribute("uv",new Z(this.st,2)),t.setAttribute("finish",new Ys(this.kind,1)),t.computeBoundingSphere();const o=new be(t,Sd);return o.layers.enable(1),o}}function Ad(e,t,o,a,n){const s=o[a-1],i=o[a],r=ii(s,i);if(r<.09)return;const l=(u,h)=>u===s?Ba(o,a-1,h):u===i?Ba(o,a,h):[u[0]-(i[1]-s[1])*h/r,u[1]+(i[0]-s[0])*h/r],f=Math.ceil(r/4);let c=0;const d=u=>Math.max(n&&u[0]<2582?2.2:.88,Na(u)+.21,Na(l(u,-.95))+.12);for(let u=0;u<f;u++){const h=u===0?s:ls(s,i,u/f),p=u===f-1?i:ls(s,i,(u+1)/f),m=d(h),x=d(p),y=it(l(h,.18),m),v=it(l(p,.18),x),g=it(l(h,-.95),m),w=it(l(p,-.95),x);e.quad(it(l(h,.18),-.16),it(l(p,.18),-.16),v,y,0,c,c+r/f,m+.16),e.quad(y,v,w,g,1,c,c+r/f),e.quad(g,w,it(l(p,-1.68),Na(l(p,-1.68))-.06),it(l(h,-1.68),Na(l(h,-1.68))-.06),0,c,c+r/f),u===0&&a===1&&e.quad(y,g,it(l(h,-.95),-.15),it(l(h,.18),-.15),0),u===f-1&&a===o.length-1&&e.quad(v,w,it(l(p,-.95),-.15),it(l(p,.18),-.15),0),c+=r/f}for(let u=7;u<r-3;u+=20){const h=ls(s,i,u/r),p=d(h);t.post(l(h,-.42),p,[[.25,-.11],[.25,.075,4],[.155,.09,4],[.155,.38,4],[.26,.41,5],[.26,.505,5],[0,.505,5]]),t.post(l(h,.29),p,[[.19,-p-.06],[.19,-.14,4],[0,-.14,4]])}}function pn(e,t,o,a,n,s=!1){const i=o.flat(),r=Gc(i);let l=0,f=0;for(let y=0;y<o.length;y++){const v=ii(o[y],o[(y+1)%o.length]);v>f&&(l=y,f=v)}if(!f)return;const c=o[l],d=o[(l+1)%o.length],u=(d[0]-c[0])/f,h=(d[1]-c[1])/f,p=([y,v])=>[(y-c[0])*u+(v-c[1])*h,(v-c[1])*u-(y-c[0])*h],m=n??(y=>Math.max(a?1.05:.61,Na(y)+.16)),x=y=>it(y,m(y));for(let y=0;y<r.length;y+=3){const v=o[r[y]],g=o[r[y+1]],w=o[r[y+2]];e.triangle(x(v),x(g),x(w),a?1:2,[...p(v),...p(g),...p(w)])}for(let y=0;y<o.length;y++){const v=o[y],g=o[(y+1)%o.length],w=ii(v,g);if(e.quad(x(v),x(g),it(g,-.1),it(v,-.1),a?0:3,0,w),!s)for(let b=3;b<w-1;b+=12){const z=ls(v,g,b/w);t.post(z,0,[[.12,-.1],[.12,m(v)+(m(g)-m(v))*b/w+.24,3],[0,m(v)+(m(g)-m(v))*b/w+.24,7]])}}}function Pd(e,t){const o=t[0]>2497&&t[0]<2581&&t[1]>2775&&t[1]<2804?2.13:Na(t);e.post(t,o,[[.047,-.15],[.047,1.63,4],[0,1.63,4]]);const a=(n,s)=>{const i=n*Math.PI/10,r=s*Math.PI/3,l=.31+.061*Math.cos(r);return[t[0]+l*Math.cos(i),o+1.23+l*Math.sin(i),t[1]+.125+.061*Math.sin(r)]};for(let n=0;n<20;n++)for(let s=0;s<6;s++)e.quad(a(n,s),a(n+1,s),a(n+1,s+1),a(n,s+1),n%5===0?7:6)}function Ba(e,t,o){const a=e[Math.max(0,t-1)],n=e[t],s=e[Math.min(e.length-1,t+1)],i=(c,d)=>{const u=ii(c,d)||1;return[(c[1]-d[1])/u,(d[0]-c[0])/u]},r=i(a,n),l=i(n,s),f=o/Math.max(.5,1+r[0]*l[0]+r[1]*l[1]);return[n[0]+(r[0]+l[0])*f,n[1]+(r[1]+l[1])*f]}function*Cd(e,t){var l;const o=new Map;function a([f,c]){const d=Math.floor(f/960)+":"+Math.floor(c/960);return o.has(d)||o.set(d,[new gl,new gl]),o.get(d)}for(const f of Yr)sd(...a([f.x,f.z]),f),yield;const n=new Map(t.walls.map(([,f])=>[f[0].join(),f])),s=new Set(t.walls.map(([,f])=>f.at(-1).join())),i=[];for(const[f,c]of n){if(s.has(f))continue;const d=c.slice(),u=new Set([f]);for(;n.has(d.at(-1).join())&&!u.has(d.at(-1).join());){const h=d.at(-1).join();u.add(h),d.push(...n.get(h).slice(1))}i.push(d)}const r=(l=t.walls.find(([f])=>f===117426265))==null?void 0:l[1][0];for(const f of i){const c=f[0]===r;if(c){const d=()=>2.13;pn(...a(f[1]),f.slice(1,9),!0,d,!0),pn(...a(f[9]),[...f.slice(9),[2497,2796]],!0,d,!0)}for(let d=1;d<f.length;d++)Ad(...a(f[d]),f,d,c),yield}for(const[f,c,d,u]of t.decks){const h=a(u[0]);if(f===117426287)pn(...h,u.slice(0,-1),d,([p,m])=>Math.min(2.13,1.16+.081*(p-2484.5)+.054*(m-2790.86)));else if(!c)pn(...h,u.slice(0,-1),d);else for(let p=1;p<u.length;p++){const m=u[p-1],x=u[p];ii(m,x)<.1||pn(...h,[Ba(u,p-1,c/2),Ba(u,p,c/2),Ba(u,p,-c/2),Ba(u,p-1,-c/2)],d)}yield}for(const f of t.rings)Pd(a(f)[1],f),yield;for(const f of o.values())for(const[c,d]of f.entries()){if(!d.xyz.length)continue;const u=d.mesh(),h=new Os,{center:p,radius:m}=u.geometry.boundingSphere;h.position.copy(p),u.position.copy(p).multiplyScalar(-1),h.addLevel(u,0),h.addLevel(new $o,m+(c?320:1700),.08),e.add(h),yield}Bo()}async function Td(e){try{const t=await Ee("/harbor.json");if(!t.ok)throw Error(t.status);const o=Cd(e,await t.json());let a=performance.now();for(;!o.next().done;)performance.now()-a<3||(await new Promise(requestAnimationFrame),a=performance.now())}catch(t){console.warn("Harbour unavailable",t)}}function Hr(e){const t=new jr(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const _d=`
varying vec2 st;
void main(){
 st=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`,Id=`
varying vec2 st;
uniform sampler2D frame,depths;
uniform vec2 pixel;
uniform mat4 unproject;
uniform bool daylight;
vec3 positionAt(vec2 uv){
 float d=texture2D(depths,uv).r;
 vec4 v=unproject*vec4(uv*2.-1.,d*2.-1.,1.);
 return v.xyz/v.w;
}
vec3 gradient(vec3 p,vec2 origin,vec2 stepUV){
 vec3 l=p-positionAt(origin-stepUV),r=positionAt(origin+stepUV)-p;
 return abs(l.z)<abs(r.z)?l:r;
}
float contact(){
 vec2 uv=(floor(st/pixel)+.5)*pixel;
 vec3 p=positionAt(uv);
 if(p.z< -2300.)return 0.;
 vec3 tangent=gradient(p,uv,vec2(pixel.x,0.));
 vec3 bitangent=gradient(p,uv,vec2(0.,pixel.y));
 vec3 N=normalize(cross(tangent,bitangent));
 // At arm's length a metre-wide kernel projects hundreds of pixels,
 // leaving sharp, displaced silhouettes behind hands and headrests.
 float radius=min(10.,max(.085,-p.z*mix(.039,.019,smoothstep(8.,65.,-p.z))));
 float pixels=clamp(radius/(-p.z*pixel.y*.8284),3.,48.);
 // Interleave the sample spiral over adjacent half-resolution texels.
 // The composite gathers all phases and the sequence stays fixed in time.
 vec2 tile=mod(floor(gl_FragCoord.xy),4.);
 float phase=6.2831853*fract(dot(tile,vec2(.25,.5625)));
 vec2 direction=vec2(cos(phase),sin(phase));
 float ao=0.;
 for(int i=0;i<12;i++){
   float t=(float(i)+1.)/12.;
   vec2 offset=round(direction*(1.+pixels*t*t))*pixel;
   vec3 v=positionAt(uv+offset)-p;
   float d2=max(dot(v,v),.0001);
   float weight=1.-smoothstep(.0,radius*radius,d2);
   ao+=max(dot(N,v)*inversesqrt(d2)-.13,0.)*weight;
   direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
 }
 return min(.62,ao*.249);
}
void main(){
 vec3 c=texture2D(frame,st).rgb;
 float peak=max(c.r,max(c.g,c.b));
 float energy=daylight?smoothstep(.72,.975,peak):smoothstep(.34,.91,peak);
 gl_FragColor=vec4(c*energy,contact());
}`,xl=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
 gl_FragColor=sum/9.;
}`,Ld=`
uniform sampler2D frame,glow,wide;
uniform bool daylight;
uniform vec2 pixel;
varying vec2 st;
void main(){
 vec3 c=texture2D(frame,st).rgb;
 vec2 dx=vec2(1.,1.)*pixel*1.35;
 vec2 dy=vec2(dx.x,-dx.y);
 vec4 filtered=.25*(texture2D(glow,st+dx)+texture2D(glow,st-dx)+texture2D(glow,st+dy)+texture2D(glow,st-dy));
 vec3 scatter=texture2D(wide,st).rgb;
 vec3 micro=.25*(texture2D(frame,st+dx).rgb+texture2D(frame,st-dx).rgb+texture2D(frame,st+dy).rgb+texture2D(frame,st-dy).rgb);
 c+=clamp((c-micro)*.15,-.026,.026);
 c*=vec3(1.)-filtered.a*(daylight?vec3(.84,.80,.72):vec3(.65,.66,.69));
 vec3 spill=daylight?.045*filtered.rgb+.117*scatter:.21*filtered.rgb+.68*scatter;
 c+=spill*max(1.-c,0.);
 gl_FragColor=vec4(c,1.);
}`;function Fd(){const e=new Ur(1,1,qr),t=new ho(1,1,{depthTexture:e,samples:4}),o=new ho(1,1,{depthBuffer:!1}),a=new ho(1,1,{depthBuffer:!1}),n=new ho(1,1,{depthBuffer:!1}),s=new re;s.setAttribute("position",new Z([-1,-1,0,3,-1,0,-1,3,0],3));const i={daylight:$,frame:{value:t.texture},depths:{value:e},pixel:{value:new Qt},unproject:{value:new Ge},glow:{value:o.texture},wide:{value:n.texture}},r=new c3;function l(m,x=i){const y=new be(s,new J({vertexShader:_d,fragmentShader:m,uniforms:x,depthWrite:!1,depthTest:!1}));return y.frustumCulled=!1,y}const f=l(Id),c=l(Ld),d={value:new Qt},u={value:new Qt},h=l(xl,{glow:i.glow,tap:d}),p=l(xl,{glow:{value:a.texture},tap:u});return(m,x,y)=>{const{width:v,height:g}=m.domElement;t.setSize(v,g),o.setSize(Math.ceil(v/2),Math.ceil(g/2)),a.setSize(Math.ceil(v/6),Math.ceil(g/6)),n.setSize(Math.ceil(v/12),Math.ceil(g/12)),i.pixel.value.set(1/v,1/g),i.unproject.value.copy(y.projectionMatrixInverse),d.value.set(2/v,2/g),u.value.set(8/v,8/g),m.setRenderTarget(t),m.render(x,y),m.setRenderTarget(o),m.render(f,r),m.setRenderTarget(a),m.render(h,r),m.setRenderTarget(n),m.render(p,r),m.setRenderTarget(null),m.render(c,r)}}let yl;function Dd(e,t,o,a){if(a<.8||Oe()||e.capabilities.maxSamples<4){e.render(t,o);return}yl??(yl=Fd()),yl(e,t,o)}const Rn=new Map,ar=[],Kc=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function Ed(e,t){Rn.clear(),ar.length=0;for(const[,,o,a,n,,,s,i]of e){if(!(a&2))continue;const r=Math.cos(o),l=Math.sin(o),f={x:s,z:i,c:r,s:l};for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){const y=Kc(s,i)+m+x*65536;Rn.has(y)||Rn.set(y,[]),Rn.get(y).push(f)}if(!(a&4))continue;let c=127;for(const m of n)c=(c*173+m.charCodeAt(0))%2147483647;const d=c;let u=0;const h=()=>(c=c*16807%2147483647)/2147483647,p=h();if(!(p>.49&&n!=="H2044"))for(const m of p<.095?[-.194,1.008]:[.121+h()*.687]){const x=s+m*r-.174*l,y=i+m*l+.174*r,v={attendance:ys(d+u++),seated:!0,locked:!0,walk:0,dx:0,dz:0,vx:0,vz:0,dt:0,px:x,pz:y,ax:x,az:y,raise:0,ground:0,y:t(s,i)+.074,dir:Math.PI-o,phase:h(),angles:new Float32Array(6),size:.908+h()*.13,skin:Math.sqrt(h()),hair:h(),choice:h()};ar.push(v)}}}function Rd(e,t,o,a,n,s,i=1){for(const r of ar)r.attendance>=i||(r.ax-a)**2+(r.az-n)**2>s*s||(r.distance=(r.ax-o.x)**2+(r.az-o.z)**2+(r.y-o.y)**2,r.coat=t[Math.floor(r.choice*t.length)],e.push(r))}function jd(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const a=o?-.268:.096,n=-Math.acos((t-.078-.411*Math.cos(a))/.441);e.angles.set([n,a-n,-a],o*3)}}function Ud(e){const t=Rn.get(Kc(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:a,c:n,s}of t){const i=e.ax-o,r=e.az-a;if(i*i+r*r>100)continue;const l=i*e.dx+r*e.dz,f=i*e.dz-r*e.dx,c=Math.abs(e.dx*n+e.dz*s),d=Math.abs(e.dz*n-e.dx*s),u=2.1*c+.71*d+.4,p=2.1*d+.71*c+.42-Math.abs(f);if(p<=0)continue;const m=Math.max(0,Math.min(1,1-(Math.abs(l)-u)/(2.3+p*1.35))),x=(f<-1e-4?-1:1)*p*m*m*(3-2*m);e.ax+=e.dz*x,e.az-=e.dx*x}e.dt||(e.px=e.ax,e.pz=e.az)}}function qd(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:a,s:n}of e.shelters){const s=(e.px-t)*a+(e.pz-o)*n,i=(e.pz-o)*a-(e.px-t)*n,r=2.41-Math.abs(s),l=1.03-Math.abs(i);r<=0||l<=0||(r<l?(e.px+=Math.sign(s)*r*a,e.pz+=Math.sign(s)*r*n):(e.px-=Math.sign(i||1)*l*n,e.pz+=Math.sign(i||1)*l*a))}}const Vd=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),Wa={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:Vd}};let wl=!1;function Qc(){if(wl||typeof document>"u")return;wl=!0;const e=Oe();for(const[t,o,a]of[["/commuters.webp",Wa.faceSheet,Wa.faceReady],["/outerwear.webp",Wa.fabricSheet,Wa.fabricReady]])Ee(t).then(n=>{if(!n.ok)throw Error(n.statusText);return n.blob()}).then(n=>Go(n,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async n=>{const s=new Nt(n);s.flipY=!1,s.anisotropy=4,await gt(),s.needsUpdate=!0,o.value=s,a.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const Nd=`
  // Keep the eyes, mouth and skin in the head's rest coordinates, even
  // as the character looks around, bends, blinks or changes expression.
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
`,nr=`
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
   // Compress the chin projection to preserve the lower lip and crease.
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
`,Zr=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),Jc={value:0},sn=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}];function e2(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const a of sn){const n=e-a.x,s=t-a.z,i=Math.cos(a.yaw),r=Math.sin(a.yaw),l=Math.abs(-n*r-s*i-4.85)-4.85,f=Math.abs(i*n-r*s)-a.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,f))+Math.min(0,Math.max(l,f)))}return o}function Bd(e,t,o=0){return e2(e,t)<=o}function t2(e,t){const o=Math.max(0,Math.min(1,(2.5-e2(e,t))/1.48));return 4.93*o*o*(3-2*o)}const Wd=sn.map(({x:e,z:t,yaw:o,width:a})=>{const n=Math.cos(o),s=Math.sin(o);return`{
  vec2 d=pos.xz-vec2(${e},${t});
  float along=dot(d,vec2(${-s},${-n}));
  if(along>1.46&&along<9.19&&abs(dot(d,vec2(${n},${-s})))<${(a/2-.37).toFixed(3)})discard;
 }`}).join(`
`);let mn;function $d(){if(mn)return mn;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,a]of sn.entries()){const n=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,n,1024,128),t.fillStyle="#cf1525",t.fillRect(0,n,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,n+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,n+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,n+43,288),t.fillStyle="#10549b",t.fillRect(0,n+75,65,53),t.fillRect(957,n+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(a.code,17,n+105),t.fillText(a.code,973,n+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,n+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,a]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const n=[297,414,554,687,808,940][o],s=[429,429,368,368,368,441][o];t.beginPath(),t.arc(n,s,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(a,n-28,s+27,98)}return mn=new Dt(e),mn.anisotropy=4,mn}const nt=[.28,.302,.317],zo=[.599,.467,.297],vn=[1,.87,.61,1],Di=[.076,.086,.091],Et=[.417,.383,.37,2],bl=[.243,.411,.338,3],x0=[.22,.34,.36,4],Gd=[.671,.703,.71],gn=[.136,.16,.154],Ml=[.967,.716,.12];function Od({code:e,width:t}){const o=[],a=[],n=t/2,s=e==="K",i=(h,p,m,x,y)=>{h.index&&(h=h.toNonIndexed()),h.translate(p,m,-x);const v=new Float32Array(h.attributes.position.count*4);for(let g=0;g<v.length;g+=4)v.set(y,g);h.setAttribute("paint",new Se(v,4)),(y===x0?a:o).push(h)};function r(h,p,m,x,y,v,g,w=0){i(new le(x,y,v).rotateX(w),h,p,m,g)}function l(h,p,m,x,y,v,g){const w=new xe(x,y).rotateY(v),b=w.attributes.uv;for(let z=0;z<b.count;z++)b.setXY(z,(g[0]+b.getX(z)*g[2])/1024,1-(g[1]+(1-b.getY(z))*g[3])/512);i(w,h,p,m,[1,1,1,7])}r(0,-.243,.705,t,.546,1.81,Et),r(0,-2.62,1.43,t,4.76,.18,gn);const f=s?11.55:14.15,c=f+5;r(0,-2.26,c,t,4.28,.25,Et),r(0,-.191,(c+9.13)/2,t,.142,c-9.13,Et),r(0,-3.966,(c+9.34)/2,t,.338,c-9.34,Et);for(const h of[-1,1])r(h*(n-.14),-2.19,(c+9.22)/2,.56,4.12,c-9.22,Et),r(h*(n-.76),-2.08,f+.8,.37,3.8,.52,nt),r(h*(n-.76),-1.026,f+.8,.48,.115,.61,zo),r(h*(n-.76),-1.17,f+.8,.44,.16,.54,vn),r(h*(n-.448),-2.95,(c+9.22)/2,.103,.38,c-9.22,zo);for(let h=10;h<c;h+=1.75)r(0,-.403,h,t-.6,.308,.21,nt),r(0,-.575,h,t-1.45,.048,.125,vn);r(0,-2.05,f+1.33,s?1.07:1.81,3.83,.195,Et),r(0,-1.69,f+1.218,.73,.789,.041,nt),l(0,-1.69,f+1.184,.702,.751,0,[1,257,253,254]),r(0,-1.47,f,t-1.65,.53,.158,gn),l(0,-1.47,f-.085,t-1.7,.492,0,[3,s?2:130,1018,124]);for(const h of[-1,1])r(h*.675,-2.495,c-.235,1.327,2.58,.14,nt),r(h*.675,-2.285,c-.334,1.15,1.89,.062,[.32,.401,.412]);r(0,-.196,9.079,t-.6,.15,.11,nt),r(0,-.286,9.06,t-.92,.043,.055,vn),r(0,-4.41,5.45,t,.26,8.15,nt),r(0,1.43,9.4,t,3.21,.26,Et),r(0,2.973,4.81,t,.286,9.65,nt),r(0,3.42,4.8,t+.174,.735,9.9,gn),r(0,3.813,4.8,t+.2,.087,9.94,bl);for(let h=0;h<12;h++){r(0,3.107+h*.054,-.171,t+.12,.021,.082,nt);for(const p of[-1,1])r(p*(n+.089),3.107+h*.054,4.82,.042,.022,9.79,nt)}for(let h=-n+.226;h<n;h+=.55)r(h,3.88,4.8,.032,.06,9.88,bl);for(let h=.43;h<9.5;h+=1.17)r(0,2.788,h,t-.18,.081,.055,zo),r(0,2.805,h+.22,t-.745,.043,.097,vn);r(0,2.62,-.062,t-.08,.532,.151,Di),l(0,2.62,-.146,t-.17,.497,0,[3,s?2:130,1018,124]);for(const h of[-1,1]){const p=h*(n-.141);r(p,-1.96,5.13,.561,4.73,8.47,Et),r(p,.222,4.785,.269,.682,9.68,Et),r(p,2.661,4.8,.289,.38,9.69,zo);for(let x=0;x<=6;x++){const y=.083+x*1.564;r(p,1.482,y,.224,2.997,.113,nt),r(p+h*.115,1.498,y,.043,2.902,.064,zo),x<6&&r(p,1.493,y+.782,.031,2.046,1.49,x0)}for(const x of[.569,1.151,2.444])r(p,x,4.812,.193,.067,9.521,zo);r(p,3.402,-.189,.079,.782,.074,nt),r(p,3.888,-.034,.112,1.41,.112,nt),r(p,4.49,-.035,.662,.822,.14,Di);for(const x of[0,Math.PI])l(p,4.518,-.035-.073*Math.cos(x),.627,.731,x,[1,257,253,254]);const m=h*(n-.552);r(m,1.178,.123,.711,2.234,.043,x0);for(const x of[-.383,.383])r(m+x,1.187,.123,.06,2.362,.102,zo);for(const x of[.158,1.063,2.263])r(m,x,.123,.769,.103,.106,zo);r(m-h*.28,1.172,.044,.032,.396,.044,Gd),r(h*(n-.431),1.041,5.092,.214,.133,8.117,nt)}const d=n-.42,u=s?0:.81;for(const h of[-1,1]){const p=s||h===1,m=h<0?(u-d)/2:(u+d)/2,x=d+h*-u,y=x-(p?.474:.224),v=s&&h>0?1:-1;r(m,.04,1.431,x,.058,.489,[.55,.59,.63,8]);for(const g of[-1,1]){const w=m+g*(y/2+.088),b=-Math.atan(.5);r(w,-1.602,5.508,.098,1.137,8.166,p?nt:Et,b),r(w,-.978,5.508,.115,.098,8.208,Di,b),r(w,.91,1.463,.111,.096,.857,Di),r(w,.46,1.411,.103,.902,.621,nt),r(w,.836,1.11,.087,.127,.067,vn),p&&(i(new xe(.099,.099),w,.627,1.094,[0,0,0,v<0?10:9]),r(w,-1.704,5.508,.11,.031,8.084,[.77,.732,.645,1],b))}for(let g=p?-1:0;g<(p&&v<0?22:21);g++){const w=1.61+g*.38;r(m,-.11-g*.19,w,y,.225,.3799,p?[.395,.426,.433,v<0?5:6]:Et)}r(m,-2.454,5.412,y,.224,8.66,gn,-Math.atan(.5)),r(m,.077,1.594,y,.015,.054,Ml)}for(let h=0;h<6;h++)r(0,.036,.509+h*.063,t-.88,.014,.028,Ml);return r(0,1.415,9.223,t-.55,1.265,.08,gn),l(0,1.415,9.17,t-.694,1.145,0,[258,258,764,252]),[Lt(o),Lt(a)]}function Xd(e,t){for(const o of sn)Od(o).forEach((a,n)=>{const s=n===1,i=new J({uniforms:{daylight:$,...pe,treadPhase:Jc,...Zr[o.code==="K"?0:1],signs:{value:$d()}},transparent:s,depthWrite:!s,side:s?Ve:f3,vertexShader:`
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
    ${ye}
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
          // Patina accumulates along the standing seams and drip edges.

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
          // Trace to an upright, blurred silhouette in the mirror plane.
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
    }`});i.forceSinglePass=!0;const r=new be(a,i);r.rotation.y=o.yaw,r.position.set(o.x,t(o.x,o.z)+.01,o.z),s||r.layers.enable(1),e.group.add(r),e.concourse.push(r)})}const[_t,Yd]=sn,Ea=216,si=.76,Nn=20,cs=e=>Math.max(0,Math.min(1,e));function Yt(e){const t=cs(e);return t*t*(3-2*t)}const Ko=(e,t,o)=>new U(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),zs=1.61,zl=9.21;function Kr(e,t){return t?.995:e===_t?-.995:1.835}function Qr(e){return Q(e.x,e.z)+.01}function o2(e){const t=Kr(e,!1),o=e===_t?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],a=new Oa([Ko(e,t,zs),Ko(e,t,.15),Ko(e,t,-3.3),...o.map(([n,s])=>new U(n,0,s)),Ko(_t,.995,-6.8),Ko(_t,.995,-3.6),Ko(_t,.995,.15),Ko(_t,.995,zs)]);return a.arcLengthDivisions=512,{path:a,length:a.getLength(),p:e}}const Hd=o2(_t),Zd=o2(Yd),ks=new U,Ss=new U,rt=new U;function Kd(e){return Array.from({length:Ea/12},(t,o)=>{const a=o*7%18;return{attendance:ys(o),route:o%2?Zd:Hd,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*a,skin:.38+.033*a,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],angles:new Float32Array(6),grip:new Float32Array(4)}})}function ir(e,t){const a=Math.min(.82,e);return .5*e+(t-.5)*(e-a+a*a/(2*.82))}function Qd(e,t){const{path:o,length:a,p:n}=e.route,s=e.duration*si,i=(a-.41)/(s-.82),r=s-t,l=t<s/2?ir(t,i):a-ir(r,i),f=Math.min(l,a-l),c=l<a/2?n:_t,d=zs-f;o.getPointAt(cs(l/a),rt),o.getPointAt(cs((l-.05)/a),ks),o.getPointAt(cs((l+.05)/a),Ss);const u=-Math.sign(Kr(c,l>a/2))*.435*(1-Yt(f/1.26));rt.x+=u*Math.cos(c.yaw),rt.z-=u*Math.sin(c.yaw);const h=.05*e.size*(1-Yt(Math.min(t,r)/.76)),p=l>a/2?-1:1;rt.x-=p*h*Math.sin(c.yaw),rt.z-=p*h*Math.cos(c.yaw);const m=Yt((f-1.6)/.49),x=Qr(c)+.03+.039*Yt((d-1.06)/.15);e.y=x+(Q(rt.x,rt.z)-x)*m,e.walk=Yt(Math.min(t,r)/.76),e.phase=l/(1.27*e.size)%1,e.locked=f<3.3,e.ground=m,e.riding=!1,e.raise=0}function kl(e,t,o,a){const n=o?a:Nn-a,s=zs+.38*n,i=Kr(t,o),r=.069-3.863*Math.min(20,n)/20;e.riding=n<=Nn,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=Qr(t)+r;let l=s;const f=-Math.sign(i)*.435;let c=i+f,d=t.yaw+(o?Math.PI:0);if(!e.riding){const m=(n-Nn)*si,x=t===_t?11.55:14.15,y=ir(m,1.21),v=Yt((y+zl-x-1.92)/1.52);if(c=(i+f*(1-Yt(y/1.55)))*(1-v),l=zl+y,l>x+3.46)return!1;d+=Math.atan2(Math.sign(i)*v*1.35,1),e.walk=Yt(m/.78),e.phase=(1+(o?y:-y)/(1.27*e.size)%1)%1}if(e.riding){const m=t===_t?1:-1,x=o?.085:.146,y=-.978+.055+(5.508-s-(o?1:-1)*(x-.05*e.size))*.5;e.grip[0]=m*Yt((n-.25)/1.47)*Yt((19.92-n)/1.47),e.grip[1]=m*((t===_t?.846:.876)-.435)/e.size,e.grip[2]=(y+.034-r)/e.size,e.grip[3]=x/e.size}const u=Math.sin(d),h=Math.cos(d),p=.05*e.size*(1-e.walk);return rt.set(t.x+c*Math.cos(t.yaw)-l*Math.sin(t.yaw)-u*p,0,t.z-c*Math.sin(t.yaw)-l*Math.cos(t.yaw)-h*p),ks.copy(rt),Ss.set(rt.x+u,0,rt.z+h),e.raise=e.y-Q(rt.x,rt.z),!0}function Jd(e,t){e.grip[0]=0;let a=((t/si-e.offset)%Ea+Ea)%Ea;a>Ea/3&&(a-=Ea);const n=a+e.duration+Nn;if(a>=0){if(!kl(e,_t,!0,a))return!1}else if(n<=Nn){if(!kl(e,e.route.p,!1,n))return!1}else Qd(e,(a+e.duration)*si);const s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=Math.atan2(Ss.x-ks.x,Ss.z-ks.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const i=.5+.76*e.walk;return e.vx=e.dx*i,e.vz=e.dz*i,e.ax=rt.x,e.az=rt.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function e5(e){if(!e.riding)return;const t=e.px<140?0:1,o=sn[t],a=Zr[t],n=a.occupants.value;if(n>=5)return;a.occupants.value++;const s=e.px-o.x,i=e.pz-o.z,r=Math.cos(o.yaw),l=Math.sin(o.yaw),f=a.riders.value;f[4*n]=s*r-i*l,f[4*n+1]=e.y-Qr(o),f[4*n+2]=s*l+i*r,f[4*n+3]=e.size,a.coats.value.set(e.coat,n*3)}function t5(e){for(const t of Zr)t.occupants.value=0;Jc.value=e/si%1}const a2=[[1450,57,-55,66],[1527,59,-48,71],[1556,50,-39,85],[1561,32,-32,111],[1574,49,-37,122],[1590,60,-53,121],[1604,65,-68,125],[1618,73,-77,123,2],[1627,75,-80,120,17],[1636,78,-82,119,28],[1648,80,-83,120,20,2],[1665,80,-83,120,11,8],[1676,80,-82,123,4,3],[1684,81,-81,125,1],[1702,81,-79,123],[1729,79,-74,119],[1750,74,-64,108],[1773,54,-44,87],[1787,30,-15,58],[1790,1,22,24]],Sl=[0,5,10,15,23,32,44,58,74,90,116,146,180],Ra=[...Sl,...Sl.slice(1,-1).reverse().map(e=>360-e)];function n2([e,t,o,a,n=0,s=0],i){const r=i*Math.PI/180,l=Math.sin(r)*t,f=Math.cos(r),c=(a+o)/2+(a-o)/2*(f>0?Math.pow(f,.67):f),d=Math.abs(l),u=f<0?0:n*Math.exp(-((d/12)**2))-s*Math.exp(-(((d-32)/16)**2));return[l,e,c+u]}const Ya=a2.map(e=>Ra.map(t=>n2(e,t)));function o5(e,t){const o=Ya.findIndex(i=>i[0][1]>=t);function a(i){const r=i.findIndex(u=>u[0]>=Math.abs(e));if(!r)return i[0][2];const[l,,f]=i[r-1],[c,,d]=i[r];return f+(d-f)*(Math.abs(e)-l)/(c-l)}const n=Ya[o-1],s=Ya[o];return a(n)+(a(s)-a(n))*(t-n[0][1])/(s[0][1]-n[0][1])}function i2({oval:e,add:t,indexed:o=!1,comb:a=0}){function n(f,c,d=!1){const u=new re,h=[],p=c[0].length;for(let m=1;m<c.length;m++)for(let x=0;x<p-(d?0:1);x++){const y=m*p+x,v=m*p+(x+1)%p;h.push(y-p,v-p,y,y,v-p,v)}if(f===1||f===2){const m=(c.length-1)*p;for(let x=1;x<p-1;x++)h.push(m,m+x,m+x+1)}u.setAttribute("position",new Z(c.flat(2).map(m=>m*.001),3)),u.setIndex(h),u.computeVertexNormals(),t(o?u:u.toNonIndexed(),0,0,0,f)}n(1,Ya,!0);function s(f,c,d=2){const u=h=>c.map(([p,m,x])=>[p,m+h*x,o5(p,m+h*x)+d]);n(f,[u(-1),u(1)])}for(const f of[-1,1]){t(new Do(1,10,7).scale(.012,.031,.019).rotateX(-.14).toNonIndexed(),f*.079,1.644,.011,1),e(f*.087,1.645,.015,.008,.02,.012,13);const c=d=>f>0?d:d.map(([u,h,p])=>[-u,h,p]).reverse();s(14,c([[17,1664,.5],[25,1665,3],[32,1665,3.8],[39,1665,3],[47,1666,.4]])),s(11,c([[26,1665,1.4],[29,1665,3.9],[35,1665,3.9],[38,1665,1.4]]),3.7),s(12,c([[16,1679,1.5],[26,1682,2.4],[39,1683,2.1],[50,1680,1.1],[54,1676,.4]]),2.6),s(11,c([[6,1627,.5],[10,1627,1.5],[14,1627,.6]]),2.2)}s(13,[[-24,1604,.5],[-14,1603,3],[-5,1603,4],[0,1602,3],[5,1603,4],[14,1603,3],[24,1604,.5]]),s(11,[[-22,1604,.3],[0,1602,.88],[22,1604,.3]],3.3);const i=Ra.map(f=>{const c=Math.cos(f*Math.PI/180);return 1594+114*Math.max(0,Math.min(1,c+.47))+(c>.56?7*Math.sin(f*Math.PI/60):0)}),r=[0,.06,.22,.43,.62,.76,.86,.92,.963,1].map(f=>Ra.map((c,d)=>{const u=i[d]+f*(1797-i[d])+(1-f)*3.1*Math.sin(c*1.17),h=a2.findIndex(v=>v[0]>=Math.min(1789,u-7)),p=Ya[h-1][d],m=Ya[h][d],x=(Math.min(1789,u-7)-p[1])/(m[1]-p[1]),y=f===1?.06:f===0?1.013:1.101+.035*Math.sin(c*.12+f);return[(p[0]+x*(m[0]-p[0]))*y,u,20+(p[2]+x*(m[2]-p[2])-20)*y]}));if(r.unshift(r[0].map(([f,c,d])=>[.88*f,c-1,20+.85*(d-20)])),a)for(let f=0;f<r.length;f++){const c=r[f],d=[];for(let u=0;u<c.length;u++){const h=c[u],p=c[(u+1)%c.length],m=Ra[u]<44||Ra[u]>=316?2:1;for(let x=0;x<m;x++){const[y,v,g]=h.map((S,I)=>S+(p[I]-S)*x/m),w=Fe.smoothstep(g,24,103),b=Fe.smoothstep(v,1710,1797),z=y*a-32+17*b,A=Math.sin(.44*z+2.7*b),P=w*(1-b)*Fe.smoothstep(f,0,2),k=w*Math.sin(b*Math.PI),M=w*(1-Fe.smoothstep(f,1,5));d.push([y-a*9*k,v+M*(8+3*A+6*Math.cos(y*.063))+(z<0?9:2)*k+2*A*w*b,g+P*(3*A-6*Math.exp(-((z/6)**2)))+3*k])}}r[f]=d}if(n(2,r,!0),o){const f=[];for(const[c,d,u,h,p]of[[1478,85,111,12,1],[1490,96,123,10,1],[1513,109,128,12,.98],[1554,104,128,9,.82],[1633,94,114,15,.53],[1683,92,110,18,.29],[1722,82,100,21,.06],[1750,63,79,21,0]]){const m=[];for(let x=0;x<=26;x++){const y=1.01+4.263*x/26+.057*p*Math.sin(c*.049+x*.45),v=1+p*(.031*Math.sin(x*3.1)+.022*Math.cos(x*1.7));m.push([v*d*Math.sin(y),c+p*(11*Math.cos(x*1.75)+6*Math.sin(x)),h+v*u*Math.cos(y)-p*19])}f.push(m)}n(15,f),n(15,f.map(c=>c.map(([d,u,h])=>[.89*d,u,.87*h]).reverse())),n(15,[f[0].map(([c,d,u])=>[c*.89,d,u*.87]),f[0]]);for(const c of[0,26]){const d=f.map(h=>h[c]),u=d.map(([h,p,m])=>[.89*h,p,.87*m]);n(15,c?[u,d]:[d,u])}for(const c of[-1,1]){const d=[];for(let h=0;h<24;h++){const p=2*Math.PI*h/24,m=y=>Math.sign(y)*Math.pow(Math.abs(y),.74),x=.036+.026*m(Math.cos(p));d.push(new U(c*x,1.664+.018*m(Math.sin(p)),.14-.012*(x/.062)**2))}const u=new Oa(d,!0);t(new Vn(u,24,.00167,5,!0),0,0,0,17),t(new Vn(new Oa([new U(.061*c,1.671,.128),new U(.074*c,1.672,.122),new U(.084*c,1.677,.026),new U(.082*c,1.667,-.01)]),7,.0019,5),0,0,0,17)}t(new Vn(new Oa([new U(-.011,1.67,.139),new U(0,1.674,.142),new U(.011,1.67,.139)]),6,.0019,5),0,0,0,17)}n(16,[[1684,91,-90,132],[1687,96,-93,137],[1714,96,-94,135],[1718,88,-84,127]].map(f=>Ra.map(c=>n2(f,c))),!0)}const a5=`
   if(kind==1. || kind==2. || (kind>=11. && kind<=17.)){
      if(kind==17.){
        float frames=fract(gait.z*5.7+gait.w*3.91);
        if(frames>.38){gl_Position=vec4(2.,2.,2.,1.);return;}
        pigment=mix(vec3(.084,.062,.047),vec3(.295,.251,.18),style);
      }
      float y=position.y;
      float shape=fract(13.45*gait.w+7.82*gait.z);
      if(kind==1.&&y<1.564)p.x*=1.+.11*(1.-smoothstep(1.51,1.564,y));
      float jaw=smoothstep(1.528,1.569,y)*(1.-smoothstep(1.58,1.657,y));
      p.x*=1.+jaw*(shape-.5)*.175;
      p.y+=smoothstep(1.52,1.68,y)*(shape-.5)*.021;
      float cheek=abs(position.x);
      float front=smoothstep(.04,.11,position.z);
      float socket=(1.-smoothstep(.0,.022,abs(y-1.665)))*smoothstep(.009,.025,cheek)*(1.-smoothstep(.045,.065,cheek));
      vec3 wool=mix(jacket*.68,vec3(.17,.18,.21),.55);
      if(kind==1.){
        // Tuck the scalp below the styled crown, including the swept side.
        float scalp=haircut<.23?smoothstep(1.677,1.71,y):haircut>.71?smoothstep(1.697,1.732,y):smoothstep(1.719,1.754,y);
        p.x*=1.-.21*scalp;
        p.z=mix(p.z,.02,.21*scalp);
        p.y-=.016*scalp;
        pigment=skin*(.71+.29*smoothstep(1.53,1.599,y)-.25*socket*front);
        float flush=(1.-smoothstep(.0,.026,abs(y-1.637)))*front;
        pigment*=1.+flush*vec3(.044,-.068,-.041);
        float beard=step(.51,fract(gait.w*3.1+gait.z*1.41))*(1.-smoothstep(1.576,1.637,y))*front;
        pigment=mix(pigment,hair*.64,beard*.52*(1.-step(.71,haircut)));
        pigment=mix(pigment,hair,scalp);
      }
      if(kind==11.)pigment=mix(vec3(.051,.041,.039),skin,y<1.64?.4:.0);
      if(kind==12.)pigment=hair*.65;
      if(kind==13.)pigment=skin*vec3(.89,.625,.66);
      if(kind==14.)pigment=skin*.54+vec3(.224,.219,.205);
      if(kind==15.){
        if(haircut<=.71){gl_Position=vec4(2.,2.,2.,1.);return;}
        pigment=hair*(.67+.26*smoothstep(1.49,1.69,y));
        float loosen=1.-smoothstep(1.49,1.68,y);
        p.y+=loosen*(.029*style+.019*sin(51.*gait.w));
        p.z+=loosen*.018;
        p.x+=loosen*.013*sin(shoes.w*2.+7.*gait.w);
        p.x*=1.-.097*loosen;
      }
      if(kind==16.){
        pigment=wool*.82;
        if(haircut>=.23)p=vec3(0.,1.7,0.);
      }
      if(kind==2.){
        float crown=smoothstep(1.654,1.795,y);
        pigment=hair*(.63+.5*crown);
        if(haircut<.23){
          pigment=mix(hair*.71,wool,smoothstep(1.66,1.705,y));
          p.y+=.022*crown*crown;
          p.xz*=1.+.093*crown;
          p.y-=.016*smoothstep(.04,.115,position.z)*(1.-smoothstep(1.712,1.761,y));
        }else if(haircut>.71){
          float lengthening=(1.-smoothstep(1.65,1.732,y))*(1.-smoothstep(.017,.106,position.z));
          p.y-=.061*lengthening;
          p.z-=.051*lengthening;
          p.x*=1.+.22*lengthening;
          p.y+=.011*smoothstep(.04,.105,position.z)*sin(position.x*38.+id);
          p.z+=.006*smoothstep(.05,.1,position.z)*smoothstep(1.7,1.724,y);
          p.x+=.011*crown*sin(id*9.52);
        }else{
          float frontEdge=smoothstep(.023,.105,position.z);
          float recede=(id==11.||id==15.)?.015:.004;
          float roots=1.-smoothstep(1.703,1.78,y);
          p.y+=frontEdge*roots*(recede+.006*sin(abs(position.x)*35.));
          p.z-=frontEdge*roots*recede*.15;
          p.xz*=1.-.052*crown*step(.01,recede);
          p.y-=.009*crown*step(.01,recede);
          p.x+=.011*crown*crown*sin(19.*gait.w);
          p.y+=.009*crown*(.5+.5*position.x*11.);
          p.y+=frontEdge*roots*.009*sin(id*3.74)*sin(position.x*39.);
          p.x+=.006*sin(gait.z*43.)*frontEdge;
        }
      }
   }
`;function n5({rings:e,add:t}){function o(n,s,i,r,l=1,f=1){const c=new Oa(s.map(([u,h,p])=>new U(u/l,h,p/f))),d=new Vn(c,i,r,6);d.scale(l,1,f),t(d,0,0,0,n)}function a(n,s,i,r,l,f,c,d=0){const u=new le(l,f,c).rotateZ(d);t(u,s,i,r,n)}for(const n of[-1,1])o(20,[[.109*n,1.355,-.174],[.116*n,1.437,-.104],[.123*n,1.498,-.031],[.128*n,1.485,.048],[.127*n,1.405,.128],[.132*n,1.306,.127],[.145*n,1.217,.1],[.166*n,1.147,.052],[.176*n,1.112,-.013],[.12*n,1.084,-.151]],11,.014,2.1),a(21,.133*n,1.298,.136,.049,.022,.014,-n*.09),o(22,[[.077*n,1.132,.101],[.092*n,1.11,.117],[.134*n,1.014,.115],[.156*n,.97,.076]],4,.009,1.5),o(23,[[.063*n,1.468,.105],[.056*n,1.431,.149],[.057*n,1.38,.164],[.051*n,1.327+.022*n,.163]],4,.0038),a(24,.051*n,1.323+.022*n,.163,.008,.021,.008),o(25,[[.086*n,1.479,.064],[.092*n,1.431,.122],[.071*n,1.355,.159],[.038*n,1.282,.157],[.012*n,1.196,.13]],5,.014,2.15,.84);e(26,0,0,-.106,[[1.239,0,0],[1.28,.101,.079,-.027],[1.36,.147,.093,-.035],[1.433,.16,.105,-.018],[1.461,.149,.097,-.015],[1.495,.136,.091],[1.526,.109,.071,.016],[1.51,.072,.036,.034],[1.464,0,0,.026]],12),e(27,0,0,-.234,[[1.047,0,0],[1.056,.113,.039],[1.085,.134,.05],[1.194,.131,.054],[1.222,.117,.037],[1.232,0,0]],10),o(28,[[-.122,1.172,-.246],[-.106,1.205,-.269],[0,1.211,-.284],[.106,1.205,-.269],[.122,1.172,-.246]],8,.005),o(28,[[-.054,1.396,-.166],[-.039,1.456,-.177],[.039,1.456,-.177],[.054,1.396,-.166]],6,.009),a(29,-.081,1.188,-.279,.012,.043,.012,-.15),a(30,0,1.314,-.259,.062,.032,.012),a(31,.003,1.382,.157,.012,.037,.016,.16);for(const n of[1.174,1.076,.978,.88])a(32,.034,n,n>1?.134:.149,.016,.016,.015)}const i5=`
  if(kind==3. || (kind>=20. && kind<=32.)){
    bool carrying=gait.w>=.55;
    bool shell=style<.48;
    bool overcoat=style>.61;
    vec3 webbing=vec3(.113,.121,.136);
    vec3 brass=vec3(.594,.526,.381);
    float dye=fract(gait.z*41.7+gait.w*21.3);
    vec3 canvas=dye<.33 ? vec3(.24,.155,.091) :
      dye<.67 ? vec3(.103,.146,.175) : vec3(.157,.17,.138);
    bool visible=true;
    if(kind==3. || kind==20. || kind==21. || (kind>=27. && kind<=30.)){
      visible=carrying;
      if(kind==3.)pigment=canvas;
      if(kind==20.)pigment=mix(webbing,canvas,.35);
      if(kind==21.)pigment=webbing*.48;
      if(kind==27.)pigment=canvas*1.14;
      if(kind==28.)pigment=webbing*.61;
      if(kind==29.)pigment=brass;
      if(kind==30.)pigment=mix(brass,vec3(.75,.73,.695),step(.51,dye));
      if(carrying&&shell&&position.z<-.1)p.z-=.026*smoothstep(1.17,1.41,p.y);
    }
    if(kind==22. || kind==32.){
      p.y-=smoothstep(.59,.62,style)*.158*(1.-smoothstep(.87,1.19,p.y));
      pigment=jacket*.54;
      if(kind==32.){
        visible=overcoat&&!fabricReady;
        pigment=mix(webbing,brass,.21);
      }
    }
    if(kind==23. || kind==24. || kind==26.){
      visible=shell;
      pigment=kind==26. ? jacket*(.73+.24*smoothstep(1.29,1.5,p.y)) :
        kind==24. ? brass : mix(jacket,webbing,.67);
      if(kind==26. && carrying){
        p.y+=.078*(1.-smoothstep(1.32,1.51,p.y));
        p.z*=.78;
      }
    }
    if(kind==25.){
      visible=overcoat;
      pigment=jacket*1.11;
    }
    if(kind==31.){
      visible=!overcoat;
      pigment=brass;
    }
    if(!visible)p=vec3(0.,1.24,0.);
  }
`,s5=`
 uniform sampler2D fabricSheet;
 uniform bool fabricReady;
 vec3 outerwear(vec3 rest, vec3 base, float part,float style,vec3 n,vec3 v,float range){
   float cell=style<.27?0.:style<.48?1.:style<.61?2.:3.;
   vec2 panel=vec2(mod(cell,2.),floor(cell*.5));
   bool sleeve=part==7.||part==8.;
   float h=rest.y;
   float x=rest.x;
   float u=.5+x*2.16;
   float t=(1.495-h)*1.53;
   if(sleeve){
      float a=atan(abs(x)-.21,rest.z);
      u=.244+.167*sin(a+.84);
      t=(1.475-h)*1.62;
   }else if(part==26.||part==25.){
      u=.242+x*1.07;
      t=(1.58-h)*2.65;
   }else{
      float rear=1.-smoothstep(-.09,.035,rest.z);
      u=mix(u,.24+.83*x,rear);
      t+=.028*sin(19.*x+style*7.)*(1.-smoothstep(.92,1.24,h));
   }
   vec2 uv=.5*(panel+clamp(vec2(u,t),.019,.981));
   float sampleValue=texture2D(fabricSheet,uv).r;
   float weave=sampleValue-(cell==2.?.491:cell==3.?.437:.399);
   float focus=1.-smoothstep(18.,49.,range);
   float fresnel=pow(1.-clamp(dot(n,v),0.,1.),3.);
   float sheen=cell<2.?.115:.065;
   float fold=weave*focus*(cell==3.?.65:1.);
   vec3 tint=base*max(.35,1.+fold*1.64);
   tint+=vec3(.94,.97,1.)*sheen*(.22+fresnel+max(0.,fold)*1.4);
   return tint;
 }
`,Ei=.441,xn=.411,Pa=.53,As=1.27,r5=Math.PI*2,s2=e=>Math.max(0,Math.min(1,e));function Eo(e){const t=s2(e);return t*t*(3-2*t)}function l5(e){const t=e.phase%1,o=e.walk,n=-.008-.046*(.5+.5*Math.cos(r5*2*(t-.022)))*o;e.lift=n;for(let s=0;s<2;s++){const i=(t+.5*s)%1;let r,l,f;if(i<=Pa)r=(Pa*.5-i)*As,f=-.175*(1-Eo(i/.115))+.43*Eo((i-.395)/.135),l=0;else{const y=(i-Pa)/(1-Pa);r=As*(Eo(y)-y*(1-Pa)-Pa/2),f=.43+.29*Math.sin(Math.PI*y)-.605*Eo(y/.86),l=.075*Math.sin(Math.PI*y)**2}r*=o,f*=o;const c=f>0?.2:-.099,d=.078*Math.cos(f)+.018+c*Math.sin(f)+l*o,u=.948+n-d,h=r*r+u*u,p=Math.acos(Math.max(-1,Math.min(1,(h-Ei*Ei-xn*xn)/(2*Ei*xn)))),m=-Math.atan2(r,u)-Math.atan2(xn*Math.sin(p),Ei+xn*Math.cos(p)),x=s*3;e.angles[x]=m,e.angles[x+1]=p,e.angles[x+2]=f-p-m}}function c5(e,t){const o=(e.start+t*e.speed)%(e.length*2),a=o<e.length?1:-1,n=Math.min(o,e.length*2-o),s=Math.min(n,e.length-n),i=n+(n<e.length*.5?-1:1)*s*(1-s2(s/.66))**2,r=t-e.time;e.dt=r>0&&r<.2?r:0,e.time=t,e.dir=e.yaw+(a<0?Math.PI:0)+a*(i>e.length*.5?1:-1)*(1-Eo(s/.83))*Math.PI*.5,e.walk=Eo(s/.68),e.vx=a*e.dx*e.speed,e.vz=a*e.dz*e.speed,e.ax=e.x+e.dx*i+e.dz*e.offset,e.az=e.z+e.dz*i-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(As*e.size)%1),e.avoidX=e.avoidZ=0}const Ri=new Map;function f5(e,t){if(Math.abs(e.raise-t.raise)>.38)return;const o=e.ax-t.ax,a=e.az-t.az;if(Math.abs(o)>3.8||Math.abs(a)>3.8)return;const n=e.vx-t.vx,s=e.vz-t.vz,i=-(o*n+a*s)/(n*n+s*s+.001),r=Math.max(0,Math.min(1.02,i)),l=o+r*n,f=a+r*s,c=Math.hypot(l,f);if(c>.96)return;const d=Math.hypot(n,s),u=d>.08?1/d:0,h=l*s-f*n<-.015?-1:1,p=u?s*u*h:e.dz,m=u?-n*u*h:-e.dx,x=.52*(.96-c)*(1-Eo((i-.4)/.76))*(i<0?1-Eo(-i/.64):1);e.locked&&t.locked||(e.avoidX+=p*x,e.avoidZ+=m*x,t.avoidX-=p*x,t.avoidZ-=m*x)}function d5(e,t){const o=e.px-t.px,a=e.pz-t.pz,n=.337*(e.size+t.size),s=o*o+a*a;if(s>=n*n||Math.abs(e.raise-t.raise)>.38)return;const i=Math.sqrt(s);if(e.locked&&t.locked)return;const r=(n-i)*(e.locked||t.locked?1:.5),l=(i>1e-4?o/i:e.dz)*r,f=(i>1e-4?a/i:-e.dx)*r;e.locked||(e.px+=l,e.pz+=f),t.locked||(t.px-=l,t.pz-=f)}const ji=[],y0=[];function h5(e){Ri.clear(),ji.length=y0.length=0;for(const t of e){const o=Math.floor(t.ax/4)+65536*Math.floor(t.az/4);for(let a=-1;a<=1;a++)for(let n=-1;n<=1;n++)for(let s=Ri.get(o+n+a*65536);s;s=s.next)f5(t,s),Math.abs(t.ax-s.ax)<2.5&&Math.abs(t.az-s.az)<2.5&&(ji.push(t),y0.push(s));t.next=Ri.get(o),Ri.set(o,t)}for(const t of e){const o=t.dt?1-Math.exp(-t.dt*6.4):1,a=Math.min(1,.75/(Math.hypot(t.avoidX,t.avoidZ)||1));t.lastX=t.px,t.lastZ=t.pz,t.locked||(t.px=t.ax+(t.px-(t.lastAx??t.ax))*(1-o)+t.avoidX*o*a,t.pz=t.az+(t.pz-(t.lastAz??t.az))*(1-o)+t.avoidZ*o*a),t.lastAx=t.ax,t.lastAz=t.az}for(let t=0;t<4;t++)for(let o=0;o<ji.length;o++)d5(ji[o],y0[o]);for(const t of e){if(t.next=null,t.shelters&&qd(t),t.dt&&!t.locked){const o=t.px-t.lastX,a=t.pz-t.lastZ,n=Math.hypot(o,a);t.route||(t.phase=(t.phase+Math.min(n,2*t.dt)/(As*t.size))%1);const s=Math.atan2(o,a)-t.dir,i=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(s),Math.cos(s))));t.lean+=(i*t.walk-t.lean)*(1-Math.exp(-t.dt*7))}else t.lean=0;t.seated?jd(t):l5(t)}}const ua=460;function r2(e=!1){const t=[];function o(s,i,r,l,f,c=0){s.translate(i,r,l),s.deleteAttribute("uv");const d=new Float32Array(s.attributes.position.count*2);for(let u=0;u<d.length;u+=2)d[u]=f,d[u+1]=c;if(s.setAttribute("joint",new Se(d,2)),e&&!s.index){const u=new Uint16Array(s.attributes.position.count);for(let h=0;h<u.length;h++)u[h]=h;s.setIndex(new Se(u,1))}t.push(s)}function a(s,i,r,l,f,c,d,u=0){o(new d3(1,0).scale(l,f,c),s,i,r,d,u)}function n(s,i,r,l,f,c,d,u=0,h=1){o(new ae(l,f,c,7).scale(h,1,1).toNonIndexed(),s,i,r,d,u)}if(e){let s=function(i,r,l,f,c,d=10){const u=[],h=[];for(const[m,x,y,v=0]of c)for(let g=0;g<d;g++){const w=g/d*Math.PI*2,b=i===7?Math.max(0,m-1.355):0,z=i===10?.014*Math.sin(w*2+m*24)+.013*Math.sin(w):0;if(u.push(l+x*Math.sin(w)-r*b*.45,m+z,f+v+y*Math.cos(w)),u.length<=d*3)continue;const A=u.length/3-1,P=g===d-1?A-d+1:A+1;h.push(A-d,P-d,A,A,P-d,P)}const p=new re;p.setAttribute("position",new Z(u,3)),p.setIndex(h),p.computeVertexNormals(),o(p,0,0,0,i,r)};s(0,0,0,0,[[.85,0,0],[.86,.203,.151],[.894,.206,.149],[.91,.198,.143],[.97,.201,.147],[1.118,.171,.128],[1.24,.185,.141,.007],[1.34,.194,.148,.014],[1.414,.222,.131,.013],[1.47,.178,.098],[1.505,.094,.084],[1.51,0,0]],14),i2({oval:a,add:o,indexed:!0}),n5({rings:s,add:o}),o(new le(.074,.011,.147).rotateX(.84).toNonIndexed(),.192,.845,.083,40,1),o(new le(.063,.002,.131).rotateX(.84).toNonIndexed(),.192,.852,.088,41,1),s(10,0,0,0,[[1.405,.137,.108],[1.464,.122,.136],[1.512,.119,.134],[1.551,.105,.117],[1.559,.085,.087],[1.526,.048,.049]],12),s(3,0,0,-.165,[[.998,0,0],[1.025,.138,.086],[1.091,.15,.094],[1.242,.161,.103],[1.37,.144,.08],[1.41,.09,.064],[1.427,0,0]]);for(const i of[-1,1])s(4,i,i*.091,0,[[.46,.057,.06],[.504,.07,.08],[.567,.07,.081],[.712,.082,.099],[.86,.1,.127],[.954,.106,.119],[.99,0,0]]),s(5,i,i*.091,0,[[.089,.057,.068],[.138,.061,.071],[.155,.054,.062],[.264,.062,.07,-.009],[.35,.067,.08,-.013],[.418,.06,.073],[.51,.068,.079],[.54,.065,.068]]),s(6,i,i*.091,0,[[.016,0,0,.051],[.018,.073,.15,.051],[.045,.075,.151,.051],[.074,.071,.147,.05],[.121,.064,.096,.004],[.149,.058,.079],[.16,0,0]]),s(7,i,i*.209,0,[[1.107,.046,.048],[1.144,.063,.071],[1.176,.068,.078],[1.199,.071,.084],[1.213,.068,.081],[1.234,.073,.085],[1.346,.078,.092],[1.393,.077,.086],[1.422,.068,.079],[1.442,.051,.062],[1.463,.028,.04],[1.472,0,0]]),s(8,i,i*.213,0,[[.886,.039,.045],[.914,.049,.048],[.93,.05,.058],[.942,.048,.057],[1.031,.057,.067],[1.132,.066,.079],[1.188,.056,.067]]),s(9,i,i*.213,.012,[[.776,0,0,.002],[.79,.019,.027,.002],[.826,.027,.043,.007],[.86,.029,.045,.009],[.887,.024,.032],[.91,.026,.031],[.923,0,0]],8),a(i*.194,.842,.052,.016,.034,.016,9,i);return Lt(t)}n(0,1.18,0,.151,.146,.59,0,0,1.52),a(0,1.446,0,.267,.119,.162,0),n(0,1.55,0,.072,.077,.14,1),a(0,1.671,.022,.121,.155,.14,1),a(0,1.732,-.005,.129,.117,.146,2),a(0,1.666,.145,.024,.035,.032,1),a(0,1.23,-.163,.184,.259,.1,3);for(const s of[-1,1])n(.099*s,.719,0,.105,.078,.467,4,s),n(.099*s,.305,0,.078,.052,.456,5,s),a(.099*s,.079,.055,.083,.086,.165,6,s),n(.236*s,1.31,0,.083,.064,.315,7,s),n(.236*s,1.028,.028,.065,.054,.289,8,s),a(.236*s,.852,.045,.054,.081,.062,9,s);return Lt(t)}const $a=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],l2=new ct(new Float32Array(ua*4),4).setUsage(kt),c2={value:new zt},f2=`
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`,d2={crowdExtent:c2,daylight:$,...mi,...No,...pe},h2=new J({uniforms:{...d2,...Wa},vertexShader:`
 uniform bool faceReady,fabricReady;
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
 // Shortest rotation from the hanging sleeve axis to a posed bone.
 vec3 aimDown(vec3 v,vec3 axis){
   vec3 k=vec3(-axis.z,0.,axis.x);
   return v+cross(k,v)+cross(k,cross(k,v))/max(.001,1.-axis.y);
 }
 void main(){
   // Fade the entire figure, rather than slicing a face at the near plane.
   vec3 toBody=cameraPosition-instanceMatrix[3].xyz;
   toBody.y-=clamp(toBody.y,0.,1.9);
   eyeCoverage=smoothstep(1.42,2.24,length(toBody));
   vec3 p=position,n=normal;
   float kind=joint.x;
   float stride=cos(gait.x-.22)*joint.y*gait.y;
   cloth=position;
   vec3 jacket=instanceColor;
   vec3 skin=mix(vec3(.39,.248,.18),vec3(.894,.691,.545),gait.z);
   vec3 hair=mix(vec3(.123,.092,.057),vec3(.67,.512,.329),gait.w*gait.w);
   float style=fract(gait.z*33.33+gait.w*3.1);
   garment=vec2(kind,style);
   bool seated=shoes.z<-.18;waiting=seated?1.:0.;
   bool checking=fract(21.79*gait.z+8.78*gait.w)<(seated?.59:.195);
   bool device=kind==40.||kind==41.;
   float haircut=fract(4.79*gait.z+17.26*gait.w);
   ${Nd}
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
   ${a5}
   if(kind==9.)pigment=skin;
   if(device){
     if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${i5}
   // Carry the hem over the forward thigh without dragging the entire
   // coat along with the leading leg. The welt pockets follow the cloth.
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
     // Analytic two-link reach. Keep the elbow behind the hand, with a
     // small outward bend so the sleeve clears the torso and backpack.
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
   // The IK solver plants the bottom of the sole at 18 mm in model
   // coordinates. Match the local pavement plane below the knee.
   p.y-=.018;
   wPos=(instanceMatrix*vec4(p,1.)).xyz;
   wPos.y+=dot(grade,wPos.xz-instanceMatrix[3].xz)*(1.-smoothstep(.15,.83,p.y));
   N=mat3(instanceMatrix)*n;
   gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);
 }`,fragmentShader:`
 varying vec3 pigment,wPos,N;
 ${nr}
 ${s5}
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 uniform bool daylight;
 ${we}
 ${Ks}
${Bc}
 ${ye}
 ${f2}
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
      // Follow the fall of the hair around the head, curving into the part.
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
    // Light spilling from the concourse onto people crossing the forecourt.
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
 }`}),u5=new J({uniforms:d2,transparent:!0,depthWrite:!1,side:Ve,vertexShader:`
 attribute vec4 legs;
 attribute vec3 pavement;
 varying vec2 offset;
 flat varying vec3 foot;
 flat varying vec4 knees,ankles,soles;
 flat varying vec2 weight;
 flat varying vec2 forward;
 flat varying float size;
 void main(){
   foot=instanceMatrix[3].xyz;
   forward=instanceMatrix[2].xz;
   size=length(forward);
   vec2 sun=vec2(-.72,-.54)*size;
   vec2 side=instanceMatrix[0].xz*.091;
   vec2 hip=sun*(.948+pavement.z);
   knees.xy=hip+side-.441*(forward*sin(legs.x)+sun*cos(legs.x));
   knees.zw=hip-side-.441*(forward*sin(legs.z)+sun*cos(legs.z));
   ankles.xy=knees.xy-.411*(forward*sin(legs.x+legs.y)+sun*cos(legs.x+legs.y));
   ankles.zw=knees.zw-.411*(forward*sin(legs.z+legs.w)+sun*cos(legs.z+legs.w));
   vec2 thighAngle=legs.xz;
   vec2 shinAngle=legs.xz+legs.yw;
   vec2 elevation=vec2(.948+pavement.z)-.441*cos(thighAngle)-.411*cos(shinAngle);
   // Remove the cast shadow displacement from each ankle. The planted
   // sole darkens only its own footprint, independent of sun direction.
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
 ${f2}
 float capsule(vec2 a,vec2 b,float radius,float blur){
   vec2 ab=b-a;
   float t=clamp(dot(offset-a,ab)/max(.00001,dot(ab,ab)),0.,1.);
   return 1.-smoothstep(radius*size-blur,radius*size+blur,length(offset-a-ab*t));
 }
 void main(){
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
 }`}),Jr=64,po=new Pe(r2(!0),h2,Jr);po.setColorAt(0,new De);const u2=new ct(new Float32Array(Jr*4),4).setUsage(kt);po.geometry.setAttribute("gait",u2);po.frustumCulled=!1;po.count=0;const Jt=new Pe(r2(),h2,ua);Jt.setColorAt(0,new De);Jt.geometry.setAttribute("gait",l2);Jt.instanceMatrix.setUsage(kt);for(const e of[Jt,po]){e.geometry.setAttribute("grade",new ct(new Float32Array(e.instanceMatrix.count*2),2).setUsage(kt));for(const t of["legs","shoes","grip"])e.geometry.setAttribute(t,new ct(new Float32Array(e.instanceMatrix.count*4),4).setUsage(kt))}const Ht=new Pe(new xe(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),u5,ua);for(const[e,t]of[["legs",4],["pavement",3]])Ht.geometry.setAttribute(e,new ct(new Float32Array(ua*t),t).setUsage(kt));Ht.instanceMatrix.setUsage(kt);Jt.frustumCulled=Ht.frustumCulled=!1;Jt.count=Ht.count=0;const Qo=new mo,p5=new De,sr=new Map;function m5(e){e.add(Jt,po,Ht)}function p2(e,t){if(!t){sr.delete(e);return}let o=997+(e.x+26)*263+(e.y+23)*151;const a=()=>(o=o*16807%2147483647)/2147483647,n=[],s=o,i=t.length,r=e.key==="9327-4742";if(r){const l=new Float32Array(i+G1.length*6);l.set(t),l.set(G1.flat(),i),t=l}for(let l=0;l<t.length;l+=6){const[f,c,d,u,h,p]=t.subarray(l,l+6),m=Math.hypot(d-f,u-c),x=Math.atan2(d-f,u-c),y=Math.floor(m*h/24+a());for(let v=0;v<y;v++)n.push({attendance:ys(s+n.length),market:l>=i,angles:new Float32Array(6),x:f+e.x*1216,z:c+e.y*1216,dx:(d-f)/m,dz:(u-c)/m,yaw:x,length:m,raise:p,start:a()*2*m,speed:.88+a()*.72,offset:(a()-.5)*(l>=i?.65:h>2?2.54:.85),size:.856+a()*.198,skin:Math.sqrt(a()),hair:a(),coat:$a[Math.floor(a()*$a.length)]})}if(r){for(const l of n)l.market||(l.crosses=x4(l));for(const l of Qn)a()<.18||n.push({attendance:ys(s+n.length),market:!0,seller:!0,locked:!0,walk:0,dx:0,dz:0,vx:0,vz:0,dt:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:a(),angles:new Float32Array(6),size:.88+a()*.17,skin:Math.sqrt(a()),hair:a(),coat:$a[Math.floor(a()*$a.length)]})}sr.set(e,n)}const xt=[];function v5(e,t,o,a,n,s=Cc()){t5(a),xt.length=0;let i=0,r=0,l=0;if(o<540){const f=Math.min(455,Math.max(245,o*1.65+60));c2.value.set(e,t,f,1-Fe.smoothstep(o,420,540));for(const[c,d]of sr)if(!(Math.hypot((c.x+.5)*1216-e,(c.y+.5)*1216-t)>f+870)){if(c.concourse&&Math.abs(e-140)<f+65&&Math.abs(t-399)<f+14){c.riders??(c.riders=Kd($a));for(const u of c.riders)u.attendance>=s||Jd(u,a)&&((u.ax-e)**2+(u.az-t)**2>f*f||(u.distance=(u.ax-n.x)**2+(u.az-n.z)**2,xt.push(u)))}for(const u of d){if(u.attendance>=s||Math.abs(u.x-e)>f+u.length||Math.abs(u.z-t)>f+u.length||($.value?u.crosses:u.market))continue;u.seller?(u.dir=u.yaw+.38*Math.sin(a*.93+u.phase*42),u.avoidX=u.avoidZ=0):(c5(u,a),u.market||Ud(u));const h=u.ax-e,p=u.az-t;if(h*h+p*p>f*f){u.time=void 0;continue}u.distance=(u.ax-n.x)**2+(u.az-n.z)**2,xt.push(u)}}if(Rd(xt,$a,n,e,t,f,s),o<175&&xt.some(c=>c.distance<72**2)&&Qc(),xt.sort((c,d)=>c.distance-d.distance),xt.length>ua){for(let c=ua;c<xt.length;c++)xt[c].time=void 0;xt.length=ua}h5(xt);for(const c of xt){c.market&&!c.seller&&jc(c.px,c.pz)&&(c.px=c.ax,c.pz=c.az);const d=c.px,u=c.pz;c.riding&&e5(c);const h=c.ground??1,p=h===1?dn(d,u)+c.raise:c.y;Qo.position.set(d,p+.002,u),Qo.rotation.y=c.dir+c.lean,Qo.scale.setScalar(c.size),Qo.updateMatrix(),Ht.setMatrixAt(i,Qo.matrix);const m=r<Jr&&It(n.distanceTo(Qo.position),52,c.detailed,7);c.detailed=m;const x=m?po:Jt,y=m?r++:l++;x.setMatrixAt(y,Qo.matrix),x.setColorAt(y,p5.setRGB(...c.coat)),(m?u2:l2).setXYZW(y,c.phase*Math.PI*2,c.walk,c.skin,c.hair);const v=c.grip;x.geometry.attributes.grip.setXYZW(y,(v==null?void 0:v[0])??0,(v==null?void 0:v[1])??0,(v==null?void 0:v[2])??0,(v==null?void 0:v[3])??0);const g=c.angles;Ht.geometry.attributes.legs.setXYZW(i,g[0],g[1],g[3],g[4]);const w=dn(d+.5,u)-dn(d-.5,u),b=dn(d,u+.5)-dn(d,u-.5);Ht.geometry.attributes.pavement.setXYZ(i,w*h,b*h,c.lift),x.geometry.attributes.grade.setXY(y,w*h,b*h),x.geometry.attributes.legs.setXYZW(y,g[0],g[1],g[3],g[4]),x.geometry.attributes.shoes.setXYZW(y,g[2],g[5],c.lift,a*.76),i++}}Jt.count=l,po.count=r,Ht.count=i;for(const f of[Jt,po,Ht])if(f.count)for(const c of[f.instanceMatrix,f.instanceColor,f.geometry.attributes.gait,f.geometry.attributes.grade,f.geometry.attributes.legs,f.geometry.attributes.shoes,f.geometry.attributes.grip,f.geometry.attributes.pavement])c&&(c.clearUpdateRanges(),c.addUpdateRange(0,f.count*c.itemSize),c.needsUpdate=!0);return xt}const ja={guideSheet:{value:null},guideSlots:{value:new zt(-1,-1,-1,-1)}};let Ca,Al=!1,w0,yn="",Ui=null,Pl=1/0,Cl=1/0;function g5(e,t,[,,,o,a,n,s],i){const r=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function f(m,x,y,v,g){e.fillStyle=g,e.fillRect(m,x,y,v)}function c(m,x,y,v,g,w,b=!1){e.font=(b?"bold ":"")+v+"px Arial",e.fillStyle=g,e.fillText(m,x,y,w)}f(0,0,512,512,"#f7f8f4"),f(0,0,344,60,r),c("HSL",13,41,33,"white",124,!0),c(a,220,40,28,"white",109,!0),c(n,16,104,33,l,307,!0),f(15,119,311,2,r),c("Linjat / Linjer",16,145,17,l,300,!0);const d=i!=null&&i.length?i:s.split(" ").map(m=>[m,""]);let u=171;for(const[m,x]of d)c(m,16,u,21,r,62,!0),c(x,86,u,17,l,238,!0),u+=25;const[h,,...p]=d[0];if(p.length&&u<379){f(15,u,311,2,"#b7c8ce"),c(h+"   Seuraavat pysäkit / Följande hållplatser",16,u+25,15,l,309,!0),u+=51;const m=Math.min(p.length,Math.floor((478-u)/26)+1);f(24,u-6,4,(m-1)*26,r);for(const x of p.slice(0,m))e.beginPath(),e.arc(26,u-6,5,0,Math.PI*2),e.fillStyle=r,e.fill(),c(x,43,u,17,l,273),u+=26}f(0,483,344,29,"#dde8ef"),c("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),f(0,0,508,82,"#fafbf9"),f(0,0,123,82,r),c(a,9,38,33,"white",105,!0),c("HSL   HRT",11,66,19,"white",99,!0),c(n,138,39,35,l,353,!0),c(s,140,71,26,r,352,!0),e.restore()}function Tl(e,t,o,a,n=e){if(a>83||!e.length){yn&&(yn=Ui=null,ja.guideSlots.value.set(-1,-1,-1,-1));return}if(Al||(Al=!0,Ee("/stop-boards.json").then(r=>r.json()).then(r=>{Ca=r,Ui=null}).catch(()=>console.warn("Using local stop labels"))),Ui===e&&Math.hypot(Pl-t,Cl-o)<10)return;Ui=e,Pl=t,Cl=o;const s=[];for(let r=0;r<e.length;r++){const l=e[r];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&s.push(r)}s.sort((r,l)=>Math.hypot(t-e[r][7],o-e[r][8])-Math.hypot(t-e[l][7],o-e[l][8])),s.splice(4);const i=+!!Ca+":"+s.map(r=>n.indexOf(e[r])+":"+e[r][4]).join();if(yn!==i&&(yn=i,ja.guideSlots.value.set(-1,-1,-1,-1),!!s.length)){if(!w0){const r=document.createElement("canvas");r.width=r.height=1024,w0=r.getContext("2d",{alpha:!1});const l=new Dt(r);l.anisotropy=4,ja.guideSheet.value=l}gt().then(()=>{var r;if(i===yn){for(const[l,f]of s.entries()){const c=e[f],d=(r=Ca==null?void 0:Ca.boards[c[4]])==null?void 0:r.map(u=>u.map(h=>Ca.words[h]));g5(w0,l,c,d),ja.guideSlots.value.setComponent(l,n.indexOf(c))}ja.guideSheet.value.needsUpdate=!0}})}}const rr=new Vt(new Uint8Array([128,128,128,255]),1,1);rr.needsUpdate=!0;const e1={slabMap:{value:rr},asphaltMap:{value:rr}};let _l=!1;function x5(e){if(_l||e>540)return;_l=!0;const t=Oe();for(const[o,a]of Object.entries(e1)){const n="/paving/"+o.replace("Map",t?"-512":"")+".webp";Oo(n,!0,s=>{s.wrapS=s.wrapT=uo,a.value=s},t?2:8)}}const t1=`
uniform sampler2D slabMap,asphaltMap;
// Decode a calibrated deviation from the mean and two signed tangential slopes.
// UV increases towards south, i.e. opposite the vertical axis of the GL map.
vec3 aggregate(sampler2D source,vec2 uv,vec2 dx,vec2 dy) {
 vec3 packRGB=textureGrad(source,uv,dx,dy).rgb;
 float luma=dot(packRGB,vec3(.299,.587,.114));
 return vec3(luma-.502,(packRGB.rb-luma)*vec2(1.34,-1.34));
}
// Approximate integrated coverage of a narrow line, even at grazing angles.
float scoreLine(float d,float w,float pixel) {
 float f=max(.0001,pixel);
 return clamp((w+.5*f-abs(d))/f,0.,min(1.,2.*w/f));
}
vec3 flagstone(vec2 uv,vec2 dx,vec2 dy,vec3 base,vec2 sunXZ,out vec2 slope){
 // Pick one of the 36 captured faces per slab. The shuffle is discrete,
 // so only use derivatives of the continuous, unshuffled coordinate.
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
`,y5=`
 // Approximate the long canopy as a line emitter. Intersect the reflected
 // eye ray with the height of the strip, then integrate the nearest point.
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
`,o1=new Vt(new Uint8Array(4),1,1);o1.needsUpdate=!0;const a1=()=>({value:o1}),m2=`
uniform sampler2D aerial;
vec3 survey(vec3 base,vec2 coord,float weight){
 vec4 image=texture2D(aerial,coord);
 float m=image.a*weight;
 vec3 photo=image.rgb;
 float lum=dot(photo,vec3(.27,.62,.11));
 vec3 lifted=mix(photo,vec3(lum),.08)*vec3(1.11,1.1,1.07)+.026;
 if(daylight){
   // Retain indirect shading in parks and the shadow from street furniture.
   float shade=smoothstep(.22,.6,base.r);
   return mix(base,lifted*mix(.81,1.,shade),m*.89);
 }
 // Night retains the recorded surface detail and warm lamp pools.
 vec3 cool=photo*vec3(.214,.297,.435)+vec3(.011,.026,.057);
 float pools=smoothstep(.17,.53,base.r);
 return mix(base,cool+base*pools*.86,m*.74);
}
`;let b0=0;function lr(e){e!==o1&&(e.image.close(),e.dispose())}function w5(e){var t;(t=e.orthoFetch)==null||t.abort(),lr(e.ground.material.uniforms.aerial.value)}function b5(e,t,o,a,n){if(!(e.x>=-2&&e.x<2&&e.y>=-2&&e.y<3||e.x>=1&&e.x<=2&&e.y>=2&&e.y<=3)||b0>=3||e.orthoFetch||e.noPhoto)return;const s=e.ground.material.uniforms.aerial,i=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),r=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,l=e.photoSize||0;let f=i>1750?512:1024;if(a<(l>1024?790:610)&&r<(l>1024?135:55)&&(f=!e.compact&&r<0?4096:2048,Math.abs(r)<20&&l===4096&&(f=4096)),e.compact&&(f=Math.min(f,2048)),l||(f=Math.min(f,1024)),l===f||f<1024&&l===1024&&i<1900)return;const c=e.orthoFetch=new AbortController,d=f>1024;b0++,Ee("/ortho/"+(d?"":"low/")+e.key+".webp",{signal:AbortSignal.any([c.signal,AbortSignal.timeout(14e3)])}).then(u=>{if(!u.ok)throw Error(u.status);return u.blob()}).then(u=>Go(u,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:Math.min(f,Math.abs(e.x+.5)+Math.abs(e.y+.5)===1?4096:3072),resizeQuality:"high"})).then(async u=>{if(await gt(),c.signal.aborted){u.close();return}const h=new Nt(u);if(h.anisotropy=4,h.needsUpdate=!0,n&&u.width>=2048)try{await M5(n,h,c.signal)}catch(p){throw lr(h),p}lr(s.value),s.value=h,e.photoSize=f}).catch(u=>{c.signal.aborted||(e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,u))}).finally(()=>{b0--,e.orthoFetch=null})}async function M5(e,t,o){const a=t.image,n=new Nt(a),s=new h3,i=new Qt,r=Math.max(1,Math.floor(1048576/a.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<a.height;l+=r){await gt(),o.throwIfAborted();const f=Math.min(a.height,l+r);s.min.set(0,l),s.max.set(a.width,f),i.set(0,l),t.mipmapsAutoUpdate=f===a.height,e.copyTextureToTexture(n,t,s,i)}t.source.dataReady=!0}const cr=new Uint8Array(256*256);let M0=574;for(let e=0;e<cr.length;e++)M0=M0*16807%2147483647,cr[e]=M0>>>23;const ga=new Vt(cr,256,256,on);ga.wrapS=ga.wrapT=uo;ga.minFilter=tn;ga.magFilter=vt;ga.generateMipmaps=!0;ga.needsUpdate=!0;const vi=new J({uniforms:{daylight:$,...pe,aerial:a1(),grain:{value:ga},hands:{value:new zt}},vertexShader:`
    attribute vec4 finish;
    varying vec4 surface;
    varying vec3 n, p;
    varying vec2 dial;
    void main() {
      p = (modelMatrix * vec4(position,1.)).xyz;
      n = mat3(modelMatrix) * normal;
      // Distant steps share an exact ramp with the shadow pass. Unfold
      // the treads and risers only when their profile can be resolved.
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
    ${ye}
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
      vec3 L = normalize(vec3(.72,1.,.54));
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
        // Oxidised sheets, narrow raised seams and run-off on the domes.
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
          // Use pavement variation away from roofs and surveyed traffic.
          if(N.y>.9)col*=mix(1.,clamp(.65+.59*luma,.77,1.15),photo.a);
          float baseShadow=length(max(abs(q)-vec2(11.9,29.3),vec2(0.)));
          col*=.67+.33*smoothstep(.1,2.4,baseShadow);
        }else{
          float jointMask=blocks(q*vec2(3.92,6.45),vec2(.029,.044));
          vec2 grid=(q-vec2(0.,97.))/3.07;
          vec2 w=fwidth(grid);
          float stripe=max(joint(grid.x,.021,w.x),joint(grid.y,.021,w.y));
          float r=length(q-vec2(0.,97.));
          // Retain mineral colour from the survey while attenuating the
          // shadows and statue baked into the original image.
          vec3 stone=clamp(photo.rgb*1.04,vec3(.35),vec3(.85));
          col=mix(col,light*stone,photo.a*.78*smoothstep(4.,8.,r));
          col*=.97-.32*jointMask+.14*stripe+.12*wear+.091*dirt;
          col*=.68+.32*smoothstep(4.,10.,r);
        }
      } else if (kind > 3.5) {
        // Enamel clock. Filter narrow minute marks as the tower recedes.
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
    }`}),z5=vi.uniforms.hands,v2=vi.uniforms.grain,k5=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});let Il=-1;function Bn(){const e=Date.now();if(Il===Math.floor(e/6e4))return;Il=Math.floor(e/6e4);const[t,o]=k5.format(e).split(":").map(Number),a=(t+o/60)*Math.PI/6,n=o*Math.PI/30;vi.uniforms.hands.value.set(Math.sin(a),Math.cos(a),Math.sin(n),Math.cos(n))}const ze=[14538181],Ne=[16775661],Rt=[12037533],Jo=[4352348,1],At=[2578009,1],Ta=[16763749,1],_a=[12288104,2],wn=[9987415,2],qi=[5068378,3],ko=[3423040],Ll=[16777215,4],Fl=[5408637,10],Je=[6395785,1],ea=[3365717,1],g2=[],x2=[];function y2(e=[],t=a1()){vi.uniforms.aerial=t,g2.forEach((o,a)=>o.visible=!(e[a]>25)),x2.forEach((o,a)=>o.visible=e[a]>25)}function S5(e){const t=[];function o(C,T,F,_,[L,E=0],V=0){const j=new De(L).convertLinearToSRGB(),R=new Float32Array(C.attributes.position.count*4);for(let O=0;O<R.length;O+=4)j.toArray(R,O),R[O+3]=E;C.setAttribute("finish",new Se(R,4)),C.rotateY(V),C.translate(T,F,_),t.push(C)}function a(C,T,F=!1){const _=new be(Lt(t),vi);return _.rotation.y=.055,_.position.set(C,F?0:Q(C,T),T),_.layers.enable(1),e.add(_),_.visible=!F,(F?x2:g2).push(_),t.length=0,_}function n(C,T,F,_,L,E,V,j=0){o(new le(_,L,E),C,T,F,V,j)}function s(C,T,F,_,L,E,V=_,j=12){o(new ae(V,_,L,j),C,T,F,E)}function i(C){for(let T=0;T<4;T++){let E=function(V,j,R,O,B,K,ee){n(R*_+V*L,j,R*L-V*_,O,B,K,ee,F)};const F=T*Math.PI/2,_=Math.sin(F),L=Math.cos(F);C(E,F,_,L)}}n(0,14,0,23,28,23,ze),n(0,28.15,0,23.5,.5,23.5,Jo),i((C,T,F,_)=>{C(0,10,18,22.8,20,13.2,ze),C(0,9.3,24.64,21.8,15.2,.22,Rt),C(0,5.3,24.8,5.6,8.2,.45,Ne),C(0,5,25,4.4,7.6,.38,ko),C(0,5,25.25,.12,7.6,.18,At),C(0,9.7,24.95,6.4,.51,.84,ze),C(0,.63,22,25.7,1.3,18,Rt);for(let V=-10;V<=10;V+=4){const j=F*28+_*V,R=_*28-F*V;s(j,1.68,R,1.15,.88,ze),s(j,9.18,R,.93,14.4,Ne,.75,16),s(j,16.3,R,.79,1,Ne,1.19),C(V,16.84,28,2.4,.34,2.4,ze)}C(0,18.55,21,24,3.3,17.4,ze),C(0,17.32,21,24.6,.48,17.7,Ne),C(0,19.74,21,24.65,.3,17.95,Rt),C(0,20.18,21,25,.64,18.3,Ne);const L=new u3;L.moveTo(-12.4,0),L.lineTo(12.4,0),L.lineTo(0,4.55),L.closePath();const E=new p3(L,{depth:18.4,bevelEnabled:!1});E.setIndex(Array.from({length:E.attributes.position.count},(V,j)=>j)),o(E,11.45*F,20.46,11.45*_,ze,T);for(const V of[-1,1]){const j=V*6.2,R=-V*Math.atan(4.55/12.4);o(new le(13.71,.36,18.82).rotateZ(R),20.77*F+j*_,22.91,20.77*_-j*F,Jo,T),o(new le(13.62,.45,.42).rotateZ(R),30.08*F+j*_,22.61,30.08*_-j*F,Ne,T)}});for(let C=0;C<20;C++)n(0,.62-C*.032,31.25+C*.61,37,1.32-C*.064,.63,ze);function r(C,T,F,_){s(C,F,T,_*1.04,.68,Ne,_*1.08,32),s(C,F+.55,T,_*1.08,.46,At,_,32);const L=new Do(_,64,16,0,Math.PI*2,0,Math.PI/2),E=L.attributes.position;for(let j=0;j<E.count;j++){const R=j%65%4===0?1.026:1;E.setXYZ(j,E.getX(j)*R,E.getY(j)*1.09,E.getZ(j)*R)}L.computeVertexNormals(),o(L,C,F+.7,T,[3759956,9]);const V=F+.7+_*1.09;s(C,V,T,_*.23,_*.33,At,_*.2),s(C,V+_*.27,T,_*.24,_*.23,Jo,_*.04),s(C,V+_*.48,T,_*.023,_*.35,Ta),n(C,V+_*.53,T,_*.26,_*.04,_*.043,Ta)}s(0,30,0,8.35,4,ze,8,32),s(0,31.85,0,8.74,.94,Ne,8.74,32),s(0,37,0,7.82,10,Rt,7.82,32);for(let C=0;C<16;C++){const T=C*Math.PI/8,F=T+Math.PI/16;s(Math.sin(T)*8.06,37,Math.cos(T)*8.06,.53,9.7,Ne,.43),n(Math.sin(F)*7.84,37,Math.cos(F)*7.84,1.76,6.6,.28,ko,F),n(Math.sin(F)*8,37,Math.cos(F)*8,1.34,6.1,.15,qi,F),n(Math.sin(F)*8.12,37,Math.cos(F)*8.12,.09,6.16,.13,ze,F)}s(0,42.6,0,8.66,2.25,ze,8.66,32),r(0,0,43.8,8.65);for(const C of[-13.7,13.7])for(const T of[-13,13]){n(C,14.5,T,7.6,29,7.6,Ne);for(const F of[Math.sign(C)*Math.PI/2,T<0?Math.PI:0]){const _=Math.sin(F),L=Math.cos(F);n(C+_*3.79,10.1,T+L*3.79,3.56,12.6,.2,Rt,F),n(C+_*3.92,10.1,T+L*3.92,2.45,10.9,.18,ko,F),n(C+_*4.01,10.1,T+L*4.01,2.06,10.47,.12,qi,F),n(C+_*4.09,10.1,T+L*4.09,.16,10.7,.15,ze,F);for(const E of[6.9,10.1,13.3])n(C+_*4.08,E,T+L*4.08,2.14,.16,.15,ze,F);n(C+_*3.86,24.7,T+L*3.86,3.1,4.65,.19,Rt,F),n(C+_*3.99,24.7,T+L*3.99,2.26,4.02,.14,ko,F);for(let E=0;E<6;E++)n(C+_*4.12,23.1+E*.62,T+L*4.12,2.4,.31,.29,At,F)}n(C,18.1,T,8,.66,8,ze),n(C,28.8,T,8.1,.92,8.1,ze),s(C,29.89,T,3.42,1.42,Rt,3.42,24),r(C,T,30.5,3.62)}a(731,437),n(0,18.5,0,9.8,37,9.8,_a),n(0,35.6,0,10.22,.62,10.22,wn),n(0,36.16,0,10.56,.54,10.56,ze),n(0,40.31,0,9.93,7.9,9.93,At),i((C,T,F,_)=>{for(let L=-1;L<=1;L++){C(L*1.74,24.66,4.9,1.33,16.72,.24,wn),C(L*1.74,24.66,5.02,.92,16.04,.21,ko);for(let E=0;E<6;E++)C(L*1.74,17.98+E*2.7,5.14,.6,2.26,.11,qi)}for(const L of[-1,1])C(L*3.59,24.56,4.94,.97,21.62,.41,_a),C(L*4.47,40.26,4.98,.49,7.8,.26,Jo);o(new ae(2.84,2.84,.19,48).rotateX(Math.PI/2),F*5.02,40.28,_*5.02,Ta,T),o(new ae(2.71,2.71,.17,48).rotateX(Math.PI/2),F*5.14,40.28,_*5.14,ko,T),o(new Yn(2.53,48),F*5.27,40.28,_*5.27,Fl,T)}),n(0,44.36,0,10.8,.51,10.8,Jo);const l=new ae(3.43,7.49,4.8,4).rotateY(Math.PI/4);o(l,0,46.94,0,Jo),n(0,49.43,0,5,.42,5,At),s(0,50.43,0,2.36,1.84,Jo,1.86,16),s(0,51.72,0,2.05,.86,At,.54,16),s(0,52.64,0,.24,1.14,Ta),a(190,362).onBeforeRender=Bn;const f=730.96,c=437.06,d=.05274,u=Math.cos(d),h=Math.sin(d),p=(C,T)=>Q(f+u*C+h*T,c+u*T-h*C);function m(C,T,F,_,L,E,V=Ll){const j=Math.sin(E),R=Math.cos(E),O=(B,K,ee,H)=>{const he=new ae(B,B,K,48).rotateX(Math.PI/2);o(he,C+j*(L+ee),F,T+R*(L+ee),H,E)};O(_*1.1,.42,-.19,At),O(_*1.04,.12,.064,V===Ll?Ta:Je),o(new Yn(_,48),C+j*(L+.135),F,T+R*(L+.135),V,E)}s(0,46.6,0,8.77,1.03,ze,8.53,48),s(0,47.41,0,8.54,.59,Ne,8.77,48);for(let C=0;C<16;C++){const T=C*Math.PI/8+Math.PI/16,F=Math.sin(T),_=Math.cos(T),L=F*8.46,E=_*8.46;s(L,48.09,E,.7,.84,ze,.54),s(L,53.79,E,.53,10.69,Ne,.43),s(L,59.42,E,.43,.82,Ne,.72),n(L,59.91,E,1.45,.31,1.47,ze,T);const V=T-Math.PI/16,j=(R,O,B,K,ee,H)=>n(Math.sin(V)*R,O,Math.cos(V)*R,B,K,ee,H,V);j(8.17,53.66,1.98,7.44,.38,Rt),j(8.37,53.72,1.57,6.95,.16,ko),j(8.47,53.72,1.38,6.73,.11,qi),j(8.56,53.72,.092,6.81,.12,Ne);for(const R of[51.83,53.72,55.61])j(8.56,R,1.42,.09,.11,Ne);j(8.31,50.02,2.24,.33,.79,ze)}s(0,60.43,0,8.96,.89,Rt,8.96,48),s(0,61.78,0,8.76,1.93,Ne,8.76,48),s(0,62.93,0,8.99,.53,ze,9.12,48),i((C,T)=>m(0,0,61.05,1.52,9.06,T)),r(0,0,63.41,8.41);for(let C=0;C<3;C++){const T=.3+C*.35,F=8.42*Math.cos(T),_=64.11+9.18*Math.sin(T);for(let L=0;L<16;L++){const E=(L+.5)*Math.PI/8;o(new Do(.19,5,4),Math.sin(E)*F,_,Math.cos(E)*F,Ta)}}for(const C of[-14.04,14.18])for(const T of[-14.16,14.16])s(C,49.94,T,2.98,.83,Ne,3.04,24),r(C,T,50.29,2.84);const x=[11182491],y=[11905181,5],v=[11380122,6],g=16.95;n(0,g-5,28.15,66,10,23.7,v);function w(C,T,F,_,L,E,V){const j=[],R=[],O=[],B=[],K=(L-E)/_;function ee(he,se,me,ce){for(const oe of[-C*.5,C*.5])j.push(oe,se,he),R.push(0,ce,1-ce),O.push(me,0)}for(let he=0;he<_;he++){const se=j.length/3,me=T+he*F,ce=L-K*he;ee(me,ce,0,1),ee(me+F,ce-K,K,1),ee(me+F,ce-K,K,0),ee(me+F,ce-K,0,0);for(const oe of[se,se+4])B.push(oe,oe+2,oe+1,oe+1,oe+2,oe+3);for(const oe of[-1,1]){const Ce=j.length/3,Ke=oe*C*.5;j.push(Ke,ce,me,Ke,E-1,me,Ke,ce-K,me+F,Ke,E-1,me+F),O.push(0,1,0,1,K,1,0,1);for(let at=0;at<4;at++)R.push(oe,0,0);oe>0?B.push(Ce,Ce+2,Ce+1,Ce+1,Ce+2,Ce+3):B.push(Ce,Ce+1,Ce+2,Ce+1,Ce+3,Ce+2)}}const H=new re;H.setAttribute("position",new Z(j,3)),H.setAttribute("normal",new Z(R,3)),H.setAttribute("uv",new Z(O,2)),H.setIndex(B),o(H,0,0,0,[9735815,V]),V===7&&n(0,E-.5,T+F*_-.19,C-.01,1,.38,[9735815,2])}const b=p(0,57)+.1;w(23.38,28.79,.42,7,g+1.148,g,8),w(62.9,40,17/36,36,g,b,7);for(const C of[-1,1]){const T=C*43.62;n(T,11.86,47.16,24.24,10.1,14.8,v),n(T,13.41,54.64,24.29,6.94,.37,[10721423,2]),n(T,16.91,54.69,24.44,.36,.78,ze);for(let F=0;F<9;F++){const _=C*(31.78+F*2.95);if(n(_,17.74,54.68,.37,1.42,.38,ze),n(_,18.48,54.68,.5,.13,.53,Ne),n(_,17.22,54.68,.54,.24,.55,Rt),F<8)for(let L=1;L<8;L++){const E=_+C*L*2.95/8;n(E,17.82,54.67,.039,.84,.042,At)}F%4===0&&(s(_,18.64,54.68,.163,.22,At,.09),o(new Do(.14,10,6),_,18.825,54.68,At))}for(const F of[17.42,18.23])n(T,F,54.67,23.86,.086,.093,At);o(new le(.61,.49,Math.hypot(17,g-b)).rotateX(Math.atan2(g-b,17)),C*31.54,(g+b)/2+.24,48.5,ze)}const z=new xe(111,55,74,37).rotateX(-Math.PI/2),A=z.attributes.position;for(let C=0;C<A.count;C++)A.setY(C,p(A.getX(C),A.getZ(C)+96.5)+.165);z.computeVertexNormals(),o(z,0,0,96.5,y);const P=p(0,97),k=[4085068,1],M=[9332054];s(0,P+.24,97,5.25,.78,ze,5.25,32),s(0,P+.75,97,4.9,.35,Rt,4.48,32),n(0,P+1.35,97,5.4,.94,5.4,M),n(0,P+2.01,97,4.79,.46,4.79,x),n(0,P+3.83,97,2.83,3.48,2.83,M),n(0,P+5.68,97,3.16,.41,3.16,wn),s(0,P+6.03,97,1.19,.4,k,1),s(0,P+7.61,97,.7,2.84,k,.47),o(new Do(.35,10,7),0,P+9.32,97,k);for(const C of[-1,1])o(new ae(.19,.13,1.35,8).rotateZ(C*.56),C*.67,P+8.23,97,k);const S=a(f,c,!0);S.rotation.y=d,S.onBeforeRender=Bn,i((C,T,F)=>{const _=Math.abs(F)>.5?4.02:4.27;C(0,39.1,_-.19,5.62,5.63,.43,ea);for(const L of[-1,1]){C(2.76*L,39.1,_+.087,.14,5.69,.195,Je),C(0,39.1+2.76*L,_+.087,5.42,.14,.195,Je),C(L*.52,35.28,_,.126,2.1,.19,Je),C(L*2.99,35.65,_-.16,1.67,2.52,.49,ea);for(let E=0;E<3;E++){const V=.71-.194*E,j=_+.134-.041*E;for(const R of[-1,1])C(L*2.99+R*V,35.46,j,.132,2.25-.341*E,.135,Je);C(L*2.99,36.57-.17*E,j,V*2,.124,.144,Je)}C(L*2.99,34.35,_+.021,1.84,.151,.486,Je),C(L*2.99,37.05,_-.134,1.59,.243,.677,Je),C(L*2.99,27.28,_-.263,1.71,13.97,.64,_a);for(const E of[-1,1])C(L*2.99+E*.738,27.28,_+.077,.144,13.97,.15,wn);for(let E=0;E<3;E++){const V=2.91+E*.321;C(L*V,39.93,_-.18-E*.28,.335,5.67-E*.46,.46,E%2?ea:Je)}}C(0,27.31,_-.353,4.31,14.19,.816,[10318173,2]);for(const L of[-1,1])C(L*1.918,27.28,_+.135,.436,14.18,.203,wn),C(L*.472,25.9,_+.126,.131,11.31,.174,_a),C(L*1.376,27.28,_+.099,.286,14.16,.131,_a);for(let L=-2;L<=2;L++)C(L*.277,33.16,_+.084,.112,2.44,.109,[5455157,2]),C(L*.277+.083,33.16,_+.151,.054,2.44,.117,_a);C(0,26.01,_+.065,.713,11.48,.065,[7492164,2]),C(0,34.41,_+.115,4.23,.151,.277,ea),C(0,35.29,_-.15,1.18,2.1,.298,ea),C(0,35.46,_+.06,1.04,.119,.149,Je),C(0,42.57,_-.22,6.42,.19,.52,Je),C(0,42.81,_-.32,6.1,.31,.52,ea),m(0,0,39.1,2.49,_+.19,T,Fl)});const I=[[44.26,3.03],[44.66,3.01],[45.96,2.98],[47.54,2.94],[48.72,2.84],[49.83,2.56],[50.76,2.09],[51.44,1.47],[51.91,.79],[52.12,.09]];for(let C=1;C<I.length;C++){const[T,F]=I[C-1],[_,L]=I[C],E=Math.PI/8,V=(F+L)*.5,j=_-T,R=Math.hypot(j,L-F),O=new ae(L/Math.cos(E),F/Math.cos(E),j,8,1,!0).rotateY(E);o(O,0,T+j/2,0,C%2?[5671805,1]:[5014134,1]);for(let B=0;B<8;B++){const K=B*2*E,ee=(he,se,me,ce,oe,Ce,Ke)=>{const at=Math.atan2(L-F,j),ln=V+se*Math.sin(at)+me*Math.cos(at);o(new le(ce,oe,Ce).rotateX(at),Math.sin(K)*ln+Math.cos(K)*he,T+j/2+se*Math.cos(at)-me*Math.sin(at),Math.cos(K)*ln-Math.sin(K)*he,Ke,K)},H=V*2*Math.tan(E);if(ee(0,-R*.5,.025,F*2*Math.tan(E),.104,.094,Je),C<9){const he=new le(.098,Math.hypot(j,(L-F)/Math.cos(E)),.128),se=K+E;o(he.rotateX(Math.atan2((L-F)/Math.cos(E),j)),Math.sin(se)*V/Math.cos(E),T+j*.5,Math.cos(se)*V/Math.cos(E),Je,se)}if(C>1&&C<7){ee(0,0,.026,H*.79,R*.77,.064,ea),ee(0,0,.059,H*.713,R*.658,.039,C===3&&B%2?ko:[5869440,1]);for(const he of[-1,1])ee(he*H*.397,0,.077,.089,R*.83,.139,Je),ee(0,he*R*.383,.081,H*.8,.083,.15,Je)}}}s(0,52.12,0,.155,.091,Je,.08,8);const D=a(190.34,361.61,!0);D.rotation.y=.057,D.onBeforeRender=Bn}function A5(e){let t=0,o=1,a=0;for(const[r,l]of e)for(const[f,c]of e){const d=Math.hypot(f-r,c-l);d>t&&(t=d,o=(f-r)/d,a=(c-l)/d)}const n=e.map(([r,l])=>[r*o+l*a,l*o-r*a]),s=[...new Set(n.map(r=>r[0]))].sort((r,l)=>r-l),i=[];for(let r=1;r<s.length;r++){const l=s[r-1],f=s[r],c=(l+f)/2;if(f-l<1e-7)continue;const d=[];n.forEach(([h,p],m)=>{const[x,y]=n[(m+1)%n.length];h<c!=x<c&&d.push(v=>p+(y-p)*(v-h)/(x-h))}),d.sort((h,p)=>h(c)-p(c));const u=Math.ceil((f-l)/2.5);for(let h=0;h<d.length;h+=2){let p=function(x){const y=d[h](x),v=d[h+1](x);return[y,v].map(g=>[x*o-g*a,x*a+g*o,x-s[0],g-y,v-g])},m=p(l);for(let x=1;x<=u;x++){const y=p(l+(f-l)*x/u);i.push([...m,...y]),m=y}}}return i}function P5(e,t,o){let a=!1;for(let n=0;n<e.length;n++){const[s,i]=e[n],[r,l]=e[(n+1)%e.length];i>o!=l>o&&t<s+(o-i)*(r-s)/(l-i)&&(a=!a)}return a}const n1=[],w2=.18;function Ps(e,t){return n1.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&P5(o,e,t))?w2-.074:0}const C5=new J({uniforms:{daylight:$,...pe,...No,...e1,grain:v2},side:Ve,vertexShader:`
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
    ${ye}
    ${we}
    uniform sampler2D grain;
    ${t1}
    ${Xr}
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
    }`});function T5(e,t){for(const o of t){let s=function([f,c,d,u,h],p){a.push(f,Q(f,c)+w2-(p===1?.46:0),c),n.push(d,u,h,p)},i=function(f,c){s(f,2),s(c,2),s(c,1),s(f,2),s(c,1),s(f,1)};const a=[],n=[];for(const[f,c,d,u]of A5(o)){for(const h of[f,c,d,d,c,u])s(h,0);i(f,d),i(c,u)}const r=new re;r.setAttribute("position",new Z(a,3)),r.setAttribute("profile",new Z(n,4));const l=new be(r,C5);l.visible=!1,n1.push({mesh:l,p:o}),e.add(l)}}function _5(e,t,o){for(const{mesh:a,p:n}of n1)a.visible=It(o,650,a.visible,65)&&(n[0][0]-e)**2+(n[0][1]-t)**2<(a.visible?930:850)**2}const Io=64,b2={value:null},M2={value:!1};let Dl=!1;function I5(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let So=[];const Ao=new Array(Io);let i1=[],Cs=1/0,El=1/0,pt,ri,Ae,z2,k2,fr,S2,A2;const bn=new mo,L5=new De;function Mn(e,t,o=!1){const a=new ct(new Float32Array(t*2),2);e.setAttribute("kind",a);const n=new J({uniforms:{daylight:$,...nn,...ja,...pe,labels:{value:ri},board:b2,printed:M2},transparent:o,depthWrite:!o,side:Ve,forceSinglePass:!0,vertexShader:`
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
    uniform sampler2D labels,board,guideSheet;
    uniform vec4 guideSlots;
    uniform bool printed;
    varying vec3 world,n,tint;
    varying vec2 st;
    flat varying vec2 surface;
    ${ye}
    ${we}
    ${pi}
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
        vec2 cell=vec2(mod(surface.y,8.),7.-floor(surface.y/8.));
        vec2 custom=surface.x==2.?vec2(.02,.53)+uv*vec2(.96,.45):vec2(.02,.06)+uv*vec2(.96,.39);
        base=texture2D(labels,(cell+custom)/8.).rgb;
        if(surface.x==3.)base=vec3(.065,.067,.067)+base*vec3(1.43,.816,.09);
        else if(!daylight)base*=.84;
      }
      if(surface.x==7.||surface.x==8.){
        vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
        vec2 cell=vec2(mod(surface.y,8.),7.-floor(surface.y/8.));
        bool strip=surface.x==8.;
        base=texture2D(labels,(cell+vec2(.02,.53)+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*vec2(.96,.45))/8.).rgb;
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
        // Frosted safety ribbon and repeated cutouts at seated eye level.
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
        // The red dot belongs to this shelter, projected in the same frame
        // as the printed street grid, independent of the viewing angle.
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
    }`}),s=new Pe(e,n,t);return s.count=0,s.visible=!1,o||s.layers.enable(1),s.frustumCulled=!1,pt.add(s),s}function F5(e){pt=new $o,e.add(pt);const t=document.createElement("canvas");t.width=t.height=1024,Ae=t.getContext("2d",{alpha:!1}),ri=new Dt(t),ri.anisotropy=4,z2=Mn(new le,Io*90),k2=Mn(new ae(.5,.5,1,10),Io*8),fr=Mn(new xe,Io*3,!0),S2=Mn(new xe,Io*6),A2=Mn(new xe().rotateX(-Math.PI/2),Io*2,!0),Promise.all([Ee("/islands.json").then(o=>o.json()),Ic()]).then(([o])=>{T5(e,o),Cs=1/0}).catch(o=>console.warn("Platform detail unavailable",o)),Ee("/stops.json").then(o=>o.json()).then(o=>{i1=o,Cs=1/0}).catch(o=>console.warn("Stop detail unavailable",o))}function D5(e,[,,,t,o,a,n]){const s=e%8*128,i=(e>>3)*128;Ae.save(),Ae.translate(s,i),Ae.fillStyle="#faf9ed",Ae.fillRect(0,0,128,64),Ae.fillStyle=t&1?"#007d59":"#007ac4",Ae.fillRect(0,0,128,21),Ae.fillStyle="white",Ae.font="bold 14px Arial",Ae.fillText("HSL",6,16),Ae.fillText(o,73,16,50),Ae.fillStyle="#132b39",Ae.font="bold 13px Arial",Ae.fillText(a,5,36,117),Ae.font="bold 18px Arial",Ae.fillText(n,5,56,117),Ae.fillStyle="#000",Ae.fillRect(0,64,128,64),Ae.fillStyle="#fff",Ae.font="bold 17px monospace",Ae.fillText(a,6,89,116),Ae.font="bold 22px monospace",Ae.fillText(n,6,115,116),Ae.restore()}function E5(e,t){const[o,a,n,s,,,,i,r]=e,l=Math.cos(n),f=Math.sin(n);let c=o,d=a,u=Q(o,a)+Ps(o,a);const h=2118217,p=6719361,m=15132119,x=1582890;function y(b,z,A,P,k,M,S,I,D=0,C=0){const T=b.count++;bn.position.set(c+z*l-P*f,u+A,d+z*f+P*l),bn.rotation.set(0,-n+C,0),bn.scale.set(k,M,S),bn.updateMatrix(),b.setMatrixAt(T,bn.matrix),b.setColorAt(T,L5.set(I).convertLinearToSRGB()),b.geometry.attributes.kind.setXY(T,D,D===4&&C!==0?-1:t)}const v=(...b)=>y(z2,...b),g=(b,z,A,P,k,M)=>y(k2,b,z,A,P*2,k,P*2,M),w=(b,z,A,P,k,M,S=Math.PI)=>y(S2,b,z,A,P,k,1,m,M,S);g(0,1.52,0,.052,3.54,9674657),g(0,.29,0,.076,.75,5857378),g(0,3.31,0,.071,.084,h),v(0,2.95,0,.092,.535,.72,h),v(0,3.31,0,.091,.171,.72,s&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(v(0,1.56,0,.28,.515,.14,h),v(0,1.56,-.075,.248,.476,.017,m),s&16&&(g(.25,.68,.18,.174,.61,h),g(.25,1,.18,.187,.055,p),g(.25,1.027,.18,.141,.009,x),g(.25,.498,.18,.176,.039,p)),!!(s&2)){c=i,d=r,u=Q(i,r)+Ps(i,r),v(0,-.106,0,4.14,.36,1.36,9012606,9),v(0,2.528,0,4.18,.111,1.42,h),v(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])v(0,2.567,b,4.21,.021,.058,p);v(0,2.619,0,3.96,.053,1.21,p),v(0,2.515,-.722,4.19,.046,.026,p);for(const b of[-1.935,-.645,.645,1.935])v(b,1.276,.586,.068,2.404,.076,h),v(b,.183,.586,.093,.142,.093,p),v(b,2.421,0,.069,.083,1.35,h);for(const b of[-1,1]){const z=b*1.94;v(z,1.3,-.596,.061,2.41,.063,h);for(const A of[-.529,.519])for(const P of[.309,.937,2.239])v(z,P,A,.041,.092,.081,9674657),v(z,P,A,.052,.026,.026,4477522);y(fr,z,1.324,0,1.121,2.14,1,m,4,Math.PI/2)}y(fr,0,1.324,.586,3.81,2.14,1,m,4),v(0,.248,.585,3.9,.05,.058,h);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])v(b,.937,.586,.084,.093,.043,11119528);if(v(0,2.441,-.28,3.34,.033,.104,16772035,1),v(0,2.37,-.742,1.76,.309,.065,h),w(0,2.368,-.779,1.69,.27,8),I5(i,r)&&(!Dl&&typeof Image<"u"&&(Dl=!0,Oo("/stop-map.webp",!0,b=>{b2.value=b,M2.value=!0})),w(-1.28,1.422,.573,.718,1.077,6,0)),v(-1.28,1.422,.51,.787,1.14,.116,h),v(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),s&8&&(v(1.11,2.129,-.581,1.44,.392,.11,x),w(1.11,2.129,-.644,1.339,.348,3),v(1.11,2.365,-.581,.094,.291,.094,h)),s&4){for(const b of[-.372,1.27])v(b,.306,.23,.087,.45,.315,h),v(b,.679,.45,.069,.573,.052,h);for(let b=0;b<4;b++)v(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)v(.46,.744+b*.085,.42,2.36,.068,.054,2516309);v(.46,.64,.233,.038,.22,.33,h)}y(A2,0,.079,0,4.13,1,1.33,x,5)}}function R5(e,t,o,a,n,s){return!i1.length||!pt||pt.visible?!1:(P2(a,n,s,!0),e.initTexture(ri),Nc(e,t,o,pt),!0)}function P2(e,t,o,a=!1){if(!pt)return;_5(e,t,o);const n=It(o,540,pt.visible,55);if(pt.visible!==n&&Bo(),pt.visible=n,!pt.visible&&!a)return;const s=Math.hypot(Cs-e,El-t);if(!a&&Hs()&&s<245)return;if(s<68){Tl(So,e,t,o,Ao);return}Cs=e,El=t,So=i1.filter(([c,d])=>(c-e)**2+(d-t)**2<540**2).sort((c,d)=>(c[0]-e)**2+(c[1]-t)**2-(d[0]-e)**2-(d[1]-t)**2).slice(0,Io);const i=new Set(So),r=So.filter(c=>!Ao.includes(c));let l=!1;for(let c=0;c<Io;c++)i.has(Ao[c])||(Ao[c]=r.pop(),Ao[c]&&(D5(c,Ao[c]),l=!0));Tl(So,e,t,o,Ao);const f=[];for(const[,,c,d,,,,u,h]of So){if(!(d&2))continue;const p=Math.cos(c),m=Math.sin(c),x=Q(u,h)+Ps(u,h);for(const y of[-1,1]){f.push(Uo(u-.586*m,h+.586*p,-m*y,p*y,3.81,x+.254,x+2.394,.83));for(const v of[-1,1])f.push(Uo(u+1.94*p*v,h+1.94*m*v,p*y,m*y,1.121,x+.254,x+2.394,.76))}}Kn(pt,f),Ed(So,(c,d)=>Q(c,d)+Ps(c,d));for(const c of pt.children)c.count=0;for(const c of So)E5(c,Ao.indexOf(c));Bo(),l&&(ri.needsUpdate=!0);for(const c of pt.children)c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.geometry.attributes.kind.needsUpdate=!0}const fs=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],j5=fs.length*5;function U5(e){const t=e%j5/5,o=Math.floor(t),a=t-o,n=f=>fs[(o+f+fs.length)%fs.length],s=n(-1),i=n(0),r=n(1),l=n(2);return i.map((f,c)=>f+.5*a*(r[c]-s[c]+a*(2*s[c]-5*f+4*r[c]-l[c]+a*(3*(f-r[c])+l[c]-s[c]))))}function Rl(e,t,o,a,n,s,i){const r=2*Math.tan(i*Math.PI/360)/a,l=(e-o/2)*r,f=(t-a/2)*r,c=Math.max(.15,Math.sin(s)+f*Math.cos(s)),d=l*Math.sin(s)/c,u=f/c;return[d*Math.cos(n)+u*Math.sin(n),u*Math.cos(n)-d*Math.sin(n)]}function q5(e){let t=-1/0,o;return a=>{const n=a.timeStamp-t;if(t=a.timeStamp,a.ctrlKey)o="pinch";else if(a.altKey)o="orbit";else if(n>140||!o||o==="pinch"){const s=a.deltaMode!==0||!a.deltaX&&Math.abs(a.deltaY)>=100&&(a.deltaY%100===0||a.deltaY%120===0);o=e&&!s?"pan":"wheel"}return o}}function V5(e,t,o,a){const n=t.clientX-e.clientX,s=t.clientY-e.clientY,i=a.clientX-o.clientX,r=a.clientY-o.clientY,l=Math.hypot(n,s),f=Math.hypot(i,r);return Math.min(l,f)<2?null:{rotation:Math.atan2(n*r-s*i,n*i+s*r),scale:l/f,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+a.clientX)/2,endY:(o.clientY+a.clientY)/2}}function C2(e,t,o){let a=-1/0;for(let n=-2;n<=2;n+=2)for(let s=-2;s<=2;s+=2){const i=o(e+n,t+s,!1);i&&(a=Math.max(a,i+5))}return a}function N5(e,t,o,a,n){let s=e.x,i=e.z;const r=t-s,l=o-i,f=Math.ceil(Math.max(Math.abs(r),Math.abs(l))/.75);if(!f||f>256)return null;const c=e.y+.001,d=(m,x)=>C2(m,x,a)<=c&&(!n||n(m,x)<=c);if(!d(s,i))return null;const u=r/f,h=l/f;let p=!1;for(let m=0;m<f;m++){if(d(s+u,i+h)){s+=u,i+=h;continue}if(p=!0,u&&d(s+u,i))s+=u;else if(h&&d(s,i+h))i+=h;else break}return p?{x:s,z:i}:null}function B5(e,t,o,a,n,s,i,r,l,f=()=>0){if(n>600)return{angle:a,range:n,lift:0};const c=Math.sin(o),d=Math.cos(o);let u=a;if(s)for(let w=4;w<n*Math.cos(a);w+=1.5){const b=e+c*w,z=t+d*w,A=f(b,z);A>0&&(u=Math.max(u,Math.min(Math.atan2(A+.12,w),Math.acos(w/n))));const P=i(b,z);P&&(u=Math.max(u,Math.min(Math.atan2(P+3,w),Math.acos(w/n))))}const h=Math.exp(-l*4);s&&(u=Math.max(u,(r.orbit??r.angle)*h+a*(1-h)));const p=n*Math.cos(u),m=e+c*p,x=t+d*p,y=Math.max(0,C2(m,x,i),f(m,x)+1.4),v=n*Math.sin(u),g=Math.max(0,y-v,r.lift*h);return{orbit:u,angle:Math.atan2(v+g,p),range:Math.hypot(v+g,p),lift:g}}function W5(e,t,o,a,n){const s=n?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let i=1/0,r=e;for(const l of s){const f=e+l,c=Math.sin(f),d=Math.cos(f);let h=(1-Math.cos(f-t))*4+Math.abs(l-.095)*.39;if(n){for(let p=4;p<=o+1.5;p+=1.5)if(n(c*p,d*p)){h+=90+(o-p);break}}for(let p=0;p<a.length;p+=3){const m=a[p],x=a[p+1],y=a[p+2],v=m*c+x*d;if(v<1||v>o+y)continue;const g=Math.abs(d*m-c*x),w=y<.15?Math.min(4,1.3+.44*(o-v)):1.07*y+.79,b=Math.max(0,w-g);h+=b**2*Math.min(1,v/12)}h<i&&(i=h,r=f)}return r}function Ts(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function T2(e,t,o,a){if(!e)return 0;const n=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(a-90)/120));return Math.min(.82*a,e.height)*(1-n*n*(3-2*n))}function $5(e,t,o,a,n){const s=t-e.x,i=a-e.z,r=o-e.y,l=Math.hypot(s,i);if(l<9)return!1;const f=1.6/l;let c=!1;for(let d=3/l;d<1-3/l;d+=f){const u=n(e.x+s*d,e.z+i*d)>e.y+r*d+1;if(u&&c)return!0;c=u}return!1}function G5(e,t,o,a,n,s=0){const i=-Math.sin(e),r=-Math.cos(e),l=a/2,f=r*l*l/t;if(i<.2||t<=l+n)return-f;const c=p=>Math.atan2((l+s)*i+p*r,t-(l+s)*r+p*i),d=Math.max(c(-n/2),c(n/2)),u=Math.atan(.84*o*Math.tan(Math.PI/8)),h=Math.tan(Math.max(0,d-u));return-Math.max(f,Math.min(l,t*h/Math.max(.01,i+r*h)))}function O5(e){let t=0,o,a;function n(){t&&e(Math.exp(t),o,a),t=0}return{flush:n,push(s,i,r,l){Number.isFinite(s)&&(o=i,a=r,t=Math.max(Math.log(5.5/l),Math.min(Math.log(32e3/l),t+s)))},step(s){if(!t)return;const i=t*Math.exp(-Math.max(1,s)/17);if(Math.abs(i)<15e-5)return n();e(Math.exp(t-i),o,a),t=i}}}function X5(e,t){const{width:o,height:a,signature:n}=t,s=new DataView(e);if(s.getUint32(0,!0)!==o||s.getUint32(4,!0)!==a||s.getUint32(8,!0)!==n||e.byteLength!==12+2*o*a)throw Error("Lightmap and train geometry differ");const i=new Vt(new Uint8Array(e,12),o,a,xc);return i.minFilter=i.magFilter=vt,i.generateMipmaps=!1,i.needsUpdate=!0,i}function Y5(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function a(){if(!(o||!e)){o=!0;try{const n=await Ee("/carriage-light.bin");if(!n.ok)throw Error("Train lightmap unavailable");const s=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=X5(s,e);await gt(),t.carriageLight.value=i,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:a}}const Ft=75.2;function H5(e,t,o){var f;if(e.mode!=="train"||e.x<12||e.x>205||e.z<0||e.z>348)return;let a,n=1/0;for(const c of t){const d=c.x-e.x,u=c.z-e.z,h=d*c.ux+u*c.uz,p=Math.hypot(d-c.ux*Math.max(0,h),u-c.uz*Math.max(0,h)),m=p-(o===c?2:0);p>15||m>=n||(n=m,a={t:c,along:h})}if(!a)return;const{t:s,along:i}=a,r=Math.max((((f=s.stop)==null?void 0:f.tail)??0)+Ft/2+1,i);e.x=s.x-s.ux*r,e.z=s.z-s.uz*r;const l=Math.atan2(s.ux,-s.uz)*180/Math.PI;return e.angle=Math.cos((e.angle-l)*Math.PI/180)<0?l+180:l,s}const jl=["#375675","#af6441","#244955","#8e3542","#495058","#a59173","#3b384b","#657752","#936886","#202939"],Z5=["#d19876","#ebb690","#ad7254","#814d38","#d9a288","#edbf9f"],K5=["#211a18","#53362b","#b79663","#342320","#997043","#aaa49e"];function Lo(e,t,o,a=!1){const n=[],s=[],i=[];for(let f=0;f<e.length;f++)for(let c=0;c<t;c++){const d=c*2*Math.PI/t;if(n.push(...o(e[f],Math.sin(d),Math.cos(d),c)),i.push(c/t,f/(e.length-1)),!f)continue;const u=f*t+c,h=f*t+(c+1)%t;s.push(u-t,h-t,u,h-t,h,u)}const r=(e.length-1)*t;for(let f=1;f<t-1;f++)a||s.push(0,f+1,f),s.push(r,r+f,r+f+1);const l=new re;return l.setAttribute("position",new Z(n,3)),l.setAttribute("uv",new Z(i,2)),l.setIndex(s),l.computeVertexNormals(),l}function Q5(e,t,o,a){function n(f,c){const d=f.map(([h,p,m])=>new U(o*h,p,m)),u=d.map((h,p)=>{const m=d[Math.min(d.length-1,p+1)].clone().sub(d[Math.max(0,p-1)]).normalize(),x=new U().crossVectors(c,m).normalize(),y=new U().crossVectors(m,x).normalize();return{p:h,a:y,b:x,r:f[p][3]}});e(Lo(u,5,({p:h,a:p,b:m,r:x},y,v)=>h.clone().addScaledVector(p,x*y).addScaledVector(m,x*v).toArray()),t,26)}const s=a?[[.216,.422,.243,.029,.026],[.231,.439,.28,.039,.023],[.241,.444,.324,.044,.023],[.245,.439,.35,.041,.018],[.245,.433,.36,.033,.011]]:[[.191,.315,.333,.028,.026],[.202,.325,.364,.034,.033],[.213,.33,.392,.032,.042],[.218,.327,.416,.023,.04],[.212,.32,.428,.016,.034]];e(Lo(s,8,([f,c,d,u,h],p,m)=>[o*f+u*p,c-h*m,d]),t,26);for(let f=0;f<4;f++){const c=f-1.5,d=f===3?.0092:.0108;if(a){const u=.244+c*.0208,h=[.005,.009,.006,-.003][f];n([[u,.444,.34,d],[u,.433,.37+h,d],[u,.413,.382+h,d*.9],[u,.394,.371+h,d*.74]],new U(1,0,0))}else{const u=.324-c*.014,h=.417-c*.0154;n([[.219,u+.004,h-.012,d],[.207,u-.012,h+.018,d],[.179,u-.018,h+.021,d*.92],[.165,u-.01,h+.007,d*.72]],new U(0,.675,.738))}}n(a?[[.216,.434,.29,.016],[.196,.427,.314,.015],[.187,.411,.332,.013],[.189,.394,.342,.01]]:[[.193,.342,.368,.017],[.17,.348,.383,.016],[.162,.343,.408,.013],[.168,.348,.436,.009]],new U(0,1,0));const[i,r,l]=s[0];e(Lo([[l-.011,.036],[l+.011,.033]],6,([f,c],d,u)=>[i*o+c*d,r-c*u,f]),"#a3b8c5",15)}function _s(e,t,o,a,n,s,i=!1,r=!1,l=!1){let f=Math.imul(s+1,2654435761)>>>0;function c(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}const d=M=>M[Math.floor(c()*M.length)],u=i?"#213652":d(jl),h=d(Z5),p=d(K5),m=!i&&c()<.32,x=!i&&c()<.32,y=i?1:.966+c()*.085,v=i&&r?1.03:.905+.095*c(),g=i?.038:m?.095:c()*.055,w=i?0:(c()-.5)*(m?.18:1.04),b=n===-1?Math.PI:0;function z(M,S,I=15){M.scale(v,y,1),b&&M.rotateY(b),e(M,t,o,a,S,I)}function A(M,S){z(Lo(M,8,([I,D,C,T],F,_)=>[F*D,I,T+C*_]),S)}A([[-.001,.154,.124,-.026],[.229,.142,.118,-.037+g*.34],[.448,.16,.127,-.02+g*.7],[.552,.174,.103,-.026+g*.87],[.598,.089,.084,-.014+g]],u),i&&r?A([[.545,.092,.084,.014],[.607,.082,.098,.023],[.644,.072,.087,.026]],"#92b1cd"):A([[.554,.109,.098,g-.018],[.594,.119,.108,g-.013],[.636,.081,.079,g-.018]],i?"#a5c1d9":d(jl));const P=m?.35:i?.025:c()*.13-.055,k=(M,S,I=15)=>{if(r&&I===22){const D=M.attributes.position,C=new Se(new Float32Array(D.count*3),3);for(let T=0;T<D.count;T++)C.setXYZ(T,D.getX(T),D.getY(T)+.884,D.getZ(T));M.setAttribute("portrait",C)}if(i&&r)for(let D=0;D<M.attributes.uv.count;D++)M.attributes.uv.setXY(D,200,0);M.translate(0,-.651,0).rotateX(P).rotateY(w).translate(0,i&&r?.632:.651,g-.009),z(M,S,r?I:15)};if(i&&r){let M=function(D,C,T,F,_){if(_===15||_===16)return;const L={1:h,2:"#523e34",11:"#21191a",12:"#3a2a27",13:"#985b51",14:"#dbcbaf"}[_];if(D.attributes.uv||D.setAttribute("uv",new Se(new Float32Array(D.attributes.position.count*2),2)),_===1){const V=D.attributes.position;for(let j=0;j<V.count;j++){const R=Fe.smoothstep(V.getY(j),1.703,1.746);V.setXYZ(j,V.getX(j)*(1-.21*R),V.getY(j)-.016*R,V.getZ(j)*(1-.21*R)+.0042*R)}}const E=_===2?24:C!==0?25:_===1?22:23;k(D.translate(C,T-.884,F),L,E)},S=function(D,C,T,F,_,L,E){M(new Do(1,6,4).scale(F,_,L),D,C,T,E)},I=function(D,C){const T=[],F=[],_=[];D.forEach(([E,V,j,R],O)=>{T.push(V,E,R,j,E,R),F.push(0,E,1,E);const B=O*2;O&&_.push(B-2,B-1,B,B,B-1,B+1)});const L=new re;L.setAttribute("position",new Z(T,3)),L.setAttribute("uv",new Z(F,2)),L.setIndex(_),L.computeVertexNormals(),z(L,C)};i2({add:M,oval:S,comb:l?-1:1}),I([[.355,-.01,.01,.139],[.451,-.052,.052,.145],[.538,-.08,.08,.123],[.615,-.059,.059,.125]],"#afc8da"),I([[.364,-.012,.012,.148],[.451,-.021,.021,.153],[.574,-.012,.012,.139],[.615,-.022,.022,.132]],"#0f4b76");for(const D of[-1,1]){const C=T=>T.map(([F,_,L,E])=>[F,D<0?-L:_,D<0?-_:L,E]);I(C([[.352,.006,.014,.15],[.461,.041,.094,.155],[.515,.051,.112,.139],[.532,.055,.092,.136],[.537,.056,.126,.135],[.604,.045,.076,.124]]),"#2c4664"),I(C([[.545,.039,.041,.145],[.581,.023,.076,.143],[.613,.016,.068,.135],[.644,.045,.057,.096]]),"#d0dfec")}z(new le(.061,.026,.008).translate(-.111,.483,.121),"#d9e3ea"),z(new le(.051,.005,.006).translate(-.111,.482,.127),"#487094")}else{k(Lo([[.586,.054,-.057,.05],[.664,.05,-.055,.052],[.678,.056,-.031,.109],[.716,.071,-.059,.115],[.748,.078,-.079,.117,.026],[.778,.08,-.088,.115,.008],[.803,.08,-.089,.121],[.848,.079,-.078,.109],[.887,.053,-.045,.078]],8,([I,D,C,T,F=0],_,L,E)=>[D*_,I,(T+C)*.5+(T-C)*.5*(L>0?Math.sqrt(L):L)+(E===0?F:0)]),h,22);const M=.906+c()*.026,S=c()<.5?1:-1;k(Lo([0,1,2,3],8,(I,D,C)=>{const T=Math.min(1,Math.max(0,C*1.29)),_=[(x?.57:.72)+(x?.26:.115)*T+D*S*.014,.849,.887,M][I],L=[x?1.09:.94,1,.77,.39][I];return[D*.094*L+S*.003*I,_,.012+L*(C>0?.127*Math.sqrt(C):C*(x?.14:.119))]},!0),p,24);for(const I of[-1,1])k(new xe(.024,.007).rotateY(I*.41).translate(.032*I,.78,.112),"#372721",23);k(new xe(.034,.005).translate(0,.712,.116),"#895044",23)}for(const M of[-1,1]){const S=[M*.175,.274,g+.042],I=i&&r?l?[M*.216,.422,.241]:[M*.191,.315,.331]:i?l?[M*.246,.391,.307]:[M*.187,.346,.385]:m?[M*.045,.449,g+.262]:[M*.087,.146,g+.25],D=[M*.157,.525,g*.86-.009],C=[[D,.048,S,D],[D.map((L,E)=>.72*L+.28*S[E]),.056,S,D],[S,.054,I,D],[I.map((L,E)=>.2*L+.8*S[E]),.05,I,S],[I,.037,I,S]];if(z(Lo(C,r&&!i?4:5,([[L,E,V],j,R,O],B,K)=>{const ee=R[1]-O[1],H=R[2]-O[2],he=j*K/Math.hypot(ee,H);return[L+B*j,E-H*he,V+ee*he]}),u,i&&r&&!l?28:15),i&&r){Q5(z,h,M,l);continue}r&&z(Lo([[.02,.04,.078,.09],[.394,.032,.082,.084],[.379,-.377,.054,.056],[.462,-.413,.068,.035]],3,([E,V,j,R],O,B)=>[M*.093+j*O,(V-R*B*(E<.4?.75:1))/y,E-(E>.3&&E<.4?R*B:0)]),"#242d3b");const[T,F,_]=I;z((r?new m3(1):new Do(1,5,3)).scale(.036,.039,.058).rotateX(m?-.92:i?-.44:.32).translate(T,F+(m?.024:i?.009:-.01),_+.031),h,15)}m&&z(new le(.076,.139,.014).rotateX(-.39).translate(0,.501,g+.288),"#121c27")}function J5({box:e,part:t,lo:o,hi:a,j:n,doors:s}){const i=(o+a)/2,r=a-o,l="#d4d1c9",f="#898688",c="#a7a5a0",d="#242326",u="#792635",h=(v,g,w,b,z,A,P,k=31,M=0,S=0)=>e(v,g,w,b,z,A,P,0,k,M,S);function p(v,g,w,b,z,A,P,k,M=0){w<-2&&w>-9?e(v,g,w,b,z,A,P,.032,k,M):h(v,g,w,b,z,A,P,k,M)}const m=(v,g,w,b,z,A=c)=>t(new ae(b,b,z,8,1,!0),v,g,w,A,35),x=(v,g,w,b,z,A)=>t(new xe(z,A).rotateY(v*Math.PI/2),v*g,w,b,"#344356",13);h(0,.761,i,3.15,.202,r,"#77767a",32),h(0,3.09,i,3.17,.11,r,l),h(0,2.994,i,.26,.09,r,"#b7b3aa");for(let v=o+.08;v<a-.25;v+=1.69){const g=Math.min(1.57,a-v-.06);h(0,2.944,v+g/2,.165,.04,g,"#fff2cd",36)}for(const v of[-1,1]){h(v*.337,3.007,i,.405,.07,r,l,37),h(v*1.21,2.987,i,.65,.119,r,l,31,0,-v*.235),h(v*1.508,2.922,i,.148,.35,r,l),h(v*1.546,1.228,i,.085,.735,r,l),h(v*1.495,1.549,i,.175,.064,r,c),h(v*1.59,1.108,i,.018,.76,r,"#8147af",0),h(v*1.59,1.51,i,.018,.056,r,"#ebedf4",0),h(v*1.59,2.922,i,.02,.376,r,d,0),h(v*1.59,1.592,i,.02,.11,r,d,0);for(const w of s){for(const b of[-1,1]){const z=w+b*.395;h(v*1.555,2.092,w+b*.78,.105,2.437,.111,d),h(v*1.586,1.086,z,.103,.921,.77,"#8147af",0),h(v*1.586,2.96,z,.103,.435,.77,"#8147af",0);for(const A of[-1,1])h(v*1.58,2.143,z+.339*A,.116,1.207,.11,"#8147af",0);x(v,1.618,2.144,z,.575,1.215),h(v*1.491,1.175,z,.049,.635,.773,"#747b84"),m(v*1.186,1.91,w+b*.95,.023,2.1,"#e2af39"),h(v*1.332,2.49,w+b*.95,.308,.038,.038,c,35)}h(v*1.501,2.843,w,.131,.207,1.605,l),h(v*1.496,.887,w,.19,.038,1.57,"#e8c43c"),h(v*1.608,.64,w,.074,.074,1.56,"#ffd964",0),h(v*1.621,3.265,w,.046,.069,1.6,"#98a2aa",0)}let g=o;for(const w of[...s.map(b=>b-.81),a]){const b=w-g,z=(g+w)/2,A=Math.max(1,Math.round(b/1.94));x(v,1.59,2.193,z,b,1.117),h(v*1.257,2.677,z,.506,.052,b,"#a6a4a1",39),h(v*1.007,2.679,z,.046,.069,b,c,35),h(v*1.003,2.712,z,.035,.019,b,"#6b6964",35),h(v*1.471,2.747,z,.111,.051,b,"#44413e",35),h(v*1.487,1.591,z,.11,.031,b,"#49484c",35);for(let P=0;P<=A;P++){const k=g+.079+(b-.158)*P/A;h(v*1.526,2.17,k,.155,1.184,.157,d,0),h(v*1.461,2.186,k,.079,1.203,.107,l),h(v*1.252,2.798,k,.535,.035,.038,c,35,0,v*.389),h(v*1.34,2.766,k,.044,.154,.04,c,35,0,-v*.33),h(v*1.427,2.71,k,.113,.09,.132,"#58595a",35)}g=w+1.62}h(v*1.389,4.031,i,.082,.071,r,"#ebedf4",0)}for(const v of[-1,1]){const g=i+v*(n===1||n===2?3.56:1.04),w=-v*.673;for(const b of[-.126,.126])m(w+b,2.911,g,.017,.24,c);h(w,2.607,g,.537,.502,.087,"#757776",31),h(w,2.607,g+v*.045,.514,.478,.02,"#252523",31),t(new xe(.473,.437).rotateY(v>0?0:Math.PI),w,2.607,g+v*.057,"#ffffff",43),h(w,2.607,g-v*.047,.36,.226,.018,"#4f5355",37)}for(let v=o+.08;v<a-.25;v+=1.69){h(0,2.926,v,.196,.031,.064,"#999893",35);for(const g of[-1,1])t(new xe(.215,.017).rotateX(Math.PI/2),g*.426,2.961,v,"#999893",35)}for(const v of s)for(const g of[-1,1]){const w=v+g*1.013;h(0,2.923,w,1.402,.139,.123,l),h(0,2.842,w,1.358,.027,.108,c,35),h(0,.87,w,1.31,.024,.316,"#867563",44),h(0,2.669,w,1.048,.236,.093,d);for(const b of[-.386,.386])m(b,2.89,w,.019,.283);t(new xe(.984,.181).rotateY(g>0?0:Math.PI),0,2.673,w+g*.05,"#ffffff",42);for(const b of[-1,1])h(b*1.074,1.909,w,.85,2.08,.067,"#bdb5a8",45),h(b*.662,1.91,w,.043,2.071,.083,c,35),h(b*1.187,2.293,w+g*.052,.117,.146,.039,"#f0ebdc"),h(b*1.187,2.293,w+g*.074,.083,.061,.009,"#218764")}for(const v of[o,a])if(Math.abs(v)>34)h(0,1.932,v,3.11,2.16,.114,l);else{for(const w of[-1,1])h(w*1.047,1.962,v,.997,2.187,.085,l),h(w*.55,1.917,v,.051,2.09,.091,c,35);h(0,2.935,v,1.114,.213,.129,f)}if(n){const v=o-.21;for(const g of[-1,1]){h(g*1.031,2.015,v,.898,3.373,.448,d,40);for(const w of[-1,0,1])h(g*1.49,2.025,v+w*.132,.077,3.349,.057,"#46505b",0)}h(0,.57,v,1.23,.58,.458,f),h(0,3.232,v,1.21,.86,.46,f)}const y=n===1||n===2?[-7.3,-5.95,-5.17,-3.82,-3.04,-1.69,1.69,3.04,3.82,5.17,5.95,7.3]:n===0?[-6.36,-5.01,-1.22,.13,.91,2.26]:[-2.26,-.91,-.13,1.22,5.01,6.36];for(const[v,g]of y.entries()){const w=i+g,b=v%2?-1:1;for(const[z,A]of[[-.757,1.414],[.99,.936]])h(z,1.139,w,A,.16,.41,"#373941"),h(z,1.014,w,A*.62,.303,.205,"#48484c"),h(z,1.581,w-b*.223,A,.765,.068,"#bcbabe",31,-b*.113);for(const[z,A]of[-1.23,-.76,-.29,.755,1.225].entries()){const P=100*n+v*5+z;p(A,1.25,w,.454,.102,.456,"#606073",33),p(A,1.612,w-.174*b,.457,.677,.067,"#747382",33,-b*.113),p(A,1.947,w-.157*b,.326,.263,.119,u,34,-b*.085),h(A,1.955,w-.22*b,.321,.254,.052,u,34),n===1&&v>=6&&v<=9&&h(A,1.748,w-.119*b,.358,.008,.009,"#525263",33),h(A,1.989,w-.252*b,.294,.166,.064,"#bab8b4"),(z===2||z===3)&&n===1&&t(new Hn(.081,.012,7,v===7?32:14),A+(z===2?.18:-.18),1.944,w-.22*b,c,35),(P===140||P%17===2||P%23===1)&&_s((k,M,S,I,D,C)=>{const T=k.attributes.uv;for(let F=0;F<T.count;F++)T.setXY(F,P,k.attributes.position.getY(F));t(k,M,S,I,D,C===15?41:C)},A,1.304,w,b,P,!1,!0)}}}function eh(e,t,o,a,n,s){if(n>=105||t&&t.mode!=="train")return[];const i=[];if(t&&Math.hypot(t.x-o,t.z-a)<68&&i.push(t),n>=60)return i;const r=t?-t.angle*Math.PI/180:0;let l,f,c=1/0,d=1/0;for(const u of e){if(u.mode!=="train"||u===t)continue;const h=u.x-o,p=u.z-a;if(Math.abs(h)>68||Math.abs(p)>68)continue;const m=-u.angle*Math.PI/180,x=Math.max(-Ft/2,Math.min(Ft/2,h*Math.sin(m)+p*Math.cos(m))),y=h-x*Math.sin(m),v=p-x*Math.cos(m);let g=Math.hypot(y,v);g>(t?20:26)||(s&&t&&y*Math.cos(r)-v*Math.sin(r)<0&&(g+=6),g<c?(f=l,d=c,l=u,c=g):g<d&&(f=u,d=g))}return l&&i.push(l),f&&i.length<2&&i.push(f),i}function th(){const e={value:null},t={value:!1};let o,a,n=-1/0;function s(l,f,c,d,u="#e1eff9",h=470){o.font="600 "+d+"px Arial",o.fillStyle=u,o.fillText(l,f,c,h)}function i(l,f,c,d,u){o.fillStyle=u,o.fillRect(l,f,c,d)}function r(l,f,c){if(t.value=!!l,!l)return;if(!o){const y=document.createElement("canvas");y.width=512,y.height=768,o=y.getContext("2d");const v=new Dt(y);v.anisotropy=4,e.value=v}if(c-n<.25&&(a==null?void 0:a.id)===l.id)return;n=c;const d=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),u=l.mode==="train",h=u?oh(l,f):ds(l,f),p=[l.id,l.mode,l.line,l.to,d,h].join("/");if((a==null?void 0:a.key)===p)return;if(a={key:p,id:l.id},u){i(0,0,512,768,"#edf1ee");const y="#192837",v="#087cae";if(i(0,0,512,102,"#f8f8f3"),i(13,10,89,82,"#864388"),s(l.line,32,75,63,"white",60),s(l.to||"—",120,69,55,y,382),i(0,102,512,3,"#a4abb2"),h>=0){const g=Math.min(4,f.stops.length-h);i(55,153,9,83*(g-1),"#864388");for(let w=0;w<g;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),s(f.stops[h+w][2],102,b+15,45,y,396)}}else s(l.to||l.line,35,288,54,y,436);i(0,430,512,82,v),s(h>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),s(d+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const m=l.mode==="tram",x=m?"#45ddba":"#51caff";i(0,0,512,768,"#08151e"),i(8,8,496,45,"#253d4d"),s("LINJA",20,39,23),s(l.id,354,39,23,x,136),s(l.line,18,142,87,x,143),s(l.to||"—",171,120,41,void 0,317),i(16,161,480,2,"#495968"),s(d,20,225,53),s("km/h",114,223,25,"#b5cadc");for(let y=0;y<32;y++)i(209+y*9,193,6,26,y*2.5<d?x:"#294451");if(i(8,264,496,45,"#253d4d"),s("PYSÄKIT",20,295,23),s("ARVIO",399,294,19,x),h>=0){const y=Math.max(0,h-1),v=Math.min(3,f.stops.length-y);i(35,345,5,(v-1)*60,x);for(let g=0;g<v;g++){const w=g+y===h,b=346+60*g;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?x:"#c6d4de",o.fill(),s(f.stops[y+g][2],69,b+11,34,w?x:"#c6d4de",416)}}else s(l.to||"—",24,419,41);i(12,524,488,232,"#060d14"),s(d,39,686,121,"#e7fcff",212),s("km/h",257,679,41,"#a6bdc5"),s(l.line,363,597,49,x,114);for(let y=0;y<48;y++)i(37+y*9,711,6,17,y*1.6667<d?x:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:r}}function ds(e,t){let o=-1,a=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[n,[s,i]]of t.stops.entries()){const r=(e.x-s)**2+(e.z-i)**2;r<a&&(a=r,o=n)}return o}function oh(e,t){var r;if(!((r=t==null?void 0:t.stops)!=null&&r.length)||t.id!==e.id)return-1;const o=t.stops,a=o.findIndex(l=>l[2]==="Lentoasema");if(a<1||o[0][2]!==o.at(-1)[2])return ds(e,t);const n=e.to===o.at(-1)[2];if(!n&&e.to!=="Lentoasema")return ds(e,t);const s=n?a:0,i=o.slice(s,n?void 0:a+1);return s+ds(e,{id:e.id,stops:i})}function ah(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let n=0;n<354816;n++){o[4*n+3]=255;const s=e[2*n]*256+e[2*n+1];o[4*n]=Math.round(255*(s>>10)/63),o[4*n+1]=Math.round(255*(s>>5&31)/31),o[4*n+2]=Math.round(255*(s&31)/31)}const a=new v3(o,88,56,72);return a.format=gc,a.magFilter=a.minFilter=vt,a.needsUpdate=!0,a}function nh(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function a(){if(!o){o=!0;try{const n=await Ee("/"+e+"-irradiance.bin");if(!n.ok)throw Error("Missing coach light volume");const s=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=ah(new Uint8Array(s)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:a}}const ih=`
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
     // Soft bounce under the brow and the chin from the dash.
     result*=daylight?vec3(1.04,.89,.79):vec3(1.29,1.24,1.21);
     result+=albedo*vec3(.094,.133,.188)*(.44+.56*facing)*(1.-openLight);
     result+=vec3(.036,.024,.021)*pow(facing,12.)*openLight;
   }else{
     float edge=pow(max(0.,dot(reflect(-v,normal),vec3(.37,.891,.26))),18.);
     result+=vec3(.079,.091,.111)*(rim*.44+edge)*(.11+openLight+strip);
     if(kind==17.||kind==24.)result+=.19*c;
     if(kind==15. || kind==28.){
       // Soft creases and a broad textile highlight on the jacket.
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
 }`,dr={timber:{value:null},hasTimber:{value:!1}};let Ul=!1;function sh(){Ul||(Ul=!0,new Gs().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=uo,e.anisotropy=4,dr.timber.value=e,dr.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const rh=`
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
      // Three boards, dark rebates and steel heads through the bearers.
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
    // Grit in the painted deck and a polished strip down the aisle.
    float pixels=min(.1,fwidth(p.z)+fwidth(p.x));
    vec2 cell=floor(p.xz*114.);
    float grit=fract(52.982*fract(dot(cell,vec2(.06711,.005837))));
    float wear=hasTimber?texture2D(timber,p.xz*.19).r:.23;
    base*=.85+wear*.59+.37*(grit-.5)*(1.-smoothstep(.004,.032,pixels));
    base*=1.+.21*(1.-smoothstep(.18,.79,q.x));
    float dz=abs(q.y-6.82-1.44*clamp(round((q.y-6.82)/1.44),0.,4.));
    float contact=length(max(vec2(abs(q.x-2.04)-1.145,dz-.17),0.));
    base*=1.-.64*exp(-contact*6.);
    // Deck panel edges run clear of the seats.
    float seam=abs(q.x-.69);
    base*=1.-.41*(1.-smoothstep(.004,.01+pixels,seam));
  }
  return base;
}
`;function lh(e,t,o,a){if(e.x!==void 0){const n=(t-e.x)*Math.sin(a)+(o-e.z)*Math.cos(a);Math.abs(n)<4&&(e.angle=(e.angle+n/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function ch(e,t,o,a){const n=o-e.time,s=t-e.yaw;if(e.time=o,e.yaw=t,!(n>=0&&n<.4)||a>=4)return e.steer=0;if(!n)return e.steer;const i=Math.atan2(Math.sin(s),Math.cos(s)),r=a>1e-4&&Math.abs(i)<.15?.34*Math.tanh(3.9*i/Math.max(n*1.6,a)):0;return e.steer+=(r-e.steer)*-Math.expm1(-n*6)}const Po=new Rr(-19,19,19,-19,.1,70),fh=new jr({side:Ve,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let Vi,ql,Vl;const Ha={deckDepth:{value:null},deckProjection:{value:new Ge},shipCenter:{value:new U}};function dh(e,t,o){Ha.shipCenter.value.copy(o.position);const n=o.rotation.y;if(Vi&&Math.abs(Vl-n)<.009)return;if(!Vi){const i=Oe()?512:1024,r=new Ur(i,i,qr);r.compareFunction=mc,r.minFilter=r.magFilter=vt,Vi=new ho(i,i,{format:on,depthTexture:r}),ql=new be(t,fh),Ha.deckDepth.value=r}Vl=n,Po.position.set(.72,1,.54).applyAxisAngle(Po.up,-n).multiplyScalar(23),Po.position.y+=5,Po.lookAt(0,5,0),Po.updateMatrixWorld(),Ha.deckProjection.value.multiplyMatrices(Po.projectionMatrix,Po.matrixWorldInverse);const s=e.getRenderTarget();try{e.setRenderTarget(Vi),e.render(ql,Po)}finally{e.setRenderTarget(s)}}const Nl=[[.29,.81,1.3],[.53,.61,1.42],[.79,.61,1.47],[1.02,.52,1.51],[1.32,.42,1.56],[1.57,.43,1.58],[1.77,.5,1.59],[2.12,.66,1.6],[2.98,1.15,1.59],[3.43,1.44,1.56],[3.71,1.63,1.5],[3.93,1.91,1.4],[4.02,2.24,1.23],[4.025,2.97,1.23]];function hh(e=!0){const t=[],o=[],a=[],n=e?[-1,-.999,-.975,-.935,-.87,-.76,-.55,-.26,0,.26,.55,.76,.87,.935,.975,.999,1]:[-1,-.94,-.76,0,.76,.94,1];for(const[i,r,l]of e?Nl:Nl.filter((f,c)=>c%2===0||c===13))for(const f of n){const c=Math.abs(f),d=c===1?3.04:r+.24*c*c+Math.pow(c,12)*Math.min(.62,(3-r)*.6),u=t.length/3,h=u-n.length;t.push(f*l,i,-d),o.push(.5+.5*f,(i-.29)/3.735),h>0&&f!==-1&&a.push(h-1,h,u,h-1,u,u-1)}const s=new re;return s.setAttribute("position",new Z(t,3)),s.setAttribute("uv",new Z(o,2)),s.setIndex(a),s.computeVertexNormals(),s}function uh(e){e.scale(.768,.768);const t=e.createLinearGradient(0,0,0,1200);for(const[i,r]of[[0,"#d4d7de"],[.09,"#f6fbff"],[.46,"#edf3fc"],[.54,"#e0e1ec"],[.55,"#894cbe"],[.72,"#753aa7"],[.86,"#5b278c"],[.864,"#363746"],[1,"#191f2c"]])t.addColorStop(i,r);e.fillStyle=t,e.fillRect(0,0,1e3,1200);function o(i,r,l,f=4){const c=new Path2D(i);return e.fillStyle=r,e.fill(c),l&&(e.lineWidth=f,e.strokeStyle=l,e.stroke(c)),c}function a(i,r,l,f,c,d){e.beginPath(),e.roundRect(i,r,l,f,c),e.fillStyle=d,e.fill()}o("M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z","#0b111c","#384250",7);const s=o("M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z","#2d4356","#445363",5);e.save(),e.clip(s),e.globalCompositeOperation="copy",e.fillStyle="rgba(39,57,76,0.706)",e.fillRect(90,180,820,490),e.restore(),a(262,109,476,97,10,"#101a23");for(const i of[278,624])o("M "+i+" 623 l -40 -224 l 8 -1 l 45 226 Z","#0a111c"),a(i-49,307,12,199,5,"#0b1220");e.font="bold 34px Arial",e.textAlign="center",e.fillStyle="#ece7fa",e.fillText("HSL  HRT",500,755),a(345,855,310,302,47,"#202433"),a(368,875,264,224,31,"#080f17");for(const i of[-1,1]){e.save(),e.translate(500,0),e.scale(i,1),o("M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z","#e6ebf0"),o("M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z","#171923","#474557",6);for(const[r,l,f]of[[295,839,32],[386,807,41]])for(const[c,d]of[[1,"#808491"],[.84,"#222433"],[.68,"#c6cdd6"]])e.beginPath(),e.arc(r,l,f*c,0,Math.PI*2),e.fillStyle=d,e.fill();a(281,986,134,25,9,"#101721");for(let r=0;r<4;r++)a(250,1074+r*16,167,6,2,"#111823");e.restore()}}function ph({box:e,part:t,near:o,open:a=!1}){const n="#ebedf4",s="#8147af",i="#202533",r="#193047",l="#a9b0ba",f=Ft/2,c=Ft/4;for(const d of[-1,1]){const u=hh(o);d<0&&u.rotateY(Math.PI),t(u,0,0,d*f,n,8),e(0,.92,d*(f-.47),.46,.32,.76,i),e(0,.94,d*(f-.085),.49,.38,.16,"#424550");for(const h of[-1,1]){const p=new ae(.098,.096,.065,12).rotateX(Math.PI/2);t(p,h*.89,1.415,d*(f-.46),d>0?"#ff2521":"#fff7d4",2),o&&(e(h*1.573,2.66,d*(f-2.58),.046,1.01,.81,r,0,1),e(h*1.566,1.24,d*(f-2.38),.044,.88,1.18,s),e(h*.163,1.08,d*(f-.036),.098,.091,.07,"#ccc9bb"))}}for(let d=0;d<4;d++){let x=function(y,v,g,w,b=0){e(0,y,p,v,g,m,w,0,b)};const u=-f+d*c+(d===0?2.91:.21),h=-f+(d+1)*c-(d===3?2.91:.21),p=(h+u)/2,m=h-u;if(x(.507,2.92,.454,i),a){const y=d===0?[u+4.85,h-2.6]:d===3?[u+2.6,h-4.85]:[p];J5({box:e,part:t,lo:u,hi:h,j:d,doors:y}),x(3.35,3.18,.48,n),x(3.64,3.1,.1,s),x(3.83,2.87,.28,l);for(const v of[-1,1])e(v*1.432,3.846,p,.31,.375,m,n,0,0,0,v*.31)}else{if(x(1.11,3.15,.76,s),x(1.58,3.18,.18,n),x(2.39,3.2,1.44,r,o?5:1),x(3.35,3.18,.48,n),x(3.64,3.1,.1,s),x(3.83,2.87,.28,l),d){const y=u-.21;if(e(0,2.02,y,2.95,3.35,.49,i),o)for(const v of[-.14,0,.14])e(0,2.04,y+v,3.055,3.39,.06,"#46505b")}for(const y of[-1,1]){if(e(y*1.432,3.846,p,.31,.375,m,n,0,0,0,y*.31),!o)continue;const v=d===0?[u+4.85,h-2.6]:d===3?[u+2.6,h-4.85]:[p];for(const g of v){e(y*1.593,1.92,g,.038,2.59,1.62,i);for(const w of[-1,1])e(y*1.615,1.916,g+w*.395,.02,2.51,.755,s),e(y*1.629,2.267,g+w*.395,.014,1.55,.563,r,0,5);e(y*1.608,.64,g,.074,.074,1.56,"#ffd964"),e(y*1.621,3.265,g,.046,.069,1.6,"#98a2aa")}for(let g=u+.23;g<h;g+=1.72)v.some(w=>Math.abs(w-g)<.95)||e(y*1.604,2.39,g,.017,1.44,.125,i);for(const g of[1.73,3.055])e(y*1.6,g,p,.014,.132,m,i);e(y*1.39,4.031,p,.082,.071,m,n)}}for(const y of[-1,1]){const v=p+y*(m*.27);if(e(0,4.058,v,2.38,.22,3.21,"#818995"),!!o){if(e(0,4.2,v,2.26,.17,3.08,"#bdc5cc"),d<2==y<0){for(const g of[-1,1])e(.49*g,4.323,v,.942,.085,2.77,"#99a3b0"),e(.49*g,4.373,v,.748,.018,2.42,"#aeb5bd");e(0,4.3,v+1.32,2.04,.062,.1,i)}else t(new xe(1.9,2.69).rotateX(-Math.PI/2),0,4.295,v,n,4);for(const g of[-1,1])e(g*1.02,4.31,v,.075,.05,2.95,n)}}o&&e(0,3.993,p,1.86,.05,m-.15,"#7a8391")}if(mh(e,t,o),!!o)for(const d of[-f+3.06,-c,0,c,f-3.06]){e(0,.453,d,2.67,.49,3.65,i);for(const u of[-1,1])for(const h of[-1,1])t(new ae(.407,.407,.22,9).rotateZ(Math.PI/2),h*1.28,.414,d+u*1.35,"#363b41")}}function mh(e,t,o){const a="#282c32",n="#8b9094",s="#a44232",i="#42494e";function r(l,f,c,d,u){const h=new U(...f).sub(new U(...l)),p=new le(c,d,h.length());p.applyQuaternion(new xa().setFromUnitVectors(new U(0,0,1),h.normalize())),t(p,...l.map((m,x)=>(m+f[x])/2),u)}for(const l of[-1,1]){const f=.56*l,c=[f,4.411,-7.95],d=[f,5.02,-10.51],u=[.41*l,5.635,-8.25];if(e(f,4.344,-9,.115,.118,2.77,i),r(c,d,.081,.099,s),r(d,u,.056,.067,i),e(u[0],5.657,-8.25,.083,.086,.416,n),!o){e(f,4.13,-9,.12,.32,2.53,a);continue}for(const h of[-7.93,-10.07]){const p=[[.084,0],[.063,.043],[.121,.064],[.053,.091],[.113,.121],[.051,.15],[.107,.187],[.056,.213],[.066,.27]];t(new g3(p.map(([m,x])=>new Qt(m,x)),6),f,4.026,h,"#744235"),e(f,4.035,h,.269,.05,.27,i)}for(const[h,p,m]of[c,d])t(new ae(.098,.098,.159,8).rotateZ(Math.PI/2),h,p,m,n),t(new ae(.051,.051,.041,6).rotateZ(Math.PI/2),h+l*.088,p,m,a);r([f,4.354,-9.6],[.26*l,5.021,-10.51],.037,.044,n),r([.26*l,5.021,-10.51],[.41*l,5.635,-8.25],.03,.032,n)}e(0,4.42,-7.95,1.22,.077,.091,a),e(0,5.02,-10.51,1.2,.073,.072,i),e(0,5.635,-8.25,.95,.072,.077,i);for(const l of[-8.421,-8.079]){e(0,5.724,l,1.716,.072,.067,n),e(0,5.78,l,1.69,.05,.049,a);for(const f of[-1,1])r([f*.831,5.744,l],[f*1.043,5.682,l],.05,.065,n),r([f*1.032,5.69,l],[f*1.174,5.488,l],.048,.053,i)}}function vh(e,t){const o=[],a=[],n=[],s=t?[[.32,.09,.92],[.49,.28,.97],[.79,.35,1],[1.12,.34,1],[1.27,.28,1],[1.6,.245,.994],[2.25,.18,.989],[2.62,.13,.98],[2.94,.085,.967],[3.12,.057,.94]]:[[.32,.08,.92],[.43,.17,.98],[.61,.195,1],[1.2,.17,1],[2.5,.165,.996],[2.94,.15,.994],[3.12,.105,.962]],i=[-1,-.986,-.946,-.886,-.7,-.4,0,.4,.7,.886,.946,.986,1];for(const[l,f,c]of s)for(const d of i){const u=Math.max(0,(Math.abs(d)-.886)/.114),h=f+.14,p=f-h*(1-Math.sqrt(Math.max(0,1-u*u))),m=d*(e/2+.011)*c;o.push(m,l,p),a.push(.5+.499*d,(l-.32)/2.8);const x=o.length/3-1,y=x-i.length;y>0&&d!==-1&&n.push(y-1,y,x,y-1,x,x-1)}const r=new re;return r.setAttribute("position",new Z(o,3)),r.setAttribute("uv",new Z(a,2)),r.setIndex(n),r.computeVertexNormals(),r}const hr=" 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";function Bl(e,t,o){const a=String(o||"").toUpperCase(),n=s=>Math.max(0,hr.indexOf(a[s]||" "));e.setXYZW(t,n(0),n(1),n(2),n(3))}function _2(e,t){const o=t==="tram",a=768,n=896,s=[],i=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function r(k,M,S,I,...D){const C=e.createLinearGradient(k,M,S,I);return D.forEach((T,F)=>C.addColorStop(F/(D.length-1),T)),C}const l=(k,M,...S)=>r(0,k,0,k+M,...S),f=(...k)=>r(0,0,a,0,...k);function c(k,M,S,I,D,C,T,F=1){const _=new Path2D;return _.roundRect(k,M,S,I,D),d(_,C,T,F),_}function d(k,M,S,I=1){return M&&(e.fillStyle=M,e.fill(k)),S&&(e.lineWidth=I,e.strokeStyle=S,e.stroke(k)),k}function u(k,M,S,I){return d(new Path2D(k),M,S,I)}function h(k,M,S,I,D,C=700){e.fillStyle=D,e.font=C+" "+I+"px Arial, sans-serif",e.textAlign="center",e.fillText(k,M,S)}function p(k,M){c(k-4,M-4,8,8,4,"#121c27"),c(k-3,M-3,6,6,3,l(M-3,6,"#d1d6d5","#51606b")),c(k-1.6,M-.7,3.2,1.4,.4,"#29323d")}function m(k,M,S,I){e.save(),e.translate(k,M),e.scale(S,S),e.lineWidth=3.1,e.strokeStyle=I;for(let D=0;D<3;D++)e.beginPath(),e.ellipse(0,0,27,11,D*Math.PI/3,0,Math.PI*2),e.stroke();h("HSL",61,-2,25,I,800),h("HRT",61,22,25,I,800),e.restore()}function x(k,M,S,I){c(k-4,M-4,S+8,I+8,6,"#131924","#677381",1.3);const D=c(k,M,S,I,4,l(M,I,"#ca1120","#ff4644","#dc0716","#990912"));s.push(D);for(let C=k+4;C<k+S-2;C+=6)c(C,M+I*.3,3,I*.32,1,"#ffaf84")}function y(k,M,S,I){const D=e.createRadialGradient(k,M,0,k,M,S);D.addColorStop(0,I?"#91111c":"#5f6361"),D.addColorStop(.54,I?"#bd1421":"#9d9685"),D.addColorStop(.66,I?"#ff4834":"#eec483"),D.addColorStop(.82,I?"#ff1322":"#dd822b"),D.addColorStop(1,I?"#710f1e":"#4a2d21");const C=c(k-S,M-S,2*S,2*S,S,D,"#080f17",3);I&&s.push(C);for(let T=0;T<16;T++){const F=T*Math.PI/8;c(k+S*.75*Math.sin(F)-1.9,M+S*.75*Math.cos(F)-1.9,3.8,3.8,2,I?"#ff9b85":"#f2a14e")}}const v="#111922",g=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=f("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=f("#005d48","#007357","#04785a","#007354","#00553f"),z=l(590,75,"#ffe28a","#ffc239","#e9a426"),A=l(838,19,"#485563","#a2b0b9","#505a60");c(0,0,a,n,0,o?b:w),c(0,0,a,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),c(0,41,a,6,0,v),c(0,47,a,134,0,g),c(72,57,624,116,12,"#080d12","#29323a",2),c(78,64,612,102,5,"#060a0d");for(const k of[38,678])x(k,17,52,10);function P(k){c(355,k,58,22,9,"#101a23","#586572",1.7),c(374,k+1,20,20,10,"#070b13","#75818a"),c(379,k+5,9,9,5,"#29465a"),c(380,k+5,4,4,2,"#b6d2e7")}if(o){u("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",g),u("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",z,"#74541f",2);const k=u("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);i.push(k),e.save(),e.clip(k);for(const M of[86,171,500,585])c(M,421,91,157,24,"#162837","#25394a",5),c(M+7,435,77,126,17,"#192e42");for(const M of[151,602])c(M,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),c(M-8,207,27,13,4,"#15232b");for(let M=0;M<15;M++)c(67,238+M*19,634,1,0,"#67706c55");e.restore(),P(176),x(286,595,196,10);for(const M of[92,676])c(M-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),c(M-38,670,76,122,36,v,"#6e8685",2),y(M,706,29,!0),y(M,763,21,!1),c(M-28,819,56,12,5,"#a62128","#550c11",2);m(353,714,.98,"#f8f6df"),c(176,761,416,92,11,"#176249","#003f36",3),c(180,765,408,85,9,b,"#4d9881",1.5);for(const M of[200,568])p(M,779),p(M,838),c(M+9,790,25,7,3,"#183730");c(302,782,164,92,15,"#123e35","#0a2c25",3),c(315,790,138,84,12,"#142026"),c(324,801,120,59,9,l(801,59,"#455058","#12191e")),c(348,808,72,48,13,"#080f14","#677277",3),c(360,820,48,22,6,"#55626a","#292f32",3),c(0,856,a,9,0,"#e7b847"),c(0,865,a,31,0,l(865,31,"#263638","#101e21"))}else{c(0,171,a,445,0,g),c(0,606,a,52,0,w),c(0,600,a,7,0,"#232e37");const k=c(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);i.push(k),e.save(),e.clip(k);for(const M of[100,221,342,463,584])c(M,390,93,131,18,"#0e1f31","#364354",5),c(M+7,396,80,121,15,"#243a50");for(const M of[180,577])c(M,202,9,180,4,"#465059");for(let M=230;M<470;M+=18)c(83,M,602,1,0,"#7f706355");e.restore(),P(173),x(269,509,230,12),c(106,535,556,58,8,"#080f16","#24313a",2);for(let M=0;M<5;M++){const S=538+M*11;c(114,S,540,6,2,l(S,6,"#5b6870","#26313a","#151f28"))}for(const M of[205,381,558])c(M,536,5,55,1,"#151f27");c(105,620,558,186,8,"#9ca8af","#68747e",2),c(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const M of[129,639])p(M,644),p(M,786),c(M-8,710,16,30,3,"#56616a"),c(M-5,711,10,24,2,"#bec8cd");m(328,683,1.34,"#007fc5"),u("M463 705H492Q508 705 508 689V685",null,"#1488be",6),c(494,661,28,25,8,"#1488be");for(const M of[500,511])c(M,649,5,16,2,"#1488be");for(const M of[62,706])c(M-35,584,70,222,31,"#151c25","#384a53",3),c(M-29,591,58,207,27,"#35111a"),y(M,623,25,!0),y(M,682,22,!1),c(M-21,715,42,18,6,"#b8c5cb","#51565b",2),x(M-22,746,44,37);c(0,809,a,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),c(0,870,a,26,0,l(870,26,"#253341","#111821"));for(const M of[59,709])c(M-34,831,68,16,5,"#b12329","#64141c",2);c(287,742,194,61,7,"#182631"),c(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),c(295,748,18,42,1,"#164f9a"),h("FIN",304,782,9,"#fff");for(const M of[323,339,355,393,409,425])c(M,758,11,22,2,"#5c6872");c(375,768,11,4,1,"#49555f"),c(253,820,262,14,5,A);for(const M of[143,229,539,625])p(M,841)}e.globalCompositeOperation="destination-out";for(const[k,M]of[[i,180],[s,100]]){e.fillStyle="rgba(0,0,0,"+(1-M/255)+")";for(const S of k)e.fill(S)}e.restore()}function gh({bus:e,w:t,end:o,open:a,paint:n,accent:s,box:i,part:r}){const l="#0d131b",f="#24282c",c="#bbc6ca",d=t*.5+.031,u=e?.877:.797,h=[0,.14,.28,.42,.56,.67,.74,u,.911,.956,.982,.996,1],p=h.slice(1).reverse().map(S=>-S).concat(h),m=e?.092:.292,x=e?.25:.476,y=e?.232:.399,v=e?.047:.079,g=S=>y-v*(S-1.31);function w(S,I){const D=Math.max(0,(Math.abs(S)-u)/(1-u)),C=Math.sqrt(Math.max(0,1-D*D));return(I-m*S*S)*C-x*(1-C)}function b(S,I,D=0,C=p){const T=[],F=[],_=[];for(const[E,[V,j,R=1]]of S.entries())for(const[O,B]of C.entries()){T.push(d*B*R,V,-w(B,j)),F.push((C.at(-1)-B)/(C.at(-1)-C[0]),E/(S.length-1));const K=T.length/3-1,ee=K-C.length;O&&E&&_.push(ee-1,K,ee,ee-1,K-1,K)}const L=new re;L.setAttribute("position",new Z(T,3)),L.setAttribute("uv",new Z(F,2)),L.setIndex(_),L.computeVertexNormals(),r(L,0,0,o,I,D)}const z=1.36,A=2.57;if(e)b([[.282,-.04,.93],[.305,.146,.973],[.345,.221,.995],[.405,.248],[.97,.25],[1.108,.239]],n),b([[1.108,.239],[1.149,.264],[1.217,.267],[z,g(z)]],l);else{b([[.242,-.21,.86],[.257,.36,.91],[.293,.49,.931],[.356,.54,.945]],l),b([[.356,.54,.945],[.49,.561,.96],[.58,.563,.97],[.786,.551,.99],[.965,.475]],n),b([[.965,.475],[1.045,.464]],s),b([[1.045,.464],[1.273,.431],[z,g(z)]],l);const S=p.filter(I=>Math.abs(I)<=.74);b([[.532,.55],[.554,.627],[.581,.655],[.758,.646],[.792,.613],[.813,.498]],f,0,S),b([[.567,.657],[.586,.659]],"#40474d",0,S);for(const I of[-1,1])i(I*.887,.671,o-.444,.062,.235,.127,f,.025)}if(a){const S=[],I=[],D=p.filter(T=>Math.abs(T)<=u);for(const[T,F]of D.entries()){const _=F*d,L=-w(F,g(z))+.009,E=e?.17:.4,V=T*5;if(S.push(_,z-.003,L,_,1.403,L+.037,_,1.404,L+.057,_,1.39,E,_,1.16,E),T)for(let j=0;j<4;j++){const R=V-5+j;I.push(R,R+1,R+5,R+1,R+6,R+5)}}const C=new re;C.setAttribute("position",new Z(S,3)),C.setAttribute("uv",new Z(new Float32Array(S.length/3*2),2)),C.setIndex(I),C.computeVertexNormals(),r(C,0,0,o,"#26333e",15)}const P=[[z,g(z)],[A,g(A)]];b(P,"#223849",a?13:1,p.filter(S=>Math.abs(S)<=u));for(const S of[-1,1])b(P,l,0,p.filter(I=>S*I>=u)),i(S*(d-.072),1.955,o+x-.09,.147,1.31,.23,l);b([[A,g(A)],[2.98,g(2.98)]],l,12,p.filter(S=>Math.abs(S)<=u));for(const S of[-1,1])b([[A,g(A)],[2.98,g(2.98)]],l,0,p.filter(I=>S*I>=u));b([[2.98,g(2.98)],[3.026,g(2.98)-.006],[3.101,.075,.989],[3.165,-.056,.961],[3.174,-x,.91]],e?n:"#bac4ca");function k(S,I,D,C,T,F=0,_=0){const L=new Yn(C,_?18:16).rotateY(Math.PI),E=L.attributes.position;for(let V=0;V<E.count;V++){let j=S+E.getX(V),R=E.getY(V);if(_&&V){const O=V<=9||V===19,B=Math.PI*(O?(V-1)%18/8:1+(V-10)/8);j=S-C*Math.cos(B),R=C*Math.sin(B)+(O?_:-_)}E.setXYZ(V,j,I+R,-w(j/d,D))}L.computeVertexNormals(),r(L,0,0,o,T,F)}function M(S,I,D,C=.012,T=0){const F=new U(...S),_=new U(...I).sub(F),L=new ae(C,C,_.length(),6,1,!0);L.applyQuaternion(new xa().setFromUnitVectors(new U(0,1,0),_.clone().normalize())),F.addScaledVector(_,.5),r(L,F.x,F.y,o+F.z,D,T)}for(const S of[-1,1]){const I=S*(e?1.014:.694);if(e)k(I,.709,.265,.133,l,0,.148),k(I,.709,.273,.114,"#edfaff",2,.148),k(I,.709,.281,.092,"#162331",0,.148),k(I,.832,.288,.079,c),k(I,.832,.295,.064,"#344354"),k(I,.832,.302,.048,"#e7f8ff",2),k(I,.594,.288,.061,"#576775"),k(I,.594,.294,.046,"#17212b"),k(I,.46,.297,.022,"#ff9b23",2),M([S*.004,.949,-.262],[S*.686,.949,-.241],c,.019),M([S*.686,.949,-.241],[S*.778,1.01,-.227],c,.019),M([S*1.17,2.77,.106],[S*1.5,2.74,-.182],f,.041),M([S*1.5,2.74,-.182],[S*1.58,2.55,-.234],l,.041),i(S*1.58,2.333,o-.232,.207,.536,.202,l,.084),i(S*1.58,2.326,o-.127,.169,.448,.022,"#64869b",.01,1);else{const F=[.34,.46,.56,.66,.74,.797,.843].map(_=>S*_).sort((_,L)=>_-L);b([[1.074,.47],[1.247,.449]],"#3d4a51",0,F),b([[1.092,.477],[1.223,.459]],"#15212c",0,F);for(const _ of[I,I-S*.177])k(_,1.158,.479,.074,c),k(_,1.158,.49,.057,"#203043"),k(_,1.158,.5,.041,"#e2f5ff",2);M([S*.8,1.16,-.374],[S*.976,1.16,-.309],"#faffff",.018,2),i(S*1.254,2.738,o+.396,.142,.094,.222,s,.043),i(S*1.312,.867,o+.374,.019,.052,.109,"#ff9212",0,2)}const D=e?S*.93:S*.139-.63,C=e?S*.24:S*.104,T=F=>{const _=C+(D-C)*F,L=1.288+F*(e?.548:1.027);return[_,L,-w(_/d,g(L))-.061]};M(T(0),T(.49),f,.018),M(T(.35),T(.69),l,.013),M(T(.69),T(1),l,.013),k(C,1.287,g(1.287)+.058,.031,l)}if(a&&(e?b([[1.004,.26],[1.101,.258]],n,21,[-.88,-.8,-.71,-.64]):b([[.968,.485],[1.043,.475]],s,21,[-.117,0,.117])),e){for(const D of[-1,1])M([D*.842,.353,-.208],[D*.842,1.103,-.211],"#114372",.006),M([D*.842,.353,-.208],[0,.353,-.242],"#004e89",.007),M([D*1.14,1.198,-.206],[0,1.198,-.28],"#293542",.008);i(0,.499,o-.271,.534,.142,.019,l),i(0,.499,o-.284,.508,.113,.012,"#dae3eb"),i(.228,.499,o-.292,.056,.11,.008,"#184899");const S=new xe(.473,.19).rotateY(Math.PI),I=S.attributes.uv;for(let D=0;D<I.count;D++)I.setXY(D,(604+I.getX(D)*227)/2048,.5+(I.getY(D)-.5)*.705);r(S,0,.751,o-.261,n,20)}}function I2(e,t,o,a){return a>0?!1:e?o===0||o===5:t===0?o===0||o===3:t===1?o===1||o===4:o===2}function xh({part:e,box:t,w:o,d:a,z:n,j:s,bus:i,panes:r,step:l}){const f=o/2,c="#18212b",d=i?"#fdba38":"#e6b431",u="#aeb6ba",h=(g,w,b,z,A,P,k,M=15,S=0)=>t(g,w,n+b,z,A,P,k,0,M===15?29:M,S),p=-a*.5,m=a*.5,x=.626;h(0,x-.036,0,o-.08,.072,a-.04,"#333f4d",30);for(const g of[-1,1])h(g*(f-.078),.965,0,.112,.84,a-.09,"#485767"),h(0,.965,g*(m-.078),o-.12,.84,.112,"#374552");h(0,2.733,0,o-.065,.094,a-.05,"#d4d7d2");for(const g of[-1,1]){h(.84*g,2.628,0,.49,.136,a-.16,"#b5bdbe"),h(.59*g,2.625,0,.106,.066,a-.18,"#ffeecd",16);const w=s===0?1.27:0;h(.47*g,2.368,w*.5,.034,.034,a-.28-w,d),h((f-.055)*g,1.306,0,.112,.171,a-.27,"#354554");for(const b of[-1,1])h((f-.077)*g,2.012,b*(m-.12),.162,1.567,.275,c,0)}function y(g,w,b,z,A,P,k,M=!1){const S=new le(z,A,P);S.setIndex(Array.from(S.index.array).filter((I,D)=>D<(M?12:18)||D>=24)),e(S,g,w,n+b,k,29)}function v(g,w,b,z,A,P){const k=i?"#25568a":"#187087",M=i?"#728597":"#6c8387";h(g,P-.05,w,.414,.109,.456,k),h(g,P+.284,w-.225*z,.439,.661,.084,M,15,-.096*z),h(g,P+.292,w-.184*z,.384,.567,.062,k,17,-.096*z),h(g,P+.624,w-.253*z,.419,.087,.114,i?"#264b74":"#944438"),y(g,P+.681,w-.247*z,.279,.033,.055,u),A&&_s((S,I,D,C,T,F)=>{const _=S.attributes.uv;for(let L=0;L<_.count;L++)_.setXY(L,b,S.attributes.position.getY(L));e(S,I,D,C,T,F===15?19:F)},g,P,n+w,z,b,!1,!0)}for(let g=0;g<r;g++){const w=p+.23+(g+.5)*l;for(const b of[-1,1]){if(I2(i,s,g,b)){for(const k of[-1,1])h(-f+.24,1.602,w+k*(l*.5-.109),.041,1.954,.042,d),h(-f+.24,1.472,w+k*(l*.5-.109),.088,.142,.077,"#dc4533");h(-f+.198,2.546,w,.159,.18,l-.03,u),h(-f+.196,2.45,w,.129,.025,l-.14,"#fff4d6",16);continue}if(g===0&&s===0)continue;g%2===0&&(h(.47*b,1.602,w-.21,.037,1.966,.037,d),h(.47*b,2.345,w-.21,.073,.065,.069,c),h(.47*b,1.542,w-.21,.068,.107,.081,"#bd3431"));const A=i&&w>2?1.125:.977,P=A-.977;P>0&&h(b*(f-.51),x+P/2,w,.915,P,l-.003,"#394656");for(let k=0;k<2;k++){const M=w+(k-.5)*l*.5,S=!i&&g%3===2?1:-1,I=A+.097;y(b*(f-.51),A-.18,M,.83,.36,.276,"#253341",!0);const D=s*52+g*8+k*4+(b>0?2:0);for(let C=0;C<2;C++){const T=b*(f-.287-C*.452);v(T,M,D+C,S,((D+C)*37+3)%17<(C?4:9),I)}}}}if(!s){let P=function(M,S,I,D,C){h(M,S-.113,I,.046,.169,.054,b),h(M,S,I,D,C,.052,b,15,-.194),h(M,S+.004,I+.028,D-.03,C-.029,.009,"#46667b",16,-.194),h(M,S,I-.027,D*.58,C*.57,.034,z,15,-.194);for(let T=0;T<5;T++)h(M+.019*(T-2),S+.012,I-.046,.007,.04,.008,b,15,-.194)};const g=i?.614:0,w=p+.91,b="#202932",z="#374552",A="#526372";h(g,.986,w-.29,i?1.18:1.26,.73,1.295,b),h(g,1.98,w+.375,i?1.17:1.26,1.46,.092,z);for(const M of[-1,1])h(g+M*.511,1.958,w+.314,.037,1.458,.038,b),h(g+M*.392,2.117,w+.313,.181,.807,.039,"#26303b"),h(g+M*.394,2.115,w+.286,.15,.775,.014,"#16212a"),h(g+M*.394,1.604,w+.284,.156,.036,.033,A),h(g+M*.222,1.734,w+.177,.066,.515,.152,b),h(g+M*.305,1.499,w+.043,.098,.061,.434,b);h(g,2.446,w+.294,.535,.148,.056,b);for(let M=0;M<5;M++)h(g,2.396+.024*M,w+.259,.482,.007,.022,A);if(h(g,1.587,w+.227,.5,.819,.116,i?"#38516c":"#78363a",17),h(g,2.051,w+.186,.344,.202,.149,b),h(g,2.066,w+.102,.293,.156,.024,i?"#37526a":"#82444a",17),h(0,1.297,p+.153,o-.16,.193,.318,"#24303c"),h(g,1.409,p+.282,i?.727:1.286,.211,.37,b),h(g,1.508,p+.27,i?.78:1.333,.047,.46,z),_s(e,g,1.263,n+w,-1,i?88:17,!0,!0,!i),i){P(g-.333,1.746,p+.411,.209,.183),h(g,1.58,p+.37,.298,.078,.009,"#254559",16,-.24),h(g,1.556,p+.276,.346,.091,.171,"#171f27",15,-.24),e(new Hn(.193,.018,6,24).rotateX(-.83),g,1.585,n+w-.417,c,15);const M=(S,I,D,C,T,F,_,L=27)=>h(g+S,1.585+I*Math.cos(.83)+D*Math.sin(.83),w-.417-I*Math.sin(.83)+D*Math.cos(.83),C,T,F,_,L,-.83);M(0,0,-.116,.074,.072,.191,c,15),M(0,0,0,.389,.036,.035,b),M(0,-.106,0,.051,.172,.028,b),M(0,0,.004,.116,.111,.066,z),M(0,0,.038,.108,.103,.008,b),M(0,.01,.043,.039,.009,.003,"#98a7af");for(const S of[-1,1]){M(S*.099,0,.019,.081,.042,.009,A),M(S*.099,0,.024,.077,.038,.005,c);for(const I of[-.024,0,.024])M(S*.099+I,0,.027,.02,.031,.004,z),M(S*.099+I,.004,.029,.009,.002,.001,"#ccd6dc")}h(g-.246,1.592,w-.453,.144,.012,.014,c)}else{for(const M of[-1,1]){P(M*.381,1.645,p+.237,.292,.179),h(M*.251,1.539,w-.333,.148,.044,.259,b),h(M*.251,1.611,w-.333,.039,.151,.041,A),h(M*.251,1.665,w-.333,.112,.046,.062,b);for(let S=0;S<4;S++)h(M*(.19+.047*S),1.543,p+.389,.029,.026,.026,S===0?"#bc4435":A)}h(0,1.589,p+.317,.378,.111,.008,"#254559",16,-.155),h(0,1.583,p+.242,.419,.142,.133,b,15,-.155)}for(const M of[-1,1])h(g+M*(i?.373:.641),1.494,p+.279,.017,.106,.424,b),h(g+M*(i?.37:.638),1.551,p+.277,.009,.009,.408,A);const k=i?.333:.381;for(const M of i?[-1]:[-1,1]){const S=g+M*k,I=i?1.746:1.645,D=p+(i?.411:.237),C=i?.1045:.146;h(S,I+.089,D+.016,C*2+.008,.012,.069,"#111925",15,-.194);for(let T=0;T<5;T++){const F=S+(T-2)*.028;h(F,I-.077,D+.054,.024,.009,.008,T===0?"#329e89":"#4d5866",15,-.194)}}h(g,1.475,p+.042,i?.751:1.28,.012,.021,A);for(const M of[-1,1]){h(g+M*(i?.299:.493),1.531,p+.162,.123,.012,.141,b);for(let S=0;S<6;S++)h(g+M*(i?.299:.493),1.539,p+.108+S*.019,.108,.006,.007,A)}for(let M=0;M<8;M++)h(g+(M-3.5)*.045,1.516,p+.033,.029,.009,.061,"#101a23")}}function yh(e,t,o,a,n){const s=new Map;function i(h,p,m,x){s.has(h)||s.set(h,[]),s.get(h).push(...p,...m,...x)}const r=Math.PI*2;function l(h,p,m){return[p,h*Math.cos(m),h*Math.sin(m)]}const f=20,c=n?.114:.048,d=n?.132:.143,u=[[.533,-.204,"#242326"],[.533,.006,"#09090a"],[.523,.014,"#19191a"],[.533,.023,"#28282a"],[.533,.049,"#212125"],[.512,.093,"#393839"],[.461,.107,"#29292d"],[.348,.104,"#15161b"],[.315,.093,"#78828c"],[.311,d,"#c4cbd0"],[.283,d-.003,n?"#9aa3ae":"#414954"],[.25,c,"#929ca7"],[.121,c,"#646d77"],[.103,n?.152:.106,n?"#b8c2ca":"#414650"]];for(let h=0;h<f;h++){const p=r*h/f,m=r*(h+1)/f;for(let g=1;g<u.length;g++){const[w,b,z]=u[g-1],[A,P]=u[g],k=l(w,b,p),M=l(w,b,m),S=l(A,P,p),I=l(A,P,m);i(z,k,M,S),i(z,M,I,S)}i("#13151a",l(.533,-.204,m),l(.533,-.204,p),[-.204,0,0]);const[x,y,v]=u.at(-1);if(i(v,l(x,y,p),l(x,y,m),[y,0,0]),h<5||h>=15){const g=l(.6,.026,p),w=l(.6,.026,m),b=l(.519,.025,p),z=l(.519,.025,m);i("#0c1118",g,w,b),i("#0c1118",w,z,b);const A=l(.593,.045,p),P=l(.593,.045,m);i("#43474a",g,w,A),i("#43474a",w,P,A)}}for(let h=0;h<10;h++){const p=r*h/10,m=l(.204,c+.003,p),x=l(.145,c,p+Math.PI/10),y=(v,g,w,b,z)=>{const A=g*Math.cos(z),P=w*Math.sin(z);return[v[0]+b,v[1]+A*Math.cos(p)-P*Math.sin(p),v[2]+A*Math.sin(p)+P*Math.cos(p)]};for(let v=0;v<6;v++){const g=r*v/6,w=r*(v+1)/6,b=y(x,.025,.025,0,g),z=y(x,.025,.025,0,w),A=y(x,.018,.018,.024,g),P=y(x,.018,.018,.024,w);i("#535964",b,z,A),i("#535964",z,P,A),v>0&&v<5&&(i("#222932",y(m,.033,.044,0,0),y(m,.033,.044,0,g),y(m,.033,.044,0,w)),i("#d3d6d4",y(x,.018,.018,.024,0),A,P))}}for(const[h,p]of s){const m=new re;m.setAttribute("position",new Z(p,3)),m.setAttribute("uv",new Se(new Float32Array(2*p.length/3),2)),m.computeVertexNormals(),t<0&&m.rotateY(Math.PI);const x=h==="#0c1118"||h==="#43474a";e(m,t*o,.512,a,h,x?0:14)}}const wh=[[1,4,-2.72,22],[1,4,-2.04,8],[1,2,1.36,34],[1,1,2.67,25],[-1,3,2.7,17],[-1,3,2.03,30]];function bh(e){for(const[t,o,a,n]of wh){let r=function(l,f,c,d,u){const h=l.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,n,0);e(l,f,c,d,u,15)};const s=t*(6.82+o*1.44),i=n%2?"#424855":"#354761";_s(r,a,5.355,s,t,n);for(const l of[-1,1]){const f=a+l*.094;r(new ae(.079,.065,.388,6).rotateX(-t*Math.PI/2),f,5.406,s+t*.187,i),r(new ae(.069,.045,.432,6).rotateX(t*.09),f,5.129,s+t*.37,i),r(new le(.106,.092,.257),f,4.899,s+t*.426,"#25252a")}}}const Re="#e8ebe7",Ot="#b7c3ca",ta="#d1d9d9",yt="#29343a",Ia="#1d2428",Wl="#5d706f",Ni="#244358",Mh="#e44919",z0="#ffedc2";function $l([e,t,o,a]){const n=t-a,s=o-a;return[[-n,e,-o],[n,e,-o],[t,e,-s],[t,e,s],[n,e,o],[-n,e,o],[-t,e,s],[-t,e,-s]]}function zh(e,t,o){const a=[],n=[],s=$l(e),i=$l(t);function r(f,c,d){a.push(...f,...c,...d),n.push(0,0,0,c[1]===t[0]?1:0,1,d[1]===t[0]?1:0)}for(let f=0;f<8;f++){const c=(f+1)%8;r(s[f],i[f],i[c]),r(s[f],i[c],s[c]),o&&r([0,t[0],0],i[c],i[f])}const l=new re;return l.setAttribute("position",new Z(a,3)),l.setAttribute("uv",new Z(n,2)),l.computeVertexNormals(),l}function kh({part:e,box:t,near:o}){const a=[-1,1];function n(i,r){for(let l=0;l<r.length;l++){const[f,c,d]=r[l];e(zh(i,c,l===r.length-1),0,0,0,f,d),i=c}}if(n([-1.5,3.35,14.4,1.8],[["#342c2b",[.12,3.91,16.3,1.68]],[Ia,[.37,4.03,16.55,1.63]],["#aebabc",[.61,4.05,16.68,1.63]],[Ia,[.69,4.25,16.9,1.62]],[Ia,[.99,4.25,16.9,1.62]],[yt,[1.06,4.09,16.73,1.57]],[Re,[1.95,4.09,16.73,1.57]],[Wl,[2,4.08,16.72,1.56]]]),e(new xe(4.2,.7),0,1.51,16.745,Re,9),n([1.98,3.69,12.76,.66],[[Ot,[2.19,3.69,12.76,.66]],[Re,[2.73,3.69,12.76,.66]],[yt,[2.81,3.69,12.76,.66]],[Ni,[4.17,3.69,12.76,.66],10],[yt,[4.26,3.69,12.76,.66]],[Ot,[4.47,3.69,12.76,.66]],[yt,[4.5,4.06,14.28,.91]],[Re,[4.82,4.06,14.28,.91]],[Wl,[4.85,4.05,14.27,.91],29]]),n([4.84,2.38,4.34,.5],[[Ot,[5.2,2.38,4.34,.5]],[Re,[5.82,2.38,4.34,.5]],[Ni,[6.96,2.38,4.34,.5],10],[Ot,[7.22,2.38,4.34,.5]],[Ot,[7.54,3.56,3.42,.85]],[Re,[8.22,3.56,3.42,.85]],[yt,[8.3,3.56,3.42,.85]],[Ni,[9.55,3.81,3.67,.85],1],[yt,[9.63,3.92,3.79,.87]],[Re,[9.89,3.92,3.79,.87]],["#b2bdbd",[9.94,3.87,3.74,.87]]]),t(0,11.44,0,.16,3.1,.16,Re),t(0,11.51,0,3.4,.12,.17,Re),t(0,13.07,0,.18,.21,.18,z0,0,2),!o)return;bh(e);function s(i,r,l,f,c){const d=Math.ceil(f/1.53);for(let u=0;u<=d;u++){const h=f*(u/d-.5);t(i+(c?0:h),r+.54,l+(c?h:0),.059,1.08,.059,ta)}for(const u of[.34,.69,1.08])t(i,r+u,l,c?.068:f,.059,c?f:.068,u===1.08?"#947357":ta)}for(const i of a){s(i*3.93,4.85,0,26.64,!0),s(0,4.85,i*14.12,6.32,!1),s(i*3.93,2,i*13.85,2.4,!0),s(-i*3.93,2,i*13.85,2.4,!0),s(0,2,16.5*i,4.94,!1);for(const r of a){for(const f of[.34,.69,1.08]){const c=f===1.08?"#947357":ta;e(new le(1.12,.059,.068).rotateY(r*i*Math.PI/4),r*3.545,4.85+f,i*13.72,c),e(new le(2.07,.059,.068).rotateY(r*i*Math.PI/4),r*3.2,2+f,i*15.78,c)}t(r*3.13,3.24,i*13.87,.14,2.53,.14,Re),t(r*3.14,3.98,i*13.34,.13,1.36,.14,Ot,0,0,-i*.81),t(r*2.99,4.41,i*13.57,.48,.09,.21,z0,0,2),t(r*2.56,2.08,i*15.71,.66,.16,.53,yt);for(const f of[-.16,.16])e(new ae(.102,.102,.34,8),r*2.56+f,2.33,i*15.71,yt),e(new ae(.14,.14,.05,8),r*2.56+f,2.5,i*15.71,Ia);t(r*2.38,1.13,i*16.76,.29,1.59,.28,Ia,.055),t(r*2.38,1.57,i*16.91,.17,.16,.022,"#eab144");const l=r*5.25;for(const f of[-.54,.54])t(i*3.41,5.08,l+f,.83,.44,.105,Ot),e(new ae(.399,.399,.08,12).rotateX(Math.PI/2),i*3.41,5.58,l+f,yt);e(new ae(.38,.38,1.75,12).rotateX(Math.PI/2),i*3.41,5.58,l,Re),e(new Hn(.298,.077,6,24),r*2.54,5.46,i*14.21,Mh);for(const f of a)t(r*2.54+f*.297,5.46,i*14.21,.161,.1,.161,Re),t(r*2.54,5.46+f*.297,i*14.21,.1,.161,.161,Re)}for(let r=-8;r<=8;r++)t(i*3.7,3.49,r*1.5,r%4===0?.12:.082,1.6,r%4===0?.23:.095,Re);for(let r=-2;r<=2;r++)t(r*1.46,3.48,i*12.77,.145,1.6,.107,Re),t(i*2.39,6.4,r*1.84,.086,1.23,.19,Re),t(r*1.31,8.925,i*3.552,.08,1.33,.071,ta,0,0,i*.197),t(i*3.692,8.925,r*1.24,.071,1.33,.08,ta,0,0,0,-i*.197);t(0,3.17,i*12.84,2.34,2.34,.135,yt),t(0,3.17,i*12.92,2.17,2.26,.072,Ot);for(const r of a)t(.54*r,3.34,i*12.97,.91,1.57,.048,Ni,0,10),t(.22*r,3.03,i*13.02,.051,.48,.063,ta),t(r*1.49,6.41,i*4.34,.13,1.24,.11,Ot);t(0,4.27,i*13,1.37,.11,.08,z0,0,2);for(let r=0;r<5;r++)for(const l of a){const f=i*(6.82+r*1.44),c=2.04*l;t(c,5.07,f,2.29,.43,.34,"#35484c");for(let d=-1;d<=1;d++)t(c,5.32,f+d*.17,2.58,.075,.148,"#b28b60",0,28);t(c,5.58,f-i*.26,2.59,.56,.091,"#916e4a",0,27,-i*.14),t(c,5.867,f-i*.299,2.6,.047,.099,"#b18a62",0,28)}t(i*2.26,10.36,0,1.18,.92,1.97,Re,.09);for(let r=0;r<5;r++)t(i*2.858,10.13+r*.113,0,.056,.064,1.69,yt);for(const r of[-.43,.43])e(new ae(.219,.219,.6,12),i*2.26,11.06,r,yt),e(new ae(.175,.175,.038,12),i*2.26,11.37,r,Ia);t(i*1.53,11.71,0,.15,.25,.16,i<0?"#fa2510":"#16e88b",0,2),t(i*2.97,11,i*1.92,.036,2.2,.036,yt),t(0,10.23,i*2.32,.19,.61,.19,Ot),e(new ae(.42,.47,.3,12),0,10.65,i*2.32,Re),t(0,10.94,i*2.32,2.05,.16,.19,Re)}t(0,6.22,14.09,.064,2.84,.064,ta);for(const i of[!1,!0]){const r=new xe(1.8,1.1,14,4);if(i){const l=r.index.array;for(let f=0;f<l.length;f+=3)[l[f],l[f+1]]=[l[f+1],l[f]];r.computeVertexNormals()}r.translate(.9,0,0).rotateY(-.48),e(r,0,7.02,14.09,Re,11)}}const k0="#c5cdd1",Pt="#8999a1",Bi="#d9dfe1",zn="#34434d",wt="#4c5d69",no="#a9b5b9",Gl="#29343a",Sh="#6b4035",Ah="#c37a45",Ph=new U(0,1,0);function Ch(e,t,o){const a=e/2,n=o/2,s=[];function i(u,h,p){const m=a-h,x=n-h;return[[-m+p,u,-x],[m-p,u,-x],[m,u,-x+p],[m,u,x-p],[m-p,u,x],[-m+p,u,x],[-m,u,x-p],[-m,u,-x+p]]}const r=Math.min(.085,e*.13,o*.13),l=i(0,0,r),f=i(t*.7,0,r),c=i(t,Math.min(t*.32,r*.72),r*.78);for(const[u,h]of[[l,f],[f,c]])for(let p=0;p<8;p++){const m=(p+1)%8;s.push(...u[p],...h[p],...h[m],...u[p],...h[m],...u[m])}for(let u=1;u<7;u++)s.push(...c[0],...c[u+1],...c[u]);const d=new re;return d.setAttribute("position",new Z(s,3)),d.setAttribute("uv",new Se(new Float32Array(2*s.length/3),2)),d.computeVertexNormals(),d}function Th({box:e,part:t,mode:o,w:a,d:n,z:s,j:i}){const r=o==="bus";if(!r&&!(o==="tram"))return;function f(m,x,y,v,g,w,b){e(m,x,s+y,v,g,w,b)}function c(m,x,y,v,g,w=k0){return f(m,3.239,x,y-.05,.054,g-.05,wt),t(Ch(y,v,g),m,3.255,s+x,w),3.255+v}function d(m,x,y,v=wt){const g=new U(x[0]-m[0],x[1]-m[1],x[2]-m[2]),w=new ae(y,y,g.length(),6,1,!0);w.applyQuaternion(new xa().setFromUnitVectors(Ph,g.normalize())),t(w,(m[0]+x[0])/2,(m[1]+x[1])/2,s+(m[2]+x[2])/2,v)}function u(m,x,y,v,g,w){t(new ae(v,v,g,8),m,x,s+y,w)}function h(m){u(-.43,3.246,m,.139,.068,zn),u(-.43,3.303,m,.109,.066,Bi),f(.38,3.253,m,.12,.081,.235,wt),d([.38,3.28,m],[.38,3.57,m+.082],.014,Gl)}function p(m,x,y,v){const g=c(0,m,x,.263,y);t(new xe(v,v*2).rotateX(-Math.PI/2),0,g+.009,s+m,Pt,4);for(const w of[-1,1]){const b=w*(x+v)*.25;f(b,g+.007,m,(x-v)*.37,.017,v*2,wt);for(let z=-4;z<=4;z++)f(b,g+.024,m+z*v*.208,(x-v)*.36,.021,.047,no);f(0,g+.024,m+w*v*.5,.135,.04,.135,Pt)}}if(r){const m=c(0,-.55,1.93,.268,4.52,Bi);for(let y=0;y<4;y++){const v=-2.185+y*1.09;f(0,m+.008,v,1.736,.021,1.055,Pt),f(0,m+.027,v,1.692,.025,1.006,y%2?k0:Bi)}for(const y of[-1,1])f(y*.971,3.388,-.55,.024,.098,4.18,Pt),f(y*.697,m+.054,-.55,.047,.033,4.18,no),f(y*.54,3.264,1.985,.105,.093,.82,zn),f(y*.54,3.312,2.095,.148,.037,.092,no);p(3.77,1.89,2.93,1.18);const x=c(0,-3.78,1.16,.089,1.18,Pt);f(0,x+.019,-3.78,1.017,.043,1.059,Bi),f(0,x+.05,-4.18,.38,.033,.052,wt),h(-5.41);return}for(const m of[-1,1]){f(m*(a/2-.138),3.327,0,.065,.222,n-.8,no),f(m*.872,3.261,0,.087,.082,n-.85,zn),f(m*.872,3.307,0,.042,.034,n-.94,m<0?Ah:Pt);for(const x of[-3,-1,1,3])f(m*.872,3.318,x,.13,.048,.077,Pt)}if(i!==1){const m=i===0?-1:1;p(m*1.33,1.57,2.66,1.02);const x=c(0,-m*2.08,1.51,.224,2.73,no);f(0,x+.013,-m*2.08,1.29,.033,2.47,wt);for(const y of[-1,1]){const v=y*.312;f(v,x+.04,-m*2.08,.585,.035,2.32,k0),f(v,x+.066,-m*1.41,.4,.026,.376,Pt)}i===0?h(-3.64):c(.1,3.544,.93,.108,.65);return}for(const m of[-1,1]){c(0,m*3.077,1.46,.206,1.58);for(const x of[-.54,.54]){const y=.52*m;u(y,3.28,x,.093,.138,Sh),u(y,3.293,x,.115,.045,wt)}f(m*.52,3.396,0,.108,.105,1.47,wt),f(0,3.402,m*.535,1.27,.086,.091,no)}d([-.59,3.51,-.47],[.59,3.51,-.47],.094,wt),d([0,3.51,-.47],[0,4.29,1.278],.089,zn),d([-.392,4.29,1.278],[.392,4.29,1.278],.082,no);for(const m of[-1,1]){const x=m*.325;d([x,3.477,.49],[x,4.29,1.278],.036,wt),d([x,4.29,1.278],[x,5.286,0],.048,zn),d([x,3.49,-.47],[x,3.738,.69],.033,no),d([x,3.49,-.47],[x,3.671,.37],.062,wt),f(x,5.333,0,.087,.14,.338,Pt),f(x,5.416,0,.109,.048,.368,wt)}d([-.343,5.287,0],[.343,5.287,0],.046,wt),d([-.325,4.46,1.056],[.325,5.067,.281],.024,Pt);for(const m of[-.141,.141]){f(0,5.435,m,1.535,.044,.058,no),f(0,5.465,m,1.485,.02,.061,Gl);for(const x of[-1,1])d([x*.753,5.438,m],[x*.908,5.393,m],.03,Pt),d([x*.908,5.393,m],[x*1.007,5.234,m],.025,Pt)}}const kn=new U;function Ct(e,t,o,a,n,s){const i=2*Math.PI*n/4,r=Math.max(s-2*n,0),l=Math.PI/4;kn.copy(t),kn[a]=0,kn.normalize();const f=.5*i/(i+r),c=1-kn.angleTo(e)/l;return Math.sign(kn[o])===1?c*f:r/(i+r)+f+f*(1-c)}class Is extends le{constructor(t=1,o=1,a=1,n=2,s=.1){const i=n*2+1;if(s=Math.min(t/2,o/2,a/2,s),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:t,height:o,depth:a,segments:n,radius:s},i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const l=new U,f=new U,c=new U(t,o,a).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,m=new U,x=.5/i;for(let y=0,v=0;y<d.length;y+=3,v+=2)switch(l.fromArray(d,y),f.copy(l),f.x-=Math.sign(f.x)*x,f.y-=Math.sign(f.y)*x,f.z-=Math.sign(f.z)*x,f.normalize(),d[y+0]=c.x*Math.sign(l.x)+f.x*s,d[y+1]=c.y*Math.sign(l.y)+f.y*s,d[y+2]=c.z*Math.sign(l.z)+f.z*s,u[y+0]=f.x,u[y+1]=f.y,u[y+2]=f.z,Math.floor(y/p)){case 0:m.set(1,0,0),h[v+0]=Ct(m,f,"z","y",s,a),h[v+1]=1-Ct(m,f,"y","z",s,o);break;case 1:m.set(-1,0,0),h[v+0]=1-Ct(m,f,"z","y",s,a),h[v+1]=1-Ct(m,f,"y","z",s,o);break;case 2:m.set(0,1,0),h[v+0]=1-Ct(m,f,"x","z",s,t),h[v+1]=Ct(m,f,"z","x",s,a);break;case 3:m.set(0,-1,0),h[v+0]=1-Ct(m,f,"x","z",s,t),h[v+1]=1-Ct(m,f,"z","x",s,a);break;case 4:m.set(0,0,1),h[v+0]=1-Ct(m,f,"x","y",s,t),h[v+1]=1-Ct(m,f,"y","x",s,o);break;case 5:m.set(0,0,-1),h[v+0]=Ct(m,f,"x","y",s,t),h[v+1]=1-Ct(m,f,"y","x",s,o);break}}static fromJSON(t){return new Is(t.width,t.height,t.depth,t.segments,t.radius)}}const ia={bus:[12.8,2.55,1,"#0074d0","#f4faff"],tram:[28,2.4,3,"#006c50","#fbc038"],train:[Ft,3.2,4,"#7345b9","#e9edfa"],metro:[65,3.15,3,"#fa590b","#ff7620"],ferry:[33.8,8.5,1,"#124067","#f6f7fa"]},Sn="#95a7b6",_e="#101928",Wi="#244059",_h="#dbe6f5",fo=e=>ia[e];function Ih(e,t,o=null){const a=!!o,[n,s,i,r,l]=ia[e],f=[];function c(y,v,g,w,b,z=0){y.index&&(y=y.toNonIndexed()),y.translate(v,g,w);const A=new De(b),P=new Float32Array(y.attributes.position.count*4);for(let k=0;k<P.length;k+=4)P[k]=A.r,P[k+1]=A.g,P[k+2]=A.b,P[k+3]=z;if(z===22){const{uv:k,portrait:M}=y.attributes;for(let S=0;S<k.count;S++){const I=k.getX(S);k.setXY(S,I+.5+M.getX(S),M.getY(S)),P[4*S+3]=22.25+M.getZ(S)}y.deleteAttribute("portrait")}y.setAttribute("coat",new Se(P,4)),a&&(z===6||z===7)&&o.push(y),z===13?o.push(y):f.push(y)}function d(y,v,g,w,b,z,A,P=0,k=0,M=0,S=0){const I=t&&P?new Is(w,b,z,1,P):new le(w,b,z);M&&I.rotateX(M),S&&I.rotateZ(S),c(I,y,v,g,A,k)}const u=e==="bus",h=e==="tram",p=e==="ferry",m=n/i;if(e==="train")ph({box:d,part:c,near:t,open:a});else if(p)kh({part:c,box:d,near:t});else for(let y=0;y<i;y++){const v=(y-(i-1)/2)*m,g=m-(i===1?0:.46),w=s/2,b=(P,k,M,S,I,D=0,C=0)=>d(0,P,v,k,M,S,I,D,C);if(y&&d(0,1.71,v-m/2,s-.22,2.58,.65,"#303742",.12),!t){b(.3,s-.34,.23,g-.57,_e);for(const P of[-1,1]){const k=new ae(.39,.39,s+.015,8).rotateZ(Math.PI/2);c(k,0,.39,v+P*(u?3.86:g*.3),"#1c2026")}b(.65,s,.84,g,r),b(1.165,s,.19,g,l),b(2.07,s,1.62,g,Wi,0,1),b(3.045,s,.33,g,l);for(const P of[-1,1])d(0,3.32,v+P*g*.21,1.53,.32,2.4,"#8997a7");continue}a?b(.418,s-.12,.296,g-.13,_e):b(.59,s-.24,.64,g-.3,_e,.18);const z=Math.round(g/1.49),A=(g-.46)/z;if(a){for(const[P,k,M,S,I,D]of[[.749,s,.89,g,r,.105],[1.268,s+.026,.251,g+.031,_e,.065]]){const C=new Is(k,M,S,1,D),T=C.attributes.normal,F=[];for(let _=0;_<T.count;_+=3)(!(Math.abs(T.getY(_)+T.getY(_+1)+T.getY(_+2))>2.9999)||P<1&&T.getY(_)<0)&&F.push(_,_+1,_+2);C.setIndex(F),c(C,0,P,v,I),C.dispose()}b(2.825,s+.026,.301,g+.031,_e,.068),b(3.017,s,.206,g,r,.07),xh({part:c,box:d,w:s,d:g,z:v,j:y,bus:u,panes:z,step:A})}else b(1.69,s,2.85,g,r,.23),b(2.07,s+.026,1.84,g+.035,_e,.21),b(2.11,s+.048,1.26,g-.44,Wi,.11,t?5:1);if(b(3.05,s-.018,.25,g-.04,l,.12),a)for(const P of[-1,1])d(P*(w-.01),1.1,v,.066,.14,g-.12,l);else b(1.1,s+.046,.14,g-.12,l,.04);b(.38,s+.04,.105,g-.16,Sn),b(3.17,s-.2,.096,g-.41,"#acb6be",.04);for(const P of[-1,1])d(P*(w-.19),3.236,v,.065,.044,g-.72,Sn),u&&c(new xe(g-.38,.72).rotateY(P*Math.PI/2),P*(w+.016),.68,v,r,3);if(!u)if(a)for(const P of[-1,1])d(P*(w-.01),.78,v,.055,.035,g-.12,l);else b(.78,s+.035,.035,g-.12,l);if(u||h)Th({box:d,part:c,mode:e,w:s,d:g,z:v,j:y});else{for(let P=-g/2+2;P<g/2-1;P+=5.5){d(0,3.24,v+P,1.78,.07,2.64,"#566575",.03),d(0,3.35,v+P,1.67,.37,2.52,"#b3c2d0",.13),d(0,3.544,v+P,1.34,.04,1.9,"#354759");for(let k=-.8;k<.87;k+=.17)d(0,3.58,v+P+k,1.3,.04,.05,Sn)}if(e!=="metro"&&y===1){for(const P of[-1,1])d(0,P===1?3.96:4.71,v,.09,.09,2.25,_e,0,0,P*.34);d(0,5.08,v-1.05,1.64,.1,.09,Sn)}}for(let P of[-1,1]){const k=P*(w+.04);for(let M=0;M<z;M++){const S=v-g/2+.23+(M+.5)*A,I=I2(u,y,M,P);if(a){const D=h?l:_e,C=(T,F,_,L,E)=>{const V=new xe(F,L-_).rotateY(P*Math.PI/2);c(V,E,(_+L)*.5,T,Wi,13)};if(I){d(k,.844,S,.1,1.05,A-.04,_e);const T=k+P*.075;for(const _ of[-1,1]){const L=S+_*A*.243,E=A*.474;C(L,E-.058,.555,2.526,T);for(const V of[-1,1])d(T,1.515,L+V*(E/2-.031),.055,2.258,.071,D);d(T,2.587,L,.061,.142,E,D),d(T,.465,L,.061,.188,E,D),d(T+P*.033,1.164,L,.022,.046,E,l),d(T,.377,L,.053,.059,E,"#ffb128",2)}d(T,1.52,S,.05,2.36,.053,_e),d(T,2.663,S,.091,.092,A,_e);for(const _ of[-1,1])d(k,1.526,S+_*(A/2-.016),.135,2.424,.076,_e);const F=new ae(.062,.062,.025,12).rotateZ(Math.PI/2);c(F,T+P*.049,1.295,S+A*.5-.056,"#62e492",2)}else C(S,A,1.36,2.701,k),M===1&&y===0&&P<0&&(d(k+.047,2.426,S,.085,.38,.882,_e),c(new xe(.831,.342).rotateY(-Math.PI/2),k-.003,2.426,S,_e,18)),d(k,2.04,S-A/2,.055,1.51,.086,_e),d(k,1.372,S,.064,.061,A,_e),d(k,2.677,S,.063,.071,A,_e);continue}if(I){d(k,1.52,S,.09,2.4,A-.04,_e);for(let D of[-1,1])d(k+P*.052,1.6,S+D*A*.238,.028,2.02,A*.41,Wi,0,1),d(k+P*.07,1.16,S+D*A*.238,.035,.068,A*.43,l),d(k+P*.07,.374,S+D*A*.238,.035,.07,A*.43,"#ffb32c",0,2)}else d(k,2.07,S-A/2,.055,1.69,.105,_e),d(k,2.64,S,.04,.055,A-.08,M%4?"#fce5b5":"#eaf6ff",0,2),d(k,1.98,S+.24,.055,.86,.036,"#c7a86c")}if(a&&h){d(k,3.073,v,.053,.195,g-.27,"#455058");for(let M=0;M<4;M++)d(k+P*.031,3.016+.039*M,v,.015,.018,g-.31,_e);if(d(k,2.869,v,.05,.192,g-.12,l),y)for(let M=0;M<8;M++)d(P*(w-.072),1.68,v-m/2+(M-3.5)*.051,.109,2.63,.036,"#93979b")}for(const M of[-1,1]){const S=v+M*(g*.5-(u?2.54:1.75)),I=(D,C,T,F)=>c(new ae(D,D,C,24).rotateZ(Math.PI/2),P*(w+T),.512,S,F);if(h){d(k,.602,S,.075,.53,1.96,r,.036),d(k+P*.042,.395,S,.028,.067,1.95,_e),I(.346,.078,-.15,_e);continue}if(a&&u){yh(c,P,w,S,M<0);continue}I(.533,.11,.01,"#09101a"),I(.51,.19,.012,"#171a22"),I(.31,.22,.015,Sn),I(.22,.235,.018,"#445166"),I(.12,.25,.02,_h),d(k,.62,S-M*.89,.06,.085,.18,"#ffad38",0,2)}}}if(!p&&e!=="train")for(const y of[-1,1]){const v=y*n*.5;if(!t){for(const g of[-1,1])d(g*s*.36,.82,v+y*.046,.42,.18,.1,y<0?"#d8fbff":"#ff2528",0,2);continue}if(y>0&&(h||u)){c(vh(s,h),0,0,v,r,h?6:7);continue}(h||u)&&gh({bus:u,w:s,end:v,open:a,paint:r,accent:l,box:d,part:c})}const x=Lt(f);for(const y of f)y.dispose();return x}function vo(e,t,o){const a=document.createElement("canvas");a.width=e,a.height=t;const n=a.getContext("2d");o(n);const s=new Dt(a);return s.wrapS=uo,s.anisotropy=4,{value:s}}function li(e,t,...o){const a=e.createLinearGradient(0,0,0,t);o.forEach((n,s)=>a.addColorStop(s/(o.length-1),n)),e.fillStyle=a}const Lh=vo(1024,256,e=>{li(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),li(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let a=0;a<2;a++){const n=o+39+a*73;[1,4,8].includes(t*2+a)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(n+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(n+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(n,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(n+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(n+12,161,34,6)}}}),L2=vo(1024,256,e=>{li(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,a=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,a,64,178-a),e.fillStyle="#3c4657",e.fillRect(o,a,64,7);for(let n=a+13;n<145;n+=17)for(let s=0;s<4;s++)e.fillStyle=(s+t+n)%7?"#27394f":"#ffcb7e",e.fillRect(o+s*16+3,n,9,12)}}),Fh=vo(2048,128,e=>{li(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),Dh=vo(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),Eh=vo(768,896,e=>_2(e,"bus")),Rh=vo(768,896,e=>_2(e,"tram")),jh=vo(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<hr.length;t++)e.fillText(hr[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),F2=`
 attribute vec4 offsets,grades;
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/${(Ft/4).toFixed(3)};
   vec2 ends=z<0.?values.yx:values.zw;
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/${(Ft/4).toFixed(3)};
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`,ht=new J({uniforms:{daylight:$,...mi,...pe,...Gr,...Wa,waveTime:qe,stern:vo(768,128,e=>{li(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:vo(768,922,uh),busBack:Eh,tramBack:Rh,digits:jh,interior:Lh,skyline:L2,panel:Fh,condenser:Dh},vertexShader:`
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 attribute vec2 hinges;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 ${F2}
 #endif
 uniform float waveTime;
 attribute vec4 coat;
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
 // Rotate the hands and spokes about the pitched steering column.
 // Blend the sleeves back to the fixed elbows.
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
 // Lateral offsets at the five bogie stations. Linearly interpolate
 // along each car, with the centre bogie as the local origin.
 float wheelbase=${(Ft/4).toFixed(3)};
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
 gl_Position=projectionMatrix*viewMatrix*wp;
 }`,fragmentShader:`
 #ifdef DECK
 ${rh}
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
 ${nr}
 #endif
 #endif
 #if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
 #define ROAD_FRONT
 uniform sampler2D frontDisplay;
 #ifdef CABIN
 uniform sampler2D nearbyDisplay;
 varying vec3 restHead;
 flat varying vec2 identity;
 ${nr}
 ${ih}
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
 ${Ks}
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
 void main(){
 vec3 n=normalize(N),v=normalize(V);
 vec3 sun=daylight?normalize(vec3(.72,1.,.54)):normalize(vec3(-.6,.8,-.4));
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
   // Keep the road and rail variants below 16 fragment texture units.
   // Preview materials handle every vehicle, but batches share one mode.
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
   if(local.x>0. && abs(panelUV.x-.365)<.065)panelUV.x=.73-panelUV.x;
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
   // Folded roof seams, wash streaks and accumulated dirt. Filter each
   // pattern independently as it becomes smaller than a screen pixel.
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
   // Parallax between the glass, interior fittings and reflected skyline.
   vec2 st=vec2(atan(r.x,r.z)*.63662,.48+r.y*.54+.12*(h-2.));
   #ifdef GLAZING
   // Keep the synthetic fallback diffuse while the four horizontal
   // faces resolve, or when the adaptive quality floor suspends capture.
   vec3 env=texture2D(skyline,st,3.8*(1.-smoothstep(4.,9.,length(V)))).rgb;
   #else
   vec3 env=texture2D(skyline,st).rgb;
   #endif
   env*=env;
   #ifndef PREVIEW
   vec3 delta=cameraPosition-V-probeEye;
   if(probeWeight>.0&&length(delta)<50.){
     // Approximate parallax against the opposite street frontage.
     vec3 direction=normalize(r+delta*.033);
     float edge=1.-smoothstep(.84,1.,abs(direction.y)/max(.001,max(abs(direction.x),abs(direction.z))));
     vec4 real=textureCube(streetscape,direction);
     #ifdef GLAZING
     // A laminated pane spreads reflected edges over a small solid angle.
     // Sample in the tangent plane so the footprint crosses cube seams.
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
     // The probe clears to transparent black. Bilinear samples at a
     // skyline already contain coverage, so avoid multiplying it twice.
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
     // Reflect the ceiling lamps and luggage shelves in the inner glazing.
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
   // Windscreen frit and a graduated tint under the destination hood.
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
     // The wiped sector has a cleaner film. Keep the fine scattering
     // pattern on the glass as the reflected street moves behind it.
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
   // Resolve window bays on the cheap exterior without individual panes.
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
     // Preserve the base complexion through the transition at the jaw.
     // The neutral values approximate the cheeks on the portrait sheet.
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
     // Group fibres into locks that curl away from the crown. Attenuate
     // each frequency separately as its period drops below two pixels.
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
     // Preserve contrast in the eye sockets through tinted laminated glass.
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
     // Scuffed rubber aisle, warmer reflection below each light strip.
     float x=abs(local.x), groove=abs(fract(local.z*.71)-.5);
     float joint=1.-smoothstep(.0008,.0018+fwidth(groove),groove);
     float wear=1.-smoothstep(.07,.38,x);
     float bar=exp(-19.*abs(x-.59));
     c=c*(.55+.45*wear-.21*joint)+vec3(.034,.031,.027)*bar*fres;
   }
   if(finish==29. || finish==17.){
     // UV derivatives convert each face to metres without another
     // attribute. Keep the 2 mm rolled edges stable at grazing angles.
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
         // Recessed fasteners at the corners of service panels.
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
      // Conform the destination matrix to the curved glass on both cabs.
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
   // Ray-traced visibility is stored in the undeformed carriage frame.
   // Preserve the dynamic solar patch, passengers and emissive fittings.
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
     // Ray to the sun meets the side glazing or the solid roof.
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
     // The long centre lamp produces a line highlight on headrest vinyl
     // and a sharper reflection along the polished metal hand loops.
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
 // Blend distant silhouettes into the same marine haze as the streets.
 float airDistance=length(V.xz);
 float mist=(1.-exp2(-.00042*airDistance))*smoothstep(165.,550.,airDistance);
 vec3 horizon=daylight?vec3(.64,.77,.87):vec3(.122,.196,.321);
 c=mix(c,horizon,mist*(1.-.72*smoothstep(.45,.94,v.y)));
 #endif
 gl_FragColor=vec4(c,1.);
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 }`});function Uh(e){const t=document.createElement("canvas");t.width=512,t.height=96,D2(t.getContext("2d"),e);const o=new Dt(t);return o.colorSpace=wc,o.anisotropy=4,o}function D2(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function qh(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new Dt(e);o.colorSpace=wc;const a=Array.from({length:16},()=>({last:-1}));let n=0;return{texture:o,begin(){n++},index(s){const i=s.mode+" "+s.line+" "+s.to;let r=a.findIndex(l=>l.key===i);if(r<0){let l=n;if(a.forEach((f,c)=>{f.last<l&&(l=f.last,r=c)}),r<0)return-1;a[r].key=i,t.setTransform(.5,0,0,.5,0,48*r),D2(t,s),o.needsUpdate=!0}return a[r].last=n,r}}}function E2(e){for(const t of["offsets","grades"])e.setAttribute(t,new ct(new Float32Array(4096),4))}function Vh(e){const t=new xe(1,1,1,6).rotateX(-Math.PI/2);E2(t);const o=new J({uniforms:{daylight:$},transparent:!0,depthWrite:!1,vertexShader:`
  ${F2}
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
   // The Sm5 body is 3.2 m wide and tapers at both cab ends.
   float rail=step(33.,halfLength);
   float width=1.25+rail*(.35-.26*smoothstep(halfLength-2.,halfLength,abs(z)));
   float ao=1.-smoothstep(.0,1.05,length(max(vec2(x-width+.17,abs(z)-halfLength+.25),vec2(0.))));
   float f=-z-halfLength;
   float beam=smoothstep(-.05,.5,f)*(1.-smoothstep(1.,11.,f))*(1.-smoothstep(.0,.85+max(f,0.)*.36,abs(x-.89)));
   // Elevated rear markers cast only a faint spill beyond the coupler.
   float tail=exp(-length(vec2(x-.95,z-halfLength-.55*rail)*vec2(1.8,1.1)))
              *mix(1.,.24*smoothstep(-.35,.72,z-halfLength),rail);
   if(daylight){
     // Sweep the body footprint along the light vector to meet the road.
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
  }`}),a=new Pe(t,o,1024);return a.frustumCulled=!1,a.count=0,e.add(a),a}function Nh(e,t,o){const a=Vh(e),n=new mo,s=ht.clone();s.uniforms=ht.uniforms,s.defines={PREVIEW:1};const i=ht.clone();i.uniforms=ht.uniforms,i.defines={ARTICULATED:1,ROUTE_SIGN:1};const r=ht.clone();r.uniforms=ht.uniforms,r.defines={ROUTE_SIGN:1};const l=ht.clone();l.uniforms={...ht.uniforms,trainDisplay:{value:null}},l.defines={EMU:1,ROUTE_SIGN:1};const f=ht.clone();f.uniforms={...ht.uniforms,...dr,...Ha},f.defines={DECK:1};const c=new Map,d=new mo,u=th(),h=qh();ht.uniforms.nearbyDisplay={value:h.texture};const p=new Map,m=new Map,x=new Set,y=new Map;let v=!0;const g=new Worker(new URL("/hsl-3d/assets/cabin.worker-C5tl6ZZN.js",import.meta.url),{type:"module"});g.onmessage=({data:{mode:R,parts:O}})=>{const B=new re;for(const[K,{array:ee,itemSize:H}]of Object.entries(O[0]))B.setAttribute(K,new Se(ee,H));y.set(R,B),y.size===4&&(g.terminate(),v=!1)},g.onerror=()=>{g.terminate(),v=!1},g.postMessage("shells");const w=new Set;function b(R=!1){if(w.has(R))return;w.add(R);const O=R?["train"]:["bus","tram"];let B=O.length;const K=new Worker(new URL("/hsl-3d/assets/cabin.worker-C5tl6ZZN.js",import.meta.url),{type:"module"});K.onmessage=({data:{mode:ee,parts:H,layout:he}})=>{const se=H.map(ce=>{const oe=new re;for(const[Ce,{array:Ke,itemSize:at}]of Object.entries(ce))oe.setAttribute(Ce,new Se(Ke,at));return oe});he&&(se[0].userData.layout=he),p.set(ee,se),--B===0&&K.terminate();const me=z(ee,!0,!0);Promise.all([me,me.glazing].map(ce=>t.compileAsync(ce,P,e))).then(()=>x.add(ee)).catch(()=>console.warn("Cabin detail unavailable"))},K.postMessage(O),K.onerror=()=>{K.terminate(),console.warn("Cabin detail unavailable")}}function z(R,O,B=!1){const K=R+O+B;if(!c.has(K)){R==="ferry"&&O&&sh();const ee=B?p.get(R):null,H=new Pe(ee?ee[0]:O&&y.get(R)||Ih(R,O),R==="train"?l:R==="tram"?i:R==="bus"?r:R==="ferry"&&O?f:ht,1024);if(R==="tram"&&H.geometry.setAttribute("hinges",new ct(new Float32Array(2048),2)),R==="ferry"&&H.layers.enable(2),R==="train"&&E2(H.geometry),(R==="tram"||R==="bus"||R==="train")&&H.geometry.setAttribute("lineCode",new ct(new Uint8Array(4096),4)),B){H.geometry.setAttribute("motion",new ct(new Float32Array(4096),4).setUsage(kt)),H.geometry.setAttribute("fleetCode",new ct(new Uint8Array(4096),4));const he=ce=>{const{vertexShader:oe,fragmentShader:Ce,uniforms:Ke,defines:at}=H.material;return new J({vertexShader:oe,fragmentShader:Ce,uniforms:Ke,defines:{...at,[ce]:1}})},se=he("GLAZING");se.transparent=!0,se.depthWrite=!1,se.side=Ve,se.forceSinglePass=!0;const me=new Pe(ee[1],se,1);me.instanceMatrix=H.instanceMatrix;for(const ce of["lineCode","hinges","offsets","grades"]){const oe=H.geometry.attributes[ce];oe&&me.geometry.setAttribute(ce,oe)}if(me.frustumCulled=!1,me.renderOrder=3,me.count=0,e.add(me),H.glazing=me,R==="train"){H.material=he("CARRIAGE");const ce=Y5(H.geometry.userData.layout);H.material.uniforms={...H.material.uniforms,...ce.uniforms,...u.uniforms},H.loadLight=ce.load}else{H.material=he("CABIN");const ce=nh(R);H.material.uniforms={...H.material.uniforms,...ce.uniforms,...u.uniforms},H.loadLight=ce.load}}H.frustumCulled=!1,H.count=0,e.add(H),c.set(K,H)}return c.get(K)}const A=new yc,P=new Rr(-1,1,1,-1,.1,200);A.background=new De("#0d192b");let k,M,S;function I(R){const O=String($.value)+(R==null?void 0:R.id)+" "+(R==null?void 0:R.line)+" "+(R==null?void 0:R.to);if(O===k||(k=O,M&&(S&&(S.material.map=null),M.dispose(),l.uniforms.trainDisplay.value=null,ht.uniforms.frontDisplay.value=null,M=null),A.clear(),!R))return;const B=new be(z(R.mode,!0).geometry,s);A.add(B),R.mode!=="ferry"&&(M=Uh(R),R.mode==="train"?(S||(S=new be(new xe(1.39,.269),Hr({map:M})),S.position.set(0,3.535,-Ft/2+1.44),S.rotation.set(.59,Math.PI,0)),S.material.map=M,A.add(S),l.uniforms.trainDisplay.value=M):ht.uniforms.frontDisplay.value=M);const[K,ee,H]=ia[R.mode],he=K<=34?0:-K/2+10,se=R.mode==="ferry"?4:1.75;P.position.set(-29,se+9,he-22),P.lookAt(0,se,he);const me=(K<=34?K:21)*.87+ee*.76+1,ce=Math.min(660,t.domElement.width),oe=Math.floor(ce*.43),Ce=t.getPixelRatio();P.left=-me/2,P.right=me/2,P.top=me*.215,P.bottom=-P.top,P.updateProjectionMatrix(),t.setViewport(0,0,ce/Ce,oe/Ce),t.render(A,P),o.width=ce,o.height=oe,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-oe,ce,oe,0,0,ce,oe);const Ke=t.getSize(new Qt);t.setViewport(0,0,Ke.x,Ke.y)}const D=[0,0,0,0],C=[0,0,0,0],T=[-2,-1,1,2];function F(R,O){R.geometry.attributes.offsets.setXYZW(R.count,...O),R.geometry.attributes.grades.setXYZW(R.count,...C)}const _=new WeakMap,L=new Bt,E=new Er,V=new Ge,j=(R,O,B,K,ee,H,he=!1,se)=>{var at,ln,x1;se&&E.setFromProjectionMatrix(V.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse)),H<105&&Qc(),(H<500||B||(se==null?void 0:se.position.y)<130)&&b(),(B==null?void 0:B.mode)==="train"&&b(!0);const me=(B==null?void 0:B.mode)==="metro";o.hidden=me,I(me?void 0:B),h.begin();const ce=eh(R,B,K,ee,H,he),oe=se==null?void 0:se.position,Ce=se?Math.tan(se.fov*Math.PI/360)/Math.tan(Math.PI/8):1,Ke=U4(R,O,B,K,ee,H,oe);a.count=0,Ha.shipCenter.value.set(0,-100,0);for(const q of c.values())q.count=0,q.glazing&&(q.glazing.count=0);for(const[q,Xo]of m)qe.value-Xo.last>15&&m.delete(q);for(const q of R){if(q.mode==="metro"||O&&q.mode!==O||H>5800)continue;const Xo=ia[q.mode][0],y1=q.x-((oe==null?void 0:oe.x)??K),w1=q.z-((oe==null?void 0:oe.z)??ee),b1=y1*y1+w1*w1,M1=Math.max(q.mode==="ferry"?8e3:3600,H*2.7);if(b1>M1*M1&&q!==B)continue;const xi=Q(q.x,q.z),ba=Math.sqrt(b1+(((oe==null?void 0:oe.y)??xi+H)-xi-2)**2),z1=q.mode==="train"&&ce.includes(q);if(se&&!z1&&q!==B&&q.mode!=="ferry"&&!Ke.includes(q)&&ba>85&&(L.center.set(q.x,xi+2,q.z),L.radius=Xo*.5+21,!E.intersectsSphere(L)))continue;q.mode==="train"&&ba<145&&!B&&b(!0);const Zf=Math.max(0,ba-Xo*.25)*Ce,Kf=x.has(q.mode)&&(q.mode==="bus"||q.mode==="tram"),i0=z1&&x.has("train")?2:P3(Zf,_.get(q),Kf,q===B);_.set(q,i0);const yi=i0===2,Qf=!v||y.has(q.mode)||q===B,Te=z(q.mode,yi||Qf&&i0>0,yi);yi&&((at=Te.loadLight)==null||at.call(Te));const Yo=-q.angle*Math.PI/180;let Ho=xi,wi=0,bi=0;const Mi=q.railOffsets??D;if(q.mode==="train"){const Qe=Math.sin(Yo),zi=Math.cos(Yo);for(let yo=0;yo<4;yo++){const eo=T[yo]*Ft/4;C[yo]=Q(q.x+eo*Qe+Mi[yo]*zi,q.z+eo*zi-Mi[yo]*Qe)-Ho}}else q.mode==="ferry"?{level:Ho,slope:wi,bank:bi}=Uc(q,qe.value):ba<1050&&({slope:wi,bank:bi,level:Ho}=qc(q,Yo,ia[q.mode][0],Q,Ho));if(d.rotation.set(wi,Yo,bi,"YXZ"),d.position.set(q.x,Ho+.025,q.z),d.updateMatrix(),Te.material===f&&$.value&&(q===B||!B&&ba<125&&Ha.shipCenter.value.y===-100)&&dh(t,Te.geometry,d),Ke.includes(q)?q4(q,Yo,Ho,wi,bi,ia[q.mode][0]):ba<850&&q.mode!=="ferry"&&a.count<1024&&(n.position.set(q.x,Ho+.12,q.z),n.rotation.copy(d.rotation),n.scale.set(12,1,24+ia[q.mode][0]),n.updateMatrix(),q.mode==="train"&&F(a,Mi),a.setMatrixAt(a.count++,n.matrix)),Te.count<1024){if(yi&&q.mode!=="train"){let Qe=m.get(q.id);if(!Qe){let eo=0;for(const Jf of q.id)eo=Math.imul(eo^Jf.charCodeAt(0),16777619);eo=Math.imul(eo^eo>>>16,2246822507);const k1=q.id.split("-").at(-1);Qe={number:/^[0-9]{1,4}$/.test(k1)?k1:"",seed:(eo>>>0)/4294967296,angle:0},m.set(q.id,Qe)}Bl(Te.geometry.attributes.fleetCode,Te.count,Qe.number),Qe.last=qe.value;const zi=q.mode==="bus"?ch(Qe,Yo,qe.value,Math.hypot(q.x-Qe.x,q.z-Qe.z)):0,yo=lh(Qe,q.x,q.z,Yo);Te.geometry.attributes.motion.setXYZW(Te.count,yo,Qe.seed,q===B?-1:h.index(q),zi)}if(q.mode==="tram"&&Te.geometry.attributes.hinges.setXY(Te.count,((ln=q.hinges)==null?void 0:ln[0])||0,((x1=q.hinges)==null?void 0:x1[1])||0),q.mode==="train"&&F(Te,Mi),Te.geometry.attributes.lineCode&&Bl(Te.geometry.attributes.lineCode,Te.count,q.line),q===B&&Te.geometry.attributes.lineCode){const Qe=Te.geometry.attributes.lineCode;Qe.setX(Te.count,Qe.getX(Te.count)+128)}Te.setMatrixAt(Te.count++,d.matrix)}}a.count&&(a.geometry.attributes.offsets.needsUpdate=a.geometry.attributes.grades.needsUpdate=!0,a.instanceMatrix.addUpdateRange(0,a.count*16),a.instanceMatrix.needsUpdate=!0);for(const q of c.values())if(q.count){if(q.glazing){q.glazing.count=q.count;const Xo=q.geometry.attributes.motion;Xo.addUpdateRange(0,q.count*4),Xo.needsUpdate=!0,q.geometry.attributes.fleetCode.needsUpdate=!0}q.geometry.attributes.lineCode&&(q.geometry.attributes.lineCode.needsUpdate=!0),q.geometry.attributes.offsets&&(q.geometry.attributes.offsets.needsUpdate=q.geometry.attributes.grades.needsUpdate=!0),q.geometry.attributes.hinges&&(q.geometry.attributes.hinges.needsUpdate=!0),q.instanceMatrix.addUpdateRange(0,q.count*16),q.instanceMatrix.needsUpdate=!0}};return j.warmCabins=()=>b(),j.instruments=u.update,j.ready=R=>x.has(R),j}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R2=([e,t,o])=>{const a=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(n=>{a.setAttribute(n,String(t[n]))}),o!=null&&o.length&&o.forEach(n=>{const s=R2(n);a.appendChild(s)}),a},Js=(e,t={})=>{const a={...Bh,...t};return R2(["svg",a,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tu=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ou=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const au=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nu=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iu=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],hs=new Map,An=new mo,ru=new De,s1=new le,j2=[];for(let e=0;e<24;e++){const t=s1.attributes.normal,o=.48+.42*t.getY(e)+.19*t.getX(e);j2.push(o,o,o)}s1.setAttribute("color",new Z(j2,3));const lo=new Pe(s1,Hr({vertexColors:!0}),24e3);lo.frustumCulled=!1;lo.count=0;const e0=new re,Ls=new x3(e0,new J({uniforms:{scale:{value:1}},vertexShader:`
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
 }`,transparent:!0,blending:Nr,depthWrite:!1}));Ls.frustumCulled=!1;const us=new Se(new Float32Array(18e3),3);e0.setAttribute("position",us);e0.setDrawRange(0,0);function lu(e){e.add(lo,Ls)}function U2(e,t,o,a){const n=hs.get(e),s=Math.max(0,Math.abs(Fs-((n==null?void 0:n.x)??(t+.5)*1216))-608),i=Math.max(0,Math.abs(ur-((n==null?void 0:n.z)??(o+.5)*1216))-608);if(s*s+i*i<=(pr+100)**2&&(Fs=1/0),!a){hs.delete(e);return}const r=[];for(let l=0;l<a.length;l+=3)r.push([t*1216+a[l],o*1216+a[l+1],a[l+2]/100]);hs.set(e,{batch:r,x:(t+.5)*1216,z:(o+.5)*1216})}let Fs=1/0,ur=1/0,pr=0,Ol=!1;function cu(e,t,o,a,n){Ls.visible=!$.value,Ls.material.uniforms.scale.value=n*11;const s=a<.78?470:o<820?870:1480;if(Math.hypot(e-Fs,t-ur)<85&&s===pr&&Ol===$.value)return;Ol=$.value,Fs=e,ur=t,pr=s;let i=0,r=0,l=0;function f(c,d,u,h,p,m,x,y=0){i>=24e3||(An.position.set(c,l+d,u),An.rotation.y=y,An.scale.set(h,p,m),An.updateMatrix(),lo.setMatrixAt(i,An.matrix),lo.setColorAt(i++,ru.set(x)))}for(const c of hs.values()){if(Math.abs(c.x-e)>s+624||Math.abs(c.z-t)>s+624)continue;const d=c.batch;for(let[u,h,p]of d){const m=(u-e)**2+(h-t)**2;if(m>s*s||r>=6e3)continue;const x=Math.cos(p),y=-Math.sin(p),v=u+x*.92,g=h+y*.92;if(l=Q(u,h),us.setXYZ(r++,v,l+6.99,g),m>660**2)continue;const w=$.value?"#939ca0":"#596175";f(u,3.56,h,.118,7.12,.118,w,p),f(v,7.12,g,.78,.135,.36,$.value?"#555e62":"#947758",p),m<375**2&&(f(u,.37,h,.21,.74,.21,$.value?"#687173":"#404758",p),f(u+x*.33,7.09,h+y*.33,.66,.086,.086,w,p),f(v,7.025,g,.67,.066,.296,$.value?"#c5ced4":"#ffe6b2",p))}}$.value||V4(e,t,us.array,r),e0.setDrawRange(0,r),S0(us,r),lo.count=i,S0(lo.instanceMatrix,i),lo.instanceColor&&S0(lo.instanceColor,i)}function S0(e,t){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0)}const fu=new J({uniforms:{daylight:$},vertexShader:`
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
    ${ye}
    void main(){
      if(altitude<.06)discard;
      vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
      vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
      gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
    }`});function du(e,t,o){if(!o.some(n=>n>.06))return;const a=new be(t.geometry,fu);return a.position.copy(t.position),a.layers.set(2),e.add(a),a}const hu=new xe(2,2),uu=new J({uniforms:{daylight:$},vertexShader:`
    uniform bool daylight;
    varying vec2 crown;
    varying vec3 leaf;
    ${ye}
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
    }`});function pu(e,t){const o=new Pe(hu,uu,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new Bt(new U(0,40,0),880),e.add(o),o}const mu=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],Ds=304,vu=new Set(mu),sa=Array.from({length:4},()=>({source:{value:null},area:new zt(1e6,1e6,0,0)})),gu=Object.fromEntries(sa.map((e,t)=>["roofPage"+t,e.source])),xu={...gu,roofClock:qe,roofArea:{value:sa.map(e=>e.area)}},yu=`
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
}`,Pn=new U;function wu(e,t,o,a){const n=e.position;if(t>740||n.y<12)return[];const s=new Map;for(let i=-4;i<=4;i++)for(let r=-6;r<=6;r++){if(Pn.set(r/6.2,i/4.15,0).unproject(e).sub(n).normalize(),Pn.y>=-.025)continue;const l=(Math.min(n.y*.62,23)-n.y)/Pn.y;if(l>625)continue;const f=Math.floor((n.x+Pn.x*l)/Ds)+"_"+Math.floor((n.z+Pn.z*l)/Ds);vu.has(f)&&s.set(f,(s.get(f)??0)+(1-.009*r*r)/(1+(l/235)**2))}return[...s].map(([i,r])=>[i,r*(a.has(i)?1.35:1)]).sort((i,r)=>r[1]-i[1]).slice(0,o?3:4).map(([i])=>i)}function q2(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const V2=new Map;async function bu(e,t,o){const a=e.controller=new AbortController;e.key=t;let n;try{const s=await Ee("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([a.signal,AbortSignal.timeout(14e3)])});if(!s.ok)throw Error(s.status);if(n=await Go(await s.blob(),{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),await gt(),a.signal.aborted)return;const i=new Nt(n);i.flipY=!1,i.anisotropy=o?4:8,i.needsUpdate=!0;const[r,l]=t.split("_").map(Number);e.area.set(r*Ds,l*Ds,performance.now()*.001,0),e.source.value=i,e.controller=null,n=null}catch(s){a.signal.aborted||(V2.set(t,performance.now()+3e4),q2(e),console.warn("Roof survey unavailable",t,s))}finally{n==null||n.close()}}function Mu(e,t){const o=Oe(),a=wu(e,t,o,new Set(sa.map(r=>r.key))),n=performance.now();for(const r of sa)r.key&&(a.includes(r.key)?r.area.w=0:r.controller||!a.length||r.area.w&&r.area.w+.26<n*.001?q2(r):r.area.w||(r.area.w=n*.001));if(sa.some(r=>r.controller))return;const s=sa.find(r=>!r.key),i=a.find(r=>!sa.some(l=>l.key===r)&&!(V2.get(r)>n));if(s&&i)return bu(s,i,o)}function zu(e,t,o,a,n){function s(d,u,h,p,m,x,y){const v=d-p/2,g=d+p/2,w=u-m/2,b=u+m/2,z=h-x/2,A=h+x/2;for(const P of[v,g])t([P,w,z],[P,w,A],[P,b,A],[P,b,z],y);for(const P of[w,b])t([v,P,z],[g,P,z],[g,P,A],[v,P,A],y);for(const P of[z,A])o(v,g,w,b,P,y)}o(0,e,1.43,8.15,.095,3);for(let d=0;d<60;d++)s((d+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const d of[2.41,4.92,5.23,7.77])s(e*.5,d,.16,e,.095,.096,1);for(let d=0;d<12;d++){const u=3.12+d*6.82;for(const h of[-1,1])s(u+h*.31,4.85,.539,.442,6.56,.74,4);s(u,2.1,.54,1.16,.83,.76,1)}s(.5*e,8.04,.552,e,.22,.93,4);for(const[d,u]of[[7.5,14.4],[67.6,26.8]])s(d,5.24,1.19,u,.22,2.03,4),s(d,5.09,1.2,u-.05,.08,2,6),s(d,5.22,2.23,u,.139,.068,1);for(const[d,u,h,p]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){s((h+p)/2,d+1.01,u,p-h,.059,.063,1),s((h+p)/2,d+.14,u,p-h,.046,.048,1);for(let m=h;m<p;m+=1.46)s(m,d+.52,u,.033,1.04,.045,1)}const i={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},r=1.96,l=33.57,f=-4.15,c=27.8;s(c,l-.084,f-.16,11.86,.098,.128,1),s(c,l+.77,f-.22,11.86,.075,.075,1);for(const[d,u]of[..."PALACE"].entries()){const h=i[u],p=h.flat(),m=c+(2.5-d)*2.02+.76;s(m-.72,l+.44,f-.22,.075,1.15,.075,1);const x=([v,g],w)=>[m-r*v,l+r*g,w],y=Gc(p.flat(),h.length>1?[h[0].length]:[]);for(const v of[f,f-.155]){const g=a(...x(p[0],v),5);for(const w of p.slice(1))a(...x(w,v),5);for(const w of y)n.push(g+w)}for(const v of h)v.forEach((g,w)=>{const b=v[(w+1)%v.length];t(x(g,f),x(b,f),x(b,f-.155),x(g,f-.155),5)})}}const Xl=73,Yl=962.57,ku=1044.04;function Su(){const e=[],t=[],o=[];function a(u,h,p,m){const x=Yl+u;return e.push(743.07+(x-1004.25)*.06035+p,h,x-p*.06035),t.push(u,h,p,m),e.length/3-1}function n(u,h,p,m,x){const y=e.length/3;for(const v of[u,h,p,m])a(...v,x);o.push(y,y+1,y+2,y,y+2,y+3)}const s=ku-Yl,i=s/Xl;function r(u,h,p,m,x,y){n([u,p,x],[u,m,x],[h,m,x],[h,p,x],y)}function l(u,h,p){n([0,u,.09],[s,u,.09],[s,u,h],[0,u,h],p)}for(let u=0;u<6;u++){const h=9.74+u*2.965,p=h-.89,m=h+.89;r(0,s,p,m,.09,0);for(let x=0;x<=Xl;x++){const y=x*i;r(y-.041,y+.041,p,m,.162,1);for(const v of[y-.041,y+.041])n([v,p,.09],[v,m,.09],[v,m,.162],[v,p,.162],1)}for(const x of[p,m])l(x,.27,2),r(0,s,x-.034,x+.034,.273,1);r(0,s,m,u===5?26.59:p+2.965,.27,2)}r(0,s,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const u of[0,s])n([u,8.15,.04],[u,26.59,.04],[u,26.59,.27],[u,8.15,.27],2);zu(s,n,r,a,o);const f=new re;f.setIndex(o),f.setAttribute("position",new Z(e,3)),f.setAttribute("panel",new Z(t,4)),f.computeBoundingBox();const c=new J({uniforms:{daylight:$,...nn,...Xa,...pe,waveTime:qe},side:Ve,vertexShader:`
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
   ${ye}
   ${we}
   ${Zs}
   ${pi}
   float hash(float n){return fract(sin(n*15.361)*1896.73);}
   void main(){
     vec3 eye=cameraPosition-p;
     vec3 v=normalize(eye);
     vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
     vec3 n=normalize(vec3(1.,0.,-.06035));
     float sun=exposureAt(p+n*.1,n,1.)*max(0.,dot(normal,sunVector));
     float bay=st.x/${i.toFixed(7)};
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
   }`}),d=new be(f,c);return d.name="Palace · Eteläranta 10",d.layers.enable(1),d}const Au=`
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
`;function Pu(){const e=[],t=[],o=[],a=[];let n=893;const s=()=>(n=n*16807%2147483647)/2147483647;for(let r=0;r<16;r++)for(let l=0;l<16;l++){const f=(l+s())/16,c=(r+s())/16,d=.061+.055*s(),u=s()*6.283;for(let h=0;h<2;h++){const p=d*(1-h*.114),m=u+h*1.57,x=.106+.051*s(),y=.79+.36*s(),v=e.length/3,g=Math.floor(s()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((g+.5+.48*w)*.25,b),e.push(f,w,c),a.push(p,m,x,y);o.push(v,v+1,v+2,v+2,v+1,v+3)}}const i=new re;return i.setAttribute("position",new Z(e,3)),i.setAttribute("blade",new Z(a,4)),i.setAttribute("uv",new Z(t,2)),i.setIndex(o),i}let Hl,Zl;function Cu(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const a=()=>(o=o*16807%2147483647)/2147483647;for(let s=0;s<4;s++)for(let i=0;i<36;i++){const r=128*s+20+88*a(),l=a()*2-1,f=128*s+Math.min(119,Math.max(9,r-128*s+l*24)),c=5+51*a(),d=1+a()*2;t.fillStyle="rgb("+Math.round(98+a()*157)+",0,0)",t.beginPath(),t.moveTo(r-d,96),t.quadraticCurveTo(r-d+l*8,c+18,f,c),t.quadraticCurveTo(r+d+l*8,c+18,r+d,96),t.fill()}const n=new Dt(e);return n.premultiplyAlpha=!0,n}function Tu(e,t){const{ground:o,grid:a}=e,s=e.compact?6:10,i=s+6;Zl??(Zl=Cu());const r=new J({uniforms:{daylight:$,waveTime:qe,turf:{value:Zl},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:Ve,alphaToCoverage:!0,vertexShader:`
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
   if(green<.039||dist>${s}.){gl_Position=vec4(2.,2.,2.,1.);return;}
   vec4 photo=textureLod(aerial,st,0.);
   float lush=1.-smoothstep(.018,.114,max(photo.r,photo.b)-photo.g);
   float size=(1.-smoothstep(${s*.54},${s}.,dist))*smoothstep(.039,.067,green)*mix(1.,lush,photo.a);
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
  `});Hl??(Hl=Pu());const l=new Pe(Hl,r,i*i);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let f,c;const d=(h,p)=>q3(a,h,p),u=new Ge;return h=>{const p=h.position.x-l.position.x,m=h.position.z-l.position.z;if(p<-s||p>ca+s||m<-s||m>ca+s||Math.abs(h.position.y-d(p,m))>s+3){l.visible=!1;return}const x=Math.floor(p/2),y=Math.floor(m/2);if(x!==f||y!==c){f=x,c=y;let v=0;for(let g=x-i/2;g<x+i/2;g++)for(let w=y-i/2;w<y+i/2;w++){if(g<0||w<0||g>=608||w>=608||(g-x)**2+(w-y)**2>(s/2+2)**2)continue;const b=g*2,z=w*2,A=Math.floor((b+1)*768/ca)+768*Math.floor((z+1)*768/ca);t[A>>3]&1<<(A&7)&&(u.elements[0]=d(b,z),u.elements[1]=d(b+2,z),u.elements[2]=d(b,z+2),u.elements[3]=d(b+2,z+2),u.elements[4]=(g*71+w*937)%1021/1021,u.elements[5]=(g*581+w*43)%1031/1031,u.setPosition(b,0,z),l.setMatrixAt(v++,u))}l.count=v,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}const N2=new Map,r1=new Map,da=32,Ua=1216/da,Kl=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function B2(e,t,o){Ql(N2,e,t),Ql(r1,e,o)}function Ql(e,{key:t,x:o,y:a},n){if(!(n!=null&&n.length)){e.delete(t);return}const s=new Array(Ua*Ua),i=new Map,r=e===r1?9:6,l=o*1216,f=a*1216;function c(u){var y;const h=Math.max(0,Math.floor((Math.min(u.a,u.u)-l-r)/da)),p=Math.min(Ua-1,Math.floor((Math.max(u.a,u.u)-l+r)/da)),m=Math.max(0,Math.floor((Math.min(u.b,u.v)-f-r)/da)),x=Math.min(Ua-1,Math.floor((Math.max(u.b,u.v)-f+r)/da));for(let v=m;v<=x;v++)for(let g=h;g<=p;g++)(s[y=v*Ua+g]??(s[y]=[])).push(u)}function d(u,h,p,m){const x=Kl(u,h);i.has(x)||i.set(x,[]);const y=Math.hypot(p-u,m-h);if(y<.1)return;const v={a:u,b:h,u:p,v:m,length:y,dx:(p-u)/y,dz:(m-h)/y};return i.get(x).push(v),v}for(let u=0;u<n.length;u+=4){const h=n[u]+1216*o,p=n[u+1]+1216*a,m=n[u+2]+1216*o,x=n[u+3]+1216*a,y=d(h,p,m,x);y&&(y.reverse=d(m,x,h,p),y.reverse.reverse=y,c(y))}for(const u of i.values())for(const h of u){let p=.59;for(const m of i.get(Kl(h.u,h.v))||[]){const x=h.dx*m.dx+h.dz*m.dz;x>p&&(p=x,h.next=m)}}e.set(t,{cells:s,left:l,top:f})}const Jl=Array.from({length:4},()=>new Float64Array(2));function ec(e,t,o){for(let a=0;a<24&&t>e.length&&e.next;a++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const $i=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),tc=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function W2(e,t,o,a){const n=e.get(9327+Math.floor(t.x/1216)+"-"+(4742+Math.floor(t.z/1216)));if(!n)return;const s=n.cells[Math.floor((t.x-n.left)/da)+Ua*Math.floor((t.z-n.top)/da)];if(!s)return;const i=t.angle*Math.PI/180,r=Math.sin(i),l=-Math.cos(i);let f=1/0,c,d;for(const g of s){const w=g.dx*r+g.dz*l;if(Math.abs(w)<.64)continue;const b=Math.min(g.length,Math.max(0,(t.x-g.a)*g.dx+(t.z-g.b)*g.dz)),z=g.a+b*g.dx,A=g.b+b*g.dz,P=(t.x-z)**2+(t.z-A)**2;if(P>(a?81:36))continue;const k=o?Math.min(a?26:5,Math.abs((z-o.x)*g.dz-(A-o.z)*g.dx)*(a?6:1.6)):0,M=P+12*(1-Math.abs(w))+k;M>=f||(f=M,c=w>0?g:g.reverse,d=w>0?b:g.length-b)}if(!c)return;const u=c.reverse,h=(g,w=0)=>g+d>=0?ec(c,d+g,Jl[w]):ec(u,c.length-d-g,Jl[w]);if(a){[t.x,t.z]=h(0);const g=Ft/2,w=h(g/2),b=h(-g/2,1),z=$i(w,b),A=P=>{const[k,M]=h(P);return(k-t.x)*Math.cos(z)-(M-t.z)*Math.sin(z)};return t.railOffsets=[A(g),A(g/2),A(-g/2),A(-g)],t.angle=(360-z*180/Math.PI)%360,{x:t.x,z:t.z}}const p=h(14),m=h(14/3,1),x=h(-14/3,2),y=h(-14,3),v=$i(m,x);return t.x=(m[0]+x[0])*.5,t.z=(m[1]+x[1])*.5,t.angle=(360-v*180/Math.PI)%360,t.hinges=[tc($i(p,m),v),tc($i(x,y),v)],{x:t.x,z:t.z}}function _u(e,t){return W2(N2,e,t,!1)}function Iu(e,t){return W2(r1,e,t,!0)}function Lu(e){const t=[],i=d=>459.96-(d-110)*.0476;function r(d,u,h,p,m,x,y,v=0){const g=new xa().setFromEuler(new an(0,.0475,v,"YXZ"));t.push([new Ge().compose(new U(d,u,h),g,new U(p,m,x)),new De(y).convertLinearToSRGB()])}const l=82.5/40;for(let d=0;d<=40;d++){const u=110.35+d*l;if(r(u,34.71,i(u)+.99,.088,1.93,.11,11318711),d===40)break;const h=u+l/2;for(const p of[-1,1])r(h,35.04,i(h)+.99,Math.hypot(l,1.18),.063,.075,11318711,p*Math.atan2(1.18,l));r(u,34.18,i(u)+1.48,.11,.14,1.27,6186345)}for(const d of[34.45,35.65])r(151.6,d,i(151.6)+.99,82.64,.092,.125,11318711);for(const d of[133,169.5]){const u=d===133?43.9:28.6;r(d,34.73,i(d)+8,u,.15,.86,6186345);for(const h of[7.6,8.4]){r(d,35.46,i(d)+h,u,.04,.045,3356995);for(let p=-u/2;p<u/2;p+=2.5)r(d+p,34.8,i(d+p)+h,.044,1.42,.043,6186345)}}for(const[d,u,h,p,m]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){r(d,34.84,u,h+.35,1.11,p+.34,3356995),r(d,35.67,u,h,.92,p,11318711),r(d,36.16,u,h+.09,.07,p+.09,m?3356995:14277071);for(const x of[-1,1]){for(let y=0;y<6;y++)r(d+x*h*.5,35.41+.09*y,u,.046,.048,p-.16,6186345);r(d,36.22,u+x*(p*.5-.08),h,.055,.067,6186345)}if(m){for(let x=0;x<20;x++){const y=(x+.5)*Math.PI/10,v=.82*Math.cos(y),g=.82*Math.sin(y);r(d+v,36.26,u+g,.082,.14,.08,11318711)}for(let x=-6;x<=6;x++)r(d,36.22,u+x*.12,2*Math.sqrt(.62-(x*.12)**2),.034,.058,6186345)}else r(d,36.21,u,h,.052,.044,6186345)}const f=new le;f.setAttribute("part",new Ys(new Uint8Array(f.attributes.position.count).fill(6),1));const c=new Pe(f,e,t.length);return t.forEach(([d,u],h)=>{c.setMatrixAt(h,d),c.setColorAt(h,u)}),c.layers.enable(1),c.computeBoundingSphere(),c}function oa(e,t,o,a,n){const s=new le(t,a-o,n).translate(0,(a+o)/2,0);return s.setAttribute("part",new Ys(new Uint8Array(s.attributes.position.count).fill(e),1)),s}const $2=[Lt([oa(0,1.42,-.07,.06,.92),oa(1,1.32,.06,.21,.82)]),Lt([oa(0,2.1,-.08,.14,1.28),oa(2,1.96,.14,1.02,1.16),oa(3,2,1.02,1.09,1.19)]),Lt([oa(4,.64,-.42,.84,.56),oa(5,.78,.84,.94,.72)])],G2=new J({uniforms:{daylight:$,...pe},vertexShader:`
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
    // Sink below the receiving plane as hardware becomes subpixel.
    world.y-=1.65*smoothstep(430.,750.,length(cameraPosition-anchor));
    p=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
   }`,fragmentShader:`
   uniform bool daylight;
   flat varying vec3 pigment;
   flat varying float kind;
   varying vec3 p;
   varying vec2 st;
   ${ye}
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
   }`});function Fu(){return Lu(G2)}function Du(e,t){const o=new Pe($2[t],G2,e.length),a=new Ge;for(let r=0;r<e.length;r++){const[l,f,c,d,u,h,,p]=e[r],m=Math.cos(d)*p,x=Math.sin(d)*p,y=t===2?0:u*m+h*x,v=t===2?0:h*m-u*x;a.set(m,0,-x,l,y,p,v,f,x,0,m,c,0,0,0,1),o.setMatrixAt(r,a)}o.layers.enable(1),o.computeBoundingSphere();const{center:n,radius:s}=o.boundingSphere,i=new Os;return i.position.copy(n),o.position.copy(n).multiplyScalar(-1),i.addLevel(o,0),i.addLevel(new $o,s+780,.03),i}async function Eu(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const a=await Ee("/roofs/"+e.key+".json",{signal:t.signal});if(!a.ok)throw Error(a.status);const n=await a.json();if(t.signal.aborted)return;for(let s=0;s<$2.length;s++){const i=n.filter(([l,,f,,,,c])=>c===s&&!(e.copper&&l>175&&l<180&&f>457&&f<463));if(!i.length)continue;const r=Du(i,s);e.group.add(r),o.groups.push(r)}Bo()}catch(a){t.signal.aborted||console.warn("Roof details unavailable",a)}}function Ru(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,Bo()}}const O2=new Qt,ju=new J({uniforms:{daylight:$,viewport:{value:O2}},transparent:!0,depthWrite:!1,side:Ve,forceSinglePass:!0,vertexShader:`
 uniform vec2 viewport;
 attribute vec3 startPoint,endPoint;
 attribute vec2 gauge;
 varying float offset,radius,category,visibility;
 void main(){
   vec3 a=(modelViewMatrix*vec4(startPoint,1.)).xyz;
   vec3 b=(modelViewMatrix*vec4(endPoint,1.)).xyz;
   // Clip before dividing by w to prevent spikes behind the eye.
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
 }`});function Uu(e,t){if(!(t!=null&&t.length))return;const o=new Vr;o.setAttribute("position",new Z([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const a=new Xn(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new $e(a,3,0)),o.setAttribute("endPoint",new $e(a,3,3)),o.setAttribute("gauge",new $e(a,2,6)),o.boundingSphere=new Bt(new U(608,55,608),870);const n=new be(o,ju);n.position.set(e.x*1216,0,e.y*1216),n.onBeforeRender=s=>s.getDrawingBufferSize(O2),n.visible=!1,e.group.add(n),e.wires=n}function qu(e,t){const o=[],a=[];function n(d,u,h,p,m){for(const x of[d,u,h,d,h,p])o.push(...x),a.push(m)}function s(d,u,h,p,m){const x=(v,g,w)=>[d+v*m+w*p,u+g,h-v*p+w*m];function y(v,g,w,b,z,A,P,k=0){const M=E=>x(v+(E&1?b:-b)*.5,g+(E&2?z:-z)*.5+(E&4?k:-k)*.5,w+(E&4?A:-A)*.5),S=M(0),I=M(1),D=M(2),C=M(3),T=M(4),F=M(5),_=M(6),L=M(7);n(S,D,C,I,P),n(T,F,L,_,P),n(D,_,L,C,P),n(S,I,F,T,P),n(S,T,_,D,P),n(I,C,L,F,P)}return{pt:x,box:y}}for(const{ux:d,uz:u,stop:h}of e){if(!h)continue;const{x:p,z:m,tail:x}=h,y=Q(p,m),{box:v,pt:g}=s(p,y,m,d,u);for(const w of[-1,1]){const b=w*.762;for(let z=-12;z<x;z+=4){const A=Math.min(z+4,x),P=I=>{const[D,,C]=g(b,0,I);return Q(D,C)-y},k=P(z),M=P(A),S=(k+M)/2;v(b,S+.017,(z+A)/2,.083,.15,A-z,1,M-k),v(b,S+.102,(z+A)/2,.073,.035,A-z,2,M-k)}v(b,.18,2.25,.25,.19,4.14,3),v(b,.33,2.25,.165,.22,4.08,4),v(b,.85,.58,.21,1.08,.29,4),v(b,1.35,1.14,.2,.17,1.43,4),v(b,.874,2.57,.196,.24,2.26,4,-.92),v(b,.86,1.63,.153,.18,1.71,4,.86),v(b,.5,3.8,.26,.23,.49,4);for(const z of[.47,1.15,2.4,3.45,4.04])v(b,.229,z,.34,.23,.149,3),v(b+w*.176,.25,z,.034,.074,.079,2);v(b,1.105,.255,.47,.48,.29,1),v(b,1.105,.114,.52,.52,.15,3),v(b,1.1,.022,.49,.49,.044,0)}for(const w of[.55,1.67,3.84])v(0,w>2?.48:1.32,w,1.53,.174,.159,4);v(0,1.082,.524,2.3,.345,.216,4),v(0,1.107,.388,.79,.292,.061,3),v(0,1.107,.348,.68,.193,.038,5);for(const w of[-1,1])v(w*.24,1.107,.321,.13,.194,.022,6)}const i=Math.atan2(4.55,83.01),{box:r}=s(92.72,0,167.45,Math.sin(i),Math.cos(i));r(-41.56,ts-.095,18.64,83.16,.22,37.36,7),r(-73.6,6.86,.26,19.1,7.66,.52,8),r(-64,6.86,18.74,.35,7.66,37.45,8),r(-32.08,6.86,37.12,64.16,7.66,.44,8),r(-32.08,4.02,32.26,64.12,.66,9.3,9),r(-32,10.36,.04,64,.58,.39,3),r(-.085,10.36,18.66,.32,.58,37.32,3);for(let d=0;d<5;d++){const u=d===0?.032:-12.54-(d-1)*15.96;r(u,10.15,18.54,.8,.68,37.05,7);for(const h of[1.05,13.54,26.03,36.4])r(u,6.95,h,.56,6.99,.64,7),r(u,4.86,h,.62,1.25,.7,3),r(u,5.46,h,.625,.102,.706,4),r(u,9.71,h,.87,.49,.94,7)}for(let d=0;d<8;d++){const u=-4.63-d*8;for(let h=0;h<6;h++){const p=3.12+h*6.04;r(u,10.28,p,.37,.28,3.66,3),r(u,10.108,p,.28,.09,3.55,10)}}for(let d=0;d<6;d++)r(-32,9.85,1.14+6.04*d,64,.31,.22,3);const l=new re;l.setAttribute("position",new Z(o,3)),l.setAttribute("finish",new Ys(a,1));const f=new J({uniforms:{daylight:$,grain:t,...pe},side:Ve,vertexShader:`
    attribute float finish;
    flat varying float kind;
    varying vec3 p;
    void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
    uniform bool daylight;
    uniform sampler2D grain;
    flat varying float kind;
    varying vec3 p;
    ${ye}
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
    }`}),c=new be(l,f);return c.name="Central station track ends",c.layers.enable(1),c}let Cn;const X2={value:null},Y2={value:!1};let oc=!1;function Vu(e,t,o){Bn(),!(oc||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(oc=!0,Oo("/ravintola.jpg",!0,a=>{X2.value=a,Y2.value=!0}))}function Nu(){if(Cn)return Cn;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return Cn=new Dt(e),Cn.anisotropy=4,Cn}function Bu(e,t,o){e.concourse=o.map(({attributes:n,center:s,radius:i},r)=>{const l=r===1,f=new re;for(const[u,{array:h,itemSize:p}]of Object.entries(n))f.setAttribute(u,new Se(h,p));f.boundingSphere=new Bt(new U().fromArray(s),i);const c=new J({uniforms:{daylight:$,...pe,hands:z5,minerals:v2,...nn,granitePhoto:X2,graniteReady:Y2,signs:{value:Nu()}},transparent:l,depthWrite:!l,vertexShader:`
 varying vec2 plate;attribute vec4 pigment;varying vec4 tint;varying vec3 N,P;
 void main(){plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${ye}
 ${pi}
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
     // Colour from a single museum image. Sample inside the stone faces
     // so adjacent courses can change scale without baking duplicate seams.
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
     // Extend the wooden panel and stiles below the photo crop.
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
     // Curved opaline panes set in a patinated cage. Latitude and
     // longitude derive from the uninterrupted sphere normal.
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
     // Octagonal lights in the oak doors, with a narrow polished brass lip.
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
       // Blend stone grain across all three planes of the carving.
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
   // Project the distant hall behind the glazing and reflect the plaza in front.
   vec2 slope=vec2(dot(view.xz,vec2(N.z,-N.x)),view.y)/max(.21,dot(view,N));
   float tangent=dot(P.xz,vec2(N.z,-N.x));
   // Intersect the refracted sight line with the hall, floor or ceiling.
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
 ${l?"c+=horizonColor(normalize(eye))*.24+pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),42.)*.52;":""}
 gl_FragColor=vec4(airlight(eye,c),${l?".43":"1."});}`}),d=new be(f,c);return r===2&&(e.entrance=d),l||(d.layers.enable(1),d.onBeforeRender=r===2?Vu:Bn),e.group.add(d),d});const a=qu(t,e.ground.material.uniforms.grain);a.geometry.computeBoundingSphere(),e.trackEnds=a,e.group.add(a),e.concourse.push(a),Xd(e,Q)}const ac=[2558.06,2825.84],Wu=Math.atan2(.0609,.99814),$u=`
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
#endif`;function Gu(){const e=[],t=[];function o(i,r,l,f,c){for(const d of[i,r,l,i,l,f])e.push(...d),t.push(c)}const a=[[-2.45,1.58,-1,0]];for(let i=0;i<=32;i++){const r=Math.PI*(1-i/32);a.push([2.45*Math.cos(r),6.04+2.45*Math.sin(r),Math.cos(r),Math.sin(r)])}a.push([2.45,1.58,1,0]);for(let i=1;i<a.length;i++){const r=(c,d,u)=>{const[h,p,m,x]=a[c];return[h+m*d,p+x*d,u]},l=i-1,f=i;o(r(l,0,6.8),r(f,0,6.8),r(f,0,19.18),r(l,0,19.18),0);for(const[c,d]of[[6.8,-1],[19.18,1]]){const u=c+d*.27;o(r(l,0,c),r(f,0,c),r(f,0,u),r(l,0,u),1),o(r(l,0,u),r(f,0,u),r(f,.47,u),r(l,.47,u),i%2===0?2:1),o(r(l,.47,u),r(f,.47,u),r(f,.47,c-d*.08),r(l,.47,c-d*.08),1)}}const n=new re;n.setAttribute("position",new Z(e,3)),n.setAttribute("tone",new Z(t,1));const s=new be(n,new J({uniforms:{daylight:$,...pe},side:Ve,vertexShader:`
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
    ${ye}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      float deep=min(1.,abs(local.z-13.)/6.);
      vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
      if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
      c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`}));return s.position.set(ac[0],0,ac[1]),s.rotation.y=-Wu,s.layers.enable(1),s.layers.enable(2),s}const nc=[2622.58,2941.96],Ou=Math.atan2(.475,.88),Xu=`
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
 // Oculi, recessed arched nave lights, and the south entrance.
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
#endif`;function Yu(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function Hu(){const e=[];function n(c,d,u,h,p,m=0){const x=c.index?c.toNonIndexed():c;x.translate(d,u,h);const y=x.attributes.position.count,v=new Float32Array(y*4),g=new De(p).convertLinearToSRGB();for(let w=0;w<y;w++)v.set([g.r,g.g,g.b,m],4*w);x.setAttribute("finish",new Se(v,4)),e.push(x)}function s(c,d,u,h,p,m=0,x=32){n(new ae(d,c,h-u,x),0,(h+u)/2,0,p,m)}for(const[c,d,u,h]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])n(new le(d,u,d-.08),-.04,c,.1,h);for(let c=0;c<4;c++){const d=c*Math.PI/2,u=(p,m)=>[Math.sin(d)*p-.04,m,Math.cos(d)*p+.1],h=new Hn(1.33,.11,6,40).rotateY(d);n(h,...u(6.095,39.85),13945534);for(const p of[0,Math.PI/2])n(new le(2.36,.071,.056).rotateZ(p).rotateY(d),...u(6.155,39.85),3425863)}s(1.69,1.56,52.74,53.01,5537916),s(1.69,1.69,53.01,53.15,3425863),s(1.06,1.06,53.13,53.49,5537916),s(.89,.89,53.49,54.53,7509144,1,16),s(1.05,1.05,54.53,54.68,3425863),s(1.08,.24,54.68,55.18,5537916),s(.122,.061,55.16,56.12,3425863);for(let c=0;c<16;c++){const d=c*Math.PI/8;for(const[u,h,p,m]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])n(new ae(m,m,p,6),u*Math.sin(d),h+p/2,u*Math.cos(d),3425863)}for(const c of[53.53,54.04])n(new Hn(1.55,.026,5,32).rotateX(Math.PI/2),0,c,0,3425863);const i=new $o;i.position.set(nc[0],0,nc[1]),i.rotation.y=-Ou;const r={value:0},l=new be(Lt(e),new J({uniforms:{daylight:$,...pe,lamp:r},vertexShader:`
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
    ${ye}
    void main(){
      vec3 n=normalize(N), eye=cameraPosition-p;
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
      if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`}));l.layers.enable(1),l.layers.enable(2),i.add(l);const f=new be(new xe(1,1),new J({uniforms:{lamp:r,daylight:$},depthWrite:!1,transparent:!0,blending:Nr,vertexShader:`varying vec2 v;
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
    }`}));return f.position.y=54,f.layers.enable(2),i.add(f),l.onBeforeRender=()=>{r.value=Yu(qe.value)?1:0},i.release=()=>{for(const c of i.children)c.geometry.dispose(),c.material.dispose();i.removeFromParent()},i}const ic=1/(.883**2+.469**2),aa=10266285,Co=13949146,Tn=3621709,sc=9868431;function Zu(){const e=[];function t(n,s,i,r,l,f,c,d=0,u=0,h=0){const p=new xa().setFromEuler(new an(0,-Math.atan2(.469,.883)-d,u,"YXZ")),m=new Ge().compose(new U(-1357+(.883*n-.469*i)*ic,s,2730+(.469*n+.883*i)*ic),p,new U(r,l,f));e.push({mat:m,color:c,emit:h})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let n=1;n<o.length;n++){let p=function(x,y,v,g,w,b,z,A=0,P=0){t(s+(l-s)*x-Math.sin(d)*v,y,i+(f-i)*x+Math.cos(d)*v,g,w,b,z,d,A,P)};const[s,i,r]=o[n-1],[l,f,c]=o[n],d=Math.atan2(f-i,l-s),u=Math.hypot(l-s,f-i),h=Math.round(u/1.56);p(.5,11.67,.04,u,.33,.41,Tn),p(.5,11.91,.16,u,.14,.21,Co);const m=Math.atan2(c-r,u);p(.5,(r+c)/2-.32,.1,Math.hypot(u,c-r),.57,.3,aa,m),p(.5,(r+c)/2-.63,.18,Math.hypot(u,c-r),.058,.09,Co,m,1);for(let x=0;x<h;x++){const y=x/h,v=r+(c-r)*y;p(y,(v+11.62)/2,.035,.063,v-11.62,.145,Tn),x%4===0&&p(y,(v+11.7)/2,.158,.104,v-11.7,.22,aa)}if(n===1||n===4)for(const x of[.18,.55,.88])p(x,6.45,-3,.82,10.48,1.08,sc),p(x,11.18,-3,1.38,.96,2.1,Tn),p(x,3.06,-3,1.09,1.12,1.37,sc),p(x,3.72,-3,.93,.27,1.16,15181359)}const a=(n,s,i,r,l,f,c=.18,d=0)=>t(10.415+n,s,-64.64+.00234*n-c,i,r,l,f,.00234,0,d);for(let n=-9;n<=9;n++)a(n*1.55,11.3,.085,16.35,.18,n%3===0?aa:Tn,.088),n%3===0&&a(n*1.55,15.28,.14,8.48,.36,Co,.24);for(const n of[6.65,10.8,15.2,19.49])a(0,n,29.88,.124,.23,aa,.12);a(0,11.38,29.94,1.15,.42,7424050,.24);for(let n=-95;n<=95;n++)a(n*.155,11.38,.129,1.12,.055,n%3?11500626:11633755,.474);a(0,10.84,29.92,.057,.086,Co,.49,1),a(0,19.6,30.2,.23,.44,Co,.16);for(const n of[-9.3,-3.1,3.1,9.3]){a(n,6.23,4.76,.64,1.26,Tn,.72),a(n,5.92,4.54,.08,.23,Co,1.2,1),a(n,6.22,4.4,.54,.05,9887476,1.37,2);for(const s of[-1,1])a(n+s*2.25,4.48,.14,3.08,1.25,aa,.72),a(n+s*.045,4.48,.075,2.92,.122,aa,.33),a(n+s*1.12,3.34,2.19,.24,.135,aa,.33),a(n+s*1.12,4.44,2.19,.078,.135,Co,.33),a(n+s*.17,4.4,.046,.64,.077,Co,.44)}return e}function Ku(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new Dt(e);return o.anisotropy=4,o}function Qu(e=Ku()){const t=Zu(),o=new le;o.setAttribute("emit",new ct(Float32Array.from(t,s=>s.emit),1));const a=new J({uniforms:{daylight:$,signMap:{value:e},...pe},vertexShader:`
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
    ${ye}
    ${we}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
      if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`});a.addEventListener("dispose",()=>e.dispose());const n=new Pe(o,a,t.length);return t.forEach(({mat:s,color:i},r)=>{n.setMatrixAt(r,s),n.setColorAt(r,new De(i).convertLinearToSRGB())}),n.computeBoundingSphere(),n.layers.enable(1),n.layers.enable(2),n}const Ju=`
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
 // Measure bay spacing along the real plane, including the diagonal wings.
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
`;function ep(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new Vr,o=new Xn(e,8);t.setAttribute("aperture",new $e(o,4,0)),t.setAttribute("radiance",new $e(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new Z([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const a=new xo().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=a.expandByScalar(16).getBoundingSphere(new Bt);const n={value:1},s=new J({uniforms:{height:n,daylight:$},transparent:!0,depthWrite:!1,blending:Nr,vertexShader:`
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
      // Diffuse return at the reveal plus a broader, energy-normalised
      // lobe for subpixel apertures. Fade to zero before the quad edge.
      vec2 sigma=.48+.48*footprint;
      vec2 outside=max(vec2(0.),p-halfPane)/sigma;
      vec2 area=halfPane/(halfPane+sigma);
      float halo=.37*area.x*area.y*exp(-dot(outside,outside));
      float coverage=(frame+.32*top)*overlap.x*overlap.y;
      gl_FragColor=vec4(emission,coverage+halo);
    }`}),i=new be(t,s);i.name="Night windows",i.layers.enable(2),i.renderOrder=-3;const r=new zt;return i.onBeforeRender=l=>{n.value=l.getCurrentViewport(r).w},i}function tp(e){if(e.nightWindows&&(e.nightWindows.visible=!$.value),$.value||e.nightJob)return;const t=e.nightJob=new AbortController;Ee("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let a=new Float32Array(o);if(e.key==="9327-4742"&&(a=Rc(a,0)),!a.length)return;const n=ep(a);n.visible=!$.value,e.nightWindows=n,e.group.add(n)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function op(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function ap(e){const t=[],o=[],a=[],n=[],s=e(219.56,399.54),i=new le,r=new ae(.5,.5,1,12),l=.05786,f=l+Math.PI/4,c=new U,d=new U,u=new an;let h=l;function p(v,g,w,b,z,A,P,k,M=0){const S=Math.cos(h),I=Math.sin(h),D=219.56+g*S+b*I,C=399.54+b*S-g*I;u.set(M,h,0,"YXZ");for(const T of v.index.array)c.fromBufferAttribute(v.attributes.position,T),c.set(c.x*z,c.y*A,c.z*P).applyEuler(u),d.fromBufferAttribute(v.attributes.normal,T).applyEuler(u),t.push(c.x+D,c.y+s+w,c.z+C),o.push(d.x,d.y,d.z),a.push(v.attributes.uv.getX(T),v.attributes.uv.getY(T)),n.push(k)}const m=(...v)=>p(i,...v),x=5.98-s;m(0,x-.073,0,7.92,.055,7.92,2);for(let v=0;v<4;v++){h=l+Math.PI/2*v,m(0,x-.147,3.951,8,.296,.113,0),m(0,x-.017,3.955,8,.032,.144,1),m(3.84,(x-.61)/2,3.84,.186,x+.39,.186,0),m(3.85,.106,3.85,.254,.49,.254,1),p(r,3.663,x/2-.13,3.755,.119,x+.23,.119,1);for(const g of[.26,1.58,2.77])m(3.715,g,3.76,.241,.038,.15,0);m(0,x-.23,.094,7.83,.21,.174,0);for(let g=1;g<=5;g++)m(g*.657,x-.102,1.968,.039,.096,3.91,0);m(0,x-.264,2.855,4.35,.055,.046,1)}for(let v=0;v<4;v++){h=l+v*Math.PI/2;for(const g of[-1.724,1.724])m(g,x-.182,2.855,.018,.162,.018,0);m(0,x-.296,2.855,4.35,.014,.025,0)}h=f,m(0,1.228,0,2.648,2.45,2.19,3),m(0,.026,0,2.55,.305,2.14,0),m(0,2.487,0,2.75,.102,2.28,1),m(0,2.56,0,2.77,.061,2.31,0);for(const[v,g,w,b,z]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const A=new xe,P=A.attributes.uv;for(let k=0;k<4;k++){const M=P.getY(k),S=P.getX(k);P.setXY(k,(304+S*641)/1200,1-(w+(b-w)*M)/900)}p(A,0,(v+g)/2,z,2.612,g-v,1,v===.126?4:5)}for(const v of[-1.322,1.322]){for(const g of[-1.086,1.108])m(v,1.317,g,.041,2.49,.044,1);for(let g=0;g<9;g++)m(v,1.29,-.953+g*.225,.019,2.27,.015,0)}for(const v of[-.429,.429])m(v,1.44,1.135,.045,.65,.051,0),m(v,.99,1.146,.025,.225,.039,1);for(const v of[.111,1.765,2.54])m(0,v,1.132,2.686,.032,.048,1);m(0,1.107,1.238,2.776,.046,.33,1),m(0,1.082,1.365,2.778,.028,.049,0);for(const v of[-.707,.707])m(v,2.588,1.186,1.41,.066,.094,1),m(v,2.574,1.209,1.31,.048,.077,6);for(const v of[-1.1,1.1])m(v,2.727,1.12,.041,.225,.041,1);p(r,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),m(0,1.141,-1.099,1.054,2.19,.047,0),m(0,1.141,-1.13,.97,2.128,.035,3);for(let v=0;v<13;v++)m(.07,1.59+v*.029,-1.156,.516,.019,.036,0);for(const v of[-1.06,0,1.06])m(1.369,2.734,v,.035,.15,.043,0);h=l,p(r,3.172,.414,3.657,.549,1.063,.549,1),p(r,3.172,.943,3.657,.561,.078,.561,0),p(r,3.172,.984,3.657,.432,.017,.432,7);const y=new re;for(const[v,g,w]of[["position",t,3],["normal",o,3],["uv",a,2],["kind",n,1]])y.setAttribute(v,new Z(g,w));return y}function np(e){const t={value:null},o={value:!1},a=new J({uniforms:{daylight:$,...pe,grain:e,picture:t,ready:o},vertexShader:`
    attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
    void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
   varying float id;varying vec3 world,n;varying vec2 st;
   uniform bool daylight,ready;
   uniform sampler2D picture,grain;
   ${we}
   ${ye}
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
   }`}),n=new be(ap(Q),a);n.layers.enable(1);let s;return n.updatePhoto=()=>{s??(s=Oo("/rautatieaseman-grilli.jpg",!0,i=>{t.value=i,o.value=!0}))},n.release=()=>{s==null||s.dispose(),n.geometry.dispose(),a.dispose()},n}const ip=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function sp(e={value:null}){const t=[],o=[],a=[];for(const[r,l,f,c,d]of ip){let m=function(v,g,w,b,z){const A=t.length/3;for(const[P,k,M,S=0,I=0]of[v,g,w,b])t.push(r+P*h-M*p,k,l+P*p+M*h),o.push(S,I,z,P);a.push(A,A+1,A+2,A,A+2,A+3)},x=function(v,g,w,b,z,A){m([v,w,z,0,0],[g,w,z,1,0],[g,b,z,1,1],[v,b,z,0,1],A)},y=function(v,g,w,b,z,A=1,P=.162){x(v,g,w,b,z,A);for(const k of[v,g])m([k,w,P],[k,b,P],[k,b,z],[k,w,z],A);for(const k of[w,b])m([v,k,P],[g,k,P],[g,k,z],[v,k,z],A);P>.19&&x(v,g,w,b,P,A)};const u=Math.hypot(c-l,f-r),h=(f-r)/u,p=(c-l)/u;y(0,u,1.66,19.09,.166,0,-.08);for(const[v,g,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])y(0,u,v,g,w,b);for(let v=0;v<u-.52;v+=.57)y(v,v+.15,17.92,18.82,.38,1,.313);if(d.length>1){const v=r<850?.194:u-.194;y(v-.062,v+.062,2.51,17.92,.47,5,.329);for(let g=3;g<17.5;g+=2.38)y(v-.087,v+.087,g,g+.056,.494,2,.294)}for(const v of d){const g=v/16,w=d.length===1,b=v===39||v===239;for(const[z,A]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const P=z===11.03;if(z===6.51&&w)continue;const k=b&&z===6.51?7.53:z;x(g-.65,g+.65,k,A,.192,3);for(const M of[-1,1]){const S=g+M*.705;y(S-.075,S+.075,k-.06,A+.085,.315),P&&y(S-.055,S+.055,k-.44,k-.08,.37)}if(y(g-.65,g+.65,A,A+.083,.315),y(g-.809,g+.809,k-.137,k,.391),P&&(y(g-.903,g+.903,A+.12,A+.25,.421),y(g-.969,g+.969,A+.25,A+.34,.501),b||w))for(const M of[-1,1]){const S=g+M*.99;m([S,A+.32,.42],[g,A+.89,.42],[g,A+1.02,.42],[S,A+.45,.42],1)}}if(w||b){const z=w?1.27:.723,A=w?6.97:4.99;x(g-z,g+z,2.1,A,.293,4);for(const P of[-1,1]){const k=g+P*.124;y(k-.028,k+.028,3.54,3.91,.37,8,.296);const M=g+P*(z+.15);y(M-.135,M+.135,2.17,A+.16,.48),y(M-.21,M+.21,A-.13,A+.18,.567)}if(y(g-z-.43,g+z+.43,A+.18,A+.41,.62),w){for(const P of[-1,1]){const k=g+P*1.52;y(k-.116,k+.116,2.33,6.83,2.488,2,2.256),y(k-.178,k+.178,2.2,3.012,2.55,1,2.19)}for(const P of[-1,1]){const k=g+P*1.859;m([k,7.165,2.74],[k,7.165,.24],[k,8.295,.24],[k,7.747,1.49],5)}y(g-1.83,g+1.83,6.83,7.17,2.74,5,.24),m([g-1.88,7.17,2.74],[g+1.88,7.17,2.74],[g+1.88,8.295,.24],[g-1.88,8.295,.24],5),y(g-.051,g+.051,18.9,27.34,0,1,-.101);for(let P=0;P<24;P++){const k=(M,S)=>[g+M*.143,24.93+S*2.15,0,M/24,S];m(k(P,0),k(P+1,0),k(P+1,1),k(P,1),6)}}}else x(g-.532,g+.532,3.065,3.84,.236,7),y(g-.61,g+.61,3.84,3.93,.273)}}const n=new re;n.setIndex(a),n.setAttribute("position",new Z(t,3)),n.setAttribute("panel",new Z(o,4));const s=new J({uniforms:{grain:e,daylight:$,...Xa,...pe,waveTime:qe},side:Ve,vertexShader:`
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
  ${ye}
  ${Zs}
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
  }`}),i=new be(n,s);return i.layers.enable(1),i.name="Pohjoisesplanadi 7",i}function rp(){const e=[],t=[],o=[.232,.208,.164],a=[.115,.123,.114],n=[.66,.47,.29],s=[.67,.656,.62],i=[.87,.843,.757],r=[1,.872,.679];function l(u,h,p,m,x,y,v,g=0,w=[0,0,0,0]){const[b,z]=es((u+h)/2,(x+y)/2),A=h-u,P=m-p,k=y-x,M=new Ge().set(Vo*A,0,qo*k,b,0,P,0,(p+m)/2,-qo*A,0,Vo*k,z,0,0,0,1);(g===5?t:e).push({matrix:M,color:v,kind:g,region:w})}const f=[.34,.372,.338],c=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,f);for(let u=0;u<15;u++){const h=.24+u*2.777;if(l(h-.097,h+.097,10.72,31.12,.202,.443,o),l(h-.052,h+.052,10.72,31.12,.438,.46,f),u!==14)for(let p=0;p<5;p++){const m=11.42+p*4.038;l(h+.114,h+2.665,m,m+2.91,.222,.278,c),l(h+.21,h+2.569,m+.111,m+2.806,.276,.29,a,6),l(h+.108,h+2.67,m-.066,m+.04,.242,.447,f),l(h+.108,h+2.67,m-.095,m-.058,.425,.456,o),l(h+.108,h+2.67,m+2.911,m+2.946,.22,.33,o)}}for(const[u,h]of[[0,25.44],[30.9,40.09]])l(u,h,4.98,10.72,-6.45,-6.32,i);l(25.44,30.9,9.12,10.72,-6.45,-6.32,i),l(25.4,31,5.1,9.42,-12.1,-11.99,n),l(25.4,31,9.15,9.34,-12,-6.34,i),l(25.4,31,5.08,6.35,-12,-6.4,s,4);for(const u of[25.39,30.81]){l(u,u+.12,5.08,9.18,-12,-6.35,i);for(let h=0;h<5;h++)l(u-.04,u+.16,6.1,9.16,-7.2-h,-7.14-h,n)}for(let u=0;u<6;u++)l(25.5,30.81,6.42+u*.38,6.76+u*.38,-11.95,-11.72,i,2,[0,96+u%4*128,1800,124]),l(25.47,30.82,6.36+u*.38,6.42+u*.38,-12,-11.69,n),l(26.02,30.2,9.11,9.16,-6.71-u*.86,-6.63-u*.86,r,1);for(const u of[0,39.96])l(u,u+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,s,4),l(.05,16.98,5.02,6.92,-3.18,.09,s),l(16.95,40.03,5.05,6.35,-3.19,.03,s,4),l(0,40.08,9.93,10.04,-6.42,.2,i),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,a);for(let u=1;u<30;u++)l(u*1.345,u*1.345+.009,10.06,10.64,.225,.238,a);l(19,37,10.051,10.641,.24,.253,i,3,[0,0,2048,88]);function d(u,h,p,m,x=!1){l(u,h,p,9.91,m-.025,m,i,5);for(const y of[u,h])l(y-.046,y+.046,p-.04,9.97,m-.09,m+.062,o);for(const y of[p+.06,9.84,...x?[8.76]:[]])l(u,h,y-.044,y+.044,m-.06,m+.055,a);if(x){const y=(u+h)/2;l(y-.038,y+.038,p,8.76,m-.077,m+.068,o);for(const v of[y-.142,y+.142]){l(v-.018,v+.018,6.91,7.77,m+.115,m+.148,[.801,.648,.391]);for(const g of[7.03,7.65])l(v-.016,v+.016,g,g+.03,m+.02,m+.14,o)}l(u+.07,h-.07,8.94,9.43,m+.017,m+.033,i,2,[0,850,1024,160])}}for(let u=0;u<6;u++)d(.17+u*2.78,.17+(u+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let u=0;u<8;u++)d(17.06+u*2.85,17.06+(u+1)*2.85,6.098,-3.14,u===3||u===4);for(const u of[22.47,33.47])l(u-.31,u+.31,5.12,9.96,-.73,-.125,s),l(u-.32,u+.32,5.11,6.46,-.75,-.1,a),l(u-.32,u+.32,9.74,9.96,-.75,-.1,o);for(let u=0;u<4;u++)for(let h=0;h<24;h++){const p=.86+h*1.66,m=-.67-u*1.56;l(p-.17,p+.17,9.857,9.94,m-.17,m+.17,a),l(p-.115,p+.115,9.848,9.861,m-.115,m+.115,r,1)}for(let u=0;u<22;u++){if(u>=14&&u<=16)continue;const h=.25+u*1.8,p=-5.85+u%3*.07;l(h,h+.045,6.16,9.14,-6.28,p+.04,n);for(let m=0;m<7;m++){const x=6.25+m*.407;l(h,h+1.79,x,x+.044,-6.29,p+.04,n),l(h+.05,h+1.78,x+.045,x+.406,-6.26,p,i,2,[(u*3+m)%4*512,96+128*((u+m)%4),505,124])}l(h,h+1.79,9.13,9.2,-6.3,p+.1,n)}for(let u=0;u<11;u++){const h=u<6?.61+u*2.78:17.65+(u-6)*2.84+(u>=9?5.7:0),p=u<6?-.43:-3.7,m=u<6?6.96:6.23;l(h,h+1.85,m,m+.52,p-.91,p,n);for(let x=0;x<3;x++){const y=m+.52+x*.32,v=p-x*.305;l(h-.035,h+1.89,y,y+.04,v-.33,v+.04,i);for(let g=0;g<6;g++){const w=h+.047+g*.303,b=.165+.035*((g+x+u)%3),z=(u*7+x*3+g*5)%16;l(w,w+b,y+.04,y+.285+b*.3,v-.115,v-.044,i,2,[z*128+2,642,124,188])}}}return{solids:e,glass:t}}const lp=`
 attribute float kind;
 attribute vec4 crop;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 void main(){
  p=(instanceMatrix*vec4(position,1.)).xyz;
  if(kind==4.&&p.y>6.){
    // Use the same sloping plane across the full width of every slab.
    // The aisle rises slightly toward the rear to clear the terrain.
    float depth=dot(p.xz-vec2(234.87806,727.2268),vec2(.04933181,.99878245));
    p.y=6.404-.016*(p.x-251.88)+.089*clamp(-depth/3.15,0.,1.);
  }
  n=normalize(mat3(instanceMatrix)*normal);
  base=instanceColor;
  st=(crop.xy+vec2(uv.x,1.-uv.y)*crop.zw)/vec2(2048.,1024.);
  k=kind;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,cp=`
 uniform bool daylight,ready;
 uniform sampler2D grain,ink;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 ${ye}
 ${we}
 ${pi}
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
    // Trace an inward ray to the ceiling grid or a back partition.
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
 }`;function fp(e,t){const o=new $o;e.add(o);const a={value:!1},n={value:null},{solids:s,glass:i}=rp();for(const r of[s,i]){const l=new le;l.setAttribute("kind",new ct(Float32Array.from(r,d=>d.kind),1)),l.setAttribute("crop",new ct(new Float32Array(r.flatMap(d=>d.region)),4));const f=new J({vertexShader:lp,fragmentShader:cp,uniforms:{...pe,...nn,daylight:$,grain:t??{value:null},ink:n,ready:a},transparent:r===i,depthWrite:r!==i}),c=new Pe(l,f,r.length);r.forEach(({matrix:d,color:u},h)=>{c.setMatrixAt(h,d),c.setColorAt(h,new De(...u))}),c.name=r===i?"Bookstore glass":"Kirjatalo",r===i?c.renderOrder=-1:c.layers.enable(1),o.add(c)}return Kn(o,[Uo(...es(20,.29),qo,Vo,39.2,11.42,30.52,.62),Uo(...es(8.5,.041),qo,Vo,16.7,6.93,9.91),Uo(...es(28.46,-3.14),qo,Vo,22.8,6.18,9.91)]),typeof document<"u"&&(n.value=Oo("/kirjatalo.webp",!1,()=>{a.value=!0})),()=>{var r;Kn(o,null),o.removeFromParent();for(const l of o.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(r=n.value)==null||r.dispose()}}const dp="9326-4741-15-18652-9482";function hp(e){const t=[],o=[.855,.837,.781],a=[.632,.624,.595],n=[.295,.285,.255],s=[.52,.535,.516];function i(d,u,h,p,m,x,y){t.push({x:(d+u)/32,y:-(h+p)/32,z:(m+x)/2,w:(u-d)/16,h:(p-h)/16,d:x-m,color:y})}i(1,774,9,287,-.045,.027,[.856,.815,.709]),i(1,774,7.8,9.3,.01,.16,s),i(1,774,286,287,.012,.12,a);for(const[d,u,h]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){i(d,u,9,58,.028,.111,a);for(const[p,m]of[287,242,197,151,106].map((x,y)=>[x,y])){i(d,u,p-3,p,0,1.63,a),i(d,u,p-18,p-2,1.5,1.61,o),i(d,u,p-18.7,p-18,1.47,1.65,s),i(d,u,p-3.7,p-3,1.615,1.643,n);for(const x of[d,u-1.6])i(x,x+1.6,p-18,p-3,.02,1.51,o),i(x-.25,x+1.85,p-18.7,p-18,0,1.55,s);for(let x=d+14;x<u-2;x+=14)i(x,x+.29,p-18,p-4,1.609,1.621,a);if(i(h-12,h+12,p-46,p-3,.04,1.53,o),i(h+11,h+12.6,p-45,p,1.5,1.665,s),Math.sin(m*37+u)>.26){i(u-14,u-3,p-19,p-14,1.61,1.84,[.5,.273,.185]),i(u-14.4,u-2.6,p-20,p-19,1.6,1.86,[.29,.17,.126]);for(let x=0;x<45;x++){const y=x*2.39996+m+u,v=u-13.9+x%9*1.21,g=1.65+Math.sin(y)*.67,w=x%8===0;i(v,v+.94,p-20-g*1.52,p-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(y),.32+.11*Math.cos(y),.109]),t.at(-1).tilt=y}}}i(d-1,u+1,58,62,0,1.71,a),i(d-1,u+1,57.4,59,0,1.74,n)}for(const d of[6,150,332,514,695,773]){i(d,d+1.6,7,301,.015,.133,n);for(let u=18;u<286;u+=45)i(d-.18,d+1.78,u,u+1,.012,.15,s)}const r=new J({uniforms:{daylight:$,...pe,grain:e},vertexShader:`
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
 ${ye}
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
 }`}),l=new Pe(new le,r,t.length),f=.81942387,c=-.57318803;return t.forEach(({x:d,y:u,z:h,w:p,h:m,d:x,color:y},v)=>{if(l.setMatrixAt(v,new Ge().set(c*p,0,f*x,-781.120387+c*d+f*h,0,m,0,29.555105+u,-f*p,0,c*x,-815.103864-f*d+c*h,0,0,0,1)),t[v].tilt!==void 0){const g=t[v].tilt,w=new Ge;l.getMatrixAt(v,w);const b=new Ge().makeRotationFromEuler(new an(.87*Math.sin(g),g,.7*Math.cos(g)));w.scale(new U(1/p,1/m,1/x)).multiply(b).scale(new U(p,m,x)),l.setMatrixAt(v,w)}l.setColorAt(v,new De(...y))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const up={"17-74615-37938":198,"17-74615-37939":32,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":22,"17-74619-37936":106,"17-74619-37939":216,"17-74619-37940":128,"17-74619-37943":289,"17-74620-37935":24,"17-74620-37936":80,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":74,"17-74624-37940":73,"17-74624-37942":98,"18-149234-75875":211,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1283,"9325-4740-15-18650-9481":110,"9325-4740-15-18651-9480":797,"9325-4740-15-18651-9481":2561,"9325-4741-15-18651-9482":305,"9325-4741-15-18651-9483":290,"9325-4742-15-18650-9485":528,"9325-4742-15-18651-9485":203,"9325-4743-15-18650-9486":288,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1116,"9325-4743-15-18651-9487":3050,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":113,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":97,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2129,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":293,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":44,"9326-4741-15-18652-9482":3478,"9326-4741-15-18652-9483":4995,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1035,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3550,"9326-4742-15-18652-9485":1800,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":466,"9326-4742-16-37306-18969":1542,"9326-4742-16-37306-18970":1155,"9326-4742-16-37306-18971":843,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":117,"9326-4742-17-74614-37940":202,"9326-4742-17-74614-37941":315,"9326-4742-17-74614-37942":280,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":517,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":297,"9326-4742-17-74615-37941":129,"9326-4742-17-74615-37942":269,"9326-4742-17-74615-37943":126,"9326-4742-17-74615-37944":23,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2504,"9326-4743-15-18652-9487":372,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":212,"9326-4743-16-37306-18972":231,"9326-4743-16-37306-18973":105,"9326-4743-16-37307-18973":1064,"9326-4743-17-74614-37944":217,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":198,"9326-4743-17-74615-37945":190,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2054,"9327-4740-15-18654-9481":1289,"9327-4740-15-18655-9479":75,"9327-4740-15-18655-9480":1430,"9327-4740-15-18655-9481":4473,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":156,"9327-4741-15-18654-9482":1923,"9327-4741-15-18654-9483":725,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3473,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":751,"9327-4741-16-37311-18966":124,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":216,"9327-4741-17-74622-37934":141,"9327-4741-17-74622-37935":242,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":253,"9327-4743-15-18654-9487":512,"9327-4743-15-18655-9487":198,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":357,"9327-4743-16-37309-18973":478,"9327-4743-16-37310-18973":171,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":33,"9327-4743-17-74616-37944":222,"9327-4743-17-74616-37945":213,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":295,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":334,"9327-4743-17-74619-37944":103,"9327-4743-17-74619-37945":137,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":84,"9328-4740-15-18655-9480":78,"9328-4740-15-18656-9480":849,"9328-4740-15-18656-9481":1807,"9328-4740-15-18657-9480":346,"9328-4740-15-18657-9481":2856,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1613,"9328-4741-15-18657-9483":347,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":78,"9328-4742-15-18657-9485":301,"9328-4742-16-37313-18970":300,"9328-4742-16-37313-18971":80,"9328-4742-17-74624-37940":269,"9328-4742-17-74624-37941":171,"9328-4742-17-74624-37942":260,"9328-4742-17-74625-37940":305,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":123,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":103,"9329-4744-15-18658-9488":97,"9329-4744-15-18658-9489":151},pp=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],A0=e=>Math.abs(Math.sin(e)*43758.5453)%1;function mp(e,t,o){return[A0(e*7+t*13+o*2),.21+.65*A0(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),A0(o*7+e*3)]}function vp(){const e=[],t=[],o=[];for(const[i,r,l,f]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[c,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c*i,d*r,l),t.push(f);for(let i=0;i<3;i++)for(let r=0;r<4;r++){const l=i*4+r,f=i*4+(r+1)%4;o.push(l,f,f+4,l,f+4,l+4)}const a=e.length/3;for(const[i,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*i,.469*r,.048),t.push(3);o.push(a,a+1,a+2,a,a+2,a+3);const n=e.length/3;for(const[i,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*i,.5*r-.16,.031),t.push(4);o.unshift(n,n+1,n+2,n,n+2,n+3);const s=new re;return s.setAttribute("position",new Z(e,3)),s.setAttribute("part",new Z(t,1)),s.setIndex(o),s}const gp=vp(),xp=`
 uniform bool daylight;
 attribute float part;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec3 variation;
 flat varying float beam;
 ${ye}
 ${we}
 void main(){
   vec3 center=instanceMatrix[3].xyz;
   normalXZ=instanceMatrix[2].xz;
   vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
   if(distance(cameraPosition,center)>106.||dot(n,cameraPosition-center)<.3){
     gl_Position=vec4(2.,2.,2.,1.);return;
   }
   vec4 p=instanceMatrix*vec4(position,1.);
   if(part==1.&&position.y<-.49)p.xyz+=n*.084;
   eye=cameraPosition-p.xyz;
   surface=part;
   uvLocal=position.xy;
   extent=vec2(length(instanceMatrix[0].xz),instanceMatrix[1].y);
   variation=instanceColor;
   beam=exposureAt(center+n*.16,n,1.)*max(0.,dot(n,sunVector));
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,yp=`
 uniform sampler2D facades,horizon;
 uniform vec2 origin;
 uniform bool daylight;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec3 variation;
 flat varying float beam;
 ${ye}
 ${pi}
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
   vec3 col=paint;
   float opacity=.91;
   if(surface>3.5){
     vec2 outside=(abs(uvLocal)-.5)*extent;
     if(max(outside.x,outside.y)<0.)discard;
     float below=max(0.,(-uvLocal.y-.5)*extent.y);
     float reach=min(.14,extent.y*.15);
     float side=1.-smoothstep(.0,.11,max(0.,outside.x));
     float sill=(1.-smoothstep(.01,reach,below))*side*step(.5,-uvLocal.y);
     float recess=1.-smoothstep(.0,.06,length(max(outside,vec2(0.))));
     col=vec3(.034,.031,.028);
     opacity=.23*recess+(.2+.26*beam)*sill;
   }else if(surface<2.5){
     col*=1.-.52*abs(surface-1.);
     vec2 edge=(.5-abs(uvLocal))*extent;
     float trim=min(edge.x,edge.y);
     float width=max(.002,fwidth(trim)*.6);
     col*=1.02+.26*strip(trim-.012,.006,width)-.38*strip(trim-.024,.004,width);
     if(uvLocal.y<-.469)col*=1.24;
   }else{
     // Trace from the pane to the first interior wall, ceiling or floor.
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
     // Sheer curtains sit 18 cm behind the pane. Their edge moves
     // relative to the frame when the observer passes the window.
     vec2 behind=(local+.18*ray.xy/ray.z)/extent;
     float folds=.79+.21*sin(behind.x*61.+variation.z*18.);
     float curtain=smoothstep(.25+.15*variation.z,.34+.14*variation.z,abs(behind.x));
     room=mix(room,(daylight?vec3(.23,.223,.201):mix(vec3(.127,.14,.181),light*.82,lit))*folds,curtain);
     // Some offices have a lowered blind. Filter the slat pitch as
     // the pane recedes and soften the line at its lower rail.
     float closed=smoothstep(.68,.75,variation.z);
     float edge=.19-.34*variation.y;
     float blind=closed*smoothstep(edge-.008,edge+.008,behind.y);
     float line=behind.y*extent.y/.052;
     float slat=.83+.16*cos(line*6.283)*(1.-smoothstep(.15,.55,fwidth(line)));
     vec3 fabric=daylight?vec3(.387,.399,.387):mix(vec3(.146,.159,.178),light*.74,lit);
     room=mix(room,fabric*slat,blind);
     vec3 reflected=reflect(-v,n);
     vec3 pos=cameraPosition-eye;
     vec3 opposite=pos+reflected*(32./max(.3,ray.z));
     float skyline=textureLod(horizon,(opposite.xz-origin)/1216.,0.).r*255.;
     float sky=smoothstep(-3.,4.,opposite.y-skyline);
     vec2 uv=vec2(dot(tangent,opposite),opposite.y)/vec2(23.,20.);
     vec3 buildings=textureGrad(facades,fract(uv)*.48+.01,dFdx(uv)*.48,dFdy(uv)*.48).rgb;
     vec3 reflection=mix(buildings*(daylight?.69:.18),horizonColor(reflected),sky);
     reflection=streetImage(reflection,pos,n,.013*(variation.xz-.5));
     float fresnel=pow(1.-ray.z,4.);
     col=mix(room,reflection,(daylight?.36:.105)+.47*fresnel);
     float aa=max(.003,.61*fwidth(local.x));
     float crossbar=strip(local.y-extent.y*.20,.025,aa);
     if(extent.x>1.)crossbar=max(crossbar,strip(local.x,.026,aa));
     if(extent.x>1.82)crossbar=max(crossbar,strip(abs(local.x)-extent.x*.24,.021,aa));
     col*=.67+.33*smoothstep(.0,.053,min((.458-abs(uvLocal.x))*extent.x,(.469-abs(uvLocal.y))*extent.y));
     float gasket=strip(local.y-extent.y*.20,.037,aa);
     if(extent.x>1.)gasket=max(gasket,strip(local.x,.038,aa));
     if(extent.x>1.82)gasket=max(gasket,strip(abs(local.x)-extent.x*.24,.033,aa));
     col=mix(col*.54,col,1.-gasket);
     col=mix(col,paint*.89,crossbar);
     opacity=daylight?.79:mix(.74,.94,lit);
   }
   gl_FragColor=vec4(airlight(eye,col),opacity*fade);
 }`;function wp(e,t,o){const a=new J({uniforms:{daylight:$,...pe,...nn,facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:xp,fragmentShader:yp}),n=new Pe(gp,a,e.length/8);return n.name="Recessed windows",n.renderOrder=-2,H2(n,e,o),n}function H2(e,t,o){let a=0;const n=o?new Float32Array(t.length):t,s=new Ge,i=new De;for(let r=0;r<t.length;r+=8){const[,l,f,c,d,u,h,p]=t.subarray(r,r+8);o&&(l-o.x)**2+(c-o.z)**2>21025||(o&&n.set(t.subarray(r,r+8),a*8),s.set(u*h,0,d,l,0,p,0,f,-d*h,0,u,c,0,0,0,1),e.setMatrixAt(a,s),i.fromArray(mp(l,f,c)),e.setColorAt(a++,i))}e.count=a,e.visible=a>0,e.boundingSphere=null;for(const r of[e.instanceMatrix,e.instanceColor])!r||!a||(r.clearUpdateRanges(),r.addUpdateRange(0,a*r.itemSize),r.needsUpdate=!0);Kn(e,X3(n.subarray(0,a*8))),o&&(e.userData.center={x:o.x,z:o.z})}function Z2(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.panes&&(Kn(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}function K2(e,t,o){var r;if(t>131){Z2(e);return}const a=e.userData.windowJob;if(a){const l=(r=a.panes)==null?void 0:r.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&H2(a.panes,a.data,o);return}if(t>98)return;const n=e.userData.windowJob={controller:new AbortController},s=n.controller.signal,i=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;Ee("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([s,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||s.aborted)){if(l.byteLength%32)throw Error("Invalid opening records");await gt(),!s.aborted&&(n.data=new Float32Array(l),e.name==="17-74616-37937"&&(n.data=Rc(n.data,1)),n.panes=wp(n.data,i,o),e.add(n.panes))}}).catch(l=>{s.aborted||console.warn("Window details unavailable",l)})}const mr=[8,16,24],Ga=608;async function bp(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),a=await new Response(o).arrayBuffer();if(a.byteLength!==4+Ga*Ga*mr.length||new DataView(a).getUint32(0,!0)!==Mp(t))throw Error("Stale city sections");return new Uint8Array(a,4)}function Mp(e){let t=2166136261;for(const{key:o}of e)for(const a of o)t=Math.imul(t^a.charCodeAt(0),16777619);return t>>>0}function zp(e,t){const{x:o,z:a}=t.position,n=t.matrixWorld.elements,s=t.projectionMatrix.elements,i=new Map,r=49;for(let l=0;l<r;l++){const f=(l+.5)*2/r-1,c=(f+s[8])/s[0],d=n[0]*c-n[8],u=n[2]*c-n[10],h=1.6/Math.hypot(d,u),p=d*h,m=u*h;let x=(1<<mr.length)-1;for(let y=1;y<=470&&x;y++){const v=Math.floor((o+y*p)*.5),g=Math.floor((a+y*m)*.5);if(!(v<0||g<0||v>=Ga||g>=Ga))for(let w=0;w<mr.length;w++){if(!(x&1<<w))continue;const b=e[v+(g+w*Ga)*Ga];if(!b||(x&=~(1<<w),y<95))continue;const z=(w===0?1.95:w===1?.79:.46)*(1-.68*f*f)*(1-.00155*y);i.set(b-1,(i.get(b-1)||0)+z)}}}return i}const vr=new WeakMap;function Q2(e,t){const o=e.geometry;let a=vr.get(e);if(!a){if(!t.length)return;a={material:e.material,uv:o.attributes.uv},vr.set(e,a)}o.clearGroups();const n=a.uv.count;o.index||(o.setIndex(new Se(n>65535?new Uint32Array(n):new Uint16Array(n),1).setUsage(kt)),o.setAttribute("uv",new Se(new Float32Array(n*2),2).setUsage(kt)));const s=o.index.array,i=o.attributes.uv,r=new Uint8Array(n/3),l=[a.material];for(const{group:d,material:u}of t){const h=l.length;l.push(u);for(const[p,m,x,y,v,g]of d.spans){r.fill(h,p/3,(p+m)/3);for(let w=p;w<p+m;w++)i.setXY(w,a.uv.getX(w)*x+v,a.uv.getY(w)*y+g)}}const f=new Uint32Array(l.length);for(const d of r)f[d]+=3;let c=0;f.forEach((d,u)=>{d&&o.addGroup(c,d,u),f[u]=c,c+=d});for(let d=0;d<n;d+=3){const u=r[d/3],h=f[u];if(s[h]=d,s[h+1]=d+1,s[h+2]=d+2,f[u]+=3,!u)for(let p=d;p<d+3;p++)i.setXY(p,a.uv.getX(p),a.uv.getY(p))}i.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?l:a.material}const jn=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])jn.push({x:t,y:e,ray:new y3,hit:null,d:0});const _n=new xo,rc=new U;function kp(e,t,o,a=105){const n=t.position;for(const s of jn)s.ray.origin.copy(n),s.ray.direction.set(s.x,s.y,.5).unproject(t).sub(n).normalize(),s.hit=null,s.d=a;for(const s of e){s.score=0;for(const i of s.group.spans)if(_n.min.fromArray(i,6),_n.max.fromArray(i,9),!(!o.intersectsBox(_n)||_n.distanceToPoint(n)>a))for(const r of jn){if(!r.ray.intersectBox(_n,rc))continue;const l=rc.distanceTo(n);l>=r.d||(r.hit=s,r.d=l)}}for(const{hit:s,d:i,x:r,y:l}of jn)s&&(s.score+=(1-.35*r*r-.21*l*l)/(14+i));for(const s of jn)s.hit=null;for(const s of e)s.material&&(s.score*=1.24);return e.filter(s=>s.score>0).sort((s,i)=>i.score-s.score)}function J2(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function Sp(e,t){Q2(e,t.filter(o=>o.material))}function Ap(e,t){var a,n;Z2(e);const o=e.userData.wallGroups;if(o){Q2(e,[]);for(const s of o)s.wanted=!1,(a=t==null?void 0:t.residentWalls)==null||a.delete(s),(n=t==null?void 0:t.wantedWalls)==null||n.delete(s),s.material&&J2(s);delete e.userData.wallGroups}}async function ef(e,t){const o=await Ee("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function tf(e,t){Sc(e.residentWalls,e.wantedWalls,o=>{J2(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)Sp(o,o.userData.wallGroups)}async function Pp(e,t,o){var l;const a=await(await ef(e.group.key+".webp",t)).blob();if(!e.wanted)return;const n=await Go(a,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await gt(),!e.wanted||t.controller.signal.aborted){n.close();return}const s=new Nt(n);s.flipY=!1,s.anisotropy=4,s.needsUpdate=!0;const i=e.mesh,r=((l=vr.get(i))==null?void 0:l.material)??i.material;e.material=new J({uniforms:{...r.uniforms,photo:{value:s}},side:r.side,defines:r.defines,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),t.residentWalls.add(e),tf(t,new Set([i]))}function Cp(e,t,o,a,n){if(!a||!n)return;const s=d=>{const u=d.geometry;return u.boundingBox||u.computeBoundingBox(),Math.max(o,u.boundingBox.distanceToPoint(a.position))},i=a.position.y>=28&&o>105,r=i?t?194:263:105;if(!e.wallIndex){if(o>r+1||e.requestedWalls||![...e.active.values()].some(d=>s(d)<=r+1))return;e.requestedWalls=!0,ef(e.blockPhotos?"blocks.json":"index.json",e).then(d=>d.json()).then(d=>{e.wallIndex=d}).catch(d=>{e.controller.signal.aborted||console.warn("Native wall unavailable",d)});return}const l=[];for(const d of e.active.values()){const u=e.wallIndex[d.name];if(u){if(e.blockPhotos||K2(d,s(d)),!d.userData.wallGroups){const h=d.geometry.attributes.position.count;if(!u.every(p=>p.spans.every(([m,x])=>m>=0&&x>0&&m+x<=h&&m%3===0&&x%3===0)))continue;d.userData.wallGroups=u.map(p=>({mesh:d,group:p}))}for(const h of d.userData.wallGroups)h.failed||l.push(h)}}if(!l.length)return;const f=o<r+23?kp(l,a,n,r).slice(0,t?2:i?3:5):[];e.wantedWalls=new Set(f),e.residentWalls=new Set;for(const d of l)d.wanted=e.wantedWalls.has(d),d.material&&e.residentWalls.add(d);if(tf(e,new Set),e.wallBusy)return;const c=f.find(d=>!d.material);c&&(e.wallBusy=!0,Pp(c,e,t).catch(d=>{e.controller.signal.aborted||(c.failed=!0,console.warn("Native wall unavailable",d))}).finally(()=>{e.wallBusy=!1}))}function l1(e,t,o){Bo();const a=e.city.map(()=>[]);for(const n of t.active.keys())for(const[s,i,r]of n.ranges)a[s].push([i,i+r]);for(let n=0;n<a.length;n++){if(o&&!o.has(n))continue;const s=e.city[n].geometry,i=s.attributes.position.count;if(!a[n].length&&!s.index)continue;if(!s.index){const f=i>65535?new Uint32Array(i):new Uint16Array(i);s.setIndex(new Se(f,1).setUsage(kt))}let r=0,l=0;for(const[f,c]of a[n].sort((d,u)=>d[0]-u[0])){for(;l<f;)s.index.array[r++]=l++;l=c}for(;l<i;)s.index.array[r++]=l++;s.index.needsUpdate=!0,s.setDrawRange(0,r)}}function of(e,t){var n,s;Ap(e,t),(s=(n=e.userData).releaseShop)==null||s.call(n);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const a=e.material.uniforms.photo.value;a.image.close(),a.dispose(),e.material.dispose()}function af(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,t.controller.abort();for(const o of t.active.values())of(o,t);t.active.clear(),l1(e,t)}}async function Es(e,t){const o=await Ee("/city/detail/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(12e3)])});if(!o.ok)throw Error(e+" HTTP "+o.status);return o}function nf(e,t){Sc(e.active,e.wanted,o=>{of(e.active.get(o),e),e.active.delete(o);for(const[a]of o.ranges)t.add(a)})}async function Tp(e,t,o){const[a,n]=await Promise.all([Es(o.key+".bin",t).then(b=>b.blob()),Es(o.key+".webp",t).then(b=>b.blob())]);if(!a.size||a.size%60)throw Error("Invalid city detail page");if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:s,mesh:i}=await Go(n,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:a,key:o.key,centre:e.key==="9327-4742"});if(await gt(),!t.wanted.has(o)||t.controller.signal.aborted){s.close();return}const r=new Nt(s);r.flipY=!1,r.anisotropy=4,r.needsUpdate=!0;const l=new re,{vertices:f,bookshop:c,normals:d,min:u,max:h,center:p,radius:m}=i,x=new Xs(f,5);l.setAttribute("position",new $e(x,3,0)),l.setAttribute("uv",new $e(x,2,3)),l.setAttribute("normal",new Se(d,3)),l.boundingBox=new xo(new U(...u),new U(...h)),l.boundingSphere=new Bt(new U(...p),m);const y=e.city[0].material,v=new J({uniforms:{...y.uniforms,photo:{value:r}},side:y.side,defines:y.defines,vertexShader:y.vertexShader,fragmentShader:y.fragmentShader}),g=new be(l,v);if(g.layers.enable(1),g.name=o.key,c&&(g.userData.releaseShop=fp(g,y.uniforms.grain)),o.key===dp){const b=hp(y.uniforms.grain);g.userData.balconies=b,g.add(b)}t.active.set(o,g),e.group.add(g);const w=new Set(o.ranges.map(([b])=>b));nf(t,w),l1(e,t,w)}const _p=new Set(pp);function Ip(e){const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return Es(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(a=>a.ranges.every(([n,s,i])=>{var r;return i>0&&s>=0&&s+i<=((r=e.city[n])==null?void 0:r.geometry.attributes.position.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const La=new xo,In=new U;function Lp(e,t,o,a,n,s){var b;if(!((b=e.city)!=null&&b.length))return;const i=e.key==="9327-4742",r=i?390:480,l=t-(e.x??0)*1216,f=o-(e.y??0)*1216,c=Math.hypot(Math.max(-l,l-1216,0),Math.max(-f,f-1216,0));if(a>r+100||c>190){af(e);return}if(!e.detailPhotos&&(a>r||c>155))return;const d=e.detailPhotos||Ip(e);if(!d.pages)return;const u=[],h=n==null?void 0:n.position,p=i&&h&&s&&a<120&&h.y<22&&Math.abs(n.matrixWorld.elements[9])<.32&&t>550&&o>670;p&&!d.sectionsRequested&&(d.sectionsRequested=!0,Es("sections.bin",d).then(z=>bp(z,d.pages)).then(z=>{d.sections=z}).catch(()=>{d.controller.signal.aborted||console.warn("Using distance-based city detail")}));const m=p&&d.sections?zp(d.sections,n):null;let x=0;if(n&&s&&a>112&&n.position.y>38){const z=n.position;In.set(0,-.93,.5).unproject(n).sub(z),In.y<0&&(In.multiplyScalar((22-z.y)/In.y).add(z),x=Fe.smoothstep(a,112,175)*(1-Fe.smoothstep(z.y,142,250)))}for(const[z,A]of d.pages.entries()){if(d.failed.has(A))continue;const[P,k,M,S]=A.bounds,I=Math.hypot(Math.max(P-t,0,t-M),Math.max(k-o,0,o-S)),D=d.active.has(A)?32:0,C=(m==null?void 0:m.get(z))||0;if(C>=3){const T=1+.64*(1-Fe.smoothstep(Math.min(M-P,S-k),55,138));u.push({score:-130-C*11*T-D,page:A})}else if(I-D<225){let T=0;if(n&&s&&a<175&&(La.min.set(P,-2,k),La.max.set(M,60,S),s.intersectsBox(La))){const L=n.matrixWorld.elements,E=t-L[8]*132,V=o-L[10]*132,j=Math.hypot(Math.max(P-E,0,E-M),Math.max(k-V,0,V-S));T=(1-Fe.smoothstep(a,60,175))*(67+Math.max(0,157-j)*1.32)}if(x>0&&(La.min.set(P,0,k),La.max.set(M,48,S),s.intersectsBox(La))){const{x:L,z:E}=In,V=Math.hypot(Math.max(P-L,0,L-M),Math.max(k-E,0,E-S));T+=x*166*(1-Fe.smoothstep(V,0,72))}const F=i?0:105*(1-Fe.smoothstep(Math.min(M-P,S-k),10,105)),_=Math.hypot((P+M)*.5-t,(k+S)*.5-o);u.push({score:I-D+_*.15-T+F,page:A})}}const y=i?e.compact?2:4:e.compact||c>0?1:2,v=u.sort((z,A)=>z.score-A.score).slice(0,y);d.wanted=new Set(v.map(z=>z.page));const g=new Set;if(nf(d,g),g.size&&l1(e,d,g),!i&&!d.blockPhotos){for(const z of d.active.values())if(_p.has(z.name)){d.blockPhotos=!0;break}}if((i||d.blockPhotos)&&Cp(d,e.compact,a,n,s),h)for(const z of d.active.values())up[z.name]&&(z.geometry.boundingBox||z.geometry.computeBoundingBox(),K2(z,Math.max(a,z.geometry.boundingBox.distanceToPoint(h)),h));if(d.loading)return;const w=v.find(z=>!d.active.has(z.page));w&&(d.loading=!0,Tp(e,d,w.page).catch(z=>{d.controller.signal.aborted||(d.failed.add(w.page),console.warn("Using base municipal detail",z))}).finally(()=>{d.loading=!1}))}const Fp=`
varying vec3 world,faceNormal;
varying vec2 st;
void main(){
 world=position;faceNormal=normal;
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Dp=`
uniform sampler2D photo,horizon,facades,aerial,copperRoof,grain;
uniform vec2 origin;
uniform bool daylight;
varying vec3 world,faceNormal;
varying vec2 st;
${ye}
${we}
${Ks}
${yu}
${Ju}
${Xu}
${$u}
#ifdef WEST_OFFICES
${d4}
#endif
void main(){
 vec3 eye=cameraPosition-world;
 vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
 vec3 view=normalize(eye);
 vec3 albedo=texture2D(photo,st).rgb;
 float luma=dot(albedo,vec3(.26,.65,.09));
 float vertical=1.-smoothstep(.15,.55,abs(n.y));
 vec2 coord=(world.xz-origin+1.6*n.xz)/1216.;
 float blocker=textureLod(horizon,coord,0.).r*255.;
 float openSky=smoothstep(-1.5,2.,world.y+2.-blocker);
 float sun=max(dot(n,sunVector),0.)*(.04+.96*exposureAt(world,n,openSky));
 float ambient=1.-.19*smoothstep(0.,18.,blocker-world.y);
 // Tiles without imagery use a single constant UV for every vertex.
 vec2 footprint=fwidth(st);
 bool fitted=st.x<-.5;
 bool placeholder=fitted||max(footprint.x,footprint.y)<.0000005;
 vec2 plane=vec2(dot(world.xz,normalize(vec2(-n.z,n.x)+.00001)),world.y);
 vec2 tile=plane/vec2(23.,20.);
 if(fitted){
   // Share the street axis across shallow bay projections. Tiny normal
   // changes otherwise shift the pattern by metres far from the origin.
   float angle=floor(atan(-n.x,n.z)/.39269908+.5)*.39269908;
   tile.x=dot(world.xz,vec2(cos(angle),sin(angle)))/23.;
   tile.y=clamp(st.y,.001,.999);
 }
 vec2 dx=dFdx(tile),dy=dFdy(tile);
 vec2 gx=dFdx(world.xz),gy=dFdy(world.xz);
 float lamp=0.;
 if(placeholder){
   float seed=mod(floor((fitted?-1.-st.x:st.x)*2048.+.5),4.);
   vec2 offset=vec2(mod(seed,2.),1.-floor(seed*.5));
   vec4 face=textureGrad(facades,(offset+.015+.97*fract(tile))*.5,dx*.485,dy*.485);
   lamp=face.a*vertical;
   float warm=smoothstep(.22,.49,face.r-face.b)*smoothstep(.32,.54,face.g);
   vec3 facade=daylight?mix(face.rgb*1.12+.085,vec3(.25,.36,.44),max(face.a,warm*.92)):face.rgb;
   vec3 roofing=mix(vec3(.37,.39,.395),vec3(.32,.425,.416),seed*.25);
   vec2 uv=(world.xz-origin)/1216.;
   vec4 ortho=textureGrad(aerial,vec2(uv.x,1.-uv.y),gx*vec2(1.,-1.)/1216.,gy*vec2(1.,-1.)/1216.);
   roofing=mix(roofing,ortho.rgb*1.08+.03,ortho.a*.92*smoothstep(.15,.55,n.y));
   albedo=mix(roofing,facade,vertical);
   luma=dot(albedo,vec3(.26,.65,.09));
 }
 // The city survey contains baked afternoon shadows. Rebalance the
 // darker exposures before the current sun and street lights are applied.
 vec3 filtered=texture2D(photo,st,1.5).rgb;
 vec3 block=textureLod(photo,st,3.8).rgb;
 float mean=dot(filtered,vec3(.26,.65,.09));
 float baseLum=dot(block,vec3(.26,.65,.09));
 float inShade=1.-smoothstep(.162,.44,baseLum);
 float closeRange=1.-smoothstep(230.,540.,length(eye));
 // Compare the brightness within a pane with a larger neighbourhood
 // in metres. A bias on the pixel footprint collapses to level zero
 // when the camera is close enough to magnify the photograph.
 vec2 texels=vec2(textureSize(photo,0));
 vec2 du=dFdx(st)*texels,dv=dFdy(st)*texels;
 float texelArea=abs(du.x*dv.y-du.y*dv.x);
 float surfaceArea=max(.0000001,length(cross(dFdx(world),dFdy(world))));
 float metre=.5*log2(max(1.,texelArea/surfaceArea));
 float nearWall=vertical*(1.-smoothstep(80.,225.,length(eye)));
 float localContrast=(mean-luma)/max(.16,baseLum);
 float opening=smoothstep(.094,.305,localContrast)*smoothstep(.093,.22,baseLum);
 float paneMask=0.;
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
   float lift=1.-smoothstep(.095,.33,baseLum);
   albedo+=nearWall*lift*(1.-.72*paneMask)*vec3(.101,.078,.054);
 }
 if(!placeholder){
   vec3 recover=vec3(1.76,1.57,1.33)*inShade+vec3(1.-inShade);
   vec3 high=clamp(albedo-filtered,vec3(-.12),vec3(.12));
   albedo=max(vec3(.02),(albedo+high*.51*closeRange)*mix(vec3(1.),recover,vertical));
 }
 // Plaster aggregate and vertical rain traces. Use the same metric scale
 // across atlas seams and mip-filter both directions on oblique walls.
 vec2 sx=dFdx(plane),sy=dFdy(plane);
 if(nearWall>0.){
   vec2 streak=vec2(.068,.0027);
   float runoff=textureGrad(grain,plane*streak,sx*streak,sy*streak).r-.5;
   float grit=textureGrad(grain,plane*.235,sx*.235,sy*.235).r-.5;
   float stucco=textureGrad(grain,plane*.059,sx*.059,sy*.059).r-.5;
   float weather=textureGrad(grain,plane*.006,sx*.006,sy*.006).r-.5;
   float relief=(.096+.045*sun)*grit+.046*stucco+.028*weather+.023*runoff;
   albedo*=1.+nearWall*(1.-.86*paneMask)*relief;
 }
 // Correct cool, overexposed granite and patinated copper at Central Station.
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
 // Filter standing seams and folded ridges in screen space. At a
 // shallow viewing angle even nearby roofs can be subpixel.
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
 // Reproject the higher-resolution survey on the Kaivokatu ridge only.
 // Keep the original survey on walls and blend at the edges of the roof.
 float across=world.z-459.96+(world.x-110.)*.0476;
 if(world.x>110.&&world.x<194.&&across>0.&&across<9.8&&world.y>33.6&&world.y<35.3&&roof>.5){
   vec2 atlas=(world.xz-vec2(104.,452.))/vec2(96.,24.);
   vec4 measured=textureGrad(copperRoof,atlas,gx/vec2(96.,24.),gy/vec2(96.,24.));
   float edge=min(min(world.x-110.,194.-world.x),min(across,9.8-across));
   float mask=measured.a*smoothstep(.03,.61,edge)*(1.-smoothstep(220.,470.,length(eye)));
   albedo=mix(albedo,measured.rgb*vec3(1.,1.014,1.042),mask);
 }
 vec3 c;
 if(daylight){
   vec3 indirect=mix(vec3(.64,.73,.85),vec3(.85,.89,.97),max(n.y,0.));
   c=pow(albedo,vec3(1.13))*vec3(1.03,1.,.945)*(indirect*ambient+vec3(.39,.335,.245)*sun);
   float glass=vertical*smoothstep(.0,.11,albedo.b-albedo.r)*(1.-smoothstep(.47,.67,luma));
   float fresnel=pow(1.-clamp(dot(view,n),0.,1.),4.);
   c+=glass*vec3(.10,.17,.23)*(.5+fresnel);
   if(nearWall*paneMask>.001){
     // Glass sees more sky above the opposite roofline as the observer
     // moves down the street. Preserve the photographed transoms.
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
   float pane=placeholder?lamp:mix(smoothstep(.044,.17,mean-luma)*smoothstep(.18,.43,mean),opening,closeRange*.84);

   float lightPool=exp(-.094*max(0.,world.y-4.));
   vec2 along=abs(n.x)>abs(n.z)?world.zy:world.xy;
   float occupancy=smoothstep(-.5,.4,sin(along.x*.69+along.y*.41)+.68*sin(along.y*1.53+along.x*.35));
   c=(albedo+.07)*vec3(.32,.43,.65)*(.86+.24*n.y)*ambient;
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
}`;function c1(e){const t=new Nt(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function Ep(e,t,o){if(t)for(const a of e){if(await gt(),!o())return;a.photo=c1(a.bitmap),t.initTexture(a.photo)}}function Rp(e,t,o,a){e.key==="9327-4742"&&(e.copper=Oo("/roofs/kaivokatu.jpg",!1,null,8),e.grill=np(e.ground.material.uniforms.grain),e.group.add(e.grill),e.palace=Su(),e.group.add(e.palace),e.frontage=sp(e.ground.material.uniforms.grain),e.group.add(e.frontage),e.lattice=Fu(),e.group.add(e.lattice)),e.key==="9325-4744"&&(e.terminalFrame=Qu(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=Gu(),e.group.add(e.jetty),e.church=Hu(),e.group.add(e.church)),e.city=t.map(({vertices:n,bitmap:s,blob:i,normals:r,min:l,max:f,center:c,radius:d,photo:u=c1(s)},h)=>{const p=new re,m=new Xs(n,5);p.setAttribute("position",new $e(m,3,0)),p.setAttribute("uv",new $e(m,2,3)),p.setAttribute("normal",new Se(r,3)),p.boundingBox=new xo(new U(...l),new U(...f)),p.boundingSphere=new Bt(new U(...c),d);const x=new J({defines:e.key==="9327-4742"?{WEST_OFFICES:1}:e.church?{SUOMENLINNA:1}:/^932[56]-474[34]$/.test(e.key)?{WEST_TERMINAL:1}:{},vertexShader:Fp,fragmentShader:Dp,side:Ve,uniforms:{daylight:$,...mi,...pe,...xu,photo:{value:u},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:a},aerial:e.ground.material.uniforms.aerial,horizon:{value:o},origin:{value:new Qt(e.x*1216,e.y*1216)}}}),y=new be(p,x);return y.layers.enable(1),y.userData.source=i,y.userData.original="/city/"+e.key+"-"+h+".webp",e.group.add(y),y})}function jp(e){var t,o,a;op(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),af(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const n of e.city||[]){(a=n.userData.fetch)==null||a.abort(),n.userData.source=null,n.userData.full=null;const s=n.material.uniforms.photo.value;s.image.close(),s.dispose(),n.geometry.dispose(),n.material.dispose()}}let P0=0;function Up(e,t,o,a,n,s){if(!e.city)return;tp(e),e.grill&&Math.hypot(t-219.56,o-399.54,a)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,a)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,a)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,a)<1200),e.lattice&&(e.lattice.visible=a<590&&Math.hypot(t-152,o-463)<575),Lp(e,t,o,a,n,s);const i=e.compact?1024:2048;for(const r of e.city){if(P0>=2)return;const{min:l,max:f}=r.geometry.boundingBox,c=Math.hypot(Math.max(l.x-t,t-f.x,0),Math.max(l.z-o,o-f.z,0),a*.6),d=r.material.uniforms.photo,u=c<440?i:c>690?i/2:d.value.image.width,h=r.userData;if(h.loading||u===d.value.image.width||!h.source)continue;h.loading=!0,P0++;const p=u<=1024?h.source:h.full??(h.full=Ee(h.original,{signal:(h.fetch=new AbortController).signal}).then(m=>{if(!m.ok)throw Error(m.status);return m.blob()}));Promise.resolve(p).then(m=>Go(m,{resizeWidth:u,resizeQuality:"high"})).then(async m=>{if(await gt(),!h.source){m.close();return}const x=d.value;d.value=c1(m),x.image.close(),x.dispose()}).catch(()=>{h.source=null}).finally(()=>{P0--,h.loading=!1})}}function qp(){const e=[],t=[],o=[],a=[],n=new U(0,1,0);let s=903;const i=()=>(s=s*16807%2147483647)/2147483647;function r(u,h,p,m){e.push(u.x,u.y,u.z),t.push(h.x,h.y,h.z),o.push(p,m)}function l(u,h){let p=new U(0,0,1),m=0;for(let x=0;x<u.length;x++){const[y,v]=u[x],g=u[Math.min(u.length-1,x+1)][0].clone().sub(u[Math.max(0,x-1)][0]).normalize();p.addScaledVector(g,-p.dot(g)).normalize();const w=g.clone().cross(p);x&&(m+=y.distanceTo(u[x-1][0]));const b=e.length/3;for(let z=0;z<=h;z++){const A=2*Math.PI*z/h,P=p.clone().multiplyScalar(Math.cos(A)).addScaledVector(w,Math.sin(A)),k=u===c?[.083,.062,.015][x]??0:0,M=5*A+.48*Math.sin(2*A)+.22*x,S=.5+.5*Math.cos(M),I=v*(1+.095*Math.sin(3*A+.42*x))+k*S*S,D=P.clone();if(k){const C=k*S*Math.sin(M)*3/I;D.addScaledVector(p,-Math.sin(A)*C).addScaledVector(w,Math.cos(A)*C).addScaledVector(g,.23+.31*S).normalize()}if(r(y.clone().addScaledVector(P,I),D,-2+z/h,m*1.6),z&&x){const C=b+z,T=C-h-1;a.push(T-1,T,C,C,C-1,T-1)}}}}function f(u,h,p,m){const x=e.length/3,y=h.clone().sub(u).normalize(),v=y.clone().cross(n).normalize().applyAxisAngle(y,m);for(const g of[0,.5,1]){const w=u.clone().lerp(h,g);w.y+=.043*Math.sin(Math.PI*g);for(const b of[0,1]){const z=w.clone().addScaledVector(v,(b-.5)*p),A=z.clone().addScaledVector(y,.23).addScaledVector(v,(b-.5)*.49).normalize();r(z,A,b,g)}}for(const g of[x,x+2])a.push(g,g+1,g+2,g+1,g+3,g+2)}const c=[];for(const[u,h,p,m]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])c.push([new U(u,h,p),m]);l(c,20);for(let u=0;u<17;u++){const h=u/17,p=u*2.39996+.28*i(),m=new U(Math.cos(p),0,Math.sin(p)),x=m.clone().cross(n),y=c[4+Math.floor(h*4)][0].clone(),v=.56*Math.sqrt(1-h*h)+i()*.13,g=y.clone().addScaledVector(m,v*.32).addScaledVector(x,.14*i()-.07),w=m.clone().multiplyScalar(v).addScaledVector(x,.17*i()-.085);w.y=-.32+.98*h+.17*i(),g.y=Math.max(y.y+.055,w.y-.16);const b=g.clone().lerp(w,.58).addScaledVector(x,.11*i()-.055);b.y+=.09*i()-.045,l([[y,.023-.012*h],[g,.018-.008*h],[b,.011],[w,.004]],5);for(let A=0;A<4;A++){const P=A%2===0?1:-1,k=A<2?g:b,M=k.clone().lerp(w,.58).addScaledVector(x,P*(.13+.14*i()));M.y+=.22*i()-.054,l([[k,.009],[M,.0025]],3);const S=M.clone().addScaledVector(m,.26+.22*i()).addScaledVector(x,.14*P);S.y+=.36*i()-.09;const I=k.clone().lerp(M,.38),D=i()*Math.PI;f(I,S,.45+.26*i(),D),S.y+=.14,f(I,S,.44+.15*i(),D+1.45)}const z=w.clone().addScaledVector(m,.22);z.y+=.25,f(b,z,.48,p),f(b,z,.48,p+1.55)}const d=new re;for(const[u,h,p]of[["position",e,3],["normal",t,3],["uv",o,2]])d.setAttribute(u,new Z(h,p));return d.setIndex(a),d.computeBoundingSphere(),d}function Vp(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const a=()=>(o=o*16807%2147483647)/2147483647;function n(i,r,l,f,c){t.strokeStyle="rgb(78,100,0)",t.lineWidth=c,t.beginPath(),t.moveTo(i,r),t.lineTo(l,f),t.stroke()}n(256,510,247,42,5);for(let i=0;i<19;i++){const r=i%2?1:-1,l=442-19*i,f=256+r*(89+115*a())*(.62+.38*Math.sin(i/18*Math.PI)),c=Math.max(51,l-62-95*a());n(252,l,f,c,2.4);for(let d=0;d<16;d++){const u=.14+.85*a(),h=252+(f-252)*u,p=l+(c-l)*u,m=(d%2?1:-1)*a()*1.34,x=Math.atan2(c-l,f-252)+m,y=19+25*a(),v=y*(.23+.14*a()),g=90+89*a()+37*u;t.save(),t.translate(h,p),t.rotate(x);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,v*w,y*.46,v*w,y,0),t.closePath(),t.fillStyle="rgb("+Math.round(g+w*24)+","+Math.round(128+w*85*Math.cos(x))+",255)",t.fill();t.restore()}}const s=new Dt(e);return s.premultiplyAlpha=!0,s.anisotropy=2,s}const sf=new Gs().load("/bough.png");sf.premultiplyAlpha=!0;const rf={value:null};let lc=!1;function Np(){lc||(lc=!0,Oo("/bark.webp",!0,e=>{e.wrapS=e.wrapT=uo,e.anisotropy=4,rf.value=e,Wn.uniforms.hasBark.value=!0}))}function lf(e){const t=[],o=[],a=[];function n(r,l,f,c,d){const u=t.length/3;for(const[h,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(r,l,f),o.push(h,p,c,d);a.push(u,u+1,u+2,u,u+2,u+3)}function s(r,l,f,c){const d=t.length/3,u=l.clone().sub(r).normalize(),h=u.clone().cross(new U(1,0,0)).normalize(),p=u.clone().cross(h);for(let m=0;m<5;m++){const x=m*Math.PI*.4,y=h.clone().multiplyScalar(Math.cos(x)).addScaledVector(p,Math.sin(x));for(const[w,b]of[[r,f],[l,c]])t.push(...w.clone().addScaledVector(y,b).toArray()),o.push(y.x,y.z,-1,0);const v=d+m*2,g=d+(m+1)%5*2;a.push(v,g,g+1,v,g+1,v+1)}}if(e){s(new U(0,-1.23,0),new U(.025,-.18,.026),.059,.028);for(let r=0;r<4;r++){const l=r*2.39996;s(new U(.01,-.86+r*.093,.012),new U(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let r=0;r<15;r++){const l=2.39996*r,f=(r+.5)/15,c=.65*Math.sqrt(4*f*(1-f));n(Math.cos(l)*c,(f-.5)*1.27,Math.sin(l)*c,.458+.123*Math.sin(r*7.23),l)}n(0,0,0,.82,.39)}for(let r=0;r<4;r++){const l=2.39996*r,f=(r+.5)/4,c=.44*Math.sqrt(4*f*(1-f));n(Math.cos(l)*c,(f-.5)*.88,Math.sin(l)*c,.89,-1-l)}n(0,0,0,.82,-1.39);const i=new re;return i.setAttribute("position",new Z(t,3)),i.setAttribute("cluster",new Z(o,4)),i.setIndex(a),i.boundingSphere=new Bt(new U,1.42),i}const cf=`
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
`,Bp=qp(),ff=Vp(),Ka=Oe()?53:91,Wn=new J({uniforms:{daylight:$,waveTime:qe,...pe,leaves:{value:ff},bark:rf,hasBark:{value:!1}},side:Ve,alphaToCoverage:!0,vertexShader:`
    uniform bool daylight;
    uniform float waveTime;
    ${cf}
    ${we}
    ${ye}
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      mat4 placement=modelMatrix*instanceMatrix;
      vec3 center=placement[3].xyz;
      detail=1.-smoothstep(${Ka-30}.,${Ka}.,distance(cameraPosition,center));
      vec3 p=position;
      st=uv;
      bool wood=uv.x<0.;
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
        // Preserve the tangent direction for normal mapping around the trunk.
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
        // Switch the trunk as one solid object. Only foliage crossfades.
        if(detail<=.53)discard;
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
    }`});function Wp(e,t,o,a){const n=Math.min(t.count,Ka<60?64:128),s=new Pe(Bp,Wn,n);s.frustumCulled=!1,s.count=0,s.visible=!1;const i=new De,r=new Ge,l=[];let f=[];return e.add(s),c=>{const d=c.position.x-o-608,u=c.position.z-a-608;l.length=0;const h=Ka+23;if(c.position.y<h+95&&Math.abs(d)<608+h&&Math.abs(u)<608+h){const m=t.instanceMatrix.array;for(let x=0;x<t.count;x++){const y=16*x,v=(m[y+12]-d)**2+(m[y+14]-u)**2+(m[y+13]-c.position.y)**2;v<h*h&&l.push({i:x,d:v})}l.length>n&&(l.sort((x,y)=>x.d-y.d),l.length=n)}if(f.length===l.length&&l.every(({i:m},x)=>f[x]===m))return;const p=t.instanceColor;for(const m of f)p.setX(m,p.getX(m)-1);f=l.map(({i:m})=>m),s.count=l.length,s.visible=s.count>0,l.forEach(({i:m},x)=>{t.getMatrixAt(m,r),t.getColorAt(m,i),s.setMatrixAt(x,r),s.setColorAt(x,i),p.setX(m,i.r+1)}),p.needsUpdate=!0,s.count&&(Np(),s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)}}const $p=lf(!0),Gp=lf(!1),_o=new J({uniforms:{daylight:$,waveTime:qe,...pe,bough:{value:sf}},alphaToCoverage:!0,vertexShader:`
    attribute vec4 cluster;
    uniform float waveTime;
    ${cf}
    ${we}
    uniform bool daylight;
    varying vec4 offset;
    varying vec3 tint;
    varying vec3 growth;
    varying float wood,coverage;
    varying vec2 turn;
    ${ye}
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      float keep=instanceColor.r>1.?smoothstep(${Ka-30}.,${Ka}.,distance(cameraPosition,center)):1.;
      float rangeToTree=distance(cameraPosition,center);
      float coarse=smoothstep(181.,293.,rangeToTree);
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
        if(conifer)anchor.xz*=.83-.49*anchor.y;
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
        if(keep<.47){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec3 n=mat3(instanceMatrix)*vec3(cluster.x,0.,cluster.y);
        float diffuse=max(0.,dot(normalize(n),sunVector));
        tint=daylight ? vec3(.26,.205,.157)*(.68+.73*diffuse) : vec3(.055,.058,.068);
        growth=vec3(0.);turn=vec2(1.,0.);
        offset=vec4(0.);
      }else{
        float a=(cluster.w<0.?-1.-cluster.w:cluster.w)+instanceMatrix[0].z;
        float c=cos(a),s=sin(a);
        float radius=length(instanceMatrix[0].xyz);
        turn=vec2(c,s);
        offset=vec4(mat2(c,s,-s,c)*cluster.xy,cluster.xy);
        float extent=cluster.z*(conifer?.82-.46*anchor.y:1.04);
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
      if(wood>.5){gl_FragColor=vec4(tint,1.);return;}
      vec4 leaf=texture2D(bough,offset.zw*.5+.5);
      vec3 decoded=leaf.rgb/max(leaf.a,.01);
      float diffuse=decoded.b;
      vec2 bump=mat2(turn.x,turn.y,-turn.y,turn.x)*(2.*decoded.rg-1.);
      vec3 lobe=vec3(offset.xy,sqrt(max(.01,1.-dot(offset.xy,offset.xy))))*mat3(viewMatrix);
      vec3 n=normalize(growth+.42*lobe+.89*vec3(bump,0.)*mat3(viewMatrix));
      float light=max(0.,dot(n,vec3(.53517,.743294,.401379)));
      float occlusion=clamp(.86+.28*growth.y,.57,1.);
      vec3 lit=tint*((.74+light*.65)*occlusion)*(.32+diffuse*1.21);
      if(daylight)lit+=vec3(.047,.031,.003)*light*diffuse*occlusion;
      gl_FragColor=vec4(lit,smoothstep(.04,.77,leaf.a)*coverage);
    }`});function Op(e){var t;_o.userData.checked||(_o.userData.checked=!0,(t=e.getContext().getContextAttributes())!=null&&t.antialias||(Wn.alphaToCoverage=!1,Wn.defines={CUTOUT:1},Wn.needsUpdate=!0,_o.alphaToCoverage=!1,_o.transparent=!0,_o.depthWrite=!1,_o.needsUpdate=!0))}const Xp=new xe(1,1).rotateX(-Math.PI/2),Yp=new J({uniforms:{daylight:$,...pe,foliage:{value:ff},waveTime:qe},transparent:!0,depthWrite:!1,vertexShader:`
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
 // Street register entries get a ventilated iron collar. Filter the
 // concentric slots by pixel footprint at shallow viewing angles.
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
 }`});function Hp(e,t,o,a,n,s){const[i,r]=t.split("-").map(Number),l=(i-9327)*1216,f=(r-4742)*1216,c=new mo,d=new De,u=new Pe(Gp,_o,o.length/5),h=new xo;for(let w=0;w<o.length;w+=5){const b=o[w],z=o[w+1],A=o[w+2],P=o[w+3],k=o[w+4],M=(b*17+z*5)%31/31,D=[4,12,15,17,18].includes(k)?[.119,.236,.192]:k===1||k===3||k===6?[.214,.307,.176]:[.202,.292,.179],C=n[w/5]/255,T=.69+.31*C,F=.023*Math.sin(b*1.81+z*.45);c.position.set(b-608,Q(l+b,f+z)+P*1.143,z-608),h.expandByPoint(c.position),c.scale.set(A,P,A),c.rotation.y=w,c.updateMatrix(),u.setMatrixAt(w/5,c.matrix),u.setColorAt(w/5,d.setRGB((D[0]+.06*M+F)*T,s[w/5]+(D[1]+.027*M+F*.6)*T,k+(D[2]-.018*M-F*.58)*(.85+.15*C)))}const p=new Pe($p,_o,u.count),m=new Pe(Xp,Yp,u.count);m.instanceMatrix=u.instanceMatrix;for(let w=0;w<o.length;w+=5){const b=l+o[w],z=f+o[w+1];m.setColorAt(w/5,d.setRGB((Q(b+2,z)-Q(b-2,z))*.25,(Q(b,z+2)-Q(b,z-2))*.25,a[w/5]??0))}m.frustumCulled=!1;const x=new $o;x.add(p,m),p.instanceMatrix=u.instanceMatrix,p.instanceColor=u.instanceColor,p.onBeforeRender=u.onBeforeRender=Op;const y=new Os;y.add(x,u),h.translate(new U(l+608,0,f+608)),y.position.set(l+608,0,f+608),e.add(y);const v=pu(y,u),g=Wp(x,p,l,f);return y.update=w=>{const b=h.distanceToPoint(w.position);x.visible=b<360,u.visible=!x.visible&&b<1720},w=>{v.visible=w.position.distanceToSquared(y.position)<2150*2150,g(w)}}let df=[];const ie=1216,ci=(e,t)=>[(t/360*16384+8192-9327)*ie,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*ie],t0=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;st=uv;
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
}`,o0=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${ye}
${we}
#ifdef STATION
${Au}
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
}`,gr=J3(),Zp=new J({uniforms:{daylight:$,facades:{value:gr},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+t0.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:o0+`
uniform sampler2D facades;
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
 // The horizon stores the highest projected shadow at each point.
 vec2 p=pos.xz+n.xz*1.35;
 float shadowHeight=textureLod(horizon,p/1216.,0.).r*255.;
 sunlight*=.07+.93*exposureAt(cameraPosition-eyeVector,n,smoothstep(-1.5,1.5,pos.y+2.-shadowHeight));
 }
 if(st.y<-.5){
 float r=fract(variant*37.31);
 col=mix(vec3(.115,.145,.20),vec3(.35,.38,.43),r);
 if(r<.19)col=vec3(.115,.245,.238);
 if(r>.93)col=vec3(.32,.175,.15);
 // Filter narrow standing seams down to their average at distance.
 vec2 axis=normalize(vec2(cos(variant*15.),sin(variant*15.)));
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
 }else{
 vec2 offset=vec2(mod(floor(variant),2.),1.-floor(variant*.5));
 vec2 uv=vec2(fract(st.x),st.y);
 vec2 atlasUV=(offset+.009+.982*uv)*.5;
 vec4 sampleWall=textureGrad(facades,atlasUV,dFdx(st)*.491,dFdy(st)*.491);
 vec3 wall=sampleWall.rgb;
 float lamp=sampleWall.a;
 // Only the first section contains shopfronts. Use their local height,
 // so contact shadows and lamp spill stay at street level on slopes.
 float groundFloor=1.-smoothstep(0.,.28,st.y);
 if(daylight){
 // Replace warm window emissions with cool reflected sky.
 float windowMask=max(lamp,smoothstep(.04,.18,wall.b-wall.r));
 vec3 stucco=wall*vec3(1.12,1.07,1.035)+vec3(.11,.116,.12);
 vec3 view=normalize(eyeVector);
 float fresnel=pow(1.-clamp(dot(view,n),0.,1.),4.);
 vec3 reflected=reflect(-view,n);
 vec3 reflection=mix(vec3(.08,.14,.196),horizonColor(reflected)*.76,smoothstep(-.46,.17,reflected.y)) + wall.b*.26+fresnel*.16;
 col=mix(stucco*(vec3(.585,.675,.813)+sunlight*vec3(1.04,.84,.586)),reflection,windowMask);
 col*=1.-.24*groundFloor;
 col*=.72+.28*smoothstep(0.,1.4,info.y-pos.y);
 }else{
 float sky=.52+.26*dot(n,vec3(.65,0.,-.7))+.13*fract(variant*3.);
 col=wall*vec3(.76,.88,1.14)*sky;
 col+=vec3(.24,.112,.038)*groundFloor*(.5+.5*cos(st.x*6.28));
 col*=.67+.33*smoothstep(0.,1.4,info.y-pos.y);
 // Low mip radiance softens the boundary of each light without a full-frame blur.
 float halo=textureLod(facades,atlasUV,4.7).a*(1.-smoothstep(70.,460.,dist));
 vec3 warmth=mix(vec3(1.,.538,.169),vec3(1.,.788,.48),fract(variant*5.7));
 float power=mix(1.04,3.8,smoothstep(60.,630.,dist));
 col+=warmth*(lamp*power+.43*halo);
 }
 // A continuous cornice stays attached at convex and courtyard corners.
 float depth=info.y-pos.y,aa=max(.008,fwidth(depth));
 float rim=1.-smoothstep(.23-aa,.23+aa,depth);
 float shade=1.-smoothstep(.18-aa,.18+aa,abs(depth-.38));
 col=mix(col*(1.-.32*shade),daylight?vec3(.38,.39,.395)*(.76+sunlight):vec3(.14,.16,.21),rim*(1.-smoothstep(.32,1.2,aa)));
 }
 gl_FragColor=atmosphere(col);
}`}),hf=new xe(ie*8,ie*8,W0,W0).rotateX(-Math.PI/2).translate(ie*4,0,ie*4);hf.deleteAttribute("normal");function Kp(e,t){const o=hf.clone(),a=W3(e,t),n=o.getAttribute("position");for(let s=0;s<a.length;s++)n.setY(s,a[s]);return o}const uf=new Gs,Qp=(()=>{const e=new Uint8Array(65536);let t=317;for(let a=0;a<e.length;a++)t=t*16807%2147483647,e[a]=t>>>23;const o=new Vt(e,256,256,on);return o.wrapS=o.wrapT=uo,o.generateMipmaps=!0,o.magFilter=vt,o.minFilter=tn,o.needsUpdate=!0,{value:o}})();function Jp(e,t){const o=new Xs(t,6),a=new re;a.setAttribute("position",new $e(o,3,0)),a.setAttribute("lane",new $e(o,3,3));const n=new J({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:Ve,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+t0.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:o0+`
 varying float halfWidth;
 uniform sampler2D base;
 uniform sampler2D grain;
 ${t1}
 ${Xr}
 ${m2}
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${$c(e.key,!0)}
 vec3 light=texture2D(base,vec2(pos.x,1216.-pos.z)/1216.).rgb;
 light=survey(light,vec2(pos.x,1216.-pos.z)/1216.,halfWidth<0.?1.:.28);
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
   // Cut granite kerbs and concrete paving slabs.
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
   // Embedded tram rails and ballasted railway ties. Distances in metres.
   bool tram=halfWidth<1.;
   float gauge=tram?.5:.762;
   float sleeper=band((fract(st.y/.62)-.5)*.62,.105,aa.y);
   c=light*.44+vec3(.17,.17,.18)*(daylight?1.:.48)+surface;
   if(tram){
     // Embedded grooved rail. An asymmetric flange channel faces the
     // centreline of each track. Preserve its coverage in distant views.
     float u=x-gauge;
     // Keep the flange channel and polished rail head open through paint.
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
     // Crushed stone, stained concrete ties and oxide around the chairs.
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
     // Rail deck contact and the four rows of mapped stops. In this
     // rotated frame each row is level to within six centimetres.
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
   // Keep the aggregate fixed across joins and the 1216 m tile boundary.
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
   // Service cuts, tar strips and gravel trapped beside the gutter.
   float repair=band(x-halfWidth*.38+.039*wear,.022,aa.x);
   float resurfaced=1.-smoothstep(.73,.79,abs(x-halfWidth*.38));
   float section=1.-smoothstep(1.3,1.34,abs(fract(st.y/21.7)*21.7-8.));
   c*=1.-.28*repair*(.42+.5*patches)-resurfaced*section*.097;
   float gutter=1.-smoothstep(.075,.32,edge);
   c+=gutter*vec3(.074,.068,.056)*(1.+wear*.86);
   // Utility fittings are illustrative. Offset them from one another
   // along each street instead of mirroring hardware across both lanes.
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
 }`}),s=new be(a,n);s.renderOrder=1,s.position.copy(e.ground.position),e.group.add(s),e.street=s}const em=new xe(ie,ie,mt,mt).rotateX(-Math.PI/2).translate(ie/2,0,ie/2);function tm(e){const t=em.clone(),o=t.getAttribute("position");for(let a=0;a<e.length;a++)o.setY(a,e[a]);return t.computeVertexNormals(),t}function om(e,t,o,a){const{key:n,x:s,y:i}=t;t.range<1600&&(Bo(),ad());const{xyz:r,uv:l,styles:f,vents:c,tracks:d,grove:u,lamps:h}=o;if(d&&(df=d),o.poles&&(Rs??(Rs=o.poles)),t.tex=a,o.marketLight){const z=new Vt(o.marketLight,1280,512,xc);z.generateMipmaps=!0,z.minFilter=tn,z.magFilter=vt,z.needsUpdate=!0,t.marketLight=z}t.sun=new Nt(o.sun),t.sun.anisotropy=4,t.sun.needsUpdate=!0;const p=t.group=new $o;e.add(p),U2(n,s,i,h),p2(t,o.walks),B2(t,o.rails,o.railway),Uu(t,o.wires),t.grove=u;const m=[];for(let z=0;z<(h==null?void 0:h.length);z+=3)m.push(h[z],h[z+1]);const x=o.wires;for(let z=0;z<(x==null?void 0:x.length);z+=8)x[z+7]===1&&x[z+4]-x[z+1]>3&&m.push(x[z],x[z+2]);t.posts=new Float32Array(m),u.length&&(t.updateGrove=Hp(p,n,u,o.streetMask,o.irradiance,o.lightCells)),a.anisotropy=4;const y=new be(tm(t.grid),new J({defines:n==="9327-4742"?{STATION:1,...d&&o.horizon&&o.landmarks&&o.parts.length?{ENTRIES:1}:{}}:n==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+t0.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:$,grain:Qp,...e1,...No,waveTime:qe,...fa,...Xa,...ns,...pe,marketLight:{value:t.marketLight??null},aerial:a1(),base:{value:$.value?t.sun:a}},fragmentShader:o0+`
 uniform sampler2D base;
 uniform sampler2D grain;
 ${t1}
 ${Xr}
 ${t4}
 ${m2}
 #ifdef STATION
 uniform sampler2D marketLight;
 #endif
 varying vec3 terrainNormal;
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float soil=texture2D(grain,pos.xz/32.).r-.5;
 float field=texture2D(grain,pos.xz/608.).r-.5;
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${$c(n)}
 // Land cover comes from the tile before the aerial survey is blended.
 // The aerial view supplies larger variations in grass and gravel.
 float park=smoothstep(.027,.083,c.g-c.r)*(1.-smoothstep(.0,.04,c.b-c.g));
 c=survey(c,st,1.-water);
 vec2 p=pos.xz;
 vec2 dx=dFdx(p),dy=dFdy(p);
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
 float relief=dot(normalize(terrainNormal),sunVector)-sunVector.y;
 if(daylight)c*=vec3(.91,.922,.932)*clamp(1.+relief*1.14,.58,1.26);
 else c*=clamp(1.+relief*.46,.74,1.16);
 c+=soil*.066+field*.035;
 c=harbor(eyeVector,grain,c,water);
 #ifdef PORT_APRON
 // The survey sees the top of the elevated departure lounge. Keep the
 // photographed roof off the vehicle lanes and the covered entrance.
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
 // Mask the photographed canopies and their baked shadows, including after closing.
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
 // Railway Square granite setts, with a larger perimeter paving course.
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
 // Rautatientori pavement. The kerb turns inward below the bus bay.
 // Keep the shadows of photographed vehicles out of the simulated light.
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
 // Paving under the former flower stand. The diagonal hot counter
 // casts light past the roof, with contact at each measured support.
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
 vec2 q=pos.xz-vec2(140.5,395.5);
 q=mat2(.9985,.054,-.054,.9985)*q;
 vec2 qdx=dFdx(q),qdy=dFdy(q);
 #ifdef ENTRIES
 ${Wd}
 #endif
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
   ${y5}
   float fade=1.-smoothstep(0.,2.8,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
   c=mix(c,paving,fade);
 }
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
 if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
 if(coachCount>0)c=roadResponse(c,eyeVector,vec2(soil,field)*.045,.14,exposure);
 gl_FragColor=atmosphere(c);
 }`}));if(y.position.set(s*ie,0,i*ie),t.ground=y,p.add(y),du(p,y,t.grid),t.updateLawn=Tu(t,o.lawn),o.road.length&&Jp(t,o.road),!o.horizon)return;const v=new Vt(o.horizon,608,608,on);if(v.minFilter=v.magFilter=vt,v.needsUpdate=!0,t.shadow=v,t.heights=o.heights,o.parts.length&&(Rp(t,o.parts,v,gr),Eu(t),o.landmarks&&(y2(o.landmarks,y.material.uniforms.aerial),d&&Bu(t,d,o.station))),!(r!=null&&r.length))return;const g=new re;g.setAttribute("position",new Se(r,3)),g.setAttribute("uv",new Se(l,2)),g.setAttribute("style",new Se(f,2)),g.setAttribute("normal",new Se(o.normals,3,!0));const w=Zp.clone();Object.assign(w.uniforms,pe),w.uniforms.daylight=$,w.uniforms.facades.value=gr,w.uniforms.horizon.value=v;const b=new be(g,w);if(b.position.copy(y.position),p.add(b),t.buildings=b,b.layers.enable(1),c.length){const z=new Pe(f1,pf,c.length),A=new mo;c.forEach(([P,k,M],S)=>{A.position.set(P,k+.75,M),A.scale.set(S%3?1.18:2.55,1.8,S%2?1.4:2.2),A.updateMatrix(),z.setMatrixAt(S,A.matrix)}),z.position.copy(b.position),p.add(z),t.roofs=z,z.layers.enable(1)}}const f1=new le,pf=Hr({vertexColors:!0}),mf=[];for(let e=0;e<24;e++){const t=f1.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);mf.push(o,o*1.1,o*1.28)}f1.setAttribute("color",new Z(mf,3));const ft=new Map,C0=new Map,vf=new Map,xr=[];let Qa,ra=[],yr=new Set,T0=0;const Ro={west:-23,east:17,north:-22,south:10},jo=[Ro.west*ie,Ro.east*ie,Ro.north*ie,Ro.south*ie];function am(e,t){Qa=e;const o=Oe()?2:3;for(let a=0;a<o;a++){const n=new Worker(new URL("/hsl-3d/assets/tile.worker-D6CpW93-.js",import.meta.url),{type:"module"});xr.push(n),n.onmessage=async({data:s})=>{var l,f,c;const i=n.entry;let r;try{if(s.error)throw Error(s.error);const d=()=>yr.has(i.key);if(!d()||(r=i.local?await uf.loadAsync("/low/"+i.key+".webp"):new Nt(s.bitmap),await Ep(s.parts,t,d),!d())||(await gt(),!d()))return;r.needsUpdate=!0,om(Qa,i,s,r),ft.set(i.key,i)}catch(d){vf.set(i.key,performance.now()+3e4),console.warn("Tile unavailable",i.key,d)}finally{if(ft.get(i.key)!==i){r==null||r.dispose(),(l=s.bitmap)==null||l.close(),(f=s.sun)==null||f.close();for(const d of s.parts||[])(c=d.photo)==null||c.dispose(),d.bitmap.close()}n.entry=null,gf()}}}}function gf(){for(const e of xr)if(!e.entry)for(;ra.length;){const t=ra.shift();if(!(ft.has(t.key)||xr.some(o=>{var a;return((a=o.entry)==null?void 0:a.key)===t.key})||vf.get(t.key)>performance.now())){t.grid=U3(t.x,t.y,Q),e.entry=t,e.postMessage(t);break}}}function cc(e){var t,o,a,n,s,i,r,l,f,c,d;Bo(),Qa.remove(e.group),e.group.traverse(u=>{u.isInstancedMesh&&u.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(a=e.buildings)==null||a.geometry.dispose();for(const u of e.concourse||[])u.geometry.dispose(),u.material.dispose();Ru(e),jp(e),w5(e),(n=e.shadow)==null||n.dispose(),e.key==="9327-4742"&&y2(),(s=e.buildings)==null||s.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(i=e.marketLight)==null||i.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(l=(r=e.tex.image)==null?void 0:r.close)==null||l.call(r),(f=e.hi)==null||f.image.close(),(c=e.hi)==null||c.dispose(),U2(e.key),p2(e),B2(e),(d=e.wires)==null||d.geometry.dispose(),ft.delete(e.key)}function nm(e,t,o){for(let a=1163;a<=1167;a++)for(let n=590;n<=593;n++){const s=a+"-"+n,i=a*8-9327,r=n*8-4742,l=C0.get(s),f=Math.hypot((i+4)*ie-e,(r+4)*ie-t);if(f<9e3+o*1.6&&!l){const c=uf.load("/region/"+s+".webp"),d=new be(Kp(i,r),new J({vertexShader:t0,uniforms:{daylight:$,base:{value:c},waveTime:qe,waveField:fa.waveField},fragmentShader:o0+`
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
 `}));d.position.set(i*ie,0,r*ie),d.renderOrder=2,Qa.add(d),C0.set(s,d)}else f>12e3+o*1.6&&l&&(Qa.remove(l),l.material.uniforms.base.value.dispose(),l.material.dispose(),l.geometry.dispose(),C0.delete(s))}}function im(e,t){var a;const o=t2(e,t);return o&&((a=ft.get("9327-4742"))!=null&&a.concourse)?Q(e,t)+o+1.4:-1/0}function sm(e,t){var o;return Q(e,t)+((o=ft.get("9327-4742"))!=null&&o.concourse?t2(e,t):0)}function ps(e,t,o=!0){var l,f;if(o&&Bd(e,t)&&((l=ft.get("9327-4742"))!=null&&l.concourse))return Q(e,t)+3.94;const a=Math.floor(e/ie),n=Math.floor(t/ie),s=(f=ft.get(9327+a+"-"+(4742+n)))==null?void 0:f.heights,i=Math.max(Math.abs(e-731),Math.abs(t-437)),r=i<9?60:i<18?37:i<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(r?Q(e,t)+r:-1/0,Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(s==null?void 0:s[Math.floor((t-n*ie)/2)*608+Math.floor((e-a*ie)/2)])||-1/0)}let Rs;function rm(){return ft.has("9327-4742")}let Gi;function lm(e,t,o,a,n,s){var f;if(a>=3900){Gi==null&&(Gi=performance.now(),ra.length=0,yr.clear()),performance.now()-Gi>(Oe()?4e3:8e3)&&ft.size&&cc(ft.values().next().value);return}Gi=void 0;const i=A3();i||Mu(n,a),x5(a),a<3900&&nm(e,t,a);const r=o<.8?2450:3650,l=new Er().setFromProjectionMatrix(new Ge().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));if(ra=[],a<3900)for(let c=Math.floor(e/ie)-4;c<=Math.floor(e/ie)+4;c++)for(let d=Math.floor(t/ie)-4;d<=Math.floor(t/ie)+4;d++){if(c<Ro.west||c>=Ro.east||d<Ro.north||d>=Ro.south)continue;const u=(c+.5)*ie,h=(d+.5)*ie,p=Math.hypot(u-e,h-t);if(p>r||p>1300&&!l.intersectsSphere(new Bt(new U(u,25,h),960)))continue;const m=9327+c+"-"+(4742+d),x=c>=-4&&c<4&&d>=-3&&d<4;ra.push({key:m,x:c,y:d,range:p,local:x,compact:Oe(),url:x?"/tiles/"+m+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+c)+"/"+(4742+d)+".pbf"})}ra.sort((c,d)=>c.range-d.range),yr=new Set(ra.map(c=>c.key));for(const c of ft.values()){const d=Math.hypot((c.x+.5)*ie-e,(c.y+.5)*ie-t);if(d>r+950){cc(c);continue}if((f=c.updateGrove)==null||f.call(c,n),c.updateLawn(n),i||(Up(c,e,t,a,n,l),b5(c,e,t,a,s)),c.trackEnds&&(c.trackEnds.visible=n.position.distanceToSquared(c.trackEnds.geometry.boundingSphere.center)<900*900),c.entrance){const p=n.position;c.entrance.visible=Math.hypot(p.x-140,p.y-12,p.z-396)<950}const u=C3(n.position,c,ie),h=Math.hypot(u,Math.max(0,n.position.y-35));c.wires&&(c.wires.visible=It(h,340,c.wires.visible,70)),c.street&&(c.street.visible=It(h,520,c.street.visible,90)),c.roofs&&(c.roofs.visible=It(h,1050,c.roofs.visible,180)),c.local&&(d>1850&&c.hi&&($.value||(c.ground.material.uniforms.base.value=c.tex),c.hi.image.close(),c.hi.dispose(),c.hi=null),d<(o<.8?950:1520)&&!$.value&&!c.hi&&!(c.retryNight>performance.now())&&!c.loading&&T0<2&&(T0++,c.loading=!0,Ee("/ground/"+c.key+".webp").then(p=>{if(!p.ok)throw Error("Ground HTTP "+p.status);return p.blob()}).then(p=>Go(p,{imageOrientation:"flipY"})).then(async p=>{if(await gt(),ft.get(c.key)!==c||$.value){p.close();return}const m=new Nt(p);m.anisotropy=4,m.needsUpdate=!0,c.hi=m,c.ground.material.uniforms.base.value=m}).catch(p=>{c.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",c.key,p)}).finally(()=>{T0--,c.loading=!1})))}gf()}function cm(e){$.value=e,Qa.background.set(e?"#c2daea":"#314b70"),pf.color.setScalar(e?2.45:1);for(const t of ft.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const Oi=[];function fm(e,t,o,a){Oi.length=0;const n=o+9;for(const s of ft.values()){const i=s.grove,r=s.x*ie-e,l=s.y*ie-t;if(!(r>n||l>n||r+ie<-n||l+ie<-n)){if(a){const f=s.posts;for(let c=0;c<(f==null?void 0:f.length);c+=2){const d=f[c]+r,u=f[c+1]+l,h=d*d+u*u;h<(o+1)**2&&h>(o-8)**2&&Oi.push(d,u,.09)}}if(i)for(let f=0;f<i.length;f+=5){const c=i[f]+r,d=i[f+1]+l;Math.abs(c)<n&&Math.abs(d)<n&&Oi.push(c,d,i[f+2])}}}return Oi}const Ln=new Map;let io;function dm(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;Ln.has(t)||(Ln.set(t,null),Ee("/routes/"+t+".json").then(n=>n.json()).then(n=>Ln.set(t,n)).catch(()=>Ln.set(t,[])));const o=Ln.get(t);if(!(o!=null&&o.length))return;if((io==null?void 0:io.id)===e.id&&io.key===t&&io.to===e.to)return io;let a=1/0;io=null;for(let n of o){const s=n.line.map(([l,f])=>ci(l,f));let i=1/0;for(let l=1;l<s.length;l++){const[f,c]=s[l-1],d=s[l][0]-f,u=s[l][1]-c,h=Math.max(0,Math.min(1,((e.x-f)*d+(e.z-c)*u)/(d*d+u*u||1)));i=Math.min(i,Math.hypot(f+d*h-e.x,c+u*h-e.z))}const r=i+(n.to===e.to?0:60);i<100&&r<a&&(a=r,io={id:e.id,key:t,to:e.to,line:s,stops:n.stops.map(([l,f,c])=>[...ci(l,f),c])})}return io}function hm(e,t,o,a,n,s=!1){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!s){let r=!1;e.beginPath();for(let[l,f]of o.line){const c=t(l,f,1);c.visible&&e[r?"lineTo":"moveTo"](c.x,c.y),r=c.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=a,e.lineWidth=3.5,e.shadowColor=a,e.shadowBlur=9,e.stroke(),e.shadowBlur=0}e.strokeStyle=a,e.lineWidth=2,e.fillStyle="white";const i=[];for(let[r,l,f]of o.stops){let c=t(r,l,1);c.visible&&(e.beginPath(),e.arc(c.x,c.y,4,0,Math.PI*2),e.fill(),e.stroke(),!(n>800||i.some(d=>Math.abs(d.x-c.x)<138&&Math.abs(d.y-c.y)<25))&&(i.push(c),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(f,c.x,c.y+17),e.fillText(f,c.x,c.y+17),e.restore()))}e.restore()}function um(e,t,o,a={}){const n=e.points;let s=Math.min(e.cursor??0,n.length-1);for(;s>0&&n[s].time>t;)s--;for(;s+1<n.length&&n[s+1].time<=t;)s++;e.cursor=s;const i=n[s],r=n[s+1]||i;if(t-i.time>35||i.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-i.time)/(r.time-i.time||1)));return a.id=e.id,a.mode=e.mode,a.line=i.line,a.to=i.to,a.x=i.x+(r.x-i.x)*l,a.z=i.z+(r.z-i.z)*l,a.time=i.time,a.angle=i.angle+((r.angle-i.angle+540)%360-180)*l,a.speed=e.mode==="ferry"&&!o?(i.speed??0)*(1-l)+(r.speed??0)*l:i.speed,a.delay=i.delay,a}const js=new Map,wr=new Map;let xf=-1/0,Us,br,yf;const wf=["bus","tram","train","metro","ferry"];function bf(e,[t,o,a,n,s,i,r,l,f,c]){var p;if(!wf.includes(o)||!n||n==="000"||!i||!r)return;const[d,u]=ci(i,r);if(d<jo[0]||d>jo[1]||u<jo[2]||u>jo[3])return;let h=e.get(a);h||(h={mode:o,id:a,points:[]},e.set(a,h)),!(((p=h.points.at(-1))==null?void 0:p.time)>=t)&&(h.points.push({line:n,to:s,x:d,z:u,time:t,angle:l||0,speed:f,delay:c}),e===js&&h.points.length>45&&h.points.shift())}function pm(){const e=b3.connect("wss://mqtt.hsl.fi/",{reconnectPeriod:1e4,connectTimeout:9e3});e.on("connect",()=>e.subscribe("/hfp/v2/journey/ongoing/vp/#")),e.on("message",(t,o)=>{const a=JSON.parse(o.toString()).VP,n=t.split("/");a&&(bf(js,[a.tsi,n[6],a.oper+"-"+a.veh,a.desi,n[11],a.lat,a.long,a.hdg,a.spd,a.dl]),Math.abs(Date.now()/1e3-a.tsi)<30&&(xf=performance.now()))})}async function mm(e=!1,t=null){!e&&!t&&pm();const o=await(await Ee(e?"/crossing.json":"/replay.json")).json();if(o.forEach(a=>bf(wr,a)),Us=o[Math.floor(o.length*.005)][0],br=o.at(-1)[0],t){const a=wr.get(t).points,n=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;Us=a.find(s=>s.time>=n).time,br=a.at(-1).time}yf=performance.now()}const _0=[];function vm(e){const t=e-xf<12e3&&js.size>2,o=t?Date.now()/1e3-3:Us+4+(e-yf)/1e3%(br-Us-5);_0.length=0;for(let a of(t?js:wr).values()){const n=um(a,o,t,a.pose??(a.pose={}));if(n){if(a.mode==="ferry"){const s=a.points,i=a.cursor;t&&(a.sailing=b4(n,a.sailing,s[i],o,s.at(-1))),n.bend=M4(n,s,i)}if(a.mode==="tram"&&(n.hinges=void 0,a.rail=_u(n,o>=a.lastTime&&o-a.lastTime<4?a.rail:null),a.lastTime=o),a.mode==="train"){n.railOffsets=void 0;const s=o>=a.lastTime&&o-a.lastTime<5?a.track:void 0;a.track=H5(n,df,s),a.rail=a.track?{x:n.x,z:n.z}:Iu(n,o>=a.lastTime&&o-a.lastTime<5?a.rail:null),a.lastTime=o}_0.push(n)}}return{online:t,time:o,vehicles:_0}}const N=e=>document.querySelector(e),pa={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},Mr={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},gm=[Wh,nu,au,iu,tu];for(const[e,t]of Object.entries({search:eu,plus:Kh,minus:Xh,home:Gh,close:su,help:$h,region:Oh,left:Qh,right:Jh}))N("#"+e).append(Js(t));const Le=new w3({canvas:N("#city"),antialias:!Oe(),powerPreference:"default"});L3(Le.getContext());const ke=new yc,te=new Dr(45,1,1,9e4);ke.background=new De("#314b70");lu(ke);const xm=F4(ke);F5(ke);m5(ke);const ym=td(ke,L2),Mf=j4(ke,Q);am(ke,Le);const wm=G3();o4(ke);const Un=N("#lighting");let zr;function zf(e){zr&&(zr.visible=e),cm(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",Un.replaceChildren(Js(e?Yh:ou),t),Un.title=e?"Switch to night":"Switch to daylight",Un.setAttribute("aria-label",Un.title)}let kf=!1;try{kf=localStorage.getItem("hsl3d-light")==="day"}catch{}const dt=new URLSearchParams(location.search);let ve;dt.has("perf")&&bc(async()=>{const{frameMonitor:e}=await import("./frame-monitor-BrlTuLMg.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{ve=e(Le)});const kr=dt.get("flyover"),Sr=dt.get("crossing");function Sf(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const Ar=dt.get("harbor"),Af=Ar==="day"||Ar==="night",Pr=dt.get("district"),Pf=Pr==="night"||Pr==="day",Cr=Af?Ar:Pf?Pr:dt.get("esplanadi"),Cf=[["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],Tf=Cr==="night"||Cr==="day",qs=Tf?Cr:dt.get("station"),_f=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],ya=Sr==="day"||Sr==="night",$n=ya?null:dt.get("ride"),go=$n==="bus"?"6-1082":$n==="tram"?"40-633":$n==="train"?"90-1020":null,If=!!go&&$n!=="train",Lf=$n==="train"?dt.get("view"):null,Ff=!!go&&dt.get("view")==="seat",bm=Ff||Lf==="window"||If&&dt.get("view")==="driver";let Tt=!1;const fi=If&&dt.get("view")==="front";let lt=!1;const Df=2.99;let Tr=ya||!!go;const d1=!Tr&&(kr==="day"||kr==="night");zf(go?dt.get("light")!=="night":ya?Sr==="day":d1?kr==="day":qs==="night"?!1:qs==="day"||kf);Un.onclick=()=>{const e=!document.body.classList.contains("day");zf(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};mm(ya,go).catch(console.error);const ot=N("#overlay"),W=ot.getContext("2d"),a0=Oe(),Ef=F3(a0),_r=E3(a0),Rf=()=>_r.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,Rf,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&Rf()},{passive:!0});const Mm=D3();let so=Ef.ceiling,Y,G,To,X,ge,Me,ue,fe,de,Ja="",Mt,je=!1,ut=[],la=[],ms=!1,I0=0,fc=-1;const Za=3900;let ne=!1,Vs,Ir=!1;function jf(){Ir||(Ir=!0,bc(()=>import("./overview-fkshDv2o.js"),__vite__mapDeps([0,1,2,3])).then(e=>e.createOverview(N("#atlas"))).then(e=>{Vs=e,X<Za&&!Zt()&&Vs(fe,de,Za,ue,Y,G)}).catch(e=>{console.warn("Regional map unavailable",e)}))}let vs=!1,Lr=!1,h1=!1;function zm(){if(h1=!0,!Le.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map;ke.traverse(o=>{const a=o.material;o.isMesh&&!o.children.length&&(a!=null&&a.isMaterial)&&!Le.properties.has(a)&&e.set(a,o)});function t(o){if(!(document.hidden||Zt()||ne||tt!==null||je)){if(o.timeRemaining()>2){const[a,n]=e.entries().next().value;e.delete(a),n.parent&&ke.getObjectById(n.id)===n&&n.material===a&&!Le.properties.has(a)&&Le.compileAsync(n,te,ke).catch(()=>{})}e.size&&requestIdleCallback(t)}}e.size&&requestIdleCallback(t)}function km(){var e;if(!(document.hidden||Zt()||tt!==null||je)){if(X>=540&&X<1600&&(h1||zm(),gs.warmCabins()),!vs&&X>=540&&X<1600){if(vs=R5(Le,ke,te,fe,de,X),vs&&Rs&&Math.hypot(fe-195,de-413)<850){const t=Mf(fe,de,X,Rs,!0);Nc(Le,ke,te,t)}return}!Lr&&!Ir&&X>1e3&&!((e=navigator.connection)!=null&&e.saveData)&&(Lr=!0,jf())}}function Ns(e=X){const t=Fo((e-2300)/(Za-2300),0,1);return Me+(Math.PI/2-1e-6-Me)*t*t*(3-2*t)}function u1(e){if(e.mode==="metro"){ge=720,Me=1.5707;return}const t=fo(e.mode)[0]*G/(.69*Y);ge=Math.max(e.mode==="bus"?53:125,t),Me=.64,ue=-2.24-e.angle*Math.PI/180}const Fo=(e,t,o)=>Math.min(o,Math.max(e,t));let Gn=!1,wa=null,qa=0;function Uf(){Gn=!1,wa=null,fe=185,de=515,ge=X=1370,Me=.55,ue=-2.38,je=!1}Uf();const Va=N("#flyover");let tt=null,en=null;function Bs(e){e&&(wa=null),tt=e?en??0:null,Va.setAttribute("aria-pressed",String(e)),Va.title=e?"Pause flyover":"Fly over Helsinki",Va.setAttribute("aria-label",Va.title);const t=document.createElement("span");t.textContent=e?"Pause":en!==null?"Resume":"Flyover",Va.replaceChildren(Js(e?Hh:Zh),t)}Bs(d1);Va.onclick=()=>{if(tt!==null){en=tt,Bs(!1);return}rn(""),N("#finder").hidden=N("#source").hidden=!0,Bs(!0),On=-1/0};function Sm(){tt===null&&en===null||(en=null,Bs(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,a,n,s;t.type!=="keydown"&&((a=(o=t.target).closest)!=null&&a.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||(Ut&&!((s=(n=t.target).closest)!=null&&s.call(n,"#chase,#alongside,#cab,#seat"))&&t.type!=="click"&&p1(!1),Sm())},{capture:!0,passive:!0});const Xi=N("#viewport");let di=0,hi=0;function n0(){const e=window.visualViewport;di=(e==null?void 0:e.offsetLeft)||0,hi=(e==null?void 0:e.offsetTop)||0,Xi.style.left=di+"px",Xi.style.top=hi+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===Y&&o===G||(Y=t,G=o,Xi.style.width=Y+"px",Xi.style.height=G+"px",qf())}function qf(){To=Math.min(devicePixelRatio,1.6),Le.setPixelRatio(so*Math.min(To,Math.sqrt((a0?135e4:195e4)/(Y*G)))),Le.setSize(Y,G),!(ot.width===Math.floor(Y*To)&&ot.height===Math.floor(G*To))&&(ot.width=Y*To,ot.height=G*To,ot.style.width=Y+"px",ot.style.height=G+"px",W.setTransform(To,0,0,To,0,0),te.clearViewOffset(),te.aspect=Y/G,te.updateProjectionMatrix())}n0();for(const e of["resize","pageshow","focus"])window.addEventListener(e,n0);var pc;for(const e of["resize","scroll"])(pc=window.visualViewport)==null||pc.addEventListener(e,n0);document.addEventListener("visibilitychange",()=>{document.hidden||n0()});const Vf=()=>innerWidth<600?.225:.41;let Ut=!1,Be=!1;function p1(e,t=!1,o=!1,a=!1){var r;Tt=e&&o&&a;const n=(r=ut.find(l=>l.id===Mt))==null?void 0:r.mode;N("#info").classList.toggle("rail",n==="train"),document.body.classList.toggle("seated",Tt||n==="train"&&e&&o),N("#seat").setAttribute("aria-pressed",String(Tt)),N("#seat").textContent=Tt?"Orbit":"Seat",N("#seat").title=Tt?"Return to orbit":"Look ahead from the driver's seat",lt!==(e&&o)&&(N("#line").dataset.id=""),lt=e&&o,Be=e&&t;const s=Be&&!lt;n==="train"&&!Tt&&(N("#seat").title="Ride in the passenger compartment");const i=n==="ferry";N("#cab").setAttribute("aria-pressed",String(lt&&!Tt)),N("#cab").textContent=lt&&!Tt?"Orbit":n==="train"?"Window":"Cab",N("#cab").title=lt&&!Tt?"Return to orbit":n==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",N("#alongside").setAttribute("aria-pressed",String(s)),N("#alongside").textContent=s?"Orbit":n==="train"?"Roof":i?"Deck":fi?"Front":"Side",N("#alongside").title=s?"Return to orbit":n==="train"?"Follow the overhead wire from the train roof":i?"Look forward from the upper deck":fi?"Track the cab from ahead":"Travel alongside at street level",Ut=e,document.body.classList.toggle("chasing",e),N("#chase").setAttribute("aria-pressed",String(e&&!Be)),N("#chase").textContent=e&&!Be?"Orbit":"Chase"}N("#chase").onclick=()=>gi(!1);N("#alongside").onclick=()=>gi(!0);N("#cab").onclick=()=>gi(!0,!0);N("#seat").onclick=()=>gi(!0,!0,!0);function gi(e,t=!1,o=!1){const a=ut.find(n=>n.id===Mt);if(!(!a||a.mode==="metro")){if(je=!0,p1(!Ut||e!==Be||t!==lt||Tt!==o,e,t,o),!Ut){u1(a);return}if(Be){if(a.mode==="train"){ge=6.2,Me=1.04;return}if(a.mode==="ferry"){ge=8.35,Me=.9,ue=-a.angle*Math.PI/180+Math.PI;return}if(fi||lt){ge=fo(a.mode)[0]/2+(lt?Y<G?2.16:1.55:Y/G<.8?11:6.4),Me=Math.asin(2.05/ge),ue=-a.angle*Math.PI/180-Df;return}ge=a.mode==="bus"?14.9:25.5,Me=Math.asin(2.73/ge),ue=-a.angle*Math.PI/180-2.13;return}ge=fo(a.mode)[0]*.5+(a.mode==="bus"?15:22),a.mode==="train"&&(ge-=24),Me=a.mode==="train"?.215:.19,a.mode==="ferry"&&(ge=innerWidth<600?63:48,Me=.255),ue=-a.angle*Math.PI/180+(a.mode==="ferry"?Vf():.095)}}function Wo(e){e&&(wa=null),Mt=e,p1(!1),je=!1,N("#info").hidden=!e}function rn(e){Ja=e,Wo(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}for(let[e,t]of["",...wf].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(Js(gm[e-1])),o.style.setProperty("--color",pa[t]);let a=document.createElement("span");a.textContent=Mr[t],o.append(a),o.title=Mr[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>rn(Ja===t?"":t),N("nav").append(o)}rn("");N("#region").onclick=()=>{wa=null,Wo(null),ue=0,Me=1.5707,fe=-2800,de=-7800,ge=X=3e4};N("#home").onclick=()=>{Uf(),rn("")};const Ws=e=>ue+=e*Math.PI/12;N("#left").onclick=()=>Ws(-1);N("#right").onclick=()=>Ws(1);N("#north").onclick=()=>ue=0;N("#tilt").onclick=()=>{ne?(ge=1800,Me=.76):Me=Me>1.5?.76:1.5707};N("#close").onclick=()=>Wo(null);N("#follow").onclick=()=>{if(je=!je,je){const e=ut.find(t=>t.id===Mt);e&&u1(e)}};function m1(e){kc(performance.now()),ge=Fo(ge*e,5.5,32e3)}N("#plus").onclick=()=>m1(.7);N("#minus").onclick=()=>m1(1.43);const Nf=/Mac/.test(navigator.platform),Am=q5(Nf);function Bf(e,t){e*e+t*t>16&&Wr(performance.now()),je=!1;const o=2*X*Math.tan(te.fov*Math.PI/360)/G;t/=Math.max(.22,Math.sin(Ns())),fe+=o*(e*Math.cos(ue)+t*Math.sin(ue)),de+=o*(-e*Math.sin(ue)+t*Math.cos(ue))}function v1(e,t,o,a=0,n=t,s=o){var l;Math.abs(e-1)>.001?kc(performance.now()):Math.abs(a)>.004&&Wr(performance.now()),t-=di,o-=hi;const i=(l=te.view)!=null&&l.enabled?te.view.offsetY:0;o+=i,s+=i,n-=di,s-=hi;const r=Rl(t,o,Y,G,ue,Ns(),te.fov);if(ue+=a,ge=Fo(X*e,5.5,32e3),!je){const f=Rl(n,s,Y,G,ue,Ns(ge),te.fov);fe+=r[0]*X-f[0]*ge,de+=r[1]*X-f[1]*ge}X=ge}const ui=O5(v1);for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,ui.flush,!0);let We=null;ot.addEventListener("wheel",e=>{if(e.preventDefault(),We)return;const t=Am(e),o=e.deltaMode===1?16:e.deltaMode===2?G:1,a=e.deltaX*o,n=e.deltaY*o;if(t==="pinch"){ui.push(n*.01,e.clientX,e.clientY,X);return}ui.flush(),t==="orbit"?(ue+=a*.004,Me=Ts(Me,-n*.003)):t==="pan"?Bf(a,n):m1(Math.exp(n*.0018))},{passive:!1});const Wf={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==ot&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(Kt.size>=2)&&(We={scale:1,rotation:0,x:e.clientX??Y/2,y:e.clientY??G/2}))},Wf);window.addEventListener("gesturechange",e=>{if(!We)return;e.preventDefault();const t=e.scale>0?e.scale:We.scale,o=Number.isFinite(e.rotation)?e.rotation:We.rotation;ui.push(Math.log(We.scale/t),We.x,We.y,X),o!==We.rotation&&v1(1,We.x,We.y,(o-We.rotation)*Math.PI/180),We.scale=t,We.rotation=o},Wf);window.addEventListener("gestureend",()=>We=null,!0);window.addEventListener("blur",()=>{We=null,Kt.clear()});ot.oncontextmenu=e=>e.preventDefault();let Kt=new Map,$s=0;ot.onpointerdown=e=>{ot.setPointerCapture(e.pointerId),Kt.set(e.pointerId,e),$s=0,N("#finder").hidden=N("#source").hidden=!0};ot.onpointermove=e=>{const t=Kt.get(e.pointerId);if(!t){ot.style.cursor=$f(e)?"pointer":"grab";return}let o=e.clientX-t.clientX,a=e.clientY-t.clientY;if($s+=Math.abs(o)+Math.abs(a),Kt.size>1){const n=[...Kt.values()].find(i=>i!==t),s=V5(t,n,e,n);if(s&&!We){const{scale:i,rotation:r,startX:l,startY:f,endX:c,endY:d}=s;v1(i,l,f,r,c,d)}$s+=10}else e.buttons===2||e.shiftKey?(ue-=o*.006,Me=Ts(Me,a*.005)):Bf(-o,-a);Kt.set(e.pointerId,e)};function $f(e){return la.find(t=>Math.abs(t.x-e.clientX+di)<t.w&&Math.abs(t.y-e.clientY+hi)<(t.h||20))}ot.onpointerup=e=>{var t;Kt.delete(e.pointerId),$s<6&&!e.button&&Wo((t=$f(e))==null?void 0:t.id)};ot.onpointercancel=e=>Kt.delete(e.pointerId);function Gf(e){let t=N("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}N("#help").onclick=()=>Gf((Nf?"Two-finger scroll to pan. Pinch to zoom. Twist to rotate where supported. Hold Option and scroll sideways to rotate or vertically to tilt. ":"Drag to pan. Scroll or pinch to zoom. ")+"Use the arrow keys or Shift-drag to rotate and tilt. Select a line marker to follow a vehicle. Counts cover the mapped area. Cars and pedestrians are simulated.");N("#status").onclick=()=>Gf(go?"Recorded HSL service on 13 December 2026. Passengers are simulated. Open the map without the ride parameter for live service.":ya?"Recorded HSL route 19 approach to Kauppatori. Open the map without the crossing parameter to return to live service.":ms?"Live HSL positions via Digitransit HFP. Positions are buffered by three seconds for smooth motion.":"Replaying recorded HSL positions from 13 December 2026 while connecting to the live feed.");N("#search").onclick=()=>{N("#finder").hidden=!N("#finder").hidden,N("input").focus(),g1()};N("input").oninput=g1;function Of(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*G/Y)),.12,.064,8.6],["Railway clock",190.34,361.61,Y<G?58:52,.415,Y<G?.71:.88,38.3],["Station forecourt",141,405,30,Y<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,Y<G?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,Y<G?24:15,1.29,.155,1.62],["Station lantern bearers",Y<G?124.65:125.76,401.67,Y<G?11.6:10.8,-.34,Y<G?.78:.91,8.52],["Station · Hall windows",191.45,348.35,Y<G?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,Y<G?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,Y<G?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,Y<G?361.59:361.66,Y<G?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,Y<G?361.72:361.66,Y<G?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,Y<G?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,Y<G?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,Y<G?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,Y<G?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",Y<G?238.25:235,Y<G?419.45:420,Y<G?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2]]}function Xf(e,t,o,a,n,s){Gn=!1,rn(""),fe=e,de=t,ge=o,wa=s?{x:e,z:t,height:s}:null,a!==void 0&&(ue=a),Me=n??(a===void 0?.76:.39),On=-1/0}function g1(){const e=N("input").value.toLowerCase(),t=N("#results");t.replaceChildren();const o=document.createDocumentFragment(),a=e.trim();for(const[n,s,i,r=1200,l,f,c=0]of[["Central Station",153,337,203,.43],["Helsinki Cathedral",731,402,245,.14],["Market Square",783,760,435,1.96],["South Harbour",925,858,340,.42,.235],...Of(),["Station platforms",105,118,120,3.48,.29],["Olympic Stadium",-683,-1450,435,.6,.48],["Hietalahti Market Hall",-522,1264,195,2.45,.41],["Kaapelitehdas",-1996,1438,320,-1.5,.4],["Esplanadi",460,740,368,1.48],...Sf().map(([,...d])=>d),...Cf.map(([,...d])=>d),..._f.map(([,...d])=>d),...Yf]){if(!n.toLowerCase().includes(a))continue;const d=document.createElement("button");d.className="place",d.textContent=n,d.onclick=()=>{Xf(s,i,r,l,f,c),N("#finder").hidden=!0},t.append(d)}for(let n of ut.filter(s=>(s.mode+" "+s.line+" "+s.to).toLowerCase().includes(e)).sort((s,i)=>+(String(i.line).toLowerCase()===a)-+(String(s.line).toLowerCase()===a)||s.line.localeCompare(i.line,"fi",{numeric:!0})).slice(0,60)){const s=document.createElement("button"),i=document.createElement("b");i.textContent=n.line,i.style.color=pa[n.mode],s.dataset.mode=n.mode,s.append(i,n.to),s.onclick=()=>{rn(""),Wo(n.id),je=!0,u1(n),N("#finder").hidden=!0},a&&String(n.line).toLowerCase()===a?o.append(s):t.append(s)}t.prepend(o),t.children.length||(t.textContent="No matching vehicles")}window.onkeydown=e=>{e.target.tagName!=="INPUT"&&(e.key==="ArrowLeft"&&Ws(-1),e.key==="ArrowRight"&&Ws(1),e.key==="ArrowUp"&&(Me=Ts(Me,.08)),e.key==="ArrowDown"&&(Me=Ts(Me,-.08))),e.key==="Escape"&&(N("#finder").hidden=N("#source").hidden=!0,Wo(null))};const Pm=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",hour:"2-digit",minute:"2-digit",second:"2-digit"}),Fn=new U;function L0(e,t,o=4,a={}){return Fn.set(e,ne?0:Q(e,t)+o,t).project(te),a.x=(1+Fn.x)*Y/2,a.y=(1-Fn.y)*G/2,a.visible=Fn.z<1&&Fn.z>0,a}const Yf=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...ci(t,o)]),Cm=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...ci(t,o)]);function Hf(e){return!ne&&X<850&&e.mode!=="metro"}let F0=!0;const Dn=[],qn=[],Yi=[],D0=[],E0=[],Hi=new Set,Tm={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},Zi=new Map;function _m(e){let t=Zi.get(e);return t===void 0&&(t=Math.max(18,W.measureText(e).width/2+10),Zi.size>=1024&&Zi.clear(),Zi.set(e,t)),t}function dc(e,t,o,a,n,s){var r;const i=E0[r=la.length+qn.length]??(E0[r]={});i.x=t,i.y=o,i.w=a,i.h=s,i.id=n,e.push(i)}function Im(e,t){var s;if(Ut||tt!==null||en!==null){F0||(W.clearRect(0,0,Y,G),la.length=0,Hi.clear(),F0=!0);return}if(F0=!1,W.clearRect(0,0,Y,G),W.textAlign="center",W.textBaseline="middle",Yi.length=0,X>720){W.font=ne?"bold 13px Arial":"600 11px Arial",W.letterSpacing="2.6px",W.fillStyle=ne?"#2c4151":"#f1f7ffcc",W.shadowColor="black",W.shadowBlur=ne?0:5;for(let[i,r,l]of ne?Yf:Cm){let f=L0(r,l,35);f.visible&&(ne||W.fillText(i,f.x,f.y),Yi.push({...f,name:i}))}W.shadowBlur=0,W.letterSpacing="0px"}e&&hm(W,L0,e,pa[t.mode],X,Hf(t)),la.length=Dn.length=qn.length=0;const a=Math.max(130,X*1.35)**2,n=Fe.smoothstep(X,215,285);for(let i of ut){if(Ja&&i.mode!==Ja)continue;const r=(i.x-fe)**2+(i.z-de)**2;if(!ne&&i.id!==Mt&&r>a)continue;const l=D0[s=Dn.length]??(D0[s]={p:{},v:null}),f=L0(i.x,i.z,4,l.p);if(!f.visible||f.x<0||f.x>Y||f.y<0||f.y>G||X<220&&i.id!==Mt&&i.mode!=="metro"&&$5(te.position,i.x,Q(i.x,i.z)+4,i.z,ps)||(l.priority=i.id===Mt?2:Number(Hi.has(i.id)),l.opacity=ne||i.id===Mt?1:1-Fe.smoothstep(r/a,.62,1),l.opacity<.05))continue;l.v=i,Dn.push(l);const c=pa[i.mode];if(W.globalAlpha=l.opacity,ne||i.mode==="metro"){const d=ne?3.5:i.id===Mt?9:6;W.fillStyle=ne?Tm[i.mode]:c,W.strokeStyle="white",W.lineWidth=ne?1:2,W.beginPath(),W.arc(f.x,f.y,d,0,Math.PI*2),W.fill(),W.stroke(),dc(qn,f.x,f.y,d+3,i.id,d+3);continue}n&&(W.globalAlpha*=n,W.fillStyle=c,W.shadowColor=c,W.shadowBlur=10,W.beginPath(),W.arc(f.x,f.y,4,0,7),W.fill(),W.shadowBlur=0,W.fillStyle="white",W.beginPath(),W.arc(f.x,f.y,2,0,7),W.fill())}if(W.globalAlpha=1,ne){W.save(),W.font="bold 13px Arial",W.letterSpacing="2px",W.lineWidth=3.5,W.lineJoin="round",W.strokeStyle="#ffffffed",W.fillStyle="#233847";for(const i of Yi){const r=c=>qn.reduce((d,u)=>d+ +(Math.abs(u.x-i.x)<55&&Math.abs(u.y-i.y-c)<12),0);let l=0,f=r(0);for(const c of[-18,18,-34,34]){if(!f)break;const d=r(c);d<f&&(f=d,l=c)}i.y+=l,W.strokeText(i.name,i.x,i.y),W.fillText(i.name,i.x,i.y)}W.restore()}Hi.clear(),Dn.sort((i,r)=>r.priority-i.priority||r.p.y-i.p.y),W.font="bold 14px Arial";for(let{v:i,p:r,opacity:l}of Dn){const f=pa[i.mode],c=i.id===Mt;let d=r.x,u=r.y-(c&&i.mode!=="metro"?Math.max(57,Math.min(G*.32,G*fo(i.mode)[0]*.63/X)):37),h=_m(i.line);!c&&(Yi.some(p=>Math.abs(p.x-d)<h+52&&Math.abs(p.y-u)<24)||la.some(p=>Math.abs(p.x-d)<h+p.w+(X>5e3?62:16)&&Math.abs(p.y-u)<(X>5e3?85:51)))||u<20||d<h||d>Y-h||!c&&(u<100&&(d<280||d>Y-285)||u>G-110&&Math.abs(d-Y/2)<340||d>Y-96&&Math.abs(u-G/2)<238)||(W.globalAlpha=l,Hi.add(i.id),dc(la,d,u,h,i.id),W.strokeStyle=f,W.lineWidth=1.6,W.beginPath(),W.moveTo(d,u),W.lineTo(d,i.mode==="metro"?r.y-6:Fe.lerp(u+22,r.y,n)),W.stroke(),W.shadowColor="#030819",W.shadowBlur=ne?3:9,W.shadowOffsetY=3,W.beginPath(),W.roundRect(d-h,u-13,h*2,26,9),W.fillStyle=c?f:"#091526",W.fill(),W.shadowBlur=W.shadowOffsetY=0,W.strokeStyle=c?"white":f,W.stroke(),W.fillStyle=c?"#071221":"white",W.fillText(i.line,d,u+1))}W.globalAlpha=1,la.push(...qn)}const gs=Nh(ke,Le,N("#portrait")),et={};let On=-1/0,R0,j0=0,U0=0,q0={angle:0,lift:0},Fa=0;function Fr(e){var _,L,E,V;const t=tt!==null||je||Kt.size>0||We!==null||Math.abs(X-ge)>.001*X||Zt(e),o=_r.rate(e,t,X);if(document.hidden||!_r.ready(e,o)){requestAnimationFrame(Fr);return}ve==null||ve.begin(e,o),ui.step(e-Fa),tt===null?R0=void 0:R0??(R0=e);const a=tt!==null&&(tt>0||rm()||e-R0>3200),n=Mm(e,a&&!document.hidden);tt!==null?(tt+=n,[fe,de,X,Me,ue]=U5(tt),X*=Fo(.85*G/Y,1,1.85),ge=X):X+=(1-Math.exp(-11.9*Math.min(.09,(e-Fa)*.001)))*(ge-X);const s=vm(e);if(ut=s.vehicles,ms=s.online,ve==null||ve.mark(3),Tr&&ut.length&&(Tr=!1,Wo(go||ut[0].id),gi(!!go||ya&&dt.get("view")==="deck",bm,Ff),X=ge),(e-I0>500||!I0)&&(I0=e,s.time)){N("time").textContent=Pm.format(s.time*1e3),N("#status").textContent=ms?"Live":"Replay",N("#status").classList.toggle("live",ms);for(let j of N("nav").children)j.lastChild.textContent=ut.filter(R=>!j.dataset.mode||R.mode===j.dataset.mode).length}let i=ut.find(j=>j.id===Mt);Mt&&!i&&Wo(null);const r=dm(i),l=Math.floor(e/250);if(i){if(N("#chase").hidden=i.mode==="metro",N("#cab").hidden=!["bus","tram","train"].includes(i.mode),N("#seat").hidden=N("#cab").hidden,N("#alongside").hidden=N("#cab").hidden&&i.mode!=="ferry",je){if(Ut&&!lt&&!(Be&&(i.mode==="ferry"||i.mode==="train"))){const R=-i.angle*Math.PI/180,B=(i.mode==="ferry"?R+Vf():Be&&fi?R-Df:W5(Be?R-2.225:R,ue,ge,fm(i.x,i.z,ge,Be),Be?(H,he)=>Number.isFinite(ps(i.x+H,i.z+he)):void 0))-ue,K=Math.atan2(Math.sin(B),Math.cos(B)),ee=Fo((e-Fa)*.001,0,.1);ue+=Fo(K*(1-Math.exp(-ee*5)),-1.7*ee,1.7*ee)}if(fe=i.x,de=i.z,Ut&&!Be&&i.mode==="train"){const R=-i.angle*Math.PI/180,O=((_=i.railOffsets)==null?void 0:_[2])??0;fe+=Math.sin(R)*24+Math.cos(R)*O,de+=Math.cos(R)*24-Math.sin(R)*O}}(fc!==l||!N("#line").textContent||N("#line").dataset.id!==i.id)&&(fc=l,N("#line").dataset.id=i.id,N("#line").textContent=Mr[i.mode]+"  "+i.line,N("#line").style.color=pa[i.mode],N("h2").textContent=i.to,N("p").textContent=(i.speed==null?"—":Math.round(i.speed*3.6))+" km/h   ·   Vehicle "+i.id+(lt?i.mode==="train"?" · Simulated carriage":" · Simulated driver":r?" · Estimated route":""));const j=je?"Stop following":"Follow vehicle";N("#follow").textContent!==j&&(N("#follow").textContent=j)}fe=Fo(fe,jo[0]+100,jo[1]-100),de=Fo(de,jo[2]+100,jo[3]-100),(X>2700||ge>=Za)&&jf();const f=X>=Za+(ne?0:100)&&!!Vs;f!==ne&&(ne=f,document.body.classList.toggle("regional",ne),On=-1/0),ne&&Vs(fe,de,X,ue,Y,G);const c=Be&&(i==null?void 0:i.mode)==="train",d=c&&!lt,u=Be&&(i==null?void 0:i.mode)==="ferry",h=(Tt||c&&lt)&&i&&gs.ready(i.mode)&&X<105,p=d?54:h?Y<G?86:74:45;te.fov!==p&&(te.fov=p,te.near=h||d?.169:1,te.updateProjectionMatrix());const m=!h&&!d&&!u&&Mt&&!ne&&Y<660&&G>Y?Math.min(G*.19,154):0;m&&!((L=te.view)!=null&&L.enabled)?te.setViewOffset(Y,G,0,m,Y,G):!m&&((E=te.view)!=null&&E.enabled)&&te.clearViewOffset();const x=!je&&!Ut&&tt===null&&X<600;if(Gn&&x&&X*Math.sin(Me)<70){const j=X*Math.cos(Me),R=fe+j*Math.sin(ue),O=de+j*Math.cos(ue);if(Math.abs(R-te.position.x)+Math.abs(O-te.position.z)>1e-5){const B=N5(te.position,R,O,ps,im);B&&(fe+=B.x-R,de+=B.z-O)}}Gn=x&&(Gn||Math.abs(ge-X)<.01);const y=ne?0:Q(fe,de),v=c?S4(i,fo(i.mode)[0],Q,Y<G,h?Tt?"seat":"window":Lf==="side"?"side":"roof"):u?k4(i,qe.value,y):lt&&i?z4(i,fo(i.mode)[0],Y<G,Q,h):null;v&&(ue=v.yaw),q0=c||u||h?{angle:v.pitch,range:v.distance,lift:0}:B5(fe,de,ue,(v==null?void 0:v.pitch)??Ns(),(v==null?void 0:v.distance)??X,je,(j,R)=>Math.max(0,ps(j,R,!!je)-y),q0,(e-Fa)*.001,(j,R)=>(je?Q:sm)(j,R)-y);const g=1-Math.exp(-.01046*Math.min(90,e-Fa));Fa=e;const{angle:w,range:b}=q0;te.position.set(fe+b*Math.cos(w)*Math.sin(ue),y+b*Math.sin(w),de+b*Math.cos(w)*Math.cos(ue));const z=T2(wa,fe,de,b);qa+=(z-qa)*g,Math.abs(qa-z)<.001&&(qa=z);const A=Be?-i.angle*Math.PI/180:0,P=v?0:Be&&fi?1.6-fo(i.mode)[0]/2:Be?G5(ue-A,b*Math.cos(w),Y/G,fo(i.mode)[0],i.mode==="bus"?3.37:fo(i.mode)[1],i.mode==="bus"?.34:.65):0;v?te.lookAt(fe+v.aim.x,y+v.aim.y,de+v.aim.z):te.lookAt(fe+Math.sin(A)*P,y+(Be?1.35:Ut?i.mode==="ferry"?4.1:1.8:qa),de+Math.cos(A)*P),te.updateMatrixWorld(),ve==null||ve.mark(4),e-On>180&&(lm(fe,de,so,ne?X:Math.min(X,Za-1),te,Le),On=e),ve==null||ve.mark(5);const k=v?Math.atan2(te.position.x-fe-v.aim.x,te.position.z-de-v.aim.z):ue;N("#north svg").style.transform="rotate("+k+"rad)";const M=ne||Me>1.5?"3D":"2D";N("#tilt").textContent!==M&&(N("#tilt").textContent=M);let S=b*.828/G,I=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(j=>j/S>45)||1e3;const D=Math.round(I/S)+"px";N("#scale").style.width!==D&&(N("#scale").style.width=D);const C=I<1e3?I+" m":I/1e3+" km";N("#scale").textContent!==C&&(N("#scale").textContent=C),ne||ve==null||ve.gpu();let T;if(!ne){T3(et,fe,de,b,te.position),P2(et.x,et.z,et.range),Mf(et.x,et.z,et.range,Rs);const j=v5(et.x,et.z,et.range,e*.001,te.position);T=ym(et.x,et.z,et.range,e*.001,ut,te.position,j)}wm(e,te,ut,h,ne,T),ne||cu(et.x,et.z,et.range,so,Le.domElement.height),ne||i4(Le,ke,fe,de,X,Hs()),ve==null||ve.mark(6);const F=lt&&!h&&!u&&!c&&v;if(P4(Le,ke,F?fe+v.aim.x:fe,F?de+v.aim.z:de,X,so,e,je&&i&&!ne&&i.mode!=="metro",!!F),gs.instruments(h||(i==null?void 0:i.mode)==="train"&&X<105?i:null,r,l*.25),gs(ut,Ja,i,fe,de,X,h,te),xm(!Ut&&r&&Hf(i)?r:null,i&&pa[i.mode],Le.domElement.height/G),ve==null||ve.mark(7),ne||(e4(ut,Ja,fe,de),id(Le,ke,te,X,so,e,Ut&&(i==null?void 0:i.mode)==="ferry"),Q3(Le,ke,te,X,so,e),Dd(Le,ke,te,so)),ve==null||ve.mark(8),Im(r,i),ve==null||ve.mark(9),ve==null||ve.finish(ne,X),e>2700&&!ne){const j=Ef.sample(e,o<60);j!==so&&!Zt()&&(so=j,qf())}if(++j0&&e-U0>1e3){const j=Math.round(j0*1e3/(e-U0));N("#fps").textContent=j+" FPS"+(o<=15?" · idle":""),e>2e3&&(!vs||!Lr||!h1)&&!ne&&((V=window.requestIdleCallback)==null||V.call(window,km)),!a0&&e>5e3&&j>=11&&o===12&&X<1750&&!ne&&!Zt()&&S3(fe,de,X,()=>!document.hidden&&!Zt()&&tt===null&&!je&&!ne),j0=0,U0=e,!N("#finder").hidden&&!N("#results").children.length&&g1()}requestAnimationFrame(Fr)}if(!d1&&!ya&&!go&&(qs==="day"||qs==="night")){const e=dt.get("view"),t=Of(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks"],a=Af?Sf():Pf?Cf:Tf?_f:null,n=a?(a.find(([s])=>s===e)??a[0]).slice(1):t[o.indexOf(e)]??t[0];Xf(...n.slice(1)),X=ge,qa=T2(wa,fe,de,X)}Ic().then(()=>{Le.extensions.has("KHR_parallel_shader_compile")&&Le.compileAsync(ke,te).catch(()=>{}),S5(ke),Td(ke),zr=w4(ke),ke.add(s4()),requestAnimationFrame(Fr)});export{Ee as a,Br as b};
