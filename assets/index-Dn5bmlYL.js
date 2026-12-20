const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/harbour-layer-BIrUOggX.js","assets/ais-feed-CrXzDH7w.js","assets/core-p8pmgOef.js","assets/doorway-BAp6Yra8.js","assets/three-DsUvJ50G.js","assets/vehicle-model-BB9quXQa.js","assets/market-front-qM6lOQA1.js","assets/temporal-C8U9Kimb.js","assets/ortho-stream-B6T9C17M.js","assets/street-sound-6_z2Hpz4.js","assets/traffic-ahead-CFqBEGo-.js","assets/harbor-meshes-2JxLKpsb.js","assets/mesh-sphere-DSP8yTmR.js","assets/landmark-meshes-Bu3THBvN.js","assets/facade-close-NcvfYpGH.js","assets/vehicle-radio-CPy_jWmo.js","assets/overview-BGA4eOVN.js","assets/overview-B-YMMjus.css","assets/ride-exit-BHC_UKHz.js","assets/boarding-B1zrVEIk.js","assets/central-platforms-BSLVLBCN.js","assets/stop-search-BkRH7C2M.js","assets/ride-exit-CGxFegrA.css","assets/departures-D0v2GQwr.js","assets/service-notices-B_fTOWTd.js","assets/api-client-DMAoOXTe.js","assets/service-notices-UTZAuSDg.css","assets/transit-endpoint-Dm1_vx67.js","assets/stop-register-1iY-BdI3.js","assets/walk-hud-O0PVjoZs.js","assets/walk-hud-bWyNb1j6.css","assets/touch-stick-CnT2kEV0.js","assets/touch-stick-mHNZr24E.css","assets/rail-board-BoZnyiXk.js","assets/rail-board-DDWPKHB8.css","assets/finder-DvCKn1qv.js","assets/places-bvXgKc6q.js","assets/map-pin-BCLdbrhE.js","assets/finder-Bfaym5OY.css","assets/recorder-BRejO11J.js","assets/recorder-2Zk5ibc7.css","assets/excursions-i9EssGpv.js","assets/excursions-DpbRK_QY.css","assets/bus-transfer-LKgE9X4D.js"])))=>i.map(i=>d[i]);
import{c as De,W as Vm,S as zl,U as kl,t as Bm,r as ge,a as wa}from"./three-DsUvJ50G.js";import{cv as bo,b as vo,K as _t,ai as qc,am as jc,aa as Le,an as ze,ac as he,a8 as O,aN as Wm,M as ye,a9 as $t,cj as Oi,g as F,au as Vc,cb as so,V as Bt,a as ro,ct as Oe,ap as w0,cp as b0,D as ct,I as Jo,a0 as ph,bc as Gi,az as Mo,L as Fn,cE as Nm,cF as $m,b0 as yo,cg as Ge,C as dt,cx as Yt,ci as Om,cG as Gm,ax as M0,a_ as Do,cf as Ot,cH as Un,cI as Xm,ab as ve,cr as Kt,cJ as Bc,cK as Xe,cs as ft,cL as Hm,ck as Ei,cz as Ym,cy as mh,cl as Km,cM as Wc,cu as Ri,b3 as Zm,cq as qn,cN as Ya,cO as Qm,aX as vh,cP as Jm,ch as Eo,f as e4,aj as t4,bN as o4,ah as gh,ca as a4,cQ as yh,cR as xh,c2 as n4,S as wh,cS as i4,aW as z0,cT as s4,cU as k0,cC as Sd}from"./core-p8pmgOef.js";import st from"/hsl-3d/assets/data-c755f25245533ac3153ee156.js";import{s as rt,e as xn,d as Fs,u as kt,c as r4,o as l4,h as c4,w as f4,p as ac,t as Fi,f as ns,g as d4,j as u4,k as is,r as Ad,i as h4,m as p4,n as m4,q as v4,v as Pd,x as g4,y as ma,l as y4,z as x4,A as w4,B as no}from"./vehicle-model-BB9quXQa.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const b4="modulepreload",M4=function(e){return"/hsl-3d/"+e},_d={},je=function(t,o,n){let a=Promise.resolve();if(o&&o.length>0){let r=function(c){return Promise.all(c.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=r(o.map(c=>{if(c=M4(c),c in _d)return;_d[c]=!0;const f=c.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":b4,f||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),f)return new Promise((u,m)=>{d.addEventListener("load",u),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return a.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})};function z4(e,t,o,n,a=()=>je(()=>import("./harbour-layer-BIrUOggX.js").then(i=>i.b),__vite__mapDeps([0,1,2]))){const[i,r]=o(60.16,24.96);let s,l,c,f=!1,h=1/0,d=0;function u(){var x;return(x=s==null?void 0:s.dismiss)==null?void 0:x.call(s)}function m(x,w,b,M){return s==null?void 0:s.inspect(t,x,w,b,M)}function p(x){return u(),f=!1,h=1/0,s??(s=x(e,o)),s.explicit=s.panel=!0,s}function g(){s==null||s.dispose(),s=null,h=1/0}function v(){f=!0,g()}function y(x,w,b,M,A,S){if(f)return;const z=(A-i)**2+(S-r)**2,k=!M&&z<(s?7200**2:4700**2);if(c=k&&b,!s){if(!k||!b||l||x<d||x<6e3)return;l=a().then(({harbourLayer:P})=>{c&&!f&&!s&&(s=P(e,o)),n()}).catch(()=>{d=performance.now()+6e4}).finally(()=>{l=null});return}if(s.panel||k&&(b||s.explicit))h=1/0;else if(h===1/0)h=x+3e4;else if(x>=h)return g();M?u():s.update(t,w)}return{enable:p,off:v,update:y,inspect:m,dismiss:u}}function bh(e,t,o=document,n=window){let a=!1,i=!1,r=!1;function s(){const l=a||i||o.hidden;r!==l&&(r=l,r?e():t==null||t())}o.addEventListener("visibilitychange",s),o.addEventListener("freeze",()=>{a=!0,s()}),o.addEventListener("resume",()=>{a=!1,s()}),n.addEventListener("pagehide",()=>{i=!0,s()}),n.addEventListener("pageshow",()=>{i=!1,s()}),s()}const nc=[2558.06,2825.84],S0=Math.atan2(.0609,.99814),Cd=Math.cos(S0),Td=Math.sin(S0);function Mh(e,t){const o=e-nc[0],n=t-nc[1];if(Math.abs(o)>6||n<-5||n>24)return-1/0;const a=Math.abs(o*Cd+n*Td),i=n*Cd-o*Td;if(i<-4||i>23.2||a>3.42)return-1/0;if(i<-.4||i>19.85)return 1/0;if(i<6.13)return 9.5;const r=2.45-.4;return a<r?6.04+Math.sqrt(r*r-a*a):-1/0}const zh=863.6,kh=898.6,ic=.974,sc=.2266,ww=[[15.8,36,55],[-11.8,-2.5],[73,86],[-25]];function bw(e,t){for(const o of e){const n=o===-25?-29:o<0||o>70?-17:3,a=o===-25?128:o<0||o>70?76:55;for(let i=n;i<=a;i+=17){const r=o===-11.8?o+Math.max(0,i-34)*.05:o;t(zh+ic*r+sc*i,kh-sc*r+ic*i)}}}function k4(e,t){if(e<-393||e>-250||t<-2817||t>-2686)return!1;const o=e+1216-zh,n=t+3648-kh,a=o*ic-n*sc,i=o*sc+n*ic;return a>-27&&a<88.5&&i>-44&&i<57}const Sh=new Set(["board","alight","side_trips","loads","touch","walk","fly","search","watch","planner","route","no_route","route_error","ride","bus","tram","train","ferry","photo","album","derby","spotting","lost","quiz","inspect","print","music","radio","skyline_under_2s","skyline_2_to_5s","skyline_over_5s","active_under_30","active_30_to_49","active_50_plus","live","context_lost","script_error"]),S4=new Set([...Sh].filter(e=>!/^(loads|touch|live|active_|skyline_|context_lost|script_error)/.test(e))),A0=!navigator.webdriver&&location.origin==="https://jussisaurio.github.io",rc="hsl-counts-off",d1=navigator.globalPrivacyControl===!0||navigator.doNotTrack==="1";function Nc(){try{return A0&&!d1&&!localStorage.getItem(rc)}catch{return!1}}let xo=Nc(),or;const Sl=new Set,Us=new Set;let P0,Ah,Mi,qs,u1,zi=[];const A4=[15,60,300,600];function Ph(){return Math.floor((qs+(Mi==null?0:performance.now()-Mi))/1e3)}function Vt(e){if(!(!xo||!Sh.has(e))){if(S4.has(e))zi.push([Ph(),e]);else if(Sl.has(e))return;Sl.has(e)||(Sl.add(e),Us.add(e)),or??(or=setTimeout(ar,15e3)),zi.length>=16&&ar()}}function lc(){if(clearTimeout(u1),!xo)return;const e=performance.now();Mi!=null&&(qs+=e-Mi),Mi=document.hidden?void 0:e;const t=A4.find(o=>o*1e3>qs);t&&!document.hidden&&(u1=setTimeout(()=>{lc(),ar("visible")},Math.ceil(t*1e3-qs)))}function _h(){if(xo){if(!crypto.randomUUID){xo=!1;return}P0=crypto.randomUUID(),qs=Ah=0,lc(),Vt("loads"),matchMedia("(pointer:coarse)").matches&&Vt("touch")}}function Ch(){xo=Nc(),clearTimeout(u1),clearTimeout(or),or=Mi=P0=void 0,zi=[],Us.clear(),Sl.clear(),h1=!1,_h()}function ar(e="actions"){if(clearTimeout(or),or=void 0,!xo||!Nc()||!Us.size&&!zi.length&&e==="actions")return;const t=JSON.stringify({id:P0,seq:Ah++,seconds:Ph(),state:e,counts:[...Us].sort(),path:zi});Us.clear(),zi=[],fetch("https://hsl-3d-journey.hsl3d.workers.dev/api/counts?api=1",{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:!0,body:t}).catch(()=>{})}A0&&(_h(),document.addEventListener("visibilitychange",()=>{lc(),document.hidden&&ar("hidden")}),window.addEventListener("pagehide",e=>{xo&&(lc(),e.persisted||ar("exit"))}),window.addEventListener("error",()=>Vt("script_error")),document.addEventListener("webglcontextlost",()=>Vt("context_lost"),!0),document.addEventListener("click",e=>{var o,n;const t=(n=(o=e.target).closest)==null?void 0:n.call(o,"#excursion .trip-row");t&&(Vt("side_trips"),Vt(t.dataset.go))},!0),window.addEventListener("storage",e=>{(e.key===rc||e.key===null)&&xo!==Nc()&&Ch()}));let h1=!1;function P4(e,t){if(!xo||(t&&Vt("live"),h1||document.hidden||performance.now()<3500))return;const o=performance.getEntriesByName("hsl-skyline")[0];o&&(h1=!0,Vt(o.startTime<2e3?"skyline_under_2s":o.startTime<5e3?"skyline_2_to_5s":"skyline_over_5s"),Vt(e<30?"active_under_30":e<50?"active_30_to_49":"active_50_plus"))}function _4(e){if(!A0)return;const t=document.createElement("button"),o=document.createElement("small");function n(){t.textContent="Usage counts · "+(xo?"On":d1?"Off by browser":"Off"),t.setAttribute("aria-pressed",String(xo))}t.disabled=d1,t.onclick=()=>{try{xo?localStorage.setItem(rc,"1"):localStorage.removeItem(rc),Ch(),n()}catch{t.disabled=!0}},n(),o.textContent="A random ID links actions, visible time, speed and errors within this page load. No search text, locations or personal IDs are sent. A daily secret helps estimate distinct IPs without saving addresses or individual hashes. We keep visits and totals for 30 days.",e.append(t,o)}const Ld=36e5,C4=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let Id;const cn=new Map;function _0(e){const t=Math.floor(e/Ld);if(!cn.has(t)){Id??(Id=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"}));let o,n;for(const a of Id.formatToParts(t*Ld))a.type==="weekday"&&(o=C4.indexOf(a.value)),a.type==="hour"&&(n=Number(a.value));cn.size>=24&&cn.delete(cn.keys().next().value),cn.set(t,{hour:t,day:o,h:n})}return cn.get(t)}function T4(e){const{h:t}=_0(e),o=n=>String(n).padStart(2,"0");return o(t)+":"+o(Math.floor(e/6e4)%60)+":"+o(Math.floor(e/1e3)%60)}function Th(e){for(const t of e)cn.set(t.hour,t)}const p1=[];function nr(e){let t=!0;function o(){t&&(e(),t=!1)}return p1.push(o),o}function Lh(){if(!p1.length)return;const e=()=>{p1.shift()(),Lh()};globalThis.requestIdleCallback?requestIdleCallback(e,{timeout:100}):setTimeout(e,0)}const q={value:!1};var lh;const An=new URLSearchParams((lh=globalThis.location)==null?void 0:lh.search).has("sunset"),C0=An?[-.68,.145,-.733]:[.72,1,.54],T0=`normalize(vec3(${C0.map(e=>e.toFixed(3)).join(",")}))`,L0=An?T0:"vec3(.53517,.743294,.401379)",Ih=An?`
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
`:"";class L4 extends bo{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Et=new L4;let m1=0;function $c(){m1++}Et.addEventListener("childadded",$c);Et.addEventListener("childremoved",$c);const I4=24;function Dh(){return q.value?18:34}const Ro=new F;function D4(e,t,o,n,a){const i=e.matrixWorld.elements,r=e.projectionMatrix.elements,s=1/r[0],l=1/r[5],c=Math.abs(i[9])+Math.abs(i[1])*s+Math.abs(i[5])*l;Ro.subVectors(e.position,t);const f=Math.abs(Ro.x*i[0]+Ro.y*i[1]+Ro.z*i[2]),h=Math.abs(Ro.x*i[4]+Ro.y*i[5]+Ro.z*i[6]),d=Math.abs(Ro.x*i[8]+Ro.y*i[9]+Ro.z*i[10]),u=(e.position.y-150)/c-d;return Math.max(o*(f/s+d),n*(h/l+d))<2*(a-2)*u}function E4(){}function R4({child:e}){e.updateMatrixWorld(!0),$c()}function F4(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=E4,e.addEventListener("childadded",R4),e.addEventListener("childremoved",$c)}let pe;function U4(){const e=new vo(1,1,{depthTexture:new qc(1,1,jc),minFilter:_t,magFilter:_t}),t=new Le;t.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));const o=new he(t,new O({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new $t},border:{value:0},cubic:{value:!1},toOld:{value:new ye},toNew:{value:new ye},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Wm}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new ye,view:new ye,stamp:-1/0,lens:new Vc,eye:new F,orientation:new Oi,previous:new ye,current:new ye,remaining:0}}function q4(e){pe!=null&&pe.borrowed&&pe.full===e&&(pe.version=-1)}function Al(e,t,o,n,a=null,i=!1,r=490){var z;pe||(pe=U4(),t.add(pe.copy));const{copy:s,target:l,projection:c,view:f}=pe,{width:h,height:d}=e.domElement,u=s.material.uniforms,m=!!a&&i,p=a?i?Dh():0:q.value?0:I4,g=h+2*p,v=d+2*p,y=a?h:g,x=a?d:v,w=pe.full===a&&pe.day===q.value&&pe.version===m1&&pe.border===p&&l.width===y&&l.height===x&&c.equals(o.projectionMatrix)&&n>=pe.stamp,b=w&&f.equals(o.matrixWorldInverse),M=p?pe.lens:o;if(p&&!b){M.copy(o,!1);const k=M.projectionMatrix.elements;k[0]*=h/g,k[5]*=d/v,k[8]*=h/g,k[9]*=d/v,M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),pe.current.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)}const A=i&&o.position.y>=500&&!((z=o.view)!=null&&z.enabled)&&(!!a||!q.value),S=A&&w&&!b&&pe.remaining>0&&n-pe.stamp<37&&Math.abs(pe.orientation.dot(o.quaternion))>.99999999&&pe.eye.distanceTo(o.position)*d*o.projectionMatrix.elements[5]<(a?2*(p-2):40)*(o.position.y-150)&&D4(o,pe.eye,h,d,p);if(u.fresh.value=!S,u.border.value=p,u.cubic.value=m&&q.value,S)pe.remaining--,u.toOld.value.multiplyMatrices(pe.previous,pe.current.invert()),u.toNew.value.copy(u.toOld.value).invert();else if(!b||n-pe.stamp>=r){pe.borrowed=m,pe.border=p,l.setSize(y,x),u.inverseSize.value.set(1/g,1/v),pe.remaining=A?2:0,pe.eye.copy(o.position),pe.orientation.copy(o.quaternion),pe.previous.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),pe.full=a,pe.day=q.value,pe.stamp=n,pe.version=m1,c.copy(o.projectionMatrix),f.copy(o.matrixWorldInverse);try{e.setRenderTarget(a||l),e.render(Et,M),a&&!m&&(e.setRenderTarget(l),u.image.value=a.texture,u.depths.value=a.depthTexture,s.visible=!0,e.render(s,o))}catch(k){throw pe.version=-1,k}finally{e.setRenderTarget(a),s.visible=!1,u.image.value=l.texture,u.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(l),u.image.value=a.texture,u.depths.value=a.depthTexture,s.material.uniformsNeedUpdate=!0),Et.visible=!1,s.visible=!0;try{return e.render(t,o),m?l:a}finally{Et.visible=!0,s.visible=!1}}const v1="/detail-index.pack",j4="/detail-compact.pack";function V4(e){return typeof e=="string"&&(e.startsWith("/city/walls/")||e.startsWith("/city/openings/")||e.startsWith("/roofs/survey/")||e.startsWith("/city/detail/")&&!e.endsWith(".json"))}function Eh(e,t,o=v1){let n;return function(){return n??(n=t(o).then(async i=>{if(!i.ok)throw Error("Detail index HTTP "+i.status);const r=await i.json();Object.assign(e,r)}).catch(i=>{throw n=void 0,i}))}}var ch;const js=((ch=st)==null?void 0:ch[v1])&&Eh(st,()=>Ce(De()?j4:v1));function B4(){js==null||js().catch(()=>{})}function zr(e){return!st||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(st[e]??e.slice(1))}let Rh=!0;queueMicrotask(()=>{Rh=!1});async function Ce(e,t){var a,i;Rh&&await Promise.resolve(),js&&!st[e]&&V4(e)&&((a=t==null?void 0:t.signal)==null||a.throwIfAborted(),await js(),(i=t==null?void 0:t.signal)==null||i.throwIfAborted());const o=zr(e),n=await globalThis.fetch(o,t);return!st||!n.ok||o===e||!o.endsWith(".pack")?n:new Response(n.body.pipeThrough(new DecompressionStream("gzip")))}const As=96,mf=As;function Fh(e,t=5,o,n){const a=o?o.length:e.length/t,i=n??new Float32Array(Math.ceil(a/mf)*6);for(let r=0,s=0;r<a;r+=mf){let l=1/0,c=1/0,f=1/0,h=-1/0,d=-1/0,u=-1/0;for(let m=r,p=Math.min(r+mf,a);m<p;m++){const g=(o?o[m]:m)*t;l=Math.min(l,e[g]),h=Math.max(h,e[g]),c=Math.min(c,e[g+1]),d=Math.max(d,e[g+1]),f=Math.min(f,e[g+2]),u=Math.max(u,e[g+2])}i[s++]=l-.1,i[s++]=c-.1,i[s++]=f-.1,i[s++]=h+.1,i[s++]=d+.1,i[s++]=u+.1}return i}function W4(e,t=!1,o,n=!1){const a=t?o??new Int8Array(e.length/5*4):o??new Float32Array(e.length/5*3);for(let i=0,r=0;i<e.length;i+=15){const s=e[i+5]-e[i],l=e[i+6]-e[i+1],c=e[i+7]-e[i+2],f=e[i+10]-e[i],h=e[i+11]-e[i+1],d=e[i+12]-e[i+2],u=l*d-c*h,m=c*f-s*d,p=s*h-l*f,g=Math.sqrt(u*u+m*m+p*p)||1,v=t?Math.round(127*u/g):u/g,y=t?Math.round(127*m/g):m/g,x=t?Math.round(127*p/g):p/g;for(let w=0;w<(n?1:3);w++)a[r++]=v,a[r++]=y,a[r++]=x,t&&(a[r++]=0)}return a}const Dd=827085640,N4=843862856,Ed=860640072,$4=877417288,vf=128,Rd=Uint16Array.from({length:216},(e,t)=>512|t%6|Math.floor(t/6)%6<<3|Math.floor(t/36)<<6);function O4(e,t=0,o){const n=new Uint8Array(e,t),a=new DataView(e,t);if(n.length<8&&!t)return e;const i=a.getUint32(0,!0),r=i===$4;if(!r&&i!==Ed&&i!==N4&&i!==Dd){if(t)throw Error("Missing survey stream");return e}const s=a.getUint32(4,!0);if(!s||s%3||s>(r?1.5:.5)*n.length)throw Error("Invalid survey size");const l=new Uint32Array(new ArrayBuffer(s*20),0,s*5),c=new Float32Array(l.buffer),f=new Float32Array(2),h=new Float32Array(2);let d=8;for(const u of[0,3]){const m=u===0?3:2,p=a.getUint32(d,!0),g=a.getUint32(d+4,!0);d+=8;const v=u===3&&(r||i===Ed),y=d+g;let x=y+(v?6*p+8*Math.ceil(p/vf):p*m*4);if(p>s||x>n.length)throw Error("Truncated survey");const w=new Uint32Array(p);let b=0,M=d,A=1;if(r&&(d+=s/3,d>y))throw Error("Truncated survey tags");if(r&&!u){let z=0,k=0,P=0;for(let _=0;_<l.length;_+=15){let T=Rd[n[M++]];if(!T)throw Error("Invalid survey tags");for(let L=_;L<_+15;L+=5,T>>>=3){const E=T&7;if(E){let U=L-E*5;if(E===5){let j=0,Z=0,G;do{if(d>=y||Z>21)throw Error("Invalid survey code");G=n[d++],j|=(G&127)<<Z,Z+=7}while(G&128);if(!j||j>b)throw Error("Invalid survey reference");U=w[b-j]}else if(U<0)throw Error("Invalid recent corner");l[L]=l[U],l[L+1]=l[U+1],l[L+2]=l[U+2]}else{if(b>=p)throw Error("Missing survey literal");const U=y+b;z=z+gf(n,U,p)|0,k=k+gf(n,U+4*p,p)|0,P=P+gf(n,U+8*p,p)|0,l[L]=z,l[L+1]=k,l[L+2]=P,w[b++]=L}}}if(b!==p||d!==y)throw Error("Invalid survey dictionary");d=x;continue}const S=new Uint32Array(m);for(let z=u;z<l.length;z+=5){let k=5,P;if(r){if(A===1&&(A=Rd[n[M++]],!A))throw Error("Invalid survey tags");k=A&7,A>>>=3}let _=-1;if(k===5){let T=0,L=0;do{if(d>=y||L>21)throw Error("Invalid survey code");P=n[d++],T|=(P&127)<<L,L+=7}while(P&128);if(T>b||r&&!T)throw Error("Invalid survey reference");T&&(_=w[b-T])}else if(k&&(_=z-5*k,_<u))throw Error("Invalid recent corner");if(_>=0)l[z]=l[_],l[z+1]=l[_+1],m===3&&(l[z+2]=l[_+2]);else{if(b>=p)throw Error("Missing survey literal");if(v){if(b%vf===0){const T=y+6*p+8*(b/vf);f[0]=a.getFloat32(T,!0),f[1]=a.getFloat32(T+4,!0)}for(let T=0,L=y+b;T<2;T++,L+=3*p){const E=n[L]|n[L+p]<<8,U=E>>>1^-(E&1);let j=n[L+2*p];if(j===255){j=0;let Z=0;do{if(x>=n.length||Z>28||(P=n[x++],Z===28&&P>15))throw Error("Invalid atlas correction");j|=(P&127)<<Z,Z+=7}while(P&128)}c[z+T]=h[T]+U*f[T],l[z+T]+=j>>>1^-(j&1),h[T]=Number.isFinite(c[z+T])?c[z+T]:0}}else for(let T=0,L=y+b;T<m;T++,L+=4*p){const E=n[L]|n[L+p]<<8|n[L+2*p]<<16|n[L+3*p]<<24;i===Dd?l[z+T]=E:l[z+T]=S[T]=S[T]+(E>>>1^-(E&1))}w[b++]=z}}if(b!==p||d!==y)throw Error("Invalid survey dictionary");d=x}if(d!==n.length)throw Error("Unexpected survey bytes");return l.buffer}function gf(e,t,o){const n=e[t]|e[t+o]<<8|e[t+2*o]<<16|e[t+3*o]<<24;return n>>>1^-(n&1)}const G4=843338568,Fd=96;async function X4({source:e},t){const o=await e.arrayBuffer();if(o.byteLength<Fd)throw Error("Short detail header");const[n,a,i,r]=new Uint32Array(o,0,4),s=Fd;if(n!==G4||i>1||!a||a%3||r!==Math.ceil(a/96)*6||s+8>o.byteLength||new DataView(o).getUint32(s+4,!0)!==a)throw Error("Invalid compiled detail");const l=new Float64Array(o,16,10);if(!l.every(Number.isFinite)||l[9]<0)throw Error("Invalid detail bounds");const c=new Float32Array(O4(o,s),0,a*5),f=Fh(c);return{vertices:c,normals:W4(c),boxes:f,bookshop:!!i,min:[l[0],l[1],l[2]],max:[l[3],l[4],l[5]],center:[l[6],l[7],l[8]],radius:l[9]}}let Gn,H4=0,yf=!1;const Xn=new Map;function Sa(e,t={},o){async function n(){const a=o&&await X4(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:a}:i}return yf||typeof Worker>"u"?n():new Promise((a,i)=>{const r=()=>n().then(a,i);if(!Gn){try{Gn=new Worker(new URL("/hsl-3d/assets/decode-map.worker-BDBPBNTJ.js",import.meta.url),{type:"module"})}catch{yf=!0,r();return}Gn.onmessage=({data:{id:l,image:c,mesh:f,error:h}})=>{const d=Xn.get(l);Xn.delete(l),h?d.reject(new Error(h)):d.resolve(f?{image:c,mesh:f}:c)},Gn.onerror=()=>{yf=!0,Gn.terminate();for(const l of Xn.values())l.fallback();Xn.clear()}}const s=++H4;Xn.set(s,{resolve:a,reject:i,fallback:r});try{Gn.postMessage({id:s,source:e,options:t,page:o})}catch{Xn.delete(s),r()}})}async function Uh(e,t){const o=await Ce(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const n=await Sa(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(n.close(),t.throwIfAborted()),n}const ki=[];let qh=-1/0,Ud=-1/0,qd=-1/0;function ir(e){qh=e+85}function Gt(e=performance.now()){return e<qh}function Y4(e=performance.now()){return Oc(e)||Gt(e)&&e<qd?!0:(qd=e+330,!1)}function g1(e){const t=ki[0];if(!t.opening&&Oc(e)||Gt(e)&&e-Ud<t.interval){requestAnimationFrame(g1);return}Ud=e,ki.shift().resolve(),ki.length&&requestAnimationFrame(g1)}function mt(e=125,t=!1){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(o=>{const n={resolve:o,interval:e,opening:t};t?ki.unshift(n):ki.push(n),ki.length===1&&requestAnimationFrame(g1)})}let I0=-1/0,sr=-1/0;function jh(e){ir(e),e-sr>120&&(I0=e),sr=e}function Oc(e=performance.now()){return e-sr<100&&e-I0<720}function Gc(e=performance.now()){return e-sr<2800}function K4(e=performance.now()){return e-sr<620&&e-I0<1450}function Aa(e,t,o,n=4){const a=new so,i=new AbortController;a.flipY=!1,a.anisotropy=n,a.addEventListener("dispose",()=>{var s;i.abort(),(s=a.image)==null||s.close()});async function r(){const s=await Ce(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await Sa(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await mt(),i.signal.aborted){l.close();return}a.image=l,a.needsUpdate=!0,o==null||o(a)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),a}const Z4=[1,2,0,3,4,5,0,2,3,4,0,5,2,3,0,4,5,1];function Q4(e){let t,o=1/0,n=1/0,a=0;for(let i=0;i<e.length;i+=8){if(e[i]>=0)continue;const r=~e[i]&3,s=e[i+1],l=e[i+3];let c;if(r===1)c=Z4[Math.round((1045.781-l)/3.6465)];else{if(r===2||e[i+6]<1.65||e[i+7]<2.3||(s-o)**2+(l-n)**2<6.2**2)continue;c=6+Math.abs(Math.round(s*13+l*7))%3,c===a&&(c=c===8?6:c+1),a=c,o=s,n=l}c&&(t??(t=new Uint8Array(e.length/8)),t[i/8]=c)}return t}let jd=0,xf;const wf={value:null};function J4(e){jd++||(xf=Aa("/city/prints.webp",!1,o=>{wf.value=o})),e.uniforms.prints=wf;function t(){e.removeEventListener("dispose",t),--jd||(xf.dispose(),xf=wf.value=null)}e.addEventListener("dispose",t)}const jr=32,Vr=[87,73,78,1];function Vh(e){if(!(e.byteLength%jr))return new Float32Array(e);const t=new Uint8Array(e);if(t.length%jr!==Vr.length||Vr.some((a,i)=>t[i]!==a))throw Error("Invalid window tile");const o=new Uint8Array(t.length-Vr.length);let n=Vr.length;for(let a=0;a<jr;a++){let i=0;for(let r=a;r<o.length;r+=jr)o[r]=i+=t[n++]}return new Float32Array(o.buffer)}const e5=10.68,t5=`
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
}`;function Bh(e,t){let o=0;for(let n=0;n<e.length;n+=8){const a=n+t,i=e[a],r=e[a+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(n!==o&&e.copyWithin(o,n,n+8),o+=8)}return e.subarray(0,o)}const bf=e=>Math.abs(Math.sin(e)*43758.5453)%1;function o5(e,t,o){return[bf(e*7+t*13+o*2),.21+.65*bf(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),bf(o*7+e*3)]}const jn={paneImage:{value:null},panePlane:{value:new Bt},paneRect:{value:new Bt}},kr=`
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
`;function Ga(e,t,o,n,a,i,r,s=1){const l=Math.hypot(o,n);o/=l,n/=l;const c=e*n-t*o;return{nx:o,nz:n,offset:e*o+t*n,left:c-a/2,right:c+a/2,bottom:i,top:r,density:s}}function Hn(e,t,o,n,a,i,r){const s=Math.sin(i),l=Math.cos(i);return Ga(e+r*s,t+r*l,s,l,o,n,a,.72)}const a5=[Hn(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),Hn(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),Hn(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),Hn(140.26,395.51,11.12,8.02,19.01,.054,1.05),Hn(177.3,382.35,35,4.57,13.95,.054,.4445),Hn(107.08,386.46,27.56,5,13.35,.054,.2805),Ga(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],y1=new Map;function rr(e,t){t!=null&&t.length?y1.set(e,t):y1.delete(e)}function n5(e){const t=new Map;for(let n=0;n<e.length;n+=8){const[,a,i,r,s,l,c,f]=e.subarray(n,n+8),h=Ga(a+.048*s,r+.048*l,s,l,c,i-f/2,i+f/2),d=Math.round(h.nx*2e3)+":"+Math.round(h.nz*2e3)+":"+Math.round(h.offset*10),u=t.get(d);if(!u){h.area=c*f,t.set(d,h);continue}u.left=Math.min(u.left,h.left),u.right=Math.max(u.right,h.right),u.bottom=Math.min(u.bottom,h.bottom),u.top=Math.max(u.top,h.top),u.area+=c*f}const o=[...t.values()];for(const n of o)n.density=Math.min(.83,n.area/((n.right-n.left)*(n.top-n.bottom)));return o}const Wh=new ro,cc=new ye,ss=new F,sa=new Float64Array(24),i5=new Float64Array(24);function s5(e){cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Wh.setFromProjectionMatrix(cc)}function r5(e,t){const{nx:o,nz:n,offset:a,left:i,right:r,bottom:s,top:l}=e,c=o*t.x+n*t.z-a;if(c<.38||c>104)return 0;const f=t.x*n-t.z*o;if(f<i-105||f>r+105||t.y>l+78)return 0;let h=sa,d=i5,u=8;sa[0]=sa[6]=i,sa[2]=sa[4]=r,sa[1]=sa[3]=s,sa[5]=sa[7]=l;for(const v of Wh.planes){const y=v.normal,x=y.x*n-y.z*o,w=v.constant+a*(y.x*o+y.z*n);let b=0,M=h[u-2],A=h[u-1],S=x*M+y.y*A+w;for(let k=0;k<u;k+=2){const P=h[k],_=h[k+1],T=x*P+y.y*_+w;if(S<0!=T<0){const L=S/(S-T);d[b++]=M+L*(P-M),d[b++]=A+L*(_-A)}T>=0&&(d[b++]=P,d[b++]=_),M=P,A=_,S=T}if(b<6)return 0;u=b;const z=h;h=d,d=z}let m=0,p,g;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let v=0;v<=u;v+=2){const y=h[v%u],x=h[v%u+1];ss.set(o*a+n*y,x,n*a-o*y).applyMatrix4(cc),v&&(m+=p*ss.y-g*ss.x),p=ss.x,g=ss.y,e.lo=Math.min(e.lo,y),e.hi=Math.max(e.hi,y),e.min=Math.min(e.min,x),e.max=Math.max(e.max,x)}return Math.abs(m)*.125*e.density*(1-Oe.smoothstep(c,65,104))}function l5(e,t,o,n){const{nx:a,nz:i,offset:r}=o,s=a*t.x+i*t.z-r,l=t.x*i-t.z*a;e.position.set(t.x-2*s*a,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-a,-i),0);const c=.11+.06*(o.hi-o.lo),f=.11+.06*(o.max-o.min),h=o.lo-c,d=o.hi+c,u=o.max+f,m=o.min-f;n.set(h,m,1/(d-h),1/(u-m)),e.near=s+.21,e.far=s+480;const p=e.near/s;e.projectionMatrix.makePerspective((l-d)*p,(l-h)*p,(u-t.y)*p,(m-t.y)*p,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const Vs=new Vc,Vd=new F;Vs.isGlazingCamera=!0;let x1,ra,Mf,Bd=-1/0,Wd=-1/0,Nd=-1/0;const Pl=new Bt,Nh=new Bt,w1=new ro;let Bs=!1;function c5(e,t,o,n){var y;Bs=!1;const{panePlane:a}=jn,i=e.position,r=De(),s=Math.min(60,n-Nd);Nd=n;const l=a.value.w;if(Pl.copy(a.value).w=0,t>155||i.y>94||o<.69){ra=null;return}s5(e);let c=0,f=0,h;function d(x){for(const w of x){const b=r5(w,i),M=b*(w===ra?1.26:1);w===ra&&(f=b),M>c&&(c=M,h=w)}}d(a5);for(const[x,w]of y1)x.visible&&((y=x.parent)!=null&&y.visible)&&d(w);const u=r?.065:.018;if(c<u){ra=null;return}if(h!==ra&&f>u&&Mf===q.value&&l>.03){Pl.w=Math.max(0,l-s/92);return}const m=h;m!==ra&&(Wd=n-(ra?0:136));const p=m!==ra||Mf!==q.value,v=Vd.distanceToSquared(i)<4e-4?r?82:32:r?32:12;return(p||n-Bd>=v)&&(ra=m,Mf=q.value,Bd=n,Vd.copy(i),l5(Vs,i,m,Nh),w1.setFromProjectionMatrix(cc.multiplyMatrices(Vs.projectionMatrix,Vs.matrixWorldInverse)),Bs=!0,x1??(x1=new vo(r?320:640,r?192:384,{minFilter:_t}))),Pl.set(m.nx,m.nz,m.offset,Oe.smoothstep(c,u,u*2.7)*Oe.smoothstep(n-Wd,0,136)),Bs?w1:null}function f5(e,t,o){const{paneImage:n,panePlane:a,paneRect:i}=jn;if(Bs){Bs=!1,a.value.w=0,i.value.copy(Nh);const r=e.getRenderTarget();n.value=null;try{o==null||o(w1),e.setRenderTarget(x1),e.render(t,Vs)}finally{o==null||o(),e.setRenderTarget(r),n.value=x1.texture}}a.value.copy(Pl)}const Mt=new w0(-1,1,1,-1,.5,2400),$h=new F(...C0).normalize();Mt.position.copy($h);Mt.lookAt(0,0,0);Mt.layers.set(1);const d5=new b0({side:ct,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),xe={sunScroll:{value:new $t},sunDepth:{value:null},sunMatrix:{value:new ye},sunParams:{value:new F(0,0,0)}},Ae=`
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
`;function u5(e,t,o,n,a){const i=e>0?8-e:0,r=t>0?8-t:0;e&&$d(i,0,Math.abs(e),8,o,n,a),t&&$d(Math.max(0,-e),r,8-Math.abs(e),Math.abs(t),o,n,a)}function $d(e,t,o,n,a,i,r){for(let s=t;s<t+n;){const l=s+i&7,c=Math.min(8-l,t+n-s);for(let f=e;f<e+o;){const h=f+a&7,d=Math.min(8-h,e+o-f);r(f,s,h,l,d,c),f+=d}s+=c}}let Br,Wr,Od,b1=850,Oh=!1,Ao,Ws=!0,M1,z1,ui;const Ba=new F,h5=Mt.quaternion.clone().invert();function Ka(){Ws=!0}function p5(e,t,o,n,a,i=!1){const r=xe.sunParams.value;if(r.z=q.value?1-Oe.smoothstep(a,850,1550):0,!r.z)return;const s=Oh&&a<b1;if(i&&Ao&&ui&&!s)return;if(!Ao){const m=De()?1024:2048;m===1024&&(b1=1300);const p=new qc(m,m,jc);p.wrapS=p.wrapT=Jo,p.compareFunction=ph,p.magFilter=p.minFilter=_t,Ao=new vo(m,m,{format:Gi,depthTexture:p}),r.x=1/m}const l=a<86||ui===160&&a<116,c=a>440||ui===1024&&a>=300,f=l?160:c?1024:448,h=f/8;Ba.set(o,18,n).applyQuaternion(h5);const d=Math.round(Ba.x/h)*h,u=Math.round(Ba.y/h)*h;!Ws&&!s&&M1===d&&z1===u&&ui===f||m5(e,t,d,u,f,a)}function m5(e,t,o,n,a,i){const r=xe.sunParams.value,s=a/8,l=(o-M1)/s,c=(n-z1)/s,f=!Ws&&a===ui&&a===1024&&Math.abs(o-Br)<=a&&Math.abs(n-Wr)<=a&&i>=b1&&Math.abs(Ba.z-Od)<400&&Math.abs(l)+Math.abs(c)===1;f||(Br=o,Wr=n,Od=Ba.z,Ba.set(o,n,Ba.z).applyQuaternion(Mt.quaternion),Mt.position.copy(Ba).addScaledVector($h,1200),Mt.updateMatrixWorld());const h=(o-Br)/s&7,d=(n-Wr)/s&7,u=o-Br-a/2,m=n-Wr-a/2,p=Ao.width/8;function g(b,M,A,S){Mt.left=u+b*s,Mt.bottom=m+M*s,Mt.right=Mt.left+A*s,Mt.top=Mt.bottom+S*s,Mt.updateProjectionMatrix()}function v(b,M,A,S,z,k){g(b,M,z,k),Ao.viewport.set(A*p,S*p,z*p,k*p),Ao.scissor.copy(Ao.viewport),Ao.scissorTest=f,e.setRenderTarget(Ao),e.render(t,Mt)}Ws=!1;const y=e.getRenderTarget(),x=t.overrideMaterial,w=t.background;try{t.background=null,t.overrideMaterial=d5,f?u5(l,c,h,d,v):v(0,0,0,0,8,8),g(0,0,8,8),xe.sunScroll.value.set(h/8,d/8),r.y=a/Ao.width*1.35,xe.sunMatrix.value.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),Oh=f,M1=o,z1=n,ui=a,xe.sunDepth.value=Ao.depthTexture}catch(b){throw Ws=!0,b}finally{e.setRenderTarget(y),t.overrideMaterial=x,t.background=w}}function Gd(e,t){const{width:o,height:n}=t;e.drawImage(t,0,0);const{data:a}=e.getImageData(0,0,o,n);for(let i=3;i<a.length;i+=4)a[i]=(a[i]-128)*2.008;return{data:new Uint8Array(a.buffer),width:o,height:n}}function v5(){var f,h,d;const e=new Mo(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Fn,e.magFilter=_t,e.needsUpdate=!0;const t="/facades.webp",o="/facades-small.webp";let n=!1,a=0,i;const r=(h=(f=globalThis.document)==null?void 0:f.getElementById)==null?void 0:h.call(f,"city"),s=e.image;function l(u,m){u.width<=e.image.width||(e.dispose(),i=m,e.image=u,e.source.dataReady=!0,e.needsUpdate=!0)}r&&typeof createImageBitmap=="function"&&(e.onUpdate=()=>{!i||e.image===s||(e.image.data=null,e.source.dataReady=!1)},r.addEventListener("webglcontextlost",()=>e.dispose()),r.addEventListener("webglcontextrestored",async()=>{if(e.image.data||!i)return;const u=i;e.image=s,e.source.dataReady=!0,e.needsUpdate=!0;try{const m=await createImageBitmap(u);try{const p=new OffscreenCanvas(m.width,m.height);l(Gd(p.getContext("2d"),m),u)}finally{m.close()}}catch{if(i!==u)return;n=!1,a=0,e.userData.upgrade()}}));function c(u){function m(){u===o?e.userData.upgrade():(n=!1,a=performance.now()+3e4)}function p(){new Nm().load(zr(u),g=>{const v=document.createElement("canvas");v.width=g.width,v.height=g.height,l(Gd(v.getContext("2d"),g))},void 0,m)}if(typeof OffscreenCanvas>"u")return p();Ce(u).then(g=>g.blob()).then(g=>{const v=new Worker(new URL("/hsl-3d/assets/facade.worker-BK1sIShR.js",import.meta.url),{type:"module"});v.onmessage=({data:y})=>{v.terminate(),y?l(y,g):p()},v.onerror=()=>{v.terminate(),p()},v.postMessage(g)}).catch(p)}return e.userData.upgrade=()=>{n||performance.now()<a||(n=!0,c(t))},(d=st)!=null&&d[o]&&De()?c(o):e.userData.upgrade(),e}const Pe=`
${Ih}
const vec3 sunVector = ${L0};
vec3 horizonColor(vec3 ray) {
 ${An?`if(daylight){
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
   ${An?`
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
`,Qe={value:0},pn={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new Bt)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function g5(e,t,o,n){let a=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,n-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(pn.ferries.value[a].set(i.x,i.z,-Math.sin(r),Math.cos(r)),pn.bends.value[a]=i.bend||0,pn.speeds.value[a]=Oe.smoothstep(i.speed||0,.35,5.6),++a===4)break}pn.boatCount.value=a}const Si={cloudDome:{value:null},domeReady:{value:!1}},Xc=`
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
  ${An?`if(daylight){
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
`,y5=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${Xc}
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
`;async function x5(){try{return await new Promise((e,t)=>{const o=new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"});o.onmessage=({data:n})=>e(n),o.onerror=o.onmessageerror=()=>{o.terminate(),t(Error("Sea worker unavailable"))}})}catch{const e=await Ce("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function w5(e){const t=new Mo(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Jo,t.generateMipmaps=!0,t.anisotropy=De()?1:2,t.magFilter=_t,t.minFilter=Fn,t.needsUpdate=!0,pn.waveField.value=t,x5().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let n=8125;for(let s=0;s<o.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,o[s]=n>>>24;const a=new Mo(o,256,256,Gi);a.wrapS=a.wrapT=Jo,a.generateMipmaps=!0,a.magFilter=_t,a.minFilter=$m,a.needsUpdate=!0;const i=De();Uh(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new so(s);l.wrapS=Jo,l.needsUpdate=!0,Si.cloudDome.value=l,Si.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new he(new yo(2,2),new O({depthWrite:!1,uniforms:{daylight:q,waveTime:Qe,...Si,weather:{value:a}},vertexShader:`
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
      ${Pe}
      ${Xc}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,e.add(r),a}function b5(){const e=[],t=[],o=[];for(const[r,s,l,c]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[f,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(f*r,h*s,l),t.push(c);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,c=r*4+(s+1)%4;o.push(l,c,c+4,l,c+4,l+4)}const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(n,n+1,n+2,n,n+2,n+3);const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(a,a+1,a+2,a,a+2,a+3);const i=new Le;return i.setAttribute("position",new ze(e,3)),i.setAttribute("part",new ze(t,1)),i.setIndex(o),i}const Gh=b5(),Xh=`
uniform bool daylight;
attribute float part;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${Pe}
 ${Ae}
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
}`,Hh=`
uniform sampler2D facades,horizon,prints;
uniform vec2 origin;
uniform bool daylight;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${Pe}
 ${kr}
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
}`;let Nr;function M5(){return Nr||(Nr=new Ge(Gh,new O({vertexShader:Xh,fragmentShader:Hh,transparent:!0,depthWrite:!1}),1),Nr.setColorAt(0,new dt)),Nr}function z5(e,t,o){const n=new O({uniforms:{daylight:q,...xe,...jn,prints:{value:null},facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:Xh,fragmentShader:Hh}),a=new Ge(Gh,n,e.length/8);return a.name="Recessed windows",a.renderOrder=-2,a.userData.layout=Q4(e),Yh(a,e,o),a}function Yh(e,t,o){var l;let n=0,a=!1;const i=o?new Float32Array(t.length):t,r=new ye,s=new dt;for(let c=0;c<t.length;c+=8){const[,f,h,d,u,m,p,g]=t.subarray(c,c+8);if(!(o&&(f-o.x)**2+(d-o.z)**2>21025)){if(o&&i.set(t.subarray(c,c+8),n*8),r.set(m*p,0,u,f,0,g,0,h,-u*p,0,m,d,0,0,0,1),e.setMatrixAt(n,r),s.fromArray(o5(f,h,d)),t[c]<0){const v=~t[c]&3;s.g+=1+v;const y=(l=e.userData.layout)==null?void 0:l[c/8];y&&(a=!0,s.b=y+Math.min(.99999,s.b)),s.r=Math.abs(Math.sin(Math.round((u*f+m*d)*2)*7.31))}e.setColorAt(n++,s)}}a&&!e.userData.prints&&(J4(e.material),e.userData.prints=!0),e.count=n,e.visible=n>0,e.boundingSphere=null;for(const c of[e.instanceMatrix,e.instanceColor])!c||!n||(c.clearUpdateRanges(),c.addUpdateRange(0,n*c.itemSize),c.needsUpdate=!0);rr(e,n5(i.subarray(0,n*8))),o&&(e.userData.center={x:o.x,z:o.z})}function Kh(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.doors&&(t.doors.removeFromParent(),t.doors.dispose(),t.doors.geometry.dispose(),t.doors.material.dispose()),t.front&&(t.front.removeFromParent(),t.front.geometry.dispose(),t.front.material.dispose()),t.panes&&(rr(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}const k5=new Set(["9327-4740-15-18655-9481","9327-4741-15-18655-9482","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484","18-149234-75875","17-74617-37943","17-74619-37942","17-74620-37941"]);function Zh(e,t,o){var s;if(t>131){Kh(e);return}const n=e.userData.windowJob;if(n){const l=(s=n.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&Yh(n.panes,n.data,o);return}if(t>98)return;const a=e.userData.windowJob={controller:new AbortController},i=a.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;Ce("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)&&(await mt(),!i.aborted&&(a.data=Vh(l),e.name==="17-74616-37937"&&(a.data=Bh(a.data,1)),a.panes=z5(a.data,r,o),e.add(a.panes),r.grain&&k5.has(e.name)&&je(async()=>{const{doorwayDetails:c}=await import("./doorway-BAp6Yra8.js");return{doorwayDetails:c}},__vite__mapDeps([3,2,4,5])).then(({doorwayDetails:c})=>{i.aborted||(a.doors=c(e.name,a.data,r.grain),a.doors&&e.add(a.doors))}).catch(c=>{i.aborted||console.warn("Door details unavailable",c)}),e.name==="17-74619-37942"))){const{marketFront:c}=await je(async()=>{const{marketFront:f}=await import("./market-front-qM6lOQA1.js");return{marketFront:f}},__vite__mapDeps([6,2,4,5]));if(i.aborted)return;a.front=c(),e.add(a.front)}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function S5(){const e=new Map,t=new Map;function o(n,a,i,r,s=i/2){let l=e.get(n);if(!l){l=document.createElement("canvas"),l.width=Math.ceil(a*2),l.height=i*2;const c=l.getContext("2d");c.setTransform(2,0,0,2,l.width/2,s*2),r(c),e.size>=80&&e.delete(e.keys().next().value),e.set(n,l)}return l}return{district(n,a,i,r){const s=o("district/"+r,180,32,l=>{l.textAlign="center",l.textBaseline="middle",l.font="600 11px Arial",l.letterSpacing="2.6px",l.fillStyle="#f1f7ffcc",l.shadowColor="black",l.shadowBlur=7,l.fillText(r,0,0)});n.drawImage(s,a-90,i-16,180,32)},city(n,a,i,r){const s=o("city/"+r,150,26,l=>{l.textAlign="center",l.textBaseline="middle",l.font="bold 13px Arial",l.letterSpacing="2px",l.lineWidth=3.5,l.lineJoin="round",l.strokeStyle="#ffffffed",l.fillStyle="#233847",l.strokeText(r,0,0),l.fillText(r,0,0)});n.drawImage(s,a-75,i-13,150,26)},regional(n,a,i,r){let s=t.get(r);if(!s){const l=typeof OffscreenCanvas<"u"&&OffscreenCanvas.prototype.transferToImageBitmap,c=l?new OffscreenCanvas(20,20):document.createElement("canvas");c.width=c.height=20;const f=c.getContext("2d");f.setTransform(2,0,0,2,10,10),f.fillStyle=r,f.strokeStyle="white",f.beginPath(),f.arc(0,0,3.5,0,2*Math.PI),f.fill(),f.stroke(),s=l?c.transferToImageBitmap():c,t.set(r,s)}n.drawImage(s,a-5,i-5,10,10)},dot(n,a,i,r){const s=o(r,42,42,l=>{l.fillStyle=l.shadowColor=r,l.shadowBlur=14,l.beginPath(),l.arc(0,0,4,0,7),l.fill(),l.shadowBlur=0,l.fillStyle="white",l.beginPath(),l.arc(0,0,2,0,7),l.fill()});n.drawImage(s,a-21,i-21,42,42)},badge(n,a,i,r,s,l,c,f,h){const d=s+(l?"s":"n")+(c?h?"m":"r":"l")+f,u=c&&!l,m=u?25:32,p=o(d,2*r+36,64,g=>{u&&(g.fillStyle=s,g.fillRect(-.8,0,1.6,h?31:37)),g.shadowColor="#030819",g.shadowBlur=c?4:12,g.shadowOffsetY=4,g.beginPath(),g.roundRect(-r,-13,r*2,26,9),g.fillStyle=l?s:"#091526",g.fill(),g.shadowBlur=g.shadowOffsetY=0,g.strokeStyle=l?"white":s,g.lineWidth=1.6,g.stroke(),g.fillStyle=l?"#071221":"white",g.textAlign="center",g.textBaseline="middle",g.font="bold 14px Arial",g.fillText(f,0,1)},m);n.drawImage(p,a-p.width/4,i-m,p.width/2,64)}}}const Ps=[0,-18,18,-34,34],$r=new Uint32Array(Ps.length);function A5(e,t){$r.fill(0);for(const n of t){if(Math.abs(n.x-e.x)>=55)continue;const a=n.y-e.y;if(!(Math.abs(a)>=46))for(let i=0;i<Ps.length;i++)Math.abs(a-Ps[i])<12&&$r[i]++}let o=0;for(let n=1;n<Ps.length;n++)$r[n]<$r[o]&&(o=n);return Ps[o]}function P5(e,t,o,n,a,i){for(const l of e)if(Math.abs(l.x-o)<a+52&&Math.abs(l.y-n)<24)return!0;const r=a+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-n)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}function Or(e,t){return t.priority-e.priority||t.p.y-e.p.y||e.index-t.index}function _5(e,t,o){if(o!==e.length){e.length=o;for(let a=0;a<o;a++)e[a]=t[a];e.sort(Or);return}let n=32;for(let a=1;a<o;a++){const i=e[a];if(Or(e[a-1],i)<=0)continue;let r=a;do e[r]=e[r-1],r--,n--;while(r&&Or(e[r-1],i)>0);if(e[r]=i,n<=0){e.sort(Or);return}}}const Qh=(e,t)=>(t.angle-e.angle+540)%360-180;function Jh(e,t,o,n={}){const a=e.points;let i=Math.min(e.cursor??0,a.length-1);for(;i>0&&a[i].time>t;)i--;for(;i+1<a.length&&a[i+1].time<=t;)i++;e.cursor=i;const r=a[i],s=a[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return n.id=e.id,n.mode=e.mode,n.line=r.line,n.to=r.to,n.x=r.x+(s.x-r.x)*l,n.z=r.z+(s.z-r.z)*l,n.time=r.time,n.angle=r.angle+Qh(r,s)*l,n.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,n.delay=r.delay,n}function C5(e,t,o){const n=e.from,a=e.until,i=e.pose;if(n&&t>=n.time&&t<a.time&&e.points[e.cursor]===n&&e.points[e.cursor+1]===a){if(t-n.time>35)return null;const s=(t-n.time)/e.duration;return i.x=n.x+e.dx*s,i.z=n.z+e.dz*s,i.angle=n.angle+e.turn*s,i}const r=Jh(e,t,o,i);if(e.from=null,r&&e.mode!=="ferry"&&e.cursor+1<e.points.length){const s=e.points[e.cursor],l=e.points[e.cursor+1];e.from=s,e.until=l,e.duration=l.time-s.time,e.dx=l.x-s.x,e.dz=l.z-s.z,e.turn=Qh(s,l)}return r}function T5(){const e={},t={};let o,n=0,a=0;return(i,r,s,l,c,f=.85,h,d)=>{const u=o;o={now:i,x:r,z:s,id:l==null?void 0:l.id};const m=(i-(u==null?void 0:u.now))/1e3;if(!u||m<=0||m>.6||u.id!==o.id){n=a=0;return}const p=(r-u.x)/m,g=(s-u.z)/m,v=p*n+g*a>.85*Math.hypot(p,g)*Math.hypot(n,a);if(n=p,a=g,h){const A=Math.min(d+2.5,h.points.at(-1).time);if(e.points=h.points,e.cursor=h.cursor,A-d>=.75&&Jh(e,A,!1,t)&&t.line===l.line){const S=h.railBuffer,z=t.x-((S==null?void 0:S.rawX)??l.x),k=t.z-((S==null?void 0:S.rawZ)??l.z),P=Math.hypot(z,k);return P>=5&&P<=145&&P<=60*(A-d)?{x:r+z,z:s+k,turn:(((S==null?void 0:S.rawAngle)??l.angle)-t.angle)*Math.PI/180}:void 0}}const y=Math.hypot(p,g);if(!v||y<(l?2:12)||y>(l?60:450))return;const x=Math.min(145,y*(l?2.5:f)),w=p/y,b=g/y,M=l&&(c==null?void 0:c.line);if(M){let A=625,S,z,k;for(let P=1;P<M.length;P++){const _=M[P-1],T=M[P],L=T[0]-_[0],E=T[1]-_[1],U=L*w+E*b;if(U<=0||U*U<.36*(L*L+E*E))continue;const j=Math.max(0,Math.min(1,((r-_[0])*L+(s-_[1])*E)/(L*L+E*E))),Z=_[0]+j*L,G=_[1]+j*E,N=(Z-r)**2+(G-s)**2;N<A&&(A=N,S=P,z=Z,k=G)}if(S){let P=x,_=z,T=k;for(let L=S;L<M.length;L++){const E=M[L][0]-_,U=M[L][1]-T,j=Math.hypot(E,U);if(j>=P)return{x:r+_-z+E*P/j,z:s+T-k+U*P/j};P-=j,_=M[L][0],T=M[L][1]}return}}return{x:r+x*w,z:s+x*b}}}function L5(){const e={},t={},o={};let n;return(a,i,r,s,l,c)=>{if(!l){n=void 0;return}const f=l.matrixWorld.elements,h=l.position,d=n;if(n=d===e?t:e,n.now=a,n.x=i,n.z=r,n.distance=s,n.eyeX=h.x,n.eyeY=h.y,n.eyeZ=h.z,n.backX=f[8],n.backY=f[9],n.backZ=f[10],n.down=!1,!d)return;const u=(a-d.now)*.001;if(u<=0||u>.6||s>=d.distance||h.y>=d.eyeY||f[8]*d.backX+f[9]*d.backY+f[10]*d.backZ<.9999)return;const m=h.x-d.eyeX,p=h.y-d.eyeY,g=h.z-d.eyeZ,v=Math.hypot(m,p,g),y=Math.log(s/d.distance)/u;if(y<-1.2||y>-.08||v/u>d.distance*1.1||-(f[8]*m+f[9]*p+f[10]*g)<.98*v||(n.down=!0,!d.down))return;const x=Math.min(145/v,s*Math.expm1(y*c)/(s-d.distance));return o.fast=y<-.75,o.x=i+(i-d.x)*x,o.z=r+(r-d.z)*x,o.distance=s+(s-d.distance)*x,o.dx=m*x,o.dy=p*x,o.dz=g*x,o}}function I5(){let e,t,o=0,n=0;function a(i){e.controller.abort(),e=null,o=i+1e4}return{demand(i){n+=i?1:-1},take(i){if((e==null?void 0:e.page)!==i)return;const r=e.task;return e=null,r},discard(i){(e==null?void 0:e.state)===i&&a(performance.now()),(t==null?void 0:t.state)===i&&(t=null)},update(i,r,s,l,c=!1,f=!1){if(e&&(i-e.time>25e3||i-e.time>4e3&&!e.ready)&&a(i),c&&!n&&t&&i-t.time<=550){if(!t.confirmed||!f)return;({state:r,page:s}=t)}if(!s||n||e||i<o){t=null;return}if((t==null?void 0:t.page)!==s||i-t.time>550){t={page:s,state:r,time:i};return}if(f&&!t.confirmed){t.confirmed=!0,t.time=i;return}t=null;const h=new AbortController,d=e={state:r,page:s,controller:h,time:i};d.task=l(s,r,h.signal).then(u=>(d.ready=!0,u)).catch(()=>(e===d&&a(performance.now()),null))}}}const fc=new ro,_s=fc.planes.slice(),zf=new ye,kf=new ye,Xd=new ye,Hd=new ye;let Yd=!1;function D5(e,t){if(!(Yd&&zf.equals(e.projectionMatrix)&&kf.equals(e.matrixWorldInverse)&&Xd.equals(t))){zf.copy(e.projectionMatrix),kf.copy(e.matrixWorldInverse),Xd.copy(t),Hd.multiplyMatrices(zf,kf),fc.setFromProjectionMatrix(Hd.multiply(t));for(const o of fc.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;Yd=!0}}let fn=6;function lr(e,t){for(let o=0;o<fn;o++){const n=_s[o],a=n.normal;if(a.x*e[t+n.xCorner]+a.y*e[t+n.yCorner]+a.z*e[t+n.zCorner]+n.constant<0)return o&&(_s[o]=_s[0],_s[0]=n),!1}return!0}const Hc=16,ba=Hc*6;function Kd(e,t){const o=t??new Float32Array(Math.floor(e.length/ba)*6);for(let n=0,a=0;a<o.length;n+=ba,a+=6)for(let i=0;i<3;i++){let r=e[n+i],s=e[n+i+3];for(let l=n+i+6;l<n+ba;l+=6)r=Math.min(r,e[l]),s=Math.max(s,e[l+3]);o[a+i]=r,o[a+i+3]=s}return o}function Zd(e,t,o,n){for(;o<n;)if(o%ba===0&&o+ba<=n&&!lr(t,o/Hc))o+=ba;else{if(lr(e,o))break;o+=6}return o}function Qd(e,t,o,n){for(;o>n;)if(o%ba===0&&o-ba>=n&&!lr(t,o/Hc-6))o-=ba;else{if(lr(e,o-6))break;o-=6}return o}const Jd=new F;function E5(e,t,o){const n=new Yt,a=new Yt,i=new ye;for(let r=0;r<o.length;r+=3)n.expandByPoint(Jd.fromArray(o,r));for(let r=o.length*Hc;r<t.length;r+=3)n.expandByPoint(Jd.fromArray(t,r));return a.copy(n),e.intersectsFrustum=function(r){return r.intersectsObject(this)?(i.equals(this.matrixWorld)||(i.copy(this.matrixWorld),a.copy(n).applyMatrix4(i)),r.intersectsBox(a)):!1},n}function R5(e,t,o){var n;for(let a=0;a<e.length;a++){if(o&&!o.has(a))continue;const i=(n=e[a].geometry.userData).hidden??(n.hidden=[]);i.length=0;for(const r of t.keys())for(const s of r.ranges)s[0]===a&&i.push(s);i.sort((r,s)=>r[1]-s[1])}}function Xi(e,t,o,n=!1){const a=e.geometry,i=Kd(t),r=!o&&t.length?E5(e,t,i):null,s=288,l=12,c=1+Math.floor(t.length/((n?l:s)+6)),f=c+(n?9:0);let h=new Int32Array(f),d=new Int32Array(f),u,m,p,g,v,y;function x(w,b){for(;g&&v<g.length;){const M=g[v],A=M[1],S=A+M[2];if(A>=b)break;if(A>w&&(h[p]=w*y,d[p++]=A-w),S>=b)return;w=Math.max(w,S),v++}b>w&&(h[p]=w*y,d[p++]=b-w)}return e.onBeforeRender=function(w,b,M,A,S,z){var j,Z;o==null||o(w,b,M),p=0,m=a.drawRange.count;const k=Math.min(m,((j=a.index)==null?void 0:j.count)??a.attributes.position.count);if(!k)return;D5(M,this.matrixWorld),fn=0;for(let G=0;G<6;G++){const N=fc.planes[G],fe=N.normal;r&&fe.x*(fe.x>0?r.min.x:r.max.x)+fe.y*(fe.y>0?r.min.y:r.max.y)+fe.z*(fe.z>0?r.min.z:r.max.z)+N.constant>=0||(_s[fn++]=N)}if(g=a.userData.hidden,!fn&&!(g!=null&&g.length)){a.setDrawRange(0,k);return}const P=fn?Zd(t,i,0,t.length):0;if(P===t.length){a.setDrawRange(0,0);return}const _=fn?Qd(t,i,t.length,P+6):t.length;let T=P/6*As;const L=Math.min(k,_/6*As);if(v=0,g!=null&&g.length&&c+g.length>h.length){const G=c+Math.max(8,g.length*2);h=new Int32Array(G),d=new Int32Array(G)}u=n&&a.index&&!z&&!(S!=null&&S.wireframe)&&!(S!=null&&S.transparent)&&((Z=w==null?void 0:w.extensions)==null?void 0:Z.has("WEBGL_multi_draw"))&&w.extensions.get("WEBGL_multi_draw");const E=M.userData.riding||M.position.y>=500,U=u?E?48:l:s;y=u?a.index.array.BYTES_PER_ELEMENT:1;for(let G=P+U;G<_-6&&fn;G+=U){if(lr(t,G))continue;const N=Zd(t,i,G+6,_),fe=Qd(t,i,G,P);G=N,!(N-fe<U)&&(x(T,Math.min(L,fe/6*As)),T=N/6*As)}x(T,L),a.setDrawRange(p?h[0]/y:0,p?d[0]:0)},e.onAfterRender=function(w,b,M,A,S,z){try{if(p<2)return;if(u){const k=w.getContext(),P=a.index.array.BYTES_PER_ELEMENT===2?k.UNSIGNED_SHORT:k.UNSIGNED_INT;u.multiDrawElementsWEBGL(k.TRIANGLES,d,1,P,h,1,p-1);let _=0;for(let T=1;T<p;T++)_+=d[T];w.info.update(_,k.TRIANGLES,1);return}for(let k=1;k<p;k++)a.setDrawRange(h[k],d[k]),w.renderBufferDirect(M,b,a,S,this,z)}finally{a.setDrawRange(0,m)}},()=>{const w=a.attributes.position;Fh(w.data.array,w.data.stride,a.index.array,t),Kd(t,i)}}function e3(e){const t=new b0(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const F5=`
varying vec2 st;
void main(){
st=position.xy*.5+.5;
gl_Position=vec4(position.xy,0.,1.);
}`,t3=`uniform vec2 pixel, sourceScale;
vec2 sourceUV(vec2 uv){
return min(uv,vec2(1.)-.5*pixel)*sourceScale;
}`,U5=`
varying vec2 st;
uniform sampler2D frame,depths;
${t3}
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
}`,e2=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
vec4 sum=vec4(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
gl_FragColor=sum/9.;
}`,q5=`
uniform sampler2D frame,glow,wide;
uniform bool daylight;
${t3}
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
}`,j5=`
uniform sampler2D frame;
void main(){
gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;function o3(e,t=!1){const o=new qc(1,1,jc),n=new vo(1,1,{depthTexture:t?null:o,resolveDepthBuffer:!t,samples:e}),a=new vo(1,1,{depthBuffer:!1}),i=new vo(1,1,{depthBuffer:!1}),r=new vo(1,1,{depthBuffer:!1}),s=new Le;s.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));const l={daylight:q,frame:{value:n.texture},depths:{value:o},pixel:{value:new $t},sourceScale:{value:new $t(1,1)},rayScale:{value:new $t},rayOrigin:{value:new F},depthScale:{value:new $t},glow:{value:a.texture},wide:{value:r.texture}},c=new Om;function f(y,x=l){const w=new he(s,new O({vertexShader:F5,fragmentShader:y,uniforms:x,depthWrite:!1,depthTest:!1}));return w.frustumCulled=!1,w}const h=f(U5),d=f(q5),u=f(j5),m={value:new $t},p={value:new $t},g=f(e2,{glow:l.glow,tap:m}),v=f(e2,{glow:{value:i.texture},tap:p});return(y,x,w,b,M,A,S,z=!1,k,P=!1)=>{const _=t||z?0:2*Dh();n.setSize(A+_,S+_),n.viewport.set(0,0,P?n.width:A,P?n.height:S),y.setRenderTarget(n),P||q4(n);let T=n;if(b?T=Al(y,x,w,b,n,P,k):y.render(x,w),l.frame.value=T.texture,l.depths.value=T.depthTexture,!M){y.setRenderTarget(null),y.render(u,c);return}a.setSize(Math.ceil(A/2),Math.ceil(S/2)),i.setSize(Math.ceil(A/6),Math.ceil(S/6)),r.setSize(Math.ceil(A/12),Math.ceil(S/12)),l.pixel.value.set(1/A,1/S),l.sourceScale.value.set(A/T.width,S/T.height);const L=w.projectionMatrixInverse.elements;if(l.rayScale.value.set(L[0],L[5]),l.rayOrigin.value.set(L[12],L[13],L[14]),l.depthScale.value.set(L[11],L[15]),m.value.set(2/A,2/S),p.value.set(8/A,8/S),y.setRenderTarget(a),y.render(h,c),y.setRenderTarget(i),y.render(g,c),y.setRenderTarget(r),y.render(v,c),z)return l;y.setRenderTarget(null),y.render(d,c)}}let Gr,t2,ai;const Sf=new F,o2=new Oi;var fh;const a2=new URLSearchParams((fh=globalThis.location)==null?void 0:fh.search).has("nativePan");var dh;new URLSearchParams((dh=globalThis.location)==null?void 0:dh.search).has("temporal")&&!De()&&je(()=>import("./temporal-C8U9Kimb.js"),__vite__mapDeps([7,2,4,5])).then(e=>{ai=e.temporalCity()}).catch(console.warn);function V5(e,t,o,n,a){if(!e.sceneSamples)return e.render(t,o);t2??(t2=o3(e.sceneSamples,!0)),t2(e,t,o,0,!1,n,a)}function a3(e,t){return t>=.8&&!De()&&e.capabilities.maxSamples>=4}function Hi(e,t){return e.sceneSamples||a3(e,t)?new vo(1,1):null}function Yc(e,t,o,n,a){const i=Hi(e,n),r=e.getRenderTarget();try{return i&&e.setRenderTarget(i),e.compileAsync(t,o,a).catch(()=>{})}finally{i&&(e.setRenderTarget(r),i.dispose())}}function B5(e,t,o,n,a=0,i=0,r=0,s=100){var m,p;const l=a3(e,n),c=r&&Sf.equals(o.position)&&o2.equals(o.quaternion),f=i?Sf.distanceTo(o.position):0;if(Sf.copy(o.position),o2.copy(o.quaternion),!l&&!e.sceneSamples){i&&!a2&&!q.value&&o.position.y>=500&&!((m=o.view)!=null&&m.enabled)&&f>0&&f*e.domElement.height*o.projectionMatrix.elements[5]<24*(o.position.y-150)?Al(e,t,o,i,null,!0):a?Al(e,t,o,a):c?Al(e,t,o,r,null,!1,s):e.render(t,o);return}Gr??(Gr=o3(e.sceneSamples||4));const{width:h,height:d}=e.domElement;if(ai&&l&&!a)return ai(Gr,e,t,o,h,d);if(ai==null||ai.reset(),i&&!a2&&o.position.y>=500&&!((p=o.view)!=null&&p.enabled)&&f>0&&f*d*o.projectionMatrix.elements[5]<32*(o.position.y-150))return Gr(e,t,o,i,l,h,d,!1,37,!0);Gr(e,t,o,c?r:a,l,h,d,!1,c?s:void 0)}const k1="/ground.pack";function W5(e,t){if(!(e<-4||e>3||t<-3||t>3))return e>=-2&&e<2&&t>=-2&&t<3||e>=1&&e<=2&&t>=2?k1:e<0?"/west-ground.pack":"/east-ground.pack"}const D0=new Mo(new Uint8Array(4),1,1);D0.needsUpdate=!0;const E0=()=>({value:D0});function N5(){return{aerial:E0(),resident:{value:0},pageTable:{value:new Float32Array(16)},patches:{value:null}}}const n3=`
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
`,i3=n3+`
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
`;let Af=0;function R0(e){e!==D0&&(e.image.close(),e.dispose())}function $5(e){var t,o;(t=e.patchUpdate)==null||t.call(e),(o=e.orthoFetch)==null||o.abort(),e.previewBlob=null,R0(e.ground.material.uniforms.aerial.value)}function O5(e,t,o,n,a){const i=W5(e.x,e.y);if(!i||Af>=3||e.orthoFetch||e.noPhoto)return;const r=e.ground.material.uniforms.aerial,s=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),l=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,c=e.photoSize||0,f=s>1750?512:1024;if(c&&a&&l<190&&n<(e.patchUpdate?790:610)?e.patchUpdate?e.patchUpdate(t,o):e.loadingPatches||(e.loadingPatches=!0,je(()=>import("./ortho-stream-B6T9C17M.js"),__vite__mapDeps([8,2,4,5])).then(m=>e.patchUpdate=m.stream(e,a)).catch(()=>e.loadingPatches=!1)):e.patchUpdate&&!(l<340&&Gc())&&(e.patchUpdate(),e.patchUpdate=null,e.loadingPatches=!1),i!==k1&&l>Math.min(720,190+n)||c===f||f<1024&&c===1024&&s<1900)return;const h=e.orthoFetch=new AbortController;Af++;const d=AbortSignal.any([h.signal,AbortSignal.timeout(14e3)]);async function u(){if(e.previewBlob)return e.previewBlob;i!==k1&&(await(await je(async()=>{const{prepareGround:g}=await import("./ortho-stream-B6T9C17M.js");return{prepareGround:g}},__vite__mapDeps([8,2,4,5]))).prepareGround(e.x,e.y),d.throwIfAborted());const m=await Ce("/ortho/low/"+e.key+".webp",{signal:d});if(!m.ok)throw Error(m.status);const p=await m.blob();return d.throwIfAborted(),e.previewBlob=p,p}u().then(m=>Sa(m,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:f,resizeQuality:"high"})).then(async m=>{if(await mt(),h.signal.aborted){m.close();return}const p=new so(m);p.anisotropy=4,p.needsUpdate=!0,a!=null&&a.properties.has(e.ground.material.uniforms.base.value)&&a.initTexture(p),R0(r.value),r.value=p,e.photoSize=f}).catch(m=>{h.signal.aborted||(e.previewBlob=null,e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,m))}).finally(()=>{Af--,e.orthoFetch=null})}async function G5(e,t,o){const n=t.image,a=new so(n),i=new Gm,r=new $t,s=Math.max(1,Math.floor(1048576/n.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<n.height;l+=s){await mt(),o.throwIfAborted();const c=Math.min(n.height,l+s);i.min.set(0,l),i.max.set(n.width,c),r.set(0,l),t.mipmapsAutoUpdate=c===n.height,e.copyTextureToTexture(a,t,i,r)}t.source.dataReady=!0}async function s3(e,t,o,n){let a=!1;try{return await G5(e,t,o),a=!o.aborted&&n(),a}catch(i){if(!o.aborted)throw i}finally{a||R0(t)}return!1}function io(e,t,o,n){return e<t+(o?n:0)}function Ui(e,t,o,n,a){for(let i=0;i<4;i++){const{normal:r,constant:s}=e[i],l=n+(r.y>0?121:0);if(r.x*t+r.y*l+r.z*o+s<-a-.001)return!0}return!1}function X5(e,t,o,n){return o&&io(e,n?105:63,t===2,14)?2:io(e,302,t>0,60)?1:0}function H5(e,t,o){const n=e.x-t.x*o,a=e.z-t.y*o;return Math.hypot(Math.max(-n,n-o,0),Math.max(-a,a-o,0))}function r3(e,t,o){let n=e.size-t.size;if(!(n<=0)){for(const a of e.keys())if(!t.has(a)&&(o(a),--n===0))break}}function Y5(e,t,o,n,a){const i=Math.hypot(a.x-t,a.z-o),r=Math.sqrt(Math.max(0,n*n-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,n)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(a.x-t)*l,e.z=o+(a.z-o)*l,e.range=n+(Math.min(n,r*2+35)-n)*l,e}const to=192,Wo=2,co=18,va=new Uint8Array(to*to*4),ga=new Float32Array(va.length),cr=new Mo(va,to,to,M0);cr.minFilter=cr.magFilter=_t;cr.needsUpdate=!0;const Vn={lampField:{value:cr},lampCorner:{value:new $t(1e6,1e6)}};function K5(e,t,o,n){const a=Math.floor(e/Wo)*Wo-to,i=Math.floor(t/Wo)*Wo-to;Vn.lampCorner.value.set(a,i),ga.fill(0);for(let r=0;r<n*3;r+=3){const s=o[r]-a,l=o[r+2]-i,c=o[r+1];s<-co||l<-co||s>2*to+co||l>2*to+co||Z5(s,l,c)}va.fill(0);for(let r=0;r<va.length;r+=to*4)Q5(r,r+to*4);return cr.needsUpdate=!0,va}function Z5(e,t,o){const n=Math.min(to-1,Math.floor((e+co)/Wo)),a=Math.min(to-1,Math.floor((t+co)/Wo));for(let i=Math.max(0,Math.floor((t-co)/Wo));i<=a;i++)for(let r=Math.max(0,Math.floor((e-co)/Wo));r<=n;r++){const s=e-(r+.5)*Wo,l=t-(i+.5)*Wo,c=s*s+l*l;if(c>=co*co)continue;const f=1-c/(co*co),h=f*f/(1+c/55),d=4*(i*to+r);ga[d]+=s*h,ga[d+1]+=l*h,ga[d+2]+=o*h,ga[d+3]+=h}}function Q5(e,t){for(let o=e;o<t;o+=4){const n=ga[o+3];if(n<=0)continue;const a=Math.min(255,Math.round(128*n));va[o]=Math.round(a*(.5+ga[o]/(36*n))),va[o+1]=Math.round(a*(.5+ga[o+1]/(36*n))),va[o+2]=Math.round(a*Math.max(0,Math.min(1,(ga[o+2]/n+10)/128))),va[o+3]=a}}const Sr=`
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
`,J5="17-74617-37940",wn=.04933181,bn=.99878245,ev=234.87806,tv=727.2268,_l=(e,t)=>[ev+bn*e+wn*t,tv-wn*e+bn*t];function ov(){const e=[],t=[],o=[.232,.208,.164],n=[.115,.123,.114],a=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(d,u,m,p,g,v,y,x=0,w=[0,0,0,0]){const[b,M]=_l((d+u)/2,(g+v)/2),A=u-d,S=p-m,z=v-g,k=new ye().set(bn*A,0,wn*z,b,0,S,0,(m+p)/2,-wn*A,0,bn*z,M,0,0,0,1);(x===5?t:e).push({matrix:k,color:y,kind:x,region:w})}const c=[.34,.372,.338],f=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,c);for(let d=0;d<15;d++){const u=.24+d*2.777;if(l(u-.097,u+.097,10.72,31.12,.202,.443,o),l(u-.052,u+.052,10.72,31.12,.438,.46,c),d!==14)for(let m=0;m<5;m++){const p=11.42+m*4.038;l(u+.114,u+2.665,p,p+2.91,.222,.278,f),l(u+.21,u+2.569,p+.111,p+2.806,.276,.29,n,6),l(u+.108,u+2.67,p-.066,p+.04,.242,.447,c),l(u+.108,u+2.67,p-.095,p-.058,.425,.456,o),l(u+.108,u+2.67,p+2.911,p+2.946,.22,.33,o)}}for(const[d,u]of[[0,25.44],[30.9,40.09]])l(d,u,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,a),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const d of[25.39,30.81]){l(d,d+.12,5.08,9.18,-12,-6.35,r);for(let u=0;u<5;u++)l(d-.04,d+.16,6.1,9.16,-7.2-u,-7.14-u,a)}for(let d=0;d<6;d++)l(25.5,30.81,6.42+d*.38,6.76+d*.38,-11.95,-11.72,r,2,[0,96+d%4*128,1800,124]),l(25.47,30.82,6.36+d*.38,6.42+d*.38,-12,-11.69,a),l(26.02,30.2,9.11,9.16,-6.71-d*.86,-6.63-d*.86,s,1);for(const d of[0,39.96])l(d,d+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,n);for(let d=1;d<30;d++)l(d*1.345,d*1.345+.009,10.06,10.64,.225,.238,n);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function h(d,u,m,p,g=!1){l(d,u,m,9.91,p-.025,p,r,5);for(const v of[d,u])l(v-.046,v+.046,m-.04,9.97,p-.09,p+.062,o);for(const v of[m+.06,9.84,...g?[8.76]:[]])l(d,u,v-.044,v+.044,p-.06,p+.055,n);if(g){const v=(d+u)/2;l(v-.038,v+.038,m,8.76,p-.077,p+.068,o);for(const y of[v-.142,v+.142]){l(y-.018,y+.018,6.91,7.77,p+.115,p+.148,[.801,.648,.391]);for(const x of[7.03,7.65])l(y-.016,y+.016,x,x+.03,p+.02,p+.14,o)}l(d+.07,u-.07,8.94,9.43,p+.017,p+.033,r,2,[0,850,1024,160])}}for(let d=0;d<6;d++)h(.17+d*2.78,.17+(d+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let d=0;d<8;d++)h(17.06+d*2.85,17.06+(d+1)*2.85,6.098,-3.14,d===3||d===4);for(const d of[22.47,33.47])l(d-.31,d+.31,5.12,9.96,-.73,-.125,i),l(d-.32,d+.32,5.11,6.46,-.75,-.1,n),l(d-.32,d+.32,9.74,9.96,-.75,-.1,o);for(let d=0;d<4;d++)for(let u=0;u<24;u++){const m=.86+u*1.66,p=-.67-d*1.56;l(m-.17,m+.17,9.857,9.94,p-.17,p+.17,n),l(m-.115,m+.115,9.848,9.861,p-.115,p+.115,s,1)}for(let d=0;d<22;d++){if(d>=14&&d<=16)continue;const u=.25+d*1.8,m=-5.85+d%3*.07;l(u,u+.045,6.16,9.14,-6.28,m+.04,a);for(let p=0;p<7;p++){const g=6.25+p*.407;l(u,u+1.79,g,g+.044,-6.29,m+.04,a),l(u+.05,u+1.78,g+.045,g+.406,-6.26,m,r,2,[(d*3+p)%4*512,96+128*((d+p)%4),505,124])}l(u,u+1.79,9.13,9.2,-6.3,m+.1,a)}for(let d=0;d<11;d++){const u=d<6?.61+d*2.78:17.65+(d-6)*2.84+(d>=9?5.7:0),m=d<6?-.43:-3.7,p=d<6?6.96:6.23;l(u,u+1.85,p,p+.52,m-.91,m,a);for(let g=0;g<3;g++){const v=p+.52+g*.32,y=m-g*.305;l(u-.035,u+1.89,v,v+.04,y-.33,y+.04,r);for(let x=0;x<6;x++){const w=u+.047+x*.303,b=.165+.035*((x+g+d)%3),M=(d*7+g*3+x*5)%16;l(w,w+b,v+.04,v+.285+b*.3,y-.115,y-.044,r,2,[M*128+2,642,124,188])}}}return{solids:e,glass:t}}const av=`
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
}`,nv=`
uniform bool daylight,ready;
uniform sampler2D grain,ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
 ${Pe}
 ${Ae}
 ${Sr}
 ${kr}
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
}`;function l3(){const e={value:!1},t={value:null};return typeof document<"u"&&(t.value=Aa("/kirjatalo.webp",!1,()=>{e.value=!0})),{ink:t,ready:e}}function iv(e,t,{ink:o,ready:n}=l3()){const a=new bo;e.add(a);const{solids:i,glass:r}=ov();for(const s of[i,r]){const l=new Do;l.setAttribute("kind",new Ot(Float32Array.from(s,h=>h.kind),1)),l.setAttribute("crop",new Ot(new Float32Array(s.flatMap(h=>h.region)),4));const c=new O({vertexShader:av,fragmentShader:nv,uniforms:{...xe,...Vn,...jn,daylight:q,grain:t??{value:null},ink:o,ready:n},transparent:s===r,depthWrite:s!==r}),f=new Ge(l,c,s.length);s.forEach(({matrix:h,color:d},u)=>{f.setMatrixAt(u,h),f.setColorAt(u,new dt(...d))}),f.name=s===r?"Bookstore glass":"Kirjatalo",s===r?f.renderOrder=-1:f.layers.enable(1),a.add(f)}return rr(a,[Ga(..._l(20,.29),wn,bn,39.2,11.42,30.52,.62),Ga(..._l(8.5,.041),wn,bn,16.7,6.93,9.91),Ga(..._l(28.46,-3.14),wn,bn,22.8,6.18,9.91)]),()=>{var s;rr(a,null),a.removeFromParent();for(const l of a.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=o.value)==null||s.dispose()}}const sv="9326-4741-15-18652-9482";function rv(e){const t=[],o=[.855,.837,.781],n=[.632,.624,.595],a=[.295,.285,.255],i=[.52,.535,.516];function r(h,d,u,m,p,g,v){t.push({x:(h+d)/32,y:-(u+m)/32,z:(p+g)/2,w:(d-h)/16,h:(m-u)/16,d:g-p,color:v})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,n);for(const[h,d,u]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(h,d,9,58,.028,.111,n);for(const[m,p]of[287,242,197,151,106].map((g,v)=>[g,v])){r(h,d,m-3,m,0,1.63,n),r(h,d,m-18,m-2,1.5,1.61,o),r(h,d,m-18.7,m-18,1.47,1.65,i),r(h,d,m-3.7,m-3,1.615,1.643,a);for(const g of[h,d-1.6])r(g,g+1.6,m-18,m-3,.02,1.51,o),r(g-.25,g+1.85,m-18.7,m-18,0,1.55,i);for(let g=h+14;g<d-2;g+=14)r(g,g+.29,m-18,m-4,1.609,1.621,n);if(r(u-12,u+12,m-46,m-3,.04,1.53,o),r(u+11,u+12.6,m-45,m,1.5,1.665,i),Math.sin(p*37+d)>.26){r(d-14,d-3,m-19,m-14,1.61,1.84,[.5,.273,.185]),r(d-14.4,d-2.6,m-20,m-19,1.6,1.86,[.29,.17,.126]);for(let g=0;g<45;g++){const v=g*2.39996+p+d,y=d-13.9+g%9*1.21,x=1.65+Math.sin(v)*.67,w=g%8===0;r(y,y+.94,m-20-x*1.52,m-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(v),.32+.11*Math.cos(v),.109]),t.at(-1).tilt=v}}}r(h-1,d+1,58,62,0,1.71,n),r(h-1,d+1,57.4,59,0,1.74,a)}for(const h of[6,150,332,514,695,773]){r(h,h+1.6,7,301,.015,.133,a);for(let d=18;d<286;d+=45)r(h-.18,h+1.78,d,d+1,.012,.15,i)}const s=new O({uniforms:{daylight:q,...xe,grain:e},vertexShader:`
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
 ${Ae}
 ${Pe}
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
}`}),l=new Ge(new Do,s,t.length),c=.81942387,f=-.57318803;return t.forEach(({x:h,y:d,z:u,w:m,h:p,d:g,color:v},y)=>{if(l.setMatrixAt(y,new ye().set(f*m,0,c*g,-781.120387+f*h+c*u,0,p,0,29.555105+d,-c*m,0,f*g,-815.103864-c*h+f*u,0,0,0,1)),t[y].tilt!==void 0){const x=t[y].tilt,w=new ye;l.getMatrixAt(y,w);const b=new ye().makeRotationFromEuler(new Un(.87*Math.sin(x),x,.7*Math.cos(x)));w.scale(new F(1/m,1/p,1/g)).multiply(b).scale(new F(m,p,g)),l.setMatrixAt(y,w)}l.setColorAt(y,new dt(...v))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const lv={"17-74615-37938":222,"17-74615-37939":33,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":24,"17-74619-37936":108,"17-74619-37939":232,"17-74619-37940":129,"17-74619-37943":297,"17-74620-37935":25,"17-74620-37936":81,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":76,"17-74624-37940":73,"17-74624-37942":99,"18-149234-75875":260,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1310,"9325-4740-15-18650-9481":113,"9325-4740-15-18651-9480":808,"9325-4740-15-18651-9481":2612,"9325-4741-15-18651-9482":309,"9325-4741-15-18651-9483":302,"9325-4742-15-18650-9485":542,"9325-4742-15-18651-9485":206,"9325-4743-15-18650-9486":292,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1128,"9325-4743-15-18651-9487":3110,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":115,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":105,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2205,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":299,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":45,"9326-4741-15-18652-9482":3657,"9326-4741-15-18652-9483":5155,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1078,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3698,"9326-4742-15-18652-9485":1864,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":472,"9326-4742-16-37306-18969":1566,"9326-4742-16-37306-18970":1191,"9326-4742-16-37306-18971":862,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":118,"9326-4742-17-74614-37940":210,"9326-4742-17-74614-37941":322,"9326-4742-17-74614-37942":389,"9326-4742-17-74614-37943":365,"9326-4742-17-74615-37938":522,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":307,"9326-4742-17-74615-37941":130,"9326-4742-17-74615-37942":497,"9326-4742-17-74615-37943":188,"9326-4742-17-74615-37944":34,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2542,"9326-4743-15-18652-9487":391,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":223,"9326-4743-16-37306-18972":232,"9326-4743-16-37306-18973":106,"9326-4743-16-37307-18973":1340,"9326-4743-17-74614-37944":220,"9326-4743-17-74614-37945":203,"9326-4743-17-74615-37943":6,"9326-4743-17-74615-37944":278,"9326-4743-17-74615-37945":221,"9326-4743-17-74616-37944":26,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2094,"9327-4740-15-18654-9481":1350,"9327-4740-15-18655-9479":81,"9327-4740-15-18655-9480":1484,"9327-4740-15-18655-9481":4741,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":183,"9327-4741-15-18654-9482":1999,"9327-4741-15-18654-9483":735,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3608,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":804,"9327-4741-16-37311-18966":125,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":219,"9327-4741-17-74622-37934":145,"9327-4741-17-74622-37935":248,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":270,"9327-4743-15-18654-9487":515,"9327-4743-15-18655-9487":200,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":673,"9327-4743-16-37309-18973":493,"9327-4743-16-37310-18973":174,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":34,"9327-4743-17-74616-37943":4,"9327-4743-17-74616-37944":441,"9327-4743-17-74616-37945":328,"9327-4743-17-74617-37944":102,"9327-4743-17-74617-37945":411,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":52,"9327-4743-17-74618-37945":361,"9327-4743-17-74619-37944":107,"9327-4743-17-74619-37945":142,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":86,"9328-4740-15-18655-9480":79,"9328-4740-15-18656-9480":861,"9328-4740-15-18656-9481":1878,"9328-4740-15-18657-9480":350,"9328-4740-15-18657-9481":2968,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1643,"9328-4741-15-18657-9483":355,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":79,"9328-4742-15-18657-9485":306,"9328-4742-16-37313-18970":305,"9328-4742-16-37313-18971":81,"9328-4742-17-74624-37940":280,"9328-4742-17-74624-37941":174,"9328-4742-17-74624-37942":287,"9328-4742-17-74625-37940":307,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":135,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":106,"9329-4744-15-18658-9488":101,"9329-4744-15-18658-9489":157},cv=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484","9326-4742-17-74614-37942","9326-4742-17-74614-37943","9326-4742-17-74615-37942","9326-4742-17-74615-37943","9326-4743-16-37307-18973","9326-4743-17-74614-37944","9326-4743-17-74615-37944","9326-4743-17-74615-37945","9327-4740-15-18655-9481","9327-4741-15-18655-9482","9327-4743-16-37308-18973","9327-4743-17-74616-37944","9327-4743-17-74616-37945","9327-4743-17-74617-37944","9327-4743-17-74617-37945","9327-4743-17-74618-37945"],S1=[8,16,24],hi=608;async function fv(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),n=await new Response(o).arrayBuffer();if(n.byteLength!==4+hi*hi*S1.length||new DataView(n).getUint32(0,!0)!==dv(t))throw Error("Stale city sections");return new Uint8Array(n,4)}function dv(e){let t=2166136261;for(const{key:o}of e)for(const n of o)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0}function uv(e,t){const{x:o,z:n}=t.position,a=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const c=(l+.5)*2/s-1,f=(c+i[8])/i[0],h=a[0]*f-a[8],d=a[2]*f-a[10],u=1.6/Math.hypot(h,d),m=h*u,p=d*u;let g=(1<<S1.length)-1;for(let v=1;v<=470&&g;v++){const y=Math.floor((o+v*m)*.5),x=Math.floor((n+v*p)*.5);if(!(y<0||x<0||y>=hi||x>=hi))for(let w=0;w<S1.length;w++){if(!(g&1<<w))continue;const b=e[y+(x+w*hi)*hi];if(!b||(g&=~(1<<w),v<95))continue;const M=(w===0?1.95:w===1?.79:.46)*(1-.68*c*c)*(1-.00155*v);r.set(b-1,(r.get(b-1)||0)+M)}}}return r}const A1=new WeakMap;function c3(e,t){var d,u,m;const o=e.geometry;let n=A1.get(e);if(!n){if(!t.length)return;n={material:e.material,uv:o.attributes.uv,corners:(d=o.index)==null?void 0:d.array.slice()},A1.set(e,n);const p=n.uv.count;o.index||o.setIndex(new ve(p>65535?new Uint32Array(p):new Uint16Array(p),1).setUsage(Kt)),o.setAttribute("uv",new ve(new Float32Array(p*2),2).setUsage(Kt))}o.clearGroups();const a=n.corners,i=(a==null?void 0:a.length)??n.uv.count,r=o.index.array,s=o.attributes.uv,l=new Uint8Array(i/3),c=[n.material];for(const{group:p,material:g}of t){const v=c.length;c.push(g);for(const[y,x,w,b,M,A]of p.spans){l.fill(v,y/3,(y+x)/3);for(let S=y;S<y+x;S++){const z=a?a[S]:S;s.setXY(z,n.uv.getX(z)*w+M,n.uv.getY(z)*b+A)}}}const f=new Uint32Array(c.length);for(const p of l)f[p]+=3;let h=0;f.forEach((p,g)=>{p&&o.addGroup(h,p,g),f[g]=h,h+=p});for(let p=0;p<i;p+=3){const g=l[p/3],v=f[g];for(let y=0;y<3;y++){const x=a?a[p+y]:p+y;r[v+y]=x,g||s.setXY(x,n.uv.getX(x),n.uv.getY(x))}f[g]+=3}(m=(u=e.userData).refitWalls)==null||m.call(u),s.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?c:n.material}const Cs=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])Cs.push({x:t,y:e,ray:new Xm,hit:null,d:0});const rs=new Yt,n2=new F;function hv(e,t,o,n=105){const a=t.position;for(const i of Cs)i.ray.origin.copy(a),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(a).normalize(),i.hit=null,i.d=n;for(const i of e){i.score=0;for(const r of i.group.spans)if(rs.min.fromArray(r,6),rs.max.fromArray(r,9),!(!o.intersectsBox(rs)||rs.distanceToPoint(a)>n))for(const s of Cs){if(!s.ray.intersectBox(rs,n2))continue;const l=n2.distanceTo(a);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of Cs)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of Cs)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function f3(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function pv(e,t){c3(e,t.filter(o=>o.material))}function mv(e,t){var n,a;Kh(e);const o=e.userData.wallGroups;if(o){c3(e,[]);for(const i of o)i.wanted=!1,(n=t==null?void 0:t.residentWalls)==null||n.delete(i),(a=t==null?void 0:t.wantedWalls)==null||a.delete(i),i.material&&f3(i);delete e.userData.wallGroups}}async function d3(e,t){const o=await Ce("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function u3(e,t){r3(e.residentWalls,e.wantedWalls,o=>{f3(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)pv(o,o.userData.wallGroups)}async function vv(e,t,o){var l;const n=await(await d3(e.group.key+".webp",t)).blob();if(!e.wanted)return;const a=await Sa(n,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await mt(),!e.wanted||t.controller.signal.aborted){a.close();return}const i=new so(a);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=A1.get(r))==null?void 0:l.material)??r.material;e.material=new O({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),u3(t,new Set([r]))}function gv(e,t,o,n,a){var h;if(!n||!a)return;const i=d=>{const u=d.geometry;return u.boundingBox||u.computeBoundingBox(),Math.max(o,u.boundingBox.distanceToPoint(n.position))},r=n.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(d=>i(d)<=s+1))return;e.requestedWalls=!0,d3(e.blockPhotos?st?e.blockPhotos+".json":"blocks.json":"index.json",e).then(d=>d.json()).then(d=>{e.blockPhotos&&st?(Object.assign(st,d.photos),e.wallIndex=d.groups):e.wallIndex=d}).catch(d=>{e.controller.signal.aborted||console.warn("Native wall unavailable",d)});return}const l=[];for(const d of e.active.values()){const u=e.wallIndex[d.name];if(u){if(e.blockPhotos||Zh(d,i(d)),!d.userData.wallGroups){const m=((h=d.geometry.index)==null?void 0:h.count)??d.geometry.attributes.position.count;if(!u.every(p=>p.spans.every(([g,v])=>g>=0&&v>0&&g+v<=m&&g%3===0&&v%3===0)))continue;d.userData.wallGroups=u.map(p=>({mesh:d,group:p}))}for(const m of d.userData.wallGroups)m.failed||l.push(m)}}if(!l.length)return;const c=o<s+23?hv(l,n,a,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(c),e.residentWalls=new Set;for(const d of l)d.wanted=e.wantedWalls.has(d),d.material&&e.residentWalls.add(d);if(u3(e,new Set),e.wallBusy)return;const f=c.find(d=>!d.material);f&&(e.wallBusy=!0,vv(f,e,t).catch(d=>{e.controller.signal.aborted||(f.failed=!0,console.warn("Native wall unavailable",d))}).finally(()=>{e.wallBusy=!1}))}function F0(e,t,o){Ka(),R5(e.city,t.active,o)}function h3(e,t){var a,i;mv(e,t),(i=(a=e.userData).releaseShop)==null||i.call(a);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const n=e.material.uniforms.photo.value;n.image.close(),n.dispose(),e.material.dispose()}function p3(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,fr.discard(t),t.controller.abort();for(const o of t.active.values())h3(o,t);t.active.clear(),F0(e,t)}}async function dc(e,t,o){const n=await Ce("/city/detail/"+e,{priority:o?"low":"auto",signal:AbortSignal.any([...o?[o]:[],t.controller.signal,AbortSignal.timeout(12e3)])});if(!n.ok)throw Error(e+" HTTP "+n.status);return n}function m3(e,t){r3(e.active,e.wanted,o=>{h3(e.active.get(o),e),e.active.delete(o);for(const[n]of o.ranges)t.add(n)})}const Xr=new WeakMap;function yv(e,t,o){var a;if(!o||!((a=t==null?void 0:t.extensions)!=null&&a.has("WEBGL_provoking_vertex"))||!t.extensions.has("KHR_parallel_shader_compile"))return;const n=e.city[0];if(!Xr.has(n)){const{uniforms:i,defines:r,side:s,vertexShader:l,fragmentShader:c}=n.material,f=new O({uniforms:i,defines:{...r,DETAIL_FLAT:1},side:s,vertexShader:l,fragmentShader:c});n.material.addEventListener("dispose",()=>{Xr.delete(n),f.dispose()});const h=new he(n.geometry,f);Xr.set(n,Yc(t,h,o,e.quality).then(()=>{var d;t.properties.has(f)&&((d=t.properties.get(f).currentProgram)==null||d.getUniforms())}).catch(()=>{}))}return Xr.get(n)}async function xv(e,t,o,n,a){var l;const i=wv(e,t,o,n,a),r=o.key===J5?l3():void 0;let s;try{s=await i}finally{s!=null&&s.prepared.bookshop||(l=r==null?void 0:r.ink.value)==null||l.dispose()}s&&bv(e,t,o,s,r)}function v3(e,t,o){return Promise.all([dc(e.key+".bin",t,o).then(n=>n.blob()),dc(e.key+".webp",t,o).then(n=>n.blob())])}async function wv(e,t,o,n,a){const i=yv(e,n,a),r=fr.take(o),[s,l]=r&&await r||await v3(o,t);if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:c,mesh:f}=await Sa(l,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:s,key:o.key,centre:e.key==="9327-4742",flat:!!i});if(f.indices&&await i,await mt(),!t.wanted.has(o)||t.controller.signal.aborted){c.close();return}const h=new so(c);if(h.flipY=!1,h.anisotropy=4,h.needsUpdate=!0,!(n&&c.width>=2048&&!await s3(n,h,t.controller.signal,()=>t.wanted.has(o))))return{prepared:f,photo:h}}function bv(e,t,o,{prepared:n,photo:a},i){const r=new Le,{vertices:s,bookshop:l,normals:c,min:f,max:h,center:d,radius:u}=n;n.indices&&r.setIndex(new ve(n.indices,1));const m=new Bc(s,5);r.setAttribute("position",new Xe(m,3,0)),r.setAttribute("uv",new Xe(m,2,3)),r.setAttribute("normal",new ve(c,3)),r.boundingBox=new Yt(new F(...f),new F(...h)),r.boundingSphere=new ft(new F(...d),u);const p=e.city[0].material,g=new O({uniforms:{...p.uniforms,roofLimit:{value:h[1]},photo:{value:a}},side:p.side,defines:r.index?{...p.defines,DETAIL_FLAT:1}:p.defines,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),v=new he(r,g);if(v.userData.refitWalls=Xi(v,n.boxes),r.index){const x=v.onBeforeRender,w=v.onAfterRender;v.onBeforeRender=function(b,M,A,S,z,k){x.call(this,b,M,A,S,z,k);const P=b.extensions.get("WEBGL_provoking_vertex");P.provokingVertexWEBGL(P.FIRST_VERTEX_CONVENTION_WEBGL)},v.onAfterRender=function(b,M,A,S,z,k){try{w.call(this,b,M,A,S,z,k)}finally{const P=b.extensions.get("WEBGL_provoking_vertex");P.provokingVertexWEBGL(P.LAST_VERTEX_CONVENTION_WEBGL)}}}if(v.layers.enable(1),v.name=o.key,l&&(v.userData.releaseShop=iv(v,p.uniforms.grain,i)),o.key===sv){const x=rv(p.uniforms.grain);v.userData.balconies=x,v.add(x)}t.active.set(o,v),e.group.add(v);const y=new Set(o.ranges.map(([x])=>x));m3(t,y),F0(e,t,y)}const Mv=new Set(cv);function zv(e){B4();const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return dc(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(n=>n.ranges.every(([a,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[a])==null?void 0:s.geometry.index.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const i2={matrixWorld:new ye},s2=new ro,Pf=new ye,Yn=new Yt,Kn=new F;function g3(e,t,o,n,a,i,r){var x;if(!((x=e.city)!=null&&x.length))return;const s=e.key==="9327-4742",l=s?390:480,c=t-(e.x??0)*1216,f=o-(e.y??0)*1216,h=Math.hypot(Math.max(-c,c-1216,0),Math.max(-f,f-1216,0));if(n>l+100&&h<340&&Gc())return;if(n>l+100||h>190){p3(e);return}if(!e.detailPhotos&&(n>l||h>155))return;const d=e.detailPhotos||zv(e);if(!d.pages)return;const u=a==null?void 0:a.position,m=s&&u&&i&&n<120&&u.y<22&&Math.abs(a.matrixWorld.elements[9])<.32&&t>550&&o>670;m&&!d.sectionsRequested&&(d.sectionsRequested=!0,dc("sections.bin",d).then(w=>fv(w,d.pages)).then(w=>{d.sections=w}).catch(()=>{d.controller.signal.aborted||console.warn("Using distance-based city detail")}));const p=m&&d.sections?uv(d.sections,a):null;U0=!0;const g=_f(e,d,t,o,n,a,i,s,h,p);d.wanted=new Set(g.map(w=>w.page));const v=new Set;if(m3(d,v),v.size&&F0(e,d,v),!s&&!d.blockPhotos){for(const w of d.active.values())if(Mv.has(w.name)){d.blockPhotos=e.key;break}}if((s||d.blockPhotos)&&gv(d,e.compact,n,a,i),u)for(const w of d.active.values())lv[w.name]&&(w.geometry.boundingBox||w.geometry.computeBoundingBox(),Zh(w,Math.max(n,w.geometry.boundingBox.distanceToPoint(u)),u));if(d.loading)return;const y=g.find(w=>!d.active.has(w.page));if(!y){if($e&&!m&&h===0){const w=$e.turn&&n<112&&a&&i;if(w){const A=i2.matrixWorld.makeTranslation($e.x,0,$e.z).multiply(Pf.makeRotationY($e.turn)).multiply(Pf.makeTranslation(-t,0,-o)).multiply(a.matrixWorld);s2.setFromProjectionMatrix(Pf.copy(A).invert().premultiply(a.projectionMatrix))}const M=(w?_f(e,d,$e.x,$e.z,n,i2,s2,s,h,null):_f(e,d,$e.x,$e.z,$e.distance??n,a,i,s,h,null,$e.dx??$e.x-t,$e.dz??$e.z-o,$e.dy??0)).find(A=>!d.active.has(A.page));M&&(fa={state:d,page:M.page})}return}fr.demand(!0),d.loading=!0,xv(e,d,y.page,r,a).catch(w=>{d.controller.signal.aborted||(d.failed.add(y.page),console.warn("Using base municipal detail",w))}).finally(()=>{fr.demand(!1),d.loading=!1})}function _f(e,t,o,n,a,i,r,s,l,c,f=0,h=0,d=0){let u=0;const m=i&&a>112?i.position.y+d:0;if(r&&a>112&&m>38){const v=i.position;Kn.set(0,-.93,.5).unproject(i).sub(v),Kn.y<0&&(Kn.multiplyScalar((22-m)/Kn.y).add(v),u=Oe.smoothstep(a,112,175)*(1-Oe.smoothstep(m,142,250)))}const p=[];for(const[v,y]of t.pages.entries()){if(t.failed.has(y))continue;const[x,w,b,M]=y.bounds,A=Math.hypot(Math.max(x-o,0,o-b),Math.max(w-n,0,n-M)),S=t.active.has(y)?s?32:12+20*Oe.smoothstep(a,24,60):0,z=(c==null?void 0:c.get(v))||0;if(z>=3){const k=1+.64*(1-Oe.smoothstep(Math.min(b-x,M-w),55,138));p.push({score:-130-z*11*k-S,page:y})}else if(A-S<225){let k=0;if(i&&r&&a<175&&(Yn.min.set(x-f,-2-d,w-h),Yn.max.set(b-f,60-d,M-h),r.intersectsBox(Yn))){const T=i.matrixWorld.elements,L=s?132:35+97*Oe.smoothstep(a,24,126),E=o-T[8]*L,U=n-T[10]*L,j=Math.hypot(Math.max(x-E,0,E-b),Math.max(w-U,0,U-M));if(k=(1-Oe.smoothstep(a,60,175))*(67+Math.max(0,157-j)*1.32),!s&&a<60){const Z=T[12]+f-T[8]*5,G=T[14]+h-T[10]*5,N=Math.hypot(Math.max(x-Z,0,Z-b),Math.max(w-G,0,G-M));k+=74*(1-Oe.smoothstep(N,0,9))*(1-Oe.smoothstep(a,24,60))}}if(u>0&&(Yn.min.set(x-f,-d,w-h),Yn.max.set(b-f,48-d,M-h),r.intersectsBox(Yn))){const T=Kn.x+f,L=Kn.z+h,E=Math.hypot(Math.max(x-T,0,T-b),Math.max(w-L,0,L-M));k+=u*166*(1-Oe.smoothstep(E,0,72))}const P=s?0:105*(1-Oe.smoothstep(Math.min(b-x,M-w),10,105))*(k&&a<60?Oe.smoothstep(A,6,32):1),_=Math.hypot((x+b)*.5-o,(w+M)*.5-n);p.push({score:A-S+_*.15-k+P,page:y})}}const g=s?e.compact?2:4:e.compact||l>0?1:2;return p.sort((v,y)=>v.score-y.score).slice(0,g)}const kv=L5(),Sv=T5(),fr=I5();let $e,fa,U0,P1;function Av(e,t,o,n,a,i,r,s,l){var d;U0=!1,fa=$e=null;const c=navigator.connection;if(e<5e3||n>300||(d=globalThis.document)!=null&&d.hidden||!navigator.onLine||c!=null&&c.saveData||c!=null&&c.effectiveType&&c.effectiveType!=="4g"||c!=null&&c.downlink&&c.downlink<5)return;const f=P1?1.05:.85,h=Sv(e,t,o,a,i,f,s,l);if($e=kv(e,t,o,n,r,.55)??h,r&&h&&$e===h&&Math.hypot(h.x-t,h.z-o)>60*f){const u=.66/f;return h.x=t+(h.x-t)*u,h.z=o+(h.z-o)*u,!0}}function Pv(e){P1=!!$e&&!U0,fr.update(e,fa==null?void 0:fa.state,fa==null?void 0:fa.page,v3,P1,$e==null?void 0:$e.fast),fa=$e=null}Hm.setURLModifier(zr);"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{setTimeout(()=>{var e;return(e=navigator.serviceWorker.controller)==null?void 0:e.postMessage({type:"retain-opening"})},3500)},{once:!0}),setTimeout(()=>navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e)),0));function _v(e,t,o){if(o<610)return[];const n=Math.floor(e/304),a=Math.floor(t/304),i=e/304-n,r=t/304-a,s=(l,c)=>"/ortho/pages/"+(9327+Math.floor(l/4))+"-"+(4742+Math.floor(c/4))+"-"+((l&3)+4*(c&3))+".webp";return[s(n,a),Math.abs(i-.5)>Math.abs(r-.5)?s(n+(i<.5?-1:1),a):s(n,a+(r<.5?-1:1))]}let r2,l2=0,Cf=!1;function Cv(e,t,o,n){var r;const a=navigator.connection;if(o<610||Cf||l2>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||a!=null&&a.saveData||a!=null&&a.effectiveType&&a.effectiveType!=="4g"||a!=null&&a.downlink&&a.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if(r2!==i){r2=i;return}Cf=!0,window.requestIdleCallback(async s=>{var l;try{if(s.timeRemaining()<4||!n()||(await(await je(async()=>{const{prepareGround:c}=await import("./ortho-stream-B6T9C17M.js");return{prepareGround:c}},__vite__mapDeps([8,2,4,5]))).prepareGround(Math.floor(e/1216),Math.floor(t/1216)),!n()))return}catch{return}finally{Cf=!1}for(const c of _v(e,t,o)){const f=zr(c);if(!(!f.startsWith("/hsl-3d/data/")||c2.has(f))){c2.add(f),l2++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:f});break}}})}const c2=new Set;function Tv(e,t=[]){const o=e?.77:1;let n=o,a=0,i=0,r=0,s=0,l,c=12e3,f=!1,h=0,d,u=!1;function m(p,g){const v=p-d;d=p,v>0&&v<25?(h=0,f=!1):u&&(v>=32&&v<=35?++h>=6&&(f=!0):h=0),u=g}for(const p of t)m(p,!0);return u=!1,{ceiling:o,tick:m,sample(p,g=!1){const v=p-l;return l=p,g||!(v>0)||v>350?(r=i=a=s=0,n):(s+=v,r++,v>(f?42:25)&&i++,s<850||(i>=Math.max(4,r*.09)?(n=Math.max(.55,n-(i>r*.35?.15:.08)),a<3e3&&(c=Math.min(45e3,c*1.5)),a=0):(a=i<=1?a+s:0,a>=c&&n<o&&(n=Math.min(o,n+.05),a=0)),r=i=s=0),n)}}}function Lv(){let e,t=0,o=1e3/60;return(n,a)=>{const i=n-e;if(e=n,!a||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function Iv(e){let t=0,o=0,n,a=0;return{wake(i){t=i+1300,a<30&&(o=0)},rate(i,r,s){return r||i<t?60:s>3900?8:!e&&s<110?60:s<500?30:e?10:12},ready(i,r){const s=1e3/r,l=i-n;return n=i,a!==r&&(o=0),a=r,r===60&&Math.abs(l-s)<.16&&o>i&&(o=i),i+1<o?!1:(o=(i-o>s?i:o)+s,!0)}}}const Dv=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],Ev=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let f2,Tf,d2;function y3(e=Date.now()){const t=Math.floor(e/36e5);return t!==f2&&(Tf=u2(t),d2=u2(t+1),f2=t),Tf+(d2-Tf)*(e/36e5-t)}function u2(e){const{day:t,h:o}=_0(e*36e5);return(t===6||t===0?Ev:Dv)[o]}function uc(e){return(e+.5)*.618033988749895%1}function hc(e){const t=globalThis.__hslBoot,o=zr(e),n=t==null?void 0:t.get(o);return n&&t.delete(o),n}async function x3(e){const t=await hc(e);if(t)return t;const o=await Ce(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Zo=40*rt+1,dr=32*rt+1;function Lf(e){const t=new Int8Array(e),o=new Int16Array(dr*Zo);let n=0;for(let i=0;i<dr;i++){let r=0,s=0;for(let l=i*Zo;l<(i+1)*Zo;l++){const c=i?o[l-Zo]:0;let f=t[n++];f===-128&&(f=t[n++]&255|t[n++]<<8),r=o[l]=r+c-s+f,s=c}}if(n!==t.length)throw Error("Unexpected elevation grid size");const a=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)a.set(r+","+i,w3(o,r,i));return{heights:o,regions:a}}const qi=rt*8/4;function w3(e,t,o,n){const a=qi+1,i=new Float32Array(a*a);if(!e&&!n)return i.fill(-2);const r=(t+23)*rt,s=(o+22)*rt,l=new Int16Array(a+1);l.fill(32767);for(let c=-1;c<a;c++){const f=s+c*4,h=Math.max(f,0),d=Math.min(dr-1,f+4);let u=32767;for(let m=-1;m<a;m++){const p=r+m*4,g=Math.max(p,0),v=Math.min(Zo-1,p+4);let y=32767;for(let w=h;w<=d;w++){if(n){for(let M=g;M<=v;M++)y=Math.min(y,q0(n,M,w));continue}const b=w*Zo+v;for(let M=w*Zo+g;M<=b;M++)y=Math.min(y,e[M])}const x=Math.min(l[m+1],y);l[m+1]=y,m>=0&&c>=0&&(i[c*a+m]=Math.min(x,u)*.1-2),u=x}}return i}const Rv=Math.ceil(Zo/8);function q0(e,t,o){const n=(o>>3)*Rv+(t>>3),a=e.address[n];if(!a)return e.base[n];const i=(o&7)*8+(t&7);return a>0?e.base[n]+e.bytes[(a-1)*64+i]:e.full[(-a-1)*64+i]}const Qo=4*rt+4,it=Qo*2+1,Ts=2,mn=(4-Ts)*rt,pi=it-mn,Fv=[[mn,mn,pi,pi]],Uv=[[0,0,it,mn],[0,mn,mn,pi],[pi,mn,it,pi],[0,pi,it,it]];function b3(e,t,o=new Int16Array(it*it)){const n=new Int8Array(e);let a=0;for(const[i,r,s,l]of t)for(let c=r;c<l;c++){let f=0,h=0;for(let d=c*it+i,u=c*it+s;d<u;d++){const m=c>r?o[d-it]:0;let p=n[a++];p===-128&&(p=n[a++]&255|n[a++]<<8),f=o[d]=p+f+m-h,h=m}}if(a!==n.length)throw Error("Invalid centre grid");return o}function qv(e){const t=new Map,o=qi+1,n=new Float32Array(o*o).fill(-2);for(let a=-22;a<10;a+=8)for(let i=-23;i<17;i+=8){if(i>=4||i+8<=-4||a>=4||a+8<=-4){t.set(i+","+a,n);continue}const r=n.slice();t.set(i+","+a,r);for(let s=0;s<o;s++){const l=a*rt+s*4;if(!(Math.abs(l)>Qo-4))for(let c=0;c<o;c++){const f=i*rt+c*4;if(Math.abs(f)>Qo-4)continue;let h=32767;for(let d=-4;d<=4;d++){const u=(Qo+l+d)*it+Qo+f;for(let m=u-4;m<=u+4;m++)h=Math.min(h,e[m])}r[s*o+c]=h*.1-2}}}return t}let mi;async function jv(e){if(typeof Worker>"u")return Lf(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-BymPVhww.js",import.meta.url),{type:"module"}),await new Promise((o,n)=>{t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=n,t.postMessage(e,[e])})}catch{return e.byteLength?Lf(e):Lf(await j0())}finally{t==null||t.terminate()}}let To,Ma,Vv,Mn=Zo,Ns=dr,ur=23*rt,Kc=22*rt;async function j0(e="/terrain.bin"){return x3(e)}let fo=!1,hr=!1,Cl,If,Hr=0;async function pc(e){const t=await j0(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(To=b3(t,Fv),fo=hr=!0):({heights:To,blocks:Ma,regions:mi}=await jv(t),fo=hr=!1),Mn=fo?it:Zo,Ns=fo?it:dr,ur=fo?Qo:23*rt,Kc=fo?Qo:22*rt}async function M3(){const e=await j0("/surround.bin");b3(e,Uv,To),mi=void 0,hr=!1,performance.mark("hsl-surround")}async function V0(){await z3(),hr&&(Cl??(Cl=M3().catch(async()=>{try{await pc()}finally{Cl=void 0}})),await Cl)}function Bv(e,t){return hr?(!Cl&&performance.now()>=Hr&&V0().catch(()=>{Hr=performance.now()+5e3}),e>=-Ts&&e<Ts&&t>=-Ts&&t<Ts):!fo||e>=-4&&e<4&&t>=-4&&t<4?!0:(!If&&performance.now()>=Hr&&(If=pc().catch(o=>{If=null,Hr=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function h2(){return fo}async function Wv(){var e,t;if((e=st)!=null&&e["/centre.bin"])try{await pc("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await M3();return}catch(o){console.warn("Loading full terrain",o)}return pc()}function z3(){return Vv??(Vv=Wv().catch(e=>{console.warn("Terrain unavailable",e)}))}function pa(e,t){return(Ma?q0(Ma,e,t):To[t*Mn+e])*.1}function H(e,t){if(!To&&!Ma)return 0;const o=e/xn,n=t/xn,a=Math.floor(o),i=Math.floor(n),r=o-a,s=n-i,l=a+ur,c=i+Kc;if(fo&&(l<0||c<0||l>=Mn||c>=Ns))return 0;const f=Math.max(0,Math.min(Mn-1,l)),h=Math.max(0,Math.min(Ns-1,c));if(r===0&&s===0)return pa(f,h);const d=l<0||l>=Mn-1?f:f+1,u=c<0||c>=Ns-1?h:h+1,m=pa(d,h),p=pa(f,u);if(r+s<=1){const v=pa(f,h);return v+(m-v)*r+(p-v)*s}const g=pa(d,u);return g+(p-g)*(1-r)+(m-g)*(1-s)}function Nv(){if(fo)return To.slice();const e=new Int16Array(it*it);if(!To&&!Ma)return e;for(let t=0;t<it;t++){const o=Kc-Qo+t;if(Ma)for(let n=0;n<it;n++)e[t*it+n]=q0(Ma,ur-Qo+n,o);else{const n=o*Mn+ur-Qo;e.set(To.subarray(n,n+it),t*it)}}return e}function $v(e,t){return fo&&(mi??(mi=qv(To))),(mi==null?void 0:mi.get(e+","+t))??w3(fo?null:To,e,t,Ma)}function ls(e,t,o,n,a,i){return a+i<=1?e+(t-e)*a+(o-e)*i:n+(o-n)*(1-a)+(t-n)*(1-i)}function Ov(e,t,o){const n=e/xn,a=t/xn,i=Math.floor(n),r=Math.floor(a),s=n-i,l=a-r,c=.5/xn,f=i+ur,h=r+Kc;if(!To&&!Ma||f<0||h<0||f>=Mn-1||h>=Ns-1||s<=c||s>=1-c||l<=c||l>=1-c)return!1;const d=pa(f,h),u=pa(f+1,h),m=pa(f,h+1),p=pa(f+1,h+1);return o[0]=ls(d,u,m,p,s,l),o[1]=ls(d,u,m,p,s+c,l)-ls(d,u,m,p,s-c,l),o[2]=ls(d,u,m,p,s,l+c)-ls(d,u,m,p,s,l-c),!0}const Df=e=>Math.min(1,Math.max(0,e)),_1=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;_1.push([e*Math.cos(o),e*Math.sin(o)])}function Gv(e,t,o,n,a=H){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,c=(x,w)=>(x*l[0]+w*l[2])/Math.sqrt(64+x*x+w*w),f=Math.max(0,r-a(i,s)),h=1/(1+(f/105)**2);let d=0,u=0;for(const[x,w]of _1){const b=Df(1-a(i+x,s+w));d+=b,u+=b*c(x,w)}u=.84*u/Math.max(1,d),d=Df(d/(_1.length*.63));const m=1/(1+((i-175)**2+(s-388)**2)/22500),p=1/(1+(i*i+s*s)/32e5),g={wind:[.004+.09*(1-h)+d*.012,0],surf:[d*h*.47,u-.23],swell:[d*h*.32,u+.23],city:[h*(1-d)*(.009+.045*p+.061*m)*(.43+.57*n),c(141-i,425-s)*m*.64],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1],rain:[0,0],patter:[0,0]};function v(x,w,b,M){const A=g[x];if(w<=0)return;const S=A[0]**2+w**2,z=w**2/S;A[0]=Math.sqrt(S),A[1]+=z*(b-A[1]),A[2]+=z*(M-A[2])}function y(x){if(x.mode==="metro"||x.mode==="ferry")return;const w=x.x-i,b=x.z-s,M=w*w+b*b;if(!(M<14400))return;const A=c(w,b),S=Df((x.speed||0)/16),z=(x.alpha??1)/(1+(M+f*f)/420);x.mode==="train"||x.mode==="tram"?v("rail",z*(.075+S*.63),A,.65+S*.79):(v("motor",z*(.065+.11*S),A,.74+.78*S),v("wheels",z*.21*S,A,.72+.5*S))}f<160&&(t.forEach(y),o==null||o.forEach(y));for(const x of Object.values(g))x[0]=Math.min(.61,x[0]),x[1]=Math.min(.94,Math.max(-.94,x[1]));return g}function Xv(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,n,a,i,r,s,l,c=!1,f=-1/0;const h={};function d(v){console.warn("Environmental sound unavailable",v),l==null||l.quiet(),i==null||i.terminate(),r==null||r.terminate(),o==null||o.close().catch(()=>{}),c=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function u(v){return new Worker(new URL("/hsl-3d/assets/ambience-synth-i-r0u1KZ.js",import.meta.url),{type:"module",name:v})}function m(){o=new t({latencyHint:"playback"}),a=o.createBiquadFilter(),a.type="lowpass",n=o.createGain(),n.gain.value=0,a.connect(n).connect(o.destination),i=u("city"),je(async()=>{const{streetSound:v}=await import("./street-sound-6_z2Hpz4.js");return{streetSound:v}},__vite__mapDeps([9,4,2,5])).then(({streetSound:v})=>{o.state!=="closed"&&(l=v(o,a))}).catch(v=>console.warn("Street effects unavailable",v)),i.onerror=d,i.onmessage=({data:{name:v,pcm:y,sampleRate:x}})=>{const w=o.createBuffer(1,y.length,x);w.copyToChannel(y,0);const b=o.createBufferSource(),M=o.createGain(),A=o.createStereoPanner();b.buffer=w,b.loop=!0,M.gain.value=0,b.connect(M).connect(A).connect(a),b.start(),h[v]={source:b,gain:M,pan:A}}}function p(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function g(){if(!(!o||o.state==="closed")){if(clearTimeout(s),(!c||document.hidden)&&(l==null||l.quiet()),document.hidden){n.gain.cancelScheduledValues(o.currentTime),n.gain.value=0,p();return}f=-1/0,c?o.resume().catch(d):s=setTimeout(p,210),n.gain.setTargetAtTime(c?.82:0,o.currentTime,c?.16:.026)}}return e.addEventListener("click",()=>{try{o||m(),c=!c,e.title=c?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(c)),g()}catch(v){d(v)}}),e.addEventListener("stop-chime",()=>{if(!c||document.hidden||(o==null?void 0:o.state)!=="running")return;const v=o.currentTime;for(const[y,x]of[[784,0],[587,.18]]){const w=o.createOscillator(),b=o.createGain(),M=v+x;w.frequency.value=y,b.gain.setValueAtTime(0,M),b.gain.linearRampToValueAtTime(.07,M+.012),b.gain.exponentialRampToValueAtTime(1e-4,M+.79),w.connect(b).connect(n),w.start(M),w.stop(M+.8)}}),document.addEventListener("visibilitychange",g),function(y,x,w,b,M,A,S,z,k,P){if(!c||y-f<100||document.hidden)return;f=y;const _=Gv(x,w,A,y3());M||P==null||P.sound(_),_.rain[0]&&!r&&(r=u("rain"),r.onmessage=i.onmessage,r.onerror=()=>console.warn("Rain sound unavailable")),M?l==null||l.quiet():l==null||l.update(x,w,A,S,z,k);const T=o.currentTime;a.frequency.setTargetAtTime(b?970:10300,T,.16);for(const L in h){const{gain:E,pan:U,source:j}=h[L],[Z,G,N]=_[L];E.gain.setTargetAtTime(M?0:Z*(b?.66:1),T,.17),U.pan.setTargetAtTime(G,T,.1),N&&j.playbackRate.setTargetAtTime(N,T,.18)}}}function Hv(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new ze(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,c=0){const f=new Ei(l/Math.SQRT2,s/Math.SQRT2,r,4);t(f.rotateY(Math.PI/4).translate(0,i+r/2,0),c)}function n(i,r,s,l,c,f,h=2,d=0,u=10){t(new Km(1,u,Math.ceil(u*.68)).scale(l,c,f).rotateZ(d).translate(i,r,s),h)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),n(0,10.76,0,.49,.49,.49,2,0,24),n(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){n(.115*i,11.87,0,.085,.181,.086,2,-i*.39),n(.204*i,12.01,0,.109,.081,.09),n(.3*i,11.99,0,.081,.032,.041,3,-i*.34),n(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;n(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}n(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new Ei(.076,.097,.58,10).translate(s,.93,r*1.68),1),n(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let c=0;c<=12;c++){const f=c/6-1;l.push(new F(r*1.68,.824+.35*f*f,f*1.68))}if(i<0)for(const c of l)[c.x,c.z]=[c.z,c.x];t(new Ym(new mh(l),16,.018,5,!1),1)}}const a=new he(Fs(e),new O({uniforms:{daylight:q,...xe},vertexShader:`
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
 ${Pe}
 ${Ae}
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
}`}));return a.name="Keisarinnankivi",a.position.set(856.37,H(856.37,739.4),739.4),a.rotation.y=.046,a.layers.enable(1),a}const Yv=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],B0=.046,p2=Math.cos(B0),m2=Math.sin(B0),pr=[];for(const[e,t,o]of Yv){const n=o.split("/");n.forEach((a,i)=>{for(let r=0;r<a.length;r++){if(a[r]===" ")continue;const s=(r-(a.length-1)*.5)*3.1,l=(i-(n.length-1)*.5)*3.08;pr.push({x:750+e*.1+s*p2+l*m2,z:726+t*.1+l*p2-s*m2,tone:a[r],yaw:B0,front:i===0&&(n.length>1||t>220)?-1:1})}})}const v2=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function k3(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&pr.some(n=>Math.abs(n.x-e)<o&&Math.abs(n.z-t)<o)}function Kv(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,n=t+e.dx*e.length,a=o+e.dz*e.length;if(Math.max(t,n)<750||Math.min(t,n)>905||Math.max(o,a)<730||Math.min(o,a)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(k3(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function Zv(e){const t=[],o=[],n=[];function a(l,c,f,h,d,u=1,m=1){const p=t.length/3;t.push(...l,...c,...f,...h),o.push(0,0,d,u,0,d,u,m,d,0,m,d),n.push(p,p+1,p+2,p,p+2,p+3)}function i(l,c,f,h,d,u,m){const p=l-h/2,g=l+h/2,v=c-d/2,y=c+d/2,x=f-u/2,w=f+u/2;for(const b of[x,w])a([p,v,b],[g,v,b],[g,y,b],[p,y,b],m,h,d);for(const b of[p,g])a([b,v,x],[b,v,w],[b,y,w],[b,y,x],m,u,d);a([p,y,x],[g,y,x],[g,y,w],[p,y,w],m,h,u)}const r=e?10:2;for(let l=0;l<4;l++){let f=function(h,d,u){const m=1.506*h*d,p=1.506*d;return[Math.cos(c)*m+Math.sin(c)*p,3.35-1.03*d-.078*(1-h*h)*d-u,Math.cos(c)*p-Math.sin(c)*m]};const c=l*Math.PI/2;for(let h=0;h<r;h++){const d=2*h/r-1,u=2*(h+1)/r-1,m=e?3:1;for(let p=0;p<m;p++){const g=p/m,v=(p+1)/m;a(f(d,g,0),f(u,g,0),f(u,v,0),f(d,v,0),0)}a(f(d,1,0),f(u,1,0),f(u,1,.225),f(d,1,.225),1)}}for(const l of[-1.4,1.4])for(const c of[-1.4,1.4])i(l,1.043,c,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const c of[-1.4,1.4]){i(c,.09,l,.176,.18,.176,12),i(c,1.89,l,.066,.136,.066,12),i(c,2.18,l,.071,.113,.071,12);const f=c*.61;a([c,1.89,l],[f,2.186,l],[f,2.215,l],[c,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);a([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),a([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),a([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const c=(l-2)*.522;for(let f=0;f<3;f++)i(c+.016*Math.sin(l+f),.913+f*.109,1.036,.488-f*.023,.103,.58-f*.022,16+f);for(let f=0;f<8;f++){const h=(d,u)=>[c+(d-4)*.059,u,-.854+.041*Math.sin(d*1.35+l)];a(h(f,1.03),h(f+1,1.03),h(f+1,1.871),h(f,1.871),19)}i(c,.916,1.02,.504,.135,.688,5),a([c-.236,1.113,.706],[c+.236,1.113,.706],[c+.236,.988,1.337],[c-.236,.988,1.337],6+l);for(const f of[-.244,.244])i(c+f,1.031,.817,.021,.185,.27,5);i(c,1.056,.694,.499,.188,.024,5),i(c,1.164,.803,.014,.214,.011,4),a([c-.132,1.185,.84],[c+.132,1.185,.84],[c+.132,1.317,.81],[c-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new Le;return s.setIndex(n),s.setAttribute("position",new ze(t,3)),s.setAttribute("detail",new ze(o,3)),s}function Qv(e){const t={value:null},o={value:!1},n=new O({uniforms:{waveTime:Qe,signs:t,ready:o,...xe},side:ct,vertexShader:`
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
  ${Pe}
  ${Ae}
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
}`}),a=new Wc,i=new F(825,0,755);a.position.copy(i);for(const r of[!0,!1]){const s=new Ge(Zv(r),n,pr.length);s.position.copy(i).multiplyScalar(-1);const l=new Ri;for(const[c,f]of pr.entries())l.position.set(f.x,H(f.x,f.z),f.z),l.rotation.y=f.yaw+(f.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(c,l.matrix),s.setColorAt(c,new dt(...f.tone==="w"?[.94,.935,.914]:f.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},Aa("/torikauppa.webp",!0,c=>{t.value=c,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",a.addLevel(s,r?0:145,.1)}return a.addLevel(new bo,1480,.08),a.visible=q.value,e.add(a),a}function Jv(e,t,o,n,a){const i=n-o.time;if(o===a&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:a,time:n,dx:0,dz:0,turn:0,start:n};if(t&&n>=t.time&&n-t.time<.5){if(t.latest!==a){const c=t.x-e.x,f=t.z-e.z;c*c+f*f<225&&(r.dx=c,r.dz=f,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(n-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function eg(e,t,o){const n=e.angle*Math.PI/180,a=Math.sin(n),i=Math.cos(n);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,c=l*i-s*a;if(!(c<35))return Math.max(-.003,Math.min(.003,(s*i+l*a)/(c*c)))}return 0}function S3(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function A3(e,t,o,n,a){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=n(e.x-r*i,e.z-s*i),c=n(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-c,i*2),bank:Math.atan2(n(e.x+s,e.z-r)-n(e.x-s,e.z+r),2),level:Math.max(a,(l+c)*.5)}}function tg(e,t,o,n,a=!1,i=!1){var b;const r=e.mode==="bus",s=-e.angle*Math.PI/180,l=n(e.x,e.z),{slope:c,bank:f,level:h}=A3(e,s,t,n,l),d=new Un(c,s,f,"YXZ"),u=r?0:((b=e.hinges)==null?void 0:b[0])??0,m=-t/6;function p(M,A,S){i||(M=-M);const z=Math.cos(u),k=Math.sin(u),P=new F(z*M+k*(S-m),A,m+z*(S-m)-k*M).applyEuler(d);return P.y+=h-l+.025,P}const g=-t*.5+(r?0:.23),v=r?(t-.46)/9:(t/3-.92)/6,y=g+.23+1.75*v,x=i?p(r?.94:.86,1.83,y-.06):a?p(r?.614:0,1.966,g+.842):p(r?.35:.64,2.035,-t/2-(o?2.16:1.55)),w=i?p(4.2,1.54,y-(o?3.2:3.75)):a?p(r?.614:0,o?.344:-.48,g-7.5):p(r?.56:0,1.935,-t/2+(r?.91:1.14));return{yaw:Math.atan2(x.x,x.z),pitch:Math.atan2(x.y,Math.hypot(x.x,x.z)),distance:x.length(),aim:w}}function og(e,t,o,n="deck"){const{level:a,slope:i,bank:r}=S3(e,t),s=new Un(i,-e.angle*Math.PI/180,r,"YXZ");function l(d,u,m=0){const p=new F(m,d,u).applyEuler(s);return p.y+=a+.025-o,p}const c=n==="bridge",f=n==="bench",h=c?l(9.08,-3.86):f?l(6.1,-8.3,-2.04):l(6.51,-5.18);return{yaw:Math.atan2(h.x,h.z),pitch:Math.atan2(h.y,Math.hypot(h.x,h.z)),distance:h.length(),aim:c?l(7.5,-23):f?l(5.55,-15,-11.2):l(5.1,-21)}}function ag(e,t,o,n=!1,a="roof"){var v,y;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((v=e.railOffsets)==null?void 0:v[1])??0,c=-t/4,f=l*s+c*r,h=c*s-l*r,d=o(e.x+f,e.z+h)-o(e.x,e.z),u=(x,w,b)=>{const M=-x/c;return{x:M*f+s*w,y:M*d+b+.025,z:M*h-r*w}};if(a==="driver"){const x=((y=e.railOffsets)==null?void 0:y[0])??0,w=x*s+2*c*r,b=2*c*s-x*r,M=o(e.x+w,e.z+b)-o(e.x,e.z),A=(z,k)=>({x:w+(w-f)*z/-c,y:M+(M-d)*z/-c+k+.025,z:b+(b-h)*z/-c}),S=A(.18,2.64);return{yaw:Math.atan2(S.x,S.z),pitch:Math.atan2(S.y,Math.hypot(S.x,S.z)),distance:Math.hypot(S.x,S.y,S.z),aim:A(18,1.3)}}const m={side:[u(2.2,4.8,2.15),u(5.8,1.5,2.04)],seat:[u(3.67,.23,2.126),u(9.4,n?-.75:.18,2.22)],window:[u(4.65,1.01,2.05),u(5.48,2.4,2.015)],roof:[u(n?1.04:2.94,1.14,5.34),u(8.35,n?.24:.04,n?4.35:5.14)]},[p,g]=m[a];return{yaw:Math.atan2(p.x,p.z),pitch:Math.atan2(p.y,Math.hypot(p.x,p.z)),distance:Math.hypot(p.x,p.y,p.z),aim:g}}const W0={streetscape:{value:null},probeEye:{value:new F},probeWeight:{value:0}},ng=[0,4,1,5],g2=new dt;let La,Yr,Ia=0,y2=-1/0,x2,w2=-1/0;function ig(e,t,o,n,a,i,r,s,l=!1){const{probeEye:c,probeWeight:f,streetscape:h}=W0,d=De();if(!s||a>165||(d?!l||i<.72:i<.8)){f.value=0,Ia=0;return}if(d&&r-w2<25)return;const u=c.value,m=Math.hypot(o-u.x,n-u.z);if((x2!==q.value||m>26)&&(Ia=0,f.value=0),Ia===0&&f.value>0&&r-y2<(m<.25?1e3:420)&&m<1.5)return;La||(Yr=new Vm(d?96:256,{generateMipmaps:!1,minFilter:_t}),La=new Zm(.35,d?105:185,Yr),La.layers.set(1),La.coordinateSystem=e.coordinateSystem,La.updateCoordinateSystem(),h.value=Yr.texture),Ia===0&&(x2=q.value,y2=r,u.set(o,H(o,n)+2.35,n),La.position.copy(u),La.updateMatrixWorld()),w2=r;const p=ng[Ia%4],g=e.getRenderTarget(),v=t.background,y=e.getClearAlpha();e.getClearColor(g2);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Yr,p),e.render(t,La.children[p])}finally{e.setRenderTarget(g),e.setClearColor(g2,y),t.background=v}Ia=(Ia+1)%4,Ia||(f.value=1)}const b2=new Yt,Kr=new F;class P3 extends qn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ze(t,3)),this.setAttribute("uv",new ze(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,n=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),n.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new Ya(o,6,1);return this.setAttribute("instanceStart",new Xe(n,3,0)),this.setAttribute("instanceEnd",new Xe(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new Ya(o,6,1);return this.setAttribute("instanceColorStart",new Xe(n,3,0)),this.setAttribute("instanceColorEnd",new Xe(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Qm(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),b2.setFromBufferAttribute(o),this.boundingBox.union(b2))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ft),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let i=0,r=t.count;i<r;i++)Kr.fromBufferAttribute(t,i),a=Math.max(a,n.distanceToSquared(Kr)),Kr.fromBufferAttribute(o,i),a=Math.max(a,n.distanceToSquared(Kr));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}kl.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new $t},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};zl.line={uniforms:vh.merge([kl.common,kl.fog,kl.line]),vertexShader:`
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
		`};class N0 extends O{constructor(t){super({type:"LineMaterial",uniforms:vh.clone(zl.line.uniforms),vertexShader:zl.line.vertexShader,fragmentShader:zl.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Ef=new Bt,M2=new F,z2=new F,yt=new Bt,xt=new Bt,Fo=new Bt,Rf=new F,Ff=new ye,zt=new Jm,k2=new F,Zr=new Yt,Qr=new ft,Uo=new Bt;let Go,zn;function S2(e,t,o){return Uo.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Uo.multiplyScalar(1/Uo.w),Uo.x=zn/o.width,Uo.y=zn/o.height,Uo.applyMatrix4(e.projectionMatrixInverse),Uo.multiplyScalar(1/Uo.w),Math.abs(Math.max(Uo.x,Uo.y))}function sg(e,t){const o=e.matrixWorld,n=e.geometry,a=n.attributes.instanceStart,i=n.attributes.instanceEnd,r=Math.min(n.instanceCount,a.count);for(let s=0,l=r;s<l;s++){zt.start.fromBufferAttribute(a,s),zt.end.fromBufferAttribute(i,s),zt.applyMatrix4(o);const c=new F,f=new F;Go.distanceSqToSegment(zt.start,zt.end,f,c),f.distanceTo(c)<zn*.5&&t.push({point:f,pointOnLine:c,distance:Go.origin.distanceTo(f),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function rg(e,t,o){const n=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,c=s.attributes.instanceEnd,f=Math.min(s.instanceCount,l.count),h=-t.near;Go.at(1,Fo),Fo.w=1,Fo.applyMatrix4(t.matrixWorldInverse),Fo.applyMatrix4(n),Fo.multiplyScalar(1/Fo.w),Fo.x*=i.x/2,Fo.y*=i.y/2,Fo.z=0,Rf.copy(Fo),Ff.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,u=f;d<u;d++){if(yt.fromBufferAttribute(l,d),xt.fromBufferAttribute(c,d),yt.w=1,xt.w=1,yt.applyMatrix4(Ff),xt.applyMatrix4(Ff),yt.z>h&&xt.z>h)continue;if(yt.z>h){const x=yt.z-xt.z,w=(yt.z-h)/x;yt.lerp(xt,w)}else if(xt.z>h){const x=xt.z-yt.z,w=(xt.z-h)/x;xt.lerp(yt,w)}yt.applyMatrix4(n),xt.applyMatrix4(n),yt.multiplyScalar(1/yt.w),xt.multiplyScalar(1/xt.w),yt.x*=i.x/2,yt.y*=i.y/2,xt.x*=i.x/2,xt.y*=i.y/2,zt.start.copy(yt),zt.start.z=0,zt.end.copy(xt),zt.end.z=0;const p=zt.closestPointToPointParameter(Rf,!0);zt.at(p,k2);const g=Oe.lerp(yt.z,xt.z,p),v=g>=-1&&g<=1,y=Rf.distanceTo(k2)<zn*.5;if(v&&y){zt.start.fromBufferAttribute(l,d),zt.end.fromBufferAttribute(c,d),zt.start.applyMatrix4(r),zt.end.applyMatrix4(r);const x=new F,w=new F;Go.distanceSqToSegment(zt.start,zt.end,w,x),o.push({point:w,pointOnLine:x,distance:Go.origin.distanceTo(w),object:e,face:null,faceIndex:d,uv:null,uv1:null})}}}class lg extends he{constructor(t=new P3,o=new N0({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,n=t.attributes.instanceEnd,a=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)M2.fromBufferAttribute(o,r),z2.fromBufferAttribute(n,r),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+M2.distanceTo(z2);const i=new Ya(a,2,1);return t.setAttribute("instanceDistanceStart",new Xe(i,1,0)),t.setAttribute("instanceDistanceEnd",new Xe(i,1,1)),this}raycast(t,o){const n=this.material.worldUnits,a=t.camera;if(a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Go=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;zn=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),Qr.copy(s.boundingSphere).applyMatrix4(r);let c;if(n)c=zn*.5;else{const h=Math.max(a.near,Qr.distanceToPoint(Go.origin));c=S2(a,h,l.resolution)}if(Qr.radius+=c,Go.intersectsSphere(Qr)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),Zr.copy(s.boundingBox).applyMatrix4(r);let f;if(n)f=zn*.5;else{const h=Math.max(a.near,Zr.distanceToPoint(Go.origin));f=S2(a,h,l.resolution)}Zr.expandByScalar(f),Go.intersectsBox(Zr)!==!1&&(n?sg(this,o):rg(this,a,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(Ef),this.material.uniforms.resolution.value.set(Ef.z,Ef.w))}}class C1 extends P3{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setPositions(n),this}setColors(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setColors(n),this}setFromPoints(t){const o=t.length-1,n=new Float32Array(6*o);for(let a=0;a<o;a++)n[6*a]=t[a].x,n[6*a+1]=t[a].y,n[6*a+2]=t[a].z||0,n[6*a+3]=t[a+1].x,n[6*a+4]=t[a+1].y,n[6*a+5]=t[a+1].z||0;return super.setPositions(n),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class cg extends lg{constructor(t=new C1,o=new N0({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function fg(e,t=H){const o=[];function n(a,i){o.push(a,t(a,i)+.18,i)}for(let a=0;a<e.length;a++){const[i,r]=e[a];if(!a){n(i,r);continue}const[s,l]=e[a-1],c=Math.ceil(Math.hypot(i-s,r-l)/3);for(let f=1;f<=c;f++)n(s+(i-s)*f/c,l+(r-l)*f/c)}return o}function dg(e){let t,o;const n=[6,3].map((a,i)=>{const r=new N0({linewidth:a,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new cg(new C1,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(a,i,r)=>{if(a!==t){if(o&&o.dispose(),t=a,o=null,a){const s=fg(a.line);s.length>=6&&(o=new C1().setPositions(s),n[1].material.color.set(i))}for(const s of n)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<n.length;s++)n[s].material.linewidth=(s?3:6)*r}}function _3(e,t,o,n){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(n,o,t).then(()=>{var a;(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!n.parent||n.visible||Gt()||document.hidden)return;const i=e.getRenderTarget(),r=new vo(1,1);try{n.visible=!0,e.setRenderTarget(r),e.render(n,o)}finally{n.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}function ug({vertices:e,index:t}){const o=new Le,n=new Bc(e,10);o.setIndex(new ve(t,1));for(const[a,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(a,new Xe(n,i,r));return o}function hg(e){const t=new O({uniforms:{daylight:q,waveTime:Qe,...xe},side:ct,vertexShader:`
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
  ${Ae}
  ${Pe}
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
}`});let o;return(n,a,i,r,s=!1)=>{const l=io(i,495,o==null?void 0:o.visible,50)&&io(Math.abs(n-195),528,o==null?void 0:o.visible,55)&&io(Math.abs(a-413),390,o==null?void 0:o.visible,40);return(l||s)&&!o&&r&&(o=new he(ug(r),t),o.layers.enable(1),e.add(o)),o&&(o.visible=l),o}}function pg(e,t,o,n,a,i){const r=1/Math.sqrt(7.839999999999999+a*a),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,c=a*r,f=n.dz,h=n.dx,d=1.76*s,u=i*s,m=.91+.17*n.shape;e[t]=(f*d+h*u*c)*.98,e[t+1]=l*u*.98,e[t+2]=(f*u*c-h*d)*.98,e[t+3]=0,e[t+4]=h*d*c-f*u,e[t+5]=l*d,e[t+6]=h*u+f*d*c,e[t+7]=0,e[t+8]=l*h*m,e[t+9]=-c*m,e[t+10]=l*f*m,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}const Ai=3,ya={roadFilm:{value:0},coachCount:{value:0},coachPose:{value:new Float32Array(Ai*4)},coachGrade:{value:new Float32Array(Ai*4)},tailPower:{value:new Float32Array(Ai)}},Da=[],Jr=new Float64Array(Ai);function mg(e,t,o,n,a,i,r){if(Da.length=0,ya.coachCount.value=0,i>140)return Da;const s=(r?75:Math.min(75,i*2.7))**2;r&&(n=r.x,a=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let c=(l.x-n)**2+(l.z-a)**2;if(!(c<=s))continue;l===o&&(c=-1);let f=Da.length;for(;f>0&&Jr[f-1]>c;)f--;if(f!==Ai){for(let h=Math.min(Da.length,Ai-1);h>f;h--)Da[h]=Da[h-1],Jr[h]=Jr[h-1];Da[f]=l,Jr[f]=c}}return Da}function vg(e,t,o,n,a,i,r=!1){const s=4*ya.coachCount.value++,l=ya.coachPose.value,c=ya.coachGrade.value;l[s]=e.x,l[s+1]=e.z,l[s+2]=Math.cos(t),l[s+3]=Math.sin(t),ya.tailPower.value[s>>2]=r?2.45:1,c[s]=i*.5,c[s+1]=o,c[s+2]=Math.tan(n),c[s+3]=Math.tan(a)}const $0=`
uniform float roadFilm;



void damp(inout vec3 base, vec3 eye, inout vec2 slope, inout float gloss,
float pores, float pool, float exposure, float amount){
float wet=roadFilm*amount*(1.-smoothstep(80.,160.,length(eye)));
float water=smoothstep(.15,.43,pores+pool+wet*.23);
float skin=wet*(.21+.79*water);
slope*=1.-.77*skin;
float cosine=clamp(dot(normalize(eye),vec3(slope.x,1.,slope.y)),0.,1.);
float grazing=1.-cosine;
grazing*=grazing;
vec3 sky=daylight?vec3(.62,.69,.76)*(.65+.35*exposure):vec3(.15,.20,.29);
base=mix(base*(1.-.29*wet),sky,(.025+.56*grazing*grazing)*skin);
gloss=mix(gloss,1.,skin);
}
uniform int coachCount;
uniform float tailPower[3];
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



float nearBody=0.;
if(x<width+.74&&z<halfBody+.65&&abs(h)<.78){
vec2 d=vec2(x-width,z-halfBody);
float clearance=length(max(d+vec2(.19,.28),vec2(0.)));
float contact=1.-smoothstep(.0,.92,clearance);
float wheel=tram?abs(mod(q.y+halfBody,halfBody/1.5)-halfBody/3.)-(halfBody/3.-1.98):z-(halfBody-2.54);
float axleDistance=length(vec2((x-width+.055)*1.5,wheel));
float tire=z<halfBody?1.-smoothstep(.12,.57,axleDistance):0.;
nearBody=max(contact*.77,tire*.94)*(1.-smoothstep(.12,.78,abs(h)));
}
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
tint=vec3(.125,.009,.004)*tailPower[i];
}
float albedo=clamp(dot(base,vec3(.8,2.,.5)),.13,1.06);
base+=tint*amount*fade*(.32+.94*albedo+roadFilm*.55*polish);
}
return base;
}`,C3=`
uniform int coachCount;
uniform float tailPower[3];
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
lit+=(front?vec3(1.,1.04,1.12):vec3(.30,.024,.009)*tailPower[i])*face*strength*fade*cut;
}
}
return lit;
}
`,gg=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function yg(e,t){return(e+48-t)%48}function xg(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,n,a,i]of gg){const r=o-e.x,s=n-e.z;if(Math.abs(r)>36||Math.abs(s)>36||yg(t,i)<26)continue;const c=Math.cos(a),f=Math.sin(a);if(c*e.dx+f*e.dz<.86||Math.abs(f*r-c*s)>4.4)continue;const h=r*c+s*f-e.half-.95;if(h<-.45||h>31||h<e.speed*e.speed/10-.45)continue;const d=Math.max(0,h);return e.desired=Math.min(e.desired,Math.sqrt(6*d),1.85*d),!0}return!1}const wg=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],bg=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function Mg(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const n=o>0?bg:wg;for(let a=1;a<n.length;a++){const[i,r]=n[a-1],[s,l]=n[a];if(e<i||e>s)continue;const c=r+(l-r)*(e-i)/(s-i);if(Math.abs(c-t)<2.12)return c}return t}function zg(e,t=!0){let o=38127;const n=()=>(o=o*16807%2147483647)/2147483647,a=[];for(const[i,r]of e){let f=function(v){v=Math.max(0,Math.min(c,v));let y=0,x=s-1;for(;x-y>1;){const A=y+x>>1;l[A]>v?x=A:y=A}const w=(v-l[y])/(l[x]-l[y]||1),b=(r[y*2]*(1-w)+r[x*2]*w)*.1,M=(r[y*2+1]*(1-w)+r[x*2+1]*w)*.1;return[b,Mg(b,M,r[x*2]-r[y*2])]};const s=r.length/2,l=new Float32Array(s);for(let v=1;v<s;v++)l[v]=l[v-1]+Math.hypot(r[v*2]-r[v*2-2],r[v*2+1]-r[v*2-1])*.1;const c=l[s-1],h=[];for(let v=0;v<=c+2;v+=2){const[y,x]=f(v-2.2),[w,b]=f(v+2.2),M=Math.hypot(w-y,b-x),[A,S]=f(v);h.push({x:(2*A+y+w)/4,z:(2*S+x+b)/4,dx:(w-y)/M,dz:(b-x)/M})}const d=5.7+i*1.04+n()*.45;for(let v=0;v<h.length;v++){const y=h[Math.max(0,v-2)],x=h[Math.min(h.length-1,v+5)];h[v].speed=d*Math.max(.47,1-1.6*(1-y.dx*x.dx-y.dz*x.dz))}const u=new Float64Array(h.length*5);for(let v=0;v<h.length;v++){const y=h[v];u[v*5]=y.x,u[v*5+1]=y.z,u[v*5+2]=y.speed,u[v*5+3]=y.dx,u[v*5+4]=y.dz}const m=Math.max(1,Math.floor(c/(i>=3?128:172))),p=c/m,g=n();for(let v=0;v<m;v++)a.push({path:t?h:null,samples:u,grade:i,length:c,t:p*(v+g+n()*.35)%c,speed:d,paint:n(),shape:n(),alpha:0,waiting:0,half:2.45,x:-0,z:-0,desired:-0,dx:-0,dz:-0,next:null,shown:!1,braking:!1})}return a}function kg(e,t,o,n){const a=e.t*.5|0,i=a*5,r=e.t*.5-a,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,c=s[i+4]+(s[i+9]-s[i+4])*r,f=Math.hypot(l,c)||1;return e.dx=l/f,e.dz=c/f,!0}function Sg(e,t,o,n){if(e.samples)return kg(e,t,o,n);const a=Math.floor(e.t/2),i=e.path[a],r=e.path[a+1],s=e.t/2-a;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=i.dx+(r.dx-i.dx)*s,c=i.dz+(r.dz-i.dz)*s,f=Math.hypot(l,c)||1;return e.dx=l/f,e.dz=c/f,!0}function T1(e,t,o,n){const a=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+n*e.dz)-e.half-a*t.half-i*r,Math.abs(o*e.dz-n*e.dx)-1.04-i*t.half-a*r,Math.abs(o*t.dx+n*t.dz)-t.half-a*e.half-i*1.04,Math.abs(o*t.dz-n*t.dx)-r-i*e.half-a*1.04)}function Ag(e,t){const o=t.x-e.x,n=t.z-e.z;if(Math.abs(o)>46||Math.abs(n)>46)return;const a=o*e.dx+n*e.dz;if(a<0||a>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+n*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const c=T1(e,t,o,n);if(c<1.6||T1(e,t,o+s*i,n+s*r)<.85){const f=l>.85?Math.max(0,(c-2)*.75+.6*t.speed):Math.max(0,(c-2)*.41);e.desired=Math.min(e.desired,f)}}const Pi=new Array(4096),T3=new Uint16Array(Pi.length),Uf=[],Pg=[];let L1=0;const Zc=(e,t)=>e&63|(t&63)<<6;function A2(e){const t=Zc(Math.floor(e.x/48),Math.floor(e.z/48));Pi[t]||(T3[L1++]=t),e.next=Pi[t],Pi[t]=e}function P2(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=20;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=Pi[Zc(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,c=s.z-e.z;Math.abs(l)<24&&Math.abs(c)<24&&(a=Math.min(a,T1(e,s,l,c)))}else e!==s&&(s.hsl||s.alpha>.25)&&Ag(e,s);return a}const Tl=new Int32Array(4096);let Ll=new Int32Array(512);function _g(e){Tl.fill(-1),Ll.length<e.length&&(Ll=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const n=Zc(Math.floor(o.px/48),Math.floor(o.pz/48));Ll[t]=Tl[n],Tl[n]=t}}function Cg(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=1/0;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=Tl[Zc(r,i)];s>=0;s=Ll[s]){const l=t[s],c=l.px-e.x,f=l.pz-e.z,h=c*e.dx+f*e.dz;if(h<-e.half-1||h>32)continue;const d=f*e.dx-c*e.dz;if(Math.abs(d)>7||(a=Math.min(a,Math.max(Math.abs(h)-e.half-.32,Math.abs(d)-1.29)),h<0))continue;const u=l.vx||0,m=l.vz||0,p=m*e.dx-u*e.dz,g=Math.max(2,e.speed-u*e.dx-m*e.dz),v=Math.min(2.5,(h+e.half)/g);if(Math.abs(d)>1.48&&Math.sign(d)*(d+v*p)>1.48)continue;const y=Math.max(0,h-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*y),y*1.8)}return a}function Tg(e,t,o,n,a,i,r,s,l=[]){var g;const c=Math.max(0,Math.min(.1,a)),f=Pg;let h=0,d=0,u=0;for(;L1;)Pi[T3[--L1]]=null;s!=null&&s.length&&_g(s);for(const v of i){if(v.mode!=="bus"&&v.mode!=="tram"||(t-v.x)**2+(o-v.z)**2>(n+55)**2)continue;const y=v.angle*Math.PI/180,x=Uf[g=h++]??(Uf[g]={hsl:!0});x.x=v.x,x.z=v.z,x.dx=Math.sin(y),x.dz=-Math.cos(y),x.speed=v.speed||0,x.half=v.mode==="bus"?6.9:14.5,A2(x)}const m=s==null?void 0:s[s.length-1],p=m!=null&&m.player?m:null;for(const v of e){if(p&&c>0&&v.alpha>.25){const y=p.px-v.x,x=p.pz-v.z,w=y*v.dx+x*v.dz;if(w>0&&w<10&&Math.abs(y*v.dz-x*v.dx)<1.74){const b=Math.max(0,w-v.half-.82);v.speed*c>b&&(v.speed=b/c)}}if(v.t+=v.speed*c,v.t>=v.length&&(v.t%=v.length),!Sg(v,t,o,(n+30)**2)){v.alpha=0,v.speed=v.desired,v.waiting=0;continue}v.shown=!1,A2(v),f[d++]=v}f.length=d;for(const v of f)P2(v,!1);for(const v of f){const y=s!=null&&s.length?Cg(v,s):1/0,x=xg(v,r)||v.desired<1.1&&(s==null?void 0:s.length)&&y<3,w=v.speed-v.desired>1;v.speed+=Math.max(-5*c,Math.min(2.1*c,v.desired-v.speed)),v.waiting=!x&&v.speed<1.1?v.waiting+c:0,v.waiting>5&&(v.speed=5),v.braking=w||v.speed<1.2;const b=Math.min(P2(v,!0),y*3),M=Math.min(1,v.t/15,(v.length-v.t)/15,(n-Math.hypot(t-v.x,o-v.z))/64,b/1.35,v.waiting>4?0:1);v.alpha=Math.max(0,Math.min(v.alpha+c*2,M)),v.alpha>.01&&(v.shown=!0,l[u++]=v)}for(const v of f)v.next=null;return l.length=u,l}const el=180,_2=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]],L3={daylight:q,...Vn,...ya,...xe,...W0},Il=new O({uniforms:L3,vertexShader:`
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
${Ae}
${Sr}
${C3}
${Pe}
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
}`}),Lg=new O({uniforms:L3,transparent:!0,depthWrite:!1,vertexShader:`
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
 ${Ae}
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
}`});async function Ig(e){await Promise.resolve();let t;try{return await new Promise((o,n)=>{t=new Worker(new URL("/hsl-3d/assets/traffic.worker-DDof70ZX.js",import.meta.url),{type:"module"}),t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=()=>{n(Error("Traffic worker unavailable"))},e.then(a=>t==null?void 0:t.postMessage(a)).catch(n)})}catch{return zg(await e,!1)}finally{t==null||t.terminate(),t=void 0}}function Dg(e,t,o,n){let a,i,r=!1;const s=Ce("/traffic.json").then(h=>h.json()),l=Ig(s),c=s.then(async()=>{await mt(32);const h=new bo,d=Eg(h,t,i);return r=!0,i=void 0,o.extensions.has("KHR_parallel_shader_compile")&&o.compile(h,n,e),o.initTexture(Il.uniforms.registration.value),{group:h,animate:d}});Promise.all([c,l]).then(async([{group:h,animate:d},u])=>{await mt(32),e.add(h),a=d(u,await s),performance.mark("hsl-traffic",{detail:u.length})}).catch(h=>console.warn("Simulated traffic unavailable",h));const f=(h,d,u,m,p,g,v,y,x,w)=>a==null?void 0:a(h,d,u,m,p,g,v,y,x,w);return f.prepare=h=>{r||(i=h)},f}function Eg(e,t,o){Il.uniforms.skyline=t;const n=document.createElement("canvas");n.width=224,n.height=1792;const a=n.getContext("2d");a.textAlign="center";for(let y=0;y<32;y++){const x=y*56;a.fillStyle="#101416",a.fillRect(0,x,224,56),a.fillStyle="#f2f4f3",a.fillRect(2,x+2,220,52),a.fillStyle="#214c99",a.fillRect(2,x+2,23,52),a.fillStyle="white",a.font="bold 11px Arial",a.fillText("FIN",13,x+45),a.fillStyle="#101416",a.font="bold 41px Arial",a.fillText(["SIM","VIS","HSL","MAP"][y%4]+"-"+(101+347*y%893),122,x+43,185)}const i=new Eo(n);i.anisotropy=4,Il.uniforms.registration={value:i};let r=0;function s(y){const x=new Ge((o==null?void 0:o[y?0:1])??r4(y),Il,el),w=new Ge(new yo(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),Lg,el),b=new Ot(new Float32Array(el*4),4).setUsage(Kt);for(const M of[x,w])M.count=0,M.visible=!1,M.frustumCulled=!1,M.geometry.setAttribute("style",b),e.add(M);return x.setColorAt(0,new dt),x.instanceMatrix.setUsage(Kt),w.instanceMatrix=x.instanceMatrix,{bodies:x,shadows:w,style:b}}const l=s(!0),c=s(!1),f=[l,c],h=De()?47:76,d=new F,u=new dt,m=new ft(d,6),p=[];let g,v=!1;return(y,x)=>(w,b,M,A,S,z,k,P,_,T)=>{var G;const L=A-r;r=A;for(const{bodies:N,shadows:fe}of f)N.count=fe.count=0,N.visible=fe.visible=!1;if(M>=1550||!y.length){g==null||g();return}T&&M>850&&!v&&A>6&&!((G=navigator.connection)!=null&&G.saveData)&&(v=!0,je(async()=>{const{ahead:N}=await import("./traffic-ahead-CFqBEGo-.js");return{ahead:N}},__vite__mapDeps([10,4,2,5])).then(({ahead:N})=>{g=N(x,y)}).catch(()=>{}));const E=Math.min(930,Math.max(600,350+M*.73));let U=0;const j=M>850&&!(k!=null&&k.length)?T||(L>.014&&L<.019?1/60:0):0,Z=(g==null?void 0:g(w,b,E,A,j,S,L))??Tg(y,w,b,E,L,S,A,k,p);for(const N of Z){if(U>=el)break;const fe=N.x,Ct=N.z;if(P!=null&&P.planes&&Ui(P.planes,fe,Ct,.035,6)&&(!_||_.planes&&Ui(_.planes,fe,Ct,.035,6)))continue;const Tt=H(fe+1.4*N.dx,Ct+1.4*N.dz),vt=H(fe-1.4*N.dx,Ct-1.4*N.dz);if(d.set(fe,(Tt+vt)/2+.035,Ct),P&&!P.intersectsSphere(m)&&!(_!=null&&_.intersectsSphere(m)))continue;U++;const Zt=H(fe-.88*N.dz,Ct+.88*N.dx),_a=H(fe+.88*N.dz,Ct-.88*N.dx);N.detailed=io(d.distanceTo(z),h,N.detailed,14);const{bodies:ko,style:Ca}=N.detailed?l:c,na=ko.count++;pg(ko.instanceMatrix.array,na*16,d,N,vt-Tt,_a-Zt),ko.setColorAt(na,u.setRGB(..._2[Math.floor(N.paint*_2.length)])),Ca.setXYZW(na,N.shape,N.alpha*Math.min(1,(1550-M)/350),+N.braking,N.t/.337%(Math.PI*2))}for(const{bodies:N,shadows:fe,style:Ct}of f)fe.count=N.count,N.count&&(N.visible=fe.visible=!0,kt(Ct,N.count),kt(N.instanceMatrix,N.count),kt(N.instanceColor,N.count));return Z}}const Dl={shoreImage:{value:null},shoreProject:{value:new ye},shoreStrength:{value:0}},bt=new Vc;bt.layers.set(1);bt.layers.enable(2);const El=new F,Rg=new F,C2=new F,T2=new dt,L2=new Oi,I2=new Oi,D2=new F;let E2,R2,qf,tl=-1/0,F2=-1/0,U2,q2=!1,Ls=0;function Fg(){Ls=3}function Ug(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let n=0;n<5;n++){const a=El.set((o-2)*.44,(n-2)*.44,0).unproject(e).sub(e.position).normalize();if(a.y>=-.01)continue;const i=-e.position.y/a.y;if(!(i>t*2.7+60)&&(a.multiplyScalar(i).add(e.position),H(a.x,a.z)<.22))return!0}return!1}function qg(e,t,o,n,a,i,r=!1){const s=Dl.shoreStrength,l=De();if(n>1e3||(l?!r||a<.75:a<.8)){s.value=0;return}const c=o.projectionMatrix.elements,f=E2!==c[0]||R2!==c[5];if((i-F2>160||D2.distanceToSquared(o.position)>2600||Math.abs(I2.dot(o.quaternion))<.998||f)&&(D2.copy(o.position),I2.copy(o.quaternion),E2=c[0],R2=c[5],q2=Ug(o,n),F2=i),!q2){s.value=0;return}const h=Math.abs(L2.dot(o.quaternion)),d=!s.value||U2!==q.value||f||h<.996;if(s.value=1-Oe.smoothstep(n,640,1e3),l&&!d&&i-tl<180||!d&&!Ls&&i-tl<550&&(i-tl<50||h>.99996&&C2.distanceToSquared(o.position)<.02))return;Ls&&(Ls=l?0:Ls-1),tl=i,U2=q.value,C2.copy(o.position),L2.copy(o.quaternion),qf??(qf=new vo(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:Fn})),bt.position.copy(o.position),bt.position.y*=-1,bt.up.copy(Rg.set(0,1,0).applyQuaternion(o.quaternion)),bt.up.y*=-1,El.set(0,0,-1).applyQuaternion(o.quaternion),El.y*=-1,bt.lookAt(El.add(bt.position)),bt.projectionMatrix.copy(o.projectionMatrix),bt.projectionMatrix.elements[0]*=.9,bt.projectionMatrix.elements[5]*=.9,bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.updateMatrixWorld(),Dl.shoreProject.value.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse);const u=t.background,m=e.getRenderTarget(),p=e.getClearAlpha();e.getClearColor(T2);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(qf),e.render(t,bt)}finally{e.setRenderTarget(m),e.setClearColor(T2,p),t.background=u}Dl.shoreImage.value=qf.texture}const mc=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function jg(){const e=[],t=[],o=[],n=[.98,.985,.99],a=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[c,f,h,d]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let u=0;u<10;u++){const m=u*Math.PI/5,p=Math.cos(m);if(e.push(h*Math.sin(m),f+d*p,c),t.push(...s<3?r:s>=6&&s<=8&&p>.3?a:n,0),s){const g=s*10+u,v=s*10+(u+1)%10;o.push(g-10,g,v,g-10,v,v-10)}}s++}for(const c of[-1,1])for(const[f,h,d,u]of[[.035,-.084,.105,a],[.2,-.068,.129,a],[.34,-.109,.096,a],[.51,-.053,.099,a],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,n],[.71,.151,.154,i]]){const m=e.length/3;for(let p=0;p<3;p++)if(e.push(c*f,[.019,.032,.009][p],[h,h*.64+d*.36,d][p]),t.push(...p===2&&u===a?n:u,1),f>.035&&p){const g=m+p;o.push(g-4,g-3,g,g-4,g,g-1)}}const l=new Le;return l.setAttribute("position",new ze(e,3)),l.setAttribute("feather",new ze(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function Vg(){const e=jg();e.setAttribute("bend",new Ot(new Float32Array(mc.length*4),4).setUsage(Kt));const t=new O({side:ct,transparent:!0,forceSinglePass:!0,vertexShader:`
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
float sun = max(0.,dot(n,${L0}));
vec3 c = base*(vec3(.62,.68,.77)+sun*vec3(.47,.40,.31));
float d = length(p);
gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
}`}),o=new Ge(e,t,mc.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(Kt),o.frustumCulled=!1,o}function Bg(e){const t=new Ri,o=new ft(t.position,.8),n=new ye,a=new ro;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!q.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let c=0,f=!1;for(let h=0;h<mc.length;h++){const d=mc[h];if((l.x-d[0])**2+(l.z-d[1])**2>390**2)continue;const[u,m,p,g,v,y,x]=d,w=2*y/(g+v),b=w*s+x,M=.53*s+h*1.4,A=Math.cos(b),S=Math.sin(b);if(t.position.set(u+g*A,p+1.25*Math.sin(M),m+v*S),t.position.distanceToSquared(l)>286**2||(f||(a.setFromProjectionMatrix(n.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),f=!0),!a.intersectsSphere(o)))continue;i||(i=Vg(),e.add(i));const z=-g*w*S,k=v*w*A,P=Math.sqrt(z*z+k*k);t.rotation.set(Math.atan2(.6625*Math.cos(M),P),Math.atan2(-z,-k),-Math.atan(g*v*w**3/(9.81*P)),"YXZ"),t.updateMatrix(),i.setMatrixAt(c,t.matrix);const _=s*(21+h*.31)+x,T=Oe.smoothstep(Math.sin(M*1.6),.48,.95),L=.19+T*.59*Math.sin(_),E=-.16+T*.85*Math.sin(_-.65);i.geometry.attributes.bend.setXYZW(c++,Math.cos(L),Math.sin(L),Math.cos(E),Math.sin(E))}c&&(i.visible=!0,i.count=c,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const Wg=new O({uniforms:{daylight:q,...xe},side:ct,vertexShader:`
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
    ${Pe}
    ${Ae}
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
}`});function Ng(e,t){const{xyz:o,uv:n,finish:a,index:i,bounds:[r,s,l,c]}=t,f=new Le;f.setAttribute("position",new ve(o,3)),f.setAttribute("uv",new ve(n,2)),f.setAttribute("finish",new ve(a,1)),f.setIndex(new ve(i,1)),f.boundingSphere=new ft(new F(r,s,l),c);const h=new he(f,Wg);h.layers.enable(1);const d=new Wc;d.position.copy(f.boundingSphere.center),h.position.copy(d.position).multiplyScalar(-1),d.addLevel(h,0),d.addLevel(new bo,c+(t.detail?320:1700),.08),e.add(d)}async function $g(e){const t=new Worker(new URL("/hsl-3d/assets/harbor.worker-BLBttyE6.js",import.meta.url),{type:"module"});try{const o=Nv();return await new Promise((n,a)=>{t.onmessage=({data:i})=>n(i),t.onerror=t.onmessageerror=a,t.postMessage({bytes:e,heights:o},[o.buffer])})}finally{t.terminate()}}async function Og(e){try{const t=await Ce("/harbor.json");if(!t.ok)throw Error(t.status);const[o]=await Promise.all([t.arrayBuffer(),V0()]);let n;try{n=await $g(o)}catch{const{harborMeshes:i}=await je(async()=>{const{harborMeshes:r}=await import("./harbor-meshes-2JxLKpsb.js");return{harborMeshes:r}},__vite__mapDeps([11,12,4,2,5]));n=i(JSON.parse(new TextDecoder().decode(o)),H)}let a=performance.now();for(const i of n)i&&Ng(e,i),!(performance.now()-a<3)&&(await new Promise(requestAnimationFrame),a=performance.now());Ka(),performance.mark("hsl-harbor",{detail:Array.isArray(n)?"worker":"fallback"})}catch(t){console.warn("Harbour unavailable",t)}}function vc(e){return{attendance:e.attendance,size:e.size,skin:e.skin,hair:e.hair,coat:e.coat,choice:e.choice,x:e.x??-0,z:e.z??-0,yaw:e.yaw??-0,length:e.length??-0,start:e.start??-0,speed:e.speed??-0,offset:e.offset??-0,route:e.route,duration:e.duration??-0,seated:!!e.seated,market:!!e.market,seller:!!e.seller,locked:!!e.locked,riding:!1,crosses:!1,detailed:!1,fine:!1,shelters:void 0,next:null,grip:e.grip,angles:new Float32Array(6),time:void 0,dt:-0,distance:-0,dx:e.dx??-0,dz:e.dz??-0,vx:-0,vz:-0,ax:e.ax??-0,az:e.az??-0,px:e.px??-0,pz:e.pz??-0,lastX:-0,lastZ:-0,lastAx:-0,lastAz:-0,avoidX:-0,avoidZ:-0,y:e.y??-0,ground:e.ground,raise:e.raise??-0,dir:e.dir??-0,lean:-0,walk:-0,lift:-0,phase:e.phase??-0}}const I3=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,n,a,i,r,s])=>{const l=Math.hypot(n-t,a-o);return{id:e,x:t,z:o,d:l,u:(n-t)/l,v:(a-o)/l,r:i/2,h:r,lit:s}});function Rl(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function Fl(e,t,o){if(t<0||t>e.d){const n=t<0?-10:e.d+10,a=o(...Rl(e,n))+.04;return e.h-.42+(a-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function Mw(e,t,o,n){const{d:a,r:i,lit:r}=o,s=(f,h,d)=>{const[u,m]=Rl(o,f,h);return[u,Fl(o,f,n)+d,m]};function l(f,h,d,u,m,p,g,v){const y=s(h,u,g),x=s(d,u,g),w=s(d,m,g),b=s(h,m,g),M=s(h,u,p),A=s(d,u,p),S=s(d,m,p),z=s(h,m,p),k=r&&v===2&&h>=0&&d<=a?10+Math.round(100*a/c):v;f.quad(y,x,w,b,k,h,d,m-u),f.quad(M,z,S,A,3),f.quad(y,M,A,x,v===2?3:v),f.quad(w,S,z,b,v===2?3:v),f.quad(y,b,z,M,v),f.quad(x,A,S,w,v)}const c=Math.ceil(a/4)*2;for(const[f,h]of[[-10,0],[0,a/2],[a/2,a],[a,a+10]]){l(e,f,h,-i,i,-.23,0,2);for(const d of[-1,1]){const u=d*(i-.14);l(e,f,h,u-.12,u+.12,-.56,-.21,3),l(e,f,h,u-.11,u+.11,0,.135,3),l(e,f,h,u-.068,u+.068,1.08,1.18,3);for(const m of[.4,.64,.88])l(t,f,h,u-.024,u+.024,m,m+.04,4);if(f<0||h>a)for(let m=1;m<=5;m++){const p=f<0?-m*2:a+m*2;l(t,p-.045,p+.045,u-.045,u+.045,.13,1.08,4)}}}for(let f=0;f<=c;f++){const h=f*a/c;for(const d of[-1,1]){const u=d*(i-.14);l(t,h-.052,h+.052,u-.052,u+.052,.125,1.08,4),(f===0||f===c||f%5===0)&&e.post(Rl(o,h,u*.87),0,[[.23,-.5],[.23,Fl(o,h,n)-.47,3]])}if((f===0||f===c||f%5===0)&&l(e,h-.22,h+.22,-i,i,-.8,-.52,3),r&&f%10===5){const d=i-.14;t.post(Rl(o,h,d),Fl(o,h,n),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}function D3(e,t=!1){return I3.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
vec2 axis=vec2(${o.u},${o.v});
vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
}`).join(`
`)}function Gg(e,t,o){(e<2167.5||e>2700.5||t<2767.5||t>3296.5)&&Ov(e,t,o)||(o[0]=cs(e,t),o[1]=cs(e+.5,t)-cs(e-.5,t),o[2]=cs(e,t+.5)-cs(e,t-.5))}function cs(e,t){const o=H(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const n of I3){const a=(e-n.x)*n.u+(t-n.z)*n.v;if(a>=-10&&a<=n.d+10&&Math.abs((t-n.z)*n.u-(e-n.x)*n.v)<=n.r)return Math.max(o,Fl(n,a,H))}return o}function Xg(e){let t=127;for(const o of e)t=(t*173+o.charCodeAt(0))%2147483647;return e==="H2044"||t*16807%2147483647<=.49*2147483647?t:0}function Hg(e,t,o){const{row:n}=e,a=n[3]&1?"tram":"bus";let i=1/0;const r=e.target,s=e.line;if(e.target=null,e.focus=e.turn=e.open=0,!(o.filter&&o.filter!==a))for(const l of o.vehicles){if(l.mode!==a||!(o.time>=l.time&&o.time-l.time<4))continue;const c=l.x-t.px,f=l.z-t.pz,h=c*c+f*f;if(h>42**2||h>=i)continue;const d=c*e.s-f*e.c;if(d<1.5||d>11)continue;const u=l.angle*Math.PI/180;if(!Number.isFinite(u))continue;const m=f*Math.cos(u)-c*Math.sin(u),p=Number.isFinite(l.speed)&&l.speed>=0&&l.speed<.6&&h<13**2;if(!(!p&&!(l.speed>0&&m>0&&m*m>.38*h))){if(o.online){const g=o.history(l.id,!0),v=g==null?void 0:g.points[g.cursor];if(!v||v.time!==l.time||v.line!==l.line||!(n.poleId&&v.nextStop===n.poleId)&&!(p&&l.doors===1&&r===l&&s===l.line))continue}else if(!e.lines.includes(String(l.line))||h>20**2||Math.cos(u)*-e.s+Math.sin(u)*e.c<.8)continue;i=h,e.target=l,e.line=l.line,e.focus=Math.min(1,(42-Math.sqrt(h))/15),e.open=p&&l.doors===1?1:0,e.turn=Math.max(-1.17,Math.min(1.17,Math.atan2(c*e.c+f*e.s,d)))}}}function Yg(e,t,o,n){const a=n-e.last;a>=0&&a<1||t.grip.fill(0),(!(a>=0&&a<1)||n>=e.next||e.online!==o.online)&&((e.online!==o.online||!(a>=0&&a<1))&&(e.target=null),e.online=o.online,Hg(e,t,o),e.next=n+.14+t.phase*.08),e.last=n;const i=1-Math.exp(-Math.min(.1,Math.max(0,a))*(e.focus?4.5+2*t.phase:2.8)),r=t.grip;r[1]+=(e.turn-r[1])*i,r[2]+=(e.focus-r[2])*i,r[3]+=(e.open-r[3])*i}const j2=[],Is=new Map,I1=[],E3=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function Kg(e,t){Is.clear(),j2.length=0,I1.length=0;for(const o of e){const[,,n,a,i,,,r,s]=o;if(!(a&2))continue;const l=Math.cos(n),c=Math.sin(n),f={x:r,z:s,c:l,s:c,base:t(r,s)};j2.push(f);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++){const y=E3(r,s)+g+v*65536;Is.has(y)||Is.set(y,[]),Is.get(y).push(f)}if(!(a&4))continue;let h=Xg(i);if(!h)continue;const d=h;let u=0;const m=()=>(h=h*16807%2147483647)/2147483647,p=m();for(const g of p<.095?[-.194,1.008]:[.121+m()*.687]){const v=r+g*l-.174*c,y=s+g*c+.174*l,x=vc({attendance:uc(d+u++),seated:!0,locked:!0,dx:0,dz:0,px:v,pz:y,ax:v,az:y,raise:0,ground:0,y:f.base+.074,dir:Math.PI-n,phase:m(),size:.908+m()*.13,skin:Math.sqrt(m()),hair:m(),choice:m()});x.grip=new Float32Array(4),x.bench={row:o,c:l,s:c,lines:o[6].split(" "),last:-1/0},I1.push(x)}}}function Zg(e,t,o,n,a,i,r=1,s,l){for(const c of I1)c.attendance>=r||(c.ax-n)**2+(c.az-a)**2>i*i||(c.distance=(c.ax-o.x)**2+(c.az-o.z)**2+(c.y-o.y)**2,c.coat=t[Math.floor(c.choice*t.length)],s!=null&&s.vehicles&&c.distance<55**2&&Yg(c.bench,c,s,l),e.push(c))}function Qg(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const n=o?-.268:.096,a=-Math.acos((t-.078-.411*Math.cos(n))/.441),i=o*3;e.angles[i]=a,e.angles[i+1]=n-a,e.angles[i+2]=-n}}function Jg(e){const t=Is.get(E3(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:n,c:a,s:i}of t){const r=e.ax-o,s=e.az-n;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,c=r*e.dz-s*e.dx,f=Math.abs(e.dx*a+e.dz*i),h=Math.abs(e.dz*a-e.dx*i),d=2.1*f+.71*h+.4,m=2.1*h+.71*f+.42-Math.abs(c);if(m<=0)continue;const p=Math.max(0,Math.min(1,1-(Math.abs(l)-d)/(2.3+m*1.35))),g=(c<-1e-4?-1:1)*m*p*p*(3-2*p);e.ax+=e.dz*g,e.az-=e.dx*g}e.dt||(e.px=e.ax,e.pz=e.az)}}function ey(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:n,s:a}of e.shelters){const i=(e.px-t)*n+(e.pz-o)*a,r=(e.pz-o)*n-(e.px-t)*a,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*n,e.pz+=Math.sign(i)*s*a):(e.px-=Math.sign(r||1)*l*a,e.pz+=Math.sign(r||1)*l*n))}}const ty=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),vi={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:ty}};let V2=!1;function R3(){if(V2||typeof document>"u")return;V2=!0;const e=De();for(const[t,o,n]of[["/commuters.webp",vi.faceSheet,vi.faceReady],["/outerwear.webp",vi.fabricSheet,vi.fabricReady]])Ce(t).then(a=>{if(!a.ok)throw Error(a.statusText);return a.blob()}).then(a=>Sa(a,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async a=>{const i=new so(a);i.flipY=!1,i.anisotropy=4,await mt(),i.needsUpdate=!0,o.value=i,n.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const oy=`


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
`,D1=`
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
`,Ar=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}],O0=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),F3={value:0};function U3(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const n of Ar){const a=e-n.x,i=t-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw),l=Math.abs(-a*s-i*r-4.85)-4.85,c=Math.abs(r*a-s*i)-n.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,c))+Math.min(0,Math.max(l,c)))}return o}function ay(e,t,o=0){return U3(e,t)<=o}function q3(e,t){const o=Math.max(0,Math.min(1,(2.5-U3(e,t))/1.48));return 4.93*o*o*(3-2*o)}let fs;function ny(){if(fs)return fs;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,n]of Ar.entries()){const a=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,a,1024,128),t.fillStyle="#cf1525",t.fillRect(0,a,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,a+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,a+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,a+43,288),t.fillStyle="#10549b",t.fillRect(0,a+75,65,53),t.fillRect(957,a+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(n.code,17,a+105),t.fillText(n.code,973,a+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,a+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,n]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const a=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(a,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(n,a-28,i+27,98)}return fs=new Eo(e),fs.anisotropy=4,fs}function iy(e,t,o){for(const[n,a]of Ar.entries())o[n].forEach((i,r)=>{const s=r===1,l=new O({uniforms:{daylight:q,...xe,treadPhase:F3,...O0[a.code==="K"?0:1],signs:{value:ny()}},transparent:s,depthWrite:!s,side:s?ct:e4,vertexShader:`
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
    ${Pe}
    ${Ae}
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
}`});l.forceSinglePass=!0;const c=new he(i,l);c.rotation.y=a.yaw,c.position.set(a.x,t(a.x,a.z)+.01,a.z),s||c.layers.enable(1),e.group.add(c),e.concourse.push(c)})}const[po,sy]=Ar,ni=216,mr=.76,$s=20,Ul=e=>Math.max(0,Math.min(1,e));function Xo(e){const t=Ul(e);return t*t*(3-2*t)}const nn=(e,t,o)=>new F(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),gc=1.61,B2=9.21;function G0(e,t){return t?.995:e===po?-.995:1.835}function X0(e){return H(e.x,e.z)+.01}function j3(e){const t=G0(e,!1),o=e===po?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],n=new mh([nn(e,t,gc),nn(e,t,.15),nn(e,t,-3.3),...o.map(([a,i])=>new F(a,0,i)),nn(po,.995,-6.8),nn(po,.995,-3.6),nn(po,.995,.15),nn(po,.995,gc)]);return n.arcLengthDivisions=512,{path:n,length:n.getLength(),p:e}}const ry=j3(po),ly=j3(sy),yc=new F,xc=new F,qt=new F;function cy(e){return Array.from({length:ni/12},(t,o)=>{const n=o*7%18;return vc({attendance:uc(o),route:o%2?ly:ry,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*n,skin:.38+.033*n,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],grip:new Float32Array(4)})})}function E1(e,t){const n=Math.min(.82,e);return .5*e+(t-.5)*(e-n+n*n/(2*.82))}function fy(e,t){const{path:o,length:n,p:a}=e.route,i=e.duration*mr,r=(n-.41)/(i-.82),s=i-t,l=t<i/2?E1(t,r):n-E1(s,r),c=Math.min(l,n-l),f=l<n/2?a:po,h=gc-c;o.getPointAt(Ul(l/n),qt),o.getPointAt(Ul((l-.05)/n),yc),o.getPointAt(Ul((l+.05)/n),xc);const d=-Math.sign(G0(f,l>n/2))*.435*(1-Xo(c/1.26));qt.x+=d*Math.cos(f.yaw),qt.z-=d*Math.sin(f.yaw);const u=.05*e.size*(1-Xo(Math.min(t,s)/.76)),m=l>n/2?-1:1;qt.x-=m*u*Math.sin(f.yaw),qt.z-=m*u*Math.cos(f.yaw);const p=Xo((c-1.6)/.49),g=X0(f)+.03+.039*Xo((h-1.06)/.15);e.y=g+(H(qt.x,qt.z)-g)*p,e.walk=Xo(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=c<3.3,e.ground=p,e.riding=!1,e.raise=0}function W2(e,t,o,n){const a=o?n:$s-n,i=gc+.38*a,r=G0(t,o),s=.069-3.863*Math.min(20,a)/20;e.riding=a<=$s,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=X0(t)+s;let l=i;const c=-Math.sign(r)*.435;let f=r+c,h=t.yaw+(o?Math.PI:0);if(!e.riding){const p=(a-$s)*mr,g=t===po?11.55:14.15,v=E1(p,1.21),y=Xo((v+B2-g-1.92)/1.52);if(f=(r+c*(1-Xo(v/1.55)))*(1-y),l=B2+v,l>g+3.46)return!1;h+=Math.atan2(Math.sign(r)*y*1.35,1),e.walk=Xo(p/.78),e.phase=(1+(o?v:-v)/(1.27*e.size)%1)%1}if(e.riding){const p=t===po?1:-1,g=o?.085:.146,v=-.978+.055+(5.508-i-(o?1:-1)*(g-.05*e.size))*.5;e.grip[0]=p*Xo((a-.25)/1.47)*Xo((19.92-a)/1.47),e.grip[1]=p*((t===po?.846:.876)-.435)/e.size,e.grip[2]=(v+.034-s)/e.size,e.grip[3]=g/e.size}const d=Math.sin(h),u=Math.cos(h),m=.05*e.size*(1-e.walk);return qt.set(t.x+f*Math.cos(t.yaw)-l*Math.sin(t.yaw)-d*m,0,t.z-f*Math.sin(t.yaw)-l*Math.cos(t.yaw)-u*m),yc.copy(qt),xc.set(qt.x+d,0,qt.z+u),e.raise=e.y-H(qt.x,qt.z),!0}function dy(e,t){e.grip[0]=0;let n=((t/mr-e.offset)%ni+ni)%ni;n>ni/3&&(n-=ni);const a=n+e.duration+$s;if(n>=0){if(!W2(e,po,!0,n))return!1}else if(a<=$s){if(!W2(e,e.route.p,!1,a))return!1}else fy(e,(n+e.duration)*mr);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(xc.x-yc.x,xc.z-yc.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=qt.x,e.az=qt.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function uy(e){if(!e.riding)return;const t=e.px<140?0:1,o=Ar[t],n=O0[t],a=n.occupants.value;if(a>=5)return;n.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),c=n.riders.value;c[4*a]=i*s-r*l,c[4*a+1]=e.y-X0(o),c[4*a+2]=i*l+r*s,c[4*a+3]=e.size,n.coats.value.set(e.coat,a*3)}function hy(e){for(const t of O0)t.occupants.value=0;F3.value=e/mr%1}const ol=.441,ds=.411,Zn=.53,wc=1.27,py=Math.PI*2,V3=e=>Math.max(0,Math.min(1,e));function Na(e){const t=V3(e);return t*t*(3-2*t)}function my(e){const t=e.phase%1,o=e.walk,a=-.008-.046*(.5+.5*Math.cos(py*2*(t-.022)))*o;e.lift=a;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,c;if(r<=Zn)s=(Zn*.5-r)*wc,c=-.175*(1-Na(r/.115))+.43*Na((r-.395)/.135),l=0;else{const v=(r-Zn)/(1-Zn);s=wc*(Na(v)-v*(1-Zn)-Zn/2),c=.43+.29*Math.sin(Math.PI*v)-.605*Na(v/.86),l=.075*Math.sin(Math.PI*v)**2}s*=o,c*=o;const f=c>0?.2:-.099,h=.078*Math.cos(c)+.018+f*Math.sin(c)+l*o,d=.948+a-h,u=s*s+d*d,m=Math.acos(Math.max(-1,Math.min(1,(u-ol*ol-ds*ds)/(2*ol*ds)))),p=-Math.atan2(s,d)-Math.atan2(ds*Math.sin(m),ol+ds*Math.cos(m)),g=i*3;e.angles[g]=p,e.angles[g+1]=m,e.angles[g+2]=c-m-p}}function vy(e,t){const o=(e.start+t*e.speed)%(e.length*2),n=o<e.length?1:-1,a=Math.min(o,e.length*2-o),i=Math.min(a,e.length-a),r=a+(a<e.length*.5?-1:1)*i*(1-V3(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(n<0?Math.PI:0)+n*(r>e.length*.5?1:-1)*(1-Na(i/.83))*Math.PI*.5,e.walk=Na(i/.68),e.vx=n*e.dx*e.speed,e.vz=n*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(wc*e.size)%1),e.avoidX=e.avoidZ=0}const al=new Array(256*256).fill(null),N2=[],$2=(e,t)=>e&255|(t&255)<<8;function gy(e,t,o,n){const a=e.vx-t.vx,i=e.vz-t.vz,r=-(o*a+n*i)/(a*a+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*a,c=n+s*i,f=l*l+c*c;if(f>.96*.96)return;const h=Math.sqrt(f),d=Math.sqrt(a*a+i*i),u=d>.08?1/d:0,m=l*i-c*a<-.015?-1:1,p=u?i*u*m:e.dz,g=u?-a*u*m:-e.dx,v=.52*(.96-h)*(1-Na((r-.4)/.76))*(r<0?1-Na(-r/.64):1);e.locked&&t.locked||(e.avoidX+=p*v,e.avoidZ+=g*v,t.avoidX-=p*v,t.avoidZ-=g*v)}function yy(e,t){const o=e.px-t.px,n=e.pz-t.pz,a=.337*(e.size+t.size),i=o*o+n*n;if(i>=a*a||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(a-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,c=(r>1e-4?n/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=c),t.locked||(t.px-=l,t.pz-=c)}const jf=[],Vf=[];function B3(e){e.seated?Qg(e):my(e)}function xy(e,t=!0){let o=0,n=0;for(const a of e){const i=Math.floor(a.ax/4),r=Math.floor(a.az/4),s=$2(i,r);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)for(let f=al[$2(i+c,r+l)];f;f=f.next){const h=a.ax-f.ax,d=a.az-f.az;Math.abs(h)>3.8||Math.abs(d)>3.8||Math.abs(a.raise-f.raise)>.38||(gy(a,f,h,d),Math.abs(h)<2.5&&Math.abs(d)<2.5&&(jf[n]=a,Vf[n++]=f))}a.next=al[s],a.next||(N2[o++]=s),al[s]=a}for(let a=0;a<o;a++)al[N2[a]]=null;for(const a of e){const i=a.dt?1-Math.exp(-a.dt*6.4):1,r=a.avoidX*a.avoidX+a.avoidZ*a.avoidZ,s=r>.75*.75?.75/Math.sqrt(r):1;a.lastX=a.px,a.lastZ=a.pz,a.locked||(a.px=a.ax+(a.px-(a.lastAx??a.ax))*(1-i)+a.avoidX*i*s,a.pz=a.az+(a.pz-(a.lastAz??a.az))*(1-i)+a.avoidZ*i*s),a.lastAx=a.ax,a.lastAz=a.az}for(let a=0;a<4;a++)for(let i=0;i<n;i++)yy(jf[i],Vf[i]);jf.fill(null,0,n),Vf.fill(null,0,n);for(const a of e){if(a.next=null,a.shelters&&ey(a),a.dt&&!a.locked){const i=a.px-a.lastX,r=a.pz-a.lastZ,s=Math.sqrt(i*i+r*r);a.route||(a.phase=(a.phase+Math.min(s,2*a.dt)/(wc*a.size))%1);const l=Math.atan2(i,r)-a.dir,c=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(l),Math.cos(l))));a.lean+=(c*a.walk-a.lean)*(1-Math.exp(-a.dt*7))}else a.lean=0;t&&B3(a)}}const gi=460,yi=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],W3={value:new Bt},N3=`
uniform vec4 crowdExtent;
float pedestrianCoverage(vec2 pos){
return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
}`,$3={crowdExtent:W3,daylight:q,...Vn,...ya,...xe},wy=new O({uniforms:{...$3,...vi},vertexShader:`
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
float attention=seated?grip.z:0.;
bool checking=fract(21.79*gait.z+8.78*gait.w)<(seated?.59:.195);
bool device=kind==40.||kind==41.;
float haircut=fract(4.79*gait.z+17.26*gait.w);
   ${oy}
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
   ${c4}
if(kind==9.)pigment=skin;
if(device){
if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}

p.yz-=vec2(.031,.011);
pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
}
   ${f4}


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
if(kind>7.)bend(p,n,1.16,-1.86+.018*stride+.62*attention);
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
if(face){
float pitch=checking?.32:(.076+.067*sin(shoes.w*1.35+gait.w*54.))*(1.-gait.y);
bend(p,n,1.535,mix(pitch,-.13,attention));
}
float glance=checking?-.17:.195*sin(shoes.w+gait.w*21.);
if(face){
float jaw=smoothstep(1.5,1.58,position.y);
p.y-=.008*jaw;
}
float turn=face?glance : -.078*cos(gait.x)*gait.y;
if(seated)turn=mix(turn,grip.y*(face?1.:.22),attention);
turn*=smoothstep(.97,1.44,position.y);
mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
p.xz=rot*p.xz;n.xz=rot*n.xz;
float idle=1.-gait.y;
float breath=sin(shoes.w*2.15+gait.z*37.);
float weight=idle*(.032*sin(gait.z*61.)+.008*breath);
float free=1.-abs(grip.x)*step(.1,grip.x*joint.y);
p.y+=idle*.004*breath*smoothstep(1.,1.4,p.y)*free;
p.x+=weight*smoothstep(.86,1.54,p.y)*free;
bend(p,n,.948,(.044+.026*gait.w+.016*idle*breath+(seated?.095*grip.w:0.))*free);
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
 ${D1}
 ${l4}
varying vec3 cloth;
flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
uniform bool daylight;
 ${Ae}
 ${Sr}
${C3}
 ${Pe}
 ${N3}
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
}`}),by=new O({uniforms:$3,transparent:!0,depthWrite:!1,side:ct,vertexShader:`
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
 ${Ae}
 ${N3}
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
}`}),H0=64;let Lo,oo,wo,_o,Y0,K0,O2=!1;function My(e){if(oo||!Lo)return;const t=new qn;for(const o of["position","normal","joint"])t.setAttribute(o,Lo.geometry.attributes[o]);t.setIndex(new ve(e,1)),oo=R1(t,H0),K0.push(oo),Y0.add(oo)}function zy(){O2||typeof document>"u"||(O2=!0,fetch(new URL("/hsl-3d/assets/walker-mid-CwY6FHjW.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>{const t=new Uint16Array(e);t.length&&t.length%3===0&&t.every(o=>o<Lo.geometry.attributes.position.count)&&My(t)}).catch(()=>{}))}const O3={origin:3,axisScale:3,legs:4},ky={...O3,grade:2,coatTint:3,gait:4,shoes:4,grip:4},Sy={...O3,pavement:3};class G3 extends he{constructor(t,o,n,a){const i=t.isInstancedBufferGeometry?t:new qn;if(i!==t){i.setIndex(t.index);for(const[c,f]of Object.entries(t.attributes))i.setAttribute(c,f);i.boundingSphere=t.boundingSphere}super(i,o);const r=Object.values(a).reduce((c,f)=>c+f,0),s=this.stream=new Ya(new Float32Array(n*r),r).setUsage(Kt);let l=0;for(const[c,f]of Object.entries(a))i.setAttribute(c,new Xe(s,f,l)),l+=f;this.range={start:0,count:0},this.frustumCulled=this.visible=!1,this.count=0}get count(){return this.geometry.instanceCount}set count(t){this.geometry.instanceCount=t}upload(){if(this.visible=this.count>0,!this.visible)return;const t=this.stream;this.range.count=this.count*t.stride,t.updateRanges[0]=this.range,t.needsUpdate=!0}}function R1(e,t){return new G3(e,wy,t,ky)}function F1(e,t){Lo=R1(e,H0),wo=R1(t,gi),_o=new G3(new yo(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),by,gi,Sy),K0=[wo,Lo,_o],Y0.add(wo,Lo,_o)}const nl=new F,bc=new Map;function Ay(e,t=!1){return Y0=e,t||F1(ac(!0),ac()),(o,n)=>(wo||F1(o,n),[_o,wo])}function X3(e,t,o){if(!t){bc.delete(e);return}bc.set(e,o??U1(e,t))}function U1(e,t){let o=997+(e.x+26)*263+(e.y+23)*151;const n=()=>(o=o*16807%2147483647)/2147483647,a=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+v2.length*6);l.set(t),l.set(v2.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[c,f,h,d,u,m]=t.subarray(l,l+6),p=Math.hypot(h-c,d-f),g=Math.atan2(h-c,d-f),v=Math.floor(p*u/24+n());for(let y=0;y<v;y++)a.push(vc({attendance:uc(i+a.length),market:l>=r,x:c+e.x*1216,z:f+e.y*1216,dx:(h-c)/p,dz:(d-f)/p,yaw:g,length:p,raise:m,start:n()*2*p,speed:.88+n()*.72,offset:(n()-.5)*(l>=r?.65:u>2?2.54:.85),size:.856+n()*.198,skin:Math.sqrt(n()),hair:n(),coat:yi[Math.floor(n()*yi.length)]}))}if(s){for(const l of a)l.market||(l.crosses=Kv(l));for(const l of pr)n()<.18||a.push(vc({attendance:uc(i+a.length),market:!0,seller:!0,locked:!0,dx:0,dz:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:n(),size:.88+n()*.17,skin:Math.sqrt(n()),hair:n(),coat:yi[Math.floor(n()*yi.length)]}))}return a}function Py(e,t){return e.distance<t.distance?-1:e.distance>t.distance?1:0}const ht=[],ql=[];let Os=0,Gs=0,Xs=0;function _y(){wo&&(Lo.count=Os,wo.count=Xs,oo&&(oo.count=Gs,oo.visible=Gs>0),_o.count=Os+Gs+Xs,wo.visible=Xs>0,Lo.visible=Os>0,_o.visible=_o.count>0)}const _i=new ft(new F,4);function G2(e,t,o,n,a,i,r,s){for(const l of e){if(l.attendance>=r||s!=null&&s.has(l)||Math.abs(l.x-t)>n+l.length||Math.abs(l.z-o)>n+l.length||(q.value?l.crosses:l.market))continue;l.seller?(l.dir=l.yaw+.38*Math.sin(a*.93+l.phase*42),l.avoidX=l.avoidZ=0):(vy(l,a),l.market||Jg(l));const c=l.ax-t,f=l.az-o;if(c*c+f*f>n*n){l.time=void 0;continue}l.distance=(l.ax-i.x)**2+(l.az-i.z)**2,ht.push(l)}}function Cy(e,t,o,n,a,i,r,s,l,c){var f,h;if(Os=Gs=Xs=0,ql.length=0,ht.length=0,!wo){if(o>=540||!bc.size)return ht;F1(ac(!0),ac())}if(o<540&&(i??(i=y3()),hy(n)),o<540){const d=Math.min(455,Math.max(245,o*1.65+60));W3.value.set(e,t,d,1-Oe.smoothstep(o,420,540));for(const[u,m]of bc)if(!(Math.hypot((u.x+.5)*1216-e,(u.y+.5)*1216-t)>d+870)){if(u.concourse&&Math.abs(e-140)<d+65&&Math.abs(t-399)<d+14){u.riders??(u.riders=cy(yi));for(const p of u.riders)p.attendance>=i||dy(p,n)&&((p.ax-e)**2+(p.az-t)**2>d*d||(p.distance=(p.ax-a.x)**2+(p.az-a.z)**2,ht.push(p)))}G2(m,e,t,d,n,a,i,(f=l==null?void 0:l.update)==null?void 0:f.used)}if(l!=null&&l.update){l.clock=n;const u=l.update.released;if(l.live&&u.length){for(let m=u.length-1;m>=0;m--){const p=u[m];(p.px-a.x)**2+(p.pz-a.z)**2>140**2&&u.splice(m,1)}G2(u,e,t,d,n,a,i,l.update.used)}}if(Zg(ht,yi,a,e,t,d,i,l,n),o<175&&ht.some(u=>u.distance<72**2)&&(R3(),zy()),ht.sort(Py),ht.length>gi){for(let u=gi;u<ht.length;u++)ht[u].time=void 0;ht.length=gi}xy(ht,!1),l&&(l.capacity=gi),(h=l==null?void 0:l.update)==null||h.call(l,ht,a,l)}return Ty(n,a,r,s,c),c==null||c.finish(),ht}const il=new Float64Array(3);function Ty(e,t,o,n,a){let i=0,r=0,s=0,l=0;for(let c=0;c<ht.length+ql.length;c++){const f=c<ht.length,h=f?ht[c]:ql[c-ht.length];h.market&&!h.seller&&k3(h.px,h.pz)&&(h.px=h.ax,h.pz=h.az);const d=h.px,u=h.pz;f&&h.riding&&uy(h);const m=h.ground??1;if(f&&m===1&&(o!=null&&o.planes)&&Ui(o.planes,d,u,h.raise,4)&&(!n||n.planes&&Ui(n.planes,d,u,h.raise,4)))continue;m&&Gg(d,u,il);const p=m===1?il[0]+h.raise:h.y;if(f&&o&&(_i.center.set(d,p+1,u),!o.intersectsSphere(_i))){n!=null&&n.intersectsSphere(_i)&&ql.push(h);continue}B3(h),nl.set(d,p+.002,u);const g=h.dir+h.lean,v=Math.cos(g)*h.size,y=Math.sin(g)*h.size,x=t.distanceTo(nl),w=r+s<H0&&io(x,52,h.detailed,7);h.detailed=w,h.fine=w&&io(x,25,h.fine,5);const b=w&&oo&&!h.fine,M=b?oo:w?Lo:wo,A=b?s++:w?r++:l++,S=M.stream.array,z=A*M.stream.stride,k=_o.stream.array,P=i*_o.stream.stride,_=h.angles;S[z]=k[P]=d,S[z+1]=k[P+1]=nl.y,S[z+2]=k[P+2]=u,S[z+3]=k[P+3]=v,S[z+4]=k[P+4]=y,S[z+5]=k[P+5]=h.size,S[z+6]=k[P+6]=_[0],S[z+7]=k[P+7]=_[1],S[z+8]=k[P+8]=_[3],S[z+9]=k[P+9]=_[4],S[z+10]=k[P+10]=m?il[1]*m:0,S[z+11]=k[P+11]=m?il[2]*m:0,S[z+21]=k[P+12]=h.lift,S[z+12]=h.coat[0],S[z+13]=h.coat[1],S[z+14]=h.coat[2],S[z+15]=h.phase*Math.PI*2,S[z+16]=h.walk,S[z+17]=h.skin,S[z+18]=h.hair,S[z+19]=_[2],S[z+20]=_[5],S[z+22]=e*.76;const T=h.grip??(a==null?void 0:a.carry(h,nl.y,v,y,t));S[z+23]=(T==null?void 0:T[0])??0,S[z+24]=(T==null?void 0:T[1])??0,S[z+25]=(T==null?void 0:T[2])??0,S[z+26]=(T==null?void 0:T[3])??0,f&&(Os=r,Gs=s,Xs=l),i++}wo.count=l,Lo.count=r,oo&&(oo.count=s),_o.count=i;for(const c of K0)c.upload();n&&(sl(Lo,n),oo&&sl(oo,n),sl(wo,n),sl(_o,n))}function sl(e,t){const{array:o,stride:n}=e.stream;for(;e.count&&(_i.center.fromArray(o,(e.count-1)*n),_i.center.y+=1,!t.intersectsSphere(_i));)e.count--;e.visible=e.count>0}const q1=new Mo(new Uint8Array([128,128,128,255]),1,1);q1.needsUpdate=!0;const Z0={slabMap:{value:q1},asphaltMap:{value:q1}};let X2=!1;function Ly(e){if(X2||e>540)return;X2=!0;const t=De();for(const[o,n]of Object.entries(Z0)){const a="/paving/"+o.replace("Map",t?"-512":"")+".webp";Aa(a,!0,i=>{i.wrapS=i.wrapT=Jo,n.value=i},t?2:8)}}const Q0=`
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
`,Iy=`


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
`,j1=new Uint8Array(256*256);let Bf=574;for(let e=0;e<j1.length;e++)Bf=Bf*16807%2147483647,j1[e]=Bf>>>23;const Pn=new Mo(j1,256,256,Gi);Pn.wrapS=Pn.wrapT=Jo;Pn.minFilter=Fn;Pn.magFilter=_t;Pn.generateMipmaps=!0;Pn.needsUpdate=!0;const ji=new O({uniforms:{daylight:q,landmarkFinishes:{value:null},...xe,aerial:E0(),grain:{value:Pn},hands:{value:new Bt}},vertexShader:`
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
    ${Pe}
${Ae}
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
vec3 L = ${T0};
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
}`}),Dy=ji.uniforms.hands,H3=ji.uniforms.grain;let Wf=-1;function J0(){const e=Date.now();if(Wf===Math.floor(e/6e4))return;Wf=Math.floor(e/6e4);const{h:t}=_0(e),o=Wf%60,n=(t+o/60)*Math.PI/6,a=o*Math.PI/30;ji.uniforms.hands.value.set(Math.sin(n),Math.cos(n),Math.sin(a),Math.cos(a))}const Y3=[],ed=[];let K3=[];function Ey(e,t){ed.forEach((o,n)=>{e[n]>25&&!o.visible&&t(new he(o.geometry,o.material))})}function Z3(e=[],t=E0()){K3=e,ji.uniforms.aerial=t,Y3.forEach((o,n)=>o.visible=!(e[n]>25)),ed.forEach((o,n)=>o.visible=e[n]>25)}async function Ry(e,t){const o=new Float64Array((rt+1)**2);let n=0;for(let s=0;s<=rt;s++)for(let l=0;l<=rt;l++)o[n++]=H(l*xn,s*xn);const a=await(t==null?void 0:t(o))??(await je(async()=>{const{landmarkMeshes:s}=await import("./landmark-meshes-Bu3THBvN.js");return{landmarkMeshes:s}},__vite__mapDeps([13,2,5]))).landmarkMeshes(o);await mt(32);const i=a[0].palette,r=new Mo(i,i.length/4,1,M0,t4);r.needsUpdate=!0,ji.uniforms.landmarkFinishes.value=r;for(const s of a){const l=new Le;for(const[h,{array:d,itemSize:u}]of Object.entries(s.attributes))l.setAttribute(h,new ve(d,u));l.setIndex(new ve(s.index,1)),l.boundingSphere=new ft(new F(...s.center),s.radius);const c=new he(l,ji);c.rotation.y=s.yaw,c.position.set(s.x,s.y,s.z),c.layers.enable(1),s.clock&&(c.onBeforeRender=J0);const f=s.detail?ed:Y3;c.visible=s.detail===K3[f.length]>25,f.push(c),e.add(c)}performance.mark("hsl-landmarks")}function Fy(e){let t=0,o=1,n=0;for(const[s,l]of e)for(const[c,f]of e){const h=Math.hypot(c-s,f-l);h>t&&(t=h,o=(c-s)/h,n=(f-l)/h)}const a=e.map(([s,l])=>[s*o+l*n,l*o-s*n]),i=[...new Set(a.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],c=i[s],f=(l+c)/2;if(c-l<1e-7)continue;const h=[];a.forEach(([u,m],p)=>{const[g,v]=a[(p+1)%a.length];u<f!=g<f&&h.push(y=>m+(v-m)*(y-u)/(g-u))}),h.sort((u,m)=>u(f)-m(f));const d=Math.ceil((c-l)/2.5);for(let u=0;u<h.length;u+=2){let m=function(g){const v=h[u](g),y=h[u+1](g);return[v,y].map(x=>[g*o-x*n,g*n+x*o,g-i[0],x-v,y-x])},p=m(l);for(let g=1;g<=d;g++){const v=m(l+(c-l)*g/d);r.push([...p,...v]),p=v}}}return r}function Uy(e,t,o){let n=!1;for(let a=0;a<e.length;a++){const[i,r]=e[a],[s,l]=e[(a+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(n=!n)}return n}function qy(e,t,o){const n=Fy(e);let a=0,i;for(const p of n)a+=i===p[0]?1:2,i=p[2];const r=new Float32Array(a*18),s=new Float32Array(a*24),l=a*6>65535?Uint32Array:Uint16Array,c=new l(n.length*18);let f=0,h=0;function d([p,g,v,y,x]){const w=t(p,g)+o;for(let b=0;b<3;b++){const M=f++;r[3*M]=p,r[3*M+1]=w-(b===1?.46:0),r[3*M+2]=g,s[4*M]=v,s[4*M+1]=y,s[4*M+2]=x,s[4*M+3]=b}}function u(p,g,v,y,x,w){c[h++]=p,c[h++]=g,c[h++]=v,c[h++]=y,c[h++]=x,c[h++]=w}function m(p,g){u(p+2,g+2,g+1,p+2,g+1,p+1)}i=void 0;for(const[p,g,v,y]of n){p!==i&&(d(p),d(g));const x=f-6;d(v),d(y),u(x,x+3,x+6,x+6,x+3,x+9),m(x,x+6),m(x+3,x+9),i=v}return{position:r,profile:s,index:c}}const td=[],Q3=.18;function _n(e,t){return td.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&Uy(o,e,t))?Q3-.074:0}const jy=new O({uniforms:{daylight:q,...xe,...ya,...Z0,grain:H3},side:ct,vertexShader:`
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
    ${Pe}
    ${Ae}
uniform sampler2D grain;
    ${Q0}
    ${$0}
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
vec2 bump=vec2(dirt,graininess)*.086;
float gloss=.16;
if(roadFilm>0.)damp(c,eye,bump,gloss,dirt+.36*graininess,0.,exposure,.64);
if(coachCount>0)c=roadResponse(c,eye,bump,gloss,exposure);
gl_FragColor=vec4(airlight(eye,c),1.);
}`});async function Vy(e,t){const o=[];let n=0;for(const a of t){performance.now()>=n&&(await new Promise(f=>setTimeout(f,0)),n=performance.now()+3);const{position:i,profile:r,index:s}=qy(a,H,Q3),l=new Le;l.setAttribute("position",new ve(i,3)),l.setAttribute("profile",new ve(r,4)),l.setIndex(new ve(s,1));const c=new he(l,jy);c.visible=!1,o.push({mesh:c,p:a})}for(const a of o)td.push(a),e.add(a.mesh)}function By(e,t,o){for(const{mesh:n,p:a}of td)n.visible=io(o,650,n.visible,65)&&(a[0][0]-e)**2+(a[0][1]-t)**2<(n.visible?930:850)**2}const Cn={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]};for(const e of Object.values(Cn))for(let t=0;t<e.length;t++)e[t]<<=3;for(const[e,t,o]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])Cn[e]=Cn[t].map((n,a)=>n|o[a]);function Wy(e){let t=-1;for(let o=0;o<e.length;o++)t+=(Cn[e[o]]??Cn["?"]).length+1;return t}function xi(e,t,o,n){t=t.toUpperCase();const a=Math.min(n,118/Wy(t));let i=0;for(let r=0;r<t.length;r++){const s=Cn[t[r]]??Cn["?"];for(let l=0;l<s.length;l++,i++){const c=Math.round(i*a),f=Math.max(1,Math.round((i+1)*a)-c);for(let h=s[l],d=o*128+5+c;h;h>>=1,d+=128*n)if(h&1)for(let u=0;u<n;u++){const m=d+128*u;e[m]=4294967295,f>1&&(e[m+1]=4293783021),f>2&&(e[m+2]=4290624957)}}i++}}function Ny(e){if(e.length<=17)return-1;const t=e.length/2,o=e.lastIndexOf(" ",t),n=e.indexOf(" ",t);return o<0||n>=0&&n-t<t-o?n:o}function $y(e,t,o){xi(e,t,70,2);const n=Ny(o);n<0?xi(e,o,88,3):(xi(e,o.slice(0,n),85,2),xi(e,o.slice(n+1),100,2))}function Oy(e,t){e.fill(4278190080,8192),xi(e,t[0],71,3),t[1]&&xi(e,t[1],96,3)}function Gy(e){return e.split(" ",7).join(" ")}function Xy(e,[,,,t,o,n,a]){a=Gy(a),e.fillStyle="#faf9ed",e.fillRect(0,0,128,64),e.fillStyle=t&1?"#007d59":"#007ac4",e.fillRect(0,0,128,21),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(o,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(n,5,36,117),e.font="bold 18px Arial",e.fillText(a,5,56,117),e.fillStyle="#000",e.fillRect(0,64,128,64);const i=e.getImageData(0,0,128,128).data,r=new Uint32Array(i.buffer,i.byteOffset,16384);return $y(r,n,a),i}function Hy(e,t,o,n){e.fill(o[0],t,t+2688),e.fill(o[1],t+2688,t+8192),e.fill(o[2],t+8192,t+16384);for(let a=3;a<o.length;a++){const i=o[a];e[t+(i&16383)]=n[i>>>14]}}const J3=5120,rl=1600,ll=e=>Math.floor((e-200)/J3+.5),cl=e=>Math.floor((e-450)/J3+.5),H2=(e,t)=>"/stops/"+e+"_"+t+".pack";function Yy([e,t,o,n,a,i,r,s]){let l=0,c=0,f=0,h=0;return i.map((d,u)=>{f+=e[u],l+=t[u],c+=o[u];const m=d.indexOf(" "),p=[l/100,c/100,n[u]/1e4,a[u],d.slice(0,m),d.slice(m+1),r[u]];if(a[u]&2){const g=s[h++];p.push((l+g[0])/100,(c+g[1])/100),g[2]&&(p.poleId=g[2])}return p.rank=f,p})}function Ky(e,t){const o=new Map;let n,a,i,r,s=1/0;function l(c){o.has(c)||(o.set(c,[]),e(c).then(f=>{if(!f.length)return;const h=Yy(f);o.set(c,h),t(h.length)}).catch(f=>{console.warn("Stop detail unavailable",c,f),o.delete(c),s=Math.min(s,performance.now()+15e3)}))}return{prepare(c,f){const h=ll(c-rl),d=ll(c+rl),u=cl(f-rl),m=cl(f+rl);if(!(h===n&&d===a&&u===i&&m===r&&(s===1/0||performance.now()<s))){n=h,a=d,i=u,r=m,s=1/0;for(let p=h;p<=d;p++)for(let g=u;g<=m;g++)l(H2(p,g))}},nearby(c,f,h=540,d=!1){const u=[];for(let m=ll(c-h);m<=ll(c+h);m++)for(let p=cl(f-h);p<=cl(f+h);p++){const g=H2(m,p);d&&l(g);const v=o.get(g);v&&u.push(...v)}return u}}}const ii={guideSheet:{value:null},guideSlots:{value:new Bt(-1,-1,-1,-1)}};let Qn,Y2=!1,Nf,us="",fl=null,K2=1/0,Z2=1/0;function Zy(e,t,[,,,o,n,a,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function c(p,g,v,y,x){e.fillStyle=x,e.fillRect(p,g,v,y)}function f(p,g,v,y,x,w,b=!1){e.font=(b?"bold ":"")+y+"px Arial",e.fillStyle=x,e.fillText(p,g,v,w)}c(0,0,512,512,"#f7f8f4"),c(0,0,344,60,s),f("HSL",13,41,33,"white",124,!0),f(n,220,40,28,"white",109,!0),f(a,16,104,33,l,307,!0),c(15,119,311,2,s),f("Linjat / Linjer",16,145,17,l,300,!0);const h=r!=null&&r.length?r:i.split(" ",7).map(p=>[p,""]);let d=171;for(const[p,g]of h)f(p,16,d,21,s,62,!0),f(g,86,d,17,l,238,!0),d+=25;const[u,,...m]=h[0];if(m.length&&d<379){c(15,d,311,2,"#b7c8ce"),f(u+"   Seuraavat pysäkit / Följande hållplatser",16,d+25,15,l,309,!0),d+=51;const p=Math.min(m.length,Math.floor((478-d)/26)+1);c(24,d-6,4,(p-1)*26,s);for(const g of m.slice(0,p))e.beginPath(),e.arc(26,d-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),f(g,43,d,17,l,273),d+=26}c(0,483,344,29,"#dde8ef"),f("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),c(0,0,508,82,"#fafbf9"),c(0,0,123,82,s),f(n,9,38,33,"white",105,!0),f("HSL   HRT",11,66,19,"white",99,!0),f(a,138,39,35,l,353,!0),f(i,140,71,26,s,352,!0),e.restore()}function Q2(e,t,o,n,a=e){if(n>83||!e.length){us&&(us=fl=null,ii.guideSlots.value.set(-1,-1,-1,-1));return}if(Y2||(Y2=!0,Ce("/stop-boards.json").then(s=>s.json()).then(s=>{Qn=s,fl=null}).catch(()=>console.warn("Using local stop labels"))),fl===e&&Math.hypot(K2-t,Z2-o)<10)return;fl=e,K2=t,Z2=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!Qn+":"+i.map(s=>a.indexOf(e[s])+":"+e[s][4]).join();us!==r&&(us=r,ii.guideSlots.value.set(-1,-1,-1,-1),i.length&&mt().then(()=>{var s;if(r===us){if(!Nf){const l=document.createElement("canvas");l.width=l.height=1024,Nf=l.getContext("2d",{alpha:!1});const c=new Eo(l);c.anisotropy=4,ii.guideSheet.value=c}for(const[l,c]of i.entries()){const f=e[c],h=(s=Qn==null?void 0:Qn.boards[f[4]])==null?void 0:s.map(d=>d.map(u=>Qn.words[u]));Zy(Nf,l,f,h),ii.guideSlots.value.setComponent(l,a.indexOf(f))}ii.guideSheet.value.needsUpdate=!0}}))}const Po=64,Mc={value:null},ep={value:!1};let V1=!1,od=!1,jl;function Qy(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Qt=[];const zw=()=>mo?Qc:Tn.length,kw=(e,t)=>mo?mo.nearby(e,t,100,!0):Tn,jo=new Array(Po);let mo,Qc=0,Tn=[],wi=1/0,J2=1/0,Ut,Za,B1,tp,op,ap,W1,np,ip;const eu=new Map;function hs(e,t,o=!1){const n=new Ot(new Float32Array(t*2),2);e.setAttribute("kind",n);const a=new O({uniforms:{daylight:q,...jn,...ii,...xe,labels:{value:Za},board:Mc,printed:ep},transparent:o,depthWrite:!o,side:ct,forceSinglePass:!0,vertexShader:`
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
    ${Pe}
    ${Ae}
    ${kr}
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
}`}),i=new Ge(e,a,t);return i.setColorAt(0,new dt),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,Ut.add(i),i}function Jy(e){const t=new o4(new Uint8Array(Po*128*128*4),128,128,Po);return t.generateMipmaps=!0,t.minFilter=Fn,t.magFilter=_t,t.anisotropy=4,e==null||e.addEventListener("webglcontextrestored",()=>{for(let o=0;o<Po;o++)t.addLayerUpdate(o);t.needsUpdate=!0}),t}function ex(e){var o;Ut=new bo,e.add(Ut);const t=document.createElement("canvas");if(t.width=t.height=128,tp=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),Za=Jy((o=document.getElementById)==null?void 0:o.call(document,"city")),B1=new Uint32Array(Za.image.data.buffer),op=hs(new Do,Po*90),ap=hs(new Ei(.5,.5,1,10),Po*8),W1=hs(new yo,Po*3,!0),np=hs(new yo,Po*6),ip=hs(new yo().rotateX(-Math.PI/2),Po*2,!0),Promise.all([Ce("/islands.json").then(n=>n.json()),V0()]).then(async([n])=>{await Vy(e,n),wi=1/0}).catch(n=>console.warn("Platform detail unavailable",n)),st){mo=Ky(async n=>{if(!st[n])return[];const a=await Ce(n);if(!a.ok)throw Error(a.status);return a.json()},n=>{Qc+=n,wi=1/0});return}Ce("/stops.json").then(n=>n.json()).then(n=>(Tn=n,wi=1/0,Ce("/stop-ids.json").then(a=>a.json()).then(a=>{for(const i of n)i.poleId=a[i[4]];wi=1/0}))).catch(n=>console.warn("Stop detail unavailable",n))}const ca=new Map;let ps=!1,tu=!1,ou=!1,au=1/0,nu=1/0,iu=-1;function tx(e,t,o,n){const a=mo?Qc:Tn.length;if(!a||ps||tu||o>1600||!globalThis.OffscreenCanvas||!globalThis.Worker||!globalThis.requestIdleCallback||iu===a&&(e-au)**2+(t-nu)**2<700**2)return;const i=De();ou||(ou=n||o<540),!(i&&!ou||Gt())&&(ps=!0,requestIdleCallback(()=>{if(ps=!1,document.hidden||Gt())return;au=e,nu=t,iu=a;const r=!i&&e*e+t*t<900**2,s=r?2700:1400,l=r?0:e,c=r?0:t,f=y=>(y[0]-l)**2+(y[1]-c)**2,h=mo?mo.nearby(l,c,s):Tn,d=i?128:448,u=h.filter(y=>f(y)<=s**2).sort((y,x)=>f(y)-f(x)).slice(0,d),m=u.filter(y=>!ca.has(y[4]));if(!m.length)return;let p;function g(){p==null||p.terminate(),ps=!1}function v(){tu=!0,g()}try{ps=!0,p=new Worker(new URL("/hsl-3d/assets/stop-label.worker-BJR-VLcy.js",import.meta.url),{type:"module"}),p.onmessage=({data:y})=>{for(const x of u){const w=x[4],b=ca.get(w);b&&(ca.delete(w),ca.set(w,b))}for(const[x,w]of y.layers)ca.size>=d&&ca.delete(ca.keys().next().value),ca.set(x,{layer:w,palette:y.palette});g()},p.onerror=p.onmessageerror=v,p.postMessage(m)}catch{v()}}))}const zc=new Map,Sw=e=>{var t;return(t=zc.get(e))==null?void 0:t.next};function Aw(e,t,o){t?zc.set(e,{lines:t,next:o}):zc.delete(e);const n=jo.findIndex(a=>(a==null?void 0:a[4])===e&&a[3]&8);n<0||(sp(n,jo[n]),Za.needsUpdate=!0)}function sp(e,t){var i;const o=ca.get(t[4]),n=e*128*128;o?Hy(B1,n,o.layer,o.palette):Za.image.data.set(Xy(tp,t),n*4);const a=(i=zc.get(t[4]))==null?void 0:i.lines;a&&Oy(B1.subarray(n,n+16384),a),Za.addLayerUpdate(e)}function ox(e,t){const[o,n,a,i,,,,r,s]=e,l=Math.cos(a),c=Math.sin(a);let f=o,h=n,d=H(o,n)+_n(o,n);const u=2118217,m=6719361,p=15132119,g=1582890;function v(b,M,A,S,z,k,P,_,T=0,L=0){const E=b.count++,U=L?Math.cos(L-a):l,j=L?Math.sin(L-a):-c,Z=b.instanceMatrix.array,G=E*16;Z[G]=U*z,Z[G+2]=-j*z,Z[G+5]=k,Z[G+8]=j*P,Z[G+10]=U*P,Z[G+12]=f+M*l-S*c,Z[G+13]=d+A,Z[G+14]=h+M*c+S*l;let N=eu.get(_);N||(N=new dt(_).convertLinearToSRGB(),eu.set(_,N)),b.setColorAt(E,N),b.geometry.attributes.kind.setXY(E,T,T===4&&L!==0?-1:t)}const y=(b,M,A,S,z,k,P,_=0)=>v(op,b,M,A,S,z,k,P,_),x=(b,M,A,S,z,k)=>v(ap,b,M,A,S*2,z,S*2,k),w=(b,M,A,S,z,k,P=Math.PI)=>v(np,b,M,A,S,z,1,p,k,P);x(0,1.52,0,.052,3.54,9674657),x(0,.29,0,.076,.75,5857378),x(0,3.31,0,.071,.084,u),y(0,2.95,0,.092,.535,.72,u),y(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(y(0,1.56,0,.28,.515,.14,u),y(0,1.56,-.075,.248,.476,.017,p),i&16&&(x(.25,.68,.18,.174,.61,u),x(.25,1,.18,.187,.055,m),x(.25,1.027,.18,.141,.009,g),x(.25,.498,.18,.176,.039,m)),!!(i&2)){f=r,h=s,d=H(r,s)+_n(r,s),y(0,-.106,0,4.14,.36,1.36,9012606,9),y(0,2.528,0,4.18,.111,1.42,u),y(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])y(0,2.567,b,4.21,.021,.058,m);y(0,2.619,0,3.96,.053,1.21,m),y(0,2.515,-.722,4.19,.046,.026,m);for(const b of[-1.935,-.645,.645,1.935])y(b,1.276,.586,.068,2.404,.076,u),y(b,.183,.586,.093,.142,.093,m),y(b,2.421,0,.069,.083,1.35,u);for(const b of[-1,1]){const M=b*1.94;y(M,1.3,-.596,.061,2.41,.063,u);for(const A of[-.529,.519])for(const S of[.309,.937,2.239])y(M,S,A,.041,.092,.081,9674657),y(M,S,A,.052,.026,.026,4477522);v(W1,M,1.324,0,1.121,2.14,1,p,4,Math.PI/2)}v(W1,0,1.324,.586,3.81,2.14,1,p,4),y(0,.248,.585,3.9,.05,.058,u);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])y(b,.937,.586,.084,.093,.043,11119528);if(y(0,2.441,-.28,3.34,.033,.104,16772035,1),y(0,2.37,-.742,1.76,.309,.065,u),w(0,2.368,-.779,1.69,.27,8),Qy(r,s)&&(od=!0,w(-1.28,1.422,.573,.718,1.077,6,0)),y(-1.28,1.422,.51,.787,1.14,.116,u),y(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(y(1.11,2.129,-.581,1.44,.392,.11,g),w(1.11,2.129,-.644,1.339,.348,3),y(1.11,2.365,-.581,.094,.291,.094,u)),i&4){for(const b of[-.372,1.27])y(b,.306,.23,.087,.45,.315,u),y(b,.679,.45,.069,.573,.052,u);for(let b=0;b<4;b++)y(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)y(.46,.744+b*.085,.42,2.36,.068,.054,2516309);y(.46,.64,.233,.038,.22,.33,u)}v(ip,0,.079,0,4.13,1,1.33,g,5)}}function su(e){!od||V1||typeof Image>"u"||e>900&&De()||(V1=!0,Aa("/stop-map.webp",!0,t=>{Ut.visible||jl==null||jl.initTexture(t),Mc.value=t,ep.value=!0}))}function ax(e,t,o,n,a,i){return!(Qc||Tn.length)||!Ut||Ut.visible?!1:(jl=e,rp(n,a,i,!0),Mc.value&&e.initTexture(Mc.value),e.initTexture(Za),_3(e,t,o,Ut),!0)}function rp(e,t,o,n=!1){if(!Ut)return;mo==null||mo.prepare(e,t),tx(e,t,o,n),By(e,t,o);const a=io(o,540,Ut.visible,55);if(Ut.visible!==a&&Ka(),Ut.visible=a,V1||su(o),!Ut.visible&&!n)return;const i=Math.hypot(wi-e,J2-t);if(!n&&Oc()&&i<245)return;if(i<68){Q2(Qt,e,t,o,jo);return}wi=e,J2=t,Qt=(mo?mo.nearby(e,t):Tn).filter(([f,h])=>(f-e)**2+(h-t)**2<540**2).sort((f,h)=>(f[0]-e)**2+(f[1]-t)**2-(h[0]-e)**2-(h[1]-t)**2||(f.rank??0)-(h.rank??0)).slice(0,Po);const r=new Set(Qt),s=Qt.filter(f=>!jo.includes(f));let l=!1;for(let f=0;f<Po;f++)r.has(jo[f])||(jo[f]=s.pop(),jo[f]&&(sp(f,jo[f]),l=!0));Q2(Qt,e,t,o,jo);const c=[];for(const[,,f,h,,,,d,u]of Qt){if(!(h&2))continue;const m=Math.cos(f),p=Math.sin(f),g=H(d,u)+_n(d,u);for(const v of[-1,1]){c.push(Ga(d-.586*p,u+.586*m,-p*v,m*v,3.81,g+.254,g+2.394,.83));for(const y of[-1,1])c.push(Ga(d+1.94*m*y,u+1.94*p*y,m*v,p*v,1.121,g+.254,g+2.394,.76))}}rr(Ut,c),Kg(Qt,(f,h)=>H(f,h)+_n(f,h));for(const f of Ut.children)f.count=0;od=!1;for(const f of Qt)ox(f,jo.indexOf(f));su(o),Ka(),l&&(Za.needsUpdate=!0);for(const f of Ut.children)f.visible=f.count>0,f.count&&(kt(f.instanceMatrix,f.count),kt(f.instanceColor,f.count),kt(f.geometry.attributes.kind,f.count))}function nx(e,t,o,n,a,i,r){const s=i.size>0;let l,c=1/0;for(const f of e){if(!f.line||f.mode==="metro"||a&&f.mode!==a||!(t>=f.time&&t-f.time<=9))continue;const h=r&&f.id===r.id&&f.mode===r.mode&&f.line===r.line&&f.to===r.to;if(!h&&!(f.speed>1.5))continue;const d=Math.hypot(f.x-o,f.z-n);if(!(d<=(s?h?165:110:h?1800:1250))||s&&i.has(f.mode+"/"+f.line))continue;if(h)return f;const u=d-(!s&&f.mode==="tram"?260:0);u<c&&(l=f,c=u)}return l}function ix(e,t,o,n,a=!1){const i=new Set,r=e.querySelector("b"),s=e.querySelector("strong"),l=e.querySelector("small");let c,f,h,d,u,m,p;function g(A,S,z,k){e.hidden&&(e.hidden=!1),e.disabled!==k&&(e.disabled=k);const P=String(A.line);r.textContent!==P&&(r.textContent=P),s.textContent!==S&&(s.textContent=S),l.textContent!==z&&(l.textContent=z)}function v(){p=void 0,c=null,e.hidden||(e.hidden=!0)}let y;e.onpointerdown=()=>{y=c},e.onclick=A=>{A!=null&&A.detail&&y&&(y.replay!==(c==null?void 0:c.replay)||y.id!==(c==null?void 0:c.id)||y.line!==(c==null?void 0:c.line)||y.to!==(c==null?void 0:c.to))||c&&o(c)};let x;function w(A,S){return f!=null&&A===f&&h===S}function b(A,S,z,k=!1){x=k,h!==S&&i.clear(),f=A.id,h=S,i.add(A.mode+"/"+A.line),m=z,d=void 0,v()}function M(A,S,z,k,P,_,T,L,E){if(!T&&w(E,z))return v();if(f!=null&&((T==null?void 0:T.id)!==f||h!==z)&&(i.clear(),f=void 0,d=void 0,v()),L||T&&f==null)return d=void 0,v();if(d===S&&h===z&&u===_)return;(h!==z||u!==_||S<d||S-d>3)&&v(),d=S,u=_,h=z;const U=i.size;if(U){if(!(S>=T.time&&S-T.time<=9))return v();if(S<m&&(m=S),S-m<5){const G=U===1?"Get off at a stop to walk":x?"A transfer using actual legs.":U===2?"No timetable permits this.":U===3?"You may now nod at the driver.":U===4?"Direct routes are for tourists.":"Destination still optional.";return g(T,U===1?a?"Swipe to look around":"Drag to look around":U+" lines ridden",G,!0)}k=T.x,P=T.z}const j=nx(A,S,k,P,_,i,c);if(!j){if(U||!z||_||k!==185||P!==515||!(n!=null&&n()))return v();if(c=null,p??(p=S),S-p<5){e.hidden=!0;return}return c={replay:!0,line:"7"},g(c,"Replay tram 7","Snellmaninkatu",!1)}p=void 0,c={id:j.id,line:j.line,mode:j.mode,to:j.to};const Z=t[j.mode].toLowerCase();g(j,(U?"Jump to ":"Ride this ")+Z,(U?"≈"+Math.max(10,Math.round(Math.hypot(k-j.x,P-j.z)/10)*10)+" m · ":"")+(j.to||"Helsinki"),!1)}return{update:M,continuing:w,boarded:b,get suggested(){return c==null?void 0:c.id}}}const Vl=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],sx=Vl.length*5;function rx(e){const t=e%sx/5,o=Math.floor(t),n=t-o,a=c=>Vl[(o+c+Vl.length)%Vl.length],i=a(-1),r=a(0),s=a(1),l=a(2);return r.map((c,f)=>c+.5*n*(s[f]-i[f]+n*(2*i[f]-5*c+4*s[f]-l[f]+n*(3*(c-s[f])+l[f]-i[f]))))}function ru(e,t,o,n,a,i,r){const s=2*Math.tan(r*Math.PI/360)/n,l=(e-o/2)*s,c=(t-n/2)*s,f=Math.max(.15,Math.sin(i)+c*Math.cos(i)),h=l*Math.sin(i)/f,d=c/f;return[h*Math.cos(a)+d*Math.sin(a),d*Math.cos(a)-h*Math.sin(a)]}function ad(e){let t=-1/0,o;return(n,a=!1)=>{const i=n.timeStamp-t;if(t=n.timeStamp,n.ctrlKey)o="pinch";else if(n.altKey)o="orbit";else if(i>140||!o||o==="pinch"){const r=n.deltaMode!==0||!n.deltaX&&Math.abs(n.deltaY)>=100&&(n.deltaY%100===0||n.deltaY%120===0);o=e&&!r?"pan":"wheel"}return a&&(o==="pan"||o==="wheel"&&n.deltaMode===0&&n.deltaX)&&(o="look"),o}}function lx(e,t,o,n){const a=t.clientX-e.clientX,i=t.clientY-e.clientY,r=n.clientX-o.clientX,s=n.clientY-o.clientY,l=Math.hypot(a,i),c=Math.hypot(r,s);return Math.min(l,c)<2?null:{rotation:Math.atan2(a*s-i*r,a*r+i*s),scale:l/c,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+n.clientX)/2,endY:(o.clientY+n.clientY)/2}}function Yi(e,t,o,n,a){if(n!==void 0){const s=Mh(e,t);if(s>-1/0&&(a?a(e,t)+1.7:n)<=s)return-1/0}let i=-1/0;const r=a?1.5:2;for(let s=-r;s<=r;s+=r)for(let l=-r;l<=r;l+=r){const c=o(e+s,t+l,!!a&&!s&&!l);c&&(i=Math.max(i,c+5))}return i}function kc(e,t,o,n,a,i,r){let s=e.x,l=e.z;const c=t-s,f=o-l,h=Math.ceil(Math.max(Math.abs(c),Math.abs(f))/.75);if(!h||h>256)return null;const d=e.y+.001,u=(v,y)=>Yi(v,y,n,e.y,r)<=d&&(!a||a(v,y)<=d)&&(!i||!i(v,y));if(!u(s,l))return null;const m=c/h,p=f/h;let g=!1;for(let v=0;v<h;v++){if(u(s+m,l+p)){s+=m,l+=p;continue}if(g=!0,m&&u(s+m,l))s+=m;else if(p&&u(s,l+p))l+=p;else break}return g?{x:s,z:l}:null}function cx(e,t,o,n,a,i,r,s,l,c=()=>0){if(a>600)return{angle:n,range:a,lift:0};const f=Math.sin(o),h=Math.cos(o);let d=n;if(i)for(let w=4;w<a*Math.cos(n);w+=1.5){const b=e+f*w,M=t+h*w,A=c(b,M);A>0&&(d=Math.max(d,Math.min(Math.atan2(A+.12,w),Math.acos(w/a))));const S=r(b,M);S&&(d=Math.max(d,Math.min(Math.atan2(S+3,w),Math.acos(w/a))))}const u=Math.exp(-l*4);i&&(d=Math.max(d,(s.orbit??s.angle)*u+n*(1-u)));const m=a*Math.cos(d),p=e+f*m,g=t+h*m,v=Math.max(0,Yi(p,g,r),c(p,g)+1.4),y=a*Math.sin(d),x=Math.max(0,v-y,s.lift*u);return{orbit:d,angle:Math.atan2(y+x,m),range:Math.hypot(y+x,m),lift:x}}function fx(e,t,o,n,a){const i=a?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const c=e+l,f=Math.sin(c),h=Math.cos(c);let u=(1-Math.cos(c-t))*4+Math.abs(l-.095)*.39;if(a){for(let m=4;m<=o+1.5;m+=1.5)if(a(f*m,h*m)){u+=90+(o-m);break}}for(let m=0;m<n.length;m+=3){const p=n[m],g=n[m+1],v=n[m+2],y=p*f+g*h;if(y<1||y>o+v)continue;const x=Math.abs(h*p-f*g),w=v<.15?Math.min(4,1.3+.44*(o-y)):1.07*v+.79,b=Math.max(0,w-x);u+=b**2*Math.min(1,y/12)}u<r&&(r=u,s=c)}return s}function nd(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function Jc(e,t,o,n){if(!e)return 0;const a=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(n-90)/120));return Math.min(.82*n,e.height)*(1-a*a*(3-2*a))}function id(e,t,o,n,a){const i=t-e.x,r=n-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const c=1.6/l;let f=!1;for(let h=3/l;h<1-3/l;h+=c){const d=a(e.x+i*h,e.z+r*h)>e.y+s*h+1;if(d&&f)return!0;f=d}return!1}function dx(e,t,o,n,a,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=n/2,c=s*l*l/t;if(r<.2||t<=l+a)return-c;const f=m=>Math.atan2((l+i)*r+m*s,t-(l+i)*s+m*r),h=Math.max(f(-a/2),f(a/2)),d=Math.atan(.84*o*Math.tan(Math.PI/8)),u=Math.tan(Math.max(0,h-d));return-Math.max(c,Math.min(l,t*u/Math.max(.01,r+s*u)))}function ux(e){let t=0,o=0,n,a;function i(){t&&e(Math.exp(t),n,a),t=o=0}return{flush:i,push(r,s,l,c){Number.isFinite(r)&&(n=s,a=l,t=Math.max(Math.log(5.5/c),Math.min(Math.log(32e3/c),t+r)))},step(r){if(!t){o=0;return}const s=Math.max(1,r),l=Math.sign(t)*Math.max(0,Math.min(Math.abs(t),Math.sign(t)*o)),c=(t-l)*Math.exp(-s/17)+l*Math.exp(-s/7.5);if(Math.abs(c)<15e-5)return i();e(Math.exp(t-c),n,a),t=o=c}}}const lp=["KeyW","KeyA","KeyS","KeyD"];function $f(e){const t=lp.map(o=>e==null?void 0:e.get(o));return t.every(o=>(o==null?void 0:o.length)===1&&o.trim())?t.join("").toUpperCase():"WASD (ZQSD on AZERTY)"}const hx=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];function px(){const e=new Set;return{press(t,o=!1){return t.code==="ShiftLeft"||t.code==="ShiftRight"?(t.repeat||e.add(t.code),!1):!hx.includes(t.code)&&(o||!lp.includes(t.code))?!1:(t.repeat||e.add(t.code),!0)},release(t){e.delete(t.code)},clear(){e.clear()},get active(){return e.size>Number(e.has("ShiftLeft"))+Number(e.has("ShiftRight"))},step(t,o,n,a,i=!1){const r=Math.min(50,Math.max(0,t))*.001,s=e.has("ArrowLeft")-e.has("ArrowRight"),l=e.has("ArrowUp")-e.has("ArrowDown");(s||l)&&a(s*r*Math.PI*.65,l*r*Math.PI*.4);const c=e.has("KeyD")-e.has("KeyA"),f=e.has("KeyS")-e.has("KeyW");if(!c&&!f)return;const h=e.has("ShiftLeft")||e.has("ShiftRight"),u=(i?h?5:1.7:Math.max(20,o)*(h?3:1))*r,m=c&&f?u*Math.SQRT1_2:u;n(c*m,f*m)}}}function cp(e,t,o,n){const a=Math.cos(t),i=Math.sin(t);e.x+=o*a+n*i,e.z+=-o*i+n*a}function mx(e,t,o,n){function a(i,r){const s=n(i,r)+1.7;return Yi(i,r,o,s,n)<=s}if(a(e,t))return null;for(let i=2;i<=96;i+=2)for(let r=0;r<32;r++){const s=e+i*Math.sin(r*Math.PI/16),l=t+i*Math.cos(r*Math.PI/16);if(a(s,l))return{x:s,z:l}}return!1}function vx(e){return e===1?"Door open":e===0?"Doors closed":""}function Pw(e,t){if(!(!e||e.line!==t.line||e.to!==t.to||!(t.time>e.time&&t.time-e.time<=3)||!(t.speed>=0&&t.speed<=1)||!Number.isFinite(t.speed))){if(e.doors===0&&t.doors===1)return"open";if(e.doors===1&&t.doors===0)return"close"}}function gx(e,t=e.mode){return(t==="bus"||t==="tram")&&Number.isFinite(e.speed)&&e.speed>=.7&&Number.isFinite(e.acceleration)&&e.acceleration<=-.65}function yx(e,t,o){const n=t.doors===1&&Number.isFinite(t.speed)&&t.speed>=0&&t.speed<=1?1:0;let a=e.get(t);if(!a){if(!n&&t.doors!==0)return 0;a={value:n,now:o},e.set(t,a)}const i=o-a.now;return a.now=o,i>=0&&i<.45?n?a.value=Math.min(1,a.value+i/1.18):a.value=Math.max(0,a.value-i/.98):a.value=n,a.value}function lu(){return new Worker(new URL("cabin.worker-BPeSts8b.js",import.meta.url).href,{type:"module"})}function xx(e,t){const{width:o,height:n,signature:a}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==n||i.getUint32(8,!0)!==a||e.byteLength!==12+2*o*n)throw Error("Lightmap and train geometry differ");const r=new Mo(new Uint8Array(e,12),o,n,gh);return r.minFilter=r.magFilter=_t,r.generateMipmaps=!1,r.needsUpdate=!0,r}function wx(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function n(){if(!(o||!e)){o=!0;try{const a=await Ce("/carriage-light.bin");if(!a.ok)throw Error("Train lightmap unavailable");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=xx(i,e);await mt(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:n}}function bx(){const e={value:null},t={value:!1};let o,n,a=-1/0;function i(l,c,f,h,d="#e1eff9",u=470){o.font="600 "+h+"px Arial",o.fillStyle=d,o.fillText(l,c,f,u)}function r(l,c,f,h,d){o.fillStyle=d,o.fillRect(l,c,f,h)}function s(l,c,f,h){if(t.value=!!l,!l)return;if(!o){const y=document.createElement("canvas");y.width=512,y.height=768,o=y.getContext("2d");const x=new Eo(y);x.anisotropy=4,e.value=x}if(f-a<.25&&(n==null?void 0:n.id)===l.id)return;a=f;const d=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),u=l.mode==="train",m=u?Mx(l,c):Bl(l,c),p=[l.id,l.mode,l.line,l.to,d,m,h].join("/");if((n==null?void 0:n.key)===p)return;if(n={key:p,id:l.id},u){r(0,0,512,768,"#edf1ee");const y="#192837",x="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,y,382),r(0,102,512,3,"#a4abb2"),m>=0){const w=Math.min(4,c.stops.length-m);r(55,153,9,83*(w-1),"#864388");for(let b=0;b<w;b++){const M=153+83*b;o.beginPath(),o.arc(59,M,b?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(c.stops[m+b][2],102,M+15,45,y,396)}}else i(l.to||l.line,35,288,54,y,436);r(0,430,512,82,x),i(m>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(d+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const g=l.mode==="tram",v=g?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),h&&i(h,115,40,26,"#ffd991",226),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(d,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let y=0;y<32;y++)r(209+y*9,193,6,26,y*2.5<d?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),m>=0){const y=Math.max(0,m-1),x=Math.min(3,c.stops.length-y);r(35,345,5,(x-1)*60,v);for(let w=0;w<x;w++){const b=w+y===m,M=346+60*w;o.beginPath(),o.arc(37,M,b?13:9,0,2*Math.PI),o.fillStyle=b?v:"#c6d4de",o.fill(),i(c.stops[y+w][2],69,M+11,34,b?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(d,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),h&&i(h,38,590,44,"#ffd991",315),i(l.line,363,597,49,v,114);for(let y=0;y<48;y++)r(37+y*9,711,6,17,y*1.6667<d?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function Bl(e,t){let o=-1,n=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[a,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<n&&(n=s,o=a)}return o}function Mx(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,n=o.findIndex(l=>l[2]==="Lentoasema");if(n<1||o[0][2]!==o.at(-1)[2])return Bl(e,t);const a=e.to===o.at(-1)[2];if(!a&&e.to!=="Lentoasema")return Bl(e,t);const i=a?n:0,r=o.slice(i,a?void 0:n+1);return i+Bl(e,{id:e.id,stops:r})}function zx(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let a=0;a<354816;a++){o[4*a+3]=255;const i=e[2*a]*256+e[2*a+1];o[4*a]=Math.round(255*(i>>10)/63),o[4*a+1]=Math.round(255*(i>>5&31)/31),o[4*a+2]=Math.round(255*(i&31)/31)}const n=new a4(o,88,56,72);return n.format=M0,n.magFilter=n.minFilter=_t,n.needsUpdate=!0,n}function kx(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function n(){if(!o){o=!0;try{const a=await Ce("/"+e+"-irradiance.bin");if(!a.ok)throw Error("Missing coach light volume");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=zx(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:n}}const Sx=`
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
}`,N1={timber:{value:null},hasTimber:{value:!1}};let cu=!1;function Ax(){cu||(cu=!0,new yh().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=Jo,e.anisotropy=4,N1.timber.value=e,N1.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const Px=`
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
`;function _x(e,t,o,n){if(e.x!==void 0){const a=(t-e.x)*Math.sin(n)+(o-e.z)*Math.cos(n);Math.abs(a)<4&&(e.angle=(e.angle+a/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function Cx(e,t,o,n){const a=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(a>=0&&a<.4)||n>=4)return e.steer=0;if(!a)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=n>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(a*1.6,n)):0;return e.steer+=(s-e.steer)*-Math.expm1(-a*6)}const Ea=new w0(-19,19,19,-19,.1,70),Tx=new b0({side:ct,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let dl,fu,du;const Ci={deckDepth:{value:null},deckProjection:{value:new ye},shipCenter:{value:new F}};function Lx(e,t,o){Ci.shipCenter.value.copy(o.position);const a=o.rotation.y;if(dl&&Math.abs(du-a)<.009)return;if(!dl){const r=De()?512:1024,s=new qc(r,r,jc);s.compareFunction=ph,s.minFilter=s.magFilter=_t,dl=new vo(r,r,{format:Gi,depthTexture:s}),fu=new he(t,Tx),Ci.deckDepth.value=s}du=a,Ea.position.set(...C0).applyAxisAngle(Ea.up,-a).multiplyScalar(23),Ea.position.y+=5,Ea.lookAt(0,5,0),Ea.updateMatrixWorld(),Ci.deckProjection.value.multiplyMatrices(Ea.projectionMatrix,Ea.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(dl),e.render(fu,Ea)}finally{e.setRenderTarget(i)}}function fp(e,t){const o=t==="tram",n=768,a=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(z,k,P,_,...T){const L=e.createLinearGradient(z,k,P,_);return T.forEach((E,U)=>L.addColorStop(U/(T.length-1),E)),L}const l=(z,k,...P)=>s(0,z,0,z+k,...P),c=(...z)=>s(0,0,n,0,...z);function f(z,k,P,_,T,L,E,U=1){const j=new Path2D;return j.roundRect(z,k,P,_,T),h(j,L,E,U),j}function h(z,k,P,_=1){return k&&(e.fillStyle=k,e.fill(z)),P&&(e.lineWidth=_,e.strokeStyle=P,e.stroke(z)),z}function d(z,k,P,_){return h(new Path2D(z),k,P,_)}function u(z,k,P,_,T,L=700){e.fillStyle=T,e.font=L+" "+_+"px Arial, sans-serif",e.textAlign="center",e.fillText(z,k,P)}function m(z,k){f(z-4,k-4,8,8,4,"#121c27"),f(z-3,k-3,6,6,3,l(k-3,6,"#d1d6d5","#51606b")),f(z-1.6,k-.7,3.2,1.4,.4,"#29323d")}function p(z,k,P,_){e.save(),e.translate(z,k),e.scale(P,P),e.lineWidth=3.1,e.strokeStyle=_;for(let T=0;T<3;T++)e.beginPath(),e.ellipse(0,0,27,11,T*Math.PI/3,0,Math.PI*2),e.stroke();u("HSL",61,-2,25,_,800),u("HRT",61,22,25,_,800),e.restore()}function g(z,k,P,_){f(z-4,k-4,P+8,_+8,6,"#131924","#677381",1.3);const T=f(z,k,P,_,4,l(k,_,"#ca1120","#ff4644","#dc0716","#990912"));i.push(T);for(let L=z+4;L<z+P-2;L+=6)f(L,k+_*.3,3,_*.32,1,"#ffaf84")}function v(z,k,P,_){const T=e.createRadialGradient(z,k,0,z,k,P);T.addColorStop(0,_?"#91111c":"#5f6361"),T.addColorStop(.54,_?"#bd1421":"#9d9685"),T.addColorStop(.66,_?"#ff4834":"#eec483"),T.addColorStop(.82,_?"#ff1322":"#dd822b"),T.addColorStop(1,_?"#710f1e":"#4a2d21");const L=f(z-P,k-P,2*P,2*P,P,T,"#080f17",3);_&&i.push(L);for(let E=0;E<16;E++){const U=E*Math.PI/8;f(z+P*.75*Math.sin(U)-1.9,k+P*.75*Math.cos(U)-1.9,3.8,3.8,2,_?"#ff9b85":"#f2a14e")}}const y="#111922",x=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=c("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=c("#005d48","#007357","#04785a","#007354","#00553f"),M=l(590,75,"#ffe28a","#ffc239","#e9a426"),A=l(838,19,"#485563","#a2b0b9","#505a60");f(0,0,n,a,0,o?b:w),f(0,0,n,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),f(0,41,n,6,0,y),f(0,47,n,134,0,x),f(72,57,624,116,12,"#080d12","#29323a",2),f(78,64,612,102,5,"#060a0d");for(const z of[38,678])g(z,17,52,10);function S(z){f(355,z,58,22,9,"#101a23","#586572",1.7),f(374,z+1,20,20,10,"#070b13","#75818a"),f(379,z+5,9,9,5,"#29465a"),f(380,z+5,4,4,2,"#b6d2e7")}if(o){d("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",x),d("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",M,"#74541f",2);const z=d("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(z),e.save(),e.clip(z);for(const k of[86,171,500,585])f(k,421,91,157,24,"#162837","#25394a",5),f(k+7,435,77,126,17,"#192e42");for(const k of[151,602])f(k,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),f(k-8,207,27,13,4,"#15232b");for(let k=0;k<15;k++)f(67,238+k*19,634,1,0,"#67706c55");e.restore(),S(176),g(286,595,196,10);for(const k of[92,676])f(k-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),f(k-38,670,76,122,36,y,"#6e8685",2),v(k,706,29,!0),v(k,763,21,!1),f(k-28,819,56,12,5,"#a62128","#550c11",2);p(353,714,.98,"#f8f6df"),f(176,761,416,92,11,"#176249","#003f36",3),f(180,765,408,85,9,b,"#4d9881",1.5);for(const k of[200,568])m(k,779),m(k,838),f(k+9,790,25,7,3,"#183730");f(302,782,164,92,15,"#123e35","#0a2c25",3),f(315,790,138,84,12,"#142026"),f(324,801,120,59,9,l(801,59,"#455058","#12191e")),f(348,808,72,48,13,"#080f14","#677277",3),f(360,820,48,22,6,"#55626a","#292f32",3),f(0,856,n,9,0,"#e7b847"),f(0,865,n,31,0,l(865,31,"#263638","#101e21"))}else{f(0,171,n,445,0,x),f(0,606,n,52,0,w),f(0,600,n,7,0,"#232e37");const z=f(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(z),e.save(),e.clip(z);for(const k of[100,221,342,463,584])f(k,390,93,131,18,"#0e1f31","#364354",5),f(k+7,396,80,121,15,"#243a50");for(const k of[180,577])f(k,202,9,180,4,"#465059");for(let k=230;k<470;k+=18)f(83,k,602,1,0,"#7f706355");e.restore(),S(173),g(269,509,230,12),f(106,535,556,58,8,"#080f16","#24313a",2);for(let k=0;k<5;k++){const P=538+k*11;f(114,P,540,6,2,l(P,6,"#5b6870","#26313a","#151f28"))}for(const k of[205,381,558])f(k,536,5,55,1,"#151f27");f(105,620,558,186,8,"#9ca8af","#68747e",2),f(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const k of[129,639])m(k,644),m(k,786),f(k-8,710,16,30,3,"#56616a"),f(k-5,711,10,24,2,"#bec8cd");p(328,683,1.34,"#007fc5"),d("M463 705H492Q508 705 508 689V685",null,"#1488be",6),f(494,661,28,25,8,"#1488be");for(const k of[500,511])f(k,649,5,16,2,"#1488be");for(const k of[62,706])f(k-35,584,70,222,31,"#151c25","#384a53",3),f(k-29,591,58,207,27,"#35111a"),v(k,623,25,!0),v(k,682,22,!1),f(k-21,715,42,18,6,"#b8c5cb","#51565b",2),g(k-22,746,44,37);f(0,809,n,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),f(0,870,n,26,0,l(870,26,"#253341","#111821"));for(const k of[59,709])f(k-34,831,68,16,5,"#b12329","#64141c",2);f(287,742,194,61,7,"#182631"),f(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),f(295,748,18,42,1,"#164f9a"),u("FIN",304,782,9,"#fff");for(const k of[323,339,355,393,409,425])f(k,758,11,22,2,"#5c6872");f(375,768,11,4,1,"#49555f"),f(253,820,262,14,5,A);for(const k of[143,229,539,625])m(k,841)}e.globalCompositeOperation="destination-out";for(const[z,k]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-k/255)+")";for(const P of z)e.fill(P)}e.restore()}const Wl=[];function Qa(e,t,o){const n={value:null};return Wl.push(nr(()=>{n.value=dp(e,t,o)})),n}function dp(e,t,o){const n=document.createElement("canvas");n.width=e,n.height=t;const a=n.getContext("2d",Bm?{willReadFrequently:!0}:void 0);o(a);const i=new Eo(n);return i.wrapS=Jo,i.anisotropy=4,i}function vr(e,t,...o){const n=e.createLinearGradient(0,0,0,t);o.forEach((a,i)=>n.addColorStop(i/(o.length-1),a)),e.fillStyle=n}const Ix=Qa(1024,256,e=>{vr(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),vr(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let n=0;n<2;n++){const a=o+39+n*73;[1,4,8].includes(t*2+n)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(a+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(a+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(a,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(a+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(a+12,161,34,6)}}}),up={value:dp(1024,256,e=>{vr(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,n=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,n,64,178-n),e.fillStyle="#3c4657",e.fillRect(o,n,64,7);for(let a=n+13;a<145;a+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+a)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,a,9,12)}})},Dx=Qa(2048,128,e=>{vr(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),Ex=Qa(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),Rx=Qa(768,896,e=>fp(e,"bus")),Fx=Qa(768,896,e=>fp(e,"tram")),Ux=Qa(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<Pd.length;t++)e.fillText(Pd[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),hp=`
attribute vec4 offsets,grades;
vec2 railPair(vec4 values,float z){
float q=abs(z)/${(Fi/4).toFixed(3)};
vec2 ends=z<0.?values.yx:values.zw;
return q<1.?vec2(0.,ends.x):ends;
}
float railShift(vec2 pair,float z){
float q=abs(z)/${(Fi/4).toFixed(3)};
return mix(pair.x,pair.y,q<1.?q:q-1.);
}
`,Wt=new O({uniforms:{daylight:q,...Vn,...xe,...W0,...vi,waveTime:Qe,stern:Qa(768,128,e=>{vr(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:Qa(768,922,g4),busBack:Rx,tramBack:Fx,digits:Ux,interior:Ix,skyline:up,panel:Dx,condenser:Ex},vertexShader:`
#if defined(ARTICULATED) && defined(USE_INSTANCING)
attribute vec2 hinges;
#endif
#if defined(EMU) && defined(USE_INSTANCING)
 ${hp}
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


float wheelbase=${(Fi/4).toFixed(3)};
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
 ${Px}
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
 ${D1}
#endif
#endif
#if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
#define ROAD_FRONT
uniform sampler2D frontDisplay;
#ifdef CABIN
uniform sampler2D nearbyDisplay;
varying vec3 restHead;
flat varying vec2 identity;
 ${D1}
 ${Sx}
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
 ${Ae}
 ${Sr}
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
 ${Ih}
void main(){
vec3 n=normalize(N),v=normalize(V);
vec3 sun=daylight?${T0}:normalize(vec3(-.6,.8,-.4));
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
}else if(finish==2.){
c=tint*(daylight?.76:1.75);
#if defined(BUS_BODY) || defined(ARTICULATED)
if(local.z>0. && tint.r>tint.g*6. && mod(service.x,128.)>=64.)
c+=vec3(.92,.08,.026);
#endif
}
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
float power=daylight?1.13:2.14;
#if defined(BUS_BODY) || defined(ARTICULATED)


if(rear && mapUV.y<.59){
bool brake=mod(service.x,128.)>=64.;
power*=brake?2.45:(abs(mapUV.x-.5)<.2?.14:.74);
if(brake)albedo*=vec3(1.,.72,.59);
}
#endif
c=mix(c,albedo*power,emission);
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
float id=mod(service[clamp(int(floor(grid.x)),0,3)],64.);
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
 ${An?`
 #ifndef PREVIEW
 if(daylight){
   float facing=max(0.,dot(-v,sun));
   float fog=1.-sunsetTransmission(facing,v.y,airDistance);
   gl_FragColor.rgb=mix(sunsetGrade(gl_FragColor.rgb),sunsetTint(facing),fog);
 }
 #endif`:""}
}`});function qx(e){const t=document.createElement("canvas");t.width=512,t.height=96,pp(t.getContext("2d"),e);const o=new Eo(t);return o.colorSpace=wh,o.anisotropy=4,o}function pp(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function jx(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new Eo(e);o.colorSpace=wh;const n=Array.from({length:16},()=>({last:-1}));let a=0;return{texture:o,begin(){a++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=n.findIndex(l=>l.key===r);if(s<0){let l=a;if(n.forEach((c,f)=>{c.last<l&&(l=c.last,s=f)}),s<0)return-1;n[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),pp(t,i),o.needsUpdate=!0}return n[s].last=a,s}}}function mp(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function vp(e){for(const t of["offsets","grades"])e.setAttribute(t,new Ot(new Float32Array(4096),4))}function Vx(e){const t=new yo(1,1,1,6).rotateX(-Math.PI/2);vp(t);const o=new O({uniforms:{daylight:q},transparent:!0,depthWrite:!1,vertexShader:`
  ${hp}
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
}`}),n=new Ge(t,o,1024);return mp(e,n),n}function Bx(e,t,o,n,a,i=()=>1){const r=Vx(e),s=new Ri,l=Wt.clone();l.uniforms=Wt.uniforms,l.defines={PREVIEW:1};const c=Wt.clone();c.uniforms=Wt.uniforms,c.defines={ARTICULATED:1,ROUTE_SIGN:1};const f=Wt.clone();f.uniforms=Wt.uniforms,f.defines={ROUTE_SIGN:1,BUS_BODY:1},f.defaultAttributeValues.doorSlide=[0];const h=Wt.clone();h.uniforms={...Wt.uniforms,trainDisplay:{value:null}},h.defines={EMU:1,ROUTE_SIGN:1};const d=Wt.clone();d.uniforms={...Wt.uniforms,...N1,...Ci},d.defines={DECK:1};const u=new Map,m=new Ri,p=bx(),g=jx();Wt.uniforms.nearbyDisplay={value:g.texture};const v=new Map,y=new Map,x=new WeakMap,w=new Set,b=new Map,M=new Map;let A=!0;const S=globalThis.__hslShell??lu();globalThis.__hslShell=null;const z=(I,K,te)=>I+K+te;function k({mode:I,parts:K}){u.has(z(I,!1,!1))||M.set(I,ns(K[0]))}for(const I of S.opening??[])k(I);S.opening=null;let P=!1,_;S.onmessage=({data:I})=>{if(Array.isArray(I)){S.terminate(),_(I),_=void 0;return}const{mode:K,parts:te,opening:Te}=I;if(Te)return k({mode:K,parts:te});if(K==="cars"){a(te.map(ns));return}if(K==="pedestrians"){n(...te.map(ns)),performance.mark("hsl-crowd");return}b.set(K,ns(te[0])),b.size===4&&(A=!1)},S.onerror=S.onmessageerror=()=>{S.terminate(),P=!0,_==null||_(null),_=void 0,A=!1},S.postMessage("shells");const T=new Set;function L(I=!1){if(T.has(I))return;T.add(I);const K=I?["train"]:["bus","tram"];let te=K.length;const Te=lu();Te.onmessage=({data:{mode:We,parts:ae,layout:ia}})=>{const Ve=ae.map(ns);ia&&(Ve[0].userData.layout=ia),v.set(We,Ve),--te===0&&Te.terminate();const et=E(We,!0,!0);ae[0].boxes&&v4(et,ae[0].boxes),et.userData.linking=!0,et.visible=et.glazing.visible=!1;const ut=t.getRenderTarget(),tt=Hi(t,i());try{tt&&t.setRenderTarget(tt),Promise.all([et,et.glazing].map(lo=>t.compileAsync(lo,j,e))).then(()=>{et.userData.linking=!1,w.add(We)}).catch(()=>console.warn("Cabin detail unavailable"))}finally{tt&&(t.setRenderTarget(ut),tt.dispose())}},Te.postMessage(K),Te.onerror=()=>{Te.terminate(),console.warn("Cabin detail unavailable")}}function E(I,K,te=!1){if(Wl.length){for(const We of Wl)We();Wl.length=0}const Te=z(I,K,te);if(!u.has(Te)){I==="ferry"&&K&&Ax();const We=te?v.get(I):null,ae=new Ge(We?We[0]:(K?b:M).get(I)||h4(p4(I,K)),I==="train"?h:I==="tram"?c:I==="bus"?f:I==="ferry"&&K?d:Wt,1024);if(I==="bus"&&K&&ae.geometry.setAttribute("doorSlide",new Ot(new Float32Array(1024),1).setUsage(Kt)),I==="tram"&&ae.geometry.setAttribute("hinges",new Ot(new Float32Array(2048),2)),I==="ferry"&&ae.layers.enable(2),I==="train"&&vp(ae.geometry),(I==="tram"||I==="bus"||I==="train")&&ae.geometry.setAttribute("lineCode",new Ot(new Uint8Array(4096),4)),te&&I!=="train"&&(ae.geometry.setAttribute("motion",new Ot(new Float32Array(4096),4).setUsage(Kt)),ae.geometry.setAttribute("fleetCode",new Ot(new Uint8Array(4096),4))),te){const ia=ut=>{const{vertexShader:tt,fragmentShader:lo,uniforms:Rt,defines:Nn}=ae.material;return new O({vertexShader:tt,fragmentShader:lo,uniforms:Rt,defines:{...Nn,[ut]:1}})},Ve=ia("GLAZING");Ve.transparent=!0,Ve.depthWrite=!1,Ve.side=ct,Ve.forceSinglePass=!0;const et=new Ge(We[1],Ve,1);et.instanceMatrix=ae.instanceMatrix;for(const ut of["lineCode","hinges","offsets","grades","doorSlide"]){const tt=ae.geometry.attributes[ut];tt&&et.geometry.setAttribute(ut,tt)}if(et.frustumCulled=!1,et.renderOrder=3,et.count=0,e.add(et),ae.glazing=et,I==="train"){ae.material=ia("CARRIAGE");const ut=wx(ae.geometry.userData.layout);ae.material.uniforms={...ae.material.uniforms,...ut.uniforms,...p.uniforms},ae.loadLight=ut.load}else{ae.material=ia("CABIN");const ut=kx(I);ae.material.uniforms={...ae.material.uniforms,...ut.uniforms,...p.uniforms},ae.loadLight=ut.load}}(I==="bus"||I==="tram")&&(ae.scale.x=-1,ae.glazing&&(ae.glazing.scale.x=-1)),ae.userData.mirrorRadius=m4[I],mp(e,ae),u.set(Te,ae)}return u.get(Te)}const U=new xh,j=new w0(-1,1,1,-1,.1,200);U.background=new dt("#0d192b"),t.outputColorSpace===n4&&U.background.convertLinearToSRGB();let Z,G,N,fe,Ct,Tt,vt,Zt;function _a(I){Z=I==null?void 0:I.id,G=I==null?void 0:I.line,N=I==null?void 0:I.mode,fe=I==null?void 0:I.to,Ct=q.value,Tt=!1,vt&&(Zt&&(Zt.material.map=null),vt.dispose(),h.uniforms.trainDisplay.value=null,Wt.uniforms.frontDisplay.value=null,vt=null),U.clear(),I&&I.mode!=="ferry"&&(vt=qx(I),I.mode==="train"?(Zt||(Zt=new he(new yo(1.39,.269),e3({map:vt})),Zt.position.set(0,3.535,-Fi/2+1.44),Zt.rotation.set(.59,Math.PI,0)),Zt.material.map=vt,U.add(Zt),h.uniforms.trainDisplay.value=vt):Wt.uniforms.frontDisplay.value=vt)}function ko(I,K){if(((I==null?void 0:I.id)!==Z||(I==null?void 0:I.line)!==G||(I==null?void 0:I.to)!==fe||(I==null?void 0:I.mode)!==N||q.value!==Ct)&&_a(I),!I||K||Tt)return;Tt=!0;const te=I.mode==="bus"||I.mode==="tram",Te=new he(E(I.mode,!0).geometry,l);te&&(Te.scale.x=-1),U.add(Te);const[We,ae,ia]=is[I.mode],Ve=We<=34?0:-We/2+10,et=I.mode==="ferry"?4:1.75;j.position.set(te?29:-29,et+9,Ve-22),j.lookAt(0,et,Ve);const ut=(We<=34?We:21)*.87+ae*.76+1,tt=Math.min(660,t.domElement.width),lo=Math.floor(tt*.43),Rt=t.getPixelRatio();j.left=-ut/2,j.right=ut/2,j.top=ut*.215,j.bottom=-j.top,j.updateProjectionMatrix(),t.setViewport(0,0,tt/Rt,lo/Rt),V5(t,U,j,tt,lo),o.width=tt,o.height=lo,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-lo,tt,lo,0,0,tt,lo);const Nn=t.getSize(new $t);t.setViewport(0,0,Nn.x,Nn.y)}const Ca=[0,0,0,0],na=[0,0,0,0],Ir=[-2,-1,1,2];function es(I,K){I.geometry.attributes.offsets.setXYZW(I.count,...K),I.geometry.attributes.grades.setXYZW(I.count,...na)}if(t.extensions.has("KHR_parallel_shader_compile")&&nr(()=>{if(u.has(z("ferry",!1,!1)))return;const I=E("ferry",!1);I.visible=!1,I.userData.linking=!0,Yc(t,I,j,i(),e).finally(()=>{I.userData.linking=!1})}),De()&&t.extensions.has("KHR_parallel_shader_compile"))for(const I of["bus","tram","train"])nr(()=>{const K=E(I,!1);t.properties.has(K.material)||t.compileAsync(K,j,e).then(()=>{var te;t.properties.has(K.material)&&((te=t.properties.get(K.material).currentProgram)==null||te.getUniforms())}).catch(()=>{})});const ts=new WeakMap,Wn=new ft,X=new ro,Ee=new ye,Y=(I,K,te,Te,We,ae,ia=!1,Ve,et=!1,ut=!1)=>{var gd,yd,xd;Y.openBuses.length=0,Ve&&X.setFromProjectionMatrix(Ee.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse)),ae<105&&R3(),(ae<500||te||(Ve==null?void 0:Ve.position.y)<130)&&L(),(te==null?void 0:te.mode)==="train"&&L(!0);const tt=(te==null?void 0:te.mode)==="metro";if(o.hidden!==tt&&(o.hidden=tt),ko(tt?void 0:te,ut),et)return;g.begin();const lo=u4(I,te,Te,We,ae,ia),Rt=Ve==null?void 0:Ve.position,Nn=Ve?Math.tan(Ve.fov*Math.PI/360)/Math.tan(Math.PI/8):1,vd=mg(I,K,te,Te,We,ae,Rt);r.count=0;let Dr=0;Ci.shipCenter.value.set(0,-100,0);for(const R of u.values())R.count=0;for(const[R,gt]of y)Qe.value-gt.last>15&&y.delete(R);for(const R of I){if(R.mode==="metro"||K&&R.mode!==K||ae>5800)continue;const gt=is[R.mode][0],$n=R.x-((Rt==null?void 0:Rt.x)??Te),Ft=R.z-((Rt==null?void 0:Rt.z)??We),hf=$n*$n+Ft*Ft,wd=Math.max(R.mode==="ferry"?8e3:3600,ae*2.7);if(hf>wd*wd&&R!==te)continue;const bd=R.mode==="train"&&lo.includes(R),Md=Ve&&!bd&&R!==te&&R.mode!=="ferry"&&!vd.includes(R);if(Md&&hf>7225&&Ui(X.planes,R.x,R.z,2,gt*.5+21))continue;const Er=H(R.x,R.z),tn=Math.sqrt(hf+(((Rt==null?void 0:Rt.y)??Er+ae)-Er-2)**2);if(Md&&tn>85&&(Wn.center.set(R.x,Er+2,R.z),Wn.radius=gt*.5+21,!X.intersectsSphere(Wn)))continue;R.mode==="train"&&tn<145&&!te&&L(!0);const Fm=Math.max(0,tn-gt*.25)*Nn,Um=w.has(R.mode)&&(R.mode==="bus"||R.mode==="tram"),pf=bd&&w.has("train")?2:X5(Fm,ts.get(R),Um,R===te);ts.set(R,pf);const os=pf===2,qm=!A||b.has(R.mode)||R===te,Re=E(R.mode,os||qm&&pf>0,os);os&&((gd=Re.loadLight)==null||gd.call(Re));const on=-R.angle*Math.PI/180;let an=Er,Rr=0,Fr=0;const Ur=R.railOffsets??Ca;if(R.mode==="train"){const as=Math.sin(on),Fe=Math.cos(on);for(let Ta=0;Ta<4;Ta++){const qr=Ir[Ta]*Fi/4;na[Ta]=H(R.x+qr*as+Ur[Ta]*Fe,R.z+qr*Fe-Ur[Ta]*as)-an}}else R.mode==="ferry"?{level:an,slope:Rr,bank:Fr}=S3(R,Qe.value):tn<1050&&({slope:Rr,bank:Fr,level:an}=A3(R,on,is[R.mode][0],H,an));m.rotation.set(Rr,on,Fr,"YXZ"),m.position.set(R.x,an+.025,R.z),m.updateMatrix(),Re.material===d&&q.value&&(R===te||!te&&tn<125&&Ci.shipCenter.value.y===-100)&&Lx(t,Re.geometry,m);const zd=gx(R);if(vd.includes(R)?vg(R,on,an,Rr,Fr,is[R.mode][0],zd):tn<850&&R.mode!=="ferry"&&r.count<1024&&(s.position.set(R.x,an+.12,R.z),s.rotation.copy(m.rotation),s.scale.set(12,1,24+is[R.mode][0]),s.updateMatrix(),R.mode==="train"&&(es(r,Ur),Dr=r.count+1),r.setMatrixAt(r.count++,s.matrix)),Re.count<1024){const as=Re.geometry.attributes.doorSlide;if(as){const Fe=yx(x,R,Qe.value);as.setX(Re.count,Fe),os&&R.mode==="bus"&&Fe===1&&tn<42&&Y.openBuses.push(R)}if(os&&R.mode!=="train"){let Fe=y.get(R.id);if(!Fe){let On=0;for(const jm of R.id)On=Math.imul(On^jm.charCodeAt(0),16777619);On=Math.imul(On^On>>>16,2246822507);const kd=R.id.split("-").at(-1);Fe={number:/^[0-9]{1,4}$/.test(kd)?kd:"",seed:(On>>>0)/4294967296,angle:0},y.set(R.id,Fe)}Ad(Re.geometry.attributes.fleetCode,Re.count,Fe.number),Fe.last=Qe.value;const Ta=R.mode==="bus"?Cx(Fe,on,Qe.value,Math.hypot(R.x-Fe.x,R.z-Fe.z)):0,qr=_x(Fe,R.x,R.z,on);Re.geometry.attributes.motion.setXYZW(Re.count,qr,Fe.seed,R===te?-1:g.index(R),-Ta)}if(R.mode==="tram"&&Re.geometry.attributes.hinges.setXY(Re.count,-(((yd=R.hinges)==null?void 0:yd[0])||0),-(((xd=R.hinges)==null?void 0:xd[1])||0)),R.mode==="train"&&es(Re,Ur),Re.geometry.attributes.lineCode&&Ad(Re.geometry.attributes.lineCode,Re.count,R.line,zd),R===te&&Re.geometry.attributes.lineCode){const Fe=Re.geometry.attributes.lineCode;Fe.setX(Re.count,Fe.getX(Re.count)+128)}if(Re.scale.x<0){const Fe=m.matrix.elements;Fe[1]*=-1,Fe[2]*=-1,Fe[4]*=-1,Fe[8]*=-1,Fe[12]*=-1}Re.setMatrixAt(Re.count++,m.matrix)}}r.visible=r.count>0||!r.userData.resident,Dr&&(kt(r.geometry.attributes.offsets,Dr),kt(r.geometry.attributes.grades,Dr)),r.count&&kt(r.instanceMatrix,r.count);for(const R of u.values()){const{count:gt,glazing:$n}=R;if(R.visible=gt>0||!R.userData.resident&&!R.userData.linking,$n&&($n.visible=R.visible,$n.count=gt),!gt)continue;const Ft=R.geometry.attributes;Ft.doorSlide&&kt(Ft.doorSlide,gt),Ft.motion&&(kt(Ft.motion,gt),kt(Ft.fleetCode,gt)),Ft.lineCode&&kt(Ft.lineCode,gt),Ft.offsets&&(kt(Ft.offsets,gt),kt(Ft.grades,gt)),Ft.hinges&&kt(Ft.hinges,gt),kt(R.instanceMatrix,gt)}};return Y.mirror=I=>d4(u,I),Y.prepareOpening=()=>{for(const I of["bus","tram","train"])E(I,!1)},Y.openingLandmarks=I=>P?null:new Promise(K=>{_=K,S.postMessage({landmarks:I})}),Y.warmCabins=()=>{L(),L(!0)},Y.instruments=p.update,Y.ready=I=>w.has(I),Y.openBuses=[],Y}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o!=null&&o.length&&o.forEach(a=>{const i=gp(a);n.appendChild(i)}),n},Pr=(e,t={})=>{const n={...Wx,...t};return gp(["svg",n,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e6=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t6=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o6=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a6=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n6=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i6=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s6=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r6=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Nl=new Map,l6=[["#596175","#947758","#404758","#ffe6b2"],["#939ca0","#555e62","#687173","#c5ced4"]].map(e=>e.map(t=>new dt(t))),c6=[[0,3.56,.118,7.12,.118,0],[.92,7.12,.78,.135,.36,1],[0,.37,.21,.74,.21,2],[.33,7.09,.66,.086,.086,0],[.92,7.025,.67,.066,.296,3]],f6=new O({uniforms:{daylight:q},vertexShader:`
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
void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`});function yp(e){const t=new Do,{position:o,normal:n}=t.attributes,a=[],i=[],r=[[],[]];for(let f=0;f<e;f++){const[h,d,u,m,p,g]=c6[f];for(const v of t.index.array)i.push(v+f*o.count);for(let v=0;v<o.count;v++){a.push(h+o.getX(v)*u,d+o.getY(v)*m,o.getZ(v)*p);const y=Math.fround(.48+.42*n.getY(v)+.19*n.getX(v));for(let x=0;x<2;x++){const w=l6[x][g];r[x].push(y*Math.fround(w.r),y*Math.fround(w.g),y*Math.fround(w.b))}}}const s=new qn;s.setIndex(i),s.setAttribute("position",new ze(a,3)),s.setAttribute("nightTint",new ze(r[0],3)),s.setAttribute("dayTint",new ze(r[1],3));const l=new Ya(new Float32Array(6e3*5),5);l.setUsage(Kt),s.setAttribute("anchor",new Xe(l,3,0)),s.setAttribute("yaw",new Xe(l,2,3)),s.instanceCount=0;const c=new he(s,f6);return c.frustumCulled=!1,c.visible=!1,{mesh:c,transforms:l}}const Hs=yp(5),Ys=yp(2),Ki=new Le,Sc=new i4(Ki,new O({uniforms:{scale:{value:1}},vertexShader:`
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
}`,transparent:!0,blending:z0,depthWrite:!1}));Sc.frustumCulled=!1;const Ac=new ve(new Float32Array(18e3),3);Ki.setAttribute("position",Ac);Ki.setDrawRange(0,0);let uu=!1;function d6(e){if(!uu){uu=!0;for(const{mesh:t}of[Hs,Ys])t.visible=!0,e(t)}}function u6(e){e.add(Hs.mesh,Sc,Ys.mesh)}function xp(e,t,o,n){const a=Nl.get(e),i=Math.max(0,Math.abs(Ln-((a==null?void 0:a.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(gr-((a==null?void 0:a.z)??(o+.5)*1216))-608);if(i*i+r*r<=($1+100)**2&&(Ln=1/0),!n){Nl.delete(e);return}Nl.set(e,{batch:n,x:(t+.5)*1216,z:(o+.5)*1216})}let Ln=1/0,gr=1/0,$1=0,hu=!1,yr=!1;function O1(e){if(e&&(Math.abs(e.x-Ln)>384||Math.abs(e.z-gr)>384)){Vn.lampCorner.value.set(1e6,1e6),yr=!0;return}K5(Ln,gr,Ac.array,Ki.drawRange.count),yr=!1}let pu=!1;function h6(e){pu||!yr||q.value||!Number.isFinite(Ln)||!Ki.drawRange.count||e.timeRemaining()<6||(O1(),pu=!0)}function p6(e,t,o,n,a,i){const r=!q.value;Sc.visible=r,Sc.material.uniforms.scale.value=a*11;const s=n<.78?470:o<820?870:1480;if(Math.hypot(e-Ln,t-gr)<85&&s===$1&&hu===q.value){yr&&O1(i);return}hu=q.value,Ln=e,gr=t,$1=s;let l=0;Hs.mesh.geometry.instanceCount=Ys.mesh.geometry.instanceCount=0;for(const c of Nl.values()){if(Math.abs(c.x-e)>s+624||Math.abs(c.z-t)>s+624)continue;const f=c.batch,h=c.x-608,d=c.z-608;for(let u=0;u<f.length;u+=3){const m=h+f[u],p=d+f[u+1],g=f[u+2]/100,v=(m-e)**2+(p-t)**2;if(v>s*s||l>=6e3||(l++,!r&&v>660**2))continue;const y=H(m,p),x=Math.cos(g),w=Math.sin(g);if(r&&Ac.setXYZ(l-1,m+x*.92,y+6.99,p-w*.92),v>660**2)continue;const b=v<375**2?Hs:Ys,M=b.mesh.geometry.instanceCount++*5,A=b.transforms.array;A[M]=m,A[M+1]=y,A[M+2]=p,A[M+3]=x,A[M+4]=w}}Ki.setDrawRange(0,r?l:0),yr=!1,r&&(O1(i),wp(Ac,l)),mu(Hs),mu(Ys)}function mu({mesh:e,transforms:t}){const o=e.geometry.instanceCount;e.visible=o>0,wp(t,o,5)}function wp(e,t,o=e.itemSize){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*o),e.needsUpdate=!0)}let qo,vu,gu,yu,xu;function m6(e,t,o){if((qo==null?void 0:qo.id)===e.id&&qo.key===t&&qo.to===e.to)return qo;if(vu===o&&Math.hypot(e.x-gu,e.z-yu)<xu)return null;let n=1/0,a=1/0;qo=null;for(let i of o){const r=i.line;let s=1/0;for(let c=1;c<r.length;c++){const[f,h]=r[c-1],d=r[c][0]-f,u=r[c][1]-h,m=Math.max(0,Math.min(1,((e.x-f)*d+(e.z-h)*u)/(d*d+u*u||1)));s=Math.min(s,Math.hypot(f+d*m-e.x,h+u*m-e.z))}a=Math.min(a,s);const l=s+(i.to===e.to?0:60);s<100&&l<n&&(n=l,qo={id:e.id,key:t,to:e.to,line:r,stops:i.stops})}return vu=qo?null:o,gu=e.x,yu=e.z,xu=a-100,qo}const wu="/route-index.pack";function v6(e,t){let o=e.indexOf(10);if(o<0)throw Error("Missing route header");const n=JSON.parse(new TextDecoder().decode(e.subarray(0,o)));o++;function a(){let s=0,l=0,c;do{if(o>=e.length||l>21)throw Error("Invalid route delta");c=e[o++],s|=(c&127)<<l,l+=7}while(c&128);return s>>>1^-(s&1)}function i(s,l){if(!Number.isInteger(s)||s<0||2*s>e.length-o)throw Error("Invalid route length");const c=new Array(s);let f=0,h=0;for(let d=0;d<s;d++){f+=a(),h+=a();const u=t(f/1e5,h/1e5);l&&u.push(l[d]),c[d]=u}return c}const r=n.map(([s,l,c])=>({to:s,line:i(l),stops:i(c.length,c)}));if(o!==e.length)throw Error("Trailing route data");return r}var uh;const Ti=((uh=st)==null?void 0:uh[wu])&&Eh(st,e=>Ce(e,{priority:"low"}),wu);function g6(){Ti==null||Ti().catch(()=>{})}const bu=(e,t)=>[e,t];async function y6(e,t=bu){const o="/routes/"+e+".json";if(Ti&&!st[o]&&(await Ti(),!st[o]))return[];const n=await Ce(o);if(!n.ok)throw Error("Route HTTP "+n.status);if(Ti)return v6(new Uint8Array(await n.arrayBuffer()),t);const a=await n.json();if(t!==bu)for(const i of a)i.line=i.line.map(([r,s])=>t(r,s)),i.stops=i.stops.map(([r,s,l])=>[...t(r,s),l]);return a}function x6(e,t,o,n,a){var r;let i=((r=e==null?void 0:e.heights)==null?void 0:r[t])||-1/0;if(e!=null&&e.openings){const s=e.openings.get(t);if(s!==void 0&&(i=-1/0,a&&s)){for(let l=0;l<s.length;l+=2)if((o-s[l])**2+(n-s[l+1])**2<.55**2)return 1/0}}return i}const w6=`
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
`;function b6(){const e=[],t=[],o=[];function n(i,r,s,l,c,f,h){for(let d=0;d<3;d++)for(const u of[-1,1]){const m=[0,0,0],p=e.length/3;m[d]=u;for(const[g,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const y=[...m];y[(d+1)%3]=g*u,y[(d+2)%3]=v,e.push(i+y[0]*l/2,r+y[1]*c/2,s+y[2]*f/2),t.push(...m,h)}o.push(p,p+1,p+2,p,p+2,p+3)}}n(0,.02,.624,1,.04,1.31,0),n(0,.161,1.217,.98,.253,.061,1),n(0,.332,1.218,.996,.014,.078,2);for(const i of[-1,1])n(i*.479,.161,.601,.024,.253,1.196,1),n(i*.479,.332,.6,.027,.014,1.2,2),n(i*.479,.31,1.216,.015,.05,.038,2);n(0,.201,.015,.984,.4,.044,3);const a=new qn;return a.setAttribute("position",new ze(e,3)),a.setAttribute("face",new s4(t,4)),a.setIndex(o),a}let M6;function z6(e){return M6??(M6=new O({uniforms:{grain:e,daylight:q,...xe},vertexShader:`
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
    ${Ae}
    ${Pe}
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
}`}))}function k6(e,t){let o=1/0,n=1/0,a=1/0,i,r;const s=e.ground.position;function l(c){const f=b6(),h=new Ya(new Float32Array(c*8),8);h.setUsage(Kt),f.setAttribute("anchor",new Xe(h,4,0)),f.setAttribute("span",new Xe(h,4,4)),i?(h.array.set(r.array),i.geometry.dispose(),i.geometry=f):(i=e.decks=new he(f,z6(e.ground.material.uniforms.grain)),i.position.copy(s),i.frustumCulled=!1,i.name="Apartment balconies",e.group.add(i)),r=h}return c=>{const f=c.position.x-s.x,h=c.position.z-s.z,d=c.position.y;if((f-o)**2+(h-a)**2+(d-n)**2<12**2){i&&(i.visible=i.geometry.instanceCount>0);return}o=f,n=d,a=h;let u=0;for(let m=0;m<t.length;m+=8){const p=o-t[m],g=a-t[m+2],v=115**2-p*p-g*g;if(v<0||p*t[m+4]+g*t[m+5]<-13)continue;const y=t[m+3],x=y>>4;for(let w=0;w<x;w++){const b=t[m+1]+w*t[m+7];if((n-b)**2>v)continue;(!r||u===r.array.length)&&l(u?u/4:128);const M=r.array;M[u++]=t[m],M[u++]=b,M[u++]=t[m+2],M[u++]=y&15;for(let A=4;A<8;A++)M[u++]=t[m+A]}}i&&(i.visible=u>0,i.geometry.instanceCount=u/8,u&&(r.clearUpdateRanges(),r.addUpdateRange(0,u),r.needsUpdate=!0))}}const bp=`
vec4 elevation(vec2 t, float finish, vec2 dx, vec2 dy){
float kind=floor(finish), tint=fract(finish);
vec2 cell=vec2(mod(kind,3.),2.-floor(kind/3.));
vec2 uv=vec2(fract(t.x),t.y<4.?t.y:1.+mod(t.y-1.,3.));
uv.y*=.25;
vec4 a=textureGrad(facades,(cell+.004+.992*uv)/3.,dx*.330667,dy*.330667);


if(textureSize(facades,0).x==3072)a.a=clamp((a.a*255.-128.)/127.,0.,1.);
vec3 dye=mix(vec3(.82,.87,.91),vec3(1.09,1.02,.91),tint);

if(kind==4.)dye=tint<.17?vec3(.69,.31,.31):tint<.34?vec3(.62,.95,1.24):
tint<.54?vec3(1.07,1.,.82):vec3(1.15,1.42,2.06);
if(kind==6.||kind==0.)dye=tint<.2?vec3(.71,.91,1.12):tint<.46?
vec3(1.03,.86,.92):mix(vec3(1.),vec3(1.11,1.19,1.34),tint);
if(kind==2.||kind==8.)dye=tint<.24?vec3(.75,.77,.8):tint<.65?vec3(.99,.97,.99):vec3(1.17,1.35,1.46);
a.rgb*=mix(vec3(1.),dye,(1.-a.a)*smoothstep(.07,.31,a.r)*(1.-smoothstep(.76,.91,a.b)));
return a;
}
`;function Mu(e){e.fragmentShader=`#define AERIAL_ATLAS
`+e.fragmentShader}const S6=new F;function Mp(e,t){return e&&e.distanceToPoint(S6.setFromMatrixPosition(t.matrixWorld))>627}function A6(e,t){var o;for(const n of e)if(Mp((o=n.geometry)==null?void 0:o.boundingBox,t))return!0;return!1}function P6(e,t,o,n){var a;e.compact&&!n||e.atlasPending||!e.city.length||!globalThis.requestIdleCallback||!((a=t==null?void 0:t.extensions)!=null&&a.has("KHR_parallel_shader_compile"))||o.position.y<627&&!A6(e.city,o)||(e.atlasPending=!0,kp(e,t,o,e.city[0],!1))}function zp(e,t){const o=t.material.uniforms;return o.daylight.value&&e.matrixWorld.elements[13]>t.userData.high+247&&!o.coachCount.value&&!o.shoreStrength.value}function _6(e,t,o){var a;const n=e.ground;e.compact||e.groundPending||!n||!globalThis.requestIdleCallback||!((a=t==null?void 0:t.extensions)!=null&&a.has("KHR_parallel_shader_compile"))||!zp(o,n)||(e.groundPending=!0,kp(e,t,o,n,!0))}function kp(e,t,o,n,a){let i=!1,r;n.material.addEventListener("dispose",()=>{i=!0,r==null||r.dispose(),r=null}),requestIdleCallback(()=>{if(i||t.getRenderTarget())return;const{defines:s,uniforms:l,vertexShader:c,fragmentShader:f,side:h}=n.material;r=new O({defines:s,uniforms:l,vertexShader:c,fragmentShader:f,side:h}),r.onBeforeCompile=Mu;const d=Hi(t,e.quality);try{d&&t.setRenderTarget(d),t.compileAsync(new he(n.geometry,r),o).then(()=>{if(!i)for(const{material:u,geometry:m}of a?[n]:e.city){const p=u.onBeforeCompile,g=a?0:u.uniforms.roofLimit.value+627;u.onBeforeRender=(v,y,x)=>{const b=(a?zp(x,n):x.matrixWorld.elements[13]>g||Mp(m==null?void 0:m.boundingBox,x))?Mu:p;u.onBeforeCompile!==b&&(u.onBeforeCompile=b,u.needsUpdate=!0)}}}).catch(()=>{r==null||r.dispose(),r=null})}catch(u){r.dispose(),r=null,console.warn("Aerial shader unavailable",u)}finally{d&&(t.setRenderTarget(null),d.dispose())}})}function C6(){let e,t,o,n;const a=new Promise(l=>{e=l}),i=new Promise(l=>{t=l});function r(){e&&(clearTimeout(o),o=setTimeout(s,3e3))}function s(){e&&(clearTimeout(o),t(),e(),e=null)}return{ready:a,imagery:i,release:s,progress:r,downloaded:t,get pending(){return!!e},begin(l){l?r():s()},allow(l){return e?(n===void 0&&(n=l),n===l):!0},focus(l){n!==void 0&&l!==n&&s()}}}function sd(e,t,o=!1){const n=t+1,a=n*n,i=new Float32Array(a*3),r=new Float32Array(a*2),s=new Uint16Array(t*t*6),l=e/t;let c=0;for(let h=0;h<=t;h++)for(let d=0;d<=t;d++){const u=h*n+d;i[3*u]=d*l,i[3*u+2]=h*l,r[2*u]=d/t,r[2*u+1]=1-h/t,!(o||h===t||d===t)&&(s[c++]=u,s[c++]=u+n,s[c++]=u+1,s[c++]=u+n,s[c++]=u+n+1,s[c++]=u+1)}const f=new Le;return f.setAttribute("position",new ve(i,3)),f.setAttribute("uv",new ve(r,2)),f.setIndex(new ve(s,1)),f}const T6={"1165-592":[-2,-3],"1166-592":[1,-3]},Sp=8;function L6(e){const t=sd(e,Sp),o=t.attributes.position;for(let n=0;n<o.count;n++)o.setY(n,-2);return t}function I6(e){const t=Math.abs(e)*128,o=1024-t,n=t+o/8,a=e>0?t:o,i=e>0?t:o/8;return{size:n,split:a,edge:i}}function zu(e,t){const o=new Float64Array(t+1);for(let n=0;n<=t;n++){const a=n/t;if(!e)o[n]=a;else{const{split:i,edge:r,size:s}=e,l=a*1024;o[n]=(l<=i?l*r/i:r+(l-i)*(s-r)/(1024-i))/s}}return o}function ku(e,t,o){var l;const n=(l=T6[o])==null?void 0:l.map(I6),a=zu(n==null?void 0:n[0],t),i=zu(n==null?void 0:n[1],t),r=e.attributes.uv;let s=0;for(let c=0;c<=t;c++)for(let f=0;f<=t;f++)r.array[s++]=a[f],r.array[s++]=1-i[c];r.needsUpdate=!0}function D6(){}function Su(e,t,o,n=null){if(!(o!=null&&o.isMesh)||o.children.length||!o.visible||!o.layers.test(t.layers)||e.getRenderTarget()!==n)return;const{geometry:a,frustumCulled:i,onBeforeRender:r,onAfterRender:s}=o,{start:l,count:c}=a.drawRange,f=e.autoClear;try{e.autoClear=!1,o.frustumCulled=!1,o.onBeforeRender=o.onAfterRender=D6,a.setDrawRange(0,0),e.render(o,t)}finally{a.setDrawRange(l,c),o.onBeforeRender=r,o.onAfterRender=s,o.frustumCulled=i,e.autoClear=f}}function E6(e,t,o,n){const a=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&n&&(n[r/8]=i);const l=r*a+s;let c=!0;for(let f=0;c&&f<=8;f++)for(let h=0;h<=8;h++)if(t[l+f*a+h]!==t[l]){c=!1;break}if(c){const f=l+4*a+4;let h=l;for(const d of[a,1,-a,-1])for(let u=0;u<8;u++)e[i++]=f,e[i++]=h,h+=d,e[i++]=h}else for(let f=0;f<8;f++)for(let h=0;h<8;h++){const d=l+f*a+h;e[i++]=d,e[i++]=d+a,e[i++]=d+1,e[i++]=d+a,e[i++]=d+a+1,e[i++]=d+1}}return i}const Au=new ye,Of=new ro;function R6(e,t,o,n){Au.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),Of.setFromProjectionMatrix(Au.multiply(this.matrixWorld));const{rows:a,offsets:i}=n.userData;let r=0,s=a.length;for(;r<s&&!Of.intersectsBox(a[r]);)r++;for(;s>r&&!Of.intersectsBox(a[s-1]);)s--;n.setDrawRange(i[r],i[s]-i[r])}function F6(e,t,o,n){return U6(e,t,o,n,8)}function U6(e,t,o,n,a,i){const r=o/a,s=[],l=new Uint32Array(r+1),c=E6(e.index.array,t,o,l);for(let f=0;f<r;f++){const h=new Yt,d=f*a*(o+1);let u=1/0,m=-1/0;for(let p=d;p<d+(a+1)*(o+1);p++)u=Math.min(u,t[p]),m=Math.max(m,t[p]);h.min.set(0,u,n*f/r),h.max.set(n,m,n*(f+1)/r),s.push(h.expandByScalar(.1))}return l[r]=c,e.userData={rows:s,offsets:l},e.setDrawRange(0,c),R6}const Ds=rt+1,Ap=[];for(let e=0;e<1024;e++){let t=0,o=0;for(let n=1,a=e;n<32;n*=2,a>>=2){const i=a>>1&1,r=(a^i)&1;if(!r){const s=t;t=i?n-1-o:o,o=i?n-1-s:s}t+=n*i,o+=n*r}t<rt/4&&o<rt/4&&Ap.push(4*t+4*o*Ds)}function q6(e){const t=e.index.array;let o=0;for(const n of Ap)for(let a=0;a<4;a++)for(let i=0;i<4;i++){const r=n+a*Ds+i;t[o++]=r,t[o++]=r+Ds,t[o++]=r+1,t[o++]=r+Ds,t[o++]=r+Ds+1,t[o++]=r+1}return e}let ul;class j6 extends Le{dispose(){this.setIndex(null),this.deleteAttribute("uv"),super.dispose()}}function V6(e){ul??(ul=q6(sd(ma,rt,!0)));const t=new j6;return t.setIndex(ul.index),t.setAttribute("uv",ul.attributes.uv),t.setAttribute("position",e??ul.attributes.position.clone()),t}function B6({position:e,normal:t,low:o,high:n,index:a,uv:i}){const r=new ve(e,3),s=a?new Le:V6(r);return a&&(s.setIndex(new ve(a,1)),s.setAttribute("position",r),s.setAttribute("uv",new ve(i,2))),s.setAttribute("normal",new ve(t,3)),s.boundingSphere=new ft(new F(ma/2,(o+n)/2,ma/2),Math.hypot(ma,ma,n-o)/2+.001),s}function*W6(e){const t=new Int16Array(e);let o=0;for(const[n,a]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let u=o;u<r;){const m=t[u],p=t[u+1];if(m<3||p<3)throw Error("Invalid skyline geometry");s+=m*2,l+=p+m*6,u+=4+2*m+t[u+2]+p}const c=new Float32Array(s*3),f=s>65535?new Uint32Array(l):new Uint16Array(l);let h=0,d=0;for(;o<r;){const u=t[o++],m=t[o++],p=t[o++],g=t[o++]*.25,v=h/3,y=o+2*u;let x=0,w=0;for(let b=0;b<u;b++){const M=h/3,A=t[o++]*.25,S=t[o++]*.25;c[h++]=A,c[h++]=g,c[h++]=S,c[h++]=A,c[h++]=-3,c[h++]=S;const z=b+1===(x<p?t[y+x]:u),k=z?v+w*2:M+2;f[d++]=M+1,f[d++]=M,f[d++]=k,f[d++]=k,f[d++]=k+1,f[d++]=M+1,z&&(w=b+1,x++)}o+=p;for(let b=0;b<m;b+=3)f[d++]=v+t[o]*2,f[d++]=v+t[o+2]*2,f[d++]=v+t[o+1]*2,o+=3}yield{x:n,z:a,positions:c,indices:f}}}const N6=new O({uniforms:{daylight:q},vertexShader:`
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
    ${Pe}
void main(){
if(altitude<.06)discard;
vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
}`});function $6(e,t,o){if(!o.some(a=>a>.06))return;const n=new he(t.geometry,N6);return n.intersectsFrustum=t.intersectsFrustum,n.onBeforeRender=t.onBeforeRender,n.onAfterRender=t.onAfterRender,n.position.copy(t.position),n.layers.set(2),e.add(n),n}const O6=new yo(2,2),G6=new O({uniforms:{daylight:q},vertexShader:`
uniform bool daylight;
varying vec2 crown;
varying vec3 leaf;
    ${Pe}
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
}`});function X6(e,t){const o=new Ge(O6,G6,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new ft(new F(0,40,0),880),e.add(o),o}const H6=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],Pc=304,Y6=new Set(H6),un=Array.from({length:4},()=>({source:{value:null},area:new Bt(1e6,1e6,0,0)})),K6=Object.fromEntries(un.map((e,t)=>["roofPage"+t,e.source])),Z6={...K6,roofClock:Qe,roofArea:{value:un.map(e=>e.area)}},Q6=`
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
}`,ms=new F;function J6(e,t,o,n){const a=e.position;if(t>740||a.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(ms.set(s/6.2,r/4.15,0).unproject(e).sub(a).normalize(),ms.y>=-.025)continue;const l=(Math.min(a.y*.62,23)-a.y)/ms.y;if(l>625)continue;const c=Math.floor((a.x+ms.x*l)/Pc)+"_"+Math.floor((a.z+ms.z*l)/Pc);Y6.has(c)&&i.set(c,(i.get(c)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(n.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function Pp(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const _p=new Map,sn=new Map;async function e8(e,t,o){const n=e.controller=new AbortController;e.key=t;let a;try{let i=sn.get(t);if(!i){const c=await Ce("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([n.signal,AbortSignal.timeout(14e3)])});if(!c.ok)throw Error(c.status);if(i=await c.blob(),n.signal.aborted)return}if(a=await Sa(i,{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),n.signal.aborted)return;for(sn.delete(t),i.size<=8e5&&sn.set(t,i);sn.size>(o?3:4);)sn.delete(sn.keys().next().value);if(await mt(),n.signal.aborted)return;const r=new so(a);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*Pc,l*Pc,performance.now()*.001,0),e.source.value=r,e.controller=null,a=null}catch(i){n.signal.aborted||(sn.delete(t),_p.set(t,performance.now()+3e4),Pp(e),console.warn("Roof survey unavailable",t,i))}finally{a==null||a.close()}}function t8(e,t){const o=De();if(t>740&&Gc())return;const n=J6(e,t,o,new Set(un.map(s=>s.key))),a=performance.now();for(const s of un)s.key&&(n.includes(s.key)?s.area.w=0:s.controller||!n.length||s.area.w&&s.area.w+.26<a*.001?Pp(s):s.area.w||(s.area.w=a*.001));if(un.some(s=>s.controller))return;const i=un.find(s=>!s.key),r=n.find(s=>!un.some(l=>l.key===s)&&!(_p.get(s)>a));if(i&&r)return e8(i,r,o)}function o8(e,t,o,n,a){function i(f,h,d,u,m,p,g){const v=f-u/2,y=f+u/2,x=h-m/2,w=h+m/2,b=d-p/2,M=d+p/2;for(const A of[v,y])t([A,x,b],[A,x,M],[A,w,M],[A,w,b],g);for(const A of[x,w])t([v,A,b],[y,A,b],[y,A,M],[v,A,M],g);for(const A of[b,M])o(v,y,x,w,A,g)}o(0,e,1.43,8.15,.095,3);for(let f=0;f<60;f++)i((f+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const f of[2.41,4.92,5.23,7.77])i(e*.5,f,.16,e,.095,.096,1);for(let f=0;f<12;f++){const h=3.12+f*6.82;for(const d of[-1,1])i(h+d*.31,4.85,.539,.442,6.56,.74,4);i(h,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[f,h]of[[7.5,14.4],[67.6,26.8]])i(f,5.24,1.19,h,.22,2.03,4),i(f,5.09,1.2,h-.05,.08,2,6),i(f,5.22,2.23,h,.139,.068,1);for(const[f,h,d,u]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((d+u)/2,f+1.01,h,u-d,.059,.063,1),i((d+u)/2,f+.14,h,u-d,.046,.048,1);for(let m=d;m<u;m+=1.46)i(m,f+.52,h,.033,1.04,.045,1)}const r=1.96,s=33.57,l=-4.15,c=27.8;i(c,s-.084,l-.16,11.86,.098,.128,1),i(c,s+.77,l-.22,11.86,.075,.075,1);for(const[f,h]of[..."PALACE"].entries()){const d=a8[h],u=d.flat(),m=c+(2.5-f)*2.02+.76;i(m-.72,s+.44,l-.22,.075,1.15,.075,1);const p=([v,y],x)=>[m-r*v,s+r*y,x],g=n8[h];for(const v of[l,l-.155]){const y=n(...p(u[0],v),5);for(const x of u.slice(1))n(...p(x,v),5);for(const x of g)a.push(y+x)}for(const v of d)v.forEach((y,x)=>{const w=v[(x+1)%v.length];t(p(y,l),p(w,l),p(w,l-.155),p(y,l-.155),5)})}}const a8={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},n8={P:[0,10,11,0,1,2,2,3,4,2,4,5,5,6,7,5,7,8,9,0,11,9,11,12,10,0,2,8,9,12,8,12,13,15,10,2,15,2,5,5,8,13,5,13,14,5,14,15],A:[0,8,9,8,0,1,8,1,2,8,2,3,3,4,5,3,5,6,6,7,0,6,0,9,6,9,10,10,8,3,10,3,6],L:[4,5,0,0,1,2,0,2,3,0,3,4],C:[16,17,0,0,1,2,0,2,3,8,9,10,8,10,11,8,11,12,12,13,14,14,15,16,16,0,3,16,3,4,7,8,12,7,12,14,14,16,4,14,4,5,14,5,6,14,6,7],E:[0,1,2,0,2,3,0,3,4,4,5,6,4,6,7,8,9,10,8,10,11,8,11,0,0,4,7,0,7,8]},Pu=73,_u=962.57,i8=1044.04;function s8(){const e=[],t=[],o=[];function n(d,u,m,p){const g=_u+d;return e.push(743.07+(g-1004.25)*.06035+m,u,g-m*.06035),t.push(d,u,m,p),e.length/3-1}function a(d,u,m,p,g){const v=e.length/3;for(const y of[d,u,m,p])n(...y,g);o.push(v,v+1,v+2,v,v+2,v+3)}const i=i8-_u,r=i/Pu;function s(d,u,m,p,g,v){a([d,m,g],[d,p,g],[u,p,g],[u,m,g],v)}function l(d,u,m){a([0,d,.09],[i,d,.09],[i,d,u],[0,d,u],m)}for(let d=0;d<6;d++){const u=9.74+d*2.965,m=u-.89,p=u+.89;s(0,i,m,p,.09,0);for(let g=0;g<=Pu;g++){const v=g*r;s(v-.041,v+.041,m,p,.162,1);for(const y of[v-.041,v+.041])a([y,m,.09],[y,p,.09],[y,p,.162],[y,m,.162],1)}for(const g of[m,p])l(g,.27,2),s(0,i,g-.034,g+.034,.273,1);s(0,i,p,d===5?26.59:m+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const d of[0,i])a([d,8.15,.04],[d,26.59,.04],[d,26.59,.27],[d,8.15,.27],2);o8(i,a,s,n,o);const c=new Le;c.setIndex(o),c.setAttribute("position",new ze(e,3)),c.setAttribute("panel",new ze(t,4)),c.computeBoundingBox();const f=new O({uniforms:{daylight:q,...jn,...Si,...xe,waveTime:Qe},side:ct,vertexShader:`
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
   ${Pe}
   ${Ae}
   ${Xc}
   ${kr}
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
}`}),h=new he(c,f);return h.name="Palace · Eteläranta 10",h.layers.enable(1),h}const r8=`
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
`;function l8(){const e=[],t=[],o=[],n=[];let a=893;const i=()=>(a=a*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const c=(l+i())/16,f=(s+i())/16,h=.061+.055*i(),d=i()*6.283;for(let u=0;u<2;u++){const m=h*(1-u*.114),p=d+u*1.57,g=.106+.051*i(),v=.79+.36*i(),y=e.length/3,x=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((x+.5+.48*w)*.25,b),e.push(c,w,f),n.push(m,p,g,v);o.push(y,y+1,y+2,y+2,y+1,y+3)}}const r=new Le;return r.setAttribute("position",new ze(e,3)),r.setAttribute("blade",new ze(n,4)),r.setAttribute("uv",new ze(t,2)),r.setIndex(o),r}let Cu,Tu;function c8(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const n=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*n(),l=n()*2-1,c=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),f=5+51*n(),h=1+n()*2;t.fillStyle="rgb("+Math.round(98+n()*157)+",0,0)",t.beginPath(),t.moveTo(s-h,96),t.quadraticCurveTo(s-h+l*8,f+18,c,f),t.quadraticCurveTo(s+h+l*8,f+18,s+h,96),t.fill()}const a=new Eo(e);return a.premultiplyAlpha=!0,a}function G1(e,t){const{ground:o,grid:n}=e,i=e.compact?6:10,r=i+6;Tu??(Tu=c8());const s=new O({uniforms:{daylight:q,waveTime:Qe,turf:{value:Tu},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:ct,alphaToCoverage:!0,vertexShader:`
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
  `});Cu??(Cu=l8());const l=new Ge(Cu,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let c,f;const h=(u,m)=>y4(n,u,m),d=new ye;return u=>{const m=u.position.x-l.position.x,p=u.position.z-l.position.z;if(m<-i||m>ma+i||p<-i||p>ma+i||Math.abs(u.position.y-h(m,p))>i+3){l.visible=!1;return}const g=Math.floor(m/2),v=Math.floor(p/2);if(g!==c||v!==f){c=g,f=v;let y=0;for(let x=g-r/2;x<g+r/2;x++)for(let w=v-r/2;w<v+r/2;w++){if(x<0||w<0||x>=608||w>=608||(x-g)**2+(w-v)**2>(i/2+2)**2)continue;const b=x*2,M=w*2,A=Math.floor((b+1)*768/ma)+768*Math.floor((M+1)*768/ma);t[A>>3]&1<<(A&7)&&(d.elements[0]=h(b,M),d.elements[1]=h(b+2,M),d.elements[2]=h(b,M+2),d.elements[3]=h(b+2,M+2),d.elements[4]=(x*71+w*937)%1021/1021,d.elements[5]=(x*581+w*43)%1031/1031,d.setPosition(b,0,M),l.setMatrixAt(y++,d))}l.count=y,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}let $l=0;const X1=new Map,H1=new Map,vn=32,si=1216/vn,Lu=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function Y1(e,t,o){return[Iu(e,t,6),Iu(e,o,9)]}function Cp(e,t,o,n){$l++;const a=e.y*65536+e.x,[i,r]=n??Y1(e,t,o);i?X1.set(a,i):X1.delete(a),r?H1.set(a,r):H1.delete(a)}function Iu({x:e,y:t},o,n){if(!(o!=null&&o.length))return;const a=new Array(si*si),i=new Map,r=e*1216,s=t*1216;function l(f){var p;const h=Math.max(0,Math.floor((Math.min(f.a,f.u)-r-n)/vn)),d=Math.min(si-1,Math.floor((Math.max(f.a,f.u)-r+n)/vn)),u=Math.max(0,Math.floor((Math.min(f.b,f.v)-s-n)/vn)),m=Math.min(si-1,Math.floor((Math.max(f.b,f.v)-s+n)/vn));for(let g=u;g<=m;g++)for(let v=h;v<=d;v++)(a[p=g*si+v]??(a[p]=[])).push(f)}function c(f,h,d,u){const m=Lu(f,h);i.has(m)||i.set(m,[]);const p=Math.hypot(d-f,u-h);if(p<.1)return;const g={a:f,b:h,u:d,v:u,length:p,dx:(d-f)/p,dz:(u-h)/p};return i.get(m).push(g),g}for(let f=0;f<o.length;f+=4){const h=o[f]+1216*e,d=o[f+1]+1216*t,u=o[f+2]+1216*e,m=o[f+3]+1216*t,p=c(h,d,u,m);p&&(p.reverse=c(u,m,h,d),p.reverse.reverse=p,l(p))}for(const f of i.values())for(const h of f){let d=.59;for(const u of i.get(Lu(h.u,h.v))||[]){const m=h.dx*u.dx+h.dz*u.dz;m>d&&(d=m,h.next=u)}}return{cells:a,left:r,top:s}}const K1=Array.from({length:4},()=>new Float64Array(2));function Du(e,t,o){for(let n=0;n<24&&t>e.length&&e.next;n++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const Gf=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),Eu=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function hl(e,t,o,n){return o+t>=0?Du(e,t+o,K1[n]):Du(e.reverse,e.length-t-o,K1[n])}function f8(e,t,o,n,a){const i=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!i)return;const r=i.cells[Math.floor((t.x-i.left)/vn)+si*Math.floor((t.z-i.top)/vn)];if(!r)return;const s=t.angle*Math.PI/180,l=Math.sin(s),c=-Math.cos(s);let f=1/0,h,d;for(const w of r){const b=w.dx*l+w.dz*c;if(Math.abs(b)<.64)continue;const M=Math.min(w.length,Math.max(0,(t.x-w.a)*w.dx+(t.z-w.b)*w.dz)),A=w.a+M*w.dx,S=w.b+M*w.dz,z=(t.x-A)**2+(t.z-S)**2;if(z>(n?81:36))continue;const k=o?Math.min(n?26:5,Math.abs((A-o.x)*w.dz-(S-o.z)*w.dx)*(n?6:1.6)):0,P=z+12*(1-Math.abs(b))+k;P>=f||(f=P,h=b>0?w:w.reverse,d=b>0?M:w.length-M)}if(!h&&n&&Number.isFinite(t.speed)&&t.speed>=0&&t.speed<.6){let w;for(const b of r){const M=Math.min(b.length,Math.max(0,(t.x-b.a)*b.dx+(t.z-b.b)*b.dz)),A=b.a+M*b.dx,S=b.b+M*b.dz,z=(t.x-A)**2+(t.z-S)**2;if(z>81)continue;if(w&&Math.abs(b.dx*w.dx+b.dz*w.dz)<.98)return;w??(w=b);const k=z+(o?Math.min(26,Math.abs((A-o.x)*b.dz-(S-o.z)*b.dx)*6):0);if(k>=f)continue;f=k;const P=o==null?void 0:o.angle,_=Number.isFinite(P)?b.dx*Math.sin(P*Math.PI/180)-b.dz*Math.cos(P*Math.PI/180):b.dx*l+b.dz*c;h=_>=0?b:b.reverse,d=_>=0?M:b.length-M}}if(!h)return;const u=n?Fi/2:14,m=n?u/2:u/3,p=hl(h,d,u,0),g=hl(h,d,m,1),v=hl(h,d,-m,2),y=hl(h,d,-u,3),x=Gf(g,v);if(n){t.x=h.a+d*h.dx,t.z=h.b+d*h.dz;const w=Math.cos(x),b=Math.sin(x),M=(a==null?void 0:a.bends)??[0,0,0,0];for(let A=0;A<4;A++){const S=K1[A];M[A]=(S[0]-t.x)*w-(S[1]-t.z)*b}t.railOffsets=M}else{t.x=(g[0]+v[0])*.5,t.z=(g[1]+v[1])*.5;const w=(a==null?void 0:a.bends)??[0,0];w[0]=Eu(Gf(p,g),x),w[1]=Eu(Gf(v,y),x),t.hinges=w}return t.angle=(360-x*180/Math.PI)%360,a?(a.x=t.x,a.z=t.z,a):{x:t.x,z:t.z}}function d8(e,t,o,n){const a=e.mode==="train",i=o>=e.lastTime&&o-e.lastTime<(a?5:4),r=e.railBuffer??(e.railBuffer={x:-0,z:-0,angle:-0,bends:a?[-0,-0,-0,-0]:[-0,-0],rawX:-0,rawZ:-0,rawAngle:-0,rawSpeed:-0,stable:!1,revision:$l,platforms:n});if(e.lastTime=o,i&&r.stable&&r.revision===$l&&r.platforms===n&&t.speed===r.rawSpeed&&t.x===r.rawX&&t.z===r.rawZ&&t.angle===r.rawAngle){t.x=r.x,t.z=r.z,t.angle=r.angle,a?t.railOffsets=e.track?void 0:r.bends:t.hinges=r.bends;return}const s=r.x,l=r.z,c=e.track,f=i&&e.rail;r.rawX=t.x,r.rawZ=t.z,r.rawAngle=t.angle,r.rawSpeed=t.speed,r.revision=$l,r.platforms=n,a?(t.railOffsets=void 0,e.track=x4(t,n,i?e.track:void 0),e.track&&(r.x=t.x,r.z=t.z,e.rail=r)):t.hinges=void 0,e.track||(e.rail=f8(a?H1:X1,t,f,a,r)),r.angle=t.angle,r.stable=!!(f&&e.rail&&c===e.track&&s===r.x&&l===r.z)}function u8(e){const t=[],r=h=>459.96-(h-110)*.0476;function s(h,d,u,m,p,g,v,y=0){const x=new Oi().setFromEuler(new Un(0,.0475,y,"YXZ"));t.push([new ye().compose(new F(h,d,u),x,new F(m,p,g)),new dt(v).convertLinearToSRGB()])}const l=82.5/40;for(let h=0;h<=40;h++){const d=110.35+h*l;if(s(d,34.71,r(d)+.99,.088,1.93,.11,11318711),h===40)break;const u=d+l/2;for(const m of[-1,1])s(u,35.04,r(u)+.99,Math.hypot(l,1.18),.063,.075,11318711,m*Math.atan2(1.18,l));s(d,34.18,r(d)+1.48,.11,.14,1.27,6186345)}for(const h of[34.45,35.65])s(151.6,h,r(151.6)+.99,82.64,.092,.125,11318711);for(const h of[133,169.5]){const d=h===133?43.9:28.6;s(h,34.73,r(h)+8,d,.15,.86,6186345);for(const u of[7.6,8.4]){s(h,35.46,r(h)+u,d,.04,.045,3356995);for(let m=-d/2;m<d/2;m+=2.5)s(h+m,34.8,r(h+m)+u,.044,1.42,.043,6186345)}}for(const[h,d,u,m,p]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(h,34.84,d,u+.35,1.11,m+.34,3356995),s(h,35.67,d,u,.92,m,11318711),s(h,36.16,d,u+.09,.07,m+.09,p?3356995:14277071);for(const g of[-1,1]){for(let v=0;v<6;v++)s(h+g*u*.5,35.41+.09*v,d,.046,.048,m-.16,6186345);s(h,36.22,d+g*(m*.5-.08),u,.055,.067,6186345)}if(p){for(let g=0;g<20;g++){const v=(g+.5)*Math.PI/10,y=.82*Math.cos(v),x=.82*Math.sin(v);s(h+y,36.26,d+x,.082,.14,.08,11318711)}for(let g=-6;g<=6;g++)s(h,36.22,d+g*.12,2*Math.sqrt(.62-(g*.12)**2),.034,.058,6186345)}else s(h,36.21,d,u,.052,.044,6186345)}const c=new Do;c.setAttribute("part",new k0(new Uint8Array(c.attributes.position.count).fill(6),1));const f=new Ge(c,e,t.length);return t.forEach(([h,d],u)=>{f.setMatrixAt(u,h),f.setColorAt(u,d)}),f.layers.enable(1),f.computeBoundingSphere(),f}function rn(e,t,o,n,a){const i=new Do(t,n-o,a).translate(0,(n+o)/2,0);return i.setAttribute("part",new k0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const Tp=[Fs([rn(0,1.42,-.07,.06,.92),rn(1,1.32,.06,.21,.82)]),Fs([rn(0,2.1,-.08,.14,1.28),rn(2,1.96,.14,1.02,1.16),rn(3,2,1.02,1.09,1.19)]),Fs([rn(4,.64,-.42,.84,.56),rn(5,.78,.84,.94,.72)])],Lp={uniforms:{daylight:q,...xe},vertexShader:`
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
   ${Pe}
   ${Ae}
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
}`},h8=new O(Lp),p8=new O(Lp);function m8(){return u8(p8)}function v8(e,t){const o=new Ge(Tp[t],h8,e.length),n=new ye;for(let s=0;s<e.length;s++){const[l,c,f,h,d,u,,m]=e[s],p=Math.cos(h)*m,g=Math.sin(h)*m,v=t===2?0:d*p+u*g,y=t===2?0:u*p-d*g;n.set(p,0,-g,l,v,m,y,c,g,0,p,f,0,0,0,1),o.setMatrixAt(s,n)}o.layers.enable(1),o.computeBoundingSphere();const{center:a,radius:i}=o.boundingSphere,r=new Wc;return r.position.copy(a),o.position.copy(a).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new bo,i+780,.03),r}async function g8(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const n=await Ce("/roofs/"+e.key+".json",{signal:t.signal});if(!n.ok)throw Error(n.status);const a=await n.json();if(t.signal.aborted)return;for(let i=0;i<Tp.length;i++){const r=a.filter(([l,,c,,,,f])=>f===i&&!(e.copper&&l>175&&l<180&&c>457&&c<463));if(!r.length)continue;const s=v8(r,i);e.group.add(s),o.groups.push(s)}Ka()}catch(n){t.signal.aborted||console.warn("Roof details unavailable",n)}}function y8(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,Ka()}}const Ip=new $t,x8=new O({uniforms:{daylight:q,viewport:{value:Ip}},transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0,vertexShader:`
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
}`});function w8(e,t){if(!(t!=null&&t.length))return;const o=new qn;o.setAttribute("position",new ze([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const n=new Ya(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new Xe(n,3,0)),o.setAttribute("endPoint",new Xe(n,3,3)),o.setAttribute("gauge",new Xe(n,2,6)),o.boundingSphere=new ft(new F(608,55,608),870);const a=new he(o,x8);a.position.set(e.x*1216,0,e.y*1216),a.onBeforeRender=i=>i.getDrawingBufferSize(Ip),a.visible=!1,e.group.add(a),e.wires=a}function b8(e,t){const o=[],n=[];function a(c,f,h,d,u){for(const m of[c,f,h,c,h,d])o.push(...m),n.push(u)}function i(c,f,h,d,u){const m=(g,v,y)=>[c+g*u+y*d,f+v,h-g*d+y*u];function p(g,v,y,x,w,b,M,A=0){const S=j=>m(g+(j&1?x:-x)*.5,v+(j&2?w:-w)*.5+(j&4?A:-A)*.5,y+(j&4?b:-b)*.5),z=S(0),k=S(1),P=S(2),_=S(3),T=S(4),L=S(5),E=S(6),U=S(7);a(z,P,_,k,M),a(T,L,U,E,M),a(P,E,U,_,M),a(z,k,L,T,M),a(z,T,E,P,M),a(k,_,U,L,M)}return{pt:m,box:p}}for(const{ux:c,uz:f,stop:h}of e){if(!h)continue;const{x:d,z:u,tail:m}=h,p=t(d,u),{box:g,pt:v}=i(d,p,u,c,f);for(const y of[-1,1]){const x=y*.762;for(let w=-12;w<m;w+=4){const b=Math.min(w+4,m),M=k=>{const[P,,_]=v(x,0,k);return t(P,_)-p},A=M(w),S=M(b),z=(A+S)/2;g(x,z+.017,(w+b)/2,.083,.15,b-w,1,S-A),g(x,z+.102,(w+b)/2,.073,.035,b-w,2,S-A)}g(x,.18,2.25,.25,.19,4.14,3),g(x,.33,2.25,.165,.22,4.08,4),g(x,.85,.58,.21,1.08,.29,4),g(x,1.35,1.14,.2,.17,1.43,4),g(x,.874,2.57,.196,.24,2.26,4,-.92),g(x,.86,1.63,.153,.18,1.71,4,.86),g(x,.5,3.8,.26,.23,.49,4);for(const w of[.47,1.15,2.4,3.45,4.04])g(x,.229,w,.34,.23,.149,3),g(x+y*.176,.25,w,.034,.074,.079,2);g(x,1.105,.255,.47,.48,.29,1),g(x,1.105,.114,.52,.52,.15,3),g(x,1.1,.022,.49,.49,.044,0)}for(const y of[.55,1.67,3.84])g(0,y>2?.48:1.32,y,1.53,.174,.159,4);g(0,1.082,.524,2.3,.345,.216,4),g(0,1.107,.388,.79,.292,.061,3),g(0,1.107,.348,.68,.193,.038,5);for(const y of[-1,1])g(y*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,e5-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let c=0;c<5;c++){const f=c===0?.032:-12.54-(c-1)*15.96;s(f,10.15,18.54,.8,.68,37.05,7);for(const h of[1.05,13.54,26.03,36.4])s(f,6.95,h,.56,6.99,.64,7),s(f,4.86,h,.62,1.25,.7,3),s(f,5.46,h,.625,.102,.706,4),s(f,9.71,h,.87,.49,.94,7)}for(let c=0;c<8;c++){const f=-4.63-c*8;for(let h=0;h<6;h++){const d=3.12+h*6.04;s(f,10.28,d,.37,.28,3.66,3),s(f,10.108,d,.28,.09,3.55,10)}}for(let c=0;c<6;c++)s(-32,9.85,1.14+6.04*c,64,.31,.22,3);const l=new Le;return l.setAttribute("position",new ze(o,3)),l.setAttribute("finish",new k0(n,1)),l}function M8(e,t,o=b8(e,H)){const n=new O({uniforms:{daylight:q,grain:t,...xe},side:ct,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
uniform bool daylight;
uniform sampler2D grain;
flat varying float kind;
varying vec3 p;
    ${Pe}
    ${Ae}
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
}`}),a=new he(o,n);return a.name="Central station track ends",a.layers.enable(1),a}let vs;const Dp={value:null},Ep={value:!1};let Ru=!1;function z8(e,t,o){J0(),!(Ru||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(Ru=!0,Aa("/ravintola.jpg",!0,n=>{Dp.value=n,Ep.value=!0}))}function k8(){if(vs)return vs;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return vs=new Eo(e),vs.anisotropy=4,vs}function Xf({index:e,attributes:t,center:o,radius:n}){const a=new Le;for(const[i,{array:r,itemSize:s}]of Object.entries(t))a.setAttribute(i,new ve(r,s));return e&&a.setIndex(new ve(e,1)),a.boundingSphere=new ft(new F().fromArray(o),n),a}function Z1(e,t,o,n){e.concourse=o.map((i,r)=>{const s=r===1,l=Xf(i),c=new O({uniforms:{daylight:q,...xe,hands:Dy,minerals:H3,...jn,granitePhoto:Dp,graniteReady:Ep,signs:{value:k8()},finishes:{value:i.palette}},transparent:s,depthWrite:!s,vertexShader:`
uniform vec4 finishes[64];
attribute float surfaceId;
varying vec2 plate;varying vec4 tint;varying vec3 N,P;
void main(){vec4 pigment=finishes[int(surfaceId)];plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${Pe}
 ${kr}
${Ae}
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
gl_FragColor=vec4(airlight(eye,c),${s?".43":"1."});}`}),f=new he(l,c);return r===2&&(e.entrance=f),s||(f.layers.enable(1),Xi(f,i.boxes,r===2?z8:J0,!0)),e.group.add(f),f});const a=M8(t,e.ground.material.uniforms.grain,Xf(n.ends));e.trackEnds=a,e.group.add(a),e.concourse.push(a),iy(e,H,n.entries.map(i=>i.map(Xf)))}const S8=`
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
#endif`;function A8(){const e=[],t=[];function o(r,s,l,c,f){for(const h of[r,s,l,r,l,c])e.push(...h),t.push(f)}const n=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);n.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}n.push([2.45,1.58,1,0]);for(let r=1;r<n.length;r++){const s=(f,h,d)=>{const[u,m,p,g]=n[f];return[u+p*h,m+g*h,d]},l=r-1,c=r;o(s(l,0,6.8),s(c,0,6.8),s(c,0,19.18),s(l,0,19.18),0);for(const[f,h]of[[6.8,-1],[19.18,1]]){const d=f+h*.27;o(s(l,0,f),s(c,0,f),s(c,0,d),s(l,0,d),1),o(s(l,0,d),s(c,0,d),s(c,.47,d),s(l,.47,d),r%2===0?2:1),o(s(l,.47,d),s(c,.47,d),s(c,.47,f-h*.08),s(l,.47,f-h*.08),1)}}const a=new Le;a.setAttribute("position",new ze(e,3)),a.setAttribute("tone",new ze(t,1));const i=new he(a,new O({uniforms:{daylight:q,...xe},side:ct,vertexShader:`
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
    ${Ae}
    ${Pe}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return i.position.set(nc[0],0,nc[1]),i.rotation.y=-S0,i.layers.enable(1),i.layers.enable(2),i}const Fu=[2622.58,2941.96],P8=Math.atan2(.475,.88),_8=`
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
#endif`;function C8(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function T8(){const e=[];function a(f,h,d,u,m,p=0){const g=f.index?f.toNonIndexed():f;g.translate(h,d,u);const v=g.attributes.position.count,y=new Float32Array(v*4),x=new dt(m).convertLinearToSRGB();for(let w=0;w<v;w++)y.set([x.r,x.g,x.b,p],4*w);g.setAttribute("finish",new ve(y,4)),e.push(g)}function i(f,h,d,u,m,p=0,g=32){a(new Ei(h,f,u-d,g),0,(u+d)/2,0,m,p)}for(const[f,h,d,u]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])a(new Do(h,d,h-.08),-.04,f,.1,u);for(let f=0;f<4;f++){const h=f*Math.PI/2,d=(m,p)=>[Math.sin(h)*m-.04,p,Math.cos(h)*m+.1],u=new Sd(1.33,.11,6,40).rotateY(h);a(u,...d(6.095,39.85),13945534);for(const m of[0,Math.PI/2])a(new Do(2.36,.071,.056).rotateZ(m).rotateY(h),...d(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let f=0;f<16;f++){const h=f*Math.PI/8;for(const[d,u,m,p]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])a(new Ei(p,p,m,6),d*Math.sin(h),u+m/2,d*Math.cos(h),3425863)}for(const f of[53.53,54.04])a(new Sd(1.55,.026,5,32).rotateX(Math.PI/2),0,f,0,3425863);const r=new bo;r.position.set(Fu[0],0,Fu[1]),r.rotation.y=-P8;const s={value:0},l=new he(Fs(e),new O({uniforms:{daylight:q,...xe,lamp:s},vertexShader:`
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
    ${Ae}
    ${Pe}
void main(){
vec3 n=normalize(N), eye=cameraPosition-p;
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const c=new he(new yo(1,1),new O({uniforms:{lamp:s,daylight:q},depthWrite:!1,transparent:!0,blending:z0,vertexShader:`varying vec2 v;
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
}`}));return c.position.y=54,c.layers.enable(2),r.add(c),l.onBeforeRender=()=>{s.value=C8(Qe.value)?1:0},r.release=()=>{for(const f of r.children)f.geometry.dispose(),f.material.dispose();r.removeFromParent()},r}const Uu=1/(.883**2+.469**2),ln=10266285,Ra=13949146,gs=3621709,qu=9868431;function L8(){const e=[];function t(a,i,r,s,l,c,f,h=0,d=0,u=0){const m=new Oi().setFromEuler(new Un(0,-Math.atan2(.469,.883)-h,d,"YXZ")),p=new ye().compose(new F(-1357+(.883*a-.469*r)*Uu,i,2730+(.469*a+.883*r)*Uu),m,new F(s,l,c));e.push({mat:p,color:f,emit:u})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let a=1;a<o.length;a++){let m=function(g,v,y,x,w,b,M,A=0,S=0){t(i+(l-i)*g-Math.sin(h)*y,v,r+(c-r)*g+Math.cos(h)*y,x,w,b,M,h,A,S)};const[i,r,s]=o[a-1],[l,c,f]=o[a],h=Math.atan2(c-r,l-i),d=Math.hypot(l-i,c-r),u=Math.round(d/1.56);m(.5,11.67,.04,d,.33,.41,gs),m(.5,11.91,.16,d,.14,.21,Ra);const p=Math.atan2(f-s,d);m(.5,(s+f)/2-.32,.1,Math.hypot(d,f-s),.57,.3,ln,p),m(.5,(s+f)/2-.63,.18,Math.hypot(d,f-s),.058,.09,Ra,p,1);for(let g=0;g<u;g++){const v=g/u,y=s+(f-s)*v;m(v,(y+11.62)/2,.035,.063,y-11.62,.145,gs),g%4===0&&m(v,(y+11.7)/2,.158,.104,y-11.7,.22,ln)}if(a===1||a===4)for(const g of[.18,.55,.88])m(g,6.45,-3,.82,10.48,1.08,qu),m(g,11.18,-3,1.38,.96,2.1,gs),m(g,3.06,-3,1.09,1.12,1.37,qu),m(g,3.72,-3,.93,.27,1.16,15181359)}const n=(a,i,r,s,l,c,f=.18,h=0)=>t(10.415+a,i,-64.64+.00234*a-f,r,s,l,c,.00234,0,h);for(let a=-9;a<=9;a++)n(a*1.55,11.3,.085,16.35,.18,a%3===0?ln:gs,.088),a%3===0&&n(a*1.55,15.28,.14,8.48,.36,Ra,.24);for(const a of[6.65,10.8,15.2,19.49])n(0,a,29.88,.124,.23,ln,.12);n(0,11.38,29.94,1.15,.42,7424050,.24);for(let a=-95;a<=95;a++)n(a*.155,11.38,.129,1.12,.055,a%3?11500626:11633755,.474);n(0,10.84,29.92,.057,.086,Ra,.49,1),n(0,19.6,30.2,.23,.44,Ra,.16);for(const a of[-9.3,-3.1,3.1,9.3]){n(a,6.23,4.76,.64,1.26,gs,.72),n(a,5.92,4.54,.08,.23,Ra,1.2,1),n(a,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])n(a+i*2.25,4.48,.14,3.08,1.25,ln,.72),n(a+i*.045,4.48,.075,2.92,.122,ln,.33),n(a+i*1.12,3.34,2.19,.24,.135,ln,.33),n(a+i*1.12,4.44,2.19,.078,.135,Ra,.33),n(a+i*.17,4.4,.046,.64,.077,Ra,.44)}return e}function I8(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new Eo(e);return o.anisotropy=4,o}function D8(e=I8()){const t=L8(),o=new Do;o.setAttribute("emit",new Ot(Float32Array.from(t,i=>i.emit),1));const n=new O({uniforms:{daylight:q,signMap:{value:e},...xe},vertexShader:`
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
    ${Pe}
    ${Ae}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});n.addEventListener("dispose",()=>e.dispose());const a=new Ge(o,n,t.length);return t.forEach(({mat:i,color:r},s)=>{a.setMatrixAt(s,i),a.setColorAt(s,new dt(r).convertLinearToSRGB())}),a.computeBoundingSphere(),a.layers.enable(1),a.layers.enable(2),a}const E8=`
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
`;function R8(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new qn,o=new Ya(e,8);t.setAttribute("aperture",new Xe(o,4,0)),t.setAttribute("radiance",new Xe(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new ze([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const n=new Yt().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=n.expandByScalar(16).getBoundingSphere(new ft);const a={value:1},i=new O({uniforms:{height:a,daylight:q},transparent:!0,depthWrite:!1,blending:z0,vertexShader:`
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
}`}),r=new he(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new Bt;return r.onBeforeRender=l=>{a.value=l.getCurrentViewport(s).w},r}function F8(e){if(e.nightWindows&&(e.nightWindows.visible=!q.value),q.value||e.nightJob)return;const t=e.nightJob=new AbortController;Ce("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let n=Vh(o);if(e.key==="9327-4742"&&(n=Bh(n,0)),!n.length)return;const a=R8(n);a.visible=!q.value,e.nightWindows=a,e.group.add(a)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function U8(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function q8(e){const t=[],o=[],n=[],a=[],i=e(219.56,399.54),r=new Do,s=new Ei(.5,.5,1,12),l=.05786,c=l+Math.PI/4,f=new F,h=new F,d=new Un;let u=l;function m(y,x,w,b,M,A,S,z,k=0){const P=Math.cos(u),_=Math.sin(u),T=219.56+x*P+b*_,L=399.54+b*P-x*_;d.set(k,u,0,"YXZ");for(const E of y.index.array)f.fromBufferAttribute(y.attributes.position,E),f.set(f.x*M,f.y*A,f.z*S).applyEuler(d),h.fromBufferAttribute(y.attributes.normal,E).applyEuler(d),t.push(f.x+T,f.y+i+w,f.z+L),o.push(h.x,h.y,h.z),n.push(y.attributes.uv.getX(E),y.attributes.uv.getY(E)),a.push(z)}const p=(...y)=>m(r,...y),g=5.98-i;p(0,g-.073,0,7.92,.055,7.92,2);for(let y=0;y<4;y++){u=l+Math.PI/2*y,p(0,g-.147,3.951,8,.296,.113,0),p(0,g-.017,3.955,8,.032,.144,1),p(3.84,(g-.61)/2,3.84,.186,g+.39,.186,0),p(3.85,.106,3.85,.254,.49,.254,1),m(s,3.663,g/2-.13,3.755,.119,g+.23,.119,1);for(const x of[.26,1.58,2.77])p(3.715,x,3.76,.241,.038,.15,0);p(0,g-.23,.094,7.83,.21,.174,0);for(let x=1;x<=5;x++)p(x*.657,g-.102,1.968,.039,.096,3.91,0);p(0,g-.264,2.855,4.35,.055,.046,1)}for(let y=0;y<4;y++){u=l+y*Math.PI/2;for(const x of[-1.724,1.724])p(x,g-.182,2.855,.018,.162,.018,0);p(0,g-.296,2.855,4.35,.014,.025,0)}u=c,p(0,1.228,0,2.648,2.45,2.19,3),p(0,.026,0,2.55,.305,2.14,0),p(0,2.487,0,2.75,.102,2.28,1),p(0,2.56,0,2.77,.061,2.31,0);for(const[y,x,w,b,M]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const A=new yo,S=A.attributes.uv;for(let z=0;z<4;z++){const k=S.getY(z),P=S.getX(z);S.setXY(z,(304+P*641)/1200,1-(w+(b-w)*k)/900)}m(A,0,(y+x)/2,M,2.612,x-y,1,y===.126?4:5)}for(const y of[-1.322,1.322]){for(const x of[-1.086,1.108])p(y,1.317,x,.041,2.49,.044,1);for(let x=0;x<9;x++)p(y,1.29,-.953+x*.225,.019,2.27,.015,0)}for(const y of[-.429,.429])p(y,1.44,1.135,.045,.65,.051,0),p(y,.99,1.146,.025,.225,.039,1);for(const y of[.111,1.765,2.54])p(0,y,1.132,2.686,.032,.048,1);p(0,1.107,1.238,2.776,.046,.33,1),p(0,1.082,1.365,2.778,.028,.049,0);for(const y of[-.707,.707])p(y,2.588,1.186,1.41,.066,.094,1),p(y,2.574,1.209,1.31,.048,.077,6);for(const y of[-1.1,1.1])p(y,2.727,1.12,.041,.225,.041,1);m(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),p(0,1.141,-1.099,1.054,2.19,.047,0),p(0,1.141,-1.13,.97,2.128,.035,3);for(let y=0;y<13;y++)p(.07,1.59+y*.029,-1.156,.516,.019,.036,0);for(const y of[-1.06,0,1.06])p(1.369,2.734,y,.035,.15,.043,0);u=l,m(s,3.172,.414,3.657,.549,1.063,.549,1),m(s,3.172,.943,3.657,.561,.078,.561,0),m(s,3.172,.984,3.657,.432,.017,.432,7);const v=new Le;for(const[y,x,w]of[["position",t,3],["normal",o,3],["uv",n,2],["kind",a,1]])v.setAttribute(y,new ze(x,w));return v}function j8(e){const t={value:null},o={value:!1},n=new O({uniforms:{daylight:q,...xe,grain:e,picture:t,ready:o},vertexShader:`
attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
varying float id;varying vec3 world,n;varying vec2 st;
uniform bool daylight,ready;
uniform sampler2D picture,grain;
   ${Ae}
   ${Pe}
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
}`}),a=new he(q8(H),n);a.layers.enable(1);let i;return a.updatePhoto=()=>{i??(i=Aa("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},a.release=()=>{i==null||i.dispose(),a.geometry.dispose(),n.dispose()},a}const V8=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function B8(e={value:null}){const t=[],o=[],n=[];for(const[s,l,c,f,h]of V8){let p=function(y,x,w,b,M){const A=t.length/3;for(const[S,z,k,P=0,_=0]of[y,x,w,b])t.push(s+S*u-k*m,z,l+S*m+k*u),o.push(P,_,M,S);n.push(A,A+1,A+2,A,A+2,A+3)},g=function(y,x,w,b,M,A){p([y,w,M,0,0],[x,w,M,1,0],[x,b,M,1,1],[y,b,M,0,1],A)},v=function(y,x,w,b,M,A=1,S=.162){g(y,x,w,b,M,A);for(const z of[y,x])p([z,w,S],[z,b,S],[z,b,M],[z,w,M],A);for(const z of[w,b])p([y,z,S],[x,z,S],[x,z,M],[y,z,M],A);S>.19&&g(y,x,w,b,S,A)};const d=Math.hypot(f-l,c-s),u=(c-s)/d,m=(f-l)/d;v(0,d,1.66,19.09,.166,0,-.08);for(const[y,x,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])v(0,d,y,x,w,b);for(let y=0;y<d-.52;y+=.57)v(y,y+.15,17.92,18.82,.38,1,.313);if(h.length>1){const y=s<850?.194:d-.194;v(y-.062,y+.062,2.51,17.92,.47,5,.329);for(let x=3;x<17.5;x+=2.38)v(y-.087,y+.087,x,x+.056,.494,2,.294)}for(const y of h){const x=y/16,w=h.length===1,b=y===39||y===239;for(const[M,A]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const S=M===11.03;if(M===6.51&&w)continue;const z=b&&M===6.51?7.53:M;g(x-.65,x+.65,z,A,.192,3);for(const k of[-1,1]){const P=x+k*.705;v(P-.075,P+.075,z-.06,A+.085,.315),S&&v(P-.055,P+.055,z-.44,z-.08,.37)}if(v(x-.65,x+.65,A,A+.083,.315),v(x-.809,x+.809,z-.137,z,.391),S&&(v(x-.903,x+.903,A+.12,A+.25,.421),v(x-.969,x+.969,A+.25,A+.34,.501),b||w))for(const k of[-1,1]){const P=x+k*.99;p([P,A+.32,.42],[x,A+.89,.42],[x,A+1.02,.42],[P,A+.45,.42],1)}}if(w||b){const M=w?1.27:.723,A=w?6.97:4.99;g(x-M,x+M,2.1,A,.293,4);for(const S of[-1,1]){const z=x+S*.124;v(z-.028,z+.028,3.54,3.91,.37,8,.296);const k=x+S*(M+.15);v(k-.135,k+.135,2.17,A+.16,.48),v(k-.21,k+.21,A-.13,A+.18,.567)}if(v(x-M-.43,x+M+.43,A+.18,A+.41,.62),w){for(const S of[-1,1]){const z=x+S*1.52;v(z-.116,z+.116,2.33,6.83,2.488,2,2.256),v(z-.178,z+.178,2.2,3.012,2.55,1,2.19)}for(const S of[-1,1]){const z=x+S*1.859;p([z,7.165,2.74],[z,7.165,.24],[z,8.295,.24],[z,7.747,1.49],5)}v(x-1.83,x+1.83,6.83,7.17,2.74,5,.24),p([x-1.88,7.17,2.74],[x+1.88,7.17,2.74],[x+1.88,8.295,.24],[x-1.88,8.295,.24],5),v(x-.051,x+.051,18.9,27.34,0,1,-.101);for(let S=0;S<24;S++){const z=(k,P)=>[x+k*.143,24.93+P*2.15,0,k/24,P];p(z(S,0),z(S+1,0),z(S+1,1),z(S,1),6)}}}else g(x-.532,x+.532,3.065,3.84,.236,7),v(x-.61,x+.61,3.84,3.93,.273)}}const a=new Le;a.setIndex(n),a.setAttribute("position",new ze(t,3)),a.setAttribute("panel",new ze(o,4));const i=new O({uniforms:{grain:e,daylight:q,...Si,...xe,waveTime:Qe},side:ct,vertexShader:`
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
  ${Pe}
  ${Xc}
  ${Ae}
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
}`}),r=new he(a,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}const W8=`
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
}`,N8=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,copperRoof,grain;
${bp}
${n3}
uniform vec2 origin;
uniform bool daylight;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
${Pe}
${Ae}
${Sr}
${Q6}
${E8}
${_8}
${S8}
#ifdef WEST_OFFICES
${t5}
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



float gain=magnified*nearWall*(1.-smoothstep(4.35,5.65,metre));
if(gain>0.){
vec2 stepUV=1.7/texels;
float a=dot(textureLod(photo,st+vec2(stepUV.x,0.),0.).rgb,channel);
float b=dot(textureLod(photo,st-vec2(stepUV.x,0.),0.).rgb,channel);
float c=dot(textureLod(photo,st+vec2(0.,stepUV.y),0.).rgb,channel);
float d=dot(textureLod(photo,st-vec2(0.,stepUV.y),0.).rgb,channel);
float lo=min(min(a,b),min(c,d)),hi=max(max(a,b),max(c,d));


vec2 gradient=vec2(a-b,c-d);
vec2 tangent=vec2(-gradient.y,gradient.x)*inversesqrt(.0001+dot(gradient,gradient))/texels;
float along=dot(textureLod(photo,st+tangent,0.).rgb+
textureLod(photo,st-tangent,0.).rgb,channel)*.5;
float edge=smoothstep(.065,.19,length(gradient));
float soft=mix(luma,along,.59);
float delta=clamp(.95*(soft-.25*(a+b+c+d)),min(lo-soft,0.),max(hi-soft,0.));
albedo+=gain*edge*clamp(soft-luma+delta,-.078,.078);
}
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
}`;function rd(e){const t=new so(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function $8(e,t,o,n,a){if(!t)return;let i=0;for(const r of e){if(await mt(a?64:n&&r.small?48:125,a),!o())return;r.photo??(r.photo=rd(r.bitmap)),t.initTexture(r.photo),n==null||n(i++)}}function Q1(e,t){const o=["grill","palace","frontage","lattice"][t];if(e[o])return;const n=e.ground.material.uniforms.grain,a=[j8,s8,B8,m8][t](n);return e[o]=a,e.group.add(a),a}function Rp(e){return e==="9327-4742"?"WEST_OFFICES":e==="9329-4744"?"SUOMENLINNA":/^932[56]-474[34]$/.test(e)?"WEST_TERMINAL":""}function Ol(e,t,o,n){const a=Rp(e.key);if(e.key==="9327-4742"&&(e.copper=Aa("/roofs/kaivokatu.jpg",!1,null,8),!e.bindings))for(let i=0;i<4;i++)Q1(e,i);e.key==="9325-4744"&&(e.terminalFrame=D8(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=A8(),e.group.add(e.jetty),e.church=T8(),e.group.add(e.church));for(const i of t)i.photo??(i.photo=rd(i.bitmap));e.city=t.map(({vertices:i,indices:r,boxes:s,blob:l,small:c,normals:f,min:h,max:d,center:u,radius:m,photo:p},g)=>{const v=new Le;v.setIndex(new ve(r,1)),v.setDrawRange(0,r.length);const y=new Bc(i,5);v.setAttribute("position",new Xe(y,3,0)),v.setAttribute("uv",new Xe(y,2,3)),v.setAttribute("normal",new ve(f,4,!0)),v.boundingBox=new Yt(new F(...h),new F(...d)),v.boundingSphere=new ft(new F(...u),m);const x=new O({defines:a?{[a]:1}:{},vertexShader:W8,fragmentShader:N8,side:ct,uniforms:{daylight:q,...Vn,...xe,...Z6,roofLimit:{value:d[1]},photo:{value:p},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:n},aerial:e.ground.material.uniforms.aerial,patches:e.ground.material.uniforms.patches,pageTable:e.ground.material.uniforms.pageTable,resident:e.ground.material.uniforms.resident,horizon:{value:o},origin:{value:new $t(e.x*1216,e.y*1216)}}}),w=new he(v,x);return w.layers.enable(1),Xi(w,s,void 0,!0),w.userData.source=l,c&&(w.userData.upgrade="/city/base/"+e.key+"-"+g+".webp"),w.userData.original="/city/"+e.key+"-"+g+".webp",e.group.add(w),w})}function Fp(e){var t,o,n;U8(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),p3(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const a of e.city||[]){(n=a.userData.fetch)==null||n.abort(),a.userData.source=null,a.userData.full=null;const i=a.material.uniforms.photo.value;i.image.close(),i.dispose(),a.geometry.dispose(),a.material.dispose()}}let Hf=0;function O8(e,t,o,n,a,i,r,s){if(!e.city)return;P6(e,r,a,s),F8(e),e.grill&&Math.hypot(t-219.56,o-399.54,n)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,n)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,n)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,n)<1200),e.lattice&&(e.lattice.visible=n<590&&Math.hypot(t-152,o-463)<575),g3(e,t,o,n,a,i,r);const l=e.compact?1024:2048;for(const c of e.city){if(Hf>=2)return;const{min:f,max:h}=c.geometry.boundingBox,d=Math.hypot(Math.max(f.x-t,t-h.x,0),Math.max(f.z-o,o-h.z,0),n*.6),u=c.material.uniforms.photo,m=d<440?l:d>690?l/2:u.value.image.width;if(m<u.value.image.width&&n>720&&Math.max(f.x-t,t-h.x,f.z-o,o-h.z)<440&&Gc())continue;const p=c.userData;if(p.loading||m===u.value.image.width||!p.source)continue;p.loading=!0,Hf++;const g=m===1024&&p.upgrade?Ce(p.upgrade,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}).then(v=>(p.source&&(p.source=v,p.upgrade=null),v)):m<=1024?p.source:p.full??(p.full=Ce(p.original,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}));Promise.resolve(g).then(v=>Sa(v,{resizeWidth:m,resizeQuality:"high"})).then(async v=>{if(await mt(),!p.source){v.close();return}const y=rd(v);if(r&&v.width>=2048&&!await s3(r,y,p.fetch.signal,()=>!!p.source))return;const x=u.value;u.value=y,x.image.close(),x.dispose()}).catch(()=>{p.source=null}).finally(()=>{Hf--,p.loading=!1})}}const Yf=new ro,G8=new ye,ju=new F,X8=24;function H8(e){const t=new ro,o=new F;let n;function a(r,s){if(s){if(Yf.setFromProjectionMatrix(G8.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),n&&o.distanceToSquared(r.position)<40**2){let c=0;for(;c<6;c++){const f=Yf.planes[c],h=t.planes[c];if(f.distanceToPoint(o)-h.distanceToPoint(o)+(e+40)*f.normal.distanceTo(h.normal)>=X8)break}if(c===6)return!1}t.copy(Yf),o.copy(r.position)}const l=n!==s||s;return n=s,l}function i(r,s,l){if(!n)return!1;ju.set(r,s,l);for(let c=0;c<6;c++)if(t.planes[c].distanceToPoint(ju)<-57)return!0;return!1}return{refresh:a,outside:i}}const Vu=new ro,Y8=new ye,pl=new F,ri=6,Bu=1216/ri;function K8(e,t,o,n){const a=new Uint8Array(e.count),i=new Array(ri*ri),r=e.instanceMatrix;for(let u=0;u<e.count;u++){pl.fromArray(r.array,16*u+12);const m=Math.max(0,Math.min(ri-1,Math.floor((pl.x+608)/Bu))),p=Math.max(0,Math.min(ri-1,Math.floor((pl.z+608)/Bu))),g=a[u]=m+ri*p;(i[g]??(i[g]=new Yt)).expandByPoint(pl.add(t))}for(const u of i)u==null||u.expandByScalar(32);const s=new Uint8Array(i.length);n.instanceMatrix=o.instanceMatrix,n.instanceColor=o.instanceColor;let l=-1;n.boundingSphere=e.boundingSphere,n.onBeforeRender=e.onBeforeRender,n.visible=!1,n.count=0;let c=-1;function f(u){u.clearUpdateRanges(),u.addUpdateRange(0,n.count*u.itemSize),u.needsUpdate=!0}function h(u){return new Ot(new Float32Array(e.count*u.itemSize),u.itemSize).setUsage(Kt)}function d(u,m=!1){Vu.setFromProjectionMatrix(Y8.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));let p=l!==n.instanceMatrix.version,g=!0,v=!1;for(let x=0;x<i.length;x++){const w=i[x];if(!w)continue;const b=Vu.intersectsBox(w)&&w.distanceToPoint(u.position)<1601;b?v=!0:g=!1,s[x]!==+b&&(p=!0),s[x]=+b}if(e.visible=g,n.visible=v&&!g,!n.visible||(m&&n.instanceMatrix===o.instanceMatrix&&(n.instanceMatrix=h(r),n.instanceColor=h(e.instanceColor),p=!0),!p&&c===e.instanceColor.version))return;c=e.instanceColor.version;let y=0;for(let x=0;x<a.length;x++)s[a[x]]&&(p&&n.instanceMatrix.copyAt(y,r,x),n.instanceColor.copyAt(y++,e.instanceColor,x));n.count=y,p&&f(n.instanceMatrix),l=n.instanceMatrix.version,f(n.instanceColor)}return{partial:n,update:d}}function Z8(){const e=[],t=[],o=[],n=[],a=new F(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(d,u,m,p){e.push(d.x,d.y,d.z),t.push(u.x,u.y,u.z),o.push(m,p)}function l(d,u){let m=new F(0,0,1),p=0;for(let g=0;g<d.length;g++){const[v,y]=d[g],x=d[Math.min(d.length-1,g+1)][0].clone().sub(d[Math.max(0,g-1)][0]).normalize();m.addScaledVector(x,-m.dot(x)).normalize();const w=x.clone().cross(m);g&&(p+=v.distanceTo(d[g-1][0]));const b=e.length/3;for(let M=0;M<=u;M++){const A=2*Math.PI*M/u,S=m.clone().multiplyScalar(Math.cos(A)).addScaledVector(w,Math.sin(A)),z=d===f?[.083,.062,.015][g]??0:0,k=5*A+.48*Math.sin(2*A)+.22*g,P=.5+.5*Math.cos(k),_=y*(1+.095*Math.sin(3*A+.42*g))+z*P*P,T=S.clone();if(z){const L=z*P*Math.sin(k)*3/_;T.addScaledVector(m,-Math.sin(A)*L).addScaledVector(w,Math.cos(A)*L).addScaledVector(x,.23+.31*P).normalize()}if(s(v.clone().addScaledVector(S,_),T,-2+M/u,p*1.6),M&&g){const L=b+M,E=L-u-1;n.push(E-1,E,L,L,L-1,E-1)}}}}function c(d,u,m,p){const g=e.length/3,v=u.clone().sub(d).normalize(),y=v.clone().cross(a).normalize().applyAxisAngle(v,p);for(const x of[0,.5,1]){const w=d.clone().lerp(u,x);w.y+=.043*Math.sin(Math.PI*x);for(const b of[0,1]){const M=w.clone().addScaledVector(y,(b-.5)*m),A=M.clone().addScaledVector(v,.23).addScaledVector(y,(b-.5)*.49).normalize();s(M,A,b,x)}}for(const x of[g,g+2])n.push(x,x+1,x+2,x+1,x+3,x+2)}const f=[];for(const[d,u,m,p]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])f.push([new F(d,u,m),p]);l(f,20);for(let d=0;d<17;d++){const u=d/17,m=d*2.39996+.28*r(),p=new F(Math.cos(m),0,Math.sin(m)),g=p.clone().cross(a),v=f[4+Math.floor(u*4)][0].clone(),y=.56*Math.sqrt(1-u*u)+r()*.13,x=v.clone().addScaledVector(p,y*.32).addScaledVector(g,.14*r()-.07),w=p.clone().multiplyScalar(y).addScaledVector(g,.17*r()-.085);w.y=-.32+.98*u+.17*r(),x.y=Math.max(v.y+.055,w.y-.16);const b=x.clone().lerp(w,.58).addScaledVector(g,.11*r()-.055);b.y+=.09*r()-.045,l([[v,.023-.012*u],[x,.018-.008*u],[b,.011],[w,.004]],5);for(let A=0;A<4;A++){const S=A%2===0?1:-1,z=A<2?x:b,k=z.clone().lerp(w,.58).addScaledVector(g,S*(.13+.14*r()));k.y+=.22*r()-.054,l([[z,.009],[k,.0025]],3);const P=k.clone().addScaledVector(p,.26+.22*r()).addScaledVector(g,.14*S);P.y+=.36*r()-.09;const _=z.clone().lerp(k,.38),T=r()*Math.PI;c(_,P,.45+.26*r(),T),P.y+=.14,c(_,P,.44+.15*r(),T+1.45)}const M=w.clone().addScaledVector(p,.22);M.y+=.25,c(b,M,.48,m),c(b,M,.48,m+1.55)}const h=new Le;for(const[d,u,m]of[["position",e,3],["normal",t,3],["uv",o,2]])h.setAttribute(d,new ze(u,m));return h.setIndex(n),h.computeBoundingSphere(),h}function Q8(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const n=()=>(o=o*16807%2147483647)/2147483647;function a(r,s,l,c,f){t.strokeStyle="rgb(78,100,0)",t.lineWidth=f,t.beginPath(),t.moveTo(r,s),t.lineTo(l,c),t.stroke()}a(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,c=256+s*(89+115*n())*(.62+.38*Math.sin(r/18*Math.PI)),f=Math.max(51,l-62-95*n());a(252,l,c,f,2.4);for(let h=0;h<16;h++){const d=.14+.85*n(),u=252+(c-252)*d,m=l+(f-l)*d,p=(h%2?1:-1)*n()*1.34,g=Math.atan2(f-l,c-252)+p,v=19+25*n(),y=v*(.23+.14*n()),x=90+89*n()+37*d;t.save(),t.translate(u,m),t.rotate(g);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,y*w,v*.46,y*w,v,0),t.closePath(),t.fillStyle="rgb("+Math.round(x+w*24)+","+Math.round(128+w*85*Math.cos(g))+",255)",t.fill();t.restore()}}const i=new Eo(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const Up=new yh().load("/bough.png");Up.premultiplyAlpha=!0;const qp={value:null};let Wu=!1;function J8(){Wu||(Wu=!0,Aa("/bark.webp",!0,e=>{e.wrapS=e.wrapT=Jo,e.anisotropy=4,qp.value=e,Li.uniforms.hasBark.value=!0}))}function jp(e){const t=[],o=[],n=[];function a(s,l,c,f,h){const d=t.length/3;for(const[u,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,.32+.8*l,c),o.push(u,m,f*.86,h);n.push(d,d+1,d+2,d,d+2,d+3)}function i(s,l,c,f){const h=t.length/3,d=l.clone().sub(s).normalize(),u=d.clone().cross(new F(1,0,0)).normalize(),m=d.clone().cross(u);for(let p=0;p<5;p++){const g=p*Math.PI*.4,v=u.clone().multiplyScalar(Math.cos(g)).addScaledVector(m,Math.sin(g));for(const[w,b]of[[s,c],[l,f]])t.push(...w.clone().addScaledVector(v,b).toArray()),o.push(v.x,v.z,-1,0);const y=h+p*2,x=h+(p+1)%5*2;n.push(y,x,x+1,y,x+1,y+1)}}if(e){i(new F(0,-1.23,0),new F(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new F(.01,-.86+s*.093,.012),new F(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,c=(s+.5)/15,f=.65*Math.sqrt(4*c*(1-c));a(Math.cos(l)*f,(c-.5)*1.27,Math.sin(l)*f,.458+.123*Math.sin(s*7.23),l)}a(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,c=(s+.5)/4,f=.44*Math.sqrt(4*c*(1-c));a(Math.cos(l)*f,(c-.5)*.88,Math.sin(l)*f,.89,-1-l)}a(0,0,0,.82,-1.39)}const r=new Le;return r.setAttribute("position",new ze(t,3)),r.setAttribute("cluster",new ze(o,4)),r.setIndex(n),r.boundingSphere=new ft(new F,1.42),r}const Vp=`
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
`;let Bp;const ld={value:null},e7=nr(()=>{Bp=Z8()}),t7=nr(()=>{ld.value=Q8()}),kn=De()?53:91,Li=new O({uniforms:{daylight:q,waveTime:Qe,...xe,leaves:ld,bark:qp,hasBark:{value:!1}},side:ct,alphaToCoverage:!0,vertexShader:`
uniform bool daylight;
uniform float waveTime;
    ${Vp}
    ${Ae}
    ${Pe}
varying vec2 st;
varying vec3 tint;
varying vec3 illumination;
varying float detail;
void main(){
mat4 placement=modelMatrix*instanceMatrix;
vec3 center=placement[3].xyz;
detail=1.-smoothstep(${kn-30}.,${kn}.,distance(cameraPosition,center));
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
}`});function o7(e,t,o,n){const a=Math.min(t.count,kn<60?64:128),i=new Ge(Bp,Li,a);i.setColorAt(0,new dt),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Float32Array(a*3),s=new Float32Array(a),l=new Uint32Array(a),c=new Yt,f=new ye,h=new ro;let d=0;const u=kn+23,m=40,p=new F(1/0,0,0),g=new Uint32Array(t.count),v=new Uint32Array(a),y=[];let x=0;const w=t.instanceMatrix.array;let b,M,A;function S(_){const T=16*_;return(w[T+12]-b)**2+(w[T+13]-M)**2+(w[T+14]-A)**2}function z(_,T){return S(_)-S(T)}e.add(i);function k(_){if(!d||!_.layers.test(i.layers))return;h.setFromProjectionMatrix(f.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let T=0,L=!1;const E=kn-(Li.alphaToCoverage?1.98:9.1);for(let U=0;U<d;U++){const j=v[U],Z=j*16,G=w[Z+12]+o+608,N=w[Z+13],fe=w[Z+14]+n+608;if((G-_.position.x)**2+(N-_.position.y)**2+(fe-_.position.z)**2>E*E)continue;const Tt=s[U],vt=2*w[Z+5]+.1;c.min.set(G-Tt,N-vt,fe-Tt),c.max.set(G+Tt,N+vt,fe+Tt),h.intersectsBox(c)&&((T>=i.count||l[T]!==j)&&(l[T]=j,i.instanceMatrix.copyAt(T,t.instanceMatrix,j),i.instanceColor.setXYZ(T,r[3*U],r[3*U+1],r[3*U+2]),L=!0),T++)}i.count=T,i.visible=T>0,L&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function P(_){if(b=_.position.x-o-608,M=_.position.y,A=_.position.z-n-608,y.length=0,M<u+95&&Math.abs(b)<608+u&&Math.abs(A)<608+u){if(p.distanceToSquared(_.position)>=m*m){p.copy(_.position),x=0;for(let L=0;L<t.count;L++)S(L)<(u+m+1)**2&&(g[x++]=L)}for(let L=0;L<x;L++){const E=g[L];S(E)<u*u&&y.push(E)}y.length>a&&(y.sort(z),y.length=a)}if(d===y.length){let L=0;for(;L<y.length&&y[L]===v[L];)L++;if(L===y.length)return}const T=t.instanceColor;for(let L=0;L<d;L++){const E=v[L];T.setX(E,T.getX(E)-1)}v.set(y),d=y.length,i.visible=!1,i.count=0;for(let L=0;L<y.length;L++){const E=y[L],U=Math.floor(T.getZ(E)),j=U===4||U===12||U===15||U===17||U===18;s[L]=(j?2.5:1.65)*Math.hypot(w[E*16],w[E*16+2])+.1,r[3*L]=T.getX(E),r[3*L+1]=T.getY(E),r[3*L+2]=T.getZ(E),T.setX(E,r[3*L]+1)}T.needsUpdate=!0,d&&J8()}return{select:P,draw:k}}const _c=293,a7=jp(!0),n7=jp(!1),ja=new O({uniforms:{daylight:q,waveTime:Qe,...xe,bough:{value:Up}},alphaToCoverage:!0,vertexShader:`
attribute vec4 cluster;
uniform float waveTime;
    ${Vp}
    ${Ae}
uniform bool daylight;
varying vec4 offset;
varying vec3 tint;
varying vec3 growth;
varying float wood,coverage;
varying vec2 turn;
    ${Pe}
void main(){
vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
float keep=instanceColor.r>1.?smoothstep(${kn-30}.,${kn}.,distance(cameraPosition,center)):1.;
float rangeToTree=distance(cameraPosition,center);
float coarse=smoothstep(181.,${_c}.,rangeToTree);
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
float light=max(0.,dot(n,${L0}));
float occlusion=clamp(.86+.28*growth.y,.57,1.);
vec3 lit=tint*((.74+light*.65)*occlusion)*(.32+diffuse*1.21);
if(daylight)lit+=vec3(.047,.031,.003)*light*diffuse*occlusion;
gl_FragColor=vec4(lit,smoothstep(.04,.77,leaf.a)*coverage);
}`});function Wp(e){var t;ja.userData.checked||(ja.userData.checked=!0,!e.sceneSamples&&!((t=e.getContext().getContextAttributes())!=null&&t.antialias)&&(Li.alphaToCoverage=!1,Li.defines={CUTOUT:1},Li.needsUpdate=!0,ja.alphaToCoverage=!1,ja.transparent=!0,ja.depthWrite=!1,ja.needsUpdate=!0))}const i7=new yo(1,1).rotateX(-Math.PI/2),s7=new O({uniforms:{daylight:q,...xe,foliage:ld,waveTime:Qe},transparent:!0,depthWrite:!1,vertexShader:`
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
 ${Ae}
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
}`});function r7(e,t,o){const a=new F(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage(Kt),e.instanceColor=new Ot(new Float32Array(t.count*3),3).setUsage(Kt);let r=-1,s=-1;const l=H8(_c+1);return(c,f)=>{const h=c.position;if(l.refresh(c,f)||s!==e.instanceMatrix.version||h.distanceToSquared(a)>=1600){a.copy(h);const d=t.instanceMatrix,u=h.x-o.x,m=h.z-o.z;e.count=0;for(let p=0;p<t.count;p++){const g=p*16;(d.array[g+12]-u)**2+(d.array[g+13]-h.y)**2+(d.array[g+14]-m)**2>(_c+40+1)**2||l.outside(d.array[g+12]+o.x,d.array[g+13],d.array[g+14]+o.z)||(i[e.count]=p,e.instanceMatrix.copyAt(e.count++,d,p))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,s=e.instanceMatrix.version,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let d=0;d<e.count;d++)e.instanceColor.copyAt(d,t.instanceColor,i[d]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function l7(e,t,o,n,a,i,r){e7(),t7();const[s,l]=t.split("-").map(Number),c=(s-9327)*1216,f=(l-4742)*1216,h=new Ri,d=new dt,u=new Ge(n7,ja,o.length/5),m=new Yt;for(let z=0;z<o.length;z+=5){const k=o[z],P=o[z+1],_=o[z+2],T=o[z+3],L=o[z+4],E=(k*17+P*5)%31/31,Z=[4,12,15,17,18].includes(L)?[.119,.236,.192]:L===1||L===3||L===6?[.214,.307,.176]:[.202,.292,.179],G=a[z/5]/255,N=.69+.31*G,fe=.023*Math.sin(k*1.81+P*.45);h.position.set(k-608,H(c+k,f+P)+T*1.143,P-608),m.expandByPoint(h.position),h.scale.set(_,T,_),h.rotation.y=z,h.updateMatrix(),u.setMatrixAt(z/5,h.matrix),u.setColorAt(z/5,d.setRGB((Z[0]+.06*E+fe)*N,i[z/5]+(Z[1]+.027*E+fe*.6)*N,L+(Z[2]-.018*E-fe*.58)*(.85+.15*G)))}const p=new Ge(u.geometry,u.material,0),g=new Ge(a7,ja,u.count),v=new Ge(i7,s7,0);v.count=u.count,v.instanceMatrix=u.instanceMatrix;for(let z=0;z<o.length;z+=5){const k=c+o[z],P=f+o[z+1];v.setColorAt(z/5,d.setRGB((H(k+2,P)-H(k-2,P))*.25,(H(k,P+2)-H(k,P-2))*.25,n[z/5]??0))}v.frustumCulled=!1;const y=new bo;y.add(g,v),u.boundingSphere=m.getBoundingSphere(new ft),u.boundingSphere.radius+=32,g.boundingSphere=u.boundingSphere,g.onBeforeRender=u.onBeforeRender=Wp,r==null||r(u);const x=new Wc;x.add(y,u),m.translate(new F(c+608,0,f+608)),x.position.set(c+608,0,f+608),e.add(x);const w=X6(x,u),b=r7(g,u,x.position),M=K8(u,x.position,g,p);x.add(M.partial);let A;const S=o7(y,u,c,f);return x.update=z=>{const k=m.distanceToPoint(z.position);y.visible=k<_c+1,u.visible=k<1601,M.partial.visible=!1,u.visible&&z===A&&(!y.visible||z.userData.riding)&&M.update(z,y.visible),y.visible&&(S.draw(z),b(z,A===z||z.isGlazingCamera===!0),v.visible=k<245)},z=>{A=z,w.visible=z.position.distanceToSquared(x.position)<2150*2150,S.select(z)}}let Np=[];const ue=1216,Zi=(e,t)=>[(t/360*16384+8192-9327)*ue,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*ue],_r=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
pos=position;st=uv;
vec4 v=modelViewMatrix*vec4(position,1.);
eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*v;
}`,Cr=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${Pe}
${Ae}
#ifdef STATION
${r8}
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
}`,Xa=v5(),c7=new O({uniforms:{daylight:q,facades:{value:Xa},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+_r.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:Cr+`
uniform sampler2D facades,grain;
${bp}
${w6}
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
}`});function Nu(e,t){const o=sd(ue*8,qi,!0),n=$v(e,t),a=o.getAttribute("position");return d7(o,a,n,ue*8),{geo:o,trim:F6(o,n,qi,ue*8)}}const $p=(()=>{const e=new Uint8Array(65536);let t=317;for(let n=0;n<e.length;n++)t=t*16807%2147483647,e[n]=t>>>23;const o=new Mo(e,256,256,Gi);return o.wrapS=o.wrapT=Jo,o.generateMipmaps=!0,o.magFilter=_t,o.minFilter=Fn,o.needsUpdate=!0,{value:o}})();function Op([e,t,o,n]){return new ft(new F(e,t,o),n)}function f7(e,t,o,n,a){const i=new Bc(t,6),r=new Le;r.setAttribute("position",new Xe(i,3,0)),r.setIndex(new ve(o,1)),r.boundingSphere=Op(n),r.setAttribute("lane",new Xe(i,3,3));const s=new O({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:ct,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+_r.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:Cr+`
varying float halfWidth;
uniform sampler2D base;
uniform sampler2D grain;
 ${Q0}
 ${$0}
 ${i3}
float band(float offset, float radius, float footprint){
float w=max(.001,footprint);
return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
}
void main(){
if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${D3(e.key,!0)}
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
if(roadFilm>0. && dist<160. && (halfWidth>=2. || halfWidth<1.)){
bool road=halfWidth>=2.;
float pool=road?.16*(1.-smoothstep(.15,.74,edge))+.12*gloss:0.;
float amount=road?1.:(halfWidth< -20.?.45:.64);
damp(c,eyeVector,ripple,gloss,wear+.48*patches+.21*grit,pool,exposure,amount);
}
if(coachCount>0)c=roadResponse(c,eyeVector,ripple,gloss,exposure);
gl_FragColor=atmosphere(c);
}`}),l=new he(r,s);l.renderOrder=1,l.position.copy(e.ground.position),e.group.add(l),Xi(l,a,void 0,!0),e.street=l}function d7(e,t,o,n){let a=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),a=Math.min(a,s),i=Math.max(i,s)}e.boundingSphere=new ft(new F(n/2,(a+i)/2,n/2),Math.hypot(n,n,i-a)/2+.001)}function J1(e,t,o){const{key:n,x:a,y:i,group:r}=e;if(e.tex=o,t.marketLight){const l=new Mo(t.marketLight,1280,512,gh);l.generateMipmaps=!0,l.minFilter=Fn,l.magFilter=_t,l.needsUpdate=!0,e.marketLight=l}e.sun=new so(t.sun),e.sun.anisotropy=4,e.sun.needsUpdate=!0,o.anisotropy=4;const s=new he(B6(t.terrain),new O({defines:n==="9327-4742"?{STATION:1}:n==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+_r.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:q,grain:$p,...Z0,...ya,waveTime:Qe,...pn,...Si,...Dl,...xe,marketLight:{value:e.marketLight??null},...N5(),base:{value:q.value?e.sun:o}},fragmentShader:Cr+`
uniform sampler2D base;
uniform sampler2D grain;
 ${Q0}
 ${$0}
 ${y5}
 ${i3}
#ifdef STATION
uniform sampler2D marketLight;
#endif
varying vec3 terrainNormal;
void main(){
vec3 c=texture2D(base,st).rgb;
float soil=texture2D(grain,pos.xz/32.).r-.5;
float field=texture2D(grain,pos.xz/608.).r-.5;
float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${D3(n)}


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
   ${Iy}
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
}`}));Xi(s,t.terrain.boxes),s.position.set(a*ue,0,i*ue),s.renderOrder=.5,s.userData.high=t.terrain.high,e.ground=s,r.add(s),t.road.length&&f7(e,t.road,t.roadIndex,t.roadBounds,t.roadBoxes)}function Gl(e,t){const o=new Mo(t.horizon,608,608,Gi);return o.minFilter=o.magFilter=_t,o.needsUpdate=!0,e.shadow=o,o}function e0(e,t,o){e.updateGrove=l7(e.group,e.key,t.grove,t.streetMask,t.irradiance,t.lightCells,o)}function u7(e,t,o,n){const{key:a,x:i,y:r}=t;t.range<1600&&(Ka(),Fg());const{tracks:s,grove:l,lamps:c}=o;s&&(Np=s),o.poles&&(Lc??(Lc=o.poles));const f=t.group??(t.group=new bo);e.add(f),xp(a,i,r,c),X3(t,o.walks,o.people),Cp(t,o.rails,o.railway,o.graph),w8(t,o.wires),t.grove=l,t.posts=o.posts,l.length&&!t.updateGrove&&e0(t,o),t.ground||J1(t,o,n);const h=t.ground;if(h.material.uniforms.base.value=q.value?t.sun:n,$6(f,h,t.grid),t.updateLawn??(t.updateLawn=G1(t,o.lawn)),!o.horizon)return;const d=t.shadow??Gl(t,o);t.heights=o.heights,t.openings=o.openings,o.parts.length&&(t.city||Ol(t,o.parts,d,Xa),g8(t),o.landmarks&&(Z3(o.landmarks,h.material.uniforms.aerial),s&&!t.concourse&&Z1(t,s,o.station,o.extras))),t.buildings||t0(t,o,d)}function t0(e,t,o){var d;const{xyz:n,uv:a,styles:i,vents:r}=t,{group:s,ground:l}=e;if(!(n!=null&&n.length))return;const c=new Le;c.boundingSphere=Op(t.buildingBounds),c.setIndex(new ve(t.buildingIndex,1)),c.setAttribute("position",new ve(n,3)),c.setAttribute("uv",new ve(a,2)),c.setAttribute("style",new ve(i,2)),c.setAttribute("normal",new ve(t.normals,3,!0));const f=c7.clone();Object.assign(f.uniforms,xe),f.uniforms.daylight=q,f.uniforms.facades.value=Xa,f.uniforms.grain=$p,f.uniforms.horizon.value=o;const h=new he(c,f);if(h.position.copy(l.position),h.renderOrder=.25,s.add(h),Xi(h,t.buildingBoxes,void 0,!0),e.buildings=h,(d=t.decks)!=null&&d.length&&(e.updateDecks=k6(e,t.decks)),h.layers.enable(1),r.length){const u=new Ge(cd,Gp,r.length),m=new Ri;r.forEach(([p,g,v],y)=>{m.position.set(p,g+.75,v),m.scale.set(y%3?1.18:2.55,1.8,y%2?1.4:2.2),m.updateMatrix(),u.setMatrixAt(y,m.matrix)}),u.position.copy(h.position),s.add(u),e.roofs=u,u.layers.enable(1)}}const cd=new Do,Gp=e3({vertexColors:!0}),Xp=[];for(let e=0;e<24;e++){const t=cd.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);Xp.push(o,o*1.1,o*1.28)}cd.setAttribute("color",new ze(Xp,3));const Je=new Map,Kf=new Map,Hp=new Map,o0=[];let $u=!0,Vi,Vo=[],Cc=new Set,Zf=0;const $a={west:-23,east:17,north:-22,south:10},Xt=[$a.west*ue,$a.east*ue,$a.north*ue,$a.south*ue],Xl=new Map,Ho=C6();async function h7(){var o;if(!((o=st)!=null&&o["/skyline.bin"]))return;const e=await x3("/skyline.bin"),t=new O({uniforms:{daylight:q},vertexShader:_r,fragmentShader:Cr+`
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
}`});for(const{x:n,z:a,positions:i,indices:r}of W6(e)){const s=9327+n+"-"+(4742+a);if(Je.has(s))continue;const l=new Le;l.setAttribute("position",new ve(i,3)),l.setIndex(new ve(r,1));const c=new he(l,t);c.position.set(n*ue,0,a*ue),Vi.add(c),Xl.set(s,c)}performance.mark("hsl-skyline")}function p7(e){const t=Xl.get(e);t&&(Xl.delete(e),Vi.remove(t),t.geometry.dispose(),Xl.size||t.material.dispose())}let No;function Ou(e,t,o=!1){if(!No||e.getRenderTarget())return;const{bindings:n}=No,a=performance.now();for(let i=n.length;i>0;i--){const r=n.shift(),s=e.properties.get(r.material).currentProgram;if(s&&!s.isReady()){if(n.push(r),performance.now()-a>2)break;continue}if(o||No.linear){const l=No.staging??(No.staging=new vo(1,1));e.setRenderTarget(l);try{Su(e,t,r,l)}finally{e.setRenderTarget(null)}}else Su(e,t,r);if(performance.now()-a>2)break}}function m7(e,t,o,n,a){if(!t.parts.length&&(e.compact||e.range>1600))return;const i=n.extensions.has("KHR_parallel_shader_compile");if(!e.compact){let l=function(c){var h;const f=t.station&&e.first&&t.parts.length===8;if(!c){e.group=new bo,J1(e,t,o);const d=Gl(e,t);t.parts.length&&Ol(e,t.parts,d,Xa),t0(e,t,d)}t.station&&(c===(f?1:0)&&Z1(e,t.tracks,t.station,t.extras),c===2&&(t.graph=Y1(e,t.rails,t.railway)),c===3&&(t.people=U1(e,t.walks)),c===4&&e.marketLight&&n.initTexture(e.marketLight),c===5&&(e.updateLawn=G1(e,t.lawn)),c===6&&t.grove.length&&e0(e,t),f&&c===2&&(No=e,e.staging=Hi(n,e.quality),e.linear=!!e.staging,e.bindings=[...e.concourse,e.ground,e.city[0],e.city[1]]),(h=e.bindings)==null||h.push(e.city[c])),c===(f?2:0)&&(e.linking=!0,Yc(n,e.group,a,e.quality,Vi).then(()=>{e.linking=!1}))};if(!i||!t.horizon)return;const s=e.key==="9325-4744"?"port":t.parts.length?Rp(e.key):"fallback";e.tileProgram=s;for(const c of Je.values())if(c.tileProgram===s&&c.quality===e.quality)return;return t.parts.length?l:l(0)}function r(s){!i||!s||(n.compile(s,a,Vi),e.bindings&&s.isMesh&&e.bindings.push(s))}return s=>{var l;if(s?t.landmarks&&(s<=4&&!(e.bindings&&s===3)&&r(Q1(e,s-1)),e.bindings&&s===5&&r(Q1(e,2)),s===1&&(t.graph=Y1(e,t.rails,t.railway)),s===(e.bindings?6:2)&&(t.people=U1(e,t.walks)),s===(e.bindings?7:3)&&(e.updateLawn=G1(e,t.lawn))):(e.group=new bo,i&&t.landmarks&&t.horizon&&t.parts.length===8&&(No=e,e.bindings=[]),J1(e,t,o),n.initTexture(q.value?e.sun:o),r(e.ground),r(e.street)),t.station&&s===(e.bindings?3:5)){Z1(e,t.tracks,t.station,t.extras);for(const c of e.concourse)r(c)}e.bindings?(s===0&&(Ol(e,t.parts,Gl(e,t),Xa),n.initTexture(e.shadow)),r(e.city[s]),s===1&&Ey(t.landmarks,r),s===5&&((l=t.lamps)!=null&&l.length)&&d6(r),s===2&&(t0(e,t,e.shadow),r(e.buildings),r(e.roofs)),s===4&&t.grove.length&&(Wp(n),e0(e,t,r))):s===t.parts.length-1&&t.horizon&&(Ol(e,t.parts,e.shadow??Gl(e,t),Xa),n.initTexture(e.shadow),r(e.city[0]))}}function v7(e){var t,o,n,a,i,r;e.group.traverse(s=>{s.isInstancedMesh&&s.dispose()}),(t=e.blades)==null||t.material.dispose(),(o=e.buildings)==null||o.geometry.dispose(),(n=e.buildings)==null||n.material.dispose();for(const s of[e.ground,e.street,...e.concourse||[]])s==null||s.geometry.dispose(),s==null||s.material.dispose();(a=e.shadow)==null||a.dispose(),(i=e.sun)==null||i.dispose(),(r=e.marketLight)==null||r.dispose(),Fp(e)}function g7(e,t,o){Vi=e,e.add(Et),h7().catch(a=>console.warn("Opening skyline unavailable",a));const n=De()?2:3;Ho.begin(De()&&st&&!location.search),Ho.ready.then(a0);for(let a=0;a<n;a++){const i=new Worker(new URL("/hsl-3d/assets/tile.worker-Bfuv3w7C.js",import.meta.url),{type:"module"});o0.push(i),i.onmessage=async({data:r})=>{var c,f,h,d,u;const s=i.entry;if(r.openingProgress)return Ho.progress();if(r.openingDownloaded)return Ho.downloaded();s.grid=r.grid,Ho.release();let l;try{if(r.error)throw Error(r.error);const m=()=>Cc.has(s.key);if(!m()||(l=new so(r.bitmap),l.needsUpdate=!0,await $8(r.parts,t,m,m7(s,r,l,t,o),s.first),!m()))return;for(let p=0;s.linking&&p<24&&m();p++)await new Promise(requestAnimationFrame);await mt(125,s.first);for(let p=0;p<8&&((c=s.bindings)!=null&&c.length)&&m();p++)await new Promise(requestAnimationFrame);if(!m())return;u7(Et,s,r,l),F4(s.group),p7(s.key),Je.set(s.key,s),s.key==="9327-4742"&&performance.mark("hsl-station",{detail:r.parts.length})}catch(m){Hp.set(s.key,performance.now()+3e4),console.warn("Tile unavailable",s.key,m)}finally{if(No===s&&(No=void 0,(f=s.staging)==null||f.dispose(),s.staging=void 0,s.bindings=void 0),Je.get(s.key)!==s&&(s.group&&!s.group.parent&&v7(s),l==null||l.dispose(),(h=r.bitmap)==null||h.close(),(d=r.sun)==null||d.close(),!s.city))for(const m of r.parts||[])(u=m.photo)==null||u.dispose(),m.bitmap.close();i.grid=s.grid,s.grid=void 0,i.entry=null,a0()}}}}function a0(){for(const e of o0)if(!e.entry)for(;Vo.length;){const t=Vo.shift();if(!(Je.has(t.key)||o0.some(o=>{var n;return((n=o.entry)==null?void 0:n.key)===t.key})||Hp.get(t.key)>performance.now())&&!(t.range>1800&&K4())){if(!Ho.allow(t.key)){Vo.unshift(t);return}t.grid=w4(t.x,t.y,H,e.grid),e.entry=t,t.opening=Ho.pending,e.postMessage(t,[t.grid.buffer]),t.first=$u&&!t.compact,$u=!1;break}}}function Gu(e){var t,o,n,a,i,r,s,l,c,f,h,d;Ka(),Et.remove(e.group),e.group.traverse(u=>{u.isInstancedMesh&&u.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(n=e.buildings)==null||n.geometry.dispose(),(a=e.decks)==null||a.geometry.dispose();for(const u of e.concourse||[])u.geometry.dispose(),u.material.dispose();y8(e),Fp(e),$5(e),(i=e.shadow)==null||i.dispose(),e.key==="9327-4742"&&Z3(),(r=e.buildings)==null||r.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(s=e.marketLight)==null||s.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(c=(l=e.tex.image)==null?void 0:l.close)==null||c.call(l),(f=e.hi)==null||f.image.close(),(h=e.hi)==null||h.dispose(),xp(e.key),X3(e),Cp(e),(d=e.wires)==null||d.geometry.dispose(),Je.delete(e.key)}function y7(e,t,o){var n;for(let a=1163;a<=1167;a++)for(let i=590;i<=593;i++){const r=a+"-"+i,s=a*8-9327,l=i*8-4742,c=Kf.get(r),f=Math.hypot((s+4)*ue-e,(l+4)*ue-t);if(f<9e3+o*1.6&&!c){let w=function(A,S){if(u.aborted)return A.close();h.image&&(h.dispose(),h.image.close()),(S||M.userData.preview)&&(M.userData.preview=S?r:void 0,ku(M.geometry,M.userData.partial?Sp:qi,M.userData.preview)),h.image=A,h.needsUpdate=!0};const h=new so,d=new AbortController,{signal:u}=d,m="/region/"+r+".webp",p=h2(),{geo:g,trim:v}=p?{geo:L6(ue*8)}:Nu(s,l),y=hc("/opening/"+r+".webp"),x=y??hc(m);async function b(){const A=(x==null?void 0:x.image)??(x&&await x);if(A&&(w(A,!!y),!y||u.aborted||(await Ho.imagery,u.aborted)))return;const S=await Uh(m,u);await mt(),w(S,!1)}const M=new he(g,new O({vertexShader:_r,uniforms:{daylight:q,base:{value:h},waveTime:Qe,waveField:pn.waveField},fragmentShader:Cr+`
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
 `}));M.position.set(s*ue,0,l*ue),v&&(M.onBeforeRender=v),M.userData.partial=p,M.userData.request=d,M.renderOrder=2,Et.add(M),Kf.set(r,M),b().catch(A=>{u.aborted||console.warn("Regional photo unavailable",r,A)})}else if(c!=null&&c.userData.partial&&!h2()){const{geo:h,trim:d}=Nu(s,l);c.userData.preview&&ku(h,qi,c.userData.preview),c.geometry.dispose(),c.geometry=h,c.onBeforeRender=d,c.userData.partial=!1}else f>12e3+o*1.6&&c&&(Et.remove(c),c.userData.request.abort(),(n=c.material.uniforms.base.value.image)==null||n.close(),c.material.uniforms.base.value.dispose(),c.material.dispose(),c.geometry.dispose(),Kf.delete(r))}}function Tc(e,t){var n;const o=q3(e,t);return o&&((n=Je.get("9327-4742"))!=null&&n.concourse)?H(e,t)+o+1.4:-1/0}function Pt(e,t){var o;return H(e,t)+((o=Je.get("9327-4742"))!=null&&o.concourse?q3(e,t):0)}let Xu=0,Hu=0,Yu="9327-4742";function Io(e,t,o=!0,n=!1,a=!1){var m,p;if(o&&ay(e,t)&&((m=Je.get("9327-4742"))!=null&&m.concourse))return H(e,t)+3.94;const i=Math.floor(e/ue),r=Math.floor(t/ue);(i!==Xu||r!==Hu)&&(Xu=i,Hu=r,Yu=9327+i+"-"+(4742+r));const s=Je.get(Yu),l=e-i*ue,c=t-r*ue,f=Math.floor(c/2)*608+Math.floor(l/2),h=n?x6(s,f,l,c,a):((p=s==null?void 0:s.heights)==null?void 0:p[f])||-1/0,d=Math.max(Math.abs(e-731),Math.abs(t-437)),u=d<9?60:d<18?37:d<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(u?H(e,t)+u:-1/0,Math.abs(e-2622.58)<1.8&&Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,h)}let Lc;function Yp(e,t){return 9327+Math.floor(e/ue)+"-"+(4742+Math.floor(t/ue))}function x7(e,t){return Je.has(Yp(e,t))}function w7(e,t){const o=Yp(e,t);return Cc.has(o)&&!Je.has(o)}function Kp(){return Je.has("9327-4742")}let ml,hn,da,Ku=0,Zu=0;function Qu(e,t){const o=performance.now();if(t){if(Zu=o,da||o<Ku)return;const n=da=new AbortController;je(()=>import("./facade-close-NcvfYpGH.js"),__vite__mapDeps([14,2,4,5])).then(a=>a.closeSheet(e,n.signal)).then(a=>{a&&n.signal.aborted?(a.dispose(),a.image.close()):a&&(hn=a)}).catch(()=>{n===da&&(da=null,Ku=performance.now()+6e4)})}else if(da&&o-Zu>12e3&&(da.abort(),da=null,hn)){for(const n of Je.values())n.buildings&&(n.buildings.material.uniforms.facades.value=Xa);hn.dispose(),hn.image.close(),hn=null}}function b7(e,t,o,n,a,i,r){var d,u,m;if(n>=3900){da&&Qu(i,!1),Ho.release(),ml==null&&(ml=performance.now(),Vo.length=0,Cc.clear()),performance.now()-ml>(De()?4e3:8e3)&&Je.size&&Gu(Je.values().next().value);return}ml=void 0;const s=Y4();s||t8(a,n),n<850&&Xa.userData.upgrade(),Ly(n),n<3900&&y7(e,t,n);const l=o<.8?2450:3650,c=new ro().setFromProjectionMatrix(new ye().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));if(Vo=[],n<3900)for(let p=Math.floor(e/ue)-4;p<=Math.floor(e/ue)+4;p++)for(let g=Math.floor(t/ue)-4;g<=Math.floor(t/ue)+4;g++){if(p<$a.west||p>=$a.east||g<$a.north||g>=$a.south)continue;const v=(p+.5)*ue,y=(g+.5)*ue,x=Math.hypot(v-e,y-t);if(x>l||x>1300&&!c.intersectsSphere(new ft(new F(v,25,y),960))||!Bv(p,g))continue;const w=9327+p+"-"+(4742+g),b=p>=-4&&p<4&&g>=-3&&g<4;Vo.push({key:w,x:p,y:g,range:x,quality:o,local:b,compact:De(),url:b?"/tiles/"+w+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+p)+"/"+(4742+g)+".pbf"})}Vo.sort((p,g)=>p.range-g.range),Ho.focus((d=Vo[0])==null?void 0:d.key),Cc=new Set(Vo.map(p=>p.key));const f=!s&&(!De()||Vo.every(p=>Je.has(p.key)));let h=!1;for(const p of Je.values()){const g=Math.hypot((p.x+.5)*ue-e,(p.y+.5)*ue-t);if(g>l+950){Gu(p);continue}if((u=p.updateGrove)==null||u.call(p,a),p.updateLawn(a),s?r&&g3(p,e,t,n,a,c,i):(f&&_6(p,i,a),O8(p,e,t,n,a,c,i,f),O5(p,e,t,n,i)),p.trackEnds&&(p.trackEnds.visible=a.position.distanceToSquared(p.trackEnds.geometry.boundingSphere.center)<900*900),p.entrance){const x=a.position;p.entrance.visible=Math.hypot(x.x-140,x.y-12,x.z-396)<950}const v=H5(a.position,p,ue),y=Math.hypot(v,Math.max(0,a.position.y-35));!p.city&&p.buildings&&y<95&&n<120&&(h=!0,hn&&(p.buildings.material.uniforms.facades.value=hn)),p.updateDecks&&(y<150?p.updateDecks(a):p.decks&&(p.decks.visible=!1)),p.wires&&(p.wires.visible=io(y,340,p.wires.visible,70)),p.street&&(p.street.visible=io(y,520,p.street.visible,90)),p.roofs&&(p.roofs.visible=io(y,1050,p.roofs.visible,180)),p.local&&(g>1850&&p.hi&&(q.value||(p.ground.material.uniforms.base.value=p.tex),p.hi.image.close(),p.hi.dispose(),p.hi=null),g<(o<.8?950:1520)&&!q.value&&!p.hi&&!(p.retryNight>performance.now())&&!p.loading&&Zf<2&&(Zf++,p.loading=!0,Ce("/ground/"+p.key+".webp").then(x=>{if(!x.ok)throw Error("Ground HTTP "+x.status);return x.blob()}).then(x=>Sa(x,{imageOrientation:"flipY"})).then(async x=>{if(await mt(),Je.get(p.key)!==p||q.value){x.close();return}const w=new so(x);w.anisotropy=4,w.needsUpdate=!0,i.properties.has(p.ground.material.uniforms.base.value)&&i.initTexture(w),p.hi=w,p.ground.material.uniforms.base.value=w}).catch(x=>{p.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",p.key,x)}).finally(()=>{Zf--,p.loading=!1})))}(da||h&&!s&&!De()&&!((m=navigator.connection)!=null&&m.saveData))&&Qu(i,h),a0()}function M7(e){q.value=e,Vi.background.set(e?"#c2daea":"#314b70"),Gp.color.setScalar(e?2.45:1);for(const t of Je.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const vl=[];function Zp(e,t,o,n){vl.length=0;const a=o+9,i=Math.max(0,o-8)**2;for(const r of Je.values()){const s=r.grove,l=r.x*ue-e,c=r.y*ue-t;if(!(l>a||c>a||l+ue<-a||c+ue<-a)){if(n){const f=r.posts;for(let h=0;h<(f==null?void 0:f.length);h+=2){const d=f[h]+l,u=f[h+1]+c,m=d*d+u*u;m<(o+1)**2&&m>=i&&vl.push(d,u,.09)}}if(s)for(let f=0;f<s.length;f+=5){const h=s[f]+l,d=s[f+1]+c;Math.abs(h)<a&&Math.abs(d)<a&&vl.push(h,d,s[f+2])}}}return vl}const ys=new Map;function ef(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;ys.has(t)||(ys.set(t,null),y6(t,Zi).then(n=>ys.set(t,n)).catch(()=>ys.set(t,[])));const o=ys.get(t);if(o!=null&&o.length)return m6(e,t,o)}function z7(e){const t=e.globalAlpha;e.globalAlpha=t*.16,e.lineWidth=11,e.stroke(),e.globalAlpha=t,e.lineWidth=3.5,e.stroke()}const Ju={};function k7(e,t,o,n,a,i=!1,r,s,l){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let f=!1;e.beginPath();for(const h of o.line){const d=t(h[0],h[1],1,Ju);d.visible&&e[f?"lineTo":"moveTo"](d.x,d.y),f=d.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=n,z7(e)}e.strokeStyle=n,e.lineWidth=2,e.fillStyle="white";const c=[];for(const f of o.stops){const[h,d,u]=f,m=t(h,d,1,Ju);if(!m.visible||m.x<-160||m.x>r+160||m.y<-32||m.y>s+32)continue;e.beginPath(),e.arc(m.x,m.y,4,0,Math.PI*2),e.fill(),e.stroke();const p=a<=800&&!c.some(g=>Math.abs(g.x-m.x)<138&&Math.abs(g.y-m.y)<25);l==null||l(m.x,m.y,f,p),p&&(c.push({x:m.x,y:m.y}),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(u,m.x,m.y+17),e.fillText(u,m.x,m.y+17),e.restore())}e.restore()}function S7(e,t,o,n=Math.random){const a=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=a.get(r.mode);l||a.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(a.size>1&&a.delete(o==null?void 0:o.mode),!a.size)return;const i=r=>r[Math.floor(n()*r.length)];return i(i([...a.values()]))}function A7(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function P7(e,t,o){const n=e[t];let a="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==n.line||l.to!==n.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const c=120-(o-l.time)*3,f=l.speed*3.6;r=Math.max(r,f),a+=(i===void 0||i-l.time>5?"M":"L")+c+" "+f.toFixed(1)+"h-.1",i=l.time}return{path:a,scale:Math.max(40,Math.ceil(r/20)*20)}}function _7(){if(typeof Worker>"u")return;let e,t;const o=()=>{clearTimeout(t),e==null||e.terminate(),e=void 0};try{return e=new Worker(new URL("/hsl-3d/assets/clock.worker-CPGgeGtC.js",import.meta.url),{type:"module"}),e.onerror=o,t=setTimeout(o,15e3),e.onmessage=({data:n})=>{Th(n.hours),n.done&&o()},(n,a)=>e==null?void 0:e.postMessage([n,a])}catch{o()}}function C7(){var e,t;return((t=(e=globalThis.scheduler)==null?void 0:e.yield)==null?void 0:t.call(e))??new Promise(o=>setTimeout(o,0))}async function T7(e,t,o,n,a=C7){let i=performance.now(),r=0,s=1;const l=new Map;for(const[f,h]of e)l.set(f,{id:f,mode:h.mode,points:h.points.slice()});const c=n.bind(null,l);for(const f of t?[t,o]:[o])for(;!f.read(c,256);){const h=performance.now()-i;h<2||(r=Math.max(r,h),await a(),i=performance.now(),s++)}for(const[f,h]of l){const d=e.get(f);d?d.points=h.points:e.set(f,h)}return{slices:s,peak:Math.max(r,performance.now()-i),reports:o.count}}function L7(e,t,o){return e+Math.floor(Math.max(0,o-e)/t)*t}const Jn=[1,1,1e6,1e6,1,100,1],I7=827475528;function eh(e){const t=new DataView(e),o=new Uint8Array(e),n=8+Jn.length*4;if(o.length<n||t.getUint32(0,!0)!==I7)throw Error("Invalid replay header");let a=n+t.getUint32(4,!0);const{services:i,count:r,metadata:s}=JSON.parse(new TextDecoder().decode(o.subarray(n,a))),l=new Uint32Array(Jn.length),c=new Uint32Array(Jn.length);for(let m=0;m<Jn.length;m++){l[m]=a;const p=t.getUint32(8+m*4,!0);if(a+=p,p<r||a>o.length)throw Error("Truncated replay column");c[m]=a}if(a!==o.length||!Number.isSafeInteger(r)||r<0)throw Error("Invalid replay size");const f=i.length,h=new Float64Array(f*Jn.length);function d(m,p){let g=l[m];const v=c[m];if(g>=v)throw Error("Missing replay value");let y=o[g++];if(y>=128){y&=127;let w=7,b;do{if(g>=v||w>28)throw Error("Invalid replay delta");b=o[g++],y|=(b&127)<<w,w+=7}while(b&128)}if(y===1){if(g+8>v)throw Error("Truncated replay literal");return l[m]=g+8,t.getFloat64(g,!0)}return l[m]=g,y?(y-=2,(h[m*f+p]+=y>>>1^-(y&1))/Jn[m]):null}let u=0;return{metadata:s,count:r,read(m,p=r){const g=Math.min(r,u+p);for(;u<g;u++){const v=d(0,0),y=d(1,0),x=i[y];if(!x)throw Error("Invalid replay service");m(v,x[0],x[1],x[2],x[3],d(2,y),d(3,y),d(4,y),d(5,y),d(6,y))}if(u<r)return!1;if(l.some((v,y)=>v!==c[y]))throw Error("Unused replay bytes");return!0}}}function D7(e,t,o,n){return e.mode!=="ferry"&&(e.x-t)**2+(e.z-o)**2>1500**2&&Ui(n,e.x,e.z,2,300)}const th=e=>Math.max(3600,e*2.7)+e;function E7(){const e=[],t=[];let o,n=-1/0,a,i,r,s,l,c;return{poses:t,begin(f,h,d,u,m,p=!1,g=0){const v=r-th(m)-180;return m&&f===o&&f.size===i&&(!p||g===a)&&h>=n&&h-n<(p?.2:.5)&&(p?v>=0&&(d-s)**2+(u-l)**2<=v**2:d===s&&u===l&&m===c)?e:(o=m?f:null,a=g,i=f.size,r=th(m)+300,s=d,l=u,c=m,t.length=e.length=0,n=h,null)},add(f,h){c&&(h.mode==="ferry"||(h.x-s)**2+(h.z-l)**2<=r*r)&&(e.push(f),t.push(h))}}}const za=new Map,xa=new Map;let n0=0,Qp=-1/0,Jp=-1/0,Yo,Bo,ua;const tf=["bus","tram","train","metro","ferry"];function Hl(e,t,o,n,a,i,r,s,l,c,f,h,d,u,m){var x;if(!tf.includes(o)||!a||a==="000"||!r||!s)return;const[p,g]=Zi(r,s);if(p<Xt[0]||p>Xt[1]||g<Xt[2]||g>Xt[3])return;let v=e.get(n);if(v||(v={mode:o,id:n,points:[],pose:{id:n,mode:o,line:a,to:i,x:p,z:g,time:t,angle:-0,speed:c,delay:f,bend:-0,hinges:void 0,railOffsets:void 0},from:null,until:null,dx:-0,dz:-0,turn:-0,duration:-0},e.set(n,v)),((x=v.points.at(-1))==null?void 0:x.time)>=t)return;const y={line:a,to:i,x:p,z:g,time:t,angle:l||0,speed:c,delay:f,nextStop:h};return e===za&&(y.routeId=m,y.doors=d,y.acceleration=u),v.points.push(y),e===za&&v.points.length>45&&v.points.shift(),!0}let gn,bi,Va,R7=0;function _w(e,t,o){const n=gn={id:e.id,mode:e.mode,line:t,token:++R7};return bi=o,Va==null||Va.postMessage(n),()=>{n===gn&&(gn=bi=null,Va==null||Va.postMessage(null))}}function F7(){var r;if(globalThis.__HSL_REPLAY__||new URLSearchParams((r=globalThis.location)==null?void 0:r.search).has("recording"))return;let e,t,o,n=0;function a(){o=null,clearTimeout(t),e==null||e.terminate(),e=Va=void 0,bi==null||bi({status:"offline"})}function i(){if(clearTimeout(t),e||document.hidden)return;const s=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-C0XEEtB8.js",import.meta.url),{type:"module"});Va=s,gn&&s.postMessage(gn),s.onerror=()=>{e===s&&(a(),t=setTimeout(i,15e3))},s.onmessage=({data:l})=>{if(e!==s)return;if(!Array.isArray(l)){gn&&l.token===gn.token&&bi(l);return}const c=Date.now()/1e3;let f=!1;for(const h of l)Hl(za,...h)&&Math.abs(c-h[0])<30&&(f=!0);if(f&&(n0||g6(),n0++,Qp=performance.now(),Jp=c),c>n){for(const[h,d]of za)c-d.points.at(-1).time>120&&za.delete(h);n=c+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(o??(o=Date.now()),clearTimeout(t),t=setTimeout(a,2e4)):(e&&o!=null&&Date.now()-o>=2e4&&a(),o=null,i())}),window.addEventListener("pagehide",a),window.addEventListener("pageshow",i),i()}function U7(){return xa.size>0||za.size>2}async function q7(e=!1,t=null){var r;let o=null;function n(){o??(o=performance.now())}function a(){document.hidden||o===null||(ua!=null&&(ua+=performance.now()-Math.max(ua,o)),o=null)}bh(n,a),!e&&!t&&F7();const i=_7();if(!e&&((r=st)!=null&&r["/replay-start.pack"])){const s=async g=>{const v=await Ce(g);if(!v.ok)throw Error(g+" HTTP "+v.status);return v.arrayBuffer()},l="/replay-start.pack",c=hc(l)??s(l),f=s("/replay.pack").then(g=>({bytes:g}),g=>({error:g})),h=eh(await c??await s(l)),d=h.metadata;Th(d.hours);const u=Hl.bind(null,xa);i==null||i(d.start,d.end),t||(h.read(u),Yo=d.start,Bo=d.cutoff,ua=performance.now());const m=await f;if(m.error)throw m.error;const p=await T7(xa,t?h:null,eh(m.bytes),Hl);if(performance.mark("hsl-replay-ready",{detail:p}),!t){const g=1e3*(Bo-Yo-5);ua=L7(ua,g,o??performance.now()),Bo=d.end;return}Bo=d.end}else{const s=await(await Ce(e?"/crossing.json":"/replay.json")).json();s.forEach(l=>Hl(xa,...l)),Yo=s[Math.floor(s.length*.005)][0],Bo=s.at(-1)[0],i==null||i(Yo,Bo)}if(t){const s=xa.get(t).points,l=t==="90-1020"?1797190573:t==="6-1082"?1797190558:Ks;Yo=s.find(c=>c.time>=l).time,Bo=s.at(-1).time}ua=performance.now()}const gl=[],xs=E7(),Ks=1797190533;function Cw(){return{streams:xa,from:Yo+4,until:Bo-1}}function em(){var e,t;return Bo>=Ks+35&&Yo<=Ks&&((t=(e=xa.get("40-422"))==null?void 0:e.points.at(-1))==null?void 0:t.time)>=Ks+35}function j7(e){if(em())return ua=e-(Ks-Yo)*1e3,"40-422"}function V7(e,t,o,n=0,a=!1,i,r){const s=Date.now()/1e3,l=e-Qp<12e3&&za.size>2&&Math.abs(s-Jp)<12,c=r??l,f=c?s-3:Yo+4+(e-ua)/1e3%(Bo-Yo-5),h=c?za:xa,d=xs.begin(h,f,t,o,n,a,c?n0:0);let u=0;for(const m of d||h.values()){if(d&&i&&D7(m.pose,t,o,i))continue;const p=C5(m,f,c);if(p){if(c){const g=m.points[m.cursor],v=f>=g.time&&f-g.time<4;p.doors=v?g.doors:null,p.acceleration=v?g.acceleration:null}if(m.mode==="ferry"){const g=m.points,v=m.cursor;c&&(m.sailing=Jv(p,m.sailing,g[v],f,g.at(-1))),p.bend=eg(p,g,v)}(m.mode==="tram"||m.mode==="train")&&d8(m,p,f,Np),d?xs.poses[u++]=p:(gl[u++]=p,n&&xs.add(m,p))}}return d?xs.poses.length=u:gl.length=u,{online:c,connected:l,time:f,vehicles:gl,local:n?xs.poses:gl}}function go(e,t){return(t?za:xa).get(e)}const C=e=>document.querySelector(e),ea={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},xr={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},tm=[Nx,i6,n6,s6,t6];for(const[e,t]of Object.entries({search:e6,plus:Zx,minus:Xx,home:Ox,close:r6,help:$x,region:Gx,left:Qx,right:Jx}))C("#"+e).append(Pr(t));const qe=new xh,W=new Vc(45,1,1,9e4);qe.background=new dt("#314b70");u6(Et);const B7=dg(qe);ex(Et);const W7=Ay(qe,!0);function N7(e,t){var n;const o=W7(e,t);(n=window.requestIdleCallback)==null||n.call(window,a=>{if(!document.hidden&&(!Gt()||a.timeRemaining()>8)&&!me&&!Q&&ge.extensions.has("KHR_parallel_shader_compile"))for(const i of o)hm(i,Hi(ge,Jt),!0)})}const om=Dg(qe,up,ge,W),am=hg(qe);g7(qe,ge,W);const $7=Xv(),O7=w5(qe);let G7,Nt;const X7=Bg(qe),Es=C("#lighting");let i0;function nm(e){i0&&(i0.visible=e),M7(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",Es.replaceChildren(Pr(e?Hx:a6),t),Es.title=e?"Switch to night":"Switch to daylight",Es.setAttribute("aria-label",Es.title)}let im=!1;try{im=localStorage.getItem("hsl3d-light")==="day"}catch{}const He=new URLSearchParams(location.search);let ke;He.has("perf")&&je(async()=>{const{frameMonitor:e}=await import("./frame-monitor-CDt63JGC.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{ke=e(ge)});const s0=He.get("flyover"),r0=He.get("crossing"),l0=He.get("harbor"),sm=l0==="day"||l0==="night",c0=He.get("district"),rm=c0==="night"||c0==="day",f0=sm?l0:rm?c0:He.get("esplanadi"),lm=f0==="night"||f0==="day",Ic=lm?f0:He.get("station"),Pa=r0==="day"||r0==="night",yn=Pa?null:He.get("ride"),ta=yn==="ferry"?"60-4":yn==="bus"?"6-1082":yn==="tram"?He.get("line")==="12"?"40-633":"40-422":yn==="train"?"90-1020":null,fd=!!ta&&yn!=="train"&&yn!=="ferry",cm=yn==="train"?He.get("view"):null,d0=He.get("view"),u0=(!!ta||Pa)&&["passenger","operator","seat"].includes(d0),H7=d0==="operator"||fd&&d0==="seat";let uo=!1;const Y7=u0||cm==="window"||fd&&He.get("view")==="driver";let Be=!1;const wr=fd&&He.get("view")==="front";let St=!1,Qf,Jf;function K7(e,t){if(Qf)return Qf(e,t);!e||Jf||e.mode!=="bus"&&e.mode!=="tram"||(Jf=je(()=>import("./vehicle-radio-CPy_jWmo.js"),__vite__mapDeps([15,4,2,5])).then(o=>{Qf=o.cabSignal}).catch(()=>setTimeout(()=>{Jf=null},3e4)))}const fm=2.99;let Yl=Pa||!!ta;const of=!Yl&&(s0==="day"||s0==="night");nm(ta?He.get("light")!=="night":Pa?r0==="day":of?s0==="day":Ic==="night"?!1:Ic==="day"||He.has("sunset")||im);Es.onclick=()=>{const e=!document.body.classList.contains("day");nm(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};q7(Pa,ta).catch(console.error);const Ue=C("#overlay"),_e=Ue.getContext("2d"),In=De(),ws=new ro,Z7=new ye,Kl=Tv(In,window.__hslTicks);delete window.__hslTicks;const Dc=Iv(In),Co=()=>Dc.wake(performance.now()),Ja=z4(qe,W,Zi,Co);for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,Co,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&Co()},{passive:!0});const Q7=Lv();let Jt=Kl.ceiling,le,ee,Fa,D,se,re,J,V,B,nt="",Me,me=!1,Se=[],ha=[],oe=!1,li=0,Zl=-1,Ne;const $o=3900;let Q=!1,ei,Ql,h0=!1;const p0=()=>Q||D>2700||se>=$o,dm=()=>!document.hidden&&!me&&Ye===null&&D>1e3&&!Gt()&&Dc.rate(performance.now(),!1,D)<=12;function um(){h0||(h0=!0,je(()=>import("./overview-BGA4eOVN.js"),__vite__mapDeps([16,4,2,5,17])).then(e=>e.loadOverview(C("#atlas"),p0,dm)).then(e=>{Ql=e}).catch(e=>{console.warn("Regional map unavailable",e)}))}let Jl=!1,m0=!1,Ec=!1;function hm(e,t,o=!1){const n=e.material,a=ge.getRenderTarget();try{t&&ge.setRenderTarget(t),ge.compileAsync(e,W,qe).then(()=>{var i;ge.properties.has(n)&&((i=ge.properties.get(n).currentProgram)==null||i.getUniforms())}).catch(()=>{})}finally{t&&ge.setRenderTarget(a),o&&(t==null||t.dispose())}}function J7(){if(Ec=!0,!ge.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=M5();e.set(o.material,o);function n(s){const l=s.material;if(s.isMesh&&!s.children.length&&(l!=null&&l.isMaterial)&&!ge.properties.has(l)){if(l.isShaderMaterial){const c=l.vertexShader+l.fragmentShader+JSON.stringify(l.defines)+!!s.isInstancedMesh+!!s.instanceColor+l.side;if(t.has(c))return;t.add(c)}e.set(l,s)}}const a=s=>{var l;return s.isInstancedMesh||((l=s.geometry)==null?void 0:l.isInstancedBufferGeometry)};for(const s of qe.children)a(s)&&n(s);qe.traverse(s=>{(s.parent!==qe||!a(s))&&n(s)});const i=Hi(ge,Jt);function r(s){if(document.hidden||Gt()||Q||Ye!==null||me){i==null||i.dispose(),Ec=!1;return}if(s.timeRemaining()>2){const[l,c]=e.entries().next().value;e.delete(l),(c===o||c.parent&&qe.getObjectById(c.id)===c)&&c.material===l&&!ge.properties.has(l)&&hm(c,i)}e.size?requestIdleCallback(r):i==null||i.dispose()}e.size&&requestIdleCallback(r)}function ew(e){var t;if(!(document.hidden||Gt()||Ye!==null||me)&&!(In&&!Kp()&&performance.now()<9500)){if(D>=540&&D<1600&&(In||h6(e),Ec||J7(),ho.warmCabins()),!Jl&&D>=540&&D<1600){if(Jl=ax(ge,qe,W,V,B,D),Jl&&Lc&&Math.hypot(V-195,B-413)<850){const o=am(V,B,D,Lc,!0);_3(ge,qe,W,o)}return}!m0&&!h0&&D>(wa?1800:1e3)&&!((t=navigator.connection)!=null&&t.saveData)&&(m0=!0,um())}}function Rc(e=D){const t=Ke((e-2300)/($o-2300),0,1);return re+(Math.PI/2-1e-6-re)*t*t*(3-2*t)}function Tr(e){if(e.mode==="metro"){lt(!1),se=720,re=1.5707;return}const t=no(e.mode)[0]*ee/(.69*le);se=Math.max(e.mode==="bus"?53:125,t),re=.64,J=-2.24-e.angle*Math.PI/180}const Ke=(e,t,o)=>Math.min(o,Math.max(e,t));let Sn=!1,pt;function en(){Ja.dismiss(),pt==null||pt.dispose(),pt=null}let jt=null,Ko=0;function pm(){Sn=!1,jt=null,V=185,B=515,se=D=1370,re=.55,J=-2.38,me=!1}pm();const ci=C("#flyover");let Ye=null,Bi=null;function Fc(e){e&&en(),e&&(jt=null),Ye=e?Bi??0:null,ci.setAttribute("aria-pressed",String(e)),ci.title=e?"Pause flyover":"Fly over Helsinki",ci.setAttribute("aria-label",ci.title);const t=document.createElement("span");t.textContent=e?"Pause":Bi!==null?"Resume":"Flyover",ci.replaceChildren(Pr(e?Yx:Kx),t)}Fc(of);ci.onclick=()=>{if(lt(!1),Ye!==null){Bi=Ye,Fc(!1);return}zo(""),C("#finder").hidden=C("#source").hidden=!0,Fc(!0),Ha=-1/0};function Dn(){Ye===null&&Bi===null||(Bi=null,Fc(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,n;t.type!=="keydown"&&((n=(o=t.target).closest)!=null&&n.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||(df(),Dn())},{capture:!0,passive:!0});const yl=C("#viewport");let En=0,Rn=0;function af(){const e=window.visualViewport;En=(e==null?void 0:e.offsetLeft)||0,Rn=(e==null?void 0:e.offsetTop)||0,yl.style.left=En+"px",yl.style.top=Rn+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===le&&o===ee||(le=t,ee=o,yl.style.width=le+"px",yl.style.height=ee+"px",mm())}function mm(){Fa=Math.min(devicePixelRatio,1.6),ge.setPixelRatio(Jt*Math.min(Fa,Math.sqrt((In?135e4:195e4)/(le*ee)))),ge.setSize(le,ee),!(Ue.width===Math.floor(le*Fa)&&Ue.height===Math.floor(ee*Fa))&&(Ue.width=le*Fa,Ue.height=ee*Fa,Ue.style.width=le+"px",Ue.style.height=ee+"px",_e.setTransform(Fa,0,0,Fa,0,0),W.clearViewOffset(),W.aspect=le/ee,W.updateProjectionMatrix())}af();for(const e of["resize","pageshow","focus"])window.addEventListener(e,af);var hh;for(const e of["resize","scroll"])(hh=window.visualViewport)==null||hh.addEventListener(e,af);const vm=()=>innerWidth<600?.225:.41;let ce=!1,Ze=!1,Zs=0,br=0,Uc=1;const bs=new Un(0,0,0,"YXZ");function gm(){Zs=br=0,Uc=1}function nf(e,t){Zs+=e,br=Ke(br+t,-1.18,1.18)}let ao,e1;function tw(e){if(ao)return ao.refresh();!e||e1||(e1=je(async()=>{const{installExit:t}=await import("./ride-exit-BHC_UKHz.js");return{installExit:t}},__vite__mapDeps([18,19,20,21,4,2,5,22])).then(({installExit:t})=>{ao=t(()=>{const o=Ze&&Se.find(a=>a.id===Me);return{v:(Be||(o==null?void 0:o.mode)==="ferry"||St&&(o==null?void 0:o.mode)==="train")&&o,vehicles:Se,time:eo,rows:Qt,online:oe,history:go,board:ka,frame:ge.info.render.frame}},no,ef,(o,n)=>{const a=Pt(o,n)+1.7;return Yi(o,n,Ji,a,Pt)<=a},_n,o=>{Vt("alight"),lt(!0,!0),Qi=o.id,V=o.x,B=o.z,J=o.yaw,o.onward&&(nt&&nt!=="tram"&&zo(""),er=o.onward,J=0,oa=-.24),Co()}),ao.refresh()}).catch(t=>{e1=null,console.warn("Stop exit unavailable",t)}))}let dd=!1;function ym(e){dd=e;const t=C("#info"),o=C("#vehicle-details");t.classList.toggle("vehicle-strip",e),t.scrollTop=0,o.setAttribute("aria-expanded",String(!e)),o.setAttribute("aria-label",e?"Show vehicle details":"Hide vehicle details"),e?C("#seat").textContent="Ride":Be||(C("#seat").textContent="Seat")}C("#vehicle-details").onclick=()=>ym(!dd);function sf(e,t=!1,o=!1,n=!1,a=!1){var f;gm(),C("#north").title=e?"Centre ride view":"Face north",C("#follow").title=e?"Unlock camera · Esc to leave ride":"";const i=Be;Be=e&&o&&n;const r=(f=Se.find(h=>h.id===Me))==null?void 0:f.mode;C("#info").classList.toggle("rail",r==="train"),e&&(!ce||Be&&!i)&&(Vt("ride"),Be&&Vt("board"),Vt(r)),uo=Be&&a;const s=Be||r==="train"&&e&&o;document.body.classList.toggle("seated",s),C("#seat-selector").hidden=!s,C("#passenger").setAttribute("aria-pressed",String(Be&&!uo)),C("#operator").setAttribute("aria-pressed",String(uo)),C("#operator").textContent=r==="ferry"?"Captain":"Driver",C("#seat").setAttribute("aria-pressed",String(Be)),C("#seat").textContent=Be?"Orbit":"Seat",C("#seat").title=Be?"Return to orbit":"Take a passenger seat",C("#line").dataset.id="",St=e&&o,Ze=e&&t,tw(s||Ze&&r==="ferry");const l=Ze&&!St;r==="train"&&!Be&&(C("#seat").title="Ride in the passenger compartment");const c=r==="ferry";C("#cab").setAttribute("aria-pressed",String(St&&!Be)),C("#cab").textContent=St&&!Be?"Orbit":r==="train"?"Window":"Cab",C("#cab").title=St&&!Be?"Return to orbit":r==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",C("#alongside").setAttribute("aria-pressed",String(l)),C("#alongside").textContent=l?"Orbit":r==="train"?"Roof":c?"Deck":wr?"Front":"Side",C("#alongside").title=l?"Return to orbit":r==="train"?"Follow the overhead wire from the train roof":c?"Look forward from the upper deck":wr?"Track the cab from ahead":"Travel alongside at street level",e&&lt(!1),ce!==e&&Dt.clear(),wa&&(e!==ce||!e)&&ym(!e&&!!Me),ce!==e&&(wa||C("#info").classList.contains("hop-ride"))&&(e||C("#info").classList.remove("hop-ride"),C("#info").classList.toggle("ride-pocket",e),C("#close").title=e?"Hide controls and stay aboard":"Close",C("#close").setAttribute("aria-label",C("#close").title)),ce=e,W.userData.riding=e,document.body.classList.toggle("chasing",e),C("#chase").setAttribute("aria-pressed",String(e&&!Ze)),C("#chase").textContent=e&&!Ze?"Orbit":"Chase"}C("#chase").onclick=()=>Bn(!1);C("#alongside").onclick=()=>Bn(!0);C("#cab").onclick=()=>Bn(!0,!0);C("#seat").onclick=()=>Bn(!0,!0,!0,uo);function xm(e){(!Be||uo!==e)&&Bn(!0,!0,!0,e)}C("#passenger").onclick=()=>xm(!1);C("#operator").onclick=()=>xm(!0);function Bn(e,t=!1,o=!1,n=!1){const a=Se.find(i=>i.id===Me);if(!(!a||a.mode==="metro")){if(me=!0,sf(!ce||e!==Ze||t!==St||Be!==o||uo!==n,e,t,o,n),!ce){Tr(a);return}if(Ze){if(a.mode==="train"){se=6.2,re=1.04;return}if(a.mode==="ferry"){se=8.35,re=.9,J=-a.angle*Math.PI/180+Math.PI;return}if(wr||St){se=no(a.mode)[0]/2+(St?le<ee?2.16:1.55:le/ee<.8?11:6.4),re=Math.asin(2.05/se),J=-a.angle*Math.PI/180-fm;return}se=a.mode==="bus"?14.9:25.5,re=Math.asin(2.73/se),J=-a.angle*Math.PI/180-2.13;return}se=no(a.mode)[0]*.5+(a.mode==="bus"?15:22),a.mode==="train"&&(se-=24),re=a.mode==="train"?.215:.19,a.mode==="ferry"&&(se=innerWidth<600?63:48,re=.255),J=-a.angle*Math.PI/180+(a.mode==="ferry"?vm():.095)}}const Qs=[];let Oa=0,Js=0,be,oh,ec,Ii,ot;function Ht(e){en(),df(),Oa=0,Js++,be==null||be.clear(),e&&(jt=null),ot&&(li=0),Me=e,ec=e?go(e,oe):null,Ii=ot=null,sf(!1),me=!1,C("#info").hidden=!0,Zl=-1}function zo(e){nt=e,Ht(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const t1=Object.create(null);function ti(e,t){const o=C(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...tf].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(Pr(tm[e-1])),o.style.setProperty("--color",ea[t]);let n=document.createElement("span");n.textContent=xr[t],o.append(n),o.title=xr[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>zo(nt===t?"":t),C("nav").append(o)}zo("");C("#region").onclick=()=>{lt(!1),jt=null,Ht(null),J=0,re=1.5707,V=-2800,B=-7800,se=D=3e4};C("#home").onclick=()=>{lt(!1),pm(),zo("")};function wm(e,t){ce?nf(e,t):Ie?lf(e,-t):(J+=e,t&&(re=nd(re,-t)))}function bm(e){wm(-e*Math.PI/12,0)}C("#left").onclick=()=>bm(-1);C("#right").onclick=()=>bm(1);C("#north").onclick=()=>ce?gm():Ie?lf(-J,0):J=0;C("#tilt").onclick=()=>{lt(!1),ce&&(sf(!1),me=!1),Q?(se=1800,re=.76):re=re>1.5?.76:1.5707};C("#ride-open").onclick=()=>{var t;const e=C("#info");e.classList.contains("ride-mini")&&((t=C("#ride-fold"))==null||t.click()),e.classList.remove("ride-pocket"),e.scrollTop=0};C("#ride-leave").onclick=()=>Ht(null);C("#close").onclick=()=>{if(!ce||!wa&&!C("#info").classList.contains("hop-ride"))return Ht(null);C("#info").classList.add("ride-pocket");const e=C("#ride-stops");e&&(e.open=!1)};C("#follow").onclick=()=>{if(ce){sf(!1),me=!1;return}if(me=!me,me){const e=Se.find(t=>t.id===Me);e&&Tr(e)}};function Wi(e){if(ie){Ni=Ke(Ni*e,.45,1.3);return}if(ce){Uc=Ke(Uc*e,.45,1.25);return}if(jh(performance.now()),Ie){const t=Pt(ne.x,ne.z);ne.y=t+(ne.y-t)*e;return}se=Ke(se*e,5.5,32e3)}C("#plus").onclick=()=>Wi(.7);C("#minus").onclick=()=>Wi(1.43);const rf=/Mac/.test(navigator.platform);let ud=ad(rf);const Dt=px();let oi,Ie=!1,ie=!1,oa=0,Ni=1;const ne=new F;let hd=1,Mm=45;const Ua={x:0,z:0},Ms={x:0,y:0,z:0};let we,It,de,Qi,er;function ow(e,t){de.stick(e,t,tr)}const tc={x:0,y:0,z:0},So={player:!0,px:0,pz:0,vx:0,vz:0};let o1=-1/0;function aw(e,t){return id(tc,e,Pt(e,t)+2,t,Ji)}function zm(e){if(de||!ie||Me||$!=null&&$.active||!C("#finder").hidden||!C("#source").hidden)return[];const t=we.boardingOptions(Se,eo,V,B,Qt,no,ef,nt);return e&&we.guidingPast(t,oe,nt)&&(t.length=0),!t.length&&e&&(tc.x=V,tc.z=B,tc.y=Pt(V,B)+1.7,e(Se,eo,V,B,Qt,nt,oe,Qi,aw,go)),t}function nw(e,t){!ie||de||Me||$!=null&&$.active||(J-=e,oa=t?-.24:0,Co())}function iw(e,t,o,n){const a=zm().find(({v:s})=>s.id===e&&s.line===t&&s.to===o&&s.mode===n);if(!a)return;const{v:i}=a,r=uf.continuing(Qi,oe);i.mode==="metro"?(lt(!1),zo(""),Ht(e),me=!0,Tr(i)):(ka(i,r?"walk":!1),Ne&&lt(!1))}let Rs=!1;function lt(e,t=!1){if(e&&en(),t||de==null||de.close(),!(Ie===e&&ie===t)){if(e||Dt.clear(),Rs=e&&!t&&ie&&Yi(V,B,Io)>Pt(V,B)+1.7,t?(Dn(),Ht(null),jt=null,Ko=0,oa=0,Ni=1,(D<50||D<150&&W.position.y-Pt(W.position.x,W.position.z)<15)&&(V=W.position.x,B=W.position.z),D=se=5.5,Ha=-1/0):ie&&!e&&(D=se=5.5,re=Math.asin(1.7/D),V-=Math.sin(J)*D*Math.cos(re),B-=Math.cos(J)*D*Math.cos(re),oc={angle:re,lift:0}),e&&!t)me=!1,jt=null,Ko=0,ne.copy(W.position),re=ie?-oa:Math.asin(Ke(W.matrixWorld.elements[9],-1,1)),Mm=ie?W.fov:45,hd=Ke((ne.y-Pt(ne.x,ne.z))/D,.02,4),se=D;else if(!e&&Ie&&!ie&&!Q){const o=Math.max(1.4,ne.y-H(V,B)),n=D*Math.cos(re);re=Math.atan2(o,n),D=se=Math.max(5.5,Math.hypot(n,o))}e&&Vt(t?"walk":"fly"),ie=t,Qi=er=void 0,ie&&!oi?je(()=>import("./departures-D0v2GQwr.js"),__vite__mapDeps([23,24,25,26,27,28,21,4,2,5])).then(o=>{oi=o.walkBoards,ie&&oi(()=>oe&&{x:V,z:B})}).catch(()=>{}):oi==null||oi(ie?()=>oe&&{x:V,z:B}:null),ie&&!we&&je(()=>import("./walk-hud-O0PVjoZs.js"),__vite__mapDeps([29,19,21,27,4,2,5,30])).then(o=>{we=o,o.trailScene(qe,Pt,Ji)}).catch(()=>{}),ie||we==null||we.update(),Sn=!1,Ie=e,wa&&(e&&!It?je(async()=>{const{stick:o}=await import("./touch-stick-CnT2kEV0.js");return{stick:o}},__vite__mapDeps([31,4,2,5,32])).then(({stick:o})=>{It=o,o.show(Ie)}).catch(()=>{Ie&&aa("Movement stick unavailable. Switch to Pan and try again.")}):It==null||It.show(e)),ud=ad(rf),C("#mode-pan").setAttribute("aria-pressed",String(!e)),C("#mode-fly").setAttribute("aria-pressed",String(e&&!ie)),C("#mode-walk").setAttribute("aria-pressed",String(ie)),C("#steer").hidden=!e}}C("#mode-pan").onclick=C("#steer").onclick=()=>lt(!1);C("#mode-fly").onclick=()=>lt(!0);C("#mode-walk").onclick=()=>lt(!0,!0);function lf(e,t){if(me=!1,ie){J+=e,oa=Ke(oa-t,-1.45,1.45);return}J+=e,re=Ke(re+t,-1.5707,1.5707)}function ah(e,t){if(ne.y<150&&Math.hypot(e,t)>180){const n=180/Math.hypot(e,t);e*=n,t*=n}cp(ne,J,e,t*Math.cos(re));const o=t*Math.sin(re);ne.y+=o,!Q&&o>0&&(ne.y=Math.min(ne.y,Pt(ne.x,ne.z)+($o-1)*hd))}function sw(){ne.x=Ke(ne.x,Xt[0]+100,Xt[1]-100),ne.z=Ke(ne.z,Xt[2]+100,Xt[3]-100);const e=Rs?kc(W.position,ne.x,ne.z,Ji,Tc,null,Pt):ne.y<150&&kc(W.position,ne.x,ne.z,Io,Tc);e&&(ne.x=e.x,ne.z=e.z);const t=Pt(ne.x,ne.z),o=Mh(ne.x,ne.z),n=Yi(ne.x,ne.z,Io);Rs&&(n<=t+1.7||o>=W.position.y)&&(Rs=!1),ne.y=Rs?Ke(ne.y,t+1.4,t+1.8):W.position.y<=o?Ke(ne.y,t+1.4,Math.min(32e3,o)):Ke(ne.y,Math.max(t+1.4,n),32e3),D=se=Ke((ne.y-t)/hd,5.5,32e3),D>=$o&&(re=1.5707);const a=D*Math.cos(re);V=ne.x-a*Math.sin(J),B=ne.z-a*Math.cos(J)}function Ji(e,t,o){return k4(e,t)?-1/0:Io(e,t,!1,!0,o)}function tr(e,t){if(pt&&(e||t)&&en(),de!=null&&de.locked)return;me=!1,Ua.x=V,Ua.z=B,cp(Ua,J,e,t),ie&&(Ms.x=V,Ms.y=Pt(V,B)+1.7,Ms.z=B);const o=ie&&kc(Ms,Ua.x,Ua.z,Ji,Tc,we==null?void 0:we.walkObstacles(Ms,Ua,Se,nt,no,wt.cars),Pt);V=o?o.x:Ua.x,B=o?o.z:Ua.z}let km=-1/0,fi;function Sm(e,t){km=performance.now(),e*e+t*t>16&&ir(performance.now());const o=2*D*Math.tan(W.fov*Math.PI/360)/ee;t/=Math.max(.22,Math.sin(Rc())),tr(e*o,t*o)}function pd(e,t,o,n=0,a=t,i=o){var l;if(Ie){Wi(e),J+=n;return}if(ce){Wi(e),nf(n+(a-t)*.004,(i-o)*.004);return}e!==1&&(fi??(fi=D)),Math.abs(e-1)>.001?jh(performance.now()):Math.abs(n)>.004&&ir(performance.now()),t-=En,o-=Rn;const r=(l=W.view)!=null&&l.enabled?W.view.offsetY:0;o+=r,i+=r,a-=En,i-=Rn;const s=ru(t,o,le,ee,J,Rc(),W.fov);if(J+=n,se=Ke(D*e,5.5,32e3),!me&&!pt){const c=ru(a,i,le,ee,J,Rc(se),W.fov);V+=s[0]*D-c[0]*se,B+=s[1]*D-c[1]*se}D=se}const $i=ux(pd);for(const e of["pointerdown","wheel","keydown","gesturestart"])window.addEventListener(e,()=>Js++,{capture:!0,passive:!0});for(const e of["pointerdown","keydown","gesturestart"])window.addEventListener(e,$i.flush,!0);let at=null;Ue.addEventListener("wheel",e=>{if(e.preventDefault(),at)return;const t=ud(e,Ie),o=e.deltaMode===1?16:e.deltaMode===2?ee:1,n=e.deltaX*o,a=e.deltaY*o;if(ce){e.ctrlKey||e.metaKey?Wi(Math.exp(a*.01)):nf(-n*.004,-a*.004);return}if(t==="pinch"){$i.push(a*.01,e.clientX,e.clientY,D);return}$i.flush(),t==="look"||Ie&&t==="orbit"?lf(n*.008,-a*.003):t==="orbit"?(J+=n*.004,re=nd(re,-a*.003)):t==="pan"?Sm(n,a):Wi(Math.exp(a*.0018))},{passive:!1});const Am={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==Ue&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(At.size>=2||[...At.values()].some(t=>t.pointerType==="touch"))&&(at={scale:1,rotation:0,x:e.clientX??le/2,y:e.clientY??ee/2}))},Am);window.addEventListener("gesturechange",e=>{if(!at)return;e.preventDefault();const t=e.scale>0?e.scale:at.scale,o=Number.isFinite(e.rotation)?e.rotation:at.rotation;$i.push(Math.log(at.scale/t),at.x,at.y,D),o!==at.rotation&&pd(1,at.x,at.y,(o-at.rotation)*Math.PI/180),at.scale=t,at.rotation=o},Am);window.addEventListener("gestureend",()=>at=null,!0);Ue.oncontextmenu=e=>e.preventDefault();let At=new Map,Mr=0;function Pm(){we==null||we.releaseGuide(),at=null;for(const e of At.keys())Ue.hasPointerCapture(e)&&Ue.releasePointerCapture(e);At.clear(),Dt.clear(),$i.flush(),ud=ad(rf)}window.addEventListener("blur",Pm);bh(()=>{Pm(),de==null||de.pause()},()=>{af(),Ii!=null&&(Ii=performance.now())});("GestureEvent"in window||!CSS.supports("touch-action","none")||!CSS.supports("overscroll-behavior","none"))&&(Ue.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1}),Ue.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}));Ue.onpointerdown=e=>{Ue.title&&(Ue.title=""),e.pointerType==="touch"&&(at=null),Ue.setPointerCapture(e.pointerId),At.set(e.pointerId,e),Mr=At.size>1?10:0,C("#finder").hidden=C("#source").hidden=!0};Ue.onpointermove=e=>{const t=At.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;const a=_m(e);Ue.style.cursor=a?"pointer":"grab";const i=a!=null&&a.stop?a.stop[2]+" · Watch stop":"";Ue.title!==i&&(Ue.title=i);return}let o=e.clientX-t.clientX,n=e.clientY-t.clientY;if(Mr+=Math.abs(o)+Math.abs(n),At.size>1){if(At.size>2){At.set(e.pointerId,e);return}let a;for(const r of At.values())r!==t&&(a=r);const i=lx(t,a,e,a);if(i&&!at){const{scale:r,rotation:s,startX:l,startY:c,endX:f,endY:h}=i;pd(r,l,c,s,f,h)}Mr+=10}else ce?nf(o*.005,n*.005):!Ie&&e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(J-=o*.006,re=nd(re,n*.005)):Ie?lf(-o*.005,n*.005):Sm(-o,-n);At.set(e.pointerId,e)};function rw(e,t,o,n){const a=Qs[Oa]??(Qs[Oa]={});a.x=e,a.y=t,a.stop=o,a.label=n?Math.min(69,o[2].length*3.1):0,Oa++}function lw(e){let t,o=e.pointerType==="touch"?20:11;for(let n=0;n<Oa;n++){const a=Qs[n],i=Math.abs(a.x-e.clientX+En),r=e.clientY-Rn-a.y,s=a.label&&i<a.label&&Math.abs(r-17)<8?Math.min(7,Math.abs(r-17)+i*.06):Math.hypot(i,r);s<o&&(t=a,o=s)}return t}async function cw(e){const t=++Js,o=Se.find(l=>l.id===Me);if(!o)return;const{mode:n,line:a,id:i}=o,r=[e.stop];for(let l=0;l<Oa;l++){const c=Qs[l];c!==e&&Math.hypot(c.x-e.x,c.y-e.y)<7&&r.push(c.stop)}if(be||await ff(),!!(t===Js&&Me===i&&o.line===a)){if(!be)return aa("Stop data unavailable. Try again.");be.inspect(r,n,a,()=>Js)}}function _m(e){return ha.find(t=>Math.abs(t.x-e.clientX+En)<t.w&&Math.abs(t.y-e.clientY+Rn)<(t.h||20))??lw(e)}function fw(e,t){return id(e,t.x,t.y,t.z,Io)}function Cm(e,t,o,n){n&&(Dn(),Lr(...n),D=se,Ko=Jc(jt,V,B,D)),en(),pt=e(t,o,en),Co()}Ue.onpointerup=e=>{if(At.delete(e.pointerId)&&Mr<6&&!e.button){const t=ce?null:_m(e);if(!t&&!Q&&!pt&&(!($!=null&&$.active)||$.water)&&!de&&Ja.inspect(2*(e.clientX-En)/le-1,1-2*(e.clientY-Rn)/ee,fw,Cm)||ce)return;if(t!=null&&t.stop&&!($!=null&&$.active))return cw(t);const o=t==null?void 0:t.id;if(o&&typeof o=="object")return be.pick(o);if($!=null&&$.active&&!o)return;o&&($==null||$.close()),Ht(o)}};Ue.onlostpointercapture=Ue.onpointercancel=e=>{At.delete(e.pointerId)&&(Mr=10)};function aa(e){let t=C("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}const di=e=>C("#help-"+e).content.textContent;C("#help").onclick=()=>{var a,i;const e=C("#source");if(!e.hidden&&e.querySelector("button"))return e.hidden=!0;const t=matchMedia("(pointer: coarse)").matches,o=ce||Ie?"look around":"pan";if(aa([di(t?"touch":rf?"mac":"mouse").replace("ACTION",o),t&&!ce&&"Choose Walk or Fly. Use the left stick to move and swipe the view to look around. Push the stick fully to speed up.",!t&&!ce&&di("move").replace("KEYS",$f()),!t&&di("keys"),di(ce?"ride":"map"),di("counts")].filter(Boolean).join(" ")),t&&!ie&&!ce){const r=document.createElement("button");r.textContent="Walk at street level",r.onclick=()=>{e.hidden=!0,lt(!0,!0)},e.prepend(r)}if(!t&&!ce){const r=e.firstChild;(i=(a=navigator.keyboard)==null?void 0:a.getLayoutMap)==null||i.call(a).then(s=>{r.data=r.data.replace($f(),()=>$f(s))}).catch(()=>{})}const n=document.createElement("button");n.textContent=Ie?"Switch to pan":"Look around",n.onclick=()=>{lt(!Ie),e.hidden=!0},ce||e.prepend(n),_4(e)};C("#status").onclick=()=>aa(di(ta?"recording":Pa?"crossing":oe?"live":"replay"));async function Tm(e){const t=e.currentTarget;t.setAttribute("aria-busy","true");try{const{openRailBoard:o}=await je(async()=>{const{openRailBoard:n}=await import("./rail-board-BoZnyiXk.js");return{openRailBoard:n}},__vite__mapDeps([33,20,34]));if(!t.isConnected||!t.getClientRects().length)return;o((...n)=>{C("#finder").hidden=!0,C("input").blur(),be==null||be.clear(),Lr(...n)})}catch{aa("Station board unavailable. Try again.")}finally{t.removeAttribute("aria-busy")}}C("#station-board").onclick=Tm;C("#search").onclick=()=>{Ja.dismiss(),Vt("search"),be==null||be.clear(),C("#finder").hidden=!C("#finder").hidden,!C("#finder").hidden&&(C("input").focus(),cf())};C("input").oninput=cf;function cf(){if(be)return be.results();ff()}function Lm(){const e=me&&Se.find(n=>n.id===Me),t=e||(Ie&&!ie?ne:{x:V,z:B}),o=e?e.mode+" "+e.line:ie?"on foot":Ie?"below camera":"map centre";return{x:t.x,z:t.z,name:"My location · "+o}}function ff(){return oh??(oh=je(async()=>{const{createFinder:e}=await import("./finder-DvCKn1qv.js");return{createFinder:e}},__vite__mapDeps([35,36,27,21,28,4,2,5,37,38])).then(({createFinder:e})=>{be=e({cities:Em,colors:ea,limits:Xt,project:Zi,goToPlace:Lr,board:ka,myLocation:Lm,showStationBoard:Tm,walkingStops:()=>ie&&!de&&we?Qt:[],walkTo(t,o){!ie||de||!we||(nt&&nt!==(t[3]&1?"tram":"bus")&&zo(""),we.walkTo(t,o,oe),Co())},state:()=>({vehicles:Se,time:eo,online:oe,x:V,z:B,w:le,h:ee,history:go}),followService(t){zo(""),Ht(t.id),me=!0,Tr(t)}}),C("#finder").hidden||be.results(He.get("stop"))}).catch(()=>{oh=null,C("#results").textContent="Search unavailable. Try again."}))}function Lr(e,t,o,n,a,i){lt(!1),Sn=!1,zo(""),V=e,B=t,se=o,jt=i?{x:e,z:t,height:i}:null,n!==void 0&&(J=n),re=a??(n===void 0?.76:.39),Ha=-1/0}let Oo,eo,a1,nh,ih;C(".speed-history").onclick=async()=>{const e=Me,t=oe;try{const{recorder:o}=await je(async()=>{const{recorder:a}=await import("./recorder-BRejO11J.js");return{recorder:a}},__vite__mapDeps([39,28,21,4,2,5,15,40]));if(Me!==e||oe!==t||ot)return;const n=go(e,t);if(!n||document.querySelector("#recorder"))return;o(n,Oo,t,ef(n.pose),ea[n.mode],a=>{var i;return oe&&Me===e&&!ot&&((i=go(e,!0))==null?void 0:i.pose.line)===a})}catch(o){console.error(o),aa("Trip recorder unavailable")}};const md=C("#shuffle");md.prepend(Pr(o6));let qa=0;function df(){Ne&&(C("#source").textContent===Ne.message&&(C("#source").hidden=!0),Ne=null)}function Im(e){return e.mode==="ferry"||ho.ready(e.mode)&&!w7(e.x,e.z)}let v0=!1;const uf=ix(C("#hop"),xr,e=>{if(e.replay){v0=!0;return}const t=Se.find(o=>o.id===e.id&&o.line===e.line&&o.mode===e.mode&&o.to===e.to);t&&Oo-t.time<=9&&!Ne&&ka(t,!0)},em,wa);function ka(e,t=!1){de==null||de.close(),df(),$==null||$.close();const o=e??S7(Se,Oo,Se.find(n=>n.id===Me));if(!o){md.hidden||C("#finder").hidden?aa("No moving services near central Helsinki right now."):C("#shuffle small").textContent="No nearby rides yet · Try again";return}if(Dn(),!Im(o)){ho.warmCabins();const n="Boarding "+xr[o.mode]+" "+o.line+"…";Ne={id:o.id,online:oe,hopping:t,from:Qi,line:o.line,message:n,until:performance.now()+2e3},C("#finder").hidden=!0,C("#source").textContent=n,C("#source").hidden=!1;return}Dm(o,t)}function Dm(e,t){t&&uf.boarded(e,oe,Oo,t==="walk"),Sn=!1,zo(""),Ht(e.id),t&&C("#info").classList.add("hop-ride"),C("#finder").hidden=C("#source").hidden=!0,C("input").blur(),Ha=-1/0,qa=1,Bn(!0,!0,!0),D=se}md.onclick=()=>ka();let $,n1=!1;const g0=C("#trips");async function Di(e=!1,t,o=!1,n=!1){if(Ja.dismiss(),de==null||de.close(),$!=null&&$.active&&!e)return $.close();if(!n1){be==null||be.clear(),n1=!0,g0.setAttribute("aria-busy","true"),C("#finder").hidden=C("#source").hidden=!0,C("input").blur(),Dn();try{$??($=(await je(async()=>{const{excursions:a}=await import("./excursions-i9EssGpv.js").then(i=>i.e);return{excursions:a}},__vite__mapDeps([41,37,42]))).excursions({weatherBounds:Xt,weather(a){return G7??(G7=a({skyNoise:O7,scene:qe,camera:W,renderer:ge,heightAt:H,roofAt:Io,dimensions:no,daylight:q,compact:In,wake:Co,live:()=>oe,attach:i=>{Nt=i}}))},myLocation:Lm,history:go,colors:ea,icons:tm,modes:tf,async checkJourney(a){return await ff(),be.checkJourney({...a,onInspect:()=>$.close()})},sprint(a){de=a,a&&(oa=0,Ni=1,Dt.clear(),Co())},sea:{...Ja,pin:Wa,eye:W.position,track:Cm,leaveShip:en},state:()=>({vehicles:Se,selected:Me,online:oe,time:eo,w:le,h:ee}),project:(a,i)=>Wa(a,i,H(a,i)+5),view:(...a)=>{Lr(...a),D=se,Ko=Jc(jt,V,B,D),Co()},walk:(a,i,r,s)=>{s||$.close(),zo(""),lt(!0,!0),s&&(oa=s.pitch,Ni=s.fov/68),V=a,B=i,J=r,Ha=-1/0,Co()},ride:a=>{const i=Se.find(r=>r.id===a);return i?(i.mode==="metro"?(zo(""),Ht(i.id),me=!0,Tr(i)):ka(i),!0):!1},board:()=>ka()})),$.open(e,t,o,n)}catch(a){console.error(a),aa("Side trips could not load. Please reload the map.")}finally{n1=!1,g0.removeAttribute("aria-busy")}}}g0.onclick=()=>Di();C("#punch").onclick=()=>Di(!0);const sh=He.get("challenge");/^[a-z0-9]{1,12}$/i.test(sh??"")?window.addEventListener("load",()=>Di(!1,sh),{once:!0}):He.get("ships")==="1"?window.addEventListener("load",()=>Di(!1,null,!1,!0),{once:!0}):He.get("sheet")==="1"&&window.addEventListener("load",()=>Di(!1,null,!0),{once:!0});document.addEventListener("click",e=>{var t,o;$!=null&&$.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&$.close()},!0);window.addEventListener("keyup",Dt.release);window.addEventListener("focusin",Dt.clear,!0);window.onkeydown=e=>{var t,o,n,a;if(!(e.defaultPrevented||e.isComposing||e.target.isContentEditable||(o=(t=e.target).matches)!=null&&o.call(t,"textarea,select"))&&((e.key==="Escape"||e.metaKey||e.ctrlKey||e.altKey)&&Dt.clear(),!(e.key==="Escape"&&e.repeat))){if(e.key==="Escape"&&!C("#finder").hidden){e.preventDefault(),C("#finder").hidden=!0,C("#search").focus({preventScroll:!0});return}if(!e.repeat&&!e.altKey&&e.target.tagName!=="INPUT"&&(e.key==="/"&&!e.metaKey&&!e.ctrlKey||(e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==="k")){e.preventDefault(),C("#finder").hidden&&C("#search").click(),C("input").focus(),C("input").select();return}if(!(e.key!=="Escape"&&((a=(n=e.target).closest)!=null&&a.call(n,"#finder")))&&!(e.key==="Escape"&&Ja.dismiss())){if(e.key==="Escape"&&de)return de.close();if(e.key==="Escape"&&lt(!1),!($!=null&&$.active)&&e.target.tagName!=="INPUT"&&!e.altKey&&!e.metaKey&&!e.ctrlKey){if(e.code==="KeyJ"&&!e.repeat&&C("#hop").getClientRects().length){C("#hop").click();return}if(e.code==="KeyE"&&!e.repeat&&C("#finder").hidden&&C("#source").hidden&&(ie?!de&&(we!=null&&we.boardNearest()):ce&&(ao!=null&&ao.exit()))){e.preventDefault();return}if(Dt.press(e,ce)){!e.repeat&&!Ie&&!ce&&!e.code.startsWith("Arrow")&&lt(!0),Dn(),e.preventDefault();return}if(!ce&&e.key.toLowerCase()==="l"&&!e.repeat)return Dn(),C("#source").hidden=!0,lt(!Ie)}if(e.key==="Escape"&&($!=null&&$.active))return $.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return Di(e.key.toLowerCase()==="t");e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&ka()}e.key==="Escape"&&(C("#finder").hidden=C("#source").hidden=!0,Ht(null))}}};const zs=new F;function Wa(e,t,o=4,n={}){return zs.set(e,Q?0:H(e,t)+o,t).project(W),n.x=(1+zs.x)*le/2,n.y=(1-zs.y)*ee/2,n.visible=zs.z<1&&zs.z>0,n}const Em=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...Zi(t,o)]),dw=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...Zi(t,o)]);function Rm(e){return!Q&&D<850&&e.mode!=="metro"}const ks=S5();let i1=!0;const s1=[],dn=[],xl=[],wl=[],r1=[],Ss=new Set,uw={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},bl=new Map;function hw(e){let t=bl.get(e);return t===void 0&&(t=Math.max(18,_e.measureText(e).width/2+10),bl.size>=1024&&bl.clear(),bl.set(e,t)),t}function Ml(e,t,o,n,a,i){var s;const r=r1[s=ha.length+dn.length]??(r1[s]={});r.x=t,r.y=o,r.w=n,r.h=i,r.id=a,e.push(r)}function pw(e,t,o){if(Oa=0,ce||$!=null&&$.quiet||Ye!==null||Bi!==null){i1||(_e.clearRect(0,0,le,ee),ha.length=0,Ss.clear(),i1=!0);return}if(i1=!1,_e.clearRect(0,0,le,ee),_e.textAlign="center",_e.textBaseline="middle",xl.length=0,be!=null&&be.map)return ha.length=s1.length=dn.length=0,Ss.clear(),be.map.draw(_e,Wa,_n,le,ee,V,B,ha,Ml);if(D>720)for(let[c,f,h]of Q?Em:dw){let d=Wa(f,h,35);d.visible&&d.x>=-130&&d.x<le+130&&d.y>=-60&&d.y<ee+60&&(Q||ks.district(_e,d.x,d.y,c),xl.push({...d,name:c}))}e&&k7(_e,Wa,e,ea[t.mode],D,Rm(t),le,ee,rw),ha.length=dn.length=0;let n=0;const a=ie&&(we==null?void 0:we.incoming),i=a||uf.suggested,s=Math.max(130,D*1.35)**2,l=Oe.smoothstep(D,215,285);for(let c of o){if(nt&&c.mode!==nt)continue;const f=(c.x-V)**2+(c.z-B)**2,h=c.id===a?260**2:s;if(!Q&&c.id!==Me&&f>h)continue;const d=wl[n]??(wl[n]={p:{},v:null,index:n,priority:0,opacity:1}),u=Wa(c.x,c.z,4,d.p);if(!u.visible||u.x<0||u.x>le||u.y<0||u.y>ee||D<220&&c.id!==Me&&c.mode!=="metro"&&id(W.position,c.x,H(c.x,c.z)+4,c.z,Io)||(d.priority=c.id===Me||c.id===i?2:Number(Ss.has(c.id)),d.opacity=Q||c.id===Me?1:1-Oe.smoothstep(f/h,.62,1),d.opacity<.05))continue;d.v=c,n++;const m=ea[c.mode];if(Q){ks.regional(_e,u.x,u.y,uw[c.mode]),Ml(dn,u.x,u.y,6.5,c.id,6.5);continue}if(c.mode==="metro"){_e.globalAlpha=d.opacity;const p=c.id===Me?9:6;_e.fillStyle=m,_e.strokeStyle="white",_e.lineWidth=2,_e.beginPath(),_e.arc(u.x,u.y,p,0,Math.PI*2),_e.fill(),_e.stroke(),Ml(dn,u.x,u.y,p+3,c.id,p+3);continue}l&&(_e.globalAlpha=d.opacity*l,ks.dot(_e,u.x,u.y,m))}if(_e.globalAlpha=1,Q)for(const c of xl)c.y+=A5(c,dn),ks.city(_e,c.x,c.y,c.name);Ss.clear(),_5(s1,wl,n),_e.font="bold 14px Arial";for(let{v:c,p:f,opacity:h}of s1){const d=c.id===a?"#77f4d0":c.id===i?"#ffdc76":ea[c.mode],u=c.id===Me;let m=f.x,p=f.y-(u&&c.mode!=="metro"?Math.max(57,Math.min(ee*.32,ee*no(c.mode)[0]*.63/D)):37),g=hw(c.line);if(!u&&P5(xl,ha,m,p,g,D>5e3)||p<20||m<g||m>le-g||!u&&(p<100&&(m<280||m>le-285)||p>ee-110&&Math.abs(m-le/2)<340||m>le-96&&Math.abs(p-ee/2)<238))continue;Q||(_e.globalAlpha=h),Ss.add(c.id),Ml(ha,m,p,g,c.id);const v=c.mode==="metro";if(!Q||u){_e.fillStyle=d;const y=v?f.y-6:Oe.lerp(p+22,f.y,l);_e.fillRect(m-.8,p,1.6,y-p)}ks.badge(_e,m,p,g,d,u||c.id===i,Q,c.line,v)}_e.globalAlpha=1,Q||be==null||be.draw(_e,Wa,_n),ha.push(...dn)}const wt={history:go,height:H,obstacles:Zp,roof:Io},ho=Bx(qe,ge,C("#portrait"),N7,om.prepare,()=>Jt),Lt={};let Ha=-1/0,l1,c1=0,f1=0,oc={angle:0,lift:0},la=0;function y0(e){var na,Ir,es,ts,Wn;Dt.active&&(Ye!==null||$!=null&&$.active||document.hidden)&&Dt.clear();const t=ie&&(we==null?void 0:we.holdingGuide)||(pt==null?void 0:pt.track.speed)>0||(de==null?void 0:de.running)||Dt.active||(It==null?void 0:It.active)||Ye!==null||me||At.size>0||at!==null||Math.abs(D-se)>.001*D||Gt(e),o=Dc.rate(e,t,D);if(document.hidden||!Dc.ready(e,o)){Kl.tick(e,!document.hidden),!document.hidden&&!Q&&Ou(ge,W,!0),requestAnimationFrame(y0);return}if(Ne){const X=Se.find(Ee=>Ee.id===Ne.id);!X||oe!==Ne.online||Ne.hopping&&X.line!==Ne.line?df():(Im(X)||e>=Ne.until)&&Dm(X,Ne.hopping)}Kl.tick(e,!1),ke==null||ke.begin(e,o,qa),Qe.value=e*.001,$i.step(e-la),ie&&(we==null?void 0:we.heldPointer)!=null&&we.followGuide(e,e-la,tr,(It==null?void 0:It.active)||Dt.active||At.size||de||($==null?void 0:$.active)||Me||!C("#finder").hidden||!C("#source").hidden),It!=null&&It.active&&(ir(e),It.move(Math.min(50,e-la),de?ow:ie?tr:ah,ie,D)),Dt.active&&(ir(e),Dt.step(e-la,D,ie?tr:ah,wm,ie)),Ye===null?l1=void 0:l1??(l1=e);const n=Ye!==null&&(Ye>0||Kp()||e-l1>3200),a=Q7(e,n&&!document.hidden);Ye!==null?(Ye+=a,[V,B,D,re,J]=rx(Ye),D*=Ke(.85*ee/le,1,1.85),se=D):D+=(1-Math.exp(-11.9*Math.min(.09,(e-la)*.001)))*(se-D);const i=Ie&&!ie;i&&sw();const r=v0&&!Me&&!Ne&&!Ie&&j7(e);v0=!1;const s=!r&&!Ne&&D<2e3&&!Q&&!Me&&!($!=null&&$.active)&&!Yl&&C("#finder").hidden,l=o<=12&&s,c=l&&D>850&&D<1550&&re>=.54?ws.planes:null,f=V7(e,V,B,s?D:0,!l,c,r?!1:(Ne==null?void 0:Ne.online)??(me&&Me?oe:void 0)),h=f.local;Se=f.vehicles,(f.online!==oe||!eo&&f.time)&&(li=0),oe=f.online,eo=f.time,Oo=Math.floor(eo);const d=!!pt;if(d&&(Ja.update(e,Se,oe,Q,V,B),!jt||Q||D>=$o||!pt.update(e)?en():(V=jt.x=pt.track.x,B=jt.z=pt.track.z,D=Math.max(D,pt.minRange),se=Math.max(se,pt.minRange))),ke==null||ke.mark(3),r){const X=Se.find(Ee=>Ee.id===r&&Ee.line==="7");X&&ka(X,!0)}Yl&&Se.length&&(Yl=!1,Ht(ta||Se[0].id),Bn(!!ta||u0||Pa&&He.get("view")==="deck",Y7,u0,H7),D=se);let u=Se.find(X=>X.id===Me);const m=!!ot;if(me&&Me&&ec&&(!u||oe&&(!f.connected||eo-u.time>12))?(Ii??(Ii=e),!oe||e-Ii<6e4?(ot??(ot={...ec.pose,speed:null,delay:null,doors:null,acceleration:null}),u?Se[Se.indexOf(u)]=ot:Se.push(ot),u=ot):(Ht(null),u=null,aa("No new reports from this vehicle. Ride ended."))):(u&&me&&oe&&(ec=go(u.id,!0)),Ii=ot=null),uf.update(h,Oo,oe,V,B,nt,Be&&u,!!(Ne||ot||Ie||Me&&!Be||Q||Ye!==null||jt||$!=null&&$.active||de!=null&&de.running),ie?Qi:(Ne==null?void 0:Ne.hopping)==="walk"?Ne.from:void 0),m!==!!ot&&(li=0,a1=Zl=-1),(e-li>500||!li)&&(li=e,ti("#station-board",!!Me||Q||Ye!==null||D>260||V<-40||V>275||B<-35||B>485),f.time)){const X=T4(f.time*1e3);C("time").textContent!==X&&(C("time").textContent=X);const Ee=oe?ot?"Reconnecting":"Live":"Replay";C("#status").textContent!==Ee&&(C("#status").textContent=Ee),C("#status").classList.toggle("live",oe&&!ot);for(const Y of tf)t1[Y]=0;for(const Y of Se)t1[Y.mode]++;for(const Y of C("nav").children){const I=String(Y.dataset.mode?t1[Y.dataset.mode]:Se.length);Y.lastChild.textContent!==I&&(Y.lastChild.textContent=I)}}Me&&!u&&Ht(null);const p=ef(u),g=K7(oe&&St&&!ot&&(!Be||uo)?u:null,eo),v=Math.floor(e/250);if(u){const X=u.mode!=="bus"&&u.mode!=="tram"&&u.mode!=="train";if(ti("#chase",u.mode==="metro"),ti("#cab",X),ti("#seat",u.mode==="metro"),ti("#alongside",X&&u.mode!=="ferry"),me){if(ce&&!St&&!(Ze&&(u.mode==="ferry"||u.mode==="train"))){const Y=-u.angle*Math.PI/180,K=(u.mode==="ferry"?Y+vm():Ze&&wr?Y-fm:fx(Ze?Y+2.225:Y,J,se,Zp(u.x,u.z,se,Ze),Ze?(We,ae)=>Number.isFinite(Io(u.x+We,u.z+ae)):void 0))-J,te=Math.atan2(Math.sin(K),Math.cos(K)),Te=Ke((e-la)*.001,0,.1);J+=Ke(te*(1-Math.exp(-Te*5)),-1.7*Te,1.7*Te)}if(V=u.x,B=u.z,ce&&!Ze&&u.mode==="train"){const Y=-u.angle*Math.PI/180,I=((na=u.railOffsets)==null?void 0:na[2])??0;V+=Math.sin(Y)*24+Math.cos(Y)*I,B+=Math.cos(Y)*24-Math.sin(Y)*I}}if(Zl!==v||!C("#line").textContent||C("#line").dataset.id!==u.id){Zl=v,(St||Ze&&u.mode==="ferry")&&(ao==null||ao.refresh(m!==!!ot?void 0:v));const Y=C("#line"),I=xr[u.mode]+"  "+u.line;Y.dataset.id!==u.id&&(Y.dataset.id=u.id),Y.textContent!==I&&(Y.textContent=I,Y.style.color=ea[u.mode]);const K=C("#info h2"),te=C("#info p");K.textContent!==u.to&&(K.textContent=u.to);const Te=(u.speed==null?"—":Math.round(u.speed*3.6))+" km/h";wa&&Y.dataset.speed!==Te&&(Y.dataset.speed=Te);const We=g?Te+" · "+g.text:Te+"   ·   Vehicle "+u.id+(St?Be&&!uo?" · Passenger":u.mode==="ferry"?" · Bridge":u.mode==="train"&&!uo?" · Simulated carriage":" · Simulated driver":p?" · Estimated route":"");te.textContent!==We&&(te.textContent=We),ti("#info",!1)}if(ot&&!m&&(C("#telemetry").hidden=!1,C(".speed-history").disabled=!0,C("#speed-path").setAttribute("d",""),C(".timing strong").textContent="Last known position",C(".timing small").textContent=oe?"Waiting for a report":"Between recorded reports"),!ot&&(a1!==Oo||nh!==u.id||ih!==oe)){a1=Oo,nh=u.id,ih=oe;const Y=go(u.id,oe),I=P7(Y.points,Y.cursor,Oo),K=Oo-u.time;C("#telemetry").hidden=!I.path&&!Number.isFinite(u.delay),C(".speed-history").disabled=!I.path,C(".speed-history").style.color=ea[u.mode],C("#speed-path").setAttribute("d",I.path),C("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/I.scale+")"),C(".timing strong").textContent=K>9?"Stale report":K<0?"Awaiting data":A7(u.delay),C(".timing small").textContent=K>9?K+" s behind":vx(u.doors)||"vs schedule"}const Ee=ce?"Unlock":me?"Stop following":"Follow vehicle";C("#follow").textContent!==Ee&&(C("#follow").textContent=Ee)}if(V=Ke(V,Xt[0]+100,Xt[1]-100),B=Ke(B,Xt[2]+100,Xt[3]-100),(D>2700||se>=(wa?1800:$o))&&um(),Ql&&(p0()||l&&dm())){try{ei=Ql(),D<$o&&ei(V,B,$o,J,le,ee)}catch(X){console.warn("Regional map unavailable",X)}Ql=null}const y=D>=$o+(Q?0:100)&&!!ei;y!==Q&&(Q=y,document.body.classList.toggle("regional",Q),Ha=-1/0),!Q&&ei&&(l||p0())&&ei.resume();const x=Ze&&(u==null?void 0:u.mode)==="train",w=x&&!St,b=Ze&&(u==null?void 0:u.mode)==="ferry",M=(Be||x&&St)&&u&&(b||ho.ready(u.mode))&&D<105,A=ie?68*Ni:i?Mm:(w?54:M?le<ee?86:74:45)*Uc,S=ie||i&&D<30?.12:M||w?.169:1;(W.fov!==A||W.near!==S)&&(W.fov=A,W.near=S,W.updateProjectionMatrix());const z=!Ie&&!M&&!w&&!b&&Me&&!Q&&le<660&&ee>le?Math.min(ee*.19,154):0;z&&!((Ir=W.view)!=null&&Ir.enabled)?W.setViewOffset(le,ee,0,z,le,ee):!z&&((es=W.view)!=null&&es.enabled)&&W.clearViewOffset();const k=!Ie&&!me&&!pt&&!ce&&Ye===null&&D<600;if(Sn&&k&&D*Math.sin(re)<70){const X=D*Math.cos(re),Ee=V+X*Math.sin(J),Y=B+X*Math.cos(J);if(Math.abs(Ee-W.position.x)+Math.abs(Y-W.position.z)>1e-5){const I=kc(W.position,Ee,Y,Io,Tc);I&&(V+=I.x-Ee,B+=I.z-Y)}}if(Sn=k&&(Sn||Math.abs(se-D)<.01),ie){const X=mx(V,B,Ji,Pt);X===!1?(lt(!0),aa("No open ground nearby. Try Walk over a street or square.")):X&&(V=X.x,B=X.z)}const P=Q?0:H(V,B),_=x?ag(u,no(u.mode)[0],H,le<ee,M?uo?"driver":Be?"seat":"window":cm==="side"?"side":"roof"):b?og(u,Qe.value,P,M?uo?"bridge":"bench":"deck"):St&&u?tg(u,no(u.mode)[0],le<ee,H,M,M&&!uo):null;_&&(J=_.yaw),oc=Ie?{angle:ie?-oa:re,range:D,lift:0}:x||b||M?{angle:_.pitch,range:_.distance,lift:0}:cx(V,B,J,(_==null?void 0:_.pitch)??Rc(),(_==null?void 0:_.distance)??D,me,(X,Ee)=>Math.max(0,Io(X,Ee,!!me)-P),oc,(e-la)*.001,(X,Ee)=>(me?H:Pt)(X,Ee)-P);const T=1-Math.exp(-.01046*Math.min(90,e-la));la=e;const{angle:L,range:E}=oc;W.position.set(V+E*Math.cos(L)*Math.sin(J),P+E*Math.sin(L),B+E*Math.cos(L)*Math.cos(J));const U=Jc(jt,V,B,E);Ko+=(U-Ko)*T,Math.abs(Ko-U)<.001&&(Ko=U);const j=Ze?-u.angle*Math.PI/180:0,Z=_?0:Ze&&wr?1.6-no(u.mode)[0]/2:Ze?dx(J-j,E*Math.cos(L),le/ee,no(u.mode)[0],u.mode==="bus"?3.37:no(u.mode)[1],u.mode==="bus"?.34:.65):0;ie?(we==null||we.update(e,V,B,J,zm,iw,nw,oe?go:null,eo),er&&we&&(we.walkTo(er,"2",oe),er=void 0),W.position.set(V,Pt(V,B)+1.7,B),W.rotation.set(oa,J,0,"YXZ")):i?(W.position.copy(ne),W.rotation.set(-re,J,0,"YXZ")):_?W.lookAt(V+_.aim.x,P+_.aim.y,B+_.aim.z):W.lookAt(V+Math.sin(j)*Z,P+(Ze?1.35:ce?u.mode==="ferry"?4.1:1.8:Ko),B+Math.cos(j)*Z),ce&&(Zs||br)&&(bs.setFromQuaternion(W.quaternion,"YXZ"),bs.y+=Zs,bs.x=Ke(bs.x+br,-1.52,1.52),W.quaternion.setFromEuler(bs)),W.updateMatrixWorld(),ke==null||ke.mark(4);const G=l&&D>850&&e>6500?640:180;if(qa!==1&&e-Ha>G){const X=Av(e,V,B,D,me?u:null,p,i?W:null,me&&_&&u&&!ot?go(u.id,oe):null,eo);b7(V,B,Jt,Q?D:Math.min(D,$o-1),W,ge,X),Pv(e),Ha=e}ke==null||ke.mark(5);const N=_?Math.atan2(W.position.x-V-_.aim.x,W.position.z-B-_.aim.z):J;C("#north svg").style.transform="rotate("+(N+Zs)+"rad)";const fe=Q||re>1.5?"3D":"2D";C("#tilt").textContent!==fe&&(C("#tilt").textContent=fe);let Ct=E*.828/ee,Tt=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(X=>X/Ct>45)||1e3;const vt=Math.round(Tt/Ct)+"px";C("#scale").style.width!==vt&&(C("#scale").style.width=vt);const Zt=Tt<1e3?Tt+" m":Tt/1e3+" km";C("#scale").textContent!==Zt&&(C("#scale").textContent=Zt),Q||ke==null||ke.gpu();let _a,ko;if(!Q){Y5(Lt,V,B,E,W.position),rp(Lt.x,Lt.z,Lt.range),am(Lt.x,Lt.z,Lt.range,Lc),ws.setFromProjectionMatrix(Z7.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));const X=c5(W,D,Jt,e),Ee=oe&&(!nt||nt==="bus")&&!ot;Ee&&ho.openBuses.length&&!wt.loading&&!(wt.retry>e)&&(wt.loading=!0,je(async()=>{const{transfers:I}=await import("./bus-transfer-LKgE9X4D.js");return{transfers:I}},__vite__mapDeps([43,4,2,5])).then(({transfers:I})=>{wt.update=I()}).catch(()=>{wt.loading=!1,wt.retry=performance.now()+6e4})),wt.online=oe,wt.filter=nt,wt.vehicles=h,wt.time=eo,wt.update&&(wt.live=Ee,wt.open=ho.openBuses,wt.stops=Qt),ko=Cy(Lt.x,Lt.z,Lt.range,e*.001,W.position,void 0,ws,X,wt,Nt==null?void 0:Nt.prepareCrowd(e,oe));const Y=ie&&Math.abs(W.position.y-H(V,B)-1.7)<1;if(Y){const I=e-o1,K=I>0&&I<250?1e3/I:0;So.vx=(V-So.px)*K,So.vz=(B-So.pz)*K,So.vx**2+So.vz**2>36&&(So.vx=So.vz=0),So.px=V,So.pz=B,o1=e,ko.push(So)}else o1=-1/0;_a=om(Lt.x,Lt.z,Lt.range,e*.001,h,W.position,ko,ws,X,l?1/o:0),Y&&ko.pop(),wt.cars=_a}$7(e,W,Se,M,Q,_a,ko,M&&u,ao==null?void 0:ao.nextStop,Nt),Q||p6(Lt.x,Lt.z,Lt.range,Jt,ge.domElement.height,W.position),Q||p5(ge,qe,V,B,D,Oc()||qa===1),ke==null||ke.mark(6);const Ca=St&&!M&&!b&&!x&&_;if(ig(ge,qe,Ca?V+_.aim.x:V,Ca?B+_.aim.z:B,D,Jt,e,!qa&&me&&u&&!Q&&u.mode!=="metro",!!Ca),ho.instruments(M||(u==null?void 0:u.mode)==="train"&&D<105?u:null,p,v*.25,g==null?void 0:g.label),ho(h,nt,u,V,B,D,M,W,Q,ce||dd||ee<=650),B7(!ce&&p&&Rm(u)?p:null,u&&ea[u.mode],ge.domElement.height/ee),qa&&++qa>2&&(qa=0),ke==null||ke.mark(7),d||Ja.update(e,Se,oe,Q,V,B),Q)Nt==null||Nt.update(e,null,oe,!0),ei(V,B,D,J,le,ee,!0);else{g5(h,nt,V,B),(ts=$==null?void 0:$.water)==null||ts.call($,e,Se),X7(W,e*.001),qg(ge,qe,W,D,Jt,e,ce&&(u==null?void 0:u.mode)==="ferry"),f5(ge,qe,ho.mirror),_y();const X=o<=12&&D>850&&e>5500;Ou(ge,W);const Ee=fi!==void 0&&D<2300&&Math.abs(D-fi)<=.002*fi,Y=(fi!==void 0?Ee:Dt.active||e-km<55)&&!me&&Ye===null&&D>850,I=!ge.sceneSamples&&D>=22&&o>=30,K=!X&&(D>850||I)&&e>5500&&!me&&Ye===null&&!Dt.active&&!at&&!At.size;Nt==null||Nt.update(e,(M||Ca)&&!b?u:null,oe,!1,ws,_a,!nt||nt==="bus"?h:null);try{B5(ge,qe,W,Jt,X?e:0,Y?e:0,K?e:0,D>850?100:46)}finally{Nt==null||Nt.hide()}}if(fi=void 0,ke==null||ke.mark(8),pw(p,u,h),de&&(!ie||Me||!C("#finder").hidden||!C("#source").hidden?de.close():de.running&&de.frame(V,B,_e,Wa,x7(V,B)&&(!wa||!!It))),$!=null&&$.active&&$.frame(e),ke==null||ke.mark(9),ke==null||ke.finish(Q,D,V,B),e>2700&&!Q){const X=Kl.sample(e,o<60);X!==Jt&&!Gt()&&(Jt=X,mm())}if(++c1&&e-f1>1e3){const X=Math.round(c1*1e3/(e-f1));o>=60&&P4(X,oe),C("#fps").textContent=X+" FPS"+(o<=15?" · idle":""),e>1500&&(!Jl||!m0||!Ec)&&!Q&&((Wn=window.requestIdleCallback)==null||Wn.call(window,ew)),!In&&e>5e3&&X>=11&&o===12&&D<1750&&!Q&&!Gt()&&Cv(V,B,D,()=>!document.hidden&&!Gt()&&Ye===null&&!me&&!Q),c1=0,f1=e,C("#finder").hidden||(C("#results").children.length?be==null||be.refreshSaved():cf())}requestAnimationFrame(y0)}let x0;!of&&!Pa&&!ta&&(Ic==="day"||Ic==="night")&&(x0=je(async()=>{const{preset:e}=await import("./places-bvXgKc6q.js");return{preset:e}},[]).then(({preset:e})=>{const t=e(He.get("view"),sm,rm,lm,le,ee);Lr(...t.slice(1)),D=se,Ko=Jc(jt,V,B,D)}).catch(()=>console.warn("Camera preset unavailable")));const rh=z3();(x0?Promise.all([x0,rh]):rh).then(mw);function mw(){var o;const e=He.get("stop"),t=He.get("appUpdate");t&&ff().then(()=>be==null?void 0:be.recover(t)),e&&(e==="nearby"||new RegExp("^\\p{L}{1,2}\\d{4}(?:-\\d{7})?$","u").test(e))&&!of&&!ta&&!Pa&&(C("input").value=e,C("#finder").hidden=!1,cf()),U7()&&ho.prepareOpening(),ge.extensions.has("KHR_parallel_shader_compile")&&Yc(ge,qe,W,Jt),(o=window.requestIdleCallback)==null||o.call(window,()=>{!document.hidden&&!Gt()&&ho.warmCabins()}),Ry(Et,ho.openingLandmarks),Og(Et),requestAnimationFrame(n=>{y0(n),Lh(),setTimeout(()=>{i0=Qv(Et)},0),setTimeout(()=>{Et.add(Hv())},0)})}export{Vt as A,T4 as B,Yi as C,_n as D,j2 as E,vx as F,gx as G,Qe as H,y6 as I,zr as J,bw as K,ww as L,Sw as M,Cw as N,ya as O,zw as P,kw as Q,Pr as R,i6 as S,n6 as T,t6 as U,o6 as V,Qx as W,r6 as X,je as _,Ae as a,Pe as b,A3 as c,jn as d,xe as e,q as f,kr as g,H as h,Eh as i,Ce as j,W5 as k,Sa as l,Pw as m,Qt as n,Uh as o,vc as p,s3 as q,A7 as r,Aw as s,bh as t,mt as u,Tg as v,_w as w,T1 as x,I3 as y,Mw as z};
