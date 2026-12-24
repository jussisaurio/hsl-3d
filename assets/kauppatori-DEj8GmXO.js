import{d as Q,c as ge,t as R,s as se,e as He,u as Ne,v as _t,w as ga,x as st,y as ba,z as Ma,A as ka}from"./three-DZTVF_9T.js";import{C as Gt,cm as za,b as tt,K as $,ai as $t,am as La,aa as Ot,an as Zt,ac as xt,a8 as gt,aN as Ta,M as ae,a9 as Ve,cs as Ht,g as ee,au as Sa,ap as Nt,cG as Vt,D as Xt,az as Xe,bc as at,H as Yt,cr as Ca,T as Ft,cJ as Fa,ch as Jt,aF as Pa,I as Oe,a0 as Ra,ax as Aa,V as qa,L as Da,cR as Ia,cb as Ua,b0 as Ea}from"./core-BSImhmJw.js";import{q as ve,r as Pt,w as Re,t as E,y as be,a as ja,A as W,B as A,C as Ce,k as ke}from"./surface-IMETv855.js";import de from"/hsl-3d/assets/data-c9e66b14965a84e475b0c229.js";const Qt="/detail-index.pack";function Wa(e){return typeof e=="string"&&e.startsWith("/city/openings/")}function Ba(e,t,a=Qt){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const l=await n.json();Object.assign(e,l)}).catch(n=>{throw r=void 0,n}))}}var Bt;const Rt=((Bt=de)==null?void 0:Bt[Qt])&&Ba(de,bt);function Kt(e){return!de||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(de[e]??e.slice(1))}let ea=!0;queueMicrotask(()=>{ea=!1});async function bt(e,t){var o,n;ea&&await Promise.resolve(),Rt&&!de[e]&&Wa(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await Rt(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=Kt(e),r=await globalThis.fetch(a,t);return!de||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const At=new WeakSet;let qt=-1/0;async function _a(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(At.has(t))return!0;n-qt>6&&t.isReady()&&(qt=n,t.getUniforms()&&At.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function Ye(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>_a(e,e.properties.get(n).currentProgram)))}class Ga extends za{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Fe=new Ga;let dt=0;function Ee(){dt++}Fe.addEventListener("childadded",Ee);Fe.addEventListener("childremoved",Ee);const $a=24;function Oa(){return Q.value?18:34}const H=new ee;function Za(e,t,a,r,o){const n=e.matrixWorld.elements,l=e.projectionMatrix.elements,s=1/l[0],i=1/l[5],c=Math.abs(n[9])+Math.abs(n[1])*s+Math.abs(n[5])*i;H.subVectors(e.position,t);const f=Math.abs(H.x*n[0]+H.y*n[1]+H.z*n[2]),u=Math.abs(H.x*n[4]+H.y*n[5]+H.z*n[6]),h=Math.abs(H.x*n[8]+H.y*n[9]+H.z*n[10]),d=(e.position.y-150)/c-h;return Math.max(a*(f/s+h),r*(u/i+h))<2*(o-2)*d}function Ha(){}function Na({child:e}){e.updateMatrixWorld(!0),Ee()}function Uo(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=Ha,e.addEventListener("childadded",Na),e.addEventListener("childremoved",Ee)}let y;const Dt=new Gt;function ta(){const e=new tt(1,1,{depthTexture:new $t(1,1,La),minFilter:$,magFilter:$}),t=new Ot;t.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));const a=new xt(t,new gt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Ve},border:{value:0},cubic:{value:!1},toOld:{value:new ae},toNew:{value:new ae},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D image;
uniform highp sampler2D depths;
uniform mat4 toOld,toNew;
uniform vec2 inverseSize;
uniform float border;
uniform bool cubic;
uniform bool fresh;


vec4 whole(vec4 c){return c.a>0.?vec4(c.rgb/c.a,1.):vec4(0.);}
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
gl_FragColor=whole(texelFetch(image,px,0));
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
gl_FragColor=whole(cubic?resolveCity(uv):textureLod(image,uv,0.));
}`,depthFunc:Ta}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new ae,view:new ae,stamp:-1/0,lens:new Sa,eye:new ee,orientation:new Ht,previous:new ae,current:new ae,remaining:0}}async function Eo(e,t,a,r){y||(y=ta(),t.add(y.copy)),await Ye(e,[y.copy],a,y.target),r&&await Ye(e,[y.copy],a,r)}function jo(e){y!=null&&y.borrowed&&y.full===e&&(y.version=-1)}function Wo(e,t,a,r,o=null,n=!1,l=490){var T;y||(y=ta(),t.add(y.copy));const{copy:s,target:i,projection:c,view:f}=y,{width:u,height:h}=e.domElement,d=s.material.uniforms,m=!!o&&n,p=o?n?Oa():0:Q.value?0:$a,x=u+2*p,w=h+2*p,b=o?u:x,q=o?h:w,P=y.full===o&&y.day===Q.value&&y.sky===ge()&&y.version===dt&&y.border===p&&i.width===b&&i.height===q&&c.equals(a.projectionMatrix)&&r>=y.stamp,C=P&&f.equals(a.matrixWorldInverse),v=p?y.lens:a;if(p&&!C){v.copy(a,!1);const g=v.projectionMatrix.elements;g[0]*=u/x,g[5]*=h/w,g[8]*=u/x,g[9]*=h/w,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),y.current.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)}const L=n&&a.position.y>=500&&!((T=a.view)!=null&&T.enabled)&&(!!o||!Q.value),k=L&&P&&!C&&y.remaining>0&&r-y.stamp<37&&Math.abs(y.orientation.dot(a.quaternion))>.99999999&&y.eye.distanceTo(a.position)*h*a.projectionMatrix.elements[5]<(o?2*(p-2):40)*(a.position.y-150)&&Za(a,y.eye,u,h,p);if(d.fresh.value=!k,d.border.value=p,d.cubic.value=m&&Q.value,k)y.remaining--,d.toOld.value.multiplyMatrices(y.previous,y.current.invert()),d.toNew.value.copy(d.toOld.value).invert();else if(!C||r-y.stamp>=l){y.borrowed=m,y.border=p,i.setSize(b,q),d.inverseSize.value.set(1/x,1/w),y.remaining=L?2:0,y.eye.copy(a.position),y.orientation.copy(a.quaternion),y.previous.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.full=o,y.day=Q.value,y.sky=ge(),y.stamp=r,y.version=dt,c.copy(a.projectionMatrix),f.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||i);const g=e.getClearAlpha();e.getClearColor(Dt),e.setClearColor(0,0);try{e.render(Fe,v)}finally{e.setClearColor(Dt,g)}o&&!m&&(e.setRenderTarget(i),d.image.value=o.texture,d.depths.value=o.depthTexture,s.visible=!0,e.render(s,a))}catch(g){throw y.version=-1,g}finally{e.setRenderTarget(o),s.visible=!1,d.image.value=i.texture,d.depths.value=i.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(i),d.image.value=o.texture,d.depths.value=o.depthTexture,s.material.uniformsNeedUpdate=!0),Fe.visible=!1,s.visible=!0;try{return e.render(t,a),m?i:o}finally{Fe.visible=!0,s.visible=!1}}function ht(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const Va=3e4;async function aa(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,l;try{return await new Promise((s,i)=>{r&&(l=()=>i(r.reason),r.addEventListener("abort",l,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>s(c),ht(o,i),n=setTimeout(()=>i(Error("Worker job timed out")),Va),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(i):t!==void 0&&o.postMessage(t,a)})}finally{l&&r.removeEventListener("abort",l),clearTimeout(n),o.onmessage=null,ht(o,null),o.terminate()}}function Xa(e){const t=globalThis.__hslBoot,a=Kt(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function Ya(e){const t=await Xa(e);if(t)return t;const a=await bt(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Mt(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const oa=Mt(ve[0],ve[2],ve[1]-ve[0],ve[3]-ve[2]),Bo=Mt(-3600,-7800,12e3),_o=Mt(-2150,-1800,5200);function kt(e,t=Pt){const a=2**(Pt-t);return{size:E*a,scale:a,west:Math.floor((be+e.west/E)/a),north:Math.floor((Re+e.north/E)/a),east:Math.ceil((be+e.x(1)/E)/a),south:Math.ceil((Re+e.z(1)/E)/a)}}function Go(e){const t=kt(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-be,l=r-Re;a.push({key:ja(n,l),u:e.u(n*E),v:e.v(l*E),width:E/e.width,height:E/e.height})}return a}const Je=11,$o=1024,le=kt(oa,Je),Oo=le.size,te=le.scale,Zo={west:(le.west*te-be)*E,east:(le.east*te-be)*E,north:(le.north*te-Re)*E},Ja=kt(oa,Je-1);function Ho(e,t,a){const r=e===Je?le:e===Je-1?Ja:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function ra(){const{west:e,north:t,east:a,south:r}=le,o=[];for(let n=e;n<a;n++)for(let l=t;l<r;l++){const s=n*te-be,i=l*te-Re;o.push({key:n+"-"+l,dx:s,dz:i})}return o}const B=(W.east-W.west)*A+1,Ae=(W.south-W.north)*A+1;function it(e){const t=new Int8Array(e),a=new Int16Array(Ae*B);let r=0;for(let n=0;n<Ae;n++){let l=0,s=0;for(let i=n*B;i<(n+1)*B;i++){const c=n?a[i-B]:0;let f=t[r++];f===-128&&(f=t[r++]&255|t[r++]<<8),l=a[i]=l+c-s+f,s=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:l}of ra())o.set(n+","+l,sa(a,n,l));return{heights:a,regions:o}}const na=A*te/4;function sa(e,t,a,r){const o=na+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const l=(t-W.west)*A,s=(a-W.north)*A,i=new Int16Array(o+1);i.fill(32767);for(let c=-1;c<o;c++){const f=s+c*4,u=Math.max(f,0),h=Math.min(Ae-1,f+4);let d=32767;for(let m=-1;m<o;m++){const p=l+m*4,x=Math.max(p,0),w=Math.min(B-1,p+4);let b=32767;for(let P=u;P<=h;P++){if(r){for(let v=x;v<=w;v++)b=Math.min(b,zt(r,v,P));continue}const C=P*B+w;for(let v=P*B+x;v<=C;v++)b=Math.min(b,e[v])}const q=Math.min(i[m+1],b);i[m+1]=b,m>=0&&c>=0&&(n[c*o+m]=Math.min(q,d)*.1-2),d=q}}return n}const Qa=Math.ceil(B/8);function zt(e,t,a){const r=(a>>3)*Qa+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const pe=4,j=pe*A+4,z=j*2+1;(-W.north*A-j)*B+-W.west*A-j;const Se=2,ie=(pe-Se)*A,we=z-ie,Ka=[[ie,ie,we,we]],eo=[[0,0,z,ie],[0,ie,ie,we],[we,ie,z,we],[0,we,z,z]];function ia(e,t,a=new Int16Array(z*z)){const r=new Int8Array(e);let o=0;for(const[n,l,s,i]of t)for(let c=l;c<i;c++){let f=0,u=0;for(let h=c*z+n,d=c*z+s;h<d;h++){const m=c>l?a[h-z]:0;let p=r[o++];p===-128&&(p=r[o++]&255|r[o++]<<8),f=a[h]=p+f+m-u,u=m}}if(o!==r.length)throw Error("Invalid centre grid");return a}function to(e){const t=new Map,a=na+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of ra()){if(o>=pe||o+te<=-pe||n>=pe||n+te<=-pe){t.set(o+","+n,r);continue}const l=r.slice();t.set(o+","+n,l);for(let s=0;s<a;s++){const i=n*A+s*4;if(!(Math.abs(i)>j-4))for(let c=0;c<a;c++){const f=o*A+c*4;if(Math.abs(f)>j-4)continue;let u=32767;for(let h=-4;h<=4;h++){const d=(j+i+h)*z+j+f;for(let m=d-4;m<=d+4;m++)u=Math.min(u,e[m])}l[s*a+c]=u*.1-2}}}return t}let xe;async function ao(e){if(typeof Worker>"u")return it(e);try{return await aa(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-CNJRvThg.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?it(e):it(await Lt())}}let G,J,oo,ue=B,Pe=Ae,qe=-W.west*A,ot=-W.north*A;async function Lt(e="/terrain.bin"){return Ya(e)}let U=!1,De=!1,Ze,ct,je=0;async function Qe(e){const t=await Lt(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(G=ia(t,Ka),U=De=!0):({heights:G,blocks:J,regions:xe}=await ao(t),U=De=!1),ue=U?z:B,Pe=U?z:Ae,qe=U?j:-W.west*A,ot=U?j:-W.north*A}async function ca(){const e=await Lt("/surround.bin");ia(e,eo,G),xe=void 0,De=!1,performance.mark("hsl-surround")}async function ro(){await io(),De&&(Ze??(Ze=ca().catch(async()=>{try{await Qe()}finally{Ze=void 0}})),await Ze)}function no(e,t){return De?(!Ze&&performance.now()>=je&&ro().catch(()=>{je=performance.now()+5e3}),e>=-Se&&e<Se&&t>=-Se&&t<Se):!U||e>=-4&&e<4&&t>=-4&&t<4?!0:(!ct&&performance.now()>=je&&(ct=Qe().catch(a=>{ct=null,je=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function No(){return U}async function so(){var e,t;if((e=de)!=null&&e["/centre.bin"])try{await Qe("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await ca();return}catch(a){console.warn("Loading full terrain",a)}return Qe()}function io(){return oo??(oo=so().catch(e=>{console.warn("Terrain unavailable",e)}))}function Y(e,t){return(J?zt(J,e,t):G[t*ue+e])*.1}function It(e,t){if(!G&&!J)return 0;const a=e/Ce,r=t/Ce,o=Math.floor(a),n=Math.floor(r),l=a-o,s=r-n,i=o+qe,c=n+ot;if(U&&(i<0||c<0||i>=ue||c>=Pe))return 0;const f=Math.max(0,Math.min(ue-1,i)),u=Math.max(0,Math.min(Pe-1,c));if(l===0&&s===0)return Y(f,u);const h=i<0||i>=ue-1?f:f+1,d=c<0||c>=Pe-1?u:u+1,m=Y(h,u),p=Y(f,d);if(l+s<=1){const w=Y(f,u);return w+(m-w)*l+(p-w)*s}const x=Y(h,d);return x+(p-x)*(1-l)+(m-x)*(1-s)}function Vo(){if(U)return G.slice();const e=new Int16Array(z*z);if(!G&&!J)return e;for(let t=0;t<z;t++){const a=ot-j+t;if(J)for(let r=0;r<z;r++)e[t*z+r]=zt(J,qe-j+r,a);else{const r=a*ue+qe-j;e.set(G.subarray(r,r+z),t*z)}}return e}function Xo(e,t){return U&&(xe??(xe=to(G))),(xe==null?void 0:xe.get(e+","+t))??sa(U?null:G,e,t,J)}function ze(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function Yo(e,t,a){const r=e/Ce,o=t/Ce,n=Math.floor(r),l=Math.floor(o),s=r-n,i=o-l,c=.5/Ce,f=n+qe,u=l+ot;if(!G&&!J||f<0||u<0||f>=ue-1||u>=Pe-1||s<=c||s>=1-c||i<=c||i>=1-c)return!1;const h=Y(f,u),d=Y(f+1,u),m=Y(f,u+1),p=Y(f+1,u+1);return a[0]=ze(h,d,m,p,s,i),a[1]=ze(h,d,m,p,s+c,i)-ze(h,d,m,p,s-c,i),a[2]=ze(h,d,m,p,s,i+c)-ze(h,d,m,p,s,i-c),!0}const Le=128,_=65;let Ke=2048,ce=512;const D=new Nt(-R/2,R/2,-R/2,R/2,1,600);D.layers.set(1);D.up.set(0,0,-1);const la=new Vt({side:Xt});la.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Te=e=>new tt(Ke,Ke,{format:at,type:Yt,minFilter:$,magFilter:$,depthBuffer:!1,...e}),ua=new Ot;ua.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));const co="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Tt(e,t){const a=new xt(ua,new gt({vertexShader:co,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Ie=new Xe(new Uint16Array(_*_),_,_,at,Yt);Ie.minFilter=Ie.magFilter=$;const F={city:{value:null},shade:{value:null},ground:{value:Ie},leap:{value:new ee},level:{value:0},base:{value:0},ray:se.sunRay,power:{value:new ee},air:{value:new ee}},fa=Tt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:F.shade,leap:F.leap}),da=Tt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(_-1)/_}+${.5/_},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
const float metre=1./${R}.;
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${ga}.,floorY+1.2);
float own=roof(at);
if(own>y){

bool found=false;
for(int i=0;i<16&&!found;i++){
float a=float(i)*.785398,r=i<8?3.:6.;
vec2 q=st+vec2(cos(a),sin(a))*r*metre;
if(roof(q)<y){at=q;found=true;}
}
if(!found)y=own+1.;
}
float open=0.;vec3 light=vec3(0.);
for(int i=0;i<16;i++){
float a=(float(i)+.5)*.39269908;
vec2 d=vec2(cos(a),sin(a));
float rise=0.,wall=160.;
for(int k=0;k<11;k++){
float r=2.+1.35*float(k)*float(k);
vec2 q=at+d*r*metre;
float h=roof(q)-y;
if(h<=0.)continue;
float s=h/sqrt(h*h+r*r);
if(s<=rise)continue;
wall=min(wall,r);
float mid=.5*(rise+s),hit=y+r*mid/sqrt(max(.02,1.-mid*mid));
float facing=max(0.,dot(-d,ray.xz));
light+=(s-rise)*(air*.42+power*facing*(facing>.05?sunAt(q-d*2.5*metre,hit):0.));
rise=s;
}
open+=1.-rise;

float r=clamp(1.3*(y-floorY),1.5,wall*.75);
vec2 q=at+d*r*metre;
light+=.7*(air*.5+power*max(0.,ray.y)*sunAt(q,land(q)+.6));
}
gl_FragColor=vec4(light/16.,open/16.);
}`,F),ha=e=>Tt(`
varying vec2 st;uniform sampler2D shade;
void main(){
vec2 m=vec2(1.5/${R}.,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:F.shade}),ma=ha("min"),va=ha("max"),Ue=new Ca;let S,ya,mt=!0,pa=0,N=0,We=0,X,Ut=-1,Be,lt;function lo(){mt=!0,pa=performance.now()}function uo(e){He()&&(Ke=1024,ce=256);const t=()=>new tt(ce*Ne,ce*_t/Ne,{depthBuffer:!1,minFilter:$,magFilter:$});S={city:Te({depthBuffer:!0,minFilter:Ft,magFilter:Ft}),shades:[Te(),Te(),Te()],houses:Te(),glow:[t(),t()]},Ye(e,[fa,ma,va],Ue,S.shades[0]).then(()=>Ye(e,[da],Ue,S.glow[0])).then(()=>{ya=!0})}const re=4;function fo(e,t){const a=Math.floor(It(e,t)/5)*5-5;X={x:e-R/2,z:t-R/2,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<_;r++)for(let n=0;n<_;n++,o++)Ie.image.data[o]=Fa.toHalfFloat(It(X.x+n*R/(_-1),X.z+r*R/(_-1)));Ie.needsUpdate=!0,D.position.set(e,400,t),D.lookAt(e,0,t),D.updateMatrixWorld()}function ho(e,t,a){const r=a%re,o=Math.floor(a/re),n=R/re,l=Ke/re;D.left=-R/2+r*n,D.right=D.left+n,D.bottom=R/2-(re-o)*n,D.top=D.bottom+n,D.updateProjectionMatrix();const{overrideMaterial:s,background:i}=t,c=e.getClearColor(new Gt),f=e.getClearAlpha();t.overrideMaterial=la,t.background=null,e.setClearColor(0,1),S.city.viewport.set(r*l,o*l,l,l),S.city.scissor.copy(S.city.viewport),S.city.scissorTest=!0,e.setRenderTarget(S.city);try{e.render(t,D)}finally{e.setClearColor(c,f),Object.assign(t,{overrideMaterial:s,background:i})}}function mo(e){for(const[t,a,r]of[[ma,S.city,S.shades[0]],[va,S.shades[0],S.houses]]){const o=F.shade.value;F.shade.value=a.texture,e.setRenderTarget(r),e.render(t,Ue),F.shade.value=o}}function vo(e){const[t,a,r]=F.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,l=Math.min(11,Math.ceil(Math.log2(90/n)));let s=S.houses.texture;const[i,c,f]=S.shades;for(let u=0;u<l;u++){const h=u===l-1?f:u&1?c:i,d=2**u;F.shade.value=s,F.leap.value.set(t/o*d/R,r/o*d/R,d*n),e.setRenderTarget(h),e.render(fa,Ue),s=h.texture}S.shades=[i,f,c],F.shade.value=s}function Jo(e,t,a,r,o,n){if(!se.dayMix.value||!no(a,r)||(S||uo(e),!ya))return;const l=e.getRenderTarget();if(!N){const s=Math.round(a/Le)*Le,i=Math.round(r/Le)*Le,c=Be===void 0||Math.max(Math.abs(a-Be),Math.abs(r-lt))>Le,f=performance.now()-pa>(X?400:0);if(n&&X)return;if(mt&&f||c)c&&(Be=s,lt=i),mt=!1,N=1;else if(Ut!==ge())N=2;else return}if(N===1)We||fo(Be,lt),ho(e,t,We),++We===re*re&&(We=0,mo(e),N=2);else if(N===2){Ut=ge(),F.city.value=S.houses.texture;const s=se.sunLight.value,i=se.skyLight.value;F.power.value.set(...s).multiplyScalar(se.sunRay.value[1]>0?.5:0),F.air.value.set(...i).multiplyScalar(.34),F.base.value=X.base,vo(e),N=3}else{const s=N-3,i=S.glow[1];F.level.value=s;const c=s%Ne,f=Math.floor(s/Ne);i.viewport.set(c*ce,f*ce,ce,ce),e.setRenderTarget(i);const u=e.autoClear;e.autoClear=!1,e.render(da,Ue),e.autoClear=u,++N===3+_t&&(N=0,S.glow.reverse(),st.cityGlow.value=i.texture,st.cityShade.value=F.shade.value,st.cityFrame.value.set(X.x,X.z,X.base,1),Ee())}e.setRenderTarget(l)}const M=new Nt(-1,1,1,-1,.5,2400),vt=new ee,wa=new Ht;M.layers.set(1);let Et;function yo(){if(Et===ge())return;Et=ge();const[e,t,a]=se.sunRay.value;vt.set(e,Math.max(t,.05),a).normalize(),M.position.copy(vt),M.lookAt(0,0,0),wa.copy(M.quaternion).invert(),fe=!0}const po=new Vt({side:Xt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),oe={sunScroll:{value:new Ve},sunDepth:{value:null},sunMatrix:{value:new ae},sunParams:{value:new ee(0,0,0)},sunSoft:{value:new Ve}},Qo=`
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec2 sunScroll;
uniform vec3 sunParams;
uniform vec2 sunSoft;
float sunTap(vec3 q,vec2 at,float lift){return texture(sunDepth,q+vec3(at,-lift));}

bool sunCoarse=false;
float sunVisibility(vec3 p,vec3 normal,float outside){

outside=citySun(p,normal,mix(.8,outside,skyParams.z));
if(sunParams.z<=0.)return outside;
vec3 q=(sunMatrix*vec4(p+normal*sunParams.y,1.)).xyz*.5+.5;
float edge=max(abs(q.x-.5),abs(q.y-.5));
if(edge>.497)return outside;


q.xy+=sunScroll;
q.z-=.00003;
float cover=(1.-smoothstep(.35,.495,edge))*sunParams.z;
if(sunCoarse)return mix(outside,texture(sunDepth,q),cover);
vec2 d=vec2(.34,.17)*sunParams.x;
float sun=.5*(sunTap(q,d,0.)+sunTap(q,-d,0.));





if(sun>0.&&sunSoft.x>0.){
float far=0.;
vec2 at=vec2(.96,.28);
for(int i=0;i<12;i++){
if(i==4&&far>3.99){far=12.;break;}
float t=sqrt(1.-float(i)/12.);
far+=sunTap(q,at*t*sunSoft.x,t*sunSoft.y);
at=mat2(-.73737,.67549,-.67549,-.73737)*at;
}


sun=min(sun,smoothstep(0.,1.,far/6.-1.));
}
return mix(outside,sun,cover);
}
float exposureAt(vec3 p,vec3 normal,float outside){

float facing=dot(normal,sunVector);
if(facing<=0.){sunHit=sunUsed=0.;return 0.;}
float visible=sunVisibility(p,normal,outside);
sunHit=sunUsed=visible*facing;
return visible;
}


void groundSun(float exposure){
sunUsed=exposure*.743;
sunHit=sunUsed*pow(max(0.,sunRay.y)/.743,.5);
}
`;function wo(e,t,a,r,o){const n=e>0?8-e:0,l=t>0?8-t:0;e&&jt(n,0,Math.abs(e),8,a,r,o),t&&jt(Math.max(0,-e),l,8-Math.abs(e),Math.abs(t),a,r,o)}function jt(e,t,a,r,o,n,l){for(let s=t;s<t+r;){const i=s+n&7,c=Math.min(8-i,t+r-s);for(let f=e;f<e+a;){const u=f+o&7,h=Math.min(8-u,e+a-f);l(f,s,u,i,h,c),f+=h}s+=c}}let _e,Ge,Wt,yt=850,xa=!1,I,fe=!0,pt,wt,ne;const K=new ee;function Ko(){lo(),fe=!0}function er(e,t,a,r,o,n=!1){const l=oe.sunParams.value,s=ba(),i=Q.value&&se.sunLight.value[0]>0;if(l.z=i?1-Jt.smoothstep(o,s?850:1900,s?1550:3e3):0,!l.z)return;yo();const c=xa&&o<yt;if(n&&I&&ne&&!c&&!fe)return;if(!I){const w=He()?1024:2048;w===1024&&(yt=1300);const b=new $t(w,w,Pa);b.wrapS=b.wrapT=Oe,b.compareFunction=Ra,b.magFilter=b.minFilter=$,I=new tt(w,w,{format:at,depthTexture:b}),l.x=1/w}const f=o<86||ne===160&&o<116,u=o>440||ne===1024&&o>=300,h=!s&&I.width>=2048&&o>(ne===2048?620:760),d=f?160:h?2048:u?1024:448,m=d/8;K.set(a,18,r).applyQuaternion(wa);const p=Math.round(K.x/m)*m,x=Math.round(K.y/m)*m;!fe&&!c&&pt===p&&wt===x&&ne===d||xo(e,t,p,x,d,o)}function xo(e,t,a,r,o,n){const l=oe.sunParams.value,s=o/8,i=(a-pt)/s,c=(r-wt)/s,f=!fe&&o===ne&&o>=1024&&Math.abs(a-_e)<=o&&Math.abs(r-Ge)<=o&&n>=yt&&Math.abs(K.z-Wt)<400&&Math.abs(i)+Math.abs(c)===1;f||(_e=a,Ge=r,Wt=K.z,M.far=o>1024?6400:2400,K.set(a,r,K.z).applyQuaternion(M.quaternion),M.position.copy(K).addScaledVector(vt,M.far/2),M.updateMatrixWorld());const u=(a-_e)/s&7,h=(r-Ge)/s&7,d=a-_e-o/2,m=r-Ge-o/2,p=I.width/8;function x(C,v,L,k){M.left=d+C*s,M.bottom=m+v*s,M.right=M.left+L*s,M.top=M.bottom+k*s,M.updateProjectionMatrix()}function w(C,v,L,k,T,g){x(C,v,T,g),I.viewport.set(L*p,k*p,T*p,g*p),I.scissor.copy(I.viewport),I.scissorTest=f,e.setRenderTarget(I),e.render(t,M)}fe=!1;const b=e.getRenderTarget(),q=t.overrideMaterial,P=t.background;try{t.background=null,t.overrideMaterial=po,f?wo(i,c,u,h,w):w(0,0,0,0,8,8),x(0,0,8,8),oe.sunScroll.value.set(u/8,h/8),l.y=o/I.width*1.35,o>448||Ma("soft")?oe.sunSoft.value.set(0,0):oe.sunSoft.value.set(.42/o,16/(M.far-M.near)),oe.sunMatrix.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),xa=f,pt=a,wt=r,ne=o,oe.sunDepth.value=I.depthTexture}catch(C){throw fe=!0,C}finally{e.setRenderTarget(b),t.overrideMaterial=q,t.background=P}}const $e=192,et=new Xe(new Uint8Array($e*$e*4),$e,$e,Aa);et.minFilter=et.magFilter=$;et.needsUpdate=!0;const tr={lampField:{value:et},lampCorner:{value:new Ve(1e6,1e6)}},ar={walls:new Map,stale:!1},or=`
uniform sampler2D lampField;
uniform vec2 lampCorner;
vec3 localLamp(vec3 p,vec3 n,vec3 viewDir,float gloss){
float away=length(p.xz-cameraPosition.xz);
if(away>96.)return vec3(0.);
vec2 uv=(p.xz-lampCorner)/384.;
if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return vec3(0.);
vec4 sampleLight=textureLod(lampField,uv,0.);
if(sampleLight.a<.014)return vec3(0.);
vec3 source=sampleLight.rgb/sampleLight.a;
vec2 delta=(source.xy-.5)*36.;
float dy=source.z*128.-10.-p.y;
float weight=sampleLight.a*smoothstep(-1.5,2.,dy)*(1.-smoothstep(8.,13.,dy));


weight*=1.75/(1.+.03*dy*dy);
weight*=1.-smoothstep(59.,96.,away);
vec3 l=normalize(vec3(delta.x,max(.2,dy),delta.y));
float diffuse=max(0.,dot(n,l));
float shine=max(0.,dot(reflect(-viewDir,n),l));
return weight*vec3(1.,.726,.438)*(.13+1.15*diffuse+gloss*pow(shine,29.));
}
`;async function go({source:e,options:t}){return{image:await createImageBitmap(e,t)}}const bo=3e4;function Mo(e,t=go){let a,r=0,o=!1;const n=new Map;function l(){if(!o){o=!0,a==null||a.terminate(),a=void 0;for(const i of n.values())i.retry()}}function s({data:{id:i,image:c,error:f}}){const u=n.get(i);if(!u)return c==null?void 0:c.close();f?u.fail(new Error(f)):u.accept({image:c})}return function(c,f={},{signal:u}={}){return new Promise((h,d)=>{u==null||u.throwIfAborted();const m=++r;let p;function x(){n.delete(m),clearTimeout(p),u==null||u.removeEventListener("abort",b)}function w(v){x(),d(v)}function b(){w(u.reason)}function q({image:v}){if(x(),u!=null&&u.aborted)return v.close();h(v)}const P={id:m,source:c,options:f};function C(){n.delete(m),clearTimeout(p),t(P).then(q,w)}if(u==null||u.addEventListener("abort",b,{once:!0}),o)return C();if(!a)try{a=e(),a.onmessage=s,ht(a,l)}catch{return l(),C()}n.set(m,{accept:q,fail:w,retry:C}),p=setTimeout(l,bo);try{a.postMessage(P)}catch{C()}})}}const ko=Mo(()=>new Worker(new URL("/hsl-3d/assets/decode-map.worker-BbJV9yGn.js",import.meta.url),{type:"module"}));async function zo(e,t){const a=await bt(e,{signal:t});if(!a.ok)throw Error(e+" HTTP "+a.status);const r=await ko(await a.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"},{signal:t});return t!=null&&t.aborted&&(r.close(),t.throwIfAborted()),r}const Lo={value:0},ut={cloudDome:{value:null},domeReady:{value:!1}},To=`
vec3 nightLights(vec3 ray,vec3 sky){
if(moonRay.y<-.03)return sky;
const float radius=.0078;
float c=dot(ray,moonRay);
if(c<.96)return sky;
float night=daylight?.0:skyParams.w;
float phase=.5-.5*dot(moonRay,sunRay);
sky+=vec3(.12,.135,.16)*night*phase*pow(max(0.,(c-.96)*25.),5.);
vec3 right=normalize(cross(vec3(0.,1.,0.),moonRay));
vec3 up=cross(moonRay,right);
vec2 p=vec2(dot(ray,right),dot(ray,up))/radius;
float r=length(p),aa=max(.02,fwidth(r));
if(r>1.+aa)return sky;
vec3 n=normalize(right*p.x+up*p.y-moonRay*sqrt(max(0.,1.-min(1.,r*r))));
float lit=smoothstep(-.03,.16,dot(n,sunRay));
float maria=.5+.25*sin(p.x*4.1+1.7*sin(p.y*3.2))+.25*sin(p.y*5.3+1.3*sin(p.x*4.7+.8));
vec3 disc=vec3(.98,.96,.90)*(.76+.24*maria);
float low=1.-smoothstep(.02,.32,moonRay.y);
disc*=mix(vec3(1.),vec3(1.,.77,.52),low);

float strength=daylight?.42*(1.-.55*skyParams.y):1.;
vec3 dark=daylight?sky:max(sky,sky*.8+vec3(.022,.026,.034)*night);
return mix(sky,mix(dark,disc,lit*strength),1.-smoothstep(1.-aa,1.+aa,r));
}
`,So=`
vec3 horizonColor(vec3 ray) {
if(!daylight) {

float city = .5-.5*ray.z;
return mix(mix(vec3(.092,.142,.242),vec3(.170,.168,.206),city*city),vec3(.222,.200,.186),.75*weatherAir.x);
}
float facing = max(0.,dot(ray.xz,sunSide));
float lobe = facing*facing*(1.-.85*smoothstep(0.,.30,-ray.y));

return mix(skyAway,skyGlow,mix(lobe*lobe,lobe,skyParams.y));
}


vec3 relight(vec4 city) {
if(skyParams.z>=1.&&cityFrame.w<=0.)return vec3(1.);
const vec3 fill=vec3(.65,.73,.83), key=vec3(.55,.46,.35);

vec3 around=mix(vec3(dot(skyLight,vec3(.333))),skyLight,.5);
return mix((fill*around*city.a+.62*city.rgb+sunHit*key*sunLight)/(fill+sunUsed*key),vec3(1.),selfLit);
}
vec3 airlight(vec3 eye, vec3 color) {
float rangeXZ=length(eye.xz);
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));


float haze=1.-exp2(-rangeXZ*(.00010+.00017*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(4200.,9400.,rangeXZ)*(1.-aerial));
if(daylight) {
vec3 normal=facingOf(eye);
vec4 city=cityLight(cameraPosition-eye,normal);

haze=1.-(1.-haze)*exp2(-rangeXZ*.00042*(1.-smoothstep(40.,320.,cameraPosition.y)));
color*=relight(city);


float lit=smoothstep(0.,.58,sunHit*(1.-weatherAir.x));
vec2 p=(cameraPosition-eye).xz;
vec3 shade=mix(vec3(.93,.90,.87),vec3(1.30,1.20,1.05),weatherAir.x);
color*=mix(mix(shade,vec3(1.32,1.235,1.10),lit),vec3(1.),selfLit);

color*=mix(1.20,1.,smoothstep(.05,.45,sunRay.y));

float shadow=sin(dot(p,vec2(.0031,-.002)))+.57*sin(dot(p,vec2(.0028,.0067)));
color*=mix(vec3(1.02,1.,.968),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow)*(1.-skyParams.y));
color=shown(color);

if(skyParams.y>0.){
float forward=pow(max(0.,dot(ray,sunRay)),6.);
float low=(1.-smoothstep(60.,420.,cameraPosition.y))*(1.-smoothstep(.2,.8,abs(ray.y)));
haze=1.-(1.-haze)*exp2(-rangeXZ*skyParams.y*low*(.0006+.0036*forward));
}
}else color=shown(color);
haze=1.-(1.-haze)*exp2(-rangeXZ*weatherAir.y*(1.-aerial));
return mix(color,horizonColor(ray),haze);
}
`,ft=4,ye={seaIce:ka,waveField:{value:null},ferries:{value:Array.from({length:ft},()=>new qa)},bends:{value:new Float32Array(ft)},speeds:{value:new Float32Array(ft)},boatCount:{value:0}};function rr(e,t,a){let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(ye.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),ye.bends.value[r]=o.bend||0,ye.speeds.value[r]=Jt.smoothstep(o.speed||0,.35,5.6),++r===ye.ferries.value.length)break}ye.boatCount.value=r}const Co=`
uniform sampler2D cloudDome;
uniform bool domeReady;
vec3 photographedSky(vec3 ray,float lod){
vec2 azimuth=daylight?sunSide:vec2(.8,.6);
vec3 photoSun=normalize(vec3(azimuth.x,1.11111,azimuth.y));
vec2 wind=vec2(sin(waveTime*.018),cos(waveTime*.013))*.077;
vec3 at=normalize(ray+vec3(wind.x,0.,wind.y)*ray.y*(1.-smoothstep(.82,.99,dot(ray,photoSun))));
vec2 axis=vec2(dot(at.xz,azimuth),dot(at.xz,vec2(-azimuth.y,azimuth.x)));
vec2 uv=vec2(.5+atan(axis.y,axis.x)*.15915494,asin(clamp(at.y,0.,1.))*.63661977);
vec3 radiance=textureLod(cloudDome,uv,daylight?max(lod,2.4*(1.-skyParams.x)):lod).rgb;
vec3 horizon=horizonColor(at);
float overcast=1.-smoothstep(.01,.33,radiance.b-radiance.r);
if(!daylight){
vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,at.y));
vec3 bounce=mix(mix(vec3(.215,.215,.262),vec3(.350,.285,.255),.5-.5*at.z),vec3(.160,.168,.222),smoothstep(.0,.60,at.y));
float relief=textureLod(cloudDome,uv,lod+4.).g-radiance.g;
float moon=max(0.,moonRay.y)*(.5-.5*dot(moonRay,sunRay));
float near=pow(max(0.,dot(ray,moonRay)),12.);
clear+=vec3(.020,.034,.060)*moon;
bounce+=vec3(.100,.118,.150)*moon*(.35+radiance.g+1.6*near);
radiance=mix(clear,bounce*clamp(1.2+2.2*relief-.45*radiance.g,.55,1.6),overcast);
return mix(horizon,radiance,smoothstep(.002,.145,at.y));
}
if(skyParams.x<1.){
float cosine=dot(ray,sunRay), glow=max(0.,cosine);
float height=clamp(at.y,0.,1.);
float high=min(1.,2.*(skyParams.x+skyParams.y));
vec3 clear=mix(horizon,skyZenith,smoothstep(0.,mix(.34,.62,high),height));
float facing=max(0.,.5+.5*dot(normalize(at.xz+.0001),azimuth)), band=exp(-pow((height-.17)*8.,2.));
clear+=band*mix(vec3(.15,.035,.05)*skyParams.y,vec3(-.02,.10,.055)*(1.-high),facing*facing);
clear+=(skyGlow-clear)*skyParams.y*.55*pow(facing,3.)*exp(-height*4.6);
clear+=(vec3(.2,.13,.07)*pow(glow,20.)+vec3(.2,.17,.12)*pow(glow,240.))*(.25+.75*min(1.,sunLight.r));
vec3 shade=mix(skyZenith,skyAway,.62)*.82;
vec3 fire=mix(skyAway,skyGlow,.35+.65*facing)*(.70+.12*facing+.32*radiance.g*radiance.g);
clear=mix(clear,mix(shade,fire,smoothstep(.35,.98,radiance.g)*(.4+.6*facing)*high),overcast*.86*mix(smoothstep(.04,.30,height),1.,high));
clear+=skyGlow*pow(glow,9.)*overcast*(1.-overcast)*1.5*skyParams.y;
radiance=mix(clear,radiance,skyParams.x);
radiance=mix(horizon,radiance,smoothstep(.0,.05+.095*skyParams.x,at.y));
float disc=smoothstep(.99994,.99998,cosine)*min(1.,sunLight.r)*(1.-.8*overcast);
return mix(radiance,vec3(1.,.97,.86),disc);
}
return mix(horizon,radiance,smoothstep(.002,.145,at.y));
}
`;async function Fo(){try{return await aa(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function nr(e){const t=new Xe(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Oe,t.generateMipmaps=!0,t.anisotropy=He()?1:2,t.magFilter=$,t.minFilter=Da,t.needsUpdate=!0,ye.waveField.value=t,Fo().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let r=8125;for(let s=0;s<a.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,a[s]=r>>>24;const o=new Xe(a,256,256,at);o.wrapS=o.wrapT=Oe,o.generateMipmaps=!0,o.magFilter=$,o.minFilter=Ia,o.needsUpdate=!0;const n=He();zo(n?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const i=new Ua(s);i.wrapS=Oe,i.needsUpdate=!0,ut.cloudDome.value=i,ut.domeReady.value=!0}).catch(()=>console.warn("Using a cloudless sky"));const l=new xt(new Ea(2,2),new gt({depthWrite:!1,uniforms:{daylight:Q,waveTime:Lo,...ut},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying vec3 direction;
      ${So}
      ${Co}
      ${To}
void main(){
vec3 ray=normalize(direction);
if(domeReady){
gl_FragColor=vec4(nightLights(ray,photographedSky(ray,0.)),1.);
return;
}
vec3 horizon=horizonColor(ray);
vec3 zenith=daylight?skyZenith:vec3(.018,.035,.092);
vec3 sky=mix(horizon,zenith,sqrt(clamp(ray.y*1.7,0.,1.)));
if(daylight)sky+=vec3(.31,.22,.11)*sunLight*pow(max(0.,dot(ray,sunVector)),16.);
gl_FragColor=vec4(sky,1.);
}`}));return l.renderOrder=100,l.frustumCulled=!1,l.userData.first=!0,e.add(l),o}function Po({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:l,apron:s}){const{x:i,z:c,pixelsWide:f,pixelsHigh:u,metresPerPixel:h}=e,d=f*h,m=u*h,p=ke(i,c);if(ke(i+d,c+m)!==p)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||ke(s.x,s.z)!==p||s.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const x=[],w=Math.cos(t),b=Math.sin(t);for(const[v,L,k,T="south"]of n){const g=k.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");g.forEach((O,V)=>{for(let Z=0;Z<O.length;Z++){const he=O[Z];if(he===" ")continue;const me=o[he];if(!me||!["produce","textiles"].includes(me.goods))throw Error("Unknown stall design "+he);const Me=(Z-(O.length-1)*.5)*a,St=(V-(g.length-1)*.5)*r,rt=i+v*h+Me*w+St*b,nt=c+L*h+St*w-Me*b;if(!(rt>=i&&rt<i+d&&nt>=c&&nt<c+m))throw Error("Stall outside market crop");const Ct=V===0&&(g.length>1||T==="north")?-1:1;x.push({x:rt,z:nt,canopy:me,yaw:t,front:Ct,heading:t+(Ct<0?Math.PI:0)})}})}if(!x.length)throw Error("Empty market");for(const v of l){const[L,k,T,g]=v;if(v.length!==6||!v.every(Number.isFinite)||L===T&&k===g)throw Error("Invalid market lane");if(ke(L,k)!==p||ke(T,g)!==p)throw Error("Market lane outside tile")}function q(v,L,k,T,g){const O=g+Math.abs(k),V=g+Math.abs(T);if(v+O<=i||L+V<=c||v-O>=i+d||L-V>=c+m)return!1;const Z=g*(Math.abs(k)+Math.abs(T));for(const he of x){const me=he.x-v,Me=he.z-L;if(Math.abs(me)<O&&Math.abs(Me)<V&&(!Z||Math.abs(me*T-Me*k)<Z))return!0}return!1}function P(v,L,k=1.92){return q(v,L,0,0,k)}function C({x:v,z:L,dx:k,dz:T,offset:g,length:O}){const V=k*O/2,Z=T*O/2;return q(v+T*g+V,L-k*g+Z,V,Z,2.4)}return{tile:p,frame:{x:i,z:c,width:d,depth:m},apron:s,yaw:t,stalls:x,lanes:l,obstructed:P,crossesStalls:C}}const Ro={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},sr=Po(Ro);export{er as $,_o as A,Go as B,Wo as C,Oa as D,jo as E,Eo as F,Yo as G,ko as H,Ba as I,ra as J,te as K,$o as L,Oo as M,zo as N,Xa as O,No as P,Xo as Q,na as R,ft as S,Zo as T,Fe as U,Ya as V,Ee as W,Uo as X,no as Y,nr as Z,io as _,bt as a,Jo as a0,rr as a1,So as b,Vo as c,oe as d,Lo as e,tr as f,or as g,It as h,Ko as i,Ye as j,sr as k,ro as l,ar as m,Co as n,ut as o,_a as p,Ro as q,ht as r,Qo as s,oa as t,Ho as u,Kt as v,aa as w,ye as x,Mt as y,Bo as z};
