import{b as te,e as de,u as R,s as _,f as Je,v as Xe,w as Ra,x as Qe,y as Jt,z as qa,A as Da,B as Ea}from"./three-BSso4ihJ.js";import{C as Qt,ch as Ia,b as st,K as Z,ai as Kt,am as Ua,aa as ea,an as ta,ac as Tt,a8 as St,aN as ja,M as se,a9 as Ke,cs as aa,g as oe,au as Wa,ap as oa,cG as ra,D as na,az as et,bc as it,H as sa,cr as Ba,T as _t,cK as _a,cp as ia,aF as Ga,I as Ne,a0 as $a,ax as Oa,V as Za,L as Ha,cR as Xa,cb as Na,b0 as Va}from"./core-BuC2S1Ul.js";import{q as we,r as Gt,w as Ie,t as I,y as ze,a as Ya,A as j,B as q,C as qe,k as Se}from"./surface-BSy2I9kG.js";import ve from"/hsl-3d/assets/data-1f9249dd382ebd5adc3f234a.js";const ca="/detail-index.pack";function Ja(e){return typeof e=="string"&&e.startsWith("/city/openings/")}function Qa(e,t,a=ca){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const l=await n.json();Object.assign(e,l)}).catch(n=>{throw r=void 0,n}))}}var Yt;const $t=((Yt=ve)==null?void 0:Yt[ca])&&Qa(ve,Ft);function la(e){return!ve||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(ve[e]??e.slice(1))}let ua=!0;queueMicrotask(()=>{ua=!1});async function Ft(e,t){var o,n;ua&&await Promise.resolve(),$t&&!ve[e]&&Ja(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await $t(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=la(e),r=await globalThis.fetch(a,t);return!ve||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const Ot=new WeakSet;let Zt=-1/0;async function Ka(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(Ot.has(t))return!0;n-Zt>6&&t.isReady()&&(Zt=n,t.getUniforms()&&Ot.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function tt(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>Ka(e,e.properties.get(n).currentProgram)))}class eo extends Ia{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const De=new eo;let pt=0;function _e(){pt++}De.addEventListener("childadded",_e);De.addEventListener("childremoved",_e);const to=24;function ao(){return te.value?18:34}const N=new oe;function oo(e,t,a,r,o){const n=e.matrixWorld.elements,l=e.projectionMatrix.elements,s=1/l[0],i=1/l[5],c=Math.abs(n[9])+Math.abs(n[1])*s+Math.abs(n[5])*i;N.subVectors(e.position,t);const f=Math.abs(N.x*n[0]+N.y*n[1]+N.z*n[2]),u=Math.abs(N.x*n[4]+N.y*n[5]+N.z*n[6]),h=Math.abs(N.x*n[8]+N.y*n[9]+N.z*n[10]),d=(e.position.y-150)/c-h;return Math.max(a*(f/s+h),r*(u/i+h))<2*(o-2)*d}function ro(){}function no({child:e}){e.updateMatrixWorld(!0),_e()}function Vo(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=ro,e.addEventListener("childadded",no),e.addEventListener("childremoved",_e)}let y;const Ht=new Qt;function fa(){const e=new st(1,1,{depthTexture:new Kt(1,1,Ua),minFilter:Z,magFilter:Z}),t=new ea;t.setAttribute("position",new ta([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Tt(t,new St({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Ke},border:{value:0},cubic:{value:!1},toOld:{value:new se},toNew:{value:new se},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:ja}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new se,view:new se,stamp:-1/0,lens:new Wa,eye:new oe,orientation:new aa,previous:new se,current:new se,remaining:0}}async function Yo(e,t,a,r){y||(y=fa(),t.add(y.copy)),await tt(e,[y.copy],a,y.target),r&&await tt(e,[y.copy],a,r)}function Jo(e){y!=null&&y.borrowed&&y.full===e&&(y.version=-1)}function Qo(e,t,a,r,o=null,n=!1,l=490){var T;y||(y=fa(),t.add(y.copy));const{copy:s,target:i,projection:c,view:f}=y,{width:u,height:h}=e.domElement,d=s.material.uniforms,m=!!o&&n,p=o?n?ao():0:te.value?0:to,w=u+2*p,M=h+2*p,P=o?u:w,D=o?h:M,C=y.full===o&&y.day===te.value&&y.sky===de()&&y.version===pt&&y.border===p&&i.width===P&&i.height===D&&c.equals(a.projectionMatrix)&&r>=y.stamp,S=C&&f.equals(a.matrixWorldInverse),v=p?y.lens:a;if(p&&!S){v.copy(a,!1);const g=v.projectionMatrix.elements;g[0]*=u/w,g[5]*=h/M,g[8]*=u/w,g[9]*=h/M,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),y.current.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)}const L=n&&a.position.y>=500&&!((T=a.view)!=null&&T.enabled)&&(!!o||!te.value),k=L&&C&&!S&&y.remaining>0&&r-y.stamp<37&&Math.abs(y.orientation.dot(a.quaternion))>.99999999&&y.eye.distanceTo(a.position)*h*a.projectionMatrix.elements[5]<(o?2*(p-2):40)*(a.position.y-150)&&oo(a,y.eye,u,h,p);if(d.fresh.value=!k,d.border.value=p,d.cubic.value=m&&te.value,k)y.remaining--,d.toOld.value.multiplyMatrices(y.previous,y.current.invert()),d.toNew.value.copy(d.toOld.value).invert();else if(!S||r-y.stamp>=l){y.borrowed=m,y.border=p,i.setSize(P,D),d.inverseSize.value.set(1/w,1/M),y.remaining=L?2:0,y.eye.copy(a.position),y.orientation.copy(a.quaternion),y.previous.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.full=o,y.day=te.value,y.sky=de(),y.stamp=r,y.version=pt,c.copy(a.projectionMatrix),f.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||i);const g=e.getClearAlpha();e.getClearColor(Ht),e.setClearColor(0,0);try{e.render(De,v)}finally{e.setClearColor(Ht,g)}o&&!m&&(e.setRenderTarget(i),d.image.value=o.texture,d.depths.value=o.depthTexture,s.visible=!0,e.render(s,a))}catch(g){throw y.version=-1,g}finally{e.setRenderTarget(o),s.visible=!1,d.image.value=i.texture,d.depths.value=i.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(i),d.image.value=o.texture,d.depths.value=o.depthTexture,s.material.uniformsNeedUpdate=!0),De.visible=!1,s.visible=!0;try{return e.render(t,a),m?i:o}finally{De.visible=!0,s.visible=!1}}function wt(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const so=3e4;async function da(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,l;try{return await new Promise((s,i)=>{r&&(l=()=>i(r.reason),r.addEventListener("abort",l,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>s(c),wt(o,i),n=setTimeout(()=>i(Error("Worker job timed out")),so),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(i):t!==void 0&&o.postMessage(t,a)})}finally{l&&r.removeEventListener("abort",l),clearTimeout(n),o.onmessage=null,wt(o,null),o.terminate()}}function io(e){const t=globalThis.__hslBoot,a=la(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function co(e){const t=await io(e);if(t)return t;const a=await Ft(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Pt(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const ha=Pt(we[0],we[2],we[1]-we[0],we[3]-we[2]),Ko=Pt(-3600,-7800,12e3),er=Pt(-2150,-1800,5200);function Ct(e,t=Gt){const a=2**(Gt-t);return{size:I*a,scale:a,west:Math.floor((ze+e.west/I)/a),north:Math.floor((Ie+e.north/I)/a),east:Math.ceil((ze+e.x(1)/I)/a),south:Math.ceil((Ie+e.z(1)/I)/a)}}function tr(e){const t=Ct(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-ze,l=r-Ie;a.push({key:Ya(n,l),u:e.u(n*I),v:e.v(l*I),width:I/e.width,height:I/e.height})}return a}const at=11,ar=1024,he=Ct(ha,at),or=he.size,re=he.scale,rr={west:(he.west*re-ze)*I,east:(he.east*re-ze)*I,north:(he.north*re-Ie)*I},lo=Ct(ha,at-1);function nr(e,t,a){const r=e===at?he:e===at-1?lo:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function ma(){const{west:e,north:t,east:a,south:r}=he,o=[];for(let n=e;n<a;n++)for(let l=t;l<r;l++){const s=n*re-ze,i=l*re-Ie;o.push({key:n+"-"+l,dx:s,dz:i})}return o}const G=(j.east-j.west)*q+1,Ue=(j.south-j.north)*q+1;function ft(e){const t=new Int8Array(e),a=new Int16Array(Ue*G);let r=0;for(let n=0;n<Ue;n++){let l=0,s=0;for(let i=n*G;i<(n+1)*G;i++){const c=n?a[i-G]:0;let f=t[r++];f===-128&&(f=t[r++]&255|t[r++]<<8),l=a[i]=l+c-s+f,s=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:l}of ma())o.set(n+","+l,ya(a,n,l));return{heights:a,regions:o}}const va=q*re/4;function ya(e,t,a,r){const o=va+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const l=(t-j.west)*q,s=(a-j.north)*q,i=new Int16Array(o+1);i.fill(32767);for(let c=-1;c<o;c++){const f=s+c*4,u=Math.max(f,0),h=Math.min(Ue-1,f+4);let d=32767;for(let m=-1;m<o;m++){const p=l+m*4,w=Math.max(p,0),M=Math.min(G-1,p+4);let P=32767;for(let C=u;C<=h;C++){if(r){for(let v=w;v<=M;v++)P=Math.min(P,At(r,v,C));continue}const S=C*G+M;for(let v=C*G+w;v<=S;v++)P=Math.min(P,e[v])}const D=Math.min(i[m+1],P);i[m+1]=P,m>=0&&c>=0&&(n[c*o+m]=Math.min(D,d)*.1-2),d=D}}return n}const uo=Math.ceil(G/8);function At(e,t,a){const r=(a>>3)*uo+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const xe=4,U=xe*q+4,z=U*2+1;(-j.north*q-U)*G+-j.west*q-U;const Ae=2,le=(xe-Ae)*q,be=z-le,fo=[[le,le,be,be]],ho=[[0,0,z,le],[0,le,le,be],[be,le,z,be],[0,be,z,z]];function pa(e,t,a=new Int16Array(z*z)){const r=new Int8Array(e);let o=0;for(const[n,l,s,i]of t)for(let c=l;c<i;c++){let f=0,u=0;for(let h=c*z+n,d=c*z+s;h<d;h++){const m=c>l?a[h-z]:0;let p=r[o++];p===-128&&(p=r[o++]&255|r[o++]<<8),f=a[h]=p+f+m-u,u=m}}if(o!==r.length)throw Error("Invalid centre grid");return a}function mo(e){const t=new Map,a=va+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of ma()){if(o>=xe||o+re<=-xe||n>=xe||n+re<=-xe){t.set(o+","+n,r);continue}const l=r.slice();t.set(o+","+n,l);for(let s=0;s<a;s++){const i=n*q+s*4;if(!(Math.abs(i)>U-4))for(let c=0;c<a;c++){const f=o*q+c*4;if(Math.abs(f)>U-4)continue;let u=32767;for(let h=-4;h<=4;h++){const d=(U+i+h)*z+U+f;for(let m=d-4;m<=d+4;m++)u=Math.min(u,e[m])}l[s*a+c]=u*.1-2}}}return t}let Me;async function vo(e){if(typeof Worker>"u")return ft(e);try{return await da(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-Ia3wAJFd.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?ft(e):ft(await Rt())}}let O,K,yo,me=G,Ee=Ue,je=-j.west*q,ct=-j.north*q;async function Rt(e="/terrain.bin"){return co(e)}let E=!1,We=!1,Ve,dt,Ge=0;async function ot(e){const t=await Rt(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(O=pa(t,fo),E=We=!0):({heights:O,blocks:K,regions:Me}=await vo(t),E=We=!1),me=E?z:G,Ee=E?z:Ue,je=E?U:-j.west*q,ct=E?U:-j.north*q}async function wa(){const e=await Rt("/surround.bin");pa(e,ho,O),Me=void 0,We=!1,performance.mark("hsl-surround")}async function po(){await xo(),We&&(Ve??(Ve=wa().catch(async()=>{try{await ot()}finally{Ve=void 0}})),await Ve)}function wo(e,t){return We?(!Ve&&performance.now()>=Ge&&po().catch(()=>{Ge=performance.now()+5e3}),e>=-Ae&&e<Ae&&t>=-Ae&&t<Ae):!E||e>=-4&&e<4&&t>=-4&&t<4?!0:(!dt&&performance.now()>=Ge&&(dt=ot().catch(a=>{dt=null,Ge=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function sr(){return E}async function go(){var e,t;if((e=ve)!=null&&e["/centre.bin"])try{await ot("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await wa();return}catch(a){console.warn("Loading full terrain",a)}return ot()}function xo(){return yo??(yo=go().catch(e=>{console.warn("Terrain unavailable",e)}))}function Q(e,t){return(K?At(K,e,t):O[t*me+e])*.1}function gt(e,t){if(!O&&!K)return 0;const a=e/qe,r=t/qe,o=Math.floor(a),n=Math.floor(r),l=a-o,s=r-n,i=o+je,c=n+ct;if(E&&(i<0||c<0||i>=me||c>=Ee))return 0;const f=Math.max(0,Math.min(me-1,i)),u=Math.max(0,Math.min(Ee-1,c));if(l===0&&s===0)return Q(f,u);const h=i<0||i>=me-1?f:f+1,d=c<0||c>=Ee-1?u:u+1,m=Q(h,u),p=Q(f,d);if(l+s<=1){const M=Q(f,u);return M+(m-M)*l+(p-M)*s}const w=Q(h,d);return w+(p-w)*(1-l)+(m-w)*(1-s)}let xt;const ir=e=>{xt=e};function bo(e,t,a,r,o){const n=gt(e,t);return xt?xt(e,t,n,a,r,o):n}let ga,xa;const Mo=(e,t)=>bo(e,t,ga,xa,4);function cr(e,t){return ga=e,xa=t,Mo}function lr(){if(E)return O.slice();const e=new Int16Array(z*z);if(!O&&!K)return e;for(let t=0;t<z;t++){const a=ct-U+t;if(K)for(let r=0;r<z;r++)e[t*z+r]=At(K,je-U+r,a);else{const r=a*me+je-U;e.set(O.subarray(r,r+z),t*z)}}return e}function ur(e,t){return E&&(Me??(Me=mo(O))),(Me==null?void 0:Me.get(e+","+t))??ya(E?null:O,e,t,K)}function Fe(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function fr(e,t,a){const r=e/qe,o=t/qe,n=Math.floor(r),l=Math.floor(o),s=r-n,i=o-l,c=.5/qe,f=n+je,u=l+ct;if(!O&&!K||f<0||u<0||f>=me-1||u>=Ee-1||s<=c||s>=1-c||i<=c||i>=1-c)return!1;const h=Q(f,u),d=Q(f+1,u),m=Q(f,u+1),p=Q(f+1,u+1);return a[0]=Fe(h,d,m,p,s,i),a[1]=Fe(h,d,m,p,s+c,i)-Fe(h,d,m,p,s-c,i),a[2]=Fe(h,d,m,p,s,i+c)-Fe(h,d,m,p,s,i-c),!0}const Pe=128,$=65;let rt=2048,ue=512;const ee=new oa(-R/2,R/2,-R/2,R/2,1,600);ee.layers.set(1);ee.up.set(0,0,-1);const qt=new ra({side:na});qt.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Ce=e=>new st(rt,rt,{format:it,type:sa,minFilter:Z,magFilter:Z,depthBuffer:!1,...e}),ba=new ea;ba.setAttribute("position",new ta([-1,-1,0,3,-1,0,-1,3,0],3));const ko="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Dt(e,t){const a=new Tt(ba,new St({vertexShader:ko,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Be=new et(new Uint16Array($*$),$,$,it,sa);Be.minFilter=Be.magFilter=Z;const F={city:{value:null},shade:{value:null},ground:{value:Be},leap:{value:new oe},level:{value:0},base:{value:0},ray:{value:_.sunRay.value},power:{value:new oe},air:{value:new oe}},Et=Dt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:F.shade,leap:F.leap}),It=Dt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${($-1)/$}+${.5/$},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
const float metre=1./${R}.;
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${Ra}.,floorY+1.2);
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
}`,F),Ma=e=>Dt(`
varying vec2 st;uniform sampler2D shade;
void main(){
vec2 m=vec2(1.5/${R}.,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:F.shade}),Ut=Ma("min"),jt=Ma("max"),Le=new Ba;let x,ka,za,bt=!0,La=0,W=0,Re=0,J,Ye=-1,$e,ht;function Ta(){bt=!0,La=performance.now()}function Sa(e){Je()&&(rt=1024,ue=256);const t=()=>new st(ue*Qe,ue*Jt/Qe,{depthBuffer:!1,minFilter:Z,magFilter:Z});x={city:Ce({depthBuffer:!0,minFilter:_t,magFilter:_t}),shades:[Ce(),Ce(),Ce()],houses:Ce(),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Xe.cityFrame.value.w=0,W=Re=0,Ye=-1,fe=void 0,Ta()}),ka=tt(e,[Et,Ut,jt],Le,x.shades[0]).then(()=>tt(e,[It],Le,x.glow[0])).then(()=>{za=!0})}function dr(e){return x||Sa(e),{linked:ka,camera:Le,casters:{material:qt,camera:ee,target:x.city},draws:[[Et,x.houses],[Ut,x.houses],[jt,x.houses],[It,x.glow[0]]]}}let Y,B,fe;const mt=(e,t)=>e.every((a,r)=>a===t[r]);function hr(e,t=2500){return B==null||B(),Y=e,new Promise(a=>{const r=setTimeout(()=>B==null?void 0:B(),t);B=()=>{clearTimeout(r),Y=B=void 0,a()}})}const zo=()=>fe&&_.dayMix.value===1&&mt(fe.ray,_.sunRay.value)&&mt(fe.sun,_.sunLight.value)&&mt(fe.air,_.skyLight.value),ke=4;function Lo(e){const t=e%ke,a=Math.floor(e/ke),r=R/ke,o=t*r-R/2,n=R/2-a*r;return{column:t,row:a,left:o,right:o+r,bottom:n,top:n-r}}function To(e,t){const a=Math.floor(gt(e,t)/5)*5-5;J={x:e-R/2,z:t-R/2,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<$;r++)for(let n=0;n<$;n++,o++)Be.image.data[o]=_a.toHalfFloat(gt(J.x+n*R/($-1),J.z+r*R/($-1)));Be.needsUpdate=!0,ee.position.set(e,400,t),ee.lookAt(e,0,t),ee.updateMatrixWorld()}function So(e,t,a){const{column:r,row:o,left:n,right:l,bottom:s,top:i}=Lo(a),c=rt/ke;Object.assign(ee,{left:n,right:l,bottom:s,top:i}),ee.updateProjectionMatrix();const{overrideMaterial:f,background:u}=t,h=e.getClearColor(new Qt),d=e.getClearAlpha();t.overrideMaterial=qt,t.background=null,e.setClearColor(0,1),x.city.viewport.set(r*c,o*c,c,c),x.city.scissor.copy(x.city.viewport),x.city.scissorTest=!0,e.setRenderTarget(x.city);try{e.render(t,ee)}finally{e.setClearColor(h,d),Object.assign(t,{overrideMaterial:f,background:u})}}function Fo(e){for(const[t,a,r]of[[Ut,x.city,x.shades[0]],[jt,x.shades[0],x.houses]]){const o=F.shade.value;F.shade.value=a.texture,e.setRenderTarget(r),e.render(t,Le),F.shade.value=o}}function Po(e){const[t,a,r]=F.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,l=Math.min(11,Math.ceil(Math.log2(90/n)));let s=x.houses.texture;const[i,c,f]=x.shades;for(let u=0;u<l;u++){const h=l-1-u&1?i:c,d=2**u;F.shade.value=s,F.leap.value.set(t/o*d/R,r/o*d/R,d*n),e.setRenderTarget(h),e.render(Et,Le),s=h.texture}x.shades=[i,f,c],F.shade.value=s}function mr(e,t,a,r,o,n){if(!_.dayMix.value&&!Y||!wo(a,r)||(x||Sa(e),!za))return;const l=e.getRenderTarget();if(!W){const s=Math.round(a/Pe)*Pe,i=Math.round(r/Pe)*Pe,c=$e===void 0||Math.max(Math.abs(a-$e),Math.abs(r-ht))>Pe,f=performance.now()-La>(J?400:0);if(n&&J)return;if(bt&&f||c)c&&($e=s,ht=i),bt=!1,W=1;else if(Y?fe!==Y:Ye!==de()){if(!Y&&zo())return void(Ye=de());W=2}else return void(B==null?void 0:B())}if(W===1)Re||To($e,ht),So(e,t,Re),++Re===ke*ke&&(Re=0,Fo(e),W=2);else if(W===2){Ye=Y?-1:de(),fe=Y;const s=Y??{ray:_.sunRay.value,sun:_.sunLight.value,air:_.skyLight.value};F.ray.value=s.ray,F.city.value=x.houses.texture,F.power.value.set(...s.sun).multiplyScalar(s.ray[1]>0?.5:0),F.air.value.set(...s.air).multiplyScalar(.34),F.base.value=J.base,Po(e),W=3}else{const s=W-3,i=x.glow[1];F.level.value=s;const c=s%Qe,f=Math.floor(s/Qe);i.viewport.set(c*ue,f*ue,ue,ue),e.setRenderTarget(i);const u=e.autoClear;e.autoClear=!1,e.render(It,Le),e.autoClear=u,++W===3+Jt&&(W=0,x.glow.reverse(),Xe.cityGlow.value=i.texture,Xe.cityShade.value=F.shade.value,Xe.cityFrame.value.set(J.x,J.z,J.base,1),_e())}e.setRenderTarget(l)}const b=new oa(-1,1,1,-1,.5,2400),Mt=new oe,Fa=new aa;b.layers.set(1);let Xt;function Co(){if(Xt===de())return;Xt=de();const[e,t,a]=_.sunRay.value;Mt.set(e,Math.max(t,.05),a).normalize(),b.position.copy(Mt),b.lookAt(0,0,0),Fa.copy(b.quaternion).invert(),ne=!0}const Pa=new ra({side:na,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),ie={sunScroll:{value:new Ke},sunDepth:{value:null},sunMatrix:{value:new se},sunParams:{value:new oe(0,0,0)},sunSoft:{value:new Ke}},vr=`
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
`;function Ao(e,t,a,r,o){const n=e>0?8-e:0,l=t>0?8-t:0;e&&Nt(n,0,Math.abs(e),8,a,r,o),t&&Nt(Math.max(0,-e),l,8-Math.abs(e),Math.abs(t),a,r,o)}function Nt(e,t,a,r,o,n,l){for(let s=t;s<t+r;){const i=s+n&7,c=Math.min(8-i,t+r-s);for(let f=e;f<e+a;){const u=f+o&7,h=Math.min(8-u,e+a-f);l(f,s,u,i,h,c),f+=h}s+=c}}let Oe,Ze,Vt,kt=850,Ca=!1;function Aa(){const e=Je()?1024:2048,t=new Kt(e,e,Ga);return t.wrapS=t.wrapT=Ne,t.compareFunction=$a,t.magFilter=t.minFilter=Z,new st(e,e,{format:it,depthTexture:t})}const yr=()=>({material:Pa,camera:b,target:A??Aa()});let A,ne=!0,zt,Lt,ce;const ae=new oe;function pr(){Ta(),ne=!0}function wr(e,t,a,r,o,n=!1){const l=ie.sunParams.value,s=qa(),i=te.value&&_.sunLight.value[0]>0;if(l.z=i?1-ia.smoothstep(o,s?850:1900,s?1550:3e3):0,!l.z)return;Co();const c=Ca&&o<kt;if(n&&A&&ce&&!c&&!ne)return;A||(A=Aa(),A.width===1024&&(kt=1300),l.x=1/A.width,e.domElement.addEventListener("webglcontextrestored",()=>{ne=!0}));const f=o<86||ce===160&&o<116,u=o>440||ce===1024&&o>=300,h=!s&&A.width>=2048&&o>(ce===2048?620:760),d=f?160:h?2048:u?1024:448,m=d/8;ae.set(a,18,r).applyQuaternion(Fa);const p=Math.round(ae.x/m)*m,w=Math.round(ae.y/m)*m;!ne&&!c&&zt===p&&Lt===w&&ce===d||Ro(e,t,p,w,d,o)}function Ro(e,t,a,r,o,n){const l=ie.sunParams.value,s=o/8,i=(a-zt)/s,c=(r-Lt)/s,f=!ne&&o===ce&&o>=1024&&Math.abs(a-Oe)<=o&&Math.abs(r-Ze)<=o&&n>=kt&&Math.abs(ae.z-Vt)<400&&Math.abs(i)+Math.abs(c)===1;f||(Oe=a,Ze=r,Vt=ae.z,b.far=o>1024?6400:2400,ae.set(a,r,ae.z).applyQuaternion(b.quaternion),b.position.copy(ae).addScaledVector(Mt,b.far/2),b.updateMatrixWorld());const u=(a-Oe)/s&7,h=(r-Ze)/s&7,d=a-Oe-o/2,m=r-Ze-o/2,p=A.width/8;function w(S,v,L,k){b.left=d+S*s,b.bottom=m+v*s,b.right=b.left+L*s,b.top=b.bottom+k*s,b.updateProjectionMatrix()}function M(S,v,L,k,T,g){w(S,v,T,g),A.viewport.set(L*p,k*p,T*p,g*p),A.scissor.copy(A.viewport),A.scissorTest=f,e.setRenderTarget(A),e.render(t,b)}ne=!1;const P=e.getRenderTarget(),D=t.overrideMaterial,C=t.background;try{t.background=null,t.overrideMaterial=Pa,f?Ao(i,c,u,h,M):M(0,0,0,0,8,8),w(0,0,8,8),ie.sunScroll.value.set(u/8,h/8),l.y=o/A.width*1.35,o>448||Da("soft")?ie.sunSoft.value.set(0,0):ie.sunSoft.value.set(.42/o,16/(b.far-b.near)),ie.sunMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Ca=f,zt=a,Lt=r,ce=o,ie.sunDepth.value=A.depthTexture}catch(S){throw ne=!0,S}finally{e.setRenderTarget(P),t.overrideMaterial=D,t.background=C}}const He=192,nt=new et(new Uint8Array(He*He*4),He,He,Oa);nt.minFilter=nt.magFilter=Z;nt.needsUpdate=!0;const gr={lampField:{value:nt},lampCorner:{value:new Ke(1e6,1e6)}},xr={walls:new Map,stale:!1},br=`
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
`;async function qo({source:e,options:t}){return{image:await createImageBitmap(e,t)}}const Do=3e4;function Eo(e,t=qo){let a,r=0,o=!1;const n=new Map;function l(){if(!o){o=!0,a==null||a.terminate(),a=void 0;for(const i of n.values())i.retry()}}function s({data:{id:i,image:c,error:f}}){const u=n.get(i);if(!u)return c==null?void 0:c.close();f?u.fail(new Error(f)):u.accept({image:c})}return function(c,f={},{signal:u}={}){return new Promise((h,d)=>{u==null||u.throwIfAborted();const m=++r;let p;function w(){n.delete(m),clearTimeout(p),u==null||u.removeEventListener("abort",P)}function M(v){w(),d(v)}function P(){M(u.reason)}function D({image:v}){if(w(),u!=null&&u.aborted)return v.close();h(v)}const C={id:m,source:c,options:f};function S(){n.delete(m),clearTimeout(p),t(C).then(D,M)}if(u==null||u.addEventListener("abort",P,{once:!0}),o)return S();if(!a)try{a=e(),a.onmessage=s,wt(a,l)}catch{return l(),S()}n.set(m,{accept:D,fail:M,retry:S}),p=setTimeout(l,Do);try{a.postMessage(C)}catch{S()}})}}const Io=Eo(()=>new Worker(new URL("/hsl-3d/assets/decode-map.worker-BbJV9yGn.js",import.meta.url),{type:"module"}));async function Uo(e,t){const a=await Ft(e,{signal:t});if(!a.ok)throw Error(e+" HTTP "+a.status);const r=await Io(await a.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"},{signal:t});return t!=null&&t.aborted&&(r.close(),t.throwIfAborted()),r}const jo={value:0},vt={cloudDome:{value:null},domeReady:{value:!1}},Wo=`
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
`,Bo=`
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

vec3 streetLight(vec3 p, vec4 city) {


float lit=smoothstep(0.,.58,sunHit*(1.-weatherAir.x));
vec3 shade=mix(vec3(.93,.90,.87),vec3(1.30,1.20,1.05),weatherAir.x);
vec3 grade=relight(city)*mix(mix(shade,vec3(1.32,1.235,1.10),lit),vec3(1.),selfLit);

grade*=mix(1.20,1.,smoothstep(.05,.45,sunRay.y));

float shadow=sin(dot(p.xz,vec2(.0031,-.002)))+.57*sin(dot(p.xz,vec2(.0028,.0067)));
return grade*mix(vec3(1.02,1.,.968),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow)*(1.-skyParams.y));
}

vec3 inAir(vec3 eye, vec3 color) {
float rangeXZ=length(eye.xz);
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));


float haze=1.-exp2(-rangeXZ*(.00010+.00017*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(4200.,9400.,rangeXZ)*(1.-aerial));
if(daylight) {

haze=1.-(1.-haze)*exp2(-rangeXZ*.00042*(1.-smoothstep(40.,320.,cameraPosition.y)));

if(skyParams.y>0.){
float forward=pow(max(0.,dot(ray,sunRay)),6.);
float low=(1.-smoothstep(60.,420.,cameraPosition.y))*(1.-smoothstep(.2,.8,abs(ray.y)));
haze=1.-(1.-haze)*exp2(-rangeXZ*skyParams.y*low*(.0006+.0036*forward));
}
}
haze=1.-(1.-haze)*exp2(-rangeXZ*weatherAir.y*(1.-aerial));
return mix(color,horizonColor(ray),haze);
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,yt=4,ge={seaIce:Ea,waveField:{value:null},ferries:{value:Array.from({length:yt},()=>new Za)},bends:{value:new Float32Array(yt)},speeds:{value:new Float32Array(yt)},boatCount:{value:0}};function Mr(e,t,a){let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(ge.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),ge.bends.value[r]=o.bend||0,ge.speeds.value[r]=ia.smoothstep(o.speed||0,.35,5.6),++r===ge.ferries.value.length)break}ge.boatCount.value=r}const _o=`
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
`;async function Go(){try{return await da(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function kr(e){const t=new et(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Ne,t.generateMipmaps=!0,t.anisotropy=Je()?1:2,t.magFilter=Z,t.minFilter=Ha,t.needsUpdate=!0,ge.waveField.value=t,Go().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let r=8125;for(let s=0;s<a.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,a[s]=r>>>24;const o=new et(a,256,256,it);o.wrapS=o.wrapT=Ne,o.generateMipmaps=!0,o.magFilter=Z,o.minFilter=Xa,o.needsUpdate=!0;const n=Je();Uo(n?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const i=new Na(s);i.wrapS=Ne,i.needsUpdate=!0,vt.cloudDome.value=i,vt.domeReady.value=!0}).catch(()=>console.warn("Using a cloudless sky"));const l=new Tt(new Va(2,2),new St({depthWrite:!1,uniforms:{daylight:te,waveTime:jo,...vt},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying vec3 direction;
      ${Bo}
      ${_o}
      ${Wo}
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
}`}));return l.renderOrder=100,l.frustumCulled=!1,l.userData.first=!0,e.add(l),o}function $o({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:l,apron:s}){const{x:i,z:c,pixelsWide:f,pixelsHigh:u,metresPerPixel:h}=e,d=f*h,m=u*h,p=Se(i,c);if(Se(i+d,c+m)!==p)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||Se(s.x,s.z)!==p||s.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const w=[],M=Math.cos(t),P=Math.sin(t);for(const[v,L,k,T="south"]of n){const g=k.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");g.forEach((H,V)=>{for(let X=0;X<H.length;X++){const ye=H[X];if(ye===" ")continue;const pe=o[ye];if(!pe||!["produce","textiles"].includes(pe.goods))throw Error("Unknown stall design "+ye);const Te=(X-(H.length-1)*.5)*a,Wt=(V-(g.length-1)*.5)*r,lt=i+v*h+Te*M+Wt*P,ut=c+L*h+Wt*M-Te*P;if(!(lt>=i&&lt<i+d&&ut>=c&&ut<c+m))throw Error("Stall outside market crop");const Bt=V===0&&(g.length>1||T==="north")?-1:1;w.push({x:lt,z:ut,canopy:pe,yaw:t,front:Bt,heading:t+(Bt<0?Math.PI:0)})}})}if(!w.length)throw Error("Empty market");for(const v of l){const[L,k,T,g]=v;if(v.length!==6||!v.every(Number.isFinite)||L===T&&k===g)throw Error("Invalid market lane");if(Se(L,k)!==p||Se(T,g)!==p)throw Error("Market lane outside tile")}function D(v,L,k,T,g){const H=g+Math.abs(k),V=g+Math.abs(T);if(v+H<=i||L+V<=c||v-H>=i+d||L-V>=c+m)return!1;const X=g*(Math.abs(k)+Math.abs(T));for(const ye of w){const pe=ye.x-v,Te=ye.z-L;if(Math.abs(pe)<H&&Math.abs(Te)<V&&(!X||Math.abs(pe*T-Te*k)<X))return!0}return!1}function C(v,L,k=1.92){return D(v,L,0,0,k)}function S({x:v,z:L,dx:k,dz:T,offset:g,length:H}){const V=k*H/2,X=T*H/2;return D(v+T*g+V,L-k*g+X,V,X,2.4)}return{tile:p,frame:{x:i,z:c,width:d,depth:m},apron:s,yaw:t,stalls:w,lanes:l,obstructed:C,crossesStalls:S}}const Oo={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},zr=$o(Oo);export{_e as $,ge as A,nr as B,la as C,Pt as D,Ko as E,er as F,tr as G,Qo as H,ao as I,Jo as J,Yo as K,fr as L,Io as M,Qa as N,ma as O,re as P,ar as Q,or as R,Uo as S,io as T,sr as U,ur as V,va as W,yt as X,rr as Y,De as Z,co as _,hr as a,ir as a0,Vo as a1,wo as a2,kr as a3,xo as a4,wr as a5,mr as a6,Mr as a7,Ft as b,dr as c,lr as d,Bo as e,vr as f,ie as g,gt as h,pr as i,jo as j,zr as k,po as l,gr as m,br as n,bo as o,Ka as p,tt as q,xr as r,yr as s,_o as t,vt as u,Oo as v,da as w,cr as x,wt as y,ha as z};
