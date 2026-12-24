import{d as J,c as ge,t as R,s as se,e as Ne,u as Oe,v as Ve,w as _t,x as Mo,y as ko,z as zo,A as Lo}from"./three-Ccsc1zEb.js";import{C as Gt,cm as To,b as ot,K as $,ai as $t,am as So,aa as Ot,an as Zt,ac as gt,a8 as bt,aN as Fo,M as ae,a9 as Xe,cs as Ht,g as K,au as Co,ap as Nt,cG as Vt,D as Xt,az as Ye,bc as at,H as Yt,cr as Po,T as Pt,cJ as Ro,ch as Jt,aF as Ao,I as Ze,a0 as qo,ax as Eo,V as Do,L as Io,cR as Uo,cb as jo,b0 as Wo}from"./core-BSImhmJw.js";import{q as me,r as Rt,w as Ae,t as I,y as be,a as Bo,A as j,B as A,C as Ce,k as ke}from"./surface-IMETv855.js";import fe from"/hsl-3d/assets/data-c9e66b14965a84e475b0c229.js";const Qt="/detail-index.pack";function _o(e){return typeof e=="string"&&e.startsWith("/city/openings/")}function Go(e,t,o=Qt){let r;return function(){return r??(r=t(o).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const l=await n.json();Object.assign(e,l)}).catch(n=>{throw r=void 0,n}))}}var Bt;const At=((Bt=fe)==null?void 0:Bt[Qt])&&Go(fe,Mt);function Kt(e){return!fe||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(fe[e]??e.slice(1))}let eo=!0;queueMicrotask(()=>{eo=!1});async function Mt(e,t){var a,n;eo&&await Promise.resolve(),At&&!fe[e]&&_o(e)&&((a=t==null?void 0:t.signal)==null||a.throwIfAborted(),await At(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const o=Kt(e),r=await globalThis.fetch(o,t);return!fe||!r.ok||o===e||!o.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const qt=new WeakSet;let Et=-1/0;async function $o(e,t,o=4e3){var a;const r=performance.now()+o;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(qt.has(t))return!0;n-Et>6&&t.isReady()&&(Et=n,t.getUniforms()&&qt.add(t)),(a=e.adopt)==null||a.call(e),await new Promise(requestAnimationFrame)}return!1}async function Je(e,t,o,r){const a=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,o)}finally{e.setRenderTarget(a)}await Promise.all(t.map(({material:n})=>$o(e,e.properties.get(n).currentProgram)))}class Oo extends To{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Pe=new Oo;let dt=0;function je(){dt++}Pe.addEventListener("childadded",je);Pe.addEventListener("childremoved",je);const Zo=24;function Ho(){return J.value?18:34}const H=new K;function No(e,t,o,r,a){const n=e.matrixWorld.elements,l=e.projectionMatrix.elements,s=1/l[0],i=1/l[5],c=Math.abs(n[9])+Math.abs(n[1])*s+Math.abs(n[5])*i;H.subVectors(e.position,t);const f=Math.abs(H.x*n[0]+H.y*n[1]+H.z*n[2]),u=Math.abs(H.x*n[4]+H.y*n[5]+H.z*n[6]),h=Math.abs(H.x*n[8]+H.y*n[9]+H.z*n[10]),d=(e.position.y-150)/c-h;return Math.max(o*(f/s+h),r*(u/i+h))<2*(a-2)*d}function Vo(){}function Xo({child:e}){e.updateMatrixWorld(!0),je()}function Ua(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=Vo,e.addEventListener("childadded",Xo),e.addEventListener("childremoved",je)}let y;const Dt=new Gt;function to(){const e=new ot(1,1,{depthTexture:new $t(1,1,So),minFilter:$,magFilter:$}),t=new Ot;t.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));const o=new gt(t,new bt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Xe},border:{value:0},cubic:{value:!1},toOld:{value:new ae},toNew:{value:new ae},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Fo}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,o.userData.vital=!0,{copy:o,target:e,projection:new ae,view:new ae,stamp:-1/0,lens:new Co,eye:new K,orientation:new Ht,previous:new ae,current:new ae,remaining:0}}async function ja(e,t,o,r){y||(y=to(),t.add(y.copy)),await Je(e,[y.copy],o,y.target),r&&await Je(e,[y.copy],o,r)}function Wa(e){y!=null&&y.borrowed&&y.full===e&&(y.version=-1)}function Ba(e,t,o,r,a=null,n=!1,l=490){var T;y||(y=to(),t.add(y.copy));const{copy:s,target:i,projection:c,view:f}=y,{width:u,height:h}=e.domElement,d=s.material.uniforms,m=!!a&&n,p=a?n?Ho():0:J.value?0:Zo,x=u+2*p,w=h+2*p,b=a?u:x,q=a?h:w,P=y.full===a&&y.day===J.value&&y.sky===ge()&&y.version===dt&&y.border===p&&i.width===b&&i.height===q&&c.equals(o.projectionMatrix)&&r>=y.stamp,F=P&&f.equals(o.matrixWorldInverse),v=p?y.lens:o;if(p&&!F){v.copy(o,!1);const g=v.projectionMatrix.elements;g[0]*=u/x,g[5]*=h/w,g[8]*=u/x,g[9]*=h/w,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),y.current.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)}const L=n&&o.position.y>=500&&!((T=o.view)!=null&&T.enabled)&&(!!a||!J.value),k=L&&P&&!F&&y.remaining>0&&r-y.stamp<37&&Math.abs(y.orientation.dot(o.quaternion))>.99999999&&y.eye.distanceTo(o.position)*h*o.projectionMatrix.elements[5]<(a?2*(p-2):40)*(o.position.y-150)&&No(o,y.eye,u,h,p);if(d.fresh.value=!k,d.border.value=p,d.cubic.value=m&&J.value,k)y.remaining--,d.toOld.value.multiplyMatrices(y.previous,y.current.invert()),d.toNew.value.copy(d.toOld.value).invert();else if(!F||r-y.stamp>=l){y.borrowed=m,y.border=p,i.setSize(b,q),d.inverseSize.value.set(1/x,1/w),y.remaining=L?2:0,y.eye.copy(o.position),y.orientation.copy(o.quaternion),y.previous.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.full=a,y.day=J.value,y.sky=ge(),y.stamp=r,y.version=dt,c.copy(o.projectionMatrix),f.copy(o.matrixWorldInverse);try{e.setRenderTarget(a||i);const g=e.getClearAlpha();e.getClearColor(Dt),e.setClearColor(0,0);try{e.render(Pe,v)}finally{e.setClearColor(Dt,g)}a&&!m&&(e.setRenderTarget(i),d.image.value=a.texture,d.depths.value=a.depthTexture,s.visible=!0,e.render(s,o))}catch(g){throw y.version=-1,g}finally{e.setRenderTarget(a),s.visible=!1,d.image.value=i.texture,d.depths.value=i.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(i),d.image.value=a.texture,d.depths.value=a.depthTexture,s.material.uniformsNeedUpdate=!0),Pe.visible=!1,s.visible=!0;try{return e.render(t,o),m?i:a}finally{Pe.visible=!0,s.visible=!1}}function ht(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const Yo=3e4;async function oo(e,t,o=[],r){r==null||r.throwIfAborted();const a=e();let n,l;try{return await new Promise((s,i)=>{r&&(l=()=>i(r.reason),r.addEventListener("abort",l,{once:!0}),r.throwIfAborted()),a.onmessage=({data:c})=>s(c),ht(a,i),n=setTimeout(()=>i(Error("Worker job timed out")),Yo),t instanceof Promise?t.then(c=>{a.onmessage&&!(r!=null&&r.aborted)&&a.postMessage(c,o)}).catch(i):t!==void 0&&a.postMessage(t,o)})}finally{l&&r.removeEventListener("abort",l),clearTimeout(n),a.onmessage=null,ht(a,null),a.terminate()}}function Jo(e){const t=globalThis.__hslBoot,o=Kt(e),r=t==null?void 0:t.get(o);return r&&t.delete(o),r}async function Qo(e){const t=await Jo(e);if(t)return t;const o=await Mt(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function kt(e,t,o,r=o){if(![e,t,o,r].every(Number.isFinite)||o<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:o,height:r,u:a=>(a-e)/o,v:a=>(a-t)/r,x:a=>e+a*o,z:a=>t+a*r})}const ao=kt(me[0],me[2],me[1]-me[0],me[3]-me[2]),_a=kt(-3600,-7800,12e3),Ga=kt(-2150,-1800,5200);function zt(e,t=Rt){const o=2**(Rt-t);return{size:I*o,scale:o,west:Math.floor((be+e.west/I)/o),north:Math.floor((Ae+e.north/I)/o),east:Math.ceil((be+e.x(1)/I)/o),south:Math.ceil((Ae+e.z(1)/I)/o)}}function $a(e){const t=zt(e),o=[];for(let r=t.north;r<t.south;r++)for(let a=t.west;a<t.east;a++){const n=a-be,l=r-Ae;o.push({key:Bo(n,l),u:e.u(n*I),v:e.v(l*I),width:I/e.width,height:I/e.height})}return o}const Qe=11,Oa=1024,le=zt(ao,Qe),Za=le.size,ee=le.scale,Ha={west:(le.west*ee-be)*I,east:(le.east*ee-be)*I,north:(le.north*ee-Ae)*I},Ko=zt(ao,Qe-1);function Na(e,t,o){const r=e===Qe?le:e===Qe-1?Ko:null;return!!r&&t>=r.west&&t<r.east&&o>=r.north&&o<r.south}function ro(){const{west:e,north:t,east:o,south:r}=le,a=[];for(let n=e;n<o;n++)for(let l=t;l<r;l++){const s=n*ee-be,i=l*ee-Ae;a.push({key:n+"-"+l,dx:s,dz:i})}return a}const B=(j.east-j.west)*A+1,qe=(j.south-j.north)*A+1;function it(e){const t=new Int8Array(e),o=new Int16Array(qe*B);let r=0;for(let n=0;n<qe;n++){let l=0,s=0;for(let i=n*B;i<(n+1)*B;i++){const c=n?o[i-B]:0;let f=t[r++];f===-128&&(f=t[r++]&255|t[r++]<<8),l=o[i]=l+c-s+f,s=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:n,dz:l}of ro())a.set(n+","+l,so(o,n,l));return{heights:o,regions:a}}const no=A*ee/4;function so(e,t,o,r){const a=no+1,n=new Float32Array(a*a);if(!e&&!r)return n.fill(-2);const l=(t-j.west)*A,s=(o-j.north)*A,i=new Int16Array(a+1);i.fill(32767);for(let c=-1;c<a;c++){const f=s+c*4,u=Math.max(f,0),h=Math.min(qe-1,f+4);let d=32767;for(let m=-1;m<a;m++){const p=l+m*4,x=Math.max(p,0),w=Math.min(B-1,p+4);let b=32767;for(let P=u;P<=h;P++){if(r){for(let v=x;v<=w;v++)b=Math.min(b,Lt(r,v,P));continue}const F=P*B+w;for(let v=P*B+x;v<=F;v++)b=Math.min(b,e[v])}const q=Math.min(i[m+1],b);i[m+1]=b,m>=0&&c>=0&&(n[c*a+m]=Math.min(q,d)*.1-2),d=q}}return n}const ea=Math.ceil(B/8);function Lt(e,t,o){const r=(o>>3)*ea+(t>>3),a=e.address[r];if(!a)return e.base[r];const n=(o&7)*8+(t&7);return a>0?e.base[r]+e.bytes[(a-1)*64+n]:e.full[(-a-1)*64+n]}const ye=4,U=ye*A+4,z=U*2+1;(-j.north*A-U)*B+-j.west*A-U;const Se=2,ie=(ye-Se)*A,pe=z-ie,ta=[[ie,ie,pe,pe]],oa=[[0,0,z,ie],[0,ie,ie,pe],[pe,ie,z,pe],[0,pe,z,z]];function io(e,t,o=new Int16Array(z*z)){const r=new Int8Array(e);let a=0;for(const[n,l,s,i]of t)for(let c=l;c<i;c++){let f=0,u=0;for(let h=c*z+n,d=c*z+s;h<d;h++){const m=c>l?o[h-z]:0;let p=r[a++];p===-128&&(p=r[a++]&255|r[a++]<<8),f=o[h]=p+f+m-u,u=m}}if(a!==r.length)throw Error("Invalid centre grid");return o}function aa(e){const t=new Map,o=no+1,r=new Float32Array(o*o).fill(-2);for(const{dx:a,dz:n}of ro()){if(a>=ye||a+ee<=-ye||n>=ye||n+ee<=-ye){t.set(a+","+n,r);continue}const l=r.slice();t.set(a+","+n,l);for(let s=0;s<o;s++){const i=n*A+s*4;if(!(Math.abs(i)>U-4))for(let c=0;c<o;c++){const f=a*A+c*4;if(Math.abs(f)>U-4)continue;let u=32767;for(let h=-4;h<=4;h++){const d=(U+i+h)*z+U+f;for(let m=d-4;m<=d+4;m++)u=Math.min(u,e[m])}l[s*o+c]=u*.1-2}}}return t}let we;async function ra(e){if(typeof Worker>"u")return it(e);try{return await oo(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-CNJRvThg.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?it(e):it(await Tt())}}let G,Y,na,ue=B,Re=qe,Ee=-j.west*A,rt=-j.north*A;async function Tt(e="/terrain.bin"){return Qo(e)}let D=!1,De=!1,He,ct,We=0;async function Ke(e){const t=await Tt(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(G=io(t,ta),D=De=!0):({heights:G,blocks:Y,regions:we}=await ra(t),D=De=!1),ue=D?z:B,Re=D?z:qe,Ee=D?U:-j.west*A,rt=D?U:-j.north*A}async function co(){const e=await Tt("/surround.bin");io(e,oa,G),we=void 0,De=!1,performance.mark("hsl-surround")}async function sa(){await la(),De&&(He??(He=co().catch(async()=>{try{await Ke()}finally{He=void 0}})),await He)}function ia(e,t){return De?(!He&&performance.now()>=We&&sa().catch(()=>{We=performance.now()+5e3}),e>=-Se&&e<Se&&t>=-Se&&t<Se):!D||e>=-4&&e<4&&t>=-4&&t<4?!0:(!ct&&performance.now()>=We&&(ct=Ke().catch(o=>{ct=null,We=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Va(){return D}async function ca(){var e,t;if((e=fe)!=null&&e["/centre.bin"])try{await Ke("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await co();return}catch(o){console.warn("Loading full terrain",o)}return Ke()}function la(){return na??(na=ca().catch(e=>{console.warn("Terrain unavailable",e)}))}function X(e,t){return(Y?Lt(Y,e,t):G[t*ue+e])*.1}function It(e,t){if(!G&&!Y)return 0;const o=e/Ce,r=t/Ce,a=Math.floor(o),n=Math.floor(r),l=o-a,s=r-n,i=a+Ee,c=n+rt;if(D&&(i<0||c<0||i>=ue||c>=Re))return 0;const f=Math.max(0,Math.min(ue-1,i)),u=Math.max(0,Math.min(Re-1,c));if(l===0&&s===0)return X(f,u);const h=i<0||i>=ue-1?f:f+1,d=c<0||c>=Re-1?u:u+1,m=X(h,u),p=X(f,d);if(l+s<=1){const w=X(f,u);return w+(m-w)*l+(p-w)*s}const x=X(h,d);return x+(p-x)*(1-l)+(m-x)*(1-s)}function Xa(){if(D)return G.slice();const e=new Int16Array(z*z);if(!G&&!Y)return e;for(let t=0;t<z;t++){const o=rt-U+t;if(Y)for(let r=0;r<z;r++)e[t*z+r]=Lt(Y,Ee-U+r,o);else{const r=o*ue+Ee-U;e.set(G.subarray(r,r+z),t*z)}}return e}function Ya(e,t){return D&&(we??(we=aa(G))),(we==null?void 0:we.get(e+","+t))??so(D?null:G,e,t,Y)}function ze(e,t,o,r,a,n){return a+n<=1?e+(t-e)*a+(o-e)*n:r+(o-r)*(1-a)+(t-r)*(1-n)}function Ja(e,t,o){const r=e/Ce,a=t/Ce,n=Math.floor(r),l=Math.floor(a),s=r-n,i=a-l,c=.5/Ce,f=n+Ee,u=l+rt;if(!G&&!Y||f<0||u<0||f>=ue-1||u>=Re-1||s<=c||s>=1-c||i<=c||i>=1-c)return!1;const h=X(f,u),d=X(f+1,u),m=X(f,u+1),p=X(f+1,u+1);return o[0]=ze(h,d,m,p,s,i),o[1]=ze(h,d,m,p,s+c,i)-ze(h,d,m,p,s-c,i),o[2]=ze(h,d,m,p,s,i+c)-ze(h,d,m,p,s,i-c),!0}const Le=128,_=65;let et=2048,ce=512;const te=new Nt(-R/2,R/2,-R/2,R/2,1,600);te.layers.set(1);te.up.set(0,0,-1);const lo=new Vt({side:Xt});lo.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Te=e=>new ot(et,et,{format:at,type:Yt,minFilter:$,magFilter:$,depthBuffer:!1,...e}),uo=new Ot;uo.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));const ua="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function St(e,t){const o=new gt(uo,new bt({vertexShader:ua,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return o.frustumCulled=!1,o}const Ie=new Ye(new Uint16Array(_*_),_,_,at,Yt);Ie.minFilter=Ie.magFilter=$;const C={city:{value:null},shade:{value:null},ground:{value:Ie},leap:{value:new K},level:{value:0},base:{value:0},ray:se.sunRay,power:{value:new K},air:{value:new K}},fo=St(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:C.shade,leap:C.leap}),ho=St(`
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
float floorY=land(at),y=max(base+level*${Mo}.,floorY+1.2);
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
}`,C),mo=e=>St(`
varying vec2 st;uniform sampler2D shade;
void main(){
vec2 m=vec2(1.5/${R}.,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:C.shade}),vo=mo("min"),yo=mo("max"),Ue=new Po;let S,po,mt=!0,wo=0,W=0,Fe=0,V,vt=-1,Be,lt;function xo(){mt=!0,wo=performance.now()}function fa(e){Ne()&&(et=1024,ce=256);const t=()=>new ot(ce*Ve,ce*_t/Ve,{depthBuffer:!1,minFilter:$,magFilter:$});S={city:Te({depthBuffer:!0,minFilter:Pt,magFilter:Pt}),shades:[Te(),Te(),Te()],houses:Te(),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Oe.cityFrame.value.w=0,W=Fe=0,vt=-1,xo()}),Je(e,[fo,vo,yo],Ue,S.shades[0]).then(()=>Je(e,[ho],Ue,S.glow[0])).then(()=>{po=!0})}const xe=4;function da(e){const t=e%xe,o=Math.floor(e/xe),r=R/xe,a=t*r-R/2,n=R/2-o*r;return{column:t,row:o,left:a,right:a+r,bottom:n,top:n-r}}function ha(e,t){const o=Math.floor(It(e,t)/5)*5-5;V={x:e-R/2,z:t-R/2,base:Math.max(-4,Math.min(o,0))};for(let r=0,a=0;r<_;r++)for(let n=0;n<_;n++,a++)Ie.image.data[a]=Ro.toHalfFloat(It(V.x+n*R/(_-1),V.z+r*R/(_-1)));Ie.needsUpdate=!0,te.position.set(e,400,t),te.lookAt(e,0,t),te.updateMatrixWorld()}function ma(e,t,o){const{column:r,row:a,left:n,right:l,bottom:s,top:i}=da(o),c=et/xe;Object.assign(te,{left:n,right:l,bottom:s,top:i}),te.updateProjectionMatrix();const{overrideMaterial:f,background:u}=t,h=e.getClearColor(new Gt),d=e.getClearAlpha();t.overrideMaterial=lo,t.background=null,e.setClearColor(0,1),S.city.viewport.set(r*c,a*c,c,c),S.city.scissor.copy(S.city.viewport),S.city.scissorTest=!0,e.setRenderTarget(S.city);try{e.render(t,te)}finally{e.setClearColor(h,d),Object.assign(t,{overrideMaterial:f,background:u})}}function va(e){for(const[t,o,r]of[[vo,S.city,S.shades[0]],[yo,S.shades[0],S.houses]]){const a=C.shade.value;C.shade.value=o.texture,e.setRenderTarget(r),e.render(t,Ue),C.shade.value=a}}function ya(e){const[t,o,r]=C.ray.value,a=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,o)/a,l=Math.min(11,Math.ceil(Math.log2(90/n)));let s=S.houses.texture;const[i,c,f]=S.shades;for(let u=0;u<l;u++){const h=l-1-u&1?i:c,d=2**u;C.shade.value=s,C.leap.value.set(t/a*d/R,r/a*d/R,d*n),e.setRenderTarget(h),e.render(fo,Ue),s=h.texture}S.shades=[i,f,c],C.shade.value=s}function Qa(e,t,o,r,a,n){if(!se.dayMix.value||!ia(o,r)||(S||fa(e),!po))return;const l=e.getRenderTarget();if(!W){const s=Math.round(o/Le)*Le,i=Math.round(r/Le)*Le,c=Be===void 0||Math.max(Math.abs(o-Be),Math.abs(r-lt))>Le,f=performance.now()-wo>(V?400:0);if(n&&V)return;if(mt&&f||c)c&&(Be=s,lt=i),mt=!1,W=1;else if(vt!==ge())W=2;else return}if(W===1)Fe||ha(Be,lt),ma(e,t,Fe),++Fe===xe*xe&&(Fe=0,va(e),W=2);else if(W===2){vt=ge(),C.city.value=S.houses.texture;const s=se.sunLight.value,i=se.skyLight.value;C.power.value.set(...s).multiplyScalar(se.sunRay.value[1]>0?.5:0),C.air.value.set(...i).multiplyScalar(.34),C.base.value=V.base,ya(e),W=3}else{const s=W-3,i=S.glow[1];C.level.value=s;const c=s%Ve,f=Math.floor(s/Ve);i.viewport.set(c*ce,f*ce,ce,ce),e.setRenderTarget(i);const u=e.autoClear;e.autoClear=!1,e.render(ho,Ue),e.autoClear=u,++W===3+_t&&(W=0,S.glow.reverse(),Oe.cityGlow.value=i.texture,Oe.cityShade.value=C.shade.value,Oe.cityFrame.value.set(V.x,V.z,V.base,1),je())}e.setRenderTarget(l)}const M=new Nt(-1,1,1,-1,.5,2400),yt=new K,go=new Ht;M.layers.set(1);let Ut;function pa(){if(Ut===ge())return;Ut=ge();const[e,t,o]=se.sunRay.value;yt.set(e,Math.max(t,.05),o).normalize(),M.position.copy(yt),M.lookAt(0,0,0),go.copy(M.quaternion).invert(),oe=!0}const wa=new Vt({side:Xt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),re={sunScroll:{value:new Xe},sunDepth:{value:null},sunMatrix:{value:new ae},sunParams:{value:new K(0,0,0)},sunSoft:{value:new Xe}},Ka=`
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
`;function xa(e,t,o,r,a){const n=e>0?8-e:0,l=t>0?8-t:0;e&&jt(n,0,Math.abs(e),8,o,r,a),t&&jt(Math.max(0,-e),l,8-Math.abs(e),Math.abs(t),o,r,a)}function jt(e,t,o,r,a,n,l){for(let s=t;s<t+r;){const i=s+n&7,c=Math.min(8-i,t+r-s);for(let f=e;f<e+o;){const u=f+a&7,h=Math.min(8-u,e+o-f);l(f,s,u,i,h,c),f+=h}s+=c}}let _e,Ge,Wt,pt=850,bo=!1,E,oe=!0,wt,xt,ne;const Q=new K;function er(){xo(),oe=!0}function tr(e,t,o,r,a,n=!1){const l=re.sunParams.value,s=ko(),i=J.value&&se.sunLight.value[0]>0;if(l.z=i?1-Jt.smoothstep(a,s?850:1900,s?1550:3e3):0,!l.z)return;pa();const c=bo&&a<pt;if(n&&E&&ne&&!c&&!oe)return;if(!E){const w=Ne()?1024:2048;w===1024&&(pt=1300);const b=new $t(w,w,Ao);b.wrapS=b.wrapT=Ze,b.compareFunction=qo,b.magFilter=b.minFilter=$,E=new ot(w,w,{format:at,depthTexture:b}),l.x=1/w,e.domElement.addEventListener("webglcontextrestored",()=>{oe=!0})}const f=a<86||ne===160&&a<116,u=a>440||ne===1024&&a>=300,h=!s&&E.width>=2048&&a>(ne===2048?620:760),d=f?160:h?2048:u?1024:448,m=d/8;Q.set(o,18,r).applyQuaternion(go);const p=Math.round(Q.x/m)*m,x=Math.round(Q.y/m)*m;!oe&&!c&&wt===p&&xt===x&&ne===d||ga(e,t,p,x,d,a)}function ga(e,t,o,r,a,n){const l=re.sunParams.value,s=a/8,i=(o-wt)/s,c=(r-xt)/s,f=!oe&&a===ne&&a>=1024&&Math.abs(o-_e)<=a&&Math.abs(r-Ge)<=a&&n>=pt&&Math.abs(Q.z-Wt)<400&&Math.abs(i)+Math.abs(c)===1;f||(_e=o,Ge=r,Wt=Q.z,M.far=a>1024?6400:2400,Q.set(o,r,Q.z).applyQuaternion(M.quaternion),M.position.copy(Q).addScaledVector(yt,M.far/2),M.updateMatrixWorld());const u=(o-_e)/s&7,h=(r-Ge)/s&7,d=o-_e-a/2,m=r-Ge-a/2,p=E.width/8;function x(F,v,L,k){M.left=d+F*s,M.bottom=m+v*s,M.right=M.left+L*s,M.top=M.bottom+k*s,M.updateProjectionMatrix()}function w(F,v,L,k,T,g){x(F,v,T,g),E.viewport.set(L*p,k*p,T*p,g*p),E.scissor.copy(E.viewport),E.scissorTest=f,e.setRenderTarget(E),e.render(t,M)}oe=!1;const b=e.getRenderTarget(),q=t.overrideMaterial,P=t.background;try{t.background=null,t.overrideMaterial=wa,f?xa(i,c,u,h,w):w(0,0,0,0,8,8),x(0,0,8,8),re.sunScroll.value.set(u/8,h/8),l.y=a/E.width*1.35,a>448||zo("soft")?re.sunSoft.value.set(0,0):re.sunSoft.value.set(.42/a,16/(M.far-M.near)),re.sunMatrix.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),bo=f,wt=o,xt=r,ne=a,re.sunDepth.value=E.depthTexture}catch(F){throw oe=!0,F}finally{e.setRenderTarget(b),t.overrideMaterial=q,t.background=P}}const $e=192,tt=new Ye(new Uint8Array($e*$e*4),$e,$e,Eo);tt.minFilter=tt.magFilter=$;tt.needsUpdate=!0;const or={lampField:{value:tt},lampCorner:{value:new Xe(1e6,1e6)}},ar={walls:new Map,stale:!1},rr=`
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
`;async function ba({source:e,options:t}){return{image:await createImageBitmap(e,t)}}const Ma=3e4;function ka(e,t=ba){let o,r=0,a=!1;const n=new Map;function l(){if(!a){a=!0,o==null||o.terminate(),o=void 0;for(const i of n.values())i.retry()}}function s({data:{id:i,image:c,error:f}}){const u=n.get(i);if(!u)return c==null?void 0:c.close();f?u.fail(new Error(f)):u.accept({image:c})}return function(c,f={},{signal:u}={}){return new Promise((h,d)=>{u==null||u.throwIfAborted();const m=++r;let p;function x(){n.delete(m),clearTimeout(p),u==null||u.removeEventListener("abort",b)}function w(v){x(),d(v)}function b(){w(u.reason)}function q({image:v}){if(x(),u!=null&&u.aborted)return v.close();h(v)}const P={id:m,source:c,options:f};function F(){n.delete(m),clearTimeout(p),t(P).then(q,w)}if(u==null||u.addEventListener("abort",b,{once:!0}),a)return F();if(!o)try{o=e(),o.onmessage=s,ht(o,l)}catch{return l(),F()}n.set(m,{accept:q,fail:w,retry:F}),p=setTimeout(l,Ma);try{o.postMessage(P)}catch{F()}})}}const za=ka(()=>new Worker(new URL("/hsl-3d/assets/decode-map.worker-BbJV9yGn.js",import.meta.url),{type:"module"}));async function La(e,t){const o=await Mt(e,{signal:t});if(!o.ok)throw Error(e+" HTTP "+o.status);const r=await za(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"},{signal:t});return t!=null&&t.aborted&&(r.close(),t.throwIfAborted()),r}const Ta={value:0},ut={cloudDome:{value:null},domeReady:{value:!1}},Sa=`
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
`,Fa=`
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
`,ft=4,ve={seaIce:Lo,waveField:{value:null},ferries:{value:Array.from({length:ft},()=>new Do)},bends:{value:new Float32Array(ft)},speeds:{value:new Float32Array(ft)},boatCount:{value:0}};function nr(e,t,o){let r=0;for(const a of e){if(a.mode!=="ferry"||Math.hypot(t-a.x,o-a.z)>3800)continue;const n=(a.angle+(a.reverse?180:0))*Math.PI/180;if(ve.ferries.value[r].set(a.x,a.z,-Math.sin(n),Math.cos(n)),ve.bends.value[r]=a.bend||0,ve.speeds.value[r]=Jt.smoothstep(a.speed||0,.35,5.6),++r===ve.ferries.value.length)break}ve.boatCount.value=r}const Ca=`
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
`;async function Pa(){try{return await oo(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function sr(e){const t=new Ye(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Ze,t.generateMipmaps=!0,t.anisotropy=Ne()?1:2,t.magFilter=$,t.minFilter=Io,t.needsUpdate=!0,ve.waveField.value=t,Pa().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let r=8125;for(let s=0;s<o.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,o[s]=r>>>24;const a=new Ye(o,256,256,at);a.wrapS=a.wrapT=Ze,a.generateMipmaps=!0,a.magFilter=$,a.minFilter=Uo,a.needsUpdate=!0;const n=Ne();La(n?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const i=new jo(s);i.wrapS=Ze,i.needsUpdate=!0,ut.cloudDome.value=i,ut.domeReady.value=!0}).catch(()=>console.warn("Using a cloudless sky"));const l=new gt(new Wo(2,2),new bt({depthWrite:!1,uniforms:{daylight:J,waveTime:Ta,...ut},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying vec3 direction;
      ${Fa}
      ${Ca}
      ${Sa}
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
}`}));return l.renderOrder=100,l.frustumCulled=!1,l.userData.first=!0,e.add(l),a}function Ra({crop:e,yaw:t,pitchX:o,pitchZ:r,canopies:a,groups:n,lanes:l,apron:s}){const{x:i,z:c,pixelsWide:f,pixelsHigh:u,metresPerPixel:h}=e,d=f*h,m=u*h,p=ke(i,c);if(ke(i+d,c+m)!==p)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||ke(s.x,s.z)!==p||s.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const x=[],w=Math.cos(t),b=Math.sin(t);for(const[v,L,k,T="south"]of n){const g=k.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");g.forEach((O,N)=>{for(let Z=0;Z<O.length;Z++){const de=O[Z];if(de===" ")continue;const he=a[de];if(!he||!["produce","textiles"].includes(he.goods))throw Error("Unknown stall design "+de);const Me=(Z-(O.length-1)*.5)*o,Ft=(N-(g.length-1)*.5)*r,nt=i+v*h+Me*w+Ft*b,st=c+L*h+Ft*w-Me*b;if(!(nt>=i&&nt<i+d&&st>=c&&st<c+m))throw Error("Stall outside market crop");const Ct=N===0&&(g.length>1||T==="north")?-1:1;x.push({x:nt,z:st,canopy:he,yaw:t,front:Ct,heading:t+(Ct<0?Math.PI:0)})}})}if(!x.length)throw Error("Empty market");for(const v of l){const[L,k,T,g]=v;if(v.length!==6||!v.every(Number.isFinite)||L===T&&k===g)throw Error("Invalid market lane");if(ke(L,k)!==p||ke(T,g)!==p)throw Error("Market lane outside tile")}function q(v,L,k,T,g){const O=g+Math.abs(k),N=g+Math.abs(T);if(v+O<=i||L+N<=c||v-O>=i+d||L-N>=c+m)return!1;const Z=g*(Math.abs(k)+Math.abs(T));for(const de of x){const he=de.x-v,Me=de.z-L;if(Math.abs(he)<O&&Math.abs(Me)<N&&(!Z||Math.abs(he*T-Me*k)<Z))return!0}return!1}function P(v,L,k=1.92){return q(v,L,0,0,k)}function F({x:v,z:L,dx:k,dz:T,offset:g,length:O}){const N=k*O/2,Z=T*O/2;return q(v+T*g+N,L-k*g+Z,N,Z,2.4)}return{tile:p,frame:{x:i,z:c,width:d,depth:m},apron:s,yaw:t,stalls:x,lanes:l,obstructed:P,crossesStalls:F}}const Aa={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},ir=Ra(Aa);export{tr as $,Ga as A,$a as B,Ba as C,Ho as D,Wa as E,ja as F,Ja as G,za as H,Go as I,ro as J,ee as K,Oa as L,Za as M,La as N,Jo as O,Va as P,Ya as Q,no as R,ft as S,Ha as T,Pe as U,Qo as V,je as W,Ua as X,ia as Y,sr as Z,la as _,Mt as a,Qa as a0,nr as a1,Fa as b,Xa as c,re as d,Ta as e,or as f,rr as g,It as h,er as i,Je as j,ir as k,sa as l,ar as m,Ca as n,ut as o,$o as p,Aa as q,ht as r,Ka as s,ao as t,Na as u,Kt as v,oo as w,ve as x,kt as y,_a as z};
