const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/harbour-layer-CMvzqERX.js","assets/ais-feed-CrXzDH7w.js","assets/core-p8pmgOef.js","assets/doorway-CRt2HVUV.js","assets/three-DsUvJ50G.js","assets/vehicle-model-BB9quXQa.js","assets/market-front-CEDlarTw.js","assets/temporal-BJiwYtHD.js","assets/ortho-stream-mQNGl8Kn.js","assets/street-sound-CZxqE9dK.js","assets/traffic-ahead-Drue_1nf.js","assets/harbor-meshes-DdzKCiC1.js","assets/mesh-sphere-DSP8yTmR.js","assets/landmark-meshes-Bu3THBvN.js","assets/facade-close-Cb1P5ee4.js","assets/vehicle-radio-tHt0wc85.js","assets/overview-Dth296le.js","assets/overview-B-YMMjus.css","assets/ride-exit-D4NkFOI7.js","assets/boarding-B1zrVEIk.js","assets/central-platforms-BSLVLBCN.js","assets/stop-search-BkRH7C2M.js","assets/ride-exit-CGxFegrA.css","assets/departures-DlTKLVXu.js","assets/service-notices-B_fTOWTd.js","assets/api-client-DMAoOXTe.js","assets/service-notices-UTZAuSDg.css","assets/transit-endpoint-Dm1_vx67.js","assets/stop-register-DWJDTYJO.js","assets/walk-hud-BJ7cxt9e.js","assets/walk-hud-BIJhgkvg.css","assets/touch-stick-B5GPg4uH.js","assets/touch-stick-mHNZr24E.css","assets/rail-board-BoZnyiXk.js","assets/rail-board-DDWPKHB8.css","assets/finder-CnUGILoh.js","assets/places-bvXgKc6q.js","assets/map-pin-BCLdbrhE.js","assets/finder-BPd3GY0E.css","assets/recorder-DGiTorHL.js","assets/recorder-2Zk5ibc7.css","assets/excursions-eU5AZGRa.js","assets/excursions-DpbRK_QY.css","assets/bus-transfer-ClQ5CCtz.js"])))=>i.map(i=>d[i]);
import{c as Le,W as Am,S as vl,U as gl,t as Pm,r as ye,a as Wa}from"./three-DsUvJ50G.js";import{cv as bo,b as go,K as Ct,ai as Cc,am as Tc,aa as Te,an as Me,ac as he,a8 as O,aN as _m,M as xe,a9 as $t,cj as Ni,g as F,au as Lc,cb as ro,V as Vt,a as lo,ct as Ne,ap as d0,cp as u0,D as ft,I as Zo,a0 as sh,bc as $i,az as Mo,L as Fn,cE as Cm,cF as Tm,b0 as xo,cg as $e,C as ut,cx as Yt,ci as Lm,cG as Im,ax as h0,a_ as Io,cf as Ot,cH as Un,cI as Dm,ab as ge,cr as Kt,cJ as Ic,cK as Oe,cs as dt,cL as Em,ck as Ii,cz as Rm,cy as rh,cl as Fm,cM as Dc,cu as Di,b3 as Um,cq as qn,cN as Ga,cO as qm,aX as lh,cP as jm,ch as Do,f as Vm,aj as Bm,bN as Wm,ah as ch,ca as Nm,cQ as fh,cR as dh,c2 as $m,S as uh,cS as Om,aW as p0,cT as Gm,cU as m0,cC as md}from"./core-p8pmgOef.js";import rt from"/hsl-3d/assets/data-37f34bf4ba5de062af662eca.js";import{s as lt,e as xn,d as Rs,u as At,c as Xm,o as Hm,h as Ym,w as Km,p as Hl,t as Ei,f as os,g as Zm,j as Qm,k as as,r as vd,i as Jm,m as e4,n as t4,q as o4,v as gd,x as a4,y as ha,l as n4,z as i4,A as s4,B as no}from"./vehicle-model-BB9quXQa.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const r4="modulepreload",l4=function(e){return"/hsl-3d/"+e},yd={},Ue=function(t,o,n){let a=Promise.resolve();if(o&&o.length>0){let r=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=r(o.map(f=>{if(f=l4(f),f in yd)return;yd[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${u}`))return;const c=document.createElement("link");if(c.rel=d?"stylesheet":r4,d||(c.as="script"),c.crossOrigin="",c.href=f,l&&c.setAttribute("nonce",l),document.head.appendChild(c),d)return new Promise((h,m)=>{c.addEventListener("load",h),c.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${f}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return a.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})};function c4(e,t,o,n,a=()=>Ue(()=>import("./harbour-layer-CMvzqERX.js").then(i=>i.b),__vite__mapDeps([0,1,2]))){const[i,r]=o(60.16,24.96);let s,l,f,d=!1,u=1/0,c=0;function h(){var x;return(x=s==null?void 0:s.dismiss)==null?void 0:x.call(s)}function m(x,w,b,M){return s==null?void 0:s.inspect(t,x,w,b,M)}function p(x){return h(),d=!1,u=1/0,s??(s=x(e,o)),s.explicit=s.panel=!0,s}function g(){s==null||s.dispose(),s=null,u=1/0}function v(){d=!0,g()}function y(x,w,b,M,S,A){if(d)return;const z=(S-i)**2+(A-r)**2,k=!M&&z<(s?7200**2:4700**2);if(f=k&&b,!s){if(!k||!b||l||x<c||x<6e3)return;l=a().then(({harbourLayer:P})=>{f&&!d&&!s&&(s=P(e,o)),n()}).catch(()=>{c=performance.now()+6e4}).finally(()=>{l=null});return}if(s.panel||k&&(b||s.explicit))u=1/0;else if(u===1/0)u=x+3e4;else if(x>=u)return g();M?h():s.update(t,w)}return{enable:p,off:v,update:y,inspect:m,dismiss:h}}function hh(e,t,o=document,n=window){let a=!1,i=!1,r=!1;function s(){const l=a||i||o.hidden;r!==l&&(r=l,r?e():t==null||t())}o.addEventListener("visibilitychange",s),o.addEventListener("freeze",()=>{a=!0,s()}),o.addEventListener("resume",()=>{a=!1,s()}),n.addEventListener("pagehide",()=>{i=!0,s()}),n.addEventListener("pageshow",()=>{i=!1,s()}),s()}const Yl=[2558.06,2825.84],v0=Math.atan2(.0609,.99814),xd=Math.cos(v0),wd=Math.sin(v0);function ph(e,t){const o=e-Yl[0],n=t-Yl[1];if(Math.abs(o)>6||n<-5||n>24)return-1/0;const a=Math.abs(o*xd+n*wd),i=n*xd-o*wd;if(i<-4||i>23.2||a>3.42)return-1/0;if(i<-.4||i>19.85)return 1/0;if(i<6.13)return 9.5;const r=2.45-.4;return a<r?6.04+Math.sqrt(r*r-a*a):-1/0}const mh=863.6,vh=898.6,Kl=.974,Zl=.2266,aw=[[15.8,36,55],[-11.8,-2.5],[73,86],[-25]];function nw(e,t){for(const o of e){const n=o===-25?-29:o<0||o>70?-17:3,a=o===-25?128:o<0||o>70?76:55;for(let i=n;i<=a;i+=17){const r=o===-11.8?o+Math.max(0,i-34)*.05:o;t(mh+Kl*r+Zl*i,vh-Zl*r+Kl*i)}}}function f4(e,t){if(e<-393||e>-250||t<-2817||t>-2686)return!1;const o=e+1216-mh,n=t+3648-vh,a=o*Kl-n*Zl,i=o*Zl+n*Kl;return a>-27&&a<88.5&&i>-44&&i<57}const d4=new Set(["loads","touch","walk","fly","search","watch","planner","route","no_route","route_error","ride","bus","tram","train","ferry","photo","album","derby","spotting","lost","quiz","inspect","print","music","radio","skyline_under_2s","skyline_2_to_5s","skyline_over_5s","active_under_30","active_30_to_49","active_50_plus","live","context_lost","script_error"]),g0=!navigator.webdriver&&location.origin==="https://jussisaurio.github.io",Ql="hsl-counts-off",a1=navigator.globalPrivacyControl===!0||navigator.doNotTrack==="1";function Ec(){try{return g0&&!a1&&!localStorage.getItem(Ql)}catch{return!1}}let da=Ec(),n1;const bd=new Set,bi=new Set;function io(e){!da||!d4.has(e)||bd.has(e)||(bd.add(e),bi.add(e),n1??(n1=setTimeout(i1,15e3)))}function i1(){if(clearTimeout(n1),n1=void 0,!bi.size||!Ec())return;const e=JSON.stringify([...bi].sort());bi.clear(),fetch("https://hsl-3d-journey.hsl3d.workers.dev/api/counts?api=1",{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:!0,body:e}).catch(()=>{})}g0&&(io("loads"),matchMedia("(pointer:coarse)").matches&&io("touch"),document.addEventListener("visibilitychange",()=>{document.hidden&&i1()}),window.addEventListener("pagehide",i1),window.addEventListener("error",()=>io("script_error")),document.addEventListener("webglcontextlost",()=>io("context_lost"),!0),document.addEventListener("click",e=>{var o,n;const t=(n=(o=e.target).closest)==null?void 0:n.call(o,"#excursion .trip-row");t&&io(t.dataset.go)},!0),window.addEventListener("storage",e=>{(e.key===Ql||e.key===null)&&(da=Ec(),da||bi.clear())}));let Md=!1;function u4(e,t){if(!da||(t&&io("live"),Md||document.hidden||performance.now()<3500))return;const o=performance.getEntriesByName("hsl-skyline")[0];o&&(Md=!0,io(o.startTime<2e3?"skyline_under_2s":o.startTime<5e3?"skyline_2_to_5s":"skyline_over_5s"),io(e<30?"active_under_30":e<50?"active_30_to_49":"active_50_plus"))}function h4(e){if(!g0)return;const t=document.createElement("button"),o=document.createElement("small");function n(){t.textContent="Usage counts · "+(da?"On":a1?"Off by browser":"Off"),t.setAttribute("aria-pressed",String(da))}t.disabled=a1,t.onclick=()=>{try{da?localStorage.setItem(Ql,"1"):localStorage.removeItem(Ql),da=Ec(),da?io("loads"):bi.clear(),n()}catch{t.disabled=!0}},n(),o.textContent="We count loads, features, speed and errors. A daily secret helps estimate distinct IPs without saving addresses or individual hashes. We keep totals for 30 days.",e.append(t,o)}const zd=36e5,p4=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let kd;const rn=new Map;function y0(e){const t=Math.floor(e/zd);if(!rn.has(t)){kd??(kd=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"}));let o,n;for(const a of kd.formatToParts(t*zd))a.type==="weekday"&&(o=p4.indexOf(a.value)),a.type==="hour"&&(n=Number(a.value));rn.size>=24&&rn.delete(rn.keys().next().value),rn.set(t,{hour:t,day:o,h:n})}return rn.get(t)}function m4(e){const{h:t}=y0(e),o=n=>String(n).padStart(2,"0");return o(t)+":"+o(Math.floor(e/6e4)%60)+":"+o(Math.floor(e/1e3)%60)}function gh(e){for(const t of e)rn.set(t.hour,t)}const s1=[];function Zs(e){let t=!0;function o(){t&&(e(),t=!1)}return s1.push(o),o}function yh(){if(!s1.length)return;const e=()=>{s1.shift()(),yh()};globalThis.requestIdleCallback?requestIdleCallback(e,{timeout:100}):setTimeout(e,0)}const U={value:!1};var eh;const An=new URLSearchParams((eh=globalThis.location)==null?void 0:eh.search).has("sunset"),x0=An?[-.68,.145,-.733]:[.72,1,.54],w0=`normalize(vec3(${x0.map(e=>e.toFixed(3)).join(",")}))`,b0=An?w0:"vec3(.53517,.743294,.401379)",xh=An?`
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
`:"";class v4 extends bo{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const It=new v4;let r1=0;function Rc(){r1++}It.addEventListener("childadded",Rc);It.addEventListener("childremoved",Rc);const g4=24;function wh(){return U.value?18:34}const Ro=new F;function y4(e,t,o,n,a){const i=e.matrixWorld.elements,r=e.projectionMatrix.elements,s=1/r[0],l=1/r[5],f=Math.abs(i[9])+Math.abs(i[1])*s+Math.abs(i[5])*l;Ro.subVectors(e.position,t);const d=Math.abs(Ro.x*i[0]+Ro.y*i[1]+Ro.z*i[2]),u=Math.abs(Ro.x*i[4]+Ro.y*i[5]+Ro.z*i[6]),c=Math.abs(Ro.x*i[8]+Ro.y*i[9]+Ro.z*i[10]),h=(e.position.y-150)/f-c;return Math.max(o*(d/s+c),n*(u/l+c))<2*(a-2)*h}function x4(){}function w4({child:e}){e.updateMatrixWorld(!0),Rc()}function b4(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=x4,e.addEventListener("childadded",w4),e.addEventListener("childremoved",Rc)}let pe;function M4(){const e=new go(1,1,{depthTexture:new Cc(1,1,Tc),minFilter:Ct,magFilter:Ct}),t=new Te;t.setAttribute("position",new Me([-1,-1,0,3,-1,0,-1,3,0],3));const o=new he(t,new O({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new $t},border:{value:0},cubic:{value:!1},toOld:{value:new xe},toNew:{value:new xe},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:_m}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new xe,view:new xe,stamp:-1/0,lens:new Lc,eye:new F,orientation:new Ni,previous:new xe,current:new xe,remaining:0}}function z4(e){pe!=null&&pe.borrowed&&pe.full===e&&(pe.version=-1)}function yl(e,t,o,n,a=null,i=!1,r=490){var z;pe||(pe=M4(),t.add(pe.copy));const{copy:s,target:l,projection:f,view:d}=pe,{width:u,height:c}=e.domElement,h=s.material.uniforms,m=!!a&&i,p=a?i?wh():0:U.value?0:g4,g=u+2*p,v=c+2*p,y=a?u:g,x=a?c:v,w=pe.full===a&&pe.day===U.value&&pe.version===r1&&pe.border===p&&l.width===y&&l.height===x&&f.equals(o.projectionMatrix)&&n>=pe.stamp,b=w&&d.equals(o.matrixWorldInverse),M=p?pe.lens:o;if(p&&!b){M.copy(o,!1);const k=M.projectionMatrix.elements;k[0]*=u/g,k[5]*=c/v,k[8]*=u/g,k[9]*=c/v,M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),pe.current.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)}const S=i&&o.position.y>=500&&!((z=o.view)!=null&&z.enabled)&&(!!a||!U.value),A=S&&w&&!b&&pe.remaining>0&&n-pe.stamp<37&&Math.abs(pe.orientation.dot(o.quaternion))>.99999999&&pe.eye.distanceTo(o.position)*c*o.projectionMatrix.elements[5]<(a?2*(p-2):40)*(o.position.y-150)&&y4(o,pe.eye,u,c,p);if(h.fresh.value=!A,h.border.value=p,h.cubic.value=m&&U.value,A)pe.remaining--,h.toOld.value.multiplyMatrices(pe.previous,pe.current.invert()),h.toNew.value.copy(h.toOld.value).invert();else if(!b||n-pe.stamp>=r){pe.borrowed=m,pe.border=p,l.setSize(y,x),h.inverseSize.value.set(1/g,1/v),pe.remaining=S?2:0,pe.eye.copy(o.position),pe.orientation.copy(o.quaternion),pe.previous.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),pe.full=a,pe.day=U.value,pe.stamp=n,pe.version=r1,f.copy(o.projectionMatrix),d.copy(o.matrixWorldInverse);try{e.setRenderTarget(a||l),e.render(It,M),a&&!m&&(e.setRenderTarget(l),h.image.value=a.texture,h.depths.value=a.depthTexture,s.visible=!0,e.render(s,o))}catch(k){throw pe.version=-1,k}finally{e.setRenderTarget(a),s.visible=!1,h.image.value=l.texture,h.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(l),h.image.value=a.texture,h.depths.value=a.depthTexture,s.material.uniformsNeedUpdate=!0),It.visible=!1,s.visible=!0;try{return e.render(t,o),m?l:a}finally{It.visible=!0,s.visible=!1}}const l1="/detail-index.pack",k4="/detail-compact.pack";function S4(e){return typeof e=="string"&&(e.startsWith("/city/walls/")||e.startsWith("/city/openings/")||e.startsWith("/roofs/survey/")||e.startsWith("/city/detail/")&&!e.endsWith(".json"))}function bh(e,t,o=l1){let n;return function(){return n??(n=t(o).then(async i=>{if(!i.ok)throw Error("Detail index HTTP "+i.status);const r=await i.json();Object.assign(e,r)}).catch(i=>{throw n=void 0,i}))}}var th;const Fs=((th=rt)==null?void 0:th[l1])&&bh(rt,()=>Ce(Le()?k4:l1));function A4(){Fs==null||Fs().catch(()=>{})}function vr(e){return!rt||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(rt[e]??e.slice(1))}let Mh=!0;queueMicrotask(()=>{Mh=!1});async function Ce(e,t){var a,i;Mh&&await Promise.resolve(),Fs&&!rt[e]&&S4(e)&&((a=t==null?void 0:t.signal)==null||a.throwIfAborted(),await Fs(),(i=t==null?void 0:t.signal)==null||i.throwIfAborted());const o=vr(e),n=await globalThis.fetch(o,t);return!rt||!n.ok||o===e||!o.endsWith(".pack")?n:new Response(n.body.pipeThrough(new DecompressionStream("gzip")))}const Ss=96,sf=Ss;function zh(e,t=5,o,n){const a=o?o.length:e.length/t,i=n??new Float32Array(Math.ceil(a/sf)*6);for(let r=0,s=0;r<a;r+=sf){let l=1/0,f=1/0,d=1/0,u=-1/0,c=-1/0,h=-1/0;for(let m=r,p=Math.min(r+sf,a);m<p;m++){const g=(o?o[m]:m)*t;l=Math.min(l,e[g]),u=Math.max(u,e[g]),f=Math.min(f,e[g+1]),c=Math.max(c,e[g+1]),d=Math.min(d,e[g+2]),h=Math.max(h,e[g+2])}i[s++]=l-.1,i[s++]=f-.1,i[s++]=d-.1,i[s++]=u+.1,i[s++]=c+.1,i[s++]=h+.1}return i}function P4(e,t=!1,o,n=!1){const a=t?o??new Int8Array(e.length/5*4):o??new Float32Array(e.length/5*3);for(let i=0,r=0;i<e.length;i+=15){const s=e[i+5]-e[i],l=e[i+6]-e[i+1],f=e[i+7]-e[i+2],d=e[i+10]-e[i],u=e[i+11]-e[i+1],c=e[i+12]-e[i+2],h=l*c-f*u,m=f*d-s*c,p=s*u-l*d,g=Math.sqrt(h*h+m*m+p*p)||1,v=t?Math.round(127*h/g):h/g,y=t?Math.round(127*m/g):m/g,x=t?Math.round(127*p/g):p/g;for(let w=0;w<(n?1:3);w++)a[r++]=v,a[r++]=y,a[r++]=x,t&&(a[r++]=0)}return a}const Sd=827085640,_4=843862856,Ad=860640072,C4=877417288,rf=128,Pd=Uint16Array.from({length:216},(e,t)=>512|t%6|Math.floor(t/6)%6<<3|Math.floor(t/36)<<6);function T4(e,t=0,o){const n=new Uint8Array(e,t),a=new DataView(e,t);if(n.length<8&&!t)return e;const i=a.getUint32(0,!0),r=i===C4;if(!r&&i!==Ad&&i!==_4&&i!==Sd){if(t)throw Error("Missing survey stream");return e}const s=a.getUint32(4,!0);if(!s||s%3||s>(r?1.5:.5)*n.length)throw Error("Invalid survey size");const l=new Uint32Array(new ArrayBuffer(s*20),0,s*5),f=new Float32Array(l.buffer),d=new Float32Array(2),u=new Float32Array(2);let c=8;for(const h of[0,3]){const m=h===0?3:2,p=a.getUint32(c,!0),g=a.getUint32(c+4,!0);c+=8;const v=h===3&&(r||i===Ad),y=c+g;let x=y+(v?6*p+8*Math.ceil(p/rf):p*m*4);if(p>s||x>n.length)throw Error("Truncated survey");const w=new Uint32Array(p);let b=0,M=c,S=1;if(r&&(c+=s/3,c>y))throw Error("Truncated survey tags");if(r&&!h){let z=0,k=0,P=0;for(let L=0;L<l.length;L+=15){let _=Pd[n[M++]];if(!_)throw Error("Invalid survey tags");for(let T=L;T<L+15;T+=5,_>>>=3){const E=_&7;if(E){let B=T-E*5;if(E===5){let N=0,J=0,X;do{if(c>=y||J>21)throw Error("Invalid survey code");X=n[c++],N|=(X&127)<<J,J+=7}while(X&128);if(!N||N>b)throw Error("Invalid survey reference");B=w[b-N]}else if(B<0)throw Error("Invalid recent corner");l[T]=l[B],l[T+1]=l[B+1],l[T+2]=l[B+2]}else{if(b>=p)throw Error("Missing survey literal");const B=y+b;z=z+lf(n,B,p)|0,k=k+lf(n,B+4*p,p)|0,P=P+lf(n,B+8*p,p)|0,l[T]=z,l[T+1]=k,l[T+2]=P,w[b++]=T}}}if(b!==p||c!==y)throw Error("Invalid survey dictionary");c=x;continue}const A=new Uint32Array(m);for(let z=h;z<l.length;z+=5){let k=5,P;if(r){if(S===1&&(S=Pd[n[M++]],!S))throw Error("Invalid survey tags");k=S&7,S>>>=3}let L=-1;if(k===5){let _=0,T=0;do{if(c>=y||T>21)throw Error("Invalid survey code");P=n[c++],_|=(P&127)<<T,T+=7}while(P&128);if(_>b||r&&!_)throw Error("Invalid survey reference");_&&(L=w[b-_])}else if(k&&(L=z-5*k,L<h))throw Error("Invalid recent corner");if(L>=0)l[z]=l[L],l[z+1]=l[L+1],m===3&&(l[z+2]=l[L+2]);else{if(b>=p)throw Error("Missing survey literal");if(v){if(b%rf===0){const _=y+6*p+8*(b/rf);d[0]=a.getFloat32(_,!0),d[1]=a.getFloat32(_+4,!0)}for(let _=0,T=y+b;_<2;_++,T+=3*p){const E=n[T]|n[T+p]<<8,B=E>>>1^-(E&1);let N=n[T+2*p];if(N===255){N=0;let J=0;do{if(x>=n.length||J>28||(P=n[x++],J===28&&P>15))throw Error("Invalid atlas correction");N|=(P&127)<<J,J+=7}while(P&128)}f[z+_]=u[_]+B*d[_],l[z+_]+=N>>>1^-(N&1),u[_]=Number.isFinite(f[z+_])?f[z+_]:0}}else for(let _=0,T=y+b;_<m;_++,T+=4*p){const E=n[T]|n[T+p]<<8|n[T+2*p]<<16|n[T+3*p]<<24;i===Sd?l[z+_]=E:l[z+_]=A[_]=A[_]+(E>>>1^-(E&1))}w[b++]=z}}if(b!==p||c!==y)throw Error("Invalid survey dictionary");c=x}if(c!==n.length)throw Error("Unexpected survey bytes");return l.buffer}function lf(e,t,o){const n=e[t]|e[t+o]<<8|e[t+2*o]<<16|e[t+3*o]<<24;return n>>>1^-(n&1)}const L4=843338568,_d=96;async function I4({source:e},t){const o=await e.arrayBuffer();if(o.byteLength<_d)throw Error("Short detail header");const[n,a,i,r]=new Uint32Array(o,0,4),s=_d;if(n!==L4||i>1||!a||a%3||r!==Math.ceil(a/96)*6||s+8>o.byteLength||new DataView(o).getUint32(s+4,!0)!==a)throw Error("Invalid compiled detail");const l=new Float64Array(o,16,10);if(!l.every(Number.isFinite)||l[9]<0)throw Error("Invalid detail bounds");const f=new Float32Array(T4(o,s),0,a*5),d=zh(f);return{vertices:f,normals:P4(f),boxes:d,bookshop:!!i,min:[l[0],l[1],l[2]],max:[l[3],l[4],l[5]],center:[l[6],l[7],l[8]],radius:l[9]}}let Gn,D4=0,cf=!1;const Xn=new Map;function wa(e,t={},o){async function n(){const a=o&&await I4(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:a}:i}return cf||typeof Worker>"u"?n():new Promise((a,i)=>{const r=()=>n().then(a,i);if(!Gn){try{Gn=new Worker(new URL("/hsl-3d/assets/decode-map.worker-BDBPBNTJ.js",import.meta.url),{type:"module"})}catch{cf=!0,r();return}Gn.onmessage=({data:{id:l,image:f,mesh:d,error:u}})=>{const c=Xn.get(l);Xn.delete(l),u?c.reject(new Error(u)):c.resolve(d?{image:f,mesh:d}:f)},Gn.onerror=()=>{cf=!0,Gn.terminate();for(const l of Xn.values())l.fallback();Xn.clear()}}const s=++D4;Xn.set(s,{resolve:a,reject:i,fallback:r});try{Gn.postMessage({id:s,source:e,options:t,page:o})}catch{Xn.delete(s),r()}})}async function kh(e,t){const o=await Ce(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const n=await wa(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(n.close(),t.throwIfAborted()),n}const Mi=[];let Sh=-1/0,Cd=-1/0,Td=-1/0;function Qs(e){Sh=e+85}function Gt(e=performance.now()){return e<Sh}function E4(e=performance.now()){return Fc(e)||Gt(e)&&e<Td?!0:(Td=e+330,!1)}function c1(e){const t=Mi[0];if(!t.opening&&Fc(e)||Gt(e)&&e-Cd<t.interval){requestAnimationFrame(c1);return}Cd=e,Mi.shift().resolve(),Mi.length&&requestAnimationFrame(c1)}function gt(e=125,t=!1){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(o=>{const n={resolve:o,interval:e,opening:t};t?Mi.unshift(n):Mi.push(n),Mi.length===1&&requestAnimationFrame(c1)})}let M0=-1/0,Js=-1/0;function Ah(e){Qs(e),e-Js>120&&(M0=e),Js=e}function Fc(e=performance.now()){return e-Js<100&&e-M0<720}function Uc(e=performance.now()){return e-Js<2800}function R4(e=performance.now()){return e-Js<620&&e-M0<1450}function ba(e,t,o,n=4){const a=new ro,i=new AbortController;a.flipY=!1,a.anisotropy=n,a.addEventListener("dispose",()=>{var s;i.abort(),(s=a.image)==null||s.close()});async function r(){const s=await Ce(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await wa(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await gt(),i.signal.aborted){l.close();return}a.image=l,a.needsUpdate=!0,o==null||o(a)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),a}const F4=[1,2,0,3,4,5,0,2,3,4,0,5,2,3,0,4,5,1];function U4(e){let t,o=1/0,n=1/0,a=0;for(let i=0;i<e.length;i+=8){if(e[i]>=0)continue;const r=~e[i]&3,s=e[i+1],l=e[i+3];let f;if(r===1)f=F4[Math.round((1045.781-l)/3.6465)];else{if(r===2||e[i+6]<1.65||e[i+7]<2.3||(s-o)**2+(l-n)**2<6.2**2)continue;f=6+Math.abs(Math.round(s*13+l*7))%3,f===a&&(f=f===8?6:f+1),a=f,o=s,n=l}f&&(t??(t=new Uint8Array(e.length/8)),t[i/8]=f)}return t}let Ld=0,ff;const df={value:null};function q4(e){Ld++||(ff=ba("/city/prints.webp",!1,o=>{df.value=o})),e.uniforms.prints=df;function t(){e.removeEventListener("dispose",t),--Ld||(ff.dispose(),ff=df.value=null)}e.addEventListener("dispose",t)}const Ir=32,Dr=[87,73,78,1];function Ph(e){if(!(e.byteLength%Ir))return new Float32Array(e);const t=new Uint8Array(e);if(t.length%Ir!==Dr.length||Dr.some((a,i)=>t[i]!==a))throw Error("Invalid window tile");const o=new Uint8Array(t.length-Dr.length);let n=Dr.length;for(let a=0;a<Ir;a++){let i=0;for(let r=a;r<o.length;r+=Ir)o[r]=i+=t[n++]}return new Float32Array(o.buffer)}const j4=10.68,V4=`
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
}`;function _h(e,t){let o=0;for(let n=0;n<e.length;n+=8){const a=n+t,i=e[a],r=e[a+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(n!==o&&e.copyWithin(o,n,n+8),o+=8)}return e.subarray(0,o)}const uf=e=>Math.abs(Math.sin(e)*43758.5453)%1;function B4(e,t,o){return[uf(e*7+t*13+o*2),.21+.65*uf(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),uf(o*7+e*3)]}const jn={paneImage:{value:null},panePlane:{value:new Vt},paneRect:{value:new Vt}},gr=`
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
`;function Na(e,t,o,n,a,i,r,s=1){const l=Math.hypot(o,n);o/=l,n/=l;const f=e*n-t*o;return{nx:o,nz:n,offset:e*o+t*n,left:f-a/2,right:f+a/2,bottom:i,top:r,density:s}}function Hn(e,t,o,n,a,i,r){const s=Math.sin(i),l=Math.cos(i);return Na(e+r*s,t+r*l,s,l,o,n,a,.72)}const W4=[Hn(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),Hn(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),Hn(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),Hn(140.26,395.51,11.12,8.02,19.01,.054,1.05),Hn(177.3,382.35,35,4.57,13.95,.054,.4445),Hn(107.08,386.46,27.56,5,13.35,.054,.2805),Na(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],f1=new Map;function er(e,t){t!=null&&t.length?f1.set(e,t):f1.delete(e)}function N4(e){const t=new Map;for(let n=0;n<e.length;n+=8){const[,a,i,r,s,l,f,d]=e.subarray(n,n+8),u=Na(a+.048*s,r+.048*l,s,l,f,i-d/2,i+d/2),c=Math.round(u.nx*2e3)+":"+Math.round(u.nz*2e3)+":"+Math.round(u.offset*10),h=t.get(c);if(!h){u.area=f*d,t.set(c,u);continue}h.left=Math.min(h.left,u.left),h.right=Math.max(h.right,u.right),h.bottom=Math.min(h.bottom,u.bottom),h.top=Math.max(h.top,u.top),h.area+=f*d}const o=[...t.values()];for(const n of o)n.density=Math.min(.83,n.area/((n.right-n.left)*(n.top-n.bottom)));return o}const Ch=new lo,Jl=new xe,ns=new F,ia=new Float64Array(24),$4=new Float64Array(24);function O4(e){Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Ch.setFromProjectionMatrix(Jl)}function G4(e,t){const{nx:o,nz:n,offset:a,left:i,right:r,bottom:s,top:l}=e,f=o*t.x+n*t.z-a;if(f<.38||f>104)return 0;const d=t.x*n-t.z*o;if(d<i-105||d>r+105||t.y>l+78)return 0;let u=ia,c=$4,h=8;ia[0]=ia[6]=i,ia[2]=ia[4]=r,ia[1]=ia[3]=s,ia[5]=ia[7]=l;for(const v of Ch.planes){const y=v.normal,x=y.x*n-y.z*o,w=v.constant+a*(y.x*o+y.z*n);let b=0,M=u[h-2],S=u[h-1],A=x*M+y.y*S+w;for(let k=0;k<h;k+=2){const P=u[k],L=u[k+1],_=x*P+y.y*L+w;if(A<0!=_<0){const T=A/(A-_);c[b++]=M+T*(P-M),c[b++]=S+T*(L-S)}_>=0&&(c[b++]=P,c[b++]=L),M=P,S=L,A=_}if(b<6)return 0;h=b;const z=u;u=c,c=z}let m=0,p,g;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let v=0;v<=h;v+=2){const y=u[v%h],x=u[v%h+1];ns.set(o*a+n*y,x,n*a-o*y).applyMatrix4(Jl),v&&(m+=p*ns.y-g*ns.x),p=ns.x,g=ns.y,e.lo=Math.min(e.lo,y),e.hi=Math.max(e.hi,y),e.min=Math.min(e.min,x),e.max=Math.max(e.max,x)}return Math.abs(m)*.125*e.density*(1-Ne.smoothstep(f,65,104))}function X4(e,t,o,n){const{nx:a,nz:i,offset:r}=o,s=a*t.x+i*t.z-r,l=t.x*i-t.z*a;e.position.set(t.x-2*s*a,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-a,-i),0);const f=.11+.06*(o.hi-o.lo),d=.11+.06*(o.max-o.min),u=o.lo-f,c=o.hi+f,h=o.max+d,m=o.min-d;n.set(u,m,1/(c-u),1/(h-m)),e.near=s+.21,e.far=s+480;const p=e.near/s;e.projectionMatrix.makePerspective((l-c)*p,(l-u)*p,(h-t.y)*p,(m-t.y)*p,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const Us=new Lc,Id=new F;Us.isGlazingCamera=!0;let d1,sa,hf,Dd=-1/0,Ed=-1/0,Rd=-1/0;const xl=new Vt,Th=new Vt,u1=new lo;let qs=!1;function H4(e,t,o,n){var y;qs=!1;const{panePlane:a}=jn,i=e.position,r=Le(),s=Math.min(60,n-Rd);Rd=n;const l=a.value.w;if(xl.copy(a.value).w=0,t>155||i.y>94||o<.69){sa=null;return}O4(e);let f=0,d=0,u;function c(x){for(const w of x){const b=G4(w,i),M=b*(w===sa?1.26:1);w===sa&&(d=b),M>f&&(f=M,u=w)}}c(W4);for(const[x,w]of f1)x.visible&&((y=x.parent)!=null&&y.visible)&&c(w);const h=r?.065:.018;if(f<h){sa=null;return}if(u!==sa&&d>h&&hf===U.value&&l>.03){xl.w=Math.max(0,l-s/92);return}const m=u;m!==sa&&(Ed=n-(sa?0:136));const p=m!==sa||hf!==U.value,v=Id.distanceToSquared(i)<4e-4?r?82:32:r?32:12;return(p||n-Dd>=v)&&(sa=m,hf=U.value,Dd=n,Id.copy(i),X4(Us,i,m,Th),u1.setFromProjectionMatrix(Jl.multiplyMatrices(Us.projectionMatrix,Us.matrixWorldInverse)),qs=!0,d1??(d1=new go(r?320:640,r?192:384,{minFilter:Ct}))),xl.set(m.nx,m.nz,m.offset,Ne.smoothstep(f,h,h*2.7)*Ne.smoothstep(n-Ed,0,136)),qs?u1:null}function Y4(e,t,o){const{paneImage:n,panePlane:a,paneRect:i}=jn;if(qs){qs=!1,a.value.w=0,i.value.copy(Th);const r=e.getRenderTarget();n.value=null;try{o==null||o(u1),e.setRenderTarget(d1),e.render(t,Us)}finally{o==null||o(),e.setRenderTarget(r),n.value=d1.texture}}a.value.copy(xl)}const kt=new d0(-1,1,1,-1,.5,2400),Lh=new F(...x0).normalize();kt.position.copy(Lh);kt.lookAt(0,0,0);kt.layers.set(1);const K4=new u0({side:ft,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),we={sunScroll:{value:new $t},sunDepth:{value:null},sunMatrix:{value:new xe},sunParams:{value:new F(0,0,0)}},Se=`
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
`;function Z4(e,t,o,n,a){const i=e>0?8-e:0,r=t>0?8-t:0;e&&Fd(i,0,Math.abs(e),8,o,n,a),t&&Fd(Math.max(0,-e),r,8-Math.abs(e),Math.abs(t),o,n,a)}function Fd(e,t,o,n,a,i,r){for(let s=t;s<t+n;){const l=s+i&7,f=Math.min(8-l,t+n-s);for(let d=e;d<e+o;){const u=d+a&7,c=Math.min(8-u,e+o-d);r(d,s,u,l,c,f),d+=c}s+=f}}let Er,Rr,Ud,h1=850,Ih=!1,So,js=!0,p1,m1,di;const Ua=new F,Q4=kt.quaternion.clone().invert();function Xa(){js=!0}function J4(e,t,o,n,a,i=!1){const r=we.sunParams.value;if(r.z=U.value?1-Ne.smoothstep(a,850,1550):0,!r.z)return;const s=Ih&&a<h1;if(i&&So&&di&&!s)return;if(!So){const m=Le()?1024:2048;m===1024&&(h1=1300);const p=new Cc(m,m,Tc);p.wrapS=p.wrapT=Zo,p.compareFunction=sh,p.magFilter=p.minFilter=Ct,So=new go(m,m,{format:$i,depthTexture:p}),r.x=1/m}const l=a<86||di===160&&a<116,f=a>440||di===1024&&a>=300,d=l?160:f?1024:448,u=d/8;Ua.set(o,18,n).applyQuaternion(Q4);const c=Math.round(Ua.x/u)*u,h=Math.round(Ua.y/u)*u;!js&&!s&&p1===c&&m1===h&&di===d||e5(e,t,c,h,d,a)}function e5(e,t,o,n,a,i){const r=we.sunParams.value,s=a/8,l=(o-p1)/s,f=(n-m1)/s,d=!js&&a===di&&a===1024&&Math.abs(o-Er)<=a&&Math.abs(n-Rr)<=a&&i>=h1&&Math.abs(Ua.z-Ud)<400&&Math.abs(l)+Math.abs(f)===1;d||(Er=o,Rr=n,Ud=Ua.z,Ua.set(o,n,Ua.z).applyQuaternion(kt.quaternion),kt.position.copy(Ua).addScaledVector(Lh,1200),kt.updateMatrixWorld());const u=(o-Er)/s&7,c=(n-Rr)/s&7,h=o-Er-a/2,m=n-Rr-a/2,p=So.width/8;function g(b,M,S,A){kt.left=h+b*s,kt.bottom=m+M*s,kt.right=kt.left+S*s,kt.top=kt.bottom+A*s,kt.updateProjectionMatrix()}function v(b,M,S,A,z,k){g(b,M,z,k),So.viewport.set(S*p,A*p,z*p,k*p),So.scissor.copy(So.viewport),So.scissorTest=d,e.setRenderTarget(So),e.render(t,kt)}js=!1;const y=e.getRenderTarget(),x=t.overrideMaterial,w=t.background;try{t.background=null,t.overrideMaterial=K4,d?Z4(l,f,u,c,v):v(0,0,0,0,8,8),g(0,0,8,8),we.sunScroll.value.set(u/8,c/8),r.y=a/So.width*1.35,we.sunMatrix.value.multiplyMatrices(kt.projectionMatrix,kt.matrixWorldInverse),Ih=d,p1=o,m1=n,di=a,we.sunDepth.value=So.depthTexture}catch(b){throw js=!0,b}finally{e.setRenderTarget(y),t.overrideMaterial=x,t.background=w}}function qd(e,t){const{width:o,height:n}=t;e.drawImage(t,0,0);const{data:a}=e.getImageData(0,0,o,n);for(let i=3;i<a.length;i+=4)a[i]=(a[i]-128)*2.008;return{data:new Uint8Array(a.buffer),width:o,height:n}}function t5(){var d,u,c;const e=new Mo(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Fn,e.magFilter=Ct,e.needsUpdate=!0;const t="/facades.webp",o="/facades-small.webp";let n=!1,a=0,i;const r=(u=(d=globalThis.document)==null?void 0:d.getElementById)==null?void 0:u.call(d,"city"),s=e.image;function l(h,m){h.width<=e.image.width||(e.dispose(),i=m,e.image=h,e.source.dataReady=!0,e.needsUpdate=!0)}r&&typeof createImageBitmap=="function"&&(e.onUpdate=()=>{!i||e.image===s||(e.image.data=null,e.source.dataReady=!1)},r.addEventListener("webglcontextlost",()=>e.dispose()),r.addEventListener("webglcontextrestored",async()=>{if(e.image.data||!i)return;const h=i;e.image=s,e.source.dataReady=!0,e.needsUpdate=!0;try{const m=await createImageBitmap(h);try{const p=new OffscreenCanvas(m.width,m.height);l(qd(p.getContext("2d"),m),h)}finally{m.close()}}catch{if(i!==h)return;n=!1,a=0,e.userData.upgrade()}}));function f(h){function m(){h===o?e.userData.upgrade():(n=!1,a=performance.now()+3e4)}function p(){new Cm().load(vr(h),g=>{const v=document.createElement("canvas");v.width=g.width,v.height=g.height,l(qd(v.getContext("2d"),g))},void 0,m)}if(typeof OffscreenCanvas>"u")return p();Ce(h).then(g=>g.blob()).then(g=>{const v=new Worker(new URL("/hsl-3d/assets/facade.worker-BK1sIShR.js",import.meta.url),{type:"module"});v.onmessage=({data:y})=>{v.terminate(),y?l(y,g):p()},v.onerror=()=>{v.terminate(),p()},v.postMessage(g)}).catch(p)}return e.userData.upgrade=()=>{n||performance.now()<a||(n=!0,f(t))},(c=rt)!=null&&c[o]&&Le()?f(o):e.userData.upgrade(),e}const Ae=`
${xh}
const vec3 sunVector = ${b0};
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
`,Qe={value:0},hn={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new Vt)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function o5(e,t,o,n){let a=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,n-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(hn.ferries.value[a].set(i.x,i.z,-Math.sin(r),Math.cos(r)),hn.bends.value[a]=i.bend||0,hn.speeds.value[a]=Ne.smoothstep(i.speed||0,.35,5.6),++a===4)break}hn.boatCount.value=a}const zi={cloudDome:{value:null},domeReady:{value:!1}},qc=`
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
`,a5=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${qc}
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
`;async function n5(){try{return await new Promise((e,t)=>{const o=new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"});o.onmessage=({data:n})=>e(n),o.onerror=o.onmessageerror=()=>{o.terminate(),t(Error("Sea worker unavailable"))}})}catch{const e=await Ce("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function i5(e){const t=new Mo(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Zo,t.generateMipmaps=!0,t.anisotropy=Le()?1:2,t.magFilter=Ct,t.minFilter=Fn,t.needsUpdate=!0,hn.waveField.value=t,n5().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let n=8125;for(let s=0;s<o.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,o[s]=n>>>24;const a=new Mo(o,256,256,$i);a.wrapS=a.wrapT=Zo,a.generateMipmaps=!0,a.magFilter=Ct,a.minFilter=Tm,a.needsUpdate=!0;const i=Le();kh(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new ro(s);l.wrapS=Zo,l.needsUpdate=!0,zi.cloudDome.value=l,zi.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new he(new xo(2,2),new O({depthWrite:!1,uniforms:{daylight:U,waveTime:Qe,...zi,weather:{value:a}},vertexShader:`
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
      ${Ae}
      ${qc}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,e.add(r),a}function s5(){const e=[],t=[],o=[];for(const[r,s,l,f]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[d,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(d*r,u*s,l),t.push(f);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,f=r*4+(s+1)%4;o.push(l,f,f+4,l,f+4,l+4)}const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(n,n+1,n+2,n,n+2,n+3);const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(a,a+1,a+2,a,a+2,a+3);const i=new Te;return i.setAttribute("position",new Me(e,3)),i.setAttribute("part",new Me(t,1)),i.setIndex(o),i}const Dh=s5(),Eh=`
uniform bool daylight;
attribute float part;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${Ae}
 ${Se}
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
}`,Rh=`
uniform sampler2D facades,horizon,prints;
uniform vec2 origin;
uniform bool daylight;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${Ae}
 ${gr}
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
}`;let Fr;function r5(){return Fr||(Fr=new $e(Dh,new O({vertexShader:Eh,fragmentShader:Rh,transparent:!0,depthWrite:!1}),1),Fr.setColorAt(0,new ut)),Fr}function l5(e,t,o){const n=new O({uniforms:{daylight:U,...we,...jn,prints:{value:null},facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:Eh,fragmentShader:Rh}),a=new $e(Dh,n,e.length/8);return a.name="Recessed windows",a.renderOrder=-2,a.userData.layout=U4(e),Fh(a,e,o),a}function Fh(e,t,o){var l;let n=0,a=!1;const i=o?new Float32Array(t.length):t,r=new xe,s=new ut;for(let f=0;f<t.length;f+=8){const[,d,u,c,h,m,p,g]=t.subarray(f,f+8);if(!(o&&(d-o.x)**2+(c-o.z)**2>21025)){if(o&&i.set(t.subarray(f,f+8),n*8),r.set(m*p,0,h,d,0,g,0,u,-h*p,0,m,c,0,0,0,1),e.setMatrixAt(n,r),s.fromArray(B4(d,u,c)),t[f]<0){const v=~t[f]&3;s.g+=1+v;const y=(l=e.userData.layout)==null?void 0:l[f/8];y&&(a=!0,s.b=y+Math.min(.99999,s.b)),s.r=Math.abs(Math.sin(Math.round((h*d+m*c)*2)*7.31))}e.setColorAt(n++,s)}}a&&!e.userData.prints&&(q4(e.material),e.userData.prints=!0),e.count=n,e.visible=n>0,e.boundingSphere=null;for(const f of[e.instanceMatrix,e.instanceColor])!f||!n||(f.clearUpdateRanges(),f.addUpdateRange(0,n*f.itemSize),f.needsUpdate=!0);er(e,N4(i.subarray(0,n*8))),o&&(e.userData.center={x:o.x,z:o.z})}function Uh(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.doors&&(t.doors.removeFromParent(),t.doors.dispose(),t.doors.geometry.dispose(),t.doors.material.dispose()),t.front&&(t.front.removeFromParent(),t.front.geometry.dispose(),t.front.material.dispose()),t.panes&&(er(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}const c5=new Set(["9327-4740-15-18655-9481","9327-4741-15-18655-9482","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484","18-149234-75875","17-74617-37943","17-74619-37942","17-74620-37941"]);function qh(e,t,o){var s;if(t>131){Uh(e);return}const n=e.userData.windowJob;if(n){const l=(s=n.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&Fh(n.panes,n.data,o);return}if(t>98)return;const a=e.userData.windowJob={controller:new AbortController},i=a.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;Ce("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)&&(await gt(),!i.aborted&&(a.data=Ph(l),e.name==="17-74616-37937"&&(a.data=_h(a.data,1)),a.panes=l5(a.data,r,o),e.add(a.panes),r.grain&&c5.has(e.name)&&Ue(async()=>{const{doorwayDetails:f}=await import("./doorway-CRt2HVUV.js");return{doorwayDetails:f}},__vite__mapDeps([3,2,4,5])).then(({doorwayDetails:f})=>{i.aborted||(a.doors=f(e.name,a.data,r.grain),a.doors&&e.add(a.doors))}).catch(f=>{i.aborted||console.warn("Door details unavailable",f)}),e.name==="17-74619-37942"))){const{marketFront:f}=await Ue(async()=>{const{marketFront:d}=await import("./market-front-CEDlarTw.js");return{marketFront:d}},__vite__mapDeps([6,2,4,5]));if(i.aborted)return;a.front=f(),e.add(a.front)}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function f5(){const e=new Map,t=new Map;function o(n,a,i,r,s=i/2){let l=e.get(n);if(!l){l=document.createElement("canvas"),l.width=Math.ceil(a*2),l.height=i*2;const f=l.getContext("2d");f.setTransform(2,0,0,2,l.width/2,s*2),r(f),e.size>=80&&e.delete(e.keys().next().value),e.set(n,l)}return l}return{district(n,a,i,r){const s=o("district/"+r,180,32,l=>{l.textAlign="center",l.textBaseline="middle",l.font="600 11px Arial",l.letterSpacing="2.6px",l.fillStyle="#f1f7ffcc",l.shadowColor="black",l.shadowBlur=7,l.fillText(r,0,0)});n.drawImage(s,a-90,i-16,180,32)},city(n,a,i,r){const s=o("city/"+r,150,26,l=>{l.textAlign="center",l.textBaseline="middle",l.font="bold 13px Arial",l.letterSpacing="2px",l.lineWidth=3.5,l.lineJoin="round",l.strokeStyle="#ffffffed",l.fillStyle="#233847",l.strokeText(r,0,0),l.fillText(r,0,0)});n.drawImage(s,a-75,i-13,150,26)},regional(n,a,i,r){let s=t.get(r);if(!s){const l=typeof OffscreenCanvas<"u"&&OffscreenCanvas.prototype.transferToImageBitmap,f=l?new OffscreenCanvas(20,20):document.createElement("canvas");f.width=f.height=20;const d=f.getContext("2d");d.setTransform(2,0,0,2,10,10),d.fillStyle=r,d.strokeStyle="white",d.beginPath(),d.arc(0,0,3.5,0,2*Math.PI),d.fill(),d.stroke(),s=l?f.transferToImageBitmap():f,t.set(r,s)}n.drawImage(s,a-5,i-5,10,10)},dot(n,a,i,r){const s=o(r,42,42,l=>{l.fillStyle=l.shadowColor=r,l.shadowBlur=14,l.beginPath(),l.arc(0,0,4,0,7),l.fill(),l.shadowBlur=0,l.fillStyle="white",l.beginPath(),l.arc(0,0,2,0,7),l.fill()});n.drawImage(s,a-21,i-21,42,42)},badge(n,a,i,r,s,l,f,d,u){const c=s+(l?"s":"n")+(f?u?"m":"r":"l")+d,h=f&&!l,m=h?25:32,p=o(c,2*r+36,64,g=>{h&&(g.fillStyle=s,g.fillRect(-.8,0,1.6,u?31:37)),g.shadowColor="#030819",g.shadowBlur=f?4:12,g.shadowOffsetY=4,g.beginPath(),g.roundRect(-r,-13,r*2,26,9),g.fillStyle=l?s:"#091526",g.fill(),g.shadowBlur=g.shadowOffsetY=0,g.strokeStyle=l?"white":s,g.lineWidth=1.6,g.stroke(),g.fillStyle=l?"#071221":"white",g.textAlign="center",g.textBaseline="middle",g.font="bold 14px Arial",g.fillText(d,0,1)},m);n.drawImage(p,a-p.width/4,i-m,p.width/2,64)}}}const As=[0,-18,18,-34,34],Ur=new Uint32Array(As.length);function d5(e,t){Ur.fill(0);for(const n of t){if(Math.abs(n.x-e.x)>=55)continue;const a=n.y-e.y;if(!(Math.abs(a)>=46))for(let i=0;i<As.length;i++)Math.abs(a-As[i])<12&&Ur[i]++}let o=0;for(let n=1;n<As.length;n++)Ur[n]<Ur[o]&&(o=n);return As[o]}function u5(e,t,o,n,a,i){for(const l of e)if(Math.abs(l.x-o)<a+52&&Math.abs(l.y-n)<24)return!0;const r=a+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-n)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}function qr(e,t){return t.priority-e.priority||t.p.y-e.p.y||e.index-t.index}function h5(e,t,o){if(o!==e.length){e.length=o;for(let a=0;a<o;a++)e[a]=t[a];e.sort(qr);return}let n=32;for(let a=1;a<o;a++){const i=e[a];if(qr(e[a-1],i)<=0)continue;let r=a;do e[r]=e[r-1],r--,n--;while(r&&qr(e[r-1],i)>0);if(e[r]=i,n<=0){e.sort(qr);return}}}const jh=(e,t)=>(t.angle-e.angle+540)%360-180;function Vh(e,t,o,n={}){const a=e.points;let i=Math.min(e.cursor??0,a.length-1);for(;i>0&&a[i].time>t;)i--;for(;i+1<a.length&&a[i+1].time<=t;)i++;e.cursor=i;const r=a[i],s=a[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return n.id=e.id,n.mode=e.mode,n.line=r.line,n.to=r.to,n.x=r.x+(s.x-r.x)*l,n.z=r.z+(s.z-r.z)*l,n.time=r.time,n.angle=r.angle+jh(r,s)*l,n.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,n.delay=r.delay,n}function p5(e,t,o){const n=e.from,a=e.until,i=e.pose;if(n&&t>=n.time&&t<a.time&&e.points[e.cursor]===n&&e.points[e.cursor+1]===a){if(t-n.time>35)return null;const s=(t-n.time)/e.duration;return i.x=n.x+e.dx*s,i.z=n.z+e.dz*s,i.angle=n.angle+e.turn*s,i}const r=Vh(e,t,o,i);if(e.from=null,r&&e.mode!=="ferry"&&e.cursor+1<e.points.length){const s=e.points[e.cursor],l=e.points[e.cursor+1];e.from=s,e.until=l,e.duration=l.time-s.time,e.dx=l.x-s.x,e.dz=l.z-s.z,e.turn=jh(s,l)}return r}function m5(){const e={},t={};let o,n=0,a=0;return(i,r,s,l,f,d=.85,u,c)=>{const h=o;o={now:i,x:r,z:s,id:l==null?void 0:l.id};const m=(i-(h==null?void 0:h.now))/1e3;if(!h||m<=0||m>.6||h.id!==o.id){n=a=0;return}const p=(r-h.x)/m,g=(s-h.z)/m,v=p*n+g*a>.85*Math.hypot(p,g)*Math.hypot(n,a);if(n=p,a=g,u){const S=Math.min(c+2.5,u.points.at(-1).time);if(e.points=u.points,e.cursor=u.cursor,S-c>=.75&&Vh(e,S,!1,t)&&t.line===l.line){const A=u.railBuffer,z=t.x-((A==null?void 0:A.rawX)??l.x),k=t.z-((A==null?void 0:A.rawZ)??l.z),P=Math.hypot(z,k);return P>=5&&P<=145&&P<=60*(S-c)?{x:r+z,z:s+k,turn:(((A==null?void 0:A.rawAngle)??l.angle)-t.angle)*Math.PI/180}:void 0}}const y=Math.hypot(p,g);if(!v||y<(l?2:12)||y>(l?60:450))return;const x=Math.min(145,y*(l?2.5:d)),w=p/y,b=g/y,M=l&&(f==null?void 0:f.line);if(M){let S=625,A,z,k;for(let P=1;P<M.length;P++){const L=M[P-1],_=M[P],T=_[0]-L[0],E=_[1]-L[1],B=T*w+E*b;if(B<=0||B*B<.36*(T*T+E*E))continue;const N=Math.max(0,Math.min(1,((r-L[0])*T+(s-L[1])*E)/(T*T+E*E))),J=L[0]+N*T,X=L[1]+N*E,W=(J-r)**2+(X-s)**2;W<S&&(S=W,A=P,z=J,k=X)}if(A){let P=x,L=z,_=k;for(let T=A;T<M.length;T++){const E=M[T][0]-L,B=M[T][1]-_,N=Math.hypot(E,B);if(N>=P)return{x:r+L-z+E*P/N,z:s+_-k+B*P/N};P-=N,L=M[T][0],_=M[T][1]}return}}return{x:r+x*w,z:s+x*b}}}function v5(){const e={},t={},o={};let n;return(a,i,r,s,l,f)=>{if(!l){n=void 0;return}const d=l.matrixWorld.elements,u=l.position,c=n;if(n=c===e?t:e,n.now=a,n.x=i,n.z=r,n.distance=s,n.eyeX=u.x,n.eyeY=u.y,n.eyeZ=u.z,n.backX=d[8],n.backY=d[9],n.backZ=d[10],n.down=!1,!c)return;const h=(a-c.now)*.001;if(h<=0||h>.6||s>=c.distance||u.y>=c.eyeY||d[8]*c.backX+d[9]*c.backY+d[10]*c.backZ<.9999)return;const m=u.x-c.eyeX,p=u.y-c.eyeY,g=u.z-c.eyeZ,v=Math.hypot(m,p,g),y=Math.log(s/c.distance)/h;if(y<-1.2||y>-.08||v/h>c.distance*1.1||-(d[8]*m+d[9]*p+d[10]*g)<.98*v||(n.down=!0,!c.down))return;const x=Math.min(145/v,s*Math.expm1(y*f)/(s-c.distance));return o.fast=y<-.75,o.x=i+(i-c.x)*x,o.z=r+(r-c.z)*x,o.distance=s+(s-c.distance)*x,o.dx=m*x,o.dy=p*x,o.dz=g*x,o}}function g5(){let e,t,o=0,n=0;function a(i){e.controller.abort(),e=null,o=i+1e4}return{demand(i){n+=i?1:-1},take(i){if((e==null?void 0:e.page)!==i)return;const r=e.task;return e=null,r},discard(i){(e==null?void 0:e.state)===i&&a(performance.now()),(t==null?void 0:t.state)===i&&(t=null)},update(i,r,s,l,f=!1,d=!1){if(e&&(i-e.time>25e3||i-e.time>4e3&&!e.ready)&&a(i),f&&!n&&t&&i-t.time<=550){if(!t.confirmed||!d)return;({state:r,page:s}=t)}if(!s||n||e||i<o){t=null;return}if((t==null?void 0:t.page)!==s||i-t.time>550){t={page:s,state:r,time:i};return}if(d&&!t.confirmed){t.confirmed=!0,t.time=i;return}t=null;const u=new AbortController,c=e={state:r,page:s,controller:u,time:i};c.task=l(s,r,u.signal).then(h=>(c.ready=!0,h)).catch(()=>(e===c&&a(performance.now()),null))}}}const ec=new lo,Ps=ec.planes.slice(),pf=new xe,mf=new xe,jd=new xe,Vd=new xe;let Bd=!1;function y5(e,t){if(!(Bd&&pf.equals(e.projectionMatrix)&&mf.equals(e.matrixWorldInverse)&&jd.equals(t))){pf.copy(e.projectionMatrix),mf.copy(e.matrixWorldInverse),jd.copy(t),Vd.multiplyMatrices(pf,mf),ec.setFromProjectionMatrix(Vd.multiply(t));for(const o of ec.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;Bd=!0}}let ln=6;function tr(e,t){for(let o=0;o<ln;o++){const n=Ps[o],a=n.normal;if(a.x*e[t+n.xCorner]+a.y*e[t+n.yCorner]+a.z*e[t+n.zCorner]+n.constant<0)return o&&(Ps[o]=Ps[0],Ps[0]=n),!1}return!0}const jc=16,ga=jc*6;function Wd(e,t){const o=t??new Float32Array(Math.floor(e.length/ga)*6);for(let n=0,a=0;a<o.length;n+=ga,a+=6)for(let i=0;i<3;i++){let r=e[n+i],s=e[n+i+3];for(let l=n+i+6;l<n+ga;l+=6)r=Math.min(r,e[l]),s=Math.max(s,e[l+3]);o[a+i]=r,o[a+i+3]=s}return o}function Nd(e,t,o,n){for(;o<n;)if(o%ga===0&&o+ga<=n&&!tr(t,o/jc))o+=ga;else{if(tr(e,o))break;o+=6}return o}function $d(e,t,o,n){for(;o>n;)if(o%ga===0&&o-ga>=n&&!tr(t,o/jc-6))o-=ga;else{if(tr(e,o-6))break;o-=6}return o}const Od=new F;function x5(e,t,o){const n=new Yt,a=new Yt,i=new xe;for(let r=0;r<o.length;r+=3)n.expandByPoint(Od.fromArray(o,r));for(let r=o.length*jc;r<t.length;r+=3)n.expandByPoint(Od.fromArray(t,r));return a.copy(n),e.intersectsFrustum=function(r){return r.intersectsObject(this)?(i.equals(this.matrixWorld)||(i.copy(this.matrixWorld),a.copy(n).applyMatrix4(i)),r.intersectsBox(a)):!1},n}function w5(e,t,o){var n;for(let a=0;a<e.length;a++){if(o&&!o.has(a))continue;const i=(n=e[a].geometry.userData).hidden??(n.hidden=[]);i.length=0;for(const r of t.keys())for(const s of r.ranges)s[0]===a&&i.push(s);i.sort((r,s)=>r[1]-s[1])}}function Oi(e,t,o,n=!1){const a=e.geometry,i=Wd(t),r=!o&&t.length?x5(e,t,i):null,s=288,l=12,f=1+Math.floor(t.length/((n?l:s)+6)),d=f+(n?9:0);let u=new Int32Array(d),c=new Int32Array(d),h,m,p,g,v,y;function x(w,b){for(;g&&v<g.length;){const M=g[v],S=M[1],A=S+M[2];if(S>=b)break;if(S>w&&(u[p]=w*y,c[p++]=S-w),A>=b)return;w=Math.max(w,A),v++}b>w&&(u[p]=w*y,c[p++]=b-w)}return e.onBeforeRender=function(w,b,M,S,A,z){var N,J;o==null||o(w,b,M),p=0,m=a.drawRange.count;const k=Math.min(m,((N=a.index)==null?void 0:N.count)??a.attributes.position.count);if(!k)return;y5(M,this.matrixWorld),ln=0;for(let X=0;X<6;X++){const W=ec.planes[X],de=W.normal;r&&de.x*(de.x>0?r.min.x:r.max.x)+de.y*(de.y>0?r.min.y:r.max.y)+de.z*(de.z>0?r.min.z:r.max.z)+W.constant>=0||(Ps[ln++]=W)}if(g=a.userData.hidden,!ln&&!(g!=null&&g.length)){a.setDrawRange(0,k);return}const P=ln?Nd(t,i,0,t.length):0;if(P===t.length){a.setDrawRange(0,0);return}const L=ln?$d(t,i,t.length,P+6):t.length;let _=P/6*Ss;const T=Math.min(k,L/6*Ss);if(v=0,g!=null&&g.length&&f+g.length>u.length){const X=f+Math.max(8,g.length*2);u=new Int32Array(X),c=new Int32Array(X)}h=n&&a.index&&!z&&!(A!=null&&A.wireframe)&&!(A!=null&&A.transparent)&&((J=w==null?void 0:w.extensions)==null?void 0:J.has("WEBGL_multi_draw"))&&w.extensions.get("WEBGL_multi_draw");const E=M.userData.riding||M.position.y>=500,B=h?E?48:l:s;y=h?a.index.array.BYTES_PER_ELEMENT:1;for(let X=P+B;X<L-6&&ln;X+=B){if(tr(t,X))continue;const W=Nd(t,i,X+6,L),de=$d(t,i,X,P);X=W,!(W-de<B)&&(x(_,Math.min(T,de/6*Ss)),_=W/6*Ss)}x(_,T),a.setDrawRange(p?u[0]/y:0,p?c[0]:0)},e.onAfterRender=function(w,b,M,S,A,z){try{if(p<2)return;if(h){const k=w.getContext(),P=a.index.array.BYTES_PER_ELEMENT===2?k.UNSIGNED_SHORT:k.UNSIGNED_INT;h.multiDrawElementsWEBGL(k.TRIANGLES,c,1,P,u,1,p-1);let L=0;for(let _=1;_<p;_++)L+=c[_];w.info.update(L,k.TRIANGLES,1);return}for(let k=1;k<p;k++)a.setDrawRange(u[k],c[k]),w.renderBufferDirect(M,b,a,A,this,z)}finally{a.setDrawRange(0,m)}},()=>{const w=a.attributes.position;zh(w.data.array,w.data.stride,a.index.array,t),Wd(t,i)}}function Bh(e){const t=new u0(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const b5=`
varying vec2 st;
void main(){
st=position.xy*.5+.5;
gl_Position=vec4(position.xy,0.,1.);
}`,Wh=`uniform vec2 pixel, sourceScale;
vec2 sourceUV(vec2 uv){
return min(uv,vec2(1.)-.5*pixel)*sourceScale;
}`,M5=`
varying vec2 st;
uniform sampler2D frame,depths;
${Wh}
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
}`,Gd=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
vec4 sum=vec4(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
gl_FragColor=sum/9.;
}`,z5=`
uniform sampler2D frame,glow,wide;
uniform bool daylight;
${Wh}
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
}`,k5=`
uniform sampler2D frame;
void main(){
gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;function Nh(e,t=!1){const o=new Cc(1,1,Tc),n=new go(1,1,{depthTexture:t?null:o,resolveDepthBuffer:!t,samples:e}),a=new go(1,1,{depthBuffer:!1}),i=new go(1,1,{depthBuffer:!1}),r=new go(1,1,{depthBuffer:!1}),s=new Te;s.setAttribute("position",new Me([-1,-1,0,3,-1,0,-1,3,0],3));const l={daylight:U,frame:{value:n.texture},depths:{value:o},pixel:{value:new $t},sourceScale:{value:new $t(1,1)},rayScale:{value:new $t},rayOrigin:{value:new F},depthScale:{value:new $t},glow:{value:a.texture},wide:{value:r.texture}},f=new Lm;function d(y,x=l){const w=new he(s,new O({vertexShader:b5,fragmentShader:y,uniforms:x,depthWrite:!1,depthTest:!1}));return w.frustumCulled=!1,w}const u=d(M5),c=d(z5),h=d(k5),m={value:new $t},p={value:new $t},g=d(Gd,{glow:l.glow,tap:m}),v=d(Gd,{glow:{value:i.texture},tap:p});return(y,x,w,b,M,S,A,z=!1,k,P=!1)=>{const L=t||z?0:2*wh();n.setSize(S+L,A+L),n.viewport.set(0,0,P?n.width:S,P?n.height:A),y.setRenderTarget(n),P||z4(n);let _=n;if(b?_=yl(y,x,w,b,n,P,k):y.render(x,w),l.frame.value=_.texture,l.depths.value=_.depthTexture,!M){y.setRenderTarget(null),y.render(h,f);return}a.setSize(Math.ceil(S/2),Math.ceil(A/2)),i.setSize(Math.ceil(S/6),Math.ceil(A/6)),r.setSize(Math.ceil(S/12),Math.ceil(A/12)),l.pixel.value.set(1/S,1/A),l.sourceScale.value.set(S/_.width,A/_.height);const T=w.projectionMatrixInverse.elements;if(l.rayScale.value.set(T[0],T[5]),l.rayOrigin.value.set(T[12],T[13],T[14]),l.depthScale.value.set(T[11],T[15]),m.value.set(2/S,2/A),p.value.set(8/S,8/A),y.setRenderTarget(a),y.render(u,f),y.setRenderTarget(i),y.render(g,f),y.setRenderTarget(r),y.render(v,f),z)return l;y.setRenderTarget(null),y.render(c,f)}}let jr,Xd,oi;const vf=new F,Hd=new Ni;var oh;const Yd=new URLSearchParams((oh=globalThis.location)==null?void 0:oh.search).has("nativePan");var ah;new URLSearchParams((ah=globalThis.location)==null?void 0:ah.search).has("temporal")&&!Le()&&Ue(()=>import("./temporal-BJiwYtHD.js"),__vite__mapDeps([7,2,4,5])).then(e=>{oi=e.temporalCity()}).catch(console.warn);function S5(e,t,o,n,a){if(!e.sceneSamples)return e.render(t,o);Xd??(Xd=Nh(e.sceneSamples,!0)),Xd(e,t,o,0,!1,n,a)}function $h(e,t){return t>=.8&&!Le()&&e.capabilities.maxSamples>=4}function Gi(e,t){return e.sceneSamples||$h(e,t)?new go(1,1):null}function Vc(e,t,o,n,a){const i=Gi(e,n),r=e.getRenderTarget();try{return i&&e.setRenderTarget(i),e.compileAsync(t,o,a).catch(()=>{})}finally{i&&(e.setRenderTarget(r),i.dispose())}}function A5(e,t,o,n,a=0,i=0,r=0,s=100){var m,p;const l=$h(e,n),f=r&&vf.equals(o.position)&&Hd.equals(o.quaternion),d=i?vf.distanceTo(o.position):0;if(vf.copy(o.position),Hd.copy(o.quaternion),!l&&!e.sceneSamples){i&&!Yd&&!U.value&&o.position.y>=500&&!((m=o.view)!=null&&m.enabled)&&d>0&&d*e.domElement.height*o.projectionMatrix.elements[5]<24*(o.position.y-150)?yl(e,t,o,i,null,!0):a?yl(e,t,o,a):f?yl(e,t,o,r,null,!1,s):e.render(t,o);return}jr??(jr=Nh(e.sceneSamples||4));const{width:u,height:c}=e.domElement;if(oi&&l&&!a)return oi(jr,e,t,o,u,c);if(oi==null||oi.reset(),i&&!Yd&&o.position.y>=500&&!((p=o.view)!=null&&p.enabled)&&d>0&&d*c*o.projectionMatrix.elements[5]<32*(o.position.y-150))return jr(e,t,o,i,l,u,c,!1,37,!0);jr(e,t,o,f?r:a,l,u,c,!1,f?s:void 0)}const v1="/ground.pack";function P5(e,t){if(!(e<-4||e>3||t<-3||t>3))return e>=-2&&e<2&&t>=-2&&t<3||e>=1&&e<=2&&t>=2?v1:e<0?"/west-ground.pack":"/east-ground.pack"}const z0=new Mo(new Uint8Array(4),1,1);z0.needsUpdate=!0;const k0=()=>({value:z0});function _5(){return{aerial:k0(),resident:{value:0},pageTable:{value:new Float32Array(16)},patches:{value:null}}}const Oh=`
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
`,Gh=Oh+`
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
`;let gf=0;function S0(e){e!==z0&&(e.image.close(),e.dispose())}function C5(e){var t,o;(t=e.patchUpdate)==null||t.call(e),(o=e.orthoFetch)==null||o.abort(),e.previewBlob=null,S0(e.ground.material.uniforms.aerial.value)}function T5(e,t,o,n,a){const i=P5(e.x,e.y);if(!i||gf>=3||e.orthoFetch||e.noPhoto)return;const r=e.ground.material.uniforms.aerial,s=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),l=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,f=e.photoSize||0,d=s>1750?512:1024;if(f&&a&&l<190&&n<(e.patchUpdate?790:610)?e.patchUpdate?e.patchUpdate(t,o):e.loadingPatches||(e.loadingPatches=!0,Ue(()=>import("./ortho-stream-mQNGl8Kn.js"),__vite__mapDeps([8,2,4,5])).then(m=>e.patchUpdate=m.stream(e,a)).catch(()=>e.loadingPatches=!1)):e.patchUpdate&&!(l<340&&Uc())&&(e.patchUpdate(),e.patchUpdate=null,e.loadingPatches=!1),i!==v1&&l>Math.min(720,190+n)||f===d||d<1024&&f===1024&&s<1900)return;const u=e.orthoFetch=new AbortController;gf++;const c=AbortSignal.any([u.signal,AbortSignal.timeout(14e3)]);async function h(){if(e.previewBlob)return e.previewBlob;i!==v1&&(await(await Ue(async()=>{const{prepareGround:g}=await import("./ortho-stream-mQNGl8Kn.js");return{prepareGround:g}},__vite__mapDeps([8,2,4,5]))).prepareGround(e.x,e.y),c.throwIfAborted());const m=await Ce("/ortho/low/"+e.key+".webp",{signal:c});if(!m.ok)throw Error(m.status);const p=await m.blob();return c.throwIfAborted(),e.previewBlob=p,p}h().then(m=>wa(m,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:d,resizeQuality:"high"})).then(async m=>{if(await gt(),u.signal.aborted){m.close();return}const p=new ro(m);p.anisotropy=4,p.needsUpdate=!0,a!=null&&a.properties.has(e.ground.material.uniforms.base.value)&&a.initTexture(p),S0(r.value),r.value=p,e.photoSize=d}).catch(m=>{u.signal.aborted||(e.previewBlob=null,e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,m))}).finally(()=>{gf--,e.orthoFetch=null})}async function L5(e,t,o){const n=t.image,a=new ro(n),i=new Im,r=new $t,s=Math.max(1,Math.floor(1048576/n.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<n.height;l+=s){await gt(),o.throwIfAborted();const f=Math.min(n.height,l+s);i.min.set(0,l),i.max.set(n.width,f),r.set(0,l),t.mipmapsAutoUpdate=f===n.height,e.copyTextureToTexture(a,t,i,r)}t.source.dataReady=!0}async function Xh(e,t,o,n){let a=!1;try{return await L5(e,t,o),a=!o.aborted&&n(),a}catch(i){if(!o.aborted)throw i}finally{a||S0(t)}return!1}function so(e,t,o,n){return e<t+(o?n:0)}function Ri(e,t,o,n,a){for(let i=0;i<4;i++){const{normal:r,constant:s}=e[i],l=n+(r.y>0?121:0);if(r.x*t+r.y*l+r.z*o+s<-a-.001)return!0}return!1}function I5(e,t,o,n){return o&&so(e,n?105:63,t===2,14)?2:so(e,302,t>0,60)?1:0}function D5(e,t,o){const n=e.x-t.x*o,a=e.z-t.y*o;return Math.hypot(Math.max(-n,n-o,0),Math.max(-a,a-o,0))}function Hh(e,t,o){let n=e.size-t.size;if(!(n<=0)){for(const a of e.keys())if(!t.has(a)&&(o(a),--n===0))break}}function E5(e,t,o,n,a){const i=Math.hypot(a.x-t,a.z-o),r=Math.sqrt(Math.max(0,n*n-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,n)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(a.x-t)*l,e.z=o+(a.z-o)*l,e.range=n+(Math.min(n,r*2+35)-n)*l,e}const to=192,Bo=2,fo=18,pa=new Uint8Array(to*to*4),ma=new Float32Array(pa.length),or=new Mo(pa,to,to,h0);or.minFilter=or.magFilter=Ct;or.needsUpdate=!0;const Vn={lampField:{value:or},lampCorner:{value:new $t(1e6,1e6)}};function R5(e,t,o,n){const a=Math.floor(e/Bo)*Bo-to,i=Math.floor(t/Bo)*Bo-to;Vn.lampCorner.value.set(a,i),ma.fill(0);for(let r=0;r<n*3;r+=3){const s=o[r]-a,l=o[r+2]-i,f=o[r+1];s<-fo||l<-fo||s>2*to+fo||l>2*to+fo||F5(s,l,f)}pa.fill(0);for(let r=0;r<pa.length;r+=to*4)U5(r,r+to*4);return or.needsUpdate=!0,pa}function F5(e,t,o){const n=Math.min(to-1,Math.floor((e+fo)/Bo)),a=Math.min(to-1,Math.floor((t+fo)/Bo));for(let i=Math.max(0,Math.floor((t-fo)/Bo));i<=a;i++)for(let r=Math.max(0,Math.floor((e-fo)/Bo));r<=n;r++){const s=e-(r+.5)*Bo,l=t-(i+.5)*Bo,f=s*s+l*l;if(f>=fo*fo)continue;const d=1-f/(fo*fo),u=d*d/(1+f/55),c=4*(i*to+r);ma[c]+=s*u,ma[c+1]+=l*u,ma[c+2]+=o*u,ma[c+3]+=u}}function U5(e,t){for(let o=e;o<t;o+=4){const n=ma[o+3];if(n<=0)continue;const a=Math.min(255,Math.round(128*n));pa[o]=Math.round(a*(.5+ma[o]/(36*n))),pa[o+1]=Math.round(a*(.5+ma[o+1]/(36*n))),pa[o+2]=Math.round(a*Math.max(0,Math.min(1,(ma[o+2]/n+10)/128))),pa[o+3]=a}}const yr=`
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
`,q5="17-74617-37940",wn=.04933181,bn=.99878245,j5=234.87806,V5=727.2268,wl=(e,t)=>[j5+bn*e+wn*t,V5-wn*e+bn*t];function B5(){const e=[],t=[],o=[.232,.208,.164],n=[.115,.123,.114],a=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(c,h,m,p,g,v,y,x=0,w=[0,0,0,0]){const[b,M]=wl((c+h)/2,(g+v)/2),S=h-c,A=p-m,z=v-g,k=new xe().set(bn*S,0,wn*z,b,0,A,0,(m+p)/2,-wn*S,0,bn*z,M,0,0,0,1);(x===5?t:e).push({matrix:k,color:y,kind:x,region:w})}const f=[.34,.372,.338],d=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,f);for(let c=0;c<15;c++){const h=.24+c*2.777;if(l(h-.097,h+.097,10.72,31.12,.202,.443,o),l(h-.052,h+.052,10.72,31.12,.438,.46,f),c!==14)for(let m=0;m<5;m++){const p=11.42+m*4.038;l(h+.114,h+2.665,p,p+2.91,.222,.278,d),l(h+.21,h+2.569,p+.111,p+2.806,.276,.29,n,6),l(h+.108,h+2.67,p-.066,p+.04,.242,.447,f),l(h+.108,h+2.67,p-.095,p-.058,.425,.456,o),l(h+.108,h+2.67,p+2.911,p+2.946,.22,.33,o)}}for(const[c,h]of[[0,25.44],[30.9,40.09]])l(c,h,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,a),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const c of[25.39,30.81]){l(c,c+.12,5.08,9.18,-12,-6.35,r);for(let h=0;h<5;h++)l(c-.04,c+.16,6.1,9.16,-7.2-h,-7.14-h,a)}for(let c=0;c<6;c++)l(25.5,30.81,6.42+c*.38,6.76+c*.38,-11.95,-11.72,r,2,[0,96+c%4*128,1800,124]),l(25.47,30.82,6.36+c*.38,6.42+c*.38,-12,-11.69,a),l(26.02,30.2,9.11,9.16,-6.71-c*.86,-6.63-c*.86,s,1);for(const c of[0,39.96])l(c,c+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,n);for(let c=1;c<30;c++)l(c*1.345,c*1.345+.009,10.06,10.64,.225,.238,n);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function u(c,h,m,p,g=!1){l(c,h,m,9.91,p-.025,p,r,5);for(const v of[c,h])l(v-.046,v+.046,m-.04,9.97,p-.09,p+.062,o);for(const v of[m+.06,9.84,...g?[8.76]:[]])l(c,h,v-.044,v+.044,p-.06,p+.055,n);if(g){const v=(c+h)/2;l(v-.038,v+.038,m,8.76,p-.077,p+.068,o);for(const y of[v-.142,v+.142]){l(y-.018,y+.018,6.91,7.77,p+.115,p+.148,[.801,.648,.391]);for(const x of[7.03,7.65])l(y-.016,y+.016,x,x+.03,p+.02,p+.14,o)}l(c+.07,h-.07,8.94,9.43,p+.017,p+.033,r,2,[0,850,1024,160])}}for(let c=0;c<6;c++)u(.17+c*2.78,.17+(c+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let c=0;c<8;c++)u(17.06+c*2.85,17.06+(c+1)*2.85,6.098,-3.14,c===3||c===4);for(const c of[22.47,33.47])l(c-.31,c+.31,5.12,9.96,-.73,-.125,i),l(c-.32,c+.32,5.11,6.46,-.75,-.1,n),l(c-.32,c+.32,9.74,9.96,-.75,-.1,o);for(let c=0;c<4;c++)for(let h=0;h<24;h++){const m=.86+h*1.66,p=-.67-c*1.56;l(m-.17,m+.17,9.857,9.94,p-.17,p+.17,n),l(m-.115,m+.115,9.848,9.861,p-.115,p+.115,s,1)}for(let c=0;c<22;c++){if(c>=14&&c<=16)continue;const h=.25+c*1.8,m=-5.85+c%3*.07;l(h,h+.045,6.16,9.14,-6.28,m+.04,a);for(let p=0;p<7;p++){const g=6.25+p*.407;l(h,h+1.79,g,g+.044,-6.29,m+.04,a),l(h+.05,h+1.78,g+.045,g+.406,-6.26,m,r,2,[(c*3+p)%4*512,96+128*((c+p)%4),505,124])}l(h,h+1.79,9.13,9.2,-6.3,m+.1,a)}for(let c=0;c<11;c++){const h=c<6?.61+c*2.78:17.65+(c-6)*2.84+(c>=9?5.7:0),m=c<6?-.43:-3.7,p=c<6?6.96:6.23;l(h,h+1.85,p,p+.52,m-.91,m,a);for(let g=0;g<3;g++){const v=p+.52+g*.32,y=m-g*.305;l(h-.035,h+1.89,v,v+.04,y-.33,y+.04,r);for(let x=0;x<6;x++){const w=h+.047+x*.303,b=.165+.035*((x+g+c)%3),M=(c*7+g*3+x*5)%16;l(w,w+b,v+.04,v+.285+b*.3,y-.115,y-.044,r,2,[M*128+2,642,124,188])}}}return{solids:e,glass:t}}const W5=`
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
}`,N5=`
uniform bool daylight,ready;
uniform sampler2D grain,ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
 ${Ae}
 ${Se}
 ${yr}
 ${gr}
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
}`;function Yh(){const e={value:!1},t={value:null};return typeof document<"u"&&(t.value=ba("/kirjatalo.webp",!1,()=>{e.value=!0})),{ink:t,ready:e}}function $5(e,t,{ink:o,ready:n}=Yh()){const a=new bo;e.add(a);const{solids:i,glass:r}=B5();for(const s of[i,r]){const l=new Io;l.setAttribute("kind",new Ot(Float32Array.from(s,u=>u.kind),1)),l.setAttribute("crop",new Ot(new Float32Array(s.flatMap(u=>u.region)),4));const f=new O({vertexShader:W5,fragmentShader:N5,uniforms:{...we,...Vn,...jn,daylight:U,grain:t??{value:null},ink:o,ready:n},transparent:s===r,depthWrite:s!==r}),d=new $e(l,f,s.length);s.forEach(({matrix:u,color:c},h)=>{d.setMatrixAt(h,u),d.setColorAt(h,new ut(...c))}),d.name=s===r?"Bookstore glass":"Kirjatalo",s===r?d.renderOrder=-1:d.layers.enable(1),a.add(d)}return er(a,[Na(...wl(20,.29),wn,bn,39.2,11.42,30.52,.62),Na(...wl(8.5,.041),wn,bn,16.7,6.93,9.91),Na(...wl(28.46,-3.14),wn,bn,22.8,6.18,9.91)]),()=>{var s;er(a,null),a.removeFromParent();for(const l of a.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=o.value)==null||s.dispose()}}const O5="9326-4741-15-18652-9482";function G5(e){const t=[],o=[.855,.837,.781],n=[.632,.624,.595],a=[.295,.285,.255],i=[.52,.535,.516];function r(u,c,h,m,p,g,v){t.push({x:(u+c)/32,y:-(h+m)/32,z:(p+g)/2,w:(c-u)/16,h:(m-h)/16,d:g-p,color:v})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,n);for(const[u,c,h]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(u,c,9,58,.028,.111,n);for(const[m,p]of[287,242,197,151,106].map((g,v)=>[g,v])){r(u,c,m-3,m,0,1.63,n),r(u,c,m-18,m-2,1.5,1.61,o),r(u,c,m-18.7,m-18,1.47,1.65,i),r(u,c,m-3.7,m-3,1.615,1.643,a);for(const g of[u,c-1.6])r(g,g+1.6,m-18,m-3,.02,1.51,o),r(g-.25,g+1.85,m-18.7,m-18,0,1.55,i);for(let g=u+14;g<c-2;g+=14)r(g,g+.29,m-18,m-4,1.609,1.621,n);if(r(h-12,h+12,m-46,m-3,.04,1.53,o),r(h+11,h+12.6,m-45,m,1.5,1.665,i),Math.sin(p*37+c)>.26){r(c-14,c-3,m-19,m-14,1.61,1.84,[.5,.273,.185]),r(c-14.4,c-2.6,m-20,m-19,1.6,1.86,[.29,.17,.126]);for(let g=0;g<45;g++){const v=g*2.39996+p+c,y=c-13.9+g%9*1.21,x=1.65+Math.sin(v)*.67,w=g%8===0;r(y,y+.94,m-20-x*1.52,m-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(v),.32+.11*Math.cos(v),.109]),t.at(-1).tilt=v}}}r(u-1,c+1,58,62,0,1.71,n),r(u-1,c+1,57.4,59,0,1.74,a)}for(const u of[6,150,332,514,695,773]){r(u,u+1.6,7,301,.015,.133,a);for(let c=18;c<286;c+=45)r(u-.18,u+1.78,c,c+1,.012,.15,i)}const s=new O({uniforms:{daylight:U,...we,grain:e},vertexShader:`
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
 ${Se}
 ${Ae}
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
}`}),l=new $e(new Io,s,t.length),f=.81942387,d=-.57318803;return t.forEach(({x:u,y:c,z:h,w:m,h:p,d:g,color:v},y)=>{if(l.setMatrixAt(y,new xe().set(d*m,0,f*g,-781.120387+d*u+f*h,0,p,0,29.555105+c,-f*m,0,d*g,-815.103864-f*u+d*h,0,0,0,1)),t[y].tilt!==void 0){const x=t[y].tilt,w=new xe;l.getMatrixAt(y,w);const b=new xe().makeRotationFromEuler(new Un(.87*Math.sin(x),x,.7*Math.cos(x)));w.scale(new F(1/m,1/p,1/g)).multiply(b).scale(new F(m,p,g)),l.setMatrixAt(y,w)}l.setColorAt(y,new ut(...v))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const X5={"17-74615-37938":222,"17-74615-37939":33,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":24,"17-74619-37936":108,"17-74619-37939":232,"17-74619-37940":129,"17-74619-37943":297,"17-74620-37935":25,"17-74620-37936":81,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":76,"17-74624-37940":73,"17-74624-37942":99,"18-149234-75875":260,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1310,"9325-4740-15-18650-9481":113,"9325-4740-15-18651-9480":808,"9325-4740-15-18651-9481":2612,"9325-4741-15-18651-9482":309,"9325-4741-15-18651-9483":302,"9325-4742-15-18650-9485":542,"9325-4742-15-18651-9485":206,"9325-4743-15-18650-9486":292,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1128,"9325-4743-15-18651-9487":3110,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":115,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":105,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2205,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":299,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":45,"9326-4741-15-18652-9482":3657,"9326-4741-15-18652-9483":5155,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1078,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3698,"9326-4742-15-18652-9485":1864,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":472,"9326-4742-16-37306-18969":1566,"9326-4742-16-37306-18970":1191,"9326-4742-16-37306-18971":862,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":118,"9326-4742-17-74614-37940":210,"9326-4742-17-74614-37941":322,"9326-4742-17-74614-37942":389,"9326-4742-17-74614-37943":365,"9326-4742-17-74615-37938":522,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":307,"9326-4742-17-74615-37941":130,"9326-4742-17-74615-37942":497,"9326-4742-17-74615-37943":188,"9326-4742-17-74615-37944":34,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2542,"9326-4743-15-18652-9487":391,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":223,"9326-4743-16-37306-18972":232,"9326-4743-16-37306-18973":106,"9326-4743-16-37307-18973":1340,"9326-4743-17-74614-37944":220,"9326-4743-17-74614-37945":203,"9326-4743-17-74615-37943":6,"9326-4743-17-74615-37944":278,"9326-4743-17-74615-37945":221,"9326-4743-17-74616-37944":26,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2094,"9327-4740-15-18654-9481":1350,"9327-4740-15-18655-9479":81,"9327-4740-15-18655-9480":1484,"9327-4740-15-18655-9481":4741,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":183,"9327-4741-15-18654-9482":1999,"9327-4741-15-18654-9483":735,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3608,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":804,"9327-4741-16-37311-18966":125,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":219,"9327-4741-17-74622-37934":145,"9327-4741-17-74622-37935":248,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":270,"9327-4743-15-18654-9487":515,"9327-4743-15-18655-9487":200,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":673,"9327-4743-16-37309-18973":493,"9327-4743-16-37310-18973":174,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":34,"9327-4743-17-74616-37943":4,"9327-4743-17-74616-37944":441,"9327-4743-17-74616-37945":328,"9327-4743-17-74617-37944":102,"9327-4743-17-74617-37945":411,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":52,"9327-4743-17-74618-37945":361,"9327-4743-17-74619-37944":107,"9327-4743-17-74619-37945":142,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":86,"9328-4740-15-18655-9480":79,"9328-4740-15-18656-9480":861,"9328-4740-15-18656-9481":1878,"9328-4740-15-18657-9480":350,"9328-4740-15-18657-9481":2968,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1643,"9328-4741-15-18657-9483":355,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":79,"9328-4742-15-18657-9485":306,"9328-4742-16-37313-18970":305,"9328-4742-16-37313-18971":81,"9328-4742-17-74624-37940":280,"9328-4742-17-74624-37941":174,"9328-4742-17-74624-37942":287,"9328-4742-17-74625-37940":307,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":135,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":106,"9329-4744-15-18658-9488":101,"9329-4744-15-18658-9489":157},H5=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484","9326-4742-17-74614-37942","9326-4742-17-74614-37943","9326-4742-17-74615-37942","9326-4742-17-74615-37943","9326-4743-16-37307-18973","9326-4743-17-74614-37944","9326-4743-17-74615-37944","9326-4743-17-74615-37945","9327-4740-15-18655-9481","9327-4741-15-18655-9482","9327-4743-16-37308-18973","9327-4743-17-74616-37944","9327-4743-17-74616-37945","9327-4743-17-74617-37944","9327-4743-17-74617-37945","9327-4743-17-74618-37945"],g1=[8,16,24],ui=608;async function Y5(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),n=await new Response(o).arrayBuffer();if(n.byteLength!==4+ui*ui*g1.length||new DataView(n).getUint32(0,!0)!==K5(t))throw Error("Stale city sections");return new Uint8Array(n,4)}function K5(e){let t=2166136261;for(const{key:o}of e)for(const n of o)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0}function Z5(e,t){const{x:o,z:n}=t.position,a=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const f=(l+.5)*2/s-1,d=(f+i[8])/i[0],u=a[0]*d-a[8],c=a[2]*d-a[10],h=1.6/Math.hypot(u,c),m=u*h,p=c*h;let g=(1<<g1.length)-1;for(let v=1;v<=470&&g;v++){const y=Math.floor((o+v*m)*.5),x=Math.floor((n+v*p)*.5);if(!(y<0||x<0||y>=ui||x>=ui))for(let w=0;w<g1.length;w++){if(!(g&1<<w))continue;const b=e[y+(x+w*ui)*ui];if(!b||(g&=~(1<<w),v<95))continue;const M=(w===0?1.95:w===1?.79:.46)*(1-.68*f*f)*(1-.00155*v);r.set(b-1,(r.get(b-1)||0)+M)}}}return r}const y1=new WeakMap;function Kh(e,t){var c,h,m;const o=e.geometry;let n=y1.get(e);if(!n){if(!t.length)return;n={material:e.material,uv:o.attributes.uv,corners:(c=o.index)==null?void 0:c.array.slice()},y1.set(e,n);const p=n.uv.count;o.index||o.setIndex(new ge(p>65535?new Uint32Array(p):new Uint16Array(p),1).setUsage(Kt)),o.setAttribute("uv",new ge(new Float32Array(p*2),2).setUsage(Kt))}o.clearGroups();const a=n.corners,i=(a==null?void 0:a.length)??n.uv.count,r=o.index.array,s=o.attributes.uv,l=new Uint8Array(i/3),f=[n.material];for(const{group:p,material:g}of t){const v=f.length;f.push(g);for(const[y,x,w,b,M,S]of p.spans){l.fill(v,y/3,(y+x)/3);for(let A=y;A<y+x;A++){const z=a?a[A]:A;s.setXY(z,n.uv.getX(z)*w+M,n.uv.getY(z)*b+S)}}}const d=new Uint32Array(f.length);for(const p of l)d[p]+=3;let u=0;d.forEach((p,g)=>{p&&o.addGroup(u,p,g),d[g]=u,u+=p});for(let p=0;p<i;p+=3){const g=l[p/3],v=d[g];for(let y=0;y<3;y++){const x=a?a[p+y]:p+y;r[v+y]=x,g||s.setXY(x,n.uv.getX(x),n.uv.getY(x))}d[g]+=3}(m=(h=e.userData).refitWalls)==null||m.call(h),s.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?f:n.material}const _s=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])_s.push({x:t,y:e,ray:new Dm,hit:null,d:0});const is=new Yt,Kd=new F;function Q5(e,t,o,n=105){const a=t.position;for(const i of _s)i.ray.origin.copy(a),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(a).normalize(),i.hit=null,i.d=n;for(const i of e){i.score=0;for(const r of i.group.spans)if(is.min.fromArray(r,6),is.max.fromArray(r,9),!(!o.intersectsBox(is)||is.distanceToPoint(a)>n))for(const s of _s){if(!s.ray.intersectBox(is,Kd))continue;const l=Kd.distanceTo(a);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of _s)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of _s)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function Zh(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function J5(e,t){Kh(e,t.filter(o=>o.material))}function ev(e,t){var n,a;Uh(e);const o=e.userData.wallGroups;if(o){Kh(e,[]);for(const i of o)i.wanted=!1,(n=t==null?void 0:t.residentWalls)==null||n.delete(i),(a=t==null?void 0:t.wantedWalls)==null||a.delete(i),i.material&&Zh(i);delete e.userData.wallGroups}}async function Qh(e,t){const o=await Ce("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function Jh(e,t){Hh(e.residentWalls,e.wantedWalls,o=>{Zh(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)J5(o,o.userData.wallGroups)}async function tv(e,t,o){var l;const n=await(await Qh(e.group.key+".webp",t)).blob();if(!e.wanted)return;const a=await wa(n,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await gt(),!e.wanted||t.controller.signal.aborted){a.close();return}const i=new ro(a);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=y1.get(r))==null?void 0:l.material)??r.material;e.material=new O({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),Jh(t,new Set([r]))}function ov(e,t,o,n,a){var u;if(!n||!a)return;const i=c=>{const h=c.geometry;return h.boundingBox||h.computeBoundingBox(),Math.max(o,h.boundingBox.distanceToPoint(n.position))},r=n.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(c=>i(c)<=s+1))return;e.requestedWalls=!0,Qh(e.blockPhotos?rt?e.blockPhotos+".json":"blocks.json":"index.json",e).then(c=>c.json()).then(c=>{e.blockPhotos&&rt?(Object.assign(rt,c.photos),e.wallIndex=c.groups):e.wallIndex=c}).catch(c=>{e.controller.signal.aborted||console.warn("Native wall unavailable",c)});return}const l=[];for(const c of e.active.values()){const h=e.wallIndex[c.name];if(h){if(e.blockPhotos||qh(c,i(c)),!c.userData.wallGroups){const m=((u=c.geometry.index)==null?void 0:u.count)??c.geometry.attributes.position.count;if(!h.every(p=>p.spans.every(([g,v])=>g>=0&&v>0&&g+v<=m&&g%3===0&&v%3===0)))continue;c.userData.wallGroups=h.map(p=>({mesh:c,group:p}))}for(const m of c.userData.wallGroups)m.failed||l.push(m)}}if(!l.length)return;const f=o<s+23?Q5(l,n,a,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(f),e.residentWalls=new Set;for(const c of l)c.wanted=e.wantedWalls.has(c),c.material&&e.residentWalls.add(c);if(Jh(e,new Set),e.wallBusy)return;const d=f.find(c=>!c.material);d&&(e.wallBusy=!0,tv(d,e,t).catch(c=>{e.controller.signal.aborted||(d.failed=!0,console.warn("Native wall unavailable",c))}).finally(()=>{e.wallBusy=!1}))}function A0(e,t,o){Xa(),w5(e.city,t.active,o)}function e3(e,t){var a,i;ev(e,t),(i=(a=e.userData).releaseShop)==null||i.call(a);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const n=e.material.uniforms.photo.value;n.image.close(),n.dispose(),e.material.dispose()}function t3(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,ar.discard(t),t.controller.abort();for(const o of t.active.values())e3(o,t);t.active.clear(),A0(e,t)}}async function tc(e,t,o){const n=await Ce("/city/detail/"+e,{priority:o?"low":"auto",signal:AbortSignal.any([...o?[o]:[],t.controller.signal,AbortSignal.timeout(12e3)])});if(!n.ok)throw Error(e+" HTTP "+n.status);return n}function o3(e,t){Hh(e.active,e.wanted,o=>{e3(e.active.get(o),e),e.active.delete(o);for(const[n]of o.ranges)t.add(n)})}const Vr=new WeakMap;function av(e,t,o){var a;if(!o||!((a=t==null?void 0:t.extensions)!=null&&a.has("WEBGL_provoking_vertex"))||!t.extensions.has("KHR_parallel_shader_compile"))return;const n=e.city[0];if(!Vr.has(n)){const{uniforms:i,defines:r,side:s,vertexShader:l,fragmentShader:f}=n.material,d=new O({uniforms:i,defines:{...r,DETAIL_FLAT:1},side:s,vertexShader:l,fragmentShader:f});n.material.addEventListener("dispose",()=>{Vr.delete(n),d.dispose()});const u=new he(n.geometry,d);Vr.set(n,Vc(t,u,o,e.quality).then(()=>{var c;t.properties.has(d)&&((c=t.properties.get(d).currentProgram)==null||c.getUniforms())}).catch(()=>{}))}return Vr.get(n)}async function nv(e,t,o,n,a){var l;const i=iv(e,t,o,n,a),r=o.key===q5?Yh():void 0;let s;try{s=await i}finally{s!=null&&s.prepared.bookshop||(l=r==null?void 0:r.ink.value)==null||l.dispose()}s&&sv(e,t,o,s,r)}function a3(e,t,o){return Promise.all([tc(e.key+".bin",t,o).then(n=>n.blob()),tc(e.key+".webp",t,o).then(n=>n.blob())])}async function iv(e,t,o,n,a){const i=av(e,n,a),r=ar.take(o),[s,l]=r&&await r||await a3(o,t);if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:f,mesh:d}=await wa(l,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:s,key:o.key,centre:e.key==="9327-4742",flat:!!i});if(d.indices&&await i,await gt(),!t.wanted.has(o)||t.controller.signal.aborted){f.close();return}const u=new ro(f);if(u.flipY=!1,u.anisotropy=4,u.needsUpdate=!0,!(n&&f.width>=2048&&!await Xh(n,u,t.controller.signal,()=>t.wanted.has(o))))return{prepared:d,photo:u}}function sv(e,t,o,{prepared:n,photo:a},i){const r=new Te,{vertices:s,bookshop:l,normals:f,min:d,max:u,center:c,radius:h}=n;n.indices&&r.setIndex(new ge(n.indices,1));const m=new Ic(s,5);r.setAttribute("position",new Oe(m,3,0)),r.setAttribute("uv",new Oe(m,2,3)),r.setAttribute("normal",new ge(f,3)),r.boundingBox=new Yt(new F(...d),new F(...u)),r.boundingSphere=new dt(new F(...c),h);const p=e.city[0].material,g=new O({uniforms:{...p.uniforms,roofLimit:{value:u[1]},photo:{value:a}},side:p.side,defines:r.index?{...p.defines,DETAIL_FLAT:1}:p.defines,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),v=new he(r,g);if(v.userData.refitWalls=Oi(v,n.boxes),r.index){const x=v.onBeforeRender,w=v.onAfterRender;v.onBeforeRender=function(b,M,S,A,z,k){x.call(this,b,M,S,A,z,k);const P=b.extensions.get("WEBGL_provoking_vertex");P.provokingVertexWEBGL(P.FIRST_VERTEX_CONVENTION_WEBGL)},v.onAfterRender=function(b,M,S,A,z,k){try{w.call(this,b,M,S,A,z,k)}finally{const P=b.extensions.get("WEBGL_provoking_vertex");P.provokingVertexWEBGL(P.LAST_VERTEX_CONVENTION_WEBGL)}}}if(v.layers.enable(1),v.name=o.key,l&&(v.userData.releaseShop=$5(v,p.uniforms.grain,i)),o.key===O5){const x=G5(p.uniforms.grain);v.userData.balconies=x,v.add(x)}t.active.set(o,v),e.group.add(v);const y=new Set(o.ranges.map(([x])=>x));o3(t,y),A0(e,t,y)}const rv=new Set(H5);function lv(e){A4();const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return tc(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(n=>n.ranges.every(([a,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[a])==null?void 0:s.geometry.index.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const Zd={matrixWorld:new xe},Qd=new lo,yf=new xe,Yn=new Yt,Kn=new F;function n3(e,t,o,n,a,i,r){var x;if(!((x=e.city)!=null&&x.length))return;const s=e.key==="9327-4742",l=s?390:480,f=t-(e.x??0)*1216,d=o-(e.y??0)*1216,u=Math.hypot(Math.max(-f,f-1216,0),Math.max(-d,d-1216,0));if(n>l+100&&u<340&&Uc())return;if(n>l+100||u>190){t3(e);return}if(!e.detailPhotos&&(n>l||u>155))return;const c=e.detailPhotos||lv(e);if(!c.pages)return;const h=a==null?void 0:a.position,m=s&&h&&i&&n<120&&h.y<22&&Math.abs(a.matrixWorld.elements[9])<.32&&t>550&&o>670;m&&!c.sectionsRequested&&(c.sectionsRequested=!0,tc("sections.bin",c).then(w=>Y5(w,c.pages)).then(w=>{c.sections=w}).catch(()=>{c.controller.signal.aborted||console.warn("Using distance-based city detail")}));const p=m&&c.sections?Z5(c.sections,a):null;P0=!0;const g=xf(e,c,t,o,n,a,i,s,u,p);c.wanted=new Set(g.map(w=>w.page));const v=new Set;if(o3(c,v),v.size&&A0(e,c,v),!s&&!c.blockPhotos){for(const w of c.active.values())if(rv.has(w.name)){c.blockPhotos=e.key;break}}if((s||c.blockPhotos)&&ov(c,e.compact,n,a,i),h)for(const w of c.active.values())X5[w.name]&&(w.geometry.boundingBox||w.geometry.computeBoundingBox(),qh(w,Math.max(n,w.geometry.boundingBox.distanceToPoint(h)),h));if(c.loading)return;const y=g.find(w=>!c.active.has(w.page));if(!y){if(We&&!m&&u===0){const w=We.turn&&n<112&&a&&i;if(w){const S=Zd.matrixWorld.makeTranslation(We.x,0,We.z).multiply(yf.makeRotationY(We.turn)).multiply(yf.makeTranslation(-t,0,-o)).multiply(a.matrixWorld);Qd.setFromProjectionMatrix(yf.copy(S).invert().premultiply(a.projectionMatrix))}const M=(w?xf(e,c,We.x,We.z,n,Zd,Qd,s,u,null):xf(e,c,We.x,We.z,We.distance??n,a,i,s,u,null,We.dx??We.x-t,We.dz??We.z-o,We.dy??0)).find(S=>!c.active.has(S.page));M&&(la={state:c,page:M.page})}return}ar.demand(!0),c.loading=!0,nv(e,c,y.page,r,a).catch(w=>{c.controller.signal.aborted||(c.failed.add(y.page),console.warn("Using base municipal detail",w))}).finally(()=>{ar.demand(!1),c.loading=!1})}function xf(e,t,o,n,a,i,r,s,l,f,d=0,u=0,c=0){let h=0;const m=i&&a>112?i.position.y+c:0;if(r&&a>112&&m>38){const v=i.position;Kn.set(0,-.93,.5).unproject(i).sub(v),Kn.y<0&&(Kn.multiplyScalar((22-m)/Kn.y).add(v),h=Ne.smoothstep(a,112,175)*(1-Ne.smoothstep(m,142,250)))}const p=[];for(const[v,y]of t.pages.entries()){if(t.failed.has(y))continue;const[x,w,b,M]=y.bounds,S=Math.hypot(Math.max(x-o,0,o-b),Math.max(w-n,0,n-M)),A=t.active.has(y)?s?32:12+20*Ne.smoothstep(a,24,60):0,z=(f==null?void 0:f.get(v))||0;if(z>=3){const k=1+.64*(1-Ne.smoothstep(Math.min(b-x,M-w),55,138));p.push({score:-130-z*11*k-A,page:y})}else if(S-A<225){let k=0;if(i&&r&&a<175&&(Yn.min.set(x-d,-2-c,w-u),Yn.max.set(b-d,60-c,M-u),r.intersectsBox(Yn))){const _=i.matrixWorld.elements,T=s?132:35+97*Ne.smoothstep(a,24,126),E=o-_[8]*T,B=n-_[10]*T,N=Math.hypot(Math.max(x-E,0,E-b),Math.max(w-B,0,B-M));if(k=(1-Ne.smoothstep(a,60,175))*(67+Math.max(0,157-N)*1.32),!s&&a<60){const J=_[12]+d-_[8]*5,X=_[14]+u-_[10]*5,W=Math.hypot(Math.max(x-J,0,J-b),Math.max(w-X,0,X-M));k+=74*(1-Ne.smoothstep(W,0,9))*(1-Ne.smoothstep(a,24,60))}}if(h>0&&(Yn.min.set(x-d,-c,w-u),Yn.max.set(b-d,48-c,M-u),r.intersectsBox(Yn))){const _=Kn.x+d,T=Kn.z+u,E=Math.hypot(Math.max(x-_,0,_-b),Math.max(w-T,0,T-M));k+=h*166*(1-Ne.smoothstep(E,0,72))}const P=s?0:105*(1-Ne.smoothstep(Math.min(b-x,M-w),10,105))*(k&&a<60?Ne.smoothstep(S,6,32):1),L=Math.hypot((x+b)*.5-o,(w+M)*.5-n);p.push({score:S-A+L*.15-k+P,page:y})}}const g=s?e.compact?2:4:e.compact||l>0?1:2;return p.sort((v,y)=>v.score-y.score).slice(0,g)}const cv=v5(),fv=m5(),ar=g5();let We,la,P0,x1;function dv(e,t,o,n,a,i,r,s,l){var c;P0=!1,la=We=null;const f=navigator.connection;if(e<5e3||n>300||(c=globalThis.document)!=null&&c.hidden||!navigator.onLine||f!=null&&f.saveData||f!=null&&f.effectiveType&&f.effectiveType!=="4g"||f!=null&&f.downlink&&f.downlink<5)return;const d=x1?1.05:.85,u=fv(e,t,o,a,i,d,s,l);if(We=cv(e,t,o,n,r,.55)??u,r&&u&&We===u&&Math.hypot(u.x-t,u.z-o)>60*d){const h=.66/d;return u.x=t+(u.x-t)*h,u.z=o+(u.z-o)*h,!0}}function uv(e){x1=!!We&&!P0,ar.update(e,la==null?void 0:la.state,la==null?void 0:la.page,a3,x1,We==null?void 0:We.fast),la=We=null}Em.setURLModifier(vr);"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{setTimeout(()=>{var e;return(e=navigator.serviceWorker.controller)==null?void 0:e.postMessage({type:"retain-opening"})},3500)},{once:!0}),setTimeout(()=>navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e)),0));function hv(e,t,o){if(o<610)return[];const n=Math.floor(e/304),a=Math.floor(t/304),i=e/304-n,r=t/304-a,s=(l,f)=>"/ortho/pages/"+(9327+Math.floor(l/4))+"-"+(4742+Math.floor(f/4))+"-"+((l&3)+4*(f&3))+".webp";return[s(n,a),Math.abs(i-.5)>Math.abs(r-.5)?s(n+(i<.5?-1:1),a):s(n,a+(r<.5?-1:1))]}let Jd,e2=0,wf=!1;function pv(e,t,o,n){var r;const a=navigator.connection;if(o<610||wf||e2>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||a!=null&&a.saveData||a!=null&&a.effectiveType&&a.effectiveType!=="4g"||a!=null&&a.downlink&&a.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if(Jd!==i){Jd=i;return}wf=!0,window.requestIdleCallback(async s=>{var l;try{if(s.timeRemaining()<4||!n()||(await(await Ue(async()=>{const{prepareGround:f}=await import("./ortho-stream-mQNGl8Kn.js");return{prepareGround:f}},__vite__mapDeps([8,2,4,5]))).prepareGround(Math.floor(e/1216),Math.floor(t/1216)),!n()))return}catch{return}finally{wf=!1}for(const f of hv(e,t,o)){const d=vr(f);if(!(!d.startsWith("/hsl-3d/data/")||t2.has(d))){t2.add(d),e2++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:d});break}}})}const t2=new Set;function mv(e,t=[]){const o=e?.77:1;let n=o,a=0,i=0,r=0,s=0,l,f=12e3,d=!1,u=0,c,h=!1;function m(p,g){const v=p-c;c=p,v>0&&v<25?(u=0,d=!1):h&&(v>=32&&v<=35?++u>=6&&(d=!0):u=0),h=g}for(const p of t)m(p,!0);return h=!1,{ceiling:o,tick:m,sample(p,g=!1){const v=p-l;return l=p,g||!(v>0)||v>350?(r=i=a=s=0,n):(s+=v,r++,v>(d?42:25)&&i++,s<850||(i>=Math.max(4,r*.09)?(n=Math.max(.55,n-(i>r*.35?.15:.08)),a<3e3&&(f=Math.min(45e3,f*1.5)),a=0):(a=i<=1?a+s:0,a>=f&&n<o&&(n=Math.min(o,n+.05),a=0)),r=i=s=0),n)}}}function vv(){let e,t=0,o=1e3/60;return(n,a)=>{const i=n-e;if(e=n,!a||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function gv(e){let t=0,o=0,n,a=0;return{wake(i){t=i+1300,a<30&&(o=0)},rate(i,r,s){return r||i<t?60:s>3900?8:!e&&s<110?60:s<500?30:e?10:12},ready(i,r){const s=1e3/r,l=i-n;return n=i,a!==r&&(o=0),a=r,r===60&&Math.abs(l-s)<.16&&o>i&&(o=i),i+1<o?!1:(o=(i-o>s?i:o)+s,!0)}}}const yv=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],xv=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let o2,bf,a2;function i3(e=Date.now()){const t=Math.floor(e/36e5);return t!==o2&&(bf=n2(t),a2=n2(t+1),o2=t),bf+(a2-bf)*(e/36e5-t)}function n2(e){const{day:t,h:o}=y0(e*36e5);return(t===6||t===0?xv:yv)[o]}function oc(e){return(e+.5)*.618033988749895%1}function ac(e){const t=globalThis.__hslBoot,o=vr(e),n=t==null?void 0:t.get(o);return n&&t.delete(o),n}async function s3(e){const t=await ac(e);if(t)return t;const o=await Ce(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Yo=40*lt+1,nr=32*lt+1;function Mf(e){const t=new Int8Array(e),o=new Int16Array(nr*Yo);let n=0;for(let i=0;i<nr;i++){let r=0,s=0;for(let l=i*Yo;l<(i+1)*Yo;l++){const f=i?o[l-Yo]:0;let d=t[n++];d===-128&&(d=t[n++]&255|t[n++]<<8),r=o[l]=r+f-s+d,s=f}}if(n!==t.length)throw Error("Unexpected elevation grid size");const a=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)a.set(r+","+i,r3(o,r,i));return{heights:o,regions:a}}const Fi=lt*8/4;function r3(e,t,o,n){const a=Fi+1,i=new Float32Array(a*a);if(!e&&!n)return i.fill(-2);const r=(t+23)*lt,s=(o+22)*lt,l=new Int16Array(a+1);l.fill(32767);for(let f=-1;f<a;f++){const d=s+f*4,u=Math.max(d,0),c=Math.min(nr-1,d+4);let h=32767;for(let m=-1;m<a;m++){const p=r+m*4,g=Math.max(p,0),v=Math.min(Yo-1,p+4);let y=32767;for(let w=u;w<=c;w++){if(n){for(let M=g;M<=v;M++)y=Math.min(y,_0(n,M,w));continue}const b=w*Yo+v;for(let M=w*Yo+g;M<=b;M++)y=Math.min(y,e[M])}const x=Math.min(l[m+1],y);l[m+1]=y,m>=0&&f>=0&&(i[f*a+m]=Math.min(x,h)*.1-2),h=x}}return i}const wv=Math.ceil(Yo/8);function _0(e,t,o){const n=(o>>3)*wv+(t>>3),a=e.address[n];if(!a)return e.base[n];const i=(o&7)*8+(t&7);return a>0?e.base[n]+e.bytes[(a-1)*64+i]:e.full[(-a-1)*64+i]}const Ko=4*lt+4,st=Ko*2+1,Cs=2,pn=(4-Cs)*lt,hi=st-pn,bv=[[pn,pn,hi,hi]],Mv=[[0,0,st,pn],[0,pn,pn,hi],[hi,pn,st,hi],[0,hi,st,st]];function l3(e,t,o=new Int16Array(st*st)){const n=new Int8Array(e);let a=0;for(const[i,r,s,l]of t)for(let f=r;f<l;f++){let d=0,u=0;for(let c=f*st+i,h=f*st+s;c<h;c++){const m=f>r?o[c-st]:0;let p=n[a++];p===-128&&(p=n[a++]&255|n[a++]<<8),d=o[c]=p+d+m-u,u=m}}if(a!==n.length)throw Error("Invalid centre grid");return o}function zv(e){const t=new Map,o=Fi+1,n=new Float32Array(o*o).fill(-2);for(let a=-22;a<10;a+=8)for(let i=-23;i<17;i+=8){if(i>=4||i+8<=-4||a>=4||a+8<=-4){t.set(i+","+a,n);continue}const r=n.slice();t.set(i+","+a,r);for(let s=0;s<o;s++){const l=a*lt+s*4;if(!(Math.abs(l)>Ko-4))for(let f=0;f<o;f++){const d=i*lt+f*4;if(Math.abs(d)>Ko-4)continue;let u=32767;for(let c=-4;c<=4;c++){const h=(Ko+l+c)*st+Ko+d;for(let m=h-4;m<=h+4;m++)u=Math.min(u,e[m])}r[s*o+f]=u*.1-2}}}return t}let pi;async function kv(e){if(typeof Worker>"u")return Mf(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-BymPVhww.js",import.meta.url),{type:"module"}),await new Promise((o,n)=>{t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=n,t.postMessage(e,[e])})}catch{return e.byteLength?Mf(e):Mf(await C0())}finally{t==null||t.terminate()}}let Co,ya,Sv,Mn=Yo,Vs=nr,ir=23*lt,Bc=22*lt;async function C0(e="/terrain.bin"){return s3(e)}let uo=!1,sr=!1,bl,zf,Br=0;async function nc(e){const t=await C0(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(Co=l3(t,bv),uo=sr=!0):({heights:Co,blocks:ya,regions:pi}=await kv(t),uo=sr=!1),Mn=uo?st:Yo,Vs=uo?st:nr,ir=uo?Ko:23*lt,Bc=uo?Ko:22*lt}async function c3(){const e=await C0("/surround.bin");l3(e,Mv,Co),pi=void 0,sr=!1,performance.mark("hsl-surround")}async function T0(){await f3(),sr&&(bl??(bl=c3().catch(async()=>{try{await nc()}finally{bl=void 0}})),await bl)}function Av(e,t){return sr?(!bl&&performance.now()>=Br&&T0().catch(()=>{Br=performance.now()+5e3}),e>=-Cs&&e<Cs&&t>=-Cs&&t<Cs):!uo||e>=-4&&e<4&&t>=-4&&t<4?!0:(!zf&&performance.now()>=Br&&(zf=nc().catch(o=>{zf=null,Br=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function i2(){return uo}async function Pv(){var e,t;if((e=rt)!=null&&e["/centre.bin"])try{await nc("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await c3();return}catch(o){console.warn("Loading full terrain",o)}return nc()}function f3(){return Sv??(Sv=Pv().catch(e=>{console.warn("Terrain unavailable",e)}))}function ua(e,t){return(ya?_0(ya,e,t):Co[t*Mn+e])*.1}function G(e,t){if(!Co&&!ya)return 0;const o=e/xn,n=t/xn,a=Math.floor(o),i=Math.floor(n),r=o-a,s=n-i,l=a+ir,f=i+Bc;if(uo&&(l<0||f<0||l>=Mn||f>=Vs))return 0;const d=Math.max(0,Math.min(Mn-1,l)),u=Math.max(0,Math.min(Vs-1,f));if(r===0&&s===0)return ua(d,u);const c=l<0||l>=Mn-1?d:d+1,h=f<0||f>=Vs-1?u:u+1,m=ua(c,u),p=ua(d,h);if(r+s<=1){const v=ua(d,u);return v+(m-v)*r+(p-v)*s}const g=ua(c,h);return g+(p-g)*(1-r)+(m-g)*(1-s)}function _v(){if(uo)return Co.slice();const e=new Int16Array(st*st);if(!Co&&!ya)return e;for(let t=0;t<st;t++){const o=Bc-Ko+t;if(ya)for(let n=0;n<st;n++)e[t*st+n]=_0(ya,ir-Ko+n,o);else{const n=o*Mn+ir-Ko;e.set(Co.subarray(n,n+st),t*st)}}return e}function Cv(e,t){return uo&&(pi??(pi=zv(Co))),(pi==null?void 0:pi.get(e+","+t))??r3(uo?null:Co,e,t,ya)}function ss(e,t,o,n,a,i){return a+i<=1?e+(t-e)*a+(o-e)*i:n+(o-n)*(1-a)+(t-n)*(1-i)}function Tv(e,t,o){const n=e/xn,a=t/xn,i=Math.floor(n),r=Math.floor(a),s=n-i,l=a-r,f=.5/xn,d=i+ir,u=r+Bc;if(!Co&&!ya||d<0||u<0||d>=Mn-1||u>=Vs-1||s<=f||s>=1-f||l<=f||l>=1-f)return!1;const c=ua(d,u),h=ua(d+1,u),m=ua(d,u+1),p=ua(d+1,u+1);return o[0]=ss(c,h,m,p,s,l),o[1]=ss(c,h,m,p,s+f,l)-ss(c,h,m,p,s-f,l),o[2]=ss(c,h,m,p,s,l+f)-ss(c,h,m,p,s,l-f),!0}const kf=e=>Math.min(1,Math.max(0,e)),w1=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;w1.push([e*Math.cos(o),e*Math.sin(o)])}function Lv(e,t,o,n,a=G){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,f=(x,w)=>(x*l[0]+w*l[2])/Math.sqrt(64+x*x+w*w),d=Math.max(0,r-a(i,s)),u=1/(1+(d/105)**2);let c=0,h=0;for(const[x,w]of w1){const b=kf(1-a(i+x,s+w));c+=b,h+=b*f(x,w)}h=.84*h/Math.max(1,c),c=kf(c/(w1.length*.63));const m=1/(1+((i-175)**2+(s-388)**2)/22500),p=1/(1+(i*i+s*s)/32e5),g={wind:[.004+.09*(1-u)+c*.012,0],surf:[c*u*.47,h-.23],swell:[c*u*.32,h+.23],city:[u*(1-c)*(.009+.045*p+.061*m)*(.43+.57*n),f(141-i,425-s)*m*.64],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1],rain:[0,0],patter:[0,0]};function v(x,w,b,M){const S=g[x];if(w<=0)return;const A=S[0]**2+w**2,z=w**2/A;S[0]=Math.sqrt(A),S[1]+=z*(b-S[1]),S[2]+=z*(M-S[2])}function y(x){if(x.mode==="metro"||x.mode==="ferry")return;const w=x.x-i,b=x.z-s,M=w*w+b*b;if(!(M<14400))return;const S=f(w,b),A=kf((x.speed||0)/16),z=(x.alpha??1)/(1+(M+d*d)/420);x.mode==="train"||x.mode==="tram"?v("rail",z*(.075+A*.63),S,.65+A*.79):(v("motor",z*(.065+.11*A),S,.74+.78*A),v("wheels",z*.21*A,S,.72+.5*A))}d<160&&(t.forEach(y),o==null||o.forEach(y));for(const x of Object.values(g))x[0]=Math.min(.61,x[0]),x[1]=Math.min(.94,Math.max(-.94,x[1]));return g}function Iv(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,n,a,i,r,s,l,f=!1,d=-1/0;const u={};function c(v){console.warn("Environmental sound unavailable",v),l==null||l.quiet(),i==null||i.terminate(),r==null||r.terminate(),o==null||o.close().catch(()=>{}),f=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function h(v){return new Worker(new URL("/hsl-3d/assets/ambience-synth-i-r0u1KZ.js",import.meta.url),{type:"module",name:v})}function m(){o=new t({latencyHint:"playback"}),a=o.createBiquadFilter(),a.type="lowpass",n=o.createGain(),n.gain.value=0,a.connect(n).connect(o.destination),i=h("city"),Ue(async()=>{const{streetSound:v}=await import("./street-sound-CZxqE9dK.js");return{streetSound:v}},__vite__mapDeps([9,4,2,5])).then(({streetSound:v})=>{o.state!=="closed"&&(l=v(o,a))}).catch(v=>console.warn("Street effects unavailable",v)),i.onerror=c,i.onmessage=({data:{name:v,pcm:y,sampleRate:x}})=>{const w=o.createBuffer(1,y.length,x);w.copyToChannel(y,0);const b=o.createBufferSource(),M=o.createGain(),S=o.createStereoPanner();b.buffer=w,b.loop=!0,M.gain.value=0,b.connect(M).connect(S).connect(a),b.start(),u[v]={source:b,gain:M,pan:S}}}function p(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function g(){if(!(!o||o.state==="closed")){if(clearTimeout(s),(!f||document.hidden)&&(l==null||l.quiet()),document.hidden){n.gain.cancelScheduledValues(o.currentTime),n.gain.value=0,p();return}d=-1/0,f?o.resume().catch(c):s=setTimeout(p,210),n.gain.setTargetAtTime(f?.82:0,o.currentTime,f?.16:.026)}}return e.addEventListener("click",()=>{try{o||m(),f=!f,e.title=f?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(f)),g()}catch(v){c(v)}}),e.addEventListener("stop-chime",()=>{if(!f||document.hidden||(o==null?void 0:o.state)!=="running")return;const v=o.currentTime;for(const[y,x]of[[784,0],[587,.18]]){const w=o.createOscillator(),b=o.createGain(),M=v+x;w.frequency.value=y,b.gain.setValueAtTime(0,M),b.gain.linearRampToValueAtTime(.07,M+.012),b.gain.exponentialRampToValueAtTime(1e-4,M+.79),w.connect(b).connect(n),w.start(M),w.stop(M+.8)}}),document.addEventListener("visibilitychange",g),function(y,x,w,b,M,S,A,z,k,P){if(!f||y-d<100||document.hidden)return;d=y;const L=Lv(x,w,S,i3());M||P==null||P.sound(L),L.rain[0]&&!r&&(r=h("rain"),r.onmessage=i.onmessage,r.onerror=()=>console.warn("Rain sound unavailable")),M?l==null||l.quiet():l==null||l.update(x,w,S,A,z,k);const _=o.currentTime;a.frequency.setTargetAtTime(b?970:10300,_,.16);for(const T in u){const{gain:E,pan:B,source:N}=u[T],[J,X,W]=L[T];E.gain.setTargetAtTime(M?0:J*(b?.66:1),_,.17),B.pan.setTargetAtTime(X,_,.1),W&&N.playbackRate.setTargetAtTime(W,_,.18)}}}function Dv(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new Me(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,f=0){const d=new Ii(l/Math.SQRT2,s/Math.SQRT2,r,4);t(d.rotateY(Math.PI/4).translate(0,i+r/2,0),f)}function n(i,r,s,l,f,d,u=2,c=0,h=10){t(new Fm(1,h,Math.ceil(h*.68)).scale(l,f,d).rotateZ(c).translate(i,r,s),u)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),n(0,10.76,0,.49,.49,.49,2,0,24),n(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){n(.115*i,11.87,0,.085,.181,.086,2,-i*.39),n(.204*i,12.01,0,.109,.081,.09),n(.3*i,11.99,0,.081,.032,.041,3,-i*.34),n(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;n(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}n(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new Ii(.076,.097,.58,10).translate(s,.93,r*1.68),1),n(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let f=0;f<=12;f++){const d=f/6-1;l.push(new F(r*1.68,.824+.35*d*d,d*1.68))}if(i<0)for(const f of l)[f.x,f.z]=[f.z,f.x];t(new Rm(new rh(l),16,.018,5,!1),1)}}const a=new he(Rs(e),new O({uniforms:{daylight:U,...we},vertexShader:`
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
 ${Ae}
 ${Se}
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
}`}));return a.name="Keisarinnankivi",a.position.set(856.37,G(856.37,739.4),739.4),a.rotation.y=.046,a.layers.enable(1),a}const Ev=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],L0=.046,s2=Math.cos(L0),r2=Math.sin(L0),rr=[];for(const[e,t,o]of Ev){const n=o.split("/");n.forEach((a,i)=>{for(let r=0;r<a.length;r++){if(a[r]===" ")continue;const s=(r-(a.length-1)*.5)*3.1,l=(i-(n.length-1)*.5)*3.08;rr.push({x:750+e*.1+s*s2+l*r2,z:726+t*.1+l*s2-s*r2,tone:a[r],yaw:L0,front:i===0&&(n.length>1||t>220)?-1:1})}})}const l2=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function d3(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&rr.some(n=>Math.abs(n.x-e)<o&&Math.abs(n.z-t)<o)}function Rv(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,n=t+e.dx*e.length,a=o+e.dz*e.length;if(Math.max(t,n)<750||Math.min(t,n)>905||Math.max(o,a)<730||Math.min(o,a)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(d3(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function Fv(e){const t=[],o=[],n=[];function a(l,f,d,u,c,h=1,m=1){const p=t.length/3;t.push(...l,...f,...d,...u),o.push(0,0,c,h,0,c,h,m,c,0,m,c),n.push(p,p+1,p+2,p,p+2,p+3)}function i(l,f,d,u,c,h,m){const p=l-u/2,g=l+u/2,v=f-c/2,y=f+c/2,x=d-h/2,w=d+h/2;for(const b of[x,w])a([p,v,b],[g,v,b],[g,y,b],[p,y,b],m,u,c);for(const b of[p,g])a([b,v,x],[b,v,w],[b,y,w],[b,y,x],m,h,c);a([p,y,x],[g,y,x],[g,y,w],[p,y,w],m,u,h)}const r=e?10:2;for(let l=0;l<4;l++){let d=function(u,c,h){const m=1.506*u*c,p=1.506*c;return[Math.cos(f)*m+Math.sin(f)*p,3.35-1.03*c-.078*(1-u*u)*c-h,Math.cos(f)*p-Math.sin(f)*m]};const f=l*Math.PI/2;for(let u=0;u<r;u++){const c=2*u/r-1,h=2*(u+1)/r-1,m=e?3:1;for(let p=0;p<m;p++){const g=p/m,v=(p+1)/m;a(d(c,g,0),d(h,g,0),d(h,v,0),d(c,v,0),0)}a(d(c,1,0),d(h,1,0),d(h,1,.225),d(c,1,.225),1)}}for(const l of[-1.4,1.4])for(const f of[-1.4,1.4])i(l,1.043,f,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const f of[-1.4,1.4]){i(f,.09,l,.176,.18,.176,12),i(f,1.89,l,.066,.136,.066,12),i(f,2.18,l,.071,.113,.071,12);const d=f*.61;a([f,1.89,l],[d,2.186,l],[d,2.215,l],[f,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);a([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),a([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),a([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const f=(l-2)*.522;for(let d=0;d<3;d++)i(f+.016*Math.sin(l+d),.913+d*.109,1.036,.488-d*.023,.103,.58-d*.022,16+d);for(let d=0;d<8;d++){const u=(c,h)=>[f+(c-4)*.059,h,-.854+.041*Math.sin(c*1.35+l)];a(u(d,1.03),u(d+1,1.03),u(d+1,1.871),u(d,1.871),19)}i(f,.916,1.02,.504,.135,.688,5),a([f-.236,1.113,.706],[f+.236,1.113,.706],[f+.236,.988,1.337],[f-.236,.988,1.337],6+l);for(const d of[-.244,.244])i(f+d,1.031,.817,.021,.185,.27,5);i(f,1.056,.694,.499,.188,.024,5),i(f,1.164,.803,.014,.214,.011,4),a([f-.132,1.185,.84],[f+.132,1.185,.84],[f+.132,1.317,.81],[f-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new Te;return s.setIndex(n),s.setAttribute("position",new Me(t,3)),s.setAttribute("detail",new Me(o,3)),s}function Uv(e){const t={value:null},o={value:!1},n=new O({uniforms:{waveTime:Qe,signs:t,ready:o,...we},side:ft,vertexShader:`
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
  ${Ae}
  ${Se}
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
}`}),a=new Dc,i=new F(825,0,755);a.position.copy(i);for(const r of[!0,!1]){const s=new $e(Fv(r),n,rr.length);s.position.copy(i).multiplyScalar(-1);const l=new Di;for(const[f,d]of rr.entries())l.position.set(d.x,G(d.x,d.z),d.z),l.rotation.y=d.yaw+(d.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(f,l.matrix),s.setColorAt(f,new ut(...d.tone==="w"?[.94,.935,.914]:d.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},ba("/torikauppa.webp",!0,f=>{t.value=f,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",a.addLevel(s,r?0:145,.1)}return a.addLevel(new bo,1480,.08),a.visible=U.value,e.add(a),a}function qv(e,t,o,n,a){const i=n-o.time;if(o===a&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:a,time:n,dx:0,dz:0,turn:0,start:n};if(t&&n>=t.time&&n-t.time<.5){if(t.latest!==a){const f=t.x-e.x,d=t.z-e.z;f*f+d*d<225&&(r.dx=f,r.dz=d,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(n-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function jv(e,t,o){const n=e.angle*Math.PI/180,a=Math.sin(n),i=Math.cos(n);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,f=l*i-s*a;if(!(f<35))return Math.max(-.003,Math.min(.003,(s*i+l*a)/(f*f)))}return 0}function u3(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function h3(e,t,o,n,a){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=n(e.x-r*i,e.z-s*i),f=n(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-f,i*2),bank:Math.atan2(n(e.x+s,e.z-r)-n(e.x-s,e.z+r),2),level:Math.max(a,(l+f)*.5)}}function Vv(e,t,o,n,a=!1,i=!1){var b;const r=e.mode==="bus",s=-e.angle*Math.PI/180,l=n(e.x,e.z),{slope:f,bank:d,level:u}=h3(e,s,t,n,l),c=new Un(f,s,d,"YXZ"),h=r?0:((b=e.hinges)==null?void 0:b[0])??0,m=-t/6;function p(M,S,A){i||(M=-M);const z=Math.cos(h),k=Math.sin(h),P=new F(z*M+k*(A-m),S,m+z*(A-m)-k*M).applyEuler(c);return P.y+=u-l+.025,P}const g=-t*.5+(r?0:.23),v=r?(t-.46)/9:(t/3-.92)/6,y=g+.23+1.75*v,x=i?p(r?.94:.86,1.83,y-.06):a?p(r?.614:0,1.966,g+.842):p(r?.35:.64,2.035,-t/2-(o?2.16:1.55)),w=i?p(4.2,1.54,y-(o?3.2:3.75)):a?p(r?.614:0,o?.344:-.48,g-7.5):p(r?.56:0,1.935,-t/2+(r?.91:1.14));return{yaw:Math.atan2(x.x,x.z),pitch:Math.atan2(x.y,Math.hypot(x.x,x.z)),distance:x.length(),aim:w}}function Bv(e,t,o,n="deck"){const{level:a,slope:i,bank:r}=u3(e,t),s=new Un(i,-e.angle*Math.PI/180,r,"YXZ");function l(c,h,m=0){const p=new F(m,c,h).applyEuler(s);return p.y+=a+.025-o,p}const f=n==="bridge",d=n==="bench",u=f?l(9.08,-3.86):d?l(6.1,-8.3,-2.04):l(6.51,-5.18);return{yaw:Math.atan2(u.x,u.z),pitch:Math.atan2(u.y,Math.hypot(u.x,u.z)),distance:u.length(),aim:f?l(7.5,-23):d?l(5.55,-15,-11.2):l(5.1,-21)}}function Wv(e,t,o,n=!1,a="roof"){var v,y;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((v=e.railOffsets)==null?void 0:v[1])??0,f=-t/4,d=l*s+f*r,u=f*s-l*r,c=o(e.x+d,e.z+u)-o(e.x,e.z),h=(x,w,b)=>{const M=-x/f;return{x:M*d+s*w,y:M*c+b+.025,z:M*u-r*w}};if(a==="driver"){const x=((y=e.railOffsets)==null?void 0:y[0])??0,w=x*s+2*f*r,b=2*f*s-x*r,M=o(e.x+w,e.z+b)-o(e.x,e.z),S=(z,k)=>({x:w+(w-d)*z/-f,y:M+(M-c)*z/-f+k+.025,z:b+(b-u)*z/-f}),A=S(.18,2.64);return{yaw:Math.atan2(A.x,A.z),pitch:Math.atan2(A.y,Math.hypot(A.x,A.z)),distance:Math.hypot(A.x,A.y,A.z),aim:S(18,1.3)}}const m={side:[h(2.2,4.8,2.15),h(5.8,1.5,2.04)],seat:[h(3.67,.23,2.126),h(9.4,n?-.75:.18,2.22)],window:[h(4.65,1.01,2.05),h(5.48,2.4,2.015)],roof:[h(n?1.04:2.94,1.14,5.34),h(8.35,n?.24:.04,n?4.35:5.14)]},[p,g]=m[a];return{yaw:Math.atan2(p.x,p.z),pitch:Math.atan2(p.y,Math.hypot(p.x,p.z)),distance:Math.hypot(p.x,p.y,p.z),aim:g}}const I0={streetscape:{value:null},probeEye:{value:new F},probeWeight:{value:0}},Nv=[0,4,1,5],c2=new ut;let ka,Wr,Sa=0,f2=-1/0,d2,u2=-1/0;function $v(e,t,o,n,a,i,r,s,l=!1){const{probeEye:f,probeWeight:d,streetscape:u}=I0,c=Le();if(!s||a>165||(c?!l||i<.72:i<.8)){d.value=0,Sa=0;return}if(c&&r-u2<25)return;const h=f.value;if((d2!==U.value||Math.hypot(o-h.x,n-h.z)>26)&&(Sa=0,d.value=0),Sa===0&&d.value>0&&r-f2<420&&Math.hypot(o-h.x,n-h.z)<1.5)return;ka||(Wr=new Am(c?96:256,{generateMipmaps:!1,minFilter:Ct}),ka=new Um(.35,c?105:185,Wr),ka.layers.set(1),ka.coordinateSystem=e.coordinateSystem,ka.updateCoordinateSystem(),u.value=Wr.texture),Sa===0&&(d2=U.value,f2=r,h.set(o,G(o,n)+2.35,n),ka.position.copy(h),ka.updateMatrixWorld()),u2=r;const m=Nv[Sa%4],p=e.getRenderTarget(),g=t.background,v=e.getClearAlpha();e.getClearColor(c2);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Wr,m),e.render(t,ka.children[m])}finally{e.setRenderTarget(p),e.setClearColor(c2,v),t.background=g}Sa=(Sa+1)%4,Sa||(d.value=1)}const h2=new Yt,Nr=new F;class p3 extends qn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Me(t,3)),this.setAttribute("uv",new Me(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,n=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),n.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new Ga(o,6,1);return this.setAttribute("instanceStart",new Oe(n,3,0)),this.setAttribute("instanceEnd",new Oe(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new Ga(o,6,1);return this.setAttribute("instanceColorStart",new Oe(n,3,0)),this.setAttribute("instanceColorEnd",new Oe(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new qm(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),h2.setFromBufferAttribute(o),this.boundingBox.union(h2))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let i=0,r=t.count;i<r;i++)Nr.fromBufferAttribute(t,i),a=Math.max(a,n.distanceToSquared(Nr)),Nr.fromBufferAttribute(o,i),a=Math.max(a,n.distanceToSquared(Nr));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}gl.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new $t},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};vl.line={uniforms:lh.merge([gl.common,gl.fog,gl.line]),vertexShader:`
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
		`};class D0 extends O{constructor(t){super({type:"LineMaterial",uniforms:lh.clone(vl.line.uniforms),vertexShader:vl.line.vertexShader,fragmentShader:vl.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Sf=new Vt,p2=new F,m2=new F,wt=new Vt,bt=new Vt,Fo=new Vt,Af=new F,Pf=new xe,St=new jm,v2=new F,$r=new Yt,Or=new dt,Uo=new Vt;let Oo,zn;function g2(e,t,o){return Uo.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Uo.multiplyScalar(1/Uo.w),Uo.x=zn/o.width,Uo.y=zn/o.height,Uo.applyMatrix4(e.projectionMatrixInverse),Uo.multiplyScalar(1/Uo.w),Math.abs(Math.max(Uo.x,Uo.y))}function Ov(e,t){const o=e.matrixWorld,n=e.geometry,a=n.attributes.instanceStart,i=n.attributes.instanceEnd,r=Math.min(n.instanceCount,a.count);for(let s=0,l=r;s<l;s++){St.start.fromBufferAttribute(a,s),St.end.fromBufferAttribute(i,s),St.applyMatrix4(o);const f=new F,d=new F;Oo.distanceSqToSegment(St.start,St.end,d,f),d.distanceTo(f)<zn*.5&&t.push({point:d,pointOnLine:f,distance:Oo.origin.distanceTo(d),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function Gv(e,t,o){const n=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,f=s.attributes.instanceEnd,d=Math.min(s.instanceCount,l.count),u=-t.near;Oo.at(1,Fo),Fo.w=1,Fo.applyMatrix4(t.matrixWorldInverse),Fo.applyMatrix4(n),Fo.multiplyScalar(1/Fo.w),Fo.x*=i.x/2,Fo.y*=i.y/2,Fo.z=0,Af.copy(Fo),Pf.multiplyMatrices(t.matrixWorldInverse,r);for(let c=0,h=d;c<h;c++){if(wt.fromBufferAttribute(l,c),bt.fromBufferAttribute(f,c),wt.w=1,bt.w=1,wt.applyMatrix4(Pf),bt.applyMatrix4(Pf),wt.z>u&&bt.z>u)continue;if(wt.z>u){const x=wt.z-bt.z,w=(wt.z-u)/x;wt.lerp(bt,w)}else if(bt.z>u){const x=bt.z-wt.z,w=(bt.z-u)/x;bt.lerp(wt,w)}wt.applyMatrix4(n),bt.applyMatrix4(n),wt.multiplyScalar(1/wt.w),bt.multiplyScalar(1/bt.w),wt.x*=i.x/2,wt.y*=i.y/2,bt.x*=i.x/2,bt.y*=i.y/2,St.start.copy(wt),St.start.z=0,St.end.copy(bt),St.end.z=0;const p=St.closestPointToPointParameter(Af,!0);St.at(p,v2);const g=Ne.lerp(wt.z,bt.z,p),v=g>=-1&&g<=1,y=Af.distanceTo(v2)<zn*.5;if(v&&y){St.start.fromBufferAttribute(l,c),St.end.fromBufferAttribute(f,c),St.start.applyMatrix4(r),St.end.applyMatrix4(r);const x=new F,w=new F;Oo.distanceSqToSegment(St.start,St.end,w,x),o.push({point:w,pointOnLine:x,distance:Oo.origin.distanceTo(w),object:e,face:null,faceIndex:c,uv:null,uv1:null})}}}class Xv extends he{constructor(t=new p3,o=new D0({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,n=t.attributes.instanceEnd,a=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)p2.fromBufferAttribute(o,r),m2.fromBufferAttribute(n,r),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+p2.distanceTo(m2);const i=new Ga(a,2,1);return t.setAttribute("instanceDistanceStart",new Oe(i,1,0)),t.setAttribute("instanceDistanceEnd",new Oe(i,1,1)),this}raycast(t,o){const n=this.material.worldUnits,a=t.camera;if(a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Oo=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;zn=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),Or.copy(s.boundingSphere).applyMatrix4(r);let f;if(n)f=zn*.5;else{const u=Math.max(a.near,Or.distanceToPoint(Oo.origin));f=g2(a,u,l.resolution)}if(Or.radius+=f,Oo.intersectsSphere(Or)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),$r.copy(s.boundingBox).applyMatrix4(r);let d;if(n)d=zn*.5;else{const u=Math.max(a.near,$r.distanceToPoint(Oo.origin));d=g2(a,u,l.resolution)}$r.expandByScalar(d),Oo.intersectsBox($r)!==!1&&(n?Ov(this,o):Gv(this,a,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(Sf),this.material.uniforms.resolution.value.set(Sf.z,Sf.w))}}class b1 extends p3{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setPositions(n),this}setColors(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setColors(n),this}setFromPoints(t){const o=t.length-1,n=new Float32Array(6*o);for(let a=0;a<o;a++)n[6*a]=t[a].x,n[6*a+1]=t[a].y,n[6*a+2]=t[a].z||0,n[6*a+3]=t[a+1].x,n[6*a+4]=t[a+1].y,n[6*a+5]=t[a+1].z||0;return super.setPositions(n),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class Hv extends Xv{constructor(t=new b1,o=new D0({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function Yv(e,t=G){const o=[];function n(a,i){o.push(a,t(a,i)+.18,i)}for(let a=0;a<e.length;a++){const[i,r]=e[a];if(!a){n(i,r);continue}const[s,l]=e[a-1],f=Math.ceil(Math.hypot(i-s,r-l)/3);for(let d=1;d<=f;d++)n(s+(i-s)*d/f,l+(r-l)*d/f)}return o}function Kv(e){let t,o;const n=[6,3].map((a,i)=>{const r=new D0({linewidth:a,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new Hv(new b1,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(a,i,r)=>{if(a!==t){if(o&&o.dispose(),t=a,o=null,a){const s=Yv(a.line);s.length>=6&&(o=new b1().setPositions(s),n[1].material.color.set(i))}for(const s of n)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<n.length;s++)n[s].material.linewidth=(s?3:6)*r}}function m3(e,t,o,n){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(n,o,t).then(()=>{var a;(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!n.parent||n.visible||Gt()||document.hidden)return;const i=e.getRenderTarget(),r=new go(1,1);try{n.visible=!0,e.setRenderTarget(r),e.render(n,o)}finally{n.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}function Zv({vertices:e,index:t}){const o=new Te,n=new Ic(e,10);o.setIndex(new ge(t,1));for(const[a,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(a,new Oe(n,i,r));return o}function Qv(e){const t=new O({uniforms:{daylight:U,waveTime:Qe,...we},side:ft,vertexShader:`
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
  ${Se}
  ${Ae}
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
}`});let o;return(n,a,i,r,s=!1)=>{const l=so(i,495,o==null?void 0:o.visible,50)&&so(Math.abs(n-195),528,o==null?void 0:o.visible,55)&&so(Math.abs(a-413),390,o==null?void 0:o.visible,40);return(l||s)&&!o&&r&&(o=new he(Zv(r),t),o.layers.enable(1),e.add(o)),o&&(o.visible=l),o}}function Jv(e,t,o,n,a,i){const r=1/Math.sqrt(7.839999999999999+a*a),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,f=a*r,d=n.dz,u=n.dx,c=1.76*s,h=i*s,m=.91+.17*n.shape;e[t]=(d*c+u*h*f)*.98,e[t+1]=l*h*.98,e[t+2]=(d*h*f-u*c)*.98,e[t+3]=0,e[t+4]=u*c*f-d*h,e[t+5]=l*c,e[t+6]=u*h+d*c*f,e[t+7]=0,e[t+8]=l*u*m,e[t+9]=-f*m,e[t+10]=l*d*m,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}const ki=3,va={roadFilm:{value:0},coachCount:{value:0},coachPose:{value:new Float32Array(ki*4)},coachGrade:{value:new Float32Array(ki*4)},tailPower:{value:new Float32Array(ki)}},Aa=[],Gr=new Float64Array(ki);function eg(e,t,o,n,a,i,r){if(Aa.length=0,va.coachCount.value=0,i>140)return Aa;const s=(r?75:Math.min(75,i*2.7))**2;r&&(n=r.x,a=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let f=(l.x-n)**2+(l.z-a)**2;if(!(f<=s))continue;l===o&&(f=-1);let d=Aa.length;for(;d>0&&Gr[d-1]>f;)d--;if(d!==ki){for(let u=Math.min(Aa.length,ki-1);u>d;u--)Aa[u]=Aa[u-1],Gr[u]=Gr[u-1];Aa[d]=l,Gr[d]=f}}return Aa}function tg(e,t,o,n,a,i,r=!1){const s=4*va.coachCount.value++,l=va.coachPose.value,f=va.coachGrade.value;l[s]=e.x,l[s+1]=e.z,l[s+2]=Math.cos(t),l[s+3]=Math.sin(t),va.tailPower.value[s>>2]=r?2.45:1,f[s]=i*.5,f[s+1]=o,f[s+2]=Math.tan(n),f[s+3]=Math.tan(a)}const E0=`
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
}`,v3=`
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
`,og=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function ag(e,t){return(e+48-t)%48}function ng(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,n,a,i]of og){const r=o-e.x,s=n-e.z;if(Math.abs(r)>36||Math.abs(s)>36||ag(t,i)<26)continue;const f=Math.cos(a),d=Math.sin(a);if(f*e.dx+d*e.dz<.86||Math.abs(d*r-f*s)>4.4)continue;const u=r*f+s*d-e.half-.95;if(u<-.45||u>31||u<e.speed*e.speed/10-.45)continue;const c=Math.max(0,u);return e.desired=Math.min(e.desired,Math.sqrt(6*c),1.85*c),!0}return!1}const ig=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],sg=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function rg(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const n=o>0?sg:ig;for(let a=1;a<n.length;a++){const[i,r]=n[a-1],[s,l]=n[a];if(e<i||e>s)continue;const f=r+(l-r)*(e-i)/(s-i);if(Math.abs(f-t)<2.12)return f}return t}function lg(e,t=!0){let o=38127;const n=()=>(o=o*16807%2147483647)/2147483647,a=[];for(const[i,r]of e){let d=function(v){v=Math.max(0,Math.min(f,v));let y=0,x=s-1;for(;x-y>1;){const S=y+x>>1;l[S]>v?x=S:y=S}const w=(v-l[y])/(l[x]-l[y]||1),b=(r[y*2]*(1-w)+r[x*2]*w)*.1,M=(r[y*2+1]*(1-w)+r[x*2+1]*w)*.1;return[b,rg(b,M,r[x*2]-r[y*2])]};const s=r.length/2,l=new Float32Array(s);for(let v=1;v<s;v++)l[v]=l[v-1]+Math.hypot(r[v*2]-r[v*2-2],r[v*2+1]-r[v*2-1])*.1;const f=l[s-1],u=[];for(let v=0;v<=f+2;v+=2){const[y,x]=d(v-2.2),[w,b]=d(v+2.2),M=Math.hypot(w-y,b-x),[S,A]=d(v);u.push({x:(2*S+y+w)/4,z:(2*A+x+b)/4,dx:(w-y)/M,dz:(b-x)/M})}const c=5.7+i*1.04+n()*.45;for(let v=0;v<u.length;v++){const y=u[Math.max(0,v-2)],x=u[Math.min(u.length-1,v+5)];u[v].speed=c*Math.max(.47,1-1.6*(1-y.dx*x.dx-y.dz*x.dz))}const h=new Float64Array(u.length*5);for(let v=0;v<u.length;v++){const y=u[v];h[v*5]=y.x,h[v*5+1]=y.z,h[v*5+2]=y.speed,h[v*5+3]=y.dx,h[v*5+4]=y.dz}const m=Math.max(1,Math.floor(f/(i>=3?128:172))),p=f/m,g=n();for(let v=0;v<m;v++)a.push({path:t?u:null,samples:h,grade:i,length:f,t:p*(v+g+n()*.35)%f,speed:c,paint:n(),shape:n(),alpha:0,waiting:0,half:2.45,x:-0,z:-0,desired:-0,dx:-0,dz:-0,next:null,shown:!1,braking:!1})}return a}function cg(e,t,o,n){const a=e.t*.5|0,i=a*5,r=e.t*.5-a,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,f=s[i+4]+(s[i+9]-s[i+4])*r,d=Math.hypot(l,f)||1;return e.dx=l/d,e.dz=f/d,!0}function fg(e,t,o,n){if(e.samples)return cg(e,t,o,n);const a=Math.floor(e.t/2),i=e.path[a],r=e.path[a+1],s=e.t/2-a;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=i.dx+(r.dx-i.dx)*s,f=i.dz+(r.dz-i.dz)*s,d=Math.hypot(l,f)||1;return e.dx=l/d,e.dz=f/d,!0}function M1(e,t,o,n){const a=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+n*e.dz)-e.half-a*t.half-i*r,Math.abs(o*e.dz-n*e.dx)-1.04-i*t.half-a*r,Math.abs(o*t.dx+n*t.dz)-t.half-a*e.half-i*1.04,Math.abs(o*t.dz-n*t.dx)-r-i*e.half-a*1.04)}function dg(e,t){const o=t.x-e.x,n=t.z-e.z;if(Math.abs(o)>46||Math.abs(n)>46)return;const a=o*e.dx+n*e.dz;if(a<0||a>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+n*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const f=M1(e,t,o,n);if(f<1.6||M1(e,t,o+s*i,n+s*r)<.85){const d=l>.85?Math.max(0,(f-2)*.75+.6*t.speed):Math.max(0,(f-2)*.41);e.desired=Math.min(e.desired,d)}}const Si=new Array(4096),g3=new Uint16Array(Si.length),_f=[],ug=[];let z1=0;const Wc=(e,t)=>e&63|(t&63)<<6;function y2(e){const t=Wc(Math.floor(e.x/48),Math.floor(e.z/48));Si[t]||(g3[z1++]=t),e.next=Si[t],Si[t]=e}function x2(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=20;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=Si[Wc(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,f=s.z-e.z;Math.abs(l)<24&&Math.abs(f)<24&&(a=Math.min(a,M1(e,s,l,f)))}else e!==s&&(s.hsl||s.alpha>.25)&&dg(e,s);return a}const Ml=new Int32Array(4096);let zl=new Int32Array(512);function hg(e){Ml.fill(-1),zl.length<e.length&&(zl=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const n=Wc(Math.floor(o.px/48),Math.floor(o.pz/48));zl[t]=Ml[n],Ml[n]=t}}function pg(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=1/0;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=Ml[Wc(r,i)];s>=0;s=zl[s]){const l=t[s],f=l.px-e.x,d=l.pz-e.z,u=f*e.dx+d*e.dz;if(u<-e.half-1||u>32)continue;const c=d*e.dx-f*e.dz;if(Math.abs(c)>7||(a=Math.min(a,Math.max(Math.abs(u)-e.half-.32,Math.abs(c)-1.29)),u<0))continue;const h=l.vx||0,m=l.vz||0,p=m*e.dx-h*e.dz,g=Math.max(2,e.speed-h*e.dx-m*e.dz),v=Math.min(2.5,(u+e.half)/g);if(Math.abs(c)>1.48&&Math.sign(c)*(c+v*p)>1.48)continue;const y=Math.max(0,u-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*y),y*1.8)}return a}function mg(e,t,o,n,a,i,r,s,l=[]){var g;const f=Math.max(0,Math.min(.1,a)),d=ug;let u=0,c=0,h=0;for(;z1;)Si[g3[--z1]]=null;s!=null&&s.length&&hg(s);for(const v of i){if(v.mode!=="bus"&&v.mode!=="tram"||(t-v.x)**2+(o-v.z)**2>(n+55)**2)continue;const y=v.angle*Math.PI/180,x=_f[g=u++]??(_f[g]={hsl:!0});x.x=v.x,x.z=v.z,x.dx=Math.sin(y),x.dz=-Math.cos(y),x.speed=v.speed||0,x.half=v.mode==="bus"?6.9:14.5,y2(x)}const m=s==null?void 0:s[s.length-1],p=m!=null&&m.player?m:null;for(const v of e){if(p&&f>0&&v.alpha>.25){const y=p.px-v.x,x=p.pz-v.z,w=y*v.dx+x*v.dz;if(w>0&&w<10&&Math.abs(y*v.dz-x*v.dx)<1.74){const b=Math.max(0,w-v.half-.82);v.speed*f>b&&(v.speed=b/f)}}if(v.t+=v.speed*f,v.t>=v.length&&(v.t%=v.length),!fg(v,t,o,(n+30)**2)){v.alpha=0,v.speed=v.desired,v.waiting=0;continue}v.shown=!1,y2(v),d[c++]=v}d.length=c;for(const v of d)x2(v,!1);for(const v of d){const y=s!=null&&s.length?pg(v,s):1/0,x=ng(v,r)||v.desired<1.1&&(s==null?void 0:s.length)&&y<3,w=v.speed-v.desired>1;v.speed+=Math.max(-5*f,Math.min(2.1*f,v.desired-v.speed)),v.waiting=!x&&v.speed<1.1?v.waiting+f:0,v.waiting>5&&(v.speed=5),v.braking=w||v.speed<1.2;const b=Math.min(x2(v,!0),y*3),M=Math.min(1,v.t/15,(v.length-v.t)/15,(n-Math.hypot(t-v.x,o-v.z))/64,b/1.35,v.waiting>4?0:1);v.alpha=Math.max(0,Math.min(v.alpha+f*2,M)),v.alpha>.01&&(v.shown=!0,l[h++]=v)}for(const v of d)v.next=null;return l.length=h,l}const Xr=180,w2=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]],y3={daylight:U,...Vn,...va,...we,...I0},kl=new O({uniforms:y3,vertexShader:`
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
${Se}
${yr}
${v3}
${Ae}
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
}`}),vg=new O({uniforms:y3,transparent:!0,depthWrite:!1,vertexShader:`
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
 ${Se}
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
}`});async function gg(e){await Promise.resolve();let t;try{return await new Promise((o,n)=>{t=new Worker(new URL("/hsl-3d/assets/traffic.worker-DDof70ZX.js",import.meta.url),{type:"module"}),t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=()=>{n(Error("Traffic worker unavailable"))},e.then(a=>t==null?void 0:t.postMessage(a)).catch(n)})}catch{return lg(await e,!1)}finally{t==null||t.terminate(),t=void 0}}function yg(e,t,o,n){let a,i,r=!1;const s=Ce("/traffic.json").then(u=>u.json()),l=gg(s),f=s.then(async()=>{await gt(32);const u=new bo,c=xg(u,t,i);return r=!0,i=void 0,o.extensions.has("KHR_parallel_shader_compile")&&o.compile(u,n,e),o.initTexture(kl.uniforms.registration.value),{group:u,animate:c}});Promise.all([f,l]).then(async([{group:u,animate:c},h])=>{await gt(32),e.add(u),a=c(h,await s),performance.mark("hsl-traffic",{detail:h.length})}).catch(u=>console.warn("Simulated traffic unavailable",u));const d=(u,c,h,m,p,g,v,y,x,w)=>a==null?void 0:a(u,c,h,m,p,g,v,y,x,w);return d.prepare=u=>{r||(i=u)},d}function xg(e,t,o){kl.uniforms.skyline=t;const n=document.createElement("canvas");n.width=224,n.height=1792;const a=n.getContext("2d");a.textAlign="center";for(let y=0;y<32;y++){const x=y*56;a.fillStyle="#101416",a.fillRect(0,x,224,56),a.fillStyle="#f2f4f3",a.fillRect(2,x+2,220,52),a.fillStyle="#214c99",a.fillRect(2,x+2,23,52),a.fillStyle="white",a.font="bold 11px Arial",a.fillText("FIN",13,x+45),a.fillStyle="#101416",a.font="bold 41px Arial",a.fillText(["SIM","VIS","HSL","MAP"][y%4]+"-"+(101+347*y%893),122,x+43,185)}const i=new Do(n);i.anisotropy=4,kl.uniforms.registration={value:i};let r=0;function s(y){const x=new $e((o==null?void 0:o[y?0:1])??Xm(y),kl,Xr),w=new $e(new xo(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),vg,Xr),b=new Ot(new Float32Array(Xr*4),4).setUsage(Kt);for(const M of[x,w])M.count=0,M.visible=!1,M.frustumCulled=!1,M.geometry.setAttribute("style",b),e.add(M);return x.setColorAt(0,new ut),x.instanceMatrix.setUsage(Kt),w.instanceMatrix=x.instanceMatrix,{bodies:x,shadows:w,style:b}}const l=s(!0),f=s(!1),d=[l,f],u=Le()?47:76,c=new F,h=new ut,m=new dt(c,6),p=[];let g,v=!1;return(y,x)=>(w,b,M,S,A,z,k,P,L,_)=>{var X;const T=S-r;r=S;for(const{bodies:W,shadows:de}of d)W.count=de.count=0,W.visible=de.visible=!1;if(M>=1550||!y.length){g==null||g();return}_&&M>850&&!v&&S>6&&!((X=navigator.connection)!=null&&X.saveData)&&(v=!0,Ue(async()=>{const{ahead:W}=await import("./traffic-ahead-Drue_1nf.js");return{ahead:W}},__vite__mapDeps([10,4,2,5])).then(({ahead:W})=>{g=W(x,y)}).catch(()=>{}));const E=Math.min(930,Math.max(600,350+M*.73));let B=0;const N=M>850&&!(k!=null&&k.length)?_||(T>.014&&T<.019?1/60:0):0,J=(g==null?void 0:g(w,b,E,S,N,A,T))??mg(y,w,b,E,T,A,S,k,p);for(const W of J){if(B>=Xr)break;const de=W.x,ht=W.z;if(P!=null&&P.planes&&Ri(P.planes,de,ht,.035,6)&&(!L||L.planes&&Ri(L.planes,de,ht,.035,6)))continue;const Bt=G(de+1.4*W.dx,ht+1.4*W.dz),yt=G(de-1.4*W.dx,ht-1.4*W.dz);if(c.set(de,(Bt+yt)/2+.035,ht),P&&!P.intersectsSphere(m)&&!(L!=null&&L.intersectsSphere(m)))continue;B++;const Dt=G(de-.88*W.dz,ht+.88*W.dx),oa=G(de+.88*W.dz,ht-.88*W.dx);W.detailed=so(c.distanceTo(z),u,W.detailed,14);const{bodies:Eo,style:Wn}=W.detailed?l:f,aa=Eo.count++;Jv(Eo.instanceMatrix.array,aa*16,c,W,yt-Bt,oa-Dt),Eo.setColorAt(aa,h.setRGB(...w2[Math.floor(W.paint*w2.length)])),Wn.setXYZW(aa,W.shape,W.alpha*Math.min(1,(1550-M)/350),+W.braking,W.t/.337%(Math.PI*2))}for(const{bodies:W,shadows:de,style:ht}of d)de.count=W.count,W.count&&(W.visible=de.visible=!0,At(ht,W.count),At(W.instanceMatrix,W.count),At(W.instanceColor,W.count));return J}}const Sl={shoreImage:{value:null},shoreProject:{value:new xe},shoreStrength:{value:0}},zt=new Lc;zt.layers.set(1);zt.layers.enable(2);const Al=new F,wg=new F,b2=new F,M2=new ut,z2=new Ni,k2=new Ni,S2=new F;let A2,P2,Cf,Hr=-1/0,_2=-1/0,C2,T2=!1,Ts=0;function bg(){Ts=3}function Mg(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let n=0;n<5;n++){const a=Al.set((o-2)*.44,(n-2)*.44,0).unproject(e).sub(e.position).normalize();if(a.y>=-.01)continue;const i=-e.position.y/a.y;if(!(i>t*2.7+60)&&(a.multiplyScalar(i).add(e.position),G(a.x,a.z)<.22))return!0}return!1}function zg(e,t,o,n,a,i,r=!1){const s=Sl.shoreStrength,l=Le();if(n>1e3||(l?!r||a<.75:a<.8)){s.value=0;return}const f=o.projectionMatrix.elements,d=A2!==f[0]||P2!==f[5];if((i-_2>160||S2.distanceToSquared(o.position)>2600||Math.abs(k2.dot(o.quaternion))<.998||d)&&(S2.copy(o.position),k2.copy(o.quaternion),A2=f[0],P2=f[5],T2=Mg(o,n),_2=i),!T2){s.value=0;return}const u=Math.abs(z2.dot(o.quaternion)),c=!s.value||C2!==U.value||d||u<.996;if(s.value=1-Ne.smoothstep(n,640,1e3),l&&!c&&i-Hr<180||!c&&!Ts&&i-Hr<550&&(i-Hr<50||u>.99996&&b2.distanceToSquared(o.position)<.02))return;Ts&&(Ts=l?0:Ts-1),Hr=i,C2=U.value,b2.copy(o.position),z2.copy(o.quaternion),Cf??(Cf=new go(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:Fn})),zt.position.copy(o.position),zt.position.y*=-1,zt.up.copy(wg.set(0,1,0).applyQuaternion(o.quaternion)),zt.up.y*=-1,Al.set(0,0,-1).applyQuaternion(o.quaternion),Al.y*=-1,zt.lookAt(Al.add(zt.position)),zt.projectionMatrix.copy(o.projectionMatrix),zt.projectionMatrix.elements[0]*=.9,zt.projectionMatrix.elements[5]*=.9,zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.updateMatrixWorld(),Sl.shoreProject.value.multiplyMatrices(zt.projectionMatrix,zt.matrixWorldInverse);const h=t.background,m=e.getRenderTarget(),p=e.getClearAlpha();e.getClearColor(M2);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Cf),e.render(t,zt)}finally{e.setRenderTarget(m),e.setClearColor(M2,p),t.background=h}Sl.shoreImage.value=Cf.texture}const ic=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function kg(){const e=[],t=[],o=[],n=[.98,.985,.99],a=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[f,d,u,c]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let h=0;h<10;h++){const m=h*Math.PI/5,p=Math.cos(m);if(e.push(u*Math.sin(m),d+c*p,f),t.push(...s<3?r:s>=6&&s<=8&&p>.3?a:n,0),s){const g=s*10+h,v=s*10+(h+1)%10;o.push(g-10,g,v,g-10,v,v-10)}}s++}for(const f of[-1,1])for(const[d,u,c,h]of[[.035,-.084,.105,a],[.2,-.068,.129,a],[.34,-.109,.096,a],[.51,-.053,.099,a],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,n],[.71,.151,.154,i]]){const m=e.length/3;for(let p=0;p<3;p++)if(e.push(f*d,[.019,.032,.009][p],[u,u*.64+c*.36,c][p]),t.push(...p===2&&h===a?n:h,1),d>.035&&p){const g=m+p;o.push(g-4,g-3,g,g-4,g,g-1)}}const l=new Te;return l.setAttribute("position",new Me(e,3)),l.setAttribute("feather",new Me(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function Sg(){const e=kg();e.setAttribute("bend",new Ot(new Float32Array(ic.length*4),4).setUsage(Kt));const t=new O({side:ft,transparent:!0,forceSinglePass:!0,vertexShader:`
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
float sun = max(0.,dot(n,${b0}));
vec3 c = base*(vec3(.62,.68,.77)+sun*vec3(.47,.40,.31));
float d = length(p);
gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
}`}),o=new $e(e,t,ic.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(Kt),o.frustumCulled=!1,o}function Ag(e){const t=new Di,o=new dt(t.position,.8),n=new xe,a=new lo;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!U.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let f=0,d=!1;for(let u=0;u<ic.length;u++){const c=ic[u];if((l.x-c[0])**2+(l.z-c[1])**2>390**2)continue;const[h,m,p,g,v,y,x]=c,w=2*y/(g+v),b=w*s+x,M=.53*s+u*1.4,S=Math.cos(b),A=Math.sin(b);if(t.position.set(h+g*S,p+1.25*Math.sin(M),m+v*A),t.position.distanceToSquared(l)>286**2||(d||(a.setFromProjectionMatrix(n.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),d=!0),!a.intersectsSphere(o)))continue;i||(i=Sg(),e.add(i));const z=-g*w*A,k=v*w*S,P=Math.sqrt(z*z+k*k);t.rotation.set(Math.atan2(.6625*Math.cos(M),P),Math.atan2(-z,-k),-Math.atan(g*v*w**3/(9.81*P)),"YXZ"),t.updateMatrix(),i.setMatrixAt(f,t.matrix);const L=s*(21+u*.31)+x,_=Ne.smoothstep(Math.sin(M*1.6),.48,.95),T=.19+_*.59*Math.sin(L),E=-.16+_*.85*Math.sin(L-.65);i.geometry.attributes.bend.setXYZW(f++,Math.cos(T),Math.sin(T),Math.cos(E),Math.sin(E))}f&&(i.visible=!0,i.count=f,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const Pg=new O({uniforms:{daylight:U,...we},side:ft,vertexShader:`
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
    ${Ae}
    ${Se}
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
}`});function _g(e,t){const{xyz:o,uv:n,finish:a,index:i,bounds:[r,s,l,f]}=t,d=new Te;d.setAttribute("position",new ge(o,3)),d.setAttribute("uv",new ge(n,2)),d.setAttribute("finish",new ge(a,1)),d.setIndex(new ge(i,1)),d.boundingSphere=new dt(new F(r,s,l),f);const u=new he(d,Pg);u.layers.enable(1);const c=new Dc;c.position.copy(d.boundingSphere.center),u.position.copy(c.position).multiplyScalar(-1),c.addLevel(u,0),c.addLevel(new bo,f+(t.detail?320:1700),.08),e.add(c)}async function Cg(e){const t=new Worker(new URL("/hsl-3d/assets/harbor.worker-BLBttyE6.js",import.meta.url),{type:"module"});try{const o=_v();return await new Promise((n,a)=>{t.onmessage=({data:i})=>n(i),t.onerror=t.onmessageerror=a,t.postMessage({bytes:e,heights:o},[o.buffer])})}finally{t.terminate()}}async function Tg(e){try{const t=await Ce("/harbor.json");if(!t.ok)throw Error(t.status);const[o]=await Promise.all([t.arrayBuffer(),T0()]);let n;try{n=await Cg(o)}catch{const{harborMeshes:i}=await Ue(async()=>{const{harborMeshes:r}=await import("./harbor-meshes-DdzKCiC1.js");return{harborMeshes:r}},__vite__mapDeps([11,12,4,2,5]));n=i(JSON.parse(new TextDecoder().decode(o)),G)}let a=performance.now();for(const i of n)i&&_g(e,i),!(performance.now()-a<3)&&(await new Promise(requestAnimationFrame),a=performance.now());Xa(),performance.mark("hsl-harbor",{detail:Array.isArray(n)?"worker":"fallback"})}catch(t){console.warn("Harbour unavailable",t)}}function sc(e){return{attendance:e.attendance,size:e.size,skin:e.skin,hair:e.hair,coat:e.coat,choice:e.choice,x:e.x??-0,z:e.z??-0,yaw:e.yaw??-0,length:e.length??-0,start:e.start??-0,speed:e.speed??-0,offset:e.offset??-0,route:e.route,duration:e.duration??-0,seated:!!e.seated,market:!!e.market,seller:!!e.seller,locked:!!e.locked,riding:!1,crosses:!1,detailed:!1,fine:!1,shelters:void 0,next:null,grip:e.grip,angles:new Float32Array(6),time:void 0,dt:-0,distance:-0,dx:e.dx??-0,dz:e.dz??-0,vx:-0,vz:-0,ax:e.ax??-0,az:e.az??-0,px:e.px??-0,pz:e.pz??-0,lastX:-0,lastZ:-0,lastAx:-0,lastAz:-0,avoidX:-0,avoidZ:-0,y:e.y??-0,ground:e.ground,raise:e.raise??-0,dir:e.dir??-0,lean:-0,walk:-0,lift:-0,phase:e.phase??-0}}const x3=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,n,a,i,r,s])=>{const l=Math.hypot(n-t,a-o);return{id:e,x:t,z:o,d:l,u:(n-t)/l,v:(a-o)/l,r:i/2,h:r,lit:s}});function Pl(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function _l(e,t,o){if(t<0||t>e.d){const n=t<0?-10:e.d+10,a=o(...Pl(e,n))+.04;return e.h-.42+(a-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function iw(e,t,o,n){const{d:a,r:i,lit:r}=o,s=(d,u,c)=>{const[h,m]=Pl(o,d,u);return[h,_l(o,d,n)+c,m]};function l(d,u,c,h,m,p,g,v){const y=s(u,h,g),x=s(c,h,g),w=s(c,m,g),b=s(u,m,g),M=s(u,h,p),S=s(c,h,p),A=s(c,m,p),z=s(u,m,p),k=r&&v===2&&u>=0&&c<=a?10+Math.round(100*a/f):v;d.quad(y,x,w,b,k,u,c,m-h),d.quad(M,z,A,S,3),d.quad(y,M,S,x,v===2?3:v),d.quad(w,A,z,b,v===2?3:v),d.quad(y,b,z,M,v),d.quad(x,S,A,w,v)}const f=Math.ceil(a/4)*2;for(const[d,u]of[[-10,0],[0,a/2],[a/2,a],[a,a+10]]){l(e,d,u,-i,i,-.23,0,2);for(const c of[-1,1]){const h=c*(i-.14);l(e,d,u,h-.12,h+.12,-.56,-.21,3),l(e,d,u,h-.11,h+.11,0,.135,3),l(e,d,u,h-.068,h+.068,1.08,1.18,3);for(const m of[.4,.64,.88])l(t,d,u,h-.024,h+.024,m,m+.04,4);if(d<0||u>a)for(let m=1;m<=5;m++){const p=d<0?-m*2:a+m*2;l(t,p-.045,p+.045,h-.045,h+.045,.13,1.08,4)}}}for(let d=0;d<=f;d++){const u=d*a/f;for(const c of[-1,1]){const h=c*(i-.14);l(t,u-.052,u+.052,h-.052,h+.052,.125,1.08,4),(d===0||d===f||d%5===0)&&e.post(Pl(o,u,h*.87),0,[[.23,-.5],[.23,_l(o,u,n)-.47,3]])}if((d===0||d===f||d%5===0)&&l(e,u-.22,u+.22,-i,i,-.8,-.52,3),r&&d%10===5){const c=i-.14;t.post(Pl(o,u,c),_l(o,u,n),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}function w3(e,t=!1){return x3.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
vec2 axis=vec2(${o.u},${o.v});
vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
}`).join(`
`)}function Lg(e,t,o){(e<2167.5||e>2700.5||t<2767.5||t>3296.5)&&Tv(e,t,o)||(o[0]=rs(e,t),o[1]=rs(e+.5,t)-rs(e-.5,t),o[2]=rs(e,t+.5)-rs(e,t-.5))}function rs(e,t){const o=G(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const n of x3){const a=(e-n.x)*n.u+(t-n.z)*n.v;if(a>=-10&&a<=n.d+10&&Math.abs((t-n.z)*n.u-(e-n.x)*n.v)<=n.r)return Math.max(o,_l(n,a,G))}return o}function Ig(e){let t=127;for(const o of e)t=(t*173+o.charCodeAt(0))%2147483647;return e==="H2044"||t*16807%2147483647<=.49*2147483647?t:0}function Dg(e,t,o){const{row:n}=e,a=n[3]&1?"tram":"bus";let i=1/0;const r=e.target,s=e.line;if(e.target=null,e.focus=e.turn=e.open=0,!(o.filter&&o.filter!==a))for(const l of o.vehicles){if(l.mode!==a||!(o.time>=l.time&&o.time-l.time<4))continue;const f=l.x-t.px,d=l.z-t.pz,u=f*f+d*d;if(u>42**2||u>=i)continue;const c=f*e.s-d*e.c;if(c<1.5||c>11)continue;const h=l.angle*Math.PI/180;if(!Number.isFinite(h))continue;const m=d*Math.cos(h)-f*Math.sin(h),p=Number.isFinite(l.speed)&&l.speed>=0&&l.speed<.6&&u<13**2;if(!(!p&&!(l.speed>0&&m>0&&m*m>.38*u))){if(o.online){const g=o.history(l.id,!0),v=g==null?void 0:g.points[g.cursor];if(!v||v.time!==l.time||v.line!==l.line||!(n.poleId&&v.nextStop===n.poleId)&&!(p&&l.doors===1&&r===l&&s===l.line))continue}else if(!e.lines.includes(String(l.line))||u>20**2||Math.cos(h)*-e.s+Math.sin(h)*e.c<.8)continue;i=u,e.target=l,e.line=l.line,e.focus=Math.min(1,(42-Math.sqrt(u))/15),e.open=p&&l.doors===1?1:0,e.turn=Math.max(-1.17,Math.min(1.17,Math.atan2(f*e.c+d*e.s,c)))}}}function Eg(e,t,o,n){const a=n-e.last;a>=0&&a<1||t.grip.fill(0),(!(a>=0&&a<1)||n>=e.next||e.online!==o.online)&&((e.online!==o.online||!(a>=0&&a<1))&&(e.target=null),e.online=o.online,Dg(e,t,o),e.next=n+.14+t.phase*.08),e.last=n;const i=1-Math.exp(-Math.min(.1,Math.max(0,a))*(e.focus?4.5+2*t.phase:2.8)),r=t.grip;r[1]+=(e.turn-r[1])*i,r[2]+=(e.focus-r[2])*i,r[3]+=(e.open-r[3])*i}const L2=[],Ls=new Map,k1=[],b3=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function Rg(e,t){Ls.clear(),L2.length=0,k1.length=0;for(const o of e){const[,,n,a,i,,,r,s]=o;if(!(a&2))continue;const l=Math.cos(n),f=Math.sin(n),d={x:r,z:s,c:l,s:f,base:t(r,s)};L2.push(d);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++){const y=b3(r,s)+g+v*65536;Ls.has(y)||Ls.set(y,[]),Ls.get(y).push(d)}if(!(a&4))continue;let u=Ig(i);if(!u)continue;const c=u;let h=0;const m=()=>(u=u*16807%2147483647)/2147483647,p=m();for(const g of p<.095?[-.194,1.008]:[.121+m()*.687]){const v=r+g*l-.174*f,y=s+g*f+.174*l,x=sc({attendance:oc(c+h++),seated:!0,locked:!0,dx:0,dz:0,px:v,pz:y,ax:v,az:y,raise:0,ground:0,y:d.base+.074,dir:Math.PI-n,phase:m(),size:.908+m()*.13,skin:Math.sqrt(m()),hair:m(),choice:m()});x.grip=new Float32Array(4),x.bench={row:o,c:l,s:f,lines:o[6].split(" "),last:-1/0},k1.push(x)}}}function Fg(e,t,o,n,a,i,r=1,s,l){for(const f of k1)f.attendance>=r||(f.ax-n)**2+(f.az-a)**2>i*i||(f.distance=(f.ax-o.x)**2+(f.az-o.z)**2+(f.y-o.y)**2,f.coat=t[Math.floor(f.choice*t.length)],s!=null&&s.vehicles&&f.distance<55**2&&Eg(f.bench,f,s,l),e.push(f))}function Ug(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const n=o?-.268:.096,a=-Math.acos((t-.078-.411*Math.cos(n))/.441),i=o*3;e.angles[i]=a,e.angles[i+1]=n-a,e.angles[i+2]=-n}}function qg(e){const t=Ls.get(b3(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:n,c:a,s:i}of t){const r=e.ax-o,s=e.az-n;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,f=r*e.dz-s*e.dx,d=Math.abs(e.dx*a+e.dz*i),u=Math.abs(e.dz*a-e.dx*i),c=2.1*d+.71*u+.4,m=2.1*u+.71*d+.42-Math.abs(f);if(m<=0)continue;const p=Math.max(0,Math.min(1,1-(Math.abs(l)-c)/(2.3+m*1.35))),g=(f<-1e-4?-1:1)*m*p*p*(3-2*p);e.ax+=e.dz*g,e.az-=e.dx*g}e.dt||(e.px=e.ax,e.pz=e.az)}}function jg(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:n,s:a}of e.shelters){const i=(e.px-t)*n+(e.pz-o)*a,r=(e.pz-o)*n-(e.px-t)*a,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*n,e.pz+=Math.sign(i)*s*a):(e.px-=Math.sign(r||1)*l*a,e.pz+=Math.sign(r||1)*l*n))}}const Vg=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),mi={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:Vg}};let I2=!1;function M3(){if(I2||typeof document>"u")return;I2=!0;const e=Le();for(const[t,o,n]of[["/commuters.webp",mi.faceSheet,mi.faceReady],["/outerwear.webp",mi.fabricSheet,mi.fabricReady]])Ce(t).then(a=>{if(!a.ok)throw Error(a.statusText);return a.blob()}).then(a=>wa(a,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async a=>{const i=new ro(a);i.flipY=!1,i.anisotropy=4,await gt(),i.needsUpdate=!0,o.value=i,n.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const Bg=`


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
`,S1=`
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
`,xr=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}],R0=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),z3={value:0};function k3(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const n of xr){const a=e-n.x,i=t-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw),l=Math.abs(-a*s-i*r-4.85)-4.85,f=Math.abs(r*a-s*i)-n.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,f))+Math.min(0,Math.max(l,f)))}return o}function Wg(e,t,o=0){return k3(e,t)<=o}function S3(e,t){const o=Math.max(0,Math.min(1,(2.5-k3(e,t))/1.48));return 4.93*o*o*(3-2*o)}let ls;function Ng(){if(ls)return ls;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,n]of xr.entries()){const a=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,a,1024,128),t.fillStyle="#cf1525",t.fillRect(0,a,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,a+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,a+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,a+43,288),t.fillStyle="#10549b",t.fillRect(0,a+75,65,53),t.fillRect(957,a+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(n.code,17,a+105),t.fillText(n.code,973,a+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,a+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,n]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const a=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(a,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(n,a-28,i+27,98)}return ls=new Do(e),ls.anisotropy=4,ls}function $g(e,t,o){for(const[n,a]of xr.entries())o[n].forEach((i,r)=>{const s=r===1,l=new O({uniforms:{daylight:U,...we,treadPhase:z3,...R0[a.code==="K"?0:1],signs:{value:Ng()}},transparent:s,depthWrite:!s,side:s?ft:Vm,vertexShader:`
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
    ${Ae}
    ${Se}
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
}`});l.forceSinglePass=!0;const f=new he(i,l);f.rotation.y=a.yaw,f.position.set(a.x,t(a.x,a.z)+.01,a.z),s||f.layers.enable(1),e.group.add(f),e.concourse.push(f)})}const[mo,Og]=xr,ai=216,lr=.76,Bs=20,Cl=e=>Math.max(0,Math.min(1,e));function Go(e){const t=Cl(e);return t*t*(3-2*t)}const on=(e,t,o)=>new F(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),rc=1.61,D2=9.21;function F0(e,t){return t?.995:e===mo?-.995:1.835}function U0(e){return G(e.x,e.z)+.01}function A3(e){const t=F0(e,!1),o=e===mo?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],n=new rh([on(e,t,rc),on(e,t,.15),on(e,t,-3.3),...o.map(([a,i])=>new F(a,0,i)),on(mo,.995,-6.8),on(mo,.995,-3.6),on(mo,.995,.15),on(mo,.995,rc)]);return n.arcLengthDivisions=512,{path:n,length:n.getLength(),p:e}}const Gg=A3(mo),Xg=A3(Og),lc=new F,cc=new F,Ut=new F;function Hg(e){return Array.from({length:ai/12},(t,o)=>{const n=o*7%18;return sc({attendance:oc(o),route:o%2?Xg:Gg,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*n,skin:.38+.033*n,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],grip:new Float32Array(4)})})}function A1(e,t){const n=Math.min(.82,e);return .5*e+(t-.5)*(e-n+n*n/(2*.82))}function Yg(e,t){const{path:o,length:n,p:a}=e.route,i=e.duration*lr,r=(n-.41)/(i-.82),s=i-t,l=t<i/2?A1(t,r):n-A1(s,r),f=Math.min(l,n-l),d=l<n/2?a:mo,u=rc-f;o.getPointAt(Cl(l/n),Ut),o.getPointAt(Cl((l-.05)/n),lc),o.getPointAt(Cl((l+.05)/n),cc);const c=-Math.sign(F0(d,l>n/2))*.435*(1-Go(f/1.26));Ut.x+=c*Math.cos(d.yaw),Ut.z-=c*Math.sin(d.yaw);const h=.05*e.size*(1-Go(Math.min(t,s)/.76)),m=l>n/2?-1:1;Ut.x-=m*h*Math.sin(d.yaw),Ut.z-=m*h*Math.cos(d.yaw);const p=Go((f-1.6)/.49),g=U0(d)+.03+.039*Go((u-1.06)/.15);e.y=g+(G(Ut.x,Ut.z)-g)*p,e.walk=Go(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=f<3.3,e.ground=p,e.riding=!1,e.raise=0}function E2(e,t,o,n){const a=o?n:Bs-n,i=rc+.38*a,r=F0(t,o),s=.069-3.863*Math.min(20,a)/20;e.riding=a<=Bs,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=U0(t)+s;let l=i;const f=-Math.sign(r)*.435;let d=r+f,u=t.yaw+(o?Math.PI:0);if(!e.riding){const p=(a-Bs)*lr,g=t===mo?11.55:14.15,v=A1(p,1.21),y=Go((v+D2-g-1.92)/1.52);if(d=(r+f*(1-Go(v/1.55)))*(1-y),l=D2+v,l>g+3.46)return!1;u+=Math.atan2(Math.sign(r)*y*1.35,1),e.walk=Go(p/.78),e.phase=(1+(o?v:-v)/(1.27*e.size)%1)%1}if(e.riding){const p=t===mo?1:-1,g=o?.085:.146,v=-.978+.055+(5.508-i-(o?1:-1)*(g-.05*e.size))*.5;e.grip[0]=p*Go((a-.25)/1.47)*Go((19.92-a)/1.47),e.grip[1]=p*((t===mo?.846:.876)-.435)/e.size,e.grip[2]=(v+.034-s)/e.size,e.grip[3]=g/e.size}const c=Math.sin(u),h=Math.cos(u),m=.05*e.size*(1-e.walk);return Ut.set(t.x+d*Math.cos(t.yaw)-l*Math.sin(t.yaw)-c*m,0,t.z-d*Math.sin(t.yaw)-l*Math.cos(t.yaw)-h*m),lc.copy(Ut),cc.set(Ut.x+c,0,Ut.z+h),e.raise=e.y-G(Ut.x,Ut.z),!0}function Kg(e,t){e.grip[0]=0;let n=((t/lr-e.offset)%ai+ai)%ai;n>ai/3&&(n-=ai);const a=n+e.duration+Bs;if(n>=0){if(!E2(e,mo,!0,n))return!1}else if(a<=Bs){if(!E2(e,e.route.p,!1,a))return!1}else Yg(e,(n+e.duration)*lr);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(cc.x-lc.x,cc.z-lc.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=Ut.x,e.az=Ut.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function Zg(e){if(!e.riding)return;const t=e.px<140?0:1,o=xr[t],n=R0[t],a=n.occupants.value;if(a>=5)return;n.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),f=n.riders.value;f[4*a]=i*s-r*l,f[4*a+1]=e.y-U0(o),f[4*a+2]=i*l+r*s,f[4*a+3]=e.size,n.coats.value.set(e.coat,a*3)}function Qg(e){for(const t of R0)t.occupants.value=0;z3.value=e/lr%1}const Yr=.441,cs=.411,Zn=.53,fc=1.27,Jg=Math.PI*2,P3=e=>Math.max(0,Math.min(1,e));function ja(e){const t=P3(e);return t*t*(3-2*t)}function ey(e){const t=e.phase%1,o=e.walk,a=-.008-.046*(.5+.5*Math.cos(Jg*2*(t-.022)))*o;e.lift=a;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,f;if(r<=Zn)s=(Zn*.5-r)*fc,f=-.175*(1-ja(r/.115))+.43*ja((r-.395)/.135),l=0;else{const v=(r-Zn)/(1-Zn);s=fc*(ja(v)-v*(1-Zn)-Zn/2),f=.43+.29*Math.sin(Math.PI*v)-.605*ja(v/.86),l=.075*Math.sin(Math.PI*v)**2}s*=o,f*=o;const d=f>0?.2:-.099,u=.078*Math.cos(f)+.018+d*Math.sin(f)+l*o,c=.948+a-u,h=s*s+c*c,m=Math.acos(Math.max(-1,Math.min(1,(h-Yr*Yr-cs*cs)/(2*Yr*cs)))),p=-Math.atan2(s,c)-Math.atan2(cs*Math.sin(m),Yr+cs*Math.cos(m)),g=i*3;e.angles[g]=p,e.angles[g+1]=m,e.angles[g+2]=f-m-p}}function ty(e,t){const o=(e.start+t*e.speed)%(e.length*2),n=o<e.length?1:-1,a=Math.min(o,e.length*2-o),i=Math.min(a,e.length-a),r=a+(a<e.length*.5?-1:1)*i*(1-P3(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(n<0?Math.PI:0)+n*(r>e.length*.5?1:-1)*(1-ja(i/.83))*Math.PI*.5,e.walk=ja(i/.68),e.vx=n*e.dx*e.speed,e.vz=n*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(fc*e.size)%1),e.avoidX=e.avoidZ=0}const Kr=new Array(256*256).fill(null),R2=[],F2=(e,t)=>e&255|(t&255)<<8;function oy(e,t,o,n){const a=e.vx-t.vx,i=e.vz-t.vz,r=-(o*a+n*i)/(a*a+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*a,f=n+s*i,d=l*l+f*f;if(d>.96*.96)return;const u=Math.sqrt(d),c=Math.sqrt(a*a+i*i),h=c>.08?1/c:0,m=l*i-f*a<-.015?-1:1,p=h?i*h*m:e.dz,g=h?-a*h*m:-e.dx,v=.52*(.96-u)*(1-ja((r-.4)/.76))*(r<0?1-ja(-r/.64):1);e.locked&&t.locked||(e.avoidX+=p*v,e.avoidZ+=g*v,t.avoidX-=p*v,t.avoidZ-=g*v)}function ay(e,t){const o=e.px-t.px,n=e.pz-t.pz,a=.337*(e.size+t.size),i=o*o+n*n;if(i>=a*a||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(a-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,f=(r>1e-4?n/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=f),t.locked||(t.px-=l,t.pz-=f)}const Tf=[],Lf=[];function _3(e){e.seated?Ug(e):ey(e)}function ny(e,t=!0){let o=0,n=0;for(const a of e){const i=Math.floor(a.ax/4),r=Math.floor(a.az/4),s=F2(i,r);for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++)for(let d=Kr[F2(i+f,r+l)];d;d=d.next){const u=a.ax-d.ax,c=a.az-d.az;Math.abs(u)>3.8||Math.abs(c)>3.8||Math.abs(a.raise-d.raise)>.38||(oy(a,d,u,c),Math.abs(u)<2.5&&Math.abs(c)<2.5&&(Tf[n]=a,Lf[n++]=d))}a.next=Kr[s],a.next||(R2[o++]=s),Kr[s]=a}for(let a=0;a<o;a++)Kr[R2[a]]=null;for(const a of e){const i=a.dt?1-Math.exp(-a.dt*6.4):1,r=a.avoidX*a.avoidX+a.avoidZ*a.avoidZ,s=r>.75*.75?.75/Math.sqrt(r):1;a.lastX=a.px,a.lastZ=a.pz,a.locked||(a.px=a.ax+(a.px-(a.lastAx??a.ax))*(1-i)+a.avoidX*i*s,a.pz=a.az+(a.pz-(a.lastAz??a.az))*(1-i)+a.avoidZ*i*s),a.lastAx=a.ax,a.lastAz=a.az}for(let a=0;a<4;a++)for(let i=0;i<n;i++)ay(Tf[i],Lf[i]);Tf.fill(null,0,n),Lf.fill(null,0,n);for(const a of e){if(a.next=null,a.shelters&&jg(a),a.dt&&!a.locked){const i=a.px-a.lastX,r=a.pz-a.lastZ,s=Math.sqrt(i*i+r*r);a.route||(a.phase=(a.phase+Math.min(s,2*a.dt)/(fc*a.size))%1);const l=Math.atan2(i,r)-a.dir,f=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(l),Math.cos(l))));a.lean+=(f*a.walk-a.lean)*(1-Math.exp(-a.dt*7))}else a.lean=0;t&&_3(a)}}const vi=460,gi=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],C3={value:new Vt},T3=`
uniform vec4 crowdExtent;
float pedestrianCoverage(vec2 pos){
return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
}`,L3={crowdExtent:C3,daylight:U,...Vn,...va,...we},iy=new O({uniforms:{...L3,...mi},vertexShader:`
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
   ${Bg}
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
   ${Ym}
if(kind==9.)pigment=skin;
if(device){
if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}

p.yz-=vec2(.031,.011);
pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
}
   ${Km}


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
 ${S1}
 ${Hm}
varying vec3 cloth;
flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
uniform bool daylight;
 ${Se}
 ${yr}
${v3}
 ${Ae}
 ${T3}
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
}`}),sy=new O({uniforms:L3,transparent:!0,depthWrite:!1,side:ft,vertexShader:`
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
 ${Se}
 ${T3}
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
}`}),q0=64;let To,oo,wo,Po,j0,V0,U2=!1;function ry(e){if(oo||!To)return;const t=new qn;for(const o of["position","normal","joint"])t.setAttribute(o,To.geometry.attributes[o]);t.setIndex(new ge(e,1)),oo=P1(t,q0),V0.push(oo),j0.add(oo)}function ly(){U2||typeof document>"u"||(U2=!0,fetch(new URL("/hsl-3d/assets/walker-mid-CwY6FHjW.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>{const t=new Uint16Array(e);t.length&&t.length%3===0&&t.every(o=>o<To.geometry.attributes.position.count)&&ry(t)}).catch(()=>{}))}const I3={origin:3,axisScale:3,legs:4},cy={...I3,grade:2,coatTint:3,gait:4,shoes:4,grip:4},fy={...I3,pavement:3};class D3 extends he{constructor(t,o,n,a){const i=t.isInstancedBufferGeometry?t:new qn;if(i!==t){i.setIndex(t.index);for(const[f,d]of Object.entries(t.attributes))i.setAttribute(f,d);i.boundingSphere=t.boundingSphere}super(i,o);const r=Object.values(a).reduce((f,d)=>f+d,0),s=this.stream=new Ga(new Float32Array(n*r),r).setUsage(Kt);let l=0;for(const[f,d]of Object.entries(a))i.setAttribute(f,new Oe(s,d,l)),l+=d;this.range={start:0,count:0},this.frustumCulled=this.visible=!1,this.count=0}get count(){return this.geometry.instanceCount}set count(t){this.geometry.instanceCount=t}upload(){if(this.visible=this.count>0,!this.visible)return;const t=this.stream;this.range.count=this.count*t.stride,t.updateRanges[0]=this.range,t.needsUpdate=!0}}function P1(e,t){return new D3(e,iy,t,cy)}function _1(e,t){To=P1(e,q0),wo=P1(t,vi),Po=new D3(new xo(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),sy,vi,fy),V0=[wo,To,Po],j0.add(wo,To,Po)}const Zr=new F,dc=new Map;function dy(e,t=!1){return j0=e,t||_1(Hl(!0),Hl()),(o,n)=>(wo||_1(o,n),[Po,wo])}function E3(e,t,o){if(!t){dc.delete(e);return}dc.set(e,o??C1(e,t))}function C1(e,t){let o=997+(e.x+26)*263+(e.y+23)*151;const n=()=>(o=o*16807%2147483647)/2147483647,a=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+l2.length*6);l.set(t),l.set(l2.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[f,d,u,c,h,m]=t.subarray(l,l+6),p=Math.hypot(u-f,c-d),g=Math.atan2(u-f,c-d),v=Math.floor(p*h/24+n());for(let y=0;y<v;y++)a.push(sc({attendance:oc(i+a.length),market:l>=r,x:f+e.x*1216,z:d+e.y*1216,dx:(u-f)/p,dz:(c-d)/p,yaw:g,length:p,raise:m,start:n()*2*p,speed:.88+n()*.72,offset:(n()-.5)*(l>=r?.65:h>2?2.54:.85),size:.856+n()*.198,skin:Math.sqrt(n()),hair:n(),coat:gi[Math.floor(n()*gi.length)]}))}if(s){for(const l of a)l.market||(l.crosses=Rv(l));for(const l of rr)n()<.18||a.push(sc({attendance:oc(i+a.length),market:!0,seller:!0,locked:!0,dx:0,dz:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:n(),size:.88+n()*.17,skin:Math.sqrt(n()),hair:n(),coat:gi[Math.floor(n()*gi.length)]}))}return a}function uy(e,t){return e.distance<t.distance?-1:e.distance>t.distance?1:0}const mt=[],Tl=[];let Ws=0,Ns=0,$s=0;function hy(){wo&&(To.count=Ws,wo.count=$s,oo&&(oo.count=Ns,oo.visible=Ns>0),Po.count=Ws+Ns+$s,wo.visible=$s>0,To.visible=Ws>0,Po.visible=Po.count>0)}const Ai=new dt(new F,4);function q2(e,t,o,n,a,i,r,s){for(const l of e){if(l.attendance>=r||s!=null&&s.has(l)||Math.abs(l.x-t)>n+l.length||Math.abs(l.z-o)>n+l.length||(U.value?l.crosses:l.market))continue;l.seller?(l.dir=l.yaw+.38*Math.sin(a*.93+l.phase*42),l.avoidX=l.avoidZ=0):(ty(l,a),l.market||qg(l));const f=l.ax-t,d=l.az-o;if(f*f+d*d>n*n){l.time=void 0;continue}l.distance=(l.ax-i.x)**2+(l.az-i.z)**2,mt.push(l)}}function py(e,t,o,n,a,i,r,s,l,f){var d,u;if(Ws=Ns=$s=0,Tl.length=0,mt.length=0,!wo){if(o>=540||!dc.size)return mt;_1(Hl(!0),Hl())}if(o<540&&(i??(i=i3()),Qg(n)),o<540){const c=Math.min(455,Math.max(245,o*1.65+60));C3.value.set(e,t,c,1-Ne.smoothstep(o,420,540));for(const[h,m]of dc)if(!(Math.hypot((h.x+.5)*1216-e,(h.y+.5)*1216-t)>c+870)){if(h.concourse&&Math.abs(e-140)<c+65&&Math.abs(t-399)<c+14){h.riders??(h.riders=Hg(gi));for(const p of h.riders)p.attendance>=i||Kg(p,n)&&((p.ax-e)**2+(p.az-t)**2>c*c||(p.distance=(p.ax-a.x)**2+(p.az-a.z)**2,mt.push(p)))}q2(m,e,t,c,n,a,i,(d=l==null?void 0:l.update)==null?void 0:d.used)}if(l!=null&&l.update){l.clock=n;const h=l.update.released;if(l.live&&h.length){for(let m=h.length-1;m>=0;m--){const p=h[m];(p.px-a.x)**2+(p.pz-a.z)**2>140**2&&h.splice(m,1)}q2(h,e,t,c,n,a,i,l.update.used)}}if(Fg(mt,gi,a,e,t,c,i,l,n),o<175&&mt.some(h=>h.distance<72**2)&&(M3(),ly()),mt.sort(uy),mt.length>vi){for(let h=vi;h<mt.length;h++)mt[h].time=void 0;mt.length=vi}ny(mt,!1),l&&(l.capacity=vi),(u=l==null?void 0:l.update)==null||u.call(l,mt,a,l)}return my(n,a,r,s,f),f==null||f.finish(),mt}const Qr=new Float64Array(3);function my(e,t,o,n,a){let i=0,r=0,s=0,l=0;for(let f=0;f<mt.length+Tl.length;f++){const d=f<mt.length,u=d?mt[f]:Tl[f-mt.length];u.market&&!u.seller&&d3(u.px,u.pz)&&(u.px=u.ax,u.pz=u.az);const c=u.px,h=u.pz;d&&u.riding&&Zg(u);const m=u.ground??1;if(d&&m===1&&(o!=null&&o.planes)&&Ri(o.planes,c,h,u.raise,4)&&(!n||n.planes&&Ri(n.planes,c,h,u.raise,4)))continue;m&&Lg(c,h,Qr);const p=m===1?Qr[0]+u.raise:u.y;if(d&&o&&(Ai.center.set(c,p+1,h),!o.intersectsSphere(Ai))){n!=null&&n.intersectsSphere(Ai)&&Tl.push(u);continue}_3(u),Zr.set(c,p+.002,h);const g=u.dir+u.lean,v=Math.cos(g)*u.size,y=Math.sin(g)*u.size,x=t.distanceTo(Zr),w=r+s<q0&&so(x,52,u.detailed,7);u.detailed=w,u.fine=w&&so(x,25,u.fine,5);const b=w&&oo&&!u.fine,M=b?oo:w?To:wo,S=b?s++:w?r++:l++,A=M.stream.array,z=S*M.stream.stride,k=Po.stream.array,P=i*Po.stream.stride,L=u.angles;A[z]=k[P]=c,A[z+1]=k[P+1]=Zr.y,A[z+2]=k[P+2]=h,A[z+3]=k[P+3]=v,A[z+4]=k[P+4]=y,A[z+5]=k[P+5]=u.size,A[z+6]=k[P+6]=L[0],A[z+7]=k[P+7]=L[1],A[z+8]=k[P+8]=L[3],A[z+9]=k[P+9]=L[4],A[z+10]=k[P+10]=m?Qr[1]*m:0,A[z+11]=k[P+11]=m?Qr[2]*m:0,A[z+21]=k[P+12]=u.lift,A[z+12]=u.coat[0],A[z+13]=u.coat[1],A[z+14]=u.coat[2],A[z+15]=u.phase*Math.PI*2,A[z+16]=u.walk,A[z+17]=u.skin,A[z+18]=u.hair,A[z+19]=L[2],A[z+20]=L[5],A[z+22]=e*.76;const _=u.grip??(a==null?void 0:a.carry(u,Zr.y,v,y,t));A[z+23]=(_==null?void 0:_[0])??0,A[z+24]=(_==null?void 0:_[1])??0,A[z+25]=(_==null?void 0:_[2])??0,A[z+26]=(_==null?void 0:_[3])??0,d&&(Ws=r,Ns=s,$s=l),i++}wo.count=l,To.count=r,oo&&(oo.count=s),Po.count=i;for(const f of V0)f.upload();n&&(Jr(To,n),oo&&Jr(oo,n),Jr(wo,n),Jr(Po,n))}function Jr(e,t){const{array:o,stride:n}=e.stream;for(;e.count&&(Ai.center.fromArray(o,(e.count-1)*n),Ai.center.y+=1,!t.intersectsSphere(Ai));)e.count--;e.visible=e.count>0}const T1=new Mo(new Uint8Array([128,128,128,255]),1,1);T1.needsUpdate=!0;const B0={slabMap:{value:T1},asphaltMap:{value:T1}};let j2=!1;function vy(e){if(j2||e>540)return;j2=!0;const t=Le();for(const[o,n]of Object.entries(B0)){const a="/paving/"+o.replace("Map",t?"-512":"")+".webp";ba(a,!0,i=>{i.wrapS=i.wrapT=Zo,n.value=i},t?2:8)}}const W0=`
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
`,gy=`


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
`,L1=new Uint8Array(256*256);let If=574;for(let e=0;e<L1.length;e++)If=If*16807%2147483647,L1[e]=If>>>23;const Pn=new Mo(L1,256,256,$i);Pn.wrapS=Pn.wrapT=Zo;Pn.minFilter=Fn;Pn.magFilter=Ct;Pn.generateMipmaps=!0;Pn.needsUpdate=!0;const Ui=new O({uniforms:{daylight:U,landmarkFinishes:{value:null},...we,aerial:k0(),grain:{value:Pn},hands:{value:new Vt}},vertexShader:`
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
    ${Ae}
${Se}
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
vec3 L = ${w0};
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
}`}),yy=Ui.uniforms.hands,R3=Ui.uniforms.grain;let Df=-1;function N0(){const e=Date.now();if(Df===Math.floor(e/6e4))return;Df=Math.floor(e/6e4);const{h:t}=y0(e),o=Df%60,n=(t+o/60)*Math.PI/6,a=o*Math.PI/30;Ui.uniforms.hands.value.set(Math.sin(n),Math.cos(n),Math.sin(a),Math.cos(a))}const F3=[],$0=[];let U3=[];function xy(e,t){$0.forEach((o,n)=>{e[n]>25&&!o.visible&&t(new he(o.geometry,o.material))})}function q3(e=[],t=k0()){U3=e,Ui.uniforms.aerial=t,F3.forEach((o,n)=>o.visible=!(e[n]>25)),$0.forEach((o,n)=>o.visible=e[n]>25)}async function wy(e,t){const o=new Float64Array((lt+1)**2);let n=0;for(let s=0;s<=lt;s++)for(let l=0;l<=lt;l++)o[n++]=G(l*xn,s*xn);const a=await(t==null?void 0:t(o))??(await Ue(async()=>{const{landmarkMeshes:s}=await import("./landmark-meshes-Bu3THBvN.js");return{landmarkMeshes:s}},__vite__mapDeps([13,2,5]))).landmarkMeshes(o);await gt(32);const i=a[0].palette,r=new Mo(i,i.length/4,1,h0,Bm);r.needsUpdate=!0,Ui.uniforms.landmarkFinishes.value=r;for(const s of a){const l=new Te;for(const[u,{array:c,itemSize:h}]of Object.entries(s.attributes))l.setAttribute(u,new ge(c,h));l.setIndex(new ge(s.index,1)),l.boundingSphere=new dt(new F(...s.center),s.radius);const f=new he(l,Ui);f.rotation.y=s.yaw,f.position.set(s.x,s.y,s.z),f.layers.enable(1),s.clock&&(f.onBeforeRender=N0);const d=s.detail?$0:F3;f.visible=s.detail===U3[d.length]>25,d.push(f),e.add(f)}performance.mark("hsl-landmarks")}function by(e){let t=0,o=1,n=0;for(const[s,l]of e)for(const[f,d]of e){const u=Math.hypot(f-s,d-l);u>t&&(t=u,o=(f-s)/u,n=(d-l)/u)}const a=e.map(([s,l])=>[s*o+l*n,l*o-s*n]),i=[...new Set(a.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],f=i[s],d=(l+f)/2;if(f-l<1e-7)continue;const u=[];a.forEach(([h,m],p)=>{const[g,v]=a[(p+1)%a.length];h<d!=g<d&&u.push(y=>m+(v-m)*(y-h)/(g-h))}),u.sort((h,m)=>h(d)-m(d));const c=Math.ceil((f-l)/2.5);for(let h=0;h<u.length;h+=2){let m=function(g){const v=u[h](g),y=u[h+1](g);return[v,y].map(x=>[g*o-x*n,g*n+x*o,g-i[0],x-v,y-x])},p=m(l);for(let g=1;g<=c;g++){const v=m(l+(f-l)*g/c);r.push([...p,...v]),p=v}}}return r}function My(e,t,o){let n=!1;for(let a=0;a<e.length;a++){const[i,r]=e[a],[s,l]=e[(a+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(n=!n)}return n}function zy(e,t,o){const n=by(e);let a=0,i;for(const p of n)a+=i===p[0]?1:2,i=p[2];const r=new Float32Array(a*18),s=new Float32Array(a*24),l=a*6>65535?Uint32Array:Uint16Array,f=new l(n.length*18);let d=0,u=0;function c([p,g,v,y,x]){const w=t(p,g)+o;for(let b=0;b<3;b++){const M=d++;r[3*M]=p,r[3*M+1]=w-(b===1?.46:0),r[3*M+2]=g,s[4*M]=v,s[4*M+1]=y,s[4*M+2]=x,s[4*M+3]=b}}function h(p,g,v,y,x,w){f[u++]=p,f[u++]=g,f[u++]=v,f[u++]=y,f[u++]=x,f[u++]=w}function m(p,g){h(p+2,g+2,g+1,p+2,g+1,p+1)}i=void 0;for(const[p,g,v,y]of n){p!==i&&(c(p),c(g));const x=d-6;c(v),c(y),h(x,x+3,x+6,x+6,x+3,x+9),m(x,x+6),m(x+3,x+9),i=v}return{position:r,profile:s,index:f}}const O0=[],j3=.18;function _n(e,t){return O0.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&My(o,e,t))?j3-.074:0}const ky=new O({uniforms:{daylight:U,...we,...va,...B0,grain:R3},side:ft,vertexShader:`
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
    ${Ae}
    ${Se}
uniform sampler2D grain;
    ${W0}
    ${E0}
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
}`});async function Sy(e,t){const o=[];let n=0;for(const a of t){performance.now()>=n&&(await new Promise(d=>setTimeout(d,0)),n=performance.now()+3);const{position:i,profile:r,index:s}=zy(a,G,j3),l=new Te;l.setAttribute("position",new ge(i,3)),l.setAttribute("profile",new ge(r,4)),l.setIndex(new ge(s,1));const f=new he(l,ky);f.visible=!1,o.push({mesh:f,p:a})}for(const a of o)O0.push(a),e.add(a.mesh)}function Ay(e,t,o){for(const{mesh:n,p:a}of O0)n.visible=so(o,650,n.visible,65)&&(a[0][0]-e)**2+(a[0][1]-t)**2<(n.visible?930:850)**2}const Cn={A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[3,4,120,4,3],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[98,81,73,73,70],3:[34,65,73,73,54],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0],"-":[8,8,8,8],"(":[28,34,65],")":[65,34,28],"/":[32,16,8,4,2],".":[96,96],",":[64,32],"´":[2,1],":":[36,36],"?":[2,1,81,9,6]};for(const e of Object.values(Cn))for(let t=0;t<e.length;t++)e[t]<<=3;for(const[e,t,o]of[["Ä","A",[0,2,0,2,0]],["Ö","O",[0,2,0,2,0]],["Å","A",[0,2,5,2,0]],["É","E",[0,0,2,1,0]]])Cn[e]=Cn[t].map((n,a)=>n|o[a]);function Py(e){let t=-1;for(let o=0;o<e.length;o++)t+=(Cn[e[o]]??Cn["?"]).length+1;return t}function yi(e,t,o,n){t=t.toUpperCase();const a=Math.min(n,118/Py(t));let i=0;for(let r=0;r<t.length;r++){const s=Cn[t[r]]??Cn["?"];for(let l=0;l<s.length;l++,i++){const f=Math.round(i*a),d=Math.max(1,Math.round((i+1)*a)-f);for(let u=s[l],c=o*128+5+f;u;u>>=1,c+=128*n)if(u&1)for(let h=0;h<n;h++){const m=c+128*h;e[m]=4294967295,d>1&&(e[m+1]=4293783021),d>2&&(e[m+2]=4290624957)}}i++}}function _y(e){if(e.length<=17)return-1;const t=e.length/2,o=e.lastIndexOf(" ",t),n=e.indexOf(" ",t);return o<0||n>=0&&n-t<t-o?n:o}function Cy(e,t,o){yi(e,t,70,2);const n=_y(o);n<0?yi(e,o,88,3):(yi(e,o.slice(0,n),85,2),yi(e,o.slice(n+1),100,2))}function Ty(e,t){e.fill(4278190080,8192),yi(e,t[0],71,3),t[1]&&yi(e,t[1],96,3)}function Ly(e,[,,,t,o,n,a]){e.fillStyle="#faf9ed",e.fillRect(0,0,128,64),e.fillStyle=t&1?"#007d59":"#007ac4",e.fillRect(0,0,128,21),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(o,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(n,5,36,117),e.font="bold 18px Arial",e.fillText(a,5,56,117),e.fillStyle="#000",e.fillRect(0,64,128,64);const i=e.getImageData(0,0,128,128).data,r=new Uint32Array(i.buffer,i.byteOffset,16384);return Cy(r,n,a),i}function Iy(e,t,o,n){e.fill(o[0],t,t+2688),e.fill(o[1],t+2688,t+8192),e.fill(o[2],t+8192,t+16384);for(let a=3;a<o.length;a++){const i=o[a];e[t+(i&16383)]=n[i>>>14]}}const V3=5120,el=1600,tl=e=>Math.floor((e-200)/V3+.5),ol=e=>Math.floor((e-450)/V3+.5),V2=(e,t)=>"/stops/"+e+"_"+t+".pack";function Dy(e){let t=0,o=0,n=0;return e.map(a=>{n+=a[0],t+=a[1],o+=a[2];const i=a[5].indexOf(" "),r=[t/100,o/100,a[3]/1e4,a[4],a[5].slice(0,i),a[5].slice(i+1),a[6]];return a.length>=9&&r.push((t+a[7])/100,(o+a[8])/100),a[9]&&(r.poleId=a[9]),r.rank=n,r})}function Ey(e,t){const o=new Map;let n,a,i,r,s=1/0;function l(f){o.has(f)||(o.set(f,[]),e(f).then(d=>{if(!d.length)return;const u=Dy(d);o.set(f,u),t(u.length)}).catch(d=>{console.warn("Stop detail unavailable",f,d),o.delete(f),s=Math.min(s,performance.now()+15e3)}))}return{prepare(f,d){const u=tl(f-el),c=tl(f+el),h=ol(d-el),m=ol(d+el);if(!(u===n&&c===a&&h===i&&m===r&&(s===1/0||performance.now()<s))){n=u,a=c,i=h,r=m,s=1/0;for(let p=u;p<=c;p++)for(let g=h;g<=m;g++)l(V2(p,g))}},nearby(f,d,u=540,c=!1){const h=[];for(let m=tl(f-u);m<=tl(f+u);m++)for(let p=ol(d-u);p<=ol(d+u);p++){const g=V2(m,p);c&&l(g);const v=o.get(g);v&&h.push(...v)}return h}}}const ni={guideSheet:{value:null},guideSlots:{value:new Vt(-1,-1,-1,-1)}};let Qn,B2=!1,Ef,fs="",al=null,W2=1/0,N2=1/0;function Ry(e,t,[,,,o,n,a,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function f(p,g,v,y,x){e.fillStyle=x,e.fillRect(p,g,v,y)}function d(p,g,v,y,x,w,b=!1){e.font=(b?"bold ":"")+y+"px Arial",e.fillStyle=x,e.fillText(p,g,v,w)}f(0,0,512,512,"#f7f8f4"),f(0,0,344,60,s),d("HSL",13,41,33,"white",124,!0),d(n,220,40,28,"white",109,!0),d(a,16,104,33,l,307,!0),f(15,119,311,2,s),d("Linjat / Linjer",16,145,17,l,300,!0);const u=r!=null&&r.length?r:i.split(" ").map(p=>[p,""]);let c=171;for(const[p,g]of u)d(p,16,c,21,s,62,!0),d(g,86,c,17,l,238,!0),c+=25;const[h,,...m]=u[0];if(m.length&&c<379){f(15,c,311,2,"#b7c8ce"),d(h+"   Seuraavat pysäkit / Följande hållplatser",16,c+25,15,l,309,!0),c+=51;const p=Math.min(m.length,Math.floor((478-c)/26)+1);f(24,c-6,4,(p-1)*26,s);for(const g of m.slice(0,p))e.beginPath(),e.arc(26,c-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),d(g,43,c,17,l,273),c+=26}f(0,483,344,29,"#dde8ef"),d("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),f(0,0,508,82,"#fafbf9"),f(0,0,123,82,s),d(n,9,38,33,"white",105,!0),d("HSL   HRT",11,66,19,"white",99,!0),d(a,138,39,35,l,353,!0),d(i,140,71,26,s,352,!0),e.restore()}function $2(e,t,o,n,a=e){if(n>83||!e.length){fs&&(fs=al=null,ni.guideSlots.value.set(-1,-1,-1,-1));return}if(B2||(B2=!0,Ce("/stop-boards.json").then(s=>s.json()).then(s=>{Qn=s,al=null}).catch(()=>console.warn("Using local stop labels"))),al===e&&Math.hypot(W2-t,N2-o)<10)return;al=e,W2=t,N2=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!Qn+":"+i.map(s=>a.indexOf(e[s])+":"+e[s][4]).join();fs!==r&&(fs=r,ni.guideSlots.value.set(-1,-1,-1,-1),i.length&&gt().then(()=>{var s;if(r===fs){if(!Ef){const l=document.createElement("canvas");l.width=l.height=1024,Ef=l.getContext("2d",{alpha:!1});const f=new Do(l);f.anisotropy=4,ni.guideSheet.value=f}for(const[l,f]of i.entries()){const d=e[f],u=(s=Qn==null?void 0:Qn.boards[d[4]])==null?void 0:s.map(c=>c.map(h=>Qn.words[h]));Ry(Ef,l,d,u),ni.guideSlots.value.setComponent(l,a.indexOf(d))}ni.guideSheet.value.needsUpdate=!0}}))}const Ao=64,uc={value:null},B3={value:!1};let I1=!1,G0=!1,Ll;function Fy(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Zt=[];const sw=()=>vo?Nc:Tn.length,rw=(e,t)=>vo?vo.nearby(e,t,100,!0):Tn,jo=new Array(Ao);let vo,Nc=0,Tn=[],xi=1/0,O2=1/0,Ft,Ha,D1,W3,N3,$3,E1,O3,G3;const G2=new Map;function ds(e,t,o=!1){const n=new Ot(new Float32Array(t*2),2);e.setAttribute("kind",n);const a=new O({uniforms:{daylight:U,...jn,...ni,...we,labels:{value:Ha},board:uc,printed:B3},transparent:o,depthWrite:!o,side:ft,forceSinglePass:!0,vertexShader:`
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
    ${Ae}
    ${Se}
    ${gr}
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
}`}),i=new $e(e,a,t);return i.setColorAt(0,new ut),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,Ft.add(i),i}function Uy(e){const t=new Wm(new Uint8Array(Ao*128*128*4),128,128,Ao);return t.generateMipmaps=!0,t.minFilter=Fn,t.magFilter=Ct,t.anisotropy=4,e==null||e.addEventListener("webglcontextrestored",()=>{for(let o=0;o<Ao;o++)t.addLayerUpdate(o);t.needsUpdate=!0}),t}function qy(e){var o;Ft=new bo,e.add(Ft);const t=document.createElement("canvas");if(t.width=t.height=128,W3=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),Ha=Uy((o=document.getElementById)==null?void 0:o.call(document,"city")),D1=new Uint32Array(Ha.image.data.buffer),N3=ds(new Io,Ao*90),$3=ds(new Ii(.5,.5,1,10),Ao*8),E1=ds(new xo,Ao*3,!0),O3=ds(new xo,Ao*6),G3=ds(new xo().rotateX(-Math.PI/2),Ao*2,!0),Promise.all([Ce("/islands.json").then(n=>n.json()),T0()]).then(async([n])=>{await Sy(e,n),xi=1/0}).catch(n=>console.warn("Platform detail unavailable",n)),rt){vo=Ey(async n=>{if(!rt[n])return[];const a=await Ce(n);if(!a.ok)throw Error(a.status);return a.json()},n=>{Nc+=n,xi=1/0});return}Ce("/stops.json").then(n=>n.json()).then(n=>(Tn=n,xi=1/0,Ce("/stop-ids.json").then(a=>a.json()).then(a=>{for(const i of n)i.poleId=a[i[4]];xi=1/0}))).catch(n=>console.warn("Stop detail unavailable",n))}const ra=new Map;let us=!1,X2=!1,H2=!1,Y2=1/0,K2=1/0,Z2=-1;function jy(e,t,o,n){const a=vo?Nc:Tn.length;if(!a||us||X2||o>1600||!globalThis.OffscreenCanvas||!globalThis.Worker||!globalThis.requestIdleCallback||Z2===a&&(e-Y2)**2+(t-K2)**2<700**2)return;const i=Le();H2||(H2=n||o<540),!(i&&!H2||Gt())&&(us=!0,requestIdleCallback(()=>{if(us=!1,document.hidden||Gt())return;Y2=e,K2=t,Z2=a;const r=!i&&e*e+t*t<900**2,s=r?2700:1400,l=r?0:e,f=r?0:t,d=y=>(y[0]-l)**2+(y[1]-f)**2,u=vo?vo.nearby(l,f,s):Tn,c=i?128:448,h=u.filter(y=>d(y)<=s**2).sort((y,x)=>d(y)-d(x)).slice(0,c),m=h.filter(y=>!ra.has(y[4]));if(!m.length)return;let p;function g(){p==null||p.terminate(),us=!1}function v(){X2=!0,g()}try{us=!0,p=new Worker(new URL("/hsl-3d/assets/stop-label.worker--WClK-42.js",import.meta.url),{type:"module"}),p.onmessage=({data:y})=>{for(const x of h){const w=x[4],b=ra.get(w);b&&(ra.delete(w),ra.set(w,b))}for(const[x,w]of y.layers)ra.size>=c&&ra.delete(ra.keys().next().value),ra.set(x,{layer:w,palette:y.palette});g()},p.onerror=p.onmessageerror=v,p.postMessage(m)}catch{v()}}))}const hc=new Map,lw=e=>{var t;return(t=hc.get(e))==null?void 0:t.next};function cw(e,t,o){t?hc.set(e,{lines:t,next:o}):hc.delete(e);const n=jo.findIndex(a=>(a==null?void 0:a[4])===e&&a[3]&8);n<0||(X3(n,jo[n]),Ha.needsUpdate=!0)}function X3(e,t){var i;const o=ra.get(t[4]),n=e*128*128;o?Iy(D1,n,o.layer,o.palette):Ha.image.data.set(Ly(W3,t),n*4);const a=(i=hc.get(t[4]))==null?void 0:i.lines;a&&Ty(D1.subarray(n,n+16384),a),Ha.addLayerUpdate(e)}function Vy(e,t){const[o,n,a,i,,,,r,s]=e,l=Math.cos(a),f=Math.sin(a);let d=o,u=n,c=G(o,n)+_n(o,n);const h=2118217,m=6719361,p=15132119,g=1582890;function v(b,M,S,A,z,k,P,L,_=0,T=0){const E=b.count++,B=T?Math.cos(T-a):l,N=T?Math.sin(T-a):-f,J=b.instanceMatrix.array,X=E*16;J[X]=B*z,J[X+2]=-N*z,J[X+5]=k,J[X+8]=N*P,J[X+10]=B*P,J[X+12]=d+M*l-A*f,J[X+13]=c+S,J[X+14]=u+M*f+A*l;let W=G2.get(L);W||(W=new ut(L).convertLinearToSRGB(),G2.set(L,W)),b.setColorAt(E,W),b.geometry.attributes.kind.setXY(E,_,_===4&&T!==0?-1:t)}const y=(b,M,S,A,z,k,P,L=0)=>v(N3,b,M,S,A,z,k,P,L),x=(b,M,S,A,z,k)=>v($3,b,M,S,A*2,z,A*2,k),w=(b,M,S,A,z,k,P=Math.PI)=>v(O3,b,M,S,A,z,1,p,k,P);x(0,1.52,0,.052,3.54,9674657),x(0,.29,0,.076,.75,5857378),x(0,3.31,0,.071,.084,h),y(0,2.95,0,.092,.535,.72,h),y(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(y(0,1.56,0,.28,.515,.14,h),y(0,1.56,-.075,.248,.476,.017,p),i&16&&(x(.25,.68,.18,.174,.61,h),x(.25,1,.18,.187,.055,m),x(.25,1.027,.18,.141,.009,g),x(.25,.498,.18,.176,.039,m)),!!(i&2)){d=r,u=s,c=G(r,s)+_n(r,s),y(0,-.106,0,4.14,.36,1.36,9012606,9),y(0,2.528,0,4.18,.111,1.42,h),y(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])y(0,2.567,b,4.21,.021,.058,m);y(0,2.619,0,3.96,.053,1.21,m),y(0,2.515,-.722,4.19,.046,.026,m);for(const b of[-1.935,-.645,.645,1.935])y(b,1.276,.586,.068,2.404,.076,h),y(b,.183,.586,.093,.142,.093,m),y(b,2.421,0,.069,.083,1.35,h);for(const b of[-1,1]){const M=b*1.94;y(M,1.3,-.596,.061,2.41,.063,h);for(const S of[-.529,.519])for(const A of[.309,.937,2.239])y(M,A,S,.041,.092,.081,9674657),y(M,A,S,.052,.026,.026,4477522);v(E1,M,1.324,0,1.121,2.14,1,p,4,Math.PI/2)}v(E1,0,1.324,.586,3.81,2.14,1,p,4),y(0,.248,.585,3.9,.05,.058,h);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])y(b,.937,.586,.084,.093,.043,11119528);if(y(0,2.441,-.28,3.34,.033,.104,16772035,1),y(0,2.37,-.742,1.76,.309,.065,h),w(0,2.368,-.779,1.69,.27,8),Fy(r,s)&&(G0=!0,w(-1.28,1.422,.573,.718,1.077,6,0)),y(-1.28,1.422,.51,.787,1.14,.116,h),y(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(y(1.11,2.129,-.581,1.44,.392,.11,g),w(1.11,2.129,-.644,1.339,.348,3),y(1.11,2.365,-.581,.094,.291,.094,h)),i&4){for(const b of[-.372,1.27])y(b,.306,.23,.087,.45,.315,h),y(b,.679,.45,.069,.573,.052,h);for(let b=0;b<4;b++)y(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)y(.46,.744+b*.085,.42,2.36,.068,.054,2516309);y(.46,.64,.233,.038,.22,.33,h)}v(G3,0,.079,0,4.13,1,1.33,g,5)}}function Q2(e){!G0||I1||typeof Image>"u"||e>900&&Le()||(I1=!0,ba("/stop-map.webp",!0,t=>{Ft.visible||Ll==null||Ll.initTexture(t),uc.value=t,B3.value=!0}))}function By(e,t,o,n,a,i){return!(Nc||Tn.length)||!Ft||Ft.visible?!1:(Ll=e,H3(n,a,i,!0),uc.value&&e.initTexture(uc.value),e.initTexture(Ha),m3(e,t,o,Ft),!0)}function H3(e,t,o,n=!1){if(!Ft)return;vo==null||vo.prepare(e,t),jy(e,t,o,n),Ay(e,t,o);const a=so(o,540,Ft.visible,55);if(Ft.visible!==a&&Xa(),Ft.visible=a,I1||Q2(o),!Ft.visible&&!n)return;const i=Math.hypot(xi-e,O2-t);if(!n&&Fc()&&i<245)return;if(i<68){$2(Zt,e,t,o,jo);return}xi=e,O2=t,Zt=(vo?vo.nearby(e,t):Tn).filter(([d,u])=>(d-e)**2+(u-t)**2<540**2).sort((d,u)=>(d[0]-e)**2+(d[1]-t)**2-(u[0]-e)**2-(u[1]-t)**2||(d.rank??0)-(u.rank??0)).slice(0,Ao);const r=new Set(Zt),s=Zt.filter(d=>!jo.includes(d));let l=!1;for(let d=0;d<Ao;d++)r.has(jo[d])||(jo[d]=s.pop(),jo[d]&&(X3(d,jo[d]),l=!0));$2(Zt,e,t,o,jo);const f=[];for(const[,,d,u,,,,c,h]of Zt){if(!(u&2))continue;const m=Math.cos(d),p=Math.sin(d),g=G(c,h)+_n(c,h);for(const v of[-1,1]){f.push(Na(c-.586*p,h+.586*m,-p*v,m*v,3.81,g+.254,g+2.394,.83));for(const y of[-1,1])f.push(Na(c+1.94*m*y,h+1.94*p*y,m*v,p*v,1.121,g+.254,g+2.394,.76))}}er(Ft,f),Rg(Zt,(d,u)=>G(d,u)+_n(d,u));for(const d of Ft.children)d.count=0;G0=!1;for(const d of Zt)Vy(d,jo.indexOf(d));Q2(o),Xa(),l&&(Ha.needsUpdate=!0);for(const d of Ft.children)d.visible=d.count>0,d.count&&(At(d.instanceMatrix,d.count),At(d.instanceColor,d.count),At(d.geometry.attributes.kind,d.count))}function Wy(e,t,o,n,a,i,r){const s=i.size>0;let l,f=1/0;for(const d of e){if(!d.line||d.mode==="metro"||a&&d.mode!==a||!(t>=d.time&&t-d.time<=9))continue;const u=r&&d.id===r.id&&d.mode===r.mode&&d.line===r.line&&d.to===r.to;if(!u&&!(d.speed>1.5))continue;const c=Math.hypot(d.x-o,d.z-n);if(!(c<=(s?u?165:110:u?1800:1250))||s&&i.has(d.mode+"/"+d.line))continue;if(u)return d;const h=c-(!s&&d.mode==="tram"?260:0);h<f&&(l=d,f=h)}return l}function Ny(e,t,o){const n=new Set,a=e.querySelector("b"),i=e.querySelector("strong"),r=e.querySelector("small");let s,l,f,d,u,c;function h(x,w,b,M){e.hidden&&(e.hidden=!1),e.disabled!==M&&(e.disabled=M);const S=String(x.line);a.textContent!==S&&(a.textContent=S),i.textContent!==w&&(i.textContent=w),r.textContent!==b&&(r.textContent=b)}function m(){s=null,e.hidden||(e.hidden=!0)}e.onclick=()=>{s&&o(s)};let p;function g(x,w){return l!=null&&x===l&&f===w}function v(x,w,b,M=!1){p=M,f!==w&&n.clear(),l=x.id,f=w,n.add(x.mode+"/"+x.line),c=b,d=void 0,m()}function y(x,w,b,M,S,A,z,k,P){if(!z&&g(P,b))return m();if(l!=null&&((z==null?void 0:z.id)!==l||f!==b)&&(n.clear(),l=void 0,d=void 0,m()),k||z&&l==null)return d=void 0,m();if(d===w&&f===b&&u===A)return;(f!==b||w<d||w-d>3)&&m(),d=w,u=A,f=b;const L=n.size;if(L){if(!(w>=z.time&&w-z.time<=9))return m();if(w<c&&(c=w),w-c<5){const E=L===1?"Jump when a new line passes":p?"A transfer using actual legs.":L===2?"No timetable permits this.":L===3?"You may now nod at the driver.":L===4?"Direct routes are for tourists.":"Destination still optional.";return h(z,L===1?"You’re aboard":L+" lines ridden",E,!0)}M=z.x,S=z.z}const _=Wy(x,w,M,S,A,n,s);if(!_)return m();s={id:_.id,line:_.line,mode:_.mode,to:_.to};const T=t[_.mode].toLowerCase();h(_,(L?"Jump to ":"Ride this ")+T,(L?"≈"+Math.max(10,Math.round(Math.hypot(M-_.x,S-_.z)/10)*10)+" m · ":"")+(_.to||"Helsinki"),!1)}return{update:y,continuing:g,boarded:v,get suggested(){return s==null?void 0:s.id}}}const Il=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],$y=Il.length*5;function Oy(e){const t=e%$y/5,o=Math.floor(t),n=t-o,a=f=>Il[(o+f+Il.length)%Il.length],i=a(-1),r=a(0),s=a(1),l=a(2);return r.map((f,d)=>f+.5*n*(s[d]-i[d]+n*(2*i[d]-5*f+4*s[d]-l[d]+n*(3*(f-s[d])+l[d]-i[d]))))}function J2(e,t,o,n,a,i,r){const s=2*Math.tan(r*Math.PI/360)/n,l=(e-o/2)*s,f=(t-n/2)*s,d=Math.max(.15,Math.sin(i)+f*Math.cos(i)),u=l*Math.sin(i)/d,c=f/d;return[u*Math.cos(a)+c*Math.sin(a),c*Math.cos(a)-u*Math.sin(a)]}function X0(e){let t=-1/0,o;return(n,a=!1)=>{const i=n.timeStamp-t;if(t=n.timeStamp,n.ctrlKey)o="pinch";else if(n.altKey)o="orbit";else if(i>140||!o||o==="pinch"){const r=n.deltaMode!==0||!n.deltaX&&Math.abs(n.deltaY)>=100&&(n.deltaY%100===0||n.deltaY%120===0);o=e&&!r?"pan":"wheel"}return a&&(o==="pan"||o==="wheel"&&n.deltaMode===0&&n.deltaX)&&(o="look"),o}}function Gy(e,t,o,n){const a=t.clientX-e.clientX,i=t.clientY-e.clientY,r=n.clientX-o.clientX,s=n.clientY-o.clientY,l=Math.hypot(a,i),f=Math.hypot(r,s);return Math.min(l,f)<2?null:{rotation:Math.atan2(a*s-i*r,a*r+i*s),scale:l/f,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+n.clientX)/2,endY:(o.clientY+n.clientY)/2}}function Xi(e,t,o,n,a){if(n!==void 0){const s=ph(e,t);if(s>-1/0&&(a?a(e,t)+1.7:n)<=s)return-1/0}let i=-1/0;const r=a?1.5:2;for(let s=-r;s<=r;s+=r)for(let l=-r;l<=r;l+=r){const f=o(e+s,t+l,!!a&&!s&&!l);f&&(i=Math.max(i,f+5))}return i}function pc(e,t,o,n,a,i,r){let s=e.x,l=e.z;const f=t-s,d=o-l,u=Math.ceil(Math.max(Math.abs(f),Math.abs(d))/.75);if(!u||u>256)return null;const c=e.y+.001,h=(v,y)=>Xi(v,y,n,e.y,r)<=c&&(!a||a(v,y)<=c)&&(!i||!i(v,y));if(!h(s,l))return null;const m=f/u,p=d/u;let g=!1;for(let v=0;v<u;v++){if(h(s+m,l+p)){s+=m,l+=p;continue}if(g=!0,m&&h(s+m,l))s+=m;else if(p&&h(s,l+p))l+=p;else break}return g?{x:s,z:l}:null}function Xy(e,t,o,n,a,i,r,s,l,f=()=>0){if(a>600)return{angle:n,range:a,lift:0};const d=Math.sin(o),u=Math.cos(o);let c=n;if(i)for(let w=4;w<a*Math.cos(n);w+=1.5){const b=e+d*w,M=t+u*w,S=f(b,M);S>0&&(c=Math.max(c,Math.min(Math.atan2(S+.12,w),Math.acos(w/a))));const A=r(b,M);A&&(c=Math.max(c,Math.min(Math.atan2(A+3,w),Math.acos(w/a))))}const h=Math.exp(-l*4);i&&(c=Math.max(c,(s.orbit??s.angle)*h+n*(1-h)));const m=a*Math.cos(c),p=e+d*m,g=t+u*m,v=Math.max(0,Xi(p,g,r),f(p,g)+1.4),y=a*Math.sin(c),x=Math.max(0,v-y,s.lift*h);return{orbit:c,angle:Math.atan2(y+x,m),range:Math.hypot(y+x,m),lift:x}}function Hy(e,t,o,n,a){const i=a?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const f=e+l,d=Math.sin(f),u=Math.cos(f);let h=(1-Math.cos(f-t))*4+Math.abs(l-.095)*.39;if(a){for(let m=4;m<=o+1.5;m+=1.5)if(a(d*m,u*m)){h+=90+(o-m);break}}for(let m=0;m<n.length;m+=3){const p=n[m],g=n[m+1],v=n[m+2],y=p*d+g*u;if(y<1||y>o+v)continue;const x=Math.abs(u*p-d*g),w=v<.15?Math.min(4,1.3+.44*(o-y)):1.07*v+.79,b=Math.max(0,w-x);h+=b**2*Math.min(1,y/12)}h<r&&(r=h,s=f)}return s}function H0(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function $c(e,t,o,n){if(!e)return 0;const a=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(n-90)/120));return Math.min(.82*n,e.height)*(1-a*a*(3-2*a))}function Y0(e,t,o,n,a){const i=t-e.x,r=n-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const f=1.6/l;let d=!1;for(let u=3/l;u<1-3/l;u+=f){const c=a(e.x+i*u,e.z+r*u)>e.y+s*u+1;if(c&&d)return!0;d=c}return!1}function Yy(e,t,o,n,a,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=n/2,f=s*l*l/t;if(r<.2||t<=l+a)return-f;const d=m=>Math.atan2((l+i)*r+m*s,t-(l+i)*s+m*r),u=Math.max(d(-a/2),d(a/2)),c=Math.atan(.84*o*Math.tan(Math.PI/8)),h=Math.tan(Math.max(0,u-c));return-Math.max(f,Math.min(l,t*h/Math.max(.01,r+s*h)))}function Ky(e){let t=0,o=0,n,a;function i(){t&&e(Math.exp(t),n,a),t=o=0}return{flush:i,push(r,s,l,f){Number.isFinite(r)&&(n=s,a=l,t=Math.max(Math.log(5.5/f),Math.min(Math.log(32e3/f),t+r)))},step(r){if(!t){o=0;return}const s=Math.max(1,r),l=Math.sign(t)*Math.max(0,Math.min(Math.abs(t),Math.sign(t)*o)),f=(t-l)*Math.exp(-s/17)+l*Math.exp(-s/7.5);if(Math.abs(f)<15e-5)return i();e(Math.exp(t-f),n,a),t=o=f}}}const Y3=["KeyW","KeyA","KeyS","KeyD"];function Rf(e){const t=Y3.map(o=>e==null?void 0:e.get(o));return t.every(o=>(o==null?void 0:o.length)===1&&o.trim())?t.join("").toUpperCase():"WASD (ZQSD on AZERTY)"}const Zy=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];function Qy(){const e=new Set;return{press(t,o=!1){return t.code==="ShiftLeft"||t.code==="ShiftRight"?(t.repeat||e.add(t.code),!1):!Zy.includes(t.code)&&(o||!Y3.includes(t.code))?!1:(t.repeat||e.add(t.code),!0)},release(t){e.delete(t.code)},clear(){e.clear()},get active(){return e.size>Number(e.has("ShiftLeft"))+Number(e.has("ShiftRight"))},step(t,o,n,a,i=!1){const r=Math.min(50,Math.max(0,t))*.001,s=e.has("ArrowLeft")-e.has("ArrowRight"),l=e.has("ArrowUp")-e.has("ArrowDown");(s||l)&&a(s*r*Math.PI*.65,l*r*Math.PI*.4);const f=e.has("KeyD")-e.has("KeyA"),d=e.has("KeyS")-e.has("KeyW");if(!f&&!d)return;const u=e.has("ShiftLeft")||e.has("ShiftRight"),h=(i?u?5:1.7:Math.max(20,o)*(u?3:1))*r,m=f&&d?h*Math.SQRT1_2:h;n(f*m,d*m)}}}function K3(e,t,o,n){const a=Math.cos(t),i=Math.sin(t);e.x+=o*a+n*i,e.z+=-o*i+n*a}function Jy(e,t,o,n){function a(i,r){const s=n(i,r)+1.7;return Xi(i,r,o,s,n)<=s}if(a(e,t))return null;for(let i=2;i<=96;i+=2)for(let r=0;r<32;r++){const s=e+i*Math.sin(r*Math.PI/16),l=t+i*Math.cos(r*Math.PI/16);if(a(s,l))return{x:s,z:l}}return!1}function ex(e){return e===1?"Door open":e===0?"Doors closed":""}function fw(e,t){if(!(!e||e.line!==t.line||e.to!==t.to||!(t.time>e.time&&t.time-e.time<=3)||!(t.speed>=0&&t.speed<=1)||!Number.isFinite(t.speed))){if(e.doors===0&&t.doors===1)return"open";if(e.doors===1&&t.doors===0)return"close"}}function tx(e,t=e.mode){return(t==="bus"||t==="tram")&&Number.isFinite(e.speed)&&e.speed>=.7&&Number.isFinite(e.acceleration)&&e.acceleration<=-.65}function ox(e,t,o){const n=t.doors===1&&Number.isFinite(t.speed)&&t.speed>=0&&t.speed<=1?1:0;let a=e.get(t);if(!a){if(!n&&t.doors!==0)return 0;a={value:n,now:o},e.set(t,a)}const i=o-a.now;return a.now=o,i>=0&&i<.45?n?a.value=Math.min(1,a.value+i/1.18):a.value=Math.max(0,a.value-i/.98):a.value=n,a.value}function eu(){return new Worker(new URL("cabin.worker-BPeSts8b.js",import.meta.url).href,{type:"module"})}function ax(e,t){const{width:o,height:n,signature:a}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==n||i.getUint32(8,!0)!==a||e.byteLength!==12+2*o*n)throw Error("Lightmap and train geometry differ");const r=new Mo(new Uint8Array(e,12),o,n,ch);return r.minFilter=r.magFilter=Ct,r.generateMipmaps=!1,r.needsUpdate=!0,r}function nx(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function n(){if(!(o||!e)){o=!0;try{const a=await Ce("/carriage-light.bin");if(!a.ok)throw Error("Train lightmap unavailable");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=ax(i,e);await gt(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:n}}function ix(){const e={value:null},t={value:!1};let o,n,a=-1/0;function i(l,f,d,u,c="#e1eff9",h=470){o.font="600 "+u+"px Arial",o.fillStyle=c,o.fillText(l,f,d,h)}function r(l,f,d,u,c){o.fillStyle=c,o.fillRect(l,f,d,u)}function s(l,f,d,u){if(t.value=!!l,!l)return;if(!o){const y=document.createElement("canvas");y.width=512,y.height=768,o=y.getContext("2d");const x=new Do(y);x.anisotropy=4,e.value=x}if(d-a<.25&&(n==null?void 0:n.id)===l.id)return;a=d;const c=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),h=l.mode==="train",m=h?sx(l,f):Dl(l,f),p=[l.id,l.mode,l.line,l.to,c,m,u].join("/");if((n==null?void 0:n.key)===p)return;if(n={key:p,id:l.id},h){r(0,0,512,768,"#edf1ee");const y="#192837",x="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,y,382),r(0,102,512,3,"#a4abb2"),m>=0){const w=Math.min(4,f.stops.length-m);r(55,153,9,83*(w-1),"#864388");for(let b=0;b<w;b++){const M=153+83*b;o.beginPath(),o.arc(59,M,b?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(f.stops[m+b][2],102,M+15,45,y,396)}}else i(l.to||l.line,35,288,54,y,436);r(0,430,512,82,x),i(m>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(c+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const g=l.mode==="tram",v=g?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),u&&i(u,115,40,26,"#ffd991",226),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(c,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let y=0;y<32;y++)r(209+y*9,193,6,26,y*2.5<c?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),m>=0){const y=Math.max(0,m-1),x=Math.min(3,f.stops.length-y);r(35,345,5,(x-1)*60,v);for(let w=0;w<x;w++){const b=w+y===m,M=346+60*w;o.beginPath(),o.arc(37,M,b?13:9,0,2*Math.PI),o.fillStyle=b?v:"#c6d4de",o.fill(),i(f.stops[y+w][2],69,M+11,34,b?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(c,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),u&&i(u,38,590,44,"#ffd991",315),i(l.line,363,597,49,v,114);for(let y=0;y<48;y++)r(37+y*9,711,6,17,y*1.6667<c?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function Dl(e,t){let o=-1,n=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[a,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<n&&(n=s,o=a)}return o}function sx(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,n=o.findIndex(l=>l[2]==="Lentoasema");if(n<1||o[0][2]!==o.at(-1)[2])return Dl(e,t);const a=e.to===o.at(-1)[2];if(!a&&e.to!=="Lentoasema")return Dl(e,t);const i=a?n:0,r=o.slice(i,a?void 0:n+1);return i+Dl(e,{id:e.id,stops:r})}function rx(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let a=0;a<354816;a++){o[4*a+3]=255;const i=e[2*a]*256+e[2*a+1];o[4*a]=Math.round(255*(i>>10)/63),o[4*a+1]=Math.round(255*(i>>5&31)/31),o[4*a+2]=Math.round(255*(i&31)/31)}const n=new Nm(o,88,56,72);return n.format=h0,n.magFilter=n.minFilter=Ct,n.needsUpdate=!0,n}function lx(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function n(){if(!o){o=!0;try{const a=await Ce("/"+e+"-irradiance.bin");if(!a.ok)throw Error("Missing coach light volume");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=rx(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:n}}const cx=`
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
}`,R1={timber:{value:null},hasTimber:{value:!1}};let tu=!1;function fx(){tu||(tu=!0,new fh().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=Zo,e.anisotropy=4,R1.timber.value=e,R1.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const dx=`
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
`;function ux(e,t,o,n){if(e.x!==void 0){const a=(t-e.x)*Math.sin(n)+(o-e.z)*Math.cos(n);Math.abs(a)<4&&(e.angle=(e.angle+a/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function hx(e,t,o,n){const a=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(a>=0&&a<.4)||n>=4)return e.steer=0;if(!a)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=n>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(a*1.6,n)):0;return e.steer+=(s-e.steer)*-Math.expm1(-a*6)}const Pa=new d0(-19,19,19,-19,.1,70),px=new u0({side:ft,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let nl,ou,au;const Pi={deckDepth:{value:null},deckProjection:{value:new xe},shipCenter:{value:new F}};function mx(e,t,o){Pi.shipCenter.value.copy(o.position);const a=o.rotation.y;if(nl&&Math.abs(au-a)<.009)return;if(!nl){const r=Le()?512:1024,s=new Cc(r,r,Tc);s.compareFunction=sh,s.minFilter=s.magFilter=Ct,nl=new go(r,r,{format:$i,depthTexture:s}),ou=new he(t,px),Pi.deckDepth.value=s}au=a,Pa.position.set(...x0).applyAxisAngle(Pa.up,-a).multiplyScalar(23),Pa.position.y+=5,Pa.lookAt(0,5,0),Pa.updateMatrixWorld(),Pi.deckProjection.value.multiplyMatrices(Pa.projectionMatrix,Pa.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(nl),e.render(ou,Pa)}finally{e.setRenderTarget(i)}}function Z3(e,t){const o=t==="tram",n=768,a=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(z,k,P,L,..._){const T=e.createLinearGradient(z,k,P,L);return _.forEach((E,B)=>T.addColorStop(B/(_.length-1),E)),T}const l=(z,k,...P)=>s(0,z,0,z+k,...P),f=(...z)=>s(0,0,n,0,...z);function d(z,k,P,L,_,T,E,B=1){const N=new Path2D;return N.roundRect(z,k,P,L,_),u(N,T,E,B),N}function u(z,k,P,L=1){return k&&(e.fillStyle=k,e.fill(z)),P&&(e.lineWidth=L,e.strokeStyle=P,e.stroke(z)),z}function c(z,k,P,L){return u(new Path2D(z),k,P,L)}function h(z,k,P,L,_,T=700){e.fillStyle=_,e.font=T+" "+L+"px Arial, sans-serif",e.textAlign="center",e.fillText(z,k,P)}function m(z,k){d(z-4,k-4,8,8,4,"#121c27"),d(z-3,k-3,6,6,3,l(k-3,6,"#d1d6d5","#51606b")),d(z-1.6,k-.7,3.2,1.4,.4,"#29323d")}function p(z,k,P,L){e.save(),e.translate(z,k),e.scale(P,P),e.lineWidth=3.1,e.strokeStyle=L;for(let _=0;_<3;_++)e.beginPath(),e.ellipse(0,0,27,11,_*Math.PI/3,0,Math.PI*2),e.stroke();h("HSL",61,-2,25,L,800),h("HRT",61,22,25,L,800),e.restore()}function g(z,k,P,L){d(z-4,k-4,P+8,L+8,6,"#131924","#677381",1.3);const _=d(z,k,P,L,4,l(k,L,"#ca1120","#ff4644","#dc0716","#990912"));i.push(_);for(let T=z+4;T<z+P-2;T+=6)d(T,k+L*.3,3,L*.32,1,"#ffaf84")}function v(z,k,P,L){const _=e.createRadialGradient(z,k,0,z,k,P);_.addColorStop(0,L?"#91111c":"#5f6361"),_.addColorStop(.54,L?"#bd1421":"#9d9685"),_.addColorStop(.66,L?"#ff4834":"#eec483"),_.addColorStop(.82,L?"#ff1322":"#dd822b"),_.addColorStop(1,L?"#710f1e":"#4a2d21");const T=d(z-P,k-P,2*P,2*P,P,_,"#080f17",3);L&&i.push(T);for(let E=0;E<16;E++){const B=E*Math.PI/8;d(z+P*.75*Math.sin(B)-1.9,k+P*.75*Math.cos(B)-1.9,3.8,3.8,2,L?"#ff9b85":"#f2a14e")}}const y="#111922",x=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=f("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=f("#005d48","#007357","#04785a","#007354","#00553f"),M=l(590,75,"#ffe28a","#ffc239","#e9a426"),S=l(838,19,"#485563","#a2b0b9","#505a60");d(0,0,n,a,0,o?b:w),d(0,0,n,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),d(0,41,n,6,0,y),d(0,47,n,134,0,x),d(72,57,624,116,12,"#080d12","#29323a",2),d(78,64,612,102,5,"#060a0d");for(const z of[38,678])g(z,17,52,10);function A(z){d(355,z,58,22,9,"#101a23","#586572",1.7),d(374,z+1,20,20,10,"#070b13","#75818a"),d(379,z+5,9,9,5,"#29465a"),d(380,z+5,4,4,2,"#b6d2e7")}if(o){c("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",x),c("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",M,"#74541f",2);const z=c("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(z),e.save(),e.clip(z);for(const k of[86,171,500,585])d(k,421,91,157,24,"#162837","#25394a",5),d(k+7,435,77,126,17,"#192e42");for(const k of[151,602])d(k,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),d(k-8,207,27,13,4,"#15232b");for(let k=0;k<15;k++)d(67,238+k*19,634,1,0,"#67706c55");e.restore(),A(176),g(286,595,196,10);for(const k of[92,676])d(k-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),d(k-38,670,76,122,36,y,"#6e8685",2),v(k,706,29,!0),v(k,763,21,!1),d(k-28,819,56,12,5,"#a62128","#550c11",2);p(353,714,.98,"#f8f6df"),d(176,761,416,92,11,"#176249","#003f36",3),d(180,765,408,85,9,b,"#4d9881",1.5);for(const k of[200,568])m(k,779),m(k,838),d(k+9,790,25,7,3,"#183730");d(302,782,164,92,15,"#123e35","#0a2c25",3),d(315,790,138,84,12,"#142026"),d(324,801,120,59,9,l(801,59,"#455058","#12191e")),d(348,808,72,48,13,"#080f14","#677277",3),d(360,820,48,22,6,"#55626a","#292f32",3),d(0,856,n,9,0,"#e7b847"),d(0,865,n,31,0,l(865,31,"#263638","#101e21"))}else{d(0,171,n,445,0,x),d(0,606,n,52,0,w),d(0,600,n,7,0,"#232e37");const z=d(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(z),e.save(),e.clip(z);for(const k of[100,221,342,463,584])d(k,390,93,131,18,"#0e1f31","#364354",5),d(k+7,396,80,121,15,"#243a50");for(const k of[180,577])d(k,202,9,180,4,"#465059");for(let k=230;k<470;k+=18)d(83,k,602,1,0,"#7f706355");e.restore(),A(173),g(269,509,230,12),d(106,535,556,58,8,"#080f16","#24313a",2);for(let k=0;k<5;k++){const P=538+k*11;d(114,P,540,6,2,l(P,6,"#5b6870","#26313a","#151f28"))}for(const k of[205,381,558])d(k,536,5,55,1,"#151f27");d(105,620,558,186,8,"#9ca8af","#68747e",2),d(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const k of[129,639])m(k,644),m(k,786),d(k-8,710,16,30,3,"#56616a"),d(k-5,711,10,24,2,"#bec8cd");p(328,683,1.34,"#007fc5"),c("M463 705H492Q508 705 508 689V685",null,"#1488be",6),d(494,661,28,25,8,"#1488be");for(const k of[500,511])d(k,649,5,16,2,"#1488be");for(const k of[62,706])d(k-35,584,70,222,31,"#151c25","#384a53",3),d(k-29,591,58,207,27,"#35111a"),v(k,623,25,!0),v(k,682,22,!1),d(k-21,715,42,18,6,"#b8c5cb","#51565b",2),g(k-22,746,44,37);d(0,809,n,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),d(0,870,n,26,0,l(870,26,"#253341","#111821"));for(const k of[59,709])d(k-34,831,68,16,5,"#b12329","#64141c",2);d(287,742,194,61,7,"#182631"),d(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),d(295,748,18,42,1,"#164f9a"),h("FIN",304,782,9,"#fff");for(const k of[323,339,355,393,409,425])d(k,758,11,22,2,"#5c6872");d(375,768,11,4,1,"#49555f"),d(253,820,262,14,5,S);for(const k of[143,229,539,625])m(k,841)}e.globalCompositeOperation="destination-out";for(const[z,k]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-k/255)+")";for(const P of z)e.fill(P)}e.restore()}const El=[];function Ya(e,t,o){const n={value:null};return El.push(Zs(()=>{n.value=Q3(e,t,o)})),n}function Q3(e,t,o){const n=document.createElement("canvas");n.width=e,n.height=t;const a=n.getContext("2d",Pm?{willReadFrequently:!0}:void 0);o(a);const i=new Do(n);return i.wrapS=Zo,i.anisotropy=4,i}function cr(e,t,...o){const n=e.createLinearGradient(0,0,0,t);o.forEach((a,i)=>n.addColorStop(i/(o.length-1),a)),e.fillStyle=n}const vx=Ya(1024,256,e=>{cr(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),cr(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let n=0;n<2;n++){const a=o+39+n*73;[1,4,8].includes(t*2+n)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(a+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(a+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(a,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(a+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(a+12,161,34,6)}}}),J3={value:Q3(1024,256,e=>{cr(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,n=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,n,64,178-n),e.fillStyle="#3c4657",e.fillRect(o,n,64,7);for(let a=n+13;a<145;a+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+a)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,a,9,12)}})},gx=Ya(2048,128,e=>{cr(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),yx=Ya(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),xx=Ya(768,896,e=>Z3(e,"bus")),wx=Ya(768,896,e=>Z3(e,"tram")),bx=Ya(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<gd.length;t++)e.fillText(gd[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),ep=`
attribute vec4 offsets,grades;
vec2 railPair(vec4 values,float z){
float q=abs(z)/${(Ei/4).toFixed(3)};
vec2 ends=z<0.?values.yx:values.zw;
return q<1.?vec2(0.,ends.x):ends;
}
float railShift(vec2 pair,float z){
float q=abs(z)/${(Ei/4).toFixed(3)};
return mix(pair.x,pair.y,q<1.?q:q-1.);
}
`,Wt=new O({uniforms:{daylight:U,...Vn,...we,...I0,...mi,waveTime:Qe,stern:Ya(768,128,e=>{cr(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:Ya(768,922,a4),busBack:xx,tramBack:wx,digits:bx,interior:vx,skyline:J3,panel:gx,condenser:yx},vertexShader:`
#if defined(ARTICULATED) && defined(USE_INSTANCING)
attribute vec2 hinges;
#endif
#if defined(EMU) && defined(USE_INSTANCING)
 ${ep}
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


float wheelbase=${(Ei/4).toFixed(3)};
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
 ${dx}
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
 ${S1}
#endif
#endif
#if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
#define ROAD_FRONT
uniform sampler2D frontDisplay;
#ifdef CABIN
uniform sampler2D nearbyDisplay;
varying vec3 restHead;
flat varying vec2 identity;
 ${S1}
 ${cx}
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
 ${Se}
 ${yr}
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
 ${xh}
void main(){
vec3 n=normalize(N),v=normalize(V);
vec3 sun=daylight?${w0}:normalize(vec3(-.6,.8,-.4));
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
}`});function Mx(e){const t=document.createElement("canvas");t.width=512,t.height=96,tp(t.getContext("2d"),e);const o=new Do(t);return o.colorSpace=uh,o.anisotropy=4,o}function tp(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function zx(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new Do(e);o.colorSpace=uh;const n=Array.from({length:16},()=>({last:-1}));let a=0;return{texture:o,begin(){a++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=n.findIndex(l=>l.key===r);if(s<0){let l=a;if(n.forEach((f,d)=>{f.last<l&&(l=f.last,s=d)}),s<0)return-1;n[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),tp(t,i),o.needsUpdate=!0}return n[s].last=a,s}}}function op(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function ap(e){for(const t of["offsets","grades"])e.setAttribute(t,new Ot(new Float32Array(4096),4))}function kx(e){const t=new xo(1,1,1,6).rotateX(-Math.PI/2);ap(t);const o=new O({uniforms:{daylight:U},transparent:!0,depthWrite:!1,vertexShader:`
  ${ep}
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
}`}),n=new $e(t,o,1024);return op(e,n),n}function Sx(e,t,o,n,a,i=()=>1){const r=kx(e),s=new Di,l=Wt.clone();l.uniforms=Wt.uniforms,l.defines={PREVIEW:1};const f=Wt.clone();f.uniforms=Wt.uniforms,f.defines={ARTICULATED:1,ROUTE_SIGN:1};const d=Wt.clone();d.uniforms=Wt.uniforms,d.defines={ROUTE_SIGN:1,BUS_BODY:1},d.defaultAttributeValues.doorSlide=[0];const u=Wt.clone();u.uniforms={...Wt.uniforms,trainDisplay:{value:null}},u.defines={EMU:1,ROUTE_SIGN:1};const c=Wt.clone();c.uniforms={...Wt.uniforms,...R1,...Pi},c.defines={DECK:1};const h=new Map,m=new Di,p=ix(),g=zx();Wt.uniforms.nearbyDisplay={value:g.texture};const v=new Map,y=new Map,x=new WeakMap,w=new Set,b=new Map,M=new Map;let S=!0;const A=globalThis.__hslShell??eu();globalThis.__hslShell=null;const z=(I,ce,H)=>I+ce+H;function k({mode:I,parts:ce}){h.has(z(I,!1,!1))||M.set(I,os(ce[0]))}for(const I of A.opening??[])k(I);A.opening=null;let P=!1,L;A.onmessage=({data:I})=>{if(Array.isArray(I)){A.terminate(),L(I),L=void 0;return}const{mode:ce,parts:H,opening:Be}=I;if(Be)return k({mode:ce,parts:H});if(ce==="cars"){a(H.map(os));return}if(ce==="pedestrians"){n(...H.map(os)),performance.mark("hsl-crowd");return}b.set(ce,os(H[0])),b.size===4&&(S=!1)},A.onerror=A.onmessageerror=()=>{A.terminate(),P=!0,L==null||L(null),L=void 0,S=!1},A.postMessage("shells");const _=new Set;function T(I=!1){if(_.has(I))return;_.add(I);const ce=I?["train"]:["bus","tram"];let H=ce.length;const Be=eu();Be.onmessage=({data:{mode:et,parts:se,layout:na}})=>{const je=se.map(os);na&&(je[0].userData.layout=na),v.set(et,je),--H===0&&Be.terminate();const tt=E(et,!0,!0);se[0].boxes&&o4(tt,se[0].boxes),tt.userData.linking=!0,tt.visible=tt.glazing.visible=!1;const pt=t.getRenderTarget(),ot=Gi(t,i());try{ot&&t.setRenderTarget(ot),Promise.all([tt,tt.glazing].map(co=>t.compileAsync(co,N,e))).then(()=>{tt.userData.linking=!1,w.add(et)}).catch(()=>console.warn("Cabin detail unavailable"))}finally{ot&&(t.setRenderTarget(pt),ot.dispose())}},Be.postMessage(ce),Be.onerror=()=>{Be.terminate(),console.warn("Cabin detail unavailable")}}function E(I,ce,H=!1){if(El.length){for(const et of El)et();El.length=0}const Be=z(I,ce,H);if(!h.has(Be)){I==="ferry"&&ce&&fx();const et=H?v.get(I):null,se=new $e(et?et[0]:(ce?b:M).get(I)||Jm(e4(I,ce)),I==="train"?u:I==="tram"?f:I==="bus"?d:I==="ferry"&&ce?c:Wt,1024);if(I==="bus"&&ce&&se.geometry.setAttribute("doorSlide",new Ot(new Float32Array(1024),1).setUsage(Kt)),I==="tram"&&se.geometry.setAttribute("hinges",new Ot(new Float32Array(2048),2)),I==="ferry"&&se.layers.enable(2),I==="train"&&ap(se.geometry),(I==="tram"||I==="bus"||I==="train")&&se.geometry.setAttribute("lineCode",new Ot(new Uint8Array(4096),4)),H&&I!=="train"&&(se.geometry.setAttribute("motion",new Ot(new Float32Array(4096),4).setUsage(Kt)),se.geometry.setAttribute("fleetCode",new Ot(new Uint8Array(4096),4))),H){const na=pt=>{const{vertexShader:ot,fragmentShader:co,uniforms:Et,defines:Nn}=se.material;return new O({vertexShader:ot,fragmentShader:co,uniforms:Et,defines:{...Nn,[pt]:1}})},je=na("GLAZING");je.transparent=!0,je.depthWrite=!1,je.side=ft,je.forceSinglePass=!0;const tt=new $e(et[1],je,1);tt.instanceMatrix=se.instanceMatrix;for(const pt of["lineCode","hinges","offsets","grades","doorSlide"]){const ot=se.geometry.attributes[pt];ot&&tt.geometry.setAttribute(pt,ot)}if(tt.frustumCulled=!1,tt.renderOrder=3,tt.count=0,e.add(tt),se.glazing=tt,I==="train"){se.material=na("CARRIAGE");const pt=nx(se.geometry.userData.layout);se.material.uniforms={...se.material.uniforms,...pt.uniforms,...p.uniforms},se.loadLight=pt.load}else{se.material=na("CABIN");const pt=lx(I);se.material.uniforms={...se.material.uniforms,...pt.uniforms,...p.uniforms},se.loadLight=pt.load}}(I==="bus"||I==="tram")&&(se.scale.x=-1,se.glazing&&(se.glazing.scale.x=-1)),se.userData.mirrorRadius=t4[I],op(e,se),h.set(Be,se)}return h.get(Be)}const B=new dh,N=new d0(-1,1,1,-1,.1,200);B.background=new ut("#0d192b"),t.outputColorSpace===$m&&B.background.convertLinearToSRGB();let J,X,W,de,ht,Bt,yt,Dt;function oa(I){J=I==null?void 0:I.id,X=I==null?void 0:I.line,W=I==null?void 0:I.mode,de=I==null?void 0:I.to,ht=U.value,Bt=!1,yt&&(Dt&&(Dt.material.map=null),yt.dispose(),u.uniforms.trainDisplay.value=null,Wt.uniforms.frontDisplay.value=null,yt=null),B.clear(),I&&I.mode!=="ferry"&&(yt=Mx(I),I.mode==="train"?(Dt||(Dt=new he(new xo(1.39,.269),Bh({map:yt})),Dt.position.set(0,3.535,-Ei/2+1.44),Dt.rotation.set(.59,Math.PI,0)),Dt.material.map=yt,B.add(Dt),u.uniforms.trainDisplay.value=yt):Wt.uniforms.frontDisplay.value=yt)}function Eo(I,ce){if(((I==null?void 0:I.id)!==J||(I==null?void 0:I.line)!==X||(I==null?void 0:I.to)!==de||(I==null?void 0:I.mode)!==W||U.value!==ht)&&oa(I),!I||ce||Bt)return;Bt=!0;const H=I.mode==="bus"||I.mode==="tram",Be=new he(E(I.mode,!0).geometry,l);H&&(Be.scale.x=-1),B.add(Be);const[et,se,na]=as[I.mode],je=et<=34?0:-et/2+10,tt=I.mode==="ferry"?4:1.75;N.position.set(H?29:-29,tt+9,je-22),N.lookAt(0,tt,je);const pt=(et<=34?et:21)*.87+se*.76+1,ot=Math.min(660,t.domElement.width),co=Math.floor(ot*.43),Et=t.getPixelRatio();N.left=-pt/2,N.right=pt/2,N.top=pt*.215,N.bottom=-N.top,N.updateProjectionMatrix(),t.setViewport(0,0,ot/Et,co/Et),S5(t,B,N,ot,co),o.width=ot,o.height=co,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-co,ot,co,0,0,ot,co);const Nn=t.getSize(new $t);t.setViewport(0,0,Nn.x,Nn.y)}const Wn=[0,0,0,0],aa=[0,0,0,0],Sr=[-2,-1,1,2];function Qi(I,ce){I.geometry.attributes.offsets.setXYZW(I.count,...ce),I.geometry.attributes.grades.setXYZW(I.count,...aa)}if(t.extensions.has("KHR_parallel_shader_compile")&&Zs(()=>{if(h.has(z("ferry",!1,!1)))return;const I=E("ferry",!1);I.visible=!1,I.userData.linking=!0,Vc(t,I,N,i(),e).finally(()=>{I.userData.linking=!1})}),Le()&&t.extensions.has("KHR_parallel_shader_compile"))for(const I of["bus","tram","train"])Zs(()=>{const ce=E(I,!1);t.properties.has(ce.material)||t.compileAsync(ce,N,e).then(()=>{var H;t.properties.has(ce.material)&&((H=t.properties.get(ce.material).currentProgram)==null||H.getUniforms())}).catch(()=>{})});const Ji=new WeakMap,K=new dt,qe=new lo,ie=new xe,le=(I,ce,H,Be,et,se,na=!1,je,tt=!1,pt=!1)=>{var rd,ld,cd;le.openBuses.length=0,je&&qe.setFromProjectionMatrix(ie.multiplyMatrices(je.projectionMatrix,je.matrixWorldInverse)),se<105&&M3(),(se<500||H||(je==null?void 0:je.position.y)<130)&&T(),(H==null?void 0:H.mode)==="train"&&T(!0);const ot=(H==null?void 0:H.mode)==="metro";if(o.hidden!==ot&&(o.hidden=ot),Eo(ot?void 0:H,pt),tt)return;g.begin();const co=Qm(I,H,Be,et,se,na),Et=je==null?void 0:je.position,Nn=je?Math.tan(je.fov*Math.PI/360)/Math.tan(Math.PI/8):1,sd=eg(I,ce,H,Be,et,se,Et);r.count=0;let Ar=0;Pi.shipCenter.value.set(0,-100,0);for(const R of h.values())R.count=0;for(const[R,xt]of y)Qe.value-xt.last>15&&y.delete(R);for(const R of I){if(R.mode==="metro"||ce&&R.mode!==ce||se>5800)continue;const xt=as[R.mode][0],$n=R.x-((Et==null?void 0:Et.x)??Be),Rt=R.z-((Et==null?void 0:Et.z)??et),af=$n*$n+Rt*Rt,fd=Math.max(R.mode==="ferry"?8e3:3600,se*2.7);if(af>fd*fd&&R!==H)continue;const dd=R.mode==="train"&&co.includes(R),ud=je&&!dd&&R!==H&&R.mode!=="ferry"&&!sd.includes(R);if(ud&&af>7225&&Ri(qe.planes,R.x,R.z,2,xt*.5+21))continue;const Pr=G(R.x,R.z),Ja=Math.sqrt(af+(((Et==null?void 0:Et.y)??Pr+se)-Pr-2)**2);if(ud&&Ja>85&&(K.center.set(R.x,Pr+2,R.z),K.radius=xt*.5+21,!qe.intersectsSphere(K)))continue;R.mode==="train"&&Ja<145&&!H&&T(!0);const Mm=Math.max(0,Ja-xt*.25)*Nn,zm=w.has(R.mode)&&(R.mode==="bus"||R.mode==="tram"),nf=dd&&w.has("train")?2:I5(Mm,Ji.get(R),zm,R===H);Ji.set(R,nf);const es=nf===2,km=!S||b.has(R.mode)||R===H,Ie=E(R.mode,es||km&&nf>0,es);es&&((rd=Ie.loadLight)==null||rd.call(Ie));const en=-R.angle*Math.PI/180;let tn=Pr,_r=0,Cr=0;const Tr=R.railOffsets??Wn;if(R.mode==="train"){const ts=Math.sin(en),De=Math.cos(en);for(let za=0;za<4;za++){const Lr=Sr[za]*Ei/4;aa[za]=G(R.x+Lr*ts+Tr[za]*De,R.z+Lr*De-Tr[za]*ts)-tn}}else R.mode==="ferry"?{level:tn,slope:_r,bank:Cr}=u3(R,Qe.value):Ja<1050&&({slope:_r,bank:Cr,level:tn}=h3(R,en,as[R.mode][0],G,tn));m.rotation.set(_r,en,Cr,"YXZ"),m.position.set(R.x,tn+.025,R.z),m.updateMatrix(),Ie.material===c&&U.value&&(R===H||!H&&Ja<125&&Pi.shipCenter.value.y===-100)&&mx(t,Ie.geometry,m);const hd=tx(R);if(sd.includes(R)?tg(R,en,tn,_r,Cr,as[R.mode][0],hd):Ja<850&&R.mode!=="ferry"&&r.count<1024&&(s.position.set(R.x,tn+.12,R.z),s.rotation.copy(m.rotation),s.scale.set(12,1,24+as[R.mode][0]),s.updateMatrix(),R.mode==="train"&&(Qi(r,Tr),Ar=r.count+1),r.setMatrixAt(r.count++,s.matrix)),Ie.count<1024){const ts=Ie.geometry.attributes.doorSlide;if(ts){const De=ox(x,R,Qe.value);ts.setX(Ie.count,De),es&&R.mode==="bus"&&De===1&&Ja<42&&le.openBuses.push(R)}if(es&&R.mode!=="train"){let De=y.get(R.id);if(!De){let On=0;for(const Sm of R.id)On=Math.imul(On^Sm.charCodeAt(0),16777619);On=Math.imul(On^On>>>16,2246822507);const pd=R.id.split("-").at(-1);De={number:/^[0-9]{1,4}$/.test(pd)?pd:"",seed:(On>>>0)/4294967296,angle:0},y.set(R.id,De)}vd(Ie.geometry.attributes.fleetCode,Ie.count,De.number),De.last=Qe.value;const za=R.mode==="bus"?hx(De,en,Qe.value,Math.hypot(R.x-De.x,R.z-De.z)):0,Lr=ux(De,R.x,R.z,en);Ie.geometry.attributes.motion.setXYZW(Ie.count,Lr,De.seed,R===H?-1:g.index(R),-za)}if(R.mode==="tram"&&Ie.geometry.attributes.hinges.setXY(Ie.count,-(((ld=R.hinges)==null?void 0:ld[0])||0),-(((cd=R.hinges)==null?void 0:cd[1])||0)),R.mode==="train"&&Qi(Ie,Tr),Ie.geometry.attributes.lineCode&&vd(Ie.geometry.attributes.lineCode,Ie.count,R.line,hd),R===H&&Ie.geometry.attributes.lineCode){const De=Ie.geometry.attributes.lineCode;De.setX(Ie.count,De.getX(Ie.count)+128)}if(Ie.scale.x<0){const De=m.matrix.elements;De[1]*=-1,De[2]*=-1,De[4]*=-1,De[8]*=-1,De[12]*=-1}Ie.setMatrixAt(Ie.count++,m.matrix)}}r.visible=r.count>0||!r.userData.resident,Ar&&(At(r.geometry.attributes.offsets,Ar),At(r.geometry.attributes.grades,Ar)),r.count&&At(r.instanceMatrix,r.count);for(const R of h.values()){const{count:xt,glazing:$n}=R;if(R.visible=xt>0||!R.userData.resident&&!R.userData.linking,$n&&($n.visible=R.visible,$n.count=xt),!xt)continue;const Rt=R.geometry.attributes;Rt.doorSlide&&At(Rt.doorSlide,xt),Rt.motion&&(At(Rt.motion,xt),At(Rt.fleetCode,xt)),Rt.lineCode&&At(Rt.lineCode,xt),Rt.offsets&&(At(Rt.offsets,xt),At(Rt.grades,xt)),Rt.hinges&&At(Rt.hinges,xt),At(R.instanceMatrix,xt)}};return le.mirror=I=>Zm(h,I),le.prepareOpening=()=>{for(const I of["bus","tram","train"])E(I,!1)},le.openingLandmarks=I=>P?null:new Promise(ce=>{L=ce,A.postMessage({landmarks:I})}),le.warmCabins=()=>{T(),T(!0)},le.instruments=p.update,le.ready=I=>w.has(I),le.openBuses=[],le}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o!=null&&o.length&&o.forEach(a=>{const i=np(a);n.appendChild(i)}),n},wr=(e,t={})=>{const n={...Ax,...t};return np(["svg",n,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Rl=new Map,Gx=[["#596175","#947758","#404758","#ffe6b2"],["#939ca0","#555e62","#687173","#c5ced4"]].map(e=>e.map(t=>new ut(t))),Xx=[[0,3.56,.118,7.12,.118,0],[.92,7.12,.78,.135,.36,1],[0,.37,.21,.74,.21,2],[.33,7.09,.66,.086,.086,0],[.92,7.025,.67,.066,.296,3]],Hx=new O({uniforms:{daylight:U},vertexShader:`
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
void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`});function ip(e){const t=new Io,{position:o,normal:n}=t.attributes,a=[],i=[],r=[[],[]];for(let d=0;d<e;d++){const[u,c,h,m,p,g]=Xx[d];for(const v of t.index.array)i.push(v+d*o.count);for(let v=0;v<o.count;v++){a.push(u+o.getX(v)*h,c+o.getY(v)*m,o.getZ(v)*p);const y=Math.fround(.48+.42*n.getY(v)+.19*n.getX(v));for(let x=0;x<2;x++){const w=Gx[x][g];r[x].push(y*Math.fround(w.r),y*Math.fround(w.g),y*Math.fround(w.b))}}}const s=new qn;s.setIndex(i),s.setAttribute("position",new Me(a,3)),s.setAttribute("nightTint",new Me(r[0],3)),s.setAttribute("dayTint",new Me(r[1],3));const l=new Ga(new Float32Array(6e3*5),5);l.setUsage(Kt),s.setAttribute("anchor",new Oe(l,3,0)),s.setAttribute("yaw",new Oe(l,2,3)),s.instanceCount=0;const f=new he(s,Hx);return f.frustumCulled=!1,f.visible=!1,{mesh:f,transforms:l}}const Os=ip(5),Gs=ip(2),Hi=new Te,mc=new Om(Hi,new O({uniforms:{scale:{value:1}},vertexShader:`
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
}`,transparent:!0,blending:p0,depthWrite:!1}));mc.frustumCulled=!1;const vc=new ge(new Float32Array(18e3),3);Hi.setAttribute("position",vc);Hi.setDrawRange(0,0);let nu=!1;function Yx(e){if(!nu){nu=!0;for(const{mesh:t}of[Os,Gs])t.visible=!0,e(t)}}function Kx(e){e.add(Os.mesh,mc,Gs.mesh)}function sp(e,t,o,n){const a=Rl.get(e),i=Math.max(0,Math.abs(Ln-((a==null?void 0:a.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(fr-((a==null?void 0:a.z)??(o+.5)*1216))-608);if(i*i+r*r<=(F1+100)**2&&(Ln=1/0),!n){Rl.delete(e);return}Rl.set(e,{batch:n,x:(t+.5)*1216,z:(o+.5)*1216})}let Ln=1/0,fr=1/0,F1=0,iu=!1,dr=!1;function U1(e){if(e&&(Math.abs(e.x-Ln)>384||Math.abs(e.z-fr)>384)){Vn.lampCorner.value.set(1e6,1e6),dr=!0;return}R5(Ln,fr,vc.array,Hi.drawRange.count),dr=!1}let su=!1;function Zx(e){su||!dr||U.value||!Number.isFinite(Ln)||!Hi.drawRange.count||e.timeRemaining()<6||(U1(),su=!0)}function Qx(e,t,o,n,a,i){const r=!U.value;mc.visible=r,mc.material.uniforms.scale.value=a*11;const s=n<.78?470:o<820?870:1480;if(Math.hypot(e-Ln,t-fr)<85&&s===F1&&iu===U.value){dr&&U1(i);return}iu=U.value,Ln=e,fr=t,F1=s;let l=0;Os.mesh.geometry.instanceCount=Gs.mesh.geometry.instanceCount=0;for(const f of Rl.values()){if(Math.abs(f.x-e)>s+624||Math.abs(f.z-t)>s+624)continue;const d=f.batch,u=f.x-608,c=f.z-608;for(let h=0;h<d.length;h+=3){const m=u+d[h],p=c+d[h+1],g=d[h+2]/100,v=(m-e)**2+(p-t)**2;if(v>s*s||l>=6e3||(l++,!r&&v>660**2))continue;const y=G(m,p),x=Math.cos(g),w=Math.sin(g);if(r&&vc.setXYZ(l-1,m+x*.92,y+6.99,p-w*.92),v>660**2)continue;const b=v<375**2?Os:Gs,M=b.mesh.geometry.instanceCount++*5,S=b.transforms.array;S[M]=m,S[M+1]=y,S[M+2]=p,S[M+3]=x,S[M+4]=w}}Hi.setDrawRange(0,r?l:0),dr=!1,r&&(U1(i),rp(vc,l)),ru(Os),ru(Gs)}function ru({mesh:e,transforms:t}){const o=e.geometry.instanceCount;e.visible=o>0,rp(t,o,5)}function rp(e,t,o=e.itemSize){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*o),e.needsUpdate=!0)}let qo,lu,cu,fu,du;function Jx(e,t,o){if((qo==null?void 0:qo.id)===e.id&&qo.key===t&&qo.to===e.to)return qo;if(lu===o&&Math.hypot(e.x-cu,e.z-fu)<du)return null;let n=1/0,a=1/0;qo=null;for(let i of o){const r=i.line;let s=1/0;for(let f=1;f<r.length;f++){const[d,u]=r[f-1],c=r[f][0]-d,h=r[f][1]-u,m=Math.max(0,Math.min(1,((e.x-d)*c+(e.z-u)*h)/(c*c+h*h||1)));s=Math.min(s,Math.hypot(d+c*m-e.x,u+h*m-e.z))}a=Math.min(a,s);const l=s+(i.to===e.to?0:60);s<100&&l<n&&(n=l,qo={id:e.id,key:t,to:e.to,line:r,stops:i.stops})}return lu=qo?null:o,cu=e.x,fu=e.z,du=a-100,qo}const uu="/route-index.pack";function e6(e,t){let o=e.indexOf(10);if(o<0)throw Error("Missing route header");const n=JSON.parse(new TextDecoder().decode(e.subarray(0,o)));o++;function a(){let s=0,l=0,f;do{if(o>=e.length||l>21)throw Error("Invalid route delta");f=e[o++],s|=(f&127)<<l,l+=7}while(f&128);return s>>>1^-(s&1)}function i(s,l){if(!Number.isInteger(s)||s<0||2*s>e.length-o)throw Error("Invalid route length");const f=new Array(s);let d=0,u=0;for(let c=0;c<s;c++){d+=a(),u+=a();const h=t(d/1e5,u/1e5);l&&h.push(l[c]),f[c]=h}return f}const r=n.map(([s,l,f])=>({to:s,line:i(l),stops:i(f.length,f)}));if(o!==e.length)throw Error("Trailing route data");return r}var nh;const _i=((nh=rt)==null?void 0:nh[uu])&&bh(rt,e=>Ce(e,{priority:"low"}),uu);function t6(){_i==null||_i().catch(()=>{})}const hu=(e,t)=>[e,t];async function o6(e,t=hu){const o="/routes/"+e+".json";if(_i&&!rt[o]&&(await _i(),!rt[o]))return[];const n=await Ce(o);if(!n.ok)throw Error("Route HTTP "+n.status);if(_i)return e6(new Uint8Array(await n.arrayBuffer()),t);const a=await n.json();if(t!==hu)for(const i of a)i.line=i.line.map(([r,s])=>t(r,s)),i.stops=i.stops.map(([r,s,l])=>[...t(r,s),l]);return a}function a6(e,t,o,n,a){var r;let i=((r=e==null?void 0:e.heights)==null?void 0:r[t])||-1/0;if(e!=null&&e.openings){const s=e.openings.get(t);if(s!==void 0&&(i=-1/0,a&&s)){for(let l=0;l<s.length;l+=2)if((o-s[l])**2+(n-s[l+1])**2<.55**2)return 1/0}}return i}const n6=`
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
`;function i6(){const e=[],t=[],o=[];function n(i,r,s,l,f,d,u){for(let c=0;c<3;c++)for(const h of[-1,1]){const m=[0,0,0],p=e.length/3;m[c]=h;for(const[g,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const y=[...m];y[(c+1)%3]=g*h,y[(c+2)%3]=v,e.push(i+y[0]*l/2,r+y[1]*f/2,s+y[2]*d/2),t.push(...m,u)}o.push(p,p+1,p+2,p,p+2,p+3)}}n(0,.02,.624,1,.04,1.31,0),n(0,.161,1.217,.98,.253,.061,1),n(0,.332,1.218,.996,.014,.078,2);for(const i of[-1,1])n(i*.479,.161,.601,.024,.253,1.196,1),n(i*.479,.332,.6,.027,.014,1.2,2),n(i*.479,.31,1.216,.015,.05,.038,2);n(0,.201,.015,.984,.4,.044,3);const a=new qn;return a.setAttribute("position",new Me(e,3)),a.setAttribute("face",new Gm(t,4)),a.setIndex(o),a}let s6;function r6(e){return s6??(s6=new O({uniforms:{grain:e,daylight:U,...we},vertexShader:`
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
    ${Se}
    ${Ae}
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
}`}))}function l6(e,t){let o=1/0,n=1/0,a=1/0,i,r;const s=e.ground.position;function l(f){const d=i6(),u=new Ga(new Float32Array(f*8),8);u.setUsage(Kt),d.setAttribute("anchor",new Oe(u,4,0)),d.setAttribute("span",new Oe(u,4,4)),i?(u.array.set(r.array),i.geometry.dispose(),i.geometry=d):(i=e.decks=new he(d,r6(e.ground.material.uniforms.grain)),i.position.copy(s),i.frustumCulled=!1,i.name="Apartment balconies",e.group.add(i)),r=u}return f=>{const d=f.position.x-s.x,u=f.position.z-s.z,c=f.position.y;if((d-o)**2+(u-a)**2+(c-n)**2<12**2){i&&(i.visible=i.geometry.instanceCount>0);return}o=d,n=c,a=u;let h=0;for(let m=0;m<t.length;m+=8){const p=o-t[m],g=a-t[m+2],v=115**2-p*p-g*g;if(v<0||p*t[m+4]+g*t[m+5]<-13)continue;const y=t[m+3],x=y>>4;for(let w=0;w<x;w++){const b=t[m+1]+w*t[m+7];if((n-b)**2>v)continue;(!r||h===r.array.length)&&l(h?h/4:128);const M=r.array;M[h++]=t[m],M[h++]=b,M[h++]=t[m+2],M[h++]=y&15;for(let S=4;S<8;S++)M[h++]=t[m+S]}}i&&(i.visible=h>0,i.geometry.instanceCount=h/8,h&&(r.clearUpdateRanges(),r.addUpdateRange(0,h),r.needsUpdate=!0))}}const lp=`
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
`;function pu(e){e.fragmentShader=`#define AERIAL_ATLAS
`+e.fragmentShader}const c6=new F;function cp(e,t){return e&&e.distanceToPoint(c6.setFromMatrixPosition(t.matrixWorld))>627}function f6(e,t){var o;for(const n of e)if(cp((o=n.geometry)==null?void 0:o.boundingBox,t))return!0;return!1}function d6(e,t,o,n){var a;e.compact&&!n||e.atlasPending||!e.city.length||!globalThis.requestIdleCallback||!((a=t==null?void 0:t.extensions)!=null&&a.has("KHR_parallel_shader_compile"))||o.position.y<627&&!f6(e.city,o)||(e.atlasPending=!0,dp(e,t,o,e.city[0],!1))}function fp(e,t){const o=t.material.uniforms;return o.daylight.value&&e.matrixWorld.elements[13]>t.userData.high+247&&!o.coachCount.value&&!o.shoreStrength.value}function u6(e,t,o){var a;const n=e.ground;e.compact||e.groundPending||!n||!globalThis.requestIdleCallback||!((a=t==null?void 0:t.extensions)!=null&&a.has("KHR_parallel_shader_compile"))||!fp(o,n)||(e.groundPending=!0,dp(e,t,o,n,!0))}function dp(e,t,o,n,a){let i=!1,r;n.material.addEventListener("dispose",()=>{i=!0,r==null||r.dispose(),r=null}),requestIdleCallback(()=>{if(i||t.getRenderTarget())return;const{defines:s,uniforms:l,vertexShader:f,fragmentShader:d,side:u}=n.material;r=new O({defines:s,uniforms:l,vertexShader:f,fragmentShader:d,side:u}),r.onBeforeCompile=pu;const c=Gi(t,e.quality);try{c&&t.setRenderTarget(c),t.compileAsync(new he(n.geometry,r),o).then(()=>{if(!i)for(const{material:h,geometry:m}of a?[n]:e.city){const p=h.onBeforeCompile,g=a?0:h.uniforms.roofLimit.value+627;h.onBeforeRender=(v,y,x)=>{const b=(a?fp(x,n):x.matrixWorld.elements[13]>g||cp(m==null?void 0:m.boundingBox,x))?pu:p;h.onBeforeCompile!==b&&(h.onBeforeCompile=b,h.needsUpdate=!0)}}}).catch(()=>{r==null||r.dispose(),r=null})}catch(h){r.dispose(),r=null,console.warn("Aerial shader unavailable",h)}finally{c&&(t.setRenderTarget(null),c.dispose())}})}function h6(){let e,t,o,n;const a=new Promise(l=>{e=l}),i=new Promise(l=>{t=l});function r(){e&&(clearTimeout(o),o=setTimeout(s,3e3))}function s(){e&&(clearTimeout(o),t(),e(),e=null)}return{ready:a,imagery:i,release:s,progress:r,downloaded:t,get pending(){return!!e},begin(l){l?r():s()},allow(l){return e?(n===void 0&&(n=l),n===l):!0},focus(l){n!==void 0&&l!==n&&s()}}}function K0(e,t,o=!1){const n=t+1,a=n*n,i=new Float32Array(a*3),r=new Float32Array(a*2),s=new Uint16Array(t*t*6),l=e/t;let f=0;for(let u=0;u<=t;u++)for(let c=0;c<=t;c++){const h=u*n+c;i[3*h]=c*l,i[3*h+2]=u*l,r[2*h]=c/t,r[2*h+1]=1-u/t,!(o||u===t||c===t)&&(s[f++]=h,s[f++]=h+n,s[f++]=h+1,s[f++]=h+n,s[f++]=h+n+1,s[f++]=h+1)}const d=new Te;return d.setAttribute("position",new ge(i,3)),d.setAttribute("uv",new ge(r,2)),d.setIndex(new ge(s,1)),d}const p6={"1165-592":[-2,-3],"1166-592":[1,-3]},up=8;function m6(e){const t=K0(e,up),o=t.attributes.position;for(let n=0;n<o.count;n++)o.setY(n,-2);return t}function v6(e){const t=Math.abs(e)*128,o=1024-t,n=t+o/8,a=e>0?t:o,i=e>0?t:o/8;return{size:n,split:a,edge:i}}function mu(e,t){const o=new Float64Array(t+1);for(let n=0;n<=t;n++){const a=n/t;if(!e)o[n]=a;else{const{split:i,edge:r,size:s}=e,l=a*1024;o[n]=(l<=i?l*r/i:r+(l-i)*(s-r)/(1024-i))/s}}return o}function vu(e,t,o){var l;const n=(l=p6[o])==null?void 0:l.map(v6),a=mu(n==null?void 0:n[0],t),i=mu(n==null?void 0:n[1],t),r=e.attributes.uv;let s=0;for(let f=0;f<=t;f++)for(let d=0;d<=t;d++)r.array[s++]=a[d],r.array[s++]=1-i[f];r.needsUpdate=!0}function g6(){}function gu(e,t,o,n=null){if(!(o!=null&&o.isMesh)||o.children.length||!o.visible||!o.layers.test(t.layers)||e.getRenderTarget()!==n)return;const{geometry:a,frustumCulled:i,onBeforeRender:r,onAfterRender:s}=o,{start:l,count:f}=a.drawRange,d=e.autoClear;try{e.autoClear=!1,o.frustumCulled=!1,o.onBeforeRender=o.onAfterRender=g6,a.setDrawRange(0,0),e.render(o,t)}finally{a.setDrawRange(l,f),o.onBeforeRender=r,o.onAfterRender=s,o.frustumCulled=i,e.autoClear=d}}function y6(e,t,o,n){const a=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&n&&(n[r/8]=i);const l=r*a+s;let f=!0;for(let d=0;f&&d<=8;d++)for(let u=0;u<=8;u++)if(t[l+d*a+u]!==t[l]){f=!1;break}if(f){const d=l+4*a+4;let u=l;for(const c of[a,1,-a,-1])for(let h=0;h<8;h++)e[i++]=d,e[i++]=u,u+=c,e[i++]=u}else for(let d=0;d<8;d++)for(let u=0;u<8;u++){const c=l+d*a+u;e[i++]=c,e[i++]=c+a,e[i++]=c+1,e[i++]=c+a,e[i++]=c+a+1,e[i++]=c+1}}return i}const yu=new xe,Ff=new lo;function x6(e,t,o,n){yu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),Ff.setFromProjectionMatrix(yu.multiply(this.matrixWorld));const{rows:a,offsets:i}=n.userData;let r=0,s=a.length;for(;r<s&&!Ff.intersectsBox(a[r]);)r++;for(;s>r&&!Ff.intersectsBox(a[s-1]);)s--;n.setDrawRange(i[r],i[s]-i[r])}function w6(e,t,o,n){return b6(e,t,o,n,8)}function b6(e,t,o,n,a,i){const r=o/a,s=[],l=new Uint32Array(r+1),f=y6(e.index.array,t,o,l);for(let d=0;d<r;d++){const u=new Yt,c=d*a*(o+1);let h=1/0,m=-1/0;for(let p=c;p<c+(a+1)*(o+1);p++)h=Math.min(h,t[p]),m=Math.max(m,t[p]);u.min.set(0,h,n*d/r),u.max.set(n,m,n*(d+1)/r),s.push(u.expandByScalar(.1))}return l[r]=f,e.userData={rows:s,offsets:l},e.setDrawRange(0,f),x6}const Is=lt+1,hp=[];for(let e=0;e<1024;e++){let t=0,o=0;for(let n=1,a=e;n<32;n*=2,a>>=2){const i=a>>1&1,r=(a^i)&1;if(!r){const s=t;t=i?n-1-o:o,o=i?n-1-s:s}t+=n*i,o+=n*r}t<lt/4&&o<lt/4&&hp.push(4*t+4*o*Is)}function M6(e){const t=e.index.array;let o=0;for(const n of hp)for(let a=0;a<4;a++)for(let i=0;i<4;i++){const r=n+a*Is+i;t[o++]=r,t[o++]=r+Is,t[o++]=r+1,t[o++]=r+Is,t[o++]=r+Is+1,t[o++]=r+1}return e}let il;class z6 extends Te{dispose(){this.setIndex(null),this.deleteAttribute("uv"),super.dispose()}}function k6(e){il??(il=M6(K0(ha,lt,!0)));const t=new z6;return t.setIndex(il.index),t.setAttribute("uv",il.attributes.uv),t.setAttribute("position",e??il.attributes.position.clone()),t}function S6({position:e,normal:t,low:o,high:n,index:a,uv:i}){const r=new ge(e,3),s=a?new Te:k6(r);return a&&(s.setIndex(new ge(a,1)),s.setAttribute("position",r),s.setAttribute("uv",new ge(i,2))),s.setAttribute("normal",new ge(t,3)),s.boundingSphere=new dt(new F(ha/2,(o+n)/2,ha/2),Math.hypot(ha,ha,n-o)/2+.001),s}function*A6(e){const t=new Int16Array(e);let o=0;for(const[n,a]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let h=o;h<r;){const m=t[h],p=t[h+1];if(m<3||p<3)throw Error("Invalid skyline geometry");s+=m*2,l+=p+m*6,h+=4+2*m+t[h+2]+p}const f=new Float32Array(s*3),d=s>65535?new Uint32Array(l):new Uint16Array(l);let u=0,c=0;for(;o<r;){const h=t[o++],m=t[o++],p=t[o++],g=t[o++]*.25,v=u/3,y=o+2*h;let x=0,w=0;for(let b=0;b<h;b++){const M=u/3,S=t[o++]*.25,A=t[o++]*.25;f[u++]=S,f[u++]=g,f[u++]=A,f[u++]=S,f[u++]=-3,f[u++]=A;const z=b+1===(x<p?t[y+x]:h),k=z?v+w*2:M+2;d[c++]=M+1,d[c++]=M,d[c++]=k,d[c++]=k,d[c++]=k+1,d[c++]=M+1,z&&(w=b+1,x++)}o+=p;for(let b=0;b<m;b+=3)d[c++]=v+t[o]*2,d[c++]=v+t[o+2]*2,d[c++]=v+t[o+1]*2,o+=3}yield{x:n,z:a,positions:f,indices:d}}}const P6=new O({uniforms:{daylight:U},vertexShader:`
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
    ${Ae}
void main(){
if(altitude<.06)discard;
vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
}`});function _6(e,t,o){if(!o.some(a=>a>.06))return;const n=new he(t.geometry,P6);return n.intersectsFrustum=t.intersectsFrustum,n.onBeforeRender=t.onBeforeRender,n.onAfterRender=t.onAfterRender,n.position.copy(t.position),n.layers.set(2),e.add(n),n}const C6=new xo(2,2),T6=new O({uniforms:{daylight:U},vertexShader:`
uniform bool daylight;
varying vec2 crown;
varying vec3 leaf;
    ${Ae}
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
}`});function L6(e,t){const o=new $e(C6,T6,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new dt(new F(0,40,0),880),e.add(o),o}const I6=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],gc=304,D6=new Set(I6),fn=Array.from({length:4},()=>({source:{value:null},area:new Vt(1e6,1e6,0,0)})),E6=Object.fromEntries(fn.map((e,t)=>["roofPage"+t,e.source])),R6={...E6,roofClock:Qe,roofArea:{value:fn.map(e=>e.area)}},F6=`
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
}`,hs=new F;function U6(e,t,o,n){const a=e.position;if(t>740||a.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(hs.set(s/6.2,r/4.15,0).unproject(e).sub(a).normalize(),hs.y>=-.025)continue;const l=(Math.min(a.y*.62,23)-a.y)/hs.y;if(l>625)continue;const f=Math.floor((a.x+hs.x*l)/gc)+"_"+Math.floor((a.z+hs.z*l)/gc);D6.has(f)&&i.set(f,(i.get(f)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(n.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function pp(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const mp=new Map,an=new Map;async function q6(e,t,o){const n=e.controller=new AbortController;e.key=t;let a;try{let i=an.get(t);if(!i){const f=await Ce("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([n.signal,AbortSignal.timeout(14e3)])});if(!f.ok)throw Error(f.status);if(i=await f.blob(),n.signal.aborted)return}if(a=await wa(i,{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),n.signal.aborted)return;for(an.delete(t),i.size<=8e5&&an.set(t,i);an.size>(o?3:4);)an.delete(an.keys().next().value);if(await gt(),n.signal.aborted)return;const r=new ro(a);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*gc,l*gc,performance.now()*.001,0),e.source.value=r,e.controller=null,a=null}catch(i){n.signal.aborted||(an.delete(t),mp.set(t,performance.now()+3e4),pp(e),console.warn("Roof survey unavailable",t,i))}finally{a==null||a.close()}}function j6(e,t){const o=Le();if(t>740&&Uc())return;const n=U6(e,t,o,new Set(fn.map(s=>s.key))),a=performance.now();for(const s of fn)s.key&&(n.includes(s.key)?s.area.w=0:s.controller||!n.length||s.area.w&&s.area.w+.26<a*.001?pp(s):s.area.w||(s.area.w=a*.001));if(fn.some(s=>s.controller))return;const i=fn.find(s=>!s.key),r=n.find(s=>!fn.some(l=>l.key===s)&&!(mp.get(s)>a));if(i&&r)return q6(i,r,o)}function V6(e,t,o,n,a){function i(d,u,c,h,m,p,g){const v=d-h/2,y=d+h/2,x=u-m/2,w=u+m/2,b=c-p/2,M=c+p/2;for(const S of[v,y])t([S,x,b],[S,x,M],[S,w,M],[S,w,b],g);for(const S of[x,w])t([v,S,b],[y,S,b],[y,S,M],[v,S,M],g);for(const S of[b,M])o(v,y,x,w,S,g)}o(0,e,1.43,8.15,.095,3);for(let d=0;d<60;d++)i((d+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const d of[2.41,4.92,5.23,7.77])i(e*.5,d,.16,e,.095,.096,1);for(let d=0;d<12;d++){const u=3.12+d*6.82;for(const c of[-1,1])i(u+c*.31,4.85,.539,.442,6.56,.74,4);i(u,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[d,u]of[[7.5,14.4],[67.6,26.8]])i(d,5.24,1.19,u,.22,2.03,4),i(d,5.09,1.2,u-.05,.08,2,6),i(d,5.22,2.23,u,.139,.068,1);for(const[d,u,c,h]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((c+h)/2,d+1.01,u,h-c,.059,.063,1),i((c+h)/2,d+.14,u,h-c,.046,.048,1);for(let m=c;m<h;m+=1.46)i(m,d+.52,u,.033,1.04,.045,1)}const r=1.96,s=33.57,l=-4.15,f=27.8;i(f,s-.084,l-.16,11.86,.098,.128,1),i(f,s+.77,l-.22,11.86,.075,.075,1);for(const[d,u]of[..."PALACE"].entries()){const c=B6[u],h=c.flat(),m=f+(2.5-d)*2.02+.76;i(m-.72,s+.44,l-.22,.075,1.15,.075,1);const p=([v,y],x)=>[m-r*v,s+r*y,x],g=W6[u];for(const v of[l,l-.155]){const y=n(...p(h[0],v),5);for(const x of h.slice(1))n(...p(x,v),5);for(const x of g)a.push(y+x)}for(const v of c)v.forEach((y,x)=>{const w=v[(x+1)%v.length];t(p(y,l),p(w,l),p(w,l-.155),p(y,l-.155),5)})}}const B6={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},W6={P:[0,10,11,0,1,2,2,3,4,2,4,5,5,6,7,5,7,8,9,0,11,9,11,12,10,0,2,8,9,12,8,12,13,15,10,2,15,2,5,5,8,13,5,13,14,5,14,15],A:[0,8,9,8,0,1,8,1,2,8,2,3,3,4,5,3,5,6,6,7,0,6,0,9,6,9,10,10,8,3,10,3,6],L:[4,5,0,0,1,2,0,2,3,0,3,4],C:[16,17,0,0,1,2,0,2,3,8,9,10,8,10,11,8,11,12,12,13,14,14,15,16,16,0,3,16,3,4,7,8,12,7,12,14,14,16,4,14,4,5,14,5,6,14,6,7],E:[0,1,2,0,2,3,0,3,4,4,5,6,4,6,7,8,9,10,8,10,11,8,11,0,0,4,7,0,7,8]},xu=73,wu=962.57,N6=1044.04;function $6(){const e=[],t=[],o=[];function n(c,h,m,p){const g=wu+c;return e.push(743.07+(g-1004.25)*.06035+m,h,g-m*.06035),t.push(c,h,m,p),e.length/3-1}function a(c,h,m,p,g){const v=e.length/3;for(const y of[c,h,m,p])n(...y,g);o.push(v,v+1,v+2,v,v+2,v+3)}const i=N6-wu,r=i/xu;function s(c,h,m,p,g,v){a([c,m,g],[c,p,g],[h,p,g],[h,m,g],v)}function l(c,h,m){a([0,c,.09],[i,c,.09],[i,c,h],[0,c,h],m)}for(let c=0;c<6;c++){const h=9.74+c*2.965,m=h-.89,p=h+.89;s(0,i,m,p,.09,0);for(let g=0;g<=xu;g++){const v=g*r;s(v-.041,v+.041,m,p,.162,1);for(const y of[v-.041,v+.041])a([y,m,.09],[y,p,.09],[y,p,.162],[y,m,.162],1)}for(const g of[m,p])l(g,.27,2),s(0,i,g-.034,g+.034,.273,1);s(0,i,p,c===5?26.59:m+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const c of[0,i])a([c,8.15,.04],[c,26.59,.04],[c,26.59,.27],[c,8.15,.27],2);V6(i,a,s,n,o);const f=new Te;f.setIndex(o),f.setAttribute("position",new Me(e,3)),f.setAttribute("panel",new Me(t,4)),f.computeBoundingBox();const d=new O({uniforms:{daylight:U,...jn,...zi,...we,waveTime:Qe},side:ft,vertexShader:`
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
   ${Ae}
   ${Se}
   ${qc}
   ${gr}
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
}`}),u=new he(f,d);return u.name="Palace · Eteläranta 10",u.layers.enable(1),u}const O6=`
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
`;function G6(){const e=[],t=[],o=[],n=[];let a=893;const i=()=>(a=a*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const f=(l+i())/16,d=(s+i())/16,u=.061+.055*i(),c=i()*6.283;for(let h=0;h<2;h++){const m=u*(1-h*.114),p=c+h*1.57,g=.106+.051*i(),v=.79+.36*i(),y=e.length/3,x=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((x+.5+.48*w)*.25,b),e.push(f,w,d),n.push(m,p,g,v);o.push(y,y+1,y+2,y+2,y+1,y+3)}}const r=new Te;return r.setAttribute("position",new Me(e,3)),r.setAttribute("blade",new Me(n,4)),r.setAttribute("uv",new Me(t,2)),r.setIndex(o),r}let bu,Mu;function X6(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const n=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*n(),l=n()*2-1,f=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),d=5+51*n(),u=1+n()*2;t.fillStyle="rgb("+Math.round(98+n()*157)+",0,0)",t.beginPath(),t.moveTo(s-u,96),t.quadraticCurveTo(s-u+l*8,d+18,f,d),t.quadraticCurveTo(s+u+l*8,d+18,s+u,96),t.fill()}const a=new Do(e);return a.premultiplyAlpha=!0,a}function q1(e,t){const{ground:o,grid:n}=e,i=e.compact?6:10,r=i+6;Mu??(Mu=X6());const s=new O({uniforms:{daylight:U,waveTime:Qe,turf:{value:Mu},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:ft,alphaToCoverage:!0,vertexShader:`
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
  `});bu??(bu=G6());const l=new $e(bu,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let f,d;const u=(h,m)=>n4(n,h,m),c=new xe;return h=>{const m=h.position.x-l.position.x,p=h.position.z-l.position.z;if(m<-i||m>ha+i||p<-i||p>ha+i||Math.abs(h.position.y-u(m,p))>i+3){l.visible=!1;return}const g=Math.floor(m/2),v=Math.floor(p/2);if(g!==f||v!==d){f=g,d=v;let y=0;for(let x=g-r/2;x<g+r/2;x++)for(let w=v-r/2;w<v+r/2;w++){if(x<0||w<0||x>=608||w>=608||(x-g)**2+(w-v)**2>(i/2+2)**2)continue;const b=x*2,M=w*2,S=Math.floor((b+1)*768/ha)+768*Math.floor((M+1)*768/ha);t[S>>3]&1<<(S&7)&&(c.elements[0]=u(b,M),c.elements[1]=u(b+2,M),c.elements[2]=u(b,M+2),c.elements[3]=u(b+2,M+2),c.elements[4]=(x*71+w*937)%1021/1021,c.elements[5]=(x*581+w*43)%1031/1031,c.setPosition(b,0,M),l.setMatrixAt(y++,c))}l.count=y,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}let Fl=0;const j1=new Map,V1=new Map,mn=32,ii=1216/mn,zu=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function B1(e,t,o){return[ku(e,t,6),ku(e,o,9)]}function vp(e,t,o,n){Fl++;const a=e.y*65536+e.x,[i,r]=n??B1(e,t,o);i?j1.set(a,i):j1.delete(a),r?V1.set(a,r):V1.delete(a)}function ku({x:e,y:t},o,n){if(!(o!=null&&o.length))return;const a=new Array(ii*ii),i=new Map,r=e*1216,s=t*1216;function l(d){var p;const u=Math.max(0,Math.floor((Math.min(d.a,d.u)-r-n)/mn)),c=Math.min(ii-1,Math.floor((Math.max(d.a,d.u)-r+n)/mn)),h=Math.max(0,Math.floor((Math.min(d.b,d.v)-s-n)/mn)),m=Math.min(ii-1,Math.floor((Math.max(d.b,d.v)-s+n)/mn));for(let g=h;g<=m;g++)for(let v=u;v<=c;v++)(a[p=g*ii+v]??(a[p]=[])).push(d)}function f(d,u,c,h){const m=zu(d,u);i.has(m)||i.set(m,[]);const p=Math.hypot(c-d,h-u);if(p<.1)return;const g={a:d,b:u,u:c,v:h,length:p,dx:(c-d)/p,dz:(h-u)/p};return i.get(m).push(g),g}for(let d=0;d<o.length;d+=4){const u=o[d]+1216*e,c=o[d+1]+1216*t,h=o[d+2]+1216*e,m=o[d+3]+1216*t,p=f(u,c,h,m);p&&(p.reverse=f(h,m,u,c),p.reverse.reverse=p,l(p))}for(const d of i.values())for(const u of d){let c=.59;for(const h of i.get(zu(u.u,u.v))||[]){const m=u.dx*h.dx+u.dz*h.dz;m>c&&(c=m,u.next=h)}}return{cells:a,left:r,top:s}}const W1=Array.from({length:4},()=>new Float64Array(2));function Su(e,t,o){for(let n=0;n<24&&t>e.length&&e.next;n++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const Uf=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),Au=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function sl(e,t,o,n){return o+t>=0?Su(e,t+o,W1[n]):Su(e.reverse,e.length-t-o,W1[n])}function H6(e,t,o,n,a){const i=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!i)return;const r=i.cells[Math.floor((t.x-i.left)/mn)+ii*Math.floor((t.z-i.top)/mn)];if(!r)return;const s=t.angle*Math.PI/180,l=Math.sin(s),f=-Math.cos(s);let d=1/0,u,c;for(const w of r){const b=w.dx*l+w.dz*f;if(Math.abs(b)<.64)continue;const M=Math.min(w.length,Math.max(0,(t.x-w.a)*w.dx+(t.z-w.b)*w.dz)),S=w.a+M*w.dx,A=w.b+M*w.dz,z=(t.x-S)**2+(t.z-A)**2;if(z>(n?81:36))continue;const k=o?Math.min(n?26:5,Math.abs((S-o.x)*w.dz-(A-o.z)*w.dx)*(n?6:1.6)):0,P=z+12*(1-Math.abs(b))+k;P>=d||(d=P,u=b>0?w:w.reverse,c=b>0?M:w.length-M)}if(!u&&n&&Number.isFinite(t.speed)&&t.speed>=0&&t.speed<.6){let w;for(const b of r){const M=Math.min(b.length,Math.max(0,(t.x-b.a)*b.dx+(t.z-b.b)*b.dz)),S=b.a+M*b.dx,A=b.b+M*b.dz,z=(t.x-S)**2+(t.z-A)**2;if(z>81)continue;if(w&&Math.abs(b.dx*w.dx+b.dz*w.dz)<.98)return;w??(w=b);const k=z+(o?Math.min(26,Math.abs((S-o.x)*b.dz-(A-o.z)*b.dx)*6):0);if(k>=d)continue;d=k;const P=o==null?void 0:o.angle,L=Number.isFinite(P)?b.dx*Math.sin(P*Math.PI/180)-b.dz*Math.cos(P*Math.PI/180):b.dx*l+b.dz*f;u=L>=0?b:b.reverse,c=L>=0?M:b.length-M}}if(!u)return;const h=n?Ei/2:14,m=n?h/2:h/3,p=sl(u,c,h,0),g=sl(u,c,m,1),v=sl(u,c,-m,2),y=sl(u,c,-h,3),x=Uf(g,v);if(n){t.x=u.a+c*u.dx,t.z=u.b+c*u.dz;const w=Math.cos(x),b=Math.sin(x),M=(a==null?void 0:a.bends)??[0,0,0,0];for(let S=0;S<4;S++){const A=W1[S];M[S]=(A[0]-t.x)*w-(A[1]-t.z)*b}t.railOffsets=M}else{t.x=(g[0]+v[0])*.5,t.z=(g[1]+v[1])*.5;const w=(a==null?void 0:a.bends)??[0,0];w[0]=Au(Uf(p,g),x),w[1]=Au(Uf(v,y),x),t.hinges=w}return t.angle=(360-x*180/Math.PI)%360,a?(a.x=t.x,a.z=t.z,a):{x:t.x,z:t.z}}function Y6(e,t,o,n){const a=e.mode==="train",i=o>=e.lastTime&&o-e.lastTime<(a?5:4),r=e.railBuffer??(e.railBuffer={x:-0,z:-0,angle:-0,bends:a?[-0,-0,-0,-0]:[-0,-0],rawX:-0,rawZ:-0,rawAngle:-0,rawSpeed:-0,stable:!1,revision:Fl,platforms:n});if(e.lastTime=o,i&&r.stable&&r.revision===Fl&&r.platforms===n&&t.speed===r.rawSpeed&&t.x===r.rawX&&t.z===r.rawZ&&t.angle===r.rawAngle){t.x=r.x,t.z=r.z,t.angle=r.angle,a?t.railOffsets=e.track?void 0:r.bends:t.hinges=r.bends;return}const s=r.x,l=r.z,f=e.track,d=i&&e.rail;r.rawX=t.x,r.rawZ=t.z,r.rawAngle=t.angle,r.rawSpeed=t.speed,r.revision=Fl,r.platforms=n,a?(t.railOffsets=void 0,e.track=i4(t,n,i?e.track:void 0),e.track&&(r.x=t.x,r.z=t.z,e.rail=r)):t.hinges=void 0,e.track||(e.rail=H6(a?V1:j1,t,d,a,r)),r.angle=t.angle,r.stable=!!(d&&e.rail&&f===e.track&&s===r.x&&l===r.z)}function K6(e){const t=[],r=u=>459.96-(u-110)*.0476;function s(u,c,h,m,p,g,v,y=0){const x=new Ni().setFromEuler(new Un(0,.0475,y,"YXZ"));t.push([new xe().compose(new F(u,c,h),x,new F(m,p,g)),new ut(v).convertLinearToSRGB()])}const l=82.5/40;for(let u=0;u<=40;u++){const c=110.35+u*l;if(s(c,34.71,r(c)+.99,.088,1.93,.11,11318711),u===40)break;const h=c+l/2;for(const m of[-1,1])s(h,35.04,r(h)+.99,Math.hypot(l,1.18),.063,.075,11318711,m*Math.atan2(1.18,l));s(c,34.18,r(c)+1.48,.11,.14,1.27,6186345)}for(const u of[34.45,35.65])s(151.6,u,r(151.6)+.99,82.64,.092,.125,11318711);for(const u of[133,169.5]){const c=u===133?43.9:28.6;s(u,34.73,r(u)+8,c,.15,.86,6186345);for(const h of[7.6,8.4]){s(u,35.46,r(u)+h,c,.04,.045,3356995);for(let m=-c/2;m<c/2;m+=2.5)s(u+m,34.8,r(u+m)+h,.044,1.42,.043,6186345)}}for(const[u,c,h,m,p]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(u,34.84,c,h+.35,1.11,m+.34,3356995),s(u,35.67,c,h,.92,m,11318711),s(u,36.16,c,h+.09,.07,m+.09,p?3356995:14277071);for(const g of[-1,1]){for(let v=0;v<6;v++)s(u+g*h*.5,35.41+.09*v,c,.046,.048,m-.16,6186345);s(u,36.22,c+g*(m*.5-.08),h,.055,.067,6186345)}if(p){for(let g=0;g<20;g++){const v=(g+.5)*Math.PI/10,y=.82*Math.cos(v),x=.82*Math.sin(v);s(u+y,36.26,c+x,.082,.14,.08,11318711)}for(let g=-6;g<=6;g++)s(u,36.22,c+g*.12,2*Math.sqrt(.62-(g*.12)**2),.034,.058,6186345)}else s(u,36.21,c,h,.052,.044,6186345)}const f=new Io;f.setAttribute("part",new m0(new Uint8Array(f.attributes.position.count).fill(6),1));const d=new $e(f,e,t.length);return t.forEach(([u,c],h)=>{d.setMatrixAt(h,u),d.setColorAt(h,c)}),d.layers.enable(1),d.computeBoundingSphere(),d}function nn(e,t,o,n,a){const i=new Io(t,n-o,a).translate(0,(n+o)/2,0);return i.setAttribute("part",new m0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const gp=[Rs([nn(0,1.42,-.07,.06,.92),nn(1,1.32,.06,.21,.82)]),Rs([nn(0,2.1,-.08,.14,1.28),nn(2,1.96,.14,1.02,1.16),nn(3,2,1.02,1.09,1.19)]),Rs([nn(4,.64,-.42,.84,.56),nn(5,.78,.84,.94,.72)])],yp={uniforms:{daylight:U,...we},vertexShader:`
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
   ${Ae}
   ${Se}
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
}`},Z6=new O(yp),Q6=new O(yp);function J6(){return K6(Q6)}function e8(e,t){const o=new $e(gp[t],Z6,e.length),n=new xe;for(let s=0;s<e.length;s++){const[l,f,d,u,c,h,,m]=e[s],p=Math.cos(u)*m,g=Math.sin(u)*m,v=t===2?0:c*p+h*g,y=t===2?0:h*p-c*g;n.set(p,0,-g,l,v,m,y,f,g,0,p,d,0,0,0,1),o.setMatrixAt(s,n)}o.layers.enable(1),o.computeBoundingSphere();const{center:a,radius:i}=o.boundingSphere,r=new Dc;return r.position.copy(a),o.position.copy(a).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new bo,i+780,.03),r}async function t8(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const n=await Ce("/roofs/"+e.key+".json",{signal:t.signal});if(!n.ok)throw Error(n.status);const a=await n.json();if(t.signal.aborted)return;for(let i=0;i<gp.length;i++){const r=a.filter(([l,,f,,,,d])=>d===i&&!(e.copper&&l>175&&l<180&&f>457&&f<463));if(!r.length)continue;const s=e8(r,i);e.group.add(s),o.groups.push(s)}Xa()}catch(n){t.signal.aborted||console.warn("Roof details unavailable",n)}}function o8(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,Xa()}}const xp=new $t,a8=new O({uniforms:{daylight:U,viewport:{value:xp}},transparent:!0,depthWrite:!1,side:ft,forceSinglePass:!0,vertexShader:`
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
}`});function n8(e,t){if(!(t!=null&&t.length))return;const o=new qn;o.setAttribute("position",new Me([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const n=new Ga(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new Oe(n,3,0)),o.setAttribute("endPoint",new Oe(n,3,3)),o.setAttribute("gauge",new Oe(n,2,6)),o.boundingSphere=new dt(new F(608,55,608),870);const a=new he(o,a8);a.position.set(e.x*1216,0,e.y*1216),a.onBeforeRender=i=>i.getDrawingBufferSize(xp),a.visible=!1,e.group.add(a),e.wires=a}function i8(e,t){const o=[],n=[];function a(f,d,u,c,h){for(const m of[f,d,u,f,u,c])o.push(...m),n.push(h)}function i(f,d,u,c,h){const m=(g,v,y)=>[f+g*h+y*c,d+v,u-g*c+y*h];function p(g,v,y,x,w,b,M,S=0){const A=N=>m(g+(N&1?x:-x)*.5,v+(N&2?w:-w)*.5+(N&4?S:-S)*.5,y+(N&4?b:-b)*.5),z=A(0),k=A(1),P=A(2),L=A(3),_=A(4),T=A(5),E=A(6),B=A(7);a(z,P,L,k,M),a(_,T,B,E,M),a(P,E,B,L,M),a(z,k,T,_,M),a(z,_,E,P,M),a(k,L,B,T,M)}return{pt:m,box:p}}for(const{ux:f,uz:d,stop:u}of e){if(!u)continue;const{x:c,z:h,tail:m}=u,p=t(c,h),{box:g,pt:v}=i(c,p,h,f,d);for(const y of[-1,1]){const x=y*.762;for(let w=-12;w<m;w+=4){const b=Math.min(w+4,m),M=k=>{const[P,,L]=v(x,0,k);return t(P,L)-p},S=M(w),A=M(b),z=(S+A)/2;g(x,z+.017,(w+b)/2,.083,.15,b-w,1,A-S),g(x,z+.102,(w+b)/2,.073,.035,b-w,2,A-S)}g(x,.18,2.25,.25,.19,4.14,3),g(x,.33,2.25,.165,.22,4.08,4),g(x,.85,.58,.21,1.08,.29,4),g(x,1.35,1.14,.2,.17,1.43,4),g(x,.874,2.57,.196,.24,2.26,4,-.92),g(x,.86,1.63,.153,.18,1.71,4,.86),g(x,.5,3.8,.26,.23,.49,4);for(const w of[.47,1.15,2.4,3.45,4.04])g(x,.229,w,.34,.23,.149,3),g(x+y*.176,.25,w,.034,.074,.079,2);g(x,1.105,.255,.47,.48,.29,1),g(x,1.105,.114,.52,.52,.15,3),g(x,1.1,.022,.49,.49,.044,0)}for(const y of[.55,1.67,3.84])g(0,y>2?.48:1.32,y,1.53,.174,.159,4);g(0,1.082,.524,2.3,.345,.216,4),g(0,1.107,.388,.79,.292,.061,3),g(0,1.107,.348,.68,.193,.038,5);for(const y of[-1,1])g(y*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,j4-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let f=0;f<5;f++){const d=f===0?.032:-12.54-(f-1)*15.96;s(d,10.15,18.54,.8,.68,37.05,7);for(const u of[1.05,13.54,26.03,36.4])s(d,6.95,u,.56,6.99,.64,7),s(d,4.86,u,.62,1.25,.7,3),s(d,5.46,u,.625,.102,.706,4),s(d,9.71,u,.87,.49,.94,7)}for(let f=0;f<8;f++){const d=-4.63-f*8;for(let u=0;u<6;u++){const c=3.12+u*6.04;s(d,10.28,c,.37,.28,3.66,3),s(d,10.108,c,.28,.09,3.55,10)}}for(let f=0;f<6;f++)s(-32,9.85,1.14+6.04*f,64,.31,.22,3);const l=new Te;return l.setAttribute("position",new Me(o,3)),l.setAttribute("finish",new m0(n,1)),l}function s8(e,t,o=i8(e,G)){const n=new O({uniforms:{daylight:U,grain:t,...we},side:ft,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
uniform bool daylight;
uniform sampler2D grain;
flat varying float kind;
varying vec3 p;
    ${Ae}
    ${Se}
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
}`}),a=new he(o,n);return a.name="Central station track ends",a.layers.enable(1),a}let ps;const wp={value:null},bp={value:!1};let Pu=!1;function r8(e,t,o){N0(),!(Pu||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(Pu=!0,ba("/ravintola.jpg",!0,n=>{wp.value=n,bp.value=!0}))}function l8(){if(ps)return ps;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return ps=new Do(e),ps.anisotropy=4,ps}function qf({index:e,attributes:t,center:o,radius:n}){const a=new Te;for(const[i,{array:r,itemSize:s}]of Object.entries(t))a.setAttribute(i,new ge(r,s));return e&&a.setIndex(new ge(e,1)),a.boundingSphere=new dt(new F().fromArray(o),n),a}function N1(e,t,o,n){e.concourse=o.map((i,r)=>{const s=r===1,l=qf(i),f=new O({uniforms:{daylight:U,...we,hands:yy,minerals:R3,...jn,granitePhoto:wp,graniteReady:bp,signs:{value:l8()},finishes:{value:i.palette}},transparent:s,depthWrite:!s,vertexShader:`
uniform vec4 finishes[64];
attribute float surfaceId;
varying vec2 plate;varying vec4 tint;varying vec3 N,P;
void main(){vec4 pigment=finishes[int(surfaceId)];plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${Ae}
 ${gr}
${Se}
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
gl_FragColor=vec4(airlight(eye,c),${s?".43":"1."});}`}),d=new he(l,f);return r===2&&(e.entrance=d),s||(d.layers.enable(1),Oi(d,i.boxes,r===2?r8:N0,!0)),e.group.add(d),d});const a=s8(t,e.ground.material.uniforms.grain,qf(n.ends));e.trackEnds=a,e.group.add(a),e.concourse.push(a),$g(e,G,n.entries.map(i=>i.map(qf)))}const c8=`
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
#endif`;function f8(){const e=[],t=[];function o(r,s,l,f,d){for(const u of[r,s,l,r,l,f])e.push(...u),t.push(d)}const n=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);n.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}n.push([2.45,1.58,1,0]);for(let r=1;r<n.length;r++){const s=(d,u,c)=>{const[h,m,p,g]=n[d];return[h+p*u,m+g*u,c]},l=r-1,f=r;o(s(l,0,6.8),s(f,0,6.8),s(f,0,19.18),s(l,0,19.18),0);for(const[d,u]of[[6.8,-1],[19.18,1]]){const c=d+u*.27;o(s(l,0,d),s(f,0,d),s(f,0,c),s(l,0,c),1),o(s(l,0,c),s(f,0,c),s(f,.47,c),s(l,.47,c),r%2===0?2:1),o(s(l,.47,c),s(f,.47,c),s(f,.47,d-u*.08),s(l,.47,d-u*.08),1)}}const a=new Te;a.setAttribute("position",new Me(e,3)),a.setAttribute("tone",new Me(t,1));const i=new he(a,new O({uniforms:{daylight:U,...we},side:ft,vertexShader:`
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
    ${Se}
    ${Ae}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return i.position.set(Yl[0],0,Yl[1]),i.rotation.y=-v0,i.layers.enable(1),i.layers.enable(2),i}const _u=[2622.58,2941.96],d8=Math.atan2(.475,.88),u8=`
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
#endif`;function h8(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function p8(){const e=[];function a(d,u,c,h,m,p=0){const g=d.index?d.toNonIndexed():d;g.translate(u,c,h);const v=g.attributes.position.count,y=new Float32Array(v*4),x=new ut(m).convertLinearToSRGB();for(let w=0;w<v;w++)y.set([x.r,x.g,x.b,p],4*w);g.setAttribute("finish",new ge(y,4)),e.push(g)}function i(d,u,c,h,m,p=0,g=32){a(new Ii(u,d,h-c,g),0,(h+c)/2,0,m,p)}for(const[d,u,c,h]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])a(new Io(u,c,u-.08),-.04,d,.1,h);for(let d=0;d<4;d++){const u=d*Math.PI/2,c=(m,p)=>[Math.sin(u)*m-.04,p,Math.cos(u)*m+.1],h=new md(1.33,.11,6,40).rotateY(u);a(h,...c(6.095,39.85),13945534);for(const m of[0,Math.PI/2])a(new Io(2.36,.071,.056).rotateZ(m).rotateY(u),...c(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let d=0;d<16;d++){const u=d*Math.PI/8;for(const[c,h,m,p]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])a(new Ii(p,p,m,6),c*Math.sin(u),h+m/2,c*Math.cos(u),3425863)}for(const d of[53.53,54.04])a(new md(1.55,.026,5,32).rotateX(Math.PI/2),0,d,0,3425863);const r=new bo;r.position.set(_u[0],0,_u[1]),r.rotation.y=-d8;const s={value:0},l=new he(Rs(e),new O({uniforms:{daylight:U,...we,lamp:s},vertexShader:`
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
    ${Se}
    ${Ae}
void main(){
vec3 n=normalize(N), eye=cameraPosition-p;
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const f=new he(new xo(1,1),new O({uniforms:{lamp:s,daylight:U},depthWrite:!1,transparent:!0,blending:p0,vertexShader:`varying vec2 v;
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
}`}));return f.position.y=54,f.layers.enable(2),r.add(f),l.onBeforeRender=()=>{s.value=h8(Qe.value)?1:0},r.release=()=>{for(const d of r.children)d.geometry.dispose(),d.material.dispose();r.removeFromParent()},r}const Cu=1/(.883**2+.469**2),sn=10266285,_a=13949146,ms=3621709,Tu=9868431;function m8(){const e=[];function t(a,i,r,s,l,f,d,u=0,c=0,h=0){const m=new Ni().setFromEuler(new Un(0,-Math.atan2(.469,.883)-u,c,"YXZ")),p=new xe().compose(new F(-1357+(.883*a-.469*r)*Cu,i,2730+(.469*a+.883*r)*Cu),m,new F(s,l,f));e.push({mat:p,color:d,emit:h})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let a=1;a<o.length;a++){let m=function(g,v,y,x,w,b,M,S=0,A=0){t(i+(l-i)*g-Math.sin(u)*y,v,r+(f-r)*g+Math.cos(u)*y,x,w,b,M,u,S,A)};const[i,r,s]=o[a-1],[l,f,d]=o[a],u=Math.atan2(f-r,l-i),c=Math.hypot(l-i,f-r),h=Math.round(c/1.56);m(.5,11.67,.04,c,.33,.41,ms),m(.5,11.91,.16,c,.14,.21,_a);const p=Math.atan2(d-s,c);m(.5,(s+d)/2-.32,.1,Math.hypot(c,d-s),.57,.3,sn,p),m(.5,(s+d)/2-.63,.18,Math.hypot(c,d-s),.058,.09,_a,p,1);for(let g=0;g<h;g++){const v=g/h,y=s+(d-s)*v;m(v,(y+11.62)/2,.035,.063,y-11.62,.145,ms),g%4===0&&m(v,(y+11.7)/2,.158,.104,y-11.7,.22,sn)}if(a===1||a===4)for(const g of[.18,.55,.88])m(g,6.45,-3,.82,10.48,1.08,Tu),m(g,11.18,-3,1.38,.96,2.1,ms),m(g,3.06,-3,1.09,1.12,1.37,Tu),m(g,3.72,-3,.93,.27,1.16,15181359)}const n=(a,i,r,s,l,f,d=.18,u=0)=>t(10.415+a,i,-64.64+.00234*a-d,r,s,l,f,.00234,0,u);for(let a=-9;a<=9;a++)n(a*1.55,11.3,.085,16.35,.18,a%3===0?sn:ms,.088),a%3===0&&n(a*1.55,15.28,.14,8.48,.36,_a,.24);for(const a of[6.65,10.8,15.2,19.49])n(0,a,29.88,.124,.23,sn,.12);n(0,11.38,29.94,1.15,.42,7424050,.24);for(let a=-95;a<=95;a++)n(a*.155,11.38,.129,1.12,.055,a%3?11500626:11633755,.474);n(0,10.84,29.92,.057,.086,_a,.49,1),n(0,19.6,30.2,.23,.44,_a,.16);for(const a of[-9.3,-3.1,3.1,9.3]){n(a,6.23,4.76,.64,1.26,ms,.72),n(a,5.92,4.54,.08,.23,_a,1.2,1),n(a,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])n(a+i*2.25,4.48,.14,3.08,1.25,sn,.72),n(a+i*.045,4.48,.075,2.92,.122,sn,.33),n(a+i*1.12,3.34,2.19,.24,.135,sn,.33),n(a+i*1.12,4.44,2.19,.078,.135,_a,.33),n(a+i*.17,4.4,.046,.64,.077,_a,.44)}return e}function v8(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new Do(e);return o.anisotropy=4,o}function g8(e=v8()){const t=m8(),o=new Io;o.setAttribute("emit",new Ot(Float32Array.from(t,i=>i.emit),1));const n=new O({uniforms:{daylight:U,signMap:{value:e},...we},vertexShader:`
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
    ${Ae}
    ${Se}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});n.addEventListener("dispose",()=>e.dispose());const a=new $e(o,n,t.length);return t.forEach(({mat:i,color:r},s)=>{a.setMatrixAt(s,i),a.setColorAt(s,new ut(r).convertLinearToSRGB())}),a.computeBoundingSphere(),a.layers.enable(1),a.layers.enable(2),a}const y8=`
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
`;function x8(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new qn,o=new Ga(e,8);t.setAttribute("aperture",new Oe(o,4,0)),t.setAttribute("radiance",new Oe(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new Me([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const n=new Yt().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=n.expandByScalar(16).getBoundingSphere(new dt);const a={value:1},i=new O({uniforms:{height:a,daylight:U},transparent:!0,depthWrite:!1,blending:p0,vertexShader:`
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
}`}),r=new he(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new Vt;return r.onBeforeRender=l=>{a.value=l.getCurrentViewport(s).w},r}function w8(e){if(e.nightWindows&&(e.nightWindows.visible=!U.value),U.value||e.nightJob)return;const t=e.nightJob=new AbortController;Ce("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let n=Ph(o);if(e.key==="9327-4742"&&(n=_h(n,0)),!n.length)return;const a=x8(n);a.visible=!U.value,e.nightWindows=a,e.group.add(a)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function b8(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function M8(e){const t=[],o=[],n=[],a=[],i=e(219.56,399.54),r=new Io,s=new Ii(.5,.5,1,12),l=.05786,f=l+Math.PI/4,d=new F,u=new F,c=new Un;let h=l;function m(y,x,w,b,M,S,A,z,k=0){const P=Math.cos(h),L=Math.sin(h),_=219.56+x*P+b*L,T=399.54+b*P-x*L;c.set(k,h,0,"YXZ");for(const E of y.index.array)d.fromBufferAttribute(y.attributes.position,E),d.set(d.x*M,d.y*S,d.z*A).applyEuler(c),u.fromBufferAttribute(y.attributes.normal,E).applyEuler(c),t.push(d.x+_,d.y+i+w,d.z+T),o.push(u.x,u.y,u.z),n.push(y.attributes.uv.getX(E),y.attributes.uv.getY(E)),a.push(z)}const p=(...y)=>m(r,...y),g=5.98-i;p(0,g-.073,0,7.92,.055,7.92,2);for(let y=0;y<4;y++){h=l+Math.PI/2*y,p(0,g-.147,3.951,8,.296,.113,0),p(0,g-.017,3.955,8,.032,.144,1),p(3.84,(g-.61)/2,3.84,.186,g+.39,.186,0),p(3.85,.106,3.85,.254,.49,.254,1),m(s,3.663,g/2-.13,3.755,.119,g+.23,.119,1);for(const x of[.26,1.58,2.77])p(3.715,x,3.76,.241,.038,.15,0);p(0,g-.23,.094,7.83,.21,.174,0);for(let x=1;x<=5;x++)p(x*.657,g-.102,1.968,.039,.096,3.91,0);p(0,g-.264,2.855,4.35,.055,.046,1)}for(let y=0;y<4;y++){h=l+y*Math.PI/2;for(const x of[-1.724,1.724])p(x,g-.182,2.855,.018,.162,.018,0);p(0,g-.296,2.855,4.35,.014,.025,0)}h=f,p(0,1.228,0,2.648,2.45,2.19,3),p(0,.026,0,2.55,.305,2.14,0),p(0,2.487,0,2.75,.102,2.28,1),p(0,2.56,0,2.77,.061,2.31,0);for(const[y,x,w,b,M]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const S=new xo,A=S.attributes.uv;for(let z=0;z<4;z++){const k=A.getY(z),P=A.getX(z);A.setXY(z,(304+P*641)/1200,1-(w+(b-w)*k)/900)}m(S,0,(y+x)/2,M,2.612,x-y,1,y===.126?4:5)}for(const y of[-1.322,1.322]){for(const x of[-1.086,1.108])p(y,1.317,x,.041,2.49,.044,1);for(let x=0;x<9;x++)p(y,1.29,-.953+x*.225,.019,2.27,.015,0)}for(const y of[-.429,.429])p(y,1.44,1.135,.045,.65,.051,0),p(y,.99,1.146,.025,.225,.039,1);for(const y of[.111,1.765,2.54])p(0,y,1.132,2.686,.032,.048,1);p(0,1.107,1.238,2.776,.046,.33,1),p(0,1.082,1.365,2.778,.028,.049,0);for(const y of[-.707,.707])p(y,2.588,1.186,1.41,.066,.094,1),p(y,2.574,1.209,1.31,.048,.077,6);for(const y of[-1.1,1.1])p(y,2.727,1.12,.041,.225,.041,1);m(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),p(0,1.141,-1.099,1.054,2.19,.047,0),p(0,1.141,-1.13,.97,2.128,.035,3);for(let y=0;y<13;y++)p(.07,1.59+y*.029,-1.156,.516,.019,.036,0);for(const y of[-1.06,0,1.06])p(1.369,2.734,y,.035,.15,.043,0);h=l,m(s,3.172,.414,3.657,.549,1.063,.549,1),m(s,3.172,.943,3.657,.561,.078,.561,0),m(s,3.172,.984,3.657,.432,.017,.432,7);const v=new Te;for(const[y,x,w]of[["position",t,3],["normal",o,3],["uv",n,2],["kind",a,1]])v.setAttribute(y,new Me(x,w));return v}function z8(e){const t={value:null},o={value:!1},n=new O({uniforms:{daylight:U,...we,grain:e,picture:t,ready:o},vertexShader:`
attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
varying float id;varying vec3 world,n;varying vec2 st;
uniform bool daylight,ready;
uniform sampler2D picture,grain;
   ${Se}
   ${Ae}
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
}`}),a=new he(M8(G),n);a.layers.enable(1);let i;return a.updatePhoto=()=>{i??(i=ba("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},a.release=()=>{i==null||i.dispose(),a.geometry.dispose(),n.dispose()},a}const k8=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function S8(e={value:null}){const t=[],o=[],n=[];for(const[s,l,f,d,u]of k8){let p=function(y,x,w,b,M){const S=t.length/3;for(const[A,z,k,P=0,L=0]of[y,x,w,b])t.push(s+A*h-k*m,z,l+A*m+k*h),o.push(P,L,M,A);n.push(S,S+1,S+2,S,S+2,S+3)},g=function(y,x,w,b,M,S){p([y,w,M,0,0],[x,w,M,1,0],[x,b,M,1,1],[y,b,M,0,1],S)},v=function(y,x,w,b,M,S=1,A=.162){g(y,x,w,b,M,S);for(const z of[y,x])p([z,w,A],[z,b,A],[z,b,M],[z,w,M],S);for(const z of[w,b])p([y,z,A],[x,z,A],[x,z,M],[y,z,M],S);A>.19&&g(y,x,w,b,A,S)};const c=Math.hypot(d-l,f-s),h=(f-s)/c,m=(d-l)/c;v(0,c,1.66,19.09,.166,0,-.08);for(const[y,x,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])v(0,c,y,x,w,b);for(let y=0;y<c-.52;y+=.57)v(y,y+.15,17.92,18.82,.38,1,.313);if(u.length>1){const y=s<850?.194:c-.194;v(y-.062,y+.062,2.51,17.92,.47,5,.329);for(let x=3;x<17.5;x+=2.38)v(y-.087,y+.087,x,x+.056,.494,2,.294)}for(const y of u){const x=y/16,w=u.length===1,b=y===39||y===239;for(const[M,S]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const A=M===11.03;if(M===6.51&&w)continue;const z=b&&M===6.51?7.53:M;g(x-.65,x+.65,z,S,.192,3);for(const k of[-1,1]){const P=x+k*.705;v(P-.075,P+.075,z-.06,S+.085,.315),A&&v(P-.055,P+.055,z-.44,z-.08,.37)}if(v(x-.65,x+.65,S,S+.083,.315),v(x-.809,x+.809,z-.137,z,.391),A&&(v(x-.903,x+.903,S+.12,S+.25,.421),v(x-.969,x+.969,S+.25,S+.34,.501),b||w))for(const k of[-1,1]){const P=x+k*.99;p([P,S+.32,.42],[x,S+.89,.42],[x,S+1.02,.42],[P,S+.45,.42],1)}}if(w||b){const M=w?1.27:.723,S=w?6.97:4.99;g(x-M,x+M,2.1,S,.293,4);for(const A of[-1,1]){const z=x+A*.124;v(z-.028,z+.028,3.54,3.91,.37,8,.296);const k=x+A*(M+.15);v(k-.135,k+.135,2.17,S+.16,.48),v(k-.21,k+.21,S-.13,S+.18,.567)}if(v(x-M-.43,x+M+.43,S+.18,S+.41,.62),w){for(const A of[-1,1]){const z=x+A*1.52;v(z-.116,z+.116,2.33,6.83,2.488,2,2.256),v(z-.178,z+.178,2.2,3.012,2.55,1,2.19)}for(const A of[-1,1]){const z=x+A*1.859;p([z,7.165,2.74],[z,7.165,.24],[z,8.295,.24],[z,7.747,1.49],5)}v(x-1.83,x+1.83,6.83,7.17,2.74,5,.24),p([x-1.88,7.17,2.74],[x+1.88,7.17,2.74],[x+1.88,8.295,.24],[x-1.88,8.295,.24],5),v(x-.051,x+.051,18.9,27.34,0,1,-.101);for(let A=0;A<24;A++){const z=(k,P)=>[x+k*.143,24.93+P*2.15,0,k/24,P];p(z(A,0),z(A+1,0),z(A+1,1),z(A,1),6)}}}else g(x-.532,x+.532,3.065,3.84,.236,7),v(x-.61,x+.61,3.84,3.93,.273)}}const a=new Te;a.setIndex(n),a.setAttribute("position",new Me(t,3)),a.setAttribute("panel",new Me(o,4));const i=new O({uniforms:{grain:e,daylight:U,...zi,...we,waveTime:Qe},side:ft,vertexShader:`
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
  ${Ae}
  ${qc}
  ${Se}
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
}`}),r=new he(a,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}const A8=`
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
}`,P8=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,copperRoof,grain;
${lp}
${Oh}
uniform vec2 origin;
uniform bool daylight;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
${Ae}
${Se}
${yr}
${F6}
${y8}
${u8}
${c8}
#ifdef WEST_OFFICES
${V4}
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
}`;function Z0(e){const t=new ro(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function _8(e,t,o,n,a){if(!t)return;let i=0;for(const r of e){if(await gt(a?64:n&&r.small?48:125,a),!o())return;r.photo??(r.photo=Z0(r.bitmap)),t.initTexture(r.photo),n==null||n(i++)}}function $1(e,t){const o=["grill","palace","frontage","lattice"][t];if(e[o])return;const n=e.ground.material.uniforms.grain,a=[z8,$6,S8,J6][t](n);return e[o]=a,e.group.add(a),a}function Mp(e){return e==="9327-4742"?"WEST_OFFICES":e==="9329-4744"?"SUOMENLINNA":/^932[56]-474[34]$/.test(e)?"WEST_TERMINAL":""}function Ul(e,t,o,n){const a=Mp(e.key);if(e.key==="9327-4742"&&(e.copper=ba("/roofs/kaivokatu.jpg",!1,null,8),!e.bindings))for(let i=0;i<4;i++)$1(e,i);e.key==="9325-4744"&&(e.terminalFrame=g8(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=f8(),e.group.add(e.jetty),e.church=p8(),e.group.add(e.church));for(const i of t)i.photo??(i.photo=Z0(i.bitmap));e.city=t.map(({vertices:i,indices:r,boxes:s,blob:l,small:f,normals:d,min:u,max:c,center:h,radius:m,photo:p},g)=>{const v=new Te;v.setIndex(new ge(r,1)),v.setDrawRange(0,r.length);const y=new Ic(i,5);v.setAttribute("position",new Oe(y,3,0)),v.setAttribute("uv",new Oe(y,2,3)),v.setAttribute("normal",new ge(d,4,!0)),v.boundingBox=new Yt(new F(...u),new F(...c)),v.boundingSphere=new dt(new F(...h),m);const x=new O({defines:a?{[a]:1}:{},vertexShader:A8,fragmentShader:P8,side:ft,uniforms:{daylight:U,...Vn,...we,...R6,roofLimit:{value:c[1]},photo:{value:p},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:n},aerial:e.ground.material.uniforms.aerial,patches:e.ground.material.uniforms.patches,pageTable:e.ground.material.uniforms.pageTable,resident:e.ground.material.uniforms.resident,horizon:{value:o},origin:{value:new $t(e.x*1216,e.y*1216)}}}),w=new he(v,x);return w.layers.enable(1),Oi(w,s,void 0,!0),w.userData.source=l,f&&(w.userData.upgrade="/city/base/"+e.key+"-"+g+".webp"),w.userData.original="/city/"+e.key+"-"+g+".webp",e.group.add(w),w})}function zp(e){var t,o,n;b8(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),t3(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const a of e.city||[]){(n=a.userData.fetch)==null||n.abort(),a.userData.source=null,a.userData.full=null;const i=a.material.uniforms.photo.value;i.image.close(),i.dispose(),a.geometry.dispose(),a.material.dispose()}}let jf=0;function C8(e,t,o,n,a,i,r,s){if(!e.city)return;d6(e,r,a,s),w8(e),e.grill&&Math.hypot(t-219.56,o-399.54,n)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,n)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,n)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,n)<1200),e.lattice&&(e.lattice.visible=n<590&&Math.hypot(t-152,o-463)<575),n3(e,t,o,n,a,i,r);const l=e.compact?1024:2048;for(const f of e.city){if(jf>=2)return;const{min:d,max:u}=f.geometry.boundingBox,c=Math.hypot(Math.max(d.x-t,t-u.x,0),Math.max(d.z-o,o-u.z,0),n*.6),h=f.material.uniforms.photo,m=c<440?l:c>690?l/2:h.value.image.width;if(m<h.value.image.width&&n>720&&Math.max(d.x-t,t-u.x,d.z-o,o-u.z)<440&&Uc())continue;const p=f.userData;if(p.loading||m===h.value.image.width||!p.source)continue;p.loading=!0,jf++;const g=m===1024&&p.upgrade?Ce(p.upgrade,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}).then(v=>(p.source&&(p.source=v,p.upgrade=null),v)):m<=1024?p.source:p.full??(p.full=Ce(p.original,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}));Promise.resolve(g).then(v=>wa(v,{resizeWidth:m,resizeQuality:"high"})).then(async v=>{if(await gt(),!p.source){v.close();return}const y=Z0(v);if(r&&v.width>=2048&&!await Xh(r,y,p.fetch.signal,()=>!!p.source))return;const x=h.value;h.value=y,x.image.close(),x.dispose()}).catch(()=>{p.source=null}).finally(()=>{jf--,p.loading=!1})}}const Vf=new lo,T8=new xe,Lu=new F,L8=24;function I8(e){const t=new lo,o=new F;let n;function a(r,s){if(s){if(Vf.setFromProjectionMatrix(T8.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),n&&o.distanceToSquared(r.position)<40**2){let f=0;for(;f<6;f++){const d=Vf.planes[f],u=t.planes[f];if(d.distanceToPoint(o)-u.distanceToPoint(o)+(e+40)*d.normal.distanceTo(u.normal)>=L8)break}if(f===6)return!1}t.copy(Vf),o.copy(r.position)}const l=n!==s||s;return n=s,l}function i(r,s,l){if(!n)return!1;Lu.set(r,s,l);for(let f=0;f<6;f++)if(t.planes[f].distanceToPoint(Lu)<-57)return!0;return!1}return{refresh:a,outside:i}}const Iu=new lo,D8=new xe,rl=new F,si=6,Du=1216/si;function E8(e,t,o,n){const a=new Uint8Array(e.count),i=new Array(si*si),r=e.instanceMatrix;for(let h=0;h<e.count;h++){rl.fromArray(r.array,16*h+12);const m=Math.max(0,Math.min(si-1,Math.floor((rl.x+608)/Du))),p=Math.max(0,Math.min(si-1,Math.floor((rl.z+608)/Du))),g=a[h]=m+si*p;(i[g]??(i[g]=new Yt)).expandByPoint(rl.add(t))}for(const h of i)h==null||h.expandByScalar(32);const s=new Uint8Array(i.length);n.instanceMatrix=o.instanceMatrix,n.instanceColor=o.instanceColor;let l=-1;n.boundingSphere=e.boundingSphere,n.onBeforeRender=e.onBeforeRender,n.visible=!1,n.count=0;let f=-1;function d(h){h.clearUpdateRanges(),h.addUpdateRange(0,n.count*h.itemSize),h.needsUpdate=!0}function u(h){return new Ot(new Float32Array(e.count*h.itemSize),h.itemSize).setUsage(Kt)}function c(h,m=!1){Iu.setFromProjectionMatrix(D8.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let p=l!==n.instanceMatrix.version,g=!0,v=!1;for(let x=0;x<i.length;x++){const w=i[x];if(!w)continue;const b=Iu.intersectsBox(w)&&w.distanceToPoint(h.position)<1601;b?v=!0:g=!1,s[x]!==+b&&(p=!0),s[x]=+b}if(e.visible=g,n.visible=v&&!g,!n.visible||(m&&n.instanceMatrix===o.instanceMatrix&&(n.instanceMatrix=u(r),n.instanceColor=u(e.instanceColor),p=!0),!p&&f===e.instanceColor.version))return;f=e.instanceColor.version;let y=0;for(let x=0;x<a.length;x++)s[a[x]]&&(p&&n.instanceMatrix.copyAt(y,r,x),n.instanceColor.copyAt(y++,e.instanceColor,x));n.count=y,p&&d(n.instanceMatrix),l=n.instanceMatrix.version,d(n.instanceColor)}return{partial:n,update:c}}function R8(){const e=[],t=[],o=[],n=[],a=new F(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(c,h,m,p){e.push(c.x,c.y,c.z),t.push(h.x,h.y,h.z),o.push(m,p)}function l(c,h){let m=new F(0,0,1),p=0;for(let g=0;g<c.length;g++){const[v,y]=c[g],x=c[Math.min(c.length-1,g+1)][0].clone().sub(c[Math.max(0,g-1)][0]).normalize();m.addScaledVector(x,-m.dot(x)).normalize();const w=x.clone().cross(m);g&&(p+=v.distanceTo(c[g-1][0]));const b=e.length/3;for(let M=0;M<=h;M++){const S=2*Math.PI*M/h,A=m.clone().multiplyScalar(Math.cos(S)).addScaledVector(w,Math.sin(S)),z=c===d?[.083,.062,.015][g]??0:0,k=5*S+.48*Math.sin(2*S)+.22*g,P=.5+.5*Math.cos(k),L=y*(1+.095*Math.sin(3*S+.42*g))+z*P*P,_=A.clone();if(z){const T=z*P*Math.sin(k)*3/L;_.addScaledVector(m,-Math.sin(S)*T).addScaledVector(w,Math.cos(S)*T).addScaledVector(x,.23+.31*P).normalize()}if(s(v.clone().addScaledVector(A,L),_,-2+M/h,p*1.6),M&&g){const T=b+M,E=T-h-1;n.push(E-1,E,T,T,T-1,E-1)}}}}function f(c,h,m,p){const g=e.length/3,v=h.clone().sub(c).normalize(),y=v.clone().cross(a).normalize().applyAxisAngle(v,p);for(const x of[0,.5,1]){const w=c.clone().lerp(h,x);w.y+=.043*Math.sin(Math.PI*x);for(const b of[0,1]){const M=w.clone().addScaledVector(y,(b-.5)*m),S=M.clone().addScaledVector(v,.23).addScaledVector(y,(b-.5)*.49).normalize();s(M,S,b,x)}}for(const x of[g,g+2])n.push(x,x+1,x+2,x+1,x+3,x+2)}const d=[];for(const[c,h,m,p]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])d.push([new F(c,h,m),p]);l(d,20);for(let c=0;c<17;c++){const h=c/17,m=c*2.39996+.28*r(),p=new F(Math.cos(m),0,Math.sin(m)),g=p.clone().cross(a),v=d[4+Math.floor(h*4)][0].clone(),y=.56*Math.sqrt(1-h*h)+r()*.13,x=v.clone().addScaledVector(p,y*.32).addScaledVector(g,.14*r()-.07),w=p.clone().multiplyScalar(y).addScaledVector(g,.17*r()-.085);w.y=-.32+.98*h+.17*r(),x.y=Math.max(v.y+.055,w.y-.16);const b=x.clone().lerp(w,.58).addScaledVector(g,.11*r()-.055);b.y+=.09*r()-.045,l([[v,.023-.012*h],[x,.018-.008*h],[b,.011],[w,.004]],5);for(let S=0;S<4;S++){const A=S%2===0?1:-1,z=S<2?x:b,k=z.clone().lerp(w,.58).addScaledVector(g,A*(.13+.14*r()));k.y+=.22*r()-.054,l([[z,.009],[k,.0025]],3);const P=k.clone().addScaledVector(p,.26+.22*r()).addScaledVector(g,.14*A);P.y+=.36*r()-.09;const L=z.clone().lerp(k,.38),_=r()*Math.PI;f(L,P,.45+.26*r(),_),P.y+=.14,f(L,P,.44+.15*r(),_+1.45)}const M=w.clone().addScaledVector(p,.22);M.y+=.25,f(b,M,.48,m),f(b,M,.48,m+1.55)}const u=new Te;for(const[c,h,m]of[["position",e,3],["normal",t,3],["uv",o,2]])u.setAttribute(c,new Me(h,m));return u.setIndex(n),u.computeBoundingSphere(),u}function F8(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const n=()=>(o=o*16807%2147483647)/2147483647;function a(r,s,l,f,d){t.strokeStyle="rgb(78,100,0)",t.lineWidth=d,t.beginPath(),t.moveTo(r,s),t.lineTo(l,f),t.stroke()}a(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,f=256+s*(89+115*n())*(.62+.38*Math.sin(r/18*Math.PI)),d=Math.max(51,l-62-95*n());a(252,l,f,d,2.4);for(let u=0;u<16;u++){const c=.14+.85*n(),h=252+(f-252)*c,m=l+(d-l)*c,p=(u%2?1:-1)*n()*1.34,g=Math.atan2(d-l,f-252)+p,v=19+25*n(),y=v*(.23+.14*n()),x=90+89*n()+37*c;t.save(),t.translate(h,m),t.rotate(g);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,y*w,v*.46,y*w,v,0),t.closePath(),t.fillStyle="rgb("+Math.round(x+w*24)+","+Math.round(128+w*85*Math.cos(g))+",255)",t.fill();t.restore()}}const i=new Do(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const kp=new fh().load("/bough.png");kp.premultiplyAlpha=!0;const Sp={value:null};let Eu=!1;function U8(){Eu||(Eu=!0,ba("/bark.webp",!0,e=>{e.wrapS=e.wrapT=Zo,e.anisotropy=4,Sp.value=e,Ci.uniforms.hasBark.value=!0}))}function Ap(e){const t=[],o=[],n=[];function a(s,l,f,d,u){const c=t.length/3;for(const[h,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,.32+.8*l,f),o.push(h,m,d*.86,u);n.push(c,c+1,c+2,c,c+2,c+3)}function i(s,l,f,d){const u=t.length/3,c=l.clone().sub(s).normalize(),h=c.clone().cross(new F(1,0,0)).normalize(),m=c.clone().cross(h);for(let p=0;p<5;p++){const g=p*Math.PI*.4,v=h.clone().multiplyScalar(Math.cos(g)).addScaledVector(m,Math.sin(g));for(const[w,b]of[[s,f],[l,d]])t.push(...w.clone().addScaledVector(v,b).toArray()),o.push(v.x,v.z,-1,0);const y=u+p*2,x=u+(p+1)%5*2;n.push(y,x,x+1,y,x+1,y+1)}}if(e){i(new F(0,-1.23,0),new F(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new F(.01,-.86+s*.093,.012),new F(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,f=(s+.5)/15,d=.65*Math.sqrt(4*f*(1-f));a(Math.cos(l)*d,(f-.5)*1.27,Math.sin(l)*d,.458+.123*Math.sin(s*7.23),l)}a(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,f=(s+.5)/4,d=.44*Math.sqrt(4*f*(1-f));a(Math.cos(l)*d,(f-.5)*.88,Math.sin(l)*d,.89,-1-l)}a(0,0,0,.82,-1.39)}const r=new Te;return r.setAttribute("position",new Me(t,3)),r.setAttribute("cluster",new Me(o,4)),r.setIndex(n),r.boundingSphere=new dt(new F,1.42),r}const Pp=`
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
`;let _p;const Q0={value:null},q8=Zs(()=>{_p=R8()}),j8=Zs(()=>{Q0.value=F8()}),kn=Le()?53:91,Ci=new O({uniforms:{daylight:U,waveTime:Qe,...we,leaves:Q0,bark:Sp,hasBark:{value:!1}},side:ft,alphaToCoverage:!0,vertexShader:`
uniform bool daylight;
uniform float waveTime;
    ${Pp}
    ${Se}
    ${Ae}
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
}`});function V8(e,t,o,n){const a=Math.min(t.count,kn<60?64:128),i=new $e(_p,Ci,a);i.setColorAt(0,new ut),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Float32Array(a*3),s=new Float32Array(a),l=new Uint32Array(a),f=new Yt,d=new xe,u=new lo;let c=0;const h=kn+23,m=40,p=new F(1/0,0,0),g=new Uint32Array(t.count),v=new Uint32Array(a),y=[];let x=0;const w=t.instanceMatrix.array;let b,M,S;function A(L){const _=16*L;return(w[_+12]-b)**2+(w[_+13]-M)**2+(w[_+14]-S)**2}function z(L,_){return A(L)-A(_)}e.add(i);function k(L){if(!c||!L.layers.test(i.layers))return;u.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let _=0,T=!1;const E=kn-(Ci.alphaToCoverage?1.98:9.1);for(let B=0;B<c;B++){const N=v[B],J=N*16,X=w[J+12]+o+608,W=w[J+13],de=w[J+14]+n+608;if((X-L.position.x)**2+(W-L.position.y)**2+(de-L.position.z)**2>E*E)continue;const Bt=s[B],yt=2*w[J+5]+.1;f.min.set(X-Bt,W-yt,de-Bt),f.max.set(X+Bt,W+yt,de+Bt),u.intersectsBox(f)&&((_>=i.count||l[_]!==N)&&(l[_]=N,i.instanceMatrix.copyAt(_,t.instanceMatrix,N),i.instanceColor.setXYZ(_,r[3*B],r[3*B+1],r[3*B+2]),T=!0),_++)}i.count=_,i.visible=_>0,T&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function P(L){if(b=L.position.x-o-608,M=L.position.y,S=L.position.z-n-608,y.length=0,M<h+95&&Math.abs(b)<608+h&&Math.abs(S)<608+h){if(p.distanceToSquared(L.position)>=m*m){p.copy(L.position),x=0;for(let T=0;T<t.count;T++)A(T)<(h+m+1)**2&&(g[x++]=T)}for(let T=0;T<x;T++){const E=g[T];A(E)<h*h&&y.push(E)}y.length>a&&(y.sort(z),y.length=a)}if(c===y.length){let T=0;for(;T<y.length&&y[T]===v[T];)T++;if(T===y.length)return}const _=t.instanceColor;for(let T=0;T<c;T++){const E=v[T];_.setX(E,_.getX(E)-1)}v.set(y),c=y.length,i.visible=!1,i.count=0;for(let T=0;T<y.length;T++){const E=y[T],B=Math.floor(_.getZ(E)),N=B===4||B===12||B===15||B===17||B===18;s[T]=(N?2.5:1.65)*Math.hypot(w[E*16],w[E*16+2])+.1,r[3*T]=_.getX(E),r[3*T+1]=_.getY(E),r[3*T+2]=_.getZ(E),_.setX(E,r[3*T]+1)}_.needsUpdate=!0,c&&U8()}return{select:P,draw:k}}const yc=293,B8=Ap(!0),W8=Ap(!1),Ra=new O({uniforms:{daylight:U,waveTime:Qe,...we,bough:{value:kp}},alphaToCoverage:!0,vertexShader:`
attribute vec4 cluster;
uniform float waveTime;
    ${Pp}
    ${Se}
uniform bool daylight;
varying vec4 offset;
varying vec3 tint;
varying vec3 growth;
varying float wood,coverage;
varying vec2 turn;
    ${Ae}
void main(){
vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
float keep=instanceColor.r>1.?smoothstep(${kn-30}.,${kn}.,distance(cameraPosition,center)):1.;
float rangeToTree=distance(cameraPosition,center);
float coarse=smoothstep(181.,${yc}.,rangeToTree);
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
float light=max(0.,dot(n,${b0}));
float occlusion=clamp(.86+.28*growth.y,.57,1.);
vec3 lit=tint*((.74+light*.65)*occlusion)*(.32+diffuse*1.21);
if(daylight)lit+=vec3(.047,.031,.003)*light*diffuse*occlusion;
gl_FragColor=vec4(lit,smoothstep(.04,.77,leaf.a)*coverage);
}`});function Cp(e){var t;Ra.userData.checked||(Ra.userData.checked=!0,!e.sceneSamples&&!((t=e.getContext().getContextAttributes())!=null&&t.antialias)&&(Ci.alphaToCoverage=!1,Ci.defines={CUTOUT:1},Ci.needsUpdate=!0,Ra.alphaToCoverage=!1,Ra.transparent=!0,Ra.depthWrite=!1,Ra.needsUpdate=!0))}const N8=new xo(1,1).rotateX(-Math.PI/2),$8=new O({uniforms:{daylight:U,...we,foliage:Q0,waveTime:Qe},transparent:!0,depthWrite:!1,vertexShader:`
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
 ${Se}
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
}`});function O8(e,t,o){const a=new F(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage(Kt),e.instanceColor=new Ot(new Float32Array(t.count*3),3).setUsage(Kt);let r=-1,s=-1;const l=I8(yc+1);return(f,d)=>{const u=f.position;if(l.refresh(f,d)||s!==e.instanceMatrix.version||u.distanceToSquared(a)>=1600){a.copy(u);const c=t.instanceMatrix,h=u.x-o.x,m=u.z-o.z;e.count=0;for(let p=0;p<t.count;p++){const g=p*16;(c.array[g+12]-h)**2+(c.array[g+13]-u.y)**2+(c.array[g+14]-m)**2>(yc+40+1)**2||l.outside(c.array[g+12]+o.x,c.array[g+13],c.array[g+14]+o.z)||(i[e.count]=p,e.instanceMatrix.copyAt(e.count++,c,p))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,s=e.instanceMatrix.version,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let c=0;c<e.count;c++)e.instanceColor.copyAt(c,t.instanceColor,i[c]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function G8(e,t,o,n,a,i,r){q8(),j8();const[s,l]=t.split("-").map(Number),f=(s-9327)*1216,d=(l-4742)*1216,u=new Di,c=new ut,h=new $e(W8,Ra,o.length/5),m=new Yt;for(let z=0;z<o.length;z+=5){const k=o[z],P=o[z+1],L=o[z+2],_=o[z+3],T=o[z+4],E=(k*17+P*5)%31/31,J=[4,12,15,17,18].includes(T)?[.119,.236,.192]:T===1||T===3||T===6?[.214,.307,.176]:[.202,.292,.179],X=a[z/5]/255,W=.69+.31*X,de=.023*Math.sin(k*1.81+P*.45);u.position.set(k-608,G(f+k,d+P)+_*1.143,P-608),m.expandByPoint(u.position),u.scale.set(L,_,L),u.rotation.y=z,u.updateMatrix(),h.setMatrixAt(z/5,u.matrix),h.setColorAt(z/5,c.setRGB((J[0]+.06*E+de)*W,i[z/5]+(J[1]+.027*E+de*.6)*W,T+(J[2]-.018*E-de*.58)*(.85+.15*X)))}const p=new $e(h.geometry,h.material,0),g=new $e(B8,Ra,h.count),v=new $e(N8,$8,0);v.count=h.count,v.instanceMatrix=h.instanceMatrix;for(let z=0;z<o.length;z+=5){const k=f+o[z],P=d+o[z+1];v.setColorAt(z/5,c.setRGB((G(k+2,P)-G(k-2,P))*.25,(G(k,P+2)-G(k,P-2))*.25,n[z/5]??0))}v.frustumCulled=!1;const y=new bo;y.add(g,v),h.boundingSphere=m.getBoundingSphere(new dt),h.boundingSphere.radius+=32,g.boundingSphere=h.boundingSphere,g.onBeforeRender=h.onBeforeRender=Cp,r==null||r(h);const x=new Dc;x.add(y,h),m.translate(new F(f+608,0,d+608)),x.position.set(f+608,0,d+608),e.add(x);const w=L6(x,h),b=O8(g,h,x.position),M=E8(h,x.position,g,p);x.add(M.partial);let S;const A=V8(y,h,f,d);return x.update=z=>{const k=m.distanceToPoint(z.position);y.visible=k<yc+1,h.visible=k<1601,M.partial.visible=!1,h.visible&&z===S&&(!y.visible||z.userData.riding)&&M.update(z,y.visible),y.visible&&(A.draw(z),b(z,S===z||z.isGlazingCamera===!0),v.visible=k<245)},z=>{S=z,w.visible=z.position.distanceToSquared(x.position)<2150*2150,A.select(z)}}let Tp=[];const ue=1216,Yi=(e,t)=>[(t/360*16384+8192-9327)*ue,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*ue],br=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
pos=position;st=uv;
vec4 v=modelViewMatrix*vec4(position,1.);
eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*v;
}`,Mr=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${Ae}
${Se}
#ifdef STATION
${O6}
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
}`,$a=t5(),X8=new O({uniforms:{daylight:U,facades:{value:$a},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+br.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:Mr+`
uniform sampler2D facades,grain;
${lp}
${n6}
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
}`});function Ru(e,t){const o=K0(ue*8,Fi,!0),n=Cv(e,t),a=o.getAttribute("position");return Y8(o,a,n,ue*8),{geo:o,trim:w6(o,n,Fi,ue*8)}}const Lp=(()=>{const e=new Uint8Array(65536);let t=317;for(let n=0;n<e.length;n++)t=t*16807%2147483647,e[n]=t>>>23;const o=new Mo(e,256,256,$i);return o.wrapS=o.wrapT=Zo,o.generateMipmaps=!0,o.magFilter=Ct,o.minFilter=Fn,o.needsUpdate=!0,{value:o}})();function Ip([e,t,o,n]){return new dt(new F(e,t,o),n)}function H8(e,t,o,n,a){const i=new Ic(t,6),r=new Te;r.setAttribute("position",new Oe(i,3,0)),r.setIndex(new ge(o,1)),r.boundingSphere=Ip(n),r.setAttribute("lane",new Oe(i,3,3));const s=new O({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:ft,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+br.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:Mr+`
varying float halfWidth;
uniform sampler2D base;
uniform sampler2D grain;
 ${W0}
 ${E0}
 ${Gh}
float band(float offset, float radius, float footprint){
float w=max(.001,footprint);
return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
}
void main(){
if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${w3(e.key,!0)}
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
}`}),l=new he(r,s);l.renderOrder=1,l.position.copy(e.ground.position),e.group.add(l),Oi(l,a,void 0,!0),e.street=l}function Y8(e,t,o,n){let a=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),a=Math.min(a,s),i=Math.max(i,s)}e.boundingSphere=new dt(new F(n/2,(a+i)/2,n/2),Math.hypot(n,n,i-a)/2+.001)}function O1(e,t,o){const{key:n,x:a,y:i,group:r}=e;if(e.tex=o,t.marketLight){const l=new Mo(t.marketLight,1280,512,ch);l.generateMipmaps=!0,l.minFilter=Fn,l.magFilter=Ct,l.needsUpdate=!0,e.marketLight=l}e.sun=new ro(t.sun),e.sun.anisotropy=4,e.sun.needsUpdate=!0,o.anisotropy=4;const s=new he(S6(t.terrain),new O({defines:n==="9327-4742"?{STATION:1}:n==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+br.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:U,grain:Lp,...B0,...va,waveTime:Qe,...hn,...zi,...Sl,...we,marketLight:{value:e.marketLight??null},..._5(),base:{value:U.value?e.sun:o}},fragmentShader:Mr+`
uniform sampler2D base;
uniform sampler2D grain;
 ${W0}
 ${E0}
 ${a5}
 ${Gh}
#ifdef STATION
uniform sampler2D marketLight;
#endif
varying vec3 terrainNormal;
void main(){
vec3 c=texture2D(base,st).rgb;
float soil=texture2D(grain,pos.xz/32.).r-.5;
float field=texture2D(grain,pos.xz/608.).r-.5;
float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${w3(n)}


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
   ${gy}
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
}`}));Oi(s,t.terrain.boxes),s.position.set(a*ue,0,i*ue),s.renderOrder=.5,s.userData.high=t.terrain.high,e.ground=s,r.add(s),t.road.length&&H8(e,t.road,t.roadIndex,t.roadBounds,t.roadBoxes)}function ql(e,t){const o=new Mo(t.horizon,608,608,$i);return o.minFilter=o.magFilter=Ct,o.needsUpdate=!0,e.shadow=o,o}function G1(e,t,o){e.updateGrove=G8(e.group,e.key,t.grove,t.streetMask,t.irradiance,t.lightCells,o)}function K8(e,t,o,n){const{key:a,x:i,y:r}=t;t.range<1600&&(Xa(),bg());const{tracks:s,grove:l,lamps:f}=o;s&&(Tp=s),o.poles&&(bc??(bc=o.poles));const d=t.group??(t.group=new bo);e.add(d),sp(a,i,r,f),E3(t,o.walks,o.people),vp(t,o.rails,o.railway,o.graph),n8(t,o.wires),t.grove=l,t.posts=o.posts,l.length&&!t.updateGrove&&G1(t,o),t.ground||O1(t,o,n);const u=t.ground;if(u.material.uniforms.base.value=U.value?t.sun:n,_6(d,u,t.grid),t.updateLawn??(t.updateLawn=q1(t,o.lawn)),!o.horizon)return;const c=t.shadow??ql(t,o);t.heights=o.heights,t.openings=o.openings,o.parts.length&&(t.city||Ul(t,o.parts,c,$a),t8(t),o.landmarks&&(q3(o.landmarks,u.material.uniforms.aerial),s&&!t.concourse&&N1(t,s,o.station,o.extras))),t.buildings||X1(t,o,c)}function X1(e,t,o){var c;const{xyz:n,uv:a,styles:i,vents:r}=t,{group:s,ground:l}=e;if(!(n!=null&&n.length))return;const f=new Te;f.boundingSphere=Ip(t.buildingBounds),f.setIndex(new ge(t.buildingIndex,1)),f.setAttribute("position",new ge(n,3)),f.setAttribute("uv",new ge(a,2)),f.setAttribute("style",new ge(i,2)),f.setAttribute("normal",new ge(t.normals,3,!0));const d=X8.clone();Object.assign(d.uniforms,we),d.uniforms.daylight=U,d.uniforms.facades.value=$a,d.uniforms.grain=Lp,d.uniforms.horizon.value=o;const u=new he(f,d);if(u.position.copy(l.position),u.renderOrder=.25,s.add(u),Oi(u,t.buildingBoxes,void 0,!0),e.buildings=u,(c=t.decks)!=null&&c.length&&(e.updateDecks=l6(e,t.decks)),u.layers.enable(1),r.length){const h=new $e(J0,Dp,r.length),m=new Di;r.forEach(([p,g,v],y)=>{m.position.set(p,g+.75,v),m.scale.set(y%3?1.18:2.55,1.8,y%2?1.4:2.2),m.updateMatrix(),h.setMatrixAt(y,m.matrix)}),h.position.copy(u.position),s.add(h),e.roofs=h,h.layers.enable(1)}}const J0=new Io,Dp=Bh({vertexColors:!0}),Ep=[];for(let e=0;e<24;e++){const t=J0.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);Ep.push(o,o*1.1,o*1.28)}J0.setAttribute("color",new Me(Ep,3));const Je=new Map,Bf=new Map,Rp=new Map,H1=[];let Fu=!0,qi,Vo=[],xc=new Set,Wf=0;const Va={west:-23,east:17,north:-22,south:10},Xt=[Va.west*ue,Va.east*ue,Va.north*ue,Va.south*ue],jl=new Map,Xo=h6();async function Z8(){var o;if(!((o=rt)!=null&&o["/skyline.bin"]))return;const e=await s3("/skyline.bin"),t=new O({uniforms:{daylight:U},vertexShader:br,fragmentShader:Mr+`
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
}`});for(const{x:n,z:a,positions:i,indices:r}of A6(e)){const s=9327+n+"-"+(4742+a);if(Je.has(s))continue;const l=new Te;l.setAttribute("position",new ge(i,3)),l.setIndex(new ge(r,1));const f=new he(l,t);f.position.set(n*ue,0,a*ue),qi.add(f),jl.set(s,f)}performance.mark("hsl-skyline")}function Q8(e){const t=jl.get(e);t&&(jl.delete(e),qi.remove(t),t.geometry.dispose(),jl.size||t.material.dispose())}let Wo;function Uu(e,t,o=!1){if(!Wo||e.getRenderTarget())return;const{bindings:n}=Wo,a=performance.now();for(let i=n.length;i>0;i--){const r=n.shift(),s=e.properties.get(r.material).currentProgram;if(s&&!s.isReady()){if(n.push(r),performance.now()-a>2)break;continue}if(o||Wo.linear){const l=Wo.staging??(Wo.staging=new go(1,1));e.setRenderTarget(l);try{gu(e,t,r,l)}finally{e.setRenderTarget(null)}}else gu(e,t,r);if(performance.now()-a>2)break}}function J8(e,t,o,n,a){if(!t.parts.length&&(e.compact||e.range>1600))return;const i=n.extensions.has("KHR_parallel_shader_compile");if(!e.compact){let l=function(f){var u;const d=t.station&&e.first&&t.parts.length===8;if(!f){e.group=new bo,O1(e,t,o);const c=ql(e,t);t.parts.length&&Ul(e,t.parts,c,$a),X1(e,t,c)}t.station&&(f===(d?1:0)&&N1(e,t.tracks,t.station,t.extras),f===2&&(t.graph=B1(e,t.rails,t.railway)),f===3&&(t.people=C1(e,t.walks)),f===4&&e.marketLight&&n.initTexture(e.marketLight),f===5&&(e.updateLawn=q1(e,t.lawn)),f===6&&t.grove.length&&G1(e,t),d&&f===2&&(Wo=e,e.staging=Gi(n,e.quality),e.linear=!!e.staging,e.bindings=[...e.concourse,e.ground,e.city[0],e.city[1]]),(u=e.bindings)==null||u.push(e.city[f])),f===(d?2:0)&&(e.linking=!0,Vc(n,e.group,a,e.quality,qi).then(()=>{e.linking=!1}))};if(!i||!t.horizon)return;const s=e.key==="9325-4744"?"port":t.parts.length?Mp(e.key):"fallback";e.tileProgram=s;for(const f of Je.values())if(f.tileProgram===s&&f.quality===e.quality)return;return t.parts.length?l:l(0)}function r(s){!i||!s||(n.compile(s,a,qi),e.bindings&&s.isMesh&&e.bindings.push(s))}return s=>{var l;if(s?t.landmarks&&(s<=4&&!(e.bindings&&s===3)&&r($1(e,s-1)),e.bindings&&s===5&&r($1(e,2)),s===1&&(t.graph=B1(e,t.rails,t.railway)),s===(e.bindings?6:2)&&(t.people=C1(e,t.walks)),s===(e.bindings?7:3)&&(e.updateLawn=q1(e,t.lawn))):(e.group=new bo,i&&t.landmarks&&t.horizon&&t.parts.length===8&&(Wo=e,e.bindings=[]),O1(e,t,o),n.initTexture(U.value?e.sun:o),r(e.ground),r(e.street)),t.station&&s===(e.bindings?3:5)){N1(e,t.tracks,t.station,t.extras);for(const f of e.concourse)r(f)}e.bindings?(s===0&&(Ul(e,t.parts,ql(e,t),$a),n.initTexture(e.shadow)),r(e.city[s]),s===1&&xy(t.landmarks,r),s===5&&((l=t.lamps)!=null&&l.length)&&Yx(r),s===2&&(X1(e,t,e.shadow),r(e.buildings),r(e.roofs)),s===4&&t.grove.length&&(Cp(n),G1(e,t,r))):s===t.parts.length-1&&t.horizon&&(Ul(e,t.parts,e.shadow??ql(e,t),$a),n.initTexture(e.shadow),r(e.city[0]))}}function e7(e){var t,o,n,a,i,r;e.group.traverse(s=>{s.isInstancedMesh&&s.dispose()}),(t=e.blades)==null||t.material.dispose(),(o=e.buildings)==null||o.geometry.dispose(),(n=e.buildings)==null||n.material.dispose();for(const s of[e.ground,e.street,...e.concourse||[]])s==null||s.geometry.dispose(),s==null||s.material.dispose();(a=e.shadow)==null||a.dispose(),(i=e.sun)==null||i.dispose(),(r=e.marketLight)==null||r.dispose(),zp(e)}function t7(e,t,o){qi=e,e.add(It),Z8().catch(a=>console.warn("Opening skyline unavailable",a));const n=Le()?2:3;Xo.begin(Le()&&rt&&!location.search),Xo.ready.then(Y1);for(let a=0;a<n;a++){const i=new Worker(new URL("/hsl-3d/assets/tile.worker-Cj_Gcg1M.js",import.meta.url),{type:"module"});H1.push(i),i.onmessage=async({data:r})=>{var f,d,u,c,h;const s=i.entry;if(r.openingProgress)return Xo.progress();if(r.openingDownloaded)return Xo.downloaded();s.grid=r.grid,Xo.release();let l;try{if(r.error)throw Error(r.error);const m=()=>xc.has(s.key);if(!m()||(l=new ro(r.bitmap),l.needsUpdate=!0,await _8(r.parts,t,m,J8(s,r,l,t,o),s.first),!m()))return;for(let p=0;s.linking&&p<24&&m();p++)await new Promise(requestAnimationFrame);await gt(125,s.first);for(let p=0;p<8&&((f=s.bindings)!=null&&f.length)&&m();p++)await new Promise(requestAnimationFrame);if(!m())return;K8(It,s,r,l),b4(s.group),Q8(s.key),Je.set(s.key,s),s.key==="9327-4742"&&performance.mark("hsl-station",{detail:r.parts.length})}catch(m){Rp.set(s.key,performance.now()+3e4),console.warn("Tile unavailable",s.key,m)}finally{if(Wo===s&&(Wo=void 0,(d=s.staging)==null||d.dispose(),s.staging=void 0,s.bindings=void 0),Je.get(s.key)!==s&&(s.group&&!s.group.parent&&e7(s),l==null||l.dispose(),(u=r.bitmap)==null||u.close(),(c=r.sun)==null||c.close(),!s.city))for(const m of r.parts||[])(h=m.photo)==null||h.dispose(),m.bitmap.close();i.grid=s.grid,s.grid=void 0,i.entry=null,Y1()}}}}function Y1(){for(const e of H1)if(!e.entry)for(;Vo.length;){const t=Vo.shift();if(!(Je.has(t.key)||H1.some(o=>{var n;return((n=o.entry)==null?void 0:n.key)===t.key})||Rp.get(t.key)>performance.now())&&!(t.range>1800&&R4())){if(!Xo.allow(t.key)){Vo.unshift(t);return}t.grid=s4(t.x,t.y,G,e.grid),e.entry=t,t.opening=Xo.pending,e.postMessage(t,[t.grid.buffer]),t.first=Fu&&!t.compact,Fu=!1;break}}}function qu(e){var t,o,n,a,i,r,s,l,f,d,u,c;Xa(),It.remove(e.group),e.group.traverse(h=>{h.isInstancedMesh&&h.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(n=e.buildings)==null||n.geometry.dispose(),(a=e.decks)==null||a.geometry.dispose();for(const h of e.concourse||[])h.geometry.dispose(),h.material.dispose();o8(e),zp(e),C5(e),(i=e.shadow)==null||i.dispose(),e.key==="9327-4742"&&q3(),(r=e.buildings)==null||r.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(s=e.marketLight)==null||s.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(f=(l=e.tex.image)==null?void 0:l.close)==null||f.call(l),(d=e.hi)==null||d.image.close(),(u=e.hi)==null||u.dispose(),sp(e.key),E3(e),vp(e),(c=e.wires)==null||c.geometry.dispose(),Je.delete(e.key)}function o7(e,t,o){var n;for(let a=1163;a<=1167;a++)for(let i=590;i<=593;i++){const r=a+"-"+i,s=a*8-9327,l=i*8-4742,f=Bf.get(r),d=Math.hypot((s+4)*ue-e,(l+4)*ue-t);if(d<9e3+o*1.6&&!f){let w=function(S,A){if(h.aborted)return S.close();u.image&&(u.dispose(),u.image.close()),(A||M.userData.preview)&&(M.userData.preview=A?r:void 0,vu(M.geometry,M.userData.partial?up:Fi,M.userData.preview)),u.image=S,u.needsUpdate=!0};const u=new ro,c=new AbortController,{signal:h}=c,m="/region/"+r+".webp",p=i2(),{geo:g,trim:v}=p?{geo:m6(ue*8)}:Ru(s,l),y=ac("/opening/"+r+".webp"),x=y??ac(m);async function b(){const S=(x==null?void 0:x.image)??(x&&await x);if(S&&(w(S,!!y),!y||h.aborted||(await Xo.imagery,h.aborted)))return;const A=await kh(m,h);await gt(),w(A,!1)}const M=new he(g,new O({vertexShader:br,uniforms:{daylight:U,base:{value:u},waveTime:Qe,waveField:hn.waveField},fragmentShader:Mr+`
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
 `}));M.position.set(s*ue,0,l*ue),v&&(M.onBeforeRender=v),M.userData.partial=p,M.userData.request=c,M.renderOrder=2,It.add(M),Bf.set(r,M),b().catch(S=>{h.aborted||console.warn("Regional photo unavailable",r,S)})}else if(f!=null&&f.userData.partial&&!i2()){const{geo:u,trim:c}=Ru(s,l);f.userData.preview&&vu(u,Fi,f.userData.preview),f.geometry.dispose(),f.geometry=u,f.onBeforeRender=c,f.userData.partial=!1}else d>12e3+o*1.6&&f&&(It.remove(f),f.userData.request.abort(),(n=f.material.uniforms.base.value.image)==null||n.close(),f.material.uniforms.base.value.dispose(),f.material.dispose(),f.geometry.dispose(),Bf.delete(r))}}function wc(e,t){var n;const o=S3(e,t);return o&&((n=Je.get("9327-4742"))!=null&&n.concourse)?G(e,t)+o+1.4:-1/0}function _t(e,t){var o;return G(e,t)+((o=Je.get("9327-4742"))!=null&&o.concourse?S3(e,t):0)}let ju=0,Vu=0,Bu="9327-4742";function Lo(e,t,o=!0,n=!1,a=!1){var m,p;if(o&&Wg(e,t)&&((m=Je.get("9327-4742"))!=null&&m.concourse))return G(e,t)+3.94;const i=Math.floor(e/ue),r=Math.floor(t/ue);(i!==ju||r!==Vu)&&(ju=i,Vu=r,Bu=9327+i+"-"+(4742+r));const s=Je.get(Bu),l=e-i*ue,f=t-r*ue,d=Math.floor(f/2)*608+Math.floor(l/2),u=n?a6(s,d,l,f,a):((p=s==null?void 0:s.heights)==null?void 0:p[d])||-1/0,c=Math.max(Math.abs(e-731),Math.abs(t-437)),h=c<9?60:c<18?37:c<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(h?G(e,t)+h:-1/0,Math.abs(e-2622.58)<1.8&&Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,u)}let bc;function Fp(e,t){return 9327+Math.floor(e/ue)+"-"+(4742+Math.floor(t/ue))}function a7(e,t){return Je.has(Fp(e,t))}function n7(e,t){const o=Fp(e,t);return xc.has(o)&&!Je.has(o)}function Up(){return Je.has("9327-4742")}let ll,dn,ca,Wu=0,Nu=0;function $u(e,t){const o=performance.now();if(t){if(Nu=o,ca||o<Wu)return;const n=ca=new AbortController;Ue(()=>import("./facade-close-Cb1P5ee4.js"),__vite__mapDeps([14,2,4,5])).then(a=>a.closeSheet(e,n.signal)).then(a=>{a&&n.signal.aborted?(a.dispose(),a.image.close()):a&&(dn=a)}).catch(()=>{n===ca&&(ca=null,Wu=performance.now()+6e4)})}else if(ca&&o-Nu>12e3&&(ca.abort(),ca=null,dn)){for(const n of Je.values())n.buildings&&(n.buildings.material.uniforms.facades.value=$a);dn.dispose(),dn.image.close(),dn=null}}function i7(e,t,o,n,a,i,r){var c,h,m;if(n>=3900){ca&&$u(i,!1),Xo.release(),ll==null&&(ll=performance.now(),Vo.length=0,xc.clear()),performance.now()-ll>(Le()?4e3:8e3)&&Je.size&&qu(Je.values().next().value);return}ll=void 0;const s=E4();s||j6(a,n),n<850&&$a.userData.upgrade(),vy(n),n<3900&&o7(e,t,n);const l=o<.8?2450:3650,f=new lo().setFromProjectionMatrix(new xe().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));if(Vo=[],n<3900)for(let p=Math.floor(e/ue)-4;p<=Math.floor(e/ue)+4;p++)for(let g=Math.floor(t/ue)-4;g<=Math.floor(t/ue)+4;g++){if(p<Va.west||p>=Va.east||g<Va.north||g>=Va.south)continue;const v=(p+.5)*ue,y=(g+.5)*ue,x=Math.hypot(v-e,y-t);if(x>l||x>1300&&!f.intersectsSphere(new dt(new F(v,25,y),960))||!Av(p,g))continue;const w=9327+p+"-"+(4742+g),b=p>=-4&&p<4&&g>=-3&&g<4;Vo.push({key:w,x:p,y:g,range:x,quality:o,local:b,compact:Le(),url:b?"/tiles/"+w+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+p)+"/"+(4742+g)+".pbf"})}Vo.sort((p,g)=>p.range-g.range),Xo.focus((c=Vo[0])==null?void 0:c.key),xc=new Set(Vo.map(p=>p.key));const d=!s&&(!Le()||Vo.every(p=>Je.has(p.key)));let u=!1;for(const p of Je.values()){const g=Math.hypot((p.x+.5)*ue-e,(p.y+.5)*ue-t);if(g>l+950){qu(p);continue}if((h=p.updateGrove)==null||h.call(p,a),p.updateLawn(a),s?r&&n3(p,e,t,n,a,f,i):(d&&u6(p,i,a),C8(p,e,t,n,a,f,i,d),T5(p,e,t,n,i)),p.trackEnds&&(p.trackEnds.visible=a.position.distanceToSquared(p.trackEnds.geometry.boundingSphere.center)<900*900),p.entrance){const x=a.position;p.entrance.visible=Math.hypot(x.x-140,x.y-12,x.z-396)<950}const v=D5(a.position,p,ue),y=Math.hypot(v,Math.max(0,a.position.y-35));!p.city&&p.buildings&&y<95&&n<120&&(u=!0,dn&&(p.buildings.material.uniforms.facades.value=dn)),p.updateDecks&&(y<150?p.updateDecks(a):p.decks&&(p.decks.visible=!1)),p.wires&&(p.wires.visible=so(y,340,p.wires.visible,70)),p.street&&(p.street.visible=so(y,520,p.street.visible,90)),p.roofs&&(p.roofs.visible=so(y,1050,p.roofs.visible,180)),p.local&&(g>1850&&p.hi&&(U.value||(p.ground.material.uniforms.base.value=p.tex),p.hi.image.close(),p.hi.dispose(),p.hi=null),g<(o<.8?950:1520)&&!U.value&&!p.hi&&!(p.retryNight>performance.now())&&!p.loading&&Wf<2&&(Wf++,p.loading=!0,Ce("/ground/"+p.key+".webp").then(x=>{if(!x.ok)throw Error("Ground HTTP "+x.status);return x.blob()}).then(x=>wa(x,{imageOrientation:"flipY"})).then(async x=>{if(await gt(),Je.get(p.key)!==p||U.value){x.close();return}const w=new ro(x);w.anisotropy=4,w.needsUpdate=!0,i.properties.has(p.ground.material.uniforms.base.value)&&i.initTexture(w),p.hi=w,p.ground.material.uniforms.base.value=w}).catch(x=>{p.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",p.key,x)}).finally(()=>{Wf--,p.loading=!1})))}(ca||u&&!s&&!Le()&&!((m=navigator.connection)!=null&&m.saveData))&&$u(i,u),Y1()}function s7(e){U.value=e,qi.background.set(e?"#c2daea":"#314b70"),Dp.color.setScalar(e?2.45:1);for(const t of Je.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const cl=[];function qp(e,t,o,n){cl.length=0;const a=o+9,i=Math.max(0,o-8)**2;for(const r of Je.values()){const s=r.grove,l=r.x*ue-e,f=r.y*ue-t;if(!(l>a||f>a||l+ue<-a||f+ue<-a)){if(n){const d=r.posts;for(let u=0;u<(d==null?void 0:d.length);u+=2){const c=d[u]+l,h=d[u+1]+f,m=c*c+h*h;m<(o+1)**2&&m>=i&&cl.push(c,h,.09)}}if(s)for(let d=0;d<s.length;d+=5){const u=s[d]+l,c=s[d+1]+f;Math.abs(u)<a&&Math.abs(c)<a&&cl.push(u,c,s[d+2])}}}return cl}const vs=new Map;function Oc(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;vs.has(t)||(vs.set(t,null),o6(t,Yi).then(n=>vs.set(t,n)).catch(()=>vs.set(t,[])));const o=vs.get(t);if(o!=null&&o.length)return Jx(e,t,o)}function r7(e){const t=e.globalAlpha;e.globalAlpha=t*.16,e.lineWidth=11,e.stroke(),e.globalAlpha=t,e.lineWidth=3.5,e.stroke()}const Ou={};function l7(e,t,o,n,a,i=!1,r,s,l){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let d=!1;e.beginPath();for(const u of o.line){const c=t(u[0],u[1],1,Ou);c.visible&&e[d?"lineTo":"moveTo"](c.x,c.y),d=c.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=n,r7(e)}e.strokeStyle=n,e.lineWidth=2,e.fillStyle="white";const f=[];for(const d of o.stops){const[u,c,h]=d,m=t(u,c,1,Ou);if(!m.visible||m.x<-160||m.x>r+160||m.y<-32||m.y>s+32)continue;e.beginPath(),e.arc(m.x,m.y,4,0,Math.PI*2),e.fill(),e.stroke();const p=a<=800&&!f.some(g=>Math.abs(g.x-m.x)<138&&Math.abs(g.y-m.y)<25);l==null||l(m.x,m.y,d,p),p&&(f.push({x:m.x,y:m.y}),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(h,m.x,m.y+17),e.fillText(h,m.x,m.y+17),e.restore())}e.restore()}function c7(e,t,o,n=Math.random){const a=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=a.get(r.mode);l||a.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(a.size>1&&a.delete(o==null?void 0:o.mode),!a.size)return;const i=r=>r[Math.floor(n()*r.length)];return i(i([...a.values()]))}function f7(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function d7(e,t,o){const n=e[t];let a="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==n.line||l.to!==n.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const f=120-(o-l.time)*3,d=l.speed*3.6;r=Math.max(r,d),a+=(i===void 0||i-l.time>5?"M":"L")+f+" "+d.toFixed(1)+"h-.1",i=l.time}return{path:a,scale:Math.max(40,Math.ceil(r/20)*20)}}function u7(){if(typeof Worker>"u")return;let e,t;const o=()=>{clearTimeout(t),e==null||e.terminate(),e=void 0};try{return e=new Worker(new URL("/hsl-3d/assets/clock.worker-CPGgeGtC.js",import.meta.url),{type:"module"}),e.onerror=o,t=setTimeout(o,15e3),e.onmessage=({data:n})=>{gh(n.hours),n.done&&o()},(n,a)=>e==null?void 0:e.postMessage([n,a])}catch{o()}}function h7(){var e,t;return((t=(e=globalThis.scheduler)==null?void 0:e.yield)==null?void 0:t.call(e))??new Promise(o=>setTimeout(o,0))}async function p7(e,t,o,n,a=h7){let i=performance.now(),r=0,s=1;const l=new Map;for(const[d,u]of e)l.set(d,{id:d,mode:u.mode,points:u.points.slice()});const f=n.bind(null,l);for(const d of t?[t,o]:[o])for(;!d.read(f,256);){const u=performance.now()-i;u<2||(r=Math.max(r,u),await a(),i=performance.now(),s++)}for(const[d,u]of l){const c=e.get(d);c?c.points=u.points:e.set(d,u)}return{slices:s,peak:Math.max(r,performance.now()-i),reports:o.count}}function m7(e,t,o){return e+Math.floor(Math.max(0,o-e)/t)*t}const Jn=[1,1,1e6,1e6,1,100,1],v7=827475528;function Gu(e){const t=new DataView(e),o=new Uint8Array(e),n=8+Jn.length*4;if(o.length<n||t.getUint32(0,!0)!==v7)throw Error("Invalid replay header");let a=n+t.getUint32(4,!0);const{services:i,count:r,metadata:s}=JSON.parse(new TextDecoder().decode(o.subarray(n,a))),l=new Uint32Array(Jn.length),f=new Uint32Array(Jn.length);for(let m=0;m<Jn.length;m++){l[m]=a;const p=t.getUint32(8+m*4,!0);if(a+=p,p<r||a>o.length)throw Error("Truncated replay column");f[m]=a}if(a!==o.length||!Number.isSafeInteger(r)||r<0)throw Error("Invalid replay size");const d=i.length,u=new Float64Array(d*Jn.length);function c(m,p){let g=l[m];const v=f[m];if(g>=v)throw Error("Missing replay value");let y=o[g++];if(y>=128){y&=127;let w=7,b;do{if(g>=v||w>28)throw Error("Invalid replay delta");b=o[g++],y|=(b&127)<<w,w+=7}while(b&128)}if(y===1){if(g+8>v)throw Error("Truncated replay literal");return l[m]=g+8,t.getFloat64(g,!0)}return l[m]=g,y?(y-=2,(u[m*d+p]+=y>>>1^-(y&1))/Jn[m]):null}let h=0;return{metadata:s,count:r,read(m,p=r){const g=Math.min(r,h+p);for(;h<g;h++){const v=c(0,0),y=c(1,0),x=i[y];if(!x)throw Error("Invalid replay service");m(v,x[0],x[1],x[2],x[3],c(2,y),c(3,y),c(4,y),c(5,y),c(6,y))}if(h<r)return!1;if(l.some((v,y)=>v!==f[y]))throw Error("Unused replay bytes");return!0}}}function g7(e,t,o,n){return e.mode!=="ferry"&&(e.x-t)**2+(e.z-o)**2>1500**2&&Ri(n,e.x,e.z,2,300)}const Xu=e=>Math.max(3600,e*2.7)+e;function y7(){const e=[],t=[];let o,n=-1/0,a,i,r,s,l,f;return{poses:t,begin(d,u,c,h,m,p=!1,g=0){const v=r-Xu(m)-180;return m&&d===o&&d.size===i&&(!p||g===a)&&u>=n&&u-n<(p?.2:.5)&&(p?v>=0&&(c-s)**2+(h-l)**2<=v**2:c===s&&h===l&&m===f)?e:(o=m?d:null,a=g,i=d.size,r=Xu(m)+300,s=c,l=h,f=m,t.length=e.length=0,n=u,null)},add(d,u){f&&(u.mode==="ferry"||(u.x-s)**2+(u.z-l)**2<=r*r)&&(e.push(d),t.push(u))}}}const xa=new Map,vn=new Map;let K1=0,jp=-1/0,Vp=-1/0,un,Ia,Da;const Gc=["bus","tram","train","metro","ferry"];function Vl(e,t,o,n,a,i,r,s,l,f,d,u,c,h,m){var x;if(!Gc.includes(o)||!a||a==="000"||!r||!s)return;const[p,g]=Yi(r,s);if(p<Xt[0]||p>Xt[1]||g<Xt[2]||g>Xt[3])return;let v=e.get(n);if(v||(v={mode:o,id:n,points:[],pose:{id:n,mode:o,line:a,to:i,x:p,z:g,time:t,angle:-0,speed:f,delay:d,bend:-0,hinges:void 0,railOffsets:void 0},from:null,until:null,dx:-0,dz:-0,turn:-0,duration:-0},e.set(n,v)),((x=v.points.at(-1))==null?void 0:x.time)>=t)return;const y={line:a,to:i,x:p,z:g,time:t,angle:l||0,speed:f,delay:d,nextStop:u};return e===xa&&(y.routeId=m,y.doors=c,y.acceleration=h),v.points.push(y),e===xa&&v.points.length>45&&v.points.shift(),!0}let gn,wi,Fa,x7=0;function dw(e,t,o){const n=gn={id:e.id,mode:e.mode,line:t,token:++x7};return wi=o,Fa==null||Fa.postMessage(n),()=>{n===gn&&(gn=wi=null,Fa==null||Fa.postMessage(null))}}function w7(){var r;if(globalThis.__HSL_REPLAY__||new URLSearchParams((r=globalThis.location)==null?void 0:r.search).has("recording"))return;let e,t,o,n=0;function a(){o=null,clearTimeout(t),e==null||e.terminate(),e=Fa=void 0,wi==null||wi({status:"offline"})}function i(){if(clearTimeout(t),e||document.hidden)return;const s=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-C0XEEtB8.js",import.meta.url),{type:"module"});Fa=s,gn&&s.postMessage(gn),s.onerror=()=>{e===s&&(a(),t=setTimeout(i,15e3))},s.onmessage=({data:l})=>{if(e!==s)return;if(!Array.isArray(l)){gn&&l.token===gn.token&&wi(l);return}const f=Date.now()/1e3;let d=!1;for(const u of l)Vl(xa,...u)&&Math.abs(f-u[0])<30&&(d=!0);if(d&&(K1||t6(),K1++,jp=performance.now(),Vp=f),f>n){for(const[u,c]of xa)f-c.points.at(-1).time>120&&xa.delete(u);n=f+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(o??(o=Date.now()),clearTimeout(t),t=setTimeout(a,2e4)):(e&&o!=null&&Date.now()-o>=2e4&&a(),o=null,i())}),window.addEventListener("pagehide",a),window.addEventListener("pageshow",i),i()}function b7(){return vn.size>0||xa.size>2}async function M7(e=!1,t=null){var r;let o=null;function n(){o??(o=performance.now())}function a(){document.hidden||o===null||(Da!=null&&(Da+=performance.now()-Math.max(Da,o)),o=null)}hh(n,a),!e&&!t&&w7();const i=u7();if(!e&&((r=rt)!=null&&r["/replay-start.pack"])){const s=async g=>{const v=await Ce(g);if(!v.ok)throw Error(g+" HTTP "+v.status);return v.arrayBuffer()},l="/replay-start.pack",f=ac(l)??s(l),d=s("/replay.pack").then(g=>({bytes:g}),g=>({error:g})),u=Gu(await f??await s(l)),c=u.metadata;gh(c.hours);const h=Vl.bind(null,vn);i==null||i(c.start,c.end),t||(u.read(h),un=c.start,Ia=c.cutoff,Da=performance.now());const m=await d;if(m.error)throw m.error;const p=await p7(vn,t?u:null,Gu(m.bytes),Vl);if(performance.mark("hsl-replay-ready",{detail:p}),!t){const g=1e3*(Ia-un-5);Da=m7(Da,g,o??performance.now()),Ia=c.end;return}Ia=c.end}else{const s=await(await Ce(e?"/crossing.json":"/replay.json")).json();s.forEach(l=>Vl(vn,...l)),un=s[Math.floor(s.length*.005)][0],Ia=s.at(-1)[0],i==null||i(un,Ia)}if(t){const s=vn.get(t).points,l=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;un=s.find(f=>f.time>=l).time,Ia=s.at(-1).time}Da=performance.now()}const fl=[],gs=y7();function z7(e,t,o,n=0,a=!1,i,r){const s=Date.now()/1e3,l=e-jp<12e3&&xa.size>2&&Math.abs(s-Vp)<12,f=r??l,d=f?s-3:un+4+(e-Da)/1e3%(Ia-un-5),u=f?xa:vn,c=gs.begin(u,d,t,o,n,a,f?K1:0);let h=0;for(const m of c||u.values()){if(c&&i&&g7(m.pose,t,o,i))continue;const p=p5(m,d,f);if(p){if(f){const g=m.points[m.cursor],v=d>=g.time&&d-g.time<4;p.doors=v?g.doors:null,p.acceleration=v?g.acceleration:null}if(m.mode==="ferry"){const g=m.points,v=m.cursor;f&&(m.sailing=qv(p,m.sailing,g[v],d,g.at(-1))),p.bend=jv(p,g,v)}(m.mode==="tram"||m.mode==="train")&&Y6(m,p,d,Tp),c?gs.poses[h++]=p:(fl[h++]=p,n&&gs.add(m,p))}}return c?gs.poses.length=h:fl.length=h,{online:f,connected:l,time:d,vehicles:fl,local:n?gs.poses:fl}}function yo(e,t){return(t?xa:vn).get(e)}const C=e=>document.querySelector(e),Qo={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},ur={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},Bp=[Px,Nx,Wx,$x,jx];for(const[e,t]of Object.entries({search:qx,plus:Rx,minus:Lx,home:Cx,close:Ox,help:_x,region:Tx,left:Fx,right:Ux}))C("#"+e).append(wr(t));const Re=new dh,V=new Lc(45,1,1,9e4);Re.background=new ut("#314b70");Kx(It);const k7=Kv(Re);qy(It);const S7=dy(Re,!0);function A7(e,t){var n;const o=S7(e,t);(n=window.requestIdleCallback)==null||n.call(window,a=>{if(!document.hidden&&(!Gt()||a.timeRemaining()>8)&&!me&&!Y&&ye.extensions.has("KHR_parallel_shader_compile"))for(const i of o)Jp(i,Gi(ye,Qt),!0)})}const Wp=yg(Re,J3,ye,V),Np=Qv(Re);t7(Re,ye,V);const P7=Iv(),_7=i5(Re);let C7,Nt;const T7=Ag(Re),Ds=C("#lighting");let Z1;function $p(e){Z1&&(Z1.visible=e),s7(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",Ds.replaceChildren(wr(e?Ix:Bx),t),Ds.title=e?"Switch to night":"Switch to daylight",Ds.setAttribute("aria-label",Ds.title)}let Op=!1;try{Op=localStorage.getItem("hsl3d-light")==="day"}catch{}const Ge=new URLSearchParams(location.search);let ze;Ge.has("perf")&&Ue(async()=>{const{frameMonitor:e}=await import("./frame-monitor-CDt63JGC.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{ze=e(ye)});const Q1=Ge.get("flyover"),J1=Ge.get("crossing"),e0=Ge.get("harbor"),Gp=e0==="day"||e0==="night",t0=Ge.get("district"),Xp=t0==="night"||t0==="day",o0=Gp?e0:Xp?t0:Ge.get("esplanadi"),Hp=o0==="night"||o0==="day",Mc=Hp?o0:Ge.get("station"),Ma=J1==="day"||J1==="night",yn=Ma?null:Ge.get("ride"),Jo=yn==="ferry"?"60-4":yn==="bus"?"6-1082":yn==="tram"?Ge.get("line")==="12"?"40-633":"40-422":yn==="train"?"90-1020":null,ed=!!Jo&&yn!=="train"&&yn!=="ferry",Yp=yn==="train"?Ge.get("view"):null,a0=Ge.get("view"),n0=(!!Jo||Ma)&&["passenger","operator","seat"].includes(a0),L7=a0==="operator"||ed&&a0==="seat";let ho=!1;const I7=n0||Yp==="window"||ed&&Ge.get("view")==="driver";let Ze=!1;const hr=ed&&Ge.get("view")==="front";let Pt=!1,Nf,$f;function D7(e,t){if(Nf)return Nf(e,t);!e||$f||e.mode!=="bus"&&e.mode!=="tram"||($f=Ue(()=>import("./vehicle-radio-tHt0wc85.js"),__vite__mapDeps([15,4,2,5])).then(o=>{Nf=o.cabSignal}).catch(()=>setTimeout(()=>{$f=null},3e4)))}const Kp=2.99;let Bl=Ma||!!Jo;const Xc=!Bl&&(Q1==="day"||Q1==="night");$p(Jo?Ge.get("light")!=="night":Ma?J1==="day":Xc?Q1==="day":Mc==="night"?!1:Mc==="day"||Ge.has("sunset")||Op);Ds.onclick=()=>{const e=!document.body.classList.contains("day");$p(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};M7(Ma,Jo).catch(console.error);const Ee=C("#overlay"),Pe=Ee.getContext("2d"),In=Le(),ys=new lo,E7=new xe,Wl=mv(In,window.__hslTicks);delete window.__hslTicks;const zc=gv(In),_o=()=>zc.wake(performance.now()),Ka=c4(Re,V,Yi,_o);for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,_o,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&_o()},{passive:!0});const R7=vv();let Qt=Wl.ceiling,ne,Q,Ca,D,oe,ae,Z,q,j,it="",ke,me=!1,_e=[],fa=[],ee=!1,ri=0,Of=-1,Xe;const No=3900;let Y=!1,ei,Nl,i0=!1;const s0=()=>Y||D>2700||oe>=No,Zp=()=>!document.hidden&&!me&&He===null&&D>1e3&&!Gt()&&zc.rate(performance.now(),!1,D)<=12;function Qp(){i0||(i0=!0,Ue(()=>import("./overview-Dth296le.js"),__vite__mapDeps([16,4,2,5,17])).then(e=>e.loadOverview(C("#atlas"),s0,Zp)).then(e=>{Nl=e}).catch(e=>{console.warn("Regional map unavailable",e)}))}let $l=!1,r0=!1,kc=!1;function Jp(e,t,o=!1){const n=e.material,a=ye.getRenderTarget();try{t&&ye.setRenderTarget(t),ye.compileAsync(e,V,Re).then(()=>{var i;ye.properties.has(n)&&((i=ye.properties.get(n).currentProgram)==null||i.getUniforms())}).catch(()=>{})}finally{t&&ye.setRenderTarget(a),o&&(t==null||t.dispose())}}function F7(){if(kc=!0,!ye.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=r5();e.set(o.material,o);function n(s){const l=s.material;if(s.isMesh&&!s.children.length&&(l!=null&&l.isMaterial)&&!ye.properties.has(l)){if(l.isShaderMaterial){const f=l.vertexShader+l.fragmentShader+JSON.stringify(l.defines)+!!s.isInstancedMesh+!!s.instanceColor+l.side;if(t.has(f))return;t.add(f)}e.set(l,s)}}const a=s=>{var l;return s.isInstancedMesh||((l=s.geometry)==null?void 0:l.isInstancedBufferGeometry)};for(const s of Re.children)a(s)&&n(s);Re.traverse(s=>{(s.parent!==Re||!a(s))&&n(s)});const i=Gi(ye,Qt);function r(s){if(document.hidden||Gt()||Y||He!==null||me){i==null||i.dispose(),kc=!1;return}if(s.timeRemaining()>2){const[l,f]=e.entries().next().value;e.delete(l),(f===o||f.parent&&Re.getObjectById(f.id)===f)&&f.material===l&&!ye.properties.has(l)&&Jp(f,i)}e.size?requestIdleCallback(r):i==null||i.dispose()}e.size&&requestIdleCallback(r)}function U7(e){var t;if(!(document.hidden||Gt()||He!==null||me)&&!(In&&!Up()&&performance.now()<9500)){if(D>=540&&D<1600&&(In||Zx(e),kc||F7(),po.warmCabins()),!$l&&D>=540&&D<1600){if($l=By(ye,Re,V,q,j,D),$l&&bc&&Math.hypot(q-195,j-413)<850){const o=Np(q,j,D,bc,!0);m3(ye,Re,V,o)}return}!r0&&!i0&&D>(Wa?1800:1e3)&&!((t=navigator.connection)!=null&&t.saveData)&&(r0=!0,Qp())}}function Sc(e=D){const t=Ye((e-2300)/(No-2300),0,1);return ae+(Math.PI/2-1e-6-ae)*t*t*(3-2*t)}function zr(e){if(e.mode==="metro"){ct(!1),oe=720,ae=1.5707;return}const t=no(e.mode)[0]*Q/(.69*ne);oe=Math.max(e.mode==="bus"?53:125,t),ae=.64,Z=-2.24-e.angle*Math.PI/180}const Ye=(e,t,o)=>Math.min(o,Math.max(e,t));let Sn=!1,vt;function Za(){Ka.dismiss(),vt==null||vt.dispose(),vt=null}let jt=null,Ho=0;function em(){Sn=!1,jt=null,q=185,j=515,oe=D=1370,ae=.55,Z=-2.38,me=!1}em();const li=C("#flyover");let He=null,ji=null;function Ac(e){e&&Za(),e&&(jt=null),He=e?ji??0:null,li.setAttribute("aria-pressed",String(e)),li.title=e?"Pause flyover":"Fly over Helsinki",li.setAttribute("aria-label",li.title);const t=document.createElement("span");t.textContent=e?"Pause":ji!==null?"Resume":"Flyover",li.replaceChildren(wr(e?Dx:Ex),t)}Ac(Xc);li.onclick=()=>{if(ct(!1),He!==null){ji=He,Ac(!1);return}zo(""),C("#finder").hidden=C("#source").hidden=!0,Ac(!0),Oa=-1/0};function Dn(){He===null&&ji===null||(ji=null,Ac(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,n;t.type!=="keydown"&&((n=(o=t.target).closest)!=null&&n.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||(tf(),Dn())},{capture:!0,passive:!0});const dl=C("#viewport");let En=0,Rn=0;function Hc(){const e=window.visualViewport;En=(e==null?void 0:e.offsetLeft)||0,Rn=(e==null?void 0:e.offsetTop)||0,dl.style.left=En+"px",dl.style.top=Rn+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===ne&&o===Q||(ne=t,Q=o,dl.style.width=ne+"px",dl.style.height=Q+"px",tm())}function tm(){Ca=Math.min(devicePixelRatio,1.6),ye.setPixelRatio(Qt*Math.min(Ca,Math.sqrt((In?135e4:195e4)/(ne*Q)))),ye.setSize(ne,Q),!(Ee.width===Math.floor(ne*Ca)&&Ee.height===Math.floor(Q*Ca))&&(Ee.width=ne*Ca,Ee.height=Q*Ca,Ee.style.width=ne+"px",Ee.style.height=Q+"px",Pe.setTransform(Ca,0,0,Ca,0,0),V.clearViewOffset(),V.aspect=ne/Q,V.updateProjectionMatrix())}Hc();for(const e of["resize","pageshow","focus"])window.addEventListener(e,Hc);var ih;for(const e of["resize","scroll"])(ih=window.visualViewport)==null||ih.addEventListener(e,Hc);const om=()=>innerWidth<600?.225:.41;let fe=!1,Ke=!1,Xs=0,pr=0,Pc=1;const xs=new Un(0,0,0,"YXZ");function am(){Xs=pr=0,Pc=1}function Yc(e,t){Xs+=e,pr=Ye(pr+t,-1.18,1.18)}let ao,Gf;function q7(e){if(ao)return ao.refresh();!e||Gf||(Gf=Ue(async()=>{const{installExit:t}=await import("./ride-exit-D4NkFOI7.js");return{installExit:t}},__vite__mapDeps([18,19,20,21,4,2,5,22])).then(({installExit:t})=>{ao=t(()=>{const o=Ke&&_e.find(a=>a.id===ke);return{v:(Ze||(o==null?void 0:o.mode)==="ferry"||Pt&&(o==null?void 0:o.mode)==="train")&&o,vehicles:_e,time:eo,rows:Zt,online:ee,history:yo,board:Qa,frame:ye.info.render.frame}},no,Oc,(o,n)=>{const a=_t(o,n)+1.7;return Xi(o,n,Zi,a,_t)<=a},_n,o=>{ct(!0,!0),Ki=o.id,q=o.x,j=o.z,Z=o.yaw,o.onward&&(it&&it!=="tram"&&zo(""),Ks=o.onward,Z=0,ea=-.24),_o()}),ao.refresh()}).catch(t=>{Gf=null,console.warn("Stop exit unavailable",t)}))}let td=!1;function nm(e){td=e;const t=C("#info"),o=C("#vehicle-details");t.classList.toggle("vehicle-strip",e),t.scrollTop=0,o.setAttribute("aria-expanded",String(!e)),o.setAttribute("aria-label",e?"Show vehicle details":"Hide vehicle details"),e?C("#seat").textContent="Ride":Ze||(C("#seat").textContent="Seat")}C("#vehicle-details").onclick=()=>nm(!td);function Kc(e,t=!1,o=!1,n=!1,a=!1){var f;am(),C("#north").title=e?"Centre ride view":"Face north",C("#follow").title=e?"Unlock camera · Esc to leave ride":"",Ze=e&&o&&n;const i=(f=_e.find(d=>d.id===ke))==null?void 0:f.mode;C("#info").classList.toggle("rail",i==="train"),e&&(io("ride"),io(i)),ho=Ze&&a;const r=Ze||i==="train"&&e&&o;document.body.classList.toggle("seated",r),C("#seat-selector").hidden=!r,C("#passenger").setAttribute("aria-pressed",String(Ze&&!ho)),C("#operator").setAttribute("aria-pressed",String(ho)),C("#operator").textContent=i==="ferry"?"Captain":"Driver",C("#seat").setAttribute("aria-pressed",String(Ze)),C("#seat").textContent=Ze?"Orbit":"Seat",C("#seat").title=Ze?"Return to orbit":"Take a passenger seat",C("#line").dataset.id="",Pt=e&&o,Ke=e&&t,q7(r||Ke&&i==="ferry");const s=Ke&&!Pt;i==="train"&&!Ze&&(C("#seat").title="Ride in the passenger compartment");const l=i==="ferry";C("#cab").setAttribute("aria-pressed",String(Pt&&!Ze)),C("#cab").textContent=Pt&&!Ze?"Orbit":i==="train"?"Window":"Cab",C("#cab").title=Pt&&!Ze?"Return to orbit":i==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",C("#alongside").setAttribute("aria-pressed",String(s)),C("#alongside").textContent=s?"Orbit":i==="train"?"Roof":l?"Deck":hr?"Front":"Side",C("#alongside").title=s?"Return to orbit":i==="train"?"Follow the overhead wire from the train roof":l?"Look forward from the upper deck":hr?"Track the cab from ahead":"Travel alongside at street level",e&&ct(!1),fe!==e&&qt.clear(),Wa&&(e!==fe||!e)&&nm(!e&&!!ke),fe!==e&&(Wa||C("#info").classList.contains("hop-ride"))&&(e||C("#info").classList.remove("hop-ride"),C("#info").classList.toggle("ride-pocket",e),C("#close").title=e?"Hide controls and stay aboard":"Close",C("#close").setAttribute("aria-label",C("#close").title)),fe=e,V.userData.riding=e,document.body.classList.toggle("chasing",e),C("#chase").setAttribute("aria-pressed",String(e&&!Ke)),C("#chase").textContent=e&&!Ke?"Orbit":"Chase"}C("#chase").onclick=()=>Bn(!1);C("#alongside").onclick=()=>Bn(!0);C("#cab").onclick=()=>Bn(!0,!0);C("#seat").onclick=()=>Bn(!0,!0,!0,ho);function im(e){(!Ze||ho!==e)&&Bn(!0,!0,!0,e)}C("#passenger").onclick=()=>im(!1);C("#operator").onclick=()=>im(!0);function Bn(e,t=!1,o=!1,n=!1){const a=_e.find(i=>i.id===ke);if(!(!a||a.mode==="metro")){if(me=!0,Kc(!fe||e!==Ke||t!==Pt||Ze!==o||ho!==n,e,t,o,n),!fe){zr(a);return}if(Ke){if(a.mode==="train"){oe=6.2,ae=1.04;return}if(a.mode==="ferry"){oe=8.35,ae=.9,Z=-a.angle*Math.PI/180+Math.PI;return}if(hr||Pt){oe=no(a.mode)[0]/2+(Pt?ne<Q?2.16:1.55:ne/Q<.8?11:6.4),ae=Math.asin(2.05/oe),Z=-a.angle*Math.PI/180-Kp;return}oe=a.mode==="bus"?14.9:25.5,ae=Math.asin(2.73/oe),Z=-a.angle*Math.PI/180-2.13;return}oe=no(a.mode)[0]*.5+(a.mode==="bus"?15:22),a.mode==="train"&&(oe-=24),ae=a.mode==="train"?.215:.19,a.mode==="ferry"&&(oe=innerWidth<600?63:48,ae=.255),Z=-a.angle*Math.PI/180+(a.mode==="ferry"?om():.095)}}const Hs=[];let Ba=0,Ys=0,be,Hu,Ol,Ti,at;function Ht(e){Za(),tf(),Ba=0,Ys++,be==null||be.clear(),e&&(jt=null),at&&(ri=0),ke=e,Ol=e?yo(e,ee):null,Ti=at=null,Kc(!1),me=!1,C("#info").hidden=!e}function zo(e){it=e,Ht(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const Xf=Object.create(null);function ws(e,t){const o=C(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...Gc].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(wr(Bp[e-1])),o.style.setProperty("--color",Qo[t]);let n=document.createElement("span");n.textContent=ur[t],o.append(n),o.title=ur[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>zo(it===t?"":t),C("nav").append(o)}zo("");C("#region").onclick=()=>{ct(!1),jt=null,Ht(null),Z=0,ae=1.5707,q=-2800,j=-7800,oe=D=3e4};C("#home").onclick=()=>{ct(!1),em(),zo("")};function sm(e,t){fe?Yc(e,t):Fe?Qc(e,-t):(Z+=e,t&&(ae=H0(ae,-t)))}function rm(e){sm(-e*Math.PI/12,0)}C("#left").onclick=()=>rm(-1);C("#right").onclick=()=>rm(1);C("#north").onclick=()=>fe?am():Fe?Qc(-Z,0):Z=0;C("#tilt").onclick=()=>{ct(!1),fe&&(Kc(!1),me=!1),Y?(oe=1800,ae=.76):ae=ae>1.5?.76:1.5707};C("#ride-open").onclick=()=>{var t;const e=C("#info");e.classList.contains("ride-mini")&&((t=C("#ride-fold"))==null||t.click()),e.classList.remove("ride-pocket"),e.scrollTop=0};C("#ride-leave").onclick=()=>Ht(null);C("#close").onclick=()=>{if(!fe||!Wa&&!C("#info").classList.contains("hop-ride"))return Ht(null);C("#info").classList.add("ride-pocket");const e=C("#ride-stops");e&&(e.open=!1)};C("#follow").onclick=()=>{if(fe){Kc(!1),me=!1;return}if(me=!me,me){const e=_e.find(t=>t.id===ke);e&&zr(e)}};function Vi(e){if(re){Bi=Ye(Bi*e,.45,1.3);return}if(fe){Pc=Ye(Pc*e,.45,1.25);return}if(Ah(performance.now()),Fe){const t=_t(te.x,te.z);te.y=t+(te.y-t)*e;return}oe=Ye(oe*e,5.5,32e3)}C("#plus").onclick=()=>Vi(.7);C("#minus").onclick=()=>Vi(1.43);const Zc=/Mac/.test(navigator.platform);let od=X0(Zc);const qt=Qy();let ti,Fe=!1,re=!1,ea=0,Bi=1;const te=new F;let ad=1,lm=45;const Ta={x:0,z:0},bs={x:0,y:0,z:0};let Ve,Jt,ve,Ki,Ks;function j7(e,t){ve.stick(e,t,_c)}const Gl={x:0,y:0,z:0},ko={player:!0,px:0,pz:0,vx:0,vz:0};let Hf=-1/0;function V7(e,t){return Y0(Gl,e,_t(e,t)+2,t,Zi)}function cm(e){if(ve||!re||ke||$!=null&&$.active||!C("#finder").hidden||!C("#source").hidden)return[];const t=Ve.boardingOptions(_e,eo,q,j,Zt,no,Oc,it);return e&&Ve.guidingPast(t,ee,it)&&(t.length=0),!t.length&&e&&(Gl.x=q,Gl.z=j,Gl.y=_t(q,j)+1.7,e(_e,eo,q,j,Zt,it,ee,Ki,V7,yo)),t}function B7(e,t){!re||ve||ke||$!=null&&$.active||(Z-=e,ea=t?-.24:0,_o())}function W7(e,t,o,n){const a=cm().find(({v:s})=>s.id===e&&s.line===t&&s.to===o&&s.mode===n);if(!a)return;const{v:i}=a,r=of.continuing(Ki,ee);i.mode==="metro"?(ct(!1),zo(""),Ht(e),me=!0,zr(i)):(Qa(i,r?"walk":!1),Xe&&ct(!1))}let Es=!1;function ct(e,t=!1){if(e&&Za(),t||ve==null||ve.close(),!(Fe===e&&re===t)){if(e||qt.clear(),Es=e&&!t&&re&&Xi(q,j,Lo)>_t(q,j)+1.7,t?(Dn(),Ht(null),jt=null,Ho=0,ea=0,Bi=1,(D<50||D<150&&V.position.y-_t(V.position.x,V.position.z)<15)&&(q=V.position.x,j=V.position.z),D=oe=5.5,Oa=-1/0):re&&!e&&(D=oe=5.5,ae=Math.asin(1.7/D),q-=Math.sin(Z)*D*Math.cos(ae),j-=Math.cos(Z)*D*Math.cos(ae),Xl={angle:ae,lift:0}),e&&!t)me=!1,jt=null,Ho=0,te.copy(V.position),ae=re?-ea:Math.asin(Ye(V.matrixWorld.elements[9],-1,1)),lm=re?V.fov:45,ad=Ye((te.y-_t(te.x,te.z))/D,.02,4),oe=D;else if(!e&&Fe&&!re&&!Y){const o=Math.max(1.4,te.y-G(q,j)),n=D*Math.cos(ae);ae=Math.atan2(o,n),D=oe=Math.max(5.5,Math.hypot(n,o))}e&&io(t?"walk":"fly"),re=t,Ki=Ks=void 0,re&&!ti?Ue(()=>import("./departures-DlTKLVXu.js"),__vite__mapDeps([23,24,25,26,27,28,21,4,2,5])).then(o=>{ti=o.walkBoards,re&&ti(()=>ee&&{x:q,z:j})}).catch(()=>{}):ti==null||ti(re?()=>ee&&{x:q,z:j}:null),re&&!Ve&&Ue(()=>import("./walk-hud-BJ7cxt9e.js"),__vite__mapDeps([29,19,21,27,4,2,5,30])).then(o=>{Ve=o,o.trailScene(Re,_t,Zi)}).catch(()=>{}),re||Ve==null||Ve.update(),Sn=!1,Fe=e,Wa&&(e&&!Jt?Ue(async()=>{const{stick:o}=await import("./touch-stick-B5GPg4uH.js");return{stick:o}},__vite__mapDeps([31,4,2,5,32])).then(({stick:o})=>{Jt=o,o.show(Fe)}).catch(()=>{Fe&&ta("Movement stick unavailable. Switch to Pan and try again.")}):Jt==null||Jt.show(e)),od=X0(Zc),C("#mode-pan").setAttribute("aria-pressed",String(!e)),C("#mode-fly").setAttribute("aria-pressed",String(e&&!re)),C("#mode-walk").setAttribute("aria-pressed",String(re)),C("#steer").hidden=!e}}C("#mode-pan").onclick=C("#steer").onclick=()=>ct(!1);C("#mode-fly").onclick=()=>ct(!0);C("#mode-walk").onclick=()=>ct(!0,!0);function Qc(e,t){if(me=!1,re){Z+=e,ea=Ye(ea-t,-1.45,1.45);return}Z+=e,ae=Ye(ae+t,-1.5707,1.5707)}function Yu(e,t){if(te.y<150&&Math.hypot(e,t)>180){const n=180/Math.hypot(e,t);e*=n,t*=n}K3(te,Z,e,t*Math.cos(ae));const o=t*Math.sin(ae);te.y+=o,!Y&&o>0&&(te.y=Math.min(te.y,_t(te.x,te.z)+(No-1)*ad))}function N7(){te.x=Ye(te.x,Xt[0]+100,Xt[1]-100),te.z=Ye(te.z,Xt[2]+100,Xt[3]-100);const e=Es?pc(V.position,te.x,te.z,Zi,wc,null,_t):te.y<150&&pc(V.position,te.x,te.z,Lo,wc);e&&(te.x=e.x,te.z=e.z);const t=_t(te.x,te.z),o=ph(te.x,te.z),n=Xi(te.x,te.z,Lo);Es&&(n<=t+1.7||o>=V.position.y)&&(Es=!1),te.y=Es?Ye(te.y,t+1.4,t+1.8):V.position.y<=o?Ye(te.y,t+1.4,Math.min(32e3,o)):Ye(te.y,Math.max(t+1.4,n),32e3),D=oe=Ye((te.y-t)/ad,5.5,32e3),D>=No&&(ae=1.5707);const a=D*Math.cos(ae);q=te.x-a*Math.sin(Z),j=te.z-a*Math.cos(Z)}function Zi(e,t,o){return f4(e,t)?-1/0:Lo(e,t,!1,!0,o)}function _c(e,t){if(vt&&(e||t)&&Za(),ve!=null&&ve.locked)return;me=!1,Ta.x=q,Ta.z=j,K3(Ta,Z,e,t),re&&(bs.x=q,bs.y=_t(q,j)+1.7,bs.z=j);const o=re&&pc(bs,Ta.x,Ta.z,Zi,wc,Ve==null?void 0:Ve.walkObstacles(bs,Ta,_e,it,no,Mt.cars),_t);q=o?o.x:Ta.x,j=o?o.z:Ta.z}let fm=-1/0,ci;function dm(e,t){fm=performance.now(),e*e+t*t>16&&Qs(performance.now());const o=2*D*Math.tan(V.fov*Math.PI/360)/Q;t/=Math.max(.22,Math.sin(Sc())),_c(e*o,t*o)}function nd(e,t,o,n=0,a=t,i=o){var l;if(Fe){Vi(e),Z+=n;return}if(fe){Vi(e),Yc(n+(a-t)*.004,(i-o)*.004);return}e!==1&&(ci??(ci=D)),Math.abs(e-1)>.001?Ah(performance.now()):Math.abs(n)>.004&&Qs(performance.now()),t-=En,o-=Rn;const r=(l=V.view)!=null&&l.enabled?V.view.offsetY:0;o+=r,i+=r,a-=En,i-=Rn;const s=J2(t,o,ne,Q,Z,Sc(),V.fov);if(Z+=n,oe=Ye(D*e,5.5,32e3),!me&&!vt){const f=J2(a,i,ne,Q,Z,Sc(oe),V.fov);q+=s[0]*D-f[0]*oe,j+=s[1]*D-f[1]*oe}D=oe}const Wi=Ky(nd);for(const e of["pointerdown","wheel","keydown","gesturestart"])window.addEventListener(e,()=>Ys++,{capture:!0,passive:!0});for(const e of["pointerdown","keydown","gesturestart"])window.addEventListener(e,Wi.flush,!0);let nt=null;Ee.addEventListener("wheel",e=>{if(e.preventDefault(),nt)return;const t=od(e,Fe),o=e.deltaMode===1?16:e.deltaMode===2?Q:1,n=e.deltaX*o,a=e.deltaY*o;if(fe){e.ctrlKey||e.metaKey?Vi(Math.exp(a*.01)):Yc(-n*.004,-a*.004);return}if(t==="pinch"){Wi.push(a*.01,e.clientX,e.clientY,D);return}Wi.flush(),t==="look"||Fe&&t==="orbit"?Qc(n*.008,-a*.003):t==="orbit"?(Z+=n*.004,ae=H0(ae,-a*.003)):t==="pan"?dm(n,a):Vi(Math.exp(a*.0018))},{passive:!1});const um={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==Ee&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(Lt.size>=2||[...Lt.values()].some(t=>t.pointerType==="touch"))&&(nt={scale:1,rotation:0,x:e.clientX??ne/2,y:e.clientY??Q/2}))},um);window.addEventListener("gesturechange",e=>{if(!nt)return;e.preventDefault();const t=e.scale>0?e.scale:nt.scale,o=Number.isFinite(e.rotation)?e.rotation:nt.rotation;Wi.push(Math.log(nt.scale/t),nt.x,nt.y,D),o!==nt.rotation&&nd(1,nt.x,nt.y,(o-nt.rotation)*Math.PI/180),nt.scale=t,nt.rotation=o},um);window.addEventListener("gestureend",()=>nt=null,!0);Ee.oncontextmenu=e=>e.preventDefault();let Lt=new Map,mr=0;function hm(){nt=null;for(const e of Lt.keys())Ee.hasPointerCapture(e)&&Ee.releasePointerCapture(e);Lt.clear(),qt.clear(),Wi.flush(),od=X0(Zc)}window.addEventListener("blur",hm);hh(()=>{hm(),ve==null||ve.pause()},()=>{Hc(),Ti!=null&&(Ti=performance.now())});("GestureEvent"in window||!CSS.supports("touch-action","none")||!CSS.supports("overscroll-behavior","none"))&&(Ee.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1}),Ee.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}));Ee.onpointerdown=e=>{Ee.title&&(Ee.title=""),e.pointerType==="touch"&&(nt=null),Ee.setPointerCapture(e.pointerId),Lt.set(e.pointerId,e),mr=Lt.size>1?10:0,C("#finder").hidden=C("#source").hidden=!0};Ee.onpointermove=e=>{const t=Lt.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;const a=pm(e);Ee.style.cursor=a?"pointer":"grab";const i=a!=null&&a.stop?a.stop[2]+" · Watch stop":"";Ee.title!==i&&(Ee.title=i);return}let o=e.clientX-t.clientX,n=e.clientY-t.clientY;if(mr+=Math.abs(o)+Math.abs(n),Lt.size>1){if(Lt.size>2){Lt.set(e.pointerId,e);return}let a;for(const r of Lt.values())r!==t&&(a=r);const i=Gy(t,a,e,a);if(i&&!nt){const{scale:r,rotation:s,startX:l,startY:f,endX:d,endY:u}=i;nd(r,l,f,s,d,u)}mr+=10}else fe?Yc(o*.005,n*.005):!Fe&&e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(Z-=o*.006,ae=H0(ae,n*.005)):Fe?Qc(-o*.005,n*.005):dm(-o,-n);Lt.set(e.pointerId,e)};function $7(e,t,o,n){const a=Hs[Ba]??(Hs[Ba]={});a.x=e,a.y=t,a.stop=o,a.label=n?Math.min(69,o[2].length*3.1):0,Ba++}function O7(e){let t,o=e.pointerType==="touch"?20:11;for(let n=0;n<Ba;n++){const a=Hs[n],i=Math.abs(a.x-e.clientX+En),r=e.clientY-Rn-a.y,s=a.label&&i<a.label&&Math.abs(r-17)<8?Math.min(7,Math.abs(r-17)+i*.06):Math.hypot(i,r);s<o&&(t=a,o=s)}return t}async function G7(e){const t=++Ys,o=_e.find(l=>l.id===ke);if(!o)return;const{mode:n,line:a,id:i}=o,r=[e.stop];for(let l=0;l<Ba;l++){const f=Hs[l];f!==e&&Math.hypot(f.x-e.x,f.y-e.y)<7&&r.push(f.stop)}if(be||await ef(),!!(t===Ys&&ke===i&&o.line===a)){if(!be)return ta("Stop data unavailable. Try again.");be.inspect(r,n,a,()=>Ys)}}function pm(e){return fa.find(t=>Math.abs(t.x-e.clientX+En)<t.w&&Math.abs(t.y-e.clientY+Rn)<(t.h||20))??O7(e)}function X7(e,t){return Y0(e,t.x,t.y,t.z,Lo)}function mm(e,t,o,n){n&&(Dn(),kr(...n),D=oe,Ho=$c(jt,q,j,D)),Za(),vt=e(t,o,Za),_o()}Ee.onpointerup=e=>{if(Lt.delete(e.pointerId)&&mr<6&&!e.button){const t=fe?null:pm(e);if(!t&&!Y&&!vt&&(!($!=null&&$.active)||$.water)&&!ve&&Ka.inspect(2*(e.clientX-En)/ne-1,1-2*(e.clientY-Rn)/Q,X7,mm)||fe)return;if(t!=null&&t.stop&&!($!=null&&$.active))return G7(t);const o=t==null?void 0:t.id;if(o&&typeof o=="object")return be.pick(o);if($!=null&&$.active&&!o)return;o&&($==null||$.close()),Ht(o)}};Ee.onlostpointercapture=Ee.onpointercancel=e=>{Lt.delete(e.pointerId)&&(mr=10)};function ta(e){let t=C("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}const fi=e=>C("#help-"+e).content.textContent;C("#help").onclick=()=>{var a,i;const e=C("#source");if(!e.hidden&&e.querySelector("button"))return e.hidden=!0;const t=matchMedia("(pointer: coarse)").matches,o=fe||Fe?"look around":"pan";if(ta([fi(t?"touch":Zc?"mac":"mouse").replace("ACTION",o),t&&!fe&&"Choose Walk or Fly. Use the left stick to move and swipe the view to look around. Push the stick fully to speed up.",!t&&!fe&&fi("move").replace("KEYS",Rf()),!t&&fi("keys"),fi(fe?"ride":"map"),fi("counts")].filter(Boolean).join(" ")),t&&!re&&!fe){const r=document.createElement("button");r.textContent="Walk at street level",r.onclick=()=>{e.hidden=!0,ct(!0,!0)},e.prepend(r)}if(!t&&!fe){const r=e.firstChild;(i=(a=navigator.keyboard)==null?void 0:a.getLayoutMap)==null||i.call(a).then(s=>{r.data=r.data.replace(Rf(),()=>Rf(s))}).catch(()=>{})}const n=document.createElement("button");n.textContent=Fe?"Switch to pan":"Look around",n.onclick=()=>{ct(!Fe),e.hidden=!0},fe||e.prepend(n),h4(e)};C("#status").onclick=()=>ta(fi(Jo?"recording":Ma?"crossing":ee?"live":"replay"));async function vm(e){const t=e.currentTarget;t.setAttribute("aria-busy","true");try{const{openRailBoard:o}=await Ue(async()=>{const{openRailBoard:n}=await import("./rail-board-BoZnyiXk.js");return{openRailBoard:n}},__vite__mapDeps([33,20,34]));if(!t.isConnected||!t.getClientRects().length)return;o((...n)=>{C("#finder").hidden=!0,C("input").blur(),be==null||be.clear(),kr(...n)})}catch{ta("Station board unavailable. Try again.")}finally{t.removeAttribute("aria-busy")}}C("#station-board").onclick=vm;C("#search").onclick=()=>{Ka.dismiss(),io("search"),be==null||be.clear(),C("#finder").hidden=!C("#finder").hidden,!C("#finder").hidden&&(C("input").focus(),Jc())};C("input").oninput=Jc;function Jc(){if(be)return be.results();ef()}function gm(){const e=me&&_e.find(n=>n.id===ke),t=e||(Fe&&!re?te:{x:q,z:j}),o=e?e.mode+" "+e.line:re?"on foot":Fe?"below camera":"map centre";return{x:t.x,z:t.z,name:"My location · "+o}}function ef(){return Hu??(Hu=Ue(async()=>{const{createFinder:e}=await import("./finder-CnUGILoh.js");return{createFinder:e}},__vite__mapDeps([35,36,27,21,28,4,2,5,37,38])).then(({createFinder:e})=>{be=e({cities:wm,colors:Qo,limits:Xt,project:Yi,goToPlace:kr,board:Qa,myLocation:gm,showStationBoard:vm,walkingStops:()=>re&&!ve&&Ve?Zt:[],walkTo(t,o){!re||ve||!Ve||(it&&it!==(t[3]&1?"tram":"bus")&&zo(""),Ve.walkTo(t,o,ee),_o())},state:()=>({vehicles:_e,time:eo,online:ee,x:q,z:j,w:ne,h:Q,history:yo}),followService(t){zo(""),Ht(t.id),me=!0,zr(t)}}),C("#finder").hidden||be.results(Ge.get("stop"))}).catch(()=>{Hu=null,C("#results").textContent="Search unavailable. Try again."}))}function kr(e,t,o,n,a,i){ct(!1),Sn=!1,zo(""),q=e,j=t,oe=o,jt=i?{x:e,z:t,height:i}:null,n!==void 0&&(Z=n),ae=a??(n===void 0?.76:.39),Oa=-1/0}let $o,eo,Yf,Ku,Zu;C(".speed-history").onclick=async()=>{const e=ke,t=ee;try{const{recorder:o}=await Ue(async()=>{const{recorder:a}=await import("./recorder-DGiTorHL.js");return{recorder:a}},__vite__mapDeps([39,28,21,4,2,5,15,40]));if(ke!==e||ee!==t||at)return;const n=yo(e,t);if(!n||document.querySelector("#recorder"))return;o(n,$o,t,Oc(n.pose),Qo[n.mode],a=>{var i;return ee&&ke===e&&!at&&((i=yo(e,!0))==null?void 0:i.pose.line)===a})}catch(o){console.error(o),ta("Trip recorder unavailable")}};const id=C("#shuffle");id.prepend(wr(Vx));let Ea=0;function tf(){Xe&&(C("#source").textContent===Xe.message&&(C("#source").hidden=!0),Xe=null)}function ym(e){return e.mode==="ferry"||po.ready(e.mode)&&!n7(e.x,e.z)}const of=Ny(C("#hop"),ur,e=>{const t=_e.find(o=>o.id===e.id&&o.line===e.line&&o.mode===e.mode&&o.to===e.to);t&&$o-t.time<=9&&!Xe&&Qa(t,!0)});function Qa(e,t=!1){ve==null||ve.close(),tf(),$==null||$.close();const o=e??c7(_e,$o,_e.find(n=>n.id===ke));if(!o){id.hidden||C("#finder").hidden?ta("No moving services near central Helsinki right now."):C("#shuffle small").textContent="No nearby rides yet · Try again";return}if(Dn(),!ym(o)){po.warmCabins();const n="Boarding "+ur[o.mode]+" "+o.line+"…";Xe={id:o.id,online:ee,hopping:t,from:Ki,line:o.line,message:n,until:performance.now()+2e3},C("#finder").hidden=!0,C("#source").textContent=n,C("#source").hidden=!1;return}xm(o,t)}function xm(e,t){t&&of.boarded(e,ee,$o,t==="walk"),Sn=!1,zo(""),Ht(e.id),t&&C("#info").classList.add("hop-ride"),C("#finder").hidden=C("#source").hidden=!0,C("input").blur(),Oa=-1/0,Ea=1,Bn(!0,!0,!0),D=oe}id.onclick=()=>Qa();let $,Kf=!1;const l0=C("#trips");async function Li(e=!1,t,o=!1,n=!1){if(Ka.dismiss(),ve==null||ve.close(),$!=null&&$.active&&!e)return $.close();if(!Kf){be==null||be.clear(),Kf=!0,l0.setAttribute("aria-busy","true"),C("#finder").hidden=C("#source").hidden=!0,C("input").blur(),Dn();try{$??($=(await Ue(async()=>{const{excursions:a}=await import("./excursions-eU5AZGRa.js").then(i=>i.e);return{excursions:a}},__vite__mapDeps([41,37,42]))).excursions({weatherBounds:Xt,weather(a){return C7??(C7=a({skyNoise:_7,scene:Re,camera:V,renderer:ye,heightAt:G,roofAt:Lo,dimensions:no,daylight:U,compact:In,wake:_o,live:()=>ee,attach:i=>{Nt=i}}))},myLocation:gm,history:yo,colors:Qo,icons:Bp,modes:Gc,async checkJourney(a){return await ef(),be.checkJourney({...a,onInspect:()=>$.close()})},sprint(a){ve=a,a&&(ea=0,Bi=1,qt.clear(),_o())},sea:{...Ka,pin:qa,eye:V.position,track:mm,leaveShip:Za},state:()=>({vehicles:_e,selected:ke,online:ee,time:eo,w:ne,h:Q}),project:(a,i)=>qa(a,i,G(a,i)+5),view:(...a)=>{kr(...a),D=oe,Ho=$c(jt,q,j,D),_o()},walk:(a,i,r,s)=>{s||$.close(),zo(""),ct(!0,!0),s&&(ea=s.pitch,Bi=s.fov/68),q=a,j=i,Z=r,Oa=-1/0,_o()},ride:a=>{const i=_e.find(r=>r.id===a);return i?(i.mode==="metro"?(zo(""),Ht(i.id),me=!0,zr(i)):Qa(i),!0):!1},board:()=>Qa()})),$.open(e,t,o,n)}catch(a){console.error(a),ta("Side trips could not load. Please reload the map.")}finally{Kf=!1,l0.removeAttribute("aria-busy")}}}l0.onclick=()=>Li();C("#punch").onclick=()=>Li(!0);const Qu=Ge.get("challenge");/^[a-z0-9]{1,12}$/i.test(Qu??"")?window.addEventListener("load",()=>Li(!1,Qu),{once:!0}):Ge.get("ships")==="1"?window.addEventListener("load",()=>Li(!1,null,!1,!0),{once:!0}):Ge.get("sheet")==="1"&&window.addEventListener("load",()=>Li(!1,null,!0),{once:!0});document.addEventListener("click",e=>{var t,o;$!=null&&$.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&$.close()},!0);window.addEventListener("keyup",qt.release);window.addEventListener("focusin",qt.clear,!0);window.onkeydown=e=>{var t,o,n,a;if(!(e.defaultPrevented||e.isComposing||e.target.isContentEditable||(o=(t=e.target).matches)!=null&&o.call(t,"textarea,select"))&&((e.key==="Escape"||e.metaKey||e.ctrlKey||e.altKey)&&qt.clear(),!(e.key==="Escape"&&e.repeat))){if(e.key==="Escape"&&!C("#finder").hidden){e.preventDefault(),C("#finder").hidden=!0,C("#search").focus({preventScroll:!0});return}if(!e.repeat&&!e.altKey&&e.target.tagName!=="INPUT"&&(e.key==="/"&&!e.metaKey&&!e.ctrlKey||(e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==="k")){e.preventDefault(),C("#finder").hidden&&C("#search").click(),C("input").focus(),C("input").select();return}if(!(e.key!=="Escape"&&((a=(n=e.target).closest)!=null&&a.call(n,"#finder")))&&!(e.key==="Escape"&&Ka.dismiss())){if(e.key==="Escape"&&ve)return ve.close();if(e.key==="Escape"&&ct(!1),!($!=null&&$.active)&&e.target.tagName!=="INPUT"&&!e.altKey&&!e.metaKey&&!e.ctrlKey){if(e.code==="KeyJ"&&!e.repeat&&C("#hop").getClientRects().length){C("#hop").click();return}if(e.code==="KeyE"&&!e.repeat&&C("#finder").hidden&&C("#source").hidden&&(re?!ve&&(Ve!=null&&Ve.boardNearest()):fe&&(ao!=null&&ao.exit()))){e.preventDefault();return}if(qt.press(e,fe)){!e.repeat&&!Fe&&!fe&&!e.code.startsWith("Arrow")&&ct(!0),Dn(),e.preventDefault();return}if(!fe&&e.key.toLowerCase()==="l"&&!e.repeat)return Dn(),C("#source").hidden=!0,ct(!Fe)}if(e.key==="Escape"&&($!=null&&$.active))return $.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return Li(e.key.toLowerCase()==="t");e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&Qa()}e.key==="Escape"&&(C("#finder").hidden=C("#source").hidden=!0,Ht(null))}}};const Ms=new F;function qa(e,t,o=4,n={}){return Ms.set(e,Y?0:G(e,t)+o,t).project(V),n.x=(1+Ms.x)*ne/2,n.y=(1-Ms.y)*Q/2,n.visible=Ms.z<1&&Ms.z>0,n}const wm=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...Yi(t,o)]),H7=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...Yi(t,o)]);function bm(e){return!Y&&D<850&&e.mode!=="metro"}const zs=f5();let Zf=!0;const Qf=[],cn=[],ul=[],hl=[],Jf=[],ks=new Set,Y7={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},pl=new Map;function K7(e){let t=pl.get(e);return t===void 0&&(t=Math.max(18,Pe.measureText(e).width/2+10),pl.size>=1024&&pl.clear(),pl.set(e,t)),t}function ml(e,t,o,n,a,i){var s;const r=Jf[s=fa.length+cn.length]??(Jf[s]={});r.x=t,r.y=o,r.w=n,r.h=i,r.id=a,e.push(r)}function Z7(e,t,o){if(Ba=0,fe||$!=null&&$.quiet||He!==null||ji!==null){Zf||(Pe.clearRect(0,0,ne,Q),fa.length=0,ks.clear(),Zf=!0);return}if(Zf=!1,Pe.clearRect(0,0,ne,Q),Pe.textAlign="center",Pe.textBaseline="middle",ul.length=0,be!=null&&be.map)return fa.length=Qf.length=cn.length=0,ks.clear(),be.map.draw(Pe,qa,_n,ne,Q,q,j,fa,ml);if(D>720)for(let[f,d,u]of Y?wm:H7){let c=qa(d,u,35);c.visible&&c.x>=-130&&c.x<ne+130&&c.y>=-60&&c.y<Q+60&&(Y||zs.district(Pe,c.x,c.y,f),ul.push({...c,name:f}))}e&&l7(Pe,qa,e,Qo[t.mode],D,bm(t),ne,Q,$7),fa.length=cn.length=0;let n=0;const a=re&&(Ve==null?void 0:Ve.incoming),i=a||of.suggested,s=Math.max(130,D*1.35)**2,l=Ne.smoothstep(D,215,285);for(let f of o){if(it&&f.mode!==it)continue;const d=(f.x-q)**2+(f.z-j)**2,u=f.id===a?260**2:s;if(!Y&&f.id!==ke&&d>u)continue;const c=hl[n]??(hl[n]={p:{},v:null,index:n,priority:0,opacity:1}),h=qa(f.x,f.z,4,c.p);if(!h.visible||h.x<0||h.x>ne||h.y<0||h.y>Q||D<220&&f.id!==ke&&f.mode!=="metro"&&Y0(V.position,f.x,G(f.x,f.z)+4,f.z,Lo)||(c.priority=f.id===ke||f.id===i?2:Number(ks.has(f.id)),c.opacity=Y||f.id===ke?1:1-Ne.smoothstep(d/u,.62,1),c.opacity<.05))continue;c.v=f,n++;const m=Qo[f.mode];if(Y){zs.regional(Pe,h.x,h.y,Y7[f.mode]),ml(cn,h.x,h.y,6.5,f.id,6.5);continue}if(f.mode==="metro"){Pe.globalAlpha=c.opacity;const p=f.id===ke?9:6;Pe.fillStyle=m,Pe.strokeStyle="white",Pe.lineWidth=2,Pe.beginPath(),Pe.arc(h.x,h.y,p,0,Math.PI*2),Pe.fill(),Pe.stroke(),ml(cn,h.x,h.y,p+3,f.id,p+3);continue}l&&(Pe.globalAlpha=c.opacity*l,zs.dot(Pe,h.x,h.y,m))}if(Pe.globalAlpha=1,Y)for(const f of ul)f.y+=d5(f,cn),zs.city(Pe,f.x,f.y,f.name);ks.clear(),h5(Qf,hl,n),Pe.font="bold 14px Arial";for(let{v:f,p:d,opacity:u}of Qf){const c=f.id===a?"#77f4d0":f.id===i?"#ffdc76":Qo[f.mode],h=f.id===ke;let m=d.x,p=d.y-(h&&f.mode!=="metro"?Math.max(57,Math.min(Q*.32,Q*no(f.mode)[0]*.63/D)):37),g=K7(f.line);if(!h&&u5(ul,fa,m,p,g,D>5e3)||p<20||m<g||m>ne-g||!h&&(p<100&&(m<280||m>ne-285)||p>Q-110&&Math.abs(m-ne/2)<340||m>ne-96&&Math.abs(p-Q/2)<238))continue;Y||(Pe.globalAlpha=u),ks.add(f.id),ml(fa,m,p,g,f.id);const v=f.mode==="metro";if(!Y||h){Pe.fillStyle=c;const y=v?d.y-6:Ne.lerp(p+22,d.y,l);Pe.fillRect(m-.8,p,1.6,y-p)}zs.badge(Pe,m,p,g,c,h||f.id===i,Y,f.line,v)}Pe.globalAlpha=1,Y||be==null||be.draw(Pe,qa,_n),fa.push(...cn)}const Mt={history:yo,height:G,obstacles:qp,roof:Lo},po=Sx(Re,ye,C("#portrait"),A7,Wp.prepare,()=>Qt),Tt={};let Oa=-1/0,e1,t1=0,o1=0,Xl={angle:0,lift:0},La=0;function c0(e){var Wn,aa,Sr,Qi,Ji;qt.active&&(He!==null||$!=null&&$.active||document.hidden)&&qt.clear();const t=(vt==null?void 0:vt.track.speed)>0||(ve==null?void 0:ve.running)||qt.active||(Jt==null?void 0:Jt.active)||He!==null||me||Lt.size>0||nt!==null||Math.abs(D-oe)>.001*D||Gt(e),o=zc.rate(e,t,D);if(document.hidden||!zc.ready(e,o)){Wl.tick(e,!document.hidden),!document.hidden&&!Y&&Uu(ye,V,!0),requestAnimationFrame(c0);return}if(Xe){const K=_e.find(qe=>qe.id===Xe.id);!K||ee!==Xe.online||Xe.hopping&&K.line!==Xe.line?tf():(ym(K)||e>=Xe.until)&&xm(K,Xe.hopping)}Wl.tick(e,!1),ze==null||ze.begin(e,o,Ea),Qe.value=e*.001,Wi.step(e-La),Jt!=null&&Jt.active&&(Qs(e),Jt.move(Math.min(50,e-La),ve?j7:re?_c:Yu,re,D)),qt.active&&(Qs(e),qt.step(e-La,D,re?_c:Yu,sm,re)),He===null?e1=void 0:e1??(e1=e);const n=He!==null&&(He>0||Up()||e-e1>3200),a=R7(e,n&&!document.hidden);He!==null?(He+=a,[q,j,D,ae,Z]=Oy(He),D*=Ye(.85*Q/ne,1,1.85),oe=D):D+=(1-Math.exp(-11.9*Math.min(.09,(e-La)*.001)))*(oe-D);const i=Fe&&!re;i&&N7();const r=!Xe&&D<2e3&&!Y&&!ke&&!($!=null&&$.active)&&!Bl&&C("#finder").hidden,s=o<=12&&r,l=s&&D>850&&D<1550&&ae>=.54?ys.planes:null,f=z7(e,q,j,r?D:0,!s,l,(Xe==null?void 0:Xe.online)??(me&&ke?ee:void 0)),d=f.local;_e=f.vehicles,(f.online!==ee||!eo&&f.time)&&(ri=0),ee=f.online,eo=f.time,$o=Math.floor(eo);const u=!!vt;u&&(Ka.update(e,_e,ee,Y,q,j),!jt||Y||D>=No||!vt.update(e)?Za():(q=jt.x=vt.track.x,j=jt.z=vt.track.z,D=Math.max(D,vt.minRange),oe=Math.max(oe,vt.minRange))),ze==null||ze.mark(3),Bl&&_e.length&&(Bl=!1,Ht(Jo||_e[0].id),Bn(!!Jo||n0||Ma&&Ge.get("view")==="deck",I7,n0,L7),D=oe);let c=_e.find(K=>K.id===ke);const h=!!at;if(me&&ke&&Ol&&(!c||ee&&(!f.connected||eo-c.time>12))?(Ti??(Ti=e),!ee||e-Ti<6e4?(at??(at={...Ol.pose,speed:null,delay:null,doors:null,acceleration:null}),c?_e[_e.indexOf(c)]=at:_e.push(at),c=at):(Ht(null),c=null,ta("No new reports from this vehicle. Ride ended."))):(c&&me&&ee&&(Ol=yo(c.id,!0)),Ti=at=null),of.update(d,$o,ee,q,j,it,Ze&&c,!!(Xe||at||Fe||ke&&!Ze||Y||He!==null||jt||$!=null&&$.active||ve!=null&&ve.running),re?Ki:(Xe==null?void 0:Xe.hopping)==="walk"?Xe.from:void 0),h!==!!at&&(ri=0,Yf=Of=-1),(e-ri>500||!ri)&&(ri=e,ws("#station-board",!!ke||Y||He!==null||D>260||q<-40||q>275||j<-35||j>485),f.time)){const K=m4(f.time*1e3);C("time").textContent!==K&&(C("time").textContent=K);const qe=ee?at?"Reconnecting":"Live":"Replay";C("#status").textContent!==qe&&(C("#status").textContent=qe),C("#status").classList.toggle("live",ee&&!at);for(const ie of Gc)Xf[ie]=0;for(const ie of _e)Xf[ie.mode]++;for(const ie of C("nav").children){const le=String(ie.dataset.mode?Xf[ie.dataset.mode]:_e.length);ie.lastChild.textContent!==le&&(ie.lastChild.textContent=le)}}ke&&!c&&Ht(null);const m=Oc(c),p=D7(ee&&Pt&&!at&&(!Ze||ho)?c:null,eo),g=Math.floor(e/250);if(c){const K=c.mode!=="bus"&&c.mode!=="tram"&&c.mode!=="train";if(ws("#chase",c.mode==="metro"),ws("#cab",K),ws("#seat",c.mode==="metro"),ws("#alongside",K&&c.mode!=="ferry"),me){if(fe&&!Pt&&!(Ke&&(c.mode==="ferry"||c.mode==="train"))){const ie=-c.angle*Math.PI/180,I=(c.mode==="ferry"?ie+om():Ke&&hr?ie-Kp:Hy(Ke?ie+2.225:ie,Z,oe,qp(c.x,c.z,oe,Ke),Ke?(Be,et)=>Number.isFinite(Lo(c.x+Be,c.z+et)):void 0))-Z,ce=Math.atan2(Math.sin(I),Math.cos(I)),H=Ye((e-La)*.001,0,.1);Z+=Ye(ce*(1-Math.exp(-H*5)),-1.7*H,1.7*H)}if(q=c.x,j=c.z,fe&&!Ke&&c.mode==="train"){const ie=-c.angle*Math.PI/180,le=((Wn=c.railOffsets)==null?void 0:Wn[2])??0;q+=Math.sin(ie)*24+Math.cos(ie)*le,j+=Math.cos(ie)*24-Math.sin(ie)*le}}if(Of!==g||!C("#line").textContent||C("#line").dataset.id!==c.id){Of=g,(Pt||Ke&&c.mode==="ferry")&&(ao==null||ao.refresh(h!==!!at?void 0:g));const ie=C("#line"),le=ur[c.mode]+"  "+c.line;ie.dataset.id!==c.id&&(ie.dataset.id=c.id),ie.textContent!==le&&(ie.textContent=le,ie.style.color=Qo[c.mode]);const I=C("#info h2"),ce=C("#info p");I.textContent!==c.to&&(I.textContent=c.to);const H=(c.speed==null?"—":Math.round(c.speed*3.6))+" km/h";Wa&&ie.dataset.speed!==H&&(ie.dataset.speed=H);const Be=p?H+" · "+p.text:H+"   ·   Vehicle "+c.id+(Pt?Ze&&!ho?" · Passenger":c.mode==="ferry"?" · Bridge":c.mode==="train"&&!ho?" · Simulated carriage":" · Simulated driver":m?" · Estimated route":"");ce.textContent!==Be&&(ce.textContent=Be)}if(at&&!h&&(C("#telemetry").hidden=!1,C(".speed-history").disabled=!0,C("#speed-path").setAttribute("d",""),C(".timing strong").textContent="Last known position",C(".timing small").textContent=ee?"Waiting for a report":"Between recorded reports"),!at&&(Yf!==$o||Ku!==c.id||Zu!==ee)){Yf=$o,Ku=c.id,Zu=ee;const ie=yo(c.id,ee),le=d7(ie.points,ie.cursor,$o),I=$o-c.time;C("#telemetry").hidden=!le.path&&!Number.isFinite(c.delay),C(".speed-history").disabled=!le.path,C(".speed-history").style.color=Qo[c.mode],C("#speed-path").setAttribute("d",le.path),C("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/le.scale+")"),C(".timing strong").textContent=I>9?"Stale report":I<0?"Awaiting data":f7(c.delay),C(".timing small").textContent=I>9?I+" s behind":ex(c.doors)||"vs schedule"}const qe=fe?"Unlock":me?"Stop following":"Follow vehicle";C("#follow").textContent!==qe&&(C("#follow").textContent=qe)}if(q=Ye(q,Xt[0]+100,Xt[1]-100),j=Ye(j,Xt[2]+100,Xt[3]-100),(D>2700||oe>=(Wa?1800:No))&&Qp(),Nl&&(s0()||s&&Zp())){try{ei=Nl(),D<No&&ei(q,j,No,Z,ne,Q)}catch(K){console.warn("Regional map unavailable",K)}Nl=null}const v=D>=No+(Y?0:100)&&!!ei;v!==Y&&(Y=v,document.body.classList.toggle("regional",Y),Oa=-1/0),!Y&&ei&&(s||s0())&&ei.resume();const y=Ke&&(c==null?void 0:c.mode)==="train",x=y&&!Pt,w=Ke&&(c==null?void 0:c.mode)==="ferry",b=(Ze||y&&Pt)&&c&&(w||po.ready(c.mode))&&D<105,M=re?68*Bi:i?lm:(x?54:b?ne<Q?86:74:45)*Pc,S=re||i&&D<30?.12:b||x?.169:1;(V.fov!==M||V.near!==S)&&(V.fov=M,V.near=S,V.updateProjectionMatrix());const A=!Fe&&!b&&!x&&!w&&ke&&!Y&&ne<660&&Q>ne?Math.min(Q*.19,154):0;A&&!((aa=V.view)!=null&&aa.enabled)?V.setViewOffset(ne,Q,0,A,ne,Q):!A&&((Sr=V.view)!=null&&Sr.enabled)&&V.clearViewOffset();const z=!Fe&&!me&&!vt&&!fe&&He===null&&D<600;if(Sn&&z&&D*Math.sin(ae)<70){const K=D*Math.cos(ae),qe=q+K*Math.sin(Z),ie=j+K*Math.cos(Z);if(Math.abs(qe-V.position.x)+Math.abs(ie-V.position.z)>1e-5){const le=pc(V.position,qe,ie,Lo,wc);le&&(q+=le.x-qe,j+=le.z-ie)}}if(Sn=z&&(Sn||Math.abs(oe-D)<.01),re){const K=Jy(q,j,Zi,_t);K===!1?(ct(!0),ta("No open ground nearby. Try Walk over a street or square.")):K&&(q=K.x,j=K.z)}const k=Y?0:G(q,j),P=y?Wv(c,no(c.mode)[0],G,ne<Q,b?ho?"driver":Ze?"seat":"window":Yp==="side"?"side":"roof"):w?Bv(c,Qe.value,k,b?ho?"bridge":"bench":"deck"):Pt&&c?Vv(c,no(c.mode)[0],ne<Q,G,b,b&&!ho):null;P&&(Z=P.yaw),Xl=Fe?{angle:re?-ea:ae,range:D,lift:0}:y||w||b?{angle:P.pitch,range:P.distance,lift:0}:Xy(q,j,Z,(P==null?void 0:P.pitch)??Sc(),(P==null?void 0:P.distance)??D,me,(K,qe)=>Math.max(0,Lo(K,qe,!!me)-k),Xl,(e-La)*.001,(K,qe)=>(me?G:_t)(K,qe)-k);const L=1-Math.exp(-.01046*Math.min(90,e-La));La=e;const{angle:_,range:T}=Xl;V.position.set(q+T*Math.cos(_)*Math.sin(Z),k+T*Math.sin(_),j+T*Math.cos(_)*Math.cos(Z));const E=$c(jt,q,j,T);Ho+=(E-Ho)*L,Math.abs(Ho-E)<.001&&(Ho=E);const B=Ke?-c.angle*Math.PI/180:0,N=P?0:Ke&&hr?1.6-no(c.mode)[0]/2:Ke?Yy(Z-B,T*Math.cos(_),ne/Q,no(c.mode)[0],c.mode==="bus"?3.37:no(c.mode)[1],c.mode==="bus"?.34:.65):0;re?(Ve==null||Ve.update(e,q,j,Z,cm,W7,B7,ee?yo:null,eo),Ks&&Ve&&(Ve.walkTo(Ks,"2",ee),Ks=void 0),V.position.set(q,_t(q,j)+1.7,j),V.rotation.set(ea,Z,0,"YXZ")):i?(V.position.copy(te),V.rotation.set(-ae,Z,0,"YXZ")):P?V.lookAt(q+P.aim.x,k+P.aim.y,j+P.aim.z):V.lookAt(q+Math.sin(B)*N,k+(Ke?1.35:fe?c.mode==="ferry"?4.1:1.8:Ho),j+Math.cos(B)*N),fe&&(Xs||pr)&&(xs.setFromQuaternion(V.quaternion,"YXZ"),xs.y+=Xs,xs.x=Ye(xs.x+pr,-1.52,1.52),V.quaternion.setFromEuler(xs)),V.updateMatrixWorld(),ze==null||ze.mark(4);const J=s&&D>850&&e>6500?640:180;if(Ea!==1&&e-Oa>J){const K=dv(e,q,j,D,me?c:null,m,i?V:null,me&&P&&c&&!at?yo(c.id,ee):null,eo);i7(q,j,Qt,Y?D:Math.min(D,No-1),V,ye,K),uv(e),Oa=e}ze==null||ze.mark(5);const X=P?Math.atan2(V.position.x-q-P.aim.x,V.position.z-j-P.aim.z):Z;C("#north svg").style.transform="rotate("+(X+Xs)+"rad)";const W=Y||ae>1.5?"3D":"2D";C("#tilt").textContent!==W&&(C("#tilt").textContent=W);let de=T*.828/Q,ht=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(K=>K/de>45)||1e3;const Bt=Math.round(ht/de)+"px";C("#scale").style.width!==Bt&&(C("#scale").style.width=Bt);const yt=ht<1e3?ht+" m":ht/1e3+" km";C("#scale").textContent!==yt&&(C("#scale").textContent=yt),Y||ze==null||ze.gpu();let Dt,oa;if(!Y){E5(Tt,q,j,T,V.position),H3(Tt.x,Tt.z,Tt.range),Np(Tt.x,Tt.z,Tt.range,bc),ys.setFromProjectionMatrix(E7.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse));const K=H4(V,D,Qt,e),qe=ee&&(!it||it==="bus")&&!at;qe&&po.openBuses.length&&!Mt.loading&&!(Mt.retry>e)&&(Mt.loading=!0,Ue(async()=>{const{transfers:le}=await import("./bus-transfer-ClQ5CCtz.js");return{transfers:le}},__vite__mapDeps([43,4,2,5])).then(({transfers:le})=>{Mt.update=le()}).catch(()=>{Mt.loading=!1,Mt.retry=performance.now()+6e4})),Mt.online=ee,Mt.filter=it,Mt.vehicles=d,Mt.time=eo,Mt.update&&(Mt.live=qe,Mt.open=po.openBuses,Mt.stops=Zt),oa=py(Tt.x,Tt.z,Tt.range,e*.001,V.position,void 0,ys,K,Mt,Nt==null?void 0:Nt.prepareCrowd(e,ee));const ie=re&&Math.abs(V.position.y-G(q,j)-1.7)<1;if(ie){const le=e-Hf,I=le>0&&le<250?1e3/le:0;ko.vx=(q-ko.px)*I,ko.vz=(j-ko.pz)*I,ko.vx**2+ko.vz**2>36&&(ko.vx=ko.vz=0),ko.px=q,ko.pz=j,Hf=e,oa.push(ko)}else Hf=-1/0;Dt=Wp(Tt.x,Tt.z,Tt.range,e*.001,d,V.position,oa,ys,K,s?1/o:0),ie&&oa.pop(),Mt.cars=Dt}P7(e,V,_e,b,Y,Dt,oa,b&&c,ao==null?void 0:ao.nextStop,Nt),Y||Qx(Tt.x,Tt.z,Tt.range,Qt,ye.domElement.height,V.position),Y||J4(ye,Re,q,j,D,Fc()||Ea===1),ze==null||ze.mark(6);const Eo=Pt&&!b&&!w&&!y&&P;if($v(ye,Re,Eo?q+P.aim.x:q,Eo?j+P.aim.z:j,D,Qt,e,!Ea&&me&&c&&!Y&&c.mode!=="metro",!!Eo),po.instruments(b||(c==null?void 0:c.mode)==="train"&&D<105?c:null,m,g*.25,p==null?void 0:p.label),po(d,it,c,q,j,D,b,V,Y,fe||td||Q<=650),k7(!fe&&m&&bm(c)?m:null,c&&Qo[c.mode],ye.domElement.height/Q),Ea&&++Ea>2&&(Ea=0),ze==null||ze.mark(7),u||Ka.update(e,_e,ee,Y,q,j),Y)Nt==null||Nt.update(e,null,ee,!0),ei(q,j,D,Z,ne,Q,!0);else{o5(d,it,q,j),(Qi=$==null?void 0:$.water)==null||Qi.call($,e,_e),T7(V,e*.001),zg(ye,Re,V,D,Qt,e,fe&&(c==null?void 0:c.mode)==="ferry"),Y4(ye,Re,po.mirror),hy();const K=o<=12&&D>850&&e>5500;Uu(ye,V);const qe=ci!==void 0&&D<2300&&Math.abs(D-ci)<=.002*ci,ie=(ci!==void 0?qe:qt.active||e-fm<55)&&!me&&He===null&&D>850,le=!ye.sceneSamples&&D>=22&&o>=30,I=!K&&(D>850||le)&&e>5500&&!me&&He===null&&!qt.active&&!nt&&!Lt.size;Nt==null||Nt.update(e,(b||Eo)&&!w?c:null,ee,!1,ys,Dt,!it||it==="bus"?d:null);try{A5(ye,Re,V,Qt,K?e:0,ie?e:0,I?e:0,D>850?100:46)}finally{Nt==null||Nt.hide()}}if(ci=void 0,ze==null||ze.mark(8),Z7(m,c,d),ve&&(!re||ke||!C("#finder").hidden||!C("#source").hidden?ve.close():ve.running&&ve.frame(q,j,Pe,qa,a7(q,j)&&(!Wa||!!Jt))),$!=null&&$.active&&$.frame(e),ze==null||ze.mark(9),ze==null||ze.finish(Y,D,q,j),e>2700&&!Y){const K=Wl.sample(e,o<60);K!==Qt&&!Gt()&&(Qt=K,tm())}if(++t1&&e-o1>1e3){const K=Math.round(t1*1e3/(e-o1));o>=60&&u4(K,ee),C("#fps").textContent=K+" FPS"+(o<=15?" · idle":""),e>1500&&(!$l||!r0||!kc)&&!Y&&((Ji=window.requestIdleCallback)==null||Ji.call(window,U7)),!In&&e>5e3&&K>=11&&o===12&&D<1750&&!Y&&!Gt()&&pv(q,j,D,()=>!document.hidden&&!Gt()&&He===null&&!me&&!Y),t1=0,o1=e,C("#finder").hidden||(C("#results").children.length?be==null||be.refreshSaved():Jc())}requestAnimationFrame(c0)}let f0;!Xc&&!Ma&&!Jo&&(Mc==="day"||Mc==="night")&&(f0=Ue(async()=>{const{preset:e}=await import("./places-bvXgKc6q.js");return{preset:e}},[]).then(({preset:e})=>{const t=e(Ge.get("view"),Gp,Xp,Hp,ne,Q);kr(...t.slice(1)),D=oe,Ho=$c(jt,q,j,D)}).catch(()=>console.warn("Camera preset unavailable")));const Ju=f3();(f0?Promise.all([f0,Ju]):Ju).then(Q7);function Q7(){var o;const e=Ge.get("stop"),t=Ge.get("appUpdate");t&&ef().then(()=>be==null?void 0:be.recover(t)),e&&(e==="nearby"||new RegExp("^\\p{L}{1,2}\\d{4}(?:-\\d{7})?$","u").test(e))&&!Xc&&!Jo&&!Ma&&(C("input").value=e,C("#finder").hidden=!1,Jc()),b7()&&po.prepareOpening(),ye.extensions.has("KHR_parallel_shader_compile")&&Vc(ye,Re,V,Qt),(o=window.requestIdleCallback)==null||o.call(window,()=>{!document.hidden&&!Gt()&&po.warmCabins()}),wy(It,po.openingLandmarks),Tg(It),requestAnimationFrame(n=>{c0(n),yh(),setTimeout(()=>{Z1=Uv(It)},0),setTimeout(()=>{It.add(Dv())},0)})}export{io as A,m4 as B,Xi as C,_n as D,L2 as E,ex as F,tx as G,nw as H,aw as I,lw as J,Qe as K,o6 as L,vr as M,va as N,sw as O,rw as P,wr as Q,Nx as R,jx as S,Wx as T,Vx as U,Fx as V,Ox as X,Ue as _,Se as a,Ae as b,h3 as c,jn as d,we as e,U as f,gr as g,G as h,bh as i,Ce as j,P5 as k,wa as l,fw as m,Zt as n,kh as o,sc as p,Xh as q,f7 as r,cw as s,hh as t,gt as u,mg as v,dw as w,M1 as x,x3 as y,iw as z};
