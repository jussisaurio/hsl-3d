const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/landmark-meshes-BV7HBJqQ.js","assets/three-D7Z8cDJ1.js","assets/overview-BQTkqnIi.js","assets/overview-B-YMMjus.css","assets/excursions-CjT0baMp.js","assets/excursions-AGU4SNA6.css"])))=>i.map(i=>d[i]);
var nu=Object.defineProperty;var iu=(e,t,o)=>t in e?nu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var As=(e,t,o)=>iu(e,typeof t!="symbol"?t+"":t,o);import{G as Jt,W as Yt,N as k1,D as b0,U as M0,B as J,F as $,M as fe,S as G,A as su,a as ke,P as Ac,V as Pt,c as Ve,b as R,d as Fo,L as Lt,e as Le,O as Pc,f as Cc,g as Oe,h as W2,R as Bn,i as io,j as Nn,I as ru,k as To,l as lu,T as Bt,m as ze,n as Se,C as Ie,o as cu,p as ie,q as ue,r as ki,s as zn,t as Nr,u as z0,v as Ln,E as Va,w as fu,x as du,y as k0,z as Fn,H as $e,J as hu,K as so,Q as tt,X as fr,Y as $2,Z as Ht,_ as dr,$ as uu,a0 as S0,a1 as ye,a2 as Tc,a3 as G2,a4 as to,a5 as ft,a6 as Je,a7 as Ba,a8 as A0,a9 as pu,aa as mu,ab as vu,ac as gu,ad as O2,ae as xu,af as ji,ag as yu,ah as H2,ai as wu,aj as X2,ak as bu,al as Y2,am as Mu,an as Ic,ao as zu,ap as he}from"./three-D7Z8cDJ1.js";import Vt from"/hsl-3d/assets/data-f131d741c0e2149eae5f0a25.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const ku="modulepreload",Su=function(e){return"/hsl-3d/"+e},S1={},P0=function(t,o,n){let a=Promise.resolve();if(o&&o.length>0){let r=function(c){return Promise.all(c.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=r(o.map(c=>{if(c=Su(c),c in S1)return;S1[c]=!0;const f=c.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":ku,f||(h.as="script"),h.crossOrigin="",h.href=c,l&&h.setAttribute("nonce",l),document.head.appendChild(h),f)return new Promise((u,p)=>{h.addEventListener("load",u),h.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return a.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})},A1=36e5,Au=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let P1;const wa=new Map;function _c(e){const t=Math.floor(e/A1);if(!wa.has(t)){P1??(P1=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"}));let o,n;for(const a of P1.formatToParts(t*A1))a.type==="weekday"&&(o=Au.indexOf(a.value)),a.type==="hour"&&(n=Number(a.value));wa.size>=24&&wa.delete(wa.keys().next().value),wa.set(t,{hour:t,day:o,h:n})}return wa.get(t)}function Pu(e){const{h:t}=_c(e),o=n=>String(n).padStart(2,"0");return o(t)+":"+o(Math.floor(e/6e4)%60)+":"+o(Math.floor(e/1e3)%60)}function Z2(e){for(const t of e)wa.set(t.hour,t)}const Tl=[];function C0(e){let t=!0;function o(){t&&(e(),t=!1)}return Tl.push(o),o}function K2(){if(!Tl.length)return;const e=()=>{Tl.shift()(),K2()};globalThis.requestIdleCallback?requestIdleCallback(e,{timeout:100}):setTimeout(e,0)}const j={value:!1};class Cu extends Jt{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const mt=new Cu;let Il=0;function Q2(){Il++}mt.addEventListener("childadded",Q2);mt.addEventListener("childremoved",Q2);let Nt;function Tu(){const e=new Yt(1,1,{depthTexture:new b0(1,1,M0),minFilter:k1,magFilter:k1}),t=new J;t.setAttribute("position",new $([-1,-1,0,3,-1,0,-1,3,0],3));const o=new fe(t,new G({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform sampler2D image;
    uniform highp sampler2D depths;
    void main(){
      ivec2 at=ivec2(gl_FragCoord.xy);
      gl_FragDepth=texelFetch(depths,at,0).r;
      gl_FragColor=texelFetch(image,at,0);
    }`,depthFunc:su}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new ke,view:new ke,stamp:-1/0}}function J2(e,t,o,n,a=null){Nt||(Nt=Tu(),t.add(Nt.copy));const{copy:i,target:r,projection:s,view:l}=Nt,{width:c,height:f}=e.domElement;if(Nt.full!==a||Nt.day!==j.value||Nt.version!==Il||r.width!==c||r.height!==f||!s.equals(o.projectionMatrix)||!l.equals(o.matrixWorldInverse)||n-Nt.stamp>=490){r.setSize(c,f),Nt.full=a,Nt.day=j.value,Nt.stamp=n,Nt.version=Il,s.copy(o.projectionMatrix),l.copy(o.matrixWorldInverse);const d=i.material.uniforms;try{e.setRenderTarget(a||r),e.render(mt,o),a&&(e.setRenderTarget(r),d.image.value=a.texture,d.depths.value=a.depthTexture,i.visible=!0,e.render(i,o))}finally{e.setRenderTarget(a),i.visible=!1,d.image.value=r.texture,d.depths.value=r.depthTexture,i.material.uniformsNeedUpdate=!0}}mt.visible=!1,i.visible=!0;try{e.render(t,o)}finally{mt.visible=!0,i.visible=!1}}const e3="/detail-index.pack";function Iu(e){return typeof e=="string"&&(e.startsWith("/city/walls/")||e.startsWith("/city/openings/")||e.startsWith("/roofs/survey/")||e.startsWith("/city/detail/")&&!e.endsWith(".json"))}function _u(e,t){let o;return function(){return o??(o=t(e3).then(async a=>{if(!a.ok)throw Error("Detail index HTTP "+a.status);const i=await a.json();Object.assign(e,i)}).catch(a=>{throw o=void 0,a}))}}var B2;const Si=((B2=Vt)==null?void 0:B2[e3])&&_u(Vt,we);function Lu(){Si==null||Si().catch(()=>{})}function ds(e){return!Vt||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(Vt[e]??e.slice(1))}let t3=!0;queueMicrotask(()=>{t3=!1});async function we(e,t){var a,i;t3&&await Promise.resolve(),Si&&!Vt[e]&&Iu(e)&&((a=t==null?void 0:t.signal)==null||a.throwIfAborted(),await Si(),(i=t==null?void 0:t.signal)==null||i.throwIfAborted());const o=ds(e),n=await globalThis.fetch(o,t);return!Vt||!n.ok||o===e||!o.endsWith(".pack")?n:new Response(n.body.pipeThrough(new DecompressionStream("gzip")))}const hr=10.68,Fu=[[9.71,172],[92.72,167.45],[94.76,204.78]];function Ru(e){let t=0;for(let o=0;o<e.length;o+=15){if(e[o]<9.6||e[o]>95||e[o+2]<167||e[o+2]>205)continue;let n=0,a=-1,i=-1;for(let l=o;l<o+15;l+=5){const c=Fu.findIndex(([f,d])=>Math.abs(e[l]-f)<.03&&Math.abs(e[l+2]-d)<.03);if(c<0){n=0;break}n|=1<<c;for(let f=o;f<o+15;f+=5)e[l+1]<4&&Math.abs(e[f+1]-25.86)<.05&&Math.abs(e[l]-e[f])<.01&&Math.abs(e[l+2]-e[f+2])<.01&&(a=l,i=f)}if(n!==3&&n!==6||a<0)continue;const r=(e[i+3]-e[a+3])/(e[i+1]-e[a+1]),s=(e[i+4]-e[a+4])/(e[i+1]-e[a+1]);for(let l=o;l<o+15;l+=5)e[l+1]>=4||(e[l+3]+=r*(hr-e[l+1]),e[l+4]+=s*(hr-e[l+1]),e[l+1]=hr);t++}return t}const Du=`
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
}`;function o3(e,t){let o=0;for(let n=0;n<e.length;n+=8){const a=n+t,i=e[a],r=e[a+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(n!==o&&e.copyWithin(o,n,n+8),o+=8)}return e.subarray(0,o)}const W0=e=>Math.abs(Math.sin(e)*43758.5453)%1;function Eu(e,t,o){return[W0(e*7+t*13+o*2),.21+.65*W0(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),W0(o*7+e*3)]}const Na={paneImage:{value:null},panePlane:{value:new Pt},paneRect:{value:new Pt}},hs=`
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
`;function ta(e,t,o,n,a,i,r,s=1){const l=Math.hypot(o,n);o/=l,n/=l;const c=e*n-t*o;return{nx:o,nz:n,offset:e*o+t*n,left:c-a/2,right:c+a/2,bottom:i,top:r,density:s}}function Ha(e,t,o,n,a,i,r){const s=Math.sin(i),l=Math.cos(i);return ta(e+r*s,t+r*l,s,l,o,n,a,.72)}const Uu=[Ha(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),Ha(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),Ha(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),Ha(140.26,395.51,11.12,8.02,19.01,.054,1.05),Ha(177.3,382.35,35,4.57,13.95,.054,.4445),Ha(107.08,386.46,27.56,5,13.35,.054,.2805),ta(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],_l=new Map;function qi(e,t){t!=null&&t.length?_l.set(e,t):_l.delete(e)}function ju(e){const t=new Map;for(let n=0;n<e.length;n+=8){const[,a,i,r,s,l,c,f]=e.subarray(n,n+8),d=ta(a+.048*s,r+.048*l,s,l,c,i-f/2,i+f/2),h=Math.round(d.nx*2e3)+":"+Math.round(d.nz*2e3)+":"+Math.round(d.offset*10),u=t.get(h);if(!u){d.area=c*f,t.set(h,d);continue}u.left=Math.min(u.left,d.left),u.right=Math.max(u.right,d.right),u.bottom=Math.min(u.bottom,d.bottom),u.top=Math.max(u.top,d.top),u.area+=c*f}const o=[...t.values()];for(const n of o)n.density=Math.min(.83,n.area/((n.right-n.left)*(n.top-n.bottom)));return o}const a3=new Fo,Wr=new ke,On=new R,xo=new Float64Array(24),qu=new Float64Array(24);function Vu(e){Wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a3.setFromProjectionMatrix(Wr)}function Bu(e,t){const{nx:o,nz:n,offset:a,left:i,right:r,bottom:s,top:l}=e,c=o*t.x+n*t.z-a;if(c<.38||c>104)return 0;const f=t.x*n-t.z*o;if(f<i-105||f>r+105||t.y>l+78)return 0;let d=xo,h=qu,u=8;xo[0]=xo[6]=i,xo[2]=xo[4]=r,xo[1]=xo[3]=s,xo[5]=xo[7]=l;for(const y of a3.planes){const g=y.normal,x=g.x*n-g.z*o,w=y.constant+a*(g.x*o+g.z*n);let b=0,z=d[u-2],M=d[u-1],S=x*z+g.y*M+w;for(let k=0;k<u;k+=2){const P=d[k],T=d[k+1],C=x*P+g.y*T+w;if(S<0!=C<0){const I=S/(S-C);h[b++]=z+I*(P-z),h[b++]=M+I*(T-M)}C>=0&&(h[b++]=P,h[b++]=T),z=P,M=T,S=C}if(b<6)return 0;u=b;const A=d;d=h,h=A}let p=0,m,v;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let y=0;y<=u;y+=2){const g=d[y%u],x=d[y%u+1];On.set(o*a+n*g,x,n*a-o*g).applyMatrix4(Wr),y&&(p+=m*On.y-v*On.x),m=On.x,v=On.y,e.lo=Math.min(e.lo,g),e.hi=Math.max(e.hi,g),e.min=Math.min(e.min,x),e.max=Math.max(e.max,x)}return Math.abs(p)*.125*e.density*(1-Le.smoothstep(c,65,104))}function Nu(e,t,o,n){const{nx:a,nz:i,offset:r}=o,s=a*t.x+i*t.z-r,l=t.x*i-t.z*a;e.position.set(t.x-2*s*a,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-a,-i),0);const c=.11+.06*(o.hi-o.lo),f=.11+.06*(o.max-o.min),d=o.lo-c,h=o.hi+c,u=o.max+f,p=o.min-f;n.set(d,p,1/(h-d),1/(u-p)),e.near=s+.21,e.far=s+480;const m=e.near/s;e.projectionMatrix.makePerspective((l-h)*m,(l-d)*m,(u-t.y)*m,(p-t.y)*m,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const ur=new Ac,C1=new R;let Ll,yo,$0,T1=-1/0,I1=-1/0,_1=-1/0;const pr=new Pt,n3=new Pt,L1=new Fo;let Ai=!1;function Wu(e,t,o,n){var g;Ai=!1;const{panePlane:a}=Na,i=e.position,r=Ve(),s=Math.min(60,n-_1);_1=n;const l=a.value.w;if(pr.copy(a.value).w=0,t>155||i.y>94||o<.69){yo=null;return}Vu(e);let c=0,f=0,d;function h(x){for(const w of x){const b=Bu(w,i),z=b*(w===yo?1.26:1);w===yo&&(f=b),z>c&&(c=z,d=w)}}h(Uu);for(const[x,w]of _l)x.visible&&((g=x.parent)!=null&&g.visible)&&h(w);const u=r?.065:.018;if(c<u){yo=null;return}if(d!==yo&&f>u&&$0===j.value&&l>.03){pr.w=Math.max(0,l-s/92);return}const p=d;p!==yo&&(I1=n-(yo?0:136));const m=p!==yo||$0!==j.value,y=C1.distanceToSquared(i)<4e-4?r?82:32:r?32:12;return(m||n-T1>=y)&&(yo=p,$0=j.value,T1=n,C1.copy(i),Nu(ur,i,p,n3),L1.setFromProjectionMatrix(Wr.multiplyMatrices(ur.projectionMatrix,ur.matrixWorldInverse)),Ai=!0,Ll??(Ll=new Yt(r?320:640,r?192:384,{minFilter:Lt}))),pr.set(p.nx,p.nz,p.offset,Le.smoothstep(c,u,u*2.7)*Le.smoothstep(n-I1,0,136)),Ai?L1:null}function $u(e,t){const{paneImage:o,panePlane:n,paneRect:a}=Na;if(Ai){Ai=!1,n.value.w=0,a.value.copy(n3);const i=e.getRenderTarget();o.value=null;try{e.setRenderTarget(Ll),e.render(t,ur)}finally{e.setRenderTarget(i),o.value=Ll.texture}}n.value.copy(pr)}const Mt=new Pc(-1,1,1,-1,.5,2400),i3=new R(.72,1,.54).normalize();Mt.position.copy(i3);Mt.lookAt(0,0,0);Mt.layers.set(1);const Gu=new Cc({side:Oe,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),pe={sunDepth:{value:null},sunMatrix:{value:new ke},sunParams:{value:new R(0,0,0)}},ge=`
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
`;let Xa,Fl=!0,F1,R1,Hn;const Ya=new R,Ou=Mt.quaternion.clone().invert();function ra(){Fl=!0}function Hu(e,t,o,n,a,i=!1){const r=pe.sunParams.value;if(r.z=j.value?1-Le.smoothstep(a,850,1550):0,!r.z||i&&Xa&&Hn)return;if(!Xa){const v=Ve()?1024:2048,y=new b0(v,v,M0);y.compareFunction=W2,y.magFilter=y.minFilter=Lt,Xa=new Yt(v,v,{format:Bn,depthTexture:y}),r.x=1/v}const s=a<86||Hn===160&&a<116,l=a>440||Hn===1024&&a>=300,c=s?160:l?1024:448,f=c/8;Ya.set(o,18,n).applyQuaternion(Ou);const d=Math.round(Ya.x/f)*f,h=Math.round(Ya.y/f)*f;if(!Fl&&F1===d&&R1===h&&Hn===c)return;Fl=!1,F1=d,R1=h,Hn=c,Ya.set(d,h,Ya.z).applyQuaternion(Mt.quaternion),Mt.position.copy(Ya).addScaledVector(i3,1200),Mt.left=Mt.bottom=-c/2,Mt.right=Mt.top=c/2,Mt.updateProjectionMatrix(),Mt.updateMatrixWorld(),r.y=c/Xa.width*1.35,pe.sunMatrix.value.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse);const u=e.getRenderTarget(),p=t.overrideMaterial,m=t.background;try{t.background=null,t.overrideMaterial=Gu,e.setRenderTarget(Xa),e.render(t,Mt)}finally{e.setRenderTarget(u),t.overrideMaterial=p,t.background=m}pe.sunDepth.value=Xa.depthTexture}const Xo=96;function Xu(e,t=5,o){const n=e.length/t,a=new Float32Array(Math.ceil(n/Xo)*6);for(let i=0,r=0;i<n;i+=Xo){let s=1/0,l=1/0,c=1/0,f=-1/0,d=-1/0,h=-1/0;for(let u=i,p=Math.min(i+Xo,n);u<p;u++){const m=u*t;s=Math.min(s,e[m]),f=Math.max(f,e[m]),l=Math.min(l,e[m+1]),d=Math.max(d,e[m+1]),c=Math.min(c,e[m+2]),h=Math.max(h,e[m+2])}a[r++]=s-.1,a[r++]=l-.1,a[r++]=c-.1,a[r++]=f+.1,a[r++]=d+.1,a[r++]=h+.1}return a}const s3=new Fo,D1=new ke;function Vi(e,t){const o=s3.planes;for(let n=0;n<6;n++){const a=o[n],i=a.normal;if(i.x*e[t+(i.x>0?3:0)]+i.y*e[t+(i.y>0?4:1)]+i.z*e[t+(i.z>0?5:2)]+a.constant<0)return!1}return!0}function Ps(e,t){if(!(e!=null&&e.length))return t;let o=0,n=e.length;for(;o<n;){const r=o+n>>>1;e[r][0]<t?o=r+1:n=r}if(!o)return t;const[,a,i]=e[o-1];return i+Math.max(0,t-a)}const Lc=16,Io=Lc*6;function Yu(e){const t=new Float32Array(Math.floor(e.length/Io)*6);for(let o=0,n=0;n<t.length;o+=Io,n+=6)for(let a=0;a<3;a++){let i=e[o+a],r=e[o+a+3];for(let s=o+a+6;s<o+Io;s+=6)i=Math.min(i,e[s]),r=Math.max(r,e[s+3]);t[n+a]=i,t[n+a+3]=r}return t}function E1(e,t,o,n){for(;o<n;)if(o%Io===0&&o+Io<=n&&!Vi(t,o/Lc))o+=Io;else{if(Vi(e,o))break;o+=6}return o}function U1(e,t,o,n){for(;o>n;)if(o%Io===0&&o-Io>=n&&!Vi(t,o/Lc-6))o-=Io;else{if(Vi(e,o-6))break;o-=6}return o}function T0(e,t,o){const n=e.geometry,a=Yu(t),i=288,r=new Uint32Array(2*(1+Math.floor(t.length/i)));let s,l;e.onBeforeRender=function(c,f,d){var g;o==null||o(c,f,d),l=0,s=n.drawRange.count;const h=Math.min(s,((g=n.index)==null?void 0:g.count)??n.attributes.position.count);if(!h)return;D1.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),s3.setFromProjectionMatrix(D1.multiply(this.matrixWorld));const u=E1(t,a,0,t.length);let p=t.length;if(u===p){n.setDrawRange(0,0);return}p=U1(t,a,p,u+6);let m=u?Ps(n.userData.hidden,u/6*Xo):0;const v=p===t.length?h:Ps(n.userData.hidden,p/6*Xo),y=n.userData.hidden;for(let x=u+i;x<p-6;x+=i){if(Vi(t,x))continue;const w=E1(t,a,x+6,p),b=U1(t,a,x,u);if(x=w,w-b<i)continue;const z=Ps(y,b/6*Xo),M=Ps(y,w/6*Xo);M-z<i/6*Xo||(z>m&&(r[l++]=m,r[l++]=z-m),m=M)}(!l||v>m)&&(r[l++]=m,r[l++]=v-m),n.setDrawRange(r[0],r[1])},e.onAfterRender=function(c,f,d,h,u,p){try{for(let m=2;m<l;m+=2)n.setDrawRange(r[m],r[m+1]),c.renderBufferDirect(d,f,n,u,this,p)}finally{n.setDrawRange(0,s)}}}const r3="17-74617-37940",oa=.04933181,aa=.99878245,l3=234.87806,c3=727.2268,mr=(e,t)=>[l3+aa*e+oa*t,c3-oa*e+aa*t];function Zu(e){for(let o=420;o<510;o+=5){const[n,a,i]=e.subarray(o,o+3);if(Math.abs((n-l3)*oa+(i-c3)*aa)>.01||Math.min(Math.abs(a-31.193),Math.abs(a-5.11))>.003)return!1}for(let o=420;o<510;o+=5)e[o+1]>10.63||(e[o+3]+=(.36437428-e[o+3])*(10.63-e[o+1])/(31.193-e[o+1]),e[o+1]=10.63);return!0}function Ku(e){let t=0;for(let o=0;o<e.length;o+=15){let n=!0;for(let a=o;a<o+15;a+=5){const i=e[a]-219.56,r=e[a+2]-399.54,s=i*.99832-r*.05784,l=i*.05784+r*.99832;if(Math.abs(Math.abs(s)-3.98)>.05||Math.abs(Math.abs(l)-3.99)>.05||e[a+1]>6.02){n=!1;break}}if(n){t++;for(let a=0;a<3;a++)e[o+5+a]=e[o+10+a]=e[o+a]}}return t}function Qu(e){const t=new Map,o=[];function n(a){for(;a.parent;)a=a.parent;return a}for(let a=0;a<e.length;a+=15){const i=e[a+3],r=e[a+4];if(i<0||i!==e[a+8]||i!==e[a+13]||r!==e[a+9]||r!==e[a+14])continue;const s=e[a+5]-e[a],l=e[a+7]-e[a+2],c=e[a+6]-e[a+1],f=e[a+10]-e[a],d=e[a+12]-e[a+2],h=e[a+11]-e[a+1];if(Math.abs(s*d-l*f)>.16*Math.hypot(c*d-l*h,s*h-c*f))continue;let u={min:1/0,max:-1/0,size:1};for(let p=a;p<a+15;p+=5){const m=[i,r,e[p],e[p+1],e[p+2]].join(","),v=t.get(m);if(v){let y=n(v);y!==u&&(u.size<y.size&&([u,y]=[y,u]),y.parent=u,u.size+=y.size,u.min=Math.min(u.min,y.min),u.max=Math.max(u.max,y.max))}u.min=Math.min(u.min,e[p+1]),u.max=Math.max(u.max,e[p+1]),t.set(m,u)}o.push({i:a,a:u})}for(const{i:a,a:i}of o){const{min:r,max:s}=n(i);if(!(s-r<3))for(let l=a;l<a+15;l+=5)e[l+3]=-1-e[l+3],e[l+4]=(e[l+1]-r)/(s-r)}}function Ju(e,t=!1){const o=t?new Int8Array(e.length/5*4):new Float32Array(e.length/5*3),n=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let s=0,l=0;s<e.length;s+=15){const c=e[s+5]-e[s],f=e[s+6]-e[s+1],d=e[s+7]-e[s+2],h=e[s+10]-e[s],u=e[s+11]-e[s+1],p=e[s+12]-e[s+2],m=f*p-d*u,v=d*h-c*p,y=c*u-f*h,g=Math.sqrt(m*m+v*v+y*y)||1,x=t?Math.round(127*m/g):m/g,w=t?Math.round(127*v/g):v/g,b=t?Math.round(127*y/g):y/g;for(let z=s;z<s+15;z+=5){o[l++]=x,o[l++]=w,o[l++]=b,t&&l++;for(let M=0;M<3;M++)n[M]=Math.min(n[M],e[z+M]),a[M]=Math.max(a[M],e[z+M])}}const i=n.map((s,l)=>(s+a[l])*.5);let r=0;for(let s=0;s<e.length;s+=5){const l=e[s]-i[0],c=e[s+1]-i[1],f=e[s+2]-i[2];r=Math.max(r,l*l+c*c+f*f)}return{normals:o,min:n,max:a,center:i,radius:Math.sqrt(r)}}async function e4({source:e,key:t,centre:o}){const n=new Float32Array(await e.arrayBuffer());Qu(n);const a=t===r3&&Zu(n);return o&&Ku(n),t==="17-74616-37937"&&Ru(n),{vertices:n,boxes:Xu(n),bookshop:a,...Ju(n)}}let Za,t4=0,G0=!1;const Ka=new Map;function Ro(e,t={},o){async function n(){const a=o&&await e4(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:a}:i}return G0||typeof Worker>"u"?n():new Promise((a,i)=>{const r=()=>n().then(a,i);if(!Za){try{Za=new Worker(new URL("/hsl-3d/assets/decode-map.worker-S-QI63Ep.js",import.meta.url),{type:"module"})}catch{G0=!0,r();return}Za.onmessage=({data:{id:l,image:c,mesh:f,error:d}})=>{const h=Ka.get(l);Ka.delete(l),d?h.reject(new Error(d)):h.resolve(f?{image:c,mesh:f}:c)},Za.onerror=()=>{G0=!0,Za.terminate();for(const l of Ka.values())l.fallback();Ka.clear()}}const s=++t4;Ka.set(s,{resolve:a,reject:i,fallback:r});try{Za.postMessage({id:s,source:e,options:t,page:o})}catch{Ka.delete(s),r()}})}async function f3(e,t){const o=await we(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const n=await Ro(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(n.close(),t.throwIfAborted()),n}function j1(e,t){const{width:o,height:n}=t;e.drawImage(t,0,0);const{data:a}=e.getImageData(0,0,o,n);for(let i=0;i<a.length;i+=4){const r=a[i],s=a[i+2],l=Math.min(1,Math.max(0,(r-s-20)/61));a[i+3]=l*Math.max(0,r-157)*2.6}return{data:new Uint8Array(a.buffer),width:o,height:n}}function o4(){var f,d,h;const e=new io(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Nn,e.magFilter=Lt,e.needsUpdate=!0;const t="/facades.webp",o="/facades-small.webp";let n=!1,a=0,i;const r=(d=(f=globalThis.document)==null?void 0:f.getElementById)==null?void 0:d.call(f,"city"),s=e.image;function l(u,p){u.width<=e.image.width||(e.dispose(),i=p,e.image=u,e.source.dataReady=!0,e.needsUpdate=!0)}r&&typeof createImageBitmap=="function"&&(e.onUpdate=()=>{!i||e.image===s||(e.image.data=null,e.source.dataReady=!1)},r.addEventListener("webglcontextlost",()=>e.dispose()),r.addEventListener("webglcontextrestored",async()=>{if(e.image.data||!i)return;const u=i;e.image=s,e.source.dataReady=!0,e.needsUpdate=!0;try{const p=await createImageBitmap(u);try{const m=new OffscreenCanvas(p.width,p.height);l(j1(m.getContext("2d"),p),u)}finally{p.close()}}catch{if(i!==u)return;n=!1,a=0,e.userData.upgrade()}}));function c(u){function p(){u===o?e.userData.upgrade():(n=!1,a=performance.now()+3e4)}function m(){new ru().load(ds(u),v=>{const y=document.createElement("canvas");y.width=v.width,y.height=v.height,l(j1(y.getContext("2d"),v))},void 0,p)}if(typeof OffscreenCanvas>"u")return m();we(u).then(v=>v.blob()).then(v=>{const y=new Worker(new URL("/hsl-3d/assets/facade.worker-BA0LPYwI.js",import.meta.url),{type:"module"});y.onmessage=({data:g})=>{y.terminate(),g?l(g,v):m()},y.onerror=()=>{y.terminate(),m()},y.postMessage(v)}).catch(m)}return e.userData.upgrade=()=>{n||performance.now()<a||(n=!0,c(t))},(h=Vt)!=null&&h[o]&&Ve()?c(o):e.userData.upgrade(),e}const xe=`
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
`,Ge={value:0},Pa={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new Pt)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function a4(e,t,o,n){let a=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,n-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(Pa.ferries.value[a].set(i.x,i.z,-Math.sin(r),Math.cos(r)),Pa.bends.value[a]=i.bend||0,Pa.speeds.value[a]=Le.smoothstep(i.speed||0,.35,5.6),++a===4)break}Pa.boatCount.value=a}const kn={cloudDome:{value:null},domeReady:{value:!1}},I0=`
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
`,n4=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${I0}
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
`;async function i4(){try{return await new Promise((e,t)=>{const o=new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"});o.onmessage=({data:n})=>e(n),o.onerror=o.onmessageerror=()=>{o.terminate(),t(Error("Sea worker unavailable"))}})}catch{const e=await we("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function s4(e){const t=new io(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=To,t.generateMipmaps=!0,t.anisotropy=Ve()?1:2,t.magFilter=Lt,t.minFilter=Nn,t.needsUpdate=!0,Pa.waveField.value=t,i4().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let n=8125;for(let s=0;s<o.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,o[s]=n>>>24;const a=new io(o,256,256,Bn);a.wrapS=a.wrapT=To,a.generateMipmaps=!0,a.magFilter=Lt,a.minFilter=lu,a.needsUpdate=!0;const i=Ve();f3(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new Bt(s);l.wrapS=To,l.needsUpdate=!0,kn.cloudDome.value=l,kn.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new fe(new ze(2,2),new G({depthWrite:!1,uniforms:{daylight:j,waveTime:Ge,...kn,weather:{value:a}},vertexShader:`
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
      ${xe}
      ${I0}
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
      }`}));r.renderOrder=100,r.frustumCulled=!1,r.onBeforeRender=()=>{Ge.value=performance.now()*.001},e.add(r)}const Pi=[];let d3=-1/0,q1=-1/0,V1=-1/0;function Fc(e){d3=e+85}function Zt(e=performance.now()){return e<d3}function r4(e=performance.now()){return _0(e)||Zt(e)&&e<V1?!0:(V1=e+330,!1)}function Rl(e){if(_0(e)||Zt(e)&&e-q1<Pi[0].interval){requestAnimationFrame(Rl);return}q1=e,Pi.shift().resolve(),Pi.length&&requestAnimationFrame(Rl)}function et(e=125){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(t=>{Pi.push({resolve:t,interval:e}),Pi.length===1&&requestAnimationFrame(Rl)})}let Rc=-1/0,Bi=-1/0;function h3(e){Fc(e),e-Bi>120&&(Rc=e),Bi=e}function _0(e=performance.now()){return e-Bi<100&&e-Rc<720}function L0(e=performance.now()){return e-Bi<2800}function l4(e=performance.now()){return e-Bi<620&&e-Rc<1450}function c4(){const e=[],t=[],o=[];for(const[r,s,l,c]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[f,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(f*r,d*s,l),t.push(c);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,c=r*4+(s+1)%4;o.push(l,c,c+4,l,c+4,l+4)}const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(n,n+1,n+2,n,n+2,n+3);const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(a,a+1,a+2,a,a+2,a+3);const i=new J;return i.setAttribute("position",new $(e,3)),i.setAttribute("part",new $(t,1)),i.setIndex(o),i}const u3=c4(),p3=`
 uniform bool daylight;
 attribute float part;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec3 variation;
 flat varying float beam;
 ${xe}
 ${ge}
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
 }`,m3=`
 uniform sampler2D facades,horizon;
 uniform vec2 origin;
 uniform bool daylight;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec3 variation;
 flat varying float beam;
 ${xe}
 ${hs}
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
 }`;let Cs;function f4(){return Cs||(Cs=new Se(u3,new G({vertexShader:p3,fragmentShader:m3,transparent:!0,depthWrite:!1}),1),Cs.setColorAt(0,new Ie)),Cs}function d4(e,t,o){const n=new G({uniforms:{daylight:j,...pe,...Na,facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:p3,fragmentShader:m3}),a=new Se(u3,n,e.length/8);return a.name="Recessed windows",a.renderOrder=-2,v3(a,e,o),a}function v3(e,t,o){let n=0;const a=o?new Float32Array(t.length):t,i=new ke,r=new Ie;for(let s=0;s<t.length;s+=8){const[,l,c,f,d,h,u,p]=t.subarray(s,s+8);o&&(l-o.x)**2+(f-o.z)**2>21025||(o&&a.set(t.subarray(s,s+8),n*8),i.set(h*u,0,d,l,0,p,0,c,-d*u,0,h,f,0,0,0,1),e.setMatrixAt(n,i),r.fromArray(Eu(l,c,f)),e.setColorAt(n++,r))}e.count=n,e.visible=n>0,e.boundingSphere=null;for(const s of[e.instanceMatrix,e.instanceColor])!s||!n||(s.clearUpdateRanges(),s.addUpdateRange(0,n*s.itemSize),s.needsUpdate=!0);qi(e,ju(a.subarray(0,n*8))),o&&(e.userData.center={x:o.x,z:o.z})}function g3(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.panes&&(qi(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}function x3(e,t,o){var s;if(t>131){g3(e);return}const n=e.userData.windowJob;if(n){const l=(s=n.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&v3(n.panes,n.data,o);return}if(t>98)return;const a=e.userData.windowJob={controller:new AbortController},i=a.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;we("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)){if(l.byteLength%32)throw Error("Invalid opening records");await et(),!i.aborted&&(a.data=new Float32Array(l),e.name==="17-74616-37937"&&(a.data=o3(a.data,1)),a.panes=d4(a.data,r,o),e.add(a.panes))}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function h4(){const e=new Map;function t(o,n,a,i){let r=e.get(o);if(!r){r=document.createElement("canvas"),r.width=Math.ceil(n*2),r.height=a*2;const s=r.getContext("2d");s.setTransform(2,0,0,2,r.width/2,a),i(s),e.size>=80&&e.delete(e.keys().next().value),e.set(o,r)}return r}return{regional(o,n,a,i){const r=t("r"+i,10,10,s=>{s.fillStyle=i,s.strokeStyle="white",s.beginPath(),s.arc(0,0,3.5,0,2*Math.PI),s.fill(),s.stroke()});o.drawImage(r,n-5,a-5,10,10)},dot(o,n,a,i){const r=t(i,42,42,s=>{s.fillStyle=s.shadowColor=i,s.shadowBlur=14,s.beginPath(),s.arc(0,0,4,0,7),s.fill(),s.shadowBlur=0,s.fillStyle="white",s.beginPath(),s.arc(0,0,2,0,7),s.fill()});o.drawImage(r,n-21,a-21,42,42)},badge(o,n,a,i,r,s,l,c){const f=r+(s?"s":"n")+(l?"r":"l")+c,d=t(f,2*i+36,64,h=>{h.shadowColor="#030819",h.shadowBlur=l?4:12,h.shadowOffsetY=4,h.beginPath(),h.roundRect(-i,-13,i*2,26,9),h.fillStyle=s?r:"#091526",h.fill(),h.shadowBlur=h.shadowOffsetY=0,h.strokeStyle=s?"white":r,h.lineWidth=1.6,h.stroke(),h.fillStyle=s?"#071221":"white",h.textAlign="center",h.textBaseline="middle",h.font="bold 14px Arial",h.fillText(c,0,1)});o.drawImage(d,n-d.width/4,a-32,d.width/2,64)}}}const gi=[0,-18,18,-34,34],Ts=new Uint32Array(gi.length);function u4(e,t){Ts.fill(0);for(const n of t){if(Math.abs(n.x-e.x)>=55)continue;const a=n.y-e.y;if(!(Math.abs(a)>=46))for(let i=0;i<gi.length;i++)Math.abs(a-gi[i])<12&&Ts[i]++}let o=0;for(let n=1;n<gi.length;n++)Ts[n]<Ts[o]&&(o=n);return gi[o]}function p4(e,t,o,n,a,i){for(const l of e)if(Math.abs(l.x-o)<a+52&&Math.abs(l.y-n)<24)return!0;const r=a+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-n)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}cu.setURLModifier(ds);"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{setTimeout(()=>{var e;return(e=navigator.serviceWorker.controller)==null?void 0:e.postMessage({type:"retain-opening"})},3500)},{once:!0}),setTimeout(()=>navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e)),0));function m4(e,t,o){const a=Math.floor(e/1216),i=Math.floor(t/1216),r=e-a*1216,s=t-i*1216,l=(h,u)=>"/ortho/"+(9327+h)+"-"+(4742+u)+".webp",c=o>=610?[l(a,i)]:[],f=Math.min(r,1216-r),d=Math.min(s,1216-s);return Math.min(f,d)<280&&Math.min(f,d)>55&&c.push(f<d?l(a+(r<608?-1:1),i):l(a,i+(s<608?-1:1))),c}let B1,N1=0,O0=!1;function v4(e,t,o,n){var r;const a=navigator.connection;if(O0||N1>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||a!=null&&a.saveData||a!=null&&a.effectiveType&&a.effectiveType!=="4g"||a!=null&&a.downlink&&a.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if(B1!==i){B1=i;return}O0=!0,window.requestIdleCallback(s=>{var l;if(O0=!1,!(s.timeRemaining()<4||!n()))for(const c of m4(e,t,o)){const f=ds(c);if(!(!f.startsWith("/hsl-3d/data/")||W1.has(f))){W1.add(f),N1++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:f});break}}})}const W1=new Set;function Kt(e,t,o,n){return e<t+(o?n:0)}function g4(e,t,o,n){return o&&Kt(e,n?105:63,t===2,14)?2:Kt(e,302,t>0,60)?1:0}function x4(e,t,o){const n=e.x-t.x*o,a=e.z-t.y*o;return Math.hypot(Math.max(-n,n-o,0),Math.max(-a,a-o,0))}function y3(e,t,o){let n=e.size-t.size;if(!(n<=0)){for(const a of e.keys())if(!t.has(a)&&(o(a),--n===0))break}}function y4(e,t,o,n,a){const i=Math.hypot(a.x-t,a.z-o),r=Math.sqrt(Math.max(0,n*n-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,n)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(a.x-t)*l,e.z=o+(a.z-o)*l,e.range=n+(Math.min(n,r*2+35)-n)*l,e}function w4(e){const t=e?.77:1;let o=t,n=0,a=0,i=0,r=0,s,l=12e3;return{ceiling:t,sample(c,f=!1){const d=c-s;return s=c,f||!(d>0)||d>350?(i=a=n=r=0,o):(r+=d,i++,d>25&&a++,r<850||(a>=Math.max(4,i*.09)?(o=Math.max(.55,o-(a>i*.35?.15:.08)),n<3e3&&(l=Math.min(45e3,l*1.5)),n=0):(n=a<=1?n+r:0,n>=l&&o<t&&(o=Math.min(t,o+.05),n=0)),i=a=r=0),o)}}}function b4(){let e,t=0,o=1e3/60;return(n,a)=>{const i=n-e;if(e=n,!a||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function M4(e){let t=0,o=0,n=0;return{wake(a){t=a+1300,n<30&&(o=0)},rate(a,i,r){return i||a<t?60:r>3900?8:!e&&r<110?60:r<500?30:e?10:12},ready(a,i){const r=1e3/i;return n!==i&&(o=0),n=i,a+1<o?!1:(o=(a-o>r?a:o)+r,!0)}}}const z4=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],k4=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let $1,H0,G1;function w3(e=Date.now()){const t=Math.floor(e/36e5);return t!==$1&&(H0=O1(t),G1=O1(t+1),$1=t),H0+(G1-H0)*(e/36e5-t)}function O1(e){const{day:t,h:o}=_c(e*36e5);return(t===6||t===0?k4:z4)[o]}function $r(e){return(e+.5)*.618033988749895%1}function Gr(e){const t=globalThis.__hslBoot,o=ds(e),n=t==null?void 0:t.get(o);return n&&t.delete(o),n}async function b3(e){const t=await Gr(e);if(t)return t;const o=await we(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Ca=1216,Qt=16,Fe=Ca/Qt,ko=Fe+1;function S4(e,t,o){const n=new Float32Array(ko*ko);for(let a=0;a<ko;a++)for(let i=0;i<ko;i++)n[a*ko+i]=o(e*Ca+Qt*i,t*Ca+Qt*a);return n}function H1(e,t,o,n,a){return e+(t-e)*n+(o-e)*a}function A4(e,t,o){const n=Math.min(Fe,Math.max(0,t/Qt)),a=Math.min(Fe,Math.max(0,o/Qt)),i=Math.min(Fe-1,Math.floor(n)),r=Math.min(Fe-1,Math.floor(a)),s=r*ko+i,l=n-i,c=a-r;return l+c<=1?H1(e[s],e[s+1],e[s+ko],l,c):H1(e[s+ko+1],e[s+ko],e[s+1],1-l,1-c)}const mo=40*Fe+1,Ni=32*Fe+1;function X0(e){const t=new Int8Array(e),o=new Int16Array(Ni*mo);let n=0;for(let i=0;i<Ni;i++){let r=0,s=0;for(let l=i*mo;l<(i+1)*mo;l++){const c=i?o[l-mo]:0;let f=t[n++];f===-128&&(f=t[n++]&255|t[n++]<<8),r=o[l]=r+c-s+f,s=c}}if(n!==t.length)throw Error("Unexpected elevation grid size");const a=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)a.set(r+","+i,M3(o,r,i));return{heights:o,regions:a}}const Rn=Fe*8/4;function M3(e,t,o,n){const a=Rn+1,i=new Float32Array(a*a);if(!e&&!n)return i.fill(-2);const r=(t+23)*Fe,s=(o+22)*Fe,l=new Int16Array(a+1);l.fill(32767);for(let c=-1;c<a;c++){const f=s+c*4,d=Math.max(f,0),h=Math.min(Ni-1,f+4);let u=32767;for(let p=-1;p<a;p++){const m=r+p*4,v=Math.max(m,0),y=Math.min(mo-1,m+4);let g=32767;for(let w=d;w<=h;w++){if(n){for(let z=v;z<=y;z++)g=Math.min(g,z3(n,z,w));continue}const b=w*mo+y;for(let z=w*mo+v;z<=b;z++)g=Math.min(g,e[z])}const x=Math.min(l[p+1],g);l[p+1]=g,p>=0&&c>=0&&(i[c*a+p]=Math.min(x,u)*.1-2),u=x}}return i}const P4=Math.ceil(mo/8);function z3(e,t,o){const n=(o>>3)*P4+(t>>3),a=e.address[n];if(!a)return e.base[n];const i=(o&7)*8+(t&7);return a>0?e.base[n]+e.bytes[(a-1)*64+i]:e.full[(-a-1)*64+i]}const Ta=4*Fe+4,qt=Ta*2+1,xi=2,Ia=(4-xi)*Fe,vn=qt-Ia,C4=[[Ia,Ia,vn,vn]],T4=[[0,0,qt,Ia],[0,Ia,Ia,vn],[vn,Ia,qt,vn],[0,vn,qt,qt]];function k3(e,t,o=new Int16Array(qt*qt)){const n=new Int8Array(e);let a=0;for(const[i,r,s,l]of t)for(let c=r;c<l;c++){let f=0,d=0;for(let h=c*qt+i,u=c*qt+s;h<u;h++){const p=c>r?o[h-qt]:0;let m=n[a++];m===-128&&(m=n[a++]&255|n[a++]<<8),f=o[h]=m+f+p-d,d=p}}if(a!==n.length)throw Error("Invalid centre grid");return o}function I4(e){const t=new Map,o=Rn+1,n=new Float32Array(o*o).fill(-2);for(let a=-22;a<10;a+=8)for(let i=-23;i<17;i+=8){if(i>=4||i+8<=-4||a>=4||a+8<=-4){t.set(i+","+a,n);continue}const r=n.slice();t.set(i+","+a,r);for(let s=0;s<o;s++){const l=a*Fe+s*4;if(!(Math.abs(l)>Ta-4))for(let c=0;c<o;c++){const f=i*Fe+c*4;if(Math.abs(f)>Ta-4)continue;let d=32767;for(let h=-4;h<=4;h++){const u=(Ta+l+h)*qt+Ta+f;for(let p=u-4;p<=u+4;p++)d=Math.min(d,e[p])}r[s*o+c]=d*.1-2}}}return t}let gn;async function _4(e){if(typeof Worker>"u")return X0(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-BymPVhww.js",import.meta.url),{type:"module"}),await new Promise((o,n)=>{t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=n,t.postMessage(e,[e])})}catch{return e.byteLength?X0(e):X0(await Uc())}finally{t==null||t.terminate()}}let la,Dn,L4,Sn=mo,Ci=Ni,Dc=23*Fe,Ec=22*Fe;async function Uc(e="/terrain.bin"){return b3(e)}let ao=!1,Wi=!1,vr,Y0,Is=0;async function Or(e){const t=await Uc(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(la=k3(t,C4),ao=Wi=!0):({heights:la,blocks:Dn,regions:gn}=await _4(t),ao=Wi=!1),Sn=ao?qt:mo,Ci=ao?qt:Ni,Dc=ao?Ta:23*Fe,Ec=ao?Ta:22*Fe}async function S3(){const e=await Uc("/surround.bin");k3(e,T4,la),gn=void 0,Wi=!1,performance.mark("hsl-surround")}async function jc(){await A3(),Wi&&(vr??(vr=S3().catch(async()=>{try{await Or()}finally{vr=void 0}})),await vr)}function F4(e,t){return Wi?(!vr&&performance.now()>=Is&&jc().catch(()=>{Is=performance.now()+5e3}),e>=-xi&&e<xi&&t>=-xi&&t<xi):!ao||e>=-4&&e<4&&t>=-4&&t<4?!0:(!Y0&&performance.now()>=Is&&(Y0=Or().catch(o=>{Y0=null,Is=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function X1(){return ao}async function R4(){var e,t;if((e=Vt)!=null&&e["/centre.bin"])try{await Or("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await S3();return}catch(o){console.warn("Loading full terrain",o)}return Or()}function A3(){return L4??(L4=R4().catch(e=>{console.warn("Terrain unavailable",e)}))}function So(e,t){return(Dn?z3(Dn,e,t):la[t*Sn+e])*.1}function Y(e,t){if(!la&&!Dn)return 0;const o=e/Qt,n=t/Qt,a=Math.floor(o),i=Math.floor(n),r=o-a,s=n-i,l=a+Dc,c=i+Ec;if(ao&&(l<0||c<0||l>=Sn||c>=Ci))return 0;const f=Math.max(0,Math.min(Sn-1,l)),d=Math.max(0,Math.min(Ci-1,c));if(r===0&&s===0)return So(f,d);const h=l<0||l>=Sn-1?f:f+1,u=c<0||c>=Ci-1?d:d+1,p=So(h,d),m=So(f,u);if(r+s<=1){const y=So(f,d);return y+(p-y)*r+(m-y)*s}const v=So(h,u);return v+(m-v)*(1-r)+(p-v)*(1-s)}function D4(e,t){return ao&&(gn??(gn=I4(la))),(gn==null?void 0:gn.get(e+","+t))??M3(ao?null:la,e,t,Dn)}function Xn(e,t,o,n,a,i){return a+i<=1?e+(t-e)*a+(o-e)*i:n+(o-n)*(1-a)+(t-n)*(1-i)}function E4(e,t,o){const n=e/Qt,a=t/Qt,i=Math.floor(n),r=Math.floor(a),s=n-i,l=a-r,c=.5/Qt,f=i+Dc,d=r+Ec;if(!la&&!Dn||f<0||d<0||f>=Sn-1||d>=Ci-1||s<=c||s>=1-c||l<=c||l>=1-c)return!1;const h=So(f,d),u=So(f+1,d),p=So(f,d+1),m=So(f+1,d+1);return o[0]=Xn(h,u,p,m,s,l),o[1]=Xn(h,u,p,m,s+c,l)-Xn(h,u,p,m,s-c,l),o[2]=Xn(h,u,p,m,s,l+c)-Xn(h,u,p,m,s,l-c),!0}const Z0=e=>Math.min(1,Math.max(0,e)),Dl=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;Dl.push([e*Math.cos(o),e*Math.sin(o)])}function U4(e,t,o,n,a=Y){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,c=(w,b)=>(w*l[0]+b*l[2])/Math.sqrt(64+w*w+b*b),f=Math.max(0,r-a(i,s)),d=1/(1+(f/105)**2);let h=0,u=0;for(const[w,b]of Dl){const z=Z0(1-a(i+w,s+b));h+=z,u+=z*c(w,b)}u=.84*u/Math.max(1,h),h=Z0(h/(Dl.length*.63));const p=1/(1+((i-175)**2+(s-388)**2)/22500),m=1/(1+((i-840)**2+(s-753)**2)/16e3),v=1/(1+(i*i+s*s)/32e5),y={wind:[.038+.38*(1-d)+h*.056,0],surf:[h*d*.47,u-.23],swell:[h*d*.32,u+.23],city:[d*(1-h)*(.075+.24*v+.26*p)*(.43+.57*n),c(141-i,425-s)*p*.64],crowd:[d*n*.46*(p+.77*m),.77*(p>m?c(175-i,386-s):c(840-i,753-s))],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function g(w,b,z,M){const S=y[w];if(b<=0)return;const A=S[0]**2+b**2,k=b**2/A;S[0]=Math.sqrt(A),S[1]+=k*(z-S[1]),S[2]+=k*(M-S[2])}function x(w){if(w.mode==="metro"||w.mode==="ferry")return;const b=w.x-i,z=w.z-s,M=b*b+z*z;if(!(M<14400))return;const S=c(b,z),A=Z0((w.speed||0)/16),k=(w.alpha??1)/(1+(M+f*f)/420);w.mode==="train"||w.mode==="tram"?g("rail",k*(.075+A*.63),S,.65+A*.79):(g("motor",k*(.125+.18*A),S,.74+.78*A),g("wheels",k*.56*A,S,.72+.5*A))}f<160&&(t.forEach(x),o==null||o.forEach(x));for(const w of Object.values(y))w[0]=Math.min(.61,w[0]),w[1]=Math.min(.94,Math.max(-.94,w[1]));return y}function j4(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,n,a,i,r,s=!1,l=-1/0;const c={};function f(p){console.warn("Environmental sound unavailable",p),i==null||i.terminate(),o==null||o.close().catch(()=>{}),s=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function d(){o=new t({latencyHint:"playback"}),a=o.createBiquadFilter(),a.type="lowpass",n=o.createGain(),n.gain.value=0,a.connect(n).connect(o.destination),i=new Worker(new URL("/hsl-3d/assets/ambience-synth-CVsxsSMJ.js",import.meta.url),{type:"module"}),i.onerror=f,i.onmessage=({data:{name:p,pcm:m,sampleRate:v}})=>{const y=o.createBuffer(1,m.length,v);y.copyToChannel(m,0);const g=o.createBufferSource(),x=o.createGain(),w=o.createStereoPanner();g.buffer=y,g.loop=!0,x.gain.value=0,g.connect(x).connect(w).connect(a),g.start(),c[p]={source:g,gain:x,pan:w}}}function h(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function u(){if(!(!o||o.state==="closed")){if(clearTimeout(r),document.hidden){n.gain.cancelScheduledValues(o.currentTime),n.gain.value=0,h();return}l=-1/0,s?o.resume().catch(f):r=setTimeout(h,210),n.gain.setTargetAtTime(s?.82:0,o.currentTime,s?.16:.026)}}return e.addEventListener("click",()=>{try{o||d(),s=!s,e.title=s?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(s)),u()}catch(p){f(p)}}),document.addEventListener("visibilitychange",u),function(m,v,y,g,x,w){if(!s||m-l<100||document.hidden)return;l=m;const b=U4(v,y,w,w3()),z=o.currentTime;a.frequency.setTargetAtTime(g?970:10300,z,.16);for(const M in c){const{gain:S,pan:A,source:k}=c[M],[P,T,C]=b[M];S.gain.setTargetAtTime(x?0:P*(g?.66:1),z,.17),A.pan.setTargetAtTime(T,z,.1),C&&k.playbackRate.setTargetAtTime(C,z,.18)}}}function _o(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),i={},r={},s=e[0].morphTargetsRelative,l=new J;l.morphTargetsRelative=s;let c=0;for(let f=0;f<e.length;++f){const d=e[f];let h=0,u=0;if(o!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(s!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),u++}if(u!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(o)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(o){let f=0;const d=[];for(let h=0;h<e.length;++h){const u=e[h].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+f);f+=e[h].attributes.position.count}l.setIndex(d)}for(const f in i){const d=Y1(i[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in r){const d=r[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<d;++h){const u=[];for(let m=0;m<r[f].length;++m)u.push(r[f][m][h]);const p=Y1(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Y1(e){let t,o,n,a=-1,i=0;for(let c=0;c<e.length;++c){const f=e[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=f.itemSize),o!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=f.gpuType),a!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=f.count*o}const r=new t(i),s=new ie(r,o,n);let l=0;for(let c=0;c<e.length;++c){const f=e[c];if(f.isInterleavedBufferAttribute){const d=l/o;for(let h=0,u=f.count;h<u;h++)for(let p=0;p<o;p++){const m=f.getComponent(h,p);s.setComponent(h+d,p,m)}}else r.set(f.array,l);l+=f.count*o}return a!==void 0&&(s.gpuType=a),s}function q4(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new $(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,c=0){const f=new ue(l/Math.SQRT2,s/Math.SQRT2,r,4);t(f.rotateY(Math.PI/4).translate(0,i+r/2,0),c)}function n(i,r,s,l,c,f,d=2,h=0,u=10){t(new Nr(1,u,Math.ceil(u*.68)).scale(l,c,f).rotateZ(h).translate(i,r,s),d)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),n(0,10.76,0,.49,.49,.49,2,0,24),n(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){n(.115*i,11.87,0,.085,.181,.086,2,-i*.39),n(.204*i,12.01,0,.109,.081,.09),n(.3*i,11.99,0,.081,.032,.041,3,-i*.34),n(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;n(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}n(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new ue(.076,.097,.58,10).translate(s,.93,r*1.68),1),n(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let c=0;c<=12;c++){const f=c/6-1;l.push(new R(r*1.68,.824+.35*f*f,f*1.68))}if(i<0)for(const c of l)[c.x,c.z]=[c.z,c.x];t(new ki(new zn(l),16,.018,5,!1),1)}}const a=new fe(_o(e),new G({uniforms:{daylight:j,...pe},vertexShader:`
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
 ${xe}
 ${ge}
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
 }`}));return a.name="Keisarinnankivi",a.position.set(856.37,Y(856.37,739.4),739.4),a.rotation.y=.046,a.layers.enable(1),a}function fa(e,t,o,n=4){const a=new Bt,i=new AbortController;a.flipY=!1,a.anisotropy=n,a.addEventListener("dispose",()=>{var s;i.abort(),(s=a.image)==null||s.close()});async function r(){const s=await we(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await Ro(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await et(),i.signal.aborted){l.close();return}a.image=l,a.needsUpdate=!0,o==null||o(a)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),a}const V4=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],qc=.046,Z1=Math.cos(qc),K1=Math.sin(qc),$i=[];for(const[e,t,o]of V4){const n=o.split("/");n.forEach((a,i)=>{for(let r=0;r<a.length;r++){if(a[r]===" ")continue;const s=(r-(a.length-1)*.5)*3.1,l=(i-(n.length-1)*.5)*3.08;$i.push({x:750+e*.1+s*Z1+l*K1,z:726+t*.1+l*Z1-s*K1,tone:a[r],yaw:qc,front:i===0&&(n.length>1||t>220)?-1:1})}})}const Q1=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function P3(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&$i.some(n=>Math.abs(n.x-e)<o&&Math.abs(n.z-t)<o)}function B4(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,n=t+e.dx*e.length,a=o+e.dz*e.length;if(Math.max(t,n)<750||Math.min(t,n)>905||Math.max(o,a)<730||Math.min(o,a)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(P3(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function N4(e){const t=[],o=[],n=[];function a(l,c,f,d,h,u=1,p=1){const m=t.length/3;t.push(...l,...c,...f,...d),o.push(0,0,h,u,0,h,u,p,h,0,p,h),n.push(m,m+1,m+2,m,m+2,m+3)}function i(l,c,f,d,h,u,p){const m=l-d/2,v=l+d/2,y=c-h/2,g=c+h/2,x=f-u/2,w=f+u/2;for(const b of[x,w])a([m,y,b],[v,y,b],[v,g,b],[m,g,b],p,d,h);for(const b of[m,v])a([b,y,x],[b,y,w],[b,g,w],[b,g,x],p,u,h);a([m,g,x],[v,g,x],[v,g,w],[m,g,w],p,d,u)}const r=e?10:2;for(let l=0;l<4;l++){let f=function(d,h,u){const p=1.506*d*h,m=1.506*h;return[Math.cos(c)*p+Math.sin(c)*m,3.35-1.03*h-.078*(1-d*d)*h-u,Math.cos(c)*m-Math.sin(c)*p]};const c=l*Math.PI/2;for(let d=0;d<r;d++){const h=2*d/r-1,u=2*(d+1)/r-1,p=e?3:1;for(let m=0;m<p;m++){const v=m/p,y=(m+1)/p;a(f(h,v,0),f(u,v,0),f(u,y,0),f(h,y,0),0)}a(f(h,1,0),f(u,1,0),f(u,1,.225),f(h,1,.225),1)}}for(const l of[-1.4,1.4])for(const c of[-1.4,1.4])i(l,1.043,c,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const c of[-1.4,1.4]){i(c,.09,l,.176,.18,.176,12),i(c,1.89,l,.066,.136,.066,12),i(c,2.18,l,.071,.113,.071,12);const f=c*.61;a([c,1.89,l],[f,2.186,l],[f,2.215,l],[c,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);a([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),a([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),a([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const c=(l-2)*.522;for(let f=0;f<3;f++)i(c+.016*Math.sin(l+f),.913+f*.109,1.036,.488-f*.023,.103,.58-f*.022,16+f);for(let f=0;f<8;f++){const d=(h,u)=>[c+(h-4)*.059,u,-.854+.041*Math.sin(h*1.35+l)];a(d(f,1.03),d(f+1,1.03),d(f+1,1.871),d(f,1.871),19)}i(c,.916,1.02,.504,.135,.688,5),a([c-.236,1.113,.706],[c+.236,1.113,.706],[c+.236,.988,1.337],[c-.236,.988,1.337],6+l);for(const f of[-.244,.244])i(c+f,1.031,.817,.021,.185,.27,5);i(c,1.056,.694,.499,.188,.024,5),i(c,1.164,.803,.014,.214,.011,4),a([c-.132,1.185,.84],[c+.132,1.185,.84],[c+.132,1.317,.81],[c-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new J;return s.setIndex(n),s.setAttribute("position",new $(t,3)),s.setAttribute("detail",new $(o,3)),s}function W4(e){const t={value:null},o={value:!1},n=new G({uniforms:{waveTime:Ge,signs:t,ready:o,...pe},side:Oe,vertexShader:`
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
  ${xe}
  ${ge}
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
  }`}),a=new z0,i=new R(825,0,755);a.position.copy(i);for(const r of[!0,!1]){const s=new Se(N4(r),n,$i.length);s.position.copy(i).multiplyScalar(-1);const l=new Ln;for(const[c,f]of $i.entries())l.position.set(f.x,Y(f.x,f.z),f.z),l.rotation.y=f.yaw+(f.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(c,l.matrix),s.setColorAt(c,new Ie(...f.tone==="w"?[.94,.935,.914]:f.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},fa("/torikauppa.webp",!0,c=>{t.value=c,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",a.addLevel(s,r?0:145,.1)}return a.addLevel(new Jt,1480,.08),a.visible=j.value,e.add(a),a}function $4(e,t,o,n,a){const i=n-o.time;if(o===a&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:a,time:n,dx:0,dz:0,turn:0,start:n};if(t&&n>=t.time&&n-t.time<.5){if(t.latest!==a){const c=t.x-e.x,f=t.z-e.z;c*c+f*f<225&&(r.dx=c,r.dz=f,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(n-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function G4(e,t,o){const n=e.angle*Math.PI/180,a=Math.sin(n),i=Math.cos(n);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,c=l*i-s*a;if(!(c<35))return Math.max(-.003,Math.min(.003,(s*i+l*a)/(c*c)))}return 0}function C3(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function T3(e,t,o,n,a){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=n(e.x-r*i,e.z-s*i),c=n(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-c,i*2),bank:Math.atan2(n(e.x+s,e.z-r)-n(e.x-s,e.z+r),2),level:Math.max(a,(l+c)*.5)}}function O4(e,t,o,n,a=!1){var g;const i=e.mode==="bus",r=-e.angle*Math.PI/180,s=n(e.x,e.z),{slope:l,bank:c,level:f}=T3(e,r,t,n,s),d=new Va(l,r,c,"YXZ"),h=i?0:((g=e.hinges)==null?void 0:g[0])??0,u=-t/6;function p(x,w,b){const z=Math.cos(h),M=Math.sin(h),S=new R(z*x+M*(b-u),w,u+z*(b-u)-M*x).applyEuler(d);return S.y+=f-s+.025,S}const m=-t*.5+(i?0:.23),v=a?p(i?.614:0,1.966,m+.842):p(i?.35:.64,2.035,-t/2-(o?2.16:1.55)),y=a?p(i?.614:0,o?.344:-.48,m-7.5):p(i?.56:0,1.935,-t/2+(i?.91:1.14));return{yaw:Math.atan2(v.x,v.z),pitch:Math.atan2(v.y,Math.hypot(v.x,v.z)),distance:v.length(),aim:y}}function H4(e,t,o){const{level:n,slope:a,bank:i}=C3(e,t),r=new Va(a,-e.angle*Math.PI/180,i,"YXZ");function s(c,f){const d=new R(0,c,f).applyEuler(r);return d.y+=n+.025-o,d}const l=s(6.51,-5.18);return{yaw:Math.atan2(l.x,l.z),pitch:Math.atan2(l.y,Math.hypot(l.x,l.z)),distance:l.length(),aim:s(5.1,-21)}}function X4(e,t,o,n=!1,a="roof"){var y;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((y=e.railOffsets)==null?void 0:y[1])??0,c=-t/4,f=l*s+c*r,d=c*s-l*r,h=o(e.x+f,e.z+d)-o(e.x,e.z),u=(g,x,w)=>{const b=-g/c;return{x:b*f+s*x,y:b*h+w+.025,z:b*d-r*x}},p={side:[u(2.2,4.8,2.15),u(5.8,1.5,2.04)],seat:[u(3.67,.23,2.126),u(9.4,n?-.75:.18,2.22)],window:[u(4.65,1.01,2.05),u(5.48,2.4,2.015)],roof:[u(n?1.04:2.94,1.14,5.34),u(8.35,n?.24:.04,n?4.35:5.14)]},[m,v]=p[a];return{yaw:Math.atan2(m.x,m.z),pitch:Math.atan2(m.y,Math.hypot(m.x,m.z)),distance:Math.hypot(m.x,m.y,m.z),aim:v}}const Vc={streetscape:{value:null},probeEye:{value:new R},probeWeight:{value:0}},Y4=[0,4,1,5],J1=new Ie;let Uo,_s,jo=0,ef=-1/0,tf,of=-1/0;function Z4(e,t,o,n,a,i,r,s,l=!1){const{probeEye:c,probeWeight:f,streetscape:d}=Vc,h=Ve();if(!s||a>165||(h?!l||i<.72:i<.8)){f.value=0,jo=0;return}if(h&&r-of<25)return;const u=c.value;if((tf!==j.value||Math.hypot(o-u.x,n-u.z)>26)&&(jo=0,f.value=0),jo===0&&f.value>0&&r-ef<420&&Math.hypot(o-u.x,n-u.z)<1.5)return;Uo||(_s=new fu(h?96:256,{generateMipmaps:!1,minFilter:Lt}),Uo=new du(.35,h?105:185,_s),Uo.layers.set(1),Uo.coordinateSystem=e.coordinateSystem,Uo.updateCoordinateSystem(),d.value=_s.texture),jo===0&&(tf=j.value,ef=r,u.set(o,Y(o,n)+2.35,n),Uo.position.copy(u),Uo.updateMatrixWorld()),of=r;const p=Y4[jo%4],m=e.getRenderTarget(),v=t.background,y=e.getClearAlpha();e.getClearColor(J1);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(_s,p),e.render(t,Uo.children[p])}finally{e.setRenderTarget(m),e.setClearColor(J1,y),t.background=v}jo=(jo+1)%4,jo||(f.value=1)}const af=new so,Ls=new R;class I3 extends k0{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new $(t,3)),this.setAttribute("uv",new $(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,n=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),n.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new Fn(o,6,1);return this.setAttribute("instanceStart",new $e(n,3,0)),this.setAttribute("instanceEnd",new $e(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new Fn(o,6,1);return this.setAttribute("instanceColorStart",new $e(n,3,0)),this.setAttribute("instanceColorEnd",new $e(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new hu(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new so);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),af.setFromBufferAttribute(o),this.boundingBox.union(af))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let i=0,r=t.count;i<r;i++)Ls.fromBufferAttribute(t,i),a=Math.max(a,n.distanceToSquared(Ls)),Ls.fromBufferAttribute(o,i),a=Math.max(a,n.distanceToSquared(Ls));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}dr.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ht},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};fr.line={uniforms:$2.merge([dr.common,dr.fog,dr.line]),vertexShader:`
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
		`};class Bc extends G{constructor(t){super({type:"LineMaterial",uniforms:$2.clone(fr.line.uniforms),vertexShader:fr.line.vertexShader,fragmentShader:fr.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const K0=new Pt,nf=new R,sf=new R,at=new Pt,nt=new Pt,ro=new Pt,Q0=new R,J0=new ke,st=new uu,rf=new R,Fs=new so,Rs=new tt,lo=new Pt;let ho,Fa;function lf(e,t,o){return lo.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),lo.multiplyScalar(1/lo.w),lo.x=Fa/o.width,lo.y=Fa/o.height,lo.applyMatrix4(e.projectionMatrixInverse),lo.multiplyScalar(1/lo.w),Math.abs(Math.max(lo.x,lo.y))}function K4(e,t){const o=e.matrixWorld,n=e.geometry,a=n.attributes.instanceStart,i=n.attributes.instanceEnd,r=Math.min(n.instanceCount,a.count);for(let s=0,l=r;s<l;s++){st.start.fromBufferAttribute(a,s),st.end.fromBufferAttribute(i,s),st.applyMatrix4(o);const c=new R,f=new R;ho.distanceSqToSegment(st.start,st.end,f,c),f.distanceTo(c)<Fa*.5&&t.push({point:f,pointOnLine:c,distance:ho.origin.distanceTo(f),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function Q4(e,t,o){const n=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,c=s.attributes.instanceEnd,f=Math.min(s.instanceCount,l.count),d=-t.near;ho.at(1,ro),ro.w=1,ro.applyMatrix4(t.matrixWorldInverse),ro.applyMatrix4(n),ro.multiplyScalar(1/ro.w),ro.x*=i.x/2,ro.y*=i.y/2,ro.z=0,Q0.copy(ro),J0.multiplyMatrices(t.matrixWorldInverse,r);for(let h=0,u=f;h<u;h++){if(at.fromBufferAttribute(l,h),nt.fromBufferAttribute(c,h),at.w=1,nt.w=1,at.applyMatrix4(J0),nt.applyMatrix4(J0),at.z>d&&nt.z>d)continue;if(at.z>d){const x=at.z-nt.z,w=(at.z-d)/x;at.lerp(nt,w)}else if(nt.z>d){const x=nt.z-at.z,w=(nt.z-d)/x;nt.lerp(at,w)}at.applyMatrix4(n),nt.applyMatrix4(n),at.multiplyScalar(1/at.w),nt.multiplyScalar(1/nt.w),at.x*=i.x/2,at.y*=i.y/2,nt.x*=i.x/2,nt.y*=i.y/2,st.start.copy(at),st.start.z=0,st.end.copy(nt),st.end.z=0;const m=st.closestPointToPointParameter(Q0,!0);st.at(m,rf);const v=Le.lerp(at.z,nt.z,m),y=v>=-1&&v<=1,g=Q0.distanceTo(rf)<Fa*.5;if(y&&g){st.start.fromBufferAttribute(l,h),st.end.fromBufferAttribute(c,h),st.start.applyMatrix4(r),st.end.applyMatrix4(r);const x=new R,w=new R;ho.distanceSqToSegment(st.start,st.end,w,x),o.push({point:w,pointOnLine:x,distance:ho.origin.distanceTo(w),object:e,face:null,faceIndex:h,uv:null,uv1:null})}}}class J4 extends fe{constructor(t=new I3,o=new Bc({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,n=t.attributes.instanceEnd,a=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)nf.fromBufferAttribute(o,r),sf.fromBufferAttribute(n,r),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+nf.distanceTo(sf);const i=new Fn(a,2,1);return t.setAttribute("instanceDistanceStart",new $e(i,1,0)),t.setAttribute("instanceDistanceEnd",new $e(i,1,1)),this}raycast(t,o){const n=this.material.worldUnits,a=t.camera;if(a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ho=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;Fa=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),Rs.copy(s.boundingSphere).applyMatrix4(r);let c;if(n)c=Fa*.5;else{const d=Math.max(a.near,Rs.distanceToPoint(ho.origin));c=lf(a,d,l.resolution)}if(Rs.radius+=c,ho.intersectsSphere(Rs)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),Fs.copy(s.boundingBox).applyMatrix4(r);let f;if(n)f=Fa*.5;else{const d=Math.max(a.near,Fs.distanceToPoint(ho.origin));f=lf(a,d,l.resolution)}Fs.expandByScalar(f),ho.intersectsBox(Fs)!==!1&&(n?K4(this,o):Q4(this,a,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(K0),this.material.uniforms.resolution.value.set(K0.z,K0.w))}}class El extends I3{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setPositions(n),this}setColors(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setColors(n),this}setFromPoints(t){const o=t.length-1,n=new Float32Array(6*o);for(let a=0;a<o;a++)n[6*a]=t[a].x,n[6*a+1]=t[a].y,n[6*a+2]=t[a].z||0,n[6*a+3]=t[a+1].x,n[6*a+4]=t[a+1].y,n[6*a+5]=t[a+1].z||0;return super.setPositions(n),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class e5 extends J4{constructor(t=new El,o=new Bc({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function t5(e,t=Y){const o=[];function n(a,i){o.push(a,t(a,i)+.18,i)}for(let a=0;a<e.length;a++){const[i,r]=e[a];if(!a){n(i,r);continue}const[s,l]=e[a-1],c=Math.ceil(Math.hypot(i-s,r-l)/3);for(let f=1;f<=c;f++)n(s+(i-s)*f/c,l+(r-l)*f/c)}return o}function o5(e){let t,o;const n=[6,3].map((a,i)=>{const r=new Bc({linewidth:a,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new e5(new El,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(a,i,r)=>{if(a!==t){if(o&&o.dispose(),t=a,o=null,a){const s=t5(a.line);s.length>=6&&(o=new El().setPositions(s),n[1].material.color.set(i))}for(const s of n)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<n.length;s++)n[s].material.linewidth=(s?3:6)*r}}function _3(e,t,o,n){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(n,o,t).then(()=>{var a;(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!n.parent||n.visible||Zt()||document.hidden)return;const i=e.getRenderTarget(),r=new Yt(1,1);try{n.visible=!0,e.setRenderTarget(r),e.render(n,o)}finally{n.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}const a5=[[666739890,137.2,427.07,6,null,177],[666739908,192.54,424.14,12,null,177],[1691951446,192.65,435.9,12,null,-3],[1691951493,191.58,417.01,12,null,-3],[1691951498,324.72,406.89,24,124,-34],[2090858233,202.94,424.71,12,93,177],[2090858234,215.4,416.47,-12,177,-3],[2090858235,205.48,405.94,-12,null,93],[2090858236,213.77,405.66,-12,null,-87],[2090860425,84.09,422.62,0,93,-3],[2090860426,145.53,419.82,6,null,-3],[2090861584,49.71,435.49,0,103,null,93],[2090861585,74.56,430.91,0,93,177],[2090861815,46.07,429.97,0,105],[2092472341,217.3,426.56,12,93,177],[2310482494,325.04,379.09,24,177,93],[2310482495,333.13,377.99,24,null,-87,177],[2310482785,333.86,387.37,24,177],[2310482934,332.32,412.05,24,null,null,-57],[2310482942,267.89,431.99,18,-87,null,-87],[2310483646,229.34,426.07,12,93,177,93],[2310484637,202.95,435.64,12,-87,-3],[2310484638,218.6,433.96,12,null,-3],[2310484639,228.7,416.33,12,93,-3],[2310484641,229.65,433.67,12,null,-3],[2310484947,260.59,424.5,-18,-139],[2310485510,276.82,423.64,18,93],[2310485511,268.03,413.36,18,93],[2310486668,298.59,428.32,24,null,null,-72],[2310486671,316.4,422.71,24,-58],[2310486673,313.5,414.76,24,-58,30],[2311033984,219.14,446.73,12,null,177],[2311033985,242.4,406,-18,-140,121],[2311042793,307.41,405.56,24,null,30],[2311042794,318.57,397.79,24,125,-56],[3043179467,216.77,461.4,-12,0],[3044416406,274.71,443.2,18,-87],[3044516549,274.73,440.85,18,-87],[3044516552,322.66,428.74,24,-58,30],[3170187265,75.16,453.79,0,-87]];function n5(e){const t=[],o=new ue(.042,.061,1,9),n=new ye,a=new ue(.119,.119,.133,10,1,!0,-Math.PI*.5,Math.PI).rotateX(-Math.PI/2),i=new Tc(.098,16);for(const[,r,s,l,c,f,d]of a5){let m=function(x,w,b,z=0,M=0,S=1,A=1,k=1){const{position:P,normal:T}=x.attributes;for(const C of x.index.array){const I=z+P.getX(C)*S,_=M+P.getZ(C)*k;t.push(r+p*I+u*_,h+w+P.getY(C)*A,s-u*I+p*_,p*T.getX(C)+u*T.getZ(C),T.getY(C),-u*T.getX(C)+p*T.getZ(C),b,l,P.getX(C)*10,P.getY(C)*10)}},g=function(x,w,b,z,M=0){if(x==null)return;const S=x*Math.PI/180;u=Math.sin(S),p=Math.cos(S),m(n,w,1,M,.132,.291,.27*z+.048,.19),m(n,w,2,M,.231,.326,.27*z+.076,.023),m(n,w,1,M,.248,.3,.27*z+.047,.018),M&&m(n,w,0,M/2,.016,Math.abs(M)+.09,.075,.088);for(let A=0;A<z;A++){const k=w+.27*((z-1)*.5-A);m(a,k,1,M,.321),m(i,k,b+A,M,.261)}};const h=e(r,s);let u=0,p=1;const y=c!=null||d!=null?3.77:2.79;m(o,y*.5,0,0,0,1,y),m(o,.17,1,0,0,1.94,.34),m(o,y-.041,1,0,0,1.26,.092),g(c,3.271,3,3),g(f,2.351,6,2),g(d,3.271,8,3,c==null?0:.379),f!=null&&(u=Math.sin(f*Math.PI/180),p=Math.cos(f*Math.PI/180),m(n,1.095,11,0,.101,.136,.252,.112),m(n,1.1,1,0,.161,.085,.144,.012),m(i,1.1,2,0,.17,.313,.313))}return new Float32Array(t)}function i5(e,t=n5(e)){const o=new J,n=new S0(t,10);for(const[a,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(a,new $e(n,i,r));return o}function s5(e,t){const o=new G({uniforms:{daylight:j,waveTime:Ge,...pe},side:Oe,vertexShader:`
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
  ${ge}
  ${xe}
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
  }`});let n;return(a,i,r,s,l=!1)=>{const c=Kt(r,495,n==null?void 0:n.visible,50)&&Kt(Math.abs(a-195),528,n==null?void 0:n.visible,55)&&Kt(Math.abs(i-413),390,n==null?void 0:n.visible,40);return(c||l)&&!n&&s&&(n=new fe(i5(t,s),o),n.layers.enable(1),e.add(n)),n&&(n.visible=c),n}}function r5(e,t,o,n,a,i){const r=1/Math.sqrt(7.839999999999999+a*a),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,c=a*r,f=n.dz,d=n.dx,h=1.76*s,u=i*s,p=.91+.17*n.shape;e[t]=(f*h+d*u*c)*.98,e[t+1]=l*u*.98,e[t+2]=(f*u*c-d*h)*.98,e[t+3]=0,e[t+4]=d*h*c-f*u,e[t+5]=l*h,e[t+6]=d*u+f*h*c,e[t+7]=0,e[t+8]=l*d*p,e[t+9]=-c*p,e[t+10]=l*f*p,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}function l5(e){const t=e.attributes.position.count,o=new Uint32Array(t),n=new Uint32Array(2**Math.ceil(Math.log2(t*2))),a=n.length-1,i=Object.values(e.attributes).map(s=>{const{array:l,itemSize:c}=s;return{attribute:s,size:c,words:new Uint32Array(l.buffer,l.byteOffset,l.length)}});let r=0;for(let s=0;s<t;s++){let l=2166136261;for(const{words:f,size:d}of i)for(let h=0;h<d;h++)l=Math.imul(l^f[s*d+h],16777619);let c=(l^l>>>16)&a;e:for(;n[c];){const f=n[c]-1;for(const{words:d,size:h}of i)for(let u=0;u<h;u++)if(d[s*h+u]!==d[f*h+u]){c=c+1&a;continue e}break}if(!n[c]){if(s!==r)for(const{words:f,size:d}of i)for(let h=0;h<d;h++)f[r*d+h]=f[s*d+h];n[c]=++r}o[s]=n[c]-1}for(const{attribute:s,size:l}of i)s.array=s.array.slice(0,r*l),s.count=r;return e.setIndex(new ie(r<=65535?new Uint16Array(o):o,1)),e}function Yn({index:e,attributes:t}){const o=new J;o.setIndex(new ie(e,1));for(const[n,{array:a,itemSize:i}]of Object.entries(t))o.setAttribute(n,new ie(a,i));return o}function ut(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}const Gi=3,na={coachCount:{value:0},coachPose:{value:new Float32Array(Gi*4)},coachGrade:{value:new Float32Array(Gi*4)}},qo=[],Ds=new Float64Array(Gi);function c5(e,t,o,n,a,i,r){if(qo.length=0,na.coachCount.value=0,i>140)return qo;const s=(r?75:Math.min(75,i*2.7))**2;r&&(n=r.x,a=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let c=(l.x-n)**2+(l.z-a)**2;if(!(c<=s))continue;l===o&&(c=-1);let f=qo.length;for(;f>0&&Ds[f-1]>c;)f--;if(f!==Gi){for(let d=Math.min(qo.length,Gi-1);d>f;d--)qo[d]=qo[d-1],Ds[d]=Ds[d-1];qo[f]=l,Ds[f]=c}}return qo}function f5(e,t,o,n,a,i){const r=4*na.coachCount.value++,s=na.coachPose.value,l=na.coachGrade.value;s[r]=e.x,s[r+1]=e.z,s[r+2]=Math.cos(t),s[r+3]=Math.sin(t),l[r]=i*.5,l[r+1]=o,l[r+2]=Math.tan(n),l[r+3]=Math.tan(a)}const Nc=`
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
}`,L3=`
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
`,jt=192,fo=2,Ot=18,Po=new Uint8Array(jt*jt*4),Co=new Float32Array(Po.length),Oi=new io(Po,jt,jt,G2);Oi.minFilter=Oi.magFilter=Lt;Oi.needsUpdate=!0;const Wa={lampField:{value:Oi},lampCorner:{value:new Ht(1e6,1e6)}};function d5(e,t,o,n){const a=Math.floor(e/fo)*fo-jt,i=Math.floor(t/fo)*fo-jt;Wa.lampCorner.value.set(a,i),Co.fill(0);for(let r=0;r<n*3;r+=3){const s=o[r]-a,l=o[r+2]-i,c=o[r+1];s<-Ot||l<-Ot||s>2*jt+Ot||l>2*jt+Ot||h5(s,l,c)}Po.fill(0);for(let r=0;r<Po.length;r+=jt*4)u5(r,r+jt*4);return Oi.needsUpdate=!0,Po}function h5(e,t,o){const n=Math.min(jt-1,Math.floor((e+Ot)/fo)),a=Math.min(jt-1,Math.floor((t+Ot)/fo));for(let i=Math.max(0,Math.floor((t-Ot)/fo));i<=a;i++)for(let r=Math.max(0,Math.floor((e-Ot)/fo));r<=n;r++){const s=e-(r+.5)*fo,l=t-(i+.5)*fo,c=s*s+l*l;if(c>=Ot*Ot)continue;const f=1-c/(Ot*Ot),d=f*f/(1+c/55),h=4*(i*jt+r);Co[h]+=s*d,Co[h+1]+=l*d,Co[h+2]+=o*d,Co[h+3]+=d}}function u5(e,t){for(let o=e;o<t;o+=4){const n=Co[o+3];if(n<=0)continue;const a=Math.min(255,Math.round(128*n));Po[o]=Math.round(a*(.5+Co[o]/(36*n))),Po[o+1]=Math.round(a*(.5+Co[o+1]/(36*n))),Po[o+2]=Math.round(a*Math.max(0,Math.min(1,(Co[o+2]/n+10)/128))),Po[o+3]=a}}const us=`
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
`;function p5(e=!0){const t=[];function o(i,r,s=0,l=0,c=0){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv"),i.translate(s,l,c),i.setAttribute("finish",new ie(new Float32Array(i.attributes.position.count).fill(r),1)),t.push(i)}function n(i,r,s,l,c,f,d){o(new ye(c,f,d),i,r,s,l)}function a(i,r){const s=[],l=[],c=e?3:1,f=4*(c+1);e||(r=r.length>5?[r[0],r[2],r[4],r.at(-1)]:[r[0],r.at(-1)]);for(const[v,[y,g,x,w,b]]of r.entries()){for(let z=0;z<4;z++){const M=z<2?1:-1,S=z===0||z===3?-1:1;for(let A=0;A<=c;A++){const k=(z-1+A/c)*Math.PI/2;s.push(M*(g-b)+b*Math.cos(k),y,(S<0?x:w)-S*b+b*Math.sin(k))}}if(v)for(let z=0;z<f;z++){const M=(v-1)*f+z,S=(v-1)*f+(z+1)%f;l.push(M,M+f,S+f,M,S+f,S)}}const d=s.length/3-f,[,,h,u]=r.at(-1),p=s.length/3;s.push(0,r.at(-1)[0]+.021,(u+h)*.5);for(let v=0;v<f;v++)l.push(p,d+(v+1)%f,d+v);const m=new J;m.setAttribute("position",new $(s,3)),m.setIndex(l),m.computeVertexNormals(),o(m,i)}a(0,[[.159,.787,-2.049,2.067,.207],[.237,.856,-2.137,2.173,.235],[.358,.878,-2.16,2.207,.224],[.527,.887,-2.167,2.194,.197],[.715,.904,-2.151,2.164,.181],[.78,.899,-2.141,2.13,.189],[.817,.887,-2.115,2.066,.197],[.875,.855,-2.053,1.82,.156],[.928,.832,-1.979,1.24,.148]]),a(1,[[.898,.857,-1.989,1.312,.157],[1.01,.827,-1.863,1.16,.155],[1.304,.733,-1.471,.707,.16],[1.385,.704,-1.323,.557,.163]]),a(0,[[1.362,.719,-1.404,.602,.175],[1.414,.687,-1.335,.51,.202],[1.454,.62,-1.22,.373,.232],[1.469,.532,-1.031,.22,.25]]),e&&(n(2,0,.698,-2.16,1.281,.083,.029),n(4,0,1.358,-1.425,.506,.023,.052),n(5,0,.703,-2.185,.08,.063,.017),n(2,0,.501,-2.173,.555,.166,.019),n(2,0,.375,2.19,1.507,.128,.05),n(2,0,.445,2.207,1.21,.19,.04),n(5,0,.54,2.235,.47,.108,.019),n(2,0,.252,-2.14,1.467,.121,.046),n(2,0,1.375,-1.426,1.245,.025,.1),n(2,0,1.013,-1.869,.462,.02,.025),n(5,0,.297,-2.167,1.423,.014,.014),n(5,0,.514,-2.187,.48,.115,.029));for(const i of[-1,1]){if(!e){n(3,i*.61,.677,2.179,.31,.099,.063),n(4,i*.602,.741,-2.16,.403,.094,.052),n(2,i*.788,1.16,-.28,.074,.53,.085);for(const s of[-1.4,1.39])o(new ue(.337,.337,.203,9).rotateZ(Math.PI/2),2,.835*i,.338,s),o(new Tc(.21,9).rotateY(i*Math.PI/2),5,.948*i,.338,s);continue}const r=new ye(.061,.55,.085).rotateZ(i*.289);o(r,2,i*.788,1.16,-.28),o(new ye(.055,.54,.097).rotateZ(i*.29),0,i*.788,1.16,-1.11),n(2,i*.857,.986,.836,.126,.069,.074),n(0,i*.936,.994,.83,.176,.111,.142),n(3,i*.61,.677,2.179,.31,.099,.063),n(2,i*.602,.728,-2.15,.42,.154,.064),n(4,i*.602,.766,-2.171,.408,.048,.045),n(4,i*.693,.698,-2.171,.202,.036,.042),n(4,i*.78,.732,-2.17,.039,.096,.049),n(2,i*.833,.748,-1.99,.107,.144,.23),n(4,i*.85,.762,-2.004,.095,.044,.207),n(5,i*.915,1.014,.747,.119,.074,.028),n(2,i*.562,1.425,-.405,.033,.051,1.605),n(2,i*.87,.249,0,.065,.114,2.34);for(const s of[-1.4,1.39])o(new ue(.337,.337,.203,22).rotateZ(Math.PI/2),2,.835*i,.338,s),o(new ue(.225,.225,.024,20).rotateZ(Math.PI/2),5,.949*i,.338,s),n(5,i*.9,.77,s*.55,.014,.032,.17)}return _o(t)}const m5=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function v5(e,t){return(e+48-t)%48}function g5(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,n,a,i]of m5){const r=o-e.x,s=n-e.z;if(Math.abs(r)>36||Math.abs(s)>36||v5(t,i)<26)continue;const c=Math.cos(a),f=Math.sin(a);if(c*e.dx+f*e.dz<.86||Math.abs(f*r-c*s)>4.4)continue;const d=r*c+s*f-e.half-.95;if(d<-.45||d>31||d<e.speed*e.speed/10-.45)continue;const h=Math.max(0,d);return e.desired=Math.min(e.desired,Math.sqrt(6*h),1.85*h),!0}return!1}const x5=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],y5=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function w5(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const n=o>0?y5:x5;for(let a=1;a<n.length;a++){const[i,r]=n[a-1],[s,l]=n[a];if(e<i||e>s)continue;const c=r+(l-r)*(e-i)/(s-i);if(Math.abs(c-t)<2.12)return c}return t}function b5(e,t=!0){let o=38127;const n=()=>(o=o*16807%2147483647)/2147483647,a=[];for(const[i,r]of e){let f=function(y){y=Math.max(0,Math.min(c,y));let g=0,x=s-1;for(;x-g>1;){const M=g+x>>1;l[M]>y?x=M:g=M}const w=(y-l[g])/(l[x]-l[g]||1),b=(r[g*2]*(1-w)+r[x*2]*w)*.1,z=(r[g*2+1]*(1-w)+r[x*2+1]*w)*.1;return[b,w5(b,z,r[x*2]-r[g*2])]};const s=r.length/2,l=new Float32Array(s);for(let y=1;y<s;y++)l[y]=l[y-1]+Math.hypot(r[y*2]-r[y*2-2],r[y*2+1]-r[y*2-1])*.1;const c=l[s-1],d=[];for(let y=0;y<=c+2;y+=2){const[g,x]=f(y-2.2),[w,b]=f(y+2.2),z=Math.hypot(w-g,b-x),[M,S]=f(y);d.push({x:(2*M+g+w)/4,z:(2*S+x+b)/4,dx:(w-g)/z,dz:(b-x)/z})}const h=5.7+i*1.04+n()*.45;for(let y=0;y<d.length;y++){const g=d[Math.max(0,y-2)],x=d[Math.min(d.length-1,y+5)];d[y].speed=h*Math.max(.47,1-1.6*(1-g.dx*x.dx-g.dz*x.dz))}const u=new Float64Array(d.length*5);for(let y=0;y<d.length;y++){const g=d[y];u[y*5]=g.x,u[y*5+1]=g.z,u[y*5+2]=g.speed,u[y*5+3]=g.dx,u[y*5+4]=g.dz}const p=Math.max(1,Math.floor(c/(i>=3?128:172))),m=c/p,v=n();for(let y=0;y<p;y++)a.push({path:t?d:null,samples:u,grade:i,length:c,t:m*(y+v+n()*.35)%c,speed:h,paint:n(),shape:n(),alpha:0,waiting:0,half:2.45})}return a}function M5(e,t,o,n){const a=e.t*.5|0,i=a*5,r=e.t*.5-a,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,c=s[i+4]+(s[i+9]-s[i+4])*r,f=Math.hypot(l,c)||1;return e.dx=l/f,e.dz=c/f,!0}function z5(e,t,o,n){if(e.samples)return M5(e,t,o,n);const a=Math.floor(e.t/2),i=e.path[a],r=e.path[a+1],s=e.t/2-a;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=i.dx+(r.dx-i.dx)*s,c=i.dz+(r.dz-i.dz)*s,f=Math.hypot(l,c)||1;return e.dx=l/f,e.dz=c/f,!0}function Ul(e,t,o,n){const a=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+n*e.dz)-e.half-a*t.half-i*r,Math.abs(o*e.dz-n*e.dx)-1.04-i*t.half-a*r,Math.abs(o*t.dx+n*t.dz)-t.half-a*e.half-i*1.04,Math.abs(o*t.dz-n*t.dx)-r-i*e.half-a*1.04)}function k5(e,t){const o=t.x-e.x,n=t.z-e.z;if(Math.abs(o)>46||Math.abs(n)>46)return;const a=o*e.dx+n*e.dz;if(a<0||a>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+n*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const c=Ul(e,t,o,n);if(c<1.6||Ul(e,t,o+s*i,n+s*r)<.85){const f=l>.85?Math.max(0,(c-2)*.75+.6*t.speed):Math.max(0,(c-2)*.41);e.desired=Math.min(e.desired,f)}}const An=new Array(4096),F3=new Uint16Array(An.length),el=[],S5=[];let jl=0;const F0=(e,t)=>e&63|(t&63)<<6;function cf(e){const t=F0(Math.floor(e.x/48),Math.floor(e.z/48));An[t]||(F3[jl++]=t),e.next=An[t],An[t]=e}function ff(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=20;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=An[F0(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,c=s.z-e.z;Math.abs(l)<24&&Math.abs(c)<24&&(a=Math.min(a,Ul(e,s,l,c)))}else e!==s&&(s.hsl||s.alpha>.25)&&k5(e,s);return a}const gr=new Int32Array(4096);let xr=new Int32Array(512);function A5(e){gr.fill(-1),xr.length<e.length&&(xr=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const n=F0(Math.floor(o.px/48),Math.floor(o.pz/48));xr[t]=gr[n],gr[n]=t}}function P5(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=1/0;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=gr[F0(r,i)];s>=0;s=xr[s]){const l=t[s],c=l.px-e.x,f=l.pz-e.z,d=c*e.dx+f*e.dz;if(d<-e.half-1||d>32)continue;const h=f*e.dx-c*e.dz;if(Math.abs(h)>7||(a=Math.min(a,Math.max(Math.abs(d)-e.half-.32,Math.abs(h)-1.29)),d<0))continue;const u=l.vx||0,p=l.vz||0,m=p*e.dx-u*e.dz,v=Math.max(2,e.speed-u*e.dx-p*e.dz),y=Math.min(2.5,(d+e.half)/v);if(Math.abs(h)>1.48&&Math.sign(h)*(h+y*m)>1.48)continue;const g=Math.max(0,d-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*g),g*1.8)}return a}function C5(e,t,o,n,a,i,r,s){var h;const l=Math.max(0,Math.min(.1,a)),c=S5;c.length=0;let f=0;for(;jl;)An[F3[--jl]]=null;s!=null&&s.length&&A5(s);for(const u of i){if(u.mode!=="bus"&&u.mode!=="tram"||(t-u.x)**2+(o-u.z)**2>(n+55)**2)continue;const p=u.angle*Math.PI/180,m=el[h=f++]??(el[h]={hsl:!0});m.x=u.x,m.z=u.z,m.dx=Math.sin(p),m.dz=-Math.cos(p),m.speed=u.speed||0,m.half=u.mode==="bus"?6.9:14.5,cf(m)}for(const u of e){if(u.t+=u.speed*l,u.t>=u.length&&(u.t%=u.length),!z5(u,t,o,(n+30)**2)){u.alpha=0,u.speed=u.desired,u.waiting=0;continue}u.shown=!1,cf(u),c.push(u)}for(const u of c)ff(u,!1);const d=[];for(const u of c){const p=s!=null&&s.length?P5(u,s):1/0,m=g5(u,r)||u.desired<1.1&&(s==null?void 0:s.length)&&p<3,v=u.speed-u.desired>1;u.speed+=Math.max(-5*l,Math.min(2.1*l,u.desired-u.speed)),u.waiting=!m&&u.speed<1.1?u.waiting+l:0,u.waiting>5&&(u.speed=5),u.braking=v||u.speed<1.2;const y=Math.min(ff(u,!0),p*3),g=Math.min(1,u.t/15,(u.length-u.t)/15,(n-Math.hypot(t-u.x,o-u.z))/64,y/1.35,u.waiting>4?0:1);u.alpha=Math.max(0,Math.min(u.alpha+l*2,g)),u.alpha>.01&&(u.shown=!0,d.push(u))}for(const u of c)u.next=null;return d}const Es=180,df=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]],R3={daylight:j,...Wa,...na,...pe,...Vc},yr=new G({uniforms:R3,vertexShader:`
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
${ge}
${us}
${L3}
${xe}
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
}`}),T5=new G({uniforms:R3,transparent:!0,depthWrite:!1,vertexShader:`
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
 ${ge}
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
 }`});async function I5(e){await Promise.resolve();let t;try{return await new Promise((o,n)=>{t=new Worker(new URL("/hsl-3d/assets/traffic.worker-LyFtOJkG.js",import.meta.url),{type:"module"}),t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=()=>{n(Error("Traffic worker unavailable"))},e.then(a=>t==null?void 0:t.postMessage(a)).catch(n)})}catch{return b5(await e,!1)}finally{t==null||t.terminate(),t=void 0}}function _5(e,t,o,n){let a,i,r=!1;const s=we("/traffic.json").then(d=>d.json()),l=I5(s),c=s.then(async()=>{await et(32);const d=new Jt,h=L5(d,t,i);return r=!0,i=void 0,o.extensions.has("KHR_parallel_shader_compile")&&o.compile(d,n,e),o.initTexture(yr.uniforms.registration.value),{group:d,animate:h}});Promise.all([c,l]).then(async([{group:d,animate:h},u])=>{await et(32),e.add(d),a=h(u),performance.mark("hsl-traffic",{detail:u.length})}).catch(d=>console.warn("Simulated traffic unavailable",d));const f=(d,h,u,p,m,v,y,g,x)=>a==null?void 0:a(d,h,u,p,m,v,y,g,x);return f.prepare=d=>{r||(i=d)},f}function L5(e,t,o){yr.uniforms.skyline=t;const n=document.createElement("canvas");n.width=224,n.height=1792;const a=n.getContext("2d");a.textAlign="center";for(let m=0;m<32;m++){const v=m*56;a.fillStyle="#101416",a.fillRect(0,v,224,56),a.fillStyle="#f2f4f3",a.fillRect(2,v+2,220,52),a.fillStyle="#214c99",a.fillRect(2,v+2,23,52),a.fillStyle="white",a.font="bold 11px Arial",a.fillText("FIN",13,v+45),a.fillStyle="#101416",a.font="bold 41px Arial",a.fillText(["SIM","VIS","HSL","MAP"][m%4]+"-"+(101+347*m%893),122,v+43,185)}const i=new to(n);i.anisotropy=4,yr.uniforms.registration={value:i};let r=0;function s(m){const v=new Se((o==null?void 0:o[m?0:1])??p5(m),yr,Es),y=new Se(new ze(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),T5,Es),g=new ft(new Float32Array(Es*4),4).setUsage(Je);for(const x of[v,y])x.count=0,x.frustumCulled=!1,x.geometry.setAttribute("style",g),e.add(x);return v.setColorAt(0,new Ie),v.instanceMatrix.setUsage(Je),y.instanceMatrix=v.instanceMatrix,{bodies:v,shadows:y,style:g}}const l=s(!0),c=s(!1),f=[l,c],d=Ve()?47:76,h=new R,u=new Ie,p=new tt(h,6);return m=>(v,y,g,x,w,b,z,M,S)=>{const A=x-r;r=x;for(const{bodies:C,shadows:I}of f)C.count=I.count=0;if(g>=1550||!m.length)return;const k=Math.min(930,Math.max(600,350+g*.73));let P=0;const T=C5(m,v,y,k,A,w,x,z);for(const C of T){if(P>=Es)break;const I=C.x,_=C.z,D=Y(I+1.4*C.dx,_+1.4*C.dz),F=Y(I-1.4*C.dx,_-1.4*C.dz);if(h.set(I,(D+F)/2+.035,_),M&&!M.intersectsSphere(p)&&!(S!=null&&S.intersectsSphere(p)))continue;P++;const E=Y(I-.88*C.dz,_+.88*C.dx),B=Y(I+.88*C.dz,_-.88*C.dx);C.detailed=Kt(h.distanceTo(b),d,C.detailed,14);const{bodies:O,style:se}=C.detailed?l:c,te=O.count++;r5(O.instanceMatrix.array,te*16,h,C,F-D,B-E),O.setColorAt(te,u.setRGB(...df[Math.floor(C.paint*df.length)])),se.setXYZW(te,C.shape,C.alpha*Math.min(1,(1550-g)/350),+C.braking,C.t/.337%(Math.PI*2))}for(const{bodies:C,shadows:I,style:_}of f)I.count=C.count,C.count&&(ut(_,C.count),ut(C.instanceMatrix,C.count),ut(C.instanceColor,C.count));return T}}const wr={shoreImage:{value:null},shoreProject:{value:new ke},shoreStrength:{value:0}},it=new Ac;it.layers.set(1);it.layers.enable(2);const br=new R,F5=new R,hf=new R,uf=new Ie,pf=new Ba,mf=new Ba,vf=new R;let gf,xf,tl,Us=-1/0,yf=-1/0,wf,bf=!1,yi=0;function R5(){yi=3}function D5(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let n=0;n<5;n++){const a=br.set((o-2)*.44,(n-2)*.44,0).unproject(e).sub(e.position).normalize();if(a.y>=-.01)continue;const i=-e.position.y/a.y;if(!(i>t*2.7+60)&&(a.multiplyScalar(i).add(e.position),Y(a.x,a.z)<.22))return!0}return!1}function E5(e,t,o,n,a,i,r=!1){const s=wr.shoreStrength,l=Ve();if(n>1e3||(l?!r||a<.75:a<.8)){s.value=0;return}const c=o.projectionMatrix.elements,f=gf!==c[0]||xf!==c[5];if((i-yf>160||vf.distanceToSquared(o.position)>2600||Math.abs(mf.dot(o.quaternion))<.998||f)&&(vf.copy(o.position),mf.copy(o.quaternion),gf=c[0],xf=c[5],bf=D5(o,n),yf=i),!bf){s.value=0;return}const d=Math.abs(pf.dot(o.quaternion)),h=!s.value||wf!==j.value||f||d<.996;if(s.value=1-Le.smoothstep(n,640,1e3),l&&!h&&i-Us<180||!h&&!yi&&i-Us<550&&(i-Us<50||d>.99996&&hf.distanceToSquared(o.position)<.02))return;yi&&(yi=l?0:yi-1),Us=i,wf=j.value,hf.copy(o.position),pf.copy(o.quaternion),tl??(tl=new Yt(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:Nn})),it.position.copy(o.position),it.position.y*=-1,it.up.copy(F5.set(0,1,0).applyQuaternion(o.quaternion)),it.up.y*=-1,br.set(0,0,-1).applyQuaternion(o.quaternion),br.y*=-1,it.lookAt(br.add(it.position)),it.projectionMatrix.copy(o.projectionMatrix),it.projectionMatrix.elements[0]*=.9,it.projectionMatrix.elements[5]*=.9,it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.updateMatrixWorld(),wr.shoreProject.value.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse);const u=t.background,p=e.getRenderTarget(),m=e.getClearAlpha();e.getClearColor(uf);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(tl),e.render(t,it)}finally{e.setRenderTarget(p),e.setClearColor(uf,m),t.background=u}wr.shoreImage.value=tl.texture}const Hr=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function U5(){const e=[],t=[],o=[],n=[.98,.985,.99],a=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[c,f,d,h]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let u=0;u<10;u++){const p=u*Math.PI/5,m=Math.cos(p);if(e.push(d*Math.sin(p),f+h*m,c),t.push(...s<3?r:s>=6&&s<=8&&m>.3?a:n,0),s){const v=s*10+u,y=s*10+(u+1)%10;o.push(v-10,v,y,v-10,y,y-10)}}s++}for(const c of[-1,1])for(const[f,d,h,u]of[[.035,-.084,.105,a],[.2,-.068,.129,a],[.34,-.109,.096,a],[.51,-.053,.099,a],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,n],[.71,.151,.154,i]]){const p=e.length/3;for(let m=0;m<3;m++)if(e.push(c*f,[.019,.032,.009][m],[d,d*.64+h*.36,h][m]),t.push(...m===2&&u===a?n:u,1),f>.035&&m){const v=p+m;o.push(v-4,v-3,v,v-4,v,v-1)}}const l=new J;return l.setAttribute("position",new $(e,3)),l.setAttribute("feather",new $(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function j5(){const e=U5();e.setAttribute("bend",new ft(new Float32Array(Hr.length*4),4).setUsage(Je));const t=new G({side:Oe,transparent:!0,forceSinglePass:!0,vertexShader:`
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
          // Overlapping primary feathers, fading below pixel resolution.
          float vane = abs(local.x)*32.-max(0.,abs(local.x)-.35)*local.z*34.;
          float lines = .5+.5*cos(vane*6.283);
          base *= 1.-.13*lines*lines*smoothstep(-.02,.105,local.z)
                  *(1.-smoothstep(5.,22.,length(p)));
        }
        float sun = max(0.,dot(n,vec3(.53517,.743294,.401379)));
        vec3 c = base*(vec3(.62,.68,.77)+sun*vec3(.47,.40,.31));
        float d = length(p);
        gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
      }`}),o=new Se(e,t,Hr.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(Je),o.frustumCulled=!1,o}function q5(e){const t=new Ln,o=new tt(t.position,.8),n=new ke,a=new Fo;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!j.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let c=0,f=!1;for(let d=0;d<Hr.length;d++){const h=Hr[d];if((l.x-h[0])**2+(l.z-h[1])**2>390**2)continue;const[u,p,m,v,y,g,x]=h,w=2*g/(v+y),b=w*s+x,z=.53*s+d*1.4,M=Math.cos(b),S=Math.sin(b);if(t.position.set(u+v*M,m+1.25*Math.sin(z),p+y*S),t.position.distanceToSquared(l)>286**2||(f||(a.setFromProjectionMatrix(n.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),f=!0),!a.intersectsSphere(o)))continue;i||(i=j5(),e.add(i));const A=-v*w*S,k=y*w*M,P=Math.sqrt(A*A+k*k);t.rotation.set(Math.atan2(.6625*Math.cos(z),P),Math.atan2(-A,-k),-Math.atan(v*y*w**3/(9.81*P)),"YXZ"),t.updateMatrix(),i.setMatrixAt(c,t.matrix);const T=s*(21+d*.31)+x,C=Le.smoothstep(Math.sin(z*1.6),.48,.95),I=.19+C*.59*Math.sin(T),_=-.16+C*.85*Math.sin(T-.65);i.geometry.attributes.bend.setXYZW(c++,Math.cos(I),Math.sin(I),Math.cos(_),Math.sin(_))}c&&(i.visible=!0,i.count=c,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const Wc=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,n,a,i,r,s])=>{const l=Math.hypot(n-t,a-o);return{id:e,x:t,z:o,d:l,u:(n-t)/l,v:(a-o)/l,r:i/2,h:r,lit:s}});function D3(e,t=!1){return Wc.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
 vec2 axis=vec2(${o.u},${o.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
 }`).join(`
`)}function Mr(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function zr(e,t){if(t<0||t>e.d){const o=t<0?-10:e.d+10,n=Y(...Mr(e,o))+.04;return e.h-.42+(n-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function V5(e,t,o){(e<2167.5||e>2700.5||t<2767.5||t>3296.5)&&E4(e,t,o)||(o[0]=Zn(e,t),o[1]=Zn(e+.5,t)-Zn(e-.5,t),o[2]=Zn(e,t+.5)-Zn(e,t-.5))}function Zn(e,t){const o=Y(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const n of Wc){const a=(e-n.x)*n.u+(t-n.z)*n.v;if(a>=-10&&a<=n.d+10&&Math.abs((t-n.z)*n.u-(e-n.x)*n.v)<=n.r)return Math.max(o,zr(n,a))}return o}function B5(e,t,o){const{d:n,r:a,lit:i}=o,r=(c,f,d)=>{const[h,u]=Mr(o,c,f);return[h,zr(o,c)+d,u]};function s(c,f,d,h,u,p,m,v){const y=r(f,h,m),g=r(d,h,m),x=r(d,u,m),w=r(f,u,m),b=r(f,h,p),z=r(d,h,p),M=r(d,u,p),S=r(f,u,p),A=i&&v===2&&f>=0&&d<=n?10+Math.round(100*n/l):v;c.quad(y,g,x,w,A,f,d,u-h),c.quad(b,S,M,z,3),c.quad(y,b,z,g,v===2?3:v),c.quad(x,M,S,w,v===2?3:v),c.quad(y,w,S,b,v),c.quad(g,z,M,x,v)}const l=Math.ceil(n/4)*2;for(const[c,f]of[[-10,0],[0,n/2],[n/2,n],[n,n+10]]){s(e,c,f,-a,a,-.23,0,2);for(const d of[-1,1]){const h=d*(a-.14);s(e,c,f,h-.12,h+.12,-.56,-.21,3),s(e,c,f,h-.11,h+.11,0,.135,3),s(e,c,f,h-.068,h+.068,1.08,1.18,3);for(const u of[.4,.64,.88])s(t,c,f,h-.024,h+.024,u,u+.04,4);if(c<0||f>n)for(let u=1;u<=5;u++){const p=c<0?-u*2:n+u*2;s(t,p-.045,p+.045,h-.045,h+.045,.13,1.08,4)}}}for(let c=0;c<=l;c++){const f=c*n/l;for(const d of[-1,1]){const h=d*(a-.14);s(t,f-.052,f+.052,h-.052,h+.052,.125,1.08,4),(c===0||c===l||c%5===0)&&e.post(Mr(o,f,h*.87),0,[[.23,-.5],[.23,zr(o,f)-.47,3]])}if((c===0||c===l||c%5===0)&&s(e,f-.22,f+.22,-a,a,-.8,-.52,3),i&&c%10===5){const d=a-.14;t.post(Mr(o,f,d),zr(o,f),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}const Hi=new Set;let ql=!1;function E3(e,t,o=2){const n=t&&t.length,a=n?t[0]*o:e.length;Hi.size&&Hi.clear();let i=U3(e,0,a,o,!0);const r=[];if(!i||i.next===i.prev)return r;let s=0,l=0,c=0;if(n&&(i=O5(e,t,i,o)),e.length>80*o){s=e[0],l=e[1];let f=s,d=l;for(let h=o;h<a;h+=o){const u=e[h],p=e[h+1];u<s&&(s=u),p<l&&(l=p),u>f&&(f=u),p>d&&(d=p)}c=Math.max(f-s,d-l),c=c!==0?32767/c:0}return Vl(i,r,s,l,c),r}function U3(e,t,o,n,a){let i=null;if(a===ip(e,t,o,n)>0)for(let r=t;r<o;r+=n)i=kf(r/n|0,e[r],e[r+1],i);else for(let r=o-n;r>=t;r-=n)i=kf(r/n|0,e[r],e[r+1],i);return i&&Xi(i,i.next)&&(Zi(i),i=i.next),i}function Ua(e,t=e){const o=t===e;let n=e,a;do a=!1,n!==n.next&&(Hi.size===0||!Hi.has(n))&&(Xi(n,n.next)||We(n.prev,n,n.next)===0)?((o||n===t)&&(t=n.prev),ql=!0,Zi(n),n=n.prev,a=!0):(o||n!==t)&&(n=n.next,a=!o);while(a||n!==t);return t}function Vl(e,t,o,n,a){a&&J5(e,o,n,a);let i=e,r=!1;for(;e.prev!==e.next;){const s=e.prev,l=e.next;if(We(s,e,l)<0&&(a?W5(e,o,n,a):N5(e))){t.push(s.i,e.i,l.i),Zi(e),e=l,i=l;continue}if(e=l,e===i){if(ql=!1,e=Ua(e),ql){i=e;continue}if(!r){e=$5(e,t),i=e,r=!0;continue}G5(e,t,o,n,a);break}}}function N5(e){const t=e.prev,o=e,n=e.next,a=t.x,i=o.x,r=n.x,s=t.y,l=o.y,c=n.y,f=Math.min(a,i,r),d=Math.min(s,l,c),h=Math.max(a,i,r),u=Math.max(s,l,c);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=d&&p.y<=u&&!(a===p.x&&s===p.y)&&Yr(a,s,i,l,r,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function W5(e,t,o,n){const a=e.prev,i=e,r=e.next,s=a.x,l=i.x,c=r.x,f=a.y,d=i.y,h=r.y,u=Math.min(s,l,c),p=Math.min(f,d,h),m=Math.max(s,l,c),v=Math.max(f,d,h),y=$l(u,p,t,o,n),g=$l(m,v,t,o,n);let x=e.prevZ;for(;x&&x.z>=y;){if(x.x>=u&&x.x<=m&&x.y>=p&&x.y<=v&&x!==r&&!(s===x.x&&f===x.y)&&Yr(s,f,l,d,c,h,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let w=e.nextZ;for(;w&&w.z<=g;){if(w.x>=u&&w.x<=m&&w.y>=p&&w.y<=v&&w!==r&&!(s===w.x&&f===w.y)&&Yr(s,f,l,d,c,h,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function $5(e,t){let o=e,n=!1;do{const a=o.prev,i=o.next.next;V3(a,o,o.next,i,!1)&&Yi(a,i)&&Yi(i,a)&&(t.push(a.i,o.i,i.i),Zi(o),Zi(o.next),o=e=i,n=!0),o=o.next}while(o!==e);return n?Ua(o):o}function G5(e,t,o,n,a){let i=e;do{let r=i.next.next;for(;r!==i.prev;){if(i.i!==r.i&&op(i,r)){let s=B3(i,r);i=Ua(i,i.next),s=Ua(s,s.next),Vl(i,t,o,n,a),Vl(s,t,o,n,a);return}r=r.next}i=i.next}while(i!==e)}let Bl=!1;function O5(e,t,o,n){const a=[];for(let i=0,r=t.length;i<r;i++){const s=t[i]*n,l=i<r-1?t[i+1]*n:e.length,c=U3(e,s,l,n,!1);c===c.next&&Hi.add(c),a.push(tp(c))}a.sort(H5),Y5(e.length/n,t.length),q3(o,o),Bl=!0;for(let i=0;i<a.length;i++)o=X5(a[i],o);return Bl=!1,Ua(o)}function H5(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function X5(e,t){const o=K5(e,t);if(!o)return t;const n=B3(o,e),a=n.next;return q3(o,a.next),Ua(n,n.next),Ua(o,o.next)}const j3=16;let Ue=new Float64Array(0),Xr=0;const Nl=[],Wl=[];function Y5(e,t){const o=Math.ceil((e+2*t)/j3)+t+2;Ue.length<o*4&&(Ue=new Float64Array(o*4)),Xr=0}function q3(e,t){let o=e;do{const n=Xr++;Nl[n]=o;let a=o.x,i=o.y,r=o.x,s=o.y,l=0;do{const f=o.next;o.z=n,f.x<a&&(a=f.x),f.x>r&&(r=f.x),f.y<i&&(i=f.y),f.y>s&&(s=f.y),o=f}while(++l<j3&&o!==t);Wl[n]=o;const c=n*4;Ue[c]=a,Ue[c+1]=i,Ue[c+2]=r,Ue[c+3]=s}while(o!==t)}function Z5(e,t){const o=e.z*4;t.x<Ue[o]&&(Ue[o]=t.x),t.y<Ue[o+1]&&(Ue[o+1]=t.y),t.x>Ue[o+2]&&(Ue[o+2]=t.x),t.y>Ue[o+3]&&(Ue[o+3]=t.y)}function Mf(e){let t=Wl[e];for(;t.prev.next!==t;)t=t.next;return Wl[e]=t,t}function zf(e){let t=Nl[e];for(;t.prev.next!==t;)t=t.next;return Nl[e]=t,t}function K5(e,t){let o=t;const n=e.x,a=e.y;let i=-1/0,r;if(Xi(e,o))return o;for(let h=0,u=0;h<Xr;h++,u+=4){if(a<Ue[u+1]||a>Ue[u+3]||Ue[u]>n||Ue[u+2]<=i)continue;const p=Mf(h);o=zf(h);do{if(o.prev.next===o){if(Xi(e,o.next))return o.next;if(a<=o.y&&a>=o.next.y&&o.next.y!==o.y){const m=o.x+(a-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=n&&m>i&&(i=m,r=o.x<o.next.x?o:o.next,m===n))return r}}o=o.next}while(o!==p)}if(!r)return null;const s=r.x,l=r.y,c=Math.min(a,l),f=Math.max(a,l);let d=1/0;for(let h=0,u=0;h<Xr;h++,u+=4){if(Ue[u+2]<s||Ue[u]>n||Ue[u+3]<c||Ue[u+1]>f)continue;const p=Mf(h);o=zf(h);do{if(o.prev.next===o&&n>=o.x&&o.x>=s&&n!==o.x&&Yr(a<l?n:i,a,s,l,a<l?i:n,a,o.x,o.y)){const m=Math.abs(a-o.y)/(n-o.x);(Yi(o,e)||o.y===a&&o.next.y===a&&o.next.x>n)&&(m<d||m===d&&(o.x>r.x||o.x===r.x&&Q5(r,o)))&&(r=o,d=m)}o=o.next}while(o!==p)}return r}function Q5(e,t){return We(e.prev,e,t.prev)<0&&We(t.next,e,e.next)<0}const Et=[];let sn=[],ma=new Uint32Array(0),Kn=new Uint32Array(0);const Qn=new Uint32Array(256);function J5(e,t,o,n){let a=e,i=0;do a.z=$l(a.x,a.y,t,o,n),Et[i++]=a,a=a.next;while(a!==e);ep(i);let r=null;for(let s=0;s<i;s++){const l=Et[s];l.prevZ=r,r&&(r.nextZ=l),r=l}r.nextZ=null,Et.fill(null,0,i),sn.fill(null,0,i)}function ep(e){if(e<=32){for(let t=1;t<e;t++){const o=Et[t],n=o.z;let a=t-1;for(;a>=0&&Et[a].z>n;)Et[a+1]=Et[a],a--;Et[a+1]=o}return}ma.length<e&&(ma=new Uint32Array(e),Kn=new Uint32Array(e),sn=new Array(e));for(let t=0;t<e;t++)ma[t]=Et[t].z;js(e,Et,ma,sn,Kn,0),js(e,sn,Kn,Et,ma,8),js(e,Et,ma,sn,Kn,16),js(e,sn,Kn,Et,ma,24)}function js(e,t,o,n,a,i){Qn.fill(0);for(let s=0;s<e;s++)Qn[o[s]>>>i&255]++;let r=0;for(let s=0;s<256;s++){const l=Qn[s];Qn[s]=r,r+=l}for(let s=0;s<e;s++){const l=o[s],c=Qn[l>>>i&255]++;n[c]=t[s],a[c]=l}}function $l(e,t,o,n,a){return e=(e-o)*a|0,t=(t-n)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function tp(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function Yr(e,t,o,n,a,i,r,s){return(a-r)*(t-s)>=(e-r)*(i-s)&&(e-r)*(n-s)>=(o-r)*(t-s)&&(o-r)*(i-s)>=(a-r)*(n-s)}function op(e,t){const o=Xi(e,t)&&We(e.prev,e,e.next)>0&&We(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||Yi(e,t)&&Yi(t,e)&&(We(e.prev,e,t.prev)!==0||We(e,t.prev,t)!==0))&&!ap(e,t)&&(o||np(e,t))}function We(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function Xi(e,t){return e.x===t.x&&e.y===t.y}function V3(e,t,o,n,a=!0){const i=We(e,t,o),r=We(e,t,n),s=We(o,n,e),l=We(o,n,t);return(i>0&&r<0||i<0&&r>0)&&(s>0&&l<0||s<0&&l>0)?!0:a?!!(i===0&&qs(e,o,t)||r===0&&qs(e,n,t)||s===0&&qs(o,e,n)||l===0&&qs(o,t,n)):!1}function qs(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function ap(e,t){const o=Math.min(e.x,t.x),n=Math.max(e.x,t.x),a=Math.min(e.y,t.y),i=Math.max(e.y,t.y);let r=e;do{const s=r.next;if(r.x>n&&s.x>n||r.x<o&&s.x<o||r.y>i&&s.y>i||r.y<a&&s.y<a){r=s;continue}if(r.i!==e.i&&s.i!==e.i&&r.i!==t.i&&s.i!==t.i&&V3(r,s,e,t))return!0;r=s}while(r!==e);return!1}function Yi(e,t){return We(e.prev,e,e.next)<0?We(e,t,e.next)>=0&&We(e,e.prev,t)>=0:We(e,t,e.prev)<0||We(e,e.next,t)<0}function np(e,t){let o=e,n=!1;const a=(e.x+t.x)/2,i=(e.y+t.y)/2;do{const r=o.next;o.y>i!=r.y>i&&a<(r.x-o.x)*(i-o.y)/(r.y-o.y)+o.x&&(n=!n),o=r}while(o!==e);return n}function B3(e,t){const o=Gl(e.i,e.x,e.y),n=Gl(t.i,t.x,t.y),a=e.next,i=t.prev;return e.next=t,t.prev=e,o.next=a,a.prev=o,n.next=o,o.prev=n,i.next=n,n.prev=i,n}function kf(e,t,o,n){const a=Gl(e,t,o);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Zi(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Bl&&Z5(e.prev,e.next)}function Gl(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function ip(e,t,o,n){let a=0;for(let i=t,r=o-n;i<o;i+=n)a+=(e[r]-e[i])*(e[i+1]+e[r+1]),r=i;return a}const sp=new G({uniforms:{daylight:j,...pe},side:Oe,vertexShader:`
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
    ${xe}
    ${ge}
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
    }`}),Ki=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),kr=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o],bt=(e,t)=>[e[0],t,e[1]],xn=e=>Y(e[0],e[1]);class Sf{constructor(){As(this,"xyz",[]);As(this,"st",[]);As(this,"kind",[])}triangle(t,o,n,a,i){this.xyz.push(...t,...o,...n),this.st.push(...i),this.kind.push(a,a,a)}quad(t,o,n,a,i,r=0,s=1,l=1){this.triangle(t,o,n,i,[r,0,s,0,s,l]),this.triangle(n,a,t,i,[s,l,r,l,r,0])}post([t,o],n,a){for(let i=0;i<8;i++){const r=i*Math.PI/4,s=r+Math.PI/4,l=(c,[f,d])=>[t+Math.cos(c)*f,n+d,o+Math.sin(c)*f];for(let c=1;c<a.length;c++){const f=a[c-1],d=a[c];d[0]===0?this.triangle(l(r,f),l(s,f),l(r,d),d[2],[0,0,1,0,0,1]):this.quad(l(r,f),l(s,f),l(s,d),l(r,d),d[2])}}}mesh(){const t=new J;t.setAttribute("position",new $(this.xyz,3)),t.setAttribute("uv",new $(this.st,2)),t.setAttribute("finish",new A0(this.kind,1)),t.computeBoundingSphere();const o=new fe(t,sp);return o.layers.enable(1),o}}function rp(e,t,o,n,a){const i=o[n-1],r=o[n],s=Ki(i,r);if(s<.09)return;const l=(h,u)=>h===i?yn(o,n-1,u):h===r?yn(o,n,u):[h[0]-(r[1]-i[1])*u/s,h[1]+(r[0]-i[0])*u/s],c=Math.ceil(s/4);let f=0;const d=h=>Math.max(a&&h[0]<2582?2.2:.88,xn(h)+.21,xn(l(h,-.95))+.12);for(let h=0;h<c;h++){const u=h===0?i:kr(i,r,h/c),p=h===c-1?r:kr(i,r,(h+1)/c),m=d(u),v=d(p),y=bt(l(u,.18),m),g=bt(l(p,.18),v),x=bt(l(u,-.95),m),w=bt(l(p,-.95),v);e.quad(bt(l(u,.18),-.16),bt(l(p,.18),-.16),g,y,0,f,f+s/c,m+.16),e.quad(y,g,w,x,1,f,f+s/c),e.quad(x,w,bt(l(p,-1.68),xn(l(p,-1.68))-.06),bt(l(u,-1.68),xn(l(u,-1.68))-.06),0,f,f+s/c),h===0&&n===1&&e.quad(y,x,bt(l(u,-.95),-.15),bt(l(u,.18),-.15),0),h===c-1&&n===o.length-1&&e.quad(g,w,bt(l(p,-.95),-.15),bt(l(p,.18),-.15),0),f+=s/c}for(let h=7;h<s-3;h+=20){const u=kr(i,r,h/s),p=d(u);t.post(l(u,-.42),p,[[.25,-.11],[.25,.075,4],[.155,.09,4],[.155,.38,4],[.26,.41,5],[.26,.505,5],[0,.505,5]]),t.post(l(u,.29),p,[[.19,-p-.06],[.19,-.14,4],[0,-.14,4]])}}function Jn(e,t,o,n,a,i=!1){const r=o.flat(),s=E3(r);let l=0,c=0;for(let y=0;y<o.length;y++){const g=Ki(o[y],o[(y+1)%o.length]);g>c&&(l=y,c=g)}if(!c)return;const f=o[l],d=o[(l+1)%o.length],h=(d[0]-f[0])/c,u=(d[1]-f[1])/c,p=([y,g])=>[(y-f[0])*h+(g-f[1])*u,(g-f[1])*h-(y-f[0])*u],m=a??(y=>Math.max(n?1.05:.61,xn(y)+.16)),v=y=>bt(y,m(y));for(let y=0;y<s.length;y+=3){const g=o[s[y]],x=o[s[y+1]],w=o[s[y+2]];e.triangle(v(g),v(x),v(w),n?1:2,[...p(g),...p(x),...p(w)])}for(let y=0;y<o.length;y++){const g=o[y],x=o[(y+1)%o.length],w=Ki(g,x);if(e.quad(v(g),v(x),bt(x,-.1),bt(g,-.1),n?0:3,0,w),!i)for(let b=3;b<w-1;b+=12){const z=kr(g,x,b/w);t.post(z,0,[[.12,-.1],[.12,m(g)+(m(x)-m(g))*b/w+.24,3],[0,m(g)+(m(x)-m(g))*b/w+.24,7]])}}}function lp(e,t){const o=t[0]>2497&&t[0]<2581&&t[1]>2775&&t[1]<2804?2.13:xn(t);e.post(t,o,[[.047,-.15],[.047,1.63,4],[0,1.63,4]]);const n=(a,i)=>{const r=a*Math.PI/10,s=i*Math.PI/3,l=.31+.061*Math.cos(s);return[t[0]+l*Math.cos(r),o+1.23+l*Math.sin(r),t[1]+.125+.061*Math.sin(s)]};for(let a=0;a<20;a++)for(let i=0;i<6;i++)e.quad(n(a,i),n(a+1,i),n(a+1,i+1),n(a,i+1),a%5===0?7:6)}function yn(e,t,o){const n=e[Math.max(0,t-1)],a=e[t],i=e[Math.min(e.length-1,t+1)],r=(f,d)=>{const h=Ki(f,d)||1;return[(f[1]-d[1])/h,(d[0]-f[0])/h]},s=r(n,a),l=r(a,i),c=o/Math.max(.5,1+s[0]*l[0]+s[1]*l[1]);return[a[0]+(s[0]+l[0])*c,a[1]+(s[1]+l[1])*c]}function*cp(e,t){var l;const o=new Map;function n([c,f]){const d=Math.floor(c/960)+":"+Math.floor(f/960);return o.has(d)||o.set(d,[new Sf,new Sf]),o.get(d)}for(const c of Wc)B5(...n([c.x,c.z]),c),yield;const a=new Map(t.walls.map(([,c])=>[c[0].join(),c])),i=new Set(t.walls.map(([,c])=>c.at(-1).join())),r=[];for(const[c,f]of a){if(i.has(c))continue;const d=f.slice(),h=new Set([c]);for(;a.has(d.at(-1).join())&&!h.has(d.at(-1).join());){const u=d.at(-1).join();h.add(u),d.push(...a.get(u).slice(1))}r.push(d)}const s=(l=t.walls.find(([c])=>c===117426265))==null?void 0:l[1][0];for(const c of r){const f=c[0]===s;if(f){const d=()=>2.13;Jn(...n(c[1]),c.slice(1,9),!0,d,!0),Jn(...n(c[9]),[...c.slice(9),[2497,2796]],!0,d,!0)}for(let d=1;d<c.length;d++)rp(...n(c[d]),c,d,f),yield}for(const[c,f,d,h]of t.decks){const u=n(h[0]);if(c===117426287)Jn(...u,h.slice(0,-1),d,([p,m])=>Math.min(2.13,1.16+.081*(p-2484.5)+.054*(m-2790.86)));else if(!f)Jn(...u,h.slice(0,-1),d);else for(let p=1;p<h.length;p++){const m=h[p-1],v=h[p];Ki(m,v)<.1||Jn(...u,[yn(h,p-1,f/2),yn(h,p,f/2),yn(h,p,-f/2),yn(h,p-1,-f/2)],d)}yield}for(const c of t.rings)lp(n(c)[1],c),yield;for(const c of o.values())for(const[f,d]of c.entries()){if(!d.xyz.length)continue;const h=d.mesh(),u=new z0,{center:p,radius:m}=h.geometry.boundingSphere;u.position.copy(p),h.position.copy(p).multiplyScalar(-1),u.addLevel(h,0),u.addLevel(new Jt,m+(f?320:1700),.08),e.add(u),yield}ra()}async function fp(e){try{const t=await we("/harbor.json");if(!t.ok)throw Error(t.status);const[o]=await Promise.all([t.json(),jc()]),n=cp(e,o);let a=performance.now();for(;!n.next().done;)performance.now()-a<3||(await new Promise(requestAnimationFrame),a=performance.now())}catch(t){console.warn("Harbour unavailable",t)}}function N3(e){const t=new Cc(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const dp=`
varying vec2 st;
void main(){
 st=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`,hp=`
varying vec2 st;
uniform sampler2D frame,depths;
uniform vec2 pixel;
uniform vec2 rayScale,depthScale;
uniform vec3 rayOrigin;
uniform bool daylight;
// The inverse perspective matrix is sparse, even with a shifted
// principal point. Share its centre ray across all 17 depth reads.
vec3 positionAt(vec2 uv,vec3 ray){
 float d=textureLod(depths,uv,0.).r;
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
   vec3 v=positionAt(uv+offset,ray+vec3(2.*rayScale*offset,0.))-p;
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
}`,Af=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
 gl_FragColor=sum/9.;
}`,up=`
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
}`,pp=`
uniform sampler2D frame;
void main(){
 gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;function W3(e,t=!1){const o=new b0(1,1,M0),n=new Yt(1,1,{depthTexture:t?null:o,resolveDepthBuffer:!t,samples:e}),a=new Yt(1,1,{depthBuffer:!1}),i=new Yt(1,1,{depthBuffer:!1}),r=new Yt(1,1,{depthBuffer:!1}),s=new J;s.setAttribute("position",new $([-1,-1,0,3,-1,0,-1,3,0],3));const l={daylight:j,frame:{value:n.texture},depths:{value:o},pixel:{value:new Ht},rayScale:{value:new Ht},rayOrigin:{value:new R},depthScale:{value:new Ht},glow:{value:a.texture},wide:{value:r.texture}},c=new pu;function f(g,x=l){const w=new fe(s,new G({vertexShader:dp,fragmentShader:g,uniforms:x,depthWrite:!1,depthTest:!1}));return w.frustumCulled=!1,w}const d=f(hp),h=f(up),u=f(pp),p={value:new Ht},m={value:new Ht},v=f(Af,{glow:l.glow,tap:p}),y=f(Af,{glow:{value:i.texture},tap:m});return(g,x,w,b,z,M,S)=>{if(n.setSize(M,S),g.setRenderTarget(n),b?J2(g,x,w,b,n):g.render(x,w),!z){g.setRenderTarget(null),g.render(u,c);return}a.setSize(Math.ceil(M/2),Math.ceil(S/2)),i.setSize(Math.ceil(M/6),Math.ceil(S/6)),r.setSize(Math.ceil(M/12),Math.ceil(S/12)),l.pixel.value.set(1/M,1/S);const A=w.projectionMatrixInverse.elements;l.rayScale.value.set(A[0],A[5]),l.rayOrigin.value.set(A[12],A[13],A[14]),l.depthScale.value.set(A[11],A[15]),p.value.set(2/M,2/S),m.value.set(8/M,8/S),g.setRenderTarget(a),g.render(d,c),g.setRenderTarget(i),g.render(v,c),g.setRenderTarget(r),g.render(y,c),g.setRenderTarget(null),g.render(h,c)}}let Pf,Cf;function mp(e,t,o,n,a){if(!e.sceneSamples)return e.render(t,o);Cf??(Cf=W3(e.sceneSamples,!0)),Cf(e,t,o,0,!1,n,a)}function $3(e,t){return t>=.8&&!Ve()&&e.capabilities.maxSamples>=4}function R0(e,t){return e.sceneSamples||$3(e,t)?new Yt(1,1):null}function G3(e,t,o,n,a){const i=R0(e,n),r=e.getRenderTarget();try{i&&e.setRenderTarget(i),e.compileAsync(t,o,a).catch(()=>{})}finally{i&&(e.setRenderTarget(r),i.dispose())}}function vp(e,t,o,n,a=0){const i=$3(e,n);if(!i&&!e.sceneSamples){a?J2(e,t,o,a):e.render(t,o);return}Pf??(Pf=W3(e.sceneSamples||4));const{width:r,height:s}=e.domElement;Pf(e,t,o,a,i,r,s)}function Zr(e){return{attendance:e.attendance,size:e.size,skin:e.skin,hair:e.hair,coat:e.coat,choice:e.choice,x:e.x??-0,z:e.z??-0,yaw:e.yaw??-0,length:e.length??-0,start:e.start??-0,speed:e.speed??-0,offset:e.offset??-0,route:e.route,duration:e.duration??-0,seated:!!e.seated,market:!!e.market,seller:!!e.seller,locked:!!e.locked,riding:!1,crosses:!1,detailed:!1,shelters:void 0,next:null,grip:e.grip,angles:new Float32Array(6),time:void 0,dt:-0,distance:-0,dx:e.dx??-0,dz:e.dz??-0,vx:-0,vz:-0,ax:e.ax??-0,az:e.az??-0,px:e.px??-0,pz:e.pz??-0,lastX:-0,lastZ:-0,lastAx:-0,lastAz:-0,avoidX:-0,avoidZ:-0,y:e.y??-0,ground:e.ground,raise:e.raise??-0,dir:e.dir??-0,lean:-0,walk:-0,lift:-0,phase:e.phase??-0}}const wi=new Map,Ol=[],O3=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function gp(e,t){wi.clear(),Ol.length=0;for(const[,,o,n,a,,,i,r]of e){if(!(n&2))continue;const s=Math.cos(o),l=Math.sin(o),c={x:i,z:r,c:s,s:l};for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){const y=O3(i,r)+m+v*65536;wi.has(y)||wi.set(y,[]),wi.get(y).push(c)}if(!(n&4))continue;let f=127;for(const m of a)f=(f*173+m.charCodeAt(0))%2147483647;const d=f;let h=0;const u=()=>(f=f*16807%2147483647)/2147483647,p=u();if(!(p>.49&&a!=="H2044"))for(const m of p<.095?[-.194,1.008]:[.121+u()*.687]){const v=i+m*s-.174*l,y=r+m*l+.174*s,g=Zr({attendance:$r(d+h++),seated:!0,locked:!0,dx:0,dz:0,px:v,pz:y,ax:v,az:y,raise:0,ground:0,y:t(i,r)+.074,dir:Math.PI-o,phase:u(),size:.908+u()*.13,skin:Math.sqrt(u()),hair:u(),choice:u()});Ol.push(g)}}}function xp(e,t,o,n,a,i,r=1){for(const s of Ol)s.attendance>=r||(s.ax-n)**2+(s.az-a)**2>i*i||(s.distance=(s.ax-o.x)**2+(s.az-o.z)**2+(s.y-o.y)**2,s.coat=t[Math.floor(s.choice*t.length)],e.push(s))}function yp(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const n=o?-.268:.096,a=-Math.acos((t-.078-.411*Math.cos(n))/.441),i=o*3;e.angles[i]=a,e.angles[i+1]=n-a,e.angles[i+2]=-n}}function wp(e){const t=wi.get(O3(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:n,c:a,s:i}of t){const r=e.ax-o,s=e.az-n;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,c=r*e.dz-s*e.dx,f=Math.abs(e.dx*a+e.dz*i),d=Math.abs(e.dz*a-e.dx*i),h=2.1*f+.71*d+.4,p=2.1*d+.71*f+.42-Math.abs(c);if(p<=0)continue;const m=Math.max(0,Math.min(1,1-(Math.abs(l)-h)/(2.3+p*1.35))),v=(c<-1e-4?-1:1)*p*m*m*(3-2*m);e.ax+=e.dz*v,e.az-=e.dx*v}e.dt||(e.px=e.ax,e.pz=e.az)}}function bp(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:n,s:a}of e.shelters){const i=(e.px-t)*n+(e.pz-o)*a,r=(e.pz-o)*n-(e.px-t)*a,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*n,e.pz+=Math.sign(i)*s*a):(e.px-=Math.sign(r||1)*l*a,e.pz+=Math.sign(r||1)*l*n))}}const Mp=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),wn={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:Mp}};let Tf=!1;function H3(){if(Tf||typeof document>"u")return;Tf=!0;const e=Ve();for(const[t,o,n]of[["/commuters.webp",wn.faceSheet,wn.faceReady],["/outerwear.webp",wn.fabricSheet,wn.fabricReady]])we(t).then(a=>{if(!a.ok)throw Error(a.statusText);return a.blob()}).then(a=>Ro(a,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async a=>{const i=new Bt(a);i.flipY=!1,i.anisotropy=4,await et(),i.needsUpdate=!0,o.value=i,n.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const zp=`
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
`,Hl=`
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
`,Wn=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}],$c=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),X3={value:0};function Y3(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const n of Wn){const a=e-n.x,i=t-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw),l=Math.abs(-a*s-i*r-4.85)-4.85,c=Math.abs(r*a-s*i)-n.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,c))+Math.min(0,Math.max(l,c)))}return o}function kp(e,t,o=0){return Y3(e,t)<=o}function Z3(e,t){const o=Math.max(0,Math.min(1,(2.5-Y3(e,t))/1.48));return 4.93*o*o*(3-2*o)}const Sp=Wn.map(({x:e,z:t,yaw:o,width:n})=>{const a=Math.cos(o),i=Math.sin(o);return`{
  vec2 d=pos.xz-vec2(${e},${t});
  float along=dot(d,vec2(${-i},${-a}));
  if(along>1.46&&along<9.19&&abs(dot(d,vec2(${a},${-i})))<${(n/2-.37).toFixed(3)})discard;
 }`}).join(`
`);let ei;function Ap(){if(ei)return ei;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,n]of Wn.entries()){const a=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,a,1024,128),t.fillStyle="#cf1525",t.fillRect(0,a,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,a+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,a+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,a+43,288),t.fillStyle="#10549b",t.fillRect(0,a+75,65,53),t.fillRect(957,a+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(n.code,17,a+105),t.fillText(n.code,973,a+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,a+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,n]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const a=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(a,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(n,a-28,i+27,98)}return ei=new to(e),ei.anisotropy=4,ei}function Pp(e,t,o){for(const[n,a]of Wn.entries())o[n].forEach((i,r)=>{const s=r===1,l=new G({uniforms:{daylight:j,...pe,treadPhase:X3,...$c[a.code==="K"?0:1],signs:{value:Ap()}},transparent:s,depthWrite:!s,side:s?Oe:mu,vertexShader:`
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
    ${xe}
    ${ge}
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
    }`});l.forceSinglePass=!0;const c=new fe(i,l);c.rotation.y=a.yaw,c.position.set(a.x,t(a.x,a.z)+.01,a.z),s||c.layers.enable(1),e.group.add(c),e.concourse.push(c)})}const[Xt,Cp]=Wn,rn=216,Qi=.76,Ti=20,Sr=e=>Math.max(0,Math.min(1,e));function uo(e){const t=Sr(e);return t*t*(3-2*t)}const va=(e,t,o)=>new R(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),Kr=1.61,If=9.21;function Gc(e,t){return t?.995:e===Xt?-.995:1.835}function Oc(e){return Y(e.x,e.z)+.01}function K3(e){const t=Gc(e,!1),o=e===Xt?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],n=new zn([va(e,t,Kr),va(e,t,.15),va(e,t,-3.3),...o.map(([a,i])=>new R(a,0,i)),va(Xt,.995,-6.8),va(Xt,.995,-3.6),va(Xt,.995,.15),va(Xt,.995,Kr)]);return n.arcLengthDivisions=512,{path:n,length:n.getLength(),p:e}}const Tp=K3(Xt),Ip=K3(Cp),Qr=new R,Jr=new R,kt=new R;function _p(e){return Array.from({length:rn/12},(t,o)=>{const n=o*7%18;return Zr({attendance:$r(o),route:o%2?Ip:Tp,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*n,skin:.38+.033*n,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],grip:new Float32Array(4)})})}function Xl(e,t){const n=Math.min(.82,e);return .5*e+(t-.5)*(e-n+n*n/(2*.82))}function Lp(e,t){const{path:o,length:n,p:a}=e.route,i=e.duration*Qi,r=(n-.41)/(i-.82),s=i-t,l=t<i/2?Xl(t,r):n-Xl(s,r),c=Math.min(l,n-l),f=l<n/2?a:Xt,d=Kr-c;o.getPointAt(Sr(l/n),kt),o.getPointAt(Sr((l-.05)/n),Qr),o.getPointAt(Sr((l+.05)/n),Jr);const h=-Math.sign(Gc(f,l>n/2))*.435*(1-uo(c/1.26));kt.x+=h*Math.cos(f.yaw),kt.z-=h*Math.sin(f.yaw);const u=.05*e.size*(1-uo(Math.min(t,s)/.76)),p=l>n/2?-1:1;kt.x-=p*u*Math.sin(f.yaw),kt.z-=p*u*Math.cos(f.yaw);const m=uo((c-1.6)/.49),v=Oc(f)+.03+.039*uo((d-1.06)/.15);e.y=v+(Y(kt.x,kt.z)-v)*m,e.walk=uo(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=c<3.3,e.ground=m,e.riding=!1,e.raise=0}function _f(e,t,o,n){const a=o?n:Ti-n,i=Kr+.38*a,r=Gc(t,o),s=.069-3.863*Math.min(20,a)/20;e.riding=a<=Ti,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=Oc(t)+s;let l=i;const c=-Math.sign(r)*.435;let f=r+c,d=t.yaw+(o?Math.PI:0);if(!e.riding){const m=(a-Ti)*Qi,v=t===Xt?11.55:14.15,y=Xl(m,1.21),g=uo((y+If-v-1.92)/1.52);if(f=(r+c*(1-uo(y/1.55)))*(1-g),l=If+y,l>v+3.46)return!1;d+=Math.atan2(Math.sign(r)*g*1.35,1),e.walk=uo(m/.78),e.phase=(1+(o?y:-y)/(1.27*e.size)%1)%1}if(e.riding){const m=t===Xt?1:-1,v=o?.085:.146,y=-.978+.055+(5.508-i-(o?1:-1)*(v-.05*e.size))*.5;e.grip[0]=m*uo((a-.25)/1.47)*uo((19.92-a)/1.47),e.grip[1]=m*((t===Xt?.846:.876)-.435)/e.size,e.grip[2]=(y+.034-s)/e.size,e.grip[3]=v/e.size}const h=Math.sin(d),u=Math.cos(d),p=.05*e.size*(1-e.walk);return kt.set(t.x+f*Math.cos(t.yaw)-l*Math.sin(t.yaw)-h*p,0,t.z-f*Math.sin(t.yaw)-l*Math.cos(t.yaw)-u*p),Qr.copy(kt),Jr.set(kt.x+h,0,kt.z+u),e.raise=e.y-Y(kt.x,kt.z),!0}function Fp(e,t){e.grip[0]=0;let n=((t/Qi-e.offset)%rn+rn)%rn;n>rn/3&&(n-=rn);const a=n+e.duration+Ti;if(n>=0){if(!_f(e,Xt,!0,n))return!1}else if(a<=Ti){if(!_f(e,e.route.p,!1,a))return!1}else Lp(e,(n+e.duration)*Qi);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(Jr.x-Qr.x,Jr.z-Qr.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=kt.x,e.az=kt.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function Rp(e){if(!e.riding)return;const t=e.px<140?0:1,o=Wn[t],n=$c[t],a=n.occupants.value;if(a>=5)return;n.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),c=n.riders.value;c[4*a]=i*s-r*l,c[4*a+1]=e.y-Oc(o),c[4*a+2]=i*l+r*s,c[4*a+3]=e.size,n.coats.value.set(e.coat,a*3)}function Dp(e){for(const t of $c)t.occupants.value=0;X3.value=e/Qi%1}function Ep({rings:e,add:t}){function o(a,i,r,s,l=1,c=1){const f=new zn(i.map(([h,u,p])=>new R(h/l,u,p/c))),d=new ki(f,r,s,6);d.scale(l,1,c),t(d,0,0,0,a)}function n(a,i,r,s,l,c,f,d=0){const h=new ye(l,c,f).rotateZ(d);t(h,i,r,s,a)}for(const a of[-1,1])o(20,[[.109*a,1.355,-.174],[.116*a,1.437,-.104],[.123*a,1.498,-.031],[.128*a,1.485,.048],[.127*a,1.405,.128],[.132*a,1.306,.127],[.145*a,1.217,.1],[.166*a,1.147,.052],[.176*a,1.112,-.013],[.12*a,1.084,-.151]],11,.014,2.1),n(21,.133*a,1.298,.136,.049,.022,.014,-a*.09),o(22,[[.077*a,1.132,.101],[.092*a,1.11,.117],[.134*a,1.014,.115],[.156*a,.97,.076]],4,.009,1.5),o(23,[[.063*a,1.468,.105],[.056*a,1.431,.149],[.057*a,1.38,.164],[.051*a,1.327+.022*a,.163]],4,.0038),n(24,.051*a,1.323+.022*a,.163,.008,.021,.008),o(25,[[.086*a,1.479,.064],[.092*a,1.431,.122],[.071*a,1.355,.159],[.038*a,1.282,.157],[.012*a,1.196,.13]],5,.014,2.15,.84);e(26,0,0,-.106,[[1.239,0,0],[1.28,.101,.079,-.027],[1.36,.147,.093,-.035],[1.433,.16,.105,-.018],[1.461,.149,.097,-.015],[1.495,.136,.091],[1.526,.109,.071,.016],[1.51,.072,.036,.034],[1.464,0,0,.026]],12),e(27,0,0,-.234,[[1.047,0,0],[1.056,.113,.039],[1.085,.134,.05],[1.194,.131,.054],[1.222,.117,.037],[1.232,0,0]],10),o(28,[[-.122,1.172,-.246],[-.106,1.205,-.269],[0,1.211,-.284],[.106,1.205,-.269],[.122,1.172,-.246]],8,.005),o(28,[[-.054,1.396,-.166],[-.039,1.456,-.177],[.039,1.456,-.177],[.054,1.396,-.166]],6,.009),n(29,-.081,1.188,-.279,.012,.043,.012,-.15),n(30,0,1.314,-.259,.062,.032,.012),n(31,.003,1.382,.157,.012,.037,.016,.16);for(const a of[1.174,1.076,.978,.88])n(32,.034,a,a>1?.134:.149,.016,.016,.015)}const Up=`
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
`,jp=`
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
`,Q3=[[1450,57,-55,66],[1527,59,-48,71],[1556,50,-39,85],[1561,32,-32,111],[1574,49,-37,122],[1590,60,-53,121],[1604,65,-68,125],[1618,73,-77,123,2],[1627,75,-80,120,17],[1636,78,-82,119,28],[1648,80,-83,120,20,2],[1665,80,-83,120,11,8],[1676,80,-82,123,4,3],[1684,81,-81,125,1],[1702,81,-79,123],[1729,79,-74,119],[1750,74,-64,108],[1773,54,-44,87],[1787,30,-15,58],[1790,1,22,24]],Lf=[0,5,10,15,23,32,44,58,74,90,116,146,180],ln=[...Lf,...Lf.slice(1,-1).reverse().map(e=>360-e)];function J3([e,t,o,n,a=0,i=0],r){const s=r*Math.PI/180,l=Math.sin(s)*t,c=Math.cos(s),f=(n+o)/2+(n-o)/2*(c>0?Math.pow(c,.67):c),d=Math.abs(l),h=c<0?0:a*Math.exp(-((d/12)**2))-i*Math.exp(-(((d-32)/16)**2));return[l,e,f+h]}const Pn=Q3.map(e=>ln.map(t=>J3(e,t)));function qp(e,t){const o=Pn.findIndex(r=>r[0][1]>=t);function n(r){const s=r.findIndex(h=>h[0]>=Math.abs(e));if(!s)return r[0][2];const[l,,c]=r[s-1],[f,,d]=r[s];return c+(d-c)*(Math.abs(e)-l)/(f-l)}const a=Pn[o-1],i=Pn[o];return n(a)+(n(i)-n(a))*(t-a[0][1])/(i[0][1]-a[0][1])}function ed({oval:e,add:t,indexed:o=!1,comb:n=0}){function a(c,f,d=!1){const h=new J,u=[],p=f[0].length;for(let m=1;m<f.length;m++)for(let v=0;v<p-(d?0:1);v++){const y=m*p+v,g=m*p+(v+1)%p;u.push(y-p,g-p,y,y,g-p,g)}if(c===1||c===2){const m=(f.length-1)*p;for(let v=1;v<p-1;v++)u.push(m,m+v,m+v+1)}h.setAttribute("position",new $(f.flat(2).map(m=>m*.001),3)),h.setIndex(u),h.computeVertexNormals(),t(o?h:h.toNonIndexed(),0,0,0,c)}a(1,Pn,!0);function i(c,f,d=2){const h=u=>f.map(([p,m,v])=>[p,m+u*v,qp(p,m+u*v)+d]);a(c,[h(-1),h(1)])}for(const c of[-1,1]){t(new Nr(1,10,7).scale(.012,.031,.019).rotateX(-.14).toNonIndexed(),c*.079,1.644,.011,1),e(c*.087,1.645,.015,.008,.02,.012,13);const f=d=>c>0?d:d.map(([h,u,p])=>[-h,u,p]).reverse();i(14,f([[17,1664,.5],[25,1665,3],[32,1665,3.8],[39,1665,3],[47,1666,.4]])),i(11,f([[26,1665,1.4],[29,1665,3.9],[35,1665,3.9],[38,1665,1.4]]),3.7),i(12,f([[16,1679,1.5],[26,1682,2.4],[39,1683,2.1],[50,1680,1.1],[54,1676,.4]]),2.6),i(11,f([[6,1627,.5],[10,1627,1.5],[14,1627,.6]]),2.2)}i(13,[[-24,1604,.5],[-14,1603,3],[-5,1603,4],[0,1602,3],[5,1603,4],[14,1603,3],[24,1604,.5]]),i(11,[[-22,1604,.3],[0,1602,.88],[22,1604,.3]],3.3);const r=ln.map(c=>{const f=Math.cos(c*Math.PI/180);return 1594+114*Math.max(0,Math.min(1,f+.47))+(f>.56?7*Math.sin(c*Math.PI/60):0)}),s=[0,.06,.22,.43,.62,.76,.86,.92,.963,1].map(c=>ln.map((f,d)=>{const h=r[d]+c*(1797-r[d])+(1-c)*3.1*Math.sin(f*1.17),u=Q3.findIndex(g=>g[0]>=Math.min(1789,h-7)),p=Pn[u-1][d],m=Pn[u][d],v=(Math.min(1789,h-7)-p[1])/(m[1]-p[1]),y=c===1?.06:c===0?1.013:1.101+.035*Math.sin(f*.12+c);return[(p[0]+v*(m[0]-p[0]))*y,h,20+(p[2]+v*(m[2]-p[2])-20)*y]}));if(s.unshift(s[0].map(([c,f,d])=>[.88*c,f-1,20+.85*(d-20)])),n)for(let c=0;c<s.length;c++){const f=s[c],d=[];for(let h=0;h<f.length;h++){const u=f[h],p=f[(h+1)%f.length],m=ln[h]<44||ln[h]>=316?2:1;for(let v=0;v<m;v++){const[y,g,x]=u.map((P,T)=>P+(p[T]-P)*v/m),w=Le.smoothstep(x,24,103),b=Le.smoothstep(g,1710,1797),z=y*n-32+17*b,M=Math.sin(.44*z+2.7*b),S=w*(1-b)*Le.smoothstep(c,0,2),A=w*Math.sin(b*Math.PI),k=w*(1-Le.smoothstep(c,1,5));d.push([y-n*9*A,g+k*(8+3*M+6*Math.cos(y*.063))+(z<0?9:2)*A+2*M*w*b,x+S*(3*M-6*Math.exp(-((z/6)**2)))+3*A])}}s[c]=d}if(a(2,s,!0),o){const c=[];for(const[f,d,h,u,p]of[[1478,85,111,12,1],[1490,96,123,10,1],[1513,109,128,12,.98],[1554,104,128,9,.82],[1633,94,114,15,.53],[1683,92,110,18,.29],[1722,82,100,21,.06],[1750,63,79,21,0]]){const m=[];for(let v=0;v<=26;v++){const y=1.01+4.263*v/26+.057*p*Math.sin(f*.049+v*.45),g=1+p*(.031*Math.sin(v*3.1)+.022*Math.cos(v*1.7));m.push([g*d*Math.sin(y),f+p*(11*Math.cos(v*1.75)+6*Math.sin(v)),u+g*h*Math.cos(y)-p*19])}c.push(m)}a(15,c),a(15,c.map(f=>f.map(([d,h,u])=>[.89*d,h,.87*u]).reverse())),a(15,[c[0].map(([f,d,h])=>[f*.89,d,h*.87]),c[0]]);for(const f of[0,26]){const d=c.map(u=>u[f]),h=d.map(([u,p,m])=>[.89*u,p,.87*m]);a(15,f?[h,d]:[d,h])}for(const f of[-1,1]){const d=[];for(let u=0;u<24;u++){const p=2*Math.PI*u/24,m=y=>Math.sign(y)*Math.pow(Math.abs(y),.74),v=.036+.026*m(Math.cos(p));d.push(new R(f*v,1.664+.018*m(Math.sin(p)),.14-.012*(v/.062)**2))}const h=new zn(d,!0);t(new ki(h,24,.00167,5,!0),0,0,0,17),t(new ki(new zn([new R(.061*f,1.671,.128),new R(.074*f,1.672,.122),new R(.084*f,1.677,.026),new R(.082*f,1.667,-.01)]),7,.0019,5),0,0,0,17)}t(new ki(new zn([new R(-.011,1.67,.139),new R(0,1.674,.142),new R(.011,1.67,.139)]),6,.0019,5),0,0,0,17)}a(16,[[1684,91,-90,132],[1687,96,-93,137],[1714,96,-94,135],[1718,88,-84,127]].map(c=>ln.map(f=>J3(c,f))),!0)}const Vp=`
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
`;function e0(e=!1){const t=[];function o(i,r,s,l,c,f=0){i.translate(r,s,l),i.deleteAttribute("uv");const d=new Float32Array(i.attributes.position.count*2);for(let h=0;h<d.length;h+=2)d[h]=c,d[h+1]=f;if(i.setAttribute("joint",new ie(d,2)),e&&!i.index){const h=new Uint16Array(i.attributes.position.count);for(let u=0;u<h.length;u++)h[u]=u;i.setIndex(new ie(h,1))}t.push(i)}function n(i,r,s,l,c,f,d,h=0){o(new vu(1,0).scale(l,c,f),i,r,s,d,h)}function a(i,r,s,l,c,f,d,h=0,u=1){o(new ue(l,c,f,7).scale(u,1,1).toNonIndexed(),i,r,s,d,h)}if(e){let i=function(r,s,l,c,f,d=10){const h=[],u=[];for(const[m,v,y,g=0]of f)for(let x=0;x<d;x++){const w=x/d*Math.PI*2,b=r===7?Math.max(0,m-1.355):0,z=r===10?.014*Math.sin(w*2+m*24)+.013*Math.sin(w):0;if(h.push(l+v*Math.sin(w)-s*b*.45,m+z,c+g+y*Math.cos(w)),h.length<=d*3)continue;const M=h.length/3-1,S=x===d-1?M-d+1:M+1;u.push(M-d,S-d,M,M,S-d,S)}const p=new J;p.setAttribute("position",new $(h,3)),p.setIndex(u),p.computeVertexNormals(),o(p,0,0,0,r,s)};i(0,0,0,0,[[.85,0,0],[.86,.203,.151],[.894,.206,.149],[.91,.198,.143],[.97,.201,.147],[1.118,.171,.128],[1.24,.185,.141,.007],[1.34,.194,.148,.014],[1.414,.222,.131,.013],[1.47,.178,.098],[1.505,.094,.084],[1.51,0,0]],14),ed({oval:n,add:o,indexed:!0}),Ep({rings:i,add:o}),o(new ye(.074,.011,.147).rotateX(.84).toNonIndexed(),.192,.845,.083,40,1),o(new ye(.063,.002,.131).rotateX(.84).toNonIndexed(),.192,.852,.088,41,1),i(10,0,0,0,[[1.405,.137,.108],[1.464,.122,.136],[1.512,.119,.134],[1.551,.105,.117],[1.559,.085,.087],[1.526,.048,.049]],12),i(3,0,0,-.165,[[.998,0,0],[1.025,.138,.086],[1.091,.15,.094],[1.242,.161,.103],[1.37,.144,.08],[1.41,.09,.064],[1.427,0,0]]);for(const r of[-1,1])i(4,r,r*.091,0,[[.46,.057,.06],[.504,.07,.08],[.567,.07,.081],[.712,.082,.099],[.86,.1,.127],[.954,.106,.119],[.99,0,0]]),i(5,r,r*.091,0,[[.089,.057,.068],[.138,.061,.071],[.155,.054,.062],[.264,.062,.07,-.009],[.35,.067,.08,-.013],[.418,.06,.073],[.51,.068,.079],[.54,.065,.068]]),i(6,r,r*.091,0,[[.016,0,0,.051],[.018,.073,.15,.051],[.045,.075,.151,.051],[.074,.071,.147,.05],[.121,.064,.096,.004],[.149,.058,.079],[.16,0,0]]),i(7,r,r*.209,0,[[1.107,.046,.048],[1.144,.063,.071],[1.176,.068,.078],[1.199,.071,.084],[1.213,.068,.081],[1.234,.073,.085],[1.346,.078,.092],[1.393,.077,.086],[1.422,.068,.079],[1.442,.051,.062],[1.463,.028,.04],[1.472,0,0]]),i(8,r,r*.213,0,[[.886,.039,.045],[.914,.049,.048],[.93,.05,.058],[.942,.048,.057],[1.031,.057,.067],[1.132,.066,.079],[1.188,.056,.067]]),i(9,r,r*.213,.012,[[.776,0,0,.002],[.79,.019,.027,.002],[.826,.027,.043,.007],[.86,.029,.045,.009],[.887,.024,.032],[.91,.026,.031],[.923,0,0]],8),n(r*.194,.842,.052,.016,.034,.016,9,r);return _o(t)}a(0,1.18,0,.151,.146,.59,0,0,1.52),n(0,1.446,0,.267,.119,.162,0),a(0,1.55,0,.072,.077,.14,1),n(0,1.671,.022,.121,.155,.14,1),n(0,1.732,-.005,.129,.117,.146,2),n(0,1.666,.145,.024,.035,.032,1),n(0,1.23,-.163,.184,.259,.1,3);for(const i of[-1,1])a(.099*i,.719,0,.105,.078,.467,4,i),a(.099*i,.305,0,.078,.052,.456,5,i),n(.099*i,.079,.055,.083,.086,.165,6,i),a(.236*i,1.31,0,.083,.064,.315,7,i),a(.236*i,1.028,.028,.065,.054,.289,8,i),n(.236*i,.852,.045,.054,.081,.062,9,i);return _o(t)}const Vs=.441,ti=.411,Qa=.53,t0=1.27,Bp=Math.PI*2,td=e=>Math.max(0,Math.min(1,e));function Qo(e){const t=td(e);return t*t*(3-2*t)}function Np(e){const t=e.phase%1,o=e.walk,a=-.008-.046*(.5+.5*Math.cos(Bp*2*(t-.022)))*o;e.lift=a;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,c;if(r<=Qa)s=(Qa*.5-r)*t0,c=-.175*(1-Qo(r/.115))+.43*Qo((r-.395)/.135),l=0;else{const y=(r-Qa)/(1-Qa);s=t0*(Qo(y)-y*(1-Qa)-Qa/2),c=.43+.29*Math.sin(Math.PI*y)-.605*Qo(y/.86),l=.075*Math.sin(Math.PI*y)**2}s*=o,c*=o;const f=c>0?.2:-.099,d=.078*Math.cos(c)+.018+f*Math.sin(c)+l*o,h=.948+a-d,u=s*s+h*h,p=Math.acos(Math.max(-1,Math.min(1,(u-Vs*Vs-ti*ti)/(2*Vs*ti)))),m=-Math.atan2(s,h)-Math.atan2(ti*Math.sin(p),Vs+ti*Math.cos(p)),v=i*3;e.angles[v]=m,e.angles[v+1]=p,e.angles[v+2]=c-p-m}}function Wp(e,t){const o=(e.start+t*e.speed)%(e.length*2),n=o<e.length?1:-1,a=Math.min(o,e.length*2-o),i=Math.min(a,e.length-a),r=a+(a<e.length*.5?-1:1)*i*(1-td(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(n<0?Math.PI:0)+n*(r>e.length*.5?1:-1)*(1-Qo(i/.83))*Math.PI*.5,e.walk=Qo(i/.68),e.vx=n*e.dx*e.speed,e.vz=n*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(t0*e.size)%1),e.avoidX=e.avoidZ=0}const Bs=new Array(256*256).fill(null),ol=[],Ff=(e,t)=>e&255|(t&255)<<8;function $p(e,t){if(Math.abs(e.raise-t.raise)>.38)return;const o=e.ax-t.ax,n=e.az-t.az;if(Math.abs(o)>3.8||Math.abs(n)>3.8)return;const a=e.vx-t.vx,i=e.vz-t.vz,r=-(o*a+n*i)/(a*a+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*a,c=n+s*i,f=l*l+c*c;if(f>.96*.96)return;const d=Math.sqrt(f),h=Math.sqrt(a*a+i*i),u=h>.08?1/h:0,p=l*i-c*a<-.015?-1:1,m=u?i*u*p:e.dz,v=u?-a*u*p:-e.dx,y=.52*(.96-d)*(1-Qo((r-.4)/.76))*(r<0?1-Qo(-r/.64):1);e.locked&&t.locked||(e.avoidX+=m*y,e.avoidZ+=v*y,t.avoidX-=m*y,t.avoidZ-=v*y)}function Gp(e,t){const o=e.px-t.px,n=e.pz-t.pz,a=.337*(e.size+t.size),i=o*o+n*n;if(i>=a*a||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(a-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,c=(r>1e-4?n/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=c),t.locked||(t.px-=l,t.pz-=c)}const Ns=[],al=[];function od(e){e.seated?yp(e):Np(e)}function Op(e,t=!0){ol.length=0,Ns.length=al.length=0;for(const o of e){const n=Math.floor(o.ax/4),a=Math.floor(o.az/4),i=Ff(n,a);for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++)for(let l=Bs[Ff(n+s,a+r)];l;l=l.next)$p(o,l),Math.abs(o.ax-l.ax)<2.5&&Math.abs(o.az-l.az)<2.5&&(Ns.push(o),al.push(l));o.next=Bs[i],o.next||ol.push(i),Bs[i]=o}for(const o of ol)Bs[o]=null;for(const o of e){const n=o.dt?1-Math.exp(-o.dt*6.4):1,a=o.avoidX*o.avoidX+o.avoidZ*o.avoidZ,i=a>.75*.75?.75/Math.sqrt(a):1;o.lastX=o.px,o.lastZ=o.pz,o.locked||(o.px=o.ax+(o.px-(o.lastAx??o.ax))*(1-n)+o.avoidX*n*i,o.pz=o.az+(o.pz-(o.lastAz??o.az))*(1-n)+o.avoidZ*n*i),o.lastAx=o.ax,o.lastAz=o.az}for(let o=0;o<4;o++)for(let n=0;n<Ns.length;n++)Gp(Ns[n],al[n]);for(const o of e){if(o.next=null,o.shelters&&bp(o),o.dt&&!o.locked){const n=o.px-o.lastX,a=o.pz-o.lastZ,i=Math.sqrt(n*n+a*a);o.route||(o.phase=(o.phase+Math.min(i,2*o.dt)/(t0*o.size))%1);const r=Math.atan2(n,a)-o.dir,s=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(r),Math.cos(r))));o.lean+=(s*o.walk-o.lean)*(1-Math.exp(-o.dt*7))}else o.lean=0;t&&od(o)}}const Ra=460,bn=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],ad=new ft(new Float32Array(Ra*4),4).setUsage(Je),nd={value:new Pt},id=`
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`,sd={crowdExtent:nd,daylight:j,...Wa,...na,...pe},Rf=new G({uniforms:{...sd,...wn},vertexShader:`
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
   ${zp}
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
   ${Vp}
   if(kind==9.)pigment=skin;
   if(device){
     if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${Up}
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
 ${Hl}
 ${jp}
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 uniform bool daylight;
 ${ge}
 ${us}
${L3}
 ${xe}
 ${id}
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
 }`}),Hp=new G({uniforms:sd,transparent:!0,depthWrite:!1,side:Oe,vertexShader:`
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
 ${ge}
 ${id}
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
 }`}),Yl=64;let It,Ze,Zl,ct,rd;function Kl(e,t){It=new Se(e,Rf,Yl),It.setColorAt(0,new Ie),Zl=new ft(new Float32Array(Yl*4),4).setUsage(Je),It.geometry.setAttribute("gait",Zl),It.frustumCulled=!1,It.count=0,Ze=new Se(t,Rf,Ra),Ze.setColorAt(0,new Ie),Ze.geometry.setAttribute("gait",ad),Ze.instanceMatrix.setUsage(Je);for(const o of[Ze,It]){o.geometry.setAttribute("grade",new ft(new Float32Array(o.instanceMatrix.count*2),2).setUsage(Je));for(const n of["legs","shoes","grip"])o.geometry.setAttribute(n,new ft(new Float32Array(o.instanceMatrix.count*4),4).setUsage(Je))}ct=new Se(new ze(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),Hp,Ra);for(const[o,n]of[["legs",4],["pavement",3]])ct.geometry.setAttribute(o,new ft(new Float32Array(Ra*n),n).setUsage(Je));ct.instanceMatrix.setUsage(Je),Ze.frustumCulled=ct.frustumCulled=!1,Ze.count=ct.count=0,Ze.visible=It.visible=ct.visible=!1,rd.add(Ze,It,ct)}const nl=new R,Ws=new ke,Xp=new Ie,o0=new Map;function Yp(e,t=!1){return rd=e,t||Kl(e0(!0),e0()),(o,n)=>(Ze||Kl(o,n),[ct,Ze])}function ld(e,t,o){if(!t){o0.delete(e);return}o0.set(e,o??cd(e,t))}function cd(e,t){let o=997+(e.x+26)*263+(e.y+23)*151;const n=()=>(o=o*16807%2147483647)/2147483647,a=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+Q1.length*6);l.set(t),l.set(Q1.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[c,f,d,h,u,p]=t.subarray(l,l+6),m=Math.hypot(d-c,h-f),v=Math.atan2(d-c,h-f),y=Math.floor(m*u/24+n());for(let g=0;g<y;g++)a.push(Zr({attendance:$r(i+a.length),market:l>=r,x:c+e.x*1216,z:f+e.y*1216,dx:(d-c)/m,dz:(h-f)/m,yaw:v,length:m,raise:p,start:n()*2*m,speed:.88+n()*.72,offset:(n()-.5)*(l>=r?.65:u>2?2.54:.85),size:.856+n()*.198,skin:Math.sqrt(n()),hair:n(),coat:bn[Math.floor(n()*bn.length)]}))}if(s){for(const l of a)l.market||(l.crosses=B4(l));for(const l of $i)n()<.18||a.push(Zr({attendance:$r(i+a.length),market:!0,seller:!0,locked:!0,dx:0,dz:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:n(),size:.88+n()*.17,skin:Math.sqrt(n()),hair:n(),coat:bn[Math.floor(n()*bn.length)]}))}return a}function Zp(e,t){return e.distance<t.distance?-1:e.distance>t.distance?1:0}const rt=[],Ar=[];let Ii=0,_i=0;function Kp(){Ze&&(It.count=Ii,Ze.count=_i,ct.count=Ii+_i,Ze.visible=_i>0,It.visible=Ii>0,ct.visible=ct.count>0)}const Cn=new tt(new R,4);function Qp(e,t,o,n,a,i,r){for(const s of e){if(s.attendance>=r||Math.abs(s.x-t)>n+s.length||Math.abs(s.z-o)>n+s.length||(j.value?s.crosses:s.market))continue;s.seller?(s.dir=s.yaw+.38*Math.sin(a*.93+s.phase*42),s.avoidX=s.avoidZ=0):(Wp(s,a),s.market||wp(s));const l=s.ax-t,c=s.az-o;if(l*l+c*c>n*n){s.time=void 0;continue}s.distance=(s.ax-i.x)**2+(s.az-i.z)**2,rt.push(s)}}function Jp(e,t,o,n,a,i,r,s){if(Ii=_i=0,Ar.length=0,rt.length=0,!Ze){if(o>=540||!o0.size)return rt;Kl(e0(!0),e0())}if(o<540&&(i??(i=w3()),Dp(n)),o<540){const l=Math.min(455,Math.max(245,o*1.65+60));nd.value.set(e,t,l,1-Le.smoothstep(o,420,540));for(const[c,f]of o0)if(!(Math.hypot((c.x+.5)*1216-e,(c.y+.5)*1216-t)>l+870)){if(c.concourse&&Math.abs(e-140)<l+65&&Math.abs(t-399)<l+14){c.riders??(c.riders=_p(bn));for(const d of c.riders)d.attendance>=i||Fp(d,n)&&((d.ax-e)**2+(d.az-t)**2>l*l||(d.distance=(d.ax-a.x)**2+(d.az-a.z)**2,rt.push(d)))}Qp(f,e,t,l,n,a,i)}if(xp(rt,bn,a,e,t,l,i),o<175&&rt.some(c=>c.distance<72**2)&&H3(),rt.sort(Zp),rt.length>Ra){for(let c=Ra;c<rt.length;c++)rt[c].time=void 0;rt.length=Ra}Op(rt,!1)}return em(n,a,r,s),rt}const $s=new Float64Array(3);function em(e,t,o,n){let a=0,i=0,r=0;for(let s=0;s<rt.length+Ar.length;s++){const l=s<rt.length,c=l?rt[s]:Ar[s-rt.length];c.market&&!c.seller&&P3(c.px,c.pz)&&(c.px=c.ax,c.pz=c.az);const f=c.px,d=c.pz;l&&c.riding&&Rp(c);const h=c.ground??1;h&&V5(f,d,$s);const u=h===1?$s[0]+c.raise:c.y;if(l&&o&&(Cn.center.set(f,u+1,d),!o.intersectsSphere(Cn))){n!=null&&n.intersectsSphere(Cn)&&Ar.push(c);continue}od(c),nl.set(f,u+.002,d);const p=c.dir+c.lean,m=Math.cos(p)*c.size,v=Math.sin(p)*c.size,y=Ws.elements;y[0]=y[10]=m,y[2]=-v,y[8]=v,y[5]=c.size,Ws.setPosition(nl),ct.setMatrixAt(a,Ws);const g=i<Yl&&Kt(t.distanceTo(nl),52,c.detailed,7);c.detailed=g;const x=g?It:Ze,w=g?i++:r++;x.setMatrixAt(w,Ws),x.setColorAt(w,Xp.setRGB(c.coat[0],c.coat[1],c.coat[2])),(g?Zl:ad).setXYZW(w,c.phase*Math.PI*2,c.walk,c.skin,c.hair);const b=c.grip;x.geometry.attributes.grip.setXYZW(w,(b==null?void 0:b[0])??0,(b==null?void 0:b[1])??0,(b==null?void 0:b[2])??0,(b==null?void 0:b[3])??0);const z=c.angles;ct.geometry.attributes.legs.setXYZW(a,z[0],z[1],z[3],z[4]);const M=h?$s[1]:0,S=h?$s[2]:0;ct.geometry.attributes.pavement.setXYZ(a,M*h,S*h,c.lift),x.geometry.attributes.grade.setXY(w,M*h,S*h),x.geometry.attributes.legs.setXYZW(w,z[0],z[1],z[3],z[4]),x.geometry.attributes.shoes.setXYZW(w,z[2],z[5],c.lift,e*.76),l&&(Ii=i,_i=r),a++}Ze.count=r,It.count=i,ct.count=a;for(const s of[Ze,It,ct])if(s.visible=s.count>0,!!s.visible)for(const l of[s.instanceMatrix,s.instanceColor,s.geometry.attributes.gait,s.geometry.attributes.grade,s.geometry.attributes.legs,s.geometry.attributes.shoes,s.geometry.attributes.grip,s.geometry.attributes.pavement])l&&(l.clearUpdateRanges(),l.addUpdateRange(0,s.count*l.itemSize),l.needsUpdate=!0);n&&(il(It,n),il(Ze,n),il(ct,n))}function il(e,t){const o=e.instanceMatrix.array;for(;e.count&&(Cn.center.fromArray(o,(e.count-1)*16+12),Cn.center.y+=1,!t.intersectsSphere(Cn));)e.count--;e.visible=e.count>0}const fd=5120,Gs=1600,Os=e=>Math.floor((e-200)/fd+.5),Hs=e=>Math.floor((e-450)/fd+.5),Df=(e,t)=>"/stops/"+e+"_"+t+".pack";function tm(e){let t=0,o=0,n=0;return e.map(a=>{n+=a[0],t+=a[1],o+=a[2];const i=[t/100,o/100,a[3]/1e4,...a.slice(4,8)];return a.length===10&&i.push((t+a[8])/100,(o+a[9])/100),i.rank=n,i})}function om(e,t){const o=new Map;let n,a,i,r,s=1/0;function l(c){o.has(c)||(o.set(c,[]),e(c).then(f=>{if(!f.length)return;const d=tm(f);o.set(c,d),t(d.length)}).catch(f=>{console.warn("Stop detail unavailable",c,f),o.delete(c),s=Math.min(s,performance.now()+15e3)}))}return{prepare(c,f){const d=Os(c-Gs),h=Os(c+Gs),u=Hs(f-Gs),p=Hs(f+Gs);if(!(d===n&&h===a&&u===i&&p===r&&(s===1/0||performance.now()<s))){n=d,a=h,i=u,r=p,s=1/0;for(let m=d;m<=h;m++)for(let v=u;v<=p;v++)l(Df(m,v))}},nearby(c,f){const d=[];for(let h=Os(c-540);h<=Os(c+540);h++)for(let u=Hs(f-540);u<=Hs(f+540);u++){const p=o.get(Df(h,u));p&&d.push(...p)}return d}}}const cn={guideSheet:{value:null},guideSlots:{value:new Pt(-1,-1,-1,-1)}};let Ja,Ef=!1,sl,oi="",Xs=null,Uf=1/0,jf=1/0;function am(e,t,[,,,o,n,a,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function c(m,v,y,g,x){e.fillStyle=x,e.fillRect(m,v,y,g)}function f(m,v,y,g,x,w,b=!1){e.font=(b?"bold ":"")+g+"px Arial",e.fillStyle=x,e.fillText(m,v,y,w)}c(0,0,512,512,"#f7f8f4"),c(0,0,344,60,s),f("HSL",13,41,33,"white",124,!0),f(n,220,40,28,"white",109,!0),f(a,16,104,33,l,307,!0),c(15,119,311,2,s),f("Linjat / Linjer",16,145,17,l,300,!0);const d=r!=null&&r.length?r:i.split(" ").map(m=>[m,""]);let h=171;for(const[m,v]of d)f(m,16,h,21,s,62,!0),f(v,86,h,17,l,238,!0),h+=25;const[u,,...p]=d[0];if(p.length&&h<379){c(15,h,311,2,"#b7c8ce"),f(u+"   Seuraavat pysäkit / Följande hållplatser",16,h+25,15,l,309,!0),h+=51;const m=Math.min(p.length,Math.floor((478-h)/26)+1);c(24,h-6,4,(m-1)*26,s);for(const v of p.slice(0,m))e.beginPath(),e.arc(26,h-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),f(v,43,h,17,l,273),h+=26}c(0,483,344,29,"#dde8ef"),f("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),c(0,0,508,82,"#fafbf9"),c(0,0,123,82,s),f(n,9,38,33,"white",105,!0),f("HSL   HRT",11,66,19,"white",99,!0),f(a,138,39,35,l,353,!0),f(i,140,71,26,s,352,!0),e.restore()}function qf(e,t,o,n,a=e){if(n>83||!e.length){oi&&(oi=Xs=null,cn.guideSlots.value.set(-1,-1,-1,-1));return}if(Ef||(Ef=!0,we("/stop-boards.json").then(s=>s.json()).then(s=>{Ja=s,Xs=null}).catch(()=>console.warn("Using local stop labels"))),Xs===e&&Math.hypot(Uf-t,jf-o)<10)return;Xs=e,Uf=t,jf=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!Ja+":"+i.map(s=>a.indexOf(e[s])+":"+e[s][4]).join();oi!==r&&(oi=r,cn.guideSlots.value.set(-1,-1,-1,-1),i.length&&et().then(()=>{var s;if(r===oi){if(!sl){const l=document.createElement("canvas");l.width=l.height=1024,sl=l.getContext("2d",{alpha:!1});const c=new to(l);c.anisotropy=4,cn.guideSheet.value=c}for(const[l,c]of i.entries()){const f=e[c],d=(s=Ja==null?void 0:Ja.boards[f[4]])==null?void 0:s.map(h=>h.map(u=>Ja.words[u]));am(sl,l,f,d),cn.guideSlots.value.setComponent(l,a.indexOf(f))}cn.guideSheet.value.needsUpdate=!0}}))}const Ql=new io(new Uint8Array([128,128,128,255]),1,1);Ql.needsUpdate=!0;const Hc={slabMap:{value:Ql},asphaltMap:{value:Ql}};let Vf=!1;function nm(e){if(Vf||e>540)return;Vf=!0;const t=Ve();for(const[o,n]of Object.entries(Hc)){const a="/paving/"+o.replace("Map",t?"-512":"")+".webp";fa(a,!0,i=>{i.wrapS=i.wrapT=To,n.value=i},t?2:8)}}const Xc=`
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
`,im=`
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
`,Yc=new io(new Uint8Array(4),1,1);Yc.needsUpdate=!0;const Zc=()=>({value:Yc}),dd=`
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
`;let rl=0;function a0(e){e!==Yc&&(e.image.close(),e.dispose())}function sm(e){var t;(t=e.orthoFetch)==null||t.abort(),a0(e.ground.material.uniforms.aerial.value)}function rm(e,t,o,n,a){if(!(e.x>=-2&&e.x<2&&e.y>=-2&&e.y<3||e.x>=1&&e.x<=2&&e.y>=2&&e.y<=3)||rl>=3||e.orthoFetch||e.noPhoto)return;const i=e.ground.material.uniforms.aerial,r=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),s=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,l=e.photoSize||0;let c=r>1750?512:1024;if(n<(l>1024?790:610)&&s<(l>1024?135:55)&&(c=!e.compact&&s<0?4096:2048,Math.abs(s)<20&&l===4096&&(c=4096)),e.compact&&(c=Math.min(c,2048)),l||(c=Math.min(c,1024)),l>c&&n>=610&&s<340&&L0()||l===c||c<1024&&l===1024&&r<1900)return;const f=e.orthoFetch=new AbortController,d=c>1024;rl++,we("/ortho/"+(d?"":"low/")+e.key+".webp",{signal:AbortSignal.any([f.signal,AbortSignal.timeout(14e3)])}).then(h=>{if(!h.ok)throw Error(h.status);return h.blob()}).then(h=>Ro(h,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:Math.min(c,Math.abs(e.x+.5)+Math.abs(e.y+.5)===1?4096:3072),resizeQuality:"high"})).then(async h=>{if(await et(),f.signal.aborted){h.close();return}const u=new Bt(h);if(u.anisotropy=4,u.needsUpdate=!0,a&&h.width>=2048)try{await hd(a,u,f.signal)}catch(p){throw a0(u),p}a0(i.value),i.value=u,e.photoSize=c}).catch(h=>{f.signal.aborted||(e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,h))}).finally(()=>{rl--,e.orthoFetch=null})}async function hd(e,t,o){const n=t.image,a=new Bt(n),i=new gu,r=new Ht,s=Math.max(1,Math.floor(1048576/n.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<n.height;l+=s){await et(),o.throwIfAborted();const c=Math.min(n.height,l+s);i.min.set(0,l),i.max.set(n.width,c),r.set(0,l),t.mipmapsAutoUpdate=c===n.height,e.copyTextureToTexture(a,t,i,r)}t.source.dataReady=!0}async function ud(e,t,o,n){let a=!1;try{return await hd(e,t,o),a=!o.aborted&&n(),a}catch(i){if(!o.aborted)throw i}finally{a||a0(t)}return!1}const Jl=new Uint8Array(256*256);let ll=574;for(let e=0;e<Jl.length;e++)ll=ll*16807%2147483647,Jl[e]=ll>>>23;const ja=new io(Jl,256,256,Bn);ja.wrapS=ja.wrapT=To;ja.minFilter=Nn;ja.magFilter=Lt;ja.generateMipmaps=!0;ja.needsUpdate=!0;const ps=new G({uniforms:{daylight:j,...pe,aerial:Zc(),grain:{value:ja},hands:{value:new Pt}},vertexShader:`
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
    ${xe}
${ge}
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
    }`}),lm=ps.uniforms.hands,pd=ps.uniforms.grain;let cl=-1;function Kc(){const e=Date.now();if(cl===Math.floor(e/6e4))return;cl=Math.floor(e/6e4);const{h:t}=_c(e),o=cl%60,n=(t+o/60)*Math.PI/6,a=o*Math.PI/30;ps.uniforms.hands.value.set(Math.sin(n),Math.cos(n),Math.sin(a),Math.cos(a))}const md=[],Qc=[];let vd=[];function cm(e,t){Qc.forEach((o,n)=>{e[n]>25&&!o.visible&&t(new fe(o.geometry,o.material))})}function gd(e=[],t=Zc()){vd=e,ps.uniforms.aerial=t,md.forEach((o,n)=>o.visible=!(e[n]>25)),Qc.forEach((o,n)=>o.visible=e[n]>25)}async function fm(e,t){const o=new Float64Array((Fe+1)**2);let n=0;for(let i=0;i<=Fe;i++)for(let r=0;r<=Fe;r++)o[n++]=Y(r*Qt,i*Qt);const a=await(t==null?void 0:t(o))??(await P0(async()=>{const{landmarkMeshes:i}=await import("./landmark-meshes-BV7HBJqQ.js");return{landmarkMeshes:i}},__vite__mapDeps([0,1]))).landmarkMeshes(o);await et(32);for(const i of a){const r=new J;for(const[c,{array:f,itemSize:d}]of Object.entries(i.attributes))r.setAttribute(c,new ie(f,d));r.setIndex(new ie(i.index,1)),r.boundingSphere=new tt(new R(...i.center),i.radius);const s=new fe(r,ps);s.rotation.y=i.yaw,s.position.set(i.x,i.y,i.z),s.layers.enable(1),i.clock&&(s.onBeforeRender=Kc);const l=i.detail?Qc:md;s.visible=i.detail===vd[l.length]>25,l.push(s),e.add(s)}performance.mark("hsl-landmarks")}function dm(e){let t=0,o=1,n=0;for(const[s,l]of e)for(const[c,f]of e){const d=Math.hypot(c-s,f-l);d>t&&(t=d,o=(c-s)/d,n=(f-l)/d)}const a=e.map(([s,l])=>[s*o+l*n,l*o-s*n]),i=[...new Set(a.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],c=i[s],f=(l+c)/2;if(c-l<1e-7)continue;const d=[];a.forEach(([u,p],m)=>{const[v,y]=a[(m+1)%a.length];u<f!=v<f&&d.push(g=>p+(y-p)*(g-u)/(v-u))}),d.sort((u,p)=>u(f)-p(f));const h=Math.ceil((c-l)/2.5);for(let u=0;u<d.length;u+=2){let p=function(v){const y=d[u](v),g=d[u+1](v);return[y,g].map(x=>[v*o-x*n,v*n+x*o,v-i[0],x-y,g-x])},m=p(l);for(let v=1;v<=h;v++){const y=p(l+(c-l)*v/h);r.push([...m,...y]),m=y}}}return r}function hm(e,t,o){let n=!1;for(let a=0;a<e.length;a++){const[i,r]=e[a],[s,l]=e[(a+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(n=!n)}return n}function um(e,t,o){const n=dm(e);let a=0,i;for(const m of n)a+=i===m[0]?1:2,i=m[2];const r=new Float32Array(a*18),s=new Float32Array(a*24),l=a*6>65535?Uint32Array:Uint16Array,c=new l(n.length*18);let f=0,d=0;function h([m,v,y,g,x]){const w=t(m,v)+o;for(let b=0;b<3;b++){const z=f++;r[3*z]=m,r[3*z+1]=w-(b===1?.46:0),r[3*z+2]=v,s[4*z]=y,s[4*z+1]=g,s[4*z+2]=x,s[4*z+3]=b}}function u(m,v,y,g,x,w){c[d++]=m,c[d++]=v,c[d++]=y,c[d++]=g,c[d++]=x,c[d++]=w}function p(m,v){u(m+2,v+2,v+1,m+2,v+1,m+1)}i=void 0;for(const[m,v,y,g]of n){m!==i&&(h(m),h(v));const x=f-6;h(y),h(g),u(x,x+3,x+6,x+6,x+3,x+9),p(x,x+6),p(x+3,x+9),i=y}return{position:r,profile:s,index:c}}const Jc=[],xd=.18;function n0(e,t){return Jc.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&hm(o,e,t))?xd-.074:0}const pm=new G({uniforms:{daylight:j,...pe,...na,...Hc,grain:pd},side:Oe,vertexShader:`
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
    ${xe}
    ${ge}
    uniform sampler2D grain;
    ${Xc}
    ${Nc}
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
    }`});async function mm(e,t){const o=[];let n=0;for(const a of t){performance.now()>=n&&(await new Promise(f=>setTimeout(f,0)),n=performance.now()+3);const{position:i,profile:r,index:s}=um(a,Y,xd),l=new J;l.setAttribute("position",new ie(i,3)),l.setAttribute("profile",new ie(r,4)),l.setIndex(new ie(s,1));const c=new fe(l,pm);c.visible=!1,o.push({mesh:c,p:a})}for(const a of o)Jc.push(a),e.add(a.mesh)}function vm(e,t,o){for(const{mesh:n,p:a}of Jc)n.visible=Kt(o,650,n.visible,65)&&(a[0][0]-e)**2+(a[0][1]-t)**2<(n.visible?930:850)**2}const Yo=64,i0={value:null},yd={value:!1};let Bf=!1,Pr;function gm(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Vo=[];const Bo=new Array(Yo);let fn,wd=0,e1=[],Li=1/0,Nf=1/0,zt,Ji,Te,bd,Md,ec,zd,kd;const Wf=new Map,$f=new ke;function ai(e,t,o=!1){const n=new ft(new Float32Array(t*2),2);e.setAttribute("kind",n);const a=new G({uniforms:{daylight:j,...Na,...cn,...pe,labels:{value:Ji},board:i0,printed:yd},transparent:o,depthWrite:!o,side:Oe,forceSinglePass:!0,vertexShader:`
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
    ${xe}
    ${ge}
    ${hs}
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
    }`}),i=new Se(e,a,t);return i.setColorAt(0,new Ie),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,zt.add(i),i}function xm(e){zt=new Jt,e.add(zt);const t=document.createElement("canvas");if(t.width=t.height=1024,Te=t.getContext("2d",{alpha:!1}),Ji=new to(t),Ji.anisotropy=4,bd=ai(new ye,Yo*90),Md=ai(new ue(.5,.5,1,10),Yo*8),ec=ai(new ze,Yo*3,!0),zd=ai(new ze,Yo*6),kd=ai(new ze().rotateX(-Math.PI/2),Yo*2,!0),Promise.all([we("/islands.json").then(o=>o.json()),jc()]).then(async([o])=>{await mm(e,o),Li=1/0}).catch(o=>console.warn("Platform detail unavailable",o)),Vt){fn=om(async o=>{if(!Vt[o])return[];const n=await we(o);if(!n.ok)throw Error(n.status);return n.json()},o=>{wd+=o,Li=1/0});return}we("/stops.json").then(o=>o.json()).then(o=>{e1=o,Li=1/0}).catch(o=>console.warn("Stop detail unavailable",o))}function ym(e,[,,,t,o,n,a]){const i=e%8*128,r=(e>>3)*128;Te.save(),Te.translate(i,r),Te.fillStyle="#faf9ed",Te.fillRect(0,0,128,64),Te.fillStyle=t&1?"#007d59":"#007ac4",Te.fillRect(0,0,128,21),Te.fillStyle="white",Te.font="bold 14px Arial",Te.fillText("HSL",6,16),Te.fillText(o,73,16,50),Te.fillStyle="#132b39",Te.font="bold 13px Arial",Te.fillText(n,5,36,117),Te.font="bold 18px Arial",Te.fillText(a,5,56,117),Te.fillStyle="#000",Te.fillRect(0,64,128,64),Te.fillStyle="#fff",Te.font="bold 17px monospace",Te.fillText(n,6,89,116),Te.font="bold 22px monospace",Te.fillText(a,6,115,116),Te.restore()}function wm(e,t){const[o,n,a,i,,,,r,s]=e,l=Math.cos(a),c=Math.sin(a);let f=o,d=n,h=Y(o,n)+n0(o,n);const u=2118217,p=6719361,m=15132119,v=1582890;function y(b,z,M,S,A,k,P,T,C=0,I=0){const _=b.count++,D=I?Math.cos(I-a):l,F=I?Math.sin(I-a):-c;$f.set(D*A,0,F*P,f+z*l-S*c,0,k,0,h+M,-F*A,0,D*P,d+z*c+S*l,0,0,0,1),b.setMatrixAt(_,$f);let E=Wf.get(T);E||(E=new Ie(T).convertLinearToSRGB(),Wf.set(T,E)),b.setColorAt(_,E),b.geometry.attributes.kind.setXY(_,C,C===4&&I!==0?-1:t)}const g=(...b)=>y(bd,...b),x=(b,z,M,S,A,k)=>y(Md,b,z,M,S*2,A,S*2,k),w=(b,z,M,S,A,k,P=Math.PI)=>y(zd,b,z,M,S,A,1,m,k,P);x(0,1.52,0,.052,3.54,9674657),x(0,.29,0,.076,.75,5857378),x(0,3.31,0,.071,.084,u),g(0,2.95,0,.092,.535,.72,u),g(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(g(0,1.56,0,.28,.515,.14,u),g(0,1.56,-.075,.248,.476,.017,m),i&16&&(x(.25,.68,.18,.174,.61,u),x(.25,1,.18,.187,.055,p),x(.25,1.027,.18,.141,.009,v),x(.25,.498,.18,.176,.039,p)),!!(i&2)){f=r,d=s,h=Y(r,s)+n0(r,s),g(0,-.106,0,4.14,.36,1.36,9012606,9),g(0,2.528,0,4.18,.111,1.42,u),g(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])g(0,2.567,b,4.21,.021,.058,p);g(0,2.619,0,3.96,.053,1.21,p),g(0,2.515,-.722,4.19,.046,.026,p);for(const b of[-1.935,-.645,.645,1.935])g(b,1.276,.586,.068,2.404,.076,u),g(b,.183,.586,.093,.142,.093,p),g(b,2.421,0,.069,.083,1.35,u);for(const b of[-1,1]){const z=b*1.94;g(z,1.3,-.596,.061,2.41,.063,u);for(const M of[-.529,.519])for(const S of[.309,.937,2.239])g(z,S,M,.041,.092,.081,9674657),g(z,S,M,.052,.026,.026,4477522);y(ec,z,1.324,0,1.121,2.14,1,m,4,Math.PI/2)}y(ec,0,1.324,.586,3.81,2.14,1,m,4),g(0,.248,.585,3.9,.05,.058,u);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])g(b,.937,.586,.084,.093,.043,11119528);if(g(0,2.441,-.28,3.34,.033,.104,16772035,1),g(0,2.37,-.742,1.76,.309,.065,u),w(0,2.368,-.779,1.69,.27,8),gm(r,s)&&(!Bf&&typeof Image<"u"&&(Bf=!0,fa("/stop-map.webp",!0,b=>{zt.visible||Pr==null||Pr.initTexture(b),i0.value=b,yd.value=!0})),w(-1.28,1.422,.573,.718,1.077,6,0)),g(-1.28,1.422,.51,.787,1.14,.116,u),g(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(g(1.11,2.129,-.581,1.44,.392,.11,v),w(1.11,2.129,-.644,1.339,.348,3),g(1.11,2.365,-.581,.094,.291,.094,u)),i&4){for(const b of[-.372,1.27])g(b,.306,.23,.087,.45,.315,u),g(b,.679,.45,.069,.573,.052,u);for(let b=0;b<4;b++)g(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)g(.46,.744+b*.085,.42,2.36,.068,.054,2516309);g(.46,.64,.233,.038,.22,.33,u)}y(kd,0,.079,0,4.13,1,1.33,v,5)}}function bm(e,t,o,n,a,i){return!(wd||e1.length)||!zt||zt.visible?!1:(Pr=e,Sd(n,a,i,!0),i0.value&&e.initTexture(i0.value),e.initTexture(Ji),_3(e,t,o,zt),!0)}function Sd(e,t,o,n=!1){if(!zt)return;fn==null||fn.prepare(e,t),vm(e,t,o);const a=Kt(o,540,zt.visible,55);if(zt.visible!==a&&ra(),zt.visible=a,!zt.visible&&!n)return;const i=Math.hypot(Li-e,Nf-t);if(!n&&_0()&&i<245)return;if(i<68){qf(Vo,e,t,o,Bo);return}Li=e,Nf=t,Vo=(fn?fn.nearby(e,t):e1).filter(([f,d])=>(f-e)**2+(d-t)**2<540**2).sort((f,d)=>(f[0]-e)**2+(f[1]-t)**2-(d[0]-e)**2-(d[1]-t)**2||(f.rank??0)-(d.rank??0)).slice(0,Yo);const r=new Set(Vo),s=Vo.filter(f=>!Bo.includes(f));let l=!1;for(let f=0;f<Yo;f++)r.has(Bo[f])||(Bo[f]=s.pop(),Bo[f]&&(ym(f,Bo[f]),l=!0));qf(Vo,e,t,o,Bo);const c=[];for(const[,,f,d,,,,h,u]of Vo){if(!(d&2))continue;const p=Math.cos(f),m=Math.sin(f),v=Y(h,u)+n0(h,u);for(const y of[-1,1]){c.push(ta(h-.586*m,u+.586*p,-m*y,p*y,3.81,v+.254,v+2.394,.83));for(const g of[-1,1])c.push(ta(h+1.94*p*g,u+1.94*m*g,p*y,m*y,1.121,v+.254,v+2.394,.76))}}qi(zt,c),gp(Vo,(f,d)=>Y(f,d)+n0(f,d));for(const f of zt.children)f.count=0;for(const f of Vo)wm(f,Bo.indexOf(f));ra(),l&&(Ji.needsUpdate=!0);for(const f of zt.children)f.visible=f.count>0,f.count&&(ut(f.instanceMatrix,f.count),ut(f.instanceColor,f.count),ut(f.geometry.attributes.kind,f.count))}const Cr=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],Mm=Cr.length*5;function zm(e){const t=e%Mm/5,o=Math.floor(t),n=t-o,a=c=>Cr[(o+c+Cr.length)%Cr.length],i=a(-1),r=a(0),s=a(1),l=a(2);return r.map((c,f)=>c+.5*n*(s[f]-i[f]+n*(2*i[f]-5*c+4*s[f]-l[f]+n*(3*(c-s[f])+l[f]-i[f]))))}function Gf(e,t,o,n,a,i,r){const s=2*Math.tan(r*Math.PI/360)/n,l=(e-o/2)*s,c=(t-n/2)*s,f=Math.max(.15,Math.sin(i)+c*Math.cos(i)),d=l*Math.sin(i)/f,h=c/f;return[d*Math.cos(a)+h*Math.sin(a),h*Math.cos(a)-d*Math.sin(a)]}function km(e){let t=-1/0,o;return n=>{const a=n.timeStamp-t;if(t=n.timeStamp,n.ctrlKey)o="pinch";else if(n.altKey)o="orbit";else if(a>140||!o||o==="pinch"){const i=n.deltaMode!==0||!n.deltaX&&Math.abs(n.deltaY)>=100&&(n.deltaY%100===0||n.deltaY%120===0);o=e&&!i?"pan":"wheel"}return o}}function Sm(e,t,o,n){const a=t.clientX-e.clientX,i=t.clientY-e.clientY,r=n.clientX-o.clientX,s=n.clientY-o.clientY,l=Math.hypot(a,i),c=Math.hypot(r,s);return Math.min(l,c)<2?null:{rotation:Math.atan2(a*s-i*r,a*r+i*s),scale:l/c,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+n.clientX)/2,endY:(o.clientY+n.clientY)/2}}function Ad(e,t,o){let n=-1/0;for(let a=-2;a<=2;a+=2)for(let i=-2;i<=2;i+=2){const r=o(e+a,t+i,!1);r&&(n=Math.max(n,r+5))}return n}function Am(e,t,o,n,a){let i=e.x,r=e.z;const s=t-i,l=o-r,c=Math.ceil(Math.max(Math.abs(s),Math.abs(l))/.75);if(!c||c>256)return null;const f=e.y+.001,d=(m,v)=>Ad(m,v,n)<=f&&(!a||a(m,v)<=f);if(!d(i,r))return null;const h=s/c,u=l/c;let p=!1;for(let m=0;m<c;m++){if(d(i+h,r+u)){i+=h,r+=u;continue}if(p=!0,h&&d(i+h,r))i+=h;else if(u&&d(i,r+u))r+=u;else break}return p?{x:i,z:r}:null}function Pm(e,t,o,n,a,i,r,s,l,c=()=>0){if(a>600)return{angle:n,range:a,lift:0};const f=Math.sin(o),d=Math.cos(o);let h=n;if(i)for(let w=4;w<a*Math.cos(n);w+=1.5){const b=e+f*w,z=t+d*w,M=c(b,z);M>0&&(h=Math.max(h,Math.min(Math.atan2(M+.12,w),Math.acos(w/a))));const S=r(b,z);S&&(h=Math.max(h,Math.min(Math.atan2(S+3,w),Math.acos(w/a))))}const u=Math.exp(-l*4);i&&(h=Math.max(h,(s.orbit??s.angle)*u+n*(1-u)));const p=a*Math.cos(h),m=e+f*p,v=t+d*p,y=Math.max(0,Ad(m,v,r),c(m,v)+1.4),g=a*Math.sin(h),x=Math.max(0,y-g,s.lift*u);return{orbit:h,angle:Math.atan2(g+x,p),range:Math.hypot(g+x,p),lift:x}}function Cm(e,t,o,n,a){const i=a?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const c=e+l,f=Math.sin(c),d=Math.cos(c);let u=(1-Math.cos(c-t))*4+Math.abs(l-.095)*.39;if(a){for(let p=4;p<=o+1.5;p+=1.5)if(a(f*p,d*p)){u+=90+(o-p);break}}for(let p=0;p<n.length;p+=3){const m=n[p],v=n[p+1],y=n[p+2],g=m*f+v*d;if(g<1||g>o+y)continue;const x=Math.abs(d*m-f*v),w=y<.15?Math.min(4,1.3+.44*(o-g)):1.07*y+.79,b=Math.max(0,w-x);u+=b**2*Math.min(1,g/12)}u<r&&(r=u,s=c)}return s}function t1(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function o1(e,t,o,n){if(!e)return 0;const a=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(n-90)/120));return Math.min(.82*n,e.height)*(1-a*a*(3-2*a))}function Tm(e,t,o,n,a){const i=t-e.x,r=n-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const c=1.6/l;let f=!1;for(let d=3/l;d<1-3/l;d+=c){const h=a(e.x+i*d,e.z+r*d)>e.y+s*d+1;if(h&&f)return!0;f=h}return!1}function Im(e,t,o,n,a,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=n/2,c=s*l*l/t;if(r<.2||t<=l+a)return-c;const f=p=>Math.atan2((l+i)*r+p*s,t-(l+i)*s+p*r),d=Math.max(f(-a/2),f(a/2)),h=Math.atan(.84*o*Math.tan(Math.PI/8)),u=Math.tan(Math.max(0,d-h));return-Math.max(c,Math.min(l,t*u/Math.max(.01,r+s*u)))}function _m(e){let t=0,o=0,n,a;function i(){t&&e(Math.exp(t),n,a),t=o=0}return{flush:i,push(r,s,l,c){Number.isFinite(r)&&(n=s,a=l,t=Math.max(Math.log(5.5/c),Math.min(Math.log(32e3/c),t+r)))},step(r){if(!t){o=0;return}const s=Math.max(1,r),l=Math.sign(t)*Math.max(0,Math.min(Math.abs(t),Math.sign(t)*o)),c=(t-l)*Math.exp(-s/17)+l*Math.exp(-s/7.5);if(Math.abs(c)<15e-5)return i();e(Math.exp(t-c),n,a),t=o=c}}}function Lm(e,t){const{width:o,height:n,signature:a}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==n||i.getUint32(8,!0)!==a||e.byteLength!==12+2*o*n)throw Error("Lightmap and train geometry differ");const r=new io(new Uint8Array(e,12),o,n,O2);return r.minFilter=r.magFilter=Lt,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Fm(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function n(){if(!(o||!e)){o=!0;try{const a=await we("/carriage-light.bin");if(!a.ok)throw Error("Train lightmap unavailable");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=Lm(i,e);await et(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:n}}const eo=75.2;function Rm(e,t,o){var c;if(e.mode!=="train"||e.x<12||e.x>205||e.z<0||e.z>348)return;let n,a=1/0;for(const f of t){const d=f.x-e.x,h=f.z-e.z,u=d*f.ux+h*f.uz,p=Math.hypot(d-f.ux*Math.max(0,u),h-f.uz*Math.max(0,u)),m=p-(o===f?2:0);p>15||m>=a||(a=m,n={t:f,along:u})}if(!n)return;const{t:i,along:r}=n,s=Math.max((((c=i.stop)==null?void 0:c.tail)??0)+eo/2+1,r);e.x=i.x-i.ux*s,e.z=i.z-i.uz*s;const l=Math.atan2(i.ux,-i.uz)*180/Math.PI;return e.angle=Math.cos((e.angle-l)*Math.PI/180)<0?l+180:l,i}const Of=["#375675","#af6441","#244955","#8e3542","#495058","#a59173","#3b384b","#657752","#936886","#202939"],Dm=["#d19876","#ebb690","#ad7254","#814d38","#d9a288","#edbf9f"],Em=["#211a18","#53362b","#b79663","#342320","#997043","#aaa49e"];function Zo(e,t,o,n=!1){const a=[],i=[],r=[];for(let c=0;c<e.length;c++)for(let f=0;f<t;f++){const d=f*2*Math.PI/t;if(a.push(...o(e[c],Math.sin(d),Math.cos(d),f)),r.push(f/t,c/(e.length-1)),!c)continue;const h=c*t+f,u=c*t+(f+1)%t;i.push(h-t,u-t,h,u-t,u,h)}const s=(e.length-1)*t;for(let c=1;c<t-1;c++)n||i.push(0,c+1,c),i.push(s,s+c,s+c+1);const l=new J;return l.setAttribute("position",new $(a,3)),l.setAttribute("uv",new $(r,2)),l.setIndex(i),l.computeVertexNormals(),l}function Um(e,t,o,n){function a(c,f){const d=c.map(([u,p,m])=>new R(o*u,p,m)),h=d.map((u,p)=>{const m=d[Math.min(d.length-1,p+1)].clone().sub(d[Math.max(0,p-1)]).normalize(),v=new R().crossVectors(f,m).normalize(),y=new R().crossVectors(m,v).normalize();return{p:u,a:y,b:v,r:c[p][3]}});e(Zo(h,5,({p:u,a:p,b:m,r:v},y,g)=>u.clone().addScaledVector(p,v*y).addScaledVector(m,v*g).toArray()),t,26)}const i=n?[[.216,.422,.243,.029,.026],[.231,.439,.28,.039,.023],[.241,.444,.324,.044,.023],[.245,.439,.35,.041,.018],[.245,.433,.36,.033,.011]]:[[.191,.315,.333,.028,.026],[.202,.325,.364,.034,.033],[.213,.33,.392,.032,.042],[.218,.327,.416,.023,.04],[.212,.32,.428,.016,.034]];e(Zo(i,8,([c,f,d,h,u],p,m)=>[o*c+h*p,f-u*m,d]),t,26);for(let c=0;c<4;c++){const f=c-1.5,d=c===3?.0092:.0108;if(n){const h=.244+f*.0208,u=[.005,.009,.006,-.003][c];a([[h,.444,.34,d],[h,.433,.37+u,d],[h,.413,.382+u,d*.9],[h,.394,.371+u,d*.74]],new R(1,0,0))}else{const h=.324-f*.014,u=.417-f*.0154;a([[.219,h+.004,u-.012,d],[.207,h-.012,u+.018,d],[.179,h-.018,u+.021,d*.92],[.165,h-.01,u+.007,d*.72]],new R(0,.675,.738))}}a(n?[[.216,.434,.29,.016],[.196,.427,.314,.015],[.187,.411,.332,.013],[.189,.394,.342,.01]]:[[.193,.342,.368,.017],[.17,.348,.383,.016],[.162,.343,.408,.013],[.168,.348,.436,.009]],new R(0,1,0));const[r,s,l]=i[0];e(Zo([[l-.011,.036],[l+.011,.033]],6,([c,f],d,h)=>[r*o+f*d,s-f*h,c]),"#a3b8c5",15)}function s0(e,t,o,n,a,i,r=!1,s=!1,l=!1){let c=Math.imul(i+1,2654435761)>>>0;function f(){return c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296}const d=k=>k[Math.floor(f()*k.length)],h=r?"#213652":d(Of),u=d(Dm),p=d(Em),m=!r&&f()<.32,v=!r&&f()<.32,y=r?1:.966+f()*.085,g=r&&s?1.03:.905+.095*f(),x=r?.038:m?.095:f()*.055,w=r?0:(f()-.5)*(m?.18:1.04),b=a===-1?Math.PI:0;function z(k,P,T=15){k.scale(g,y,1),b&&k.rotateY(b),e(k,t,o,n,P,T)}function M(k,P){z(Zo(k,8,([T,C,I,_],D,F)=>[D*C,T,_+I*F]),P)}M([[-.001,.154,.124,-.026],[.229,.142,.118,-.037+x*.34],[.448,.16,.127,-.02+x*.7],[.552,.174,.103,-.026+x*.87],[.598,.089,.084,-.014+x]],h),r&&s?M([[.545,.092,.084,.014],[.607,.082,.098,.023],[.644,.072,.087,.026]],"#92b1cd"):M([[.554,.109,.098,x-.018],[.594,.119,.108,x-.013],[.636,.081,.079,x-.018]],r?"#a5c1d9":d(Of));const S=m?.35:r?.025:f()*.13-.055,A=(k,P,T=15)=>{if(s&&T===22){const C=k.attributes.position,I=new ie(new Float32Array(C.count*3),3);for(let _=0;_<C.count;_++)I.setXYZ(_,C.getX(_),C.getY(_)+.884,C.getZ(_));k.setAttribute("portrait",I)}if(r&&s)for(let C=0;C<k.attributes.uv.count;C++)k.attributes.uv.setXY(C,200,0);k.translate(0,-.651,0).rotateX(S).rotateY(w).translate(0,r&&s?.632:.651,x-.009),z(k,P,s?T:15)};if(r&&s){let k=function(C,I,_,D,F){if(F===15||F===16)return;const E={1:u,2:"#523e34",11:"#21191a",12:"#3a2a27",13:"#985b51",14:"#dbcbaf"}[F];if(C.attributes.uv||C.setAttribute("uv",new ie(new Float32Array(C.attributes.position.count*2),2)),F===1){const O=C.attributes.position;for(let se=0;se<O.count;se++){const te=Le.smoothstep(O.getY(se),1.703,1.746);O.setXYZ(se,O.getX(se)*(1-.21*te),O.getY(se)-.016*te,O.getZ(se)*(1-.21*te)+.0042*te)}}const B=F===2?24:I!==0?25:F===1?22:23;A(C.translate(I,_-.884,D),E,B)},P=function(C,I,_,D,F,E,B){k(new Nr(1,6,4).scale(D,F,E),C,I,_,B)},T=function(C,I){const _=[],D=[],F=[];C.forEach(([B,O,se,te],ot)=>{_.push(O,B,te,se,B,te),D.push(0,B,1,B);const Pe=ot*2;ot&&F.push(Pe-2,Pe-1,Pe,Pe,Pe-1,Pe+1)});const E=new J;E.setAttribute("position",new $(_,3)),E.setAttribute("uv",new $(D,2)),E.setIndex(F),E.computeVertexNormals(),z(E,I)};ed({add:k,oval:P,comb:l?-1:1}),T([[.355,-.01,.01,.139],[.451,-.052,.052,.145],[.538,-.08,.08,.123],[.615,-.059,.059,.125]],"#afc8da"),T([[.364,-.012,.012,.148],[.451,-.021,.021,.153],[.574,-.012,.012,.139],[.615,-.022,.022,.132]],"#0f4b76");for(const C of[-1,1]){const I=_=>_.map(([D,F,E,B])=>[D,C<0?-E:F,C<0?-F:E,B]);T(I([[.352,.006,.014,.15],[.461,.041,.094,.155],[.515,.051,.112,.139],[.532,.055,.092,.136],[.537,.056,.126,.135],[.604,.045,.076,.124]]),"#2c4664"),T(I([[.545,.039,.041,.145],[.581,.023,.076,.143],[.613,.016,.068,.135],[.644,.045,.057,.096]]),"#d0dfec")}z(new ye(.061,.026,.008).translate(-.111,.483,.121),"#d9e3ea"),z(new ye(.051,.005,.006).translate(-.111,.482,.127),"#487094")}else{A(Zo([[.586,.054,-.057,.05],[.664,.05,-.055,.052],[.678,.056,-.031,.109],[.716,.071,-.059,.115],[.748,.078,-.079,.117,.026],[.778,.08,-.088,.115,.008],[.803,.08,-.089,.121],[.848,.079,-.078,.109],[.887,.053,-.045,.078]],8,([T,C,I,_,D=0],F,E,B)=>[C*F,T,(_+I)*.5+(_-I)*.5*(E>0?Math.sqrt(E):E)+(B===0?D:0)]),u,22);const k=.906+f()*.026,P=f()<.5?1:-1;A(Zo([0,1,2,3],8,(T,C,I)=>{const _=Math.min(1,Math.max(0,I*1.29)),F=[(v?.57:.72)+(v?.26:.115)*_+C*P*.014,.849,.887,k][T],E=[v?1.09:.94,1,.77,.39][T];return[C*.094*E+P*.003*T,F,.012+E*(I>0?.127*Math.sqrt(I):I*(v?.14:.119))]},!0),p,24);for(const T of[-1,1])A(new ze(.024,.007).rotateY(T*.41).translate(.032*T,.78,.112),"#372721",23);A(new ze(.034,.005).translate(0,.712,.116),"#895044",23)}for(const k of[-1,1]){const P=[k*.175,.274,x+.042],T=r&&s?l?[k*.216,.422,.241]:[k*.191,.315,.331]:r?l?[k*.246,.391,.307]:[k*.187,.346,.385]:m?[k*.045,.449,x+.262]:[k*.087,.146,x+.25],C=[k*.157,.525,x*.86-.009],I=[[C,.048,P,C],[C.map((E,B)=>.72*E+.28*P[B]),.056,P,C],[P,.054,T,C],[T.map((E,B)=>.2*E+.8*P[B]),.05,T,P],[T,.037,T,P]];if(z(Zo(I,s&&!r?4:5,([[E,B,O],se,te,ot],Pe,K)=>{const be=te[1]-ot[1],me=te[2]-ot[2],He=se*K/Math.hypot(be,me);return[E+Pe*se,B-me*He,O+be*He]}),h,r&&s&&!l?28:15),r&&s){Um(z,u,k,l);continue}s&&z(Zo([[.02,.04,.078,.09],[.394,.032,.082,.084],[.379,-.377,.054,.056],[.462,-.413,.068,.035]],3,([B,O,se,te],ot,Pe)=>[k*.093+se*ot,(O-te*Pe*(B<.4?.75:1))/y,B-(B>.3&&B<.4?te*Pe:0)]),"#242d3b");const[_,D,F]=T;z((s?new xu(1):new Nr(1,5,3)).scale(.036,.039,.058).rotateX(m?-.92:r?-.44:.32).translate(_,D+(m?.024:r?.009:-.01),F+.031),u,15)}m&&z(new ye(.076,.139,.014).rotateX(-.39).translate(0,.501,x+.288),"#121c27")}function jm({box:e,part:t,lo:o,hi:n,j:a,doors:i}){const r=(o+n)/2,s=n-o,l="#d4d1c9",c="#898688",f="#a7a5a0",d="#242326",h="#792635",u=(g,x,w,b,z,M,S,A=31,k=0,P=0)=>e(g,x,w,b,z,M,S,0,A,k,P);function p(g,x,w,b,z,M,S,A,k=0){w<-2&&w>-9?e(g,x,w,b,z,M,S,.032,A,k):u(g,x,w,b,z,M,S,A,k)}const m=(g,x,w,b,z,M=f)=>t(new ue(b,b,z,8,1,!0),g,x,w,M,35),v=(g,x,w,b,z,M)=>t(new ze(z,M).rotateY(g*Math.PI/2),g*x,w,b,"#344356",13);u(0,.761,r,3.15,.202,s,"#77767a",32),u(0,3.09,r,3.17,.11,s,l),u(0,2.994,r,.26,.09,s,"#b7b3aa");for(let g=o+.08;g<n-.25;g+=1.69){const x=Math.min(1.57,n-g-.06);u(0,2.944,g+x/2,.165,.04,x,"#fff2cd",36)}for(const g of[-1,1]){u(g*.337,3.007,r,.405,.07,s,l,37),u(g*1.21,2.987,r,.65,.119,s,l,31,0,-g*.235),u(g*1.508,2.922,r,.148,.35,s,l),u(g*1.546,1.228,r,.085,.735,s,l),u(g*1.495,1.549,r,.175,.064,s,f),u(g*1.59,1.108,r,.018,.76,s,"#8147af",0),u(g*1.59,1.51,r,.018,.056,s,"#ebedf4",0),u(g*1.59,2.922,r,.02,.376,s,d,0),u(g*1.59,1.592,r,.02,.11,s,d,0);for(const w of i){for(const b of[-1,1]){const z=w+b*.395;u(g*1.555,2.092,w+b*.78,.105,2.437,.111,d),u(g*1.586,1.086,z,.103,.921,.77,"#8147af",0),u(g*1.586,2.96,z,.103,.435,.77,"#8147af",0);for(const M of[-1,1])u(g*1.58,2.143,z+.339*M,.116,1.207,.11,"#8147af",0);v(g,1.618,2.144,z,.575,1.215),u(g*1.491,1.175,z,.049,.635,.773,"#747b84"),m(g*1.186,1.91,w+b*.95,.023,2.1,"#e2af39"),u(g*1.332,2.49,w+b*.95,.308,.038,.038,f,35)}u(g*1.501,2.843,w,.131,.207,1.605,l),u(g*1.496,.887,w,.19,.038,1.57,"#e8c43c"),u(g*1.608,.64,w,.074,.074,1.56,"#ffd964",0),u(g*1.621,3.265,w,.046,.069,1.6,"#98a2aa",0)}let x=o;for(const w of[...i.map(b=>b-.81),n]){const b=w-x,z=(x+w)/2,M=Math.max(1,Math.round(b/1.94));v(g,1.59,2.193,z,b,1.117),u(g*1.257,2.677,z,.506,.052,b,"#a6a4a1",39),u(g*1.007,2.679,z,.046,.069,b,f,35),u(g*1.003,2.712,z,.035,.019,b,"#6b6964",35),u(g*1.471,2.747,z,.111,.051,b,"#44413e",35),u(g*1.487,1.591,z,.11,.031,b,"#49484c",35);for(let S=0;S<=M;S++){const A=x+.079+(b-.158)*S/M;u(g*1.526,2.17,A,.155,1.184,.157,d,0),u(g*1.461,2.186,A,.079,1.203,.107,l),u(g*1.252,2.798,A,.535,.035,.038,f,35,0,g*.389),u(g*1.34,2.766,A,.044,.154,.04,f,35,0,-g*.33),u(g*1.427,2.71,A,.113,.09,.132,"#58595a",35)}x=w+1.62}u(g*1.389,4.031,r,.082,.071,s,"#ebedf4",0)}for(const g of[-1,1]){const x=r+g*(a===1||a===2?3.56:1.04),w=-g*.673;for(const b of[-.126,.126])m(w+b,2.911,x,.017,.24,f);u(w,2.607,x,.537,.502,.087,"#757776",31),u(w,2.607,x+g*.045,.514,.478,.02,"#252523",31),t(new ze(.473,.437).rotateY(g>0?0:Math.PI),w,2.607,x+g*.057,"#ffffff",43),u(w,2.607,x-g*.047,.36,.226,.018,"#4f5355",37)}for(let g=o+.08;g<n-.25;g+=1.69){u(0,2.926,g,.196,.031,.064,"#999893",35);for(const x of[-1,1])t(new ze(.215,.017).rotateX(Math.PI/2),x*.426,2.961,g,"#999893",35)}for(const g of i)for(const x of[-1,1]){const w=g+x*1.013;u(0,2.923,w,1.402,.139,.123,l),u(0,2.842,w,1.358,.027,.108,f,35),u(0,.87,w,1.31,.024,.316,"#867563",44),u(0,2.669,w,1.048,.236,.093,d);for(const b of[-.386,.386])m(b,2.89,w,.019,.283);t(new ze(.984,.181).rotateY(x>0?0:Math.PI),0,2.673,w+x*.05,"#ffffff",42);for(const b of[-1,1])u(b*1.074,1.909,w,.85,2.08,.067,"#bdb5a8",45),u(b*.662,1.91,w,.043,2.071,.083,f,35),u(b*1.187,2.293,w+x*.052,.117,.146,.039,"#f0ebdc"),u(b*1.187,2.293,w+x*.074,.083,.061,.009,"#218764")}for(const g of[o,n])if(Math.abs(g)>34)u(0,1.932,g,3.11,2.16,.114,l);else{for(const w of[-1,1])u(w*1.047,1.962,g,.997,2.187,.085,l),u(w*.55,1.917,g,.051,2.09,.091,f,35);u(0,2.935,g,1.114,.213,.129,c)}if(a){const g=o-.21;for(const x of[-1,1]){u(x*1.031,2.015,g,.898,3.373,.448,d,40);for(const w of[-1,0,1])u(x*1.49,2.025,g+w*.132,.077,3.349,.057,"#46505b",0)}u(0,.57,g,1.23,.58,.458,c),u(0,3.232,g,1.21,.86,.46,c)}const y=a===1||a===2?[-7.3,-5.95,-5.17,-3.82,-3.04,-1.69,1.69,3.04,3.82,5.17,5.95,7.3]:a===0?[-6.36,-5.01,-1.22,.13,.91,2.26]:[-2.26,-.91,-.13,1.22,5.01,6.36];for(const[g,x]of y.entries()){const w=r+x,b=g%2?-1:1;for(const[z,M]of[[-.757,1.414],[.99,.936]])u(z,1.139,w,M,.16,.41,"#373941"),u(z,1.014,w,M*.62,.303,.205,"#48484c"),u(z,1.581,w-b*.223,M,.765,.068,"#bcbabe",31,-b*.113);for(const[z,M]of[-1.23,-.76,-.29,.755,1.225].entries()){const S=100*a+g*5+z;p(M,1.25,w,.454,.102,.456,"#606073",33),p(M,1.612,w-.174*b,.457,.677,.067,"#747382",33,-b*.113),p(M,1.947,w-.157*b,.326,.263,.119,h,34,-b*.085),u(M,1.955,w-.22*b,.321,.254,.052,h,34),a===1&&g>=6&&g<=9&&u(M,1.748,w-.119*b,.358,.008,.009,"#525263",33),u(M,1.989,w-.252*b,.294,.166,.064,"#bab8b4"),(z===2||z===3)&&a===1&&t(new ji(.081,.012,7,g===7?32:14),M+(z===2?.18:-.18),1.944,w-.22*b,f,35),(S===140||S%17===2||S%23===1)&&s0((A,k,P,T,C,I)=>{const _=A.attributes.uv;for(let D=0;D<_.count;D++)_.setXY(D,S,A.attributes.position.getY(D));t(A,k,P,T,C,I===15?41:I)},M,1.304,w,b,S,!1,!0)}}}function qm(e,t,o,n,a,i){if(a>=105||t&&t.mode!=="train")return[];const r=[];if(t&&Math.hypot(t.x-o,t.z-n)<68&&r.push(t),a>=60)return r;const s=t?-t.angle*Math.PI/180:0;let l,c,f=1/0,d=1/0;for(const h of e){if(h.mode!=="train"||h===t)continue;const u=h.x-o,p=h.z-n;if(Math.abs(u)>68||Math.abs(p)>68)continue;const m=-h.angle*Math.PI/180,v=Math.max(-eo/2,Math.min(eo/2,u*Math.sin(m)+p*Math.cos(m))),y=u-v*Math.sin(m),g=p-v*Math.cos(m);let x=Math.hypot(y,g);x>(t?20:26)||(i&&t&&y*Math.cos(s)-g*Math.sin(s)<0&&(x+=6),x<f?(c=l,d=f,l=h,f=x):x<d&&(c=h,d=x))}return l&&r.push(l),c&&r.length<2&&r.push(c),r}function Vm(){const e={value:null},t={value:!1};let o,n,a=-1/0;function i(l,c,f,d,h="#e1eff9",u=470){o.font="600 "+d+"px Arial",o.fillStyle=h,o.fillText(l,c,f,u)}function r(l,c,f,d,h){o.fillStyle=h,o.fillRect(l,c,f,d)}function s(l,c,f){if(t.value=!!l,!l)return;if(!o){const y=document.createElement("canvas");y.width=512,y.height=768,o=y.getContext("2d");const g=new to(y);g.anisotropy=4,e.value=g}if(f-a<.25&&(n==null?void 0:n.id)===l.id)return;a=f;const d=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),h=l.mode==="train",u=h?Bm(l,c):Tr(l,c),p=[l.id,l.mode,l.line,l.to,d,u].join("/");if((n==null?void 0:n.key)===p)return;if(n={key:p,id:l.id},h){r(0,0,512,768,"#edf1ee");const y="#192837",g="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,y,382),r(0,102,512,3,"#a4abb2"),u>=0){const x=Math.min(4,c.stops.length-u);r(55,153,9,83*(x-1),"#864388");for(let w=0;w<x;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(c.stops[u+w][2],102,b+15,45,y,396)}}else i(l.to||l.line,35,288,54,y,436);r(0,430,512,82,g),i(u>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(d+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const m=l.mode==="tram",v=m?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(d,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let y=0;y<32;y++)r(209+y*9,193,6,26,y*2.5<d?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),u>=0){const y=Math.max(0,u-1),g=Math.min(3,c.stops.length-y);r(35,345,5,(g-1)*60,v);for(let x=0;x<g;x++){const w=x+y===u,b=346+60*x;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?v:"#c6d4de",o.fill(),i(c.stops[y+x][2],69,b+11,34,w?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(d,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),i(l.line,363,597,49,v,114);for(let y=0;y<48;y++)r(37+y*9,711,6,17,y*1.6667<d?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function Tr(e,t){let o=-1,n=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[a,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<n&&(n=s,o=a)}return o}function Bm(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,n=o.findIndex(l=>l[2]==="Lentoasema");if(n<1||o[0][2]!==o.at(-1)[2])return Tr(e,t);const a=e.to===o.at(-1)[2];if(!a&&e.to!=="Lentoasema")return Tr(e,t);const i=a?n:0,r=o.slice(i,a?void 0:n+1);return i+Tr(e,{id:e.id,stops:r})}function Nm(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let a=0;a<354816;a++){o[4*a+3]=255;const i=e[2*a]*256+e[2*a+1];o[4*a]=Math.round(255*(i>>10)/63),o[4*a+1]=Math.round(255*(i>>5&31)/31),o[4*a+2]=Math.round(255*(i&31)/31)}const n=new yu(o,88,56,72);return n.format=G2,n.magFilter=n.minFilter=Lt,n.needsUpdate=!0,n}function Wm(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function n(){if(!o){o=!0;try{const a=await we("/"+e+"-irradiance.bin");if(!a.ok)throw Error("Missing coach light volume");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=Nm(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:n}}const $m=`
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
 }`,tc={timber:{value:null},hasTimber:{value:!1}};let Hf=!1;function Gm(){Hf||(Hf=!0,new H2().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=To,e.anisotropy=4,tc.timber.value=e,tc.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const Om=`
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
`;function Hm(e,t,o,n){if(e.x!==void 0){const a=(t-e.x)*Math.sin(n)+(o-e.z)*Math.cos(n);Math.abs(a)<4&&(e.angle=(e.angle+a/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function Xm(e,t,o,n){const a=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(a>=0&&a<.4)||n>=4)return e.steer=0;if(!a)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=n>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(a*1.6,n)):0;return e.steer+=(s-e.steer)*-Math.expm1(-a*6)}const No=new Pc(-19,19,19,-19,.1,70),Ym=new Cc({side:Oe,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let Ys,Xf,Yf;const Tn={deckDepth:{value:null},deckProjection:{value:new ke},shipCenter:{value:new R}};function Zm(e,t,o){Tn.shipCenter.value.copy(o.position);const a=o.rotation.y;if(Ys&&Math.abs(Yf-a)<.009)return;if(!Ys){const r=Ve()?512:1024,s=new b0(r,r,M0);s.compareFunction=W2,s.minFilter=s.magFilter=Lt,Ys=new Yt(r,r,{format:Bn,depthTexture:s}),Xf=new fe(t,Ym),Tn.deckDepth.value=s}Yf=a,No.position.set(.72,1,.54).applyAxisAngle(No.up,-a).multiplyScalar(23),No.position.y+=5,No.lookAt(0,5,0),No.updateMatrixWorld(),Tn.deckProjection.value.multiplyMatrices(No.projectionMatrix,No.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(Ys),e.render(Xf,No)}finally{e.setRenderTarget(i)}}const Zf=[[.29,.81,1.3],[.53,.61,1.42],[.79,.61,1.47],[1.02,.52,1.51],[1.32,.42,1.56],[1.57,.43,1.58],[1.77,.5,1.59],[2.12,.66,1.6],[2.98,1.15,1.59],[3.43,1.44,1.56],[3.71,1.63,1.5],[3.93,1.91,1.4],[4.02,2.24,1.23],[4.025,2.97,1.23]];function Km(e=!0){const t=[],o=[],n=[],a=e?[-1,-.999,-.975,-.935,-.87,-.76,-.55,-.26,0,.26,.55,.76,.87,.935,.975,.999,1]:[-1,-.94,-.76,0,.76,.94,1];for(const[r,s,l]of e?Zf:Zf.filter((c,f)=>f%2===0||f===13))for(const c of a){const f=Math.abs(c),d=f===1?3.04:s+.24*f*f+Math.pow(f,12)*Math.min(.62,(3-s)*.6),h=t.length/3,u=h-a.length;t.push(c*l,r,-d),o.push(.5+.5*c,(r-.29)/3.735),u>0&&c!==-1&&n.push(u-1,u,h,u-1,h,h-1)}const i=new J;return i.setAttribute("position",new $(t,3)),i.setAttribute("uv",new $(o,2)),i.setIndex(n),i.computeVertexNormals(),i}function Qm(e){e.scale(.768,.768);const t=e.createLinearGradient(0,0,0,1200);for(const[r,s]of[[0,"#d4d7de"],[.09,"#f6fbff"],[.46,"#edf3fc"],[.54,"#e0e1ec"],[.55,"#894cbe"],[.72,"#753aa7"],[.86,"#5b278c"],[.864,"#363746"],[1,"#191f2c"]])t.addColorStop(r,s);e.fillStyle=t,e.fillRect(0,0,1e3,1200);function o(r,s,l,c=4){const f=new Path2D(r);return e.fillStyle=s,e.fill(f),l&&(e.lineWidth=c,e.strokeStyle=l,e.stroke(f)),f}function n(r,s,l,c,f,d){e.beginPath(),e.roundRect(r,s,l,c,f),e.fillStyle=d,e.fill()}o("M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z","#0b111c","#384250",7);const i=o("M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z","#2d4356","#445363",5);e.save(),e.clip(i),e.globalCompositeOperation="copy",e.fillStyle="rgba(39,57,76,0.706)",e.fillRect(90,180,820,490),e.restore(),n(262,109,476,97,10,"#101a23");for(const r of[278,624])o("M "+r+" 623 l -40 -224 l 8 -1 l 45 226 Z","#0a111c"),n(r-49,307,12,199,5,"#0b1220");e.font="bold 34px Arial",e.textAlign="center",e.fillStyle="#ece7fa",e.fillText("HSL  HRT",500,755),n(345,855,310,302,47,"#202433"),n(368,875,264,224,31,"#080f17");for(const r of[-1,1]){e.save(),e.translate(500,0),e.scale(r,1),o("M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z","#e6ebf0"),o("M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z","#171923","#474557",6);for(const[s,l,c]of[[295,839,32],[386,807,41]])for(const[f,d]of[[1,"#808491"],[.84,"#222433"],[.68,"#c6cdd6"]])e.beginPath(),e.arc(s,l,c*f,0,Math.PI*2),e.fillStyle=d,e.fill();n(281,986,134,25,9,"#101721");for(let s=0;s<4;s++)n(250,1074+s*16,167,6,2,"#111823");e.restore()}}function Jm({box:e,part:t,near:o,open:n=!1}){const a="#ebedf4",i="#8147af",r="#202533",s="#193047",l="#a9b0ba",c=eo/2,f=eo/4;for(const d of[-1,1]){const h=Km(o);d<0&&h.rotateY(Math.PI),t(h,0,0,d*c,a,8),e(0,.92,d*(c-.47),.46,.32,.76,r),e(0,.94,d*(c-.085),.49,.38,.16,"#424550");for(const u of[-1,1]){const p=new ue(.098,.096,.065,12).rotateX(Math.PI/2);t(p,u*.89,1.415,d*(c-.46),d>0?"#ff2521":"#fff7d4",2),o&&(e(u*1.573,2.66,d*(c-2.58),.046,1.01,.81,s,0,1),e(u*1.566,1.24,d*(c-2.38),.044,.88,1.18,i),e(u*.163,1.08,d*(c-.036),.098,.091,.07,"#ccc9bb"))}}for(let d=0;d<4;d++){let v=function(y,g,x,w,b=0){e(0,y,p,g,x,m,w,0,b)};const h=-c+d*f+(d===0?2.91:.21),u=-c+(d+1)*f-(d===3?2.91:.21),p=(u+h)/2,m=u-h;if(v(.507,2.92,.454,r),n){const y=d===0?[h+4.85,u-2.6]:d===3?[h+2.6,u-4.85]:[p];jm({box:e,part:t,lo:h,hi:u,j:d,doors:y}),v(3.35,3.18,.48,a),v(3.64,3.1,.1,i),v(3.83,2.87,.28,l);for(const g of[-1,1])e(g*1.432,3.846,p,.31,.375,m,a,0,0,0,g*.31)}else{if(v(1.11,3.15,.76,i),v(1.58,3.18,.18,a),v(2.39,3.2,1.44,s,o?5:1),v(3.35,3.18,.48,a),v(3.64,3.1,.1,i),v(3.83,2.87,.28,l),d){const y=h-.21;if(e(0,2.02,y,2.95,3.35,.49,r),o)for(const g of[-.14,0,.14])e(0,2.04,y+g,3.055,3.39,.06,"#46505b")}for(const y of[-1,1]){if(e(y*1.432,3.846,p,.31,.375,m,a,0,0,0,y*.31),!o)continue;const g=d===0?[h+4.85,u-2.6]:d===3?[h+2.6,u-4.85]:[p];for(const x of g){e(y*1.593,1.92,x,.038,2.59,1.62,r);for(const w of[-1,1])e(y*1.615,1.916,x+w*.395,.02,2.51,.755,i),e(y*1.629,2.267,x+w*.395,.014,1.55,.563,s,0,5);e(y*1.608,.64,x,.074,.074,1.56,"#ffd964"),e(y*1.621,3.265,x,.046,.069,1.6,"#98a2aa")}for(let x=h+.23;x<u;x+=1.72)g.some(w=>Math.abs(w-x)<.95)||e(y*1.604,2.39,x,.017,1.44,.125,r);for(const x of[1.73,3.055])e(y*1.6,x,p,.014,.132,m,r);e(y*1.39,4.031,p,.082,.071,m,a)}}for(const y of[-1,1]){const g=p+y*(m*.27);if(e(0,4.058,g,2.38,.22,3.21,"#818995"),!!o){if(e(0,4.2,g,2.26,.17,3.08,"#bdc5cc"),d<2==y<0){for(const x of[-1,1])e(.49*x,4.323,g,.942,.085,2.77,"#99a3b0"),e(.49*x,4.373,g,.748,.018,2.42,"#aeb5bd");e(0,4.3,g+1.32,2.04,.062,.1,r)}else t(new ze(1.9,2.69).rotateX(-Math.PI/2),0,4.295,g,a,4);for(const x of[-1,1])e(x*1.02,4.31,g,.075,.05,2.95,a)}}o&&e(0,3.993,p,1.86,.05,m-.15,"#7a8391")}if(e6(e,t,o),!!o)for(const d of[-c+3.06,-f,0,f,c-3.06]){e(0,.453,d,2.67,.49,3.65,r);for(const h of[-1,1])for(const u of[-1,1])t(new ue(.407,.407,.22,9).rotateZ(Math.PI/2),u*1.28,.414,d+h*1.35,"#363b41")}}function e6(e,t,o){const n="#282c32",a="#8b9094",i="#a44232",r="#42494e";function s(l,c,f,d,h){const u=new R(...c).sub(new R(...l)),p=new ye(f,d,u.length());p.applyQuaternion(new Ba().setFromUnitVectors(new R(0,0,1),u.normalize())),t(p,...l.map((m,v)=>(m+c[v])/2),h)}for(const l of[-1,1]){const c=.56*l,f=[c,4.411,-7.95],d=[c,5.02,-10.51],h=[.41*l,5.635,-8.25];if(e(c,4.344,-9,.115,.118,2.77,r),s(f,d,.081,.099,i),s(d,h,.056,.067,r),e(h[0],5.657,-8.25,.083,.086,.416,a),!o){e(c,4.13,-9,.12,.32,2.53,n);continue}for(const u of[-7.93,-10.07]){const p=[[.084,0],[.063,.043],[.121,.064],[.053,.091],[.113,.121],[.051,.15],[.107,.187],[.056,.213],[.066,.27]];t(new wu(p.map(([m,v])=>new Ht(m,v)),6),c,4.026,u,"#744235"),e(c,4.035,u,.269,.05,.27,r)}for(const[u,p,m]of[f,d])t(new ue(.098,.098,.159,8).rotateZ(Math.PI/2),u,p,m,a),t(new ue(.051,.051,.041,6).rotateZ(Math.PI/2),u+l*.088,p,m,n);s([c,4.354,-9.6],[.26*l,5.021,-10.51],.037,.044,a),s([.26*l,5.021,-10.51],[.41*l,5.635,-8.25],.03,.032,a)}e(0,4.42,-7.95,1.22,.077,.091,n),e(0,5.02,-10.51,1.2,.073,.072,r),e(0,5.635,-8.25,.95,.072,.077,r);for(const l of[-8.421,-8.079]){e(0,5.724,l,1.716,.072,.067,a),e(0,5.78,l,1.69,.05,.049,n);for(const c of[-1,1])s([c*.831,5.744,l],[c*1.043,5.682,l],.05,.065,a),s([c*1.032,5.69,l],[c*1.174,5.488,l],.048,.053,r)}}function t6(e,t){const o=[],n=[],a=[],i=t?[[.32,.09,.92],[.49,.28,.97],[.79,.35,1],[1.12,.34,1],[1.27,.28,1],[1.6,.245,.994],[2.25,.18,.989],[2.62,.13,.98],[2.94,.085,.967],[3.12,.057,.94]]:[[.32,.08,.92],[.43,.17,.98],[.61,.195,1],[1.2,.17,1],[2.5,.165,.996],[2.94,.15,.994],[3.12,.105,.962]],r=[-1,-.986,-.946,-.886,-.7,-.4,0,.4,.7,.886,.946,.986,1];for(const[l,c,f]of i)for(const d of r){const h=Math.max(0,(Math.abs(d)-.886)/.114),u=c+.14,p=c-u*(1-Math.sqrt(Math.max(0,1-h*h))),m=d*(e/2+.011)*f;o.push(m,l,p),n.push(.5+.499*d,(l-.32)/2.8);const v=o.length/3-1,y=v-r.length;y>0&&d!==-1&&a.push(y-1,y,v,y-1,v,v-1)}const s=new J;return s.setAttribute("position",new $(o,3)),s.setAttribute("uv",new $(n,2)),s.setIndex(a),s.computeVertexNormals(),s}const oc=" 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";function Kf(e,t,o){const n=String(o||"").toUpperCase(),a=i=>Math.max(0,oc.indexOf(n[i]||" "));e.setXYZW(t,a(0),a(1),a(2),a(3))}function Pd(e,t){const o=t==="tram",n=768,a=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(A,k,P,T,...C){const I=e.createLinearGradient(A,k,P,T);return C.forEach((_,D)=>I.addColorStop(D/(C.length-1),_)),I}const l=(A,k,...P)=>s(0,A,0,A+k,...P),c=(...A)=>s(0,0,n,0,...A);function f(A,k,P,T,C,I,_,D=1){const F=new Path2D;return F.roundRect(A,k,P,T,C),d(F,I,_,D),F}function d(A,k,P,T=1){return k&&(e.fillStyle=k,e.fill(A)),P&&(e.lineWidth=T,e.strokeStyle=P,e.stroke(A)),A}function h(A,k,P,T){return d(new Path2D(A),k,P,T)}function u(A,k,P,T,C,I=700){e.fillStyle=C,e.font=I+" "+T+"px Arial, sans-serif",e.textAlign="center",e.fillText(A,k,P)}function p(A,k){f(A-4,k-4,8,8,4,"#121c27"),f(A-3,k-3,6,6,3,l(k-3,6,"#d1d6d5","#51606b")),f(A-1.6,k-.7,3.2,1.4,.4,"#29323d")}function m(A,k,P,T){e.save(),e.translate(A,k),e.scale(P,P),e.lineWidth=3.1,e.strokeStyle=T;for(let C=0;C<3;C++)e.beginPath(),e.ellipse(0,0,27,11,C*Math.PI/3,0,Math.PI*2),e.stroke();u("HSL",61,-2,25,T,800),u("HRT",61,22,25,T,800),e.restore()}function v(A,k,P,T){f(A-4,k-4,P+8,T+8,6,"#131924","#677381",1.3);const C=f(A,k,P,T,4,l(k,T,"#ca1120","#ff4644","#dc0716","#990912"));i.push(C);for(let I=A+4;I<A+P-2;I+=6)f(I,k+T*.3,3,T*.32,1,"#ffaf84")}function y(A,k,P,T){const C=e.createRadialGradient(A,k,0,A,k,P);C.addColorStop(0,T?"#91111c":"#5f6361"),C.addColorStop(.54,T?"#bd1421":"#9d9685"),C.addColorStop(.66,T?"#ff4834":"#eec483"),C.addColorStop(.82,T?"#ff1322":"#dd822b"),C.addColorStop(1,T?"#710f1e":"#4a2d21");const I=f(A-P,k-P,2*P,2*P,P,C,"#080f17",3);T&&i.push(I);for(let _=0;_<16;_++){const D=_*Math.PI/8;f(A+P*.75*Math.sin(D)-1.9,k+P*.75*Math.cos(D)-1.9,3.8,3.8,2,T?"#ff9b85":"#f2a14e")}}const g="#111922",x=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=c("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=c("#005d48","#007357","#04785a","#007354","#00553f"),z=l(590,75,"#ffe28a","#ffc239","#e9a426"),M=l(838,19,"#485563","#a2b0b9","#505a60");f(0,0,n,a,0,o?b:w),f(0,0,n,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),f(0,41,n,6,0,g),f(0,47,n,134,0,x),f(72,57,624,116,12,"#080d12","#29323a",2),f(78,64,612,102,5,"#060a0d");for(const A of[38,678])v(A,17,52,10);function S(A){f(355,A,58,22,9,"#101a23","#586572",1.7),f(374,A+1,20,20,10,"#070b13","#75818a"),f(379,A+5,9,9,5,"#29465a"),f(380,A+5,4,4,2,"#b6d2e7")}if(o){h("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",x),h("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",z,"#74541f",2);const A=h("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(A),e.save(),e.clip(A);for(const k of[86,171,500,585])f(k,421,91,157,24,"#162837","#25394a",5),f(k+7,435,77,126,17,"#192e42");for(const k of[151,602])f(k,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),f(k-8,207,27,13,4,"#15232b");for(let k=0;k<15;k++)f(67,238+k*19,634,1,0,"#67706c55");e.restore(),S(176),v(286,595,196,10);for(const k of[92,676])f(k-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),f(k-38,670,76,122,36,g,"#6e8685",2),y(k,706,29,!0),y(k,763,21,!1),f(k-28,819,56,12,5,"#a62128","#550c11",2);m(353,714,.98,"#f8f6df"),f(176,761,416,92,11,"#176249","#003f36",3),f(180,765,408,85,9,b,"#4d9881",1.5);for(const k of[200,568])p(k,779),p(k,838),f(k+9,790,25,7,3,"#183730");f(302,782,164,92,15,"#123e35","#0a2c25",3),f(315,790,138,84,12,"#142026"),f(324,801,120,59,9,l(801,59,"#455058","#12191e")),f(348,808,72,48,13,"#080f14","#677277",3),f(360,820,48,22,6,"#55626a","#292f32",3),f(0,856,n,9,0,"#e7b847"),f(0,865,n,31,0,l(865,31,"#263638","#101e21"))}else{f(0,171,n,445,0,x),f(0,606,n,52,0,w),f(0,600,n,7,0,"#232e37");const A=f(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(A),e.save(),e.clip(A);for(const k of[100,221,342,463,584])f(k,390,93,131,18,"#0e1f31","#364354",5),f(k+7,396,80,121,15,"#243a50");for(const k of[180,577])f(k,202,9,180,4,"#465059");for(let k=230;k<470;k+=18)f(83,k,602,1,0,"#7f706355");e.restore(),S(173),v(269,509,230,12),f(106,535,556,58,8,"#080f16","#24313a",2);for(let k=0;k<5;k++){const P=538+k*11;f(114,P,540,6,2,l(P,6,"#5b6870","#26313a","#151f28"))}for(const k of[205,381,558])f(k,536,5,55,1,"#151f27");f(105,620,558,186,8,"#9ca8af","#68747e",2),f(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const k of[129,639])p(k,644),p(k,786),f(k-8,710,16,30,3,"#56616a"),f(k-5,711,10,24,2,"#bec8cd");m(328,683,1.34,"#007fc5"),h("M463 705H492Q508 705 508 689V685",null,"#1488be",6),f(494,661,28,25,8,"#1488be");for(const k of[500,511])f(k,649,5,16,2,"#1488be");for(const k of[62,706])f(k-35,584,70,222,31,"#151c25","#384a53",3),f(k-29,591,58,207,27,"#35111a"),y(k,623,25,!0),y(k,682,22,!1),f(k-21,715,42,18,6,"#b8c5cb","#51565b",2),v(k-22,746,44,37);f(0,809,n,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),f(0,870,n,26,0,l(870,26,"#253341","#111821"));for(const k of[59,709])f(k-34,831,68,16,5,"#b12329","#64141c",2);f(287,742,194,61,7,"#182631"),f(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),f(295,748,18,42,1,"#164f9a"),u("FIN",304,782,9,"#fff");for(const k of[323,339,355,393,409,425])f(k,758,11,22,2,"#5c6872");f(375,768,11,4,1,"#49555f"),f(253,820,262,14,5,M);for(const k of[143,229,539,625])p(k,841)}e.globalCompositeOperation="destination-out";for(const[A,k]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-k/255)+")";for(const P of A)e.fill(P)}e.restore()}function o6({bus:e,w:t,end:o,open:n,paint:a,accent:i,box:r,part:s}){const l="#0d131b",c="#24282c",f="#bbc6ca",d=t*.5+.031,h=e?.877:.797,u=[0,.14,.28,.42,.56,.67,.74,h,.911,.956,.982,.996,1],p=u.slice(1).reverse().map(P=>-P).concat(u),m=e?.092:.292,v=e?.25:.476,y=e?.232:.399,g=e?.047:.079,x=P=>y-g*(P-1.31);function w(P,T){const C=Math.max(0,(Math.abs(P)-h)/(1-h)),I=Math.sqrt(Math.max(0,1-C*C));return(T-m*P*P)*I-v*(1-I)}function b(P,T,C=0,I=p){const _=[],D=[],F=[];for(const[B,[O,se,te=1]]of P.entries())for(const[ot,Pe]of I.entries()){_.push(d*Pe*te,O,-w(Pe,se)),D.push((I.at(-1)-Pe)/(I.at(-1)-I[0]),B/(P.length-1));const K=_.length/3-1,be=K-I.length;ot&&B&&F.push(be-1,K,be,be-1,K-1,K)}const E=new J;E.setAttribute("position",new $(_,3)),E.setAttribute("uv",new $(D,2)),E.setIndex(F),E.computeVertexNormals(),s(E,0,0,o,T,C)}const z=1.36,M=2.57;if(e)b([[.282,-.04,.93],[.305,.146,.973],[.345,.221,.995],[.405,.248],[.97,.25],[1.108,.239]],a),b([[1.108,.239],[1.149,.264],[1.217,.267],[z,x(z)]],l);else{b([[.242,-.21,.86],[.257,.36,.91],[.293,.49,.931],[.356,.54,.945]],l),b([[.356,.54,.945],[.49,.561,.96],[.58,.563,.97],[.786,.551,.99],[.965,.475]],a),b([[.965,.475],[1.045,.464]],i),b([[1.045,.464],[1.273,.431],[z,x(z)]],l);const P=p.filter(T=>Math.abs(T)<=.74);b([[.532,.55],[.554,.627],[.581,.655],[.758,.646],[.792,.613],[.813,.498]],c,0,P),b([[.567,.657],[.586,.659]],"#40474d",0,P);for(const T of[-1,1])r(T*.887,.671,o-.444,.062,.235,.127,c,.025)}if(n){const P=[],T=[],C=p.filter(_=>Math.abs(_)<=h);for(const[_,D]of C.entries()){const F=D*d,E=-w(D,x(z))+.009,B=e?.17:.4,O=_*5;if(P.push(F,z-.003,E,F,1.403,E+.037,F,1.404,E+.057,F,1.39,B,F,1.16,B),_)for(let se=0;se<4;se++){const te=O-5+se;T.push(te,te+1,te+5,te+1,te+6,te+5)}}const I=new J;I.setAttribute("position",new $(P,3)),I.setAttribute("uv",new $(new Float32Array(P.length/3*2),2)),I.setIndex(T),I.computeVertexNormals(),s(I,0,0,o,"#26333e",15)}const S=[[z,x(z)],[M,x(M)]];b(S,"#223849",n?13:1,p.filter(P=>Math.abs(P)<=h));for(const P of[-1,1])b(S,l,0,p.filter(T=>P*T>=h)),r(P*(d-.072),1.955,o+v-.09,.147,1.31,.23,l);b([[M,x(M)],[2.98,x(2.98)]],l,12,p.filter(P=>Math.abs(P)<=h));for(const P of[-1,1])b([[M,x(M)],[2.98,x(2.98)]],l,0,p.filter(T=>P*T>=h));b([[2.98,x(2.98)],[3.026,x(2.98)-.006],[3.101,.075,.989],[3.165,-.056,.961],[3.174,-v,.91]],e?a:"#bac4ca");function A(P,T,C,I,_,D=0,F=0){const E=new Tc(I,F?18:16).rotateY(Math.PI),B=E.attributes.position;for(let O=0;O<B.count;O++){let se=P+B.getX(O),te=B.getY(O);if(F&&O){const ot=O<=9||O===19,Pe=Math.PI*(ot?(O-1)%18/8:1+(O-10)/8);se=P-I*Math.cos(Pe),te=I*Math.sin(Pe)+(ot?F:-F)}B.setXYZ(O,se,T+te,-w(se/d,C))}E.computeVertexNormals(),s(E,0,0,o,_,D)}function k(P,T,C,I=.012,_=0){const D=new R(...P),F=new R(...T).sub(D),E=new ue(I,I,F.length(),6,1,!0);E.applyQuaternion(new Ba().setFromUnitVectors(new R(0,1,0),F.clone().normalize())),D.addScaledVector(F,.5),s(E,D.x,D.y,o+D.z,C,_)}for(const P of[-1,1]){const T=P*(e?1.014:.694);if(e)A(T,.709,.265,.133,l,0,.148),A(T,.709,.273,.114,"#edfaff",2,.148),A(T,.709,.281,.092,"#162331",0,.148),A(T,.832,.288,.079,f),A(T,.832,.295,.064,"#344354"),A(T,.832,.302,.048,"#e7f8ff",2),A(T,.594,.288,.061,"#576775"),A(T,.594,.294,.046,"#17212b"),A(T,.46,.297,.022,"#ff9b23",2),k([P*.004,.949,-.262],[P*.686,.949,-.241],f,.019),k([P*.686,.949,-.241],[P*.778,1.01,-.227],f,.019),k([P*1.17,2.77,.106],[P*1.5,2.74,-.182],c,.041),k([P*1.5,2.74,-.182],[P*1.58,2.55,-.234],l,.041),r(P*1.58,2.333,o-.232,.207,.536,.202,l,.084),r(P*1.58,2.326,o-.127,.169,.448,.022,"#64869b",.01,1);else{const D=[.34,.46,.56,.66,.74,.797,.843].map(F=>P*F).sort((F,E)=>F-E);b([[1.074,.47],[1.247,.449]],"#3d4a51",0,D),b([[1.092,.477],[1.223,.459]],"#15212c",0,D);for(const F of[T,T-P*.177])A(F,1.158,.479,.074,f),A(F,1.158,.49,.057,"#203043"),A(F,1.158,.5,.041,"#e2f5ff",2);k([P*.8,1.16,-.374],[P*.976,1.16,-.309],"#faffff",.018,2),r(P*1.254,2.738,o+.396,.142,.094,.222,i,.043),r(P*1.312,.867,o+.374,.019,.052,.109,"#ff9212",0,2)}const C=e?P*.93:P*.139-.63,I=e?P*.24:P*.104,_=D=>{const F=I+(C-I)*D,E=1.288+D*(e?.548:1.027);return[F,E,-w(F/d,x(E))-.061]};k(_(0),_(.49),c,.018),k(_(.35),_(.69),l,.013),k(_(.69),_(1),l,.013),A(I,1.287,x(1.287)+.058,.031,l)}if(n&&(e?b([[1.004,.26],[1.101,.258]],a,21,[-.88,-.8,-.71,-.64]):b([[.968,.485],[1.043,.475]],i,21,[-.117,0,.117])),e){for(const C of[-1,1])k([C*.842,.353,-.208],[C*.842,1.103,-.211],"#114372",.006),k([C*.842,.353,-.208],[0,.353,-.242],"#004e89",.007),k([C*1.14,1.198,-.206],[0,1.198,-.28],"#293542",.008);r(0,.499,o-.271,.534,.142,.019,l),r(0,.499,o-.284,.508,.113,.012,"#dae3eb"),r(.228,.499,o-.292,.056,.11,.008,"#184899");const P=new ze(.473,.19).rotateY(Math.PI),T=P.attributes.uv;for(let C=0;C<T.count;C++)T.setXY(C,(604+T.getX(C)*227)/2048,.5+(T.getY(C)-.5)*.705);s(P,0,.751,o-.261,a,20)}}function Cd(e,t,o,n){return n>0?!1:e?o===0||o===5:t===0?o===0||o===3:t===1?o===1||o===4:o===2}function a6({part:e,box:t,w:o,d:n,z:a,j:i,bus:r,panes:s,step:l}){const c=o/2,f="#18212b",d=r?"#fdba38":"#e6b431",h="#aeb6ba",u=(x,w,b,z,M,S,A,k=15,P=0)=>t(x,w,a+b,z,M,S,A,0,k===15?29:k,P),p=-n*.5,m=n*.5,v=.626;u(0,v-.036,0,o-.08,.072,n-.04,"#333f4d",30);for(const x of[-1,1])u(x*(c-.078),.965,0,.112,.84,n-.09,"#485767"),u(0,.965,x*(m-.078),o-.12,.84,.112,"#374552");u(0,2.733,0,o-.065,.094,n-.05,"#d4d7d2");for(const x of[-1,1]){u(.84*x,2.628,0,.49,.136,n-.16,"#b5bdbe"),u(.59*x,2.625,0,.106,.066,n-.18,"#ffeecd",16);const w=i===0?1.27:0;u(.47*x,2.368,w*.5,.034,.034,n-.28-w,d),u((c-.055)*x,1.306,0,.112,.171,n-.27,"#354554");for(const b of[-1,1])u((c-.077)*x,2.012,b*(m-.12),.162,1.567,.275,f,0)}function y(x,w,b,z,M,S,A,k=!1){const P=new ye(z,M,S);P.setIndex(Array.from(P.index.array).filter((T,C)=>C<(k?12:18)||C>=24)),e(P,x,w,a+b,A,29)}function g(x,w,b,z,M,S){const A=r?"#25568a":"#187087",k=r?"#728597":"#6c8387";u(x,S-.05,w,.414,.109,.456,A),u(x,S+.284,w-.225*z,.439,.661,.084,k,15,-.096*z),u(x,S+.292,w-.184*z,.384,.567,.062,A,17,-.096*z),u(x,S+.624,w-.253*z,.419,.087,.114,r?"#264b74":"#944438"),y(x,S+.681,w-.247*z,.279,.033,.055,h),M&&s0((P,T,C,I,_,D)=>{const F=P.attributes.uv;for(let E=0;E<F.count;E++)F.setXY(E,b,P.attributes.position.getY(E));e(P,T,C,I,_,D===15?19:D)},x,S,a+w,z,b,!1,!0)}for(let x=0;x<s;x++){const w=p+.23+(x+.5)*l;for(const b of[-1,1]){if(Cd(r,i,x,b)){for(const A of[-1,1])u(-c+.24,1.602,w+A*(l*.5-.109),.041,1.954,.042,d),u(-c+.24,1.472,w+A*(l*.5-.109),.088,.142,.077,"#dc4533");u(-c+.198,2.546,w,.159,.18,l-.03,h),u(-c+.196,2.45,w,.129,.025,l-.14,"#fff4d6",16);continue}if(x===0&&i===0)continue;x%2===0&&(u(.47*b,1.602,w-.21,.037,1.966,.037,d),u(.47*b,2.345,w-.21,.073,.065,.069,f),u(.47*b,1.542,w-.21,.068,.107,.081,"#bd3431"));const M=r&&w>2?1.125:.977,S=M-.977;S>0&&u(b*(c-.51),v+S/2,w,.915,S,l-.003,"#394656");for(let A=0;A<2;A++){const k=w+(A-.5)*l*.5,P=!r&&x%3===2?1:-1,T=M+.097;y(b*(c-.51),M-.18,k,.83,.36,.276,"#253341",!0);const C=i*52+x*8+A*4+(b>0?2:0);for(let I=0;I<2;I++){const _=b*(c-.287-I*.452);g(_,k,C+I,P,((C+I)*37+3)%17<(I?4:9),T)}}}}if(!i){let S=function(k,P,T,C,I){u(k,P-.113,T,.046,.169,.054,b),u(k,P,T,C,I,.052,b,15,-.194),u(k,P+.004,T+.028,C-.03,I-.029,.009,"#46667b",16,-.194),u(k,P,T-.027,C*.58,I*.57,.034,z,15,-.194);for(let _=0;_<5;_++)u(k+.019*(_-2),P+.012,T-.046,.007,.04,.008,b,15,-.194)};const x=r?.614:0,w=p+.91,b="#202932",z="#374552",M="#526372";u(x,.986,w-.29,r?1.18:1.26,.73,1.295,b),u(x,1.98,w+.375,r?1.17:1.26,1.46,.092,z);for(const k of[-1,1])u(x+k*.511,1.958,w+.314,.037,1.458,.038,b),u(x+k*.392,2.117,w+.313,.181,.807,.039,"#26303b"),u(x+k*.394,2.115,w+.286,.15,.775,.014,"#16212a"),u(x+k*.394,1.604,w+.284,.156,.036,.033,M),u(x+k*.222,1.734,w+.177,.066,.515,.152,b),u(x+k*.305,1.499,w+.043,.098,.061,.434,b);u(x,2.446,w+.294,.535,.148,.056,b);for(let k=0;k<5;k++)u(x,2.396+.024*k,w+.259,.482,.007,.022,M);if(u(x,1.587,w+.227,.5,.819,.116,r?"#38516c":"#78363a",17),u(x,2.051,w+.186,.344,.202,.149,b),u(x,2.066,w+.102,.293,.156,.024,r?"#37526a":"#82444a",17),u(0,1.297,p+.153,o-.16,.193,.318,"#24303c"),u(x,1.409,p+.282,r?.727:1.286,.211,.37,b),u(x,1.508,p+.27,r?.78:1.333,.047,.46,z),s0(e,x,1.263,a+w,-1,r?88:17,!0,!0,!r),r){S(x-.333,1.746,p+.411,.209,.183),u(x,1.58,p+.37,.298,.078,.009,"#254559",16,-.24),u(x,1.556,p+.276,.346,.091,.171,"#171f27",15,-.24),e(new ji(.193,.018,6,24).rotateX(-.83),x,1.585,a+w-.417,f,15);const k=(P,T,C,I,_,D,F,E=27)=>u(x+P,1.585+T*Math.cos(.83)+C*Math.sin(.83),w-.417-T*Math.sin(.83)+C*Math.cos(.83),I,_,D,F,E,-.83);k(0,0,-.116,.074,.072,.191,f,15),k(0,0,0,.389,.036,.035,b),k(0,-.106,0,.051,.172,.028,b),k(0,0,.004,.116,.111,.066,z),k(0,0,.038,.108,.103,.008,b),k(0,.01,.043,.039,.009,.003,"#98a7af");for(const P of[-1,1]){k(P*.099,0,.019,.081,.042,.009,M),k(P*.099,0,.024,.077,.038,.005,f);for(const T of[-.024,0,.024])k(P*.099+T,0,.027,.02,.031,.004,z),k(P*.099+T,.004,.029,.009,.002,.001,"#ccd6dc")}u(x-.246,1.592,w-.453,.144,.012,.014,f)}else{for(const k of[-1,1]){S(k*.381,1.645,p+.237,.292,.179),u(k*.251,1.539,w-.333,.148,.044,.259,b),u(k*.251,1.611,w-.333,.039,.151,.041,M),u(k*.251,1.665,w-.333,.112,.046,.062,b);for(let P=0;P<4;P++)u(k*(.19+.047*P),1.543,p+.389,.029,.026,.026,P===0?"#bc4435":M)}u(0,1.589,p+.317,.378,.111,.008,"#254559",16,-.155),u(0,1.583,p+.242,.419,.142,.133,b,15,-.155)}for(const k of[-1,1])u(x+k*(r?.373:.641),1.494,p+.279,.017,.106,.424,b),u(x+k*(r?.37:.638),1.551,p+.277,.009,.009,.408,M);const A=r?.333:.381;for(const k of r?[-1]:[-1,1]){const P=x+k*A,T=r?1.746:1.645,C=p+(r?.411:.237),I=r?.1045:.146;u(P,T+.089,C+.016,I*2+.008,.012,.069,"#111925",15,-.194);for(let _=0;_<5;_++){const D=P+(_-2)*.028;u(D,T-.077,C+.054,.024,.009,.008,_===0?"#329e89":"#4d5866",15,-.194)}}u(x,1.475,p+.042,r?.751:1.28,.012,.021,M);for(const k of[-1,1]){u(x+k*(r?.299:.493),1.531,p+.162,.123,.012,.141,b);for(let P=0;P<6;P++)u(x+k*(r?.299:.493),1.539,p+.108+P*.019,.108,.006,.007,M)}for(let k=0;k<8;k++)u(x+(k-3.5)*.045,1.516,p+.033,.029,.009,.061,"#101a23")}}function n6(e,t,o,n,a){const i=new Map;function r(u,p,m,v){i.has(u)||i.set(u,[]),i.get(u).push(...p,...m,...v)}const s=Math.PI*2;function l(u,p,m){return[p,u*Math.cos(m),u*Math.sin(m)]}const c=20,f=a?.114:.048,d=a?.132:.143,h=[[.533,-.204,"#242326"],[.533,.006,"#09090a"],[.523,.014,"#19191a"],[.533,.023,"#28282a"],[.533,.049,"#212125"],[.512,.093,"#393839"],[.461,.107,"#29292d"],[.348,.104,"#15161b"],[.315,.093,"#78828c"],[.311,d,"#c4cbd0"],[.283,d-.003,a?"#9aa3ae":"#414954"],[.25,f,"#929ca7"],[.121,f,"#646d77"],[.103,a?.152:.106,a?"#b8c2ca":"#414650"]];for(let u=0;u<c;u++){const p=s*u/c,m=s*(u+1)/c;for(let x=1;x<h.length;x++){const[w,b,z]=h[x-1],[M,S]=h[x],A=l(w,b,p),k=l(w,b,m),P=l(M,S,p),T=l(M,S,m);r(z,A,k,P),r(z,k,T,P)}r("#13151a",l(.533,-.204,m),l(.533,-.204,p),[-.204,0,0]);const[v,y,g]=h.at(-1);if(r(g,l(v,y,p),l(v,y,m),[y,0,0]),u<5||u>=15){const x=l(.6,.026,p),w=l(.6,.026,m),b=l(.519,.025,p),z=l(.519,.025,m);r("#0c1118",x,w,b),r("#0c1118",w,z,b);const M=l(.593,.045,p),S=l(.593,.045,m);r("#43474a",x,w,M),r("#43474a",w,S,M)}}for(let u=0;u<10;u++){const p=s*u/10,m=l(.204,f+.003,p),v=l(.145,f,p+Math.PI/10),y=(g,x,w,b,z)=>{const M=x*Math.cos(z),S=w*Math.sin(z);return[g[0]+b,g[1]+M*Math.cos(p)-S*Math.sin(p),g[2]+M*Math.sin(p)+S*Math.cos(p)]};for(let g=0;g<6;g++){const x=s*g/6,w=s*(g+1)/6,b=y(v,.025,.025,0,x),z=y(v,.025,.025,0,w),M=y(v,.018,.018,.024,x),S=y(v,.018,.018,.024,w);r("#535964",b,z,M),r("#535964",z,S,M),g>0&&g<5&&(r("#222932",y(m,.033,.044,0,0),y(m,.033,.044,0,x),y(m,.033,.044,0,w)),r("#d3d6d4",y(v,.018,.018,.024,0),M,S))}}for(const[u,p]of i){const m=new J;m.setAttribute("position",new $(p,3)),m.setAttribute("uv",new ie(new Float32Array(2*p.length/3),2)),m.computeVertexNormals(),t<0&&m.rotateY(Math.PI);const v=u==="#0c1118"||u==="#43474a";e(m,t*o,.512,n,u,v?0:14)}}const i6=[[1,4,-2.72,22],[1,4,-2.04,8],[1,2,1.36,34],[1,1,2.67,25],[-1,3,2.7,17],[-1,3,2.03,30]];function s6(e){for(const[t,o,n,a]of i6){let s=function(l,c,f,d,h){const u=l.attributes.uv;for(let p=0;p<u.count;p++)u.setXY(p,a,0);e(l,c,f,d,h,15)};const i=t*(6.82+o*1.44),r=a%2?"#424855":"#354761";s0(s,n,5.355,i,t,a);for(const l of[-1,1]){const c=n+l*.094;s(new ue(.079,.065,.388,6).rotateX(-t*Math.PI/2),c,5.406,i+t*.187,r),s(new ue(.069,.045,.432,6).rotateX(t*.09),c,5.129,i+t*.37,r),s(new ye(.106,.092,.257),c,4.899,i+t*.426,"#25252a")}}}const Ne="#e8ebe7",co="#b7c3ca",ga="#d1d9d9",Rt="#29343a",en="#1d2428",Qf="#5d706f",Zs="#244358",r6="#e44919",fl="#ffedc2";function Jf([e,t,o,n]){const a=t-n,i=o-n;return[[-a,e,-o],[a,e,-o],[t,e,-i],[t,e,i],[a,e,o],[-a,e,o],[-t,e,i],[-t,e,-i]]}function l6(e,t,o){const n=[],a=[],i=Jf(e),r=Jf(t);function s(c,f,d){n.push(...c,...f,...d),a.push(0,0,0,f[1]===t[0]?1:0,1,d[1]===t[0]?1:0)}for(let c=0;c<8;c++){const f=(c+1)%8;s(i[c],r[c],r[f]),s(i[c],r[f],i[f]),o&&s([0,t[0],0],r[f],r[c])}const l=new J;return l.setAttribute("position",new $(n,3)),l.setAttribute("uv",new $(a,2)),l.computeVertexNormals(),l}function c6({part:e,box:t,near:o}){const n=[-1,1];function a(r,s){for(let l=0;l<s.length;l++){const[c,f,d]=s[l];e(l6(r,f,l===s.length-1),0,0,0,c,d),r=f}}if(a([-1.5,3.35,14.4,1.8],[["#342c2b",[.12,3.91,16.3,1.68]],[en,[.37,4.03,16.55,1.63]],["#aebabc",[.61,4.05,16.68,1.63]],[en,[.69,4.25,16.9,1.62]],[en,[.99,4.25,16.9,1.62]],[Rt,[1.06,4.09,16.73,1.57]],[Ne,[1.95,4.09,16.73,1.57]],[Qf,[2,4.08,16.72,1.56]]]),e(new ze(4.2,.7),0,1.51,16.745,Ne,9),a([1.98,3.69,12.76,.66],[[co,[2.19,3.69,12.76,.66]],[Ne,[2.73,3.69,12.76,.66]],[Rt,[2.81,3.69,12.76,.66]],[Zs,[4.17,3.69,12.76,.66],10],[Rt,[4.26,3.69,12.76,.66]],[co,[4.47,3.69,12.76,.66]],[Rt,[4.5,4.06,14.28,.91]],[Ne,[4.82,4.06,14.28,.91]],[Qf,[4.85,4.05,14.27,.91],29]]),a([4.84,2.38,4.34,.5],[[co,[5.2,2.38,4.34,.5]],[Ne,[5.82,2.38,4.34,.5]],[Zs,[6.96,2.38,4.34,.5],10],[co,[7.22,2.38,4.34,.5]],[co,[7.54,3.56,3.42,.85]],[Ne,[8.22,3.56,3.42,.85]],[Rt,[8.3,3.56,3.42,.85]],[Zs,[9.55,3.81,3.67,.85],1],[Rt,[9.63,3.92,3.79,.87]],[Ne,[9.89,3.92,3.79,.87]],["#b2bdbd",[9.94,3.87,3.74,.87]]]),t(0,11.44,0,.16,3.1,.16,Ne),t(0,11.51,0,3.4,.12,.17,Ne),t(0,13.07,0,.18,.21,.18,fl,0,2),!o)return;s6(e);function i(r,s,l,c,f){const d=Math.ceil(c/1.53);for(let h=0;h<=d;h++){const u=c*(h/d-.5);t(r+(f?0:u),s+.54,l+(f?u:0),.059,1.08,.059,ga)}for(const h of[.34,.69,1.08])t(r,s+h,l,f?.068:c,.059,f?c:.068,h===1.08?"#947357":ga)}for(const r of n){i(r*3.93,4.85,0,26.64,!0),i(0,4.85,r*14.12,6.32,!1),i(r*3.93,2,r*13.85,2.4,!0),i(-r*3.93,2,r*13.85,2.4,!0),i(0,2,16.5*r,4.94,!1);for(const s of n){for(const c of[.34,.69,1.08]){const f=c===1.08?"#947357":ga;e(new ye(1.12,.059,.068).rotateY(s*r*Math.PI/4),s*3.545,4.85+c,r*13.72,f),e(new ye(2.07,.059,.068).rotateY(s*r*Math.PI/4),s*3.2,2+c,r*15.78,f)}t(s*3.13,3.24,r*13.87,.14,2.53,.14,Ne),t(s*3.14,3.98,r*13.34,.13,1.36,.14,co,0,0,-r*.81),t(s*2.99,4.41,r*13.57,.48,.09,.21,fl,0,2),t(s*2.56,2.08,r*15.71,.66,.16,.53,Rt);for(const c of[-.16,.16])e(new ue(.102,.102,.34,8),s*2.56+c,2.33,r*15.71,Rt),e(new ue(.14,.14,.05,8),s*2.56+c,2.5,r*15.71,en);t(s*2.38,1.13,r*16.76,.29,1.59,.28,en,.055),t(s*2.38,1.57,r*16.91,.17,.16,.022,"#eab144");const l=s*5.25;for(const c of[-.54,.54])t(r*3.41,5.08,l+c,.83,.44,.105,co),e(new ue(.399,.399,.08,12).rotateX(Math.PI/2),r*3.41,5.58,l+c,Rt);e(new ue(.38,.38,1.75,12).rotateX(Math.PI/2),r*3.41,5.58,l,Ne),e(new ji(.298,.077,6,24),s*2.54,5.46,r*14.21,r6);for(const c of n)t(s*2.54+c*.297,5.46,r*14.21,.161,.1,.161,Ne),t(s*2.54,5.46+c*.297,r*14.21,.1,.161,.161,Ne)}for(let s=-8;s<=8;s++)t(r*3.7,3.49,s*1.5,s%4===0?.12:.082,1.6,s%4===0?.23:.095,Ne);for(let s=-2;s<=2;s++)t(s*1.46,3.48,r*12.77,.145,1.6,.107,Ne),t(r*2.39,6.4,s*1.84,.086,1.23,.19,Ne),t(s*1.31,8.925,r*3.552,.08,1.33,.071,ga,0,0,r*.197),t(r*3.692,8.925,s*1.24,.071,1.33,.08,ga,0,0,0,-r*.197);t(0,3.17,r*12.84,2.34,2.34,.135,Rt),t(0,3.17,r*12.92,2.17,2.26,.072,co);for(const s of n)t(.54*s,3.34,r*12.97,.91,1.57,.048,Zs,0,10),t(.22*s,3.03,r*13.02,.051,.48,.063,ga),t(s*1.49,6.41,r*4.34,.13,1.24,.11,co);t(0,4.27,r*13,1.37,.11,.08,fl,0,2);for(let s=0;s<5;s++)for(const l of n){const c=r*(6.82+s*1.44),f=2.04*l;t(f,5.07,c,2.29,.43,.34,"#35484c");for(let d=-1;d<=1;d++)t(f,5.32,c+d*.17,2.58,.075,.148,"#b28b60",0,28);t(f,5.58,c-r*.26,2.59,.56,.091,"#916e4a",0,27,-r*.14),t(f,5.867,c-r*.299,2.6,.047,.099,"#b18a62",0,28)}t(r*2.26,10.36,0,1.18,.92,1.97,Ne,.09);for(let s=0;s<5;s++)t(r*2.858,10.13+s*.113,0,.056,.064,1.69,Rt);for(const s of[-.43,.43])e(new ue(.219,.219,.6,12),r*2.26,11.06,s,Rt),e(new ue(.175,.175,.038,12),r*2.26,11.37,s,en);t(r*1.53,11.71,0,.15,.25,.16,r<0?"#fa2510":"#16e88b",0,2),t(r*2.97,11,r*1.92,.036,2.2,.036,Rt),t(0,10.23,r*2.32,.19,.61,.19,co),e(new ue(.42,.47,.3,12),0,10.65,r*2.32,Ne),t(0,10.94,r*2.32,2.05,.16,.19,Ne)}t(0,6.22,14.09,.064,2.84,.064,ga);for(const r of[!1,!0]){const s=new ze(1.8,1.1,14,4);if(r){const l=s.index.array;for(let c=0;c<l.length;c+=3)[l[c],l[c+1]]=[l[c+1],l[c]];s.computeVertexNormals()}s.translate(.9,0,0).rotateY(-.48),e(s,0,7.02,14.09,Ne,11)}}const dl="#c5cdd1",Wt="#8999a1",Ks="#d9dfe1",ni="#34434d",Dt="#4c5d69",wo="#a9b5b9",e2="#29343a",f6="#6b4035",d6="#c37a45",h6=new R(0,1,0);function u6(e,t,o){const n=e/2,a=o/2,i=[];function r(h,u,p){const m=n-u,v=a-u;return[[-m+p,h,-v],[m-p,h,-v],[m,h,-v+p],[m,h,v-p],[m-p,h,v],[-m+p,h,v],[-m,h,v-p],[-m,h,-v+p]]}const s=Math.min(.085,e*.13,o*.13),l=r(0,0,s),c=r(t*.7,0,s),f=r(t,Math.min(t*.32,s*.72),s*.78);for(const[h,u]of[[l,c],[c,f]])for(let p=0;p<8;p++){const m=(p+1)%8;i.push(...h[p],...u[p],...u[m],...h[p],...u[m],...h[m])}for(let h=1;h<7;h++)i.push(...f[0],...f[h+1],...f[h]);const d=new J;return d.setAttribute("position",new $(i,3)),d.setAttribute("uv",new ie(new Float32Array(2*i.length/3),2)),d.computeVertexNormals(),d}function p6({box:e,part:t,mode:o,w:n,d:a,z:i,j:r}){const s=o==="bus";if(!s&&!(o==="tram"))return;function c(m,v,y,g,x,w,b){e(m,v,i+y,g,x,w,b)}function f(m,v,y,g,x,w=dl){return c(m,3.239,v,y-.05,.054,x-.05,Dt),t(u6(y,g,x),m,3.255,i+v,w),3.255+g}function d(m,v,y,g=Dt){const x=new R(v[0]-m[0],v[1]-m[1],v[2]-m[2]),w=new ue(y,y,x.length(),6,1,!0);w.applyQuaternion(new Ba().setFromUnitVectors(h6,x.normalize())),t(w,(m[0]+v[0])/2,(m[1]+v[1])/2,i+(m[2]+v[2])/2,g)}function h(m,v,y,g,x,w){t(new ue(g,g,x,8),m,v,i+y,w)}function u(m){h(-.43,3.246,m,.139,.068,ni),h(-.43,3.303,m,.109,.066,Ks),c(.38,3.253,m,.12,.081,.235,Dt),d([.38,3.28,m],[.38,3.57,m+.082],.014,e2)}function p(m,v,y,g){const x=f(0,m,v,.263,y);t(new ze(g,g*2).rotateX(-Math.PI/2),0,x+.009,i+m,Wt,4);for(const w of[-1,1]){const b=w*(v+g)*.25;c(b,x+.007,m,(v-g)*.37,.017,g*2,Dt);for(let z=-4;z<=4;z++)c(b,x+.024,m+z*g*.208,(v-g)*.36,.021,.047,wo);c(0,x+.024,m+w*g*.5,.135,.04,.135,Wt)}}if(s){const m=f(0,-.55,1.93,.268,4.52,Ks);for(let y=0;y<4;y++){const g=-2.185+y*1.09;c(0,m+.008,g,1.736,.021,1.055,Wt),c(0,m+.027,g,1.692,.025,1.006,y%2?dl:Ks)}for(const y of[-1,1])c(y*.971,3.388,-.55,.024,.098,4.18,Wt),c(y*.697,m+.054,-.55,.047,.033,4.18,wo),c(y*.54,3.264,1.985,.105,.093,.82,ni),c(y*.54,3.312,2.095,.148,.037,.092,wo);p(3.77,1.89,2.93,1.18);const v=f(0,-3.78,1.16,.089,1.18,Wt);c(0,v+.019,-3.78,1.017,.043,1.059,Ks),c(0,v+.05,-4.18,.38,.033,.052,Dt),u(-5.41);return}for(const m of[-1,1]){c(m*(n/2-.138),3.327,0,.065,.222,a-.8,wo),c(m*.872,3.261,0,.087,.082,a-.85,ni),c(m*.872,3.307,0,.042,.034,a-.94,m<0?d6:Wt);for(const v of[-3,-1,1,3])c(m*.872,3.318,v,.13,.048,.077,Wt)}if(r!==1){const m=r===0?-1:1;p(m*1.33,1.57,2.66,1.02);const v=f(0,-m*2.08,1.51,.224,2.73,wo);c(0,v+.013,-m*2.08,1.29,.033,2.47,Dt);for(const y of[-1,1]){const g=y*.312;c(g,v+.04,-m*2.08,.585,.035,2.32,dl),c(g,v+.066,-m*1.41,.4,.026,.376,Wt)}r===0?u(-3.64):f(.1,3.544,.93,.108,.65);return}for(const m of[-1,1]){f(0,m*3.077,1.46,.206,1.58);for(const v of[-.54,.54]){const y=.52*m;h(y,3.28,v,.093,.138,f6),h(y,3.293,v,.115,.045,Dt)}c(m*.52,3.396,0,.108,.105,1.47,Dt),c(0,3.402,m*.535,1.27,.086,.091,wo)}d([-.59,3.51,-.47],[.59,3.51,-.47],.094,Dt),d([0,3.51,-.47],[0,4.29,1.278],.089,ni),d([-.392,4.29,1.278],[.392,4.29,1.278],.082,wo);for(const m of[-1,1]){const v=m*.325;d([v,3.477,.49],[v,4.29,1.278],.036,Dt),d([v,4.29,1.278],[v,5.286,0],.048,ni),d([v,3.49,-.47],[v,3.738,.69],.033,wo),d([v,3.49,-.47],[v,3.671,.37],.062,Dt),c(v,5.333,0,.087,.14,.338,Wt),c(v,5.416,0,.109,.048,.368,Dt)}d([-.343,5.287,0],[.343,5.287,0],.046,Dt),d([-.325,4.46,1.056],[.325,5.067,.281],.024,Wt);for(const m of[-.141,.141]){c(0,5.435,m,1.535,.044,.058,wo),c(0,5.465,m,1.485,.02,.061,e2);for(const v of[-1,1])d([v*.753,5.438,m],[v*.908,5.393,m],.03,Wt),d([v*.908,5.393,m],[v*1.007,5.234,m],.025,Wt)}}const ii=new R;function $t(e,t,o,n,a,i){const r=2*Math.PI*a/4,s=Math.max(i-2*a,0),l=Math.PI/4;ii.copy(t),ii[n]=0,ii.normalize();const c=.5*r/(r+s),f=1-ii.angleTo(e)/l;return Math.sign(ii[o])===1?f*c:s/(r+s)+c+c*(1-f)}class r0 extends ye{constructor(t=1,o=1,n=1,a=2,i=.1){const r=a*2+1;if(i=Math.min(t/2,o/2,n/2,i),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:o,depth:n,segments:a,radius:i},r===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const l=new R,c=new R,f=new R(t,o,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,m=new R,v=.5/r;for(let y=0,g=0;y<d.length;y+=3,g+=2)switch(l.fromArray(d,y),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),d[y+0]=f.x*Math.sign(l.x)+c.x*i,d[y+1]=f.y*Math.sign(l.y)+c.y*i,d[y+2]=f.z*Math.sign(l.z)+c.z*i,h[y+0]=c.x,h[y+1]=c.y,h[y+2]=c.z,Math.floor(y/p)){case 0:m.set(1,0,0),u[g+0]=$t(m,c,"z","y",i,n),u[g+1]=1-$t(m,c,"y","z",i,o);break;case 1:m.set(-1,0,0),u[g+0]=1-$t(m,c,"z","y",i,n),u[g+1]=1-$t(m,c,"y","z",i,o);break;case 2:m.set(0,1,0),u[g+0]=1-$t(m,c,"x","z",i,t),u[g+1]=$t(m,c,"z","x",i,n);break;case 3:m.set(0,-1,0),u[g+0]=1-$t(m,c,"x","z",i,t),u[g+1]=1-$t(m,c,"z","x",i,n);break;case 4:m.set(0,0,1),u[g+0]=1-$t(m,c,"x","y",i,t),u[g+1]=1-$t(m,c,"y","x",i,o);break;case 5:m.set(0,0,-1),u[g+0]=$t(m,c,"x","y",i,t),u[g+1]=1-$t(m,c,"y","x",i,o);break}}static fromJSON(t){return new r0(t.width,t.height,t.depth,t.segments,t.radius)}}const ba={bus:[12.8,2.55,1,"#0074d0","#f4faff"],tram:[28,2.4,3,"#006c50","#fbc038"],train:[eo,3.2,4,"#7345b9","#e9edfa"],metro:[65,3.15,3,"#fa590b","#ff7620"],ferry:[33.8,8.5,1,"#124067","#f6f7fa"]},si="#95a7b6",Ee="#101928",Qs="#244059",m6="#dbe6f5",Ao=e=>ba[e];function v6(e,t,o=null){const n=!!o,[a,i,r,s,l]=ba[e],c=[];function f(y,g,x,w,b,z=0){y.index&&(y=y.toNonIndexed()),y.translate(g,x,w);const M=new Ie(b),S=new Float32Array(y.attributes.position.count*4);for(let A=0;A<S.length;A+=4)S[A]=M.r,S[A+1]=M.g,S[A+2]=M.b,S[A+3]=z;if(z===22){const{uv:A,portrait:k}=y.attributes;for(let P=0;P<A.count;P++){const T=A.getX(P);A.setXY(P,T+.5+k.getX(P),k.getY(P)),S[4*P+3]=22.25+k.getZ(P)}y.deleteAttribute("portrait")}y.setAttribute("coat",new ie(S,4)),n&&(z===6||z===7)&&o.push(y),z===13?o.push(y):c.push(y)}function d(y,g,x,w,b,z,M,S=0,A=0,k=0,P=0){const T=t&&S?new r0(w,b,z,1,S):new ye(w,b,z);k&&T.rotateX(k),P&&T.rotateZ(P),f(T,y,g,x,M,A)}const h=e==="bus",u=e==="tram",p=e==="ferry",m=a/r;if(e==="train")Jm({box:d,part:f,near:t,open:n});else if(p)c6({part:f,box:d,near:t});else for(let y=0;y<r;y++){const g=(y-(r-1)/2)*m,x=m-(r===1?0:.46),w=i/2,b=(S,A,k,P,T,C=0,I=0)=>d(0,S,g,A,k,P,T,C,I);if(y&&d(0,1.71,g-m/2,i-.22,2.58,.65,"#303742",.12),!t){b(.3,i-.34,.23,x-.57,Ee);for(const S of[-1,1]){const A=new ue(.39,.39,i+.015,8).rotateZ(Math.PI/2);f(A,0,.39,g+S*(h?3.86:x*.3),"#1c2026")}b(.65,i,.84,x,s),b(1.165,i,.19,x,l),b(2.07,i,1.62,x,Qs,0,1),b(3.045,i,.33,x,l);for(const S of[-1,1])d(0,3.32,g+S*x*.21,1.53,.32,2.4,"#8997a7");continue}n?b(.418,i-.12,.296,x-.13,Ee):b(.59,i-.24,.64,x-.3,Ee,.18);const z=Math.round(x/1.49),M=(x-.46)/z;if(n){for(const[S,A,k,P,T,C]of[[.749,i,.89,x,s,.105],[1.268,i+.026,.251,x+.031,Ee,.065]]){const I=new r0(A,k,P,1,C),_=I.attributes.normal,D=[];for(let F=0;F<_.count;F+=3)(!(Math.abs(_.getY(F)+_.getY(F+1)+_.getY(F+2))>2.9999)||S<1&&_.getY(F)<0)&&D.push(F,F+1,F+2);I.setIndex(D),f(I,0,S,g,T),I.dispose()}b(2.825,i+.026,.301,x+.031,Ee,.068),b(3.017,i,.206,x,s,.07),a6({part:f,box:d,w:i,d:x,z:g,j:y,bus:h,panes:z,step:M})}else b(1.69,i,2.85,x,s,.23),b(2.07,i+.026,1.84,x+.035,Ee,.21),b(2.11,i+.048,1.26,x-.44,Qs,.11,t?5:1);if(b(3.05,i-.018,.25,x-.04,l,.12),n)for(const S of[-1,1])d(S*(w-.01),1.1,g,.066,.14,x-.12,l);else b(1.1,i+.046,.14,x-.12,l,.04);b(.38,i+.04,.105,x-.16,si),b(3.17,i-.2,.096,x-.41,"#acb6be",.04);for(const S of[-1,1])d(S*(w-.19),3.236,g,.065,.044,x-.72,si),h&&f(new ze(x-.38,.72).rotateY(S*Math.PI/2),S*(w+.016),.68,g,s,3);if(!h)if(n)for(const S of[-1,1])d(S*(w-.01),.78,g,.055,.035,x-.12,l);else b(.78,i+.035,.035,x-.12,l);if(h||u)p6({box:d,part:f,mode:e,w:i,d:x,z:g,j:y});else{for(let S=-x/2+2;S<x/2-1;S+=5.5){d(0,3.24,g+S,1.78,.07,2.64,"#566575",.03),d(0,3.35,g+S,1.67,.37,2.52,"#b3c2d0",.13),d(0,3.544,g+S,1.34,.04,1.9,"#354759");for(let A=-.8;A<.87;A+=.17)d(0,3.58,g+S+A,1.3,.04,.05,si)}if(e!=="metro"&&y===1){for(const S of[-1,1])d(0,S===1?3.96:4.71,g,.09,.09,2.25,Ee,0,0,S*.34);d(0,5.08,g-1.05,1.64,.1,.09,si)}}for(let S of[-1,1]){const A=S*(w+.04);for(let k=0;k<z;k++){const P=g-x/2+.23+(k+.5)*M,T=Cd(h,y,k,S);if(n){const C=u?l:Ee,I=(_,D,F,E,B)=>{const O=new ze(D,E-F).rotateY(S*Math.PI/2);f(O,B,(F+E)*.5,_,Qs,13)};if(T){d(A,.844,P,.1,1.05,M-.04,Ee);const _=A+S*.075;for(const F of[-1,1]){const E=P+F*M*.243,B=M*.474;I(E,B-.058,.555,2.526,_);for(const O of[-1,1])d(_,1.515,E+O*(B/2-.031),.055,2.258,.071,C);d(_,2.587,E,.061,.142,B,C),d(_,.465,E,.061,.188,B,C),d(_+S*.033,1.164,E,.022,.046,B,l),d(_,.377,E,.053,.059,B,"#ffb128",2)}d(_,1.52,P,.05,2.36,.053,Ee),d(_,2.663,P,.091,.092,M,Ee);for(const F of[-1,1])d(A,1.526,P+F*(M/2-.016),.135,2.424,.076,Ee);const D=new ue(.062,.062,.025,12).rotateZ(Math.PI/2);f(D,_+S*.049,1.295,P+M*.5-.056,"#62e492",2)}else I(P,M,1.36,2.701,A),k===1&&y===0&&S<0&&(d(A+.047,2.426,P,.085,.38,.882,Ee),f(new ze(.831,.342).rotateY(-Math.PI/2),A-.003,2.426,P,Ee,18)),d(A,2.04,P-M/2,.055,1.51,.086,Ee),d(A,1.372,P,.064,.061,M,Ee),d(A,2.677,P,.063,.071,M,Ee);continue}if(T){d(A,1.52,P,.09,2.4,M-.04,Ee);for(let C of[-1,1])d(A+S*.052,1.6,P+C*M*.238,.028,2.02,M*.41,Qs,0,1),d(A+S*.07,1.16,P+C*M*.238,.035,.068,M*.43,l),d(A+S*.07,.374,P+C*M*.238,.035,.07,M*.43,"#ffb32c",0,2)}else d(A,2.07,P-M/2,.055,1.69,.105,Ee),d(A,2.64,P,.04,.055,M-.08,k%4?"#fce5b5":"#eaf6ff",0,2),d(A,1.98,P+.24,.055,.86,.036,"#c7a86c")}if(n&&u){d(A,3.073,g,.053,.195,x-.27,"#455058");for(let k=0;k<4;k++)d(A+S*.031,3.016+.039*k,g,.015,.018,x-.31,Ee);if(d(A,2.869,g,.05,.192,x-.12,l),y)for(let k=0;k<8;k++)d(S*(w-.072),1.68,g-m/2+(k-3.5)*.051,.109,2.63,.036,"#93979b")}for(const k of[-1,1]){const P=g+k*(x*.5-(h?2.54:1.75)),T=(C,I,_,D)=>f(new ue(C,C,I,24).rotateZ(Math.PI/2),S*(w+_),.512,P,D);if(u){d(A,.602,P,.075,.53,1.96,s,.036),d(A+S*.042,.395,P,.028,.067,1.95,Ee),T(.346,.078,-.15,Ee);continue}if(n&&h){n6(f,S,w,P,k<0);continue}T(.533,.11,.01,"#09101a"),T(.51,.19,.012,"#171a22"),T(.31,.22,.015,si),T(.22,.235,.018,"#445166"),T(.12,.25,.02,m6),d(A,.62,P-k*.89,.06,.085,.18,"#ffad38",0,2)}}}if(!p&&e!=="train")for(const y of[-1,1]){const g=y*a*.5;if(!t){for(const x of[-1,1])d(x*i*.36,.82,g+y*.046,.42,.18,.1,y<0?"#d8fbff":"#ff2528",0,2);continue}if(y>0&&(u||h)){f(t6(i,u),0,0,g,s,u?6:7);continue}(u||h)&&o6({bus:h,w:i,end:g,open:n,paint:s,accent:l,box:d,part:f})}const v=_o(c);for(const y of c)y.dispose();return v}const Ir=[];function ca(e,t,o){const n={value:null};return Ir.push(C0(()=>{n.value=Td(e,t,o)})),n}function Td(e,t,o){const n=document.createElement("canvas");n.width=e,n.height=t;const a=n.getContext("2d");o(a);const i=new to(n);return i.wrapS=To,i.anisotropy=4,i}function es(e,t,...o){const n=e.createLinearGradient(0,0,0,t);o.forEach((a,i)=>n.addColorStop(i/(o.length-1),a)),e.fillStyle=n}const g6=ca(1024,256,e=>{es(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),es(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let n=0;n<2;n++){const a=o+39+n*73;[1,4,8].includes(t*2+n)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(a+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(a+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(a,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(a+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(a+12,161,34,6)}}}),Id={value:Td(1024,256,e=>{es(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,n=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,n,64,178-n),e.fillStyle="#3c4657",e.fillRect(o,n,64,7);for(let a=n+13;a<145;a+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+a)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,a,9,12)}})},x6=ca(2048,128,e=>{es(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),y6=ca(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),w6=ca(768,896,e=>Pd(e,"bus")),b6=ca(768,896,e=>Pd(e,"tram")),M6=ca(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<oc.length;t++)e.fillText(oc[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),_d=`
 attribute vec4 offsets,grades;
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/${(eo/4).toFixed(3)};
   vec2 ends=z<0.?values.yx:values.zw;
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/${(eo/4).toFixed(3)};
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`,Tt=new G({uniforms:{daylight:j,...Wa,...pe,...Vc,...wn,waveTime:Ge,stern:ca(768,128,e=>{es(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:ca(768,922,Qm),busBack:w6,tramBack:b6,digits:M6,interior:g6,skyline:Id,panel:x6,condenser:y6},vertexShader:`
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 attribute vec2 hinges;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 ${_d}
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
 float wheelbase=${(eo/4).toFixed(3)};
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
 ${Om}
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
 ${Hl}
 #endif
 #endif
 #if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
 #define ROAD_FRONT
 uniform sampler2D frontDisplay;
 #ifdef CABIN
 uniform sampler2D nearbyDisplay;
 varying vec3 restHead;
 flat varying vec2 identity;
 ${Hl}
 ${$m}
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
 ${ge}
 ${us}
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
 }`});function z6(e){const t=document.createElement("canvas");t.width=512,t.height=96,Ld(t.getContext("2d"),e);const o=new to(t);return o.colorSpace=Y2,o.anisotropy=4,o}function Ld(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function k6(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new to(e);o.colorSpace=Y2;const n=Array.from({length:16},()=>({last:-1}));let a=0;return{texture:o,begin(){a++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=n.findIndex(l=>l.key===r);if(s<0){let l=a;if(n.forEach((c,f)=>{c.last<l&&(l=c.last,s=f)}),s<0)return-1;n[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),Ld(t,i),o.needsUpdate=!0}return n[s].last=a,s}}}function Fd(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function Rd(e){for(const t of["offsets","grades"])e.setAttribute(t,new ft(new Float32Array(4096),4))}function S6(e){const t=new ze(1,1,1,6).rotateX(-Math.PI/2);Rd(t);const o=new G({uniforms:{daylight:j},transparent:!0,depthWrite:!1,vertexShader:`
  ${_d}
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
  }`}),n=new Se(t,o,1024);return Fd(e,n),n}function A6(e,t,o,n,a,i=()=>1){const r=S6(e),s=new Ln,l=Tt.clone();l.uniforms=Tt.uniforms,l.defines={PREVIEW:1};const c=Tt.clone();c.uniforms=Tt.uniforms,c.defines={ARTICULATED:1,ROUTE_SIGN:1};const f=Tt.clone();f.uniforms=Tt.uniforms,f.defines={ROUTE_SIGN:1};const d=Tt.clone();d.uniforms={...Tt.uniforms,trainDisplay:{value:null}},d.defines={EMU:1,ROUTE_SIGN:1};const h=Tt.clone();h.uniforms={...Tt.uniforms,...tc,...Tn},h.defines={DECK:1};const u=new Map,p=new Ln,m=Vm(),v=k6();Tt.uniforms.nearbyDisplay={value:v.texture};const y=new Map,g=new Map,x=new Set,w=new Map,b=new Map;let z=!0;const M=globalThis.__hslShell??new Worker(new URL("/hsl-3d/assets/cabin.worker-BpCmNs4-.js",import.meta.url),{type:"module"});globalThis.__hslShell=null;const S=(q,oe,Z)=>q+oe+Z;function A({mode:q,parts:oe}){u.has(S(q,!1,!1))||b.set(q,Yn(oe[0]))}for(const q of M.opening??[])A(q);M.opening=null;let k=!1,P;M.onmessage=({data:q})=>{if(Array.isArray(q)){M.terminate(),P(q),P=void 0;return}const{mode:oe,parts:Z,opening:Re}=q;if(Re)return A({mode:oe,parts:Z});if(oe==="cars"){a(Z.map(Yn));return}if(oe==="pedestrians"){n(...Z.map(Yn)),performance.mark("hsl-crowd");return}w.set(oe,Yn(Z[0])),w.size===4&&(z=!1)},M.onerror=M.onmessageerror=()=>{M.terminate(),k=!0,P==null||P(null),P=void 0,z=!1},M.postMessage("shells");const T=new Set;function C(q=!1){if(T.has(q))return;T.add(q);const oe=q?["train"]:["bus","tram"];let Z=oe.length;const Re=new Worker(new URL("/hsl-3d/assets/cabin.worker-BpCmNs4-.js",import.meta.url),{type:"module"});Re.onmessage=({data:{mode:xt,parts:de,layout:oo}})=>{const Ce=de.map(Yn);oo&&(Ce[0].userData.layout=oo),y.set(xt,Ce),--Z===0&&Re.terminate();const Be=I(xt,!0,!0);Be.userData.linking=!0,Be.visible=Be.glazing.visible=!1;const qe=t.getRenderTarget(),Xe=R0(t,i());try{Xe&&t.setRenderTarget(Xe),Promise.all([Be,Be.glazing].map(Do=>t.compileAsync(Do,D,e))).then(()=>{Be.userData.linking=!1,x.add(xt)}).catch(()=>console.warn("Cabin detail unavailable"))}finally{Xe&&(t.setRenderTarget(qe),Xe.dispose())}},Re.postMessage(oe),Re.onerror=()=>{Re.terminate(),console.warn("Cabin detail unavailable")}}function I(q,oe,Z=!1){if(Ir.length){for(const xt of Ir)xt();Ir.length=0}const Re=S(q,oe,Z);if(!u.has(Re)){q==="ferry"&&oe&&Gm();const xt=Z?y.get(q):null,de=new Se(xt?xt[0]:(oe?w:b).get(q)||l5(v6(q,oe)),q==="train"?d:q==="tram"?c:q==="bus"?f:q==="ferry"&&oe?h:Tt,1024);if(q==="tram"&&de.geometry.setAttribute("hinges",new ft(new Float32Array(2048),2)),q==="ferry"&&de.layers.enable(2),q==="train"&&Rd(de.geometry),(q==="tram"||q==="bus"||q==="train")&&de.geometry.setAttribute("lineCode",new ft(new Uint8Array(4096),4)),Z&&q!=="train"&&(de.geometry.setAttribute("motion",new ft(new Float32Array(4096),4).setUsage(Je)),de.geometry.setAttribute("fleetCode",new ft(new Uint8Array(4096),4))),Z){const oo=qe=>{const{vertexShader:Xe,fragmentShader:Do,uniforms:yt,defines:B0}=de.material;return new G({vertexShader:Xe,fragmentShader:Do,uniforms:yt,defines:{...B0,[qe]:1}})},Ce=oo("GLAZING");Ce.transparent=!0,Ce.depthWrite=!1,Ce.side=Oe,Ce.forceSinglePass=!0;const Be=new Se(xt[1],Ce,1);Be.instanceMatrix=de.instanceMatrix;for(const qe of["lineCode","hinges","offsets","grades"]){const Xe=de.geometry.attributes[qe];Xe&&Be.geometry.setAttribute(qe,Xe)}if(Be.frustumCulled=!1,Be.renderOrder=3,Be.count=0,e.add(Be),de.glazing=Be,q==="train"){de.material=oo("CARRIAGE");const qe=Fm(de.geometry.userData.layout);de.material.uniforms={...de.material.uniforms,...qe.uniforms,...m.uniforms},de.loadLight=qe.load}else{de.material=oo("CABIN");const qe=Wm(q);de.material.uniforms={...de.material.uniforms,...qe.uniforms,...m.uniforms},de.loadLight=qe.load}}Fd(e,de),u.set(Re,de)}return u.get(Re)}const _=new X2,D=new Pc(-1,1,1,-1,.1,200);_.background=new Ie("#0d192b"),t.outputColorSpace===bu&&_.background.convertLinearToSRGB();let F,E,B;function O(q,oe){const Z=String(oe)+j.value+(q==null?void 0:q.id)+" "+(q==null?void 0:q.line)+" "+(q==null?void 0:q.to);if(Z===F||(F=Z,E&&(B&&(B.material.map=null),E.dispose(),d.uniforms.trainDisplay.value=null,Tt.uniforms.frontDisplay.value=null,E=null),_.clear(),!q)||(q.mode!=="ferry"&&(E=z6(q),q.mode==="train"?(B||(B=new fe(new ze(1.39,.269),N3({map:E})),B.position.set(0,3.535,-eo/2+1.44),B.rotation.set(.59,Math.PI,0)),B.material.map=E,_.add(B),d.uniforms.trainDisplay.value=E):Tt.uniforms.frontDisplay.value=E),oe))return;_.add(new fe(I(q.mode,!0).geometry,l));const[Re,xt,de]=ba[q.mode],oo=Re<=34?0:-Re/2+10,Ce=q.mode==="ferry"?4:1.75;D.position.set(-29,Ce+9,oo-22),D.lookAt(0,Ce,oo);const Be=(Re<=34?Re:21)*.87+xt*.76+1,qe=Math.min(660,t.domElement.width),Xe=Math.floor(qe*.43),Do=t.getPixelRatio();D.left=-Be/2,D.right=Be/2,D.top=Be*.215,D.bottom=-D.top,D.updateProjectionMatrix(),t.setViewport(0,0,qe/Do,Xe/Do),mp(t,_,D,qe,Xe),o.width=qe,o.height=Xe,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-Xe,qe,Xe,0,0,qe,Xe);const yt=t.getSize(new Ht);t.setViewport(0,0,yt.x,yt.y)}const se=[0,0,0,0],te=[0,0,0,0],ot=[-2,-1,1,2];function Pe(q,oe){q.geometry.attributes.offsets.setXYZW(q.count,...oe),q.geometry.attributes.grades.setXYZW(q.count,...te)}if(Ve()&&t.extensions.has("KHR_parallel_shader_compile"))for(const q of["bus","tram","train"])C0(()=>{const oe=I(q,!1);t.properties.has(oe.material)||t.compileAsync(oe,D,e).then(()=>{var Z;t.properties.has(oe.material)&&((Z=t.properties.get(oe.material).currentProgram)==null||Z.getUniforms())}).catch(()=>{})});const K=new WeakMap,be=new tt,me=new Fo,He=new ke,Ct=(q,oe,Z,Re,xt,de,oo=!1,Ce,Be=!1,qe=!1)=>{var g1,x1,y1;Ce&&me.setFromProjectionMatrix(He.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse)),de<105&&H3(),(de<500||Z||(Ce==null?void 0:Ce.position.y)<130)&&C(),(Z==null?void 0:Z.mode)==="train"&&C(!0);const Xe=(Z==null?void 0:Z.mode)==="metro";if(o.hidden=Xe,O(Xe?void 0:Z,qe),Be)return;v.begin();const Do=qm(q,Z,Re,xt,de,oo),yt=Ce==null?void 0:Ce.position,B0=Ce?Math.tan(Ce.fov*Math.PI/360)/Math.tan(Math.PI/8):1,v1=c5(q,oe,Z,Re,xt,de,yt);r.count=0;let ys=0;Tn.shipCenter.value.set(0,-100,0);for(const U of u.values())U.count=0;for(const[U,wt]of g)Ge.value-wt.last>15&&g.delete(U);for(const U of q){if(U.mode==="metro"||oe&&U.mode!==oe||de>5800)continue;const wt=ba[U.mode][0],Ga=U.x-((yt==null?void 0:yt.x)??Re),Ft=U.z-((yt==null?void 0:yt.z)??xt),w1=Ga*Ga+Ft*Ft,b1=Math.max(U.mode==="ferry"?8e3:3600,de*2.7);if(w1>b1*b1&&U!==Z)continue;const ws=Y(U.x,U.z),Oa=Math.sqrt(w1+(((yt==null?void 0:yt.y)??ws+de)-ws-2)**2),M1=U.mode==="train"&&Do.includes(U);if(Ce&&!M1&&U!==Z&&U.mode!=="ferry"&&!v1.includes(U)&&Oa>85&&(be.center.set(U.x,ws+2,U.z),be.radius=wt*.5+21,!me.intersectsSphere(be)))continue;U.mode==="train"&&Oa<145&&!Z&&C(!0);const eu=Math.max(0,Oa-wt*.25)*B0,tu=x.has(U.mode)&&(U.mode==="bus"||U.mode==="tram"),N0=M1&&x.has("train")?2:g4(eu,K.get(U),tu,U===Z);K.set(U,N0);const bs=N0===2,ou=!z||w.has(U.mode)||U===Z,De=I(U.mode,bs||ou&&N0>0,bs);bs&&((g1=De.loadLight)==null||g1.call(De));const ua=-U.angle*Math.PI/180;let pa=ws,Ms=0,zs=0;const ks=U.railOffsets??se;if(U.mode==="train"){const dt=Math.sin(ua),Ss=Math.cos(ua);for(let Eo=0;Eo<4;Eo++){const go=ot[Eo]*eo/4;te[Eo]=Y(U.x+go*dt+ks[Eo]*Ss,U.z+go*Ss-ks[Eo]*dt)-pa}}else U.mode==="ferry"?{level:pa,slope:Ms,bank:zs}=C3(U,Ge.value):Oa<1050&&({slope:Ms,bank:zs,level:pa}=T3(U,ua,ba[U.mode][0],Y,pa));if(p.rotation.set(Ms,ua,zs,"YXZ"),p.position.set(U.x,pa+.025,U.z),p.updateMatrix(),De.material===h&&j.value&&(U===Z||!Z&&Oa<125&&Tn.shipCenter.value.y===-100)&&Zm(t,De.geometry,p),v1.includes(U)?f5(U,ua,pa,Ms,zs,ba[U.mode][0]):Oa<850&&U.mode!=="ferry"&&r.count<1024&&(s.position.set(U.x,pa+.12,U.z),s.rotation.copy(p.rotation),s.scale.set(12,1,24+ba[U.mode][0]),s.updateMatrix(),U.mode==="train"&&(Pe(r,ks),ys=r.count+1),r.setMatrixAt(r.count++,s.matrix)),De.count<1024){if(bs&&U.mode!=="train"){let dt=g.get(U.id);if(!dt){let go=0;for(const au of U.id)go=Math.imul(go^au.charCodeAt(0),16777619);go=Math.imul(go^go>>>16,2246822507);const z1=U.id.split("-").at(-1);dt={number:/^[0-9]{1,4}$/.test(z1)?z1:"",seed:(go>>>0)/4294967296,angle:0},g.set(U.id,dt)}Kf(De.geometry.attributes.fleetCode,De.count,dt.number),dt.last=Ge.value;const Ss=U.mode==="bus"?Xm(dt,ua,Ge.value,Math.hypot(U.x-dt.x,U.z-dt.z)):0,Eo=Hm(dt,U.x,U.z,ua);De.geometry.attributes.motion.setXYZW(De.count,Eo,dt.seed,U===Z?-1:v.index(U),Ss)}if(U.mode==="tram"&&De.geometry.attributes.hinges.setXY(De.count,((x1=U.hinges)==null?void 0:x1[0])||0,((y1=U.hinges)==null?void 0:y1[1])||0),U.mode==="train"&&Pe(De,ks),De.geometry.attributes.lineCode&&Kf(De.geometry.attributes.lineCode,De.count,U.line),U===Z&&De.geometry.attributes.lineCode){const dt=De.geometry.attributes.lineCode;dt.setX(De.count,dt.getX(De.count)+128)}De.setMatrixAt(De.count++,p.matrix)}}r.visible=r.count>0||!r.userData.resident,ys&&(ut(r.geometry.attributes.offsets,ys),ut(r.geometry.attributes.grades,ys)),r.count&&ut(r.instanceMatrix,r.count);for(const U of u.values()){const{count:wt,glazing:Ga}=U;if(U.visible=wt>0||!U.userData.resident&&!U.userData.linking,Ga&&(Ga.visible=U.visible,Ga.count=wt),!wt)continue;const Ft=U.geometry.attributes;Ft.motion&&(ut(Ft.motion,wt),ut(Ft.fleetCode,wt)),Ft.lineCode&&ut(Ft.lineCode,wt),Ft.offsets&&(ut(Ft.offsets,wt),ut(Ft.grades,wt)),Ft.hinges&&ut(Ft.hinges,wt),ut(U.instanceMatrix,wt)}};return Ct.prepareOpening=()=>{for(const q of["bus","tram","train"])I(q,!1)},Ct.openingLandmarks=q=>k?null:new Promise(oe=>{P=oe,M.postMessage({landmarks:q})}),Ct.warmCabins=()=>{C(),C(!0)},Ct.instruments=m.update,Ct.ready=q=>x.has(q),Ct}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P6={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dd=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o!=null&&o.length&&o.forEach(a=>{const i=Dd(a);n.appendChild(i)}),n},ms=(e,t={})=>{const n={...P6,...t};return Dd(["svg",n,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C6=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T6=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I6=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _6=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L6=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F6=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R6=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D6=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E6=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U6=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j6=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q6=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V6=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B6=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N6=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W6=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $6=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G6=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O6=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],_r=new Map,H6=[["#596175","#947758","#404758","#ffe6b2"],["#939ca0","#555e62","#687173","#c5ced4"]].map(e=>e.map(t=>new Ie(t))),X6=[[0,3.56,.118,7.12,.118,0],[.92,7.12,.78,.135,.36,1],[0,.37,.21,.74,.21,2],[.33,7.09,.66,.086,.086,0],[.92,7.025,.67,.066,.296,3]],Y6=new G({uniforms:{daylight:j},vertexShader:`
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
    void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`});function Ed(e){const t=new ye,{position:o,normal:n}=t.attributes,a=[],i=[],r=[[],[]];for(let f=0;f<e;f++){const[d,h,u,p,m,v]=X6[f];for(const y of t.index.array)i.push(y+f*o.count);for(let y=0;y<o.count;y++){a.push(d+o.getX(y)*u,h+o.getY(y)*p,o.getZ(y)*m);const g=Math.fround(.48+.42*n.getY(y)+.19*n.getX(y));for(let x=0;x<2;x++){const w=H6[x][v];r[x].push(g*Math.fround(w.r),g*Math.fround(w.g),g*Math.fround(w.b))}}}const s=new k0;s.setIndex(i),s.setAttribute("position",new $(a,3)),s.setAttribute("nightTint",new $(r[0],3)),s.setAttribute("dayTint",new $(r[1],3));const l=new Fn(new Float32Array(6e3*5),5);l.setUsage(Je),s.setAttribute("anchor",new $e(l,3,0)),s.setAttribute("yaw",new $e(l,2,3)),s.instanceCount=0;const c=new fe(s,Y6);return c.frustumCulled=!1,c.visible=!1,{mesh:c,transforms:l}}const Fi=Ed(5),Ri=Ed(2),$n=new J,l0=new Mu($n,new G({uniforms:{scale:{value:1}},vertexShader:`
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
 }`,transparent:!0,blending:Ic,depthWrite:!1}));l0.frustumCulled=!1;const c0=new ie(new Float32Array(18e3),3);$n.setAttribute("position",c0);$n.setDrawRange(0,0);let t2=!1;function Z6(e){if(!t2){t2=!0;for(const{mesh:t}of[Fi,Ri])t.visible=!0,e(t)}}function K6(e){e.add(Fi.mesh,l0,Ri.mesh)}function Ud(e,t,o,n){const a=_r.get(e),i=Math.max(0,Math.abs(qa-((a==null?void 0:a.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(ts-((a==null?void 0:a.z)??(o+.5)*1216))-608);if(i*i+r*r<=(ac+100)**2&&(qa=1/0),!n){_r.delete(e);return}_r.set(e,{batch:n,x:(t+.5)*1216,z:(o+.5)*1216})}let qa=1/0,ts=1/0,ac=0,o2=!1,os=!1;function nc(e){if(e&&(Math.abs(e.x-qa)>384||Math.abs(e.z-ts)>384)){Wa.lampCorner.value.set(1e6,1e6),os=!0;return}d5(qa,ts,c0.array,$n.drawRange.count),os=!1}let a2=!1;function Q6(e){a2||!os||j.value||!Number.isFinite(qa)||!$n.drawRange.count||e.timeRemaining()<6||(nc(),a2=!0)}function J6(e,t,o,n,a,i){const r=!j.value;l0.visible=r,l0.material.uniforms.scale.value=a*11;const s=n<.78?470:o<820?870:1480;if(Math.hypot(e-qa,t-ts)<85&&s===ac&&o2===j.value){os&&nc(i);return}o2=j.value,qa=e,ts=t,ac=s;let l=0;Fi.mesh.geometry.instanceCount=Ri.mesh.geometry.instanceCount=0;for(const c of _r.values()){if(Math.abs(c.x-e)>s+624||Math.abs(c.z-t)>s+624)continue;const f=c.batch,d=c.x-608,h=c.z-608;for(let u=0;u<f.length;u+=3){const p=d+f[u],m=h+f[u+1],v=f[u+2]/100,y=(p-e)**2+(m-t)**2;if(y>s*s||l>=6e3||(l++,!r&&y>660**2))continue;const g=Y(p,m),x=Math.cos(v),w=Math.sin(v);if(r&&c0.setXYZ(l-1,p+x*.92,g+6.99,m-w*.92),y>660**2)continue;const b=y<375**2?Fi:Ri,z=b.mesh.geometry.instanceCount++*5,M=b.transforms.array;M[z]=p,M[z+1]=g,M[z+2]=m,M[z+3]=x,M[z+4]=w}}$n.setDrawRange(0,r?l:0),os=!1,r&&(nc(i),jd(c0,l)),n2(Fi),n2(Ri)}function n2({mesh:e,transforms:t}){const o=e.geometry.instanceCount;e.visible=o>0,jd(t,o,5)}function jd(e,t,o=e.itemSize){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*o),e.needsUpdate=!0)}function ev(){let e,t,o,n;const a=new Promise(l=>{e=l}),i=new Promise(l=>{t=l});function r(){e&&(clearTimeout(o),o=setTimeout(s,3e3))}function s(){e&&(clearTimeout(o),t(),e(),e=null)}return{ready:a,imagery:i,release:s,progress:r,downloaded:t,get pending(){return!!e},begin(l){l?r():s()},allow(l){return e?(n===void 0&&(n=l),n===l):!0},focus(l){n!==void 0&&l!==n&&s()}}}function a1(e,t,o=!1){const n=t+1,a=n*n,i=new Float32Array(a*3),r=new Float32Array(a*2),s=new Uint16Array(t*t*6),l=e/t;let c=0;for(let d=0;d<=t;d++)for(let h=0;h<=t;h++){const u=d*n+h;i[3*u]=h*l,i[3*u+2]=d*l,r[2*u]=h/t,r[2*u+1]=1-d/t,!(o||d===t||h===t)&&(s[c++]=u,s[c++]=u+n,s[c++]=u+1,s[c++]=u+n,s[c++]=u+n+1,s[c++]=u+1)}const f=new J;return f.setAttribute("position",new ie(i,3)),f.setAttribute("uv",new ie(r,2)),f.setIndex(new ie(s,1)),f}const tv={"1165-592":[-2,-3],"1166-592":[1,-3]},qd=8;function ov(e){const t=a1(e,qd),o=t.attributes.position;for(let n=0;n<o.count;n++)o.setY(n,-2);return t}function av(e){const t=Math.abs(e)*128,o=1024-t,n=t+o/8,a=e>0?t:o,i=e>0?t:o/8;return{size:n,split:a,edge:i}}function i2(e,t){const o=new Float64Array(t+1);for(let n=0;n<=t;n++){const a=n/t;if(!e)o[n]=a;else{const{split:i,edge:r,size:s}=e,l=a*1024;o[n]=(l<=i?l*r/i:r+(l-i)*(s-r)/(1024-i))/s}}return o}function s2(e,t,o){var l;const n=(l=tv[o])==null?void 0:l.map(av),a=i2(n==null?void 0:n[0],t),i=i2(n==null?void 0:n[1],t),r=e.attributes.uv;let s=0;for(let c=0;c<=t;c++)for(let f=0;f<=t;f++)r.array[s++]=a[f],r.array[s++]=1-i[c];r.needsUpdate=!0}function nv(){}function r2(e,t,o,n=null){if(!(o!=null&&o.isMesh)||o.children.length||!o.visible||!o.layers.test(t.layers)||e.getRenderTarget()!==n)return;const{geometry:a,frustumCulled:i,onBeforeRender:r,onAfterRender:s}=o,{start:l,count:c}=a.drawRange,f=e.autoClear;try{e.autoClear=!1,o.frustumCulled=!1,o.onBeforeRender=o.onAfterRender=nv,a.setDrawRange(0,0),e.render(o,t)}finally{a.setDrawRange(l,c),o.onBeforeRender=r,o.onAfterRender=s,o.frustumCulled=i,e.autoClear=f}}function iv(e,t,o,n){const a=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&n&&(n[r/8]=i);const l=r*a+s;let c=!0;for(let f=0;c&&f<=8;f++)for(let d=0;d<=8;d++)if(t[l+f*a+d]!==t[l]){c=!1;break}if(c){const f=l+4*a+4;let d=l;for(const h of[a,1,-a,-1])for(let u=0;u<8;u++)e[i++]=f,e[i++]=d,d+=h,e[i++]=d}else for(let f=0;f<8;f++)for(let d=0;d<8;d++){const h=l+f*a+d;e[i++]=h,e[i++]=h+a,e[i++]=h+1,e[i++]=h+a,e[i++]=h+a+1,e[i++]=h+1}}return i}const l2=new ke,hl=new Fo;function sv(e,t,o,n){l2.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),hl.setFromProjectionMatrix(l2.multiply(this.matrixWorld));const{rows:a,offsets:i}=n.userData;let r=0,s=a.length;for(;r<s&&!hl.intersectsBox(a[r]);)r++;for(;s>r&&!hl.intersectsBox(a[s-1]);)s--;n.setDrawRange(i[r],i[s]-i[r])}function rv(e,t,o,n){return Vd(e,t,o,n,8,!0)}function lv(e,t,o,n){return Vd(e,t,o,n,4,!1)}function Vd(e,t,o,n,a,i){const r=o/a,s=[],l=new Uint32Array(r+1),c=i?iv(e.index.array,t,o,l):e.index.count;for(let f=0;f<r;f++){const d=new so;i||(l[f]=f*a*o*6);const h=f*a*(o+1);let u=1/0,p=-1/0;for(let m=h;m<h+(a+1)*(o+1);m++)u=Math.min(u,t[m]),p=Math.max(p,t[m]);d.min.set(0,u,n*f/r),d.max.set(n,p,n*(f+1)/r),s.push(d.expandByScalar(.1))}return l[r]=c,e.userData={rows:s,offsets:l},e.setDrawRange(0,c),sv}function*cv(e){const t=new Int16Array(e);let o=0;for(const[n,a]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let u=o;u<r;){const p=t[u],m=t[u+1];if(p<3||m<3)throw Error("Invalid skyline geometry");s+=p*2,l+=m+p*6,u+=4+2*p+t[u+2]+m}const c=new Float32Array(s*3),f=s>65535?new Uint32Array(l):new Uint16Array(l);let d=0,h=0;for(;o<r;){const u=t[o++],p=t[o++],m=t[o++],v=t[o++]*.25,y=d/3,g=o+2*u;let x=0,w=0;for(let b=0;b<u;b++){const z=d/3,M=t[o++]*.25,S=t[o++]*.25;c[d++]=M,c[d++]=v,c[d++]=S,c[d++]=M,c[d++]=-3,c[d++]=S;const A=b+1===(x<m?t[g+x]:u),k=A?y+w*2:z+2;f[h++]=z+1,f[h++]=z,f[h++]=k,f[h++]=k,f[h++]=k+1,f[h++]=z+1,A&&(w=b+1,x++)}o+=m;for(let b=0;b<p;b+=3)f[h++]=y+t[o]*2,f[h++]=y+t[o+2]*2,f[h++]=y+t[o+1]*2,o+=3}yield{x:n,z:a,positions:c,indices:f}}}const fv=new G({uniforms:{daylight:j},vertexShader:`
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
    ${xe}
    void main(){
      if(altitude<.06)discard;
      vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
      vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
      gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
    }`});function dv(e,t,o){if(!o.some(a=>a>.06))return;const n=new fe(t.geometry,fv);return n.onBeforeRender=t.onBeforeRender,n.position.copy(t.position),n.layers.set(2),e.add(n),n}const hv=new ze(2,2),uv=new G({uniforms:{daylight:j},vertexShader:`
    uniform bool daylight;
    varying vec2 crown;
    varying vec3 leaf;
    ${xe}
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
    }`});function pv(e,t){const o=new Se(hv,uv,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new tt(new R(0,40,0),880),e.add(o),o}const mv=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],f0=304,vv=new Set(mv),Ma=Array.from({length:4},()=>({source:{value:null},area:new Pt(1e6,1e6,0,0)})),gv=Object.fromEntries(Ma.map((e,t)=>["roofPage"+t,e.source])),xv={...gv,roofClock:Ge,roofArea:{value:Ma.map(e=>e.area)}},yv=`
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
}`,ri=new R;function wv(e,t,o,n){const a=e.position;if(t>740||a.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(ri.set(s/6.2,r/4.15,0).unproject(e).sub(a).normalize(),ri.y>=-.025)continue;const l=(Math.min(a.y*.62,23)-a.y)/ri.y;if(l>625)continue;const c=Math.floor((a.x+ri.x*l)/f0)+"_"+Math.floor((a.z+ri.z*l)/f0);vv.has(c)&&i.set(c,(i.get(c)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(n.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function Bd(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const Nd=new Map;async function bv(e,t,o){const n=e.controller=new AbortController;e.key=t;let a;try{const i=await we("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([n.signal,AbortSignal.timeout(14e3)])});if(!i.ok)throw Error(i.status);if(a=await Ro(await i.blob(),{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),await et(),n.signal.aborted)return;const r=new Bt(a);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*f0,l*f0,performance.now()*.001,0),e.source.value=r,e.controller=null,a=null}catch(i){n.signal.aborted||(Nd.set(t,performance.now()+3e4),Bd(e),console.warn("Roof survey unavailable",t,i))}finally{a==null||a.close()}}function Mv(e,t){const o=Ve();if(t>740&&L0())return;const n=wv(e,t,o,new Set(Ma.map(s=>s.key))),a=performance.now();for(const s of Ma)s.key&&(n.includes(s.key)?s.area.w=0:s.controller||!n.length||s.area.w&&s.area.w+.26<a*.001?Bd(s):s.area.w||(s.area.w=a*.001));if(Ma.some(s=>s.controller))return;const i=Ma.find(s=>!s.key),r=n.find(s=>!Ma.some(l=>l.key===s)&&!(Nd.get(s)>a));if(i&&r)return bv(i,r,o)}function zv(e,t,o,n,a){function i(d,h,u,p,m,v,y){const g=d-p/2,x=d+p/2,w=h-m/2,b=h+m/2,z=u-v/2,M=u+v/2;for(const S of[g,x])t([S,w,z],[S,w,M],[S,b,M],[S,b,z],y);for(const S of[w,b])t([g,S,z],[x,S,z],[x,S,M],[g,S,M],y);for(const S of[z,M])o(g,x,w,b,S,y)}o(0,e,1.43,8.15,.095,3);for(let d=0;d<60;d++)i((d+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const d of[2.41,4.92,5.23,7.77])i(e*.5,d,.16,e,.095,.096,1);for(let d=0;d<12;d++){const h=3.12+d*6.82;for(const u of[-1,1])i(h+u*.31,4.85,.539,.442,6.56,.74,4);i(h,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[d,h]of[[7.5,14.4],[67.6,26.8]])i(d,5.24,1.19,h,.22,2.03,4),i(d,5.09,1.2,h-.05,.08,2,6),i(d,5.22,2.23,h,.139,.068,1);for(const[d,h,u,p]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((u+p)/2,d+1.01,h,p-u,.059,.063,1),i((u+p)/2,d+.14,h,p-u,.046,.048,1);for(let m=u;m<p;m+=1.46)i(m,d+.52,h,.033,1.04,.045,1)}const r={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},s=1.96,l=33.57,c=-4.15,f=27.8;i(f,l-.084,c-.16,11.86,.098,.128,1),i(f,l+.77,c-.22,11.86,.075,.075,1);for(const[d,h]of[..."PALACE"].entries()){const u=r[h],p=u.flat(),m=f+(2.5-d)*2.02+.76;i(m-.72,l+.44,c-.22,.075,1.15,.075,1);const v=([g,x],w)=>[m-s*g,l+s*x,w],y=E3(p.flat(),u.length>1?[u[0].length]:[]);for(const g of[c,c-.155]){const x=n(...v(p[0],g),5);for(const w of p.slice(1))n(...v(w,g),5);for(const w of y)a.push(x+w)}for(const g of u)g.forEach((x,w)=>{const b=g[(w+1)%g.length];t(v(x,c),v(b,c),v(b,c-.155),v(x,c-.155),5)})}}const c2=73,f2=962.57,kv=1044.04;function Sv(){const e=[],t=[],o=[];function n(h,u,p,m){const v=f2+h;return e.push(743.07+(v-1004.25)*.06035+p,u,v-p*.06035),t.push(h,u,p,m),e.length/3-1}function a(h,u,p,m,v){const y=e.length/3;for(const g of[h,u,p,m])n(...g,v);o.push(y,y+1,y+2,y,y+2,y+3)}const i=kv-f2,r=i/c2;function s(h,u,p,m,v,y){a([h,p,v],[h,m,v],[u,m,v],[u,p,v],y)}function l(h,u,p){a([0,h,.09],[i,h,.09],[i,h,u],[0,h,u],p)}for(let h=0;h<6;h++){const u=9.74+h*2.965,p=u-.89,m=u+.89;s(0,i,p,m,.09,0);for(let v=0;v<=c2;v++){const y=v*r;s(y-.041,y+.041,p,m,.162,1);for(const g of[y-.041,y+.041])a([g,p,.09],[g,m,.09],[g,m,.162],[g,p,.162],1)}for(const v of[p,m])l(v,.27,2),s(0,i,v-.034,v+.034,.273,1);s(0,i,m,h===5?26.59:p+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const h of[0,i])a([h,8.15,.04],[h,26.59,.04],[h,26.59,.27],[h,8.15,.27],2);zv(i,a,s,n,o);const c=new J;c.setIndex(o),c.setAttribute("position",new $(e,3)),c.setAttribute("panel",new $(t,4)),c.computeBoundingBox();const f=new G({uniforms:{daylight:j,...Na,...kn,...pe,waveTime:Ge},side:Oe,vertexShader:`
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
   ${xe}
   ${ge}
   ${I0}
   ${hs}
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
   }`}),d=new fe(c,f);return d.name="Palace · Eteläranta 10",d.layers.enable(1),d}const Av=`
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
`;function Pv(){const e=[],t=[],o=[],n=[];let a=893;const i=()=>(a=a*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const c=(l+i())/16,f=(s+i())/16,d=.061+.055*i(),h=i()*6.283;for(let u=0;u<2;u++){const p=d*(1-u*.114),m=h+u*1.57,v=.106+.051*i(),y=.79+.36*i(),g=e.length/3,x=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((x+.5+.48*w)*.25,b),e.push(c,w,f),n.push(p,m,v,y);o.push(g,g+1,g+2,g+2,g+1,g+3)}}const r=new J;return r.setAttribute("position",new $(e,3)),r.setAttribute("blade",new $(n,4)),r.setAttribute("uv",new $(t,2)),r.setIndex(o),r}let d2,h2;function Cv(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const n=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*n(),l=n()*2-1,c=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),f=5+51*n(),d=1+n()*2;t.fillStyle="rgb("+Math.round(98+n()*157)+",0,0)",t.beginPath(),t.moveTo(s-d,96),t.quadraticCurveTo(s-d+l*8,f+18,c,f),t.quadraticCurveTo(s+d+l*8,f+18,s+d,96),t.fill()}const a=new to(e);return a.premultiplyAlpha=!0,a}function Wd(e,t){const{ground:o,grid:n}=e,i=e.compact?6:10,r=i+6;h2??(h2=Cv());const s=new G({uniforms:{daylight:j,waveTime:Ge,turf:{value:h2},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:Oe,alphaToCoverage:!0,vertexShader:`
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
  `});d2??(d2=Pv());const l=new Se(d2,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let c,f;const d=(u,p)=>A4(n,u,p),h=new ke;return u=>{const p=u.position.x-l.position.x,m=u.position.z-l.position.z;if(p<-i||p>Ca+i||m<-i||m>Ca+i||Math.abs(u.position.y-d(p,m))>i+3){l.visible=!1;return}const v=Math.floor(p/2),y=Math.floor(m/2);if(v!==c||y!==f){c=v,f=y;let g=0;for(let x=v-r/2;x<v+r/2;x++)for(let w=y-r/2;w<y+r/2;w++){if(x<0||w<0||x>=608||w>=608||(x-v)**2+(w-y)**2>(i/2+2)**2)continue;const b=x*2,z=w*2,M=Math.floor((b+1)*768/Ca)+768*Math.floor((z+1)*768/Ca);t[M>>3]&1<<(M&7)&&(h.elements[0]=d(b,z),h.elements[1]=d(b+2,z),h.elements[2]=d(b,z+2),h.elements[3]=d(b+2,z+2),h.elements[4]=(x*71+w*937)%1021/1021,h.elements[5]=(x*581+w*43)%1031/1031,h.setPosition(b,0,z),l.setMatrixAt(g++,h))}l.count=g,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}const ic=new Map,sc=new Map,_a=32,dn=1216/_a,u2=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function $d(e,t,o){return[p2(e,t,6),p2(e,o,9)]}function Gd(e,t,o,n){const a=e.y*65536+e.x,[i,r]=n??$d(e,t,o);i?ic.set(a,i):ic.delete(a),r?sc.set(a,r):sc.delete(a)}function p2({x:e,y:t},o,n){if(!(o!=null&&o.length))return;const a=new Array(dn*dn),i=new Map,r=e*1216,s=t*1216;function l(f){var m;const d=Math.max(0,Math.floor((Math.min(f.a,f.u)-r-n)/_a)),h=Math.min(dn-1,Math.floor((Math.max(f.a,f.u)-r+n)/_a)),u=Math.max(0,Math.floor((Math.min(f.b,f.v)-s-n)/_a)),p=Math.min(dn-1,Math.floor((Math.max(f.b,f.v)-s+n)/_a));for(let v=u;v<=p;v++)for(let y=d;y<=h;y++)(a[m=v*dn+y]??(a[m]=[])).push(f)}function c(f,d,h,u){const p=u2(f,d);i.has(p)||i.set(p,[]);const m=Math.hypot(h-f,u-d);if(m<.1)return;const v={a:f,b:d,u:h,v:u,length:m,dx:(h-f)/m,dz:(u-d)/m};return i.get(p).push(v),v}for(let f=0;f<o.length;f+=4){const d=o[f]+1216*e,h=o[f+1]+1216*t,u=o[f+2]+1216*e,p=o[f+3]+1216*t,m=c(d,h,u,p);m&&(m.reverse=c(u,p,d,h),m.reverse.reverse=m,l(m))}for(const f of i.values())for(const d of f){let h=.59;for(const u of i.get(u2(d.u,d.v))||[]){const p=d.dx*u.dx+d.dz*u.dz;p>h&&(h=p,d.next=u)}}return{cells:a,left:r,top:s}}const m2=Array.from({length:4},()=>new Float64Array(2));function v2(e,t,o){for(let n=0;n<24&&t>e.length&&e.next;n++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const Js=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),g2=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function Od(e,t,o,n){const a=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!a)return;const i=a.cells[Math.floor((t.x-a.left)/_a)+dn*Math.floor((t.z-a.top)/_a)];if(!i)return;const r=t.angle*Math.PI/180,s=Math.sin(r),l=-Math.cos(r);let c=1/0,f,d;for(const x of i){const w=x.dx*s+x.dz*l;if(Math.abs(w)<.64)continue;const b=Math.min(x.length,Math.max(0,(t.x-x.a)*x.dx+(t.z-x.b)*x.dz)),z=x.a+b*x.dx,M=x.b+b*x.dz,S=(t.x-z)**2+(t.z-M)**2;if(S>(n?81:36))continue;const A=o?Math.min(n?26:5,Math.abs((z-o.x)*x.dz-(M-o.z)*x.dx)*(n?6:1.6)):0,k=S+12*(1-Math.abs(w))+A;k>=c||(c=k,f=w>0?x:x.reverse,d=w>0?b:x.length-b)}if(!f)return;const h=f.reverse,u=(x,w=0)=>x+d>=0?v2(f,d+x,m2[w]):v2(h,f.length-d-x,m2[w]);if(n){[t.x,t.z]=u(0);const x=eo/2,w=u(x/2),b=u(-x/2,1),z=Js(w,b),M=S=>{const[A,k]=u(S);return(A-t.x)*Math.cos(z)-(k-t.z)*Math.sin(z)};return t.railOffsets=[M(x),M(x/2),M(-x/2),M(-x)],t.angle=(360-z*180/Math.PI)%360,{x:t.x,z:t.z}}const p=u(14),m=u(14/3,1),v=u(-14/3,2),y=u(-14,3),g=Js(m,v);return t.x=(m[0]+v[0])*.5,t.z=(m[1]+v[1])*.5,t.angle=(360-g*180/Math.PI)%360,t.hinges=[g2(Js(p,m),g),g2(Js(v,y),g)],{x:t.x,z:t.z}}function Tv(e,t){return Od(ic,e,t,!1)}function Iv(e,t){return Od(sc,e,t,!0)}function _v(e){const t=[],r=d=>459.96-(d-110)*.0476;function s(d,h,u,p,m,v,y,g=0){const x=new Ba().setFromEuler(new Va(0,.0475,g,"YXZ"));t.push([new ke().compose(new R(d,h,u),x,new R(p,m,v)),new Ie(y).convertLinearToSRGB()])}const l=82.5/40;for(let d=0;d<=40;d++){const h=110.35+d*l;if(s(h,34.71,r(h)+.99,.088,1.93,.11,11318711),d===40)break;const u=h+l/2;for(const p of[-1,1])s(u,35.04,r(u)+.99,Math.hypot(l,1.18),.063,.075,11318711,p*Math.atan2(1.18,l));s(h,34.18,r(h)+1.48,.11,.14,1.27,6186345)}for(const d of[34.45,35.65])s(151.6,d,r(151.6)+.99,82.64,.092,.125,11318711);for(const d of[133,169.5]){const h=d===133?43.9:28.6;s(d,34.73,r(d)+8,h,.15,.86,6186345);for(const u of[7.6,8.4]){s(d,35.46,r(d)+u,h,.04,.045,3356995);for(let p=-h/2;p<h/2;p+=2.5)s(d+p,34.8,r(d+p)+u,.044,1.42,.043,6186345)}}for(const[d,h,u,p,m]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(d,34.84,h,u+.35,1.11,p+.34,3356995),s(d,35.67,h,u,.92,p,11318711),s(d,36.16,h,u+.09,.07,p+.09,m?3356995:14277071);for(const v of[-1,1]){for(let y=0;y<6;y++)s(d+v*u*.5,35.41+.09*y,h,.046,.048,p-.16,6186345);s(d,36.22,h+v*(p*.5-.08),u,.055,.067,6186345)}if(m){for(let v=0;v<20;v++){const y=(v+.5)*Math.PI/10,g=.82*Math.cos(y),x=.82*Math.sin(y);s(d+g,36.26,h+x,.082,.14,.08,11318711)}for(let v=-6;v<=6;v++)s(d,36.22,h+v*.12,2*Math.sqrt(.62-(v*.12)**2),.034,.058,6186345)}else s(d,36.21,h,u,.052,.044,6186345)}const c=new ye;c.setAttribute("part",new A0(new Uint8Array(c.attributes.position.count).fill(6),1));const f=new Se(c,e,t.length);return t.forEach(([d,h],u)=>{f.setMatrixAt(u,d),f.setColorAt(u,h)}),f.layers.enable(1),f.computeBoundingSphere(),f}function xa(e,t,o,n,a){const i=new ye(t,n-o,a).translate(0,(n+o)/2,0);return i.setAttribute("part",new A0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const Hd=[_o([xa(0,1.42,-.07,.06,.92),xa(1,1.32,.06,.21,.82)]),_o([xa(0,2.1,-.08,.14,1.28),xa(2,1.96,.14,1.02,1.16),xa(3,2,1.02,1.09,1.19)]),_o([xa(4,.64,-.42,.84,.56),xa(5,.78,.84,.94,.72)])],Xd=new G({uniforms:{daylight:j,...pe},vertexShader:`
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
   ${xe}
   ${ge}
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
   }`});function Lv(){return _v(Xd)}function Fv(e,t){const o=new Se(Hd[t],Xd,e.length),n=new ke;for(let s=0;s<e.length;s++){const[l,c,f,d,h,u,,p]=e[s],m=Math.cos(d)*p,v=Math.sin(d)*p,y=t===2?0:h*m+u*v,g=t===2?0:u*m-h*v;n.set(m,0,-v,l,y,p,g,c,v,0,m,f,0,0,0,1),o.setMatrixAt(s,n)}o.layers.enable(1),o.computeBoundingSphere();const{center:a,radius:i}=o.boundingSphere,r=new z0;return r.position.copy(a),o.position.copy(a).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new Jt,i+780,.03),r}async function Rv(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const n=await we("/roofs/"+e.key+".json",{signal:t.signal});if(!n.ok)throw Error(n.status);const a=await n.json();if(t.signal.aborted)return;for(let i=0;i<Hd.length;i++){const r=a.filter(([l,,c,,,,f])=>f===i&&!(e.copper&&l>175&&l<180&&c>457&&c<463));if(!r.length)continue;const s=Fv(r,i);e.group.add(s),o.groups.push(s)}ra()}catch(n){t.signal.aborted||console.warn("Roof details unavailable",n)}}function Dv(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,ra()}}const Yd=new Ht,Ev=new G({uniforms:{daylight:j,viewport:{value:Yd}},transparent:!0,depthWrite:!1,side:Oe,forceSinglePass:!0,vertexShader:`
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
 }`});function Uv(e,t){if(!(t!=null&&t.length))return;const o=new k0;o.setAttribute("position",new $([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const n=new Fn(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new $e(n,3,0)),o.setAttribute("endPoint",new $e(n,3,3)),o.setAttribute("gauge",new $e(n,2,6)),o.boundingSphere=new tt(new R(608,55,608),870);const a=new fe(o,Ev);a.position.set(e.x*1216,0,e.y*1216),a.onBeforeRender=i=>i.getDrawingBufferSize(Yd),a.visible=!1,e.group.add(a),e.wires=a}function jv(e,t){const o=[],n=[];function a(c,f,d,h,u){for(const p of[c,f,d,c,d,h])o.push(...p),n.push(u)}function i(c,f,d,h,u){const p=(v,y,g)=>[c+v*u+g*h,f+y,d-v*h+g*u];function m(v,y,g,x,w,b,z,M=0){const S=F=>p(v+(F&1?x:-x)*.5,y+(F&2?w:-w)*.5+(F&4?M:-M)*.5,g+(F&4?b:-b)*.5),A=S(0),k=S(1),P=S(2),T=S(3),C=S(4),I=S(5),_=S(6),D=S(7);a(A,P,T,k,z),a(C,I,D,_,z),a(P,_,D,T,z),a(A,k,I,C,z),a(A,C,_,P,z),a(k,T,D,I,z)}return{pt:p,box:m}}for(const{ux:c,uz:f,stop:d}of e){if(!d)continue;const{x:h,z:u,tail:p}=d,m=t(h,u),{box:v,pt:y}=i(h,m,u,c,f);for(const g of[-1,1]){const x=g*.762;for(let w=-12;w<p;w+=4){const b=Math.min(w+4,p),z=k=>{const[P,,T]=y(x,0,k);return t(P,T)-m},M=z(w),S=z(b),A=(M+S)/2;v(x,A+.017,(w+b)/2,.083,.15,b-w,1,S-M),v(x,A+.102,(w+b)/2,.073,.035,b-w,2,S-M)}v(x,.18,2.25,.25,.19,4.14,3),v(x,.33,2.25,.165,.22,4.08,4),v(x,.85,.58,.21,1.08,.29,4),v(x,1.35,1.14,.2,.17,1.43,4),v(x,.874,2.57,.196,.24,2.26,4,-.92),v(x,.86,1.63,.153,.18,1.71,4,.86),v(x,.5,3.8,.26,.23,.49,4);for(const w of[.47,1.15,2.4,3.45,4.04])v(x,.229,w,.34,.23,.149,3),v(x+g*.176,.25,w,.034,.074,.079,2);v(x,1.105,.255,.47,.48,.29,1),v(x,1.105,.114,.52,.52,.15,3),v(x,1.1,.022,.49,.49,.044,0)}for(const g of[.55,1.67,3.84])v(0,g>2?.48:1.32,g,1.53,.174,.159,4);v(0,1.082,.524,2.3,.345,.216,4),v(0,1.107,.388,.79,.292,.061,3),v(0,1.107,.348,.68,.193,.038,5);for(const g of[-1,1])v(g*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,hr-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let c=0;c<5;c++){const f=c===0?.032:-12.54-(c-1)*15.96;s(f,10.15,18.54,.8,.68,37.05,7);for(const d of[1.05,13.54,26.03,36.4])s(f,6.95,d,.56,6.99,.64,7),s(f,4.86,d,.62,1.25,.7,3),s(f,5.46,d,.625,.102,.706,4),s(f,9.71,d,.87,.49,.94,7)}for(let c=0;c<8;c++){const f=-4.63-c*8;for(let d=0;d<6;d++){const h=3.12+d*6.04;s(f,10.28,h,.37,.28,3.66,3),s(f,10.108,h,.28,.09,3.55,10)}}for(let c=0;c<6;c++)s(-32,9.85,1.14+6.04*c,64,.31,.22,3);const l=new J;return l.setAttribute("position",new $(o,3)),l.setAttribute("finish",new A0(n,1)),l}function qv(e,t,o=jv(e,Y)){const n=new G({uniforms:{daylight:j,grain:t,...pe},side:Oe,vertexShader:`
    attribute float finish;
    flat varying float kind;
    varying vec3 p;
    void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
    uniform bool daylight;
    uniform sampler2D grain;
    flat varying float kind;
    varying vec3 p;
    ${xe}
    ${ge}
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
    }`}),a=new fe(o,n);return a.name="Central station track ends",a.layers.enable(1),a}let li;const Zd={value:null},Kd={value:!1};let x2=!1;function Vv(e,t,o){Kc(),!(x2||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(x2=!0,fa("/ravintola.jpg",!0,n=>{Zd.value=n,Kd.value=!0}))}function Bv(){if(li)return li;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return li=new to(e),li.anisotropy=4,li}function ul({index:e,attributes:t,center:o,radius:n}){const a=new J;for(const[i,{array:r,itemSize:s}]of Object.entries(t))a.setAttribute(i,new ie(r,s));return e&&a.setIndex(new ie(e,1)),a.boundingSphere=new tt(new R().fromArray(o),n),a}function Qd(e,t,o,n){e.concourse=o.map((i,r)=>{const s=r===1,l=ul(i),c=new G({uniforms:{daylight:j,...pe,hands:lm,minerals:pd,...Na,granitePhoto:Zd,graniteReady:Kd,signs:{value:Bv()}},transparent:s,depthWrite:!s,vertexShader:`
 varying vec2 plate;attribute vec4 pigment;varying vec4 tint;varying vec3 N,P;
 void main(){plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${xe}
 ${hs}
${ge}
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
 ${s?"c+=horizonColor(normalize(eye))*.24+pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),42.)*.52;":""}
 gl_FragColor=vec4(airlight(eye,c),${s?".43":"1."});}`}),f=new fe(l,c);return r===2&&(e.entrance=f),s||(f.layers.enable(1),T0(f,i.boxes,r===2?Vv:Kc)),e.group.add(f),f});const a=qv(t,e.ground.material.uniforms.grain,ul(n.ends));e.trackEnds=a,e.group.add(a),e.concourse.push(a),Pp(e,Y,n.entries.map(i=>i.map(ul)))}const y2=[2558.06,2825.84],Nv=Math.atan2(.0609,.99814),Wv=`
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
#endif`;function $v(){const e=[],t=[];function o(r,s,l,c,f){for(const d of[r,s,l,r,l,c])e.push(...d),t.push(f)}const n=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);n.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}n.push([2.45,1.58,1,0]);for(let r=1;r<n.length;r++){const s=(f,d,h)=>{const[u,p,m,v]=n[f];return[u+m*d,p+v*d,h]},l=r-1,c=r;o(s(l,0,6.8),s(c,0,6.8),s(c,0,19.18),s(l,0,19.18),0);for(const[f,d]of[[6.8,-1],[19.18,1]]){const h=f+d*.27;o(s(l,0,f),s(c,0,f),s(c,0,h),s(l,0,h),1),o(s(l,0,h),s(c,0,h),s(c,.47,h),s(l,.47,h),r%2===0?2:1),o(s(l,.47,h),s(c,.47,h),s(c,.47,f-d*.08),s(l,.47,f-d*.08),1)}}const a=new J;a.setAttribute("position",new $(e,3)),a.setAttribute("tone",new $(t,1));const i=new fe(a,new G({uniforms:{daylight:j,...pe},side:Oe,vertexShader:`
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
    ${ge}
    ${xe}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      float deep=min(1.,abs(local.z-13.)/6.);
      vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
      if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
      c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`}));return i.position.set(y2[0],0,y2[1]),i.rotation.y=-Nv,i.layers.enable(1),i.layers.enable(2),i}const w2=[2622.58,2941.96],Gv=Math.atan2(.475,.88),Ov=`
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
#endif`;function Hv(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function Xv(){const e=[];function a(f,d,h,u,p,m=0){const v=f.index?f.toNonIndexed():f;v.translate(d,h,u);const y=v.attributes.position.count,g=new Float32Array(y*4),x=new Ie(p).convertLinearToSRGB();for(let w=0;w<y;w++)g.set([x.r,x.g,x.b,m],4*w);v.setAttribute("finish",new ie(g,4)),e.push(v)}function i(f,d,h,u,p,m=0,v=32){a(new ue(d,f,u-h,v),0,(u+h)/2,0,p,m)}for(const[f,d,h,u]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])a(new ye(d,h,d-.08),-.04,f,.1,u);for(let f=0;f<4;f++){const d=f*Math.PI/2,h=(p,m)=>[Math.sin(d)*p-.04,m,Math.cos(d)*p+.1],u=new ji(1.33,.11,6,40).rotateY(d);a(u,...h(6.095,39.85),13945534);for(const p of[0,Math.PI/2])a(new ye(2.36,.071,.056).rotateZ(p).rotateY(d),...h(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let f=0;f<16;f++){const d=f*Math.PI/8;for(const[h,u,p,m]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])a(new ue(m,m,p,6),h*Math.sin(d),u+p/2,h*Math.cos(d),3425863)}for(const f of[53.53,54.04])a(new ji(1.55,.026,5,32).rotateX(Math.PI/2),0,f,0,3425863);const r=new Jt;r.position.set(w2[0],0,w2[1]),r.rotation.y=-Gv;const s={value:0},l=new fe(_o(e),new G({uniforms:{daylight:j,...pe,lamp:s},vertexShader:`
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
    ${ge}
    ${xe}
    void main(){
      vec3 n=normalize(N), eye=cameraPosition-p;
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
      if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const c=new fe(new ze(1,1),new G({uniforms:{lamp:s,daylight:j},depthWrite:!1,transparent:!0,blending:Ic,vertexShader:`varying vec2 v;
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
    }`}));return c.position.y=54,c.layers.enable(2),r.add(c),l.onBeforeRender=()=>{s.value=Hv(Ge.value)?1:0},r.release=()=>{for(const f of r.children)f.geometry.dispose(),f.material.dispose();r.removeFromParent()},r}const b2=1/(.883**2+.469**2),ya=10266285,Wo=13949146,ci=3621709,M2=9868431;function Yv(){const e=[];function t(a,i,r,s,l,c,f,d=0,h=0,u=0){const p=new Ba().setFromEuler(new Va(0,-Math.atan2(.469,.883)-d,h,"YXZ")),m=new ke().compose(new R(-1357+(.883*a-.469*r)*b2,i,2730+(.469*a+.883*r)*b2),p,new R(s,l,c));e.push({mat:m,color:f,emit:u})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let a=1;a<o.length;a++){let p=function(v,y,g,x,w,b,z,M=0,S=0){t(i+(l-i)*v-Math.sin(d)*g,y,r+(c-r)*v+Math.cos(d)*g,x,w,b,z,d,M,S)};const[i,r,s]=o[a-1],[l,c,f]=o[a],d=Math.atan2(c-r,l-i),h=Math.hypot(l-i,c-r),u=Math.round(h/1.56);p(.5,11.67,.04,h,.33,.41,ci),p(.5,11.91,.16,h,.14,.21,Wo);const m=Math.atan2(f-s,h);p(.5,(s+f)/2-.32,.1,Math.hypot(h,f-s),.57,.3,ya,m),p(.5,(s+f)/2-.63,.18,Math.hypot(h,f-s),.058,.09,Wo,m,1);for(let v=0;v<u;v++){const y=v/u,g=s+(f-s)*y;p(y,(g+11.62)/2,.035,.063,g-11.62,.145,ci),v%4===0&&p(y,(g+11.7)/2,.158,.104,g-11.7,.22,ya)}if(a===1||a===4)for(const v of[.18,.55,.88])p(v,6.45,-3,.82,10.48,1.08,M2),p(v,11.18,-3,1.38,.96,2.1,ci),p(v,3.06,-3,1.09,1.12,1.37,M2),p(v,3.72,-3,.93,.27,1.16,15181359)}const n=(a,i,r,s,l,c,f=.18,d=0)=>t(10.415+a,i,-64.64+.00234*a-f,r,s,l,c,.00234,0,d);for(let a=-9;a<=9;a++)n(a*1.55,11.3,.085,16.35,.18,a%3===0?ya:ci,.088),a%3===0&&n(a*1.55,15.28,.14,8.48,.36,Wo,.24);for(const a of[6.65,10.8,15.2,19.49])n(0,a,29.88,.124,.23,ya,.12);n(0,11.38,29.94,1.15,.42,7424050,.24);for(let a=-95;a<=95;a++)n(a*.155,11.38,.129,1.12,.055,a%3?11500626:11633755,.474);n(0,10.84,29.92,.057,.086,Wo,.49,1),n(0,19.6,30.2,.23,.44,Wo,.16);for(const a of[-9.3,-3.1,3.1,9.3]){n(a,6.23,4.76,.64,1.26,ci,.72),n(a,5.92,4.54,.08,.23,Wo,1.2,1),n(a,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])n(a+i*2.25,4.48,.14,3.08,1.25,ya,.72),n(a+i*.045,4.48,.075,2.92,.122,ya,.33),n(a+i*1.12,3.34,2.19,.24,.135,ya,.33),n(a+i*1.12,4.44,2.19,.078,.135,Wo,.33),n(a+i*.17,4.4,.046,.64,.077,Wo,.44)}return e}function Zv(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new to(e);return o.anisotropy=4,o}function Kv(e=Zv()){const t=Yv(),o=new ye;o.setAttribute("emit",new ft(Float32Array.from(t,i=>i.emit),1));const n=new G({uniforms:{daylight:j,signMap:{value:e},...pe},vertexShader:`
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
    ${xe}
    ${ge}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
      if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`});n.addEventListener("dispose",()=>e.dispose());const a=new Se(o,n,t.length);return t.forEach(({mat:i,color:r},s)=>{a.setMatrixAt(s,i),a.setColorAt(s,new Ie(r).convertLinearToSRGB())}),a.computeBoundingSphere(),a.layers.enable(1),a.layers.enable(2),a}const Qv=`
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
`;function Jv(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new k0,o=new Fn(e,8);t.setAttribute("aperture",new $e(o,4,0)),t.setAttribute("radiance",new $e(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new $([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const n=new so().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=n.expandByScalar(16).getBoundingSphere(new tt);const a={value:1},i=new G({uniforms:{height:a,daylight:j},transparent:!0,depthWrite:!1,blending:Ic,vertexShader:`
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
    }`}),r=new fe(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new Pt;return r.onBeforeRender=l=>{a.value=l.getCurrentViewport(s).w},r}function eg(e){if(e.nightWindows&&(e.nightWindows.visible=!j.value),j.value||e.nightJob)return;const t=e.nightJob=new AbortController;we("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let n=new Float32Array(o);if(e.key==="9327-4742"&&(n=o3(n,0)),!n.length)return;const a=Jv(n);a.visible=!j.value,e.nightWindows=a,e.group.add(a)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function tg(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function og(e){const t=[],o=[],n=[],a=[],i=e(219.56,399.54),r=new ye,s=new ue(.5,.5,1,12),l=.05786,c=l+Math.PI/4,f=new R,d=new R,h=new Va;let u=l;function p(g,x,w,b,z,M,S,A,k=0){const P=Math.cos(u),T=Math.sin(u),C=219.56+x*P+b*T,I=399.54+b*P-x*T;h.set(k,u,0,"YXZ");for(const _ of g.index.array)f.fromBufferAttribute(g.attributes.position,_),f.set(f.x*z,f.y*M,f.z*S).applyEuler(h),d.fromBufferAttribute(g.attributes.normal,_).applyEuler(h),t.push(f.x+C,f.y+i+w,f.z+I),o.push(d.x,d.y,d.z),n.push(g.attributes.uv.getX(_),g.attributes.uv.getY(_)),a.push(A)}const m=(...g)=>p(r,...g),v=5.98-i;m(0,v-.073,0,7.92,.055,7.92,2);for(let g=0;g<4;g++){u=l+Math.PI/2*g,m(0,v-.147,3.951,8,.296,.113,0),m(0,v-.017,3.955,8,.032,.144,1),m(3.84,(v-.61)/2,3.84,.186,v+.39,.186,0),m(3.85,.106,3.85,.254,.49,.254,1),p(s,3.663,v/2-.13,3.755,.119,v+.23,.119,1);for(const x of[.26,1.58,2.77])m(3.715,x,3.76,.241,.038,.15,0);m(0,v-.23,.094,7.83,.21,.174,0);for(let x=1;x<=5;x++)m(x*.657,v-.102,1.968,.039,.096,3.91,0);m(0,v-.264,2.855,4.35,.055,.046,1)}for(let g=0;g<4;g++){u=l+g*Math.PI/2;for(const x of[-1.724,1.724])m(x,v-.182,2.855,.018,.162,.018,0);m(0,v-.296,2.855,4.35,.014,.025,0)}u=c,m(0,1.228,0,2.648,2.45,2.19,3),m(0,.026,0,2.55,.305,2.14,0),m(0,2.487,0,2.75,.102,2.28,1),m(0,2.56,0,2.77,.061,2.31,0);for(const[g,x,w,b,z]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const M=new ze,S=M.attributes.uv;for(let A=0;A<4;A++){const k=S.getY(A),P=S.getX(A);S.setXY(A,(304+P*641)/1200,1-(w+(b-w)*k)/900)}p(M,0,(g+x)/2,z,2.612,x-g,1,g===.126?4:5)}for(const g of[-1.322,1.322]){for(const x of[-1.086,1.108])m(g,1.317,x,.041,2.49,.044,1);for(let x=0;x<9;x++)m(g,1.29,-.953+x*.225,.019,2.27,.015,0)}for(const g of[-.429,.429])m(g,1.44,1.135,.045,.65,.051,0),m(g,.99,1.146,.025,.225,.039,1);for(const g of[.111,1.765,2.54])m(0,g,1.132,2.686,.032,.048,1);m(0,1.107,1.238,2.776,.046,.33,1),m(0,1.082,1.365,2.778,.028,.049,0);for(const g of[-.707,.707])m(g,2.588,1.186,1.41,.066,.094,1),m(g,2.574,1.209,1.31,.048,.077,6);for(const g of[-1.1,1.1])m(g,2.727,1.12,.041,.225,.041,1);p(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),m(0,1.141,-1.099,1.054,2.19,.047,0),m(0,1.141,-1.13,.97,2.128,.035,3);for(let g=0;g<13;g++)m(.07,1.59+g*.029,-1.156,.516,.019,.036,0);for(const g of[-1.06,0,1.06])m(1.369,2.734,g,.035,.15,.043,0);u=l,p(s,3.172,.414,3.657,.549,1.063,.549,1),p(s,3.172,.943,3.657,.561,.078,.561,0),p(s,3.172,.984,3.657,.432,.017,.432,7);const y=new J;for(const[g,x,w]of[["position",t,3],["normal",o,3],["uv",n,2],["kind",a,1]])y.setAttribute(g,new $(x,w));return y}function ag(e){const t={value:null},o={value:!1},n=new G({uniforms:{daylight:j,...pe,grain:e,picture:t,ready:o},vertexShader:`
    attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
    void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
   varying float id;varying vec3 world,n;varying vec2 st;
   uniform bool daylight,ready;
   uniform sampler2D picture,grain;
   ${ge}
   ${xe}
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
   }`}),a=new fe(og(Y),n);a.layers.enable(1);let i;return a.updatePhoto=()=>{i??(i=fa("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},a.release=()=>{i==null||i.dispose(),a.geometry.dispose(),n.dispose()},a}const ng=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function ig(e={value:null}){const t=[],o=[],n=[];for(const[s,l,c,f,d]of ng){let m=function(g,x,w,b,z){const M=t.length/3;for(const[S,A,k,P=0,T=0]of[g,x,w,b])t.push(s+S*u-k*p,A,l+S*p+k*u),o.push(P,T,z,S);n.push(M,M+1,M+2,M,M+2,M+3)},v=function(g,x,w,b,z,M){m([g,w,z,0,0],[x,w,z,1,0],[x,b,z,1,1],[g,b,z,0,1],M)},y=function(g,x,w,b,z,M=1,S=.162){v(g,x,w,b,z,M);for(const A of[g,x])m([A,w,S],[A,b,S],[A,b,z],[A,w,z],M);for(const A of[w,b])m([g,A,S],[x,A,S],[x,A,z],[g,A,z],M);S>.19&&v(g,x,w,b,S,M)};const h=Math.hypot(f-l,c-s),u=(c-s)/h,p=(f-l)/h;y(0,h,1.66,19.09,.166,0,-.08);for(const[g,x,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])y(0,h,g,x,w,b);for(let g=0;g<h-.52;g+=.57)y(g,g+.15,17.92,18.82,.38,1,.313);if(d.length>1){const g=s<850?.194:h-.194;y(g-.062,g+.062,2.51,17.92,.47,5,.329);for(let x=3;x<17.5;x+=2.38)y(g-.087,g+.087,x,x+.056,.494,2,.294)}for(const g of d){const x=g/16,w=d.length===1,b=g===39||g===239;for(const[z,M]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const S=z===11.03;if(z===6.51&&w)continue;const A=b&&z===6.51?7.53:z;v(x-.65,x+.65,A,M,.192,3);for(const k of[-1,1]){const P=x+k*.705;y(P-.075,P+.075,A-.06,M+.085,.315),S&&y(P-.055,P+.055,A-.44,A-.08,.37)}if(y(x-.65,x+.65,M,M+.083,.315),y(x-.809,x+.809,A-.137,A,.391),S&&(y(x-.903,x+.903,M+.12,M+.25,.421),y(x-.969,x+.969,M+.25,M+.34,.501),b||w))for(const k of[-1,1]){const P=x+k*.99;m([P,M+.32,.42],[x,M+.89,.42],[x,M+1.02,.42],[P,M+.45,.42],1)}}if(w||b){const z=w?1.27:.723,M=w?6.97:4.99;v(x-z,x+z,2.1,M,.293,4);for(const S of[-1,1]){const A=x+S*.124;y(A-.028,A+.028,3.54,3.91,.37,8,.296);const k=x+S*(z+.15);y(k-.135,k+.135,2.17,M+.16,.48),y(k-.21,k+.21,M-.13,M+.18,.567)}if(y(x-z-.43,x+z+.43,M+.18,M+.41,.62),w){for(const S of[-1,1]){const A=x+S*1.52;y(A-.116,A+.116,2.33,6.83,2.488,2,2.256),y(A-.178,A+.178,2.2,3.012,2.55,1,2.19)}for(const S of[-1,1]){const A=x+S*1.859;m([A,7.165,2.74],[A,7.165,.24],[A,8.295,.24],[A,7.747,1.49],5)}y(x-1.83,x+1.83,6.83,7.17,2.74,5,.24),m([x-1.88,7.17,2.74],[x+1.88,7.17,2.74],[x+1.88,8.295,.24],[x-1.88,8.295,.24],5),y(x-.051,x+.051,18.9,27.34,0,1,-.101);for(let S=0;S<24;S++){const A=(k,P)=>[x+k*.143,24.93+P*2.15,0,k/24,P];m(A(S,0),A(S+1,0),A(S+1,1),A(S,1),6)}}}else v(x-.532,x+.532,3.065,3.84,.236,7),y(x-.61,x+.61,3.84,3.93,.273)}}const a=new J;a.setIndex(n),a.setAttribute("position",new $(t,3)),a.setAttribute("panel",new $(o,4));const i=new G({uniforms:{grain:e,daylight:j,...kn,...pe,waveTime:Ge},side:Oe,vertexShader:`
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
  ${xe}
  ${I0}
  ${ge}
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
  }`}),r=new fe(a,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}function sg(){const e=[],t=[],o=[.232,.208,.164],n=[.115,.123,.114],a=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(h,u,p,m,v,y,g,x=0,w=[0,0,0,0]){const[b,z]=mr((h+u)/2,(v+y)/2),M=u-h,S=m-p,A=y-v,k=new ke().set(aa*M,0,oa*A,b,0,S,0,(p+m)/2,-oa*M,0,aa*A,z,0,0,0,1);(x===5?t:e).push({matrix:k,color:g,kind:x,region:w})}const c=[.34,.372,.338],f=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,c);for(let h=0;h<15;h++){const u=.24+h*2.777;if(l(u-.097,u+.097,10.72,31.12,.202,.443,o),l(u-.052,u+.052,10.72,31.12,.438,.46,c),h!==14)for(let p=0;p<5;p++){const m=11.42+p*4.038;l(u+.114,u+2.665,m,m+2.91,.222,.278,f),l(u+.21,u+2.569,m+.111,m+2.806,.276,.29,n,6),l(u+.108,u+2.67,m-.066,m+.04,.242,.447,c),l(u+.108,u+2.67,m-.095,m-.058,.425,.456,o),l(u+.108,u+2.67,m+2.911,m+2.946,.22,.33,o)}}for(const[h,u]of[[0,25.44],[30.9,40.09]])l(h,u,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,a),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const h of[25.39,30.81]){l(h,h+.12,5.08,9.18,-12,-6.35,r);for(let u=0;u<5;u++)l(h-.04,h+.16,6.1,9.16,-7.2-u,-7.14-u,a)}for(let h=0;h<6;h++)l(25.5,30.81,6.42+h*.38,6.76+h*.38,-11.95,-11.72,r,2,[0,96+h%4*128,1800,124]),l(25.47,30.82,6.36+h*.38,6.42+h*.38,-12,-11.69,a),l(26.02,30.2,9.11,9.16,-6.71-h*.86,-6.63-h*.86,s,1);for(const h of[0,39.96])l(h,h+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,n);for(let h=1;h<30;h++)l(h*1.345,h*1.345+.009,10.06,10.64,.225,.238,n);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function d(h,u,p,m,v=!1){l(h,u,p,9.91,m-.025,m,r,5);for(const y of[h,u])l(y-.046,y+.046,p-.04,9.97,m-.09,m+.062,o);for(const y of[p+.06,9.84,...v?[8.76]:[]])l(h,u,y-.044,y+.044,m-.06,m+.055,n);if(v){const y=(h+u)/2;l(y-.038,y+.038,p,8.76,m-.077,m+.068,o);for(const g of[y-.142,y+.142]){l(g-.018,g+.018,6.91,7.77,m+.115,m+.148,[.801,.648,.391]);for(const x of[7.03,7.65])l(g-.016,g+.016,x,x+.03,m+.02,m+.14,o)}l(h+.07,u-.07,8.94,9.43,m+.017,m+.033,r,2,[0,850,1024,160])}}for(let h=0;h<6;h++)d(.17+h*2.78,.17+(h+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let h=0;h<8;h++)d(17.06+h*2.85,17.06+(h+1)*2.85,6.098,-3.14,h===3||h===4);for(const h of[22.47,33.47])l(h-.31,h+.31,5.12,9.96,-.73,-.125,i),l(h-.32,h+.32,5.11,6.46,-.75,-.1,n),l(h-.32,h+.32,9.74,9.96,-.75,-.1,o);for(let h=0;h<4;h++)for(let u=0;u<24;u++){const p=.86+u*1.66,m=-.67-h*1.56;l(p-.17,p+.17,9.857,9.94,m-.17,m+.17,n),l(p-.115,p+.115,9.848,9.861,m-.115,m+.115,s,1)}for(let h=0;h<22;h++){if(h>=14&&h<=16)continue;const u=.25+h*1.8,p=-5.85+h%3*.07;l(u,u+.045,6.16,9.14,-6.28,p+.04,a);for(let m=0;m<7;m++){const v=6.25+m*.407;l(u,u+1.79,v,v+.044,-6.29,p+.04,a),l(u+.05,u+1.78,v+.045,v+.406,-6.26,p,r,2,[(h*3+m)%4*512,96+128*((h+m)%4),505,124])}l(u,u+1.79,9.13,9.2,-6.3,p+.1,a)}for(let h=0;h<11;h++){const u=h<6?.61+h*2.78:17.65+(h-6)*2.84+(h>=9?5.7:0),p=h<6?-.43:-3.7,m=h<6?6.96:6.23;l(u,u+1.85,m,m+.52,p-.91,p,a);for(let v=0;v<3;v++){const y=m+.52+v*.32,g=p-v*.305;l(u-.035,u+1.89,y,y+.04,g-.33,g+.04,r);for(let x=0;x<6;x++){const w=u+.047+x*.303,b=.165+.035*((x+v+h)%3),z=(h*7+v*3+x*5)%16;l(w,w+b,y+.04,y+.285+b*.3,g-.115,g-.044,r,2,[z*128+2,642,124,188])}}}return{solids:e,glass:t}}const rg=`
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
 }`,lg=`
 uniform bool daylight,ready;
 uniform sampler2D grain,ink;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 ${xe}
 ${ge}
 ${us}
 ${hs}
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
    // The canopy shades the recessed windows. Keep street spill on
    // outward surfaces, fading through the first metres of the arcade.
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
 }`;function Jd(){const e={value:!1},t={value:null};return typeof document<"u"&&(t.value=fa("/kirjatalo.webp",!1,()=>{e.value=!0})),{ink:t,ready:e}}function cg(e,t,{ink:o,ready:n}=Jd()){const a=new Jt;e.add(a);const{solids:i,glass:r}=sg();for(const s of[i,r]){const l=new ye;l.setAttribute("kind",new ft(Float32Array.from(s,d=>d.kind),1)),l.setAttribute("crop",new ft(new Float32Array(s.flatMap(d=>d.region)),4));const c=new G({vertexShader:rg,fragmentShader:lg,uniforms:{...pe,...Wa,...Na,daylight:j,grain:t??{value:null},ink:o,ready:n},transparent:s===r,depthWrite:s!==r}),f=new Se(l,c,s.length);s.forEach(({matrix:d,color:h},u)=>{f.setMatrixAt(u,d),f.setColorAt(u,new Ie(...h))}),f.name=s===r?"Bookstore glass":"Kirjatalo",s===r?f.renderOrder=-1:f.layers.enable(1),a.add(f)}return qi(a,[ta(...mr(20,.29),oa,aa,39.2,11.42,30.52,.62),ta(...mr(8.5,.041),oa,aa,16.7,6.93,9.91),ta(...mr(28.46,-3.14),oa,aa,22.8,6.18,9.91)]),()=>{var s;qi(a,null),a.removeFromParent();for(const l of a.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=o.value)==null||s.dispose()}}const fg="9326-4741-15-18652-9482";function dg(e){const t=[],o=[.855,.837,.781],n=[.632,.624,.595],a=[.295,.285,.255],i=[.52,.535,.516];function r(d,h,u,p,m,v,y){t.push({x:(d+h)/32,y:-(u+p)/32,z:(m+v)/2,w:(h-d)/16,h:(p-u)/16,d:v-m,color:y})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,n);for(const[d,h,u]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(d,h,9,58,.028,.111,n);for(const[p,m]of[287,242,197,151,106].map((v,y)=>[v,y])){r(d,h,p-3,p,0,1.63,n),r(d,h,p-18,p-2,1.5,1.61,o),r(d,h,p-18.7,p-18,1.47,1.65,i),r(d,h,p-3.7,p-3,1.615,1.643,a);for(const v of[d,h-1.6])r(v,v+1.6,p-18,p-3,.02,1.51,o),r(v-.25,v+1.85,p-18.7,p-18,0,1.55,i);for(let v=d+14;v<h-2;v+=14)r(v,v+.29,p-18,p-4,1.609,1.621,n);if(r(u-12,u+12,p-46,p-3,.04,1.53,o),r(u+11,u+12.6,p-45,p,1.5,1.665,i),Math.sin(m*37+h)>.26){r(h-14,h-3,p-19,p-14,1.61,1.84,[.5,.273,.185]),r(h-14.4,h-2.6,p-20,p-19,1.6,1.86,[.29,.17,.126]);for(let v=0;v<45;v++){const y=v*2.39996+m+h,g=h-13.9+v%9*1.21,x=1.65+Math.sin(y)*.67,w=v%8===0;r(g,g+.94,p-20-x*1.52,p-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(y),.32+.11*Math.cos(y),.109]),t.at(-1).tilt=y}}}r(d-1,h+1,58,62,0,1.71,n),r(d-1,h+1,57.4,59,0,1.74,a)}for(const d of[6,150,332,514,695,773]){r(d,d+1.6,7,301,.015,.133,a);for(let h=18;h<286;h+=45)r(d-.18,d+1.78,h,h+1,.012,.15,i)}const s=new G({uniforms:{daylight:j,...pe,grain:e},vertexShader:`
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
 ${ge}
 ${xe}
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
 }`}),l=new Se(new ye,s,t.length),c=.81942387,f=-.57318803;return t.forEach(({x:d,y:h,z:u,w:p,h:m,d:v,color:y},g)=>{if(l.setMatrixAt(g,new ke().set(f*p,0,c*v,-781.120387+f*d+c*u,0,m,0,29.555105+h,-c*p,0,f*v,-815.103864-c*d+f*u,0,0,0,1)),t[g].tilt!==void 0){const x=t[g].tilt,w=new ke;l.getMatrixAt(g,w);const b=new ke().makeRotationFromEuler(new Va(.87*Math.sin(x),x,.7*Math.cos(x)));w.scale(new R(1/p,1/m,1/v)).multiply(b).scale(new R(p,m,v)),l.setMatrixAt(g,w)}l.setColorAt(g,new Ie(...y))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const hg={"17-74615-37938":198,"17-74615-37939":32,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":22,"17-74619-37936":106,"17-74619-37939":216,"17-74619-37940":128,"17-74619-37943":289,"17-74620-37935":24,"17-74620-37936":80,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":74,"17-74624-37940":73,"17-74624-37942":98,"18-149234-75875":211,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1283,"9325-4740-15-18650-9481":110,"9325-4740-15-18651-9480":797,"9325-4740-15-18651-9481":2561,"9325-4741-15-18651-9482":305,"9325-4741-15-18651-9483":290,"9325-4742-15-18650-9485":528,"9325-4742-15-18651-9485":203,"9325-4743-15-18650-9486":288,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1116,"9325-4743-15-18651-9487":3050,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":113,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":97,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2129,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":293,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":44,"9326-4741-15-18652-9482":3478,"9326-4741-15-18652-9483":4995,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1035,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3550,"9326-4742-15-18652-9485":1800,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":466,"9326-4742-16-37306-18969":1542,"9326-4742-16-37306-18970":1155,"9326-4742-16-37306-18971":843,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":117,"9326-4742-17-74614-37940":202,"9326-4742-17-74614-37941":315,"9326-4742-17-74614-37942":280,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":517,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":297,"9326-4742-17-74615-37941":129,"9326-4742-17-74615-37942":269,"9326-4742-17-74615-37943":126,"9326-4742-17-74615-37944":23,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2504,"9326-4743-15-18652-9487":372,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":212,"9326-4743-16-37306-18972":231,"9326-4743-16-37306-18973":105,"9326-4743-16-37307-18973":1064,"9326-4743-17-74614-37944":217,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":198,"9326-4743-17-74615-37945":190,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2054,"9327-4740-15-18654-9481":1289,"9327-4740-15-18655-9479":75,"9327-4740-15-18655-9480":1430,"9327-4740-15-18655-9481":4473,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":156,"9327-4741-15-18654-9482":1923,"9327-4741-15-18654-9483":725,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3473,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":751,"9327-4741-16-37311-18966":124,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":216,"9327-4741-17-74622-37934":141,"9327-4741-17-74622-37935":242,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":253,"9327-4743-15-18654-9487":512,"9327-4743-15-18655-9487":198,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":357,"9327-4743-16-37309-18973":478,"9327-4743-16-37310-18973":171,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":33,"9327-4743-17-74616-37944":222,"9327-4743-17-74616-37945":213,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":295,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":334,"9327-4743-17-74619-37944":103,"9327-4743-17-74619-37945":137,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":84,"9328-4740-15-18655-9480":78,"9328-4740-15-18656-9480":849,"9328-4740-15-18656-9481":1807,"9328-4740-15-18657-9480":346,"9328-4740-15-18657-9481":2856,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1613,"9328-4741-15-18657-9483":347,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":78,"9328-4742-15-18657-9485":301,"9328-4742-16-37313-18970":300,"9328-4742-16-37313-18971":80,"9328-4742-17-74624-37940":269,"9328-4742-17-74624-37941":171,"9328-4742-17-74624-37942":260,"9328-4742-17-74625-37940":305,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":123,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":103,"9329-4744-15-18658-9488":97,"9329-4744-15-18658-9489":151},ug=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],rc=[8,16,24],Mn=608;async function pg(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),n=await new Response(o).arrayBuffer();if(n.byteLength!==4+Mn*Mn*rc.length||new DataView(n).getUint32(0,!0)!==mg(t))throw Error("Stale city sections");return new Uint8Array(n,4)}function mg(e){let t=2166136261;for(const{key:o}of e)for(const n of o)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0}function vg(e,t){const{x:o,z:n}=t.position,a=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const c=(l+.5)*2/s-1,f=(c+i[8])/i[0],d=a[0]*f-a[8],h=a[2]*f-a[10],u=1.6/Math.hypot(d,h),p=d*u,m=h*u;let v=(1<<rc.length)-1;for(let y=1;y<=470&&v;y++){const g=Math.floor((o+y*p)*.5),x=Math.floor((n+y*m)*.5);if(!(g<0||x<0||g>=Mn||x>=Mn))for(let w=0;w<rc.length;w++){if(!(v&1<<w))continue;const b=e[g+(x+w*Mn)*Mn];if(!b||(v&=~(1<<w),y<95))continue;const z=(w===0?1.95:w===1?.79:.46)*(1-.68*c*c)*(1-.00155*y);r.set(b-1,(r.get(b-1)||0)+z)}}}return r}const lc=new WeakMap;function eh(e,t){const o=e.geometry;let n=lc.get(e);if(!n){if(!t.length)return;n={material:e.material,uv:o.attributes.uv},lc.set(e,n)}o.clearGroups();const a=n.uv.count;o.index||(o.setIndex(new ie(a>65535?new Uint32Array(a):new Uint16Array(a),1).setUsage(Je)),o.setAttribute("uv",new ie(new Float32Array(a*2),2).setUsage(Je)));const i=o.index.array,r=o.attributes.uv,s=new Uint8Array(a/3),l=[n.material];for(const{group:d,material:h}of t){const u=l.length;l.push(h);for(const[p,m,v,y,g,x]of d.spans){s.fill(u,p/3,(p+m)/3);for(let w=p;w<p+m;w++)r.setXY(w,n.uv.getX(w)*v+g,n.uv.getY(w)*y+x)}}const c=new Uint32Array(l.length);for(const d of s)c[d]+=3;let f=0;c.forEach((d,h)=>{d&&o.addGroup(f,d,h),c[h]=f,f+=d});for(let d=0;d<a;d+=3){const h=s[d/3],u=c[h];if(i[u]=d,i[u+1]=d+1,i[u+2]=d+2,c[h]+=3,!h)for(let p=d;p<d+3;p++)r.setXY(p,n.uv.getX(p),n.uv.getY(p))}r.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?l:n.material}const bi=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])bi.push({x:t,y:e,ray:new zu,hit:null,d:0});const fi=new so,z2=new R;function gg(e,t,o,n=105){const a=t.position;for(const i of bi)i.ray.origin.copy(a),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(a).normalize(),i.hit=null,i.d=n;for(const i of e){i.score=0;for(const r of i.group.spans)if(fi.min.fromArray(r,6),fi.max.fromArray(r,9),!(!o.intersectsBox(fi)||fi.distanceToPoint(a)>n))for(const s of bi){if(!s.ray.intersectBox(fi,z2))continue;const l=z2.distanceTo(a);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of bi)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of bi)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function th(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function xg(e,t){eh(e,t.filter(o=>o.material))}function yg(e,t){var n,a;g3(e);const o=e.userData.wallGroups;if(o){eh(e,[]);for(const i of o)i.wanted=!1,(n=t==null?void 0:t.residentWalls)==null||n.delete(i),(a=t==null?void 0:t.wantedWalls)==null||a.delete(i),i.material&&th(i);delete e.userData.wallGroups}}async function oh(e,t){const o=await we("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function ah(e,t){y3(e.residentWalls,e.wantedWalls,o=>{th(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)xg(o,o.userData.wallGroups)}async function wg(e,t,o){var l;const n=await(await oh(e.group.key+".webp",t)).blob();if(!e.wanted)return;const a=await Ro(n,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await et(),!e.wanted||t.controller.signal.aborted){a.close();return}const i=new Bt(a);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=lc.get(r))==null?void 0:l.material)??r.material;e.material=new G({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),ah(t,new Set([r]))}function bg(e,t,o,n,a){if(!n||!a)return;const i=d=>{const h=d.geometry;return h.boundingBox||h.computeBoundingBox(),Math.max(o,h.boundingBox.distanceToPoint(n.position))},r=n.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(d=>i(d)<=s+1))return;e.requestedWalls=!0,oh(e.blockPhotos?"blocks.json":"index.json",e).then(d=>d.json()).then(d=>{e.wallIndex=d}).catch(d=>{e.controller.signal.aborted||console.warn("Native wall unavailable",d)});return}const l=[];for(const d of e.active.values()){const h=e.wallIndex[d.name];if(h){if(e.blockPhotos||x3(d,i(d)),!d.userData.wallGroups){const u=d.geometry.attributes.position.count;if(!h.every(p=>p.spans.every(([m,v])=>m>=0&&v>0&&m+v<=u&&m%3===0&&v%3===0)))continue;d.userData.wallGroups=h.map(p=>({mesh:d,group:p}))}for(const u of d.userData.wallGroups)u.failed||l.push(u)}}if(!l.length)return;const c=o<s+23?gg(l,n,a,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(c),e.residentWalls=new Set;for(const d of l)d.wanted=e.wantedWalls.has(d),d.material&&e.residentWalls.add(d);if(ah(e,new Set),e.wallBusy)return;const f=c.find(d=>!d.material);f&&(e.wallBusy=!0,wg(f,e,t).catch(d=>{e.controller.signal.aborted||(f.failed=!0,console.warn("Native wall unavailable",d))}).finally(()=>{e.wallBusy=!1}))}function n1(e,t,o){var a;ra();const n=e.city.map(()=>[]);for(const i of t.active.keys())for(const[r,s,l]of i.ranges)n[r].push([s,s+l]);for(let i=0;i<n.length;i++){if(o&&!o.has(i))continue;const r=e.city[i].geometry;if(!n[i].length&&!r.userData.original)continue;const s=(a=r.userData).original??(a.original=r.index.array.slice()),l=n[i].sort((d,h)=>d[0]-h[0]);r.userData.hidden=l;let c=0,f=0;for(const d of l){const[h,u]=d;r.index.array.set(s.subarray(f,h),c),c+=h-f,d[2]=c,f=u}r.index.array.set(s.subarray(f),c),c+=s.length-f,r.index.needsUpdate=!0,r.setDrawRange(0,c)}}function nh(e,t){var a,i;yg(e,t),(i=(a=e.userData).releaseShop)==null||i.call(a);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const n=e.material.uniforms.photo.value;n.image.close(),n.dispose(),e.material.dispose()}function ih(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,t.controller.abort();for(const o of t.active.values())nh(o,t);t.active.clear(),n1(e,t)}}async function d0(e,t){const o=await we("/city/detail/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(12e3)])});if(!o.ok)throw Error(e+" HTTP "+o.status);return o}function sh(e,t){y3(e.active,e.wanted,o=>{nh(e.active.get(o),e),e.active.delete(o);for(const[n]of o.ranges)t.add(n)})}async function Mg(e,t,o,n){var s;const a=zg(e,t,o,n),i=o.key===r3?Jd():void 0;let r;try{r=await a}finally{r!=null&&r.prepared.bookshop||(s=i==null?void 0:i.ink.value)==null||s.dispose()}r&&kg(e,t,o,r,i)}async function zg(e,t,o,n){const[a,i]=await Promise.all([d0(o.key+".bin",t).then(c=>c.blob()),d0(o.key+".webp",t).then(c=>c.blob())]);if(!a.size||a.size%60)throw Error("Invalid city detail page");if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:r,mesh:s}=await Ro(i,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:a,key:o.key,centre:e.key==="9327-4742"});if(await et(),!t.wanted.has(o)||t.controller.signal.aborted){r.close();return}const l=new Bt(r);if(l.flipY=!1,l.anisotropy=4,l.needsUpdate=!0,!(n&&r.width>=2048&&!await ud(n,l,t.controller.signal,()=>t.wanted.has(o))))return{prepared:s,photo:l}}function kg(e,t,o,{prepared:n,photo:a},i){const r=new J,{vertices:s,bookshop:l,normals:c,min:f,max:d,center:h,radius:u}=n,p=new S0(s,5);r.setAttribute("position",new $e(p,3,0)),r.setAttribute("uv",new $e(p,2,3)),r.setAttribute("normal",new ie(c,3)),r.boundingBox=new so(new R(...f),new R(...d)),r.boundingSphere=new tt(new R(...h),u);const m=e.city[0].material,v=new G({uniforms:{...m.uniforms,roofLimit:{value:d[1]},photo:{value:a}},side:m.side,defines:m.defines,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader}),y=new fe(r,v);if(T0(y,n.boxes),y.layers.enable(1),y.name=o.key,l&&(y.userData.releaseShop=cg(y,m.uniforms.grain,i)),o.key===fg){const x=dg(m.uniforms.grain);y.userData.balconies=x,y.add(x)}t.active.set(o,y),e.group.add(y);const g=new Set(o.ranges.map(([x])=>x));sh(t,g),n1(e,t,g)}const Sg=new Set(ug);function Ag(e){Lu();const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return d0(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(n=>n.ranges.every(([a,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[a])==null?void 0:s.geometry.index.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const tn=new so,di=new R;function Pg(e,t,o,n,a,i,r){var z;if(!((z=e.city)!=null&&z.length))return;const s=e.key==="9327-4742",l=s?390:480,c=t-(e.x??0)*1216,f=o-(e.y??0)*1216,d=Math.hypot(Math.max(-c,c-1216,0),Math.max(-f,f-1216,0));if(n>l+100&&d<340&&L0())return;if(n>l+100||d>190){ih(e);return}if(!e.detailPhotos&&(n>l||d>155))return;const h=e.detailPhotos||Ag(e);if(!h.pages)return;const u=[],p=a==null?void 0:a.position,m=s&&p&&i&&n<120&&p.y<22&&Math.abs(a.matrixWorld.elements[9])<.32&&t>550&&o>670;m&&!h.sectionsRequested&&(h.sectionsRequested=!0,d0("sections.bin",h).then(M=>pg(M,h.pages)).then(M=>{h.sections=M}).catch(()=>{h.controller.signal.aborted||console.warn("Using distance-based city detail")}));const v=m&&h.sections?vg(h.sections,a):null;let y=0;if(a&&i&&n>112&&a.position.y>38){const M=a.position;di.set(0,-.93,.5).unproject(a).sub(M),di.y<0&&(di.multiplyScalar((22-M.y)/di.y).add(M),y=Le.smoothstep(n,112,175)*(1-Le.smoothstep(M.y,142,250)))}for(const[M,S]of h.pages.entries()){if(h.failed.has(S))continue;const[A,k,P,T]=S.bounds,C=Math.hypot(Math.max(A-t,0,t-P),Math.max(k-o,0,o-T)),I=h.active.has(S)?32:0,_=(v==null?void 0:v.get(M))||0;if(_>=3){const D=1+.64*(1-Le.smoothstep(Math.min(P-A,T-k),55,138));u.push({score:-130-_*11*D-I,page:S})}else if(C-I<225){let D=0;if(a&&i&&n<175&&(tn.min.set(A,-2,k),tn.max.set(P,60,T),i.intersectsBox(tn))){const B=a.matrixWorld.elements,O=t-B[8]*132,se=o-B[10]*132,te=Math.hypot(Math.max(A-O,0,O-P),Math.max(k-se,0,se-T));D=(1-Le.smoothstep(n,60,175))*(67+Math.max(0,157-te)*1.32)}if(y>0&&(tn.min.set(A,0,k),tn.max.set(P,48,T),i.intersectsBox(tn))){const{x:B,z:O}=di,se=Math.hypot(Math.max(A-B,0,B-P),Math.max(k-O,0,O-T));D+=y*166*(1-Le.smoothstep(se,0,72))}const F=s?0:105*(1-Le.smoothstep(Math.min(P-A,T-k),10,105)),E=Math.hypot((A+P)*.5-t,(k+T)*.5-o);u.push({score:C-I+E*.15-D+F,page:S})}}const g=s?e.compact?2:4:e.compact||d>0?1:2,x=u.sort((M,S)=>M.score-S.score).slice(0,g);h.wanted=new Set(x.map(M=>M.page));const w=new Set;if(sh(h,w),w.size&&n1(e,h,w),!s&&!h.blockPhotos){for(const M of h.active.values())if(Sg.has(M.name)){h.blockPhotos=!0;break}}if((s||h.blockPhotos)&&bg(h,e.compact,n,a,i),p)for(const M of h.active.values())hg[M.name]&&(M.geometry.boundingBox||M.geometry.computeBoundingBox(),x3(M,Math.max(n,M.geometry.boundingBox.distanceToPoint(p)),p));if(h.loading)return;const b=x.find(M=>!h.active.has(M.page));b&&(h.loading=!0,Mg(e,h,b.page,r).catch(M=>{h.controller.signal.aborted||(h.failed.add(b.page),console.warn("Using base municipal detail",M))}).finally(()=>{h.loading=!1}))}const Cg=`
varying vec3 world,faceNormal;
varying vec2 st;
void main(){
 world=position;faceNormal=normal;
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Tg=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,aerial,copperRoof,grain;
uniform vec2 origin;
uniform bool daylight;
varying vec3 world,faceNormal;
varying vec2 st;
${xe}
${ge}
${us}
${yv}
${Qv}
${Ov}
${Wv}
#ifdef WEST_OFFICES
${Du}
#endif
void main(){
 vec3 eye=cameraPosition-world;
 vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
 vec3 view=normalize(eye);
 // All triangles in this draw lie below roofLimit. Above this altitude
 // the pane, grain, microcontrast and roof-detail weights are exactly zero.
 bool farAtlas=cameraPosition.y>roofLimit+626.;
 vec3 albedo=texture2D(photo,st).rgb;
 float luma=dot(albedo,vec3(.26,.65,.09));
 float vertical=1.-smoothstep(.15,.55,abs(n.y));
 vec2 coord=(world.xz-origin+1.6*n.xz)/1216.;
 float blocker=textureLod(horizon,coord,0.).r*255.;
 float openSky=smoothstep(-1.5,2.,world.y+2.-blocker);
 // Back-facing surfaces cannot receive direct sun. Skip all four depth taps.
 float sun=max(dot(n,sunVector),0.);
 if(sun>0.)sun*=.04+.96*exposureAt(world,n,openSky);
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
   // The two ends of the wall/roof blend need only one atlas. Explicit
   // gradients above keep the same filtering at a sloping roof boundary.
   vec4 face=vec4(0.);
   if(vertical>0.)face=textureGrad(facades,(offset+.015+.97*fract(tile))*.5,dx*.485,dy*.485);
   lamp=face.a*vertical;
   float warm=smoothstep(.22,.49,face.r-face.b)*smoothstep(.32,.54,face.g);
   vec3 facade=daylight?mix(face.rgb*1.12+.085,vec3(.25,.36,.44),max(face.a,warm*.92)):face.rgb;
   vec3 roofing=mix(vec3(.37,.39,.395),vec3(.32,.425,.416),seed*.25);
   vec2 uv=(world.xz-origin)/1216.;
   vec4 ortho=vec4(0.);
   if(n.y>.15)ortho=textureGrad(aerial,vec2(uv.x,1.-uv.y),gx*vec2(1.,-1.)/1216.,gy*vec2(1.,-1.)/1216.);
   roofing=mix(roofing,ortho.rgb*1.08+.03,ortho.a*.92*smoothstep(.15,.55,n.y));
   albedo=mix(roofing,facade,vertical);
   luma=dot(albedo,vec3(.26,.65,.09));
 }
 // The city survey contains baked afternoon shadows. Rebalance the
 // darker exposures before the current sun and street lights are applied.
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
 // Compare the brightness within a pane with a larger neighbourhood
 // in metres. A bias on the pixel footprint collapses to level zero
 // when the camera is close enough to magnify the photograph.
 vec2 texels=vec2(textureSize(photo,0));
 vec2 du=dFdx(st)*texels,dv=dFdy(st)*texels;
 float texelArea=abs(du.x*dv.y-du.y*dv.x);
 float surfaceArea=max(.0000001,length(cross(dFdx(world),dFdy(world))));
 float metre=.5*log2(max(1.,texelArea/surfaceArea));
 nearWall=vertical*(1.-smoothstep(80.,225.,length(eye)));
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
}`;function i1(e){const t=new Bt(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function Ig(e,t,o,n){if(!t)return;let a=0;for(const i of e){if(await et(n&&i.small?48:125),!o())return;i.photo??(i.photo=i1(i.bitmap)),t.initTexture(i.photo),n==null||n(a++)}}function cc(e,t){const o=["grill","palace","frontage","lattice"][t];if(e[o])return;const n=e.ground.material.uniforms.grain,a=[ag,Sv,ig,Lv][t](n);return e[o]=a,e.group.add(a),a}function Lr(e,t,o,n){if(e.key==="9327-4742"&&(e.copper=fa("/roofs/kaivokatu.jpg",!1,null,8),!e.bindings))for(let a=0;a<4;a++)cc(e,a);e.key==="9325-4744"&&(e.terminalFrame=Kv(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=$v(),e.group.add(e.jetty),e.church=Xv(),e.group.add(e.church));for(const a of t)a.photo??(a.photo=i1(a.bitmap));e.city=t.map(({vertices:a,indices:i,boxes:r,blob:s,small:l,normals:c,min:f,max:d,center:h,radius:u,photo:p},m)=>{const v=new J;v.setIndex(new ie(i,1).setUsage(Je)),v.setDrawRange(0,i.length);const y=new S0(a,5);v.setAttribute("position",new $e(y,3,0)),v.setAttribute("uv",new $e(y,2,3)),v.setAttribute("normal",new ie(c,4,!0)),v.boundingBox=new so(new R(...f),new R(...d)),v.boundingSphere=new tt(new R(...h),u);const g=new G({defines:e.key==="9327-4742"?{WEST_OFFICES:1}:e.church?{SUOMENLINNA:1}:/^932[56]-474[34]$/.test(e.key)?{WEST_TERMINAL:1}:{},vertexShader:Cg,fragmentShader:Tg,side:Oe,uniforms:{daylight:j,...Wa,...pe,...xv,roofLimit:{value:d[1]},photo:{value:p},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:n},aerial:e.ground.material.uniforms.aerial,horizon:{value:o},origin:{value:new Ht(e.x*1216,e.y*1216)}}}),x=new fe(v,g);return x.layers.enable(1),T0(x,r),x.userData.source=s,l&&(x.userData.upgrade="/city/base/"+e.key+"-"+m+".webp"),x.userData.original="/city/"+e.key+"-"+m+".webp",e.group.add(x),x})}function rh(e){var t,o,n;tg(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),ih(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const a of e.city||[]){(n=a.userData.fetch)==null||n.abort(),a.userData.source=null,a.userData.full=null;const i=a.material.uniforms.photo.value;i.image.close(),i.dispose(),a.geometry.dispose(),a.material.dispose()}}let pl=0;function _g(e,t,o,n,a,i,r){if(!e.city)return;eg(e),e.grill&&Math.hypot(t-219.56,o-399.54,n)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,n)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,n)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,n)<1200),e.lattice&&(e.lattice.visible=n<590&&Math.hypot(t-152,o-463)<575),Pg(e,t,o,n,a,i,r);const s=e.compact?1024:2048;for(const l of e.city){if(pl>=2)return;const{min:c,max:f}=l.geometry.boundingBox,d=Math.hypot(Math.max(c.x-t,t-f.x,0),Math.max(c.z-o,o-f.z,0),n*.6),h=l.material.uniforms.photo,u=d<440?s:d>690?s/2:h.value.image.width;if(u<h.value.image.width&&n>720&&Math.max(c.x-t,t-f.x,c.z-o,o-f.z)<440&&L0())continue;const p=l.userData;if(p.loading||u===h.value.image.width||!p.source)continue;p.loading=!0,pl++;const m=u===1024&&p.upgrade?we(p.upgrade,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}).then(v=>(p.source&&(p.source=v,p.upgrade=null),v)):u<=1024?p.source:p.full??(p.full=we(p.original,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}));Promise.resolve(m).then(v=>Ro(v,{resizeWidth:u,resizeQuality:"high"})).then(async v=>{if(await et(),!p.source){v.close();return}const y=i1(v);if(r&&v.width>=2048&&!await ud(r,y,p.fetch.signal,()=>!!p.source))return;const g=h.value;h.value=y,g.image.close(),g.dispose()}).catch(()=>{p.source=null}).finally(()=>{pl--,p.loading=!1})}}const k2=new Fo,Lg=new ke,er=new R,hn=6,S2=1216/hn;function Fg(e,t,o){const n=new Uint8Array(e.count),a=new Array(hn*hn),i=e.instanceMatrix;for(let h=0;h<e.count;h++){er.fromArray(i.array,16*h+12);const u=Math.max(0,Math.min(hn-1,Math.floor((er.x+608)/S2))),p=Math.max(0,Math.min(hn-1,Math.floor((er.z+608)/S2))),m=n[h]=u+hn*p;(a[m]??(a[m]=new so)).expandByPoint(er.add(t))}for(const h of a)h==null||h.expandByScalar(32);const r=new Uint8Array(a.length),s=new Se(e.geometry,e.material,0);s.instanceMatrix=o.instanceMatrix,s.instanceColor=o.instanceColor;let l=-1;s.boundingSphere=e.boundingSphere,s.onBeforeRender=e.onBeforeRender,s.visible=!1,s.count=0;let c=-1;function f(h){h.clearUpdateRanges(),h.addUpdateRange(0,s.count*h.itemSize),h.needsUpdate=!0}function d(h){k2.setFromProjectionMatrix(Lg.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let u=l!==s.instanceMatrix.version,p=!0,m=!1;for(let y=0;y<a.length;y++){const g=a[y];if(!g)continue;const x=k2.intersectsBox(g)&&g.distanceToPoint(h.position)<1601;x?m=!0:p=!1,r[y]!==+x&&(u=!0),r[y]=+x}if(e.visible=p,s.visible=m&&!p,!s.visible||!u&&c===e.instanceColor.version)return;c=e.instanceColor.version;let v=0;for(let y=0;y<n.length;y++)r[n[y]]&&(u&&s.instanceMatrix.copyAt(v,i,y),s.instanceColor.copyAt(v++,e.instanceColor,y));s.count=v,u&&f(s.instanceMatrix),l=s.instanceMatrix.version,f(s.instanceColor)}return{partial:s,update:d}}function Rg(){const e=[],t=[],o=[],n=[],a=new R(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(h,u,p,m){e.push(h.x,h.y,h.z),t.push(u.x,u.y,u.z),o.push(p,m)}function l(h,u){let p=new R(0,0,1),m=0;for(let v=0;v<h.length;v++){const[y,g]=h[v],x=h[Math.min(h.length-1,v+1)][0].clone().sub(h[Math.max(0,v-1)][0]).normalize();p.addScaledVector(x,-p.dot(x)).normalize();const w=x.clone().cross(p);v&&(m+=y.distanceTo(h[v-1][0]));const b=e.length/3;for(let z=0;z<=u;z++){const M=2*Math.PI*z/u,S=p.clone().multiplyScalar(Math.cos(M)).addScaledVector(w,Math.sin(M)),A=h===f?[.083,.062,.015][v]??0:0,k=5*M+.48*Math.sin(2*M)+.22*v,P=.5+.5*Math.cos(k),T=g*(1+.095*Math.sin(3*M+.42*v))+A*P*P,C=S.clone();if(A){const I=A*P*Math.sin(k)*3/T;C.addScaledVector(p,-Math.sin(M)*I).addScaledVector(w,Math.cos(M)*I).addScaledVector(x,.23+.31*P).normalize()}if(s(y.clone().addScaledVector(S,T),C,-2+z/u,m*1.6),z&&v){const I=b+z,_=I-u-1;n.push(_-1,_,I,I,I-1,_-1)}}}}function c(h,u,p,m){const v=e.length/3,y=u.clone().sub(h).normalize(),g=y.clone().cross(a).normalize().applyAxisAngle(y,m);for(const x of[0,.5,1]){const w=h.clone().lerp(u,x);w.y+=.043*Math.sin(Math.PI*x);for(const b of[0,1]){const z=w.clone().addScaledVector(g,(b-.5)*p),M=z.clone().addScaledVector(y,.23).addScaledVector(g,(b-.5)*.49).normalize();s(z,M,b,x)}}for(const x of[v,v+2])n.push(x,x+1,x+2,x+1,x+3,x+2)}const f=[];for(const[h,u,p,m]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])f.push([new R(h,u,p),m]);l(f,20);for(let h=0;h<17;h++){const u=h/17,p=h*2.39996+.28*r(),m=new R(Math.cos(p),0,Math.sin(p)),v=m.clone().cross(a),y=f[4+Math.floor(u*4)][0].clone(),g=.56*Math.sqrt(1-u*u)+r()*.13,x=y.clone().addScaledVector(m,g*.32).addScaledVector(v,.14*r()-.07),w=m.clone().multiplyScalar(g).addScaledVector(v,.17*r()-.085);w.y=-.32+.98*u+.17*r(),x.y=Math.max(y.y+.055,w.y-.16);const b=x.clone().lerp(w,.58).addScaledVector(v,.11*r()-.055);b.y+=.09*r()-.045,l([[y,.023-.012*u],[x,.018-.008*u],[b,.011],[w,.004]],5);for(let M=0;M<4;M++){const S=M%2===0?1:-1,A=M<2?x:b,k=A.clone().lerp(w,.58).addScaledVector(v,S*(.13+.14*r()));k.y+=.22*r()-.054,l([[A,.009],[k,.0025]],3);const P=k.clone().addScaledVector(m,.26+.22*r()).addScaledVector(v,.14*S);P.y+=.36*r()-.09;const T=A.clone().lerp(k,.38),C=r()*Math.PI;c(T,P,.45+.26*r(),C),P.y+=.14,c(T,P,.44+.15*r(),C+1.45)}const z=w.clone().addScaledVector(m,.22);z.y+=.25,c(b,z,.48,p),c(b,z,.48,p+1.55)}const d=new J;for(const[h,u,p]of[["position",e,3],["normal",t,3],["uv",o,2]])d.setAttribute(h,new $(u,p));return d.setIndex(n),d.computeBoundingSphere(),d}function Dg(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const n=()=>(o=o*16807%2147483647)/2147483647;function a(r,s,l,c,f){t.strokeStyle="rgb(78,100,0)",t.lineWidth=f,t.beginPath(),t.moveTo(r,s),t.lineTo(l,c),t.stroke()}a(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,c=256+s*(89+115*n())*(.62+.38*Math.sin(r/18*Math.PI)),f=Math.max(51,l-62-95*n());a(252,l,c,f,2.4);for(let d=0;d<16;d++){const h=.14+.85*n(),u=252+(c-252)*h,p=l+(f-l)*h,m=(d%2?1:-1)*n()*1.34,v=Math.atan2(f-l,c-252)+m,y=19+25*n(),g=y*(.23+.14*n()),x=90+89*n()+37*h;t.save(),t.translate(u,p),t.rotate(v);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,g*w,y*.46,g*w,y,0),t.closePath(),t.fillStyle="rgb("+Math.round(x+w*24)+","+Math.round(128+w*85*Math.cos(v))+",255)",t.fill();t.restore()}}const i=new to(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const lh=new H2().load("/bough.png");lh.premultiplyAlpha=!0;const ch={value:null};let A2=!1;function Eg(){A2||(A2=!0,fa("/bark.webp",!0,e=>{e.wrapS=e.wrapT=To,e.anisotropy=4,ch.value=e,Di.uniforms.hasBark.value=!0}))}function fh(e){const t=[],o=[],n=[];function a(s,l,c,f,d){const h=t.length/3;for(const[u,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,l,c),o.push(u,p,f,d);n.push(h,h+1,h+2,h,h+2,h+3)}function i(s,l,c,f){const d=t.length/3,h=l.clone().sub(s).normalize(),u=h.clone().cross(new R(1,0,0)).normalize(),p=h.clone().cross(u);for(let m=0;m<5;m++){const v=m*Math.PI*.4,y=u.clone().multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v));for(const[w,b]of[[s,c],[l,f]])t.push(...w.clone().addScaledVector(y,b).toArray()),o.push(y.x,y.z,-1,0);const g=d+m*2,x=d+(m+1)%5*2;n.push(g,x,x+1,g,x+1,g+1)}}if(e){i(new R(0,-1.23,0),new R(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new R(.01,-.86+s*.093,.012),new R(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,c=(s+.5)/15,f=.65*Math.sqrt(4*c*(1-c));a(Math.cos(l)*f,(c-.5)*1.27,Math.sin(l)*f,.458+.123*Math.sin(s*7.23),l)}a(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,c=(s+.5)/4,f=.44*Math.sqrt(4*c*(1-c));a(Math.cos(l)*f,(c-.5)*.88,Math.sin(l)*f,.89,-1-l)}a(0,0,0,.82,-1.39)}const r=new J;return r.setAttribute("position",new $(t,3)),r.setAttribute("cluster",new $(o,4)),r.setIndex(n),r.boundingSphere=new tt(new R,1.42),r}const dh=`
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
`;let hh;const s1={value:null},Ug=C0(()=>{hh=Rg()}),jg=C0(()=>{s1.value=Dg()}),En=Ve()?53:91,Di=new G({uniforms:{daylight:j,waveTime:Ge,...pe,leaves:s1,bark:ch,hasBark:{value:!1}},side:Oe,alphaToCoverage:!0,vertexShader:`
    uniform bool daylight;
    uniform float waveTime;
    ${dh}
    ${ge}
    ${xe}
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      mat4 placement=modelMatrix*instanceMatrix;
      vec3 center=placement[3].xyz;
      detail=1.-smoothstep(${En-30}.,${En}.,distance(cameraPosition,center));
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
    }`});function qg(e,t,o,n){const a=Math.min(t.count,En<60?64:128),i=new Se(hh,Di,a);i.setColorAt(0,new Ie),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Ie,s=new ke,l=En+23,c=40,f=new R(1/0,0,0),d=new Uint32Array(t.count),h=new Uint32Array(a),u=[];let p=0;const m=t.instanceMatrix.array;let v,y,g;function x(b){const z=16*b;return(m[z+12]-v)**2+(m[z+13]-y)**2+(m[z+14]-g)**2}function w(b,z){return x(b)-x(z)}return e.add(i),b=>{if(v=b.position.x-o-608,y=b.position.y,g=b.position.z-n-608,u.length=0,y<l+95&&Math.abs(v)<608+l&&Math.abs(g)<608+l){if(f.distanceToSquared(b.position)>=c*c){f.copy(b.position),p=0;for(let M=0;M<t.count;M++)x(M)<(l+c+1)**2&&(d[p++]=M)}for(let M=0;M<p;M++){const S=d[M];x(S)<l*l&&u.push(S)}u.length>a&&(u.sort(w),u.length=a)}if(i.count===u.length){let M=0;for(;M<u.length&&u[M]===h[M];)M++;if(M===u.length)return}const z=t.instanceColor;for(let M=0;M<i.count;M++){const S=h[M];z.setX(S,z.getX(S)-1)}h.set(u),i.count=u.length,i.visible=i.count>0;for(let M=0;M<u.length;M++){const S=u[M];t.getMatrixAt(S,s),t.getColorAt(S,r),i.setMatrixAt(M,s),i.setColorAt(M,r),z.setX(S,r.r+1)}z.needsUpdate=!0,i.count&&(Eg(),i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}}const r1=293,Vg=fh(!0),Bg=fh(!1),Ho=new G({uniforms:{daylight:j,waveTime:Ge,...pe,bough:{value:lh}},alphaToCoverage:!0,vertexShader:`
    attribute vec4 cluster;
    uniform float waveTime;
    ${dh}
    ${ge}
    uniform bool daylight;
    varying vec4 offset;
    varying vec3 tint;
    varying vec3 growth;
    varying float wood,coverage;
    varying vec2 turn;
    ${xe}
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      float keep=instanceColor.r>1.?smoothstep(${En-30}.,${En}.,distance(cameraPosition,center)):1.;
      float rangeToTree=distance(cameraPosition,center);
      float coarse=smoothstep(181.,${r1}.,rangeToTree);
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
    }`});function uh(e){var t;Ho.userData.checked||(Ho.userData.checked=!0,!e.sceneSamples&&!((t=e.getContext().getContextAttributes())!=null&&t.antialias)&&(Di.alphaToCoverage=!1,Di.defines={CUTOUT:1},Di.needsUpdate=!0,Ho.alphaToCoverage=!1,Ho.transparent=!0,Ho.depthWrite=!1,Ho.needsUpdate=!0))}const Ng=new ze(1,1).rotateX(-Math.PI/2),Wg=new G({uniforms:{daylight:j,...pe,foliage:s1,waveTime:Ge},transparent:!0,depthWrite:!1,vertexShader:`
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
 ${ge}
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
 }`});function $g(e,t,o){const a=new R(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage(Je),e.instanceColor=new ft(new Float32Array(t.count*3),3).setUsage(Je);let r=-1,s=-1;return l=>{if(s!==e.instanceMatrix.version||l.distanceToSquared(a)>=1600){a.copy(l);const c=t.instanceMatrix,f=l.x-o.x,d=l.z-o.z;e.count=0;for(let h=0;h<t.count;h++){const u=h*16;(c.array[u+12]-f)**2+(c.array[u+13]-l.y)**2+(c.array[u+14]-d)**2>(r1+40+1)**2||(i[e.count]=h,e.instanceMatrix.copyAt(e.count++,c,h))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,s=e.instanceMatrix.version,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let c=0;c<e.count;c++)e.instanceColor.copyAt(c,t.instanceColor,i[c]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function ph(e,t,o,n,a,i,r){Ug(),jg();const[s,l]=t.split("-").map(Number),c=(s-9327)*1216,f=(l-4742)*1216,d=new Ln,h=new Ie,u=new Se(Bg,Ho,o.length/5),p=new so;for(let S=0;S<o.length;S+=5){const A=o[S],k=o[S+1],P=o[S+2],T=o[S+3],C=o[S+4],I=(A*17+k*5)%31/31,F=[4,12,15,17,18].includes(C)?[.119,.236,.192]:C===1||C===3||C===6?[.214,.307,.176]:[.202,.292,.179],E=a[S/5]/255,B=.69+.31*E,O=.023*Math.sin(A*1.81+k*.45);d.position.set(A-608,Y(c+A,f+k)+T*1.143,k-608),p.expandByPoint(d.position),d.scale.set(P,T,P),d.rotation.y=S,d.updateMatrix(),u.setMatrixAt(S/5,d.matrix),u.setColorAt(S/5,h.setRGB((F[0]+.06*I+O)*B,i[S/5]+(F[1]+.027*I+O*.6)*B,C+(F[2]-.018*I-O*.58)*(.85+.15*E)))}const m=new Se(Vg,Ho,u.count),v=new Se(Ng,Wg,0);v.count=u.count,v.instanceMatrix=u.instanceMatrix;for(let S=0;S<o.length;S+=5){const A=c+o[S],k=f+o[S+1];v.setColorAt(S/5,h.setRGB((Y(A+2,k)-Y(A-2,k))*.25,(Y(A,k+2)-Y(A,k-2))*.25,n[S/5]??0))}v.frustumCulled=!1;const y=new Jt;y.add(m,v),u.boundingSphere=p.getBoundingSphere(new tt),u.boundingSphere.radius+=32,m.boundingSphere=u.boundingSphere,m.onBeforeRender=u.onBeforeRender=uh,r==null||r(u);const g=new z0;g.add(y,u),p.translate(new R(c+608,0,f+608)),g.position.set(c+608,0,f+608),e.add(g);const x=pv(g,u),w=$g(m,u,g.position),b=Ve()&&Fg(u,g.position,m);b&&g.add(b.partial);let z;const M=qg(y,u,c,f);return g.update=S=>{const A=p.distanceToPoint(S.position);y.visible=A<r1+1,u.visible=A<1601,b&&(b.partial.visible=!1,!y.visible&&u.visible&&S===z&&b.update(S)),y.visible&&(w(S.position),v.visible=A<245)},S=>{z=S,x.visible=S.position.distanceToSquared(g.position)<2150*2150,M(S)}}let mh=[];const ee=1216,as=(e,t)=>[(t/360*16384+8192-9327)*ee,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*ee],vs=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;st=uv;
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
}`,gs=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${xe}
${ge}
#ifdef STATION
${Av}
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
}`,Da=o4(),Gg=new G({uniforms:{daylight:j,facades:{value:Da},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+vs.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:gs+`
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
}`});function P2(e,t){const o=a1(ee*8,Rn,!0),n=D4(e,t),a=o.getAttribute("position");return gh(o,a,n,ee*8),{geo:o,trim:rv(o,n,Rn,ee*8)}}const Og=(()=>{const e=new Uint8Array(65536);let t=317;for(let n=0;n<e.length;n++)t=t*16807%2147483647,e[n]=t>>>23;const o=new io(e,256,256,Bn);return o.wrapS=o.wrapT=To,o.generateMipmaps=!0,o.magFilter=Lt,o.minFilter=Nn,o.needsUpdate=!0,{value:o}})();function vh([e,t,o,n]){return new tt(new R(e,t,o),n)}function Hg(e,t,o,n,a){const i=new S0(t,6),r=new J;r.setAttribute("position",new $e(i,3,0)),r.setIndex(new ie(o,1)),r.boundingSphere=vh(n),r.setAttribute("lane",new $e(i,3,3));const s=new G({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:Oe,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+vs.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:gs+`
 varying float halfWidth;
 uniform sampler2D base;
 uniform sampler2D grain;
 ${Xc}
 ${Nc}
 ${dd}
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${D3(e.key,!0)}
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
 }`}),l=new fe(r,s);l.renderOrder=1,l.position.copy(e.ground.position),e.group.add(l),T0(l,a),e.street=l}let C2;function gh(e,t,o,n){let a=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),a=Math.min(a,s),i=Math.max(i,s)}e.boundingSphere=new tt(new R(n/2,(a+i)/2,n/2),Math.hypot(n,n,i-a)/2+.001)}function Xg(e,t){C2??(C2=a1(ee,Fe));const o=C2.clone(),n=o.getAttribute("position");return gh(o,n,e,ee),o.setAttribute("normal",new ie(t,3)),o}function fc(e,t,o){const{key:n,x:a,y:i,group:r}=e,s=t.tracks;if(e.tex=o,t.marketLight){const c=new io(t.marketLight,1280,512,O2);c.generateMipmaps=!0,c.minFilter=Nn,c.magFilter=Lt,c.needsUpdate=!0,e.marketLight=c}e.sun=new Bt(t.sun),e.sun.anisotropy=4,e.sun.needsUpdate=!0,o.anisotropy=4;const l=new fe(Xg(e.grid,t.groundNormals),new G({defines:n==="9327-4742"?{STATION:1,...s&&t.horizon&&t.landmarks&&t.parts.length?{ENTRIES:1}:{}}:n==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+vs.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:j,grain:Og,...Hc,...na,waveTime:Ge,...Pa,...kn,...wr,...pe,marketLight:{value:e.marketLight??null},aerial:Zc(),base:{value:j.value?e.sun:o}},fragmentShader:gs+`
 uniform sampler2D base;
 uniform sampler2D grain;
 ${Xc}
 ${Nc}
 ${n4}
 ${dd}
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
 ${Sp}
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
   ${im}
   float fade=1.-smoothstep(0.,2.8,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
   c=mix(c,paving,fade);
 }
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
 if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
 if(coachCount>0)c=roadResponse(c,eyeVector,vec2(soil,field)*.045,.14,exposure);
 gl_FragColor=atmosphere(c);
 }`}));l.onBeforeRender=lv(l.geometry,e.grid,Fe,ee),l.position.set(a*ee,0,i*ee),l.renderOrder=.5,e.ground=l,r.add(l),t.road.length&&Hg(e,t.road,t.roadIndex,t.roadBounds,t.roadBoxes)}function Fr(e,t){const o=new io(t.horizon,608,608,Bn);return o.minFilter=o.magFilter=Lt,o.needsUpdate=!0,e.shadow=o,o}function Yg(e,t,o,n){const{key:a,x:i,y:r}=t;t.range<1600&&(ra(),R5());const{tracks:s,grove:l,lamps:c}=o;s&&(mh=s),o.poles&&(h0??(h0=o.poles));const f=t.group??(t.group=new Jt);e.add(f),Ud(a,i,r,c),ld(t,o.walks,o.people),Gd(t,o.rails,o.railway,o.graph),Uv(t,o.wires),t.grove=l,t.posts=o.posts,l.length&&!t.updateGrove&&(t.updateGrove=ph(f,a,l,o.streetMask,o.irradiance,o.lightCells)),t.ground||fc(t,o,n);const d=t.ground;if(d.material.uniforms.base.value=j.value?t.sun:n,dv(f,d,t.grid),t.updateLawn??(t.updateLawn=Wd(t,o.lawn)),!o.horizon)return;const h=t.shadow??Fr(t,o);t.heights=o.heights,o.parts.length&&(t.city||Lr(t,o.parts,h,Da),Rv(t),o.landmarks&&(gd(o.landmarks,d.material.uniforms.aerial),s&&!t.concourse&&Qd(t,s,o.station,o.extras))),t.buildings||xh(t,o,h)}function xh(e,t,o){const{xyz:n,uv:a,styles:i,vents:r}=t,{group:s,ground:l}=e;if(!(n!=null&&n.length))return;const c=new J;c.boundingSphere=vh(t.buildingBounds),c.setAttribute("position",new ie(n,3)),c.setAttribute("uv",new ie(a,2)),c.setAttribute("style",new ie(i,2)),c.setAttribute("normal",new ie(t.normals,3,!0));const f=Gg.clone();Object.assign(f.uniforms,pe),f.uniforms.daylight=j,f.uniforms.facades.value=Da,f.uniforms.horizon.value=o;const d=new fe(c,f);if(d.position.copy(l.position),s.add(d),e.buildings=d,d.layers.enable(1),r.length){const h=new Se(l1,yh,r.length),u=new Ln;r.forEach(([p,m,v],y)=>{u.position.set(p,m+.75,v),u.scale.set(y%3?1.18:2.55,1.8,y%2?1.4:2.2),u.updateMatrix(),h.setMatrixAt(y,u.matrix)}),h.position.copy(d.position),s.add(h),e.roofs=h,h.layers.enable(1)}}const l1=new ye,yh=N3({vertexColors:!0}),wh=[];for(let e=0;e<24;e++){const t=l1.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);wh.push(o,o*1.1,o*1.28)}l1.setAttribute("color",new $(wh,3));const vt=new Map,ml=new Map,bh=new Map,dc=[];let Un,zo=[],hc=new Set,vl=0;const Jo={west:-23,east:17,north:-22,south:10},ea=[Jo.west*ee,Jo.east*ee,Jo.north*ee,Jo.south*ee],Rr=new Map,po=ev();async function Zg(){var o;if(!((o=Vt)!=null&&o["/skyline.bin"]))return;const e=await b3("/skyline.bin"),t=new G({uniforms:{daylight:j},vertexShader:vs,fragmentShader:gs+`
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
    }`});for(const{x:n,z:a,positions:i,indices:r}of cv(e)){const s=9327+n+"-"+(4742+a);if(vt.has(s))continue;const l=new J;l.setAttribute("position",new ie(i,3)),l.setIndex(new ie(r,1));const c=new fe(l,t);c.position.set(n*ee,0,a*ee),Un.add(c),Rr.set(s,c)}performance.mark("hsl-skyline")}function Kg(e){const t=Rr.get(e);t&&(Rr.delete(e),Un.remove(t),t.geometry.dispose(),Rr.size||t.material.dispose())}let Ko;function T2(e,t,o=!1){if(!Ko||e.getRenderTarget())return;const{bindings:n}=Ko,a=performance.now();for(let i=n.length;i>0;i--){const r=n.shift(),s=e.properties.get(r.material).currentProgram;if(s&&!s.isReady()){if(n.push(r),performance.now()-a>2)break;continue}if(o){const l=Ko.staging??(Ko.staging=new Yt(1,1));e.setRenderTarget(l);try{r2(e,t,r,l)}finally{e.setRenderTarget(null)}}else r2(e,t,r);if(performance.now()-a>2)break}}function Qg(e,t,o,n,a){if(!t.parts.length)return;const i=n.extensions.has("KHR_parallel_shader_compile");if(!e.compact)return!i||e.key!=="9325-4744"||!t.horizon?void 0:s=>{s||(e.group=new Jt,fc(e,t,o),Lr(e,t.parts,Fr(e,t),Da),G3(n,e.group,a,e.quality,Un))};function r(s){!i||!s||(n.compile(s,a,Un),e.bindings&&s.isMesh&&e.bindings.push(s))}return s=>{var l;if(s?t.landmarks&&(s<=4&&!(e.bindings&&s===3)&&r(cc(e,s-1)),e.bindings&&s===5&&r(cc(e,2)),s===1&&(t.graph=$d(e,t.rails,t.railway)),s===(e.bindings?6:2)&&(t.people=cd(e,t.walks)),s===(e.bindings?7:3)&&(e.updateLawn=Wd(e,t.lawn))):(e.group=new Jt,i&&t.landmarks&&t.horizon&&t.parts.length===8&&(Ko=e,e.bindings=[]),fc(e,t,o),n.initTexture(j.value?e.sun:o),r(e.ground),r(e.street)),t.station&&s===(e.bindings?3:5)){Qd(e,t.tracks,t.station,t.extras);for(const c of e.concourse)r(c)}e.bindings?(s===0&&(Lr(e,t.parts,Fr(e,t),Da),n.initTexture(e.shadow)),r(e.city[s]),s===1&&cm(t.landmarks,r),s===5&&((l=t.lamps)!=null&&l.length)&&Z6(r),s===2&&(xh(e,t,e.shadow),r(e.buildings),r(e.roofs)),s===4&&t.grove.length&&(uh(n),e.updateGrove=ph(e.group,e.key,t.grove,t.streetMask,t.irradiance,t.lightCells,r))):s===t.parts.length-1&&t.horizon&&(Lr(e,t.parts,e.shadow??Fr(e,t),Da),n.initTexture(e.shadow),r(e.city[0]))}}function Jg(e){var t,o,n,a,i,r;e.group.traverse(s=>{s.isInstancedMesh&&s.dispose()}),(t=e.blades)==null||t.material.dispose(),(o=e.buildings)==null||o.geometry.dispose(),(n=e.buildings)==null||n.material.dispose();for(const s of[e.ground,e.street,...e.concourse||[]])s==null||s.geometry.dispose(),s==null||s.material.dispose();(a=e.shadow)==null||a.dispose(),(i=e.sun)==null||i.dispose(),(r=e.marketLight)==null||r.dispose(),rh(e)}function e8(e,t,o){Un=e,e.add(mt),Zg().catch(a=>console.warn("Opening skyline unavailable",a));const n=Ve()?2:3;po.begin(Ve()&&Vt&&!location.search),po.ready.then(uc);for(let a=0;a<n;a++){const i=new Worker(new URL("/hsl-3d/assets/tile.worker-DLqOYYL3.js",import.meta.url),{type:"module"});dc.push(i),i.onmessage=async({data:r})=>{var c,f,d,h,u;const s=i.entry;if(r.openingProgress)return po.progress();if(r.openingDownloaded)return po.downloaded();po.release();let l;try{if(r.error)throw Error(r.error);const p=()=>hc.has(s.key);if(!p()||(l=new Bt(r.bitmap),l.needsUpdate=!0,await Ig(r.parts,t,p,Qg(s,r,l,t,o)),!p()))return;await et();for(let m=0;m<8&&((c=s.bindings)!=null&&c.length)&&p();m++)await new Promise(requestAnimationFrame);if(!p())return;Yg(mt,s,r,l),s.group.updateMatrixWorld(!0),s.group.traverse(m=>{m.matrixAutoUpdate=!1,m.matrixWorldAutoUpdate=!1}),Kg(s.key),vt.set(s.key,s),s.key==="9327-4742"&&performance.mark("hsl-station",{detail:r.parts.length})}catch(p){bh.set(s.key,performance.now()+3e4),console.warn("Tile unavailable",s.key,p)}finally{if(Ko===s&&(Ko=void 0,(f=s.staging)==null||f.dispose(),s.staging=void 0,s.bindings=void 0),vt.get(s.key)!==s&&(s.group&&!s.group.parent&&Jg(s),l==null||l.dispose(),(d=r.bitmap)==null||d.close(),(h=r.sun)==null||h.close(),!s.city))for(const p of r.parts||[])(u=p.photo)==null||u.dispose(),p.bitmap.close();i.entry=null,uc()}}}}function uc(){for(const e of dc)if(!e.entry)for(;zo.length;){const t=zo.shift();if(!(vt.has(t.key)||dc.some(o=>{var n;return((n=o.entry)==null?void 0:n.key)===t.key})||bh.get(t.key)>performance.now())&&!(t.range>1800&&l4())){if(!po.allow(t.key)){zo.unshift(t);return}t.grid=S4(t.x,t.y,Y),e.entry=t,t.opening=po.pending,e.postMessage(t);break}}}function I2(e){var t,o,n,a,i,r,s,l,c,f,d;ra(),mt.remove(e.group),e.group.traverse(h=>{h.isInstancedMesh&&h.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(n=e.buildings)==null||n.geometry.dispose();for(const h of e.concourse||[])h.geometry.dispose(),h.material.dispose();Dv(e),rh(e),sm(e),(a=e.shadow)==null||a.dispose(),e.key==="9327-4742"&&gd(),(i=e.buildings)==null||i.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(r=e.marketLight)==null||r.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(l=(s=e.tex.image)==null?void 0:s.close)==null||l.call(s),(c=e.hi)==null||c.image.close(),(f=e.hi)==null||f.dispose(),Ud(e.key),ld(e),Gd(e),(d=e.wires)==null||d.geometry.dispose(),vt.delete(e.key)}function t8(e,t,o){var n;for(let a=1163;a<=1167;a++)for(let i=590;i<=593;i++){const r=a+"-"+i,s=a*8-9327,l=i*8-4742,c=ml.get(r),f=Math.hypot((s+4)*ee-e,(l+4)*ee-t);if(f<9e3+o*1.6&&!c){let w=function(M,S){if(u.aborted)return M.close();d.image&&(d.dispose(),d.image.close()),(S||z.userData.preview)&&(z.userData.preview=S?r:void 0,s2(z.geometry,z.userData.partial?qd:Rn,z.userData.preview)),d.image=M,d.needsUpdate=!0};const d=new Bt,h=new AbortController,{signal:u}=h,p="/region/"+r+".webp",m=X1(),{geo:v,trim:y}=m?{geo:ov(ee*8)}:P2(s,l),g=Gr("/opening/"+r+".webp"),x=g??Gr(p);async function b(){const M=(x==null?void 0:x.image)??(x&&await x);if(M&&(w(M,!!g),!g||u.aborted||(await po.imagery,u.aborted)))return;const S=await f3(p,u);await et(),w(S,!1)}const z=new fe(v,new G({vertexShader:vs,uniforms:{daylight:j,base:{value:d},waveTime:Ge,waveField:Pa.waveField},fragmentShader:gs+`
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
 `}));z.position.set(s*ee,0,l*ee),y&&(z.onBeforeRender=y),z.userData.partial=m,z.userData.request=h,z.renderOrder=2,mt.add(z),ml.set(r,z),b().catch(M=>{u.aborted||console.warn("Regional photo unavailable",r,M)})}else if(c!=null&&c.userData.partial&&!X1()){const{geo:d,trim:h}=P2(s,l);c.userData.preview&&s2(d,Rn,c.userData.preview),c.geometry.dispose(),c.geometry=d,c.onBeforeRender=h,c.userData.partial=!1}else f>12e3+o*1.6&&c&&(mt.remove(c),c.userData.request.abort(),(n=c.material.uniforms.base.value.image)==null||n.close(),c.material.uniforms.base.value.dispose(),c.material.dispose(),c.geometry.dispose(),ml.delete(r))}}function o8(e,t){var n;const o=Z3(e,t);return o&&((n=vt.get("9327-4742"))!=null&&n.concourse)?Y(e,t)+o+1.4:-1/0}function a8(e,t){var o;return Y(e,t)+((o=vt.get("9327-4742"))!=null&&o.concourse?Z3(e,t):0)}let _2=0,L2=0,F2="9327-4742";function Dr(e,t,o=!0){var l,c;if(o&&kp(e,t)&&((l=vt.get("9327-4742"))!=null&&l.concourse))return Y(e,t)+3.94;const n=Math.floor(e/ee),a=Math.floor(t/ee);(n!==_2||a!==L2)&&(_2=n,L2=a,F2=9327+n+"-"+(4742+a));const i=(c=vt.get(F2))==null?void 0:c.heights,r=Math.max(Math.abs(e-731),Math.abs(t-437)),s=r<9?60:r<18?37:r<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(s?Y(e,t)+s:-1/0,Math.abs(e-2622.58)<1.8&&Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(i==null?void 0:i[Math.floor((t-a*ee)/2)*608+Math.floor((e-n*ee)/2)])||-1/0)}let h0;function Mh(){return vt.has("9327-4742")}let tr;function n8(e,t,o,n,a,i){var c,f;if(n>=3900){po.release(),tr==null&&(tr=performance.now(),zo.length=0,hc.clear()),performance.now()-tr>(Ve()?4e3:8e3)&&vt.size&&I2(vt.values().next().value);return}tr=void 0;const r=r4();r||Mv(a,n),n<850&&Da.userData.upgrade(),nm(n),n<3900&&t8(e,t,n);const s=o<.8?2450:3650,l=new Fo().setFromProjectionMatrix(new ke().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));if(zo=[],n<3900)for(let d=Math.floor(e/ee)-4;d<=Math.floor(e/ee)+4;d++)for(let h=Math.floor(t/ee)-4;h<=Math.floor(t/ee)+4;h++){if(d<Jo.west||d>=Jo.east||h<Jo.north||h>=Jo.south)continue;const u=(d+.5)*ee,p=(h+.5)*ee,m=Math.hypot(u-e,p-t);if(m>s||m>1300&&!l.intersectsSphere(new tt(new R(u,25,p),960))||!F4(d,h))continue;const v=9327+d+"-"+(4742+h),y=d>=-4&&d<4&&h>=-3&&h<4;zo.push({key:v,x:d,y:h,range:m,quality:o,local:y,compact:Ve(),url:y?"/tiles/"+v+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+d)+"/"+(4742+h)+".pbf"})}zo.sort((d,h)=>d.range-h.range),po.focus((c=zo[0])==null?void 0:c.key),hc=new Set(zo.map(d=>d.key));for(const d of vt.values()){const h=Math.hypot((d.x+.5)*ee-e,(d.y+.5)*ee-t);if(h>s+950){I2(d);continue}if((f=d.updateGrove)==null||f.call(d,a),d.updateLawn(a),r||(_g(d,e,t,n,a,l,i),rm(d,e,t,n,i)),d.trackEnds&&(d.trackEnds.visible=a.position.distanceToSquared(d.trackEnds.geometry.boundingSphere.center)<900*900),d.entrance){const m=a.position;d.entrance.visible=Math.hypot(m.x-140,m.y-12,m.z-396)<950}const u=x4(a.position,d,ee),p=Math.hypot(u,Math.max(0,a.position.y-35));d.wires&&(d.wires.visible=Kt(p,340,d.wires.visible,70)),d.street&&(d.street.visible=Kt(p,520,d.street.visible,90)),d.roofs&&(d.roofs.visible=Kt(p,1050,d.roofs.visible,180)),d.local&&(h>1850&&d.hi&&(j.value||(d.ground.material.uniforms.base.value=d.tex),d.hi.image.close(),d.hi.dispose(),d.hi=null),h<(o<.8?950:1520)&&!j.value&&!d.hi&&!(d.retryNight>performance.now())&&!d.loading&&vl<2&&(vl++,d.loading=!0,we("/ground/"+d.key+".webp").then(m=>{if(!m.ok)throw Error("Ground HTTP "+m.status);return m.blob()}).then(m=>Ro(m,{imageOrientation:"flipY"})).then(async m=>{if(await et(),vt.get(d.key)!==d||j.value){m.close();return}const v=new Bt(m);v.anisotropy=4,v.needsUpdate=!0,d.hi=v,d.ground.material.uniforms.base.value=v}).catch(m=>{d.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",d.key,m)}).finally(()=>{vl--,d.loading=!1})))}uc()}function i8(e){j.value=e,Un.background.set(e?"#c2daea":"#314b70"),yh.color.setScalar(e?2.45:1);for(const t of vt.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const or=[];function s8(e,t,o,n){or.length=0;const a=o+9;for(const i of vt.values()){const r=i.grove,s=i.x*ee-e,l=i.y*ee-t;if(!(s>a||l>a||s+ee<-a||l+ee<-a)){if(n){const c=i.posts;for(let f=0;f<(c==null?void 0:c.length);f+=2){const d=c[f]+s,h=c[f+1]+l,u=d*d+h*h;u<(o+1)**2&&u>(o-8)**2&&or.push(d,h,.09)}}if(r)for(let c=0;c<r.length;c+=5){const f=r[c]+s,d=r[c+1]+l;Math.abs(f)<a&&Math.abs(d)<a&&or.push(f,d,r[c+2])}}}return or}const hi=new Map;let bo;function r8(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;hi.has(t)||(hi.set(t,null),we("/routes/"+t+".json").then(a=>a.json()).then(a=>hi.set(t,a)).catch(()=>hi.set(t,[])));const o=hi.get(t);if(!(o!=null&&o.length))return;if((bo==null?void 0:bo.id)===e.id&&bo.key===t&&bo.to===e.to)return bo;let n=1/0;bo=null;for(let a of o){const i=a.line.map(([l,c])=>as(l,c));let r=1/0;for(let l=1;l<i.length;l++){const[c,f]=i[l-1],d=i[l][0]-c,h=i[l][1]-f,u=Math.max(0,Math.min(1,((e.x-c)*d+(e.z-f)*h)/(d*d+h*h||1)));r=Math.min(r,Math.hypot(c+d*u-e.x,f+h*u-e.z))}const s=r+(a.to===e.to?0:60);r<100&&s<n&&(n=s,bo={id:e.id,key:t,to:e.to,line:i,stops:a.stops.map(([l,c,f])=>[...as(l,c),f])})}return bo}function l8(e,t,o,n,a,i=!1){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let s=!1;e.beginPath();for(let[l,c]of o.line){const f=t(l,c,1);f.visible&&e[s?"lineTo":"moveTo"](f.x,f.y),s=f.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=n,e.lineWidth=3.5,e.shadowColor=n,e.shadowBlur=9,e.stroke(),e.shadowBlur=0}e.strokeStyle=n,e.lineWidth=2,e.fillStyle="white";const r=[];for(let[s,l,c]of o.stops){let f=t(s,l,1);f.visible&&(e.beginPath(),e.arc(f.x,f.y,4,0,Math.PI*2),e.fill(),e.stroke(),!(a>800||r.some(d=>Math.abs(d.x-f.x)<138&&Math.abs(d.y-f.y)<25))&&(r.push(f),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(c,f.x,f.y+17),e.fillText(c,f.x,f.y+17),e.restore()))}e.restore()}function c8(e,t,o,n=Math.random){const a=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=a.get(r.mode);l||a.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(a.size>1&&a.delete(o==null?void 0:o.mode),!a.size)return;const i=r=>r[Math.floor(n()*r.length)];return i(i([...a.values()]))}function f8(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function d8(e,t,o){const n=e[t];let a="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==n.line||l.to!==n.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const c=120-(o-l.time)*3,f=l.speed*3.6;r=Math.max(r,f),a+=(i===void 0||i-l.time>5?"M":"L")+c+" "+f.toFixed(1)+"h-.1",i=l.time}return{path:a,scale:Math.max(40,Math.ceil(r/20)*20)}}function h8(){if(typeof Worker>"u")return;let e,t;const o=()=>{clearTimeout(t),e==null||e.terminate(),e=void 0};try{return e=new Worker(new URL("/hsl-3d/assets/clock.worker-CPGgeGtC.js",import.meta.url),{type:"module"}),e.onerror=o,t=setTimeout(o,15e3),e.onmessage=({data:n})=>{Z2(n.hours),n.done&&o()},(n,a)=>e==null?void 0:e.postMessage([n,a])}catch{o()}}function u8(){var e,t;return((t=(e=globalThis.scheduler)==null?void 0:e.yield)==null?void 0:t.call(e))??new Promise(o=>setTimeout(o,0))}async function p8(e,t,o,n,a=u8){let i=performance.now(),r=0,s=1;const l=new Map;for(const[f,d]of e)l.set(f,{id:f,mode:d.mode,points:d.points.slice()});const c=n.bind(null,l);for(const f of t?[t,o]:[o])for(;!f.read(c,256);){const d=performance.now()-i;d<2||(r=Math.max(r,d),await a(),i=performance.now(),s++)}for(const[f,d]of l){const h=e.get(f);h?h.points=d.points:e.set(f,d)}return{slices:s,peak:Math.max(r,performance.now()-i),reports:o.count}}const on=[1,1,1e6,1e6,1,100,1],m8=827475528;function R2(e){const t=new DataView(e),o=new Uint8Array(e),n=8+on.length*4;if(o.length<n||t.getUint32(0,!0)!==m8)throw Error("Invalid replay header");let a=n+t.getUint32(4,!0);const{services:i,count:r,metadata:s}=JSON.parse(new TextDecoder().decode(o.subarray(n,a))),l=new Uint32Array(on.length),c=new Uint32Array(on.length);for(let p=0;p<on.length;p++){l[p]=a;const m=t.getUint32(8+p*4,!0);if(a+=m,m<r||a>o.length)throw Error("Truncated replay column");c[p]=a}if(a!==o.length||!Number.isSafeInteger(r)||r<0)throw Error("Invalid replay size");const f=i.length,d=new Float64Array(f*on.length);function h(p,m){let v=l[p];const y=c[p];if(v>=y)throw Error("Missing replay value");let g=o[v++];if(g>=128){g&=127;let w=7,b;do{if(v>=y||w>28)throw Error("Invalid replay delta");b=o[v++],g|=(b&127)<<w,w+=7}while(b&128)}if(g===1){if(v+8>y)throw Error("Truncated replay literal");return l[p]=v+8,t.getFloat64(v,!0)}return l[p]=v,g?(g-=2,(d[p*f+m]+=g>>>1^-(g&1))/on[p]):null}let u=0;return{metadata:s,count:r,read(p,m=r){const v=Math.min(r,u+m);for(;u<v;u++){const y=h(0,0),g=h(1,0),x=i[g];if(!x)throw Error("Invalid replay service");p(y,x[0],x[1],x[2],x[3],h(2,g),h(3,g),h(4,g),h(5,g),h(6,g))}if(u<r)return!1;if(l.some((y,g)=>y!==c[g]))throw Error("Unused replay bytes");return!0}}}const D2=e=>Math.max(3600,e*2.7)+e;function v8(){const e=[],t=[];let o,n=-1/0,a,i,r,s,l,c;return{poses:t,begin(f,d,h,u,p,m=!1,v=0){const y=r-D2(p)-180;return p&&f===o&&f.size===i&&(!m||v===a)&&d>=n&&d-n<(m?.2:.5)&&(m?y>=0&&(h-s)**2+(u-l)**2<=y**2:h===s&&u===l&&p===c)?e:(o=p?f:null,a=v,i=f.size,r=D2(p)+300,s=h,l=u,c=p,t.length=e.length=0,n=d,null)},add(f,d){c&&(d.mode==="ferry"||(d.x-s)**2+(d.z-l)**2<=r*r)&&(e.push(f),t.push(d))}}}function g8(e,t,o,n={}){const a=e.points;let i=Math.min(e.cursor??0,a.length-1);for(;i>0&&a[i].time>t;)i--;for(;i+1<a.length&&a[i+1].time<=t;)i++;e.cursor=i;const r=a[i],s=a[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return n.id=e.id,n.mode=e.mode,n.line=r.line,n.to=r.to,n.x=r.x+(s.x-r.x)*l,n.z=r.z+(s.z-r.z)*l,n.time=r.time,n.angle=r.angle+((s.angle-r.angle+540)%360-180)*l,n.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,n.delay=r.delay,n}const ia=new Map,La=new Map;let zh=0,kh=-1/0,za,Go,Mi;const c1=["bus","tram","train","metro","ferry"];function Er(e,t,o,n,a,i,r,s,l,c,f){var p;if(!c1.includes(o)||!a||a==="000"||!r||!s)return;const[d,h]=as(r,s);if(d<ea[0]||d>ea[1]||h<ea[2]||h>ea[3])return;let u=e.get(n);if(u||(u={mode:o,id:n,points:[]},e.set(n,u)),!(((p=u.points.at(-1))==null?void 0:p.time)>=t))return u.points.push({line:a,to:i,x:d,z:h,time:t,angle:l||0,speed:c,delay:f}),e===ia&&u.points.length>45&&u.points.shift(),!0}function x8(){if(globalThis.__HSL_REPLAY__)return;let e,t,o=0;function n(){clearTimeout(t),e==null||e.terminate(),e=void 0}function a(){if(clearTimeout(t),e||document.hidden)return;const i=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-VD2easmQ.js",import.meta.url),{type:"module"});i.onerror=()=>{e===i&&(n(),t=setTimeout(a,15e3))},i.onmessage=({data:r})=>{if(e!==i)return;const s=Date.now()/1e3;let l=!1;for(const c of r)Er(ia,...c)&&Math.abs(s-c[0])<30&&(l=!0);if(l&&(zh++,kh=performance.now()),s>o){for(const[c,f]of ia)s-f.points.at(-1).time>120&&ia.delete(c);o=s+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(t),t=setTimeout(n,2e4)):a()}),window.addEventListener("pagehide",n),window.addEventListener("pageshow",a),a()}function y8(){return La.size>0||ia.size>2}async function w8(e=!1,t=null){var n;!e&&!t&&x8();const o=h8();if(!e&&((n=Vt)!=null&&n["/replay-start.pack"])){const a=async u=>{const p=await we(u);if(!p.ok)throw Error(u+" HTTP "+p.status);return p.arrayBuffer()},i="/replay-start.pack",r=Gr(i)??a(i),s=a("/replay.pack").then(u=>({bytes:u}),u=>({error:u})),l=R2(await r??await a(i)),c=l.metadata;Z2(c.hours);const f=Er.bind(null,La);o==null||o(c.start,c.end),t||(l.read(f),za=c.start,Go=c.cutoff,Mi=performance.now());const d=await s;if(d.error)throw d.error;const h=await p8(La,t?l:null,R2(d.bytes),Er);if(performance.mark("hsl-replay-ready",{detail:h}),!t){const u=1e3*(Go-za-5);Mi+=Math.floor((performance.now()-Mi)/u)*u,Go=c.end;return}Go=c.end}else{const a=await(await we(e?"/crossing.json":"/replay.json")).json();a.forEach(i=>Er(La,...i)),za=a[Math.floor(a.length*.005)][0],Go=a.at(-1)[0],o==null||o(za,Go)}if(t){const a=La.get(t).points,i=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;za=a.find(r=>r.time>=i).time,Go=a.at(-1).time}Mi=performance.now()}const ar=[],ui=v8();function b8(e,t,o,n=0,a=!1){const i=e-kh<12e3&&ia.size>2,r=i?Date.now()/1e3-3:za+4+(e-Mi)/1e3%(Go-za-5),s=i?ia:La,l=ui.begin(s,r,t,o,n,a,i?zh:0);l||(ar.length=0);let c=0;for(const f of l||s.values()){const d=g8(f,r,i,f.pose??(f.pose={}));if(d){if(f.mode==="ferry"){const h=f.points,u=f.cursor;i&&(f.sailing=$4(d,f.sailing,h[u],r,h.at(-1))),d.bend=G4(d,h,u)}if(f.mode==="tram"&&(d.hinges=void 0,f.rail=Tv(d,r>=f.lastTime&&r-f.lastTime<4?f.rail:null),f.lastTime=r),f.mode==="train"){d.railOffsets=void 0;const h=r>=f.lastTime&&r-f.lastTime<5?f.track:void 0;f.track=Rm(d,mh,h),f.rail=f.track?{x:d.x,z:d.z}:Iv(d,r>=f.lastTime&&r-f.lastTime<5?f.rail:null),f.lastTime=r}l?ui.poses[c++]=d:(ar.push(d),ui.add(f,d))}}return l&&(ui.poses.length=c),{online:i,time:r,vehicles:ar,local:n?ui.poses:ar}}function M8(e,t){return(t?ia:La).get(e)}const L=e=>document.querySelector(e),sa={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},pc={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},z8=[C6,$6,W6,G6,V6];for(const[e,t]of Object.entries({search:q6,plus:E6,minus:L6,home:I6,close:O6,help:T6,region:_6,left:U6,right:j6}))L("#"+e).append(ms(t));const je=new X2,H=new Ac(45,1,1,9e4);je.background=new Ie("#314b70");K6(mt);const k8=o5(je);xm(mt);const S8=Yp(je,!0);function A8(e,t){var n;const o=S8(e,t);(n=window.requestIdleCallback)==null||n.call(window,()=>{if(!document.hidden&&!Zt()&&!Ae&&!Q&&he.extensions.has("KHR_parallel_shader_compile"))for(const a of o)Nh(a,R0(he,Ut),!0)})}const Sh=_5(je,Id,he,H),Ah=s5(je,Y);e8(je,he,H);const P8=j4();s4(je);const C8=q5(je),zi=L("#lighting");let mc;function Ph(e){mc&&(mc.visible=e),i8(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",zi.replaceChildren(ms(e?F6:N6),t),zi.title=e?"Switch to night":"Switch to daylight",zi.setAttribute("aria-label",zi.title)}let Ch=!1;try{Ch=localStorage.getItem("hsl3d-light")==="day"}catch{}const gt=new URLSearchParams(location.search);let ve;gt.has("perf")&&P0(async()=>{const{frameMonitor:e}=await import("./frame-monitor-BK2m4OpS.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{ve=e(he)});const vc=gt.get("flyover"),gc=gt.get("crossing");function Th(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const xc=gt.get("harbor"),Ih=xc==="day"||xc==="night",yc=gt.get("district"),_h=yc==="night"||yc==="day",wc=Ih?xc:_h?yc:gt.get("esplanadi"),Lh=[["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],Fh=wc==="night"||wc==="day",u0=Fh?wc:gt.get("station"),Rh=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],$a=gc==="day"||gc==="night",Ei=$a?null:gt.get("ride"),Lo=Ei==="bus"?"6-1082":Ei==="tram"?"40-633":Ei==="train"?"90-1020":null,Dh=!!Lo&&Ei!=="train",Eh=Ei==="train"?gt.get("view"):null,Uh=!!Lo&&gt.get("view")==="seat",T8=Uh||Eh==="window"||Dh&&gt.get("view")==="driver";let Gt=!1;const ns=Dh&&gt.get("view")==="front";let At=!1;const jh=2.99;let Ur=$a||!!Lo;const f1=!Ur&&(vc==="day"||vc==="night");Ph(Lo?gt.get("light")!=="night":$a?gc==="day":f1?vc==="day":u0==="night"?!1:u0==="day"||Ch);zi.onclick=()=>{const e=!document.body.classList.contains("day");Ph(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};w8($a,Lo).catch(console.error);const Ke=L("#overlay"),X=Ke.getContext("2d"),jn=Ve(),gl=new Fo,I8=new ke,qh=w4(jn),p0=M4(jn),d1=()=>p0.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,d1,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&d1()},{passive:!0});const _8=b4();let Ut=qh.ceiling,W,N,$o,V,re,Me,le,ae,ne,qn="",pt,Ae=!1,St=[],ka=[],Mo=!1,nr=0,E2=-1;const Sa=3900;let Q=!1,an,jr,bc=!1;const Mc=()=>Q||V>2700||re>=Sa,Vh=()=>!document.hidden&&!Ae&&lt===null&&V>1e3&&!Zt()&&p0.rate(performance.now(),!1,V)<=12;function Bh(){bc||(bc=!0,P0(()=>import("./overview-BQTkqnIi.js"),__vite__mapDeps([2,1,3])).then(e=>e.loadOverview(L("#atlas"),Mc,Vh)).then(e=>{jr=e}).catch(e=>{console.warn("Regional map unavailable",e)}))}let qr=!1,zc=!1,m0=!1;function Nh(e,t,o=!1){const n=e.material,a=he.getRenderTarget();try{t&&he.setRenderTarget(t),he.compileAsync(e,H,je).then(()=>{var i;he.properties.has(n)&&((i=he.properties.get(n).currentProgram)==null||i.getUniforms())}).catch(()=>{})}finally{t&&he.setRenderTarget(a),o&&(t==null||t.dispose())}}function L8(){if(m0=!0,!he.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=f4();e.set(o.material,o);function n(r){const s=r.material;if(r.isMesh&&!r.children.length&&(s!=null&&s.isMaterial)&&!he.properties.has(s)){if(s.isShaderMaterial){const l=s.vertexShader+s.fragmentShader+JSON.stringify(s.defines)+!!r.isInstancedMesh+!!r.instanceColor+s.side;if(t.has(l))return;t.add(l)}e.set(s,r)}}for(const r of je.children)r.isInstancedMesh&&n(r);je.traverse(r=>{(r.parent!==je||!r.isInstancedMesh)&&n(r)});const a=R0(he,Ut);function i(r){if(document.hidden||Zt()||Q||lt!==null||Ae){a==null||a.dispose(),m0=!1;return}if(r.timeRemaining()>2){const[s,l]=e.entries().next().value;e.delete(s),(l===o||l.parent&&je.getObjectById(l.id)===l)&&l.material===s&&!he.properties.has(s)&&Nh(l,a)}e.size?requestIdleCallback(i):a==null||a.dispose()}e.size&&requestIdleCallback(i)}function F8(e){var t;if(!(document.hidden||Zt()||lt!==null||Ae)&&!(jn&&!Mh()&&performance.now()<9500)){if(V>=540&&V<1600&&(jn||Q6(e),m0||L8(),Ea.warmCabins()),!qr&&V>=540&&V<1600){if(qr=bm(he,je,H,ae,ne,V),qr&&h0&&Math.hypot(ae-195,ne-413)<850){const o=Ah(ae,ne,V,h0,!0);_3(he,je,H,o)}return}!zc&&!bc&&V>1e3&&!((t=navigator.connection)!=null&&t.saveData)&&(zc=!0,Bh())}}function v0(e=V){const t=no((e-2300)/(Sa-2300),0,1);return Me+(Math.PI/2-1e-6-Me)*t*t*(3-2*t)}function D0(e){if(e.mode==="metro"){re=720,Me=1.5707;return}const t=Ao(e.mode)[0]*N/(.69*W);re=Math.max(e.mode==="bus"?53:125,t),Me=.64,le=-2.24-e.angle*Math.PI/180}const no=(e,t,o)=>Math.min(o,Math.max(e,t));let In=!1,da=null,Aa=0;function Wh(){In=!1,da=null,ae=185,ne=515,re=V=1370,Me=.55,le=-2.38,Ae=!1}Wh();const un=L("#flyover");let lt=null,Vn=null;function g0(e){e&&(da=null),lt=e?Vn??0:null,un.setAttribute("aria-pressed",String(e)),un.title=e?"Pause flyover":"Fly over Helsinki",un.setAttribute("aria-label",un.title);const t=document.createElement("span");t.textContent=e?"Pause":Vn!==null?"Resume":"Flyover",un.replaceChildren(ms(e?R6:D6),t)}g0(f1);un.onclick=()=>{if(lt!==null){Vn=lt,g0(!1);return}ha(""),L("#finder").hidden=L("#source").hidden=!0,g0(!0),_n=-1/0};function h1(){lt===null&&Vn===null||(Vn=null,g0(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,n;t.type!=="keydown"&&((n=(o=t.target).closest)!=null&&n.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||h1()},{capture:!0,passive:!0});const ir=L("#viewport");let is=0,ss=0;function E0(){const e=window.visualViewport;is=(e==null?void 0:e.offsetLeft)||0,ss=(e==null?void 0:e.offsetTop)||0,ir.style.left=is+"px",ir.style.top=ss+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===W&&o===N||(W=t,N=o,ir.style.width=W+"px",ir.style.height=N+"px",$h())}function $h(){$o=Math.min(devicePixelRatio,1.6),he.setPixelRatio(Ut*Math.min($o,Math.sqrt((jn?135e4:195e4)/(W*N)))),he.setSize(W,N),!(Ke.width===Math.floor(W*$o)&&Ke.height===Math.floor(N*$o))&&(Ke.width=W*$o,Ke.height=N*$o,Ke.style.width=W+"px",Ke.style.height=N+"px",X.setTransform($o,0,0,$o,0,0),H.clearViewOffset(),H.aspect=W/N,H.updateProjectionMatrix())}E0();for(const e of["resize","pageshow","focus"])window.addEventListener(e,E0);var N2;for(const e of["resize","scroll"])(N2=window.visualViewport)==null||N2.addEventListener(e,E0);document.addEventListener("visibilitychange",()=>{document.hidden||E0()});const Gh=()=>innerWidth<600?.225:.41;let _e=!1,Qe=!1,Ui=0,rs=0,x0=1;const pi=new Va(0,0,0,"YXZ");function Oh(){Ui=rs=0,x0=1}function xs(e,t){Ui+=e,rs=no(rs+t,-1.18,1.18)}function U0(e,t=!1,o=!1,n=!1){var s;Oh(),L("#north").title=e?"Centre ride view":"Face north",L("#follow").title=e?"Unlock camera · Esc to leave ride":"",Gt=e&&o&&n;const a=(s=St.find(l=>l.id===pt))==null?void 0:s.mode;L("#info").classList.toggle("rail",a==="train"),document.body.classList.toggle("seated",Gt||a==="train"&&e&&o),L("#seat").setAttribute("aria-pressed",String(Gt)),L("#seat").textContent=Gt?"Orbit":"Seat",L("#seat").title=Gt?"Return to orbit":"Look ahead from the driver's seat",At!==(e&&o)&&(L("#line").dataset.id=""),At=e&&o,Qe=e&&t;const i=Qe&&!At;a==="train"&&!Gt&&(L("#seat").title="Ride in the passenger compartment");const r=a==="ferry";L("#cab").setAttribute("aria-pressed",String(At&&!Gt)),L("#cab").textContent=At&&!Gt?"Orbit":a==="train"?"Window":"Cab",L("#cab").title=At&&!Gt?"Return to orbit":a==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",L("#alongside").setAttribute("aria-pressed",String(i)),L("#alongside").textContent=i?"Orbit":a==="train"?"Roof":r?"Deck":ns?"Front":"Side",L("#alongside").title=i?"Return to orbit":a==="train"?"Follow the overhead wire from the train roof":r?"Look forward from the upper deck":ns?"Track the cab from ahead":"Travel alongside at street level",_e=e,document.body.classList.toggle("chasing",e),L("#chase").setAttribute("aria-pressed",String(e&&!Qe)),L("#chase").textContent=e&&!Qe?"Orbit":"Chase"}L("#chase").onclick=()=>Gn(!1);L("#alongside").onclick=()=>Gn(!0);L("#cab").onclick=()=>Gn(!0,!0);L("#seat").onclick=()=>Gn(!0,!0,!0);function Gn(e,t=!1,o=!1){const n=St.find(a=>a.id===pt);if(!(!n||n.mode==="metro")){if(Ae=!0,U0(!_e||e!==Qe||t!==At||Gt!==o,e,t,o),!_e){D0(n);return}if(Qe){if(n.mode==="train"){re=6.2,Me=1.04;return}if(n.mode==="ferry"){re=8.35,Me=.9,le=-n.angle*Math.PI/180+Math.PI;return}if(ns||At){re=Ao(n.mode)[0]/2+(At?W<N?2.16:1.55:W/N<.8?11:6.4),Me=Math.asin(2.05/re),le=-n.angle*Math.PI/180-jh;return}re=n.mode==="bus"?14.9:25.5,Me=Math.asin(2.73/re),le=-n.angle*Math.PI/180-2.13;return}re=Ao(n.mode)[0]*.5+(n.mode==="bus"?15:22),n.mode==="train"&&(re-=24),Me=n.mode==="train"?.215:.19,n.mode==="ferry"&&(re=innerWidth<600?63:48,Me=.255),le=-n.angle*Math.PI/180+(n.mode==="ferry"?Gh():.095)}}function vo(e){e&&(da=null),pt=e,U0(!1),Ae=!1,L("#info").hidden=!e}function ha(e){qn=e,vo(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const xl=Object.create(null);function sr(e,t){const o=L(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...c1].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(ms(z8[e-1])),o.style.setProperty("--color",sa[t]);let n=document.createElement("span");n.textContent=pc[t],o.append(n),o.title=pc[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>ha(qn===t?"":t),L("nav").append(o)}ha("");L("#region").onclick=()=>{da=null,vo(null),le=0,Me=1.5707,ae=-2800,ne=-7800,re=V=3e4};L("#home").onclick=()=>{Wh(),ha("")};function y0(e){const t=e*Math.PI/12;_e?xs(-t,0):le+=t}L("#left").onclick=()=>y0(-1);L("#right").onclick=()=>y0(1);L("#north").onclick=()=>_e?Oh():le=0;L("#tilt").onclick=()=>{_e&&(U0(!1),Ae=!1),Q?(re=1800,Me=.76):Me=Me>1.5?.76:1.5707};L("#close").onclick=()=>vo(null);L("#follow").onclick=()=>{if(_e){U0(!1),Ae=!1;return}if(Ae=!Ae,Ae){const e=St.find(t=>t.id===pt);e&&D0(e)}};function ls(e){if(_e){x0=no(x0*e,.45,1.25);return}h3(performance.now()),re=no(re*e,5.5,32e3)}L("#plus").onclick=()=>ls(.7);L("#minus").onclick=()=>ls(1.43);const Hh=/Mac/.test(navigator.platform),R8=km(Hh);function Xh(e,t){e*e+t*t>16&&Fc(performance.now()),Ae=!1;const o=2*V*Math.tan(H.fov*Math.PI/360)/N;t/=Math.max(.22,Math.sin(v0())),ae+=o*(e*Math.cos(le)+t*Math.sin(le)),ne+=o*(-e*Math.sin(le)+t*Math.cos(le))}function u1(e,t,o,n=0,a=t,i=o){var l;if(_e){ls(e),xs(n+(a-t)*.004,(i-o)*.004);return}Math.abs(e-1)>.001?h3(performance.now()):Math.abs(n)>.004&&Fc(performance.now()),t-=is,o-=ss;const r=(l=H.view)!=null&&l.enabled?H.view.offsetY:0;o+=r,i+=r,a-=is,i-=ss;const s=Gf(t,o,W,N,le,v0(),H.fov);if(le+=n,re=no(V*e,5.5,32e3),!Ae){const c=Gf(a,i,W,N,le,v0(re),H.fov);ae+=s[0]*V-c[0]*re,ne+=s[1]*V-c[1]*re}V=re}const cs=_m(u1);for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,cs.flush,!0);let Ye=null;Ke.addEventListener("wheel",e=>{if(e.preventDefault(),Ye)return;const t=R8(e),o=e.deltaMode===1?16:e.deltaMode===2?N:1,n=e.deltaX*o,a=e.deltaY*o;if(_e){e.ctrlKey||e.metaKey?ls(Math.exp(a*.01)):xs(-n*.004,-a*.004);return}if(t==="pinch"){cs.push(a*.01,e.clientX,e.clientY,V);return}cs.flush(),t==="orbit"?(le+=n*.004,Me=t1(Me,-a*.003)):t==="pan"?Xh(n,a):ls(Math.exp(a*.0018))},{passive:!1});const Yh={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==Ke&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(_t.size>=2||[..._t.values()].some(t=>t.pointerType==="touch"))&&(Ye={scale:1,rotation:0,x:e.clientX??W/2,y:e.clientY??N/2}))},Yh);window.addEventListener("gesturechange",e=>{if(!Ye)return;e.preventDefault();const t=e.scale>0?e.scale:Ye.scale,o=Number.isFinite(e.rotation)?e.rotation:Ye.rotation;cs.push(Math.log(Ye.scale/t),Ye.x,Ye.y,V),o!==Ye.rotation&&u1(1,Ye.x,Ye.y,(o-Ye.rotation)*Math.PI/180),Ye.scale=t,Ye.rotation=o},Yh);window.addEventListener("gestureend",()=>Ye=null,!0);window.addEventListener("blur",()=>{Ye=null,_t.clear()});Ke.oncontextmenu=e=>e.preventDefault();let _t=new Map,fs=0;Ke.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1});Ke.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1});Ke.onpointerdown=e=>{e.pointerType==="touch"&&(Ye=null),Ke.setPointerCapture(e.pointerId),_t.set(e.pointerId,e),fs=_t.size>1?10:0,L("#finder").hidden=L("#source").hidden=!0};Ke.onpointermove=e=>{const t=_t.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;Ke.style.cursor=Zh(e)?"pointer":"grab";return}let o=e.clientX-t.clientX,n=e.clientY-t.clientY;if(fs+=Math.abs(o)+Math.abs(n),_t.size>1){if(_t.size>2){_t.set(e.pointerId,e);return}let a;for(const r of _t.values())r!==t&&(a=r);const i=Sm(t,a,e,a);if(i&&!Ye){const{scale:r,rotation:s,startX:l,startY:c,endX:f,endY:d}=i;u1(r,l,c,s,f,d)}fs+=10}else _e?xs(o*.005,n*.005):e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(le-=o*.006,Me=t1(Me,n*.005)):Xh(-o,-n);_t.set(e.pointerId,e)};function Zh(e){return ka.find(t=>Math.abs(t.x-e.clientX+is)<t.w&&Math.abs(t.y-e.clientY+ss)<(t.h||20))}Ke.onpointerup=e=>{var t;if(_t.delete(e.pointerId)&&!_e&&fs<6&&!e.button){const o=(t=Zh(e))==null?void 0:t.id;if(ce!=null&&ce.active&&!o)return;o&&(ce==null||ce.close()),vo(o)}};Ke.onlostpointercapture=Ke.onpointercancel=e=>{_t.delete(e.pointerId)&&(fs=10)};function j0(e){let t=L("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}L("#help").onclick=()=>j0((matchMedia("(pointer: coarse)").matches?"Drag with one finger to pan. Pinch to zoom. Twist to rotate. Start away from screen edges. ":Hh?"Two-finger scroll to pan. Pinch to zoom. Twist to rotate where supported. Hold Option and scroll sideways to rotate or vertically to tilt. ":"Drag to pan. Scroll or pinch to zoom. ")+"Use the arrow keys or Shift-drag to rotate and tilt. Select a line marker to follow a vehicle. Press R for a surprise ride on a moving service near central Helsinki. Drag or scroll to look around on a ride. Click the compass to centre, Unlock to explore freely or Esc to leave. Press G for Side trips or T to print a souvenir ticket. Counts cover the mapped area. Cars and pedestrians are simulated.");L("#status").onclick=()=>j0(Lo?"Recorded HSL service on 13 December 2026. Passengers are simulated. Open the map without the ride parameter for live service.":$a?"Recorded HSL route 19 approach to Kauppatori. Open the map without the crossing parameter to return to live service.":Mo?"Live HSL positions via Digitransit HFP. Positions are buffered by three seconds for smooth motion.":"Replaying recorded HSL positions from 13 December 2026 while connecting to the live feed.");L("#search").onclick=()=>{L("#finder").hidden=!L("#finder").hidden,L("input").focus(),m1()};L("input").oninput=m1;function Kh(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*N/W)),.12,.064,8.6],["Railway clock",190.34,361.61,W<N?58:52,.415,W<N?.71:.88,38.3],["Station forecourt",141,405,30,W<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,W<N?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,W<N?24:15,1.29,.155,1.62],["Station lantern bearers",W<N?124.65:125.76,401.67,W<N?11.6:10.8,-.34,W<N?.78:.91,8.52],["Station · Hall windows",191.45,348.35,W<N?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,W<N?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,W<N?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,W<N?361.59:361.66,W<N?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,W<N?361.72:361.66,W<N?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,W<N?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,W<N?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,W<N?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,W<N?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",W<N?238.25:235,W<N?419.45:420,W<N?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2]]}function p1(e,t,o,n,a,i){In=!1,ha(""),ae=e,ne=t,re=o,da=i?{x:e,z:t,height:i}:null,n!==void 0&&(le=n),Me=a??(n===void 0?.76:.39),_n=-1/0}let pn,Vr,U2,j2,q2;const q0=L("#shuffle");q0.prepend(ms(B6));let Oo=0;function w0(e){ce==null||ce.close();const t=e??c8(St,pn,St.find(o=>o.id===pt));if(!t){q0.hidden||L("#finder").hidden?j0("No moving services near central Helsinki right now."):L("#shuffle small").textContent="No nearby rides yet · Try again";return}h1(),In=!1,ha(""),vo(t.id),L("#finder").hidden=L("#source").hidden=!0,L("input").blur(),_n=-1/0,Oo=1,Gn(!0,t.mode!=="ferry",t.mode==="bus"||t.mode==="tram"),V=re}q0.onclick=()=>w0();function m1(){const e=L("input").value.toLowerCase(),t=L("#results");t.replaceChildren();const o=document.createDocumentFragment(),n=e.trim();q0.hidden=!!n,n||(L("#shuffle small").textContent="Board a moving service");for(const[a,i,r,s=1200,l,c,f=0]of[["Central Station",153,337,203,.43],["Helsinki Cathedral",731,402,245,.14],["Market Square",783,760,435,1.96],["South Harbour",925,858,340,.42,.235],...Kh(),["Station platforms",105,118,120,3.48,.29],["Olympic Stadium",-683,-1450,435,.6,.48],["Hietalahti Market Hall",-522,1264,195,2.45,.41],["Kaapelitehdas",-1996,1438,320,-1.5,.4],["Esplanadi",460,740,368,1.48],...Th().map(([,...d])=>d),...Lh.map(([,...d])=>d),...Rh.map(([,...d])=>d),...Qh]){if(!a.toLowerCase().includes(n))continue;const d=document.createElement("button");d.className="place",d.textContent=a,d.onclick=()=>{p1(i,r,s,l,c,f),L("#finder").hidden=!0},t.append(d)}for(let a of St.filter(i=>(i.mode+" "+i.line+" "+i.to).toLowerCase().includes(e)).sort((i,r)=>+(String(r.line).toLowerCase()===n)-+(String(i.line).toLowerCase()===n)||i.line.localeCompare(r.line,"fi",{numeric:!0})).slice(0,60)){const i=document.createElement("button"),r=document.createElement("b");r.textContent=a.line,r.style.color=sa[a.mode],i.dataset.mode=a.mode,i.append(r,a.to),i.onclick=()=>{ha(""),vo(a.id),Ae=!0,D0(a),L("#finder").hidden=!0},n&&String(a.line).toLowerCase()===n?o.append(i):t.append(i)}t.prepend(o),t.children.length||(t.textContent="No matching vehicles")}let ce,yl=!1;const kc=L("#trips");async function V0(e=!1,t){if(ce!=null&&ce.active&&!e)return ce.close();if(!yl){yl=!0,kc.setAttribute("aria-busy","true"),L("#finder").hidden=L("#source").hidden=!0,L("input").blur(),h1();try{ce??(ce=(await P0(async()=>{const{excursions:o}=await import("./excursions-CjT0baMp.js");return{excursions:o}},__vite__mapDeps([4,1,5]))).excursions({state:()=>({vehicles:St,selected:pt,online:Mo,time:Vr,w:W,h:N}),project:(o,n)=>Br(o,n,Y(o,n)+5),view:(...o)=>{p1(...o),V=re,Aa=o1(da,ae,ne,V),d1()},ride:o=>{const n=St.find(a=>a.id===o);return n?(n.mode==="metro"?(ha(""),vo(n.id),Ae=!0,D0(n)):w0(n),!0):!1},board:()=>w0()})),ce.open(e,t)}catch(o){console.error(o),j0("Side trips could not load. Please reload the map.")}finally{yl=!1,kc.removeAttribute("aria-busy")}}}kc.onclick=()=>V0();L("#punch").onclick=()=>V0(!0);const V2=gt.get("challenge");/^[a-z0-9]{1,12}$/i.test(V2??"")&&window.addEventListener("load",()=>V0(!1,V2),{once:!0});document.addEventListener("click",e=>{var t,o;ce!=null&&ce.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&ce.close()},!0);window.onkeydown=e=>{if(e.key==="Escape"&&(ce!=null&&ce.active))return ce.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return V0(e.key.toLowerCase()==="t");if(e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&w0(),e.key==="ArrowLeft"&&y0(-1),e.key==="ArrowRight"&&y0(1),e.key==="ArrowUp"||e.key==="ArrowDown"){const t=e.key==="ArrowUp"?.08:-.08;_e?xs(0,t):Me=t1(Me,t)}}e.key==="Escape"&&(L("#finder").hidden=L("#source").hidden=!0,vo(null))};const mi=new R;function Br(e,t,o=4,n={}){return mi.set(e,Q?0:Y(e,t)+o,t).project(H),n.x=(1+mi.x)*W/2,n.y=(1-mi.y)*N/2,n.visible=mi.z<1&&mi.z>0,n}const Qh=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...as(t,o)]),D8=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...as(t,o)]);function Jh(e){return!Q&&V<850&&e.mode!=="metro"}const wl=h4();let bl=!0;const vi=[],mn=[],rr=[],Ml=[],zl=[],lr=new Set,E8={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},cr=new Map;function U8(e){let t=cr.get(e);return t===void 0&&(t=Math.max(18,X.measureText(e).width/2+10),cr.size>=1024&&cr.clear(),cr.set(e,t)),t}function kl(e,t,o,n,a,i){var s;const r=zl[s=ka.length+mn.length]??(zl[s]={});r.x=t,r.y=o,r.w=n,r.h=i,r.id=a,e.push(r)}function j8(e,t,o){var r;if(_e||ce!=null&&ce.quiet||lt!==null||Vn!==null){bl||(X.clearRect(0,0,W,N),ka.length=0,lr.clear(),bl=!0);return}if(bl=!1,X.clearRect(0,0,W,N),X.textAlign="center",X.textBaseline="middle",rr.length=0,V>720){X.font=Q?"bold 13px Arial":"600 11px Arial",X.letterSpacing="2.6px",X.fillStyle=Q?"#2c4151":"#f1f7ffcc",X.shadowColor="black",X.shadowBlur=Q?0:5;for(let[s,l,c]of Q?Qh:D8){let f=Br(l,c,35);f.visible&&f.x>=-130&&f.x<W+130&&f.y>=-60&&f.y<N+60&&(Q||X.fillText(s,f.x,f.y),rr.push({...f,name:s}))}X.shadowBlur=0,X.letterSpacing="0px"}e&&l8(X,Br,e,sa[t.mode],V,Jh(t)),ka.length=vi.length=mn.length=0;const a=Math.max(130,V*1.35)**2,i=Le.smoothstep(V,215,285);for(let s of o){if(qn&&s.mode!==qn)continue;const l=(s.x-ae)**2+(s.z-ne)**2;if(!Q&&s.id!==pt&&l>a)continue;const c=Ml[r=vi.length]??(Ml[r]={p:{},v:null}),f=Br(s.x,s.z,4,c.p);if(!f.visible||f.x<0||f.x>W||f.y<0||f.y>N||V<220&&s.id!==pt&&s.mode!=="metro"&&Tm(H.position,s.x,Y(s.x,s.z)+4,s.z,Dr)||(c.priority=s.id===pt?2:Number(lr.has(s.id)),c.opacity=Q||s.id===pt?1:1-Le.smoothstep(l/a,.62,1),c.opacity<.05))continue;c.v=s,vi.push(c);const d=sa[s.mode];if(X.globalAlpha=c.opacity,Q){wl.regional(X,f.x,f.y,E8[s.mode]),kl(mn,f.x,f.y,6.5,s.id,6.5);continue}if(s.mode==="metro"){const h=s.id===pt?9:6;X.fillStyle=d,X.strokeStyle="white",X.lineWidth=2,X.beginPath(),X.arc(f.x,f.y,h,0,Math.PI*2),X.fill(),X.stroke(),kl(mn,f.x,f.y,h+3,s.id,h+3);continue}i&&(X.globalAlpha*=i,wl.dot(X,f.x,f.y,d))}if(X.globalAlpha=1,Q){X.save(),X.font="bold 13px Arial",X.letterSpacing="2px",X.lineWidth=3.5,X.lineJoin="round",X.strokeStyle="#ffffffed",X.fillStyle="#233847";for(const s of rr)s.y+=u4(s,mn),X.strokeText(s.name,s.x,s.y),X.fillText(s.name,s.x,s.y);X.restore()}lr.clear(),vi.sort((s,l)=>l.priority-s.priority||l.p.y-s.p.y),X.font="bold 14px Arial";for(let{v:s,p:l,opacity:c}of vi){const f=sa[s.mode],d=s.id===pt;let h=l.x,u=l.y-(d&&s.mode!=="metro"?Math.max(57,Math.min(N*.32,N*Ao(s.mode)[0]*.63/V)):37),p=U8(s.line);!d&&p4(rr,ka,h,u,p,V>5e3)||u<20||h<p||h>W-p||!d&&(u<100&&(h<280||h>W-285)||u>N-110&&Math.abs(h-W/2)<340||h>W-96&&Math.abs(u-N/2)<238)||(X.globalAlpha=c,lr.add(s.id),kl(ka,h,u,p,s.id),X.strokeStyle=f,X.lineWidth=1.6,X.beginPath(),X.moveTo(h,u),X.lineTo(h,s.mode==="metro"?l.y-6:Le.lerp(u+22,l.y,i)),X.stroke(),wl.badge(X,h,u,p,f,d,Q,s.line))}X.globalAlpha=1,ka.push(...mn)}const Ea=A6(je,he,L("#portrait"),A8,Sh.prepare,()=>Ut),ht={};let _n=-1/0,Sl,Al=0,Pl=0,Cl={angle:0,lift:0},nn=0;function Sc(e){var se,te,ot,Pe;const t=lt!==null||Ae||_t.size>0||Ye!==null||Math.abs(V-re)>.001*V||Zt(e),o=p0.rate(e,t,V);if(document.hidden||!p0.ready(e,o)){!document.hidden&&!Q&&T2(he,H,!0),requestAnimationFrame(Sc);return}ve==null||ve.begin(e,o,Oo),cs.step(e-nn),lt===null?Sl=void 0:Sl??(Sl=e);const n=lt!==null&&(lt>0||Mh()||e-Sl>3200),a=_8(e,n&&!document.hidden);lt!==null?(lt+=a,[ae,ne,V,Me,le]=zm(lt),V*=no(.85*N/W,1,1.85),re=V):V+=(1-Math.exp(-11.9*Math.min(.09,(e-nn)*.001)))*(re-V);const i=V<2e3&&!Q&&!pt&&!(ce!=null&&ce.active)&&!Ur&&L("#finder").hidden,r=o<=12&&i,s=b8(e,ae,ne,i?V:0,!r),l=s.local;if(St=s.vehicles,(s.online!==Mo||!Vr&&s.time)&&(nr=0),Mo=s.online,Vr=s.time,pn=Math.floor(Vr),ve==null||ve.mark(3),Ur&&St.length&&(Ur=!1,vo(Lo||St[0].id),Gn(!!Lo||$a&&gt.get("view")==="deck",T8,Uh),V=re),(e-nr>500||!nr)&&(nr=e,s.time)){const K=Pu(s.time*1e3);L("time").textContent!==K&&(L("time").textContent=K);const be=Mo?"Live":"Replay";L("#status").textContent!==be&&(L("#status").textContent=be),L("#status").classList.toggle("live",Mo);for(const me of c1)xl[me]=0;for(const me of St)xl[me.mode]++;for(const me of L("nav").children){const He=String(me.dataset.mode?xl[me.dataset.mode]:St.length);me.lastChild.textContent!==He&&(me.lastChild.textContent=He)}}let c=St.find(K=>K.id===pt);pt&&!c&&vo(null);const f=r8(c),d=Math.floor(e/250);if(c){const K=c.mode!=="bus"&&c.mode!=="tram"&&c.mode!=="train";if(sr("#chase",c.mode==="metro"),sr("#cab",K),sr("#seat",K),sr("#alongside",K&&c.mode!=="ferry"),Ae){if(_e&&!At&&!(Qe&&(c.mode==="ferry"||c.mode==="train"))){const me=-c.angle*Math.PI/180,Ct=(c.mode==="ferry"?me+Gh():Qe&&ns?me-jh:Cm(Qe?me-2.225:me,le,re,s8(c.x,c.z,re,Qe),Qe?(Z,Re)=>Number.isFinite(Dr(c.x+Z,c.z+Re)):void 0))-le,q=Math.atan2(Math.sin(Ct),Math.cos(Ct)),oe=no((e-nn)*.001,0,.1);le+=no(q*(1-Math.exp(-oe*5)),-1.7*oe,1.7*oe)}if(ae=c.x,ne=c.z,_e&&!Qe&&c.mode==="train"){const me=-c.angle*Math.PI/180,He=((se=c.railOffsets)==null?void 0:se[2])??0;ae+=Math.sin(me)*24+Math.cos(me)*He,ne+=Math.cos(me)*24-Math.sin(me)*He}}if((E2!==d||!L("#line").textContent||L("#line").dataset.id!==c.id)&&(E2=d,L("#line").dataset.id=c.id,L("#line").textContent=pc[c.mode]+"  "+c.line,L("#line").style.color=sa[c.mode],L("h2").textContent=c.to,L("p").textContent=(c.speed==null?"—":Math.round(c.speed*3.6))+" km/h   ·   Vehicle "+c.id+(At?c.mode==="train"?" · Simulated carriage":" · Simulated driver":f?" · Estimated route":"")),U2!==pn||j2!==c.id||q2!==Mo){U2=pn,j2=c.id,q2=Mo;const me=M8(c.id,Mo),He=d8(me.points,me.cursor,pn),Ct=pn-c.time;L("#telemetry").hidden=!He.path&&!Number.isFinite(c.delay),L(".speed-history").style.color=sa[c.mode],L("#speed-path").setAttribute("d",He.path),L("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/He.scale+")"),L(".timing strong").textContent=Ct>9?"Stale report":Ct<0?"Awaiting data":f8(c.delay),L(".timing small").textContent=Ct>9?Ct+" s behind":"vs schedule"}const be=_e?"Unlock":Ae?"Stop following":"Follow vehicle";L("#follow").textContent!==be&&(L("#follow").textContent=be)}if(ae=no(ae,ea[0]+100,ea[1]-100),ne=no(ne,ea[2]+100,ea[3]-100),(V>2700||re>=Sa)&&Bh(),jr&&(Mc()||r&&Vh())){try{an=jr(),V<Sa&&an(ae,ne,Sa,le,W,N)}catch(K){console.warn("Regional map unavailable",K)}jr=null}const h=V>=Sa+(Q?0:100)&&!!an;h!==Q&&(Q=h,document.body.classList.toggle("regional",Q),_n=-1/0),Q?an(ae,ne,V,le,W,N):an&&(r||Mc())&&an.resume();const u=Qe&&(c==null?void 0:c.mode)==="train",p=u&&!At,m=Qe&&(c==null?void 0:c.mode)==="ferry",v=(Gt||u&&At)&&c&&Ea.ready(c.mode)&&V<105,y=(p?54:v?W<N?86:74:45)*x0;H.fov!==y&&(H.fov=y,H.near=v||p?.169:1,H.updateProjectionMatrix());const g=!v&&!p&&!m&&pt&&!Q&&W<660&&N>W?Math.min(N*.19,154):0;g&&!((te=H.view)!=null&&te.enabled)?H.setViewOffset(W,N,0,g,W,N):!g&&((ot=H.view)!=null&&ot.enabled)&&H.clearViewOffset();const x=!Ae&&!_e&&lt===null&&V<600;if(In&&x&&V*Math.sin(Me)<70){const K=V*Math.cos(Me),be=ae+K*Math.sin(le),me=ne+K*Math.cos(le);if(Math.abs(be-H.position.x)+Math.abs(me-H.position.z)>1e-5){const He=Am(H.position,be,me,Dr,o8);He&&(ae+=He.x-be,ne+=He.z-me)}}In=x&&(In||Math.abs(re-V)<.01);const w=Q?0:Y(ae,ne),b=u?X4(c,Ao(c.mode)[0],Y,W<N,v?Gt?"seat":"window":Eh==="side"?"side":"roof"):m?H4(c,Ge.value,w):At&&c?O4(c,Ao(c.mode)[0],W<N,Y,v):null;b&&(le=b.yaw),Cl=u||m||v?{angle:b.pitch,range:b.distance,lift:0}:Pm(ae,ne,le,(b==null?void 0:b.pitch)??v0(),(b==null?void 0:b.distance)??V,Ae,(K,be)=>Math.max(0,Dr(K,be,!!Ae)-w),Cl,(e-nn)*.001,(K,be)=>(Ae?Y:a8)(K,be)-w);const z=1-Math.exp(-.01046*Math.min(90,e-nn));nn=e;const{angle:M,range:S}=Cl;H.position.set(ae+S*Math.cos(M)*Math.sin(le),w+S*Math.sin(M),ne+S*Math.cos(M)*Math.cos(le));const A=o1(da,ae,ne,S);Aa+=(A-Aa)*z,Math.abs(Aa-A)<.001&&(Aa=A);const k=Qe?-c.angle*Math.PI/180:0,P=b?0:Qe&&ns?1.6-Ao(c.mode)[0]/2:Qe?Im(le-k,S*Math.cos(M),W/N,Ao(c.mode)[0],c.mode==="bus"?3.37:Ao(c.mode)[1],c.mode==="bus"?.34:.65):0;b?H.lookAt(ae+b.aim.x,w+b.aim.y,ne+b.aim.z):H.lookAt(ae+Math.sin(k)*P,w+(Qe?1.35:_e?c.mode==="ferry"?4.1:1.8:Aa),ne+Math.cos(k)*P),_e&&(Ui||rs)&&(pi.setFromQuaternion(H.quaternion,"YXZ"),pi.y+=Ui,pi.x=no(pi.x+rs,-1.52,1.52),H.quaternion.setFromEuler(pi)),H.updateMatrixWorld(),ve==null||ve.mark(4);const T=r&&V>850&&e>6500?640:180;Oo!==1&&e-_n>T&&(n8(ae,ne,Ut,Q?V:Math.min(V,Sa-1),H,he),_n=e),ve==null||ve.mark(5);const C=b?Math.atan2(H.position.x-ae-b.aim.x,H.position.z-ne-b.aim.z):le;L("#north svg").style.transform="rotate("+(C+Ui)+"rad)";const I=Q||Me>1.5?"3D":"2D";L("#tilt").textContent!==I&&(L("#tilt").textContent=I);let _=S*.828/N,D=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(K=>K/_>45)||1e3;const F=Math.round(D/_)+"px";L("#scale").style.width!==F&&(L("#scale").style.width=F);const E=D<1e3?D+" m":D/1e3+" km";L("#scale").textContent!==E&&(L("#scale").textContent=E),Q||ve==null||ve.gpu();let B;if(!Q){y4(ht,ae,ne,S,H.position),Sd(ht.x,ht.z,ht.range),Ah(ht.x,ht.z,ht.range,h0),gl.setFromProjectionMatrix(I8.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse));const K=Wu(H,V,Ut,e),be=Jp(ht.x,ht.z,ht.range,e*.001,H.position,void 0,gl,K);B=Sh(ht.x,ht.z,ht.range,e*.001,l,H.position,be,gl,K)}P8(e,H,St,v,Q,B),Q||J6(ht.x,ht.z,ht.range,Ut,he.domElement.height,H.position),Q||Hu(he,je,ae,ne,V,_0()||Oo===1),ve==null||ve.mark(6);const O=At&&!v&&!m&&!u&&b;if(Z4(he,je,O?ae+b.aim.x:ae,O?ne+b.aim.z:ne,V,Ut,e,!Oo&&Ae&&c&&!Q&&c.mode!=="metro",!!O),Ea.instruments(v||(c==null?void 0:c.mode)==="train"&&V<105?c:null,f,d*.25),Ea(l,qn,c,ae,ne,V,v,H,Q,_e),k8(!_e&&f&&Jh(c)?f:null,c&&sa[c.mode],he.domElement.height/N),Oo&&++Oo>2&&(Oo=0),ve==null||ve.mark(7),!Q){a4(l,qn,ae,ne),C8(H,e*.001),E5(he,je,H,V,Ut,e,_e&&(c==null?void 0:c.mode)==="ferry"),$u(he,je),Kp();const K=o<=12&&V>850&&e>5500;T2(he,H),vp(he,je,H,Ut,K?e:0)}if(ve==null||ve.mark(8),j8(f,c,l),ce!=null&&ce.active&&ce.frame(e),ve==null||ve.mark(9),ve==null||ve.finish(Q,V,ae,ne),e>2700&&!Q){const K=qh.sample(e,o<60);K!==Ut&&!Zt()&&(Ut=K,$h())}if(++Al&&e-Pl>1e3){const K=Math.round(Al*1e3/(e-Pl));L("#fps").textContent=K+" FPS"+(o<=15?" · idle":""),e>1500&&(!qr||!zc||!m0)&&!Q&&((Pe=window.requestIdleCallback)==null||Pe.call(window,F8)),!jn&&e>5e3&&K>=11&&o===12&&V<1750&&!Q&&!Zt()&&v4(ae,ne,V,()=>!document.hidden&&!Zt()&&lt===null&&!Ae&&!Q),Al=0,Pl=e,!L("#finder").hidden&&!L("#results").children.length&&m1()}requestAnimationFrame(Sc)}if(!f1&&!$a&&!Lo&&(u0==="day"||u0==="night")){const e=gt.get("view"),t=Kh(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks"],n=Ih?Th():_h?Lh:Fh?Rh:null,a=n?(n.find(([i])=>i===e)??n[0]).slice(1):t[o.indexOf(e)]??t[0];p1(...a.slice(1)),V=re,Aa=o1(da,ae,ne,V)}A3().then(q8);function q8(){var e;y8()&&Ea.prepareOpening(),he.extensions.has("KHR_parallel_shader_compile")&&G3(he,je,H,Ut),(e=window.requestIdleCallback)==null||e.call(window,()=>{!document.hidden&&!Zt()&&Ea.warmCabins()}),fm(mt,Ea.openingLandmarks),fp(mt),requestAnimationFrame(t=>{Sc(t),K2(),setTimeout(()=>{mc=W4(mt)},0),setTimeout(()=>{mt.add(q4())},0)})}export{U6 as R,B6 as S,O6 as X,P0 as _,we as a,ds as b,ms as c,A4 as l,_o as m,f8 as o};
