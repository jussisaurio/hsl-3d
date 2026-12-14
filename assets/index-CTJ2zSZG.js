const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/overview-DSjd8mvC.js","assets/three-D1FLqhtr.js","assets/overview-B-YMMjus.css","assets/excursions-DBpHsIPc.js","assets/excursions-AGU4SNA6.css"])))=>i.map(i=>d[i]);
var bd=Object.defineProperty;var Md=(e,t,o)=>t in e?bd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Qi=(e,t,o)=>Md(e,typeof t!="symbol"?t+"":t,o);import{G as Po,W as Kt,N as Sl,D as I0,U as _0,B as se,F as Z,M as ye,S as Q,A as zd,a as De,P as _1,V as Ft,b as U,L as At,c as Fe,d as wn,O as L1,e as F1,f as $e,g as P2,R as bn,h as eo,i as Mn,I as kd,j as zo,k as Sd,T as Pt,l as xe,m as Ae,C as Ce,n as Ad,o as ze,p as ne,q as si,r as rn,s as $o,t as L0,u as ko,E as Ia,v as Pd,w as Cd,x as D1,y as ui,z as Ze,H as Td,J as ho,K as nt,Q as Is,X as C2,Y as lo,Z as _s,_ as Id,$ as F0,a0 as fe,a1 as pi,a2 as T2,a3 as Gt,a4 as ot,a5 as at,a6 as _a,a7 as D0,a8 as _d,a9 as Ld,aa as Fd,ab as Dd,ac as Rd,ad as Ed,ae as I2,af as jd,ag as mi,ah as Ud,ai as _2,aj as qd,ak as L2,al as F2,am as Vd,an as R1,ao as Nd,ap as Bd}from"./three-D1FLqhtr.js";import vi from"/hsl-3d/assets/data-4d8e08c01f9ac4ba60a36c17.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const Wd="modulepreload",$d=function(e){return"/hsl-3d/"+e},Al={},E1=function(t,o,n){let a=Promise.resolve();if(o&&o.length>0){let r=function(f){return Promise.all(f.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=r(o.map(f=>{if(f=$d(f),f in Al)return;Al[f]=!0;const c=f.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${u}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":Wd,c||(d.as="script"),d.crossOrigin="",d.href=f,l&&d.setAttribute("nonce",l),document.head.appendChild(d),c)return new Promise((h,p)=>{d.addEventListener("load",h),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function i(r){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=r,window.dispatchEvent(s),!s.defaultPrevented)throw r}return a.then(r=>{for(const s of r||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})},W={value:!1};class Gd extends Po{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const dt=new Gd;let Ur=0;function D2(){Ur++}dt.addEventListener("childadded",D2);dt.addEventListener("childremoved",D2);let Rt;function Od(){const e=new Kt(1,1,{depthTexture:new I0(1,1,_0),minFilter:Sl,magFilter:Sl}),t=new se;t.setAttribute("position",new Z([-1,-1,0,3,-1,0,-1,3,0],3));const o=new ye(t,new Q({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform sampler2D image;
    uniform highp sampler2D depths;
    void main(){
      ivec2 at=ivec2(gl_FragCoord.xy);
      gl_FragDepth=texelFetch(depths,at,0).r;
      gl_FragColor=texelFetch(image,at,0);
    }`,depthFunc:zd}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,{copy:o,target:e,projection:new De,view:new De,stamp:-1/0}}function R2(e,t,o,n,a=null){Rt||(Rt=Od(),t.add(Rt.copy));const{copy:i,target:r,projection:s,view:l}=Rt,{width:f,height:c}=e.domElement;if(Rt.full!==a||Rt.day!==W.value||Rt.version!==Ur||r.width!==f||r.height!==c||!s.equals(o.projectionMatrix)||!l.equals(o.matrixWorldInverse)||n-Rt.stamp>=490){r.setSize(f,c),Rt.full=a,Rt.day=W.value,Rt.stamp=n,Rt.version=Ur,s.copy(o.projectionMatrix),l.copy(o.matrixWorldInverse);const u=i.material.uniforms;try{e.setRenderTarget(a||r),e.render(dt,o),a&&(e.setRenderTarget(r),u.image.value=a.texture,u.depths.value=a.depthTexture,i.visible=!0,e.render(i,o))}finally{e.setRenderTarget(a),i.visible=!1,u.image.value=r.texture,u.depths.value=r.depthTexture,i.material.uniformsNeedUpdate=!0}}dt.visible=!1,i.visible=!0;try{e.render(t,o)}finally{dt.visible=!0,i.visible=!1}}function R0(e){return!vi||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(vi[e]??e.slice(1))}async function Te(e,t){const o=R0(e),n=await globalThis.fetch(o,t);return!vi||!n.ok||o===e||!o.endsWith(".pack")?n:new Response(n.body.pipeThrough(new DecompressionStream("gzip")))}const Ls=10.68,Xd=[[9.71,172],[92.72,167.45],[94.76,204.78]];function Hd(e){let t=0;for(let o=0;o<e.length;o+=15){if(e[o]<9.6||e[o]>95||e[o+2]<167||e[o+2]>205)continue;let n=0,a=-1,i=-1;for(let l=o;l<o+15;l+=5){const f=Xd.findIndex(([c,u])=>Math.abs(e[l]-c)<.03&&Math.abs(e[l+2]-u)<.03);if(f<0){n=0;break}n|=1<<f;for(let c=o;c<o+15;c+=5)e[l+1]<4&&Math.abs(e[c+1]-25.86)<.05&&Math.abs(e[l]-e[c])<.01&&Math.abs(e[l+2]-e[c+2])<.01&&(a=l,i=c)}if(n!==3&&n!==6||a<0)continue;const r=(e[i+3]-e[a+3])/(e[i+1]-e[a+1]),s=(e[i+4]-e[a+4])/(e[i+1]-e[a+1]);for(let l=o;l<o+15;l+=5)e[l+1]>=4||(e[l+3]+=r*(Ls-e[l+1]),e[l+4]+=s*(Ls-e[l+1]),e[l+1]=Ls);t++}return t}const Yd=`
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
}`;function E2(e,t){let o=0;for(let n=0;n<e.length;n+=8){const a=n+t,i=e[a],r=e[a+2];i>=9.68&&i<=92.76&&Math.abs(r-167.45+.05481*(i-92.72))<.095||(n!==o&&e.copyWithin(o,n,n+8),o+=8)}return e.subarray(0,o)}const Z0=e=>Math.abs(Math.sin(e)*43758.5453)%1;function Zd(e,t,o){return[Z0(e*7+t*13+o*2),.21+.65*Z0(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),Z0(o*7+e*3)]}var k2,S2;const Kd=((S2=(k2=globalThis.matchMedia)==null?void 0:k2.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:S2.matches)===!0;function Ke(e=navigator,t=Kd){return j2||t||e.hardwareConcurrency<=4||e.deviceMemory<=4}function Qd(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let j2=!1;function Jd(e){const t=e.getExtension("WEBGL_debug_renderer_info");j2=!!t&&Qd(e.getParameter(t.UNMASKED_RENDERER_WEBGL))}const zn={paneImage:{value:null},panePlane:{value:new Ft},paneRect:{value:new Ft}},Ui=`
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
`;function Ho(e,t,o,n,a,i,r,s=1){const l=Math.hypot(o,n);o/=l,n/=l;const f=e*n-t*o;return{nx:o,nz:n,offset:e*o+t*n,left:f-a/2,right:f+a/2,bottom:i,top:r,density:s}}function Ra(e,t,o,n,a,i,r){const s=Math.sin(i),l=Math.cos(i);return Ho(e+r*s,t+r*l,s,l,o,n,a,.72)}const e4=[Ra(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),Ra(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),Ra(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),Ra(140.26,395.51,11.12,8.02,19.01,.054,1.05),Ra(177.3,382.35,35,4.57,13.95,.054,.4445),Ra(107.08,386.46,27.56,5,13.35,.054,.2805),Ho(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],qr=new Map;function gi(e,t){t!=null&&t.length?qr.set(e,t):qr.delete(e)}function t4(e){const t=new Map;for(let n=0;n<e.length;n+=8){const[,a,i,r,s,l,f,c]=e.subarray(n,n+8),u=Ho(a+.048*s,r+.048*l,s,l,f,i-c/2,i+c/2),d=Math.round(u.nx*2e3)+":"+Math.round(u.nz*2e3)+":"+Math.round(u.offset*10),h=t.get(d);if(!h){u.area=f*c,t.set(d,u);continue}h.left=Math.min(h.left,u.left),h.right=Math.max(h.right,u.right),h.bottom=Math.min(h.bottom,u.bottom),h.top=Math.max(h.top,u.top),h.area+=f*c}const o=[...t.values()];for(const n of o)n.density=Math.min(.83,n.area/((n.right-n.left)*(n.top-n.bottom)));return o}const U2=new wn,Vr=new De,Cn=new U,po=new Float64Array(24),o4=new Float64Array(24);function a4(e){Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),U2.setFromProjectionMatrix(Vr)}function n4(e,t){const{nx:o,nz:n,offset:a,left:i,right:r,bottom:s,top:l}=e,f=o*t.x+n*t.z-a;if(f<.38||f>104)return 0;const c=t.x*n-t.z*o;if(c<i-105||c>r+105||t.y>l+78)return 0;let u=po,d=o4,h=8;po[0]=po[6]=i,po[2]=po[4]=r,po[1]=po[3]=s,po[5]=po[7]=l;for(const y of U2.planes){const g=y.normal,x=g.x*n-g.z*o,w=y.constant+a*(g.x*o+g.z*n);let b=0,M=u[h-2],k=u[h-1],P=x*M+g.y*k+w;for(let z=0;z<h;z+=2){const S=u[z],_=u[z+1],L=x*S+g.y*_+w;if(P<0!=L<0){const C=P/(P-L);d[b++]=M+C*(S-M),d[b++]=k+C*(_-k)}L>=0&&(d[b++]=S,d[b++]=_),M=S,k=_,P=L}if(b<6)return 0;h=b;const A=u;u=d,d=A}let p=0,m,v;e.lo=r,e.hi=i,e.min=l,e.max=s;for(let y=0;y<=h;y+=2){const g=u[y%h],x=u[y%h+1];Cn.set(o*a+n*g,x,n*a-o*g).applyMatrix4(Vr),y&&(p+=m*Cn.y-v*Cn.x),m=Cn.x,v=Cn.y,e.lo=Math.min(e.lo,g),e.hi=Math.max(e.hi,g),e.min=Math.min(e.min,x),e.max=Math.max(e.max,x)}return Math.abs(p)*.125*e.density*(1-Fe.smoothstep(f,65,104))}function i4(e,t,o,n){const{nx:a,nz:i,offset:r}=o,s=a*t.x+i*t.z-r,l=t.x*i-t.z*a;e.position.set(t.x-2*s*a,t.y,t.z-2*s*i),e.rotation.set(0,Math.atan2(-a,-i),0);const f=.11+.06*(o.hi-o.lo),c=.11+.06*(o.max-o.min),u=o.lo-f,d=o.hi+f,h=o.max+c,p=o.min-c;n.set(u,p,1/(d-u),1/(h-p)),e.near=s+.21,e.far=s+480;const m=e.near/s;e.projectionMatrix.makePerspective((l-d)*m,(l-u)*m,(h-t.y)*m,(p-t.y)*m,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const Pl=new _1,Cl=new U;let K0,mo,Q0,Tl=-1/0,Il=-1/0,_l=-1/0;function s4(e,t,o,n,a,i){var M;const{paneImage:r,panePlane:s,paneRect:l}=zn,f=o.position,c=Ke(),u=Math.min(60,i-_l);_l=i;const d=s.value.w;if(s.value.w=0,n>155||f.y>94||a<.69){mo=null;return}a4(o);let h=0,p=0,m;function v(k){for(const P of k){const A=n4(P,f),z=A*(P===mo?1.26:1);P===mo&&(p=A),z>h&&(h=z,m=P)}}v(e4);for(const[k,P]of qr)k.visible&&((M=k.parent)!=null&&M.visible)&&v(P);const y=c?.065:.018;if(h<y){mo=null;return}if(m!==mo&&p>y&&Q0===W.value&&d>.03){s.value.w=Math.max(0,d-u/92);return}const g=m;g!==mo&&(Il=i-(mo?0:136));const x=g!==mo||Q0!==W.value,b=Cl.distanceToSquared(f)<4e-4?c?82:32:c?32:12;if(x||i-Tl>=b){mo=g,Q0=W.value,Tl=i,Cl.copy(f),i4(Pl,f,g,l.value),K0??(K0=new Kt(c?320:640,c?192:384,{minFilter:At}));const k=e.getRenderTarget();r.value=null;try{e.setRenderTarget(K0),e.render(t,Pl)}finally{e.setRenderTarget(k),r.value=K0.texture}}s.value.set(g.nx,g.nz,g.offset,Fe.smoothstep(h,y,y*2.7)*Fe.smoothstep(i-Il,0,136))}const xt=new L1(-1,1,1,-1,.5,2400),q2=new U(.72,1,.54).normalize();xt.position.copy(q2);xt.lookAt(0,0,0);xt.layers.set(1);const r4=new F1({side:$e,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),ve={sunDepth:{value:null},sunMatrix:{value:new De},sunParams:{value:new U(0,0,0)}},be=`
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
`;let Ea,Nr=!0,Ll,Fl,Tn;const ja=new U,l4=xt.quaternion.clone().invert();function Jo(){Nr=!0}function c4(e,t,o,n,a,i=!1){const r=ve.sunParams.value;if(r.z=W.value?1-Fe.smoothstep(a,850,1550):0,!r.z||i&&Ea&&Tn)return;if(!Ea){const v=Ke()?1024:2048,y=new I0(v,v,_0);y.compareFunction=P2,y.magFilter=y.minFilter=At,Ea=new Kt(v,v,{format:bn,depthTexture:y}),r.x=1/v}const s=a<86||Tn===160&&a<116,l=a>440||Tn===1024&&a>=300,f=s?160:l?1024:448,c=f/8;ja.set(o,18,n).applyQuaternion(l4);const u=Math.round(ja.x/c)*c,d=Math.round(ja.y/c)*c;if(!Nr&&Ll===u&&Fl===d&&Tn===f)return;Nr=!1,Ll=u,Fl=d,Tn=f,ja.set(u,d,ja.z).applyQuaternion(xt.quaternion),xt.position.copy(ja).addScaledVector(q2,1200),xt.left=xt.bottom=-f/2,xt.right=xt.top=f/2,xt.updateProjectionMatrix(),xt.updateMatrixWorld(),r.y=f/Ea.width*1.35,ve.sunMatrix.value.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse);const h=e.getRenderTarget(),p=t.overrideMaterial,m=t.background;try{t.background=null,t.overrideMaterial=r4,e.setRenderTarget(Ea),e.render(t,xt)}finally{e.setRenderTarget(h),t.overrideMaterial=p,t.background=m}ve.sunDepth.value=Ea.depthTexture}const f4="17-74617-37940",Yo=.04933181,Zo=.99878245,V2=234.87806,N2=727.2268,Fs=(e,t)=>[V2+Zo*e+Yo*t,N2-Yo*e+Zo*t];function d4(e){for(let o=420;o<510;o+=5){const[n,a,i]=e.subarray(o,o+3);if(Math.abs((n-V2)*Yo+(i-N2)*Zo)>.01||Math.min(Math.abs(a-31.193),Math.abs(a-5.11))>.003)return!1}for(let o=420;o<510;o+=5)e[o+1]>10.63||(e[o+3]+=(.36437428-e[o+3])*(10.63-e[o+1])/(31.193-e[o+1]),e[o+1]=10.63);return!0}function h4(e){let t=0;for(let o=0;o<e.length;o+=15){let n=!0;for(let a=o;a<o+15;a+=5){const i=e[a]-219.56,r=e[a+2]-399.54,s=i*.99832-r*.05784,l=i*.05784+r*.99832;if(Math.abs(Math.abs(s)-3.98)>.05||Math.abs(Math.abs(l)-3.99)>.05||e[a+1]>6.02){n=!1;break}}if(n){t++;for(let a=0;a<3;a++)e[o+5+a]=e[o+10+a]=e[o+a]}}return t}function u4(e){const t=new Map,o=[];function n(a){for(;a.parent;)a=a.parent;return a}for(let a=0;a<e.length;a+=15){const i=e[a+3],r=e[a+4];if(i<0||i!==e[a+8]||i!==e[a+13]||r!==e[a+9]||r!==e[a+14])continue;const s=e[a+5]-e[a],l=e[a+7]-e[a+2],f=e[a+6]-e[a+1],c=e[a+10]-e[a],u=e[a+12]-e[a+2],d=e[a+11]-e[a+1];if(Math.abs(s*u-l*c)>.16*Math.hypot(f*u-l*d,s*d-f*c))continue;let h={min:1/0,max:-1/0,size:1};for(let p=a;p<a+15;p+=5){const m=[i,r,e[p],e[p+1],e[p+2]].join(","),v=t.get(m);if(v){let y=n(v);y!==h&&(h.size<y.size&&([h,y]=[y,h]),y.parent=h,h.size+=y.size,h.min=Math.min(h.min,y.min),h.max=Math.max(h.max,y.max))}h.min=Math.min(h.min,e[p+1]),h.max=Math.max(h.max,e[p+1]),t.set(m,h)}o.push({i:a,a:h})}for(const{i:a,a:i}of o){const{min:r,max:s}=n(i);if(!(s-r<3))for(let l=a;l<a+15;l+=5)e[l+3]=-1-e[l+3],e[l+4]=(e[l+1]-r)/(s-r)}}function p4(e,t=!1){const o=t?new Int8Array(e.length/5*4):new Float32Array(e.length/5*3),n=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let s=0,l=0;s<e.length;s+=15){const f=e[s+5]-e[s],c=e[s+6]-e[s+1],u=e[s+7]-e[s+2],d=e[s+10]-e[s],h=e[s+11]-e[s+1],p=e[s+12]-e[s+2],m=c*p-u*h,v=u*d-f*p,y=f*h-c*d,g=Math.sqrt(m*m+v*v+y*y)||1,x=t?Math.round(127*m/g):m/g,w=t?Math.round(127*v/g):v/g,b=t?Math.round(127*y/g):y/g;for(let M=s;M<s+15;M+=5){o[l++]=x,o[l++]=w,o[l++]=b,t&&l++;for(let k=0;k<3;k++)n[k]=Math.min(n[k],e[M+k]),a[k]=Math.max(a[k],e[M+k])}}const i=n.map((s,l)=>(s+a[l])*.5);let r=0;for(let s=0;s<e.length;s+=5){const l=e[s]-i[0],f=e[s+1]-i[1],c=e[s+2]-i[2];r=Math.max(r,l*l+f*f+c*c)}return{normals:o,min:n,max:a,center:i,radius:Math.sqrt(r)}}async function m4({source:e,key:t,centre:o}){const n=new Float32Array(await e.arrayBuffer());u4(n);const a=t===f4&&d4(n);return o&&h4(n),t==="17-74616-37937"&&Hd(n),{vertices:n,bookshop:a,...p4(n)}}let Ua,v4=0,J0=!1;const qa=new Map;function Co(e,t={},o){async function n(){const a=o&&await m4(o),i=await createImageBitmap(e,t);return o?{image:i,mesh:a}:i}return J0||typeof Worker>"u"?n():new Promise((a,i)=>{const r=()=>n().then(a,i);if(!Ua){try{Ua=new Worker(new URL("/hsl-3d/assets/decode-map.worker-CyWZQsAl.js",import.meta.url),{type:"module"})}catch{J0=!0,r();return}Ua.onmessage=({data:{id:l,image:f,mesh:c,error:u}})=>{const d=qa.get(l);qa.delete(l),u?d.reject(new Error(u)):d.resolve(c?{image:f,mesh:c}:f)},Ua.onerror=()=>{J0=!0,Ua.terminate();for(const l of qa.values())l.fallback();qa.clear()}}const s=++v4;qa.set(s,{resolve:a,reject:i,fallback:r});try{Ua.postMessage({id:s,source:e,options:t,page:o})}catch{qa.delete(s),r()}})}async function Qs(e,t){const o=await Te(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const n=await Co(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(n.close(),t.throwIfAborted()),n}function g4(e,t){const{width:o,height:n}=t;e.drawImage(t,0,0);const{data:a}=e.getImageData(0,0,o,n);for(let i=0;i<a.length;i+=4){const r=a[i],s=a[i+2],l=Math.min(1,Math.max(0,(r-s-20)/61));a[i+3]=l*Math.max(0,r-157)*2.6}return{data:new Uint8Array(a.buffer),width:o,height:n}}function x4(){const e=new eo(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Mn,e.magFilter=At,e.needsUpdate=!0;function t(n){e.dispose(),e.image=n,e.needsUpdate=!0}function o(){new kd().load("/facades.webp",n=>{const a=document.createElement("canvas");a.width=n.width,a.height=n.height,t(g4(a.getContext("2d"),n))})}return typeof OffscreenCanvas>"u"?o():Te("/facades.webp").then(n=>n.blob()).then(n=>{const a=new Worker(new URL("/hsl-3d/assets/facade.worker-BA0LPYwI.js",import.meta.url),{type:"module"});a.onmessage=({data:i})=>{a.terminate(),i?t(i):o()},a.onerror=()=>{a.terminate(),o()},a.postMessage(n)}).catch(o),e}const Me=`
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
`,We={value:0},wa={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new Ft)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function y4(e,t,o,n){let a=0;if(!t||t==="ferry")for(const i of e){if(i.mode!=="ferry"||Math.hypot(o-i.x,n-i.z)>3800)continue;const r=i.angle*Math.PI/180;if(wa.ferries.value[a].set(i.x,i.z,-Math.sin(r),Math.cos(r)),wa.bends.value[a]=i.bend||0,wa.speeds.value[a]=Fe.smoothstep(i.speed||0,.35,5.6),++a===4)break}wa.boatCount.value=a}const ln={cloudDome:{value:null},domeReady:{value:!1}},E0=`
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
`,w4=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${E0}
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
`;function b4(e){const t=new eo(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=zo,t.generateMipmaps=!0,t.anisotropy=Ke()?1:2,t.magFilter=At,t.minFilter=Mn,t.needsUpdate=!0,wa.waveField.value=t,Te("/waves.bin").then(async s=>{const l=new Uint8Array(await s.arrayBuffer());if(!s.ok||l.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:l,width:256,height:256},t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let n=8125;for(let s=0;s<o.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,o[s]=n>>>24;const a=new eo(o,256,256,bn);a.wrapS=a.wrapT=zo,a.generateMipmaps=!0,a.magFilter=At,a.minFilter=Sd,a.needsUpdate=!0;const i=Ke();Qs(i?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const l=new Pt(s);l.wrapS=zo,l.needsUpdate=!0,ln.cloudDome.value=l,ln.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const r=new ye(new xe(2,2),new Q({depthWrite:!1,uniforms:{daylight:W,waveTime:We,...ln,weather:{value:a}},vertexShader:`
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
      ${Me}
      ${E0}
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
      }`}));r.renderOrder=100,r.frustumCulled=!1,r.onBeforeRender=()=>{We.value=performance.now()*.001},e.add(r)}const Js=[];let B2=-1/0,Dl=-1/0,Rl=-1/0;function j1(e){B2=e+85}function Qt(e=performance.now()){return e<B2}function M4(e=performance.now()){return j0(e)||Qt(e)&&e<Rl?!0:(Rl=e+330,!1)}function Br(e){if(j0(e)||Qt(e)&&e-Dl<125){requestAnimationFrame(Br);return}Dl=e,Js.shift()(),Js.length&&requestAnimationFrame(Br)}function Mt(){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(e=>{Js.push(e),Js.length===1&&requestAnimationFrame(Br)})}let U1=-1/0,xi=-1/0;function W2(e){j1(e),e-xi>120&&(U1=e),xi=e}function j0(e=performance.now()){return e-xi<100&&e-U1<720}function U0(e=performance.now()){return e-xi<2800}function z4(e=performance.now()){return e-xi<620&&e-U1<1450}function k4(){const e=[],t=[],o=[];for(const[r,s,l,f]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[c,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c*r,u*s,l),t.push(f);for(let r=0;r<3;r++)for(let s=0;s<4;s++){const l=r*4+s,f=r*4+(s+1)%4;o.push(l,f,f+4,l,f+4,l+4)}const n=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*r,.469*s,.048),t.push(3);o.push(n,n+1,n+2,n,n+2,n+3);const a=e.length/3;for(const[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*r,.5*s-.16,.031),t.push(4);o.unshift(a,a+1,a+2,a,a+2,a+3);const i=new se;return i.setAttribute("position",new Z(e,3)),i.setAttribute("part",new Z(t,1)),i.setIndex(o),i}const $2=k4(),G2=`
 uniform bool daylight;
 attribute float part;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec3 variation;
 flat varying float beam;
 ${Me}
 ${be}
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
 }`,O2=`
 uniform sampler2D facades,horizon;
 uniform vec2 origin;
 uniform bool daylight;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec3 variation;
 flat varying float beam;
 ${Me}
 ${Ui}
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
 }`;let Ji;function S4(){return Ji||(Ji=new Ae($2,new Q({vertexShader:G2,fragmentShader:O2,transparent:!0,depthWrite:!1}),1),Ji.setColorAt(0,new Ce)),Ji}function A4(e,t,o){const n=new Q({uniforms:{daylight:W,...ve,...zn,facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:G2,fragmentShader:O2}),a=new Ae($2,n,e.length/8);return a.name="Recessed windows",a.renderOrder=-2,X2(a,e,o),a}function X2(e,t,o){let n=0;const a=o?new Float32Array(t.length):t,i=new De,r=new Ce;for(let s=0;s<t.length;s+=8){const[,l,f,c,u,d,h,p]=t.subarray(s,s+8);o&&(l-o.x)**2+(c-o.z)**2>21025||(o&&a.set(t.subarray(s,s+8),n*8),i.set(d*h,0,u,l,0,p,0,f,-u*h,0,d,c,0,0,0,1),e.setMatrixAt(n,i),r.fromArray(Zd(l,f,c)),e.setColorAt(n++,r))}e.count=n,e.visible=n>0,e.boundingSphere=null;for(const s of[e.instanceMatrix,e.instanceColor])!s||!n||(s.clearUpdateRanges(),s.addUpdateRange(0,n*s.itemSize),s.needsUpdate=!0);gi(e,t4(a.subarray(0,n*8))),o&&(e.userData.center={x:o.x,z:o.z})}function H2(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.panes&&(gi(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}function Y2(e,t,o){var s;if(t>131){H2(e);return}const n=e.userData.windowJob;if(n){const l=(s=n.panes)==null?void 0:s.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&X2(n.panes,n.data,o);return}if(t>98)return;const a=e.userData.windowJob={controller:new AbortController},i=a.controller.signal,r=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;Te("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([i,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||i.aborted)){if(l.byteLength%32)throw Error("Invalid opening records");await Mt(),!i.aborted&&(a.data=new Float32Array(l),e.name==="17-74616-37937"&&(a.data=E2(a.data,1)),a.panes=A4(a.data,r,o),e.add(a.panes))}}).catch(l=>{i.aborted||console.warn("Window details unavailable",l)})}function P4(){const e=new Map;function t(o,n,a,i){let r=e.get(o);if(!r){r=document.createElement("canvas"),r.width=Math.ceil(n*2),r.height=a*2;const s=r.getContext("2d");s.setTransform(2,0,0,2,r.width/2,a),i(s),e.size>=80&&e.delete(e.keys().next().value),e.set(o,r)}return r}return{regional(o,n,a,i){const r=t("r"+i,10,10,s=>{s.fillStyle=i,s.strokeStyle="white",s.beginPath(),s.arc(0,0,3.5,0,2*Math.PI),s.fill(),s.stroke()});o.drawImage(r,n-5,a-5,10,10)},dot(o,n,a,i){const r=t(i,42,42,s=>{s.fillStyle=s.shadowColor=i,s.shadowBlur=14,s.beginPath(),s.arc(0,0,4,0,7),s.fill(),s.shadowBlur=0,s.fillStyle="white",s.beginPath(),s.arc(0,0,2,0,7),s.fill()});o.drawImage(r,n-21,a-21,42,42)},badge(o,n,a,i,r,s,l,f){const c=r+(s?"s":"n")+(l?"r":"l")+f,u=t(c,2*i+36,64,d=>{d.shadowColor="#030819",d.shadowBlur=l?4:12,d.shadowOffsetY=4,d.beginPath(),d.roundRect(-i,-13,i*2,26,9),d.fillStyle=s?r:"#091526",d.fill(),d.shadowBlur=d.shadowOffsetY=0,d.strokeStyle=s?"white":r,d.lineWidth=1.6,d.stroke(),d.fillStyle=s?"#071221":"white",d.textAlign="center",d.textBaseline="middle",d.font="bold 14px Arial",d.fillText(f,0,1)});o.drawImage(u,n-u.width/4,a-32,u.width/2,64)}}}const ti=[0,-18,18,-34,34],es=new Uint32Array(ti.length);function C4(e,t){es.fill(0);for(const n of t){if(Math.abs(n.x-e.x)>=55)continue;const a=n.y-e.y;if(!(Math.abs(a)>=46))for(let i=0;i<ti.length;i++)Math.abs(a-ti[i])<12&&es[i]++}let o=0;for(let n=1;n<ti.length;n++)es[n]<es[o]&&(o=n);return ti[o]}function T4(e,t,o,n,a,i){for(const l of e)if(Math.abs(l.x-o)<a+52&&Math.abs(l.y-n)<24)return!0;const r=a+(i?62:16),s=i?85:51;for(const l of t)if(Math.abs(l.y-n)<s&&Math.abs(l.x-o)<r+l.w)return!0;return!1}Ad.setURLModifier(R0);"serviceWorker"in navigator&&navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e));function I4(e,t,o){const a=Math.floor(e/1216),i=Math.floor(t/1216),r=e-a*1216,s=t-i*1216,l=(d,h)=>"/ortho/"+(9327+d)+"-"+(4742+h)+".webp",f=o>=610?[l(a,i)]:[],c=Math.min(r,1216-r),u=Math.min(s,1216-s);return Math.min(c,u)<280&&Math.min(c,u)>55&&f.push(c<u?l(a+(r<608?-1:1),i):l(a,i+(s<608?-1:1))),f}let El,jl=0,er=!1;function _4(e,t,o,n){var r;const a=navigator.connection;if(er||jl>=2||!window.requestIdleCallback||!((r=navigator.serviceWorker)!=null&&r.controller)||!navigator.onLine||a!=null&&a.saveData||a!=null&&a.effectiveType&&a.effectiveType!=="4g"||a!=null&&a.downlink&&a.downlink<5)return;const i=[Math.round(e/40),Math.round(t/40),o>=610].join();if(El!==i){El=i;return}er=!0,window.requestIdleCallback(s=>{var l;if(er=!1,!(s.timeRemaining()<4||!n()))for(const f of I4(e,t,o)){const c=R0(f);if(!(!c.startsWith("/hsl-3d/data/")||Ul.has(c))){Ul.add(c),jl++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:c});break}}})}const Ul=new Set;function Bt(e,t,o,n){return e<t+(o?n:0)}function L4(e,t,o,n){return o&&Bt(e,n?105:63,t===2,14)?2:Bt(e,302,t>0,60)?1:0}function F4(e,t,o){const n=e.x-t.x*o,a=e.z-t.y*o;return Math.hypot(Math.max(-n,n-o,0),Math.max(-a,a-o,0))}function Z2(e,t,o){let n=e.size-t.size;if(!(n<=0)){for(const a of e.keys())if(!t.has(a)&&(o(a),--n===0))break}}function D4(e,t,o,n,a){const i=Math.hypot(a.x-t,a.z-o),r=Math.sqrt(Math.max(0,n*n-i*i)),s=Math.min(1,Math.max(0,(i/Math.max(1,n)-.78)/.2)),l=s*s*(3-2*s);return e.x=t+(a.x-t)*l,e.z=o+(a.z-o)*l,e.range=n+(Math.min(n,r*2+35)-n)*l,e}function R4(e){const t=e?.77:1;let o=t,n=0,a=0,i=0,r=0,s,l=12e3;return{ceiling:t,sample(f,c=!1){const u=f-s;return s=f,c||!(u>0)||u>350?(i=a=n=r=0,o):(r+=u,i++,u>25&&a++,r<850||(a>=Math.max(4,i*.09)?(o=Math.max(.55,o-(a>i*.35?.15:.08)),n<3e3&&(l=Math.min(45e3,l*1.5)),n=0):(n=a<=1?n+r:0,n>=l&&o<t&&(o=Math.min(t,o+.05),n=0)),i=a=r=0),o)}}}function E4(){let e,t=0,o=1e3/60;return(n,a)=>{const i=n-e;if(e=n,!a||!(i>0)||i>250)return t=0,0;o+=.1*(Math.min(i,40)-o),t+=Math.min(i,20);const r=Math.min(1,t/650);return .001*o*r*r*(3-2*r)}}function j4(e){let t=0,o=0,n=0;return{wake(a){t=a+1300,n<30&&(o=0)},rate(a,i,r){return i||a<t?60:r>3900?8:!e&&r<110?60:r<500?30:e?10:12},ready(a,i){const r=1e3/i;return n!==i&&(o=0),n=i,a+1<o?!1:(o=(a-o>r?a:o)+r,!0)}}}const U4=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],q4=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let K2,ql,tr,Vl;function Q2(e=Date.now()){const t=Math.floor(e/36e5);return t!==ql&&(K2??(K2=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"})),tr=Nl(t),Vl=Nl(t+1),ql=t),tr+(Vl-tr)*(e/36e5-t)}function Nl(e){let t,o;for(const n of K2.formatToParts(e*36e5))n.type==="weekday"&&(t=n.value),n.type==="hour"&&(o=Number(n.value));return(t==="Sat"||t==="Sun"?q4:U4)[o]}function e0(e){return(e+.5)*.618033988749895%1}function J2(e){const t=globalThis.__hslBoot,o=R0(e),n=t==null?void 0:t.get(o);return n&&t.delete(o),n}async function ef(e){const t=await J2(e);if(t)return t;const o=await Te(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const ba=1216,Pa=16,Xe=ba/Pa,bo=Xe+1;function V4(e,t,o){const n=new Float32Array(bo*bo);for(let a=0;a<bo;a++)for(let i=0;i<bo;i++)n[a*bo+i]=o(e*ba+Pa*i,t*ba+Pa*a);return n}function Bl(e,t,o,n,a){return e+(t-e)*n+(o-e)*a}function N4(e,t,o){const n=Math.min(Xe,Math.max(0,t/Pa)),a=Math.min(Xe,Math.max(0,o/Pa)),i=Math.min(Xe-1,Math.floor(n)),r=Math.min(Xe-1,Math.floor(a)),s=r*bo+i,l=n-i,f=a-r;return l+f<=1?Bl(e[s],e[s+1],e[s+bo],l,f):Bl(e[s+bo+1],e[s+bo],e[s+1],1-l,1-f)}const ht=40*Xe+1,mn=32*Xe+1;function or(e){const t=new Int8Array(e),o=new Int16Array(mn*ht);let n=0;for(let i=0;i<mn;i++){let r=0,s=0;for(let l=i*ht;l<(i+1)*ht;l++){const f=i?o[l-ht]:0;let c=t[n++];c===-128&&(c=t[n++]&255|t[n++]<<8),r=o[l]=r+f-s+c,s=f}}if(n!==t.length)throw Error("Unexpected elevation grid size");const a=new Map;for(let i=-22;i<10;i+=8)for(let r=-23;r<17;r+=8)a.set(r+","+i,tf(o,r,i));return{heights:o,regions:a}}const vn=Xe*8/4;function tf(e,t,o){const n=vn+1,a=new Float32Array(n*n);if(!e)return a.fill(-2);const i=(t+23)*Xe,r=(o+22)*Xe,s=new Int16Array(n+1);s.fill(32767);for(let l=-1;l<n;l++){const f=r+l*4,c=Math.max(f,0),u=Math.min(mn-1,f+4);let d=32767;for(let h=-1;h<n;h++){const p=i+h*4,m=Math.max(p,0),v=Math.min(ht-1,p+4);let y=32767;for(let x=c;x<=u;x++){const w=x*ht+v;for(let b=x*ht+m;b<=w;b++)y=Math.min(y,e[b])}const g=Math.min(s[h+1],y);s[h+1]=y,h>=0&&l>=0&&(a[l*n+h]=Math.min(g,d)*.1-2),d=g}}return a}const Ma=4*Xe+4,Wl=Ma*2+1,$l=(22*Xe-Ma)*ht+23*Xe-Ma;function B4(e){const t=new Int8Array(e),o=new Int16Array(mn*ht);let n=0;for(let r=0;r<Wl;r++){let s=0,l=0;for(let f=0,c=$l+r*ht;f<Wl;f++,c++){const u=o[c-ht];let d=t[n++];d===-128&&(d=t[n++]&255|t[n++]<<8),s=o[c]=d+s+u-l,l=u}}const a=new Map,i=vn+1;for(let r=-22;r<10;r+=8)for(let s=-23;s<17;s+=8){const l=new Float32Array(i*i).fill(-2);a.set(s+","+r,l);for(let f=0;f<i;f++){const c=r*Xe+f*4;if(!(Math.abs(c)>Ma-4))for(let u=0;u<i;u++){const d=s*Xe+u*4;if(Math.abs(d)>Ma-4)continue;let h=32767;for(let p=-4;p<=4;p++){const m=$l+(Ma+c+p)*ht+Ma+d;for(let v=m-4;v<=m+4;v++)h=Math.min(h,o[v])}l[f*i+u]=h*.1-2}}}if(n!==t.length)throw Error("Invalid centre grid");return{heights:o,regions:a}}let Ds;async function W4(e){if(typeof Worker>"u")return or(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-qxcrSFKs.js",import.meta.url),{type:"module"}),await new Promise((o,n)=>{t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=n,t.postMessage(e,[e])})}catch{return e.byteLength?or(e):or(await of())}finally{t==null||t.terminate()}}let pa,$4;async function of(e="/terrain.bin"){return ef(e)}let q1=!1,ar,Gl=0;async function Wr(e){const t=await of(e);({heights:pa,regions:Ds}=e==="/centre.bin"?B4(t):await W4(t)),q1=e==="/centre.bin"}function G4(e,t){return!q1||e>=-4&&e<4&&t>=-4&&t<4?!0:(!ar&&performance.now()>=Gl&&(ar=Wr().catch(o=>{ar=null,Gl=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Ol(){return q1}async function O4(){var e;if((e=vi)!=null&&e["/centre.bin"])try{return await Wr("/centre.bin")}catch(t){console.warn("Loading full terrain",t)}return Wr()}function af(){return $4??($4=O4().catch(e=>{console.warn("Terrain unavailable",e)}))}function J(e,t){if(!pa)return 0;const o=e/Pa,n=t/Pa,a=Math.floor(o),i=Math.floor(n),r=o-a,s=n-i,l=a+23*Xe,f=i+22*Xe,c=Math.max(0,Math.min(mn-1,f))*ht+Math.max(0,Math.min(ht-1,l)),u=l>=0&&l<ht-1?1:0,d=f>=0&&f<mn-1?ht:0,h=pa[c+u]*.1,p=pa[c+d]*.1;if(r+s<=1){const v=pa[c]*.1;return v+(h-v)*r+(p-v)*s}const m=pa[c+u+d]*.1;return m+(p-m)*(1-r)+(h-m)*(1-s)}function nf(e,t){return(Ds==null?void 0:Ds.get(e+","+t))??tf(pa,e,t)}const nr=e=>Math.min(1,Math.max(0,e)),$r=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;$r.push([e*Math.cos(o),e*Math.sin(o)])}function X4(e,t,o,n,a=J){const{x:i,y:r,z:s}=e.position,l=e.matrixWorld.elements,f=(w,b)=>(w*l[0]+b*l[2])/Math.sqrt(64+w*w+b*b),c=Math.max(0,r-a(i,s)),u=1/(1+(c/105)**2);let d=0,h=0;for(const[w,b]of $r){const M=nr(1-a(i+w,s+b));d+=M,h+=M*f(w,b)}h=.84*h/Math.max(1,d),d=nr(d/($r.length*.63));const p=1/(1+((i-175)**2+(s-388)**2)/22500),m=1/(1+((i-840)**2+(s-753)**2)/16e3),v=1/(1+(i*i+s*s)/32e5),y={wind:[.038+.38*(1-u)+d*.056,0],surf:[d*u*.47,h-.23],swell:[d*u*.32,h+.23],city:[u*(1-d)*(.075+.24*v+.26*p)*(.43+.57*n),f(141-i,425-s)*p*.64],crowd:[u*n*.46*(p+.77*m),.77*(p>m?f(175-i,386-s):f(840-i,753-s))],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function g(w,b,M,k){const P=y[w];if(b<=0)return;const A=P[0]**2+b**2,z=b**2/A;P[0]=Math.sqrt(A),P[1]+=z*(M-P[1]),P[2]+=z*(k-P[2])}function x(w){if(w.mode==="metro"||w.mode==="ferry")return;const b=w.x-i,M=w.z-s,k=b*b+M*M;if(!(k<14400))return;const P=f(b,M),A=nr((w.speed||0)/16),z=(w.alpha??1)/(1+(k+c*c)/420);w.mode==="train"||w.mode==="tram"?g("rail",z*(.075+A*.63),P,.65+A*.79):(g("motor",z*(.125+.18*A),P,.74+.78*A),g("wheels",z*.56*A,P,.72+.5*A))}c<160&&(t.forEach(x),o==null||o.forEach(x));for(const w of Object.values(y))w[0]=Math.min(.61,w[0]),w[1]=Math.min(.94,Math.max(-.94,w[1]));return y}function H4(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,n,a,i,r,s=!1,l=-1/0;const f={};function c(p){console.warn("Environmental sound unavailable",p),i==null||i.terminate(),o==null||o.close().catch(()=>{}),s=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function u(){o=new t({latencyHint:"playback"}),a=o.createBiquadFilter(),a.type="lowpass",n=o.createGain(),n.gain.value=0,a.connect(n).connect(o.destination),i=new Worker(new URL("/hsl-3d/assets/ambience-synth-CVsxsSMJ.js",import.meta.url),{type:"module"}),i.onerror=c,i.onmessage=({data:{name:p,pcm:m,sampleRate:v}})=>{const y=o.createBuffer(1,m.length,v);y.copyToChannel(m,0);const g=o.createBufferSource(),x=o.createGain(),w=o.createStereoPanner();g.buffer=y,g.loop=!0,x.gain.value=0,g.connect(x).connect(w).connect(a),g.start(),f[p]={source:g,gain:x,pan:w}}}function d(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function h(){if(!(!o||o.state==="closed")){if(clearTimeout(r),document.hidden){n.gain.cancelScheduledValues(o.currentTime),n.gain.value=0,d();return}l=-1/0,s?o.resume().catch(c):r=setTimeout(d,210),n.gain.setTargetAtTime(s?.82:0,o.currentTime,s?.16:.026)}}return e.addEventListener("click",()=>{try{o||u(),s=!s,e.title=s?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(s)),h()}catch(p){c(p)}}),document.addEventListener("visibilitychange",h),function(m,v,y,g,x,w){if(!s||m-l<100||document.hidden)return;l=m;const b=X4(v,y,w,Q2()),M=o.currentTime;a.frequency.setTargetAtTime(g?970:10300,M,.16);for(const k in f){const{gain:P,pan:A,source:z}=f[k],[S,_,L]=b[k];P.gain.setTargetAtTime(x?0:S*(g?.66:1),M,.17),A.pan.setTargetAtTime(_,M,.1),L&&z.playbackRate.setTargetAtTime(L,M,.18)}}}function Wt(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),i={},r={},s=e[0].morphTargetsRelative,l=new se;l.morphTargetsRelative=s;let f=0;for(let c=0;c<e.length;++c){const u=e[c];let d=0,h=0;if(o!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),h++}if(h!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(o)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,p,c),f+=p}}if(o){let c=0;const u=[];for(let d=0;d<e.length;++d){const h=e[d].index;for(let p=0;p<h.count;++p)u.push(h.getX(p)+c);c+=e[d].attributes.position.count}l.setIndex(u)}for(const c in i){const u=Xl(i[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in r){const u=r[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const h=[];for(let m=0;m<r[c].length;++m)h.push(r[c][m][d]);const p=Xl(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Xl(e){let t,o,n,a=-1,i=0;for(let f=0;f<e.length;++f){const c=e[f];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=c.itemSize),o!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=c.count*o}const r=new t(i),s=new ze(r,o,n);let l=0;for(let f=0;f<e.length;++f){const c=e[f];if(c.isInterleavedBufferAttribute){const u=l/o;for(let d=0,h=c.count;d<h;d++)for(let p=0;p<o;p++){const m=c.getComponent(d,p);s.setComponent(d+u,p,m)}}else r.set(c.array,l);l+=c.count*o}return a!==void 0&&(s.gpuType=a),s}function Y4(){const e=[];function t(i,r=0){i.deleteAttribute("uv"),i.setAttribute("finish",new Z(new Float32Array(i.attributes.position.count).fill(r),1)),e.push(i)}function o(i,r,s,l=s,f=0){const c=new ne(l/Math.SQRT2,s/Math.SQRT2,r,4);t(c.rotateY(Math.PI/4).translate(0,i+r/2,0),f)}function n(i,r,s,l,f,c,u=2,d=0,h=10){t(new $o(1,h,Math.ceil(h*.68)).scale(l,f,c).rotateZ(d).translate(i,r,s),u)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),n(0,10.76,0,.49,.49,.49,2,0,24),n(0,11.56,0,.234,.38,.175);for(const i of[-1,1]){n(.115*i,11.87,0,.085,.181,.086,2,-i*.39),n(.204*i,12.01,0,.109,.081,.09),n(.3*i,11.99,0,.081,.032,.041,3,-i*.34),n(.383*i,11.775,0,.159,.319,.086,2,-i*.87);for(let r=0;r<9;r++){const s=r/8;n(i*(.313+s*.42),11.62+s*.236,-.02,.067,.25+.087*s,.043,2,i*(.4+s*.53),8)}n(0,11.55,.16*i,.125,.165,.04,3);for(const r of[-1,1]){const s=i*1.68;t(new ne(.076,.097,.58,10).translate(s,.93,r*1.68),1),n(s,1.247,r*1.68,.112,.112,.112,1);const l=[];for(let f=0;f<=12;f++){const c=f/6-1;l.push(new U(r*1.68,.824+.35*c*c,c*1.68))}if(i<0)for(const f of l)[f.x,f.z]=[f.z,f.x];t(new si(new rn(l),16,.018,5,!1),1)}}const a=new ye(Wt(e),new Q({uniforms:{daylight:W,...ve},vertexShader:`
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
 ${Me}
 ${be}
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
 }`}));return a.name="Keisarinnankivi",a.position.set(856.37,J(856.37,739.4),739.4),a.rotation.y=.046,a.layers.enable(1),a}function ea(e,t,o,n=4){const a=new Pt,i=new AbortController;a.flipY=!1,a.anisotropy=n,a.addEventListener("dispose",()=>{var s;i.abort(),(s=a.image)==null||s.close()});async function r(){const s=await Te(e,{signal:i.signal});if(!s.ok)throw Error(s.status);const l=await Co(await s.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await Mt(),i.signal.aborted){l.close();return}a.image=l,a.needsUpdate=!0,o==null||o(a)}return r().catch(s=>{i.signal.aborted||console.warn("Street photo unavailable",e,s)}),a}const Z4=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],V1=.046,Hl=Math.cos(V1),Yl=Math.sin(V1),yi=[];for(const[e,t,o]of Z4){const n=o.split("/");n.forEach((a,i)=>{for(let r=0;r<a.length;r++){if(a[r]===" ")continue;const s=(r-(a.length-1)*.5)*3.1,l=(i-(n.length-1)*.5)*3.08;yi.push({x:750+e*.1+s*Hl+l*Yl,z:726+t*.1+l*Hl-s*Yl,tone:a[r],yaw:V1,front:i===0&&(n.length>1||t>220)?-1:1})}})}const Zl=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function sf(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&yi.some(n=>Math.abs(n.x-e)<o&&Math.abs(n.z-t)<o)}function K4(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,n=t+e.dx*e.length,a=o+e.dz*e.length;if(Math.max(t,n)<750||Math.min(t,n)>905||Math.max(o,a)<730||Math.min(o,a)>785)return!1;const i=Math.ceil(e.length/.6);for(let r=0;r<=i;r++){const s=r*e.length/i;if(sf(e.x+s*e.dx+e.dz*e.offset,e.z+s*e.dz-e.dx*e.offset,2.4))return!0}return!1}function Q4(e){const t=[],o=[],n=[];function a(l,f,c,u,d,h=1,p=1){const m=t.length/3;t.push(...l,...f,...c,...u),o.push(0,0,d,h,0,d,h,p,d,0,p,d),n.push(m,m+1,m+2,m,m+2,m+3)}function i(l,f,c,u,d,h,p){const m=l-u/2,v=l+u/2,y=f-d/2,g=f+d/2,x=c-h/2,w=c+h/2;for(const b of[x,w])a([m,y,b],[v,y,b],[v,g,b],[m,g,b],p,u,d);for(const b of[m,v])a([b,y,x],[b,y,w],[b,g,w],[b,g,x],p,h,d);a([m,g,x],[v,g,x],[v,g,w],[m,g,w],p,u,h)}const r=e?10:2;for(let l=0;l<4;l++){let c=function(u,d,h){const p=1.506*u*d,m=1.506*d;return[Math.cos(f)*p+Math.sin(f)*m,3.35-1.03*d-.078*(1-u*u)*d-h,Math.cos(f)*m-Math.sin(f)*p]};const f=l*Math.PI/2;for(let u=0;u<r;u++){const d=2*u/r-1,h=2*(u+1)/r-1,p=e?3:1;for(let m=0;m<p;m++){const v=m/p,y=(m+1)/p;a(c(d,v,0),c(h,v,0),c(h,y,0),c(d,y,0),0)}a(c(d,1,0),c(h,1,0),c(h,1,.225),c(d,1,.225),1)}}for(const l of[-1.4,1.4])for(const f of[-1.4,1.4])i(l,1.043,f,.041,2.52,.041,2);if(i(0,.35,1.024,2.61,.91,.72,3),i(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){i(0,2.2,l,2.84,.041,.045,2);for(const f of[-1.4,1.4]){i(f,.09,l,.176,.18,.176,12),i(f,1.89,l,.066,.136,.066,12),i(f,2.18,l,.071,.113,.071,12);const c=f*.61;a([f,1.89,l],[c,2.186,l],[c,2.215,l],[f,1.919,l],2)}}for(const l of[-1.4,1.4])i(l,2.19,0,.041,.045,2.8,2);a([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),a([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),a([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),i(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])i(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const f=(l-2)*.522;for(let c=0;c<3;c++)i(f+.016*Math.sin(l+c),.913+c*.109,1.036,.488-c*.023,.103,.58-c*.022,16+c);for(let c=0;c<8;c++){const u=(d,h)=>[f+(d-4)*.059,h,-.854+.041*Math.sin(d*1.35+l)];a(u(c,1.03),u(c+1,1.03),u(c+1,1.871),u(c,1.871),19)}i(f,.916,1.02,.504,.135,.688,5),a([f-.236,1.113,.706],[f+.236,1.113,.706],[f+.236,.988,1.337],[f-.236,.988,1.337],6+l);for(const c of[-.244,.244])i(f+c,1.031,.817,.021,.185,.27,5);i(f,1.056,.694,.499,.188,.024,5),i(f,1.164,.803,.014,.214,.011,4),a([f-.132,1.185,.84],[f+.132,1.185,.84],[f+.132,1.317,.81],[f-.132,1.317,.81],11)}i(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])i(l,1.02,-1.18,.53,.321,.405,5)}const s=new se;return s.setIndex(n),s.setAttribute("position",new Z(t,3)),s.setAttribute("detail",new Z(o,3)),s}function J4(e){const t={value:null},o={value:!1},n=new Q({uniforms:{waveTime:We,signs:t,ready:o,...ve},side:$e,vertexShader:`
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
  ${Me}
  ${be}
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
  }`}),a=new L0,i=new U(825,0,755);a.position.copy(i);for(const r of[!0,!1]){const s=new Ae(Q4(r),n,yi.length);s.position.copy(i).multiplyScalar(-1);const l=new ko;for(const[f,c]of yi.entries())l.position.set(c.x,J(c.x,c.z),c.z),l.rotation.y=c.yaw+(c.front<0?Math.PI:0),l.updateMatrix(),s.setMatrixAt(f,l.matrix),s.setColorAt(f,new Ce(...c.tone==="w"?[.94,.935,.914]:c.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));r&&(s.onBeforeRender=()=>{s.onBeforeRender=()=>{},ea("/torikauppa.webp",!0,f=>{t.value=f,o.value=!0})}),s.layers.enable(1),s.name=r?"Kauppatori stalls":"Kauppatori roofs",a.addLevel(s,r?0:145,.1)}return a.addLevel(new Po,1480,.08),a.visible=W.value,e.add(a),a}function e5(e,t,o,n,a){const i=n-o.time;if(o===a&&i>0&&Number.isFinite(o.angle)){const s=o.angle*Math.PI/180,l=Math.min(9,i)*Math.max(0,o.speed??0);e.x+=Math.sin(s)*l,e.z-=Math.cos(s)*l,i>9&&(e.speed=(o.speed??0)*Math.max(0,10-i))}const r={latest:a,time:n,dx:0,dz:0,turn:0,start:n};if(t&&n>=t.time&&n-t.time<.5){if(t.latest!==a){const f=t.x-e.x,c=t.z-e.z;f*f+c*c<225&&(r.dx=f,r.dz=c,r.turn=(t.angle-e.angle+540)%360-180)}else r.dx=t.dx,r.dz=t.dz,r.turn=t.turn,r.start=t.start;const s=Math.min(1,(n-r.start)/1.5),l=1-s*s*(3-2*s);e.x+=r.dx*l,e.z+=r.dz*l,e.angle+=r.turn*l}return r.x=e.x,r.z=e.z,r.angle=e.angle,r}function t5(e,t,o){const n=e.angle*Math.PI/180,a=Math.sin(n),i=Math.cos(n);for(let r=o;r>=0;r--){const s=t[r].x-e.x,l=t[r].z-e.z,f=l*i-s*a;if(!(f<35))return Math.max(-.003,Math.min(.003,(s*i+l*a)/(f*f)))}return 0}function rf(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function lf(e,t,o,n,a){const i=o*.39,r=Math.sin(t),s=Math.cos(t),l=n(e.x-r*i,e.z-s*i),f=n(e.x+r*i,e.z+s*i);return{slope:Math.atan2(l-f,i*2),bank:Math.atan2(n(e.x+s,e.z-r)-n(e.x-s,e.z+r),2),level:Math.max(a,(l+f)*.5)}}function o5(e,t,o,n,a=!1){var g;const i=e.mode==="bus",r=-e.angle*Math.PI/180,s=n(e.x,e.z),{slope:l,bank:f,level:c}=lf(e,r,t,n,s),u=new Ia(l,r,f,"YXZ"),d=i?0:((g=e.hinges)==null?void 0:g[0])??0,h=-t/6;function p(x,w,b){const M=Math.cos(d),k=Math.sin(d),P=new U(M*x+k*(b-h),w,h+M*(b-h)-k*x).applyEuler(u);return P.y+=c-s+.025,P}const m=-t*.5+(i?0:.23),v=a?p(i?.614:0,1.966,m+.842):p(i?.35:.64,2.035,-t/2-(o?2.16:1.55)),y=a?p(i?.614:0,o?.344:-.48,m-7.5):p(i?.56:0,1.935,-t/2+(i?.91:1.14));return{yaw:Math.atan2(v.x,v.z),pitch:Math.atan2(v.y,Math.hypot(v.x,v.z)),distance:v.length(),aim:y}}function a5(e,t,o){const{level:n,slope:a,bank:i}=rf(e,t),r=new Ia(a,-e.angle*Math.PI/180,i,"YXZ");function s(f,c){const u=new U(0,f,c).applyEuler(r);return u.y+=n+.025-o,u}const l=s(6.51,-5.18);return{yaw:Math.atan2(l.x,l.z),pitch:Math.atan2(l.y,Math.hypot(l.x,l.z)),distance:l.length(),aim:s(5.1,-21)}}function n5(e,t,o,n=!1,a="roof"){var y;const i=-e.angle*Math.PI/180,r=Math.sin(i),s=Math.cos(i),l=((y=e.railOffsets)==null?void 0:y[1])??0,f=-t/4,c=l*s+f*r,u=f*s-l*r,d=o(e.x+c,e.z+u)-o(e.x,e.z),h=(g,x,w)=>{const b=-g/f;return{x:b*c+s*x,y:b*d+w+.025,z:b*u-r*x}},p={side:[h(2.2,4.8,2.15),h(5.8,1.5,2.04)],seat:[h(3.67,.23,2.126),h(9.4,n?-.75:.18,2.22)],window:[h(4.65,1.01,2.05),h(5.48,2.4,2.015)],roof:[h(n?1.04:2.94,1.14,5.34),h(8.35,n?.24:.04,n?4.35:5.14)]},[m,v]=p[a];return{yaw:Math.atan2(m.x,m.z),pitch:Math.atan2(m.y,Math.hypot(m.x,m.z)),distance:Math.hypot(m.x,m.y,m.z),aim:v}}const N1={streetscape:{value:null},probeEye:{value:new U},probeWeight:{value:0}},i5=[0,4,1,5],Kl=new Ce;let Io,ts,_o=0,Ql=-1/0,Jl,ec=-1/0;function s5(e,t,o,n,a,i,r,s,l=!1){const{probeEye:f,probeWeight:c,streetscape:u}=N1,d=Ke();if(!s||a>165||(d?!l||i<.72:i<.8)){c.value=0,_o=0;return}if(d&&r-ec<25)return;const h=f.value;if((Jl!==W.value||Math.hypot(o-h.x,n-h.z)>26)&&(_o=0,c.value=0),_o===0&&c.value>0&&r-Ql<420&&Math.hypot(o-h.x,n-h.z)<1.5)return;Io||(ts=new Pd(d?96:256,{generateMipmaps:!1,minFilter:At}),Io=new Cd(.35,d?105:185,ts),Io.layers.set(1),Io.coordinateSystem=e.coordinateSystem,Io.updateCoordinateSystem(),u.value=ts.texture),_o===0&&(Jl=W.value,Ql=r,h.set(o,J(o,n)+2.35,n),Io.position.copy(h),Io.updateMatrixWorld()),ec=r;const p=i5[_o%4],m=e.getRenderTarget(),v=t.background,y=e.getClearAlpha();e.getClearColor(Kl);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(ts,p),e.render(t,Io.children[p])}finally{e.setRenderTarget(m),e.setClearColor(Kl,y),t.background=v}_o=(_o+1)%4,_o||(c.value=1)}const tc=new ho,os=new U;class cf extends D1{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Z(t,3)),this.setAttribute("uv",new Z(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,n=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),n.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new ui(o,6,1);return this.setAttribute("instanceStart",new Ze(n,3,0)),this.setAttribute("instanceEnd",new Ze(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new ui(o,6,1);return this.setAttribute("instanceColorStart",new Ze(n,3,0)),this.setAttribute("instanceColorEnd",new Ze(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Td(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),tc.setFromBufferAttribute(o),this.boundingBox.union(tc))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let i=0,r=t.count;i<r;i++)os.fromBufferAttribute(t,i),a=Math.max(a,n.distanceToSquared(os)),os.fromBufferAttribute(o,i),a=Math.max(a,n.distanceToSquared(os));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}_s.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new lo},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Is.line={uniforms:C2.merge([_s.common,_s.fog,_s.line]),vertexShader:`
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
		`};class B1 extends Q{constructor(t){super({type:"LineMaterial",uniforms:C2.clone(Is.line.uniforms),vertexShader:Is.line.vertexShader,fragmentShader:Is.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ir=new Ft,oc=new U,ac=new U,Qe=new Ft,Je=new Ft,to=new Ft,sr=new U,rr=new De,tt=new Id,nc=new U,as=new ho,ns=new nt,oo=new Ft;let so,ka;function ic(e,t,o){return oo.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),oo.multiplyScalar(1/oo.w),oo.x=ka/o.width,oo.y=ka/o.height,oo.applyMatrix4(e.projectionMatrixInverse),oo.multiplyScalar(1/oo.w),Math.abs(Math.max(oo.x,oo.y))}function r5(e,t){const o=e.matrixWorld,n=e.geometry,a=n.attributes.instanceStart,i=n.attributes.instanceEnd,r=Math.min(n.instanceCount,a.count);for(let s=0,l=r;s<l;s++){tt.start.fromBufferAttribute(a,s),tt.end.fromBufferAttribute(i,s),tt.applyMatrix4(o);const f=new U,c=new U;so.distanceSqToSegment(tt.start,tt.end,c,f),c.distanceTo(f)<ka*.5&&t.push({point:c,pointOnLine:f,distance:so.origin.distanceTo(c),object:e,face:null,faceIndex:s,uv:null,uv1:null})}}function l5(e,t,o){const n=t.projectionMatrix,i=e.material.resolution,r=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,f=s.attributes.instanceEnd,c=Math.min(s.instanceCount,l.count),u=-t.near;so.at(1,to),to.w=1,to.applyMatrix4(t.matrixWorldInverse),to.applyMatrix4(n),to.multiplyScalar(1/to.w),to.x*=i.x/2,to.y*=i.y/2,to.z=0,sr.copy(to),rr.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,h=c;d<h;d++){if(Qe.fromBufferAttribute(l,d),Je.fromBufferAttribute(f,d),Qe.w=1,Je.w=1,Qe.applyMatrix4(rr),Je.applyMatrix4(rr),Qe.z>u&&Je.z>u)continue;if(Qe.z>u){const x=Qe.z-Je.z,w=(Qe.z-u)/x;Qe.lerp(Je,w)}else if(Je.z>u){const x=Je.z-Qe.z,w=(Je.z-u)/x;Je.lerp(Qe,w)}Qe.applyMatrix4(n),Je.applyMatrix4(n),Qe.multiplyScalar(1/Qe.w),Je.multiplyScalar(1/Je.w),Qe.x*=i.x/2,Qe.y*=i.y/2,Je.x*=i.x/2,Je.y*=i.y/2,tt.start.copy(Qe),tt.start.z=0,tt.end.copy(Je),tt.end.z=0;const m=tt.closestPointToPointParameter(sr,!0);tt.at(m,nc);const v=Fe.lerp(Qe.z,Je.z,m),y=v>=-1&&v<=1,g=sr.distanceTo(nc)<ka*.5;if(y&&g){tt.start.fromBufferAttribute(l,d),tt.end.fromBufferAttribute(f,d),tt.start.applyMatrix4(r),tt.end.applyMatrix4(r);const x=new U,w=new U;so.distanceSqToSegment(tt.start,tt.end,w,x),o.push({point:w,pointOnLine:x,distance:so.origin.distanceTo(w),object:e,face:null,faceIndex:d,uv:null,uv1:null})}}}class c5 extends ye{constructor(t=new cf,o=new B1({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,n=t.attributes.instanceEnd,a=new Float32Array(2*o.count);for(let r=0,s=0,l=o.count;r<l;r++,s+=2)oc.fromBufferAttribute(o,r),ac.fromBufferAttribute(n,r),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+oc.distanceTo(ac);const i=new ui(a,2,1);return t.setAttribute("instanceDistanceStart",new Ze(i,1,0)),t.setAttribute("instanceDistanceEnd",new Ze(i,1,1)),this}raycast(t,o){const n=this.material.worldUnits,a=t.camera;if(a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const i=t.params.Line2!==void 0&&t.params.Line2.threshold||0;so=t.ray;const r=this.matrixWorld,s=this.geometry,l=this.material;ka=l.linewidth+i,s.boundingSphere===null&&s.computeBoundingSphere(),ns.copy(s.boundingSphere).applyMatrix4(r);let f;if(n)f=ka*.5;else{const u=Math.max(a.near,ns.distanceToPoint(so.origin));f=ic(a,u,l.resolution)}if(ns.radius+=f,so.intersectsSphere(ns)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),as.copy(s.boundingBox).applyMatrix4(r);let c;if(n)c=ka*.5;else{const u=Math.max(a.near,as.distanceToPoint(so.origin));c=ic(a,u,l.resolution)}as.expandByScalar(c),so.intersectsBox(as)!==!1&&(n?r5(this,o):l5(this,a,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(ir),this.material.uniforms.resolution.value.set(ir.z,ir.w))}}class Gr extends cf{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setPositions(n),this}setColors(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setColors(n),this}setFromPoints(t){const o=t.length-1,n=new Float32Array(6*o);for(let a=0;a<o;a++)n[6*a]=t[a].x,n[6*a+1]=t[a].y,n[6*a+2]=t[a].z||0,n[6*a+3]=t[a+1].x,n[6*a+4]=t[a+1].y,n[6*a+5]=t[a+1].z||0;return super.setPositions(n),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class f5 extends c5{constructor(t=new Gr,o=new B1({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function d5(e,t=J){const o=[];function n(a,i){o.push(a,t(a,i)+.18,i)}for(let a=0;a<e.length;a++){const[i,r]=e[a];if(!a){n(i,r);continue}const[s,l]=e[a-1],f=Math.ceil(Math.hypot(i-s,r-l)/3);for(let c=1;c<=f;c++)n(s+(i-s)*c/f,l+(r-l)*c/f)}return o}function h5(e){let t,o;const n=[6,3].map((a,i)=>{const r=new B1({linewidth:a,color:464946,transparent:!0,opacity:i?.86:.61,depthWrite:!1});r.fragmentShader=r.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const s=new f5(new Gr,r);return s.visible=!1,s.renderOrder=40+i,e.add(s),s});return(a,i,r)=>{if(a!==t){if(o&&o.dispose(),t=a,o=null,a){const s=d5(a.line);s.length>=6&&(o=new Gr().setPositions(s),n[1].material.color.set(i))}for(const s of n)s.visible=!!o,o&&(s.geometry=o)}for(let s=0;s<n.length;s++)n[s].material.linewidth=(s?3:6)*r}}function ff(e,t,o,n){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(n,o,t).then(()=>{var a;(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!n.parent||n.visible||Qt()||document.hidden)return;const i=e.getRenderTarget(),r=new Kt(1,1);try{n.visible=!0,e.setRenderTarget(r),e.render(n,o)}finally{n.visible=!1,e.setRenderTarget(i),r.dispose()}})}).catch(()=>{})}const u5=[[666739890,137.2,427.07,6,null,177],[666739908,192.54,424.14,12,null,177],[1691951446,192.65,435.9,12,null,-3],[1691951493,191.58,417.01,12,null,-3],[1691951498,324.72,406.89,24,124,-34],[2090858233,202.94,424.71,12,93,177],[2090858234,215.4,416.47,-12,177,-3],[2090858235,205.48,405.94,-12,null,93],[2090858236,213.77,405.66,-12,null,-87],[2090860425,84.09,422.62,0,93,-3],[2090860426,145.53,419.82,6,null,-3],[2090861584,49.71,435.49,0,103,null,93],[2090861585,74.56,430.91,0,93,177],[2090861815,46.07,429.97,0,105],[2092472341,217.3,426.56,12,93,177],[2310482494,325.04,379.09,24,177,93],[2310482495,333.13,377.99,24,null,-87,177],[2310482785,333.86,387.37,24,177],[2310482934,332.32,412.05,24,null,null,-57],[2310482942,267.89,431.99,18,-87,null,-87],[2310483646,229.34,426.07,12,93,177,93],[2310484637,202.95,435.64,12,-87,-3],[2310484638,218.6,433.96,12,null,-3],[2310484639,228.7,416.33,12,93,-3],[2310484641,229.65,433.67,12,null,-3],[2310484947,260.59,424.5,-18,-139],[2310485510,276.82,423.64,18,93],[2310485511,268.03,413.36,18,93],[2310486668,298.59,428.32,24,null,null,-72],[2310486671,316.4,422.71,24,-58],[2310486673,313.5,414.76,24,-58,30],[2311033984,219.14,446.73,12,null,177],[2311033985,242.4,406,-18,-140,121],[2311042793,307.41,405.56,24,null,30],[2311042794,318.57,397.79,24,125,-56],[3043179467,216.77,461.4,-12,0],[3044416406,274.71,443.2,18,-87],[3044516549,274.73,440.85,18,-87],[3044516552,322.66,428.74,24,-58,30],[3170187265,75.16,453.79,0,-87]];function p5(e){const t=[],o=new ne(.042,.061,1,9),n=new fe,a=new ne(.119,.119,.133,10,1,!0,-Math.PI*.5,Math.PI).rotateX(-Math.PI/2),i=new pi(.098,16);for(const[,r,s,l,f,c,u]of u5){let m=function(x,w,b,M=0,k=0,P=1,A=1,z=1){const{position:S,normal:_}=x.attributes;for(const L of x.index.array){const C=M+S.getX(L)*P,T=k+S.getZ(L)*z;t.push(r+p*C+h*T,d+w+S.getY(L)*A,s-h*C+p*T,p*_.getX(L)+h*_.getZ(L),_.getY(L),-h*_.getX(L)+p*_.getZ(L),b,l,S.getX(L)*10,S.getY(L)*10)}},g=function(x,w,b,M,k=0){if(x==null)return;const P=x*Math.PI/180;h=Math.sin(P),p=Math.cos(P),m(n,w,1,k,.132,.291,.27*M+.048,.19),m(n,w,2,k,.231,.326,.27*M+.076,.023),m(n,w,1,k,.248,.3,.27*M+.047,.018),k&&m(n,w,0,k/2,.016,Math.abs(k)+.09,.075,.088);for(let A=0;A<M;A++){const z=w+.27*((M-1)*.5-A);m(a,z,1,k,.321),m(i,z,b+A,k,.261)}};const d=e(r,s);let h=0,p=1;const y=f!=null||u!=null?3.77:2.79;m(o,y*.5,0,0,0,1,y),m(o,.17,1,0,0,1.94,.34),m(o,y-.041,1,0,0,1.26,.092),g(f,3.271,3,3),g(c,2.351,6,2),g(u,3.271,8,3,f==null?0:.379),c!=null&&(h=Math.sin(c*Math.PI/180),p=Math.cos(c*Math.PI/180),m(n,1.095,11,0,.101,.136,.252,.112),m(n,1.1,1,0,.161,.085,.144,.012),m(i,1.1,2,0,.17,.313,.313))}return new Float32Array(t)}function m5(e,t=p5(e)){const o=new se,n=new F0(t,10);for(const[a,i,r]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(a,new Ze(n,i,r));return o}function v5(e,t){const o=new Q({uniforms:{daylight:W,waveTime:We,...ve},side:$e,vertexShader:`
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
  ${be}
  ${Me}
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
  }`});let n;return(a,i,r,s,l=!1)=>{const f=Bt(r,495,n==null?void 0:n.visible,50)&&Bt(Math.abs(a-195),528,n==null?void 0:n.visible,55)&&Bt(Math.abs(i-413),390,n==null?void 0:n.visible,40);return(f||l)&&!n&&s&&(n=new ye(m5(t,s),o),n.layers.enable(1),e.add(n)),n&&(n.visible=f),n}}function g5(e,t,o,n,a,i){const r=1/Math.sqrt(7.839999999999999+a*a),s=1/Math.sqrt(1.76*1.76+i*i),l=2.8*r,f=a*r,c=n.dz,u=n.dx,d=1.76*s,h=i*s,p=.91+.17*n.shape;e[t]=(c*d+u*h*f)*.98,e[t+1]=l*h*.98,e[t+2]=(c*h*f-u*d)*.98,e[t+3]=0,e[t+4]=u*d*f-c*h,e[t+5]=l*d,e[t+6]=u*h+c*d*f,e[t+7]=0,e[t+8]=l*u*p,e[t+9]=-f*p,e[t+10]=l*c*p,e[t+11]=0,e[t+12]=o.x,e[t+13]=o.y,e[t+14]=o.z,e[t+15]=1}function x5(e){const t=e.attributes.position.count,o=new Uint32Array(t),n=new Uint32Array(2**Math.ceil(Math.log2(t*2))),a=n.length-1,i=Object.values(e.attributes).map(s=>{const{array:l,itemSize:f}=s;return{attribute:s,size:f,words:new Uint32Array(l.buffer,l.byteOffset,l.length)}});let r=0;for(let s=0;s<t;s++){let l=2166136261;for(const{words:c,size:u}of i)for(let d=0;d<u;d++)l=Math.imul(l^c[s*u+d],16777619);let f=(l^l>>>16)&a;e:for(;n[f];){const c=n[f]-1;for(const{words:u,size:d}of i)for(let h=0;h<d;h++)if(u[s*d+h]!==u[c*d+h]){f=f+1&a;continue e}break}if(!n[f]){if(s!==r)for(const{words:c,size:u}of i)for(let d=0;d<u;d++)c[r*u+d]=c[s*u+d];n[f]=++r}o[s]=n[f]-1}for(const{attribute:s,size:l}of i)s.array=s.array.slice(0,r*l),s.count=r;return e.setIndex(new ze(r<=65535?new Uint16Array(o):o,1)),e}function sc({index:e,attributes:t}){const o=new se;o.setIndex(new ze(e,1));for(const[n,{array:a,itemSize:i}]of Object.entries(t))o.setAttribute(n,new ze(a,i));return o}function _t(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}const wi=3,Ko={coachCount:{value:0},coachPose:{value:new Float32Array(wi*4)},coachGrade:{value:new Float32Array(wi*4)}},Lo=[],is=new Float64Array(wi);function y5(e,t,o,n,a,i,r){if(Lo.length=0,Ko.coachCount.value=0,i>140)return Lo;const s=(r?75:Math.min(75,i*2.7))**2;r&&(n=r.x,a=r.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let f=(l.x-n)**2+(l.z-a)**2;if(!(f<=s))continue;l===o&&(f=-1);let c=Lo.length;for(;c>0&&is[c-1]>f;)c--;if(c!==wi){for(let u=Math.min(Lo.length,wi-1);u>c;u--)Lo[u]=Lo[u-1],is[u]=is[u-1];Lo[c]=l,is[c]=f}}return Lo}function w5(e,t,o,n,a,i){const r=4*Ko.coachCount.value++,s=Ko.coachPose.value,l=Ko.coachGrade.value;s[r]=e.x,s[r+1]=e.z,s[r+2]=Math.cos(t),s[r+3]=Math.sin(t),l[r]=i*.5,l[r+1]=o,l[r+2]=Math.tan(n),l[r+3]=Math.tan(a)}const W1=`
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
}`,df=`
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
`,Ht=192,ao=2,Et=18,yo=new Uint8Array(Ht*Ht*4),vo=new Float32Array(yo.length),bi=new eo(yo,Ht,Ht,T2);bi.minFilter=bi.magFilter=At;bi.needsUpdate=!0;const qi={lampField:{value:bi},lampCorner:{value:new lo(1e6,1e6)}};function b5(e,t,o,n){const a=Math.floor(e/ao)*ao-Ht,i=Math.floor(t/ao)*ao-Ht;qi.lampCorner.value.set(a,i),vo.fill(0);for(let r=0;r<n*3;r+=3){const s=o[r]-a,l=o[r+2]-i,f=o[r+1];if(s<-Et||l<-Et||s>2*Ht+Et||l>2*Ht+Et)continue;const c=Math.min(Ht-1,Math.floor((s+Et)/ao)),u=Math.min(Ht-1,Math.floor((l+Et)/ao));for(let d=Math.max(0,Math.floor((l-Et)/ao));d<=u;d++)for(let h=Math.max(0,Math.floor((s-Et)/ao));h<=c;h++){const p=s-(h+.5)*ao,m=l-(d+.5)*ao,v=p*p+m*m;if(v>=Et*Et)continue;const y=1-v/(Et*Et),g=y*y/(1+v/55),x=4*(d*Ht+h);vo[x]+=p*g,vo[x+1]+=m*g,vo[x+2]+=f*g,vo[x+3]+=g}}yo.fill(0);for(let r=0;r<yo.length;r+=4){const s=vo[r+3];if(s<=0)continue;const l=Math.min(255,Math.round(128*s));yo[r]=Math.round(l*(.5+vo[r]/(36*s))),yo[r+1]=Math.round(l*(.5+vo[r+1]/(36*s))),yo[r+2]=Math.round(l*Math.max(0,Math.min(1,(vo[r+2]/s+10)/128))),yo[r+3]=l}return bi.needsUpdate=!0,yo}const q0=`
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
`,M5=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function z5(e,t){return(e+48-t)%48}function k5(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,n,a,i]of M5){const r=o-e.x,s=n-e.z;if(Math.abs(r)>36||Math.abs(s)>36||z5(t,i)<26)continue;const f=Math.cos(a),c=Math.sin(a);if(f*e.dx+c*e.dz<.86||Math.abs(c*r-f*s)>4.4)continue;const u=r*f+s*c-e.half-.95;if(u<-.45||u>31||u<e.speed*e.speed/10-.45)continue;const d=Math.max(0,u);return e.desired=Math.min(e.desired,Math.sqrt(6*d),1.85*d),!0}return!1}const S5=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],A5=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function P5(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const n=o>0?A5:S5;for(let a=1;a<n.length;a++){const[i,r]=n[a-1],[s,l]=n[a];if(e<i||e>s)continue;const f=r+(l-r)*(e-i)/(s-i);if(Math.abs(f-t)<2.12)return f}return t}function C5(e,t=!0){let o=38127;const n=()=>(o=o*16807%2147483647)/2147483647,a=[];for(const[i,r]of e){let c=function(y){y=Math.max(0,Math.min(f,y));let g=0,x=s-1;for(;x-g>1;){const k=g+x>>1;l[k]>y?x=k:g=k}const w=(y-l[g])/(l[x]-l[g]||1),b=(r[g*2]*(1-w)+r[x*2]*w)*.1,M=(r[g*2+1]*(1-w)+r[x*2+1]*w)*.1;return[b,P5(b,M,r[x*2]-r[g*2])]};const s=r.length/2,l=new Float32Array(s);for(let y=1;y<s;y++)l[y]=l[y-1]+Math.hypot(r[y*2]-r[y*2-2],r[y*2+1]-r[y*2-1])*.1;const f=l[s-1],u=[];for(let y=0;y<=f+2;y+=2){const[g,x]=c(y-2.2),[w,b]=c(y+2.2),M=Math.hypot(w-g,b-x),[k,P]=c(y);u.push({x:(2*k+g+w)/4,z:(2*P+x+b)/4,dx:(w-g)/M,dz:(b-x)/M})}const d=5.7+i*1.04+n()*.45;for(let y=0;y<u.length;y++){const g=u[Math.max(0,y-2)],x=u[Math.min(u.length-1,y+5)];u[y].speed=d*Math.max(.47,1-1.6*(1-g.dx*x.dx-g.dz*x.dz))}const h=new Float64Array(u.length*5);for(let y=0;y<u.length;y++){const g=u[y];h[y*5]=g.x,h[y*5+1]=g.z,h[y*5+2]=g.speed,h[y*5+3]=g.dx,h[y*5+4]=g.dz}const p=Math.max(1,Math.floor(f/(i>=3?128:172))),m=f/p,v=n();for(let y=0;y<p;y++)a.push({path:t?u:null,samples:h,grade:i,length:f,t:m*(y+v+n()*.35)%f,speed:d,paint:n(),shape:n(),alpha:0,waiting:0,half:2.45})}return a}function T5(e,t,o,n){const a=e.t*.5|0,i=a*5,r=e.t*.5-a,s=e.samples;if(e.x=s[i]+(s[i+5]-s[i])*r,e.z=s[i+1]+(s[i+6]-s[i+1])*r,e.desired=s[i+2]+(s[i+7]-s[i+2])*r,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=s[i+3]+(s[i+8]-s[i+3])*r,f=s[i+4]+(s[i+9]-s[i+4])*r,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function I5(e,t,o,n){if(e.samples)return T5(e,t,o,n);const a=Math.floor(e.t/2),i=e.path[a],r=e.path[a+1],s=e.t/2-a;if(e.x=i.x+(r.x-i.x)*s,e.z=i.z+(r.z-i.z)*s,e.desired=i.speed+(r.speed-i.speed)*s,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=i.dx+(r.dx-i.dx)*s,f=i.dz+(r.dz-i.dz)*s,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function Or(e,t,o,n){const a=Math.abs(e.dx*t.dx+e.dz*t.dz),i=Math.abs(e.dx*t.dz-e.dz*t.dx),r=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+n*e.dz)-e.half-a*t.half-i*r,Math.abs(o*e.dz-n*e.dx)-1.04-i*t.half-a*r,Math.abs(o*t.dx+n*t.dz)-t.half-a*e.half-i*1.04,Math.abs(o*t.dz-n*t.dx)-r-i*e.half-a*1.04)}function _5(e,t){const o=t.x-e.x,n=t.z-e.z;if(Math.abs(o)>46||Math.abs(n)>46)return;const a=o*e.dx+n*e.dz;if(a<0||a>24+t.half)return;const i=t.dx*t.speed-e.dx*Math.max(3,e.speed),r=t.dz*t.speed-e.dz*Math.max(3,e.speed),s=Math.max(0,Math.min(1.95,-(o*i+n*r)/(i*i+r*r+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const f=Or(e,t,o,n);if(f<1.6||Or(e,t,o+s*i,n+s*r)<.85){const c=l>.85?Math.max(0,(f-2)*.75+.6*t.speed):Math.max(0,(f-2)*.41);e.desired=Math.min(e.desired,c)}}const cn=new Array(4096),hf=new Uint16Array(cn.length),lr=[],L5=[];let Xr=0;const V0=(e,t)=>e&63|(t&63)<<6;function rc(e){const t=V0(Math.floor(e.x/48),Math.floor(e.z/48));cn[t]||(hf[Xr++]=t),e.next=cn[t],cn[t]=e}function lc(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=20;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=cn[V0(r,i)];s;s=s.next)if(t){if(!s.hsl&&!s.shown)continue;const l=s.x-e.x,f=s.z-e.z;Math.abs(l)<24&&Math.abs(f)<24&&(a=Math.min(a,Or(e,s,l,f)))}else e!==s&&(s.hsl||s.alpha>.25)&&_5(e,s);return a}const Rs=new Int32Array(4096);let Es=new Int32Array(512);function F5(e){Rs.fill(-1),Es.length<e.length&&(Es=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const n=V0(Math.floor(o.px/48),Math.floor(o.pz/48));Es[t]=Rs[n],Rs[n]=t}}function D5(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=1/0;for(let i=n-1;i<=n+1;i++)for(let r=o-1;r<=o+1;r++)for(let s=Rs[V0(r,i)];s>=0;s=Es[s]){const l=t[s],f=l.px-e.x,c=l.pz-e.z,u=f*e.dx+c*e.dz;if(u<-e.half-1||u>32)continue;const d=c*e.dx-f*e.dz;if(Math.abs(d)>7||(a=Math.min(a,Math.max(Math.abs(u)-e.half-.32,Math.abs(d)-1.29)),u<0))continue;const h=l.vx||0,p=l.vz||0,m=p*e.dx-h*e.dz,v=Math.max(2,e.speed-h*e.dx-p*e.dz),y=Math.min(2.5,(u+e.half)/v);if(Math.abs(d)>1.48&&Math.sign(d)*(d+y*m)>1.48)continue;const g=Math.max(0,u-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*g),g*1.8)}return a}function R5(e,t,o,n,a,i,r,s){var d;const l=Math.max(0,Math.min(.1,a)),f=L5;f.length=0;let c=0;for(;Xr;)cn[hf[--Xr]]=null;s!=null&&s.length&&F5(s);for(const h of i){if(h.mode!=="bus"&&h.mode!=="tram"||(t-h.x)**2+(o-h.z)**2>(n+55)**2)continue;const p=h.angle*Math.PI/180,m=lr[d=c++]??(lr[d]={hsl:!0});m.x=h.x,m.z=h.z,m.dx=Math.sin(p),m.dz=-Math.cos(p),m.speed=h.speed||0,m.half=h.mode==="bus"?6.9:14.5,rc(m)}for(const h of e){if(h.t+=h.speed*l,h.t>=h.length&&(h.t%=h.length),!I5(h,t,o,(n+30)**2)){h.alpha=0,h.speed=h.desired,h.waiting=0;continue}h.shown=!1,rc(h),f.push(h)}for(const h of f)lc(h,!1);const u=[];for(const h of f){const p=s!=null&&s.length?D5(h,s):1/0,m=k5(h,r)||h.desired<1.1&&(s==null?void 0:s.length)&&p<3,v=h.speed-h.desired>1;h.speed+=Math.max(-5*l,Math.min(2.1*l,h.desired-h.speed)),h.waiting=!m&&h.speed<1.1?h.waiting+l:0,h.waiting>5&&(h.speed=5),h.braking=v||h.speed<1.2;const y=Math.min(lc(h,!0),p*3),g=Math.min(1,h.t/15,(h.length-h.t)/15,(n-Math.hypot(t-h.x,o-h.z))/64,y/1.35,h.waiting>4?0:1);h.alpha=Math.max(0,Math.min(h.alpha+l*2,g)),h.alpha>.01&&(h.shown=!0,u.push(h))}for(const h of f)h.next=null;return u}const ss=180,cc=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]];function E5(e=!0){const t=[];function o(i,r,s=0,l=0,f=0){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv"),i.translate(s,l,f),i.setAttribute("finish",new ze(new Float32Array(i.attributes.position.count).fill(r),1)),t.push(i)}function n(i,r,s,l,f,c,u){o(new fe(f,c,u),i,r,s,l)}function a(i,r){const s=[],l=[],f=e?3:1,c=4*(f+1);e||(r=r.length>5?[r[0],r[2],r[4],r.at(-1)]:[r[0],r.at(-1)]);for(const[v,[y,g,x,w,b]]of r.entries()){for(let M=0;M<4;M++){const k=M<2?1:-1,P=M===0||M===3?-1:1;for(let A=0;A<=f;A++){const z=(M-1+A/f)*Math.PI/2;s.push(k*(g-b)+b*Math.cos(z),y,(P<0?x:w)-P*b+b*Math.sin(z))}}if(v)for(let M=0;M<c;M++){const k=(v-1)*c+M,P=(v-1)*c+(M+1)%c;l.push(k,k+c,P+c,k,P+c,P)}}const u=s.length/3-c,[,,d,h]=r.at(-1),p=s.length/3;s.push(0,r.at(-1)[0]+.021,(h+d)*.5);for(let v=0;v<c;v++)l.push(p,u+(v+1)%c,u+v);const m=new se;m.setAttribute("position",new Z(s,3)),m.setIndex(l),m.computeVertexNormals(),o(m,i)}a(0,[[.159,.787,-2.049,2.067,.207],[.237,.856,-2.137,2.173,.235],[.358,.878,-2.16,2.207,.224],[.527,.887,-2.167,2.194,.197],[.715,.904,-2.151,2.164,.181],[.78,.899,-2.141,2.13,.189],[.817,.887,-2.115,2.066,.197],[.875,.855,-2.053,1.82,.156],[.928,.832,-1.979,1.24,.148]]),a(1,[[.898,.857,-1.989,1.312,.157],[1.01,.827,-1.863,1.16,.155],[1.304,.733,-1.471,.707,.16],[1.385,.704,-1.323,.557,.163]]),a(0,[[1.362,.719,-1.404,.602,.175],[1.414,.687,-1.335,.51,.202],[1.454,.62,-1.22,.373,.232],[1.469,.532,-1.031,.22,.25]]),e&&(n(2,0,.698,-2.16,1.281,.083,.029),n(4,0,1.358,-1.425,.506,.023,.052),n(5,0,.703,-2.185,.08,.063,.017),n(2,0,.501,-2.173,.555,.166,.019),n(2,0,.375,2.19,1.507,.128,.05),n(2,0,.445,2.207,1.21,.19,.04),n(5,0,.54,2.235,.47,.108,.019),n(2,0,.252,-2.14,1.467,.121,.046),n(2,0,1.375,-1.426,1.245,.025,.1),n(2,0,1.013,-1.869,.462,.02,.025),n(5,0,.297,-2.167,1.423,.014,.014),n(5,0,.514,-2.187,.48,.115,.029));for(const i of[-1,1]){if(!e){n(3,i*.61,.677,2.179,.31,.099,.063),n(4,i*.602,.741,-2.16,.403,.094,.052),n(2,i*.788,1.16,-.28,.074,.53,.085);for(const s of[-1.4,1.39])o(new ne(.337,.337,.203,9).rotateZ(Math.PI/2),2,.835*i,.338,s),o(new pi(.21,9).rotateY(i*Math.PI/2),5,.948*i,.338,s);continue}const r=new fe(.061,.55,.085).rotateZ(i*.289);o(r,2,i*.788,1.16,-.28),o(new fe(.055,.54,.097).rotateZ(i*.29),0,i*.788,1.16,-1.11),n(2,i*.857,.986,.836,.126,.069,.074),n(0,i*.936,.994,.83,.176,.111,.142),n(3,i*.61,.677,2.179,.31,.099,.063),n(2,i*.602,.728,-2.15,.42,.154,.064),n(4,i*.602,.766,-2.171,.408,.048,.045),n(4,i*.693,.698,-2.171,.202,.036,.042),n(4,i*.78,.732,-2.17,.039,.096,.049),n(2,i*.833,.748,-1.99,.107,.144,.23),n(4,i*.85,.762,-2.004,.095,.044,.207),n(5,i*.915,1.014,.747,.119,.074,.028),n(2,i*.562,1.425,-.405,.033,.051,1.605),n(2,i*.87,.249,0,.065,.114,2.34);for(const s of[-1.4,1.39])o(new ne(.337,.337,.203,22).rotateZ(Math.PI/2),2,.835*i,.338,s),o(new ne(.225,.225,.024,20).rotateZ(Math.PI/2),5,.949*i,.338,s),n(5,i*.9,.77,s*.55,.014,.032,.17)}return Wt(t)}const uf={daylight:W,...qi,...Ko,...ve,...N1},cr=new Q({uniforms:uf,vertexShader:`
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
${be}
${q0}
${df}
${Me}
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
}`}),j5=new Q({uniforms:uf,transparent:!0,depthWrite:!1,vertexShader:`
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
 ${be}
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
 }`});function U5(e,t){cr.uniforms.skyline=t;const o=document.createElement("canvas");o.width=224,o.height=1792;const n=o.getContext("2d");n.textAlign="center";for(let m=0;m<32;m++){const v=m*56;n.fillStyle="#101416",n.fillRect(0,v,224,56),n.fillStyle="#f2f4f3",n.fillRect(2,v+2,220,52),n.fillStyle="#214c99",n.fillRect(2,v+2,23,52),n.fillStyle="white",n.font="bold 11px Arial",n.fillText("FIN",13,v+45),n.fillStyle="#101416",n.font="bold 41px Arial",n.fillText(["SIM","VIS","HSL","MAP"][m%4]+"-"+(101+347*m%893),122,v+43,185)}const a=new Gt(o);a.anisotropy=4,cr.uniforms.registration={value:a};let i=[],r=0;Te("/traffic.json").then(m=>m.json()).then(m=>{i=C5(m,!1)}).catch(m=>console.warn("Simulated traffic unavailable",m));function s(m){const v=new Ae(E5(m),cr,ss),y=new Ae(new xe(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),j5,ss),g=new ot(new Float32Array(ss*4),4).setUsage(at);for(const x of[v,y])x.count=0,x.frustumCulled=!1,x.geometry.setAttribute("style",g),e.add(x);return v.setColorAt(0,new Ce),v.instanceMatrix.setUsage(at),y.instanceMatrix=v.instanceMatrix,{bodies:v,shadows:y,style:g}}const l=s(!0),f=s(!1),c=[l,f],u=Ke()?47:76,d=new U,h=new Ce,p=new nt(d,6);return(m,v,y,g,x,w,b,M)=>{const k=g-r;r=g;for(const{bodies:S,shadows:_}of c)S.count=_.count=0;if(y>=1550||!i.length)return;const P=Math.min(930,Math.max(600,350+y*.73));let A=0;const z=R5(i,m,v,P,k,x,g,b);for(const S of z){if(A>=ss)break;const _=S.x,L=S.z,C=J(_+1.4*S.dx,L+1.4*S.dz),T=J(_-1.4*S.dx,L-1.4*S.dz);if(d.set(_,(C+T)/2+.035,L),M&&!M.intersectsSphere(p))continue;A++;const F=J(_-.88*S.dz,L+.88*S.dx),I=J(_+.88*S.dz,L-.88*S.dx);S.detailed=Bt(d.distanceTo(w),u,S.detailed,14);const{bodies:D,style:R}=S.detailed?l:f,N=D.count++;g5(D.instanceMatrix.array,N*16,d,S,T-C,I-F),D.setColorAt(N,h.setRGB(...cc[Math.floor(S.paint*cc.length)])),R.setXYZW(N,S.shape,S.alpha*Math.min(1,(1550-y)/350),+S.braking,S.t/.337%(Math.PI*2))}for(const{bodies:S,shadows:_,style:L}of c)_.count=S.count,S.count&&(_t(L,S.count),_t(S.instanceMatrix,S.count),_t(S.instanceColor,S.count));return z}}const js={shoreImage:{value:null},shoreProject:{value:new De},shoreStrength:{value:0}},et=new _1;et.layers.set(1);et.layers.enable(2);const Us=new U,q5=new U,fc=new U,dc=new Ce,hc=new _a,uc=new _a,pc=new U;let mc,vc,fr,rs=-1/0,gc=-1/0,xc,yc=!1,oi=0;function V5(){oi=3}function N5(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let n=0;n<5;n++){const a=Us.set((o-2)*.44,(n-2)*.44,0).unproject(e).sub(e.position).normalize();if(a.y>=-.01)continue;const i=-e.position.y/a.y;if(!(i>t*2.7+60)&&(a.multiplyScalar(i).add(e.position),J(a.x,a.z)<.22))return!0}return!1}function B5(e,t,o,n,a,i,r=!1){const s=js.shoreStrength,l=Ke();if(n>1e3||(l?!r||a<.75:a<.8)){s.value=0;return}const f=o.projectionMatrix.elements,c=mc!==f[0]||vc!==f[5];if((i-gc>160||pc.distanceToSquared(o.position)>2600||Math.abs(uc.dot(o.quaternion))<.998||c)&&(pc.copy(o.position),uc.copy(o.quaternion),mc=f[0],vc=f[5],yc=N5(o,n),gc=i),!yc){s.value=0;return}const u=Math.abs(hc.dot(o.quaternion)),d=!s.value||xc!==W.value||c||u<.996;if(s.value=1-Fe.smoothstep(n,640,1e3),l&&!d&&i-rs<180||!d&&!oi&&i-rs<550&&(i-rs<50||u>.99996&&fc.distanceToSquared(o.position)<.02))return;oi&&(oi=l?0:oi-1),rs=i,xc=W.value,fc.copy(o.position),hc.copy(o.quaternion),fr??(fr=new Kt(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:Mn})),et.position.copy(o.position),et.position.y*=-1,et.up.copy(q5.set(0,1,0).applyQuaternion(o.quaternion)),et.up.y*=-1,Us.set(0,0,-1).applyQuaternion(o.quaternion),Us.y*=-1,et.lookAt(Us.add(et.position)),et.projectionMatrix.copy(o.projectionMatrix),et.projectionMatrix.elements[0]*=.9,et.projectionMatrix.elements[5]*=.9,et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.updateMatrixWorld(),js.shoreProject.value.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse);const h=t.background,p=e.getRenderTarget(),m=e.getClearAlpha();e.getClearColor(dc);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(fr),e.render(t,et)}finally{e.setRenderTarget(p),e.setClearColor(dc,m),t.background=h}js.shoreImage.value=fr.texture}const t0=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function W5(){const e=[],t=[],o=[],n=[.98,.985,.99],a=[.7,.76,.81],i=[.11,.13,.15],r=[1,.72,.17];let s=0;for(const[f,c,u,d]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let h=0;h<10;h++){const p=h*Math.PI/5,m=Math.cos(p);if(e.push(u*Math.sin(p),c+d*m,f),t.push(...s<3?r:s>=6&&s<=8&&m>.3?a:n,0),s){const v=s*10+h,y=s*10+(h+1)%10;o.push(v-10,v,y,v-10,y,y-10)}}s++}for(const f of[-1,1])for(const[c,u,d,h]of[[.035,-.084,.105,a],[.2,-.068,.129,a],[.34,-.109,.096,a],[.51,-.053,.099,a],[.579,-.01,.114,i],[.673,.082,.146,i],[.691,.104,.151,n],[.71,.151,.154,i]]){const p=e.length/3;for(let m=0;m<3;m++)if(e.push(f*c,[.019,.032,.009][m],[u,u*.64+d*.36,d][m]),t.push(...m===2&&h===a?n:h,1),c>.035&&m){const v=p+m;o.push(v-4,v-3,v,v-4,v,v-1)}}const l=new se;return l.setAttribute("position",new Z(e,3)),l.setAttribute("feather",new Z(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function $5(){const e=W5();e.setAttribute("bend",new ot(new Float32Array(t0.length*4),4).setUsage(at));const t=new Q({side:$e,transparent:!0,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Ae(e,t,t0.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(at),o.frustumCulled=!1,o}function G5(e){const t=new ko,o=new nt(t.position,.8),n=new De,a=new wn;let i;return(r,s)=>{const l=r.position;if(i&&(i.visible=!1),!W.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let f=0,c=!1;for(let u=0;u<t0.length;u++){const d=t0[u];if((l.x-d[0])**2+(l.z-d[1])**2>390**2)continue;const[h,p,m,v,y,g,x]=d,w=2*g/(v+y),b=w*s+x,M=.53*s+u*1.4,k=Math.cos(b),P=Math.sin(b);if(t.position.set(h+v*k,m+1.25*Math.sin(M),p+y*P),t.position.distanceToSquared(l)>286**2||(c||(a.setFromProjectionMatrix(n.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),c=!0),!a.intersectsSphere(o)))continue;i||(i=$5(),e.add(i));const A=-v*w*P,z=y*w*k,S=Math.sqrt(A*A+z*z);t.rotation.set(Math.atan2(.6625*Math.cos(M),S),Math.atan2(-A,-z),-Math.atan(v*y*w**3/(9.81*S)),"YXZ"),t.updateMatrix(),i.setMatrixAt(f,t.matrix);const _=s*(21+u*.31)+x,L=Fe.smoothstep(Math.sin(M*1.6),.48,.95),C=.19+L*.59*Math.sin(_),T=-.16+L*.85*Math.sin(_-.65);i.geometry.attributes.bend.setXYZW(f++,Math.cos(C),Math.sin(C),Math.cos(T),Math.sin(T))}f&&(i.visible=!0,i.count=f,i.instanceMatrix.needsUpdate=!0,i.geometry.attributes.bend.needsUpdate=!0)}}const $1=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,n,a,i,r,s])=>{const l=Math.hypot(n-t,a-o);return{id:e,x:t,z:o,d:l,u:(n-t)/l,v:(a-o)/l,r:i/2,h:r,lit:s}});function pf(e,t=!1){return $1.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
 vec2 axis=vec2(${o.u},${o.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
 }`).join(`
`)}function qs(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function Vs(e,t){if(t<0||t>e.d){const o=t<0?-10:e.d+10,n=J(...qs(e,o))+.04;return e.h-.42+(n-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function In(e,t){const o=J(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const n of $1){const a=(e-n.x)*n.u+(t-n.z)*n.v;if(a>=-10&&a<=n.d+10&&Math.abs((t-n.z)*n.u-(e-n.x)*n.v)<=n.r)return Math.max(o,Vs(n,a))}return o}function O5(e,t,o){const{d:n,r:a,lit:i}=o,r=(f,c,u)=>{const[d,h]=qs(o,f,c);return[d,Vs(o,f)+u,h]};function s(f,c,u,d,h,p,m,v){const y=r(c,d,m),g=r(u,d,m),x=r(u,h,m),w=r(c,h,m),b=r(c,d,p),M=r(u,d,p),k=r(u,h,p),P=r(c,h,p),A=i&&v===2&&c>=0&&u<=n?10+Math.round(100*n/l):v;f.quad(y,g,x,w,A,c,u,h-d),f.quad(b,P,k,M,3),f.quad(y,b,M,g,v===2?3:v),f.quad(x,k,P,w,v===2?3:v),f.quad(y,w,P,b,v),f.quad(g,M,k,x,v)}const l=Math.ceil(n/4)*2;for(const[f,c]of[[-10,0],[0,n/2],[n/2,n],[n,n+10]]){s(e,f,c,-a,a,-.23,0,2);for(const u of[-1,1]){const d=u*(a-.14);s(e,f,c,d-.12,d+.12,-.56,-.21,3),s(e,f,c,d-.11,d+.11,0,.135,3),s(e,f,c,d-.068,d+.068,1.08,1.18,3);for(const h of[.4,.64,.88])s(t,f,c,d-.024,d+.024,h,h+.04,4);if(f<0||c>n)for(let h=1;h<=5;h++){const p=f<0?-h*2:n+h*2;s(t,p-.045,p+.045,d-.045,d+.045,.13,1.08,4)}}}for(let f=0;f<=l;f++){const c=f*n/l;for(const u of[-1,1]){const d=u*(a-.14);s(t,c-.052,c+.052,d-.052,d+.052,.125,1.08,4),(f===0||f===l||f%5===0)&&e.post(qs(o,c,d*.87),0,[[.23,-.5],[.23,Vs(o,c)-.47,3]])}if((f===0||f===l||f%5===0)&&s(e,c-.22,c+.22,-a,a,-.8,-.52,3),i&&f%10===5){const u=a-.14;t.post(qs(o,c,u),Vs(o,c),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}const Mi=new Set;let Hr=!1;function mf(e,t,o=2){const n=t&&t.length,a=n?t[0]*o:e.length;Mi.size&&Mi.clear();let i=vf(e,0,a,o,!0);const r=[];if(!i||i.next===i.prev)return r;let s=0,l=0,f=0;if(n&&(i=K5(e,t,i,o)),e.length>80*o){s=e[0],l=e[1];let c=s,u=l;for(let d=o;d<a;d+=o){const h=e[d],p=e[d+1];h<s&&(s=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p)}f=Math.max(c-s,u-l),f=f!==0?32767/f:0}return Yr(i,r,s,l,f),r}function vf(e,t,o,n,a){let i=null;if(a===fh(e,t,o,n)>0)for(let r=t;r<o;r+=n)i=Mc(r/n|0,e[r],e[r+1],i);else for(let r=o-n;r>=t;r-=n)i=Mc(r/n|0,e[r],e[r+1],i);return i&&zi(i,i.next)&&(Si(i),i=i.next),i}function Ca(e,t=e){const o=t===e;let n=e,a;do a=!1,n!==n.next&&(Mi.size===0||!Mi.has(n))&&(zi(n,n.next)||Ne(n.prev,n,n.next)===0)?((o||n===t)&&(t=n.prev),Hr=!0,Si(n),n=n.prev,a=!0):(o||n!==t)&&(n=n.next,a=!o);while(a||n!==t);return t}function Yr(e,t,o,n,a){a&&nh(e,o,n,a);let i=e,r=!1;for(;e.prev!==e.next;){const s=e.prev,l=e.next;if(Ne(s,e,l)<0&&(a?H5(e,o,n,a):X5(e))){t.push(s.i,e.i,l.i),Si(e),e=l,i=l;continue}if(e=l,e===i){if(Hr=!1,e=Ca(e),Hr){i=e;continue}if(!r){e=Y5(e,t),i=e,r=!0;continue}Z5(e,t,o,n,a);break}}}function X5(e){const t=e.prev,o=e,n=e.next,a=t.x,i=o.x,r=n.x,s=t.y,l=o.y,f=n.y,c=Math.min(a,i,r),u=Math.min(s,l,f),d=Math.max(a,i,r),h=Math.max(s,l,f);let p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=h&&!(a===p.x&&s===p.y)&&a0(a,s,i,l,r,f,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function H5(e,t,o,n){const a=e.prev,i=e,r=e.next,s=a.x,l=i.x,f=r.x,c=a.y,u=i.y,d=r.y,h=Math.min(s,l,f),p=Math.min(c,u,d),m=Math.max(s,l,f),v=Math.max(c,u,d),y=Jr(h,p,t,o,n),g=Jr(m,v,t,o,n);let x=e.prevZ;for(;x&&x.z>=y;){if(x.x>=h&&x.x<=m&&x.y>=p&&x.y<=v&&x!==r&&!(s===x.x&&c===x.y)&&a0(s,c,l,u,f,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let w=e.nextZ;for(;w&&w.z<=g;){if(w.x>=h&&w.x<=m&&w.y>=p&&w.y<=v&&w!==r&&!(s===w.x&&c===w.y)&&a0(s,c,l,u,f,d,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Y5(e,t){let o=e,n=!1;do{const a=o.prev,i=o.next.next;yf(a,o,o.next,i,!1)&&ki(a,i)&&ki(i,a)&&(t.push(a.i,o.i,i.i),Si(o),Si(o.next),o=e=i,n=!0),o=o.next}while(o!==e);return n?Ca(o):o}function Z5(e,t,o,n,a){let i=e;do{let r=i.next.next;for(;r!==i.prev;){if(i.i!==r.i&&rh(i,r)){let s=wf(i,r);i=Ca(i,i.next),s=Ca(s,s.next),Yr(i,t,o,n,a),Yr(s,t,o,n,a);return}r=r.next}i=i.next}while(i!==e)}let Zr=!1;function K5(e,t,o,n){const a=[];for(let i=0,r=t.length;i<r;i++){const s=t[i]*n,l=i<r-1?t[i+1]*n:e.length,f=vf(e,s,l,n,!1);f===f.next&&Mi.add(f),a.push(sh(f))}a.sort(Q5),eh(e.length/n,t.length),xf(o,o),Zr=!0;for(let i=0;i<a.length;i++)o=J5(a[i],o);return Zr=!1,Ca(o)}function Q5(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function J5(e,t){const o=oh(e,t);if(!o)return t;const n=wf(o,e),a=n.next;return xf(o,a.next),Ca(n,n.next),Ca(o,o.next)}const gf=16;let Ue=new Float64Array(0),o0=0;const Kr=[],Qr=[];function eh(e,t){const o=Math.ceil((e+2*t)/gf)+t+2;Ue.length<o*4&&(Ue=new Float64Array(o*4)),o0=0}function xf(e,t){let o=e;do{const n=o0++;Kr[n]=o;let a=o.x,i=o.y,r=o.x,s=o.y,l=0;do{const c=o.next;o.z=n,c.x<a&&(a=c.x),c.x>r&&(r=c.x),c.y<i&&(i=c.y),c.y>s&&(s=c.y),o=c}while(++l<gf&&o!==t);Qr[n]=o;const f=n*4;Ue[f]=a,Ue[f+1]=i,Ue[f+2]=r,Ue[f+3]=s}while(o!==t)}function th(e,t){const o=e.z*4;t.x<Ue[o]&&(Ue[o]=t.x),t.y<Ue[o+1]&&(Ue[o+1]=t.y),t.x>Ue[o+2]&&(Ue[o+2]=t.x),t.y>Ue[o+3]&&(Ue[o+3]=t.y)}function wc(e){let t=Qr[e];for(;t.prev.next!==t;)t=t.next;return Qr[e]=t,t}function bc(e){let t=Kr[e];for(;t.prev.next!==t;)t=t.next;return Kr[e]=t,t}function oh(e,t){let o=t;const n=e.x,a=e.y;let i=-1/0,r;if(zi(e,o))return o;for(let d=0,h=0;d<o0;d++,h+=4){if(a<Ue[h+1]||a>Ue[h+3]||Ue[h]>n||Ue[h+2]<=i)continue;const p=wc(d);o=bc(d);do{if(o.prev.next===o){if(zi(e,o.next))return o.next;if(a<=o.y&&a>=o.next.y&&o.next.y!==o.y){const m=o.x+(a-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=n&&m>i&&(i=m,r=o.x<o.next.x?o:o.next,m===n))return r}}o=o.next}while(o!==p)}if(!r)return null;const s=r.x,l=r.y,f=Math.min(a,l),c=Math.max(a,l);let u=1/0;for(let d=0,h=0;d<o0;d++,h+=4){if(Ue[h+2]<s||Ue[h]>n||Ue[h+3]<f||Ue[h+1]>c)continue;const p=wc(d);o=bc(d);do{if(o.prev.next===o&&n>=o.x&&o.x>=s&&n!==o.x&&a0(a<l?n:i,a,s,l,a<l?i:n,a,o.x,o.y)){const m=Math.abs(a-o.y)/(n-o.x);(ki(o,e)||o.y===a&&o.next.y===a&&o.next.x>n)&&(m<u||m===u&&(o.x>r.x||o.x===r.x&&ah(r,o)))&&(r=o,u=m)}o=o.next}while(o!==p)}return r}function ah(e,t){return Ne(e.prev,e,t.prev)<0&&Ne(t.next,e,e.next)<0}const Lt=[];let Xa=[],ia=new Uint32Array(0),_n=new Uint32Array(0);const Ln=new Uint32Array(256);function nh(e,t,o,n){let a=e,i=0;do a.z=Jr(a.x,a.y,t,o,n),Lt[i++]=a,a=a.next;while(a!==e);ih(i);let r=null;for(let s=0;s<i;s++){const l=Lt[s];l.prevZ=r,r&&(r.nextZ=l),r=l}r.nextZ=null,Lt.fill(null,0,i),Xa.fill(null,0,i)}function ih(e){if(e<=32){for(let t=1;t<e;t++){const o=Lt[t],n=o.z;let a=t-1;for(;a>=0&&Lt[a].z>n;)Lt[a+1]=Lt[a],a--;Lt[a+1]=o}return}ia.length<e&&(ia=new Uint32Array(e),_n=new Uint32Array(e),Xa=new Array(e));for(let t=0;t<e;t++)ia[t]=Lt[t].z;ls(e,Lt,ia,Xa,_n,0),ls(e,Xa,_n,Lt,ia,8),ls(e,Lt,ia,Xa,_n,16),ls(e,Xa,_n,Lt,ia,24)}function ls(e,t,o,n,a,i){Ln.fill(0);for(let s=0;s<e;s++)Ln[o[s]>>>i&255]++;let r=0;for(let s=0;s<256;s++){const l=Ln[s];Ln[s]=r,r+=l}for(let s=0;s<e;s++){const l=o[s],f=Ln[l>>>i&255]++;n[f]=t[s],a[f]=l}}function Jr(e,t,o,n,a){return e=(e-o)*a|0,t=(t-n)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function sh(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function a0(e,t,o,n,a,i,r,s){return(a-r)*(t-s)>=(e-r)*(i-s)&&(e-r)*(n-s)>=(o-r)*(t-s)&&(o-r)*(i-s)>=(a-r)*(n-s)}function rh(e,t){const o=zi(e,t)&&Ne(e.prev,e,e.next)>0&&Ne(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||ki(e,t)&&ki(t,e)&&(Ne(e.prev,e,t.prev)!==0||Ne(e,t.prev,t)!==0))&&!lh(e,t)&&(o||ch(e,t))}function Ne(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function zi(e,t){return e.x===t.x&&e.y===t.y}function yf(e,t,o,n,a=!0){const i=Ne(e,t,o),r=Ne(e,t,n),s=Ne(o,n,e),l=Ne(o,n,t);return(i>0&&r<0||i<0&&r>0)&&(s>0&&l<0||s<0&&l>0)?!0:a?!!(i===0&&cs(e,o,t)||r===0&&cs(e,n,t)||s===0&&cs(o,e,n)||l===0&&cs(o,t,n)):!1}function cs(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function lh(e,t){const o=Math.min(e.x,t.x),n=Math.max(e.x,t.x),a=Math.min(e.y,t.y),i=Math.max(e.y,t.y);let r=e;do{const s=r.next;if(r.x>n&&s.x>n||r.x<o&&s.x<o||r.y>i&&s.y>i||r.y<a&&s.y<a){r=s;continue}if(r.i!==e.i&&s.i!==e.i&&r.i!==t.i&&s.i!==t.i&&yf(r,s,e,t))return!0;r=s}while(r!==e);return!1}function ki(e,t){return Ne(e.prev,e,e.next)<0?Ne(e,t,e.next)>=0&&Ne(e,e.prev,t)>=0:Ne(e,t,e.prev)<0||Ne(e,e.next,t)<0}function ch(e,t){let o=e,n=!1;const a=(e.x+t.x)/2,i=(e.y+t.y)/2;do{const r=o.next;o.y>i!=r.y>i&&a<(r.x-o.x)*(i-o.y)/(r.y-o.y)+o.x&&(n=!n),o=r}while(o!==e);return n}function wf(e,t){const o=e1(e.i,e.x,e.y),n=e1(t.i,t.x,t.y),a=e.next,i=t.prev;return e.next=t,t.prev=e,o.next=a,a.prev=o,n.next=o,o.prev=n,i.next=n,n.prev=i,n}function Mc(e,t,o,n){const a=e1(e,t,o);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Si(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Zr&&th(e.prev,e.next)}function e1(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function fh(e,t,o,n){let a=0;for(let i=t,r=o-n;i<o;i+=n)a+=(e[r]-e[i])*(e[i+1]+e[r+1]),r=i;return a}const dh=new Q({uniforms:{daylight:W,...ve},side:$e,vertexShader:`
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
    ${Me}
    ${be}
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
    }`}),Ai=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Ns=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o],gt=(e,t)=>[e[0],t,e[1]],tn=e=>J(e[0],e[1]);class zc{constructor(){Qi(this,"xyz",[]);Qi(this,"st",[]);Qi(this,"kind",[])}triangle(t,o,n,a,i){this.xyz.push(...t,...o,...n),this.st.push(...i),this.kind.push(a,a,a)}quad(t,o,n,a,i,r=0,s=1,l=1){this.triangle(t,o,n,i,[r,0,s,0,s,l]),this.triangle(n,a,t,i,[s,l,r,l,r,0])}post([t,o],n,a){for(let i=0;i<8;i++){const r=i*Math.PI/4,s=r+Math.PI/4,l=(f,[c,u])=>[t+Math.cos(f)*c,n+u,o+Math.sin(f)*c];for(let f=1;f<a.length;f++){const c=a[f-1],u=a[f];u[0]===0?this.triangle(l(r,c),l(s,c),l(r,u),u[2],[0,0,1,0,0,1]):this.quad(l(r,c),l(s,c),l(s,u),l(r,u),u[2])}}}mesh(){const t=new se;t.setAttribute("position",new Z(this.xyz,3)),t.setAttribute("uv",new Z(this.st,2)),t.setAttribute("finish",new D0(this.kind,1)),t.computeBoundingSphere();const o=new ye(t,dh);return o.layers.enable(1),o}}function hh(e,t,o,n,a){const i=o[n-1],r=o[n],s=Ai(i,r);if(s<.09)return;const l=(d,h)=>d===i?on(o,n-1,h):d===r?on(o,n,h):[d[0]-(r[1]-i[1])*h/s,d[1]+(r[0]-i[0])*h/s],f=Math.ceil(s/4);let c=0;const u=d=>Math.max(a&&d[0]<2582?2.2:.88,tn(d)+.21,tn(l(d,-.95))+.12);for(let d=0;d<f;d++){const h=d===0?i:Ns(i,r,d/f),p=d===f-1?r:Ns(i,r,(d+1)/f),m=u(h),v=u(p),y=gt(l(h,.18),m),g=gt(l(p,.18),v),x=gt(l(h,-.95),m),w=gt(l(p,-.95),v);e.quad(gt(l(h,.18),-.16),gt(l(p,.18),-.16),g,y,0,c,c+s/f,m+.16),e.quad(y,g,w,x,1,c,c+s/f),e.quad(x,w,gt(l(p,-1.68),tn(l(p,-1.68))-.06),gt(l(h,-1.68),tn(l(h,-1.68))-.06),0,c,c+s/f),d===0&&n===1&&e.quad(y,x,gt(l(h,-.95),-.15),gt(l(h,.18),-.15),0),d===f-1&&n===o.length-1&&e.quad(g,w,gt(l(p,-.95),-.15),gt(l(p,.18),-.15),0),c+=s/f}for(let d=7;d<s-3;d+=20){const h=Ns(i,r,d/s),p=u(h);t.post(l(h,-.42),p,[[.25,-.11],[.25,.075,4],[.155,.09,4],[.155,.38,4],[.26,.41,5],[.26,.505,5],[0,.505,5]]),t.post(l(h,.29),p,[[.19,-p-.06],[.19,-.14,4],[0,-.14,4]])}}function Fn(e,t,o,n,a,i=!1){const r=o.flat(),s=mf(r);let l=0,f=0;for(let y=0;y<o.length;y++){const g=Ai(o[y],o[(y+1)%o.length]);g>f&&(l=y,f=g)}if(!f)return;const c=o[l],u=o[(l+1)%o.length],d=(u[0]-c[0])/f,h=(u[1]-c[1])/f,p=([y,g])=>[(y-c[0])*d+(g-c[1])*h,(g-c[1])*d-(y-c[0])*h],m=a??(y=>Math.max(n?1.05:.61,tn(y)+.16)),v=y=>gt(y,m(y));for(let y=0;y<s.length;y+=3){const g=o[s[y]],x=o[s[y+1]],w=o[s[y+2]];e.triangle(v(g),v(x),v(w),n?1:2,[...p(g),...p(x),...p(w)])}for(let y=0;y<o.length;y++){const g=o[y],x=o[(y+1)%o.length],w=Ai(g,x);if(e.quad(v(g),v(x),gt(x,-.1),gt(g,-.1),n?0:3,0,w),!i)for(let b=3;b<w-1;b+=12){const M=Ns(g,x,b/w);t.post(M,0,[[.12,-.1],[.12,m(g)+(m(x)-m(g))*b/w+.24,3],[0,m(g)+(m(x)-m(g))*b/w+.24,7]])}}}function uh(e,t){const o=t[0]>2497&&t[0]<2581&&t[1]>2775&&t[1]<2804?2.13:tn(t);e.post(t,o,[[.047,-.15],[.047,1.63,4],[0,1.63,4]]);const n=(a,i)=>{const r=a*Math.PI/10,s=i*Math.PI/3,l=.31+.061*Math.cos(s);return[t[0]+l*Math.cos(r),o+1.23+l*Math.sin(r),t[1]+.125+.061*Math.sin(s)]};for(let a=0;a<20;a++)for(let i=0;i<6;i++)e.quad(n(a,i),n(a+1,i),n(a+1,i+1),n(a,i+1),a%5===0?7:6)}function on(e,t,o){const n=e[Math.max(0,t-1)],a=e[t],i=e[Math.min(e.length-1,t+1)],r=(c,u)=>{const d=Ai(c,u)||1;return[(c[1]-u[1])/d,(u[0]-c[0])/d]},s=r(n,a),l=r(a,i),f=o/Math.max(.5,1+s[0]*l[0]+s[1]*l[1]);return[a[0]+(s[0]+l[0])*f,a[1]+(s[1]+l[1])*f]}function*ph(e,t){var l;const o=new Map;function n([f,c]){const u=Math.floor(f/960)+":"+Math.floor(c/960);return o.has(u)||o.set(u,[new zc,new zc]),o.get(u)}for(const f of $1)O5(...n([f.x,f.z]),f),yield;const a=new Map(t.walls.map(([,f])=>[f[0].join(),f])),i=new Set(t.walls.map(([,f])=>f.at(-1).join())),r=[];for(const[f,c]of a){if(i.has(f))continue;const u=c.slice(),d=new Set([f]);for(;a.has(u.at(-1).join())&&!d.has(u.at(-1).join());){const h=u.at(-1).join();d.add(h),u.push(...a.get(h).slice(1))}r.push(u)}const s=(l=t.walls.find(([f])=>f===117426265))==null?void 0:l[1][0];for(const f of r){const c=f[0]===s;if(c){const u=()=>2.13;Fn(...n(f[1]),f.slice(1,9),!0,u,!0),Fn(...n(f[9]),[...f.slice(9),[2497,2796]],!0,u,!0)}for(let u=1;u<f.length;u++)hh(...n(f[u]),f,u,c),yield}for(const[f,c,u,d]of t.decks){const h=n(d[0]);if(f===117426287)Fn(...h,d.slice(0,-1),u,([p,m])=>Math.min(2.13,1.16+.081*(p-2484.5)+.054*(m-2790.86)));else if(!c)Fn(...h,d.slice(0,-1),u);else for(let p=1;p<d.length;p++){const m=d[p-1],v=d[p];Ai(m,v)<.1||Fn(...h,[on(d,p-1,c/2),on(d,p,c/2),on(d,p,-c/2),on(d,p-1,-c/2)],u)}yield}for(const f of t.rings)uh(n(f)[1],f),yield;for(const f of o.values())for(const[c,u]of f.entries()){if(!u.xyz.length)continue;const d=u.mesh(),h=new L0,{center:p,radius:m}=d.geometry.boundingSphere;h.position.copy(p),d.position.copy(p).multiplyScalar(-1),h.addLevel(d,0),h.addLevel(new Po,m+(c?320:1700),.08),e.add(h),yield}Jo()}async function mh(e){try{const t=await Te("/harbor.json");if(!t.ok)throw Error(t.status);const o=ph(e,await t.json());let n=performance.now();for(;!o.next().done;)performance.now()-n<3||(await new Promise(requestAnimationFrame),n=performance.now())}catch(t){console.warn("Harbour unavailable",t)}}function G1(e){const t=new F1(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const vh=`
varying vec2 st;
void main(){
 st=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`,gh=`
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
}`,kc=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
 gl_FragColor=sum/9.;
}`,xh=`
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
}`;function yh(){const e=new I0(1,1,_0),t=new Kt(1,1,{depthTexture:e,samples:4}),o=new Kt(1,1,{depthBuffer:!1}),n=new Kt(1,1,{depthBuffer:!1}),a=new Kt(1,1,{depthBuffer:!1}),i=new se;i.setAttribute("position",new Z([-1,-1,0,3,-1,0,-1,3,0],3));const r={daylight:W,frame:{value:t.texture},depths:{value:e},pixel:{value:new lo},unproject:{value:new De},glow:{value:o.texture},wide:{value:a.texture}},s=new _d;function l(m,v=r){const y=new ye(i,new Q({vertexShader:vh,fragmentShader:m,uniforms:v,depthWrite:!1,depthTest:!1}));return y.frustumCulled=!1,y}const f=l(gh),c=l(xh),u={value:new lo},d={value:new lo},h=l(kc,{glow:r.glow,tap:u}),p=l(kc,{glow:{value:n.texture},tap:d});return(m,v,y,g)=>{const{width:x,height:w}=m.domElement;t.setSize(x,w),o.setSize(Math.ceil(x/2),Math.ceil(w/2)),n.setSize(Math.ceil(x/6),Math.ceil(w/6)),a.setSize(Math.ceil(x/12),Math.ceil(w/12)),r.pixel.value.set(1/x,1/w),r.unproject.value.copy(y.projectionMatrixInverse),u.value.set(2/x,2/w),d.value.set(8/x,8/w),m.setRenderTarget(t),g?R2(m,v,y,g,t):m.render(v,y),m.setRenderTarget(o),m.render(f,s),m.setRenderTarget(n),m.render(h,s),m.setRenderTarget(a),m.render(p,s),m.setRenderTarget(null),m.render(c,s)}}let Sc;function wh(e,t,o,n,a=0){if(n<.8||Ke()||e.capabilities.maxSamples<4){a?R2(e,t,o,a):e.render(t,o);return}Sc??(Sc=yh()),Sc(e,t,o,a)}const ai=new Map,t1=[],bf=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function bh(e,t){ai.clear(),t1.length=0;for(const[,,o,n,a,,,i,r]of e){if(!(n&2))continue;const s=Math.cos(o),l=Math.sin(o),f={x:i,z:r,c:s,s:l};for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){const y=bf(i,r)+m+v*65536;ai.has(y)||ai.set(y,[]),ai.get(y).push(f)}if(!(n&4))continue;let c=127;for(const m of a)c=(c*173+m.charCodeAt(0))%2147483647;const u=c;let d=0;const h=()=>(c=c*16807%2147483647)/2147483647,p=h();if(!(p>.49&&a!=="H2044"))for(const m of p<.095?[-.194,1.008]:[.121+h()*.687]){const v=i+m*s-.174*l,y=r+m*l+.174*s,g={attendance:e0(u+d++),seated:!0,locked:!0,walk:0,dx:0,dz:0,vx:0,vz:0,dt:0,px:v,pz:y,ax:v,az:y,raise:0,ground:0,y:t(i,r)+.074,dir:Math.PI-o,phase:h(),angles:new Float32Array(6),size:.908+h()*.13,skin:Math.sqrt(h()),hair:h(),choice:h()};t1.push(g)}}}function Mh(e,t,o,n,a,i,r=1){for(const s of t1)s.attendance>=r||(s.ax-n)**2+(s.az-a)**2>i*i||(s.distance=(s.ax-o.x)**2+(s.az-o.z)**2+(s.y-o.y)**2,s.coat=t[Math.floor(s.choice*t.length)],e.push(s))}function zh(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const n=o?-.268:.096,a=-Math.acos((t-.078-.411*Math.cos(n))/.441);e.angles.set([a,n-a,-n],o*3)}}function kh(e){const t=ai.get(bf(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:n,c:a,s:i}of t){const r=e.ax-o,s=e.az-n;if(r*r+s*s>100)continue;const l=r*e.dx+s*e.dz,f=r*e.dz-s*e.dx,c=Math.abs(e.dx*a+e.dz*i),u=Math.abs(e.dz*a-e.dx*i),d=2.1*c+.71*u+.4,p=2.1*u+.71*c+.42-Math.abs(f);if(p<=0)continue;const m=Math.max(0,Math.min(1,1-(Math.abs(l)-d)/(2.3+p*1.35))),v=(f<-1e-4?-1:1)*p*m*m*(3-2*m);e.ax+=e.dz*v,e.az-=e.dx*v}e.dt||(e.px=e.ax,e.pz=e.az)}}function Sh(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:n,s:a}of e.shelters){const i=(e.px-t)*n+(e.pz-o)*a,r=(e.pz-o)*n-(e.px-t)*a,s=2.41-Math.abs(i),l=1.03-Math.abs(r);s<=0||l<=0||(s<l?(e.px+=Math.sign(i)*s*n,e.pz+=Math.sign(i)*s*a):(e.px-=Math.sign(r||1)*l*a,e.pz+=Math.sign(r||1)*l*n))}}const Ah=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),an={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:Ah}};let Ac=!1;function Mf(){if(Ac||typeof document>"u")return;Ac=!0;const e=Ke();for(const[t,o,n]of[["/commuters.webp",an.faceSheet,an.faceReady],["/outerwear.webp",an.fabricSheet,an.fabricReady]])Te(t).then(a=>{if(!a.ok)throw Error(a.statusText);return a.blob()}).then(a=>Co(a,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async a=>{const i=new Pt(a);i.flipY=!1,i.anisotropy=4,await Mt(),i.needsUpdate=!0,o.value=i,n.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const Ph=`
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
`,o1=`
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
`,O1=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),zf={value:0},kn=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}];function kf(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const n of kn){const a=e-n.x,i=t-n.z,r=Math.cos(n.yaw),s=Math.sin(n.yaw),l=Math.abs(-a*s-i*r-4.85)-4.85,f=Math.abs(r*a-s*i)-n.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,f))+Math.min(0,Math.max(l,f)))}return o}function Ch(e,t,o=0){return kf(e,t)<=o}function Sf(e,t){const o=Math.max(0,Math.min(1,(2.5-kf(e,t))/1.48));return 4.93*o*o*(3-2*o)}const Th=kn.map(({x:e,z:t,yaw:o,width:n})=>{const a=Math.cos(o),i=Math.sin(o);return`{
  vec2 d=pos.xz-vec2(${e},${t});
  float along=dot(d,vec2(${-i},${-a}));
  if(along>1.46&&along<9.19&&abs(dot(d,vec2(${a},${-i})))<${(n/2-.37).toFixed(3)})discard;
 }`}).join(`
`);let Dn;function Ih(){if(Dn)return Dn;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,n]of kn.entries()){const a=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,a,1024,128),t.fillStyle="#cf1525",t.fillRect(0,a,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,a+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,a+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,a+43,288),t.fillStyle="#10549b",t.fillRect(0,a+75,65,53),t.fillRect(957,a+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(n.code,17,a+105),t.fillText(n.code,973,a+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,a+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,n]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const a=[297,414,554,687,808,940][o],i=[429,429,368,368,368,441][o];t.beginPath(),t.arc(a,i,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(n,a-28,i+27,98)}return Dn=new Gt(e),Dn.anisotropy=4,Dn}const vt=[.28,.302,.317],Fo=[.599,.467,.297],Rn=[1,.87,.61,1],fs=[.076,.086,.091],Ot=[.417,.383,.37,2],Pc=[.243,.411,.338,3],dr=[.22,.34,.36,4],_h=[.671,.703,.71],En=[.136,.16,.154],Cc=[.967,.716,.12];function Lh({code:e,width:t}){const o=[],n=[],a=t/2,i=e==="K",r=(h,p,m,v,y)=>{h.index&&(h=h.toNonIndexed()),h.translate(p,m,-v);const g=new Float32Array(h.attributes.position.count*4);for(let x=0;x<g.length;x+=4)g.set(y,x);h.setAttribute("paint",new ze(g,4)),(y===dr?n:o).push(h)};function s(h,p,m,v,y,g,x,w=0){r(new fe(v,y,g).rotateX(w),h,p,m,x)}function l(h,p,m,v,y,g,x){const w=new xe(v,y).rotateY(g),b=w.attributes.uv;for(let M=0;M<b.count;M++)b.setXY(M,(x[0]+b.getX(M)*x[2])/1024,1-(x[1]+(1-b.getY(M))*x[3])/512);r(w,h,p,m,[1,1,1,7])}s(0,-.243,.705,t,.546,1.81,Ot),s(0,-2.62,1.43,t,4.76,.18,En);const f=i?11.55:14.15,c=f+5;s(0,-2.26,c,t,4.28,.25,Ot),s(0,-.191,(c+9.13)/2,t,.142,c-9.13,Ot),s(0,-3.966,(c+9.34)/2,t,.338,c-9.34,Ot);for(const h of[-1,1])s(h*(a-.14),-2.19,(c+9.22)/2,.56,4.12,c-9.22,Ot),s(h*(a-.76),-2.08,f+.8,.37,3.8,.52,vt),s(h*(a-.76),-1.026,f+.8,.48,.115,.61,Fo),s(h*(a-.76),-1.17,f+.8,.44,.16,.54,Rn),s(h*(a-.448),-2.95,(c+9.22)/2,.103,.38,c-9.22,Fo);for(let h=10;h<c;h+=1.75)s(0,-.403,h,t-.6,.308,.21,vt),s(0,-.575,h,t-1.45,.048,.125,Rn);s(0,-2.05,f+1.33,i?1.07:1.81,3.83,.195,Ot),s(0,-1.69,f+1.218,.73,.789,.041,vt),l(0,-1.69,f+1.184,.702,.751,0,[1,257,253,254]),s(0,-1.47,f,t-1.65,.53,.158,En),l(0,-1.47,f-.085,t-1.7,.492,0,[3,i?2:130,1018,124]);for(const h of[-1,1])s(h*.675,-2.495,c-.235,1.327,2.58,.14,vt),s(h*.675,-2.285,c-.334,1.15,1.89,.062,[.32,.401,.412]);s(0,-.196,9.079,t-.6,.15,.11,vt),s(0,-.286,9.06,t-.92,.043,.055,Rn),s(0,-4.41,5.45,t,.26,8.15,vt),s(0,1.43,9.4,t,3.21,.26,Ot),s(0,2.973,4.81,t,.286,9.65,vt),s(0,3.42,4.8,t+.174,.735,9.9,En),s(0,3.813,4.8,t+.2,.087,9.94,Pc);for(let h=0;h<12;h++){s(0,3.107+h*.054,-.171,t+.12,.021,.082,vt);for(const p of[-1,1])s(p*(a+.089),3.107+h*.054,4.82,.042,.022,9.79,vt)}for(let h=-a+.226;h<a;h+=.55)s(h,3.88,4.8,.032,.06,9.88,Pc);for(let h=.43;h<9.5;h+=1.17)s(0,2.788,h,t-.18,.081,.055,Fo),s(0,2.805,h+.22,t-.745,.043,.097,Rn);s(0,2.62,-.062,t-.08,.532,.151,fs),l(0,2.62,-.146,t-.17,.497,0,[3,i?2:130,1018,124]);for(const h of[-1,1]){const p=h*(a-.141);s(p,-1.96,5.13,.561,4.73,8.47,Ot),s(p,.222,4.785,.269,.682,9.68,Ot),s(p,2.661,4.8,.289,.38,9.69,Fo);for(let v=0;v<=6;v++){const y=.083+v*1.564;s(p,1.482,y,.224,2.997,.113,vt),s(p+h*.115,1.498,y,.043,2.902,.064,Fo),v<6&&s(p,1.493,y+.782,.031,2.046,1.49,dr)}for(const v of[.569,1.151,2.444])s(p,v,4.812,.193,.067,9.521,Fo);s(p,3.402,-.189,.079,.782,.074,vt),s(p,3.888,-.034,.112,1.41,.112,vt),s(p,4.49,-.035,.662,.822,.14,fs);for(const v of[0,Math.PI])l(p,4.518,-.035-.073*Math.cos(v),.627,.731,v,[1,257,253,254]);const m=h*(a-.552);s(m,1.178,.123,.711,2.234,.043,dr);for(const v of[-.383,.383])s(m+v,1.187,.123,.06,2.362,.102,Fo);for(const v of[.158,1.063,2.263])s(m,v,.123,.769,.103,.106,Fo);s(m-h*.28,1.172,.044,.032,.396,.044,_h),s(h*(a-.431),1.041,5.092,.214,.133,8.117,vt)}const u=a-.42,d=i?0:.81;for(const h of[-1,1]){const p=i||h===1,m=h<0?(d-u)/2:(d+u)/2,v=u+h*-d,y=v-(p?.474:.224),g=i&&h>0?1:-1;s(m,.04,1.431,v,.058,.489,[.55,.59,.63,8]);for(const x of[-1,1]){const w=m+x*(y/2+.088),b=-Math.atan(.5);s(w,-1.602,5.508,.098,1.137,8.166,p?vt:Ot,b),s(w,-.978,5.508,.115,.098,8.208,fs,b),s(w,.91,1.463,.111,.096,.857,fs),s(w,.46,1.411,.103,.902,.621,vt),s(w,.836,1.11,.087,.127,.067,Rn),p&&(r(new xe(.099,.099),w,.627,1.094,[0,0,0,g<0?10:9]),s(w,-1.704,5.508,.11,.031,8.084,[.77,.732,.645,1],b))}for(let x=p?-1:0;x<(p&&g<0?22:21);x++){const w=1.61+x*.38;s(m,-.11-x*.19,w,y,.225,.3799,p?[.395,.426,.433,g<0?5:6]:Ot)}s(m,-2.454,5.412,y,.224,8.66,En,-Math.atan(.5)),s(m,.077,1.594,y,.015,.054,Cc)}for(let h=0;h<6;h++)s(0,.036,.509+h*.063,t-.88,.014,.028,Cc);return s(0,1.415,9.223,t-.55,1.265,.08,En),l(0,1.415,9.17,t-.694,1.145,0,[258,258,764,252]),[Wt(o),Wt(n)]}function Fh(e,t){for(const o of kn)Lh(o).forEach((n,a)=>{const i=a===1,r=new Q({uniforms:{daylight:W,...ve,treadPhase:zf,...O1[o.code==="K"?0:1],signs:{value:Ih()}},transparent:i,depthWrite:!i,side:i?$e:Ld,vertexShader:`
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
    ${Me}
    ${be}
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
    }`});r.forceSinglePass=!0;const s=new ye(n,r);s.rotation.y=o.yaw,s.position.set(o.x,t(o.x,o.z)+.01,o.z),i||s.layers.enable(1),e.group.add(s),e.concourse.push(s)})}const[Nt,Dh]=kn,Ha=216,Pi=.76,ri=20,Bs=e=>Math.max(0,Math.min(1,e));function ro(e){const t=Bs(e);return t*t*(3-2*t)}const sa=(e,t,o)=>new U(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),n0=1.61,Tc=9.21;function X1(e,t){return t?.995:e===Nt?-.995:1.835}function H1(e){return J(e.x,e.z)+.01}function Af(e){const t=X1(e,!1),o=e===Nt?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],n=new rn([sa(e,t,n0),sa(e,t,.15),sa(e,t,-3.3),...o.map(([a,i])=>new U(a,0,i)),sa(Nt,.995,-6.8),sa(Nt,.995,-3.6),sa(Nt,.995,.15),sa(Nt,.995,n0)]);return n.arcLengthDivisions=512,{path:n,length:n.getLength(),p:e}}const Rh=Af(Nt),Eh=Af(Dh),i0=new U,s0=new U,yt=new U;function jh(e){return Array.from({length:Ha/12},(t,o)=>{const n=o*7%18;return{attendance:e0(o),route:o%2?Eh:Rh,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*n,skin:.38+.033*n,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],angles:new Float32Array(6),grip:new Float32Array(4)}})}function a1(e,t){const n=Math.min(.82,e);return .5*e+(t-.5)*(e-n+n*n/(2*.82))}function Uh(e,t){const{path:o,length:n,p:a}=e.route,i=e.duration*Pi,r=(n-.41)/(i-.82),s=i-t,l=t<i/2?a1(t,r):n-a1(s,r),f=Math.min(l,n-l),c=l<n/2?a:Nt,u=n0-f;o.getPointAt(Bs(l/n),yt),o.getPointAt(Bs((l-.05)/n),i0),o.getPointAt(Bs((l+.05)/n),s0);const d=-Math.sign(X1(c,l>n/2))*.435*(1-ro(f/1.26));yt.x+=d*Math.cos(c.yaw),yt.z-=d*Math.sin(c.yaw);const h=.05*e.size*(1-ro(Math.min(t,s)/.76)),p=l>n/2?-1:1;yt.x-=p*h*Math.sin(c.yaw),yt.z-=p*h*Math.cos(c.yaw);const m=ro((f-1.6)/.49),v=H1(c)+.03+.039*ro((u-1.06)/.15);e.y=v+(J(yt.x,yt.z)-v)*m,e.walk=ro(Math.min(t,s)/.76),e.phase=l/(1.27*e.size)%1,e.locked=f<3.3,e.ground=m,e.riding=!1,e.raise=0}function Ic(e,t,o,n){const a=o?n:ri-n,i=n0+.38*a,r=X1(t,o),s=.069-3.863*Math.min(20,a)/20;e.riding=a<=ri,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=H1(t)+s;let l=i;const f=-Math.sign(r)*.435;let c=r+f,u=t.yaw+(o?Math.PI:0);if(!e.riding){const m=(a-ri)*Pi,v=t===Nt?11.55:14.15,y=a1(m,1.21),g=ro((y+Tc-v-1.92)/1.52);if(c=(r+f*(1-ro(y/1.55)))*(1-g),l=Tc+y,l>v+3.46)return!1;u+=Math.atan2(Math.sign(r)*g*1.35,1),e.walk=ro(m/.78),e.phase=(1+(o?y:-y)/(1.27*e.size)%1)%1}if(e.riding){const m=t===Nt?1:-1,v=o?.085:.146,y=-.978+.055+(5.508-i-(o?1:-1)*(v-.05*e.size))*.5;e.grip[0]=m*ro((a-.25)/1.47)*ro((19.92-a)/1.47),e.grip[1]=m*((t===Nt?.846:.876)-.435)/e.size,e.grip[2]=(y+.034-s)/e.size,e.grip[3]=v/e.size}const d=Math.sin(u),h=Math.cos(u),p=.05*e.size*(1-e.walk);return yt.set(t.x+c*Math.cos(t.yaw)-l*Math.sin(t.yaw)-d*p,0,t.z-c*Math.sin(t.yaw)-l*Math.cos(t.yaw)-h*p),i0.copy(yt),s0.set(yt.x+d,0,yt.z+h),e.raise=e.y-J(yt.x,yt.z),!0}function qh(e,t){e.grip[0]=0;let n=((t/Pi-e.offset)%Ha+Ha)%Ha;n>Ha/3&&(n-=Ha);const a=n+e.duration+ri;if(n>=0){if(!Ic(e,Nt,!0,n))return!1}else if(a<=ri){if(!Ic(e,e.route.p,!1,a))return!1}else Uh(e,(n+e.duration)*Pi);const i=t-e.time;e.dt=i>0&&i<.2?i:0,e.time=t,e.dir=Math.atan2(s0.x-i0.x,s0.z-i0.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const r=.5+.76*e.walk;return e.vx=e.dx*r,e.vz=e.dz*r,e.ax=yt.x,e.az=yt.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function Vh(e){if(!e.riding)return;const t=e.px<140?0:1,o=kn[t],n=O1[t],a=n.occupants.value;if(a>=5)return;n.occupants.value++;const i=e.px-o.x,r=e.pz-o.z,s=Math.cos(o.yaw),l=Math.sin(o.yaw),f=n.riders.value;f[4*a]=i*s-r*l,f[4*a+1]=e.y-H1(o),f[4*a+2]=i*l+r*s,f[4*a+3]=e.size,n.coats.value.set(e.coat,a*3)}function Nh(e){for(const t of O1)t.occupants.value=0;zf.value=e/Pi%1}const Pf=[[1450,57,-55,66],[1527,59,-48,71],[1556,50,-39,85],[1561,32,-32,111],[1574,49,-37,122],[1590,60,-53,121],[1604,65,-68,125],[1618,73,-77,123,2],[1627,75,-80,120,17],[1636,78,-82,119,28],[1648,80,-83,120,20,2],[1665,80,-83,120,11,8],[1676,80,-82,123,4,3],[1684,81,-81,125,1],[1702,81,-79,123],[1729,79,-74,119],[1750,74,-64,108],[1773,54,-44,87],[1787,30,-15,58],[1790,1,22,24]],_c=[0,5,10,15,23,32,44,58,74,90,116,146,180],Ya=[..._c,..._c.slice(1,-1).reverse().map(e=>360-e)];function Cf([e,t,o,n,a=0,i=0],r){const s=r*Math.PI/180,l=Math.sin(s)*t,f=Math.cos(s),c=(n+o)/2+(n-o)/2*(f>0?Math.pow(f,.67):f),u=Math.abs(l),d=f<0?0:a*Math.exp(-((u/12)**2))-i*Math.exp(-(((u-32)/16)**2));return[l,e,c+d]}const fn=Pf.map(e=>Ya.map(t=>Cf(e,t)));function Bh(e,t){const o=fn.findIndex(r=>r[0][1]>=t);function n(r){const s=r.findIndex(d=>d[0]>=Math.abs(e));if(!s)return r[0][2];const[l,,f]=r[s-1],[c,,u]=r[s];return f+(u-f)*(Math.abs(e)-l)/(c-l)}const a=fn[o-1],i=fn[o];return n(a)+(n(i)-n(a))*(t-a[0][1])/(i[0][1]-a[0][1])}function Tf({oval:e,add:t,indexed:o=!1,comb:n=0}){function a(f,c,u=!1){const d=new se,h=[],p=c[0].length;for(let m=1;m<c.length;m++)for(let v=0;v<p-(u?0:1);v++){const y=m*p+v,g=m*p+(v+1)%p;h.push(y-p,g-p,y,y,g-p,g)}if(f===1||f===2){const m=(c.length-1)*p;for(let v=1;v<p-1;v++)h.push(m,m+v,m+v+1)}d.setAttribute("position",new Z(c.flat(2).map(m=>m*.001),3)),d.setIndex(h),d.computeVertexNormals(),t(o?d:d.toNonIndexed(),0,0,0,f)}a(1,fn,!0);function i(f,c,u=2){const d=h=>c.map(([p,m,v])=>[p,m+h*v,Bh(p,m+h*v)+u]);a(f,[d(-1),d(1)])}for(const f of[-1,1]){t(new $o(1,10,7).scale(.012,.031,.019).rotateX(-.14).toNonIndexed(),f*.079,1.644,.011,1),e(f*.087,1.645,.015,.008,.02,.012,13);const c=u=>f>0?u:u.map(([d,h,p])=>[-d,h,p]).reverse();i(14,c([[17,1664,.5],[25,1665,3],[32,1665,3.8],[39,1665,3],[47,1666,.4]])),i(11,c([[26,1665,1.4],[29,1665,3.9],[35,1665,3.9],[38,1665,1.4]]),3.7),i(12,c([[16,1679,1.5],[26,1682,2.4],[39,1683,2.1],[50,1680,1.1],[54,1676,.4]]),2.6),i(11,c([[6,1627,.5],[10,1627,1.5],[14,1627,.6]]),2.2)}i(13,[[-24,1604,.5],[-14,1603,3],[-5,1603,4],[0,1602,3],[5,1603,4],[14,1603,3],[24,1604,.5]]),i(11,[[-22,1604,.3],[0,1602,.88],[22,1604,.3]],3.3);const r=Ya.map(f=>{const c=Math.cos(f*Math.PI/180);return 1594+114*Math.max(0,Math.min(1,c+.47))+(c>.56?7*Math.sin(f*Math.PI/60):0)}),s=[0,.06,.22,.43,.62,.76,.86,.92,.963,1].map(f=>Ya.map((c,u)=>{const d=r[u]+f*(1797-r[u])+(1-f)*3.1*Math.sin(c*1.17),h=Pf.findIndex(g=>g[0]>=Math.min(1789,d-7)),p=fn[h-1][u],m=fn[h][u],v=(Math.min(1789,d-7)-p[1])/(m[1]-p[1]),y=f===1?.06:f===0?1.013:1.101+.035*Math.sin(c*.12+f);return[(p[0]+v*(m[0]-p[0]))*y,d,20+(p[2]+v*(m[2]-p[2])-20)*y]}));if(s.unshift(s[0].map(([f,c,u])=>[.88*f,c-1,20+.85*(u-20)])),n)for(let f=0;f<s.length;f++){const c=s[f],u=[];for(let d=0;d<c.length;d++){const h=c[d],p=c[(d+1)%c.length],m=Ya[d]<44||Ya[d]>=316?2:1;for(let v=0;v<m;v++){const[y,g,x]=h.map((S,_)=>S+(p[_]-S)*v/m),w=Fe.smoothstep(x,24,103),b=Fe.smoothstep(g,1710,1797),M=y*n-32+17*b,k=Math.sin(.44*M+2.7*b),P=w*(1-b)*Fe.smoothstep(f,0,2),A=w*Math.sin(b*Math.PI),z=w*(1-Fe.smoothstep(f,1,5));u.push([y-n*9*A,g+z*(8+3*k+6*Math.cos(y*.063))+(M<0?9:2)*A+2*k*w*b,x+P*(3*k-6*Math.exp(-((M/6)**2)))+3*A])}}s[f]=u}if(a(2,s,!0),o){const f=[];for(const[c,u,d,h,p]of[[1478,85,111,12,1],[1490,96,123,10,1],[1513,109,128,12,.98],[1554,104,128,9,.82],[1633,94,114,15,.53],[1683,92,110,18,.29],[1722,82,100,21,.06],[1750,63,79,21,0]]){const m=[];for(let v=0;v<=26;v++){const y=1.01+4.263*v/26+.057*p*Math.sin(c*.049+v*.45),g=1+p*(.031*Math.sin(v*3.1)+.022*Math.cos(v*1.7));m.push([g*u*Math.sin(y),c+p*(11*Math.cos(v*1.75)+6*Math.sin(v)),h+g*d*Math.cos(y)-p*19])}f.push(m)}a(15,f),a(15,f.map(c=>c.map(([u,d,h])=>[.89*u,d,.87*h]).reverse())),a(15,[f[0].map(([c,u,d])=>[c*.89,u,d*.87]),f[0]]);for(const c of[0,26]){const u=f.map(h=>h[c]),d=u.map(([h,p,m])=>[.89*h,p,.87*m]);a(15,c?[d,u]:[u,d])}for(const c of[-1,1]){const u=[];for(let h=0;h<24;h++){const p=2*Math.PI*h/24,m=y=>Math.sign(y)*Math.pow(Math.abs(y),.74),v=.036+.026*m(Math.cos(p));u.push(new U(c*v,1.664+.018*m(Math.sin(p)),.14-.012*(v/.062)**2))}const d=new rn(u,!0);t(new si(d,24,.00167,5,!0),0,0,0,17),t(new si(new rn([new U(.061*c,1.671,.128),new U(.074*c,1.672,.122),new U(.084*c,1.677,.026),new U(.082*c,1.667,-.01)]),7,.0019,5),0,0,0,17)}t(new si(new rn([new U(-.011,1.67,.139),new U(0,1.674,.142),new U(.011,1.67,.139)]),6,.0019,5),0,0,0,17)}a(16,[[1684,91,-90,132],[1687,96,-93,137],[1714,96,-94,135],[1718,88,-84,127]].map(f=>Ya.map(c=>Cf(f,c))),!0)}const Wh=`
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
`;function $h({rings:e,add:t}){function o(a,i,r,s,l=1,f=1){const c=new rn(i.map(([d,h,p])=>new U(d/l,h,p/f))),u=new si(c,r,s,6);u.scale(l,1,f),t(u,0,0,0,a)}function n(a,i,r,s,l,f,c,u=0){const d=new fe(l,f,c).rotateZ(u);t(d,i,r,s,a)}for(const a of[-1,1])o(20,[[.109*a,1.355,-.174],[.116*a,1.437,-.104],[.123*a,1.498,-.031],[.128*a,1.485,.048],[.127*a,1.405,.128],[.132*a,1.306,.127],[.145*a,1.217,.1],[.166*a,1.147,.052],[.176*a,1.112,-.013],[.12*a,1.084,-.151]],11,.014,2.1),n(21,.133*a,1.298,.136,.049,.022,.014,-a*.09),o(22,[[.077*a,1.132,.101],[.092*a,1.11,.117],[.134*a,1.014,.115],[.156*a,.97,.076]],4,.009,1.5),o(23,[[.063*a,1.468,.105],[.056*a,1.431,.149],[.057*a,1.38,.164],[.051*a,1.327+.022*a,.163]],4,.0038),n(24,.051*a,1.323+.022*a,.163,.008,.021,.008),o(25,[[.086*a,1.479,.064],[.092*a,1.431,.122],[.071*a,1.355,.159],[.038*a,1.282,.157],[.012*a,1.196,.13]],5,.014,2.15,.84);e(26,0,0,-.106,[[1.239,0,0],[1.28,.101,.079,-.027],[1.36,.147,.093,-.035],[1.433,.16,.105,-.018],[1.461,.149,.097,-.015],[1.495,.136,.091],[1.526,.109,.071,.016],[1.51,.072,.036,.034],[1.464,0,0,.026]],12),e(27,0,0,-.234,[[1.047,0,0],[1.056,.113,.039],[1.085,.134,.05],[1.194,.131,.054],[1.222,.117,.037],[1.232,0,0]],10),o(28,[[-.122,1.172,-.246],[-.106,1.205,-.269],[0,1.211,-.284],[.106,1.205,-.269],[.122,1.172,-.246]],8,.005),o(28,[[-.054,1.396,-.166],[-.039,1.456,-.177],[.039,1.456,-.177],[.054,1.396,-.166]],6,.009),n(29,-.081,1.188,-.279,.012,.043,.012,-.15),n(30,0,1.314,-.259,.062,.032,.012),n(31,.003,1.382,.157,.012,.037,.016,.16);for(const a of[1.174,1.076,.978,.88])n(32,.034,a,a>1?.134:.149,.016,.016,.015)}const Gh=`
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
`,Oh=`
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
`,ds=.441,jn=.411,Va=.53,r0=1.27,Xh=Math.PI*2,If=e=>Math.max(0,Math.min(1,e));function Go(e){const t=If(e);return t*t*(3-2*t)}function Hh(e){const t=e.phase%1,o=e.walk,a=-.008-.046*(.5+.5*Math.cos(Xh*2*(t-.022)))*o;e.lift=a;for(let i=0;i<2;i++){const r=(t+.5*i)%1;let s,l,f;if(r<=Va)s=(Va*.5-r)*r0,f=-.175*(1-Go(r/.115))+.43*Go((r-.395)/.135),l=0;else{const y=(r-Va)/(1-Va);s=r0*(Go(y)-y*(1-Va)-Va/2),f=.43+.29*Math.sin(Math.PI*y)-.605*Go(y/.86),l=.075*Math.sin(Math.PI*y)**2}s*=o,f*=o;const c=f>0?.2:-.099,u=.078*Math.cos(f)+.018+c*Math.sin(f)+l*o,d=.948+a-u,h=s*s+d*d,p=Math.acos(Math.max(-1,Math.min(1,(h-ds*ds-jn*jn)/(2*ds*jn)))),m=-Math.atan2(s,d)-Math.atan2(jn*Math.sin(p),ds+jn*Math.cos(p)),v=i*3;e.angles[v]=m,e.angles[v+1]=p,e.angles[v+2]=f-p-m}}function Yh(e,t){const o=(e.start+t*e.speed)%(e.length*2),n=o<e.length?1:-1,a=Math.min(o,e.length*2-o),i=Math.min(a,e.length-a),r=a+(a<e.length*.5?-1:1)*i*(1-If(i/.66))**2,s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=e.yaw+(n<0?Math.PI:0)+n*(r>e.length*.5?1:-1)*(1-Go(i/.83))*Math.PI*.5,e.walk=Go(i/.68),e.vx=n*e.dx*e.speed,e.vz=n*e.dz*e.speed,e.ax=e.x+e.dx*r+e.dz*e.offset,e.az=e.z+e.dz*r-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(r0*e.size)%1),e.avoidX=e.avoidZ=0}const hs=new Array(256*256).fill(null),hr=[],Lc=(e,t)=>e&255|(t&255)<<8;function Zh(e,t){if(Math.abs(e.raise-t.raise)>.38)return;const o=e.ax-t.ax,n=e.az-t.az;if(Math.abs(o)>3.8||Math.abs(n)>3.8)return;const a=e.vx-t.vx,i=e.vz-t.vz,r=-(o*a+n*i)/(a*a+i*i+.001),s=Math.max(0,Math.min(1.02,r)),l=o+s*a,f=n+s*i,c=Math.hypot(l,f);if(c>.96)return;const u=Math.hypot(a,i),d=u>.08?1/u:0,h=l*i-f*a<-.015?-1:1,p=d?i*d*h:e.dz,m=d?-a*d*h:-e.dx,v=.52*(.96-c)*(1-Go((r-.4)/.76))*(r<0?1-Go(-r/.64):1);e.locked&&t.locked||(e.avoidX+=p*v,e.avoidZ+=m*v,t.avoidX-=p*v,t.avoidZ-=m*v)}function Kh(e,t){const o=e.px-t.px,n=e.pz-t.pz,a=.337*(e.size+t.size),i=o*o+n*n;if(i>=a*a||Math.abs(e.raise-t.raise)>.38)return;const r=Math.sqrt(i);if(e.locked&&t.locked)return;const s=(a-r)*(e.locked||t.locked?1:.5),l=(r>1e-4?o/r:e.dz)*s,f=(r>1e-4?n/r:-e.dx)*s;e.locked||(e.px+=l,e.pz+=f),t.locked||(t.px-=l,t.pz-=f)}const us=[],ur=[];function Qh(e){hr.length=0,us.length=ur.length=0;for(const t of e){const o=Math.floor(t.ax/4),n=Math.floor(t.az/4),a=Lc(o,n);for(let i=-1;i<=1;i++)for(let r=-1;r<=1;r++)for(let s=hs[Lc(o+r,n+i)];s;s=s.next)Zh(t,s),Math.abs(t.ax-s.ax)<2.5&&Math.abs(t.az-s.az)<2.5&&(us.push(t),ur.push(s));t.next=hs[a],t.next||hr.push(a),hs[a]=t}for(const t of hr)hs[t]=null;for(const t of e){const o=t.dt?1-Math.exp(-t.dt*6.4):1,n=Math.min(1,.75/(Math.hypot(t.avoidX,t.avoidZ)||1));t.lastX=t.px,t.lastZ=t.pz,t.locked||(t.px=t.ax+(t.px-(t.lastAx??t.ax))*(1-o)+t.avoidX*o*n,t.pz=t.az+(t.pz-(t.lastAz??t.az))*(1-o)+t.avoidZ*o*n),t.lastAx=t.ax,t.lastAz=t.az}for(let t=0;t<4;t++)for(let o=0;o<us.length;o++)Kh(us[o],ur[o]);for(const t of e){if(t.next=null,t.shelters&&Sh(t),t.dt&&!t.locked){const o=t.px-t.lastX,n=t.pz-t.lastZ,a=Math.hypot(o,n);t.route||(t.phase=(t.phase+Math.min(a,2*t.dt)/(r0*t.size))%1);const i=Math.atan2(o,n)-t.dir,r=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(i),Math.cos(i))));t.lean+=(r*t.walk-t.lean)*(1-Math.exp(-t.dt*7))}else t.lean=0;t.seated?zh(t):Hh(t)}}const Sa=460;function _f(e=!1){const t=[];function o(i,r,s,l,f,c=0){i.translate(r,s,l),i.deleteAttribute("uv");const u=new Float32Array(i.attributes.position.count*2);for(let d=0;d<u.length;d+=2)u[d]=f,u[d+1]=c;if(i.setAttribute("joint",new ze(u,2)),e&&!i.index){const d=new Uint16Array(i.attributes.position.count);for(let h=0;h<d.length;h++)d[h]=h;i.setIndex(new ze(d,1))}t.push(i)}function n(i,r,s,l,f,c,u,d=0){o(new Fd(1,0).scale(l,f,c),i,r,s,u,d)}function a(i,r,s,l,f,c,u,d=0,h=1){o(new ne(l,f,c,7).scale(h,1,1).toNonIndexed(),i,r,s,u,d)}if(e){let i=function(r,s,l,f,c,u=10){const d=[],h=[];for(const[m,v,y,g=0]of c)for(let x=0;x<u;x++){const w=x/u*Math.PI*2,b=r===7?Math.max(0,m-1.355):0,M=r===10?.014*Math.sin(w*2+m*24)+.013*Math.sin(w):0;if(d.push(l+v*Math.sin(w)-s*b*.45,m+M,f+g+y*Math.cos(w)),d.length<=u*3)continue;const k=d.length/3-1,P=x===u-1?k-u+1:k+1;h.push(k-u,P-u,k,k,P-u,P)}const p=new se;p.setAttribute("position",new Z(d,3)),p.setIndex(h),p.computeVertexNormals(),o(p,0,0,0,r,s)};i(0,0,0,0,[[.85,0,0],[.86,.203,.151],[.894,.206,.149],[.91,.198,.143],[.97,.201,.147],[1.118,.171,.128],[1.24,.185,.141,.007],[1.34,.194,.148,.014],[1.414,.222,.131,.013],[1.47,.178,.098],[1.505,.094,.084],[1.51,0,0]],14),Tf({oval:n,add:o,indexed:!0}),$h({rings:i,add:o}),o(new fe(.074,.011,.147).rotateX(.84).toNonIndexed(),.192,.845,.083,40,1),o(new fe(.063,.002,.131).rotateX(.84).toNonIndexed(),.192,.852,.088,41,1),i(10,0,0,0,[[1.405,.137,.108],[1.464,.122,.136],[1.512,.119,.134],[1.551,.105,.117],[1.559,.085,.087],[1.526,.048,.049]],12),i(3,0,0,-.165,[[.998,0,0],[1.025,.138,.086],[1.091,.15,.094],[1.242,.161,.103],[1.37,.144,.08],[1.41,.09,.064],[1.427,0,0]]);for(const r of[-1,1])i(4,r,r*.091,0,[[.46,.057,.06],[.504,.07,.08],[.567,.07,.081],[.712,.082,.099],[.86,.1,.127],[.954,.106,.119],[.99,0,0]]),i(5,r,r*.091,0,[[.089,.057,.068],[.138,.061,.071],[.155,.054,.062],[.264,.062,.07,-.009],[.35,.067,.08,-.013],[.418,.06,.073],[.51,.068,.079],[.54,.065,.068]]),i(6,r,r*.091,0,[[.016,0,0,.051],[.018,.073,.15,.051],[.045,.075,.151,.051],[.074,.071,.147,.05],[.121,.064,.096,.004],[.149,.058,.079],[.16,0,0]]),i(7,r,r*.209,0,[[1.107,.046,.048],[1.144,.063,.071],[1.176,.068,.078],[1.199,.071,.084],[1.213,.068,.081],[1.234,.073,.085],[1.346,.078,.092],[1.393,.077,.086],[1.422,.068,.079],[1.442,.051,.062],[1.463,.028,.04],[1.472,0,0]]),i(8,r,r*.213,0,[[.886,.039,.045],[.914,.049,.048],[.93,.05,.058],[.942,.048,.057],[1.031,.057,.067],[1.132,.066,.079],[1.188,.056,.067]]),i(9,r,r*.213,.012,[[.776,0,0,.002],[.79,.019,.027,.002],[.826,.027,.043,.007],[.86,.029,.045,.009],[.887,.024,.032],[.91,.026,.031],[.923,0,0]],8),n(r*.194,.842,.052,.016,.034,.016,9,r);return Wt(t)}a(0,1.18,0,.151,.146,.59,0,0,1.52),n(0,1.446,0,.267,.119,.162,0),a(0,1.55,0,.072,.077,.14,1),n(0,1.671,.022,.121,.155,.14,1),n(0,1.732,-.005,.129,.117,.146,2),n(0,1.666,.145,.024,.035,.032,1),n(0,1.23,-.163,.184,.259,.1,3);for(const i of[-1,1])a(.099*i,.719,0,.105,.078,.467,4,i),a(.099*i,.305,0,.078,.052,.456,5,i),n(.099*i,.079,.055,.083,.086,.165,6,i),a(.236*i,1.31,0,.083,.064,.315,7,i),a(.236*i,1.028,.028,.065,.054,.289,8,i),n(.236*i,.852,.045,.054,.081,.062,9,i);return Wt(t)}const nn=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],Lf=new ot(new Float32Array(Sa*4),4).setUsage(at),Ff={value:new Ft},Df=`
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`,Rf={crowdExtent:Ff,daylight:W,...qi,...Ko,...ve},Ef=new Q({uniforms:{...Rf,...an},vertexShader:`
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
   ${Ph}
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
   ${Wh}
   if(kind==9.)pigment=skin;
   if(device){
     if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${Gh}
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
 ${o1}
 ${Oh}
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 uniform bool daylight;
 ${be}
 ${q0}
${df}
 ${Me}
 ${Df}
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
 }`}),Jh=new Q({uniforms:Rf,transparent:!0,depthWrite:!1,side:$e,vertexShader:`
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
 ${be}
 ${Df}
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
 }`}),Y1=64,co=new Ae(_f(!0),Ef,Y1);co.setColorAt(0,new Ce);const jf=new ot(new Float32Array(Y1*4),4).setUsage(at);co.geometry.setAttribute("gait",jf);co.frustumCulled=!1;co.count=0;const Jt=new Ae(_f(),Ef,Sa);Jt.setColorAt(0,new Ce);Jt.geometry.setAttribute("gait",Lf);Jt.instanceMatrix.setUsage(at);for(const e of[Jt,co]){e.geometry.setAttribute("grade",new ot(new Float32Array(e.instanceMatrix.count*2),2).setUsage(at));for(const t of["legs","shoes","grip"])e.geometry.setAttribute(t,new ot(new Float32Array(e.instanceMatrix.count*4),4).setUsage(at))}const Zt=new Ae(new xe(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),Jh,Sa);for(const[e,t]of[["legs",4],["pavement",3]])Zt.geometry.setAttribute(e,new ot(new Float32Array(Sa*t),t).setUsage(at));Zt.instanceMatrix.setUsage(at);Jt.frustumCulled=Zt.frustumCulled=!1;Jt.count=Zt.count=0;const ra=new ko,eu=new Ce,n1=new Map;function tu(e){e.add(Jt,co,Zt)}function Uf(e,t){if(!t){n1.delete(e);return}let o=997+(e.x+26)*263+(e.y+23)*151;const n=()=>(o=o*16807%2147483647)/2147483647,a=[],i=o,r=t.length,s=e.key==="9327-4742";if(s){const l=new Float32Array(r+Zl.length*6);l.set(t),l.set(Zl.flat(),r),t=l}for(let l=0;l<t.length;l+=6){const[f,c,u,d,h,p]=t.subarray(l,l+6),m=Math.hypot(u-f,d-c),v=Math.atan2(u-f,d-c),y=Math.floor(m*h/24+n());for(let g=0;g<y;g++)a.push({attendance:e0(i+a.length),market:l>=r,angles:new Float32Array(6),x:f+e.x*1216,z:c+e.y*1216,dx:(u-f)/m,dz:(d-c)/m,yaw:v,length:m,raise:p,start:n()*2*m,speed:.88+n()*.72,offset:(n()-.5)*(l>=r?.65:h>2?2.54:.85),size:.856+n()*.198,skin:Math.sqrt(n()),hair:n(),coat:nn[Math.floor(n()*nn.length)]})}if(s){for(const l of a)l.market||(l.crosses=K4(l));for(const l of yi)n()<.18||a.push({attendance:e0(i+a.length),market:!0,seller:!0,locked:!0,walk:0,dx:0,dz:0,vx:0,vz:0,dt:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:n(),angles:new Float32Array(6),size:.88+n()*.17,skin:Math.sqrt(n()),hair:n(),coat:nn[Math.floor(n()*nn.length)]})}n1.set(e,a)}const st=[],ps=[];let l0=0,c0=0;function ou(){co.count=l0,Jt.count=c0,Zt.count=l0+c0}const Fc=new nt(new U,4);function au(e,t,o,n,a,i=Q2(),r,s=!1){l0=c0=0,ps.length=0,Nh(n),st.length=0;let l=0,f=0,c=0;if(o<540){const u=Math.min(455,Math.max(245,o*1.65+60));Ff.value.set(e,t,u,1-Fe.smoothstep(o,420,540));for(const[d,h]of n1)if(!(Math.hypot((d.x+.5)*1216-e,(d.y+.5)*1216-t)>u+870)){if(d.concourse&&Math.abs(e-140)<u+65&&Math.abs(t-399)<u+14){d.riders??(d.riders=jh(nn));for(const p of d.riders)p.attendance>=i||qh(p,n)&&((p.ax-e)**2+(p.az-t)**2>u*u||(p.distance=(p.ax-a.x)**2+(p.az-a.z)**2,st.push(p)))}for(const p of h){if(p.attendance>=i||Math.abs(p.x-e)>u+p.length||Math.abs(p.z-t)>u+p.length||(W.value?p.crosses:p.market))continue;p.seller?(p.dir=p.yaw+.38*Math.sin(n*.93+p.phase*42),p.avoidX=p.avoidZ=0):(Yh(p,n),p.market||kh(p));const m=p.ax-e,v=p.az-t;if(m*m+v*v>u*u){p.time=void 0;continue}p.distance=(p.ax-a.x)**2+(p.az-a.z)**2,st.push(p)}}if(Mh(st,nn,a,e,t,u,i),o<175&&st.some(d=>d.distance<72**2)&&Mf(),st.sort((d,h)=>d.distance-h.distance),st.length>Sa){for(let d=Sa;d<st.length;d++)st[d].time=void 0;st.length=Sa}Qh(st);for(let d=0;d<st.length+ps.length;d++){const h=d<st.length,p=h?st[d]:ps[d-st.length];p.market&&!p.seller&&sf(p.px,p.pz)&&(p.px=p.ax,p.pz=p.az);const m=p.px,v=p.pz;h&&p.riding&&Vh(p);const y=p.ground??1,g=y===1?In(m,v)+p.raise:p.y;if(h&&r&&(Fc.center.set(m,g+1,v),!r.intersectsSphere(Fc))){s&&ps.push(p);continue}ra.position.set(m,g+.002,v),ra.rotation.y=p.dir+p.lean,ra.scale.setScalar(p.size),ra.updateMatrix(),Zt.setMatrixAt(l,ra.matrix);const x=f<Y1&&Bt(a.distanceTo(ra.position),52,p.detailed,7);p.detailed=x;const w=x?co:Jt,b=x?f++:c++;w.setMatrixAt(b,ra.matrix),w.setColorAt(b,eu.setRGB(...p.coat)),(x?jf:Lf).setXYZW(b,p.phase*Math.PI*2,p.walk,p.skin,p.hair);const M=p.grip;w.geometry.attributes.grip.setXYZW(b,(M==null?void 0:M[0])??0,(M==null?void 0:M[1])??0,(M==null?void 0:M[2])??0,(M==null?void 0:M[3])??0);const k=p.angles;Zt.geometry.attributes.legs.setXYZW(l,k[0],k[1],k[3],k[4]);const P=In(m+.5,v)-In(m-.5,v),A=In(m,v+.5)-In(m,v-.5);Zt.geometry.attributes.pavement.setXYZ(l,P*y,A*y,p.lift),w.geometry.attributes.grade.setXY(b,P*y,A*y),w.geometry.attributes.legs.setXYZW(b,k[0],k[1],k[3],k[4]),w.geometry.attributes.shoes.setXYZW(b,k[2],k[5],p.lift,n*.76),h&&(l0=f,c0=c),l++}}Jt.count=c,co.count=f,Zt.count=l;for(const u of[Jt,co,Zt])if(u.count)for(const d of[u.instanceMatrix,u.instanceColor,u.geometry.attributes.gait,u.geometry.attributes.grade,u.geometry.attributes.legs,u.geometry.attributes.shoes,u.geometry.attributes.grip,u.geometry.attributes.pavement])d&&(d.clearUpdateRanges(),d.addUpdateRange(0,u.count*d.itemSize),d.needsUpdate=!0);return st}const Za={guideSheet:{value:null},guideSlots:{value:new Ft(-1,-1,-1,-1)}};let Na,Dc=!1,pr,Un="",ms=null,Rc=1/0,Ec=1/0;function nu(e,t,[,,,o,n,a,i],r){const s=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function f(m,v,y,g,x){e.fillStyle=x,e.fillRect(m,v,y,g)}function c(m,v,y,g,x,w,b=!1){e.font=(b?"bold ":"")+g+"px Arial",e.fillStyle=x,e.fillText(m,v,y,w)}f(0,0,512,512,"#f7f8f4"),f(0,0,344,60,s),c("HSL",13,41,33,"white",124,!0),c(n,220,40,28,"white",109,!0),c(a,16,104,33,l,307,!0),f(15,119,311,2,s),c("Linjat / Linjer",16,145,17,l,300,!0);const u=r!=null&&r.length?r:i.split(" ").map(m=>[m,""]);let d=171;for(const[m,v]of u)c(m,16,d,21,s,62,!0),c(v,86,d,17,l,238,!0),d+=25;const[h,,...p]=u[0];if(p.length&&d<379){f(15,d,311,2,"#b7c8ce"),c(h+"   Seuraavat pysäkit / Följande hållplatser",16,d+25,15,l,309,!0),d+=51;const m=Math.min(p.length,Math.floor((478-d)/26)+1);f(24,d-6,4,(m-1)*26,s);for(const v of p.slice(0,m))e.beginPath(),e.arc(26,d-6,5,0,Math.PI*2),e.fillStyle=s,e.fill(),c(v,43,d,17,l,273),d+=26}f(0,483,344,29,"#dde8ef"),c("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),f(0,0,508,82,"#fafbf9"),f(0,0,123,82,s),c(n,9,38,33,"white",105,!0),c("HSL   HRT",11,66,19,"white",99,!0),c(a,138,39,35,l,353,!0),c(i,140,71,26,s,352,!0),e.restore()}function jc(e,t,o,n,a=e){if(n>83||!e.length){Un&&(Un=ms=null,Za.guideSlots.value.set(-1,-1,-1,-1));return}if(Dc||(Dc=!0,Te("/stop-boards.json").then(s=>s.json()).then(s=>{Na=s,ms=null}).catch(()=>console.warn("Using local stop labels"))),ms===e&&Math.hypot(Rc-t,Ec-o)<10)return;ms=e,Rc=t,Ec=o;const i=[];for(let s=0;s<e.length;s++){const l=e[s];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&i.push(s)}i.sort((s,l)=>Math.hypot(t-e[s][7],o-e[s][8])-Math.hypot(t-e[l][7],o-e[l][8])),i.splice(4);const r=+!!Na+":"+i.map(s=>a.indexOf(e[s])+":"+e[s][4]).join();if(Un!==r&&(Un=r,Za.guideSlots.value.set(-1,-1,-1,-1),!!i.length)){if(!pr){const s=document.createElement("canvas");s.width=s.height=1024,pr=s.getContext("2d",{alpha:!1});const l=new Gt(s);l.anisotropy=4,Za.guideSheet.value=l}Mt().then(()=>{var s;if(r===Un){for(const[l,f]of i.entries()){const c=e[f],u=(s=Na==null?void 0:Na.boards[c[4]])==null?void 0:s.map(d=>d.map(h=>Na.words[h]));nu(pr,l,c,u),Za.guideSlots.value.setComponent(l,a.indexOf(c))}Za.guideSheet.value.needsUpdate=!0}})}}const i1=new eo(new Uint8Array([128,128,128,255]),1,1);i1.needsUpdate=!0;const Z1={slabMap:{value:i1},asphaltMap:{value:i1}};let Uc=!1;function iu(e){if(Uc||e>540)return;Uc=!0;const t=Ke();for(const[o,n]of Object.entries(Z1)){const a="/paving/"+o.replace("Map",t?"-512":"")+".webp";ea(a,!0,i=>{i.wrapS=i.wrapT=zo,n.value=i},t?2:8)}}const K1=`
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
`,su=`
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
`,Q1=new eo(new Uint8Array(4),1,1);Q1.needsUpdate=!0;const J1=()=>({value:Q1}),qf=`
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
`;let mr=0;function f0(e){e!==Q1&&(e.image.close(),e.dispose())}function ru(e){var t;(t=e.orthoFetch)==null||t.abort(),f0(e.ground.material.uniforms.aerial.value)}function lu(e,t,o,n,a){if(!(e.x>=-2&&e.x<2&&e.y>=-2&&e.y<3||e.x>=1&&e.x<=2&&e.y>=2&&e.y<=3)||mr>=3||e.orthoFetch||e.noPhoto)return;const i=e.ground.material.uniforms.aerial,r=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),s=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,l=e.photoSize||0;let f=r>1750?512:1024;if(n<(l>1024?790:610)&&s<(l>1024?135:55)&&(f=!e.compact&&s<0?4096:2048,Math.abs(s)<20&&l===4096&&(f=4096)),e.compact&&(f=Math.min(f,2048)),l||(f=Math.min(f,1024)),l>f&&n>=610&&s<340&&U0()||l===f||f<1024&&l===1024&&r<1900)return;const c=e.orthoFetch=new AbortController,u=f>1024;mr++,Te("/ortho/"+(u?"":"low/")+e.key+".webp",{signal:AbortSignal.any([c.signal,AbortSignal.timeout(14e3)])}).then(d=>{if(!d.ok)throw Error(d.status);return d.blob()}).then(d=>Co(d,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:Math.min(f,Math.abs(e.x+.5)+Math.abs(e.y+.5)===1?4096:3072),resizeQuality:"high"})).then(async d=>{if(await Mt(),c.signal.aborted){d.close();return}const h=new Pt(d);if(h.anisotropy=4,h.needsUpdate=!0,a&&d.width>=2048)try{await Vf(a,h,c.signal)}catch(p){throw f0(h),p}f0(i.value),i.value=h,e.photoSize=f}).catch(d=>{c.signal.aborted||(e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,d))}).finally(()=>{mr--,e.orthoFetch=null})}async function Vf(e,t,o){const n=t.image,a=new Pt(n),i=new Dd,r=new lo,s=Math.max(1,Math.floor(1048576/n.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<n.height;l+=s){await Mt(),o.throwIfAborted();const f=Math.min(n.height,l+s);i.min.set(0,l),i.max.set(n.width,f),r.set(0,l),t.mipmapsAutoUpdate=f===n.height,e.copyTextureToTexture(a,t,i,r)}t.source.dataReady=!0}async function Nf(e,t,o,n){let a=!1;try{return await Vf(e,t,o),a=!o.aborted&&n(),a}catch(i){if(!o.aborted)throw i}finally{a||f0(t)}return!1}const s1=new Uint8Array(256*256);let vr=574;for(let e=0;e<s1.length;e++)vr=vr*16807%2147483647,s1[e]=vr>>>23;const Ta=new eo(s1,256,256,bn);Ta.wrapS=Ta.wrapT=zo;Ta.minFilter=Mn;Ta.magFilter=At;Ta.generateMipmaps=!0;Ta.needsUpdate=!0;const Vi=new Q({uniforms:{daylight:W,...ve,aerial:J1(),grain:{value:Ta},hands:{value:new Ft}},vertexShader:`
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
    ${Me}
${be}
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
    }`}),cu=Vi.uniforms.hands,Bf=Vi.uniforms.grain,fu=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});let qc=-1;function li(){const e=Date.now();if(qc===Math.floor(e/6e4))return;qc=Math.floor(e/6e4);const[t,o]=fu.format(e).split(":").map(Number),n=(t+o/60)*Math.PI/6,a=o*Math.PI/30;Vi.uniforms.hands.value.set(Math.sin(n),Math.cos(n),Math.sin(a),Math.cos(a))}const Pe=[14538181],He=[16775661],Xt=[12037533],la=[4352348,1],jt=[2578009,1],Ba=[16763749,1],Wa=[12288104,2],qn=[9987415,2],vs=[5068378,3],Do=[3423040],Vc=[16777215,4],Nc=[5408637,10],rt=[6395785,1],ca=[3365717,1],Wf=[],$f=[];function Gf(e=[],t=J1()){Vi.uniforms.aerial=t,Wf.forEach((o,n)=>o.visible=!(e[n]>25)),$f.forEach((o,n)=>o.visible=e[n]>25)}function du(e){const t=[];function o(C,T,F,I,[D,R=0],N=0){const V=new Ce(D).convertLinearToSRGB(),E=new Float32Array(C.attributes.position.count*4);for(let K=0;K<E.length;K+=4)V.toArray(E,K),E[K+3]=R;C.setAttribute("finish",new ze(E,4)),C.rotateY(N),C.translate(T,F,I),t.push(C)}function n(C,T,F=!1){const I=new ye(Wt(t),Vi);return I.rotation.y=.055,I.position.set(C,F?0:J(C,T),T),I.layers.enable(1),e.add(I),I.visible=!F,(F?$f:Wf).push(I),t.length=0,I}function a(C,T,F,I,D,R,N,V=0){o(new fe(I,D,R),C,T,F,N,V)}function i(C,T,F,I,D,R,N=I,V=12){o(new ne(N,I,D,V),C,T,F,R)}function r(C){for(let T=0;T<4;T++){let R=function(N,V,E,K,q,X,O){a(E*I+N*D,V,E*D-N*I,K,q,X,O,F)};const F=T*Math.PI/2,I=Math.sin(F),D=Math.cos(F);C(R,F,I,D)}}a(0,14,0,23,28,23,Pe),a(0,28.15,0,23.5,.5,23.5,la),r((C,T,F,I)=>{C(0,10,18,22.8,20,13.2,Pe),C(0,9.3,24.64,21.8,15.2,.22,Xt),C(0,5.3,24.8,5.6,8.2,.45,He),C(0,5,25,4.4,7.6,.38,Do),C(0,5,25.25,.12,7.6,.18,jt),C(0,9.7,24.95,6.4,.51,.84,Pe),C(0,.63,22,25.7,1.3,18,Xt);for(let N=-10;N<=10;N+=4){const V=F*28+I*N,E=I*28-F*N;i(V,1.68,E,1.15,.88,Pe),i(V,9.18,E,.93,14.4,He,.75,16),i(V,16.3,E,.79,1,He,1.19),C(N,16.84,28,2.4,.34,2.4,Pe)}C(0,18.55,21,24,3.3,17.4,Pe),C(0,17.32,21,24.6,.48,17.7,He),C(0,19.74,21,24.65,.3,17.95,Xt),C(0,20.18,21,25,.64,18.3,He);const D=new Rd;D.moveTo(-12.4,0),D.lineTo(12.4,0),D.lineTo(0,4.55),D.closePath();const R=new Ed(D,{depth:18.4,bevelEnabled:!1});R.setIndex(Array.from({length:R.attributes.position.count},(N,V)=>V)),o(R,11.45*F,20.46,11.45*I,Pe,T);for(const N of[-1,1]){const V=N*6.2,E=-N*Math.atan(4.55/12.4);o(new fe(13.71,.36,18.82).rotateZ(E),20.77*F+V*I,22.91,20.77*I-V*F,la,T),o(new fe(13.62,.45,.42).rotateZ(E),30.08*F+V*I,22.61,30.08*I-V*F,He,T)}});for(let C=0;C<20;C++)a(0,.62-C*.032,31.25+C*.61,37,1.32-C*.064,.63,Pe);function s(C,T,F,I){i(C,F,T,I*1.04,.68,He,I*1.08,32),i(C,F+.55,T,I*1.08,.46,jt,I,32);const D=new $o(I,64,16,0,Math.PI*2,0,Math.PI/2),R=D.attributes.position;for(let V=0;V<R.count;V++){const E=V%65%4===0?1.026:1;R.setXYZ(V,R.getX(V)*E,R.getY(V)*1.09,R.getZ(V)*E)}D.computeVertexNormals(),o(D,C,F+.7,T,[3759956,9]);const N=F+.7+I*1.09;i(C,N,T,I*.23,I*.33,jt,I*.2),i(C,N+I*.27,T,I*.24,I*.23,la,I*.04),i(C,N+I*.48,T,I*.023,I*.35,Ba),a(C,N+I*.53,T,I*.26,I*.04,I*.043,Ba)}i(0,30,0,8.35,4,Pe,8,32),i(0,31.85,0,8.74,.94,He,8.74,32),i(0,37,0,7.82,10,Xt,7.82,32);for(let C=0;C<16;C++){const T=C*Math.PI/8,F=T+Math.PI/16;i(Math.sin(T)*8.06,37,Math.cos(T)*8.06,.53,9.7,He,.43),a(Math.sin(F)*7.84,37,Math.cos(F)*7.84,1.76,6.6,.28,Do,F),a(Math.sin(F)*8,37,Math.cos(F)*8,1.34,6.1,.15,vs,F),a(Math.sin(F)*8.12,37,Math.cos(F)*8.12,.09,6.16,.13,Pe,F)}i(0,42.6,0,8.66,2.25,Pe,8.66,32),s(0,0,43.8,8.65);for(const C of[-13.7,13.7])for(const T of[-13,13]){a(C,14.5,T,7.6,29,7.6,He);for(const F of[Math.sign(C)*Math.PI/2,T<0?Math.PI:0]){const I=Math.sin(F),D=Math.cos(F);a(C+I*3.79,10.1,T+D*3.79,3.56,12.6,.2,Xt,F),a(C+I*3.92,10.1,T+D*3.92,2.45,10.9,.18,Do,F),a(C+I*4.01,10.1,T+D*4.01,2.06,10.47,.12,vs,F),a(C+I*4.09,10.1,T+D*4.09,.16,10.7,.15,Pe,F);for(const R of[6.9,10.1,13.3])a(C+I*4.08,R,T+D*4.08,2.14,.16,.15,Pe,F);a(C+I*3.86,24.7,T+D*3.86,3.1,4.65,.19,Xt,F),a(C+I*3.99,24.7,T+D*3.99,2.26,4.02,.14,Do,F);for(let R=0;R<6;R++)a(C+I*4.12,23.1+R*.62,T+D*4.12,2.4,.31,.29,jt,F)}a(C,18.1,T,8,.66,8,Pe),a(C,28.8,T,8.1,.92,8.1,Pe),i(C,29.89,T,3.42,1.42,Xt,3.42,24),s(C,T,30.5,3.62)}n(731,437),a(0,18.5,0,9.8,37,9.8,Wa),a(0,35.6,0,10.22,.62,10.22,qn),a(0,36.16,0,10.56,.54,10.56,Pe),a(0,40.31,0,9.93,7.9,9.93,jt),r((C,T,F,I)=>{for(let D=-1;D<=1;D++){C(D*1.74,24.66,4.9,1.33,16.72,.24,qn),C(D*1.74,24.66,5.02,.92,16.04,.21,Do);for(let R=0;R<6;R++)C(D*1.74,17.98+R*2.7,5.14,.6,2.26,.11,vs)}for(const D of[-1,1])C(D*3.59,24.56,4.94,.97,21.62,.41,Wa),C(D*4.47,40.26,4.98,.49,7.8,.26,la);o(new ne(2.84,2.84,.19,48).rotateX(Math.PI/2),F*5.02,40.28,I*5.02,Ba,T),o(new ne(2.71,2.71,.17,48).rotateX(Math.PI/2),F*5.14,40.28,I*5.14,Do,T),o(new pi(2.53,48),F*5.27,40.28,I*5.27,Nc,T)}),a(0,44.36,0,10.8,.51,10.8,la);const l=new ne(3.43,7.49,4.8,4).rotateY(Math.PI/4);o(l,0,46.94,0,la),a(0,49.43,0,5,.42,5,jt),i(0,50.43,0,2.36,1.84,la,1.86,16),i(0,51.72,0,2.05,.86,jt,.54,16),i(0,52.64,0,.24,1.14,Ba),n(190,362).onBeforeRender=li;const f=730.96,c=437.06,u=.05274,d=Math.cos(u),h=Math.sin(u),p=(C,T)=>J(f+d*C+h*T,c+d*T-h*C);function m(C,T,F,I,D,R,N=Vc){const V=Math.sin(R),E=Math.cos(R),K=(q,X,O,$)=>{const ae=new ne(q,q,X,48).rotateX(Math.PI/2);o(ae,C+V*(D+O),F,T+E*(D+O),$,R)};K(I*1.1,.42,-.19,jt),K(I*1.04,.12,.064,N===Vc?Ba:rt),o(new pi(I,48),C+V*(D+.135),F,T+E*(D+.135),N,R)}i(0,46.6,0,8.77,1.03,Pe,8.53,48),i(0,47.41,0,8.54,.59,He,8.77,48);for(let C=0;C<16;C++){const T=C*Math.PI/8+Math.PI/16,F=Math.sin(T),I=Math.cos(T),D=F*8.46,R=I*8.46;i(D,48.09,R,.7,.84,Pe,.54),i(D,53.79,R,.53,10.69,He,.43),i(D,59.42,R,.43,.82,He,.72),a(D,59.91,R,1.45,.31,1.47,Pe,T);const N=T-Math.PI/16,V=(E,K,q,X,O,$)=>a(Math.sin(N)*E,K,Math.cos(N)*E,q,X,O,$,N);V(8.17,53.66,1.98,7.44,.38,Xt),V(8.37,53.72,1.57,6.95,.16,Do),V(8.47,53.72,1.38,6.73,.11,vs),V(8.56,53.72,.092,6.81,.12,He);for(const E of[51.83,53.72,55.61])V(8.56,E,1.42,.09,.11,He);V(8.31,50.02,2.24,.33,.79,Pe)}i(0,60.43,0,8.96,.89,Xt,8.96,48),i(0,61.78,0,8.76,1.93,He,8.76,48),i(0,62.93,0,8.99,.53,Pe,9.12,48),r((C,T)=>m(0,0,61.05,1.52,9.06,T)),s(0,0,63.41,8.41);for(let C=0;C<3;C++){const T=.3+C*.35,F=8.42*Math.cos(T),I=64.11+9.18*Math.sin(T);for(let D=0;D<16;D++){const R=(D+.5)*Math.PI/8;o(new $o(.19,5,4),Math.sin(R)*F,I,Math.cos(R)*F,Ba)}}for(const C of[-14.04,14.18])for(const T of[-14.16,14.16])i(C,49.94,T,2.98,.83,He,3.04,24),s(C,T,50.29,2.84);const v=[11182491],y=[11905181,5],g=[11380122,6],x=16.95;a(0,x-5,28.15,66,10,23.7,g);function w(C,T,F,I,D,R,N){const V=[],E=[],K=[],q=[],X=(D-R)/I;function O(ae,ie,de,he){for(const we of[-C*.5,C*.5])V.push(we,ie,ae),E.push(0,he,1-he),K.push(de,0)}for(let ae=0;ae<I;ae++){const ie=V.length/3,de=T+ae*F,he=D-X*ae;O(de,he,0,1),O(de+F,he-X,X,1),O(de+F,he-X,X,0),O(de+F,he-X,0,0);for(const we of[ie,ie+4])q.push(we,we+2,we+1,we+1,we+2,we+3);for(const we of[-1,1]){const qe=V.length/3,Re=we*C*.5;V.push(Re,he,de,Re,R-1,de,Re,he-X,de+F,Re,R-1,de+F),K.push(0,1,0,1,X,1,0,1);for(let Dt=0;Dt<4;Dt++)E.push(we,0,0);we>0?q.push(qe,qe+2,qe+1,qe+1,qe+2,qe+3):q.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}}const $=new se;$.setAttribute("position",new Z(V,3)),$.setAttribute("normal",new Z(E,3)),$.setAttribute("uv",new Z(K,2)),$.setIndex(q),o($,0,0,0,[9735815,N]),N===7&&a(0,R-.5,T+F*I-.19,C-.01,1,.38,[9735815,2])}const b=p(0,57)+.1;w(23.38,28.79,.42,7,x+1.148,x,8),w(62.9,40,17/36,36,x,b,7);for(const C of[-1,1]){const T=C*43.62;a(T,11.86,47.16,24.24,10.1,14.8,g),a(T,13.41,54.64,24.29,6.94,.37,[10721423,2]),a(T,16.91,54.69,24.44,.36,.78,Pe);for(let F=0;F<9;F++){const I=C*(31.78+F*2.95);if(a(I,17.74,54.68,.37,1.42,.38,Pe),a(I,18.48,54.68,.5,.13,.53,He),a(I,17.22,54.68,.54,.24,.55,Xt),F<8)for(let D=1;D<8;D++){const R=I+C*D*2.95/8;a(R,17.82,54.67,.039,.84,.042,jt)}F%4===0&&(i(I,18.64,54.68,.163,.22,jt,.09),o(new $o(.14,10,6),I,18.825,54.68,jt))}for(const F of[17.42,18.23])a(T,F,54.67,23.86,.086,.093,jt);o(new fe(.61,.49,Math.hypot(17,x-b)).rotateX(Math.atan2(x-b,17)),C*31.54,(x+b)/2+.24,48.5,Pe)}const M=new xe(111,55,74,37).rotateX(-Math.PI/2),k=M.attributes.position;for(let C=0;C<k.count;C++)k.setY(C,p(k.getX(C),k.getZ(C)+96.5)+.165);M.computeVertexNormals(),o(M,0,0,96.5,y);const P=p(0,97),A=[4085068,1],z=[9332054];i(0,P+.24,97,5.25,.78,Pe,5.25,32),i(0,P+.75,97,4.9,.35,Xt,4.48,32),a(0,P+1.35,97,5.4,.94,5.4,z),a(0,P+2.01,97,4.79,.46,4.79,v),a(0,P+3.83,97,2.83,3.48,2.83,z),a(0,P+5.68,97,3.16,.41,3.16,qn),i(0,P+6.03,97,1.19,.4,A,1),i(0,P+7.61,97,.7,2.84,A,.47),o(new $o(.35,10,7),0,P+9.32,97,A);for(const C of[-1,1])o(new ne(.19,.13,1.35,8).rotateZ(C*.56),C*.67,P+8.23,97,A);const S=n(f,c,!0);S.rotation.y=u,S.onBeforeRender=li,r((C,T,F)=>{const I=Math.abs(F)>.5?4.02:4.27;C(0,39.1,I-.19,5.62,5.63,.43,ca);for(const D of[-1,1]){C(2.76*D,39.1,I+.087,.14,5.69,.195,rt),C(0,39.1+2.76*D,I+.087,5.42,.14,.195,rt),C(D*.52,35.28,I,.126,2.1,.19,rt),C(D*2.99,35.65,I-.16,1.67,2.52,.49,ca);for(let R=0;R<3;R++){const N=.71-.194*R,V=I+.134-.041*R;for(const E of[-1,1])C(D*2.99+E*N,35.46,V,.132,2.25-.341*R,.135,rt);C(D*2.99,36.57-.17*R,V,N*2,.124,.144,rt)}C(D*2.99,34.35,I+.021,1.84,.151,.486,rt),C(D*2.99,37.05,I-.134,1.59,.243,.677,rt),C(D*2.99,27.28,I-.263,1.71,13.97,.64,Wa);for(const R of[-1,1])C(D*2.99+R*.738,27.28,I+.077,.144,13.97,.15,qn);for(let R=0;R<3;R++){const N=2.91+R*.321;C(D*N,39.93,I-.18-R*.28,.335,5.67-R*.46,.46,R%2?ca:rt)}}C(0,27.31,I-.353,4.31,14.19,.816,[10318173,2]);for(const D of[-1,1])C(D*1.918,27.28,I+.135,.436,14.18,.203,qn),C(D*.472,25.9,I+.126,.131,11.31,.174,Wa),C(D*1.376,27.28,I+.099,.286,14.16,.131,Wa);for(let D=-2;D<=2;D++)C(D*.277,33.16,I+.084,.112,2.44,.109,[5455157,2]),C(D*.277+.083,33.16,I+.151,.054,2.44,.117,Wa);C(0,26.01,I+.065,.713,11.48,.065,[7492164,2]),C(0,34.41,I+.115,4.23,.151,.277,ca),C(0,35.29,I-.15,1.18,2.1,.298,ca),C(0,35.46,I+.06,1.04,.119,.149,rt),C(0,42.57,I-.22,6.42,.19,.52,rt),C(0,42.81,I-.32,6.1,.31,.52,ca),m(0,0,39.1,2.49,I+.19,T,Nc)});const _=[[44.26,3.03],[44.66,3.01],[45.96,2.98],[47.54,2.94],[48.72,2.84],[49.83,2.56],[50.76,2.09],[51.44,1.47],[51.91,.79],[52.12,.09]];for(let C=1;C<_.length;C++){const[T,F]=_[C-1],[I,D]=_[C],R=Math.PI/8,N=(F+D)*.5,V=I-T,E=Math.hypot(V,D-F),K=new ne(D/Math.cos(R),F/Math.cos(R),V,8,1,!0).rotateY(R);o(K,0,T+V/2,0,C%2?[5671805,1]:[5014134,1]);for(let q=0;q<8;q++){const X=q*2*R,O=(ae,ie,de,he,we,qe,Re)=>{const Dt=Math.atan2(D-F,V),Pn=N+ie*Math.sin(Dt)+de*Math.cos(Dt);o(new fe(he,we,qe).rotateX(Dt),Math.sin(X)*Pn+Math.cos(X)*ae,T+V/2+ie*Math.cos(Dt)-de*Math.sin(Dt),Math.cos(X)*Pn-Math.sin(X)*ae,Re,X)},$=N*2*Math.tan(R);if(O(0,-E*.5,.025,F*2*Math.tan(R),.104,.094,rt),C<9){const ae=new fe(.098,Math.hypot(V,(D-F)/Math.cos(R)),.128),ie=X+R;o(ae.rotateX(Math.atan2((D-F)/Math.cos(R),V)),Math.sin(ie)*N/Math.cos(R),T+V*.5,Math.cos(ie)*N/Math.cos(R),rt,ie)}if(C>1&&C<7){O(0,0,.026,$*.79,E*.77,.064,ca),O(0,0,.059,$*.713,E*.658,.039,C===3&&q%2?Do:[5869440,1]);for(const ae of[-1,1])O(ae*$*.397,0,.077,.089,E*.83,.139,rt),O(0,ae*E*.383,.081,$*.8,.083,.15,rt)}}}i(0,52.12,0,.155,.091,rt,.08,8);const L=n(190.34,361.61,!0);L.rotation.y=.057,L.onBeforeRender=li}function hu(e){let t=0,o=1,n=0;for(const[s,l]of e)for(const[f,c]of e){const u=Math.hypot(f-s,c-l);u>t&&(t=u,o=(f-s)/u,n=(c-l)/u)}const a=e.map(([s,l])=>[s*o+l*n,l*o-s*n]),i=[...new Set(a.map(s=>s[0]))].sort((s,l)=>s-l),r=[];for(let s=1;s<i.length;s++){const l=i[s-1],f=i[s],c=(l+f)/2;if(f-l<1e-7)continue;const u=[];a.forEach(([h,p],m)=>{const[v,y]=a[(m+1)%a.length];h<c!=v<c&&u.push(g=>p+(y-p)*(g-h)/(v-h))}),u.sort((h,p)=>h(c)-p(c));const d=Math.ceil((f-l)/2.5);for(let h=0;h<u.length;h+=2){let p=function(v){const y=u[h](v),g=u[h+1](v);return[y,g].map(x=>[v*o-x*n,v*n+x*o,v-i[0],x-y,g-x])},m=p(l);for(let v=1;v<=d;v++){const y=p(l+(f-l)*v/d);r.push([...m,...y]),m=y}}}return r}function uu(e,t,o){let n=!1;for(let a=0;a<e.length;a++){const[i,r]=e[a],[s,l]=e[(a+1)%e.length];r>o!=l>o&&t<i+(o-r)*(s-i)/(l-r)&&(n=!n)}return n}const el=[],Of=.18;function d0(e,t){return el.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&uu(o,e,t))?Of-.074:0}const pu=new Q({uniforms:{daylight:W,...ve,...Ko,...Z1,grain:Bf},side:$e,vertexShader:`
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
    ${Me}
    ${be}
    uniform sampler2D grain;
    ${K1}
    ${W1}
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
    }`});function mu(e,t){for(const o of t){let i=function([f,c,u,d,h],p){n.push(f,J(f,c)+Of-(p===1?.46:0),c),a.push(u,d,h,p)},r=function(f,c){i(f,2),i(c,2),i(c,1),i(f,2),i(c,1),i(f,1)};const n=[],a=[];for(const[f,c,u,d]of hu(o)){for(const h of[f,c,u,u,c,d])i(h,0);r(f,u),r(c,d)}const s=new se;s.setAttribute("position",new Z(n,3)),s.setAttribute("profile",new Z(a,4));const l=new ye(s,pu);l.visible=!1,el.push({mesh:l,p:o}),e.add(l)}}function vu(e,t,o){for(const{mesh:n,p:a}of el)n.visible=Bt(o,650,n.visible,65)&&(a[0][0]-e)**2+(a[0][1]-t)**2<(n.visible?930:850)**2}const Bo=64,Xf={value:null},Hf={value:!1};let Bc=!1;function gu(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Ro=[];const Eo=new Array(Bo);let tl=[],h0=1/0,Wc=1/0,kt,Ci,Ie,Yf,Zf,r1,Kf,Qf;const Vn=new ko,xu=new Ce;function Nn(e,t,o=!1){const n=new ot(new Float32Array(t*2),2);e.setAttribute("kind",n);const a=new Q({uniforms:{daylight:W,...zn,...Za,...ve,labels:{value:Ci},board:Xf,printed:Hf},transparent:o,depthWrite:!o,side:$e,forceSinglePass:!0,vertexShader:`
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
    ${Me}
    ${be}
    ${Ui}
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
    }`}),i=new Ae(e,a,t);return i.setColorAt(0,new Ce),i.count=0,i.visible=!1,o||i.layers.enable(1),i.frustumCulled=!1,kt.add(i),i}function yu(e){kt=new Po,e.add(kt);const t=document.createElement("canvas");t.width=t.height=1024,Ie=t.getContext("2d",{alpha:!1}),Ci=new Gt(t),Ci.anisotropy=4,Yf=Nn(new fe,Bo*90),Zf=Nn(new ne(.5,.5,1,10),Bo*8),r1=Nn(new xe,Bo*3,!0),Kf=Nn(new xe,Bo*6),Qf=Nn(new xe().rotateX(-Math.PI/2),Bo*2,!0),Promise.all([Te("/islands.json").then(o=>o.json()),af()]).then(([o])=>{mu(e,o),h0=1/0}).catch(o=>console.warn("Platform detail unavailable",o)),Te("/stops.json").then(o=>o.json()).then(o=>{tl=o,h0=1/0}).catch(o=>console.warn("Stop detail unavailable",o))}function wu(e,[,,,t,o,n,a]){const i=e%8*128,r=(e>>3)*128;Ie.save(),Ie.translate(i,r),Ie.fillStyle="#faf9ed",Ie.fillRect(0,0,128,64),Ie.fillStyle=t&1?"#007d59":"#007ac4",Ie.fillRect(0,0,128,21),Ie.fillStyle="white",Ie.font="bold 14px Arial",Ie.fillText("HSL",6,16),Ie.fillText(o,73,16,50),Ie.fillStyle="#132b39",Ie.font="bold 13px Arial",Ie.fillText(n,5,36,117),Ie.font="bold 18px Arial",Ie.fillText(a,5,56,117),Ie.fillStyle="#000",Ie.fillRect(0,64,128,64),Ie.fillStyle="#fff",Ie.font="bold 17px monospace",Ie.fillText(n,6,89,116),Ie.font="bold 22px monospace",Ie.fillText(a,6,115,116),Ie.restore()}function bu(e,t){const[o,n,a,i,,,,r,s]=e,l=Math.cos(a),f=Math.sin(a);let c=o,u=n,d=J(o,n)+d0(o,n);const h=2118217,p=6719361,m=15132119,v=1582890;function y(b,M,k,P,A,z,S,_,L=0,C=0){const T=b.count++;Vn.position.set(c+M*l-P*f,d+k,u+M*f+P*l),Vn.rotation.set(0,-a+C,0),Vn.scale.set(A,z,S),Vn.updateMatrix(),b.setMatrixAt(T,Vn.matrix),b.setColorAt(T,xu.set(_).convertLinearToSRGB()),b.geometry.attributes.kind.setXY(T,L,L===4&&C!==0?-1:t)}const g=(...b)=>y(Yf,...b),x=(b,M,k,P,A,z)=>y(Zf,b,M,k,P*2,A,P*2,z),w=(b,M,k,P,A,z,S=Math.PI)=>y(Kf,b,M,k,P,A,1,m,z,S);x(0,1.52,0,.052,3.54,9674657),x(0,.29,0,.076,.75,5857378),x(0,3.31,0,.071,.084,h),g(0,2.95,0,.092,.535,.72,h),g(0,3.31,0,.091,.171,.72,i&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(g(0,1.56,0,.28,.515,.14,h),g(0,1.56,-.075,.248,.476,.017,m),i&16&&(x(.25,.68,.18,.174,.61,h),x(.25,1,.18,.187,.055,p),x(.25,1.027,.18,.141,.009,v),x(.25,.498,.18,.176,.039,p)),!!(i&2)){c=r,u=s,d=J(r,s)+d0(r,s),g(0,-.106,0,4.14,.36,1.36,9012606,9),g(0,2.528,0,4.18,.111,1.42,h),g(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])g(0,2.567,b,4.21,.021,.058,p);g(0,2.619,0,3.96,.053,1.21,p),g(0,2.515,-.722,4.19,.046,.026,p);for(const b of[-1.935,-.645,.645,1.935])g(b,1.276,.586,.068,2.404,.076,h),g(b,.183,.586,.093,.142,.093,p),g(b,2.421,0,.069,.083,1.35,h);for(const b of[-1,1]){const M=b*1.94;g(M,1.3,-.596,.061,2.41,.063,h);for(const k of[-.529,.519])for(const P of[.309,.937,2.239])g(M,P,k,.041,.092,.081,9674657),g(M,P,k,.052,.026,.026,4477522);y(r1,M,1.324,0,1.121,2.14,1,m,4,Math.PI/2)}y(r1,0,1.324,.586,3.81,2.14,1,m,4),g(0,.248,.585,3.9,.05,.058,h);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])g(b,.937,.586,.084,.093,.043,11119528);if(g(0,2.441,-.28,3.34,.033,.104,16772035,1),g(0,2.37,-.742,1.76,.309,.065,h),w(0,2.368,-.779,1.69,.27,8),gu(r,s)&&(!Bc&&typeof Image<"u"&&(Bc=!0,ea("/stop-map.webp",!0,b=>{Xf.value=b,Hf.value=!0})),w(-1.28,1.422,.573,.718,1.077,6,0)),g(-1.28,1.422,.51,.787,1.14,.116,h),g(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),i&8&&(g(1.11,2.129,-.581,1.44,.392,.11,v),w(1.11,2.129,-.644,1.339,.348,3),g(1.11,2.365,-.581,.094,.291,.094,h)),i&4){for(const b of[-.372,1.27])g(b,.306,.23,.087,.45,.315,h),g(b,.679,.45,.069,.573,.052,h);for(let b=0;b<4;b++)g(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)g(.46,.744+b*.085,.42,2.36,.068,.054,2516309);g(.46,.64,.233,.038,.22,.33,h)}y(Qf,0,.079,0,4.13,1,1.33,v,5)}}function Mu(e,t,o,n,a,i){return!tl.length||!kt||kt.visible?!1:(Jf(n,a,i,!0),e.initTexture(Ci),ff(e,t,o,kt),!0)}function Jf(e,t,o,n=!1){if(!kt)return;vu(e,t,o);const a=Bt(o,540,kt.visible,55);if(kt.visible!==a&&Jo(),kt.visible=a,!kt.visible&&!n)return;const i=Math.hypot(h0-e,Wc-t);if(!n&&j0()&&i<245)return;if(i<68){jc(Ro,e,t,o,Eo);return}h0=e,Wc=t,Ro=tl.filter(([c,u])=>(c-e)**2+(u-t)**2<540**2).sort((c,u)=>(c[0]-e)**2+(c[1]-t)**2-(u[0]-e)**2-(u[1]-t)**2).slice(0,Bo);const r=new Set(Ro),s=Ro.filter(c=>!Eo.includes(c));let l=!1;for(let c=0;c<Bo;c++)r.has(Eo[c])||(Eo[c]=s.pop(),Eo[c]&&(wu(c,Eo[c]),l=!0));jc(Ro,e,t,o,Eo);const f=[];for(const[,,c,u,,,,d,h]of Ro){if(!(u&2))continue;const p=Math.cos(c),m=Math.sin(c),v=J(d,h)+d0(d,h);for(const y of[-1,1]){f.push(Ho(d-.586*m,h+.586*p,-m*y,p*y,3.81,v+.254,v+2.394,.83));for(const g of[-1,1])f.push(Ho(d+1.94*p*g,h+1.94*m*g,p*y,m*y,1.121,v+.254,v+2.394,.76))}}gi(kt,f),bh(Ro,(c,u)=>J(c,u)+d0(c,u));for(const c of kt.children)c.count=0;for(const c of Ro)bu(c,Eo.indexOf(c));Jo(),l&&(Ci.needsUpdate=!0);for(const c of kt.children)c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.geometry.attributes.kind.needsUpdate=!0}const Ws=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],zu=Ws.length*5;function ku(e){const t=e%zu/5,o=Math.floor(t),n=t-o,a=f=>Ws[(o+f+Ws.length)%Ws.length],i=a(-1),r=a(0),s=a(1),l=a(2);return r.map((f,c)=>f+.5*n*(s[c]-i[c]+n*(2*i[c]-5*f+4*s[c]-l[c]+n*(3*(f-s[c])+l[c]-i[c]))))}function $c(e,t,o,n,a,i,r){const s=2*Math.tan(r*Math.PI/360)/n,l=(e-o/2)*s,f=(t-n/2)*s,c=Math.max(.15,Math.sin(i)+f*Math.cos(i)),u=l*Math.sin(i)/c,d=f/c;return[u*Math.cos(a)+d*Math.sin(a),d*Math.cos(a)-u*Math.sin(a)]}function Su(e){let t=-1/0,o;return n=>{const a=n.timeStamp-t;if(t=n.timeStamp,n.ctrlKey)o="pinch";else if(n.altKey)o="orbit";else if(a>140||!o||o==="pinch"){const i=n.deltaMode!==0||!n.deltaX&&Math.abs(n.deltaY)>=100&&(n.deltaY%100===0||n.deltaY%120===0);o=e&&!i?"pan":"wheel"}return o}}function Au(e,t,o,n){const a=t.clientX-e.clientX,i=t.clientY-e.clientY,r=n.clientX-o.clientX,s=n.clientY-o.clientY,l=Math.hypot(a,i),f=Math.hypot(r,s);return Math.min(l,f)<2?null:{rotation:Math.atan2(a*s-i*r,a*r+i*s),scale:l/f,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+n.clientX)/2,endY:(o.clientY+n.clientY)/2}}function e3(e,t,o){let n=-1/0;for(let a=-2;a<=2;a+=2)for(let i=-2;i<=2;i+=2){const r=o(e+a,t+i,!1);r&&(n=Math.max(n,r+5))}return n}function Pu(e,t,o,n,a){let i=e.x,r=e.z;const s=t-i,l=o-r,f=Math.ceil(Math.max(Math.abs(s),Math.abs(l))/.75);if(!f||f>256)return null;const c=e.y+.001,u=(m,v)=>e3(m,v,n)<=c&&(!a||a(m,v)<=c);if(!u(i,r))return null;const d=s/f,h=l/f;let p=!1;for(let m=0;m<f;m++){if(u(i+d,r+h)){i+=d,r+=h;continue}if(p=!0,d&&u(i+d,r))i+=d;else if(h&&u(i,r+h))r+=h;else break}return p?{x:i,z:r}:null}function Cu(e,t,o,n,a,i,r,s,l,f=()=>0){if(a>600)return{angle:n,range:a,lift:0};const c=Math.sin(o),u=Math.cos(o);let d=n;if(i)for(let w=4;w<a*Math.cos(n);w+=1.5){const b=e+c*w,M=t+u*w,k=f(b,M);k>0&&(d=Math.max(d,Math.min(Math.atan2(k+.12,w),Math.acos(w/a))));const P=r(b,M);P&&(d=Math.max(d,Math.min(Math.atan2(P+3,w),Math.acos(w/a))))}const h=Math.exp(-l*4);i&&(d=Math.max(d,(s.orbit??s.angle)*h+n*(1-h)));const p=a*Math.cos(d),m=e+c*p,v=t+u*p,y=Math.max(0,e3(m,v,r),f(m,v)+1.4),g=a*Math.sin(d),x=Math.max(0,y-g,s.lift*h);return{orbit:d,angle:Math.atan2(g+x,p),range:Math.hypot(g+x,p),lift:x}}function Tu(e,t,o,n,a){const i=a?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let r=1/0,s=e;for(const l of i){const f=e+l,c=Math.sin(f),u=Math.cos(f);let h=(1-Math.cos(f-t))*4+Math.abs(l-.095)*.39;if(a){for(let p=4;p<=o+1.5;p+=1.5)if(a(c*p,u*p)){h+=90+(o-p);break}}for(let p=0;p<n.length;p+=3){const m=n[p],v=n[p+1],y=n[p+2],g=m*c+v*u;if(g<1||g>o+y)continue;const x=Math.abs(u*m-c*v),w=y<.15?Math.min(4,1.3+.44*(o-g)):1.07*y+.79,b=Math.max(0,w-x);h+=b**2*Math.min(1,g/12)}h<r&&(r=h,s=f)}return s}function ol(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function al(e,t,o,n){if(!e)return 0;const a=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(n-90)/120));return Math.min(.82*n,e.height)*(1-a*a*(3-2*a))}function Iu(e,t,o,n,a){const i=t-e.x,r=n-e.z,s=o-e.y,l=Math.hypot(i,r);if(l<9)return!1;const f=1.6/l;let c=!1;for(let u=3/l;u<1-3/l;u+=f){const d=a(e.x+i*u,e.z+r*u)>e.y+s*u+1;if(d&&c)return!0;c=d}return!1}function _u(e,t,o,n,a,i=0){const r=-Math.sin(e),s=-Math.cos(e),l=n/2,f=s*l*l/t;if(r<.2||t<=l+a)return-f;const c=p=>Math.atan2((l+i)*r+p*s,t-(l+i)*s+p*r),u=Math.max(c(-a/2),c(a/2)),d=Math.atan(.84*o*Math.tan(Math.PI/8)),h=Math.tan(Math.max(0,u-d));return-Math.max(f,Math.min(l,t*h/Math.max(.01,r+s*h)))}function Lu(e){let t=0,o,n;function a(){t&&e(Math.exp(t),o,n),t=0}return{flush:a,push(i,r,s,l){Number.isFinite(i)&&(o=r,n=s,t=Math.max(Math.log(5.5/l),Math.min(Math.log(32e3/l),t+i)))},step(i){if(!t)return;const r=t*Math.exp(-Math.max(1,i)/17);if(Math.abs(r)<15e-5)return a();e(Math.exp(t-r),o,n),t=r}}}function Fu(e,t){const{width:o,height:n,signature:a}=t,i=new DataView(e);if(i.getUint32(0,!0)!==o||i.getUint32(4,!0)!==n||i.getUint32(8,!0)!==a||e.byteLength!==12+2*o*n)throw Error("Lightmap and train geometry differ");const r=new eo(new Uint8Array(e,12),o,n,I2);return r.minFilter=r.magFilter=At,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Du(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function n(){if(!(o||!e)){o=!0;try{const a=await Te("/carriage-light.bin");if(!a.ok)throw Error("Train lightmap unavailable");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=Fu(i,e);await Mt(),t.carriageLight.value=r,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:n}}const $t=75.2;function Ru(e,t,o){var f;if(e.mode!=="train"||e.x<12||e.x>205||e.z<0||e.z>348)return;let n,a=1/0;for(const c of t){const u=c.x-e.x,d=c.z-e.z,h=u*c.ux+d*c.uz,p=Math.hypot(u-c.ux*Math.max(0,h),d-c.uz*Math.max(0,h)),m=p-(o===c?2:0);p>15||m>=a||(a=m,n={t:c,along:h})}if(!n)return;const{t:i,along:r}=n,s=Math.max((((f=i.stop)==null?void 0:f.tail)??0)+$t/2+1,r);e.x=i.x-i.ux*s,e.z=i.z-i.uz*s;const l=Math.atan2(i.ux,-i.uz)*180/Math.PI;return e.angle=Math.cos((e.angle-l)*Math.PI/180)<0?l+180:l,i}const Gc=["#375675","#af6441","#244955","#8e3542","#495058","#a59173","#3b384b","#657752","#936886","#202939"],Eu=["#d19876","#ebb690","#ad7254","#814d38","#d9a288","#edbf9f"],ju=["#211a18","#53362b","#b79663","#342320","#997043","#aaa49e"];function Wo(e,t,o,n=!1){const a=[],i=[],r=[];for(let f=0;f<e.length;f++)for(let c=0;c<t;c++){const u=c*2*Math.PI/t;if(a.push(...o(e[f],Math.sin(u),Math.cos(u),c)),r.push(c/t,f/(e.length-1)),!f)continue;const d=f*t+c,h=f*t+(c+1)%t;i.push(d-t,h-t,d,h-t,h,d)}const s=(e.length-1)*t;for(let f=1;f<t-1;f++)n||i.push(0,f+1,f),i.push(s,s+f,s+f+1);const l=new se;return l.setAttribute("position",new Z(a,3)),l.setAttribute("uv",new Z(r,2)),l.setIndex(i),l.computeVertexNormals(),l}function Uu(e,t,o,n){function a(f,c){const u=f.map(([h,p,m])=>new U(o*h,p,m)),d=u.map((h,p)=>{const m=u[Math.min(u.length-1,p+1)].clone().sub(u[Math.max(0,p-1)]).normalize(),v=new U().crossVectors(c,m).normalize(),y=new U().crossVectors(m,v).normalize();return{p:h,a:y,b:v,r:f[p][3]}});e(Wo(d,5,({p:h,a:p,b:m,r:v},y,g)=>h.clone().addScaledVector(p,v*y).addScaledVector(m,v*g).toArray()),t,26)}const i=n?[[.216,.422,.243,.029,.026],[.231,.439,.28,.039,.023],[.241,.444,.324,.044,.023],[.245,.439,.35,.041,.018],[.245,.433,.36,.033,.011]]:[[.191,.315,.333,.028,.026],[.202,.325,.364,.034,.033],[.213,.33,.392,.032,.042],[.218,.327,.416,.023,.04],[.212,.32,.428,.016,.034]];e(Wo(i,8,([f,c,u,d,h],p,m)=>[o*f+d*p,c-h*m,u]),t,26);for(let f=0;f<4;f++){const c=f-1.5,u=f===3?.0092:.0108;if(n){const d=.244+c*.0208,h=[.005,.009,.006,-.003][f];a([[d,.444,.34,u],[d,.433,.37+h,u],[d,.413,.382+h,u*.9],[d,.394,.371+h,u*.74]],new U(1,0,0))}else{const d=.324-c*.014,h=.417-c*.0154;a([[.219,d+.004,h-.012,u],[.207,d-.012,h+.018,u],[.179,d-.018,h+.021,u*.92],[.165,d-.01,h+.007,u*.72]],new U(0,.675,.738))}}a(n?[[.216,.434,.29,.016],[.196,.427,.314,.015],[.187,.411,.332,.013],[.189,.394,.342,.01]]:[[.193,.342,.368,.017],[.17,.348,.383,.016],[.162,.343,.408,.013],[.168,.348,.436,.009]],new U(0,1,0));const[r,s,l]=i[0];e(Wo([[l-.011,.036],[l+.011,.033]],6,([f,c],u,d)=>[r*o+c*u,s-c*d,f]),"#a3b8c5",15)}function u0(e,t,o,n,a,i,r=!1,s=!1,l=!1){let f=Math.imul(i+1,2654435761)>>>0;function c(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}const u=z=>z[Math.floor(c()*z.length)],d=r?"#213652":u(Gc),h=u(Eu),p=u(ju),m=!r&&c()<.32,v=!r&&c()<.32,y=r?1:.966+c()*.085,g=r&&s?1.03:.905+.095*c(),x=r?.038:m?.095:c()*.055,w=r?0:(c()-.5)*(m?.18:1.04),b=a===-1?Math.PI:0;function M(z,S,_=15){z.scale(g,y,1),b&&z.rotateY(b),e(z,t,o,n,S,_)}function k(z,S){M(Wo(z,8,([_,L,C,T],F,I)=>[F*L,_,T+C*I]),S)}k([[-.001,.154,.124,-.026],[.229,.142,.118,-.037+x*.34],[.448,.16,.127,-.02+x*.7],[.552,.174,.103,-.026+x*.87],[.598,.089,.084,-.014+x]],d),r&&s?k([[.545,.092,.084,.014],[.607,.082,.098,.023],[.644,.072,.087,.026]],"#92b1cd"):k([[.554,.109,.098,x-.018],[.594,.119,.108,x-.013],[.636,.081,.079,x-.018]],r?"#a5c1d9":u(Gc));const P=m?.35:r?.025:c()*.13-.055,A=(z,S,_=15)=>{if(s&&_===22){const L=z.attributes.position,C=new ze(new Float32Array(L.count*3),3);for(let T=0;T<L.count;T++)C.setXYZ(T,L.getX(T),L.getY(T)+.884,L.getZ(T));z.setAttribute("portrait",C)}if(r&&s)for(let L=0;L<z.attributes.uv.count;L++)z.attributes.uv.setXY(L,200,0);z.translate(0,-.651,0).rotateX(P).rotateY(w).translate(0,r&&s?.632:.651,x-.009),M(z,S,s?_:15)};if(r&&s){let z=function(L,C,T,F,I){if(I===15||I===16)return;const D={1:h,2:"#523e34",11:"#21191a",12:"#3a2a27",13:"#985b51",14:"#dbcbaf"}[I];if(L.attributes.uv||L.setAttribute("uv",new ze(new Float32Array(L.attributes.position.count*2),2)),I===1){const N=L.attributes.position;for(let V=0;V<N.count;V++){const E=Fe.smoothstep(N.getY(V),1.703,1.746);N.setXYZ(V,N.getX(V)*(1-.21*E),N.getY(V)-.016*E,N.getZ(V)*(1-.21*E)+.0042*E)}}const R=I===2?24:C!==0?25:I===1?22:23;A(L.translate(C,T-.884,F),D,R)},S=function(L,C,T,F,I,D,R){z(new $o(1,6,4).scale(F,I,D),L,C,T,R)},_=function(L,C){const T=[],F=[],I=[];L.forEach(([R,N,V,E],K)=>{T.push(N,R,E,V,R,E),F.push(0,R,1,R);const q=K*2;K&&I.push(q-2,q-1,q,q,q-1,q+1)});const D=new se;D.setAttribute("position",new Z(T,3)),D.setAttribute("uv",new Z(F,2)),D.setIndex(I),D.computeVertexNormals(),M(D,C)};Tf({add:z,oval:S,comb:l?-1:1}),_([[.355,-.01,.01,.139],[.451,-.052,.052,.145],[.538,-.08,.08,.123],[.615,-.059,.059,.125]],"#afc8da"),_([[.364,-.012,.012,.148],[.451,-.021,.021,.153],[.574,-.012,.012,.139],[.615,-.022,.022,.132]],"#0f4b76");for(const L of[-1,1]){const C=T=>T.map(([F,I,D,R])=>[F,L<0?-D:I,L<0?-I:D,R]);_(C([[.352,.006,.014,.15],[.461,.041,.094,.155],[.515,.051,.112,.139],[.532,.055,.092,.136],[.537,.056,.126,.135],[.604,.045,.076,.124]]),"#2c4664"),_(C([[.545,.039,.041,.145],[.581,.023,.076,.143],[.613,.016,.068,.135],[.644,.045,.057,.096]]),"#d0dfec")}M(new fe(.061,.026,.008).translate(-.111,.483,.121),"#d9e3ea"),M(new fe(.051,.005,.006).translate(-.111,.482,.127),"#487094")}else{A(Wo([[.586,.054,-.057,.05],[.664,.05,-.055,.052],[.678,.056,-.031,.109],[.716,.071,-.059,.115],[.748,.078,-.079,.117,.026],[.778,.08,-.088,.115,.008],[.803,.08,-.089,.121],[.848,.079,-.078,.109],[.887,.053,-.045,.078]],8,([_,L,C,T,F=0],I,D,R)=>[L*I,_,(T+C)*.5+(T-C)*.5*(D>0?Math.sqrt(D):D)+(R===0?F:0)]),h,22);const z=.906+c()*.026,S=c()<.5?1:-1;A(Wo([0,1,2,3],8,(_,L,C)=>{const T=Math.min(1,Math.max(0,C*1.29)),I=[(v?.57:.72)+(v?.26:.115)*T+L*S*.014,.849,.887,z][_],D=[v?1.09:.94,1,.77,.39][_];return[L*.094*D+S*.003*_,I,.012+D*(C>0?.127*Math.sqrt(C):C*(v?.14:.119))]},!0),p,24);for(const _ of[-1,1])A(new xe(.024,.007).rotateY(_*.41).translate(.032*_,.78,.112),"#372721",23);A(new xe(.034,.005).translate(0,.712,.116),"#895044",23)}for(const z of[-1,1]){const S=[z*.175,.274,x+.042],_=r&&s?l?[z*.216,.422,.241]:[z*.191,.315,.331]:r?l?[z*.246,.391,.307]:[z*.187,.346,.385]:m?[z*.045,.449,x+.262]:[z*.087,.146,x+.25],L=[z*.157,.525,x*.86-.009],C=[[L,.048,S,L],[L.map((D,R)=>.72*D+.28*S[R]),.056,S,L],[S,.054,_,L],[_.map((D,R)=>.2*D+.8*S[R]),.05,_,S],[_,.037,_,S]];if(M(Wo(C,s&&!r?4:5,([[D,R,N],V,E,K],q,X)=>{const O=E[1]-K[1],$=E[2]-K[2],ae=V*X/Math.hypot(O,$);return[D+q*V,R-$*ae,N+O*ae]}),d,r&&s&&!l?28:15),r&&s){Uu(M,h,z,l);continue}s&&M(Wo([[.02,.04,.078,.09],[.394,.032,.082,.084],[.379,-.377,.054,.056],[.462,-.413,.068,.035]],3,([R,N,V,E],K,q)=>[z*.093+V*K,(N-E*q*(R<.4?.75:1))/y,R-(R>.3&&R<.4?E*q:0)]),"#242d3b");const[T,F,I]=_;M((s?new jd(1):new $o(1,5,3)).scale(.036,.039,.058).rotateX(m?-.92:r?-.44:.32).translate(T,F+(m?.024:r?.009:-.01),I+.031),h,15)}m&&M(new fe(.076,.139,.014).rotateX(-.39).translate(0,.501,x+.288),"#121c27")}function qu({box:e,part:t,lo:o,hi:n,j:a,doors:i}){const r=(o+n)/2,s=n-o,l="#d4d1c9",f="#898688",c="#a7a5a0",u="#242326",d="#792635",h=(g,x,w,b,M,k,P,A=31,z=0,S=0)=>e(g,x,w,b,M,k,P,0,A,z,S);function p(g,x,w,b,M,k,P,A,z=0){w<-2&&w>-9?e(g,x,w,b,M,k,P,.032,A,z):h(g,x,w,b,M,k,P,A,z)}const m=(g,x,w,b,M,k=c)=>t(new ne(b,b,M,8,1,!0),g,x,w,k,35),v=(g,x,w,b,M,k)=>t(new xe(M,k).rotateY(g*Math.PI/2),g*x,w,b,"#344356",13);h(0,.761,r,3.15,.202,s,"#77767a",32),h(0,3.09,r,3.17,.11,s,l),h(0,2.994,r,.26,.09,s,"#b7b3aa");for(let g=o+.08;g<n-.25;g+=1.69){const x=Math.min(1.57,n-g-.06);h(0,2.944,g+x/2,.165,.04,x,"#fff2cd",36)}for(const g of[-1,1]){h(g*.337,3.007,r,.405,.07,s,l,37),h(g*1.21,2.987,r,.65,.119,s,l,31,0,-g*.235),h(g*1.508,2.922,r,.148,.35,s,l),h(g*1.546,1.228,r,.085,.735,s,l),h(g*1.495,1.549,r,.175,.064,s,c),h(g*1.59,1.108,r,.018,.76,s,"#8147af",0),h(g*1.59,1.51,r,.018,.056,s,"#ebedf4",0),h(g*1.59,2.922,r,.02,.376,s,u,0),h(g*1.59,1.592,r,.02,.11,s,u,0);for(const w of i){for(const b of[-1,1]){const M=w+b*.395;h(g*1.555,2.092,w+b*.78,.105,2.437,.111,u),h(g*1.586,1.086,M,.103,.921,.77,"#8147af",0),h(g*1.586,2.96,M,.103,.435,.77,"#8147af",0);for(const k of[-1,1])h(g*1.58,2.143,M+.339*k,.116,1.207,.11,"#8147af",0);v(g,1.618,2.144,M,.575,1.215),h(g*1.491,1.175,M,.049,.635,.773,"#747b84"),m(g*1.186,1.91,w+b*.95,.023,2.1,"#e2af39"),h(g*1.332,2.49,w+b*.95,.308,.038,.038,c,35)}h(g*1.501,2.843,w,.131,.207,1.605,l),h(g*1.496,.887,w,.19,.038,1.57,"#e8c43c"),h(g*1.608,.64,w,.074,.074,1.56,"#ffd964",0),h(g*1.621,3.265,w,.046,.069,1.6,"#98a2aa",0)}let x=o;for(const w of[...i.map(b=>b-.81),n]){const b=w-x,M=(x+w)/2,k=Math.max(1,Math.round(b/1.94));v(g,1.59,2.193,M,b,1.117),h(g*1.257,2.677,M,.506,.052,b,"#a6a4a1",39),h(g*1.007,2.679,M,.046,.069,b,c,35),h(g*1.003,2.712,M,.035,.019,b,"#6b6964",35),h(g*1.471,2.747,M,.111,.051,b,"#44413e",35),h(g*1.487,1.591,M,.11,.031,b,"#49484c",35);for(let P=0;P<=k;P++){const A=x+.079+(b-.158)*P/k;h(g*1.526,2.17,A,.155,1.184,.157,u,0),h(g*1.461,2.186,A,.079,1.203,.107,l),h(g*1.252,2.798,A,.535,.035,.038,c,35,0,g*.389),h(g*1.34,2.766,A,.044,.154,.04,c,35,0,-g*.33),h(g*1.427,2.71,A,.113,.09,.132,"#58595a",35)}x=w+1.62}h(g*1.389,4.031,r,.082,.071,s,"#ebedf4",0)}for(const g of[-1,1]){const x=r+g*(a===1||a===2?3.56:1.04),w=-g*.673;for(const b of[-.126,.126])m(w+b,2.911,x,.017,.24,c);h(w,2.607,x,.537,.502,.087,"#757776",31),h(w,2.607,x+g*.045,.514,.478,.02,"#252523",31),t(new xe(.473,.437).rotateY(g>0?0:Math.PI),w,2.607,x+g*.057,"#ffffff",43),h(w,2.607,x-g*.047,.36,.226,.018,"#4f5355",37)}for(let g=o+.08;g<n-.25;g+=1.69){h(0,2.926,g,.196,.031,.064,"#999893",35);for(const x of[-1,1])t(new xe(.215,.017).rotateX(Math.PI/2),x*.426,2.961,g,"#999893",35)}for(const g of i)for(const x of[-1,1]){const w=g+x*1.013;h(0,2.923,w,1.402,.139,.123,l),h(0,2.842,w,1.358,.027,.108,c,35),h(0,.87,w,1.31,.024,.316,"#867563",44),h(0,2.669,w,1.048,.236,.093,u);for(const b of[-.386,.386])m(b,2.89,w,.019,.283);t(new xe(.984,.181).rotateY(x>0?0:Math.PI),0,2.673,w+x*.05,"#ffffff",42);for(const b of[-1,1])h(b*1.074,1.909,w,.85,2.08,.067,"#bdb5a8",45),h(b*.662,1.91,w,.043,2.071,.083,c,35),h(b*1.187,2.293,w+x*.052,.117,.146,.039,"#f0ebdc"),h(b*1.187,2.293,w+x*.074,.083,.061,.009,"#218764")}for(const g of[o,n])if(Math.abs(g)>34)h(0,1.932,g,3.11,2.16,.114,l);else{for(const w of[-1,1])h(w*1.047,1.962,g,.997,2.187,.085,l),h(w*.55,1.917,g,.051,2.09,.091,c,35);h(0,2.935,g,1.114,.213,.129,f)}if(a){const g=o-.21;for(const x of[-1,1]){h(x*1.031,2.015,g,.898,3.373,.448,u,40);for(const w of[-1,0,1])h(x*1.49,2.025,g+w*.132,.077,3.349,.057,"#46505b",0)}h(0,.57,g,1.23,.58,.458,f),h(0,3.232,g,1.21,.86,.46,f)}const y=a===1||a===2?[-7.3,-5.95,-5.17,-3.82,-3.04,-1.69,1.69,3.04,3.82,5.17,5.95,7.3]:a===0?[-6.36,-5.01,-1.22,.13,.91,2.26]:[-2.26,-.91,-.13,1.22,5.01,6.36];for(const[g,x]of y.entries()){const w=r+x,b=g%2?-1:1;for(const[M,k]of[[-.757,1.414],[.99,.936]])h(M,1.139,w,k,.16,.41,"#373941"),h(M,1.014,w,k*.62,.303,.205,"#48484c"),h(M,1.581,w-b*.223,k,.765,.068,"#bcbabe",31,-b*.113);for(const[M,k]of[-1.23,-.76,-.29,.755,1.225].entries()){const P=100*a+g*5+M;p(k,1.25,w,.454,.102,.456,"#606073",33),p(k,1.612,w-.174*b,.457,.677,.067,"#747382",33,-b*.113),p(k,1.947,w-.157*b,.326,.263,.119,d,34,-b*.085),h(k,1.955,w-.22*b,.321,.254,.052,d,34),a===1&&g>=6&&g<=9&&h(k,1.748,w-.119*b,.358,.008,.009,"#525263",33),h(k,1.989,w-.252*b,.294,.166,.064,"#bab8b4"),(M===2||M===3)&&a===1&&t(new mi(.081,.012,7,g===7?32:14),k+(M===2?.18:-.18),1.944,w-.22*b,c,35),(P===140||P%17===2||P%23===1)&&u0((A,z,S,_,L,C)=>{const T=A.attributes.uv;for(let F=0;F<T.count;F++)T.setXY(F,P,A.attributes.position.getY(F));t(A,z,S,_,L,C===15?41:C)},k,1.304,w,b,P,!1,!0)}}}function Vu(e,t,o,n,a,i){if(a>=105||t&&t.mode!=="train")return[];const r=[];if(t&&Math.hypot(t.x-o,t.z-n)<68&&r.push(t),a>=60)return r;const s=t?-t.angle*Math.PI/180:0;let l,f,c=1/0,u=1/0;for(const d of e){if(d.mode!=="train"||d===t)continue;const h=d.x-o,p=d.z-n;if(Math.abs(h)>68||Math.abs(p)>68)continue;const m=-d.angle*Math.PI/180,v=Math.max(-$t/2,Math.min($t/2,h*Math.sin(m)+p*Math.cos(m))),y=h-v*Math.sin(m),g=p-v*Math.cos(m);let x=Math.hypot(y,g);x>(t?20:26)||(i&&t&&y*Math.cos(s)-g*Math.sin(s)<0&&(x+=6),x<c?(f=l,u=c,l=d,c=x):x<u&&(f=d,u=x))}return l&&r.push(l),f&&r.length<2&&r.push(f),r}function Nu(){const e={value:null},t={value:!1};let o,n,a=-1/0;function i(l,f,c,u,d="#e1eff9",h=470){o.font="600 "+u+"px Arial",o.fillStyle=d,o.fillText(l,f,c,h)}function r(l,f,c,u,d){o.fillStyle=d,o.fillRect(l,f,c,u)}function s(l,f,c){if(t.value=!!l,!l)return;if(!o){const y=document.createElement("canvas");y.width=512,y.height=768,o=y.getContext("2d");const g=new Gt(y);g.anisotropy=4,e.value=g}if(c-a<.25&&(n==null?void 0:n.id)===l.id)return;a=c;const u=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),d=l.mode==="train",h=d?Bu(l,f):$s(l,f),p=[l.id,l.mode,l.line,l.to,u,h].join("/");if((n==null?void 0:n.key)===p)return;if(n={key:p,id:l.id},d){r(0,0,512,768,"#edf1ee");const y="#192837",g="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,y,382),r(0,102,512,3,"#a4abb2"),h>=0){const x=Math.min(4,f.stops.length-h);r(55,153,9,83*(x-1),"#864388");for(let w=0;w<x;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),i(f.stops[h+w][2],102,b+15,45,y,396)}}else i(l.to||l.line,35,288,54,y,436);r(0,430,512,82,g),i(h>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),i(u+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const m=l.mode==="tram",v=m?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),i(l.id,354,39,23,v,136),i(l.line,18,142,87,v,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(u,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let y=0;y<32;y++)r(209+y*9,193,6,26,y*2.5<u?v:"#294451");if(r(8,264,496,45,"#253d4d"),i("PYSÄKIT",20,295,23),i("ARVIO",399,294,19,v),h>=0){const y=Math.max(0,h-1),g=Math.min(3,f.stops.length-y);r(35,345,5,(g-1)*60,v);for(let x=0;x<g;x++){const w=x+y===h,b=346+60*x;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?v:"#c6d4de",o.fill(),i(f.stops[y+x][2],69,b+11,34,w?v:"#c6d4de",416)}}else i(l.to||"—",24,419,41);r(12,524,488,232,"#060d14"),i(u,39,686,121,"#e7fcff",212),i("km/h",257,679,41,"#a6bdc5"),i(l.line,363,597,49,v,114);for(let y=0;y<48;y++)r(37+y*9,711,6,17,y*1.6667<u?v:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:s}}function $s(e,t){let o=-1,n=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[a,[i,r]]of t.stops.entries()){const s=(e.x-i)**2+(e.z-r)**2;s<n&&(n=s,o=a)}return o}function Bu(e,t){var s;if(!((s=t==null?void 0:t.stops)!=null&&s.length)||t.id!==e.id)return-1;const o=t.stops,n=o.findIndex(l=>l[2]==="Lentoasema");if(n<1||o[0][2]!==o.at(-1)[2])return $s(e,t);const a=e.to===o.at(-1)[2];if(!a&&e.to!=="Lentoasema")return $s(e,t);const i=a?n:0,r=o.slice(i,a?void 0:n+1);return i+$s(e,{id:e.id,stops:r})}function Wu(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let a=0;a<354816;a++){o[4*a+3]=255;const i=e[2*a]*256+e[2*a+1];o[4*a]=Math.round(255*(i>>10)/63),o[4*a+1]=Math.round(255*(i>>5&31)/31),o[4*a+2]=Math.round(255*(i&31)/31)}const n=new Ud(o,88,56,72);return n.format=T2,n.magFilter=n.minFilter=At,n.needsUpdate=!0,n}function $u(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function n(){if(!o){o=!0;try{const a=await Te("/"+e+"-irradiance.bin");if(!a.ok)throw Error("Missing coach light volume");const i=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=Wu(new Uint8Array(i)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:n}}const Gu=`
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
 }`,l1={timber:{value:null},hasTimber:{value:!1}};let Oc=!1;function Ou(){Oc||(Oc=!0,new _2().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=zo,e.anisotropy=4,l1.timber.value=e,l1.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const Xu=`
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
`;function Hu(e,t,o,n){if(e.x!==void 0){const a=(t-e.x)*Math.sin(n)+(o-e.z)*Math.cos(n);Math.abs(a)<4&&(e.angle=(e.angle+a/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function Yu(e,t,o,n){const a=o-e.time,i=t-e.yaw;if(e.time=o,e.yaw=t,!(a>=0&&a<.4)||n>=4)return e.steer=0;if(!a)return e.steer;const r=Math.atan2(Math.sin(i),Math.cos(i)),s=n>1e-4&&Math.abs(r)<.15?.34*Math.tanh(3.9*r/Math.max(a*1.6,n)):0;return e.steer+=(s-e.steer)*-Math.expm1(-a*6)}const jo=new L1(-19,19,19,-19,.1,70),Zu=new F1({side:$e,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let gs,Xc,Hc;const dn={deckDepth:{value:null},deckProjection:{value:new De},shipCenter:{value:new U}};function Ku(e,t,o){dn.shipCenter.value.copy(o.position);const a=o.rotation.y;if(gs&&Math.abs(Hc-a)<.009)return;if(!gs){const r=Ke()?512:1024,s=new I0(r,r,_0);s.compareFunction=P2,s.minFilter=s.magFilter=At,gs=new Kt(r,r,{format:bn,depthTexture:s}),Xc=new ye(t,Zu),dn.deckDepth.value=s}Hc=a,jo.position.set(.72,1,.54).applyAxisAngle(jo.up,-a).multiplyScalar(23),jo.position.y+=5,jo.lookAt(0,5,0),jo.updateMatrixWorld(),dn.deckProjection.value.multiplyMatrices(jo.projectionMatrix,jo.matrixWorldInverse);const i=e.getRenderTarget();try{e.setRenderTarget(gs),e.render(Xc,jo)}finally{e.setRenderTarget(i)}}const Yc=[[.29,.81,1.3],[.53,.61,1.42],[.79,.61,1.47],[1.02,.52,1.51],[1.32,.42,1.56],[1.57,.43,1.58],[1.77,.5,1.59],[2.12,.66,1.6],[2.98,1.15,1.59],[3.43,1.44,1.56],[3.71,1.63,1.5],[3.93,1.91,1.4],[4.02,2.24,1.23],[4.025,2.97,1.23]];function Qu(e=!0){const t=[],o=[],n=[],a=e?[-1,-.999,-.975,-.935,-.87,-.76,-.55,-.26,0,.26,.55,.76,.87,.935,.975,.999,1]:[-1,-.94,-.76,0,.76,.94,1];for(const[r,s,l]of e?Yc:Yc.filter((f,c)=>c%2===0||c===13))for(const f of a){const c=Math.abs(f),u=c===1?3.04:s+.24*c*c+Math.pow(c,12)*Math.min(.62,(3-s)*.6),d=t.length/3,h=d-a.length;t.push(f*l,r,-u),o.push(.5+.5*f,(r-.29)/3.735),h>0&&f!==-1&&n.push(h-1,h,d,h-1,d,d-1)}const i=new se;return i.setAttribute("position",new Z(t,3)),i.setAttribute("uv",new Z(o,2)),i.setIndex(n),i.computeVertexNormals(),i}function Ju(e){e.scale(.768,.768);const t=e.createLinearGradient(0,0,0,1200);for(const[r,s]of[[0,"#d4d7de"],[.09,"#f6fbff"],[.46,"#edf3fc"],[.54,"#e0e1ec"],[.55,"#894cbe"],[.72,"#753aa7"],[.86,"#5b278c"],[.864,"#363746"],[1,"#191f2c"]])t.addColorStop(r,s);e.fillStyle=t,e.fillRect(0,0,1e3,1200);function o(r,s,l,f=4){const c=new Path2D(r);return e.fillStyle=s,e.fill(c),l&&(e.lineWidth=f,e.strokeStyle=l,e.stroke(c)),c}function n(r,s,l,f,c,u){e.beginPath(),e.roundRect(r,s,l,f,c),e.fillStyle=u,e.fill()}o("M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z","#0b111c","#384250",7);const i=o("M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z","#2d4356","#445363",5);e.save(),e.clip(i),e.globalCompositeOperation="copy",e.fillStyle="rgba(39,57,76,0.706)",e.fillRect(90,180,820,490),e.restore(),n(262,109,476,97,10,"#101a23");for(const r of[278,624])o("M "+r+" 623 l -40 -224 l 8 -1 l 45 226 Z","#0a111c"),n(r-49,307,12,199,5,"#0b1220");e.font="bold 34px Arial",e.textAlign="center",e.fillStyle="#ece7fa",e.fillText("HSL  HRT",500,755),n(345,855,310,302,47,"#202433"),n(368,875,264,224,31,"#080f17");for(const r of[-1,1]){e.save(),e.translate(500,0),e.scale(r,1),o("M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z","#e6ebf0"),o("M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z","#171923","#474557",6);for(const[s,l,f]of[[295,839,32],[386,807,41]])for(const[c,u]of[[1,"#808491"],[.84,"#222433"],[.68,"#c6cdd6"]])e.beginPath(),e.arc(s,l,f*c,0,Math.PI*2),e.fillStyle=u,e.fill();n(281,986,134,25,9,"#101721");for(let s=0;s<4;s++)n(250,1074+s*16,167,6,2,"#111823");e.restore()}}function ep({box:e,part:t,near:o,open:n=!1}){const a="#ebedf4",i="#8147af",r="#202533",s="#193047",l="#a9b0ba",f=$t/2,c=$t/4;for(const u of[-1,1]){const d=Qu(o);u<0&&d.rotateY(Math.PI),t(d,0,0,u*f,a,8),e(0,.92,u*(f-.47),.46,.32,.76,r),e(0,.94,u*(f-.085),.49,.38,.16,"#424550");for(const h of[-1,1]){const p=new ne(.098,.096,.065,12).rotateX(Math.PI/2);t(p,h*.89,1.415,u*(f-.46),u>0?"#ff2521":"#fff7d4",2),o&&(e(h*1.573,2.66,u*(f-2.58),.046,1.01,.81,s,0,1),e(h*1.566,1.24,u*(f-2.38),.044,.88,1.18,i),e(h*.163,1.08,u*(f-.036),.098,.091,.07,"#ccc9bb"))}}for(let u=0;u<4;u++){let v=function(y,g,x,w,b=0){e(0,y,p,g,x,m,w,0,b)};const d=-f+u*c+(u===0?2.91:.21),h=-f+(u+1)*c-(u===3?2.91:.21),p=(h+d)/2,m=h-d;if(v(.507,2.92,.454,r),n){const y=u===0?[d+4.85,h-2.6]:u===3?[d+2.6,h-4.85]:[p];qu({box:e,part:t,lo:d,hi:h,j:u,doors:y}),v(3.35,3.18,.48,a),v(3.64,3.1,.1,i),v(3.83,2.87,.28,l);for(const g of[-1,1])e(g*1.432,3.846,p,.31,.375,m,a,0,0,0,g*.31)}else{if(v(1.11,3.15,.76,i),v(1.58,3.18,.18,a),v(2.39,3.2,1.44,s,o?5:1),v(3.35,3.18,.48,a),v(3.64,3.1,.1,i),v(3.83,2.87,.28,l),u){const y=d-.21;if(e(0,2.02,y,2.95,3.35,.49,r),o)for(const g of[-.14,0,.14])e(0,2.04,y+g,3.055,3.39,.06,"#46505b")}for(const y of[-1,1]){if(e(y*1.432,3.846,p,.31,.375,m,a,0,0,0,y*.31),!o)continue;const g=u===0?[d+4.85,h-2.6]:u===3?[d+2.6,h-4.85]:[p];for(const x of g){e(y*1.593,1.92,x,.038,2.59,1.62,r);for(const w of[-1,1])e(y*1.615,1.916,x+w*.395,.02,2.51,.755,i),e(y*1.629,2.267,x+w*.395,.014,1.55,.563,s,0,5);e(y*1.608,.64,x,.074,.074,1.56,"#ffd964"),e(y*1.621,3.265,x,.046,.069,1.6,"#98a2aa")}for(let x=d+.23;x<h;x+=1.72)g.some(w=>Math.abs(w-x)<.95)||e(y*1.604,2.39,x,.017,1.44,.125,r);for(const x of[1.73,3.055])e(y*1.6,x,p,.014,.132,m,r);e(y*1.39,4.031,p,.082,.071,m,a)}}for(const y of[-1,1]){const g=p+y*(m*.27);if(e(0,4.058,g,2.38,.22,3.21,"#818995"),!!o){if(e(0,4.2,g,2.26,.17,3.08,"#bdc5cc"),u<2==y<0){for(const x of[-1,1])e(.49*x,4.323,g,.942,.085,2.77,"#99a3b0"),e(.49*x,4.373,g,.748,.018,2.42,"#aeb5bd");e(0,4.3,g+1.32,2.04,.062,.1,r)}else t(new xe(1.9,2.69).rotateX(-Math.PI/2),0,4.295,g,a,4);for(const x of[-1,1])e(x*1.02,4.31,g,.075,.05,2.95,a)}}o&&e(0,3.993,p,1.86,.05,m-.15,"#7a8391")}if(tp(e,t,o),!!o)for(const u of[-f+3.06,-c,0,c,f-3.06]){e(0,.453,u,2.67,.49,3.65,r);for(const d of[-1,1])for(const h of[-1,1])t(new ne(.407,.407,.22,9).rotateZ(Math.PI/2),h*1.28,.414,u+d*1.35,"#363b41")}}function tp(e,t,o){const n="#282c32",a="#8b9094",i="#a44232",r="#42494e";function s(l,f,c,u,d){const h=new U(...f).sub(new U(...l)),p=new fe(c,u,h.length());p.applyQuaternion(new _a().setFromUnitVectors(new U(0,0,1),h.normalize())),t(p,...l.map((m,v)=>(m+f[v])/2),d)}for(const l of[-1,1]){const f=.56*l,c=[f,4.411,-7.95],u=[f,5.02,-10.51],d=[.41*l,5.635,-8.25];if(e(f,4.344,-9,.115,.118,2.77,r),s(c,u,.081,.099,i),s(u,d,.056,.067,r),e(d[0],5.657,-8.25,.083,.086,.416,a),!o){e(f,4.13,-9,.12,.32,2.53,n);continue}for(const h of[-7.93,-10.07]){const p=[[.084,0],[.063,.043],[.121,.064],[.053,.091],[.113,.121],[.051,.15],[.107,.187],[.056,.213],[.066,.27]];t(new qd(p.map(([m,v])=>new lo(m,v)),6),f,4.026,h,"#744235"),e(f,4.035,h,.269,.05,.27,r)}for(const[h,p,m]of[c,u])t(new ne(.098,.098,.159,8).rotateZ(Math.PI/2),h,p,m,a),t(new ne(.051,.051,.041,6).rotateZ(Math.PI/2),h+l*.088,p,m,n);s([f,4.354,-9.6],[.26*l,5.021,-10.51],.037,.044,a),s([.26*l,5.021,-10.51],[.41*l,5.635,-8.25],.03,.032,a)}e(0,4.42,-7.95,1.22,.077,.091,n),e(0,5.02,-10.51,1.2,.073,.072,r),e(0,5.635,-8.25,.95,.072,.077,r);for(const l of[-8.421,-8.079]){e(0,5.724,l,1.716,.072,.067,a),e(0,5.78,l,1.69,.05,.049,n);for(const f of[-1,1])s([f*.831,5.744,l],[f*1.043,5.682,l],.05,.065,a),s([f*1.032,5.69,l],[f*1.174,5.488,l],.048,.053,r)}}function op(e,t){const o=[],n=[],a=[],i=t?[[.32,.09,.92],[.49,.28,.97],[.79,.35,1],[1.12,.34,1],[1.27,.28,1],[1.6,.245,.994],[2.25,.18,.989],[2.62,.13,.98],[2.94,.085,.967],[3.12,.057,.94]]:[[.32,.08,.92],[.43,.17,.98],[.61,.195,1],[1.2,.17,1],[2.5,.165,.996],[2.94,.15,.994],[3.12,.105,.962]],r=[-1,-.986,-.946,-.886,-.7,-.4,0,.4,.7,.886,.946,.986,1];for(const[l,f,c]of i)for(const u of r){const d=Math.max(0,(Math.abs(u)-.886)/.114),h=f+.14,p=f-h*(1-Math.sqrt(Math.max(0,1-d*d))),m=u*(e/2+.011)*c;o.push(m,l,p),n.push(.5+.499*u,(l-.32)/2.8);const v=o.length/3-1,y=v-r.length;y>0&&u!==-1&&a.push(y-1,y,v,y-1,v,v-1)}const s=new se;return s.setAttribute("position",new Z(o,3)),s.setAttribute("uv",new Z(n,2)),s.setIndex(a),s.computeVertexNormals(),s}const c1=" 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";function Zc(e,t,o){const n=String(o||"").toUpperCase(),a=i=>Math.max(0,c1.indexOf(n[i]||" "));e.setXYZW(t,a(0),a(1),a(2),a(3))}function t3(e,t){const o=t==="tram",n=768,a=896,i=[],r=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function s(A,z,S,_,...L){const C=e.createLinearGradient(A,z,S,_);return L.forEach((T,F)=>C.addColorStop(F/(L.length-1),T)),C}const l=(A,z,...S)=>s(0,A,0,A+z,...S),f=(...A)=>s(0,0,n,0,...A);function c(A,z,S,_,L,C,T,F=1){const I=new Path2D;return I.roundRect(A,z,S,_,L),u(I,C,T,F),I}function u(A,z,S,_=1){return z&&(e.fillStyle=z,e.fill(A)),S&&(e.lineWidth=_,e.strokeStyle=S,e.stroke(A)),A}function d(A,z,S,_){return u(new Path2D(A),z,S,_)}function h(A,z,S,_,L,C=700){e.fillStyle=L,e.font=C+" "+_+"px Arial, sans-serif",e.textAlign="center",e.fillText(A,z,S)}function p(A,z){c(A-4,z-4,8,8,4,"#121c27"),c(A-3,z-3,6,6,3,l(z-3,6,"#d1d6d5","#51606b")),c(A-1.6,z-.7,3.2,1.4,.4,"#29323d")}function m(A,z,S,_){e.save(),e.translate(A,z),e.scale(S,S),e.lineWidth=3.1,e.strokeStyle=_;for(let L=0;L<3;L++)e.beginPath(),e.ellipse(0,0,27,11,L*Math.PI/3,0,Math.PI*2),e.stroke();h("HSL",61,-2,25,_,800),h("HRT",61,22,25,_,800),e.restore()}function v(A,z,S,_){c(A-4,z-4,S+8,_+8,6,"#131924","#677381",1.3);const L=c(A,z,S,_,4,l(z,_,"#ca1120","#ff4644","#dc0716","#990912"));i.push(L);for(let C=A+4;C<A+S-2;C+=6)c(C,z+_*.3,3,_*.32,1,"#ffaf84")}function y(A,z,S,_){const L=e.createRadialGradient(A,z,0,A,z,S);L.addColorStop(0,_?"#91111c":"#5f6361"),L.addColorStop(.54,_?"#bd1421":"#9d9685"),L.addColorStop(.66,_?"#ff4834":"#eec483"),L.addColorStop(.82,_?"#ff1322":"#dd822b"),L.addColorStop(1,_?"#710f1e":"#4a2d21");const C=c(A-S,z-S,2*S,2*S,S,L,"#080f17",3);_&&i.push(C);for(let T=0;T<16;T++){const F=T*Math.PI/8;c(A+S*.75*Math.sin(F)-1.9,z+S*.75*Math.cos(F)-1.9,3.8,3.8,2,_?"#ff9b85":"#f2a14e")}}const g="#111922",x=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=f("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=f("#005d48","#007357","#04785a","#007354","#00553f"),M=l(590,75,"#ffe28a","#ffc239","#e9a426"),k=l(838,19,"#485563","#a2b0b9","#505a60");c(0,0,n,a,0,o?b:w),c(0,0,n,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),c(0,41,n,6,0,g),c(0,47,n,134,0,x),c(72,57,624,116,12,"#080d12","#29323a",2),c(78,64,612,102,5,"#060a0d");for(const A of[38,678])v(A,17,52,10);function P(A){c(355,A,58,22,9,"#101a23","#586572",1.7),c(374,A+1,20,20,10,"#070b13","#75818a"),c(379,A+5,9,9,5,"#29465a"),c(380,A+5,4,4,2,"#b6d2e7")}if(o){d("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",x),d("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",M,"#74541f",2);const A=d("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);r.push(A),e.save(),e.clip(A);for(const z of[86,171,500,585])c(z,421,91,157,24,"#162837","#25394a",5),c(z+7,435,77,126,17,"#192e42");for(const z of[151,602])c(z,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),c(z-8,207,27,13,4,"#15232b");for(let z=0;z<15;z++)c(67,238+z*19,634,1,0,"#67706c55");e.restore(),P(176),v(286,595,196,10);for(const z of[92,676])c(z-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),c(z-38,670,76,122,36,g,"#6e8685",2),y(z,706,29,!0),y(z,763,21,!1),c(z-28,819,56,12,5,"#a62128","#550c11",2);m(353,714,.98,"#f8f6df"),c(176,761,416,92,11,"#176249","#003f36",3),c(180,765,408,85,9,b,"#4d9881",1.5);for(const z of[200,568])p(z,779),p(z,838),c(z+9,790,25,7,3,"#183730");c(302,782,164,92,15,"#123e35","#0a2c25",3),c(315,790,138,84,12,"#142026"),c(324,801,120,59,9,l(801,59,"#455058","#12191e")),c(348,808,72,48,13,"#080f14","#677277",3),c(360,820,48,22,6,"#55626a","#292f32",3),c(0,856,n,9,0,"#e7b847"),c(0,865,n,31,0,l(865,31,"#263638","#101e21"))}else{c(0,171,n,445,0,x),c(0,606,n,52,0,w),c(0,600,n,7,0,"#232e37");const A=c(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);r.push(A),e.save(),e.clip(A);for(const z of[100,221,342,463,584])c(z,390,93,131,18,"#0e1f31","#364354",5),c(z+7,396,80,121,15,"#243a50");for(const z of[180,577])c(z,202,9,180,4,"#465059");for(let z=230;z<470;z+=18)c(83,z,602,1,0,"#7f706355");e.restore(),P(173),v(269,509,230,12),c(106,535,556,58,8,"#080f16","#24313a",2);for(let z=0;z<5;z++){const S=538+z*11;c(114,S,540,6,2,l(S,6,"#5b6870","#26313a","#151f28"))}for(const z of[205,381,558])c(z,536,5,55,1,"#151f27");c(105,620,558,186,8,"#9ca8af","#68747e",2),c(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const z of[129,639])p(z,644),p(z,786),c(z-8,710,16,30,3,"#56616a"),c(z-5,711,10,24,2,"#bec8cd");m(328,683,1.34,"#007fc5"),d("M463 705H492Q508 705 508 689V685",null,"#1488be",6),c(494,661,28,25,8,"#1488be");for(const z of[500,511])c(z,649,5,16,2,"#1488be");for(const z of[62,706])c(z-35,584,70,222,31,"#151c25","#384a53",3),c(z-29,591,58,207,27,"#35111a"),y(z,623,25,!0),y(z,682,22,!1),c(z-21,715,42,18,6,"#b8c5cb","#51565b",2),v(z-22,746,44,37);c(0,809,n,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),c(0,870,n,26,0,l(870,26,"#253341","#111821"));for(const z of[59,709])c(z-34,831,68,16,5,"#b12329","#64141c",2);c(287,742,194,61,7,"#182631"),c(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),c(295,748,18,42,1,"#164f9a"),h("FIN",304,782,9,"#fff");for(const z of[323,339,355,393,409,425])c(z,758,11,22,2,"#5c6872");c(375,768,11,4,1,"#49555f"),c(253,820,262,14,5,k);for(const z of[143,229,539,625])p(z,841)}e.globalCompositeOperation="destination-out";for(const[A,z]of[[r,180],[i,100]]){e.fillStyle="rgba(0,0,0,"+(1-z/255)+")";for(const S of A)e.fill(S)}e.restore()}function ap({bus:e,w:t,end:o,open:n,paint:a,accent:i,box:r,part:s}){const l="#0d131b",f="#24282c",c="#bbc6ca",u=t*.5+.031,d=e?.877:.797,h=[0,.14,.28,.42,.56,.67,.74,d,.911,.956,.982,.996,1],p=h.slice(1).reverse().map(S=>-S).concat(h),m=e?.092:.292,v=e?.25:.476,y=e?.232:.399,g=e?.047:.079,x=S=>y-g*(S-1.31);function w(S,_){const L=Math.max(0,(Math.abs(S)-d)/(1-d)),C=Math.sqrt(Math.max(0,1-L*L));return(_-m*S*S)*C-v*(1-C)}function b(S,_,L=0,C=p){const T=[],F=[],I=[];for(const[R,[N,V,E=1]]of S.entries())for(const[K,q]of C.entries()){T.push(u*q*E,N,-w(q,V)),F.push((C.at(-1)-q)/(C.at(-1)-C[0]),R/(S.length-1));const X=T.length/3-1,O=X-C.length;K&&R&&I.push(O-1,X,O,O-1,X-1,X)}const D=new se;D.setAttribute("position",new Z(T,3)),D.setAttribute("uv",new Z(F,2)),D.setIndex(I),D.computeVertexNormals(),s(D,0,0,o,_,L)}const M=1.36,k=2.57;if(e)b([[.282,-.04,.93],[.305,.146,.973],[.345,.221,.995],[.405,.248],[.97,.25],[1.108,.239]],a),b([[1.108,.239],[1.149,.264],[1.217,.267],[M,x(M)]],l);else{b([[.242,-.21,.86],[.257,.36,.91],[.293,.49,.931],[.356,.54,.945]],l),b([[.356,.54,.945],[.49,.561,.96],[.58,.563,.97],[.786,.551,.99],[.965,.475]],a),b([[.965,.475],[1.045,.464]],i),b([[1.045,.464],[1.273,.431],[M,x(M)]],l);const S=p.filter(_=>Math.abs(_)<=.74);b([[.532,.55],[.554,.627],[.581,.655],[.758,.646],[.792,.613],[.813,.498]],f,0,S),b([[.567,.657],[.586,.659]],"#40474d",0,S);for(const _ of[-1,1])r(_*.887,.671,o-.444,.062,.235,.127,f,.025)}if(n){const S=[],_=[],L=p.filter(T=>Math.abs(T)<=d);for(const[T,F]of L.entries()){const I=F*u,D=-w(F,x(M))+.009,R=e?.17:.4,N=T*5;if(S.push(I,M-.003,D,I,1.403,D+.037,I,1.404,D+.057,I,1.39,R,I,1.16,R),T)for(let V=0;V<4;V++){const E=N-5+V;_.push(E,E+1,E+5,E+1,E+6,E+5)}}const C=new se;C.setAttribute("position",new Z(S,3)),C.setAttribute("uv",new Z(new Float32Array(S.length/3*2),2)),C.setIndex(_),C.computeVertexNormals(),s(C,0,0,o,"#26333e",15)}const P=[[M,x(M)],[k,x(k)]];b(P,"#223849",n?13:1,p.filter(S=>Math.abs(S)<=d));for(const S of[-1,1])b(P,l,0,p.filter(_=>S*_>=d)),r(S*(u-.072),1.955,o+v-.09,.147,1.31,.23,l);b([[k,x(k)],[2.98,x(2.98)]],l,12,p.filter(S=>Math.abs(S)<=d));for(const S of[-1,1])b([[k,x(k)],[2.98,x(2.98)]],l,0,p.filter(_=>S*_>=d));b([[2.98,x(2.98)],[3.026,x(2.98)-.006],[3.101,.075,.989],[3.165,-.056,.961],[3.174,-v,.91]],e?a:"#bac4ca");function A(S,_,L,C,T,F=0,I=0){const D=new pi(C,I?18:16).rotateY(Math.PI),R=D.attributes.position;for(let N=0;N<R.count;N++){let V=S+R.getX(N),E=R.getY(N);if(I&&N){const K=N<=9||N===19,q=Math.PI*(K?(N-1)%18/8:1+(N-10)/8);V=S-C*Math.cos(q),E=C*Math.sin(q)+(K?I:-I)}R.setXYZ(N,V,_+E,-w(V/u,L))}D.computeVertexNormals(),s(D,0,0,o,T,F)}function z(S,_,L,C=.012,T=0){const F=new U(...S),I=new U(..._).sub(F),D=new ne(C,C,I.length(),6,1,!0);D.applyQuaternion(new _a().setFromUnitVectors(new U(0,1,0),I.clone().normalize())),F.addScaledVector(I,.5),s(D,F.x,F.y,o+F.z,L,T)}for(const S of[-1,1]){const _=S*(e?1.014:.694);if(e)A(_,.709,.265,.133,l,0,.148),A(_,.709,.273,.114,"#edfaff",2,.148),A(_,.709,.281,.092,"#162331",0,.148),A(_,.832,.288,.079,c),A(_,.832,.295,.064,"#344354"),A(_,.832,.302,.048,"#e7f8ff",2),A(_,.594,.288,.061,"#576775"),A(_,.594,.294,.046,"#17212b"),A(_,.46,.297,.022,"#ff9b23",2),z([S*.004,.949,-.262],[S*.686,.949,-.241],c,.019),z([S*.686,.949,-.241],[S*.778,1.01,-.227],c,.019),z([S*1.17,2.77,.106],[S*1.5,2.74,-.182],f,.041),z([S*1.5,2.74,-.182],[S*1.58,2.55,-.234],l,.041),r(S*1.58,2.333,o-.232,.207,.536,.202,l,.084),r(S*1.58,2.326,o-.127,.169,.448,.022,"#64869b",.01,1);else{const F=[.34,.46,.56,.66,.74,.797,.843].map(I=>S*I).sort((I,D)=>I-D);b([[1.074,.47],[1.247,.449]],"#3d4a51",0,F),b([[1.092,.477],[1.223,.459]],"#15212c",0,F);for(const I of[_,_-S*.177])A(I,1.158,.479,.074,c),A(I,1.158,.49,.057,"#203043"),A(I,1.158,.5,.041,"#e2f5ff",2);z([S*.8,1.16,-.374],[S*.976,1.16,-.309],"#faffff",.018,2),r(S*1.254,2.738,o+.396,.142,.094,.222,i,.043),r(S*1.312,.867,o+.374,.019,.052,.109,"#ff9212",0,2)}const L=e?S*.93:S*.139-.63,C=e?S*.24:S*.104,T=F=>{const I=C+(L-C)*F,D=1.288+F*(e?.548:1.027);return[I,D,-w(I/u,x(D))-.061]};z(T(0),T(.49),f,.018),z(T(.35),T(.69),l,.013),z(T(.69),T(1),l,.013),A(C,1.287,x(1.287)+.058,.031,l)}if(n&&(e?b([[1.004,.26],[1.101,.258]],a,21,[-.88,-.8,-.71,-.64]):b([[.968,.485],[1.043,.475]],i,21,[-.117,0,.117])),e){for(const L of[-1,1])z([L*.842,.353,-.208],[L*.842,1.103,-.211],"#114372",.006),z([L*.842,.353,-.208],[0,.353,-.242],"#004e89",.007),z([L*1.14,1.198,-.206],[0,1.198,-.28],"#293542",.008);r(0,.499,o-.271,.534,.142,.019,l),r(0,.499,o-.284,.508,.113,.012,"#dae3eb"),r(.228,.499,o-.292,.056,.11,.008,"#184899");const S=new xe(.473,.19).rotateY(Math.PI),_=S.attributes.uv;for(let L=0;L<_.count;L++)_.setXY(L,(604+_.getX(L)*227)/2048,.5+(_.getY(L)-.5)*.705);s(S,0,.751,o-.261,a,20)}}function o3(e,t,o,n){return n>0?!1:e?o===0||o===5:t===0?o===0||o===3:t===1?o===1||o===4:o===2}function np({part:e,box:t,w:o,d:n,z:a,j:i,bus:r,panes:s,step:l}){const f=o/2,c="#18212b",u=r?"#fdba38":"#e6b431",d="#aeb6ba",h=(x,w,b,M,k,P,A,z=15,S=0)=>t(x,w,a+b,M,k,P,A,0,z===15?29:z,S),p=-n*.5,m=n*.5,v=.626;h(0,v-.036,0,o-.08,.072,n-.04,"#333f4d",30);for(const x of[-1,1])h(x*(f-.078),.965,0,.112,.84,n-.09,"#485767"),h(0,.965,x*(m-.078),o-.12,.84,.112,"#374552");h(0,2.733,0,o-.065,.094,n-.05,"#d4d7d2");for(const x of[-1,1]){h(.84*x,2.628,0,.49,.136,n-.16,"#b5bdbe"),h(.59*x,2.625,0,.106,.066,n-.18,"#ffeecd",16);const w=i===0?1.27:0;h(.47*x,2.368,w*.5,.034,.034,n-.28-w,u),h((f-.055)*x,1.306,0,.112,.171,n-.27,"#354554");for(const b of[-1,1])h((f-.077)*x,2.012,b*(m-.12),.162,1.567,.275,c,0)}function y(x,w,b,M,k,P,A,z=!1){const S=new fe(M,k,P);S.setIndex(Array.from(S.index.array).filter((_,L)=>L<(z?12:18)||L>=24)),e(S,x,w,a+b,A,29)}function g(x,w,b,M,k,P){const A=r?"#25568a":"#187087",z=r?"#728597":"#6c8387";h(x,P-.05,w,.414,.109,.456,A),h(x,P+.284,w-.225*M,.439,.661,.084,z,15,-.096*M),h(x,P+.292,w-.184*M,.384,.567,.062,A,17,-.096*M),h(x,P+.624,w-.253*M,.419,.087,.114,r?"#264b74":"#944438"),y(x,P+.681,w-.247*M,.279,.033,.055,d),k&&u0((S,_,L,C,T,F)=>{const I=S.attributes.uv;for(let D=0;D<I.count;D++)I.setXY(D,b,S.attributes.position.getY(D));e(S,_,L,C,T,F===15?19:F)},x,P,a+w,M,b,!1,!0)}for(let x=0;x<s;x++){const w=p+.23+(x+.5)*l;for(const b of[-1,1]){if(o3(r,i,x,b)){for(const A of[-1,1])h(-f+.24,1.602,w+A*(l*.5-.109),.041,1.954,.042,u),h(-f+.24,1.472,w+A*(l*.5-.109),.088,.142,.077,"#dc4533");h(-f+.198,2.546,w,.159,.18,l-.03,d),h(-f+.196,2.45,w,.129,.025,l-.14,"#fff4d6",16);continue}if(x===0&&i===0)continue;x%2===0&&(h(.47*b,1.602,w-.21,.037,1.966,.037,u),h(.47*b,2.345,w-.21,.073,.065,.069,c),h(.47*b,1.542,w-.21,.068,.107,.081,"#bd3431"));const k=r&&w>2?1.125:.977,P=k-.977;P>0&&h(b*(f-.51),v+P/2,w,.915,P,l-.003,"#394656");for(let A=0;A<2;A++){const z=w+(A-.5)*l*.5,S=!r&&x%3===2?1:-1,_=k+.097;y(b*(f-.51),k-.18,z,.83,.36,.276,"#253341",!0);const L=i*52+x*8+A*4+(b>0?2:0);for(let C=0;C<2;C++){const T=b*(f-.287-C*.452);g(T,z,L+C,S,((L+C)*37+3)%17<(C?4:9),_)}}}}if(!i){let P=function(z,S,_,L,C){h(z,S-.113,_,.046,.169,.054,b),h(z,S,_,L,C,.052,b,15,-.194),h(z,S+.004,_+.028,L-.03,C-.029,.009,"#46667b",16,-.194),h(z,S,_-.027,L*.58,C*.57,.034,M,15,-.194);for(let T=0;T<5;T++)h(z+.019*(T-2),S+.012,_-.046,.007,.04,.008,b,15,-.194)};const x=r?.614:0,w=p+.91,b="#202932",M="#374552",k="#526372";h(x,.986,w-.29,r?1.18:1.26,.73,1.295,b),h(x,1.98,w+.375,r?1.17:1.26,1.46,.092,M);for(const z of[-1,1])h(x+z*.511,1.958,w+.314,.037,1.458,.038,b),h(x+z*.392,2.117,w+.313,.181,.807,.039,"#26303b"),h(x+z*.394,2.115,w+.286,.15,.775,.014,"#16212a"),h(x+z*.394,1.604,w+.284,.156,.036,.033,k),h(x+z*.222,1.734,w+.177,.066,.515,.152,b),h(x+z*.305,1.499,w+.043,.098,.061,.434,b);h(x,2.446,w+.294,.535,.148,.056,b);for(let z=0;z<5;z++)h(x,2.396+.024*z,w+.259,.482,.007,.022,k);if(h(x,1.587,w+.227,.5,.819,.116,r?"#38516c":"#78363a",17),h(x,2.051,w+.186,.344,.202,.149,b),h(x,2.066,w+.102,.293,.156,.024,r?"#37526a":"#82444a",17),h(0,1.297,p+.153,o-.16,.193,.318,"#24303c"),h(x,1.409,p+.282,r?.727:1.286,.211,.37,b),h(x,1.508,p+.27,r?.78:1.333,.047,.46,M),u0(e,x,1.263,a+w,-1,r?88:17,!0,!0,!r),r){P(x-.333,1.746,p+.411,.209,.183),h(x,1.58,p+.37,.298,.078,.009,"#254559",16,-.24),h(x,1.556,p+.276,.346,.091,.171,"#171f27",15,-.24),e(new mi(.193,.018,6,24).rotateX(-.83),x,1.585,a+w-.417,c,15);const z=(S,_,L,C,T,F,I,D=27)=>h(x+S,1.585+_*Math.cos(.83)+L*Math.sin(.83),w-.417-_*Math.sin(.83)+L*Math.cos(.83),C,T,F,I,D,-.83);z(0,0,-.116,.074,.072,.191,c,15),z(0,0,0,.389,.036,.035,b),z(0,-.106,0,.051,.172,.028,b),z(0,0,.004,.116,.111,.066,M),z(0,0,.038,.108,.103,.008,b),z(0,.01,.043,.039,.009,.003,"#98a7af");for(const S of[-1,1]){z(S*.099,0,.019,.081,.042,.009,k),z(S*.099,0,.024,.077,.038,.005,c);for(const _ of[-.024,0,.024])z(S*.099+_,0,.027,.02,.031,.004,M),z(S*.099+_,.004,.029,.009,.002,.001,"#ccd6dc")}h(x-.246,1.592,w-.453,.144,.012,.014,c)}else{for(const z of[-1,1]){P(z*.381,1.645,p+.237,.292,.179),h(z*.251,1.539,w-.333,.148,.044,.259,b),h(z*.251,1.611,w-.333,.039,.151,.041,k),h(z*.251,1.665,w-.333,.112,.046,.062,b);for(let S=0;S<4;S++)h(z*(.19+.047*S),1.543,p+.389,.029,.026,.026,S===0?"#bc4435":k)}h(0,1.589,p+.317,.378,.111,.008,"#254559",16,-.155),h(0,1.583,p+.242,.419,.142,.133,b,15,-.155)}for(const z of[-1,1])h(x+z*(r?.373:.641),1.494,p+.279,.017,.106,.424,b),h(x+z*(r?.37:.638),1.551,p+.277,.009,.009,.408,k);const A=r?.333:.381;for(const z of r?[-1]:[-1,1]){const S=x+z*A,_=r?1.746:1.645,L=p+(r?.411:.237),C=r?.1045:.146;h(S,_+.089,L+.016,C*2+.008,.012,.069,"#111925",15,-.194);for(let T=0;T<5;T++){const F=S+(T-2)*.028;h(F,_-.077,L+.054,.024,.009,.008,T===0?"#329e89":"#4d5866",15,-.194)}}h(x,1.475,p+.042,r?.751:1.28,.012,.021,k);for(const z of[-1,1]){h(x+z*(r?.299:.493),1.531,p+.162,.123,.012,.141,b);for(let S=0;S<6;S++)h(x+z*(r?.299:.493),1.539,p+.108+S*.019,.108,.006,.007,k)}for(let z=0;z<8;z++)h(x+(z-3.5)*.045,1.516,p+.033,.029,.009,.061,"#101a23")}}function ip(e,t,o,n,a){const i=new Map;function r(h,p,m,v){i.has(h)||i.set(h,[]),i.get(h).push(...p,...m,...v)}const s=Math.PI*2;function l(h,p,m){return[p,h*Math.cos(m),h*Math.sin(m)]}const f=20,c=a?.114:.048,u=a?.132:.143,d=[[.533,-.204,"#242326"],[.533,.006,"#09090a"],[.523,.014,"#19191a"],[.533,.023,"#28282a"],[.533,.049,"#212125"],[.512,.093,"#393839"],[.461,.107,"#29292d"],[.348,.104,"#15161b"],[.315,.093,"#78828c"],[.311,u,"#c4cbd0"],[.283,u-.003,a?"#9aa3ae":"#414954"],[.25,c,"#929ca7"],[.121,c,"#646d77"],[.103,a?.152:.106,a?"#b8c2ca":"#414650"]];for(let h=0;h<f;h++){const p=s*h/f,m=s*(h+1)/f;for(let x=1;x<d.length;x++){const[w,b,M]=d[x-1],[k,P]=d[x],A=l(w,b,p),z=l(w,b,m),S=l(k,P,p),_=l(k,P,m);r(M,A,z,S),r(M,z,_,S)}r("#13151a",l(.533,-.204,m),l(.533,-.204,p),[-.204,0,0]);const[v,y,g]=d.at(-1);if(r(g,l(v,y,p),l(v,y,m),[y,0,0]),h<5||h>=15){const x=l(.6,.026,p),w=l(.6,.026,m),b=l(.519,.025,p),M=l(.519,.025,m);r("#0c1118",x,w,b),r("#0c1118",w,M,b);const k=l(.593,.045,p),P=l(.593,.045,m);r("#43474a",x,w,k),r("#43474a",w,P,k)}}for(let h=0;h<10;h++){const p=s*h/10,m=l(.204,c+.003,p),v=l(.145,c,p+Math.PI/10),y=(g,x,w,b,M)=>{const k=x*Math.cos(M),P=w*Math.sin(M);return[g[0]+b,g[1]+k*Math.cos(p)-P*Math.sin(p),g[2]+k*Math.sin(p)+P*Math.cos(p)]};for(let g=0;g<6;g++){const x=s*g/6,w=s*(g+1)/6,b=y(v,.025,.025,0,x),M=y(v,.025,.025,0,w),k=y(v,.018,.018,.024,x),P=y(v,.018,.018,.024,w);r("#535964",b,M,k),r("#535964",M,P,k),g>0&&g<5&&(r("#222932",y(m,.033,.044,0,0),y(m,.033,.044,0,x),y(m,.033,.044,0,w)),r("#d3d6d4",y(v,.018,.018,.024,0),k,P))}}for(const[h,p]of i){const m=new se;m.setAttribute("position",new Z(p,3)),m.setAttribute("uv",new ze(new Float32Array(2*p.length/3),2)),m.computeVertexNormals(),t<0&&m.rotateY(Math.PI);const v=h==="#0c1118"||h==="#43474a";e(m,t*o,.512,n,h,v?0:14)}}const sp=[[1,4,-2.72,22],[1,4,-2.04,8],[1,2,1.36,34],[1,1,2.67,25],[-1,3,2.7,17],[-1,3,2.03,30]];function rp(e){for(const[t,o,n,a]of sp){let s=function(l,f,c,u,d){const h=l.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,a,0);e(l,f,c,u,d,15)};const i=t*(6.82+o*1.44),r=a%2?"#424855":"#354761";u0(s,n,5.355,i,t,a);for(const l of[-1,1]){const f=n+l*.094;s(new ne(.079,.065,.388,6).rotateX(-t*Math.PI/2),f,5.406,i+t*.187,r),s(new ne(.069,.045,.432,6).rotateX(t*.09),f,5.129,i+t*.37,r),s(new fe(.106,.092,.257),f,4.899,i+t*.426,"#25252a")}}}const Ve="#e8ebe7",no="#b7c3ca",fa="#d1d9d9",Tt="#29343a",$a="#1d2428",Kc="#5d706f",xs="#244358",lp="#e44919",gr="#ffedc2";function Qc([e,t,o,n]){const a=t-n,i=o-n;return[[-a,e,-o],[a,e,-o],[t,e,-i],[t,e,i],[a,e,o],[-a,e,o],[-t,e,i],[-t,e,-i]]}function cp(e,t,o){const n=[],a=[],i=Qc(e),r=Qc(t);function s(f,c,u){n.push(...f,...c,...u),a.push(0,0,0,c[1]===t[0]?1:0,1,u[1]===t[0]?1:0)}for(let f=0;f<8;f++){const c=(f+1)%8;s(i[f],r[f],r[c]),s(i[f],r[c],i[c]),o&&s([0,t[0],0],r[c],r[f])}const l=new se;return l.setAttribute("position",new Z(n,3)),l.setAttribute("uv",new Z(a,2)),l.computeVertexNormals(),l}function fp({part:e,box:t,near:o}){const n=[-1,1];function a(r,s){for(let l=0;l<s.length;l++){const[f,c,u]=s[l];e(cp(r,c,l===s.length-1),0,0,0,f,u),r=c}}if(a([-1.5,3.35,14.4,1.8],[["#342c2b",[.12,3.91,16.3,1.68]],[$a,[.37,4.03,16.55,1.63]],["#aebabc",[.61,4.05,16.68,1.63]],[$a,[.69,4.25,16.9,1.62]],[$a,[.99,4.25,16.9,1.62]],[Tt,[1.06,4.09,16.73,1.57]],[Ve,[1.95,4.09,16.73,1.57]],[Kc,[2,4.08,16.72,1.56]]]),e(new xe(4.2,.7),0,1.51,16.745,Ve,9),a([1.98,3.69,12.76,.66],[[no,[2.19,3.69,12.76,.66]],[Ve,[2.73,3.69,12.76,.66]],[Tt,[2.81,3.69,12.76,.66]],[xs,[4.17,3.69,12.76,.66],10],[Tt,[4.26,3.69,12.76,.66]],[no,[4.47,3.69,12.76,.66]],[Tt,[4.5,4.06,14.28,.91]],[Ve,[4.82,4.06,14.28,.91]],[Kc,[4.85,4.05,14.27,.91],29]]),a([4.84,2.38,4.34,.5],[[no,[5.2,2.38,4.34,.5]],[Ve,[5.82,2.38,4.34,.5]],[xs,[6.96,2.38,4.34,.5],10],[no,[7.22,2.38,4.34,.5]],[no,[7.54,3.56,3.42,.85]],[Ve,[8.22,3.56,3.42,.85]],[Tt,[8.3,3.56,3.42,.85]],[xs,[9.55,3.81,3.67,.85],1],[Tt,[9.63,3.92,3.79,.87]],[Ve,[9.89,3.92,3.79,.87]],["#b2bdbd",[9.94,3.87,3.74,.87]]]),t(0,11.44,0,.16,3.1,.16,Ve),t(0,11.51,0,3.4,.12,.17,Ve),t(0,13.07,0,.18,.21,.18,gr,0,2),!o)return;rp(e);function i(r,s,l,f,c){const u=Math.ceil(f/1.53);for(let d=0;d<=u;d++){const h=f*(d/u-.5);t(r+(c?0:h),s+.54,l+(c?h:0),.059,1.08,.059,fa)}for(const d of[.34,.69,1.08])t(r,s+d,l,c?.068:f,.059,c?f:.068,d===1.08?"#947357":fa)}for(const r of n){i(r*3.93,4.85,0,26.64,!0),i(0,4.85,r*14.12,6.32,!1),i(r*3.93,2,r*13.85,2.4,!0),i(-r*3.93,2,r*13.85,2.4,!0),i(0,2,16.5*r,4.94,!1);for(const s of n){for(const f of[.34,.69,1.08]){const c=f===1.08?"#947357":fa;e(new fe(1.12,.059,.068).rotateY(s*r*Math.PI/4),s*3.545,4.85+f,r*13.72,c),e(new fe(2.07,.059,.068).rotateY(s*r*Math.PI/4),s*3.2,2+f,r*15.78,c)}t(s*3.13,3.24,r*13.87,.14,2.53,.14,Ve),t(s*3.14,3.98,r*13.34,.13,1.36,.14,no,0,0,-r*.81),t(s*2.99,4.41,r*13.57,.48,.09,.21,gr,0,2),t(s*2.56,2.08,r*15.71,.66,.16,.53,Tt);for(const f of[-.16,.16])e(new ne(.102,.102,.34,8),s*2.56+f,2.33,r*15.71,Tt),e(new ne(.14,.14,.05,8),s*2.56+f,2.5,r*15.71,$a);t(s*2.38,1.13,r*16.76,.29,1.59,.28,$a,.055),t(s*2.38,1.57,r*16.91,.17,.16,.022,"#eab144");const l=s*5.25;for(const f of[-.54,.54])t(r*3.41,5.08,l+f,.83,.44,.105,no),e(new ne(.399,.399,.08,12).rotateX(Math.PI/2),r*3.41,5.58,l+f,Tt);e(new ne(.38,.38,1.75,12).rotateX(Math.PI/2),r*3.41,5.58,l,Ve),e(new mi(.298,.077,6,24),s*2.54,5.46,r*14.21,lp);for(const f of n)t(s*2.54+f*.297,5.46,r*14.21,.161,.1,.161,Ve),t(s*2.54,5.46+f*.297,r*14.21,.1,.161,.161,Ve)}for(let s=-8;s<=8;s++)t(r*3.7,3.49,s*1.5,s%4===0?.12:.082,1.6,s%4===0?.23:.095,Ve);for(let s=-2;s<=2;s++)t(s*1.46,3.48,r*12.77,.145,1.6,.107,Ve),t(r*2.39,6.4,s*1.84,.086,1.23,.19,Ve),t(s*1.31,8.925,r*3.552,.08,1.33,.071,fa,0,0,r*.197),t(r*3.692,8.925,s*1.24,.071,1.33,.08,fa,0,0,0,-r*.197);t(0,3.17,r*12.84,2.34,2.34,.135,Tt),t(0,3.17,r*12.92,2.17,2.26,.072,no);for(const s of n)t(.54*s,3.34,r*12.97,.91,1.57,.048,xs,0,10),t(.22*s,3.03,r*13.02,.051,.48,.063,fa),t(s*1.49,6.41,r*4.34,.13,1.24,.11,no);t(0,4.27,r*13,1.37,.11,.08,gr,0,2);for(let s=0;s<5;s++)for(const l of n){const f=r*(6.82+s*1.44),c=2.04*l;t(c,5.07,f,2.29,.43,.34,"#35484c");for(let u=-1;u<=1;u++)t(c,5.32,f+u*.17,2.58,.075,.148,"#b28b60",0,28);t(c,5.58,f-r*.26,2.59,.56,.091,"#916e4a",0,27,-r*.14),t(c,5.867,f-r*.299,2.6,.047,.099,"#b18a62",0,28)}t(r*2.26,10.36,0,1.18,.92,1.97,Ve,.09);for(let s=0;s<5;s++)t(r*2.858,10.13+s*.113,0,.056,.064,1.69,Tt);for(const s of[-.43,.43])e(new ne(.219,.219,.6,12),r*2.26,11.06,s,Tt),e(new ne(.175,.175,.038,12),r*2.26,11.37,s,$a);t(r*1.53,11.71,0,.15,.25,.16,r<0?"#fa2510":"#16e88b",0,2),t(r*2.97,11,r*1.92,.036,2.2,.036,Tt),t(0,10.23,r*2.32,.19,.61,.19,no),e(new ne(.42,.47,.3,12),0,10.65,r*2.32,Ve),t(0,10.94,r*2.32,2.05,.16,.19,Ve)}t(0,6.22,14.09,.064,2.84,.064,fa);for(const r of[!1,!0]){const s=new xe(1.8,1.1,14,4);if(r){const l=s.index.array;for(let f=0;f<l.length;f+=3)[l[f],l[f+1]]=[l[f+1],l[f]];s.computeVertexNormals()}s.translate(.9,0,0).rotateY(-.48),e(s,0,7.02,14.09,Ve,11)}}const xr="#c5cdd1",Ut="#8999a1",ys="#d9dfe1",Bn="#34434d",It="#4c5d69",go="#a9b5b9",Jc="#29343a",dp="#6b4035",hp="#c37a45",up=new U(0,1,0);function pp(e,t,o){const n=e/2,a=o/2,i=[];function r(d,h,p){const m=n-h,v=a-h;return[[-m+p,d,-v],[m-p,d,-v],[m,d,-v+p],[m,d,v-p],[m-p,d,v],[-m+p,d,v],[-m,d,v-p],[-m,d,-v+p]]}const s=Math.min(.085,e*.13,o*.13),l=r(0,0,s),f=r(t*.7,0,s),c=r(t,Math.min(t*.32,s*.72),s*.78);for(const[d,h]of[[l,f],[f,c]])for(let p=0;p<8;p++){const m=(p+1)%8;i.push(...d[p],...h[p],...h[m],...d[p],...h[m],...d[m])}for(let d=1;d<7;d++)i.push(...c[0],...c[d+1],...c[d]);const u=new se;return u.setAttribute("position",new Z(i,3)),u.setAttribute("uv",new ze(new Float32Array(2*i.length/3),2)),u.computeVertexNormals(),u}function mp({box:e,part:t,mode:o,w:n,d:a,z:i,j:r}){const s=o==="bus";if(!s&&!(o==="tram"))return;function f(m,v,y,g,x,w,b){e(m,v,i+y,g,x,w,b)}function c(m,v,y,g,x,w=xr){return f(m,3.239,v,y-.05,.054,x-.05,It),t(pp(y,g,x),m,3.255,i+v,w),3.255+g}function u(m,v,y,g=It){const x=new U(v[0]-m[0],v[1]-m[1],v[2]-m[2]),w=new ne(y,y,x.length(),6,1,!0);w.applyQuaternion(new _a().setFromUnitVectors(up,x.normalize())),t(w,(m[0]+v[0])/2,(m[1]+v[1])/2,i+(m[2]+v[2])/2,g)}function d(m,v,y,g,x,w){t(new ne(g,g,x,8),m,v,i+y,w)}function h(m){d(-.43,3.246,m,.139,.068,Bn),d(-.43,3.303,m,.109,.066,ys),f(.38,3.253,m,.12,.081,.235,It),u([.38,3.28,m],[.38,3.57,m+.082],.014,Jc)}function p(m,v,y,g){const x=c(0,m,v,.263,y);t(new xe(g,g*2).rotateX(-Math.PI/2),0,x+.009,i+m,Ut,4);for(const w of[-1,1]){const b=w*(v+g)*.25;f(b,x+.007,m,(v-g)*.37,.017,g*2,It);for(let M=-4;M<=4;M++)f(b,x+.024,m+M*g*.208,(v-g)*.36,.021,.047,go);f(0,x+.024,m+w*g*.5,.135,.04,.135,Ut)}}if(s){const m=c(0,-.55,1.93,.268,4.52,ys);for(let y=0;y<4;y++){const g=-2.185+y*1.09;f(0,m+.008,g,1.736,.021,1.055,Ut),f(0,m+.027,g,1.692,.025,1.006,y%2?xr:ys)}for(const y of[-1,1])f(y*.971,3.388,-.55,.024,.098,4.18,Ut),f(y*.697,m+.054,-.55,.047,.033,4.18,go),f(y*.54,3.264,1.985,.105,.093,.82,Bn),f(y*.54,3.312,2.095,.148,.037,.092,go);p(3.77,1.89,2.93,1.18);const v=c(0,-3.78,1.16,.089,1.18,Ut);f(0,v+.019,-3.78,1.017,.043,1.059,ys),f(0,v+.05,-4.18,.38,.033,.052,It),h(-5.41);return}for(const m of[-1,1]){f(m*(n/2-.138),3.327,0,.065,.222,a-.8,go),f(m*.872,3.261,0,.087,.082,a-.85,Bn),f(m*.872,3.307,0,.042,.034,a-.94,m<0?hp:Ut);for(const v of[-3,-1,1,3])f(m*.872,3.318,v,.13,.048,.077,Ut)}if(r!==1){const m=r===0?-1:1;p(m*1.33,1.57,2.66,1.02);const v=c(0,-m*2.08,1.51,.224,2.73,go);f(0,v+.013,-m*2.08,1.29,.033,2.47,It);for(const y of[-1,1]){const g=y*.312;f(g,v+.04,-m*2.08,.585,.035,2.32,xr),f(g,v+.066,-m*1.41,.4,.026,.376,Ut)}r===0?h(-3.64):c(.1,3.544,.93,.108,.65);return}for(const m of[-1,1]){c(0,m*3.077,1.46,.206,1.58);for(const v of[-.54,.54]){const y=.52*m;d(y,3.28,v,.093,.138,dp),d(y,3.293,v,.115,.045,It)}f(m*.52,3.396,0,.108,.105,1.47,It),f(0,3.402,m*.535,1.27,.086,.091,go)}u([-.59,3.51,-.47],[.59,3.51,-.47],.094,It),u([0,3.51,-.47],[0,4.29,1.278],.089,Bn),u([-.392,4.29,1.278],[.392,4.29,1.278],.082,go);for(const m of[-1,1]){const v=m*.325;u([v,3.477,.49],[v,4.29,1.278],.036,It),u([v,4.29,1.278],[v,5.286,0],.048,Bn),u([v,3.49,-.47],[v,3.738,.69],.033,go),u([v,3.49,-.47],[v,3.671,.37],.062,It),f(v,5.333,0,.087,.14,.338,Ut),f(v,5.416,0,.109,.048,.368,It)}u([-.343,5.287,0],[.343,5.287,0],.046,It),u([-.325,4.46,1.056],[.325,5.067,.281],.024,Ut);for(const m of[-.141,.141]){f(0,5.435,m,1.535,.044,.058,go),f(0,5.465,m,1.485,.02,.061,Jc);for(const v of[-1,1])u([v*.753,5.438,m],[v*.908,5.393,m],.03,Ut),u([v*.908,5.393,m],[v*1.007,5.234,m],.025,Ut)}}const Wn=new U;function qt(e,t,o,n,a,i){const r=2*Math.PI*a/4,s=Math.max(i-2*a,0),l=Math.PI/4;Wn.copy(t),Wn[n]=0,Wn.normalize();const f=.5*r/(r+s),c=1-Wn.angleTo(e)/l;return Math.sign(Wn[o])===1?c*f:s/(r+s)+f+f*(1-c)}class p0 extends fe{constructor(t=1,o=1,n=1,a=2,i=.1){const r=a*2+1;if(i=Math.min(t/2,o/2,n/2,i),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:o,depth:n,segments:a,radius:i},r===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const l=new U,f=new U,c=new U(t,o,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,m=new U,v=.5/r;for(let y=0,g=0;y<u.length;y+=3,g+=2)switch(l.fromArray(u,y),f.copy(l),f.x-=Math.sign(f.x)*v,f.y-=Math.sign(f.y)*v,f.z-=Math.sign(f.z)*v,f.normalize(),u[y+0]=c.x*Math.sign(l.x)+f.x*i,u[y+1]=c.y*Math.sign(l.y)+f.y*i,u[y+2]=c.z*Math.sign(l.z)+f.z*i,d[y+0]=f.x,d[y+1]=f.y,d[y+2]=f.z,Math.floor(y/p)){case 0:m.set(1,0,0),h[g+0]=qt(m,f,"z","y",i,n),h[g+1]=1-qt(m,f,"y","z",i,o);break;case 1:m.set(-1,0,0),h[g+0]=1-qt(m,f,"z","y",i,n),h[g+1]=1-qt(m,f,"y","z",i,o);break;case 2:m.set(0,1,0),h[g+0]=1-qt(m,f,"x","z",i,t),h[g+1]=qt(m,f,"z","x",i,n);break;case 3:m.set(0,-1,0),h[g+0]=1-qt(m,f,"x","z",i,t),h[g+1]=1-qt(m,f,"z","x",i,n);break;case 4:m.set(0,0,1),h[g+0]=1-qt(m,f,"x","y",i,t),h[g+1]=1-qt(m,f,"y","x",i,o);break;case 5:m.set(0,0,-1),h[g+0]=qt(m,f,"x","y",i,t),h[g+1]=1-qt(m,f,"y","x",i,o);break}}static fromJSON(t){return new p0(t.width,t.height,t.depth,t.segments,t.radius)}}const ma={bus:[12.8,2.55,1,"#0074d0","#f4faff"],tram:[28,2.4,3,"#006c50","#fbc038"],train:[$t,3.2,4,"#7345b9","#e9edfa"],metro:[65,3.15,3,"#fa590b","#ff7620"],ferry:[33.8,8.5,1,"#124067","#f6f7fa"]},$n="#95a7b6",je="#101928",ws="#244059",vp="#dbe6f5",Mo=e=>ma[e];function gp(e,t,o=null){const n=!!o,[a,i,r,s,l]=ma[e],f=[];function c(y,g,x,w,b,M=0){y.index&&(y=y.toNonIndexed()),y.translate(g,x,w);const k=new Ce(b),P=new Float32Array(y.attributes.position.count*4);for(let A=0;A<P.length;A+=4)P[A]=k.r,P[A+1]=k.g,P[A+2]=k.b,P[A+3]=M;if(M===22){const{uv:A,portrait:z}=y.attributes;for(let S=0;S<A.count;S++){const _=A.getX(S);A.setXY(S,_+.5+z.getX(S),z.getY(S)),P[4*S+3]=22.25+z.getZ(S)}y.deleteAttribute("portrait")}y.setAttribute("coat",new ze(P,4)),n&&(M===6||M===7)&&o.push(y),M===13?o.push(y):f.push(y)}function u(y,g,x,w,b,M,k,P=0,A=0,z=0,S=0){const _=t&&P?new p0(w,b,M,1,P):new fe(w,b,M);z&&_.rotateX(z),S&&_.rotateZ(S),c(_,y,g,x,k,A)}const d=e==="bus",h=e==="tram",p=e==="ferry",m=a/r;if(e==="train")ep({box:u,part:c,near:t,open:n});else if(p)fp({part:c,box:u,near:t});else for(let y=0;y<r;y++){const g=(y-(r-1)/2)*m,x=m-(r===1?0:.46),w=i/2,b=(P,A,z,S,_,L=0,C=0)=>u(0,P,g,A,z,S,_,L,C);if(y&&u(0,1.71,g-m/2,i-.22,2.58,.65,"#303742",.12),!t){b(.3,i-.34,.23,x-.57,je);for(const P of[-1,1]){const A=new ne(.39,.39,i+.015,8).rotateZ(Math.PI/2);c(A,0,.39,g+P*(d?3.86:x*.3),"#1c2026")}b(.65,i,.84,x,s),b(1.165,i,.19,x,l),b(2.07,i,1.62,x,ws,0,1),b(3.045,i,.33,x,l);for(const P of[-1,1])u(0,3.32,g+P*x*.21,1.53,.32,2.4,"#8997a7");continue}n?b(.418,i-.12,.296,x-.13,je):b(.59,i-.24,.64,x-.3,je,.18);const M=Math.round(x/1.49),k=(x-.46)/M;if(n){for(const[P,A,z,S,_,L]of[[.749,i,.89,x,s,.105],[1.268,i+.026,.251,x+.031,je,.065]]){const C=new p0(A,z,S,1,L),T=C.attributes.normal,F=[];for(let I=0;I<T.count;I+=3)(!(Math.abs(T.getY(I)+T.getY(I+1)+T.getY(I+2))>2.9999)||P<1&&T.getY(I)<0)&&F.push(I,I+1,I+2);C.setIndex(F),c(C,0,P,g,_),C.dispose()}b(2.825,i+.026,.301,x+.031,je,.068),b(3.017,i,.206,x,s,.07),np({part:c,box:u,w:i,d:x,z:g,j:y,bus:d,panes:M,step:k})}else b(1.69,i,2.85,x,s,.23),b(2.07,i+.026,1.84,x+.035,je,.21),b(2.11,i+.048,1.26,x-.44,ws,.11,t?5:1);if(b(3.05,i-.018,.25,x-.04,l,.12),n)for(const P of[-1,1])u(P*(w-.01),1.1,g,.066,.14,x-.12,l);else b(1.1,i+.046,.14,x-.12,l,.04);b(.38,i+.04,.105,x-.16,$n),b(3.17,i-.2,.096,x-.41,"#acb6be",.04);for(const P of[-1,1])u(P*(w-.19),3.236,g,.065,.044,x-.72,$n),d&&c(new xe(x-.38,.72).rotateY(P*Math.PI/2),P*(w+.016),.68,g,s,3);if(!d)if(n)for(const P of[-1,1])u(P*(w-.01),.78,g,.055,.035,x-.12,l);else b(.78,i+.035,.035,x-.12,l);if(d||h)mp({box:u,part:c,mode:e,w:i,d:x,z:g,j:y});else{for(let P=-x/2+2;P<x/2-1;P+=5.5){u(0,3.24,g+P,1.78,.07,2.64,"#566575",.03),u(0,3.35,g+P,1.67,.37,2.52,"#b3c2d0",.13),u(0,3.544,g+P,1.34,.04,1.9,"#354759");for(let A=-.8;A<.87;A+=.17)u(0,3.58,g+P+A,1.3,.04,.05,$n)}if(e!=="metro"&&y===1){for(const P of[-1,1])u(0,P===1?3.96:4.71,g,.09,.09,2.25,je,0,0,P*.34);u(0,5.08,g-1.05,1.64,.1,.09,$n)}}for(let P of[-1,1]){const A=P*(w+.04);for(let z=0;z<M;z++){const S=g-x/2+.23+(z+.5)*k,_=o3(d,y,z,P);if(n){const L=h?l:je,C=(T,F,I,D,R)=>{const N=new xe(F,D-I).rotateY(P*Math.PI/2);c(N,R,(I+D)*.5,T,ws,13)};if(_){u(A,.844,S,.1,1.05,k-.04,je);const T=A+P*.075;for(const I of[-1,1]){const D=S+I*k*.243,R=k*.474;C(D,R-.058,.555,2.526,T);for(const N of[-1,1])u(T,1.515,D+N*(R/2-.031),.055,2.258,.071,L);u(T,2.587,D,.061,.142,R,L),u(T,.465,D,.061,.188,R,L),u(T+P*.033,1.164,D,.022,.046,R,l),u(T,.377,D,.053,.059,R,"#ffb128",2)}u(T,1.52,S,.05,2.36,.053,je),u(T,2.663,S,.091,.092,k,je);for(const I of[-1,1])u(A,1.526,S+I*(k/2-.016),.135,2.424,.076,je);const F=new ne(.062,.062,.025,12).rotateZ(Math.PI/2);c(F,T+P*.049,1.295,S+k*.5-.056,"#62e492",2)}else C(S,k,1.36,2.701,A),z===1&&y===0&&P<0&&(u(A+.047,2.426,S,.085,.38,.882,je),c(new xe(.831,.342).rotateY(-Math.PI/2),A-.003,2.426,S,je,18)),u(A,2.04,S-k/2,.055,1.51,.086,je),u(A,1.372,S,.064,.061,k,je),u(A,2.677,S,.063,.071,k,je);continue}if(_){u(A,1.52,S,.09,2.4,k-.04,je);for(let L of[-1,1])u(A+P*.052,1.6,S+L*k*.238,.028,2.02,k*.41,ws,0,1),u(A+P*.07,1.16,S+L*k*.238,.035,.068,k*.43,l),u(A+P*.07,.374,S+L*k*.238,.035,.07,k*.43,"#ffb32c",0,2)}else u(A,2.07,S-k/2,.055,1.69,.105,je),u(A,2.64,S,.04,.055,k-.08,z%4?"#fce5b5":"#eaf6ff",0,2),u(A,1.98,S+.24,.055,.86,.036,"#c7a86c")}if(n&&h){u(A,3.073,g,.053,.195,x-.27,"#455058");for(let z=0;z<4;z++)u(A+P*.031,3.016+.039*z,g,.015,.018,x-.31,je);if(u(A,2.869,g,.05,.192,x-.12,l),y)for(let z=0;z<8;z++)u(P*(w-.072),1.68,g-m/2+(z-3.5)*.051,.109,2.63,.036,"#93979b")}for(const z of[-1,1]){const S=g+z*(x*.5-(d?2.54:1.75)),_=(L,C,T,F)=>c(new ne(L,L,C,24).rotateZ(Math.PI/2),P*(w+T),.512,S,F);if(h){u(A,.602,S,.075,.53,1.96,s,.036),u(A+P*.042,.395,S,.028,.067,1.95,je),_(.346,.078,-.15,je);continue}if(n&&d){ip(c,P,w,S,z<0);continue}_(.533,.11,.01,"#09101a"),_(.51,.19,.012,"#171a22"),_(.31,.22,.015,$n),_(.22,.235,.018,"#445166"),_(.12,.25,.02,vp),u(A,.62,S-z*.89,.06,.085,.18,"#ffad38",0,2)}}}if(!p&&e!=="train")for(const y of[-1,1]){const g=y*a*.5;if(!t){for(const x of[-1,1])u(x*i*.36,.82,g+y*.046,.42,.18,.1,y<0?"#d8fbff":"#ff2528",0,2);continue}if(y>0&&(h||d)){c(op(i,h),0,0,g,s,h?6:7);continue}(h||d)&&ap({bus:d,w:i,end:g,open:n,paint:s,accent:l,box:u,part:c})}const v=Wt(f);for(const y of f)y.dispose();return v}function So(e,t,o){const n=document.createElement("canvas");n.width=e,n.height=t;const a=n.getContext("2d");o(a);const i=new Gt(n);return i.wrapS=zo,i.anisotropy=4,{value:i}}function Ti(e,t,...o){const n=e.createLinearGradient(0,0,0,t);o.forEach((a,i)=>n.addColorStop(i/(o.length-1),a)),e.fillStyle=n}const xp=So(1024,256,e=>{Ti(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),Ti(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let n=0;n<2;n++){const a=o+39+n*73;[1,4,8].includes(t*2+n)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(a+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(a+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(a,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(a+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(a+12,161,34,6)}}}),a3=So(1024,256,e=>{Ti(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,n=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,n,64,178-n),e.fillStyle="#3c4657",e.fillRect(o,n,64,7);for(let a=n+13;a<145;a+=17)for(let i=0;i<4;i++)e.fillStyle=(i+t+a)%7?"#27394f":"#ffcb7e",e.fillRect(o+i*16+3,a,9,12)}}),yp=So(2048,128,e=>{Ti(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),wp=So(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),bp=So(768,896,e=>t3(e,"bus")),Mp=So(768,896,e=>t3(e,"tram")),zp=So(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<c1.length;t++)e.fillText(c1[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),n3=`
 attribute vec4 offsets,grades;
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/${($t/4).toFixed(3)};
   vec2 ends=z<0.?values.yx:values.zw;
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/${($t/4).toFixed(3)};
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`,zt=new Q({uniforms:{daylight:W,...qi,...ve,...N1,...an,waveTime:We,stern:So(768,128,e=>{Ti(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:So(768,922,Ju),busBack:bp,tramBack:Mp,digits:zp,interior:xp,skyline:a3,panel:yp,condenser:wp},vertexShader:`
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 attribute vec2 hinges;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 ${n3}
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
 float wheelbase=${($t/4).toFixed(3)};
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
 ${Xu}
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
 ${o1}
 #endif
 #endif
 #if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
 #define ROAD_FRONT
 uniform sampler2D frontDisplay;
 #ifdef CABIN
 uniform sampler2D nearbyDisplay;
 varying vec3 restHead;
 flat varying vec2 identity;
 ${o1}
 ${Gu}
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
 ${be}
 ${q0}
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
 }`});function kp(e){const t=document.createElement("canvas");t.width=512,t.height=96,i3(t.getContext("2d"),e);const o=new Gt(t);return o.colorSpace=F2,o.anisotropy=4,o}function i3(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function Sp(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new Gt(e);o.colorSpace=F2;const n=Array.from({length:16},()=>({last:-1}));let a=0;return{texture:o,begin(){a++},index(i){const r=i.mode+" "+i.line+" "+i.to;let s=n.findIndex(l=>l.key===r);if(s<0){let l=a;if(n.forEach((f,c)=>{f.last<l&&(l=f.last,s=c)}),s<0)return-1;n[s].key=r,t.setTransform(.5,0,0,.5,0,48*s),i3(t,i),o.needsUpdate=!0}return n[s].last=a,s}}}function s3(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function r3(e){for(const t of["offsets","grades"])e.setAttribute(t,new ot(new Float32Array(4096),4))}function Ap(e){const t=new xe(1,1,1,6).rotateX(-Math.PI/2);r3(t);const o=new Q({uniforms:{daylight:W},transparent:!0,depthWrite:!1,vertexShader:`
  ${n3}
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
  }`}),n=new Ae(t,o,1024);return s3(e,n),n}function Pp(e,t,o){const n=Ap(e),a=new ko,i=zt.clone();i.uniforms=zt.uniforms,i.defines={PREVIEW:1};const r=zt.clone();r.uniforms=zt.uniforms,r.defines={ARTICULATED:1,ROUTE_SIGN:1};const s=zt.clone();s.uniforms=zt.uniforms,s.defines={ROUTE_SIGN:1};const l=zt.clone();l.uniforms={...zt.uniforms,trainDisplay:{value:null}},l.defines={EMU:1,ROUTE_SIGN:1};const f=zt.clone();f.uniforms={...zt.uniforms,...l1,...dn},f.defines={DECK:1};const c=new Map,u=new ko,d=Nu(),h=Sp();zt.uniforms.nearbyDisplay={value:h.texture};const p=new Map,m=new Map,v=new Set,y=new Map;let g=!0;const x=new Worker(new URL("/hsl-3d/assets/cabin.worker-DDTJIT6f.js",import.meta.url),{type:"module"});x.onmessage=({data:{mode:E,parts:K}})=>{y.set(E,sc(K[0])),y.size===4&&(x.terminate(),g=!1)},x.onerror=()=>{x.terminate(),g=!1},x.postMessage("shells");const w=new Set;function b(E=!1){if(w.has(E))return;w.add(E);const K=E?["train"]:["bus","tram"];let q=K.length;const X=new Worker(new URL("/hsl-3d/assets/cabin.worker-DDTJIT6f.js",import.meta.url),{type:"module"});X.onmessage=({data:{mode:O,parts:$,layout:ae}})=>{const ie=$.map(sc);ae&&(ie[0].userData.layout=ae),p.set(O,ie),--q===0&&X.terminate();const de=M(O,!0,!0);Promise.all([de,de.glazing].map(he=>t.compileAsync(he,P,e))).then(()=>v.add(O)).catch(()=>console.warn("Cabin detail unavailable"))},X.postMessage(K),X.onerror=()=>{X.terminate(),console.warn("Cabin detail unavailable")}}function M(E,K,q=!1){const X=E+K+q;if(!c.has(X)){E==="ferry"&&K&&Ou();const O=q?p.get(E):null,$=new Ae(O?O[0]:K&&y.get(E)||x5(gp(E,K)),E==="train"?l:E==="tram"?r:E==="bus"?s:E==="ferry"&&K?f:zt,1024);if(E==="tram"&&$.geometry.setAttribute("hinges",new ot(new Float32Array(2048),2)),E==="ferry"&&$.layers.enable(2),E==="train"&&r3($.geometry),(E==="tram"||E==="bus"||E==="train")&&$.geometry.setAttribute("lineCode",new ot(new Uint8Array(4096),4)),q&&E!=="train"&&($.geometry.setAttribute("motion",new ot(new Float32Array(4096),4).setUsage(at)),$.geometry.setAttribute("fleetCode",new ot(new Uint8Array(4096),4))),q){const ae=he=>{const{vertexShader:we,fragmentShader:qe,uniforms:Re,defines:Dt}=$.material;return new Q({vertexShader:we,fragmentShader:qe,uniforms:Re,defines:{...Dt,[he]:1}})},ie=ae("GLAZING");ie.transparent=!0,ie.depthWrite=!1,ie.side=$e,ie.forceSinglePass=!0;const de=new Ae(O[1],ie,1);de.instanceMatrix=$.instanceMatrix;for(const he of["lineCode","hinges","offsets","grades"]){const we=$.geometry.attributes[he];we&&de.geometry.setAttribute(he,we)}if(de.frustumCulled=!1,de.renderOrder=3,de.count=0,e.add(de),$.glazing=de,E==="train"){$.material=ae("CARRIAGE");const he=Du($.geometry.userData.layout);$.material.uniforms={...$.material.uniforms,...he.uniforms,...d.uniforms},$.loadLight=he.load}else{$.material=ae("CABIN");const he=$u(E);$.material.uniforms={...$.material.uniforms,...he.uniforms,...d.uniforms},$.loadLight=he.load}}s3(e,$),c.set(X,$)}return c.get(X)}const k=new L2,P=new L1(-1,1,1,-1,.1,200);k.background=new Ce("#0d192b");let A,z,S;function _(E,K){const q=String(K)+W.value+(E==null?void 0:E.id)+" "+(E==null?void 0:E.line)+" "+(E==null?void 0:E.to);if(q===A||(A=q,z&&(S&&(S.material.map=null),z.dispose(),l.uniforms.trainDisplay.value=null,zt.uniforms.frontDisplay.value=null,z=null),k.clear(),!E)||(E.mode!=="ferry"&&(z=kp(E),E.mode==="train"?(S||(S=new ye(new xe(1.39,.269),G1({map:z})),S.position.set(0,3.535,-$t/2+1.44),S.rotation.set(.59,Math.PI,0)),S.material.map=z,k.add(S),l.uniforms.trainDisplay.value=z):zt.uniforms.frontDisplay.value=z),K))return;k.add(new ye(M(E.mode,!0).geometry,i));const[X,O,$]=ma[E.mode],ae=X<=34?0:-X/2+10,ie=E.mode==="ferry"?4:1.75;P.position.set(-29,ie+9,ae-22),P.lookAt(0,ie,ae);const de=(X<=34?X:21)*.87+O*.76+1,he=Math.min(660,t.domElement.width),we=Math.floor(he*.43),qe=t.getPixelRatio();P.left=-de/2,P.right=de/2,P.top=de*.215,P.bottom=-P.top,P.updateProjectionMatrix(),t.setViewport(0,0,he/qe,we/qe),t.render(k,P),o.width=he,o.height=we,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-we,he,we,0,0,he,we);const Re=t.getSize(new lo);t.setViewport(0,0,Re.x,Re.y)}const L=[0,0,0,0],C=[0,0,0,0],T=[-2,-1,1,2];function F(E,K){E.geometry.attributes.offsets.setXYZW(E.count,...K),E.geometry.attributes.grades.setXYZW(E.count,...C)}const I=new WeakMap,D=new nt,R=new wn,N=new De,V=(E,K,q,X,O,$,ae=!1,ie,de=!1,he=!1)=>{var xl,yl,wl;ie&&R.setFromProjectionMatrix(N.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse)),$<105&&Mf(),($<500||q||(ie==null?void 0:ie.position.y)<130)&&b(),(q==null?void 0:q.mode)==="train"&&b(!0);const we=(q==null?void 0:q.mode)==="metro";if(o.hidden=we,_(we?void 0:q,he),de)return;h.begin();const qe=Vu(E,q,X,O,$,ae),Re=ie==null?void 0:ie.position,Dt=ie?Math.tan(ie.fov*Math.PI/360)/Math.tan(Math.PI/8):1,Pn=y5(E,K,q,X,O,$,Re);n.count=0;let Gi=0;dn.shipCenter.value.set(0,-100,0);for(const B of c.values())B.count=0;for(const[B,mt]of m)We.value-mt.last>15&&m.delete(B);for(const B of E){if(B.mode==="metro"||K&&B.mode!==K||$>5800)continue;const mt=ma[B.mode][0],Fa=B.x-((Re==null?void 0:Re.x)??X),Ct=B.z-((Re==null?void 0:Re.z)??O),bl=Fa*Fa+Ct*Ct,Ml=Math.max(B.mode==="ferry"?8e3:3600,$*2.7);if(bl>Ml*Ml&&B!==q)continue;const Oi=J(B.x,B.z),Da=Math.sqrt(bl+(((Re==null?void 0:Re.y)??Oi+$)-Oi-2)**2),zl=B.mode==="train"&&qe.includes(B);if(ie&&!zl&&B!==q&&B.mode!=="ferry"&&!Pn.includes(B)&&Da>85&&(D.center.set(B.x,Oi+2,B.z),D.radius=mt*.5+21,!R.intersectsSphere(D)))continue;B.mode==="train"&&Da<145&&!q&&b(!0);const gd=Math.max(0,Da-mt*.25)*Dt,xd=v.has(B.mode)&&(B.mode==="bus"||B.mode==="tram"),Y0=zl&&v.has("train")?2:L4(gd,I.get(B),xd,B===q);I.set(B,Y0);const Xi=Y0===2,yd=!g||y.has(B.mode)||B===q,Ee=M(B.mode,Xi||yd&&Y0>0,Xi);Xi&&((xl=Ee.loadLight)==null||xl.call(Ee));const aa=-B.angle*Math.PI/180;let na=Oi,Hi=0,Yi=0;const Zi=B.railOffsets??L;if(B.mode==="train"){const it=Math.sin(aa),Ki=Math.cos(aa);for(let To=0;To<4;To++){const uo=T[To]*$t/4;C[To]=J(B.x+uo*it+Zi[To]*Ki,B.z+uo*Ki-Zi[To]*it)-na}}else B.mode==="ferry"?{level:na,slope:Hi,bank:Yi}=rf(B,We.value):Da<1050&&({slope:Hi,bank:Yi,level:na}=lf(B,aa,ma[B.mode][0],J,na));if(u.rotation.set(Hi,aa,Yi,"YXZ"),u.position.set(B.x,na+.025,B.z),u.updateMatrix(),Ee.material===f&&W.value&&(B===q||!q&&Da<125&&dn.shipCenter.value.y===-100)&&Ku(t,Ee.geometry,u),Pn.includes(B)?w5(B,aa,na,Hi,Yi,ma[B.mode][0]):Da<850&&B.mode!=="ferry"&&n.count<1024&&(a.position.set(B.x,na+.12,B.z),a.rotation.copy(u.rotation),a.scale.set(12,1,24+ma[B.mode][0]),a.updateMatrix(),B.mode==="train"&&(F(n,Zi),Gi=n.count+1),n.setMatrixAt(n.count++,a.matrix)),Ee.count<1024){if(Xi&&B.mode!=="train"){let it=m.get(B.id);if(!it){let uo=0;for(const wd of B.id)uo=Math.imul(uo^wd.charCodeAt(0),16777619);uo=Math.imul(uo^uo>>>16,2246822507);const kl=B.id.split("-").at(-1);it={number:/^[0-9]{1,4}$/.test(kl)?kl:"",seed:(uo>>>0)/4294967296,angle:0},m.set(B.id,it)}Zc(Ee.geometry.attributes.fleetCode,Ee.count,it.number),it.last=We.value;const Ki=B.mode==="bus"?Yu(it,aa,We.value,Math.hypot(B.x-it.x,B.z-it.z)):0,To=Hu(it,B.x,B.z,aa);Ee.geometry.attributes.motion.setXYZW(Ee.count,To,it.seed,B===q?-1:h.index(B),Ki)}if(B.mode==="tram"&&Ee.geometry.attributes.hinges.setXY(Ee.count,((yl=B.hinges)==null?void 0:yl[0])||0,((wl=B.hinges)==null?void 0:wl[1])||0),B.mode==="train"&&F(Ee,Zi),Ee.geometry.attributes.lineCode&&Zc(Ee.geometry.attributes.lineCode,Ee.count,B.line),B===q&&Ee.geometry.attributes.lineCode){const it=Ee.geometry.attributes.lineCode;it.setX(Ee.count,it.getX(Ee.count)+128)}Ee.setMatrixAt(Ee.count++,u.matrix)}}n.visible=n.count>0||!n.userData.resident,Gi&&(_t(n.geometry.attributes.offsets,Gi),_t(n.geometry.attributes.grades,Gi)),n.count&&_t(n.instanceMatrix,n.count);for(const B of c.values()){const{count:mt,glazing:Fa}=B;if(B.visible=mt>0||!B.userData.resident,Fa&&(Fa.visible=B.visible,Fa.count=mt),!mt)continue;const Ct=B.geometry.attributes;Ct.motion&&(_t(Ct.motion,mt),_t(Ct.fleetCode,mt)),Ct.lineCode&&_t(Ct.lineCode,mt),Ct.offsets&&(_t(Ct.offsets,mt),_t(Ct.grades,mt)),Ct.hinges&&_t(Ct.hinges,mt),_t(B.instanceMatrix,mt)}};return V.warmCabins=()=>{b(),b(!0)},V.instruments=d.update,V.ready=E=>v.has(E),V}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l3=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o!=null&&o.length&&o.forEach(a=>{const i=l3(a);n.appendChild(i)}),n},Ni=(e,t={})=>{const n={...Cp,...t};return l3(["svg",n,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Gs=new Map,Gn=new ko,Hp=new Ce,nl=new fe,c3=[];for(let e=0;e<24;e++){const t=nl.attributes.normal,o=.48+.42*t.getY(e)+.19*t.getX(e);c3.push(o,o,o)}nl.setAttribute("color",new Z(c3,3));const wo=new Ae(nl,G1({vertexColors:!0}),24e3);wo.frustumCulled=!1;wo.count=0;const N0=new se,m0=new Vd(N0,new Q({uniforms:{scale:{value:1}},vertexShader:`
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
 }`,transparent:!0,blending:R1,depthWrite:!1}));m0.frustumCulled=!1;const Os=new ze(new Float32Array(18e3),3);N0.setAttribute("position",Os);N0.setDrawRange(0,0);function Yp(e){e.add(wo,m0)}function f3(e,t,o,n){const a=Gs.get(e),i=Math.max(0,Math.abs(v0-((a==null?void 0:a.x)??(t+.5)*1216))-608),r=Math.max(0,Math.abs(f1-((a==null?void 0:a.z)??(o+.5)*1216))-608);if(i*i+r*r<=(d1+100)**2&&(v0=1/0),!n){Gs.delete(e);return}const s=[];for(let l=0;l<n.length;l+=3)s.push([t*1216+n[l],o*1216+n[l+1],n[l+2]/100]);Gs.set(e,{batch:s,x:(t+.5)*1216,z:(o+.5)*1216})}let v0=1/0,f1=1/0,d1=0,e2=!1;function Zp(e,t,o,n,a){m0.visible=!W.value,m0.material.uniforms.scale.value=a*11;const i=n<.78?470:o<820?870:1480;if(Math.hypot(e-v0,t-f1)<85&&i===d1&&e2===W.value)return;e2=W.value,v0=e,f1=t,d1=i;let r=0,s=0,l=0;function f(c,u,d,h,p,m,v,y=0){r>=24e3||(Gn.position.set(c,l+u,d),Gn.rotation.y=y,Gn.scale.set(h,p,m),Gn.updateMatrix(),wo.setMatrixAt(r,Gn.matrix),wo.setColorAt(r++,Hp.set(v)))}for(const c of Gs.values()){if(Math.abs(c.x-e)>i+624||Math.abs(c.z-t)>i+624)continue;const u=c.batch;for(let[d,h,p]of u){const m=(d-e)**2+(h-t)**2;if(m>i*i||s>=6e3)continue;const v=Math.cos(p),y=-Math.sin(p),g=d+v*.92,x=h+y*.92;if(l=J(d,h),Os.setXYZ(s++,g,l+6.99,x),m>660**2)continue;const w=W.value?"#939ca0":"#596175";f(d,3.56,h,.118,7.12,.118,w,p),f(g,7.12,x,.78,.135,.36,W.value?"#555e62":"#947758",p),m<375**2&&(f(d,.37,h,.21,.74,.21,W.value?"#687173":"#404758",p),f(d+v*.33,7.09,h+y*.33,.66,.086,.086,w,p),f(g,7.025,x,.67,.066,.296,W.value?"#c5ced4":"#ffe6b2",p))}}W.value||b5(e,t,Os.array,s),N0.setDrawRange(0,s),yr(Os,s),wo.count=r,yr(wo.instanceMatrix,r),wo.instanceColor&&yr(wo.instanceColor,r)}function yr(e,t){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0)}function Kp(e,t,o,n){const a=o+1;let i=0;for(let r=0;r<o;r+=8)for(let s=0;s<o;s+=8){!s&&n&&(n[r/8]=i);const l=r*a+s;let f=!0;for(let c=0;f&&c<=8;c++)for(let u=0;u<=8;u++)if(t[l+c*a+u]!==t[l]){f=!1;break}if(f){const c=l+4*a+4;let u=l;for(const d of[a,1,-a,-1])for(let h=0;h<8;h++)e[i++]=c,e[i++]=u,u+=d,e[i++]=u}else for(let c=0;c<8;c++)for(let u=0;u<8;u++){const d=l+c*a+u;e[i++]=d,e[i++]=d+a,e[i++]=d+1,e[i++]=d+a,e[i++]=d+a+1,e[i++]=d+1}}return i}const t2=new De,wr=new wn;function Qp(e,t,o,n){t2.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),wr.setFromProjectionMatrix(t2.multiply(this.matrixWorld));const{rows:a,offsets:i}=n.userData;let r=0,s=a.length;for(;r<s&&!wr.intersectsBox(a[r]);)r++;for(;s>r&&!wr.intersectsBox(a[s-1]);)s--;n.setDrawRange(i[r],i[s]-i[r])}function d3(e,t,o,n){const a=o/8,i=[],r=new Uint32Array(a+1),s=Kp(e.index.array,t,o,r);for(let l=0;l<a;l++){const f=new ho,c=l*8*(o+1);let u=1/0,d=-1/0;for(let h=c;h<c+9*(o+1);h++)u=Math.min(u,t[h]),d=Math.max(d,t[h]);f.min.set(0,u,n*l/a),f.max.set(n,d,n*(l+1)/a),i.push(f.expandByScalar(.1))}return r[a]=s,e.userData={rows:i,offsets:r},e.setDrawRange(0,s),Qp}function*Jp(e){const t=new Int16Array(e);let o=0;for(const[n,a]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const i=t[o++]&65535|t[o++]<<16,r=o+i;if(i<0||r>t.length)throw Error("Invalid skyline tile");let s=0,l=0;for(let h=o;h<r;){const p=t[h],m=t[h+1];if(p<3||m<3)throw Error("Invalid skyline geometry");s+=p*2,l+=m+p*6,h+=4+2*p+t[h+2]+m}const f=new Float32Array(s*3),c=s>65535?new Uint32Array(l):new Uint16Array(l);let u=0,d=0;for(;o<r;){const h=t[o++],p=t[o++],m=t[o++],v=t[o++]*.25,y=u/3,g=o+2*h;let x=0,w=0;for(let b=0;b<h;b++){const M=u/3,k=t[o++]*.25,P=t[o++]*.25;f[u++]=k,f[u++]=v,f[u++]=P,f[u++]=k,f[u++]=-3,f[u++]=P;const A=b+1===(x<m?t[g+x]:h),z=A?y+w*2:M+2;c[d++]=M+1,c[d++]=M,c[d++]=z,c[d++]=z,c[d++]=z+1,c[d++]=M+1,A&&(w=b+1,x++)}o+=m;for(let b=0;b<p;b+=3)c[d++]=y+t[o]*2,c[d++]=y+t[o+2]*2,c[d++]=y+t[o+1]*2,o+=3}yield{x:n,z:a,positions:f,indices:c}}}const em=new Q({uniforms:{daylight:W},vertexShader:`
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
    ${Me}
    void main(){
      if(altitude<.06)discard;
      vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
      vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
      gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
    }`});function tm(e,t,o){if(!o.some(a=>a>.06))return;const n=new ye(t.geometry,em);return n.position.copy(t.position),n.layers.set(2),e.add(n),n}const om=new xe(2,2),am=new Q({uniforms:{daylight:W},vertexShader:`
    uniform bool daylight;
    varying vec2 crown;
    varying vec3 leaf;
    ${Me}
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
    }`});function nm(e,t){const o=new Ae(om,am,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new nt(new U(0,40,0),880),e.add(o),o}const im=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],g0=304,sm=new Set(im),va=Array.from({length:4},()=>({source:{value:null},area:new Ft(1e6,1e6,0,0)})),rm=Object.fromEntries(va.map((e,t)=>["roofPage"+t,e.source])),lm={...rm,roofClock:We,roofArea:{value:va.map(e=>e.area)}},cm=`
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
}`,On=new U;function fm(e,t,o,n){const a=e.position;if(t>740||a.y<12)return[];const i=new Map;for(let r=-4;r<=4;r++)for(let s=-6;s<=6;s++){if(On.set(s/6.2,r/4.15,0).unproject(e).sub(a).normalize(),On.y>=-.025)continue;const l=(Math.min(a.y*.62,23)-a.y)/On.y;if(l>625)continue;const f=Math.floor((a.x+On.x*l)/g0)+"_"+Math.floor((a.z+On.z*l)/g0);sm.has(f)&&i.set(f,(i.get(f)??0)+(1-.009*s*s)/(1+(l/235)**2))}return[...i].map(([r,s])=>[r,s*(n.has(r)?1.35:1)]).sort((r,s)=>s[1]-r[1]).slice(0,o?3:4).map(([r])=>r)}function h3(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const u3=new Map;async function dm(e,t,o){const n=e.controller=new AbortController;e.key=t;let a;try{const i=await Te("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([n.signal,AbortSignal.timeout(14e3)])});if(!i.ok)throw Error(i.status);if(a=await Co(await i.blob(),{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),await Mt(),n.signal.aborted)return;const r=new Pt(a);r.flipY=!1,r.anisotropy=o?4:8,r.needsUpdate=!0;const[s,l]=t.split("_").map(Number);e.area.set(s*g0,l*g0,performance.now()*.001,0),e.source.value=r,e.controller=null,a=null}catch(i){n.signal.aborted||(u3.set(t,performance.now()+3e4),h3(e),console.warn("Roof survey unavailable",t,i))}finally{a==null||a.close()}}function hm(e,t){const o=Ke();if(t>740&&U0())return;const n=fm(e,t,o,new Set(va.map(s=>s.key))),a=performance.now();for(const s of va)s.key&&(n.includes(s.key)?s.area.w=0:s.controller||!n.length||s.area.w&&s.area.w+.26<a*.001?h3(s):s.area.w||(s.area.w=a*.001));if(va.some(s=>s.controller))return;const i=va.find(s=>!s.key),r=n.find(s=>!va.some(l=>l.key===s)&&!(u3.get(s)>a));if(i&&r)return dm(i,r,o)}function um(e,t,o,n,a){function i(u,d,h,p,m,v,y){const g=u-p/2,x=u+p/2,w=d-m/2,b=d+m/2,M=h-v/2,k=h+v/2;for(const P of[g,x])t([P,w,M],[P,w,k],[P,b,k],[P,b,M],y);for(const P of[w,b])t([g,P,M],[x,P,M],[x,P,k],[g,P,k],y);for(const P of[M,k])o(g,x,w,b,P,y)}o(0,e,1.43,8.15,.095,3);for(let u=0;u<60;u++)i((u+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const u of[2.41,4.92,5.23,7.77])i(e*.5,u,.16,e,.095,.096,1);for(let u=0;u<12;u++){const d=3.12+u*6.82;for(const h of[-1,1])i(d+h*.31,4.85,.539,.442,6.56,.74,4);i(d,2.1,.54,1.16,.83,.76,1)}i(.5*e,8.04,.552,e,.22,.93,4);for(const[u,d]of[[7.5,14.4],[67.6,26.8]])i(u,5.24,1.19,d,.22,2.03,4),i(u,5.09,1.2,d-.05,.08,2,6),i(u,5.22,2.23,d,.139,.068,1);for(const[u,d,h,p]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){i((h+p)/2,u+1.01,d,p-h,.059,.063,1),i((h+p)/2,u+.14,d,p-h,.046,.048,1);for(let m=h;m<p;m+=1.46)i(m,u+.52,d,.033,1.04,.045,1)}const r={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},s=1.96,l=33.57,f=-4.15,c=27.8;i(c,l-.084,f-.16,11.86,.098,.128,1),i(c,l+.77,f-.22,11.86,.075,.075,1);for(const[u,d]of[..."PALACE"].entries()){const h=r[d],p=h.flat(),m=c+(2.5-u)*2.02+.76;i(m-.72,l+.44,f-.22,.075,1.15,.075,1);const v=([g,x],w)=>[m-s*g,l+s*x,w],y=mf(p.flat(),h.length>1?[h[0].length]:[]);for(const g of[f,f-.155]){const x=n(...v(p[0],g),5);for(const w of p.slice(1))n(...v(w,g),5);for(const w of y)a.push(x+w)}for(const g of h)g.forEach((x,w)=>{const b=g[(w+1)%g.length];t(v(x,f),v(b,f),v(b,f-.155),v(x,f-.155),5)})}}const o2=73,a2=962.57,pm=1044.04;function mm(){const e=[],t=[],o=[];function n(d,h,p,m){const v=a2+d;return e.push(743.07+(v-1004.25)*.06035+p,h,v-p*.06035),t.push(d,h,p,m),e.length/3-1}function a(d,h,p,m,v){const y=e.length/3;for(const g of[d,h,p,m])n(...g,v);o.push(y,y+1,y+2,y,y+2,y+3)}const i=pm-a2,r=i/o2;function s(d,h,p,m,v,y){a([d,p,v],[d,m,v],[h,m,v],[h,p,v],y)}function l(d,h,p){a([0,d,.09],[i,d,.09],[i,d,h],[0,d,h],p)}for(let d=0;d<6;d++){const h=9.74+d*2.965,p=h-.89,m=h+.89;s(0,i,p,m,.09,0);for(let v=0;v<=o2;v++){const y=v*r;s(y-.041,y+.041,p,m,.162,1);for(const g of[y-.041,y+.041])a([g,p,.09],[g,m,.09],[g,m,.162],[g,p,.162],1)}for(const v of[p,m])l(v,.27,2),s(0,i,v-.034,v+.034,.273,1);s(0,i,m,d===5?26.59:p+2.965,.27,2)}s(0,i,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const d of[0,i])a([d,8.15,.04],[d,26.59,.04],[d,26.59,.27],[d,8.15,.27],2);um(i,a,s,n,o);const f=new se;f.setIndex(o),f.setAttribute("position",new Z(e,3)),f.setAttribute("panel",new Z(t,4)),f.computeBoundingBox();const c=new Q({uniforms:{daylight:W,...zn,...ln,...ve,waveTime:We},side:$e,vertexShader:`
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
   ${Me}
   ${be}
   ${E0}
   ${Ui}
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
   }`}),u=new ye(f,c);return u.name="Palace · Eteläranta 10",u.layers.enable(1),u}const vm=`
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
`;function gm(){const e=[],t=[],o=[],n=[];let a=893;const i=()=>(a=a*16807%2147483647)/2147483647;for(let s=0;s<16;s++)for(let l=0;l<16;l++){const f=(l+i())/16,c=(s+i())/16,u=.061+.055*i(),d=i()*6.283;for(let h=0;h<2;h++){const p=u*(1-h*.114),m=d+h*1.57,v=.106+.051*i(),y=.79+.36*i(),g=e.length/3,x=Math.floor(i()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((x+.5+.48*w)*.25,b),e.push(f,w,c),n.push(p,m,v,y);o.push(g,g+1,g+2,g+2,g+1,g+3)}}const r=new se;return r.setAttribute("position",new Z(e,3)),r.setAttribute("blade",new Z(n,4)),r.setAttribute("uv",new Z(t,2)),r.setIndex(o),r}let n2,i2;function xm(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const n=()=>(o=o*16807%2147483647)/2147483647;for(let i=0;i<4;i++)for(let r=0;r<36;r++){const s=128*i+20+88*n(),l=n()*2-1,f=128*i+Math.min(119,Math.max(9,s-128*i+l*24)),c=5+51*n(),u=1+n()*2;t.fillStyle="rgb("+Math.round(98+n()*157)+",0,0)",t.beginPath(),t.moveTo(s-u,96),t.quadraticCurveTo(s-u+l*8,c+18,f,c),t.quadraticCurveTo(s+u+l*8,c+18,s+u,96),t.fill()}const a=new Gt(e);return a.premultiplyAlpha=!0,a}function ym(e,t){const{ground:o,grid:n}=e,i=e.compact?6:10,r=i+6;i2??(i2=xm());const s=new Q({uniforms:{daylight:W,waveTime:We,turf:{value:i2},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:$e,alphaToCoverage:!0,vertexShader:`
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
  `});n2??(n2=gm());const l=new Ae(n2,s,r*r);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let f,c;const u=(h,p)=>N4(n,h,p),d=new De;return h=>{const p=h.position.x-l.position.x,m=h.position.z-l.position.z;if(p<-i||p>ba+i||m<-i||m>ba+i||Math.abs(h.position.y-u(p,m))>i+3){l.visible=!1;return}const v=Math.floor(p/2),y=Math.floor(m/2);if(v!==f||y!==c){f=v,c=y;let g=0;for(let x=v-r/2;x<v+r/2;x++)for(let w=y-r/2;w<y+r/2;w++){if(x<0||w<0||x>=608||w>=608||(x-v)**2+(w-y)**2>(i/2+2)**2)continue;const b=x*2,M=w*2,k=Math.floor((b+1)*768/ba)+768*Math.floor((M+1)*768/ba);t[k>>3]&1<<(k&7)&&(d.elements[0]=u(b,M),d.elements[1]=u(b+2,M),d.elements[2]=u(b,M+2),d.elements[3]=u(b+2,M+2),d.elements[4]=(x*71+w*937)%1021/1021,d.elements[5]=(x*581+w*43)%1031/1031,d.setPosition(b,0,M),l.setMatrixAt(g++,d))}l.count=g,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}const p3=new Map,il=new Map,za=32,Ka=1216/za,s2=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function m3(e,t,o){r2(p3,e,t),r2(il,e,o)}function r2(e,{x:t,y:o},n){const a=o*65536+t;if(!(n!=null&&n.length)){e.delete(a);return}const i=new Array(Ka*Ka),r=new Map,s=e===il?9:6,l=t*1216,f=o*1216;function c(d){var y;const h=Math.max(0,Math.floor((Math.min(d.a,d.u)-l-s)/za)),p=Math.min(Ka-1,Math.floor((Math.max(d.a,d.u)-l+s)/za)),m=Math.max(0,Math.floor((Math.min(d.b,d.v)-f-s)/za)),v=Math.min(Ka-1,Math.floor((Math.max(d.b,d.v)-f+s)/za));for(let g=m;g<=v;g++)for(let x=h;x<=p;x++)(i[y=g*Ka+x]??(i[y]=[])).push(d)}function u(d,h,p,m){const v=s2(d,h);r.has(v)||r.set(v,[]);const y=Math.hypot(p-d,m-h);if(y<.1)return;const g={a:d,b:h,u:p,v:m,length:y,dx:(p-d)/y,dz:(m-h)/y};return r.get(v).push(g),g}for(let d=0;d<n.length;d+=4){const h=n[d]+1216*t,p=n[d+1]+1216*o,m=n[d+2]+1216*t,v=n[d+3]+1216*o,y=u(h,p,m,v);y&&(y.reverse=u(m,v,h,p),y.reverse.reverse=y,c(y))}for(const d of r.values())for(const h of d){let p=.59;for(const m of r.get(s2(h.u,h.v))||[]){const v=h.dx*m.dx+h.dz*m.dz;v>p&&(p=v,h.next=m)}}e.set(a,{cells:i,left:l,top:f})}const l2=Array.from({length:4},()=>new Float64Array(2));function c2(e,t,o){for(let n=0;n<24&&t>e.length&&e.next;n++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const bs=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),f2=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function v3(e,t,o,n){const a=e.get(Math.floor(t.z/1216)*65536+Math.floor(t.x/1216));if(!a)return;const i=a.cells[Math.floor((t.x-a.left)/za)+Ka*Math.floor((t.z-a.top)/za)];if(!i)return;const r=t.angle*Math.PI/180,s=Math.sin(r),l=-Math.cos(r);let f=1/0,c,u;for(const x of i){const w=x.dx*s+x.dz*l;if(Math.abs(w)<.64)continue;const b=Math.min(x.length,Math.max(0,(t.x-x.a)*x.dx+(t.z-x.b)*x.dz)),M=x.a+b*x.dx,k=x.b+b*x.dz,P=(t.x-M)**2+(t.z-k)**2;if(P>(n?81:36))continue;const A=o?Math.min(n?26:5,Math.abs((M-o.x)*x.dz-(k-o.z)*x.dx)*(n?6:1.6)):0,z=P+12*(1-Math.abs(w))+A;z>=f||(f=z,c=w>0?x:x.reverse,u=w>0?b:x.length-b)}if(!c)return;const d=c.reverse,h=(x,w=0)=>x+u>=0?c2(c,u+x,l2[w]):c2(d,c.length-u-x,l2[w]);if(n){[t.x,t.z]=h(0);const x=$t/2,w=h(x/2),b=h(-x/2,1),M=bs(w,b),k=P=>{const[A,z]=h(P);return(A-t.x)*Math.cos(M)-(z-t.z)*Math.sin(M)};return t.railOffsets=[k(x),k(x/2),k(-x/2),k(-x)],t.angle=(360-M*180/Math.PI)%360,{x:t.x,z:t.z}}const p=h(14),m=h(14/3,1),v=h(-14/3,2),y=h(-14,3),g=bs(m,v);return t.x=(m[0]+v[0])*.5,t.z=(m[1]+v[1])*.5,t.angle=(360-g*180/Math.PI)%360,t.hinges=[f2(bs(p,m),g),f2(bs(v,y),g)],{x:t.x,z:t.z}}function wm(e,t){return v3(p3,e,t,!1)}function bm(e,t){return v3(il,e,t,!0)}function Mm(e){const t=[],r=u=>459.96-(u-110)*.0476;function s(u,d,h,p,m,v,y,g=0){const x=new _a().setFromEuler(new Ia(0,.0475,g,"YXZ"));t.push([new De().compose(new U(u,d,h),x,new U(p,m,v)),new Ce(y).convertLinearToSRGB()])}const l=82.5/40;for(let u=0;u<=40;u++){const d=110.35+u*l;if(s(d,34.71,r(d)+.99,.088,1.93,.11,11318711),u===40)break;const h=d+l/2;for(const p of[-1,1])s(h,35.04,r(h)+.99,Math.hypot(l,1.18),.063,.075,11318711,p*Math.atan2(1.18,l));s(d,34.18,r(d)+1.48,.11,.14,1.27,6186345)}for(const u of[34.45,35.65])s(151.6,u,r(151.6)+.99,82.64,.092,.125,11318711);for(const u of[133,169.5]){const d=u===133?43.9:28.6;s(u,34.73,r(u)+8,d,.15,.86,6186345);for(const h of[7.6,8.4]){s(u,35.46,r(u)+h,d,.04,.045,3356995);for(let p=-d/2;p<d/2;p+=2.5)s(u+p,34.8,r(u+p)+h,.044,1.42,.043,6186345)}}for(const[u,d,h,p,m]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){s(u,34.84,d,h+.35,1.11,p+.34,3356995),s(u,35.67,d,h,.92,p,11318711),s(u,36.16,d,h+.09,.07,p+.09,m?3356995:14277071);for(const v of[-1,1]){for(let y=0;y<6;y++)s(u+v*h*.5,35.41+.09*y,d,.046,.048,p-.16,6186345);s(u,36.22,d+v*(p*.5-.08),h,.055,.067,6186345)}if(m){for(let v=0;v<20;v++){const y=(v+.5)*Math.PI/10,g=.82*Math.cos(y),x=.82*Math.sin(y);s(u+g,36.26,d+x,.082,.14,.08,11318711)}for(let v=-6;v<=6;v++)s(u,36.22,d+v*.12,2*Math.sqrt(.62-(v*.12)**2),.034,.058,6186345)}else s(u,36.21,d,h,.052,.044,6186345)}const f=new fe;f.setAttribute("part",new D0(new Uint8Array(f.attributes.position.count).fill(6),1));const c=new Ae(f,e,t.length);return t.forEach(([u,d],h)=>{c.setMatrixAt(h,u),c.setColorAt(h,d)}),c.layers.enable(1),c.computeBoundingSphere(),c}function da(e,t,o,n,a){const i=new fe(t,n-o,a).translate(0,(n+o)/2,0);return i.setAttribute("part",new D0(new Uint8Array(i.attributes.position.count).fill(e),1)),i}const g3=[Wt([da(0,1.42,-.07,.06,.92),da(1,1.32,.06,.21,.82)]),Wt([da(0,2.1,-.08,.14,1.28),da(2,1.96,.14,1.02,1.16),da(3,2,1.02,1.09,1.19)]),Wt([da(4,.64,-.42,.84,.56),da(5,.78,.84,.94,.72)])],x3=new Q({uniforms:{daylight:W,...ve},vertexShader:`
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
   ${Me}
   ${be}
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
   }`});function zm(){return Mm(x3)}function km(e,t){const o=new Ae(g3[t],x3,e.length),n=new De;for(let s=0;s<e.length;s++){const[l,f,c,u,d,h,,p]=e[s],m=Math.cos(u)*p,v=Math.sin(u)*p,y=t===2?0:d*m+h*v,g=t===2?0:h*m-d*v;n.set(m,0,-v,l,y,p,g,f,v,0,m,c,0,0,0,1),o.setMatrixAt(s,n)}o.layers.enable(1),o.computeBoundingSphere();const{center:a,radius:i}=o.boundingSphere,r=new L0;return r.position.copy(a),o.position.copy(a).multiplyScalar(-1),r.addLevel(o,0),r.addLevel(new Po,i+780,.03),r}async function Sm(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const n=await Te("/roofs/"+e.key+".json",{signal:t.signal});if(!n.ok)throw Error(n.status);const a=await n.json();if(t.signal.aborted)return;for(let i=0;i<g3.length;i++){const r=a.filter(([l,,f,,,,c])=>c===i&&!(e.copper&&l>175&&l<180&&f>457&&f<463));if(!r.length)continue;const s=km(r,i);e.group.add(s),o.groups.push(s)}Jo()}catch(n){t.signal.aborted||console.warn("Roof details unavailable",n)}}function Am(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,Jo()}}const y3=new lo,Pm=new Q({uniforms:{daylight:W,viewport:{value:y3}},transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0,vertexShader:`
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
 }`});function Cm(e,t){if(!(t!=null&&t.length))return;const o=new D1;o.setAttribute("position",new Z([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const n=new ui(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new Ze(n,3,0)),o.setAttribute("endPoint",new Ze(n,3,3)),o.setAttribute("gauge",new Ze(n,2,6)),o.boundingSphere=new nt(new U(608,55,608),870);const a=new ye(o,Pm);a.position.set(e.x*1216,0,e.y*1216),a.onBeforeRender=i=>i.getDrawingBufferSize(y3),a.visible=!1,e.group.add(a),e.wires=a}function Tm(e,t){const o=[],n=[];function a(u,d,h,p,m){for(const v of[u,d,h,u,h,p])o.push(...v),n.push(m)}function i(u,d,h,p,m){const v=(g,x,w)=>[u+g*m+w*p,d+x,h-g*p+w*m];function y(g,x,w,b,M,k,P,A=0){const z=R=>v(g+(R&1?b:-b)*.5,x+(R&2?M:-M)*.5+(R&4?A:-A)*.5,w+(R&4?k:-k)*.5),S=z(0),_=z(1),L=z(2),C=z(3),T=z(4),F=z(5),I=z(6),D=z(7);a(S,L,C,_,P),a(T,F,D,I,P),a(L,I,D,C,P),a(S,_,F,T,P),a(S,T,I,L,P),a(_,C,D,F,P)}return{pt:v,box:y}}for(const{ux:u,uz:d,stop:h}of e){if(!h)continue;const{x:p,z:m,tail:v}=h,y=J(p,m),{box:g,pt:x}=i(p,y,m,u,d);for(const w of[-1,1]){const b=w*.762;for(let M=-12;M<v;M+=4){const k=Math.min(M+4,v),P=_=>{const[L,,C]=x(b,0,_);return J(L,C)-y},A=P(M),z=P(k),S=(A+z)/2;g(b,S+.017,(M+k)/2,.083,.15,k-M,1,z-A),g(b,S+.102,(M+k)/2,.073,.035,k-M,2,z-A)}g(b,.18,2.25,.25,.19,4.14,3),g(b,.33,2.25,.165,.22,4.08,4),g(b,.85,.58,.21,1.08,.29,4),g(b,1.35,1.14,.2,.17,1.43,4),g(b,.874,2.57,.196,.24,2.26,4,-.92),g(b,.86,1.63,.153,.18,1.71,4,.86),g(b,.5,3.8,.26,.23,.49,4);for(const M of[.47,1.15,2.4,3.45,4.04])g(b,.229,M,.34,.23,.149,3),g(b+w*.176,.25,M,.034,.074,.079,2);g(b,1.105,.255,.47,.48,.29,1),g(b,1.105,.114,.52,.52,.15,3),g(b,1.1,.022,.49,.49,.044,0)}for(const w of[.55,1.67,3.84])g(0,w>2?.48:1.32,w,1.53,.174,.159,4);g(0,1.082,.524,2.3,.345,.216,4),g(0,1.107,.388,.79,.292,.061,3),g(0,1.107,.348,.68,.193,.038,5);for(const w of[-1,1])g(w*.24,1.107,.321,.13,.194,.022,6)}const r=Math.atan2(4.55,83.01),{box:s}=i(92.72,0,167.45,Math.sin(r),Math.cos(r));s(-41.56,Ls-.095,18.64,83.16,.22,37.36,7),s(-73.6,6.86,.26,19.1,7.66,.52,8),s(-64,6.86,18.74,.35,7.66,37.45,8),s(-32.08,6.86,37.12,64.16,7.66,.44,8),s(-32.08,4.02,32.26,64.12,.66,9.3,9),s(-32,10.36,.04,64,.58,.39,3),s(-.085,10.36,18.66,.32,.58,37.32,3);for(let u=0;u<5;u++){const d=u===0?.032:-12.54-(u-1)*15.96;s(d,10.15,18.54,.8,.68,37.05,7);for(const h of[1.05,13.54,26.03,36.4])s(d,6.95,h,.56,6.99,.64,7),s(d,4.86,h,.62,1.25,.7,3),s(d,5.46,h,.625,.102,.706,4),s(d,9.71,h,.87,.49,.94,7)}for(let u=0;u<8;u++){const d=-4.63-u*8;for(let h=0;h<6;h++){const p=3.12+h*6.04;s(d,10.28,p,.37,.28,3.66,3),s(d,10.108,p,.28,.09,3.55,10)}}for(let u=0;u<6;u++)s(-32,9.85,1.14+6.04*u,64,.31,.22,3);const l=new se;l.setAttribute("position",new Z(o,3)),l.setAttribute("finish",new D0(n,1));const f=new Q({uniforms:{daylight:W,grain:t,...ve},side:$e,vertexShader:`
    attribute float finish;
    flat varying float kind;
    varying vec3 p;
    void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
    uniform bool daylight;
    uniform sampler2D grain;
    flat varying float kind;
    varying vec3 p;
    ${Me}
    ${be}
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
    }`}),c=new ye(l,f);return c.name="Central station track ends",c.layers.enable(1),c}let Xn;const w3={value:null},b3={value:!1};let d2=!1;function Im(e,t,o){li(),!(d2||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(d2=!0,ea("/ravintola.jpg",!0,n=>{w3.value=n,b3.value=!0}))}function _m(){if(Xn)return Xn;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return Xn=new Gt(e),Xn.anisotropy=4,Xn}function Lm(e,t,o){e.concourse=o.map(({attributes:a,center:i,radius:r},s)=>{const l=s===1,f=new se;for(const[d,{array:h,itemSize:p}]of Object.entries(a))f.setAttribute(d,new ze(h,p));f.boundingSphere=new nt(new U().fromArray(i),r);const c=new Q({uniforms:{daylight:W,...ve,hands:cu,minerals:Bf,...zn,granitePhoto:w3,graniteReady:b3,signs:{value:_m()}},transparent:l,depthWrite:!l,vertexShader:`
 varying vec2 plate;attribute vec4 pigment;varying vec4 tint;varying vec3 N,P;
 void main(){plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${Me}
 ${Ui}
${be}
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
 gl_FragColor=vec4(airlight(eye,c),${l?".43":"1."});}`}),u=new ye(f,c);return s===2&&(e.entrance=u),l||(u.layers.enable(1),u.onBeforeRender=s===2?Im:li),e.group.add(u),u});const n=Tm(t,e.ground.material.uniforms.grain);n.geometry.computeBoundingSphere(),e.trackEnds=n,e.group.add(n),e.concourse.push(n),Fh(e,J)}const h2=[2558.06,2825.84],Fm=Math.atan2(.0609,.99814),Dm=`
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
#endif`;function Rm(){const e=[],t=[];function o(r,s,l,f,c){for(const u of[r,s,l,r,l,f])e.push(...u),t.push(c)}const n=[[-2.45,1.58,-1,0]];for(let r=0;r<=32;r++){const s=Math.PI*(1-r/32);n.push([2.45*Math.cos(s),6.04+2.45*Math.sin(s),Math.cos(s),Math.sin(s)])}n.push([2.45,1.58,1,0]);for(let r=1;r<n.length;r++){const s=(c,u,d)=>{const[h,p,m,v]=n[c];return[h+m*u,p+v*u,d]},l=r-1,f=r;o(s(l,0,6.8),s(f,0,6.8),s(f,0,19.18),s(l,0,19.18),0);for(const[c,u]of[[6.8,-1],[19.18,1]]){const d=c+u*.27;o(s(l,0,c),s(f,0,c),s(f,0,d),s(l,0,d),1),o(s(l,0,d),s(f,0,d),s(f,.47,d),s(l,.47,d),r%2===0?2:1),o(s(l,.47,d),s(f,.47,d),s(f,.47,c-u*.08),s(l,.47,c-u*.08),1)}}const a=new se;a.setAttribute("position",new Z(e,3)),a.setAttribute("tone",new Z(t,1));const i=new ye(a,new Q({uniforms:{daylight:W,...ve},side:$e,vertexShader:`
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
    ${be}
    ${Me}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      float deep=min(1.,abs(local.z-13.)/6.);
      vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
      if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
      c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`}));return i.position.set(h2[0],0,h2[1]),i.rotation.y=-Fm,i.layers.enable(1),i.layers.enable(2),i}const u2=[2622.58,2941.96],Em=Math.atan2(.475,.88),jm=`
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
#endif`;function Um(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function qm(){const e=[];function a(c,u,d,h,p,m=0){const v=c.index?c.toNonIndexed():c;v.translate(u,d,h);const y=v.attributes.position.count,g=new Float32Array(y*4),x=new Ce(p).convertLinearToSRGB();for(let w=0;w<y;w++)g.set([x.r,x.g,x.b,m],4*w);v.setAttribute("finish",new ze(g,4)),e.push(v)}function i(c,u,d,h,p,m=0,v=32){a(new ne(u,c,h-d,v),0,(h+d)/2,0,p,m)}for(const[c,u,d,h]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])a(new fe(u,d,u-.08),-.04,c,.1,h);for(let c=0;c<4;c++){const u=c*Math.PI/2,d=(p,m)=>[Math.sin(u)*p-.04,m,Math.cos(u)*p+.1],h=new mi(1.33,.11,6,40).rotateY(u);a(h,...d(6.095,39.85),13945534);for(const p of[0,Math.PI/2])a(new fe(2.36,.071,.056).rotateZ(p).rotateY(u),...d(6.155,39.85),3425863)}i(1.69,1.56,52.74,53.01,5537916),i(1.69,1.69,53.01,53.15,3425863),i(1.06,1.06,53.13,53.49,5537916),i(.89,.89,53.49,54.53,7509144,1,16),i(1.05,1.05,54.53,54.68,3425863),i(1.08,.24,54.68,55.18,5537916),i(.122,.061,55.16,56.12,3425863);for(let c=0;c<16;c++){const u=c*Math.PI/8;for(const[d,h,p,m]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])a(new ne(m,m,p,6),d*Math.sin(u),h+p/2,d*Math.cos(u),3425863)}for(const c of[53.53,54.04])a(new mi(1.55,.026,5,32).rotateX(Math.PI/2),0,c,0,3425863);const r=new Po;r.position.set(u2[0],0,u2[1]),r.rotation.y=-Em;const s={value:0},l=new ye(Wt(e),new Q({uniforms:{daylight:W,...ve,lamp:s},vertexShader:`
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
    ${be}
    ${Me}
    void main(){
      vec3 n=normalize(N), eye=cameraPosition-p;
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
      if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`}));l.layers.enable(1),l.layers.enable(2),r.add(l);const f=new ye(new xe(1,1),new Q({uniforms:{lamp:s,daylight:W},depthWrite:!1,transparent:!0,blending:R1,vertexShader:`varying vec2 v;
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
    }`}));return f.position.y=54,f.layers.enable(2),r.add(f),l.onBeforeRender=()=>{s.value=Um(We.value)?1:0},r.release=()=>{for(const c of r.children)c.geometry.dispose(),c.material.dispose();r.removeFromParent()},r}const p2=1/(.883**2+.469**2),ha=10266285,Uo=13949146,Hn=3621709,m2=9868431;function Vm(){const e=[];function t(a,i,r,s,l,f,c,u=0,d=0,h=0){const p=new _a().setFromEuler(new Ia(0,-Math.atan2(.469,.883)-u,d,"YXZ")),m=new De().compose(new U(-1357+(.883*a-.469*r)*p2,i,2730+(.469*a+.883*r)*p2),p,new U(s,l,f));e.push({mat:m,color:c,emit:h})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let a=1;a<o.length;a++){let p=function(v,y,g,x,w,b,M,k=0,P=0){t(i+(l-i)*v-Math.sin(u)*g,y,r+(f-r)*v+Math.cos(u)*g,x,w,b,M,u,k,P)};const[i,r,s]=o[a-1],[l,f,c]=o[a],u=Math.atan2(f-r,l-i),d=Math.hypot(l-i,f-r),h=Math.round(d/1.56);p(.5,11.67,.04,d,.33,.41,Hn),p(.5,11.91,.16,d,.14,.21,Uo);const m=Math.atan2(c-s,d);p(.5,(s+c)/2-.32,.1,Math.hypot(d,c-s),.57,.3,ha,m),p(.5,(s+c)/2-.63,.18,Math.hypot(d,c-s),.058,.09,Uo,m,1);for(let v=0;v<h;v++){const y=v/h,g=s+(c-s)*y;p(y,(g+11.62)/2,.035,.063,g-11.62,.145,Hn),v%4===0&&p(y,(g+11.7)/2,.158,.104,g-11.7,.22,ha)}if(a===1||a===4)for(const v of[.18,.55,.88])p(v,6.45,-3,.82,10.48,1.08,m2),p(v,11.18,-3,1.38,.96,2.1,Hn),p(v,3.06,-3,1.09,1.12,1.37,m2),p(v,3.72,-3,.93,.27,1.16,15181359)}const n=(a,i,r,s,l,f,c=.18,u=0)=>t(10.415+a,i,-64.64+.00234*a-c,r,s,l,f,.00234,0,u);for(let a=-9;a<=9;a++)n(a*1.55,11.3,.085,16.35,.18,a%3===0?ha:Hn,.088),a%3===0&&n(a*1.55,15.28,.14,8.48,.36,Uo,.24);for(const a of[6.65,10.8,15.2,19.49])n(0,a,29.88,.124,.23,ha,.12);n(0,11.38,29.94,1.15,.42,7424050,.24);for(let a=-95;a<=95;a++)n(a*.155,11.38,.129,1.12,.055,a%3?11500626:11633755,.474);n(0,10.84,29.92,.057,.086,Uo,.49,1),n(0,19.6,30.2,.23,.44,Uo,.16);for(const a of[-9.3,-3.1,3.1,9.3]){n(a,6.23,4.76,.64,1.26,Hn,.72),n(a,5.92,4.54,.08,.23,Uo,1.2,1),n(a,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])n(a+i*2.25,4.48,.14,3.08,1.25,ha,.72),n(a+i*.045,4.48,.075,2.92,.122,ha,.33),n(a+i*1.12,3.34,2.19,.24,.135,ha,.33),n(a+i*1.12,4.44,2.19,.078,.135,Uo,.33),n(a+i*.17,4.4,.046,.64,.077,Uo,.44)}return e}function Nm(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new Gt(e);return o.anisotropy=4,o}function Bm(e=Nm()){const t=Vm(),o=new fe;o.setAttribute("emit",new ot(Float32Array.from(t,i=>i.emit),1));const n=new Q({uniforms:{daylight:W,signMap:{value:e},...ve},vertexShader:`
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
    ${Me}
    ${be}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
      if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`});n.addEventListener("dispose",()=>e.dispose());const a=new Ae(o,n,t.length);return t.forEach(({mat:i,color:r},s)=>{a.setMatrixAt(s,i),a.setColorAt(s,new Ce(r).convertLinearToSRGB())}),a.computeBoundingSphere(),a.layers.enable(1),a.layers.enable(2),a}const Wm=`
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
`;function $m(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new D1,o=new ui(e,8);t.setAttribute("aperture",new Ze(o,4,0)),t.setAttribute("radiance",new Ze(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new Z([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const n=new ho().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=n.expandByScalar(16).getBoundingSphere(new nt);const a={value:1},i=new Q({uniforms:{height:a,daylight:W},transparent:!0,depthWrite:!1,blending:R1,vertexShader:`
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
    }`}),r=new ye(t,i);r.name="Night windows",r.layers.enable(2),r.renderOrder=-3;const s=new Ft;return r.onBeforeRender=l=>{a.value=l.getCurrentViewport(s).w},r}function Gm(e){if(e.nightWindows&&(e.nightWindows.visible=!W.value),W.value||e.nightJob)return;const t=e.nightJob=new AbortController;Te("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let n=new Float32Array(o);if(e.key==="9327-4742"&&(n=E2(n,0)),!n.length)return;const a=$m(n);a.visible=!W.value,e.nightWindows=a,e.group.add(a)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function Om(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function Xm(e){const t=[],o=[],n=[],a=[],i=e(219.56,399.54),r=new fe,s=new ne(.5,.5,1,12),l=.05786,f=l+Math.PI/4,c=new U,u=new U,d=new Ia;let h=l;function p(g,x,w,b,M,k,P,A,z=0){const S=Math.cos(h),_=Math.sin(h),L=219.56+x*S+b*_,C=399.54+b*S-x*_;d.set(z,h,0,"YXZ");for(const T of g.index.array)c.fromBufferAttribute(g.attributes.position,T),c.set(c.x*M,c.y*k,c.z*P).applyEuler(d),u.fromBufferAttribute(g.attributes.normal,T).applyEuler(d),t.push(c.x+L,c.y+i+w,c.z+C),o.push(u.x,u.y,u.z),n.push(g.attributes.uv.getX(T),g.attributes.uv.getY(T)),a.push(A)}const m=(...g)=>p(r,...g),v=5.98-i;m(0,v-.073,0,7.92,.055,7.92,2);for(let g=0;g<4;g++){h=l+Math.PI/2*g,m(0,v-.147,3.951,8,.296,.113,0),m(0,v-.017,3.955,8,.032,.144,1),m(3.84,(v-.61)/2,3.84,.186,v+.39,.186,0),m(3.85,.106,3.85,.254,.49,.254,1),p(s,3.663,v/2-.13,3.755,.119,v+.23,.119,1);for(const x of[.26,1.58,2.77])m(3.715,x,3.76,.241,.038,.15,0);m(0,v-.23,.094,7.83,.21,.174,0);for(let x=1;x<=5;x++)m(x*.657,v-.102,1.968,.039,.096,3.91,0);m(0,v-.264,2.855,4.35,.055,.046,1)}for(let g=0;g<4;g++){h=l+g*Math.PI/2;for(const x of[-1.724,1.724])m(x,v-.182,2.855,.018,.162,.018,0);m(0,v-.296,2.855,4.35,.014,.025,0)}h=f,m(0,1.228,0,2.648,2.45,2.19,3),m(0,.026,0,2.55,.305,2.14,0),m(0,2.487,0,2.75,.102,2.28,1),m(0,2.56,0,2.77,.061,2.31,0);for(const[g,x,w,b,M]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const k=new xe,P=k.attributes.uv;for(let A=0;A<4;A++){const z=P.getY(A),S=P.getX(A);P.setXY(A,(304+S*641)/1200,1-(w+(b-w)*z)/900)}p(k,0,(g+x)/2,M,2.612,x-g,1,g===.126?4:5)}for(const g of[-1.322,1.322]){for(const x of[-1.086,1.108])m(g,1.317,x,.041,2.49,.044,1);for(let x=0;x<9;x++)m(g,1.29,-.953+x*.225,.019,2.27,.015,0)}for(const g of[-.429,.429])m(g,1.44,1.135,.045,.65,.051,0),m(g,.99,1.146,.025,.225,.039,1);for(const g of[.111,1.765,2.54])m(0,g,1.132,2.686,.032,.048,1);m(0,1.107,1.238,2.776,.046,.33,1),m(0,1.082,1.365,2.778,.028,.049,0);for(const g of[-.707,.707])m(g,2.588,1.186,1.41,.066,.094,1),m(g,2.574,1.209,1.31,.048,.077,6);for(const g of[-1.1,1.1])m(g,2.727,1.12,.041,.225,.041,1);p(s,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),m(0,1.141,-1.099,1.054,2.19,.047,0),m(0,1.141,-1.13,.97,2.128,.035,3);for(let g=0;g<13;g++)m(.07,1.59+g*.029,-1.156,.516,.019,.036,0);for(const g of[-1.06,0,1.06])m(1.369,2.734,g,.035,.15,.043,0);h=l,p(s,3.172,.414,3.657,.549,1.063,.549,1),p(s,3.172,.943,3.657,.561,.078,.561,0),p(s,3.172,.984,3.657,.432,.017,.432,7);const y=new se;for(const[g,x,w]of[["position",t,3],["normal",o,3],["uv",n,2],["kind",a,1]])y.setAttribute(g,new Z(x,w));return y}function Hm(e){const t={value:null},o={value:!1},n=new Q({uniforms:{daylight:W,...ve,grain:e,picture:t,ready:o},vertexShader:`
    attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
    void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
   varying float id;varying vec3 world,n;varying vec2 st;
   uniform bool daylight,ready;
   uniform sampler2D picture,grain;
   ${be}
   ${Me}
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
   }`}),a=new ye(Xm(J),n);a.layers.enable(1);let i;return a.updatePhoto=()=>{i??(i=ea("/rautatieaseman-grilli.jpg",!0,r=>{t.value=r,o.value=!0}))},a.release=()=>{i==null||i.dispose(),a.geometry.dispose(),n.dispose()},a}const Ym=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function Zm(e={value:null}){const t=[],o=[],n=[];for(const[s,l,f,c,u]of Ym){let m=function(g,x,w,b,M){const k=t.length/3;for(const[P,A,z,S=0,_=0]of[g,x,w,b])t.push(s+P*h-z*p,A,l+P*p+z*h),o.push(S,_,M,P);n.push(k,k+1,k+2,k,k+2,k+3)},v=function(g,x,w,b,M,k){m([g,w,M,0,0],[x,w,M,1,0],[x,b,M,1,1],[g,b,M,0,1],k)},y=function(g,x,w,b,M,k=1,P=.162){v(g,x,w,b,M,k);for(const A of[g,x])m([A,w,P],[A,b,P],[A,b,M],[A,w,M],k);for(const A of[w,b])m([g,A,P],[x,A,P],[x,A,M],[g,A,M],k);P>.19&&v(g,x,w,b,P,k)};const d=Math.hypot(c-l,f-s),h=(f-s)/d,p=(c-l)/d;y(0,d,1.66,19.09,.166,0,-.08);for(const[g,x,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])y(0,d,g,x,w,b);for(let g=0;g<d-.52;g+=.57)y(g,g+.15,17.92,18.82,.38,1,.313);if(u.length>1){const g=s<850?.194:d-.194;y(g-.062,g+.062,2.51,17.92,.47,5,.329);for(let x=3;x<17.5;x+=2.38)y(g-.087,g+.087,x,x+.056,.494,2,.294)}for(const g of u){const x=g/16,w=u.length===1,b=g===39||g===239;for(const[M,k]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const P=M===11.03;if(M===6.51&&w)continue;const A=b&&M===6.51?7.53:M;v(x-.65,x+.65,A,k,.192,3);for(const z of[-1,1]){const S=x+z*.705;y(S-.075,S+.075,A-.06,k+.085,.315),P&&y(S-.055,S+.055,A-.44,A-.08,.37)}if(y(x-.65,x+.65,k,k+.083,.315),y(x-.809,x+.809,A-.137,A,.391),P&&(y(x-.903,x+.903,k+.12,k+.25,.421),y(x-.969,x+.969,k+.25,k+.34,.501),b||w))for(const z of[-1,1]){const S=x+z*.99;m([S,k+.32,.42],[x,k+.89,.42],[x,k+1.02,.42],[S,k+.45,.42],1)}}if(w||b){const M=w?1.27:.723,k=w?6.97:4.99;v(x-M,x+M,2.1,k,.293,4);for(const P of[-1,1]){const A=x+P*.124;y(A-.028,A+.028,3.54,3.91,.37,8,.296);const z=x+P*(M+.15);y(z-.135,z+.135,2.17,k+.16,.48),y(z-.21,z+.21,k-.13,k+.18,.567)}if(y(x-M-.43,x+M+.43,k+.18,k+.41,.62),w){for(const P of[-1,1]){const A=x+P*1.52;y(A-.116,A+.116,2.33,6.83,2.488,2,2.256),y(A-.178,A+.178,2.2,3.012,2.55,1,2.19)}for(const P of[-1,1]){const A=x+P*1.859;m([A,7.165,2.74],[A,7.165,.24],[A,8.295,.24],[A,7.747,1.49],5)}y(x-1.83,x+1.83,6.83,7.17,2.74,5,.24),m([x-1.88,7.17,2.74],[x+1.88,7.17,2.74],[x+1.88,8.295,.24],[x-1.88,8.295,.24],5),y(x-.051,x+.051,18.9,27.34,0,1,-.101);for(let P=0;P<24;P++){const A=(z,S)=>[x+z*.143,24.93+S*2.15,0,z/24,S];m(A(P,0),A(P+1,0),A(P+1,1),A(P,1),6)}}}else v(x-.532,x+.532,3.065,3.84,.236,7),y(x-.61,x+.61,3.84,3.93,.273)}}const a=new se;a.setIndex(n),a.setAttribute("position",new Z(t,3)),a.setAttribute("panel",new Z(o,4));const i=new Q({uniforms:{grain:e,daylight:W,...ln,...ve,waveTime:We},side:$e,vertexShader:`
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
  ${Me}
  ${E0}
  ${be}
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
  }`}),r=new ye(a,i);return r.layers.enable(1),r.name="Pohjoisesplanadi 7",r}function Km(){const e=[],t=[],o=[.232,.208,.164],n=[.115,.123,.114],a=[.66,.47,.29],i=[.67,.656,.62],r=[.87,.843,.757],s=[1,.872,.679];function l(d,h,p,m,v,y,g,x=0,w=[0,0,0,0]){const[b,M]=Fs((d+h)/2,(v+y)/2),k=h-d,P=m-p,A=y-v,z=new De().set(Zo*k,0,Yo*A,b,0,P,0,(p+m)/2,-Yo*k,0,Zo*A,M,0,0,0,1);(x===5?t:e).push({matrix:z,color:g,kind:x,region:w})}const f=[.34,.372,.338],c=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,f);for(let d=0;d<15;d++){const h=.24+d*2.777;if(l(h-.097,h+.097,10.72,31.12,.202,.443,o),l(h-.052,h+.052,10.72,31.12,.438,.46,f),d!==14)for(let p=0;p<5;p++){const m=11.42+p*4.038;l(h+.114,h+2.665,m,m+2.91,.222,.278,c),l(h+.21,h+2.569,m+.111,m+2.806,.276,.29,n,6),l(h+.108,h+2.67,m-.066,m+.04,.242,.447,f),l(h+.108,h+2.67,m-.095,m-.058,.425,.456,o),l(h+.108,h+2.67,m+2.911,m+2.946,.22,.33,o)}}for(const[d,h]of[[0,25.44],[30.9,40.09]])l(d,h,4.98,10.72,-6.45,-6.32,r);l(25.44,30.9,9.12,10.72,-6.45,-6.32,r),l(25.4,31,5.1,9.42,-12.1,-11.99,a),l(25.4,31,9.15,9.34,-12,-6.34,r),l(25.4,31,5.08,6.35,-12,-6.4,i,4);for(const d of[25.39,30.81]){l(d,d+.12,5.08,9.18,-12,-6.35,r);for(let h=0;h<5;h++)l(d-.04,d+.16,6.1,9.16,-7.2-h,-7.14-h,a)}for(let d=0;d<6;d++)l(25.5,30.81,6.42+d*.38,6.76+d*.38,-11.95,-11.72,r,2,[0,96+d%4*128,1800,124]),l(25.47,30.82,6.36+d*.38,6.42+d*.38,-12,-11.69,a),l(26.02,30.2,9.11,9.16,-6.71-d*.86,-6.63-d*.86,s,1);for(const d of[0,39.96])l(d,d+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,i,4),l(.05,16.98,5.02,6.92,-3.18,.09,i),l(16.95,40.03,5.05,6.35,-3.19,.03,i,4),l(0,40.08,9.93,10.04,-6.42,.2,r),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,n);for(let d=1;d<30;d++)l(d*1.345,d*1.345+.009,10.06,10.64,.225,.238,n);l(19,37,10.051,10.641,.24,.253,r,3,[0,0,2048,88]);function u(d,h,p,m,v=!1){l(d,h,p,9.91,m-.025,m,r,5);for(const y of[d,h])l(y-.046,y+.046,p-.04,9.97,m-.09,m+.062,o);for(const y of[p+.06,9.84,...v?[8.76]:[]])l(d,h,y-.044,y+.044,m-.06,m+.055,n);if(v){const y=(d+h)/2;l(y-.038,y+.038,p,8.76,m-.077,m+.068,o);for(const g of[y-.142,y+.142]){l(g-.018,g+.018,6.91,7.77,m+.115,m+.148,[.801,.648,.391]);for(const x of[7.03,7.65])l(g-.016,g+.016,x,x+.03,m+.02,m+.14,o)}l(d+.07,h-.07,8.94,9.43,m+.017,m+.033,r,2,[0,850,1024,160])}}for(let d=0;d<6;d++)u(.17+d*2.78,.17+(d+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let d=0;d<8;d++)u(17.06+d*2.85,17.06+(d+1)*2.85,6.098,-3.14,d===3||d===4);for(const d of[22.47,33.47])l(d-.31,d+.31,5.12,9.96,-.73,-.125,i),l(d-.32,d+.32,5.11,6.46,-.75,-.1,n),l(d-.32,d+.32,9.74,9.96,-.75,-.1,o);for(let d=0;d<4;d++)for(let h=0;h<24;h++){const p=.86+h*1.66,m=-.67-d*1.56;l(p-.17,p+.17,9.857,9.94,m-.17,m+.17,n),l(p-.115,p+.115,9.848,9.861,m-.115,m+.115,s,1)}for(let d=0;d<22;d++){if(d>=14&&d<=16)continue;const h=.25+d*1.8,p=-5.85+d%3*.07;l(h,h+.045,6.16,9.14,-6.28,p+.04,a);for(let m=0;m<7;m++){const v=6.25+m*.407;l(h,h+1.79,v,v+.044,-6.29,p+.04,a),l(h+.05,h+1.78,v+.045,v+.406,-6.26,p,r,2,[(d*3+m)%4*512,96+128*((d+m)%4),505,124])}l(h,h+1.79,9.13,9.2,-6.3,p+.1,a)}for(let d=0;d<11;d++){const h=d<6?.61+d*2.78:17.65+(d-6)*2.84+(d>=9?5.7:0),p=d<6?-.43:-3.7,m=d<6?6.96:6.23;l(h,h+1.85,m,m+.52,p-.91,p,a);for(let v=0;v<3;v++){const y=m+.52+v*.32,g=p-v*.305;l(h-.035,h+1.89,y,y+.04,g-.33,g+.04,r);for(let x=0;x<6;x++){const w=h+.047+x*.303,b=.165+.035*((x+v+d)%3),M=(d*7+v*3+x*5)%16;l(w,w+b,y+.04,y+.285+b*.3,g-.115,g-.044,r,2,[M*128+2,642,124,188])}}}return{solids:e,glass:t}}const Qm=`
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
 }`,Jm=`
 uniform bool daylight,ready;
 uniform sampler2D grain,ink;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 ${Me}
 ${be}
 ${Ui}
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
 }`;function e6(e,t){const o=new Po;e.add(o);const n={value:!1},a={value:null},{solids:i,glass:r}=Km();for(const s of[i,r]){const l=new fe;l.setAttribute("kind",new ot(Float32Array.from(s,u=>u.kind),1)),l.setAttribute("crop",new ot(new Float32Array(s.flatMap(u=>u.region)),4));const f=new Q({vertexShader:Qm,fragmentShader:Jm,uniforms:{...ve,...zn,daylight:W,grain:t??{value:null},ink:a,ready:n},transparent:s===r,depthWrite:s!==r}),c=new Ae(l,f,s.length);s.forEach(({matrix:u,color:d},h)=>{c.setMatrixAt(h,u),c.setColorAt(h,new Ce(...d))}),c.name=s===r?"Bookstore glass":"Kirjatalo",s===r?c.renderOrder=-1:c.layers.enable(1),o.add(c)}return gi(o,[Ho(...Fs(20,.29),Yo,Zo,39.2,11.42,30.52,.62),Ho(...Fs(8.5,.041),Yo,Zo,16.7,6.93,9.91),Ho(...Fs(28.46,-3.14),Yo,Zo,22.8,6.18,9.91)]),typeof document<"u"&&(a.value=ea("/kirjatalo.webp",!1,()=>{n.value=!0})),()=>{var s;gi(o,null),o.removeFromParent();for(const l of o.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(s=a.value)==null||s.dispose()}}const t6="9326-4741-15-18652-9482";function o6(e){const t=[],o=[.855,.837,.781],n=[.632,.624,.595],a=[.295,.285,.255],i=[.52,.535,.516];function r(u,d,h,p,m,v,y){t.push({x:(u+d)/32,y:-(h+p)/32,z:(m+v)/2,w:(d-u)/16,h:(p-h)/16,d:v-m,color:y})}r(1,774,9,287,-.045,.027,[.856,.815,.709]),r(1,774,7.8,9.3,.01,.16,i),r(1,774,286,287,.012,.12,n);for(const[u,d,h]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){r(u,d,9,58,.028,.111,n);for(const[p,m]of[287,242,197,151,106].map((v,y)=>[v,y])){r(u,d,p-3,p,0,1.63,n),r(u,d,p-18,p-2,1.5,1.61,o),r(u,d,p-18.7,p-18,1.47,1.65,i),r(u,d,p-3.7,p-3,1.615,1.643,a);for(const v of[u,d-1.6])r(v,v+1.6,p-18,p-3,.02,1.51,o),r(v-.25,v+1.85,p-18.7,p-18,0,1.55,i);for(let v=u+14;v<d-2;v+=14)r(v,v+.29,p-18,p-4,1.609,1.621,n);if(r(h-12,h+12,p-46,p-3,.04,1.53,o),r(h+11,h+12.6,p-45,p,1.5,1.665,i),Math.sin(m*37+d)>.26){r(d-14,d-3,p-19,p-14,1.61,1.84,[.5,.273,.185]),r(d-14.4,d-2.6,p-20,p-19,1.6,1.86,[.29,.17,.126]);for(let v=0;v<45;v++){const y=v*2.39996+m+d,g=d-13.9+v%9*1.21,x=1.65+Math.sin(y)*.67,w=v%8===0;r(g,g+.94,p-20-x*1.52,p-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(y),.32+.11*Math.cos(y),.109]),t.at(-1).tilt=y}}}r(u-1,d+1,58,62,0,1.71,n),r(u-1,d+1,57.4,59,0,1.74,a)}for(const u of[6,150,332,514,695,773]){r(u,u+1.6,7,301,.015,.133,a);for(let d=18;d<286;d+=45)r(u-.18,u+1.78,d,d+1,.012,.15,i)}const s=new Q({uniforms:{daylight:W,...ve,grain:e},vertexShader:`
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
 ${be}
 ${Me}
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
 }`}),l=new Ae(new fe,s,t.length),f=.81942387,c=-.57318803;return t.forEach(({x:u,y:d,z:h,w:p,h:m,d:v,color:y},g)=>{if(l.setMatrixAt(g,new De().set(c*p,0,f*v,-781.120387+c*u+f*h,0,m,0,29.555105+d,-f*p,0,c*v,-815.103864-f*u+c*h,0,0,0,1)),t[g].tilt!==void 0){const x=t[g].tilt,w=new De;l.getMatrixAt(g,w);const b=new De().makeRotationFromEuler(new Ia(.87*Math.sin(x),x,.7*Math.cos(x)));w.scale(new U(1/p,1/m,1/v)).multiply(b).scale(new U(p,m,v)),l.setMatrixAt(g,w)}l.setColorAt(g,new Ce(...y))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const a6={"17-74615-37938":198,"17-74615-37939":32,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":22,"17-74619-37936":106,"17-74619-37939":216,"17-74619-37940":128,"17-74619-37943":289,"17-74620-37935":24,"17-74620-37936":80,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":74,"17-74624-37940":73,"17-74624-37942":98,"18-149234-75875":211,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1283,"9325-4740-15-18650-9481":110,"9325-4740-15-18651-9480":797,"9325-4740-15-18651-9481":2561,"9325-4741-15-18651-9482":305,"9325-4741-15-18651-9483":290,"9325-4742-15-18650-9485":528,"9325-4742-15-18651-9485":203,"9325-4743-15-18650-9486":288,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1116,"9325-4743-15-18651-9487":3050,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":113,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":97,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2129,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":293,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":44,"9326-4741-15-18652-9482":3478,"9326-4741-15-18652-9483":4995,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1035,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3550,"9326-4742-15-18652-9485":1800,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":466,"9326-4742-16-37306-18969":1542,"9326-4742-16-37306-18970":1155,"9326-4742-16-37306-18971":843,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":117,"9326-4742-17-74614-37940":202,"9326-4742-17-74614-37941":315,"9326-4742-17-74614-37942":280,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":517,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":297,"9326-4742-17-74615-37941":129,"9326-4742-17-74615-37942":269,"9326-4742-17-74615-37943":126,"9326-4742-17-74615-37944":23,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2504,"9326-4743-15-18652-9487":372,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":212,"9326-4743-16-37306-18972":231,"9326-4743-16-37306-18973":105,"9326-4743-16-37307-18973":1064,"9326-4743-17-74614-37944":217,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":198,"9326-4743-17-74615-37945":190,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2054,"9327-4740-15-18654-9481":1289,"9327-4740-15-18655-9479":75,"9327-4740-15-18655-9480":1430,"9327-4740-15-18655-9481":4473,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":156,"9327-4741-15-18654-9482":1923,"9327-4741-15-18654-9483":725,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3473,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":751,"9327-4741-16-37311-18966":124,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":216,"9327-4741-17-74622-37934":141,"9327-4741-17-74622-37935":242,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":253,"9327-4743-15-18654-9487":512,"9327-4743-15-18655-9487":198,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":357,"9327-4743-16-37309-18973":478,"9327-4743-16-37310-18973":171,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":33,"9327-4743-17-74616-37944":222,"9327-4743-17-74616-37945":213,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":295,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":334,"9327-4743-17-74619-37944":103,"9327-4743-17-74619-37945":137,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":84,"9328-4740-15-18655-9480":78,"9328-4740-15-18656-9480":849,"9328-4740-15-18656-9481":1807,"9328-4740-15-18657-9480":346,"9328-4740-15-18657-9481":2856,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1613,"9328-4741-15-18657-9483":347,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":78,"9328-4742-15-18657-9485":301,"9328-4742-16-37313-18970":300,"9328-4742-16-37313-18971":80,"9328-4742-17-74624-37940":269,"9328-4742-17-74624-37941":171,"9328-4742-17-74624-37942":260,"9328-4742-17-74625-37940":305,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":123,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":103,"9329-4744-15-18658-9488":97,"9329-4744-15-18658-9489":151},n6=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],h1=[8,16,24],sn=608;async function i6(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),n=await new Response(o).arrayBuffer();if(n.byteLength!==4+sn*sn*h1.length||new DataView(n).getUint32(0,!0)!==s6(t))throw Error("Stale city sections");return new Uint8Array(n,4)}function s6(e){let t=2166136261;for(const{key:o}of e)for(const n of o)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0}function r6(e,t){const{x:o,z:n}=t.position,a=t.matrixWorld.elements,i=t.projectionMatrix.elements,r=new Map,s=49;for(let l=0;l<s;l++){const f=(l+.5)*2/s-1,c=(f+i[8])/i[0],u=a[0]*c-a[8],d=a[2]*c-a[10],h=1.6/Math.hypot(u,d),p=u*h,m=d*h;let v=(1<<h1.length)-1;for(let y=1;y<=470&&v;y++){const g=Math.floor((o+y*p)*.5),x=Math.floor((n+y*m)*.5);if(!(g<0||x<0||g>=sn||x>=sn))for(let w=0;w<h1.length;w++){if(!(v&1<<w))continue;const b=e[g+(x+w*sn)*sn];if(!b||(v&=~(1<<w),y<95))continue;const M=(w===0?1.95:w===1?.79:.46)*(1-.68*f*f)*(1-.00155*y);r.set(b-1,(r.get(b-1)||0)+M)}}}return r}const u1=new WeakMap;function M3(e,t){const o=e.geometry;let n=u1.get(e);if(!n){if(!t.length)return;n={material:e.material,uv:o.attributes.uv},u1.set(e,n)}o.clearGroups();const a=n.uv.count;o.index||(o.setIndex(new ze(a>65535?new Uint32Array(a):new Uint16Array(a),1).setUsage(at)),o.setAttribute("uv",new ze(new Float32Array(a*2),2).setUsage(at)));const i=o.index.array,r=o.attributes.uv,s=new Uint8Array(a/3),l=[n.material];for(const{group:u,material:d}of t){const h=l.length;l.push(d);for(const[p,m,v,y,g,x]of u.spans){s.fill(h,p/3,(p+m)/3);for(let w=p;w<p+m;w++)r.setXY(w,n.uv.getX(w)*v+g,n.uv.getY(w)*y+x)}}const f=new Uint32Array(l.length);for(const u of s)f[u]+=3;let c=0;f.forEach((u,d)=>{u&&o.addGroup(c,u,d),f[d]=c,c+=u});for(let u=0;u<a;u+=3){const d=s[u/3],h=f[d];if(i[h]=u,i[h+1]=u+1,i[h+2]=u+2,f[d]+=3,!d)for(let p=u;p<u+3;p++)r.setXY(p,n.uv.getX(p),n.uv.getY(p))}r.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?l:n.material}const ni=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])ni.push({x:t,y:e,ray:new Nd,hit:null,d:0});const Yn=new ho,v2=new U;function l6(e,t,o,n=105){const a=t.position;for(const i of ni)i.ray.origin.copy(a),i.ray.direction.set(i.x,i.y,.5).unproject(t).sub(a).normalize(),i.hit=null,i.d=n;for(const i of e){i.score=0;for(const r of i.group.spans)if(Yn.min.fromArray(r,6),Yn.max.fromArray(r,9),!(!o.intersectsBox(Yn)||Yn.distanceToPoint(a)>n))for(const s of ni){if(!s.ray.intersectBox(Yn,v2))continue;const l=v2.distanceTo(a);l>=s.d||(s.hit=i,s.d=l)}}for(const{hit:i,d:r,x:s,y:l}of ni)i&&(i.score+=(1-.35*s*s-.21*l*l)/(14+r));for(const i of ni)i.hit=null;for(const i of e)i.material&&(i.score*=1.24);return e.filter(i=>i.score>0).sort((i,r)=>r.score-i.score)}function z3(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function c6(e,t){M3(e,t.filter(o=>o.material))}function f6(e,t){var n,a;H2(e);const o=e.userData.wallGroups;if(o){M3(e,[]);for(const i of o)i.wanted=!1,(n=t==null?void 0:t.residentWalls)==null||n.delete(i),(a=t==null?void 0:t.wantedWalls)==null||a.delete(i),i.material&&z3(i);delete e.userData.wallGroups}}async function k3(e,t){const o=await Te("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function S3(e,t){Z2(e.residentWalls,e.wantedWalls,o=>{z3(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)c6(o,o.userData.wallGroups)}async function d6(e,t,o){var l;const n=await(await k3(e.group.key+".webp",t)).blob();if(!e.wanted)return;const a=await Co(n,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await Mt(),!e.wanted||t.controller.signal.aborted){a.close();return}const i=new Pt(a);i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0;const r=e.mesh,s=((l=u1.get(r))==null?void 0:l.material)??r.material;e.material=new Q({uniforms:{...s.uniforms,photo:{value:i}},side:s.side,defines:s.defines,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),t.residentWalls.add(e),S3(t,new Set([r]))}function h6(e,t,o,n,a){if(!n||!a)return;const i=u=>{const d=u.geometry;return d.boundingBox||d.computeBoundingBox(),Math.max(o,d.boundingBox.distanceToPoint(n.position))},r=n.position.y>=28&&o>105,s=r?t?194:263:105;if(!e.wallIndex){if(o>s+1||e.requestedWalls||![...e.active.values()].some(u=>i(u)<=s+1))return;e.requestedWalls=!0,k3(e.blockPhotos?"blocks.json":"index.json",e).then(u=>u.json()).then(u=>{e.wallIndex=u}).catch(u=>{e.controller.signal.aborted||console.warn("Native wall unavailable",u)});return}const l=[];for(const u of e.active.values()){const d=e.wallIndex[u.name];if(d){if(e.blockPhotos||Y2(u,i(u)),!u.userData.wallGroups){const h=u.geometry.attributes.position.count;if(!d.every(p=>p.spans.every(([m,v])=>m>=0&&v>0&&m+v<=h&&m%3===0&&v%3===0)))continue;u.userData.wallGroups=d.map(p=>({mesh:u,group:p}))}for(const h of u.userData.wallGroups)h.failed||l.push(h)}}if(!l.length)return;const f=o<s+23?l6(l,n,a,s).slice(0,t?2:r?3:5):[];e.wantedWalls=new Set(f),e.residentWalls=new Set;for(const u of l)u.wanted=e.wantedWalls.has(u),u.material&&e.residentWalls.add(u);if(S3(e,new Set),e.wallBusy)return;const c=f.find(u=>!u.material);c&&(e.wallBusy=!0,d6(c,e,t).catch(u=>{e.controller.signal.aborted||(c.failed=!0,console.warn("Native wall unavailable",u))}).finally(()=>{e.wallBusy=!1}))}function sl(e,t,o){Jo();const n=e.city.map(()=>[]);for(const a of t.active.keys())for(const[i,r,s]of a.ranges)n[i].push([r,r+s]);for(let a=0;a<n.length;a++){if(o&&!o.has(a))continue;const i=e.city[a].geometry,r=i.attributes.position.count;if(!n[a].length&&!i.index)continue;if(!i.index){const f=r>65535?new Uint32Array(r):new Uint16Array(r);i.setIndex(new ze(f,1).setUsage(at))}let s=0,l=0;for(const[f,c]of n[a].sort((u,d)=>u[0]-d[0])){for(;l<f;)i.index.array[s++]=l++;l=c}for(;l<r;)i.index.array[s++]=l++;i.index.needsUpdate=!0,i.setDrawRange(0,s)}}function A3(e,t){var a,i;f6(e,t),(i=(a=e.userData).releaseShop)==null||i.call(a);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const n=e.material.uniforms.photo.value;n.image.close(),n.dispose(),e.material.dispose()}function P3(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,t.controller.abort();for(const o of t.active.values())A3(o,t);t.active.clear(),sl(e,t)}}async function x0(e,t){const o=await Te("/city/detail/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(12e3)])});if(!o.ok)throw Error(e+" HTTP "+o.status);return o}function C3(e,t){Z2(e.active,e.wanted,o=>{A3(e.active.get(o),e),e.active.delete(o);for(const[n]of o.ranges)t.add(n)})}async function u6(e,t,o,n){const[a,i]=await Promise.all([x0(o.key+".bin",t).then(M=>M.blob()),x0(o.key+".webp",t).then(M=>M.blob())]);if(!a.size||a.size%60)throw Error("Invalid city detail page");if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:r,mesh:s}=await Co(i,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:a,key:o.key,centre:e.key==="9327-4742"});if(await Mt(),!t.wanted.has(o)||t.controller.signal.aborted){r.close();return}const l=new Pt(r);if(l.flipY=!1,l.anisotropy=4,l.needsUpdate=!0,n&&r.width>=2048&&!await Nf(n,l,t.controller.signal,()=>t.wanted.has(o)))return;const f=new se,{vertices:c,bookshop:u,normals:d,min:h,max:p,center:m,radius:v}=s,y=new F0(c,5);f.setAttribute("position",new Ze(y,3,0)),f.setAttribute("uv",new Ze(y,2,3)),f.setAttribute("normal",new ze(d,3)),f.boundingBox=new ho(new U(...h),new U(...p)),f.boundingSphere=new nt(new U(...m),v);const g=e.city[0].material,x=new Q({uniforms:{...g.uniforms,roofLimit:{value:p[1]},photo:{value:l}},side:g.side,defines:g.defines,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader}),w=new ye(f,x);if(w.layers.enable(1),w.name=o.key,u&&(w.userData.releaseShop=e6(w,g.uniforms.grain)),o.key===t6){const M=o6(g.uniforms.grain);w.userData.balconies=M,w.add(M)}t.active.set(o,w),e.group.add(w);const b=new Set(o.ranges.map(([M])=>M));C3(t,b),sl(e,t,b)}const p6=new Set(n6);function m6(e){const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return x0(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(n=>n.ranges.every(([a,i,r])=>{var s;return r>0&&i>=0&&i+r<=((s=e.city[a])==null?void 0:s.geometry.attributes.position.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const Ga=new ho,Zn=new U;function v6(e,t,o,n,a,i,r){var M;if(!((M=e.city)!=null&&M.length))return;const s=e.key==="9327-4742",l=s?390:480,f=t-(e.x??0)*1216,c=o-(e.y??0)*1216,u=Math.hypot(Math.max(-f,f-1216,0),Math.max(-c,c-1216,0));if(n>l+100&&u<340&&U0())return;if(n>l+100||u>190){P3(e);return}if(!e.detailPhotos&&(n>l||u>155))return;const d=e.detailPhotos||m6(e);if(!d.pages)return;const h=[],p=a==null?void 0:a.position,m=s&&p&&i&&n<120&&p.y<22&&Math.abs(a.matrixWorld.elements[9])<.32&&t>550&&o>670;m&&!d.sectionsRequested&&(d.sectionsRequested=!0,x0("sections.bin",d).then(k=>i6(k,d.pages)).then(k=>{d.sections=k}).catch(()=>{d.controller.signal.aborted||console.warn("Using distance-based city detail")}));const v=m&&d.sections?r6(d.sections,a):null;let y=0;if(a&&i&&n>112&&a.position.y>38){const k=a.position;Zn.set(0,-.93,.5).unproject(a).sub(k),Zn.y<0&&(Zn.multiplyScalar((22-k.y)/Zn.y).add(k),y=Fe.smoothstep(n,112,175)*(1-Fe.smoothstep(k.y,142,250)))}for(const[k,P]of d.pages.entries()){if(d.failed.has(P))continue;const[A,z,S,_]=P.bounds,L=Math.hypot(Math.max(A-t,0,t-S),Math.max(z-o,0,o-_)),C=d.active.has(P)?32:0,T=(v==null?void 0:v.get(k))||0;if(T>=3){const F=1+.64*(1-Fe.smoothstep(Math.min(S-A,_-z),55,138));h.push({score:-130-T*11*F-C,page:P})}else if(L-C<225){let F=0;if(a&&i&&n<175&&(Ga.min.set(A,-2,z),Ga.max.set(S,60,_),i.intersectsBox(Ga))){const R=a.matrixWorld.elements,N=t-R[8]*132,V=o-R[10]*132,E=Math.hypot(Math.max(A-N,0,N-S),Math.max(z-V,0,V-_));F=(1-Fe.smoothstep(n,60,175))*(67+Math.max(0,157-E)*1.32)}if(y>0&&(Ga.min.set(A,0,z),Ga.max.set(S,48,_),i.intersectsBox(Ga))){const{x:R,z:N}=Zn,V=Math.hypot(Math.max(A-R,0,R-S),Math.max(z-N,0,N-_));F+=y*166*(1-Fe.smoothstep(V,0,72))}const I=s?0:105*(1-Fe.smoothstep(Math.min(S-A,_-z),10,105)),D=Math.hypot((A+S)*.5-t,(z+_)*.5-o);h.push({score:L-C+D*.15-F+I,page:P})}}const g=s?e.compact?2:4:e.compact||u>0?1:2,x=h.sort((k,P)=>k.score-P.score).slice(0,g);d.wanted=new Set(x.map(k=>k.page));const w=new Set;if(C3(d,w),w.size&&sl(e,d,w),!s&&!d.blockPhotos){for(const k of d.active.values())if(p6.has(k.name)){d.blockPhotos=!0;break}}if((s||d.blockPhotos)&&h6(d,e.compact,n,a,i),p)for(const k of d.active.values())a6[k.name]&&(k.geometry.boundingBox||k.geometry.computeBoundingBox(),Y2(k,Math.max(n,k.geometry.boundingBox.distanceToPoint(p)),p));if(d.loading)return;const b=x.find(k=>!d.active.has(k.page));b&&(d.loading=!0,u6(e,d,b.page,r).catch(k=>{d.controller.signal.aborted||(d.failed.add(b.page),console.warn("Using base municipal detail",k))}).finally(()=>{d.loading=!1}))}const g6=`
varying vec3 world,faceNormal;
varying vec2 st;
void main(){
 world=position;faceNormal=normal;
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,x6=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,aerial,copperRoof,grain;
uniform vec2 origin;
uniform bool daylight;
varying vec3 world,faceNormal;
varying vec2 st;
${Me}
${be}
${q0}
${cm}
${Wm}
${jm}
${Dm}
#ifdef WEST_OFFICES
${Yd}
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
 float mean=0.,opening=0.,nearWall=0.,paneMask=0.,closeRange=0.;
 if(farAtlas){
   if(!placeholder){
     float lum=dot(textureLod(photo,st,3.8).rgb,vec3(.26,.65,.09));
     float shade=1.-smoothstep(.162,.44,lum);
     albedo=max(vec3(.02),albedo*mix(vec3(1.),vec3(1.76,1.57,1.33),shade*vertical));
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
}`;function rl(e){const t=new Pt(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function y6(e,t,o){if(t)for(const n of e){if(await Mt(),!o())return;n.photo=rl(n.bitmap),t.initTexture(n.photo)}}function w6(e,t,o,n){e.key==="9327-4742"&&(e.copper=ea("/roofs/kaivokatu.jpg",!1,null,8),e.grill=Hm(e.ground.material.uniforms.grain),e.group.add(e.grill),e.palace=mm(),e.group.add(e.palace),e.frontage=Zm(e.ground.material.uniforms.grain),e.group.add(e.frontage),e.lattice=zm(),e.group.add(e.lattice)),e.key==="9325-4744"&&(e.terminalFrame=Bm(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=Rm(),e.group.add(e.jetty),e.church=qm(),e.group.add(e.church)),e.city=t.map(({vertices:a,bitmap:i,blob:r,small:s,normals:l,min:f,max:c,center:u,radius:d,photo:h=rl(i)},p)=>{const m=new se,v=new F0(a,5);m.setAttribute("position",new Ze(v,3,0)),m.setAttribute("uv",new Ze(v,2,3)),m.setAttribute("normal",new ze(l,4,!0)),m.boundingBox=new ho(new U(...f),new U(...c)),m.boundingSphere=new nt(new U(...u),d);const y=new Q({defines:e.key==="9327-4742"?{WEST_OFFICES:1}:e.church?{SUOMENLINNA:1}:/^932[56]-474[34]$/.test(e.key)?{WEST_TERMINAL:1}:{},vertexShader:g6,fragmentShader:x6,side:$e,uniforms:{daylight:W,...qi,...ve,...lm,roofLimit:{value:c[1]},photo:{value:h},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:n},aerial:e.ground.material.uniforms.aerial,horizon:{value:o},origin:{value:new lo(e.x*1216,e.y*1216)}}}),g=new ye(m,y);return g.layers.enable(1),g.userData.source=r,s&&(g.userData.upgrade="/city/base/"+e.key+"-"+p+".webp"),g.userData.original="/city/"+e.key+"-"+p+".webp",e.group.add(g),g})}function b6(e){var t,o,n;Om(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),P3(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const a of e.city||[]){(n=a.userData.fetch)==null||n.abort(),a.userData.source=null,a.userData.full=null;const i=a.material.uniforms.photo.value;i.image.close(),i.dispose(),a.geometry.dispose(),a.material.dispose()}}let br=0;function M6(e,t,o,n,a,i,r){if(!e.city)return;Gm(e),e.grill&&Math.hypot(t-219.56,o-399.54,n)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,n)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,n)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,n)<1200),e.lattice&&(e.lattice.visible=n<590&&Math.hypot(t-152,o-463)<575),v6(e,t,o,n,a,i,r);const s=e.compact?1024:2048;for(const l of e.city){if(br>=2)return;const{min:f,max:c}=l.geometry.boundingBox,u=Math.hypot(Math.max(f.x-t,t-c.x,0),Math.max(f.z-o,o-c.z,0),n*.6),d=l.material.uniforms.photo,h=u<440?s:u>690?s/2:d.value.image.width;if(h<d.value.image.width&&n>720&&Math.max(f.x-t,t-c.x,f.z-o,o-c.z)<440&&U0())continue;const p=l.userData;if(p.loading||h===d.value.image.width||!p.source)continue;p.loading=!0,br++;const m=h===1024&&p.upgrade?Te(p.upgrade,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}).then(v=>(p.source&&(p.source=v,p.upgrade=null),v)):h<=1024?p.source:p.full??(p.full=Te(p.original,{signal:(p.fetch=new AbortController).signal}).then(v=>{if(!v.ok)throw Error(v.status);return v.blob()}));Promise.resolve(m).then(v=>Co(v,{resizeWidth:h,resizeQuality:"high"})).then(async v=>{if(await Mt(),!p.source){v.close();return}const y=rl(v);if(r&&v.width>=2048&&!await Nf(r,y,p.fetch.signal,()=>!!p.source))return;const g=d.value;d.value=y,g.image.close(),g.dispose()}).catch(()=>{p.source=null}).finally(()=>{br--,p.loading=!1})}}function z6(){const e=[],t=[],o=[],n=[],a=new U(0,1,0);let i=903;const r=()=>(i=i*16807%2147483647)/2147483647;function s(d,h,p,m){e.push(d.x,d.y,d.z),t.push(h.x,h.y,h.z),o.push(p,m)}function l(d,h){let p=new U(0,0,1),m=0;for(let v=0;v<d.length;v++){const[y,g]=d[v],x=d[Math.min(d.length-1,v+1)][0].clone().sub(d[Math.max(0,v-1)][0]).normalize();p.addScaledVector(x,-p.dot(x)).normalize();const w=x.clone().cross(p);v&&(m+=y.distanceTo(d[v-1][0]));const b=e.length/3;for(let M=0;M<=h;M++){const k=2*Math.PI*M/h,P=p.clone().multiplyScalar(Math.cos(k)).addScaledVector(w,Math.sin(k)),A=d===c?[.083,.062,.015][v]??0:0,z=5*k+.48*Math.sin(2*k)+.22*v,S=.5+.5*Math.cos(z),_=g*(1+.095*Math.sin(3*k+.42*v))+A*S*S,L=P.clone();if(A){const C=A*S*Math.sin(z)*3/_;L.addScaledVector(p,-Math.sin(k)*C).addScaledVector(w,Math.cos(k)*C).addScaledVector(x,.23+.31*S).normalize()}if(s(y.clone().addScaledVector(P,_),L,-2+M/h,m*1.6),M&&v){const C=b+M,T=C-h-1;n.push(T-1,T,C,C,C-1,T-1)}}}}function f(d,h,p,m){const v=e.length/3,y=h.clone().sub(d).normalize(),g=y.clone().cross(a).normalize().applyAxisAngle(y,m);for(const x of[0,.5,1]){const w=d.clone().lerp(h,x);w.y+=.043*Math.sin(Math.PI*x);for(const b of[0,1]){const M=w.clone().addScaledVector(g,(b-.5)*p),k=M.clone().addScaledVector(y,.23).addScaledVector(g,(b-.5)*.49).normalize();s(M,k,b,x)}}for(const x of[v,v+2])n.push(x,x+1,x+2,x+1,x+3,x+2)}const c=[];for(const[d,h,p,m]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])c.push([new U(d,h,p),m]);l(c,20);for(let d=0;d<17;d++){const h=d/17,p=d*2.39996+.28*r(),m=new U(Math.cos(p),0,Math.sin(p)),v=m.clone().cross(a),y=c[4+Math.floor(h*4)][0].clone(),g=.56*Math.sqrt(1-h*h)+r()*.13,x=y.clone().addScaledVector(m,g*.32).addScaledVector(v,.14*r()-.07),w=m.clone().multiplyScalar(g).addScaledVector(v,.17*r()-.085);w.y=-.32+.98*h+.17*r(),x.y=Math.max(y.y+.055,w.y-.16);const b=x.clone().lerp(w,.58).addScaledVector(v,.11*r()-.055);b.y+=.09*r()-.045,l([[y,.023-.012*h],[x,.018-.008*h],[b,.011],[w,.004]],5);for(let k=0;k<4;k++){const P=k%2===0?1:-1,A=k<2?x:b,z=A.clone().lerp(w,.58).addScaledVector(v,P*(.13+.14*r()));z.y+=.22*r()-.054,l([[A,.009],[z,.0025]],3);const S=z.clone().addScaledVector(m,.26+.22*r()).addScaledVector(v,.14*P);S.y+=.36*r()-.09;const _=A.clone().lerp(z,.38),L=r()*Math.PI;f(_,S,.45+.26*r(),L),S.y+=.14,f(_,S,.44+.15*r(),L+1.45)}const M=w.clone().addScaledVector(m,.22);M.y+=.25,f(b,M,.48,p),f(b,M,.48,p+1.55)}const u=new se;for(const[d,h,p]of[["position",e,3],["normal",t,3],["uv",o,2]])u.setAttribute(d,new Z(h,p));return u.setIndex(n),u.computeBoundingSphere(),u}function k6(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const n=()=>(o=o*16807%2147483647)/2147483647;function a(r,s,l,f,c){t.strokeStyle="rgb(78,100,0)",t.lineWidth=c,t.beginPath(),t.moveTo(r,s),t.lineTo(l,f),t.stroke()}a(256,510,247,42,5);for(let r=0;r<19;r++){const s=r%2?1:-1,l=442-19*r,f=256+s*(89+115*n())*(.62+.38*Math.sin(r/18*Math.PI)),c=Math.max(51,l-62-95*n());a(252,l,f,c,2.4);for(let u=0;u<16;u++){const d=.14+.85*n(),h=252+(f-252)*d,p=l+(c-l)*d,m=(u%2?1:-1)*n()*1.34,v=Math.atan2(c-l,f-252)+m,y=19+25*n(),g=y*(.23+.14*n()),x=90+89*n()+37*d;t.save(),t.translate(h,p),t.rotate(v);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,g*w,y*.46,g*w,y,0),t.closePath(),t.fillStyle="rgb("+Math.round(x+w*24)+","+Math.round(128+w*85*Math.cos(v))+",255)",t.fill();t.restore()}}const i=new Gt(e);return i.premultiplyAlpha=!0,i.anisotropy=2,i}const T3=new _2().load("/bough.png");T3.premultiplyAlpha=!0;const I3={value:null};let g2=!1;function S6(){g2||(g2=!0,ea("/bark.webp",!0,e=>{e.wrapS=e.wrapT=zo,e.anisotropy=4,I3.value=e,ci.uniforms.hasBark.value=!0}))}function _3(e){const t=[],o=[],n=[];function a(s,l,f,c,u){const d=t.length/3;for(const[h,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(s,l,f),o.push(h,p,c,u);n.push(d,d+1,d+2,d,d+2,d+3)}function i(s,l,f,c){const u=t.length/3,d=l.clone().sub(s).normalize(),h=d.clone().cross(new U(1,0,0)).normalize(),p=d.clone().cross(h);for(let m=0;m<5;m++){const v=m*Math.PI*.4,y=h.clone().multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v));for(const[w,b]of[[s,f],[l,c]])t.push(...w.clone().addScaledVector(y,b).toArray()),o.push(y.x,y.z,-1,0);const g=u+m*2,x=u+(m+1)%5*2;n.push(g,x,x+1,g,x+1,g+1)}}if(e){i(new U(0,-1.23,0),new U(.025,-.18,.026),.059,.028);for(let s=0;s<4;s++){const l=s*2.39996;i(new U(.01,-.86+s*.093,.012),new U(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let s=0;s<15;s++){const l=2.39996*s,f=(s+.5)/15,c=.65*Math.sqrt(4*f*(1-f));a(Math.cos(l)*c,(f-.5)*1.27,Math.sin(l)*c,.458+.123*Math.sin(s*7.23),l)}a(0,0,0,.82,.39)}else{for(let s=0;s<4;s++){const l=2.39996*s,f=(s+.5)/4,c=.44*Math.sqrt(4*f*(1-f));a(Math.cos(l)*c,(f-.5)*.88,Math.sin(l)*c,.89,-1-l)}a(0,0,0,.82,-1.39)}const r=new se;return r.setAttribute("position",new Z(t,3)),r.setAttribute("cluster",new Z(o,4)),r.setIndex(n),r.boundingSphere=new nt(new U,1.42),r}const L3=`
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
`,A6=z6(),F3=k6(),gn=Ke()?53:91,ci=new Q({uniforms:{daylight:W,waveTime:We,...ve,leaves:{value:F3},bark:I3,hasBark:{value:!1}},side:$e,alphaToCoverage:!0,vertexShader:`
    uniform bool daylight;
    uniform float waveTime;
    ${L3}
    ${be}
    ${Me}
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      mat4 placement=modelMatrix*instanceMatrix;
      vec3 center=placement[3].xyz;
      detail=1.-smoothstep(${gn-30}.,${gn}.,distance(cameraPosition,center));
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
    }`});function P6(e,t,o,n){const a=Math.min(t.count,gn<60?64:128),i=new Ae(A6,ci,a);i.setColorAt(0,new Ce),i.frustumCulled=!1,i.count=0,i.visible=!1;const r=new Ce,s=new De,l=[];let f=[];return e.add(i),c=>{const u=c.position.x-o-608,d=c.position.z-n-608;l.length=0;const h=gn+23;if(c.position.y<h+95&&Math.abs(u)<608+h&&Math.abs(d)<608+h){const m=t.instanceMatrix.array;for(let v=0;v<t.count;v++){const y=16*v,g=(m[y+12]-u)**2+(m[y+14]-d)**2+(m[y+13]-c.position.y)**2;g<h*h&&l.push({i:v,d:g})}l.length>a&&(l.sort((v,y)=>v.d-y.d),l.length=a)}if(f.length===l.length&&l.every(({i:m},v)=>f[v]===m))return;const p=t.instanceColor;for(const m of f)p.setX(m,p.getX(m)-1);f=l.map(({i:m})=>m),i.count=l.length,i.visible=i.count>0,l.forEach(({i:m},v)=>{t.getMatrixAt(m,s),t.getColorAt(m,r),i.setMatrixAt(v,s),i.setColorAt(v,r),p.setX(m,r.r+1)}),p.needsUpdate=!0,i.count&&(S6(),i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}}const ll=293,C6=_3(!0),T6=_3(!1),Vo=new Q({uniforms:{daylight:W,waveTime:We,...ve,bough:{value:T3}},alphaToCoverage:!0,vertexShader:`
    attribute vec4 cluster;
    uniform float waveTime;
    ${L3}
    ${be}
    uniform bool daylight;
    varying vec4 offset;
    varying vec3 tint;
    varying vec3 growth;
    varying float wood,coverage;
    varying vec2 turn;
    ${Me}
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      float keep=instanceColor.r>1.?smoothstep(${gn-30}.,${gn}.,distance(cameraPosition,center)):1.;
      float rangeToTree=distance(cameraPosition,center);
      float coarse=smoothstep(181.,${ll}.,rangeToTree);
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
    }`});function I6(e){var t;Vo.userData.checked||(Vo.userData.checked=!0,(t=e.getContext().getContextAttributes())!=null&&t.antialias||(ci.alphaToCoverage=!1,ci.defines={CUTOUT:1},ci.needsUpdate=!0,Vo.alphaToCoverage=!1,Vo.transparent=!0,Vo.depthWrite=!1,Vo.needsUpdate=!0))}const _6=new xe(1,1).rotateX(-Math.PI/2),L6=new Q({uniforms:{daylight:W,...ve,foliage:{value:F3},waveTime:We},transparent:!0,depthWrite:!1,vertexShader:`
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
 ${be}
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
 }`});function F6(e,t,o){const a=new U(1/0,0,0),i=new Uint32Array(t.count);e.instanceMatrix.setUsage(at),e.instanceColor=new ot(new Float32Array(t.count*3),3).setUsage(at);let r=-1;return s=>{if(s.distanceToSquared(a)>=1600){a.copy(s);const l=t.instanceMatrix,f=s.x-o.x,c=s.z-o.z;e.count=0;for(let u=0;u<t.count;u++){const d=u*16;(l.array[d+12]-f)**2+(l.array[d+13]-s.y)**2+(l.array[d+14]-c)**2>(ll+40+1)**2||(i[e.count]=u,e.instanceMatrix.copyAt(e.count++,l,u))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,r=-1}if(!(r===t.instanceColor.version||!e.count)){r=t.instanceColor.version;for(let l=0;l<e.count;l++)e.instanceColor.copyAt(l,t.instanceColor,i[l]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function D6(e,t,o,n,a,i){const[r,s]=t.split("-").map(Number),l=(r-9327)*1216,f=(s-4742)*1216,c=new ko,u=new Ce,d=new Ae(T6,Vo,o.length/5),h=new ho;for(let b=0;b<o.length;b+=5){const M=o[b],k=o[b+1],P=o[b+2],A=o[b+3],z=o[b+4],S=(M*17+k*5)%31/31,C=[4,12,15,17,18].includes(z)?[.119,.236,.192]:z===1||z===3||z===6?[.214,.307,.176]:[.202,.292,.179],T=a[b/5]/255,F=.69+.31*T,I=.023*Math.sin(M*1.81+k*.45);c.position.set(M-608,J(l+M,f+k)+A*1.143,k-608),h.expandByPoint(c.position),c.scale.set(P,A,P),c.rotation.y=b,c.updateMatrix(),d.setMatrixAt(b/5,c.matrix),d.setColorAt(b/5,u.setRGB((C[0]+.06*S+I)*F,i[b/5]+(C[1]+.027*S+I*.6)*F,z+(C[2]-.018*S-I*.58)*(.85+.15*T)))}const p=new Ae(C6,Vo,d.count),m=new Ae(_6,L6,0);m.count=d.count,m.instanceMatrix=d.instanceMatrix;for(let b=0;b<o.length;b+=5){const M=l+o[b],k=f+o[b+1];m.setColorAt(b/5,u.setRGB((J(M+2,k)-J(M-2,k))*.25,(J(M,k+2)-J(M,k-2))*.25,n[b/5]??0))}m.frustumCulled=!1;const v=new Po;v.add(p,m),d.boundingSphere=h.getBoundingSphere(new nt),d.boundingSphere.radius+=32,p.boundingSphere=d.boundingSphere,p.onBeforeRender=d.onBeforeRender=I6;const y=new L0;y.add(v,d),h.translate(new U(l+608,0,f+608)),y.position.set(l+608,0,f+608),e.add(y);const g=nm(y,d),x=P6(v,d,l,f),w=F6(p,d,y.position);return y.update=b=>{const M=h.distanceToPoint(b.position);v.visible=M<ll+1,d.visible=M<1601,v.visible&&(w(b.position),m.visible=M<245)},b=>{g.visible=b.position.distanceToSquared(y.position)<2150*2150,x(b)}}let D3=[];const oe=1216,Ii=(e,t)=>[(t/360*16384+8192-9327)*oe,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*oe],Bi=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;st=uv;
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
}`,Wi=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${Me}
${be}
#ifdef STATION
${vm}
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
}`,p1=x4(),R6=new Q({uniforms:{daylight:W,facades:{value:p1},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+Bi.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:Wi+`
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
}`}),R3=new xe(oe*8,oe*8,vn,vn).rotateX(-Math.PI/2).translate(oe*4,0,oe*4);R3.deleteAttribute("normal");function E6(e,t){const o=R3.clone(),n=nf(e,t),a=o.getAttribute("position");return cl(o,a,n,oe*8),{geo:o,trim:d3(o,n,vn,oe*8)}}const j6=(()=>{const e=new Uint8Array(65536);let t=317;for(let n=0;n<e.length;n++)t=t*16807%2147483647,e[n]=t>>>23;const o=new eo(e,256,256,bn);return o.wrapS=o.wrapT=zo,o.generateMipmaps=!0,o.magFilter=At,o.minFilter=Mn,o.needsUpdate=!0,{value:o}})();function E3([e,t,o,n]){return new nt(new U(e,t,o),n)}function U6(e,t,o,n){const a=new F0(t,6),i=new se;i.setAttribute("position",new Ze(a,3,0)),i.setIndex(new ze(o,1)),i.boundingSphere=E3(n),i.setAttribute("lane",new Ze(a,3,3));const r=new Q({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:$e,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+Bi.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:Wi+`
 varying float halfWidth;
 uniform sampler2D base;
 uniform sampler2D grain;
 ${K1}
 ${W1}
 ${qf}
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${pf(e.key,!0)}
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
 }`}),s=new ye(i,r);s.renderOrder=1,s.position.copy(e.ground.position),e.group.add(s),e.street=s}const q6=new xe(oe,oe,Xe,Xe).rotateX(-Math.PI/2).translate(oe/2,0,oe/2);function cl(e,t,o,n){let a=1/0,i=-1/0;for(let r=0;r<o.length;r++){const s=o[r];t.setY(r,s),a=Math.min(a,s),i=Math.max(i,s)}e.boundingSphere=new nt(new U(n/2,(a+i)/2,n/2),Math.hypot(n,n,i-a)/2+.001)}function V6(e){const t=q6.clone(),o=t.getAttribute("position");return cl(t,o,e,oe),t.computeVertexNormals(),t}function N6(e,t,o,n){const{key:a,x:i,y:r}=t;t.range<1600&&(Jo(),V5());const{xyz:s,uv:l,styles:f,vents:c,tracks:u,grove:d,lamps:h}=o;if(u&&(D3=u),o.poles&&(y0??(y0=o.poles)),t.tex=n,o.marketLight){const M=new eo(o.marketLight,1280,512,I2);M.generateMipmaps=!0,M.minFilter=Mn,M.magFilter=At,M.needsUpdate=!0,t.marketLight=M}t.sun=new Pt(o.sun),t.sun.anisotropy=4,t.sun.needsUpdate=!0;const p=t.group=new Po;e.add(p),f3(a,i,r,h),Uf(t,o.walks),m3(t,o.rails,o.railway),Cm(t,o.wires),t.grove=d;const m=[];for(let M=0;M<(h==null?void 0:h.length);M+=3)m.push(h[M],h[M+1]);const v=o.wires;for(let M=0;M<(v==null?void 0:v.length);M+=8)v[M+7]===1&&v[M+4]-v[M+1]>3&&m.push(v[M],v[M+2]);t.posts=new Float32Array(m),d.length&&(t.updateGrove=D6(p,a,d,o.streetMask,o.irradiance,o.lightCells)),n.anisotropy=4;const y=new ye(V6(t.grid),new Q({defines:a==="9327-4742"?{STATION:1,...u&&o.horizon&&o.landmarks&&o.parts.length?{ENTRIES:1}:{}}:a==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+Bi.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:W,grain:j6,...Z1,...Ko,waveTime:We,...wa,...ln,...js,...ve,marketLight:{value:t.marketLight??null},aerial:J1(),base:{value:W.value?t.sun:n}},fragmentShader:Wi+`
 uniform sampler2D base;
 uniform sampler2D grain;
 ${K1}
 ${W1}
 ${w4}
 ${qf}
 #ifdef STATION
 uniform sampler2D marketLight;
 #endif
 varying vec3 terrainNormal;
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float soil=texture2D(grain,pos.xz/32.).r-.5;
 float field=texture2D(grain,pos.xz/608.).r-.5;
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${pf(a)}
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
 ${Th}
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
   ${su}
   float fade=1.-smoothstep(0.,2.8,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
   c=mix(c,paving,fade);
 }
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
 if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
 if(coachCount>0)c=roadResponse(c,eyeVector,vec2(soil,field)*.045,.14,exposure);
 gl_FragColor=atmosphere(c);
 }`}));if(y.position.set(i*oe,0,r*oe),y.renderOrder=.5,t.ground=y,p.add(y),tm(p,y,t.grid),t.updateLawn=ym(t,o.lawn),o.road.length&&U6(t,o.road,o.roadIndex,o.roadBounds),!o.horizon)return;const g=new eo(o.horizon,608,608,bn);if(g.minFilter=g.magFilter=At,g.needsUpdate=!0,t.shadow=g,t.heights=o.heights,o.parts.length&&(w6(t,o.parts,g,p1),Sm(t),o.landmarks&&(Gf(o.landmarks,y.material.uniforms.aerial),u&&Lm(t,u,o.station))),!(s!=null&&s.length))return;const x=new se;x.boundingSphere=E3(o.buildingBounds),x.setAttribute("position",new ze(s,3)),x.setAttribute("uv",new ze(l,2)),x.setAttribute("style",new ze(f,2)),x.setAttribute("normal",new ze(o.normals,3,!0));const w=R6.clone();Object.assign(w.uniforms,ve),w.uniforms.daylight=W,w.uniforms.facades.value=p1,w.uniforms.horizon.value=g;const b=new ye(x,w);if(b.position.copy(y.position),p.add(b),t.buildings=b,b.layers.enable(1),c.length){const M=new Ae(fl,j3,c.length),k=new ko;c.forEach(([P,A,z],S)=>{k.position.set(P,A+.75,z),k.scale.set(S%3?1.18:2.55,1.8,S%2?1.4:2.2),k.updateMatrix(),M.setMatrixAt(S,k.matrix)}),M.position.copy(b.position),p.add(M),t.roofs=M,M.layers.enable(1)}}const fl=new fe,j3=G1({vertexColors:!0}),U3=[];for(let e=0;e<24;e++){const t=fl.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);U3.push(o,o*1.1,o*1.28)}fl.setAttribute("color",new Z(U3,3));const ut=new Map,Mr=new Map,q3=new Map,m1=[];let B0,ga=[],v1=new Set,zr=0;const Oo={west:-23,east:17,north:-22,south:10},Xo=[Oo.west*oe,Oo.east*oe,Oo.north*oe,Oo.south*oe],Xs=new Map;async function B6(){var o;if(!((o=vi)!=null&&o["/skyline.bin"]))return;const e=await ef("/skyline.bin"),t=new Q({uniforms:{daylight:W},vertexShader:Bi,fragmentShader:Wi+`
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
    }`});for(const{x:n,z:a,positions:i,indices:r}of Jp(e)){const s=9327+n+"-"+(4742+a);if(ut.has(s))continue;const l=new se;l.setAttribute("position",new ze(i,3)),l.setIndex(new ze(r,1));const f=new ye(l,t);f.position.set(n*oe,0,a*oe),B0.add(f),Xs.set(s,f)}performance.mark("hsl-skyline")}function W6(e){const t=Xs.get(e);t&&(Xs.delete(e),B0.remove(t),t.geometry.dispose(),Xs.size||t.material.dispose())}function $6(e,t){B0=e,e.add(dt),B6().catch(n=>console.warn("Opening skyline unavailable",n));const o=Ke()?2:3;for(let n=0;n<o;n++){const a=new Worker(new URL("/hsl-3d/assets/tile.worker-CSn2qSVB.js",import.meta.url),{type:"module"});m1.push(a),a.onmessage=async({data:i})=>{var l,f,c,u;const r=a.entry;let s;try{if(i.error)throw Error(i.error);const d=()=>v1.has(r.key);if(!d()||(s=r.local?new Pt(await Qs("/low/"+r.key+".webp")):new Pt(i.bitmap),await y6(i.parts,t,d),!d())||(await Mt(),!d()))return;s.needsUpdate=!0,N6(dt,r,i,s),r.group.updateMatrixWorld(!0),r.group.traverse(h=>{h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1}),W6(r.key),ut.set(r.key,r),r.key==="9327-4742"&&performance.mark("hsl-station")}catch(d){q3.set(r.key,performance.now()+3e4),console.warn("Tile unavailable",r.key,d)}finally{if(ut.get(r.key)!==r){r.local&&((l=s==null?void 0:s.image)==null||l.close()),s==null||s.dispose(),(f=i.bitmap)==null||f.close(),(c=i.sun)==null||c.close();for(const d of i.parts||[])(u=d.photo)==null||u.dispose(),d.bitmap.close()}a.entry=null,V3()}}}}function V3(){for(const e of m1)if(!e.entry)for(;ga.length;){const t=ga.shift();if(!(ut.has(t.key)||m1.some(o=>{var n;return((n=o.entry)==null?void 0:n.key)===t.key})||q3.get(t.key)>performance.now())&&!(t.range>1800&&z4())){t.grid=V4(t.x,t.y,J),e.entry=t,e.postMessage(t);break}}}function x2(e){var t,o,n,a,i,r,s,l,f,c,u;Jo(),dt.remove(e.group),e.group.traverse(d=>{d.isInstancedMesh&&d.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(n=e.buildings)==null||n.geometry.dispose();for(const d of e.concourse||[])d.geometry.dispose(),d.material.dispose();Am(e),b6(e),ru(e),(a=e.shadow)==null||a.dispose(),e.key==="9327-4742"&&Gf(),(i=e.buildings)==null||i.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(r=e.marketLight)==null||r.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(l=(s=e.tex.image)==null?void 0:s.close)==null||l.call(s),(f=e.hi)==null||f.image.close(),(c=e.hi)==null||c.dispose(),f3(e.key),Uf(e),m3(e),(u=e.wires)==null||u.geometry.dispose(),ut.delete(e.key)}function G6(e,t,o){var n;for(let a=1163;a<=1167;a++)for(let i=590;i<=593;i++){const r=a+"-"+i,s=a*8-9327,l=i*8-4742,f=Mr.get(r),c=Math.hypot((s+4)*oe-e,(l+4)*oe-t);if(c<9e3+o*1.6&&!f){const u=new Pt,d=new AbortController,{signal:h}=d,p="/region/"+r+".webp",m=J2(p);(m?m.then(w=>w||Qs(p,h)):Qs(p,h)).then(async w=>{if(m||await Mt(),h.aborted)return w.close();u.image=w,u.needsUpdate=!0}).catch(w=>{h.aborted||console.warn("Regional photo unavailable",r,w)});const{geo:y,trim:g}=E6(s,l),x=new ye(y,new Q({vertexShader:Bi,uniforms:{daylight:W,base:{value:u},waveTime:We,waveField:wa.waveField},fragmentShader:Wi+`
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
 `}));x.position.set(s*oe,0,l*oe),x.onBeforeRender=g,x.userData.partial=Ol(),x.userData.request=d,x.renderOrder=2,dt.add(x),Mr.set(r,x)}else if(f!=null&&f.userData.partial&&!Ol()){const u=f.geometry.getAttribute("position"),d=f.geometry,h=nf(s,l);cl(d,u,h,oe*8),d3(d,h,vn,oe*8),d.index.needsUpdate=!0,u.needsUpdate=!0,f.userData.partial=!1}else c>12e3+o*1.6&&f&&(dt.remove(f),f.userData.request.abort(),(n=f.material.uniforms.base.value.image)==null||n.close(),f.material.uniforms.base.value.dispose(),f.material.dispose(),f.geometry.dispose(),Mr.delete(r))}}function O6(e,t){var n;const o=Sf(e,t);return o&&((n=ut.get("9327-4742"))!=null&&n.concourse)?J(e,t)+o+1.4:-1/0}function X6(e,t){var o;return J(e,t)+((o=ut.get("9327-4742"))!=null&&o.concourse?Sf(e,t):0)}function Hs(e,t,o=!0){var l,f;if(o&&Ch(e,t)&&((l=ut.get("9327-4742"))!=null&&l.concourse))return J(e,t)+3.94;const n=Math.floor(e/oe),a=Math.floor(t/oe),i=(f=ut.get(9327+n+"-"+(4742+a)))==null?void 0:f.heights,r=Math.max(Math.abs(e-731),Math.abs(t-437)),s=r<9?60:r<18?37:r<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(s?J(e,t)+s:-1/0,Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(i==null?void 0:i[Math.floor((t-a*oe)/2)*608+Math.floor((e-n*oe)/2)])||-1/0)}let y0;function N3(){return ut.has("9327-4742")}let Ms;function H6(e,t,o,n,a,i){var f;if(n>=3900){Ms==null&&(Ms=performance.now(),ga.length=0,v1.clear()),performance.now()-Ms>(Ke()?4e3:8e3)&&ut.size&&x2(ut.values().next().value);return}Ms=void 0;const r=M4();r||hm(a,n),iu(n),n<3900&&G6(e,t,n);const s=o<.8?2450:3650,l=new wn().setFromProjectionMatrix(new De().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));if(ga=[],n<3900)for(let c=Math.floor(e/oe)-4;c<=Math.floor(e/oe)+4;c++)for(let u=Math.floor(t/oe)-4;u<=Math.floor(t/oe)+4;u++){if(c<Oo.west||c>=Oo.east||u<Oo.north||u>=Oo.south)continue;const d=(c+.5)*oe,h=(u+.5)*oe,p=Math.hypot(d-e,h-t);if(p>s||p>1300&&!l.intersectsSphere(new nt(new U(d,25,h),960))||!G4(c,u))continue;const m=9327+c+"-"+(4742+u),v=c>=-4&&c<4&&u>=-3&&u<4;ga.push({key:m,x:c,y:u,range:p,local:v,compact:Ke(),url:v?"/tiles/"+m+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+c)+"/"+(4742+u)+".pbf"})}ga.sort((c,u)=>c.range-u.range),v1=new Set(ga.map(c=>c.key));for(const c of ut.values()){const u=Math.hypot((c.x+.5)*oe-e,(c.y+.5)*oe-t);if(u>s+950){x2(c);continue}if((f=c.updateGrove)==null||f.call(c,a),c.updateLawn(a),r||(M6(c,e,t,n,a,l,i),lu(c,e,t,n,i)),c.trackEnds&&(c.trackEnds.visible=a.position.distanceToSquared(c.trackEnds.geometry.boundingSphere.center)<900*900),c.entrance){const p=a.position;c.entrance.visible=Math.hypot(p.x-140,p.y-12,p.z-396)<950}const d=F4(a.position,c,oe),h=Math.hypot(d,Math.max(0,a.position.y-35));c.wires&&(c.wires.visible=Bt(h,340,c.wires.visible,70)),c.street&&(c.street.visible=Bt(h,520,c.street.visible,90)),c.roofs&&(c.roofs.visible=Bt(h,1050,c.roofs.visible,180)),c.local&&(u>1850&&c.hi&&(W.value||(c.ground.material.uniforms.base.value=c.tex),c.hi.image.close(),c.hi.dispose(),c.hi=null),u<(o<.8?950:1520)&&!W.value&&!c.hi&&!(c.retryNight>performance.now())&&!c.loading&&zr<2&&(zr++,c.loading=!0,Te("/ground/"+c.key+".webp").then(p=>{if(!p.ok)throw Error("Ground HTTP "+p.status);return p.blob()}).then(p=>Co(p,{imageOrientation:"flipY"})).then(async p=>{if(await Mt(),ut.get(c.key)!==c||W.value){p.close();return}const m=new Pt(p);m.anisotropy=4,m.needsUpdate=!0,c.hi=m,c.ground.material.uniforms.base.value=m}).catch(p=>{c.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",c.key,p)}).finally(()=>{zr--,c.loading=!1})))}V3()}function Y6(e){W.value=e,B0.background.set(e?"#c2daea":"#314b70"),j3.color.setScalar(e?2.45:1);for(const t of ut.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const zs=[];function Z6(e,t,o,n){zs.length=0;const a=o+9;for(const i of ut.values()){const r=i.grove,s=i.x*oe-e,l=i.y*oe-t;if(!(s>a||l>a||s+oe<-a||l+oe<-a)){if(n){const f=i.posts;for(let c=0;c<(f==null?void 0:f.length);c+=2){const u=f[c]+s,d=f[c+1]+l,h=u*u+d*d;h<(o+1)**2&&h>(o-8)**2&&zs.push(u,d,.09)}}if(r)for(let f=0;f<r.length;f+=5){const c=r[f]+s,u=r[f+1]+l;Math.abs(c)<a&&Math.abs(u)<a&&zs.push(c,u,r[f+2])}}}return zs}const Kn=new Map;let xo;function K6(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;Kn.has(t)||(Kn.set(t,null),Te("/routes/"+t+".json").then(a=>a.json()).then(a=>Kn.set(t,a)).catch(()=>Kn.set(t,[])));const o=Kn.get(t);if(!(o!=null&&o.length))return;if((xo==null?void 0:xo.id)===e.id&&xo.key===t&&xo.to===e.to)return xo;let n=1/0;xo=null;for(let a of o){const i=a.line.map(([l,f])=>Ii(l,f));let r=1/0;for(let l=1;l<i.length;l++){const[f,c]=i[l-1],u=i[l][0]-f,d=i[l][1]-c,h=Math.max(0,Math.min(1,((e.x-f)*u+(e.z-c)*d)/(u*u+d*d||1)));r=Math.min(r,Math.hypot(f+u*h-e.x,c+d*h-e.z))}const s=r+(a.to===e.to?0:60);r<100&&s<n&&(n=s,xo={id:e.id,key:t,to:e.to,line:i,stops:a.stops.map(([l,f,c])=>[...Ii(l,f),c])})}return xo}function Q6(e,t,o,n,a,i=!1){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!i){let s=!1;e.beginPath();for(let[l,f]of o.line){const c=t(l,f,1);c.visible&&e[s?"lineTo":"moveTo"](c.x,c.y),s=c.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=n,e.lineWidth=3.5,e.shadowColor=n,e.shadowBlur=9,e.stroke(),e.shadowBlur=0}e.strokeStyle=n,e.lineWidth=2,e.fillStyle="white";const r=[];for(let[s,l,f]of o.stops){let c=t(s,l,1);c.visible&&(e.beginPath(),e.arc(c.x,c.y,4,0,Math.PI*2),e.fill(),e.stroke(),!(a>800||r.some(u=>Math.abs(u.x-c.x)<138&&Math.abs(u.y-c.y)<25))&&(r.push(c),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(f,c.x,c.y+17),e.fillText(f,c.x,c.y+17),e.restore()))}e.restore()}function J6(e,t,o,n=Math.random){const a=new Map;for(const r of e){if(r.id===(o==null?void 0:o.id)||r.mode==="metro"||!(r.speed>1.5)||!(t-r.time>=0&&t-r.time<=9))continue;const s=Math.hypot(r.x,r.z);if(s>5500)continue;let l=a.get(r.mode);l||a.set(r.mode,l=[]),s<2150&&l.length&&!l.central&&(l.length=0),s<2150&&(l.central=!0),!(l.central&&s>=2150)&&l.push(r)}if(a.size>1&&a.delete(o==null?void 0:o.mode),!a.size)return;const i=r=>r[Math.floor(n()*r.length)];return i(i([...a.values()]))}function e8(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function t8(e,t,o){const n=e[t];let a="",i,r=0;for(let s=t;s>=0;s--){const l=e[s];if(l.time<o-40||l.line!==n.line||l.to!==n.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const f=120-(o-l.time)*3,c=l.speed*3.6;r=Math.max(r,c),a+=(i===void 0||i-l.time>5?"M":"L")+f+" "+c.toFixed(1)+"h-.1",i=l.time}return{path:a,scale:Math.max(40,Math.ceil(r/20)*20)}}function o8(){const e=[],t=[];let o,n=-1/0,a,i,r;return{poses:t,begin(s,l,f,c,u){return u&&s===o&&f===a&&c===i&&u===r&&l>=n-.5&&l<n?e:(o=u?s:null,a=f,i=c,r=u,t.length=e.length=0,n=l+.5,null)},add(s,l){if(!r)return;const f=Math.max(3600,r*2.7)+r+300;(l.mode==="ferry"||(l.x-a)**2+(l.z-i)**2<=f*f)&&(e.push(s),t.push(l))}}}function a8(e,t,o,n={}){const a=e.points;let i=Math.min(e.cursor??0,a.length-1);for(;i>0&&a[i].time>t;)i--;for(;i+1<a.length&&a[i+1].time<=t;)i++;e.cursor=i;const r=a[i],s=a[i+1]||r;if(t-r.time>35||r.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-r.time)/(s.time-r.time||1)));return n.id=e.id,n.mode=e.mode,n.line=r.line,n.to=r.to,n.x=r.x+(s.x-r.x)*l,n.z=r.z+(s.z-r.z)*l,n.time=r.time,n.angle=r.angle+((s.angle-r.angle+540)%360-180)*l,n.speed=e.mode==="ferry"&&!o?(r.speed??0)*(1-l)+(s.speed??0)*l:r.speed,n.delay=r.delay,n}const Aa=new Map,w0=new Map;let B3=-1/0,b0,g1,W3;const dl=["bus","tram","train","metro","ferry"];function $3(e,[t,o,n,a,i,r,s,l,f,c]){var p;if(!dl.includes(o)||!a||a==="000"||!r||!s)return;const[u,d]=Ii(r,s);if(u<Xo[0]||u>Xo[1]||d<Xo[2]||d>Xo[3])return;let h=e.get(n);if(h||(h={mode:o,id:n,points:[]},e.set(n,h)),!(((p=h.points.at(-1))==null?void 0:p.time)>=t))return h.points.push({line:a,to:i,x:u,z:d,time:t,angle:l||0,speed:f,delay:c}),e===Aa&&h.points.length>45&&h.points.shift(),!0}function n8(){if(globalThis.__HSL_REPLAY__)return;let e,t,o=0;function n(){clearTimeout(t),e==null||e.terminate(),e=void 0}function a(){if(clearTimeout(t),e||document.hidden)return;const i=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-VD2easmQ.js",import.meta.url),{type:"module"});i.onerror=()=>{e===i&&(n(),t=setTimeout(a,15e3))},i.onmessage=({data:r})=>{if(e!==i)return;const s=Date.now()/1e3;let l=!1;for(const f of r)$3(Aa,f)&&Math.abs(s-f[0])<30&&(l=!0);if(l&&(B3=performance.now()),s>o){for(const[f,c]of Aa)s-c.points.at(-1).time>120&&Aa.delete(f);o=s+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(t),t=setTimeout(n,2e4)):a()}),window.addEventListener("pagehide",n),window.addEventListener("pageshow",a),a()}async function i8(e=!1,t=null){!e&&!t&&n8();const o=await(await Te(e?"/crossing.json":"/replay.json")).json();if(o.forEach(n=>$3(w0,n)),b0=o[Math.floor(o.length*.005)][0],g1=o.at(-1)[0],t){const n=w0.get(t).points,a=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;b0=n.find(i=>i.time>=a).time,g1=n.at(-1).time}W3=performance.now()}const ks=[],kr=o8();function s8(e,t,o,n=0){const a=e-B3<12e3&&Aa.size>2,i=a?Date.now()/1e3-3:b0+4+(e-W3)/1e3%(g1-b0-5),r=a?Aa:w0,s=kr.begin(r,i,t,o,n);s||(ks.length=0);for(const l of s||r.values()){const f=a8(l,i,a,l.pose??(l.pose={}));if(f){if(l.mode==="ferry"){const c=l.points,u=l.cursor;a&&(l.sailing=e5(f,l.sailing,c[u],i,c.at(-1))),f.bend=t5(f,c,u)}if(l.mode==="tram"&&(f.hinges=void 0,l.rail=wm(f,i>=l.lastTime&&i-l.lastTime<4?l.rail:null),l.lastTime=i),l.mode==="train"){f.railOffsets=void 0;const c=i>=l.lastTime&&i-l.lastTime<5?l.track:void 0;l.track=Ru(f,D3,c),l.rail=l.track?{x:f.x,z:f.z}:bm(f,i>=l.lastTime&&i-l.lastTime<5?l.rail:null),l.lastTime=i}s||(ks.push(f),kr.add(l,f))}}return{online:a,time:i,vehicles:ks,local:n?kr.poses:ks}}function r8(e,t){return(t?Aa:w0).get(e)}const j=e=>document.querySelector(e),Qo={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},x1={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},l8=[Tp,Gp,$p,Op,Np];for(const[e,t]of Object.entries({search:Vp,plus:jp,minus:Fp,home:_p,close:Xp,help:Ip,region:Lp,left:Up,right:qp}))j("#"+e).append(Ni(t));const ke=new Bd({canvas:j("#city"),antialias:!Ke(),powerPreference:"default"});Jd(ke.getContext());const Be=new L2,te=new _1(45,1,1,9e4);Be.background=new Ce("#314b70");Yp(dt);const c8=h5(Be);yu(dt);tu(Be);const f8=U5(Be,a3),G3=v5(Be,J);$6(Be,ke);const d8=H4();b4(Be);const h8=G5(Be),ii=j("#lighting");let y1;function O3(e){y1&&(y1.visible=e),Y6(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",ii.replaceChildren(Ni(e?Dp:Wp),t),ii.title=e?"Switch to night":"Switch to daylight",ii.setAttribute("aria-label",ii.title)}let X3=!1;try{X3=localStorage.getItem("hsl3d-light")==="day"}catch{}const pt=new URLSearchParams(location.search);let ge;pt.has("perf")&&E1(async()=>{const{frameMonitor:e}=await import("./frame-monitor-b9sWHWYW.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{ge=e(ke)});const w1=pt.get("flyover"),b1=pt.get("crossing");function H3(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const M1=pt.get("harbor"),Y3=M1==="day"||M1==="night",z1=pt.get("district"),Z3=z1==="night"||z1==="day",k1=Y3?M1:Z3?z1:pt.get("esplanadi"),K3=[["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],Q3=k1==="night"||k1==="day",M0=Q3?k1:pt.get("station"),J3=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],La=b1==="day"||b1==="night",fi=La?null:pt.get("ride"),Ao=fi==="bus"?"6-1082":fi==="tram"?"40-633":fi==="train"?"90-1020":null,ed=!!Ao&&fi!=="train",td=fi==="train"?pt.get("view"):null,od=!!Ao&&pt.get("view")==="seat",u8=od||td==="window"||ed&&pt.get("view")==="driver";let Vt=!1;const _i=ed&&pt.get("view")==="front";let bt=!1;const ad=2.99;let Ys=La||!!Ao;const hl=!Ys&&(w1==="day"||w1==="night");O3(Ao?pt.get("light")!=="night":La?b1==="day":hl?w1==="day":M0==="night"?!1:M0==="day"||X3);ii.onclick=()=>{const e=!document.body.classList.contains("day");O3(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};i8(La,Ao).catch(console.error);const Oe=j("#overlay"),ee=Oe.getContext("2d"),Sn=Ke(),Sr=new wn,p8=new De,nd=R4(Sn),S1=j4(Sn),ul=()=>S1.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,ul,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&ul()},{passive:!0});const m8=E4();let io=nd.ceiling,Y,H,qo,G,pe,Se,ue,re,le,xn="",ft,_e=!1,wt=[],xa=[],No=!1,Ar=0,y2=-1;const hn=3900;let ce=!1,z0,A1=!1;function id(){A1||(A1=!0,E1(()=>import("./overview-DSjd8mvC.js"),__vite__mapDeps([0,1,2])).then(e=>e.createOverview(j("#atlas"))).then(e=>{z0=e,G<hn&&!Qt()&&z0(re,le,hn,ue,Y,H)}).catch(e=>{console.warn("Regional map unavailable",e)}))}let Zs=!1,P1=!1,k0=!1;function v8(){if(k0=!0,!ke.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=S4();e.set(o.material,o),Be.traverse(i=>{const r=i.material;if(i.isMesh&&!i.children.length&&(r!=null&&r.isMaterial)&&!ke.properties.has(r)){if(r.isShaderMaterial){const s=r.vertexShader+r.fragmentShader+JSON.stringify(r.defines)+!!i.isInstancedMesh+!!i.instanceColor+r.side;if(t.has(s))return;t.add(s)}e.set(r,i)}});const n=!Sn&&io>=.8&&ke.capabilities.maxSamples>=4?new Kt(1,1):null;function a(i){if(document.hidden||Qt()||ce||ct!==null||_e){n==null||n.dispose(),k0=!1;return}if(i.timeRemaining()>2){const[r,s]=e.entries().next().value;if(e.delete(r),(s===o||s.parent&&Be.getObjectById(s.id)===s)&&s.material===r&&!ke.properties.has(r)){const l=ke.getRenderTarget();try{n&&ke.setRenderTarget(n),ke.compileAsync(s,te,Be).then(()=>{var f;ke.properties.has(r)&&((f=ke.properties.get(r).currentProgram)==null||f.getUniforms())}).catch(()=>{})}finally{n&&ke.setRenderTarget(l)}}}e.size?requestIdleCallback(a):n==null||n.dispose()}e.size&&requestIdleCallback(a)}function g8(){var e;if(!(document.hidden||Qt()||ct!==null||_e)&&!(Sn&&!N3()&&performance.now()<9500)){if(G>=540&&G<1600&&(k0||v8(),hi.warmCabins()),!Zs&&G>=540&&G<1600){if(Zs=Mu(ke,Be,te,re,le,G),Zs&&y0&&Math.hypot(re-195,le-413)<850){const t=G3(re,le,G,y0,!0);ff(ke,Be,te,t)}return}!P1&&!A1&&G>1e3&&!((e=navigator.connection)!=null&&e.saveData)&&(P1=!0,id())}}function S0(e=G){const t=Yt((e-2300)/(hn-2300),0,1);return Se+(Math.PI/2-1e-6-Se)*t*t*(3-2*t)}function W0(e){if(e.mode==="metro"){pe=720,Se=1.5707;return}const t=Mo(e.mode)[0]*H/(.69*Y);pe=Math.max(e.mode==="bus"?53:125,t),Se=.64,ue=-2.24-e.angle*Math.PI/180}const Yt=(e,t,o)=>Math.min(o,Math.max(e,t));let un=!1,ta=null,ya=0;function sd(){un=!1,ta=null,re=185,le=515,pe=G=1370,Se=.55,ue=-2.38,_e=!1}sd();const Qa=j("#flyover");let ct=null,yn=null;function A0(e){e&&(ta=null),ct=e?yn??0:null,Qa.setAttribute("aria-pressed",String(e)),Qa.title=e?"Pause flyover":"Fly over Helsinki",Qa.setAttribute("aria-label",Qa.title);const t=document.createElement("span");t.textContent=e?"Pause":yn!==null?"Resume":"Flyover",Qa.replaceChildren(Ni(e?Rp:Ep),t)}A0(hl);Qa.onclick=()=>{if(ct!==null){yn=ct,A0(!1);return}oa(""),j("#finder").hidden=j("#source").hidden=!0,A0(!0),pn=-1/0};function pl(){ct===null&&yn===null||(yn=null,A0(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,n;t.type!=="keydown"&&((n=(o=t.target).closest)!=null&&n.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||pl()},{capture:!0,passive:!0});const Ss=j("#viewport");let Li=0,Fi=0;function $0(){const e=window.visualViewport;Li=(e==null?void 0:e.offsetLeft)||0,Fi=(e==null?void 0:e.offsetTop)||0,Ss.style.left=Li+"px",Ss.style.top=Fi+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===Y&&o===H||(Y=t,H=o,Ss.style.width=Y+"px",Ss.style.height=H+"px",rd())}function rd(){qo=Math.min(devicePixelRatio,1.6),ke.setPixelRatio(io*Math.min(qo,Math.sqrt((Sn?135e4:195e4)/(Y*H)))),ke.setSize(Y,H),!(Oe.width===Math.floor(Y*qo)&&Oe.height===Math.floor(H*qo))&&(Oe.width=Y*qo,Oe.height=H*qo,Oe.style.width=Y+"px",Oe.style.height=H+"px",ee.setTransform(qo,0,0,qo,0,0),te.clearViewOffset(),te.aspect=Y/H,te.updateProjectionMatrix())}$0();for(const e of["resize","pageshow","focus"])window.addEventListener(e,$0);var A2;for(const e of["resize","scroll"])(A2=window.visualViewport)==null||A2.addEventListener(e,$0);document.addEventListener("visibilitychange",()=>{document.hidden||$0()});const ld=()=>innerWidth<600?.225:.41;let Le=!1,Ye=!1,di=0,Di=0,P0=1;const Qn=new Ia(0,0,0,"YXZ");function cd(){di=Di=0,P0=1}function $i(e,t){di+=e,Di=Yt(Di+t,-1.18,1.18)}function G0(e,t=!1,o=!1,n=!1){var s;cd(),j("#north").title=e?"Centre ride view":"Face north",j("#follow").title=e?"Unlock camera · Esc to leave ride":"",Vt=e&&o&&n;const a=(s=wt.find(l=>l.id===ft))==null?void 0:s.mode;j("#info").classList.toggle("rail",a==="train"),document.body.classList.toggle("seated",Vt||a==="train"&&e&&o),j("#seat").setAttribute("aria-pressed",String(Vt)),j("#seat").textContent=Vt?"Orbit":"Seat",j("#seat").title=Vt?"Return to orbit":"Look ahead from the driver's seat",bt!==(e&&o)&&(j("#line").dataset.id=""),bt=e&&o,Ye=e&&t;const i=Ye&&!bt;a==="train"&&!Vt&&(j("#seat").title="Ride in the passenger compartment");const r=a==="ferry";j("#cab").setAttribute("aria-pressed",String(bt&&!Vt)),j("#cab").textContent=bt&&!Vt?"Orbit":a==="train"?"Window":"Cab",j("#cab").title=bt&&!Vt?"Return to orbit":a==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",j("#alongside").setAttribute("aria-pressed",String(i)),j("#alongside").textContent=i?"Orbit":a==="train"?"Roof":r?"Deck":_i?"Front":"Side",j("#alongside").title=i?"Return to orbit":a==="train"?"Follow the overhead wire from the train roof":r?"Look forward from the upper deck":_i?"Track the cab from ahead":"Travel alongside at street level",Le=e,document.body.classList.toggle("chasing",e),j("#chase").setAttribute("aria-pressed",String(e&&!Ye)),j("#chase").textContent=e&&!Ye?"Orbit":"Chase"}j("#chase").onclick=()=>An(!1);j("#alongside").onclick=()=>An(!0);j("#cab").onclick=()=>An(!0,!0);j("#seat").onclick=()=>An(!0,!0,!0);function An(e,t=!1,o=!1){const n=wt.find(a=>a.id===ft);if(!(!n||n.mode==="metro")){if(_e=!0,G0(!Le||e!==Ye||t!==bt||Vt!==o,e,t,o),!Le){W0(n);return}if(Ye){if(n.mode==="train"){pe=6.2,Se=1.04;return}if(n.mode==="ferry"){pe=8.35,Se=.9,ue=-n.angle*Math.PI/180+Math.PI;return}if(_i||bt){pe=Mo(n.mode)[0]/2+(bt?Y<H?2.16:1.55:Y/H<.8?11:6.4),Se=Math.asin(2.05/pe),ue=-n.angle*Math.PI/180-ad;return}pe=n.mode==="bus"?14.9:25.5,Se=Math.asin(2.73/pe),ue=-n.angle*Math.PI/180-2.13;return}pe=Mo(n.mode)[0]*.5+(n.mode==="bus"?15:22),n.mode==="train"&&(pe-=24),Se=n.mode==="train"?.215:.19,n.mode==="ferry"&&(pe=innerWidth<600?63:48,Se=.255),ue=-n.angle*Math.PI/180+(n.mode==="ferry"?ld():.095)}}function fo(e){e&&(ta=null),ft=e,G0(!1),_e=!1,j("#info").hidden=!e}function oa(e){xn=e,fo(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const Pr=Object.create(null);function As(e,t){const o=j(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...dl].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(Ni(l8[e-1])),o.style.setProperty("--color",Qo[t]);let n=document.createElement("span");n.textContent=x1[t],o.append(n),o.title=x1[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>oa(xn===t?"":t),j("nav").append(o)}oa("");j("#region").onclick=()=>{ta=null,fo(null),ue=0,Se=1.5707,re=-2800,le=-7800,pe=G=3e4};j("#home").onclick=()=>{sd(),oa("")};function C0(e){const t=e*Math.PI/12;Le?$i(-t,0):ue+=t}j("#left").onclick=()=>C0(-1);j("#right").onclick=()=>C0(1);j("#north").onclick=()=>Le?cd():ue=0;j("#tilt").onclick=()=>{Le&&(G0(!1),_e=!1),ce?(pe=1800,Se=.76):Se=Se>1.5?.76:1.5707};j("#close").onclick=()=>fo(null);j("#follow").onclick=()=>{if(Le){G0(!1),_e=!1;return}if(_e=!_e,_e){const e=wt.find(t=>t.id===ft);e&&W0(e)}};function Ri(e){if(Le){P0=Yt(P0*e,.45,1.25);return}W2(performance.now()),pe=Yt(pe*e,5.5,32e3)}j("#plus").onclick=()=>Ri(.7);j("#minus").onclick=()=>Ri(1.43);const fd=/Mac/.test(navigator.platform),x8=Su(fd);function dd(e,t){e*e+t*t>16&&j1(performance.now()),_e=!1;const o=2*G*Math.tan(te.fov*Math.PI/360)/H;t/=Math.max(.22,Math.sin(S0())),re+=o*(e*Math.cos(ue)+t*Math.sin(ue)),le+=o*(-e*Math.sin(ue)+t*Math.cos(ue))}function ml(e,t,o,n=0,a=t,i=o){var l;if(Le){Ri(e),$i(n+(a-t)*.004,(i-o)*.004);return}Math.abs(e-1)>.001?W2(performance.now()):Math.abs(n)>.004&&j1(performance.now()),t-=Li,o-=Fi;const r=(l=te.view)!=null&&l.enabled?te.view.offsetY:0;o+=r,i+=r,a-=Li,i-=Fi;const s=$c(t,o,Y,H,ue,S0(),te.fov);if(ue+=n,pe=Yt(G*e,5.5,32e3),!_e){const f=$c(a,i,Y,H,ue,S0(pe),te.fov);re+=s[0]*G-f[0]*pe,le+=s[1]*G-f[1]*pe}G=pe}const Ei=Lu(ml);for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,Ei.flush,!0);let Ge=null;Oe.addEventListener("wheel",e=>{if(e.preventDefault(),Ge)return;const t=x8(e),o=e.deltaMode===1?16:e.deltaMode===2?H:1,n=e.deltaX*o,a=e.deltaY*o;if(Le){e.ctrlKey||e.metaKey?Ri(Math.exp(a*.01)):$i(-n*.004,-a*.004);return}if(t==="pinch"){Ei.push(a*.01,e.clientX,e.clientY,G);return}Ei.flush(),t==="orbit"?(ue+=n*.004,Se=ol(Se,-a*.003)):t==="pan"?dd(n,a):Ri(Math.exp(a*.0018))},{passive:!1});const hd={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==Oe&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(St.size>=2||[...St.values()].some(t=>t.pointerType==="touch"))&&(Ge={scale:1,rotation:0,x:e.clientX??Y/2,y:e.clientY??H/2}))},hd);window.addEventListener("gesturechange",e=>{if(!Ge)return;e.preventDefault();const t=e.scale>0?e.scale:Ge.scale,o=Number.isFinite(e.rotation)?e.rotation:Ge.rotation;Ei.push(Math.log(Ge.scale/t),Ge.x,Ge.y,G),o!==Ge.rotation&&ml(1,Ge.x,Ge.y,(o-Ge.rotation)*Math.PI/180),Ge.scale=t,Ge.rotation=o},hd);window.addEventListener("gestureend",()=>Ge=null,!0);window.addEventListener("blur",()=>{Ge=null,St.clear()});Oe.oncontextmenu=e=>e.preventDefault();let St=new Map,ji=0;Oe.addEventListener("touchmove",e=>{e.cancelable&&e.preventDefault()},{passive:!1});Oe.addEventListener("touchstart",e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1});Oe.onpointerdown=e=>{e.pointerType==="touch"&&(Ge=null),Oe.setPointerCapture(e.pointerId),St.set(e.pointerId,e),ji=St.size>1?10:0,j("#finder").hidden=j("#source").hidden=!0};Oe.onpointermove=e=>{const t=St.get(e.pointerId);if(!t){if(e.pointerType==="touch")return;Oe.style.cursor=ud(e)?"pointer":"grab";return}let o=e.clientX-t.clientX,n=e.clientY-t.clientY;if(ji+=Math.abs(o)+Math.abs(n),St.size>1){if(St.size>2){St.set(e.pointerId,e);return}let a;for(const r of St.values())r!==t&&(a=r);const i=Au(t,a,e,a);if(i&&!Ge){const{scale:r,rotation:s,startX:l,startY:f,endX:c,endY:u}=i;ml(r,l,f,s,c,u)}ji+=10}else Le?$i(o*.005,n*.005):e.pointerType!=="touch"&&(e.buttons===2||e.shiftKey)?(ue-=o*.006,Se=ol(Se,n*.005)):dd(-o,-n);St.set(e.pointerId,e)};function ud(e){return xa.find(t=>Math.abs(t.x-e.clientX+Li)<t.w&&Math.abs(t.y-e.clientY+Fi)<(t.h||20))}Oe.onpointerup=e=>{var t;if(St.delete(e.pointerId)&&!Le&&ji<6&&!e.button){const o=(t=ud(e))==null?void 0:t.id;if(me!=null&&me.active&&!o)return;o&&(me==null||me.close()),fo(o)}};Oe.onlostpointercapture=Oe.onpointercancel=e=>{St.delete(e.pointerId)&&(ji=10)};function O0(e){let t=j("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}j("#help").onclick=()=>O0((matchMedia("(pointer: coarse)").matches?"Drag with one finger to pan. Pinch to zoom. Twist to rotate. Start away from screen edges. ":fd?"Two-finger scroll to pan. Pinch to zoom. Twist to rotate where supported. Hold Option and scroll sideways to rotate or vertically to tilt. ":"Drag to pan. Scroll or pinch to zoom. ")+"Use the arrow keys or Shift-drag to rotate and tilt. Select a line marker to follow a vehicle. Press R for a surprise ride on a moving service near central Helsinki. Drag or scroll to look around on a ride. Click the compass to centre, Unlock to explore freely or Esc to leave. Press G for Side trips or T to print a souvenir ticket. Counts cover the mapped area. Cars and pedestrians are simulated.");j("#status").onclick=()=>O0(Ao?"Recorded HSL service on 13 December 2026. Passengers are simulated. Open the map without the ride parameter for live service.":La?"Recorded HSL route 19 approach to Kauppatori. Open the map without the crossing parameter to return to live service.":No?"Live HSL positions via Digitransit HFP. Positions are buffered by three seconds for smooth motion.":"Replaying recorded HSL positions from 13 December 2026 while connecting to the live feed.");j("#search").onclick=()=>{j("#finder").hidden=!j("#finder").hidden,j("input").focus(),gl()};j("input").oninput=gl;function pd(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*H/Y)),.12,.064,8.6],["Railway clock",190.34,361.61,Y<H?58:52,.415,Y<H?.71:.88,38.3],["Station forecourt",141,405,30,Y<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,Y<H?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,Y<H?24:15,1.29,.155,1.62],["Station lantern bearers",Y<H?124.65:125.76,401.67,Y<H?11.6:10.8,-.34,Y<H?.78:.91,8.52],["Station · Hall windows",191.45,348.35,Y<H?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,Y<H?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,Y<H?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,Y<H?361.59:361.66,Y<H?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,Y<H?361.72:361.66,Y<H?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,Y<H?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,Y<H?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,Y<H?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,Y<H?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",Y<H?238.25:235,Y<H?419.45:420,Y<H?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2]]}function vl(e,t,o,n,a,i){un=!1,oa(""),re=e,le=t,pe=o,ta=i?{x:e,z:t,height:i}:null,n!==void 0&&(ue=n),Se=a??(n===void 0?.76:.39),pn=-1/0}let Ja,C1,w2,b2,M2;const X0=j("#shuffle");X0.prepend(Ni(Bp));let ua=0;function T0(e){me==null||me.close();const t=e??J6(wt,Ja,wt.find(o=>o.id===ft));if(!t){X0.hidden||j("#finder").hidden?O0("No moving services near central Helsinki right now."):j("#shuffle small").textContent="No nearby rides yet · Try again";return}pl(),un=!1,oa(""),fo(t.id),j("#finder").hidden=j("#source").hidden=!0,j("input").blur(),pn=-1/0,ua=1,An(!0,t.mode!=="ferry",t.mode==="bus"||t.mode==="tram"),G=pe}X0.onclick=()=>T0();function gl(){const e=j("input").value.toLowerCase(),t=j("#results");t.replaceChildren();const o=document.createDocumentFragment(),n=e.trim();X0.hidden=!!n,n||(j("#shuffle small").textContent="Board a moving service");for(const[a,i,r,s=1200,l,f,c=0]of[["Central Station",153,337,203,.43],["Helsinki Cathedral",731,402,245,.14],["Market Square",783,760,435,1.96],["South Harbour",925,858,340,.42,.235],...pd(),["Station platforms",105,118,120,3.48,.29],["Olympic Stadium",-683,-1450,435,.6,.48],["Hietalahti Market Hall",-522,1264,195,2.45,.41],["Kaapelitehdas",-1996,1438,320,-1.5,.4],["Esplanadi",460,740,368,1.48],...H3().map(([,...u])=>u),...K3.map(([,...u])=>u),...J3.map(([,...u])=>u),...md]){if(!a.toLowerCase().includes(n))continue;const u=document.createElement("button");u.className="place",u.textContent=a,u.onclick=()=>{vl(i,r,s,l,f,c),j("#finder").hidden=!0},t.append(u)}for(let a of wt.filter(i=>(i.mode+" "+i.line+" "+i.to).toLowerCase().includes(e)).sort((i,r)=>+(String(r.line).toLowerCase()===n)-+(String(i.line).toLowerCase()===n)||i.line.localeCompare(r.line,"fi",{numeric:!0})).slice(0,60)){const i=document.createElement("button"),r=document.createElement("b");r.textContent=a.line,r.style.color=Qo[a.mode],i.dataset.mode=a.mode,i.append(r,a.to),i.onclick=()=>{oa(""),fo(a.id),_e=!0,W0(a),j("#finder").hidden=!0},n&&String(a.line).toLowerCase()===n?o.append(i):t.append(i)}t.prepend(o),t.children.length||(t.textContent="No matching vehicles")}let me,Cr=!1;const T1=j("#trips");async function H0(e=!1,t){if(me!=null&&me.active&&!e)return me.close();if(!Cr){Cr=!0,T1.setAttribute("aria-busy","true"),j("#finder").hidden=j("#source").hidden=!0,j("input").blur(),pl();try{me??(me=(await E1(async()=>{const{excursions:o}=await import("./excursions-DBpHsIPc.js");return{excursions:o}},__vite__mapDeps([3,1,4]))).excursions({state:()=>({vehicles:wt,selected:ft,online:No,time:C1,w:Y,h:H}),project:(o,n)=>Ks(o,n,J(o,n)+5),view:(...o)=>{vl(...o),G=pe,ya=al(ta,re,le,G),ul()},ride:o=>{const n=wt.find(a=>a.id===o);return n?(n.mode==="metro"?(oa(""),fo(n.id),_e=!0,W0(n)):T0(n),!0):!1},board:()=>T0()})),me.open(e,t)}catch(o){console.error(o),O0("Side trips could not load. Please reload the map.")}finally{Cr=!1,T1.removeAttribute("aria-busy")}}}T1.onclick=()=>H0();j("#punch").onclick=()=>H0(!0);const z2=pt.get("challenge");/^[a-z0-9]{1,12}$/i.test(z2??"")&&window.addEventListener("load",()=>H0(!1,z2),{once:!0});document.addEventListener("click",e=>{var t,o;me!=null&&me.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&me.close()},!0);window.onkeydown=e=>{if(e.key==="Escape"&&(me!=null&&me.active))return me.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return H0(e.key.toLowerCase()==="t");if(e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&T0(),e.key==="ArrowLeft"&&C0(-1),e.key==="ArrowRight"&&C0(1),e.key==="ArrowUp"||e.key==="ArrowDown"){const t=e.key==="ArrowUp"?.08:-.08;Le?$i(0,t):Se=ol(Se,t)}}e.key==="Escape"&&(j("#finder").hidden=j("#source").hidden=!0,fo(null))};const y8=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",hour:"2-digit",minute:"2-digit",second:"2-digit"}),Jn=new U;function Ks(e,t,o=4,n={}){return Jn.set(e,ce?0:J(e,t)+o,t).project(te),n.x=(1+Jn.x)*Y/2,n.y=(1-Jn.y)*H/2,n.visible=Jn.z<1&&Jn.z>0,n}const md=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...Ii(t,o)]),w8=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...Ii(t,o)]);function vd(e){return!ce&&G<850&&e.mode!=="metro"}const Tr=P4();let Ir=!0;const ei=[],en=[],Ps=[],_r=[],Lr=[],Cs=new Set,b8={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},Ts=new Map;function M8(e){let t=Ts.get(e);return t===void 0&&(t=Math.max(18,ee.measureText(e).width/2+10),Ts.size>=1024&&Ts.clear(),Ts.set(e,t)),t}function Fr(e,t,o,n,a,i){var s;const r=Lr[s=xa.length+en.length]??(Lr[s]={});r.x=t,r.y=o,r.w=n,r.h=i,r.id=a,e.push(r)}function z8(e,t,o){var r;if(Le||me!=null&&me.quiet||ct!==null||yn!==null){Ir||(ee.clearRect(0,0,Y,H),xa.length=0,Cs.clear(),Ir=!0);return}if(Ir=!1,ee.clearRect(0,0,Y,H),ee.textAlign="center",ee.textBaseline="middle",Ps.length=0,G>720){ee.font=ce?"bold 13px Arial":"600 11px Arial",ee.letterSpacing="2.6px",ee.fillStyle=ce?"#2c4151":"#f1f7ffcc",ee.shadowColor="black",ee.shadowBlur=ce?0:5;for(let[s,l,f]of ce?md:w8){let c=Ks(l,f,35);c.visible&&c.x>=-130&&c.x<Y+130&&c.y>=-60&&c.y<H+60&&(ce||ee.fillText(s,c.x,c.y),Ps.push({...c,name:s}))}ee.shadowBlur=0,ee.letterSpacing="0px"}e&&Q6(ee,Ks,e,Qo[t.mode],G,vd(t)),xa.length=ei.length=en.length=0;const a=Math.max(130,G*1.35)**2,i=Fe.smoothstep(G,215,285);for(let s of o){if(xn&&s.mode!==xn)continue;const l=(s.x-re)**2+(s.z-le)**2;if(!ce&&s.id!==ft&&l>a)continue;const f=_r[r=ei.length]??(_r[r]={p:{},v:null}),c=Ks(s.x,s.z,4,f.p);if(!c.visible||c.x<0||c.x>Y||c.y<0||c.y>H||G<220&&s.id!==ft&&s.mode!=="metro"&&Iu(te.position,s.x,J(s.x,s.z)+4,s.z,Hs)||(f.priority=s.id===ft?2:Number(Cs.has(s.id)),f.opacity=ce||s.id===ft?1:1-Fe.smoothstep(l/a,.62,1),f.opacity<.05))continue;f.v=s,ei.push(f);const u=Qo[s.mode];if(ee.globalAlpha=f.opacity,ce){Tr.regional(ee,c.x,c.y,b8[s.mode]),Fr(en,c.x,c.y,6.5,s.id,6.5);continue}if(s.mode==="metro"){const d=s.id===ft?9:6;ee.fillStyle=u,ee.strokeStyle="white",ee.lineWidth=2,ee.beginPath(),ee.arc(c.x,c.y,d,0,Math.PI*2),ee.fill(),ee.stroke(),Fr(en,c.x,c.y,d+3,s.id,d+3);continue}i&&(ee.globalAlpha*=i,Tr.dot(ee,c.x,c.y,u))}if(ee.globalAlpha=1,ce){ee.save(),ee.font="bold 13px Arial",ee.letterSpacing="2px",ee.lineWidth=3.5,ee.lineJoin="round",ee.strokeStyle="#ffffffed",ee.fillStyle="#233847";for(const s of Ps)s.y+=C4(s,en),ee.strokeText(s.name,s.x,s.y),ee.fillText(s.name,s.x,s.y);ee.restore()}Cs.clear(),ei.sort((s,l)=>l.priority-s.priority||l.p.y-s.p.y),ee.font="bold 14px Arial";for(let{v:s,p:l,opacity:f}of ei){const c=Qo[s.mode],u=s.id===ft;let d=l.x,h=l.y-(u&&s.mode!=="metro"?Math.max(57,Math.min(H*.32,H*Mo(s.mode)[0]*.63/G)):37),p=M8(s.line);!u&&T4(Ps,xa,d,h,p,G>5e3)||h<20||d<p||d>Y-p||!u&&(h<100&&(d<280||d>Y-285)||h>H-110&&Math.abs(d-Y/2)<340||d>Y-96&&Math.abs(h-H/2)<238)||(ee.globalAlpha=f,Cs.add(s.id),Fr(xa,d,h,p,s.id),ee.strokeStyle=c,ee.lineWidth=1.6,ee.beginPath(),ee.moveTo(d,h),ee.lineTo(d,s.mode==="metro"?l.y-6:Fe.lerp(h+22,l.y,i)),ee.stroke(),Tr.badge(ee,d,h,p,c,u,ce,s.line))}ee.globalAlpha=1,xa.push(...en)}const hi=Pp(Be,ke,j("#portrait")),lt={};let pn=-1/0,Dr,Rr=0,Er=0,jr={angle:0,lift:0},Oa=0;function I1(e){var N,V,E,K;const t=ct!==null||_e||St.size>0||Ge!==null||Math.abs(G-pe)>.001*G||Qt(e),o=S1.rate(e,t,G);if(document.hidden||!S1.ready(e,o)){requestAnimationFrame(I1);return}ge==null||ge.begin(e,o),Ei.step(e-Oa),ct===null?Dr=void 0:Dr??(Dr=e);const n=ct!==null&&(ct>0||N3()||e-Dr>3200),a=m8(e,n&&!document.hidden);ct!==null?(ct+=a,[re,le,G,Se,ue]=ku(ct),G*=Yt(.85*H/Y,1,1.85),pe=G):G+=(1-Math.exp(-11.9*Math.min(.09,(e-Oa)*.001)))*(pe-G);const i=o<=12&&G<2e3&&!ft&&!(me!=null&&me.active)&&!Ys,r=s8(e,re,le,i?G:0),s=r.local;if(wt=r.vehicles,No=r.online,C1=r.time,Ja=Math.floor(C1),ge==null||ge.mark(3),Ys&&wt.length&&(Ys=!1,fo(Ao||wt[0].id),An(!!Ao||La&&pt.get("view")==="deck",u8,od),G=pe),(e-Ar>500||!Ar)&&(Ar=e,r.time)){const q=y8.format(r.time*1e3);j("time").textContent!==q&&(j("time").textContent=q);const X=No?"Live":"Replay";j("#status").textContent!==X&&(j("#status").textContent=X),j("#status").classList.toggle("live",No);for(const O of dl)Pr[O]=0;for(const O of wt)Pr[O.mode]++;for(const O of j("nav").children){const $=String(O.dataset.mode?Pr[O.dataset.mode]:wt.length);O.lastChild.textContent!==$&&(O.lastChild.textContent=$)}}let l=wt.find(q=>q.id===ft);ft&&!l&&fo(null);const f=K6(l),c=Math.floor(e/250);if(l){const q=l.mode!=="bus"&&l.mode!=="tram"&&l.mode!=="train";if(As("#chase",l.mode==="metro"),As("#cab",q),As("#seat",q),As("#alongside",q&&l.mode!=="ferry"),_e){if(Le&&!bt&&!(Ye&&(l.mode==="ferry"||l.mode==="train"))){const O=-l.angle*Math.PI/180,ae=(l.mode==="ferry"?O+ld():Ye&&_i?O-ad:Tu(Ye?O-2.225:O,ue,pe,Z6(l.x,l.z,pe,Ye),Ye?(he,we)=>Number.isFinite(Hs(l.x+he,l.z+we)):void 0))-ue,ie=Math.atan2(Math.sin(ae),Math.cos(ae)),de=Yt((e-Oa)*.001,0,.1);ue+=Yt(ie*(1-Math.exp(-de*5)),-1.7*de,1.7*de)}if(re=l.x,le=l.z,Le&&!Ye&&l.mode==="train"){const O=-l.angle*Math.PI/180,$=((N=l.railOffsets)==null?void 0:N[2])??0;re+=Math.sin(O)*24+Math.cos(O)*$,le+=Math.cos(O)*24-Math.sin(O)*$}}if((y2!==c||!j("#line").textContent||j("#line").dataset.id!==l.id)&&(y2=c,j("#line").dataset.id=l.id,j("#line").textContent=x1[l.mode]+"  "+l.line,j("#line").style.color=Qo[l.mode],j("h2").textContent=l.to,j("p").textContent=(l.speed==null?"—":Math.round(l.speed*3.6))+" km/h   ·   Vehicle "+l.id+(bt?l.mode==="train"?" · Simulated carriage":" · Simulated driver":f?" · Estimated route":"")),w2!==Ja||b2!==l.id||M2!==No){w2=Ja,b2=l.id,M2=No;const O=r8(l.id,No),$=t8(O.points,O.cursor,Ja),ae=Ja-l.time;j("#telemetry").hidden=!$.path&&!Number.isFinite(l.delay),j(".speed-history").style.color=Qo[l.mode],j("#speed-path").setAttribute("d",$.path),j("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/$.scale+")"),j(".timing strong").textContent=ae>9?"Stale report":ae<0?"Awaiting data":e8(l.delay),j(".timing small").textContent=ae>9?ae+" s behind":"vs schedule"}const X=Le?"Unlock":_e?"Stop following":"Follow vehicle";j("#follow").textContent!==X&&(j("#follow").textContent=X)}re=Yt(re,Xo[0]+100,Xo[1]-100),le=Yt(le,Xo[2]+100,Xo[3]-100),(G>2700||pe>=hn)&&id();const u=G>=hn+(ce?0:100)&&!!z0;u!==ce&&(ce=u,document.body.classList.toggle("regional",ce),pn=-1/0),ce&&z0(re,le,G,ue,Y,H);const d=Ye&&(l==null?void 0:l.mode)==="train",h=d&&!bt,p=Ye&&(l==null?void 0:l.mode)==="ferry",m=(Vt||d&&bt)&&l&&hi.ready(l.mode)&&G<105,v=(h?54:m?Y<H?86:74:45)*P0;te.fov!==v&&(te.fov=v,te.near=m||h?.169:1,te.updateProjectionMatrix());const y=!m&&!h&&!p&&ft&&!ce&&Y<660&&H>Y?Math.min(H*.19,154):0;y&&!((V=te.view)!=null&&V.enabled)?te.setViewOffset(Y,H,0,y,Y,H):!y&&((E=te.view)!=null&&E.enabled)&&te.clearViewOffset();const g=!_e&&!Le&&ct===null&&G<600;if(un&&g&&G*Math.sin(Se)<70){const q=G*Math.cos(Se),X=re+q*Math.sin(ue),O=le+q*Math.cos(ue);if(Math.abs(X-te.position.x)+Math.abs(O-te.position.z)>1e-5){const $=Pu(te.position,X,O,Hs,O6);$&&(re+=$.x-X,le+=$.z-O)}}un=g&&(un||Math.abs(pe-G)<.01);const x=ce?0:J(re,le),w=d?n5(l,Mo(l.mode)[0],J,Y<H,m?Vt?"seat":"window":td==="side"?"side":"roof"):p?a5(l,We.value,x):bt&&l?o5(l,Mo(l.mode)[0],Y<H,J,m):null;w&&(ue=w.yaw),jr=d||p||m?{angle:w.pitch,range:w.distance,lift:0}:Cu(re,le,ue,(w==null?void 0:w.pitch)??S0(),(w==null?void 0:w.distance)??G,_e,(q,X)=>Math.max(0,Hs(q,X,!!_e)-x),jr,(e-Oa)*.001,(q,X)=>(_e?J:X6)(q,X)-x);const b=1-Math.exp(-.01046*Math.min(90,e-Oa));Oa=e;const{angle:M,range:k}=jr;te.position.set(re+k*Math.cos(M)*Math.sin(ue),x+k*Math.sin(M),le+k*Math.cos(M)*Math.cos(ue));const P=al(ta,re,le,k);ya+=(P-ya)*b,Math.abs(ya-P)<.001&&(ya=P);const A=Ye?-l.angle*Math.PI/180:0,z=w?0:Ye&&_i?1.6-Mo(l.mode)[0]/2:Ye?_u(ue-A,k*Math.cos(M),Y/H,Mo(l.mode)[0],l.mode==="bus"?3.37:Mo(l.mode)[1],l.mode==="bus"?.34:.65):0;w?te.lookAt(re+w.aim.x,x+w.aim.y,le+w.aim.z):te.lookAt(re+Math.sin(A)*z,x+(Ye?1.35:Le?l.mode==="ferry"?4.1:1.8:ya),le+Math.cos(A)*z),Le&&(di||Di)&&(Qn.setFromQuaternion(te.quaternion,"YXZ"),Qn.y+=di,Qn.x=Yt(Qn.x+Di,-1.52,1.52),te.quaternion.setFromEuler(Qn)),te.updateMatrixWorld(),ge==null||ge.mark(4);const S=i&&G>850&&e>6500?640:180;ua!==1&&e-pn>S&&(H6(re,le,io,ce?G:Math.min(G,hn-1),te,ke),pn=e),ge==null||ge.mark(5);const _=w?Math.atan2(te.position.x-re-w.aim.x,te.position.z-le-w.aim.z):ue;j("#north svg").style.transform="rotate("+(_+di)+"rad)";const L=ce||Se>1.5?"3D":"2D";j("#tilt").textContent!==L&&(j("#tilt").textContent=L);let C=k*.828/H,T=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(q=>q/C>45)||1e3;const F=Math.round(T/C)+"px";j("#scale").style.width!==F&&(j("#scale").style.width=F);const I=T<1e3?T+" m":T/1e3+" km";j("#scale").textContent!==I&&(j("#scale").textContent=I),ce||ge==null||ge.gpu();let D;if(!ce){D4(lt,re,le,k,te.position),Jf(lt.x,lt.z,lt.range),G3(lt.x,lt.z,lt.range,y0),Sr.setFromProjectionMatrix(p8.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse));const q=G>155||te.position.y>94?Sr:null,X=au(lt.x,lt.z,lt.range,e*.001,te.position,void 0,Sr,!q);D=f8(lt.x,lt.z,lt.range,e*.001,s,te.position,X,q)}d8(e,te,wt,m,ce,D),ce||Zp(lt.x,lt.z,lt.range,io,ke.domElement.height),ce||c4(ke,Be,re,le,G,j0()||ua===1),ge==null||ge.mark(6);const R=bt&&!m&&!p&&!d&&w;if(s5(ke,Be,R?re+w.aim.x:re,R?le+w.aim.z:le,G,io,e,!ua&&_e&&l&&!ce&&l.mode!=="metro",!!R),hi.instruments(m||(l==null?void 0:l.mode)==="train"&&G<105?l:null,f,c*.25),hi(s,xn,l,re,le,G,m,te,ce,Le),c8(!Le&&f&&vd(l)?f:null,l&&Qo[l.mode],ke.domElement.height/H),ua&&++ua>2&&(ua=0),ge==null||ge.mark(7),!ce){y4(s,xn,re,le),h8(te,e*.001),B5(ke,Be,te,G,io,e,Le&&(l==null?void 0:l.mode)==="ferry"),s4(ke,Be,te,G,io,e),ou();const q=o<=12&&G>850&&e>5500;wh(ke,Be,te,io,q?e:0)}if(ge==null||ge.mark(8),z8(f,l,s),me!=null&&me.active&&me.frame(e),ge==null||ge.mark(9),ge==null||ge.finish(ce,G),e>2700&&!ce){const q=nd.sample(e,o<60);q!==io&&!Qt()&&(io=q,rd())}if(++Rr&&e-Er>1e3){const q=Math.round(Rr*1e3/(e-Er));j("#fps").textContent=q+" FPS"+(o<=15?" · idle":""),e>1500&&(!Zs||!P1||!k0)&&!ce&&((K=window.requestIdleCallback)==null||K.call(window,g8)),!Sn&&e>5e3&&q>=11&&o===12&&G<1750&&!ce&&!Qt()&&_4(re,le,G,()=>!document.hidden&&!Qt()&&ct===null&&!_e&&!ce),Rr=0,Er=e,!j("#finder").hidden&&!j("#results").children.length&&gl()}requestAnimationFrame(I1)}if(!hl&&!La&&!Ao&&(M0==="day"||M0==="night")){const e=pt.get("view"),t=pd(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks"],n=Y3?H3():Z3?K3:Q3?J3:null,a=n?(n.find(([i])=>i===e)??n[0]).slice(1):t[o.indexOf(e)]??t[0];vl(...a.slice(1)),G=pe,ya=al(ta,re,le,G)}af().then(()=>{var e;ke.extensions.has("KHR_parallel_shader_compile")&&ke.compileAsync(Be,te).catch(()=>{}),(e=window.requestIdleCallback)==null||e.call(window,()=>{!document.hidden&&!Qt()&&hi.warmCabins()}),du(dt),mh(dt),y1=J4(dt),dt.add(Y4()),requestAnimationFrame(I1)});export{Up as R,Bp as S,Xp as X,E1 as _,Te as a,R0 as b,Ni as c,e8 as o};
