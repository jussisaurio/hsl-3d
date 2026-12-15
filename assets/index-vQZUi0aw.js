const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ortho-stream-BgnIR2iH.js","assets/core-Cl0FQNoU.js","assets/three-B8_Cmz9H.js","assets/vehicle-model-dSlxAUi4.js","assets/traffic-ahead-C8A_J7xO.js","assets/harbor-meshes-BP71dAM-.js","assets/mesh-sphere-DSP8yTmR.js","assets/temporal-CcQ24cMK.js","assets/landmark-meshes-CR1NbRvK.js","assets/overview-CeahOxIH.js","assets/overview-B-YMMjus.css","assets/excursions-DlEvI3Ap.js","assets/excursions-AGU4SNA6.css"])))=>i.map(i=>d[i]);
import{c as Se,W as z3,S as gr,U as xr,t as k3,r as he}from"./three-B8_Cmz9H.js";import{cf as Gt,b as Nt,K as it,ai as Al,am as Pl,aa as be,an as ve,ac as fe,a8 as B,aN as S3,M as re,a9 as kt,cg as $n,g as F,au as Cl,V as bt,a as Xt,ch as Xe,ap as j0,ci as V0,D as Be,I as mo,a0 as cd,bc as On,az as Ht,L as Oa,cj as A3,ck as P3,cb as qt,b0 as $t,cl as Me,C as Fe,cm as At,cn as C3,ax as W0,a_ as eo,co as yt,cp as Ga,cq as _3,ab as le,cr as Mt,cs as _l,ct as je,cu as Ne,cv as T3,cw as Ln,cx as L3,cy as fd,cz as I3,cA as Tl,cB as In,b3 as F3,cC as Ll,cD as Fn,cE as D3,aX as dd,cF as R3,cG as oo,cH as E3,f as U3,aj as q3,bN as j3,ah as ud,ca as V3,cI as hd,cJ as pd,c2 as W3,S as md,cK as B3,aW as B0,cL as N0,cM as E1}from"./core-Cl0FQNoU.js";import Ut from"/hsl-3d/assets/data-e2f6677fdf6aef3c4a381788.js";import{s as We,d as Ia,e as ki,u as lt,c as N3,o as $3,h as O3,w as G3,p as Zr,t as Dn,f as Xn,g as H3,j as X3,k as Yn,r as U1,i as Y3,m as Z3,l as K3,n as Q3,q as q1,v as J3,x as Po,y as ep,z as tp,A as op,B as ko}from"./vehicle-model-dSlxAUi4.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function o(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=o(n);fetch(n.href,i)}})();const ap="modulepreload",np=function(e){return"/hsl-3d/"+e},j1={},vo=function(t,o,a){let n=Promise.resolve();if(o&&o.length>0){let r=function(f){return Promise.all(f.map(c=>Promise.resolve(c).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));n=r(o.map(f=>{if(f=np(f),f in j1)return;j1[f]=!0;const c=f.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${h}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":ap,c||(d.as="script"),d.crossOrigin="",d.href=f,l&&d.setAttribute("nonce",l),document.head.appendChild(d),c)return new Promise((u,p)=>{d.addEventListener("load",u),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return n.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})},V1=36e5,ip=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let W1;const ba=new Map;function $0(e){const t=Math.floor(e/V1);if(!ba.has(t)){W1??(W1=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"}));let o,a;for(const n of W1.formatToParts(t*V1))n.type==="weekday"&&(o=ip.indexOf(n.value)),n.type==="hour"&&(a=Number(n.value));ba.size>=24&&ba.delete(ba.keys().next().value),ba.set(t,{hour:t,day:o,h:a})}return ba.get(t)}function sp(e){const{h:t}=$0(e),o=a=>String(a).padStart(2,"0");return o(t)+":"+o(Math.floor(e/6e4)%60)+":"+o(Math.floor(e/1e3)%60)}function vd(e){for(const t of e)ba.set(t.hour,t)}const Vc=[];function Il(e){let t=!0;function o(){t&&(e(),t=!1)}return Vc.push(o),o}function gd(){if(!Vc.length)return;const e=()=>{Vc.shift()(),gd()};globalThis.requestIdleCallback?requestIdleCallback(e,{timeout:100}):setTimeout(e,0)}const U={value:!1};class rp extends Gt{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const ft=new rp;let Wc=0;function Fl(){Wc++}ft.addEventListener("childadded",Fl);ft.addEventListener("childremoved",Fl);const lp=24;function xd(){return U.value?18:34}const no=new F;function cp(e,t,o,a,n){const i=e.matrixWorld.elements,r=e.projectionMatrix.elements,s=1/r[0],l=1/r[5],f=Math.abs(i[9])+Math.abs(i[1])*s+Math.abs(i[5])*l;no.subVectors(e.position,t);const c=Math.abs(no.x*i[0]+no.y*i[1]+no.z*i[2]),h=Math.abs(no.x*i[4]+no.y*i[5]+no.z*i[6]),d=Math.abs(no.x*i[8]+no.y*i[9]+no.z*i[10]),u=(e.position.y-150)/f-d;return Math.max(o*(c/s+d),a*(h/l+d))<2*(n-2)*u}function fp(){}function dp({child:e}){e.updateMatrixWorld(!0),Fl()}function up(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=fp,e.addEventListener("childadded",dp),e.addEventListener("childremoved",Fl)}let oe;function hp(){const e=new Nt(1,1,{depthTexture:new Al(1,1,Pl),minFilter:it,magFilter:it}),t=new be;t.setAttribute("position",new ve([-1,-1,0,3,-1,0,-1,3,0],3));const o=new fe(t,new B({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new kt},border:{value:0},cubic:{value:!1},toOld:{value:new re},toNew:{value:new re},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`,depthFunc:S3}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new re,view:new re,stamp:-1/0,lens:new Cl,eye:new F,orientation:new $n,previous:new re,current:new re,remaining:0}}function pp(e){oe!=null&&oe.borrowed&&oe.full===e&&(oe.version=-1)}function yr(e,t,o,a,n=null,i=!1,r=490){var z;oe||(oe=hp(),t.add(oe.copy));const{copy:s,target:l,projection:f,view:c}=oe,{width:h,height:d}=e.domElement,u=s.material.uniforms,p=!!n&&i,m=n?i?xd():0:U.value?0:lp,v=h+2*m,g=d+2*m,x=n?h:v,y=n?d:g,w=oe.full===n&&oe.day===U.value&&oe.version===Wc&&oe.border===m&&l.width===x&&l.height===y&&f.equals(o.projectionMatrix)&&a>=oe.stamp,b=w&&c.equals(o.matrixWorldInverse),M=m?oe.lens:o;if(m&&!b){M.copy(o,!1);const k=M.projectionMatrix.elements;k[0]*=h/v,k[5]*=d/g,k[8]*=h/v,k[9]*=d/g,M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),oe.current.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)}const S=i&&o.position.y>=500&&!((z=o.view)!=null&&z.enabled)&&(!!n||!U.value),A=S&&w&&!b&&oe.remaining>0&&a-oe.stamp<37&&Math.abs(oe.orientation.dot(o.quaternion))>.99999999&&oe.eye.distanceTo(o.position)*d*o.projectionMatrix.elements[5]<(n?2*(m-2):40)*(o.position.y-150)&&cp(o,oe.eye,h,d,m);if(u.fresh.value=!A,u.border.value=m,u.cubic.value=p&&U.value,A)oe.remaining--,u.toOld.value.multiplyMatrices(oe.previous,oe.current.invert()),u.toNew.value.copy(u.toOld.value).invert();else if(!b||a-oe.stamp>=r){oe.borrowed=p,oe.border=m,l.setSize(x,y),u.inverseSize.value.set(1/v,1/g),oe.remaining=S?2:0,oe.eye.copy(o.position),oe.orientation.copy(o.quaternion),oe.previous.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),oe.full=n,oe.day=U.value,oe.stamp=a,oe.version=Wc,f.copy(o.projectionMatrix),c.copy(o.matrixWorldInverse);try{e.setRenderTarget(n||l),e.render(ft,M),n&&!p&&(e.setRenderTarget(l),u.image.value=n.texture,u.depths.value=n.depthTexture,s.visible=!0,e.render(s,o))}catch(k){throw oe.version=-1,k}finally{e.setRenderTarget(n),s.visible=!1,u.image.value=l.texture,u.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}p&&(e.setRenderTarget(l),u.image.value=n.texture,u.depths.value=n.depthTexture,s.material.uniformsNeedUpdate=!0),ft.visible=!1,s.visible=!0;try{return e.render(t,o),p?l:n}finally{ft.visible=!0,s.visible=!1}}const yd="/detail-index.pack";function mp(e){return typeof e=="string"&&(e.startsWith("/city/walls/")||e.startsWith("/city/openings/")||e.startsWith("/roofs/survey/")||e.startsWith("/city/detail/")&&!e.endsWith(".json"))}function vp(e,t,o=yd){let a;return function(){return a??(a=t(o).then(async i=>{if(!i.ok)throw Error("Detail index HTTP "+i.status);const r=await i.json();Object.assign(e,r)}).catch(i=>{throw a=void 0,i}))}}var id;const Si=((id=Ut)==null?void 0:id[yd])&&vp(Ut,we);function gp(){Si==null||Si().catch(()=>{})}function ps(e){return!Ut||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(Ut[e]??e.slice(1))}let wd=!0;queueMicrotask(()=>{wd=!1});async function we(e,t){var n,i;wd&&await Promise.resolve(),Si&&!Ut[e]&&mp(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await Si(),(i=t==null?void 0:t.signal)==null||i.throwIfAborted());const o=ps(e),a=await globalThis.fetch(o,t);return!Ut||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}const xp=10.68,yp=`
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
}`;function bd(e,t){let o=0;for(let a=0;a<e.length;a+=8){const n=a+t,i=e[n],r=e[n+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(a!==o&&e.copyWithin(o,a,a+8),o+=8)}return e.subarray(0,o)}const Kl=e=>Math.abs(Math.sin(e)*43758.5453)%1;function wp(e,t,o){return[Kl(e*7+t*13+o*2),.21+.65*Kl(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),Kl(o*7+e*3)]}const Ha={paneImage:{value:null},panePlane:{value:new bt},paneRect:{value:new bt}},ms=`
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
`;function aa(e,t,o,a,n,i,r,s=1){const l=Math.hypot(o,a);o/=l,a/=l;const f=e*a-t*o;return{nx:o,nz:a,offset:e*o+t*a,left:f-n/2,right:f+n/2,bottom:i,top:r,density:s}}function Qa(e,t,o,a,n,i,r){const s=Math.sin(i),l=Math.cos(i);return aa(e+r*s,t+r*l,s,l,o,a,n,.72)}const bp=[Qa(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),Qa(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),Qa(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),Qa(140.26,395.51,11.12,8.02,19.01,.054,1.05),Qa(177.3,382.35,35,4.57,13.95,.054,.4445),Qa(107.08,386.46,27.56,5,13.35,.054,.2805),aa(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],Bc=new Map;function Wi(e,t){t!=null&&t.length?Bc.set(e,t):Bc.delete(e)}function Mp(e){const t=new Map;for(let a=0;a<e.length;a+=8){const[,n,i,r,s,l,f,c]=e.subarray(a,a+8),h=aa(n+.048*s,r+.048*l,s,l,f,i-c/2,i+c/2),d=Math.round(h.nx*2e3)+":"+Math.round(h.nz*2e3)+":"+Math.round(h.offset*10),u=t.get(d);if(!u){h.area=f*c,t.set(d,h);continue}u.left=Math.min(u.left,h.left),u.right=Math.max(u.right,h.right),u.bottom=Math.min(u.bottom,h.bottom),u.top=Math.max(u.top,h.top),u.area+=f*c}const o=[...t.values()];for(const a of o)a.density=Math.min(.83,a.area/((a.right-a.left)*(a.top-a.bottom)));return o}const Md=new Xt,Kr=new re,Zn=new F,xo=new Float64Array(24),zp=new Float64Array(24);function kp(e){Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Md.setFromProjectionMatrix(Kr)}function Sp(e,t){const{nx:o,nz:a,offset:n,left:i,right:r,bottom:s,top:l}=e,f=o*t.x+a*t.z-n;if(f<.38||f>104)return 0;const c=t.x*a-t.z*o;if(c<i-105||c>r+105||t.y>l+78)return 0;let h=xo,d=zp,u=8;xo[0]=xo[6]=i,xo[2]=xo[4]=r,xo[1]=xo[3]=s,xo[5]=xo[7]=l;for(const g of Md.planes){const x=g.normal,y=x.x*a-x.z*o,w=g.constant+n*(x.x*o+x.z*a);let b=0,M=h[u-2],S=h[u-1],A=y*M+x.y*S+w;for(let k=0;k<u;k+=2){const P=h[k],_=h[k+1],C=y*P+x.y*_+w;if(A<0!=C<0){const T=A/(A-C);d[b++]=M+T*(P-M),d[b++]=S+T*(_-S)}C>=0&&(d[b++]=P,d[b++]=_),M=P,S=_,A=C}if(b<6)return 0;u=b;const z=h;h=d,d=z}let p=0,m,v;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let g=0;g<=u;g+=2){const x=h[g%u],y=h[g%u+1];Zn.set(o*n+a*x,y,a*n-o*x).applyMatrix4(Kr),g&&(p+=m*Zn.y-v*Zn.x),m=Zn.x,v=Zn.y,e.lo=Math.min(e.lo,x),e.hi=Math.max(e.hi,x),e.min=Math.min(e.min,y),e.max=Math.max(e.max,y)}return Math.abs(p)*.125*e.density*(1-Xe.smoothstep(f,65,104))}function Ap(e,t,o,a){const{nx:n,nz:i,offset:r}=o,s=n*t.x+i*t.z-r,l=t.x*i-t.z*n;e.position.set(t.x-2*s*n,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-n,-i),0);const f=.11+.06*(o.hi-o.lo),c=.11+.06*(o.max-o.min),h=o.lo-f,d=o.hi+f,u=o.max+c,p=o.min-c;a.set(h,p,1/(d-h),1/(u-p)),e.near=s+.21,e.far=s+480;const m=e.near/s;e.projectionMatrix.makePerspective((l-d)*m,(l-h)*m,(u-t.y)*m,(p-t.y)*m,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const Ai=new Cl,B1=new F;Ai.isGlazingCamera=!0;let Nc,yo,Ql,N1=-1/0,$1=-1/0,O1=-1/0;const wr=new bt,zd=new bt,$c=new Xt;let Pi=!1;function Pp(e,t,o,a){var x;Pi=!1;const{panePlane:n}=Ha,i=e.position,r=Se(),s=Math.min(60,a-O1);O1=a;const l=n.value.w;if(wr.copy(n.value).w=0,t>155||i.y>94||o<.69){yo=null;return}kp(e);let f=0,c=0,h;function d(y){for(const w of y){const b=Sp(w,i),M=b*(w===yo?1.26:1);w===yo&&(c=b),M>f&&(f=M,h=w)}}d(bp);for(const[y,w]of Bc)y.visible&&((x=y.parent)!=null&&x.visible)&&d(w);const u=r?.065:.018;if(f<u){yo=null;return}if(h!==yo&&c>u&&Ql===U.value&&l>.03){wr.w=Math.max(0,l-s/92);return}const p=h;p!==yo&&($1=a-(yo?0:136));const m=p!==yo||Ql!==U.value,g=B1.distanceToSquared(i)<4e-4?r?82:32:r?32:12;return(m||a-N1>=g)&&(yo=p,Ql=U.value,N1=a,B1.copy(i),Ap(Ai,i,p,zd),$c.setFromProjectionMatrix(Kr.multiplyMatrices(Ai.projectionMatrix,Ai.matrixWorldInverse)),Pi=!0,Nc??(Nc=new Nt(r?320:640,r?192:384,{minFilter:it}))),wr.set(p.nx,p.nz,p.offset,Xe.smoothstep(f,u,u*2.7)*Xe.smoothstep(a-$1,0,136)),Pi?$c:null}function Cp(e,t,o){const{paneImage:a,panePlane:n,paneRect:i}=Ha;if(Pi){Pi=!1,n.value.w=0,i.value.copy(zd);const r=e.getRenderTarget();a.value=null;try{o==null||o($c),e.setRenderTarget(Nc),e.render(t,Ai)}finally{o==null||o(),e.setRenderTarget(r),a.value=Nc.texture}}n.value.copy(wr)}const et=new j0(-1,1,1,-1,.5,2400),kd=new F(.72,1,.54).normalize();et.position.copy(kd);et.lookAt(0,0,0);et.layers.set(1);const _p=new V0({side:Be,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),ce={sunScroll:{value:new kt},sunDepth:{value:null},sunMatrix:{value:new re},sunParams:{value:new F(0,0,0)}},ge=`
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
`;function Tp(e,t,o,a,n){const i=e>0?8-e:0,r=t>0?8-t:0;e&&G1(i,0,Math.abs(e),8,o,a,n),t&&G1(Math.max(0,-e),r,8-Math.abs(e),Math.abs(t),o,a,n)}function G1(e,t,o,a,n,i,r){for(let s=t;s<t+a;){const l=s+i&7,f=Math.min(8-l,t+a-s);for(let c=e;c<e+o;){const h=c+n&7,d=Math.min(8-h,e+o-c);r(c,s,h,l,d,f),c+=d}s+=f}}let Ls,Is,H1,Oc=850,Sd=!1,Zt,Ci=!0,Gc,Hc,xn;const Xo=new F,Lp=et.quaternion.clone().invert();function ra(){Ci=!0}function Ip(e,t,o,a,n,i=!1){const r=ce.sunParams.value;if(r.z=U.value?1-Xe.smoothstep(n,850,1550):0,!r.z)return;const s=Sd&&n<Oc;if(i&&Zt&&xn&&!s)return;if(!Zt){const p=Se()?1024:2048;p===1024&&(Oc=1300);const m=new Al(p,p,Pl);m.wrapS=m.wrapT=mo,m.compareFunction=cd,m.magFilter=m.minFilter=it,Zt=new Nt(p,p,{format:On,depthTexture:m}),r.x=1/p}const l=n<86||xn===160&&n<116,f=n>440||xn===1024&&n>=300,c=l?160:f?1024:448,h=c/8;Xo.set(o,18,a).applyQuaternion(Lp);const d=Math.round(Xo.x/h)*h,u=Math.round(Xo.y/h)*h;!Ci&&!s&&Gc===d&&Hc===u&&xn===c||Fp(e,t,d,u,c,n)}function Fp(e,t,o,a,n,i){const r=ce.sunParams.value,s=n/8,l=(o-Gc)/s,f=(a-Hc)/s,c=!Ci&&n===xn&&n===1024&&Math.abs(o-Ls)<=n&&Math.abs(a-Is)<=n&&i>=Oc&&Math.abs(Xo.z-H1)<400&&Math.abs(l)+Math.abs(f)===1;c||(Ls=o,Is=a,H1=Xo.z,Xo.set(o,a,Xo.z).applyQuaternion(et.quaternion),et.position.copy(Xo).addScaledVector(kd,1200),et.updateMatrixWorld());const h=(o-Ls)/s&7,d=(a-Is)/s&7,u=o-Ls-n/2,p=a-Is-n/2,m=Zt.width/8;function v(b,M,S,A){et.left=u+b*s,et.bottom=p+M*s,et.right=et.left+S*s,et.top=et.bottom+A*s,et.updateProjectionMatrix()}function g(b,M,S,A,z,k){v(b,M,z,k),Zt.viewport.set(S*m,A*m,z*m,k*m),Zt.scissor.copy(Zt.viewport),Zt.scissorTest=c,e.setRenderTarget(Zt),e.render(t,et)}Ci=!1;const x=e.getRenderTarget(),y=t.overrideMaterial,w=t.background;try{t.background=null,t.overrideMaterial=_p,c?Tp(l,f,h,d,g):g(0,0,0,0,8,8),v(0,0,8,8),ce.sunScroll.value.set(h/8,d/8),r.y=n/Zt.width*1.35,ce.sunMatrix.value.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Sd=c,Gc=o,Hc=a,xn=n,ce.sunDepth.value=Zt.depthTexture}catch(b){throw Ci=!0,b}finally{e.setRenderTarget(x),t.overrideMaterial=y,t.background=w}}function Dp(e,t=!1,o){const a=t?o??new Int8Array(e.length/5*4):new Float32Array(e.length/5*3);for(let n=0,i=0;n<e.length;n+=15){const r=e[n+5]-e[n],s=e[n+6]-e[n+1],l=e[n+7]-e[n+2],f=e[n+10]-e[n],c=e[n+11]-e[n+1],h=e[n+12]-e[n+2],d=s*h-l*c,u=l*f-r*h,p=r*c-s*f,m=Math.sqrt(d*d+u*u+p*p)||1,v=t?Math.round(127*d/m):d/m,g=t?Math.round(127*u/m):u/m,x=t?Math.round(127*p/m):p/m;for(let y=n;y<n+15;y+=5)a[i++]=v,a[i++]=g,a[i++]=x,t&&(a[i++]=0)}return a}const X1=827085640,Rp=843862856,Y1=860640072,Ep=877417288,Jl=128,Up=Uint16Array.from({length:216},(e,t)=>512|t%6|Math.floor(t/6)%6<<3|Math.floor(t/36)<<6);function qp(e,t=0,o){const a=new Uint8Array(e,t),n=new DataView(e,t);if(a.length<8&&!t)return e;const i=n.getUint32(0,!0),r=i===Ep;if(!r&&i!==Y1&&i!==Rp&&i!==X1){if(t)throw Error("Missing survey stream");return e}const s=n.getUint32(4,!0);if(!s||s%3||s>(r?1.5:.5)*a.length)throw Error("Invalid survey size");const l=new Uint32Array(new ArrayBuffer(s*20),0,s*5),f=new Float32Array(l.buffer),c=new Float32Array(2),h=new Float32Array(2);let d=8;for(const u of[0,3]){const p=u===0?3:2,m=n.getUint32(d,!0),v=n.getUint32(d+4,!0);d+=8;const g=u===3&&(r||i===Y1),x=d+v;let y=x+(g?6*m+8*Math.ceil(m/Jl):m*p*4);if(m>s||y>a.length)throw Error("Truncated survey");const w=new Uint32Array(m),b=new Uint32Array(p);let M=0,S=d,A=1;if(r&&(d+=s/3,d>x))throw Error("Truncated survey tags");for(let z=u;z<l.length;z+=5){let k=5,P;if(r){if(A===1&&(A=Up[a[S++]],!A))throw Error("Invalid survey tags");k=A&7,A>>>=3}let _=-1;if(k===5){let C=0,T=0;do{if(d>=x||T>21)throw Error("Invalid survey code");P=a[d++],C|=(P&127)<<T,T+=7}while(P&128);if(C>M||r&&!C)throw Error("Invalid survey reference");C&&(_=w[M-C])}else if(k&&(_=z-5*k,_<u))throw Error("Invalid recent corner");if(_>=0)l[z]=l[_],l[z+1]=l[_+1],p===3&&(l[z+2]=l[_+2]);else{if(M>=m)throw Error("Missing survey literal");if(g){if(M%Jl===0){const C=x+6*m+8*(M/Jl);c[0]=n.getFloat32(C,!0),c[1]=n.getFloat32(C+4,!0)}for(let C=0,T=x+M;C<2;C++,T+=3*m){const D=a[T]|a[T+m]<<8,O=D>>>1^-(D&1);let K=a[T+2*m];if(K===255){K=0;let G=0;do{if(y>=a.length||G>28||(P=a[y++],G===28&&P>15))throw Error("Invalid atlas correction");K|=(P&127)<<G,G+=7}while(P&128)}f[z+C]=h[C]+O*c[C],l[z+C]+=K>>>1^-(K&1),h[C]=Number.isFinite(f[z+C])?f[z+C]:0}}else for(let C=0,T=x+M;C<p;C++,T+=4*m){const D=a[T]|a[T+m]<<8|a[T+2*m]<<16|a[T+3*m]<<24;i===X1?l[z+C]=D:l[z+C]=b[C]=b[C]+(D>>>1^-(D&1))}w[M++]=z}}if(M!==m||d!==x)throw Error("Invalid survey dictionary");d=y}if(d!==a.length)throw Error("Unexpected survey bytes");return l.buffer}const jp=826561352,ec=96;async function Vp({source:e}){const t=await e.arrayBuffer();if(t.byteLength<ec)throw Error("Short detail header");const[o,a,n,i]=new Uint32Array(t,0,4),r=ec+i*4;if(o!==jp||n>1||!a||a%3||i!==Math.ceil(a/96)*6||r+8>t.byteLength||new DataView(t).getUint32(r+4,!0)!==a)throw Error("Invalid compiled detail");const s=new Float64Array(t,16,10);if(!s.every(Number.isFinite)||s[9]<0)throw Error("Invalid detail bounds");const l=new Float32Array(qp(t,r));return{vertices:l,normals:Dp(l),boxes:new Float32Array(t,ec,i).slice(),bookshop:!!n,min:[s[0],s[1],s[2]],max:[s[3],s[4],s[5]],center:[s[6],s[7],s[8]],radius:s[9]}}let Ja,Wp=0,tc=!1;const en=new Map;function Fo(e,t={},o){async function a(){const n=o&&await Vp(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:n}:i}return tc||typeof Worker>"u"?a():new Promise((n,i)=>{const r=()=>a().then(n,i);if(!Ja){try{Ja=new Worker(new URL("/hsl-3d/assets/decode-map.worker-B4gAzaK4.js",import.meta.url),{type:"module"})}catch{tc=!0,r();return}Ja.onmessage=({data:{id:l,image:f,mesh:c,error:h}})=>{const d=en.get(l);en.delete(l),h?d.reject(new Error(h)):d.resolve(c?{image:f,mesh:c}:f)},Ja.onerror=()=>{tc=!0,Ja.terminate();for(const l of en.values())l.fallback();en.clear()}}const s=++Wp;en.set(s,{resolve:n,reject:i,fallback:r});try{Ja.postMessage({id:s,source:e,options:t,page:o})}catch{en.delete(s),r()}})}async function Ad(e,t){const o=await we(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const a=await Fo(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(a.close(),t.throwIfAborted()),a}function Z1(e,t){const{width:o,height:a}=t;e.drawImage(t,0,0);const{data:n}=e.getImageData(0,0,o,a);for(let i=0;i<n.length;i+=4){const r=n[i],s=n[i+2],l=Math.min(1,Math.max(0,(r-s-20)/61));n[i+3]=l*Math.max(0,r-157)*2.6}return{data:new Uint8Array(n.buffer),width:o,height:a}}function Bp(){var c,h,d;const e=new Ht(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Oa,e.magFilter=it,e.needsUpdate=!0;const t="/facades.webp",o="/facades-small.webp";let a=!1,n=0,i;const r=(h=(c=globalThis.document)==null?void 0:c.getElementById)==null?void 0:h.call(c,"city"),s=e.image;function l(u,p){u.width<=e.image.width||(e.dispose(),i=p,e.image=u,e.source.dataReady=!0,e.needsUpdate=!0)}r&&typeof createImageBitmap=="function"&&(e.onUpdate=()=>{!i||e.image===s||(e.image.data=null,e.source.dataReady=!1)},r.addEventListener("webglcontextlost",()=>e.dispose()),r.addEventListener("webglcontextrestored",async()=>{if(e.image.data||!i)return;const u=i;e.image=s,e.source.dataReady=!0,e.needsUpdate=!0;try{const p=await createImageBitmap(u);try{const m=new OffscreenCanvas(p.width,p.height);l(Z1(m.getContext("2d"),p),u)}finally{p.close()}}catch{if(i!==u)return;a=!1,n=0,e.userData.upgrade()}}));function f(u){function p(){u===o?e.userData.upgrade():(a=!1,n=performance.now()+3e4)}function m(){new A3().load(ps(u),v=>{const g=document.createElement("canvas");g.width=v.width,g.height=v.height,l(Z1(g.getContext("2d"),v))},void 0,p)}if(typeof OffscreenCanvas>"u")return m();we(u).then(v=>v.blob()).then(v=>{const g=new Worker(new URL("/hsl-3d/assets/facade.worker-BA0LPYwI.js",import.meta.url),{type:"module"});g.onmessage=({data:x})=>{g.terminate(),x?l(x,v):m()},g.onerror=()=>{g.terminate(),m()},g.postMessage(v)}).catch(m)}return e.userData.upgrade=()=>{a||performance.now()<n||(a=!0,f(t))},(d=Ut)!=null&&d[o]&&Se()?f(o):e.userData.upgrade(),e}const xe=`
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
`,Ve={value:0},Pa={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new bt)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function Np(e,t,o,a){let n=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,a-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(Pa.ferries.value[n].set(i.x,i.z,-Math.sin(r),Math.cos(r)),Pa.bends.value[n]=i.bend||0,Pa.speeds.value[n]=Xe.smoothstep(i.speed||0,.35,5.6),++n===4)break}Pa.boatCount.value=n}const An={cloudDome:{value:null},domeReady:{value:!1}},Dl=`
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
`,$p=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${Dl}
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
`;async function Op(){try{return await new Promise((e,t)=>{const o=new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"});o.onmessage=({data:a})=>e(a),o.onerror=o.onmessageerror=()=>{o.terminate(),t(Error("Sea worker unavailable"))}})}catch{const e=await we("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Gp(e){const t=new Ht(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=mo,t.generateMipmaps=!0,t.anisotropy=Se()?1:2,t.magFilter=it,t.minFilter=Oa,t.needsUpdate=!0,Pa.waveField.value=t,Op().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=new Ht(o,256,256,On);n.wrapS=n.wrapT=mo,n.generateMipmaps=!0,n.magFilter=it,n.minFilter=P3,n.needsUpdate=!0;const i=Se();Ad(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new qt(s);l.wrapS=mo,l.needsUpdate=!0,An.cloudDome.value=l,An.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new fe(new $t(2,2),new B({depthWrite:!1,uniforms:{daylight:U,waveTime:Ve,...An,weather:{value:n}},vertexShader:`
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
      ${Dl}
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
      }`}));r.renderOrder=100,r.frustumCulled=!1,r.onBeforeRender=()=>{Ve.value=performance.now()*.001},e.add(r)}const _i=[];let Pd=-1/0,K1=-1/0,Q1=-1/0;function Rl(e){Pd=e+85}function St(e=performance.now()){return e<Pd}function Hp(e=performance.now()){return El(e)||St(e)&&e<Q1?!0:(Q1=e+330,!1)}function Xc(e){if(El(e)||St(e)&&e-K1<_i[0].interval){requestAnimationFrame(Xc);return}K1=e,_i.shift().resolve(),_i.length&&requestAnimationFrame(Xc)}function Ye(e=125){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(t=>{_i.push({resolve:t,interval:e}),_i.length===1&&requestAnimationFrame(Xc)})}let O0=-1/0,Bi=-1/0;function Cd(e){Rl(e),e-Bi>120&&(O0=e),Bi=e}function El(e=performance.now()){return e-Bi<100&&e-O0<720}function Ul(e=performance.now()){return e-Bi<2800}function Xp(e=performance.now()){return e-Bi<620&&e-O0<1450}function Yp(){const e=[],t=[],o=[];for(const[r,s,l,f]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[c,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c*r,h*s,l),t.push(f);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,f=r*4+(s+1)%4;o.push(l,f,f+4,l,f+4,l+4)}const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(a,a+1,a+2,a,a+2,a+3);const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(n,n+1,n+2,n,n+2,n+3);const i=new be;return i.setAttribute("position",new ve(e,3)),i.setAttribute("part",new ve(t,1)),i.setIndex(o),i}const _d=Yp(),Td=`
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
 }`,Ld=`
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
 ${ms}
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
 }`;let Fs;function Zp(){return Fs||(Fs=new Me(_d,new B({vertexShader:Td,fragmentShader:Ld,transparent:!0,depthWrite:!1}),1),Fs.setColorAt(0,new Fe)),Fs}function Kp(e,t,o){const a=new B({uniforms:{daylight:U,...ce,...Ha,facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:Td,fragmentShader:Ld}),n=new Me(_d,a,e.length/8);return n.name="Recessed windows",n.renderOrder=-2,Id(n,e,o),n}function Id(e,t,o){let a=0;const n=o?new Float32Array(t.length):t,i=new re,r=new Fe;for(let s=0;s<t.length;s+=8){const[,l,f,c,h,d,u,p]=t.subarray(s,s+8);o&&(l-o.x)**2+(c-o.z)**2>21025||(o&&n.set(t.subarray(s,s+8),a*8),i.set(d*u,0,h,l,0,p,0,f,-h*u,0,d,c,0,0,0,1),e.setMatrixAt(a,i),r.fromArray(wp(l,f,c)),e.setColorAt(a++,r))}e.count=a,e.visible=a>0,e.boundingSphere=null;for(const s of[e.instanceMatrix,e.instanceColor])!s||!a||(s.clearUpdateRanges(),s.addUpdateRange(0,a*s.itemSize),s.needsUpdate=!0);Wi(e,Mp(n.subarray(0,a*8))),o&&(e.userData.center={x:o.x,z:o.z})}function Fd(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.panes&&(Wi(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}function Dd(e,t,o){var s;if(t>131){Fd(e);return}const a=e.userData.windowJob;if(a){const l=(s=a.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&Id(a.panes,a.data,o);return}if(t>98)return;const n=e.userData.windowJob={controller:new AbortController},i=n.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;we("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)){if(l.byteLength%32)throw Error("Invalid opening records");await Ye(),!i.aborted&&(n.data=new Float32Array(l),e.name==="17-74616-37937"&&(n.data=bd(n.data,1)),n.panes=Kp(n.data,r,o),e.add(n.panes))}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function Qp(){const e=new Map;function t(o,a,n,i){let r=e.get(o);if(!r){r=document.createElement("canvas"),r.width=Math.ceil(a*2),r.height=n*2;const s=r.getContext("2d");s.setTransform(2,0,0,2,r.width/2,n),i(s),e.size>=80&&e.delete(e.keys().next().value),e.set(o,r)}return r}return{district(o,a,n,i){const r=t("district/"+i,180,32,s=>{s.textAlign="center",s.textBaseline="middle",s.font="600 11px Arial",s.letterSpacing="2.6px",s.fillStyle="#f1f7ffcc",s.shadowColor="black",s.shadowBlur=7,s.fillText(i,0,0)});o.drawImage(r,a-90,n-16,180,32)},regional(o,a,n,i){const r=t("r"+i,10,10,s=>{s.fillStyle=i,s.strokeStyle="white",s.beginPath(),s.arc(0,0,3.5,0,2*Math.PI),s.fill(),s.stroke()});o.drawImage(r,a-5,n-5,10,10)},dot(o,a,n,i){const r=t(i,42,42,s=>{s.fillStyle=s.shadowColor=i,s.shadowBlur=14,s.beginPath(),s.arc(0,0,4,0,7),s.fill(),s.shadowBlur=0,s.fillStyle="white",s.beginPath(),s.arc(0,0,2,0,7),s.fill()});o.drawImage(r,a-21,n-21,42,42)},badge(o,a,n,i,r,s,l,f){const c=r+(s?"s":"n")+(l?"r":"l")+f,h=t(c,2*i+36,64,d=>{d.shadowColor="#030819",d.shadowBlur=l?4:12,d.shadowOffsetY=4,d.beginPath(),d.roundRect(-i,-13,i*2,26,9),d.fillStyle=s?r:"#091526",d.fill(),d.shadowBlur=d.shadowOffsetY=0,d.strokeStyle=s?"white":r,d.lineWidth=1.6,d.stroke(),d.fillStyle=s?"#071221":"white",d.textAlign="center",d.textBaseline="middle",d.font="bold 14px Arial",d.fillText(f,0,1)});o.drawImage(h,a-h.width/4,n-32,h.width/2,64)}}}const mi=[0,-18,18,-34,34],Ds=new Uint32Array(mi.length);function Jp(e,t){Ds.fill(0);for(const a of t){if(Math.abs(a.x-e.x)>=55)continue;const n=a.y-e.y;if(!(Math.abs(n)>=46))for(let i=0;i<mi.length;i++)Math.abs(n-mi[i])<12&&Ds[i]++}let o=0;for(let a=1;a<mi.length;a++)Ds[a]<Ds[o]&&(o=a);return mi[o]}function em(e,t,o,a,n,i){for(const l of e)if(Math.abs(l.x-o)<n+52&&Math.abs(l.y-a)<24)return!0;const r=n+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-a)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}function tm(){let e,t=0,o=0;return(a,n,i,r,s)=>{const l=e;e={now:a,x:n,z:i,id:r==null?void 0:r.id};const f=(a-(l==null?void 0:l.now))/1e3;if(!l||f<=0||f>.6||l.id!==e.id){t=o=0;return}const c=(n-l.x)/f,h=(i-l.z)/f,d=c*t+h*o>.85*Math.hypot(c,h)*Math.hypot(t,o);t=c,o=h;const u=Math.hypot(c,h);if(!d||u<(r?2:12)||u>(r?60:450))return;const p=Math.min(145,u*(r?2.5:.85)),m=c/u,v=h/u,g=r&&(s==null?void 0:s.line);if(g){let x=625,y,w,b;for(let M=1;M<g.length;M++){const S=g[M-1],A=g[M],z=A[0]-S[0],k=A[1]-S[1],P=z*m+k*v;if(P<=0||P*P<.36*(z*z+k*k))continue;const _=Math.max(0,Math.min(1,((n-S[0])*z+(i-S[1])*k)/(z*z+k*k))),C=S[0]+_*z,T=S[1]+_*k,D=(C-n)**2+(T-i)**2;D<x&&(x=D,y=M,w=C,b=T)}if(y){let M=p,S=w,A=b;for(let z=y;z<g.length;z++){const k=g[z][0]-S,P=g[z][1]-A,_=Math.hypot(k,P);if(_>=M)return{x:n+S-w+k*M/_,z:i+A-b+P*M/_};M-=_,S=g[z][0],A=g[z][1]}return}}return{x:n+p*m,z:i+p*v}}}function om(){let e,t,o=0,a=0;function n(i){e.controller.abort(),e=null,o=i+1e4}return{demand(i){a+=i?1:-1},take(i){if((e==null?void 0:e.page)!==i)return;const r=e.task;return e=null,r},discard(i){(e==null?void 0:e.state)===i&&n(performance.now()),(t==null?void 0:t.state)===i&&(t=null)},update(i,r,s,l){if(e&&(i-e.time>25e3||i-e.time>4e3&&!e.ready)&&n(i),!s||a||e||i<o){t=null;return}if((t==null?void 0:t.page)!==s||i-t.time>550){t={page:s,state:r,time:i};return}t=null;const f=new AbortController,c=e={state:r,page:s,controller:f,time:i};c.task=l(s,r,f.signal).then(h=>(c.ready=!0,h)).catch(()=>(e===c&&n(performance.now()),null))}}}const am=96,Ca=am;function nm(e,t=5,o,a){const n=o?o.length:e.length/t,i=a??new Float32Array(Math.ceil(n/Ca)*6);for(let r=0,s=0;r<n;r+=Ca){let l=1/0,f=1/0,c=1/0,h=-1/0,d=-1/0,u=-1/0;for(let p=r,m=Math.min(r+Ca,n);p<m;p++){const v=(o?o[p]:p)*t;l=Math.min(l,e[v]),h=Math.max(h,e[v]),f=Math.min(f,e[v+1]),d=Math.max(d,e[v+1]),c=Math.min(c,e[v+2]),u=Math.max(u,e[v+2])}i[s++]=l-.1,i[s++]=f-.1,i[s++]=c-.1,i[s++]=h+.1,i[s++]=d+.1,i[s++]=u+.1}return i}const Qr=new Xt,vi=Qr.planes.slice(),oc=new re,ac=new re,J1=new re,ef=new re;let tf=!1;function im(e,t){if(!(tf&&oc.equals(e.projectionMatrix)&&ac.equals(e.matrixWorldInverse)&&J1.equals(t))){oc.copy(e.projectionMatrix),ac.copy(e.matrixWorldInverse),J1.copy(t),ef.multiplyMatrices(oc,ac),Qr.setFromProjectionMatrix(ef.multiply(t));for(const o of Qr.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;tf=!0}}let Ma=6;function Ni(e,t){for(let o=0;o<Ma;o++){const a=vi[o],n=a.normal;if(n.x*e[t+a.xCorner]+n.y*e[t+a.yCorner]+n.z*e[t+a.zCorner]+a.constant<0)return o&&(vi[o]=vi[0],vi[0]=a),!1}return!0}const ql=16,To=ql*6;function of(e,t){const o=t??new Float32Array(Math.floor(e.length/To)*6);for(let a=0,n=0;n<o.length;a+=To,n+=6)for(let i=0;i<3;i++){let r=e[a+i],s=e[a+i+3];for(let l=a+i+6;l<a+To;l+=6)r=Math.min(r,e[l]),s=Math.max(s,e[l+3]);o[n+i]=r,o[n+i+3]=s}return o}function af(e,t,o,a){for(;o<a;)if(o%To===0&&o+To<=a&&!Ni(t,o/ql))o+=To;else{if(Ni(e,o))break;o+=6}return o}function nf(e,t,o,a){for(;o>a;)if(o%To===0&&o-To>=a&&!Ni(t,o/ql-6))o-=To;else{if(Ni(e,o-6))break;o-=6}return o}const sf=new F;function sm(e,t,o){const a=new At,n=new At,i=new re;for(let r=0;r<o.length;r+=3)a.expandByPoint(sf.fromArray(o,r));for(let r=o.length*ql;r<t.length;r+=3)a.expandByPoint(sf.fromArray(t,r));return n.copy(a),e.intersectsFrustum=function(r){return r.intersectsObject(this)?(i.equals(this.matrixWorld)||(i.copy(this.matrixWorld),n.copy(a).applyMatrix4(i)),r.intersectsBox(n)):!1},a}function rm(e,t,o){var a;for(let n=0;n<e.length;n++){if(o&&!o.has(n))continue;const i=(a=e[n].geometry.userData).hidden??(a.hidden=[]);i.length=0;for(const r of t.keys())for(const s of r.ranges)s[0]===n&&i.push(s);i.sort((r,s)=>r[1]-s[1])}}function vs(e,t,o,a=!1){const n=e.geometry,i=of(t),r=!o&&t.length?sm(e,t,i):null,s=288,l=48,f=1+Math.floor(t.length/(a?l:s)),c=f+(a?9:0);let h=new Int32Array(c),d=new Int32Array(c),u,p,m,v,g,x;function y(w,b){for(;v&&g<v.length;){const M=v[g],S=M[1],A=S+M[2];if(S>=b)break;if(S>w&&(h[m]=w*x,d[m++]=S-w),A>=b)return;w=Math.max(w,A),g++}b>w&&(h[m]=w*x,d[m++]=b-w)}return e.onBeforeRender=function(w,b,M,S,A,z){var O,K;o==null||o(w,b,M),m=0,p=n.drawRange.count;const k=Math.min(p,((O=n.index)==null?void 0:O.count)??n.attributes.position.count);if(!k)return;im(M,this.matrixWorld),Ma=0;for(let G=0;G<6;G++){const q=Qr.planes[G],de=q.normal;r&&de.x*(de.x>0?r.min.x:r.max.x)+de.y*(de.y>0?r.min.y:r.max.y)+de.z*(de.z>0?r.min.z:r.max.z)+q.constant>=0||(vi[Ma++]=q)}if(v=n.userData.hidden,!Ma&&!(v!=null&&v.length)){n.setDrawRange(0,k);return}const P=Ma?af(t,i,0,t.length):0;if(P===t.length){n.setDrawRange(0,0);return}const _=Ma?nf(t,i,t.length,P+6):t.length;let C=P/6*Ca;const T=Math.min(k,_/6*Ca);if(g=0,v!=null&&v.length&&f+v.length>h.length){const G=f+Math.max(8,v.length*2);h=new Int32Array(G),d=new Int32Array(G)}u=a&&n.index&&!z&&!(A!=null&&A.wireframe)&&!(A!=null&&A.transparent)&&((K=w==null?void 0:w.extensions)==null?void 0:K.has("WEBGL_multi_draw"))&&w.extensions.get("WEBGL_multi_draw");const D=u?l:s;x=u?n.index.array.BYTES_PER_ELEMENT:1;for(let G=P+D;G<_-6&&Ma;G+=D){if(Ni(t,G))continue;const q=af(t,i,G+6,_),de=nf(t,i,G,P);G=q,!(q-de<D)&&(y(C,Math.min(T,de/6*Ca)),C=q/6*Ca)}y(C,T),n.setDrawRange(m?h[0]/x:0,m?d[0]:0)},e.onAfterRender=function(w,b,M,S,A,z){try{if(m<2)return;if(u){const k=w.getContext(),P=n.index.array.BYTES_PER_ELEMENT===2?k.UNSIGNED_SHORT:k.UNSIGNED_INT;u.multiDrawElementsWEBGL(k.TRIANGLES,d,1,P,h,1,m-1);let _=0;for(let C=1;C<m;C++)_+=d[C];w.info.update(_,k.TRIANGLES,1);return}for(let k=1;k<m;k++)n.setDrawRange(h[k],d[k]),w.renderBufferDirect(M,b,n,A,this,z)}finally{n.setDrawRange(0,p)}},()=>{const w=n.attributes.position;nm(w.data.array,w.data.stride,n.index.array,t),of(t,i)}}const G0=new Ht(new Uint8Array(4),1,1);G0.needsUpdate=!0;const H0=()=>({value:G0});function lm(){return{aerial:H0(),resident:{value:0},pageTable:{value:new Float32Array(16)},patches:{value:null}}}const Rd=`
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
`,Ed=Rd+`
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
`;let nc=0;function X0(e){e!==G0&&(e.image.close(),e.dispose())}function cm(e){var t,o;(t=e.patchUpdate)==null||t.call(e),(o=e.orthoFetch)==null||o.abort(),X0(e.ground.material.uniforms.aerial.value)}function fm(e,t,o,a,n){if(!(e.x>=-2&&e.x<2&&e.y>=-2&&e.y<3||e.x>=1&&e.x<=2&&e.y>=2&&e.y<=3)||nc>=3||e.orthoFetch||e.noPhoto)return;const i=e.ground.material.uniforms.aerial,r=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),s=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,l=e.photoSize||0,f=r>1750?512:1024;if(l&&n&&s<190&&a<(e.patchUpdate?790:610)?e.patchUpdate?e.patchUpdate(t,o):e.loadingPatches||(e.loadingPatches=!0,vo(()=>import("./ortho-stream-BgnIR2iH.js"),__vite__mapDeps([0,1,2,3])).then(h=>e.patchUpdate=h.stream(e,n)).catch(()=>e.loadingPatches=!1)):e.patchUpdate&&!(s<340&&Ul())&&(e.patchUpdate(),e.patchUpdate=null,e.loadingPatches=!1),l===f||f<1024&&l===1024&&r<1900)return;const c=e.orthoFetch=new AbortController;nc++,we("/ortho/low/"+e.key+".webp",{signal:AbortSignal.any([c.signal,AbortSignal.timeout(14e3)])}).then(h=>{if(!h.ok)throw Error(h.status);return h.blob()}).then(h=>Fo(h,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:f,resizeQuality:"high"})).then(async h=>{if(await Ye(),c.signal.aborted){h.close();return}const d=new qt(h);d.anisotropy=4,d.needsUpdate=!0,X0(i.value),i.value=d,e.photoSize=f}).catch(h=>{c.signal.aborted||(e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,h))}).finally(()=>{nc--,e.orthoFetch=null})}async function dm(e,t,o){const a=t.image,n=new qt(a),i=new C3,r=new kt,s=Math.max(1,Math.floor(1048576/a.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<a.height;l+=s){await Ye(),o.throwIfAborted();const f=Math.min(a.height,l+s);i.min.set(0,l),i.max.set(a.width,f),r.set(0,l),t.mipmapsAutoUpdate=f===a.height,e.copyTextureToTexture(n,t,i,r)}t.source.dataReady=!0}async function Ud(e,t,o,a){let n=!1;try{return await dm(e,t,o),n=!o.aborted&&a(),n}catch(i){if(!o.aborted)throw i}finally{n||X0(t)}return!1}function Rt(e,t,o,a){return e<t+(o?a:0)}function um(e,t,o,a){return o&&Rt(e,a?105:63,t===2,14)?2:Rt(e,302,t>0,60)?1:0}function hm(e,t,o){const a=e.x-t.x*o,n=e.z-t.y*o;return Math.hypot(Math.max(-a,a-o,0),Math.max(-n,n-o,0))}function qd(e,t,o){let a=e.size-t.size;if(!(a<=0)){for(const n of e.keys())if(!t.has(n)&&(o(n),--a===0))break}}function pm(e,t,o,a,n){const i=Math.hypot(n.x-t,n.z-o),r=Math.sqrt(Math.max(0,a*a-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,a)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(n.x-t)*l,e.z=o+(n.z-o)*l,e.range=a+(Math.min(a,r*2+35)-a)*l,e}function ca(e,t,o,a=4){const n=new qt,i=new AbortController;n.flipY=!1,n.anisotropy=a,n.addEventListener("dispose",()=>{var s;i.abort(),(s=n.image)==null||s.close()});async function r(){const s=await we(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await Fo(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await Ye(),i.signal.aborted){l.close();return}n.image=l,n.needsUpdate=!0,o==null||o(n)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),n}const It=192,lo=2,Vt=18,Co=new Uint8Array(It*It*4),_o=new Float32Array(Co.length),$i=new Ht(Co,It,It,W0);$i.minFilter=$i.magFilter=it;$i.needsUpdate=!0;const Xa={lampField:{value:$i},lampCorner:{value:new kt(1e6,1e6)}};function mm(e,t,o,a){const n=Math.floor(e/lo)*lo-It,i=Math.floor(t/lo)*lo-It;Xa.lampCorner.value.set(n,i),_o.fill(0);for(let r=0;r<a*3;r+=3){const s=o[r]-n,l=o[r+2]-i,f=o[r+1];s<-Vt||l<-Vt||s>2*It+Vt||l>2*It+Vt||vm(s,l,f)}Co.fill(0);for(let r=0;r<Co.length;r+=It*4)gm(r,r+It*4);return $i.needsUpdate=!0,Co}function vm(e,t,o){const a=Math.min(It-1,Math.floor((e+Vt)/lo)),n=Math.min(It-1,Math.floor((t+Vt)/lo));for(let i=Math.max(0,Math.floor((t-Vt)/lo));i<=n;i++)for(let r=Math.max(0,Math.floor((e-Vt)/lo));r<=a;r++){const s=e-(r+.5)*lo,l=t-(i+.5)*lo,f=s*s+l*l;if(f>=Vt*Vt)continue;const c=1-f/(Vt*Vt),h=c*c/(1+f/55),d=4*(i*It+r);_o[d]+=s*h,_o[d+1]+=l*h,_o[d+2]+=o*h,_o[d+3]+=h}}function gm(e,t){for(let o=e;o<t;o+=4){const a=_o[o+3];if(a<=0)continue;const n=Math.min(255,Math.round(128*a));Co[o]=Math.round(n*(.5+_o[o]/(36*a))),Co[o+1]=Math.round(n*(.5+_o[o+1]/(36*a))),Co[o+2]=Math.round(n*Math.max(0,Math.min(1,(_o[o+2]/a+10)/128))),Co[o+3]=n}}const gs=`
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
`,xm="17-74617-37940",Fa=.04933181,Da=.99878245,ym=234.87806,wm=727.2268,br=(e,t)=>[ym+Da*e+Fa*t,wm-Fa*e+Da*t];function bm(){const e=[],t=[],o=[.232,.208,.164],a=[.115,.123,.114],n=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(d,u,p,m,v,g,x,y=0,w=[0,0,0,0]){const[b,M]=br((d+u)/2,(v+g)/2),S=u-d,A=m-p,z=g-v,k=new re().set(Da*S,0,Fa*z,b,0,A,0,(p+m)/2,-Fa*S,0,Da*z,M,0,0,0,1);(y===5?t:e).push({matrix:k,color:x,kind:y,region:w})}const f=[.34,.372,.338],c=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,f);for(let d=0;d<15;d++){const u=.24+d*2.777;if(l(u-.097,u+.097,10.72,31.12,.202,.443,o),l(u-.052,u+.052,10.72,31.12,.438,.46,f),d!==14)for(let p=0;p<5;p++){const m=11.42+p*4.038;l(u+.114,u+2.665,m,m+2.91,.222,.278,c),l(u+.21,u+2.569,m+.111,m+2.806,.276,.29,a,6),l(u+.108,u+2.67,m-.066,m+.04,.242,.447,f),l(u+.108,u+2.67,m-.095,m-.058,.425,.456,o),l(u+.108,u+2.67,m+2.911,m+2.946,.22,.33,o)}}for(const[d,u]of[[0,25.44],[30.9,40.09]])l(d,u,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,n),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const d of[25.39,30.81]){l(d,d+.12,5.08,9.18,-12,-6.35,r);for(let u=0;u<5;u++)l(d-.04,d+.16,6.1,9.16,-7.2-u,-7.14-u,n)}for(let d=0;d<6;d++)l(25.5,30.81,6.42+d*.38,6.76+d*.38,-11.95,-11.72,r,2,[0,96+d%4*128,1800,124]),l(25.47,30.82,6.36+d*.38,6.42+d*.38,-12,-11.69,n),l(26.02,30.2,9.11,9.16,-6.71-d*.86,-6.63-d*.86,s,1);for(const d of[0,39.96])l(d,d+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,a);for(let d=1;d<30;d++)l(d*1.345,d*1.345+.009,10.06,10.64,.225,.238,a);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function h(d,u,p,m,v=!1){l(d,u,p,9.91,m-.025,m,r,5);for(const g of[d,u])l(g-.046,g+.046,p-.04,9.97,m-.09,m+.062,o);for(const g of[p+.06,9.84,...v?[8.76]:[]])l(d,u,g-.044,g+.044,m-.06,m+.055,a);if(v){const g=(d+u)/2;l(g-.038,g+.038,p,8.76,m-.077,m+.068,o);for(const x of[g-.142,g+.142]){l(x-.018,x+.018,6.91,7.77,m+.115,m+.148,[.801,.648,.391]);for(const y of[7.03,7.65])l(x-.016,x+.016,y,y+.03,m+.02,m+.14,o)}l(d+.07,u-.07,8.94,9.43,m+.017,m+.033,r,2,[0,850,1024,160])}}for(let d=0;d<6;d++)h(.17+d*2.78,.17+(d+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let d=0;d<8;d++)h(17.06+d*2.85,17.06+(d+1)*2.85,6.098,-3.14,d===3||d===4);for(const d of[22.47,33.47])l(d-.31,d+.31,5.12,9.96,-.73,-.125,i),l(d-.32,d+.32,5.11,6.46,-.75,-.1,a),l(d-.32,d+.32,9.74,9.96,-.75,-.1,o);for(let d=0;d<4;d++)for(let u=0;u<24;u++){const p=.86+u*1.66,m=-.67-d*1.56;l(p-.17,p+.17,9.857,9.94,m-.17,m+.17,a),l(p-.115,p+.115,9.848,9.861,m-.115,m+.115,s,1)}for(let d=0;d<22;d++){if(d>=14&&d<=16)continue;const u=.25+d*1.8,p=-5.85+d%3*.07;l(u,u+.045,6.16,9.14,-6.28,p+.04,n);for(let m=0;m<7;m++){const v=6.25+m*.407;l(u,u+1.79,v,v+.044,-6.29,p+.04,n),l(u+.05,u+1.78,v+.045,v+.406,-6.26,p,r,2,[(d*3+m)%4*512,96+128*((d+m)%4),505,124])}l(u,u+1.79,9.13,9.2,-6.3,p+.1,n)}for(let d=0;d<11;d++){const u=d<6?.61+d*2.78:17.65+(d-6)*2.84+(d>=9?5.7:0),p=d<6?-.43:-3.7,m=d<6?6.96:6.23;l(u,u+1.85,m,m+.52,p-.91,p,n);for(let v=0;v<3;v++){const g=m+.52+v*.32,x=p-v*.305;l(u-.035,u+1.89,g,g+.04,x-.33,x+.04,r);for(let y=0;y<6;y++){const w=u+.047+y*.303,b=.165+.035*((y+v+d)%3),M=(d*7+v*3+y*5)%16;l(w,w+b,g+.04,g+.285+b*.3,x-.115,x-.044,r,2,[M*128+2,642,124,188])}}}return{solids:e,glass:t}}const Mm=`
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
 }`,zm=`
 uniform bool daylight,ready;
 uniform sampler2D grain,ink;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 ${xe}
 ${ge}
 ${gs}
 ${ms}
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
 }`;function jd(){const e={value:!1},t={value:null};return typeof document<"u"&&(t.value=ca("/kirjatalo.webp",!1,()=>{e.value=!0})),{ink:t,ready:e}}function km(e,t,{ink:o,ready:a}=jd()){const n=new Gt;e.add(n);const{solids:i,glass:r}=bm();for(const s of[i,r]){const l=new eo;l.setAttribute("kind",new yt(Float32Array.from(s,h=>h.kind),1)),l.setAttribute("crop",new yt(new Float32Array(s.flatMap(h=>h.region)),4));const f=new B({vertexShader:Mm,fragmentShader:zm,uniforms:{...ce,...Xa,...Ha,daylight:U,grain:t??{value:null},ink:o,ready:a},transparent:s===r,depthWrite:s!==r}),c=new Me(l,f,s.length);s.forEach(({matrix:h,color:d},u)=>{c.setMatrixAt(u,h),c.setColorAt(u,new Fe(...d))}),c.name=s===r?"Bookstore glass":"Kirjatalo",s===r?c.renderOrder=-1:c.layers.enable(1),n.add(c)}return Wi(n,[aa(...br(20,.29),Fa,Da,39.2,11.42,30.52,.62),aa(...br(8.5,.041),Fa,Da,16.7,6.93,9.91),aa(...br(28.46,-3.14),Fa,Da,22.8,6.18,9.91)]),()=>{var s;Wi(n,null),n.removeFromParent();for(const l of n.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=o.value)==null||s.dispose()}}const Sm="9326-4741-15-18652-9482";function Am(e){const t=[],o=[.855,.837,.781],a=[.632,.624,.595],n=[.295,.285,.255],i=[.52,.535,.516];function r(h,d,u,p,m,v,g){t.push({x:(h+d)/32,y:-(u+p)/32,z:(m+v)/2,w:(d-h)/16,h:(p-u)/16,d:v-m,color:g})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,a);for(const[h,d,u]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(h,d,9,58,.028,.111,a);for(const[p,m]of[287,242,197,151,106].map((v,g)=>[v,g])){r(h,d,p-3,p,0,1.63,a),r(h,d,p-18,p-2,1.5,1.61,o),r(h,d,p-18.7,p-18,1.47,1.65,i),r(h,d,p-3.7,p-3,1.615,1.643,n);for(const v of[h,d-1.6])r(v,v+1.6,p-18,p-3,.02,1.51,o),r(v-.25,v+1.85,p-18.7,p-18,0,1.55,i);for(let v=h+14;v<d-2;v+=14)r(v,v+.29,p-18,p-4,1.609,1.621,a);if(r(u-12,u+12,p-46,p-3,.04,1.53,o),r(u+11,u+12.6,p-45,p,1.5,1.665,i),Math.sin(m*37+d)>.26){r(d-14,d-3,p-19,p-14,1.61,1.84,[.5,.273,.185]),r(d-14.4,d-2.6,p-20,p-19,1.6,1.86,[.29,.17,.126]);for(let v=0;v<45;v++){const g=v*2.39996+m+d,x=d-13.9+v%9*1.21,y=1.65+Math.sin(g)*.67,w=v%8===0;r(x,x+.94,p-20-y*1.52,p-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(g),.32+.11*Math.cos(g),.109]),t.at(-1).tilt=g}}}r(h-1,d+1,58,62,0,1.71,a),r(h-1,d+1,57.4,59,0,1.74,n)}for(const h of[6,150,332,514,695,773]){r(h,h+1.6,7,301,.015,.133,n);for(let d=18;d<286;d+=45)r(h-.18,h+1.78,d,d+1,.012,.15,i)}const s=new B({uniforms:{daylight:U,...ce,grain:e},vertexShader:`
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
 }`}),l=new Me(new eo,s,t.length),f=.81942387,c=-.57318803;return t.forEach(({x:h,y:d,z:u,w:p,h:m,d:v,color:g},x)=>{if(l.setMatrixAt(x,new re().set(c*p,0,f*v,-781.120387+c*h+f*u,0,m,0,29.555105+d,-f*p,0,c*v,-815.103864-f*h+c*u,0,0,0,1)),t[x].tilt!==void 0){const y=t[x].tilt,w=new re;l.getMatrixAt(x,w);const b=new re().makeRotationFromEuler(new Ga(.87*Math.sin(y),y,.7*Math.cos(y)));w.scale(new F(1/p,1/m,1/v)).multiply(b).scale(new F(p,m,v)),l.setMatrixAt(x,w)}l.setColorAt(x,new Fe(...g))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const Pm={"17-74615-37938":198,"17-74615-37939":32,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":22,"17-74619-37936":106,"17-74619-37939":216,"17-74619-37940":128,"17-74619-37943":289,"17-74620-37935":24,"17-74620-37936":80,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":74,"17-74624-37940":73,"17-74624-37942":98,"18-149234-75875":211,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1283,"9325-4740-15-18650-9481":110,"9325-4740-15-18651-9480":797,"9325-4740-15-18651-9481":2561,"9325-4741-15-18651-9482":305,"9325-4741-15-18651-9483":290,"9325-4742-15-18650-9485":528,"9325-4742-15-18651-9485":203,"9325-4743-15-18650-9486":288,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1116,"9325-4743-15-18651-9487":3050,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":113,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":97,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2129,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":293,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":44,"9326-4741-15-18652-9482":3478,"9326-4741-15-18652-9483":4995,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1035,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3550,"9326-4742-15-18652-9485":1800,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":466,"9326-4742-16-37306-18969":1542,"9326-4742-16-37306-18970":1155,"9326-4742-16-37306-18971":843,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":117,"9326-4742-17-74614-37940":202,"9326-4742-17-74614-37941":315,"9326-4742-17-74614-37942":280,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":517,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":297,"9326-4742-17-74615-37941":129,"9326-4742-17-74615-37942":269,"9326-4742-17-74615-37943":126,"9326-4742-17-74615-37944":23,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2504,"9326-4743-15-18652-9487":372,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":212,"9326-4743-16-37306-18972":231,"9326-4743-16-37306-18973":105,"9326-4743-16-37307-18973":1064,"9326-4743-17-74614-37944":217,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":198,"9326-4743-17-74615-37945":190,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2054,"9327-4740-15-18654-9481":1289,"9327-4740-15-18655-9479":75,"9327-4740-15-18655-9480":1430,"9327-4740-15-18655-9481":4473,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":156,"9327-4741-15-18654-9482":1923,"9327-4741-15-18654-9483":725,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3473,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":751,"9327-4741-16-37311-18966":124,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":216,"9327-4741-17-74622-37934":141,"9327-4741-17-74622-37935":242,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":253,"9327-4743-15-18654-9487":512,"9327-4743-15-18655-9487":198,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":357,"9327-4743-16-37309-18973":478,"9327-4743-16-37310-18973":171,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":33,"9327-4743-17-74616-37944":222,"9327-4743-17-74616-37945":213,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":295,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":334,"9327-4743-17-74619-37944":103,"9327-4743-17-74619-37945":137,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":84,"9328-4740-15-18655-9480":78,"9328-4740-15-18656-9480":849,"9328-4740-15-18656-9481":1807,"9328-4740-15-18657-9480":346,"9328-4740-15-18657-9481":2856,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1613,"9328-4741-15-18657-9483":347,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":78,"9328-4742-15-18657-9485":301,"9328-4742-16-37313-18970":300,"9328-4742-16-37313-18971":80,"9328-4742-17-74624-37940":269,"9328-4742-17-74624-37941":171,"9328-4742-17-74624-37942":260,"9328-4742-17-74625-37940":305,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":123,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":103,"9329-4744-15-18658-9488":97,"9329-4744-15-18658-9489":151},Cm=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],Yc=[8,16,24],yn=608;async function _m(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),a=await new Response(o).arrayBuffer();if(a.byteLength!==4+yn*yn*Yc.length||new DataView(a).getUint32(0,!0)!==Tm(t))throw Error("Stale city sections");return new Uint8Array(a,4)}function Tm(e){let t=2166136261;for(const{key:o}of e)for(const a of o)t=Math.imul(t^a.charCodeAt(0),16777619);return t>>>0}function Lm(e,t){const{x:o,z:a}=t.position,n=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const f=(l+.5)*2/s-1,c=(f+i[8])/i[0],h=n[0]*c-n[8],d=n[2]*c-n[10],u=1.6/Math.hypot(h,d),p=h*u,m=d*u;let v=(1<<Yc.length)-1;for(let g=1;g<=470&&v;g++){const x=Math.floor((o+g*p)*.5),y=Math.floor((a+g*m)*.5);if(!(x<0||y<0||x>=yn||y>=yn))for(let w=0;w<Yc.length;w++){if(!(v&1<<w))continue;const b=e[x+(y+w*yn)*yn];if(!b||(v&=~(1<<w),g<95))continue;const M=(w===0?1.95:w===1?.79:.46)*(1-.68*f*f)*(1-.00155*g);r.set(b-1,(r.get(b-1)||0)+M)}}}return r}const Zc=new WeakMap;function Vd(e,t){var h,d;const o=e.geometry;let a=Zc.get(e);if(!a){if(!t.length)return;a={material:e.material,uv:o.attributes.uv},Zc.set(e,a)}o.clearGroups();const n=a.uv.count;o.index||(o.setIndex(new le(n>65535?new Uint32Array(n):new Uint16Array(n),1).setUsage(Mt)),o.setAttribute("uv",new le(new Float32Array(n*2),2).setUsage(Mt)));const i=o.index.array,r=o.attributes.uv,s=new Uint8Array(n/3),l=[a.material];for(const{group:u,material:p}of t){const m=l.length;l.push(p);for(const[v,g,x,y,w,b]of u.spans){s.fill(m,v/3,(v+g)/3);for(let M=v;M<v+g;M++)r.setXY(M,a.uv.getX(M)*x+w,a.uv.getY(M)*y+b)}}const f=new Uint32Array(l.length);for(const u of s)f[u]+=3;let c=0;f.forEach((u,p)=>{u&&o.addGroup(c,u,p),f[p]=c,c+=u});for(let u=0;u<n;u+=3){const p=s[u/3],m=f[p];if(i[m]=u,i[m+1]=u+1,i[m+2]=u+2,f[p]+=3,!p)for(let v=u;v<u+3;v++)r.setXY(v,a.uv.getX(v),a.uv.getY(v))}(d=(h=e.userData).refitWalls)==null||d.call(h),r.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?l:a.material}const gi=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])gi.push({x:t,y:e,ray:new _3,hit:null,d:0});const Kn=new At,rf=new F;function Im(e,t,o,a=105){const n=t.position;for(const i of gi)i.ray.origin.copy(n),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(n).normalize(),i.hit=null,i.d=a;for(const i of e){i.score=0;for(const r of i.group.spans)if(Kn.min.fromArray(r,6),Kn.max.fromArray(r,9),!(!o.intersectsBox(Kn)||Kn.distanceToPoint(n)>a))for(const s of gi){if(!s.ray.intersectBox(Kn,rf))continue;const l=rf.distanceTo(n);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of gi)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of gi)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function Wd(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function Fm(e,t){Vd(e,t.filter(o=>o.material))}function Dm(e,t){var a,n;Fd(e);const o=e.userData.wallGroups;if(o){Vd(e,[]);for(const i of o)i.wanted=!1,(a=t==null?void 0:t.residentWalls)==null||a.delete(i),(n=t==null?void 0:t.wantedWalls)==null||n.delete(i),i.material&&Wd(i);delete e.userData.wallGroups}}async function Bd(e,t){const o=await we("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function Nd(e,t){qd(e.residentWalls,e.wantedWalls,o=>{Wd(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)Fm(o,o.userData.wallGroups)}async function Rm(e,t,o){var l;const a=await(await Bd(e.group.key+".webp",t)).blob();if(!e.wanted)return;const n=await Fo(a,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await Ye(),!e.wanted||t.controller.signal.aborted){n.close();return}const i=new qt(n);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=Zc.get(r))==null?void 0:l.material)??r.material;e.material=new B({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),Nd(t,new Set([r]))}function Em(e,t,o,a,n){if(!a||!n)return;const i=h=>{const d=h.geometry;return d.boundingBox||d.computeBoundingBox(),Math.max(o,d.boundingBox.distanceToPoint(a.position))},r=a.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(h=>i(h)<=s+1))return;e.requestedWalls=!0,Bd(e.blockPhotos?"blocks.json":"index.json",e).then(h=>h.json()).then(h=>{e.wallIndex=h}).catch(h=>{e.controller.signal.aborted||console.warn("Native wall unavailable",h)});return}const l=[];for(const h of e.active.values()){const d=e.wallIndex[h.name];if(d){if(e.blockPhotos||Dd(h,i(h)),!h.userData.wallGroups){const u=h.geometry.attributes.position.count;if(!d.every(p=>p.spans.every(([m,v])=>m>=0&&v>0&&m+v<=u&&m%3===0&&v%3===0)))continue;h.userData.wallGroups=d.map(p=>({mesh:h,group:p}))}for(const u of h.userData.wallGroups)u.failed||l.push(u)}}if(!l.length)return;const f=o<s+23?Im(l,a,n,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(f),e.residentWalls=new Set;for(const h of l)h.wanted=e.wantedWalls.has(h),h.material&&e.residentWalls.add(h);if(Nd(e,new Set),e.wallBusy)return;const c=f.find(h=>!h.material);c&&(e.wallBusy=!0,Rm(c,e,t).catch(h=>{e.controller.signal.aborted||(c.failed=!0,console.warn("Native wall unavailable",h))}).finally(()=>{e.wallBusy=!1}))}function Y0(e,t,o){ra(),rm(e.city,t.active,o)}function $d(e,t){var n,i;Dm(e,t),(i=(n=e.userData).releaseShop)==null||i.call(n);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const a=e.material.uniforms.photo.value;a.image.close(),a.dispose(),e.material.dispose()}function Od(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,Oi.discard(t),t.controller.abort();for(const o of t.active.values())$d(o,t);t.active.clear(),Y0(e,t)}}async function Jr(e,t,o){const a=await we("/city/detail/"+e,{priority:o?"low":"auto",signal:AbortSignal.any([...o?[o]:[],t.controller.signal,AbortSignal.timeout(12e3)])});if(!a.ok)throw Error(e+" HTTP "+a.status);return a}function Gd(e,t){qd(e.active,e.wanted,o=>{$d(e.active.get(o),e),e.active.delete(o);for(const[a]of o.ranges)t.add(a)})}async function Um(e,t,o,a){var s;const n=qm(e,t,o,a),i=o.key===xm?jd():void 0;let r;try{r=await n}finally{r!=null&&r.prepared.bookshop||(s=i==null?void 0:i.ink.value)==null||s.dispose()}r&&jm(e,t,o,r,i)}function Hd(e,t,o){return Promise.all([Jr(e.key+".bin",t,o).then(a=>a.blob()),Jr(e.key+".webp",t,o).then(a=>a.blob())])}async function qm(e,t,o,a){const n=Oi.take(o),[i,r]=n&&await n||await Hd(o,t);if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:s,mesh:l}=await Fo(r,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:i,key:o.key,centre:e.key==="9327-4742"});if(await Ye(),!t.wanted.has(o)||t.controller.signal.aborted){s.close();return}const f=new qt(s);if(f.flipY=!1,f.anisotropy=4,f.needsUpdate=!0,!(a&&s.width>=2048&&!await Ud(a,f,t.controller.signal,()=>t.wanted.has(o))))return{prepared:l,photo:f}}function jm(e,t,o,{prepared:a,photo:n},i){const r=new be,{vertices:s,bookshop:l,normals:f,min:c,max:h,center:d,radius:u}=a,p=new _l(s,5);r.setAttribute("position",new je(p,3,0)),r.setAttribute("uv",new je(p,2,3)),r.setAttribute("normal",new le(f,3)),r.boundingBox=new At(new F(...c),new F(...h)),r.boundingSphere=new Ne(new F(...d),u);const m=e.city[0].material,v=new B({uniforms:{...m.uniforms,roofLimit:{value:h[1]},photo:{value:n}},side:m.side,defines:m.defines,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader}),g=new fe(r,v);if(g.userData.refitWalls=vs(g,a.boxes),g.layers.enable(1),g.name=o.key,l&&(g.userData.releaseShop=km(g,m.uniforms.grain,i)),o.key===Sm){const y=Am(m.uniforms.grain);g.userData.balconies=y,g.add(y)}t.active.set(o,g),e.group.add(g);const x=new Set(o.ranges.map(([y])=>y));Gd(t,x),Y0(e,t,x)}const Vm=new Set(Cm);function Wm(e){gp();const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return Jr(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(a=>a.ranges.every(([n,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[n])==null?void 0:s.geometry.index.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const tn=new At,wn=new F;function Bm(e,t,o,a,n,i,r){var w;if(!((w=e.city)!=null&&w.length))return;const s=e.key==="9327-4742",l=s?390:480,f=t-(e.x??0)*1216,c=o-(e.y??0)*1216,h=Math.hypot(Math.max(-f,f-1216,0),Math.max(-c,c-1216,0));if(a>l+100&&h<340&&Ul())return;if(a>l+100||h>190){Od(e);return}if(!e.detailPhotos&&(a>l||h>155))return;const d=e.detailPhotos||Wm(e);if(!d.pages)return;const u=n==null?void 0:n.position,p=s&&u&&i&&a<120&&u.y<22&&Math.abs(n.matrixWorld.elements[9])<.32&&t>550&&o>670;p&&!d.sectionsRequested&&(d.sectionsRequested=!0,Jr("sections.bin",d).then(b=>_m(b,d.pages)).then(b=>{d.sections=b}).catch(()=>{d.controller.signal.aborted||console.warn("Using distance-based city detail")}));const m=p&&d.sections?Lm(d.sections,n):null;let v=0;if(n&&i&&a>112&&n.position.y>38){const b=n.position;wn.set(0,-.93,.5).unproject(n).sub(b),wn.y<0&&(wn.multiplyScalar((22-b.y)/wn.y).add(b),v=Xe.smoothstep(a,112,175)*(1-Xe.smoothstep(b.y,142,250)))}const g=lf(e,d,t,o,a,n,i,s,h,m,v);d.wanted=new Set(g.map(b=>b.page));const x=new Set;if(Gd(d,x),x.size&&Y0(e,d,x),!s&&!d.blockPhotos){for(const b of d.active.values())if(Vm.has(b.name)){d.blockPhotos=!0;break}}if((s||d.blockPhotos)&&Em(d,e.compact,a,n,i),u)for(const b of d.active.values())Pm[b.name]&&(b.geometry.boundingBox||b.geometry.computeBoundingBox(),Dd(b,Math.max(a,b.geometry.boundingBox.distanceToPoint(u)),u));if(d.loading)return;const y=g.find(b=>!d.active.has(b.page));if(!y){if(Yo&&!p&&h===0){const M=lf(e,d,Yo.x,Yo.z,a,n,i,s,h,null,v,Yo.x-t,Yo.z-o).find(S=>!d.active.has(S.page));M&&(Mo={state:d,page:M.page})}return}Oi.demand(!0),d.loading=!0,Um(e,d,y.page,r).catch(b=>{d.controller.signal.aborted||(d.failed.add(y.page),console.warn("Using base municipal detail",b))}).finally(()=>{Oi.demand(!1),d.loading=!1})}function lf(e,t,o,a,n,i,r,s,l,f,c,h=0,d=0){const u=[];for(const[m,v]of t.pages.entries()){if(t.failed.has(v))continue;const[g,x,y,w]=v.bounds,b=Math.hypot(Math.max(g-o,0,o-y),Math.max(x-a,0,a-w)),M=t.active.has(v)?32:0,S=(f==null?void 0:f.get(m))||0;if(S>=3){const A=1+.64*(1-Xe.smoothstep(Math.min(y-g,w-x),55,138));u.push({score:-130-S*11*A-M,page:v})}else if(b-M<225){let A=0;if(i&&r&&n<175&&(tn.min.set(g-h,-2,x-d),tn.max.set(y-h,60,w-d),r.intersectsBox(tn))){const P=i.matrixWorld.elements,_=o-P[8]*132,C=a-P[10]*132,T=Math.hypot(Math.max(g-_,0,_-y),Math.max(x-C,0,C-w));A=(1-Xe.smoothstep(n,60,175))*(67+Math.max(0,157-T)*1.32)}if(c>0&&(tn.min.set(g-h,0,x-d),tn.max.set(y-h,48,w-d),r.intersectsBox(tn))){const P=wn.x+h,_=wn.z+d,C=Math.hypot(Math.max(g-P,0,P-y),Math.max(x-_,0,_-w));A+=c*166*(1-Xe.smoothstep(C,0,72))}const z=s?0:105*(1-Xe.smoothstep(Math.min(y-g,w-x),10,105)),k=Math.hypot((g+y)*.5-o,(x+w)*.5-a);u.push({score:b-M+k*.15-A+z,page:v})}}const p=s?e.compact?2:4:e.compact||l>0?1:2;return u.sort((m,v)=>m.score-v.score).slice(0,p)}const Nm=tm(),Oi=om();let Yo,Mo;function $m(e,t,o,a,n,i){var s;Mo=Yo=null;const r=navigator.connection;e<5e3||a>300||(s=globalThis.document)!=null&&s.hidden||!navigator.onLine||r!=null&&r.saveData||r!=null&&r.effectiveType&&r.effectiveType!=="4g"||r!=null&&r.downlink&&r.downlink<5||(Yo=Nm(e,t,o,n,i))}function Om(e){Oi.update(e,Mo==null?void 0:Mo.state,Mo==null?void 0:Mo.page,Hd),Mo=Yo=null}T3.setURLModifier(ps);"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{setTimeout(()=>{var e;return(e=navigator.serviceWorker.controller)==null?void 0:e.postMessage({type:"retain-opening"})},3500)},{once:!0}),setTimeout(()=>navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e)),0));function Gm(e,t,o){if(o<610)return[];const a=Math.floor(e/304),n=Math.floor(t/304),i=e/304-a,r=t/304-n,s=(l,f)=>"/ortho/pages/"+(9327+Math.floor(l/4))+"-"+(4742+Math.floor(f/4))+"-"+((l&3)+4*(f&3))+".webp";return[s(a,n),Math.abs(i-.5)>Math.abs(r-.5)?s(a+(i<.5?-1:1),n):s(a,n+(r<.5?-1:1))]}let cf,ff=0,ic=!1;function Hm(e,t,o,a){var r;const n=navigator.connection;if(o<610||ic||ff>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||n!=null&&n.saveData||n!=null&&n.effectiveType&&n.effectiveType!=="4g"||n!=null&&n.downlink&&n.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if(cf!==i){cf=i;return}ic=!0,window.requestIdleCallback(async s=>{var l,f,c;try{if(s.timeRemaining()<4||!a()||(await((f=(l=await vo(async()=>{const{prepareGround:h}=await import("./ortho-stream-BgnIR2iH.js");return{prepareGround:h}},__vite__mapDeps([0,1,2,3]))).prepareGround)==null?void 0:f.call(l)),!a()))return}catch{return}finally{ic=!1}for(const h of Gm(e,t,o)){const d=ps(h);if(!(!d.startsWith("/hsl-3d/data/")||df.has(d))){df.add(d),ff++,(c=navigator.serviceWorker.controller)==null||c.postMessage({type:"warm-photo",url:d});break}}})}const df=new Set;function Xm(e,t=[]){const o=e?.77:1;let a=o,n=0,i=0,r=0,s=0,l,f=12e3,c=!1,h=0,d,u=!1;function p(m,v){const g=m-d;d=m,g>0&&g<25?(h=0,c=!1):u&&(g>=32&&g<=35?++h>=6&&(c=!0):h=0),u=v}for(const m of t)p(m,!0);return u=!1,{ceiling:o,tick:p,sample(m,v=!1){const g=m-l;return l=m,v||!(g>0)||g>350?(r=i=n=s=0,a):(s+=g,r++,g>(c?42:25)&&i++,s<850||(i>=Math.max(4,r*.09)?(a=Math.max(.55,a-(i>r*.35?.15:.08)),n<3e3&&(f=Math.min(45e3,f*1.5)),n=0):(n=i<=1?n+s:0,n>=f&&a<o&&(a=Math.min(o,a+.05),n=0)),r=i=s=0),a)}}}function Ym(){let e,t=0,o=1e3/60;return(a,n)=>{const i=a-e;if(e=a,!n||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function Zm(e){let t=0,o=0,a=0;return{wake(n){t=n+1300,a<30&&(o=0)},rate(n,i,r){return i||n<t?60:r>3900?8:!e&&r<110?60:r<500?30:e?10:12},ready(n,i){const r=1e3/i;return a!==i&&(o=0),a=i,n+1<o?!1:(o=(n-o>r?n:o)+r,!0)}}}const Km=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],Qm=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let uf,sc,hf;function Xd(e=Date.now()){const t=Math.floor(e/36e5);return t!==uf&&(sc=pf(t),hf=pf(t+1),uf=t),sc+(hf-sc)*(e/36e5-t)}function pf(e){const{day:t,h:o}=$0(e*36e5);return(t===6||t===0?Qm:Km)[o]}function el(e){return(e+.5)*.618033988749895%1}function tl(e){const t=globalThis.__hslBoot,o=ps(e),a=t==null?void 0:t.get(o);return a&&t.delete(o),a}async function Yd(e){const t=await tl(e);if(t)return t;const o=await we(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const ho=40*We+1,Gi=32*We+1;function rc(e){const t=new Int8Array(e),o=new Int16Array(Gi*ho);let a=0;for(let i=0;i<Gi;i++){let r=0,s=0;for(let l=i*ho;l<(i+1)*ho;l++){const f=i?o[l-ho]:0;let c=t[a++];c===-128&&(c=t[a++]&255|t[a++]<<8),r=o[l]=r+f-s+c,s=f}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)n.set(r+","+i,Zd(o,r,i));return{heights:o,regions:n}}const Rn=We*8/4;function Zd(e,t,o,a){const n=Rn+1,i=new Float32Array(n*n);if(!e&&!a)return i.fill(-2);const r=(t+23)*We,s=(o+22)*We,l=new Int16Array(n+1);l.fill(32767);for(let f=-1;f<n;f++){const c=s+f*4,h=Math.max(c,0),d=Math.min(Gi-1,c+4);let u=32767;for(let p=-1;p<n;p++){const m=r+p*4,v=Math.max(m,0),g=Math.min(ho-1,m+4);let x=32767;for(let w=h;w<=d;w++){if(a){for(let M=v;M<=g;M++)x=Math.min(x,Z0(a,M,w));continue}const b=w*ho+g;for(let M=w*ho+v;M<=b;M++)x=Math.min(x,e[M])}const y=Math.min(l[p+1],x);l[p+1]=x,p>=0&&f>=0&&(i[f*n+p]=Math.min(y,u)*.1-2),u=y}}return i}const Jm=Math.ceil(ho/8);function Z0(e,t,o){const a=(o>>3)*Jm+(t>>3),n=e.address[a];if(!n)return e.base[a];const i=(o&7)*8+(t&7);return n>0?e.base[a]+e.bytes[(n-1)*64+i]:e.full[(-n-1)*64+i]}const po=4*We+4,Ue=po*2+1,xi=2,_a=(4-xi)*We,bn=Ue-_a,e4=[[_a,_a,bn,bn]],t4=[[0,0,Ue,_a],[0,_a,_a,bn],[bn,_a,Ue,bn],[0,bn,Ue,Ue]];function Kd(e,t,o=new Int16Array(Ue*Ue)){const a=new Int8Array(e);let n=0;for(const[i,r,s,l]of t)for(let f=r;f<l;f++){let c=0,h=0;for(let d=f*Ue+i,u=f*Ue+s;d<u;d++){const p=f>r?o[d-Ue]:0;let m=a[n++];m===-128&&(m=a[n++]&255|a[n++]<<8),c=o[d]=m+c+p-h,h=p}}if(n!==a.length)throw Error("Invalid centre grid");return o}function o4(e){const t=new Map,o=Rn+1,a=new Float32Array(o*o).fill(-2);for(let n=-22;n<10;n+=8)for(let i=-23;i<17;i+=8){if(i>=4||i+8<=-4||n>=4||n+8<=-4){t.set(i+","+n,a);continue}const r=a.slice();t.set(i+","+n,r);for(let s=0;s<o;s++){const l=n*We+s*4;if(!(Math.abs(l)>po-4))for(let f=0;f<o;f++){const c=i*We+f*4;if(Math.abs(c)>po-4)continue;let h=32767;for(let d=-4;d<=4;d++){const u=(po+l+d)*Ue+po+c;for(let p=u-4;p<=u+4;p++)h=Math.min(h,e[p])}r[s*o+f]=h*.1-2}}}return t}let Mn;async function a4(e){if(typeof Worker>"u")return rc(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-BymPVhww.js",import.meta.url),{type:"module"}),await new Promise((o,a)=>{t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=a,t.postMessage(e,[e])})}catch{return e.byteLength?rc(e):rc(await K0())}finally{t==null||t.terminate()}}let Qt,Lo,n4,Ra=ho,Ti=Gi,Hi=23*We,jl=22*We;async function K0(e="/terrain.bin"){return Yd(e)}let Wt=!1,Xi=!1,Mr,lc,Rs=0;async function ol(e){const t=await K0(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(Qt=Kd(t,e4),Wt=Xi=!0):({heights:Qt,blocks:Lo,regions:Mn}=await a4(t),Wt=Xi=!1),Ra=Wt?Ue:ho,Ti=Wt?Ue:Gi,Hi=Wt?po:23*We,jl=Wt?po:22*We}async function Qd(){const e=await K0("/surround.bin");Kd(e,t4,Qt),Mn=void 0,Xi=!1,performance.mark("hsl-surround")}async function Q0(){await Jd(),Xi&&(Mr??(Mr=Qd().catch(async()=>{try{await ol()}finally{Mr=void 0}})),await Mr)}function i4(e,t){return Xi?(!Mr&&performance.now()>=Rs&&Q0().catch(()=>{Rs=performance.now()+5e3}),e>=-xi&&e<xi&&t>=-xi&&t<xi):!Wt||e>=-4&&e<4&&t>=-4&&t<4?!0:(!lc&&performance.now()>=Rs&&(lc=ol().catch(o=>{lc=null,Rs=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function mf(){return Wt}async function s4(){var e,t;if((e=Ut)!=null&&e["/centre.bin"])try{await ol("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Qd();return}catch(o){console.warn("Loading full terrain",o)}return ol()}function Jd(){return n4??(n4=s4().catch(e=>{console.warn("Terrain unavailable",e)}))}function So(e,t){return(Lo?Z0(Lo,e,t):Qt[t*Ra+e])*.1}function H(e,t){if(!Qt&&!Lo)return 0;const o=e/Ia,a=t/Ia,n=Math.floor(o),i=Math.floor(a),r=o-n,s=a-i,l=n+Hi,f=i+jl;if(Wt&&(l<0||f<0||l>=Ra||f>=Ti))return 0;const c=Math.max(0,Math.min(Ra-1,l)),h=Math.max(0,Math.min(Ti-1,f));if(r===0&&s===0)return So(c,h);const d=l<0||l>=Ra-1?c:c+1,u=f<0||f>=Ti-1?h:h+1,p=So(d,h),m=So(c,u);if(r+s<=1){const g=So(c,h);return g+(p-g)*r+(m-g)*s}const v=So(d,u);return v+(m-v)*(1-r)+(p-v)*(1-s)}function r4(){if(Wt)return Qt.slice();const e=new Int16Array(Ue*Ue);if(!Qt&&!Lo)return e;for(let t=0;t<Ue;t++){const o=jl-po+t;if(Lo)for(let a=0;a<Ue;a++)e[t*Ue+a]=Z0(Lo,Hi-po+a,o);else{const a=o*Ra+Hi-po;e.set(Qt.subarray(a,a+Ue),t*Ue)}}return e}function l4(e,t){return Wt&&(Mn??(Mn=o4(Qt))),(Mn==null?void 0:Mn.get(e+","+t))??Zd(Wt?null:Qt,e,t,Lo)}function Qn(e,t,o,a,n,i){return n+i<=1?e+(t-e)*n+(o-e)*i:a+(o-a)*(1-n)+(t-a)*(1-i)}function c4(e,t,o){const a=e/Ia,n=t/Ia,i=Math.floor(a),r=Math.floor(n),s=a-i,l=n-r,f=.5/Ia,c=i+Hi,h=r+jl;if(!Qt&&!Lo||c<0||h<0||c>=Ra-1||h>=Ti-1||s<=f||s>=1-f||l<=f||l>=1-f)return!1;const d=So(c,h),u=So(c+1,h),p=So(c,h+1),m=So(c+1,h+1);return o[0]=Qn(d,u,p,m,s,l),o[1]=Qn(d,u,p,m,s+f,l)-Qn(d,u,p,m,s-f,l),o[2]=Qn(d,u,p,m,s,l+f)-Qn(d,u,p,m,s,l-f),!0}const cc=e=>Math.min(1,Math.max(0,e)),Kc=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;Kc.push([e*Math.cos(o),e*Math.sin(o)])}function f4(e,t,o,a,n=H){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,f=(w,b)=>(w*l[0]+b*l[2])/Math.sqrt(64+w*w+b*b),c=Math.max(0,r-n(i,s)),h=1/(1+(c/105)**2);let d=0,u=0;for(const[w,b]of Kc){const M=cc(1-n(i+w,s+b));d+=M,u+=M*f(w,b)}u=.84*u/Math.max(1,d),d=cc(d/(Kc.length*.63));const p=1/(1+((i-175)**2+(s-388)**2)/22500),m=1/(1+((i-840)**2+(s-753)**2)/16e3),v=1/(1+(i*i+s*s)/32e5),g={wind:[.038+.38*(1-h)+d*.056,0],surf:[d*h*.47,u-.23],swell:[d*h*.32,u+.23],city:[h*(1-d)*(.075+.24*v+.26*p)*(.43+.57*a),f(141-i,425-s)*p*.64],crowd:[h*a*.46*(p+.77*m),.77*(p>m?f(175-i,386-s):f(840-i,753-s))],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function x(w,b,M,S){const A=g[w];if(b<=0)return;const z=A[0]**2+b**2,k=b**2/z;A[0]=Math.sqrt(z),A[1]+=k*(M-A[1]),A[2]+=k*(S-A[2])}function y(w){if(w.mode==="metro"||w.mode==="ferry")return;const b=w.x-i,M=w.z-s,S=b*b+M*M;if(!(S<14400))return;const A=f(b,M),z=cc((w.speed||0)/16),k=(w.alpha??1)/(1+(S+c*c)/420);w.mode==="train"||w.mode==="tram"?x("rail",k*(.075+z*.63),A,.65+z*.79):(x("motor",k*(.125+.18*z),A,.74+.78*z),x("wheels",k*.56*z,A,.72+.5*z))}c<160&&(t.forEach(y),o==null||o.forEach(y));for(const w of Object.values(g))w[0]=Math.min(.61,w[0]),w[1]=Math.min(.94,Math.max(-.94,w[1]));return g}function d4(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,a,n,i,r,s=!1,l=-1/0;const f={};function c(p){console.warn("Environmental sound unavailable",p),i==null||i.terminate(),o==null||o.close().catch(()=>{}),s=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function h(){o=new t({latencyHint:"playback"}),n=o.createBiquadFilter(),n.type="lowpass",a=o.createGain(),a.gain.value=0,n.connect(a).connect(o.destination),i=new Worker(new URL("/hsl-3d/assets/ambience-synth-CVsxsSMJ.js",import.meta.url),{type:"module"}),i.onerror=c,i.onmessage=({data:{name:p,pcm:m,sampleRate:v}})=>{const g=o.createBuffer(1,m.length,v);g.copyToChannel(m,0);const x=o.createBufferSource(),y=o.createGain(),w=o.createStereoPanner();x.buffer=g,x.loop=!0,y.gain.value=0,x.connect(y).connect(w).connect(n),x.start(),f[p]={source:x,gain:y,pan:w}}}function d(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function u(){if(!(!o||o.state==="closed")){if(clearTimeout(r),document.hidden){a.gain.cancelScheduledValues(o.currentTime),a.gain.value=0,d();return}l=-1/0,s?o.resume().catch(c):r=setTimeout(d,210),a.gain.setTargetAtTime(s?.82:0,o.currentTime,s?.16:.026)}}return e.addEventListener("click",()=>{try{o||h(),s=!s,e.title=s?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(s)),u()}catch(p){c(p)}}),document.addEventListener("visibilitychange",u),function(m,v,g,x,y,w){if(!s||m-l<100||document.hidden)return;l=m;const b=f4(v,g,w,Xd()),M=o.currentTime;n.frequency.setTargetAtTime(x?970:10300,M,.16);for(const S in f){const{gain:A,pan:z,source:k}=f[S],[P,_,C]=b[S];A.gain.setTargetAtTime(y?0:P*(x?.66:1),M,.17),z.pan.setTargetAtTime(_,M,.1),C&&k.playbackRate.setTargetAtTime(C,M,.18)}}}function u4(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new ve(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,f=0){const c=new Ln(l/Math.SQRT2,s/Math.SQRT2,r,4);t(c.rotateY(Math.PI/4).translate(0,i+r/2,0),f)}function a(i,r,s,l,f,c,h=2,d=0,u=10){t(new I3(1,u,Math.ceil(u*.68)).scale(l,f,c).rotateZ(d).translate(i,r,s),h)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),a(0,10.76,0,.49,.49,.49,2,0,24),a(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){a(.115*i,11.87,0,.085,.181,.086,2,-i*.39),a(.204*i,12.01,0,.109,.081,.09),a(.3*i,11.99,0,.081,.032,.041,3,-i*.34),a(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;a(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}a(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new Ln(.076,.097,.58,10).translate(s,.93,r*1.68),1),a(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let f=0;f<=12;f++){const c=f/6-1;l.push(new F(r*1.68,.824+.35*c*c,c*1.68))}if(i<0)for(const f of l)[f.x,f.z]=[f.z,f.x];t(new L3(new fd(l),16,.018,5,!1),1)}}const n=new fe(ki(e),new B({uniforms:{daylight:U,...ce},vertexShader:`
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
 }`}));return n.name="Keisarinnankivi",n.position.set(856.37,H(856.37,739.4),739.4),n.rotation.y=.046,n.layers.enable(1),n}const h4=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],J0=.046,vf=Math.cos(J0),gf=Math.sin(J0),Yi=[];for(const[e,t,o]of h4){const a=o.split("/");a.forEach((n,i)=>{for(let r=0;r<n.length;r++){if(n[r]===" ")continue;const s=(r-(n.length-1)*.5)*3.1,l=(i-(a.length-1)*.5)*3.08;Yi.push({x:750+e*.1+s*vf+l*gf,z:726+t*.1+l*vf-s*gf,tone:n[r],yaw:J0,front:i===0&&(a.length>1||t>220)?-1:1})}})}const xf=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function eu(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&Yi.some(a=>Math.abs(a.x-e)<o&&Math.abs(a.z-t)<o)}function p4(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,a=t+e.dx*e.length,n=o+e.dz*e.length;if(Math.max(t,a)<750||Math.min(t,a)>905||Math.max(o,n)<730||Math.min(o,n)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(eu(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function m4(e){const t=[],o=[],a=[];function n(l,f,c,h,d,u=1,p=1){const m=t.length/3;t.push(...l,...f,...c,...h),o.push(0,0,d,u,0,d,u,p,d,0,p,d),a.push(m,m+1,m+2,m,m+2,m+3)}function i(l,f,c,h,d,u,p){const m=l-h/2,v=l+h/2,g=f-d/2,x=f+d/2,y=c-u/2,w=c+u/2;for(const b of[y,w])n([m,g,b],[v,g,b],[v,x,b],[m,x,b],p,h,d);for(const b of[m,v])n([b,g,y],[b,g,w],[b,x,w],[b,x,y],p,u,d);n([m,x,y],[v,x,y],[v,x,w],[m,x,w],p,h,u)}const r=e?10:2;for(let l=0;l<4;l++){let c=function(h,d,u){const p=1.506*h*d,m=1.506*d;return[Math.cos(f)*p+Math.sin(f)*m,3.35-1.03*d-.078*(1-h*h)*d-u,Math.cos(f)*m-Math.sin(f)*p]};const f=l*Math.PI/2;for(let h=0;h<r;h++){const d=2*h/r-1,u=2*(h+1)/r-1,p=e?3:1;for(let m=0;m<p;m++){const v=m/p,g=(m+1)/p;n(c(d,v,0),c(u,v,0),c(u,g,0),c(d,g,0),0)}n(c(d,1,0),c(u,1,0),c(u,1,.225),c(d,1,.225),1)}}for(const l of[-1.4,1.4])for(const f of[-1.4,1.4])i(l,1.043,f,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const f of[-1.4,1.4]){i(f,.09,l,.176,.18,.176,12),i(f,1.89,l,.066,.136,.066,12),i(f,2.18,l,.071,.113,.071,12);const c=f*.61;n([f,1.89,l],[c,2.186,l],[c,2.215,l],[f,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);n([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),n([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),n([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const f=(l-2)*.522;for(let c=0;c<3;c++)i(f+.016*Math.sin(l+c),.913+c*.109,1.036,.488-c*.023,.103,.58-c*.022,16+c);for(let c=0;c<8;c++){const h=(d,u)=>[f+(d-4)*.059,u,-.854+.041*Math.sin(d*1.35+l)];n(h(c,1.03),h(c+1,1.03),h(c+1,1.871),h(c,1.871),19)}i(f,.916,1.02,.504,.135,.688,5),n([f-.236,1.113,.706],[f+.236,1.113,.706],[f+.236,.988,1.337],[f-.236,.988,1.337],6+l);for(const c of[-.244,.244])i(f+c,1.031,.817,.021,.185,.27,5);i(f,1.056,.694,.499,.188,.024,5),i(f,1.164,.803,.014,.214,.011,4),n([f-.132,1.185,.84],[f+.132,1.185,.84],[f+.132,1.317,.81],[f-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new be;return s.setIndex(a),s.setAttribute("position",new ve(t,3)),s.setAttribute("detail",new ve(o,3)),s}function v4(e){const t={value:null},o={value:!1},a=new B({uniforms:{waveTime:Ve,signs:t,ready:o,...ce},side:Be,vertexShader:`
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
  }`}),n=new Tl,i=new F(825,0,755);n.position.copy(i);for(const r of[!0,!1]){const s=new Me(m4(r),a,Yi.length);s.position.copy(i).multiplyScalar(-1);const l=new In;for(const[f,c]of Yi.entries())l.position.set(c.x,H(c.x,c.z),c.z),l.rotation.y=c.yaw+(c.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(f,l.matrix),s.setColorAt(f,new Fe(...c.tone==="w"?[.94,.935,.914]:c.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},ca("/torikauppa.webp",!0,f=>{t.value=f,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",n.addLevel(s,r?0:145,.1)}return n.addLevel(new Gt,1480,.08),n.visible=U.value,e.add(n),n}function g4(e,t,o,a,n){const i=a-o.time;if(o===n&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:n,time:a,dx:0,dz:0,turn:0,start:a};if(t&&a>=t.time&&a-t.time<.5){if(t.latest!==n){const f=t.x-e.x,c=t.z-e.z;f*f+c*c<225&&(r.dx=f,r.dz=c,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(a-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function x4(e,t,o){const a=e.angle*Math.PI/180,n=Math.sin(a),i=Math.cos(a);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,f=l*i-s*n;if(!(f<35))return Math.max(-.003,Math.min(.003,(s*i+l*n)/(f*f)))}return 0}function tu(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function ou(e,t,o,a,n){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=a(e.x-r*i,e.z-s*i),f=a(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-f,i*2),bank:Math.atan2(a(e.x+s,e.z-r)-a(e.x-s,e.z+r),2),level:Math.max(n,(l+f)*.5)}}function y4(e,t,o,a,n=!1){var x;const i=e.mode==="bus",r=-e.angle*Math.PI/180,s=a(e.x,e.z),{slope:l,bank:f,level:c}=ou(e,r,t,a,s),h=new Ga(l,r,f,"YXZ"),d=i?0:((x=e.hinges)==null?void 0:x[0])??0,u=-t/6;function p(y,w,b){const M=Math.cos(d),S=Math.sin(d),A=new F(M*y+S*(b-u),w,u+M*(b-u)-S*y).applyEuler(h);return A.y+=c-s+.025,A}const m=-t*.5+(i?0:.23),v=n?p(i?.614:0,1.966,m+.842):p(i?.35:.64,2.035,-t/2-(o?2.16:1.55)),g=n?p(i?.614:0,o?.344:-.48,m-7.5):p(i?.56:0,1.935,-t/2+(i?.91:1.14));return{yaw:Math.atan2(v.x,v.z),pitch:Math.atan2(v.y,Math.hypot(v.x,v.z)),distance:v.length(),aim:g}}function w4(e,t,o){const{level:a,slope:n,bank:i}=tu(e,t),r=new Ga(n,-e.angle*Math.PI/180,i,"YXZ");function s(f,c){const h=new F(0,f,c).applyEuler(r);return h.y+=a+.025-o,h}const l=s(6.51,-5.18);return{yaw:Math.atan2(l.x,l.z),pitch:Math.atan2(l.y,Math.hypot(l.x,l.z)),distance:l.length(),aim:s(5.1,-21)}}function b4(e,t,o,a=!1,n="roof"){var g;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((g=e.railOffsets)==null?void 0:g[1])??0,f=-t/4,c=l*s+f*r,h=f*s-l*r,d=o(e.x+c,e.z+h)-o(e.x,e.z),u=(x,y,w)=>{const b=-x/f;return{x:b*c+s*y,y:b*d+w+.025,z:b*h-r*y}},p={side:[u(2.2,4.8,2.15),u(5.8,1.5,2.04)],seat:[u(3.67,.23,2.126),u(9.4,a?-.75:.18,2.22)],window:[u(4.65,1.01,2.05),u(5.48,2.4,2.015)],roof:[u(a?1.04:2.94,1.14,5.34),u(8.35,a?.24:.04,a?4.35:5.14)]},[m,v]=p[n];return{yaw:Math.atan2(m.x,m.z),pitch:Math.atan2(m.y,Math.hypot(m.x,m.z)),distance:Math.hypot(m.x,m.y,m.z),aim:v}}const e1={streetscape:{value:null},probeEye:{value:new F},probeWeight:{value:0}},M4=[0,4,1,5],yf=new Fe;let Uo,Es,qo=0,wf=-1/0,bf,Mf=-1/0;function z4(e,t,o,a,n,i,r,s,l=!1){const{probeEye:f,probeWeight:c,streetscape:h}=e1,d=Se();if(!s||n>165||(d?!l||i<.72:i<.8)){c.value=0,qo=0;return}if(d&&r-Mf<25)return;const u=f.value;if((bf!==U.value||Math.hypot(o-u.x,a-u.z)>26)&&(qo=0,c.value=0),qo===0&&c.value>0&&r-wf<420&&Math.hypot(o-u.x,a-u.z)<1.5)return;Uo||(Es=new z3(d?96:256,{generateMipmaps:!1,minFilter:it}),Uo=new F3(.35,d?105:185,Es),Uo.layers.set(1),Uo.coordinateSystem=e.coordinateSystem,Uo.updateCoordinateSystem(),h.value=Es.texture),qo===0&&(bf=U.value,wf=r,u.set(o,H(o,a)+2.35,a),Uo.position.copy(u),Uo.updateMatrixWorld()),Mf=r;const p=M4[qo%4],m=e.getRenderTarget(),v=t.background,g=e.getClearAlpha();e.getClearColor(yf);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Es,p),e.render(t,Uo.children[p])}finally{e.setRenderTarget(m),e.setClearColor(yf,g),t.background=v}qo=(qo+1)%4,qo||(c.value=1)}const zf=new At,Us=new F;class au extends Ll{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new ve(t,3)),this.setAttribute("uv",new ve(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,a=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),a.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Fn(o,6,1);return this.setAttribute("instanceStart",new je(a,3,0)),this.setAttribute("instanceEnd",new je(a,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const a=new Fn(o,6,1);return this.setAttribute("instanceColorStart",new je(a,3,0)),this.setAttribute("instanceColorEnd",new je(a,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new D3(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),zf.setFromBufferAttribute(o),this.boundingBox.union(zf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let n=0;for(let i=0,r=t.count;i<r;i++)Us.fromBufferAttribute(t,i),n=Math.max(n,a.distanceToSquared(Us)),Us.fromBufferAttribute(o,i),n=Math.max(n,a.distanceToSquared(Us));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}xr.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new kt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};gr.line={uniforms:dd.merge([xr.common,xr.fog,xr.line]),vertexShader:`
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
		`};class t1 extends B{constructor(t){super({type:"LineMaterial",uniforms:dd.clone(gr.line.uniforms),vertexShader:gr.line.vertexShader,fragmentShader:gr.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const fc=new bt,kf=new F,Sf=new F,Ke=new bt,Qe=new bt,io=new bt,dc=new F,uc=new re,tt=new R3,Af=new F,qs=new At,js=new Ne,so=new bt;let co,Ea;function Pf(e,t,o){return so.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),so.multiplyScalar(1/so.w),so.x=Ea/o.width,so.y=Ea/o.height,so.applyMatrix4(e.projectionMatrixInverse),so.multiplyScalar(1/so.w),Math.abs(Math.max(so.x,so.y))}function k4(e,t){const o=e.matrixWorld,a=e.geometry,n=a.attributes.instanceStart,i=a.attributes.instanceEnd,r=Math.min(a.instanceCount,n.count);for(let s=0,l=r;s<l;s++){tt.start.fromBufferAttribute(n,s),tt.end.fromBufferAttribute(i,s),tt.applyMatrix4(o);const f=new F,c=new F;co.distanceSqToSegment(tt.start,tt.end,c,f),c.distanceTo(f)<Ea*.5&&t.push({point:c,pointOnLine:f,distance:co.origin.distanceTo(c),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function S4(e,t,o){const a=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,f=s.attributes.instanceEnd,c=Math.min(s.instanceCount,l.count),h=-t.near;co.at(1,io),io.w=1,io.applyMatrix4(t.matrixWorldInverse),io.applyMatrix4(a),io.multiplyScalar(1/io.w),io.x*=i.x/2,io.y*=i.y/2,io.z=0,dc.copy(io),uc.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,u=c;d<u;d++){if(Ke.fromBufferAttribute(l,d),Qe.fromBufferAttribute(f,d),Ke.w=1,Qe.w=1,Ke.applyMatrix4(uc),Qe.applyMatrix4(uc),Ke.z>h&&Qe.z>h)continue;if(Ke.z>h){const y=Ke.z-Qe.z,w=(Ke.z-h)/y;Ke.lerp(Qe,w)}else if(Qe.z>h){const y=Qe.z-Ke.z,w=(Qe.z-h)/y;Qe.lerp(Ke,w)}Ke.applyMatrix4(a),Qe.applyMatrix4(a),Ke.multiplyScalar(1/Ke.w),Qe.multiplyScalar(1/Qe.w),Ke.x*=i.x/2,Ke.y*=i.y/2,Qe.x*=i.x/2,Qe.y*=i.y/2,tt.start.copy(Ke),tt.start.z=0,tt.end.copy(Qe),tt.end.z=0;const m=tt.closestPointToPointParameter(dc,!0);tt.at(m,Af);const v=Xe.lerp(Ke.z,Qe.z,m),g=v>=-1&&v<=1,x=dc.distanceTo(Af)<Ea*.5;if(g&&x){tt.start.fromBufferAttribute(l,d),tt.end.fromBufferAttribute(f,d),tt.start.applyMatrix4(r),tt.end.applyMatrix4(r);const y=new F,w=new F;co.distanceSqToSegment(tt.start,tt.end,w,y),o.push({point:w,pointOnLine:y,distance:co.origin.distanceTo(w),object:e,face:null,faceIndex:d,uv:null,uv1:null})}}}class A4 extends fe{constructor(t=new au,o=new t1({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,a=t.attributes.instanceEnd,n=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)kf.fromBufferAttribute(o,r),Sf.fromBufferAttribute(a,r),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kf.distanceTo(Sf);const i=new Fn(n,2,1);return t.setAttribute("instanceDistanceStart",new je(i,1,0)),t.setAttribute("instanceDistanceEnd",new je(i,1,1)),this}raycast(t,o){const a=this.material.worldUnits,n=t.camera;if(n===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;co=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;Ea=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),js.copy(s.boundingSphere).applyMatrix4(r);let f;if(a)f=Ea*.5;else{const h=Math.max(n.near,js.distanceToPoint(co.origin));f=Pf(n,h,l.resolution)}if(js.radius+=f,co.intersectsSphere(js)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),qs.copy(s.boundingBox).applyMatrix4(r);let c;if(a)c=Ea*.5;else{const h=Math.max(n.near,qs.distanceToPoint(co.origin));c=Pf(n,h,l.resolution)}qs.expandByScalar(c),co.intersectsBox(qs)!==!1&&(a?k4(this,o):S4(this,n,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(fc),this.material.uniforms.resolution.value.set(fc.z,fc.w))}}class Qc extends au{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setPositions(a),this}setColors(t){const o=t.length-3,a=new Float32Array(2*o);for(let n=0;n<o;n+=3)a[2*n]=t[n],a[2*n+1]=t[n+1],a[2*n+2]=t[n+2],a[2*n+3]=t[n+3],a[2*n+4]=t[n+4],a[2*n+5]=t[n+5];return super.setColors(a),this}setFromPoints(t){const o=t.length-1,a=new Float32Array(6*o);for(let n=0;n<o;n++)a[6*n]=t[n].x,a[6*n+1]=t[n].y,a[6*n+2]=t[n].z||0,a[6*n+3]=t[n+1].x,a[6*n+4]=t[n+1].y,a[6*n+5]=t[n+1].z||0;return super.setPositions(a),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class P4 extends A4{constructor(t=new Qc,o=new t1({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function C4(e,t=H){const o=[];function a(n,i){o.push(n,t(n,i)+.18,i)}for(let n=0;n<e.length;n++){const[i,r]=e[n];if(!n){a(i,r);continue}const[s,l]=e[n-1],f=Math.ceil(Math.hypot(i-s,r-l)/3);for(let c=1;c<=f;c++)a(s+(i-s)*c/f,l+(r-l)*c/f)}return o}function _4(e){let t,o;const a=[6,3].map((n,i)=>{const r=new t1({linewidth:n,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new P4(new Qc,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(n,i,r)=>{if(n!==t){if(o&&o.dispose(),t=n,o=null,n){const s=C4(n.line);s.length>=6&&(o=new Qc().setPositions(s),a[1].material.color.set(i))}for(const s of a)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<a.length;s++)a[s].material.linewidth=(s?3:6)*r}}function nu(e,t,o,a){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(a,o,t).then(()=>{var n;(n=window.requestIdleCallback)==null||n.call(window,()=>{if(!a.parent||a.visible||St()||document.hidden)return;const i=e.getRenderTarget(),r=new Nt(1,1);try{a.visible=!0,e.setRenderTarget(r),e.render(a,o)}finally{a.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}function T4({vertices:e,index:t}){const o=new be,a=new _l(e,10);o.setIndex(new le(t,1));for(const[n,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(n,new je(a,i,r));return o}function L4(e){const t=new B({uniforms:{daylight:U,waveTime:Ve,...ce},side:Be,vertexShader:`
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
  }`});let o;return(a,n,i,r,s=!1)=>{const l=Rt(i,495,o==null?void 0:o.visible,50)&&Rt(Math.abs(a-195),528,o==null?void 0:o.visible,55)&&Rt(Math.abs(n-413),390,o==null?void 0:o.visible,40);return(l||s)&&!o&&r&&(o=new fe(T4(r),t),o.layers.enable(1),e.add(o)),o&&(o.visible=l),o}}function I4(e,t,o,a,n,i){const r=1/Math.sqrt(7.839999999999999+n*n),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,f=n*r,c=a.dz,h=a.dx,d=1.76*s,u=i*s,p=.91+.17*a.shape;e[t]=(c*d+h*u*f)*.98,e[t+1]=l*u*.98,e[t+2]=(c*u*f-h*d)*.98,e[t+3]=0,e[t+4]=h*d*f-c*u,e[t+5]=l*d,e[t+6]=h*u+c*d*f,e[t+7]=0,e[t+8]=l*h*p,e[t+9]=-f*p,e[t+10]=l*c*p,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}const Zi=3,na={coachCount:{value:0},coachPose:{value:new Float32Array(Zi*4)},coachGrade:{value:new Float32Array(Zi*4)}},jo=[],Vs=new Float64Array(Zi);function F4(e,t,o,a,n,i,r){if(jo.length=0,na.coachCount.value=0,i>140)return jo;const s=(r?75:Math.min(75,i*2.7))**2;r&&(a=r.x,n=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let f=(l.x-a)**2+(l.z-n)**2;if(!(f<=s))continue;l===o&&(f=-1);let c=jo.length;for(;c>0&&Vs[c-1]>f;)c--;if(c!==Zi){for(let h=Math.min(jo.length,Zi-1);h>c;h--)jo[h]=jo[h-1],Vs[h]=Vs[h-1];jo[c]=l,Vs[c]=f}}return jo}function D4(e,t,o,a,n,i){const r=4*na.coachCount.value++,s=na.coachPose.value,l=na.coachGrade.value;s[r]=e.x,s[r+1]=e.z,s[r+2]=Math.cos(t),s[r+3]=Math.sin(t),l[r]=i*.5,l[r+1]=o,l[r+2]=Math.tan(a),l[r+3]=Math.tan(n)}const o1=`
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
}`,iu=`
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
`,R4=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function E4(e,t){return(e+48-t)%48}function U4(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,a,n,i]of R4){const r=o-e.x,s=a-e.z;if(Math.abs(r)>36||Math.abs(s)>36||E4(t,i)<26)continue;const f=Math.cos(n),c=Math.sin(n);if(f*e.dx+c*e.dz<.86||Math.abs(c*r-f*s)>4.4)continue;const h=r*f+s*c-e.half-.95;if(h<-.45||h>31||h<e.speed*e.speed/10-.45)continue;const d=Math.max(0,h);return e.desired=Math.min(e.desired,Math.sqrt(6*d),1.85*d),!0}return!1}const q4=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],j4=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function V4(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const a=o>0?j4:q4;for(let n=1;n<a.length;n++){const[i,r]=a[n-1],[s,l]=a[n];if(e<i||e>s)continue;const f=r+(l-r)*(e-i)/(s-i);if(Math.abs(f-t)<2.12)return f}return t}function W4(e,t=!0){let o=38127;const a=()=>(o=o*16807%2147483647)/2147483647,n=[];for(const[i,r]of e){let c=function(g){g=Math.max(0,Math.min(f,g));let x=0,y=s-1;for(;y-x>1;){const S=x+y>>1;l[S]>g?y=S:x=S}const w=(g-l[x])/(l[y]-l[x]||1),b=(r[x*2]*(1-w)+r[y*2]*w)*.1,M=(r[x*2+1]*(1-w)+r[y*2+1]*w)*.1;return[b,V4(b,M,r[y*2]-r[x*2])]};const s=r.length/2,l=new Float32Array(s);for(let g=1;g<s;g++)l[g]=l[g-1]+Math.hypot(r[g*2]-r[g*2-2],r[g*2+1]-r[g*2-1])*.1;const f=l[s-1],h=[];for(let g=0;g<=f+2;g+=2){const[x,y]=c(g-2.2),[w,b]=c(g+2.2),M=Math.hypot(w-x,b-y),[S,A]=c(g);h.push({x:(2*S+x+w)/4,z:(2*A+y+b)/4,dx:(w-x)/M,dz:(b-y)/M})}const d=5.7+i*1.04+a()*.45;for(let g=0;g<h.length;g++){const x=h[Math.max(0,g-2)],y=h[Math.min(h.length-1,g+5)];h[g].speed=d*Math.max(.47,1-1.6*(1-x.dx*y.dx-x.dz*y.dz))}const u=new Float64Array(h.length*5);for(let g=0;g<h.length;g++){const x=h[g];u[g*5]=x.x,u[g*5+1]=x.z,u[g*5+2]=x.speed,u[g*5+3]=x.dx,u[g*5+4]=x.dz}const p=Math.max(1,Math.floor(f/(i>=3?128:172))),m=f/p,v=a();for(let g=0;g<p;g++)n.push({path:t?h:null,samples:u,grade:i,length:f,t:m*(g+v+a()*.35)%f,speed:d,paint:a(),shape:a(),alpha:0,waiting:0,half:2.45})}return n}function B4(e,t,o,a){const n=e.t*.5|0,i=n*5,r=e.t*.5-n,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,f=s[i+4]+(s[i+9]-s[i+4])*r,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function N4(e,t,o,a){if(e.samples)return B4(e,t,o,a);const n=Math.floor(e.t/2),i=e.path[n],r=e.path[n+1],s=e.t/2-n;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>a)return!1;const l=i.dx+(r.dx-i.dx)*s,f=i.dz+(r.dz-i.dz)*s,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function Jc(e,t,o,a){const n=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+a*e.dz)-e.half-n*t.half-i*r,Math.abs(o*e.dz-a*e.dx)-1.04-i*t.half-n*r,Math.abs(o*t.dx+a*t.dz)-t.half-n*e.half-i*1.04,Math.abs(o*t.dz-a*t.dx)-r-i*e.half-n*1.04)}function $4(e,t){const o=t.x-e.x,a=t.z-e.z;if(Math.abs(o)>46||Math.abs(a)>46)return;const n=o*e.dx+a*e.dz;if(n<0||n>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+a*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const f=Jc(e,t,o,a);if(f<1.6||Jc(e,t,o+s*i,a+s*r)<.85){const c=l>.85?Math.max(0,(f-2)*.75+.6*t.speed):Math.max(0,(f-2)*.41);e.desired=Math.min(e.desired,c)}}const Pn=new Array(4096),su=new Uint16Array(Pn.length),hc=[],O4=[];let e0=0;const Vl=(e,t)=>e&63|(t&63)<<6;function Cf(e){const t=Vl(Math.floor(e.x/48),Math.floor(e.z/48));Pn[t]||(su[e0++]=t),e.next=Pn[t],Pn[t]=e}function _f(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=20;for(let i=a-1;i<=a+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=Pn[Vl(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,f=s.z-e.z;Math.abs(l)<24&&Math.abs(f)<24&&(n=Math.min(n,Jc(e,s,l,f)))}else e!==s&&(s.hsl||s.alpha>.25)&&$4(e,s);return n}const zr=new Int32Array(4096);let kr=new Int32Array(512);function G4(e){zr.fill(-1),kr.length<e.length&&(kr=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const a=Vl(Math.floor(o.px/48),Math.floor(o.pz/48));kr[t]=zr[a],zr[a]=t}}function H4(e,t){const o=Math.floor(e.x/48),a=Math.floor(e.z/48);let n=1/0;for(let i=a-1;i<=a+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=zr[Vl(r,i)];s>=0;s=kr[s]){const l=t[s],f=l.px-e.x,c=l.pz-e.z,h=f*e.dx+c*e.dz;if(h<-e.half-1||h>32)continue;const d=c*e.dx-f*e.dz;if(Math.abs(d)>7||(n=Math.min(n,Math.max(Math.abs(h)-e.half-.32,Math.abs(d)-1.29)),h<0))continue;const u=l.vx||0,p=l.vz||0,m=p*e.dx-u*e.dz,v=Math.max(2,e.speed-u*e.dx-p*e.dz),g=Math.min(2.5,(h+e.half)/v);if(Math.abs(d)>1.48&&Math.sign(d)*(d+g*m)>1.48)continue;const x=Math.max(0,h-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*x),x*1.8)}return n}function X4(e,t,o,a,n,i,r,s){var d;const l=Math.max(0,Math.min(.1,n)),f=O4;f.length=0;let c=0;for(;e0;)Pn[su[--e0]]=null;s!=null&&s.length&&G4(s);for(const u of i){if(u.mode!=="bus"&&u.mode!=="tram"||(t-u.x)**2+(o-u.z)**2>(a+55)**2)continue;const p=u.angle*Math.PI/180,m=hc[d=c++]??(hc[d]={hsl:!0});m.x=u.x,m.z=u.z,m.dx=Math.sin(p),m.dz=-Math.cos(p),m.speed=u.speed||0,m.half=u.mode==="bus"?6.9:14.5,Cf(m)}for(const u of e){if(u.t+=u.speed*l,u.t>=u.length&&(u.t%=u.length),!N4(u,t,o,(a+30)**2)){u.alpha=0,u.speed=u.desired,u.waiting=0;continue}u.shown=!1,Cf(u),f.push(u)}for(const u of f)_f(u,!1);const h=[];for(const u of f){const p=s!=null&&s.length?H4(u,s):1/0,m=U4(u,r)||u.desired<1.1&&(s==null?void 0:s.length)&&p<3,v=u.speed-u.desired>1;u.speed+=Math.max(-5*l,Math.min(2.1*l,u.desired-u.speed)),u.waiting=!m&&u.speed<1.1?u.waiting+l:0,u.waiting>5&&(u.speed=5),u.braking=v||u.speed<1.2;const g=Math.min(_f(u,!0),p*3),x=Math.min(1,u.t/15,(u.length-u.t)/15,(a-Math.hypot(t-u.x,o-u.z))/64,g/1.35,u.waiting>4?0:1);u.alpha=Math.max(0,Math.min(u.alpha+l*2,x)),u.alpha>.01&&(u.shown=!0,h.push(u))}for(const u of f)u.next=null;return h}const Ws=180,Tf=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]],ru={daylight:U,...Xa,...na,...ce,...e1},Sr=new B({uniforms:ru,vertexShader:`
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
${ge}
${gs}
${iu}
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
}`}),Y4=new B({uniforms:ru,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`});async function Z4(e){await Promise.resolve();let t;try{return await new Promise((o,a)=>{t=new Worker(new URL("/hsl-3d/assets/traffic.worker-LyFtOJkG.js",import.meta.url),{type:"module"}),t.onmessage=({data:n})=>o(n),t.onerror=t.onmessageerror=()=>{a(Error("Traffic worker unavailable"))},e.then(n=>t==null?void 0:t.postMessage(n)).catch(a)})}catch{return W4(await e,!1)}finally{t==null||t.terminate(),t=void 0}}function K4(e,t,o,a){let n,i,r=!1;const s=we("/traffic.json").then(h=>h.json()),l=Z4(s),f=s.then(async()=>{await Ye(32);const h=new Gt,d=Q4(h,t,i);return r=!0,i=void 0,o.extensions.has("KHR_parallel_shader_compile")&&o.compile(h,a,e),o.initTexture(Sr.uniforms.registration.value),{group:h,animate:d}});Promise.all([f,l]).then(async([{group:h,animate:d},u])=>{await Ye(32),e.add(h),n=d(u,await s),performance.mark("hsl-traffic",{detail:u.length})}).catch(h=>console.warn("Simulated traffic unavailable",h));const c=(h,d,u,p,m,v,g,x,y,w)=>n==null?void 0:n(h,d,u,p,m,v,g,x,y,w);return c.prepare=h=>{r||(i=h)},c}function Q4(e,t,o){Sr.uniforms.skyline=t;const a=document.createElement("canvas");a.width=224,a.height=1792;const n=a.getContext("2d");n.textAlign="center";for(let g=0;g<32;g++){const x=g*56;n.fillStyle="#101416",n.fillRect(0,x,224,56),n.fillStyle="#f2f4f3",n.fillRect(2,x+2,220,52),n.fillStyle="#214c99",n.fillRect(2,x+2,23,52),n.fillStyle="white",n.font="bold 11px Arial",n.fillText("FIN",13,x+45),n.fillStyle="#101416",n.font="bold 41px Arial",n.fillText(["SIM","VIS","HSL","MAP"][g%4]+"-"+(101+347*g%893),122,x+43,185)}const i=new oo(a);i.anisotropy=4,Sr.uniforms.registration={value:i};let r=0;function s(g){const x=new Me((o==null?void 0:o[g?0:1])??N3(g),Sr,Ws),y=new Me(new $t(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),Y4,Ws),w=new yt(new Float32Array(Ws*4),4).setUsage(Mt);for(const b of[x,y])b.count=0,b.visible=!1,b.frustumCulled=!1,b.geometry.setAttribute("style",w),e.add(b);return x.setColorAt(0,new Fe),x.instanceMatrix.setUsage(Mt),y.instanceMatrix=x.instanceMatrix,{bodies:x,shadows:y,style:w}}const l=s(!0),f=s(!1),c=[l,f],h=Se()?47:76,d=new F,u=new Fe,p=new Ne(d,6);let m,v=!1;return(g,x)=>(y,w,b,M,S,A,z,k,P,_)=>{var G;const C=M-r;r=M;for(const{bodies:q,shadows:de}of c)q.count=de.count=0,q.visible=de.visible=!1;if(b>=1550||!g.length){m==null||m();return}_&&b>850&&!v&&M>6&&!((G=navigator.connection)!=null&&G.saveData)&&(v=!0,vo(async()=>{const{ahead:q}=await import("./traffic-ahead-C8A_J7xO.js");return{ahead:q}},__vite__mapDeps([4,2,1,3])).then(({ahead:q})=>{m=q(x,g)}).catch(()=>{}));const T=Math.min(930,Math.max(600,350+b*.73));let D=0;const O=b>850&&!(z!=null&&z.length)?_||(C>.014&&C<.019?1/60:0):0,K=(m==null?void 0:m(y,w,T,M,O,S,C))??X4(g,y,w,T,C,S,M,z);for(const q of K){if(D>=Ws)break;const de=q.x,Ge=q.z,Pt=H(de+1.4*q.dx,Ge+1.4*q.dz),ao=H(de-1.4*q.dx,Ge-1.4*q.dz);if(d.set(de,(Pt+ao)/2+.035,Ge),k&&!k.intersectsSphere(p)&&!(P!=null&&P.intersectsSphere(p)))continue;D++;const da=H(de-.88*q.dz,Ge+.88*q.dx),ua=H(de+.88*q.dz,Ge-.88*q.dx);q.detailed=Rt(d.distanceTo(A),h,q.detailed,14);const{bodies:X,style:Ae}=q.detailed?l:f,ue=X.count++;I4(X.instanceMatrix.array,ue*16,d,q,ao-Pt,ua-da),X.setColorAt(ue,u.setRGB(...Tf[Math.floor(q.paint*Tf.length)])),Ae.setXYZW(ue,q.shape,q.alpha*Math.min(1,(1550-b)/350),+q.braking,q.t/.337%(Math.PI*2))}for(const{bodies:q,shadows:de,style:Ge}of c)de.count=q.count,q.count&&(q.visible=de.visible=!0,lt(Ge,q.count),lt(q.instanceMatrix,q.count),lt(q.instanceColor,q.count));return K}}const Ar={shoreImage:{value:null},shoreProject:{value:new re},shoreStrength:{value:0}},Je=new Cl;Je.layers.set(1);Je.layers.enable(2);const Pr=new F,J4=new F,Lf=new F,If=new Fe,Ff=new $n,Df=new $n,Rf=new F;let Ef,Uf,pc,Bs=-1/0,qf=-1/0,jf,Vf=!1,yi=0;function e5(){yi=3}function t5(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let a=0;a<5;a++){const n=Pr.set((o-2)*.44,(a-2)*.44,0).unproject(e).sub(e.position).normalize();if(n.y>=-.01)continue;const i=-e.position.y/n.y;if(!(i>t*2.7+60)&&(n.multiplyScalar(i).add(e.position),H(n.x,n.z)<.22))return!0}return!1}function o5(e,t,o,a,n,i,r=!1){const s=Ar.shoreStrength,l=Se();if(a>1e3||(l?!r||n<.75:n<.8)){s.value=0;return}const f=o.projectionMatrix.elements,c=Ef!==f[0]||Uf!==f[5];if((i-qf>160||Rf.distanceToSquared(o.position)>2600||Math.abs(Df.dot(o.quaternion))<.998||c)&&(Rf.copy(o.position),Df.copy(o.quaternion),Ef=f[0],Uf=f[5],Vf=t5(o,a),qf=i),!Vf){s.value=0;return}const h=Math.abs(Ff.dot(o.quaternion)),d=!s.value||jf!==U.value||c||h<.996;if(s.value=1-Xe.smoothstep(a,640,1e3),l&&!d&&i-Bs<180||!d&&!yi&&i-Bs<550&&(i-Bs<50||h>.99996&&Lf.distanceToSquared(o.position)<.02))return;yi&&(yi=l?0:yi-1),Bs=i,jf=U.value,Lf.copy(o.position),Ff.copy(o.quaternion),pc??(pc=new Nt(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:Oa})),Je.position.copy(o.position),Je.position.y*=-1,Je.up.copy(J4.set(0,1,0).applyQuaternion(o.quaternion)),Je.up.y*=-1,Pr.set(0,0,-1).applyQuaternion(o.quaternion),Pr.y*=-1,Je.lookAt(Pr.add(Je.position)),Je.projectionMatrix.copy(o.projectionMatrix),Je.projectionMatrix.elements[0]*=.9,Je.projectionMatrix.elements[5]*=.9,Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.updateMatrixWorld(),Ar.shoreProject.value.multiplyMatrices(Je.projectionMatrix,Je.matrixWorldInverse);const u=t.background,p=e.getRenderTarget(),m=e.getClearAlpha();e.getClearColor(If);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(pc),e.render(t,Je)}finally{e.setRenderTarget(p),e.setClearColor(If,m),t.background=u}Ar.shoreImage.value=pc.texture}const al=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function a5(){const e=[],t=[],o=[],a=[.98,.985,.99],n=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[f,c,h,d]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let u=0;u<10;u++){const p=u*Math.PI/5,m=Math.cos(p);if(e.push(h*Math.sin(p),c+d*m,f),t.push(...s<3?r:s>=6&&s<=8&&m>.3?n:a,0),s){const v=s*10+u,g=s*10+(u+1)%10;o.push(v-10,v,g,v-10,g,g-10)}}s++}for(const f of[-1,1])for(const[c,h,d,u]of[[.035,-.084,.105,n],[.2,-.068,.129,n],[.34,-.109,.096,n],[.51,-.053,.099,n],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,a],[.71,.151,.154,i]]){const p=e.length/3;for(let m=0;m<3;m++)if(e.push(f*c,[.019,.032,.009][m],[h,h*.64+d*.36,d][m]),t.push(...m===2&&u===n?a:u,1),c>.035&&m){const v=p+m;o.push(v-4,v-3,v,v-4,v,v-1)}}const l=new be;return l.setAttribute("position",new ve(e,3)),l.setAttribute("feather",new ve(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function n5(){const e=a5();e.setAttribute("bend",new yt(new Float32Array(al.length*4),4).setUsage(Mt));const t=new B({side:Be,transparent:!0,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Me(e,t,al.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(Mt),o.frustumCulled=!1,o}function i5(e){const t=new In,o=new Ne(t.position,.8),a=new re,n=new Xt;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!U.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let f=0,c=!1;for(let h=0;h<al.length;h++){const d=al[h];if((l.x-d[0])**2+(l.z-d[1])**2>390**2)continue;const[u,p,m,v,g,x,y]=d,w=2*x/(v+g),b=w*s+y,M=.53*s+h*1.4,S=Math.cos(b),A=Math.sin(b);if(t.position.set(u+v*S,m+1.25*Math.sin(M),p+g*A),t.position.distanceToSquared(l)>286**2||(c||(n.setFromProjectionMatrix(a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),c=!0),!n.intersectsSphere(o)))continue;i||(i=n5(),e.add(i));const z=-v*w*A,k=g*w*S,P=Math.sqrt(z*z+k*k);t.rotation.set(Math.atan2(.6625*Math.cos(M),P),Math.atan2(-z,-k),-Math.atan(v*g*w**3/(9.81*P)),"YXZ"),t.updateMatrix(),i.setMatrixAt(f,t.matrix);const _=s*(21+h*.31)+y,C=Xe.smoothstep(Math.sin(M*1.6),.48,.95),T=.19+C*.59*Math.sin(_),D=-.16+C*.85*Math.sin(_-.65);i.geometry.attributes.bend.setXYZW(f++,Math.cos(T),Math.sin(T),Math.cos(D),Math.sin(D))}f&&(i.visible=!0,i.count=f,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const s5=new B({uniforms:{daylight:U,...ce},side:Be,vertexShader:`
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
    }`});function r5(e,t){const{xyz:o,uv:a,finish:n,index:i,bounds:[r,s,l,f]}=t,c=new be;c.setAttribute("position",new le(o,3)),c.setAttribute("uv",new le(a,2)),c.setAttribute("finish",new le(n,1)),c.setIndex(new le(i,1)),c.boundingSphere=new Ne(new F(r,s,l),f);const h=new fe(c,s5);h.layers.enable(1);const d=new Tl;d.position.copy(c.boundingSphere.center),h.position.copy(d.position).multiplyScalar(-1),d.addLevel(h,0),d.addLevel(new Gt,f+(t.detail?320:1700),.08),e.add(d)}async function l5(e){const t=new Worker(new URL("/hsl-3d/assets/harbor.worker-BLBttyE6.js",import.meta.url),{type:"module"});try{const o=r4();return await new Promise((a,n)=>{t.onmessage=({data:i})=>a(i),t.onerror=t.onmessageerror=n,t.postMessage({bytes:e,heights:o},[o.buffer])})}finally{t.terminate()}}async function c5(e){try{const t=await we("/harbor.json");if(!t.ok)throw Error(t.status);const[o]=await Promise.all([t.arrayBuffer(),Q0()]);let a;try{a=await l5(o)}catch{const{harborMeshes:i}=await vo(async()=>{const{harborMeshes:r}=await import("./harbor-meshes-BP71dAM-.js");return{harborMeshes:r}},__vite__mapDeps([5,6,2,1,3]));a=i(JSON.parse(new TextDecoder().decode(o)),H)}let n=performance.now();for(const i of a)i&&r5(e,i),!(performance.now()-n<3)&&(await new Promise(requestAnimationFrame),n=performance.now());ra(),performance.mark("hsl-harbor",{detail:Array.isArray(a)?"worker":"fallback"})}catch(t){console.warn("Harbour unavailable",t)}}function lu(e){const t=new V0(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const f5=`
varying vec2 st;
void main(){
 st=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`,cu=`uniform vec2 pixel, sourceScale;
vec2 sourceUV(vec2 uv){
 return min(uv,vec2(1.)-.5*pixel)*sourceScale;
}`,d5=`
varying vec2 st;
uniform sampler2D frame,depths;
${cu}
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
}`,Wf=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
 gl_FragColor=sum/9.;
}`,u5=`
uniform sampler2D frame,glow,wide;
uniform bool daylight;
${cu}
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
}`,h5=`
uniform sampler2D frame;
void main(){
 gl_FragColor=texelFetch(frame,ivec2(gl_FragCoord.xy),0);
}`;function fu(e,t=!1){const o=new Al(1,1,Pl),a=new Nt(1,1,{depthTexture:t?null:o,resolveDepthBuffer:!t,samples:e}),n=new Nt(1,1,{depthBuffer:!1}),i=new Nt(1,1,{depthBuffer:!1}),r=new Nt(1,1,{depthBuffer:!1}),s=new be;s.setAttribute("position",new ve([-1,-1,0,3,-1,0,-1,3,0],3));const l={daylight:U,frame:{value:a.texture},depths:{value:o},pixel:{value:new kt},sourceScale:{value:new kt(1,1)},rayScale:{value:new kt},rayOrigin:{value:new F},depthScale:{value:new kt},glow:{value:n.texture},wide:{value:r.texture}},f=new E3;function c(x,y=l){const w=new fe(s,new B({vertexShader:f5,fragmentShader:x,uniforms:y,depthWrite:!1,depthTest:!1}));return w.frustumCulled=!1,w}const h=c(d5),d=c(u5),u=c(h5),p={value:new kt},m={value:new kt},v=c(Wf,{glow:l.glow,tap:p}),g=c(Wf,{glow:{value:i.texture},tap:m});return(x,y,w,b,M,S,A,z=!1,k,P=!1)=>{const _=t||z?0:2*xd();a.setSize(S+_,A+_),a.viewport.set(0,0,P?a.width:S,P?a.height:A),x.setRenderTarget(a),P||pp(a);let C=a;if(b?C=yr(x,y,w,b,a,P,k):x.render(y,w),l.frame.value=C.texture,l.depths.value=C.depthTexture,!M){x.setRenderTarget(null),x.render(u,f);return}n.setSize(Math.ceil(S/2),Math.ceil(A/2)),i.setSize(Math.ceil(S/6),Math.ceil(A/6)),r.setSize(Math.ceil(S/12),Math.ceil(A/12)),l.pixel.value.set(1/S,1/A),l.sourceScale.value.set(S/C.width,A/C.height);const T=w.projectionMatrixInverse.elements;if(l.rayScale.value.set(T[0],T[5]),l.rayOrigin.value.set(T[12],T[13],T[14]),l.depthScale.value.set(T[11],T[15]),p.value.set(2/S,2/A),m.value.set(8/S,8/A),x.setRenderTarget(n),x.render(h,f),x.setRenderTarget(i),x.render(v,f),x.setRenderTarget(r),x.render(g,f),z)return l;x.setRenderTarget(null),x.render(d,f)}}let Ns,Bf,rn;const mc=new F,Nf=new $n;var sd;const $f=new URLSearchParams((sd=globalThis.location)==null?void 0:sd.search).has("nativePan");var rd;new URLSearchParams((rd=globalThis.location)==null?void 0:rd.search).has("temporal")&&!Se()&&vo(()=>import("./temporal-CcQ24cMK.js"),__vite__mapDeps([7,1,2,3])).then(e=>{rn=e.temporalCity()}).catch(console.warn);function p5(e,t,o,a,n){if(!e.sceneSamples)return e.render(t,o);Bf??(Bf=fu(e.sceneSamples,!0)),Bf(e,t,o,0,!1,a,n)}function du(e,t){return t>=.8&&!Se()&&e.capabilities.maxSamples>=4}function xs(e,t){return e.sceneSamples||du(e,t)?new Nt(1,1):null}function uu(e,t,o,a,n){const i=xs(e,a),r=e.getRenderTarget();try{return i&&e.setRenderTarget(i),e.compileAsync(t,o,n).catch(()=>{})}finally{i&&(e.setRenderTarget(r),i.dispose())}}function m5(e,t,o,a,n=0,i=0,r=0){var u,p;const s=du(e,a),l=r&&mc.equals(o.position)&&Nf.equals(o.quaternion),f=i?mc.distanceTo(o.position):0;if(mc.copy(o.position),Nf.copy(o.quaternion),!s&&!e.sceneSamples){i&&!$f&&!U.value&&o.position.y>=500&&!((u=o.view)!=null&&u.enabled)&&f>0&&f*e.domElement.height*o.projectionMatrix.elements[5]<24*(o.position.y-150)?yr(e,t,o,i,null,!0):n?yr(e,t,o,n):l?yr(e,t,o,r,null,!1,100):e.render(t,o);return}Ns??(Ns=fu(e.sceneSamples||4));const{width:c,height:h}=e.domElement;if(rn&&s&&!n)return rn(Ns,e,t,o,c,h);if(rn==null||rn.reset(),i&&!$f&&o.position.y>=500&&!((p=o.view)!=null&&p.enabled)&&f>0&&f*h*o.projectionMatrix.elements[5]<32*(o.position.y-150))return Ns(e,t,o,i,s,c,h,!1,37,!0);Ns(e,t,o,l?r:n,s,c,h,!1,l?100:void 0)}function nl(e){return{attendance:e.attendance,size:e.size,skin:e.skin,hair:e.hair,coat:e.coat,choice:e.choice,x:e.x??-0,z:e.z??-0,yaw:e.yaw??-0,length:e.length??-0,start:e.start??-0,speed:e.speed??-0,offset:e.offset??-0,route:e.route,duration:e.duration??-0,seated:!!e.seated,market:!!e.market,seller:!!e.seller,locked:!!e.locked,riding:!1,crosses:!1,detailed:!1,fine:!1,shelters:void 0,next:null,grip:e.grip,angles:new Float32Array(6),time:void 0,dt:-0,distance:-0,dx:e.dx??-0,dz:e.dz??-0,vx:-0,vz:-0,ax:e.ax??-0,az:e.az??-0,px:e.px??-0,pz:e.pz??-0,lastX:-0,lastZ:-0,lastAx:-0,lastAz:-0,avoidX:-0,avoidZ:-0,y:e.y??-0,ground:e.ground,raise:e.raise??-0,dir:e.dir??-0,lean:-0,walk:-0,lift:-0,phase:e.phase??-0}}const hu=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,a,n,i,r,s])=>{const l=Math.hypot(a-t,n-o);return{id:e,x:t,z:o,d:l,u:(a-t)/l,v:(n-o)/l,r:i/2,h:r,lit:s}});function Cr(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function _r(e,t,o){if(t<0||t>e.d){const a=t<0?-10:e.d+10,n=o(...Cr(e,a))+.04;return e.h-.42+(n-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function ky(e,t,o,a){const{d:n,r:i,lit:r}=o,s=(c,h,d)=>{const[u,p]=Cr(o,c,h);return[u,_r(o,c,a)+d,p]};function l(c,h,d,u,p,m,v,g){const x=s(h,u,v),y=s(d,u,v),w=s(d,p,v),b=s(h,p,v),M=s(h,u,m),S=s(d,u,m),A=s(d,p,m),z=s(h,p,m),k=r&&g===2&&h>=0&&d<=n?10+Math.round(100*n/f):g;c.quad(x,y,w,b,k,h,d,p-u),c.quad(M,z,A,S,3),c.quad(x,M,S,y,g===2?3:g),c.quad(w,A,z,b,g===2?3:g),c.quad(x,b,z,M,g),c.quad(y,S,A,w,g)}const f=Math.ceil(n/4)*2;for(const[c,h]of[[-10,0],[0,n/2],[n/2,n],[n,n+10]]){l(e,c,h,-i,i,-.23,0,2);for(const d of[-1,1]){const u=d*(i-.14);l(e,c,h,u-.12,u+.12,-.56,-.21,3),l(e,c,h,u-.11,u+.11,0,.135,3),l(e,c,h,u-.068,u+.068,1.08,1.18,3);for(const p of[.4,.64,.88])l(t,c,h,u-.024,u+.024,p,p+.04,4);if(c<0||h>n)for(let p=1;p<=5;p++){const m=c<0?-p*2:n+p*2;l(t,m-.045,m+.045,u-.045,u+.045,.13,1.08,4)}}}for(let c=0;c<=f;c++){const h=c*n/f;for(const d of[-1,1]){const u=d*(i-.14);l(t,h-.052,h+.052,u-.052,u+.052,.125,1.08,4),(c===0||c===f||c%5===0)&&e.post(Cr(o,h,u*.87),0,[[.23,-.5],[.23,_r(o,h,a)-.47,3]])}if((c===0||c===f||c%5===0)&&l(e,h-.22,h+.22,-i,i,-.8,-.52,3),r&&c%10===5){const d=i-.14;t.post(Cr(o,h,d),_r(o,h,a),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}function pu(e,t=!1){return hu.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
 vec2 axis=vec2(${o.u},${o.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
 }`).join(`
`)}function v5(e,t,o){(e<2167.5||e>2700.5||t<2767.5||t>3296.5)&&c4(e,t,o)||(o[0]=Jn(e,t),o[1]=Jn(e+.5,t)-Jn(e-.5,t),o[2]=Jn(e,t+.5)-Jn(e,t-.5))}function Jn(e,t){const o=H(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const a of hu){const n=(e-a.x)*a.u+(t-a.z)*a.v;if(n>=-10&&n<=a.d+10&&Math.abs((t-a.z)*a.u-(e-a.x)*a.v)<=a.r)return Math.max(o,_r(a,n,H))}return o}const wi=new Map,t0=[],mu=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function g5(e,t){wi.clear(),t0.length=0;for(const[,,o,a,n,,,i,r]of e){if(!(a&2))continue;const s=Math.cos(o),l=Math.sin(o),f={x:i,z:r,c:s,s:l};for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){const g=mu(i,r)+m+v*65536;wi.has(g)||wi.set(g,[]),wi.get(g).push(f)}if(!(a&4))continue;let c=127;for(const m of n)c=(c*173+m.charCodeAt(0))%2147483647;const h=c;let d=0;const u=()=>(c=c*16807%2147483647)/2147483647,p=u();if(!(p>.49&&n!=="H2044"))for(const m of p<.095?[-.194,1.008]:[.121+u()*.687]){const v=i+m*s-.174*l,g=r+m*l+.174*s,x=nl({attendance:el(h+d++),seated:!0,locked:!0,dx:0,dz:0,px:v,pz:g,ax:v,az:g,raise:0,ground:0,y:t(i,r)+.074,dir:Math.PI-o,phase:u(),size:.908+u()*.13,skin:Math.sqrt(u()),hair:u(),choice:u()});t0.push(x)}}}function x5(e,t,o,a,n,i,r=1){for(const s of t0)s.attendance>=r||(s.ax-a)**2+(s.az-n)**2>i*i||(s.distance=(s.ax-o.x)**2+(s.az-o.z)**2+(s.y-o.y)**2,s.coat=t[Math.floor(s.choice*t.length)],e.push(s))}function y5(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const a=o?-.268:.096,n=-Math.acos((t-.078-.411*Math.cos(a))/.441),i=o*3;e.angles[i]=n,e.angles[i+1]=a-n,e.angles[i+2]=-a}}function w5(e){const t=wi.get(mu(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:a,c:n,s:i}of t){const r=e.ax-o,s=e.az-a;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,f=r*e.dz-s*e.dx,c=Math.abs(e.dx*n+e.dz*i),h=Math.abs(e.dz*n-e.dx*i),d=2.1*c+.71*h+.4,p=2.1*h+.71*c+.42-Math.abs(f);if(p<=0)continue;const m=Math.max(0,Math.min(1,1-(Math.abs(l)-d)/(2.3+p*1.35))),v=(f<-1e-4?-1:1)*p*m*m*(3-2*m);e.ax+=e.dz*v,e.az-=e.dx*v}e.dt||(e.px=e.ax,e.pz=e.az)}}function b5(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:a,s:n}of e.shelters){const i=(e.px-t)*a+(e.pz-o)*n,r=(e.pz-o)*a-(e.px-t)*n,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*a,e.pz+=Math.sign(i)*s*n):(e.px-=Math.sign(r||1)*l*n,e.pz+=Math.sign(r||1)*l*a))}}const M5=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),zn={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:M5}};let Of=!1;function vu(){if(Of||typeof document>"u")return;Of=!0;const e=Se();for(const[t,o,a]of[["/commuters.webp",zn.faceSheet,zn.faceReady],["/outerwear.webp",zn.fabricSheet,zn.fabricReady]])we(t).then(n=>{if(!n.ok)throw Error(n.statusText);return n.blob()}).then(n=>Fo(n,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async n=>{const i=new qt(n);i.flipY=!1,i.anisotropy=4,await Ye(),i.needsUpdate=!0,o.value=i,a.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const z5=`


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
`,o0=`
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
`,ys=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}],a1=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),gu={value:0};function xu(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const a of ys){const n=e-a.x,i=t-a.z,r=Math.cos(a.yaw),s=Math.sin(a.yaw),l=Math.abs(-n*s-i*r-4.85)-4.85,f=Math.abs(r*n-s*i)-a.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,f))+Math.min(0,Math.max(l,f)))}return o}function k5(e,t,o=0){return xu(e,t)<=o}function yu(e,t){const o=Math.max(0,Math.min(1,(2.5-xu(e,t))/1.48));return 4.93*o*o*(3-2*o)}let ei;function S5(){if(ei)return ei;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,a]of ys.entries()){const n=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,n,1024,128),t.fillStyle="#cf1525",t.fillRect(0,n,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,n+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,n+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,n+43,288),t.fillStyle="#10549b",t.fillRect(0,n+75,65,53),t.fillRect(957,n+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(a.code,17,n+105),t.fillText(a.code,973,n+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,n+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,a]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const n=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(n,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(a,n-28,i+27,98)}return ei=new oo(e),ei.anisotropy=4,ei}function A5(e,t,o){for(const[a,n]of ys.entries())o[a].forEach((i,r)=>{const s=r===1,l=new B({uniforms:{daylight:U,...ce,treadPhase:gu,...a1[n.code==="K"?0:1],signs:{value:S5()}},transparent:s,depthWrite:!s,side:s?Be:U3,vertexShader:`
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
    }`});l.forceSinglePass=!0;const f=new fe(i,l);f.rotation.y=n.yaw,f.position.set(n.x,t(n.x,n.z)+.01,n.z),s||f.layers.enable(1),e.group.add(f),e.concourse.push(f)})}const[Bt,P5]=ys,ln=216,Ki=.76,Li=20,Tr=e=>Math.max(0,Math.min(1,e));function fo(e){const t=Tr(e);return t*t*(3-2*t)}const ma=(e,t,o)=>new F(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),il=1.61,Gf=9.21;function n1(e,t){return t?.995:e===Bt?-.995:1.835}function i1(e){return H(e.x,e.z)+.01}function wu(e){const t=n1(e,!1),o=e===Bt?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],a=new fd([ma(e,t,il),ma(e,t,.15),ma(e,t,-3.3),...o.map(([n,i])=>new F(n,0,i)),ma(Bt,.995,-6.8),ma(Bt,.995,-3.6),ma(Bt,.995,.15),ma(Bt,.995,il)]);return a.arcLengthDivisions=512,{path:a,length:a.getLength(),p:e}}const C5=wu(Bt),_5=wu(P5),sl=new F,rl=new F,mt=new F;function T5(e){return Array.from({length:ln/12},(t,o)=>{const a=o*7%18;return nl({attendance:el(o),route:o%2?_5:C5,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*a,skin:.38+.033*a,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],grip:new Float32Array(4)})})}function a0(e,t){const a=Math.min(.82,e);return .5*e+(t-.5)*(e-a+a*a/(2*.82))}function L5(e,t){const{path:o,length:a,p:n}=e.route,i=e.duration*Ki,r=(a-.41)/(i-.82),s=i-t,l=t<i/2?a0(t,r):a-a0(s,r),f=Math.min(l,a-l),c=l<a/2?n:Bt,h=il-f;o.getPointAt(Tr(l/a),mt),o.getPointAt(Tr((l-.05)/a),sl),o.getPointAt(Tr((l+.05)/a),rl);const d=-Math.sign(n1(c,l>a/2))*.435*(1-fo(f/1.26));mt.x+=d*Math.cos(c.yaw),mt.z-=d*Math.sin(c.yaw);const u=.05*e.size*(1-fo(Math.min(t,s)/.76)),p=l>a/2?-1:1;mt.x-=p*u*Math.sin(c.yaw),mt.z-=p*u*Math.cos(c.yaw);const m=fo((f-1.6)/.49),v=i1(c)+.03+.039*fo((h-1.06)/.15);e.y=v+(H(mt.x,mt.z)-v)*m,e.walk=fo(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=f<3.3,e.ground=m,e.riding=!1,e.raise=0}function Hf(e,t,o,a){const n=o?a:Li-a,i=il+.38*n,r=n1(t,o),s=.069-3.863*Math.min(20,n)/20;e.riding=n<=Li,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=i1(t)+s;let l=i;const f=-Math.sign(r)*.435;let c=r+f,h=t.yaw+(o?Math.PI:0);if(!e.riding){const m=(n-Li)*Ki,v=t===Bt?11.55:14.15,g=a0(m,1.21),x=fo((g+Gf-v-1.92)/1.52);if(c=(r+f*(1-fo(g/1.55)))*(1-x),l=Gf+g,l>v+3.46)return!1;h+=Math.atan2(Math.sign(r)*x*1.35,1),e.walk=fo(m/.78),e.phase=(1+(o?g:-g)/(1.27*e.size)%1)%1}if(e.riding){const m=t===Bt?1:-1,v=o?.085:.146,g=-.978+.055+(5.508-i-(o?1:-1)*(v-.05*e.size))*.5;e.grip[0]=m*fo((n-.25)/1.47)*fo((19.92-n)/1.47),e.grip[1]=m*((t===Bt?.846:.876)-.435)/e.size,e.grip[2]=(g+.034-s)/e.size,e.grip[3]=v/e.size}const d=Math.sin(h),u=Math.cos(h),p=.05*e.size*(1-e.walk);return mt.set(t.x+c*Math.cos(t.yaw)-l*Math.sin(t.yaw)-d*p,0,t.z-c*Math.sin(t.yaw)-l*Math.cos(t.yaw)-u*p),sl.copy(mt),rl.set(mt.x+d,0,mt.z+u),e.raise=e.y-H(mt.x,mt.z),!0}function I5(e,t){e.grip[0]=0;let a=((t/Ki-e.offset)%ln+ln)%ln;a>ln/3&&(a-=ln);const n=a+e.duration+Li;if(a>=0){if(!Hf(e,Bt,!0,a))return!1}else if(n<=Li){if(!Hf(e,e.route.p,!1,n))return!1}else L5(e,(a+e.duration)*Ki);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(rl.x-sl.x,rl.z-sl.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=mt.x,e.az=mt.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function F5(e){if(!e.riding)return;const t=e.px<140?0:1,o=ys[t],a=a1[t],n=a.occupants.value;if(n>=5)return;a.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),f=a.riders.value;f[4*n]=i*s-r*l,f[4*n+1]=e.y-i1(o),f[4*n+2]=i*l+r*s,f[4*n+3]=e.size,a.coats.value.set(e.coat,n*3)}function D5(e){for(const t of a1)t.occupants.value=0;gu.value=e/Ki%1}const $s=.441,ti=.411,on=.53,ll=1.27,R5=Math.PI*2,bu=e=>Math.max(0,Math.min(1,e));function Jo(e){const t=bu(e);return t*t*(3-2*t)}function E5(e){const t=e.phase%1,o=e.walk,n=-.008-.046*(.5+.5*Math.cos(R5*2*(t-.022)))*o;e.lift=n;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,f;if(r<=on)s=(on*.5-r)*ll,f=-.175*(1-Jo(r/.115))+.43*Jo((r-.395)/.135),l=0;else{const g=(r-on)/(1-on);s=ll*(Jo(g)-g*(1-on)-on/2),f=.43+.29*Math.sin(Math.PI*g)-.605*Jo(g/.86),l=.075*Math.sin(Math.PI*g)**2}s*=o,f*=o;const c=f>0?.2:-.099,h=.078*Math.cos(f)+.018+c*Math.sin(f)+l*o,d=.948+n-h,u=s*s+d*d,p=Math.acos(Math.max(-1,Math.min(1,(u-$s*$s-ti*ti)/(2*$s*ti)))),m=-Math.atan2(s,d)-Math.atan2(ti*Math.sin(p),$s+ti*Math.cos(p)),v=i*3;e.angles[v]=m,e.angles[v+1]=p,e.angles[v+2]=f-p-m}}function U5(e,t){const o=(e.start+t*e.speed)%(e.length*2),a=o<e.length?1:-1,n=Math.min(o,e.length*2-o),i=Math.min(n,e.length-n),r=n+(n<e.length*.5?-1:1)*i*(1-bu(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(a<0?Math.PI:0)+a*(r>e.length*.5?1:-1)*(1-Jo(i/.83))*Math.PI*.5,e.walk=Jo(i/.68),e.vx=a*e.dx*e.speed,e.vz=a*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(ll*e.size)%1),e.avoidX=e.avoidZ=0}const Os=new Array(256*256).fill(null),vc=[],Xf=(e,t)=>e&255|(t&255)<<8;function q5(e,t,o,a){const n=e.vx-t.vx,i=e.vz-t.vz,r=-(o*n+a*i)/(n*n+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*n,f=a+s*i,c=l*l+f*f;if(c>.96*.96)return;const h=Math.sqrt(c),d=Math.sqrt(n*n+i*i),u=d>.08?1/d:0,p=l*i-f*n<-.015?-1:1,m=u?i*u*p:e.dz,v=u?-n*u*p:-e.dx,g=.52*(.96-h)*(1-Jo((r-.4)/.76))*(r<0?1-Jo(-r/.64):1);e.locked&&t.locked||(e.avoidX+=m*g,e.avoidZ+=v*g,t.avoidX-=m*g,t.avoidZ-=v*g)}function j5(e,t){const o=e.px-t.px,a=e.pz-t.pz,n=.337*(e.size+t.size),i=o*o+a*a;if(i>=n*n||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(n-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,f=(r>1e-4?a/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=f),t.locked||(t.px-=l,t.pz-=f)}const Gs=[],gc=[];function Mu(e){e.seated?y5(e):E5(e)}function V5(e,t=!0){vc.length=0,Gs.length=gc.length=0;for(const o of e){const a=Math.floor(o.ax/4),n=Math.floor(o.az/4),i=Xf(a,n);for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++)for(let l=Os[Xf(a+s,n+r)];l;l=l.next){const f=o.ax-l.ax,c=o.az-l.az;Math.abs(f)>3.8||Math.abs(c)>3.8||Math.abs(o.raise-l.raise)>.38||(q5(o,l,f,c),Math.abs(f)<2.5&&Math.abs(c)<2.5&&(Gs.push(o),gc.push(l)))}o.next=Os[i],o.next||vc.push(i),Os[i]=o}for(const o of vc)Os[o]=null;for(const o of e){const a=o.dt?1-Math.exp(-o.dt*6.4):1,n=o.avoidX*o.avoidX+o.avoidZ*o.avoidZ,i=n>.75*.75?.75/Math.sqrt(n):1;o.lastX=o.px,o.lastZ=o.pz,o.locked||(o.px=o.ax+(o.px-(o.lastAx??o.ax))*(1-a)+o.avoidX*a*i,o.pz=o.az+(o.pz-(o.lastAz??o.az))*(1-a)+o.avoidZ*a*i),o.lastAx=o.ax,o.lastAz=o.az}for(let o=0;o<4;o++)for(let a=0;a<Gs.length;a++)j5(Gs[a],gc[a]);for(const o of e){if(o.next=null,o.shelters&&b5(o),o.dt&&!o.locked){const a=o.px-o.lastX,n=o.pz-o.lastZ,i=Math.sqrt(a*a+n*n);o.route||(o.phase=(o.phase+Math.min(i,2*o.dt)/(ll*o.size))%1);const r=Math.atan2(a,n)-o.dir,s=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(r),Math.cos(r))));o.lean+=(s*o.walk-o.lean)*(1-Math.exp(-o.dt*7))}else o.lean=0;t&&Mu(o)}}const Cn=460,kn=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],zu={value:new bt},ku=`
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`,Su={crowdExtent:zu,daylight:U,...Xa,...na,...ce},W5=new B({uniforms:{...Su,...zn},vertexShader:`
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
   ${z5}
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
   ${O3}
   if(kind==9.)pigment=skin;
   if(device){
     if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${G3}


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
 ${o0}
 ${$3}
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 uniform bool daylight;
 ${ge}
 ${gs}
${iu}
 ${xe}
 ${ku}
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
 }`}),B5=new B({uniforms:Su,transparent:!0,depthWrite:!1,side:Be,vertexShader:`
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
 ${ge}
 ${ku}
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
 }`}),s1=64;let Jt,Ft,Ot,at,r1,l1,Yf=!1;function N5(e){if(Ft||!Jt)return;const t=new be;for(const o of["position","normal","joint"])t.setAttribute(o,Jt.geometry.attributes[o]);t.setIndex(new le(e,1)),Ft=n0(t,s1),l1.push(Ft),r1.add(Ft)}function $5(){Yf||typeof document>"u"||(Yf=!0,fetch(new URL("/hsl-3d/assets/walker-mid-CwY6FHjW.bin",import.meta.url)).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>{const t=new Uint16Array(e);t.length&&t.length%3===0&&t.every(o=>o<Jt.geometry.attributes.position.count)&&N5(t)}).catch(()=>{}))}function n0(e,t){const o=new Me(e,W5,t);o.setColorAt(0,new Fe),o.instanceMatrix.setUsage(Mt),o.frustumCulled=o.visible=!1,o.count=0;for(const a of["gait","grade","legs","shoes","grip"]){const n=a==="grade"?2:4;e.setAttribute(a,new yt(new Float32Array(t*n),n).setUsage(Mt))}return o}function i0(e,t){Jt=n0(e,s1),Ot=n0(t,Cn),at=new Me(new $t(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),B5,Cn);for(const[o,a]of[["legs",4],["pavement",3]])at.geometry.setAttribute(o,new yt(new Float32Array(Cn*a),a).setUsage(Mt));at.instanceMatrix.setUsage(Mt),at.visible=at.frustumCulled=!1,at.count=0,l1=[Ot,Jt,at],r1.add(Ot,Jt,at)}const xc=new F,Hs=new re,O5=new Fe,cl=new Map;function G5(e,t=!1){return r1=e,t||i0(Zr(!0),Zr()),(o,a)=>(Ot||i0(o,a),[at,Ot])}function Au(e,t,o){if(!t){cl.delete(e);return}cl.set(e,o??Pu(e,t))}function Pu(e,t){let o=997+(e.x+26)*263+(e.y+23)*151;const a=()=>(o=o*16807%2147483647)/2147483647,n=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+xf.length*6);l.set(t),l.set(xf.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[f,c,h,d,u,p]=t.subarray(l,l+6),m=Math.hypot(h-f,d-c),v=Math.atan2(h-f,d-c),g=Math.floor(m*u/24+a());for(let x=0;x<g;x++)n.push(nl({attendance:el(i+n.length),market:l>=r,x:f+e.x*1216,z:c+e.y*1216,dx:(h-f)/m,dz:(d-c)/m,yaw:v,length:m,raise:p,start:a()*2*m,speed:.88+a()*.72,offset:(a()-.5)*(l>=r?.65:u>2?2.54:.85),size:.856+a()*.198,skin:Math.sqrt(a()),hair:a(),coat:kn[Math.floor(a()*kn.length)]}))}if(s){for(const l of n)l.market||(l.crosses=p4(l));for(const l of Yi)a()<.18||n.push(nl({attendance:el(i+n.length),market:!0,seller:!0,locked:!0,dx:0,dz:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:a(),size:.88+a()*.17,skin:Math.sqrt(a()),hair:a(),coat:kn[Math.floor(a()*kn.length)]}))}return n}function H5(e,t){return e.distance<t.distance?-1:e.distance>t.distance?1:0}const ot=[],Lr=[];let Ii=0,Fi=0,Di=0;function X5(){Ot&&(Jt.count=Ii,Ot.count=Di,Ft&&(Ft.count=Fi,Ft.visible=Fi>0),at.count=Ii+Fi+Di,Ot.visible=Di>0,Jt.visible=Ii>0,at.visible=at.count>0)}const _n=new Ne(new F,4);function Y5(e,t,o,a,n,i,r){for(const s of e){if(s.attendance>=r||Math.abs(s.x-t)>a+s.length||Math.abs(s.z-o)>a+s.length||(U.value?s.crosses:s.market))continue;s.seller?(s.dir=s.yaw+.38*Math.sin(n*.93+s.phase*42),s.avoidX=s.avoidZ=0):(U5(s,n),s.market||w5(s));const l=s.ax-t,f=s.az-o;if(l*l+f*f>a*a){s.time=void 0;continue}s.distance=(s.ax-i.x)**2+(s.az-i.z)**2,ot.push(s)}}function Z5(e,t,o,a,n,i,r,s){if(Ii=Fi=Di=0,Lr.length=0,ot.length=0,!Ot){if(o>=540||!cl.size)return ot;i0(Zr(!0),Zr())}if(o<540&&(i??(i=Xd()),D5(a)),o<540){const l=Math.min(455,Math.max(245,o*1.65+60));zu.value.set(e,t,l,1-Xe.smoothstep(o,420,540));for(const[f,c]of cl)if(!(Math.hypot((f.x+.5)*1216-e,(f.y+.5)*1216-t)>l+870)){if(f.concourse&&Math.abs(e-140)<l+65&&Math.abs(t-399)<l+14){f.riders??(f.riders=T5(kn));for(const h of f.riders)h.attendance>=i||I5(h,a)&&((h.ax-e)**2+(h.az-t)**2>l*l||(h.distance=(h.ax-n.x)**2+(h.az-n.z)**2,ot.push(h)))}Y5(c,e,t,l,a,n,i)}if(x5(ot,kn,n,e,t,l,i),o<175&&ot.some(f=>f.distance<72**2)&&(vu(),$5()),ot.sort(H5),ot.length>Cn){for(let f=Cn;f<ot.length;f++)ot[f].time=void 0;ot.length=Cn}V5(ot,!1)}return K5(a,n,r,s),ot}const Xs=new Float64Array(3);function Zf(e,t,o,a){for(let n=0;n<4;n++){const{normal:i,constant:r}=e[n],s=a+(i.y>0?121:0);if(i.x*t+i.y*s+i.z*o+r<-4.001)return!0}return!1}function K5(e,t,o,a){let n=0,i=0,r=0,s=0;for(let l=0;l<ot.length+Lr.length;l++){const f=l<ot.length,c=f?ot[l]:Lr[l-ot.length];c.market&&!c.seller&&eu(c.px,c.pz)&&(c.px=c.ax,c.pz=c.az);const h=c.px,d=c.pz;f&&c.riding&&F5(c);const u=c.ground??1;if(f&&u===1&&(o!=null&&o.planes)&&Zf(o.planes,h,d,c.raise)&&(!a||a.planes&&Zf(a.planes,h,d,c.raise)))continue;u&&v5(h,d,Xs);const p=u===1?Xs[0]+c.raise:c.y;if(f&&o&&(_n.center.set(h,p+1,d),!o.intersectsSphere(_n))){a!=null&&a.intersectsSphere(_n)&&Lr.push(c);continue}Mu(c),xc.set(h,p+.002,d);const m=c.dir+c.lean,v=Math.cos(m)*c.size,g=Math.sin(m)*c.size,x=Hs.elements;x[0]=x[10]=v,x[2]=-g,x[8]=g,x[5]=c.size,Hs.setPosition(xc),at.setMatrixAt(n,Hs);const y=t.distanceTo(xc),w=i+r<s1&&Rt(y,52,c.detailed,7);c.detailed=w,c.fine=w&&Rt(y,25,c.fine,5);const b=w&&Ft&&!c.fine,M=b?Ft:w?Jt:Ot,S=b?r++:w?i++:s++;M.setMatrixAt(S,Hs),M.setColorAt(S,O5.setRGB(c.coat[0],c.coat[1],c.coat[2])),M.geometry.attributes.gait.setXYZW(S,c.phase*Math.PI*2,c.walk,c.skin,c.hair);const A=c.grip;M.geometry.attributes.grip.setXYZW(S,(A==null?void 0:A[0])??0,(A==null?void 0:A[1])??0,(A==null?void 0:A[2])??0,(A==null?void 0:A[3])??0);const z=c.angles;at.geometry.attributes.legs.setXYZW(n,z[0],z[1],z[3],z[4]);const k=u?Xs[1]:0,P=u?Xs[2]:0;at.geometry.attributes.pavement.setXYZ(n,k*u,P*u,c.lift),M.geometry.attributes.grade.setXY(S,k*u,P*u),M.geometry.attributes.legs.setXYZW(S,z[0],z[1],z[3],z[4]),M.geometry.attributes.shoes.setXYZW(S,z[2],z[5],c.lift,e*.76),f&&(Ii=i,Fi=r,Di=s),n++}Ot.count=s,Jt.count=i,Ft&&(Ft.count=r),at.count=n;for(const l of l1)if(l.visible=l.count>0,!!l.visible)for(const f of[l.instanceMatrix,l.instanceColor,l.geometry.attributes.gait,l.geometry.attributes.grade,l.geometry.attributes.legs,l.geometry.attributes.shoes,l.geometry.attributes.grip,l.geometry.attributes.pavement])f&&(f.clearUpdateRanges(),f.addUpdateRange(0,l.count*f.itemSize),f.needsUpdate=!0);a&&(Ys(Jt,a),Ft&&Ys(Ft,a),Ys(Ot,a),Ys(at,a))}function Ys(e,t){const o=e.instanceMatrix.array;for(;e.count&&(_n.center.fromArray(o,(e.count-1)*16+12),_n.center.y+=1,!t.intersectsSphere(_n));)e.count--;e.visible=e.count>0}function Q5(e,[,,,t,o,a,n]){return e.fillStyle="#faf9ed",e.fillRect(0,0,128,64),e.fillStyle=t&1?"#007d59":"#007ac4",e.fillRect(0,0,128,21),e.fillStyle="white",e.font="bold 14px Arial",e.fillText("HSL",6,16),e.fillText(o,73,16,50),e.fillStyle="#132b39",e.font="bold 13px Arial",e.fillText(a,5,36,117),e.font="bold 18px Arial",e.fillText(n,5,56,117),e.fillStyle="#000",e.fillRect(0,64,128,64),e.fillStyle="#fff",e.font="bold 17px monospace",e.fillText(a,6,89,116),e.font="bold 22px monospace",e.fillText(n,6,115,116),e.getImageData(0,0,128,128).data}function J5(e,t,o,a){e.fill(o[0],t,t+2688),e.fill(o[1],t+2688,t+8192),e.fill(o[2],t+8192,t+16384);for(let n=3;n<o.length;n++){const i=o[n];e[t+(i&16383)]=a[i>>>14]}}const Cu=5120,Zs=1600,Ks=e=>Math.floor((e-200)/Cu+.5),Qs=e=>Math.floor((e-450)/Cu+.5),Kf=(e,t)=>"/stops/"+e+"_"+t+".pack";function ev(e){let t=0,o=0,a=0;return e.map(n=>{a+=n[0],t+=n[1],o+=n[2];const i=[t/100,o/100,n[3]/1e4,...n.slice(4,8)];return n.length===10&&i.push((t+n[8])/100,(o+n[9])/100),i.rank=a,i})}function tv(e,t){const o=new Map;let a,n,i,r,s=1/0;function l(f){o.has(f)||(o.set(f,[]),e(f).then(c=>{if(!c.length)return;const h=ev(c);o.set(f,h),t(h.length)}).catch(c=>{console.warn("Stop detail unavailable",f,c),o.delete(f),s=Math.min(s,performance.now()+15e3)}))}return{prepare(f,c){const h=Ks(f-Zs),d=Ks(f+Zs),u=Qs(c-Zs),p=Qs(c+Zs);if(!(h===a&&d===n&&u===i&&p===r&&(s===1/0||performance.now()<s))){a=h,n=d,i=u,r=p,s=1/0;for(let m=h;m<=d;m++)for(let v=u;v<=p;v++)l(Kf(m,v))}},nearby(f,c,h=540){const d=[];for(let u=Ks(f-h);u<=Ks(f+h);u++)for(let p=Qs(c-h);p<=Qs(c+h);p++){const m=o.get(Kf(u,p));m&&d.push(...m)}return d}}}const cn={guideSheet:{value:null},guideSlots:{value:new bt(-1,-1,-1,-1)}};let an,Qf=!1,yc,oi="",Js=null,Jf=1/0,e2=1/0;function ov(e,t,[,,,o,a,n,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function f(m,v,g,x,y){e.fillStyle=y,e.fillRect(m,v,g,x)}function c(m,v,g,x,y,w,b=!1){e.font=(b?"bold ":"")+x+"px Arial",e.fillStyle=y,e.fillText(m,v,g,w)}f(0,0,512,512,"#f7f8f4"),f(0,0,344,60,s),c("HSL",13,41,33,"white",124,!0),c(a,220,40,28,"white",109,!0),c(n,16,104,33,l,307,!0),f(15,119,311,2,s),c("Linjat / Linjer",16,145,17,l,300,!0);const h=r!=null&&r.length?r:i.split(" ").map(m=>[m,""]);let d=171;for(const[m,v]of h)c(m,16,d,21,s,62,!0),c(v,86,d,17,l,238,!0),d+=25;const[u,,...p]=h[0];if(p.length&&d<379){f(15,d,311,2,"#b7c8ce"),c(u+"   Seuraavat pysäkit / Följande hållplatser",16,d+25,15,l,309,!0),d+=51;const m=Math.min(p.length,Math.floor((478-d)/26)+1);f(24,d-6,4,(m-1)*26,s);for(const v of p.slice(0,m))e.beginPath(),e.arc(26,d-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),c(v,43,d,17,l,273),d+=26}f(0,483,344,29,"#dde8ef"),c("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),f(0,0,508,82,"#fafbf9"),f(0,0,123,82,s),c(a,9,38,33,"white",105,!0),c("HSL   HRT",11,66,19,"white",99,!0),c(n,138,39,35,l,353,!0),c(i,140,71,26,s,352,!0),e.restore()}function t2(e,t,o,a,n=e){if(a>83||!e.length){oi&&(oi=Js=null,cn.guideSlots.value.set(-1,-1,-1,-1));return}if(Qf||(Qf=!0,we("/stop-boards.json").then(s=>s.json()).then(s=>{an=s,Js=null}).catch(()=>console.warn("Using local stop labels"))),Js===e&&Math.hypot(Jf-t,e2-o)<10)return;Js=e,Jf=t,e2=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!an+":"+i.map(s=>n.indexOf(e[s])+":"+e[s][4]).join();oi!==r&&(oi=r,cn.guideSlots.value.set(-1,-1,-1,-1),i.length&&Ye().then(()=>{var s;if(r===oi){if(!yc){const l=document.createElement("canvas");l.width=l.height=1024,yc=l.getContext("2d",{alpha:!1});const f=new oo(l);f.anisotropy=4,cn.guideSheet.value=f}for(const[l,f]of i.entries()){const c=e[f],h=(s=an==null?void 0:an.boards[c[4]])==null?void 0:s.map(d=>d.map(u=>an.words[u]));ov(yc,l,c,h),cn.guideSlots.value.setComponent(l,n.indexOf(c))}cn.guideSheet.value.needsUpdate=!0}}))}const s0=new Ht(new Uint8Array([128,128,128,255]),1,1);s0.needsUpdate=!0;const c1={slabMap:{value:s0},asphaltMap:{value:s0}};let o2=!1;function av(e){if(o2||e>540)return;o2=!0;const t=Se();for(const[o,a]of Object.entries(c1)){const n="/paving/"+o.replace("Map",t?"-512":"")+".webp";ca(n,!0,i=>{i.wrapS=i.wrapT=mo,a.value=i},t?2:8)}}const f1=`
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
`,nv=`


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
`,r0=new Uint8Array(256*256);let wc=574;for(let e=0;e<r0.length;e++)wc=wc*16807%2147483647,r0[e]=wc>>>23;const Wa=new Ht(r0,256,256,On);Wa.wrapS=Wa.wrapT=mo;Wa.minFilter=Oa;Wa.magFilter=it;Wa.generateMipmaps=!0;Wa.needsUpdate=!0;const En=new B({uniforms:{daylight:U,landmarkFinishes:{value:null},...ce,aerial:H0(),grain:{value:Wa},hands:{value:new bt}},vertexShader:`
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
    }`}),iv=En.uniforms.hands,_u=En.uniforms.grain;let bc=-1;function d1(){const e=Date.now();if(bc===Math.floor(e/6e4))return;bc=Math.floor(e/6e4);const{h:t}=$0(e),o=bc%60,a=(t+o/60)*Math.PI/6,n=o*Math.PI/30;En.uniforms.hands.value.set(Math.sin(a),Math.cos(a),Math.sin(n),Math.cos(n))}const Tu=[],u1=[];let Lu=[];function sv(e,t){u1.forEach((o,a)=>{e[a]>25&&!o.visible&&t(new fe(o.geometry,o.material))})}function Iu(e=[],t=H0()){Lu=e,En.uniforms.aerial=t,Tu.forEach((o,a)=>o.visible=!(e[a]>25)),u1.forEach((o,a)=>o.visible=e[a]>25)}async function rv(e,t){const o=new Float64Array((We+1)**2);let a=0;for(let s=0;s<=We;s++)for(let l=0;l<=We;l++)o[a++]=H(l*Ia,s*Ia);const n=await(t==null?void 0:t(o))??(await vo(async()=>{const{landmarkMeshes:s}=await import("./landmark-meshes-CR1NbRvK.js");return{landmarkMeshes:s}},__vite__mapDeps([8,1,3]))).landmarkMeshes(o);await Ye(32);const i=n[0].palette,r=new Ht(i,i.length/4,1,W0,q3);r.needsUpdate=!0,En.uniforms.landmarkFinishes.value=r;for(const s of n){const l=new be;for(const[h,{array:d,itemSize:u}]of Object.entries(s.attributes))l.setAttribute(h,new le(d,u));l.setIndex(new le(s.index,1)),l.boundingSphere=new Ne(new F(...s.center),s.radius);const f=new fe(l,En);f.rotation.y=s.yaw,f.position.set(s.x,s.y,s.z),f.layers.enable(1),s.clock&&(f.onBeforeRender=d1);const c=s.detail?u1:Tu;f.visible=s.detail===Lu[c.length]>25,c.push(f),e.add(f)}performance.mark("hsl-landmarks")}function lv(e){let t=0,o=1,a=0;for(const[s,l]of e)for(const[f,c]of e){const h=Math.hypot(f-s,c-l);h>t&&(t=h,o=(f-s)/h,a=(c-l)/h)}const n=e.map(([s,l])=>[s*o+l*a,l*o-s*a]),i=[...new Set(n.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],f=i[s],c=(l+f)/2;if(f-l<1e-7)continue;const h=[];n.forEach(([u,p],m)=>{const[v,g]=n[(m+1)%n.length];u<c!=v<c&&h.push(x=>p+(g-p)*(x-u)/(v-u))}),h.sort((u,p)=>u(c)-p(c));const d=Math.ceil((f-l)/2.5);for(let u=0;u<h.length;u+=2){let p=function(v){const g=h[u](v),x=h[u+1](v);return[g,x].map(y=>[v*o-y*a,v*a+y*o,v-i[0],y-g,x-y])},m=p(l);for(let v=1;v<=d;v++){const g=p(l+(f-l)*v/d);r.push([...m,...g]),m=g}}}return r}function cv(e,t,o){let a=!1;for(let n=0;n<e.length;n++){const[i,r]=e[n],[s,l]=e[(n+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(a=!a)}return a}function fv(e,t,o){const a=lv(e);let n=0,i;for(const m of a)n+=i===m[0]?1:2,i=m[2];const r=new Float32Array(n*18),s=new Float32Array(n*24),l=n*6>65535?Uint32Array:Uint16Array,f=new l(a.length*18);let c=0,h=0;function d([m,v,g,x,y]){const w=t(m,v)+o;for(let b=0;b<3;b++){const M=c++;r[3*M]=m,r[3*M+1]=w-(b===1?.46:0),r[3*M+2]=v,s[4*M]=g,s[4*M+1]=x,s[4*M+2]=y,s[4*M+3]=b}}function u(m,v,g,x,y,w){f[h++]=m,f[h++]=v,f[h++]=g,f[h++]=x,f[h++]=y,f[h++]=w}function p(m,v){u(m+2,v+2,v+1,m+2,v+1,m+1)}i=void 0;for(const[m,v,g,x]of a){m!==i&&(d(m),d(v));const y=c-6;d(g),d(x),u(y,y+3,y+6,y+6,y+3,y+9),p(y,y+6),p(y+3,y+9),i=g}return{position:r,profile:s,index:f}}const h1=[],Fu=.18;function fl(e,t){return h1.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&cv(o,e,t))?Fu-.074:0}const dv=new B({uniforms:{daylight:U,...ce,...na,...c1,grain:_u},side:Be,vertexShader:`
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
    ${f1}
    ${o1}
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
    }`});async function uv(e,t){const o=[];let a=0;for(const n of t){performance.now()>=a&&(await new Promise(c=>setTimeout(c,0)),a=performance.now()+3);const{position:i,profile:r,index:s}=fv(n,H,Fu),l=new be;l.setAttribute("position",new le(i,3)),l.setAttribute("profile",new le(r,4)),l.setIndex(new le(s,1));const f=new fe(l,dv);f.visible=!1,o.push({mesh:f,p:n})}for(const n of o)h1.push(n),e.add(n.mesh)}function hv(e,t,o){for(const{mesh:a,p:n}of h1)a.visible=Rt(o,650,a.visible,65)&&(n[0][0]-e)**2+(n[0][1]-t)**2<(a.visible?930:850)**2}const Kt=64,dl={value:null},Du={value:!1};let a2=!1,Ir;function pv(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Vo=[];const Wo=new Array(Kt);let Ao,p1=0,Qi=[],Ri=1/0,n2=1/0,pt,Ba,Ru,Eu,Uu,qu,l0,ju,Vu;const i2=new Map,s2=new re;function ai(e,t,o=!1){const a=new yt(new Float32Array(t*2),2);e.setAttribute("kind",a);const n=new B({uniforms:{daylight:U,...Ha,...cn,...ce,labels:{value:Ba},board:dl,printed:Du},transparent:o,depthWrite:!o,side:Be,forceSinglePass:!0,vertexShader:`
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
    ${xe}
    ${ge}
    ${ms}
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
    }`}),i=new Me(e,n,t);return i.setColorAt(0,new Fe),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,pt.add(i),i}function mv(e){const t=new j3(new Uint8Array(Kt*128*128*4),128,128,Kt);return t.generateMipmaps=!0,t.minFilter=Oa,t.magFilter=it,t.anisotropy=4,e==null||e.addEventListener("webglcontextrestored",()=>{for(let o=0;o<Kt;o++)t.addLayerUpdate(o);t.needsUpdate=!0}),t}function vv(e){var o;pt=new Gt,e.add(pt);const t=document.createElement("canvas");if(t.width=t.height=128,Eu=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),Ba=mv((o=document.getElementById)==null?void 0:o.call(document,"city")),Ru=new Uint32Array(Ba.image.data.buffer),Uu=ai(new eo,Kt*90),qu=ai(new Ln(.5,.5,1,10),Kt*8),l0=ai(new $t,Kt*3,!0),ju=ai(new $t,Kt*6),Vu=ai(new $t().rotateX(-Math.PI/2),Kt*2,!0),Promise.all([we("/islands.json").then(a=>a.json()),Q0()]).then(async([a])=>{await uv(e,a),Ri=1/0}).catch(a=>console.warn("Platform detail unavailable",a)),Ut){Ao=tv(async a=>{if(!Ut[a])return[];const n=await we(a);if(!n.ok)throw Error(n.status);return n.json()},a=>{p1+=a,Ri=1/0});return}we("/stops.json").then(a=>a.json()).then(a=>{Qi=a,Ri=1/0}).catch(a=>console.warn("Stop detail unavailable",a))}const bo=new Map;let ni=!1,r2=!1,l2=!1,c2=1/0,f2=1/0,d2=-1;function gv(e,t,o,a){const n=Ao?p1:Qi.length;if(!n||ni||r2||o>1600||!globalThis.OffscreenCanvas||!globalThis.Worker||!globalThis.requestIdleCallback||d2===n&&(e-c2)**2+(t-f2)**2<700**2)return;const i=Se();l2||(l2=a||o<540),!(i&&!l2||St())&&(ni=!0,requestIdleCallback(()=>{if(ni=!1,document.hidden||St())return;c2=e,f2=t,d2=n;const r=!i&&e*e+t*t<900**2,s=r?2700:1400,l=r?0:e,f=r?0:t,c=x=>(x[0]-l)**2+(x[1]-f)**2,h=Ao?Ao.nearby(l,f,s):Qi,d=i?128:448,u=h.filter(x=>c(x)<=s**2).sort((x,y)=>c(x)-c(y)).slice(0,d),p=u.filter(x=>!bo.has(x[4]));if(!p.length)return;let m;function v(){m==null||m.terminate(),ni=!1}function g(){r2=!0,v()}try{ni=!0,m=new Worker(new URL("/hsl-3d/assets/stop-label.worker-BLcjsQPW.js",import.meta.url),{type:"module"}),m.onmessage=({data:x})=>{for(const y of u){const w=y[4],b=bo.get(w);b&&(bo.delete(w),bo.set(w,b))}for(const[y,w]of x.layers)bo.size>=d&&bo.delete(bo.keys().next().value),bo.set(y,{layer:w,palette:x.palette});v()},m.onerror=m.onmessageerror=g,m.postMessage(p)}catch{g()}}))}function xv(e,t){const o=bo.get(t[4]),a=e*128*128;o?J5(Ru,a,o.layer,o.palette):Ba.image.data.set(Q5(Eu,t),a*4),Ba.addLayerUpdate(e)}function yv(e,t){const[o,a,n,i,,,,r,s]=e,l=Math.cos(n),f=Math.sin(n);let c=o,h=a,d=H(o,a)+fl(o,a);const u=2118217,p=6719361,m=15132119,v=1582890;function g(b,M,S,A,z,k,P,_,C=0,T=0){const D=b.count++,O=T?Math.cos(T-n):l,K=T?Math.sin(T-n):-f;s2.set(O*z,0,K*P,c+M*l-A*f,0,k,0,d+S,-K*z,0,O*P,h+M*f+A*l,0,0,0,1),b.setMatrixAt(D,s2);let G=i2.get(_);G||(G=new Fe(_).convertLinearToSRGB(),i2.set(_,G)),b.setColorAt(D,G),b.geometry.attributes.kind.setXY(D,C,C===4&&T!==0?-1:t)}const x=(...b)=>g(Uu,...b),y=(b,M,S,A,z,k)=>g(qu,b,M,S,A*2,z,A*2,k),w=(b,M,S,A,z,k,P=Math.PI)=>g(ju,b,M,S,A,z,1,m,k,P);y(0,1.52,0,.052,3.54,9674657),y(0,.29,0,.076,.75,5857378),y(0,3.31,0,.071,.084,u),x(0,2.95,0,.092,.535,.72,u),x(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(x(0,1.56,0,.28,.515,.14,u),x(0,1.56,-.075,.248,.476,.017,m),i&16&&(y(.25,.68,.18,.174,.61,u),y(.25,1,.18,.187,.055,p),y(.25,1.027,.18,.141,.009,v),y(.25,.498,.18,.176,.039,p)),!!(i&2)){c=r,h=s,d=H(r,s)+fl(r,s),x(0,-.106,0,4.14,.36,1.36,9012606,9),x(0,2.528,0,4.18,.111,1.42,u),x(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])x(0,2.567,b,4.21,.021,.058,p);x(0,2.619,0,3.96,.053,1.21,p),x(0,2.515,-.722,4.19,.046,.026,p);for(const b of[-1.935,-.645,.645,1.935])x(b,1.276,.586,.068,2.404,.076,u),x(b,.183,.586,.093,.142,.093,p),x(b,2.421,0,.069,.083,1.35,u);for(const b of[-1,1]){const M=b*1.94;x(M,1.3,-.596,.061,2.41,.063,u);for(const S of[-.529,.519])for(const A of[.309,.937,2.239])x(M,A,S,.041,.092,.081,9674657),x(M,A,S,.052,.026,.026,4477522);g(l0,M,1.324,0,1.121,2.14,1,m,4,Math.PI/2)}g(l0,0,1.324,.586,3.81,2.14,1,m,4),x(0,.248,.585,3.9,.05,.058,u);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])x(b,.937,.586,.084,.093,.043,11119528);if(x(0,2.441,-.28,3.34,.033,.104,16772035,1),x(0,2.37,-.742,1.76,.309,.065,u),w(0,2.368,-.779,1.69,.27,8),pv(r,s)&&(!a2&&typeof Image<"u"&&(a2=!0,ca("/stop-map.webp",!0,b=>{pt.visible||Ir==null||Ir.initTexture(b),dl.value=b,Du.value=!0})),w(-1.28,1.422,.573,.718,1.077,6,0)),x(-1.28,1.422,.51,.787,1.14,.116,u),x(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(x(1.11,2.129,-.581,1.44,.392,.11,v),w(1.11,2.129,-.644,1.339,.348,3),x(1.11,2.365,-.581,.094,.291,.094,u)),i&4){for(const b of[-.372,1.27])x(b,.306,.23,.087,.45,.315,u),x(b,.679,.45,.069,.573,.052,u);for(let b=0;b<4;b++)x(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)x(.46,.744+b*.085,.42,2.36,.068,.054,2516309);x(.46,.64,.233,.038,.22,.33,u)}g(Vu,0,.079,0,4.13,1,1.33,v,5)}}function wv(e,t,o,a,n,i){return!(p1||Qi.length)||!pt||pt.visible?!1:(Ir=e,Wu(a,n,i,!0),dl.value&&e.initTexture(dl.value),e.initTexture(Ba),nu(e,t,o,pt),!0)}function Wu(e,t,o,a=!1){if(!pt)return;Ao==null||Ao.prepare(e,t),gv(e,t,o,a),hv(e,t,o);const n=Rt(o,540,pt.visible,55);if(pt.visible!==n&&ra(),pt.visible=n,!pt.visible&&!a)return;const i=Math.hypot(Ri-e,n2-t);if(!a&&El()&&i<245)return;if(i<68){t2(Vo,e,t,o,Wo);return}Ri=e,n2=t,Vo=(Ao?Ao.nearby(e,t):Qi).filter(([c,h])=>(c-e)**2+(h-t)**2<540**2).sort((c,h)=>(c[0]-e)**2+(c[1]-t)**2-(h[0]-e)**2-(h[1]-t)**2||(c.rank??0)-(h.rank??0)).slice(0,Kt);const r=new Set(Vo),s=Vo.filter(c=>!Wo.includes(c));let l=!1;for(let c=0;c<Kt;c++)r.has(Wo[c])||(Wo[c]=s.pop(),Wo[c]&&(xv(c,Wo[c]),l=!0));t2(Vo,e,t,o,Wo);const f=[];for(const[,,c,h,,,,d,u]of Vo){if(!(h&2))continue;const p=Math.cos(c),m=Math.sin(c),v=H(d,u)+fl(d,u);for(const g of[-1,1]){f.push(aa(d-.586*m,u+.586*p,-m*g,p*g,3.81,v+.254,v+2.394,.83));for(const x of[-1,1])f.push(aa(d+1.94*p*x,u+1.94*m*x,p*g,m*g,1.121,v+.254,v+2.394,.76))}}Wi(pt,f),g5(Vo,(c,h)=>H(c,h)+fl(c,h));for(const c of pt.children)c.count=0;for(const c of Vo)yv(c,Wo.indexOf(c));ra(),l&&(Ba.needsUpdate=!0);for(const c of pt.children)c.visible=c.count>0,c.count&&(lt(c.instanceMatrix,c.count),lt(c.instanceColor,c.count),lt(c.geometry.attributes.kind,c.count))}const Fr=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],bv=Fr.length*5;function Mv(e){const t=e%bv/5,o=Math.floor(t),a=t-o,n=f=>Fr[(o+f+Fr.length)%Fr.length],i=n(-1),r=n(0),s=n(1),l=n(2);return r.map((f,c)=>f+.5*a*(s[c]-i[c]+a*(2*i[c]-5*f+4*s[c]-l[c]+a*(3*(f-s[c])+l[c]-i[c]))))}function u2(e,t,o,a,n,i,r){const s=2*Math.tan(r*Math.PI/360)/a,l=(e-o/2)*s,f=(t-a/2)*s,c=Math.max(.15,Math.sin(i)+f*Math.cos(i)),h=l*Math.sin(i)/c,d=f/c;return[h*Math.cos(n)+d*Math.sin(n),d*Math.cos(n)-h*Math.sin(n)]}function Bu(e){let t=-1/0,o;return(a,n=!1)=>{const i=a.timeStamp-t;if(t=a.timeStamp,a.ctrlKey)o="pinch";else if(a.altKey)o="orbit";else if(i>140||!o||o==="pinch"){const r=a.deltaMode!==0||!a.deltaX&&Math.abs(a.deltaY)>=100&&(a.deltaY%100===0||a.deltaY%120===0);o=e&&!r?"pan":"wheel"}return n&&(o==="pan"||o==="wheel"&&a.deltaMode===0&&a.deltaX)&&(o="look"),o}}function zv(e,t,o,a){const n=t.clientX-e.clientX,i=t.clientY-e.clientY,r=a.clientX-o.clientX,s=a.clientY-o.clientY,l=Math.hypot(n,i),f=Math.hypot(r,s);return Math.min(l,f)<2?null:{rotation:Math.atan2(n*s-i*r,n*r+i*s),scale:l/f,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+a.clientX)/2,endY:(o.clientY+a.clientY)/2}}function m1(e,t,o){let a=-1/0;for(let n=-2;n<=2;n+=2)for(let i=-2;i<=2;i+=2){const r=o(e+n,t+i,!1);r&&(a=Math.max(a,r+5))}return a}function Nu(e,t,o,a,n){let i=e.x,r=e.z;const s=t-i,l=o-r,f=Math.ceil(Math.max(Math.abs(s),Math.abs(l))/.75);if(!f||f>256)return null;const c=e.y+.001,h=(m,v)=>m1(m,v,a)<=c&&(!n||n(m,v)<=c);if(!h(i,r))return null;const d=s/f,u=l/f;let p=!1;for(let m=0;m<f;m++){if(h(i+d,r+u)){i+=d,r+=u;continue}if(p=!0,d&&h(i+d,r))i+=d;else if(u&&h(i,r+u))r+=u;else break}return p?{x:i,z:r}:null}function kv(e,t,o,a,n,i,r,s,l,f=()=>0){if(n>600)return{angle:a,range:n,lift:0};const c=Math.sin(o),h=Math.cos(o);let d=a;if(i)for(let w=4;w<n*Math.cos(a);w+=1.5){const b=e+c*w,M=t+h*w,S=f(b,M);S>0&&(d=Math.max(d,Math.min(Math.atan2(S+.12,w),Math.acos(w/n))));const A=r(b,M);A&&(d=Math.max(d,Math.min(Math.atan2(A+3,w),Math.acos(w/n))))}const u=Math.exp(-l*4);i&&(d=Math.max(d,(s.orbit??s.angle)*u+a*(1-u)));const p=n*Math.cos(d),m=e+c*p,v=t+h*p,g=Math.max(0,m1(m,v,r),f(m,v)+1.4),x=n*Math.sin(d),y=Math.max(0,g-x,s.lift*u);return{orbit:d,angle:Math.atan2(x+y,p),range:Math.hypot(x+y,p),lift:y}}function Sv(e,t,o,a,n){const i=n?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const f=e+l,c=Math.sin(f),h=Math.cos(f);let u=(1-Math.cos(f-t))*4+Math.abs(l-.095)*.39;if(n){for(let p=4;p<=o+1.5;p+=1.5)if(n(c*p,h*p)){u+=90+(o-p);break}}for(let p=0;p<a.length;p+=3){const m=a[p],v=a[p+1],g=a[p+2],x=m*c+v*h;if(x<1||x>o+g)continue;const y=Math.abs(h*m-c*v),w=g<.15?Math.min(4,1.3+.44*(o-x)):1.07*g+.79,b=Math.max(0,w-y);u+=b**2*Math.min(1,x/12)}u<r&&(r=u,s=f)}return s}function Wl(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function v1(e,t,o,a){if(!e)return 0;const n=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(a-90)/120));return Math.min(.82*a,e.height)*(1-n*n*(3-2*n))}function Av(e,t,o,a,n){const i=t-e.x,r=a-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const f=1.6/l;let c=!1;for(let h=3/l;h<1-3/l;h+=f){const d=n(e.x+i*h,e.z+r*h)>e.y+s*h+1;if(d&&c)return!0;c=d}return!1}function Pv(e,t,o,a,n,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=a/2,f=s*l*l/t;if(r<.2||t<=l+n)return-f;const c=p=>Math.atan2((l+i)*r+p*s,t-(l+i)*s+p*r),h=Math.max(c(-n/2),c(n/2)),d=Math.atan(.84*o*Math.tan(Math.PI/8)),u=Math.tan(Math.max(0,h-d));return-Math.max(f,Math.min(l,t*u/Math.max(.01,r+s*u)))}function Cv(e){let t=0,o=0,a,n;function i(){t&&e(Math.exp(t),a,n),t=o=0}return{flush:i,push(r,s,l,f){Number.isFinite(r)&&(a=s,n=l,t=Math.max(Math.log(5.5/f),Math.min(Math.log(32e3/f),t+r)))},step(r){if(!t){o=0;return}const s=Math.max(1,r),l=Math.sign(t)*Math.max(0,Math.min(Math.abs(t),Math.sign(t)*o)),f=(t-l)*Math.exp(-s/17)+l*Math.exp(-s/7.5);if(Math.abs(f)<15e-5)return i();e(Math.exp(t-f),a,n),t=o=f}}}const $u=["KeyW","KeyA","KeyS","KeyD"];function Mc(e){const t=$u.map(o=>e==null?void 0:e.get(o));return t.every(o=>(o==null?void 0:o.length)===1&&o.trim())?t.join("").toUpperCase():"WASD (ZQSD on AZERTY)"}const _v=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];function Tv(){const e=new Set;return{press(t,o=!1){return t.code==="ShiftLeft"||t.code==="ShiftRight"?(t.repeat||e.add(t.code),!1):!_v.includes(t.code)&&(o||!$u.includes(t.code))?!1:(t.repeat||e.add(t.code),!0)},release(t){e.delete(t.code)},clear(){e.clear()},get active(){return e.size>Number(e.has("ShiftLeft"))+Number(e.has("ShiftRight"))},step(t,o,a,n,i=!1){const r=Math.min(50,Math.max(0,t))*.001,s=e.has("ArrowLeft")-e.has("ArrowRight"),l=e.has("ArrowUp")-e.has("ArrowDown");(s||l)&&n(s*r*Math.PI*.65,l*r*Math.PI*.4);const f=e.has("KeyD")-e.has("KeyA"),c=e.has("KeyS")-e.has("KeyW");if(!f&&!c)return;const h=e.has("ShiftLeft")||e.has("ShiftRight"),u=(i?h?5:1.7:Math.max(2.4,o*.48))*r,p=f&&c?u*Math.SQRT1_2:u;a(f*p,c*p)}}}function Lv(e,t,o,a){const n=Math.cos(t),i=Math.sin(t);e.x+=o*n+a*i,e.z+=-o*i+a*n}function Iv(e,t,o,a){function n(i,r){return m1(i,r,o)<=a(i,r)+1.7}if(n(e,t))return null;for(let i=2;i<=96;i+=2)for(let r=0;r<32;r++){const s=e+i*Math.sin(r*Math.PI/16),l=t+i*Math.cos(r*Math.PI/16);if(n(s,l))return{x:s,z:l}}return!1}function h2(){return new Worker(new URL("cabin.worker-DLs77Dbb.js",import.meta.url).href,{type:"module"})}function Fv(e,t){const{width:o,height:a,signature:n}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==a||i.getUint32(8,!0)!==n||e.byteLength!==12+2*o*a)throw Error("Lightmap and train geometry differ");const r=new Ht(new Uint8Array(e,12),o,a,ud);return r.minFilter=r.magFilter=it,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Dv(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function a(){if(!(o||!e)){o=!0;try{const n=await we("/carriage-light.bin");if(!n.ok)throw Error("Train lightmap unavailable");const i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=Fv(i,e);await Ye(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:a}}function Rv(){const e={value:null},t={value:!1};let o,a,n=-1/0;function i(l,f,c,h,d="#e1eff9",u=470){o.font="600 "+h+"px Arial",o.fillStyle=d,o.fillText(l,f,c,u)}function r(l,f,c,h,d){o.fillStyle=d,o.fillRect(l,f,c,h)}function s(l,f,c){if(t.value=!!l,!l)return;if(!o){const g=document.createElement("canvas");g.width=512,g.height=768,o=g.getContext("2d");const x=new oo(g);x.anisotropy=4,e.value=x}if(c-n<.25&&(a==null?void 0:a.id)===l.id)return;n=c;const h=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),d=l.mode==="train",u=d?Ev(l,f):Dr(l,f),p=[l.id,l.mode,l.line,l.to,h,u].join("/");if((a==null?void 0:a.key)===p)return;if(a={key:p,id:l.id},d){r(0,0,512,768,"#edf1ee");const g="#192837",x="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,g,382),r(0,102,512,3,"#a4abb2"),u>=0){const y=Math.min(4,f.stops.length-u);r(55,153,9,83*(y-1),"#864388");for(let w=0;w<y;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(f.stops[u+w][2],102,b+15,45,g,396)}}else i(l.to||l.line,35,288,54,g,436);r(0,430,512,82,x),i(u>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(h+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const m=l.mode==="tram",v=m?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(h,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let g=0;g<32;g++)r(209+g*9,193,6,26,g*2.5<h?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),u>=0){const g=Math.max(0,u-1),x=Math.min(3,f.stops.length-g);r(35,345,5,(x-1)*60,v);for(let y=0;y<x;y++){const w=y+g===u,b=346+60*y;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?v:"#c6d4de",o.fill(),i(f.stops[g+y][2],69,b+11,34,w?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(h,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),i(l.line,363,597,49,v,114);for(let g=0;g<48;g++)r(37+g*9,711,6,17,g*1.6667<h?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function Dr(e,t){let o=-1,a=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[n,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<a&&(a=s,o=n)}return o}function Ev(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,a=o.findIndex(l=>l[2]==="Lentoasema");if(a<1||o[0][2]!==o.at(-1)[2])return Dr(e,t);const n=e.to===o.at(-1)[2];if(!n&&e.to!=="Lentoasema")return Dr(e,t);const i=n?a:0,r=o.slice(i,n?void 0:a+1);return i+Dr(e,{id:e.id,stops:r})}function Uv(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let n=0;n<354816;n++){o[4*n+3]=255;const i=e[2*n]*256+e[2*n+1];o[4*n]=Math.round(255*(i>>10)/63),o[4*n+1]=Math.round(255*(i>>5&31)/31),o[4*n+2]=Math.round(255*(i&31)/31)}const a=new V3(o,88,56,72);return a.format=W0,a.magFilter=a.minFilter=it,a.needsUpdate=!0,a}function qv(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function a(){if(!o){o=!0;try{const n=await we("/"+e+"-irradiance.bin");if(!n.ok)throw Error("Missing coach light volume");const i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=Uv(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:a}}const jv=`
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
 }`,c0={timber:{value:null},hasTimber:{value:!1}};let p2=!1;function Vv(){p2||(p2=!0,new hd().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=mo,e.anisotropy=4,c0.timber.value=e,c0.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const Wv=`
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
`;function Bv(e,t,o,a){if(e.x!==void 0){const n=(t-e.x)*Math.sin(a)+(o-e.z)*Math.cos(a);Math.abs(n)<4&&(e.angle=(e.angle+n/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function Nv(e,t,o,a){const n=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(n>=0&&n<.4)||a>=4)return e.steer=0;if(!n)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=a>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(n*1.6,a)):0;return e.steer+=(s-e.steer)*-Math.expm1(-n*6)}const Bo=new j0(-19,19,19,-19,.1,70),$v=new V0({side:Be,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let er,m2,v2;const Tn={deckDepth:{value:null},deckProjection:{value:new re},shipCenter:{value:new F}};function Ov(e,t,o){Tn.shipCenter.value.copy(o.position);const n=o.rotation.y;if(er&&Math.abs(v2-n)<.009)return;if(!er){const r=Se()?512:1024,s=new Al(r,r,Pl);s.compareFunction=cd,s.minFilter=s.magFilter=it,er=new Nt(r,r,{format:On,depthTexture:s}),m2=new fe(t,$v),Tn.deckDepth.value=s}v2=n,Bo.position.set(.72,1,.54).applyAxisAngle(Bo.up,-n).multiplyScalar(23),Bo.position.y+=5,Bo.lookAt(0,5,0),Bo.updateMatrixWorld(),Tn.deckProjection.value.multiplyMatrices(Bo.projectionMatrix,Bo.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(er),e.render(m2,Bo)}finally{e.setRenderTarget(i)}}function Ou(e,t){const o=t==="tram",a=768,n=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(z,k,P,_,...C){const T=e.createLinearGradient(z,k,P,_);return C.forEach((D,O)=>T.addColorStop(O/(C.length-1),D)),T}const l=(z,k,...P)=>s(0,z,0,z+k,...P),f=(...z)=>s(0,0,a,0,...z);function c(z,k,P,_,C,T,D,O=1){const K=new Path2D;return K.roundRect(z,k,P,_,C),h(K,T,D,O),K}function h(z,k,P,_=1){return k&&(e.fillStyle=k,e.fill(z)),P&&(e.lineWidth=_,e.strokeStyle=P,e.stroke(z)),z}function d(z,k,P,_){return h(new Path2D(z),k,P,_)}function u(z,k,P,_,C,T=700){e.fillStyle=C,e.font=T+" "+_+"px Arial, sans-serif",e.textAlign="center",e.fillText(z,k,P)}function p(z,k){c(z-4,k-4,8,8,4,"#121c27"),c(z-3,k-3,6,6,3,l(k-3,6,"#d1d6d5","#51606b")),c(z-1.6,k-.7,3.2,1.4,.4,"#29323d")}function m(z,k,P,_){e.save(),e.translate(z,k),e.scale(P,P),e.lineWidth=3.1,e.strokeStyle=_;for(let C=0;C<3;C++)e.beginPath(),e.ellipse(0,0,27,11,C*Math.PI/3,0,Math.PI*2),e.stroke();u("HSL",61,-2,25,_,800),u("HRT",61,22,25,_,800),e.restore()}function v(z,k,P,_){c(z-4,k-4,P+8,_+8,6,"#131924","#677381",1.3);const C=c(z,k,P,_,4,l(k,_,"#ca1120","#ff4644","#dc0716","#990912"));i.push(C);for(let T=z+4;T<z+P-2;T+=6)c(T,k+_*.3,3,_*.32,1,"#ffaf84")}function g(z,k,P,_){const C=e.createRadialGradient(z,k,0,z,k,P);C.addColorStop(0,_?"#91111c":"#5f6361"),C.addColorStop(.54,_?"#bd1421":"#9d9685"),C.addColorStop(.66,_?"#ff4834":"#eec483"),C.addColorStop(.82,_?"#ff1322":"#dd822b"),C.addColorStop(1,_?"#710f1e":"#4a2d21");const T=c(z-P,k-P,2*P,2*P,P,C,"#080f17",3);_&&i.push(T);for(let D=0;D<16;D++){const O=D*Math.PI/8;c(z+P*.75*Math.sin(O)-1.9,k+P*.75*Math.cos(O)-1.9,3.8,3.8,2,_?"#ff9b85":"#f2a14e")}}const x="#111922",y=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=f("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=f("#005d48","#007357","#04785a","#007354","#00553f"),M=l(590,75,"#ffe28a","#ffc239","#e9a426"),S=l(838,19,"#485563","#a2b0b9","#505a60");c(0,0,a,n,0,o?b:w),c(0,0,a,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),c(0,41,a,6,0,x),c(0,47,a,134,0,y),c(72,57,624,116,12,"#080d12","#29323a",2),c(78,64,612,102,5,"#060a0d");for(const z of[38,678])v(z,17,52,10);function A(z){c(355,z,58,22,9,"#101a23","#586572",1.7),c(374,z+1,20,20,10,"#070b13","#75818a"),c(379,z+5,9,9,5,"#29465a"),c(380,z+5,4,4,2,"#b6d2e7")}if(o){d("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",y),d("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",M,"#74541f",2);const z=d("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(z),e.save(),e.clip(z);for(const k of[86,171,500,585])c(k,421,91,157,24,"#162837","#25394a",5),c(k+7,435,77,126,17,"#192e42");for(const k of[151,602])c(k,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),c(k-8,207,27,13,4,"#15232b");for(let k=0;k<15;k++)c(67,238+k*19,634,1,0,"#67706c55");e.restore(),A(176),v(286,595,196,10);for(const k of[92,676])c(k-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),c(k-38,670,76,122,36,x,"#6e8685",2),g(k,706,29,!0),g(k,763,21,!1),c(k-28,819,56,12,5,"#a62128","#550c11",2);m(353,714,.98,"#f8f6df"),c(176,761,416,92,11,"#176249","#003f36",3),c(180,765,408,85,9,b,"#4d9881",1.5);for(const k of[200,568])p(k,779),p(k,838),c(k+9,790,25,7,3,"#183730");c(302,782,164,92,15,"#123e35","#0a2c25",3),c(315,790,138,84,12,"#142026"),c(324,801,120,59,9,l(801,59,"#455058","#12191e")),c(348,808,72,48,13,"#080f14","#677277",3),c(360,820,48,22,6,"#55626a","#292f32",3),c(0,856,a,9,0,"#e7b847"),c(0,865,a,31,0,l(865,31,"#263638","#101e21"))}else{c(0,171,a,445,0,y),c(0,606,a,52,0,w),c(0,600,a,7,0,"#232e37");const z=c(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(z),e.save(),e.clip(z);for(const k of[100,221,342,463,584])c(k,390,93,131,18,"#0e1f31","#364354",5),c(k+7,396,80,121,15,"#243a50");for(const k of[180,577])c(k,202,9,180,4,"#465059");for(let k=230;k<470;k+=18)c(83,k,602,1,0,"#7f706355");e.restore(),A(173),v(269,509,230,12),c(106,535,556,58,8,"#080f16","#24313a",2);for(let k=0;k<5;k++){const P=538+k*11;c(114,P,540,6,2,l(P,6,"#5b6870","#26313a","#151f28"))}for(const k of[205,381,558])c(k,536,5,55,1,"#151f27");c(105,620,558,186,8,"#9ca8af","#68747e",2),c(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const k of[129,639])p(k,644),p(k,786),c(k-8,710,16,30,3,"#56616a"),c(k-5,711,10,24,2,"#bec8cd");m(328,683,1.34,"#007fc5"),d("M463 705H492Q508 705 508 689V685",null,"#1488be",6),c(494,661,28,25,8,"#1488be");for(const k of[500,511])c(k,649,5,16,2,"#1488be");for(const k of[62,706])c(k-35,584,70,222,31,"#151c25","#384a53",3),c(k-29,591,58,207,27,"#35111a"),g(k,623,25,!0),g(k,682,22,!1),c(k-21,715,42,18,6,"#b8c5cb","#51565b",2),v(k-22,746,44,37);c(0,809,a,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),c(0,870,a,26,0,l(870,26,"#253341","#111821"));for(const k of[59,709])c(k-34,831,68,16,5,"#b12329","#64141c",2);c(287,742,194,61,7,"#182631"),c(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),c(295,748,18,42,1,"#164f9a"),u("FIN",304,782,9,"#fff");for(const k of[323,339,355,393,409,425])c(k,758,11,22,2,"#5c6872");c(375,768,11,4,1,"#49555f"),c(253,820,262,14,5,S);for(const k of[143,229,539,625])p(k,841)}e.globalCompositeOperation="destination-out";for(const[z,k]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-k/255)+")";for(const P of z)e.fill(P)}e.restore()}const Rr=[];function la(e,t,o){const a={value:null};return Rr.push(Il(()=>{a.value=Gu(e,t,o)})),a}function Gu(e,t,o){const a=document.createElement("canvas");a.width=e,a.height=t;const n=a.getContext("2d",k3?{willReadFrequently:!0}:void 0);o(n);const i=new oo(a);return i.wrapS=mo,i.anisotropy=4,i}function Ji(e,t,...o){const a=e.createLinearGradient(0,0,0,t);o.forEach((n,i)=>a.addColorStop(i/(o.length-1),n)),e.fillStyle=a}const Gv=la(1024,256,e=>{Ji(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),Ji(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let a=0;a<2;a++){const n=o+39+a*73;[1,4,8].includes(t*2+a)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(n+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(n+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(n,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(n+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(n+12,161,34,6)}}}),Hu={value:Gu(1024,256,e=>{Ji(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,a=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,a,64,178-a),e.fillStyle="#3c4657",e.fillRect(o,a,64,7);for(let n=a+13;n<145;n+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+n)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,n,9,12)}})},Hv=la(2048,128,e=>{Ji(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),Xv=la(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),Yv=la(768,896,e=>Ou(e,"bus")),Zv=la(768,896,e=>Ou(e,"tram")),Kv=la(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<q1.length;t++)e.fillText(q1[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),Xu=`
 attribute vec4 offsets,grades;
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/${(Dn/4).toFixed(3)};
   vec2 ends=z<0.?values.yx:values.zw;
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/${(Dn/4).toFixed(3)};
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`,zt=new B({uniforms:{daylight:U,...Xa,...ce,...e1,...zn,waveTime:Ve,stern:la(768,128,e=>{Ji(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:la(768,922,J3),busBack:Yv,tramBack:Zv,digits:Kv,interior:Gv,skyline:Hu,panel:Hv,condenser:Xv},vertexShader:`
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 attribute vec2 hinges;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 ${Xu}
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


 float wheelbase=${(Dn/4).toFixed(3)};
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
 ${Wv}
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
 ${o0}
 #endif
 #endif
 #if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
 #define ROAD_FRONT
 uniform sampler2D frontDisplay;
 #ifdef CABIN
 uniform sampler2D nearbyDisplay;
 varying vec3 restHead;
 flat varying vec2 identity;
 ${o0}
 ${jv}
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
 ${gs}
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
 }`});function Qv(e){const t=document.createElement("canvas");t.width=512,t.height=96,Yu(t.getContext("2d"),e);const o=new oo(t);return o.colorSpace=md,o.anisotropy=4,o}function Yu(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function Jv(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new oo(e);o.colorSpace=md;const a=Array.from({length:16},()=>({last:-1}));let n=0;return{texture:o,begin(){n++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=a.findIndex(l=>l.key===r);if(s<0){let l=n;if(a.forEach((f,c)=>{f.last<l&&(l=f.last,s=c)}),s<0)return-1;a[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),Yu(t,i),o.needsUpdate=!0}return a[s].last=n,s}}}function Zu(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function Ku(e){for(const t of["offsets","grades"])e.setAttribute(t,new yt(new Float32Array(4096),4))}function eg(e){const t=new $t(1,1,1,6).rotateX(-Math.PI/2);Ku(t);const o=new B({uniforms:{daylight:U},transparent:!0,depthWrite:!1,vertexShader:`
  ${Xu}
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
  }`}),a=new Me(t,o,1024);return Zu(e,a),a}function tg(e,t,o,a,n,i=()=>1){const r=eg(e),s=new In,l=zt.clone();l.uniforms=zt.uniforms,l.defines={PREVIEW:1};const f=zt.clone();f.uniforms=zt.uniforms,f.defines={ARTICULATED:1,ROUTE_SIGN:1};const c=zt.clone();c.uniforms=zt.uniforms,c.defines={ROUTE_SIGN:1};const h=zt.clone();h.uniforms={...zt.uniforms,trainDisplay:{value:null}},h.defines={EMU:1,ROUTE_SIGN:1};const d=zt.clone();d.uniforms={...zt.uniforms,...c0,...Tn},d.defines={DECK:1};const u=new Map,p=new In,m=Rv(),v=Jv();zt.uniforms.nearbyDisplay={value:v.texture};const g=new Map,x=new Map,y=new Set,w=new Map,b=new Map;let M=!0;const S=globalThis.__hslShell??h2();globalThis.__hslShell=null;const A=(R,ae,Y)=>R+ae+Y;function z({mode:R,parts:ae}){u.has(A(R,!1,!1))||b.set(R,Xn(ae[0]))}for(const R of S.opening??[])z(R);S.opening=null;let k=!1,P;S.onmessage=({data:R})=>{if(Array.isArray(R)){S.terminate(),P(R),P=void 0;return}const{mode:ae,parts:Y,opening:Pe}=R;if(Pe)return z({mode:ae,parts:Y});if(ae==="cars"){n(Y.map(Xn));return}if(ae==="pedestrians"){a(...Y.map(Xn)),performance.mark("hsl-crowd");return}w.set(ae,Xn(Y[0])),w.size===4&&(M=!1)},S.onerror=S.onmessageerror=()=>{S.terminate(),k=!0,P==null||P(null),P=void 0,M=!1},S.postMessage("shells");const _=new Set;function C(R=!1){if(_.has(R))return;_.add(R);const ae=R?["train"]:["bus","tram"];let Y=ae.length;const Pe=h2();Pe.onmessage=({data:{mode:Ze,parts:ne,layout:Yt}})=>{const ke=ne.map(Xn);Yt&&(ke[0].userData.layout=Yt),g.set(Ze,ke),--Y===0&&Pe.terminate();const Le=T(Ze,!0,!0);ne[0].boxes&&Q3(Le,ne[0].boxes),Le.userData.linking=!0,Le.visible=Le.glazing.visible=!1;const Ie=t.getRenderTarget(),$e=xs(t,i());try{$e&&t.setRenderTarget($e),Promise.all([Le,Le.glazing].map(Ro=>t.compileAsync(Ro,O,e))).then(()=>{Le.userData.linking=!1,y.add(Ze)}).catch(()=>console.warn("Cabin detail unavailable"))}finally{$e&&(t.setRenderTarget(Ie),$e.dispose())}},Pe.postMessage(ae),Pe.onerror=()=>{Pe.terminate(),console.warn("Cabin detail unavailable")}}function T(R,ae,Y=!1){if(Rr.length){for(const Ze of Rr)Ze();Rr.length=0}const Pe=A(R,ae,Y);if(!u.has(Pe)){R==="ferry"&&ae&&Vv();const Ze=Y?g.get(R):null,ne=new Me(Ze?Ze[0]:(ae?w:b).get(R)||Y3(Z3(R,ae)),R==="train"?h:R==="tram"?f:R==="bus"?c:R==="ferry"&&ae?d:zt,1024);if(R==="tram"&&ne.geometry.setAttribute("hinges",new yt(new Float32Array(2048),2)),R==="ferry"&&ne.layers.enable(2),R==="train"&&Ku(ne.geometry),(R==="tram"||R==="bus"||R==="train")&&ne.geometry.setAttribute("lineCode",new yt(new Uint8Array(4096),4)),Y&&R!=="train"&&(ne.geometry.setAttribute("motion",new yt(new Float32Array(4096),4).setUsage(Mt)),ne.geometry.setAttribute("fleetCode",new yt(new Uint8Array(4096),4))),Y){const Yt=Ie=>{const{vertexShader:$e,fragmentShader:Ro,uniforms:ut,defines:Yl}=ne.material;return new B({vertexShader:$e,fragmentShader:Ro,uniforms:ut,defines:{...Yl,[Ie]:1}})},ke=Yt("GLAZING");ke.transparent=!0,ke.depthWrite=!1,ke.side=Be,ke.forceSinglePass=!0;const Le=new Me(Ze[1],ke,1);Le.instanceMatrix=ne.instanceMatrix;for(const Ie of["lineCode","hinges","offsets","grades"]){const $e=ne.geometry.attributes[Ie];$e&&Le.geometry.setAttribute(Ie,$e)}if(Le.frustumCulled=!1,Le.renderOrder=3,Le.count=0,e.add(Le),ne.glazing=Le,R==="train"){ne.material=Yt("CARRIAGE");const Ie=Dv(ne.geometry.userData.layout);ne.material.uniforms={...ne.material.uniforms,...Ie.uniforms,...m.uniforms},ne.loadLight=Ie.load}else{ne.material=Yt("CABIN");const Ie=qv(R);ne.material.uniforms={...ne.material.uniforms,...Ie.uniforms,...m.uniforms},ne.loadLight=Ie.load}}ne.userData.mirrorRadius=K3[R],Zu(e,ne),u.set(Pe,ne)}return u.get(Pe)}const D=new pd,O=new j0(-1,1,1,-1,.1,200);D.background=new Fe("#0d192b"),t.outputColorSpace===W3&&D.background.convertLinearToSRGB();let K,G,q;function de(R,ae){const Y=String(ae)+U.value+(R==null?void 0:R.id)+" "+(R==null?void 0:R.line)+" "+(R==null?void 0:R.to);if(Y===K||(K=Y,G&&(q&&(q.material.map=null),G.dispose(),h.uniforms.trainDisplay.value=null,zt.uniforms.frontDisplay.value=null,G=null),D.clear(),!R)||(R.mode!=="ferry"&&(G=Qv(R),R.mode==="train"?(q||(q=new fe(new $t(1.39,.269),lu({map:G})),q.position.set(0,3.535,-Dn/2+1.44),q.rotation.set(.59,Math.PI,0)),q.material.map=G,D.add(q),h.uniforms.trainDisplay.value=G):zt.uniforms.frontDisplay.value=G),ae))return;D.add(new fe(T(R.mode,!0).geometry,l));const[Pe,Ze,ne]=Yn[R.mode],Yt=Pe<=34?0:-Pe/2+10,ke=R.mode==="ferry"?4:1.75;O.position.set(-29,ke+9,Yt-22),O.lookAt(0,ke,Yt);const Le=(Pe<=34?Pe:21)*.87+Ze*.76+1,Ie=Math.min(660,t.domElement.width),$e=Math.floor(Ie*.43),Ro=t.getPixelRatio();O.left=-Le/2,O.right=Le/2,O.top=Le*.215,O.bottom=-O.top,O.updateProjectionMatrix(),t.setViewport(0,0,Ie/Ro,$e/Ro),p5(t,D,O,Ie,$e),o.width=Ie,o.height=$e,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-$e,Ie,$e,0,0,Ie,$e);const ut=t.getSize(new kt);t.setViewport(0,0,ut.x,ut.y)}const Ge=[0,0,0,0],Pt=[0,0,0,0],ao=[-2,-1,1,2];function da(R,ae){R.geometry.attributes.offsets.setXYZW(R.count,...ae),R.geometry.attributes.grades.setXYZW(R.count,...Pt)}if(Se()&&t.extensions.has("KHR_parallel_shader_compile"))for(const R of["bus","tram","train"])Il(()=>{const ae=T(R,!1);t.properties.has(ae.material)||t.compileAsync(ae,O,e).then(()=>{var Y;t.properties.has(ae.material)&&((Y=t.properties.get(ae.material).currentProgram)==null||Y.getUniforms())}).catch(()=>{})});const ua=new WeakMap,X=new Ne,Ae=new Xt,ue=new re,ze=(R,ae,Y,Pe,Ze,ne,Yt=!1,ke,Le=!1,Ie=!1)=>{var _1,T1,L1;ke&&Ae.setFromProjectionMatrix(ue.multiplyMatrices(ke.projectionMatrix,ke.matrixWorldInverse)),ne<105&&vu(),(ne<500||Y||(ke==null?void 0:ke.position.y)<130)&&C(),(Y==null?void 0:Y.mode)==="train"&&C(!0);const $e=(Y==null?void 0:Y.mode)==="metro";if(o.hidden=$e,de($e?void 0:Y,Ie),Le)return;v.begin();const Ro=X3(R,Y,Pe,Ze,ne,Yt),ut=ke==null?void 0:ke.position,Yl=ke?Math.tan(ke.fov*Math.PI/360)/Math.tan(Math.PI/8):1,C1=F4(R,ae,Y,Pe,Ze,ne,ut);r.count=0;let ks=0;Tn.shipCenter.value.set(0,-100,0);for(const E of u.values())E.count=0;for(const[E,ht]of x)Ve.value-ht.last>15&&x.delete(E);for(const E of R){if(E.mode==="metro"||ae&&E.mode!==ae||ne>5800)continue;const ht=Yn[E.mode][0],Za=E.x-((ut==null?void 0:ut.x)??Pe),Ct=E.z-((ut==null?void 0:ut.z)??Ze),I1=Za*Za+Ct*Ct,F1=Math.max(E.mode==="ferry"?8e3:3600,ne*2.7);if(I1>F1*F1&&E!==Y)continue;const Ss=H(E.x,E.z),Ka=Math.sqrt(I1+(((ut==null?void 0:ut.y)??Ss+ne)-Ss-2)**2),D1=E.mode==="train"&&Ro.includes(E);if(ke&&!D1&&E!==Y&&E.mode!=="ferry"&&!C1.includes(E)&&Ka>85&&(X.center.set(E.x,Ss+2,E.z),X.radius=ht*.5+21,!Ae.intersectsSphere(X)))continue;E.mode==="train"&&Ka<145&&!Y&&C(!0);const y3=Math.max(0,Ka-ht*.25)*Yl,w3=y.has(E.mode)&&(E.mode==="bus"||E.mode==="tram"),Zl=D1&&y.has("train")?2:um(y3,ua.get(E),w3,E===Y);ua.set(E,Zl);const As=Zl===2,b3=!M||w.has(E.mode)||E===Y,Ce=T(E.mode,As||b3&&Zl>0,As);As&&((_1=Ce.loadLight)==null||_1.call(Ce));const ha=-E.angle*Math.PI/180;let pa=Ss,Ps=0,Cs=0;const _s=E.railOffsets??Ge;if(E.mode==="train"){const st=Math.sin(ha),Ts=Math.cos(ha);for(let Eo=0;Eo<4;Eo++){const go=ao[Eo]*Dn/4;Pt[Eo]=H(E.x+go*st+_s[Eo]*Ts,E.z+go*Ts-_s[Eo]*st)-pa}}else E.mode==="ferry"?{level:pa,slope:Ps,bank:Cs}=tu(E,Ve.value):Ka<1050&&({slope:Ps,bank:Cs,level:pa}=ou(E,ha,Yn[E.mode][0],H,pa));if(p.rotation.set(Ps,ha,Cs,"YXZ"),p.position.set(E.x,pa+.025,E.z),p.updateMatrix(),Ce.material===d&&U.value&&(E===Y||!Y&&Ka<125&&Tn.shipCenter.value.y===-100)&&Ov(t,Ce.geometry,p),C1.includes(E)?D4(E,ha,pa,Ps,Cs,Yn[E.mode][0]):Ka<850&&E.mode!=="ferry"&&r.count<1024&&(s.position.set(E.x,pa+.12,E.z),s.rotation.copy(p.rotation),s.scale.set(12,1,24+Yn[E.mode][0]),s.updateMatrix(),E.mode==="train"&&(da(r,_s),ks=r.count+1),r.setMatrixAt(r.count++,s.matrix)),Ce.count<1024){if(As&&E.mode!=="train"){let st=x.get(E.id);if(!st){let go=0;for(const M3 of E.id)go=Math.imul(go^M3.charCodeAt(0),16777619);go=Math.imul(go^go>>>16,2246822507);const R1=E.id.split("-").at(-1);st={number:/^[0-9]{1,4}$/.test(R1)?R1:"",seed:(go>>>0)/4294967296,angle:0},x.set(E.id,st)}U1(Ce.geometry.attributes.fleetCode,Ce.count,st.number),st.last=Ve.value;const Ts=E.mode==="bus"?Nv(st,ha,Ve.value,Math.hypot(E.x-st.x,E.z-st.z)):0,Eo=Bv(st,E.x,E.z,ha);Ce.geometry.attributes.motion.setXYZW(Ce.count,Eo,st.seed,E===Y?-1:v.index(E),Ts)}if(E.mode==="tram"&&Ce.geometry.attributes.hinges.setXY(Ce.count,((T1=E.hinges)==null?void 0:T1[0])||0,((L1=E.hinges)==null?void 0:L1[1])||0),E.mode==="train"&&da(Ce,_s),Ce.geometry.attributes.lineCode&&U1(Ce.geometry.attributes.lineCode,Ce.count,E.line),E===Y&&Ce.geometry.attributes.lineCode){const st=Ce.geometry.attributes.lineCode;st.setX(Ce.count,st.getX(Ce.count)+128)}Ce.setMatrixAt(Ce.count++,p.matrix)}}r.visible=r.count>0||!r.userData.resident,ks&&(lt(r.geometry.attributes.offsets,ks),lt(r.geometry.attributes.grades,ks)),r.count&&lt(r.instanceMatrix,r.count);for(const E of u.values()){const{count:ht,glazing:Za}=E;if(E.visible=ht>0||!E.userData.resident&&!E.userData.linking,Za&&(Za.visible=E.visible,Za.count=ht),!ht)continue;const Ct=E.geometry.attributes;Ct.motion&&(lt(Ct.motion,ht),lt(Ct.fleetCode,ht)),Ct.lineCode&&lt(Ct.lineCode,ht),Ct.offsets&&(lt(Ct.offsets,ht),lt(Ct.grades,ht)),Ct.hinges&&lt(Ct.hinges,ht),lt(E.instanceMatrix,ht)}};return ze.mirror=R=>H3(u,R),ze.prepareOpening=()=>{for(const R of["bus","tram","train"])T(R,!1)},ze.openingLandmarks=R=>k?null:new Promise(ae=>{P=ae,S.postMessage({landmarks:R})}),ze.warmCabins=()=>{C(),C(!0)},ze.instruments=m.update,ze.ready=R=>y.has(R),ze}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=([e,t,o])=>{const a=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(n=>{a.setAttribute(n,String(t[n]))}),o!=null&&o.length&&o.forEach(n=>{const i=Qu(n);a.appendChild(i)}),a},ws=(e,t={})=>{const a={...og,...t};return Qu(["svg",a,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Er=new Map,Mg=[["#596175","#947758","#404758","#ffe6b2"],["#939ca0","#555e62","#687173","#c5ced4"]].map(e=>e.map(t=>new Fe(t))),zg=[[0,3.56,.118,7.12,.118,0],[.92,7.12,.78,.135,.36,1],[0,.37,.21,.74,.21,2],[.33,7.09,.66,.086,.086,0],[.92,7.025,.67,.066,.296,3]],kg=new B({uniforms:{daylight:U},vertexShader:`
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
    void main() { gl_FragColor = sRGBTransferOETF(vec4(tint,1.)); }`});function Ju(e){const t=new eo,{position:o,normal:a}=t.attributes,n=[],i=[],r=[[],[]];for(let c=0;c<e;c++){const[h,d,u,p,m,v]=zg[c];for(const g of t.index.array)i.push(g+c*o.count);for(let g=0;g<o.count;g++){n.push(h+o.getX(g)*u,d+o.getY(g)*p,o.getZ(g)*m);const x=Math.fround(.48+.42*a.getY(g)+.19*a.getX(g));for(let y=0;y<2;y++){const w=Mg[y][v];r[y].push(x*Math.fround(w.r),x*Math.fround(w.g),x*Math.fround(w.b))}}}const s=new Ll;s.setIndex(i),s.setAttribute("position",new ve(n,3)),s.setAttribute("nightTint",new ve(r[0],3)),s.setAttribute("dayTint",new ve(r[1],3));const l=new Fn(new Float32Array(6e3*5),5);l.setUsage(Mt),s.setAttribute("anchor",new je(l,3,0)),s.setAttribute("yaw",new je(l,2,3)),s.instanceCount=0;const f=new fe(s,kg);return f.frustumCulled=!1,f.visible=!1,{mesh:f,transforms:l}}const Ei=Ju(5),Ui=Ju(2),Gn=new be,ul=new B3(Gn,new B({uniforms:{scale:{value:1}},vertexShader:`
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
 }`,transparent:!0,blending:B0,depthWrite:!1}));ul.frustumCulled=!1;const hl=new le(new Float32Array(18e3),3);Gn.setAttribute("position",hl);Gn.setDrawRange(0,0);let g2=!1;function Sg(e){if(!g2){g2=!0;for(const{mesh:t}of[Ei,Ui])t.visible=!0,e(t)}}function Ag(e){e.add(Ei.mesh,ul,Ui.mesh)}function eh(e,t,o,a){const n=Er.get(e),i=Math.max(0,Math.abs(Na-((n==null?void 0:n.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(es-((n==null?void 0:n.z)??(o+.5)*1216))-608);if(i*i+r*r<=(f0+100)**2&&(Na=1/0),!a){Er.delete(e);return}Er.set(e,{batch:a,x:(t+.5)*1216,z:(o+.5)*1216})}let Na=1/0,es=1/0,f0=0,x2=!1,ts=!1;function d0(e){if(e&&(Math.abs(e.x-Na)>384||Math.abs(e.z-es)>384)){Xa.lampCorner.value.set(1e6,1e6),ts=!0;return}mm(Na,es,hl.array,Gn.drawRange.count),ts=!1}let y2=!1;function Pg(e){y2||!ts||U.value||!Number.isFinite(Na)||!Gn.drawRange.count||e.timeRemaining()<6||(d0(),y2=!0)}function Cg(e,t,o,a,n,i){const r=!U.value;ul.visible=r,ul.material.uniforms.scale.value=n*11;const s=a<.78?470:o<820?870:1480;if(Math.hypot(e-Na,t-es)<85&&s===f0&&x2===U.value){ts&&d0(i);return}x2=U.value,Na=e,es=t,f0=s;let l=0;Ei.mesh.geometry.instanceCount=Ui.mesh.geometry.instanceCount=0;for(const f of Er.values()){if(Math.abs(f.x-e)>s+624||Math.abs(f.z-t)>s+624)continue;const c=f.batch,h=f.x-608,d=f.z-608;for(let u=0;u<c.length;u+=3){const p=h+c[u],m=d+c[u+1],v=c[u+2]/100,g=(p-e)**2+(m-t)**2;if(g>s*s||l>=6e3||(l++,!r&&g>660**2))continue;const x=H(p,m),y=Math.cos(v),w=Math.sin(v);if(r&&hl.setXYZ(l-1,p+y*.92,x+6.99,m-w*.92),g>660**2)continue;const b=g<375**2?Ei:Ui,M=b.mesh.geometry.instanceCount++*5,S=b.transforms.array;S[M]=p,S[M+1]=x,S[M+2]=m,S[M+3]=y,S[M+4]=w}}Gn.setDrawRange(0,r?l:0),ts=!1,r&&(d0(i),th(hl,l)),w2(Ei),w2(Ui)}function w2({mesh:e,transforms:t}){const o=e.geometry.instanceCount;e.visible=o>0,th(t,o,5)}function th(e,t,o=e.itemSize){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*o),e.needsUpdate=!0)}function b2(e){e.fragmentShader=`#define AERIAL_ATLAS
`+e.fragmentShader}const _g=new F;function oh(e,t){return e&&e.distanceToPoint(_g.setFromMatrixPosition(t.matrixWorld))>627}function Tg(e,t){var o;for(const a of e)if(oh((o=a.geometry)==null?void 0:o.boundingBox,t))return!0;return!1}function Lg(e,t,o,a){var n;e.compact&&!a||e.atlasPending||!e.city.length||!globalThis.requestIdleCallback||!((n=t==null?void 0:t.extensions)!=null&&n.has("KHR_parallel_shader_compile"))||o.position.y<627&&!Tg(e.city,o)||(e.atlasPending=!0,nh(e,t,o,e.city[0],!1))}function ah(e,t){const o=t.material.uniforms;return o.daylight.value&&e.matrixWorld.elements[13]>t.userData.high+247&&!o.coachCount.value&&!o.shoreStrength.value}function Ig(e,t,o){var n;const a=e.ground;e.compact||e.groundPending||!a||!globalThis.requestIdleCallback||!((n=t==null?void 0:t.extensions)!=null&&n.has("KHR_parallel_shader_compile"))||!ah(o,a)||(e.groundPending=!0,nh(e,t,o,a,!0))}function nh(e,t,o,a,n){let i=!1,r;a.material.addEventListener("dispose",()=>{i=!0,r==null||r.dispose(),r=null}),requestIdleCallback(()=>{if(i||t.getRenderTarget())return;const{defines:s,uniforms:l,vertexShader:f,fragmentShader:c,side:h}=a.material;r=new B({defines:s,uniforms:l,vertexShader:f,fragmentShader:c,side:h}),r.onBeforeCompile=b2;const d=xs(t,e.quality);try{d&&t.setRenderTarget(d),t.compileAsync(new fe(a.geometry,r),o).then(()=>{if(!i)for(const{material:u,geometry:p}of n?[a]:e.city){const m=u.onBeforeCompile,v=n?0:u.uniforms.roofLimit.value+627;u.onBeforeRender=(g,x,y)=>{const b=(n?ah(y,a):y.matrixWorld.elements[13]>v||oh(p==null?void 0:p.boundingBox,y))?b2:m;u.onBeforeCompile!==b&&(u.onBeforeCompile=b,u.needsUpdate=!0)}}}).catch(()=>{r==null||r.dispose(),r=null})}catch(u){r.dispose(),r=null,console.warn("Aerial shader unavailable",u)}finally{d&&(t.setRenderTarget(null),d.dispose())}})}function Fg(){let e,t,o,a;const n=new Promise(l=>{e=l}),i=new Promise(l=>{t=l});function r(){e&&(clearTimeout(o),o=setTimeout(s,3e3))}function s(){e&&(clearTimeout(o),t(),e(),e=null)}return{ready:n,imagery:i,release:s,progress:r,downloaded:t,get pending(){return!!e},begin(l){l?r():s()},allow(l){return e?(a===void 0&&(a=l),a===l):!0},focus(l){a!==void 0&&l!==a&&s()}}}function g1(e,t,o=!1){const a=t+1,n=a*a,i=new Float32Array(n*3),r=new Float32Array(n*2),s=new Uint16Array(t*t*6),l=e/t;let f=0;for(let h=0;h<=t;h++)for(let d=0;d<=t;d++){const u=h*a+d;i[3*u]=d*l,i[3*u+2]=h*l,r[2*u]=d/t,r[2*u+1]=1-h/t,!(o||h===t||d===t)&&(s[f++]=u,s[f++]=u+a,s[f++]=u+1,s[f++]=u+a,s[f++]=u+a+1,s[f++]=u+1)}const c=new be;return c.setAttribute("position",new le(i,3)),c.setAttribute("uv",new le(r,2)),c.setIndex(new le(s,1)),c}const Dg={"1165-592":[-2,-3],"1166-592":[1,-3]},ih=8;function Rg(e){const t=g1(e,ih),o=t.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,-2);return t}function Eg(e){const t=Math.abs(e)*128,o=1024-t,a=t+o/8,n=e>0?t:o,i=e>0?t:o/8;return{size:a,split:n,edge:i}}function M2(e,t){const o=new Float64Array(t+1);for(let a=0;a<=t;a++){const n=a/t;if(!e)o[a]=n;else{const{split:i,edge:r,size:s}=e,l=n*1024;o[a]=(l<=i?l*r/i:r+(l-i)*(s-r)/(1024-i))/s}}return o}function z2(e,t,o){var l;const a=(l=Dg[o])==null?void 0:l.map(Eg),n=M2(a==null?void 0:a[0],t),i=M2(a==null?void 0:a[1],t),r=e.attributes.uv;let s=0;for(let f=0;f<=t;f++)for(let c=0;c<=t;c++)r.array[s++]=n[c],r.array[s++]=1-i[f];r.needsUpdate=!0}function Ug(){}function k2(e,t,o,a=null){if(!(o!=null&&o.isMesh)||o.children.length||!o.visible||!o.layers.test(t.layers)||e.getRenderTarget()!==a)return;const{geometry:n,frustumCulled:i,onBeforeRender:r,onAfterRender:s}=o,{start:l,count:f}=n.drawRange,c=e.autoClear;try{e.autoClear=!1,o.frustumCulled=!1,o.onBeforeRender=o.onAfterRender=Ug,n.setDrawRange(0,0),e.render(o,t)}finally{n.setDrawRange(l,f),o.onBeforeRender=r,o.onAfterRender=s,o.frustumCulled=i,e.autoClear=c}}function qg(e,t,o,a){const n=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&a&&(a[r/8]=i);const l=r*n+s;let f=!0;for(let c=0;f&&c<=8;c++)for(let h=0;h<=8;h++)if(t[l+c*n+h]!==t[l]){f=!1;break}if(f){const c=l+4*n+4;let h=l;for(const d of[n,1,-n,-1])for(let u=0;u<8;u++)e[i++]=c,e[i++]=h,h+=d,e[i++]=h}else for(let c=0;c<8;c++)for(let h=0;h<8;h++){const d=l+c*n+h;e[i++]=d,e[i++]=d+n,e[i++]=d+1,e[i++]=d+n,e[i++]=d+n+1,e[i++]=d+1}}return i}const S2=new re,zc=new Xt;function jg(e,t,o,a){S2.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),zc.setFromProjectionMatrix(S2.multiply(this.matrixWorld));const{rows:n,offsets:i}=a.userData;let r=0,s=n.length;for(;r<s&&!zc.intersectsBox(n[r]);)r++;for(;s>r&&!zc.intersectsBox(n[s-1]);)s--;a.setDrawRange(i[r],i[s]-i[r])}function Vg(e,t,o,a){return Wg(e,t,o,a,8)}function Wg(e,t,o,a,n,i){const r=o/n,s=[],l=new Uint32Array(r+1),f=qg(e.index.array,t,o,l);for(let c=0;c<r;c++){const h=new At,d=c*n*(o+1);let u=1/0,p=-1/0;for(let m=d;m<d+(n+1)*(o+1);m++)u=Math.min(u,t[m]),p=Math.max(p,t[m]);h.min.set(0,u,a*c/r),h.max.set(a,p,a*(c+1)/r),s.push(h.expandByScalar(.1))}return l[r]=f,e.userData={rows:s,offsets:l},e.setDrawRange(0,f),jg}const bi=We+1,sh=[];for(let e=0;e<1024;e++){let t=0,o=0;for(let a=1,n=e;a<32;a*=2,n>>=2){const i=n>>1&1,r=(n^i)&1;if(!r){const s=t;t=i?a-1-o:o,o=i?a-1-s:s}t+=a*i,o+=a*r}t<We/4&&o<We/4&&sh.push(4*t+4*o*bi)}function Bg(e){const t=e.index.array;let o=0;for(const a of sh)for(let n=0;n<4;n++)for(let i=0;i<4;i++){const r=a+n*bi+i;t[o++]=r,t[o++]=r+bi,t[o++]=r+1,t[o++]=r+bi,t[o++]=r+bi+1,t[o++]=r+1}return e}let tr;class Ng extends be{dispose(){this.setIndex(null),this.deleteAttribute("uv"),super.dispose()}}function $g(e){tr??(tr=Bg(g1(Po,We,!0)));const t=new Ng;return t.setIndex(tr.index),t.setAttribute("uv",tr.attributes.uv),t.setAttribute("position",e??tr.attributes.position.clone()),t}function Og({position:e,normal:t,low:o,high:a,index:n,uv:i}){const r=new le(e,3),s=n?new be:$g(r);return n&&(s.setIndex(new le(n,1)),s.setAttribute("position",r),s.setAttribute("uv",new le(i,2))),s.setAttribute("normal",new le(t,3)),s.boundingSphere=new Ne(new F(Po/2,(o+a)/2,Po/2),Math.hypot(Po,Po,a-o)/2+.001),s}function*Gg(e){const t=new Int16Array(e);let o=0;for(const[a,n]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let u=o;u<r;){const p=t[u],m=t[u+1];if(p<3||m<3)throw Error("Invalid skyline geometry");s+=p*2,l+=m+p*6,u+=4+2*p+t[u+2]+m}const f=new Float32Array(s*3),c=s>65535?new Uint32Array(l):new Uint16Array(l);let h=0,d=0;for(;o<r;){const u=t[o++],p=t[o++],m=t[o++],v=t[o++]*.25,g=h/3,x=o+2*u;let y=0,w=0;for(let b=0;b<u;b++){const M=h/3,S=t[o++]*.25,A=t[o++]*.25;f[h++]=S,f[h++]=v,f[h++]=A,f[h++]=S,f[h++]=-3,f[h++]=A;const z=b+1===(y<m?t[x+y]:u),k=z?g+w*2:M+2;c[d++]=M+1,c[d++]=M,c[d++]=k,c[d++]=k,c[d++]=k+1,c[d++]=M+1,z&&(w=b+1,y++)}o+=m;for(let b=0;b<p;b+=3)c[d++]=g+t[o]*2,c[d++]=g+t[o+2]*2,c[d++]=g+t[o+1]*2,o+=3}yield{x:a,z:n,positions:f,indices:c}}}const Hg=new B({uniforms:{daylight:U},vertexShader:`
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
    }`});function Xg(e,t,o){if(!o.some(n=>n>.06))return;const a=new fe(t.geometry,Hg);return a.intersectsFrustum=t.intersectsFrustum,a.onBeforeRender=t.onBeforeRender,a.onAfterRender=t.onAfterRender,a.position.copy(t.position),a.layers.set(2),e.add(a),a}const Yg=new $t(2,2),Zg=new B({uniforms:{daylight:U},vertexShader:`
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
    }`});function Kg(e,t){const o=new Me(Yg,Zg,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new Ne(new F(0,40,0),880),e.add(o),o}const Qg=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],pl=304,Jg=new Set(Qg),za=Array.from({length:4},()=>({source:{value:null},area:new bt(1e6,1e6,0,0)})),ex=Object.fromEntries(za.map((e,t)=>["roofPage"+t,e.source])),tx={...ex,roofClock:Ve,roofArea:{value:za.map(e=>e.area)}},ox=`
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
}`,ii=new F;function ax(e,t,o,a){const n=e.position;if(t>740||n.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(ii.set(s/6.2,r/4.15,0).unproject(e).sub(n).normalize(),ii.y>=-.025)continue;const l=(Math.min(n.y*.62,23)-n.y)/ii.y;if(l>625)continue;const f=Math.floor((n.x+ii.x*l)/pl)+"_"+Math.floor((n.z+ii.z*l)/pl);Jg.has(f)&&i.set(f,(i.get(f)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(a.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function rh(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const lh=new Map;async function nx(e,t,o){const a=e.controller=new AbortController;e.key=t;let n;try{const i=await we("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([a.signal,AbortSignal.timeout(14e3)])});if(!i.ok)throw Error(i.status);if(n=await Fo(await i.blob(),{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),await Ye(),a.signal.aborted)return;const r=new qt(n);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*pl,l*pl,performance.now()*.001,0),e.source.value=r,e.controller=null,n=null}catch(i){a.signal.aborted||(lh.set(t,performance.now()+3e4),rh(e),console.warn("Roof survey unavailable",t,i))}finally{n==null||n.close()}}function ix(e,t){const o=Se();if(t>740&&Ul())return;const a=ax(e,t,o,new Set(za.map(s=>s.key))),n=performance.now();for(const s of za)s.key&&(a.includes(s.key)?s.area.w=0:s.controller||!a.length||s.area.w&&s.area.w+.26<n*.001?rh(s):s.area.w||(s.area.w=n*.001));if(za.some(s=>s.controller))return;const i=za.find(s=>!s.key),r=a.find(s=>!za.some(l=>l.key===s)&&!(lh.get(s)>n));if(i&&r)return nx(i,r,o)}const os=new Set;let u0=!1;function sx(e,t,o=2){const a=t&&t.length,n=a?t[0]*o:e.length;os.size&&os.clear();let i=ch(e,0,n,o,!0);const r=[];if(!i||i.next===i.prev)return r;let s=0,l=0,f=0;if(a&&(i=dx(e,t,i,o)),e.length>80*o){s=e[0],l=e[1];let c=s,h=l;for(let d=o;d<n;d+=o){const u=e[d],p=e[d+1];u<s&&(s=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p)}f=Math.max(c-s,h-l),f=f!==0?32767/f:0}return h0(i,r,s,l,f),r}function ch(e,t,o,a,n){let i=null;if(n===kx(e,t,o,a)>0)for(let r=t;r<o;r+=a)i=C2(r/a|0,e[r],e[r+1],i);else for(let r=o-a;r>=t;r-=a)i=C2(r/a|0,e[r],e[r+1],i);return i&&as(i,i.next)&&(is(i),i=i.next),i}function $a(e,t=e){const o=t===e;let a=e,n;do n=!1,a!==a.next&&(os.size===0||!os.has(a))&&(as(a,a.next)||qe(a.prev,a,a.next)===0)?((o||a===t)&&(t=a.prev),u0=!0,is(a),a=a.prev,n=!0):(o||a!==t)&&(a=a.next,n=!o);while(n||a!==t);return t}function h0(e,t,o,a,n){n&&xx(e,o,a,n);let i=e,r=!1;for(;e.prev!==e.next;){const s=e.prev,l=e.next;if(qe(s,e,l)<0&&(n?lx(e,o,a,n):rx(e))){t.push(s.i,e.i,l.i),is(e),e=l,i=l;continue}if(e=l,e===i){if(u0=!1,e=$a(e),u0){i=e;continue}if(!r){e=cx(e,t),i=e,r=!0;continue}fx(e,t,o,a,n);break}}}function rx(e){const t=e.prev,o=e,a=e.next,n=t.x,i=o.x,r=a.x,s=t.y,l=o.y,f=a.y,c=Math.min(n,i,r),h=Math.min(s,l,f),d=Math.max(n,i,r),u=Math.max(s,l,f);let p=a.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=h&&p.y<=u&&!(n===p.x&&s===p.y)&&vl(n,s,i,l,r,f,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lx(e,t,o,a){const n=e.prev,i=e,r=e.next,s=n.x,l=i.x,f=r.x,c=n.y,h=i.y,d=r.y,u=Math.min(s,l,f),p=Math.min(c,h,d),m=Math.max(s,l,f),v=Math.max(c,h,d),g=g0(u,p,t,o,a),x=g0(m,v,t,o,a);let y=e.prevZ;for(;y&&y.z>=g;){if(y.x>=u&&y.x<=m&&y.y>=p&&y.y<=v&&y!==r&&!(s===y.x&&c===y.y)&&vl(s,c,l,h,f,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let w=e.nextZ;for(;w&&w.z<=x;){if(w.x>=u&&w.x<=m&&w.y>=p&&w.y<=v&&w!==r&&!(s===w.x&&c===w.y)&&vl(s,c,l,h,f,d,w.x,w.y)&&qe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function cx(e,t){let o=e,a=!1;do{const n=o.prev,i=o.next.next;uh(n,o,o.next,i,!1)&&ns(n,i)&&ns(i,n)&&(t.push(n.i,o.i,i.i),is(o),is(o.next),o=e=i,a=!0),o=o.next}while(o!==e);return a?$a(o):o}function fx(e,t,o,a,n){let i=e;do{let r=i.next.next;for(;r!==i.prev;){if(i.i!==r.i&&bx(i,r)){let s=hh(i,r);i=$a(i,i.next),s=$a(s,s.next),h0(i,t,o,a,n),h0(s,t,o,a,n);return}r=r.next}i=i.next}while(i!==e)}let p0=!1;function dx(e,t,o,a){const n=[];for(let i=0,r=t.length;i<r;i++){const s=t[i]*a,l=i<r-1?t[i+1]*a:e.length,f=ch(e,s,l,a,!1);f===f.next&&os.add(f),n.push(wx(f))}n.sort(ux),px(e.length/a,t.length),dh(o,o),p0=!0;for(let i=0;i<n.length;i++)o=hx(n[i],o);return p0=!1,$a(o)}function ux(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function hx(e,t){const o=vx(e,t);if(!o)return t;const a=hh(o,e),n=a.next;return dh(o,n.next),$a(a,a.next),$a(o,o.next)}const fh=16;let _e=new Float64Array(0),ml=0;const m0=[],v0=[];function px(e,t){const o=Math.ceil((e+2*t)/fh)+t+2;_e.length<o*4&&(_e=new Float64Array(o*4)),ml=0}function dh(e,t){let o=e;do{const a=ml++;m0[a]=o;let n=o.x,i=o.y,r=o.x,s=o.y,l=0;do{const c=o.next;o.z=a,c.x<n&&(n=c.x),c.x>r&&(r=c.x),c.y<i&&(i=c.y),c.y>s&&(s=c.y),o=c}while(++l<fh&&o!==t);v0[a]=o;const f=a*4;_e[f]=n,_e[f+1]=i,_e[f+2]=r,_e[f+3]=s}while(o!==t)}function mx(e,t){const o=e.z*4;t.x<_e[o]&&(_e[o]=t.x),t.y<_e[o+1]&&(_e[o+1]=t.y),t.x>_e[o+2]&&(_e[o+2]=t.x),t.y>_e[o+3]&&(_e[o+3]=t.y)}function A2(e){let t=v0[e];for(;t.prev.next!==t;)t=t.next;return v0[e]=t,t}function P2(e){let t=m0[e];for(;t.prev.next!==t;)t=t.next;return m0[e]=t,t}function vx(e,t){let o=t;const a=e.x,n=e.y;let i=-1/0,r;if(as(e,o))return o;for(let d=0,u=0;d<ml;d++,u+=4){if(n<_e[u+1]||n>_e[u+3]||_e[u]>a||_e[u+2]<=i)continue;const p=A2(d);o=P2(d);do{if(o.prev.next===o){if(as(e,o.next))return o.next;if(n<=o.y&&n>=o.next.y&&o.next.y!==o.y){const m=o.x+(n-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=a&&m>i&&(i=m,r=o.x<o.next.x?o:o.next,m===a))return r}}o=o.next}while(o!==p)}if(!r)return null;const s=r.x,l=r.y,f=Math.min(n,l),c=Math.max(n,l);let h=1/0;for(let d=0,u=0;d<ml;d++,u+=4){if(_e[u+2]<s||_e[u]>a||_e[u+3]<f||_e[u+1]>c)continue;const p=A2(d);o=P2(d);do{if(o.prev.next===o&&a>=o.x&&o.x>=s&&a!==o.x&&vl(n<l?a:i,n,s,l,n<l?i:a,n,o.x,o.y)){const m=Math.abs(n-o.y)/(a-o.x);(ns(o,e)||o.y===n&&o.next.y===n&&o.next.x>a)&&(m<h||m===h&&(o.x>r.x||o.x===r.x&&gx(r,o)))&&(r=o,h=m)}o=o.next}while(o!==p)}return r}function gx(e,t){return qe(e.prev,e,t.prev)<0&&qe(t.next,e,e.next)<0}const _t=[];let fn=[],va=new Uint32Array(0),si=new Uint32Array(0);const ri=new Uint32Array(256);function xx(e,t,o,a){let n=e,i=0;do n.z=g0(n.x,n.y,t,o,a),_t[i++]=n,n=n.next;while(n!==e);yx(i);let r=null;for(let s=0;s<i;s++){const l=_t[s];l.prevZ=r,r&&(r.nextZ=l),r=l}r.nextZ=null,_t.fill(null,0,i),fn.fill(null,0,i)}function yx(e){if(e<=32){for(let t=1;t<e;t++){const o=_t[t],a=o.z;let n=t-1;for(;n>=0&&_t[n].z>a;)_t[n+1]=_t[n],n--;_t[n+1]=o}return}va.length<e&&(va=new Uint32Array(e),si=new Uint32Array(e),fn=new Array(e));for(let t=0;t<e;t++)va[t]=_t[t].z;or(e,_t,va,fn,si,0),or(e,fn,si,_t,va,8),or(e,_t,va,fn,si,16),or(e,fn,si,_t,va,24)}function or(e,t,o,a,n,i){ri.fill(0);for(let s=0;s<e;s++)ri[o[s]>>>i&255]++;let r=0;for(let s=0;s<256;s++){const l=ri[s];ri[s]=r,r+=l}for(let s=0;s<e;s++){const l=o[s],f=ri[l>>>i&255]++;a[f]=t[s],n[f]=l}}function g0(e,t,o,a,n){return e=(e-o)*n|0,t=(t-a)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function wx(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function vl(e,t,o,a,n,i,r,s){return(n-r)*(t-s)>=(e-r)*(i-s)&&(e-r)*(a-s)>=(o-r)*(t-s)&&(o-r)*(i-s)>=(n-r)*(a-s)}function bx(e,t){const o=as(e,t)&&qe(e.prev,e,e.next)>0&&qe(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||ns(e,t)&&ns(t,e)&&(qe(e.prev,e,t.prev)!==0||qe(e,t.prev,t)!==0))&&!Mx(e,t)&&(o||zx(e,t))}function qe(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function as(e,t){return e.x===t.x&&e.y===t.y}function uh(e,t,o,a,n=!0){const i=qe(e,t,o),r=qe(e,t,a),s=qe(o,a,e),l=qe(o,a,t);return(i>0&&r<0||i<0&&r>0)&&(s>0&&l<0||s<0&&l>0)?!0:n?!!(i===0&&ar(e,o,t)||r===0&&ar(e,a,t)||s===0&&ar(o,e,a)||l===0&&ar(o,t,a)):!1}function ar(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function Mx(e,t){const o=Math.min(e.x,t.x),a=Math.max(e.x,t.x),n=Math.min(e.y,t.y),i=Math.max(e.y,t.y);let r=e;do{const s=r.next;if(r.x>a&&s.x>a||r.x<o&&s.x<o||r.y>i&&s.y>i||r.y<n&&s.y<n){r=s;continue}if(r.i!==e.i&&s.i!==e.i&&r.i!==t.i&&s.i!==t.i&&uh(r,s,e,t))return!0;r=s}while(r!==e);return!1}function ns(e,t){return qe(e.prev,e,e.next)<0?qe(e,t,e.next)>=0&&qe(e,e.prev,t)>=0:qe(e,t,e.prev)<0||qe(e,e.next,t)<0}function zx(e,t){let o=e,a=!1;const n=(e.x+t.x)/2,i=(e.y+t.y)/2;do{const r=o.next;o.y>i!=r.y>i&&n<(r.x-o.x)*(i-o.y)/(r.y-o.y)+o.x&&(a=!a),o=r}while(o!==e);return a}function hh(e,t){const o=x0(e.i,e.x,e.y),a=x0(t.i,t.x,t.y),n=e.next,i=t.prev;return e.next=t,t.prev=e,o.next=n,n.prev=o,a.next=o,o.prev=a,i.next=a,a.prev=i,a}function C2(e,t,o,a){const n=x0(e,t,o);return a?(n.next=a.next,n.prev=a,a.next.prev=n,a.next=n):(n.prev=n,n.next=n),n}function is(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),p0&&mx(e.prev,e.next)}function x0(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function kx(e,t,o,a){let n=0;for(let i=t,r=o-a;i<o;i+=a)n+=(e[r]-e[i])*(e[i+1]+e[r+1]),r=i;return n}function Sx(e,t,o,a,n){function i(h,d,u,p,m,v,g){const x=h-p/2,y=h+p/2,w=d-m/2,b=d+m/2,M=u-v/2,S=u+v/2;for(const A of[x,y])t([A,w,M],[A,w,S],[A,b,S],[A,b,M],g);for(const A of[w,b])t([x,A,M],[y,A,M],[y,A,S],[x,A,S],g);for(const A of[M,S])o(x,y,w,b,A,g)}o(0,e,1.43,8.15,.095,3);for(let h=0;h<60;h++)i((h+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const h of[2.41,4.92,5.23,7.77])i(e*.5,h,.16,e,.095,.096,1);for(let h=0;h<12;h++){const d=3.12+h*6.82;for(const u of[-1,1])i(d+u*.31,4.85,.539,.442,6.56,.74,4);i(d,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[h,d]of[[7.5,14.4],[67.6,26.8]])i(h,5.24,1.19,d,.22,2.03,4),i(h,5.09,1.2,d-.05,.08,2,6),i(h,5.22,2.23,d,.139,.068,1);for(const[h,d,u,p]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((u+p)/2,h+1.01,d,p-u,.059,.063,1),i((u+p)/2,h+.14,d,p-u,.046,.048,1);for(let m=u;m<p;m+=1.46)i(m,h+.52,d,.033,1.04,.045,1)}const r={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},s=1.96,l=33.57,f=-4.15,c=27.8;i(c,l-.084,f-.16,11.86,.098,.128,1),i(c,l+.77,f-.22,11.86,.075,.075,1);for(const[h,d]of[..."PALACE"].entries()){const u=r[d],p=u.flat(),m=c+(2.5-h)*2.02+.76;i(m-.72,l+.44,f-.22,.075,1.15,.075,1);const v=([x,y],w)=>[m-s*x,l+s*y,w],g=sx(p.flat(),u.length>1?[u[0].length]:[]);for(const x of[f,f-.155]){const y=a(...v(p[0],x),5);for(const w of p.slice(1))a(...v(w,x),5);for(const w of g)n.push(y+w)}for(const x of u)x.forEach((y,w)=>{const b=x[(w+1)%x.length];t(v(y,f),v(b,f),v(b,f-.155),v(y,f-.155),5)})}}const _2=73,T2=962.57,Ax=1044.04;function Px(){const e=[],t=[],o=[];function a(d,u,p,m){const v=T2+d;return e.push(743.07+(v-1004.25)*.06035+p,u,v-p*.06035),t.push(d,u,p,m),e.length/3-1}function n(d,u,p,m,v){const g=e.length/3;for(const x of[d,u,p,m])a(...x,v);o.push(g,g+1,g+2,g,g+2,g+3)}const i=Ax-T2,r=i/_2;function s(d,u,p,m,v,g){n([d,p,v],[d,m,v],[u,m,v],[u,p,v],g)}function l(d,u,p){n([0,d,.09],[i,d,.09],[i,d,u],[0,d,u],p)}for(let d=0;d<6;d++){const u=9.74+d*2.965,p=u-.89,m=u+.89;s(0,i,p,m,.09,0);for(let v=0;v<=_2;v++){const g=v*r;s(g-.041,g+.041,p,m,.162,1);for(const x of[g-.041,g+.041])n([x,p,.09],[x,m,.09],[x,m,.162],[x,p,.162],1)}for(const v of[p,m])l(v,.27,2),s(0,i,v-.034,v+.034,.273,1);s(0,i,m,d===5?26.59:p+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const d of[0,i])n([d,8.15,.04],[d,26.59,.04],[d,26.59,.27],[d,8.15,.27],2);Sx(i,n,s,a,o);const f=new be;f.setIndex(o),f.setAttribute("position",new ve(e,3)),f.setAttribute("panel",new ve(t,4)),f.computeBoundingBox();const c=new B({uniforms:{daylight:U,...Ha,...An,...ce,waveTime:Ve},side:Be,vertexShader:`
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
   ${Dl}
   ${ms}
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
   }`}),h=new fe(f,c);return h.name="Palace · Eteläranta 10",h.layers.enable(1),h}const Cx=`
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
`;function _x(){const e=[],t=[],o=[],a=[];let n=893;const i=()=>(n=n*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const f=(l+i())/16,c=(s+i())/16,h=.061+.055*i(),d=i()*6.283;for(let u=0;u<2;u++){const p=h*(1-u*.114),m=d+u*1.57,v=.106+.051*i(),g=.79+.36*i(),x=e.length/3,y=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((y+.5+.48*w)*.25,b),e.push(f,w,c),a.push(p,m,v,g);o.push(x,x+1,x+2,x+2,x+1,x+3)}}const r=new be;return r.setAttribute("position",new ve(e,3)),r.setAttribute("blade",new ve(a,4)),r.setAttribute("uv",new ve(t,2)),r.setIndex(o),r}let L2,I2;function Tx(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const a=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*a(),l=a()*2-1,f=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),c=5+51*a(),h=1+a()*2;t.fillStyle="rgb("+Math.round(98+a()*157)+",0,0)",t.beginPath(),t.moveTo(s-h,96),t.quadraticCurveTo(s-h+l*8,c+18,f,c),t.quadraticCurveTo(s+h+l*8,c+18,s+h,96),t.fill()}const n=new oo(e);return n.premultiplyAlpha=!0,n}function ph(e,t){const{ground:o,grid:a}=e,i=e.compact?6:10,r=i+6;I2??(I2=Tx());const s=new B({uniforms:{daylight:U,waveTime:Ve,turf:{value:I2},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:Be,alphaToCoverage:!0,vertexShader:`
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
  `});L2??(L2=_x());const l=new Me(L2,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let f,c;const h=(u,p)=>ep(a,u,p),d=new re;return u=>{const p=u.position.x-l.position.x,m=u.position.z-l.position.z;if(p<-i||p>Po+i||m<-i||m>Po+i||Math.abs(u.position.y-h(p,m))>i+3){l.visible=!1;return}const v=Math.floor(p/2),g=Math.floor(m/2);if(v!==f||g!==c){f=v,c=g;let x=0;for(let y=v-r/2;y<v+r/2;y++)for(let w=g-r/2;w<g+r/2;w++){if(y<0||w<0||y>=608||w>=608||(y-v)**2+(w-g)**2>(i/2+2)**2)continue;const b=y*2,M=w*2,S=Math.floor((b+1)*768/Po)+768*Math.floor((M+1)*768/Po);t[S>>3]&1<<(S&7)&&(d.elements[0]=h(b,M),d.elements[1]=h(b+2,M),d.elements[2]=h(b,M+2),d.elements[3]=h(b+2,M+2),d.elements[4]=(y*71+w*937)%1021/1021,d.elements[5]=(y*581+w*43)%1031/1031,d.setPosition(b,0,M),l.setMatrixAt(x++,d))}l.count=x,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}let Ur=0;const y0=new Map,w0=new Map,Ta=32,dn=1216/Ta,F2=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function mh(e,t,o){return[D2(e,t,6),D2(e,o,9)]}function vh(e,t,o,a){Ur++;const n=e.y*65536+e.x,[i,r]=a??mh(e,t,o);i?y0.set(n,i):y0.delete(n),r?w0.set(n,r):w0.delete(n)}function D2({x:e,y:t},o,a){if(!(o!=null&&o.length))return;const n=new Array(dn*dn),i=new Map,r=e*1216,s=t*1216;function l(c){var m;const h=Math.max(0,Math.floor((Math.min(c.a,c.u)-r-a)/Ta)),d=Math.min(dn-1,Math.floor((Math.max(c.a,c.u)-r+a)/Ta)),u=Math.max(0,Math.floor((Math.min(c.b,c.v)-s-a)/Ta)),p=Math.min(dn-1,Math.floor((Math.max(c.b,c.v)-s+a)/Ta));for(let v=u;v<=p;v++)for(let g=h;g<=d;g++)(n[m=v*dn+g]??(n[m]=[])).push(c)}function f(c,h,d,u){const p=F2(c,h);i.has(p)||i.set(p,[]);const m=Math.hypot(d-c,u-h);if(m<.1)return;const v={a:c,b:h,u:d,v:u,length:m,dx:(d-c)/m,dz:(u-h)/m};return i.get(p).push(v),v}for(let c=0;c<o.length;c+=4){const h=o[c]+1216*e,d=o[c+1]+1216*t,u=o[c+2]+1216*e,p=o[c+3]+1216*t,m=f(h,d,u,p);m&&(m.reverse=f(u,p,h,d),m.reverse.reverse=m,l(m))}for(const c of i.values())for(const h of c){let d=.59;for(const u of i.get(F2(h.u,h.v))||[]){const p=h.dx*u.dx+h.dz*u.dz;p>d&&(d=p,h.next=u)}}return{cells:n,left:r,top:s}}const b0=Array.from({length:4},()=>new Float64Array(2));function R2(e,t,o){for(let a=0;a<24&&t>e.length&&e.next;a++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const kc=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),E2=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function nr(e,t,o,a){return o+t>=0?R2(e,t+o,b0[a]):R2(e.reverse,e.length-t-o,b0[a])}function Lx(e,t,o,a,n){const i=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!i)return;const r=i.cells[Math.floor((t.x-i.left)/Ta)+dn*Math.floor((t.z-i.top)/Ta)];if(!r)return;const s=t.angle*Math.PI/180,l=Math.sin(s),f=-Math.cos(s);let c=1/0,h,d;for(const w of r){const b=w.dx*l+w.dz*f;if(Math.abs(b)<.64)continue;const M=Math.min(w.length,Math.max(0,(t.x-w.a)*w.dx+(t.z-w.b)*w.dz)),S=w.a+M*w.dx,A=w.b+M*w.dz,z=(t.x-S)**2+(t.z-A)**2;if(z>(a?81:36))continue;const k=o?Math.min(a?26:5,Math.abs((S-o.x)*w.dz-(A-o.z)*w.dx)*(a?6:1.6)):0,P=z+12*(1-Math.abs(b))+k;P>=c||(c=P,h=b>0?w:w.reverse,d=b>0?M:w.length-M)}if(!h)return;const u=a?Dn/2:14,p=a?u/2:u/3,m=nr(h,d,u,0),v=nr(h,d,p,1),g=nr(h,d,-p,2),x=nr(h,d,-u,3),y=kc(v,g);if(a){t.x=h.a+d*h.dx,t.z=h.b+d*h.dz;const w=Math.cos(y),b=Math.sin(y),M=(n==null?void 0:n.bends)??[0,0,0,0];for(let S=0;S<4;S++){const A=b0[S];M[S]=(A[0]-t.x)*w-(A[1]-t.z)*b}t.railOffsets=M}else{t.x=(v[0]+g[0])*.5,t.z=(v[1]+g[1])*.5;const w=(n==null?void 0:n.bends)??[0,0];w[0]=E2(kc(m,v),y),w[1]=E2(kc(g,x),y),t.hinges=w}return t.angle=(360-y*180/Math.PI)%360,n?(n.x=t.x,n.z=t.z,n):{x:t.x,z:t.z}}function Ix(e,t,o,a){const n=e.mode==="train",i=o>=e.lastTime&&o-e.lastTime<(n?5:4),r=e.railBuffer??(e.railBuffer={x:-0,z:-0,angle:-0,bends:n?[-0,-0,-0,-0]:[-0,-0],rawX:-0,rawZ:-0,rawAngle:-0,stable:!1,revision:Ur,platforms:a});if(e.lastTime=o,i&&r.stable&&r.revision===Ur&&r.platforms===a&&t.x===r.rawX&&t.z===r.rawZ&&t.angle===r.rawAngle){t.x=r.x,t.z=r.z,t.angle=r.angle,n?t.railOffsets=e.track?void 0:r.bends:t.hinges=r.bends;return}const s=r.x,l=r.z,f=e.track,c=i&&e.rail;r.rawX=t.x,r.rawZ=t.z,r.rawAngle=t.angle,r.revision=Ur,r.platforms=a,n?(t.railOffsets=void 0,e.track=tp(t,a,i?e.track:void 0),e.track&&(r.x=t.x,r.z=t.z,e.rail=r)):t.hinges=void 0,e.track||(e.rail=Lx(n?w0:y0,t,c,n,r)),r.angle=t.angle,r.stable=!!(c&&e.rail&&f===e.track&&s===r.x&&l===r.z)}function Fx(e){const t=[],r=h=>459.96-(h-110)*.0476;function s(h,d,u,p,m,v,g,x=0){const y=new $n().setFromEuler(new Ga(0,.0475,x,"YXZ"));t.push([new re().compose(new F(h,d,u),y,new F(p,m,v)),new Fe(g).convertLinearToSRGB()])}const l=82.5/40;for(let h=0;h<=40;h++){const d=110.35+h*l;if(s(d,34.71,r(d)+.99,.088,1.93,.11,11318711),h===40)break;const u=d+l/2;for(const p of[-1,1])s(u,35.04,r(u)+.99,Math.hypot(l,1.18),.063,.075,11318711,p*Math.atan2(1.18,l));s(d,34.18,r(d)+1.48,.11,.14,1.27,6186345)}for(const h of[34.45,35.65])s(151.6,h,r(151.6)+.99,82.64,.092,.125,11318711);for(const h of[133,169.5]){const d=h===133?43.9:28.6;s(h,34.73,r(h)+8,d,.15,.86,6186345);for(const u of[7.6,8.4]){s(h,35.46,r(h)+u,d,.04,.045,3356995);for(let p=-d/2;p<d/2;p+=2.5)s(h+p,34.8,r(h+p)+u,.044,1.42,.043,6186345)}}for(const[h,d,u,p,m]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(h,34.84,d,u+.35,1.11,p+.34,3356995),s(h,35.67,d,u,.92,p,11318711),s(h,36.16,d,u+.09,.07,p+.09,m?3356995:14277071);for(const v of[-1,1]){for(let g=0;g<6;g++)s(h+v*u*.5,35.41+.09*g,d,.046,.048,p-.16,6186345);s(h,36.22,d+v*(p*.5-.08),u,.055,.067,6186345)}if(m){for(let v=0;v<20;v++){const g=(v+.5)*Math.PI/10,x=.82*Math.cos(g),y=.82*Math.sin(g);s(h+x,36.26,d+y,.082,.14,.08,11318711)}for(let v=-6;v<=6;v++)s(h,36.22,d+v*.12,2*Math.sqrt(.62-(v*.12)**2),.034,.058,6186345)}else s(h,36.21,d,u,.052,.044,6186345)}const f=new eo;f.setAttribute("part",new N0(new Uint8Array(f.attributes.position.count).fill(6),1));const c=new Me(f,e,t.length);return t.forEach(([h,d],u)=>{c.setMatrixAt(u,h),c.setColorAt(u,d)}),c.layers.enable(1),c.computeBoundingSphere(),c}function ga(e,t,o,a,n){const i=new eo(t,a-o,n).translate(0,(a+o)/2,0);return i.setAttribute("part",new N0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const gh=[ki([ga(0,1.42,-.07,.06,.92),ga(1,1.32,.06,.21,.82)]),ki([ga(0,2.1,-.08,.14,1.28),ga(2,1.96,.14,1.02,1.16),ga(3,2,1.02,1.09,1.19)]),ki([ga(4,.64,-.42,.84,.56),ga(5,.78,.84,.94,.72)])],xh=new B({uniforms:{daylight:U,...ce},vertexShader:`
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
   }`});function Dx(){return Fx(xh)}function Rx(e,t){const o=new Me(gh[t],xh,e.length),a=new re;for(let s=0;s<e.length;s++){const[l,f,c,h,d,u,,p]=e[s],m=Math.cos(h)*p,v=Math.sin(h)*p,g=t===2?0:d*m+u*v,x=t===2?0:u*m-d*v;a.set(m,0,-v,l,g,p,x,f,v,0,m,c,0,0,0,1),o.setMatrixAt(s,a)}o.layers.enable(1),o.computeBoundingSphere();const{center:n,radius:i}=o.boundingSphere,r=new Tl;return r.position.copy(n),o.position.copy(n).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new Gt,i+780,.03),r}async function Ex(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const a=await we("/roofs/"+e.key+".json",{signal:t.signal});if(!a.ok)throw Error(a.status);const n=await a.json();if(t.signal.aborted)return;for(let i=0;i<gh.length;i++){const r=n.filter(([l,,f,,,,c])=>c===i&&!(e.copper&&l>175&&l<180&&f>457&&f<463));if(!r.length)continue;const s=Rx(r,i);e.group.add(s),o.groups.push(s)}ra()}catch(a){t.signal.aborted||console.warn("Roof details unavailable",a)}}function Ux(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,ra()}}const yh=new kt,qx=new B({uniforms:{daylight:U,viewport:{value:yh}},transparent:!0,depthWrite:!1,side:Be,forceSinglePass:!0,vertexShader:`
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
 }`});function jx(e,t){if(!(t!=null&&t.length))return;const o=new Ll;o.setAttribute("position",new ve([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const a=new Fn(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new je(a,3,0)),o.setAttribute("endPoint",new je(a,3,3)),o.setAttribute("gauge",new je(a,2,6)),o.boundingSphere=new Ne(new F(608,55,608),870);const n=new fe(o,qx);n.position.set(e.x*1216,0,e.y*1216),n.onBeforeRender=i=>i.getDrawingBufferSize(yh),n.visible=!1,e.group.add(n),e.wires=n}function Vx(e,t){const o=[],a=[];function n(f,c,h,d,u){for(const p of[f,c,h,f,h,d])o.push(...p),a.push(u)}function i(f,c,h,d,u){const p=(v,g,x)=>[f+v*u+x*d,c+g,h-v*d+x*u];function m(v,g,x,y,w,b,M,S=0){const A=K=>p(v+(K&1?y:-y)*.5,g+(K&2?w:-w)*.5+(K&4?S:-S)*.5,x+(K&4?b:-b)*.5),z=A(0),k=A(1),P=A(2),_=A(3),C=A(4),T=A(5),D=A(6),O=A(7);n(z,P,_,k,M),n(C,T,O,D,M),n(P,D,O,_,M),n(z,k,T,C,M),n(z,C,D,P,M),n(k,_,O,T,M)}return{pt:p,box:m}}for(const{ux:f,uz:c,stop:h}of e){if(!h)continue;const{x:d,z:u,tail:p}=h,m=t(d,u),{box:v,pt:g}=i(d,m,u,f,c);for(const x of[-1,1]){const y=x*.762;for(let w=-12;w<p;w+=4){const b=Math.min(w+4,p),M=k=>{const[P,,_]=g(y,0,k);return t(P,_)-m},S=M(w),A=M(b),z=(S+A)/2;v(y,z+.017,(w+b)/2,.083,.15,b-w,1,A-S),v(y,z+.102,(w+b)/2,.073,.035,b-w,2,A-S)}v(y,.18,2.25,.25,.19,4.14,3),v(y,.33,2.25,.165,.22,4.08,4),v(y,.85,.58,.21,1.08,.29,4),v(y,1.35,1.14,.2,.17,1.43,4),v(y,.874,2.57,.196,.24,2.26,4,-.92),v(y,.86,1.63,.153,.18,1.71,4,.86),v(y,.5,3.8,.26,.23,.49,4);for(const w of[.47,1.15,2.4,3.45,4.04])v(y,.229,w,.34,.23,.149,3),v(y+x*.176,.25,w,.034,.074,.079,2);v(y,1.105,.255,.47,.48,.29,1),v(y,1.105,.114,.52,.52,.15,3),v(y,1.1,.022,.49,.49,.044,0)}for(const x of[.55,1.67,3.84])v(0,x>2?.48:1.32,x,1.53,.174,.159,4);v(0,1.082,.524,2.3,.345,.216,4),v(0,1.107,.388,.79,.292,.061,3),v(0,1.107,.348,.68,.193,.038,5);for(const x of[-1,1])v(x*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,xp-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let f=0;f<5;f++){const c=f===0?.032:-12.54-(f-1)*15.96;s(c,10.15,18.54,.8,.68,37.05,7);for(const h of[1.05,13.54,26.03,36.4])s(c,6.95,h,.56,6.99,.64,7),s(c,4.86,h,.62,1.25,.7,3),s(c,5.46,h,.625,.102,.706,4),s(c,9.71,h,.87,.49,.94,7)}for(let f=0;f<8;f++){const c=-4.63-f*8;for(let h=0;h<6;h++){const d=3.12+h*6.04;s(c,10.28,d,.37,.28,3.66,3),s(c,10.108,d,.28,.09,3.55,10)}}for(let f=0;f<6;f++)s(-32,9.85,1.14+6.04*f,64,.31,.22,3);const l=new be;return l.setAttribute("position",new ve(o,3)),l.setAttribute("finish",new N0(a,1)),l}function Wx(e,t,o=Vx(e,H)){const a=new B({uniforms:{daylight:U,grain:t,...ce},side:Be,vertexShader:`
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
    }`}),n=new fe(o,a);return n.name="Central station track ends",n.layers.enable(1),n}let li;const wh={value:null},bh={value:!1};let U2=!1;function Bx(e,t,o){d1(),!(U2||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(U2=!0,ca("/ravintola.jpg",!0,a=>{wh.value=a,bh.value=!0}))}function Nx(){if(li)return li;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return li=new oo(e),li.anisotropy=4,li}function Sc({index:e,attributes:t,center:o,radius:a}){const n=new be;for(const[i,{array:r,itemSize:s}]of Object.entries(t))n.setAttribute(i,new le(r,s));return e&&n.setIndex(new le(e,1)),n.boundingSphere=new Ne(new F().fromArray(o),a),n}function Mh(e,t,o,a){e.concourse=o.map((i,r)=>{const s=r===1,l=Sc(i),f=new B({uniforms:{daylight:U,...ce,hands:iv,minerals:_u,...Ha,granitePhoto:wh,graniteReady:bh,signs:{value:Nx()},finishes:{value:i.palette}},transparent:s,depthWrite:!s,vertexShader:`
 uniform vec4 finishes[64];
 attribute float surfaceId;
 varying vec2 plate;varying vec4 tint;varying vec3 N,P;
 void main(){vec4 pigment=finishes[int(surfaceId)];plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${xe}
 ${ms}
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
 gl_FragColor=vec4(airlight(eye,c),${s?".43":"1."});}`}),c=new fe(l,f);return r===2&&(e.entrance=c),s||(c.layers.enable(1),vs(c,i.boxes,r===2?Bx:d1,!0)),e.group.add(c),c});const n=Wx(t,e.ground.material.uniforms.grain,Sc(a.ends));e.trackEnds=n,e.group.add(n),e.concourse.push(n),A5(e,H,a.entries.map(i=>i.map(Sc)))}const q2=[2558.06,2825.84],$x=Math.atan2(.0609,.99814),Ox=`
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
#endif`;function Gx(){const e=[],t=[];function o(r,s,l,f,c){for(const h of[r,s,l,r,l,f])e.push(...h),t.push(c)}const a=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);a.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}a.push([2.45,1.58,1,0]);for(let r=1;r<a.length;r++){const s=(c,h,d)=>{const[u,p,m,v]=a[c];return[u+m*h,p+v*h,d]},l=r-1,f=r;o(s(l,0,6.8),s(f,0,6.8),s(f,0,19.18),s(l,0,19.18),0);for(const[c,h]of[[6.8,-1],[19.18,1]]){const d=c+h*.27;o(s(l,0,c),s(f,0,c),s(f,0,d),s(l,0,d),1),o(s(l,0,d),s(f,0,d),s(f,.47,d),s(l,.47,d),r%2===0?2:1),o(s(l,.47,d),s(f,.47,d),s(f,.47,c-h*.08),s(l,.47,c-h*.08),1)}}const n=new be;n.setAttribute("position",new ve(e,3)),n.setAttribute("tone",new ve(t,1));const i=new fe(n,new B({uniforms:{daylight:U,...ce},side:Be,vertexShader:`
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
    }`}));return i.position.set(q2[0],0,q2[1]),i.rotation.y=-$x,i.layers.enable(1),i.layers.enable(2),i}const j2=[2622.58,2941.96],Hx=Math.atan2(.475,.88),Xx=`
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
#endif`;function Yx(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function Zx(){const e=[];function n(c,h,d,u,p,m=0){const v=c.index?c.toNonIndexed():c;v.translate(h,d,u);const g=v.attributes.position.count,x=new Float32Array(g*4),y=new Fe(p).convertLinearToSRGB();for(let w=0;w<g;w++)x.set([y.r,y.g,y.b,m],4*w);v.setAttribute("finish",new le(x,4)),e.push(v)}function i(c,h,d,u,p,m=0,v=32){n(new Ln(h,c,u-d,v),0,(u+d)/2,0,p,m)}for(const[c,h,d,u]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])n(new eo(h,d,h-.08),-.04,c,.1,u);for(let c=0;c<4;c++){const h=c*Math.PI/2,d=(p,m)=>[Math.sin(h)*p-.04,m,Math.cos(h)*p+.1],u=new E1(1.33,.11,6,40).rotateY(h);n(u,...d(6.095,39.85),13945534);for(const p of[0,Math.PI/2])n(new eo(2.36,.071,.056).rotateZ(p).rotateY(h),...d(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let c=0;c<16;c++){const h=c*Math.PI/8;for(const[d,u,p,m]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])n(new Ln(m,m,p,6),d*Math.sin(h),u+p/2,d*Math.cos(h),3425863)}for(const c of[53.53,54.04])n(new E1(1.55,.026,5,32).rotateX(Math.PI/2),0,c,0,3425863);const r=new Gt;r.position.set(j2[0],0,j2[1]),r.rotation.y=-Hx;const s={value:0},l=new fe(ki(e),new B({uniforms:{daylight:U,...ce,lamp:s},vertexShader:`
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
    }`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const f=new fe(new $t(1,1),new B({uniforms:{lamp:s,daylight:U},depthWrite:!1,transparent:!0,blending:B0,vertexShader:`varying vec2 v;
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
    }`}));return f.position.y=54,f.layers.enable(2),r.add(f),l.onBeforeRender=()=>{s.value=Yx(Ve.value)?1:0},r.release=()=>{for(const c of r.children)c.geometry.dispose(),c.material.dispose();r.removeFromParent()},r}const V2=1/(.883**2+.469**2),xa=10266285,No=13949146,ci=3621709,W2=9868431;function Kx(){const e=[];function t(n,i,r,s,l,f,c,h=0,d=0,u=0){const p=new $n().setFromEuler(new Ga(0,-Math.atan2(.469,.883)-h,d,"YXZ")),m=new re().compose(new F(-1357+(.883*n-.469*r)*V2,i,2730+(.469*n+.883*r)*V2),p,new F(s,l,f));e.push({mat:m,color:c,emit:u})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let n=1;n<o.length;n++){let p=function(v,g,x,y,w,b,M,S=0,A=0){t(i+(l-i)*v-Math.sin(h)*x,g,r+(f-r)*v+Math.cos(h)*x,y,w,b,M,h,S,A)};const[i,r,s]=o[n-1],[l,f,c]=o[n],h=Math.atan2(f-r,l-i),d=Math.hypot(l-i,f-r),u=Math.round(d/1.56);p(.5,11.67,.04,d,.33,.41,ci),p(.5,11.91,.16,d,.14,.21,No);const m=Math.atan2(c-s,d);p(.5,(s+c)/2-.32,.1,Math.hypot(d,c-s),.57,.3,xa,m),p(.5,(s+c)/2-.63,.18,Math.hypot(d,c-s),.058,.09,No,m,1);for(let v=0;v<u;v++){const g=v/u,x=s+(c-s)*g;p(g,(x+11.62)/2,.035,.063,x-11.62,.145,ci),v%4===0&&p(g,(x+11.7)/2,.158,.104,x-11.7,.22,xa)}if(n===1||n===4)for(const v of[.18,.55,.88])p(v,6.45,-3,.82,10.48,1.08,W2),p(v,11.18,-3,1.38,.96,2.1,ci),p(v,3.06,-3,1.09,1.12,1.37,W2),p(v,3.72,-3,.93,.27,1.16,15181359)}const a=(n,i,r,s,l,f,c=.18,h=0)=>t(10.415+n,i,-64.64+.00234*n-c,r,s,l,f,.00234,0,h);for(let n=-9;n<=9;n++)a(n*1.55,11.3,.085,16.35,.18,n%3===0?xa:ci,.088),n%3===0&&a(n*1.55,15.28,.14,8.48,.36,No,.24);for(const n of[6.65,10.8,15.2,19.49])a(0,n,29.88,.124,.23,xa,.12);a(0,11.38,29.94,1.15,.42,7424050,.24);for(let n=-95;n<=95;n++)a(n*.155,11.38,.129,1.12,.055,n%3?11500626:11633755,.474);a(0,10.84,29.92,.057,.086,No,.49,1),a(0,19.6,30.2,.23,.44,No,.16);for(const n of[-9.3,-3.1,3.1,9.3]){a(n,6.23,4.76,.64,1.26,ci,.72),a(n,5.92,4.54,.08,.23,No,1.2,1),a(n,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])a(n+i*2.25,4.48,.14,3.08,1.25,xa,.72),a(n+i*.045,4.48,.075,2.92,.122,xa,.33),a(n+i*1.12,3.34,2.19,.24,.135,xa,.33),a(n+i*1.12,4.44,2.19,.078,.135,No,.33),a(n+i*.17,4.4,.046,.64,.077,No,.44)}return e}function Qx(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new oo(e);return o.anisotropy=4,o}function Jx(e=Qx()){const t=Kx(),o=new eo;o.setAttribute("emit",new yt(Float32Array.from(t,i=>i.emit),1));const a=new B({uniforms:{daylight:U,signMap:{value:e},...ce},vertexShader:`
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
    }`});a.addEventListener("dispose",()=>e.dispose());const n=new Me(o,a,t.length);return t.forEach(({mat:i,color:r},s)=>{n.setMatrixAt(s,i),n.setColorAt(s,new Fe(r).convertLinearToSRGB())}),n.computeBoundingSphere(),n.layers.enable(1),n.layers.enable(2),n}const e6=`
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
`;function t6(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new Ll,o=new Fn(e,8);t.setAttribute("aperture",new je(o,4,0)),t.setAttribute("radiance",new je(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const a=new At().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=a.expandByScalar(16).getBoundingSphere(new Ne);const n={value:1},i=new B({uniforms:{height:n,daylight:U},transparent:!0,depthWrite:!1,blending:B0,vertexShader:`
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
    }`}),r=new fe(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new bt;return r.onBeforeRender=l=>{n.value=l.getCurrentViewport(s).w},r}function o6(e){if(e.nightWindows&&(e.nightWindows.visible=!U.value),U.value||e.nightJob)return;const t=e.nightJob=new AbortController;we("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let a=new Float32Array(o);if(e.key==="9327-4742"&&(a=bd(a,0)),!a.length)return;const n=t6(a);n.visible=!U.value,e.nightWindows=n,e.group.add(n)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function a6(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function n6(e){const t=[],o=[],a=[],n=[],i=e(219.56,399.54),r=new eo,s=new Ln(.5,.5,1,12),l=.05786,f=l+Math.PI/4,c=new F,h=new F,d=new Ga;let u=l;function p(x,y,w,b,M,S,A,z,k=0){const P=Math.cos(u),_=Math.sin(u),C=219.56+y*P+b*_,T=399.54+b*P-y*_;d.set(k,u,0,"YXZ");for(const D of x.index.array)c.fromBufferAttribute(x.attributes.position,D),c.set(c.x*M,c.y*S,c.z*A).applyEuler(d),h.fromBufferAttribute(x.attributes.normal,D).applyEuler(d),t.push(c.x+C,c.y+i+w,c.z+T),o.push(h.x,h.y,h.z),a.push(x.attributes.uv.getX(D),x.attributes.uv.getY(D)),n.push(z)}const m=(...x)=>p(r,...x),v=5.98-i;m(0,v-.073,0,7.92,.055,7.92,2);for(let x=0;x<4;x++){u=l+Math.PI/2*x,m(0,v-.147,3.951,8,.296,.113,0),m(0,v-.017,3.955,8,.032,.144,1),m(3.84,(v-.61)/2,3.84,.186,v+.39,.186,0),m(3.85,.106,3.85,.254,.49,.254,1),p(s,3.663,v/2-.13,3.755,.119,v+.23,.119,1);for(const y of[.26,1.58,2.77])m(3.715,y,3.76,.241,.038,.15,0);m(0,v-.23,.094,7.83,.21,.174,0);for(let y=1;y<=5;y++)m(y*.657,v-.102,1.968,.039,.096,3.91,0);m(0,v-.264,2.855,4.35,.055,.046,1)}for(let x=0;x<4;x++){u=l+x*Math.PI/2;for(const y of[-1.724,1.724])m(y,v-.182,2.855,.018,.162,.018,0);m(0,v-.296,2.855,4.35,.014,.025,0)}u=f,m(0,1.228,0,2.648,2.45,2.19,3),m(0,.026,0,2.55,.305,2.14,0),m(0,2.487,0,2.75,.102,2.28,1),m(0,2.56,0,2.77,.061,2.31,0);for(const[x,y,w,b,M]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const S=new $t,A=S.attributes.uv;for(let z=0;z<4;z++){const k=A.getY(z),P=A.getX(z);A.setXY(z,(304+P*641)/1200,1-(w+(b-w)*k)/900)}p(S,0,(x+y)/2,M,2.612,y-x,1,x===.126?4:5)}for(const x of[-1.322,1.322]){for(const y of[-1.086,1.108])m(x,1.317,y,.041,2.49,.044,1);for(let y=0;y<9;y++)m(x,1.29,-.953+y*.225,.019,2.27,.015,0)}for(const x of[-.429,.429])m(x,1.44,1.135,.045,.65,.051,0),m(x,.99,1.146,.025,.225,.039,1);for(const x of[.111,1.765,2.54])m(0,x,1.132,2.686,.032,.048,1);m(0,1.107,1.238,2.776,.046,.33,1),m(0,1.082,1.365,2.778,.028,.049,0);for(const x of[-.707,.707])m(x,2.588,1.186,1.41,.066,.094,1),m(x,2.574,1.209,1.31,.048,.077,6);for(const x of[-1.1,1.1])m(x,2.727,1.12,.041,.225,.041,1);p(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),m(0,1.141,-1.099,1.054,2.19,.047,0),m(0,1.141,-1.13,.97,2.128,.035,3);for(let x=0;x<13;x++)m(.07,1.59+x*.029,-1.156,.516,.019,.036,0);for(const x of[-1.06,0,1.06])m(1.369,2.734,x,.035,.15,.043,0);u=l,p(s,3.172,.414,3.657,.549,1.063,.549,1),p(s,3.172,.943,3.657,.561,.078,.561,0),p(s,3.172,.984,3.657,.432,.017,.432,7);const g=new be;for(const[x,y,w]of[["position",t,3],["normal",o,3],["uv",a,2],["kind",n,1]])g.setAttribute(x,new ve(y,w));return g}function i6(e){const t={value:null},o={value:!1},a=new B({uniforms:{daylight:U,...ce,grain:e,picture:t,ready:o},vertexShader:`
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
   }`}),n=new fe(n6(H),a);n.layers.enable(1);let i;return n.updatePhoto=()=>{i??(i=ca("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},n.release=()=>{i==null||i.dispose(),n.geometry.dispose(),a.dispose()},n}const s6=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function r6(e={value:null}){const t=[],o=[],a=[];for(const[s,l,f,c,h]of s6){let m=function(x,y,w,b,M){const S=t.length/3;for(const[A,z,k,P=0,_=0]of[x,y,w,b])t.push(s+A*u-k*p,z,l+A*p+k*u),o.push(P,_,M,A);a.push(S,S+1,S+2,S,S+2,S+3)},v=function(x,y,w,b,M,S){m([x,w,M,0,0],[y,w,M,1,0],[y,b,M,1,1],[x,b,M,0,1],S)},g=function(x,y,w,b,M,S=1,A=.162){v(x,y,w,b,M,S);for(const z of[x,y])m([z,w,A],[z,b,A],[z,b,M],[z,w,M],S);for(const z of[w,b])m([x,z,A],[y,z,A],[y,z,M],[x,z,M],S);A>.19&&v(x,y,w,b,A,S)};const d=Math.hypot(c-l,f-s),u=(f-s)/d,p=(c-l)/d;g(0,d,1.66,19.09,.166,0,-.08);for(const[x,y,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])g(0,d,x,y,w,b);for(let x=0;x<d-.52;x+=.57)g(x,x+.15,17.92,18.82,.38,1,.313);if(h.length>1){const x=s<850?.194:d-.194;g(x-.062,x+.062,2.51,17.92,.47,5,.329);for(let y=3;y<17.5;y+=2.38)g(x-.087,x+.087,y,y+.056,.494,2,.294)}for(const x of h){const y=x/16,w=h.length===1,b=x===39||x===239;for(const[M,S]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const A=M===11.03;if(M===6.51&&w)continue;const z=b&&M===6.51?7.53:M;v(y-.65,y+.65,z,S,.192,3);for(const k of[-1,1]){const P=y+k*.705;g(P-.075,P+.075,z-.06,S+.085,.315),A&&g(P-.055,P+.055,z-.44,z-.08,.37)}if(g(y-.65,y+.65,S,S+.083,.315),g(y-.809,y+.809,z-.137,z,.391),A&&(g(y-.903,y+.903,S+.12,S+.25,.421),g(y-.969,y+.969,S+.25,S+.34,.501),b||w))for(const k of[-1,1]){const P=y+k*.99;m([P,S+.32,.42],[y,S+.89,.42],[y,S+1.02,.42],[P,S+.45,.42],1)}}if(w||b){const M=w?1.27:.723,S=w?6.97:4.99;v(y-M,y+M,2.1,S,.293,4);for(const A of[-1,1]){const z=y+A*.124;g(z-.028,z+.028,3.54,3.91,.37,8,.296);const k=y+A*(M+.15);g(k-.135,k+.135,2.17,S+.16,.48),g(k-.21,k+.21,S-.13,S+.18,.567)}if(g(y-M-.43,y+M+.43,S+.18,S+.41,.62),w){for(const A of[-1,1]){const z=y+A*1.52;g(z-.116,z+.116,2.33,6.83,2.488,2,2.256),g(z-.178,z+.178,2.2,3.012,2.55,1,2.19)}for(const A of[-1,1]){const z=y+A*1.859;m([z,7.165,2.74],[z,7.165,.24],[z,8.295,.24],[z,7.747,1.49],5)}g(y-1.83,y+1.83,6.83,7.17,2.74,5,.24),m([y-1.88,7.17,2.74],[y+1.88,7.17,2.74],[y+1.88,8.295,.24],[y-1.88,8.295,.24],5),g(y-.051,y+.051,18.9,27.34,0,1,-.101);for(let A=0;A<24;A++){const z=(k,P)=>[y+k*.143,24.93+P*2.15,0,k/24,P];m(z(A,0),z(A+1,0),z(A+1,1),z(A,1),6)}}}else v(y-.532,y+.532,3.065,3.84,.236,7),g(y-.61,y+.61,3.84,3.93,.273)}}const n=new be;n.setIndex(a),n.setAttribute("position",new ve(t,3)),n.setAttribute("panel",new ve(o,4));const i=new B({uniforms:{grain:e,daylight:U,...An,...ce,waveTime:Ve},side:Be,vertexShader:`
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
  ${Dl}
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
  }`}),r=new fe(n,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}const l6=`
varying vec3 world,faceNormal;
varying vec2 st;
void main(){
 world=position;faceNormal=normal;
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,c6=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,copperRoof,grain;
${Rd}
uniform vec2 origin;
uniform bool daylight;
varying vec3 world,faceNormal;
varying vec2 st;
${xe}
${ge}
${gs}
${ox}
${e6}
${Xx}
${Ox}
#ifdef WEST_OFFICES
${yp}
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
}`;function x1(e){const t=new qt(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function f6(e,t,o,a){if(!t)return;let n=0;for(const i of e){if(await Ye(a&&i.small?48:125),!o())return;i.photo??(i.photo=x1(i.bitmap)),t.initTexture(i.photo),a==null||a(n++)}}function M0(e,t){const o=["grill","palace","frontage","lattice"][t];if(e[o])return;const a=e.ground.material.uniforms.grain,n=[i6,Px,r6,Dx][t](a);return e[o]=n,e.group.add(n),n}function qr(e,t,o,a){if(e.key==="9327-4742"&&(e.copper=ca("/roofs/kaivokatu.jpg",!1,null,8),!e.bindings))for(let n=0;n<4;n++)M0(e,n);e.key==="9325-4744"&&(e.terminalFrame=Jx(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=Gx(),e.group.add(e.jetty),e.church=Zx(),e.group.add(e.church));for(const n of t)n.photo??(n.photo=x1(n.bitmap));e.city=t.map(({vertices:n,indices:i,boxes:r,blob:s,small:l,normals:f,min:c,max:h,center:d,radius:u,photo:p},m)=>{const v=new be;v.setIndex(new le(i,1)),v.setDrawRange(0,i.length);const g=new _l(n,5);v.setAttribute("position",new je(g,3,0)),v.setAttribute("uv",new je(g,2,3)),v.setAttribute("normal",new le(f,4,!0)),v.boundingBox=new At(new F(...c),new F(...h)),v.boundingSphere=new Ne(new F(...d),u);const x=new B({defines:e.key==="9327-4742"?{WEST_OFFICES:1}:e.church?{SUOMENLINNA:1}:/^932[56]-474[34]$/.test(e.key)?{WEST_TERMINAL:1}:{},vertexShader:l6,fragmentShader:c6,side:Be,uniforms:{daylight:U,...Xa,...ce,...tx,roofLimit:{value:h[1]},photo:{value:p},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:a},aerial:e.ground.material.uniforms.aerial,patches:e.ground.material.uniforms.patches,pageTable:e.ground.material.uniforms.pageTable,resident:e.ground.material.uniforms.resident,horizon:{value:o},origin:{value:new kt(e.x*1216,e.y*1216)}}}),y=new fe(v,x);return y.layers.enable(1),vs(y,r,void 0,!0),y.userData.source=s,l&&(y.userData.upgrade="/city/base/"+e.key+"-"+m+".webp"),y.userData.original="/city/"+e.key+"-"+m+".webp",e.group.add(y),y})}function zh(e){var t,o,a;a6(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),Od(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const n of e.city||[]){(a=n.userData.fetch)==null||a.abort(),n.userData.source=null,n.userData.full=null;const i=n.material.uniforms.photo.value;i.image.close(),i.dispose(),n.geometry.dispose(),n.material.dispose()}}let Ac=0;function d6(e,t,o,a,n,i,r,s){if(!e.city)return;Lg(e,r,n,s),o6(e),e.grill&&Math.hypot(t-219.56,o-399.54,a)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,a)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,a)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,a)<1200),e.lattice&&(e.lattice.visible=a<590&&Math.hypot(t-152,o-463)<575),Bm(e,t,o,a,n,i,r);const l=e.compact?1024:2048;for(const f of e.city){if(Ac>=2)return;const{min:c,max:h}=f.geometry.boundingBox,d=Math.hypot(Math.max(c.x-t,t-h.x,0),Math.max(c.z-o,o-h.z,0),a*.6),u=f.material.uniforms.photo,p=d<440?l:d>690?l/2:u.value.image.width;if(p<u.value.image.width&&a>720&&Math.max(c.x-t,t-h.x,c.z-o,o-h.z)<440&&Ul())continue;const m=f.userData;if(m.loading||p===u.value.image.width||!m.source)continue;m.loading=!0,Ac++;const v=p===1024&&m.upgrade?we(m.upgrade,{signal:(m.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}).then(g=>(m.source&&(m.source=g,m.upgrade=null),g)):p<=1024?m.source:m.full??(m.full=we(m.original,{signal:(m.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}));Promise.resolve(v).then(g=>Fo(g,{resizeWidth:p,resizeQuality:"high"})).then(async g=>{if(await Ye(),!m.source){g.close();return}const x=x1(g);if(r&&g.width>=2048&&!await Ud(r,x,m.fetch.signal,()=>!!m.source))return;const y=u.value;u.value=x,y.image.close(),y.dispose()}).catch(()=>{m.source=null}).finally(()=>{Ac--,m.loading=!1})}}const Pc=new Xt,u6=new re,B2=new F,h6=24;function p6(e){const t=new Xt,o=new F;let a;function n(r,s){if(s){if(Pc.setFromProjectionMatrix(u6.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),a&&o.distanceToSquared(r.position)<40**2){let f=0;for(;f<6;f++){const c=Pc.planes[f],h=t.planes[f];if(c.distanceToPoint(o)-h.distanceToPoint(o)+(e+40)*c.normal.distanceTo(h.normal)>=h6)break}if(f===6)return!1}t.copy(Pc),o.copy(r.position)}const l=a!==s||s;return a=s,l}function i(r,s,l){if(!a)return!1;B2.set(r,s,l);for(let f=0;f<6;f++)if(t.planes[f].distanceToPoint(B2)<-57)return!0;return!1}return{refresh:n,outside:i}}const N2=new Xt,m6=new re,ir=new F,un=6,$2=1216/un;function v6(e,t,o,a){const n=new Uint8Array(e.count),i=new Array(un*un),r=e.instanceMatrix;for(let u=0;u<e.count;u++){ir.fromArray(r.array,16*u+12);const p=Math.max(0,Math.min(un-1,Math.floor((ir.x+608)/$2))),m=Math.max(0,Math.min(un-1,Math.floor((ir.z+608)/$2))),v=n[u]=p+un*m;(i[v]??(i[v]=new At)).expandByPoint(ir.add(t))}for(const u of i)u==null||u.expandByScalar(32);const s=new Uint8Array(i.length);a.instanceMatrix=o.instanceMatrix,a.instanceColor=o.instanceColor;let l=-1;a.boundingSphere=e.boundingSphere,a.onBeforeRender=e.onBeforeRender,a.visible=!1,a.count=0;let f=-1;function c(u){u.clearUpdateRanges(),u.addUpdateRange(0,a.count*u.itemSize),u.needsUpdate=!0}function h(u){return new yt(new Float32Array(e.count*u.itemSize),u.itemSize).setUsage(Mt)}function d(u,p=!1){N2.setFromProjectionMatrix(m6.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));let m=l!==a.instanceMatrix.version,v=!0,g=!1;for(let y=0;y<i.length;y++){const w=i[y];if(!w)continue;const b=N2.intersectsBox(w)&&w.distanceToPoint(u.position)<1601;b?g=!0:v=!1,s[y]!==+b&&(m=!0),s[y]=+b}if(e.visible=v,a.visible=g&&!v,!a.visible||(p&&a.instanceMatrix===o.instanceMatrix&&(a.instanceMatrix=h(r),a.instanceColor=h(e.instanceColor),m=!0),!m&&f===e.instanceColor.version))return;f=e.instanceColor.version;let x=0;for(let y=0;y<n.length;y++)s[n[y]]&&(m&&a.instanceMatrix.copyAt(x,r,y),a.instanceColor.copyAt(x++,e.instanceColor,y));a.count=x,m&&c(a.instanceMatrix),l=a.instanceMatrix.version,c(a.instanceColor)}return{partial:a,update:d}}function g6(){const e=[],t=[],o=[],a=[],n=new F(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(d,u,p,m){e.push(d.x,d.y,d.z),t.push(u.x,u.y,u.z),o.push(p,m)}function l(d,u){let p=new F(0,0,1),m=0;for(let v=0;v<d.length;v++){const[g,x]=d[v],y=d[Math.min(d.length-1,v+1)][0].clone().sub(d[Math.max(0,v-1)][0]).normalize();p.addScaledVector(y,-p.dot(y)).normalize();const w=y.clone().cross(p);v&&(m+=g.distanceTo(d[v-1][0]));const b=e.length/3;for(let M=0;M<=u;M++){const S=2*Math.PI*M/u,A=p.clone().multiplyScalar(Math.cos(S)).addScaledVector(w,Math.sin(S)),z=d===c?[.083,.062,.015][v]??0:0,k=5*S+.48*Math.sin(2*S)+.22*v,P=.5+.5*Math.cos(k),_=x*(1+.095*Math.sin(3*S+.42*v))+z*P*P,C=A.clone();if(z){const T=z*P*Math.sin(k)*3/_;C.addScaledVector(p,-Math.sin(S)*T).addScaledVector(w,Math.cos(S)*T).addScaledVector(y,.23+.31*P).normalize()}if(s(g.clone().addScaledVector(A,_),C,-2+M/u,m*1.6),M&&v){const T=b+M,D=T-u-1;a.push(D-1,D,T,T,T-1,D-1)}}}}function f(d,u,p,m){const v=e.length/3,g=u.clone().sub(d).normalize(),x=g.clone().cross(n).normalize().applyAxisAngle(g,m);for(const y of[0,.5,1]){const w=d.clone().lerp(u,y);w.y+=.043*Math.sin(Math.PI*y);for(const b of[0,1]){const M=w.clone().addScaledVector(x,(b-.5)*p),S=M.clone().addScaledVector(g,.23).addScaledVector(x,(b-.5)*.49).normalize();s(M,S,b,y)}}for(const y of[v,v+2])a.push(y,y+1,y+2,y+1,y+3,y+2)}const c=[];for(const[d,u,p,m]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])c.push([new F(d,u,p),m]);l(c,20);for(let d=0;d<17;d++){const u=d/17,p=d*2.39996+.28*r(),m=new F(Math.cos(p),0,Math.sin(p)),v=m.clone().cross(n),g=c[4+Math.floor(u*4)][0].clone(),x=.56*Math.sqrt(1-u*u)+r()*.13,y=g.clone().addScaledVector(m,x*.32).addScaledVector(v,.14*r()-.07),w=m.clone().multiplyScalar(x).addScaledVector(v,.17*r()-.085);w.y=-.32+.98*u+.17*r(),y.y=Math.max(g.y+.055,w.y-.16);const b=y.clone().lerp(w,.58).addScaledVector(v,.11*r()-.055);b.y+=.09*r()-.045,l([[g,.023-.012*u],[y,.018-.008*u],[b,.011],[w,.004]],5);for(let S=0;S<4;S++){const A=S%2===0?1:-1,z=S<2?y:b,k=z.clone().lerp(w,.58).addScaledVector(v,A*(.13+.14*r()));k.y+=.22*r()-.054,l([[z,.009],[k,.0025]],3);const P=k.clone().addScaledVector(m,.26+.22*r()).addScaledVector(v,.14*A);P.y+=.36*r()-.09;const _=z.clone().lerp(k,.38),C=r()*Math.PI;f(_,P,.45+.26*r(),C),P.y+=.14,f(_,P,.44+.15*r(),C+1.45)}const M=w.clone().addScaledVector(m,.22);M.y+=.25,f(b,M,.48,p),f(b,M,.48,p+1.55)}const h=new be;for(const[d,u,p]of[["position",e,3],["normal",t,3],["uv",o,2]])h.setAttribute(d,new ve(u,p));return h.setIndex(a),h.computeBoundingSphere(),h}function x6(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const a=()=>(o=o*16807%2147483647)/2147483647;function n(r,s,l,f,c){t.strokeStyle="rgb(78,100,0)",t.lineWidth=c,t.beginPath(),t.moveTo(r,s),t.lineTo(l,f),t.stroke()}n(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,f=256+s*(89+115*a())*(.62+.38*Math.sin(r/18*Math.PI)),c=Math.max(51,l-62-95*a());n(252,l,f,c,2.4);for(let h=0;h<16;h++){const d=.14+.85*a(),u=252+(f-252)*d,p=l+(c-l)*d,m=(h%2?1:-1)*a()*1.34,v=Math.atan2(c-l,f-252)+m,g=19+25*a(),x=g*(.23+.14*a()),y=90+89*a()+37*d;t.save(),t.translate(u,p),t.rotate(v);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,x*w,g*.46,x*w,g,0),t.closePath(),t.fillStyle="rgb("+Math.round(y+w*24)+","+Math.round(128+w*85*Math.cos(v))+",255)",t.fill();t.restore()}}const i=new oo(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const kh=new hd().load("/bough.png");kh.premultiplyAlpha=!0;const Sh={value:null};let O2=!1;function y6(){O2||(O2=!0,ca("/bark.webp",!0,e=>{e.wrapS=e.wrapT=mo,e.anisotropy=4,Sh.value=e,qi.uniforms.hasBark.value=!0}))}function Ah(e){const t=[],o=[],a=[];function n(s,l,f,c,h){const d=t.length/3;for(const[u,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,l,f),o.push(u,p,c,h);a.push(d,d+1,d+2,d,d+2,d+3)}function i(s,l,f,c){const h=t.length/3,d=l.clone().sub(s).normalize(),u=d.clone().cross(new F(1,0,0)).normalize(),p=d.clone().cross(u);for(let m=0;m<5;m++){const v=m*Math.PI*.4,g=u.clone().multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v));for(const[w,b]of[[s,f],[l,c]])t.push(...w.clone().addScaledVector(g,b).toArray()),o.push(g.x,g.z,-1,0);const x=h+m*2,y=h+(m+1)%5*2;a.push(x,y,y+1,x,y+1,x+1)}}if(e){i(new F(0,-1.23,0),new F(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new F(.01,-.86+s*.093,.012),new F(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,f=(s+.5)/15,c=.65*Math.sqrt(4*f*(1-f));n(Math.cos(l)*c,(f-.5)*1.27,Math.sin(l)*c,.458+.123*Math.sin(s*7.23),l)}n(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,f=(s+.5)/4,c=.44*Math.sqrt(4*f*(1-f));n(Math.cos(l)*c,(f-.5)*.88,Math.sin(l)*c,.89,-1-l)}n(0,0,0,.82,-1.39)}const r=new be;return r.setAttribute("position",new ve(t,3)),r.setAttribute("cluster",new ve(o,4)),r.setIndex(a),r.boundingSphere=new Ne(new F,1.42),r}const Ph=`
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
`;let Ch;const y1={value:null},w6=Il(()=>{Ch=g6()}),b6=Il(()=>{y1.value=x6()}),Ua=Se()?53:91,qi=new B({uniforms:{daylight:U,waveTime:Ve,...ce,leaves:y1,bark:Sh,hasBark:{value:!1}},side:Be,alphaToCoverage:!0,vertexShader:`
    uniform bool daylight;
    uniform float waveTime;
    ${Ph}
    ${ge}
    ${xe}
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      mat4 placement=modelMatrix*instanceMatrix;
      vec3 center=placement[3].xyz;
      detail=1.-smoothstep(${Ua-30}.,${Ua}.,distance(cameraPosition,center));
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
    }`});function M6(e,t,o,a){const n=Math.min(t.count,Ua<60?64:128),i=new Me(Ch,qi,n);i.setColorAt(0,new Fe),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Float32Array(n*3),s=new Float32Array(n),l=new Uint32Array(n),f=new At,c=new re,h=new Xt;let d=0;const u=Ua+23,p=40,m=new F(1/0,0,0),v=new Uint32Array(t.count),g=new Uint32Array(n),x=[];let y=0;const w=t.instanceMatrix.array;let b,M,S;function A(_){const C=16*_;return(w[C+12]-b)**2+(w[C+13]-M)**2+(w[C+14]-S)**2}function z(_,C){return A(_)-A(C)}e.add(i);function k(_){if(!d||!_.layers.test(i.layers))return;h.setFromProjectionMatrix(c.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let C=0,T=!1;for(let D=0;D<d;D++){const O=g[D],K=O*16,G=w[K+12]+o+608,q=w[K+13],de=w[K+14]+a+608;if((G-_.position.x)**2+(q-_.position.y)**2+(de-_.position.z)**2>(Ua+1)**2)continue;const Pt=s[D],ao=2*w[K+5]+.1;f.min.set(G-Pt,q-ao,de-Pt),f.max.set(G+Pt,q+ao,de+Pt),h.intersectsBox(f)&&((C>=i.count||l[C]!==O)&&(l[C]=O,i.instanceMatrix.copyAt(C,t.instanceMatrix,O),i.instanceColor.setXYZ(C,r[3*D],r[3*D+1],r[3*D+2]),T=!0),C++)}i.count=C,i.visible=C>0,T&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function P(_){if(b=_.position.x-o-608,M=_.position.y,S=_.position.z-a-608,x.length=0,M<u+95&&Math.abs(b)<608+u&&Math.abs(S)<608+u){if(m.distanceToSquared(_.position)>=p*p){m.copy(_.position),y=0;for(let T=0;T<t.count;T++)A(T)<(u+p+1)**2&&(v[y++]=T)}for(let T=0;T<y;T++){const D=v[T];A(D)<u*u&&x.push(D)}x.length>n&&(x.sort(z),x.length=n)}if(d===x.length){let T=0;for(;T<x.length&&x[T]===g[T];)T++;if(T===x.length)return}const C=t.instanceColor;for(let T=0;T<d;T++){const D=g[T];C.setX(D,C.getX(D)-1)}g.set(x),d=x.length,i.visible=!1,i.count=0;for(let T=0;T<x.length;T++){const D=x[T],O=Math.floor(C.getZ(D)),K=O===4||O===12||O===15||O===17||O===18;s[T]=(K?2.5:1.65)*Math.hypot(w[D*16],w[D*16+2])+.1,r[3*T]=C.getX(D),r[3*T+1]=C.getY(D),r[3*T+2]=C.getZ(D),C.setX(D,r[3*T]+1)}C.needsUpdate=!0,d&&y6()}return{select:P,draw:k}}const gl=293,z6=Ah(!0),k6=Ah(!1),Ho=new B({uniforms:{daylight:U,waveTime:Ve,...ce,bough:{value:kh}},alphaToCoverage:!0,vertexShader:`
    attribute vec4 cluster;
    uniform float waveTime;
    ${Ph}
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
      float keep=instanceColor.r>1.?smoothstep(${Ua-30}.,${Ua}.,distance(cameraPosition,center)):1.;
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
    }`});function _h(e){var t;Ho.userData.checked||(Ho.userData.checked=!0,!e.sceneSamples&&!((t=e.getContext().getContextAttributes())!=null&&t.antialias)&&(qi.alphaToCoverage=!1,qi.defines={CUTOUT:1},qi.needsUpdate=!0,Ho.alphaToCoverage=!1,Ho.transparent=!0,Ho.depthWrite=!1,Ho.needsUpdate=!0))}const S6=new $t(1,1).rotateX(-Math.PI/2),A6=new B({uniforms:{daylight:U,...ce,foliage:y1,waveTime:Ve},transparent:!0,depthWrite:!1,vertexShader:`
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
 }`});function P6(e,t,o){const n=new F(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage(Mt),e.instanceColor=new yt(new Float32Array(t.count*3),3).setUsage(Mt);let r=-1,s=-1;const l=p6(gl+1);return(f,c)=>{const h=f.position;if(l.refresh(f,c)||s!==e.instanceMatrix.version||h.distanceToSquared(n)>=1600){n.copy(h);const d=t.instanceMatrix,u=h.x-o.x,p=h.z-o.z;e.count=0;for(let m=0;m<t.count;m++){const v=m*16;(d.array[v+12]-u)**2+(d.array[v+13]-h.y)**2+(d.array[v+14]-p)**2>(gl+40+1)**2||l.outside(d.array[v+12]+o.x,d.array[v+13],d.array[v+14]+o.z)||(i[e.count]=m,e.instanceMatrix.copyAt(e.count++,d,m))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,s=e.instanceMatrix.version,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let d=0;d<e.count;d++)e.instanceColor.copyAt(d,t.instanceColor,i[d]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function Th(e,t,o,a,n,i,r){w6(),b6();const[s,l]=t.split("-").map(Number),f=(s-9327)*1216,c=(l-4742)*1216,h=new In,d=new Fe,u=new Me(k6,Ho,o.length/5),p=new At;for(let z=0;z<o.length;z+=5){const k=o[z],P=o[z+1],_=o[z+2],C=o[z+3],T=o[z+4],D=(k*17+P*5)%31/31,G=[4,12,15,17,18].includes(T)?[.119,.236,.192]:T===1||T===3||T===6?[.214,.307,.176]:[.202,.292,.179],q=n[z/5]/255,de=.69+.31*q,Ge=.023*Math.sin(k*1.81+P*.45);h.position.set(k-608,H(f+k,c+P)+C*1.143,P-608),p.expandByPoint(h.position),h.scale.set(_,C,_),h.rotation.y=z,h.updateMatrix(),u.setMatrixAt(z/5,h.matrix),u.setColorAt(z/5,d.setRGB((G[0]+.06*D+Ge)*de,i[z/5]+(G[1]+.027*D+Ge*.6)*de,T+(G[2]-.018*D-Ge*.58)*(.85+.15*q)))}const m=new Me(u.geometry,u.material,0),v=new Me(z6,Ho,u.count),g=new Me(S6,A6,0);g.count=u.count,g.instanceMatrix=u.instanceMatrix;for(let z=0;z<o.length;z+=5){const k=f+o[z],P=c+o[z+1];g.setColorAt(z/5,d.setRGB((H(k+2,P)-H(k-2,P))*.25,(H(k,P+2)-H(k,P-2))*.25,a[z/5]??0))}g.frustumCulled=!1;const x=new Gt;x.add(v,g),u.boundingSphere=p.getBoundingSphere(new Ne),u.boundingSphere.radius+=32,v.boundingSphere=u.boundingSphere,v.onBeforeRender=u.onBeforeRender=_h,r==null||r(u);const y=new Tl;y.add(x,u),p.translate(new F(f+608,0,c+608)),y.position.set(f+608,0,c+608),e.add(y);const w=Kg(y,u),b=P6(v,u,y.position),M=v6(u,y.position,v,m);y.add(M.partial);let S;const A=M6(x,u,f,c);return y.update=z=>{const k=p.distanceToPoint(z.position);x.visible=k<gl+1,u.visible=k<1601,M.partial.visible=!1,u.visible&&z===S&&(!x.visible||z.userData.riding)&&M.update(z,x.visible),x.visible&&(A.draw(z),b(z,S===z||z.isGlazingCamera===!0),g.visible=k<245)},z=>{S=z,w.visible=z.position.distanceToSquared(y.position)<2150*2150,A.select(z)}}let Lh=[];const ie=1216,ss=(e,t)=>[(t/360*16384+8192-9327)*ie,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*ie],bs=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;st=uv;
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
}`,Ms=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${xe}
${ge}
#ifdef STATION
${Cx}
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
}`,qa=Bp(),C6=new B({uniforms:{daylight:U,facades:{value:qa},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+bs.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:Ms+`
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
}`});function G2(e,t){const o=g1(ie*8,Rn,!0),a=l4(e,t),n=o.getAttribute("position");return L6(o,n,a,ie*8),{geo:o,trim:Vg(o,a,Rn,ie*8)}}const _6=(()=>{const e=new Uint8Array(65536);let t=317;for(let a=0;a<e.length;a++)t=t*16807%2147483647,e[a]=t>>>23;const o=new Ht(e,256,256,On);return o.wrapS=o.wrapT=mo,o.generateMipmaps=!0,o.magFilter=it,o.minFilter=Oa,o.needsUpdate=!0,{value:o}})();function Ih([e,t,o,a]){return new Ne(new F(e,t,o),a)}function T6(e,t,o,a,n){const i=new _l(t,6),r=new be;r.setAttribute("position",new je(i,3,0)),r.setIndex(new le(o,1)),r.boundingSphere=Ih(a),r.setAttribute("lane",new je(i,3,3));const s=new B({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:Be,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+bs.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:Ms+`
 varying float halfWidth;
 uniform sampler2D base;
 uniform sampler2D grain;
 ${f1}
 ${o1}
 ${Ed}
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${pu(e.key,!0)}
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
 }`}),l=new fe(r,s);l.renderOrder=1,l.position.copy(e.ground.position),e.group.add(l),vs(l,n,void 0,!0),e.street=l}function L6(e,t,o,a){let n=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),n=Math.min(n,s),i=Math.max(i,s)}e.boundingSphere=new Ne(new F(a/2,(n+i)/2,a/2),Math.hypot(a,a,i-n)/2+.001)}function z0(e,t,o){const{key:a,x:n,y:i,group:r}=e;if(e.tex=o,t.marketLight){const l=new Ht(t.marketLight,1280,512,ud);l.generateMipmaps=!0,l.minFilter=Oa,l.magFilter=it,l.needsUpdate=!0,e.marketLight=l}e.sun=new qt(t.sun),e.sun.anisotropy=4,e.sun.needsUpdate=!0,o.anisotropy=4;const s=new fe(Og(t.terrain),new B({defines:a==="9327-4742"?{STATION:1}:a==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+bs.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:U,grain:_6,...c1,...na,waveTime:Ve,...Pa,...An,...Ar,...ce,marketLight:{value:e.marketLight??null},...lm(),base:{value:U.value?e.sun:o}},fragmentShader:Ms+`
 uniform sampler2D base;
 uniform sampler2D grain;
 ${f1}
 ${o1}
 ${$p}
 ${Ed}
 #ifdef STATION
 uniform sampler2D marketLight;
 #endif
 varying vec3 terrainNormal;
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float soil=texture2D(grain,pos.xz/32.).r-.5;
 float field=texture2D(grain,pos.xz/608.).r-.5;
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${pu(a)}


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
   ${nv}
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
 }`}));vs(s,t.terrain.boxes),s.position.set(n*ie,0,i*ie),s.renderOrder=.5,s.userData.high=t.terrain.high,e.ground=s,r.add(s),t.road.length&&T6(e,t.road,t.roadIndex,t.roadBounds,t.roadBoxes)}function jr(e,t){const o=new Ht(t.horizon,608,608,On);return o.minFilter=o.magFilter=it,o.needsUpdate=!0,e.shadow=o,o}function I6(e,t,o,a){const{key:n,x:i,y:r}=t;t.range<1600&&(ra(),e5());const{tracks:s,grove:l,lamps:f}=o;s&&(Lh=s),o.poles&&(xl??(xl=o.poles));const c=t.group??(t.group=new Gt);e.add(c),eh(n,i,r,f),Au(t,o.walks,o.people),vh(t,o.rails,o.railway,o.graph),jx(t,o.wires),t.grove=l,t.posts=o.posts,l.length&&!t.updateGrove&&(t.updateGrove=Th(c,n,l,o.streetMask,o.irradiance,o.lightCells)),t.ground||z0(t,o,a);const h=t.ground;if(h.material.uniforms.base.value=U.value?t.sun:a,Xg(c,h,t.grid),t.updateLawn??(t.updateLawn=ph(t,o.lawn)),!o.horizon)return;const d=t.shadow??jr(t,o);t.heights=o.heights,o.parts.length&&(t.city||qr(t,o.parts,d,qa),Ex(t),o.landmarks&&(Iu(o.landmarks,h.material.uniforms.aerial),s&&!t.concourse&&Mh(t,s,o.station,o.extras))),t.buildings||Fh(t,o,d)}function Fh(e,t,o){const{xyz:a,uv:n,styles:i,vents:r}=t,{group:s,ground:l}=e;if(!(a!=null&&a.length))return;const f=new be;f.boundingSphere=Ih(t.buildingBounds),f.setAttribute("position",new le(a,3)),f.setAttribute("uv",new le(n,2)),f.setAttribute("style",new le(i,2)),f.setAttribute("normal",new le(t.normals,3,!0));const c=C6.clone();Object.assign(c.uniforms,ce),c.uniforms.daylight=U,c.uniforms.facades.value=qa,c.uniforms.horizon.value=o;const h=new fe(f,c);if(h.position.copy(l.position),s.add(h),e.buildings=h,h.layers.enable(1),r.length){const d=new Me(w1,Dh,r.length),u=new In;r.forEach(([p,m,v],g)=>{u.position.set(p,m+.75,v),u.scale.set(g%3?1.18:2.55,1.8,g%2?1.4:2.2),u.updateMatrix(),d.setMatrixAt(g,u.matrix)}),d.position.copy(h.position),s.add(d),e.roofs=d,d.layers.enable(1)}}const w1=new eo,Dh=lu({vertexColors:!0}),Rh=[];for(let e=0;e<24;e++){const t=w1.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);Rh.push(o,o*1.1,o*1.28)}w1.setAttribute("color",new ve(Rh,3));const nt=new Map,Cc=new Map,Eh=new Map,k0=[];let Un,ro=[],S0=new Set,_c=0;const ea={west:-23,east:17,north:-22,south:10},ta=[ea.west*ie,ea.east*ie,ea.north*ie,ea.south*ie],Vr=new Map,uo=Fg();async function F6(){var o;if(!((o=Ut)!=null&&o["/skyline.bin"]))return;const e=await Yd("/skyline.bin"),t=new B({uniforms:{daylight:U},vertexShader:bs,fragmentShader:Ms+`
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
    }`});for(const{x:a,z:n,positions:i,indices:r}of Gg(e)){const s=9327+a+"-"+(4742+n);if(nt.has(s))continue;const l=new be;l.setAttribute("position",new le(i,3)),l.setIndex(new le(r,1));const f=new fe(l,t);f.position.set(a*ie,0,n*ie),Un.add(f),Vr.set(s,f)}performance.mark("hsl-skyline")}function D6(e){const t=Vr.get(e);t&&(Vr.delete(e),Un.remove(t),t.geometry.dispose(),Vr.size||t.material.dispose())}let Zo;function H2(e,t,o=!1){if(!Zo||e.getRenderTarget())return;const{bindings:a}=Zo,n=performance.now();for(let i=a.length;i>0;i--){const r=a.shift(),s=e.properties.get(r.material).currentProgram;if(s&&!s.isReady()){if(a.push(r),performance.now()-n>2)break;continue}if(o){const l=Zo.staging??(Zo.staging=new Nt(1,1));e.setRenderTarget(l);try{k2(e,t,r,l)}finally{e.setRenderTarget(null)}}else k2(e,t,r);if(performance.now()-n>2)break}}function R6(e,t,o,a,n){if(!t.parts.length)return;const i=a.extensions.has("KHR_parallel_shader_compile");if(!e.compact)return!i||e.key!=="9325-4744"||!t.horizon?void 0:s=>{s||(e.group=new Gt,z0(e,t,o),qr(e,t.parts,jr(e,t),qa),e.linking=!0,uu(a,e.group,n,e.quality,Un).then(()=>{e.linking=!1}))};function r(s){!i||!s||(a.compile(s,n,Un),e.bindings&&s.isMesh&&e.bindings.push(s))}return s=>{var l;if(s?t.landmarks&&(s<=4&&!(e.bindings&&s===3)&&r(M0(e,s-1)),e.bindings&&s===5&&r(M0(e,2)),s===1&&(t.graph=mh(e,t.rails,t.railway)),s===(e.bindings?6:2)&&(t.people=Pu(e,t.walks)),s===(e.bindings?7:3)&&(e.updateLawn=ph(e,t.lawn))):(e.group=new Gt,i&&t.landmarks&&t.horizon&&t.parts.length===8&&(Zo=e,e.bindings=[]),z0(e,t,o),a.initTexture(U.value?e.sun:o),r(e.ground),r(e.street)),t.station&&s===(e.bindings?3:5)){Mh(e,t.tracks,t.station,t.extras);for(const f of e.concourse)r(f)}e.bindings?(s===0&&(qr(e,t.parts,jr(e,t),qa),a.initTexture(e.shadow)),r(e.city[s]),s===1&&sv(t.landmarks,r),s===5&&((l=t.lamps)!=null&&l.length)&&Sg(r),s===2&&(Fh(e,t,e.shadow),r(e.buildings),r(e.roofs)),s===4&&t.grove.length&&(_h(a),e.updateGrove=Th(e.group,e.key,t.grove,t.streetMask,t.irradiance,t.lightCells,r))):s===t.parts.length-1&&t.horizon&&(qr(e,t.parts,e.shadow??jr(e,t),qa),a.initTexture(e.shadow),r(e.city[0]))}}function E6(e){var t,o,a,n,i,r;e.group.traverse(s=>{s.isInstancedMesh&&s.dispose()}),(t=e.blades)==null||t.material.dispose(),(o=e.buildings)==null||o.geometry.dispose(),(a=e.buildings)==null||a.material.dispose();for(const s of[e.ground,e.street,...e.concourse||[]])s==null||s.geometry.dispose(),s==null||s.material.dispose();(n=e.shadow)==null||n.dispose(),(i=e.sun)==null||i.dispose(),(r=e.marketLight)==null||r.dispose(),zh(e)}function U6(e,t,o){Un=e,e.add(ft),F6().catch(n=>console.warn("Opening skyline unavailable",n));const a=Se()?2:3;uo.begin(Se()&&Ut&&!location.search),uo.ready.then(A0);for(let n=0;n<a;n++){const i=new Worker(new URL("/hsl-3d/assets/tile.worker-DQijVw12.js",import.meta.url),{type:"module"});k0.push(i),i.onmessage=async({data:r})=>{var f,c,h,d,u;const s=i.entry;if(r.openingProgress)return uo.progress();if(r.openingDownloaded)return uo.downloaded();uo.release();let l;try{if(r.error)throw Error(r.error);const p=()=>S0.has(s.key);if(!p()||(l=new qt(r.bitmap),l.needsUpdate=!0,await f6(r.parts,t,p,R6(s,r,l,t,o)),!p()))return;for(let m=0;s.linking&&m<24&&p();m++)await new Promise(requestAnimationFrame);await Ye();for(let m=0;m<8&&((f=s.bindings)!=null&&f.length)&&p();m++)await new Promise(requestAnimationFrame);if(!p())return;I6(ft,s,r,l),up(s.group),D6(s.key),nt.set(s.key,s),s.key==="9327-4742"&&performance.mark("hsl-station",{detail:r.parts.length})}catch(p){Eh.set(s.key,performance.now()+3e4),console.warn("Tile unavailable",s.key,p)}finally{if(Zo===s&&(Zo=void 0,(c=s.staging)==null||c.dispose(),s.staging=void 0,s.bindings=void 0),nt.get(s.key)!==s&&(s.group&&!s.group.parent&&E6(s),l==null||l.dispose(),(h=r.bitmap)==null||h.close(),(d=r.sun)==null||d.close(),!s.city))for(const p of r.parts||[])(u=p.photo)==null||u.dispose(),p.bitmap.close();i.entry=null,A0()}}}}function A0(){for(const e of k0)if(!e.entry)for(;ro.length;){const t=ro.shift();if(!(nt.has(t.key)||k0.some(o=>{var a;return((a=o.entry)==null?void 0:a.key)===t.key})||Eh.get(t.key)>performance.now())&&!(t.range>1800&&Xp())){if(!uo.allow(t.key)){ro.unshift(t);return}t.grid=op(t.x,t.y,H),e.entry=t,t.opening=uo.pending,e.postMessage(t);break}}}function X2(e){var t,o,a,n,i,r,s,l,f,c,h;ra(),ft.remove(e.group),e.group.traverse(d=>{d.isInstancedMesh&&d.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(a=e.buildings)==null||a.geometry.dispose();for(const d of e.concourse||[])d.geometry.dispose(),d.material.dispose();Ux(e),zh(e),cm(e),(n=e.shadow)==null||n.dispose(),e.key==="9327-4742"&&Iu(),(i=e.buildings)==null||i.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(r=e.marketLight)==null||r.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(l=(s=e.tex.image)==null?void 0:s.close)==null||l.call(s),(f=e.hi)==null||f.image.close(),(c=e.hi)==null||c.dispose(),eh(e.key),Au(e),vh(e),(h=e.wires)==null||h.geometry.dispose(),nt.delete(e.key)}function q6(e,t,o){var a;for(let n=1163;n<=1167;n++)for(let i=590;i<=593;i++){const r=n+"-"+i,s=n*8-9327,l=i*8-4742,f=Cc.get(r),c=Math.hypot((s+4)*ie-e,(l+4)*ie-t);if(c<9e3+o*1.6&&!f){let w=function(S,A){if(u.aborted)return S.close();h.image&&(h.dispose(),h.image.close()),(A||M.userData.preview)&&(M.userData.preview=A?r:void 0,z2(M.geometry,M.userData.partial?ih:Rn,M.userData.preview)),h.image=S,h.needsUpdate=!0};const h=new qt,d=new AbortController,{signal:u}=d,p="/region/"+r+".webp",m=mf(),{geo:v,trim:g}=m?{geo:Rg(ie*8)}:G2(s,l),x=tl("/opening/"+r+".webp"),y=x??tl(p);async function b(){const S=(y==null?void 0:y.image)??(y&&await y);if(S&&(w(S,!!x),!x||u.aborted||(await uo.imagery,u.aborted)))return;const A=await Ad(p,u);await Ye(),w(A,!1)}const M=new fe(v,new B({vertexShader:bs,uniforms:{daylight:U,base:{value:h},waveTime:Ve,waveField:Pa.waveField},fragmentShader:Ms+`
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
 `}));M.position.set(s*ie,0,l*ie),g&&(M.onBeforeRender=g),M.userData.partial=m,M.userData.request=d,M.renderOrder=2,ft.add(M),Cc.set(r,M),b().catch(S=>{u.aborted||console.warn("Regional photo unavailable",r,S)})}else if(f!=null&&f.userData.partial&&!mf()){const{geo:h,trim:d}=G2(s,l);f.userData.preview&&z2(h,Rn,f.userData.preview),f.geometry.dispose(),f.geometry=h,f.onBeforeRender=d,f.userData.partial=!1}else c>12e3+o*1.6&&f&&(ft.remove(f),f.userData.request.abort(),(a=f.material.uniforms.base.value.image)==null||a.close(),f.material.uniforms.base.value.dispose(),f.material.dispose(),f.geometry.dispose(),Cc.delete(r))}}function Uh(e,t){var a;const o=yu(e,t);return o&&((a=nt.get("9327-4742"))!=null&&a.concourse)?H(e,t)+o+1.4:-1/0}function Wr(e,t){var o;return H(e,t)+((o=nt.get("9327-4742"))!=null&&o.concourse?yu(e,t):0)}let Y2=0,Z2=0,K2="9327-4742";function Sn(e,t,o=!0){var l,f;if(o&&k5(e,t)&&((l=nt.get("9327-4742"))!=null&&l.concourse))return H(e,t)+3.94;const a=Math.floor(e/ie),n=Math.floor(t/ie);(a!==Y2||n!==Z2)&&(Y2=a,Z2=n,K2=9327+a+"-"+(4742+n));const i=(f=nt.get(K2))==null?void 0:f.heights,r=Math.max(Math.abs(e-731),Math.abs(t-437)),s=r<9?60:r<18?37:r<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(s?H(e,t)+s:-1/0,Math.abs(e-2622.58)<1.8&&Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(i==null?void 0:i[Math.floor((t-n*ie)/2)*608+Math.floor((e-a*ie)/2)])||-1/0)}let xl;function qh(){return nt.has("9327-4742")}let sr;function j6(e,t,o,a,n,i){var c,h;if(a>=3900){uo.release(),sr==null&&(sr=performance.now(),ro.length=0,S0.clear()),performance.now()-sr>(Se()?4e3:8e3)&&nt.size&&X2(nt.values().next().value);return}sr=void 0;const r=Hp();r||ix(n,a),a<850&&qa.userData.upgrade(),av(a),a<3900&&q6(e,t,a);const s=o<.8?2450:3650,l=new Xt().setFromProjectionMatrix(new re().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));if(ro=[],a<3900)for(let d=Math.floor(e/ie)-4;d<=Math.floor(e/ie)+4;d++)for(let u=Math.floor(t/ie)-4;u<=Math.floor(t/ie)+4;u++){if(d<ea.west||d>=ea.east||u<ea.north||u>=ea.south)continue;const p=(d+.5)*ie,m=(u+.5)*ie,v=Math.hypot(p-e,m-t);if(v>s||v>1300&&!l.intersectsSphere(new Ne(new F(p,25,m),960))||!i4(d,u))continue;const g=9327+d+"-"+(4742+u),x=d>=-4&&d<4&&u>=-3&&u<4;ro.push({key:g,x:d,y:u,range:v,quality:o,local:x,compact:Se(),url:x?"/tiles/"+g+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+d)+"/"+(4742+u)+".pbf"})}ro.sort((d,u)=>d.range-u.range),uo.focus((c=ro[0])==null?void 0:c.key),S0=new Set(ro.map(d=>d.key));const f=!r&&(!Se()||ro.every(d=>nt.has(d.key)));for(const d of nt.values()){const u=Math.hypot((d.x+.5)*ie-e,(d.y+.5)*ie-t);if(u>s+950){X2(d);continue}if((h=d.updateGrove)==null||h.call(d,n),d.updateLawn(n),r||(f&&Ig(d,i,n),d6(d,e,t,a,n,l,i,f),fm(d,e,t,a,i)),d.trackEnds&&(d.trackEnds.visible=n.position.distanceToSquared(d.trackEnds.geometry.boundingSphere.center)<900*900),d.entrance){const v=n.position;d.entrance.visible=Math.hypot(v.x-140,v.y-12,v.z-396)<950}const p=hm(n.position,d,ie),m=Math.hypot(p,Math.max(0,n.position.y-35));d.wires&&(d.wires.visible=Rt(m,340,d.wires.visible,70)),d.street&&(d.street.visible=Rt(m,520,d.street.visible,90)),d.roofs&&(d.roofs.visible=Rt(m,1050,d.roofs.visible,180)),d.local&&(u>1850&&d.hi&&(U.value||(d.ground.material.uniforms.base.value=d.tex),d.hi.image.close(),d.hi.dispose(),d.hi=null),u<(o<.8?950:1520)&&!U.value&&!d.hi&&!(d.retryNight>performance.now())&&!d.loading&&_c<2&&(_c++,d.loading=!0,we("/ground/"+d.key+".webp").then(v=>{if(!v.ok)throw Error("Ground HTTP "+v.status);return v.blob()}).then(v=>Fo(v,{imageOrientation:"flipY"})).then(async v=>{if(await Ye(),nt.get(d.key)!==d||U.value){v.close();return}const g=new qt(v);g.anisotropy=4,g.needsUpdate=!0,d.hi=g,d.ground.material.uniforms.base.value=g}).catch(v=>{d.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",d.key,v)}).finally(()=>{_c--,d.loading=!1})))}A0()}function V6(e){U.value=e,Un.background.set(e?"#c2daea":"#314b70"),Dh.color.setScalar(e?2.45:1);for(const t of nt.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const rr=[];function W6(e,t,o,a){rr.length=0;const n=o+9;for(const i of nt.values()){const r=i.grove,s=i.x*ie-e,l=i.y*ie-t;if(!(s>n||l>n||s+ie<-n||l+ie<-n)){if(a){const f=i.posts;for(let c=0;c<(f==null?void 0:f.length);c+=2){const h=f[c]+s,d=f[c+1]+l,u=h*h+d*d;u<(o+1)**2&&u>(o-8)**2&&rr.push(h,d,.09)}}if(r)for(let f=0;f<r.length;f+=5){const c=r[f]+s,h=r[f+1]+l;Math.abs(c)<n&&Math.abs(h)<n&&rr.push(c,h,r[f+2])}}}return rr}const fi=new Map;let wo;function B6(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;fi.has(t)||(fi.set(t,null),we("/routes/"+t+".json").then(n=>n.json()).then(n=>fi.set(t,n)).catch(()=>fi.set(t,[])));const o=fi.get(t);if(!(o!=null&&o.length))return;if((wo==null?void 0:wo.id)===e.id&&wo.key===t&&wo.to===e.to)return wo;let a=1/0;wo=null;for(let n of o){const i=n.line.map(([l,f])=>ss(l,f));let r=1/0;for(let l=1;l<i.length;l++){const[f,c]=i[l-1],h=i[l][0]-f,d=i[l][1]-c,u=Math.max(0,Math.min(1,((e.x-f)*h+(e.z-c)*d)/(h*h+d*d||1)));r=Math.min(r,Math.hypot(f+h*u-e.x,c+d*u-e.z))}const s=r+(n.to===e.to?0:60);r<100&&s<a&&(a=s,wo={id:e.id,key:t,to:e.to,line:i,stops:n.stops.map(([l,f,c])=>[...ss(l,f),c])})}return wo}function N6(e,t,o,a,n,i=!1){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let s=!1;e.beginPath();for(let[l,f]of o.line){const c=t(l,f,1);c.visible&&e[s?"lineTo":"moveTo"](c.x,c.y),s=c.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=a,e.lineWidth=3.5,e.shadowColor=a,e.shadowBlur=9,e.stroke(),e.shadowBlur=0}e.strokeStyle=a,e.lineWidth=2,e.fillStyle="white";const r=[];for(let[s,l,f]of o.stops){let c=t(s,l,1);c.visible&&(e.beginPath(),e.arc(c.x,c.y,4,0,Math.PI*2),e.fill(),e.stroke(),!(n>800||r.some(h=>Math.abs(h.x-c.x)<138&&Math.abs(h.y-c.y)<25))&&(r.push(c),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(f,c.x,c.y+17),e.fillText(f,c.x,c.y+17),e.restore()))}e.restore()}function $6(e,t,o,a=Math.random){const n=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=n.get(r.mode);l||n.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(n.size>1&&n.delete(o==null?void 0:o.mode),!n.size)return;const i=r=>r[Math.floor(a()*r.length)];return i(i([...n.values()]))}function O6(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function G6(e,t,o){const a=e[t];let n="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==a.line||l.to!==a.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const f=120-(o-l.time)*3,c=l.speed*3.6;r=Math.max(r,c),n+=(i===void 0||i-l.time>5?"M":"L")+f+" "+c.toFixed(1)+"h-.1",i=l.time}return{path:n,scale:Math.max(40,Math.ceil(r/20)*20)}}function H6(){if(typeof Worker>"u")return;let e,t;const o=()=>{clearTimeout(t),e==null||e.terminate(),e=void 0};try{return e=new Worker(new URL("/hsl-3d/assets/clock.worker-CPGgeGtC.js",import.meta.url),{type:"module"}),e.onerror=o,t=setTimeout(o,15e3),e.onmessage=({data:a})=>{vd(a.hours),a.done&&o()},(a,n)=>e==null?void 0:e.postMessage([a,n])}catch{o()}}function X6(){var e,t;return((t=(e=globalThis.scheduler)==null?void 0:e.yield)==null?void 0:t.call(e))??new Promise(o=>setTimeout(o,0))}async function Y6(e,t,o,a,n=X6){let i=performance.now(),r=0,s=1;const l=new Map;for(const[c,h]of e)l.set(c,{id:c,mode:h.mode,points:h.points.slice()});const f=a.bind(null,l);for(const c of t?[t,o]:[o])for(;!c.read(f,256);){const h=performance.now()-i;h<2||(r=Math.max(r,h),await n(),i=performance.now(),s++)}for(const[c,h]of l){const d=e.get(c);d?d.points=h.points:e.set(c,h)}return{slices:s,peak:Math.max(r,performance.now()-i),reports:o.count}}const nn=[1,1,1e6,1e6,1,100,1],Z6=827475528;function Q2(e){const t=new DataView(e),o=new Uint8Array(e),a=8+nn.length*4;if(o.length<a||t.getUint32(0,!0)!==Z6)throw Error("Invalid replay header");let n=a+t.getUint32(4,!0);const{services:i,count:r,metadata:s}=JSON.parse(new TextDecoder().decode(o.subarray(a,n))),l=new Uint32Array(nn.length),f=new Uint32Array(nn.length);for(let p=0;p<nn.length;p++){l[p]=n;const m=t.getUint32(8+p*4,!0);if(n+=m,m<r||n>o.length)throw Error("Truncated replay column");f[p]=n}if(n!==o.length||!Number.isSafeInteger(r)||r<0)throw Error("Invalid replay size");const c=i.length,h=new Float64Array(c*nn.length);function d(p,m){let v=l[p];const g=f[p];if(v>=g)throw Error("Missing replay value");let x=o[v++];if(x>=128){x&=127;let w=7,b;do{if(v>=g||w>28)throw Error("Invalid replay delta");b=o[v++],x|=(b&127)<<w,w+=7}while(b&128)}if(x===1){if(v+8>g)throw Error("Truncated replay literal");return l[p]=v+8,t.getFloat64(v,!0)}return l[p]=v,x?(x-=2,(h[p*c+m]+=x>>>1^-(x&1))/nn[p]):null}let u=0;return{metadata:s,count:r,read(p,m=r){const v=Math.min(r,u+m);for(;u<v;u++){const g=d(0,0),x=d(1,0),y=i[x];if(!y)throw Error("Invalid replay service");p(g,y[0],y[1],y[2],y[3],d(2,x),d(3,x),d(4,x),d(5,x),d(6,x))}if(u<r)return!1;if(l.some((g,x)=>g!==f[x]))throw Error("Unused replay bytes");return!0}}}const J2=e=>Math.max(3600,e*2.7)+e;function K6(){const e=[],t=[];let o,a=-1/0,n,i,r,s,l,f;return{poses:t,begin(c,h,d,u,p,m=!1,v=0){const g=r-J2(p)-180;return p&&c===o&&c.size===i&&(!m||v===n)&&h>=a&&h-a<(m?.2:.5)&&(m?g>=0&&(d-s)**2+(u-l)**2<=g**2:d===s&&u===l&&p===f)?e:(o=p?c:null,n=v,i=c.size,r=J2(p)+300,s=d,l=u,f=p,t.length=e.length=0,a=h,null)},add(c,h){f&&(h.mode==="ferry"||(h.x-s)**2+(h.z-l)**2<=r*r)&&(e.push(c),t.push(h))}}}function Q6(e,t,o,a={}){const n=e.points;let i=Math.min(e.cursor??0,n.length-1);for(;i>0&&n[i].time>t;)i--;for(;i+1<n.length&&n[i+1].time<=t;)i++;e.cursor=i;const r=n[i],s=n[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return a.id=e.id,a.mode=e.mode,a.line=r.line,a.to=r.to,a.x=r.x+(s.x-r.x)*l,a.z=r.z+(s.z-r.z)*l,a.time=r.time,a.angle=r.angle+((s.angle-r.angle+540)%360-180)*l,a.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,a.delay=r.delay,a}const ia=new Map,La=new Map;let jh=0,Vh=-1/0,ka,Oo,Mi;const b1=["bus","tram","train","metro","ferry"];function Br(e,t,o,a,n,i,r,s,l,f,c){var p;if(!b1.includes(o)||!n||n==="000"||!r||!s)return;const[h,d]=ss(r,s);if(h<ta[0]||h>ta[1]||d<ta[2]||d>ta[3])return;let u=e.get(a);if(u||(u={mode:o,id:a,points:[]},e.set(a,u)),!(((p=u.points.at(-1))==null?void 0:p.time)>=t))return u.points.push({line:n,to:i,x:h,z:d,time:t,angle:l||0,speed:f,delay:c}),e===ia&&u.points.length>45&&u.points.shift(),!0}function J6(){if(globalThis.__HSL_REPLAY__)return;let e,t,o=0;function a(){clearTimeout(t),e==null||e.terminate(),e=void 0}function n(){if(clearTimeout(t),e||document.hidden)return;const i=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-VD2easmQ.js",import.meta.url),{type:"module"});i.onerror=()=>{e===i&&(a(),t=setTimeout(n,15e3))},i.onmessage=({data:r})=>{if(e!==i)return;const s=Date.now()/1e3;let l=!1;for(const f of r)Br(ia,...f)&&Math.abs(s-f[0])<30&&(l=!0);if(l&&(jh++,Vh=performance.now()),s>o){for(const[f,c]of ia)s-c.points.at(-1).time>120&&ia.delete(f);o=s+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(t),t=setTimeout(a,2e4)):n()}),window.addEventListener("pagehide",a),window.addEventListener("pageshow",n),n()}function ey(){return La.size>0||ia.size>2}async function ty(e=!1,t=null){var a;!e&&!t&&J6();const o=H6();if(!e&&((a=Ut)!=null&&a["/replay-start.pack"])){const n=async u=>{const p=await we(u);if(!p.ok)throw Error(u+" HTTP "+p.status);return p.arrayBuffer()},i="/replay-start.pack",r=tl(i)??n(i),s=n("/replay.pack").then(u=>({bytes:u}),u=>({error:u})),l=Q2(await r??await n(i)),f=l.metadata;vd(f.hours);const c=Br.bind(null,La);o==null||o(f.start,f.end),t||(l.read(c),ka=f.start,Oo=f.cutoff,Mi=performance.now());const h=await s;if(h.error)throw h.error;const d=await Y6(La,t?l:null,Q2(h.bytes),Br);if(performance.mark("hsl-replay-ready",{detail:d}),!t){const u=1e3*(Oo-ka-5);Mi+=Math.floor((performance.now()-Mi)/u)*u,Oo=f.end;return}Oo=f.end}else{const n=await(await we(e?"/crossing.json":"/replay.json")).json();n.forEach(i=>Br(La,...i)),ka=n[Math.floor(n.length*.005)][0],Oo=n.at(-1)[0],o==null||o(ka,Oo)}if(t){const n=La.get(t).points,i=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;ka=n.find(r=>r.time>=i).time,Oo=n.at(-1).time}Mi=performance.now()}const lr=[],di=K6();function oy(e,t,o,a=0,n=!1){const i=e-Vh<12e3&&ia.size>2,r=i?Date.now()/1e3-3:ka+4+(e-Mi)/1e3%(Oo-ka-5),s=i?ia:La,l=di.begin(s,r,t,o,a,n,i?jh:0);l||(lr.length=0);let f=0;for(const c of l||s.values()){const h=Q6(c,r,i,c.pose??(c.pose={}));if(h){if(c.mode==="ferry"){const d=c.points,u=c.cursor;i&&(c.sailing=g4(h,c.sailing,d[u],r,d.at(-1))),h.bend=x4(h,d,u)}(c.mode==="tram"||c.mode==="train")&&Ix(c,h,r,Lh),l?di.poses[f++]=h:(lr.push(h),di.add(c,h))}}return l&&(di.poses.length=f),{online:i,time:r,vehicles:lr,local:a?di.poses:lr}}function ay(e,t){return(t?ia:La).get(e)}const L=e=>document.querySelector(e),sa={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},P0={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},ny=[ag,yg,xg,wg,mg];for(const[e,t]of Object.entries({search:pg,plus:dg,minus:rg,home:ig,close:bg,help:ng,region:sg,left:ug,right:hg}))L("#"+e).append(ws(t));const Te=new pd,W=new Cl(45,1,1,9e4);Te.background=new Fe("#314b70");Ag(ft);const iy=_4(Te);vv(ft);const sy=G5(Te,!0);function ry(e,t){var a;const o=sy(e,t);(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!document.hidden&&!St()&&!ye&&!J&&he.extensions.has("KHR_parallel_shader_compile"))for(const n of o)a3(n,xs(he,Tt),!0)})}const Wh=K4(Te,Hu,he,W),Bh=L4(Te);U6(Te,he,W);const ly=d4();Gp(Te);const cy=i5(Te),zi=L("#lighting");let C0;function Nh(e){C0&&(C0.visible=e),V6(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",zi.replaceChildren(ws(e?lg:gg),t),zi.title=e?"Switch to night":"Switch to daylight",zi.setAttribute("aria-label",zi.title)}let $h=!1;try{$h=localStorage.getItem("hsl3d-light")==="day"}catch{}const dt=new URLSearchParams(location.search);let pe;dt.has("perf")&&vo(async()=>{const{frameMonitor:e}=await import("./frame-monitor-CDt63JGC.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{pe=e(he)});const _0=dt.get("flyover"),T0=dt.get("crossing");function Oh(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const L0=dt.get("harbor"),Gh=L0==="day"||L0==="night",I0=dt.get("district"),Hh=I0==="night"||I0==="day",F0=Gh?L0:Hh?I0:dt.get("esplanadi"),Xh=[["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],Yh=F0==="night"||F0==="day",yl=Yh?F0:dt.get("station"),Zh=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],Ya=T0==="day"||T0==="night",ji=Ya?null:dt.get("ride"),Io=ji==="bus"?"6-1082":ji==="tram"?"40-633":ji==="train"?"90-1020":null,Kh=!!Io&&ji!=="train",Qh=ji==="train"?dt.get("view"):null,Jh=!!Io&&dt.get("view")==="seat",fy=Jh||Qh==="window"||Kh&&dt.get("view")==="driver";let jt=!1;const rs=Kh&&dt.get("view")==="front";let gt=!1;const e3=2.99;let Nr=Ya||!!Io;const M1=!Nr&&(_0==="day"||_0==="night");Nh(Io?dt.get("light")!=="night":Ya?T0==="day":M1?_0==="day":yl==="night"?!1:yl==="day"||$h);zi.onclick=()=>{const e=!document.body.classList.contains("day");Nh(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};ty(Ya,Io).catch(console.error);const Oe=L("#overlay"),te=Oe.getContext("2d"),qn=Se(),Tc=new Xt,dy=new re,$r=Xm(qn,window.__hslTicks);delete window.__hslTicks;const wl=Zm(qn),z1=()=>wl.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,z1,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&z1()},{passive:!0});const uy=Ym();let Tt=$r.ceiling,V,j,$o,I,ee,se,Z,N,$,jn="",ct,ye=!1,vt=[],Sa=[],zo=!1,cr=0,ed=-1;const Aa=3900;let J=!1,sn,Or,D0=!1;const R0=()=>J||I>2700||ee>=Aa,t3=()=>!document.hidden&&!ye&&De===null&&I>1e3&&!St()&&wl.rate(performance.now(),!1,I)<=12;function o3(){D0||(D0=!0,vo(()=>import("./overview-CeahOxIH.js"),__vite__mapDeps([9,2,1,3,10])).then(e=>e.loadOverview(L("#atlas"),R0,t3)).then(e=>{Or=e}).catch(e=>{console.warn("Regional map unavailable",e)}))}let Gr=!1,E0=!1,bl=!1;function a3(e,t,o=!1){const a=e.material,n=he.getRenderTarget();try{t&&he.setRenderTarget(t),he.compileAsync(e,W,Te).then(()=>{var i;he.properties.has(a)&&((i=he.properties.get(a).currentProgram)==null||i.getUniforms())}).catch(()=>{})}finally{t&&he.setRenderTarget(n),o&&(t==null||t.dispose())}}function hy(){if(bl=!0,!he.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=Zp();e.set(o.material,o);function a(r){const s=r.material;if(r.isMesh&&!r.children.length&&(s!=null&&s.isMaterial)&&!he.properties.has(s)){if(s.isShaderMaterial){const l=s.vertexShader+s.fragmentShader+JSON.stringify(s.defines)+!!r.isInstancedMesh+!!r.instanceColor+s.side;if(t.has(l))return;t.add(l)}e.set(s,r)}}for(const r of Te.children)r.isInstancedMesh&&a(r);Te.traverse(r=>{(r.parent!==Te||!r.isInstancedMesh)&&a(r)});const n=xs(he,Tt);function i(r){if(document.hidden||St()||J||De!==null||ye){n==null||n.dispose(),bl=!1;return}if(r.timeRemaining()>2){const[s,l]=e.entries().next().value;e.delete(s),(l===o||l.parent&&Te.getObjectById(l.id)===l)&&l.material===s&&!he.properties.has(s)&&a3(l,n)}e.size?requestIdleCallback(i):n==null||n.dispose()}e.size&&requestIdleCallback(i)}function py(e){var t;if(!(document.hidden||St()||De!==null||ye)&&!(qn&&!qh()&&performance.now()<9500)){if(I>=540&&I<1600&&(qn||Pg(e),bl||hy(),oa.warmCabins()),!Gr&&I>=540&&I<1600){if(Gr=wv(he,Te,W,N,$,I),Gr&&xl&&Math.hypot(N-195,$-413)<850){const o=Bh(N,$,I,xl,!0);nu(he,Te,W,o)}return}!E0&&!D0&&I>1e3&&!((t=navigator.connection)!=null&&t.saveData)&&(E0=!0,o3())}}function Vn(e=I){const t=Dt((e-2300)/(Aa-2300),0,1);return se+(Math.PI/2-1e-6-se)*t*t*(3-2*t)}function Bl(e){if(wt(!1),e.mode==="metro"){ee=720,se=1.5707;return}const t=ko(e.mode)[0]*j/(.69*V);ee=Math.max(e.mode==="bus"?53:125,t),se=.64,Z=-2.24-e.angle*Math.PI/180}const Dt=(e,t,o)=>Math.min(o,Math.max(e,t));let ja=!1,Do=null,Ko=0;function n3(){ja=!1,Do=null,N=185,$=515,ee=I=1370,se=.55,Z=-2.38,ye=!1}n3();const hn=L("#flyover");let De=null,Wn=null;function Ml(e){e&&(Do=null),De=e?Wn??0:null,hn.setAttribute("aria-pressed",String(e)),hn.title=e?"Pause flyover":"Fly over Helsinki",hn.setAttribute("aria-label",hn.title);const t=document.createElement("span");t.textContent=e?"Pause":Wn!==null?"Resume":"Flyover",hn.replaceChildren(ws(e?cg:fg),t)}Ml(M1);hn.onclick=()=>{if(wt(!1),De!==null){Wn=De,Ml(!1);return}fa(""),L("#finder").hidden=L("#source").hidden=!0,Ml(!0),Va=-1/0};function Bn(){De===null&&Wn===null||(Wn=null,Ml(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,a;t.type!=="keydown"&&((a=(o=t.target).closest)!=null&&a.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||Bn()},{capture:!0,passive:!0});const fr=L("#viewport");let ls=0,cs=0;function Nl(){const e=window.visualViewport;ls=(e==null?void 0:e.offsetLeft)||0,cs=(e==null?void 0:e.offsetTop)||0,fr.style.left=ls+"px",fr.style.top=cs+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===V&&o===j||(V=t,j=o,fr.style.width=V+"px",fr.style.height=j+"px",i3())}function i3(){$o=Math.min(devicePixelRatio,1.6),he.setPixelRatio(Tt*Math.min($o,Math.sqrt((qn?135e4:195e4)/(V*j)))),he.setSize(V,j),!(Oe.width===Math.floor(V*$o)&&Oe.height===Math.floor(j*$o))&&(Oe.width=V*$o,Oe.height=j*$o,Oe.style.width=V+"px",Oe.style.height=j+"px",te.setTransform($o,0,0,$o,0,0),W.clearViewOffset(),W.aspect=V/j,W.updateProjectionMatrix())}Nl();for(const e of["resize","pageshow","focus"])window.addEventListener(e,Nl);var ld;for(const e of["resize","scroll"])(ld=window.visualViewport)==null||ld.addEventListener(e,Nl);document.addEventListener("visibilitychange",()=>{document.hidden||Nl()});const s3=()=>innerWidth<600?.225:.41;let me=!1,He=!1,Vi=0,fs=0,zl=1;const ui=new Ga(0,0,0,"YXZ");function r3(){Vi=fs=0,zl=1}function $l(e,t){Vi+=e,fs=Dt(fs+t,-1.18,1.18)}function Ol(e,t=!1,o=!1,a=!1){var s;r3(),L("#north").title=e?"Centre ride view":"Face north",L("#follow").title=e?"Unlock camera · Esc to leave ride":"",jt=e&&o&&a;const n=(s=vt.find(l=>l.id===ct))==null?void 0:s.mode;L("#info").classList.toggle("rail",n==="train"),document.body.classList.toggle("seated",jt||n==="train"&&e&&o),L("#seat").setAttribute("aria-pressed",String(jt)),L("#seat").textContent=jt?"Orbit":"Seat",L("#seat").title=jt?"Return to orbit":"Look ahead from the driver's seat",gt!==(e&&o)&&(L("#line").dataset.id=""),gt=e&&o,He=e&&t;const i=He&&!gt;n==="train"&&!jt&&(L("#seat").title="Ride in the passenger compartment");const r=n==="ferry";L("#cab").setAttribute("aria-pressed",String(gt&&!jt)),L("#cab").textContent=gt&&!jt?"Orbit":n==="train"?"Window":"Cab",L("#cab").title=gt&&!jt?"Return to orbit":n==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",L("#alongside").setAttribute("aria-pressed",String(i)),L("#alongside").textContent=i?"Orbit":n==="train"?"Roof":r?"Deck":rs?"Front":"Side",L("#alongside").title=i?"Return to orbit":n==="train"?"Follow the overhead wire from the train roof":r?"Look forward from the upper deck":rs?"Track the cab from ahead":"Travel alongside at street level",e&&wt(!1),me!==e&&Lt.clear(),me=e,W.userData.riding=e,document.body.classList.toggle("chasing",e),L("#chase").setAttribute("aria-pressed",String(e&&!He)),L("#chase").textContent=e&&!He?"Orbit":"Chase"}L("#chase").onclick=()=>Hn(!1);L("#alongside").onclick=()=>Hn(!0);L("#cab").onclick=()=>Hn(!0,!0);L("#seat").onclick=()=>Hn(!0,!0,!0);function Hn(e,t=!1,o=!1){const a=vt.find(n=>n.id===ct);if(!(!a||a.mode==="metro")){if(ye=!0,Ol(!me||e!==He||t!==gt||jt!==o,e,t,o),!me){Bl(a);return}if(He){if(a.mode==="train"){ee=6.2,se=1.04;return}if(a.mode==="ferry"){ee=8.35,se=.9,Z=-a.angle*Math.PI/180+Math.PI;return}if(rs||gt){ee=ko(a.mode)[0]/2+(gt?V<j?2.16:1.55:V/j<.8?11:6.4),se=Math.asin(2.05/ee),Z=-a.angle*Math.PI/180-e3;return}ee=a.mode==="bus"?14.9:25.5,se=Math.asin(2.73/ee),Z=-a.angle*Math.PI/180-2.13;return}ee=ko(a.mode)[0]*.5+(a.mode==="bus"?15:22),a.mode==="train"&&(ee-=24),se=a.mode==="train"?.215:.19,a.mode==="ferry"&&(ee=innerWidth<600?63:48,se=.255),Z=-a.angle*Math.PI/180+(a.mode==="ferry"?s3():.095)}}function to(e){e&&(Do=null),ct=e,Ol(!1),ye=!1,L("#info").hidden=!e}function fa(e){jn=e,to(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const Lc=Object.create(null);function dr(e,t){const o=L(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...b1].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(ws(ny[e-1])),o.style.setProperty("--color",sa[t]);let a=document.createElement("span");a.textContent=P0[t],o.append(a),o.title=P0[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>fa(jn===t?"":t),L("nav").append(o)}fa("");L("#region").onclick=()=>{wt(!1),Do=null,to(null),Z=0,se=1.5707,N=-2800,$=-7800,ee=I=3e4};L("#home").onclick=()=>{wt(!1),n3(),fa("")};function l3(e,t){me?$l(e,t):Et?Gl(e,-t):(Z+=e,t&&(se=Wl(se,-t)))}function c3(e){l3(-e*Math.PI/12,0)}L("#left").onclick=()=>c3(-1);L("#right").onclick=()=>c3(1);L("#north").onclick=()=>me?r3():Et?Gl(-Z,0):Z=0;L("#tilt").onclick=()=>{wt(!1),me&&(Ol(!1),ye=!1),J?(ee=1800,se=.76):se=se>1.5?.76:1.5707};L("#close").onclick=()=>to(null);L("#follow").onclick=()=>{if(me){Ol(!1),ye=!1;return}if(ye=!ye,ye){const e=vt.find(t=>t.id===ct);e&&Bl(e)}};function Nn(e){if(Ee){kl=Dt(kl*e,.45,1.3);return}if(me){zl=Dt(zl*e,.45,1.25);return}Cd(performance.now()),ee=Dt(ee*e,5.5,32e3)}L("#plus").onclick=()=>Nn(.7);L("#minus").onclick=()=>Nn(1.43);const k1=/Mac/.test(navigator.platform);let f3=Bu(k1);const Lt=Tv();let Et=!1,Ee=!1,ds=0,kl=1;const ya={x:0,z:0},ur={x:0,y:0,z:0};let Qo;function wt(e,t=!1){Et===e&&Ee===t||(e||Lt.clear(),t?(Bn(),to(null),Do=null,Ko=0,ds=0,kl=1,I<50&&(N=W.position.x,$=W.position.z),I=ee=5.5,Va=-1/0):Ee&&(I=ee=5.5,se=Math.asin(1.7/I),N-=Math.sin(Z)*I*Math.cos(se),$-=Math.cos(Z)*I*Math.cos(se),e&&(se=.76,I=ee=180,N=W.position.x-Math.sin(Z)*I*Math.cos(se),$=W.position.z-Math.cos(Z)*I*Math.cos(se)),Yr={angle:se,lift:0}),Ee=t,Ee&&!Qo&&vo(()=>import("./walk-hud-cGXtM1WX.js"),[]).then(o=>Qo=o.update).catch(()=>{}),Ee||Qo==null||Qo(),ja=!1,Et=e,f3=Bu(k1),L("#mode-pan").setAttribute("aria-pressed",String(!e)),L("#mode-fly").setAttribute("aria-pressed",String(e&&!Ee)),L("#mode-walk").setAttribute("aria-pressed",String(Ee)),L("#steer").hidden=!e)}L("#mode-pan").onclick=L("#steer").onclick=()=>wt(!1);L("#mode-fly").onclick=()=>wt(!0);L("#mode-walk").onclick=()=>wt(!0,!0);function Gl(e,t){if(ye=!1,Ee){Z+=e,ds=Dt(ds-t,-1.45,1.45);return}const o=I*Math.cos(Vn()),a=Z;Z+=e,se=Wl(se,t);const n=I*Math.cos(Vn());N+=o*Math.sin(a)-n*Math.sin(Z),$+=o*Math.cos(a)-n*Math.cos(Z)}function d3(e,t){ye=!1,ya.x=N,ya.z=$,Lv(ya,Z,e,t),Ee&&(ur.x=N,ur.y=Wr(N,$)+1.7,ur.z=$);const o=Ee&&Nu(ur,ya.x,ya.z,Sn,Uh);N=o?o.x:ya.x,$=o?o.z:ya.z}let u3=-1/0,pn;function h3(e,t){u3=performance.now(),e*e+t*t>16&&Rl(performance.now());const o=2*I*Math.tan(W.fov*Math.PI/360)/j;t/=Math.max(.22,Math.sin(Vn())),d3(e*o,t*o)}function S1(e,t,o,a=0,n=t,i=o){var l;if(Ee){Nn(e),Z+=a;return}if(me){Nn(e),$l(a+(n-t)*.004,(i-o)*.004);return}e!==1&&(pn??(pn=I)),Math.abs(e-1)>.001?Cd(performance.now()):Math.abs(a)>.004&&Rl(performance.now()),t-=ls,o-=cs;const r=(l=W.view)!=null&&l.enabled?W.view.offsetY:0;o+=r,i+=r,n-=ls,i-=cs;const s=u2(t,o,V,j,Z,Vn(),W.fov);if(Z+=a,ee=Dt(I*e,5.5,32e3),!ye){const f=u2(n,i,V,j,Z,Vn(ee),W.fov);N+=s[0]*I-f[0]*ee,$+=s[1]*I-f[1]*ee}I=ee}const us=Cv(S1);for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,us.flush,!0);let Re=null;Oe.addEventListener("wheel",e=>{if(e.preventDefault(),Re)return;const t=f3(e,Et),o=e.deltaMode===1?16:e.deltaMode===2?j:1,a=e.deltaX*o,n=e.deltaY*o;if(me){e.ctrlKey||e.metaKey?Nn(Math.exp(n*.01)):$l(-a*.004,-n*.004);return}if(t==="pinch"){us.push(n*.01,e.clientX,e.clientY,I);return}us.flush(),t==="look"||Et&&t==="orbit"?Gl(a*.008,-n*.003):t==="orbit"?(Z+=a*.004,se=Wl(se,-n*.003)):t==="pan"?h3(a,n):Nn(Math.exp(n*.0018))},{passive:!1});const p3={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==Oe&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(xt.size>=2||[...xt.values()].some(t=>t.pointerType==="touch"))&&(Re={scale:1,rotation:0,x:e.clientX??V/2,y:e.clientY??j/2}))},p3);window.addEventListener("gesturechange",e=>{if(!Re)return;e.preventDefault();const t=e.scale>0?e.scale:Re.scale,o=Number.isFinite(e.rotation)?e.rotation:Re.rotation;us.push(Math.log(Re.scale/t),Re.x,Re.y,I),o!==Re.rotation&&S1(1,Re.x,Re.y,(o-Re.rotation)*Math.PI/180),Re.scale=t,Re.rotation=o},p3);window.addEventListener("gestureend",()=>Re=null,!0);window.addEventListener("blur",()=>{Re=null,xt.clear()});Oe.oncontextmenu=e=>e.preventDefault();let xt=new Map,hs=0;("GestureEvent"in window||!CSS.supports("touch-action","none")||!CSS.supports("overscroll-behavior","none"))&&(Oe.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1}),Oe.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}));Oe.onpointerdown=e=>{e.pointerType==="touch"&&(Re=null),Oe.setPointerCapture(e.pointerId),xt.set(e.pointerId,e),hs=xt.size>1?10:0,L("#finder").hidden=L("#source").hidden=!0};Oe.onpointermove=e=>{const t=xt.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;Oe.style.cursor=m3(e)?"pointer":"grab";return}let o=e.clientX-t.clientX,a=e.clientY-t.clientY;if(hs+=Math.abs(o)+Math.abs(a),xt.size>1){if(xt.size>2){xt.set(e.pointerId,e);return}let n;for(const r of xt.values())r!==t&&(n=r);const i=zv(t,n,e,n);if(i&&!Re){const{scale:r,rotation:s,startX:l,startY:f,endX:c,endY:h}=i;S1(r,l,f,s,c,h)}hs+=10}else me?$l(o*.005,a*.005):!Et&&e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(Z-=o*.006,se=Wl(se,a*.005)):Et?Gl(-o*.005,a*.005):h3(-o,-a);xt.set(e.pointerId,e)};function m3(e){return Sa.find(t=>Math.abs(t.x-e.clientX+ls)<t.w&&Math.abs(t.y-e.clientY+cs)<(t.h||20))}Oe.onpointerup=e=>{var t;if(xt.delete(e.pointerId)&&!me&&hs<6&&!e.button){const o=(t=m3(e))==null?void 0:t.id;if(Q!=null&&Q.active&&!o)return;o&&(Q==null||Q.close()),to(o)}};Oe.onlostpointercapture=Oe.onpointercancel=e=>{xt.delete(e.pointerId)&&(hs=10)};function zs(e){let t=L("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}const mn=e=>L("#help-"+e).content.textContent;L("#help").onclick=()=>{var n,i;const e=L("#source");if(!e.hidden&&e.querySelector("button"))return e.hidden=!0;const t=matchMedia("(pointer: coarse)").matches,o=me||Et?"look around":"pan";if(zs([mn(t?"touch":k1?"mac":"mouse").replace("ACTION",o),!t&&!me&&mn("move").replace("KEYS",Mc()),!t&&mn("keys"),mn(me?"ride":"map"),mn("counts")].filter(Boolean).join(" ")),!t&&!me){const r=e.firstChild;(i=(n=navigator.keyboard)==null?void 0:n.getLayoutMap)==null||i.call(n).then(s=>{r.data=r.data.replace(Mc(),()=>Mc(s))}).catch(()=>{})}const a=document.createElement("button");a.textContent=Et?"Switch to pan":"Look around",a.onclick=()=>{wt(!Et),e.hidden=!0},me||e.prepend(a)};L("#status").onclick=()=>zs(mn(Io?"recording":Ya?"crossing":zo?"live":"replay"));L("#search").onclick=()=>{L("#finder").hidden=!L("#finder").hidden,L("input").focus(),P1()};L("input").oninput=P1;function v3(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*j/V)),.12,.064,8.6],["Railway clock",190.34,361.61,V<j?58:52,.415,V<j?.71:.88,38.3],["Station forecourt",141,405,30,V<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,V<j?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,V<j?24:15,1.29,.155,1.62],["Station lantern bearers",V<j?124.65:125.76,401.67,V<j?11.6:10.8,-.34,V<j?.78:.91,8.52],["Station · Hall windows",191.45,348.35,V<j?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,V<j?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,V<j?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,V<j?361.59:361.66,V<j?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,V<j?361.72:361.66,V<j?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,V<j?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,V<j?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,V<j?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,V<j?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",V<j?238.25:235,V<j?419.45:420,V<j?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2]]}function A1(e,t,o,a,n,i){wt(!1),ja=!1,fa(""),N=e,$=t,ee=o,Do=i?{x:e,z:t,height:i}:null,a!==void 0&&(Z=a),se=n??(a===void 0?.76:.39),Va=-1/0}let vn,Hr,td,od,ad;const Hl=L("#shuffle");Hl.prepend(ws(vg));let Go=0;function Sl(e){Q==null||Q.close();const t=e??$6(vt,vn,vt.find(o=>o.id===ct));if(!t){Hl.hidden||L("#finder").hidden?zs("No moving services near central Helsinki right now."):L("#shuffle small").textContent="No nearby rides yet · Try again";return}Bn(),ja=!1,fa(""),to(t.id),L("#finder").hidden=L("#source").hidden=!0,L("input").blur(),Va=-1/0,Go=1,Hn(!0,t.mode!=="ferry",t.mode==="bus"||t.mode==="tram"),I=ee}Hl.onclick=()=>Sl();function P1(){const e=L("input").value.toLowerCase(),t=L("#results");t.replaceChildren();const o=document.createDocumentFragment(),a=e.trim();Hl.hidden=!!a,a||(L("#shuffle small").textContent="Board a moving service");for(const[n,i,r,s=1200,l,f,c=0]of[["Central Station",153,337,203,.43],["Helsinki Cathedral",731,402,245,.14],["Market Square",783,760,435,1.96],["South Harbour",925,858,340,.42,.235],...v3(),["Station platforms",105,118,120,3.48,.29],["Olympic Stadium",-683,-1450,435,.6,.48],["Hietalahti Market Hall",-522,1264,195,2.45,.41],["Kaapelitehdas",-1996,1438,320,-1.5,.4],["Esplanadi",460,740,368,1.48],...Oh().map(([,...h])=>h),...Xh.map(([,...h])=>h),...Zh.map(([,...h])=>h),...g3]){if(!n.toLowerCase().includes(a))continue;const h=document.createElement("button");h.className="place",h.textContent=n,h.onclick=()=>{A1(i,r,s,l,f,c),L("#finder").hidden=!0},t.append(h)}for(let n of vt.filter(i=>(i.mode+" "+i.line+" "+i.to).toLowerCase().includes(e)).sort((i,r)=>+(String(r.line).toLowerCase()===a)-+(String(i.line).toLowerCase()===a)||i.line.localeCompare(r.line,"fi",{numeric:!0})).slice(0,60)){const i=document.createElement("button"),r=document.createElement("b");r.textContent=n.line,r.style.color=sa[n.mode],i.dataset.mode=n.mode,i.append(r,n.to),i.onclick=()=>{fa(""),to(n.id),ye=!0,Bl(n),L("#finder").hidden=!0},a&&String(n.line).toLowerCase()===a?o.append(i):t.append(i)}t.prepend(o),t.children.length||(t.textContent="No matching vehicles")}let Q,Ic=!1;const U0=L("#trips");async function Xl(e=!1,t){if(Q!=null&&Q.active&&!e)return Q.close();if(!Ic){Ic=!0,U0.setAttribute("aria-busy","true"),L("#finder").hidden=L("#source").hidden=!0,L("input").blur(),Bn();try{Q??(Q=(await vo(async()=>{const{excursions:o}=await import("./excursions-DlEvI3Ap.js");return{excursions:o}},__vite__mapDeps([11,2,1,3,12]))).excursions({state:()=>({vehicles:vt,selected:ct,online:zo,time:Hr,w:V,h:j}),project:(o,a)=>Xr(o,a,H(o,a)+5),view:(...o)=>{A1(...o),I=ee,Ko=v1(Do,N,$,I),z1()},ride:o=>{const a=vt.find(n=>n.id===o);return a?(a.mode==="metro"?(fa(""),to(a.id),ye=!0,Bl(a)):Sl(a),!0):!1},board:()=>Sl()})),Q.open(e,t)}catch(o){console.error(o),zs("Side trips could not load. Please reload the map.")}finally{Ic=!1,U0.removeAttribute("aria-busy")}}}U0.onclick=()=>Xl();L("#punch").onclick=()=>Xl(!0);const nd=dt.get("challenge");/^[a-z0-9]{1,12}$/i.test(nd??"")&&window.addEventListener("load",()=>Xl(!1,nd),{once:!0});document.addEventListener("click",e=>{var t,o;Q!=null&&Q.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&Q.close()},!0);window.addEventListener("keyup",Lt.release);for(const e of["blur","focusin","visibilitychange"])window.addEventListener(e,Lt.clear,!0);window.onkeydown=e=>{var t,o;if(!(e.defaultPrevented||e.isComposing||e.target.isContentEditable||(o=(t=e.target).matches)!=null&&o.call(t,"textarea,select"))){if((e.key==="Escape"||e.metaKey||e.ctrlKey||e.altKey)&&Lt.clear(),e.key==="Escape"&&wt(!1),!(Q!=null&&Q.active)&&e.target.tagName!=="INPUT"&&!e.altKey&&!e.metaKey&&!e.ctrlKey){if(Lt.press(e,me)){!e.repeat&&!Et&&!me&&!e.code.startsWith("Arrow")&&wt(!0),Bn(),e.preventDefault();return}if(!me&&e.key.toLowerCase()==="l"&&!e.repeat)return Bn(),L("#source").hidden=!0,wt(!Et)}if(e.key==="Escape"&&(Q!=null&&Q.active))return Q.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return Xl(e.key.toLowerCase()==="t");e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&Sl()}e.key==="Escape"&&(L("#finder").hidden=L("#source").hidden=!0,to(null))}};const hi=new F;function Xr(e,t,o=4,a={}){return hi.set(e,J?0:H(e,t)+o,t).project(W),a.x=(1+hi.x)*V/2,a.y=(1-hi.y)*j/2,a.visible=hi.z<1&&hi.z>0,a}const g3=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...ss(t,o)]),my=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...ss(t,o)]);function x3(e){return!J&&I<850&&e.mode!=="metro"}const hr=Qp();let Fc=!0;const pi=[],gn=[],pr=[],Dc=[],Rc=[],mr=new Set,vy={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},vr=new Map;function gy(e){let t=vr.get(e);return t===void 0&&(t=Math.max(18,te.measureText(e).width/2+10),vr.size>=1024&&vr.clear(),vr.set(e,t)),t}function Ec(e,t,o,a,n,i){var s;const r=Rc[s=Sa.length+gn.length]??(Rc[s]={});r.x=t,r.y=o,r.w=a,r.h=i,r.id=n,e.push(r)}function xy(e,t,o){var r;if(me||Q!=null&&Q.quiet||De!==null||Wn!==null){Fc||(te.clearRect(0,0,V,j),Sa.length=0,mr.clear(),Fc=!0);return}if(Fc=!1,te.clearRect(0,0,V,j),te.textAlign="center",te.textBaseline="middle",pr.length=0,I>720)for(let[s,l,f]of J?g3:my){let c=Xr(l,f,35);c.visible&&c.x>=-130&&c.x<V+130&&c.y>=-60&&c.y<j+60&&(J||hr.district(te,c.x,c.y,s),pr.push({...c,name:s}))}e&&N6(te,Xr,e,sa[t.mode],I,x3(t)),Sa.length=pi.length=gn.length=0;const n=Math.max(130,I*1.35)**2,i=Xe.smoothstep(I,215,285);for(let s of o){if(jn&&s.mode!==jn)continue;const l=(s.x-N)**2+(s.z-$)**2;if(!J&&s.id!==ct&&l>n)continue;const f=Dc[r=pi.length]??(Dc[r]={p:{},v:null}),c=Xr(s.x,s.z,4,f.p);if(!c.visible||c.x<0||c.x>V||c.y<0||c.y>j||I<220&&s.id!==ct&&s.mode!=="metro"&&Av(W.position,s.x,H(s.x,s.z)+4,s.z,Sn)||(f.priority=s.id===ct?2:Number(mr.has(s.id)),f.opacity=J||s.id===ct?1:1-Xe.smoothstep(l/n,.62,1),f.opacity<.05))continue;f.v=s,pi.push(f);const h=sa[s.mode];if(J){hr.regional(te,c.x,c.y,vy[s.mode]),Ec(gn,c.x,c.y,6.5,s.id,6.5);continue}if(s.mode==="metro"){te.globalAlpha=f.opacity;const d=s.id===ct?9:6;te.fillStyle=h,te.strokeStyle="white",te.lineWidth=2,te.beginPath(),te.arc(c.x,c.y,d,0,Math.PI*2),te.fill(),te.stroke(),Ec(gn,c.x,c.y,d+3,s.id,d+3);continue}i&&(te.globalAlpha=f.opacity*i,hr.dot(te,c.x,c.y,h))}if(te.globalAlpha=1,J){te.save(),te.font="bold 13px Arial",te.letterSpacing="2px",te.lineWidth=3.5,te.lineJoin="round",te.strokeStyle="#ffffffed",te.fillStyle="#233847";for(const s of pr)s.y+=Jp(s,gn),te.strokeText(s.name,s.x,s.y),te.fillText(s.name,s.x,s.y);te.restore()}mr.clear(),pi.sort((s,l)=>l.priority-s.priority||l.p.y-s.p.y),te.font="bold 14px Arial";for(let{v:s,p:l,opacity:f}of pi){const c=sa[s.mode],h=s.id===ct;let d=l.x,u=l.y-(h&&s.mode!=="metro"?Math.max(57,Math.min(j*.32,j*ko(s.mode)[0]*.63/I)):37),p=gy(s.line);if(!h&&em(pr,Sa,d,u,p,I>5e3)||u<20||d<p||d>V-p||!h&&(u<100&&(d<280||d>V-285)||u>j-110&&Math.abs(d-V/2)<340||d>V-96&&Math.abs(u-j/2)<238))continue;te.globalAlpha=f,mr.add(s.id),Ec(Sa,d,u,p,s.id),te.fillStyle=c;const m=s.mode==="metro"?l.y-6:Xe.lerp(u+22,l.y,i);te.fillRect(d-.8,u,1.6,m-u),hr.badge(te,d,u,p,c,h,J,s.line)}te.globalAlpha=1,Sa.push(...gn)}const oa=tg(Te,he,L("#portrait"),ry,Wh.prepare,()=>Tt),rt={};let Va=-1/0,Uc,qc=0,jc=0,Yr={angle:0,lift:0},wa=0;function q0(e){var Pt,ao,da,ua;Lt.active&&(De!==null||Q!=null&&Q.active||document.hidden)&&Lt.clear();const t=Lt.active||De!==null||ye||xt.size>0||Re!==null||Math.abs(I-ee)>.001*I||St(e),o=wl.rate(e,t,I);if(document.hidden||!wl.ready(e,o)){$r.tick(e,!document.hidden),!document.hidden&&!J&&H2(he,W,!0),requestAnimationFrame(q0);return}$r.tick(e,!1),pe==null||pe.begin(e,o,Go),us.step(e-wa),Lt.active&&(Rl(e),Lt.step(e-wa,I,d3,l3,Ee)),Ee&&(Qo==null||Qo(e,N,$,Z)),De===null?Uc=void 0:Uc??(Uc=e);const a=De!==null&&(De>0||qh()||e-Uc>3200),n=uy(e,a&&!document.hidden);De!==null?(De+=n,[N,$,I,se,Z]=Mv(De),I*=Dt(.85*j/V,1,1.85),ee=I):I+=(1-Math.exp(-11.9*Math.min(.09,(e-wa)*.001)))*(ee-I);const i=I<2e3&&!J&&!ct&&!(Q!=null&&Q.active)&&!Nr&&L("#finder").hidden,r=o<=12&&i,s=oy(e,N,$,i?I:0,!r),l=s.local;if(vt=s.vehicles,(s.online!==zo||!Hr&&s.time)&&(cr=0),zo=s.online,Hr=s.time,vn=Math.floor(Hr),pe==null||pe.mark(3),Nr&&vt.length&&(Nr=!1,to(Io||vt[0].id),Hn(!!Io||Ya&&dt.get("view")==="deck",fy,Jh),I=ee),(e-cr>500||!cr)&&(cr=e,s.time)){const X=sp(s.time*1e3);L("time").textContent!==X&&(L("time").textContent=X);const Ae=zo?"Live":"Replay";L("#status").textContent!==Ae&&(L("#status").textContent=Ae),L("#status").classList.toggle("live",zo);for(const ue of b1)Lc[ue]=0;for(const ue of vt)Lc[ue.mode]++;for(const ue of L("nav").children){const ze=String(ue.dataset.mode?Lc[ue.dataset.mode]:vt.length);ue.lastChild.textContent!==ze&&(ue.lastChild.textContent=ze)}}let f=vt.find(X=>X.id===ct);ct&&!f&&to(null);const c=B6(f),h=Math.floor(e/250);if(f){const X=f.mode!=="bus"&&f.mode!=="tram"&&f.mode!=="train";if(dr("#chase",f.mode==="metro"),dr("#cab",X),dr("#seat",X),dr("#alongside",X&&f.mode!=="ferry"),ye){if(me&&!gt&&!(He&&(f.mode==="ferry"||f.mode==="train"))){const ue=-f.angle*Math.PI/180,R=(f.mode==="ferry"?ue+s3():He&&rs?ue-e3:Sv(He?ue-2.225:ue,Z,ee,W6(f.x,f.z,ee,He),He?(Pe,Ze)=>Number.isFinite(Sn(f.x+Pe,f.z+Ze)):void 0))-Z,ae=Math.atan2(Math.sin(R),Math.cos(R)),Y=Dt((e-wa)*.001,0,.1);Z+=Dt(ae*(1-Math.exp(-Y*5)),-1.7*Y,1.7*Y)}if(N=f.x,$=f.z,me&&!He&&f.mode==="train"){const ue=-f.angle*Math.PI/180,ze=((Pt=f.railOffsets)==null?void 0:Pt[2])??0;N+=Math.sin(ue)*24+Math.cos(ue)*ze,$+=Math.cos(ue)*24-Math.sin(ue)*ze}}if((ed!==h||!L("#line").textContent||L("#line").dataset.id!==f.id)&&(ed=h,L("#line").dataset.id=f.id,L("#line").textContent=P0[f.mode]+"  "+f.line,L("#line").style.color=sa[f.mode],L("h2").textContent=f.to,L("p").textContent=(f.speed==null?"—":Math.round(f.speed*3.6))+" km/h   ·   Vehicle "+f.id+(gt?f.mode==="train"?" · Simulated carriage":" · Simulated driver":c?" · Estimated route":"")),td!==vn||od!==f.id||ad!==zo){td=vn,od=f.id,ad=zo;const ue=ay(f.id,zo),ze=G6(ue.points,ue.cursor,vn),R=vn-f.time;L("#telemetry").hidden=!ze.path&&!Number.isFinite(f.delay),L(".speed-history").style.color=sa[f.mode],L("#speed-path").setAttribute("d",ze.path),L("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/ze.scale+")"),L(".timing strong").textContent=R>9?"Stale report":R<0?"Awaiting data":O6(f.delay),L(".timing small").textContent=R>9?R+" s behind":"vs schedule"}const Ae=me?"Unlock":ye?"Stop following":"Follow vehicle";L("#follow").textContent!==Ae&&(L("#follow").textContent=Ae)}if(N=Dt(N,ta[0]+100,ta[1]-100),$=Dt($,ta[2]+100,ta[3]-100),(I>2700||ee>=Aa)&&o3(),Or&&(R0()||r&&t3())){try{sn=Or(),I<Aa&&sn(N,$,Aa,Z,V,j)}catch(X){console.warn("Regional map unavailable",X)}Or=null}const d=I>=Aa+(J?0:100)&&!!sn;d!==J&&(J=d,document.body.classList.toggle("regional",J),Va=-1/0),J?sn(N,$,I,Z,V,j):sn&&(r||R0())&&sn.resume();const u=He&&(f==null?void 0:f.mode)==="train",p=u&&!gt,m=He&&(f==null?void 0:f.mode)==="ferry",v=(jt||u&&gt)&&f&&oa.ready(f.mode)&&I<105,g=Ee?68*kl:(p?54:v?V<j?86:74:45)*zl,x=Ee?.12:v||p?.169:1;(W.fov!==g||W.near!==x)&&(W.fov=g,W.near=x,W.updateProjectionMatrix());const y=!v&&!p&&!m&&ct&&!J&&V<660&&j>V?Math.min(j*.19,154):0;y&&!((ao=W.view)!=null&&ao.enabled)?W.setViewOffset(V,j,0,y,V,j):!y&&((da=W.view)!=null&&da.enabled)&&W.clearViewOffset();const w=!Ee&&!ye&&!me&&De===null&&I<600;if(ja&&w&&I*Math.sin(se)<70){const X=I*Math.cos(se),Ae=N+X*Math.sin(Z),ue=$+X*Math.cos(Z);if(Math.abs(Ae-W.position.x)+Math.abs(ue-W.position.z)>1e-5){const ze=Nu(W.position,Ae,ue,Sn,Uh);ze&&(N+=ze.x-Ae,$+=ze.z-ue)}}if(ja=w&&(ja||Math.abs(ee-I)<.01),Ee){const X=Iv(N,$,Sn,Wr);X===!1?(wt(!0),zs("No open ground nearby. Try Walk over a street or square.")):X&&(N=X.x,$=X.z)}const b=J?0:H(N,$),M=u?b4(f,ko(f.mode)[0],H,V<j,v?jt?"seat":"window":Qh==="side"?"side":"roof"):m?w4(f,Ve.value,b):gt&&f?y4(f,ko(f.mode)[0],V<j,H,v):null;M&&(Z=M.yaw),Yr=Ee?{angle:-ds,range:I,lift:0}:u||m||v?{angle:M.pitch,range:M.distance,lift:0}:kv(N,$,Z,(M==null?void 0:M.pitch)??Vn(),(M==null?void 0:M.distance)??I,ye,(X,Ae)=>Math.max(0,Sn(X,Ae,!!ye)-b),Yr,(e-wa)*.001,(X,Ae)=>(ye?H:Wr)(X,Ae)-b);const S=1-Math.exp(-.01046*Math.min(90,e-wa));wa=e;const{angle:A,range:z}=Yr;W.position.set(N+z*Math.cos(A)*Math.sin(Z),b+z*Math.sin(A),$+z*Math.cos(A)*Math.cos(Z));const k=v1(Do,N,$,z);Ko+=(k-Ko)*S,Math.abs(Ko-k)<.001&&(Ko=k);const P=He?-f.angle*Math.PI/180:0,_=M?0:He&&rs?1.6-ko(f.mode)[0]/2:He?Pv(Z-P,z*Math.cos(A),V/j,ko(f.mode)[0],f.mode==="bus"?3.37:ko(f.mode)[1],f.mode==="bus"?.34:.65):0;Ee?(W.position.set(N,Wr(N,$)+1.7,$),W.rotation.set(ds,Z,0,"YXZ")):M?W.lookAt(N+M.aim.x,b+M.aim.y,$+M.aim.z):W.lookAt(N+Math.sin(P)*_,b+(He?1.35:me?f.mode==="ferry"?4.1:1.8:Ko),$+Math.cos(P)*_),me&&(Vi||fs)&&(ui.setFromQuaternion(W.quaternion,"YXZ"),ui.y+=Vi,ui.x=Dt(ui.x+fs,-1.52,1.52),W.quaternion.setFromEuler(ui)),W.updateMatrixWorld(),pe==null||pe.mark(4);const C=r&&I>850&&e>6500?640:180;Go!==1&&e-Va>C&&($m(e,N,$,I,ye?f:null,c),j6(N,$,Tt,J?I:Math.min(I,Aa-1),W,he),Om(e),Va=e),pe==null||pe.mark(5);const T=M?Math.atan2(W.position.x-N-M.aim.x,W.position.z-$-M.aim.z):Z;L("#north svg").style.transform="rotate("+(T+Vi)+"rad)";const D=J||se>1.5?"3D":"2D";L("#tilt").textContent!==D&&(L("#tilt").textContent=D);let O=z*.828/j,K=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(X=>X/O>45)||1e3;const G=Math.round(K/O)+"px";L("#scale").style.width!==G&&(L("#scale").style.width=G);const q=K<1e3?K+" m":K/1e3+" km";L("#scale").textContent!==q&&(L("#scale").textContent=q),J||pe==null||pe.gpu();let de;if(!J){pm(rt,N,$,z,W.position),Wu(rt.x,rt.z,rt.range),Bh(rt.x,rt.z,rt.range,xl),Tc.setFromProjectionMatrix(dy.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));const X=Pp(W,I,Tt,e),Ae=Z5(rt.x,rt.z,rt.range,e*.001,W.position,void 0,Tc,X);de=Wh(rt.x,rt.z,rt.range,e*.001,l,W.position,Ae,Tc,X,r?1/o:0)}ly(e,W,vt,v,J,de),J||Cg(rt.x,rt.z,rt.range,Tt,he.domElement.height,W.position),J||Ip(he,Te,N,$,I,El()||Go===1),pe==null||pe.mark(6);const Ge=gt&&!v&&!m&&!u&&M;if(z4(he,Te,Ge?N+M.aim.x:N,Ge?$+M.aim.z:$,I,Tt,e,!Go&&ye&&f&&!J&&f.mode!=="metro",!!Ge),oa.instruments(v||(f==null?void 0:f.mode)==="train"&&I<105?f:null,c,h*.25),oa(l,jn,f,N,$,I,v,W,J,me),iy(!me&&c&&x3(f)?c:null,f&&sa[f.mode],he.domElement.height/j),Go&&++Go>2&&(Go=0),pe==null||pe.mark(7),!J){Np(l,jn,N,$),cy(W,e*.001),o5(he,Te,W,I,Tt,e,me&&(f==null?void 0:f.mode)==="ferry"),Cp(he,Te,oa.mirror),X5();const X=o<=12&&I>850&&e>5500;H2(he,W);const Ae=pn!==void 0&&I<2300&&Math.abs(I-pn)<=.002*pn,ue=(pn!==void 0?Ae:Lt.active||e-u3<55)&&!ye&&De===null&&I>850,ze=!X&&I>850&&e>5500&&!ye&&De===null&&!Lt.active&&!Re&&!xt.size;m5(he,Te,W,Tt,X?e:0,ue?e:0,ze?e:0)}if(pn=void 0,pe==null||pe.mark(8),xy(c,f,l),Q!=null&&Q.active&&Q.frame(e),pe==null||pe.mark(9),pe==null||pe.finish(J,I,N,$),e>2700&&!J){const X=$r.sample(e,o<60);X!==Tt&&!St()&&(Tt=X,i3())}if(++qc&&e-jc>1e3){const X=Math.round(qc*1e3/(e-jc));L("#fps").textContent=X+" FPS"+(o<=15?" · idle":""),e>1500&&(!Gr||!E0||!bl)&&!J&&((ua=window.requestIdleCallback)==null||ua.call(window,py)),!qn&&e>5e3&&X>=11&&o===12&&I<1750&&!J&&!St()&&Hm(N,$,I,()=>!document.hidden&&!St()&&De===null&&!ye&&!J),qc=0,jc=e,!L("#finder").hidden&&!L("#results").children.length&&P1()}requestAnimationFrame(q0)}if(!M1&&!Ya&&!Io&&(yl==="day"||yl==="night")){const e=dt.get("view"),t=v3(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks"],a=Gh?Oh():Hh?Xh:Yh?Zh:null,n=a?(a.find(([i])=>i===e)??a[0]).slice(1):t[o.indexOf(e)]??t[0];A1(...n.slice(1)),I=ee,Ko=v1(Do,N,$,I)}Jd().then(yy);function yy(){var e;ey()&&oa.prepareOpening(),he.extensions.has("KHR_parallel_shader_compile")&&uu(he,Te,W,Tt),(e=window.requestIdleCallback)==null||e.call(window,()=>{!document.hidden&&!St()&&oa.warmCabins()}),rv(ft,oa.openingLandmarks),c5(ft),requestAnimationFrame(t=>{q0(t),gd(),setTimeout(()=>{C0=v4(ft)},0),setTimeout(()=>{ft.add(u4())},0)})}export{ug as R,vg as S,bg as X,vo as _,we as a,ps as b,ws as c,vp as d,Fo as e,X4 as f,Jc as g,sx as h,U as i,O6 as o,hu as s,Ye as u,ky as w};
