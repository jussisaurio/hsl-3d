const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ortho-stream-BzLlr1CN.js","assets/core-Cl0FQNoU.js","assets/three-B8_Cmz9H.js","assets/vehicle-model-CEn_8Cej.js","assets/traffic-ahead-CkC9cHG7.js","assets/harbor-meshes-Bne0CqBB.js","assets/mesh-sphere-DSP8yTmR.js","assets/temporal-BEgPKIap.js","assets/landmark-meshes-Bm8peZPl.js","assets/overview-fz1AE9ck.js","assets/overview-B-YMMjus.css","assets/excursions-Cpos4NHK.js","assets/excursions-AGU4SNA6.css"])))=>i.map(i=>d[i]);
import{c as Ae,W as C3,S as xr,U as yr,t as _3,r as pe}from"./three-B8_Cmz9H.js";import{cf as Ht,b as Nt,K as rt,ai as Pl,am as Cl,aa as Me,an as ge,ac as ue,a8 as B,aN as T3,M as ce,a9 as Pt,cg as On,g as D,au as _l,V as zt,a as Yt,ch as Ye,ap as B0,ci as N0,D as $e,I as go,a0 as vd,bc as Gn,az as Xt,L as Xa,cj as L3,ck as I3,cb as qt,b0 as Ot,cl as ze,C as De,cm as _t,cn as F3,ax as $0,a_ as to,co as bt,cp as Ya,cq as D3,ab as fe,cr as kt,cs as Tl,ct as We,cu as Oe,cv as R3,cw as Fn,cx as E3,cy as gd,cz as U3,cA as Ll,cB as Dn,b3 as q3,cC as Il,cD as Rn,cE as j3,aX as xd,cF as W3,cG as ao,cH as V3,f as B3,aj as N3,bN as $3,ah as yd,ca as O3,cI as wd,cJ as bd,c2 as G3,S as Md,cK as H3,aW as O0,cL as G0,cM as N1}from"./core-Cl0FQNoU.js";import Ut from"/hsl-3d/assets/data-13f8dfd8ce35a4c383dc7bb7.js";import{s as Ne,d as Ra,e as Si,u as ft,c as X3,o as Y3,h as Z3,w as K3,p as Zr,t as En,f as Yn,g as Q3,j as J3,k as Zn,r as $1,i as ep,m as tp,l as op,n as ap,q as O1,v as np,x as Fo,y as ip,z as sp,A as rp,B as Po}from"./vehicle-model-CEn_8Cej.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function o(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=o(n);fetch(n.href,i)}})();const lp="modulepreload",cp=function(e){return"/hsl-3d/"+e},G1={},yo=function(t,o,a){let n=Promise.resolve();if(o&&o.length>0){let r=function(d){return Promise.all(d.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));n=r(o.map(d=>{if(d=cp(d),d in G1)return;G1[d]=!0;const c=d.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":lp,c||(f.as="script"),f.crossOrigin="",f.href=d,l&&f.setAttribute("nonce",l),document.head.appendChild(f),c)return new Promise((h,p)=>{f.addEventListener("load",h),f.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return n.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})},H1=36e5,fp=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let X1;const Sa=new Map;function H0(e){const t=Math.floor(e/H1);if(!Sa.has(t)){X1??(X1=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"}));let o,a;for(const n of X1.formatToParts(t*H1))n.type==="weekday"&&(o=fp.indexOf(n.value)),n.type==="hour"&&(a=Number(n.value));Sa.size>=24&&Sa.delete(Sa.keys().next().value),Sa.set(t,{hour:t,day:o,h:a})}return Sa.get(t)}function dp(e){const{h:t}=H0(e),o=a=>String(a).padStart(2,"0");return o(t)+":"+o(Math.floor(e/6e4)%60)+":"+o(Math.floor(e/1e3)%60)}function zd(e){for(const t of e)Sa.set(t.hour,t)}const Vc=[];function Fl(e){let t=!0;function o(){t&&(e(),t=!1)}return Vc.push(o),o}function kd(){if(!Vc.length)return;const e=()=>{Vc.shift()(),kd()};globalThis.requestIdleCallback?requestIdleCallback(e,{timeout:100}):setTimeout(e,0)}const U={value:!1};class up extends Ht{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const ut=new up;let Bc=0;function Dl(){Bc++}ut.addEventListener("childadded",Dl);ut.addEventListener("childremoved",Dl);const hp=24;function Sd(){return U.value?18:34}const so=new D;function pp(e,t,o,a,n){const i=e.matrixWorld.elements,r=e.projectionMatrix.elements,s=1/r[0],l=1/r[5],d=Math.abs(i[9])+Math.abs(i[1])*s+Math.abs(i[5])*l;so.subVectors(e.position,t);const c=Math.abs(so.x*i[0]+so.y*i[1]+so.z*i[2]),u=Math.abs(so.x*i[4]+so.y*i[5]+so.z*i[6]),f=Math.abs(so.x*i[8]+so.y*i[9]+so.z*i[10]),h=(e.position.y-150)/d-f;return Math.max(o*(c/s+f),a*(u/l+f))<2*(n-2)*h}function mp(){}function vp({child:e}){e.updateMatrixWorld(!0),Dl()}function gp(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=mp,e.addEventListener("childadded",vp),e.addEventListener("childremoved",Dl)}let ie;function xp(){const e=new Nt(1,1,{depthTexture:new Pl(1,1,Cl),minFilter:rt,magFilter:rt}),t=new Me;t.setAttribute("position",new ge([-1,-1,0,3,-1,0,-1,3,0],3));const o=new ue(t,new B({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Pt},border:{value:0},cubic:{value:!1},toOld:{value:new ce},toNew:{value:new ce},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:T3}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new ce,view:new ce,stamp:-1/0,lens:new _l,eye:new D,orientation:new On,previous:new ce,current:new ce,remaining:0}}function yp(e){ie!=null&&ie.borrowed&&ie.full===e&&(ie.version=-1)}function wr(e,t,o,a,n=null,i=!1,r=490){var z;ie||(ie=xp(),t.add(ie.copy));const{copy:s,target:l,projection:d,view:c}=ie,{width:u,height:f}=e.domElement,h=s.material.uniforms,p=!!n&&i,m=n?i?Sd():0:U.value?0:hp,v=u+2*m,g=f+2*m,x=n?u:v,y=n?f:g,w=ie.full===n&&ie.day===U.value&&ie.version===Bc&&ie.border===m&&l.width===x&&l.height===y&&d.equals(o.projectionMatrix)&&a>=ie.stamp,b=w&&c.equals(o.matrixWorldInverse),M=m?ie.lens:o;if(m&&!b){M.copy(o,!1);const S=M.projectionMatrix.elements;S[0]*=u/v,S[5]*=f/g,S[8]*=u/v,S[9]*=f/g,M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),ie.current.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)}const k=i&&o.position.y>=500&&!((z=o.view)!=null&&z.enabled)&&(!!n||!U.value),A=k&&w&&!b&&ie.remaining>0&&a-ie.stamp<37&&Math.abs(ie.orientation.dot(o.quaternion))>.99999999&&ie.eye.distanceTo(o.position)*f*o.projectionMatrix.elements[5]<(n?2*(m-2):40)*(o.position.y-150)&&pp(o,ie.eye,u,f,m);if(h.fresh.value=!A,h.border.value=m,h.cubic.value=p&&U.value,A)ie.remaining--,h.toOld.value.multiplyMatrices(ie.previous,ie.current.invert()),h.toNew.value.copy(h.toOld.value).invert();else if(!b||a-ie.stamp>=r){ie.borrowed=p,ie.border=m,l.setSize(x,y),h.inverseSize.value.set(1/v,1/g),ie.remaining=k?2:0,ie.eye.copy(o.position),ie.orientation.copy(o.quaternion),ie.previous.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),ie.full=n,ie.day=U.value,ie.stamp=a,ie.version=Bc,d.copy(o.projectionMatrix),c.copy(o.matrixWorldInverse);try{e.setRenderTarget(n||l),e.render(ut,M),n&&!p&&(e.setRenderTarget(l),h.image.value=n.texture,h.depths.value=n.depthTexture,s.visible=!0,e.render(s,o))}catch(S){throw ie.version=-1,S}finally{e.setRenderTarget(n),s.visible=!1,h.image.value=l.texture,h.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}p&&(e.setRenderTarget(l),h.image.value=n.texture,h.depths.value=n.depthTexture,s.material.uniformsNeedUpdate=!0),ut.visible=!1,s.visible=!0;try{return e.render(t,o),p?l:n}finally{ut.visible=!0,s.visible=!1}}const Nc="/detail-index.pack",wp="/detail-compact.pack";function bp(e){return typeof e=="string"&&(e.startsWith("/city/walls/")||e.startsWith("/city/openings/")||e.startsWith("/roofs/survey/")||e.startsWith("/city/detail/")&&!e.endsWith(".json"))}function Mp(e,t,o=Nc){let a;return function(){return a??(a=t(o).then(async i=>{if(!i.ok)throw Error("Detail index HTTP "+i.status);const r=await i.json();Object.assign(e,r)}).catch(i=>{throw a=void 0,i}))}}var ud;const Ai=((ud=Ut)==null?void 0:ud[Nc])&&Mp(Ut,()=>be(Ae()?wp:Nc));function zp(){Ai==null||Ai().catch(()=>{})}function ms(e){return!Ut||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(Ut[e]??e.slice(1))}let Ad=!0;queueMicrotask(()=>{Ad=!1});async function be(e,t){var n,i;Ad&&await Promise.resolve(),Ai&&!Ut[e]&&bp(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await Ai(),(i=t==null?void 0:t.signal)==null||i.throwIfAborted());const o=ms(e),a=await globalThis.fetch(o,t);return!Ut||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}const kp=10.68,Sp=`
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
}`;function Pd(e,t){let o=0;for(let a=0;a<e.length;a+=8){const n=a+t,i=e[n],r=e[n+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(a!==o&&e.copyWithin(o,a,a+8),o+=8)}return e.subarray(0,o)}const Ql=e=>Math.abs(Math.sin(e)*43758.5453)%1;function Ap(e,t,o){return[Ql(e*7+t*13+o*2),.21+.65*Ql(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),Ql(o*7+e*3)]}const Za={paneImage:{value:null},panePlane:{value:new zt},paneRect:{value:new zt}},vs=`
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
`;function sa(e,t,o,a,n,i,r,s=1){const l=Math.hypot(o,a);o/=l,a/=l;const d=e*a-t*o;return{nx:o,nz:a,offset:e*o+t*a,left:d-n/2,right:d+n/2,bottom:i,top:r,density:s}}function tn(e,t,o,a,n,i,r){const s=Math.sin(i),l=Math.cos(i);return sa(e+r*s,t+r*l,s,l,o,a,n,.72)}const Pp=[tn(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),tn(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),tn(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),tn(140.26,395.51,11.12,8.02,19.01,.054,1.05),tn(177.3,382.35,35,4.57,13.95,.054,.4445),tn(107.08,386.46,27.56,5,13.35,.054,.2805),sa(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],$c=new Map;function Bi(e,t){t!=null&&t.length?$c.set(e,t):$c.delete(e)}function Cp(e){const t=new Map;for(let a=0;a<e.length;a+=8){const[,n,i,r,s,l,d,c]=e.subarray(a,a+8),u=sa(n+.048*s,r+.048*l,s,l,d,i-c/2,i+c/2),f=Math.round(u.nx*2e3)+":"+Math.round(u.nz*2e3)+":"+Math.round(u.offset*10),h=t.get(f);if(!h){u.area=d*c,t.set(f,u);continue}h.left=Math.min(h.left,u.left),h.right=Math.max(h.right,u.right),h.bottom=Math.min(h.bottom,u.bottom),h.top=Math.max(h.top,u.top),h.area+=d*c}const o=[...t.values()];for(const a of o)a.density=Math.min(.83,a.area/((a.right-a.left)*(a.top-a.bottom)));return o}const Cd=new Yt,Kr=new ce,Kn=new D,bo=new Float64Array(24),_p=new Float64Array(24);function Tp(e){Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Cd.setFromProjectionMatrix(Kr)}function Lp(e,t){const{nx:o,nz:a,offset:n,left:i,right:r,bottom:s,top:l}=e,d=o*t.x+a*t.z-n;if(d<.38||d>104)return 0;const c=t.x*a-t.z*o;if(c<i-105||c>r+105||t.y>l+78)return 0;let u=bo,f=_p,h=8;bo[0]=bo[6]=i,bo[2]=bo[4]=r,bo[1]=bo[3]=s,bo[5]=bo[7]=l;for(const g of Cd.planes){const x=g.normal,y=x.x*a-x.z*o,w=g.constant+n*(x.x*o+x.z*a);let b=0,M=u[h-2],k=u[h-1],A=y*M+x.y*k+w;for(let S=0;S<h;S+=2){const P=u[S],_=u[S+1],C=y*P+x.y*_+w;if(A<0!=C<0){const T=A/(A-C);f[b++]=M+T*(P-M),f[b++]=k+T*(_-k)}C>=0&&(f[b++]=P,f[b++]=_),M=P,k=_,A=C}if(b<6)return 0;h=b;const z=u;u=f,f=z}let p=0,m,v;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let g=0;g<=h;g+=2){const x=u[g%h],y=u[g%h+1];Kn.set(o*n+a*x,y,a*n-o*x).applyMatrix4(Kr),g&&(p+=m*Kn.y-v*Kn.x),m=Kn.x,v=Kn.y,e.lo=Math.min(e.lo,x),e.hi=Math.max(e.hi,x),e.min=Math.min(e.min,y),e.max=Math.max(e.max,y)}return Math.abs(p)*.125*e.density*(1-Ye.smoothstep(d,65,104))}function Ip(e,t,o,a){const{nx:n,nz:i,offset:r}=o,s=n*t.x+i*t.z-r,l=t.x*i-t.z*n;e.position.set(t.x-2*s*n,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-n,-i),0);const d=.11+.06*(o.hi-o.lo),c=.11+.06*(o.max-o.min),u=o.lo-d,f=o.hi+d,h=o.max+c,p=o.min-c;a.set(u,p,1/(f-u),1/(h-p)),e.near=s+.21,e.far=s+480;const m=e.near/s;e.projectionMatrix.makePerspective((l-f)*m,(l-u)*m,(h-t.y)*m,(p-t.y)*m,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const Pi=new _l,Y1=new D;Pi.isGlazingCamera=!0;let Oc,Mo,Jl,Z1=-1/0,K1=-1/0,Q1=-1/0;const br=new zt,_d=new zt,Gc=new Yt;let Ci=!1;function Fp(e,t,o,a){var x;Ci=!1;const{panePlane:n}=Za,i=e.position,r=Ae(),s=Math.min(60,a-Q1);Q1=a;const l=n.value.w;if(br.copy(n.value).w=0,t>155||i.y>94||o<.69){Mo=null;return}Tp(e);let d=0,c=0,u;function f(y){for(const w of y){const b=Lp(w,i),M=b*(w===Mo?1.26:1);w===Mo&&(c=b),M>d&&(d=M,u=w)}}f(Pp);for(const[y,w]of $c)y.visible&&((x=y.parent)!=null&&x.visible)&&f(w);const h=r?.065:.018;if(d<h){Mo=null;return}if(u!==Mo&&c>h&&Jl===U.value&&l>.03){br.w=Math.max(0,l-s/92);return}const p=u;p!==Mo&&(K1=a-(Mo?0:136));const m=p!==Mo||Jl!==U.value,g=Y1.distanceToSquared(i)<4e-4?r?82:32:r?32:12;return(m||a-Z1>=g)&&(Mo=p,Jl=U.value,Z1=a,Y1.copy(i),Ip(Pi,i,p,_d),Gc.setFromProjectionMatrix(Kr.multiplyMatrices(Pi.projectionMatrix,Pi.matrixWorldInverse)),Ci=!0,Oc??(Oc=new Nt(r?320:640,r?192:384,{minFilter:rt}))),br.set(p.nx,p.nz,p.offset,Ye.smoothstep(d,h,h*2.7)*Ye.smoothstep(a-K1,0,136)),Ci?Gc:null}function Dp(e,t,o){const{paneImage:a,panePlane:n,paneRect:i}=Za;if(Ci){Ci=!1,n.value.w=0,i.value.copy(_d);const r=e.getRenderTarget();a.value=null;try{o==null||o(Gc),e.setRenderTarget(Oc),e.render(t,Pi)}finally{o==null||o(),e.setRenderTarget(r),a.value=Oc.texture}}n.value.copy(br)}const ot=new B0(-1,1,1,-1,.5,2400),Td=new D(.72,1,.54).normalize();ot.position.copy(Td);ot.lookAt(0,0,0);ot.layers.set(1);const Rp=new N0({side:$e,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),de={sunScroll:{value:new Pt},sunDepth:{value:null},sunMatrix:{value:new ce},sunParams:{value:new D(0,0,0)}},ye=`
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
`;function Ep(e,t,o,a,n){const i=e>0?8-e:0,r=t>0?8-t:0;e&&J1(i,0,Math.abs(e),8,o,a,n),t&&J1(Math.max(0,-e),r,8-Math.abs(e),Math.abs(t),o,a,n)}function J1(e,t,o,a,n,i,r){for(let s=t;s<t+a;){const l=s+i&7,d=Math.min(8-l,t+a-s);for(let c=e;c<e+o;){const u=c+n&7,f=Math.min(8-u,e+o-c);r(c,s,u,l,f,d),c+=f}s+=d}}let Is,Fs,ef,Hc=850,Ld=!1,Kt,_i=!0,Xc,Yc,bn;const Jo=new D,Up=ot.quaternion.clone().invert();function da(){_i=!0}function qp(e,t,o,a,n,i=!1){const r=de.sunParams.value;if(r.z=U.value?1-Ye.smoothstep(n,850,1550):0,!r.z)return;const s=Ld&&n<Hc;if(i&&Kt&&bn&&!s)return;if(!Kt){const p=Ae()?1024:2048;p===1024&&(Hc=1300);const m=new Pl(p,p,Cl);m.wrapS=m.wrapT=go,m.compareFunction=vd,m.magFilter=m.minFilter=rt,Kt=new Nt(p,p,{format:Gn,depthTexture:m}),r.x=1/p}const l=n<86||bn===160&&n<116,d=n>440||bn===1024&&n>=300,c=l?160:d?1024:448,u=c/8;Jo.set(o,18,a).applyQuaternion(Up);const f=Math.round(Jo.x/u)*u,h=Math.round(Jo.y/u)*u;!_i&&!s&&Xc===f&&Yc===h&&bn===c||jp(e,t,f,h,c,n)}function jp(e,t,o,a,n,i){const r=de.sunParams.value,s=n/8,l=(o-Xc)/s,d=(a-Yc)/s,c=!_i&&n===bn&&n===1024&&Math.abs(o-Is)<=n&&Math.abs(a-Fs)<=n&&i>=Hc&&Math.abs(Jo.z-ef)<400&&Math.abs(l)+Math.abs(d)===1;c||(Is=o,Fs=a,ef=Jo.z,Jo.set(o,a,Jo.z).applyQuaternion(ot.quaternion),ot.position.copy(Jo).addScaledVector(Td,1200),ot.updateMatrixWorld());const u=(o-Is)/s&7,f=(a-Fs)/s&7,h=o-Is-n/2,p=a-Fs-n/2,m=Kt.width/8;function v(b,M,k,A){ot.left=h+b*s,ot.bottom=p+M*s,ot.right=ot.left+k*s,ot.top=ot.bottom+A*s,ot.updateProjectionMatrix()}function g(b,M,k,A,z,S){v(b,M,z,S),Kt.viewport.set(k*m,A*m,z*m,S*m),Kt.scissor.copy(Kt.viewport),Kt.scissorTest=c,e.setRenderTarget(Kt),e.render(t,ot)}_i=!1;const x=e.getRenderTarget(),y=t.overrideMaterial,w=t.background;try{t.background=null,t.overrideMaterial=Rp,c?Ep(l,d,u,f,g):g(0,0,0,0,8,8),v(0,0,8,8),de.sunScroll.value.set(u/8,f/8),r.y=n/Kt.width*1.35,de.sunMatrix.value.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),Ld=c,Xc=o,Yc=a,bn=n,de.sunDepth.value=Kt.depthTexture}catch(b){throw _i=!0,b}finally{e.setRenderTarget(x),t.overrideMaterial=y,t.background=w}}function Wp(e,t=!1,o){const a=t?o??new Int8Array(e.length/5*4):new Float32Array(e.length/5*3);for(let n=0,i=0;n<e.length;n+=15){const r=e[n+5]-e[n],s=e[n+6]-e[n+1],l=e[n+7]-e[n+2],d=e[n+10]-e[n],c=e[n+11]-e[n+1],u=e[n+12]-e[n+2],f=s*u-l*c,h=l*d-r*u,p=r*c-s*d,m=Math.sqrt(f*f+h*h+p*p)||1,v=t?Math.round(127*f/m):f/m,g=t?Math.round(127*h/m):h/m,x=t?Math.round(127*p/m):p/m;for(let y=n;y<n+15;y+=5)a[i++]=v,a[i++]=g,a[i++]=x,t&&(a[i++]=0)}return a}const tf=827085640,Vp=843862856,of=860640072,Bp=877417288,ec=128,Np=Uint16Array.from({length:216},(e,t)=>512|t%6|Math.floor(t/6)%6<<3|Math.floor(t/36)<<6);function $p(e,t=0,o){const a=new Uint8Array(e,t),n=new DataView(e,t);if(a.length<8&&!t)return e;const i=n.getUint32(0,!0),r=i===Bp;if(!r&&i!==of&&i!==Vp&&i!==tf){if(t)throw Error("Missing survey stream");return e}const s=n.getUint32(4,!0);if(!s||s%3||s>(r?1.5:.5)*a.length)throw Error("Invalid survey size");const l=new Uint32Array(new ArrayBuffer(s*20),0,s*5),d=new Float32Array(l.buffer),c=new Float32Array(2),u=new Float32Array(2);let f=8;for(const h of[0,3]){const p=h===0?3:2,m=n.getUint32(f,!0),v=n.getUint32(f+4,!0);f+=8;const g=h===3&&(r||i===of),x=f+v;let y=x+(g?6*m+8*Math.ceil(m/ec):m*p*4);if(m>s||y>a.length)throw Error("Truncated survey");const w=new Uint32Array(m),b=new Uint32Array(p);let M=0,k=f,A=1;if(r&&(f+=s/3,f>x))throw Error("Truncated survey tags");for(let z=h;z<l.length;z+=5){let S=5,P;if(r){if(A===1&&(A=Np[a[k++]],!A))throw Error("Invalid survey tags");S=A&7,A>>>=3}let _=-1;if(S===5){let C=0,T=0;do{if(f>=x||T>21)throw Error("Invalid survey code");P=a[f++],C|=(P&127)<<T,T+=7}while(P&128);if(C>M||r&&!C)throw Error("Invalid survey reference");C&&(_=w[M-C])}else if(S&&(_=z-5*S,_<h))throw Error("Invalid recent corner");if(_>=0)l[z]=l[_],l[z+1]=l[_+1],p===3&&(l[z+2]=l[_+2]);else{if(M>=m)throw Error("Missing survey literal");if(g){if(M%ec===0){const C=x+6*m+8*(M/ec);c[0]=n.getFloat32(C,!0),c[1]=n.getFloat32(C+4,!0)}for(let C=0,T=x+M;C<2;C++,T+=3*m){const R=a[T]|a[T+m]<<8,N=R>>>1^-(R&1);let oe=a[T+2*m];if(oe===255){oe=0;let G=0;do{if(y>=a.length||G>28||(P=a[y++],G===28&&P>15))throw Error("Invalid atlas correction");oe|=(P&127)<<G,G+=7}while(P&128)}d[z+C]=u[C]+N*c[C],l[z+C]+=oe>>>1^-(oe&1),u[C]=Number.isFinite(d[z+C])?d[z+C]:0}}else for(let C=0,T=x+M;C<p;C++,T+=4*m){const R=a[T]|a[T+m]<<8|a[T+2*m]<<16|a[T+3*m]<<24;i===tf?l[z+C]=R:l[z+C]=b[C]=b[C]+(R>>>1^-(R&1))}w[M++]=z}}if(M!==m||f!==x)throw Error("Invalid survey dictionary");f=y}if(f!==a.length)throw Error("Unexpected survey bytes");return l.buffer}const Op=826561352,tc=96;async function Gp({source:e}){const t=await e.arrayBuffer();if(t.byteLength<tc)throw Error("Short detail header");const[o,a,n,i]=new Uint32Array(t,0,4),r=tc+i*4;if(o!==Op||n>1||!a||a%3||i!==Math.ceil(a/96)*6||r+8>t.byteLength||new DataView(t).getUint32(r+4,!0)!==a)throw Error("Invalid compiled detail");const s=new Float64Array(t,16,10);if(!s.every(Number.isFinite)||s[9]<0)throw Error("Invalid detail bounds");const l=new Float32Array($p(t,r));return{vertices:l,normals:Wp(l),boxes:new Float32Array(t,tc,i).slice(),bookshop:!!n,min:[s[0],s[1],s[2]],max:[s[3],s[4],s[5]],center:[s[6],s[7],s[8]],radius:s[9]}}let on,Hp=0,oc=!1;const an=new Map;function jo(e,t={},o){async function a(){const n=o&&await Gp(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:n}:i}return oc||typeof Worker>"u"?a():new Promise((n,i)=>{const r=()=>a().then(n,i);if(!on){try{on=new Worker(new URL("/hsl-3d/assets/decode-map.worker-B4gAzaK4.js",import.meta.url),{type:"module"})}catch{oc=!0,r();return}on.onmessage=({data:{id:l,image:d,mesh:c,error:u}})=>{const f=an.get(l);an.delete(l),u?f.reject(new Error(u)):f.resolve(c?{image:d,mesh:c}:d)},on.onerror=()=>{oc=!0,on.terminate();for(const l of an.values())l.fallback();an.clear()}}const s=++Hp;an.set(s,{resolve:n,reject:i,fallback:r});try{on.postMessage({id:s,source:e,options:t,page:o})}catch{an.delete(s),r()}})}async function Id(e,t){const o=await be(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const a=await jo(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(a.close(),t.throwIfAborted()),a}function af(e,t){const{width:o,height:a}=t;e.drawImage(t,0,0);const{data:n}=e.getImageData(0,0,o,a);for(let i=0;i<n.length;i+=4){const r=n[i],s=n[i+2],l=Math.min(1,Math.max(0,(r-s-20)/61));n[i+3]=l*Math.max(0,r-157)*2.6}return{data:new Uint8Array(n.buffer),width:o,height:a}}function Xp(){var c,u,f;const e=new Xt(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Xa,e.magFilter=rt,e.needsUpdate=!0;const t="/facades.webp",o="/facades-small.webp";let a=!1,n=0,i;const r=(u=(c=globalThis.document)==null?void 0:c.getElementById)==null?void 0:u.call(c,"city"),s=e.image;function l(h,p){h.width<=e.image.width||(e.dispose(),i=p,e.image=h,e.source.dataReady=!0,e.needsUpdate=!0)}r&&typeof createImageBitmap=="function"&&(e.onUpdate=()=>{!i||e.image===s||(e.image.data=null,e.source.dataReady=!1)},r.addEventListener("webglcontextlost",()=>e.dispose()),r.addEventListener("webglcontextrestored",async()=>{if(e.image.data||!i)return;const h=i;e.image=s,e.source.dataReady=!0,e.needsUpdate=!0;try{const p=await createImageBitmap(h);try{const m=new OffscreenCanvas(p.width,p.height);l(af(m.getContext("2d"),p),h)}finally{p.close()}}catch{if(i!==h)return;a=!1,n=0,e.userData.upgrade()}}));function d(h){function p(){h===o?e.userData.upgrade():(a=!1,n=performance.now()+3e4)}function m(){new L3().load(ms(h),v=>{const g=document.createElement("canvas");g.width=v.width,g.height=v.height,l(af(g.getContext("2d"),v))},void 0,p)}if(typeof OffscreenCanvas>"u")return m();be(h).then(v=>v.blob()).then(v=>{const g=new Worker(new URL("/hsl-3d/assets/facade.worker-BA0LPYwI.js",import.meta.url),{type:"module"});g.onmessage=({data:x})=>{g.terminate(),x?l(x,v):m()},g.onerror=()=>{g.terminate(),m()},g.postMessage(v)}).catch(m)}return e.userData.upgrade=()=>{a||performance.now()<n||(a=!0,d(t))},(f=Ut)!=null&&f[o]&&Ae()?d(o):e.userData.upgrade(),e}const we=`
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


float haze=1.-exp2(-rangeXZ*(.000235+.00022*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(3500.,9400.,rangeXZ)*(1.-aerial));
if(daylight) {

vec2 p=(cameraPosition-eye).xz;
float shadow=sin(dot(p,vec2(.0031,-.002)))+.57*sin(dot(p,vec2(.0028,.0067)));
color*=mix(vec3(1.02,1.,.959),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow));
color=max(vec3(.008),1.116*color-vec3(.069,.058,.042));
}else{
color=max(vec3(.006),color*vec3(1.065,1.072,1.14)-vec3(.025,.022,.021));
}

vec3 excess=max(color-.78,vec3(0.));
color=min(color,vec3(.78))+excess/(1.+excess*4.4);
return mix(color,horizonColor(ray),haze);
}
`,Ve={value:0},Ta={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new zt)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function Yp(e,t,o,a){let n=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,a-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(Ta.ferries.value[n].set(i.x,i.z,-Math.sin(r),Math.cos(r)),Ta.bends.value[n]=i.bend||0,Ta.speeds.value[n]=Ye.smoothstep(i.speed||0,.35,5.6),++n===4)break}Ta.boatCount.value=n}const Cn={cloudDome:{value:null},domeReady:{value:!1}},Rl=`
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
if(!daylight){


float overcast=1.-smoothstep(.02,.31,radiance.b-radiance.r);
vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,ray.y));
vec3 bounce=mix(vec3(.28,.211,.195),vec3(.085,.096,.156),smoothstep(.0,.47,ray.y));
radiance=mix(clear,bounce*(1.34-.62*radiance.g),overcast);
}
return mix(horizon,radiance,smoothstep(.002,.145,ray.y));
}
`,Zp=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${Rl}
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
`;async function Kp(){try{return await new Promise((e,t)=>{const o=new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"});o.onmessage=({data:a})=>e(a),o.onerror=o.onmessageerror=()=>{o.terminate(),t(Error("Sea worker unavailable"))}})}catch{const e=await be("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Qp(e){const t=new Xt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=go,t.generateMipmaps=!0,t.anisotropy=Ae()?1:2,t.magFilter=rt,t.minFilter=Xa,t.needsUpdate=!0,Ta.waveField.value=t,Kp().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=new Xt(o,256,256,Gn);n.wrapS=n.wrapT=go,n.generateMipmaps=!0,n.magFilter=rt,n.minFilter=I3,n.needsUpdate=!0;const i=Ae();Id(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new qt(s);l.wrapS=go,l.needsUpdate=!0,Cn.cloudDome.value=l,Cn.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new ue(new Ot(2,2),new B({depthWrite:!1,uniforms:{daylight:U,waveTime:Ve,...Cn,weather:{value:n}},vertexShader:`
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
      ${we}
      ${Rl}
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
}`}));r.renderOrder=100,r.frustumCulled=!1,e.add(r)}const Ti=[];let Fd=-1/0,nf=-1/0,sf=-1/0;function El(e){Fd=e+85}function Ct(e=performance.now()){return e<Fd}function Jp(e=performance.now()){return Ul(e)||Ct(e)&&e<sf?!0:(sf=e+330,!1)}function Zc(e){if(Ul(e)||Ct(e)&&e-nf<Ti[0].interval){requestAnimationFrame(Zc);return}nf=e,Ti.shift().resolve(),Ti.length&&requestAnimationFrame(Zc)}function Ze(e=125){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(t=>{Ti.push({resolve:t,interval:e}),Ti.length===1&&requestAnimationFrame(Zc)})}let X0=-1/0,Ni=-1/0;function Dd(e){El(e),e-Ni>120&&(X0=e),Ni=e}function Ul(e=performance.now()){return e-Ni<100&&e-X0<720}function ql(e=performance.now()){return e-Ni<2800}function em(e=performance.now()){return e-Ni<620&&e-X0<1450}function tm(){const e=[],t=[],o=[];for(const[r,s,l,d]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[c,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c*r,u*s,l),t.push(d);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,d=r*4+(s+1)%4;o.push(l,d,d+4,l,d+4,l+4)}const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(a,a+1,a+2,a,a+2,a+3);const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(n,n+1,n+2,n,n+2,n+3);const i=new Me;return i.setAttribute("position",new ge(e,3)),i.setAttribute("part",new ge(t,1)),i.setIndex(o),i}const Rd=tm(),Ed=`
uniform bool daylight;
attribute float part;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec3 variation;
flat varying float beam;
 ${we}
 ${ye}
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
}`,Ud=`
uniform sampler2D facades,horizon;
uniform vec2 origin;
uniform bool daylight;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec3 variation;
flat varying float beam;
 ${we}
 ${vs}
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
}`;let Ds;function om(){return Ds||(Ds=new ze(Rd,new B({vertexShader:Ed,fragmentShader:Ud,transparent:!0,depthWrite:!1}),1),Ds.setColorAt(0,new De)),Ds}function am(e,t,o){const a=new B({uniforms:{daylight:U,...de,...Za,facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:Ed,fragmentShader:Ud}),n=new ze(Rd,a,e.length/8);return n.name="Recessed windows",n.renderOrder=-2,qd(n,e,o),n}function qd(e,t,o){let a=0;const n=o?new Float32Array(t.length):t,i=new ce,r=new De;for(let s=0;s<t.length;s+=8){const[,l,d,c,u,f,h,p]=t.subarray(s,s+8);o&&(l-o.x)**2+(c-o.z)**2>21025||(o&&n.set(t.subarray(s,s+8),a*8),i.set(f*h,0,u,l,0,p,0,d,-u*h,0,f,c,0,0,0,1),e.setMatrixAt(a,i),r.fromArray(Ap(l,d,c)),e.setColorAt(a++,r))}e.count=a,e.visible=a>0,e.boundingSphere=null;for(const s of[e.instanceMatrix,e.instanceColor])!s||!a||(s.clearUpdateRanges(),s.addUpdateRange(0,a*s.itemSize),s.needsUpdate=!0);Bi(e,Cp(n.subarray(0,a*8))),o&&(e.userData.center={x:o.x,z:o.z})}function jd(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.panes&&(Bi(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}function Wd(e,t,o){var s;if(t>131){jd(e);return}const a=e.userData.windowJob;if(a){const l=(s=a.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&qd(a.panes,a.data,o);return}if(t>98)return;const n=e.userData.windowJob={controller:new AbortController},i=n.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;be("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)){if(l.byteLength%32)throw Error("Invalid opening records");await Ze(),!i.aborted&&(n.data=new Float32Array(l),e.name==="17-74616-37937"&&(n.data=Pd(n.data,1)),n.panes=am(n.data,r,o),e.add(n.panes))}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function nm(){const e=new Map;function t(o,a,n,i){let r=e.get(o);if(!r){r=document.createElement("canvas"),r.width=Math.ceil(a*2),r.height=n*2;const s=r.getContext("2d");s.setTransform(2,0,0,2,r.width/2,n),i(s),e.size>=80&&e.delete(e.keys().next().value),e.set(o,r)}return r}return{district(o,a,n,i){const r=t("district/"+i,180,32,s=>{s.textAlign="center",s.textBaseline="middle",s.font="600 11px Arial",s.letterSpacing="2.6px",s.fillStyle="#f1f7ffcc",s.shadowColor="black",s.shadowBlur=7,s.fillText(i,0,0)});o.drawImage(r,a-90,n-16,180,32)},regional(o,a,n,i){const r=t("r"+i,10,10,s=>{s.fillStyle=i,s.strokeStyle="white",s.beginPath(),s.arc(0,0,3.5,0,2*Math.PI),s.fill(),s.stroke()});o.drawImage(r,a-5,n-5,10,10)},dot(o,a,n,i){const r=t(i,42,42,s=>{s.fillStyle=s.shadowColor=i,s.shadowBlur=14,s.beginPath(),s.arc(0,0,4,0,7),s.fill(),s.shadowBlur=0,s.fillStyle="white",s.beginPath(),s.arc(0,0,2,0,7),s.fill()});o.drawImage(r,a-21,n-21,42,42)},badge(o,a,n,i,r,s,l,d){const c=r+(s?"s":"n")+(l?"r":"l")+d,u=t(c,2*i+36,64,f=>{f.shadowColor="#030819",f.shadowBlur=l?4:12,f.shadowOffsetY=4,f.beginPath(),f.roundRect(-i,-13,i*2,26,9),f.fillStyle=s?r:"#091526",f.fill(),f.shadowBlur=f.shadowOffsetY=0,f.strokeStyle=s?"white":r,f.lineWidth=1.6,f.stroke(),f.fillStyle=s?"#071221":"white",f.textAlign="center",f.textBaseline="middle",f.font="bold 14px Arial",f.fillText(d,0,1)});o.drawImage(u,a-u.width/4,n-32,u.width/2,64)}}}const vi=[0,-18,18,-34,34],Rs=new Uint32Array(vi.length);function im(e,t){Rs.fill(0);for(const a of t){if(Math.abs(a.x-e.x)>=55)continue;const n=a.y-e.y;if(!(Math.abs(n)>=46))for(let i=0;i<vi.length;i++)Math.abs(n-vi[i])<12&&Rs[i]++}let o=0;for(let a=1;a<vi.length;a++)Rs[a]<Rs[o]&&(o=a);return vi[o]}function sm(e,t,o,a,n,i){for(const l of e)if(Math.abs(l.x-o)<n+52&&Math.abs(l.y-a)<24)return!0;const r=n+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-a)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}function rm(){let e,t=0,o=0;return(a,n,i,r,s,l=.85)=>{const d=e;e={now:a,x:n,z:i,id:r==null?void 0:r.id};const c=(a-(d==null?void 0:d.now))/1e3;if(!d||c<=0||c>.6||d.id!==e.id){t=o=0;return}const u=(n-d.x)/c,f=(i-d.z)/c,h=u*t+f*o>.85*Math.hypot(u,f)*Math.hypot(t,o);t=u,o=f;const p=Math.hypot(u,f);if(!h||p<(r?2:12)||p>(r?60:450))return;const m=Math.min(145,p*(r?2.5:l)),v=u/p,g=f/p,x=r&&(s==null?void 0:s.line);if(x){let y=625,w,b,M;for(let k=1;k<x.length;k++){const A=x[k-1],z=x[k],S=z[0]-A[0],P=z[1]-A[1],_=S*v+P*g;if(_<=0||_*_<.36*(S*S+P*P))continue;const C=Math.max(0,Math.min(1,((n-A[0])*S+(i-A[1])*P)/(S*S+P*P))),T=A[0]+C*S,R=A[1]+C*P,N=(T-n)**2+(R-i)**2;N<y&&(y=N,w=k,b=T,M=R)}if(w){let k=m,A=b,z=M;for(let S=w;S<x.length;S++){const P=x[S][0]-A,_=x[S][1]-z,C=Math.hypot(P,_);if(C>=k)return{x:n+A-b+P*k/C,z:i+z-M+_*k/C};k-=C,A=x[S][0],z=x[S][1]}return}}return{x:n+m*v,z:i+m*g}}}function lm(){let e,t,o=0,a=0;function n(i){e.controller.abort(),e=null,o=i+1e4}return{demand(i){a+=i?1:-1},take(i){if((e==null?void 0:e.page)!==i)return;const r=e.task;return e=null,r},discard(i){(e==null?void 0:e.state)===i&&n(performance.now()),(t==null?void 0:t.state)===i&&(t=null)},update(i,r,s,l,d=!1){if(e&&(i-e.time>25e3||i-e.time>4e3&&!e.ready)&&n(i),d&&!a&&t&&i-t.time<=550)return;if(!s||a||e||i<o){t=null;return}if((t==null?void 0:t.page)!==s||i-t.time>550){t={page:s,state:r,time:i};return}t=null;const c=new AbortController,u=e={state:r,page:s,controller:c,time:i};u.task=l(s,r,c.signal).then(f=>(u.ready=!0,f)).catch(()=>(e===u&&n(performance.now()),null))}}}const cm=96,La=cm;function fm(e,t=5,o,a){const n=o?o.length:e.length/t,i=a??new Float32Array(Math.ceil(n/La)*6);for(let r=0,s=0;r<n;r+=La){let l=1/0,d=1/0,c=1/0,u=-1/0,f=-1/0,h=-1/0;for(let p=r,m=Math.min(r+La,n);p<m;p++){const v=(o?o[p]:p)*t;l=Math.min(l,e[v]),u=Math.max(u,e[v]),d=Math.min(d,e[v+1]),f=Math.max(f,e[v+1]),c=Math.min(c,e[v+2]),h=Math.max(h,e[v+2])}i[s++]=l-.1,i[s++]=d-.1,i[s++]=c-.1,i[s++]=u+.1,i[s++]=f+.1,i[s++]=h+.1}return i}const Qr=new Yt,gi=Qr.planes.slice(),ac=new ce,nc=new ce,rf=new ce,lf=new ce;let cf=!1;function dm(e,t){if(!(cf&&ac.equals(e.projectionMatrix)&&nc.equals(e.matrixWorldInverse)&&rf.equals(t))){ac.copy(e.projectionMatrix),nc.copy(e.matrixWorldInverse),rf.copy(t),lf.multiplyMatrices(ac,nc),Qr.setFromProjectionMatrix(lf.multiply(t));for(const o of Qr.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;cf=!0}}let Aa=6;function $i(e,t){for(let o=0;o<Aa;o++){const a=gi[o],n=a.normal;if(n.x*e[t+a.xCorner]+n.y*e[t+a.yCorner]+n.z*e[t+a.zCorner]+a.constant<0)return o&&(gi[o]=gi[0],gi[0]=a),!1}return!0}const jl=16,Eo=jl*6;function ff(e,t){const o=t??new Float32Array(Math.floor(e.length/Eo)*6);for(let a=0,n=0;n<o.length;a+=Eo,n+=6)for(let i=0;i<3;i++){let r=e[a+i],s=e[a+i+3];for(let l=a+i+6;l<a+Eo;l+=6)r=Math.min(r,e[l]),s=Math.max(s,e[l+3]);o[n+i]=r,o[n+i+3]=s}return o}function df(e,t,o,a){for(;o<a;)if(o%Eo===0&&o+Eo<=a&&!$i(t,o/jl))o+=Eo;else{if($i(e,o))break;o+=6}return o}function uf(e,t,o,a){for(;o>a;)if(o%Eo===0&&o-Eo>=a&&!$i(t,o/jl-6))o-=Eo;else{if($i(e,o-6))break;o-=6}return o}const hf=new D;function um(e,t,o){const a=new _t,n=new _t,i=new ce;for(let r=0;r<o.length;r+=3)a.expandByPoint(hf.fromArray(o,r));for(let r=o.length*jl;r<t.length;r+=3)a.expandByPoint(hf.fromArray(t,r));return n.copy(a),e.intersectsFrustum=function(r){return r.intersectsObject(this)?(i.equals(this.matrixWorld)||(i.copy(this.matrixWorld),n.copy(a).applyMatrix4(i)),r.intersectsBox(n)):!1},a}function hm(e,t,o){var a;for(let n=0;n<e.length;n++){if(o&&!o.has(n))continue;const i=(a=e[n].geometry.userData).hidden??(a.hidden=[]);i.length=0;for(const r of t.keys())for(const s of r.ranges)s[0]===n&&i.push(s);i.sort((r,s)=>r[1]-s[1])}}function gs(e,t,o,a=!1){const n=e.geometry,i=ff(t),r=!o&&t.length?um(e,t,i):null,s=288,l=48,d=1+Math.floor(t.length/(a?l:s)),c=d+(a?9:0);let u=new Int32Array(c),f=new Int32Array(c),h,p,m,v,g,x;function y(w,b){for(;v&&g<v.length;){const M=v[g],k=M[1],A=k+M[2];if(k>=b)break;if(k>w&&(u[m]=w*x,f[m++]=k-w),A>=b)return;w=Math.max(w,A),g++}b>w&&(u[m]=w*x,f[m++]=b-w)}return e.onBeforeRender=function(w,b,M,k,A,z){var N,oe;o==null||o(w,b,M),m=0,p=n.drawRange.count;const S=Math.min(p,((N=n.index)==null?void 0:N.count)??n.attributes.position.count);if(!S)return;dm(M,this.matrixWorld),Aa=0;for(let G=0;G<6;G++){const q=Qr.planes[G],he=q.normal;r&&he.x*(he.x>0?r.min.x:r.max.x)+he.y*(he.y>0?r.min.y:r.max.y)+he.z*(he.z>0?r.min.z:r.max.z)+q.constant>=0||(gi[Aa++]=q)}if(v=n.userData.hidden,!Aa&&!(v!=null&&v.length)){n.setDrawRange(0,S);return}const P=Aa?df(t,i,0,t.length):0;if(P===t.length){n.setDrawRange(0,0);return}const _=Aa?uf(t,i,t.length,P+6):t.length;let C=P/6*La;const T=Math.min(S,_/6*La);if(g=0,v!=null&&v.length&&d+v.length>u.length){const G=d+Math.max(8,v.length*2);u=new Int32Array(G),f=new Int32Array(G)}h=a&&n.index&&!z&&!(A!=null&&A.wireframe)&&!(A!=null&&A.transparent)&&((oe=w==null?void 0:w.extensions)==null?void 0:oe.has("WEBGL_multi_draw"))&&w.extensions.get("WEBGL_multi_draw");const R=h?l:s;x=h?n.index.array.BYTES_PER_ELEMENT:1;for(let G=P+R;G<_-6&&Aa;G+=R){if($i(t,G))continue;const q=df(t,i,G+6,_),he=uf(t,i,G,P);G=q,!(q-he<R)&&(y(C,Math.min(T,he/6*La)),C=q/6*La)}y(C,T),n.setDrawRange(m?u[0]/x:0,m?f[0]:0)},e.onAfterRender=function(w,b,M,k,A,z){try{if(m<2)return;if(h){const S=w.getContext(),P=n.index.array.BYTES_PER_ELEMENT===2?S.UNSIGNED_SHORT:S.UNSIGNED_INT;h.multiDrawElementsWEBGL(S.TRIANGLES,f,1,P,u,1,m-1);let _=0;for(let C=1;C<m;C++)_+=f[C];w.info.update(_,S.TRIANGLES,1);return}for(let S=1;S<m;S++)n.setDrawRange(u[S],f[S]),w.renderBufferDirect(M,b,n,A,this,z)}finally{n.setDrawRange(0,p)}},()=>{const w=n.attributes.position;fm(w.data.array,w.data.stride,n.index.array,t),ff(t,i)}}const Y0=new Xt(new Uint8Array(4),1,1);Y0.needsUpdate=!0;const Z0=()=>({value:Y0});function pm(){return{aerial:Z0(),resident:{value:0},pageTable:{value:new Float32Array(16)},patches:{value:null}}}const Vd=`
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
`,Bd=Vd+`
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
`;let ic=0;function K0(e){e!==Y0&&(e.image.close(),e.dispose())}function mm(e){var t,o;(t=e.patchUpdate)==null||t.call(e),(o=e.orthoFetch)==null||o.abort(),K0(e.ground.material.uniforms.aerial.value)}function vm(e,t,o,a,n){if(!(e.x>=-2&&e.x<2&&e.y>=-2&&e.y<3||e.x>=1&&e.x<=2&&e.y>=2&&e.y<=3)||ic>=3||e.orthoFetch||e.noPhoto)return;const i=e.ground.material.uniforms.aerial,r=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),s=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,l=e.photoSize||0,d=r>1750?512:1024;if(l&&n&&s<190&&a<(e.patchUpdate?790:610)?e.patchUpdate?e.patchUpdate(t,o):e.loadingPatches||(e.loadingPatches=!0,yo(()=>import("./ortho-stream-BzLlr1CN.js"),__vite__mapDeps([0,1,2,3])).then(u=>e.patchUpdate=u.stream(e,n)).catch(()=>e.loadingPatches=!1)):e.patchUpdate&&!(s<340&&ql())&&(e.patchUpdate(),e.patchUpdate=null,e.loadingPatches=!1),l===d||d<1024&&l===1024&&r<1900)return;const c=e.orthoFetch=new AbortController;ic++,be("/ortho/low/"+e.key+".webp",{signal:AbortSignal.any([c.signal,AbortSignal.timeout(14e3)])}).then(u=>{if(!u.ok)throw Error(u.status);return u.blob()}).then(u=>jo(u,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:d,resizeQuality:"high"})).then(async u=>{if(await Ze(),c.signal.aborted){u.close();return}const f=new qt(u);f.anisotropy=4,f.needsUpdate=!0,K0(i.value),i.value=f,e.photoSize=d}).catch(u=>{c.signal.aborted||(e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,u))}).finally(()=>{ic--,e.orthoFetch=null})}async function gm(e,t,o){const a=t.image,n=new qt(a),i=new F3,r=new Pt,s=Math.max(1,Math.floor(1048576/a.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<a.height;l+=s){await Ze(),o.throwIfAborted();const d=Math.min(a.height,l+s);i.min.set(0,l),i.max.set(a.width,d),r.set(0,l),t.mipmapsAutoUpdate=d===a.height,e.copyTextureToTexture(n,t,i,r)}t.source.dataReady=!0}async function Nd(e,t,o,a){let n=!1;try{return await gm(e,t,o),n=!o.aborted&&a(),n}catch(i){if(!o.aborted)throw i}finally{n||K0(t)}return!1}function Et(e,t,o,a){return e<t+(o?a:0)}function xm(e,t,o,a){return o&&Et(e,a?105:63,t===2,14)?2:Et(e,302,t>0,60)?1:0}function ym(e,t,o){const a=e.x-t.x*o,n=e.z-t.y*o;return Math.hypot(Math.max(-a,a-o,0),Math.max(-n,n-o,0))}function $d(e,t,o){let a=e.size-t.size;if(!(a<=0)){for(const n of e.keys())if(!t.has(n)&&(o(n),--a===0))break}}function wm(e,t,o,a,n){const i=Math.hypot(n.x-t,n.z-o),r=Math.sqrt(Math.max(0,a*a-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,a)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(n.x-t)*l,e.z=o+(n.z-o)*l,e.range=a+(Math.min(a,r*2+35)-a)*l,e}function ha(e,t,o,a=4){const n=new qt,i=new AbortController;n.flipY=!1,n.anisotropy=a,n.addEventListener("dispose",()=>{var s;i.abort(),(s=n.image)==null||s.close()});async function r(){const s=await be(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await jo(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await Ze(),i.signal.aborted){l.close();return}n.image=l,n.needsUpdate=!0,o==null||o(n)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),n}const Dt=192,fo=2,Wt=18,Do=new Uint8Array(Dt*Dt*4),Ro=new Float32Array(Do.length),Oi=new Xt(Do,Dt,Dt,$0);Oi.minFilter=Oi.magFilter=rt;Oi.needsUpdate=!0;const Ka={lampField:{value:Oi},lampCorner:{value:new Pt(1e6,1e6)}};function bm(e,t,o,a){const n=Math.floor(e/fo)*fo-Dt,i=Math.floor(t/fo)*fo-Dt;Ka.lampCorner.value.set(n,i),Ro.fill(0);for(let r=0;r<a*3;r+=3){const s=o[r]-n,l=o[r+2]-i,d=o[r+1];s<-Wt||l<-Wt||s>2*Dt+Wt||l>2*Dt+Wt||Mm(s,l,d)}Do.fill(0);for(let r=0;r<Do.length;r+=Dt*4)zm(r,r+Dt*4);return Oi.needsUpdate=!0,Do}function Mm(e,t,o){const a=Math.min(Dt-1,Math.floor((e+Wt)/fo)),n=Math.min(Dt-1,Math.floor((t+Wt)/fo));for(let i=Math.max(0,Math.floor((t-Wt)/fo));i<=n;i++)for(let r=Math.max(0,Math.floor((e-Wt)/fo));r<=a;r++){const s=e-(r+.5)*fo,l=t-(i+.5)*fo,d=s*s+l*l;if(d>=Wt*Wt)continue;const c=1-d/(Wt*Wt),u=c*c/(1+d/55),f=4*(i*Dt+r);Ro[f]+=s*u,Ro[f+1]+=l*u,Ro[f+2]+=o*u,Ro[f+3]+=u}}function zm(e,t){for(let o=e;o<t;o+=4){const a=Ro[o+3];if(a<=0)continue;const n=Math.min(255,Math.round(128*a));Do[o]=Math.round(n*(.5+Ro[o]/(36*a))),Do[o+1]=Math.round(n*(.5+Ro[o+1]/(36*a))),Do[o+2]=Math.round(n*Math.max(0,Math.min(1,(Ro[o+2]/a+10)/128))),Do[o+3]=n}}const xs=`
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
`,km="17-74617-37940",Ea=.04933181,Ua=.99878245,Sm=234.87806,Am=727.2268,Mr=(e,t)=>[Sm+Ua*e+Ea*t,Am-Ea*e+Ua*t];function Pm(){const e=[],t=[],o=[.232,.208,.164],a=[.115,.123,.114],n=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(f,h,p,m,v,g,x,y=0,w=[0,0,0,0]){const[b,M]=Mr((f+h)/2,(v+g)/2),k=h-f,A=m-p,z=g-v,S=new ce().set(Ua*k,0,Ea*z,b,0,A,0,(p+m)/2,-Ea*k,0,Ua*z,M,0,0,0,1);(y===5?t:e).push({matrix:S,color:x,kind:y,region:w})}const d=[.34,.372,.338],c=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,d);for(let f=0;f<15;f++){const h=.24+f*2.777;if(l(h-.097,h+.097,10.72,31.12,.202,.443,o),l(h-.052,h+.052,10.72,31.12,.438,.46,d),f!==14)for(let p=0;p<5;p++){const m=11.42+p*4.038;l(h+.114,h+2.665,m,m+2.91,.222,.278,c),l(h+.21,h+2.569,m+.111,m+2.806,.276,.29,a,6),l(h+.108,h+2.67,m-.066,m+.04,.242,.447,d),l(h+.108,h+2.67,m-.095,m-.058,.425,.456,o),l(h+.108,h+2.67,m+2.911,m+2.946,.22,.33,o)}}for(const[f,h]of[[0,25.44],[30.9,40.09]])l(f,h,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,n),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const f of[25.39,30.81]){l(f,f+.12,5.08,9.18,-12,-6.35,r);for(let h=0;h<5;h++)l(f-.04,f+.16,6.1,9.16,-7.2-h,-7.14-h,n)}for(let f=0;f<6;f++)l(25.5,30.81,6.42+f*.38,6.76+f*.38,-11.95,-11.72,r,2,[0,96+f%4*128,1800,124]),l(25.47,30.82,6.36+f*.38,6.42+f*.38,-12,-11.69,n),l(26.02,30.2,9.11,9.16,-6.71-f*.86,-6.63-f*.86,s,1);for(const f of[0,39.96])l(f,f+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,a);for(let f=1;f<30;f++)l(f*1.345,f*1.345+.009,10.06,10.64,.225,.238,a);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function u(f,h,p,m,v=!1){l(f,h,p,9.91,m-.025,m,r,5);for(const g of[f,h])l(g-.046,g+.046,p-.04,9.97,m-.09,m+.062,o);for(const g of[p+.06,9.84,...v?[8.76]:[]])l(f,h,g-.044,g+.044,m-.06,m+.055,a);if(v){const g=(f+h)/2;l(g-.038,g+.038,p,8.76,m-.077,m+.068,o);for(const x of[g-.142,g+.142]){l(x-.018,x+.018,6.91,7.77,m+.115,m+.148,[.801,.648,.391]);for(const y of[7.03,7.65])l(x-.016,x+.016,y,y+.03,m+.02,m+.14,o)}l(f+.07,h-.07,8.94,9.43,m+.017,m+.033,r,2,[0,850,1024,160])}}for(let f=0;f<6;f++)u(.17+f*2.78,.17+(f+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let f=0;f<8;f++)u(17.06+f*2.85,17.06+(f+1)*2.85,6.098,-3.14,f===3||f===4);for(const f of[22.47,33.47])l(f-.31,f+.31,5.12,9.96,-.73,-.125,i),l(f-.32,f+.32,5.11,6.46,-.75,-.1,a),l(f-.32,f+.32,9.74,9.96,-.75,-.1,o);for(let f=0;f<4;f++)for(let h=0;h<24;h++){const p=.86+h*1.66,m=-.67-f*1.56;l(p-.17,p+.17,9.857,9.94,m-.17,m+.17,a),l(p-.115,p+.115,9.848,9.861,m-.115,m+.115,s,1)}for(let f=0;f<22;f++){if(f>=14&&f<=16)continue;const h=.25+f*1.8,p=-5.85+f%3*.07;l(h,h+.045,6.16,9.14,-6.28,p+.04,n);for(let m=0;m<7;m++){const v=6.25+m*.407;l(h,h+1.79,v,v+.044,-6.29,p+.04,n),l(h+.05,h+1.78,v+.045,v+.406,-6.26,p,r,2,[(f*3+m)%4*512,96+128*((f+m)%4),505,124])}l(h,h+1.79,9.13,9.2,-6.3,p+.1,n)}for(let f=0;f<11;f++){const h=f<6?.61+f*2.78:17.65+(f-6)*2.84+(f>=9?5.7:0),p=f<6?-.43:-3.7,m=f<6?6.96:6.23;l(h,h+1.85,m,m+.52,p-.91,p,n);for(let v=0;v<3;v++){const g=m+.52+v*.32,x=p-v*.305;l(h-.035,h+1.89,g,g+.04,x-.33,x+.04,r);for(let y=0;y<6;y++){const w=h+.047+y*.303,b=.165+.035*((y+v+f)%3),M=(f*7+v*3+y*5)%16;l(w,w+b,g+.04,g+.285+b*.3,x-.115,x-.044,r,2,[M*128+2,642,124,188])}}}return{solids:e,glass:t}}const Cm=`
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
}`,_m=`
uniform bool daylight,ready;
uniform sampler2D grain,ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
 ${we}
 ${ye}
 ${xs}
 ${vs}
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
}`;function Od(){const e={value:!1},t={value:null};return typeof document<"u"&&(t.value=ha("/kirjatalo.webp",!1,()=>{e.value=!0})),{ink:t,ready:e}}function Tm(e,t,{ink:o,ready:a}=Od()){const n=new Ht;e.add(n);const{solids:i,glass:r}=Pm();for(const s of[i,r]){const l=new to;l.setAttribute("kind",new bt(Float32Array.from(s,u=>u.kind),1)),l.setAttribute("crop",new bt(new Float32Array(s.flatMap(u=>u.region)),4));const d=new B({vertexShader:Cm,fragmentShader:_m,uniforms:{...de,...Ka,...Za,daylight:U,grain:t??{value:null},ink:o,ready:a},transparent:s===r,depthWrite:s!==r}),c=new ze(l,d,s.length);s.forEach(({matrix:u,color:f},h)=>{c.setMatrixAt(h,u),c.setColorAt(h,new De(...f))}),c.name=s===r?"Bookstore glass":"Kirjatalo",s===r?c.renderOrder=-1:c.layers.enable(1),n.add(c)}return Bi(n,[sa(...Mr(20,.29),Ea,Ua,39.2,11.42,30.52,.62),sa(...Mr(8.5,.041),Ea,Ua,16.7,6.93,9.91),sa(...Mr(28.46,-3.14),Ea,Ua,22.8,6.18,9.91)]),()=>{var s;Bi(n,null),n.removeFromParent();for(const l of n.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=o.value)==null||s.dispose()}}const Lm="9326-4741-15-18652-9482";function Im(e){const t=[],o=[.855,.837,.781],a=[.632,.624,.595],n=[.295,.285,.255],i=[.52,.535,.516];function r(u,f,h,p,m,v,g){t.push({x:(u+f)/32,y:-(h+p)/32,z:(m+v)/2,w:(f-u)/16,h:(p-h)/16,d:v-m,color:g})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,a);for(const[u,f,h]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(u,f,9,58,.028,.111,a);for(const[p,m]of[287,242,197,151,106].map((v,g)=>[v,g])){r(u,f,p-3,p,0,1.63,a),r(u,f,p-18,p-2,1.5,1.61,o),r(u,f,p-18.7,p-18,1.47,1.65,i),r(u,f,p-3.7,p-3,1.615,1.643,n);for(const v of[u,f-1.6])r(v,v+1.6,p-18,p-3,.02,1.51,o),r(v-.25,v+1.85,p-18.7,p-18,0,1.55,i);for(let v=u+14;v<f-2;v+=14)r(v,v+.29,p-18,p-4,1.609,1.621,a);if(r(h-12,h+12,p-46,p-3,.04,1.53,o),r(h+11,h+12.6,p-45,p,1.5,1.665,i),Math.sin(m*37+f)>.26){r(f-14,f-3,p-19,p-14,1.61,1.84,[.5,.273,.185]),r(f-14.4,f-2.6,p-20,p-19,1.6,1.86,[.29,.17,.126]);for(let v=0;v<45;v++){const g=v*2.39996+m+f,x=f-13.9+v%9*1.21,y=1.65+Math.sin(g)*.67,w=v%8===0;r(x,x+.94,p-20-y*1.52,p-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(g),.32+.11*Math.cos(g),.109]),t.at(-1).tilt=g}}}r(u-1,f+1,58,62,0,1.71,a),r(u-1,f+1,57.4,59,0,1.74,n)}for(const u of[6,150,332,514,695,773]){r(u,u+1.6,7,301,.015,.133,n);for(let f=18;f<286;f+=45)r(u-.18,u+1.78,f,f+1,.012,.15,i)}const s=new B({uniforms:{daylight:U,...de,grain:e},vertexShader:`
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
 ${ye}
 ${we}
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
}`}),l=new ze(new to,s,t.length),d=.81942387,c=-.57318803;return t.forEach(({x:u,y:f,z:h,w:p,h:m,d:v,color:g},x)=>{if(l.setMatrixAt(x,new ce().set(c*p,0,d*v,-781.120387+c*u+d*h,0,m,0,29.555105+f,-d*p,0,c*v,-815.103864-d*u+c*h,0,0,0,1)),t[x].tilt!==void 0){const y=t[x].tilt,w=new ce;l.getMatrixAt(x,w);const b=new ce().makeRotationFromEuler(new Ya(.87*Math.sin(y),y,.7*Math.cos(y)));w.scale(new D(1/p,1/m,1/v)).multiply(b).scale(new D(p,m,v)),l.setMatrixAt(x,w)}l.setColorAt(x,new De(...g))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const Fm={"17-74615-37938":198,"17-74615-37939":32,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":22,"17-74619-37936":106,"17-74619-37939":216,"17-74619-37940":128,"17-74619-37943":289,"17-74620-37935":24,"17-74620-37936":80,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":74,"17-74624-37940":73,"17-74624-37942":98,"18-149234-75875":211,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1283,"9325-4740-15-18650-9481":110,"9325-4740-15-18651-9480":797,"9325-4740-15-18651-9481":2561,"9325-4741-15-18651-9482":305,"9325-4741-15-18651-9483":290,"9325-4742-15-18650-9485":528,"9325-4742-15-18651-9485":203,"9325-4743-15-18650-9486":288,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1116,"9325-4743-15-18651-9487":3050,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":113,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":97,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2129,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":293,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":44,"9326-4741-15-18652-9482":3478,"9326-4741-15-18652-9483":4995,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1035,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3550,"9326-4742-15-18652-9485":1800,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":466,"9326-4742-16-37306-18969":1542,"9326-4742-16-37306-18970":1155,"9326-4742-16-37306-18971":843,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":117,"9326-4742-17-74614-37940":202,"9326-4742-17-74614-37941":315,"9326-4742-17-74614-37942":280,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":517,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":297,"9326-4742-17-74615-37941":129,"9326-4742-17-74615-37942":269,"9326-4742-17-74615-37943":126,"9326-4742-17-74615-37944":23,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2504,"9326-4743-15-18652-9487":372,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":212,"9326-4743-16-37306-18972":231,"9326-4743-16-37306-18973":105,"9326-4743-16-37307-18973":1064,"9326-4743-17-74614-37944":217,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":198,"9326-4743-17-74615-37945":190,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2054,"9327-4740-15-18654-9481":1289,"9327-4740-15-18655-9479":75,"9327-4740-15-18655-9480":1430,"9327-4740-15-18655-9481":4473,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":156,"9327-4741-15-18654-9482":1923,"9327-4741-15-18654-9483":725,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3473,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":751,"9327-4741-16-37311-18966":124,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":216,"9327-4741-17-74622-37934":141,"9327-4741-17-74622-37935":242,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":253,"9327-4743-15-18654-9487":512,"9327-4743-15-18655-9487":198,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":357,"9327-4743-16-37309-18973":478,"9327-4743-16-37310-18973":171,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":33,"9327-4743-17-74616-37944":222,"9327-4743-17-74616-37945":213,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":295,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":334,"9327-4743-17-74619-37944":103,"9327-4743-17-74619-37945":137,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":84,"9328-4740-15-18655-9480":78,"9328-4740-15-18656-9480":849,"9328-4740-15-18656-9481":1807,"9328-4740-15-18657-9480":346,"9328-4740-15-18657-9481":2856,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1613,"9328-4741-15-18657-9483":347,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":78,"9328-4742-15-18657-9485":301,"9328-4742-16-37313-18970":300,"9328-4742-16-37313-18971":80,"9328-4742-17-74624-37940":269,"9328-4742-17-74624-37941":171,"9328-4742-17-74624-37942":260,"9328-4742-17-74625-37940":305,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":123,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":103,"9329-4744-15-18658-9488":97,"9329-4744-15-18658-9489":151},Dm=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],Kc=[8,16,24],Mn=608;async function Rm(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),a=await new Response(o).arrayBuffer();if(a.byteLength!==4+Mn*Mn*Kc.length||new DataView(a).getUint32(0,!0)!==Em(t))throw Error("Stale city sections");return new Uint8Array(a,4)}function Em(e){let t=2166136261;for(const{key:o}of e)for(const a of o)t=Math.imul(t^a.charCodeAt(0),16777619);return t>>>0}function Um(e,t){const{x:o,z:a}=t.position,n=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const d=(l+.5)*2/s-1,c=(d+i[8])/i[0],u=n[0]*c-n[8],f=n[2]*c-n[10],h=1.6/Math.hypot(u,f),p=u*h,m=f*h;let v=(1<<Kc.length)-1;for(let g=1;g<=470&&v;g++){const x=Math.floor((o+g*p)*.5),y=Math.floor((a+g*m)*.5);if(!(x<0||y<0||x>=Mn||y>=Mn))for(let w=0;w<Kc.length;w++){if(!(v&1<<w))continue;const b=e[x+(y+w*Mn)*Mn];if(!b||(v&=~(1<<w),g<95))continue;const M=(w===0?1.95:w===1?.79:.46)*(1-.68*d*d)*(1-.00155*g);r.set(b-1,(r.get(b-1)||0)+M)}}}return r}const Qc=new WeakMap;function Gd(e,t){var u,f;const o=e.geometry;let a=Qc.get(e);if(!a){if(!t.length)return;a={material:e.material,uv:o.attributes.uv},Qc.set(e,a)}o.clearGroups();const n=a.uv.count;o.index||(o.setIndex(new fe(n>65535?new Uint32Array(n):new Uint16Array(n),1).setUsage(kt)),o.setAttribute("uv",new fe(new Float32Array(n*2),2).setUsage(kt)));const i=o.index.array,r=o.attributes.uv,s=new Uint8Array(n/3),l=[a.material];for(const{group:h,material:p}of t){const m=l.length;l.push(p);for(const[v,g,x,y,w,b]of h.spans){s.fill(m,v/3,(v+g)/3);for(let M=v;M<v+g;M++)r.setXY(M,a.uv.getX(M)*x+w,a.uv.getY(M)*y+b)}}const d=new Uint32Array(l.length);for(const h of s)d[h]+=3;let c=0;d.forEach((h,p)=>{h&&o.addGroup(c,h,p),d[p]=c,c+=h});for(let h=0;h<n;h+=3){const p=s[h/3],m=d[p];if(i[m]=h,i[m+1]=h+1,i[m+2]=h+2,d[p]+=3,!p)for(let v=h;v<h+3;v++)r.setXY(v,a.uv.getX(v),a.uv.getY(v))}(f=(u=e.userData).refitWalls)==null||f.call(u),r.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?l:a.material}const xi=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])xi.push({x:t,y:e,ray:new D3,hit:null,d:0});const Qn=new _t,pf=new D;function qm(e,t,o,a=105){const n=t.position;for(const i of xi)i.ray.origin.copy(n),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(n).normalize(),i.hit=null,i.d=a;for(const i of e){i.score=0;for(const r of i.group.spans)if(Qn.min.fromArray(r,6),Qn.max.fromArray(r,9),!(!o.intersectsBox(Qn)||Qn.distanceToPoint(n)>a))for(const s of xi){if(!s.ray.intersectBox(Qn,pf))continue;const l=pf.distanceTo(n);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of xi)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of xi)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function Hd(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function jm(e,t){Gd(e,t.filter(o=>o.material))}function Wm(e,t){var a,n;jd(e);const o=e.userData.wallGroups;if(o){Gd(e,[]);for(const i of o)i.wanted=!1,(a=t==null?void 0:t.residentWalls)==null||a.delete(i),(n=t==null?void 0:t.wantedWalls)==null||n.delete(i),i.material&&Hd(i);delete e.userData.wallGroups}}async function Xd(e,t){const o=await be("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function Yd(e,t){$d(e.residentWalls,e.wantedWalls,o=>{Hd(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)jm(o,o.userData.wallGroups)}async function Vm(e,t,o){var l;const a=await(await Xd(e.group.key+".webp",t)).blob();if(!e.wanted)return;const n=await jo(a,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await Ze(),!e.wanted||t.controller.signal.aborted){n.close();return}const i=new qt(n);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=Qc.get(r))==null?void 0:l.material)??r.material;e.material=new B({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),Yd(t,new Set([r]))}function Bm(e,t,o,a,n){if(!a||!n)return;const i=u=>{const f=u.geometry;return f.boundingBox||f.computeBoundingBox(),Math.max(o,f.boundingBox.distanceToPoint(a.position))},r=a.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(u=>i(u)<=s+1))return;e.requestedWalls=!0,Xd(e.blockPhotos?"blocks.json":"index.json",e).then(u=>u.json()).then(u=>{e.wallIndex=u}).catch(u=>{e.controller.signal.aborted||console.warn("Native wall unavailable",u)});return}const l=[];for(const u of e.active.values()){const f=e.wallIndex[u.name];if(f){if(e.blockPhotos||Wd(u,i(u)),!u.userData.wallGroups){const h=u.geometry.attributes.position.count;if(!f.every(p=>p.spans.every(([m,v])=>m>=0&&v>0&&m+v<=h&&m%3===0&&v%3===0)))continue;u.userData.wallGroups=f.map(p=>({mesh:u,group:p}))}for(const h of u.userData.wallGroups)h.failed||l.push(h)}}if(!l.length)return;const d=o<s+23?qm(l,a,n,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(d),e.residentWalls=new Set;for(const u of l)u.wanted=e.wantedWalls.has(u),u.material&&e.residentWalls.add(u);if(Yd(e,new Set),e.wallBusy)return;const c=d.find(u=>!u.material);c&&(e.wallBusy=!0,Vm(c,e,t).catch(u=>{e.controller.signal.aborted||(c.failed=!0,console.warn("Native wall unavailable",u))}).finally(()=>{e.wallBusy=!1}))}function Q0(e,t,o){da(),hm(e.city,t.active,o)}function Zd(e,t){var n,i;Wm(e,t),(i=(n=e.userData).releaseShop)==null||i.call(n);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const a=e.material.uniforms.photo.value;a.image.close(),a.dispose(),e.material.dispose()}function Kd(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,Gi.discard(t),t.controller.abort();for(const o of t.active.values())Zd(o,t);t.active.clear(),Q0(e,t)}}async function Jr(e,t,o){const a=await be("/city/detail/"+e,{priority:o?"low":"auto",signal:AbortSignal.any([...o?[o]:[],t.controller.signal,AbortSignal.timeout(12e3)])});if(!a.ok)throw Error(e+" HTTP "+a.status);return a}function Qd(e,t){$d(e.active,e.wanted,o=>{Zd(e.active.get(o),e),e.active.delete(o);for(const[a]of o.ranges)t.add(a)})}async function Nm(e,t,o,a){var s;const n=$m(e,t,o,a),i=o.key===km?Od():void 0;let r;try{r=await n}finally{r!=null&&r.prepared.bookshop||(s=i==null?void 0:i.ink.value)==null||s.dispose()}r&&Om(e,t,o,r,i)}function Jd(e,t,o){return Promise.all([Jr(e.key+".bin",t,o).then(a=>a.blob()),Jr(e.key+".webp",t,o).then(a=>a.blob())])}async function $m(e,t,o,a){const n=Gi.take(o),[i,r]=n&&await n||await Jd(o,t);if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:s,mesh:l}=await jo(r,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:i,key:o.key,centre:e.key==="9327-4742"});if(await Ze(),!t.wanted.has(o)||t.controller.signal.aborted){s.close();return}const d=new qt(s);if(d.flipY=!1,d.anisotropy=4,d.needsUpdate=!0,!(a&&s.width>=2048&&!await Nd(a,d,t.controller.signal,()=>t.wanted.has(o))))return{prepared:l,photo:d}}function Om(e,t,o,{prepared:a,photo:n},i){const r=new Me,{vertices:s,bookshop:l,normals:d,min:c,max:u,center:f,radius:h}=a,p=new Tl(s,5);r.setAttribute("position",new We(p,3,0)),r.setAttribute("uv",new We(p,2,3)),r.setAttribute("normal",new fe(d,3)),r.boundingBox=new _t(new D(...c),new D(...u)),r.boundingSphere=new Oe(new D(...f),h);const m=e.city[0].material,v=new B({uniforms:{...m.uniforms,roofLimit:{value:u[1]},photo:{value:n}},side:m.side,defines:m.defines,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader}),g=new ue(r,v);if(g.userData.refitWalls=gs(g,a.boxes),g.layers.enable(1),g.name=o.key,l&&(g.userData.releaseShop=Tm(g,m.uniforms.grain,i)),o.key===Lm){const y=Im(m.uniforms.grain);g.userData.balconies=y,g.add(y)}t.active.set(o,g),e.group.add(g);const x=new Set(o.ranges.map(([y])=>y));Qd(t,x),Q0(e,t,x)}const Gm=new Set(Dm);function Hm(e){zp();const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return Jr(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(a=>a.ranges.every(([n,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[n])==null?void 0:s.geometry.index.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const nn=new _t,zn=new D;function Xm(e,t,o,a,n,i,r){var w;if(!((w=e.city)!=null&&w.length))return;const s=e.key==="9327-4742",l=s?390:480,d=t-(e.x??0)*1216,c=o-(e.y??0)*1216,u=Math.hypot(Math.max(-d,d-1216,0),Math.max(-c,c-1216,0));if(a>l+100&&u<340&&ql())return;if(a>l+100||u>190){Kd(e);return}if(!e.detailPhotos&&(a>l||u>155))return;const f=e.detailPhotos||Hm(e);if(!f.pages)return;const h=n==null?void 0:n.position,p=s&&h&&i&&a<120&&h.y<22&&Math.abs(n.matrixWorld.elements[9])<.32&&t>550&&o>670;p&&!f.sectionsRequested&&(f.sectionsRequested=!0,Jr("sections.bin",f).then(b=>Rm(b,f.pages)).then(b=>{f.sections=b}).catch(()=>{f.controller.signal.aborted||console.warn("Using distance-based city detail")}));const m=p&&f.sections?Um(f.sections,n):null;let v=0;if(n&&i&&a>112&&n.position.y>38){const b=n.position;zn.set(0,-.93,.5).unproject(n).sub(b),zn.y<0&&(zn.multiplyScalar((22-b.y)/zn.y).add(b),v=Ye.smoothstep(a,112,175)*(1-Ye.smoothstep(b.y,142,250)))}J0=!0;const g=mf(e,f,t,o,a,n,i,s,u,m,v);f.wanted=new Set(g.map(b=>b.page));const x=new Set;if(Qd(f,x),x.size&&Q0(e,f,x),!s&&!f.blockPhotos){for(const b of f.active.values())if(Gm.has(b.name)){f.blockPhotos=!0;break}}if((s||f.blockPhotos)&&Bm(f,e.compact,a,n,i),h)for(const b of f.active.values())Fm[b.name]&&(b.geometry.boundingBox||b.geometry.computeBoundingBox(),Wd(b,Math.max(a,b.geometry.boundingBox.distanceToPoint(h)),h));if(f.loading)return;const y=g.find(b=>!f.active.has(b.page));if(!y){if(Co&&!p&&u===0){const M=mf(e,f,Co.x,Co.z,a,n,i,s,u,null,v,Co.x-t,Co.z-o).find(k=>!f.active.has(k.page));M&&(So={state:f,page:M.page})}return}Gi.demand(!0),f.loading=!0,Nm(e,f,y.page,r).catch(b=>{f.controller.signal.aborted||(f.failed.add(y.page),console.warn("Using base municipal detail",b))}).finally(()=>{Gi.demand(!1),f.loading=!1})}function mf(e,t,o,a,n,i,r,s,l,d,c,u=0,f=0){const h=[];for(const[m,v]of t.pages.entries()){if(t.failed.has(v))continue;const[g,x,y,w]=v.bounds,b=Math.hypot(Math.max(g-o,0,o-y),Math.max(x-a,0,a-w)),M=t.active.has(v)?32:0,k=(d==null?void 0:d.get(m))||0;if(k>=3){const A=1+.64*(1-Ye.smoothstep(Math.min(y-g,w-x),55,138));h.push({score:-130-k*11*A-M,page:v})}else if(b-M<225){let A=0;if(i&&r&&n<175&&(nn.min.set(g-u,-2,x-f),nn.max.set(y-u,60,w-f),r.intersectsBox(nn))){const P=i.matrixWorld.elements,_=o-P[8]*132,C=a-P[10]*132,T=Math.hypot(Math.max(g-_,0,_-y),Math.max(x-C,0,C-w));A=(1-Ye.smoothstep(n,60,175))*(67+Math.max(0,157-T)*1.32)}if(c>0&&(nn.min.set(g-u,0,x-f),nn.max.set(y-u,48,w-f),r.intersectsBox(nn))){const P=zn.x+u,_=zn.z+f,C=Math.hypot(Math.max(g-P,0,P-y),Math.max(x-_,0,_-w));A+=c*166*(1-Ye.smoothstep(C,0,72))}const z=s?0:105*(1-Ye.smoothstep(Math.min(y-g,w-x),10,105)),S=Math.hypot((g+y)*.5-o,(x+w)*.5-a);h.push({score:b-M+S*.15-A+z,page:v})}}const p=s?e.compact?2:4:e.compact||l>0?1:2;return h.sort((m,v)=>m.score-v.score).slice(0,p)}const Ym=rm(),Gi=lm();let Co,So,J0,Jc;function Zm(e,t,o,a,n,i){var s;J0=!1,So=Co=null;const r=navigator.connection;e<5e3||a>300||(s=globalThis.document)!=null&&s.hidden||!navigator.onLine||r!=null&&r.saveData||r!=null&&r.effectiveType&&r.effectiveType!=="4g"||r!=null&&r.downlink&&r.downlink<5||(Co=Ym(e,t,o,n,i,Jc?1.05:.85))}function Km(e){Jc=!!Co&&!J0,Gi.update(e,So==null?void 0:So.state,So==null?void 0:So.page,Jd,Jc),So=Co=null}R3.setURLModifier(ms);"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{setTimeout(()=>{var e;return(e=navigator.serviceWorker.controller)==null?void 0:e.postMessage({type:"retain-opening"})},3500)},{once:!0}),setTimeout(()=>navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e)),0));function Qm(e,t,o){if(o<610)return[];const a=Math.floor(e/304),n=Math.floor(t/304),i=e/304-a,r=t/304-n,s=(l,d)=>"/ortho/pages/"+(9327+Math.floor(l/4))+"-"+(4742+Math.floor(d/4))+"-"+((l&3)+4*(d&3))+".webp";return[s(a,n),Math.abs(i-.5)>Math.abs(r-.5)?s(a+(i<.5?-1:1),n):s(a,n+(r<.5?-1:1))]}let vf,gf=0,sc=!1;function Jm(e,t,o,a){var r;const n=navigator.connection;if(o<610||sc||gf>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||n!=null&&n.saveData||n!=null&&n.effectiveType&&n.effectiveType!=="4g"||n!=null&&n.downlink&&n.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if(vf!==i){vf=i;return}sc=!0,window.requestIdleCallback(async s=>{var l,d,c;try{if(s.timeRemaining()<4||!a()||(await((d=(l=await yo(async()=>{const{prepareGround:u}=await import("./ortho-stream-BzLlr1CN.js");return{prepareGround:u}},__vite__mapDeps([0,1,2,3]))).prepareGround)==null?void 0:d.call(l)),!a()))return}catch{return}finally{sc=!1}for(const u of Qm(e,t,o)){const f=ms(u);if(!(!f.startsWith("/hsl-3d/data/")||xf.has(f))){xf.add(f),gf++,(c=navigator.serviceWorker.controller)==null||c.postMessage({type:"warm-photo",url:f});break}}})}const xf=new Set;function e4(e,t=[]){const o=e?.77:1;let a=o,n=0,i=0,r=0,s=0,l,d=12e3,c=!1,u=0,f,h=!1;function p(m,v){const g=m-f;f=m,g>0&&g<25?(u=0,c=!1):h&&(g>=32&&g<=35?++u>=6&&(c=!0):u=0),h=v}for(const m of t)p(m,!0);return h=!1,{ceiling:o,tick:p,sample(m,v=!1){const g=m-l;return l=m,v||!(g>0)||g>350?(r=i=n=s=0,a):(s+=g,r++,g>(c?42:25)&&i++,s<850||(i>=Math.max(4,r*.09)?(a=Math.max(.55,a-(i>r*.35?.15:.08)),n<3e3&&(d=Math.min(45e3,d*1.5)),n=0):(n=i<=1?n+s:0,n>=d&&a<o&&(a=Math.min(o,a+.05),n=0)),r=i=s=0),a)}}}function t4(){let e,t=0,o=1e3/60;return(a,n)=>{const i=a-e;if(e=a,!n||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function o4(e){let t=0,o=0,a=0;return{wake(n){t=n+1300,a<30&&(o=0)},rate(n,i,r){return i||n<t?60:r>3900?8:!e&&r<110?60:r<500?30:e?10:12},ready(n,i){const r=1e3/i;return a!==i&&(o=0),a=i,n+1<o?!1:(o=(n-o>r?n:o)+r,!0)}}}const a4=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],n4=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let yf,rc,wf;function eu(e=Date.now()){const t=Math.floor(e/36e5);return t!==yf&&(rc=bf(t),wf=bf(t+1),yf=t),rc+(wf-rc)*(e/36e5-t)}function bf(e){const{day:t,h:o}=H0(e*36e5);return(t===6||t===0?n4:a4)[o]}function el(e){return(e+.5)*.618033988749895%1}function tl(e){const t=globalThis.__hslBoot,o=ms(e),a=t==null?void 0:t.get(o);return a&&t.delete(o),a}async function tu(e){const t=await tl(e);if(t)return t;const o=await be(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const mo=40*Ne+1,Hi=32*Ne+1;function lc(e){const t=new Int8Array(e),o=new Int16Array(Hi*mo);let a=0;for(let i=0;i<Hi;i++){let r=0,s=0;for(let l=i*mo;l<(i+1)*mo;l++){const d=i?o[l-mo]:0;let c=t[a++];c===-128&&(c=t[a++]&255|t[a++]<<8),r=o[l]=r+d-s+c,s=d}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)n.set(r+","+i,ou(o,r,i));return{heights:o,regions:n}}const Un=Ne*8/4;function ou(e,t,o,a){const n=Un+1,i=new Float32Array(n*n);if(!e&&!a)return i.fill(-2);const r=(t+23)*Ne,s=(o+22)*Ne,l=new Int16Array(n+1);l.fill(32767);for(let d=-1;d<n;d++){const c=s+d*4,u=Math.max(c,0),f=Math.min(Hi-1,c+4);let h=32767;for(let p=-1;p<n;p++){const m=r+p*4,v=Math.max(m,0),g=Math.min(mo-1,m+4);let x=32767;for(let w=u;w<=f;w++){if(a){for(let M=v;M<=g;M++)x=Math.min(x,e1(a,M,w));continue}const b=w*mo+g;for(let M=w*mo+v;M<=b;M++)x=Math.min(x,e[M])}const y=Math.min(l[p+1],x);l[p+1]=x,p>=0&&d>=0&&(i[d*n+p]=Math.min(y,h)*.1-2),h=y}}return i}const i4=Math.ceil(mo/8);function e1(e,t,o){const a=(o>>3)*i4+(t>>3),n=e.address[a];if(!n)return e.base[a];const i=(o&7)*8+(t&7);return n>0?e.base[a]+e.bytes[(n-1)*64+i]:e.full[(-n-1)*64+i]}const vo=4*Ne+4,Ue=vo*2+1,yi=2,Ia=(4-yi)*Ne,kn=Ue-Ia,s4=[[Ia,Ia,kn,kn]],r4=[[0,0,Ue,Ia],[0,Ia,Ia,kn],[kn,Ia,Ue,kn],[0,kn,Ue,Ue]];function au(e,t,o=new Int16Array(Ue*Ue)){const a=new Int8Array(e);let n=0;for(const[i,r,s,l]of t)for(let d=r;d<l;d++){let c=0,u=0;for(let f=d*Ue+i,h=d*Ue+s;f<h;f++){const p=d>r?o[f-Ue]:0;let m=a[n++];m===-128&&(m=a[n++]&255|a[n++]<<8),c=o[f]=m+c+p-u,u=p}}if(n!==a.length)throw Error("Invalid centre grid");return o}function l4(e){const t=new Map,o=Un+1,a=new Float32Array(o*o).fill(-2);for(let n=-22;n<10;n+=8)for(let i=-23;i<17;i+=8){if(i>=4||i+8<=-4||n>=4||n+8<=-4){t.set(i+","+n,a);continue}const r=a.slice();t.set(i+","+n,r);for(let s=0;s<o;s++){const l=n*Ne+s*4;if(!(Math.abs(l)>vo-4))for(let d=0;d<o;d++){const c=i*Ne+d*4;if(Math.abs(c)>vo-4)continue;let u=32767;for(let f=-4;f<=4;f++){const h=(vo+l+f)*Ue+vo+c;for(let p=h-4;p<=h+4;p++)u=Math.min(u,e[p])}r[s*o+d]=u*.1-2}}}return t}let Sn;async function c4(e){if(typeof Worker>"u")return lc(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-BymPVhww.js",import.meta.url),{type:"module"}),await new Promise((o,a)=>{t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=a,t.postMessage(e,[e])})}catch{return e.byteLength?lc(e):lc(await t1())}finally{t==null||t.terminate()}}let Jt,Uo,f4,qa=mo,Li=Hi,Xi=23*Ne,Wl=22*Ne;async function t1(e="/terrain.bin"){return tu(e)}let Vt=!1,Yi=!1,zr,cc,Es=0;async function ol(e){const t=await t1(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(Jt=au(t,s4),Vt=Yi=!0):({heights:Jt,blocks:Uo,regions:Sn}=await c4(t),Vt=Yi=!1),qa=Vt?Ue:mo,Li=Vt?Ue:Hi,Xi=Vt?vo:23*Ne,Wl=Vt?vo:22*Ne}async function nu(){const e=await t1("/surround.bin");au(e,r4,Jt),Sn=void 0,Yi=!1,performance.mark("hsl-surround")}async function o1(){await iu(),Yi&&(zr??(zr=nu().catch(async()=>{try{await ol()}finally{zr=void 0}})),await zr)}function d4(e,t){return Yi?(!zr&&performance.now()>=Es&&o1().catch(()=>{Es=performance.now()+5e3}),e>=-yi&&e<yi&&t>=-yi&&t<yi):!Vt||e>=-4&&e<4&&t>=-4&&t<4?!0:(!cc&&performance.now()>=Es&&(cc=ol().catch(o=>{cc=null,Es=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Mf(){return Vt}async function u4(){var e,t;if((e=Ut)!=null&&e["/centre.bin"])try{await ol("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await nu();return}catch(o){console.warn("Loading full terrain",o)}return ol()}function iu(){return f4??(f4=u4().catch(e=>{console.warn("Terrain unavailable",e)}))}function _o(e,t){return(Uo?e1(Uo,e,t):Jt[t*qa+e])*.1}function H(e,t){if(!Jt&&!Uo)return 0;const o=e/Ra,a=t/Ra,n=Math.floor(o),i=Math.floor(a),r=o-n,s=a-i,l=n+Xi,d=i+Wl;if(Vt&&(l<0||d<0||l>=qa||d>=Li))return 0;const c=Math.max(0,Math.min(qa-1,l)),u=Math.max(0,Math.min(Li-1,d));if(r===0&&s===0)return _o(c,u);const f=l<0||l>=qa-1?c:c+1,h=d<0||d>=Li-1?u:u+1,p=_o(f,u),m=_o(c,h);if(r+s<=1){const g=_o(c,u);return g+(p-g)*r+(m-g)*s}const v=_o(f,h);return v+(m-v)*(1-r)+(p-v)*(1-s)}function h4(){if(Vt)return Jt.slice();const e=new Int16Array(Ue*Ue);if(!Jt&&!Uo)return e;for(let t=0;t<Ue;t++){const o=Wl-vo+t;if(Uo)for(let a=0;a<Ue;a++)e[t*Ue+a]=e1(Uo,Xi-vo+a,o);else{const a=o*qa+Xi-vo;e.set(Jt.subarray(a,a+Ue),t*Ue)}}return e}function p4(e,t){return Vt&&(Sn??(Sn=l4(Jt))),(Sn==null?void 0:Sn.get(e+","+t))??ou(Vt?null:Jt,e,t,Uo)}function Jn(e,t,o,a,n,i){return n+i<=1?e+(t-e)*n+(o-e)*i:a+(o-a)*(1-n)+(t-a)*(1-i)}function m4(e,t,o){const a=e/Ra,n=t/Ra,i=Math.floor(a),r=Math.floor(n),s=a-i,l=n-r,d=.5/Ra,c=i+Xi,u=r+Wl;if(!Jt&&!Uo||c<0||u<0||c>=qa-1||u>=Li-1||s<=d||s>=1-d||l<=d||l>=1-d)return!1;const f=_o(c,u),h=_o(c+1,u),p=_o(c,u+1),m=_o(c+1,u+1);return o[0]=Jn(f,h,p,m,s,l),o[1]=Jn(f,h,p,m,s+d,l)-Jn(f,h,p,m,s-d,l),o[2]=Jn(f,h,p,m,s,l+d)-Jn(f,h,p,m,s,l-d),!0}const fc=e=>Math.min(1,Math.max(0,e)),e0=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;e0.push([e*Math.cos(o),e*Math.sin(o)])}function v4(e,t,o,a,n=H){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,d=(w,b)=>(w*l[0]+b*l[2])/Math.sqrt(64+w*w+b*b),c=Math.max(0,r-n(i,s)),u=1/(1+(c/105)**2);let f=0,h=0;for(const[w,b]of e0){const M=fc(1-n(i+w,s+b));f+=M,h+=M*d(w,b)}h=.84*h/Math.max(1,f),f=fc(f/(e0.length*.63));const p=1/(1+((i-175)**2+(s-388)**2)/22500),m=1/(1+((i-840)**2+(s-753)**2)/16e3),v=1/(1+(i*i+s*s)/32e5),g={wind:[.038+.38*(1-u)+f*.056,0],surf:[f*u*.47,h-.23],swell:[f*u*.32,h+.23],city:[u*(1-f)*(.075+.24*v+.26*p)*(.43+.57*a),d(141-i,425-s)*p*.64],crowd:[u*a*.46*(p+.77*m),.77*(p>m?d(175-i,386-s):d(840-i,753-s))],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function x(w,b,M,k){const A=g[w];if(b<=0)return;const z=A[0]**2+b**2,S=b**2/z;A[0]=Math.sqrt(z),A[1]+=S*(M-A[1]),A[2]+=S*(k-A[2])}function y(w){if(w.mode==="metro"||w.mode==="ferry")return;const b=w.x-i,M=w.z-s,k=b*b+M*M;if(!(k<14400))return;const A=d(b,M),z=fc((w.speed||0)/16),S=(w.alpha??1)/(1+(k+c*c)/420);w.mode==="train"||w.mode==="tram"?x("rail",S*(.075+z*.63),A,.65+z*.79):(x("motor",S*(.125+.18*z),A,.74+.78*z),x("wheels",S*.56*z,A,.72+.5*z))}c<160&&(t.forEach(y),o==null||o.forEach(y));for(const w of Object.values(g))w[0]=Math.min(.61,w[0]),w[1]=Math.min(.94,Math.max(-.94,w[1]));return g}function g4(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,a,n,i,r,s=!1,l=-1/0;const d={};function c(p){console.warn("Environmental sound unavailable",p),i==null||i.terminate(),o==null||o.close().catch(()=>{}),s=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function u(){o=new t({latencyHint:"playback"}),n=o.createBiquadFilter(),n.type="lowpass",a=o.createGain(),a.gain.value=0,n.connect(a).connect(o.destination),i=new Worker(new URL("/hsl-3d/assets/ambience-synth-CVsxsSMJ.js",import.meta.url),{type:"module"}),i.onerror=c,i.onmessage=({data:{name:p,pcm:m,sampleRate:v}})=>{const g=o.createBuffer(1,m.length,v);g.copyToChannel(m,0);const x=o.createBufferSource(),y=o.createGain(),w=o.createStereoPanner();x.buffer=g,x.loop=!0,y.gain.value=0,x.connect(y).connect(w).connect(n),x.start(),d[p]={source:x,gain:y,pan:w}}}function f(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function h(){if(!(!o||o.state==="closed")){if(clearTimeout(r),document.hidden){a.gain.cancelScheduledValues(o.currentTime),a.gain.value=0,f();return}l=-1/0,s?o.resume().catch(c):r=setTimeout(f,210),a.gain.setTargetAtTime(s?.82:0,o.currentTime,s?.16:.026)}}return e.addEventListener("click",()=>{try{o||u(),s=!s,e.title=s?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(s)),h()}catch(p){c(p)}}),document.addEventListener("visibilitychange",h),function(m,v,g,x,y,w){if(!s||m-l<100||document.hidden)return;l=m;const b=v4(v,g,w,eu()),M=o.currentTime;n.frequency.setTargetAtTime(x?970:10300,M,.16);for(const k in d){const{gain:A,pan:z,source:S}=d[k],[P,_,C]=b[k];A.gain.setTargetAtTime(y?0:P*(x?.66:1),M,.17),z.pan.setTargetAtTime(_,M,.1),C&&S.playbackRate.setTargetAtTime(C,M,.18)}}}function x4(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new ge(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,d=0){const c=new Fn(l/Math.SQRT2,s/Math.SQRT2,r,4);t(c.rotateY(Math.PI/4).translate(0,i+r/2,0),d)}function a(i,r,s,l,d,c,u=2,f=0,h=10){t(new U3(1,h,Math.ceil(h*.68)).scale(l,d,c).rotateZ(f).translate(i,r,s),u)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),a(0,10.76,0,.49,.49,.49,2,0,24),a(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){a(.115*i,11.87,0,.085,.181,.086,2,-i*.39),a(.204*i,12.01,0,.109,.081,.09),a(.3*i,11.99,0,.081,.032,.041,3,-i*.34),a(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;a(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}a(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new Fn(.076,.097,.58,10).translate(s,.93,r*1.68),1),a(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let d=0;d<=12;d++){const c=d/6-1;l.push(new D(r*1.68,.824+.35*c*c,c*1.68))}if(i<0)for(const d of l)[d.x,d.z]=[d.z,d.x];t(new E3(new gd(l),16,.018,5,!1),1)}}const n=new ue(Si(e),new B({uniforms:{daylight:U,...de},vertexShader:`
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
 ${we}
 ${ye}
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
}`}));return n.name="Keisarinnankivi",n.position.set(856.37,H(856.37,739.4),739.4),n.rotation.y=.046,n.layers.enable(1),n}const y4=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],a1=.046,zf=Math.cos(a1),kf=Math.sin(a1),Zi=[];for(const[e,t,o]of y4){const a=o.split("/");a.forEach((n,i)=>{for(let r=0;r<n.length;r++){if(n[r]===" ")continue;const s=(r-(n.length-1)*.5)*3.1,l=(i-(a.length-1)*.5)*3.08;Zi.push({x:750+e*.1+s*zf+l*kf,z:726+t*.1+l*zf-s*kf,tone:n[r],yaw:a1,front:i===0&&(a.length>1||t>220)?-1:1})}})}const Sf=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function su(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&Zi.some(a=>Math.abs(a.x-e)<o&&Math.abs(a.z-t)<o)}function w4(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,a=t+e.dx*e.length,n=o+e.dz*e.length;if(Math.max(t,a)<750||Math.min(t,a)>905||Math.max(o,n)<730||Math.min(o,n)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(su(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function b4(e){const t=[],o=[],a=[];function n(l,d,c,u,f,h=1,p=1){const m=t.length/3;t.push(...l,...d,...c,...u),o.push(0,0,f,h,0,f,h,p,f,0,p,f),a.push(m,m+1,m+2,m,m+2,m+3)}function i(l,d,c,u,f,h,p){const m=l-u/2,v=l+u/2,g=d-f/2,x=d+f/2,y=c-h/2,w=c+h/2;for(const b of[y,w])n([m,g,b],[v,g,b],[v,x,b],[m,x,b],p,u,f);for(const b of[m,v])n([b,g,y],[b,g,w],[b,x,w],[b,x,y],p,h,f);n([m,x,y],[v,x,y],[v,x,w],[m,x,w],p,u,h)}const r=e?10:2;for(let l=0;l<4;l++){let c=function(u,f,h){const p=1.506*u*f,m=1.506*f;return[Math.cos(d)*p+Math.sin(d)*m,3.35-1.03*f-.078*(1-u*u)*f-h,Math.cos(d)*m-Math.sin(d)*p]};const d=l*Math.PI/2;for(let u=0;u<r;u++){const f=2*u/r-1,h=2*(u+1)/r-1,p=e?3:1;for(let m=0;m<p;m++){const v=m/p,g=(m+1)/p;n(c(f,v,0),c(h,v,0),c(h,g,0),c(f,g,0),0)}n(c(f,1,0),c(h,1,0),c(h,1,.225),c(f,1,.225),1)}}for(const l of[-1.4,1.4])for(const d of[-1.4,1.4])i(l,1.043,d,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const d of[-1.4,1.4]){i(d,.09,l,.176,.18,.176,12),i(d,1.89,l,.066,.136,.066,12),i(d,2.18,l,.071,.113,.071,12);const c=d*.61;n([d,1.89,l],[c,2.186,l],[c,2.215,l],[d,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);n([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),n([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),n([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const d=(l-2)*.522;for(let c=0;c<3;c++)i(d+.016*Math.sin(l+c),.913+c*.109,1.036,.488-c*.023,.103,.58-c*.022,16+c);for(let c=0;c<8;c++){const u=(f,h)=>[d+(f-4)*.059,h,-.854+.041*Math.sin(f*1.35+l)];n(u(c,1.03),u(c+1,1.03),u(c+1,1.871),u(c,1.871),19)}i(d,.916,1.02,.504,.135,.688,5),n([d-.236,1.113,.706],[d+.236,1.113,.706],[d+.236,.988,1.337],[d-.236,.988,1.337],6+l);for(const c of[-.244,.244])i(d+c,1.031,.817,.021,.185,.27,5);i(d,1.056,.694,.499,.188,.024,5),i(d,1.164,.803,.014,.214,.011,4),n([d-.132,1.185,.84],[d+.132,1.185,.84],[d+.132,1.317,.81],[d-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new Me;return s.setIndex(a),s.setAttribute("position",new ge(t,3)),s.setAttribute("detail",new ge(o,3)),s}function M4(e){const t={value:null},o={value:!1},a=new B({uniforms:{waveTime:Ve,signs:t,ready:o,...de},side:$e,vertexShader:`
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
  ${we}
  ${ye}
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
}`}),n=new Ll,i=new D(825,0,755);n.position.copy(i);for(const r of[!0,!1]){const s=new ze(b4(r),a,Zi.length);s.position.copy(i).multiplyScalar(-1);const l=new Dn;for(const[d,c]of Zi.entries())l.position.set(c.x,H(c.x,c.z),c.z),l.rotation.y=c.yaw+(c.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(d,l.matrix),s.setColorAt(d,new De(...c.tone==="w"?[.94,.935,.914]:c.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},ha("/torikauppa.webp",!0,d=>{t.value=d,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",n.addLevel(s,r?0:145,.1)}return n.addLevel(new Ht,1480,.08),n.visible=U.value,e.add(n),n}function z4(e,t,o,a,n){const i=a-o.time;if(o===n&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:n,time:a,dx:0,dz:0,turn:0,start:a};if(t&&a>=t.time&&a-t.time<.5){if(t.latest!==n){const d=t.x-e.x,c=t.z-e.z;d*d+c*c<225&&(r.dx=d,r.dz=c,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(a-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function k4(e,t,o){const a=e.angle*Math.PI/180,n=Math.sin(a),i=Math.cos(a);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,d=l*i-s*n;if(!(d<35))return Math.max(-.003,Math.min(.003,(s*i+l*n)/(d*d)))}return 0}function ru(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function lu(e,t,o,a,n){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=a(e.x-r*i,e.z-s*i),d=a(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-d,i*2),bank:Math.atan2(a(e.x+s,e.z-r)-a(e.x-s,e.z+r),2),level:Math.max(n,(l+d)*.5)}}function S4(e,t,o,a,n=!1){var x;const i=e.mode==="bus",r=-e.angle*Math.PI/180,s=a(e.x,e.z),{slope:l,bank:d,level:c}=lu(e,r,t,a,s),u=new Ya(l,r,d,"YXZ"),f=i?0:((x=e.hinges)==null?void 0:x[0])??0,h=-t/6;function p(y,w,b){const M=Math.cos(f),k=Math.sin(f),A=new D(M*y+k*(b-h),w,h+M*(b-h)-k*y).applyEuler(u);return A.y+=c-s+.025,A}const m=-t*.5+(i?0:.23),v=n?p(i?.614:0,1.966,m+.842):p(i?.35:.64,2.035,-t/2-(o?2.16:1.55)),g=n?p(i?.614:0,o?.344:-.48,m-7.5):p(i?.56:0,1.935,-t/2+(i?.91:1.14));return{yaw:Math.atan2(v.x,v.z),pitch:Math.atan2(v.y,Math.hypot(v.x,v.z)),distance:v.length(),aim:g}}function A4(e,t,o){const{level:a,slope:n,bank:i}=ru(e,t),r=new Ya(n,-e.angle*Math.PI/180,i,"YXZ");function s(d,c){const u=new D(0,d,c).applyEuler(r);return u.y+=a+.025-o,u}const l=s(6.51,-5.18);return{yaw:Math.atan2(l.x,l.z),pitch:Math.atan2(l.y,Math.hypot(l.x,l.z)),distance:l.length(),aim:s(5.1,-21)}}function P4(e,t,o,a=!1,n="roof"){var g;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((g=e.railOffsets)==null?void 0:g[1])??0,d=-t/4,c=l*s+d*r,u=d*s-l*r,f=o(e.x+c,e.z+u)-o(e.x,e.z),h=(x,y,w)=>{const b=-x/d;return{x:b*c+s*y,y:b*f+w+.025,z:b*u-r*y}},p={side:[h(2.2,4.8,2.15),h(5.8,1.5,2.04)],seat:[h(3.67,.23,2.126),h(9.4,a?-.75:.18,2.22)],window:[h(4.65,1.01,2.05),h(5.48,2.4,2.015)],roof:[h(a?1.04:2.94,1.14,5.34),h(8.35,a?.24:.04,a?4.35:5.14)]},[m,v]=p[n];return{yaw:Math.atan2(m.x,m.z),pitch:Math.atan2(m.y,Math.hypot(m.x,m.z)),distance:Math.hypot(m.x,m.y,m.z),aim:v}}const n1={streetscape:{value:null},probeEye:{value:new D},probeWeight:{value:0}},C4=[0,4,1,5],Af=new De;let Bo,Us,No=0,Pf=-1/0,Cf,_f=-1/0;function _4(e,t,o,a,n,i,r,s,l=!1){const{probeEye:d,probeWeight:c,streetscape:u}=n1,f=Ae();if(!s||n>165||(f?!l||i<.72:i<.8)){c.value=0,No=0;return}if(f&&r-_f<25)return;const h=d.value;if((Cf!==U.value||Math.hypot(o-h.x,a-h.z)>26)&&(No=0,c.value=0),No===0&&c.value>0&&r-Pf<420&&Math.hypot(o-h.x,a-h.z)<1.5)return;Bo||(Us=new C3(f?96:256,{generateMipmaps:!1,minFilter:rt}),Bo=new q3(.35,f?105:185,Us),Bo.layers.set(1),Bo.coordinateSystem=e.coordinateSystem,Bo.updateCoordinateSystem(),u.value=Us.texture),No===0&&(Cf=U.value,Pf=r,h.set(o,H(o,a)+2.35,a),Bo.position.copy(h),Bo.updateMatrixWorld()),_f=r;const p=C4[No%4],m=e.getRenderTarget(),v=t.background,g=e.getClearAlpha();e.getClearColor(Af);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Us,p),e.render(t,Bo.children[p])}finally{e.setRenderTarget(m),e.setClearColor(Af,g),t.background=v}No=(No+1)%4,No||(c.value=1)}const Tf=new _t,qs=new D;class cu extends Il{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new ge(t,3)),this.setAttribute("uv",new ge(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,a=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),a.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Rn(o,6,1);return this.setAttribute("instanceStart",new We(a,3,0)),this.setAttribute("instanceEnd",new We(a,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Rn(o,6,1);return this.setAttribute("instanceColorStart",new We(a,3,0)),this.setAttribute("instanceColorEnd",new We(a,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new j3(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _t);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Tf.setFromBufferAttribute(o),this.boundingBox.union(Tf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oe),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let n=0;for(let i=0,r=t.count;i<r;i++)qs.fromBufferAttribute(t,i),n=Math.max(n,a.distanceToSquared(qs)),qs.fromBufferAttribute(o,i),n=Math.max(n,a.distanceToSquared(qs));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}yr.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Pt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};xr.line={uniforms:xd.merge([yr.common,yr.fog,yr.line]),vertexShader:`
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
		`};class i1 extends B{constructor(t){super({type:"LineMaterial",uniforms:xd.clone(xr.line.uniforms),vertexShader:xr.line.vertexShader,fragmentShader:xr.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const dc=new zt,Lf=new D,If=new D,Je=new zt,et=new zt,ro=new zt,uc=new D,hc=new ce,at=new W3,Ff=new D,js=new _t,Ws=new Oe,lo=new zt;let uo,ja;function Df(e,t,o){return lo.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),lo.multiplyScalar(1/lo.w),lo.x=ja/o.width,lo.y=ja/o.height,lo.applyMatrix4(e.projectionMatrixInverse),lo.multiplyScalar(1/lo.w),Math.abs(Math.max(lo.x,lo.y))}function T4(e,t){const o=e.matrixWorld,a=e.geometry,n=a.attributes.instanceStart,i=a.attributes.instanceEnd,r=Math.min(a.instanceCount,n.count);for(let s=0,l=r;s<l;s++){at.start.fromBufferAttribute(n,s),at.end.fromBufferAttribute(i,s),at.applyMatrix4(o);const d=new D,c=new D;uo.distanceSqToSegment(at.start,at.end,c,d),c.distanceTo(d)<ja*.5&&t.push({point:c,pointOnLine:d,distance:uo.origin.distanceTo(c),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function L4(e,t,o){const a=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,d=s.attributes.instanceEnd,c=Math.min(s.instanceCount,l.count),u=-t.near;uo.at(1,ro),ro.w=1,ro.applyMatrix4(t.matrixWorldInverse),ro.applyMatrix4(a),ro.multiplyScalar(1/ro.w),ro.x*=i.x/2,ro.y*=i.y/2,ro.z=0,uc.copy(ro),hc.multiplyMatrices(t.matrixWorldInverse,r);for(let f=0,h=c;f<h;f++){if(Je.fromBufferAttribute(l,f),et.fromBufferAttribute(d,f),Je.w=1,et.w=1,Je.applyMatrix4(hc),et.applyMatrix4(hc),Je.z>u&&et.z>u)continue;if(Je.z>u){const y=Je.z-et.z,w=(Je.z-u)/y;Je.lerp(et,w)}else if(et.z>u){const y=et.z-Je.z,w=(et.z-u)/y;et.lerp(Je,w)}Je.applyMatrix4(a),et.applyMatrix4(a),Je.multiplyScalar(1/Je.w),et.multiplyScalar(1/et.w),Je.x*=i.x/2,Je.y*=i.y/2,et.x*=i.x/2,et.y*=i.y/2,at.start.copy(Je),at.start.z=0,at.end.copy(et),at.end.z=0;const m=at.closestPointToPointParameter(uc,!0);at.at(m,Ff);const v=Ye.lerp(Je.z,et.z,m),g=v>=-1&&v<=1,x=uc.distanceTo(Ff)<ja*.5;if(g&&x){at.start.fromBufferAttribute(l,f),at.end.fromBufferAttribute(d,f),at.start.applyMatrix4(r),at.end.applyMatrix4(r);const y=new D,w=new D;uo.distanceSqToSegment(at.start,at.end,w,y),o.push({point:w,pointOnLine:y,distance:uo.origin.distanceTo(w),object:e,face:null,faceIndex:f,uv:null,uv1:null})}}}class I4 extends ue{constructor(t=new cu,o=new i1({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,a=t.attributes.instanceEnd,n=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)Lf.fromBufferAttribute(o,r),If.fromBufferAttribute(a,r),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(If);const i=new Rn(n,2,1);return t.setAttribute("instanceDistanceStart",new We(i,1,0)),t.setAttribute("instanceDistanceEnd",new We(i,1,1)),this}raycast(t,o){const a=this.material.worldUnits,n=t.camera;if(n===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;uo=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;ja=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),Ws.copy(s.boundingSphere).applyMatrix4(r);let d;if(a)d=ja*.5;else{const u=Math.max(n.near,Ws.distanceToPoint(uo.origin));d=Df(n,u,l.resolution)}if(Ws.radius+=d,uo.intersectsSphere(Ws)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),js.copy(s.boundingBox).applyMatrix4(r);let c;if(a)c=ja*.5;else{const u=Math.max(n.near,js.distanceToPoint(uo.origin));c=Df(n,u,l.resolution)}js.expandByScalar(c),uo.intersectsBox(js)!==!1&&(a?T4(this,o):L4(this,n,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(dc),this.material.uniforms.resolution.value.set(dc.z,dc.w))}}class t0 extends cu{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setPositions(a),this}setColors(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setColors(a),this}setFromPoints(t){const o=t.length-1,a=new Float32Array(6*o);for(let n=0;n<o;n++)a[6*n]=t[n].x,a[6*n+1]=t[n].y,a[6*n+2]=t[n].z||0,a[6*n+3]=t[n+1].x,a[6*n+4]=t[n+1].y,a[6*n+5]=t[n+1].z||0;return super.setPositions(a),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class F4 extends I4{constructor(t=new t0,o=new i1({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function D4(e,t=H){const o=[];function a(n,i){o.push(n,t(n,i)+.18,i)}for(let n=0;n<e.length;n++){const[i,r]=e[n];if(!n){a(i,r);continue}const[s,l]=e[n-1],d=Math.ceil(Math.hypot(i-s,r-l)/3);for(let c=1;c<=d;c++)a(s+(i-s)*c/d,l+(r-l)*c/d)}return o}function R4(e){let t,o;const a=[6,3].map((n,i)=>{const r=new i1({linewidth:n,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new F4(new t0,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(n,i,r)=>{if(n!==t){if(o&&o.dispose(),t=n,o=null,n){const s=D4(n.line);s.length>=6&&(o=new t0().setPositions(s),a[1].material.color.set(i))}for(const s of a)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<a.length;s++)a[s].material.linewidth=(s?3:6)*r}}function fu(e,t,o,a){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(a,o,t).then(()=>{var n;(n=window.requestIdleCallback)==null||n.call(window,()=>{if(!a.parent||a.visible||Ct()||document.hidden)return;const i=e.getRenderTarget(),r=new Nt(1,1);try{a.visible=!0,e.setRenderTarget(r),e.render(a,o)}finally{a.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}function E4({vertices:e,index:t}){const o=new Me,a=new Tl(e,10);o.setIndex(new fe(t,1));for(const[n,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(n,new We(a,i,r));return o}function U4(e){const t=new B({uniforms:{daylight:U,waveTime:Ve,...de},side:$e,vertexShader:`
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
  ${ye}
  ${we}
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
}`});let o;return(a,n,i,r,s=!1)=>{const l=Et(i,495,o==null?void 0:o.visible,50)&&Et(Math.abs(a-195),528,o==null?void 0:o.visible,55)&&Et(Math.abs(n-413),390,o==null?void 0:o.visible,40);return(l||s)&&!o&&r&&(o=new ue(E4(r),t),o.layers.enable(1),e.add(o)),o&&(o.visible=l),o}}function q4(e,t,o,a,n,i){const r=1/Math.sqrt(7.839999999999999+n*n),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,d=n*r,c=a.dz,u=a.dx,f=1.76*s,h=i*s,p=.91+.17*a.shape;e[t]=(c*f+u*h*d)*.98,e[t+1]=l*h*.98,e[t+2]=(c*h*d-u*f)*.98,e[t+3]=0,e[t+4]=u*f*d-c*h,e[t+5]=l*f,e[t+6]=u*h+c*f*d,e[t+7]=0,e[t+8]=l*u*p,e[t+9]=-d*p,e[t+10]=l*c*p,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}const Ki=3,ra={coachCount:{value:0},coachPose:{value:new Float32Array(Ki*4)},coachGrade:{value:new Float32Array(Ki*4)}},$o=[],Vs=new Float64Array(Ki);function j4(e,t,o,a,n,i,r){if($o.length=0,ra.coachCount.value=0,i>140)return $o;const s=(r?75:Math.min(75,i*2.7))**2;r&&(a=r.x,n=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let d=(l.x-a)**2+(l.z-n)**2;if(!(d<=s))continue;l===o&&(d=-1);let c=$o.length;for(;c>0&&Vs[c-1]>d;)c--;if(c!==Ki){for(let u=Math.min($o.length,Ki-1);u>c;u--)$o[u]=$o[u-1],Vs[u]=Vs[u-1];$o[c]=l,Vs[c]=d}}return $o}function W4(e,t,o,a,n,i){const r=4*ra.coachCount.value++,s=ra.coachPose.value,l=ra.coachGrade.value;s[r]=e.x,s[r+1]=e.z,s[r+2]=Math.cos(t),s[r+3]=Math.sin(t),l[r]=i*.5,l[r+1]=o,l[r+2]=Math.tan(a),l[r+3]=Math.tan(n)}const s1=`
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
}`,du=`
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
`,V4=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function B4(e,t){return(e+48-t)%48}function N4(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,a,n,i]of V4){const r=o-e.x,s=a-e.z;if(Math.abs(r)>36||Math.abs(s)>36||B4(t,i)<26)continue;const d=Math.cos(n),c=Math.sin(n);if(d*e.dx+c*e.dz<.86||Math.abs(c*r-d*s)>4.4)continue;const u=r*d+s*c-e.half-.95;if(u<-.45||u>31||u<e.speed*e.speed/10-.45)continue;const f=Math.max(0,u);return e.desired=Math.min(e.desired,Math.sqrt(6*f),1.85*f),!0}return!1}const $4=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],O4=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function G4(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const a=o>0?O4:$4;for(let n=1;n<a.length;n++){const[i,r]=a[n-1],[s,l]=a[n];if(e<i||e>s)continue;const d=r+(l-r)*(e-i)/(s-i);if(Math.abs(d-t)<2.12)return d}return t}function H4(e,t=!0){let o=38127;const a=()=>(o=o*16807%2147483647)/2147483647,n=[];for(const[i,r]of e){let c=function(g){g=Math.max(0,Math.min(d,g));let x=0,y=s-1;for(;y-x>1;){const k=x+y>>1;l[k]>g?y=k:x=k}const w=(g-l[x])/(l[y]-l[x]||1),b=(r[x*2]*(1-w)+r[y*2]*w)*.1,M=(r[x*2+1]*(1-w)+r[y*2+1]*w)*.1;return[b,G4(b,M,r[y*2]-r[x*2])]};const s=r.length/2,l=new Float32Array(s);for(let g=1;g<s;g++)l[g]=l[g-1]+Math.hypot(r[g*2]-r[g*2-2],r[g*2+1]-r[g*2-1])*.1;const d=l[s-1],u=[];for(let g=0;g<=d+2;g+=2){const[x,y]=c(g-2.2),[w,b]=c(g+2.2),M=Math.hypot(w-x,b-y),[k,A]=c(g);u.push({x:(2*k+x+w)/4,z:(2*A+y+b)/4,dx:(w-x)/M,dz:(b-y)/M})}const f=5.7+i*1.04+a()*.45;for(let g=0;g<u.length;g++){const x=u[Math.max(0,g-2)],y=u[Math.min(u.length-1,g+5)];u[g].speed=f*Math.max(.47,1-1.6*(1-x.dx*y.dx-x.dz*y.dz))}const h=new Float64Array(u.length*5);for(let g=0;g<u.length;g++){const x=u[g];h[g*5]=x.x,h[g*5+1]=x.z,h[g*5+2]=x.speed,h[g*5+3]=x.dx,h[g*5+4]=x.dz}const p=Math.max(1,Math.floor(d/(i>=3?128:172))),m=d/p,v=a();for(let g=0;g<p;g++)n.push({path:t?u:null,samples:h,grade:i,length:d,t:m*(g+v+a()*.35)%d,speed:f,paint:a(),shape:a(),alpha:0,waiting:0,half:2.45})}return n}function X4(e,t,o,a){const n=e.t*.5|0,i=n*5,r=e.t*.5-n,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,d=s[i+4]+(s[i+9]-s[i+4])*r,c=Math.hypot(l,d)||1;return e.dx=l/c,e.dz=d/c,!0}function Y4(e,t,o,a){if(e.samples)return X4(e,t,o,a);const n=Math.floor(e.t/2),i=e.path[n],r=e.path[n+1],s=e.t/2-n;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=i.dx+(r.dx-i.dx)*s,d=i.dz+(r.dz-i.dz)*s,c=Math.hypot(l,d)||1;return e.dx=l/c,e.dz=d/c,!0}function o0(e,t,o,a){const n=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+a*e.dz)-e.half-n*t.half-i*r,Math.abs(o*e.dz-a*e.dx)-1.04-i*t.half-n*r,Math.abs(o*t.dx+a*t.dz)-t.half-n*e.half-i*1.04,Math.abs(o*t.dz-a*t.dx)-r-i*e.half-n*1.04)}function Z4(e,t){const o=t.x-e.x,a=t.z-e.z;if(Math.abs(o)>46||Math.abs(a)>46)return;const n=o*e.dx+a*e.dz;if(n<0||n>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+a*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const d=o0(e,t,o,a);if(d<1.6||o0(e,t,o+s*i,a+s*r)<.85){const c=l>.85?Math.max(0,(d-2)*.75+.6*t.speed):Math.max(0,(d-2)*.41);e.desired=Math.min(e.desired,c)}}const _n=new Array(4096),uu=new Uint16Array(_n.length),pc=[],K4=[];let a0=0;const Vl=(e,t)=>e&63|(t&63)<<6;function Rf(e){const t=Vl(Math.floor(e.x/48),Math.floor(e.z/48));_n[t]||(uu[a0++]=t),e.next=_n[t],_n[t]=e}function Ef(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=20;for(let i=a-1;i<=a+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=_n[Vl(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,d=s.z-e.z;Math.abs(l)<24&&Math.abs(d)<24&&(n=Math.min(n,o0(e,s,l,d)))}else e!==s&&(s.hsl||s.alpha>.25)&&Z4(e,s);return n}const kr=new Int32Array(4096);let Sr=new Int32Array(512);function Q4(e){kr.fill(-1),Sr.length<e.length&&(Sr=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const a=Vl(Math.floor(o.px/48),Math.floor(o.pz/48));Sr[t]=kr[a],kr[a]=t}}function J4(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=1/0;for(let i=a-1;i<=a+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=kr[Vl(r,i)];s>=0;s=Sr[s]){const l=t[s],d=l.px-e.x,c=l.pz-e.z,u=d*e.dx+c*e.dz;if(u<-e.half-1||u>32)continue;const f=c*e.dx-d*e.dz;if(Math.abs(f)>7||(n=Math.min(n,Math.max(Math.abs(u)-e.half-.32,Math.abs(f)-1.29)),u<0))continue;const h=l.vx||0,p=l.vz||0,m=p*e.dx-h*e.dz,v=Math.max(2,e.speed-h*e.dx-p*e.dz),g=Math.min(2.5,(u+e.half)/v);if(Math.abs(f)>1.48&&Math.sign(f)*(f+g*m)>1.48)continue;const x=Math.max(0,u-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*x),x*1.8)}return n}function e5(e,t,o,a,n,i,r,s){var f;const l=Math.max(0,Math.min(.1,n)),d=K4;d.length=0;let c=0;for(;a0;)_n[uu[--a0]]=null;s!=null&&s.length&&Q4(s);for(const h of i){if(h.mode!=="bus"&&h.mode!=="tram"||(t-h.x)**2+(o-h.z)**2>(a+55)**2)continue;const p=h.angle*Math.PI/180,m=pc[f=c++]??(pc[f]={hsl:!0});m.x=h.x,m.z=h.z,m.dx=Math.sin(p),m.dz=-Math.cos(p),m.speed=h.speed||0,m.half=h.mode==="bus"?6.9:14.5,Rf(m)}for(const h of e){if(h.t+=h.speed*l,h.t>=h.length&&(h.t%=h.length),!Y4(h,t,o,(a+30)**2)){h.alpha=0,h.speed=h.desired,h.waiting=0;continue}h.shown=!1,Rf(h),d.push(h)}for(const h of d)Ef(h,!1);const u=[];for(const h of d){const p=s!=null&&s.length?J4(h,s):1/0,m=N4(h,r)||h.desired<1.1&&(s==null?void 0:s.length)&&p<3,v=h.speed-h.desired>1;h.speed+=Math.max(-5*l,Math.min(2.1*l,h.desired-h.speed)),h.waiting=!m&&h.speed<1.1?h.waiting+l:0,h.waiting>5&&(h.speed=5),h.braking=v||h.speed<1.2;const g=Math.min(Ef(h,!0),p*3),x=Math.min(1,h.t/15,(h.length-h.t)/15,(a-Math.hypot(t-h.x,o-h.z))/64,g/1.35,h.waiting>4?0:1);h.alpha=Math.max(0,Math.min(h.alpha+l*2,x)),h.alpha>.01&&(h.shown=!0,u.push(h))}for(const h of d)h.next=null;return u}const Bs=180,Uf=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]],hu={daylight:U,...Ka,...ra,...de,...n1},Ar=new B({uniforms:hu,vertexShader:`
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
${ye}
${xs}
${du}
${we}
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
}`}),t5=new B({uniforms:hu,transparent:!0,depthWrite:!1,vertexShader:`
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
 ${ye}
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
}`});async function o5(e){await Promise.resolve();let t;try{return await new Promise((o,a)=>{t=new Worker(new URL("/hsl-3d/assets/traffic.worker-LyFtOJkG.js",import.meta.url),{type:"module"}),t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=()=>{a(Error("Traffic worker unavailable"))},e.then(n=>t==null?void 0:t.postMessage(n)).catch(a)})}catch{return H4(await e,!1)}finally{t==null||t.terminate(),t=void 0}}function a5(e,t,o,a){let n,i,r=!1;const s=be("/traffic.json").then(u=>u.json()),l=o5(s),d=s.then(async()=>{await Ze(32);const u=new Ht,f=n5(u,t,i);return r=!0,i=void 0,o.extensions.has("KHR_parallel_shader_compile")&&o.compile(u,a,e),o.initTexture(Ar.uniforms.registration.value),{group:u,animate:f}});Promise.all([d,l]).then(async([{group:u,animate:f},h])=>{await Ze(32),e.add(u),n=f(h,await s),performance.mark("hsl-traffic",{detail:h.length})}).catch(u=>console.warn("Simulated traffic unavailable",u));const c=(u,f,h,p,m,v,g,x,y,w)=>n==null?void 0:n(u,f,h,p,m,v,g,x,y,w);return c.prepare=u=>{r||(i=u)},c}function n5(e,t,o){Ar.uniforms.skyline=t;const a=document.createElement("canvas");a.width=224,a.height=1792;const n=a.getContext("2d");n.textAlign="center";for(let g=0;g<32;g++){const x=g*56;n.fillStyle="#101416",n.fillRect(0,x,224,56),n.fillStyle="#f2f4f3",n.fillRect(2,x+2,220,52),n.fillStyle="#214c99",n.fillRect(2,x+2,23,52),n.fillStyle="white",n.font="bold 11px Arial",n.fillText("FIN",13,x+45),n.fillStyle="#101416",n.font="bold 41px Arial",n.fillText(["SIM","VIS","HSL","MAP"][g%4]+"-"+(101+347*g%893),122,x+43,185)}const i=new ao(a);i.anisotropy=4,Ar.uniforms.registration={value:i};let r=0;function s(g){const x=new ze((o==null?void 0:o[g?0:1])??X3(g),Ar,Bs),y=new ze(new Ot(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),t5,Bs),w=new bt(new Float32Array(Bs*4),4).setUsage(kt);for(const b of[x,y])b.count=0,b.visible=!1,b.frustumCulled=!1,b.geometry.setAttribute("style",w),e.add(b);return x.setColorAt(0,new De),x.instanceMatrix.setUsage(kt),y.instanceMatrix=x.instanceMatrix,{bodies:x,shadows:y,style:w}}const l=s(!0),d=s(!1),c=[l,d],u=Ae()?47:76,f=new D,h=new De,p=new Oe(f,6);let m,v=!1;return(g,x)=>(y,w,b,M,k,A,z,S,P,_)=>{var G;const C=M-r;r=M;for(const{bodies:q,shadows:he}of c)q.count=he.count=0,q.visible=he.visible=!1;if(b>=1550||!g.length){m==null||m();return}_&&b>850&&!v&&M>6&&!((G=navigator.connection)!=null&&G.saveData)&&(v=!0,yo(async()=>{const{ahead:q}=await import("./traffic-ahead-CkC9cHG7.js");return{ahead:q}},__vite__mapDeps([4,2,1,3])).then(({ahead:q})=>{m=q(x,g)}).catch(()=>{}));const T=Math.min(930,Math.max(600,350+b*.73));let R=0;const N=b>850&&!(z!=null&&z.length)?_||(C>.014&&C<.019?1/60:0):0,oe=(m==null?void 0:m(y,w,T,M,N,k,C))??e5(g,y,w,T,C,k,M,z);for(const q of oe){if(R>=Bs)break;const he=q.x,Ke=q.z,St=H(he+1.4*q.dx,Ke+1.4*q.dz),no=H(he-1.4*q.dx,Ke-1.4*q.dz);if(f.set(he,(St+no)/2+.035,Ke),S&&!S.intersectsSphere(p)&&!(P!=null&&P.intersectsSphere(p)))continue;R++;const ma=H(he-.88*q.dz,Ke+.88*q.dx),va=H(he+.88*q.dz,Ke-.88*q.dx);q.detailed=Et(f.distanceTo(A),u,q.detailed,14);const{bodies:io,style:K}=q.detailed?l:d,Pe=io.count++;q4(io.instanceMatrix.array,Pe*16,f,q,no-St,va-ma),io.setColorAt(Pe,h.setRGB(...Uf[Math.floor(q.paint*Uf.length)])),K.setXYZW(Pe,q.shape,q.alpha*Math.min(1,(1550-b)/350),+q.braking,q.t/.337%(Math.PI*2))}for(const{bodies:q,shadows:he,style:Ke}of c)he.count=q.count,q.count&&(q.visible=he.visible=!0,ft(Ke,q.count),ft(q.instanceMatrix,q.count),ft(q.instanceColor,q.count));return oe}}const Pr={shoreImage:{value:null},shoreProject:{value:new ce},shoreStrength:{value:0}},tt=new _l;tt.layers.set(1);tt.layers.enable(2);const Cr=new D,i5=new D,qf=new D,jf=new De,Wf=new On,Vf=new On,Bf=new D;let Nf,$f,mc,Ns=-1/0,Of=-1/0,Gf,Hf=!1,wi=0;function s5(){wi=3}function r5(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let a=0;a<5;a++){const n=Cr.set((o-2)*.44,(a-2)*.44,0).unproject(e).sub(e.position).normalize();if(n.y>=-.01)continue;const i=-e.position.y/n.y;if(!(i>t*2.7+60)&&(n.multiplyScalar(i).add(e.position),H(n.x,n.z)<.22))return!0}return!1}function l5(e,t,o,a,n,i,r=!1){const s=Pr.shoreStrength,l=Ae();if(a>1e3||(l?!r||n<.75:n<.8)){s.value=0;return}const d=o.projectionMatrix.elements,c=Nf!==d[0]||$f!==d[5];if((i-Of>160||Bf.distanceToSquared(o.position)>2600||Math.abs(Vf.dot(o.quaternion))<.998||c)&&(Bf.copy(o.position),Vf.copy(o.quaternion),Nf=d[0],$f=d[5],Hf=r5(o,a),Of=i),!Hf){s.value=0;return}const u=Math.abs(Wf.dot(o.quaternion)),f=!s.value||Gf!==U.value||c||u<.996;if(s.value=1-Ye.smoothstep(a,640,1e3),l&&!f&&i-Ns<180||!f&&!wi&&i-Ns<550&&(i-Ns<50||u>.99996&&qf.distanceToSquared(o.position)<.02))return;wi&&(wi=l?0:wi-1),Ns=i,Gf=U.value,qf.copy(o.position),Wf.copy(o.quaternion),mc??(mc=new Nt(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:Xa})),tt.position.copy(o.position),tt.position.y*=-1,tt.up.copy(i5.set(0,1,0).applyQuaternion(o.quaternion)),tt.up.y*=-1,Cr.set(0,0,-1).applyQuaternion(o.quaternion),Cr.y*=-1,tt.lookAt(Cr.add(tt.position)),tt.projectionMatrix.copy(o.projectionMatrix),tt.projectionMatrix.elements[0]*=.9,tt.projectionMatrix.elements[5]*=.9,tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.updateMatrixWorld(),Pr.shoreProject.value.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse);const h=t.background,p=e.getRenderTarget(),m=e.getClearAlpha();e.getClearColor(jf);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(mc),e.render(t,tt)}finally{e.setRenderTarget(p),e.setClearColor(jf,m),t.background=h}Pr.shoreImage.value=mc.texture}const al=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function c5(){const e=[],t=[],o=[],a=[.98,.985,.99],n=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[d,c,u,f]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let h=0;h<10;h++){const p=h*Math.PI/5,m=Math.cos(p);if(e.push(u*Math.sin(p),c+f*m,d),t.push(...s<3?r:s>=6&&s<=8&&m>.3?n:a,0),s){const v=s*10+h,g=s*10+(h+1)%10;o.push(v-10,v,g,v-10,g,g-10)}}s++}for(const d of[-1,1])for(const[c,u,f,h]of[[.035,-.084,.105,n],[.2,-.068,.129,n],[.34,-.109,.096,n],[.51,-.053,.099,n],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,a],[.71,.151,.154,i]]){const p=e.length/3;for(let m=0;m<3;m++)if(e.push(d*c,[.019,.032,.009][m],[u,u*.64+f*.36,f][m]),t.push(...m===2&&h===n?a:h,1),c>.035&&m){const v=p+m;o.push(v-4,v-3,v,v-4,v,v-1)}}const l=new Me;return l.setAttribute("position",new ge(e,3)),l.setAttribute("feather",new ge(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function f5(){const e=c5();e.setAttribute("bend",new bt(new Float32Array(al.length*4),4).setUsage(kt));const t=new B({side:$e,transparent:!0,forceSinglePass:!0,vertexShader:`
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
float sun = max(0.,dot(n,vec3(.53517,.743294,.401379)));
vec3 c = base*(vec3(.62,.68,.77)+sun*vec3(.47,.40,.31));
float d = length(p);
gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
}`}),o=new ze(e,t,al.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(kt),o.frustumCulled=!1,o}function d5(e){const t=new Dn,o=new Oe(t.position,.8),a=new ce,n=new Yt;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!U.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let d=0,c=!1;for(let u=0;u<al.length;u++){const f=al[u];if((l.x-f[0])**2+(l.z-f[1])**2>390**2)continue;const[h,p,m,v,g,x,y]=f,w=2*x/(v+g),b=w*s+y,M=.53*s+u*1.4,k=Math.cos(b),A=Math.sin(b);if(t.position.set(h+v*k,m+1.25*Math.sin(M),p+g*A),t.position.distanceToSquared(l)>286**2||(c||(n.setFromProjectionMatrix(a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),c=!0),!n.intersectsSphere(o)))continue;i||(i=f5(),e.add(i));const z=-v*w*A,S=g*w*k,P=Math.sqrt(z*z+S*S);t.rotation.set(Math.atan2(.6625*Math.cos(M),P),Math.atan2(-z,-S),-Math.atan(v*g*w**3/(9.81*P)),"YXZ"),t.updateMatrix(),i.setMatrixAt(d,t.matrix);const _=s*(21+u*.31)+y,C=Ye.smoothstep(Math.sin(M*1.6),.48,.95),T=.19+C*.59*Math.sin(_),R=-.16+C*.85*Math.sin(_-.65);i.geometry.attributes.bend.setXYZW(d++,Math.cos(T),Math.sin(T),Math.cos(R),Math.sin(R))}d&&(i.visible=!0,i.count=d,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const u5=new B({uniforms:{daylight:U,...de},side:$e,vertexShader:`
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
    ${we}
    ${ye}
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
}`});function h5(e,t){const{xyz:o,uv:a,finish:n,index:i,bounds:[r,s,l,d]}=t,c=new Me;c.setAttribute("position",new fe(o,3)),c.setAttribute("uv",new fe(a,2)),c.setAttribute("finish",new fe(n,1)),c.setIndex(new fe(i,1)),c.boundingSphere=new Oe(new D(r,s,l),d);const u=new ue(c,u5);u.layers.enable(1);const f=new Ll;f.position.copy(c.boundingSphere.center),u.position.copy(f.position).multiplyScalar(-1),f.addLevel(u,0),f.addLevel(new Ht,d+(t.detail?320:1700),.08),e.add(f)}async function p5(e){const t=new Worker(new URL("/hsl-3d/assets/harbor.worker-BLBttyE6.js",import.meta.url),{type:"module"});try{const o=h4();return await new Promise((a,n)=>{t.onmessage=({data:i})=>a(i),t.onerror=t.onmessageerror=n,t.postMessage({bytes:e,heights:o},[o.buffer])})}finally{t.terminate()}}async function m5(e){try{const t=await be("/harbor.json");if(!t.ok)throw Error(t.status);const[o]=await Promise.all([t.arrayBuffer(),o1()]);let a;try{a=await p5(o)}catch{const{harborMeshes:i}=await yo(async()=>{const{harborMeshes:r}=await import("./harbor-meshes-Bne0CqBB.js");return{harborMeshes:r}},__vite__mapDeps([5,6,2,1,3]));a=i(JSON.parse(new TextDecoder().decode(o)),H)}let n=performance.now();for(const i of a)i&&h5(e,i),!(performance.now()-n<3)&&(await new Promise(requestAnimationFrame),n=performance.now());da(),performance.mark("hsl-harbor",{detail:Array.isArray(a)?"worker":"fallback"})}catch(t){console.warn("Harbour unavailable",t)}}function pu(e){const t=new N0(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const v5=`
varying vec2 st;
void main(){
st=position.xy*.5+.5;
gl_Position=vec4(position.xy,0.,1.);
}`,mu=`uniform vec2 pixel, sourceScale;
vec2 sourceUV(vec2 uv){
return min(uv,vec2(1.)-.5*pixel)*sourceScale;
}`,g5=`
varying vec2 st;
uniform sampler2D frame,depths;
${mu}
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
}`,Xf=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
vec4 sum=vec4(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
gl_FragColor=sum/9.;
}`,x5=`
uniform sampler2D frame,glow,wide;
uniform bool daylight;
${mu}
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
}`,y5=`
uniform sampler2D frame;
void main(){
gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;function vu(e,t=!1){const o=new Pl(1,1,Cl),a=new Nt(1,1,{depthTexture:t?null:o,resolveDepthBuffer:!t,samples:e}),n=new Nt(1,1,{depthBuffer:!1}),i=new Nt(1,1,{depthBuffer:!1}),r=new Nt(1,1,{depthBuffer:!1}),s=new Me;s.setAttribute("position",new ge([-1,-1,0,3,-1,0,-1,3,0],3));const l={daylight:U,frame:{value:a.texture},depths:{value:o},pixel:{value:new Pt},sourceScale:{value:new Pt(1,1)},rayScale:{value:new Pt},rayOrigin:{value:new D},depthScale:{value:new Pt},glow:{value:n.texture},wide:{value:r.texture}},d=new V3;function c(x,y=l){const w=new ue(s,new B({vertexShader:v5,fragmentShader:x,uniforms:y,depthWrite:!1,depthTest:!1}));return w.frustumCulled=!1,w}const u=c(g5),f=c(x5),h=c(y5),p={value:new Pt},m={value:new Pt},v=c(Xf,{glow:l.glow,tap:p}),g=c(Xf,{glow:{value:i.texture},tap:m});return(x,y,w,b,M,k,A,z=!1,S,P=!1)=>{const _=t||z?0:2*Sd();a.setSize(k+_,A+_),a.viewport.set(0,0,P?a.width:k,P?a.height:A),x.setRenderTarget(a),P||yp(a);let C=a;if(b?C=wr(x,y,w,b,a,P,S):x.render(y,w),l.frame.value=C.texture,l.depths.value=C.depthTexture,!M){x.setRenderTarget(null),x.render(h,d);return}n.setSize(Math.ceil(k/2),Math.ceil(A/2)),i.setSize(Math.ceil(k/6),Math.ceil(A/6)),r.setSize(Math.ceil(k/12),Math.ceil(A/12)),l.pixel.value.set(1/k,1/A),l.sourceScale.value.set(k/C.width,A/C.height);const T=w.projectionMatrixInverse.elements;if(l.rayScale.value.set(T[0],T[5]),l.rayOrigin.value.set(T[12],T[13],T[14]),l.depthScale.value.set(T[11],T[15]),p.value.set(2/k,2/A),m.value.set(8/k,8/A),x.setRenderTarget(n),x.render(u,d),x.setRenderTarget(i),x.render(v,d),x.setRenderTarget(r),x.render(g,d),z)return l;x.setRenderTarget(null),x.render(f,d)}}let $s,Yf,fn;const vc=new D,Zf=new On;var hd;const Kf=new URLSearchParams((hd=globalThis.location)==null?void 0:hd.search).has("nativePan");var pd;new URLSearchParams((pd=globalThis.location)==null?void 0:pd.search).has("temporal")&&!Ae()&&yo(()=>import("./temporal-BEgPKIap.js"),__vite__mapDeps([7,1,2,3])).then(e=>{fn=e.temporalCity()}).catch(console.warn);function w5(e,t,o,a,n){if(!e.sceneSamples)return e.render(t,o);Yf??(Yf=vu(e.sceneSamples,!0)),Yf(e,t,o,0,!1,a,n)}function gu(e,t){return t>=.8&&!Ae()&&e.capabilities.maxSamples>=4}function ys(e,t){return e.sceneSamples||gu(e,t)?new Nt(1,1):null}function xu(e,t,o,a,n){const i=ys(e,a),r=e.getRenderTarget();try{return i&&e.setRenderTarget(i),e.compileAsync(t,o,n).catch(()=>{})}finally{i&&(e.setRenderTarget(r),i.dispose())}}function b5(e,t,o,a,n=0,i=0,r=0,s=100){var p,m;const l=gu(e,a),d=r&&vc.equals(o.position)&&Zf.equals(o.quaternion),c=i?vc.distanceTo(o.position):0;if(vc.copy(o.position),Zf.copy(o.quaternion),!l&&!e.sceneSamples){i&&!Kf&&!U.value&&o.position.y>=500&&!((p=o.view)!=null&&p.enabled)&&c>0&&c*e.domElement.height*o.projectionMatrix.elements[5]<24*(o.position.y-150)?wr(e,t,o,i,null,!0):n?wr(e,t,o,n):d?wr(e,t,o,r,null,!1,s):e.render(t,o);return}$s??($s=vu(e.sceneSamples||4));const{width:u,height:f}=e.domElement;if(fn&&l&&!n)return fn($s,e,t,o,u,f);if(fn==null||fn.reset(),i&&!Kf&&o.position.y>=500&&!((m=o.view)!=null&&m.enabled)&&c>0&&c*f*o.projectionMatrix.elements[5]<32*(o.position.y-150))return $s(e,t,o,i,l,u,f,!1,37,!0);$s(e,t,o,d?r:n,l,u,f,!1,d?s:void 0)}function nl(e){return{attendance:e.attendance,size:e.size,skin:e.skin,hair:e.hair,coat:e.coat,choice:e.choice,x:e.x??-0,z:e.z??-0,yaw:e.yaw??-0,length:e.length??-0,start:e.start??-0,speed:e.speed??-0,offset:e.offset??-0,route:e.route,duration:e.duration??-0,seated:!!e.seated,market:!!e.market,seller:!!e.seller,locked:!!e.locked,riding:!1,crosses:!1,detailed:!1,fine:!1,shelters:void 0,next:null,grip:e.grip,angles:new Float32Array(6),time:void 0,dt:-0,distance:-0,dx:e.dx??-0,dz:e.dz??-0,vx:-0,vz:-0,ax:e.ax??-0,az:e.az??-0,px:e.px??-0,pz:e.pz??-0,lastX:-0,lastZ:-0,lastAx:-0,lastAz:-0,avoidX:-0,avoidZ:-0,y:e.y??-0,ground:e.ground,raise:e.raise??-0,dir:e.dir??-0,lean:-0,walk:-0,lift:-0,phase:e.phase??-0}}const yu=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,a,n,i,r,s])=>{const l=Math.hypot(a-t,n-o);return{id:e,x:t,z:o,d:l,u:(a-t)/l,v:(n-o)/l,r:i/2,h:r,lit:s}});function _r(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function Tr(e,t,o){if(t<0||t>e.d){const a=t<0?-10:e.d+10,n=o(..._r(e,a))+.04;return e.h-.42+(n-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function Ly(e,t,o,a){const{d:n,r:i,lit:r}=o,s=(c,u,f)=>{const[h,p]=_r(o,c,u);return[h,Tr(o,c,a)+f,p]};function l(c,u,f,h,p,m,v,g){const x=s(u,h,v),y=s(f,h,v),w=s(f,p,v),b=s(u,p,v),M=s(u,h,m),k=s(f,h,m),A=s(f,p,m),z=s(u,p,m),S=r&&g===2&&u>=0&&f<=n?10+Math.round(100*n/d):g;c.quad(x,y,w,b,S,u,f,p-h),c.quad(M,z,A,k,3),c.quad(x,M,k,y,g===2?3:g),c.quad(w,A,z,b,g===2?3:g),c.quad(x,b,z,M,g),c.quad(y,k,A,w,g)}const d=Math.ceil(n/4)*2;for(const[c,u]of[[-10,0],[0,n/2],[n/2,n],[n,n+10]]){l(e,c,u,-i,i,-.23,0,2);for(const f of[-1,1]){const h=f*(i-.14);l(e,c,u,h-.12,h+.12,-.56,-.21,3),l(e,c,u,h-.11,h+.11,0,.135,3),l(e,c,u,h-.068,h+.068,1.08,1.18,3);for(const p of[.4,.64,.88])l(t,c,u,h-.024,h+.024,p,p+.04,4);if(c<0||u>n)for(let p=1;p<=5;p++){const m=c<0?-p*2:n+p*2;l(t,m-.045,m+.045,h-.045,h+.045,.13,1.08,4)}}}for(let c=0;c<=d;c++){const u=c*n/d;for(const f of[-1,1]){const h=f*(i-.14);l(t,u-.052,u+.052,h-.052,h+.052,.125,1.08,4),(c===0||c===d||c%5===0)&&e.post(_r(o,u,h*.87),0,[[.23,-.5],[.23,Tr(o,u,a)-.47,3]])}if((c===0||c===d||c%5===0)&&l(e,u-.22,u+.22,-i,i,-.8,-.52,3),r&&c%10===5){const f=i-.14;t.post(_r(o,u,f),Tr(o,u,a),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}function wu(e,t=!1){return yu.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
vec2 axis=vec2(${o.u},${o.v});
vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
}`).join(`
`)}function M5(e,t,o){(e<2167.5||e>2700.5||t<2767.5||t>3296.5)&&m4(e,t,o)||(o[0]=ei(e,t),o[1]=ei(e+.5,t)-ei(e-.5,t),o[2]=ei(e,t+.5)-ei(e,t-.5))}function ei(e,t){const o=H(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const a of yu){const n=(e-a.x)*a.u+(t-a.z)*a.v;if(n>=-10&&n<=a.d+10&&Math.abs((t-a.z)*a.u-(e-a.x)*a.v)<=a.r)return Math.max(o,Tr(a,n,H))}return o}const bi=new Map,n0=[],bu=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function z5(e,t){bi.clear(),n0.length=0;for(const[,,o,a,n,,,i,r]of e){if(!(a&2))continue;const s=Math.cos(o),l=Math.sin(o),d={x:i,z:r,c:s,s:l};for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){const g=bu(i,r)+m+v*65536;bi.has(g)||bi.set(g,[]),bi.get(g).push(d)}if(!(a&4))continue;let c=127;for(const m of n)c=(c*173+m.charCodeAt(0))%2147483647;const u=c;let f=0;const h=()=>(c=c*16807%2147483647)/2147483647,p=h();if(!(p>.49&&n!=="H2044"))for(const m of p<.095?[-.194,1.008]:[.121+h()*.687]){const v=i+m*s-.174*l,g=r+m*l+.174*s,x=nl({attendance:el(u+f++),seated:!0,locked:!0,dx:0,dz:0,px:v,pz:g,ax:v,az:g,raise:0,ground:0,y:t(i,r)+.074,dir:Math.PI-o,phase:h(),size:.908+h()*.13,skin:Math.sqrt(h()),hair:h(),choice:h()});n0.push(x)}}}function k5(e,t,o,a,n,i,r=1){for(const s of n0)s.attendance>=r||(s.ax-a)**2+(s.az-n)**2>i*i||(s.distance=(s.ax-o.x)**2+(s.az-o.z)**2+(s.y-o.y)**2,s.coat=t[Math.floor(s.choice*t.length)],e.push(s))}function S5(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const a=o?-.268:.096,n=-Math.acos((t-.078-.411*Math.cos(a))/.441),i=o*3;e.angles[i]=n,e.angles[i+1]=a-n,e.angles[i+2]=-a}}function A5(e){const t=bi.get(bu(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:a,c:n,s:i}of t){const r=e.ax-o,s=e.az-a;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,d=r*e.dz-s*e.dx,c=Math.abs(e.dx*n+e.dz*i),u=Math.abs(e.dz*n-e.dx*i),f=2.1*c+.71*u+.4,p=2.1*u+.71*c+.42-Math.abs(d);if(p<=0)continue;const m=Math.max(0,Math.min(1,1-(Math.abs(l)-f)/(2.3+p*1.35))),v=(d<-1e-4?-1:1)*p*m*m*(3-2*m);e.ax+=e.dz*v,e.az-=e.dx*v}e.dt||(e.px=e.ax,e.pz=e.az)}}function P5(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:a,s:n}of e.shelters){const i=(e.px-t)*a+(e.pz-o)*n,r=(e.pz-o)*a-(e.px-t)*n,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*a,e.pz+=Math.sign(i)*s*n):(e.px-=Math.sign(r||1)*l*n,e.pz+=Math.sign(r||1)*l*a))}}const C5=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),An={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:C5}};let Qf=!1;function Mu(){if(Qf||typeof document>"u")return;Qf=!0;const e=Ae();for(const[t,o,a]of[["/commuters.webp",An.faceSheet,An.faceReady],["/outerwear.webp",An.fabricSheet,An.fabricReady]])be(t).then(n=>{if(!n.ok)throw Error(n.statusText);return n.blob()}).then(n=>jo(n,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async n=>{const i=new qt(n);i.flipY=!1,i.anisotropy=4,await Ze(),i.needsUpdate=!0,o.value=i,a.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const _5=`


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
`,i0=`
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
`,ws=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}],r1=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),zu={value:0};function ku(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const a of ws){const n=e-a.x,i=t-a.z,r=Math.cos(a.yaw),s=Math.sin(a.yaw),l=Math.abs(-n*s-i*r-4.85)-4.85,d=Math.abs(r*n-s*i)-a.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,d))+Math.min(0,Math.max(l,d)))}return o}function T5(e,t,o=0){return ku(e,t)<=o}function Su(e,t){const o=Math.max(0,Math.min(1,(2.5-ku(e,t))/1.48));return 4.93*o*o*(3-2*o)}let ti;function L5(){if(ti)return ti;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,a]of ws.entries()){const n=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,n,1024,128),t.fillStyle="#cf1525",t.fillRect(0,n,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,n+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,n+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,n+43,288),t.fillStyle="#10549b",t.fillRect(0,n+75,65,53),t.fillRect(957,n+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(a.code,17,n+105),t.fillText(a.code,973,n+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,n+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,a]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const n=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(n,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(a,n-28,i+27,98)}return ti=new ao(e),ti.anisotropy=4,ti}function I5(e,t,o){for(const[a,n]of ws.entries())o[a].forEach((i,r)=>{const s=r===1,l=new B({uniforms:{daylight:U,...de,treadPhase:zu,...r1[n.code==="K"?0:1],signs:{value:L5()}},transparent:s,depthWrite:!s,side:s?$e:B3,vertexShader:`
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
    ${we}
    ${ye}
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
}`});l.forceSinglePass=!0;const d=new ue(i,l);d.rotation.y=n.yaw,d.position.set(n.x,t(n.x,n.z)+.01,n.z),s||d.layers.enable(1),e.group.add(d),e.concourse.push(d)})}const[Bt,F5]=ws,dn=216,Qi=.76,Ii=20,Lr=e=>Math.max(0,Math.min(1,e));function ho(e){const t=Lr(e);return t*t*(3-2*t)}const ya=(e,t,o)=>new D(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),il=1.61,Jf=9.21;function l1(e,t){return t?.995:e===Bt?-.995:1.835}function c1(e){return H(e.x,e.z)+.01}function Au(e){const t=l1(e,!1),o=e===Bt?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],a=new gd([ya(e,t,il),ya(e,t,.15),ya(e,t,-3.3),...o.map(([n,i])=>new D(n,0,i)),ya(Bt,.995,-6.8),ya(Bt,.995,-3.6),ya(Bt,.995,.15),ya(Bt,.995,il)]);return a.arcLengthDivisions=512,{path:a,length:a.getLength(),p:e}}const D5=Au(Bt),R5=Au(F5),sl=new D,rl=new D,gt=new D;function E5(e){return Array.from({length:dn/12},(t,o)=>{const a=o*7%18;return nl({attendance:el(o),route:o%2?R5:D5,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*a,skin:.38+.033*a,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],grip:new Float32Array(4)})})}function s0(e,t){const a=Math.min(.82,e);return .5*e+(t-.5)*(e-a+a*a/(2*.82))}function U5(e,t){const{path:o,length:a,p:n}=e.route,i=e.duration*Qi,r=(a-.41)/(i-.82),s=i-t,l=t<i/2?s0(t,r):a-s0(s,r),d=Math.min(l,a-l),c=l<a/2?n:Bt,u=il-d;o.getPointAt(Lr(l/a),gt),o.getPointAt(Lr((l-.05)/a),sl),o.getPointAt(Lr((l+.05)/a),rl);const f=-Math.sign(l1(c,l>a/2))*.435*(1-ho(d/1.26));gt.x+=f*Math.cos(c.yaw),gt.z-=f*Math.sin(c.yaw);const h=.05*e.size*(1-ho(Math.min(t,s)/.76)),p=l>a/2?-1:1;gt.x-=p*h*Math.sin(c.yaw),gt.z-=p*h*Math.cos(c.yaw);const m=ho((d-1.6)/.49),v=c1(c)+.03+.039*ho((u-1.06)/.15);e.y=v+(H(gt.x,gt.z)-v)*m,e.walk=ho(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=d<3.3,e.ground=m,e.riding=!1,e.raise=0}function e2(e,t,o,a){const n=o?a:Ii-a,i=il+.38*n,r=l1(t,o),s=.069-3.863*Math.min(20,n)/20;e.riding=n<=Ii,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=c1(t)+s;let l=i;const d=-Math.sign(r)*.435;let c=r+d,u=t.yaw+(o?Math.PI:0);if(!e.riding){const m=(n-Ii)*Qi,v=t===Bt?11.55:14.15,g=s0(m,1.21),x=ho((g+Jf-v-1.92)/1.52);if(c=(r+d*(1-ho(g/1.55)))*(1-x),l=Jf+g,l>v+3.46)return!1;u+=Math.atan2(Math.sign(r)*x*1.35,1),e.walk=ho(m/.78),e.phase=(1+(o?g:-g)/(1.27*e.size)%1)%1}if(e.riding){const m=t===Bt?1:-1,v=o?.085:.146,g=-.978+.055+(5.508-i-(o?1:-1)*(v-.05*e.size))*.5;e.grip[0]=m*ho((n-.25)/1.47)*ho((19.92-n)/1.47),e.grip[1]=m*((t===Bt?.846:.876)-.435)/e.size,e.grip[2]=(g+.034-s)/e.size,e.grip[3]=v/e.size}const f=Math.sin(u),h=Math.cos(u),p=.05*e.size*(1-e.walk);return gt.set(t.x+c*Math.cos(t.yaw)-l*Math.sin(t.yaw)-f*p,0,t.z-c*Math.sin(t.yaw)-l*Math.cos(t.yaw)-h*p),sl.copy(gt),rl.set(gt.x+f,0,gt.z+h),e.raise=e.y-H(gt.x,gt.z),!0}function q5(e,t){e.grip[0]=0;let a=((t/Qi-e.offset)%dn+dn)%dn;a>dn/3&&(a-=dn);const n=a+e.duration+Ii;if(a>=0){if(!e2(e,Bt,!0,a))return!1}else if(n<=Ii){if(!e2(e,e.route.p,!1,n))return!1}else U5(e,(a+e.duration)*Qi);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(rl.x-sl.x,rl.z-sl.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=gt.x,e.az=gt.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function j5(e){if(!e.riding)return;const t=e.px<140?0:1,o=ws[t],a=r1[t],n=a.occupants.value;if(n>=5)return;a.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),d=a.riders.value;d[4*n]=i*s-r*l,d[4*n+1]=e.y-c1(o),d[4*n+2]=i*l+r*s,d[4*n+3]=e.size,a.coats.value.set(e.coat,n*3)}function W5(e){for(const t of r1)t.occupants.value=0;zu.value=e/Qi%1}const Os=.441,oi=.411,sn=.53,ll=1.27,V5=Math.PI*2,Pu=e=>Math.max(0,Math.min(1,e));function oa(e){const t=Pu(e);return t*t*(3-2*t)}function B5(e){const t=e.phase%1,o=e.walk,n=-.008-.046*(.5+.5*Math.cos(V5*2*(t-.022)))*o;e.lift=n;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,d;if(r<=sn)s=(sn*.5-r)*ll,d=-.175*(1-oa(r/.115))+.43*oa((r-.395)/.135),l=0;else{const g=(r-sn)/(1-sn);s=ll*(oa(g)-g*(1-sn)-sn/2),d=.43+.29*Math.sin(Math.PI*g)-.605*oa(g/.86),l=.075*Math.sin(Math.PI*g)**2}s*=o,d*=o;const c=d>0?.2:-.099,u=.078*Math.cos(d)+.018+c*Math.sin(d)+l*o,f=.948+n-u,h=s*s+f*f,p=Math.acos(Math.max(-1,Math.min(1,(h-Os*Os-oi*oi)/(2*Os*oi)))),m=-Math.atan2(s,f)-Math.atan2(oi*Math.sin(p),Os+oi*Math.cos(p)),v=i*3;e.angles[v]=m,e.angles[v+1]=p,e.angles[v+2]=d-p-m}}function N5(e,t){const o=(e.start+t*e.speed)%(e.length*2),a=o<e.length?1:-1,n=Math.min(o,e.length*2-o),i=Math.min(n,e.length-n),r=n+(n<e.length*.5?-1:1)*i*(1-Pu(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(a<0?Math.PI:0)+a*(r>e.length*.5?1:-1)*(1-oa(i/.83))*Math.PI*.5,e.walk=oa(i/.68),e.vx=a*e.dx*e.speed,e.vz=a*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(ll*e.size)%1),e.avoidX=e.avoidZ=0}const Gs=new Array(256*256).fill(null),gc=[],t2=(e,t)=>e&255|(t&255)<<8;function $5(e,t,o,a){const n=e.vx-t.vx,i=e.vz-t.vz,r=-(o*n+a*i)/(n*n+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*n,d=a+s*i,c=l*l+d*d;if(c>.96*.96)return;const u=Math.sqrt(c),f=Math.sqrt(n*n+i*i),h=f>.08?1/f:0,p=l*i-d*n<-.015?-1:1,m=h?i*h*p:e.dz,v=h?-n*h*p:-e.dx,g=.52*(.96-u)*(1-oa((r-.4)/.76))*(r<0?1-oa(-r/.64):1);e.locked&&t.locked||(e.avoidX+=m*g,e.avoidZ+=v*g,t.avoidX-=m*g,t.avoidZ-=v*g)}function O5(e,t){const o=e.px-t.px,a=e.pz-t.pz,n=.337*(e.size+t.size),i=o*o+a*a;if(i>=n*n||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(n-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,d=(r>1e-4?a/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=d),t.locked||(t.px-=l,t.pz-=d)}const Hs=[],xc=[];function Cu(e){e.seated?S5(e):B5(e)}function G5(e,t=!0){gc.length=0,Hs.length=xc.length=0;for(const o of e){const a=Math.floor(o.ax/4),n=Math.floor(o.az/4),i=t2(a,n);for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++)for(let l=Gs[t2(a+s,n+r)];l;l=l.next){const d=o.ax-l.ax,c=o.az-l.az;Math.abs(d)>3.8||Math.abs(c)>3.8||Math.abs(o.raise-l.raise)>.38||($5(o,l,d,c),Math.abs(d)<2.5&&Math.abs(c)<2.5&&(Hs.push(o),xc.push(l)))}o.next=Gs[i],o.next||gc.push(i),Gs[i]=o}for(const o of gc)Gs[o]=null;for(const o of e){const a=o.dt?1-Math.exp(-o.dt*6.4):1,n=o.avoidX*o.avoidX+o.avoidZ*o.avoidZ,i=n>.75*.75?.75/Math.sqrt(n):1;o.lastX=o.px,o.lastZ=o.pz,o.locked||(o.px=o.ax+(o.px-(o.lastAx??o.ax))*(1-a)+o.avoidX*a*i,o.pz=o.az+(o.pz-(o.lastAz??o.az))*(1-a)+o.avoidZ*a*i),o.lastAx=o.ax,o.lastAz=o.az}for(let o=0;o<4;o++)for(let a=0;a<Hs.length;a++)O5(Hs[a],xc[a]);for(const o of e){if(o.next=null,o.shelters&&P5(o),o.dt&&!o.locked){const a=o.px-o.lastX,n=o.pz-o.lastZ,i=Math.sqrt(a*a+n*n);o.route||(o.phase=(o.phase+Math.min(i,2*o.dt)/(ll*o.size))%1);const r=Math.atan2(a,n)-o.dir,s=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(r),Math.cos(r))));o.lean+=(s*o.walk-o.lean)*(1-Math.exp(-o.dt*7))}else o.lean=0;t&&Cu(o)}}const Tn=460,Pn=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],_u={value:new zt},Tu=`
uniform vec4 crowdExtent;
float pedestrianCoverage(vec2 pos){
return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
}`,Lu={crowdExtent:_u,daylight:U,...Ka,...ra,...de},H5=new B({uniforms:{...Lu,...An},vertexShader:`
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

vec3 aimDown(vec3 v,vec3 axis){
vec3 k=vec3(-axis.z,0.,axis.x);
return v+cross(k,v)+cross(k,cross(k,v))/max(.001,1.-axis.y);
}
void main(){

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
   ${_5}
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
   ${Z3}
if(kind==9.)pigment=skin;
if(device){
if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
}
   ${K3}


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
wPos=(instanceMatrix*vec4(p,1.)).xyz;
wPos.y+=dot(grade,wPos.xz-instanceMatrix[3].xz)*(1.-smoothstep(.15,.83,p.y));
N=mat3(instanceMatrix)*n;
gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);
}`,fragmentShader:`
varying vec3 pigment,wPos,N;
 ${i0}
 ${Y3}
varying vec3 cloth;
flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
uniform bool daylight;
 ${ye}
 ${xs}
${du}
 ${we}
 ${Tu}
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
}`}),X5=new B({uniforms:Lu,transparent:!0,depthWrite:!1,side:$e,vertexShader:`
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
 ${ye}
 ${Tu}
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
}`}),f1=64;let eo,Rt,Gt,it,d1,u1,o2=!1;function Y5(e){if(Rt||!eo)return;const t=new Me;for(const o of["position","normal","joint"])t.setAttribute(o,eo.geometry.attributes[o]);t.setIndex(new fe(e,1)),Rt=r0(t,f1),u1.push(Rt),d1.add(Rt)}function Z5(){o2||typeof document>"u"||(o2=!0,fetch(new URL("/hsl-3d/assets/walker-mid-CwY6FHjW.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>{const t=new Uint16Array(e);t.length&&t.length%3===0&&t.every(o=>o<eo.geometry.attributes.position.count)&&Y5(t)}).catch(()=>{}))}function r0(e,t){const o=new ze(e,H5,t);o.setColorAt(0,new De),o.instanceMatrix.setUsage(kt),o.frustumCulled=o.visible=!1,o.count=0;for(const a of["gait","grade","legs","shoes","grip"]){const n=a==="grade"?2:4;e.setAttribute(a,new bt(new Float32Array(t*n),n).setUsage(kt))}return o}function l0(e,t){eo=r0(e,f1),Gt=r0(t,Tn),it=new ze(new Ot(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),X5,Tn);for(const[o,a]of[["legs",4],["pavement",3]])it.geometry.setAttribute(o,new bt(new Float32Array(Tn*a),a).setUsage(kt));it.instanceMatrix.setUsage(kt),it.visible=it.frustumCulled=!1,it.count=0,u1=[Gt,eo,it],d1.add(Gt,eo,it)}const yc=new D,Xs=new ce,K5=new De,cl=new Map;function Q5(e,t=!1){return d1=e,t||l0(Zr(!0),Zr()),(o,a)=>(Gt||l0(o,a),[it,Gt])}function Iu(e,t,o){if(!t){cl.delete(e);return}cl.set(e,o??Fu(e,t))}function Fu(e,t){let o=997+(e.x+26)*263+(e.y+23)*151;const a=()=>(o=o*16807%2147483647)/2147483647,n=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+Sf.length*6);l.set(t),l.set(Sf.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[d,c,u,f,h,p]=t.subarray(l,l+6),m=Math.hypot(u-d,f-c),v=Math.atan2(u-d,f-c),g=Math.floor(m*h/24+a());for(let x=0;x<g;x++)n.push(nl({attendance:el(i+n.length),market:l>=r,x:d+e.x*1216,z:c+e.y*1216,dx:(u-d)/m,dz:(f-c)/m,yaw:v,length:m,raise:p,start:a()*2*m,speed:.88+a()*.72,offset:(a()-.5)*(l>=r?.65:h>2?2.54:.85),size:.856+a()*.198,skin:Math.sqrt(a()),hair:a(),coat:Pn[Math.floor(a()*Pn.length)]}))}if(s){for(const l of n)l.market||(l.crosses=w4(l));for(const l of Zi)a()<.18||n.push(nl({attendance:el(i+n.length),market:!0,seller:!0,locked:!0,dx:0,dz:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:a(),size:.88+a()*.17,skin:Math.sqrt(a()),hair:a(),coat:Pn[Math.floor(a()*Pn.length)]}))}return n}function J5(e,t){return e.distance<t.distance?-1:e.distance>t.distance?1:0}const nt=[],Ir=[];let Fi=0,Di=0,Ri=0;function ev(){Gt&&(eo.count=Fi,Gt.count=Ri,Rt&&(Rt.count=Di,Rt.visible=Di>0),it.count=Fi+Di+Ri,Gt.visible=Ri>0,eo.visible=Fi>0,it.visible=it.count>0)}const Ln=new Oe(new D,4);function tv(e,t,o,a,n,i,r){for(const s of e){if(s.attendance>=r||Math.abs(s.x-t)>a+s.length||Math.abs(s.z-o)>a+s.length||(U.value?s.crosses:s.market))continue;s.seller?(s.dir=s.yaw+.38*Math.sin(n*.93+s.phase*42),s.avoidX=s.avoidZ=0):(N5(s,n),s.market||A5(s));const l=s.ax-t,d=s.az-o;if(l*l+d*d>a*a){s.time=void 0;continue}s.distance=(s.ax-i.x)**2+(s.az-i.z)**2,nt.push(s)}}function ov(e,t,o,a,n,i,r,s){if(Fi=Di=Ri=0,Ir.length=0,nt.length=0,!Gt){if(o>=540||!cl.size)return nt;l0(Zr(!0),Zr())}if(o<540&&(i??(i=eu()),W5(a)),o<540){const l=Math.min(455,Math.max(245,o*1.65+60));_u.value.set(e,t,l,1-Ye.smoothstep(o,420,540));for(const[d,c]of cl)if(!(Math.hypot((d.x+.5)*1216-e,(d.y+.5)*1216-t)>l+870)){if(d.concourse&&Math.abs(e-140)<l+65&&Math.abs(t-399)<l+14){d.riders??(d.riders=E5(Pn));for(const u of d.riders)u.attendance>=i||q5(u,a)&&((u.ax-e)**2+(u.az-t)**2>l*l||(u.distance=(u.ax-n.x)**2+(u.az-n.z)**2,nt.push(u)))}tv(c,e,t,l,a,n,i)}if(k5(nt,Pn,n,e,t,l,i),o<175&&nt.some(d=>d.distance<72**2)&&(Mu(),Z5()),nt.sort(J5),nt.length>Tn){for(let d=Tn;d<nt.length;d++)nt[d].time=void 0;nt.length=Tn}G5(nt,!1)}return av(a,n,r,s),nt}const Ys=new Float64Array(3);function a2(e,t,o,a){for(let n=0;n<4;n++){const{normal:i,constant:r}=e[n],s=a+(i.y>0?121:0);if(i.x*t+i.y*s+i.z*o+r<-4.001)return!0}return!1}function av(e,t,o,a){let n=0,i=0,r=0,s=0;for(let l=0;l<nt.length+Ir.length;l++){const d=l<nt.length,c=d?nt[l]:Ir[l-nt.length];c.market&&!c.seller&&su(c.px,c.pz)&&(c.px=c.ax,c.pz=c.az);const u=c.px,f=c.pz;d&&c.riding&&j5(c);const h=c.ground??1;if(d&&h===1&&(o!=null&&o.planes)&&a2(o.planes,u,f,c.raise)&&(!a||a.planes&&a2(a.planes,u,f,c.raise)))continue;h&&M5(u,f,Ys);const p=h===1?Ys[0]+c.raise:c.y;if(d&&o&&(Ln.center.set(u,p+1,f),!o.intersectsSphere(Ln))){a!=null&&a.intersectsSphere(Ln)&&Ir.push(c);continue}Cu(c),yc.set(u,p+.002,f);const m=c.dir+c.lean,v=Math.cos(m)*c.size,g=Math.sin(m)*c.size,x=Xs.elements;x[0]=x[10]=v,x[2]=-g,x[8]=g,x[5]=c.size,Xs.setPosition(yc),it.setMatrixAt(n,Xs);const y=t.distanceTo(yc),w=i+r<f1&&Et(y,52,c.detailed,7);c.detailed=w,c.fine=w&&Et(y,25,c.fine,5);const b=w&&Rt&&!c.fine,M=b?Rt:w?eo:Gt,k=b?r++:w?i++:s++;M.setMatrixAt(k,Xs),M.setColorAt(k,K5.setRGB(c.coat[0],c.coat[1],c.coat[2])),M.geometry.attributes.gait.setXYZW(k,c.phase*Math.PI*2,c.walk,c.skin,c.hair);const A=c.grip;M.geometry.attributes.grip.setXYZW(k,(A==null?void 0:A[0])??0,(A==null?void 0:A[1])??0,(A==null?void 0:A[2])??0,(A==null?void 0:A[3])??0);const z=c.angles;it.geometry.attributes.legs.setXYZW(n,z[0],z[1],z[3],z[4]);const S=h?Ys[1]:0,P=h?Ys[2]:0;it.geometry.attributes.pavement.setXYZ(n,S*h,P*h,c.lift),M.geometry.attributes.grade.setXY(k,S*h,P*h),M.geometry.attributes.legs.setXYZW(k,z[0],z[1],z[3],z[4]),M.geometry.attributes.shoes.setXYZW(k,z[2],z[5],c.lift,e*.76),d&&(Fi=i,Di=r,Ri=s),n++}Gt.count=s,eo.count=i,Rt&&(Rt.count=r),it.count=n;for(const l of u1)if(l.visible=l.count>0,!!l.visible)for(const d of[l.instanceMatrix,l.instanceColor,l.geometry.attributes.gait,l.geometry.attributes.grade,l.geometry.attributes.legs,l.geometry.attributes.shoes,l.geometry.attributes.grip,l.geometry.attributes.pavement])d&&(d.clearUpdateRanges(),d.addUpdateRange(0,l.count*d.itemSize),d.needsUpdate=!0);a&&(Zs(eo,a),Rt&&Zs(Rt,a),Zs(Gt,a),Zs(it,a))}function Zs(e,t){const o=e.instanceMatrix.array;for(;e.count&&(Ln.center.fromArray(o,(e.count-1)*16+12),Ln.center.y+=1,!t.intersectsSphere(Ln));)e.count--;e.visible=e.count>0}function nv(e,[,,,t,o,a,n]){return e.fillStyle="#faf9ed",e.fillRect(0,0,128,64),e.fillStyle=t&1?"#007d59":"#007ac4",e.fillRect(0,0,128,21),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(o,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(n,5,56,117),e.fillStyle="#000",e.fillRect(0,64,128,64),e.fillStyle="#fff",e.font="bold 17px monospace",e.fillText(a,6,89,116),e.font="bold 22px monospace",e.fillText(n,6,115,116),e.getImageData(0,0,128,128).data}function iv(e,t,o,a){e.fill(o[0],t,t+2688),e.fill(o[1],t+2688,t+8192),e.fill(o[2],t+8192,t+16384);for(let n=3;n<o.length;n++){const i=o[n];e[t+(i&16383)]=a[i>>>14]}}const Du=5120,Ks=1600,Qs=e=>Math.floor((e-200)/Du+.5),Js=e=>Math.floor((e-450)/Du+.5),n2=(e,t)=>"/stops/"+e+"_"+t+".pack";function sv(e){let t=0,o=0,a=0;return e.map(n=>{a+=n[0],t+=n[1],o+=n[2];const i=[t/100,o/100,n[3]/1e4,...n.slice(4,8)];return n.length===10&&i.push((t+n[8])/100,(o+n[9])/100),i.rank=a,i})}function rv(e,t){const o=new Map;let a,n,i,r,s=1/0;function l(d){o.has(d)||(o.set(d,[]),e(d).then(c=>{if(!c.length)return;const u=sv(c);o.set(d,u),t(u.length)}).catch(c=>{console.warn("Stop detail unavailable",d,c),o.delete(d),s=Math.min(s,performance.now()+15e3)}))}return{prepare(d,c){const u=Qs(d-Ks),f=Qs(d+Ks),h=Js(c-Ks),p=Js(c+Ks);if(!(u===a&&f===n&&h===i&&p===r&&(s===1/0||performance.now()<s))){a=u,n=f,i=h,r=p,s=1/0;for(let m=u;m<=f;m++)for(let v=h;v<=p;v++)l(n2(m,v))}},nearby(d,c,u=540){const f=[];for(let h=Qs(d-u);h<=Qs(d+u);h++)for(let p=Js(c-u);p<=Js(c+u);p++){const m=o.get(n2(h,p));m&&f.push(...m)}return f}}}const un={guideSheet:{value:null},guideSlots:{value:new zt(-1,-1,-1,-1)}};let rn,i2=!1,wc,ai="",er=null,s2=1/0,r2=1/0;function lv(e,t,[,,,o,a,n,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function d(m,v,g,x,y){e.fillStyle=y,e.fillRect(m,v,g,x)}function c(m,v,g,x,y,w,b=!1){e.font=(b?"bold ":"")+x+"px Arial",e.fillStyle=y,e.fillText(m,v,g,w)}d(0,0,512,512,"#f7f8f4"),d(0,0,344,60,s),c("HSL",13,41,33,"white",124,!0),c(a,220,40,28,"white",109,!0),c(n,16,104,33,l,307,!0),d(15,119,311,2,s),c("Linjat / Linjer",16,145,17,l,300,!0);const u=r!=null&&r.length?r:i.split(" ").map(m=>[m,""]);let f=171;for(const[m,v]of u)c(m,16,f,21,s,62,!0),c(v,86,f,17,l,238,!0),f+=25;const[h,,...p]=u[0];if(p.length&&f<379){d(15,f,311,2,"#b7c8ce"),c(h+"   Seuraavat pysäkit / Följande hållplatser",16,f+25,15,l,309,!0),f+=51;const m=Math.min(p.length,Math.floor((478-f)/26)+1);d(24,f-6,4,(m-1)*26,s);for(const v of p.slice(0,m))e.beginPath(),e.arc(26,f-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),c(v,43,f,17,l,273),f+=26}d(0,483,344,29,"#dde8ef"),c("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),d(0,0,508,82,"#fafbf9"),d(0,0,123,82,s),c(a,9,38,33,"white",105,!0),c("HSL   HRT",11,66,19,"white",99,!0),c(n,138,39,35,l,353,!0),c(i,140,71,26,s,352,!0),e.restore()}function l2(e,t,o,a,n=e){if(a>83||!e.length){ai&&(ai=er=null,un.guideSlots.value.set(-1,-1,-1,-1));return}if(i2||(i2=!0,be("/stop-boards.json").then(s=>s.json()).then(s=>{rn=s,er=null}).catch(()=>console.warn("Using local stop labels"))),er===e&&Math.hypot(s2-t,r2-o)<10)return;er=e,s2=t,r2=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!rn+":"+i.map(s=>n.indexOf(e[s])+":"+e[s][4]).join();ai!==r&&(ai=r,un.guideSlots.value.set(-1,-1,-1,-1),i.length&&Ze().then(()=>{var s;if(r===ai){if(!wc){const l=document.createElement("canvas");l.width=l.height=1024,wc=l.getContext("2d",{alpha:!1});const d=new ao(l);d.anisotropy=4,un.guideSheet.value=d}for(const[l,d]of i.entries()){const c=e[d],u=(s=rn==null?void 0:rn.boards[c[4]])==null?void 0:s.map(f=>f.map(h=>rn.words[h]));lv(wc,l,c,u),un.guideSlots.value.setComponent(l,n.indexOf(c))}un.guideSheet.value.needsUpdate=!0}}))}const c0=new Xt(new Uint8Array([128,128,128,255]),1,1);c0.needsUpdate=!0;const h1={slabMap:{value:c0},asphaltMap:{value:c0}};let c2=!1;function cv(e){if(c2||e>540)return;c2=!0;const t=Ae();for(const[o,a]of Object.entries(h1)){const n="/paving/"+o.replace("Map",t?"-512":"")+".webp";ha(n,!0,i=>{i.wrapS=i.wrapT=go,a.value=i},t?2:8)}}const p1=`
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
`,fv=`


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
`,f0=new Uint8Array(256*256);let bc=574;for(let e=0;e<f0.length;e++)bc=bc*16807%2147483647,f0[e]=bc>>>23;const $a=new Xt(f0,256,256,Gn);$a.wrapS=$a.wrapT=go;$a.minFilter=Xa;$a.magFilter=rt;$a.generateMipmaps=!0;$a.needsUpdate=!0;const qn=new B({uniforms:{daylight:U,landmarkFinishes:{value:null},...de,aerial:Z0(),grain:{value:$a},hands:{value:new zt}},vertexShader:`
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
    ${we}
${ye}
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
}`}),dv=qn.uniforms.hands,Ru=qn.uniforms.grain;let Mc=-1;function m1(){const e=Date.now();if(Mc===Math.floor(e/6e4))return;Mc=Math.floor(e/6e4);const{h:t}=H0(e),o=Mc%60,a=(t+o/60)*Math.PI/6,n=o*Math.PI/30;qn.uniforms.hands.value.set(Math.sin(a),Math.cos(a),Math.sin(n),Math.cos(n))}const Eu=[],v1=[];let Uu=[];function uv(e,t){v1.forEach((o,a)=>{e[a]>25&&!o.visible&&t(new ue(o.geometry,o.material))})}function qu(e=[],t=Z0()){Uu=e,qn.uniforms.aerial=t,Eu.forEach((o,a)=>o.visible=!(e[a]>25)),v1.forEach((o,a)=>o.visible=e[a]>25)}async function hv(e,t){const o=new Float64Array((Ne+1)**2);let a=0;for(let s=0;s<=Ne;s++)for(let l=0;l<=Ne;l++)o[a++]=H(l*Ra,s*Ra);const n=await(t==null?void 0:t(o))??(await yo(async()=>{const{landmarkMeshes:s}=await import("./landmark-meshes-Bm8peZPl.js");return{landmarkMeshes:s}},__vite__mapDeps([8,1,3]))).landmarkMeshes(o);await Ze(32);const i=n[0].palette,r=new Xt(i,i.length/4,1,$0,N3);r.needsUpdate=!0,qn.uniforms.landmarkFinishes.value=r;for(const s of n){const l=new Me;for(const[u,{array:f,itemSize:h}]of Object.entries(s.attributes))l.setAttribute(u,new fe(f,h));l.setIndex(new fe(s.index,1)),l.boundingSphere=new Oe(new D(...s.center),s.radius);const d=new ue(l,qn);d.rotation.y=s.yaw,d.position.set(s.x,s.y,s.z),d.layers.enable(1),s.clock&&(d.onBeforeRender=m1);const c=s.detail?v1:Eu;d.visible=s.detail===Uu[c.length]>25,c.push(d),e.add(d)}performance.mark("hsl-landmarks")}function pv(e){let t=0,o=1,a=0;for(const[s,l]of e)for(const[d,c]of e){const u=Math.hypot(d-s,c-l);u>t&&(t=u,o=(d-s)/u,a=(c-l)/u)}const n=e.map(([s,l])=>[s*o+l*a,l*o-s*a]),i=[...new Set(n.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],d=i[s],c=(l+d)/2;if(d-l<1e-7)continue;const u=[];n.forEach(([h,p],m)=>{const[v,g]=n[(m+1)%n.length];h<c!=v<c&&u.push(x=>p+(g-p)*(x-h)/(v-h))}),u.sort((h,p)=>h(c)-p(c));const f=Math.ceil((d-l)/2.5);for(let h=0;h<u.length;h+=2){let p=function(v){const g=u[h](v),x=u[h+1](v);return[g,x].map(y=>[v*o-y*a,v*a+y*o,v-i[0],y-g,x-y])},m=p(l);for(let v=1;v<=f;v++){const g=p(l+(d-l)*v/f);r.push([...m,...g]),m=g}}}return r}function mv(e,t,o){let a=!1;for(let n=0;n<e.length;n++){const[i,r]=e[n],[s,l]=e[(n+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(a=!a)}return a}function vv(e,t,o){const a=pv(e);let n=0,i;for(const m of a)n+=i===m[0]?1:2,i=m[2];const r=new Float32Array(n*18),s=new Float32Array(n*24),l=n*6>65535?Uint32Array:Uint16Array,d=new l(a.length*18);let c=0,u=0;function f([m,v,g,x,y]){const w=t(m,v)+o;for(let b=0;b<3;b++){const M=c++;r[3*M]=m,r[3*M+1]=w-(b===1?.46:0),r[3*M+2]=v,s[4*M]=g,s[4*M+1]=x,s[4*M+2]=y,s[4*M+3]=b}}function h(m,v,g,x,y,w){d[u++]=m,d[u++]=v,d[u++]=g,d[u++]=x,d[u++]=y,d[u++]=w}function p(m,v){h(m+2,v+2,v+1,m+2,v+1,m+1)}i=void 0;for(const[m,v,g,x]of a){m!==i&&(f(m),f(v));const y=c-6;f(g),f(x),h(y,y+3,y+6,y+6,y+3,y+9),p(y,y+6),p(y+3,y+9),i=g}return{position:r,profile:s,index:d}}const g1=[],ju=.18;function fl(e,t){return g1.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&mv(o,e,t))?ju-.074:0}const gv=new B({uniforms:{daylight:U,...de,...ra,...h1,grain:Ru},side:$e,vertexShader:`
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
    ${we}
    ${ye}
uniform sampler2D grain;
    ${p1}
    ${s1}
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
}`});async function xv(e,t){const o=[];let a=0;for(const n of t){performance.now()>=a&&(await new Promise(c=>setTimeout(c,0)),a=performance.now()+3);const{position:i,profile:r,index:s}=vv(n,H,ju),l=new Me;l.setAttribute("position",new fe(i,3)),l.setAttribute("profile",new fe(r,4)),l.setIndex(new fe(s,1));const d=new ue(l,gv);d.visible=!1,o.push({mesh:d,p:n})}for(const n of o)g1.push(n),e.add(n.mesh)}function yv(e,t,o){for(const{mesh:a,p:n}of g1)a.visible=Et(o,650,a.visible,65)&&(n[0][0]-e)**2+(n[0][1]-t)**2<(a.visible?930:850)**2}const Qt=64,dl={value:null},Wu={value:!1};let f2=!1,Fr;function wv(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Oo=[];const Go=new Array(Qt);let To,x1=0,Ji=[],Ei=1/0,d2=1/0,vt,Oa,Vu,Bu,Nu,$u,d0,Ou,Gu;const u2=new Map,h2=new ce;function ni(e,t,o=!1){const a=new bt(new Float32Array(t*2),2);e.setAttribute("kind",a);const n=new B({uniforms:{daylight:U,...Za,...un,...de,labels:{value:Oa},board:dl,printed:Wu},transparent:o,depthWrite:!o,side:$e,forceSinglePass:!0,vertexShader:`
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
    ${we}
    ${ye}
    ${vs}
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
}`}),i=new ze(e,n,t);return i.setColorAt(0,new De),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,vt.add(i),i}function bv(e){const t=new $3(new Uint8Array(Qt*128*128*4),128,128,Qt);return t.generateMipmaps=!0,t.minFilter=Xa,t.magFilter=rt,t.anisotropy=4,e==null||e.addEventListener("webglcontextrestored",()=>{for(let o=0;o<Qt;o++)t.addLayerUpdate(o);t.needsUpdate=!0}),t}function Mv(e){var o;vt=new Ht,e.add(vt);const t=document.createElement("canvas");if(t.width=t.height=128,Bu=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),Oa=bv((o=document.getElementById)==null?void 0:o.call(document,"city")),Vu=new Uint32Array(Oa.image.data.buffer),Nu=ni(new to,Qt*90),$u=ni(new Fn(.5,.5,1,10),Qt*8),d0=ni(new Ot,Qt*3,!0),Ou=ni(new Ot,Qt*6),Gu=ni(new Ot().rotateX(-Math.PI/2),Qt*2,!0),Promise.all([be("/islands.json").then(a=>a.json()),o1()]).then(async([a])=>{await xv(e,a),Ei=1/0}).catch(a=>console.warn("Platform detail unavailable",a)),Ut){To=rv(async a=>{if(!Ut[a])return[];const n=await be(a);if(!n.ok)throw Error(n.status);return n.json()},a=>{x1+=a,Ei=1/0});return}be("/stops.json").then(a=>a.json()).then(a=>{Ji=a,Ei=1/0}).catch(a=>console.warn("Stop detail unavailable",a))}const ko=new Map;let ii=!1,p2=!1,m2=!1,v2=1/0,g2=1/0,x2=-1;function zv(e,t,o,a){const n=To?x1:Ji.length;if(!n||ii||p2||o>1600||!globalThis.OffscreenCanvas||!globalThis.Worker||!globalThis.requestIdleCallback||x2===n&&(e-v2)**2+(t-g2)**2<700**2)return;const i=Ae();m2||(m2=a||o<540),!(i&&!m2||Ct())&&(ii=!0,requestIdleCallback(()=>{if(ii=!1,document.hidden||Ct())return;v2=e,g2=t,x2=n;const r=!i&&e*e+t*t<900**2,s=r?2700:1400,l=r?0:e,d=r?0:t,c=x=>(x[0]-l)**2+(x[1]-d)**2,u=To?To.nearby(l,d,s):Ji,f=i?128:448,h=u.filter(x=>c(x)<=s**2).sort((x,y)=>c(x)-c(y)).slice(0,f),p=h.filter(x=>!ko.has(x[4]));if(!p.length)return;let m;function v(){m==null||m.terminate(),ii=!1}function g(){p2=!0,v()}try{ii=!0,m=new Worker(new URL("/hsl-3d/assets/stop-label.worker-BLcjsQPW.js",import.meta.url),{type:"module"}),m.onmessage=({data:x})=>{for(const y of h){const w=y[4],b=ko.get(w);b&&(ko.delete(w),ko.set(w,b))}for(const[y,w]of x.layers)ko.size>=f&&ko.delete(ko.keys().next().value),ko.set(y,{layer:w,palette:x.palette});v()},m.onerror=m.onmessageerror=g,m.postMessage(p)}catch{g()}}))}function kv(e,t){const o=ko.get(t[4]),a=e*128*128;o?iv(Vu,a,o.layer,o.palette):Oa.image.data.set(nv(Bu,t),a*4),Oa.addLayerUpdate(e)}function Sv(e,t){const[o,a,n,i,,,,r,s]=e,l=Math.cos(n),d=Math.sin(n);let c=o,u=a,f=H(o,a)+fl(o,a);const h=2118217,p=6719361,m=15132119,v=1582890;function g(b,M,k,A,z,S,P,_,C=0,T=0){const R=b.count++,N=T?Math.cos(T-n):l,oe=T?Math.sin(T-n):-d;h2.set(N*z,0,oe*P,c+M*l-A*d,0,S,0,f+k,-oe*z,0,N*P,u+M*d+A*l,0,0,0,1),b.setMatrixAt(R,h2);let G=u2.get(_);G||(G=new De(_).convertLinearToSRGB(),u2.set(_,G)),b.setColorAt(R,G),b.geometry.attributes.kind.setXY(R,C,C===4&&T!==0?-1:t)}const x=(...b)=>g(Nu,...b),y=(b,M,k,A,z,S)=>g($u,b,M,k,A*2,z,A*2,S),w=(b,M,k,A,z,S,P=Math.PI)=>g(Ou,b,M,k,A,z,1,m,S,P);y(0,1.52,0,.052,3.54,9674657),y(0,.29,0,.076,.75,5857378),y(0,3.31,0,.071,.084,h),x(0,2.95,0,.092,.535,.72,h),x(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(x(0,1.56,0,.28,.515,.14,h),x(0,1.56,-.075,.248,.476,.017,m),i&16&&(y(.25,.68,.18,.174,.61,h),y(.25,1,.18,.187,.055,p),y(.25,1.027,.18,.141,.009,v),y(.25,.498,.18,.176,.039,p)),!!(i&2)){c=r,u=s,f=H(r,s)+fl(r,s),x(0,-.106,0,4.14,.36,1.36,9012606,9),x(0,2.528,0,4.18,.111,1.42,h),x(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])x(0,2.567,b,4.21,.021,.058,p);x(0,2.619,0,3.96,.053,1.21,p),x(0,2.515,-.722,4.19,.046,.026,p);for(const b of[-1.935,-.645,.645,1.935])x(b,1.276,.586,.068,2.404,.076,h),x(b,.183,.586,.093,.142,.093,p),x(b,2.421,0,.069,.083,1.35,h);for(const b of[-1,1]){const M=b*1.94;x(M,1.3,-.596,.061,2.41,.063,h);for(const k of[-.529,.519])for(const A of[.309,.937,2.239])x(M,A,k,.041,.092,.081,9674657),x(M,A,k,.052,.026,.026,4477522);g(d0,M,1.324,0,1.121,2.14,1,m,4,Math.PI/2)}g(d0,0,1.324,.586,3.81,2.14,1,m,4),x(0,.248,.585,3.9,.05,.058,h);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])x(b,.937,.586,.084,.093,.043,11119528);if(x(0,2.441,-.28,3.34,.033,.104,16772035,1),x(0,2.37,-.742,1.76,.309,.065,h),w(0,2.368,-.779,1.69,.27,8),wv(r,s)&&(!f2&&typeof Image<"u"&&(f2=!0,ha("/stop-map.webp",!0,b=>{vt.visible||Fr==null||Fr.initTexture(b),dl.value=b,Wu.value=!0})),w(-1.28,1.422,.573,.718,1.077,6,0)),x(-1.28,1.422,.51,.787,1.14,.116,h),x(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(x(1.11,2.129,-.581,1.44,.392,.11,v),w(1.11,2.129,-.644,1.339,.348,3),x(1.11,2.365,-.581,.094,.291,.094,h)),i&4){for(const b of[-.372,1.27])x(b,.306,.23,.087,.45,.315,h),x(b,.679,.45,.069,.573,.052,h);for(let b=0;b<4;b++)x(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)x(.46,.744+b*.085,.42,2.36,.068,.054,2516309);x(.46,.64,.233,.038,.22,.33,h)}g(Gu,0,.079,0,4.13,1,1.33,v,5)}}function Av(e,t,o,a,n,i){return!(x1||Ji.length)||!vt||vt.visible?!1:(Fr=e,Hu(a,n,i,!0),dl.value&&e.initTexture(dl.value),e.initTexture(Oa),fu(e,t,o,vt),!0)}function Hu(e,t,o,a=!1){if(!vt)return;To==null||To.prepare(e,t),zv(e,t,o,a),yv(e,t,o);const n=Et(o,540,vt.visible,55);if(vt.visible!==n&&da(),vt.visible=n,!vt.visible&&!a)return;const i=Math.hypot(Ei-e,d2-t);if(!a&&Ul()&&i<245)return;if(i<68){l2(Oo,e,t,o,Go);return}Ei=e,d2=t,Oo=(To?To.nearby(e,t):Ji).filter(([c,u])=>(c-e)**2+(u-t)**2<540**2).sort((c,u)=>(c[0]-e)**2+(c[1]-t)**2-(u[0]-e)**2-(u[1]-t)**2||(c.rank??0)-(u.rank??0)).slice(0,Qt);const r=new Set(Oo),s=Oo.filter(c=>!Go.includes(c));let l=!1;for(let c=0;c<Qt;c++)r.has(Go[c])||(Go[c]=s.pop(),Go[c]&&(kv(c,Go[c]),l=!0));l2(Oo,e,t,o,Go);const d=[];for(const[,,c,u,,,,f,h]of Oo){if(!(u&2))continue;const p=Math.cos(c),m=Math.sin(c),v=H(f,h)+fl(f,h);for(const g of[-1,1]){d.push(sa(f-.586*m,h+.586*p,-m*g,p*g,3.81,v+.254,v+2.394,.83));for(const x of[-1,1])d.push(sa(f+1.94*p*x,h+1.94*m*x,p*g,m*g,1.121,v+.254,v+2.394,.76))}}Bi(vt,d),z5(Oo,(c,u)=>H(c,u)+fl(c,u));for(const c of vt.children)c.count=0;for(const c of Oo)Sv(c,Go.indexOf(c));da(),l&&(Oa.needsUpdate=!0);for(const c of vt.children)c.visible=c.count>0,c.count&&(ft(c.instanceMatrix,c.count),ft(c.instanceColor,c.count),ft(c.geometry.attributes.kind,c.count))}const Dr=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],Pv=Dr.length*5;function Cv(e){const t=e%Pv/5,o=Math.floor(t),a=t-o,n=d=>Dr[(o+d+Dr.length)%Dr.length],i=n(-1),r=n(0),s=n(1),l=n(2);return r.map((d,c)=>d+.5*a*(s[c]-i[c]+a*(2*i[c]-5*d+4*s[c]-l[c]+a*(3*(d-s[c])+l[c]-i[c]))))}function y2(e,t,o,a,n,i,r){const s=2*Math.tan(r*Math.PI/360)/a,l=(e-o/2)*s,d=(t-a/2)*s,c=Math.max(.15,Math.sin(i)+d*Math.cos(i)),u=l*Math.sin(i)/c,f=d/c;return[u*Math.cos(n)+f*Math.sin(n),f*Math.cos(n)-u*Math.sin(n)]}function Xu(e){let t=-1/0,o;return(a,n=!1)=>{const i=a.timeStamp-t;if(t=a.timeStamp,a.ctrlKey)o="pinch";else if(a.altKey)o="orbit";else if(i>140||!o||o==="pinch"){const r=a.deltaMode!==0||!a.deltaX&&Math.abs(a.deltaY)>=100&&(a.deltaY%100===0||a.deltaY%120===0);o=e&&!r?"pan":"wheel"}return n&&(o==="pan"||o==="wheel"&&a.deltaMode===0&&a.deltaX)&&(o="look"),o}}function _v(e,t,o,a){const n=t.clientX-e.clientX,i=t.clientY-e.clientY,r=a.clientX-o.clientX,s=a.clientY-o.clientY,l=Math.hypot(n,i),d=Math.hypot(r,s);return Math.min(l,d)<2?null:{rotation:Math.atan2(n*s-i*r,n*r+i*s),scale:l/d,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+a.clientX)/2,endY:(o.clientY+a.clientY)/2}}function Bl(e,t,o){let a=-1/0;for(let n=-2;n<=2;n+=2)for(let i=-2;i<=2;i+=2){const r=o(e+n,t+i,!1);r&&(a=Math.max(a,r+5))}return a}function y1(e,t,o,a,n){let i=e.x,r=e.z;const s=t-i,l=o-r,d=Math.ceil(Math.max(Math.abs(s),Math.abs(l))/.75);if(!d||d>256)return null;const c=e.y+.001,u=(m,v)=>Bl(m,v,a)<=c&&(!n||n(m,v)<=c);if(!u(i,r))return null;const f=s/d,h=l/d;let p=!1;for(let m=0;m<d;m++){if(u(i+f,r+h)){i+=f,r+=h;continue}if(p=!0,f&&u(i+f,r))i+=f;else if(h&&u(i,r+h))r+=h;else break}return p?{x:i,z:r}:null}function Tv(e,t,o,a,n,i,r,s,l,d=()=>0){if(n>600)return{angle:a,range:n,lift:0};const c=Math.sin(o),u=Math.cos(o);let f=a;if(i)for(let w=4;w<n*Math.cos(a);w+=1.5){const b=e+c*w,M=t+u*w,k=d(b,M);k>0&&(f=Math.max(f,Math.min(Math.atan2(k+.12,w),Math.acos(w/n))));const A=r(b,M);A&&(f=Math.max(f,Math.min(Math.atan2(A+3,w),Math.acos(w/n))))}const h=Math.exp(-l*4);i&&(f=Math.max(f,(s.orbit??s.angle)*h+a*(1-h)));const p=n*Math.cos(f),m=e+c*p,v=t+u*p,g=Math.max(0,Bl(m,v,r),d(m,v)+1.4),x=n*Math.sin(f),y=Math.max(0,g-x,s.lift*h);return{orbit:f,angle:Math.atan2(x+y,p),range:Math.hypot(x+y,p),lift:y}}function Lv(e,t,o,a,n){const i=n?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const d=e+l,c=Math.sin(d),u=Math.cos(d);let h=(1-Math.cos(d-t))*4+Math.abs(l-.095)*.39;if(n){for(let p=4;p<=o+1.5;p+=1.5)if(n(c*p,u*p)){h+=90+(o-p);break}}for(let p=0;p<a.length;p+=3){const m=a[p],v=a[p+1],g=a[p+2],x=m*c+v*u;if(x<1||x>o+g)continue;const y=Math.abs(u*m-c*v),w=g<.15?Math.min(4,1.3+.44*(o-x)):1.07*g+.79,b=Math.max(0,w-y);h+=b**2*Math.min(1,x/12)}h<r&&(r=h,s=d)}return s}function w1(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function b1(e,t,o,a){if(!e)return 0;const n=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(a-90)/120));return Math.min(.82*a,e.height)*(1-n*n*(3-2*n))}function Iv(e,t,o,a,n){const i=t-e.x,r=a-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const d=1.6/l;let c=!1;for(let u=3/l;u<1-3/l;u+=d){const f=n(e.x+i*u,e.z+r*u)>e.y+s*u+1;if(f&&c)return!0;c=f}return!1}function Fv(e,t,o,a,n,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=a/2,d=s*l*l/t;if(r<.2||t<=l+n)return-d;const c=p=>Math.atan2((l+i)*r+p*s,t-(l+i)*s+p*r),u=Math.max(c(-n/2),c(n/2)),f=Math.atan(.84*o*Math.tan(Math.PI/8)),h=Math.tan(Math.max(0,u-f));return-Math.max(d,Math.min(l,t*h/Math.max(.01,r+s*h)))}function Dv(e){let t=0,o=0,a,n;function i(){t&&e(Math.exp(t),a,n),t=o=0}return{flush:i,push(r,s,l,d){Number.isFinite(r)&&(a=s,n=l,t=Math.max(Math.log(5.5/d),Math.min(Math.log(32e3/d),t+r)))},step(r){if(!t){o=0;return}const s=Math.max(1,r),l=Math.sign(t)*Math.max(0,Math.min(Math.abs(t),Math.sign(t)*o)),d=(t-l)*Math.exp(-s/17)+l*Math.exp(-s/7.5);if(Math.abs(d)<15e-5)return i();e(Math.exp(t-d),a,n),t=o=d}}}const Yu=["KeyW","KeyA","KeyS","KeyD"];function zc(e){const t=Yu.map(o=>e==null?void 0:e.get(o));return t.every(o=>(o==null?void 0:o.length)===1&&o.trim())?t.join("").toUpperCase():"WASD (ZQSD on AZERTY)"}const Rv=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];function Ev(){const e=new Set;return{press(t,o=!1){return t.code==="ShiftLeft"||t.code==="ShiftRight"?(t.repeat||e.add(t.code),!1):!Rv.includes(t.code)&&(o||!Yu.includes(t.code))?!1:(t.repeat||e.add(t.code),!0)},release(t){e.delete(t.code)},clear(){e.clear()},get active(){return e.size>Number(e.has("ShiftLeft"))+Number(e.has("ShiftRight"))},step(t,o,a,n,i=!1){const r=Math.min(50,Math.max(0,t))*.001,s=e.has("ArrowLeft")-e.has("ArrowRight"),l=e.has("ArrowUp")-e.has("ArrowDown");(s||l)&&n(s*r*Math.PI*.65,l*r*Math.PI*.4);const d=e.has("KeyD")-e.has("KeyA"),c=e.has("KeyS")-e.has("KeyW");if(!d&&!c)return;const u=e.has("ShiftLeft")||e.has("ShiftRight"),h=(i?u?5:1.7:Math.max(2.4,o*.48))*r,p=d&&c?h*Math.SQRT1_2:h;a(d*p,c*p)}}}function Zu(e,t,o,a){const n=Math.cos(t),i=Math.sin(t);e.x+=o*n+a*i,e.z+=-o*i+a*n}function Uv(e,t,o,a){function n(i,r){return Bl(i,r,o)<=a(i,r)+1.7}if(n(e,t))return null;for(let i=2;i<=96;i+=2)for(let r=0;r<32;r++){const s=e+i*Math.sin(r*Math.PI/16),l=t+i*Math.cos(r*Math.PI/16);if(n(s,l))return{x:s,z:l}}return!1}function w2(){return new Worker(new URL("cabin.worker-B_N5Yz9S.js",import.meta.url).href,{type:"module"})}function qv(e,t){const{width:o,height:a,signature:n}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==a||i.getUint32(8,!0)!==n||e.byteLength!==12+2*o*a)throw Error("Lightmap and train geometry differ");const r=new Xt(new Uint8Array(e,12),o,a,yd);return r.minFilter=r.magFilter=rt,r.generateMipmaps=!1,r.needsUpdate=!0,r}function jv(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function a(){if(!(o||!e)){o=!0;try{const n=await be("/carriage-light.bin");if(!n.ok)throw Error("Train lightmap unavailable");const i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=qv(i,e);await Ze(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:a}}function Wv(){const e={value:null},t={value:!1};let o,a,n=-1/0;function i(l,d,c,u,f="#e1eff9",h=470){o.font="600 "+u+"px Arial",o.fillStyle=f,o.fillText(l,d,c,h)}function r(l,d,c,u,f){o.fillStyle=f,o.fillRect(l,d,c,u)}function s(l,d,c){if(t.value=!!l,!l)return;if(!o){const g=document.createElement("canvas");g.width=512,g.height=768,o=g.getContext("2d");const x=new ao(g);x.anisotropy=4,e.value=x}if(c-n<.25&&(a==null?void 0:a.id)===l.id)return;n=c;const u=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),f=l.mode==="train",h=f?Vv(l,d):Rr(l,d),p=[l.id,l.mode,l.line,l.to,u,h].join("/");if((a==null?void 0:a.key)===p)return;if(a={key:p,id:l.id},f){r(0,0,512,768,"#edf1ee");const g="#192837",x="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,g,382),r(0,102,512,3,"#a4abb2"),h>=0){const y=Math.min(4,d.stops.length-h);r(55,153,9,83*(y-1),"#864388");for(let w=0;w<y;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(d.stops[h+w][2],102,b+15,45,g,396)}}else i(l.to||l.line,35,288,54,g,436);r(0,430,512,82,x),i(h>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(u+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const m=l.mode==="tram",v=m?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(u,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let g=0;g<32;g++)r(209+g*9,193,6,26,g*2.5<u?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),h>=0){const g=Math.max(0,h-1),x=Math.min(3,d.stops.length-g);r(35,345,5,(x-1)*60,v);for(let y=0;y<x;y++){const w=y+g===h,b=346+60*y;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?v:"#c6d4de",o.fill(),i(d.stops[g+y][2],69,b+11,34,w?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(u,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),i(l.line,363,597,49,v,114);for(let g=0;g<48;g++)r(37+g*9,711,6,17,g*1.6667<u?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function Rr(e,t){let o=-1,a=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[n,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<a&&(a=s,o=n)}return o}function Vv(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,a=o.findIndex(l=>l[2]==="Lentoasema");if(a<1||o[0][2]!==o.at(-1)[2])return Rr(e,t);const n=e.to===o.at(-1)[2];if(!n&&e.to!=="Lentoasema")return Rr(e,t);const i=n?a:0,r=o.slice(i,n?void 0:a+1);return i+Rr(e,{id:e.id,stops:r})}function Bv(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let n=0;n<354816;n++){o[4*n+3]=255;const i=e[2*n]*256+e[2*n+1];o[4*n]=Math.round(255*(i>>10)/63),o[4*n+1]=Math.round(255*(i>>5&31)/31),o[4*n+2]=Math.round(255*(i&31)/31)}const a=new O3(o,88,56,72);return a.format=$0,a.magFilter=a.minFilter=rt,a.needsUpdate=!0,a}function Nv(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function a(){if(!o){o=!0;try{const n=await be("/"+e+"-irradiance.bin");if(!n.ok)throw Error("Missing coach light volume");const i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=Bv(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:a}}const $v=`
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
}`,u0={timber:{value:null},hasTimber:{value:!1}};let b2=!1;function Ov(){b2||(b2=!0,new wd().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=go,e.anisotropy=4,u0.timber.value=e,u0.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const Gv=`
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
`;function Hv(e,t,o,a){if(e.x!==void 0){const n=(t-e.x)*Math.sin(a)+(o-e.z)*Math.cos(a);Math.abs(n)<4&&(e.angle=(e.angle+n/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function Xv(e,t,o,a){const n=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(n>=0&&n<.4)||a>=4)return e.steer=0;if(!n)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=a>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(n*1.6,a)):0;return e.steer+=(s-e.steer)*-Math.expm1(-n*6)}const Ho=new B0(-19,19,19,-19,.1,70),Yv=new N0({side:$e,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let tr,M2,z2;const In={deckDepth:{value:null},deckProjection:{value:new ce},shipCenter:{value:new D}};function Zv(e,t,o){In.shipCenter.value.copy(o.position);const n=o.rotation.y;if(tr&&Math.abs(z2-n)<.009)return;if(!tr){const r=Ae()?512:1024,s=new Pl(r,r,Cl);s.compareFunction=vd,s.minFilter=s.magFilter=rt,tr=new Nt(r,r,{format:Gn,depthTexture:s}),M2=new ue(t,Yv),In.deckDepth.value=s}z2=n,Ho.position.set(.72,1,.54).applyAxisAngle(Ho.up,-n).multiplyScalar(23),Ho.position.y+=5,Ho.lookAt(0,5,0),Ho.updateMatrixWorld(),In.deckProjection.value.multiplyMatrices(Ho.projectionMatrix,Ho.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(tr),e.render(M2,Ho)}finally{e.setRenderTarget(i)}}function Ku(e,t){const o=t==="tram",a=768,n=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(z,S,P,_,...C){const T=e.createLinearGradient(z,S,P,_);return C.forEach((R,N)=>T.addColorStop(N/(C.length-1),R)),T}const l=(z,S,...P)=>s(0,z,0,z+S,...P),d=(...z)=>s(0,0,a,0,...z);function c(z,S,P,_,C,T,R,N=1){const oe=new Path2D;return oe.roundRect(z,S,P,_,C),u(oe,T,R,N),oe}function u(z,S,P,_=1){return S&&(e.fillStyle=S,e.fill(z)),P&&(e.lineWidth=_,e.strokeStyle=P,e.stroke(z)),z}function f(z,S,P,_){return u(new Path2D(z),S,P,_)}function h(z,S,P,_,C,T=700){e.fillStyle=C,e.font=T+" "+_+"px Arial, sans-serif",e.textAlign="center",e.fillText(z,S,P)}function p(z,S){c(z-4,S-4,8,8,4,"#121c27"),c(z-3,S-3,6,6,3,l(S-3,6,"#d1d6d5","#51606b")),c(z-1.6,S-.7,3.2,1.4,.4,"#29323d")}function m(z,S,P,_){e.save(),e.translate(z,S),e.scale(P,P),e.lineWidth=3.1,e.strokeStyle=_;for(let C=0;C<3;C++)e.beginPath(),e.ellipse(0,0,27,11,C*Math.PI/3,0,Math.PI*2),e.stroke();h("HSL",61,-2,25,_,800),h("HRT",61,22,25,_,800),e.restore()}function v(z,S,P,_){c(z-4,S-4,P+8,_+8,6,"#131924","#677381",1.3);const C=c(z,S,P,_,4,l(S,_,"#ca1120","#ff4644","#dc0716","#990912"));i.push(C);for(let T=z+4;T<z+P-2;T+=6)c(T,S+_*.3,3,_*.32,1,"#ffaf84")}function g(z,S,P,_){const C=e.createRadialGradient(z,S,0,z,S,P);C.addColorStop(0,_?"#91111c":"#5f6361"),C.addColorStop(.54,_?"#bd1421":"#9d9685"),C.addColorStop(.66,_?"#ff4834":"#eec483"),C.addColorStop(.82,_?"#ff1322":"#dd822b"),C.addColorStop(1,_?"#710f1e":"#4a2d21");const T=c(z-P,S-P,2*P,2*P,P,C,"#080f17",3);_&&i.push(T);for(let R=0;R<16;R++){const N=R*Math.PI/8;c(z+P*.75*Math.sin(N)-1.9,S+P*.75*Math.cos(N)-1.9,3.8,3.8,2,_?"#ff9b85":"#f2a14e")}}const x="#111922",y=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=d("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=d("#005d48","#007357","#04785a","#007354","#00553f"),M=l(590,75,"#ffe28a","#ffc239","#e9a426"),k=l(838,19,"#485563","#a2b0b9","#505a60");c(0,0,a,n,0,o?b:w),c(0,0,a,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),c(0,41,a,6,0,x),c(0,47,a,134,0,y),c(72,57,624,116,12,"#080d12","#29323a",2),c(78,64,612,102,5,"#060a0d");for(const z of[38,678])v(z,17,52,10);function A(z){c(355,z,58,22,9,"#101a23","#586572",1.7),c(374,z+1,20,20,10,"#070b13","#75818a"),c(379,z+5,9,9,5,"#29465a"),c(380,z+5,4,4,2,"#b6d2e7")}if(o){f("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",y),f("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",M,"#74541f",2);const z=f("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(z),e.save(),e.clip(z);for(const S of[86,171,500,585])c(S,421,91,157,24,"#162837","#25394a",5),c(S+7,435,77,126,17,"#192e42");for(const S of[151,602])c(S,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),c(S-8,207,27,13,4,"#15232b");for(let S=0;S<15;S++)c(67,238+S*19,634,1,0,"#67706c55");e.restore(),A(176),v(286,595,196,10);for(const S of[92,676])c(S-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),c(S-38,670,76,122,36,x,"#6e8685",2),g(S,706,29,!0),g(S,763,21,!1),c(S-28,819,56,12,5,"#a62128","#550c11",2);m(353,714,.98,"#f8f6df"),c(176,761,416,92,11,"#176249","#003f36",3),c(180,765,408,85,9,b,"#4d9881",1.5);for(const S of[200,568])p(S,779),p(S,838),c(S+9,790,25,7,3,"#183730");c(302,782,164,92,15,"#123e35","#0a2c25",3),c(315,790,138,84,12,"#142026"),c(324,801,120,59,9,l(801,59,"#455058","#12191e")),c(348,808,72,48,13,"#080f14","#677277",3),c(360,820,48,22,6,"#55626a","#292f32",3),c(0,856,a,9,0,"#e7b847"),c(0,865,a,31,0,l(865,31,"#263638","#101e21"))}else{c(0,171,a,445,0,y),c(0,606,a,52,0,w),c(0,600,a,7,0,"#232e37");const z=c(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(z),e.save(),e.clip(z);for(const S of[100,221,342,463,584])c(S,390,93,131,18,"#0e1f31","#364354",5),c(S+7,396,80,121,15,"#243a50");for(const S of[180,577])c(S,202,9,180,4,"#465059");for(let S=230;S<470;S+=18)c(83,S,602,1,0,"#7f706355");e.restore(),A(173),v(269,509,230,12),c(106,535,556,58,8,"#080f16","#24313a",2);for(let S=0;S<5;S++){const P=538+S*11;c(114,P,540,6,2,l(P,6,"#5b6870","#26313a","#151f28"))}for(const S of[205,381,558])c(S,536,5,55,1,"#151f27");c(105,620,558,186,8,"#9ca8af","#68747e",2),c(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const S of[129,639])p(S,644),p(S,786),c(S-8,710,16,30,3,"#56616a"),c(S-5,711,10,24,2,"#bec8cd");m(328,683,1.34,"#007fc5"),f("M463 705H492Q508 705 508 689V685",null,"#1488be",6),c(494,661,28,25,8,"#1488be");for(const S of[500,511])c(S,649,5,16,2,"#1488be");for(const S of[62,706])c(S-35,584,70,222,31,"#151c25","#384a53",3),c(S-29,591,58,207,27,"#35111a"),g(S,623,25,!0),g(S,682,22,!1),c(S-21,715,42,18,6,"#b8c5cb","#51565b",2),v(S-22,746,44,37);c(0,809,a,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),c(0,870,a,26,0,l(870,26,"#253341","#111821"));for(const S of[59,709])c(S-34,831,68,16,5,"#b12329","#64141c",2);c(287,742,194,61,7,"#182631"),c(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),c(295,748,18,42,1,"#164f9a"),h("FIN",304,782,9,"#fff");for(const S of[323,339,355,393,409,425])c(S,758,11,22,2,"#5c6872");c(375,768,11,4,1,"#49555f"),c(253,820,262,14,5,k);for(const S of[143,229,539,625])p(S,841)}e.globalCompositeOperation="destination-out";for(const[z,S]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-S/255)+")";for(const P of z)e.fill(P)}e.restore()}const Er=[];function ua(e,t,o){const a={value:null};return Er.push(Fl(()=>{a.value=Qu(e,t,o)})),a}function Qu(e,t,o){const a=document.createElement("canvas");a.width=e,a.height=t;const n=a.getContext("2d",_3?{willReadFrequently:!0}:void 0);o(n);const i=new ao(a);return i.wrapS=go,i.anisotropy=4,i}function es(e,t,...o){const a=e.createLinearGradient(0,0,0,t);o.forEach((n,i)=>a.addColorStop(i/(o.length-1),n)),e.fillStyle=a}const Kv=ua(1024,256,e=>{es(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),es(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let a=0;a<2;a++){const n=o+39+a*73;[1,4,8].includes(t*2+a)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(n+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(n+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(n,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(n+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(n+12,161,34,6)}}}),Ju={value:Qu(1024,256,e=>{es(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,a=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,a,64,178-a),e.fillStyle="#3c4657",e.fillRect(o,a,64,7);for(let n=a+13;n<145;n+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+n)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,n,9,12)}})},Qv=ua(2048,128,e=>{es(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),Jv=ua(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),eg=ua(768,896,e=>Ku(e,"bus")),tg=ua(768,896,e=>Ku(e,"tram")),og=ua(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<O1.length;t++)e.fillText(O1[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),eh=`
attribute vec4 offsets,grades;
vec2 railPair(vec4 values,float z){
float q=abs(z)/${(En/4).toFixed(3)};
vec2 ends=z<0.?values.yx:values.zw;
return q<1.?vec2(0.,ends.x):ends;
}
float railShift(vec2 pair,float z){
float q=abs(z)/${(En/4).toFixed(3)};
return mix(pair.x,pair.y,q<1.?q:q-1.);
}
`,At=new B({uniforms:{daylight:U,...Ka,...de,...n1,...An,waveTime:Ve,stern:ua(768,128,e=>{es(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:ua(768,922,np),busBack:eg,tramBack:tg,digits:og,interior:Kv,skyline:Ju,panel:Qv,condenser:Jv},vertexShader:`
#if defined(ARTICULATED) && defined(USE_INSTANCING)
attribute vec2 hinges;
#endif
#if defined(EMU) && defined(USE_INSTANCING)
 ${eh}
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


float wheelbase=${(En/4).toFixed(3)};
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
 ${Gv}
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
 ${i0}
#endif
#endif
#if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
#define ROAD_FRONT
uniform sampler2D frontDisplay;
#ifdef CABIN
uniform sampler2D nearbyDisplay;
varying vec3 restHead;
flat varying vec2 identity;
 ${i0}
 ${$v}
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
 ${ye}
 ${xs}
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
}`});function ag(e){const t=document.createElement("canvas");t.width=512,t.height=96,th(t.getContext("2d"),e);const o=new ao(t);return o.colorSpace=Md,o.anisotropy=4,o}function th(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function ng(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new ao(e);o.colorSpace=Md;const a=Array.from({length:16},()=>({last:-1}));let n=0;return{texture:o,begin(){n++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=a.findIndex(l=>l.key===r);if(s<0){let l=n;if(a.forEach((d,c)=>{d.last<l&&(l=d.last,s=c)}),s<0)return-1;a[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),th(t,i),o.needsUpdate=!0}return a[s].last=n,s}}}function oh(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function ah(e){for(const t of["offsets","grades"])e.setAttribute(t,new bt(new Float32Array(4096),4))}function ig(e){const t=new Ot(1,1,1,6).rotateX(-Math.PI/2);ah(t);const o=new B({uniforms:{daylight:U},transparent:!0,depthWrite:!1,vertexShader:`
  ${eh}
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
}`}),a=new ze(t,o,1024);return oh(e,a),a}function sg(e,t,o,a,n,i=()=>1){const r=ig(e),s=new Dn,l=At.clone();l.uniforms=At.uniforms,l.defines={PREVIEW:1};const d=At.clone();d.uniforms=At.uniforms,d.defines={ARTICULATED:1,ROUTE_SIGN:1};const c=At.clone();c.uniforms=At.uniforms,c.defines={ROUTE_SIGN:1};const u=At.clone();u.uniforms={...At.uniforms,trainDisplay:{value:null}},u.defines={EMU:1,ROUTE_SIGN:1};const f=At.clone();f.uniforms={...At.uniforms,...u0,...In},f.defines={DECK:1};const h=new Map,p=new Dn,m=Wv(),v=ng();At.uniforms.nearbyDisplay={value:v.texture};const g=new Map,x=new Map,y=new Set,w=new Map,b=new Map;let M=!0;const k=globalThis.__hslShell??w2();globalThis.__hslShell=null;const A=(F,X,Q)=>F+X+Q;function z({mode:F,parts:X}){h.has(A(F,!1,!1))||b.set(F,Yn(X[0]))}for(const F of k.opening??[])z(F);k.opening=null;let S=!1,P;k.onmessage=({data:F})=>{if(Array.isArray(F)){k.terminate(),P(F),P=void 0;return}const{mode:X,parts:Q,opening:ke}=F;if(ke)return z({mode:X,parts:Q});if(X==="cars"){n(Q.map(Yn));return}if(X==="pedestrians"){a(...Q.map(Yn)),performance.mark("hsl-crowd");return}w.set(X,Yn(Q[0])),w.size===4&&(M=!1)},k.onerror=k.onmessageerror=()=>{k.terminate(),S=!0,P==null||P(null),P=void 0,M=!1},k.postMessage("shells");const _=new Set;function C(F=!1){if(_.has(F))return;_.add(F);const X=F?["train"]:["bus","tram"];let Q=X.length;const ke=w2();ke.onmessage=({data:{mode:Qe,parts:ae,layout:Zt}})=>{const Se=ae.map(Yn);Zt&&(Se[0].userData.layout=Zt),g.set(Qe,Se),--Q===0&&ke.terminate();const Ie=T(Qe,!0,!0);ae[0].boxes&&ap(Ie,ae[0].boxes),Ie.userData.linking=!0,Ie.visible=Ie.glazing.visible=!1;const Fe=t.getRenderTarget(),Ge=ys(t,i());try{Ge&&t.setRenderTarget(Ge),Promise.all([Ie,Ie.glazing].map(Wo=>t.compileAsync(Wo,N,e))).then(()=>{Ie.userData.linking=!1,y.add(Qe)}).catch(()=>console.warn("Cabin detail unavailable"))}finally{Ge&&(t.setRenderTarget(Fe),Ge.dispose())}},ke.postMessage(X),ke.onerror=()=>{ke.terminate(),console.warn("Cabin detail unavailable")}}function T(F,X,Q=!1){if(Er.length){for(const Qe of Er)Qe();Er.length=0}const ke=A(F,X,Q);if(!h.has(ke)){F==="ferry"&&X&&Ov();const Qe=Q?g.get(F):null,ae=new ze(Qe?Qe[0]:(X?w:b).get(F)||ep(tp(F,X)),F==="train"?u:F==="tram"?d:F==="bus"?c:F==="ferry"&&X?f:At,1024);if(F==="tram"&&ae.geometry.setAttribute("hinges",new bt(new Float32Array(2048),2)),F==="ferry"&&ae.layers.enable(2),F==="train"&&ah(ae.geometry),(F==="tram"||F==="bus"||F==="train")&&ae.geometry.setAttribute("lineCode",new bt(new Uint8Array(4096),4)),Q&&F!=="train"&&(ae.geometry.setAttribute("motion",new bt(new Float32Array(4096),4).setUsage(kt)),ae.geometry.setAttribute("fleetCode",new bt(new Uint8Array(4096),4))),Q){const Zt=Fe=>{const{vertexShader:Ge,fragmentShader:Wo,uniforms:pt,defines:Zl}=ae.material;return new B({vertexShader:Ge,fragmentShader:Wo,uniforms:pt,defines:{...Zl,[Fe]:1}})},Se=Zt("GLAZING");Se.transparent=!0,Se.depthWrite=!1,Se.side=$e,Se.forceSinglePass=!0;const Ie=new ze(Qe[1],Se,1);Ie.instanceMatrix=ae.instanceMatrix;for(const Fe of["lineCode","hinges","offsets","grades"]){const Ge=ae.geometry.attributes[Fe];Ge&&Ie.geometry.setAttribute(Fe,Ge)}if(Ie.frustumCulled=!1,Ie.renderOrder=3,Ie.count=0,e.add(Ie),ae.glazing=Ie,F==="train"){ae.material=Zt("CARRIAGE");const Fe=jv(ae.geometry.userData.layout);ae.material.uniforms={...ae.material.uniforms,...Fe.uniforms,...m.uniforms},ae.loadLight=Fe.load}else{ae.material=Zt("CABIN");const Fe=Nv(F);ae.material.uniforms={...ae.material.uniforms,...Fe.uniforms,...m.uniforms},ae.loadLight=Fe.load}}ae.userData.mirrorRadius=op[F],oh(e,ae),h.set(ke,ae)}return h.get(ke)}const R=new bd,N=new B0(-1,1,1,-1,.1,200);R.background=new De("#0d192b"),t.outputColorSpace===G3&&R.background.convertLinearToSRGB();let oe,G,q;function he(F,X){const Q=String(X)+U.value+(F==null?void 0:F.id)+" "+(F==null?void 0:F.line)+" "+(F==null?void 0:F.to);if(Q===oe||(oe=Q,G&&(q&&(q.material.map=null),G.dispose(),u.uniforms.trainDisplay.value=null,At.uniforms.frontDisplay.value=null,G=null),R.clear(),!F)||(F.mode!=="ferry"&&(G=ag(F),F.mode==="train"?(q||(q=new ue(new Ot(1.39,.269),pu({map:G})),q.position.set(0,3.535,-En/2+1.44),q.rotation.set(.59,Math.PI,0)),q.material.map=G,R.add(q),u.uniforms.trainDisplay.value=G):At.uniforms.frontDisplay.value=G),X))return;R.add(new ue(T(F.mode,!0).geometry,l));const[ke,Qe,ae]=Zn[F.mode],Zt=ke<=34?0:-ke/2+10,Se=F.mode==="ferry"?4:1.75;N.position.set(-29,Se+9,Zt-22),N.lookAt(0,Se,Zt);const Ie=(ke<=34?ke:21)*.87+Qe*.76+1,Fe=Math.min(660,t.domElement.width),Ge=Math.floor(Fe*.43),Wo=t.getPixelRatio();N.left=-Ie/2,N.right=Ie/2,N.top=Ie*.215,N.bottom=-N.top,N.updateProjectionMatrix(),t.setViewport(0,0,Fe/Wo,Ge/Wo),w5(t,R,N,Fe,Ge),o.width=Fe,o.height=Ge,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-Ge,Fe,Ge,0,0,Fe,Ge);const pt=t.getSize(new Pt);t.setViewport(0,0,pt.x,pt.y)}const Ke=[0,0,0,0],St=[0,0,0,0],no=[-2,-1,1,2];function ma(F,X){F.geometry.attributes.offsets.setXYZW(F.count,...X),F.geometry.attributes.grades.setXYZW(F.count,...St)}if(Ae()&&t.extensions.has("KHR_parallel_shader_compile"))for(const F of["bus","tram","train"])Fl(()=>{const X=T(F,!1);t.properties.has(X.material)||t.compileAsync(X,N,e).then(()=>{var Q;t.properties.has(X.material)&&((Q=t.properties.get(X.material).currentProgram)==null||Q.getUniforms())}).catch(()=>{})});const va=new WeakMap,io=new Oe,K=new Yt,Pe=new ce,se=(F,X,Q,ke,Qe,ae,Zt=!1,Se,Ie=!1,Fe=!1)=>{var E1,U1,q1;Se&&K.setFromProjectionMatrix(Pe.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse)),ae<105&&Mu(),(ae<500||Q||(Se==null?void 0:Se.position.y)<130)&&C(),(Q==null?void 0:Q.mode)==="train"&&C(!0);const Ge=(Q==null?void 0:Q.mode)==="metro";if(o.hidden=Ge,he(Ge?void 0:Q,Fe),Ie)return;v.begin();const Wo=J3(F,Q,ke,Qe,ae,Zt),pt=Se==null?void 0:Se.position,Zl=Se?Math.tan(Se.fov*Math.PI/360)/Math.tan(Math.PI/8):1,R1=j4(F,X,Q,ke,Qe,ae,pt);r.count=0;let Ss=0;In.shipCenter.value.set(0,-100,0);for(const E of h.values())E.count=0;for(const[E,mt]of x)Ve.value-mt.last>15&&x.delete(E);for(const E of F){if(E.mode==="metro"||X&&E.mode!==X||ae>5800)continue;const mt=Zn[E.mode][0],Ja=E.x-((pt==null?void 0:pt.x)??ke),Tt=E.z-((pt==null?void 0:pt.z)??Qe),j1=Ja*Ja+Tt*Tt,W1=Math.max(E.mode==="ferry"?8e3:3600,ae*2.7);if(j1>W1*W1&&E!==Q)continue;const As=H(E.x,E.z),en=Math.sqrt(j1+(((pt==null?void 0:pt.y)??As+ae)-As-2)**2),V1=E.mode==="train"&&Wo.includes(E);if(Se&&!V1&&E!==Q&&E.mode!=="ferry"&&!R1.includes(E)&&en>85&&(io.center.set(E.x,As+2,E.z),io.radius=mt*.5+21,!K.intersectsSphere(io)))continue;E.mode==="train"&&en<145&&!Q&&C(!0);const k3=Math.max(0,en-mt*.25)*Zl,S3=y.has(E.mode)&&(E.mode==="bus"||E.mode==="tram"),Kl=V1&&y.has("train")?2:xm(k3,va.get(E),S3,E===Q);va.set(E,Kl);const Ps=Kl===2,A3=!M||w.has(E.mode)||E===Q,Ce=T(E.mode,Ps||A3&&Kl>0,Ps);Ps&&((E1=Ce.loadLight)==null||E1.call(Ce));const ga=-E.angle*Math.PI/180;let xa=As,Cs=0,_s=0;const Ts=E.railOffsets??Ke;if(E.mode==="train"){const lt=Math.sin(ga),Ls=Math.cos(ga);for(let Vo=0;Vo<4;Vo++){const wo=no[Vo]*En/4;St[Vo]=H(E.x+wo*lt+Ts[Vo]*Ls,E.z+wo*Ls-Ts[Vo]*lt)-xa}}else E.mode==="ferry"?{level:xa,slope:Cs,bank:_s}=ru(E,Ve.value):en<1050&&({slope:Cs,bank:_s,level:xa}=lu(E,ga,Zn[E.mode][0],H,xa));if(p.rotation.set(Cs,ga,_s,"YXZ"),p.position.set(E.x,xa+.025,E.z),p.updateMatrix(),Ce.material===f&&U.value&&(E===Q||!Q&&en<125&&In.shipCenter.value.y===-100)&&Zv(t,Ce.geometry,p),R1.includes(E)?W4(E,ga,xa,Cs,_s,Zn[E.mode][0]):en<850&&E.mode!=="ferry"&&r.count<1024&&(s.position.set(E.x,xa+.12,E.z),s.rotation.copy(p.rotation),s.scale.set(12,1,24+Zn[E.mode][0]),s.updateMatrix(),E.mode==="train"&&(ma(r,Ts),Ss=r.count+1),r.setMatrixAt(r.count++,s.matrix)),Ce.count<1024){if(Ps&&E.mode!=="train"){let lt=x.get(E.id);if(!lt){let wo=0;for(const P3 of E.id)wo=Math.imul(wo^P3.charCodeAt(0),16777619);wo=Math.imul(wo^wo>>>16,2246822507);const B1=E.id.split("-").at(-1);lt={number:/^[0-9]{1,4}$/.test(B1)?B1:"",seed:(wo>>>0)/4294967296,angle:0},x.set(E.id,lt)}$1(Ce.geometry.attributes.fleetCode,Ce.count,lt.number),lt.last=Ve.value;const Ls=E.mode==="bus"?Xv(lt,ga,Ve.value,Math.hypot(E.x-lt.x,E.z-lt.z)):0,Vo=Hv(lt,E.x,E.z,ga);Ce.geometry.attributes.motion.setXYZW(Ce.count,Vo,lt.seed,E===Q?-1:v.index(E),Ls)}if(E.mode==="tram"&&Ce.geometry.attributes.hinges.setXY(Ce.count,((U1=E.hinges)==null?void 0:U1[0])||0,((q1=E.hinges)==null?void 0:q1[1])||0),E.mode==="train"&&ma(Ce,Ts),Ce.geometry.attributes.lineCode&&$1(Ce.geometry.attributes.lineCode,Ce.count,E.line),E===Q&&Ce.geometry.attributes.lineCode){const lt=Ce.geometry.attributes.lineCode;lt.setX(Ce.count,lt.getX(Ce.count)+128)}Ce.setMatrixAt(Ce.count++,p.matrix)}}r.visible=r.count>0||!r.userData.resident,Ss&&(ft(r.geometry.attributes.offsets,Ss),ft(r.geometry.attributes.grades,Ss)),r.count&&ft(r.instanceMatrix,r.count);for(const E of h.values()){const{count:mt,glazing:Ja}=E;if(E.visible=mt>0||!E.userData.resident&&!E.userData.linking,Ja&&(Ja.visible=E.visible,Ja.count=mt),!mt)continue;const Tt=E.geometry.attributes;Tt.motion&&(ft(Tt.motion,mt),ft(Tt.fleetCode,mt)),Tt.lineCode&&ft(Tt.lineCode,mt),Tt.offsets&&(ft(Tt.offsets,mt),ft(Tt.grades,mt)),Tt.hinges&&ft(Tt.hinges,mt),ft(E.instanceMatrix,mt)}};return se.mirror=F=>Q3(h,F),se.prepareOpening=()=>{for(const F of["bus","tram","train"])T(F,!1)},se.openingLandmarks=F=>S?null:new Promise(X=>{P=X,k.postMessage({landmarks:F})}),se.warmCabins=()=>{C(),C(!0)},se.instruments=m.update,se.ready=F=>y.has(F),se}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=([e,t,o])=>{const a=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(n=>{a.setAttribute(n,String(t[n]))}),o!=null&&o.length&&o.forEach(n=>{const i=nh(n);a.appendChild(i)}),a},bs=(e,t={})=>{const a={...rg,...t};return nh(["svg",a,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Ur=new Map,Pg=[["#596175","#947758","#404758","#ffe6b2"],["#939ca0","#555e62","#687173","#c5ced4"]].map(e=>e.map(t=>new De(t))),Cg=[[0,3.56,.118,7.12,.118,0],[.92,7.12,.78,.135,.36,1],[0,.37,.21,.74,.21,2],[.33,7.09,.66,.086,.086,0],[.92,7.025,.67,.066,.296,3]],_g=new B({uniforms:{daylight:U},vertexShader:`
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
void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`});function ih(e){const t=new to,{position:o,normal:a}=t.attributes,n=[],i=[],r=[[],[]];for(let c=0;c<e;c++){const[u,f,h,p,m,v]=Cg[c];for(const g of t.index.array)i.push(g+c*o.count);for(let g=0;g<o.count;g++){n.push(u+o.getX(g)*h,f+o.getY(g)*p,o.getZ(g)*m);const x=Math.fround(.48+.42*a.getY(g)+.19*a.getX(g));for(let y=0;y<2;y++){const w=Pg[y][v];r[y].push(x*Math.fround(w.r),x*Math.fround(w.g),x*Math.fround(w.b))}}}const s=new Il;s.setIndex(i),s.setAttribute("position",new ge(n,3)),s.setAttribute("nightTint",new ge(r[0],3)),s.setAttribute("dayTint",new ge(r[1],3));const l=new Rn(new Float32Array(6e3*5),5);l.setUsage(kt),s.setAttribute("anchor",new We(l,3,0)),s.setAttribute("yaw",new We(l,2,3)),s.instanceCount=0;const d=new ue(s,_g);return d.frustumCulled=!1,d.visible=!1,{mesh:d,transforms:l}}const Ui=ih(5),qi=ih(2),Hn=new Me,ul=new H3(Hn,new B({uniforms:{scale:{value:1}},vertexShader:`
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
}`,transparent:!0,blending:O0,depthWrite:!1}));ul.frustumCulled=!1;const hl=new fe(new Float32Array(18e3),3);Hn.setAttribute("position",hl);Hn.setDrawRange(0,0);let k2=!1;function Tg(e){if(!k2){k2=!0;for(const{mesh:t}of[Ui,qi])t.visible=!0,e(t)}}function Lg(e){e.add(Ui.mesh,ul,qi.mesh)}function sh(e,t,o,a){const n=Ur.get(e),i=Math.max(0,Math.abs(Ga-((n==null?void 0:n.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(ts-((n==null?void 0:n.z)??(o+.5)*1216))-608);if(i*i+r*r<=(h0+100)**2&&(Ga=1/0),!a){Ur.delete(e);return}Ur.set(e,{batch:a,x:(t+.5)*1216,z:(o+.5)*1216})}let Ga=1/0,ts=1/0,h0=0,S2=!1,os=!1;function p0(e){if(e&&(Math.abs(e.x-Ga)>384||Math.abs(e.z-ts)>384)){Ka.lampCorner.value.set(1e6,1e6),os=!0;return}bm(Ga,ts,hl.array,Hn.drawRange.count),os=!1}let A2=!1;function Ig(e){A2||!os||U.value||!Number.isFinite(Ga)||!Hn.drawRange.count||e.timeRemaining()<6||(p0(),A2=!0)}function Fg(e,t,o,a,n,i){const r=!U.value;ul.visible=r,ul.material.uniforms.scale.value=n*11;const s=a<.78?470:o<820?870:1480;if(Math.hypot(e-Ga,t-ts)<85&&s===h0&&S2===U.value){os&&p0(i);return}S2=U.value,Ga=e,ts=t,h0=s;let l=0;Ui.mesh.geometry.instanceCount=qi.mesh.geometry.instanceCount=0;for(const d of Ur.values()){if(Math.abs(d.x-e)>s+624||Math.abs(d.z-t)>s+624)continue;const c=d.batch,u=d.x-608,f=d.z-608;for(let h=0;h<c.length;h+=3){const p=u+c[h],m=f+c[h+1],v=c[h+2]/100,g=(p-e)**2+(m-t)**2;if(g>s*s||l>=6e3||(l++,!r&&g>660**2))continue;const x=H(p,m),y=Math.cos(v),w=Math.sin(v);if(r&&hl.setXYZ(l-1,p+y*.92,x+6.99,m-w*.92),g>660**2)continue;const b=g<375**2?Ui:qi,M=b.mesh.geometry.instanceCount++*5,k=b.transforms.array;k[M]=p,k[M+1]=x,k[M+2]=m,k[M+3]=y,k[M+4]=w}}Hn.setDrawRange(0,r?l:0),os=!1,r&&(p0(i),rh(hl,l)),P2(Ui),P2(qi)}function P2({mesh:e,transforms:t}){const o=e.geometry.instanceCount;e.visible=o>0,rh(t,o,5)}function rh(e,t,o=e.itemSize){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*o),e.needsUpdate=!0)}function C2(e){e.fragmentShader=`#define AERIAL_ATLAS
`+e.fragmentShader}const Dg=new D;function lh(e,t){return e&&e.distanceToPoint(Dg.setFromMatrixPosition(t.matrixWorld))>627}function Rg(e,t){var o;for(const a of e)if(lh((o=a.geometry)==null?void 0:o.boundingBox,t))return!0;return!1}function Eg(e,t,o,a){var n;e.compact&&!a||e.atlasPending||!e.city.length||!globalThis.requestIdleCallback||!((n=t==null?void 0:t.extensions)!=null&&n.has("KHR_parallel_shader_compile"))||o.position.y<627&&!Rg(e.city,o)||(e.atlasPending=!0,fh(e,t,o,e.city[0],!1))}function ch(e,t){const o=t.material.uniforms;return o.daylight.value&&e.matrixWorld.elements[13]>t.userData.high+247&&!o.coachCount.value&&!o.shoreStrength.value}function Ug(e,t,o){var n;const a=e.ground;e.compact||e.groundPending||!a||!globalThis.requestIdleCallback||!((n=t==null?void 0:t.extensions)!=null&&n.has("KHR_parallel_shader_compile"))||!ch(o,a)||(e.groundPending=!0,fh(e,t,o,a,!0))}function fh(e,t,o,a,n){let i=!1,r;a.material.addEventListener("dispose",()=>{i=!0,r==null||r.dispose(),r=null}),requestIdleCallback(()=>{if(i||t.getRenderTarget())return;const{defines:s,uniforms:l,vertexShader:d,fragmentShader:c,side:u}=a.material;r=new B({defines:s,uniforms:l,vertexShader:d,fragmentShader:c,side:u}),r.onBeforeCompile=C2;const f=ys(t,e.quality);try{f&&t.setRenderTarget(f),t.compileAsync(new ue(a.geometry,r),o).then(()=>{if(!i)for(const{material:h,geometry:p}of n?[a]:e.city){const m=h.onBeforeCompile,v=n?0:h.uniforms.roofLimit.value+627;h.onBeforeRender=(g,x,y)=>{const b=(n?ch(y,a):y.matrixWorld.elements[13]>v||lh(p==null?void 0:p.boundingBox,y))?C2:m;h.onBeforeCompile!==b&&(h.onBeforeCompile=b,h.needsUpdate=!0)}}}).catch(()=>{r==null||r.dispose(),r=null})}catch(h){r.dispose(),r=null,console.warn("Aerial shader unavailable",h)}finally{f&&(t.setRenderTarget(null),f.dispose())}})}function qg(){let e,t,o,a;const n=new Promise(l=>{e=l}),i=new Promise(l=>{t=l});function r(){e&&(clearTimeout(o),o=setTimeout(s,3e3))}function s(){e&&(clearTimeout(o),t(),e(),e=null)}return{ready:n,imagery:i,release:s,progress:r,downloaded:t,get pending(){return!!e},begin(l){l?r():s()},allow(l){return e?(a===void 0&&(a=l),a===l):!0},focus(l){a!==void 0&&l!==a&&s()}}}function M1(e,t,o=!1){const a=t+1,n=a*a,i=new Float32Array(n*3),r=new Float32Array(n*2),s=new Uint16Array(t*t*6),l=e/t;let d=0;for(let u=0;u<=t;u++)for(let f=0;f<=t;f++){const h=u*a+f;i[3*h]=f*l,i[3*h+2]=u*l,r[2*h]=f/t,r[2*h+1]=1-u/t,!(o||u===t||f===t)&&(s[d++]=h,s[d++]=h+a,s[d++]=h+1,s[d++]=h+a,s[d++]=h+a+1,s[d++]=h+1)}const c=new Me;return c.setAttribute("position",new fe(i,3)),c.setAttribute("uv",new fe(r,2)),c.setIndex(new fe(s,1)),c}const jg={"1165-592":[-2,-3],"1166-592":[1,-3]},dh=8;function Wg(e){const t=M1(e,dh),o=t.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,-2);return t}function Vg(e){const t=Math.abs(e)*128,o=1024-t,a=t+o/8,n=e>0?t:o,i=e>0?t:o/8;return{size:a,split:n,edge:i}}function _2(e,t){const o=new Float64Array(t+1);for(let a=0;a<=t;a++){const n=a/t;if(!e)o[a]=n;else{const{split:i,edge:r,size:s}=e,l=n*1024;o[a]=(l<=i?l*r/i:r+(l-i)*(s-r)/(1024-i))/s}}return o}function T2(e,t,o){var l;const a=(l=jg[o])==null?void 0:l.map(Vg),n=_2(a==null?void 0:a[0],t),i=_2(a==null?void 0:a[1],t),r=e.attributes.uv;let s=0;for(let d=0;d<=t;d++)for(let c=0;c<=t;c++)r.array[s++]=n[c],r.array[s++]=1-i[d];r.needsUpdate=!0}function Bg(){}function L2(e,t,o,a=null){if(!(o!=null&&o.isMesh)||o.children.length||!o.visible||!o.layers.test(t.layers)||e.getRenderTarget()!==a)return;const{geometry:n,frustumCulled:i,onBeforeRender:r,onAfterRender:s}=o,{start:l,count:d}=n.drawRange,c=e.autoClear;try{e.autoClear=!1,o.frustumCulled=!1,o.onBeforeRender=o.onAfterRender=Bg,n.setDrawRange(0,0),e.render(o,t)}finally{n.setDrawRange(l,d),o.onBeforeRender=r,o.onAfterRender=s,o.frustumCulled=i,e.autoClear=c}}function Ng(e,t,o,a){const n=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&a&&(a[r/8]=i);const l=r*n+s;let d=!0;for(let c=0;d&&c<=8;c++)for(let u=0;u<=8;u++)if(t[l+c*n+u]!==t[l]){d=!1;break}if(d){const c=l+4*n+4;let u=l;for(const f of[n,1,-n,-1])for(let h=0;h<8;h++)e[i++]=c,e[i++]=u,u+=f,e[i++]=u}else for(let c=0;c<8;c++)for(let u=0;u<8;u++){const f=l+c*n+u;e[i++]=f,e[i++]=f+n,e[i++]=f+1,e[i++]=f+n,e[i++]=f+n+1,e[i++]=f+1}}return i}const I2=new ce,kc=new Yt;function $g(e,t,o,a){I2.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),kc.setFromProjectionMatrix(I2.multiply(this.matrixWorld));const{rows:n,offsets:i}=a.userData;let r=0,s=n.length;for(;r<s&&!kc.intersectsBox(n[r]);)r++;for(;s>r&&!kc.intersectsBox(n[s-1]);)s--;a.setDrawRange(i[r],i[s]-i[r])}function Og(e,t,o,a){return Gg(e,t,o,a,8)}function Gg(e,t,o,a,n,i){const r=o/n,s=[],l=new Uint32Array(r+1),d=Ng(e.index.array,t,o,l);for(let c=0;c<r;c++){const u=new _t,f=c*n*(o+1);let h=1/0,p=-1/0;for(let m=f;m<f+(n+1)*(o+1);m++)h=Math.min(h,t[m]),p=Math.max(p,t[m]);u.min.set(0,h,a*c/r),u.max.set(a,p,a*(c+1)/r),s.push(u.expandByScalar(.1))}return l[r]=d,e.userData={rows:s,offsets:l},e.setDrawRange(0,d),$g}const Mi=Ne+1,uh=[];for(let e=0;e<1024;e++){let t=0,o=0;for(let a=1,n=e;a<32;a*=2,n>>=2){const i=n>>1&1,r=(n^i)&1;if(!r){const s=t;t=i?a-1-o:o,o=i?a-1-s:s}t+=a*i,o+=a*r}t<Ne/4&&o<Ne/4&&uh.push(4*t+4*o*Mi)}function Hg(e){const t=e.index.array;let o=0;for(const a of uh)for(let n=0;n<4;n++)for(let i=0;i<4;i++){const r=a+n*Mi+i;t[o++]=r,t[o++]=r+Mi,t[o++]=r+1,t[o++]=r+Mi,t[o++]=r+Mi+1,t[o++]=r+1}return e}let or;class Xg extends Me{dispose(){this.setIndex(null),this.deleteAttribute("uv"),super.dispose()}}function Yg(e){or??(or=Hg(M1(Fo,Ne,!0)));const t=new Xg;return t.setIndex(or.index),t.setAttribute("uv",or.attributes.uv),t.setAttribute("position",e??or.attributes.position.clone()),t}function Zg({position:e,normal:t,low:o,high:a,index:n,uv:i}){const r=new fe(e,3),s=n?new Me:Yg(r);return n&&(s.setIndex(new fe(n,1)),s.setAttribute("position",r),s.setAttribute("uv",new fe(i,2))),s.setAttribute("normal",new fe(t,3)),s.boundingSphere=new Oe(new D(Fo/2,(o+a)/2,Fo/2),Math.hypot(Fo,Fo,a-o)/2+.001),s}function*Kg(e){const t=new Int16Array(e);let o=0;for(const[a,n]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let h=o;h<r;){const p=t[h],m=t[h+1];if(p<3||m<3)throw Error("Invalid skyline geometry");s+=p*2,l+=m+p*6,h+=4+2*p+t[h+2]+m}const d=new Float32Array(s*3),c=s>65535?new Uint32Array(l):new Uint16Array(l);let u=0,f=0;for(;o<r;){const h=t[o++],p=t[o++],m=t[o++],v=t[o++]*.25,g=u/3,x=o+2*h;let y=0,w=0;for(let b=0;b<h;b++){const M=u/3,k=t[o++]*.25,A=t[o++]*.25;d[u++]=k,d[u++]=v,d[u++]=A,d[u++]=k,d[u++]=-3,d[u++]=A;const z=b+1===(y<m?t[x+y]:h),S=z?g+w*2:M+2;c[f++]=M+1,c[f++]=M,c[f++]=S,c[f++]=S,c[f++]=S+1,c[f++]=M+1,z&&(w=b+1,y++)}o+=m;for(let b=0;b<p;b+=3)c[f++]=g+t[o]*2,c[f++]=g+t[o+2]*2,c[f++]=g+t[o+1]*2,o+=3}yield{x:a,z:n,positions:d,indices:c}}}const Qg=new B({uniforms:{daylight:U},vertexShader:`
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
    ${we}
void main(){
if(altitude<.06)discard;
vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
}`});function Jg(e,t,o){if(!o.some(n=>n>.06))return;const a=new ue(t.geometry,Qg);return a.intersectsFrustum=t.intersectsFrustum,a.onBeforeRender=t.onBeforeRender,a.onAfterRender=t.onAfterRender,a.position.copy(t.position),a.layers.set(2),e.add(a),a}const ex=new Ot(2,2),tx=new B({uniforms:{daylight:U},vertexShader:`
uniform bool daylight;
varying vec2 crown;
varying vec3 leaf;
    ${we}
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
}`});function ox(e,t){const o=new ze(ex,tx,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new Oe(new D(0,40,0),880),e.add(o),o}const ax=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],pl=304,nx=new Set(ax),Pa=Array.from({length:4},()=>({source:{value:null},area:new zt(1e6,1e6,0,0)})),ix=Object.fromEntries(Pa.map((e,t)=>["roofPage"+t,e.source])),sx={...ix,roofClock:Ve,roofArea:{value:Pa.map(e=>e.area)}},rx=`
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
}`,si=new D;function lx(e,t,o,a){const n=e.position;if(t>740||n.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(si.set(s/6.2,r/4.15,0).unproject(e).sub(n).normalize(),si.y>=-.025)continue;const l=(Math.min(n.y*.62,23)-n.y)/si.y;if(l>625)continue;const d=Math.floor((n.x+si.x*l)/pl)+"_"+Math.floor((n.z+si.z*l)/pl);nx.has(d)&&i.set(d,(i.get(d)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(a.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function hh(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const ph=new Map;async function cx(e,t,o){const a=e.controller=new AbortController;e.key=t;let n;try{const i=await be("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([a.signal,AbortSignal.timeout(14e3)])});if(!i.ok)throw Error(i.status);if(n=await jo(await i.blob(),{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),await Ze(),a.signal.aborted)return;const r=new qt(n);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*pl,l*pl,performance.now()*.001,0),e.source.value=r,e.controller=null,n=null}catch(i){a.signal.aborted||(ph.set(t,performance.now()+3e4),hh(e),console.warn("Roof survey unavailable",t,i))}finally{n==null||n.close()}}function fx(e,t){const o=Ae();if(t>740&&ql())return;const a=lx(e,t,o,new Set(Pa.map(s=>s.key))),n=performance.now();for(const s of Pa)s.key&&(a.includes(s.key)?s.area.w=0:s.controller||!a.length||s.area.w&&s.area.w+.26<n*.001?hh(s):s.area.w||(s.area.w=n*.001));if(Pa.some(s=>s.controller))return;const i=Pa.find(s=>!s.key),r=a.find(s=>!Pa.some(l=>l.key===s)&&!(ph.get(s)>n));if(i&&r)return cx(i,r,o)}const as=new Set;let m0=!1;function dx(e,t,o=2){const a=t&&t.length,n=a?t[0]*o:e.length;as.size&&as.clear();let i=mh(e,0,n,o,!0);const r=[];if(!i||i.next===i.prev)return r;let s=0,l=0,d=0;if(a&&(i=vx(e,t,i,o)),e.length>80*o){s=e[0],l=e[1];let c=s,u=l;for(let f=o;f<n;f+=o){const h=e[f],p=e[f+1];h<s&&(s=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p)}d=Math.max(c-s,u-l),d=d!==0?32767/d:0}return v0(i,r,s,l,d),r}function mh(e,t,o,a,n){let i=null;if(n===_x(e,t,o,a)>0)for(let r=t;r<o;r+=a)i=R2(r/a|0,e[r],e[r+1],i);else for(let r=o-a;r>=t;r-=a)i=R2(r/a|0,e[r],e[r+1],i);return i&&ns(i,i.next)&&(ss(i),i=i.next),i}function Ha(e,t=e){const o=t===e;let a=e,n;do n=!1,a!==a.next&&(as.size===0||!as.has(a))&&(ns(a,a.next)||je(a.prev,a,a.next)===0)?((o||a===t)&&(t=a.prev),m0=!0,ss(a),a=a.prev,n=!0):(o||a!==t)&&(a=a.next,n=!o);while(n||a!==t);return t}function v0(e,t,o,a,n){n&&zx(e,o,a,n);let i=e,r=!1;for(;e.prev!==e.next;){const s=e.prev,l=e.next;if(je(s,e,l)<0&&(n?hx(e,o,a,n):ux(e))){t.push(s.i,e.i,l.i),ss(e),e=l,i=l;continue}if(e=l,e===i){if(m0=!1,e=Ha(e),m0){i=e;continue}if(!r){e=px(e,t),i=e,r=!0;continue}mx(e,t,o,a,n);break}}}function ux(e){const t=e.prev,o=e,a=e.next,n=t.x,i=o.x,r=a.x,s=t.y,l=o.y,d=a.y,c=Math.min(n,i,r),u=Math.min(s,l,d),f=Math.max(n,i,r),h=Math.max(s,l,d);let p=a.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=u&&p.y<=h&&!(n===p.x&&s===p.y)&&vl(n,s,i,l,r,d,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hx(e,t,o,a){const n=e.prev,i=e,r=e.next,s=n.x,l=i.x,d=r.x,c=n.y,u=i.y,f=r.y,h=Math.min(s,l,d),p=Math.min(c,u,f),m=Math.max(s,l,d),v=Math.max(c,u,f),g=w0(h,p,t,o,a),x=w0(m,v,t,o,a);let y=e.prevZ;for(;y&&y.z>=g;){if(y.x>=h&&y.x<=m&&y.y>=p&&y.y<=v&&y!==r&&!(s===y.x&&c===y.y)&&vl(s,c,l,u,d,f,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let w=e.nextZ;for(;w&&w.z<=x;){if(w.x>=h&&w.x<=m&&w.y>=p&&w.y<=v&&w!==r&&!(s===w.x&&c===w.y)&&vl(s,c,l,u,d,f,w.x,w.y)&&je(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function px(e,t){let o=e,a=!1;do{const n=o.prev,i=o.next.next;xh(n,o,o.next,i,!1)&&is(n,i)&&is(i,n)&&(t.push(n.i,o.i,i.i),ss(o),ss(o.next),o=e=i,a=!0),o=o.next}while(o!==e);return a?Ha(o):o}function mx(e,t,o,a,n){let i=e;do{let r=i.next.next;for(;r!==i.prev;){if(i.i!==r.i&&Ax(i,r)){let s=yh(i,r);i=Ha(i,i.next),s=Ha(s,s.next),v0(i,t,o,a,n),v0(s,t,o,a,n);return}r=r.next}i=i.next}while(i!==e)}let g0=!1;function vx(e,t,o,a){const n=[];for(let i=0,r=t.length;i<r;i++){const s=t[i]*a,l=i<r-1?t[i+1]*a:e.length,d=mh(e,s,l,a,!1);d===d.next&&as.add(d),n.push(Sx(d))}n.sort(gx),yx(e.length/a,t.length),gh(o,o),g0=!0;for(let i=0;i<n.length;i++)o=xx(n[i],o);return g0=!1,Ha(o)}function gx(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function xx(e,t){const o=bx(e,t);if(!o)return t;const a=yh(o,e),n=a.next;return gh(o,n.next),Ha(a,a.next),Ha(o,o.next)}const vh=16;let Te=new Float64Array(0),ml=0;const x0=[],y0=[];function yx(e,t){const o=Math.ceil((e+2*t)/vh)+t+2;Te.length<o*4&&(Te=new Float64Array(o*4)),ml=0}function gh(e,t){let o=e;do{const a=ml++;x0[a]=o;let n=o.x,i=o.y,r=o.x,s=o.y,l=0;do{const c=o.next;o.z=a,c.x<n&&(n=c.x),c.x>r&&(r=c.x),c.y<i&&(i=c.y),c.y>s&&(s=c.y),o=c}while(++l<vh&&o!==t);y0[a]=o;const d=a*4;Te[d]=n,Te[d+1]=i,Te[d+2]=r,Te[d+3]=s}while(o!==t)}function wx(e,t){const o=e.z*4;t.x<Te[o]&&(Te[o]=t.x),t.y<Te[o+1]&&(Te[o+1]=t.y),t.x>Te[o+2]&&(Te[o+2]=t.x),t.y>Te[o+3]&&(Te[o+3]=t.y)}function F2(e){let t=y0[e];for(;t.prev.next!==t;)t=t.next;return y0[e]=t,t}function D2(e){let t=x0[e];for(;t.prev.next!==t;)t=t.next;return x0[e]=t,t}function bx(e,t){let o=t;const a=e.x,n=e.y;let i=-1/0,r;if(ns(e,o))return o;for(let f=0,h=0;f<ml;f++,h+=4){if(n<Te[h+1]||n>Te[h+3]||Te[h]>a||Te[h+2]<=i)continue;const p=F2(f);o=D2(f);do{if(o.prev.next===o){if(ns(e,o.next))return o.next;if(n<=o.y&&n>=o.next.y&&o.next.y!==o.y){const m=o.x+(n-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=a&&m>i&&(i=m,r=o.x<o.next.x?o:o.next,m===a))return r}}o=o.next}while(o!==p)}if(!r)return null;const s=r.x,l=r.y,d=Math.min(n,l),c=Math.max(n,l);let u=1/0;for(let f=0,h=0;f<ml;f++,h+=4){if(Te[h+2]<s||Te[h]>a||Te[h+3]<d||Te[h+1]>c)continue;const p=F2(f);o=D2(f);do{if(o.prev.next===o&&a>=o.x&&o.x>=s&&a!==o.x&&vl(n<l?a:i,n,s,l,n<l?i:a,n,o.x,o.y)){const m=Math.abs(n-o.y)/(a-o.x);(is(o,e)||o.y===n&&o.next.y===n&&o.next.x>a)&&(m<u||m===u&&(o.x>r.x||o.x===r.x&&Mx(r,o)))&&(r=o,u=m)}o=o.next}while(o!==p)}return r}function Mx(e,t){return je(e.prev,e,t.prev)<0&&je(t.next,e,e.next)<0}const Lt=[];let hn=[],wa=new Uint32Array(0),ri=new Uint32Array(0);const li=new Uint32Array(256);function zx(e,t,o,a){let n=e,i=0;do n.z=w0(n.x,n.y,t,o,a),Lt[i++]=n,n=n.next;while(n!==e);kx(i);let r=null;for(let s=0;s<i;s++){const l=Lt[s];l.prevZ=r,r&&(r.nextZ=l),r=l}r.nextZ=null,Lt.fill(null,0,i),hn.fill(null,0,i)}function kx(e){if(e<=32){for(let t=1;t<e;t++){const o=Lt[t],a=o.z;let n=t-1;for(;n>=0&&Lt[n].z>a;)Lt[n+1]=Lt[n],n--;Lt[n+1]=o}return}wa.length<e&&(wa=new Uint32Array(e),ri=new Uint32Array(e),hn=new Array(e));for(let t=0;t<e;t++)wa[t]=Lt[t].z;ar(e,Lt,wa,hn,ri,0),ar(e,hn,ri,Lt,wa,8),ar(e,Lt,wa,hn,ri,16),ar(e,hn,ri,Lt,wa,24)}function ar(e,t,o,a,n,i){li.fill(0);for(let s=0;s<e;s++)li[o[s]>>>i&255]++;let r=0;for(let s=0;s<256;s++){const l=li[s];li[s]=r,r+=l}for(let s=0;s<e;s++){const l=o[s],d=li[l>>>i&255]++;a[d]=t[s],n[d]=l}}function w0(e,t,o,a,n){return e=(e-o)*n|0,t=(t-a)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Sx(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function vl(e,t,o,a,n,i,r,s){return(n-r)*(t-s)>=(e-r)*(i-s)&&(e-r)*(a-s)>=(o-r)*(t-s)&&(o-r)*(i-s)>=(n-r)*(a-s)}function Ax(e,t){const o=ns(e,t)&&je(e.prev,e,e.next)>0&&je(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||is(e,t)&&is(t,e)&&(je(e.prev,e,t.prev)!==0||je(e,t.prev,t)!==0))&&!Px(e,t)&&(o||Cx(e,t))}function je(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function ns(e,t){return e.x===t.x&&e.y===t.y}function xh(e,t,o,a,n=!0){const i=je(e,t,o),r=je(e,t,a),s=je(o,a,e),l=je(o,a,t);return(i>0&&r<0||i<0&&r>0)&&(s>0&&l<0||s<0&&l>0)?!0:n?!!(i===0&&nr(e,o,t)||r===0&&nr(e,a,t)||s===0&&nr(o,e,a)||l===0&&nr(o,t,a)):!1}function nr(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function Px(e,t){const o=Math.min(e.x,t.x),a=Math.max(e.x,t.x),n=Math.min(e.y,t.y),i=Math.max(e.y,t.y);let r=e;do{const s=r.next;if(r.x>a&&s.x>a||r.x<o&&s.x<o||r.y>i&&s.y>i||r.y<n&&s.y<n){r=s;continue}if(r.i!==e.i&&s.i!==e.i&&r.i!==t.i&&s.i!==t.i&&xh(r,s,e,t))return!0;r=s}while(r!==e);return!1}function is(e,t){return je(e.prev,e,e.next)<0?je(e,t,e.next)>=0&&je(e,e.prev,t)>=0:je(e,t,e.prev)<0||je(e,e.next,t)<0}function Cx(e,t){let o=e,a=!1;const n=(e.x+t.x)/2,i=(e.y+t.y)/2;do{const r=o.next;o.y>i!=r.y>i&&n<(r.x-o.x)*(i-o.y)/(r.y-o.y)+o.x&&(a=!a),o=r}while(o!==e);return a}function yh(e,t){const o=b0(e.i,e.x,e.y),a=b0(t.i,t.x,t.y),n=e.next,i=t.prev;return e.next=t,t.prev=e,o.next=n,n.prev=o,a.next=o,o.prev=a,i.next=a,a.prev=i,a}function R2(e,t,o,a){const n=b0(e,t,o);return a?(n.next=a.next,n.prev=a,a.next.prev=n,a.next=n):(n.prev=n,n.next=n),n}function ss(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),g0&&wx(e.prev,e.next)}function b0(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function _x(e,t,o,a){let n=0;for(let i=t,r=o-a;i<o;i+=a)n+=(e[r]-e[i])*(e[i+1]+e[r+1]),r=i;return n}function Tx(e,t,o,a,n){function i(u,f,h,p,m,v,g){const x=u-p/2,y=u+p/2,w=f-m/2,b=f+m/2,M=h-v/2,k=h+v/2;for(const A of[x,y])t([A,w,M],[A,w,k],[A,b,k],[A,b,M],g);for(const A of[w,b])t([x,A,M],[y,A,M],[y,A,k],[x,A,k],g);for(const A of[M,k])o(x,y,w,b,A,g)}o(0,e,1.43,8.15,.095,3);for(let u=0;u<60;u++)i((u+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const u of[2.41,4.92,5.23,7.77])i(e*.5,u,.16,e,.095,.096,1);for(let u=0;u<12;u++){const f=3.12+u*6.82;for(const h of[-1,1])i(f+h*.31,4.85,.539,.442,6.56,.74,4);i(f,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[u,f]of[[7.5,14.4],[67.6,26.8]])i(u,5.24,1.19,f,.22,2.03,4),i(u,5.09,1.2,f-.05,.08,2,6),i(u,5.22,2.23,f,.139,.068,1);for(const[u,f,h,p]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((h+p)/2,u+1.01,f,p-h,.059,.063,1),i((h+p)/2,u+.14,f,p-h,.046,.048,1);for(let m=h;m<p;m+=1.46)i(m,u+.52,f,.033,1.04,.045,1)}const r={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},s=1.96,l=33.57,d=-4.15,c=27.8;i(c,l-.084,d-.16,11.86,.098,.128,1),i(c,l+.77,d-.22,11.86,.075,.075,1);for(const[u,f]of[..."PALACE"].entries()){const h=r[f],p=h.flat(),m=c+(2.5-u)*2.02+.76;i(m-.72,l+.44,d-.22,.075,1.15,.075,1);const v=([x,y],w)=>[m-s*x,l+s*y,w],g=dx(p.flat(),h.length>1?[h[0].length]:[]);for(const x of[d,d-.155]){const y=a(...v(p[0],x),5);for(const w of p.slice(1))a(...v(w,x),5);for(const w of g)n.push(y+w)}for(const x of h)x.forEach((y,w)=>{const b=x[(w+1)%x.length];t(v(y,d),v(b,d),v(b,d-.155),v(y,d-.155),5)})}}const E2=73,U2=962.57,Lx=1044.04;function Ix(){const e=[],t=[],o=[];function a(f,h,p,m){const v=U2+f;return e.push(743.07+(v-1004.25)*.06035+p,h,v-p*.06035),t.push(f,h,p,m),e.length/3-1}function n(f,h,p,m,v){const g=e.length/3;for(const x of[f,h,p,m])a(...x,v);o.push(g,g+1,g+2,g,g+2,g+3)}const i=Lx-U2,r=i/E2;function s(f,h,p,m,v,g){n([f,p,v],[f,m,v],[h,m,v],[h,p,v],g)}function l(f,h,p){n([0,f,.09],[i,f,.09],[i,f,h],[0,f,h],p)}for(let f=0;f<6;f++){const h=9.74+f*2.965,p=h-.89,m=h+.89;s(0,i,p,m,.09,0);for(let v=0;v<=E2;v++){const g=v*r;s(g-.041,g+.041,p,m,.162,1);for(const x of[g-.041,g+.041])n([x,p,.09],[x,m,.09],[x,m,.162],[x,p,.162],1)}for(const v of[p,m])l(v,.27,2),s(0,i,v-.034,v+.034,.273,1);s(0,i,m,f===5?26.59:p+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const f of[0,i])n([f,8.15,.04],[f,26.59,.04],[f,26.59,.27],[f,8.15,.27],2);Tx(i,n,s,a,o);const d=new Me;d.setIndex(o),d.setAttribute("position",new ge(e,3)),d.setAttribute("panel",new ge(t,4)),d.computeBoundingBox();const c=new B({uniforms:{daylight:U,...Za,...Cn,...de,waveTime:Ve},side:$e,vertexShader:`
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
   ${we}
   ${ye}
   ${Rl}
   ${vs}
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
}`}),u=new ue(d,c);return u.name="Palace · Eteläranta 10",u.layers.enable(1),u}const Fx=`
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
`;function Dx(){const e=[],t=[],o=[],a=[];let n=893;const i=()=>(n=n*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const d=(l+i())/16,c=(s+i())/16,u=.061+.055*i(),f=i()*6.283;for(let h=0;h<2;h++){const p=u*(1-h*.114),m=f+h*1.57,v=.106+.051*i(),g=.79+.36*i(),x=e.length/3,y=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((y+.5+.48*w)*.25,b),e.push(d,w,c),a.push(p,m,v,g);o.push(x,x+1,x+2,x+2,x+1,x+3)}}const r=new Me;return r.setAttribute("position",new ge(e,3)),r.setAttribute("blade",new ge(a,4)),r.setAttribute("uv",new ge(t,2)),r.setIndex(o),r}let q2,j2;function Rx(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const a=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*a(),l=a()*2-1,d=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),c=5+51*a(),u=1+a()*2;t.fillStyle="rgb("+Math.round(98+a()*157)+",0,0)",t.beginPath(),t.moveTo(s-u,96),t.quadraticCurveTo(s-u+l*8,c+18,d,c),t.quadraticCurveTo(s+u+l*8,c+18,s+u,96),t.fill()}const n=new ao(e);return n.premultiplyAlpha=!0,n}function wh(e,t){const{ground:o,grid:a}=e,i=e.compact?6:10,r=i+6;j2??(j2=Rx());const s=new B({uniforms:{daylight:U,waveTime:Ve,turf:{value:j2},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:$e,alphaToCoverage:!0,vertexShader:`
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
  `});q2??(q2=Dx());const l=new ze(q2,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let d,c;const u=(h,p)=>ip(a,h,p),f=new ce;return h=>{const p=h.position.x-l.position.x,m=h.position.z-l.position.z;if(p<-i||p>Fo+i||m<-i||m>Fo+i||Math.abs(h.position.y-u(p,m))>i+3){l.visible=!1;return}const v=Math.floor(p/2),g=Math.floor(m/2);if(v!==d||g!==c){d=v,c=g;let x=0;for(let y=v-r/2;y<v+r/2;y++)for(let w=g-r/2;w<g+r/2;w++){if(y<0||w<0||y>=608||w>=608||(y-v)**2+(w-g)**2>(i/2+2)**2)continue;const b=y*2,M=w*2,k=Math.floor((b+1)*768/Fo)+768*Math.floor((M+1)*768/Fo);t[k>>3]&1<<(k&7)&&(f.elements[0]=u(b,M),f.elements[1]=u(b+2,M),f.elements[2]=u(b,M+2),f.elements[3]=u(b+2,M+2),f.elements[4]=(y*71+w*937)%1021/1021,f.elements[5]=(y*581+w*43)%1031/1031,f.setPosition(b,0,M),l.setMatrixAt(x++,f))}l.count=x,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}let qr=0;const M0=new Map,z0=new Map,Fa=32,pn=1216/Fa,W2=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function bh(e,t,o){return[V2(e,t,6),V2(e,o,9)]}function Mh(e,t,o,a){qr++;const n=e.y*65536+e.x,[i,r]=a??bh(e,t,o);i?M0.set(n,i):M0.delete(n),r?z0.set(n,r):z0.delete(n)}function V2({x:e,y:t},o,a){if(!(o!=null&&o.length))return;const n=new Array(pn*pn),i=new Map,r=e*1216,s=t*1216;function l(c){var m;const u=Math.max(0,Math.floor((Math.min(c.a,c.u)-r-a)/Fa)),f=Math.min(pn-1,Math.floor((Math.max(c.a,c.u)-r+a)/Fa)),h=Math.max(0,Math.floor((Math.min(c.b,c.v)-s-a)/Fa)),p=Math.min(pn-1,Math.floor((Math.max(c.b,c.v)-s+a)/Fa));for(let v=h;v<=p;v++)for(let g=u;g<=f;g++)(n[m=v*pn+g]??(n[m]=[])).push(c)}function d(c,u,f,h){const p=W2(c,u);i.has(p)||i.set(p,[]);const m=Math.hypot(f-c,h-u);if(m<.1)return;const v={a:c,b:u,u:f,v:h,length:m,dx:(f-c)/m,dz:(h-u)/m};return i.get(p).push(v),v}for(let c=0;c<o.length;c+=4){const u=o[c]+1216*e,f=o[c+1]+1216*t,h=o[c+2]+1216*e,p=o[c+3]+1216*t,m=d(u,f,h,p);m&&(m.reverse=d(h,p,u,f),m.reverse.reverse=m,l(m))}for(const c of i.values())for(const u of c){let f=.59;for(const h of i.get(W2(u.u,u.v))||[]){const p=u.dx*h.dx+u.dz*h.dz;p>f&&(f=p,u.next=h)}}return{cells:n,left:r,top:s}}const k0=Array.from({length:4},()=>new Float64Array(2));function B2(e,t,o){for(let a=0;a<24&&t>e.length&&e.next;a++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const Sc=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),N2=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function ir(e,t,o,a){return o+t>=0?B2(e,t+o,k0[a]):B2(e.reverse,e.length-t-o,k0[a])}function Ex(e,t,o,a,n){const i=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!i)return;const r=i.cells[Math.floor((t.x-i.left)/Fa)+pn*Math.floor((t.z-i.top)/Fa)];if(!r)return;const s=t.angle*Math.PI/180,l=Math.sin(s),d=-Math.cos(s);let c=1/0,u,f;for(const w of r){const b=w.dx*l+w.dz*d;if(Math.abs(b)<.64)continue;const M=Math.min(w.length,Math.max(0,(t.x-w.a)*w.dx+(t.z-w.b)*w.dz)),k=w.a+M*w.dx,A=w.b+M*w.dz,z=(t.x-k)**2+(t.z-A)**2;if(z>(a?81:36))continue;const S=o?Math.min(a?26:5,Math.abs((k-o.x)*w.dz-(A-o.z)*w.dx)*(a?6:1.6)):0,P=z+12*(1-Math.abs(b))+S;P>=c||(c=P,u=b>0?w:w.reverse,f=b>0?M:w.length-M)}if(!u)return;const h=a?En/2:14,p=a?h/2:h/3,m=ir(u,f,h,0),v=ir(u,f,p,1),g=ir(u,f,-p,2),x=ir(u,f,-h,3),y=Sc(v,g);if(a){t.x=u.a+f*u.dx,t.z=u.b+f*u.dz;const w=Math.cos(y),b=Math.sin(y),M=(n==null?void 0:n.bends)??[0,0,0,0];for(let k=0;k<4;k++){const A=k0[k];M[k]=(A[0]-t.x)*w-(A[1]-t.z)*b}t.railOffsets=M}else{t.x=(v[0]+g[0])*.5,t.z=(v[1]+g[1])*.5;const w=(n==null?void 0:n.bends)??[0,0];w[0]=N2(Sc(m,v),y),w[1]=N2(Sc(g,x),y),t.hinges=w}return t.angle=(360-y*180/Math.PI)%360,n?(n.x=t.x,n.z=t.z,n):{x:t.x,z:t.z}}function Ux(e,t,o,a){const n=e.mode==="train",i=o>=e.lastTime&&o-e.lastTime<(n?5:4),r=e.railBuffer??(e.railBuffer={x:-0,z:-0,angle:-0,bends:n?[-0,-0,-0,-0]:[-0,-0],rawX:-0,rawZ:-0,rawAngle:-0,stable:!1,revision:qr,platforms:a});if(e.lastTime=o,i&&r.stable&&r.revision===qr&&r.platforms===a&&t.x===r.rawX&&t.z===r.rawZ&&t.angle===r.rawAngle){t.x=r.x,t.z=r.z,t.angle=r.angle,n?t.railOffsets=e.track?void 0:r.bends:t.hinges=r.bends;return}const s=r.x,l=r.z,d=e.track,c=i&&e.rail;r.rawX=t.x,r.rawZ=t.z,r.rawAngle=t.angle,r.revision=qr,r.platforms=a,n?(t.railOffsets=void 0,e.track=sp(t,a,i?e.track:void 0),e.track&&(r.x=t.x,r.z=t.z,e.rail=r)):t.hinges=void 0,e.track||(e.rail=Ex(n?z0:M0,t,c,n,r)),r.angle=t.angle,r.stable=!!(c&&e.rail&&d===e.track&&s===r.x&&l===r.z)}function qx(e){const t=[],r=u=>459.96-(u-110)*.0476;function s(u,f,h,p,m,v,g,x=0){const y=new On().setFromEuler(new Ya(0,.0475,x,"YXZ"));t.push([new ce().compose(new D(u,f,h),y,new D(p,m,v)),new De(g).convertLinearToSRGB()])}const l=82.5/40;for(let u=0;u<=40;u++){const f=110.35+u*l;if(s(f,34.71,r(f)+.99,.088,1.93,.11,11318711),u===40)break;const h=f+l/2;for(const p of[-1,1])s(h,35.04,r(h)+.99,Math.hypot(l,1.18),.063,.075,11318711,p*Math.atan2(1.18,l));s(f,34.18,r(f)+1.48,.11,.14,1.27,6186345)}for(const u of[34.45,35.65])s(151.6,u,r(151.6)+.99,82.64,.092,.125,11318711);for(const u of[133,169.5]){const f=u===133?43.9:28.6;s(u,34.73,r(u)+8,f,.15,.86,6186345);for(const h of[7.6,8.4]){s(u,35.46,r(u)+h,f,.04,.045,3356995);for(let p=-f/2;p<f/2;p+=2.5)s(u+p,34.8,r(u+p)+h,.044,1.42,.043,6186345)}}for(const[u,f,h,p,m]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(u,34.84,f,h+.35,1.11,p+.34,3356995),s(u,35.67,f,h,.92,p,11318711),s(u,36.16,f,h+.09,.07,p+.09,m?3356995:14277071);for(const v of[-1,1]){for(let g=0;g<6;g++)s(u+v*h*.5,35.41+.09*g,f,.046,.048,p-.16,6186345);s(u,36.22,f+v*(p*.5-.08),h,.055,.067,6186345)}if(m){for(let v=0;v<20;v++){const g=(v+.5)*Math.PI/10,x=.82*Math.cos(g),y=.82*Math.sin(g);s(u+x,36.26,f+y,.082,.14,.08,11318711)}for(let v=-6;v<=6;v++)s(u,36.22,f+v*.12,2*Math.sqrt(.62-(v*.12)**2),.034,.058,6186345)}else s(u,36.21,f,h,.052,.044,6186345)}const d=new to;d.setAttribute("part",new G0(new Uint8Array(d.attributes.position.count).fill(6),1));const c=new ze(d,e,t.length);return t.forEach(([u,f],h)=>{c.setMatrixAt(h,u),c.setColorAt(h,f)}),c.layers.enable(1),c.computeBoundingSphere(),c}function ba(e,t,o,a,n){const i=new to(t,a-o,n).translate(0,(a+o)/2,0);return i.setAttribute("part",new G0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const zh=[Si([ba(0,1.42,-.07,.06,.92),ba(1,1.32,.06,.21,.82)]),Si([ba(0,2.1,-.08,.14,1.28),ba(2,1.96,.14,1.02,1.16),ba(3,2,1.02,1.09,1.19)]),Si([ba(4,.64,-.42,.84,.56),ba(5,.78,.84,.94,.72)])],kh=new B({uniforms:{daylight:U,...de},vertexShader:`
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
   ${we}
   ${ye}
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
}`});function jx(){return qx(kh)}function Wx(e,t){const o=new ze(zh[t],kh,e.length),a=new ce;for(let s=0;s<e.length;s++){const[l,d,c,u,f,h,,p]=e[s],m=Math.cos(u)*p,v=Math.sin(u)*p,g=t===2?0:f*m+h*v,x=t===2?0:h*m-f*v;a.set(m,0,-v,l,g,p,x,d,v,0,m,c,0,0,0,1),o.setMatrixAt(s,a)}o.layers.enable(1),o.computeBoundingSphere();const{center:n,radius:i}=o.boundingSphere,r=new Ll;return r.position.copy(n),o.position.copy(n).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new Ht,i+780,.03),r}async function Vx(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const a=await be("/roofs/"+e.key+".json",{signal:t.signal});if(!a.ok)throw Error(a.status);const n=await a.json();if(t.signal.aborted)return;for(let i=0;i<zh.length;i++){const r=n.filter(([l,,d,,,,c])=>c===i&&!(e.copper&&l>175&&l<180&&d>457&&d<463));if(!r.length)continue;const s=Wx(r,i);e.group.add(s),o.groups.push(s)}da()}catch(a){t.signal.aborted||console.warn("Roof details unavailable",a)}}function Bx(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,da()}}const Sh=new Pt,Nx=new B({uniforms:{daylight:U,viewport:{value:Sh}},transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0,vertexShader:`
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
}`});function $x(e,t){if(!(t!=null&&t.length))return;const o=new Il;o.setAttribute("position",new ge([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const a=new Rn(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new We(a,3,0)),o.setAttribute("endPoint",new We(a,3,3)),o.setAttribute("gauge",new We(a,2,6)),o.boundingSphere=new Oe(new D(608,55,608),870);const n=new ue(o,Nx);n.position.set(e.x*1216,0,e.y*1216),n.onBeforeRender=i=>i.getDrawingBufferSize(Sh),n.visible=!1,e.group.add(n),e.wires=n}function Ox(e,t){const o=[],a=[];function n(d,c,u,f,h){for(const p of[d,c,u,d,u,f])o.push(...p),a.push(h)}function i(d,c,u,f,h){const p=(v,g,x)=>[d+v*h+x*f,c+g,u-v*f+x*h];function m(v,g,x,y,w,b,M,k=0){const A=oe=>p(v+(oe&1?y:-y)*.5,g+(oe&2?w:-w)*.5+(oe&4?k:-k)*.5,x+(oe&4?b:-b)*.5),z=A(0),S=A(1),P=A(2),_=A(3),C=A(4),T=A(5),R=A(6),N=A(7);n(z,P,_,S,M),n(C,T,N,R,M),n(P,R,N,_,M),n(z,S,T,C,M),n(z,C,R,P,M),n(S,_,N,T,M)}return{pt:p,box:m}}for(const{ux:d,uz:c,stop:u}of e){if(!u)continue;const{x:f,z:h,tail:p}=u,m=t(f,h),{box:v,pt:g}=i(f,m,h,d,c);for(const x of[-1,1]){const y=x*.762;for(let w=-12;w<p;w+=4){const b=Math.min(w+4,p),M=S=>{const[P,,_]=g(y,0,S);return t(P,_)-m},k=M(w),A=M(b),z=(k+A)/2;v(y,z+.017,(w+b)/2,.083,.15,b-w,1,A-k),v(y,z+.102,(w+b)/2,.073,.035,b-w,2,A-k)}v(y,.18,2.25,.25,.19,4.14,3),v(y,.33,2.25,.165,.22,4.08,4),v(y,.85,.58,.21,1.08,.29,4),v(y,1.35,1.14,.2,.17,1.43,4),v(y,.874,2.57,.196,.24,2.26,4,-.92),v(y,.86,1.63,.153,.18,1.71,4,.86),v(y,.5,3.8,.26,.23,.49,4);for(const w of[.47,1.15,2.4,3.45,4.04])v(y,.229,w,.34,.23,.149,3),v(y+x*.176,.25,w,.034,.074,.079,2);v(y,1.105,.255,.47,.48,.29,1),v(y,1.105,.114,.52,.52,.15,3),v(y,1.1,.022,.49,.49,.044,0)}for(const x of[.55,1.67,3.84])v(0,x>2?.48:1.32,x,1.53,.174,.159,4);v(0,1.082,.524,2.3,.345,.216,4),v(0,1.107,.388,.79,.292,.061,3),v(0,1.107,.348,.68,.193,.038,5);for(const x of[-1,1])v(x*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,kp-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let d=0;d<5;d++){const c=d===0?.032:-12.54-(d-1)*15.96;s(c,10.15,18.54,.8,.68,37.05,7);for(const u of[1.05,13.54,26.03,36.4])s(c,6.95,u,.56,6.99,.64,7),s(c,4.86,u,.62,1.25,.7,3),s(c,5.46,u,.625,.102,.706,4),s(c,9.71,u,.87,.49,.94,7)}for(let d=0;d<8;d++){const c=-4.63-d*8;for(let u=0;u<6;u++){const f=3.12+u*6.04;s(c,10.28,f,.37,.28,3.66,3),s(c,10.108,f,.28,.09,3.55,10)}}for(let d=0;d<6;d++)s(-32,9.85,1.14+6.04*d,64,.31,.22,3);const l=new Me;return l.setAttribute("position",new ge(o,3)),l.setAttribute("finish",new G0(a,1)),l}function Gx(e,t,o=Ox(e,H)){const a=new B({uniforms:{daylight:U,grain:t,...de},side:$e,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
uniform bool daylight;
uniform sampler2D grain;
flat varying float kind;
varying vec3 p;
    ${we}
    ${ye}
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
}`}),n=new ue(o,a);return n.name="Central station track ends",n.layers.enable(1),n}let ci;const Ah={value:null},Ph={value:!1};let $2=!1;function Hx(e,t,o){m1(),!($2||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&($2=!0,ha("/ravintola.jpg",!0,a=>{Ah.value=a,Ph.value=!0}))}function Xx(){if(ci)return ci;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return ci=new ao(e),ci.anisotropy=4,ci}function Ac({index:e,attributes:t,center:o,radius:a}){const n=new Me;for(const[i,{array:r,itemSize:s}]of Object.entries(t))n.setAttribute(i,new fe(r,s));return e&&n.setIndex(new fe(e,1)),n.boundingSphere=new Oe(new D().fromArray(o),a),n}function Ch(e,t,o,a){e.concourse=o.map((i,r)=>{const s=r===1,l=Ac(i),d=new B({uniforms:{daylight:U,...de,hands:dv,minerals:Ru,...Za,granitePhoto:Ah,graniteReady:Ph,signs:{value:Xx()},finishes:{value:i.palette}},transparent:s,depthWrite:!s,vertexShader:`
uniform vec4 finishes[64];
attribute float surfaceId;
varying vec2 plate;varying vec4 tint;varying vec3 N,P;
void main(){vec4 pigment=finishes[int(surfaceId)];plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${we}
 ${vs}
${ye}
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
gl_FragColor=vec4(airlight(eye,c),${s?".43":"1."});}`}),c=new ue(l,d);return r===2&&(e.entrance=c),s||(c.layers.enable(1),gs(c,i.boxes,r===2?Hx:m1,!0)),e.group.add(c),c});const n=Gx(t,e.ground.material.uniforms.grain,Ac(a.ends));e.trackEnds=n,e.group.add(n),e.concourse.push(n),I5(e,H,a.entries.map(i=>i.map(Ac)))}const O2=[2558.06,2825.84],Yx=Math.atan2(.0609,.99814),Zx=`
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
#endif`;function Kx(){const e=[],t=[];function o(r,s,l,d,c){for(const u of[r,s,l,r,l,d])e.push(...u),t.push(c)}const a=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);a.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}a.push([2.45,1.58,1,0]);for(let r=1;r<a.length;r++){const s=(c,u,f)=>{const[h,p,m,v]=a[c];return[h+m*u,p+v*u,f]},l=r-1,d=r;o(s(l,0,6.8),s(d,0,6.8),s(d,0,19.18),s(l,0,19.18),0);for(const[c,u]of[[6.8,-1],[19.18,1]]){const f=c+u*.27;o(s(l,0,c),s(d,0,c),s(d,0,f),s(l,0,f),1),o(s(l,0,f),s(d,0,f),s(d,.47,f),s(l,.47,f),r%2===0?2:1),o(s(l,.47,f),s(d,.47,f),s(d,.47,c-u*.08),s(l,.47,c-u*.08),1)}}const n=new Me;n.setAttribute("position",new ge(e,3)),n.setAttribute("tone",new ge(t,1));const i=new ue(n,new B({uniforms:{daylight:U,...de},side:$e,vertexShader:`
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
    ${ye}
    ${we}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
float deep=min(1.,abs(local.z-13.)/6.);
vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`}));return i.position.set(O2[0],0,O2[1]),i.rotation.y=-Yx,i.layers.enable(1),i.layers.enable(2),i}const G2=[2622.58,2941.96],Qx=Math.atan2(.475,.88),Jx=`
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
#endif`;function e6(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function t6(){const e=[];function n(c,u,f,h,p,m=0){const v=c.index?c.toNonIndexed():c;v.translate(u,f,h);const g=v.attributes.position.count,x=new Float32Array(g*4),y=new De(p).convertLinearToSRGB();for(let w=0;w<g;w++)x.set([y.r,y.g,y.b,m],4*w);v.setAttribute("finish",new fe(x,4)),e.push(v)}function i(c,u,f,h,p,m=0,v=32){n(new Fn(u,c,h-f,v),0,(h+f)/2,0,p,m)}for(const[c,u,f,h]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])n(new to(u,f,u-.08),-.04,c,.1,h);for(let c=0;c<4;c++){const u=c*Math.PI/2,f=(p,m)=>[Math.sin(u)*p-.04,m,Math.cos(u)*p+.1],h=new N1(1.33,.11,6,40).rotateY(u);n(h,...f(6.095,39.85),13945534);for(const p of[0,Math.PI/2])n(new to(2.36,.071,.056).rotateZ(p).rotateY(u),...f(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let c=0;c<16;c++){const u=c*Math.PI/8;for(const[f,h,p,m]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])n(new Fn(m,m,p,6),f*Math.sin(u),h+p/2,f*Math.cos(u),3425863)}for(const c of[53.53,54.04])n(new N1(1.55,.026,5,32).rotateX(Math.PI/2),0,c,0,3425863);const r=new Ht;r.position.set(G2[0],0,G2[1]),r.rotation.y=-Qx;const s={value:0},l=new ue(Si(e),new B({uniforms:{daylight:U,...de,lamp:s},vertexShader:`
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
    ${ye}
    ${we}
void main(){
vec3 n=normalize(N), eye=cameraPosition-p;
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const d=new ue(new Ot(1,1),new B({uniforms:{lamp:s,daylight:U},depthWrite:!1,transparent:!0,blending:O0,vertexShader:`varying vec2 v;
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
}`}));return d.position.y=54,d.layers.enable(2),r.add(d),l.onBeforeRender=()=>{s.value=e6(Ve.value)?1:0},r.release=()=>{for(const c of r.children)c.geometry.dispose(),c.material.dispose();r.removeFromParent()},r}const H2=1/(.883**2+.469**2),Ma=10266285,Xo=13949146,fi=3621709,X2=9868431;function o6(){const e=[];function t(n,i,r,s,l,d,c,u=0,f=0,h=0){const p=new On().setFromEuler(new Ya(0,-Math.atan2(.469,.883)-u,f,"YXZ")),m=new ce().compose(new D(-1357+(.883*n-.469*r)*H2,i,2730+(.469*n+.883*r)*H2),p,new D(s,l,d));e.push({mat:m,color:c,emit:h})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let n=1;n<o.length;n++){let p=function(v,g,x,y,w,b,M,k=0,A=0){t(i+(l-i)*v-Math.sin(u)*x,g,r+(d-r)*v+Math.cos(u)*x,y,w,b,M,u,k,A)};const[i,r,s]=o[n-1],[l,d,c]=o[n],u=Math.atan2(d-r,l-i),f=Math.hypot(l-i,d-r),h=Math.round(f/1.56);p(.5,11.67,.04,f,.33,.41,fi),p(.5,11.91,.16,f,.14,.21,Xo);const m=Math.atan2(c-s,f);p(.5,(s+c)/2-.32,.1,Math.hypot(f,c-s),.57,.3,Ma,m),p(.5,(s+c)/2-.63,.18,Math.hypot(f,c-s),.058,.09,Xo,m,1);for(let v=0;v<h;v++){const g=v/h,x=s+(c-s)*g;p(g,(x+11.62)/2,.035,.063,x-11.62,.145,fi),v%4===0&&p(g,(x+11.7)/2,.158,.104,x-11.7,.22,Ma)}if(n===1||n===4)for(const v of[.18,.55,.88])p(v,6.45,-3,.82,10.48,1.08,X2),p(v,11.18,-3,1.38,.96,2.1,fi),p(v,3.06,-3,1.09,1.12,1.37,X2),p(v,3.72,-3,.93,.27,1.16,15181359)}const a=(n,i,r,s,l,d,c=.18,u=0)=>t(10.415+n,i,-64.64+.00234*n-c,r,s,l,d,.00234,0,u);for(let n=-9;n<=9;n++)a(n*1.55,11.3,.085,16.35,.18,n%3===0?Ma:fi,.088),n%3===0&&a(n*1.55,15.28,.14,8.48,.36,Xo,.24);for(const n of[6.65,10.8,15.2,19.49])a(0,n,29.88,.124,.23,Ma,.12);a(0,11.38,29.94,1.15,.42,7424050,.24);for(let n=-95;n<=95;n++)a(n*.155,11.38,.129,1.12,.055,n%3?11500626:11633755,.474);a(0,10.84,29.92,.057,.086,Xo,.49,1),a(0,19.6,30.2,.23,.44,Xo,.16);for(const n of[-9.3,-3.1,3.1,9.3]){a(n,6.23,4.76,.64,1.26,fi,.72),a(n,5.92,4.54,.08,.23,Xo,1.2,1),a(n,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])a(n+i*2.25,4.48,.14,3.08,1.25,Ma,.72),a(n+i*.045,4.48,.075,2.92,.122,Ma,.33),a(n+i*1.12,3.34,2.19,.24,.135,Ma,.33),a(n+i*1.12,4.44,2.19,.078,.135,Xo,.33),a(n+i*.17,4.4,.046,.64,.077,Xo,.44)}return e}function a6(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new ao(e);return o.anisotropy=4,o}function n6(e=a6()){const t=o6(),o=new to;o.setAttribute("emit",new bt(Float32Array.from(t,i=>i.emit),1));const a=new B({uniforms:{daylight:U,signMap:{value:e},...de},vertexShader:`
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
    ${we}
    ${ye}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});a.addEventListener("dispose",()=>e.dispose());const n=new ze(o,a,t.length);return t.forEach(({mat:i,color:r},s)=>{n.setMatrixAt(s,i),n.setColorAt(s,new De(r).convertLinearToSRGB())}),n.computeBoundingSphere(),n.layers.enable(1),n.layers.enable(2),n}const i6=`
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
`;function s6(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new Il,o=new Rn(e,8);t.setAttribute("aperture",new We(o,4,0)),t.setAttribute("radiance",new We(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const a=new _t().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=a.expandByScalar(16).getBoundingSphere(new Oe);const n={value:1},i=new B({uniforms:{height:n,daylight:U},transparent:!0,depthWrite:!1,blending:O0,vertexShader:`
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
}`}),r=new ue(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new zt;return r.onBeforeRender=l=>{n.value=l.getCurrentViewport(s).w},r}function r6(e){if(e.nightWindows&&(e.nightWindows.visible=!U.value),U.value||e.nightJob)return;const t=e.nightJob=new AbortController;be("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let a=new Float32Array(o);if(e.key==="9327-4742"&&(a=Pd(a,0)),!a.length)return;const n=s6(a);n.visible=!U.value,e.nightWindows=n,e.group.add(n)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function l6(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function c6(e){const t=[],o=[],a=[],n=[],i=e(219.56,399.54),r=new to,s=new Fn(.5,.5,1,12),l=.05786,d=l+Math.PI/4,c=new D,u=new D,f=new Ya;let h=l;function p(x,y,w,b,M,k,A,z,S=0){const P=Math.cos(h),_=Math.sin(h),C=219.56+y*P+b*_,T=399.54+b*P-y*_;f.set(S,h,0,"YXZ");for(const R of x.index.array)c.fromBufferAttribute(x.attributes.position,R),c.set(c.x*M,c.y*k,c.z*A).applyEuler(f),u.fromBufferAttribute(x.attributes.normal,R).applyEuler(f),t.push(c.x+C,c.y+i+w,c.z+T),o.push(u.x,u.y,u.z),a.push(x.attributes.uv.getX(R),x.attributes.uv.getY(R)),n.push(z)}const m=(...x)=>p(r,...x),v=5.98-i;m(0,v-.073,0,7.92,.055,7.92,2);for(let x=0;x<4;x++){h=l+Math.PI/2*x,m(0,v-.147,3.951,8,.296,.113,0),m(0,v-.017,3.955,8,.032,.144,1),m(3.84,(v-.61)/2,3.84,.186,v+.39,.186,0),m(3.85,.106,3.85,.254,.49,.254,1),p(s,3.663,v/2-.13,3.755,.119,v+.23,.119,1);for(const y of[.26,1.58,2.77])m(3.715,y,3.76,.241,.038,.15,0);m(0,v-.23,.094,7.83,.21,.174,0);for(let y=1;y<=5;y++)m(y*.657,v-.102,1.968,.039,.096,3.91,0);m(0,v-.264,2.855,4.35,.055,.046,1)}for(let x=0;x<4;x++){h=l+x*Math.PI/2;for(const y of[-1.724,1.724])m(y,v-.182,2.855,.018,.162,.018,0);m(0,v-.296,2.855,4.35,.014,.025,0)}h=d,m(0,1.228,0,2.648,2.45,2.19,3),m(0,.026,0,2.55,.305,2.14,0),m(0,2.487,0,2.75,.102,2.28,1),m(0,2.56,0,2.77,.061,2.31,0);for(const[x,y,w,b,M]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const k=new Ot,A=k.attributes.uv;for(let z=0;z<4;z++){const S=A.getY(z),P=A.getX(z);A.setXY(z,(304+P*641)/1200,1-(w+(b-w)*S)/900)}p(k,0,(x+y)/2,M,2.612,y-x,1,x===.126?4:5)}for(const x of[-1.322,1.322]){for(const y of[-1.086,1.108])m(x,1.317,y,.041,2.49,.044,1);for(let y=0;y<9;y++)m(x,1.29,-.953+y*.225,.019,2.27,.015,0)}for(const x of[-.429,.429])m(x,1.44,1.135,.045,.65,.051,0),m(x,.99,1.146,.025,.225,.039,1);for(const x of[.111,1.765,2.54])m(0,x,1.132,2.686,.032,.048,1);m(0,1.107,1.238,2.776,.046,.33,1),m(0,1.082,1.365,2.778,.028,.049,0);for(const x of[-.707,.707])m(x,2.588,1.186,1.41,.066,.094,1),m(x,2.574,1.209,1.31,.048,.077,6);for(const x of[-1.1,1.1])m(x,2.727,1.12,.041,.225,.041,1);p(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),m(0,1.141,-1.099,1.054,2.19,.047,0),m(0,1.141,-1.13,.97,2.128,.035,3);for(let x=0;x<13;x++)m(.07,1.59+x*.029,-1.156,.516,.019,.036,0);for(const x of[-1.06,0,1.06])m(1.369,2.734,x,.035,.15,.043,0);h=l,p(s,3.172,.414,3.657,.549,1.063,.549,1),p(s,3.172,.943,3.657,.561,.078,.561,0),p(s,3.172,.984,3.657,.432,.017,.432,7);const g=new Me;for(const[x,y,w]of[["position",t,3],["normal",o,3],["uv",a,2],["kind",n,1]])g.setAttribute(x,new ge(y,w));return g}function f6(e){const t={value:null},o={value:!1},a=new B({uniforms:{daylight:U,...de,grain:e,picture:t,ready:o},vertexShader:`
attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
varying float id;varying vec3 world,n;varying vec2 st;
uniform bool daylight,ready;
uniform sampler2D picture,grain;
   ${ye}
   ${we}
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
}`}),n=new ue(c6(H),a);n.layers.enable(1);let i;return n.updatePhoto=()=>{i??(i=ha("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},n.release=()=>{i==null||i.dispose(),n.geometry.dispose(),a.dispose()},n}const d6=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function u6(e={value:null}){const t=[],o=[],a=[];for(const[s,l,d,c,u]of d6){let m=function(x,y,w,b,M){const k=t.length/3;for(const[A,z,S,P=0,_=0]of[x,y,w,b])t.push(s+A*h-S*p,z,l+A*p+S*h),o.push(P,_,M,A);a.push(k,k+1,k+2,k,k+2,k+3)},v=function(x,y,w,b,M,k){m([x,w,M,0,0],[y,w,M,1,0],[y,b,M,1,1],[x,b,M,0,1],k)},g=function(x,y,w,b,M,k=1,A=.162){v(x,y,w,b,M,k);for(const z of[x,y])m([z,w,A],[z,b,A],[z,b,M],[z,w,M],k);for(const z of[w,b])m([x,z,A],[y,z,A],[y,z,M],[x,z,M],k);A>.19&&v(x,y,w,b,A,k)};const f=Math.hypot(c-l,d-s),h=(d-s)/f,p=(c-l)/f;g(0,f,1.66,19.09,.166,0,-.08);for(const[x,y,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])g(0,f,x,y,w,b);for(let x=0;x<f-.52;x+=.57)g(x,x+.15,17.92,18.82,.38,1,.313);if(u.length>1){const x=s<850?.194:f-.194;g(x-.062,x+.062,2.51,17.92,.47,5,.329);for(let y=3;y<17.5;y+=2.38)g(x-.087,x+.087,y,y+.056,.494,2,.294)}for(const x of u){const y=x/16,w=u.length===1,b=x===39||x===239;for(const[M,k]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const A=M===11.03;if(M===6.51&&w)continue;const z=b&&M===6.51?7.53:M;v(y-.65,y+.65,z,k,.192,3);for(const S of[-1,1]){const P=y+S*.705;g(P-.075,P+.075,z-.06,k+.085,.315),A&&g(P-.055,P+.055,z-.44,z-.08,.37)}if(g(y-.65,y+.65,k,k+.083,.315),g(y-.809,y+.809,z-.137,z,.391),A&&(g(y-.903,y+.903,k+.12,k+.25,.421),g(y-.969,y+.969,k+.25,k+.34,.501),b||w))for(const S of[-1,1]){const P=y+S*.99;m([P,k+.32,.42],[y,k+.89,.42],[y,k+1.02,.42],[P,k+.45,.42],1)}}if(w||b){const M=w?1.27:.723,k=w?6.97:4.99;v(y-M,y+M,2.1,k,.293,4);for(const A of[-1,1]){const z=y+A*.124;g(z-.028,z+.028,3.54,3.91,.37,8,.296);const S=y+A*(M+.15);g(S-.135,S+.135,2.17,k+.16,.48),g(S-.21,S+.21,k-.13,k+.18,.567)}if(g(y-M-.43,y+M+.43,k+.18,k+.41,.62),w){for(const A of[-1,1]){const z=y+A*1.52;g(z-.116,z+.116,2.33,6.83,2.488,2,2.256),g(z-.178,z+.178,2.2,3.012,2.55,1,2.19)}for(const A of[-1,1]){const z=y+A*1.859;m([z,7.165,2.74],[z,7.165,.24],[z,8.295,.24],[z,7.747,1.49],5)}g(y-1.83,y+1.83,6.83,7.17,2.74,5,.24),m([y-1.88,7.17,2.74],[y+1.88,7.17,2.74],[y+1.88,8.295,.24],[y-1.88,8.295,.24],5),g(y-.051,y+.051,18.9,27.34,0,1,-.101);for(let A=0;A<24;A++){const z=(S,P)=>[y+S*.143,24.93+P*2.15,0,S/24,P];m(z(A,0),z(A+1,0),z(A+1,1),z(A,1),6)}}}else v(y-.532,y+.532,3.065,3.84,.236,7),g(y-.61,y+.61,3.84,3.93,.273)}}const n=new Me;n.setIndex(a),n.setAttribute("position",new ge(t,3)),n.setAttribute("panel",new ge(o,4));const i=new B({uniforms:{grain:e,daylight:U,...Cn,...de,waveTime:Ve},side:$e,vertexShader:`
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
  ${we}
  ${Rl}
  ${ye}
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
}`}),r=new ue(n,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}const h6=`
varying vec3 world,faceNormal;
varying vec2 st;
void main(){
world=position;faceNormal=normal;
st=uv;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,p6=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,copperRoof,grain;
${Vd}
uniform vec2 origin;
uniform bool daylight;
varying vec3 world,faceNormal;
varying vec2 st;
${we}
${ye}
${xs}
${rx}
${i6}
${Jx}
${Zx}
#ifdef WEST_OFFICES
${Sp}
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
vec2 tile=plane/vec2(23.,20.);
if(fitted){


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


vec4 face=vec4(0.);
if(vertical>0.)face=textureGrad(facades,(offset+.015+.97*fract(tile))*.5,dx*.485,dy*.485);
lamp=face.a*vertical;
float warm=smoothstep(.22,.49,face.r-face.b)*smoothstep(.32,.54,face.g);
vec3 facade=daylight?mix(face.rgb*1.12+.085,vec3(.25,.36,.44),max(face.a,warm*.92)):face.rgb;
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
}`;function z1(e){const t=new qt(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function m6(e,t,o,a){if(!t)return;let n=0;for(const i of e){if(await Ze(a&&i.small?48:125),!o())return;i.photo??(i.photo=z1(i.bitmap)),t.initTexture(i.photo),a==null||a(n++)}}function S0(e,t){const o=["grill","palace","frontage","lattice"][t];if(e[o])return;const a=e.ground.material.uniforms.grain,n=[f6,Ix,u6,jx][t](a);return e[o]=n,e.group.add(n),n}function jr(e,t,o,a){if(e.key==="9327-4742"&&(e.copper=ha("/roofs/kaivokatu.jpg",!1,null,8),!e.bindings))for(let n=0;n<4;n++)S0(e,n);e.key==="9325-4744"&&(e.terminalFrame=n6(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=Kx(),e.group.add(e.jetty),e.church=t6(),e.group.add(e.church));for(const n of t)n.photo??(n.photo=z1(n.bitmap));e.city=t.map(({vertices:n,indices:i,boxes:r,blob:s,small:l,normals:d,min:c,max:u,center:f,radius:h,photo:p},m)=>{const v=new Me;v.setIndex(new fe(i,1)),v.setDrawRange(0,i.length);const g=new Tl(n,5);v.setAttribute("position",new We(g,3,0)),v.setAttribute("uv",new We(g,2,3)),v.setAttribute("normal",new fe(d,4,!0)),v.boundingBox=new _t(new D(...c),new D(...u)),v.boundingSphere=new Oe(new D(...f),h);const x=new B({defines:e.key==="9327-4742"?{WEST_OFFICES:1}:e.church?{SUOMENLINNA:1}:/^932[56]-474[34]$/.test(e.key)?{WEST_TERMINAL:1}:{},vertexShader:h6,fragmentShader:p6,side:$e,uniforms:{daylight:U,...Ka,...de,...sx,roofLimit:{value:u[1]},photo:{value:p},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:a},aerial:e.ground.material.uniforms.aerial,patches:e.ground.material.uniforms.patches,pageTable:e.ground.material.uniforms.pageTable,resident:e.ground.material.uniforms.resident,horizon:{value:o},origin:{value:new Pt(e.x*1216,e.y*1216)}}}),y=new ue(v,x);return y.layers.enable(1),gs(y,r,void 0,!0),y.userData.source=s,l&&(y.userData.upgrade="/city/base/"+e.key+"-"+m+".webp"),y.userData.original="/city/"+e.key+"-"+m+".webp",e.group.add(y),y})}function _h(e){var t,o,a;l6(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),Kd(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const n of e.city||[]){(a=n.userData.fetch)==null||a.abort(),n.userData.source=null,n.userData.full=null;const i=n.material.uniforms.photo.value;i.image.close(),i.dispose(),n.geometry.dispose(),n.material.dispose()}}let Pc=0;function v6(e,t,o,a,n,i,r,s){if(!e.city)return;Eg(e,r,n,s),r6(e),e.grill&&Math.hypot(t-219.56,o-399.54,a)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,a)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,a)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,a)<1200),e.lattice&&(e.lattice.visible=a<590&&Math.hypot(t-152,o-463)<575),Xm(e,t,o,a,n,i,r);const l=e.compact?1024:2048;for(const d of e.city){if(Pc>=2)return;const{min:c,max:u}=d.geometry.boundingBox,f=Math.hypot(Math.max(c.x-t,t-u.x,0),Math.max(c.z-o,o-u.z,0),a*.6),h=d.material.uniforms.photo,p=f<440?l:f>690?l/2:h.value.image.width;if(p<h.value.image.width&&a>720&&Math.max(c.x-t,t-u.x,c.z-o,o-u.z)<440&&ql())continue;const m=d.userData;if(m.loading||p===h.value.image.width||!m.source)continue;m.loading=!0,Pc++;const v=p===1024&&m.upgrade?be(m.upgrade,{signal:(m.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}).then(g=>(m.source&&(m.source=g,m.upgrade=null),g)):p<=1024?m.source:m.full??(m.full=be(m.original,{signal:(m.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}));Promise.resolve(v).then(g=>jo(g,{resizeWidth:p,resizeQuality:"high"})).then(async g=>{if(await Ze(),!m.source){g.close();return}const x=z1(g);if(r&&g.width>=2048&&!await Nd(r,x,m.fetch.signal,()=>!!m.source))return;const y=h.value;h.value=x,y.image.close(),y.dispose()}).catch(()=>{m.source=null}).finally(()=>{Pc--,m.loading=!1})}}const Cc=new Yt,g6=new ce,Y2=new D,x6=24;function y6(e){const t=new Yt,o=new D;let a;function n(r,s){if(s){if(Cc.setFromProjectionMatrix(g6.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),a&&o.distanceToSquared(r.position)<40**2){let d=0;for(;d<6;d++){const c=Cc.planes[d],u=t.planes[d];if(c.distanceToPoint(o)-u.distanceToPoint(o)+(e+40)*c.normal.distanceTo(u.normal)>=x6)break}if(d===6)return!1}t.copy(Cc),o.copy(r.position)}const l=a!==s||s;return a=s,l}function i(r,s,l){if(!a)return!1;Y2.set(r,s,l);for(let d=0;d<6;d++)if(t.planes[d].distanceToPoint(Y2)<-57)return!0;return!1}return{refresh:n,outside:i}}const Z2=new Yt,w6=new ce,sr=new D,mn=6,K2=1216/mn;function b6(e,t,o,a){const n=new Uint8Array(e.count),i=new Array(mn*mn),r=e.instanceMatrix;for(let h=0;h<e.count;h++){sr.fromArray(r.array,16*h+12);const p=Math.max(0,Math.min(mn-1,Math.floor((sr.x+608)/K2))),m=Math.max(0,Math.min(mn-1,Math.floor((sr.z+608)/K2))),v=n[h]=p+mn*m;(i[v]??(i[v]=new _t)).expandByPoint(sr.add(t))}for(const h of i)h==null||h.expandByScalar(32);const s=new Uint8Array(i.length);a.instanceMatrix=o.instanceMatrix,a.instanceColor=o.instanceColor;let l=-1;a.boundingSphere=e.boundingSphere,a.onBeforeRender=e.onBeforeRender,a.visible=!1,a.count=0;let d=-1;function c(h){h.clearUpdateRanges(),h.addUpdateRange(0,a.count*h.itemSize),h.needsUpdate=!0}function u(h){return new bt(new Float32Array(e.count*h.itemSize),h.itemSize).setUsage(kt)}function f(h,p=!1){Z2.setFromProjectionMatrix(w6.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let m=l!==a.instanceMatrix.version,v=!0,g=!1;for(let y=0;y<i.length;y++){const w=i[y];if(!w)continue;const b=Z2.intersectsBox(w)&&w.distanceToPoint(h.position)<1601;b?g=!0:v=!1,s[y]!==+b&&(m=!0),s[y]=+b}if(e.visible=v,a.visible=g&&!v,!a.visible||(p&&a.instanceMatrix===o.instanceMatrix&&(a.instanceMatrix=u(r),a.instanceColor=u(e.instanceColor),m=!0),!m&&d===e.instanceColor.version))return;d=e.instanceColor.version;let x=0;for(let y=0;y<n.length;y++)s[n[y]]&&(m&&a.instanceMatrix.copyAt(x,r,y),a.instanceColor.copyAt(x++,e.instanceColor,y));a.count=x,m&&c(a.instanceMatrix),l=a.instanceMatrix.version,c(a.instanceColor)}return{partial:a,update:f}}function M6(){const e=[],t=[],o=[],a=[],n=new D(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(f,h,p,m){e.push(f.x,f.y,f.z),t.push(h.x,h.y,h.z),o.push(p,m)}function l(f,h){let p=new D(0,0,1),m=0;for(let v=0;v<f.length;v++){const[g,x]=f[v],y=f[Math.min(f.length-1,v+1)][0].clone().sub(f[Math.max(0,v-1)][0]).normalize();p.addScaledVector(y,-p.dot(y)).normalize();const w=y.clone().cross(p);v&&(m+=g.distanceTo(f[v-1][0]));const b=e.length/3;for(let M=0;M<=h;M++){const k=2*Math.PI*M/h,A=p.clone().multiplyScalar(Math.cos(k)).addScaledVector(w,Math.sin(k)),z=f===c?[.083,.062,.015][v]??0:0,S=5*k+.48*Math.sin(2*k)+.22*v,P=.5+.5*Math.cos(S),_=x*(1+.095*Math.sin(3*k+.42*v))+z*P*P,C=A.clone();if(z){const T=z*P*Math.sin(S)*3/_;C.addScaledVector(p,-Math.sin(k)*T).addScaledVector(w,Math.cos(k)*T).addScaledVector(y,.23+.31*P).normalize()}if(s(g.clone().addScaledVector(A,_),C,-2+M/h,m*1.6),M&&v){const T=b+M,R=T-h-1;a.push(R-1,R,T,T,T-1,R-1)}}}}function d(f,h,p,m){const v=e.length/3,g=h.clone().sub(f).normalize(),x=g.clone().cross(n).normalize().applyAxisAngle(g,m);for(const y of[0,.5,1]){const w=f.clone().lerp(h,y);w.y+=.043*Math.sin(Math.PI*y);for(const b of[0,1]){const M=w.clone().addScaledVector(x,(b-.5)*p),k=M.clone().addScaledVector(g,.23).addScaledVector(x,(b-.5)*.49).normalize();s(M,k,b,y)}}for(const y of[v,v+2])a.push(y,y+1,y+2,y+1,y+3,y+2)}const c=[];for(const[f,h,p,m]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])c.push([new D(f,h,p),m]);l(c,20);for(let f=0;f<17;f++){const h=f/17,p=f*2.39996+.28*r(),m=new D(Math.cos(p),0,Math.sin(p)),v=m.clone().cross(n),g=c[4+Math.floor(h*4)][0].clone(),x=.56*Math.sqrt(1-h*h)+r()*.13,y=g.clone().addScaledVector(m,x*.32).addScaledVector(v,.14*r()-.07),w=m.clone().multiplyScalar(x).addScaledVector(v,.17*r()-.085);w.y=-.32+.98*h+.17*r(),y.y=Math.max(g.y+.055,w.y-.16);const b=y.clone().lerp(w,.58).addScaledVector(v,.11*r()-.055);b.y+=.09*r()-.045,l([[g,.023-.012*h],[y,.018-.008*h],[b,.011],[w,.004]],5);for(let k=0;k<4;k++){const A=k%2===0?1:-1,z=k<2?y:b,S=z.clone().lerp(w,.58).addScaledVector(v,A*(.13+.14*r()));S.y+=.22*r()-.054,l([[z,.009],[S,.0025]],3);const P=S.clone().addScaledVector(m,.26+.22*r()).addScaledVector(v,.14*A);P.y+=.36*r()-.09;const _=z.clone().lerp(S,.38),C=r()*Math.PI;d(_,P,.45+.26*r(),C),P.y+=.14,d(_,P,.44+.15*r(),C+1.45)}const M=w.clone().addScaledVector(m,.22);M.y+=.25,d(b,M,.48,p),d(b,M,.48,p+1.55)}const u=new Me;for(const[f,h,p]of[["position",e,3],["normal",t,3],["uv",o,2]])u.setAttribute(f,new ge(h,p));return u.setIndex(a),u.computeBoundingSphere(),u}function z6(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const a=()=>(o=o*16807%2147483647)/2147483647;function n(r,s,l,d,c){t.strokeStyle="rgb(78,100,0)",t.lineWidth=c,t.beginPath(),t.moveTo(r,s),t.lineTo(l,d),t.stroke()}n(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,d=256+s*(89+115*a())*(.62+.38*Math.sin(r/18*Math.PI)),c=Math.max(51,l-62-95*a());n(252,l,d,c,2.4);for(let u=0;u<16;u++){const f=.14+.85*a(),h=252+(d-252)*f,p=l+(c-l)*f,m=(u%2?1:-1)*a()*1.34,v=Math.atan2(c-l,d-252)+m,g=19+25*a(),x=g*(.23+.14*a()),y=90+89*a()+37*f;t.save(),t.translate(h,p),t.rotate(v);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,x*w,g*.46,x*w,g,0),t.closePath(),t.fillStyle="rgb("+Math.round(y+w*24)+","+Math.round(128+w*85*Math.cos(v))+",255)",t.fill();t.restore()}}const i=new ao(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const Th=new wd().load("/bough.png");Th.premultiplyAlpha=!0;const Lh={value:null};let Q2=!1;function k6(){Q2||(Q2=!0,ha("/bark.webp",!0,e=>{e.wrapS=e.wrapT=go,e.anisotropy=4,Lh.value=e,ji.uniforms.hasBark.value=!0}))}function Ih(e){const t=[],o=[],a=[];function n(s,l,d,c,u){const f=t.length/3;for(const[h,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,l,d),o.push(h,p,c,u);a.push(f,f+1,f+2,f,f+2,f+3)}function i(s,l,d,c){const u=t.length/3,f=l.clone().sub(s).normalize(),h=f.clone().cross(new D(1,0,0)).normalize(),p=f.clone().cross(h);for(let m=0;m<5;m++){const v=m*Math.PI*.4,g=h.clone().multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v));for(const[w,b]of[[s,d],[l,c]])t.push(...w.clone().addScaledVector(g,b).toArray()),o.push(g.x,g.z,-1,0);const x=u+m*2,y=u+(m+1)%5*2;a.push(x,y,y+1,x,y+1,x+1)}}if(e){i(new D(0,-1.23,0),new D(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new D(.01,-.86+s*.093,.012),new D(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,d=(s+.5)/15,c=.65*Math.sqrt(4*d*(1-d));n(Math.cos(l)*c,(d-.5)*1.27,Math.sin(l)*c,.458+.123*Math.sin(s*7.23),l)}n(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,d=(s+.5)/4,c=.44*Math.sqrt(4*d*(1-d));n(Math.cos(l)*c,(d-.5)*.88,Math.sin(l)*c,.89,-1-l)}n(0,0,0,.82,-1.39)}const r=new Me;return r.setAttribute("position",new ge(t,3)),r.setAttribute("cluster",new ge(o,4)),r.setIndex(a),r.boundingSphere=new Oe(new D,1.42),r}const Fh=`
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
`;let Dh;const k1={value:null},S6=Fl(()=>{Dh=M6()}),A6=Fl(()=>{k1.value=z6()}),Wa=Ae()?53:91,ji=new B({uniforms:{daylight:U,waveTime:Ve,...de,leaves:k1,bark:Lh,hasBark:{value:!1}},side:$e,alphaToCoverage:!0,vertexShader:`
uniform bool daylight;
uniform float waveTime;
    ${Fh}
    ${ye}
    ${we}
varying vec2 st;
varying vec3 tint;
varying vec3 illumination;
varying float detail;
void main(){
mat4 placement=modelMatrix*instanceMatrix;
vec3 center=placement[3].xyz;
detail=1.-smoothstep(${Wa-30}.,${Wa}.,distance(cameraPosition,center));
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
}`});function P6(e,t,o,a){const n=Math.min(t.count,Wa<60?64:128),i=new ze(Dh,ji,n);i.setColorAt(0,new De),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Float32Array(n*3),s=new Float32Array(n),l=new Uint32Array(n),d=new _t,c=new ce,u=new Yt;let f=0;const h=Wa+23,p=40,m=new D(1/0,0,0),v=new Uint32Array(t.count),g=new Uint32Array(n),x=[];let y=0;const w=t.instanceMatrix.array;let b,M,k;function A(_){const C=16*_;return(w[C+12]-b)**2+(w[C+13]-M)**2+(w[C+14]-k)**2}function z(_,C){return A(_)-A(C)}e.add(i);function S(_){if(!f||!_.layers.test(i.layers))return;u.setFromProjectionMatrix(c.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let C=0,T=!1;for(let R=0;R<f;R++){const N=g[R],oe=N*16,G=w[oe+12]+o+608,q=w[oe+13],he=w[oe+14]+a+608;if((G-_.position.x)**2+(q-_.position.y)**2+(he-_.position.z)**2>(Wa+1)**2)continue;const St=s[R],no=2*w[oe+5]+.1;d.min.set(G-St,q-no,he-St),d.max.set(G+St,q+no,he+St),u.intersectsBox(d)&&((C>=i.count||l[C]!==N)&&(l[C]=N,i.instanceMatrix.copyAt(C,t.instanceMatrix,N),i.instanceColor.setXYZ(C,r[3*R],r[3*R+1],r[3*R+2]),T=!0),C++)}i.count=C,i.visible=C>0,T&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function P(_){if(b=_.position.x-o-608,M=_.position.y,k=_.position.z-a-608,x.length=0,M<h+95&&Math.abs(b)<608+h&&Math.abs(k)<608+h){if(m.distanceToSquared(_.position)>=p*p){m.copy(_.position),y=0;for(let T=0;T<t.count;T++)A(T)<(h+p+1)**2&&(v[y++]=T)}for(let T=0;T<y;T++){const R=v[T];A(R)<h*h&&x.push(R)}x.length>n&&(x.sort(z),x.length=n)}if(f===x.length){let T=0;for(;T<x.length&&x[T]===g[T];)T++;if(T===x.length)return}const C=t.instanceColor;for(let T=0;T<f;T++){const R=g[T];C.setX(R,C.getX(R)-1)}g.set(x),f=x.length,i.visible=!1,i.count=0;for(let T=0;T<x.length;T++){const R=x[T],N=Math.floor(C.getZ(R)),oe=N===4||N===12||N===15||N===17||N===18;s[T]=(oe?2.5:1.65)*Math.hypot(w[R*16],w[R*16+2])+.1,r[3*T]=C.getX(R),r[3*T+1]=C.getY(R),r[3*T+2]=C.getZ(R),C.setX(R,r[3*T]+1)}C.needsUpdate=!0,f&&k6()}return{select:P,draw:S}}const gl=293,C6=Ih(!0),_6=Ih(!1),Qo=new B({uniforms:{daylight:U,waveTime:Ve,...de,bough:{value:Th}},alphaToCoverage:!0,vertexShader:`
attribute vec4 cluster;
uniform float waveTime;
    ${Fh}
    ${ye}
uniform bool daylight;
varying vec4 offset;
varying vec3 tint;
varying vec3 growth;
varying float wood,coverage;
varying vec2 turn;
    ${we}
void main(){
vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
float keep=instanceColor.r>1.?smoothstep(${Wa-30}.,${Wa}.,distance(cameraPosition,center)):1.;
float rangeToTree=distance(cameraPosition,center);
float coarse=smoothstep(181.,${gl}.,rangeToTree);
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
}`});function Rh(e){var t;Qo.userData.checked||(Qo.userData.checked=!0,!e.sceneSamples&&!((t=e.getContext().getContextAttributes())!=null&&t.antialias)&&(ji.alphaToCoverage=!1,ji.defines={CUTOUT:1},ji.needsUpdate=!0,Qo.alphaToCoverage=!1,Qo.transparent=!0,Qo.depthWrite=!1,Qo.needsUpdate=!0))}const T6=new Ot(1,1).rotateX(-Math.PI/2),L6=new B({uniforms:{daylight:U,...de,foliage:k1,waveTime:Ve},transparent:!0,depthWrite:!1,vertexShader:`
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
 ${ye}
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
}`});function I6(e,t,o){const n=new D(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage(kt),e.instanceColor=new bt(new Float32Array(t.count*3),3).setUsage(kt);let r=-1,s=-1;const l=y6(gl+1);return(d,c)=>{const u=d.position;if(l.refresh(d,c)||s!==e.instanceMatrix.version||u.distanceToSquared(n)>=1600){n.copy(u);const f=t.instanceMatrix,h=u.x-o.x,p=u.z-o.z;e.count=0;for(let m=0;m<t.count;m++){const v=m*16;(f.array[v+12]-h)**2+(f.array[v+13]-u.y)**2+(f.array[v+14]-p)**2>(gl+40+1)**2||l.outside(f.array[v+12]+o.x,f.array[v+13],f.array[v+14]+o.z)||(i[e.count]=m,e.instanceMatrix.copyAt(e.count++,f,m))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,s=e.instanceMatrix.version,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let f=0;f<e.count;f++)e.instanceColor.copyAt(f,t.instanceColor,i[f]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function Eh(e,t,o,a,n,i,r){S6(),A6();const[s,l]=t.split("-").map(Number),d=(s-9327)*1216,c=(l-4742)*1216,u=new Dn,f=new De,h=new ze(_6,Qo,o.length/5),p=new _t;for(let z=0;z<o.length;z+=5){const S=o[z],P=o[z+1],_=o[z+2],C=o[z+3],T=o[z+4],R=(S*17+P*5)%31/31,G=[4,12,15,17,18].includes(T)?[.119,.236,.192]:T===1||T===3||T===6?[.214,.307,.176]:[.202,.292,.179],q=n[z/5]/255,he=.69+.31*q,Ke=.023*Math.sin(S*1.81+P*.45);u.position.set(S-608,H(d+S,c+P)+C*1.143,P-608),p.expandByPoint(u.position),u.scale.set(_,C,_),u.rotation.y=z,u.updateMatrix(),h.setMatrixAt(z/5,u.matrix),h.setColorAt(z/5,f.setRGB((G[0]+.06*R+Ke)*he,i[z/5]+(G[1]+.027*R+Ke*.6)*he,T+(G[2]-.018*R-Ke*.58)*(.85+.15*q)))}const m=new ze(h.geometry,h.material,0),v=new ze(C6,Qo,h.count),g=new ze(T6,L6,0);g.count=h.count,g.instanceMatrix=h.instanceMatrix;for(let z=0;z<o.length;z+=5){const S=d+o[z],P=c+o[z+1];g.setColorAt(z/5,f.setRGB((H(S+2,P)-H(S-2,P))*.25,(H(S,P+2)-H(S,P-2))*.25,a[z/5]??0))}g.frustumCulled=!1;const x=new Ht;x.add(v,g),h.boundingSphere=p.getBoundingSphere(new Oe),h.boundingSphere.radius+=32,v.boundingSphere=h.boundingSphere,v.onBeforeRender=h.onBeforeRender=Rh,r==null||r(h);const y=new Ll;y.add(x,h),p.translate(new D(d+608,0,c+608)),y.position.set(d+608,0,c+608),e.add(y);const w=ox(y,h),b=I6(v,h,y.position),M=b6(h,y.position,v,m);y.add(M.partial);let k;const A=P6(x,h,d,c);return y.update=z=>{const S=p.distanceToPoint(z.position);x.visible=S<gl+1,h.visible=S<1601,M.partial.visible=!1,h.visible&&z===k&&(!x.visible||z.userData.riding)&&M.update(z,x.visible),x.visible&&(A.draw(z),b(z,k===z||z.isGlazingCamera===!0),g.visible=S<245)},z=>{k=z,w.visible=z.position.distanceToSquared(y.position)<2150*2150,A.select(z)}}let Uh=[];const le=1216,rs=(e,t)=>[(t/360*16384+8192-9327)*le,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*le],Ms=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
pos=position;st=uv;
vec4 v=modelViewMatrix*vec4(position,1.);
eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*v;
}`,zs=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${we}
${ye}
#ifdef STATION
${Fx}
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
}`,Va=Xp(),F6=new B({uniforms:{daylight:U,facades:{value:Va},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+Ms.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:zs+`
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


float groundFloor=1.-smoothstep(0.,.28,st.y);
if(daylight){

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

float halo=textureLod(facades,atlasUV,4.7).a*(1.-smoothstep(70.,460.,dist));
vec3 warmth=mix(vec3(1.,.538,.169),vec3(1.,.788,.48),fract(variant*5.7));
float power=mix(1.04,3.8,smoothstep(60.,630.,dist));
col+=warmth*(lamp*power+.43*halo);
}

float depth=info.y-pos.y,aa=max(.008,fwidth(depth));
float rim=1.-smoothstep(.23-aa,.23+aa,depth);
float shade=1.-smoothstep(.18-aa,.18+aa,abs(depth-.38));
col=mix(col*(1.-.32*shade),daylight?vec3(.38,.39,.395)*(.76+sunlight):vec3(.14,.16,.21),rim*(1.-smoothstep(.32,1.2,aa)));
}
gl_FragColor=atmosphere(col);
}`});function J2(e,t){const o=M1(le*8,Un,!0),a=p4(e,t),n=o.getAttribute("position");return E6(o,n,a,le*8),{geo:o,trim:Og(o,a,Un,le*8)}}const D6=(()=>{const e=new Uint8Array(65536);let t=317;for(let a=0;a<e.length;a++)t=t*16807%2147483647,e[a]=t>>>23;const o=new Xt(e,256,256,Gn);return o.wrapS=o.wrapT=go,o.generateMipmaps=!0,o.magFilter=rt,o.minFilter=Xa,o.needsUpdate=!0,{value:o}})();function qh([e,t,o,a]){return new Oe(new D(e,t,o),a)}function R6(e,t,o,a,n){const i=new Tl(t,6),r=new Me;r.setAttribute("position",new We(i,3,0)),r.setIndex(new fe(o,1)),r.boundingSphere=qh(a),r.setAttribute("lane",new We(i,3,3));const s=new B({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:$e,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+Ms.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:zs+`
varying float halfWidth;
uniform sampler2D base;
uniform sampler2D grain;
 ${p1}
 ${s1}
 ${Bd}
float band(float offset, float radius, float footprint){
float w=max(.001,footprint);
return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
}
void main(){
if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${wu(e.key,!0)}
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
}`}),l=new ue(r,s);l.renderOrder=1,l.position.copy(e.ground.position),e.group.add(l),gs(l,n,void 0,!0),e.street=l}function E6(e,t,o,a){let n=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),n=Math.min(n,s),i=Math.max(i,s)}e.boundingSphere=new Oe(new D(a/2,(n+i)/2,a/2),Math.hypot(a,a,i-n)/2+.001)}function A0(e,t,o){const{key:a,x:n,y:i,group:r}=e;if(e.tex=o,t.marketLight){const l=new Xt(t.marketLight,1280,512,yd);l.generateMipmaps=!0,l.minFilter=Xa,l.magFilter=rt,l.needsUpdate=!0,e.marketLight=l}e.sun=new qt(t.sun),e.sun.anisotropy=4,e.sun.needsUpdate=!0,o.anisotropy=4;const s=new ue(Zg(t.terrain),new B({defines:a==="9327-4742"?{STATION:1}:a==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+Ms.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:U,grain:D6,...h1,...ra,waveTime:Ve,...Ta,...Cn,...Pr,...de,marketLight:{value:e.marketLight??null},...pm(),base:{value:U.value?e.sun:o}},fragmentShader:zs+`
uniform sampler2D base;
uniform sampler2D grain;
 ${p1}
 ${s1}
 ${Zp}
 ${Bd}
#ifdef STATION
uniform sampler2D marketLight;
#endif
varying vec3 terrainNormal;
void main(){
vec3 c=texture2D(base,st).rgb;
float soil=texture2D(grain,pos.xz/32.).r-.5;
float field=texture2D(grain,pos.xz/608.).r-.5;
float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${wu(a)}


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
   ${fv}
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
}`}));gs(s,t.terrain.boxes),s.position.set(n*le,0,i*le),s.renderOrder=.5,s.userData.high=t.terrain.high,e.ground=s,r.add(s),t.road.length&&R6(e,t.road,t.roadIndex,t.roadBounds,t.roadBoxes)}function Wr(e,t){const o=new Xt(t.horizon,608,608,Gn);return o.minFilter=o.magFilter=rt,o.needsUpdate=!0,e.shadow=o,o}function U6(e,t,o,a){const{key:n,x:i,y:r}=t;t.range<1600&&(da(),s5());const{tracks:s,grove:l,lamps:d}=o;s&&(Uh=s),o.poles&&(xl??(xl=o.poles));const c=t.group??(t.group=new Ht);e.add(c),sh(n,i,r,d),Iu(t,o.walks,o.people),Mh(t,o.rails,o.railway,o.graph),$x(t,o.wires),t.grove=l,t.posts=o.posts,l.length&&!t.updateGrove&&(t.updateGrove=Eh(c,n,l,o.streetMask,o.irradiance,o.lightCells)),t.ground||A0(t,o,a);const u=t.ground;if(u.material.uniforms.base.value=U.value?t.sun:a,Jg(c,u,t.grid),t.updateLawn??(t.updateLawn=wh(t,o.lawn)),!o.horizon)return;const f=t.shadow??Wr(t,o);t.heights=o.heights,o.parts.length&&(t.city||jr(t,o.parts,f,Va),Vx(t),o.landmarks&&(qu(o.landmarks,u.material.uniforms.aerial),s&&!t.concourse&&Ch(t,s,o.station,o.extras))),t.buildings||jh(t,o,f)}function jh(e,t,o){const{xyz:a,uv:n,styles:i,vents:r}=t,{group:s,ground:l}=e;if(!(a!=null&&a.length))return;const d=new Me;d.boundingSphere=qh(t.buildingBounds),d.setAttribute("position",new fe(a,3)),d.setAttribute("uv",new fe(n,2)),d.setAttribute("style",new fe(i,2)),d.setAttribute("normal",new fe(t.normals,3,!0));const c=F6.clone();Object.assign(c.uniforms,de),c.uniforms.daylight=U,c.uniforms.facades.value=Va,c.uniforms.horizon.value=o;const u=new ue(d,c);if(u.position.copy(l.position),s.add(u),e.buildings=u,u.layers.enable(1),r.length){const f=new ze(S1,Wh,r.length),h=new Dn;r.forEach(([p,m,v],g)=>{h.position.set(p,m+.75,v),h.scale.set(g%3?1.18:2.55,1.8,g%2?1.4:2.2),h.updateMatrix(),f.setMatrixAt(g,h.matrix)}),f.position.copy(u.position),s.add(f),e.roofs=f,f.layers.enable(1)}}const S1=new to,Wh=pu({vertexColors:!0}),Vh=[];for(let e=0;e<24;e++){const t=S1.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);Vh.push(o,o*1.1,o*1.28)}S1.setAttribute("color",new ge(Vh,3));const st=new Map,_c=new Map,Bh=new Map,P0=[];let jn,co=[],C0=new Set,Tc=0;const aa={west:-23,east:17,north:-22,south:10},$t=[aa.west*le,aa.east*le,aa.north*le,aa.south*le],Vr=new Map,po=qg();async function q6(){var o;if(!((o=Ut)!=null&&o["/skyline.bin"]))return;const e=await tu("/skyline.bin"),t=new B({uniforms:{daylight:U},vertexShader:Ms,fragmentShader:zs+`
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
}`});for(const{x:a,z:n,positions:i,indices:r}of Kg(e)){const s=9327+a+"-"+(4742+n);if(st.has(s))continue;const l=new Me;l.setAttribute("position",new fe(i,3)),l.setIndex(new fe(r,1));const d=new ue(l,t);d.position.set(a*le,0,n*le),jn.add(d),Vr.set(s,d)}performance.mark("hsl-skyline")}function j6(e){const t=Vr.get(e);t&&(Vr.delete(e),jn.remove(t),t.geometry.dispose(),Vr.size||t.material.dispose())}let ea;function ed(e,t,o=!1){if(!ea||e.getRenderTarget())return;const{bindings:a}=ea,n=performance.now();for(let i=a.length;i>0;i--){const r=a.shift(),s=e.properties.get(r.material).currentProgram;if(s&&!s.isReady()){if(a.push(r),performance.now()-n>2)break;continue}if(o){const l=ea.staging??(ea.staging=new Nt(1,1));e.setRenderTarget(l);try{L2(e,t,r,l)}finally{e.setRenderTarget(null)}}else L2(e,t,r);if(performance.now()-n>2)break}}function W6(e,t,o,a,n){if(!t.parts.length)return;const i=a.extensions.has("KHR_parallel_shader_compile");if(!e.compact)return!i||e.key!=="9325-4744"||!t.horizon?void 0:s=>{s||(e.group=new Ht,A0(e,t,o),jr(e,t.parts,Wr(e,t),Va),e.linking=!0,xu(a,e.group,n,e.quality,jn).then(()=>{e.linking=!1}))};function r(s){!i||!s||(a.compile(s,n,jn),e.bindings&&s.isMesh&&e.bindings.push(s))}return s=>{var l;if(s?t.landmarks&&(s<=4&&!(e.bindings&&s===3)&&r(S0(e,s-1)),e.bindings&&s===5&&r(S0(e,2)),s===1&&(t.graph=bh(e,t.rails,t.railway)),s===(e.bindings?6:2)&&(t.people=Fu(e,t.walks)),s===(e.bindings?7:3)&&(e.updateLawn=wh(e,t.lawn))):(e.group=new Ht,i&&t.landmarks&&t.horizon&&t.parts.length===8&&(ea=e,e.bindings=[]),A0(e,t,o),a.initTexture(U.value?e.sun:o),r(e.ground),r(e.street)),t.station&&s===(e.bindings?3:5)){Ch(e,t.tracks,t.station,t.extras);for(const d of e.concourse)r(d)}e.bindings?(s===0&&(jr(e,t.parts,Wr(e,t),Va),a.initTexture(e.shadow)),r(e.city[s]),s===1&&uv(t.landmarks,r),s===5&&((l=t.lamps)!=null&&l.length)&&Tg(r),s===2&&(jh(e,t,e.shadow),r(e.buildings),r(e.roofs)),s===4&&t.grove.length&&(Rh(a),e.updateGrove=Eh(e.group,e.key,t.grove,t.streetMask,t.irradiance,t.lightCells,r))):s===t.parts.length-1&&t.horizon&&(jr(e,t.parts,e.shadow??Wr(e,t),Va),a.initTexture(e.shadow),r(e.city[0]))}}function V6(e){var t,o,a,n,i,r;e.group.traverse(s=>{s.isInstancedMesh&&s.dispose()}),(t=e.blades)==null||t.material.dispose(),(o=e.buildings)==null||o.geometry.dispose(),(a=e.buildings)==null||a.material.dispose();for(const s of[e.ground,e.street,...e.concourse||[]])s==null||s.geometry.dispose(),s==null||s.material.dispose();(n=e.shadow)==null||n.dispose(),(i=e.sun)==null||i.dispose(),(r=e.marketLight)==null||r.dispose(),_h(e)}function B6(e,t,o){jn=e,e.add(ut),q6().catch(n=>console.warn("Opening skyline unavailable",n));const a=Ae()?2:3;po.begin(Ae()&&Ut&&!location.search),po.ready.then(_0);for(let n=0;n<a;n++){const i=new Worker(new URL("/hsl-3d/assets/tile.worker-Dh6sSJRU.js",import.meta.url),{type:"module"});P0.push(i),i.onmessage=async({data:r})=>{var d,c,u,f,h;const s=i.entry;if(r.openingProgress)return po.progress();if(r.openingDownloaded)return po.downloaded();po.release();let l;try{if(r.error)throw Error(r.error);const p=()=>C0.has(s.key);if(!p()||(l=new qt(r.bitmap),l.needsUpdate=!0,await m6(r.parts,t,p,W6(s,r,l,t,o)),!p()))return;for(let m=0;s.linking&&m<24&&p();m++)await new Promise(requestAnimationFrame);await Ze();for(let m=0;m<8&&((d=s.bindings)!=null&&d.length)&&p();m++)await new Promise(requestAnimationFrame);if(!p())return;U6(ut,s,r,l),gp(s.group),j6(s.key),st.set(s.key,s),s.key==="9327-4742"&&performance.mark("hsl-station",{detail:r.parts.length})}catch(p){Bh.set(s.key,performance.now()+3e4),console.warn("Tile unavailable",s.key,p)}finally{if(ea===s&&(ea=void 0,(c=s.staging)==null||c.dispose(),s.staging=void 0,s.bindings=void 0),st.get(s.key)!==s&&(s.group&&!s.group.parent&&V6(s),l==null||l.dispose(),(u=r.bitmap)==null||u.close(),(f=r.sun)==null||f.close(),!s.city))for(const p of r.parts||[])(h=p.photo)==null||h.dispose(),p.bitmap.close();i.entry=null,_0()}}}}function _0(){for(const e of P0)if(!e.entry)for(;co.length;){const t=co.shift();if(!(st.has(t.key)||P0.some(o=>{var a;return((a=o.entry)==null?void 0:a.key)===t.key})||Bh.get(t.key)>performance.now())&&!(t.range>1800&&em())){if(!po.allow(t.key)){co.unshift(t);return}t.grid=rp(t.x,t.y,H),e.entry=t,t.opening=po.pending,e.postMessage(t);break}}}function td(e){var t,o,a,n,i,r,s,l,d,c,u;da(),ut.remove(e.group),e.group.traverse(f=>{f.isInstancedMesh&&f.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(a=e.buildings)==null||a.geometry.dispose();for(const f of e.concourse||[])f.geometry.dispose(),f.material.dispose();Bx(e),_h(e),mm(e),(n=e.shadow)==null||n.dispose(),e.key==="9327-4742"&&qu(),(i=e.buildings)==null||i.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(r=e.marketLight)==null||r.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(l=(s=e.tex.image)==null?void 0:s.close)==null||l.call(s),(d=e.hi)==null||d.image.close(),(c=e.hi)==null||c.dispose(),sh(e.key),Iu(e),Mh(e),(u=e.wires)==null||u.geometry.dispose(),st.delete(e.key)}function N6(e,t,o){var a;for(let n=1163;n<=1167;n++)for(let i=590;i<=593;i++){const r=n+"-"+i,s=n*8-9327,l=i*8-4742,d=_c.get(r),c=Math.hypot((s+4)*le-e,(l+4)*le-t);if(c<9e3+o*1.6&&!d){let w=function(k,A){if(h.aborted)return k.close();u.image&&(u.dispose(),u.image.close()),(A||M.userData.preview)&&(M.userData.preview=A?r:void 0,T2(M.geometry,M.userData.partial?dh:Un,M.userData.preview)),u.image=k,u.needsUpdate=!0};const u=new qt,f=new AbortController,{signal:h}=f,p="/region/"+r+".webp",m=Mf(),{geo:v,trim:g}=m?{geo:Wg(le*8)}:J2(s,l),x=tl("/opening/"+r+".webp"),y=x??tl(p);async function b(){const k=(y==null?void 0:y.image)??(y&&await y);if(k&&(w(k,!!x),!x||h.aborted||(await po.imagery,h.aborted)))return;const A=await Id(p,h);await Ze(),w(A,!1)}const M=new ue(v,new B({vertexShader:Ms,uniforms:{daylight:U,base:{value:u},waveTime:Ve,waveField:Ta.waveField},fragmentShader:zs+`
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
 `}));M.position.set(s*le,0,l*le),g&&(M.onBeforeRender=g),M.userData.partial=m,M.userData.request=f,M.renderOrder=2,ut.add(M),_c.set(r,M),b().catch(k=>{h.aborted||console.warn("Regional photo unavailable",r,k)})}else if(d!=null&&d.userData.partial&&!Mf()){const{geo:u,trim:f}=J2(s,l);d.userData.preview&&T2(u,Un,d.userData.preview),d.geometry.dispose(),d.geometry=u,d.onBeforeRender=f,d.userData.partial=!1}else c>12e3+o*1.6&&d&&(ut.remove(d),d.userData.request.abort(),(a=d.material.uniforms.base.value.image)==null||a.close(),d.material.uniforms.base.value.dispose(),d.material.dispose(),d.geometry.dispose(),_c.delete(r))}}function A1(e,t){var a;const o=Su(e,t);return o&&((a=st.get("9327-4742"))!=null&&a.concourse)?H(e,t)+o+1.4:-1/0}function la(e,t){var o;return H(e,t)+((o=st.get("9327-4742"))!=null&&o.concourse?Su(e,t):0)}let od=0,ad=0,nd="9327-4742";function na(e,t,o=!0){var l,d;if(o&&T5(e,t)&&((l=st.get("9327-4742"))!=null&&l.concourse))return H(e,t)+3.94;const a=Math.floor(e/le),n=Math.floor(t/le);(a!==od||n!==ad)&&(od=a,ad=n,nd=9327+a+"-"+(4742+n));const i=(d=st.get(nd))==null?void 0:d.heights,r=Math.max(Math.abs(e-731),Math.abs(t-437)),s=r<9?60:r<18?37:r<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(s?H(e,t)+s:-1/0,Math.abs(e-2622.58)<1.8&&Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(i==null?void 0:i[Math.floor((t-n*le)/2)*608+Math.floor((e-a*le)/2)])||-1/0)}let xl;function Nh(){return st.has("9327-4742")}let rr;function $6(e,t,o,a,n,i){var c,u;if(a>=3900){po.release(),rr==null&&(rr=performance.now(),co.length=0,C0.clear()),performance.now()-rr>(Ae()?4e3:8e3)&&st.size&&td(st.values().next().value);return}rr=void 0;const r=Jp();r||fx(n,a),a<850&&Va.userData.upgrade(),cv(a),a<3900&&N6(e,t,a);const s=o<.8?2450:3650,l=new Yt().setFromProjectionMatrix(new ce().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));if(co=[],a<3900)for(let f=Math.floor(e/le)-4;f<=Math.floor(e/le)+4;f++)for(let h=Math.floor(t/le)-4;h<=Math.floor(t/le)+4;h++){if(f<aa.west||f>=aa.east||h<aa.north||h>=aa.south)continue;const p=(f+.5)*le,m=(h+.5)*le,v=Math.hypot(p-e,m-t);if(v>s||v>1300&&!l.intersectsSphere(new Oe(new D(p,25,m),960))||!d4(f,h))continue;const g=9327+f+"-"+(4742+h),x=f>=-4&&f<4&&h>=-3&&h<4;co.push({key:g,x:f,y:h,range:v,quality:o,local:x,compact:Ae(),url:x?"/tiles/"+g+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+f)+"/"+(4742+h)+".pbf"})}co.sort((f,h)=>f.range-h.range),po.focus((c=co[0])==null?void 0:c.key),C0=new Set(co.map(f=>f.key));const d=!r&&(!Ae()||co.every(f=>st.has(f.key)));for(const f of st.values()){const h=Math.hypot((f.x+.5)*le-e,(f.y+.5)*le-t);if(h>s+950){td(f);continue}if((u=f.updateGrove)==null||u.call(f,n),f.updateLawn(n),r||(d&&Ug(f,i,n),v6(f,e,t,a,n,l,i,d),vm(f,e,t,a,i)),f.trackEnds&&(f.trackEnds.visible=n.position.distanceToSquared(f.trackEnds.geometry.boundingSphere.center)<900*900),f.entrance){const v=n.position;f.entrance.visible=Math.hypot(v.x-140,v.y-12,v.z-396)<950}const p=ym(n.position,f,le),m=Math.hypot(p,Math.max(0,n.position.y-35));f.wires&&(f.wires.visible=Et(m,340,f.wires.visible,70)),f.street&&(f.street.visible=Et(m,520,f.street.visible,90)),f.roofs&&(f.roofs.visible=Et(m,1050,f.roofs.visible,180)),f.local&&(h>1850&&f.hi&&(U.value||(f.ground.material.uniforms.base.value=f.tex),f.hi.image.close(),f.hi.dispose(),f.hi=null),h<(o<.8?950:1520)&&!U.value&&!f.hi&&!(f.retryNight>performance.now())&&!f.loading&&Tc<2&&(Tc++,f.loading=!0,be("/ground/"+f.key+".webp").then(v=>{if(!v.ok)throw Error("Ground HTTP "+v.status);return v.blob()}).then(v=>jo(v,{imageOrientation:"flipY"})).then(async v=>{if(await Ze(),st.get(f.key)!==f||U.value){v.close();return}const g=new qt(v);g.anisotropy=4,g.needsUpdate=!0,f.hi=g,f.ground.material.uniforms.base.value=g}).catch(v=>{f.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",f.key,v)}).finally(()=>{Tc--,f.loading=!1})))}_0()}function O6(e){U.value=e,jn.background.set(e?"#c2daea":"#314b70"),Wh.color.setScalar(e?2.45:1);for(const t of st.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const lr=[];function G6(e,t,o,a){lr.length=0;const n=o+9;for(const i of st.values()){const r=i.grove,s=i.x*le-e,l=i.y*le-t;if(!(s>n||l>n||s+le<-n||l+le<-n)){if(a){const d=i.posts;for(let c=0;c<(d==null?void 0:d.length);c+=2){const u=d[c]+s,f=d[c+1]+l,h=u*u+f*f;h<(o+1)**2&&h>(o-8)**2&&lr.push(u,f,.09)}}if(r)for(let d=0;d<r.length;d+=5){const c=r[d]+s,u=r[d+1]+l;Math.abs(c)<n&&Math.abs(u)<n&&lr.push(c,u,r[d+2])}}}return lr}const di=new Map;let zo;function H6(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;di.has(t)||(di.set(t,null),be("/routes/"+t+".json").then(n=>n.json()).then(n=>di.set(t,n)).catch(()=>di.set(t,[])));const o=di.get(t);if(!(o!=null&&o.length))return;if((zo==null?void 0:zo.id)===e.id&&zo.key===t&&zo.to===e.to)return zo;let a=1/0;zo=null;for(let n of o){const i=n.line.map(([l,d])=>rs(l,d));let r=1/0;for(let l=1;l<i.length;l++){const[d,c]=i[l-1],u=i[l][0]-d,f=i[l][1]-c,h=Math.max(0,Math.min(1,((e.x-d)*u+(e.z-c)*f)/(u*u+f*f||1)));r=Math.min(r,Math.hypot(d+u*h-e.x,c+f*h-e.z))}const s=r+(n.to===e.to?0:60);r<100&&s<a&&(a=s,zo={id:e.id,key:t,to:e.to,line:i,stops:n.stops.map(([l,d,c])=>[...rs(l,d),c])})}return zo}function X6(e,t,o,a,n,i=!1){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let s=!1;e.beginPath();for(let[l,d]of o.line){const c=t(l,d,1);c.visible&&e[s?"lineTo":"moveTo"](c.x,c.y),s=c.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=a,e.lineWidth=3.5,e.shadowColor=a,e.shadowBlur=9,e.stroke(),e.shadowBlur=0}e.strokeStyle=a,e.lineWidth=2,e.fillStyle="white";const r=[];for(let[s,l,d]of o.stops){let c=t(s,l,1);c.visible&&(e.beginPath(),e.arc(c.x,c.y,4,0,Math.PI*2),e.fill(),e.stroke(),!(n>800||r.some(u=>Math.abs(u.x-c.x)<138&&Math.abs(u.y-c.y)<25))&&(r.push(c),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(d,c.x,c.y+17),e.fillText(d,c.x,c.y+17),e.restore()))}e.restore()}function Y6(e,t,o,a=Math.random){const n=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=n.get(r.mode);l||n.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(n.size>1&&n.delete(o==null?void 0:o.mode),!n.size)return;const i=r=>r[Math.floor(a()*r.length)];return i(i([...n.values()]))}function Z6(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function K6(e,t,o){const a=e[t];let n="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==a.line||l.to!==a.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const d=120-(o-l.time)*3,c=l.speed*3.6;r=Math.max(r,c),n+=(i===void 0||i-l.time>5?"M":"L")+d+" "+c.toFixed(1)+"h-.1",i=l.time}return{path:n,scale:Math.max(40,Math.ceil(r/20)*20)}}function Q6(){if(typeof Worker>"u")return;let e,t;const o=()=>{clearTimeout(t),e==null||e.terminate(),e=void 0};try{return e=new Worker(new URL("/hsl-3d/assets/clock.worker-CPGgeGtC.js",import.meta.url),{type:"module"}),e.onerror=o,t=setTimeout(o,15e3),e.onmessage=({data:a})=>{zd(a.hours),a.done&&o()},(a,n)=>e==null?void 0:e.postMessage([a,n])}catch{o()}}function J6(){var e,t;return((t=(e=globalThis.scheduler)==null?void 0:e.yield)==null?void 0:t.call(e))??new Promise(o=>setTimeout(o,0))}async function ey(e,t,o,a,n=J6){let i=performance.now(),r=0,s=1;const l=new Map;for(const[c,u]of e)l.set(c,{id:c,mode:u.mode,points:u.points.slice()});const d=a.bind(null,l);for(const c of t?[t,o]:[o])for(;!c.read(d,256);){const u=performance.now()-i;u<2||(r=Math.max(r,u),await n(),i=performance.now(),s++)}for(const[c,u]of l){const f=e.get(c);f?f.points=u.points:e.set(c,u)}return{slices:s,peak:Math.max(r,performance.now()-i),reports:o.count}}const ln=[1,1,1e6,1e6,1,100,1],ty=827475528;function id(e){const t=new DataView(e),o=new Uint8Array(e),a=8+ln.length*4;if(o.length<a||t.getUint32(0,!0)!==ty)throw Error("Invalid replay header");let n=a+t.getUint32(4,!0);const{services:i,count:r,metadata:s}=JSON.parse(new TextDecoder().decode(o.subarray(a,n))),l=new Uint32Array(ln.length),d=new Uint32Array(ln.length);for(let p=0;p<ln.length;p++){l[p]=n;const m=t.getUint32(8+p*4,!0);if(n+=m,m<r||n>o.length)throw Error("Truncated replay column");d[p]=n}if(n!==o.length||!Number.isSafeInteger(r)||r<0)throw Error("Invalid replay size");const c=i.length,u=new Float64Array(c*ln.length);function f(p,m){let v=l[p];const g=d[p];if(v>=g)throw Error("Missing replay value");let x=o[v++];if(x>=128){x&=127;let w=7,b;do{if(v>=g||w>28)throw Error("Invalid replay delta");b=o[v++],x|=(b&127)<<w,w+=7}while(b&128)}if(x===1){if(v+8>g)throw Error("Truncated replay literal");return l[p]=v+8,t.getFloat64(v,!0)}return l[p]=v,x?(x-=2,(u[p*c+m]+=x>>>1^-(x&1))/ln[p]):null}let h=0;return{metadata:s,count:r,read(p,m=r){const v=Math.min(r,h+m);for(;h<v;h++){const g=f(0,0),x=f(1,0),y=i[x];if(!y)throw Error("Invalid replay service");p(g,y[0],y[1],y[2],y[3],f(2,x),f(3,x),f(4,x),f(5,x),f(6,x))}if(h<r)return!1;if(l.some((g,x)=>g!==d[x]))throw Error("Unused replay bytes");return!0}}}const sd=e=>Math.max(3600,e*2.7)+e;function oy(){const e=[],t=[];let o,a=-1/0,n,i,r,s,l,d;return{poses:t,begin(c,u,f,h,p,m=!1,v=0){const g=r-sd(p)-180;return p&&c===o&&c.size===i&&(!m||v===n)&&u>=a&&u-a<(m?.2:.5)&&(m?g>=0&&(f-s)**2+(h-l)**2<=g**2:f===s&&h===l&&p===d)?e:(o=p?c:null,n=v,i=c.size,r=sd(p)+300,s=f,l=h,d=p,t.length=e.length=0,a=u,null)},add(c,u){d&&(u.mode==="ferry"||(u.x-s)**2+(u.z-l)**2<=r*r)&&(e.push(c),t.push(u))}}}function ay(e,t,o,a={}){const n=e.points;let i=Math.min(e.cursor??0,n.length-1);for(;i>0&&n[i].time>t;)i--;for(;i+1<n.length&&n[i+1].time<=t;)i++;e.cursor=i;const r=n[i],s=n[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return a.id=e.id,a.mode=e.mode,a.line=r.line,a.to=r.to,a.x=r.x+(s.x-r.x)*l,a.z=r.z+(s.z-r.z)*l,a.time=r.time,a.angle=r.angle+((s.angle-r.angle+540)%360-180)*l,a.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,a.delay=r.delay,a}const ca=new Map,Da=new Map;let $h=0,Oh=-1/0,Ca,Zo,zi;const P1=["bus","tram","train","metro","ferry"];function Br(e,t,o,a,n,i,r,s,l,d,c){var p;if(!P1.includes(o)||!n||n==="000"||!r||!s)return;const[u,f]=rs(r,s);if(u<$t[0]||u>$t[1]||f<$t[2]||f>$t[3])return;let h=e.get(a);if(h||(h={mode:o,id:a,points:[]},e.set(a,h)),!(((p=h.points.at(-1))==null?void 0:p.time)>=t))return h.points.push({line:n,to:i,x:u,z:f,time:t,angle:l||0,speed:d,delay:c}),e===ca&&h.points.length>45&&h.points.shift(),!0}function ny(){if(globalThis.__HSL_REPLAY__)return;let e,t,o=0;function a(){clearTimeout(t),e==null||e.terminate(),e=void 0}function n(){if(clearTimeout(t),e||document.hidden)return;const i=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-VD2easmQ.js",import.meta.url),{type:"module"});i.onerror=()=>{e===i&&(a(),t=setTimeout(n,15e3))},i.onmessage=({data:r})=>{if(e!==i)return;const s=Date.now()/1e3;let l=!1;for(const d of r)Br(ca,...d)&&Math.abs(s-d[0])<30&&(l=!0);if(l&&($h++,Oh=performance.now()),s>o){for(const[d,c]of ca)s-c.points.at(-1).time>120&&ca.delete(d);o=s+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(t),t=setTimeout(a,2e4)):n()}),window.addEventListener("pagehide",a),window.addEventListener("pageshow",n),n()}function iy(){return Da.size>0||ca.size>2}async function sy(e=!1,t=null){var a;!e&&!t&&ny();const o=Q6();if(!e&&((a=Ut)!=null&&a["/replay-start.pack"])){const n=async h=>{const p=await be(h);if(!p.ok)throw Error(h+" HTTP "+p.status);return p.arrayBuffer()},i="/replay-start.pack",r=tl(i)??n(i),s=n("/replay.pack").then(h=>({bytes:h}),h=>({error:h})),l=id(await r??await n(i)),d=l.metadata;zd(d.hours);const c=Br.bind(null,Da);o==null||o(d.start,d.end),t||(l.read(c),Ca=d.start,Zo=d.cutoff,zi=performance.now());const u=await s;if(u.error)throw u.error;const f=await ey(Da,t?l:null,id(u.bytes),Br);if(performance.mark("hsl-replay-ready",{detail:f}),!t){const h=1e3*(Zo-Ca-5);zi+=Math.floor((performance.now()-zi)/h)*h,Zo=d.end;return}Zo=d.end}else{const n=await(await be(e?"/crossing.json":"/replay.json")).json();n.forEach(i=>Br(Da,...i)),Ca=n[Math.floor(n.length*.005)][0],Zo=n.at(-1)[0],o==null||o(Ca,Zo)}if(t){const n=Da.get(t).points,i=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;Ca=n.find(r=>r.time>=i).time,Zo=n.at(-1).time}zi=performance.now()}const cr=[],ui=oy();function ry(e,t,o,a=0,n=!1){const i=e-Oh<12e3&&ca.size>2,r=i?Date.now()/1e3-3:Ca+4+(e-zi)/1e3%(Zo-Ca-5),s=i?ca:Da,l=ui.begin(s,r,t,o,a,n,i?$h:0);l||(cr.length=0);let d=0;for(const c of l||s.values()){const u=ay(c,r,i,c.pose??(c.pose={}));if(u){if(c.mode==="ferry"){const f=c.points,h=c.cursor;i&&(c.sailing=z4(u,c.sailing,f[h],r,f.at(-1))),u.bend=k4(u,f,h)}(c.mode==="tram"||c.mode==="train")&&Ux(c,u,r,Uh),l?ui.poses[d++]=u:(cr.push(u),ui.add(c,u))}}return l&&(ui.poses.length=d),{online:i,time:r,vehicles:cr,local:a?ui.poses:cr}}function ly(e,t){return(t?ca:Da).get(e)}const L=e=>document.querySelector(e),fa={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},T0={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},cy=[lg,kg,zg,Sg,wg];for(const[e,t]of Object.entries({search:yg,plus:vg,minus:ug,home:fg,close:Ag,help:cg,region:dg,left:gg,right:xg}))L("#"+e).append(bs(t));const Le=new bd,W=new _l(45,1,1,9e4);Le.background=new De("#314b70");Lg(ut);const fy=R4(Le);Mv(ut);const dy=Q5(Le,!0);function uy(e,t){var a;const o=dy(e,t);(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!document.hidden&&!Ct()&&!xe&&!ee&&pe.extensions.has("KHR_parallel_shader_compile"))for(const n of o)l3(n,ys(pe,It),!0)})}const Gh=a5(Le,Ju,pe,W),Hh=U4(Le);B6(Le,pe,W);const hy=g4();Qp(Le);const py=d5(Le),ki=L("#lighting");let L0;function Xh(e){L0&&(L0.visible=e),O6(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",ki.replaceChildren(bs(e?hg:Mg),t),ki.title=e?"Switch to night":"Switch to daylight",ki.setAttribute("aria-label",ki.title)}let Yh=!1;try{Yh=localStorage.getItem("hsl3d-light")==="day"}catch{}const ht=new URLSearchParams(location.search);let me;ht.has("perf")&&yo(async()=>{const{frameMonitor:e}=await import("./frame-monitor-CDt63JGC.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{me=e(pe)});const I0=ht.get("flyover"),F0=ht.get("crossing");function Zh(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const D0=ht.get("harbor"),Kh=D0==="day"||D0==="night",R0=ht.get("district"),Qh=R0==="night"||R0==="day",E0=Kh?D0:Qh?R0:ht.get("esplanadi"),Jh=[["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],e3=E0==="night"||E0==="day",yl=e3?E0:ht.get("station"),t3=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],Qa=F0==="day"||F0==="night",Wi=Qa?null:ht.get("ride"),qo=Wi==="bus"?"6-1082":Wi==="tram"?"40-633":Wi==="train"?"90-1020":null,o3=!!qo&&Wi!=="train",a3=Wi==="train"?ht.get("view"):null,n3=!!qo&&ht.get("view")==="seat",my=n3||a3==="window"||o3&&ht.get("view")==="driver";let jt=!1;const ls=o3&&ht.get("view")==="front";let yt=!1;const i3=2.99;let Nr=Qa||!!qo;const C1=!Nr&&(I0==="day"||I0==="night");Xh(qo?ht.get("light")!=="night":Qa?F0==="day":C1?I0==="day":yl==="night"?!1:yl==="day"||Yh);ki.onclick=()=>{const e=!document.body.classList.contains("day");Xh(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};sy(Qa,qo).catch(console.error);const He=L("#overlay"),ne=He.getContext("2d"),Wn=Ae(),Lc=new Yt,vy=new ce,$r=e4(Wn,window.__hslTicks);delete window.__hslTicks;const wl=o4(Wn),_1=()=>wl.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,_1,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&_1()},{passive:!0});const gy=t4();let It=$r.ceiling,V,j,Yo,I,J,Y,Z,$,O,Vn="",dt,xe=!1,xt=[],_a=[],Ao=!1,fr=0,rd=-1;const Lo=3900;let ee=!1,cn,Or,U0=!1;const q0=()=>ee||I>2700||J>=Lo,s3=()=>!document.hidden&&!xe&&Re===null&&I>1e3&&!Ct()&&wl.rate(performance.now(),!1,I)<=12;function r3(){U0||(U0=!0,yo(()=>import("./overview-fz1AE9ck.js"),__vite__mapDeps([9,2,1,3,10])).then(e=>e.loadOverview(L("#atlas"),q0,s3)).then(e=>{Or=e}).catch(e=>{console.warn("Regional map unavailable",e)}))}let Gr=!1,j0=!1,bl=!1;function l3(e,t,o=!1){const a=e.material,n=pe.getRenderTarget();try{t&&pe.setRenderTarget(t),pe.compileAsync(e,W,Le).then(()=>{var i;pe.properties.has(a)&&((i=pe.properties.get(a).currentProgram)==null||i.getUniforms())}).catch(()=>{})}finally{t&&pe.setRenderTarget(n),o&&(t==null||t.dispose())}}function xy(){if(bl=!0,!pe.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=om();e.set(o.material,o);function a(r){const s=r.material;if(r.isMesh&&!r.children.length&&(s!=null&&s.isMaterial)&&!pe.properties.has(s)){if(s.isShaderMaterial){const l=s.vertexShader+s.fragmentShader+JSON.stringify(s.defines)+!!r.isInstancedMesh+!!r.instanceColor+s.side;if(t.has(l))return;t.add(l)}e.set(s,r)}}for(const r of Le.children)r.isInstancedMesh&&a(r);Le.traverse(r=>{(r.parent!==Le||!r.isInstancedMesh)&&a(r)});const n=ys(pe,It);function i(r){if(document.hidden||Ct()||ee||Re!==null||xe){n==null||n.dispose(),bl=!1;return}if(r.timeRemaining()>2){const[s,l]=e.entries().next().value;e.delete(s),(l===o||l.parent&&Le.getObjectById(l.id)===l)&&l.material===s&&!pe.properties.has(s)&&l3(l,n)}e.size?requestIdleCallback(i):n==null||n.dispose()}e.size&&requestIdleCallback(i)}function yy(e){var t;if(!(document.hidden||Ct()||Re!==null||xe)&&!(Wn&&!Nh()&&performance.now()<9500)){if(I>=540&&I<1600&&(Wn||Ig(e),bl||xy(),ia.warmCabins()),!Gr&&I>=540&&I<1600){if(Gr=Av(pe,Le,W,$,O,I),Gr&&xl&&Math.hypot($-195,O-413)<850){const o=Hh($,O,I,xl,!0);fu(pe,Le,W,o)}return}!j0&&!U0&&I>1e3&&!((t=navigator.connection)!=null&&t.saveData)&&(j0=!0,r3())}}function Ml(e=I){const t=qe((e-2300)/(Lo-2300),0,1);return Y+(Math.PI/2-1e-6-Y)*t*t*(3-2*t)}function Nl(e){if(Mt(!1),e.mode==="metro"){J=720,Y=1.5707;return}const t=Po(e.mode)[0]*j/(.69*V);J=Math.max(e.mode==="bus"?53:125,t),Y=.64,Z=-2.24-e.angle*Math.PI/180}const qe=(e,t,o)=>Math.min(o,Math.max(e,t));let Ba=!1,xo=null,Io=0;function c3(){Ba=!1,xo=null,$=185,O=515,J=I=1370,Y=.55,Z=-2.38,xe=!1}c3();const vn=L("#flyover");let Re=null,Bn=null;function zl(e){e&&(xo=null),Re=e?Bn??0:null,vn.setAttribute("aria-pressed",String(e)),vn.title=e?"Pause flyover":"Fly over Helsinki",vn.setAttribute("aria-label",vn.title);const t=document.createElement("span");t.textContent=e?"Pause":Bn!==null?"Resume":"Flyover",vn.replaceChildren(bs(e?pg:mg),t)}zl(C1);vn.onclick=()=>{if(Mt(!1),Re!==null){Bn=Re,zl(!1);return}pa(""),L("#finder").hidden=L("#source").hidden=!0,zl(!0),Na=-1/0};function Nn(){Re===null&&Bn===null||(Bn=null,zl(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,a;t.type!=="keydown"&&((a=(o=t.target).closest)!=null&&a.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||Nn()},{capture:!0,passive:!0});const dr=L("#viewport");let cs=0,fs=0;function $l(){const e=window.visualViewport;cs=(e==null?void 0:e.offsetLeft)||0,fs=(e==null?void 0:e.offsetTop)||0,dr.style.left=cs+"px",dr.style.top=fs+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===V&&o===j||(V=t,j=o,dr.style.width=V+"px",dr.style.height=j+"px",f3())}function f3(){Yo=Math.min(devicePixelRatio,1.6),pe.setPixelRatio(It*Math.min(Yo,Math.sqrt((Wn?135e4:195e4)/(V*j)))),pe.setSize(V,j),!(He.width===Math.floor(V*Yo)&&He.height===Math.floor(j*Yo))&&(He.width=V*Yo,He.height=j*Yo,He.style.width=V+"px",He.style.height=j+"px",ne.setTransform(Yo,0,0,Yo,0,0),W.clearViewOffset(),W.aspect=V/j,W.updateProjectionMatrix())}$l();for(const e of["resize","pageshow","focus"])window.addEventListener(e,$l);var md;for(const e of["resize","scroll"])(md=window.visualViewport)==null||md.addEventListener(e,$l);document.addEventListener("visibilitychange",()=>{document.hidden||$l()});const d3=()=>innerWidth<600?.225:.41;let ve=!1,Xe=!1,Vi=0,ds=0,kl=1;const hi=new Ya(0,0,0,"YXZ");function u3(){Vi=ds=0,kl=1}function Ol(e,t){Vi+=e,ds=qe(ds+t,-1.18,1.18)}function Gl(e,t=!1,o=!1,a=!1){var s;u3(),L("#north").title=e?"Centre ride view":"Face north",L("#follow").title=e?"Unlock camera · Esc to leave ride":"",jt=e&&o&&a;const n=(s=xt.find(l=>l.id===dt))==null?void 0:s.mode;L("#info").classList.toggle("rail",n==="train"),document.body.classList.toggle("seated",jt||n==="train"&&e&&o),L("#seat").setAttribute("aria-pressed",String(jt)),L("#seat").textContent=jt?"Orbit":"Seat",L("#seat").title=jt?"Return to orbit":"Look ahead from the driver's seat",yt!==(e&&o)&&(L("#line").dataset.id=""),yt=e&&o,Xe=e&&t;const i=Xe&&!yt;n==="train"&&!jt&&(L("#seat").title="Ride in the passenger compartment");const r=n==="ferry";L("#cab").setAttribute("aria-pressed",String(yt&&!jt)),L("#cab").textContent=yt&&!jt?"Orbit":n==="train"?"Window":"Cab",L("#cab").title=yt&&!jt?"Return to orbit":n==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",L("#alongside").setAttribute("aria-pressed",String(i)),L("#alongside").textContent=i?"Orbit":n==="train"?"Roof":r?"Deck":ls?"Front":"Side",L("#alongside").title=i?"Return to orbit":n==="train"?"Follow the overhead wire from the train roof":r?"Look forward from the upper deck":ls?"Track the cab from ahead":"Travel alongside at street level",e&&Mt(!1),ve!==e&&Ft.clear(),ve=e,W.userData.riding=e,document.body.classList.toggle("chasing",e),L("#chase").setAttribute("aria-pressed",String(e&&!Xe)),L("#chase").textContent=e&&!Xe?"Orbit":"Chase"}L("#chase").onclick=()=>Xn(!1);L("#alongside").onclick=()=>Xn(!0);L("#cab").onclick=()=>Xn(!0,!0);L("#seat").onclick=()=>Xn(!0,!0,!0);function Xn(e,t=!1,o=!1){const a=xt.find(n=>n.id===dt);if(!(!a||a.mode==="metro")){if(xe=!0,Gl(!ve||e!==Xe||t!==yt||jt!==o,e,t,o),!ve){Nl(a);return}if(Xe){if(a.mode==="train"){J=6.2,Y=1.04;return}if(a.mode==="ferry"){J=8.35,Y=.9,Z=-a.angle*Math.PI/180+Math.PI;return}if(ls||yt){J=Po(a.mode)[0]/2+(yt?V<j?2.16:1.55:V/j<.8?11:6.4),Y=Math.asin(2.05/J),Z=-a.angle*Math.PI/180-i3;return}J=a.mode==="bus"?14.9:25.5,Y=Math.asin(2.73/J),Z=-a.angle*Math.PI/180-2.13;return}J=Po(a.mode)[0]*.5+(a.mode==="bus"?15:22),a.mode==="train"&&(J-=24),Y=a.mode==="train"?.215:.19,a.mode==="ferry"&&(J=innerWidth<600?63:48,Y=.255),Z=-a.angle*Math.PI/180+(a.mode==="ferry"?d3():.095)}}function oo(e){e&&(xo=null),dt=e,Gl(!1),xe=!1,L("#info").hidden=!e}function pa(e){Vn=e,oo(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const Ic=Object.create(null);function ur(e,t){const o=L(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...P1].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(bs(cy[e-1])),o.style.setProperty("--color",fa[t]);let a=document.createElement("span");a.textContent=T0[t],o.append(a),o.title=T0[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>pa(Vn===t?"":t),L("nav").append(o)}pa("");L("#region").onclick=()=>{Mt(!1),xo=null,oo(null),Z=0,Y=1.5707,$=-2800,O=-7800,J=I=3e4};L("#home").onclick=()=>{Mt(!1),c3(),pa("")};function h3(e,t){ve?Ol(e,t):Be?Hl(e,-t):(Z+=e,t&&(Y=w1(Y,-t)))}function p3(e){h3(-e*Math.PI/12,0)}L("#left").onclick=()=>p3(-1);L("#right").onclick=()=>p3(1);L("#north").onclick=()=>ve?u3():Be?Hl(-Z,0):Z=0;L("#tilt").onclick=()=>{Mt(!1),ve&&(Gl(!1),xe=!1),ee?(J=1800,Y=.76):Y=Y>1.5?.76:1.5707};L("#close").onclick=()=>oo(null);L("#follow").onclick=()=>{if(ve){Gl(!1),xe=!1;return}if(xe=!xe,xe){const e=xt.find(t=>t.id===dt);e&&Nl(e)}};function $n(e){if(_e){Sl=qe(Sl*e,.45,1.3);return}if(ve){kl=qe(kl*e,.45,1.25);return}if(Dd(performance.now()),Be){const t=la(re.x,re.z);re.y=t+(re.y-t)*e;return}J=qe(J*e,5.5,32e3)}L("#plus").onclick=()=>$n(.7);L("#minus").onclick=()=>$n(1.43);const T1=/Mac/.test(navigator.platform);let m3=Xu(T1);const Ft=Ev();let Be=!1,_e=!1,us=0,Sl=1;const re=new D;let L1=1;const za={x:0,z:0},hr={x:0,y:0,z:0};let ta;function Mt(e,t=!1){if(!(Be===e&&_e===t)){if(e||Ft.clear(),t?(Nn(),oo(null),xo=null,Io=0,us=0,Sl=1,I<50&&($=W.position.x,O=W.position.z),I=J=5.5,Na=-1/0):_e&&(I=J=5.5,Y=Math.asin(1.7/I),$-=Math.sin(Z)*I*Math.cos(Y),O-=Math.cos(Z)*I*Math.cos(Y),e&&(Y=.76,I=J=180),Yr={angle:Y,lift:0}),e&&!t)xe=!1,xo=null,Io=0,re.copy(W.position),_e?re.y+=I*Math.sin(Y):Y=Math.asin(qe(W.matrixWorld.elements[9],-1,1)),L1=qe((re.y-la(re.x,re.z))/I,.02,4),J=I;else if(!e&&Be&&!_e&&!ee){const o=Math.max(1.4,re.y-H($,O)),a=I*Math.cos(Y);Y=Math.atan2(o,a),I=J=Math.max(5.5,Math.hypot(a,o))}_e=t,_e&&!ta&&yo(()=>import("./walk-hud-cGXtM1WX.js"),[]).then(o=>ta=o.update).catch(()=>{}),_e||ta==null||ta(),Ba=!1,Be=e,m3=Xu(T1),L("#mode-pan").setAttribute("aria-pressed",String(!e)),L("#mode-fly").setAttribute("aria-pressed",String(e&&!_e)),L("#mode-walk").setAttribute("aria-pressed",String(_e)),L("#steer").hidden=!e}}L("#mode-pan").onclick=L("#steer").onclick=()=>Mt(!1);L("#mode-fly").onclick=()=>Mt(!0);L("#mode-walk").onclick=()=>Mt(!0,!0);function Hl(e,t){if(xe=!1,_e){Z+=e,us=qe(us-t,-1.45,1.45);return}Z+=e,Y=qe(Y+t,-1.5707,1.5707)}function wy(e,t){Zu(re,Z,e,t*Math.cos(Y));const o=t*Math.sin(Y);re.y+=o,!ee&&o>0&&(re.y=Math.min(re.y,la(re.x,re.z)+(Lo-1)*L1))}function by(){re.x=qe(re.x,$t[0]+100,$t[1]-100),re.z=qe(re.z,$t[2]+100,$t[3]-100);const e=re.y<150&&y1(W.position,re.x,re.z,na,A1);e&&(re.x=e.x,re.z=e.z);const t=la(re.x,re.z);re.y=qe(re.y,Math.max(t+1.4,Bl(re.x,re.z,na)),32e3),I=J=qe((re.y-t)/L1,5.5,32e3),I>=Lo&&(Y=1.5707);const o=I*Math.cos(Y);$=re.x-o*Math.sin(Z),O=re.z-o*Math.cos(Z)}function v3(e,t){xe=!1,za.x=$,za.z=O,Zu(za,Z,e,t),_e&&(hr.x=$,hr.y=la($,O)+1.7,hr.z=O);const o=_e&&y1(hr,za.x,za.z,na,A1);$=o?o.x:za.x,O=o?o.z:za.z}let g3=-1/0,gn;function x3(e,t){g3=performance.now(),e*e+t*t>16&&El(performance.now());const o=2*I*Math.tan(W.fov*Math.PI/360)/j;t/=Math.max(.22,Math.sin(Ml())),v3(e*o,t*o)}function I1(e,t,o,a=0,n=t,i=o){var l;if(Be){$n(e),Z+=a;return}if(ve){$n(e),Ol(a+(n-t)*.004,(i-o)*.004);return}e!==1&&(gn??(gn=I)),Math.abs(e-1)>.001?Dd(performance.now()):Math.abs(a)>.004&&El(performance.now()),t-=cs,o-=fs;const r=(l=W.view)!=null&&l.enabled?W.view.offsetY:0;o+=r,i+=r,n-=cs,i-=fs;const s=y2(t,o,V,j,Z,Ml(),W.fov);if(Z+=a,J=qe(I*e,5.5,32e3),!xe){const d=y2(n,i,V,j,Z,Ml(J),W.fov);$+=s[0]*I-d[0]*J,O+=s[1]*I-d[1]*J}I=J}const hs=Dv(I1);for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,hs.flush,!0);let Ee=null;He.addEventListener("wheel",e=>{if(e.preventDefault(),Ee)return;const t=m3(e,Be),o=e.deltaMode===1?16:e.deltaMode===2?j:1,a=e.deltaX*o,n=e.deltaY*o;if(ve){e.ctrlKey||e.metaKey?$n(Math.exp(n*.01)):Ol(-a*.004,-n*.004);return}if(t==="pinch"){hs.push(n*.01,e.clientX,e.clientY,I);return}hs.flush(),t==="look"||Be&&t==="orbit"?Hl(a*.008,-n*.003):t==="orbit"?(Z+=a*.004,Y=w1(Y,-n*.003)):t==="pan"?x3(a,n):$n(Math.exp(n*.0018))},{passive:!1});const y3={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==He&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(wt.size>=2||[...wt.values()].some(t=>t.pointerType==="touch"))&&(Ee={scale:1,rotation:0,x:e.clientX??V/2,y:e.clientY??j/2}))},y3);window.addEventListener("gesturechange",e=>{if(!Ee)return;e.preventDefault();const t=e.scale>0?e.scale:Ee.scale,o=Number.isFinite(e.rotation)?e.rotation:Ee.rotation;hs.push(Math.log(Ee.scale/t),Ee.x,Ee.y,I),o!==Ee.rotation&&I1(1,Ee.x,Ee.y,(o-Ee.rotation)*Math.PI/180),Ee.scale=t,Ee.rotation=o},y3);window.addEventListener("gestureend",()=>Ee=null,!0);window.addEventListener("blur",()=>{Ee=null,wt.clear()});He.oncontextmenu=e=>e.preventDefault();let wt=new Map,ps=0;("GestureEvent"in window||!CSS.supports("touch-action","none")||!CSS.supports("overscroll-behavior","none"))&&(He.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1}),He.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}));He.onpointerdown=e=>{e.pointerType==="touch"&&(Ee=null),He.setPointerCapture(e.pointerId),wt.set(e.pointerId,e),ps=wt.size>1?10:0,L("#finder").hidden=L("#source").hidden=!0};He.onpointermove=e=>{const t=wt.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;He.style.cursor=w3(e)?"pointer":"grab";return}let o=e.clientX-t.clientX,a=e.clientY-t.clientY;if(ps+=Math.abs(o)+Math.abs(a),wt.size>1){if(wt.size>2){wt.set(e.pointerId,e);return}let n;for(const r of wt.values())r!==t&&(n=r);const i=_v(t,n,e,n);if(i&&!Ee){const{scale:r,rotation:s,startX:l,startY:d,endX:c,endY:u}=i;I1(r,l,d,s,c,u)}ps+=10}else ve?Ol(o*.005,a*.005):!Be&&e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(Z-=o*.006,Y=w1(Y,a*.005)):Be?Hl(-o*.005,a*.005):x3(-o,-a);wt.set(e.pointerId,e)};function w3(e){return _a.find(t=>Math.abs(t.x-e.clientX+cs)<t.w&&Math.abs(t.y-e.clientY+fs)<(t.h||20))}He.onpointerup=e=>{var t;if(wt.delete(e.pointerId)&&!ve&&ps<6&&!e.button){const o=(t=w3(e))==null?void 0:t.id;if(te!=null&&te.active&&!o)return;o&&(te==null||te.close()),oo(o)}};He.onlostpointercapture=He.onpointercancel=e=>{wt.delete(e.pointerId)&&(ps=10)};function ks(e){let t=L("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}const xn=e=>L("#help-"+e).content.textContent;L("#help").onclick=()=>{var n,i;const e=L("#source");if(!e.hidden&&e.querySelector("button"))return e.hidden=!0;const t=matchMedia("(pointer: coarse)").matches,o=ve||Be?"look around":"pan";if(ks([xn(t?"touch":T1?"mac":"mouse").replace("ACTION",o),!t&&!ve&&xn("move").replace("KEYS",zc()),!t&&xn("keys"),xn(ve?"ride":"map"),xn("counts")].filter(Boolean).join(" ")),!t&&!ve){const r=e.firstChild;(i=(n=navigator.keyboard)==null?void 0:n.getLayoutMap)==null||i.call(n).then(s=>{r.data=r.data.replace(zc(),()=>zc(s))}).catch(()=>{})}const a=document.createElement("button");a.textContent=Be?"Switch to pan":"Look around",a.onclick=()=>{Mt(!Be),e.hidden=!0},ve||e.prepend(a)};L("#status").onclick=()=>ks(xn(qo?"recording":Qa?"crossing":Ao?"live":"replay"));L("#search").onclick=()=>{L("#finder").hidden=!L("#finder").hidden,L("input").focus(),D1()};L("input").oninput=D1;function b3(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*j/V)),.12,.064,8.6],["Railway clock",190.34,361.61,V<j?58:52,.415,V<j?.71:.88,38.3],["Station forecourt",141,405,30,V<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,V<j?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,V<j?24:15,1.29,.155,1.62],["Station lantern bearers",V<j?124.65:125.76,401.67,V<j?11.6:10.8,-.34,V<j?.78:.91,8.52],["Station · Hall windows",191.45,348.35,V<j?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,V<j?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,V<j?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,V<j?361.59:361.66,V<j?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,V<j?361.72:361.66,V<j?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,V<j?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,V<j?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,V<j?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,V<j?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",V<j?238.25:235,V<j?419.45:420,V<j?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2]]}function F1(e,t,o,a,n,i){Mt(!1),Ba=!1,pa(""),$=e,O=t,J=o,xo=i?{x:e,z:t,height:i}:null,a!==void 0&&(Z=a),Y=n??(a===void 0?.76:.39),Na=-1/0}let yn,Hr,ld,cd,fd;const Xl=L("#shuffle");Xl.prepend(bs(bg));let Ko=0;function Al(e){te==null||te.close();const t=e??Y6(xt,yn,xt.find(o=>o.id===dt));if(!t){Xl.hidden||L("#finder").hidden?ks("No moving services near central Helsinki right now."):L("#shuffle small").textContent="No nearby rides yet · Try again";return}Nn(),Ba=!1,pa(""),oo(t.id),L("#finder").hidden=L("#source").hidden=!0,L("input").blur(),Na=-1/0,Ko=1,Xn(!0,t.mode!=="ferry",t.mode==="bus"||t.mode==="tram"),I=J}Xl.onclick=()=>Al();function D1(){const e=L("input").value.toLowerCase(),t=L("#results");t.replaceChildren();const o=document.createDocumentFragment(),a=e.trim();Xl.hidden=!!a,a||(L("#shuffle small").textContent="Board a moving service");for(const[n,i,r,s=1200,l,d,c=0]of[["Central Station",153,337,203,.43],["Helsinki Cathedral",731,402,245,.14],["Market Square",783,760,435,1.96],["South Harbour",925,858,340,.42,.235],...b3(),["Station platforms",105,118,120,3.48,.29],["Olympic Stadium",-683,-1450,435,.6,.48],["Hietalahti Market Hall",-522,1264,195,2.45,.41],["Kaapelitehdas",-1996,1438,320,-1.5,.4],["Esplanadi",460,740,368,1.48],...Zh().map(([,...u])=>u),...Jh.map(([,...u])=>u),...t3.map(([,...u])=>u),...M3]){if(!n.toLowerCase().includes(a))continue;const u=document.createElement("button");u.className="place",u.textContent=n,u.onclick=()=>{F1(i,r,s,l,d,c),L("#finder").hidden=!0},t.append(u)}for(let n of xt.filter(i=>(i.mode+" "+i.line+" "+i.to).toLowerCase().includes(e)).sort((i,r)=>+(String(r.line).toLowerCase()===a)-+(String(i.line).toLowerCase()===a)||i.line.localeCompare(r.line,"fi",{numeric:!0})).slice(0,60)){const i=document.createElement("button"),r=document.createElement("b");r.textContent=n.line,r.style.color=fa[n.mode],i.dataset.mode=n.mode,i.append(r,n.to),i.onclick=()=>{pa(""),oo(n.id),xe=!0,Nl(n),L("#finder").hidden=!0},a&&String(n.line).toLowerCase()===a?o.append(i):t.append(i)}t.prepend(o),t.children.length||(t.textContent="No matching vehicles")}let te,Fc=!1;const W0=L("#trips");async function Yl(e=!1,t){if(te!=null&&te.active&&!e)return te.close();if(!Fc){Fc=!0,W0.setAttribute("aria-busy","true"),L("#finder").hidden=L("#source").hidden=!0,L("input").blur(),Nn();try{te??(te=(await yo(async()=>{const{excursions:o}=await import("./excursions-Cpos4NHK.js");return{excursions:o}},__vite__mapDeps([11,2,1,3,12]))).excursions({state:()=>({vehicles:xt,selected:dt,online:Ao,time:Hr,w:V,h:j}),project:(o,a)=>Xr(o,a,H(o,a)+5),view:(...o)=>{F1(...o),I=J,Io=b1(xo,$,O,I),_1()},ride:o=>{const a=xt.find(n=>n.id===o);return a?(a.mode==="metro"?(pa(""),oo(a.id),xe=!0,Nl(a)):Al(a),!0):!1},board:()=>Al()})),te.open(e,t)}catch(o){console.error(o),ks("Side trips could not load. Please reload the map.")}finally{Fc=!1,W0.removeAttribute("aria-busy")}}}W0.onclick=()=>Yl();L("#punch").onclick=()=>Yl(!0);const dd=ht.get("challenge");/^[a-z0-9]{1,12}$/i.test(dd??"")&&window.addEventListener("load",()=>Yl(!1,dd),{once:!0});document.addEventListener("click",e=>{var t,o;te!=null&&te.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&te.close()},!0);window.addEventListener("keyup",Ft.release);for(const e of["blur","focusin","visibilitychange"])window.addEventListener(e,Ft.clear,!0);window.onkeydown=e=>{var t,o;if(!(e.defaultPrevented||e.isComposing||e.target.isContentEditable||(o=(t=e.target).matches)!=null&&o.call(t,"textarea,select"))){if((e.key==="Escape"||e.metaKey||e.ctrlKey||e.altKey)&&Ft.clear(),e.key==="Escape"&&Mt(!1),!(te!=null&&te.active)&&e.target.tagName!=="INPUT"&&!e.altKey&&!e.metaKey&&!e.ctrlKey){if(Ft.press(e,ve)){!e.repeat&&!Be&&!ve&&!e.code.startsWith("Arrow")&&Mt(!0),Nn(),e.preventDefault();return}if(!ve&&e.key.toLowerCase()==="l"&&!e.repeat)return Nn(),L("#source").hidden=!0,Mt(!Be)}if(e.key==="Escape"&&(te!=null&&te.active))return te.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return Yl(e.key.toLowerCase()==="t");e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&Al()}e.key==="Escape"&&(L("#finder").hidden=L("#source").hidden=!0,oo(null))}};const pi=new D;function Xr(e,t,o=4,a={}){return pi.set(e,ee?0:H(e,t)+o,t).project(W),a.x=(1+pi.x)*V/2,a.y=(1-pi.y)*j/2,a.visible=pi.z<1&&pi.z>0,a}const M3=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...rs(t,o)]),My=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...rs(t,o)]);function z3(e){return!ee&&I<850&&e.mode!=="metro"}const pr=nm();let Dc=!0;const mi=[],wn=[],mr=[],Rc=[],Ec=[],vr=new Set,zy={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},gr=new Map;function ky(e){let t=gr.get(e);return t===void 0&&(t=Math.max(18,ne.measureText(e).width/2+10),gr.size>=1024&&gr.clear(),gr.set(e,t)),t}function Uc(e,t,o,a,n,i){var s;const r=Ec[s=_a.length+wn.length]??(Ec[s]={});r.x=t,r.y=o,r.w=a,r.h=i,r.id=n,e.push(r)}function Sy(e,t,o){var r;if(ve||te!=null&&te.quiet||Re!==null||Bn!==null){Dc||(ne.clearRect(0,0,V,j),_a.length=0,vr.clear(),Dc=!0);return}if(Dc=!1,ne.clearRect(0,0,V,j),ne.textAlign="center",ne.textBaseline="middle",mr.length=0,I>720)for(let[s,l,d]of ee?M3:My){let c=Xr(l,d,35);c.visible&&c.x>=-130&&c.x<V+130&&c.y>=-60&&c.y<j+60&&(ee||pr.district(ne,c.x,c.y,s),mr.push({...c,name:s}))}e&&X6(ne,Xr,e,fa[t.mode],I,z3(t)),_a.length=mi.length=wn.length=0;const n=Math.max(130,I*1.35)**2,i=Ye.smoothstep(I,215,285);for(let s of o){if(Vn&&s.mode!==Vn)continue;const l=(s.x-$)**2+(s.z-O)**2;if(!ee&&s.id!==dt&&l>n)continue;const d=Rc[r=mi.length]??(Rc[r]={p:{},v:null}),c=Xr(s.x,s.z,4,d.p);if(!c.visible||c.x<0||c.x>V||c.y<0||c.y>j||I<220&&s.id!==dt&&s.mode!=="metro"&&Iv(W.position,s.x,H(s.x,s.z)+4,s.z,na)||(d.priority=s.id===dt?2:Number(vr.has(s.id)),d.opacity=ee||s.id===dt?1:1-Ye.smoothstep(l/n,.62,1),d.opacity<.05))continue;d.v=s,mi.push(d);const u=fa[s.mode];if(ee){pr.regional(ne,c.x,c.y,zy[s.mode]),Uc(wn,c.x,c.y,6.5,s.id,6.5);continue}if(s.mode==="metro"){ne.globalAlpha=d.opacity;const f=s.id===dt?9:6;ne.fillStyle=u,ne.strokeStyle="white",ne.lineWidth=2,ne.beginPath(),ne.arc(c.x,c.y,f,0,Math.PI*2),ne.fill(),ne.stroke(),Uc(wn,c.x,c.y,f+3,s.id,f+3);continue}i&&(ne.globalAlpha=d.opacity*i,pr.dot(ne,c.x,c.y,u))}if(ne.globalAlpha=1,ee){ne.save(),ne.font="bold 13px Arial",ne.letterSpacing="2px",ne.lineWidth=3.5,ne.lineJoin="round",ne.strokeStyle="#ffffffed",ne.fillStyle="#233847";for(const s of mr)s.y+=im(s,wn),ne.strokeText(s.name,s.x,s.y),ne.fillText(s.name,s.x,s.y);ne.restore()}vr.clear(),mi.sort((s,l)=>l.priority-s.priority||l.p.y-s.p.y),ne.font="bold 14px Arial";for(let{v:s,p:l,opacity:d}of mi){const c=fa[s.mode],u=s.id===dt;let f=l.x,h=l.y-(u&&s.mode!=="metro"?Math.max(57,Math.min(j*.32,j*Po(s.mode)[0]*.63/I)):37),p=ky(s.line);if(!u&&sm(mr,_a,f,h,p,I>5e3)||h<20||f<p||f>V-p||!u&&(h<100&&(f<280||f>V-285)||h>j-110&&Math.abs(f-V/2)<340||f>V-96&&Math.abs(h-j/2)<238))continue;ne.globalAlpha=d,vr.add(s.id),Uc(_a,f,h,p,s.id),ne.fillStyle=c;const m=s.mode==="metro"?l.y-6:Ye.lerp(h+22,l.y,i);ne.fillRect(f-.8,h,1.6,m-h),pr.badge(ne,f,h,p,c,u,ee,s.line)}ne.globalAlpha=1,_a.push(...wn)}const ia=sg(Le,pe,L("#portrait"),uy,Gh.prepare,()=>It),ct={};let Na=-1/0,qc,jc=0,Wc=0,Yr={angle:0,lift:0},ka=0;function V0(e){var no,ma,va,io;Ft.active&&(Re!==null||te!=null&&te.active||document.hidden)&&Ft.clear();const t=Ft.active||Re!==null||xe||wt.size>0||Ee!==null||Math.abs(I-J)>.001*I||Ct(e),o=wl.rate(e,t,I);if(document.hidden||!wl.ready(e,o)){$r.tick(e,!document.hidden),!document.hidden&&!ee&&ed(pe,W,!0),requestAnimationFrame(V0);return}$r.tick(e,!1),me==null||me.begin(e,o,Ko),Ve.value=e*.001,hs.step(e-ka),Ft.active&&(El(e),Ft.step(e-ka,I,_e?v3:wy,h3,_e)),_e&&(ta==null||ta(e,$,O,Z)),Re===null?qc=void 0:qc??(qc=e);const a=Re!==null&&(Re>0||Nh()||e-qc>3200),n=gy(e,a&&!document.hidden);Re!==null?(Re+=n,[$,O,I,Y,Z]=Cv(Re),I*=qe(.85*j/V,1,1.85),J=I):I+=(1-Math.exp(-11.9*Math.min(.09,(e-ka)*.001)))*(J-I);const i=Be&&!_e;i&&by();const r=I<2e3&&!ee&&!dt&&!(te!=null&&te.active)&&!Nr&&L("#finder").hidden,s=o<=12&&r,l=ry(e,$,O,r?I:0,!s),d=l.local;if(xt=l.vehicles,(l.online!==Ao||!Hr&&l.time)&&(fr=0),Ao=l.online,Hr=l.time,yn=Math.floor(Hr),me==null||me.mark(3),Nr&&xt.length&&(Nr=!1,oo(qo||xt[0].id),Xn(!!qo||Qa&&ht.get("view")==="deck",my,n3),I=J),(e-fr>500||!fr)&&(fr=e,l.time)){const K=dp(l.time*1e3);L("time").textContent!==K&&(L("time").textContent=K);const Pe=Ao?"Live":"Replay";L("#status").textContent!==Pe&&(L("#status").textContent=Pe),L("#status").classList.toggle("live",Ao);for(const se of P1)Ic[se]=0;for(const se of xt)Ic[se.mode]++;for(const se of L("nav").children){const F=String(se.dataset.mode?Ic[se.dataset.mode]:xt.length);se.lastChild.textContent!==F&&(se.lastChild.textContent=F)}}let c=xt.find(K=>K.id===dt);dt&&!c&&oo(null);const u=H6(c),f=Math.floor(e/250);if(c){const K=c.mode!=="bus"&&c.mode!=="tram"&&c.mode!=="train";if(ur("#chase",c.mode==="metro"),ur("#cab",K),ur("#seat",K),ur("#alongside",K&&c.mode!=="ferry"),xe){if(ve&&!yt&&!(Xe&&(c.mode==="ferry"||c.mode==="train"))){const se=-c.angle*Math.PI/180,X=(c.mode==="ferry"?se+d3():Xe&&ls?se-i3:Lv(Xe?se-2.225:se,Z,J,G6(c.x,c.z,J,Xe),Xe?(Qe,ae)=>Number.isFinite(na(c.x+Qe,c.z+ae)):void 0))-Z,Q=Math.atan2(Math.sin(X),Math.cos(X)),ke=qe((e-ka)*.001,0,.1);Z+=qe(Q*(1-Math.exp(-ke*5)),-1.7*ke,1.7*ke)}if($=c.x,O=c.z,ve&&!Xe&&c.mode==="train"){const se=-c.angle*Math.PI/180,F=((no=c.railOffsets)==null?void 0:no[2])??0;$+=Math.sin(se)*24+Math.cos(se)*F,O+=Math.cos(se)*24-Math.sin(se)*F}}if((rd!==f||!L("#line").textContent||L("#line").dataset.id!==c.id)&&(rd=f,L("#line").dataset.id=c.id,L("#line").textContent=T0[c.mode]+"  "+c.line,L("#line").style.color=fa[c.mode],L("h2").textContent=c.to,L("p").textContent=(c.speed==null?"—":Math.round(c.speed*3.6))+" km/h   ·   Vehicle "+c.id+(yt?c.mode==="train"?" · Simulated carriage":" · Simulated driver":u?" · Estimated route":"")),ld!==yn||cd!==c.id||fd!==Ao){ld=yn,cd=c.id,fd=Ao;const se=ly(c.id,Ao),F=K6(se.points,se.cursor,yn),X=yn-c.time;L("#telemetry").hidden=!F.path&&!Number.isFinite(c.delay),L(".speed-history").style.color=fa[c.mode],L("#speed-path").setAttribute("d",F.path),L("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/F.scale+")"),L(".timing strong").textContent=X>9?"Stale report":X<0?"Awaiting data":Z6(c.delay),L(".timing small").textContent=X>9?X+" s behind":"vs schedule"}const Pe=ve?"Unlock":xe?"Stop following":"Follow vehicle";L("#follow").textContent!==Pe&&(L("#follow").textContent=Pe)}if($=qe($,$t[0]+100,$t[1]-100),O=qe(O,$t[2]+100,$t[3]-100),(I>2700||J>=Lo)&&r3(),Or&&(q0()||s&&s3())){try{cn=Or(),I<Lo&&cn($,O,Lo,Z,V,j)}catch(K){console.warn("Regional map unavailable",K)}Or=null}const h=I>=Lo+(ee?0:100)&&!!cn;h!==ee&&(ee=h,document.body.classList.toggle("regional",ee),Na=-1/0),ee?cn($,O,I,Z,V,j):cn&&(s||q0())&&cn.resume();const p=Xe&&(c==null?void 0:c.mode)==="train",m=p&&!yt,v=Xe&&(c==null?void 0:c.mode)==="ferry",g=(jt||p&&yt)&&c&&ia.ready(c.mode)&&I<105,x=_e?68*Sl:(m?54:g?V<j?86:74:45)*kl,y=_e?.12:g||m?.169:1;(W.fov!==x||W.near!==y)&&(W.fov=x,W.near=y,W.updateProjectionMatrix());const w=!Be&&!g&&!m&&!v&&dt&&!ee&&V<660&&j>V?Math.min(j*.19,154):0;w&&!((ma=W.view)!=null&&ma.enabled)?W.setViewOffset(V,j,0,w,V,j):!w&&((va=W.view)!=null&&va.enabled)&&W.clearViewOffset();const b=!Be&&!xe&&!ve&&Re===null&&I<600;if(Ba&&b&&I*Math.sin(Y)<70){const K=I*Math.cos(Y),Pe=$+K*Math.sin(Z),se=O+K*Math.cos(Z);if(Math.abs(Pe-W.position.x)+Math.abs(se-W.position.z)>1e-5){const F=y1(W.position,Pe,se,na,A1);F&&($+=F.x-Pe,O+=F.z-se)}}if(Ba=b&&(Ba||Math.abs(J-I)<.01),_e){const K=Uv($,O,na,la);K===!1?(Mt(!0),ks("No open ground nearby. Try Walk over a street or square.")):K&&($=K.x,O=K.z)}const M=ee?0:H($,O),k=p?P4(c,Po(c.mode)[0],H,V<j,g?jt?"seat":"window":a3==="side"?"side":"roof"):v?A4(c,Ve.value,M):yt&&c?S4(c,Po(c.mode)[0],V<j,H,g):null;k&&(Z=k.yaw),Yr=Be?{angle:_e?-us:Y,range:I,lift:0}:p||v||g?{angle:k.pitch,range:k.distance,lift:0}:Tv($,O,Z,(k==null?void 0:k.pitch)??Ml(),(k==null?void 0:k.distance)??I,xe,(K,Pe)=>Math.max(0,na(K,Pe,!!xe)-M),Yr,(e-ka)*.001,(K,Pe)=>(xe?H:la)(K,Pe)-M);const A=1-Math.exp(-.01046*Math.min(90,e-ka));ka=e;const{angle:z,range:S}=Yr;W.position.set($+S*Math.cos(z)*Math.sin(Z),M+S*Math.sin(z),O+S*Math.cos(z)*Math.cos(Z));const P=b1(xo,$,O,S);Io+=(P-Io)*A,Math.abs(Io-P)<.001&&(Io=P);const _=Xe?-c.angle*Math.PI/180:0,C=k?0:Xe&&ls?1.6-Po(c.mode)[0]/2:Xe?Fv(Z-_,S*Math.cos(z),V/j,Po(c.mode)[0],c.mode==="bus"?3.37:Po(c.mode)[1],c.mode==="bus"?.34:.65):0;_e?(W.position.set($,la($,O)+1.7,O),W.rotation.set(us,Z,0,"YXZ")):i?(W.position.copy(re),W.rotation.set(-Y,Z,0,"YXZ")):k?W.lookAt($+k.aim.x,M+k.aim.y,O+k.aim.z):W.lookAt($+Math.sin(_)*C,M+(Xe?1.35:ve?c.mode==="ferry"?4.1:1.8:Io),O+Math.cos(_)*C),ve&&(Vi||ds)&&(hi.setFromQuaternion(W.quaternion,"YXZ"),hi.y+=Vi,hi.x=qe(hi.x+ds,-1.52,1.52),W.quaternion.setFromEuler(hi)),W.updateMatrixWorld(),me==null||me.mark(4);const T=s&&I>850&&e>6500?640:180;Ko!==1&&e-Na>T&&(Zm(e,$,O,I,xe?c:null,u),$6($,O,It,ee?I:Math.min(I,Lo-1),W,pe),Km(e),Na=e),me==null||me.mark(5);const R=k?Math.atan2(W.position.x-$-k.aim.x,W.position.z-O-k.aim.z):Z;L("#north svg").style.transform="rotate("+(R+Vi)+"rad)";const N=ee||Y>1.5?"3D":"2D";L("#tilt").textContent!==N&&(L("#tilt").textContent=N);let oe=S*.828/j,G=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(K=>K/oe>45)||1e3;const q=Math.round(G/oe)+"px";L("#scale").style.width!==q&&(L("#scale").style.width=q);const he=G<1e3?G+" m":G/1e3+" km";L("#scale").textContent!==he&&(L("#scale").textContent=he),ee||me==null||me.gpu();let Ke;if(!ee){wm(ct,$,O,S,W.position),Hu(ct.x,ct.z,ct.range),Hh(ct.x,ct.z,ct.range,xl),Lc.setFromProjectionMatrix(vy.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));const K=Fp(W,I,It,e),Pe=ov(ct.x,ct.z,ct.range,e*.001,W.position,void 0,Lc,K);Ke=Gh(ct.x,ct.z,ct.range,e*.001,d,W.position,Pe,Lc,K,s?1/o:0)}hy(e,W,xt,g,ee,Ke),ee||Fg(ct.x,ct.z,ct.range,It,pe.domElement.height,W.position),ee||qp(pe,Le,$,O,I,Ul()||Ko===1),me==null||me.mark(6);const St=yt&&!g&&!v&&!p&&k;if(_4(pe,Le,St?$+k.aim.x:$,St?O+k.aim.z:O,I,It,e,!Ko&&xe&&c&&!ee&&c.mode!=="metro",!!St),ia.instruments(g||(c==null?void 0:c.mode)==="train"&&I<105?c:null,u,f*.25),ia(d,Vn,c,$,O,I,g,W,ee,ve),fy(!ve&&u&&z3(c)?u:null,c&&fa[c.mode],pe.domElement.height/j),Ko&&++Ko>2&&(Ko=0),me==null||me.mark(7),!ee){Yp(d,Vn,$,O),py(W,e*.001),l5(pe,Le,W,I,It,e,ve&&(c==null?void 0:c.mode)==="ferry"),Dp(pe,Le,ia.mirror),ev();const K=o<=12&&I>850&&e>5500;ed(pe,W);const Pe=gn!==void 0&&I<2300&&Math.abs(I-gn)<=.002*gn,se=(gn!==void 0?Pe:Ft.active||e-g3<55)&&!xe&&Re===null&&I>850,F=!pe.sceneSamples&&I>=22&&o>=30,X=!K&&(I>850||F)&&e>5500&&!xe&&Re===null&&!Ft.active&&!Ee&&!wt.size;b5(pe,Le,W,It,K?e:0,se?e:0,X?e:0,I>850?100:46)}if(gn=void 0,me==null||me.mark(8),Sy(u,c,d),te!=null&&te.active&&te.frame(e),me==null||me.mark(9),me==null||me.finish(ee,I,$,O),e>2700&&!ee){const K=$r.sample(e,o<60);K!==It&&!Ct()&&(It=K,f3())}if(++jc&&e-Wc>1e3){const K=Math.round(jc*1e3/(e-Wc));L("#fps").textContent=K+" FPS"+(o<=15?" · idle":""),e>1500&&(!Gr||!j0||!bl)&&!ee&&((io=window.requestIdleCallback)==null||io.call(window,yy)),!Wn&&e>5e3&&K>=11&&o===12&&I<1750&&!ee&&!Ct()&&Jm($,O,I,()=>!document.hidden&&!Ct()&&Re===null&&!xe&&!ee),jc=0,Wc=e,!L("#finder").hidden&&!L("#results").children.length&&D1()}requestAnimationFrame(V0)}if(!C1&&!Qa&&!qo&&(yl==="day"||yl==="night")){const e=ht.get("view"),t=b3(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks"],a=Kh?Zh():Qh?Jh:e3?t3:null,n=a?(a.find(([i])=>i===e)??a[0]).slice(1):t[o.indexOf(e)]??t[0];F1(...n.slice(1)),I=J,Io=b1(xo,$,O,I)}iu().then(Ay);function Ay(){var e;iy()&&ia.prepareOpening(),pe.extensions.has("KHR_parallel_shader_compile")&&xu(pe,Le,W,It),(e=window.requestIdleCallback)==null||e.call(window,()=>{!document.hidden&&!Ct()&&ia.warmCabins()}),hv(ut,ia.openingLandmarks),m5(ut),requestAnimationFrame(t=>{V0(t),kd(),setTimeout(()=>{L0=M4(ut)},0),setTimeout(()=>{ut.add(x4())},0)})}export{gg as R,bg as S,Ag as X,yo as _,be as a,ms as b,bs as c,Mp as d,jo as e,e5 as f,o0 as g,dx as h,U as i,Z6 as o,yu as s,Ze as u,Ly as w};
