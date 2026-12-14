const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/overview-jAr4Woee.js","assets/three-VwIHn9_d.js","assets/overview-B-YMMjus.css","assets/excursions-rvDwWhXr.js","assets/excursions-AGU4SNA6.css"])))=>i.map(i=>d[i]);
var X3=Object.defineProperty;var H3=(e,t,o)=>t in e?X3(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var $i=(e,t,o)=>H3(e,typeof t!="symbol"?t+"":t,o);import wr from"/hsl-3d/assets/data-6e610895cdd136ac0008b453.js";import{P as p1,V as It,a as q,W as ao,L as Mt,M as De,b as Ge,F as v0,O as m1,c as v1,D as We,d as g1,U as x1,e as i2,R as vn,f as Ht,g as gn,I as Y3,h as wo,i as Z3,T as zt,j as be,k as ve,S as J,B as se,l as Z,m as Pe,C as Te,n as K3,o as ke,p as ae,q as ei,r as an,s as No,t as g0,u as ro,G as Ko,E as Pa,v as Q3,w as J3,x as y1,y as ri,z as Ye,A as ed,H as ko,J as gt,K as ws,N as s2,Q as io,X as bs,Y as td,Z as x0,_ as ce,$ as li,a0 as r2,a1 as Nt,a2 as tt,a3 as ot,a4 as Ca,a5 as y0,a6 as od,a7 as ad,a8 as nd,a9 as id,aa as sd,ab as rd,ac as l2,ad as ld,ae as ci,af as cd,ag as c2,ah as fd,ai as f2,aj as d2,ak as dd,al as w1,am as hd,an as ud}from"./three-VwIHn9_d.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function o(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=o(a);fetch(a.href,s)}})();const pd="modulepreload",md=function(e){return"/hsl-3d/"+e},fl={},b1=function(t,o,n){let a=Promise.resolve();if(o&&o.length>0){let i=function(f){return Promise.all(f.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=i(o.map(f=>{if(f=md(f),f in fl)return;fl[f]=!0;const c=f.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${f}"]${u}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":pd,c||(h.as="script"),h.crossOrigin="",h.href=f,l&&h.setAttribute("nonce",l),document.head.appendChild(h),c)return new Promise((d,p)=>{h.addEventListener("load",d),h.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return a.then(i=>{for(const r of i||[])r.status==="rejected"&&s(r.reason);return t().catch(s)})};function M1(e){return!wr||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(wr[e]??e.slice(1))}async function _e(e,t){const o=M1(e),n=await globalThis.fetch(o,t);return!wr||!n.ok||o===e||!o.endsWith(".pack")?n:new Response(n.body.pipeThrough(new DecompressionStream("gzip")))}const Ms=10.68,vd=[[9.71,172],[92.72,167.45],[94.76,204.78]];function gd(e){let t=0;for(let o=0;o<e.length;o+=15){if(e[o]<9.6||e[o]>95||e[o+2]<167||e[o+2]>205)continue;let n=0,a=-1,s=-1;for(let l=o;l<o+15;l+=5){const f=vd.findIndex(([c,u])=>Math.abs(e[l]-c)<.03&&Math.abs(e[l+2]-u)<.03);if(f<0){n=0;break}n|=1<<f;for(let c=o;c<o+15;c+=5)e[l+1]<4&&Math.abs(e[c+1]-25.86)<.05&&Math.abs(e[l]-e[c])<.01&&Math.abs(e[l+2]-e[c+2])<.01&&(a=l,s=c)}if(n!==3&&n!==6||a<0)continue;const i=(e[s+3]-e[a+3])/(e[s+1]-e[a+1]),r=(e[s+4]-e[a+4])/(e[s+1]-e[a+1]);for(let l=o;l<o+15;l+=5)e[l+1]>=4||(e[l+3]+=i*(Ms-e[l+1]),e[l+4]+=r*(Ms-e[l+1]),e[l+1]=Ms);t++}return t}const xd=`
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
}`;function h2(e,t){let o=0;for(let n=0;n<e.length;n+=8){const a=n+t,s=e[a],i=e[a+2];s>=9.68&&s<=92.76&&Math.abs(i-167.45+.05481*(s-92.72))<.095||(n!==o&&e.copyWithin(o,n,n+8),o+=8)}return e.subarray(0,o)}const E0=e=>Math.abs(Math.sin(e)*43758.5453)%1;function yd(e,t,o){return[E0(e*7+t*13+o*2),.21+.65*E0(Math.round(t/4)*4+Math.floor(e/36)+Math.floor(o/36)),E0(o*7+e*3)]}var o2,a2;const wd=((a2=(o2=globalThis.matchMedia)==null?void 0:o2.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:a2.matches)===!0;function Ze(e=navigator,t=wd){return u2||t||e.hardwareConcurrency<=4||e.deviceMemory<=4}function bd(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let u2=!1;function Md(e){const t=e.getExtension("WEBGL_debug_renderer_info");u2=!!t&&bd(e.getParameter(t.UNMASKED_RENDERER_WEBGL))}const $={value:!1},xn={paneImage:{value:null},panePlane:{value:new It},paneRect:{value:new It}},_i=`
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
`;function Go(e,t,o,n,a,s,i,r=1){const l=Math.hypot(o,n);o/=l,n/=l;const f=e*n-t*o;return{nx:o,nz:n,offset:e*o+t*n,left:f-a/2,right:f+a/2,bottom:s,top:i,density:r}}function La(e,t,o,n,a,s,i){const r=Math.sin(s),l=Math.cos(s);return Go(e+i*r,t+i*l,r,l,o,n,a,.72)}const zd=[La(191.16,348.29,17.35,4.35,12.88,Math.PI/2+.0513,.256),La(196.74,373.42,6.32,10.2,12.68,Math.PI/2+.054,.256),La(192.935,330.26,15.2,4,18,Math.PI/2+.0526,.256),La(140.26,395.51,11.12,8.02,19.01,.054,1.05),La(177.3,382.35,35,4.57,13.95,.054,.4445),La(107.08,386.46,27.56,5,13.35,.054,.2805),Go(743.16,1004.25,1,-.06035,84,8.85,25.48,.61)],br=new Map;function fi(e,t){t!=null&&t.length?br.set(e,t):br.delete(e)}function kd(e){const t=new Map;for(let n=0;n<e.length;n+=8){const[,a,s,i,r,l,f,c]=e.subarray(n,n+8),u=Go(a+.048*r,i+.048*l,r,l,f,s-c/2,s+c/2),h=Math.round(u.nx*2e3)+":"+Math.round(u.nz*2e3)+":"+Math.round(u.offset*10),d=t.get(h);if(!d){u.area=f*c,t.set(h,u);continue}d.left=Math.min(d.left,u.left),d.right=Math.max(d.right,u.right),d.bottom=Math.min(d.bottom,u.bottom),d.top=Math.max(d.top,u.top),d.area+=f*c}const o=[...t.values()];for(const n of o)n.density=Math.min(.83,n.area/((n.right-n.left)*(n.top-n.bottom)));return o}const p2=new v0,Mr=new Ge,Mn=new q,fo=new Float64Array(24),Sd=new Float64Array(24);function Ad(e){Mr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p2.setFromProjectionMatrix(Mr)}function Pd(e,t){const{nx:o,nz:n,offset:a,left:s,right:i,bottom:r,top:l}=e,f=o*t.x+n*t.z-a;if(f<.38||f>104)return 0;const c=t.x*n-t.z*o;if(c<s-105||c>i+105||t.y>l+78)return 0;let u=fo,h=Sd,d=8;fo[0]=fo[6]=s,fo[2]=fo[4]=i,fo[1]=fo[3]=r,fo[5]=fo[7]=l;for(const y of p2.planes){const v=y.normal,x=v.x*n-v.z*o,w=y.constant+a*(v.x*o+v.z*n);let b=0,z=u[d-2],S=u[d-1],P=x*z+v.y*S+w;for(let M=0;M<d;M+=2){const A=u[M],_=u[M+1],D=x*A+v.y*_+w;if(P<0!=D<0){const C=P/(P-D);h[b++]=z+C*(A-z),h[b++]=S+C*(_-S)}D>=0&&(h[b++]=A,h[b++]=_),z=A,S=_,P=D}if(b<6)return 0;d=b;const k=u;u=h,h=k}let p=0,m,g;e.lo=i,e.hi=s,e.min=l,e.max=r;for(let y=0;y<=d;y+=2){const v=u[y%d],x=u[y%d+1];Mn.set(o*a+n*v,x,n*a-o*v).applyMatrix4(Mr),y&&(p+=m*Mn.y-g*Mn.x),m=Mn.x,g=Mn.y,e.lo=Math.min(e.lo,v),e.hi=Math.max(e.hi,v),e.min=Math.min(e.min,x),e.max=Math.max(e.max,x)}return Math.abs(p)*.125*e.density*(1-De.smoothstep(f,65,104))}function Cd(e,t,o,n){const{nx:a,nz:s,offset:i}=o,r=a*t.x+s*t.z-i,l=t.x*s-t.z*a;e.position.set(t.x-2*r*a,t.y,t.z-2*r*s),e.rotation.set(0,Math.atan2(-a,-s),0);const f=.11+.06*(o.hi-o.lo),c=.11+.06*(o.max-o.min),u=o.lo-f,h=o.hi+f,d=o.max+c,p=o.min-c;n.set(u,p,1/(h-u),1/(d-p)),e.near=r+.21,e.far=r+480;const m=e.near/r;e.projectionMatrix.makePerspective((l-h)*m,(l-u)*m,(d-t.y)*m,(p-t.y)*m,e.near,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const dl=new p1,hl=new q;let R0,ho,U0,ul=-1/0,pl=-1/0,ml=-1/0;function Td(e,t,o,n,a,s){var z;const{paneImage:i,panePlane:r,paneRect:l}=xn,f=o.position,c=Ze(),u=Math.min(60,s-ml);ml=s;const h=r.value.w;if(r.value.w=0,n>155||f.y>94||a<.69){ho=null;return}Ad(o);let d=0,p=0,m;function g(S){for(const P of S){const k=Pd(P,f),M=k*(P===ho?1.26:1);P===ho&&(p=k),M>d&&(d=M,m=P)}}g(zd);for(const[S,P]of br)S.visible&&((z=S.parent)!=null&&z.visible)&&g(P);const y=c?.065:.018;if(d<y){ho=null;return}if(m!==ho&&p>y&&U0===$.value&&h>.03){r.value.w=Math.max(0,h-u/92);return}const v=m;v!==ho&&(pl=s-(ho?0:136));const x=v!==ho||U0!==$.value,b=hl.distanceToSquared(f)<4e-4?c?82:32:c?32:12;if(x||s-ul>=b){ho=v,U0=$.value,ul=s,hl.copy(f),Cd(dl,f,v,l.value),R0??(R0=new ao(c?320:640,c?192:384,{minFilter:Mt}));const S=e.getRenderTarget();i.value=null;try{e.setRenderTarget(R0),e.render(t,dl)}finally{e.setRenderTarget(S),i.value=R0.texture}}r.value.set(v.nx,v.nz,v.offset,De.smoothstep(d,y,y*2.7)*De.smoothstep(s-pl,0,136))}const ht=new m1(-1,1,1,-1,.5,2400),m2=new q(.72,1,.54).normalize();ht.position.copy(m2);ht.lookAt(0,0,0);ht.layers.set(1);const Id=new v1({side:We,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4}),pe={sunDepth:{value:null},sunMatrix:{value:new Ge},sunParams:{value:new q(0,0,0)}},ye=`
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
`;let Fa,zr=!0,vl,gl,zn;const Da=new q,_d=ht.quaternion.clone().invert();function Zo(){zr=!0}function Ld(e,t,o,n,a,s=!1){const i=pe.sunParams.value;if(i.z=$.value?1-De.smoothstep(a,850,1550):0,!i.z||s&&Fa&&zn)return;if(!Fa){const g=Ze()?1024:2048,y=new g1(g,g,x1);y.compareFunction=i2,y.magFilter=y.minFilter=Mt,Fa=new ao(g,g,{format:vn,depthTexture:y}),i.x=1/g}const r=a<86||zn===160&&a<116,l=a>440||zn===1024&&a>=300,f=r?160:l?1024:448,c=f/8;Da.set(o,18,n).applyQuaternion(_d);const u=Math.round(Da.x/c)*c,h=Math.round(Da.y/c)*c;if(!zr&&vl===u&&gl===h&&zn===f)return;zr=!1,vl=u,gl=h,zn=f,Da.set(u,h,Da.z).applyQuaternion(ht.quaternion),ht.position.copy(Da).addScaledVector(m2,1200),ht.left=ht.bottom=-f/2,ht.right=ht.top=f/2,ht.updateProjectionMatrix(),ht.updateMatrixWorld(),i.y=f/Fa.width*1.35,pe.sunMatrix.value.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse);const d=e.getRenderTarget(),p=t.overrideMaterial,m=t.background;try{t.background=null,t.overrideMaterial=Id,e.setRenderTarget(Fa),e.render(t,ht)}finally{e.setRenderTarget(d),t.overrideMaterial=p,t.background=m}pe.sunDepth.value=Fa.depthTexture}const Fd="17-74617-37940",Oo=.04933181,Xo=.99878245,v2=234.87806,g2=727.2268,zs=(e,t)=>[v2+Xo*e+Oo*t,g2-Oo*e+Xo*t];function Dd(e){for(let o=420;o<510;o+=5){const[n,a,s]=e.subarray(o,o+3);if(Math.abs((n-v2)*Oo+(s-g2)*Xo)>.01||Math.min(Math.abs(a-31.193),Math.abs(a-5.11))>.003)return!1}for(let o=420;o<510;o+=5)e[o+1]>10.63||(e[o+3]+=(.36437428-e[o+3])*(10.63-e[o+1])/(31.193-e[o+1]),e[o+1]=10.63);return!0}function Ed(e){let t=0;for(let o=0;o<e.length;o+=15){let n=!0;for(let a=o;a<o+15;a+=5){const s=e[a]-219.56,i=e[a+2]-399.54,r=s*.99832-i*.05784,l=s*.05784+i*.99832;if(Math.abs(Math.abs(r)-3.98)>.05||Math.abs(Math.abs(l)-3.99)>.05||e[a+1]>6.02){n=!1;break}}if(n){t++;for(let a=0;a<3;a++)e[o+5+a]=e[o+10+a]=e[o+a]}}return t}function Rd(e){const t=new Map,o=[];function n(a){for(;a.parent;)a=a.parent;return a}for(let a=0;a<e.length;a+=15){const s=e[a+3],i=e[a+4];if(s<0||s!==e[a+8]||s!==e[a+13]||i!==e[a+9]||i!==e[a+14])continue;const r=e[a+5]-e[a],l=e[a+7]-e[a+2],f=e[a+6]-e[a+1],c=e[a+10]-e[a],u=e[a+12]-e[a+2],h=e[a+11]-e[a+1];if(Math.abs(r*u-l*c)>.16*Math.hypot(f*u-l*h,r*h-f*c))continue;let d={min:1/0,max:-1/0,size:1};for(let p=a;p<a+15;p+=5){const m=[s,i,e[p],e[p+1],e[p+2]].join(","),g=t.get(m);if(g){let y=n(g);y!==d&&(d.size<y.size&&([d,y]=[y,d]),y.parent=d,d.size+=y.size,d.min=Math.min(d.min,y.min),d.max=Math.max(d.max,y.max))}d.min=Math.min(d.min,e[p+1]),d.max=Math.max(d.max,e[p+1]),t.set(m,d)}o.push({i:a,a:d})}for(const{i:a,a:s}of o){const{min:i,max:r}=n(s);if(!(r-i<3))for(let l=a;l<a+15;l+=5)e[l+3]=-1-e[l+3],e[l+4]=(e[l+1]-i)/(r-i)}}function Ud(e){const t=new Float32Array(e.length/5*3),o=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let i=0,r=0;i<e.length;i+=15){const l=e[i+5]-e[i],f=e[i+6]-e[i+1],c=e[i+7]-e[i+2],u=e[i+10]-e[i],h=e[i+11]-e[i+1],d=e[i+12]-e[i+2],p=f*d-c*h,m=c*u-l*d,g=l*h-f*u,y=Math.sqrt(p*p+m*m+g*g)||1;for(let v=i;v<i+15;v+=5){t[r++]=p/y,t[r++]=m/y,t[r++]=g/y;for(let x=0;x<3;x++)o[x]=Math.min(o[x],e[v+x]),n[x]=Math.max(n[x],e[v+x])}}const a=o.map((i,r)=>(i+n[r])*.5);let s=0;for(let i=0;i<e.length;i+=5){const r=e[i]-a[0],l=e[i+1]-a[1],f=e[i+2]-a[2];s=Math.max(s,r*r+l*l+f*f)}return{normals:t,min:o,max:n,center:a,radius:Math.sqrt(s)}}async function jd({source:e,key:t,centre:o}){const n=new Float32Array(await e.arrayBuffer());Rd(n);const a=t===Fd&&Dd(n);return o&&Ed(n),t==="17-74616-37937"&&gd(n),{vertices:n,bookshop:a,...Ud(n)}}let Ea,qd=0,j0=!1;const Ra=new Map;function So(e,t={},o){async function n(){const a=o&&await jd(o),s=await createImageBitmap(e,t);return o?{image:s,mesh:a}:s}return j0||typeof Worker>"u"?n():new Promise((a,s)=>{const i=()=>n().then(a,s);if(!Ea){try{Ea=new Worker(new URL("/hsl-3d/assets/decode-map.worker-DqgT47Hz.js",import.meta.url),{type:"module"})}catch{j0=!0,i();return}Ea.onmessage=({data:{id:l,image:f,mesh:c,error:u}})=>{const h=Ra.get(l);Ra.delete(l),u?h.reject(new Error(u)):h.resolve(c?{image:f,mesh:c}:f)},Ea.onerror=()=>{j0=!0,Ea.terminate();for(const l of Ra.values())l.fallback();Ra.clear()}}const r=++qd;Ra.set(r,{resolve:a,reject:s,fallback:i});try{Ea.postMessage({id:r,source:e,options:t,page:o})}catch{Ra.delete(r),i()}})}async function z1(e,t){const o=await _e(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const n=await So(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});return t!=null&&t.aborted&&(n.close(),t.throwIfAborted()),n}function Vd(e,t){const{width:o,height:n}=t;e.drawImage(t,0,0);const{data:a}=e.getImageData(0,0,o,n);for(let s=0;s<a.length;s+=4){const i=a[s],r=a[s+2],l=Math.min(1,Math.max(0,(i-r-20)/61));a[s+3]=l*Math.max(0,i-157)*2.6}return{data:new Uint8Array(a.buffer),width:o,height:n}}function Nd(){const e=new Ht(new Uint8Array([107,114,132,0]),1,1);e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=gn,e.magFilter=Mt,e.needsUpdate=!0;function t(n){e.dispose(),e.image=n,e.needsUpdate=!0}function o(){new Y3().load("/facades.webp",n=>{const a=document.createElement("canvas");a.width=n.width,a.height=n.height,t(Vd(a.getContext("2d"),n))})}return typeof OffscreenCanvas>"u"?o():_e("/facades.webp").then(n=>n.blob()).then(n=>{const a=new Worker(new URL("/hsl-3d/assets/facade.worker-BA0LPYwI.js",import.meta.url),{type:"module"});a.onmessage=({data:s})=>{a.terminate(),s?t(s):o()},a.onerror=()=>{a.terminate(),o()},a.postMessage(n)}).catch(o),e}const we=`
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
`,Be={value:0},xa={waveField:{value:null},ferries:{value:Array.from({length:4},()=>new It)},bends:{value:new Float32Array(4)},speeds:{value:new Float32Array(4)},boatCount:{value:0}};function Bd(e,t,o,n){let a=0;if(!t||t==="ferry")for(const s of e){if(s.mode!=="ferry"||Math.hypot(o-s.x,n-s.z)>3800)continue;const i=s.angle*Math.PI/180;if(xa.ferries.value[a].set(s.x,s.z,-Math.sin(i),Math.cos(i)),xa.bends.value[a]=s.bend||0,xa.speeds.value[a]=De.smoothstep(s.speed||0,.35,5.6),++a===4)break}xa.boatCount.value=a}const nn={cloudDome:{value:null},domeReady:{value:!1}},w0=`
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
`,Wd=`
uniform int boatCount;
uniform vec4 ferries[4];
uniform float speeds[4],bends[4];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${w0}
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
`;function $d(e){const t=new Ht(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=wo,t.generateMipmaps=!0,t.anisotropy=Ze()?1:2,t.magFilter=Mt,t.minFilter=gn,t.needsUpdate=!0,xa.waveField.value=t,_e("/waves.bin").then(async r=>{const l=new Uint8Array(await r.arrayBuffer());if(!r.ok||l.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:l,width:256,height:256},t.needsUpdate=!0}).catch(r=>console.warn("Using calm water",r));const o=new Uint8Array(256*256);let n=8125;for(let r=0;r<o.length;r++)n=Math.imul(n,1664525)+1013904223>>>0,o[r]=n>>>24;const a=new Ht(o,256,256,vn);a.wrapS=a.wrapT=wo,a.generateMipmaps=!0,a.magFilter=Mt,a.minFilter=Z3,a.needsUpdate=!0;const s=Ze();z1(s?"/sky-2048.webp":"/sky-4096.webp").then(r=>{const l=new zt(r);l.wrapS=wo,l.needsUpdate=!0,nn.cloudDome.value=l,nn.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const i=new be(new ve(2,2),new J({depthWrite:!1,uniforms:{daylight:$,waveTime:Be,...nn,weather:{value:a}},vertexShader:`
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
      ${w0}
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
      }`}));i.renderOrder=100,i.frustumCulled=!1,i.onBeforeRender=()=>{Be.value=performance.now()*.001},e.add(i)}const Vs=[];let x2=-1/0,xl=-1/0,yl=-1/0;function k1(e){x2=e+85}function Ot(e=performance.now()){return e<x2}function Gd(e=performance.now()){return b0(e)||Ot(e)&&e<yl?!0:(yl=e+330,!1)}function kr(e){if(b0(e)||Ot(e)&&e-xl<125){requestAnimationFrame(kr);return}xl=e,Vs.shift()(),Vs.length&&requestAnimationFrame(kr)}function xt(){return typeof requestAnimationFrame!="function"?Promise.resolve():new Promise(e=>{Vs.push(e),Vs.length===1&&requestAnimationFrame(kr)})}let S1=-1/0,di=-1/0;function y2(e){k1(e),e-di>120&&(S1=e),di=e}function b0(e=performance.now()){return e-di<100&&e-S1<720}function M0(e=performance.now()){return e-di<2800}function Od(e=performance.now()){return e-di<620&&e-S1<1450}function Xd(){const e=[],t=[],o=[];for(const[i,r,l,f]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[c,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c*i,u*r,l),t.push(f);for(let i=0;i<3;i++)for(let r=0;r<4;r++){const l=i*4+r,f=i*4+(r+1)%4;o.push(l,f,f+4,l,f+4,l+4)}const n=e.length/3;for(const[i,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.458*i,.469*r,.048),t.push(3);o.push(n,n+1,n+2,n,n+2,n+3);const a=e.length/3;for(const[i,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(.69*i,.5*r-.16,.031),t.push(4);o.unshift(a,a+1,a+2,a,a+2,a+3);const s=new se;return s.setAttribute("position",new Z(e,3)),s.setAttribute("part",new Z(t,1)),s.setIndex(o),s}const w2=Xd(),b2=`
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
 }`,M2=`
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
 ${_i}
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
 }`;let Gi;function Hd(){return Gi||(Gi=new Pe(w2,new J({vertexShader:b2,fragmentShader:M2,transparent:!0,depthWrite:!1}),1),Gi.setColorAt(0,new Te)),Gi}function Yd(e,t,o){const n=new J({uniforms:{daylight:$,...pe,...xn,facades:t.facades,horizon:t.horizon,origin:t.origin},transparent:!0,depthWrite:!1,vertexShader:b2,fragmentShader:M2}),a=new Pe(w2,n,e.length/8);return a.name="Recessed windows",a.renderOrder=-2,z2(a,e,o),a}function z2(e,t,o){let n=0;const a=o?new Float32Array(t.length):t,s=new Ge,i=new Te;for(let r=0;r<t.length;r+=8){const[,l,f,c,u,h,d,p]=t.subarray(r,r+8);o&&(l-o.x)**2+(c-o.z)**2>21025||(o&&a.set(t.subarray(r,r+8),n*8),s.set(h*d,0,u,l,0,p,0,f,-u*d,0,h,c,0,0,0,1),e.setMatrixAt(n,s),i.fromArray(yd(l,f,c)),e.setColorAt(n++,i))}e.count=n,e.visible=n>0,e.boundingSphere=null;for(const r of[e.instanceMatrix,e.instanceColor])!r||!n||(r.clearUpdateRanges(),r.addUpdateRange(0,n*r.itemSize),r.needsUpdate=!0);fi(e,kd(a.subarray(0,n*8))),o&&(e.userData.center={x:o.x,z:o.z})}function k2(e){const t=e.userData.windowJob;t&&(t.controller.abort(),t.panes&&(fi(t.panes,null),t.panes.removeFromParent(),t.panes.material.dispose(),t.panes.dispose()),delete e.userData.windowJob)}function S2(e,t,o){var r;if(t>131){k2(e);return}const n=e.userData.windowJob;if(n){const l=(r=n.panes)==null?void 0:r.userData.center;o&&l&&(o.x-l.x)**2+(o.z-l.z)**2>900&&z2(n.panes,n.data,o);return}if(t>98)return;const a=e.userData.windowJob={controller:new AbortController},s=a.controller.signal,i=(Array.isArray(e.material)?e.material[0]:e.material).uniforms;_e("/city/openings/"+e.name+".bin",{signal:AbortSignal.any([s,AbortSignal.timeout(12e3)])}).then(l=>{if(!l.ok)throw Error(l.status);return l.arrayBuffer()}).then(async l=>{if(!(!l.byteLength||s.aborted)){if(l.byteLength%32)throw Error("Invalid opening records");await xt(),!s.aborted&&(a.data=new Float32Array(l),e.name==="17-74616-37937"&&(a.data=h2(a.data,1)),a.panes=Yd(a.data,i,o),e.add(a.panes))}}).catch(l=>{s.aborted||console.warn("Window details unavailable",l)})}function Zd(){const e=new Map;function t(o,n,a,s){let i=e.get(o);if(!i){i=document.createElement("canvas"),i.width=Math.ceil(n*2),i.height=a*2;const r=i.getContext("2d");r.setTransform(2,0,0,2,i.width/2,a),s(r),e.size>=128&&e.clear(),e.set(o,i)}return i}return{regional(o,n,a,s){const i=t("r"+s,10,10,r=>{r.fillStyle=s,r.strokeStyle="white",r.beginPath(),r.arc(0,0,3.5,0,2*Math.PI),r.fill(),r.stroke()});o.drawImage(i,n-5,a-5,10,10)},dot(o,n,a,s){const i=t(s,42,42,r=>{r.fillStyle=r.shadowColor=s,r.shadowBlur=14,r.beginPath(),r.arc(0,0,4,0,7),r.fill(),r.shadowBlur=0,r.fillStyle="white",r.beginPath(),r.arc(0,0,2,0,7),r.fill()});o.drawImage(i,n-21,a-21,42,42)},badge(o,n,a,s,i,r,l){const f=i+(r?"s":"n")+(l?"r":"l")+s,c=t(f,2*s+36,64,u=>{u.shadowColor="#030819",u.shadowBlur=l?4:12,u.shadowOffsetY=4,u.beginPath(),u.roundRect(-s,-13,s*2,26,9),u.fillStyle=r?i:"#091526",u.fill(),u.shadowBlur=u.shadowOffsetY=0,u.strokeStyle=r?"white":i,u.lineWidth=1.6,u.stroke()});o.drawImage(c,n-c.width/4,a-32,c.width/2,64)}}}const Yn=[0,-18,18,-34,34],Oi=new Uint32Array(Yn.length);function Kd(e,t){Oi.fill(0);for(const n of t){if(Math.abs(n.x-e.x)>=55)continue;const a=n.y-e.y;if(!(Math.abs(a)>=46))for(let s=0;s<Yn.length;s++)Math.abs(a-Yn[s])<12&&Oi[s]++}let o=0;for(let n=1;n<Yn.length;n++)Oi[n]<Oi[o]&&(o=n);return Yn[o]}function Qd(e,t,o,n,a,s){for(const l of e)if(Math.abs(l.x-o)<a+52&&Math.abs(l.y-n)<24)return!0;const i=a+(s?62:16),r=s?85:51;for(const l of t)if(Math.abs(l.y-n)<r&&Math.abs(l.x-o)<i+l.w)return!0;return!1}K3.setURLModifier(M1);"serviceWorker"in navigator&&navigator.serviceWorker.register("/hsl-3d/sw.js",{updateViaCache:"none"}).catch(e=>console.warn("Local asset cache unavailable",e));function Jd(e,t,o){const a=Math.floor(e/1216),s=Math.floor(t/1216),i=e-a*1216,r=t-s*1216,l=(h,d)=>"/ortho/"+(9327+h)+"-"+(4742+d)+".webp",f=o>=610?[l(a,s)]:[],c=Math.min(i,1216-i),u=Math.min(r,1216-r);return Math.min(c,u)<280&&Math.min(c,u)>55&&f.push(c<u?l(a+(i<608?-1:1),s):l(a,s+(r<608?-1:1))),f}let wl,bl=0,q0=!1;function e4(e,t,o,n){var i;const a=navigator.connection;if(q0||bl>=2||!window.requestIdleCallback||!((i=navigator.serviceWorker)!=null&&i.controller)||!navigator.onLine||a!=null&&a.saveData||a!=null&&a.effectiveType&&a.effectiveType!=="4g"||a!=null&&a.downlink&&a.downlink<5)return;const s=[Math.round(e/40),Math.round(t/40),o>=610].join();if(wl!==s){wl=s;return}q0=!0,window.requestIdleCallback(r=>{var l;if(q0=!1,!(r.timeRemaining()<4||!n()))for(const f of Jd(e,t,o)){const c=M1(f);if(!(!c.startsWith("/hsl-3d/data/")||Ml.has(c))){Ml.add(c),bl++,(l=navigator.serviceWorker.controller)==null||l.postMessage({type:"warm-photo",url:c});break}}})}const Ml=new Set;function jt(e,t,o,n){return e<t+(o?n:0)}function t4(e,t,o,n){return o&&jt(e,n?105:63,t===2,14)?2:jt(e,302,t>0,60)?1:0}function o4(e,t,o){const n=e.x-t.x*o,a=e.z-t.y*o;return Math.hypot(Math.max(-n,n-o,0),Math.max(-a,a-o,0))}function A2(e,t,o){let n=e.size-t.size;if(!(n<=0)){for(const a of e.keys())if(!t.has(a)&&(o(a),--n===0))break}}function a4(e,t,o,n,a){const s=Math.hypot(a.x-t,a.z-o),i=Math.sqrt(Math.max(0,n*n-s*s)),r=Math.min(1,Math.max(0,(s/Math.max(1,n)-.78)/.2)),l=r*r*(3-2*r);return e.x=t+(a.x-t)*l,e.z=o+(a.z-o)*l,e.range=n+(Math.min(n,i*2+35)-n)*l,e}function n4(e){const t=e?.77:1;let o=t,n=0,a=0,s=0,i=0,r,l=12e3;return{ceiling:t,sample(f,c=!1){const u=f-r;return r=f,c||!(u>0)||u>350?(s=a=n=i=0,o):(i+=u,s++,u>25&&a++,i<850||(a>=Math.max(4,s*.09)?(o=Math.max(.55,o-(a>s*.35?.15:.08)),n<3e3&&(l=Math.min(45e3,l*1.5)),n=0):(n=a<=1?n+i:0,n>=l&&o<t&&(o=Math.min(t,o+.05),n=0)),s=a=i=0),o)}}}function i4(){let e,t=0,o=1e3/60;return(n,a)=>{const s=n-e;if(e=n,!a||!(s>0)||s>250)return t=0,0;o+=.1*(Math.min(s,40)-o),t+=Math.min(s,20);const i=Math.min(1,t/650);return .001*o*i*i*(3-2*i)}}function s4(e){let t=0,o=0,n=0;return{wake(a){t=a+1300,n<30&&(o=0)},rate(a,s,i){return s||a<t?60:i>3900?8:!e&&i<110?60:i<500?30:e?10:12},ready(a,s){const i=1e3/s;return n!==s&&(o=0),n=s,a+1<o?!1:(o=(a-o>i?a:o)+i,!0)}}}const r4=[.19,.11,.07,.05,.06,.16,.42,.8,1,.83,.73,.77,.84,.79,.78,.85,1,.97,.82,.68,.59,.49,.39,.28],l4=[.36,.29,.22,.16,.11,.09,.13,.21,.33,.46,.61,.72,.81,.88,.9,.88,.84,.8,.75,.7,.65,.59,.51,.43];let P2,zl,V0,kl;function C2(e=Date.now()){const t=Math.floor(e/36e5);return t!==zl&&(P2??(P2=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",weekday:"short",hour:"2-digit",hourCycle:"h23"})),V0=Sl(t),kl=Sl(t+1),zl=t),V0+(kl-V0)*(e/36e5-t)}function Sl(e){let t,o;for(const n of P2.formatToParts(e*36e5))n.type==="weekday"&&(t=n.value),n.type==="hour"&&(o=Number(n.value));return(t==="Sat"||t==="Sun"?l4:r4)[o]}function Ns(e){return(e+.5)*.618033988749895%1}const ya=1216,ka=16,bt=ya/ka,xo=bt+1;function c4(e,t,o){const n=new Float32Array(xo*xo);for(let a=0;a<xo;a++)for(let s=0;s<xo;s++)n[a*xo+s]=o(e*ya+ka*s,t*ya+ka*a);return n}function Al(e,t,o,n,a){return e+(t-e)*n+(o-e)*a}function f4(e,t,o){const n=Math.min(bt,Math.max(0,t/ka)),a=Math.min(bt,Math.max(0,o/ka)),s=Math.min(bt-1,Math.floor(n)),i=Math.min(bt-1,Math.floor(a)),r=i*xo+s,l=n-s,f=a-i;return l+f<=1?Al(e[r],e[r+1],e[r+xo],l,f):Al(e[r+xo+1],e[r+xo],e[r+1],1-l,1-f)}const Xt=40*bt+1,hi=32*bt+1;function N0(e){const t=new Int8Array(e),o=new Int16Array(hi*Xt);let n=0;for(let s=0;s<hi;s++){let i=0,r=0;for(let l=s*Xt;l<(s+1)*Xt;l++){const f=s?o[l-Xt]:0;let c=t[n++];c===-128&&(c=t[n++]&255|t[n++]<<8),i=o[l]=i+f-r+c,r=f}}if(n!==t.length)throw Error("Unexpected elevation grid size");const a=new Map;for(let s=-22;s<10;s+=8)for(let i=-23;i<17;i+=8)a.set(i+","+s,T2(o,i,s));return{heights:o,regions:a}}const Sr=bt*8/4;function T2(e,t,o){const n=Sr+1,a=new Float32Array(n*n);if(!e)return a.fill(-2);const s=(t+23)*bt,i=(o+22)*bt,r=new Int16Array(n+1);r.fill(32767);for(let l=-1;l<n;l++){const f=i+l*4,c=Math.max(f,0),u=Math.min(hi-1,f+4);let h=32767;for(let d=-1;d<n;d++){const p=s+d*4,m=Math.max(p,0),g=Math.min(Xt-1,p+4);let y=32767;for(let x=c;x<=u;x++){const w=x*Xt+g;for(let b=x*Xt+m;b<=w;b++)y=Math.min(y,e[b])}const v=Math.min(r[d+1],y);r[d+1]=y,d>=0&&l>=0&&(a[l*n+d]=Math.min(v,h)*.1-2),h=v}}return a}let ks;async function d4(e){if(typeof Worker>"u")return N0(e);let t;try{return t=new Worker(new URL("/hsl-3d/assets/terrain.worker-qxcrSFKs.js",import.meta.url),{type:"module"}),await new Promise((o,n)=>{t.onmessage=({data:a})=>o(a),t.onerror=t.onmessageerror=n,t.postMessage(e,[e])})}catch{return e.byteLength?N0(e):N0(await I2())}finally{t==null||t.terminate()}}let ha,h4;async function I2(){const e=await _e("/terrain.bin");if(!e.ok)throw Error("Terrain HTTP "+e.status);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function u4(){({heights:ha,regions:ks}=await d4(await I2()))}function _2(){return h4??(h4=u4().catch(e=>{console.warn("Terrain unavailable",e)}))}function Q(e,t){if(!ha)return 0;const o=e/ka,n=t/ka,a=Math.floor(o),s=Math.floor(n),i=o-a,r=n-s,l=a+23*bt,f=s+22*bt,c=Math.max(0,Math.min(hi-1,f))*Xt+Math.max(0,Math.min(Xt-1,l)),u=l>=0&&l<Xt-1?1:0,h=f>=0&&f<hi-1?Xt:0,d=ha[c+u]*.1,p=ha[c+h]*.1;if(i+r<=1){const g=ha[c]*.1;return g+(d-g)*i+(p-g)*r}const m=ha[c+u+h]*.1;return m+(p-m)*(1-i)+(d-m)*(1-r)}function p4(e,t){return(ks==null?void 0:ks.get(e+","+t))??T2(ha,e,t)}const B0=e=>Math.min(1,Math.max(0,e)),Ar=[];for(const e of[18,54,118])for(let t=0;t<12;t++){const o=t*Math.PI/6;Ar.push([e*Math.cos(o),e*Math.sin(o)])}function m4(e,t,o,n,a=Q){const{x:s,y:i,z:r}=e.position,l=e.matrixWorld.elements,f=(w,b)=>(w*l[0]+b*l[2])/Math.sqrt(64+w*w+b*b),c=Math.max(0,i-a(s,r)),u=1/(1+(c/105)**2);let h=0,d=0;for(const[w,b]of Ar){const z=B0(1-a(s+w,r+b));h+=z,d+=z*f(w,b)}d=.84*d/Math.max(1,h),h=B0(h/(Ar.length*.63));const p=1/(1+((s-175)**2+(r-388)**2)/22500),m=1/(1+((s-840)**2+(r-753)**2)/16e3),g=1/(1+(s*s+r*r)/32e5),y={wind:[.038+.38*(1-u)+h*.056,0],surf:[h*u*.47,d-.23],swell:[h*u*.32,d+.23],city:[u*(1-h)*(.075+.24*g+.26*p)*(.43+.57*n),f(141-s,425-r)*p*.64],crowd:[u*n*.46*(p+.77*m),.77*(p>m?f(175-s,386-r):f(840-s,753-r))],wheels:[0,0,1],motor:[0,0,1],rail:[0,0,1]};function v(w,b,z,S){const P=y[w];if(b<=0)return;const k=P[0]**2+b**2,M=b**2/k;P[0]=Math.sqrt(k),P[1]+=M*(z-P[1]),P[2]+=M*(S-P[2])}function x(w){if(w.mode==="metro"||w.mode==="ferry")return;const b=w.x-s,z=w.z-r,S=b*b+z*z;if(!(S<14400))return;const P=f(b,z),k=B0((w.speed||0)/16),M=(w.alpha??1)/(1+(S+c*c)/420);w.mode==="train"||w.mode==="tram"?v("rail",M*(.075+k*.63),P,.65+k*.79):(v("motor",M*(.125+.18*k),P,.74+.78*k),v("wheels",M*.56*k,P,.72+.5*k))}c<160&&(t.forEach(x),o==null||o.forEach(x));for(const w of Object.values(y))w[0]=Math.min(.61,w[0]),w[1]=Math.min(.94,Math.max(-.94,w[1]));return y}function v4(){const e=document.querySelector("#ambience"),t=window.AudioContext||window.webkitAudioContext;if(!t||!window.Worker)return e.hidden=!0,()=>{};let o,n,a,s,i,r=!1,l=-1/0;const f={};function c(p){console.warn("Environmental sound unavailable",p),s==null||s.terminate(),o==null||o.close().catch(()=>{}),r=!1,e.title="Environmental sound unavailable",e.disabled=!0,e.setAttribute("aria-pressed","false")}function u(){o=new t({latencyHint:"playback"}),a=o.createBiquadFilter(),a.type="lowpass",n=o.createGain(),n.gain.value=0,a.connect(n).connect(o.destination),s=new Worker(new URL("/hsl-3d/assets/ambience-synth-CVsxsSMJ.js",import.meta.url),{type:"module"}),s.onerror=c,s.onmessage=({data:{name:p,pcm:m,sampleRate:g}})=>{const y=o.createBuffer(1,m.length,g);y.copyToChannel(m,0);const v=o.createBufferSource(),x=o.createGain(),w=o.createStereoPanner();v.buffer=y,v.loop=!0,x.gain.value=0,v.connect(x).connect(w).connect(a),v.start(),f[p]={source:v,gain:x,pan:w}}}function h(){o&&o.state!=="closed"&&o.suspend().catch(()=>{})}function d(){if(!(!o||o.state==="closed")){if(clearTimeout(i),document.hidden){n.gain.cancelScheduledValues(o.currentTime),n.gain.value=0,h();return}l=-1/0,r?o.resume().catch(c):i=setTimeout(h,210),n.gain.setTargetAtTime(r?.82:0,o.currentTime,r?.16:.026)}}return e.addEventListener("click",()=>{try{o||u(),r=!r,e.title=r?"Turn off environmental sound":"Turn on environmental sound",e.setAttribute("aria-pressed",String(r)),d()}catch(p){c(p)}}),document.addEventListener("visibilitychange",d),function(m,g,y,v,x,w){if(!r||m-l<100||document.hidden)return;l=m;const b=m4(g,y,w,C2()),z=o.currentTime;a.frequency.setTargetAtTime(v?970:10300,z,.16);for(const S in f){const{gain:P,pan:k,source:M}=f[S],[A,_,D]=b[S];P.gain.setTargetAtTime(x?0:A*(v?.66:1),z,.17),k.pan.setTargetAtTime(_,z,.1),D&&M.playbackRate.setTargetAtTime(D,z,.18)}}}function qt(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),s={},i={},r=e[0].morphTargetsRelative,l=new se;l.morphTargetsRelative=r;let f=0;for(let c=0;c<e.length;++c){const u=e[c];let h=0,d=0;if(o!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(u.morphAttributes[p]),d++}if(d!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(o)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,p,c),f+=p}}if(o){let c=0;const u=[];for(let h=0;h<e.length;++h){const d=e[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=e[h].attributes.position.count}l.setIndex(u)}for(const c in s){const u=Pl(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in i){const u=i[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<u;++h){const d=[];for(let m=0;m<i[c].length;++m)d.push(i[c][m][h]);const p=Pl(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Pl(e){let t,o,n,a=-1,s=0;for(let f=0;f<e.length;++f){const c=e[f];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=c.itemSize),o!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*o}const i=new t(s),r=new ke(i,o,n);let l=0;for(let f=0;f<e.length;++f){const c=e[f];if(c.isInterleavedBufferAttribute){const u=l/o;for(let h=0,d=c.count;h<d;h++)for(let p=0;p<o;p++){const m=c.getComponent(h,p);r.setComponent(h+u,p,m)}}else i.set(c.array,l);l+=c.count*o}return a!==void 0&&(r.gpuType=a),r}function g4(){const e=[];function t(s,i=0){s.deleteAttribute("uv"),s.setAttribute("finish",new Z(new Float32Array(s.attributes.position.count).fill(i),1)),e.push(s)}function o(s,i,r,l=r,f=0){const c=new ae(l/Math.SQRT2,r/Math.SQRT2,i,4);t(c.rotateY(Math.PI/4).translate(0,s+i/2,0),f)}function n(s,i,r,l,f,c,u=2,h=0,d=10){t(new No(1,d,Math.ceil(d*.68)).scale(l,f,c).rotateZ(h).translate(s,i,r),u)}o(-.24,.39,5.6),o(.15,.16,4.92),o(.31,.17,4.32),o(.48,.16,3.8),o(.64,.26,2.38),o(.9,.15,2.36,2.03),o(1.05,.14,2.05,2.05,1),o(1.19,1.56,1.86),o(2.75,.09,1.96),o(2.84,.17,1.98,2.16,1),o(3.01,.14,2.21),o(3.15,.22,2.12,1.47),o(3.37,.11,1.44,1.44,1),o(3.48,6.52,1.31,.72),o(10,.23,.72,.44),o(10.23,.1,.54,.54,1),n(0,10.76,0,.49,.49,.49,2,0,24),n(0,11.56,0,.234,.38,.175);for(const s of[-1,1]){n(.115*s,11.87,0,.085,.181,.086,2,-s*.39),n(.204*s,12.01,0,.109,.081,.09),n(.3*s,11.99,0,.081,.032,.041,3,-s*.34),n(.383*s,11.775,0,.159,.319,.086,2,-s*.87);for(let i=0;i<9;i++){const r=i/8;n(s*(.313+r*.42),11.62+r*.236,-.02,.067,.25+.087*r,.043,2,s*(.4+r*.53),8)}n(0,11.55,.16*s,.125,.165,.04,3);for(const i of[-1,1]){const r=s*1.68;t(new ae(.076,.097,.58,10).translate(r,.93,i*1.68),1),n(r,1.247,i*1.68,.112,.112,.112,1);const l=[];for(let f=0;f<=12;f++){const c=f/6-1;l.push(new q(i*1.68,.824+.35*c*c,c*1.68))}if(s<0)for(const f of l)[f.x,f.z]=[f.z,f.x];t(new ei(new an(l),16,.018,5,!1),1)}}const a=new be(qt(e),new J({uniforms:{daylight:$,...pe},vertexShader:`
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
 }`}));return a.name="Keisarinnankivi",a.position.set(856.37,Q(856.37,739.4),739.4),a.rotation.y=.046,a.layers.enable(1),a}function Qo(e,t,o,n=4){const a=new zt,s=new AbortController;a.flipY=!1,a.anisotropy=n,a.addEventListener("dispose",()=>{var r;s.abort(),(r=a.image)==null||r.close()});async function i(){const r=await _e(e,{signal:s.signal});if(!r.ok)throw Error(r.status);const l=await So(await r.blob(),{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none"});if(await xt(),s.signal.aborted){l.close();return}a.image=l,a.needsUpdate=!0,o==null||o(a)}return i().catch(r=>{s.signal.aborted||console.warn("Street photo unavailable",e,r)}),a}const x4=[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww"],[1074,360,"o"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w"],[1492,340,"ww"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],A1=.046,Cl=Math.cos(A1),Tl=Math.sin(A1),ui=[];for(const[e,t,o]of x4){const n=o.split("/");n.forEach((a,s)=>{for(let i=0;i<a.length;i++){if(a[i]===" ")continue;const r=(i-(a.length-1)*.5)*3.1,l=(s-(n.length-1)*.5)*3.08;ui.push({x:750+e*.1+r*Cl+l*Tl,z:726+t*.1+l*Cl-r*Tl,tone:a[i],yaw:A1,front:s===0&&(n.length>1||t>220)?-1:1})}})}const Il=[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]];function L2(e,t,o=1.92){return e>750&&e<905&&t>730&&t<785&&ui.some(n=>Math.abs(n.x-e)<o&&Math.abs(n.z-t)<o)}function y4(e){const t=e.x+e.dz*e.offset,o=e.z-e.dx*e.offset,n=t+e.dx*e.length,a=o+e.dz*e.length;if(Math.max(t,n)<750||Math.min(t,n)>905||Math.max(o,a)<730||Math.min(o,a)>785)return!1;const s=Math.ceil(e.length/.6);for(let i=0;i<=s;i++){const r=i*e.length/s;if(L2(e.x+r*e.dx+e.dz*e.offset,e.z+r*e.dz-e.dx*e.offset,2.4))return!0}return!1}function w4(e){const t=[],o=[],n=[];function a(l,f,c,u,h,d=1,p=1){const m=t.length/3;t.push(...l,...f,...c,...u),o.push(0,0,h,d,0,h,d,p,h,0,p,h),n.push(m,m+1,m+2,m,m+2,m+3)}function s(l,f,c,u,h,d,p){const m=l-u/2,g=l+u/2,y=f-h/2,v=f+h/2,x=c-d/2,w=c+d/2;for(const b of[x,w])a([m,y,b],[g,y,b],[g,v,b],[m,v,b],p,u,h);for(const b of[m,g])a([b,y,x],[b,y,w],[b,v,w],[b,v,x],p,d,h);a([m,v,x],[g,v,x],[g,v,w],[m,v,w],p,u,d)}const i=e?10:2;for(let l=0;l<4;l++){let c=function(u,h,d){const p=1.506*u*h,m=1.506*h;return[Math.cos(f)*p+Math.sin(f)*m,3.35-1.03*h-.078*(1-u*u)*h-d,Math.cos(f)*m-Math.sin(f)*p]};const f=l*Math.PI/2;for(let u=0;u<i;u++){const h=2*u/i-1,d=2*(u+1)/i-1,p=e?3:1;for(let m=0;m<p;m++){const g=m/p,y=(m+1)/p;a(c(h,g,0),c(d,g,0),c(d,y,0),c(h,y,0),0)}a(c(h,1,0),c(d,1,0),c(d,1,.225),c(h,1,.225),1)}}for(const l of[-1.4,1.4])for(const f of[-1.4,1.4])s(l,1.043,f,.041,2.52,.041,2);if(s(0,.35,1.024,2.61,.91,.72,3),s(0,.831,1.024,2.68,.062,.76,4),e){for(const l of[-1.4,1.4]){s(0,2.2,l,2.84,.041,.045,2);for(const f of[-1.4,1.4]){s(f,.09,l,.176,.18,.176,12),s(f,1.89,l,.066,.136,.066,12),s(f,2.18,l,.071,.113,.071,12);const c=f*.61;a([f,1.89,l],[c,2.186,l],[c,2.215,l],[f,1.919,l],2)}}for(const l of[-1.4,1.4])s(l,2.19,0,.041,.045,2.8,2);a([-1.38,.05,-1.395],[1.38,.05,-1.395],[1.38,2.23,-1.395],[-1.38,2.23,-1.395],13),a([-1.29,1.757,-1.368],[1.29,1.757,-1.368],[1.29,2.187,-1.368],[-1.29,2.187,-1.368],14),a([-1.19,.324,1.396],[1.19,.324,1.396],[1.19,.721,1.396],[-1.19,.721,1.396],15),s(0,1.874,-.854,2.77,.044,.048,20);for(const l of[-1.34,1.34])s(l,1.329,-.854,.038,1.112,.044,20);for(let l=0;l<5;l++){const f=(l-2)*.522;for(let c=0;c<3;c++)s(f+.016*Math.sin(l+c),.913+c*.109,1.036,.488-c*.023,.103,.58-c*.022,16+c);for(let c=0;c<8;c++){const u=(h,d)=>[f+(h-4)*.059,d,-.854+.041*Math.sin(h*1.35+l)];a(u(c,1.03),u(c+1,1.03),u(c+1,1.871),u(c,1.871),19)}s(f,.916,1.02,.504,.135,.688,5),a([f-.236,1.113,.706],[f+.236,1.113,.706],[f+.236,.988,1.337],[f-.236,.988,1.337],6+l);for(const c of[-.244,.244])s(f+c,1.031,.817,.021,.185,.27,5);s(f,1.056,.694,.499,.188,.024,5),s(f,1.164,.803,.014,.214,.011,4),a([f-.132,1.185,.84],[f+.132,1.185,.84],[f+.132,1.317,.81],[f-.132,1.317,.81],11)}s(0,.417,-1.19,2.38,.88,.48,4);for(const l of[-.91,-.28,.61])s(l,1.02,-1.18,.53,.321,.405,5)}const r=new se;return r.setIndex(n),r.setAttribute("position",new Z(t,3)),r.setAttribute("detail",new Z(o,3)),r}function b4(e){const t={value:null},o={value:!1},n=new J({uniforms:{waveTime:Be,signs:t,ready:o,...pe},side:We,vertexShader:`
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
  }`}),a=new g0,s=new q(825,0,755);a.position.copy(s);for(const i of[!0,!1]){const r=new Pe(w4(i),n,ui.length);r.position.copy(s).multiplyScalar(-1);const l=new ro;for(const[f,c]of ui.entries())l.position.set(c.x,Q(c.x,c.z),c.z),l.rotation.y=c.yaw+(c.front<0?Math.PI:0),l.updateMatrix(),r.setMatrixAt(f,l.matrix),r.setColorAt(f,new Te(...c.tone==="w"?[.94,.935,.914]:c.tone==="c"?[.954,.779,.496]:[.996,.464,.092]));i&&(r.onBeforeRender=()=>{r.onBeforeRender=()=>{},Qo("/torikauppa.webp",!0,f=>{t.value=f,o.value=!0})}),r.layers.enable(1),r.name=i?"Kauppatori stalls":"Kauppatori roofs",a.addLevel(r,i?0:145,.1)}return a.addLevel(new Ko,1480,.08),a.visible=$.value,e.add(a),a}function M4(e,t,o,n,a){const s=n-o.time;if(o===a&&s>0&&Number.isFinite(o.angle)){const r=o.angle*Math.PI/180,l=Math.min(9,s)*Math.max(0,o.speed??0);e.x+=Math.sin(r)*l,e.z-=Math.cos(r)*l,s>9&&(e.speed=(o.speed??0)*Math.max(0,10-s))}const i={latest:a,time:n,dx:0,dz:0,turn:0,start:n};if(t&&n>=t.time&&n-t.time<.5){if(t.latest!==a){const f=t.x-e.x,c=t.z-e.z;f*f+c*c<225&&(i.dx=f,i.dz=c,i.turn=(t.angle-e.angle+540)%360-180)}else i.dx=t.dx,i.dz=t.dz,i.turn=t.turn,i.start=t.start;const r=Math.min(1,(n-i.start)/1.5),l=1-r*r*(3-2*r);e.x+=i.dx*l,e.z+=i.dz*l,e.angle+=i.turn*l}return i.x=e.x,i.z=e.z,i.angle=e.angle,i}function z4(e,t,o){const n=e.angle*Math.PI/180,a=Math.sin(n),s=Math.cos(n);for(let i=o;i>=0;i--){const r=t[i].x-e.x,l=t[i].z-e.z,f=l*s-r*a;if(!(f<35))return Math.max(-.003,Math.min(.003,(r*s+l*a)/(f*f)))}return 0}function F2(e,t){const o=t*1.41+.012*e.x+.016*e.z;return{level:.065*Math.sin(o),slope:.004*Math.cos(o),bank:.011*Math.sin(o*.73)}}function D2(e,t,o,n,a){const s=o*.39,i=Math.sin(t),r=Math.cos(t),l=n(e.x-i*s,e.z-r*s),f=n(e.x+i*s,e.z+r*s);return{slope:Math.atan2(l-f,s*2),bank:Math.atan2(n(e.x+r,e.z-i)-n(e.x-r,e.z+i),2),level:Math.max(a,(l+f)*.5)}}function k4(e,t,o,n,a=!1){var v;const s=e.mode==="bus",i=-e.angle*Math.PI/180,r=n(e.x,e.z),{slope:l,bank:f,level:c}=D2(e,i,t,n,r),u=new Pa(l,i,f,"YXZ"),h=s?0:((v=e.hinges)==null?void 0:v[0])??0,d=-t/6;function p(x,w,b){const z=Math.cos(h),S=Math.sin(h),P=new q(z*x+S*(b-d),w,d+z*(b-d)-S*x).applyEuler(u);return P.y+=c-r+.025,P}const m=-t*.5+(s?0:.23),g=a?p(s?.614:0,1.966,m+.842):p(s?.35:.64,2.035,-t/2-(o?2.16:1.55)),y=a?p(s?.614:0,o?.344:-.48,m-7.5):p(s?.56:0,1.935,-t/2+(s?.91:1.14));return{yaw:Math.atan2(g.x,g.z),pitch:Math.atan2(g.y,Math.hypot(g.x,g.z)),distance:g.length(),aim:y}}function S4(e,t,o){const{level:n,slope:a,bank:s}=F2(e,t),i=new Pa(a,-e.angle*Math.PI/180,s,"YXZ");function r(f,c){const u=new q(0,f,c).applyEuler(i);return u.y+=n+.025-o,u}const l=r(6.51,-5.18);return{yaw:Math.atan2(l.x,l.z),pitch:Math.atan2(l.y,Math.hypot(l.x,l.z)),distance:l.length(),aim:r(5.1,-21)}}function A4(e,t,o,n=!1,a="roof"){var y;const s=-e.angle*Math.PI/180,i=Math.sin(s),r=Math.cos(s),l=((y=e.railOffsets)==null?void 0:y[1])??0,f=-t/4,c=l*r+f*i,u=f*r-l*i,h=o(e.x+c,e.z+u)-o(e.x,e.z),d=(v,x,w)=>{const b=-v/f;return{x:b*c+r*x,y:b*h+w+.025,z:b*u-i*x}},p={side:[d(2.2,4.8,2.15),d(5.8,1.5,2.04)],seat:[d(3.67,.23,2.126),d(9.4,n?-.75:.18,2.22)],window:[d(4.65,1.01,2.05),d(5.48,2.4,2.015)],roof:[d(n?1.04:2.94,1.14,5.34),d(8.35,n?.24:.04,n?4.35:5.14)]},[m,g]=p[a];return{yaw:Math.atan2(m.x,m.z),pitch:Math.atan2(m.y,Math.hypot(m.x,m.z)),distance:Math.hypot(m.x,m.y,m.z),aim:g}}const P1={streetscape:{value:null},probeEye:{value:new q},probeWeight:{value:0}},P4=[0,4,1,5],_l=new Te;let Po,Xi,Co=0,Ll=-1/0,Fl,Dl=-1/0;function C4(e,t,o,n,a,s,i,r,l=!1){const{probeEye:f,probeWeight:c,streetscape:u}=P1,h=Ze();if(!r||a>165||(h?!l||s<.72:s<.8)){c.value=0,Co=0;return}if(h&&i-Dl<25)return;const d=f.value;if((Fl!==$.value||Math.hypot(o-d.x,n-d.z)>26)&&(Co=0,c.value=0),Co===0&&c.value>0&&i-Ll<420&&Math.hypot(o-d.x,n-d.z)<1.5)return;Po||(Xi=new Q3(h?96:256,{generateMipmaps:!1,minFilter:Mt}),Po=new J3(.35,h?105:185,Xi),Po.layers.set(1),Po.coordinateSystem=e.coordinateSystem,Po.updateCoordinateSystem(),u.value=Xi.texture),Co===0&&(Fl=$.value,Ll=i,d.set(o,Q(o,n)+2.35,n),Po.position.copy(d),Po.updateMatrixWorld()),Dl=i;const p=P4[Co%4],m=e.getRenderTarget(),g=t.background,y=e.getClearAlpha();e.getClearColor(_l);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(Xi,p),e.render(t,Po.children[p])}finally{e.setRenderTarget(m),e.setClearColor(_l,y),t.background=g}Co=(Co+1)%4,Co||(c.value=1)}const El=new ko,Hi=new q;class E2 extends y1{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Z(t,3)),this.setAttribute("uv",new Z(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,n=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),n.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new ri(o,6,1);return this.setAttribute("instanceStart",new Ye(n,3,0)),this.setAttribute("instanceEnd",new Ye(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const n=new ri(o,6,1);return this.setAttribute("instanceColorStart",new Ye(n,3,0)),this.setAttribute("instanceColorEnd",new Ye(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ed(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ko);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),El.setFromBufferAttribute(o),this.boundingBox.union(El))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let s=0,i=t.count;s<i;s++)Hi.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(Hi)),Hi.fromBufferAttribute(o,s),a=Math.max(a,n.distanceToSquared(Hi));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}bs.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new io},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ws.line={uniforms:s2.merge([bs.common,bs.fog,bs.line]),vertexShader:`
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
		`};class C1 extends J{constructor(t){super({type:"LineMaterial",uniforms:s2.clone(ws.line.uniforms),vertexShader:ws.line.vertexShader,fragmentShader:ws.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const W0=new It,Rl=new q,Ul=new q,Ke=new It,Qe=new It,Yt=new It,$0=new q,G0=new Ge,et=new td,jl=new q,Yi=new ko,Zi=new gt,Zt=new It;let eo,ba;function ql(e,t,o){return Zt.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Zt.multiplyScalar(1/Zt.w),Zt.x=ba/o.width,Zt.y=ba/o.height,Zt.applyMatrix4(e.projectionMatrixInverse),Zt.multiplyScalar(1/Zt.w),Math.abs(Math.max(Zt.x,Zt.y))}function T4(e,t){const o=e.matrixWorld,n=e.geometry,a=n.attributes.instanceStart,s=n.attributes.instanceEnd,i=Math.min(n.instanceCount,a.count);for(let r=0,l=i;r<l;r++){et.start.fromBufferAttribute(a,r),et.end.fromBufferAttribute(s,r),et.applyMatrix4(o);const f=new q,c=new q;eo.distanceSqToSegment(et.start,et.end,c,f),c.distanceTo(f)<ba*.5&&t.push({point:c,pointOnLine:f,distance:eo.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function I4(e,t,o){const n=t.projectionMatrix,s=e.material.resolution,i=e.matrixWorld,r=e.geometry,l=r.attributes.instanceStart,f=r.attributes.instanceEnd,c=Math.min(r.instanceCount,l.count),u=-t.near;eo.at(1,Yt),Yt.w=1,Yt.applyMatrix4(t.matrixWorldInverse),Yt.applyMatrix4(n),Yt.multiplyScalar(1/Yt.w),Yt.x*=s.x/2,Yt.y*=s.y/2,Yt.z=0,$0.copy(Yt),G0.multiplyMatrices(t.matrixWorldInverse,i);for(let h=0,d=c;h<d;h++){if(Ke.fromBufferAttribute(l,h),Qe.fromBufferAttribute(f,h),Ke.w=1,Qe.w=1,Ke.applyMatrix4(G0),Qe.applyMatrix4(G0),Ke.z>u&&Qe.z>u)continue;if(Ke.z>u){const x=Ke.z-Qe.z,w=(Ke.z-u)/x;Ke.lerp(Qe,w)}else if(Qe.z>u){const x=Qe.z-Ke.z,w=(Qe.z-u)/x;Qe.lerp(Ke,w)}Ke.applyMatrix4(n),Qe.applyMatrix4(n),Ke.multiplyScalar(1/Ke.w),Qe.multiplyScalar(1/Qe.w),Ke.x*=s.x/2,Ke.y*=s.y/2,Qe.x*=s.x/2,Qe.y*=s.y/2,et.start.copy(Ke),et.start.z=0,et.end.copy(Qe),et.end.z=0;const m=et.closestPointToPointParameter($0,!0);et.at(m,jl);const g=De.lerp(Ke.z,Qe.z,m),y=g>=-1&&g<=1,v=$0.distanceTo(jl)<ba*.5;if(y&&v){et.start.fromBufferAttribute(l,h),et.end.fromBufferAttribute(f,h),et.start.applyMatrix4(i),et.end.applyMatrix4(i);const x=new q,w=new q;eo.distanceSqToSegment(et.start,et.end,w,x),o.push({point:w,pointOnLine:x,distance:eo.origin.distanceTo(w),object:e,face:null,faceIndex:h,uv:null,uv1:null})}}}class _4 extends be{constructor(t=new E2,o=new C1({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,n=t.attributes.instanceEnd,a=new Float32Array(2*o.count);for(let i=0,r=0,l=o.count;i<l;i++,r+=2)Rl.fromBufferAttribute(o,i),Ul.fromBufferAttribute(n,i),a[r]=r===0?0:a[r-1],a[r+1]=a[r]+Rl.distanceTo(Ul);const s=new ri(a,2,1);return t.setAttribute("instanceDistanceStart",new Ye(s,1,0)),t.setAttribute("instanceDistanceEnd",new Ye(s,1,1)),this}raycast(t,o){const n=this.material.worldUnits,a=t.camera;if(a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;eo=t.ray;const i=this.matrixWorld,r=this.geometry,l=this.material;ba=l.linewidth+s,r.boundingSphere===null&&r.computeBoundingSphere(),Zi.copy(r.boundingSphere).applyMatrix4(i);let f;if(n)f=ba*.5;else{const u=Math.max(a.near,Zi.distanceToPoint(eo.origin));f=ql(a,u,l.resolution)}if(Zi.radius+=f,eo.intersectsSphere(Zi)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),Yi.copy(r.boundingBox).applyMatrix4(i);let c;if(n)c=ba*.5;else{const u=Math.max(a.near,Yi.distanceToPoint(eo.origin));c=ql(a,u,l.resolution)}Yi.expandByScalar(c),eo.intersectsBox(Yi)!==!1&&(n?T4(this,o):I4(this,a,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(W0),this.material.uniforms.resolution.value.set(W0.z,W0.w))}}class Pr extends E2{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setPositions(n),this}setColors(t){const o=t.length-3,n=new Float32Array(2*o);for(let a=0;a<o;a+=3)n[2*a]=t[a],n[2*a+1]=t[a+1],n[2*a+2]=t[a+2],n[2*a+3]=t[a+3],n[2*a+4]=t[a+4],n[2*a+5]=t[a+5];return super.setColors(n),this}setFromPoints(t){const o=t.length-1,n=new Float32Array(6*o);for(let a=0;a<o;a++)n[6*a]=t[a].x,n[6*a+1]=t[a].y,n[6*a+2]=t[a].z||0,n[6*a+3]=t[a+1].x,n[6*a+4]=t[a+1].y,n[6*a+5]=t[a+1].z||0;return super.setPositions(n),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class L4 extends _4{constructor(t=new Pr,o=new C1({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}function F4(e,t=Q){const o=[];function n(a,s){o.push(a,t(a,s)+.18,s)}for(let a=0;a<e.length;a++){const[s,i]=e[a];if(!a){n(s,i);continue}const[r,l]=e[a-1],f=Math.ceil(Math.hypot(s-r,i-l)/3);for(let c=1;c<=f;c++)n(r+(s-r)*c/f,l+(i-l)*c/f)}return o}function D4(e){let t,o;const n=[6,3].map((a,s)=>{const i=new C1({linewidth:a,color:464946,transparent:!0,opacity:s?.86:.61,depthWrite:!1});i.fragmentShader=i.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");const r=new L4(new Pr,i);return r.visible=!1,r.renderOrder=40+s,e.add(r),r});return(a,s,i)=>{if(a!==t){if(o&&o.dispose(),t=a,o=null,a){const r=F4(a.line);r.length>=6&&(o=new Pr().setPositions(r),n[1].material.color.set(s))}for(const r of n)r.visible=!!o,o&&(r.geometry=o)}for(let r=0;r<n.length;r++)n[r].material.linewidth=(r?3:6)*i}}function R2(e,t,o,n){e.extensions.has("KHR_parallel_shader_compile")&&e.compileAsync(n,o,t).then(()=>{var a;(a=window.requestIdleCallback)==null||a.call(window,()=>{if(!n.parent||n.visible||Ot()||document.hidden)return;const s=e.getRenderTarget(),i=new ao(1,1);try{n.visible=!0,e.setRenderTarget(i),e.render(n,o)}finally{n.visible=!1,e.setRenderTarget(s),i.dispose()}})}).catch(()=>{})}const E4=[[666739890,137.2,427.07,6,null,177],[666739908,192.54,424.14,12,null,177],[1691951446,192.65,435.9,12,null,-3],[1691951493,191.58,417.01,12,null,-3],[1691951498,324.72,406.89,24,124,-34],[2090858233,202.94,424.71,12,93,177],[2090858234,215.4,416.47,-12,177,-3],[2090858235,205.48,405.94,-12,null,93],[2090858236,213.77,405.66,-12,null,-87],[2090860425,84.09,422.62,0,93,-3],[2090860426,145.53,419.82,6,null,-3],[2090861584,49.71,435.49,0,103,null,93],[2090861585,74.56,430.91,0,93,177],[2090861815,46.07,429.97,0,105],[2092472341,217.3,426.56,12,93,177],[2310482494,325.04,379.09,24,177,93],[2310482495,333.13,377.99,24,null,-87,177],[2310482785,333.86,387.37,24,177],[2310482934,332.32,412.05,24,null,null,-57],[2310482942,267.89,431.99,18,-87,null,-87],[2310483646,229.34,426.07,12,93,177,93],[2310484637,202.95,435.64,12,-87,-3],[2310484638,218.6,433.96,12,null,-3],[2310484639,228.7,416.33,12,93,-3],[2310484641,229.65,433.67,12,null,-3],[2310484947,260.59,424.5,-18,-139],[2310485510,276.82,423.64,18,93],[2310485511,268.03,413.36,18,93],[2310486668,298.59,428.32,24,null,null,-72],[2310486671,316.4,422.71,24,-58],[2310486673,313.5,414.76,24,-58,30],[2311033984,219.14,446.73,12,null,177],[2311033985,242.4,406,-18,-140,121],[2311042793,307.41,405.56,24,null,30],[2311042794,318.57,397.79,24,125,-56],[3043179467,216.77,461.4,-12,0],[3044416406,274.71,443.2,18,-87],[3044516549,274.73,440.85,18,-87],[3044516552,322.66,428.74,24,-58,30],[3170187265,75.16,453.79,0,-87]];function R4(e){const t=[],o=new ae(.042,.061,1,9),n=new ce,a=new ae(.119,.119,.133,10,1,!0,-Math.PI*.5,Math.PI).rotateX(-Math.PI/2),s=new li(.098,16);for(const[,i,r,l,f,c,u]of E4){let m=function(x,w,b,z=0,S=0,P=1,k=1,M=1){const{position:A,normal:_}=x.attributes;for(const D of x.index.array){const C=z+A.getX(D)*P,T=S+A.getZ(D)*M;t.push(i+p*C+d*T,h+w+A.getY(D)*k,r-d*C+p*T,p*_.getX(D)+d*_.getZ(D),_.getY(D),-d*_.getX(D)+p*_.getZ(D),b,l,A.getX(D)*10,A.getY(D)*10)}},v=function(x,w,b,z,S=0){if(x==null)return;const P=x*Math.PI/180;d=Math.sin(P),p=Math.cos(P),m(n,w,1,S,.132,.291,.27*z+.048,.19),m(n,w,2,S,.231,.326,.27*z+.076,.023),m(n,w,1,S,.248,.3,.27*z+.047,.018),S&&m(n,w,0,S/2,.016,Math.abs(S)+.09,.075,.088);for(let k=0;k<z;k++){const M=w+.27*((z-1)*.5-k);m(a,M,1,S,.321),m(s,M,b+k,S,.261)}};const h=e(i,r);let d=0,p=1;const y=f!=null||u!=null?3.77:2.79;m(o,y*.5,0,0,0,1,y),m(o,.17,1,0,0,1.94,.34),m(o,y-.041,1,0,0,1.26,.092),v(f,3.271,3,3),v(c,2.351,6,2),v(u,3.271,8,3,f==null?0:.379),c!=null&&(d=Math.sin(c*Math.PI/180),p=Math.cos(c*Math.PI/180),m(n,1.095,11,0,.101,.136,.252,.112),m(n,1.1,1,0,.161,.085,.144,.012),m(s,1.1,2,0,.17,.313,.313))}return new Float32Array(t)}function U4(e,t=R4(e)){const o=new se,n=new x0(t,10);for(const[a,s,i]of[["position",3,0],["normal",3,3],["fixture",4,6]])o.setAttribute(a,new Ye(n,s,i));return o}function j4(e,t){const o=new J({uniforms:{daylight:$,waveTime:Be,...pe},side:We,vertexShader:`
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
  }`});let n;return(a,s,i,r,l=!1)=>{const f=jt(i,495,n==null?void 0:n.visible,50)&&jt(Math.abs(a-195),528,n==null?void 0:n.visible,55)&&jt(Math.abs(s-413),390,n==null?void 0:n.visible,40);return(f||l)&&!n&&r&&(n=new be(U4(t,r),o),n.layers.enable(1),e.add(n)),n&&(n.visible=f),n}}function q4(e){const t=e.attributes.position.count,o=new Uint32Array(t),n=new Uint32Array(2**Math.ceil(Math.log2(t*2))),a=n.length-1,s=Object.values(e.attributes).map(r=>{const{array:l,itemSize:f}=r;return{attribute:r,size:f,words:new Uint32Array(l.buffer,l.byteOffset,l.length)}});let i=0;for(let r=0;r<t;r++){let l=2166136261;for(const{words:c,size:u}of s)for(let h=0;h<u;h++)l=Math.imul(l^c[r*u+h],16777619);let f=(l^l>>>16)&a;e:for(;n[f];){const c=n[f]-1;for(const{words:u,size:h}of s)for(let d=0;d<h;d++)if(u[r*h+d]!==u[c*h+d]){f=f+1&a;continue e}break}if(!n[f]){if(r!==i)for(const{words:c,size:u}of s)for(let h=0;h<u;h++)c[i*u+h]=c[r*u+h];n[f]=++i}o[r]=n[f]-1}for(const{attribute:r,size:l}of s)r.array=r.array.slice(0,i*l),r.count=i;return e.setIndex(new ke(i<=65535?new Uint16Array(o):o,1)),e}function Vl({index:e,attributes:t}){const o=new se;o.setIndex(new ke(e,1));for(const[n,{array:a,itemSize:s}]of Object.entries(t))o.setAttribute(n,new ke(a,s));return o}function Ct(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}const pi=3,Ho={coachCount:{value:0},coachPose:{value:new Float32Array(pi*4)},coachGrade:{value:new Float32Array(pi*4)}},To=[],Ki=new Float64Array(pi);function V4(e,t,o,n,a,s,i){if(To.length=0,Ho.coachCount.value=0,s>140)return To;const r=(i?75:Math.min(75,s*2.7))**2;i&&(n=i.x,a=i.z);for(const l of e){if(l.mode!=="bus"&&l.mode!=="tram"||t&&t!==l.mode)continue;let f=(l.x-n)**2+(l.z-a)**2;if(!(f<=r))continue;l===o&&(f=-1);let c=To.length;for(;c>0&&Ki[c-1]>f;)c--;if(c!==pi){for(let u=Math.min(To.length,pi-1);u>c;u--)To[u]=To[u-1],Ki[u]=Ki[u-1];To[c]=l,Ki[c]=f}}return To}function N4(e,t,o,n,a,s){const i=4*Ho.coachCount.value++,r=Ho.coachPose.value,l=Ho.coachGrade.value;r[i]=e.x,r[i+1]=e.z,r[i+2]=Math.cos(t),r[i+3]=Math.sin(t),l[i]=s*.5,l[i+1]=o,l[i+2]=Math.tan(n),l[i+3]=Math.tan(a)}const T1=`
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
}`,U2=`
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
`,$t=192,Kt=2,Lt=18,vo=new Uint8Array($t*$t*4),uo=new Float32Array(vo.length),mi=new Ht(vo,$t,$t,r2);mi.minFilter=mi.magFilter=Mt;mi.needsUpdate=!0;const Li={lampField:{value:mi},lampCorner:{value:new io(1e6,1e6)}};function B4(e,t,o,n){const a=Math.floor(e/Kt)*Kt-$t,s=Math.floor(t/Kt)*Kt-$t;Li.lampCorner.value.set(a,s),uo.fill(0);for(let i=0;i<n*3;i+=3){const r=o[i]-a,l=o[i+2]-s,f=o[i+1];if(r<-Lt||l<-Lt||r>2*$t+Lt||l>2*$t+Lt)continue;const c=Math.min($t-1,Math.floor((r+Lt)/Kt)),u=Math.min($t-1,Math.floor((l+Lt)/Kt));for(let h=Math.max(0,Math.floor((l-Lt)/Kt));h<=u;h++)for(let d=Math.max(0,Math.floor((r-Lt)/Kt));d<=c;d++){const p=r-(d+.5)*Kt,m=l-(h+.5)*Kt,g=p*p+m*m;if(g>=Lt*Lt)continue;const y=1-g/(Lt*Lt),v=y*y/(1+g/55),x=4*(h*$t+d);uo[x]+=p*v,uo[x+1]+=m*v,uo[x+2]+=f*v,uo[x+3]+=v}}vo.fill(0);for(let i=0;i<vo.length;i+=4){const r=uo[i+3];if(r<=0)continue;const l=Math.min(255,Math.round(128*r));vo[i]=Math.round(l*(.5+uo[i]/(36*r))),vo[i+1]=Math.round(l*(.5+uo[i+1]/(36*r))),vo[i+2]=Math.round(l*Math.max(0,Math.min(1,(uo[i+2]/r+10)/128))),vo[i+3]=l}return mi.needsUpdate=!0,vo}const z0=`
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
`,W4=[[69.95,447.72,-.05,0],[85.59,426.15,3.09,0],[133.81,444.68,-.05,6],[151.2,422.9,3.09,6],[187.9,442,-.05,12],[233.5,419.2,3.1,12],[270,436.7,-.08,18],[315,427.7,-.55,24],[328.9,373.95,1.52,24]];function $4(e,t){return(e+48-t)%48}function G4(e,t){if(t===void 0||e.x<20||e.x>365||e.z<335||e.z>470)return!1;for(const[o,n,a,s]of W4){const i=o-e.x,r=n-e.z;if(Math.abs(i)>36||Math.abs(r)>36||$4(t,s)<26)continue;const f=Math.cos(a),c=Math.sin(a);if(f*e.dx+c*e.dz<.86||Math.abs(c*i-f*r)>4.4)continue;const u=i*f+r*c-e.half-.95;if(u<-.45||u>31||u<e.speed*e.speed/10-.45)continue;const h=Math.max(0,u);return e.desired=Math.min(e.desired,Math.sqrt(6*h),1.85*h),!0}return!1}const O4=[[46,426.7],[64,425.25],[85.8,424.45],[151,421.53],[191,419.55],[210,420.05],[233,420.47],[247,419.82],[276,418.51],[292.4,416]],X4=[[52.9,448.8],[75,448.5],[141,445.5],[186,443.1],[224,440.26],[265,438.5],[286,436.93],[302.6,433.7]];function H4(e,t,o){if(e<=46||e>=302.6||t<412||t>452)return t;const n=o>0?X4:O4;for(let a=1;a<n.length;a++){const[s,i]=n[a-1],[r,l]=n[a];if(e<s||e>r)continue;const f=i+(l-i)*(e-s)/(r-s);if(Math.abs(f-t)<2.12)return f}return t}function Y4(e){let t=38127;const o=()=>(t=t*16807%2147483647)/2147483647,n=[];for(const[a,s]of e){let f=function(m){m=Math.max(0,Math.min(l,m));let g=0,y=i-1;for(;y-g>1;){const b=g+y>>1;r[b]>m?y=b:g=b}const v=(m-r[g])/(r[y]-r[g]||1),x=(s[g*2]*(1-v)+s[y*2]*v)*.1,w=(s[g*2+1]*(1-v)+s[y*2+1]*v)*.1;return[x,H4(x,w,s[y*2]-s[g*2])]};const i=s.length/2,r=new Float32Array(i);for(let m=1;m<i;m++)r[m]=r[m-1]+Math.hypot(s[m*2]-s[m*2-2],s[m*2+1]-s[m*2-1])*.1;const l=r[i-1],c=[];for(let m=0;m<=l+2;m+=2){const[g,y]=f(m-2.2),[v,x]=f(m+2.2),w=Math.hypot(v-g,x-y),[b,z]=f(m);c.push({x:(2*b+g+v)/4,z:(2*z+y+x)/4,dx:(v-g)/w,dz:(x-y)/w})}const u=5.7+a*1.04+o()*.45;for(let m=0;m<c.length;m++){const g=c[Math.max(0,m-2)],y=c[Math.min(c.length-1,m+5)];c[m].speed=u*Math.max(.47,1-1.6*(1-g.dx*y.dx-g.dz*y.dz))}const h=Math.max(1,Math.floor(l/(a>=3?128:172))),d=l/h,p=o();for(let m=0;m<h;m++)n.push({path:c,grade:a,length:l,t:d*(m+p+o()*.35)%l,speed:u,paint:o(),shape:o(),alpha:0,waiting:0,half:2.45})}return n}function Z4(e,t,o,n){const a=Math.floor(e.t/2),s=e.path[a],i=e.path[a+1],r=e.t/2-a;if(e.x=s.x+(i.x-s.x)*r,e.z=s.z+(i.z-s.z)*r,e.desired=s.speed+(i.speed-s.speed)*r,(t-e.x)**2+(o-e.z)**2>n)return!1;const l=s.dx+(i.dx-s.dx)*r,f=s.dz+(i.dz-s.dz)*r,c=Math.hypot(l,f)||1;return e.dx=l/c,e.dz=f/c,!0}function Cr(e,t,o,n){const a=Math.abs(e.dx*t.dx+e.dz*t.dz),s=Math.abs(e.dx*t.dz-e.dz*t.dx),i=t.hsl?1.57:1.04;return Math.max(Math.abs(o*e.dx+n*e.dz)-e.half-a*t.half-s*i,Math.abs(o*e.dz-n*e.dx)-1.04-s*t.half-a*i,Math.abs(o*t.dx+n*t.dz)-t.half-a*e.half-s*1.04,Math.abs(o*t.dz-n*t.dx)-i-s*e.half-a*1.04)}function K4(e,t){const o=t.x-e.x,n=t.z-e.z;if(Math.abs(o)>46||Math.abs(n)>46)return;const a=o*e.dx+n*e.dz;if(a<0||a>24+t.half)return;const s=t.dx*t.speed-e.dx*Math.max(3,e.speed),i=t.dz*t.speed-e.dz*Math.max(3,e.speed),r=Math.max(0,Math.min(1.95,-(o*s+n*i)/(s*s+i*i+.01))),l=e.dx*t.dx+e.dz*t.dz;if(!t.hsl&&l<.8&&(e.grade>t.grade||e.grade===t.grade&&e.paint>t.paint))return;const f=Cr(e,t,o,n);if(f<1.6||Cr(e,t,o+r*s,n+r*i)<.85){const c=l>.85?Math.max(0,(f-2)*.75+.6*t.speed):Math.max(0,(f-2)*.41);e.desired=Math.min(e.desired,c)}}const sn=new Array(4096),j2=new Uint16Array(sn.length),O0=[],Q4=[];let Tr=0;const k0=(e,t)=>e&63|(t&63)<<6;function Nl(e){const t=k0(Math.floor(e.x/48),Math.floor(e.z/48));sn[t]||(j2[Tr++]=t),e.next=sn[t],sn[t]=e}function Bl(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=20;for(let s=n-1;s<=n+1;s++)for(let i=o-1;i<=o+1;i++)for(let r=sn[k0(i,s)];r;r=r.next)if(t){if(!r.hsl&&!r.shown)continue;const l=r.x-e.x,f=r.z-e.z;Math.abs(l)<24&&Math.abs(f)<24&&(a=Math.min(a,Cr(e,r,l,f)))}else e!==r&&(r.hsl||r.alpha>.25)&&K4(e,r);return a}const Ss=new Int32Array(4096);let As=new Int32Array(512);function J4(e){Ss.fill(-1),As.length<e.length&&(As=new Int32Array(e.length));for(let t=0;t<e.length;t++){const o=e[t];if(o.riding||o.ground===0||o.raise>.6)continue;const n=k0(Math.floor(o.px/48),Math.floor(o.pz/48));As[t]=Ss[n],Ss[n]=t}}function e5(e,t){const o=Math.floor(e.x/48),n=Math.floor(e.z/48);let a=1/0;for(let s=n-1;s<=n+1;s++)for(let i=o-1;i<=o+1;i++)for(let r=Ss[k0(i,s)];r>=0;r=As[r]){const l=t[r],f=l.px-e.x,c=l.pz-e.z,u=f*e.dx+c*e.dz;if(u<-e.half-1||u>32)continue;const h=c*e.dx-f*e.dz;if(Math.abs(h)>7||(a=Math.min(a,Math.max(Math.abs(u)-e.half-.32,Math.abs(h)-1.29)),u<0))continue;const d=l.vx||0,p=l.vz||0,m=p*e.dx-d*e.dz,g=Math.max(2,e.speed-d*e.dx-p*e.dz),y=Math.min(2.5,(u+e.half)/g);if(Math.abs(h)>1.48&&Math.sign(h)*(h+y*m)>1.48)continue;const v=Math.max(0,u-e.half-1.35);e.desired=Math.min(e.desired,Math.sqrt(7*v),v*1.8)}return a}function t5(e,t,o,n,a,s,i,r){var h;const l=Math.max(0,Math.min(.1,a)),f=Q4;f.length=0;let c=0;for(;Tr;)sn[j2[--Tr]]=null;r!=null&&r.length&&J4(r);for(const d of s){if(d.mode!=="bus"&&d.mode!=="tram"||(t-d.x)**2+(o-d.z)**2>(n+55)**2)continue;const p=d.angle*Math.PI/180,m=O0[h=c++]??(O0[h]={hsl:!0});m.x=d.x,m.z=d.z,m.dx=Math.sin(p),m.dz=-Math.cos(p),m.speed=d.speed||0,m.half=d.mode==="bus"?6.9:14.5,Nl(m)}for(const d of e){if(d.t=(d.t+d.speed*l)%d.length,!Z4(d,t,o,(n+30)**2)){d.alpha=0,d.speed=d.desired,d.waiting=0;continue}d.shown=!1,Nl(d),f.push(d)}for(const d of f)Bl(d,!1);const u=[];for(const d of f){const p=r!=null&&r.length?e5(d,r):1/0,m=G4(d,i)||d.desired<1.1&&(r==null?void 0:r.length)&&p<3,g=d.speed-d.desired>1;d.speed+=Math.max(-5*l,Math.min(2.1*l,d.desired-d.speed)),d.waiting=!m&&d.speed<1.1?d.waiting+l:0,d.waiting>5&&(d.speed=5),d.braking=g||d.speed<1.2;const y=Math.min(Bl(d,!0),p*3),v=Math.min(1,d.t/15,(d.length-d.t)/15,(n-Math.hypot(t-d.x,o-d.z))/64,y/1.35,d.waiting>4?0:1);d.alpha=Math.max(0,Math.min(d.alpha+l*2,v)),d.alpha>.01&&(d.shown=!0,u.push(d))}for(const d of f)d.next=null;return u}const Qi=180,Wl=[[.75,.78,.785],[.18,.208,.24],[.085,.106,.145],[.49,.53,.57],[.17,.25,.32],[.56,.159,.112],[.78,.78,.74],[.45,.43,.39],[.11,.14,.18],[.24,.27,.28],[.68,.7,.72],[.17,.23,.23]];function o5(e=!0){const t=[];function o(s,i,r=0,l=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.translate(r,l,f),s.setAttribute("finish",new ke(new Float32Array(s.attributes.position.count).fill(i),1)),t.push(s)}function n(s,i,r,l,f,c,u){o(new ce(f,c,u),s,i,r,l)}function a(s,i){const r=[],l=[],f=e?3:1,c=4*(f+1);e||(i=i.length>5?[i[0],i[2],i[4],i.at(-1)]:[i[0],i.at(-1)]);for(const[g,[y,v,x,w,b]]of i.entries()){for(let z=0;z<4;z++){const S=z<2?1:-1,P=z===0||z===3?-1:1;for(let k=0;k<=f;k++){const M=(z-1+k/f)*Math.PI/2;r.push(S*(v-b)+b*Math.cos(M),y,(P<0?x:w)-P*b+b*Math.sin(M))}}if(g)for(let z=0;z<c;z++){const S=(g-1)*c+z,P=(g-1)*c+(z+1)%c;l.push(S,S+c,P+c,S,P+c,P)}}const u=r.length/3-c,[,,h,d]=i.at(-1),p=r.length/3;r.push(0,i.at(-1)[0]+.021,(d+h)*.5);for(let g=0;g<c;g++)l.push(p,u+(g+1)%c,u+g);const m=new se;m.setAttribute("position",new Z(r,3)),m.setIndex(l),m.computeVertexNormals(),o(m,s)}a(0,[[.159,.787,-2.049,2.067,.207],[.237,.856,-2.137,2.173,.235],[.358,.878,-2.16,2.207,.224],[.527,.887,-2.167,2.194,.197],[.715,.904,-2.151,2.164,.181],[.78,.899,-2.141,2.13,.189],[.817,.887,-2.115,2.066,.197],[.875,.855,-2.053,1.82,.156],[.928,.832,-1.979,1.24,.148]]),a(1,[[.898,.857,-1.989,1.312,.157],[1.01,.827,-1.863,1.16,.155],[1.304,.733,-1.471,.707,.16],[1.385,.704,-1.323,.557,.163]]),a(0,[[1.362,.719,-1.404,.602,.175],[1.414,.687,-1.335,.51,.202],[1.454,.62,-1.22,.373,.232],[1.469,.532,-1.031,.22,.25]]),e&&(n(2,0,.698,-2.16,1.281,.083,.029),n(4,0,1.358,-1.425,.506,.023,.052),n(5,0,.703,-2.185,.08,.063,.017),n(2,0,.501,-2.173,.555,.166,.019),n(2,0,.375,2.19,1.507,.128,.05),n(2,0,.445,2.207,1.21,.19,.04),n(5,0,.54,2.235,.47,.108,.019),n(2,0,.252,-2.14,1.467,.121,.046),n(2,0,1.375,-1.426,1.245,.025,.1),n(2,0,1.013,-1.869,.462,.02,.025),n(5,0,.297,-2.167,1.423,.014,.014),n(5,0,.514,-2.187,.48,.115,.029));for(const s of[-1,1]){if(!e){n(3,s*.61,.677,2.179,.31,.099,.063),n(4,s*.602,.741,-2.16,.403,.094,.052),n(2,s*.788,1.16,-.28,.074,.53,.085);for(const r of[-1.4,1.39])o(new ae(.337,.337,.203,9).rotateZ(Math.PI/2),2,.835*s,.338,r),o(new li(.21,9).rotateY(s*Math.PI/2),5,.948*s,.338,r);continue}const i=new ce(.061,.55,.085).rotateZ(s*.289);o(i,2,s*.788,1.16,-.28),o(new ce(.055,.54,.097).rotateZ(s*.29),0,s*.788,1.16,-1.11),n(2,s*.857,.986,.836,.126,.069,.074),n(0,s*.936,.994,.83,.176,.111,.142),n(3,s*.61,.677,2.179,.31,.099,.063),n(2,s*.602,.728,-2.15,.42,.154,.064),n(4,s*.602,.766,-2.171,.408,.048,.045),n(4,s*.693,.698,-2.171,.202,.036,.042),n(4,s*.78,.732,-2.17,.039,.096,.049),n(2,s*.833,.748,-1.99,.107,.144,.23),n(4,s*.85,.762,-2.004,.095,.044,.207),n(5,s*.915,1.014,.747,.119,.074,.028),n(2,s*.562,1.425,-.405,.033,.051,1.605),n(2,s*.87,.249,0,.065,.114,2.34);for(const r of[-1.4,1.39])o(new ae(.337,.337,.203,22).rotateZ(Math.PI/2),2,.835*s,.338,r),o(new ae(.225,.225,.024,20).rotateZ(Math.PI/2),5,.949*s,.338,r),n(5,s*.9,.77,r*.55,.014,.032,.17)}return qt(t)}const q2={daylight:$,...Li,...Ho,...pe,...P1},X0=new J({uniforms:q2,vertexShader:`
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
${ye}
${z0}
${U2}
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
}`}),a5=new J({uniforms:q2,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`});function n5(e,t){X0.uniforms.skyline=t;const o=document.createElement("canvas");o.width=224,o.height=1792;const n=o.getContext("2d");n.textAlign="center";for(let p=0;p<32;p++){const m=p*56;n.fillStyle="#101416",n.fillRect(0,m,224,56),n.fillStyle="#f2f4f3",n.fillRect(2,m+2,220,52),n.fillStyle="#214c99",n.fillRect(2,m+2,23,52),n.fillStyle="white",n.font="bold 11px Arial",n.fillText("FIN",13,m+45),n.fillStyle="#101416",n.font="bold 41px Arial",n.fillText(["SIM","VIS","HSL","MAP"][p%4]+"-"+(101+347*p%893),122,m+43,185)}const a=new Nt(o);a.anisotropy=4,X0.uniforms.registration={value:a};let s=[],i=0;_e("/traffic.json").then(p=>p.json()).then(p=>{s=Y4(p)}).catch(p=>console.warn("Simulated traffic unavailable",p));function r(p){const m=new Pe(o5(p),X0,Qi),g=new Pe(new ve(7,13).rotateX(-Math.PI/2).translate(0,.068,2.6),a5,Qi),y=new tt(new Float32Array(Qi*4),4).setUsage(ot);for(const v of[m,g])v.count=0,v.frustumCulled=!1,v.geometry.setAttribute("style",y),e.add(v);return m.setColorAt(0,new Te),m.instanceMatrix.setUsage(ot),g.instanceMatrix=m.instanceMatrix,{bodies:m,shadows:g,style:y}}const l=r(!0),f=r(!1),c=[l,f],u=Ze()?47:76,h=new ro,d=new Te;return(p,m,g,y,v,x,w)=>{const b=y-i;i=y;for(const{bodies:k,shadows:M}of c)k.count=M.count=0;if(g>=1550||!s.length)return;const z=Math.min(930,Math.max(600,350+g*.73));let S=0;const P=t5(s,p,m,z,b,v,y,w);for(const k of P){if(S++>=Qi)break;const M=k.x,A=k.z,_=Q(M+1.4*k.dx,A+1.4*k.dz),D=Q(M-1.4*k.dx,A-1.4*k.dz),C=Q(M-.88*k.dz,A+.88*k.dx),T=Q(M+.88*k.dz,A-.88*k.dx);h.position.set(M,(_+D)/2+.035,A),h.rotation.set(-Math.atan2(_-D,2.8),Math.atan2(k.dx,k.dz),Math.atan2(T-C,1.76),"YXZ"),h.scale.set(.98,1,.91+.17*k.shape),h.updateMatrix(),k.detailed=jt(h.position.distanceTo(x),u,k.detailed,14);const{bodies:L,style:I}=k.detailed?l:f,F=L.count++;L.setMatrixAt(F,h.matrix),L.setColorAt(F,d.setRGB(...Wl[Math.floor(k.paint*Wl.length)])),I.setXYZW(F,k.shape,k.alpha*Math.min(1,(1550-g)/350),+k.braking,k.t/.337%(Math.PI*2))}for(const{bodies:k,shadows:M,style:A}of c)M.count=k.count,k.count&&(Ct(A,k.count),Ct(k.instanceMatrix,k.count),Ct(k.instanceColor,k.count));return P}}const Ps={shoreImage:{value:null},shoreProject:{value:new Ge},shoreStrength:{value:0}},Je=new p1;Je.layers.set(1);Je.layers.enable(2);const Cs=new q,i5=new q,$l=new q,Gl=new Te,Ol=new Ca,Xl=new Ca,Hl=new q;let Yl,Zl,H0,Ji=-1/0,Kl=-1/0,Ql,Jl=!1,Zn=0;function s5(){Zn=3}function r5(e,t){if(e.position.y>820)return!1;for(let o=0;o<5;o++)for(let n=0;n<5;n++){const a=Cs.set((o-2)*.44,(n-2)*.44,0).unproject(e).sub(e.position).normalize();if(a.y>=-.01)continue;const s=-e.position.y/a.y;if(!(s>t*2.7+60)&&(a.multiplyScalar(s).add(e.position),Q(a.x,a.z)<.22))return!0}return!1}function l5(e,t,o,n,a,s,i=!1){const r=Ps.shoreStrength,l=Ze();if(n>1e3||(l?!i||a<.75:a<.8)){r.value=0;return}const f=o.projectionMatrix.elements,c=Yl!==f[0]||Zl!==f[5];if((s-Kl>160||Hl.distanceToSquared(o.position)>2600||Math.abs(Xl.dot(o.quaternion))<.998||c)&&(Hl.copy(o.position),Xl.copy(o.quaternion),Yl=f[0],Zl=f[5],Jl=r5(o,n),Kl=s),!Jl){r.value=0;return}const u=Math.abs(Ol.dot(o.quaternion)),h=!r.value||Ql!==$.value||c||u<.996;if(r.value=1-De.smoothstep(n,640,1e3),l&&!h&&s-Ji<180||!h&&!Zn&&s-Ji<550&&(s-Ji<50||u>.99996&&$l.distanceToSquared(o.position)<.02))return;Zn&&(Zn=l?0:Zn-1),Ji=s,Ql=$.value,$l.copy(o.position),Ol.copy(o.quaternion),H0??(H0=new ao(l?224:640,l?160:384,{generateMipmaps:!0,minFilter:gn})),Je.position.copy(o.position),Je.position.y*=-1,Je.up.copy(i5.set(0,1,0).applyQuaternion(o.quaternion)),Je.up.y*=-1,Cs.set(0,0,-1).applyQuaternion(o.quaternion),Cs.y*=-1,Je.lookAt(Cs.add(Je.position)),Je.projectionMatrix.copy(o.projectionMatrix),Je.projectionMatrix.elements[0]*=.9,Je.projectionMatrix.elements[5]*=.9,Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.updateMatrixWorld(),Ps.shoreProject.value.multiplyMatrices(Je.projectionMatrix,Je.matrixWorldInverse);const d=t.background,p=e.getRenderTarget(),m=e.getClearAlpha();e.getClearColor(Gl);try{t.background=null,e.setClearColor(0,0),e.setRenderTarget(H0),e.render(t,Je)}finally{e.setRenderTarget(p),e.setClearColor(Gl,m),t.background=d}Ps.shoreImage.value=H0.texture}const Bs=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function c5(){const e=[],t=[],o=[],n=[.98,.985,.99],a=[.7,.76,.81],s=[.11,.13,.15],i=[1,.72,.17];let r=0;for(const[f,c,u,h]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.285,.032,.093,.004],[.296,.032,.001,.001]]){for(let d=0;d<10;d++){const p=d*Math.PI/5,m=Math.cos(p);if(e.push(u*Math.sin(p),c+h*m,f),t.push(...r<3?i:r>=6&&r<=8&&m>.3?a:n,0),r){const g=r*10+d,y=r*10+(d+1)%10;o.push(g-10,g,y,g-10,y,y-10)}}r++}for(const f of[-1,1])for(const[c,u,h,d]of[[.035,-.084,.105,a],[.2,-.068,.129,a],[.34,-.109,.096,a],[.51,-.053,.099,a],[.579,-.01,.114,s],[.673,.082,.146,s],[.691,.104,.151,n],[.71,.151,.154,s]]){const p=e.length/3;for(let m=0;m<3;m++)if(e.push(f*c,[.019,.032,.009][m],[u,u*.64+h*.36,h][m]),t.push(...m===2&&d===a?n:d,1),c>.035&&m){const g=p+m;o.push(g-4,g-3,g,g-4,g,g-1)}}const l=new se;return l.setAttribute("position",new Z(e,3)),l.setAttribute("feather",new Z(t,4)),l.setIndex(o),l.computeVertexNormals(),l}function f5(){const e=c5();e.setAttribute("bend",new tt(new Float32Array(Bs.length*4),4).setUsage(ot));const t=new J({side:We,transparent:!0,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Pe(e,t,Bs.length);return o.name="Harbour gulls",o.instanceMatrix.setUsage(ot),o.frustumCulled=!1,o}function d5(e){const t=new ro,o=new gt(t.position,.8),n=new Ge,a=new v0;let s;return(i,r)=>{const l=i.position;if(s&&(s.visible=!1),!$.value||l.y>320||l.x<400||l.z<400||l.x>2900||l.z>3100)return;let f=0,c=!1;for(let u=0;u<Bs.length;u++){const h=Bs[u];if((l.x-h[0])**2+(l.z-h[1])**2>390**2)continue;const[d,p,m,g,y,v,x]=h,w=2*v/(g+y),b=w*r+x,z=.53*r+u*1.4,S=Math.cos(b),P=Math.sin(b);if(t.position.set(d+g*S,m+1.25*Math.sin(z),p+y*P),t.position.distanceToSquared(l)>286**2||(c||(a.setFromProjectionMatrix(n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),c=!0),!a.intersectsSphere(o)))continue;s||(s=f5(),e.add(s));const k=-g*w*P,M=y*w*S,A=Math.sqrt(k*k+M*M);t.rotation.set(Math.atan2(.6625*Math.cos(z),A),Math.atan2(-k,-M),-Math.atan(g*y*w**3/(9.81*A)),"YXZ"),t.updateMatrix(),s.setMatrixAt(f,t.matrix);const _=r*(21+u*.31)+x,D=De.smoothstep(Math.sin(z*1.6),.48,.95),C=.19+D*.59*Math.sin(_),T=-.16+D*.85*Math.sin(_-.65);s.geometry.attributes.bend.setXYZW(f++,Math.cos(C),Math.sin(C),Math.cos(T),Math.sin(T))}f&&(s.visible=!0,s.count=f,s.instanceMatrix.needsUpdate=!0,s.geometry.attributes.bend.needsUpdate=!0)}}const I1=[[24448975,2182.48,2947.44,2218.18,2927.16,4.6,2.1,!1],[117390374,2350.33,2784.4,2418.16,2803.39,4.9,2.95,!0],[117426272,2685.12,3246.55,2667.19,3281.01,5,3.3,!0]].map(([e,t,o,n,a,s,i,r])=>{const l=Math.hypot(n-t,a-o);return{id:e,x:t,z:o,d:l,u:(n-t)/l,v:(a-o)/l,r:s/2,h:i,lit:r}});function V2(e,t=!1){return I1.filter(o=>Math.floor(o.x/1216)+9327===+e.slice(0,4)&&Math.floor(o.z/1216)+4742===+e.slice(-4)).map(o=>`{
 vec2 axis=vec2(${o.u},${o.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${o.x},${o.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${t?"if(side<4.5 && t>0. && t<"+o.d+")discard;":"water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,"+o.d+"-t)));"}
 }`).join(`
`)}function Ts(e,t,o=0){return[e.x+t*e.u-o*e.v,e.z+t*e.v+o*e.u]}function Is(e,t){if(t<0||t>e.d){const o=t<0?-10:e.d+10,n=Q(...Ts(e,o))+.04;return e.h-.42+(n-e.h+.42)*Math.abs(t<0?t:t-e.d)/10}return e.h-.42*Math.abs(2*t/e.d-1)}function kn(e,t){const o=Q(e,t);if(e<2168||e>2700||t<2768||t>3296)return o;for(const n of I1){const a=(e-n.x)*n.u+(t-n.z)*n.v;if(a>=-10&&a<=n.d+10&&Math.abs((t-n.z)*n.u-(e-n.x)*n.v)<=n.r)return Math.max(o,Is(n,a))}return o}function h5(e,t,o){const{d:n,r:a,lit:s}=o,i=(f,c,u)=>{const[h,d]=Ts(o,f,c);return[h,Is(o,f)+u,d]};function r(f,c,u,h,d,p,m,g){const y=i(c,h,m),v=i(u,h,m),x=i(u,d,m),w=i(c,d,m),b=i(c,h,p),z=i(u,h,p),S=i(u,d,p),P=i(c,d,p),k=s&&g===2&&c>=0&&u<=n?10+Math.round(100*n/l):g;f.quad(y,v,x,w,k,c,u,d-h),f.quad(b,P,S,z,3),f.quad(y,b,z,v,g===2?3:g),f.quad(x,S,P,w,g===2?3:g),f.quad(y,w,P,b,g),f.quad(v,z,S,x,g)}const l=Math.ceil(n/4)*2;for(const[f,c]of[[-10,0],[0,n/2],[n/2,n],[n,n+10]]){r(e,f,c,-a,a,-.23,0,2);for(const u of[-1,1]){const h=u*(a-.14);r(e,f,c,h-.12,h+.12,-.56,-.21,3),r(e,f,c,h-.11,h+.11,0,.135,3),r(e,f,c,h-.068,h+.068,1.08,1.18,3);for(const d of[.4,.64,.88])r(t,f,c,h-.024,h+.024,d,d+.04,4);if(f<0||c>n)for(let d=1;d<=5;d++){const p=f<0?-d*2:n+d*2;r(t,p-.045,p+.045,h-.045,h+.045,.13,1.08,4)}}}for(let f=0;f<=l;f++){const c=f*n/l;for(const u of[-1,1]){const h=u*(a-.14);r(t,c-.052,c+.052,h-.052,h+.052,.125,1.08,4),(f===0||f===l||f%5===0)&&e.post(Ts(o,c,h*.87),0,[[.23,-.5],[.23,Is(o,c)-.47,3]])}if((f===0||f===l||f%5===0)&&r(e,c-.22,c+.22,-a,a,-.8,-.52,3),s&&f%10===5){const u=a-.14;t.post(Ts(o,c,u),Is(o,c),[[.083,0],[.052,4.28,4],[.245,4.32,4],[.18,4.59,8],[.31,4.61,4],[0,4.78,4]])}}}const vi=new Set;let Ir=!1;function N2(e,t,o=2){const n=t&&t.length,a=n?t[0]*o:e.length;vi.size&&vi.clear();let s=B2(e,0,a,o,!0);const i=[];if(!s||s.next===s.prev)return i;let r=0,l=0,f=0;if(n&&(s=g5(e,t,s,o)),e.length>80*o){r=e[0],l=e[1];let c=r,u=l;for(let h=o;h<a;h+=o){const d=e[h],p=e[h+1];d<r&&(r=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p)}f=Math.max(c-r,u-l),f=f!==0?32767/f:0}return _r(s,i,r,l,f),i}function B2(e,t,o,n,a){let s=null;if(a===I5(e,t,o,n)>0)for(let i=t;i<o;i+=n)s=oc(i/n|0,e[i],e[i+1],s);else for(let i=o-n;i>=t;i-=n)s=oc(i/n|0,e[i],e[i+1],s);return s&&gi(s,s.next)&&(yi(s),s=s.next),s}function Sa(e,t=e){const o=t===e;let n=e,a;do a=!1,n!==n.next&&(vi.size===0||!vi.has(n))&&(gi(n,n.next)||Ne(n.prev,n,n.next)===0)?((o||n===t)&&(t=n.prev),Ir=!0,yi(n),n=n.prev,a=!0):(o||n!==t)&&(n=n.next,a=!o);while(a||n!==t);return t}function _r(e,t,o,n,a){a&&k5(e,o,n,a);let s=e,i=!1;for(;e.prev!==e.next;){const r=e.prev,l=e.next;if(Ne(r,e,l)<0&&(a?p5(e,o,n,a):u5(e))){t.push(r.i,e.i,l.i),yi(e),e=l,s=l;continue}if(e=l,e===s){if(Ir=!1,e=Sa(e),Ir){s=e;continue}if(!i){e=m5(e,t),s=e,i=!0;continue}v5(e,t,o,n,a);break}}}function u5(e){const t=e.prev,o=e,n=e.next,a=t.x,s=o.x,i=n.x,r=t.y,l=o.y,f=n.y,c=Math.min(a,s,i),u=Math.min(r,l,f),h=Math.max(a,s,i),d=Math.max(r,l,f);let p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=h&&p.y>=u&&p.y<=d&&!(a===p.x&&r===p.y)&&$s(a,r,s,l,i,f,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p5(e,t,o,n){const a=e.prev,s=e,i=e.next,r=a.x,l=s.x,f=i.x,c=a.y,u=s.y,h=i.y,d=Math.min(r,l,f),p=Math.min(c,u,h),m=Math.max(r,l,f),g=Math.max(c,u,h),y=Er(d,p,t,o,n),v=Er(m,g,t,o,n);let x=e.prevZ;for(;x&&x.z>=y;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&!(r===x.x&&c===x.y)&&$s(r,c,l,u,f,h,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}let w=e.nextZ;for(;w&&w.z<=v;){if(w.x>=d&&w.x<=m&&w.y>=p&&w.y<=g&&w!==i&&!(r===w.x&&c===w.y)&&$s(r,c,l,u,f,h,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function m5(e,t){let o=e,n=!1;do{const a=o.prev,s=o.next.next;G2(a,o,o.next,s,!1)&&xi(a,s)&&xi(s,a)&&(t.push(a.i,o.i,s.i),yi(o),yi(o.next),o=e=s,n=!0),o=o.next}while(o!==e);return n?Sa(o):o}function v5(e,t,o,n,a){let s=e;do{let i=s.next.next;for(;i!==s.prev;){if(s.i!==i.i&&P5(s,i)){let r=O2(s,i);s=Sa(s,s.next),r=Sa(r,r.next),_r(s,t,o,n,a),_r(r,t,o,n,a);return}i=i.next}s=s.next}while(s!==e)}let Lr=!1;function g5(e,t,o,n){const a=[];for(let s=0,i=t.length;s<i;s++){const r=t[s]*n,l=s<i-1?t[s+1]*n:e.length,f=B2(e,r,l,n,!1);f===f.next&&vi.add(f),a.push(A5(f))}a.sort(x5),w5(e.length/n,t.length),$2(o,o),Lr=!0;for(let s=0;s<a.length;s++)o=y5(a[s],o);return Lr=!1,Sa(o)}function x5(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function y5(e,t){const o=M5(e,t);if(!o)return t;const n=O2(o,e),a=n.next;return $2(o,a.next),Sa(n,n.next),Sa(o,o.next)}const W2=16;let je=new Float64Array(0),Ws=0;const Fr=[],Dr=[];function w5(e,t){const o=Math.ceil((e+2*t)/W2)+t+2;je.length<o*4&&(je=new Float64Array(o*4)),Ws=0}function $2(e,t){let o=e;do{const n=Ws++;Fr[n]=o;let a=o.x,s=o.y,i=o.x,r=o.y,l=0;do{const c=o.next;o.z=n,c.x<a&&(a=c.x),c.x>i&&(i=c.x),c.y<s&&(s=c.y),c.y>r&&(r=c.y),o=c}while(++l<W2&&o!==t);Dr[n]=o;const f=n*4;je[f]=a,je[f+1]=s,je[f+2]=i,je[f+3]=r}while(o!==t)}function b5(e,t){const o=e.z*4;t.x<je[o]&&(je[o]=t.x),t.y<je[o+1]&&(je[o+1]=t.y),t.x>je[o+2]&&(je[o+2]=t.x),t.y>je[o+3]&&(je[o+3]=t.y)}function ec(e){let t=Dr[e];for(;t.prev.next!==t;)t=t.next;return Dr[e]=t,t}function tc(e){let t=Fr[e];for(;t.prev.next!==t;)t=t.next;return Fr[e]=t,t}function M5(e,t){let o=t;const n=e.x,a=e.y;let s=-1/0,i;if(gi(e,o))return o;for(let h=0,d=0;h<Ws;h++,d+=4){if(a<je[d+1]||a>je[d+3]||je[d]>n||je[d+2]<=s)continue;const p=ec(h);o=tc(h);do{if(o.prev.next===o){if(gi(e,o.next))return o.next;if(a<=o.y&&a>=o.next.y&&o.next.y!==o.y){const m=o.x+(a-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=n&&m>s&&(s=m,i=o.x<o.next.x?o:o.next,m===n))return i}}o=o.next}while(o!==p)}if(!i)return null;const r=i.x,l=i.y,f=Math.min(a,l),c=Math.max(a,l);let u=1/0;for(let h=0,d=0;h<Ws;h++,d+=4){if(je[d+2]<r||je[d]>n||je[d+3]<f||je[d+1]>c)continue;const p=ec(h);o=tc(h);do{if(o.prev.next===o&&n>=o.x&&o.x>=r&&n!==o.x&&$s(a<l?n:s,a,r,l,a<l?s:n,a,o.x,o.y)){const m=Math.abs(a-o.y)/(n-o.x);(xi(o,e)||o.y===a&&o.next.y===a&&o.next.x>n)&&(m<u||m===u&&(o.x>i.x||o.x===i.x&&z5(i,o)))&&(i=o,u=m)}o=o.next}while(o!==p)}return i}function z5(e,t){return Ne(e.prev,e,t.prev)<0&&Ne(t.next,e,e.next)<0}const Tt=[];let $a=[],aa=new Uint32Array(0),Sn=new Uint32Array(0);const An=new Uint32Array(256);function k5(e,t,o,n){let a=e,s=0;do a.z=Er(a.x,a.y,t,o,n),Tt[s++]=a,a=a.next;while(a!==e);S5(s);let i=null;for(let r=0;r<s;r++){const l=Tt[r];l.prevZ=i,i&&(i.nextZ=l),i=l}i.nextZ=null,Tt.fill(null,0,s),$a.fill(null,0,s)}function S5(e){if(e<=32){for(let t=1;t<e;t++){const o=Tt[t],n=o.z;let a=t-1;for(;a>=0&&Tt[a].z>n;)Tt[a+1]=Tt[a],a--;Tt[a+1]=o}return}aa.length<e&&(aa=new Uint32Array(e),Sn=new Uint32Array(e),$a=new Array(e));for(let t=0;t<e;t++)aa[t]=Tt[t].z;es(e,Tt,aa,$a,Sn,0),es(e,$a,Sn,Tt,aa,8),es(e,Tt,aa,$a,Sn,16),es(e,$a,Sn,Tt,aa,24)}function es(e,t,o,n,a,s){An.fill(0);for(let r=0;r<e;r++)An[o[r]>>>s&255]++;let i=0;for(let r=0;r<256;r++){const l=An[r];An[r]=i,i+=l}for(let r=0;r<e;r++){const l=o[r],f=An[l>>>s&255]++;n[f]=t[r],a[f]=l}}function Er(e,t,o,n,a){return e=(e-o)*a|0,t=(t-n)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function A5(e){let t=e,o=e;do(t.x<o.x||t.x===o.x&&t.y<o.y)&&(o=t),t=t.next;while(t!==e);return o}function $s(e,t,o,n,a,s,i,r){return(a-i)*(t-r)>=(e-i)*(s-r)&&(e-i)*(n-r)>=(o-i)*(t-r)&&(o-i)*(s-r)>=(a-i)*(n-r)}function P5(e,t){const o=gi(e,t)&&Ne(e.prev,e,e.next)>0&&Ne(t.prev,t,t.next)>0;return e.next.i!==t.i&&(o||xi(e,t)&&xi(t,e)&&(Ne(e.prev,e,t.prev)!==0||Ne(e,t.prev,t)!==0))&&!C5(e,t)&&(o||T5(e,t))}function Ne(e,t,o){return(t.y-e.y)*(o.x-t.x)-(t.x-e.x)*(o.y-t.y)}function gi(e,t){return e.x===t.x&&e.y===t.y}function G2(e,t,o,n,a=!0){const s=Ne(e,t,o),i=Ne(e,t,n),r=Ne(o,n,e),l=Ne(o,n,t);return(s>0&&i<0||s<0&&i>0)&&(r>0&&l<0||r<0&&l>0)?!0:a?!!(s===0&&ts(e,o,t)||i===0&&ts(e,n,t)||r===0&&ts(o,e,n)||l===0&&ts(o,t,n)):!1}function ts(e,t,o){return t.x<=Math.max(e.x,o.x)&&t.x>=Math.min(e.x,o.x)&&t.y<=Math.max(e.y,o.y)&&t.y>=Math.min(e.y,o.y)}function C5(e,t){const o=Math.min(e.x,t.x),n=Math.max(e.x,t.x),a=Math.min(e.y,t.y),s=Math.max(e.y,t.y);let i=e;do{const r=i.next;if(i.x>n&&r.x>n||i.x<o&&r.x<o||i.y>s&&r.y>s||i.y<a&&r.y<a){i=r;continue}if(i.i!==e.i&&r.i!==e.i&&i.i!==t.i&&r.i!==t.i&&G2(i,r,e,t))return!0;i=r}while(i!==e);return!1}function xi(e,t){return Ne(e.prev,e,e.next)<0?Ne(e,t,e.next)>=0&&Ne(e,e.prev,t)>=0:Ne(e,t,e.prev)<0||Ne(e,e.next,t)<0}function T5(e,t){let o=e,n=!1;const a=(e.x+t.x)/2,s=(e.y+t.y)/2;do{const i=o.next;o.y>s!=i.y>s&&a<(i.x-o.x)*(s-o.y)/(i.y-o.y)+o.x&&(n=!n),o=i}while(o!==e);return n}function O2(e,t){const o=Rr(e.i,e.x,e.y),n=Rr(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,o.next=a,a.prev=o,n.next=o,o.prev=n,s.next=n,n.prev=s,n}function oc(e,t,o,n){const a=Rr(e,t,o);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function yi(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Lr&&b5(e.prev,e.next)}function Rr(e,t,o){return{i:e,x:t,y:o,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function I5(e,t,o,n){let a=0;for(let s=t,i=o-n;s<o;s+=n)a+=(e[i]-e[s])*(e[s+1]+e[i+1]),i=s;return a}const _5=new J({uniforms:{daylight:$,...pe},side:We,vertexShader:`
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
    }`}),wi=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),_s=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o],dt=(e,t)=>[e[0],t,e[1]],Qa=e=>Q(e[0],e[1]);class ac{constructor(){$i(this,"xyz",[]);$i(this,"st",[]);$i(this,"kind",[])}triangle(t,o,n,a,s){this.xyz.push(...t,...o,...n),this.st.push(...s),this.kind.push(a,a,a)}quad(t,o,n,a,s,i=0,r=1,l=1){this.triangle(t,o,n,s,[i,0,r,0,r,l]),this.triangle(n,a,t,s,[r,l,i,l,i,0])}post([t,o],n,a){for(let s=0;s<8;s++){const i=s*Math.PI/4,r=i+Math.PI/4,l=(f,[c,u])=>[t+Math.cos(f)*c,n+u,o+Math.sin(f)*c];for(let f=1;f<a.length;f++){const c=a[f-1],u=a[f];u[0]===0?this.triangle(l(i,c),l(r,c),l(i,u),u[2],[0,0,1,0,0,1]):this.quad(l(i,c),l(r,c),l(r,u),l(i,u),u[2])}}}mesh(){const t=new se;t.setAttribute("position",new Z(this.xyz,3)),t.setAttribute("uv",new Z(this.st,2)),t.setAttribute("finish",new y0(this.kind,1)),t.computeBoundingSphere();const o=new be(t,_5);return o.layers.enable(1),o}}function L5(e,t,o,n,a){const s=o[n-1],i=o[n],r=wi(s,i);if(r<.09)return;const l=(h,d)=>h===s?Ja(o,n-1,d):h===i?Ja(o,n,d):[h[0]-(i[1]-s[1])*d/r,h[1]+(i[0]-s[0])*d/r],f=Math.ceil(r/4);let c=0;const u=h=>Math.max(a&&h[0]<2582?2.2:.88,Qa(h)+.21,Qa(l(h,-.95))+.12);for(let h=0;h<f;h++){const d=h===0?s:_s(s,i,h/f),p=h===f-1?i:_s(s,i,(h+1)/f),m=u(d),g=u(p),y=dt(l(d,.18),m),v=dt(l(p,.18),g),x=dt(l(d,-.95),m),w=dt(l(p,-.95),g);e.quad(dt(l(d,.18),-.16),dt(l(p,.18),-.16),v,y,0,c,c+r/f,m+.16),e.quad(y,v,w,x,1,c,c+r/f),e.quad(x,w,dt(l(p,-1.68),Qa(l(p,-1.68))-.06),dt(l(d,-1.68),Qa(l(d,-1.68))-.06),0,c,c+r/f),h===0&&n===1&&e.quad(y,x,dt(l(d,-.95),-.15),dt(l(d,.18),-.15),0),h===f-1&&n===o.length-1&&e.quad(v,w,dt(l(p,-.95),-.15),dt(l(p,.18),-.15),0),c+=r/f}for(let h=7;h<r-3;h+=20){const d=_s(s,i,h/r),p=u(d);t.post(l(d,-.42),p,[[.25,-.11],[.25,.075,4],[.155,.09,4],[.155,.38,4],[.26,.41,5],[.26,.505,5],[0,.505,5]]),t.post(l(d,.29),p,[[.19,-p-.06],[.19,-.14,4],[0,-.14,4]])}}function Pn(e,t,o,n,a,s=!1){const i=o.flat(),r=N2(i);let l=0,f=0;for(let y=0;y<o.length;y++){const v=wi(o[y],o[(y+1)%o.length]);v>f&&(l=y,f=v)}if(!f)return;const c=o[l],u=o[(l+1)%o.length],h=(u[0]-c[0])/f,d=(u[1]-c[1])/f,p=([y,v])=>[(y-c[0])*h+(v-c[1])*d,(v-c[1])*h-(y-c[0])*d],m=a??(y=>Math.max(n?1.05:.61,Qa(y)+.16)),g=y=>dt(y,m(y));for(let y=0;y<r.length;y+=3){const v=o[r[y]],x=o[r[y+1]],w=o[r[y+2]];e.triangle(g(v),g(x),g(w),n?1:2,[...p(v),...p(x),...p(w)])}for(let y=0;y<o.length;y++){const v=o[y],x=o[(y+1)%o.length],w=wi(v,x);if(e.quad(g(v),g(x),dt(x,-.1),dt(v,-.1),n?0:3,0,w),!s)for(let b=3;b<w-1;b+=12){const z=_s(v,x,b/w);t.post(z,0,[[.12,-.1],[.12,m(v)+(m(x)-m(v))*b/w+.24,3],[0,m(v)+(m(x)-m(v))*b/w+.24,7]])}}}function F5(e,t){const o=t[0]>2497&&t[0]<2581&&t[1]>2775&&t[1]<2804?2.13:Qa(t);e.post(t,o,[[.047,-.15],[.047,1.63,4],[0,1.63,4]]);const n=(a,s)=>{const i=a*Math.PI/10,r=s*Math.PI/3,l=.31+.061*Math.cos(r);return[t[0]+l*Math.cos(i),o+1.23+l*Math.sin(i),t[1]+.125+.061*Math.sin(r)]};for(let a=0;a<20;a++)for(let s=0;s<6;s++)e.quad(n(a,s),n(a+1,s),n(a+1,s+1),n(a,s+1),a%5===0?7:6)}function Ja(e,t,o){const n=e[Math.max(0,t-1)],a=e[t],s=e[Math.min(e.length-1,t+1)],i=(c,u)=>{const h=wi(c,u)||1;return[(c[1]-u[1])/h,(u[0]-c[0])/h]},r=i(n,a),l=i(a,s),f=o/Math.max(.5,1+r[0]*l[0]+r[1]*l[1]);return[a[0]+(r[0]+l[0])*f,a[1]+(r[1]+l[1])*f]}function*D5(e,t){var l;const o=new Map;function n([f,c]){const u=Math.floor(f/960)+":"+Math.floor(c/960);return o.has(u)||o.set(u,[new ac,new ac]),o.get(u)}for(const f of I1)h5(...n([f.x,f.z]),f),yield;const a=new Map(t.walls.map(([,f])=>[f[0].join(),f])),s=new Set(t.walls.map(([,f])=>f.at(-1).join())),i=[];for(const[f,c]of a){if(s.has(f))continue;const u=c.slice(),h=new Set([f]);for(;a.has(u.at(-1).join())&&!h.has(u.at(-1).join());){const d=u.at(-1).join();h.add(d),u.push(...a.get(d).slice(1))}i.push(u)}const r=(l=t.walls.find(([f])=>f===117426265))==null?void 0:l[1][0];for(const f of i){const c=f[0]===r;if(c){const u=()=>2.13;Pn(...n(f[1]),f.slice(1,9),!0,u,!0),Pn(...n(f[9]),[...f.slice(9),[2497,2796]],!0,u,!0)}for(let u=1;u<f.length;u++)L5(...n(f[u]),f,u,c),yield}for(const[f,c,u,h]of t.decks){const d=n(h[0]);if(f===117426287)Pn(...d,h.slice(0,-1),u,([p,m])=>Math.min(2.13,1.16+.081*(p-2484.5)+.054*(m-2790.86)));else if(!c)Pn(...d,h.slice(0,-1),u);else for(let p=1;p<h.length;p++){const m=h[p-1],g=h[p];wi(m,g)<.1||Pn(...d,[Ja(h,p-1,c/2),Ja(h,p,c/2),Ja(h,p,-c/2),Ja(h,p-1,-c/2)],u)}yield}for(const f of t.rings)F5(n(f)[1],f),yield;for(const f of o.values())for(const[c,u]of f.entries()){if(!u.xyz.length)continue;const h=u.mesh(),d=new g0,{center:p,radius:m}=h.geometry.boundingSphere;d.position.copy(p),h.position.copy(p).multiplyScalar(-1),d.addLevel(h,0),d.addLevel(new Ko,m+(c?320:1700),.08),e.add(d),yield}Zo()}async function E5(e){try{const t=await _e("/harbor.json");if(!t.ok)throw Error(t.status);const o=D5(e,await t.json());let n=performance.now();for(;!o.next().done;)performance.now()-n<3||(await new Promise(requestAnimationFrame),n=performance.now())}catch(t){console.warn("Harbour unavailable",t)}}function _1(e){const t=new v1(e);return t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},t}const R5=`
varying vec2 st;
void main(){
 st=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`,U5=`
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
}`,nc=`
varying vec2 st;
uniform vec2 tap;
uniform sampler2D glow;
void main(){
 vec4 sum=vec4(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture2D(glow,st+vec2(float(x),float(y))*tap);
 gl_FragColor=sum/9.;
}`,j5=`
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
}`;function q5(){const e=new g1(1,1,x1),t=new ao(1,1,{depthTexture:e,samples:4}),o=new ao(1,1,{depthBuffer:!1}),n=new ao(1,1,{depthBuffer:!1}),a=new ao(1,1,{depthBuffer:!1}),s=new se;s.setAttribute("position",new Z([-1,-1,0,3,-1,0,-1,3,0],3));const i={daylight:$,frame:{value:t.texture},depths:{value:e},pixel:{value:new io},unproject:{value:new Ge},glow:{value:o.texture},wide:{value:a.texture}},r=new od;function l(m,g=i){const y=new be(s,new J({vertexShader:R5,fragmentShader:m,uniforms:g,depthWrite:!1,depthTest:!1}));return y.frustumCulled=!1,y}const f=l(U5),c=l(j5),u={value:new io},h={value:new io},d=l(nc,{glow:i.glow,tap:u}),p=l(nc,{glow:{value:n.texture},tap:h});return(m,g,y)=>{const{width:v,height:x}=m.domElement;t.setSize(v,x),o.setSize(Math.ceil(v/2),Math.ceil(x/2)),n.setSize(Math.ceil(v/6),Math.ceil(x/6)),a.setSize(Math.ceil(v/12),Math.ceil(x/12)),i.pixel.value.set(1/v,1/x),i.unproject.value.copy(y.projectionMatrixInverse),u.value.set(2/v,2/x),h.value.set(8/v,8/x),m.setRenderTarget(t),m.render(g,y),m.setRenderTarget(o),m.render(f,r),m.setRenderTarget(n),m.render(d,r),m.setRenderTarget(a),m.render(p,r),m.setRenderTarget(null),m.render(c,r)}}let ic;function V5(e,t,o,n){if(n<.8||Ze()||e.capabilities.maxSamples<4){e.render(t,o);return}ic??(ic=q5()),ic(e,t,o)}const Kn=new Map,Ur=[],X2=(e,t)=>Math.floor(e/12)+65536*Math.floor(t/12);function N5(e,t){Kn.clear(),Ur.length=0;for(const[,,o,n,a,,,s,i]of e){if(!(n&2))continue;const r=Math.cos(o),l=Math.sin(o),f={x:s,z:i,c:r,s:l};for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++){const y=X2(s,i)+m+g*65536;Kn.has(y)||Kn.set(y,[]),Kn.get(y).push(f)}if(!(n&4))continue;let c=127;for(const m of a)c=(c*173+m.charCodeAt(0))%2147483647;const u=c;let h=0;const d=()=>(c=c*16807%2147483647)/2147483647,p=d();if(!(p>.49&&a!=="H2044"))for(const m of p<.095?[-.194,1.008]:[.121+d()*.687]){const g=s+m*r-.174*l,y=i+m*l+.174*r,v={attendance:Ns(u+h++),seated:!0,locked:!0,walk:0,dx:0,dz:0,vx:0,vz:0,dt:0,px:g,pz:y,ax:g,az:y,raise:0,ground:0,y:t(s,i)+.074,dir:Math.PI-o,phase:d(),angles:new Float32Array(6),size:.908+d()*.13,skin:Math.sqrt(d()),hair:d(),choice:d()};Ur.push(v)}}}function B5(e,t,o,n,a,s,i=1){for(const r of Ur)r.attendance>=i||(r.ax-n)**2+(r.az-a)**2>s*s||(r.distance=(r.ax-o.x)**2+(r.az-o.z)**2+(r.y-o.y)**2,r.coat=t[Math.floor(r.choice*t.length)],e.push(r))}function W5(e){const t=.49599999999999994/e.size+.099;e.lift=t-.93;for(let o=0;o<2;o++){const n=o?-.268:.096,a=-Math.acos((t-.078-.411*Math.cos(n))/.441);e.angles.set([a,n-a,-n],o*3)}}function $5(e){const t=Kn.get(X2(e.ax,e.az));if(e.shelters=t,!(!t||e.raise>.42)){for(const{x:o,z:n,c:a,s}of t){const i=e.ax-o,r=e.az-n;if(i*i+r*r>100)continue;const l=i*e.dx+r*e.dz,f=i*e.dz-r*e.dx,c=Math.abs(e.dx*a+e.dz*s),u=Math.abs(e.dz*a-e.dx*s),h=2.1*c+.71*u+.4,p=2.1*u+.71*c+.42-Math.abs(f);if(p<=0)continue;const m=Math.max(0,Math.min(1,1-(Math.abs(l)-h)/(2.3+p*1.35))),g=(f<-1e-4?-1:1)*p*m*m*(3-2*m);e.ax+=e.dz*g,e.az-=e.dx*g}e.dt||(e.px=e.ax,e.pz=e.az)}}function G5(e){if(!(!e.shelters||e.raise>.42))for(const{x:t,z:o,c:n,s:a}of e.shelters){const s=(e.px-t)*n+(e.pz-o)*a,i=(e.pz-o)*n-(e.px-t)*a,r=2.41-Math.abs(s),l=1.03-Math.abs(i);r<=0||l<=0||(r<l?(e.px+=Math.sign(s)*r*n,e.pz+=Math.sign(s)*r*a):(e.px-=Math.sign(i||1)*l*a,e.pz+=Math.sign(i||1)*l*n))}}const O5=new Float32Array([160,117,129,251,472,108,134,245,786,114,135,244,1099,114,124,242,162,415,124,553,474,418,128,554,786,421,117,563,1103,414,124,558,163,736,125,872,475,725,128,860,787,736,124,875,1105,725,127,858,156,1048,125,1183,473,1050,124,1187,787,1056,123,1190,1104,1046,125,1185]),en={fabricSheet:{value:null},fabricReady:{value:!1},faceSheet:{value:null},faceReady:{value:!1},landmarks:{value:O5}};let sc=!1;function H2(){if(sc||typeof document>"u")return;sc=!0;const e=Ze();for(const[t,o,n]of[["/commuters.webp",en.faceSheet,en.faceReady],["/outerwear.webp",en.fabricSheet,en.fabricReady]])_e(t).then(a=>{if(!a.ok)throw Error(a.statusText);return a.blob()}).then(a=>So(a,e?{resizeWidth:640,resizeQuality:"high"}:{})).then(async a=>{const s=new zt(a);s.flipY=!1,s.anisotropy=4,await xt(),s.needsUpdate=!0,o.value=s,n.value=!0}).catch(()=>console.warn("Using procedural pedestrian material for "+t))}const X5=`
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
`,jr=`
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
`,L1=Array.from({length:2},()=>({riders:{value:new Float32Array(20)},coats:{value:new Float32Array(15)},occupants:{value:0}})),Y2={value:0},yn=[{code:"K",x:106.22,z:399.13,width:4.82,yaw:.054-Math.PI/2},{code:"L",x:175.14,z:395.48,width:6.56,yaw:.054+Math.PI/2}];function Z2(e,t){if(e<100||e>182||t<385||t>409)return 1/0;let o=1/0;for(const n of yn){const a=e-n.x,s=t-n.z,i=Math.cos(n.yaw),r=Math.sin(n.yaw),l=Math.abs(-a*r-s*i-4.85)-4.85,f=Math.abs(i*a-r*s)-n.width/2;o=Math.min(o,Math.hypot(Math.max(0,l),Math.max(0,f))+Math.min(0,Math.max(l,f)))}return o}function H5(e,t,o=0){return Z2(e,t)<=o}function K2(e,t){const o=Math.max(0,Math.min(1,(2.5-Z2(e,t))/1.48));return 4.93*o*o*(3-2*o)}const Y5=yn.map(({x:e,z:t,yaw:o,width:n})=>{const a=Math.cos(o),s=Math.sin(o);return`{
  vec2 d=pos.xz-vec2(${e},${t});
  float along=dot(d,vec2(${-s},${-a}));
  if(along>1.46&&along<9.19&&abs(dot(d,vec2(${a},${-s})))<${(n/2-.37).toFixed(3)})discard;
 }`}).join(`
`);let Cn;function Z5(){if(Cn)return Cn;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const[o,n]of yn.entries()){const a=o*128;t.fillStyle="#f1f0e9",t.fillRect(0,a,1024,128),t.fillStyle="#cf1525",t.fillRect(0,a,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,a+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,a+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,a+43,288),t.fillStyle="#10549b",t.fillRect(0,a+75,65,53),t.fillRect(957,a+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(n.code,17,a+105),t.fillText(n.code,973,a+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,a+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[o,n]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const a=[297,414,554,687,808,940][o],s=[429,429,368,368,368,441][o];t.beginPath(),t.arc(a,s,o===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(n,a-28,s+27,98)}return Cn=new Nt(e),Cn.anisotropy=4,Cn}const ft=[.28,.302,.317],Io=[.599,.467,.297],Tn=[1,.87,.61,1],os=[.076,.086,.091],Bt=[.417,.383,.37,2],rc=[.243,.411,.338,3],Y0=[.22,.34,.36,4],K5=[.671,.703,.71],In=[.136,.16,.154],lc=[.967,.716,.12];function Q5({code:e,width:t}){const o=[],n=[],a=t/2,s=e==="K",i=(d,p,m,g,y)=>{d.index&&(d=d.toNonIndexed()),d.translate(p,m,-g);const v=new Float32Array(d.attributes.position.count*4);for(let x=0;x<v.length;x+=4)v.set(y,x);d.setAttribute("paint",new ke(v,4)),(y===Y0?n:o).push(d)};function r(d,p,m,g,y,v,x,w=0){i(new ce(g,y,v).rotateX(w),d,p,m,x)}function l(d,p,m,g,y,v,x){const w=new ve(g,y).rotateY(v),b=w.attributes.uv;for(let z=0;z<b.count;z++)b.setXY(z,(x[0]+b.getX(z)*x[2])/1024,1-(x[1]+(1-b.getY(z))*x[3])/512);i(w,d,p,m,[1,1,1,7])}r(0,-.243,.705,t,.546,1.81,Bt),r(0,-2.62,1.43,t,4.76,.18,In);const f=s?11.55:14.15,c=f+5;r(0,-2.26,c,t,4.28,.25,Bt),r(0,-.191,(c+9.13)/2,t,.142,c-9.13,Bt),r(0,-3.966,(c+9.34)/2,t,.338,c-9.34,Bt);for(const d of[-1,1])r(d*(a-.14),-2.19,(c+9.22)/2,.56,4.12,c-9.22,Bt),r(d*(a-.76),-2.08,f+.8,.37,3.8,.52,ft),r(d*(a-.76),-1.026,f+.8,.48,.115,.61,Io),r(d*(a-.76),-1.17,f+.8,.44,.16,.54,Tn),r(d*(a-.448),-2.95,(c+9.22)/2,.103,.38,c-9.22,Io);for(let d=10;d<c;d+=1.75)r(0,-.403,d,t-.6,.308,.21,ft),r(0,-.575,d,t-1.45,.048,.125,Tn);r(0,-2.05,f+1.33,s?1.07:1.81,3.83,.195,Bt),r(0,-1.69,f+1.218,.73,.789,.041,ft),l(0,-1.69,f+1.184,.702,.751,0,[1,257,253,254]),r(0,-1.47,f,t-1.65,.53,.158,In),l(0,-1.47,f-.085,t-1.7,.492,0,[3,s?2:130,1018,124]);for(const d of[-1,1])r(d*.675,-2.495,c-.235,1.327,2.58,.14,ft),r(d*.675,-2.285,c-.334,1.15,1.89,.062,[.32,.401,.412]);r(0,-.196,9.079,t-.6,.15,.11,ft),r(0,-.286,9.06,t-.92,.043,.055,Tn),r(0,-4.41,5.45,t,.26,8.15,ft),r(0,1.43,9.4,t,3.21,.26,Bt),r(0,2.973,4.81,t,.286,9.65,ft),r(0,3.42,4.8,t+.174,.735,9.9,In),r(0,3.813,4.8,t+.2,.087,9.94,rc);for(let d=0;d<12;d++){r(0,3.107+d*.054,-.171,t+.12,.021,.082,ft);for(const p of[-1,1])r(p*(a+.089),3.107+d*.054,4.82,.042,.022,9.79,ft)}for(let d=-a+.226;d<a;d+=.55)r(d,3.88,4.8,.032,.06,9.88,rc);for(let d=.43;d<9.5;d+=1.17)r(0,2.788,d,t-.18,.081,.055,Io),r(0,2.805,d+.22,t-.745,.043,.097,Tn);r(0,2.62,-.062,t-.08,.532,.151,os),l(0,2.62,-.146,t-.17,.497,0,[3,s?2:130,1018,124]);for(const d of[-1,1]){const p=d*(a-.141);r(p,-1.96,5.13,.561,4.73,8.47,Bt),r(p,.222,4.785,.269,.682,9.68,Bt),r(p,2.661,4.8,.289,.38,9.69,Io);for(let g=0;g<=6;g++){const y=.083+g*1.564;r(p,1.482,y,.224,2.997,.113,ft),r(p+d*.115,1.498,y,.043,2.902,.064,Io),g<6&&r(p,1.493,y+.782,.031,2.046,1.49,Y0)}for(const g of[.569,1.151,2.444])r(p,g,4.812,.193,.067,9.521,Io);r(p,3.402,-.189,.079,.782,.074,ft),r(p,3.888,-.034,.112,1.41,.112,ft),r(p,4.49,-.035,.662,.822,.14,os);for(const g of[0,Math.PI])l(p,4.518,-.035-.073*Math.cos(g),.627,.731,g,[1,257,253,254]);const m=d*(a-.552);r(m,1.178,.123,.711,2.234,.043,Y0);for(const g of[-.383,.383])r(m+g,1.187,.123,.06,2.362,.102,Io);for(const g of[.158,1.063,2.263])r(m,g,.123,.769,.103,.106,Io);r(m-d*.28,1.172,.044,.032,.396,.044,K5),r(d*(a-.431),1.041,5.092,.214,.133,8.117,ft)}const u=a-.42,h=s?0:.81;for(const d of[-1,1]){const p=s||d===1,m=d<0?(h-u)/2:(h+u)/2,g=u+d*-h,y=g-(p?.474:.224),v=s&&d>0?1:-1;r(m,.04,1.431,g,.058,.489,[.55,.59,.63,8]);for(const x of[-1,1]){const w=m+x*(y/2+.088),b=-Math.atan(.5);r(w,-1.602,5.508,.098,1.137,8.166,p?ft:Bt,b),r(w,-.978,5.508,.115,.098,8.208,os,b),r(w,.91,1.463,.111,.096,.857,os),r(w,.46,1.411,.103,.902,.621,ft),r(w,.836,1.11,.087,.127,.067,Tn),p&&(i(new ve(.099,.099),w,.627,1.094,[0,0,0,v<0?10:9]),r(w,-1.704,5.508,.11,.031,8.084,[.77,.732,.645,1],b))}for(let x=p?-1:0;x<(p&&v<0?22:21);x++){const w=1.61+x*.38;r(m,-.11-x*.19,w,y,.225,.3799,p?[.395,.426,.433,v<0?5:6]:Bt)}r(m,-2.454,5.412,y,.224,8.66,In,-Math.atan(.5)),r(m,.077,1.594,y,.015,.054,lc)}for(let d=0;d<6;d++)r(0,.036,.509+d*.063,t-.88,.014,.028,lc);return r(0,1.415,9.223,t-.55,1.265,.08,In),l(0,1.415,9.17,t-.694,1.145,0,[258,258,764,252]),[qt(o),qt(n)]}function J5(e,t){for(const o of yn)Q5(o).forEach((n,a)=>{const s=a===1,i=new J({uniforms:{daylight:$,...pe,treadPhase:Y2,...L1[o.code==="K"?0:1],signs:{value:Z5()}},transparent:s,depthWrite:!s,side:s?We:ad,vertexShader:`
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
    }`});i.forceSinglePass=!0;const r=new be(n,i);r.rotation.y=o.yaw,r.position.set(o.x,t(o.x,o.z)+.01,o.z),s||r.layers.enable(1),e.group.add(r),e.concourse.push(r)})}const[Ut,eh]=yn,Ga=216,bi=.76,ti=20,Ls=e=>Math.max(0,Math.min(1,e));function to(e){const t=Ls(e);return t*t*(3-2*t)}const na=(e,t,o)=>new q(e.x+t*Math.cos(e.yaw)-o*Math.sin(e.yaw),0,e.z-t*Math.sin(e.yaw)-o*Math.cos(e.yaw)),Gs=1.61,cc=9.21;function F1(e,t){return t?.995:e===Ut?-.995:1.835}function D1(e){return Q(e.x,e.z)+.01}function Q2(e){const t=F1(e,!1),o=e===Ut?[[96,398.3],[92,400.5],[93,404],[96,404.6]]:[[182,394.2],[187,397],[187,401],[181,405],[151,407],[125,406],[101,407]],n=new an([na(e,t,Gs),na(e,t,.15),na(e,t,-3.3),...o.map(([a,s])=>new q(a,0,s)),na(Ut,.995,-6.8),na(Ut,.995,-3.6),na(Ut,.995,.15),na(Ut,.995,Gs)]);return n.arcLengthDivisions=512,{path:n,length:n.getLength(),p:e}}const th=Q2(Ut),oh=Q2(eh),Os=new q,Xs=new q,ut=new q;function ah(e){return Array.from({length:Ga/12},(t,o)=>{const n=o*7%18;return{attendance:Ns(o),route:o%2?oh:th,offset:12*o+[0,-2,1,2,-1,0][o%6],duration:o%2?108:32,size:.9+.008*n,skin:.38+.033*n,hair:(.37+o*.618)%1,coat:e[(o*5+7)%e.length],angles:new Float32Array(6),grip:new Float32Array(4)}})}function qr(e,t){const n=Math.min(.82,e);return .5*e+(t-.5)*(e-n+n*n/(2*.82))}function nh(e,t){const{path:o,length:n,p:a}=e.route,s=e.duration*bi,i=(n-.41)/(s-.82),r=s-t,l=t<s/2?qr(t,i):n-qr(r,i),f=Math.min(l,n-l),c=l<n/2?a:Ut,u=Gs-f;o.getPointAt(Ls(l/n),ut),o.getPointAt(Ls((l-.05)/n),Os),o.getPointAt(Ls((l+.05)/n),Xs);const h=-Math.sign(F1(c,l>n/2))*.435*(1-to(f/1.26));ut.x+=h*Math.cos(c.yaw),ut.z-=h*Math.sin(c.yaw);const d=.05*e.size*(1-to(Math.min(t,r)/.76)),p=l>n/2?-1:1;ut.x-=p*d*Math.sin(c.yaw),ut.z-=p*d*Math.cos(c.yaw);const m=to((f-1.6)/.49),g=D1(c)+.03+.039*to((u-1.06)/.15);e.y=g+(Q(ut.x,ut.z)-g)*m,e.walk=to(Math.min(t,r)/.76),e.phase=l/(1.27*e.size)%1,e.locked=f<3.3,e.ground=m,e.riding=!1,e.raise=0}function fc(e,t,o,n){const a=o?n:ti-n,s=Gs+.38*a,i=F1(t,o),r=.069-3.863*Math.min(20,a)/20;e.riding=a<=ti,e.locked=!0,e.ground=0,e.walk=0,e.phase=.265,e.y=D1(t)+r;let l=s;const f=-Math.sign(i)*.435;let c=i+f,u=t.yaw+(o?Math.PI:0);if(!e.riding){const m=(a-ti)*bi,g=t===Ut?11.55:14.15,y=qr(m,1.21),v=to((y+cc-g-1.92)/1.52);if(c=(i+f*(1-to(y/1.55)))*(1-v),l=cc+y,l>g+3.46)return!1;u+=Math.atan2(Math.sign(i)*v*1.35,1),e.walk=to(m/.78),e.phase=(1+(o?y:-y)/(1.27*e.size)%1)%1}if(e.riding){const m=t===Ut?1:-1,g=o?.085:.146,y=-.978+.055+(5.508-s-(o?1:-1)*(g-.05*e.size))*.5;e.grip[0]=m*to((a-.25)/1.47)*to((19.92-a)/1.47),e.grip[1]=m*((t===Ut?.846:.876)-.435)/e.size,e.grip[2]=(y+.034-r)/e.size,e.grip[3]=g/e.size}const h=Math.sin(u),d=Math.cos(u),p=.05*e.size*(1-e.walk);return ut.set(t.x+c*Math.cos(t.yaw)-l*Math.sin(t.yaw)-h*p,0,t.z-c*Math.sin(t.yaw)-l*Math.cos(t.yaw)-d*p),Os.copy(ut),Xs.set(ut.x+h,0,ut.z+d),e.raise=e.y-Q(ut.x,ut.z),!0}function ih(e,t){e.grip[0]=0;let n=((t/bi-e.offset)%Ga+Ga)%Ga;n>Ga/3&&(n-=Ga);const a=n+e.duration+ti;if(n>=0){if(!fc(e,Ut,!0,n))return!1}else if(a<=ti){if(!fc(e,e.route.p,!1,a))return!1}else nh(e,(n+e.duration)*bi);const s=t-e.time;e.dt=s>0&&s<.2?s:0,e.time=t,e.dir=Math.atan2(Xs.x-Os.x,Xs.z-Os.z),e.dx=Math.sin(e.dir),e.dz=Math.cos(e.dir);const i=.5+.76*e.walk;return e.vx=e.dx*i,e.vz=e.dz*i,e.ax=ut.x,e.az=ut.z,(!e.dt||e.locked)&&(e.px=e.ax,e.pz=e.az,e.lean=0),e.avoidX=e.avoidZ=0,!0}function sh(e){if(!e.riding)return;const t=e.px<140?0:1,o=yn[t],n=L1[t],a=n.occupants.value;if(a>=5)return;n.occupants.value++;const s=e.px-o.x,i=e.pz-o.z,r=Math.cos(o.yaw),l=Math.sin(o.yaw),f=n.riders.value;f[4*a]=s*r-i*l,f[4*a+1]=e.y-D1(o),f[4*a+2]=s*l+i*r,f[4*a+3]=e.size,n.coats.value.set(e.coat,a*3)}function rh(e){for(const t of L1)t.occupants.value=0;Y2.value=e/bi%1}const J2=[[1450,57,-55,66],[1527,59,-48,71],[1556,50,-39,85],[1561,32,-32,111],[1574,49,-37,122],[1590,60,-53,121],[1604,65,-68,125],[1618,73,-77,123,2],[1627,75,-80,120,17],[1636,78,-82,119,28],[1648,80,-83,120,20,2],[1665,80,-83,120,11,8],[1676,80,-82,123,4,3],[1684,81,-81,125,1],[1702,81,-79,123],[1729,79,-74,119],[1750,74,-64,108],[1773,54,-44,87],[1787,30,-15,58],[1790,1,22,24]],dc=[0,5,10,15,23,32,44,58,74,90,116,146,180],Oa=[...dc,...dc.slice(1,-1).reverse().map(e=>360-e)];function ef([e,t,o,n,a=0,s=0],i){const r=i*Math.PI/180,l=Math.sin(r)*t,f=Math.cos(r),c=(n+o)/2+(n-o)/2*(f>0?Math.pow(f,.67):f),u=Math.abs(l),h=f<0?0:a*Math.exp(-((u/12)**2))-s*Math.exp(-(((u-32)/16)**2));return[l,e,c+h]}const rn=J2.map(e=>Oa.map(t=>ef(e,t)));function lh(e,t){const o=rn.findIndex(i=>i[0][1]>=t);function n(i){const r=i.findIndex(h=>h[0]>=Math.abs(e));if(!r)return i[0][2];const[l,,f]=i[r-1],[c,,u]=i[r];return f+(u-f)*(Math.abs(e)-l)/(c-l)}const a=rn[o-1],s=rn[o];return n(a)+(n(s)-n(a))*(t-a[0][1])/(s[0][1]-a[0][1])}function tf({oval:e,add:t,indexed:o=!1,comb:n=0}){function a(f,c,u=!1){const h=new se,d=[],p=c[0].length;for(let m=1;m<c.length;m++)for(let g=0;g<p-(u?0:1);g++){const y=m*p+g,v=m*p+(g+1)%p;d.push(y-p,v-p,y,y,v-p,v)}if(f===1||f===2){const m=(c.length-1)*p;for(let g=1;g<p-1;g++)d.push(m,m+g,m+g+1)}h.setAttribute("position",new Z(c.flat(2).map(m=>m*.001),3)),h.setIndex(d),h.computeVertexNormals(),t(o?h:h.toNonIndexed(),0,0,0,f)}a(1,rn,!0);function s(f,c,u=2){const h=d=>c.map(([p,m,g])=>[p,m+d*g,lh(p,m+d*g)+u]);a(f,[h(-1),h(1)])}for(const f of[-1,1]){t(new No(1,10,7).scale(.012,.031,.019).rotateX(-.14).toNonIndexed(),f*.079,1.644,.011,1),e(f*.087,1.645,.015,.008,.02,.012,13);const c=u=>f>0?u:u.map(([h,d,p])=>[-h,d,p]).reverse();s(14,c([[17,1664,.5],[25,1665,3],[32,1665,3.8],[39,1665,3],[47,1666,.4]])),s(11,c([[26,1665,1.4],[29,1665,3.9],[35,1665,3.9],[38,1665,1.4]]),3.7),s(12,c([[16,1679,1.5],[26,1682,2.4],[39,1683,2.1],[50,1680,1.1],[54,1676,.4]]),2.6),s(11,c([[6,1627,.5],[10,1627,1.5],[14,1627,.6]]),2.2)}s(13,[[-24,1604,.5],[-14,1603,3],[-5,1603,4],[0,1602,3],[5,1603,4],[14,1603,3],[24,1604,.5]]),s(11,[[-22,1604,.3],[0,1602,.88],[22,1604,.3]],3.3);const i=Oa.map(f=>{const c=Math.cos(f*Math.PI/180);return 1594+114*Math.max(0,Math.min(1,c+.47))+(c>.56?7*Math.sin(f*Math.PI/60):0)}),r=[0,.06,.22,.43,.62,.76,.86,.92,.963,1].map(f=>Oa.map((c,u)=>{const h=i[u]+f*(1797-i[u])+(1-f)*3.1*Math.sin(c*1.17),d=J2.findIndex(v=>v[0]>=Math.min(1789,h-7)),p=rn[d-1][u],m=rn[d][u],g=(Math.min(1789,h-7)-p[1])/(m[1]-p[1]),y=f===1?.06:f===0?1.013:1.101+.035*Math.sin(c*.12+f);return[(p[0]+g*(m[0]-p[0]))*y,h,20+(p[2]+g*(m[2]-p[2])-20)*y]}));if(r.unshift(r[0].map(([f,c,u])=>[.88*f,c-1,20+.85*(u-20)])),n)for(let f=0;f<r.length;f++){const c=r[f],u=[];for(let h=0;h<c.length;h++){const d=c[h],p=c[(h+1)%c.length],m=Oa[h]<44||Oa[h]>=316?2:1;for(let g=0;g<m;g++){const[y,v,x]=d.map((A,_)=>A+(p[_]-A)*g/m),w=De.smoothstep(x,24,103),b=De.smoothstep(v,1710,1797),z=y*n-32+17*b,S=Math.sin(.44*z+2.7*b),P=w*(1-b)*De.smoothstep(f,0,2),k=w*Math.sin(b*Math.PI),M=w*(1-De.smoothstep(f,1,5));u.push([y-n*9*k,v+M*(8+3*S+6*Math.cos(y*.063))+(z<0?9:2)*k+2*S*w*b,x+P*(3*S-6*Math.exp(-((z/6)**2)))+3*k])}}r[f]=u}if(a(2,r,!0),o){const f=[];for(const[c,u,h,d,p]of[[1478,85,111,12,1],[1490,96,123,10,1],[1513,109,128,12,.98],[1554,104,128,9,.82],[1633,94,114,15,.53],[1683,92,110,18,.29],[1722,82,100,21,.06],[1750,63,79,21,0]]){const m=[];for(let g=0;g<=26;g++){const y=1.01+4.263*g/26+.057*p*Math.sin(c*.049+g*.45),v=1+p*(.031*Math.sin(g*3.1)+.022*Math.cos(g*1.7));m.push([v*u*Math.sin(y),c+p*(11*Math.cos(g*1.75)+6*Math.sin(g)),d+v*h*Math.cos(y)-p*19])}f.push(m)}a(15,f),a(15,f.map(c=>c.map(([u,h,d])=>[.89*u,h,.87*d]).reverse())),a(15,[f[0].map(([c,u,h])=>[c*.89,u,h*.87]),f[0]]);for(const c of[0,26]){const u=f.map(d=>d[c]),h=u.map(([d,p,m])=>[.89*d,p,.87*m]);a(15,c?[h,u]:[u,h])}for(const c of[-1,1]){const u=[];for(let d=0;d<24;d++){const p=2*Math.PI*d/24,m=y=>Math.sign(y)*Math.pow(Math.abs(y),.74),g=.036+.026*m(Math.cos(p));u.push(new q(c*g,1.664+.018*m(Math.sin(p)),.14-.012*(g/.062)**2))}const h=new an(u,!0);t(new ei(h,24,.00167,5,!0),0,0,0,17),t(new ei(new an([new q(.061*c,1.671,.128),new q(.074*c,1.672,.122),new q(.084*c,1.677,.026),new q(.082*c,1.667,-.01)]),7,.0019,5),0,0,0,17)}t(new ei(new an([new q(-.011,1.67,.139),new q(0,1.674,.142),new q(.011,1.67,.139)]),6,.0019,5),0,0,0,17)}a(16,[[1684,91,-90,132],[1687,96,-93,137],[1714,96,-94,135],[1718,88,-84,127]].map(f=>Oa.map(c=>ef(f,c))),!0)}const ch=`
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
`;function fh({rings:e,add:t}){function o(a,s,i,r,l=1,f=1){const c=new an(s.map(([h,d,p])=>new q(h/l,d,p/f))),u=new ei(c,i,r,6);u.scale(l,1,f),t(u,0,0,0,a)}function n(a,s,i,r,l,f,c,u=0){const h=new ce(l,f,c).rotateZ(u);t(h,s,i,r,a)}for(const a of[-1,1])o(20,[[.109*a,1.355,-.174],[.116*a,1.437,-.104],[.123*a,1.498,-.031],[.128*a,1.485,.048],[.127*a,1.405,.128],[.132*a,1.306,.127],[.145*a,1.217,.1],[.166*a,1.147,.052],[.176*a,1.112,-.013],[.12*a,1.084,-.151]],11,.014,2.1),n(21,.133*a,1.298,.136,.049,.022,.014,-a*.09),o(22,[[.077*a,1.132,.101],[.092*a,1.11,.117],[.134*a,1.014,.115],[.156*a,.97,.076]],4,.009,1.5),o(23,[[.063*a,1.468,.105],[.056*a,1.431,.149],[.057*a,1.38,.164],[.051*a,1.327+.022*a,.163]],4,.0038),n(24,.051*a,1.323+.022*a,.163,.008,.021,.008),o(25,[[.086*a,1.479,.064],[.092*a,1.431,.122],[.071*a,1.355,.159],[.038*a,1.282,.157],[.012*a,1.196,.13]],5,.014,2.15,.84);e(26,0,0,-.106,[[1.239,0,0],[1.28,.101,.079,-.027],[1.36,.147,.093,-.035],[1.433,.16,.105,-.018],[1.461,.149,.097,-.015],[1.495,.136,.091],[1.526,.109,.071,.016],[1.51,.072,.036,.034],[1.464,0,0,.026]],12),e(27,0,0,-.234,[[1.047,0,0],[1.056,.113,.039],[1.085,.134,.05],[1.194,.131,.054],[1.222,.117,.037],[1.232,0,0]],10),o(28,[[-.122,1.172,-.246],[-.106,1.205,-.269],[0,1.211,-.284],[.106,1.205,-.269],[.122,1.172,-.246]],8,.005),o(28,[[-.054,1.396,-.166],[-.039,1.456,-.177],[.039,1.456,-.177],[.054,1.396,-.166]],6,.009),n(29,-.081,1.188,-.279,.012,.043,.012,-.15),n(30,0,1.314,-.259,.062,.032,.012),n(31,.003,1.382,.157,.012,.037,.016,.16);for(const a of[1.174,1.076,.978,.88])n(32,.034,a,a>1?.134:.149,.016,.016,.015)}const dh=`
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
`,hh=`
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
`,as=.441,_n=.411,Ua=.53,Hs=1.27,uh=Math.PI*2,of=e=>Math.max(0,Math.min(1,e));function Bo(e){const t=of(e);return t*t*(3-2*t)}function ph(e){const t=e.phase%1,o=e.walk,a=-.008-.046*(.5+.5*Math.cos(uh*2*(t-.022)))*o;e.lift=a;for(let s=0;s<2;s++){const i=(t+.5*s)%1;let r,l,f;if(i<=Ua)r=(Ua*.5-i)*Hs,f=-.175*(1-Bo(i/.115))+.43*Bo((i-.395)/.135),l=0;else{const y=(i-Ua)/(1-Ua);r=Hs*(Bo(y)-y*(1-Ua)-Ua/2),f=.43+.29*Math.sin(Math.PI*y)-.605*Bo(y/.86),l=.075*Math.sin(Math.PI*y)**2}r*=o,f*=o;const c=f>0?.2:-.099,u=.078*Math.cos(f)+.018+c*Math.sin(f)+l*o,h=.948+a-u,d=r*r+h*h,p=Math.acos(Math.max(-1,Math.min(1,(d-as*as-_n*_n)/(2*as*_n)))),m=-Math.atan2(r,h)-Math.atan2(_n*Math.sin(p),as+_n*Math.cos(p)),g=s*3;e.angles[g]=m,e.angles[g+1]=p,e.angles[g+2]=f-p-m}}function mh(e,t){const o=(e.start+t*e.speed)%(e.length*2),n=o<e.length?1:-1,a=Math.min(o,e.length*2-o),s=Math.min(a,e.length-a),i=a+(a<e.length*.5?-1:1)*s*(1-of(s/.66))**2,r=t-e.time;e.dt=r>0&&r<.2?r:0,e.time=t,e.dir=e.yaw+(n<0?Math.PI:0)+n*(i>e.length*.5?1:-1)*(1-Bo(s/.83))*Math.PI*.5,e.walk=Bo(s/.68),e.vx=n*e.dx*e.speed,e.vz=n*e.dz*e.speed,e.ax=e.x+e.dx*i+e.dz*e.offset,e.az=e.z+e.dz*i-e.dx*e.offset,e.dt||(e.px=e.ax,e.pz=e.az,e.phase=(e.start+t*e.speed)/(Hs*e.size)%1),e.avoidX=e.avoidZ=0}const ns=new Array(256*256).fill(null),Z0=[],hc=(e,t)=>e&255|(t&255)<<8;function vh(e,t){if(Math.abs(e.raise-t.raise)>.38)return;const o=e.ax-t.ax,n=e.az-t.az;if(Math.abs(o)>3.8||Math.abs(n)>3.8)return;const a=e.vx-t.vx,s=e.vz-t.vz,i=-(o*a+n*s)/(a*a+s*s+.001),r=Math.max(0,Math.min(1.02,i)),l=o+r*a,f=n+r*s,c=Math.hypot(l,f);if(c>.96)return;const u=Math.hypot(a,s),h=u>.08?1/u:0,d=l*s-f*a<-.015?-1:1,p=h?s*h*d:e.dz,m=h?-a*h*d:-e.dx,g=.52*(.96-c)*(1-Bo((i-.4)/.76))*(i<0?1-Bo(-i/.64):1);e.locked&&t.locked||(e.avoidX+=p*g,e.avoidZ+=m*g,t.avoidX-=p*g,t.avoidZ-=m*g)}function gh(e,t){const o=e.px-t.px,n=e.pz-t.pz,a=.337*(e.size+t.size),s=o*o+n*n;if(s>=a*a||Math.abs(e.raise-t.raise)>.38)return;const i=Math.sqrt(s);if(e.locked&&t.locked)return;const r=(a-i)*(e.locked||t.locked?1:.5),l=(i>1e-4?o/i:e.dz)*r,f=(i>1e-4?n/i:-e.dx)*r;e.locked||(e.px+=l,e.pz+=f),t.locked||(t.px-=l,t.pz-=f)}const is=[],K0=[];function xh(e){Z0.length=0,is.length=K0.length=0;for(const t of e){const o=Math.floor(t.ax/4),n=Math.floor(t.az/4),a=hc(o,n);for(let s=-1;s<=1;s++)for(let i=-1;i<=1;i++)for(let r=ns[hc(o+i,n+s)];r;r=r.next)vh(t,r),Math.abs(t.ax-r.ax)<2.5&&Math.abs(t.az-r.az)<2.5&&(is.push(t),K0.push(r));t.next=ns[a],t.next||Z0.push(a),ns[a]=t}for(const t of Z0)ns[t]=null;for(const t of e){const o=t.dt?1-Math.exp(-t.dt*6.4):1,n=Math.min(1,.75/(Math.hypot(t.avoidX,t.avoidZ)||1));t.lastX=t.px,t.lastZ=t.pz,t.locked||(t.px=t.ax+(t.px-(t.lastAx??t.ax))*(1-o)+t.avoidX*o*n,t.pz=t.az+(t.pz-(t.lastAz??t.az))*(1-o)+t.avoidZ*o*n),t.lastAx=t.ax,t.lastAz=t.az}for(let t=0;t<4;t++)for(let o=0;o<is.length;o++)gh(is[o],K0[o]);for(const t of e){if(t.next=null,t.shelters&&G5(t),t.dt&&!t.locked){const o=t.px-t.lastX,n=t.pz-t.lastZ,a=Math.hypot(o,n);t.route||(t.phase=(t.phase+Math.min(a,2*t.dt)/(Hs*t.size))%1);const s=Math.atan2(o,n)-t.dir,i=Math.max(-.56,Math.min(.56,Math.atan2(Math.sin(s),Math.cos(s))));t.lean+=(i*t.walk-t.lean)*(1-Math.exp(-t.dt*7))}else t.lean=0;t.seated?W5(t):ph(t)}}const Ma=460;function af(e=!1){const t=[];function o(s,i,r,l,f,c=0){s.translate(i,r,l),s.deleteAttribute("uv");const u=new Float32Array(s.attributes.position.count*2);for(let h=0;h<u.length;h+=2)u[h]=f,u[h+1]=c;if(s.setAttribute("joint",new ke(u,2)),e&&!s.index){const h=new Uint16Array(s.attributes.position.count);for(let d=0;d<h.length;d++)h[d]=d;s.setIndex(new ke(h,1))}t.push(s)}function n(s,i,r,l,f,c,u,h=0){o(new nd(1,0).scale(l,f,c),s,i,r,u,h)}function a(s,i,r,l,f,c,u,h=0,d=1){o(new ae(l,f,c,7).scale(d,1,1).toNonIndexed(),s,i,r,u,h)}if(e){let s=function(i,r,l,f,c,u=10){const h=[],d=[];for(const[m,g,y,v=0]of c)for(let x=0;x<u;x++){const w=x/u*Math.PI*2,b=i===7?Math.max(0,m-1.355):0,z=i===10?.014*Math.sin(w*2+m*24)+.013*Math.sin(w):0;if(h.push(l+g*Math.sin(w)-r*b*.45,m+z,f+v+y*Math.cos(w)),h.length<=u*3)continue;const S=h.length/3-1,P=x===u-1?S-u+1:S+1;d.push(S-u,P-u,S,S,P-u,P)}const p=new se;p.setAttribute("position",new Z(h,3)),p.setIndex(d),p.computeVertexNormals(),o(p,0,0,0,i,r)};s(0,0,0,0,[[.85,0,0],[.86,.203,.151],[.894,.206,.149],[.91,.198,.143],[.97,.201,.147],[1.118,.171,.128],[1.24,.185,.141,.007],[1.34,.194,.148,.014],[1.414,.222,.131,.013],[1.47,.178,.098],[1.505,.094,.084],[1.51,0,0]],14),tf({oval:n,add:o,indexed:!0}),fh({rings:s,add:o}),o(new ce(.074,.011,.147).rotateX(.84).toNonIndexed(),.192,.845,.083,40,1),o(new ce(.063,.002,.131).rotateX(.84).toNonIndexed(),.192,.852,.088,41,1),s(10,0,0,0,[[1.405,.137,.108],[1.464,.122,.136],[1.512,.119,.134],[1.551,.105,.117],[1.559,.085,.087],[1.526,.048,.049]],12),s(3,0,0,-.165,[[.998,0,0],[1.025,.138,.086],[1.091,.15,.094],[1.242,.161,.103],[1.37,.144,.08],[1.41,.09,.064],[1.427,0,0]]);for(const i of[-1,1])s(4,i,i*.091,0,[[.46,.057,.06],[.504,.07,.08],[.567,.07,.081],[.712,.082,.099],[.86,.1,.127],[.954,.106,.119],[.99,0,0]]),s(5,i,i*.091,0,[[.089,.057,.068],[.138,.061,.071],[.155,.054,.062],[.264,.062,.07,-.009],[.35,.067,.08,-.013],[.418,.06,.073],[.51,.068,.079],[.54,.065,.068]]),s(6,i,i*.091,0,[[.016,0,0,.051],[.018,.073,.15,.051],[.045,.075,.151,.051],[.074,.071,.147,.05],[.121,.064,.096,.004],[.149,.058,.079],[.16,0,0]]),s(7,i,i*.209,0,[[1.107,.046,.048],[1.144,.063,.071],[1.176,.068,.078],[1.199,.071,.084],[1.213,.068,.081],[1.234,.073,.085],[1.346,.078,.092],[1.393,.077,.086],[1.422,.068,.079],[1.442,.051,.062],[1.463,.028,.04],[1.472,0,0]]),s(8,i,i*.213,0,[[.886,.039,.045],[.914,.049,.048],[.93,.05,.058],[.942,.048,.057],[1.031,.057,.067],[1.132,.066,.079],[1.188,.056,.067]]),s(9,i,i*.213,.012,[[.776,0,0,.002],[.79,.019,.027,.002],[.826,.027,.043,.007],[.86,.029,.045,.009],[.887,.024,.032],[.91,.026,.031],[.923,0,0]],8),n(i*.194,.842,.052,.016,.034,.016,9,i);return qt(t)}a(0,1.18,0,.151,.146,.59,0,0,1.52),n(0,1.446,0,.267,.119,.162,0),a(0,1.55,0,.072,.077,.14,1),n(0,1.671,.022,.121,.155,.14,1),n(0,1.732,-.005,.129,.117,.146,2),n(0,1.666,.145,.024,.035,.032,1),n(0,1.23,-.163,.184,.259,.1,3);for(const s of[-1,1])a(.099*s,.719,0,.105,.078,.467,4,s),a(.099*s,.305,0,.078,.052,.456,5,s),n(.099*s,.079,.055,.083,.086,.165,6,s),a(.236*s,1.31,0,.083,.064,.315,7,s),a(.236*s,1.028,.028,.065,.054,.289,8,s),n(.236*s,.852,.045,.054,.081,.062,9,s);return qt(t)}const tn=[[.11,.16,.22],[.36,.34,.29],[.102,.106,.13],[.15,.235,.32],[.36,.22,.21],[.214,.22,.237],[.36,.45,.44],[.718,.32,.16],[.616,.594,.526],[.096,.28,.28],[.77,.57,.13],[.5,.12,.17]],nf=new tt(new Float32Array(Ma*4),4).setUsage(ot),sf={value:new It},rf=`
 uniform vec4 crowdExtent;
 float pedestrianCoverage(vec2 pos){
   return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
 }`,lf={crowdExtent:sf,daylight:$,...Li,...Ho,...pe},cf=new J({uniforms:{...lf,...en},vertexShader:`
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
   ${X5}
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
   ${ch}
   if(kind==9.)pigment=skin;
   if(device){
     if(!checking){gl_Position=vec4(2.,2.,2.,1.);return;}
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${dh}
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
 ${jr}
 ${hh}
 varying vec3 cloth;
 flat varying vec2 garment,identity; flat varying float waiting,eyeCoverage;
 uniform bool daylight;
 ${ye}
 ${z0}
${U2}
 ${we}
 ${rf}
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
 }`}),yh=new J({uniforms:lf,transparent:!0,depthWrite:!1,side:We,vertexShader:`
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
 ${ye}
 ${rf}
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
 }`}),E1=64,bo=new Pe(af(!0),cf,E1);bo.setColorAt(0,new Te);const ff=new tt(new Float32Array(E1*4),4).setUsage(ot);bo.geometry.setAttribute("gait",ff);bo.frustumCulled=!1;bo.count=0;const so=new Pe(af(),cf,Ma);so.setColorAt(0,new Te);so.geometry.setAttribute("gait",nf);so.instanceMatrix.setUsage(ot);for(const e of[so,bo]){e.geometry.setAttribute("grade",new tt(new Float32Array(e.instanceMatrix.count*2),2).setUsage(ot));for(const t of["legs","shoes","grip"])e.geometry.setAttribute(t,new tt(new Float32Array(e.instanceMatrix.count*4),4).setUsage(ot))}const oo=new Pe(new ve(2.4,2.4).rotateX(-Math.PI/2).translate(-.52,.012,-.42),yh,Ma);for(const[e,t]of[["legs",4],["pavement",3]])oo.geometry.setAttribute(e,new tt(new Float32Array(Ma*t),t).setUsage(ot));oo.instanceMatrix.setUsage(ot);so.frustumCulled=oo.frustumCulled=!1;so.count=oo.count=0;const ia=new ro,wh=new Te,Vr=new Map;function bh(e){e.add(so,bo,oo)}function df(e,t){if(!t){Vr.delete(e);return}let o=997+(e.x+26)*263+(e.y+23)*151;const n=()=>(o=o*16807%2147483647)/2147483647,a=[],s=o,i=t.length,r=e.key==="9327-4742";if(r){const l=new Float32Array(i+Il.length*6);l.set(t),l.set(Il.flat(),i),t=l}for(let l=0;l<t.length;l+=6){const[f,c,u,h,d,p]=t.subarray(l,l+6),m=Math.hypot(u-f,h-c),g=Math.atan2(u-f,h-c),y=Math.floor(m*d/24+n());for(let v=0;v<y;v++)a.push({attendance:Ns(s+a.length),market:l>=i,angles:new Float32Array(6),x:f+e.x*1216,z:c+e.y*1216,dx:(u-f)/m,dz:(h-c)/m,yaw:g,length:m,raise:p,start:n()*2*m,speed:.88+n()*.72,offset:(n()-.5)*(l>=i?.65:d>2?2.54:.85),size:.856+n()*.198,skin:Math.sqrt(n()),hair:n(),coat:tn[Math.floor(n()*tn.length)]})}if(r){for(const l of a)l.market||(l.crosses=y4(l));for(const l of ui)n()<.18||a.push({attendance:Ns(s+a.length),market:!0,seller:!0,locked:!0,walk:0,dx:0,dz:0,vx:0,vz:0,dt:0,px:l.x,pz:l.z,ax:l.x,az:l.z,x:l.x,z:l.z,length:0,raise:0,yaw:l.yaw+(l.front<0?Math.PI:0),phase:n(),angles:new Float32Array(6),size:.88+n()*.17,skin:Math.sqrt(n()),hair:n(),coat:tn[Math.floor(n()*tn.length)]})}Vr.set(e,a)}const St=[];function Mh(e,t,o,n,a,s=C2()){rh(n),St.length=0;let i=0,r=0,l=0;if(o<540){const f=Math.min(455,Math.max(245,o*1.65+60));sf.value.set(e,t,f,1-De.smoothstep(o,420,540));for(const[c,u]of Vr)if(!(Math.hypot((c.x+.5)*1216-e,(c.y+.5)*1216-t)>f+870)){if(c.concourse&&Math.abs(e-140)<f+65&&Math.abs(t-399)<f+14){c.riders??(c.riders=ah(tn));for(const h of c.riders)h.attendance>=s||ih(h,n)&&((h.ax-e)**2+(h.az-t)**2>f*f||(h.distance=(h.ax-a.x)**2+(h.az-a.z)**2,St.push(h)))}for(const h of u){if(h.attendance>=s||Math.abs(h.x-e)>f+h.length||Math.abs(h.z-t)>f+h.length||($.value?h.crosses:h.market))continue;h.seller?(h.dir=h.yaw+.38*Math.sin(n*.93+h.phase*42),h.avoidX=h.avoidZ=0):(mh(h,n),h.market||$5(h));const d=h.ax-e,p=h.az-t;if(d*d+p*p>f*f){h.time=void 0;continue}h.distance=(h.ax-a.x)**2+(h.az-a.z)**2,St.push(h)}}if(B5(St,tn,a,e,t,f,s),o<175&&St.some(c=>c.distance<72**2)&&H2(),St.sort((c,u)=>c.distance-u.distance),St.length>Ma){for(let c=Ma;c<St.length;c++)St[c].time=void 0;St.length=Ma}xh(St);for(const c of St){c.market&&!c.seller&&L2(c.px,c.pz)&&(c.px=c.ax,c.pz=c.az);const u=c.px,h=c.pz;c.riding&&sh(c);const d=c.ground??1,p=d===1?kn(u,h)+c.raise:c.y;ia.position.set(u,p+.002,h),ia.rotation.y=c.dir+c.lean,ia.scale.setScalar(c.size),ia.updateMatrix(),oo.setMatrixAt(i,ia.matrix);const m=r<E1&&jt(a.distanceTo(ia.position),52,c.detailed,7);c.detailed=m;const g=m?bo:so,y=m?r++:l++;g.setMatrixAt(y,ia.matrix),g.setColorAt(y,wh.setRGB(...c.coat)),(m?ff:nf).setXYZW(y,c.phase*Math.PI*2,c.walk,c.skin,c.hair);const v=c.grip;g.geometry.attributes.grip.setXYZW(y,(v==null?void 0:v[0])??0,(v==null?void 0:v[1])??0,(v==null?void 0:v[2])??0,(v==null?void 0:v[3])??0);const x=c.angles;oo.geometry.attributes.legs.setXYZW(i,x[0],x[1],x[3],x[4]);const w=kn(u+.5,h)-kn(u-.5,h),b=kn(u,h+.5)-kn(u,h-.5);oo.geometry.attributes.pavement.setXYZ(i,w*d,b*d,c.lift),g.geometry.attributes.grade.setXY(y,w*d,b*d),g.geometry.attributes.legs.setXYZW(y,x[0],x[1],x[3],x[4]),g.geometry.attributes.shoes.setXYZW(y,x[2],x[5],c.lift,n*.76),i++}}so.count=l,bo.count=r,oo.count=i;for(const f of[so,bo,oo])if(f.count)for(const c of[f.instanceMatrix,f.instanceColor,f.geometry.attributes.gait,f.geometry.attributes.grade,f.geometry.attributes.legs,f.geometry.attributes.shoes,f.geometry.attributes.grip,f.geometry.attributes.pavement])c&&(c.clearUpdateRanges(),c.addUpdateRange(0,f.count*c.itemSize),c.needsUpdate=!0);return St}const Xa={guideSheet:{value:null},guideSlots:{value:new It(-1,-1,-1,-1)}};let ja,uc=!1,Q0,Ln="",ss=null,pc=1/0,mc=1/0;function zh(e,t,[,,,o,n,a,s],i){const r=o&1?"#007957":"#0078b6",l="#09264a";e.save(),e.translate(512*(t%2),512*(t>>1));function f(m,g,y,v,x){e.fillStyle=x,e.fillRect(m,g,y,v)}function c(m,g,y,v,x,w,b=!1){e.font=(b?"bold ":"")+v+"px Arial",e.fillStyle=x,e.fillText(m,g,y,w)}f(0,0,512,512,"#f7f8f4"),f(0,0,344,60,r),c("HSL",13,41,33,"white",124,!0),c(n,220,40,28,"white",109,!0),c(a,16,104,33,l,307,!0),f(15,119,311,2,r),c("Linjat / Linjer",16,145,17,l,300,!0);const u=i!=null&&i.length?i:s.split(" ").map(m=>[m,""]);let h=171;for(const[m,g]of u)c(m,16,h,21,r,62,!0),c(g,86,h,17,l,238,!0),h+=25;const[d,,...p]=u[0];if(p.length&&h<379){f(15,h,311,2,"#b7c8ce"),c(d+"   Seuraavat pysäkit / Följande hållplatser",16,h+25,15,l,309,!0),h+=51;const m=Math.min(p.length,Math.floor((478-h)/26)+1);f(24,h-6,4,(m-1)*26,r);for(const g of p.slice(0,m))e.beginPath(),e.arc(26,h-6,5,0,Math.PI*2),e.fillStyle=r,e.fill(),c(g,43,h,17,l,273),h+=26}f(0,483,344,29,"#dde8ef"),c("HSL   /   HRT                                    12.2026",17,503,14,l,303),e.translate(362,510),e.rotate(-Math.PI/2),f(0,0,508,82,"#fafbf9"),f(0,0,123,82,r),c(n,9,38,33,"white",105,!0),c("HSL   HRT",11,66,19,"white",99,!0),c(a,138,39,35,l,353,!0),c(s,140,71,26,r,352,!0),e.restore()}function vc(e,t,o,n,a=e){if(n>83||!e.length){Ln&&(Ln=ss=null,Xa.guideSlots.value.set(-1,-1,-1,-1));return}if(uc||(uc=!0,_e("/stop-boards.json").then(r=>r.json()).then(r=>{ja=r,ss=null}).catch(()=>console.warn("Using local stop labels"))),ss===e&&Math.hypot(pc-t,mc-o)<10)return;ss=e,pc=t,mc=o;const s=[];for(let r=0;r<e.length;r++){const l=e[r];l[3]&2&&Math.hypot(t-l[7],o-l[8])<62&&s.push(r)}s.sort((r,l)=>Math.hypot(t-e[r][7],o-e[r][8])-Math.hypot(t-e[l][7],o-e[l][8])),s.splice(4);const i=+!!ja+":"+s.map(r=>a.indexOf(e[r])+":"+e[r][4]).join();if(Ln!==i&&(Ln=i,Xa.guideSlots.value.set(-1,-1,-1,-1),!!s.length)){if(!Q0){const r=document.createElement("canvas");r.width=r.height=1024,Q0=r.getContext("2d",{alpha:!1});const l=new Nt(r);l.anisotropy=4,Xa.guideSheet.value=l}xt().then(()=>{var r;if(i===Ln){for(const[l,f]of s.entries()){const c=e[f],u=(r=ja==null?void 0:ja.boards[c[4]])==null?void 0:r.map(h=>h.map(d=>ja.words[d]));zh(Q0,l,c,u),Xa.guideSlots.value.setComponent(l,a.indexOf(c))}Xa.guideSheet.value.needsUpdate=!0}})}}const Nr=new Ht(new Uint8Array([128,128,128,255]),1,1);Nr.needsUpdate=!0;const R1={slabMap:{value:Nr},asphaltMap:{value:Nr}};let gc=!1;function kh(e){if(gc||e>540)return;gc=!0;const t=Ze();for(const[o,n]of Object.entries(R1)){const a="/paving/"+o.replace("Map",t?"-512":"")+".webp";Qo(a,!0,s=>{s.wrapS=s.wrapT=wo,n.value=s},t?2:8)}}const U1=`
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
`,Sh=`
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
`,j1=new Ht(new Uint8Array(4),1,1);j1.needsUpdate=!0;const q1=()=>({value:j1}),hf=`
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
`;let J0=0;function Ys(e){e!==j1&&(e.image.close(),e.dispose())}function Ah(e){var t;(t=e.orthoFetch)==null||t.abort(),Ys(e.ground.material.uniforms.aerial.value)}function Ph(e,t,o,n,a){if(!(e.x>=-2&&e.x<2&&e.y>=-2&&e.y<3||e.x>=1&&e.x<=2&&e.y>=2&&e.y<=3)||J0>=3||e.orthoFetch||e.noPhoto)return;const s=e.ground.material.uniforms.aerial,i=Math.hypot((e.x+.5)*1216-t,(e.y+.5)*1216-o),r=Math.max(Math.abs((e.x+.5)*1216-t),Math.abs((e.y+.5)*1216-o))-608,l=e.photoSize||0;let f=i>1750?512:1024;if(n<(l>1024?790:610)&&r<(l>1024?135:55)&&(f=!e.compact&&r<0?4096:2048,Math.abs(r)<20&&l===4096&&(f=4096)),e.compact&&(f=Math.min(f,2048)),l||(f=Math.min(f,1024)),l>f&&n>=610&&r<340&&M0()||l===f||f<1024&&l===1024&&i<1900)return;const c=e.orthoFetch=new AbortController,u=f>1024;J0++,_e("/ortho/"+(u?"":"low/")+e.key+".webp",{signal:AbortSignal.any([c.signal,AbortSignal.timeout(14e3)])}).then(h=>{if(!h.ok)throw Error(h.status);return h.blob()}).then(h=>So(h,{imageOrientation:"flipY",premultiplyAlpha:"none",resizeWidth:Math.min(f,Math.abs(e.x+.5)+Math.abs(e.y+.5)===1?4096:3072),resizeQuality:"high"})).then(async h=>{if(await xt(),c.signal.aborted){h.close();return}const d=new zt(h);if(d.anisotropy=4,d.needsUpdate=!0,a&&h.width>=2048)try{await uf(a,d,c.signal)}catch(p){throw Ys(d),p}Ys(s.value),s.value=d,e.photoSize=f}).catch(h=>{c.signal.aborted||(e.noPhoto=!0,console.warn("Ground imagery unavailable",e.key,h))}).finally(()=>{J0--,e.orthoFetch=null})}async function uf(e,t,o){const n=t.image,a=new zt(n),s=new id,i=new io,r=Math.max(1,Math.floor(1048576/n.width));t.flipY=!1,t.source.dataReady=!1,t.mipmapsAutoUpdate=!1,e.initTexture(t);for(let l=0;l<n.height;l+=r){await xt(),o.throwIfAborted();const f=Math.min(n.height,l+r);s.min.set(0,l),s.max.set(n.width,f),i.set(0,l),t.mipmapsAutoUpdate=f===n.height,e.copyTextureToTexture(a,t,s,i)}t.source.dataReady=!0}async function pf(e,t,o,n){let a=!1;try{return await uf(e,t,o),a=!o.aborted&&n(),a}catch(s){if(!o.aborted)throw s}finally{a||Ys(t)}return!1}const Br=new Uint8Array(256*256);let er=574;for(let e=0;e<Br.length;e++)er=er*16807%2147483647,Br[e]=er>>>23;const Aa=new Ht(Br,256,256,vn);Aa.wrapS=Aa.wrapT=wo;Aa.minFilter=gn;Aa.magFilter=Mt;Aa.generateMipmaps=!0;Aa.needsUpdate=!0;const Fi=new J({uniforms:{daylight:$,...pe,aerial:q1(),grain:{value:Aa},hands:{value:new It}},vertexShader:`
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
    }`}),Ch=Fi.uniforms.hands,mf=Fi.uniforms.grain,Th=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});let xc=-1;function oi(){const e=Date.now();if(xc===Math.floor(e/6e4))return;xc=Math.floor(e/6e4);const[t,o]=Th.format(e).split(":").map(Number),n=(t+o/60)*Math.PI/6,a=o*Math.PI/30;Fi.uniforms.hands.value.set(Math.sin(n),Math.cos(n),Math.sin(a),Math.cos(a))}const Ce=[14538181],Oe=[16775661],Wt=[12037533],sa=[4352348,1],Ft=[2578009,1],qa=[16763749,1],Va=[12288104,2],Fn=[9987415,2],rs=[5068378,3],_o=[3423040],yc=[16777215,4],wc=[5408637,10],nt=[6395785,1],ra=[3365717,1],vf=[],gf=[];function xf(e=[],t=q1()){Fi.uniforms.aerial=t,vf.forEach((o,n)=>o.visible=!(e[n]>25)),gf.forEach((o,n)=>o.visible=e[n]>25)}function Ih(e){const t=[];function o(C,T,L,I,[F,E=0],V=0){const U=new Te(F).convertLinearToSRGB(),R=new Float32Array(C.attributes.position.count*4);for(let B=0;B<R.length;B+=4)U.toArray(R,B),R[B+3]=E;C.setAttribute("finish",new ke(R,4)),C.rotateY(V),C.translate(T,L,I),t.push(C)}function n(C,T,L=!1){const I=new be(qt(t),Fi);return I.rotation.y=.055,I.position.set(C,L?0:Q(C,T),T),I.layers.enable(1),e.add(I),I.visible=!L,(L?gf:vf).push(I),t.length=0,I}function a(C,T,L,I,F,E,V,U=0){o(new ce(I,F,E),C,T,L,V,U)}function s(C,T,L,I,F,E,V=I,U=12){o(new ae(V,I,F,U),C,T,L,E)}function i(C){for(let T=0;T<4;T++){let E=function(V,U,R,B,N,H,te){a(R*I+V*F,U,R*F-V*I,B,N,H,te,L)};const L=T*Math.PI/2,I=Math.sin(L),F=Math.cos(L);C(E,L,I,F)}}a(0,14,0,23,28,23,Ce),a(0,28.15,0,23.5,.5,23.5,sa),i((C,T,L,I)=>{C(0,10,18,22.8,20,13.2,Ce),C(0,9.3,24.64,21.8,15.2,.22,Wt),C(0,5.3,24.8,5.6,8.2,.45,Oe),C(0,5,25,4.4,7.6,.38,_o),C(0,5,25.25,.12,7.6,.18,Ft),C(0,9.7,24.95,6.4,.51,.84,Ce),C(0,.63,22,25.7,1.3,18,Wt);for(let V=-10;V<=10;V+=4){const U=L*28+I*V,R=I*28-L*V;s(U,1.68,R,1.15,.88,Ce),s(U,9.18,R,.93,14.4,Oe,.75,16),s(U,16.3,R,.79,1,Oe,1.19),C(V,16.84,28,2.4,.34,2.4,Ce)}C(0,18.55,21,24,3.3,17.4,Ce),C(0,17.32,21,24.6,.48,17.7,Oe),C(0,19.74,21,24.65,.3,17.95,Wt),C(0,20.18,21,25,.64,18.3,Oe);const F=new sd;F.moveTo(-12.4,0),F.lineTo(12.4,0),F.lineTo(0,4.55),F.closePath();const E=new rd(F,{depth:18.4,bevelEnabled:!1});E.setIndex(Array.from({length:E.attributes.position.count},(V,U)=>U)),o(E,11.45*L,20.46,11.45*I,Ce,T);for(const V of[-1,1]){const U=V*6.2,R=-V*Math.atan(4.55/12.4);o(new ce(13.71,.36,18.82).rotateZ(R),20.77*L+U*I,22.91,20.77*I-U*L,sa,T),o(new ce(13.62,.45,.42).rotateZ(R),30.08*L+U*I,22.61,30.08*I-U*L,Oe,T)}});for(let C=0;C<20;C++)a(0,.62-C*.032,31.25+C*.61,37,1.32-C*.064,.63,Ce);function r(C,T,L,I){s(C,L,T,I*1.04,.68,Oe,I*1.08,32),s(C,L+.55,T,I*1.08,.46,Ft,I,32);const F=new No(I,64,16,0,Math.PI*2,0,Math.PI/2),E=F.attributes.position;for(let U=0;U<E.count;U++){const R=U%65%4===0?1.026:1;E.setXYZ(U,E.getX(U)*R,E.getY(U)*1.09,E.getZ(U)*R)}F.computeVertexNormals(),o(F,C,L+.7,T,[3759956,9]);const V=L+.7+I*1.09;s(C,V,T,I*.23,I*.33,Ft,I*.2),s(C,V+I*.27,T,I*.24,I*.23,sa,I*.04),s(C,V+I*.48,T,I*.023,I*.35,qa),a(C,V+I*.53,T,I*.26,I*.04,I*.043,qa)}s(0,30,0,8.35,4,Ce,8,32),s(0,31.85,0,8.74,.94,Oe,8.74,32),s(0,37,0,7.82,10,Wt,7.82,32);for(let C=0;C<16;C++){const T=C*Math.PI/8,L=T+Math.PI/16;s(Math.sin(T)*8.06,37,Math.cos(T)*8.06,.53,9.7,Oe,.43),a(Math.sin(L)*7.84,37,Math.cos(L)*7.84,1.76,6.6,.28,_o,L),a(Math.sin(L)*8,37,Math.cos(L)*8,1.34,6.1,.15,rs,L),a(Math.sin(L)*8.12,37,Math.cos(L)*8.12,.09,6.16,.13,Ce,L)}s(0,42.6,0,8.66,2.25,Ce,8.66,32),r(0,0,43.8,8.65);for(const C of[-13.7,13.7])for(const T of[-13,13]){a(C,14.5,T,7.6,29,7.6,Oe);for(const L of[Math.sign(C)*Math.PI/2,T<0?Math.PI:0]){const I=Math.sin(L),F=Math.cos(L);a(C+I*3.79,10.1,T+F*3.79,3.56,12.6,.2,Wt,L),a(C+I*3.92,10.1,T+F*3.92,2.45,10.9,.18,_o,L),a(C+I*4.01,10.1,T+F*4.01,2.06,10.47,.12,rs,L),a(C+I*4.09,10.1,T+F*4.09,.16,10.7,.15,Ce,L);for(const E of[6.9,10.1,13.3])a(C+I*4.08,E,T+F*4.08,2.14,.16,.15,Ce,L);a(C+I*3.86,24.7,T+F*3.86,3.1,4.65,.19,Wt,L),a(C+I*3.99,24.7,T+F*3.99,2.26,4.02,.14,_o,L);for(let E=0;E<6;E++)a(C+I*4.12,23.1+E*.62,T+F*4.12,2.4,.31,.29,Ft,L)}a(C,18.1,T,8,.66,8,Ce),a(C,28.8,T,8.1,.92,8.1,Ce),s(C,29.89,T,3.42,1.42,Wt,3.42,24),r(C,T,30.5,3.62)}n(731,437),a(0,18.5,0,9.8,37,9.8,Va),a(0,35.6,0,10.22,.62,10.22,Fn),a(0,36.16,0,10.56,.54,10.56,Ce),a(0,40.31,0,9.93,7.9,9.93,Ft),i((C,T,L,I)=>{for(let F=-1;F<=1;F++){C(F*1.74,24.66,4.9,1.33,16.72,.24,Fn),C(F*1.74,24.66,5.02,.92,16.04,.21,_o);for(let E=0;E<6;E++)C(F*1.74,17.98+E*2.7,5.14,.6,2.26,.11,rs)}for(const F of[-1,1])C(F*3.59,24.56,4.94,.97,21.62,.41,Va),C(F*4.47,40.26,4.98,.49,7.8,.26,sa);o(new ae(2.84,2.84,.19,48).rotateX(Math.PI/2),L*5.02,40.28,I*5.02,qa,T),o(new ae(2.71,2.71,.17,48).rotateX(Math.PI/2),L*5.14,40.28,I*5.14,_o,T),o(new li(2.53,48),L*5.27,40.28,I*5.27,wc,T)}),a(0,44.36,0,10.8,.51,10.8,sa);const l=new ae(3.43,7.49,4.8,4).rotateY(Math.PI/4);o(l,0,46.94,0,sa),a(0,49.43,0,5,.42,5,Ft),s(0,50.43,0,2.36,1.84,sa,1.86,16),s(0,51.72,0,2.05,.86,Ft,.54,16),s(0,52.64,0,.24,1.14,qa),n(190,362).onBeforeRender=oi;const f=730.96,c=437.06,u=.05274,h=Math.cos(u),d=Math.sin(u),p=(C,T)=>Q(f+h*C+d*T,c+h*T-d*C);function m(C,T,L,I,F,E,V=yc){const U=Math.sin(E),R=Math.cos(E),B=(N,H,te,Y)=>{const fe=new ae(N,N,H,48).rotateX(Math.PI/2);o(fe,C+U*(F+te),L,T+R*(F+te),Y,E)};B(I*1.1,.42,-.19,Ft),B(I*1.04,.12,.064,V===yc?qa:nt),o(new li(I,48),C+U*(F+.135),L,T+R*(F+.135),V,E)}s(0,46.6,0,8.77,1.03,Ce,8.53,48),s(0,47.41,0,8.54,.59,Oe,8.77,48);for(let C=0;C<16;C++){const T=C*Math.PI/8+Math.PI/16,L=Math.sin(T),I=Math.cos(T),F=L*8.46,E=I*8.46;s(F,48.09,E,.7,.84,Ce,.54),s(F,53.79,E,.53,10.69,Oe,.43),s(F,59.42,E,.43,.82,Oe,.72),a(F,59.91,E,1.45,.31,1.47,Ce,T);const V=T-Math.PI/16,U=(R,B,N,H,te,Y)=>a(Math.sin(V)*R,B,Math.cos(V)*R,N,H,te,Y,V);U(8.17,53.66,1.98,7.44,.38,Wt),U(8.37,53.72,1.57,6.95,.16,_o),U(8.47,53.72,1.38,6.73,.11,rs),U(8.56,53.72,.092,6.81,.12,Oe);for(const R of[51.83,53.72,55.61])U(8.56,R,1.42,.09,.11,Oe);U(8.31,50.02,2.24,.33,.79,Ce)}s(0,60.43,0,8.96,.89,Wt,8.96,48),s(0,61.78,0,8.76,1.93,Oe,8.76,48),s(0,62.93,0,8.99,.53,Ce,9.12,48),i((C,T)=>m(0,0,61.05,1.52,9.06,T)),r(0,0,63.41,8.41);for(let C=0;C<3;C++){const T=.3+C*.35,L=8.42*Math.cos(T),I=64.11+9.18*Math.sin(T);for(let F=0;F<16;F++){const E=(F+.5)*Math.PI/8;o(new No(.19,5,4),Math.sin(E)*L,I,Math.cos(E)*L,qa)}}for(const C of[-14.04,14.18])for(const T of[-14.16,14.16])s(C,49.94,T,2.98,.83,Oe,3.04,24),r(C,T,50.29,2.84);const g=[11182491],y=[11905181,5],v=[11380122,6],x=16.95;a(0,x-5,28.15,66,10,23.7,v);function w(C,T,L,I,F,E,V){const U=[],R=[],B=[],N=[],H=(F-E)/I;function te(fe,ne,ge,ue){for(const Me of[-C*.5,C*.5])U.push(Me,ne,fe),R.push(0,ue,1-ue),B.push(ge,0)}for(let fe=0;fe<I;fe++){const ne=U.length/3,ge=T+fe*L,ue=F-H*fe;te(ge,ue,0,1),te(ge+L,ue-H,H,1),te(ge+L,ue-H,H,0),te(ge+L,ue-H,0,0);for(const Me of[ne,ne+4])N.push(Me,Me+2,Me+1,Me+1,Me+2,Me+3);for(const Me of[-1,1]){const qe=U.length/3,Ee=Me*C*.5;U.push(Ee,ue,ge,Ee,E-1,ge,Ee,ue-H,ge+L,Ee,E-1,ge+L),B.push(0,1,0,1,H,1,0,1);for(let _t=0;_t<4;_t++)R.push(Me,0,0);Me>0?N.push(qe,qe+2,qe+1,qe+1,qe+2,qe+3):N.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}}const Y=new se;Y.setAttribute("position",new Z(U,3)),Y.setAttribute("normal",new Z(R,3)),Y.setAttribute("uv",new Z(B,2)),Y.setIndex(N),o(Y,0,0,0,[9735815,V]),V===7&&a(0,E-.5,T+L*I-.19,C-.01,1,.38,[9735815,2])}const b=p(0,57)+.1;w(23.38,28.79,.42,7,x+1.148,x,8),w(62.9,40,17/36,36,x,b,7);for(const C of[-1,1]){const T=C*43.62;a(T,11.86,47.16,24.24,10.1,14.8,v),a(T,13.41,54.64,24.29,6.94,.37,[10721423,2]),a(T,16.91,54.69,24.44,.36,.78,Ce);for(let L=0;L<9;L++){const I=C*(31.78+L*2.95);if(a(I,17.74,54.68,.37,1.42,.38,Ce),a(I,18.48,54.68,.5,.13,.53,Oe),a(I,17.22,54.68,.54,.24,.55,Wt),L<8)for(let F=1;F<8;F++){const E=I+C*F*2.95/8;a(E,17.82,54.67,.039,.84,.042,Ft)}L%4===0&&(s(I,18.64,54.68,.163,.22,Ft,.09),o(new No(.14,10,6),I,18.825,54.68,Ft))}for(const L of[17.42,18.23])a(T,L,54.67,23.86,.086,.093,Ft);o(new ce(.61,.49,Math.hypot(17,x-b)).rotateX(Math.atan2(x-b,17)),C*31.54,(x+b)/2+.24,48.5,Ce)}const z=new ve(111,55,74,37).rotateX(-Math.PI/2),S=z.attributes.position;for(let C=0;C<S.count;C++)S.setY(C,p(S.getX(C),S.getZ(C)+96.5)+.165);z.computeVertexNormals(),o(z,0,0,96.5,y);const P=p(0,97),k=[4085068,1],M=[9332054];s(0,P+.24,97,5.25,.78,Ce,5.25,32),s(0,P+.75,97,4.9,.35,Wt,4.48,32),a(0,P+1.35,97,5.4,.94,5.4,M),a(0,P+2.01,97,4.79,.46,4.79,g),a(0,P+3.83,97,2.83,3.48,2.83,M),a(0,P+5.68,97,3.16,.41,3.16,Fn),s(0,P+6.03,97,1.19,.4,k,1),s(0,P+7.61,97,.7,2.84,k,.47),o(new No(.35,10,7),0,P+9.32,97,k);for(const C of[-1,1])o(new ae(.19,.13,1.35,8).rotateZ(C*.56),C*.67,P+8.23,97,k);const A=n(f,c,!0);A.rotation.y=u,A.onBeforeRender=oi,i((C,T,L)=>{const I=Math.abs(L)>.5?4.02:4.27;C(0,39.1,I-.19,5.62,5.63,.43,ra);for(const F of[-1,1]){C(2.76*F,39.1,I+.087,.14,5.69,.195,nt),C(0,39.1+2.76*F,I+.087,5.42,.14,.195,nt),C(F*.52,35.28,I,.126,2.1,.19,nt),C(F*2.99,35.65,I-.16,1.67,2.52,.49,ra);for(let E=0;E<3;E++){const V=.71-.194*E,U=I+.134-.041*E;for(const R of[-1,1])C(F*2.99+R*V,35.46,U,.132,2.25-.341*E,.135,nt);C(F*2.99,36.57-.17*E,U,V*2,.124,.144,nt)}C(F*2.99,34.35,I+.021,1.84,.151,.486,nt),C(F*2.99,37.05,I-.134,1.59,.243,.677,nt),C(F*2.99,27.28,I-.263,1.71,13.97,.64,Va);for(const E of[-1,1])C(F*2.99+E*.738,27.28,I+.077,.144,13.97,.15,Fn);for(let E=0;E<3;E++){const V=2.91+E*.321;C(F*V,39.93,I-.18-E*.28,.335,5.67-E*.46,.46,E%2?ra:nt)}}C(0,27.31,I-.353,4.31,14.19,.816,[10318173,2]);for(const F of[-1,1])C(F*1.918,27.28,I+.135,.436,14.18,.203,Fn),C(F*.472,25.9,I+.126,.131,11.31,.174,Va),C(F*1.376,27.28,I+.099,.286,14.16,.131,Va);for(let F=-2;F<=2;F++)C(F*.277,33.16,I+.084,.112,2.44,.109,[5455157,2]),C(F*.277+.083,33.16,I+.151,.054,2.44,.117,Va);C(0,26.01,I+.065,.713,11.48,.065,[7492164,2]),C(0,34.41,I+.115,4.23,.151,.277,ra),C(0,35.29,I-.15,1.18,2.1,.298,ra),C(0,35.46,I+.06,1.04,.119,.149,nt),C(0,42.57,I-.22,6.42,.19,.52,nt),C(0,42.81,I-.32,6.1,.31,.52,ra),m(0,0,39.1,2.49,I+.19,T,wc)});const _=[[44.26,3.03],[44.66,3.01],[45.96,2.98],[47.54,2.94],[48.72,2.84],[49.83,2.56],[50.76,2.09],[51.44,1.47],[51.91,.79],[52.12,.09]];for(let C=1;C<_.length;C++){const[T,L]=_[C-1],[I,F]=_[C],E=Math.PI/8,V=(L+F)*.5,U=I-T,R=Math.hypot(U,F-L),B=new ae(F/Math.cos(E),L/Math.cos(E),U,8,1,!0).rotateY(E);o(B,0,T+U/2,0,C%2?[5671805,1]:[5014134,1]);for(let N=0;N<8;N++){const H=N*2*E,te=(fe,ne,ge,ue,Me,qe,Ee)=>{const _t=Math.atan2(F-L,U),bn=V+ne*Math.sin(_t)+ge*Math.cos(_t);o(new ce(ue,Me,qe).rotateX(_t),Math.sin(H)*bn+Math.cos(H)*fe,T+U/2+ne*Math.cos(_t)-ge*Math.sin(_t),Math.cos(H)*bn-Math.sin(H)*fe,Ee,H)},Y=V*2*Math.tan(E);if(te(0,-R*.5,.025,L*2*Math.tan(E),.104,.094,nt),C<9){const fe=new ce(.098,Math.hypot(U,(F-L)/Math.cos(E)),.128),ne=H+E;o(fe.rotateX(Math.atan2((F-L)/Math.cos(E),U)),Math.sin(ne)*V/Math.cos(E),T+U*.5,Math.cos(ne)*V/Math.cos(E),nt,ne)}if(C>1&&C<7){te(0,0,.026,Y*.79,R*.77,.064,ra),te(0,0,.059,Y*.713,R*.658,.039,C===3&&N%2?_o:[5869440,1]);for(const fe of[-1,1])te(fe*Y*.397,0,.077,.089,R*.83,.139,nt),te(0,fe*R*.383,.081,Y*.8,.083,.15,nt)}}}s(0,52.12,0,.155,.091,nt,.08,8);const D=n(190.34,361.61,!0);D.rotation.y=.057,D.onBeforeRender=oi}function _h(e){let t=0,o=1,n=0;for(const[r,l]of e)for(const[f,c]of e){const u=Math.hypot(f-r,c-l);u>t&&(t=u,o=(f-r)/u,n=(c-l)/u)}const a=e.map(([r,l])=>[r*o+l*n,l*o-r*n]),s=[...new Set(a.map(r=>r[0]))].sort((r,l)=>r-l),i=[];for(let r=1;r<s.length;r++){const l=s[r-1],f=s[r],c=(l+f)/2;if(f-l<1e-7)continue;const u=[];a.forEach(([d,p],m)=>{const[g,y]=a[(m+1)%a.length];d<c!=g<c&&u.push(v=>p+(y-p)*(v-d)/(g-d))}),u.sort((d,p)=>d(c)-p(c));const h=Math.ceil((f-l)/2.5);for(let d=0;d<u.length;d+=2){let p=function(g){const y=u[d](g),v=u[d+1](g);return[y,v].map(x=>[g*o-x*n,g*n+x*o,g-s[0],x-y,v-x])},m=p(l);for(let g=1;g<=h;g++){const y=p(l+(f-l)*g/h);i.push([...m,...y]),m=y}}}return i}function Lh(e,t,o){let n=!1;for(let a=0;a<e.length;a++){const[s,i]=e[a],[r,l]=e[(a+1)%e.length];i>o!=l>o&&t<s+(o-i)*(r-s)/(l-i)&&(n=!n)}return n}const V1=[],yf=.18;function Zs(e,t){return V1.some(({p:o})=>Math.abs(o[0][0]-e)<160&&Math.abs(o[0][1]-t)<160&&Lh(o,e,t))?yf-.074:0}const Fh=new J({uniforms:{daylight:$,...pe,...Ho,...R1,grain:mf},side:We,vertexShader:`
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
    ${U1}
    ${T1}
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
    }`});function Dh(e,t){for(const o of t){let s=function([f,c,u,h,d],p){n.push(f,Q(f,c)+yf-(p===1?.46:0),c),a.push(u,h,d,p)},i=function(f,c){s(f,2),s(c,2),s(c,1),s(f,2),s(c,1),s(f,1)};const n=[],a=[];for(const[f,c,u,h]of _h(o)){for(const d of[f,c,u,u,c,h])s(d,0);i(f,u),i(c,h)}const r=new se;r.setAttribute("position",new Z(n,3)),r.setAttribute("profile",new Z(a,4));const l=new be(r,Fh);l.visible=!1,V1.push({mesh:l,p:o}),e.add(l)}}function Eh(e,t,o){for(const{mesh:n,p:a}of V1)n.visible=jt(o,650,n.visible,65)&&(a[0][0]-e)**2+(a[0][1]-t)**2<(n.visible?930:850)**2}const qo=64,wf={value:null},bf={value:!1};let bc=!1;function Rh(e,t){return Math.abs(e)<1170&&Math.abs(t)<1550}let Lo=[];const Fo=new Array(qo);let N1=[],Ks=1/0,Mc=1/0,wt,Mi,Ie,Mf,zf,Wr,kf,Sf;const Dn=new ro,Uh=new Te;function En(e,t,o=!1){const n=new tt(new Float32Array(t*2),2);e.setAttribute("kind",n);const a=new J({uniforms:{daylight:$,...xn,...Xa,...pe,labels:{value:Mi},board:wf,printed:bf},transparent:o,depthWrite:!o,side:We,forceSinglePass:!0,vertexShader:`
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
    ${we}
    ${ye}
    ${_i}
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
    }`}),s=new Pe(e,a,t);return s.setColorAt(0,new Te),s.count=0,s.visible=!1,o||s.layers.enable(1),s.frustumCulled=!1,wt.add(s),s}function jh(e){wt=new Ko,e.add(wt);const t=document.createElement("canvas");t.width=t.height=1024,Ie=t.getContext("2d",{alpha:!1}),Mi=new Nt(t),Mi.anisotropy=4,Mf=En(new ce,qo*90),zf=En(new ae(.5,.5,1,10),qo*8),Wr=En(new ve,qo*3,!0),kf=En(new ve,qo*6),Sf=En(new ve().rotateX(-Math.PI/2),qo*2,!0),Promise.all([_e("/islands.json").then(o=>o.json()),_2()]).then(([o])=>{Dh(e,o),Ks=1/0}).catch(o=>console.warn("Platform detail unavailable",o)),_e("/stops.json").then(o=>o.json()).then(o=>{N1=o,Ks=1/0}).catch(o=>console.warn("Stop detail unavailable",o))}function qh(e,[,,,t,o,n,a]){const s=e%8*128,i=(e>>3)*128;Ie.save(),Ie.translate(s,i),Ie.fillStyle="#faf9ed",Ie.fillRect(0,0,128,64),Ie.fillStyle=t&1?"#007d59":"#007ac4",Ie.fillRect(0,0,128,21),Ie.fillStyle="white",Ie.font="bold 14px Arial",Ie.fillText("HSL",6,16),Ie.fillText(o,73,16,50),Ie.fillStyle="#132b39",Ie.font="bold 13px Arial",Ie.fillText(n,5,36,117),Ie.font="bold 18px Arial",Ie.fillText(a,5,56,117),Ie.fillStyle="#000",Ie.fillRect(0,64,128,64),Ie.fillStyle="#fff",Ie.font="bold 17px monospace",Ie.fillText(n,6,89,116),Ie.font="bold 22px monospace",Ie.fillText(a,6,115,116),Ie.restore()}function Vh(e,t){const[o,n,a,s,,,,i,r]=e,l=Math.cos(a),f=Math.sin(a);let c=o,u=n,h=Q(o,n)+Zs(o,n);const d=2118217,p=6719361,m=15132119,g=1582890;function y(b,z,S,P,k,M,A,_,D=0,C=0){const T=b.count++;Dn.position.set(c+z*l-P*f,h+S,u+z*f+P*l),Dn.rotation.set(0,-a+C,0),Dn.scale.set(k,M,A),Dn.updateMatrix(),b.setMatrixAt(T,Dn.matrix),b.setColorAt(T,Uh.set(_).convertLinearToSRGB()),b.geometry.attributes.kind.setXY(T,D,D===4&&C!==0?-1:t)}const v=(...b)=>y(Mf,...b),x=(b,z,S,P,k,M)=>y(zf,b,z,S,P*2,k,P*2,M),w=(b,z,S,P,k,M,A=Math.PI)=>y(kf,b,z,S,P,k,1,m,M,A);x(0,1.52,0,.052,3.54,9674657),x(0,.29,0,.076,.75,5857378),x(0,3.31,0,.071,.084,d),v(0,2.95,0,.092,.535,.72,d),v(0,3.31,0,.091,.171,.72,s&1?39007:31433);for(const b of[-1,1])w(b*.049,2.95,0,.685,.48,2,b*Math.PI/2);if(v(0,1.56,0,.28,.515,.14,d),v(0,1.56,-.075,.248,.476,.017,m),s&16&&(x(.25,.68,.18,.174,.61,d),x(.25,1,.18,.187,.055,p),x(.25,1.027,.18,.141,.009,g),x(.25,.498,.18,.176,.039,p)),!!(s&2)){c=i,u=r,h=Q(i,r)+Zs(i,r),v(0,-.106,0,4.14,.36,1.36,9012606,9),v(0,2.528,0,4.18,.111,1.42,d),v(0,2.461,0,4.087,.026,1.367,11909034);for(const b of[-.69,.69])v(0,2.567,b,4.21,.021,.058,p);v(0,2.619,0,3.96,.053,1.21,p),v(0,2.515,-.722,4.19,.046,.026,p);for(const b of[-1.935,-.645,.645,1.935])v(b,1.276,.586,.068,2.404,.076,d),v(b,.183,.586,.093,.142,.093,p),v(b,2.421,0,.069,.083,1.35,d);for(const b of[-1,1]){const z=b*1.94;v(z,1.3,-.596,.061,2.41,.063,d);for(const S of[-.529,.519])for(const P of[.309,.937,2.239])v(z,P,S,.041,.092,.081,9674657),v(z,P,S,.052,.026,.026,4477522);y(Wr,z,1.324,0,1.121,2.14,1,m,4,Math.PI/2)}y(Wr,0,1.324,.586,3.81,2.14,1,m,4),v(0,.248,.585,3.9,.05,.058,d);for(const b of[-1.87,-.71,-.58,.58,.71,1.87])v(b,.937,.586,.084,.093,.043,11119528);if(v(0,2.441,-.28,3.34,.033,.104,16772035,1),v(0,2.37,-.742,1.76,.309,.065,d),w(0,2.368,-.779,1.69,.27,8),Rh(i,r)&&(!bc&&typeof Image<"u"&&(bc=!0,Qo("/stop-map.webp",!0,b=>{wf.value=b,bf.value=!0})),w(-1.28,1.422,.573,.718,1.077,6,0)),v(-1.28,1.422,.51,.787,1.14,.116,d),v(-1.28,1.42,.445,.736,1.073,.023,14868941,1),w(-1.28,1.42,.427,.721,1.06,7),s&8&&(v(1.11,2.129,-.581,1.44,.392,.11,g),w(1.11,2.129,-.644,1.339,.348,3),v(1.11,2.365,-.581,.094,.291,.094,d)),s&4){for(const b of[-.372,1.27])v(b,.306,.23,.087,.45,.315,d),v(b,.679,.45,.069,.573,.052,d);for(let b=0;b<4;b++)v(.46,.538,.043+b*.097,2.36,.063,.078,b%2?2257504:2583387);for(let b=0;b<3;b++)v(.46,.744+b*.085,.42,2.36,.068,.054,2516309);v(.46,.64,.233,.038,.22,.33,d)}y(Sf,0,.079,0,4.13,1,1.33,g,5)}}function Nh(e,t,o,n,a,s){return!N1.length||!wt||wt.visible?!1:(Af(n,a,s,!0),e.initTexture(Mi),R2(e,t,o,wt),!0)}function Af(e,t,o,n=!1){if(!wt)return;Eh(e,t,o);const a=jt(o,540,wt.visible,55);if(wt.visible!==a&&Zo(),wt.visible=a,!wt.visible&&!n)return;const s=Math.hypot(Ks-e,Mc-t);if(!n&&b0()&&s<245)return;if(s<68){vc(Lo,e,t,o,Fo);return}Ks=e,Mc=t,Lo=N1.filter(([c,u])=>(c-e)**2+(u-t)**2<540**2).sort((c,u)=>(c[0]-e)**2+(c[1]-t)**2-(u[0]-e)**2-(u[1]-t)**2).slice(0,qo);const i=new Set(Lo),r=Lo.filter(c=>!Fo.includes(c));let l=!1;for(let c=0;c<qo;c++)i.has(Fo[c])||(Fo[c]=r.pop(),Fo[c]&&(qh(c,Fo[c]),l=!0));vc(Lo,e,t,o,Fo);const f=[];for(const[,,c,u,,,,h,d]of Lo){if(!(u&2))continue;const p=Math.cos(c),m=Math.sin(c),g=Q(h,d)+Zs(h,d);for(const y of[-1,1]){f.push(Go(h-.586*m,d+.586*p,-m*y,p*y,3.81,g+.254,g+2.394,.83));for(const v of[-1,1])f.push(Go(h+1.94*p*v,d+1.94*m*v,p*y,m*y,1.121,g+.254,g+2.394,.76))}}fi(wt,f),N5(Lo,(c,u)=>Q(c,u)+Zs(c,u));for(const c of wt.children)c.count=0;for(const c of Lo)Vh(c,Fo.indexOf(c));Zo(),l&&(Mi.needsUpdate=!0);for(const c of wt.children)c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.geometry.attributes.kind.needsUpdate=!0}const Fs=[[153,333,224,.46,-.44],[150,344,169,.36,.25],[185,338,217,.375,1.05],[325,370,461,.57,1.65],[607,408,494,.57,1.36],[731,412,287,.46,.54],[732,397,216,.37,-.15],[728,445,302,.48,-.79],[729,699,464,.5,-1.45],[623,747,441,.44,-2.16],[432,739,310,.37,-2.56],[257,646,455,.49,-2.24],[196,417,480,.52,-1.76],[147,277,339,.5,-1.14]],Bh=Fs.length*5;function Wh(e){const t=e%Bh/5,o=Math.floor(t),n=t-o,a=f=>Fs[(o+f+Fs.length)%Fs.length],s=a(-1),i=a(0),r=a(1),l=a(2);return i.map((f,c)=>f+.5*n*(r[c]-s[c]+n*(2*s[c]-5*f+4*r[c]-l[c]+n*(3*(f-r[c])+l[c]-s[c]))))}function zc(e,t,o,n,a,s,i){const r=2*Math.tan(i*Math.PI/360)/n,l=(e-o/2)*r,f=(t-n/2)*r,c=Math.max(.15,Math.sin(s)+f*Math.cos(s)),u=l*Math.sin(s)/c,h=f/c;return[u*Math.cos(a)+h*Math.sin(a),h*Math.cos(a)-u*Math.sin(a)]}function $h(e){let t=-1/0,o;return n=>{const a=n.timeStamp-t;if(t=n.timeStamp,n.ctrlKey)o="pinch";else if(n.altKey)o="orbit";else if(a>140||!o||o==="pinch"){const s=n.deltaMode!==0||!n.deltaX&&Math.abs(n.deltaY)>=100&&(n.deltaY%100===0||n.deltaY%120===0);o=e&&!s?"pan":"wheel"}return o}}function Gh(e,t,o,n){const a=t.clientX-e.clientX,s=t.clientY-e.clientY,i=n.clientX-o.clientX,r=n.clientY-o.clientY,l=Math.hypot(a,s),f=Math.hypot(i,r);return Math.min(l,f)<2?null:{rotation:Math.atan2(a*r-s*i,a*i+s*r),scale:l/f,startX:(e.clientX+t.clientX)/2,startY:(e.clientY+t.clientY)/2,endX:(o.clientX+n.clientX)/2,endY:(o.clientY+n.clientY)/2}}function Pf(e,t,o){let n=-1/0;for(let a=-2;a<=2;a+=2)for(let s=-2;s<=2;s+=2){const i=o(e+a,t+s,!1);i&&(n=Math.max(n,i+5))}return n}function Oh(e,t,o,n,a){let s=e.x,i=e.z;const r=t-s,l=o-i,f=Math.ceil(Math.max(Math.abs(r),Math.abs(l))/.75);if(!f||f>256)return null;const c=e.y+.001,u=(m,g)=>Pf(m,g,n)<=c&&(!a||a(m,g)<=c);if(!u(s,i))return null;const h=r/f,d=l/f;let p=!1;for(let m=0;m<f;m++){if(u(s+h,i+d)){s+=h,i+=d;continue}if(p=!0,h&&u(s+h,i))s+=h;else if(d&&u(s,i+d))i+=d;else break}return p?{x:s,z:i}:null}function Xh(e,t,o,n,a,s,i,r,l,f=()=>0){if(a>600)return{angle:n,range:a,lift:0};const c=Math.sin(o),u=Math.cos(o);let h=n;if(s)for(let w=4;w<a*Math.cos(n);w+=1.5){const b=e+c*w,z=t+u*w,S=f(b,z);S>0&&(h=Math.max(h,Math.min(Math.atan2(S+.12,w),Math.acos(w/a))));const P=i(b,z);P&&(h=Math.max(h,Math.min(Math.atan2(P+3,w),Math.acos(w/a))))}const d=Math.exp(-l*4);s&&(h=Math.max(h,(r.orbit??r.angle)*d+n*(1-d)));const p=a*Math.cos(h),m=e+c*p,g=t+u*p,y=Math.max(0,Pf(m,g,i),f(m,g)+1.4),v=a*Math.sin(h),x=Math.max(0,y-v,r.lift*d);return{orbit:h,angle:Math.atan2(v+x,p),range:Math.hypot(v+x,p),lift:x}}function Hh(e,t,o,n,a){const s=a?[.095,-.08,.24,-.24,.47,-.43,.68,-.65]:[.095,-.095,0,.048,-.048,.15,-.15];let i=1/0,r=e;for(const l of s){const f=e+l,c=Math.sin(f),u=Math.cos(f);let d=(1-Math.cos(f-t))*4+Math.abs(l-.095)*.39;if(a){for(let p=4;p<=o+1.5;p+=1.5)if(a(c*p,u*p)){d+=90+(o-p);break}}for(let p=0;p<n.length;p+=3){const m=n[p],g=n[p+1],y=n[p+2],v=m*c+g*u;if(v<1||v>o+y)continue;const x=Math.abs(u*m-c*g),w=y<.15?Math.min(4,1.3+.44*(o-v)):1.07*y+.79,b=Math.max(0,w-x);d+=b**2*Math.min(1,v/12)}d<i&&(i=d,r=f)}return r}function B1(e,t){return Math.min(1.5707,Math.max(.05,e+t))}function W1(e,t,o,n){if(!e)return 0;const a=Math.min(1,Math.max(0,(Math.hypot(t-e.x,o-e.z)-8)/42,(n-90)/120));return Math.min(.82*n,e.height)*(1-a*a*(3-2*a))}function Yh(e,t,o,n,a){const s=t-e.x,i=n-e.z,r=o-e.y,l=Math.hypot(s,i);if(l<9)return!1;const f=1.6/l;let c=!1;for(let u=3/l;u<1-3/l;u+=f){const h=a(e.x+s*u,e.z+i*u)>e.y+r*u+1;if(h&&c)return!0;c=h}return!1}function Zh(e,t,o,n,a,s=0){const i=-Math.sin(e),r=-Math.cos(e),l=n/2,f=r*l*l/t;if(i<.2||t<=l+a)return-f;const c=p=>Math.atan2((l+s)*i+p*r,t-(l+s)*r+p*i),u=Math.max(c(-a/2),c(a/2)),h=Math.atan(.84*o*Math.tan(Math.PI/8)),d=Math.tan(Math.max(0,u-h));return-Math.max(f,Math.min(l,t*d/Math.max(.01,i+r*d)))}function Kh(e){let t=0,o,n;function a(){t&&e(Math.exp(t),o,n),t=0}return{flush:a,push(s,i,r,l){Number.isFinite(s)&&(o=i,n=r,t=Math.max(Math.log(5.5/l),Math.min(Math.log(32e3/l),t+s)))},step(s){if(!t)return;const i=t*Math.exp(-Math.max(1,s)/17);if(Math.abs(i)<15e-5)return a();e(Math.exp(t-i),o,n),t=i}}}function Qh(e,t){const{width:o,height:n,signature:a}=t,s=new DataView(e);if(s.getUint32(0,!0)!==o||s.getUint32(4,!0)!==n||s.getUint32(8,!0)!==a||e.byteLength!==12+2*o*n)throw Error("Lightmap and train geometry differ");const i=new Ht(new Uint8Array(e,12),o,n,l2);return i.minFilter=i.magFilter=Mt,i.generateMipmaps=!1,i.needsUpdate=!0,i}function Jh(e){const t={carriageLight:{value:null},litCarriage:{value:!1}};let o=!1;async function n(){if(!(o||!e)){o=!0;try{const a=await _e("/carriage-light.bin");if(!a.ok)throw Error("Train lightmap unavailable");const s=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=Qh(s,e);await xt(),t.carriageLight.value=i,t.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:t,load:n}}const Vt=75.2;function eu(e,t,o){var f;if(e.mode!=="train"||e.x<12||e.x>205||e.z<0||e.z>348)return;let n,a=1/0;for(const c of t){const u=c.x-e.x,h=c.z-e.z,d=u*c.ux+h*c.uz,p=Math.hypot(u-c.ux*Math.max(0,d),h-c.uz*Math.max(0,d)),m=p-(o===c?2:0);p>15||m>=a||(a=m,n={t:c,along:d})}if(!n)return;const{t:s,along:i}=n,r=Math.max((((f=s.stop)==null?void 0:f.tail)??0)+Vt/2+1,i);e.x=s.x-s.ux*r,e.z=s.z-s.uz*r;const l=Math.atan2(s.ux,-s.uz)*180/Math.PI;return e.angle=Math.cos((e.angle-l)*Math.PI/180)<0?l+180:l,s}const kc=["#375675","#af6441","#244955","#8e3542","#495058","#a59173","#3b384b","#657752","#936886","#202939"],tu=["#d19876","#ebb690","#ad7254","#814d38","#d9a288","#edbf9f"],ou=["#211a18","#53362b","#b79663","#342320","#997043","#aaa49e"];function Vo(e,t,o,n=!1){const a=[],s=[],i=[];for(let f=0;f<e.length;f++)for(let c=0;c<t;c++){const u=c*2*Math.PI/t;if(a.push(...o(e[f],Math.sin(u),Math.cos(u),c)),i.push(c/t,f/(e.length-1)),!f)continue;const h=f*t+c,d=f*t+(c+1)%t;s.push(h-t,d-t,h,d-t,d,h)}const r=(e.length-1)*t;for(let f=1;f<t-1;f++)n||s.push(0,f+1,f),s.push(r,r+f,r+f+1);const l=new se;return l.setAttribute("position",new Z(a,3)),l.setAttribute("uv",new Z(i,2)),l.setIndex(s),l.computeVertexNormals(),l}function au(e,t,o,n){function a(f,c){const u=f.map(([d,p,m])=>new q(o*d,p,m)),h=u.map((d,p)=>{const m=u[Math.min(u.length-1,p+1)].clone().sub(u[Math.max(0,p-1)]).normalize(),g=new q().crossVectors(c,m).normalize(),y=new q().crossVectors(m,g).normalize();return{p:d,a:y,b:g,r:f[p][3]}});e(Vo(h,5,({p:d,a:p,b:m,r:g},y,v)=>d.clone().addScaledVector(p,g*y).addScaledVector(m,g*v).toArray()),t,26)}const s=n?[[.216,.422,.243,.029,.026],[.231,.439,.28,.039,.023],[.241,.444,.324,.044,.023],[.245,.439,.35,.041,.018],[.245,.433,.36,.033,.011]]:[[.191,.315,.333,.028,.026],[.202,.325,.364,.034,.033],[.213,.33,.392,.032,.042],[.218,.327,.416,.023,.04],[.212,.32,.428,.016,.034]];e(Vo(s,8,([f,c,u,h,d],p,m)=>[o*f+h*p,c-d*m,u]),t,26);for(let f=0;f<4;f++){const c=f-1.5,u=f===3?.0092:.0108;if(n){const h=.244+c*.0208,d=[.005,.009,.006,-.003][f];a([[h,.444,.34,u],[h,.433,.37+d,u],[h,.413,.382+d,u*.9],[h,.394,.371+d,u*.74]],new q(1,0,0))}else{const h=.324-c*.014,d=.417-c*.0154;a([[.219,h+.004,d-.012,u],[.207,h-.012,d+.018,u],[.179,h-.018,d+.021,u*.92],[.165,h-.01,d+.007,u*.72]],new q(0,.675,.738))}}a(n?[[.216,.434,.29,.016],[.196,.427,.314,.015],[.187,.411,.332,.013],[.189,.394,.342,.01]]:[[.193,.342,.368,.017],[.17,.348,.383,.016],[.162,.343,.408,.013],[.168,.348,.436,.009]],new q(0,1,0));const[i,r,l]=s[0];e(Vo([[l-.011,.036],[l+.011,.033]],6,([f,c],u,h)=>[i*o+c*u,r-c*h,f]),"#a3b8c5",15)}function Qs(e,t,o,n,a,s,i=!1,r=!1,l=!1){let f=Math.imul(s+1,2654435761)>>>0;function c(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}const u=M=>M[Math.floor(c()*M.length)],h=i?"#213652":u(kc),d=u(tu),p=u(ou),m=!i&&c()<.32,g=!i&&c()<.32,y=i?1:.966+c()*.085,v=i&&r?1.03:.905+.095*c(),x=i?.038:m?.095:c()*.055,w=i?0:(c()-.5)*(m?.18:1.04),b=a===-1?Math.PI:0;function z(M,A,_=15){M.scale(v,y,1),b&&M.rotateY(b),e(M,t,o,n,A,_)}function S(M,A){z(Vo(M,8,([_,D,C,T],L,I)=>[L*D,_,T+C*I]),A)}S([[-.001,.154,.124,-.026],[.229,.142,.118,-.037+x*.34],[.448,.16,.127,-.02+x*.7],[.552,.174,.103,-.026+x*.87],[.598,.089,.084,-.014+x]],h),i&&r?S([[.545,.092,.084,.014],[.607,.082,.098,.023],[.644,.072,.087,.026]],"#92b1cd"):S([[.554,.109,.098,x-.018],[.594,.119,.108,x-.013],[.636,.081,.079,x-.018]],i?"#a5c1d9":u(kc));const P=m?.35:i?.025:c()*.13-.055,k=(M,A,_=15)=>{if(r&&_===22){const D=M.attributes.position,C=new ke(new Float32Array(D.count*3),3);for(let T=0;T<D.count;T++)C.setXYZ(T,D.getX(T),D.getY(T)+.884,D.getZ(T));M.setAttribute("portrait",C)}if(i&&r)for(let D=0;D<M.attributes.uv.count;D++)M.attributes.uv.setXY(D,200,0);M.translate(0,-.651,0).rotateX(P).rotateY(w).translate(0,i&&r?.632:.651,x-.009),z(M,A,r?_:15)};if(i&&r){let M=function(D,C,T,L,I){if(I===15||I===16)return;const F={1:d,2:"#523e34",11:"#21191a",12:"#3a2a27",13:"#985b51",14:"#dbcbaf"}[I];if(D.attributes.uv||D.setAttribute("uv",new ke(new Float32Array(D.attributes.position.count*2),2)),I===1){const V=D.attributes.position;for(let U=0;U<V.count;U++){const R=De.smoothstep(V.getY(U),1.703,1.746);V.setXYZ(U,V.getX(U)*(1-.21*R),V.getY(U)-.016*R,V.getZ(U)*(1-.21*R)+.0042*R)}}const E=I===2?24:C!==0?25:I===1?22:23;k(D.translate(C,T-.884,L),F,E)},A=function(D,C,T,L,I,F,E){M(new No(1,6,4).scale(L,I,F),D,C,T,E)},_=function(D,C){const T=[],L=[],I=[];D.forEach(([E,V,U,R],B)=>{T.push(V,E,R,U,E,R),L.push(0,E,1,E);const N=B*2;B&&I.push(N-2,N-1,N,N,N-1,N+1)});const F=new se;F.setAttribute("position",new Z(T,3)),F.setAttribute("uv",new Z(L,2)),F.setIndex(I),F.computeVertexNormals(),z(F,C)};tf({add:M,oval:A,comb:l?-1:1}),_([[.355,-.01,.01,.139],[.451,-.052,.052,.145],[.538,-.08,.08,.123],[.615,-.059,.059,.125]],"#afc8da"),_([[.364,-.012,.012,.148],[.451,-.021,.021,.153],[.574,-.012,.012,.139],[.615,-.022,.022,.132]],"#0f4b76");for(const D of[-1,1]){const C=T=>T.map(([L,I,F,E])=>[L,D<0?-F:I,D<0?-I:F,E]);_(C([[.352,.006,.014,.15],[.461,.041,.094,.155],[.515,.051,.112,.139],[.532,.055,.092,.136],[.537,.056,.126,.135],[.604,.045,.076,.124]]),"#2c4664"),_(C([[.545,.039,.041,.145],[.581,.023,.076,.143],[.613,.016,.068,.135],[.644,.045,.057,.096]]),"#d0dfec")}z(new ce(.061,.026,.008).translate(-.111,.483,.121),"#d9e3ea"),z(new ce(.051,.005,.006).translate(-.111,.482,.127),"#487094")}else{k(Vo([[.586,.054,-.057,.05],[.664,.05,-.055,.052],[.678,.056,-.031,.109],[.716,.071,-.059,.115],[.748,.078,-.079,.117,.026],[.778,.08,-.088,.115,.008],[.803,.08,-.089,.121],[.848,.079,-.078,.109],[.887,.053,-.045,.078]],8,([_,D,C,T,L=0],I,F,E)=>[D*I,_,(T+C)*.5+(T-C)*.5*(F>0?Math.sqrt(F):F)+(E===0?L:0)]),d,22);const M=.906+c()*.026,A=c()<.5?1:-1;k(Vo([0,1,2,3],8,(_,D,C)=>{const T=Math.min(1,Math.max(0,C*1.29)),I=[(g?.57:.72)+(g?.26:.115)*T+D*A*.014,.849,.887,M][_],F=[g?1.09:.94,1,.77,.39][_];return[D*.094*F+A*.003*_,I,.012+F*(C>0?.127*Math.sqrt(C):C*(g?.14:.119))]},!0),p,24);for(const _ of[-1,1])k(new ve(.024,.007).rotateY(_*.41).translate(.032*_,.78,.112),"#372721",23);k(new ve(.034,.005).translate(0,.712,.116),"#895044",23)}for(const M of[-1,1]){const A=[M*.175,.274,x+.042],_=i&&r?l?[M*.216,.422,.241]:[M*.191,.315,.331]:i?l?[M*.246,.391,.307]:[M*.187,.346,.385]:m?[M*.045,.449,x+.262]:[M*.087,.146,x+.25],D=[M*.157,.525,x*.86-.009],C=[[D,.048,A,D],[D.map((F,E)=>.72*F+.28*A[E]),.056,A,D],[A,.054,_,D],[_.map((F,E)=>.2*F+.8*A[E]),.05,_,A],[_,.037,_,A]];if(z(Vo(C,r&&!i?4:5,([[F,E,V],U,R,B],N,H)=>{const te=R[1]-B[1],Y=R[2]-B[2],fe=U*H/Math.hypot(te,Y);return[F+N*U,E-Y*fe,V+te*fe]}),h,i&&r&&!l?28:15),i&&r){au(z,d,M,l);continue}r&&z(Vo([[.02,.04,.078,.09],[.394,.032,.082,.084],[.379,-.377,.054,.056],[.462,-.413,.068,.035]],3,([E,V,U,R],B,N)=>[M*.093+U*B,(V-R*N*(E<.4?.75:1))/y,E-(E>.3&&E<.4?R*N:0)]),"#242d3b");const[T,L,I]=_;z((r?new ld(1):new No(1,5,3)).scale(.036,.039,.058).rotateX(m?-.92:i?-.44:.32).translate(T,L+(m?.024:i?.009:-.01),I+.031),d,15)}m&&z(new ce(.076,.139,.014).rotateX(-.39).translate(0,.501,x+.288),"#121c27")}function nu({box:e,part:t,lo:o,hi:n,j:a,doors:s}){const i=(o+n)/2,r=n-o,l="#d4d1c9",f="#898688",c="#a7a5a0",u="#242326",h="#792635",d=(v,x,w,b,z,S,P,k=31,M=0,A=0)=>e(v,x,w,b,z,S,P,0,k,M,A);function p(v,x,w,b,z,S,P,k,M=0){w<-2&&w>-9?e(v,x,w,b,z,S,P,.032,k,M):d(v,x,w,b,z,S,P,k,M)}const m=(v,x,w,b,z,S=c)=>t(new ae(b,b,z,8,1,!0),v,x,w,S,35),g=(v,x,w,b,z,S)=>t(new ve(z,S).rotateY(v*Math.PI/2),v*x,w,b,"#344356",13);d(0,.761,i,3.15,.202,r,"#77767a",32),d(0,3.09,i,3.17,.11,r,l),d(0,2.994,i,.26,.09,r,"#b7b3aa");for(let v=o+.08;v<n-.25;v+=1.69){const x=Math.min(1.57,n-v-.06);d(0,2.944,v+x/2,.165,.04,x,"#fff2cd",36)}for(const v of[-1,1]){d(v*.337,3.007,i,.405,.07,r,l,37),d(v*1.21,2.987,i,.65,.119,r,l,31,0,-v*.235),d(v*1.508,2.922,i,.148,.35,r,l),d(v*1.546,1.228,i,.085,.735,r,l),d(v*1.495,1.549,i,.175,.064,r,c),d(v*1.59,1.108,i,.018,.76,r,"#8147af",0),d(v*1.59,1.51,i,.018,.056,r,"#ebedf4",0),d(v*1.59,2.922,i,.02,.376,r,u,0),d(v*1.59,1.592,i,.02,.11,r,u,0);for(const w of s){for(const b of[-1,1]){const z=w+b*.395;d(v*1.555,2.092,w+b*.78,.105,2.437,.111,u),d(v*1.586,1.086,z,.103,.921,.77,"#8147af",0),d(v*1.586,2.96,z,.103,.435,.77,"#8147af",0);for(const S of[-1,1])d(v*1.58,2.143,z+.339*S,.116,1.207,.11,"#8147af",0);g(v,1.618,2.144,z,.575,1.215),d(v*1.491,1.175,z,.049,.635,.773,"#747b84"),m(v*1.186,1.91,w+b*.95,.023,2.1,"#e2af39"),d(v*1.332,2.49,w+b*.95,.308,.038,.038,c,35)}d(v*1.501,2.843,w,.131,.207,1.605,l),d(v*1.496,.887,w,.19,.038,1.57,"#e8c43c"),d(v*1.608,.64,w,.074,.074,1.56,"#ffd964",0),d(v*1.621,3.265,w,.046,.069,1.6,"#98a2aa",0)}let x=o;for(const w of[...s.map(b=>b-.81),n]){const b=w-x,z=(x+w)/2,S=Math.max(1,Math.round(b/1.94));g(v,1.59,2.193,z,b,1.117),d(v*1.257,2.677,z,.506,.052,b,"#a6a4a1",39),d(v*1.007,2.679,z,.046,.069,b,c,35),d(v*1.003,2.712,z,.035,.019,b,"#6b6964",35),d(v*1.471,2.747,z,.111,.051,b,"#44413e",35),d(v*1.487,1.591,z,.11,.031,b,"#49484c",35);for(let P=0;P<=S;P++){const k=x+.079+(b-.158)*P/S;d(v*1.526,2.17,k,.155,1.184,.157,u,0),d(v*1.461,2.186,k,.079,1.203,.107,l),d(v*1.252,2.798,k,.535,.035,.038,c,35,0,v*.389),d(v*1.34,2.766,k,.044,.154,.04,c,35,0,-v*.33),d(v*1.427,2.71,k,.113,.09,.132,"#58595a",35)}x=w+1.62}d(v*1.389,4.031,i,.082,.071,r,"#ebedf4",0)}for(const v of[-1,1]){const x=i+v*(a===1||a===2?3.56:1.04),w=-v*.673;for(const b of[-.126,.126])m(w+b,2.911,x,.017,.24,c);d(w,2.607,x,.537,.502,.087,"#757776",31),d(w,2.607,x+v*.045,.514,.478,.02,"#252523",31),t(new ve(.473,.437).rotateY(v>0?0:Math.PI),w,2.607,x+v*.057,"#ffffff",43),d(w,2.607,x-v*.047,.36,.226,.018,"#4f5355",37)}for(let v=o+.08;v<n-.25;v+=1.69){d(0,2.926,v,.196,.031,.064,"#999893",35);for(const x of[-1,1])t(new ve(.215,.017).rotateX(Math.PI/2),x*.426,2.961,v,"#999893",35)}for(const v of s)for(const x of[-1,1]){const w=v+x*1.013;d(0,2.923,w,1.402,.139,.123,l),d(0,2.842,w,1.358,.027,.108,c,35),d(0,.87,w,1.31,.024,.316,"#867563",44),d(0,2.669,w,1.048,.236,.093,u);for(const b of[-.386,.386])m(b,2.89,w,.019,.283);t(new ve(.984,.181).rotateY(x>0?0:Math.PI),0,2.673,w+x*.05,"#ffffff",42);for(const b of[-1,1])d(b*1.074,1.909,w,.85,2.08,.067,"#bdb5a8",45),d(b*.662,1.91,w,.043,2.071,.083,c,35),d(b*1.187,2.293,w+x*.052,.117,.146,.039,"#f0ebdc"),d(b*1.187,2.293,w+x*.074,.083,.061,.009,"#218764")}for(const v of[o,n])if(Math.abs(v)>34)d(0,1.932,v,3.11,2.16,.114,l);else{for(const w of[-1,1])d(w*1.047,1.962,v,.997,2.187,.085,l),d(w*.55,1.917,v,.051,2.09,.091,c,35);d(0,2.935,v,1.114,.213,.129,f)}if(a){const v=o-.21;for(const x of[-1,1]){d(x*1.031,2.015,v,.898,3.373,.448,u,40);for(const w of[-1,0,1])d(x*1.49,2.025,v+w*.132,.077,3.349,.057,"#46505b",0)}d(0,.57,v,1.23,.58,.458,f),d(0,3.232,v,1.21,.86,.46,f)}const y=a===1||a===2?[-7.3,-5.95,-5.17,-3.82,-3.04,-1.69,1.69,3.04,3.82,5.17,5.95,7.3]:a===0?[-6.36,-5.01,-1.22,.13,.91,2.26]:[-2.26,-.91,-.13,1.22,5.01,6.36];for(const[v,x]of y.entries()){const w=i+x,b=v%2?-1:1;for(const[z,S]of[[-.757,1.414],[.99,.936]])d(z,1.139,w,S,.16,.41,"#373941"),d(z,1.014,w,S*.62,.303,.205,"#48484c"),d(z,1.581,w-b*.223,S,.765,.068,"#bcbabe",31,-b*.113);for(const[z,S]of[-1.23,-.76,-.29,.755,1.225].entries()){const P=100*a+v*5+z;p(S,1.25,w,.454,.102,.456,"#606073",33),p(S,1.612,w-.174*b,.457,.677,.067,"#747382",33,-b*.113),p(S,1.947,w-.157*b,.326,.263,.119,h,34,-b*.085),d(S,1.955,w-.22*b,.321,.254,.052,h,34),a===1&&v>=6&&v<=9&&d(S,1.748,w-.119*b,.358,.008,.009,"#525263",33),d(S,1.989,w-.252*b,.294,.166,.064,"#bab8b4"),(z===2||z===3)&&a===1&&t(new ci(.081,.012,7,v===7?32:14),S+(z===2?.18:-.18),1.944,w-.22*b,c,35),(P===140||P%17===2||P%23===1)&&Qs((k,M,A,_,D,C)=>{const T=k.attributes.uv;for(let L=0;L<T.count;L++)T.setXY(L,P,k.attributes.position.getY(L));t(k,M,A,_,D,C===15?41:C)},S,1.304,w,b,P,!1,!0)}}}function iu(e,t,o,n,a,s){if(a>=105||t&&t.mode!=="train")return[];const i=[];if(t&&Math.hypot(t.x-o,t.z-n)<68&&i.push(t),a>=60)return i;const r=t?-t.angle*Math.PI/180:0;let l,f,c=1/0,u=1/0;for(const h of e){if(h.mode!=="train"||h===t)continue;const d=h.x-o,p=h.z-n;if(Math.abs(d)>68||Math.abs(p)>68)continue;const m=-h.angle*Math.PI/180,g=Math.max(-Vt/2,Math.min(Vt/2,d*Math.sin(m)+p*Math.cos(m))),y=d-g*Math.sin(m),v=p-g*Math.cos(m);let x=Math.hypot(y,v);x>(t?20:26)||(s&&t&&y*Math.cos(r)-v*Math.sin(r)<0&&(x+=6),x<c?(f=l,u=c,l=h,c=x):x<u&&(f=h,u=x))}return l&&i.push(l),f&&i.length<2&&i.push(f),i}function su(){const e={value:null},t={value:!1};let o,n,a=-1/0;function s(l,f,c,u,h="#e1eff9",d=470){o.font="600 "+u+"px Arial",o.fillStyle=h,o.fillText(l,f,c,d)}function i(l,f,c,u,h){o.fillStyle=h,o.fillRect(l,f,c,u)}function r(l,f,c){if(t.value=!!l,!l)return;if(!o){const y=document.createElement("canvas");y.width=512,y.height=768,o=y.getContext("2d");const v=new Nt(y);v.anisotropy=4,e.value=v}if(c-a<.25&&(n==null?void 0:n.id)===l.id)return;a=c;const u=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),h=l.mode==="train",d=h?ru(l,f):Ds(l,f),p=[l.id,l.mode,l.line,l.to,u,d].join("/");if((n==null?void 0:n.key)===p)return;if(n={key:p,id:l.id},h){i(0,0,512,768,"#edf1ee");const y="#192837",v="#087cae";if(i(0,0,512,102,"#f8f8f3"),i(13,10,89,82,"#864388"),s(l.line,32,75,63,"white",60),s(l.to||"—",120,69,55,y,382),i(0,102,512,3,"#a4abb2"),d>=0){const x=Math.min(4,f.stops.length-d);i(55,153,9,83*(x-1),"#864388");for(let w=0;w<x;w++){const b=153+83*w;o.beginPath(),o.arc(59,b,w?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),s(f.stops[d+w][2],102,b+15,45,y,396)}}else s(l.to||l.line,35,288,54,y,436);i(0,430,512,82,v),s(d>=0?"Lähin · arvio":"HSL",18,484,35,"white",234),s(u+" km/h",301,484,39,"white",196),e.value.needsUpdate=!0;return}const m=l.mode==="tram",g=m?"#45ddba":"#51caff";i(0,0,512,768,"#08151e"),i(8,8,496,45,"#253d4d"),s("LINJA",20,39,23),s(l.id,354,39,23,g,136),s(l.line,18,142,87,g,143),s(l.to||"—",171,120,41,void 0,317),i(16,161,480,2,"#495968"),s(u,20,225,53),s("km/h",114,223,25,"#b5cadc");for(let y=0;y<32;y++)i(209+y*9,193,6,26,y*2.5<u?g:"#294451");if(i(8,264,496,45,"#253d4d"),s("PYSÄKIT",20,295,23),s("ARVIO",399,294,19,g),d>=0){const y=Math.max(0,d-1),v=Math.min(3,f.stops.length-y);i(35,345,5,(v-1)*60,g);for(let x=0;x<v;x++){const w=x+y===d,b=346+60*x;o.beginPath(),o.arc(37,b,w?13:9,0,2*Math.PI),o.fillStyle=w?g:"#c6d4de",o.fill(),s(f.stops[y+x][2],69,b+11,34,w?g:"#c6d4de",416)}}else s(l.to||"—",24,419,41);i(12,524,488,232,"#060d14"),s(u,39,686,121,"#e7fcff",212),s("km/h",257,679,41,"#a6bdc5"),s(l.line,363,597,49,g,114);for(let y=0;y<48;y++)i(37+y*9,711,6,17,y*1.6667<u?g:"#253c4a");e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:t},update:r}}function Ds(e,t){let o=-1,n=1/0;if((t==null?void 0:t.id)!==e.id)return-1;for(const[a,[s,i]]of t.stops.entries()){const r=(e.x-s)**2+(e.z-i)**2;r<n&&(n=r,o=a)}return o}function ru(e,t){var r;if(!((r=t==null?void 0:t.stops)!=null&&r.length)||t.id!==e.id)return-1;const o=t.stops,n=o.findIndex(l=>l[2]==="Lentoasema");if(n<1||o[0][2]!==o.at(-1)[2])return Ds(e,t);const a=e.to===o.at(-1)[2];if(!a&&e.to!=="Lentoasema")return Ds(e,t);const s=a?n:0,i=o.slice(s,a?void 0:n+1);return s+Ds(e,{id:e.id,stops:i})}function lu(e){if(e.length!==354816*2)throw Error("Incorrect coach light volume");const o=new Uint8Array(354816*4);for(let a=0;a<354816;a++){o[4*a+3]=255;const s=e[2*a]*256+e[2*a+1];o[4*a]=Math.round(255*(s>>10)/63),o[4*a+1]=Math.round(255*(s>>5&31)/31),o[4*a+2]=Math.round(255*(s&31)/31)}const n=new cd(o,88,56,72);return n.format=r2,n.magFilter=n.minFilter=Mt,n.needsUpdate=!0,n}function cu(e){const t={cabLight:{value:null},litCab:{value:!1}};let o=!1;async function n(){if(!o){o=!0;try{const a=await _e("/"+e+"-irradiance.bin");if(!a.ok)throw Error("Missing coach light volume");const s=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.cabLight.value=lu(new Uint8Array(s)),t.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:t,load:n}}const fu=`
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
 }`,$r={timber:{value:null},hasTimber:{value:!1}};let Sc=!1;function du(){Sc||(Sc=!0,new c2().load("/ferry-wood.jpg",e=>{e.wrapS=e.wrapT=wo,e.anisotropy=4,$r.timber.value=e,$r.hasTimber.value=!0},void 0,()=>console.warn("Using plain ferry benches")))}const hu=`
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
`;function uu(e,t,o,n){if(e.x!==void 0){const a=(t-e.x)*Math.sin(n)+(o-e.z)*Math.cos(n);Math.abs(a)<4&&(e.angle=(e.angle+a/.533)%(Math.PI*2))}return e.x=t,e.z=o,e.angle}function pu(e,t,o,n){const a=o-e.time,s=t-e.yaw;if(e.time=o,e.yaw=t,!(a>=0&&a<.4)||n>=4)return e.steer=0;if(!a)return e.steer;const i=Math.atan2(Math.sin(s),Math.cos(s)),r=n>1e-4&&Math.abs(i)<.15?.34*Math.tanh(3.9*i/Math.max(a*1.6,n)):0;return e.steer+=(r-e.steer)*-Math.expm1(-a*6)}const Do=new m1(-19,19,19,-19,.1,70),mu=new v1({side:We,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.1,polygonOffsetUnits:3});let ls,Ac,Pc;const ln={deckDepth:{value:null},deckProjection:{value:new Ge},shipCenter:{value:new q}};function vu(e,t,o){ln.shipCenter.value.copy(o.position);const a=o.rotation.y;if(ls&&Math.abs(Pc-a)<.009)return;if(!ls){const i=Ze()?512:1024,r=new g1(i,i,x1);r.compareFunction=i2,r.minFilter=r.magFilter=Mt,ls=new ao(i,i,{format:vn,depthTexture:r}),Ac=new be(t,mu),ln.deckDepth.value=r}Pc=a,Do.position.set(.72,1,.54).applyAxisAngle(Do.up,-a).multiplyScalar(23),Do.position.y+=5,Do.lookAt(0,5,0),Do.updateMatrixWorld(),ln.deckProjection.value.multiplyMatrices(Do.projectionMatrix,Do.matrixWorldInverse);const s=e.getRenderTarget();try{e.setRenderTarget(ls),e.render(Ac,Do)}finally{e.setRenderTarget(s)}}const Cc=[[.29,.81,1.3],[.53,.61,1.42],[.79,.61,1.47],[1.02,.52,1.51],[1.32,.42,1.56],[1.57,.43,1.58],[1.77,.5,1.59],[2.12,.66,1.6],[2.98,1.15,1.59],[3.43,1.44,1.56],[3.71,1.63,1.5],[3.93,1.91,1.4],[4.02,2.24,1.23],[4.025,2.97,1.23]];function gu(e=!0){const t=[],o=[],n=[],a=e?[-1,-.999,-.975,-.935,-.87,-.76,-.55,-.26,0,.26,.55,.76,.87,.935,.975,.999,1]:[-1,-.94,-.76,0,.76,.94,1];for(const[i,r,l]of e?Cc:Cc.filter((f,c)=>c%2===0||c===13))for(const f of a){const c=Math.abs(f),u=c===1?3.04:r+.24*c*c+Math.pow(c,12)*Math.min(.62,(3-r)*.6),h=t.length/3,d=h-a.length;t.push(f*l,i,-u),o.push(.5+.5*f,(i-.29)/3.735),d>0&&f!==-1&&n.push(d-1,d,h,d-1,h,h-1)}const s=new se;return s.setAttribute("position",new Z(t,3)),s.setAttribute("uv",new Z(o,2)),s.setIndex(n),s.computeVertexNormals(),s}function xu(e){e.scale(.768,.768);const t=e.createLinearGradient(0,0,0,1200);for(const[i,r]of[[0,"#d4d7de"],[.09,"#f6fbff"],[.46,"#edf3fc"],[.54,"#e0e1ec"],[.55,"#894cbe"],[.72,"#753aa7"],[.86,"#5b278c"],[.864,"#363746"],[1,"#191f2c"]])t.addColorStop(i,r);e.fillStyle=t,e.fillRect(0,0,1e3,1200);function o(i,r,l,f=4){const c=new Path2D(i);return e.fillStyle=r,e.fill(c),l&&(e.lineWidth=f,e.strokeStyle=l,e.stroke(c)),c}function n(i,r,l,f,c,u){e.beginPath(),e.roundRect(i,r,l,f,c),e.fillStyle=u,e.fill()}o("M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z","#0b111c","#384250",7);const s=o("M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z","#2d4356","#445363",5);e.save(),e.clip(s),e.globalCompositeOperation="copy",e.fillStyle="rgba(39,57,76,0.706)",e.fillRect(90,180,820,490),e.restore(),n(262,109,476,97,10,"#101a23");for(const i of[278,624])o("M "+i+" 623 l -40 -224 l 8 -1 l 45 226 Z","#0a111c"),n(i-49,307,12,199,5,"#0b1220");e.font="bold 34px Arial",e.textAlign="center",e.fillStyle="#ece7fa",e.fillText("HSL  HRT",500,755),n(345,855,310,302,47,"#202433"),n(368,875,264,224,31,"#080f17");for(const i of[-1,1]){e.save(),e.translate(500,0),e.scale(i,1),o("M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z","#e6ebf0"),o("M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z","#171923","#474557",6);for(const[r,l,f]of[[295,839,32],[386,807,41]])for(const[c,u]of[[1,"#808491"],[.84,"#222433"],[.68,"#c6cdd6"]])e.beginPath(),e.arc(r,l,f*c,0,Math.PI*2),e.fillStyle=u,e.fill();n(281,986,134,25,9,"#101721");for(let r=0;r<4;r++)n(250,1074+r*16,167,6,2,"#111823");e.restore()}}function yu({box:e,part:t,near:o,open:n=!1}){const a="#ebedf4",s="#8147af",i="#202533",r="#193047",l="#a9b0ba",f=Vt/2,c=Vt/4;for(const u of[-1,1]){const h=gu(o);u<0&&h.rotateY(Math.PI),t(h,0,0,u*f,a,8),e(0,.92,u*(f-.47),.46,.32,.76,i),e(0,.94,u*(f-.085),.49,.38,.16,"#424550");for(const d of[-1,1]){const p=new ae(.098,.096,.065,12).rotateX(Math.PI/2);t(p,d*.89,1.415,u*(f-.46),u>0?"#ff2521":"#fff7d4",2),o&&(e(d*1.573,2.66,u*(f-2.58),.046,1.01,.81,r,0,1),e(d*1.566,1.24,u*(f-2.38),.044,.88,1.18,s),e(d*.163,1.08,u*(f-.036),.098,.091,.07,"#ccc9bb"))}}for(let u=0;u<4;u++){let g=function(y,v,x,w,b=0){e(0,y,p,v,x,m,w,0,b)};const h=-f+u*c+(u===0?2.91:.21),d=-f+(u+1)*c-(u===3?2.91:.21),p=(d+h)/2,m=d-h;if(g(.507,2.92,.454,i),n){const y=u===0?[h+4.85,d-2.6]:u===3?[h+2.6,d-4.85]:[p];nu({box:e,part:t,lo:h,hi:d,j:u,doors:y}),g(3.35,3.18,.48,a),g(3.64,3.1,.1,s),g(3.83,2.87,.28,l);for(const v of[-1,1])e(v*1.432,3.846,p,.31,.375,m,a,0,0,0,v*.31)}else{if(g(1.11,3.15,.76,s),g(1.58,3.18,.18,a),g(2.39,3.2,1.44,r,o?5:1),g(3.35,3.18,.48,a),g(3.64,3.1,.1,s),g(3.83,2.87,.28,l),u){const y=h-.21;if(e(0,2.02,y,2.95,3.35,.49,i),o)for(const v of[-.14,0,.14])e(0,2.04,y+v,3.055,3.39,.06,"#46505b")}for(const y of[-1,1]){if(e(y*1.432,3.846,p,.31,.375,m,a,0,0,0,y*.31),!o)continue;const v=u===0?[h+4.85,d-2.6]:u===3?[h+2.6,d-4.85]:[p];for(const x of v){e(y*1.593,1.92,x,.038,2.59,1.62,i);for(const w of[-1,1])e(y*1.615,1.916,x+w*.395,.02,2.51,.755,s),e(y*1.629,2.267,x+w*.395,.014,1.55,.563,r,0,5);e(y*1.608,.64,x,.074,.074,1.56,"#ffd964"),e(y*1.621,3.265,x,.046,.069,1.6,"#98a2aa")}for(let x=h+.23;x<d;x+=1.72)v.some(w=>Math.abs(w-x)<.95)||e(y*1.604,2.39,x,.017,1.44,.125,i);for(const x of[1.73,3.055])e(y*1.6,x,p,.014,.132,m,i);e(y*1.39,4.031,p,.082,.071,m,a)}}for(const y of[-1,1]){const v=p+y*(m*.27);if(e(0,4.058,v,2.38,.22,3.21,"#818995"),!!o){if(e(0,4.2,v,2.26,.17,3.08,"#bdc5cc"),u<2==y<0){for(const x of[-1,1])e(.49*x,4.323,v,.942,.085,2.77,"#99a3b0"),e(.49*x,4.373,v,.748,.018,2.42,"#aeb5bd");e(0,4.3,v+1.32,2.04,.062,.1,i)}else t(new ve(1.9,2.69).rotateX(-Math.PI/2),0,4.295,v,a,4);for(const x of[-1,1])e(x*1.02,4.31,v,.075,.05,2.95,a)}}o&&e(0,3.993,p,1.86,.05,m-.15,"#7a8391")}if(wu(e,t,o),!!o)for(const u of[-f+3.06,-c,0,c,f-3.06]){e(0,.453,u,2.67,.49,3.65,i);for(const h of[-1,1])for(const d of[-1,1])t(new ae(.407,.407,.22,9).rotateZ(Math.PI/2),d*1.28,.414,u+h*1.35,"#363b41")}}function wu(e,t,o){const n="#282c32",a="#8b9094",s="#a44232",i="#42494e";function r(l,f,c,u,h){const d=new q(...f).sub(new q(...l)),p=new ce(c,u,d.length());p.applyQuaternion(new Ca().setFromUnitVectors(new q(0,0,1),d.normalize())),t(p,...l.map((m,g)=>(m+f[g])/2),h)}for(const l of[-1,1]){const f=.56*l,c=[f,4.411,-7.95],u=[f,5.02,-10.51],h=[.41*l,5.635,-8.25];if(e(f,4.344,-9,.115,.118,2.77,i),r(c,u,.081,.099,s),r(u,h,.056,.067,i),e(h[0],5.657,-8.25,.083,.086,.416,a),!o){e(f,4.13,-9,.12,.32,2.53,n);continue}for(const d of[-7.93,-10.07]){const p=[[.084,0],[.063,.043],[.121,.064],[.053,.091],[.113,.121],[.051,.15],[.107,.187],[.056,.213],[.066,.27]];t(new fd(p.map(([m,g])=>new io(m,g)),6),f,4.026,d,"#744235"),e(f,4.035,d,.269,.05,.27,i)}for(const[d,p,m]of[c,u])t(new ae(.098,.098,.159,8).rotateZ(Math.PI/2),d,p,m,a),t(new ae(.051,.051,.041,6).rotateZ(Math.PI/2),d+l*.088,p,m,n);r([f,4.354,-9.6],[.26*l,5.021,-10.51],.037,.044,a),r([.26*l,5.021,-10.51],[.41*l,5.635,-8.25],.03,.032,a)}e(0,4.42,-7.95,1.22,.077,.091,n),e(0,5.02,-10.51,1.2,.073,.072,i),e(0,5.635,-8.25,.95,.072,.077,i);for(const l of[-8.421,-8.079]){e(0,5.724,l,1.716,.072,.067,a),e(0,5.78,l,1.69,.05,.049,n);for(const f of[-1,1])r([f*.831,5.744,l],[f*1.043,5.682,l],.05,.065,a),r([f*1.032,5.69,l],[f*1.174,5.488,l],.048,.053,i)}}function bu(e,t){const o=[],n=[],a=[],s=t?[[.32,.09,.92],[.49,.28,.97],[.79,.35,1],[1.12,.34,1],[1.27,.28,1],[1.6,.245,.994],[2.25,.18,.989],[2.62,.13,.98],[2.94,.085,.967],[3.12,.057,.94]]:[[.32,.08,.92],[.43,.17,.98],[.61,.195,1],[1.2,.17,1],[2.5,.165,.996],[2.94,.15,.994],[3.12,.105,.962]],i=[-1,-.986,-.946,-.886,-.7,-.4,0,.4,.7,.886,.946,.986,1];for(const[l,f,c]of s)for(const u of i){const h=Math.max(0,(Math.abs(u)-.886)/.114),d=f+.14,p=f-d*(1-Math.sqrt(Math.max(0,1-h*h))),m=u*(e/2+.011)*c;o.push(m,l,p),n.push(.5+.499*u,(l-.32)/2.8);const g=o.length/3-1,y=g-i.length;y>0&&u!==-1&&a.push(y-1,y,g,y-1,g,g-1)}const r=new se;return r.setAttribute("position",new Z(o,3)),r.setAttribute("uv",new Z(n,2)),r.setIndex(a),r.computeVertexNormals(),r}const Gr=" 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";function Tc(e,t,o){const n=String(o||"").toUpperCase(),a=s=>Math.max(0,Gr.indexOf(n[s]||" "));e.setXYZW(t,a(0),a(1),a(2),a(3))}function Cf(e,t){const o=t==="tram",n=768,a=896,s=[],i=[];e.save(),e.setTransform(1,0,0,1,0,0),e.lineJoin=e.lineCap="round";function r(k,M,A,_,...D){const C=e.createLinearGradient(k,M,A,_);return D.forEach((T,L)=>C.addColorStop(L/(D.length-1),T)),C}const l=(k,M,...A)=>r(0,k,0,k+M,...A),f=(...k)=>r(0,0,n,0,...k);function c(k,M,A,_,D,C,T,L=1){const I=new Path2D;return I.roundRect(k,M,A,_,D),u(I,C,T,L),I}function u(k,M,A,_=1){return M&&(e.fillStyle=M,e.fill(k)),A&&(e.lineWidth=_,e.strokeStyle=A,e.stroke(k)),k}function h(k,M,A,_){return u(new Path2D(k),M,A,_)}function d(k,M,A,_,D,C=700){e.fillStyle=D,e.font=C+" "+_+"px Arial, sans-serif",e.textAlign="center",e.fillText(k,M,A)}function p(k,M){c(k-4,M-4,8,8,4,"#121c27"),c(k-3,M-3,6,6,3,l(M-3,6,"#d1d6d5","#51606b")),c(k-1.6,M-.7,3.2,1.4,.4,"#29323d")}function m(k,M,A,_){e.save(),e.translate(k,M),e.scale(A,A),e.lineWidth=3.1,e.strokeStyle=_;for(let D=0;D<3;D++)e.beginPath(),e.ellipse(0,0,27,11,D*Math.PI/3,0,Math.PI*2),e.stroke();d("HSL",61,-2,25,_,800),d("HRT",61,22,25,_,800),e.restore()}function g(k,M,A,_){c(k-4,M-4,A+8,_+8,6,"#131924","#677381",1.3);const D=c(k,M,A,_,4,l(M,_,"#ca1120","#ff4644","#dc0716","#990912"));s.push(D);for(let C=k+4;C<k+A-2;C+=6)c(C,M+_*.3,3,_*.32,1,"#ffaf84")}function y(k,M,A,_){const D=e.createRadialGradient(k,M,0,k,M,A);D.addColorStop(0,_?"#91111c":"#5f6361"),D.addColorStop(.54,_?"#bd1421":"#9d9685"),D.addColorStop(.66,_?"#ff4834":"#eec483"),D.addColorStop(.82,_?"#ff1322":"#dd822b"),D.addColorStop(1,_?"#710f1e":"#4a2d21");const C=c(k-A,M-A,2*A,2*A,A,D,"#080f17",3);_&&s.push(C);for(let T=0;T<16;T++){const L=T*Math.PI/8;c(k+A*.75*Math.sin(L)-1.9,M+A*.75*Math.cos(L)-1.9,3.8,3.8,2,_?"#ff9b85":"#f2a14e")}}const v="#111922",x=l(30,590,"#141e27","#0a1119","#101922","#080e14"),w=f("#bccbd7","#f2f7fa","#eaf1f6","#f6f9fa","#c2cfd7"),b=f("#005d48","#007357","#04785a","#007354","#00553f"),z=l(590,75,"#ffe28a","#ffc239","#e9a426"),S=l(838,19,"#485563","#a2b0b9","#505a60");c(0,0,n,a,0,o?b:w),c(0,0,n,47,0,l(0,47,o?"#ffd967":"#eaf2f8",o?"#f6b62f":"#eff6fa",o?"#9c671d":"#aab9c5")),c(0,41,n,6,0,v),c(0,47,n,134,0,x),c(72,57,624,116,12,"#080d12","#29323a",2),c(78,64,612,102,5,"#060a0d");for(const k of[38,678])g(k,17,52,10);function P(k){c(355,k,58,22,9,"#101a23","#586572",1.7),c(374,k+1,20,20,10,"#070b13","#75818a"),c(379,k+5,9,9,5,"#29465a"),c(380,k+5,4,4,2,"#b6d2e7")}if(o){h("M0 166H768V585Q735 631 631 645Q384 672 137 645Q33 631 0 585Z",x),h("M0 578Q41 610 133 622Q384 648 635 622Q727 610 768 578V632Q722 661 632 670Q384 694 136 670Q46 661 0 632Z",z,"#74541f",2);const k=h("M62 197Q62 183 89 183H679Q706 183 706 197L684 514Q680 562 623 570Q384 597 145 570Q88 562 84 514Z",l(183,404,"#152536","#304454","#172e3b","#11202e"),"#344854",4);i.push(k),e.save(),e.clip(k);for(const M of[86,171,500,585])c(M,421,91,157,24,"#162837","#25394a",5),c(M+7,435,77,126,17,"#192e42");for(const M of[151,602])c(M,197,10,247,4,l(197,247,"#3d515a","#676647","#384553")),c(M-8,207,27,13,4,"#15232b");for(let M=0;M<15;M++)c(67,238+M*19,634,1,0,"#67706c55");e.restore(),P(176),g(286,595,196,10);for(const M of[92,676])c(M-46,660,92,139,44,l(660,139,"#064e40","#057457"),"#002c24",2),c(M-38,670,76,122,36,v,"#6e8685",2),y(M,706,29,!0),y(M,763,21,!1),c(M-28,819,56,12,5,"#a62128","#550c11",2);m(353,714,.98,"#f8f6df"),c(176,761,416,92,11,"#176249","#003f36",3),c(180,765,408,85,9,b,"#4d9881",1.5);for(const M of[200,568])p(M,779),p(M,838),c(M+9,790,25,7,3,"#183730");c(302,782,164,92,15,"#123e35","#0a2c25",3),c(315,790,138,84,12,"#142026"),c(324,801,120,59,9,l(801,59,"#455058","#12191e")),c(348,808,72,48,13,"#080f14","#677277",3),c(360,820,48,22,6,"#55626a","#292f32",3),c(0,856,n,9,0,"#e7b847"),c(0,865,n,31,0,l(865,31,"#263638","#101e21"))}else{c(0,171,n,445,0,x),c(0,606,n,52,0,w),c(0,600,n,7,0,"#232e37");const k=c(83,201,602,288,23,l(201,288,"#263744","#1a3043","#0e1e2b"),"#354653",3);i.push(k),e.save(),e.clip(k);for(const M of[100,221,342,463,584])c(M,390,93,131,18,"#0e1f31","#364354",5),c(M+7,396,80,121,15,"#243a50");for(const M of[180,577])c(M,202,9,180,4,"#465059");for(let M=230;M<470;M+=18)c(83,M,602,1,0,"#7f706355");e.restore(),P(173),g(269,509,230,12),c(106,535,556,58,8,"#080f16","#24313a",2);for(let M=0;M<5;M++){const A=538+M*11;c(114,A,540,6,2,l(A,6,"#5b6870","#26313a","#151f28"))}for(const M of[205,381,558])c(M,536,5,55,1,"#151f27");c(105,620,558,186,8,"#9ca8af","#68747e",2),c(110,624,548,176,7,l(624,176,"#e4edf4","#f6f9fb","#dce6ee"));for(const M of[129,639])p(M,644),p(M,786),c(M-8,710,16,30,3,"#56616a"),c(M-5,711,10,24,2,"#bec8cd");m(328,683,1.34,"#007fc5"),h("M463 705H492Q508 705 508 689V685",null,"#1488be",6),c(494,661,28,25,8,"#1488be");for(const M of[500,511])c(M,649,5,16,2,"#1488be");for(const M of[62,706])c(M-35,584,70,222,31,"#151c25","#384a53",3),c(M-29,591,58,207,27,"#35111a"),y(M,623,25,!0),y(M,682,22,!1),c(M-21,715,42,18,6,"#b8c5cb","#51565b",2),g(M-22,746,44,37);c(0,809,n,66,0,l(809,66,"#9aa8b2","#edf4f9","#c2ced8","#7e8d9c")),c(0,870,n,26,0,l(870,26,"#253341","#111821"));for(const M of[59,709])c(M-34,831,68,16,5,"#b12329","#64141c",2);c(287,742,194,61,7,"#182631"),c(295,748,178,42,4,"#e7e8e1","#949fa8",1.5),c(295,748,18,42,1,"#164f9a"),d("FIN",304,782,9,"#fff");for(const M of[323,339,355,393,409,425])c(M,758,11,22,2,"#5c6872");c(375,768,11,4,1,"#49555f"),c(253,820,262,14,5,S);for(const M of[143,229,539,625])p(M,841)}e.globalCompositeOperation="destination-out";for(const[k,M]of[[i,180],[s,100]]){e.fillStyle="rgba(0,0,0,"+(1-M/255)+")";for(const A of k)e.fill(A)}e.restore()}function Mu({bus:e,w:t,end:o,open:n,paint:a,accent:s,box:i,part:r}){const l="#0d131b",f="#24282c",c="#bbc6ca",u=t*.5+.031,h=e?.877:.797,d=[0,.14,.28,.42,.56,.67,.74,h,.911,.956,.982,.996,1],p=d.slice(1).reverse().map(A=>-A).concat(d),m=e?.092:.292,g=e?.25:.476,y=e?.232:.399,v=e?.047:.079,x=A=>y-v*(A-1.31);function w(A,_){const D=Math.max(0,(Math.abs(A)-h)/(1-h)),C=Math.sqrt(Math.max(0,1-D*D));return(_-m*A*A)*C-g*(1-C)}function b(A,_,D=0,C=p){const T=[],L=[],I=[];for(const[E,[V,U,R=1]]of A.entries())for(const[B,N]of C.entries()){T.push(u*N*R,V,-w(N,U)),L.push((C.at(-1)-N)/(C.at(-1)-C[0]),E/(A.length-1));const H=T.length/3-1,te=H-C.length;B&&E&&I.push(te-1,H,te,te-1,H-1,H)}const F=new se;F.setAttribute("position",new Z(T,3)),F.setAttribute("uv",new Z(L,2)),F.setIndex(I),F.computeVertexNormals(),r(F,0,0,o,_,D)}const z=1.36,S=2.57;if(e)b([[.282,-.04,.93],[.305,.146,.973],[.345,.221,.995],[.405,.248],[.97,.25],[1.108,.239]],a),b([[1.108,.239],[1.149,.264],[1.217,.267],[z,x(z)]],l);else{b([[.242,-.21,.86],[.257,.36,.91],[.293,.49,.931],[.356,.54,.945]],l),b([[.356,.54,.945],[.49,.561,.96],[.58,.563,.97],[.786,.551,.99],[.965,.475]],a),b([[.965,.475],[1.045,.464]],s),b([[1.045,.464],[1.273,.431],[z,x(z)]],l);const A=p.filter(_=>Math.abs(_)<=.74);b([[.532,.55],[.554,.627],[.581,.655],[.758,.646],[.792,.613],[.813,.498]],f,0,A),b([[.567,.657],[.586,.659]],"#40474d",0,A);for(const _ of[-1,1])i(_*.887,.671,o-.444,.062,.235,.127,f,.025)}if(n){const A=[],_=[],D=p.filter(T=>Math.abs(T)<=h);for(const[T,L]of D.entries()){const I=L*u,F=-w(L,x(z))+.009,E=e?.17:.4,V=T*5;if(A.push(I,z-.003,F,I,1.403,F+.037,I,1.404,F+.057,I,1.39,E,I,1.16,E),T)for(let U=0;U<4;U++){const R=V-5+U;_.push(R,R+1,R+5,R+1,R+6,R+5)}}const C=new se;C.setAttribute("position",new Z(A,3)),C.setAttribute("uv",new Z(new Float32Array(A.length/3*2),2)),C.setIndex(_),C.computeVertexNormals(),r(C,0,0,o,"#26333e",15)}const P=[[z,x(z)],[S,x(S)]];b(P,"#223849",n?13:1,p.filter(A=>Math.abs(A)<=h));for(const A of[-1,1])b(P,l,0,p.filter(_=>A*_>=h)),i(A*(u-.072),1.955,o+g-.09,.147,1.31,.23,l);b([[S,x(S)],[2.98,x(2.98)]],l,12,p.filter(A=>Math.abs(A)<=h));for(const A of[-1,1])b([[S,x(S)],[2.98,x(2.98)]],l,0,p.filter(_=>A*_>=h));b([[2.98,x(2.98)],[3.026,x(2.98)-.006],[3.101,.075,.989],[3.165,-.056,.961],[3.174,-g,.91]],e?a:"#bac4ca");function k(A,_,D,C,T,L=0,I=0){const F=new li(C,I?18:16).rotateY(Math.PI),E=F.attributes.position;for(let V=0;V<E.count;V++){let U=A+E.getX(V),R=E.getY(V);if(I&&V){const B=V<=9||V===19,N=Math.PI*(B?(V-1)%18/8:1+(V-10)/8);U=A-C*Math.cos(N),R=C*Math.sin(N)+(B?I:-I)}E.setXYZ(V,U,_+R,-w(U/u,D))}F.computeVertexNormals(),r(F,0,0,o,T,L)}function M(A,_,D,C=.012,T=0){const L=new q(...A),I=new q(..._).sub(L),F=new ae(C,C,I.length(),6,1,!0);F.applyQuaternion(new Ca().setFromUnitVectors(new q(0,1,0),I.clone().normalize())),L.addScaledVector(I,.5),r(F,L.x,L.y,o+L.z,D,T)}for(const A of[-1,1]){const _=A*(e?1.014:.694);if(e)k(_,.709,.265,.133,l,0,.148),k(_,.709,.273,.114,"#edfaff",2,.148),k(_,.709,.281,.092,"#162331",0,.148),k(_,.832,.288,.079,c),k(_,.832,.295,.064,"#344354"),k(_,.832,.302,.048,"#e7f8ff",2),k(_,.594,.288,.061,"#576775"),k(_,.594,.294,.046,"#17212b"),k(_,.46,.297,.022,"#ff9b23",2),M([A*.004,.949,-.262],[A*.686,.949,-.241],c,.019),M([A*.686,.949,-.241],[A*.778,1.01,-.227],c,.019),M([A*1.17,2.77,.106],[A*1.5,2.74,-.182],f,.041),M([A*1.5,2.74,-.182],[A*1.58,2.55,-.234],l,.041),i(A*1.58,2.333,o-.232,.207,.536,.202,l,.084),i(A*1.58,2.326,o-.127,.169,.448,.022,"#64869b",.01,1);else{const L=[.34,.46,.56,.66,.74,.797,.843].map(I=>A*I).sort((I,F)=>I-F);b([[1.074,.47],[1.247,.449]],"#3d4a51",0,L),b([[1.092,.477],[1.223,.459]],"#15212c",0,L);for(const I of[_,_-A*.177])k(I,1.158,.479,.074,c),k(I,1.158,.49,.057,"#203043"),k(I,1.158,.5,.041,"#e2f5ff",2);M([A*.8,1.16,-.374],[A*.976,1.16,-.309],"#faffff",.018,2),i(A*1.254,2.738,o+.396,.142,.094,.222,s,.043),i(A*1.312,.867,o+.374,.019,.052,.109,"#ff9212",0,2)}const D=e?A*.93:A*.139-.63,C=e?A*.24:A*.104,T=L=>{const I=C+(D-C)*L,F=1.288+L*(e?.548:1.027);return[I,F,-w(I/u,x(F))-.061]};M(T(0),T(.49),f,.018),M(T(.35),T(.69),l,.013),M(T(.69),T(1),l,.013),k(C,1.287,x(1.287)+.058,.031,l)}if(n&&(e?b([[1.004,.26],[1.101,.258]],a,21,[-.88,-.8,-.71,-.64]):b([[.968,.485],[1.043,.475]],s,21,[-.117,0,.117])),e){for(const D of[-1,1])M([D*.842,.353,-.208],[D*.842,1.103,-.211],"#114372",.006),M([D*.842,.353,-.208],[0,.353,-.242],"#004e89",.007),M([D*1.14,1.198,-.206],[0,1.198,-.28],"#293542",.008);i(0,.499,o-.271,.534,.142,.019,l),i(0,.499,o-.284,.508,.113,.012,"#dae3eb"),i(.228,.499,o-.292,.056,.11,.008,"#184899");const A=new ve(.473,.19).rotateY(Math.PI),_=A.attributes.uv;for(let D=0;D<_.count;D++)_.setXY(D,(604+_.getX(D)*227)/2048,.5+(_.getY(D)-.5)*.705);r(A,0,.751,o-.261,a,20)}}function Tf(e,t,o,n){return n>0?!1:e?o===0||o===5:t===0?o===0||o===3:t===1?o===1||o===4:o===2}function zu({part:e,box:t,w:o,d:n,z:a,j:s,bus:i,panes:r,step:l}){const f=o/2,c="#18212b",u=i?"#fdba38":"#e6b431",h="#aeb6ba",d=(x,w,b,z,S,P,k,M=15,A=0)=>t(x,w,a+b,z,S,P,k,0,M===15?29:M,A),p=-n*.5,m=n*.5,g=.626;d(0,g-.036,0,o-.08,.072,n-.04,"#333f4d",30);for(const x of[-1,1])d(x*(f-.078),.965,0,.112,.84,n-.09,"#485767"),d(0,.965,x*(m-.078),o-.12,.84,.112,"#374552");d(0,2.733,0,o-.065,.094,n-.05,"#d4d7d2");for(const x of[-1,1]){d(.84*x,2.628,0,.49,.136,n-.16,"#b5bdbe"),d(.59*x,2.625,0,.106,.066,n-.18,"#ffeecd",16);const w=s===0?1.27:0;d(.47*x,2.368,w*.5,.034,.034,n-.28-w,u),d((f-.055)*x,1.306,0,.112,.171,n-.27,"#354554");for(const b of[-1,1])d((f-.077)*x,2.012,b*(m-.12),.162,1.567,.275,c,0)}function y(x,w,b,z,S,P,k,M=!1){const A=new ce(z,S,P);A.setIndex(Array.from(A.index.array).filter((_,D)=>D<(M?12:18)||D>=24)),e(A,x,w,a+b,k,29)}function v(x,w,b,z,S,P){const k=i?"#25568a":"#187087",M=i?"#728597":"#6c8387";d(x,P-.05,w,.414,.109,.456,k),d(x,P+.284,w-.225*z,.439,.661,.084,M,15,-.096*z),d(x,P+.292,w-.184*z,.384,.567,.062,k,17,-.096*z),d(x,P+.624,w-.253*z,.419,.087,.114,i?"#264b74":"#944438"),y(x,P+.681,w-.247*z,.279,.033,.055,h),S&&Qs((A,_,D,C,T,L)=>{const I=A.attributes.uv;for(let F=0;F<I.count;F++)I.setXY(F,b,A.attributes.position.getY(F));e(A,_,D,C,T,L===15?19:L)},x,P,a+w,z,b,!1,!0)}for(let x=0;x<r;x++){const w=p+.23+(x+.5)*l;for(const b of[-1,1]){if(Tf(i,s,x,b)){for(const k of[-1,1])d(-f+.24,1.602,w+k*(l*.5-.109),.041,1.954,.042,u),d(-f+.24,1.472,w+k*(l*.5-.109),.088,.142,.077,"#dc4533");d(-f+.198,2.546,w,.159,.18,l-.03,h),d(-f+.196,2.45,w,.129,.025,l-.14,"#fff4d6",16);continue}if(x===0&&s===0)continue;x%2===0&&(d(.47*b,1.602,w-.21,.037,1.966,.037,u),d(.47*b,2.345,w-.21,.073,.065,.069,c),d(.47*b,1.542,w-.21,.068,.107,.081,"#bd3431"));const S=i&&w>2?1.125:.977,P=S-.977;P>0&&d(b*(f-.51),g+P/2,w,.915,P,l-.003,"#394656");for(let k=0;k<2;k++){const M=w+(k-.5)*l*.5,A=!i&&x%3===2?1:-1,_=S+.097;y(b*(f-.51),S-.18,M,.83,.36,.276,"#253341",!0);const D=s*52+x*8+k*4+(b>0?2:0);for(let C=0;C<2;C++){const T=b*(f-.287-C*.452);v(T,M,D+C,A,((D+C)*37+3)%17<(C?4:9),_)}}}}if(!s){let P=function(M,A,_,D,C){d(M,A-.113,_,.046,.169,.054,b),d(M,A,_,D,C,.052,b,15,-.194),d(M,A+.004,_+.028,D-.03,C-.029,.009,"#46667b",16,-.194),d(M,A,_-.027,D*.58,C*.57,.034,z,15,-.194);for(let T=0;T<5;T++)d(M+.019*(T-2),A+.012,_-.046,.007,.04,.008,b,15,-.194)};const x=i?.614:0,w=p+.91,b="#202932",z="#374552",S="#526372";d(x,.986,w-.29,i?1.18:1.26,.73,1.295,b),d(x,1.98,w+.375,i?1.17:1.26,1.46,.092,z);for(const M of[-1,1])d(x+M*.511,1.958,w+.314,.037,1.458,.038,b),d(x+M*.392,2.117,w+.313,.181,.807,.039,"#26303b"),d(x+M*.394,2.115,w+.286,.15,.775,.014,"#16212a"),d(x+M*.394,1.604,w+.284,.156,.036,.033,S),d(x+M*.222,1.734,w+.177,.066,.515,.152,b),d(x+M*.305,1.499,w+.043,.098,.061,.434,b);d(x,2.446,w+.294,.535,.148,.056,b);for(let M=0;M<5;M++)d(x,2.396+.024*M,w+.259,.482,.007,.022,S);if(d(x,1.587,w+.227,.5,.819,.116,i?"#38516c":"#78363a",17),d(x,2.051,w+.186,.344,.202,.149,b),d(x,2.066,w+.102,.293,.156,.024,i?"#37526a":"#82444a",17),d(0,1.297,p+.153,o-.16,.193,.318,"#24303c"),d(x,1.409,p+.282,i?.727:1.286,.211,.37,b),d(x,1.508,p+.27,i?.78:1.333,.047,.46,z),Qs(e,x,1.263,a+w,-1,i?88:17,!0,!0,!i),i){P(x-.333,1.746,p+.411,.209,.183),d(x,1.58,p+.37,.298,.078,.009,"#254559",16,-.24),d(x,1.556,p+.276,.346,.091,.171,"#171f27",15,-.24),e(new ci(.193,.018,6,24).rotateX(-.83),x,1.585,a+w-.417,c,15);const M=(A,_,D,C,T,L,I,F=27)=>d(x+A,1.585+_*Math.cos(.83)+D*Math.sin(.83),w-.417-_*Math.sin(.83)+D*Math.cos(.83),C,T,L,I,F,-.83);M(0,0,-.116,.074,.072,.191,c,15),M(0,0,0,.389,.036,.035,b),M(0,-.106,0,.051,.172,.028,b),M(0,0,.004,.116,.111,.066,z),M(0,0,.038,.108,.103,.008,b),M(0,.01,.043,.039,.009,.003,"#98a7af");for(const A of[-1,1]){M(A*.099,0,.019,.081,.042,.009,S),M(A*.099,0,.024,.077,.038,.005,c);for(const _ of[-.024,0,.024])M(A*.099+_,0,.027,.02,.031,.004,z),M(A*.099+_,.004,.029,.009,.002,.001,"#ccd6dc")}d(x-.246,1.592,w-.453,.144,.012,.014,c)}else{for(const M of[-1,1]){P(M*.381,1.645,p+.237,.292,.179),d(M*.251,1.539,w-.333,.148,.044,.259,b),d(M*.251,1.611,w-.333,.039,.151,.041,S),d(M*.251,1.665,w-.333,.112,.046,.062,b);for(let A=0;A<4;A++)d(M*(.19+.047*A),1.543,p+.389,.029,.026,.026,A===0?"#bc4435":S)}d(0,1.589,p+.317,.378,.111,.008,"#254559",16,-.155),d(0,1.583,p+.242,.419,.142,.133,b,15,-.155)}for(const M of[-1,1])d(x+M*(i?.373:.641),1.494,p+.279,.017,.106,.424,b),d(x+M*(i?.37:.638),1.551,p+.277,.009,.009,.408,S);const k=i?.333:.381;for(const M of i?[-1]:[-1,1]){const A=x+M*k,_=i?1.746:1.645,D=p+(i?.411:.237),C=i?.1045:.146;d(A,_+.089,D+.016,C*2+.008,.012,.069,"#111925",15,-.194);for(let T=0;T<5;T++){const L=A+(T-2)*.028;d(L,_-.077,D+.054,.024,.009,.008,T===0?"#329e89":"#4d5866",15,-.194)}}d(x,1.475,p+.042,i?.751:1.28,.012,.021,S);for(const M of[-1,1]){d(x+M*(i?.299:.493),1.531,p+.162,.123,.012,.141,b);for(let A=0;A<6;A++)d(x+M*(i?.299:.493),1.539,p+.108+A*.019,.108,.006,.007,S)}for(let M=0;M<8;M++)d(x+(M-3.5)*.045,1.516,p+.033,.029,.009,.061,"#101a23")}}function ku(e,t,o,n,a){const s=new Map;function i(d,p,m,g){s.has(d)||s.set(d,[]),s.get(d).push(...p,...m,...g)}const r=Math.PI*2;function l(d,p,m){return[p,d*Math.cos(m),d*Math.sin(m)]}const f=20,c=a?.114:.048,u=a?.132:.143,h=[[.533,-.204,"#242326"],[.533,.006,"#09090a"],[.523,.014,"#19191a"],[.533,.023,"#28282a"],[.533,.049,"#212125"],[.512,.093,"#393839"],[.461,.107,"#29292d"],[.348,.104,"#15161b"],[.315,.093,"#78828c"],[.311,u,"#c4cbd0"],[.283,u-.003,a?"#9aa3ae":"#414954"],[.25,c,"#929ca7"],[.121,c,"#646d77"],[.103,a?.152:.106,a?"#b8c2ca":"#414650"]];for(let d=0;d<f;d++){const p=r*d/f,m=r*(d+1)/f;for(let x=1;x<h.length;x++){const[w,b,z]=h[x-1],[S,P]=h[x],k=l(w,b,p),M=l(w,b,m),A=l(S,P,p),_=l(S,P,m);i(z,k,M,A),i(z,M,_,A)}i("#13151a",l(.533,-.204,m),l(.533,-.204,p),[-.204,0,0]);const[g,y,v]=h.at(-1);if(i(v,l(g,y,p),l(g,y,m),[y,0,0]),d<5||d>=15){const x=l(.6,.026,p),w=l(.6,.026,m),b=l(.519,.025,p),z=l(.519,.025,m);i("#0c1118",x,w,b),i("#0c1118",w,z,b);const S=l(.593,.045,p),P=l(.593,.045,m);i("#43474a",x,w,S),i("#43474a",w,P,S)}}for(let d=0;d<10;d++){const p=r*d/10,m=l(.204,c+.003,p),g=l(.145,c,p+Math.PI/10),y=(v,x,w,b,z)=>{const S=x*Math.cos(z),P=w*Math.sin(z);return[v[0]+b,v[1]+S*Math.cos(p)-P*Math.sin(p),v[2]+S*Math.sin(p)+P*Math.cos(p)]};for(let v=0;v<6;v++){const x=r*v/6,w=r*(v+1)/6,b=y(g,.025,.025,0,x),z=y(g,.025,.025,0,w),S=y(g,.018,.018,.024,x),P=y(g,.018,.018,.024,w);i("#535964",b,z,S),i("#535964",z,P,S),v>0&&v<5&&(i("#222932",y(m,.033,.044,0,0),y(m,.033,.044,0,x),y(m,.033,.044,0,w)),i("#d3d6d4",y(g,.018,.018,.024,0),S,P))}}for(const[d,p]of s){const m=new se;m.setAttribute("position",new Z(p,3)),m.setAttribute("uv",new ke(new Float32Array(2*p.length/3),2)),m.computeVertexNormals(),t<0&&m.rotateY(Math.PI);const g=d==="#0c1118"||d==="#43474a";e(m,t*o,.512,n,d,g?0:14)}}const Su=[[1,4,-2.72,22],[1,4,-2.04,8],[1,2,1.36,34],[1,1,2.67,25],[-1,3,2.7,17],[-1,3,2.03,30]];function Au(e){for(const[t,o,n,a]of Su){let r=function(l,f,c,u,h){const d=l.attributes.uv;for(let p=0;p<d.count;p++)d.setXY(p,a,0);e(l,f,c,u,h,15)};const s=t*(6.82+o*1.44),i=a%2?"#424855":"#354761";Qs(r,n,5.355,s,t,a);for(const l of[-1,1]){const f=n+l*.094;r(new ae(.079,.065,.388,6).rotateX(-t*Math.PI/2),f,5.406,s+t*.187,i),r(new ae(.069,.045,.432,6).rotateX(t*.09),f,5.129,s+t*.37,i),r(new ce(.106,.092,.257),f,4.899,s+t*.426,"#25252a")}}}const Ve="#e8ebe7",Qt="#b7c3ca",la="#d1d9d9",At="#29343a",Na="#1d2428",Ic="#5d706f",cs="#244358",Pu="#e44919",tr="#ffedc2";function _c([e,t,o,n]){const a=t-n,s=o-n;return[[-a,e,-o],[a,e,-o],[t,e,-s],[t,e,s],[a,e,o],[-a,e,o],[-t,e,s],[-t,e,-s]]}function Cu(e,t,o){const n=[],a=[],s=_c(e),i=_c(t);function r(f,c,u){n.push(...f,...c,...u),a.push(0,0,0,c[1]===t[0]?1:0,1,u[1]===t[0]?1:0)}for(let f=0;f<8;f++){const c=(f+1)%8;r(s[f],i[f],i[c]),r(s[f],i[c],s[c]),o&&r([0,t[0],0],i[c],i[f])}const l=new se;return l.setAttribute("position",new Z(n,3)),l.setAttribute("uv",new Z(a,2)),l.computeVertexNormals(),l}function Tu({part:e,box:t,near:o}){const n=[-1,1];function a(i,r){for(let l=0;l<r.length;l++){const[f,c,u]=r[l];e(Cu(i,c,l===r.length-1),0,0,0,f,u),i=c}}if(a([-1.5,3.35,14.4,1.8],[["#342c2b",[.12,3.91,16.3,1.68]],[Na,[.37,4.03,16.55,1.63]],["#aebabc",[.61,4.05,16.68,1.63]],[Na,[.69,4.25,16.9,1.62]],[Na,[.99,4.25,16.9,1.62]],[At,[1.06,4.09,16.73,1.57]],[Ve,[1.95,4.09,16.73,1.57]],[Ic,[2,4.08,16.72,1.56]]]),e(new ve(4.2,.7),0,1.51,16.745,Ve,9),a([1.98,3.69,12.76,.66],[[Qt,[2.19,3.69,12.76,.66]],[Ve,[2.73,3.69,12.76,.66]],[At,[2.81,3.69,12.76,.66]],[cs,[4.17,3.69,12.76,.66],10],[At,[4.26,3.69,12.76,.66]],[Qt,[4.47,3.69,12.76,.66]],[At,[4.5,4.06,14.28,.91]],[Ve,[4.82,4.06,14.28,.91]],[Ic,[4.85,4.05,14.27,.91],29]]),a([4.84,2.38,4.34,.5],[[Qt,[5.2,2.38,4.34,.5]],[Ve,[5.82,2.38,4.34,.5]],[cs,[6.96,2.38,4.34,.5],10],[Qt,[7.22,2.38,4.34,.5]],[Qt,[7.54,3.56,3.42,.85]],[Ve,[8.22,3.56,3.42,.85]],[At,[8.3,3.56,3.42,.85]],[cs,[9.55,3.81,3.67,.85],1],[At,[9.63,3.92,3.79,.87]],[Ve,[9.89,3.92,3.79,.87]],["#b2bdbd",[9.94,3.87,3.74,.87]]]),t(0,11.44,0,.16,3.1,.16,Ve),t(0,11.51,0,3.4,.12,.17,Ve),t(0,13.07,0,.18,.21,.18,tr,0,2),!o)return;Au(e);function s(i,r,l,f,c){const u=Math.ceil(f/1.53);for(let h=0;h<=u;h++){const d=f*(h/u-.5);t(i+(c?0:d),r+.54,l+(c?d:0),.059,1.08,.059,la)}for(const h of[.34,.69,1.08])t(i,r+h,l,c?.068:f,.059,c?f:.068,h===1.08?"#947357":la)}for(const i of n){s(i*3.93,4.85,0,26.64,!0),s(0,4.85,i*14.12,6.32,!1),s(i*3.93,2,i*13.85,2.4,!0),s(-i*3.93,2,i*13.85,2.4,!0),s(0,2,16.5*i,4.94,!1);for(const r of n){for(const f of[.34,.69,1.08]){const c=f===1.08?"#947357":la;e(new ce(1.12,.059,.068).rotateY(r*i*Math.PI/4),r*3.545,4.85+f,i*13.72,c),e(new ce(2.07,.059,.068).rotateY(r*i*Math.PI/4),r*3.2,2+f,i*15.78,c)}t(r*3.13,3.24,i*13.87,.14,2.53,.14,Ve),t(r*3.14,3.98,i*13.34,.13,1.36,.14,Qt,0,0,-i*.81),t(r*2.99,4.41,i*13.57,.48,.09,.21,tr,0,2),t(r*2.56,2.08,i*15.71,.66,.16,.53,At);for(const f of[-.16,.16])e(new ae(.102,.102,.34,8),r*2.56+f,2.33,i*15.71,At),e(new ae(.14,.14,.05,8),r*2.56+f,2.5,i*15.71,Na);t(r*2.38,1.13,i*16.76,.29,1.59,.28,Na,.055),t(r*2.38,1.57,i*16.91,.17,.16,.022,"#eab144");const l=r*5.25;for(const f of[-.54,.54])t(i*3.41,5.08,l+f,.83,.44,.105,Qt),e(new ae(.399,.399,.08,12).rotateX(Math.PI/2),i*3.41,5.58,l+f,At);e(new ae(.38,.38,1.75,12).rotateX(Math.PI/2),i*3.41,5.58,l,Ve),e(new ci(.298,.077,6,24),r*2.54,5.46,i*14.21,Pu);for(const f of n)t(r*2.54+f*.297,5.46,i*14.21,.161,.1,.161,Ve),t(r*2.54,5.46+f*.297,i*14.21,.1,.161,.161,Ve)}for(let r=-8;r<=8;r++)t(i*3.7,3.49,r*1.5,r%4===0?.12:.082,1.6,r%4===0?.23:.095,Ve);for(let r=-2;r<=2;r++)t(r*1.46,3.48,i*12.77,.145,1.6,.107,Ve),t(i*2.39,6.4,r*1.84,.086,1.23,.19,Ve),t(r*1.31,8.925,i*3.552,.08,1.33,.071,la,0,0,i*.197),t(i*3.692,8.925,r*1.24,.071,1.33,.08,la,0,0,0,-i*.197);t(0,3.17,i*12.84,2.34,2.34,.135,At),t(0,3.17,i*12.92,2.17,2.26,.072,Qt);for(const r of n)t(.54*r,3.34,i*12.97,.91,1.57,.048,cs,0,10),t(.22*r,3.03,i*13.02,.051,.48,.063,la),t(r*1.49,6.41,i*4.34,.13,1.24,.11,Qt);t(0,4.27,i*13,1.37,.11,.08,tr,0,2);for(let r=0;r<5;r++)for(const l of n){const f=i*(6.82+r*1.44),c=2.04*l;t(c,5.07,f,2.29,.43,.34,"#35484c");for(let u=-1;u<=1;u++)t(c,5.32,f+u*.17,2.58,.075,.148,"#b28b60",0,28);t(c,5.58,f-i*.26,2.59,.56,.091,"#916e4a",0,27,-i*.14),t(c,5.867,f-i*.299,2.6,.047,.099,"#b18a62",0,28)}t(i*2.26,10.36,0,1.18,.92,1.97,Ve,.09);for(let r=0;r<5;r++)t(i*2.858,10.13+r*.113,0,.056,.064,1.69,At);for(const r of[-.43,.43])e(new ae(.219,.219,.6,12),i*2.26,11.06,r,At),e(new ae(.175,.175,.038,12),i*2.26,11.37,r,Na);t(i*1.53,11.71,0,.15,.25,.16,i<0?"#fa2510":"#16e88b",0,2),t(i*2.97,11,i*1.92,.036,2.2,.036,At),t(0,10.23,i*2.32,.19,.61,.19,Qt),e(new ae(.42,.47,.3,12),0,10.65,i*2.32,Ve),t(0,10.94,i*2.32,2.05,.16,.19,Ve)}t(0,6.22,14.09,.064,2.84,.064,la);for(const i of[!1,!0]){const r=new ve(1.8,1.1,14,4);if(i){const l=r.index.array;for(let f=0;f<l.length;f+=3)[l[f],l[f+1]]=[l[f+1],l[f]];r.computeVertexNormals()}r.translate(.9,0,0).rotateY(-.48),e(r,0,7.02,14.09,Ve,11)}}const or="#c5cdd1",Dt="#8999a1",fs="#d9dfe1",Rn="#34434d",Pt="#4c5d69",po="#a9b5b9",Lc="#29343a",Iu="#6b4035",_u="#c37a45",Lu=new q(0,1,0);function Fu(e,t,o){const n=e/2,a=o/2,s=[];function i(h,d,p){const m=n-d,g=a-d;return[[-m+p,h,-g],[m-p,h,-g],[m,h,-g+p],[m,h,g-p],[m-p,h,g],[-m+p,h,g],[-m,h,g-p],[-m,h,-g+p]]}const r=Math.min(.085,e*.13,o*.13),l=i(0,0,r),f=i(t*.7,0,r),c=i(t,Math.min(t*.32,r*.72),r*.78);for(const[h,d]of[[l,f],[f,c]])for(let p=0;p<8;p++){const m=(p+1)%8;s.push(...h[p],...d[p],...d[m],...h[p],...d[m],...h[m])}for(let h=1;h<7;h++)s.push(...c[0],...c[h+1],...c[h]);const u=new se;return u.setAttribute("position",new Z(s,3)),u.setAttribute("uv",new ke(new Float32Array(2*s.length/3),2)),u.computeVertexNormals(),u}function Du({box:e,part:t,mode:o,w:n,d:a,z:s,j:i}){const r=o==="bus";if(!r&&!(o==="tram"))return;function f(m,g,y,v,x,w,b){e(m,g,s+y,v,x,w,b)}function c(m,g,y,v,x,w=or){return f(m,3.239,g,y-.05,.054,x-.05,Pt),t(Fu(y,v,x),m,3.255,s+g,w),3.255+v}function u(m,g,y,v=Pt){const x=new q(g[0]-m[0],g[1]-m[1],g[2]-m[2]),w=new ae(y,y,x.length(),6,1,!0);w.applyQuaternion(new Ca().setFromUnitVectors(Lu,x.normalize())),t(w,(m[0]+g[0])/2,(m[1]+g[1])/2,s+(m[2]+g[2])/2,v)}function h(m,g,y,v,x,w){t(new ae(v,v,x,8),m,g,s+y,w)}function d(m){h(-.43,3.246,m,.139,.068,Rn),h(-.43,3.303,m,.109,.066,fs),f(.38,3.253,m,.12,.081,.235,Pt),u([.38,3.28,m],[.38,3.57,m+.082],.014,Lc)}function p(m,g,y,v){const x=c(0,m,g,.263,y);t(new ve(v,v*2).rotateX(-Math.PI/2),0,x+.009,s+m,Dt,4);for(const w of[-1,1]){const b=w*(g+v)*.25;f(b,x+.007,m,(g-v)*.37,.017,v*2,Pt);for(let z=-4;z<=4;z++)f(b,x+.024,m+z*v*.208,(g-v)*.36,.021,.047,po);f(0,x+.024,m+w*v*.5,.135,.04,.135,Dt)}}if(r){const m=c(0,-.55,1.93,.268,4.52,fs);for(let y=0;y<4;y++){const v=-2.185+y*1.09;f(0,m+.008,v,1.736,.021,1.055,Dt),f(0,m+.027,v,1.692,.025,1.006,y%2?or:fs)}for(const y of[-1,1])f(y*.971,3.388,-.55,.024,.098,4.18,Dt),f(y*.697,m+.054,-.55,.047,.033,4.18,po),f(y*.54,3.264,1.985,.105,.093,.82,Rn),f(y*.54,3.312,2.095,.148,.037,.092,po);p(3.77,1.89,2.93,1.18);const g=c(0,-3.78,1.16,.089,1.18,Dt);f(0,g+.019,-3.78,1.017,.043,1.059,fs),f(0,g+.05,-4.18,.38,.033,.052,Pt),d(-5.41);return}for(const m of[-1,1]){f(m*(n/2-.138),3.327,0,.065,.222,a-.8,po),f(m*.872,3.261,0,.087,.082,a-.85,Rn),f(m*.872,3.307,0,.042,.034,a-.94,m<0?_u:Dt);for(const g of[-3,-1,1,3])f(m*.872,3.318,g,.13,.048,.077,Dt)}if(i!==1){const m=i===0?-1:1;p(m*1.33,1.57,2.66,1.02);const g=c(0,-m*2.08,1.51,.224,2.73,po);f(0,g+.013,-m*2.08,1.29,.033,2.47,Pt);for(const y of[-1,1]){const v=y*.312;f(v,g+.04,-m*2.08,.585,.035,2.32,or),f(v,g+.066,-m*1.41,.4,.026,.376,Dt)}i===0?d(-3.64):c(.1,3.544,.93,.108,.65);return}for(const m of[-1,1]){c(0,m*3.077,1.46,.206,1.58);for(const g of[-.54,.54]){const y=.52*m;h(y,3.28,g,.093,.138,Iu),h(y,3.293,g,.115,.045,Pt)}f(m*.52,3.396,0,.108,.105,1.47,Pt),f(0,3.402,m*.535,1.27,.086,.091,po)}u([-.59,3.51,-.47],[.59,3.51,-.47],.094,Pt),u([0,3.51,-.47],[0,4.29,1.278],.089,Rn),u([-.392,4.29,1.278],[.392,4.29,1.278],.082,po);for(const m of[-1,1]){const g=m*.325;u([g,3.477,.49],[g,4.29,1.278],.036,Pt),u([g,4.29,1.278],[g,5.286,0],.048,Rn),u([g,3.49,-.47],[g,3.738,.69],.033,po),u([g,3.49,-.47],[g,3.671,.37],.062,Pt),f(g,5.333,0,.087,.14,.338,Dt),f(g,5.416,0,.109,.048,.368,Pt)}u([-.343,5.287,0],[.343,5.287,0],.046,Pt),u([-.325,4.46,1.056],[.325,5.067,.281],.024,Dt);for(const m of[-.141,.141]){f(0,5.435,m,1.535,.044,.058,po),f(0,5.465,m,1.485,.02,.061,Lc);for(const g of[-1,1])u([g*.753,5.438,m],[g*.908,5.393,m],.03,Dt),u([g*.908,5.393,m],[g*1.007,5.234,m],.025,Dt)}}const Un=new q;function Et(e,t,o,n,a,s){const i=2*Math.PI*a/4,r=Math.max(s-2*a,0),l=Math.PI/4;Un.copy(t),Un[n]=0,Un.normalize();const f=.5*i/(i+r),c=1-Un.angleTo(e)/l;return Math.sign(Un[o])===1?c*f:r/(i+r)+f+f*(1-c)}class Js extends ce{constructor(t=1,o=1,n=1,a=2,s=.1){const i=a*2+1;if(s=Math.min(t/2,o/2,n/2,s),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:t,height:o,depth:n,segments:a,radius:s},i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const l=new q,f=new q,c=new q(t,o,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new q,g=.5/i;for(let y=0,v=0;y<u.length;y+=3,v+=2)switch(l.fromArray(u,y),f.copy(l),f.x-=Math.sign(f.x)*g,f.y-=Math.sign(f.y)*g,f.z-=Math.sign(f.z)*g,f.normalize(),u[y+0]=c.x*Math.sign(l.x)+f.x*s,u[y+1]=c.y*Math.sign(l.y)+f.y*s,u[y+2]=c.z*Math.sign(l.z)+f.z*s,h[y+0]=f.x,h[y+1]=f.y,h[y+2]=f.z,Math.floor(y/p)){case 0:m.set(1,0,0),d[v+0]=Et(m,f,"z","y",s,n),d[v+1]=1-Et(m,f,"y","z",s,o);break;case 1:m.set(-1,0,0),d[v+0]=1-Et(m,f,"z","y",s,n),d[v+1]=1-Et(m,f,"y","z",s,o);break;case 2:m.set(0,1,0),d[v+0]=1-Et(m,f,"x","z",s,t),d[v+1]=Et(m,f,"z","x",s,n);break;case 3:m.set(0,-1,0),d[v+0]=1-Et(m,f,"x","z",s,t),d[v+1]=1-Et(m,f,"z","x",s,n);break;case 4:m.set(0,0,1),d[v+0]=1-Et(m,f,"x","y",s,t),d[v+1]=1-Et(m,f,"y","x",s,o);break;case 5:m.set(0,0,-1),d[v+0]=Et(m,f,"x","y",s,t),d[v+1]=1-Et(m,f,"y","x",s,o);break}}static fromJSON(t){return new Js(t.width,t.height,t.depth,t.segments,t.radius)}}const ua={bus:[12.8,2.55,1,"#0074d0","#f4faff"],tram:[28,2.4,3,"#006c50","#fbc038"],train:[Vt,3.2,4,"#7345b9","#e9edfa"],metro:[65,3.15,3,"#fa590b","#ff7620"],ferry:[33.8,8.5,1,"#124067","#f6f7fa"]},jn="#95a7b6",Ue="#101928",ds="#244059",Eu="#dbe6f5",yo=e=>ua[e];function Ru(e,t,o=null){const n=!!o,[a,s,i,r,l]=ua[e],f=[];function c(y,v,x,w,b,z=0){y.index&&(y=y.toNonIndexed()),y.translate(v,x,w);const S=new Te(b),P=new Float32Array(y.attributes.position.count*4);for(let k=0;k<P.length;k+=4)P[k]=S.r,P[k+1]=S.g,P[k+2]=S.b,P[k+3]=z;if(z===22){const{uv:k,portrait:M}=y.attributes;for(let A=0;A<k.count;A++){const _=k.getX(A);k.setXY(A,_+.5+M.getX(A),M.getY(A)),P[4*A+3]=22.25+M.getZ(A)}y.deleteAttribute("portrait")}y.setAttribute("coat",new ke(P,4)),n&&(z===6||z===7)&&o.push(y),z===13?o.push(y):f.push(y)}function u(y,v,x,w,b,z,S,P=0,k=0,M=0,A=0){const _=t&&P?new Js(w,b,z,1,P):new ce(w,b,z);M&&_.rotateX(M),A&&_.rotateZ(A),c(_,y,v,x,S,k)}const h=e==="bus",d=e==="tram",p=e==="ferry",m=a/i;if(e==="train")yu({box:u,part:c,near:t,open:n});else if(p)Tu({part:c,box:u,near:t});else for(let y=0;y<i;y++){const v=(y-(i-1)/2)*m,x=m-(i===1?0:.46),w=s/2,b=(P,k,M,A,_,D=0,C=0)=>u(0,P,v,k,M,A,_,D,C);if(y&&u(0,1.71,v-m/2,s-.22,2.58,.65,"#303742",.12),!t){b(.3,s-.34,.23,x-.57,Ue);for(const P of[-1,1]){const k=new ae(.39,.39,s+.015,8).rotateZ(Math.PI/2);c(k,0,.39,v+P*(h?3.86:x*.3),"#1c2026")}b(.65,s,.84,x,r),b(1.165,s,.19,x,l),b(2.07,s,1.62,x,ds,0,1),b(3.045,s,.33,x,l);for(const P of[-1,1])u(0,3.32,v+P*x*.21,1.53,.32,2.4,"#8997a7");continue}n?b(.418,s-.12,.296,x-.13,Ue):b(.59,s-.24,.64,x-.3,Ue,.18);const z=Math.round(x/1.49),S=(x-.46)/z;if(n){for(const[P,k,M,A,_,D]of[[.749,s,.89,x,r,.105],[1.268,s+.026,.251,x+.031,Ue,.065]]){const C=new Js(k,M,A,1,D),T=C.attributes.normal,L=[];for(let I=0;I<T.count;I+=3)(!(Math.abs(T.getY(I)+T.getY(I+1)+T.getY(I+2))>2.9999)||P<1&&T.getY(I)<0)&&L.push(I,I+1,I+2);C.setIndex(L),c(C,0,P,v,_),C.dispose()}b(2.825,s+.026,.301,x+.031,Ue,.068),b(3.017,s,.206,x,r,.07),zu({part:c,box:u,w:s,d:x,z:v,j:y,bus:h,panes:z,step:S})}else b(1.69,s,2.85,x,r,.23),b(2.07,s+.026,1.84,x+.035,Ue,.21),b(2.11,s+.048,1.26,x-.44,ds,.11,t?5:1);if(b(3.05,s-.018,.25,x-.04,l,.12),n)for(const P of[-1,1])u(P*(w-.01),1.1,v,.066,.14,x-.12,l);else b(1.1,s+.046,.14,x-.12,l,.04);b(.38,s+.04,.105,x-.16,jn),b(3.17,s-.2,.096,x-.41,"#acb6be",.04);for(const P of[-1,1])u(P*(w-.19),3.236,v,.065,.044,x-.72,jn),h&&c(new ve(x-.38,.72).rotateY(P*Math.PI/2),P*(w+.016),.68,v,r,3);if(!h)if(n)for(const P of[-1,1])u(P*(w-.01),.78,v,.055,.035,x-.12,l);else b(.78,s+.035,.035,x-.12,l);if(h||d)Du({box:u,part:c,mode:e,w:s,d:x,z:v,j:y});else{for(let P=-x/2+2;P<x/2-1;P+=5.5){u(0,3.24,v+P,1.78,.07,2.64,"#566575",.03),u(0,3.35,v+P,1.67,.37,2.52,"#b3c2d0",.13),u(0,3.544,v+P,1.34,.04,1.9,"#354759");for(let k=-.8;k<.87;k+=.17)u(0,3.58,v+P+k,1.3,.04,.05,jn)}if(e!=="metro"&&y===1){for(const P of[-1,1])u(0,P===1?3.96:4.71,v,.09,.09,2.25,Ue,0,0,P*.34);u(0,5.08,v-1.05,1.64,.1,.09,jn)}}for(let P of[-1,1]){const k=P*(w+.04);for(let M=0;M<z;M++){const A=v-x/2+.23+(M+.5)*S,_=Tf(h,y,M,P);if(n){const D=d?l:Ue,C=(T,L,I,F,E)=>{const V=new ve(L,F-I).rotateY(P*Math.PI/2);c(V,E,(I+F)*.5,T,ds,13)};if(_){u(k,.844,A,.1,1.05,S-.04,Ue);const T=k+P*.075;for(const I of[-1,1]){const F=A+I*S*.243,E=S*.474;C(F,E-.058,.555,2.526,T);for(const V of[-1,1])u(T,1.515,F+V*(E/2-.031),.055,2.258,.071,D);u(T,2.587,F,.061,.142,E,D),u(T,.465,F,.061,.188,E,D),u(T+P*.033,1.164,F,.022,.046,E,l),u(T,.377,F,.053,.059,E,"#ffb128",2)}u(T,1.52,A,.05,2.36,.053,Ue),u(T,2.663,A,.091,.092,S,Ue);for(const I of[-1,1])u(k,1.526,A+I*(S/2-.016),.135,2.424,.076,Ue);const L=new ae(.062,.062,.025,12).rotateZ(Math.PI/2);c(L,T+P*.049,1.295,A+S*.5-.056,"#62e492",2)}else C(A,S,1.36,2.701,k),M===1&&y===0&&P<0&&(u(k+.047,2.426,A,.085,.38,.882,Ue),c(new ve(.831,.342).rotateY(-Math.PI/2),k-.003,2.426,A,Ue,18)),u(k,2.04,A-S/2,.055,1.51,.086,Ue),u(k,1.372,A,.064,.061,S,Ue),u(k,2.677,A,.063,.071,S,Ue);continue}if(_){u(k,1.52,A,.09,2.4,S-.04,Ue);for(let D of[-1,1])u(k+P*.052,1.6,A+D*S*.238,.028,2.02,S*.41,ds,0,1),u(k+P*.07,1.16,A+D*S*.238,.035,.068,S*.43,l),u(k+P*.07,.374,A+D*S*.238,.035,.07,S*.43,"#ffb32c",0,2)}else u(k,2.07,A-S/2,.055,1.69,.105,Ue),u(k,2.64,A,.04,.055,S-.08,M%4?"#fce5b5":"#eaf6ff",0,2),u(k,1.98,A+.24,.055,.86,.036,"#c7a86c")}if(n&&d){u(k,3.073,v,.053,.195,x-.27,"#455058");for(let M=0;M<4;M++)u(k+P*.031,3.016+.039*M,v,.015,.018,x-.31,Ue);if(u(k,2.869,v,.05,.192,x-.12,l),y)for(let M=0;M<8;M++)u(P*(w-.072),1.68,v-m/2+(M-3.5)*.051,.109,2.63,.036,"#93979b")}for(const M of[-1,1]){const A=v+M*(x*.5-(h?2.54:1.75)),_=(D,C,T,L)=>c(new ae(D,D,C,24).rotateZ(Math.PI/2),P*(w+T),.512,A,L);if(d){u(k,.602,A,.075,.53,1.96,r,.036),u(k+P*.042,.395,A,.028,.067,1.95,Ue),_(.346,.078,-.15,Ue);continue}if(n&&h){ku(c,P,w,A,M<0);continue}_(.533,.11,.01,"#09101a"),_(.51,.19,.012,"#171a22"),_(.31,.22,.015,jn),_(.22,.235,.018,"#445166"),_(.12,.25,.02,Eu),u(k,.62,A-M*.89,.06,.085,.18,"#ffad38",0,2)}}}if(!p&&e!=="train")for(const y of[-1,1]){const v=y*a*.5;if(!t){for(const x of[-1,1])u(x*s*.36,.82,v+y*.046,.42,.18,.1,y<0?"#d8fbff":"#ff2528",0,2);continue}if(y>0&&(d||h)){c(bu(s,d),0,0,v,r,d?6:7);continue}(d||h)&&Mu({bus:h,w:s,end:v,open:n,paint:r,accent:l,box:u,part:c})}const g=qt(f);for(const y of f)y.dispose();return g}function Mo(e,t,o){const n=document.createElement("canvas");n.width=e,n.height=t;const a=n.getContext("2d");o(a);const s=new Nt(n);return s.wrapS=wo,s.anisotropy=4,{value:s}}function zi(e,t,...o){const n=e.createLinearGradient(0,0,0,t);o.forEach((a,s)=>n.addColorStop(s/(o.length-1),a)),e.fillStyle=n}const Uu=Mo(1024,256,e=>{zi(e,256,"#616268","#a09e88","#555c64","#1b232f"),e.fillRect(0,0,1024,256);for(let t=0;t<6;t++){const o=t*1024/6;e.fillStyle="#26323c",e.fillRect(o+4,58,162,136),zi(e,160,"#273c54","#435d72","#1f2636"),e.fillRect(o+10,65,150,120),e.fillStyle="#ead291",e.fillRect(o+18,42,6,168),e.fillStyle="#fff6d6",e.fillRect(o+5,9,156,12);for(let n=0;n<2;n++){const a=o+39+n*73;[1,4,8].includes(t*2+n)&&(e.fillStyle="#28252a",e.beginPath(),e.ellipse(a+25,119,21,26,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(a+25,183,37,48,0,0,Math.PI*2),e.fill()),e.fillStyle="#101f33",e.beginPath(),e.roundRect(a,162,59,101,12),e.fill(),e.fillStyle="#396a91",e.beginPath(),e.roundRect(a+4,166,51,101,9),e.fill(),e.fillStyle="#8ca1ab",e.fillRect(a+12,161,34,6)}}}),If=Mo(1024,256,e=>{zi(e,256,"#779dd3","#e9f4f9","#415066","#161e2d"),e.fillRect(0,0,1024,256);for(let t=0;t<16;t++){const o=t*64,n=28+t*43%59;e.fillStyle=["#696e7b","#8e807b","#617984"][t%3],e.fillRect(o,n,64,178-n),e.fillStyle="#3c4657",e.fillRect(o,n,64,7);for(let a=n+13;a<145;a+=17)for(let s=0;s<4;s++)e.fillStyle=(s+t+a)%7?"#27394f":"#ffcb7e",e.fillRect(o+s*16+3,a,9,12)}}),ju=Mo(2048,128,e=>{zi(e,128,"#007dc5","#0093df","#0068b3","#005396"),e.fillRect(0,0,2048,128),e.fillStyle="#eaf4fb",e.beginPath(),e.moveTo(1320,0),e.bezierCurveTo(1470,0,1500,130,1650,130),e.lineTo(2048,130),e.lineTo(2048,0),e.fill(),e.fillStyle="#0e2b4955";for(let t=14;t<2048;t+=226)e.fillRect(t,0,3,128),e.fillRect(t+175,18,28,5);for(let t=0;t<8;t++)e.fillStyle="#254663",e.fillRect(1840,17+t*10,158,5);e.strokeStyle="#fff",e.lineWidth=4;for(let t=0;t<3;t++)e.beginPath(),e.ellipse(663,61,44,19,t*Math.PI/3,0,Math.PI*2),e.stroke();e.fillStyle="#fff",e.font="bold 51px Arial",e.fillText("HSL",720,78),e.fillStyle="#0c223d",e.fillRect(0,112,2048,16),e.fillStyle="#ffc03b";for(let t=85;t<2048;t+=610)e.fillRect(t,87,28,8)}),qu=Mo(256,512,e=>{e.fillStyle="#27343e",e.fillRect(0,0,256,512);for(let t of[128,384]){e.save(),e.translate(128,t);for(let o=0;o<8;o++)e.fillStyle="#626f7b",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(6,76,45,95),e.lineTo(0,111),e.fill(),e.rotate(Math.PI/4);for(let o=22;o<118;o+=9)e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=o>103?5:3,e.strokeStyle="#96a0ac",e.stroke();e.fillStyle="#99a3ae",e.fillRect(-2,-115,4,230),e.fillRect(-115,-2,230,4),e.beginPath(),e.arc(0,0,17,0,Math.PI*2),e.fill(),e.restore()}}),Vu=Mo(768,896,e=>Cf(e,"bus")),Nu=Mo(768,896,e=>Cf(e,"tram")),Bu=Mo(512,384,e=>{e.fillStyle="#000",e.fillRect(0,0,512,384),e.font="bold 54px Arial",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff";for(let t=1;t<Gr.length;t++)e.fillText(Gr[t],t%8*64+32,Math.floor(t/8)*64+34,53)}),_f=`
 attribute vec4 offsets,grades;
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/${(Vt/4).toFixed(3)};
   vec2 ends=z<0.?values.yx:values.zw;
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/${(Vt/4).toFixed(3)};
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`,yt=new J({uniforms:{daylight:$,...Li,...pe,...P1,...en,waveTime:Be,stern:Mo(768,128,e=>{zi(e,128,"#ccd2d3","#f3f5f2","#dbe0de"),e.fillRect(0,0,768,128),e.fillStyle="#13273c",e.textAlign="center",e.font="bold 80px Arial",e.fillText("SUOMENLINNA II",384,80,728),e.font="bold 31px Arial",e.fillText("HELSINKI  •  HELSINGFORS",384,117)}),frontDisplay:{value:null},trainCab:Mo(768,922,xu),busBack:Vu,tramBack:Nu,digits:Bu,interior:Uu,skyline:If,panel:ju,condenser:qu},vertexShader:`
 #if defined(ARTICULATED) && defined(USE_INSTANCING)
 attribute vec2 hinges;
 #endif
 #if defined(EMU) && defined(USE_INSTANCING)
 ${_f}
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
 float wheelbase=${(Vt/4).toFixed(3)};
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
 ${hu}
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
 ${jr}
 #endif
 #endif
 #if defined(PREVIEW) || (defined(ROUTE_SIGN) && !defined(EMU))
 #define ROAD_FRONT
 uniform sampler2D frontDisplay;
 #ifdef CABIN
 uniform sampler2D nearbyDisplay;
 varying vec3 restHead;
 flat varying vec2 identity;
 ${jr}
 ${fu}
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
 ${z0}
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
 }`});function Wu(e){const t=document.createElement("canvas");t.width=512,t.height=96,Lf(t.getContext("2d"),e);const o=new Nt(t);return o.colorSpace=d2,o.anisotropy=4,o}function Lf(e,t){e.fillStyle="#070d13",e.fillRect(0,0,512,96),e.fillStyle=t.mode==="bus"?"#effaff":"#ffbd48",e.font="bold 76px Arial",e.fillText(t.line,8,76,145),e.font="bold 52px Arial",t.mode==="train"?(e.font="bold 62px Arial",e.fillText((t.to||"").toUpperCase(),94,70,410)):e.fillText(t.to||"",155,66,344)}function $u(){const e=document.createElement("canvas");e.width=256,e.height=768;const t=e.getContext("2d"),o=new Nt(e);o.colorSpace=d2;const n=Array.from({length:16},()=>({last:-1}));let a=0;return{texture:o,begin(){a++},index(s){const i=s.mode+" "+s.line+" "+s.to;let r=n.findIndex(l=>l.key===i);if(r<0){let l=a;if(n.forEach((f,c)=>{f.last<l&&(l=f.last,r=c)}),r<0)return-1;n[r].key=i,t.setTransform(.5,0,0,.5,0,48*r),Lf(t,s),o.needsUpdate=!0}return n[r].last=a,r}}}function Ff(e,t){t.frustumCulled=!1,t.count=0,t.geometry.attributes.position.onUpload(()=>{t.userData.resident=!0}),e.add(t)}function Df(e){for(const t of["offsets","grades"])e.setAttribute(t,new tt(new Float32Array(4096),4))}function Gu(e){const t=new ve(1,1,1,6).rotateX(-Math.PI/2);Df(t);const o=new J({uniforms:{daylight:$},transparent:!0,depthWrite:!1,vertexShader:`
  ${_f}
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
  }`}),n=new Pe(t,o,1024);return Ff(e,n),n}function Ou(e,t,o){const n=Gu(e),a=new ro,s=yt.clone();s.uniforms=yt.uniforms,s.defines={PREVIEW:1};const i=yt.clone();i.uniforms=yt.uniforms,i.defines={ARTICULATED:1,ROUTE_SIGN:1};const r=yt.clone();r.uniforms=yt.uniforms,r.defines={ROUTE_SIGN:1};const l=yt.clone();l.uniforms={...yt.uniforms,trainDisplay:{value:null}},l.defines={EMU:1,ROUTE_SIGN:1};const f=yt.clone();f.uniforms={...yt.uniforms,...$r,...ln},f.defines={DECK:1};const c=new Map,u=new ro,h=su(),d=$u();yt.uniforms.nearbyDisplay={value:d.texture};const p=new Map,m=new Map,g=new Set,y=new Map;let v=!0;const x=new Worker(new URL("/hsl-3d/assets/cabin.worker-DDTJIT6f.js",import.meta.url),{type:"module"});x.onmessage=({data:{mode:R,parts:B}})=>{y.set(R,Vl(B[0])),y.size===4&&(x.terminate(),v=!1)},x.onerror=()=>{x.terminate(),v=!1},x.postMessage("shells");const w=new Set;function b(R=!1){if(w.has(R))return;w.add(R);const B=R?["train"]:["bus","tram"];let N=B.length;const H=new Worker(new URL("/hsl-3d/assets/cabin.worker-DDTJIT6f.js",import.meta.url),{type:"module"});H.onmessage=({data:{mode:te,parts:Y,layout:fe}})=>{const ne=Y.map(Vl);fe&&(ne[0].userData.layout=fe),p.set(te,ne),--N===0&&H.terminate();const ge=z(te,!0,!0);Promise.all([ge,ge.glazing].map(ue=>t.compileAsync(ue,P,e))).then(()=>g.add(te)).catch(()=>console.warn("Cabin detail unavailable"))},H.postMessage(B),H.onerror=()=>{H.terminate(),console.warn("Cabin detail unavailable")}}function z(R,B,N=!1){const H=R+B+N;if(!c.has(H)){R==="ferry"&&B&&du();const te=N?p.get(R):null,Y=new Pe(te?te[0]:B&&y.get(R)||q4(Ru(R,B)),R==="train"?l:R==="tram"?i:R==="bus"?r:R==="ferry"&&B?f:yt,1024);if(R==="tram"&&Y.geometry.setAttribute("hinges",new tt(new Float32Array(2048),2)),R==="ferry"&&Y.layers.enable(2),R==="train"&&Df(Y.geometry),(R==="tram"||R==="bus"||R==="train")&&Y.geometry.setAttribute("lineCode",new tt(new Uint8Array(4096),4)),N&&R!=="train"&&(Y.geometry.setAttribute("motion",new tt(new Float32Array(4096),4).setUsage(ot)),Y.geometry.setAttribute("fleetCode",new tt(new Uint8Array(4096),4))),N){const fe=ue=>{const{vertexShader:Me,fragmentShader:qe,uniforms:Ee,defines:_t}=Y.material;return new J({vertexShader:Me,fragmentShader:qe,uniforms:Ee,defines:{..._t,[ue]:1}})},ne=fe("GLAZING");ne.transparent=!0,ne.depthWrite=!1,ne.side=We,ne.forceSinglePass=!0;const ge=new Pe(te[1],ne,1);ge.instanceMatrix=Y.instanceMatrix;for(const ue of["lineCode","hinges","offsets","grades"]){const Me=Y.geometry.attributes[ue];Me&&ge.geometry.setAttribute(ue,Me)}if(ge.frustumCulled=!1,ge.renderOrder=3,ge.count=0,e.add(ge),Y.glazing=ge,R==="train"){Y.material=fe("CARRIAGE");const ue=Jh(Y.geometry.userData.layout);Y.material.uniforms={...Y.material.uniforms,...ue.uniforms,...h.uniforms},Y.loadLight=ue.load}else{Y.material=fe("CABIN");const ue=cu(R);Y.material.uniforms={...Y.material.uniforms,...ue.uniforms,...h.uniforms},Y.loadLight=ue.load}}Ff(e,Y),c.set(H,Y)}return c.get(H)}const S=new f2,P=new m1(-1,1,1,-1,.1,200);S.background=new Te("#0d192b");let k,M,A;function _(R,B){const N=String(B)+$.value+(R==null?void 0:R.id)+" "+(R==null?void 0:R.line)+" "+(R==null?void 0:R.to);if(N===k||(k=N,M&&(A&&(A.material.map=null),M.dispose(),l.uniforms.trainDisplay.value=null,yt.uniforms.frontDisplay.value=null,M=null),S.clear(),!R)||(R.mode!=="ferry"&&(M=Wu(R),R.mode==="train"?(A||(A=new be(new ve(1.39,.269),_1({map:M})),A.position.set(0,3.535,-Vt/2+1.44),A.rotation.set(.59,Math.PI,0)),A.material.map=M,S.add(A),l.uniforms.trainDisplay.value=M):yt.uniforms.frontDisplay.value=M),B))return;S.add(new be(z(R.mode,!0).geometry,s));const[H,te,Y]=ua[R.mode],fe=H<=34?0:-H/2+10,ne=R.mode==="ferry"?4:1.75;P.position.set(-29,ne+9,fe-22),P.lookAt(0,ne,fe);const ge=(H<=34?H:21)*.87+te*.76+1,ue=Math.min(660,t.domElement.width),Me=Math.floor(ue*.43),qe=t.getPixelRatio();P.left=-ge/2,P.right=ge/2,P.top=ge*.215,P.bottom=-P.top,P.updateProjectionMatrix(),t.setViewport(0,0,ue/qe,Me/qe),t.render(S,P),o.width=ue,o.height=Me,o.getContext("2d").drawImage(t.domElement,0,t.domElement.height-Me,ue,Me,0,0,ue,Me);const Ee=t.getSize(new io);t.setViewport(0,0,Ee.x,Ee.y)}const D=[0,0,0,0],C=[0,0,0,0],T=[-2,-1,1,2];function L(R,B){R.geometry.attributes.offsets.setXYZW(R.count,...B),R.geometry.attributes.grades.setXYZW(R.count,...C)}const I=new WeakMap,F=new gt,E=new v0,V=new Ge,U=(R,B,N,H,te,Y,fe=!1,ne,ge=!1,ue=!1)=>{var al,nl,il;ne&&E.setFromProjectionMatrix(V.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse)),Y<105&&H2(),(Y<500||N||(ne==null?void 0:ne.position.y)<130)&&b(),(N==null?void 0:N.mode)==="train"&&b(!0);const Me=(N==null?void 0:N.mode)==="metro";if(o.hidden=Me,_(Me?void 0:N,ue),ge)return;d.begin();const qe=iu(R,N,H,te,Y,fe),Ee=ne==null?void 0:ne.position,_t=ne?Math.tan(ne.fov*Math.PI/360)/Math.tan(Math.PI/8):1,bn=V4(R,B,N,H,te,Y,Ee);n.count=0;let Ui=0;ln.shipCenter.value.set(0,-100,0);for(const W of c.values())W.count=0;for(const[W,ct]of m)Be.value-ct.last>15&&m.delete(W);for(const W of R){if(W.mode==="metro"||B&&W.mode!==B||Y>5800)continue;const ct=ua[W.mode][0],Ia=W.x-((Ee==null?void 0:Ee.x)??H),kt=W.z-((Ee==null?void 0:Ee.z)??te),sl=Ia*Ia+kt*kt,rl=Math.max(W.mode==="ferry"?8e3:3600,Y*2.7);if(sl>rl*rl&&W!==N)continue;const ji=Q(W.x,W.z),_a=Math.sqrt(sl+(((Ee==null?void 0:Ee.y)??ji+Y)-ji-2)**2),ll=W.mode==="train"&&qe.includes(W);if(ne&&!ll&&W!==N&&W.mode!=="ferry"&&!bn.includes(W)&&_a>85&&(F.center.set(W.x,ji+2,W.z),F.radius=ct*.5+21,!E.intersectsSphere(F)))continue;W.mode==="train"&&_a<145&&!N&&b(!0);const W3=Math.max(0,_a-ct*.25)*_t,$3=g.has(W.mode)&&(W.mode==="bus"||W.mode==="tram"),D0=ll&&g.has("train")?2:t4(W3,I.get(W),$3,W===N);I.set(W,D0);const qi=D0===2,G3=!v||y.has(W.mode)||W===N,Re=z(W.mode,qi||G3&&D0>0,qi);qi&&((al=Re.loadLight)==null||al.call(Re));const ta=-W.angle*Math.PI/180;let oa=ji,Vi=0,Ni=0;const Bi=W.railOffsets??D;if(W.mode==="train"){const at=Math.sin(ta),Wi=Math.cos(ta);for(let Ao=0;Ao<4;Ao++){const co=T[Ao]*Vt/4;C[Ao]=Q(W.x+co*at+Bi[Ao]*Wi,W.z+co*Wi-Bi[Ao]*at)-oa}}else W.mode==="ferry"?{level:oa,slope:Vi,bank:Ni}=F2(W,Be.value):_a<1050&&({slope:Vi,bank:Ni,level:oa}=D2(W,ta,ua[W.mode][0],Q,oa));if(u.rotation.set(Vi,ta,Ni,"YXZ"),u.position.set(W.x,oa+.025,W.z),u.updateMatrix(),Re.material===f&&$.value&&(W===N||!N&&_a<125&&ln.shipCenter.value.y===-100)&&vu(t,Re.geometry,u),bn.includes(W)?N4(W,ta,oa,Vi,Ni,ua[W.mode][0]):_a<850&&W.mode!=="ferry"&&n.count<1024&&(a.position.set(W.x,oa+.12,W.z),a.rotation.copy(u.rotation),a.scale.set(12,1,24+ua[W.mode][0]),a.updateMatrix(),W.mode==="train"&&(L(n,Bi),Ui=n.count+1),n.setMatrixAt(n.count++,a.matrix)),Re.count<1024){if(qi&&W.mode!=="train"){let at=m.get(W.id);if(!at){let co=0;for(const O3 of W.id)co=Math.imul(co^O3.charCodeAt(0),16777619);co=Math.imul(co^co>>>16,2246822507);const cl=W.id.split("-").at(-1);at={number:/^[0-9]{1,4}$/.test(cl)?cl:"",seed:(co>>>0)/4294967296,angle:0},m.set(W.id,at)}Tc(Re.geometry.attributes.fleetCode,Re.count,at.number),at.last=Be.value;const Wi=W.mode==="bus"?pu(at,ta,Be.value,Math.hypot(W.x-at.x,W.z-at.z)):0,Ao=uu(at,W.x,W.z,ta);Re.geometry.attributes.motion.setXYZW(Re.count,Ao,at.seed,W===N?-1:d.index(W),Wi)}if(W.mode==="tram"&&Re.geometry.attributes.hinges.setXY(Re.count,((nl=W.hinges)==null?void 0:nl[0])||0,((il=W.hinges)==null?void 0:il[1])||0),W.mode==="train"&&L(Re,Bi),Re.geometry.attributes.lineCode&&Tc(Re.geometry.attributes.lineCode,Re.count,W.line),W===N&&Re.geometry.attributes.lineCode){const at=Re.geometry.attributes.lineCode;at.setX(Re.count,at.getX(Re.count)+128)}Re.setMatrixAt(Re.count++,u.matrix)}}n.visible=n.count>0||!n.userData.resident,Ui&&(Ct(n.geometry.attributes.offsets,Ui),Ct(n.geometry.attributes.grades,Ui)),n.count&&Ct(n.instanceMatrix,n.count);for(const W of c.values()){const{count:ct,glazing:Ia}=W;if(W.visible=ct>0||!W.userData.resident,Ia&&(Ia.visible=W.visible,Ia.count=ct),!ct)continue;const kt=W.geometry.attributes;kt.motion&&(Ct(kt.motion,ct),Ct(kt.fleetCode,ct)),kt.lineCode&&Ct(kt.lineCode,ct),kt.offsets&&(Ct(kt.offsets,ct),Ct(kt.grades,ct)),kt.hinges&&Ct(kt.hinges,ct),Ct(W.instanceMatrix,ct)}};return U.warmCabins=()=>{b(),b(!0)},U.instruments=h.update,U.ready=R=>g.has(R),U}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o!=null&&o.length&&o.forEach(a=>{const s=Ef(a);n.appendChild(s)}),n},Di=(e,t={})=>{const n={...Xu,...t};return Ef(["svg",n,e])};/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ju=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dp=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Es=new Map,qn=new ro,up=new Te,$1=new ce,Rf=[];for(let e=0;e<24;e++){const t=$1.attributes.normal,o=.48+.42*t.getY(e)+.19*t.getX(e);Rf.push(o,o,o)}$1.setAttribute("color",new Z(Rf,3));const go=new Pe($1,_1({vertexColors:!0}),24e3);go.frustumCulled=!1;go.count=0;const S0=new se,e0=new dd(S0,new J({uniforms:{scale:{value:1}},vertexShader:`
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
 }`,transparent:!0,blending:w1,depthWrite:!1}));e0.frustumCulled=!1;const Rs=new ke(new Float32Array(18e3),3);S0.setAttribute("position",Rs);S0.setDrawRange(0,0);function pp(e){e.add(go,e0)}function Uf(e,t,o,n){const a=Es.get(e),s=Math.max(0,Math.abs(t0-((a==null?void 0:a.x)??(t+.5)*1216))-608),i=Math.max(0,Math.abs(Or-((a==null?void 0:a.z)??(o+.5)*1216))-608);if(s*s+i*i<=(Xr+100)**2&&(t0=1/0),!n){Es.delete(e);return}const r=[];for(let l=0;l<n.length;l+=3)r.push([t*1216+n[l],o*1216+n[l+1],n[l+2]/100]);Es.set(e,{batch:r,x:(t+.5)*1216,z:(o+.5)*1216})}let t0=1/0,Or=1/0,Xr=0,Fc=!1;function mp(e,t,o,n,a){e0.visible=!$.value,e0.material.uniforms.scale.value=a*11;const s=n<.78?470:o<820?870:1480;if(Math.hypot(e-t0,t-Or)<85&&s===Xr&&Fc===$.value)return;Fc=$.value,t0=e,Or=t,Xr=s;let i=0,r=0,l=0;function f(c,u,h,d,p,m,g,y=0){i>=24e3||(qn.position.set(c,l+u,h),qn.rotation.y=y,qn.scale.set(d,p,m),qn.updateMatrix(),go.setMatrixAt(i,qn.matrix),go.setColorAt(i++,up.set(g)))}for(const c of Es.values()){if(Math.abs(c.x-e)>s+624||Math.abs(c.z-t)>s+624)continue;const u=c.batch;for(let[h,d,p]of u){const m=(h-e)**2+(d-t)**2;if(m>s*s||r>=6e3)continue;const g=Math.cos(p),y=-Math.sin(p),v=h+g*.92,x=d+y*.92;if(l=Q(h,d),Rs.setXYZ(r++,v,l+6.99,x),m>660**2)continue;const w=$.value?"#939ca0":"#596175";f(h,3.56,d,.118,7.12,.118,w,p),f(v,7.12,x,.78,.135,.36,$.value?"#555e62":"#947758",p),m<375**2&&(f(h,.37,d,.21,.74,.21,$.value?"#687173":"#404758",p),f(h+g*.33,7.09,d+y*.33,.66,.086,.086,w,p),f(v,7.025,x,.67,.066,.296,$.value?"#c5ced4":"#ffe6b2",p))}}$.value||B4(e,t,Rs.array,r),S0.setDrawRange(0,r),ar(Rs,r),go.count=i,ar(go.instanceMatrix,i),go.instanceColor&&ar(go.instanceColor,i)}function ar(e,t){e.clearUpdateRanges(),t&&(e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0)}const vp=new J({uniforms:{daylight:$},vertexShader:`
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
    }`});function gp(e,t,o){if(!o.some(a=>a>.06))return;const n=new be(t.geometry,vp);return n.position.copy(t.position),n.layers.set(2),e.add(n),n}const xp=new ve(2,2),yp=new J({uniforms:{daylight:$},vertexShader:`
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
    }`});function wp(e,t){const o=new Pe(xp,yp,0);return o.count=t.count,o.instanceMatrix=t.instanceMatrix,o.instanceColor=t.instanceColor,o.layers.set(2),o.boundingSphere=new gt(new q(0,40,0),880),e.add(o),o}const bp=["0_2","0_3","1_2","1_3","0_0","0_1","1_0","1_1","2_2","2_3","3_2","3_3","2_0","2_1","3_0","3_1","-4_2","-4_3","-3_2","-3_3","-4_0","-4_1","-3_0","-3_1","-2_2","-2_3","-1_2","-1_3","-2_0","-2_1","-1_0","-1_1","0_-2","0_-1","1_-2","1_-1","0_-4","0_-3","1_-4","1_-3","2_-2","2_-1","3_-2","3_-1","2_-4","2_-3","3_-4","3_-3","-4_-2","-4_-1","-3_-2","-3_-1","-4_-4","-4_-3","-3_-4","-3_-3","-2_-2","-2_-1","-1_-2","-1_-1","-2_-4","-2_-3","-1_-4","-1_-3","-8_-6","-8_-5","-7_-6","-7_-5","-8_-8","-8_-7","-7_-8","-7_-7","-6_-6","-6_-5","-5_-6","-5_-5","-6_-8","-6_-7","-5_-8","-5_-7","-6_-2","-6_-1","-5_-2","-5_-1","-6_-4","-6_-3","-5_-4","-5_-3","-8_2","-8_3","-7_2","-7_3","-6_2","-6_3","-5_2","-5_3","-8_4","-8_5","-7_4","-7_5","-6_6","-6_7","-5_6","-5_7","-6_4","-6_5","-5_4","-5_5","-4_-6","-4_-5","-3_-6","-3_-5","-4_-8","-4_-7","-3_-8","-3_-7","-2_-6","-2_-5","-1_-6","-1_-5","-2_-8","-2_-7","-1_-8","-1_-7","-4_6","-4_7","-3_6","-3_7","-4_4","-4_5","-3_4","-3_5","-2_6","-2_7","-1_6","-1_7","-2_4","-2_5","-1_4","-1_5","0_-6","0_-5","1_-6","1_-5","0_-8","0_-7","1_-8","1_-7","2_-6","2_-5","3_-6","3_-5","2_-8","2_-7","3_-8","3_-7","0_6","0_7","1_6","1_7","0_4","0_5","1_4","1_5","2_6","2_7","3_6","3_7","2_4","2_5","3_4","3_5","4_-6","4_-5","5_-6","5_-5","4_-8","4_-7","5_-8","5_-7","6_-6","6_-5","7_-6","7_-5","6_-8","6_-7","7_-8","7_-7","4_-4","4_-3","5_-4","5_-3","6_-4","6_-3","7_-4","7_-3","4_2","4_3","5_2","5_3","6_2","6_3","7_2","7_3","-6_8","-6_9","-5_8","-5_9","-4_8","-4_9","-3_8","-3_9","6_8","6_9","7_8","7_9","8_10","8_11","9_10","9_11","8_8","8_9","9_8","9_9"],o0=304,Mp=new Set(bp),pa=Array.from({length:4},()=>({source:{value:null},area:new It(1e6,1e6,0,0)})),zp=Object.fromEntries(pa.map((e,t)=>["roofPage"+t,e.source])),kp={...zp,roofClock:Be,roofArea:{value:pa.map(e=>e.area)}},Sp=`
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
}`,Vn=new q;function Ap(e,t,o,n){const a=e.position;if(t>740||a.y<12)return[];const s=new Map;for(let i=-4;i<=4;i++)for(let r=-6;r<=6;r++){if(Vn.set(r/6.2,i/4.15,0).unproject(e).sub(a).normalize(),Vn.y>=-.025)continue;const l=(Math.min(a.y*.62,23)-a.y)/Vn.y;if(l>625)continue;const f=Math.floor((a.x+Vn.x*l)/o0)+"_"+Math.floor((a.z+Vn.z*l)/o0);Mp.has(f)&&s.set(f,(s.get(f)??0)+(1-.009*r*r)/(1+(l/235)**2))}return[...s].map(([i,r])=>[i,r*(n.has(i)?1.35:1)]).sort((i,r)=>r[1]-i[1]).slice(0,o?3:4).map(([i])=>i)}function jf(e){var o;const t=e.source.value;t&&(t.image.close(),t.dispose()),(o=e.controller)==null||o.abort(),e.controller=null,e.key=null,e.source.value=null,e.area.set(1e6,1e6,0,0)}const qf=new Map;async function Pp(e,t,o){const n=e.controller=new AbortController;e.key=t;let a;try{const s=await _e("/roofs/survey/"+t+".webp",{signal:AbortSignal.any([n.signal,AbortSignal.timeout(14e3)])});if(!s.ok)throw Error(s.status);if(a=await So(await s.blob(),{premultiplyAlpha:"none",resizeWidth:o?1024:2048,resizeQuality:"high"}),await xt(),n.signal.aborted)return;const i=new zt(a);i.flipY=!1,i.anisotropy=o?4:8,i.needsUpdate=!0;const[r,l]=t.split("_").map(Number);e.area.set(r*o0,l*o0,performance.now()*.001,0),e.source.value=i,e.controller=null,a=null}catch(s){n.signal.aborted||(qf.set(t,performance.now()+3e4),jf(e),console.warn("Roof survey unavailable",t,s))}finally{a==null||a.close()}}function Cp(e,t){const o=Ze();if(t>740&&M0())return;const n=Ap(e,t,o,new Set(pa.map(r=>r.key))),a=performance.now();for(const r of pa)r.key&&(n.includes(r.key)?r.area.w=0:r.controller||!n.length||r.area.w&&r.area.w+.26<a*.001?jf(r):r.area.w||(r.area.w=a*.001));if(pa.some(r=>r.controller))return;const s=pa.find(r=>!r.key),i=n.find(r=>!pa.some(l=>l.key===r)&&!(qf.get(r)>a));if(s&&i)return Pp(s,i,o)}function Tp(e,t,o,n,a){function s(u,h,d,p,m,g,y){const v=u-p/2,x=u+p/2,w=h-m/2,b=h+m/2,z=d-g/2,S=d+g/2;for(const P of[v,x])t([P,w,z],[P,w,S],[P,b,S],[P,b,z],y);for(const P of[w,b])t([v,P,z],[x,P,z],[x,P,S],[v,P,S],y);for(const P of[z,S])o(v,x,w,b,P,y)}o(0,e,1.43,8.15,.095,3);for(let u=0;u<60;u++)s((u+.5)*e/60,4.78,.139,.068,6.69,.062,1);for(const u of[2.41,4.92,5.23,7.77])s(e*.5,u,.16,e,.095,.096,1);for(let u=0;u<12;u++){const h=3.12+u*6.82;for(const d of[-1,1])s(h+d*.31,4.85,.539,.442,6.56,.74,4);s(h,2.1,.54,1.16,.83,.76,1)}s(.5*e,8.04,.552,e,.22,.93,4);for(const[u,h]of[[7.5,14.4],[67.6,26.8]])s(u,5.24,1.19,h,.22,2.03,4),s(u,5.09,1.2,h-.05,.08,2,6),s(u,5.22,2.23,h,.139,.068,1);for(const[u,h,d,p]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){s((d+p)/2,u+1.01,h,p-d,.059,.063,1),s((d+p)/2,u+.14,h,p-d,.046,.048,1);for(let m=d;m<p;m+=1.46)s(m,u+.52,h,.033,1.04,.045,1)}const i={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},r=1.96,l=33.57,f=-4.15,c=27.8;s(c,l-.084,f-.16,11.86,.098,.128,1),s(c,l+.77,f-.22,11.86,.075,.075,1);for(const[u,h]of[..."PALACE"].entries()){const d=i[h],p=d.flat(),m=c+(2.5-u)*2.02+.76;s(m-.72,l+.44,f-.22,.075,1.15,.075,1);const g=([v,x],w)=>[m-r*v,l+r*x,w],y=N2(p.flat(),d.length>1?[d[0].length]:[]);for(const v of[f,f-.155]){const x=n(...g(p[0],v),5);for(const w of p.slice(1))n(...g(w,v),5);for(const w of y)a.push(x+w)}for(const v of d)v.forEach((x,w)=>{const b=v[(w+1)%v.length];t(g(x,f),g(b,f),g(b,f-.155),g(x,f-.155),5)})}}const Dc=73,Ec=962.57,Ip=1044.04;function _p(){const e=[],t=[],o=[];function n(h,d,p,m){const g=Ec+h;return e.push(743.07+(g-1004.25)*.06035+p,d,g-p*.06035),t.push(h,d,p,m),e.length/3-1}function a(h,d,p,m,g){const y=e.length/3;for(const v of[h,d,p,m])n(...v,g);o.push(y,y+1,y+2,y,y+2,y+3)}const s=Ip-Ec,i=s/Dc;function r(h,d,p,m,g,y){a([h,p,g],[h,m,g],[d,m,g],[d,p,g],y)}function l(h,d,p){a([0,h,.09],[s,h,.09],[s,h,d],[0,h,d],p)}for(let h=0;h<6;h++){const d=9.74+h*2.965,p=d-.89,m=d+.89;r(0,s,p,m,.09,0);for(let g=0;g<=Dc;g++){const y=g*i;r(y-.041,y+.041,p,m,.162,1);for(const v of[y-.041,y+.041])a([v,p,.09],[v,m,.09],[v,m,.162],[v,p,.162],1)}for(const g of[p,m])l(g,.27,2),r(0,s,g-.034,g+.034,.273,1);r(0,s,m,h===5?26.59:p+2.965,.27,2)}r(0,s,8.15,8.85,.27,2),l(8.15,.27,2),l(26.59,.27,2);for(const h of[0,s])a([h,8.15,.04],[h,26.59,.04],[h,26.59,.27],[h,8.15,.27],2);Tp(s,a,r,n,o);const f=new se;f.setIndex(o),f.setAttribute("position",new Z(e,3)),f.setAttribute("panel",new Z(t,4)),f.computeBoundingBox();const c=new J({uniforms:{daylight:$,...xn,...nn,...pe,waveTime:Be},side:We,vertexShader:`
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
   ${w0}
   ${_i}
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
   }`}),u=new be(f,c);return u.name="Palace · Eteläranta 10",u.layers.enable(1),u}const Lp=`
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
`;function Fp(){const e=[],t=[],o=[],n=[];let a=893;const s=()=>(a=a*16807%2147483647)/2147483647;for(let r=0;r<16;r++)for(let l=0;l<16;l++){const f=(l+s())/16,c=(r+s())/16,u=.061+.055*s(),h=s()*6.283;for(let d=0;d<2;d++){const p=u*(1-d*.114),m=h+d*1.57,g=.106+.051*s(),y=.79+.36*s(),v=e.length/3,x=Math.floor(s()*4);for(const[w,b]of[[-1,0],[1,0],[-1,1],[1,1]])t.push((x+.5+.48*w)*.25,b),e.push(f,w,c),n.push(p,m,g,y);o.push(v,v+1,v+2,v+2,v+1,v+3)}}const i=new se;return i.setAttribute("position",new Z(e,3)),i.setAttribute("blade",new Z(n,4)),i.setAttribute("uv",new Z(t,2)),i.setIndex(o),i}let Rc,Uc;function Dp(){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d");let o=217;const n=()=>(o=o*16807%2147483647)/2147483647;for(let s=0;s<4;s++)for(let i=0;i<36;i++){const r=128*s+20+88*n(),l=n()*2-1,f=128*s+Math.min(119,Math.max(9,r-128*s+l*24)),c=5+51*n(),u=1+n()*2;t.fillStyle="rgb("+Math.round(98+n()*157)+",0,0)",t.beginPath(),t.moveTo(r-u,96),t.quadraticCurveTo(r-u+l*8,c+18,f,c),t.quadraticCurveTo(r+u+l*8,c+18,r+u,96),t.fill()}const a=new Nt(e);return a.premultiplyAlpha=!0,a}function Ep(e,t){const{ground:o,grid:n}=e,s=e.compact?6:10,i=s+6;Uc??(Uc=Dp());const r=new J({uniforms:{daylight:$,waveTime:Be,turf:{value:Uc},dayMap:{value:e.sun},aerial:o.material.uniforms.aerial,base:o.material.uniforms.base},side:We,alphaToCoverage:!0,vertexShader:`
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
  `});Rc??(Rc=Fp());const l=new Pe(Rc,r,i*i);l.position.copy(o.position),l.frustumCulled=!1,l.visible=!1,l.count=0,e.group.add(l),e.blades=l;let f,c;const u=(d,p)=>f4(n,d,p),h=new Ge;return d=>{const p=d.position.x-l.position.x,m=d.position.z-l.position.z;if(p<-s||p>ya+s||m<-s||m>ya+s||Math.abs(d.position.y-u(p,m))>s+3){l.visible=!1;return}const g=Math.floor(p/2),y=Math.floor(m/2);if(g!==f||y!==c){f=g,c=y;let v=0;for(let x=g-i/2;x<g+i/2;x++)for(let w=y-i/2;w<y+i/2;w++){if(x<0||w<0||x>=608||w>=608||(x-g)**2+(w-y)**2>(s/2+2)**2)continue;const b=x*2,z=w*2,S=Math.floor((b+1)*768/ya)+768*Math.floor((z+1)*768/ya);t[S>>3]&1<<(S&7)&&(h.elements[0]=u(b,z),h.elements[1]=u(b+2,z),h.elements[2]=u(b,z+2),h.elements[3]=u(b+2,z+2),h.elements[4]=(x*71+w*937)%1021/1021,h.elements[5]=(x*581+w*43)%1031/1031,h.setPosition(b,0,z),l.setMatrixAt(v++,h))}l.count=v,l.instanceMatrix.needsUpdate=!0}l.visible=l.count>0}}const Vf=new Map,G1=new Map,wa=32,Ha=1216/wa,jc=(e,t)=>Math.round(e*10)+","+Math.round(t*10);function Nf(e,t,o){qc(Vf,e,t),qc(G1,e,o)}function qc(e,{key:t,x:o,y:n},a){if(!(a!=null&&a.length)){e.delete(t);return}const s=new Array(Ha*Ha),i=new Map,r=e===G1?9:6,l=o*1216,f=n*1216;function c(h){var y;const d=Math.max(0,Math.floor((Math.min(h.a,h.u)-l-r)/wa)),p=Math.min(Ha-1,Math.floor((Math.max(h.a,h.u)-l+r)/wa)),m=Math.max(0,Math.floor((Math.min(h.b,h.v)-f-r)/wa)),g=Math.min(Ha-1,Math.floor((Math.max(h.b,h.v)-f+r)/wa));for(let v=m;v<=g;v++)for(let x=d;x<=p;x++)(s[y=v*Ha+x]??(s[y]=[])).push(h)}function u(h,d,p,m){const g=jc(h,d);i.has(g)||i.set(g,[]);const y=Math.hypot(p-h,m-d);if(y<.1)return;const v={a:h,b:d,u:p,v:m,length:y,dx:(p-h)/y,dz:(m-d)/y};return i.get(g).push(v),v}for(let h=0;h<a.length;h+=4){const d=a[h]+1216*o,p=a[h+1]+1216*n,m=a[h+2]+1216*o,g=a[h+3]+1216*n,y=u(d,p,m,g);y&&(y.reverse=u(m,g,d,p),y.reverse.reverse=y,c(y))}for(const h of i.values())for(const d of h){let p=.59;for(const m of i.get(jc(d.u,d.v))||[]){const g=d.dx*m.dx+d.dz*m.dz;g>p&&(p=g,d.next=m)}}e.set(t,{cells:s,left:l,top:f})}const Vc=Array.from({length:4},()=>new Float64Array(2));function Nc(e,t,o){for(let n=0;n<24&&t>e.length&&e.next;n++)t-=e.length,e=e.next;return o[0]=e.a+t*e.dx,o[1]=e.b+t*e.dz,o}const hs=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),Bc=(e,t)=>Math.max(-.49,Math.min(.49,Math.atan2(Math.sin(e-t),Math.cos(e-t))));function Bf(e,t,o,n){const a=e.get(9327+Math.floor(t.x/1216)+"-"+(4742+Math.floor(t.z/1216)));if(!a)return;const s=a.cells[Math.floor((t.x-a.left)/wa)+Ha*Math.floor((t.z-a.top)/wa)];if(!s)return;const i=t.angle*Math.PI/180,r=Math.sin(i),l=-Math.cos(i);let f=1/0,c,u;for(const x of s){const w=x.dx*r+x.dz*l;if(Math.abs(w)<.64)continue;const b=Math.min(x.length,Math.max(0,(t.x-x.a)*x.dx+(t.z-x.b)*x.dz)),z=x.a+b*x.dx,S=x.b+b*x.dz,P=(t.x-z)**2+(t.z-S)**2;if(P>(n?81:36))continue;const k=o?Math.min(n?26:5,Math.abs((z-o.x)*x.dz-(S-o.z)*x.dx)*(n?6:1.6)):0,M=P+12*(1-Math.abs(w))+k;M>=f||(f=M,c=w>0?x:x.reverse,u=w>0?b:x.length-b)}if(!c)return;const h=c.reverse,d=(x,w=0)=>x+u>=0?Nc(c,u+x,Vc[w]):Nc(h,c.length-u-x,Vc[w]);if(n){[t.x,t.z]=d(0);const x=Vt/2,w=d(x/2),b=d(-x/2,1),z=hs(w,b),S=P=>{const[k,M]=d(P);return(k-t.x)*Math.cos(z)-(M-t.z)*Math.sin(z)};return t.railOffsets=[S(x),S(x/2),S(-x/2),S(-x)],t.angle=(360-z*180/Math.PI)%360,{x:t.x,z:t.z}}const p=d(14),m=d(14/3,1),g=d(-14/3,2),y=d(-14,3),v=hs(m,g);return t.x=(m[0]+g[0])*.5,t.z=(m[1]+g[1])*.5,t.angle=(360-v*180/Math.PI)%360,t.hinges=[Bc(hs(p,m),v),Bc(hs(g,y),v)],{x:t.x,z:t.z}}function Rp(e,t){return Bf(Vf,e,t,!1)}function Up(e,t){return Bf(G1,e,t,!0)}function jp(e){const t=[],i=u=>459.96-(u-110)*.0476;function r(u,h,d,p,m,g,y,v=0){const x=new Ca().setFromEuler(new Pa(0,.0475,v,"YXZ"));t.push([new Ge().compose(new q(u,h,d),x,new q(p,m,g)),new Te(y).convertLinearToSRGB()])}const l=82.5/40;for(let u=0;u<=40;u++){const h=110.35+u*l;if(r(h,34.71,i(h)+.99,.088,1.93,.11,11318711),u===40)break;const d=h+l/2;for(const p of[-1,1])r(d,35.04,i(d)+.99,Math.hypot(l,1.18),.063,.075,11318711,p*Math.atan2(1.18,l));r(h,34.18,i(h)+1.48,.11,.14,1.27,6186345)}for(const u of[34.45,35.65])r(151.6,u,i(151.6)+.99,82.64,.092,.125,11318711);for(const u of[133,169.5]){const h=u===133?43.9:28.6;r(u,34.73,i(u)+8,h,.15,.86,6186345);for(const d of[7.6,8.4]){r(u,35.46,i(u)+d,h,.04,.045,3356995);for(let p=-h/2;p<h/2;p+=2.5)r(u+p,34.8,i(u+p)+d,.044,1.42,.043,6186345)}}for(const[u,h,d,p,m]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){r(u,34.84,h,d+.35,1.11,p+.34,3356995),r(u,35.67,h,d,.92,p,11318711),r(u,36.16,h,d+.09,.07,p+.09,m?3356995:14277071);for(const g of[-1,1]){for(let y=0;y<6;y++)r(u+g*d*.5,35.41+.09*y,h,.046,.048,p-.16,6186345);r(u,36.22,h+g*(p*.5-.08),d,.055,.067,6186345)}if(m){for(let g=0;g<20;g++){const y=(g+.5)*Math.PI/10,v=.82*Math.cos(y),x=.82*Math.sin(y);r(u+v,36.26,h+x,.082,.14,.08,11318711)}for(let g=-6;g<=6;g++)r(u,36.22,h+g*.12,2*Math.sqrt(.62-(g*.12)**2),.034,.058,6186345)}else r(u,36.21,h,d,.052,.044,6186345)}const f=new ce;f.setAttribute("part",new y0(new Uint8Array(f.attributes.position.count).fill(6),1));const c=new Pe(f,e,t.length);return t.forEach(([u,h],d)=>{c.setMatrixAt(d,u),c.setColorAt(d,h)}),c.layers.enable(1),c.computeBoundingSphere(),c}function ca(e,t,o,n,a){const s=new ce(t,n-o,a).translate(0,(n+o)/2,0);return s.setAttribute("part",new y0(new Uint8Array(s.attributes.position.count).fill(e),1)),s}const Wf=[qt([ca(0,1.42,-.07,.06,.92),ca(1,1.32,.06,.21,.82)]),qt([ca(0,2.1,-.08,.14,1.28),ca(2,1.96,.14,1.02,1.16),ca(3,2,1.02,1.09,1.19)]),qt([ca(4,.64,-.42,.84,.56),ca(5,.78,.84,.94,.72)])],$f=new J({uniforms:{daylight:$,...pe},vertexShader:`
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
   }`});function qp(){return jp($f)}function Vp(e,t){const o=new Pe(Wf[t],$f,e.length),n=new Ge;for(let r=0;r<e.length;r++){const[l,f,c,u,h,d,,p]=e[r],m=Math.cos(u)*p,g=Math.sin(u)*p,y=t===2?0:h*m+d*g,v=t===2?0:d*m-h*g;n.set(m,0,-g,l,y,p,v,f,g,0,m,c,0,0,0,1),o.setMatrixAt(r,n)}o.layers.enable(1),o.computeBoundingSphere();const{center:a,radius:s}=o.boundingSphere,i=new g0;return i.position.copy(a),o.position.copy(a).multiplyScalar(-1),i.addLevel(o,0),i.addLevel(new Ko,s+780,.03),i}async function Np(e){if(!/^(?:932[5-8]-474[0-4]|9329-474[45])$/.test(e.key)||e.fittings)return;const t=new AbortController,o=e.fittings={controller:t,groups:[]};try{const n=await _e("/roofs/"+e.key+".json",{signal:t.signal});if(!n.ok)throw Error(n.status);const a=await n.json();if(t.signal.aborted)return;for(let s=0;s<Wf.length;s++){const i=a.filter(([l,,f,,,,c])=>c===s&&!(e.copper&&l>175&&l<180&&f>457&&f<463));if(!i.length)continue;const r=Vp(i,s);e.group.add(r),o.groups.push(r)}Zo()}catch(n){t.signal.aborted||console.warn("Roof details unavailable",n)}}function Bp(e){const t=e.fittings;if(t){t.controller.abort();for(const o of t.groups)o.removeFromParent(),o.children[0].dispose();e.fittings=null,Zo()}}const Gf=new io,Wp=new J({uniforms:{daylight:$,viewport:{value:Gf}},transparent:!0,depthWrite:!1,side:We,forceSinglePass:!0,vertexShader:`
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
 }`});function $p(e,t){if(!(t!=null&&t.length))return;const o=new y1;o.setAttribute("position",new Z([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,2,3,0]);const n=new ri(t,8);o.instanceCount=t.length/8,o.setAttribute("startPoint",new Ye(n,3,0)),o.setAttribute("endPoint",new Ye(n,3,3)),o.setAttribute("gauge",new Ye(n,2,6)),o.boundingSphere=new gt(new q(608,55,608),870);const a=new be(o,Wp);a.position.set(e.x*1216,0,e.y*1216),a.onBeforeRender=s=>s.getDrawingBufferSize(Gf),a.visible=!1,e.group.add(a),e.wires=a}function Gp(e,t){const o=[],n=[];function a(u,h,d,p,m){for(const g of[u,h,d,u,d,p])o.push(...g),n.push(m)}function s(u,h,d,p,m){const g=(v,x,w)=>[u+v*m+w*p,h+x,d-v*p+w*m];function y(v,x,w,b,z,S,P,k=0){const M=E=>g(v+(E&1?b:-b)*.5,x+(E&2?z:-z)*.5+(E&4?k:-k)*.5,w+(E&4?S:-S)*.5),A=M(0),_=M(1),D=M(2),C=M(3),T=M(4),L=M(5),I=M(6),F=M(7);a(A,D,C,_,P),a(T,L,F,I,P),a(D,I,F,C,P),a(A,_,L,T,P),a(A,T,I,D,P),a(_,C,F,L,P)}return{pt:g,box:y}}for(const{ux:u,uz:h,stop:d}of e){if(!d)continue;const{x:p,z:m,tail:g}=d,y=Q(p,m),{box:v,pt:x}=s(p,y,m,u,h);for(const w of[-1,1]){const b=w*.762;for(let z=-12;z<g;z+=4){const S=Math.min(z+4,g),P=_=>{const[D,,C]=x(b,0,_);return Q(D,C)-y},k=P(z),M=P(S),A=(k+M)/2;v(b,A+.017,(z+S)/2,.083,.15,S-z,1,M-k),v(b,A+.102,(z+S)/2,.073,.035,S-z,2,M-k)}v(b,.18,2.25,.25,.19,4.14,3),v(b,.33,2.25,.165,.22,4.08,4),v(b,.85,.58,.21,1.08,.29,4),v(b,1.35,1.14,.2,.17,1.43,4),v(b,.874,2.57,.196,.24,2.26,4,-.92),v(b,.86,1.63,.153,.18,1.71,4,.86),v(b,.5,3.8,.26,.23,.49,4);for(const z of[.47,1.15,2.4,3.45,4.04])v(b,.229,z,.34,.23,.149,3),v(b+w*.176,.25,z,.034,.074,.079,2);v(b,1.105,.255,.47,.48,.29,1),v(b,1.105,.114,.52,.52,.15,3),v(b,1.1,.022,.49,.49,.044,0)}for(const w of[.55,1.67,3.84])v(0,w>2?.48:1.32,w,1.53,.174,.159,4);v(0,1.082,.524,2.3,.345,.216,4),v(0,1.107,.388,.79,.292,.061,3),v(0,1.107,.348,.68,.193,.038,5);for(const w of[-1,1])v(w*.24,1.107,.321,.13,.194,.022,6)}const i=Math.atan2(4.55,83.01),{box:r}=s(92.72,0,167.45,Math.sin(i),Math.cos(i));r(-41.56,Ms-.095,18.64,83.16,.22,37.36,7),r(-73.6,6.86,.26,19.1,7.66,.52,8),r(-64,6.86,18.74,.35,7.66,37.45,8),r(-32.08,6.86,37.12,64.16,7.66,.44,8),r(-32.08,4.02,32.26,64.12,.66,9.3,9),r(-32,10.36,.04,64,.58,.39,3),r(-.085,10.36,18.66,.32,.58,37.32,3);for(let u=0;u<5;u++){const h=u===0?.032:-12.54-(u-1)*15.96;r(h,10.15,18.54,.8,.68,37.05,7);for(const d of[1.05,13.54,26.03,36.4])r(h,6.95,d,.56,6.99,.64,7),r(h,4.86,d,.62,1.25,.7,3),r(h,5.46,d,.625,.102,.706,4),r(h,9.71,d,.87,.49,.94,7)}for(let u=0;u<8;u++){const h=-4.63-u*8;for(let d=0;d<6;d++){const p=3.12+d*6.04;r(h,10.28,p,.37,.28,3.66,3),r(h,10.108,p,.28,.09,3.55,10)}}for(let u=0;u<6;u++)r(-32,9.85,1.14+6.04*u,64,.31,.22,3);const l=new se;l.setAttribute("position",new Z(o,3)),l.setAttribute("finish",new y0(n,1));const f=new J({uniforms:{daylight:$,grain:t,...pe},side:We,vertexShader:`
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
    }`}),c=new be(l,f);return c.name="Central station track ends",c.layers.enable(1),c}let Nn;const Of={value:null},Xf={value:!1};let Wc=!1;function Op(e,t,o){oi(),!(Wc||Math.hypot(o.position.x-194,o.position.y-10,o.position.z-361)>300)&&(Wc=!0,Qo("/ravintola.jpg",!0,n=>{Of.value=n,Xf.value=!0}))}function Xp(){if(Nn)return Nn;const e=document.createElement("canvas");e.width=640,e.height=512;const t=e.getContext("2d");t.fillStyle="#072453",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle",t.font="bold 89px Arial",t.fillStyle="#f1f8ff";for(let o=1;o<=19;o++)t.fillText(String(o),128*(o%5)+64,128*Math.floor(o/5)+70,109);return Nn=new Nt(e),Nn.anisotropy=4,Nn}function Hp(e,t,o){e.concourse=o.map(({attributes:a,center:s,radius:i},r)=>{const l=r===1,f=new se;for(const[h,{array:d,itemSize:p}]of Object.entries(a))f.setAttribute(h,new ke(d,p));f.boundingSphere=new gt(new q().fromArray(s),i);const c=new J({uniforms:{daylight:$,...pe,hands:Ch,minerals:mf,...xn,granitePhoto:Of,graniteReady:Xf,signs:{value:Xp()}},transparent:l,depthWrite:!l,vertexShader:`
 varying vec2 plate;attribute vec4 pigment;varying vec4 tint;varying vec3 N,P;
 void main(){plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,3.-pigment.y))/vec2(5.,4.); tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${we}
 ${_i}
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
 gl_FragColor=vec4(airlight(eye,c),${l?".43":"1."});}`}),u=new be(f,c);return r===2&&(e.entrance=u),l||(u.layers.enable(1),u.onBeforeRender=r===2?Op:oi),e.group.add(u),u});const n=Gp(t,e.ground.material.uniforms.grain);n.geometry.computeBoundingSphere(),e.trackEnds=n,e.group.add(n),e.concourse.push(n),J5(e,Q)}const $c=[2558.06,2825.84],Yp=Math.atan2(.0609,.99814),Zp=`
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
#endif`;function Kp(){const e=[],t=[];function o(i,r,l,f,c){for(const u of[i,r,l,i,l,f])e.push(...u),t.push(c)}const n=[[-2.45,1.58,-1,0]];for(let i=0;i<=32;i++){const r=Math.PI*(1-i/32);n.push([2.45*Math.cos(r),6.04+2.45*Math.sin(r),Math.cos(r),Math.sin(r)])}n.push([2.45,1.58,1,0]);for(let i=1;i<n.length;i++){const r=(c,u,h)=>{const[d,p,m,g]=n[c];return[d+m*u,p+g*u,h]},l=i-1,f=i;o(r(l,0,6.8),r(f,0,6.8),r(f,0,19.18),r(l,0,19.18),0);for(const[c,u]of[[6.8,-1],[19.18,1]]){const h=c+u*.27;o(r(l,0,c),r(f,0,c),r(f,0,h),r(l,0,h),1),o(r(l,0,h),r(f,0,h),r(f,.47,h),r(l,.47,h),i%2===0?2:1),o(r(l,.47,h),r(f,.47,h),r(f,.47,c-u*.08),r(l,.47,c-u*.08),1)}}const a=new se;a.setAttribute("position",new Z(e,3)),a.setAttribute("tone",new Z(t,1));const s=new be(a,new J({uniforms:{daylight:$,...pe},side:We,vertexShader:`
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
    }`}));return s.position.set($c[0],0,$c[1]),s.rotation.y=-Yp,s.layers.enable(1),s.layers.enable(2),s}const Gc=[2622.58,2941.96],Qp=Math.atan2(.475,.88),Jp=`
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
#endif`;function em(e){const t=e*1e3%15e3;return t<7700&&t%2500<200}function tm(){const e=[];function a(c,u,h,d,p,m=0){const g=c.index?c.toNonIndexed():c;g.translate(u,h,d);const y=g.attributes.position.count,v=new Float32Array(y*4),x=new Te(p).convertLinearToSRGB();for(let w=0;w<y;w++)v.set([x.r,x.g,x.b,m],4*w);g.setAttribute("finish",new ke(v,4)),e.push(g)}function s(c,u,h,d,p,m=0,g=32){a(new ae(u,c,d-h,g),0,(d+h)/2,0,p,m)}for(const[c,u,h,d]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])a(new ce(u,h,u-.08),-.04,c,.1,d);for(let c=0;c<4;c++){const u=c*Math.PI/2,h=(p,m)=>[Math.sin(u)*p-.04,m,Math.cos(u)*p+.1],d=new ci(1.33,.11,6,40).rotateY(u);a(d,...h(6.095,39.85),13945534);for(const p of[0,Math.PI/2])a(new ce(2.36,.071,.056).rotateZ(p).rotateY(u),...h(6.155,39.85),3425863)}s(1.69,1.56,52.74,53.01,5537916),s(1.69,1.69,53.01,53.15,3425863),s(1.06,1.06,53.13,53.49,5537916),s(.89,.89,53.49,54.53,7509144,1,16),s(1.05,1.05,54.53,54.68,3425863),s(1.08,.24,54.68,55.18,5537916),s(.122,.061,55.16,56.12,3425863);for(let c=0;c<16;c++){const u=c*Math.PI/8;for(const[h,d,p,m]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])a(new ae(m,m,p,6),h*Math.sin(u),d+p/2,h*Math.cos(u),3425863)}for(const c of[53.53,54.04])a(new ci(1.55,.026,5,32).rotateX(Math.PI/2),0,c,0,3425863);const i=new Ko;i.position.set(Gc[0],0,Gc[1]),i.rotation.y=-Qp;const r={value:0},l=new be(qt(e),new J({uniforms:{daylight:$,...pe,lamp:r},vertexShader:`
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
    }`}));l.layers.enable(1),l.layers.enable(2),i.add(l);const f=new be(new ve(1,1),new J({uniforms:{lamp:r,daylight:$},depthWrite:!1,transparent:!0,blending:w1,vertexShader:`varying vec2 v;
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
    }`}));return f.position.y=54,f.layers.enable(2),i.add(f),l.onBeforeRender=()=>{r.value=em(Be.value)?1:0},i.release=()=>{for(const c of i.children)c.geometry.dispose(),c.material.dispose();i.removeFromParent()},i}const Oc=1/(.883**2+.469**2),fa=10266285,Eo=13949146,Bn=3621709,Xc=9868431;function om(){const e=[];function t(a,s,i,r,l,f,c,u=0,h=0,d=0){const p=new Ca().setFromEuler(new Pa(0,-Math.atan2(.469,.883)-u,h,"YXZ")),m=new Ge().compose(new q(-1357+(.883*a-.469*i)*Oc,s,2730+(.469*a+.883*i)*Oc),p,new q(r,l,f));e.push({mat:m,color:c,emit:d})}const o=[[-37.97,67.02,19.24],[-3.44,53.03,25.31],[8.4,50.51,26.29],[23.88,53.07,25.31],[58.42,67.16,19.14]];for(let a=1;a<o.length;a++){let p=function(g,y,v,x,w,b,z,S=0,P=0){t(s+(l-s)*g-Math.sin(u)*v,y,i+(f-i)*g+Math.cos(u)*v,x,w,b,z,u,S,P)};const[s,i,r]=o[a-1],[l,f,c]=o[a],u=Math.atan2(f-i,l-s),h=Math.hypot(l-s,f-i),d=Math.round(h/1.56);p(.5,11.67,.04,h,.33,.41,Bn),p(.5,11.91,.16,h,.14,.21,Eo);const m=Math.atan2(c-r,h);p(.5,(r+c)/2-.32,.1,Math.hypot(h,c-r),.57,.3,fa,m),p(.5,(r+c)/2-.63,.18,Math.hypot(h,c-r),.058,.09,Eo,m,1);for(let g=0;g<d;g++){const y=g/d,v=r+(c-r)*y;p(y,(v+11.62)/2,.035,.063,v-11.62,.145,Bn),g%4===0&&p(y,(v+11.7)/2,.158,.104,v-11.7,.22,fa)}if(a===1||a===4)for(const g of[.18,.55,.88])p(g,6.45,-3,.82,10.48,1.08,Xc),p(g,11.18,-3,1.38,.96,2.1,Bn),p(g,3.06,-3,1.09,1.12,1.37,Xc),p(g,3.72,-3,.93,.27,1.16,15181359)}const n=(a,s,i,r,l,f,c=.18,u=0)=>t(10.415+a,s,-64.64+.00234*a-c,i,r,l,f,.00234,0,u);for(let a=-9;a<=9;a++)n(a*1.55,11.3,.085,16.35,.18,a%3===0?fa:Bn,.088),a%3===0&&n(a*1.55,15.28,.14,8.48,.36,Eo,.24);for(const a of[6.65,10.8,15.2,19.49])n(0,a,29.88,.124,.23,fa,.12);n(0,11.38,29.94,1.15,.42,7424050,.24);for(let a=-95;a<=95;a++)n(a*.155,11.38,.129,1.12,.055,a%3?11500626:11633755,.474);n(0,10.84,29.92,.057,.086,Eo,.49,1),n(0,19.6,30.2,.23,.44,Eo,.16);for(const a of[-9.3,-3.1,3.1,9.3]){n(a,6.23,4.76,.64,1.26,Bn,.72),n(a,5.92,4.54,.08,.23,Eo,1.2,1),n(a,6.22,4.4,.54,.05,9887476,1.37,2);for(const s of[-1,1])n(a+s*2.25,4.48,.14,3.08,1.25,fa,.72),n(a+s*.045,4.48,.075,2.92,.122,fa,.33),n(a+s*1.12,3.34,2.19,.24,.135,fa,.33),n(a+s*1.12,4.44,2.19,.078,.135,Eo,.33),n(a+s*.17,4.4,.046,.64,.077,Eo,.44)}return e}function am(){const e=document.createElement("canvas");e.width=1024,e.height=128;const t=e.getContext("2d");t.fillStyle="#063558",t.fillRect(0,0,1024,128),t.fillStyle="#0078ad",t.fillRect(0,0,160,128),t.textAlign="center",t.fillStyle="#ffffff",t.font="700 91px Arial",t.fillText("T2",80,96),t.font="600 65px Arial",t.fillText("Länsiterminaali",521,87,652),t.font="bold 100px Arial",t.fillText("↑",938,93);const o=new Nt(e);return o.anisotropy=4,o}function nm(e=am()){const t=om(),o=new ce;o.setAttribute("emit",new tt(Float32Array.from(t,s=>s.emit),1));const n=new J({uniforms:{daylight:$,signMap:{value:e},...pe},vertexShader:`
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
    }`});n.addEventListener("dispose",()=>e.dispose());const a=new Pe(o,n,t.length);return t.forEach(({mat:s,color:i},r)=>{a.setMatrixAt(r,s),a.setColorAt(r,new Te(i).convertLinearToSRGB())}),a.computeBoundingSphere(),a.layers.enable(1),a.layers.enable(2),a}const im=`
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
`;function sm(e){if(!e.length||e.length%8)throw Error("Invalid night apertures");const t=new y1,o=new ri(e,8);t.setAttribute("aperture",new Ye(o,4,0)),t.setAttribute("radiance",new Ye(o,4,4)),t.instanceCount=e.length/8,t.setAttribute("position",new Z([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);const n=new ko().setFromBufferAttribute(t.attributes.aperture);t.boundingSphere=n.expandByScalar(16).getBoundingSphere(new gt);const a={value:1},s=new J({uniforms:{height:a,daylight:$},transparent:!0,depthWrite:!1,blending:w1,vertexShader:`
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
    }`}),i=new be(t,s);i.name="Night windows",i.layers.enable(2),i.renderOrder=-3;const r=new It;return i.onBeforeRender=l=>{a.value=l.getCurrentViewport(r).w},i}function rm(e){if(e.nightWindows&&(e.nightWindows.visible=!$.value),$.value||e.nightJob)return;const t=e.nightJob=new AbortController;_e("/city/night/"+e.key+".bin",{signal:t.signal}).then(o=>{if(!o.ok)throw Error(o.status);return o.arrayBuffer()}).then(o=>{if(t.signal.aborted||!o.byteLength)return;let n=new Float32Array(o);if(e.key==="9327-4742"&&(n=h2(n,0)),!n.length)return;const a=sm(n);a.visible=!$.value,e.nightWindows=a,e.group.add(a)}).catch(()=>{t.signal.aborted||console.warn("Using photographic lighting only",e.key)})}function lm(e){var o;(o=e.nightJob)==null||o.abort(),e.nightJob=null;const t=e.nightWindows;t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),e.nightWindows=null)}function cm(e){const t=[],o=[],n=[],a=[],s=e(219.56,399.54),i=new ce,r=new ae(.5,.5,1,12),l=.05786,f=l+Math.PI/4,c=new q,u=new q,h=new Pa;let d=l;function p(v,x,w,b,z,S,P,k,M=0){const A=Math.cos(d),_=Math.sin(d),D=219.56+x*A+b*_,C=399.54+b*A-x*_;h.set(M,d,0,"YXZ");for(const T of v.index.array)c.fromBufferAttribute(v.attributes.position,T),c.set(c.x*z,c.y*S,c.z*P).applyEuler(h),u.fromBufferAttribute(v.attributes.normal,T).applyEuler(h),t.push(c.x+D,c.y+s+w,c.z+C),o.push(u.x,u.y,u.z),n.push(v.attributes.uv.getX(T),v.attributes.uv.getY(T)),a.push(k)}const m=(...v)=>p(i,...v),g=5.98-s;m(0,g-.073,0,7.92,.055,7.92,2);for(let v=0;v<4;v++){d=l+Math.PI/2*v,m(0,g-.147,3.951,8,.296,.113,0),m(0,g-.017,3.955,8,.032,.144,1),m(3.84,(g-.61)/2,3.84,.186,g+.39,.186,0),m(3.85,.106,3.85,.254,.49,.254,1),p(r,3.663,g/2-.13,3.755,.119,g+.23,.119,1);for(const x of[.26,1.58,2.77])m(3.715,x,3.76,.241,.038,.15,0);m(0,g-.23,.094,7.83,.21,.174,0);for(let x=1;x<=5;x++)m(x*.657,g-.102,1.968,.039,.096,3.91,0);m(0,g-.264,2.855,4.35,.055,.046,1)}for(let v=0;v<4;v++){d=l+v*Math.PI/2;for(const x of[-1.724,1.724])m(x,g-.182,2.855,.018,.162,.018,0);m(0,g-.296,2.855,4.35,.014,.025,0)}d=f,m(0,1.228,0,2.648,2.45,2.19,3),m(0,.026,0,2.55,.305,2.14,0),m(0,2.487,0,2.75,.102,2.28,1),m(0,2.56,0,2.77,.061,2.31,0);for(const[v,x,w,b,z]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const S=new ve,P=S.attributes.uv;for(let k=0;k<4;k++){const M=P.getY(k),A=P.getX(k);P.setXY(k,(304+A*641)/1200,1-(w+(b-w)*M)/900)}p(S,0,(v+x)/2,z,2.612,x-v,1,v===.126?4:5)}for(const v of[-1.322,1.322]){for(const x of[-1.086,1.108])m(v,1.317,x,.041,2.49,.044,1);for(let x=0;x<9;x++)m(v,1.29,-.953+x*.225,.019,2.27,.015,0)}for(const v of[-.429,.429])m(v,1.44,1.135,.045,.65,.051,0),m(v,.99,1.146,.025,.225,.039,1);for(const v of[.111,1.765,2.54])m(0,v,1.132,2.686,.032,.048,1);m(0,1.107,1.238,2.776,.046,.33,1),m(0,1.082,1.365,2.778,.028,.049,0);for(const v of[-.707,.707])m(v,2.588,1.186,1.41,.066,.094,1),m(v,2.574,1.209,1.31,.048,.077,6);for(const v of[-1.1,1.1])m(v,2.727,1.12,.041,.225,.041,1);p(r,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),m(0,1.141,-1.099,1.054,2.19,.047,0),m(0,1.141,-1.13,.97,2.128,.035,3);for(let v=0;v<13;v++)m(.07,1.59+v*.029,-1.156,.516,.019,.036,0);for(const v of[-1.06,0,1.06])m(1.369,2.734,v,.035,.15,.043,0);d=l,p(r,3.172,.414,3.657,.549,1.063,.549,1),p(r,3.172,.943,3.657,.561,.078,.561,0),p(r,3.172,.984,3.657,.432,.017,.432,7);const y=new se;for(const[v,x,w]of[["position",t,3],["normal",o,3],["uv",n,2],["kind",a,1]])y.setAttribute(v,new Z(x,w));return y}function fm(e){const t={value:null},o={value:!1},n=new J({uniforms:{daylight:$,...pe,grain:e,picture:t,ready:o},vertexShader:`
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
   }`}),a=new be(cm(Q),n);a.layers.enable(1);let s;return a.updatePhoto=()=>{s??(s=Qo("/rautatieaseman-grilli.jpg",!0,i=>{t.value=i,o.value=!0}))},a.release=()=>{s==null||s.dispose(),a.geometry.dispose(),n.dispose()},a}const dm=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function hm(e={value:null}){const t=[],o=[],n=[];for(const[r,l,f,c,u]of dm){let m=function(v,x,w,b,z){const S=t.length/3;for(const[P,k,M,A=0,_=0]of[v,x,w,b])t.push(r+P*d-M*p,k,l+P*p+M*d),o.push(A,_,z,P);n.push(S,S+1,S+2,S,S+2,S+3)},g=function(v,x,w,b,z,S){m([v,w,z,0,0],[x,w,z,1,0],[x,b,z,1,1],[v,b,z,0,1],S)},y=function(v,x,w,b,z,S=1,P=.162){g(v,x,w,b,z,S);for(const k of[v,x])m([k,w,P],[k,b,P],[k,b,z],[k,w,z],S);for(const k of[w,b])m([v,k,P],[x,k,P],[x,k,z],[v,k,z],S);P>.19&&g(v,x,w,b,P,S)};const h=Math.hypot(c-l,f-r),d=(f-r)/h,p=(c-l)/h;y(0,h,1.66,19.09,.166,0,-.08);for(const[v,x,w,b]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])y(0,h,v,x,w,b);for(let v=0;v<h-.52;v+=.57)y(v,v+.15,17.92,18.82,.38,1,.313);if(u.length>1){const v=r<850?.194:h-.194;y(v-.062,v+.062,2.51,17.92,.47,5,.329);for(let x=3;x<17.5;x+=2.38)y(v-.087,v+.087,x,x+.056,.494,2,.294)}for(const v of u){const x=v/16,w=u.length===1,b=v===39||v===239;for(const[z,S]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const P=z===11.03;if(z===6.51&&w)continue;const k=b&&z===6.51?7.53:z;g(x-.65,x+.65,k,S,.192,3);for(const M of[-1,1]){const A=x+M*.705;y(A-.075,A+.075,k-.06,S+.085,.315),P&&y(A-.055,A+.055,k-.44,k-.08,.37)}if(y(x-.65,x+.65,S,S+.083,.315),y(x-.809,x+.809,k-.137,k,.391),P&&(y(x-.903,x+.903,S+.12,S+.25,.421),y(x-.969,x+.969,S+.25,S+.34,.501),b||w))for(const M of[-1,1]){const A=x+M*.99;m([A,S+.32,.42],[x,S+.89,.42],[x,S+1.02,.42],[A,S+.45,.42],1)}}if(w||b){const z=w?1.27:.723,S=w?6.97:4.99;g(x-z,x+z,2.1,S,.293,4);for(const P of[-1,1]){const k=x+P*.124;y(k-.028,k+.028,3.54,3.91,.37,8,.296);const M=x+P*(z+.15);y(M-.135,M+.135,2.17,S+.16,.48),y(M-.21,M+.21,S-.13,S+.18,.567)}if(y(x-z-.43,x+z+.43,S+.18,S+.41,.62),w){for(const P of[-1,1]){const k=x+P*1.52;y(k-.116,k+.116,2.33,6.83,2.488,2,2.256),y(k-.178,k+.178,2.2,3.012,2.55,1,2.19)}for(const P of[-1,1]){const k=x+P*1.859;m([k,7.165,2.74],[k,7.165,.24],[k,8.295,.24],[k,7.747,1.49],5)}y(x-1.83,x+1.83,6.83,7.17,2.74,5,.24),m([x-1.88,7.17,2.74],[x+1.88,7.17,2.74],[x+1.88,8.295,.24],[x-1.88,8.295,.24],5),y(x-.051,x+.051,18.9,27.34,0,1,-.101);for(let P=0;P<24;P++){const k=(M,A)=>[x+M*.143,24.93+A*2.15,0,M/24,A];m(k(P,0),k(P+1,0),k(P+1,1),k(P,1),6)}}}else g(x-.532,x+.532,3.065,3.84,.236,7),y(x-.61,x+.61,3.84,3.93,.273)}}const a=new se;a.setIndex(n),a.setAttribute("position",new Z(t,3)),a.setAttribute("panel",new Z(o,4));const s=new J({uniforms:{grain:e,daylight:$,...nn,...pe,waveTime:Be},side:We,vertexShader:`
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
  ${w0}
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
  }`}),i=new be(a,s);return i.layers.enable(1),i.name="Pohjoisesplanadi 7",i}function um(){const e=[],t=[],o=[.232,.208,.164],n=[.115,.123,.114],a=[.66,.47,.29],s=[.67,.656,.62],i=[.87,.843,.757],r=[1,.872,.679];function l(h,d,p,m,g,y,v,x=0,w=[0,0,0,0]){const[b,z]=zs((h+d)/2,(g+y)/2),S=d-h,P=m-p,k=y-g,M=new Ge().set(Xo*S,0,Oo*k,b,0,P,0,(p+m)/2,-Oo*S,0,Xo*k,z,0,0,0,1);(x===5?t:e).push({matrix:M,color:v,kind:x,region:w})}const f=[.34,.372,.338],c=[.746,.745,.678];l(.01,40.04,10.72,31.12,.025,.213,f);for(let h=0;h<15;h++){const d=.24+h*2.777;if(l(d-.097,d+.097,10.72,31.12,.202,.443,o),l(d-.052,d+.052,10.72,31.12,.438,.46,f),h!==14)for(let p=0;p<5;p++){const m=11.42+p*4.038;l(d+.114,d+2.665,m,m+2.91,.222,.278,c),l(d+.21,d+2.569,m+.111,m+2.806,.276,.29,n,6),l(d+.108,d+2.67,m-.066,m+.04,.242,.447,f),l(d+.108,d+2.67,m-.095,m-.058,.425,.456,o),l(d+.108,d+2.67,m+2.911,m+2.946,.22,.33,o)}}for(const[h,d]of[[0,25.44],[30.9,40.09]])l(h,d,4.98,10.72,-6.45,-6.32,i);l(25.44,30.9,9.12,10.72,-6.45,-6.32,i),l(25.4,31,5.1,9.42,-12.1,-11.99,a),l(25.4,31,9.15,9.34,-12,-6.34,i),l(25.4,31,5.08,6.35,-12,-6.4,s,4);for(const h of[25.39,30.81]){l(h,h+.12,5.08,9.18,-12,-6.35,i);for(let d=0;d<5;d++)l(h-.04,h+.16,6.1,9.16,-7.2-d,-7.14-d,a)}for(let h=0;h<6;h++)l(25.5,30.81,6.42+h*.38,6.76+h*.38,-11.95,-11.72,i,2,[0,96+h%4*128,1800,124]),l(25.47,30.82,6.36+h*.38,6.42+h*.38,-12,-11.69,a),l(26.02,30.2,9.11,9.16,-6.71-h*.86,-6.63-h*.86,r,1);for(const h of[0,39.96])l(h,h+.13,5,10.73,-6.42,.09,o);l(.01,40.08,5.1,6.35,-6.4,-3.19,s,4),l(.05,16.98,5.02,6.92,-3.18,.09,s),l(16.95,40.03,5.05,6.35,-3.19,.03,s,4),l(0,40.08,9.93,10.04,-6.42,.2,i),l(0,40.08,10.04,10.72,-6.43,.23,o),l(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),l(.03,40.05,9.97,10.06,.18,.27,n);for(let h=1;h<30;h++)l(h*1.345,h*1.345+.009,10.06,10.64,.225,.238,n);l(19,37,10.051,10.641,.24,.253,i,3,[0,0,2048,88]);function u(h,d,p,m,g=!1){l(h,d,p,9.91,m-.025,m,i,5);for(const y of[h,d])l(y-.046,y+.046,p-.04,9.97,m-.09,m+.062,o);for(const y of[p+.06,9.84,...g?[8.76]:[]])l(h,d,y-.044,y+.044,m-.06,m+.055,n);if(g){const y=(h+d)/2;l(y-.038,y+.038,p,8.76,m-.077,m+.068,o);for(const v of[y-.142,y+.142]){l(v-.018,v+.018,6.91,7.77,m+.115,m+.148,[.801,.648,.391]);for(const x of[7.03,7.65])l(v-.016,v+.016,x,x+.03,m+.02,m+.14,o)}l(h+.07,d-.07,8.94,9.43,m+.017,m+.033,i,2,[0,850,1024,160])}}for(let h=0;h<6;h++)u(.17+h*2.78,.17+(h+1)*2.78,6.93,.041);l(16.85,17.04,6.1,10,-3.32,.19,o);for(let h=0;h<8;h++)u(17.06+h*2.85,17.06+(h+1)*2.85,6.098,-3.14,h===3||h===4);for(const h of[22.47,33.47])l(h-.31,h+.31,5.12,9.96,-.73,-.125,s),l(h-.32,h+.32,5.11,6.46,-.75,-.1,n),l(h-.32,h+.32,9.74,9.96,-.75,-.1,o);for(let h=0;h<4;h++)for(let d=0;d<24;d++){const p=.86+d*1.66,m=-.67-h*1.56;l(p-.17,p+.17,9.857,9.94,m-.17,m+.17,n),l(p-.115,p+.115,9.848,9.861,m-.115,m+.115,r,1)}for(let h=0;h<22;h++){if(h>=14&&h<=16)continue;const d=.25+h*1.8,p=-5.85+h%3*.07;l(d,d+.045,6.16,9.14,-6.28,p+.04,a);for(let m=0;m<7;m++){const g=6.25+m*.407;l(d,d+1.79,g,g+.044,-6.29,p+.04,a),l(d+.05,d+1.78,g+.045,g+.406,-6.26,p,i,2,[(h*3+m)%4*512,96+128*((h+m)%4),505,124])}l(d,d+1.79,9.13,9.2,-6.3,p+.1,a)}for(let h=0;h<11;h++){const d=h<6?.61+h*2.78:17.65+(h-6)*2.84+(h>=9?5.7:0),p=h<6?-.43:-3.7,m=h<6?6.96:6.23;l(d,d+1.85,m,m+.52,p-.91,p,a);for(let g=0;g<3;g++){const y=m+.52+g*.32,v=p-g*.305;l(d-.035,d+1.89,y,y+.04,v-.33,v+.04,i);for(let x=0;x<6;x++){const w=d+.047+x*.303,b=.165+.035*((x+g+h)%3),z=(h*7+g*3+x*5)%16;l(w,w+b,y+.04,y+.285+b*.3,v-.115,v-.044,i,2,[z*128+2,642,124,188])}}}return{solids:e,glass:t}}const pm=`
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
 }`,mm=`
 uniform bool daylight,ready;
 uniform sampler2D grain,ink;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 ${we}
 ${ye}
 ${_i}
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
 }`;function vm(e,t){const o=new Ko;e.add(o);const n={value:!1},a={value:null},{solids:s,glass:i}=um();for(const r of[s,i]){const l=new ce;l.setAttribute("kind",new tt(Float32Array.from(r,u=>u.kind),1)),l.setAttribute("crop",new tt(new Float32Array(r.flatMap(u=>u.region)),4));const f=new J({vertexShader:pm,fragmentShader:mm,uniforms:{...pe,...xn,daylight:$,grain:t??{value:null},ink:a,ready:n},transparent:r===i,depthWrite:r!==i}),c=new Pe(l,f,r.length);r.forEach(({matrix:u,color:h},d)=>{c.setMatrixAt(d,u),c.setColorAt(d,new Te(...h))}),c.name=r===i?"Bookstore glass":"Kirjatalo",r===i?c.renderOrder=-1:c.layers.enable(1),o.add(c)}return fi(o,[Go(...zs(20,.29),Oo,Xo,39.2,11.42,30.52,.62),Go(...zs(8.5,.041),Oo,Xo,16.7,6.93,9.91),Go(...zs(28.46,-3.14),Oo,Xo,22.8,6.18,9.91)]),typeof document<"u"&&(a.value=Qo("/kirjatalo.webp",!1,()=>{n.value=!0})),()=>{var r;fi(o,null),o.removeFromParent();for(const l of o.children)l.geometry.dispose(),l.material.dispose(),l.dispose();(r=a.value)==null||r.dispose()}}const gm="9326-4741-15-18652-9482";function xm(e){const t=[],o=[.855,.837,.781],n=[.632,.624,.595],a=[.295,.285,.255],s=[.52,.535,.516];function i(u,h,d,p,m,g,y){t.push({x:(u+h)/32,y:-(d+p)/32,z:(m+g)/2,w:(h-u)/16,h:(p-d)/16,d:g-m,color:y})}i(1,774,9,287,-.045,.027,[.856,.815,.709]),i(1,774,7.8,9.3,.01,.16,s),i(1,774,286,287,.012,.12,n);for(const[u,h,d]of[[51,109,66],[207,294,252],[390,477,435],[572,658,617]]){i(u,h,9,58,.028,.111,n);for(const[p,m]of[287,242,197,151,106].map((g,y)=>[g,y])){i(u,h,p-3,p,0,1.63,n),i(u,h,p-18,p-2,1.5,1.61,o),i(u,h,p-18.7,p-18,1.47,1.65,s),i(u,h,p-3.7,p-3,1.615,1.643,a);for(const g of[u,h-1.6])i(g,g+1.6,p-18,p-3,.02,1.51,o),i(g-.25,g+1.85,p-18.7,p-18,0,1.55,s);for(let g=u+14;g<h-2;g+=14)i(g,g+.29,p-18,p-4,1.609,1.621,n);if(i(d-12,d+12,p-46,p-3,.04,1.53,o),i(d+11,d+12.6,p-45,p,1.5,1.665,s),Math.sin(m*37+h)>.26){i(h-14,h-3,p-19,p-14,1.61,1.84,[.5,.273,.185]),i(h-14.4,h-2.6,p-20,p-19,1.6,1.86,[.29,.17,.126]);for(let g=0;g<45;g++){const y=g*2.39996+m+h,v=h-13.9+g%9*1.21,x=1.65+Math.sin(y)*.67,w=g%8===0;i(v,v+.94,p-20-x*1.52,p-19.8,1.71,1.75,w?[.83,.21,.157]:[.16+.065*Math.sin(y),.32+.11*Math.cos(y),.109]),t.at(-1).tilt=y}}}i(u-1,h+1,58,62,0,1.71,n),i(u-1,h+1,57.4,59,0,1.74,a)}for(const u of[6,150,332,514,695,773]){i(u,u+1.6,7,301,.015,.133,a);for(let h=18;h<286;h+=45)i(u-.18,u+1.78,h,h+1,.012,.15,s)}const r=new J({uniforms:{daylight:$,...pe,grain:e},vertexShader:`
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
 }`}),l=new Pe(new ce,r,t.length),f=.81942387,c=-.57318803;return t.forEach(({x:u,y:h,z:d,w:p,h:m,d:g,color:y},v)=>{if(l.setMatrixAt(v,new Ge().set(c*p,0,f*g,-781.120387+c*u+f*d,0,m,0,29.555105+h,-f*p,0,c*g,-815.103864-f*u+c*d,0,0,0,1)),t[v].tilt!==void 0){const x=t[v].tilt,w=new Ge;l.getMatrixAt(v,w);const b=new Ge().makeRotationFromEuler(new Pa(.87*Math.sin(x),x,.7*Math.cos(x)));w.scale(new q(1/p,1/m,1/g)).multiply(b).scale(new q(p,m,g)),l.setMatrixAt(v,w)}l.setColorAt(v,new Te(...y))}),l.name="Ruusulankatu balconies",l.layers.enable(1),l}const ym={"17-74615-37938":198,"17-74615-37939":32,"17-74615-37940":19,"17-74615-37943":7,"17-74616-37936":15,"17-74616-37937":25,"17-74616-37938":5,"17-74616-37944":16,"17-74617-37944":17,"17-74618-37936":22,"17-74619-37936":106,"17-74619-37939":216,"17-74619-37940":128,"17-74619-37943":289,"17-74620-37935":24,"17-74620-37936":80,"17-74620-37944":6,"17-74621-37935":36,"17-74622-37935":63,"17-74623-37938":133,"17-74623-37939":35,"17-74623-37941":74,"17-74624-37940":73,"17-74624-37942":98,"18-149234-75875":211,"18-149235-75874":24,"18-149240-75876":62,"18-149240-75877":4,"18-149241-75876":33,"9325-4740-15-18649-9480":6,"9325-4740-15-18650-9480":1283,"9325-4740-15-18650-9481":110,"9325-4740-15-18651-9480":797,"9325-4740-15-18651-9481":2561,"9325-4741-15-18651-9482":305,"9325-4741-15-18651-9483":290,"9325-4742-15-18650-9485":528,"9325-4742-15-18651-9485":203,"9325-4743-15-18650-9486":288,"9325-4743-15-18650-9487":54,"9325-4743-15-18651-9486":1116,"9325-4743-15-18651-9487":3050,"9325-4743-15-18651-9488":23,"9325-4743-15-18652-9486":23,"9325-4744-15-18651-9487":10,"9325-4744-15-18651-9488":113,"9326-4740-15-18651-9480":20,"9326-4740-15-18651-9481":97,"9326-4740-15-18652-9480":12,"9326-4740-15-18652-9481":2129,"9326-4740-15-18652-9482":6,"9326-4740-15-18653-9480":293,"9326-4741-15-18651-9482":15,"9326-4741-15-18651-9483":54,"9326-4741-15-18652-9481":44,"9326-4741-15-18652-9482":3478,"9326-4741-15-18652-9483":4995,"9326-4741-15-18652-9484":4,"9326-4741-15-18653-9482":75,"9326-4741-15-18653-9483":1035,"9326-4741-16-37307-18968":4,"9326-4742-15-18652-9483":55,"9326-4742-15-18652-9484":3550,"9326-4742-15-18652-9485":1800,"9326-4742-15-18652-9486":28,"9326-4742-16-37306-18968":466,"9326-4742-16-37306-18969":1542,"9326-4742-16-37306-18970":1155,"9326-4742-16-37306-18971":843,"9326-4742-16-37307-18968":51,"9326-4742-17-74614-37938":63,"9326-4742-17-74614-37939":117,"9326-4742-17-74614-37940":202,"9326-4742-17-74614-37941":315,"9326-4742-17-74614-37942":280,"9326-4742-17-74614-37943":202,"9326-4742-17-74615-37938":517,"9326-4742-17-74615-37939":89,"9326-4742-17-74615-37940":297,"9326-4742-17-74615-37941":129,"9326-4742-17-74615-37942":269,"9326-4742-17-74615-37943":126,"9326-4742-17-74615-37944":23,"9326-4742-17-74616-37936":5,"9326-4742-17-74616-37940":5,"9326-4742-17-74616-37943":10,"9326-4743-15-18651-9486":14,"9326-4743-15-18652-9485":5,"9326-4743-15-18652-9486":2504,"9326-4743-15-18652-9487":372,"9326-4743-15-18652-9488":84,"9326-4743-15-18653-9487":212,"9326-4743-16-37306-18972":231,"9326-4743-16-37306-18973":105,"9326-4743-16-37307-18973":1064,"9326-4743-17-74614-37944":217,"9326-4743-17-74614-37945":170,"9326-4743-17-74615-37943":4,"9326-4743-17-74615-37944":198,"9326-4743-17-74615-37945":190,"9326-4743-17-74616-37944":30,"9326-4744-15-18652-9488":71,"9327-4740-15-18653-9480":4,"9327-4740-15-18654-9480":2054,"9327-4740-15-18654-9481":1289,"9327-4740-15-18655-9479":75,"9327-4740-15-18655-9480":1430,"9327-4740-15-18655-9481":4473,"9327-4740-15-18655-9482":4,"9327-4740-15-18656-9481":19,"9327-4741-15-18653-9483":156,"9327-4741-15-18654-9482":1923,"9327-4741-15-18654-9483":725,"9327-4741-15-18655-9481":21,"9327-4741-15-18655-9482":3473,"9327-4741-15-18656-9482":4,"9327-4741-16-37310-18966":751,"9327-4741-16-37311-18966":124,"9327-4741-17-74620-37934":4,"9327-4741-17-74620-37935":25,"9327-4741-17-74620-37936":34,"9327-4741-17-74621-37934":13,"9327-4741-17-74621-37935":216,"9327-4741-17-74622-37934":141,"9327-4741-17-74622-37935":242,"9327-4741-17-74623-37934":22,"9327-4741-17-74623-37935":253,"9327-4743-15-18654-9487":512,"9327-4743-15-18655-9487":198,"9327-4743-15-18656-9486":5,"9327-4743-16-37308-18973":357,"9327-4743-16-37309-18973":478,"9327-4743-16-37310-18973":171,"9327-4743-16-37311-18972":46,"9327-4743-16-37311-18973":33,"9327-4743-17-74616-37944":222,"9327-4743-17-74616-37945":213,"9327-4743-17-74617-37944":32,"9327-4743-17-74617-37945":295,"9327-4743-17-74618-37943":24,"9327-4743-17-74618-37944":38,"9327-4743-17-74618-37945":334,"9327-4743-17-74619-37944":103,"9327-4743-17-74619-37945":137,"9327-4743-17-74620-37944":12,"9327-4743-17-74621-37945":84,"9328-4740-15-18655-9480":78,"9328-4740-15-18656-9480":849,"9328-4740-15-18656-9481":1807,"9328-4740-15-18657-9480":346,"9328-4740-15-18657-9481":2856,"9328-4740-15-18658-9481":7,"9328-4741-15-18655-9482":16,"9328-4741-15-18656-9481":18,"9328-4741-15-18656-9482":149,"9328-4741-15-18656-9483":110,"9328-4741-15-18657-9481":22,"9328-4741-15-18657-9482":1613,"9328-4741-15-18657-9483":347,"9328-4741-15-18658-9482":7,"9328-4741-16-37311-18966":26,"9328-4741-17-74623-37935":13,"9328-4742-15-18656-9484":78,"9328-4742-15-18657-9485":301,"9328-4742-16-37313-18970":300,"9328-4742-16-37313-18971":80,"9328-4742-17-74624-37940":269,"9328-4742-17-74624-37941":171,"9328-4742-17-74624-37942":260,"9328-4742-17-74625-37940":305,"9328-4742-17-74625-37941":53,"9328-4742-17-74625-37942":123,"9328-4743-15-18656-9486":35,"9328-4743-15-18656-9487":19,"9328-4744-15-18657-9488":103,"9329-4744-15-18658-9488":97,"9329-4744-15-18658-9489":151},wm=["9325-4740-15-18651-9481","9325-4743-15-18651-9487","9326-4741-15-18652-9482","9326-4741-15-18652-9483","9326-4742-15-18652-9484"],Hr=[8,16,24],on=608;async function bm(e,t){const o=e.body.pipeThrough(new DecompressionStream("gzip")),n=await new Response(o).arrayBuffer();if(n.byteLength!==4+on*on*Hr.length||new DataView(n).getUint32(0,!0)!==Mm(t))throw Error("Stale city sections");return new Uint8Array(n,4)}function Mm(e){let t=2166136261;for(const{key:o}of e)for(const n of o)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0}function zm(e,t){const{x:o,z:n}=t.position,a=t.matrixWorld.elements,s=t.projectionMatrix.elements,i=new Map,r=49;for(let l=0;l<r;l++){const f=(l+.5)*2/r-1,c=(f+s[8])/s[0],u=a[0]*c-a[8],h=a[2]*c-a[10],d=1.6/Math.hypot(u,h),p=u*d,m=h*d;let g=(1<<Hr.length)-1;for(let y=1;y<=470&&g;y++){const v=Math.floor((o+y*p)*.5),x=Math.floor((n+y*m)*.5);if(!(v<0||x<0||v>=on||x>=on))for(let w=0;w<Hr.length;w++){if(!(g&1<<w))continue;const b=e[v+(x+w*on)*on];if(!b||(g&=~(1<<w),y<95))continue;const z=(w===0?1.95:w===1?.79:.46)*(1-.68*f*f)*(1-.00155*y);i.set(b-1,(i.get(b-1)||0)+z)}}}return i}const Yr=new WeakMap;function Hf(e,t){const o=e.geometry;let n=Yr.get(e);if(!n){if(!t.length)return;n={material:e.material,uv:o.attributes.uv},Yr.set(e,n)}o.clearGroups();const a=n.uv.count;o.index||(o.setIndex(new ke(a>65535?new Uint32Array(a):new Uint16Array(a),1).setUsage(ot)),o.setAttribute("uv",new ke(new Float32Array(a*2),2).setUsage(ot)));const s=o.index.array,i=o.attributes.uv,r=new Uint8Array(a/3),l=[n.material];for(const{group:u,material:h}of t){const d=l.length;l.push(h);for(const[p,m,g,y,v,x]of u.spans){r.fill(d,p/3,(p+m)/3);for(let w=p;w<p+m;w++)i.setXY(w,n.uv.getX(w)*g+v,n.uv.getY(w)*y+x)}}const f=new Uint32Array(l.length);for(const u of r)f[u]+=3;let c=0;f.forEach((u,h)=>{u&&o.addGroup(c,u,h),f[h]=c,c+=u});for(let u=0;u<a;u+=3){const h=r[u/3],d=f[h];if(s[d]=u,s[d+1]=u+1,s[d+2]=u+2,f[h]+=3,!h)for(let p=u;p<u+3;p++)i.setXY(p,n.uv.getX(p),n.uv.getY(p))}i.needsUpdate=o.index.needsUpdate=!0,e.material=t.length?l:n.material}const Qn=[];for(const e of[-.8,-.4,0,.4,.8])for(const t of[-.96,-.68,-.34,0,.34,.68,.96])Qn.push({x:t,y:e,ray:new hd,hit:null,d:0});const Wn=new ko,Hc=new q;function km(e,t,o,n=105){const a=t.position;for(const s of Qn)s.ray.origin.copy(a),s.ray.direction.set(s.x,s.y,.5).unproject(t).sub(a).normalize(),s.hit=null,s.d=n;for(const s of e){s.score=0;for(const i of s.group.spans)if(Wn.min.fromArray(i,6),Wn.max.fromArray(i,9),!(!o.intersectsBox(Wn)||Wn.distanceToPoint(a)>n))for(const r of Qn){if(!r.ray.intersectBox(Wn,Hc))continue;const l=Hc.distanceTo(a);l>=r.d||(r.hit=s,r.d=l)}}for(const{hit:s,d:i,x:r,y:l}of Qn)s&&(s.score+=(1-.35*r*r-.21*l*l)/(14+i));for(const s of Qn)s.hit=null;for(const s of e)s.material&&(s.score*=1.24);return e.filter(s=>s.score>0).sort((s,i)=>i.score-s.score)}function Yf(e){const t=e.material.uniforms.photo.value;t.image.close(),t.dispose(),e.material.dispose(),e.material=null}function Sm(e,t){Hf(e,t.filter(o=>o.material))}function Am(e,t){var n,a;k2(e);const o=e.userData.wallGroups;if(o){Hf(e,[]);for(const s of o)s.wanted=!1,(n=t==null?void 0:t.residentWalls)==null||n.delete(s),(a=t==null?void 0:t.wantedWalls)==null||a.delete(s),s.material&&Yf(s);delete e.userData.wallGroups}}async function Zf(e,t){const o=await _e("/city/walls/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(15e3)])});if(!o.ok)throw Error(e+" "+o.status);return o}function Kf(e,t){A2(e.residentWalls,e.wantedWalls,o=>{Yf(o),e.residentWalls.delete(o),t.add(o.mesh)});for(const o of t)Sm(o,o.userData.wallGroups)}async function Pm(e,t,o){var l;const n=await(await Zf(e.group.key+".webp",t)).blob();if(!e.wanted)return;const a=await So(n,o&&e.group.width>1024?{resizeWidth:1024,resizeQuality:"high"}:{});if(await xt(),!e.wanted||t.controller.signal.aborted){a.close();return}const s=new zt(a);s.flipY=!1,s.anisotropy=4,s.needsUpdate=!0;const i=e.mesh,r=((l=Yr.get(i))==null?void 0:l.material)??i.material;e.material=new J({uniforms:{...r.uniforms,photo:{value:s}},side:r.side,defines:r.defines,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),t.residentWalls.add(e),Kf(t,new Set([i]))}function Cm(e,t,o,n,a){if(!n||!a)return;const s=u=>{const h=u.geometry;return h.boundingBox||h.computeBoundingBox(),Math.max(o,h.boundingBox.distanceToPoint(n.position))},i=n.position.y>=28&&o>105,r=i?t?194:263:105;if(!e.wallIndex){if(o>r+1||e.requestedWalls||![...e.active.values()].some(u=>s(u)<=r+1))return;e.requestedWalls=!0,Zf(e.blockPhotos?"blocks.json":"index.json",e).then(u=>u.json()).then(u=>{e.wallIndex=u}).catch(u=>{e.controller.signal.aborted||console.warn("Native wall unavailable",u)});return}const l=[];for(const u of e.active.values()){const h=e.wallIndex[u.name];if(h){if(e.blockPhotos||S2(u,s(u)),!u.userData.wallGroups){const d=u.geometry.attributes.position.count;if(!h.every(p=>p.spans.every(([m,g])=>m>=0&&g>0&&m+g<=d&&m%3===0&&g%3===0)))continue;u.userData.wallGroups=h.map(p=>({mesh:u,group:p}))}for(const d of u.userData.wallGroups)d.failed||l.push(d)}}if(!l.length)return;const f=o<r+23?km(l,n,a,r).slice(0,t?2:i?3:5):[];e.wantedWalls=new Set(f),e.residentWalls=new Set;for(const u of l)u.wanted=e.wantedWalls.has(u),u.material&&e.residentWalls.add(u);if(Kf(e,new Set),e.wallBusy)return;const c=f.find(u=>!u.material);c&&(e.wallBusy=!0,Pm(c,e,t).catch(u=>{e.controller.signal.aborted||(c.failed=!0,console.warn("Native wall unavailable",u))}).finally(()=>{e.wallBusy=!1}))}function O1(e,t,o){Zo();const n=e.city.map(()=>[]);for(const a of t.active.keys())for(const[s,i,r]of a.ranges)n[s].push([i,i+r]);for(let a=0;a<n.length;a++){if(o&&!o.has(a))continue;const s=e.city[a].geometry,i=s.attributes.position.count;if(!n[a].length&&!s.index)continue;if(!s.index){const f=i>65535?new Uint32Array(i):new Uint16Array(i);s.setIndex(new ke(f,1).setUsage(ot))}let r=0,l=0;for(const[f,c]of n[a].sort((u,h)=>u[0]-h[0])){for(;l<f;)s.index.array[r++]=l++;l=c}for(;l<i;)s.index.array[r++]=l++;s.index.needsUpdate=!0,s.setDrawRange(0,r)}}function Qf(e,t){var a,s;Am(e,t),(s=(a=e.userData).releaseShop)==null||s.call(a);const o=e.userData.balconies;o&&(o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),o.dispose()),e.removeFromParent(),e.geometry.dispose();const n=e.material.uniforms.photo.value;n.image.close(),n.dispose(),e.material.dispose()}function Jf(e){const t=e.detailPhotos;if(t){e.detailPhotos=null,t.controller.abort();for(const o of t.active.values())Qf(o,t);t.active.clear(),O1(e,t)}}async function a0(e,t){const o=await _e("/city/detail/"+e,{signal:AbortSignal.any([t.controller.signal,AbortSignal.timeout(12e3)])});if(!o.ok)throw Error(e+" HTTP "+o.status);return o}function e3(e,t){A2(e.active,e.wanted,o=>{Qf(e.active.get(o),e),e.active.delete(o);for(const[n]of o.ranges)t.add(n)})}async function Tm(e,t,o,n){const[a,s]=await Promise.all([a0(o.key+".bin",t).then(z=>z.blob()),a0(o.key+".webp",t).then(z=>z.blob())]);if(!a.size||a.size%60)throw Error("Invalid city detail page");if(!t.wanted.has(o)||t.controller.signal.aborted)return;const{image:i,mesh:r}=await So(s,e.compact?{resizeWidth:1536,resizeQuality:"high"}:{},{source:a,key:o.key,centre:e.key==="9327-4742"});if(await xt(),!t.wanted.has(o)||t.controller.signal.aborted){i.close();return}const l=new zt(i);if(l.flipY=!1,l.anisotropy=4,l.needsUpdate=!0,n&&i.width>=2048&&!await pf(n,l,t.controller.signal,()=>t.wanted.has(o)))return;const f=new se,{vertices:c,bookshop:u,normals:h,min:d,max:p,center:m,radius:g}=r,y=new x0(c,5);f.setAttribute("position",new Ye(y,3,0)),f.setAttribute("uv",new Ye(y,2,3)),f.setAttribute("normal",new ke(h,3)),f.boundingBox=new ko(new q(...d),new q(...p)),f.boundingSphere=new gt(new q(...m),g);const v=e.city[0].material,x=new J({uniforms:{...v.uniforms,roofLimit:{value:p[1]},photo:{value:l}},side:v.side,defines:v.defines,vertexShader:v.vertexShader,fragmentShader:v.fragmentShader}),w=new be(f,x);if(w.layers.enable(1),w.name=o.key,u&&(w.userData.releaseShop=vm(w,v.uniforms.grain)),o.key===gm){const z=xm(v.uniforms.grain);w.userData.balconies=z,w.add(z)}t.active.set(o,w),e.group.add(w);const b=new Set(o.ranges.map(([z])=>z));e3(t,b),O1(e,t,b)}const Im=new Set(wm);function _m(e){const t=e.detailPhotos={active:new Map,wanted:new Set,controller:new AbortController,loading:!1,failed:new Set};return a0(e.key==="9327-4742"?"index.json":e.key+".json",t).then(o=>o.json()).then(o=>{if(!o.every(n=>n.ranges.every(([a,s,i])=>{var r;return i>0&&s>=0&&s+i<=((r=e.city[a])==null?void 0:r.geometry.attributes.position.count)})))throw Error("Stale city detail manifest");t.pages=o}).catch(o=>{t.controller.signal.aborted||console.warn("Base municipal imagery only",o)}),t}const Ba=new ko,$n=new q;function Lm(e,t,o,n,a,s,i){var z;if(!((z=e.city)!=null&&z.length))return;const r=e.key==="9327-4742",l=r?390:480,f=t-(e.x??0)*1216,c=o-(e.y??0)*1216,u=Math.hypot(Math.max(-f,f-1216,0),Math.max(-c,c-1216,0));if(n>l+100&&u<340&&M0())return;if(n>l+100||u>190){Jf(e);return}if(!e.detailPhotos&&(n>l||u>155))return;const h=e.detailPhotos||_m(e);if(!h.pages)return;const d=[],p=a==null?void 0:a.position,m=r&&p&&s&&n<120&&p.y<22&&Math.abs(a.matrixWorld.elements[9])<.32&&t>550&&o>670;m&&!h.sectionsRequested&&(h.sectionsRequested=!0,a0("sections.bin",h).then(S=>bm(S,h.pages)).then(S=>{h.sections=S}).catch(()=>{h.controller.signal.aborted||console.warn("Using distance-based city detail")}));const g=m&&h.sections?zm(h.sections,a):null;let y=0;if(a&&s&&n>112&&a.position.y>38){const S=a.position;$n.set(0,-.93,.5).unproject(a).sub(S),$n.y<0&&($n.multiplyScalar((22-S.y)/$n.y).add(S),y=De.smoothstep(n,112,175)*(1-De.smoothstep(S.y,142,250)))}for(const[S,P]of h.pages.entries()){if(h.failed.has(P))continue;const[k,M,A,_]=P.bounds,D=Math.hypot(Math.max(k-t,0,t-A),Math.max(M-o,0,o-_)),C=h.active.has(P)?32:0,T=(g==null?void 0:g.get(S))||0;if(T>=3){const L=1+.64*(1-De.smoothstep(Math.min(A-k,_-M),55,138));d.push({score:-130-T*11*L-C,page:P})}else if(D-C<225){let L=0;if(a&&s&&n<175&&(Ba.min.set(k,-2,M),Ba.max.set(A,60,_),s.intersectsBox(Ba))){const E=a.matrixWorld.elements,V=t-E[8]*132,U=o-E[10]*132,R=Math.hypot(Math.max(k-V,0,V-A),Math.max(M-U,0,U-_));L=(1-De.smoothstep(n,60,175))*(67+Math.max(0,157-R)*1.32)}if(y>0&&(Ba.min.set(k,0,M),Ba.max.set(A,48,_),s.intersectsBox(Ba))){const{x:E,z:V}=$n,U=Math.hypot(Math.max(k-E,0,E-A),Math.max(M-V,0,V-_));L+=y*166*(1-De.smoothstep(U,0,72))}const I=r?0:105*(1-De.smoothstep(Math.min(A-k,_-M),10,105)),F=Math.hypot((k+A)*.5-t,(M+_)*.5-o);d.push({score:D-C+F*.15-L+I,page:P})}}const v=r?e.compact?2:4:e.compact||u>0?1:2,x=d.sort((S,P)=>S.score-P.score).slice(0,v);h.wanted=new Set(x.map(S=>S.page));const w=new Set;if(e3(h,w),w.size&&O1(e,h,w),!r&&!h.blockPhotos){for(const S of h.active.values())if(Im.has(S.name)){h.blockPhotos=!0;break}}if((r||h.blockPhotos)&&Cm(h,e.compact,n,a,s),p)for(const S of h.active.values())ym[S.name]&&(S.geometry.boundingBox||S.geometry.computeBoundingBox(),S2(S,Math.max(n,S.geometry.boundingBox.distanceToPoint(p)),p));if(h.loading)return;const b=x.find(S=>!h.active.has(S.page));b&&(h.loading=!0,Tm(e,h,b.page,i).catch(S=>{h.controller.signal.aborted||(h.failed.add(b.page),console.warn("Using base municipal detail",S))}).finally(()=>{h.loading=!1}))}const Fm=`
varying vec3 world,faceNormal;
varying vec2 st;
void main(){
 world=position;faceNormal=normal;
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Dm=`
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,aerial,copperRoof,grain;
uniform vec2 origin;
uniform bool daylight;
varying vec3 world,faceNormal;
varying vec2 st;
${we}
${ye}
${z0}
${Sp}
${im}
${Jp}
${Zp}
#ifdef WEST_OFFICES
${xd}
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
}`;function X1(e){const t=new zt(e);return t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t}async function Em(e,t,o){if(t)for(const n of e){if(await xt(),!o())return;n.photo=X1(n.bitmap),t.initTexture(n.photo)}}function Rm(e,t,o,n){e.key==="9327-4742"&&(e.copper=Qo("/roofs/kaivokatu.jpg",!1,null,8),e.grill=fm(e.ground.material.uniforms.grain),e.group.add(e.grill),e.palace=_p(),e.group.add(e.palace),e.frontage=hm(e.ground.material.uniforms.grain),e.group.add(e.frontage),e.lattice=qp(),e.group.add(e.lattice)),e.key==="9325-4744"&&(e.terminalFrame=nm(),e.group.add(e.terminalFrame)),e.key==="9329-4744"&&(e.jetty=Kp(),e.group.add(e.jetty),e.church=tm(),e.group.add(e.church)),e.city=t.map(({vertices:a,bitmap:s,blob:i,normals:r,min:l,max:f,center:c,radius:u,photo:h=X1(s)},d)=>{const p=new se,m=new x0(a,5);p.setAttribute("position",new Ye(m,3,0)),p.setAttribute("uv",new Ye(m,2,3)),p.setAttribute("normal",new ke(r,3)),p.boundingBox=new ko(new q(...l),new q(...f)),p.boundingSphere=new gt(new q(...c),u);const g=new J({defines:e.key==="9327-4742"?{WEST_OFFICES:1}:e.church?{SUOMENLINNA:1}:/^932[56]-474[34]$/.test(e.key)?{WEST_TERMINAL:1}:{},vertexShader:Fm,fragmentShader:Dm,side:We,uniforms:{daylight:$,...Li,...pe,...kp,roofLimit:{value:f[1]},photo:{value:h},grain:e.ground.material.uniforms.grain,copperRoof:{value:e.copper??null},facades:{value:n},aerial:e.ground.material.uniforms.aerial,horizon:{value:o},origin:{value:new io(e.x*1216,e.y*1216)}}}),y=new be(p,g);return y.layers.enable(1),y.userData.source=i,y.userData.original="/city/"+e.key+"-"+d+".webp",e.group.add(y),y})}function Um(e){var t,o,n;lm(e),(t=e.church)==null||t.release(),e.jetty&&(e.jetty.removeFromParent(),e.jetty.geometry.dispose(),e.jetty.material.dispose()),Jf(e),(o=e.copper)==null||o.dispose(),e.grill&&(e.grill.removeFromParent(),e.grill.release()),e.terminalFrame&&(e.terminalFrame.removeFromParent(),e.terminalFrame.geometry.dispose(),e.terminalFrame.material.dispose(),e.terminalFrame.dispose()),e.frontage&&(e.frontage.removeFromParent(),e.frontage.geometry.dispose(),e.frontage.material.dispose()),e.palace&&(e.palace.removeFromParent(),e.palace.geometry.dispose(),e.palace.material.dispose()),e.lattice&&(e.lattice.removeFromParent(),e.lattice.geometry.dispose(),e.lattice.dispose());for(const a of e.city||[]){(n=a.userData.fetch)==null||n.abort(),a.userData.source=null,a.userData.full=null;const s=a.material.uniforms.photo.value;s.image.close(),s.dispose(),a.geometry.dispose(),a.material.dispose()}}let nr=0;function jm(e,t,o,n,a,s,i){if(!e.city)return;rm(e),e.grill&&Math.hypot(t-219.56,o-399.54,n)<390&&e.grill.updatePhoto(),e.terminalFrame&&(e.terminalFrame.visible=Math.hypot(t+1357,o-2730,n)<730),e.frontage&&(e.frontage.visible=Math.hypot(t-854,o-696,n)<1200),e.palace&&(e.palace.visible=Math.hypot(t-743,o-1003,n)<1200),e.lattice&&(e.lattice.visible=n<590&&Math.hypot(t-152,o-463)<575),Lm(e,t,o,n,a,s,i);const r=e.compact?1024:2048;for(const l of e.city){if(nr>=2)return;const{min:f,max:c}=l.geometry.boundingBox,u=Math.hypot(Math.max(f.x-t,t-c.x,0),Math.max(f.z-o,o-c.z,0),n*.6),h=l.material.uniforms.photo,d=u<440?r:u>690?r/2:h.value.image.width;if(d<h.value.image.width&&n>720&&Math.max(f.x-t,t-c.x,f.z-o,o-c.z)<440&&M0())continue;const p=l.userData;if(p.loading||d===h.value.image.width||!p.source)continue;p.loading=!0,nr++;const m=d<=1024?p.source:p.full??(p.full=_e(p.original,{signal:(p.fetch=new AbortController).signal}).then(g=>{if(!g.ok)throw Error(g.status);return g.blob()}));Promise.resolve(m).then(g=>So(g,{resizeWidth:d,resizeQuality:"high"})).then(async g=>{if(await xt(),!p.source){g.close();return}const y=X1(g);if(i&&g.width>=2048&&!await pf(i,y,p.fetch.signal,()=>!!p.source))return;const v=h.value;h.value=y,v.image.close(),v.dispose()}).catch(()=>{p.source=null}).finally(()=>{nr--,p.loading=!1})}}function qm(){const e=[],t=[],o=[],n=[],a=new q(0,1,0);let s=903;const i=()=>(s=s*16807%2147483647)/2147483647;function r(h,d,p,m){e.push(h.x,h.y,h.z),t.push(d.x,d.y,d.z),o.push(p,m)}function l(h,d){let p=new q(0,0,1),m=0;for(let g=0;g<h.length;g++){const[y,v]=h[g],x=h[Math.min(h.length-1,g+1)][0].clone().sub(h[Math.max(0,g-1)][0]).normalize();p.addScaledVector(x,-p.dot(x)).normalize();const w=x.clone().cross(p);g&&(m+=y.distanceTo(h[g-1][0]));const b=e.length/3;for(let z=0;z<=d;z++){const S=2*Math.PI*z/d,P=p.clone().multiplyScalar(Math.cos(S)).addScaledVector(w,Math.sin(S)),k=h===c?[.083,.062,.015][g]??0:0,M=5*S+.48*Math.sin(2*S)+.22*g,A=.5+.5*Math.cos(M),_=v*(1+.095*Math.sin(3*S+.42*g))+k*A*A,D=P.clone();if(k){const C=k*A*Math.sin(M)*3/_;D.addScaledVector(p,-Math.sin(S)*C).addScaledVector(w,Math.cos(S)*C).addScaledVector(x,.23+.31*A).normalize()}if(r(y.clone().addScaledVector(P,_),D,-2+z/d,m*1.6),z&&g){const C=b+z,T=C-d-1;n.push(T-1,T,C,C,C-1,T-1)}}}}function f(h,d,p,m){const g=e.length/3,y=d.clone().sub(h).normalize(),v=y.clone().cross(a).normalize().applyAxisAngle(y,m);for(const x of[0,.5,1]){const w=h.clone().lerp(d,x);w.y+=.043*Math.sin(Math.PI*x);for(const b of[0,1]){const z=w.clone().addScaledVector(v,(b-.5)*p),S=z.clone().addScaledVector(y,.23).addScaledVector(v,(b-.5)*.49).normalize();r(z,S,b,x)}}for(const x of[g,g+2])n.push(x,x+1,x+2,x+1,x+3,x+2)}const c=[];for(const[h,d,p,m]of[[0,-1.23,0,.108],[0,-1.143,0,.088],[.002,-1.083,0,.066],[-.016,-.81,.008,.052],[.012,-.59,.024,.044],[.025,-.32,-.012,.035],[-.02,-.04,.02,.026],[.024,.27,.005,.017],[0,.58,.04,.008],[.025,.84,.025,.002]])c.push([new q(h,d,p),m]);l(c,20);for(let h=0;h<17;h++){const d=h/17,p=h*2.39996+.28*i(),m=new q(Math.cos(p),0,Math.sin(p)),g=m.clone().cross(a),y=c[4+Math.floor(d*4)][0].clone(),v=.56*Math.sqrt(1-d*d)+i()*.13,x=y.clone().addScaledVector(m,v*.32).addScaledVector(g,.14*i()-.07),w=m.clone().multiplyScalar(v).addScaledVector(g,.17*i()-.085);w.y=-.32+.98*d+.17*i(),x.y=Math.max(y.y+.055,w.y-.16);const b=x.clone().lerp(w,.58).addScaledVector(g,.11*i()-.055);b.y+=.09*i()-.045,l([[y,.023-.012*d],[x,.018-.008*d],[b,.011],[w,.004]],5);for(let S=0;S<4;S++){const P=S%2===0?1:-1,k=S<2?x:b,M=k.clone().lerp(w,.58).addScaledVector(g,P*(.13+.14*i()));M.y+=.22*i()-.054,l([[k,.009],[M,.0025]],3);const A=M.clone().addScaledVector(m,.26+.22*i()).addScaledVector(g,.14*P);A.y+=.36*i()-.09;const _=k.clone().lerp(M,.38),D=i()*Math.PI;f(_,A,.45+.26*i(),D),A.y+=.14,f(_,A,.44+.15*i(),D+1.45)}const z=w.clone().addScaledVector(m,.22);z.y+=.25,f(b,z,.48,p),f(b,z,.48,p+1.55)}const u=new se;for(const[h,d,p]of[["position",e,3],["normal",t,3],["uv",o,2]])u.setAttribute(h,new Z(d,p));return u.setIndex(n),u.computeBoundingSphere(),u}function Vm(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");let o=113;const n=()=>(o=o*16807%2147483647)/2147483647;function a(i,r,l,f,c){t.strokeStyle="rgb(78,100,0)",t.lineWidth=c,t.beginPath(),t.moveTo(i,r),t.lineTo(l,f),t.stroke()}a(256,510,247,42,5);for(let i=0;i<19;i++){const r=i%2?1:-1,l=442-19*i,f=256+r*(89+115*n())*(.62+.38*Math.sin(i/18*Math.PI)),c=Math.max(51,l-62-95*n());a(252,l,f,c,2.4);for(let u=0;u<16;u++){const h=.14+.85*n(),d=252+(f-252)*h,p=l+(c-l)*h,m=(u%2?1:-1)*n()*1.34,g=Math.atan2(c-l,f-252)+m,y=19+25*n(),v=y*(.23+.14*n()),x=90+89*n()+37*h;t.save(),t.translate(d,p),t.rotate(g);for(const w of[-1,1])t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-3,v*w,y*.46,v*w,y,0),t.closePath(),t.fillStyle="rgb("+Math.round(x+w*24)+","+Math.round(128+w*85*Math.cos(g))+",255)",t.fill();t.restore()}}const s=new Nt(e);return s.premultiplyAlpha=!0,s.anisotropy=2,s}const t3=new c2().load("/bough.png");t3.premultiplyAlpha=!0;const o3={value:null};let Yc=!1;function Nm(){Yc||(Yc=!0,Qo("/bark.webp",!0,e=>{e.wrapS=e.wrapT=wo,e.anisotropy=4,o3.value=e,ai.uniforms.hasBark.value=!0}))}function a3(e){const t=[],o=[],n=[];function a(r,l,f,c,u){const h=t.length/3;for(const[d,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(r,l,f),o.push(d,p,c,u);n.push(h,h+1,h+2,h,h+2,h+3)}function s(r,l,f,c){const u=t.length/3,h=l.clone().sub(r).normalize(),d=h.clone().cross(new q(1,0,0)).normalize(),p=h.clone().cross(d);for(let m=0;m<5;m++){const g=m*Math.PI*.4,y=d.clone().multiplyScalar(Math.cos(g)).addScaledVector(p,Math.sin(g));for(const[w,b]of[[r,f],[l,c]])t.push(...w.clone().addScaledVector(y,b).toArray()),o.push(y.x,y.z,-1,0);const v=u+m*2,x=u+(m+1)%5*2;n.push(v,x,x+1,v,x+1,v+1)}}if(e){s(new q(0,-1.23,0),new q(.025,-.18,.026),.059,.028);for(let r=0;r<4;r++){const l=r*2.39996;s(new q(.01,-.86+r*.093,.012),new q(.5*Math.cos(l),-.13,.5*Math.sin(l)),.03,.009)}}if(e){for(let r=0;r<15;r++){const l=2.39996*r,f=(r+.5)/15,c=.65*Math.sqrt(4*f*(1-f));a(Math.cos(l)*c,(f-.5)*1.27,Math.sin(l)*c,.458+.123*Math.sin(r*7.23),l)}a(0,0,0,.82,.39)}else{for(let r=0;r<4;r++){const l=2.39996*r,f=(r+.5)/4,c=.44*Math.sqrt(4*f*(1-f));a(Math.cos(l)*c,(f-.5)*.88,Math.sin(l)*c,.89,-1-l)}a(0,0,0,.82,-1.39)}const i=new se;return i.setAttribute("position",new Z(t,3)),i.setAttribute("cluster",new Z(o,4)),i.setIndex(n),i.boundingSphere=new gt(new q,1.42),i}const n3=`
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
`,Bm=qm(),i3=Vm(),hn=Ze()?53:91,ai=new J({uniforms:{daylight:$,waveTime:Be,...pe,leaves:{value:i3},bark:o3,hasBark:{value:!1}},side:We,alphaToCoverage:!0,vertexShader:`
    uniform bool daylight;
    uniform float waveTime;
    ${n3}
    ${ye}
    ${we}
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      mat4 placement=modelMatrix*instanceMatrix;
      vec3 center=placement[3].xyz;
      detail=1.-smoothstep(${hn-30}.,${hn}.,distance(cameraPosition,center));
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
    }`});function Wm(e,t,o,n){const a=Math.min(t.count,hn<60?64:128),s=new Pe(Bm,ai,a);s.setColorAt(0,new Te),s.frustumCulled=!1,s.count=0,s.visible=!1;const i=new Te,r=new Ge,l=[];let f=[];return e.add(s),c=>{const u=c.position.x-o-608,h=c.position.z-n-608;l.length=0;const d=hn+23;if(c.position.y<d+95&&Math.abs(u)<608+d&&Math.abs(h)<608+d){const m=t.instanceMatrix.array;for(let g=0;g<t.count;g++){const y=16*g,v=(m[y+12]-u)**2+(m[y+14]-h)**2+(m[y+13]-c.position.y)**2;v<d*d&&l.push({i:g,d:v})}l.length>a&&(l.sort((g,y)=>g.d-y.d),l.length=a)}if(f.length===l.length&&l.every(({i:m},g)=>f[g]===m))return;const p=t.instanceColor;for(const m of f)p.setX(m,p.getX(m)-1);f=l.map(({i:m})=>m),s.count=l.length,s.visible=s.count>0,l.forEach(({i:m},g)=>{t.getMatrixAt(m,r),t.getColorAt(m,i),s.setMatrixAt(g,r),s.setColorAt(g,i),p.setX(m,i.r+1)}),p.needsUpdate=!0,s.count&&(Nm(),s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)}}const H1=293,$m=a3(!0),Gm=a3(!1),Uo=new J({uniforms:{daylight:$,waveTime:Be,...pe,bough:{value:t3}},alphaToCoverage:!0,vertexShader:`
    attribute vec4 cluster;
    uniform float waveTime;
    ${n3}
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
      float keep=instanceColor.r>1.?smoothstep(${hn-30}.,${hn}.,distance(cameraPosition,center)):1.;
      float rangeToTree=distance(cameraPosition,center);
      float coarse=smoothstep(181.,${H1}.,rangeToTree);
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
    }`});function Om(e){var t;Uo.userData.checked||(Uo.userData.checked=!0,(t=e.getContext().getContextAttributes())!=null&&t.antialias||(ai.alphaToCoverage=!1,ai.defines={CUTOUT:1},ai.needsUpdate=!0,Uo.alphaToCoverage=!1,Uo.transparent=!0,Uo.depthWrite=!1,Uo.needsUpdate=!0))}const Xm=new ve(1,1).rotateX(-Math.PI/2),Hm=new J({uniforms:{daylight:$,...pe,foliage:{value:i3},waveTime:Be},transparent:!0,depthWrite:!1,vertexShader:`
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
 }`});function Ym(e,t,o){const a=new q(1/0,0,0),s=new Uint32Array(t.count);e.instanceMatrix.setUsage(ot),e.instanceColor=new tt(new Float32Array(t.count*3),3).setUsage(ot);let i=-1;return r=>{if(r.distanceToSquared(a)>=1600){a.copy(r);const l=t.instanceMatrix,f=r.x-o.x,c=r.z-o.z;e.count=0;for(let u=0;u<t.count;u++){const h=u*16;(l.array[h+12]-f)**2+(l.array[h+13]-r.y)**2+(l.array[h+14]-c)**2>(H1+40+1)**2||(s[e.count]=u,e.instanceMatrix.copyAt(e.count++,l,u))}e.visible=e.count>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,i=-1}if(!(i===t.instanceColor.version||!e.count)){i=t.instanceColor.version;for(let l=0;l<e.count;l++)e.instanceColor.copyAt(l,t.instanceColor,s[l]);e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}}function Zm(e,t,o,n,a,s){const[i,r]=t.split("-").map(Number),l=(i-9327)*1216,f=(r-4742)*1216,c=new ro,u=new Te,h=new Pe(Gm,Uo,o.length/5),d=new ko;for(let b=0;b<o.length;b+=5){const z=o[b],S=o[b+1],P=o[b+2],k=o[b+3],M=o[b+4],A=(z*17+S*5)%31/31,C=[4,12,15,17,18].includes(M)?[.119,.236,.192]:M===1||M===3||M===6?[.214,.307,.176]:[.202,.292,.179],T=a[b/5]/255,L=.69+.31*T,I=.023*Math.sin(z*1.81+S*.45);c.position.set(z-608,Q(l+z,f+S)+k*1.143,S-608),d.expandByPoint(c.position),c.scale.set(P,k,P),c.rotation.y=b,c.updateMatrix(),h.setMatrixAt(b/5,c.matrix),h.setColorAt(b/5,u.setRGB((C[0]+.06*A+I)*L,s[b/5]+(C[1]+.027*A+I*.6)*L,M+(C[2]-.018*A-I*.58)*(.85+.15*T)))}const p=new Pe($m,Uo,h.count),m=new Pe(Xm,Hm,0);m.count=h.count,m.instanceMatrix=h.instanceMatrix;for(let b=0;b<o.length;b+=5){const z=l+o[b],S=f+o[b+1];m.setColorAt(b/5,u.setRGB((Q(z+2,S)-Q(z-2,S))*.25,(Q(z,S+2)-Q(z,S-2))*.25,n[b/5]??0))}m.frustumCulled=!1;const g=new Ko;g.add(p,m),h.boundingSphere=d.getBoundingSphere(new gt),h.boundingSphere.radius+=32,p.boundingSphere=h.boundingSphere,p.onBeforeRender=h.onBeforeRender=Om;const y=new g0;y.add(g,h),d.translate(new q(l+608,0,f+608)),y.position.set(l+608,0,f+608),e.add(y);const v=wp(y,h),x=Wm(g,h,l,f),w=Ym(p,h,y.position);return y.update=b=>{const z=d.distanceToPoint(b.position);g.visible=z<H1+1,h.visible=z<1601,g.visible&&(w(b.position),m.visible=z<245)},b=>{v.visible=b.position.distanceToSquared(y.position)<2150*2150,x(b)}}let s3=[];const oe=1216,ki=(e,t)=>[(t/360*16384+8192-9327)*oe,(8192*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-4742)*oe],A0=`
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;st=uv;
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
}`,P0=`
uniform bool daylight;
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
#define dist length(eyeVector)
${we}
${ye}
#ifdef STATION
${Lp}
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
}`,Zr=Nd(),Km=new J({uniforms:{daylight:$,facades:{value:Zr},horizon:{value:null}},vertexShader:`attribute vec2 style; flat varying vec2 info;flat varying vec3 face;
`+A0.replace("pos=position;","pos=position;info=style;face=normal;").replace("projectionMatrix*v;","projectionMatrix*v; gl_Position.z-=fract(style.x*17.73)*0.000001*gl_Position.w;"),fragmentShader:P0+`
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
}`}),r3=new ve(oe*8,oe*8,Sr,Sr).rotateX(-Math.PI/2).translate(oe*4,0,oe*4);r3.deleteAttribute("normal");function Qm(e,t){const o=r3.clone(),n=p4(e,t),a=o.getAttribute("position");return c3(o,a,n,oe*8),o}const Jm=(()=>{const e=new Uint8Array(65536);let t=317;for(let n=0;n<e.length;n++)t=t*16807%2147483647,e[n]=t>>>23;const o=new Ht(e,256,256,vn);return o.wrapS=o.wrapT=wo,o.generateMipmaps=!0,o.magFilter=Mt,o.minFilter=gn,o.needsUpdate=!0,{value:o}})();function l3([e,t,o,n]){return new gt(new q(e,t,o),n)}function e6(e,t,o,n){const a=new x0(t,6),s=new se;s.setAttribute("position",new Ye(a,3,0)),s.setIndex(new ke(o,1)),s.boundingSphere=l3(n),s.setAttribute("lane",new Ye(a,3,3));const i=new J({defines:e.key==="9327-4742"?{STATION:1}:{},uniforms:e.ground.material.uniforms,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,side:We,vertexShader:`attribute vec3 lane;varying float halfWidth;
`+A0.replace("st=uv;","st=lane.xy;halfWidth=lane.z;"),fragmentShader:P0+`
 varying float halfWidth;
 uniform sampler2D base;
 uniform sampler2D grain;
 ${U1}
 ${T1}
 ${hf}
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>1216.)discard;
 ${V2(e.key,!0)}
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
 }`}),r=new be(s,i);r.renderOrder=1,r.position.copy(e.ground.position),e.group.add(r),e.street=r}const t6=new ve(oe,oe,bt,bt).rotateX(-Math.PI/2).translate(oe/2,0,oe/2);function c3(e,t,o,n){let a=1/0,s=-1/0;for(let i=0;i<o.length;i++){const r=o[i];t.setY(i,r),a=Math.min(a,r),s=Math.max(s,r)}e.boundingSphere=new gt(new q(n/2,(a+s)/2,n/2),Math.hypot(n,n,s-a)/2+.001)}function o6(e){const t=t6.clone(),o=t.getAttribute("position");return c3(t,o,e,oe),t.computeVertexNormals(),t}function a6(e,t,o,n){const{key:a,x:s,y:i}=t;t.range<1600&&(Zo(),s5());const{xyz:r,uv:l,styles:f,vents:c,tracks:u,grove:h,lamps:d}=o;if(u&&(s3=u),o.poles&&(n0??(n0=o.poles)),t.tex=n,o.marketLight){const z=new Ht(o.marketLight,1280,512,l2);z.generateMipmaps=!0,z.minFilter=gn,z.magFilter=Mt,z.needsUpdate=!0,t.marketLight=z}t.sun=new zt(o.sun),t.sun.anisotropy=4,t.sun.needsUpdate=!0;const p=t.group=new Ko;e.add(p),Uf(a,s,i,d),df(t,o.walks),Nf(t,o.rails,o.railway),$p(t,o.wires),t.grove=h;const m=[];for(let z=0;z<(d==null?void 0:d.length);z+=3)m.push(d[z],d[z+1]);const g=o.wires;for(let z=0;z<(g==null?void 0:g.length);z+=8)g[z+7]===1&&g[z+4]-g[z+1]>3&&m.push(g[z],g[z+2]);t.posts=new Float32Array(m),h.length&&(t.updateGrove=Zm(p,a,h,o.streetMask,o.irradiance,o.lightCells)),n.anisotropy=4;const y=new be(o6(t.grid),new J({defines:a==="9327-4742"?{STATION:1,...u&&o.horizon&&o.landmarks&&o.parts.length?{ENTRIES:1}:{}}:a==="9325-4744"?{PORT_APRON:1}:{},vertexShader:`varying vec3 terrainNormal;
`+A0.replace("pos=position;","pos=position;terrainNormal=normal;"),uniforms:{daylight:$,grain:Jm,...R1,...Ho,waveTime:Be,...xa,...nn,...Ps,...pe,marketLight:{value:t.marketLight??null},aerial:q1(),base:{value:$.value?t.sun:n}},fragmentShader:P0+`
 uniform sampler2D base;
 uniform sampler2D grain;
 ${U1}
 ${T1}
 ${Wd}
 ${hf}
 #ifdef STATION
 uniform sampler2D marketLight;
 #endif
 varying vec3 terrainNormal;
 void main(){
 vec3 c=texture2D(base,st).rgb;
 float soil=texture2D(grain,pos.xz/32.).r-.5;
 float field=texture2D(grain,pos.xz/608.).r-.5;
 float water=daylight?smoothstep(.14,.31,c.b-c.r):smoothstep(.112,.182,c.b-c.r)*(1.-smoothstep(.054,.112,c.r));
 ${V2(a)}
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
 ${Y5}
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
   ${Sh}
   float fade=1.-smoothstep(0.,2.8,max(max(-q.x-96.,q.x-63.),max(q.y-19.,-q.y-19.)));
   c=mix(c,paving,fade);
 }
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,terrainNormal,1.):0.;
 if(daylight)c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
 if(coachCount>0)c=roadResponse(c,eyeVector,vec2(soil,field)*.045,.14,exposure);
 gl_FragColor=atmosphere(c);
 }`}));if(y.position.set(s*oe,0,i*oe),y.renderOrder=.5,t.ground=y,p.add(y),gp(p,y,t.grid),t.updateLawn=Ep(t,o.lawn),o.road.length&&e6(t,o.road,o.roadIndex,o.roadBounds),!o.horizon)return;const v=new Ht(o.horizon,608,608,vn);if(v.minFilter=v.magFilter=Mt,v.needsUpdate=!0,t.shadow=v,t.heights=o.heights,o.parts.length&&(Rm(t,o.parts,v,Zr),Np(t),o.landmarks&&(xf(o.landmarks,y.material.uniforms.aerial),u&&Hp(t,u,o.station))),!(r!=null&&r.length))return;const x=new se;x.boundingSphere=l3(o.buildingBounds),x.setAttribute("position",new ke(r,3)),x.setAttribute("uv",new ke(l,2)),x.setAttribute("style",new ke(f,2)),x.setAttribute("normal",new ke(o.normals,3,!0));const w=Km.clone();Object.assign(w.uniforms,pe),w.uniforms.daylight=$,w.uniforms.facades.value=Zr,w.uniforms.horizon.value=v;const b=new be(x,w);if(b.position.copy(y.position),p.add(b),t.buildings=b,b.layers.enable(1),c.length){const z=new Pe(Y1,f3,c.length),S=new ro;c.forEach(([P,k,M],A)=>{S.position.set(P,k+.75,M),S.scale.set(A%3?1.18:2.55,1.8,A%2?1.4:2.2),S.updateMatrix(),z.setMatrixAt(A,S.matrix)}),z.position.copy(b.position),p.add(z),t.roofs=z,z.layers.enable(1)}}const Y1=new ce,f3=_1({vertexColors:!0}),d3=[];for(let e=0;e<24;e++){const t=Y1.attributes.normal,o=.048+.135*t.getY(e)+.026*t.getX(e);d3.push(o,o*1.1,o*1.28)}Y1.setAttribute("color",new Z(d3,3));const vt=new Map,ir=new Map,h3=new Map,Kr=[];let un,ma=[],Qr=new Set,sr=0;const Wo={west:-23,east:17,north:-22,south:10},$o=[Wo.west*oe,Wo.east*oe,Wo.north*oe,Wo.south*oe];function n6(e,t){un=e;const o=Ze()?2:3;for(let n=0;n<o;n++){const a=new Worker(new URL("/hsl-3d/assets/tile.worker-FM2xmu8u.js",import.meta.url),{type:"module"});Kr.push(a),a.onmessage=async({data:s})=>{var l,f,c,u;const i=a.entry;let r;try{if(s.error)throw Error(s.error);const h=()=>Qr.has(i.key);if(!h()||(r=i.local?new zt(await z1("/low/"+i.key+".webp")):new zt(s.bitmap),await Em(s.parts,t,h),!h())||(await xt(),!h()))return;r.needsUpdate=!0,a6(un,i,s,r),i.group.updateMatrixWorld(!0),i.group.traverse(d=>{d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1}),vt.set(i.key,i)}catch(h){h3.set(i.key,performance.now()+3e4),console.warn("Tile unavailable",i.key,h)}finally{if(vt.get(i.key)!==i){i.local&&((l=r==null?void 0:r.image)==null||l.close()),r==null||r.dispose(),(f=s.bitmap)==null||f.close(),(c=s.sun)==null||c.close();for(const h of s.parts||[])(u=h.photo)==null||u.dispose(),h.bitmap.close()}a.entry=null,u3()}}}}function u3(){for(const e of Kr)if(!e.entry)for(;ma.length;){const t=ma.shift();if(!(vt.has(t.key)||Kr.some(o=>{var n;return((n=o.entry)==null?void 0:n.key)===t.key})||h3.get(t.key)>performance.now())&&!(t.range>1800&&Od())){t.grid=c4(t.x,t.y,Q),e.entry=t,e.postMessage(t);break}}}function Zc(e){var t,o,n,a,s,i,r,l,f,c,u;Zo(),un.remove(e.group),e.group.traverse(h=>{h.isInstancedMesh&&h.dispose()}),(t=e.street)==null||t.geometry.dispose(),(o=e.street)==null||o.material.dispose(),(n=e.buildings)==null||n.geometry.dispose();for(const h of e.concourse||[])h.geometry.dispose(),h.material.dispose();Bp(e),Um(e),Ah(e),(a=e.shadow)==null||a.dispose(),e.key==="9327-4742"&&xf(),(s=e.buildings)==null||s.material.dispose(),e.blades.material.dispose(),e.ground.geometry.dispose(),e.ground.material.dispose(),(i=e.marketLight)==null||i.dispose(),e.sun.dispose(),e.sun.image.close(),e.tex.dispose(),(l=(r=e.tex.image)==null?void 0:r.close)==null||l.call(r),(f=e.hi)==null||f.image.close(),(c=e.hi)==null||c.dispose(),Uf(e.key),df(e),Nf(e),(u=e.wires)==null||u.geometry.dispose(),vt.delete(e.key)}function i6(e,t,o){var n;for(let a=1163;a<=1167;a++)for(let s=590;s<=593;s++){const i=a+"-"+s,r=a*8-9327,l=s*8-4742,f=ir.get(i),c=Math.hypot((r+4)*oe-e,(l+4)*oe-t);if(c<9e3+o*1.6&&!f){const u=new zt,h=new AbortController,{signal:d}=h;z1("/region/"+i+".webp",d).then(async m=>{if(await xt(),d.aborted)return m.close();u.image=m,u.needsUpdate=!0}).catch(m=>{d.aborted||console.warn("Regional photo unavailable",i,m)});const p=new be(Qm(r,l),new J({vertexShader:A0,uniforms:{daylight:$,base:{value:u},waveTime:Be,waveField:xa.waveField},fragmentShader:P0+`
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
 `}));p.position.set(r*oe,0,l*oe),p.userData.request=h,p.renderOrder=2,un.add(p),ir.set(i,p)}else c>12e3+o*1.6&&f&&(un.remove(f),f.userData.request.abort(),(n=f.material.uniforms.base.value.image)==null||n.close(),f.material.uniforms.base.value.dispose(),f.material.dispose(),f.geometry.dispose(),ir.delete(i))}}function s6(e,t){var n;const o=K2(e,t);return o&&((n=vt.get("9327-4742"))!=null&&n.concourse)?Q(e,t)+o+1.4:-1/0}function r6(e,t){var o;return Q(e,t)+((o=vt.get("9327-4742"))!=null&&o.concourse?K2(e,t):0)}function Us(e,t,o=!0){var l,f;if(o&&H5(e,t)&&((l=vt.get("9327-4742"))!=null&&l.concourse))return Q(e,t)+3.94;const n=Math.floor(e/oe),a=Math.floor(t/oe),s=(f=vt.get(9327+n+"-"+(4742+a)))==null?void 0:f.heights,i=Math.max(Math.abs(e-731),Math.abs(t-437)),r=i<9?60:i<18?37:i<30?26:Math.max(Math.abs(e-190),Math.abs(t-362))<6?53:0;return Math.max(r?Q(e,t)+r:-1/0,Math.hypot(e-2622.58,t-2941.96)<1.8?56.15:-1/0,(s==null?void 0:s[Math.floor((t-a*oe)/2)*608+Math.floor((e-n*oe)/2)])||-1/0)}let n0;function l6(){return vt.has("9327-4742")}let us;function c6(e,t,o,n,a,s){var f;if(n>=3900){us==null&&(us=performance.now(),ma.length=0,Qr.clear()),performance.now()-us>(Ze()?4e3:8e3)&&vt.size&&Zc(vt.values().next().value);return}us=void 0;const i=Gd();i||Cp(a,n),kh(n),n<3900&&i6(e,t,n);const r=o<.8?2450:3650,l=new v0().setFromProjectionMatrix(new Ge().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));if(ma=[],n<3900)for(let c=Math.floor(e/oe)-4;c<=Math.floor(e/oe)+4;c++)for(let u=Math.floor(t/oe)-4;u<=Math.floor(t/oe)+4;u++){if(c<Wo.west||c>=Wo.east||u<Wo.north||u>=Wo.south)continue;const h=(c+.5)*oe,d=(u+.5)*oe,p=Math.hypot(h-e,d-t);if(p>r||p>1300&&!l.intersectsSphere(new gt(new q(h,25,d),960)))continue;const m=9327+c+"-"+(4742+u),g=c>=-4&&c<4&&u>=-3&&u<4;ma.push({key:m,x:c,y:u,range:p,local:g,compact:Ze(),url:g?"/tiles/"+m+".pbf":"https://tiles.openfreemap.org/planet/20261122_124456_pt/14/"+(9327+c)+"/"+(4742+u)+".pbf"})}ma.sort((c,u)=>c.range-u.range),Qr=new Set(ma.map(c=>c.key));for(const c of vt.values()){const u=Math.hypot((c.x+.5)*oe-e,(c.y+.5)*oe-t);if(u>r+950){Zc(c);continue}if((f=c.updateGrove)==null||f.call(c,a),c.updateLawn(a),i||(jm(c,e,t,n,a,l,s),Ph(c,e,t,n,s)),c.trackEnds&&(c.trackEnds.visible=a.position.distanceToSquared(c.trackEnds.geometry.boundingSphere.center)<900*900),c.entrance){const p=a.position;c.entrance.visible=Math.hypot(p.x-140,p.y-12,p.z-396)<950}const h=o4(a.position,c,oe),d=Math.hypot(h,Math.max(0,a.position.y-35));c.wires&&(c.wires.visible=jt(d,340,c.wires.visible,70)),c.street&&(c.street.visible=jt(d,520,c.street.visible,90)),c.roofs&&(c.roofs.visible=jt(d,1050,c.roofs.visible,180)),c.local&&(u>1850&&c.hi&&($.value||(c.ground.material.uniforms.base.value=c.tex),c.hi.image.close(),c.hi.dispose(),c.hi=null),u<(o<.8?950:1520)&&!$.value&&!c.hi&&!(c.retryNight>performance.now())&&!c.loading&&sr<2&&(sr++,c.loading=!0,_e("/ground/"+c.key+".webp").then(p=>{if(!p.ok)throw Error("Ground HTTP "+p.status);return p.blob()}).then(p=>So(p,{imageOrientation:"flipY"})).then(async p=>{if(await xt(),vt.get(c.key)!==c||$.value){p.close();return}const m=new zt(p);m.anisotropy=4,m.needsUpdate=!0,c.hi=m,c.ground.material.uniforms.base.value=m}).catch(p=>{c.retryNight=performance.now()+3e4,console.warn("Night ground detail unavailable",c.key,p)}).finally(()=>{sr--,c.loading=!1})))}u3()}function f6(e){$.value=e,un.background.set(e?"#c2daea":"#314b70"),f3.color.setScalar(e?2.45:1);for(const t of vt.values())t.ground.material.uniforms.base.value=e?t.sun:t.hi||t.tex}const ps=[];function d6(e,t,o,n){ps.length=0;const a=o+9;for(const s of vt.values()){const i=s.grove,r=s.x*oe-e,l=s.y*oe-t;if(!(r>a||l>a||r+oe<-a||l+oe<-a)){if(n){const f=s.posts;for(let c=0;c<(f==null?void 0:f.length);c+=2){const u=f[c]+r,h=f[c+1]+l,d=u*u+h*h;d<(o+1)**2&&d>(o-8)**2&&ps.push(u,h,.09)}}if(i)for(let f=0;f<i.length;f+=5){const c=i[f]+r,u=i[f+1]+l;Math.abs(c)<a&&Math.abs(u)<a&&ps.push(c,u,i[f+2])}}}return ps}const Gn=new Map;let mo;function h6(e){if(!e)return;const t=e.mode+e.line;if(!/^[a-z0-9]+$/i.test(t))return;Gn.has(t)||(Gn.set(t,null),_e("/routes/"+t+".json").then(a=>a.json()).then(a=>Gn.set(t,a)).catch(()=>Gn.set(t,[])));const o=Gn.get(t);if(!(o!=null&&o.length))return;if((mo==null?void 0:mo.id)===e.id&&mo.key===t&&mo.to===e.to)return mo;let n=1/0;mo=null;for(let a of o){const s=a.line.map(([l,f])=>ki(l,f));let i=1/0;for(let l=1;l<s.length;l++){const[f,c]=s[l-1],u=s[l][0]-f,h=s[l][1]-c,d=Math.max(0,Math.min(1,((e.x-f)*u+(e.z-c)*h)/(u*u+h*h||1)));i=Math.min(i,Math.hypot(f+u*d-e.x,c+h*d-e.z))}const r=i+(a.to===e.to?0:60);i<100&&r<n&&(n=r,mo={id:e.id,key:t,to:e.to,line:s,stops:a.stops.map(([l,f,c])=>[...ki(l,f),c])})}return mo}function u6(e,t,o,n,a,s=!1){if(!o)return;if(e.save(),e.lineJoin=e.lineCap="round",!s){let r=!1;e.beginPath();for(let[l,f]of o.line){const c=t(l,f,1);c.visible&&e[r?"lineTo":"moveTo"](c.x,c.y),r=c.visible}e.strokeStyle="#04142baf",e.lineWidth=7,e.stroke(),e.strokeStyle=n,e.lineWidth=3.5,e.shadowColor=n,e.shadowBlur=9,e.stroke(),e.shadowBlur=0}e.strokeStyle=n,e.lineWidth=2,e.fillStyle="white";const i=[];for(let[r,l,f]of o.stops){let c=t(r,l,1);c.visible&&(e.beginPath(),e.arc(c.x,c.y,4,0,Math.PI*2),e.fill(),e.stroke(),!(a>800||i.some(u=>Math.abs(u.x-c.x)<138&&Math.abs(u.y-c.y)<25))&&(i.push(c),e.save(),e.font="600 12px Arial",e.lineWidth=4,e.strokeStyle="#091322",e.strokeText(f,c.x,c.y+17),e.fillText(f,c.x,c.y+17),e.restore()))}e.restore()}function p6(e,t,o,n=Math.random){const a=new Map;for(const i of e){if(i.id===(o==null?void 0:o.id)||i.mode==="metro"||!(i.speed>1.5)||!(t-i.time>=0&&t-i.time<=9))continue;const r=Math.hypot(i.x,i.z);if(r>5500)continue;let l=a.get(i.mode);l||a.set(i.mode,l=[]),r<2150&&l.length&&!l.central&&(l.length=0),r<2150&&(l.central=!0),!(l.central&&r>=2150)&&l.push(i)}if(a.size>1&&a.delete(o==null?void 0:o.mode),!a.size)return;const s=i=>i[Math.floor(n()*i.length)];return s(s([...a.values()]))}function m6(e){if(!Number.isFinite(e))return"No timing";if(e===0)return"On time";const t=Math.abs(e);return(t<60?t+"s":Math.floor(t/60)+"m "+t%60+"s")+(e<0?" late":" early")}function v6(e,t,o){const n=e[t];let a="",s,i=0;for(let r=t;r>=0;r--){const l=e[r];if(l.time<o-40||l.line!==n.line||l.to!==n.to)break;if(l.time>o||!Number.isFinite(l.speed)||l.speed<0)continue;const f=120-(o-l.time)*3,c=l.speed*3.6;i=Math.max(i,c),a+=(s===void 0||s-l.time>5?"M":"L")+f+" "+c.toFixed(1)+"h-.1",s=l.time}return{path:a,scale:Math.max(40,Math.ceil(i/20)*20)}}function g6(e,t,o,n={}){const a=e.points;let s=Math.min(e.cursor??0,a.length-1);for(;s>0&&a[s].time>t;)s--;for(;s+1<a.length&&a[s+1].time<=t;)s++;e.cursor=s;const i=a[s],r=a[s+1]||i;if(t-i.time>35||i.time-t>4)return null;const l=Math.max(0,Math.min(1,(t-i.time)/(r.time-i.time||1)));return n.id=e.id,n.mode=e.mode,n.line=i.line,n.to=i.to,n.x=i.x+(r.x-i.x)*l,n.z=i.z+(r.z-i.z)*l,n.time=i.time,n.angle=i.angle+((r.angle-i.angle+540)%360-180)*l,n.speed=e.mode==="ferry"&&!o?(i.speed??0)*(1-l)+(r.speed??0)*l:i.speed,n.delay=i.delay,n}const za=new Map,i0=new Map;let p3=-1/0,s0,Jr,m3;const Z1=["bus","tram","train","metro","ferry"];function v3(e,[t,o,n,a,s,i,r,l,f,c]){var p;if(!Z1.includes(o)||!a||a==="000"||!i||!r)return;const[u,h]=ki(i,r);if(u<$o[0]||u>$o[1]||h<$o[2]||h>$o[3])return;let d=e.get(n);if(d||(d={mode:o,id:n,points:[]},e.set(n,d)),!(((p=d.points.at(-1))==null?void 0:p.time)>=t))return d.points.push({line:a,to:s,x:u,z:h,time:t,angle:l||0,speed:f,delay:c}),e===za&&d.points.length>45&&d.points.shift(),!0}function x6(){if(globalThis.__HSL_REPLAY__)return;let e,t,o=0;function n(){clearTimeout(t),e==null||e.terminate(),e=void 0}function a(){if(clearTimeout(t),e||document.hidden)return;const s=e=new Worker(new URL("/hsl-3d/assets/hfp.worker-VD2easmQ.js",import.meta.url),{type:"module"});s.onerror=()=>{e===s&&(n(),t=setTimeout(a,15e3))},s.onmessage=({data:i})=>{if(e!==s)return;const r=Date.now()/1e3;let l=!1;for(const f of i)v3(za,f)&&Math.abs(r-f[0])<30&&(l=!0);if(l&&(p3=performance.now()),r>o){for(const[f,c]of za)r-c.points.at(-1).time>120&&za.delete(f);o=r+15}}}document.addEventListener("visibilitychange",()=>{document.hidden?(clearTimeout(t),t=setTimeout(n,2e4)):a()}),window.addEventListener("pagehide",n),window.addEventListener("pageshow",a),a()}async function y6(e=!1,t=null){!e&&!t&&x6();const o=await(await _e(e?"/crossing.json":"/replay.json")).json();if(o.forEach(n=>v3(i0,n)),s0=o[Math.floor(o.length*.005)][0],Jr=o.at(-1)[0],t){const n=i0.get(t).points,a=t==="90-1020"?1797190573:t==="6-1082"?1797190558:1797190533;s0=n.find(s=>s.time>=a).time,Jr=n.at(-1).time}m3=performance.now()}const rr=[];function w6(e){const t=e-p3<12e3&&za.size>2,o=t?Date.now()/1e3-3:s0+4+(e-m3)/1e3%(Jr-s0-5);rr.length=0;for(let n of(t?za:i0).values()){const a=g6(n,o,t,n.pose??(n.pose={}));if(a){if(n.mode==="ferry"){const s=n.points,i=n.cursor;t&&(n.sailing=M4(a,n.sailing,s[i],o,s.at(-1))),a.bend=z4(a,s,i)}if(n.mode==="tram"&&(a.hinges=void 0,n.rail=Rp(a,o>=n.lastTime&&o-n.lastTime<4?n.rail:null),n.lastTime=o),n.mode==="train"){a.railOffsets=void 0;const s=o>=n.lastTime&&o-n.lastTime<5?n.track:void 0;n.track=eu(a,s3,s),n.rail=n.track?{x:a.x,z:a.z}:Up(a,o>=n.lastTime&&o-n.lastTime<5?n.rail:null),n.lastTime=o}rr.push(a)}}return{online:t,time:o,vehicles:rr}}function b6(e,t){return(t?za:i0).get(e)}const j=e=>document.querySelector(e),Yo={bus:"#39adff",tram:"#23ed9a",train:"#ca90ff",metro:"#ff8849",ferry:"#5de5f5"},e1={bus:"Bus",tram:"Tram",train:"Train",metro:"Metro",ferry:"Ferry"},M6=[Hu,fp,cp,dp,sp];for(const[e,t]of Object.entries({search:ip,plus:op,minus:Qu,home:Zu,close:hp,help:Yu,region:Ku,left:ap,right:np}))j("#"+e).append(Di(t));const ze=new ud({canvas:j("#city"),antialias:!Ze(),powerPreference:"default"});Md(ze.getContext());const Ae=new f2,ee=new p1(45,1,1,9e4);Ae.background=new Te("#314b70");pp(Ae);const z6=D4(Ae);jh(Ae);bh(Ae);const k6=n5(Ae,If),g3=j4(Ae,Q);n6(Ae,ze);const S6=v4();$d(Ae);const A6=d5(Ae),Jn=j("#lighting");let t1;function x3(e){t1&&(t1.visible=e),f6(e),document.body.classList.toggle("day",e);const t=document.createElement("span");t.textContent=e?"Night":"Day",Jn.replaceChildren(Di(e?Ju:lp),t),Jn.title=e?"Switch to night":"Switch to daylight",Jn.setAttribute("aria-label",Jn.title)}let y3=!1;try{y3=localStorage.getItem("hsl3d-light")==="day"}catch{}const lt=new URLSearchParams(location.search);let me;lt.has("perf")&&b1(async()=>{const{frameMonitor:e}=await import("./frame-monitor-b9sWHWYW.js");return{frameMonitor:e}},[]).then(({frameMonitor:e})=>{me=e(ze)});const o1=lt.get("flyover"),a1=lt.get("crossing");function w3(){const e=Math.max(1,1.47*innerHeight/innerWidth);return[["palace","Eteläranta 10 · Palace",743,1003,76*e,1.63,.118,14],["market","Kauppatori · Market",824,752,105*Math.sqrt(e),.28,.72,1.3],["obelisk","Kauppatori · Keisarinnankivi",856.37,739.4,22,.28,.108,5.9],["frontage","Kauppatori · Pohjoisesplanadi 7",854,696,35*Math.sqrt(e),-.324,.116,11],["knits","Kauppatori · Textiles",875.5,744,4.65,-.62,.371,1.306],["fruit","Kauppatori · Stalls",804,751.6,7.8,-1.72,.23,1.4],["aisle","Kauppatori · Aisle",800,750,17,-1.525,.12,1.75],["waterline","South Harbour · Waterline",745,927,256,1.074,.036,10],["windows","Eteläranta 10 · Windows",743,1003,19,1.08,.54,14],["quay","Eteläranta 10 · Quay",743,1003,105*Math.sqrt(e),2.24,.15,12]]}const n1=lt.get("harbor"),b3=n1==="day"||n1==="night",i1=lt.get("district"),M3=i1==="night"||i1==="day",s1=b3?n1:M3?i1:lt.get("esplanadi"),z3=[["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],["port","Länsisatama",-1337,2707,580,.65,.56,10],["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23]],k3=s1==="night"||s1==="day",r0=k3?s1:lt.get("station"),S3=[["west","Esplanadi · West",351,723,19,-.06,.12,11],["south","Esplanadi · South",449,801,18,3.2,.12,10],["north","Esplanadi · North",423,719,18,.05,.13,9],["east","Esplanadi · East",525,717,21,.06,.12,9],["oblique","Esplanadi · Oblique",419,720,19,.89,.12,8],["park","Esplanadi · Park",461,739,14,.18,.21,9],["bookhouse","Kirjatalo · Esplanadi",255,726.27,31,.49,.134,13],["kirjatalo","Akateeminen Kirjakauppa · Pohjoisesplanadi 39",262.8,725.85,13,.21,.13,2.26],["books","Kirjatalo · Display window",246.8,726.64,5.3,-.57,.33,1.65],["arcade","Kirjatalo · Entrance",261.1,725.93,6.7,-.4,.24,1.65]],Ta=a1==="day"||a1==="night",ni=Ta?null:lt.get("ride"),zo=ni==="bus"?"6-1082":ni==="tram"?"40-633":ni==="train"?"90-1020":null,A3=!!zo&&ni!=="train",P3=ni==="train"?lt.get("view"):null,C3=!!zo&&lt.get("view")==="seat",P6=C3||P3==="window"||A3&&lt.get("view")==="driver";let Rt=!1;const Si=A3&&lt.get("view")==="front";let pt=!1;const T3=2.99;let r1=Ta||!!zo;const K1=!r1&&(o1==="day"||o1==="night");x3(zo?lt.get("light")!=="night":Ta?a1==="day":K1?o1==="day":r0==="night"?!1:r0==="day"||y3);Jn.onclick=()=>{const e=!document.body.classList.contains("day");x3(e);try{localStorage.setItem("hsl3d-light",e?"day":"night")}catch{}};y6(Ta,zo).catch(console.error);const rt=j("#overlay"),K=rt.getContext("2d"),Ei=Ze(),I3=n4(Ei),l1=s4(Ei),Q1=()=>l1.wake(performance.now());for(const e of["pointerdown","wheel","keydown","gesturechange","click","resize","visibilitychange"])window.addEventListener(e,Q1,{capture:!0,passive:!0});window.addEventListener("pointermove",e=>{e.buttons&&Q1()},{passive:!0});const C6=i4();let Jt=I3.ceiling,X,G,Ro,O,he,Se,de,re,le,pn="",mt,Le=!1,$e=[],va=[],jo=!1,lr=0,Kc=-1;const cn=3900;let ie=!1,l0,c1=!1;function _3(){c1||(c1=!0,b1(()=>import("./overview-jAr4Woee.js"),__vite__mapDeps([0,1,2])).then(e=>e.createOverview(j("#atlas"))).then(e=>{l0=e,O<cn&&!Ot()&&l0(re,le,cn,de,X,G)}).catch(e=>{console.warn("Regional map unavailable",e)}))}let js=!1,f1=!1,c0=!1;function T6(){if(c0=!0,!ze.extensions.has("KHR_parallel_shader_compile"))return;const e=new Map,t=new Set,o=Hd();e.set(o.material,o),Ae.traverse(s=>{const i=s.material;if(s.isMesh&&!s.children.length&&(i!=null&&i.isMaterial)&&!ze.properties.has(i)){if(i.isShaderMaterial){const r=i.vertexShader+i.fragmentShader+JSON.stringify(i.defines)+!!s.isInstancedMesh+!!s.instanceColor+i.side;if(t.has(r))return;t.add(r)}e.set(i,s)}});const n=!Ei&&Jt>=.8&&ze.capabilities.maxSamples>=4?new ao(1,1):null;function a(s){if(document.hidden||Ot()||ie||st!==null||Le){n==null||n.dispose(),c0=!1;return}if(s.timeRemaining()>2){const[i,r]=e.entries().next().value;if(e.delete(i),(r===o||r.parent&&Ae.getObjectById(r.id)===r)&&r.material===i&&!ze.properties.has(i)){const l=ze.getRenderTarget();try{n&&ze.setRenderTarget(n),ze.compileAsync(r,ee,Ae).then(()=>{var f;ze.properties.has(i)&&((f=ze.properties.get(i).currentProgram)==null||f.getUniforms())}).catch(()=>{})}finally{n&&ze.setRenderTarget(l)}}}e.size?requestIdleCallback(a):n==null||n.dispose()}e.size&&requestIdleCallback(a)}function I6(){var e;if(!(document.hidden||Ot()||st!==null||Le)){if(O>=540&&O<1600&&(c0||T6(),si.warmCabins()),!js&&O>=540&&O<1600){if(js=Nh(ze,Ae,ee,re,le,O),js&&n0&&Math.hypot(re-195,le-413)<850){const t=g3(re,le,O,n0,!0);R2(ze,Ae,ee,t)}return}!f1&&!c1&&O>1e3&&!((e=navigator.connection)!=null&&e.saveData)&&(f1=!0,_3())}}function f0(e=O){const t=Gt((e-2300)/(cn-2300),0,1);return Se+(Math.PI/2-1e-6-Se)*t*t*(3-2*t)}function C0(e){if(e.mode==="metro"){he=720,Se=1.5707;return}const t=yo(e.mode)[0]*G/(.69*X);he=Math.max(e.mode==="bus"?53:125,t),Se=.64,de=-2.24-e.angle*Math.PI/180}const Gt=(e,t,o)=>Math.min(o,Math.max(e,t));let fn=!1,Jo=null,ga=0;function L3(){fn=!1,Jo=null,re=185,le=515,he=O=1370,Se=.55,de=-2.38,Le=!1}L3();const Ya=j("#flyover");let st=null,mn=null;function d0(e){e&&(Jo=null),st=e?mn??0:null,Ya.setAttribute("aria-pressed",String(e)),Ya.title=e?"Pause flyover":"Fly over Helsinki",Ya.setAttribute("aria-label",Ya.title);const t=document.createElement("span");t.textContent=e?"Pause":mn!==null?"Resume":"Flyover",Ya.replaceChildren(Di(e?ep:tp),t)}d0(K1);Ya.onclick=()=>{if(st!==null){mn=st,d0(!1);return}ea(""),j("#finder").hidden=j("#source").hidden=!0,d0(!0),dn=-1/0};function J1(){st===null&&mn===null||(mn=null,d0(!1))}for(const e of["pointerdown","wheel","gesturestart","keydown","click"])document.addEventListener(e,t=>{var o,n;t.type!=="keydown"&&((n=(o=t.target).closest)!=null&&n.call(o,"#flyover,#lighting"))||t.type==="keydown"&&!["Escape","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)||J1()},{capture:!0,passive:!0});const ms=j("#viewport");let Ai=0,Pi=0;function T0(){const e=window.visualViewport;Ai=(e==null?void 0:e.offsetLeft)||0,Pi=(e==null?void 0:e.offsetTop)||0,ms.style.left=Ai+"px",ms.style.top=Pi+"px";const t=Math.round((e==null?void 0:e.width)||innerWidth),o=Math.round((e==null?void 0:e.height)||innerHeight);t<1||o<1||t===X&&o===G||(X=t,G=o,ms.style.width=X+"px",ms.style.height=G+"px",F3())}function F3(){Ro=Math.min(devicePixelRatio,1.6),ze.setPixelRatio(Jt*Math.min(Ro,Math.sqrt((Ei?135e4:195e4)/(X*G)))),ze.setSize(X,G),!(rt.width===Math.floor(X*Ro)&&rt.height===Math.floor(G*Ro))&&(rt.width=X*Ro,rt.height=G*Ro,rt.style.width=X+"px",rt.style.height=G+"px",K.setTransform(Ro,0,0,Ro,0,0),ee.clearViewOffset(),ee.aspect=X/G,ee.updateProjectionMatrix())}T0();for(const e of["resize","pageshow","focus"])window.addEventListener(e,T0);var n2;for(const e of["resize","scroll"])(n2=window.visualViewport)==null||n2.addEventListener(e,T0);document.addEventListener("visibilitychange",()=>{document.hidden||T0()});const D3=()=>innerWidth<600?.225:.41;let Fe=!1,Xe=!1,ii=0,Ci=0,h0=1;const On=new Pa(0,0,0,"YXZ");function E3(){ii=Ci=0,h0=1}function Ri(e,t){ii+=e,Ci=Gt(Ci+t,-1.18,1.18)}function I0(e,t=!1,o=!1,n=!1){var r;E3(),j("#north").title=e?"Centre ride view":"Face north",j("#follow").title=e?"Unlock camera · Esc to leave ride":"",Rt=e&&o&&n;const a=(r=$e.find(l=>l.id===mt))==null?void 0:r.mode;j("#info").classList.toggle("rail",a==="train"),document.body.classList.toggle("seated",Rt||a==="train"&&e&&o),j("#seat").setAttribute("aria-pressed",String(Rt)),j("#seat").textContent=Rt?"Orbit":"Seat",j("#seat").title=Rt?"Return to orbit":"Look ahead from the driver's seat",pt!==(e&&o)&&(j("#line").dataset.id=""),pt=e&&o,Xe=e&&t;const s=Xe&&!pt;a==="train"&&!Rt&&(j("#seat").title="Ride in the passenger compartment");const i=a==="ferry";j("#cab").setAttribute("aria-pressed",String(pt&&!Rt)),j("#cab").textContent=pt&&!Rt?"Orbit":a==="train"?"Window":"Cab",j("#cab").title=pt&&!Rt?"Return to orbit":a==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver",j("#alongside").setAttribute("aria-pressed",String(s)),j("#alongside").textContent=s?"Orbit":a==="train"?"Roof":i?"Deck":Si?"Front":"Side",j("#alongside").title=s?"Return to orbit":a==="train"?"Follow the overhead wire from the train roof":i?"Look forward from the upper deck":Si?"Track the cab from ahead":"Travel alongside at street level",Fe=e,document.body.classList.toggle("chasing",e),j("#chase").setAttribute("aria-pressed",String(e&&!Xe)),j("#chase").textContent=e&&!Xe?"Orbit":"Chase"}j("#chase").onclick=()=>wn(!1);j("#alongside").onclick=()=>wn(!0);j("#cab").onclick=()=>wn(!0,!0);j("#seat").onclick=()=>wn(!0,!0,!0);function wn(e,t=!1,o=!1){const n=$e.find(a=>a.id===mt);if(!(!n||n.mode==="metro")){if(Le=!0,I0(!Fe||e!==Xe||t!==pt||Rt!==o,e,t,o),!Fe){C0(n);return}if(Xe){if(n.mode==="train"){he=6.2,Se=1.04;return}if(n.mode==="ferry"){he=8.35,Se=.9,de=-n.angle*Math.PI/180+Math.PI;return}if(Si||pt){he=yo(n.mode)[0]/2+(pt?X<G?2.16:1.55:X/G<.8?11:6.4),Se=Math.asin(2.05/he),de=-n.angle*Math.PI/180-T3;return}he=n.mode==="bus"?14.9:25.5,Se=Math.asin(2.73/he),de=-n.angle*Math.PI/180-2.13;return}he=yo(n.mode)[0]*.5+(n.mode==="bus"?15:22),n.mode==="train"&&(he-=24),Se=n.mode==="train"?.215:.19,n.mode==="ferry"&&(he=innerWidth<600?63:48,Se=.255),de=-n.angle*Math.PI/180+(n.mode==="ferry"?D3():.095)}}function lo(e){e&&(Jo=null),mt=e,I0(!1),Le=!1,j("#info").hidden=!e}function ea(e){pn=e,lo(null),document.querySelectorAll("nav button").forEach(t=>t.classList.toggle("active",t.dataset.mode===e))}const cr=Object.create(null);function vs(e,t){const o=j(e);o.hidden!==t&&(o.hidden=t)}for(let[e,t]of["",...Z1].entries()){let o=document.createElement("button");if(o.dataset.mode=t,t){o.append(Di(M6[e-1])),o.style.setProperty("--color",Yo[t]);let n=document.createElement("span");n.textContent=e1[t],o.append(n),o.title=e1[t]}else o.textContent="All";o.append(document.createElement("small")),o.onclick=()=>ea(pn===t?"":t),j("nav").append(o)}ea("");j("#region").onclick=()=>{Jo=null,lo(null),de=0,Se=1.5707,re=-2800,le=-7800,he=O=3e4};j("#home").onclick=()=>{L3(),ea("")};function u0(e){const t=e*Math.PI/12;Fe?Ri(-t,0):de+=t}j("#left").onclick=()=>u0(-1);j("#right").onclick=()=>u0(1);j("#north").onclick=()=>Fe?E3():de=0;j("#tilt").onclick=()=>{Fe&&(I0(!1),Le=!1),ie?(he=1800,Se=.76):Se=Se>1.5?.76:1.5707};j("#close").onclick=()=>lo(null);j("#follow").onclick=()=>{if(Fe){I0(!1),Le=!1;return}if(Le=!Le,Le){const e=$e.find(t=>t.id===mt);e&&C0(e)}};function Ti(e){if(Fe){h0=Gt(h0*e,.45,1.25);return}y2(performance.now()),he=Gt(he*e,5.5,32e3)}j("#plus").onclick=()=>Ti(.7);j("#minus").onclick=()=>Ti(1.43);const R3=/Mac/.test(navigator.platform),_6=$h(R3);function U3(e,t){e*e+t*t>16&&k1(performance.now()),Le=!1;const o=2*O*Math.tan(ee.fov*Math.PI/360)/G;t/=Math.max(.22,Math.sin(f0())),re+=o*(e*Math.cos(de)+t*Math.sin(de)),le+=o*(-e*Math.sin(de)+t*Math.cos(de))}function el(e,t,o,n=0,a=t,s=o){var l;if(Fe){Ti(e),Ri(n+(a-t)*.004,(s-o)*.004);return}Math.abs(e-1)>.001?y2(performance.now()):Math.abs(n)>.004&&k1(performance.now()),t-=Ai,o-=Pi;const i=(l=ee.view)!=null&&l.enabled?ee.view.offsetY:0;o+=i,s+=i,a-=Ai,s-=Pi;const r=zc(t,o,X,G,de,f0(),ee.fov);if(de+=n,he=Gt(O*e,5.5,32e3),!Le){const f=zc(a,s,X,G,de,f0(he),ee.fov);re+=r[0]*O-f[0]*he,le+=r[1]*O-f[1]*he}O=he}const Ii=Kh(el);for(const e of["pointerdown","keydown","blur","gesturestart"])window.addEventListener(e,Ii.flush,!0);let He=null;rt.addEventListener("wheel",e=>{if(e.preventDefault(),He)return;const t=_6(e),o=e.deltaMode===1?16:e.deltaMode===2?G:1,n=e.deltaX*o,a=e.deltaY*o;if(Fe){e.ctrlKey||e.metaKey?Ti(Math.exp(a*.01)):Ri(-n*.004,-a*.004);return}if(t==="pinch"){Ii.push(a*.01,e.clientX,e.clientY,O);return}Ii.flush(),t==="orbit"?(de+=n*.004,Se=B1(Se,-a*.003)):t==="pan"?U3(n,a):Ti(Math.exp(a*.0018))},{passive:!1});const j3={passive:!1,capture:!0};window.addEventListener("gesturestart",e=>{e.target!==rt&&e.target!==document&&e.target!==document.body||(e.preventDefault(),!(no.size>=2)&&(He={scale:1,rotation:0,x:e.clientX??X/2,y:e.clientY??G/2}))},j3);window.addEventListener("gesturechange",e=>{if(!He)return;e.preventDefault();const t=e.scale>0?e.scale:He.scale,o=Number.isFinite(e.rotation)?e.rotation:He.rotation;Ii.push(Math.log(He.scale/t),He.x,He.y,O),o!==He.rotation&&el(1,He.x,He.y,(o-He.rotation)*Math.PI/180),He.scale=t,He.rotation=o},j3);window.addEventListener("gestureend",()=>He=null,!0);window.addEventListener("blur",()=>{He=null,no.clear()});rt.oncontextmenu=e=>e.preventDefault();let no=new Map,p0=0;rt.onpointerdown=e=>{rt.setPointerCapture(e.pointerId),no.set(e.pointerId,e),p0=0,j("#finder").hidden=j("#source").hidden=!0};rt.onpointermove=e=>{const t=no.get(e.pointerId);if(!t){rt.style.cursor=q3(e)?"pointer":"grab";return}let o=e.clientX-t.clientX,n=e.clientY-t.clientY;if(p0+=Math.abs(o)+Math.abs(n),no.size>1){const a=[...no.values()].find(i=>i!==t),s=Gh(t,a,e,a);if(s&&!He){const{scale:i,rotation:r,startX:l,startY:f,endX:c,endY:u}=s;el(i,l,f,r,c,u)}p0+=10}else Fe?Ri(o*.005,n*.005):e.buttons===2||e.shiftKey?(de-=o*.006,Se=B1(Se,n*.005)):U3(-o,-n);no.set(e.pointerId,e)};function q3(e){return va.find(t=>Math.abs(t.x-e.clientX+Ai)<t.w&&Math.abs(t.y-e.clientY+Pi)<(t.h||20))}rt.onpointerup=e=>{var t;if(no.delete(e.pointerId),!Fe&&p0<6&&!e.button){const o=(t=q3(e))==null?void 0:t.id;if(xe!=null&&xe.active&&!o)return;o&&(xe==null||xe.close()),lo(o)}};rt.onpointercancel=e=>no.delete(e.pointerId);function _0(e){let t=j("#source");t.hidden=!t.hidden&&t.textContent===e,t.textContent=e}j("#help").onclick=()=>_0((R3?"Two-finger scroll to pan. Pinch to zoom. Twist to rotate where supported. Hold Option and scroll sideways to rotate or vertically to tilt. ":"Drag to pan. Scroll or pinch to zoom. ")+"Use the arrow keys or Shift-drag to rotate and tilt. Select a line marker to follow a vehicle. Press R for a surprise ride on a moving service near central Helsinki. Drag or scroll to look around on a ride. Click the compass to centre, Unlock to explore freely or Esc to leave. Press G for Side trips or T to print a souvenir ticket. Counts cover the mapped area. Cars and pedestrians are simulated.");j("#status").onclick=()=>_0(zo?"Recorded HSL service on 13 December 2026. Passengers are simulated. Open the map without the ride parameter for live service.":Ta?"Recorded HSL route 19 approach to Kauppatori. Open the map without the crossing parameter to return to live service.":jo?"Live HSL positions via Digitransit HFP. Positions are buffered by three seconds for smooth motion.":"Replaying recorded HSL positions from 13 December 2026 while connecting to the live feed.");j("#search").onclick=()=>{j("#finder").hidden=!j("#finder").hidden,j("input").focus(),ol()};j("input").oninput=ol;function V3(){return[["Station entrance",140.5,396,Math.min(56,Math.max(38,48*G/X)),.12,.064,8.6],["Railway clock",190.34,361.61,X<G?58:52,.415,X<G?.71:.88,38.3],["Station forecourt",141,405,30,X<660?-1.55:-1.45,.076],["Rautatientori · Entrance K",107.1,399.08,X<G?22:14,-1.13,.158,1.52],["Rautatientori · Entrance L",174.44,395.6,X<G?24:15,1.29,.155,1.62],["Station lantern bearers",X<G?124.65:125.76,401.67,X<G?11.6:10.8,-.34,X<G?.78:.91,8.52],["Station · Hall windows",191.45,348.35,X<G?17:10.1,1.98,.125,4.12],["Rautatientori · Shelter H2044",212.58,360.41,X<G?9:5.7,1.03,.239,1.36],["Rautatientori · Waiting",212.48,360.03,X<G?10.85:4.65,-1.375,.246,1.24],["Rautatientori · Tram map",213.22,X<G?361.59:361.66,X<G?3.04:2.37,1.74,.4,1.52],["Rautatientori · Line 23",213.07,X<G?361.72:361.66,X<G?3.03:2.51,-1.78,.34,1.57],["Station · East wing",194,371,X<G?36:29,1.36,.088,8.6],["Station · Clock base",194,361.61,X<G?11:7.8,1.31,.057,2.45],["Station · East roof",189,348,X<G?61:48,1.41,1.19,13],["Rautatieaseman grilli",219.56,399.54,X<G?10.3:7.4,1.18,.046,1.36],["Kaivokatu · Ateneum",245,420,22,1.53,.225],["Kaivokatu · Traffic lights",X<G?238.25:235,X<G?419.45:420,X<G?17:10,.97,.201,.77],["Rautatientori · Junction",239,422,78,.1,1.45],["Rautatientori · Escalators",109.12,398.97,5.85,-1.5168,.46,-.5],["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],["Helsinki Central · West platforms",67,166,43,3.54,.265,2]]}function tl(e,t,o,n,a,s){fn=!1,ea(""),re=e,le=t,he=o,Jo=s?{x:e,z:t,height:s}:null,n!==void 0&&(de=n),Se=a??(n===void 0?.76:.39),dn=-1/0}let Za,d1,Qc,Jc,e2;const L0=j("#shuffle");L0.prepend(Di(rp));let da=0;function m0(e){xe==null||xe.close();const t=e??p6($e,Za,$e.find(o=>o.id===mt));if(!t){L0.hidden||j("#finder").hidden?_0("No moving services near central Helsinki right now."):j("#shuffle small").textContent="No nearby rides yet · Try again";return}J1(),fn=!1,ea(""),lo(t.id),j("#finder").hidden=j("#source").hidden=!0,j("input").blur(),dn=-1/0,da=1,wn(!0,t.mode!=="ferry",t.mode==="bus"||t.mode==="tram"),O=he}L0.onclick=()=>m0();function ol(){const e=j("input").value.toLowerCase(),t=j("#results");t.replaceChildren();const o=document.createDocumentFragment(),n=e.trim();L0.hidden=!!n,n||(j("#shuffle small").textContent="Board a moving service");for(const[a,s,i,r=1200,l,f,c=0]of[["Central Station",153,337,203,.43],["Helsinki Cathedral",731,402,245,.14],["Market Square",783,760,435,1.96],["South Harbour",925,858,340,.42,.235],...V3(),["Station platforms",105,118,120,3.48,.29],["Olympic Stadium",-683,-1450,435,.6,.48],["Hietalahti Market Hall",-522,1264,195,2.45,.41],["Kaapelitehdas",-1996,1438,320,-1.5,.4],["Esplanadi",460,740,368,1.48],...w3().map(([,...u])=>u),...z3.map(([,...u])=>u),...S3.map(([,...u])=>u),...N3]){if(!a.toLowerCase().includes(n))continue;const u=document.createElement("button");u.className="place",u.textContent=a,u.onclick=()=>{tl(s,i,r,l,f,c),j("#finder").hidden=!0},t.append(u)}for(let a of $e.filter(s=>(s.mode+" "+s.line+" "+s.to).toLowerCase().includes(e)).sort((s,i)=>+(String(i.line).toLowerCase()===n)-+(String(s.line).toLowerCase()===n)||s.line.localeCompare(i.line,"fi",{numeric:!0})).slice(0,60)){const s=document.createElement("button"),i=document.createElement("b");i.textContent=a.line,i.style.color=Yo[a.mode],s.dataset.mode=a.mode,s.append(i,a.to),s.onclick=()=>{ea(""),lo(a.id),Le=!0,C0(a),j("#finder").hidden=!0},n&&String(a.line).toLowerCase()===n?o.append(s):t.append(s)}t.prepend(o),t.children.length||(t.textContent="No matching vehicles")}let xe,fr=!1;const h1=j("#trips");async function F0(e=!1,t){if(xe!=null&&xe.active&&!e)return xe.close();if(!fr){fr=!0,h1.setAttribute("aria-busy","true"),j("#finder").hidden=j("#source").hidden=!0,j("input").blur(),J1();try{xe??(xe=(await b1(async()=>{const{excursions:o}=await import("./excursions-rvDwWhXr.js");return{excursions:o}},__vite__mapDeps([3,1,4]))).excursions({state:()=>({vehicles:$e,selected:mt,online:jo,time:d1,w:X,h:G}),project:(o,n)=>qs(o,n,Q(o,n)+5),view:(...o)=>{tl(...o),O=he,ga=W1(Jo,re,le,O),Q1()},ride:o=>{const n=$e.find(a=>a.id===o);return n?(n.mode==="metro"?(ea(""),lo(n.id),Le=!0,C0(n)):m0(n),!0):!1},board:()=>m0()})),xe.open(e,t)}catch(o){console.error(o),_0("Side trips could not load. Please reload the map.")}finally{fr=!1,h1.removeAttribute("aria-busy")}}}h1.onclick=()=>F0();j("#punch").onclick=()=>F0(!0);const t2=lt.get("challenge");/^[a-z0-9]{1,12}$/i.test(t2??"")&&window.addEventListener("load",()=>F0(!1,t2),{once:!0});document.addEventListener("click",e=>{var t,o;xe!=null&&xe.active&&((o=(t=e.target).closest)!=null&&o.call(t,"#home,#region,#flyover,#search,nav,#status,#help"))&&xe.close()},!0);window.onkeydown=e=>{if(e.key==="Escape"&&(xe!=null&&xe.active))return xe.close();if(e.target.tagName!=="INPUT"){if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&["g","t"].includes(e.key.toLowerCase()))return F0(e.key.toLowerCase()==="t");if(e.key.toLowerCase()==="r"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&m0(),e.key==="ArrowLeft"&&u0(-1),e.key==="ArrowRight"&&u0(1),e.key==="ArrowUp"||e.key==="ArrowDown"){const t=e.key==="ArrowUp"?.08:-.08;Fe?Ri(0,t):Se=B1(Se,t)}}e.key==="Escape"&&(j("#finder").hidden=j("#source").hidden=!0,lo(null))};const L6=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Helsinki",hour:"2-digit",minute:"2-digit",second:"2-digit"}),Xn=new q;function qs(e,t,o=4,n={}){return Xn.set(e,ie?0:Q(e,t)+o,t).project(ee),n.x=(1+Xn.x)*X/2,n.y=(1-Xn.y)*G/2,n.visible=Xn.z<1&&Xn.z>0,n}const N3=[["HELSINKI",60.17,24.94],["ESPOO",60.205,24.656],["VANTAA",60.293,25.04],["TAPIOLA",60.176,24.805],["VUOSAARI",60.207,25.144],["LEPPÄVAARA",60.22,24.81],["AIRPORT",60.317,24.969]].map(([e,t,o])=>[e,...ki(t,o)]),F6=[["KAMPPI",60.1679,24.9304],["KLUUVI",60.1717,24.9453],["KAARTINKAUPUNKI",60.1651,24.9488],["KRUUNUNHAKA",60.1739,24.956],["PUNAVUORI",60.1615,24.936],["KATAJANOKKA",60.1667,24.9695],["ETU-TÖÖLÖ",60.176,24.924],["KALLIO",60.184,24.95],["ULLANLINNA",60.158,24.951],["RUOHOLAHTI",60.163,24.914]].map(([e,t,o])=>[e,...ki(t,o)]);function B3(e){return!ie&&O<850&&e.mode!=="metro"}const dr=Zd();let hr=!0;const Hn=[],Ka=[],gs=[],ur=[],pr=[],xs=new Set,D6={bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"},ys=new Map;function E6(e){let t=ys.get(e);return t===void 0&&(t=Math.max(18,K.measureText(e).width/2+10),ys.size>=1024&&ys.clear(),ys.set(e,t)),t}function mr(e,t,o,n,a,s){var r;const i=pr[r=va.length+Ka.length]??(pr[r]={});i.x=t,i.y=o,i.w=n,i.h=s,i.id=a,e.push(i)}function R6(e,t){var s;if(Fe||xe!=null&&xe.quiet||st!==null||mn!==null){hr||(K.clearRect(0,0,X,G),va.length=0,xs.clear(),hr=!0);return}if(hr=!1,K.clearRect(0,0,X,G),K.textAlign="center",K.textBaseline="middle",gs.length=0,O>720){K.font=ie?"bold 13px Arial":"600 11px Arial",K.letterSpacing="2.6px",K.fillStyle=ie?"#2c4151":"#f1f7ffcc",K.shadowColor="black",K.shadowBlur=ie?0:5;for(let[i,r,l]of ie?N3:F6){let f=qs(r,l,35);f.visible&&(ie||K.fillText(i,f.x,f.y),gs.push({...f,name:i}))}K.shadowBlur=0,K.letterSpacing="0px"}e&&u6(K,qs,e,Yo[t.mode],O,B3(t)),va.length=Hn.length=Ka.length=0;const n=Math.max(130,O*1.35)**2,a=De.smoothstep(O,215,285);for(let i of $e){if(pn&&i.mode!==pn)continue;const r=(i.x-re)**2+(i.z-le)**2;if(!ie&&i.id!==mt&&r>n)continue;const l=ur[s=Hn.length]??(ur[s]={p:{},v:null}),f=qs(i.x,i.z,4,l.p);if(!f.visible||f.x<0||f.x>X||f.y<0||f.y>G||O<220&&i.id!==mt&&i.mode!=="metro"&&Yh(ee.position,i.x,Q(i.x,i.z)+4,i.z,Us)||(l.priority=i.id===mt?2:Number(xs.has(i.id)),l.opacity=ie||i.id===mt?1:1-De.smoothstep(r/n,.62,1),l.opacity<.05))continue;l.v=i,Hn.push(l);const c=Yo[i.mode];if(K.globalAlpha=l.opacity,ie){dr.regional(K,f.x,f.y,D6[i.mode]),mr(Ka,f.x,f.y,6.5,i.id,6.5);continue}if(i.mode==="metro"){const u=i.id===mt?9:6;K.fillStyle=c,K.strokeStyle="white",K.lineWidth=2,K.beginPath(),K.arc(f.x,f.y,u,0,Math.PI*2),K.fill(),K.stroke(),mr(Ka,f.x,f.y,u+3,i.id,u+3);continue}a&&(K.globalAlpha*=a,dr.dot(K,f.x,f.y,c))}if(K.globalAlpha=1,ie){K.save(),K.font="bold 13px Arial",K.letterSpacing="2px",K.lineWidth=3.5,K.lineJoin="round",K.strokeStyle="#ffffffed",K.fillStyle="#233847";for(const i of gs)i.y+=Kd(i,Ka),K.strokeText(i.name,i.x,i.y),K.fillText(i.name,i.x,i.y);K.restore()}xs.clear(),Hn.sort((i,r)=>r.priority-i.priority||r.p.y-i.p.y),K.font="bold 14px Arial";for(let{v:i,p:r,opacity:l}of Hn){const f=Yo[i.mode],c=i.id===mt;let u=r.x,h=r.y-(c&&i.mode!=="metro"?Math.max(57,Math.min(G*.32,G*yo(i.mode)[0]*.63/O)):37),d=E6(i.line);!c&&Qd(gs,va,u,h,d,O>5e3)||h<20||u<d||u>X-d||!c&&(h<100&&(u<280||u>X-285)||h>G-110&&Math.abs(u-X/2)<340||u>X-96&&Math.abs(h-G/2)<238)||(K.globalAlpha=l,xs.add(i.id),mr(va,u,h,d,i.id),K.strokeStyle=f,K.lineWidth=1.6,K.beginPath(),K.moveTo(u,h),K.lineTo(u,i.mode==="metro"?r.y-6:De.lerp(h+22,r.y,a)),K.stroke(),dr.badge(K,u,h,d,f,c,ie),K.fillStyle=c?"#071221":"white",K.fillText(i.line,u,h+1))}K.globalAlpha=1,va.push(...Ka)}const si=Ou(Ae,ze,j("#portrait")),it={};let dn=-1/0,vr,gr=0,xr=0,yr={angle:0,lift:0},Wa=0;function u1(e){var I,F,E,V;const t=st!==null||Le||no.size>0||He!==null||Math.abs(O-he)>.001*O||Ot(e),o=l1.rate(e,t,O);if(document.hidden||!l1.ready(e,o)){requestAnimationFrame(u1);return}me==null||me.begin(e,o),Ii.step(e-Wa),st===null?vr=void 0:vr??(vr=e);const n=st!==null&&(st>0||l6()||e-vr>3200),a=C6(e,n&&!document.hidden);st!==null?(st+=a,[re,le,O,Se,de]=Wh(st),O*=Gt(.85*G/X,1,1.85),he=O):O+=(1-Math.exp(-11.9*Math.min(.09,(e-Wa)*.001)))*(he-O);const s=w6(e);if($e=s.vehicles,jo=s.online,d1=s.time,Za=Math.floor(d1),me==null||me.mark(3),r1&&$e.length&&(r1=!1,lo(zo||$e[0].id),wn(!!zo||Ta&&lt.get("view")==="deck",P6,C3),O=he),(e-lr>500||!lr)&&(lr=e,s.time)){const U=L6.format(s.time*1e3);j("time").textContent!==U&&(j("time").textContent=U);const R=jo?"Live":"Replay";j("#status").textContent!==R&&(j("#status").textContent=R),j("#status").classList.toggle("live",jo);for(const B of Z1)cr[B]=0;for(const B of $e)cr[B.mode]++;for(const B of j("nav").children){const N=String(B.dataset.mode?cr[B.dataset.mode]:$e.length);B.lastChild.textContent!==N&&(B.lastChild.textContent=N)}}let i=$e.find(U=>U.id===mt);mt&&!i&&lo(null);const r=h6(i),l=Math.floor(e/250);if(i){const U=i.mode!=="bus"&&i.mode!=="tram"&&i.mode!=="train";if(vs("#chase",i.mode==="metro"),vs("#cab",U),vs("#seat",U),vs("#alongside",U&&i.mode!=="ferry"),Le){if(Fe&&!pt&&!(Xe&&(i.mode==="ferry"||i.mode==="train"))){const B=-i.angle*Math.PI/180,H=(i.mode==="ferry"?B+D3():Xe&&Si?B-T3:Hh(Xe?B-2.225:B,de,he,d6(i.x,i.z,he,Xe),Xe?(fe,ne)=>Number.isFinite(Us(i.x+fe,i.z+ne)):void 0))-de,te=Math.atan2(Math.sin(H),Math.cos(H)),Y=Gt((e-Wa)*.001,0,.1);de+=Gt(te*(1-Math.exp(-Y*5)),-1.7*Y,1.7*Y)}if(re=i.x,le=i.z,Fe&&!Xe&&i.mode==="train"){const B=-i.angle*Math.PI/180,N=((I=i.railOffsets)==null?void 0:I[2])??0;re+=Math.sin(B)*24+Math.cos(B)*N,le+=Math.cos(B)*24-Math.sin(B)*N}}if((Kc!==l||!j("#line").textContent||j("#line").dataset.id!==i.id)&&(Kc=l,j("#line").dataset.id=i.id,j("#line").textContent=e1[i.mode]+"  "+i.line,j("#line").style.color=Yo[i.mode],j("h2").textContent=i.to,j("p").textContent=(i.speed==null?"—":Math.round(i.speed*3.6))+" km/h   ·   Vehicle "+i.id+(pt?i.mode==="train"?" · Simulated carriage":" · Simulated driver":r?" · Estimated route":"")),Qc!==Za||Jc!==i.id||e2!==jo){Qc=Za,Jc=i.id,e2=jo;const B=b6(i.id,jo),N=v6(B.points,B.cursor,Za),H=Za-i.time;j("#telemetry").hidden=!N.path&&!Number.isFinite(i.delay),j(".speed-history").style.color=Yo[i.mode],j("#speed-path").setAttribute("d",N.path),j("#speed-path").setAttribute("transform","translate(2 23) scale(1 "+-20/N.scale+")"),j(".timing strong").textContent=H>9?"Stale report":H<0?"Awaiting data":m6(i.delay),j(".timing small").textContent=H>9?H+" s behind":"vs schedule"}const R=Fe?"Unlock":Le?"Stop following":"Follow vehicle";j("#follow").textContent!==R&&(j("#follow").textContent=R)}re=Gt(re,$o[0]+100,$o[1]-100),le=Gt(le,$o[2]+100,$o[3]-100),(O>2700||he>=cn)&&_3();const f=O>=cn+(ie?0:100)&&!!l0;f!==ie&&(ie=f,document.body.classList.toggle("regional",ie),dn=-1/0),ie&&l0(re,le,O,de,X,G);const c=Xe&&(i==null?void 0:i.mode)==="train",u=c&&!pt,h=Xe&&(i==null?void 0:i.mode)==="ferry",d=(Rt||c&&pt)&&i&&si.ready(i.mode)&&O<105,p=(u?54:d?X<G?86:74:45)*h0;ee.fov!==p&&(ee.fov=p,ee.near=d||u?.169:1,ee.updateProjectionMatrix());const m=!d&&!u&&!h&&mt&&!ie&&X<660&&G>X?Math.min(G*.19,154):0;m&&!((F=ee.view)!=null&&F.enabled)?ee.setViewOffset(X,G,0,m,X,G):!m&&((E=ee.view)!=null&&E.enabled)&&ee.clearViewOffset();const g=!Le&&!Fe&&st===null&&O<600;if(fn&&g&&O*Math.sin(Se)<70){const U=O*Math.cos(Se),R=re+U*Math.sin(de),B=le+U*Math.cos(de);if(Math.abs(R-ee.position.x)+Math.abs(B-ee.position.z)>1e-5){const N=Oh(ee.position,R,B,Us,s6);N&&(re+=N.x-R,le+=N.z-B)}}fn=g&&(fn||Math.abs(he-O)<.01);const y=ie?0:Q(re,le),v=c?A4(i,yo(i.mode)[0],Q,X<G,d?Rt?"seat":"window":P3==="side"?"side":"roof"):h?S4(i,Be.value,y):pt&&i?k4(i,yo(i.mode)[0],X<G,Q,d):null;v&&(de=v.yaw),yr=c||h||d?{angle:v.pitch,range:v.distance,lift:0}:Xh(re,le,de,(v==null?void 0:v.pitch)??f0(),(v==null?void 0:v.distance)??O,Le,(U,R)=>Math.max(0,Us(U,R,!!Le)-y),yr,(e-Wa)*.001,(U,R)=>(Le?Q:r6)(U,R)-y);const x=1-Math.exp(-.01046*Math.min(90,e-Wa));Wa=e;const{angle:w,range:b}=yr;ee.position.set(re+b*Math.cos(w)*Math.sin(de),y+b*Math.sin(w),le+b*Math.cos(w)*Math.cos(de));const z=W1(Jo,re,le,b);ga+=(z-ga)*x,Math.abs(ga-z)<.001&&(ga=z);const S=Xe?-i.angle*Math.PI/180:0,P=v?0:Xe&&Si?1.6-yo(i.mode)[0]/2:Xe?Zh(de-S,b*Math.cos(w),X/G,yo(i.mode)[0],i.mode==="bus"?3.37:yo(i.mode)[1],i.mode==="bus"?.34:.65):0;v?ee.lookAt(re+v.aim.x,y+v.aim.y,le+v.aim.z):ee.lookAt(re+Math.sin(S)*P,y+(Xe?1.35:Fe?i.mode==="ferry"?4.1:1.8:ga),le+Math.cos(S)*P),Fe&&(ii||Ci)&&(On.setFromQuaternion(ee.quaternion,"YXZ"),On.y+=ii,On.x=Gt(On.x+Ci,-1.52,1.52),ee.quaternion.setFromEuler(On)),ee.updateMatrixWorld(),me==null||me.mark(4),da!==1&&e-dn>180&&(c6(re,le,Jt,ie?O:Math.min(O,cn-1),ee,ze),dn=e),me==null||me.mark(5);const k=v?Math.atan2(ee.position.x-re-v.aim.x,ee.position.z-le-v.aim.z):de;j("#north svg").style.transform="rotate("+(k+ii)+"rad)";const M=ie||Se>1.5?"3D":"2D";j("#tilt").textContent!==M&&(j("#tilt").textContent=M);let A=b*.828/G,_=[.5,1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].find(U=>U/A>45)||1e3;const D=Math.round(_/A)+"px";j("#scale").style.width!==D&&(j("#scale").style.width=D);const C=_<1e3?_+" m":_/1e3+" km";j("#scale").textContent!==C&&(j("#scale").textContent=C),ie||me==null||me.gpu();let T;if(!ie){a4(it,re,le,b,ee.position),Af(it.x,it.z,it.range),g3(it.x,it.z,it.range,n0);const U=Mh(it.x,it.z,it.range,e*.001,ee.position);T=k6(it.x,it.z,it.range,e*.001,$e,ee.position,U)}S6(e,ee,$e,d,ie,T),ie||mp(it.x,it.z,it.range,Jt,ze.domElement.height),ie||Ld(ze,Ae,re,le,O,b0()||da===1),me==null||me.mark(6);const L=pt&&!d&&!h&&!c&&v;if(C4(ze,Ae,L?re+v.aim.x:re,L?le+v.aim.z:le,O,Jt,e,!da&&Le&&i&&!ie&&i.mode!=="metro",!!L),si.instruments(d||(i==null?void 0:i.mode)==="train"&&O<105?i:null,r,l*.25),si($e,pn,i,re,le,O,d,ee,ie,Fe),z6(!Fe&&r&&B3(i)?r:null,i&&Yo[i.mode],ze.domElement.height/G),da&&++da>2&&(da=0),me==null||me.mark(7),ie||(Bd($e,pn,re,le),A6(ee,e*.001),l5(ze,Ae,ee,O,Jt,e,Fe&&(i==null?void 0:i.mode)==="ferry"),Td(ze,Ae,ee,O,Jt,e),V5(ze,Ae,ee,Jt)),me==null||me.mark(8),R6(r,i),xe!=null&&xe.active&&xe.frame(e),me==null||me.mark(9),me==null||me.finish(ie,O),e>2700&&!ie){const U=I3.sample(e,o<60);U!==Jt&&!Ot()&&(Jt=U,F3())}if(++gr&&e-xr>1e3){const U=Math.round(gr*1e3/(e-xr));j("#fps").textContent=U+" FPS"+(o<=15?" · idle":""),e>1500&&(!js||!f1||!c0)&&!ie&&((V=window.requestIdleCallback)==null||V.call(window,I6)),!Ei&&e>5e3&&U>=11&&o===12&&O<1750&&!ie&&!Ot()&&e4(re,le,O,()=>!document.hidden&&!Ot()&&st===null&&!Le&&!ie),gr=0,xr=e,!j("#finder").hidden&&!j("#results").children.length&&ol()}requestAnimationFrame(u1)}if(!K1&&!Ta&&!zo&&(r0==="day"||r0==="night")){const e=lt.get("view"),t=V3(),o=["entrance","clock","forecourt","k","l","lanterns","glass","shelter","waiting","map","line23","wing","base","east-roof","grilli","kaivokatu","lights","junction","stairs","easttracks","stop12","westtracks"],n=b3?w3():M3?z3:k3?S3:null,a=n?(n.find(([s])=>s===e)??n[0]).slice(1):t[o.indexOf(e)]??t[0];tl(...a.slice(1)),O=he,ga=W1(Jo,re,le,O)}_2().then(()=>{var e;ze.extensions.has("KHR_parallel_shader_compile")&&ze.compileAsync(Ae,ee).catch(()=>{}),(e=window.requestIdleCallback)==null||e.call(window,()=>{!document.hidden&&!Ot()&&si.warmCabins()}),Ih(Ae),E5(Ae),t1=b4(Ae),Ae.add(g4()),requestAnimationFrame(u1)});export{ap as R,rp as S,hp as X,b1 as _,_e as a,M1 as b,Di as c,m6 as o};
