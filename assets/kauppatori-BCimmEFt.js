import{b as ae,h as we,j as Xa,s as G,x as Ke,i as et,e as Te,y as Na,z as Pt,A as tt,B as Ya,C as Qa,D as Ja}from"./three-HoNuNNXC.js";import{C as qt,ch as Ka,b as ut,K as X,ai as ia,am as eo,aa as ca,an as la,ac as Dt,a8 as ft,z as re,Z as at,aT as ua,aN as to,M as le,a9 as ot,ct as fa,g as ne,au as ao,b0 as da,D as Et,ci as ha,ap as ma,cE as va,az as rt,bc as dt,H as ya,cs as oo,cK as ro,ax as pa,T as Nt,cp as wa,aF as no,I as Qe,a0 as so,V as io,L as co,cS as lo,cb as uo}from"./core-C_w0crWR.js";import{w as Me,y as Yt,A as _e,t as W,B as Fe,a as fo,C as O,D as P,E as je,k as Re}from"./surface-DOSZVC3J.js";import ge from"/hsl-3d/assets/data-51dd6ba9511be68c851ffe4d.js";const ga="/detail-index.pack";function ho(e){return typeof e=="string"&&e.startsWith("/city/openings/")}function mo(e,t,a=ga){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const l=await n.json();Object.assign(e,l)}).catch(n=>{throw r=void 0,n}))}}var sa;const Qt=((sa=ge)==null?void 0:sa[ga])&&mo(ge,jt);function xa(e){return!ge||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(ge[e]??e.slice(1))}let ba=!0;queueMicrotask(()=>{ba=!1});async function jt(e,t){var o,n;ba&&await Promise.resolve(),Qt&&!ge[e]&&ho(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await Qt(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=xa(e),r=await globalThis.fetch(a,t);return!ge||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const Jt=new WeakSet;let Kt=-1/0;async function vo(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(Jt.has(t))return!0;n-Kt>6&&t.isReady()&&(Kt=n,t.getUniforms()&&Jt.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function Ie(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>vo(e,e.properties.get(n).currentProgram)))}class yo extends Ka{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Ue=new yo;let zt=0;function He(){zt++}Ue.addEventListener("childadded",He);Ue.addEventListener("childremoved",He);const po=24;function wo(){return ae.value?18:34}const Q=new ne;function go(e,t,a,r,o){const n=e.matrixWorld.elements,l=e.projectionMatrix.elements,s=1/l[0],i=1/l[5],c=Math.abs(n[9])+Math.abs(n[1])*s+Math.abs(n[5])*i;Q.subVectors(e.position,t);const f=Math.abs(Q.x*n[0]+Q.y*n[1]+Q.z*n[2]),u=Math.abs(Q.x*n[4]+Q.y*n[5]+Q.z*n[6]),d=Math.abs(Q.x*n[8]+Q.y*n[9]+Q.z*n[10]),h=(e.position.y-150)/c-d;return Math.max(a*(f/s+d),r*(u/i+d))<2*(o-2)*h}function xo(){}function bo({child:e}){e.updateMatrixWorld(!0),He()}function yr(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=xo,e.addEventListener("childadded",bo),e.addEventListener("childremoved",He)}let y;function ea(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?re:at,e.blendDstAlpha=t?at:re}const ta=new qt;function Ma(){const e=new ut(1,1,{depthTexture:new ia(1,1,eo),minFilter:X,magFilter:X}),t=new ca;t.setAttribute("position",new la([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Dt(t,new ft({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new ot},border:{value:0},cubic:{value:!1},toOld:{value:new le},toNew:{value:new le},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D image;
uniform highp sampler2D depths;
uniform mat4 toOld,toNew;
uniform vec2 inverseSize;
uniform float border;
uniform bool cubic;
uniform bool fresh,raw;


vec4 whole(vec4 c){return c.a>0.?vec4(c.rgb/c.a,1.):vec4(0.);}
float depthAt(ivec2 p){return texelFetch(depths,p,0).r;}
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
vec4 c=texelFetch(image,px,0);
gl_FragDepth=depth;
gl_FragColor=raw?c:vec4(c.rgb,1.);
if(raw)return;
float r=depthAt(px+ivec2(1,0)),l=depthAt(px-ivec2(1,0)),t=depthAt(px+ivec2(0,1)),b=depthAt(px-ivec2(0,1));
if(max(depth,max(max(l,r),max(t,b)))<1.)return;



gl_FragColor=whole(c);
gl_FragColor.a=c.a;
if(depth==1.&&c.a>0.){
ivec2 to=r<l?ivec2(1,0):ivec2(-1,0);
float near=min(l,r);
if(min(t,b)<near){near=min(t,b);to=b<=t?ivec2(0,-1):ivec2(0,1);}
gl_FragDepth=clamp(2.*near-depthAt(px+2*to),near,.9999999);
}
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
}`,depthFunc:to,alphaToCoverage:!0,blending:ua,blendSrc:re,blendDst:at,blendSrcAlpha:at,blendDstAlpha:re}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new le,view:new le,stamp:-1/0,lens:new ao,eye:new ne,orientation:new fa,previous:new le,current:new le,remaining:0}}async function pr(e,t,a,r){y||(y=Ma(),t.add(y.copy)),await Ie(e,[y.copy],a,y.target),r&&await Ie(e,[y.copy],a,r)}function wr(e){y!=null&&y.borrowed&&y.full===e&&(y.version=-1)}function gr(e,t,a,r,o=null,n=!1,l=490){var T;y||(y=Ma(),t.add(y.copy));const{copy:s,target:i,projection:c,view:f}=y,{width:u,height:d}=e.domElement,h=s.material.uniforms,m=!!o&&n,p=o?n?wo():0:ae.value?0:po,g=u+2*p,z=d+2*p,F=o?u:g,I=o?d:z,A=y.full===o&&y.day===ae.value&&y.sky===we()&&y.version===zt&&y.border===p&&i.width===F&&i.height===I&&c.equals(a.projectionMatrix)&&r>=y.stamp,C=A&&f.equals(a.matrixWorldInverse),v=p?y.lens:a;if(p&&!C){v.copy(a,!1);const x=v.projectionMatrix.elements;x[0]*=u/g,x[5]*=d/z,x[8]*=u/g,x[9]*=d/z,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),y.current.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)}const S=n&&a.position.y>=500&&!((T=a.view)!=null&&T.enabled)&&(!!o||!ae.value),k=S&&A&&!C&&y.remaining>0&&r-y.stamp<37&&Math.abs(y.orientation.dot(a.quaternion))>.99999999&&y.eye.distanceTo(a.position)*d*a.projectionMatrix.elements[5]<(o?2*(p-2):40)*(a.position.y-150)&&go(a,y.eye,u,d,p);if(h.fresh.value=!k,h.border.value=p,h.cubic.value=m&&ae.value,k)y.remaining--,h.toOld.value.multiplyMatrices(y.previous,y.current.invert()),h.toNew.value.copy(h.toOld.value).invert();else if(!C||r-y.stamp>=l){y.borrowed=m,y.border=p,i.setSize(F,I),h.inverseSize.value.set(1/g,1/z),y.remaining=S?2:0,y.eye.copy(a.position),y.orientation.copy(a.quaternion),y.previous.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.full=o,y.day=ae.value,y.sky=we(),y.stamp=r,y.version=zt,c.copy(a.projectionMatrix),f.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||i);const x=e.getClearAlpha();e.getClearColor(ta),e.setClearColor(0,0);try{e.render(Ue,v)}finally{e.setClearColor(ta,x)}o&&!m&&(e.setRenderTarget(i),h.image.value=o.texture,h.depths.value=o.depthTexture,s.visible=!0,ea(s.material,!0),e.render(s,a))}catch(x){throw y.version=-1,x}finally{e.setRenderTarget(o),s.visible=!1,ea(s.material,!1),h.image.value=i.texture,h.depths.value=i.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(i),h.image.value=o.texture,h.depths.value=o.depthTexture,s.material.uniformsNeedUpdate=!0),Ue.visible=!1,s.visible=!0;try{return e.render(t,a),m?i:o}finally{Ue.visible=!0,s.visible=!1}}const Mo={value:0},wt={cloudDome:{value:null},domeReady:{value:!1}},zo=`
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
`,ko=`
float hazeShare(vec3 eye,float height,bool day,float sunset,vec3 sun,float mist) {
float rangeXZ=length(eye.xz);
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));


float haze=1.-exp2(-rangeXZ*(.00010+.00017*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,height);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(4200.,9400.,rangeXZ)*(1.-aerial));
if(day) {

haze=1.-(1.-haze)*exp2(-rangeXZ*.00042*(1.-smoothstep(40.,320.,height)));

if(sunset>0.){
float forward=pow(max(0.,dot(ray,sun)),6.);
float low=(1.-smoothstep(60.,420.,height))*(1.-smoothstep(.2,.8,abs(ray.y)));
haze=1.-(1.-haze)*exp2(-rangeXZ*sunset*low*(.0006+.0036*forward));
}
}
return 1.-(1.-haze)*exp2(-rangeXZ*mist*(1.-aerial));
}`;function kt(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const Lo=3e4;async function za(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,l;try{return await new Promise((s,i)=>{r&&(l=()=>i(r.reason),r.addEventListener("abort",l,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>s(c),kt(o,i),n=setTimeout(()=>i(Error("Worker job timed out")),Lo),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(i):t!==void 0&&o.postMessage(t,a)})}finally{l&&r.removeEventListener("abort",l),clearTimeout(n),o.onmessage=null,kt(o,null),o.terminate()}}function So(e){const t=globalThis.__hslBoot,a=xa(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function To(e){const t=await So(e);if(t)return t;const a=await jt(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function It(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const ka=It(Me[0],Me[2],Me[1]-Me[0],Me[3]-Me[2]),xr=It(-3600,-7800,12e3),br=It(-2150,-1800,5200);function Ut(e,t=Yt){const a=2**(Yt-t);return{size:W*a,scale:a,west:Math.floor((Fe+e.west/W)/a),north:Math.floor((_e+e.north/W)/a),east:Math.ceil((Fe+e.x(1)/W)/a),south:Math.ceil((_e+e.z(1)/W)/a)}}function Mr(e){const t=Ut(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-Fe,l=r-_e;a.push({key:fo(n,l),u:e.u(n*W),v:e.v(l*W),width:W/e.width,height:W/e.height})}return a}const nt=11,zr=1024,ye=Ut(ka,nt),kr=ye.size,se=ye.scale,Lr={west:(ye.west*se-Fe)*W,east:(ye.east*se-Fe)*W,north:(ye.north*se-_e)*W},Co=Ut(ka,nt-1);function Sr(e,t,a){const r=e===nt?ye:e===nt-1?Co:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function La(){const{west:e,north:t,east:a,south:r}=ye,o=[];for(let n=e;n<a;n++)for(let l=t;l<r;l++){const s=n*se-Fe,i=l*se-_e;o.push({key:n+"-"+l,dx:s,dz:i})}return o}const H=(O.east-O.west)*P+1,Be=(O.south-O.north)*P+1;function gt(e){const t=new Int8Array(e),a=new Int16Array(Be*H);let r=0;for(let n=0;n<Be;n++){let l=0,s=0;for(let i=n*H;i<(n+1)*H;i++){const c=n?a[i-H]:0;let f=t[r++];f===-128&&(f=t[r++]&255|t[r++]<<8),l=a[i]=l+c-s+f,s=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:l}of La())o.set(n+","+l,Ta(a,n,l));return{heights:a,regions:o}}const Sa=P*se/4;function Ta(e,t,a,r){const o=Sa+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const l=(t-O.west)*P,s=(a-O.north)*P,i=new Int16Array(o+1);i.fill(32767);for(let c=-1;c<o;c++){const f=s+c*4,u=Math.max(f,0),d=Math.min(Be-1,f+4);let h=32767;for(let m=-1;m<o;m++){const p=l+m*4,g=Math.max(p,0),z=Math.min(H-1,p+4);let F=32767;for(let A=u;A<=d;A++){if(r){for(let v=g;v<=z;v++)F=Math.min(F,Wt(r,v,A));continue}const C=A*H+z;for(let v=A*H+g;v<=C;v++)F=Math.min(F,e[v])}const I=Math.min(i[m+1],F);i[m+1]=F,m>=0&&c>=0&&(n[c*o+m]=Math.min(I,h)*.1-2),h=I}}return n}const Fo=Math.ceil(H/8);function Wt(e,t,a){const r=(a>>3)*Fo+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const ke=4,_=ke*P+4,L=_*2+1;(-O.north*P-_)*H+-O.west*P-_;const Ee=2,he=(ke-Ee)*P,Le=L-he,Ao=[[he,he,Le,Le]],Ro=[[0,0,L,he],[0,he,he,Le],[Le,he,L,Le],[0,Le,L,L]];function Ca(e,t,a=new Int16Array(L*L)){const r=new Int8Array(e);let o=0;for(const[n,l,s,i]of t)for(let c=l;c<i;c++){let f=0,u=0;for(let d=c*L+n,h=c*L+s;d<h;d++){const m=c>l?a[d-L]:0;let p=r[o++];p===-128&&(p=r[o++]&255|r[o++]<<8),f=a[d]=p+f+m-u,u=m}}if(o!==r.length)throw Error("Invalid centre grid");return a}function Po(e){const t=new Map,a=Sa+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of La()){if(o>=ke||o+se<=-ke||n>=ke||n+se<=-ke){t.set(o+","+n,r);continue}const l=r.slice();t.set(o+","+n,l);for(let s=0;s<a;s++){const i=n*P+s*4;if(!(Math.abs(i)>_-4))for(let c=0;c<a;c++){const f=o*P+c*4;if(Math.abs(f)>_-4)continue;let u=32767;for(let d=-4;d<=4;d++){const h=(_+i+d)*L+_+f;for(let m=h-4;m<=h+4;m++)u=Math.min(u,e[m])}l[s*a+c]=u*.1-2}}}return t}let Se;async function qo(e){if(typeof Worker>"u")return gt(e);try{return await za(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?gt(e):gt(await _t())}}let V,te,Do,pe=H,We=Be,Oe=-O.west*P,ht=-O.north*P;async function _t(e="/terrain.bin"){return To(e)}let U=!1,$e=!1,Je,xt,Ze=0;async function st(e){const t=await _t(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(V=Ca(t,Ao),U=$e=!0):({heights:V,blocks:te,regions:Se}=await qo(t),U=$e=!1),pe=U?L:H,We=U?L:Be,Oe=U?_:-O.west*P,ht=U?_:-O.north*P}async function Fa(){const e=await _t("/surround.bin");Ca(e,Ro,V),Se=void 0,$e=!1,performance.mark("hsl-surround")}async function Eo(){await Uo(),$e&&(Je??(Je=Fa().catch(async()=>{try{await st()}finally{Je=void 0}})),await Je)}function jo(e,t){return $e?(!Je&&performance.now()>=Ze&&Eo().catch(()=>{Ze=performance.now()+5e3}),e>=-Ee&&e<Ee&&t>=-Ee&&t<Ee):!U||e>=-4&&e<4&&t>=-4&&t<4?!0:(!xt&&performance.now()>=Ze&&(xt=st().catch(a=>{xt=null,Ze=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function Tr(){return U}async function Io(){var e,t;if((e=ge)!=null&&e["/centre.bin"])try{await st("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Fa();return}catch(a){console.warn("Loading full terrain",a)}return st()}function Uo(){return Do??(Do=Io().catch(e=>{console.warn("Terrain unavailable",e)}))}function K(e,t){return(te?Wt(te,e,t):V[t*pe+e])*.1}function Lt(e,t){if(!V&&!te)return 0;const a=e/je,r=t/je,o=Math.floor(a),n=Math.floor(r),l=a-o,s=r-n,i=o+Oe,c=n+ht;if(U&&(i<0||c<0||i>=pe||c>=We))return 0;const f=Math.max(0,Math.min(pe-1,i)),u=Math.max(0,Math.min(We-1,c));if(l===0&&s===0)return K(f,u);const d=i<0||i>=pe-1?f:f+1,h=c<0||c>=We-1?u:u+1,m=K(d,u),p=K(f,h);if(l+s<=1){const z=K(f,u);return z+(m-z)*l+(p-z)*s}const g=K(d,h);return g+(p-g)*(1-l)+(m-g)*(1-s)}let St;const Cr=e=>{St=e};function Wo(e,t,a,r,o){const n=Lt(e,t);return St?St(e,t,n,a,r,o):n}let Aa,Ra;const _o=(e,t)=>Wo(e,t,Aa,Ra,4);function Fr(e,t){return Aa=e,Ra=t,_o}function Ar(){if(U)return V.slice();const e=new Int16Array(L*L);if(!V&&!te)return e;for(let t=0;t<L;t++){const a=ht-_+t;if(te)for(let r=0;r<L;r++)e[t*L+r]=Wt(te,Oe-_+r,a);else{const r=a*pe+Oe-_;e.set(V.subarray(r,r+L),t*L)}}return e}function Rr(e,t){return U&&(Se??(Se=Po(V))),(Se==null?void 0:Se.get(e+","+t))??Ta(U?null:V,e,t,te)}function Pe(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function Pr(e,t,a){const r=e/je,o=t/je,n=Math.floor(r),l=Math.floor(o),s=r-n,i=o-l,c=.5/je,f=n+Oe,u=l+ht;if(!V&&!te||f<0||u<0||f>=pe-1||u>=We-1||s<=c||s>=1-c||i<=c||i>=1-c)return!1;const d=K(f,u),h=K(f+1,u),m=K(f,u+1),p=K(f+1,u+1);return a[0]=Pe(d,h,m,p,s,i),a[1]=Pe(d,h,m,p,s+c,i)-Pe(d,h,m,p,s-c,i),a[2]=Pe(d,h,m,p,s,i+c)-Pe(d,h,m,p,s,i-c),!0}const qr=Object.freeze({width:1024,height:512,spray:256,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Bo=19,Pa=3,qa={value:[0,1,0]},mt=new da(1,1);mt.deleteAttribute("uv");mt.deleteAttribute("normal");const Da=new ft({uniforms:{season:Xa,crownRay:qa},depthTest:!1,depthWrite:!1,transparent:!0,side:Et,blending:ua,blendSrc:re,blendDst:re,blendSrcAlpha:re,blendDstAlpha:re,vertexShader:`
uniform vec2 season;uniform vec3 crownRay;
varying vec2 at;
flat varying vec4 crown;
flat varying vec3 sun;
flat varying float depth;
void main(){
vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
float r=length(instanceMatrix[0].xyz),h=instanceMatrix[1].y,genus=floor(instanceColor.z);
float level=max(.001,length(crownRay.xz)),slope=max(.06,crownRay.y)/level;
vec2 away=-crownRay.xz/level;

float tall=sqrt(r*r*slope*slope+h*h);
bool needles=genus==4.||genus==12.||genus==15.||genus==17.||genus==18.;
depth=needles?2.4:mix(.45,2.2,season.x);
crown=vec4(center.y,r,tall,slope);

float reach=min(140.,(h*1.143+tall+3.)/slope);
at=vec2(mix(-r,reach,position.x+.5),position.y*2.*r);
vec2 p=center.xz+away*at.x+vec2(-away.y,away.x)*at.y;
sun=vec3(p,0.);
gl_Position=center.y<-50.||genus==${Bo}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
}`,fragmentShader:`
varying vec2 at;
flat varying vec4 crown;
flat varying vec3 sun;
flat varying float depth;
void main(){
float s=at.y/crown.y,core=sqrt(max(0.,1.-s*s));

float patches=.72+.5*sin(at.y*3.1+crown.x*7.)*sin(at.x*1.3+crown.y*9.)+.28*sin(at.x*2.7+at.y*1.9);
float tau=depth*core*patches*smoothstep(-crown.y,.3*crown.y,at.x);
gl_FragColor=vec4(0.,1.,crown.x-at.x*crown.w,crown.z*core)*vec4(0.,vec3(max(0.,tau)));
}`});function Oo(){const e=new ha(mt,Da,1);return e.setColorAt(0,new qt),e.frustumCulled=!1,e}function Dr(e){const t=new ha(mt,Da,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(Pa),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const Z=65;let E=Ke[0],it=2048,me=512;const B=new ma(-1,1,-1,1,1,600);B.layers.set(1);B.up.set(0,0,-1);const ue=B.clone();ue.layers.set(Pa);const Bt=new va({side:Et});Bt.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const qe=e=>new ut(it,it,{format:dt,type:ya,minFilter:X,magFilter:X,depthBuffer:!1,...e}),Ea=new ca;Ea.setAttribute("position",new la([-1,-1,0,3,-1,0,-1,3,0],3));const $o="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function vt(e,t){const a=new Dt(Ea,new ft({vertexShader:$o,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Ge=new rt(new Uint16Array(Z*Z),Z,Z,dt,ya);Ge.minFilter=Ge.magFilter=X;const M={city:{value:null},shade:{value:null},ground:{value:Ge},leap:{value:new ne},level:{value:0},base:{value:0},metre:{value:1/E},ray:{value:G.sunRay.value},power:{value:new ne},air:{value:new ne}},Ot=vt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:M.shade,leap:M.leap}),$t=vt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(Z-1)/Z}+${.5/Z},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${Na}.,floorY+1.2);
float own=roof(at);
if(level>${Pt-1.5}){


for(int i=0;i<8;i++)own=max(own,roof(st+vec2(cos(float(i)*.785398),sin(float(i)*.785398))*.0029));
y=max(y,own+1.);
}else if(own>y){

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
}`,M),ja=e=>vt(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:M.shade,metre:M.metre}),Gt=ja("min"),Ht=ja("max"),ie=new oo,Zt=vt(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:M.shade}),Ia=Oo();let w,Ua,Wa,Tt=!0,_a=0,q=0,D=0,j,ct=-1,De,Ve;function Ba(){Tt=!0,_a=performance.now()}function Oa(e){et()&&(it=1024,me=256);const t=()=>new ut(me*tt,me*Pt/tt,{depthBuffer:!1,minFilter:X,magFilter:X});w={city:qe({depthBuffer:!0,minFilter:Nt,magFilter:Nt}),shades:[qe(),qe()],houses:qe(),shown:qe({format:pa}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Te.cityFrame.value.w=0,q=D=0,ct=-1,ve=void 0,Ba()}),Ua=Ie(e,[Ot,Gt,Ht],ie,w.shades[0]).then(()=>Ie(e,[$t],ie,w.glow[0])).then(()=>Ie(e,[Zt,Ia],ie,w.shown)).then(()=>{Wa=!0})}function Er(e){return w||Oa(e),{linked:Ua,camera:ie,casters:{material:Bt,camera:B,target:w.city},draws:[[Ot,w.houses],[Gt,w.houses],[Ht,w.houses],[$t,w.glow[0]],[Zt,w.shown],[Ia,w.shown]]}}let ee,$,ve;const bt=(e,t)=>e.every((a,r)=>a===t[r]);function jr(e,t=2500){return $==null||$(),ee=e,new Promise(a=>{const r=setTimeout(()=>$==null?void 0:$(),t);$=()=>{clearTimeout(r),ee=$=void 0,a()}})}const Go=()=>ve&&G.dayMix.value===1&&bt(ve.ray,G.sunRay.value)&&bt(ve.sun,G.sunLight.value)&&bt(ve.air,G.skyLight.value),Ce=4;function Ho(e,t=E){const a=e%Ce,r=Math.floor(e/Ce),o=t/Ce,n=a*o-t/2,l=t/2-r*o;return{column:a,row:r,left:n,right:n+o,bottom:l,top:l-o}}function Zo(e,t){const a=Math.floor(Lt(e,t)/5)*5-5;j={x:e-E/2,z:t-E/2,size:E,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<Z;r++)for(let n=0;n<Z;n++,o++)Ge.image.data[o]=ro.toHalfFloat(Lt(j.x+n*E/(Z-1),j.z+r*E/(Z-1)));Ge.needsUpdate=!0,B.position.set(e,400,t),B.lookAt(e,0,t),B.updateMatrixWorld(),M.metre.value=1/E}function Vo(e,t,a){const{column:r,row:o,left:n,right:l,bottom:s,top:i}=Ho(a),c=it/Ce;Object.assign(B,{left:n,right:l,bottom:s,top:i}),B.updateProjectionMatrix();const{overrideMaterial:f,background:u}=t,d=e.getClearColor(new qt),h=e.getClearAlpha();t.overrideMaterial=Bt,t.background=null,e.setClearColor(0,1),w.city.viewport.set(r*c,o*c,c,c),w.city.scissor.copy(w.city.viewport),w.city.scissorTest=!0,e.setRenderTarget(w.city);try{e.render(t,B)}finally{e.setClearColor(d,h),Object.assign(t,{overrideMaterial:f,background:u})}}function Xo(e){for(const[t,a,r]of[[Gt,w.city,w.shades[0]],[Ht,w.shades[0],w.houses]]){const o=M.shade.value;M.shade.value=a.texture,e.setRenderTarget(r),e.render(t,ie),M.shade.value=o}}function No(){ct=ee?-1:we(),ve=ee;const e=ee??{ray:G.sunRay.value,sun:G.sunLight.value,air:G.skyLight.value};M.ray.value=[...e.ray],M.city.value=w.houses.texture,M.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),M.air.value.set(...e.air).multiplyScalar(.34),M.base.value=j.base}function Yo(e){const[t,a,r]=M.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,l=j.size/Ke[0],s=Math.min(11,Math.ceil(Math.log2(90/n/l)));let i=D?M.shade.value:w.houses.texture;const[c,f]=w.shades;for(const u=Math.min(s,D+2);D<u;D++){const d=D,h=s-1-d&1?c:f,m=l*2**d;M.shade.value=i,M.leap.value.set(t/o*m/j.size,r/o*m/j.size,m*n),e.setRenderTarget(h),e.render(Ot,ie),i=h.texture}return M.shade.value=i,D<s?!1:(D=0,!0)}function Qo(e,t){const{autoClear:a}=e,{background:r}=t,{size:o}=j;Object.assign(ue,{left:-o/2,right:o/2,bottom:o/2,top:-o/2}),ue.position.copy(B.position),ue.quaternion.copy(B.quaternion),ue.updateMatrixWorld(),ue.updateProjectionMatrix(),qa.value=M.ray.value,e.setRenderTarget(w.shown),e.render(Zt,ie),e.autoClear=!1,t.background=null;try{e.render(t,ue)}finally{e.autoClear=a,t.background=r}}function $a(e){const t=[900,2e3];let a=Ke.indexOf(E);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return Ke[a]}function aa(e,t,a){const r=e-t,o=Math.abs(r)<1.5*a?.75*r:0;return Math.round((e+o)/a*4)*a/4}function Ir(e,t,a,r,o,n){q&&$a(o)!==E&&(q=D=0);for(let l=0;l<3;l++)if(Jo(e,t,a,r,o,n),!q||!Te.cityFrame.value.w||Te.cityFrame.value.w===1/E)return}function Jo(e,t,a,r,o,n){if(!G.dayMix.value&&!ee||!jo(a,r)||(w||Oa(e),!Wa))return;const l=e.getRenderTarget();if(!q){const s=$a(o),i=s/16,c=De===void 0||s!==E||Math.max(Math.abs(a-De),Math.abs(r-Ve))>i,f=performance.now()-_a>(j?400:0);if(n&&j&&s===E)return;if(Tt&&f||c)c&&(De=aa(a,De,i),Ve=aa(r,Ve,i),E=s),Tt=!1,q=1;else if(ee?ve!==ee:ct!==we()){if(!ee&&Go())return void(ct=we());q=2}else return void($==null?void 0:$())}if(q===1)D||Zo(De,Ve),Vo(e,t,D),++D===Ce*Ce&&(D=0,Xo(e),q=2);else if(q===2)D||No(),Yo(e)&&(q=3);else{const s=q-3,i=w.glow[1];M.level.value=s;const c=s%tt,f=Math.floor(s/tt);i.viewport.set(c*me,f*me,me,me),e.setRenderTarget(i);const u=e.autoClear;e.autoClear=!1,e.render($t,ie),e.autoClear=u,++q===3+Pt&&(q=0,w.glow.reverse(),Te.cityGlow.value=i.texture,Qo(e,t),Te.cityShade.value=w.shown.texture,Te.cityFrame.value.set(j.x,j.z,j.base,1/j.size),He())}e.setRenderTarget(l)}const b=new ma(-1,1,1,-1,.5,2400),Ct=new ne,Ga=new fa;b.layers.set(1);let oa;function Ko(){if(oa===we())return;oa=we();const[e,t,a]=G.sunRay.value;Ct.set(e,Math.max(t,.05),a).normalize(),b.position.copy(Ct),b.lookAt(0,0,0),Ga.copy(b.quaternion).invert(),ce=!0}const Ha=new va({side:Et,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),fe={sunScroll:{value:new ot},sunDepth:{value:null},sunMatrix:{value:new le},sunParams:{value:new ne(0,0,0)},sunSoft:{value:new ot}},Ur=`
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec2 sunScroll;
uniform vec3 sunParams;
uniform vec2 sunSoft;
float sunTap(vec3 q,vec2 at,float lift){return texture(sunDepth,q+vec3(at,-lift));}

bool sunCoarse=false;

float sunTrees=1.;
float sunPastHouses(vec3 p,vec3 normal,float outside){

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
float sunVisibility(vec3 p,vec3 normal,float outside){
float visible=sunPastHouses(p,normal,outside);
return visible*mix(1.,treeSun,sunTrees);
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
`;function er(e,t,a,r,o){const n=e>0?8-e:0,l=t>0?8-t:0;e&&ra(n,0,Math.abs(e),8,a,r,o),t&&ra(Math.max(0,-e),l,8-Math.abs(e),Math.abs(t),a,r,o)}function ra(e,t,a,r,o,n,l){for(let s=t;s<t+r;){const i=s+n&7,c=Math.min(8-i,t+r-s);for(let f=e;f<e+a;){const u=f+o&7,d=Math.min(8-u,e+a-f);l(f,s,u,i,d,c),f+=d}s+=c}}let Xe,Ne,na,Ft=850,Za=!1;function Va(){const e=et()?1024:2048,t=new ia(e,e,no);return t.wrapS=t.wrapT=Qe,t.compareFunction=so,t.magFilter=t.minFilter=X,new ut(e,e,{format:dt,depthTexture:t})}const Wr=()=>({material:Ha,camera:b,target:R??Va()});let R,ce=!0,At,Rt,de;const oe=new ne;function _r(e=!1){e||Ba(),ce=!0}function Br(e,t,a,r,o,n=!1){const l=fe.sunParams.value,s=Ya(),i=ae.value&&G.sunLight.value[0]>0;if(l.z=i?1-wa.smoothstep(o,s?850:1900,s?1550:3e3):0,!l.z)return;Ko();const c=Za&&o<Ft;if(n&&R&&de&&!c&&!ce)return;R||(R=Va(),R.width===1024&&(Ft=1300),l.x=1/R.width,e.domElement.addEventListener("webglcontextrestored",()=>{ce=!0}));const f=o<86||de===160&&o<116,u=o>440||de===1024&&o>=300,d=!s&&R.width>=2048&&o>(de===2048?620:760),h=f?160:d?2048:u?1024:448,m=h/8;oe.set(a,18,r).applyQuaternion(Ga);const p=Math.round(oe.x/m)*m,g=Math.round(oe.y/m)*m;!ce&&!c&&At===p&&Rt===g&&de===h||tr(e,t,p,g,h,o)}function tr(e,t,a,r,o,n){const l=fe.sunParams.value,s=o/8,i=(a-At)/s,c=(r-Rt)/s,f=!ce&&o===de&&o>=1024&&Math.abs(a-Xe)<=o&&Math.abs(r-Ne)<=o&&n>=Ft&&Math.abs(oe.z-na)<400&&Math.abs(i)+Math.abs(c)===1;f||(Xe=a,Ne=r,na=oe.z,b.far=o>1024?6400:2400,oe.set(a,r,oe.z).applyQuaternion(b.quaternion),b.position.copy(oe).addScaledVector(Ct,b.far/2),b.updateMatrixWorld());const u=(a-Xe)/s&7,d=(r-Ne)/s&7,h=a-Xe-o/2,m=r-Ne-o/2,p=R.width/8;function g(C,v,S,k){b.left=h+C*s,b.bottom=m+v*s,b.right=b.left+S*s,b.top=b.bottom+k*s,b.updateProjectionMatrix()}function z(C,v,S,k,T,x){g(C,v,T,x),R.viewport.set(S*p,k*p,T*p,x*p),R.scissor.copy(R.viewport),R.scissorTest=f,e.setRenderTarget(R),e.render(t,b)}ce=!1;const F=e.getRenderTarget(),I=t.overrideMaterial,A=t.background;try{t.background=null,t.overrideMaterial=Ha,f?er(i,c,u,d,z):z(0,0,0,0,8,8),g(0,0,8,8),fe.sunScroll.value.set(u/8,d/8),l.y=o/R.width*1.35,o>448||Qa("soft")?fe.sunSoft.value.set(0,0):fe.sunSoft.value.set(.42/o,16/(b.far-b.near)),fe.sunMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Za=f,At=a,Rt=r,de=o,fe.sunDepth.value=R.depthTexture}catch(C){throw ce=!0,C}finally{e.setRenderTarget(F),t.overrideMaterial=I,t.background=A}}async function ar({source:e,options:t}){return{image:await createImageBitmap(e,t)}}const or=3e4;function rr(e,t=ar){let a,r=0,o=!1;const n=new Map;function l(){if(!o){o=!0,a==null||a.terminate(),a=void 0;for(const i of n.values())i.retry()}}function s({data:{id:i,image:c,error:f}}){const u=n.get(i);if(!u)return c==null?void 0:c.close();f?u.fail(new Error(f)):u.accept({image:c})}return function(c,f={},{signal:u}={}){return new Promise((d,h)=>{u==null||u.throwIfAborted();const m=++r;let p;function g(){n.delete(m),clearTimeout(p),u==null||u.removeEventListener("abort",F)}function z(v){g(),h(v)}function F(){z(u.reason)}function I({image:v}){if(g(),u!=null&&u.aborted)return v.close();d(v)}const A={id:m,source:c,options:f};function C(){n.delete(m),clearTimeout(p),t(A).then(I,z)}if(u==null||u.addEventListener("abort",F,{once:!0}),o)return C();if(!a)try{a=e(),a.onmessage=s,kt(a,l)}catch{return l(),C()}n.set(m,{accept:I,fail:z,retry:C}),p=setTimeout(l,or);try{a.postMessage(A)}catch{C()}})}}const nr=rr(()=>new Worker(new URL("/hsl-3d/assets/decode-map.worker-BbJV9yGn.js",import.meta.url),{type:"module"}));async function sr(e,t,a){const r=await jt(e,{signal:t});if(!r.ok)throw Error(e+" HTTP "+r.status);const o=await nr(await r.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",...a&&{resizeWidth:a,resizeHeight:a,resizeQuality:"high"}},{signal:t});return t!=null&&t.aborted&&(o.close(),t.throwIfAborted()),o}const ir=`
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

return mix((fill*around*sqrt(city.a)+.62*city.rgb+sunHit*key*sunLight)/(fill+sunUsed*key),vec3(1.),selfLit);
}

vec3 streetLight(vec3 p, vec4 city) {


float lit=smoothstep(0.,.58,sunHit*(1.-weatherAir.x));
vec3 shade=mix(vec3(1.02,.99,.96),vec3(1.30,1.20,1.05),weatherAir.x);
vec3 grade=relight(city)*mix(mix(shade,vec3(1.32,1.235,1.10),lit),vec3(1.),selfLit);

grade*=mix(1.20,1.,smoothstep(.05,.45,sunRay.y));

float shadow=sin(dot(p.xz,vec2(.0031,-.002)))+.57*sin(dot(p.xz,vec2(.0028,.0067)));
return grade*mix(vec3(1.02,1.,.968),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow)*(1.-skyParams.y));
}
${ko}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,Mt=4,ze={seaIce:Ja,waveField:{value:null},ferries:{value:Array.from({length:Mt},()=>new io)},bends:{value:new Float32Array(Mt)},speeds:{value:new Float32Array(Mt)},boatCount:{value:0}};function Or(e,t,a){let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(ze.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),ze.bends.value[r]=o.bend||0,ze.speeds.value[r]=wa.smoothstep(o.speed||0,.35,5.6),++r===ze.ferries.value.length)break}ze.boatCount.value=r}const cr=`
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
`;async function lr(){try{return await za(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function $r(e){const t=new rt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Qe,t.generateMipmaps=!0,t.anisotropy=et()?1:2,t.magFilter=X,t.minFilter=co,t.needsUpdate=!0,ze.waveField.value=t,lr().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let r=8125;for(let s=0;s<a.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,a[s]=r>>>24;const o=new rt(a,256,256,dt);o.wrapS=o.wrapT=Qe,o.generateMipmaps=!0,o.magFilter=X,o.minFilter=lo,o.needsUpdate=!0;const n=et();sr(n?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const i=new uo(s);i.wrapS=Qe,i.needsUpdate=!0,wt.cloudDome.value=i,wt.domeReady.value=!0}).catch(()=>console.warn("Using a cloudless sky"));const l=new Dt(new da(2,2),new ft({depthWrite:!1,uniforms:{daylight:ae,waveTime:Mo,...wt},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying vec3 direction;
      ${ir}
      ${cr}
      ${zo}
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
}`}));return l.renderOrder=100,l.frustumCulled=!1,l.userData.first=!0,e.add(l),o}const Ye=192,lt=new rt(new Uint8Array(Ye*Ye*4),Ye,Ye,pa);lt.minFilter=lt.magFilter=X;lt.needsUpdate=!0;const Gr={lampField:{value:lt},lampCorner:{value:new ot(1e6,1e6)}},Hr={points:null,count:0},Zr={walls:new Map,stale:!1},Vr=`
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
`;function ur({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:l,apron:s}){const{x:i,z:c,pixelsWide:f,pixelsHigh:u,metresPerPixel:d}=e,h=f*d,m=u*d,p=Re(i,c);if(Re(i+h,c+m)!==p)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||Re(s.x,s.z)!==p||s.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const g=[],z=Math.cos(t),F=Math.sin(t);for(const[v,S,k,T="south"]of n){const x=k.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");x.forEach((N,J)=>{for(let Y=0;Y<N.length;Y++){const xe=N[Y];if(xe===" ")continue;const be=o[xe];if(!be||!["produce","textiles"].includes(be.goods))throw Error("Unknown stall design "+xe);const Ae=(Y-(N.length-1)*.5)*a,Vt=(J-(x.length-1)*.5)*r,yt=i+v*d+Ae*z+Vt*F,pt=c+S*d+Vt*z-Ae*F;if(!(yt>=i&&yt<i+h&&pt>=c&&pt<c+m))throw Error("Stall outside market crop");const Xt=J===0&&(x.length>1||T==="north")?-1:1;g.push({x:yt,z:pt,canopy:be,yaw:t,front:Xt,heading:t+(Xt<0?Math.PI:0)})}})}if(!g.length)throw Error("Empty market");for(const v of l){const[S,k,T,x]=v;if(v.length!==6||!v.every(Number.isFinite)||S===T&&k===x)throw Error("Invalid market lane");if(Re(S,k)!==p||Re(T,x)!==p)throw Error("Market lane outside tile")}function I(v,S,k,T,x){const N=x+Math.abs(k),J=x+Math.abs(T);if(v+N<=i||S+J<=c||v-N>=i+h||S-J>=c+m)return!1;const Y=x*(Math.abs(k)+Math.abs(T));for(const xe of g){const be=xe.x-v,Ae=xe.z-S;if(Math.abs(be)<N&&Math.abs(Ae)<J&&(!Y||Math.abs(be*T-Ae*k)<Y))return!0}return!1}function A(v,S,k=1.92){return I(v,S,0,0,k)}function C({x:v,z:S,dx:k,dz:T,offset:x,length:N}){const J=k*N/2,Y=T*N/2;return I(v+T*x+J,S-k*x+Y,J,Y,2.4)}return{tile:p,frame:{x:i,z:c,width:h,depth:m},apron:s,yaw:t,stalls:g,lanes:l,obstructed:A,crossesStalls:C}}const fr={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Xr=ur(fr);export{Bo as $,ka as A,Ue as B,ze as C,It as D,Sr as E,xa as F,xr as G,br as H,Mr as I,ko as J,gr as K,wo as L,wr as M,pr as N,nr as O,mo as P,La as Q,se as R,zr as S,sr as T,So as U,Tr as V,kr as W,Rr as X,Sa as Y,Pr as Z,Mt as _,jr as a,qr as a0,Dr as a1,Lr as a2,To as a3,He as a4,Cr as a5,yr as a6,jo as a7,$r as a8,Uo as a9,Br as aa,Ir as ab,Or as ac,jt as b,Er as c,Ar as d,ir as e,Ur as f,Vr as g,Lt as h,_r as i,Gr as j,fe as k,Eo as l,Mo as m,Xr as n,Wo as o,vo as p,Ie as q,Hr as r,Wr as s,Zr as t,cr as u,wt as v,za as w,fr as x,Fr as y,kt as z};
