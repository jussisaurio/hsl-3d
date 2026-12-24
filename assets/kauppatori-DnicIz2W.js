import{b as te,e as me,g as Ga,s as $,u as Ke,f as et,v as Te,w as Ha,x as oa,y as tt,z as Za,A as Xa,B as Na}from"./three-ov7ZI8WT.js";import{C as Rt,ch as Va,b as ct,K as X,ai as ra,am as Ya,aa as na,an as sa,ac as At,a8 as lt,aN as Qa,M as ie,a9 as at,cs as ia,g as oe,au as Ja,b0 as ca,z as Ge,aT as Ka,D as qt,ci as la,ap as ua,cF as fa,az as ot,bc as ut,H as da,cr as eo,cJ as to,ax as ha,T as Xt,cp as ma,aF as ao,I as Ye,a0 as oo,V as ro,L as no,cR as so,cb as io}from"./core-C88uaX3u.js";import{w as xe,y as Nt,A as Ue,t as U,B as Ce,a as co,C as _,D as A,E as De,k as Pe}from"./surface-CQFneis5.js";import pe from"/hsl-3d/assets/data-f916e04ce999b1c3684597c8.js";const va="/detail-index.pack";function lo(e){return typeof e=="string"&&e.startsWith("/city/openings/")}function uo(e,t,a=va){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const l=await n.json();Object.assign(e,l)}).catch(n=>{throw r=void 0,n}))}}var aa;const Vt=((aa=pe)==null?void 0:aa[va])&&uo(pe,Dt);function ya(e){return!pe||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(pe[e]??e.slice(1))}let pa=!0;queueMicrotask(()=>{pa=!1});async function Dt(e,t){var o,n;pa&&await Promise.resolve(),Vt&&!pe[e]&&lo(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await Vt(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=ya(e),r=await globalThis.fetch(a,t);return!pe||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const Yt=new WeakSet;let Qt=-1/0;async function fo(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(Yt.has(t))return!0;n-Qt>6&&t.isReady()&&(Qt=n,t.getUniforms()&&Yt.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function Ee(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>fo(e,e.properties.get(n).currentProgram)))}class ho extends Va{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const je=new ho;let Mt=0;function $e(){Mt++}je.addEventListener("childadded",$e);je.addEventListener("childremoved",$e);const mo=24;function vo(){return te.value?18:34}const Y=new oe;function yo(e,t,a,r,o){const n=e.matrixWorld.elements,l=e.projectionMatrix.elements,s=1/l[0],i=1/l[5],c=Math.abs(n[9])+Math.abs(n[1])*s+Math.abs(n[5])*i;Y.subVectors(e.position,t);const f=Math.abs(Y.x*n[0]+Y.y*n[1]+Y.z*n[2]),u=Math.abs(Y.x*n[4]+Y.y*n[5]+Y.z*n[6]),d=Math.abs(Y.x*n[8]+Y.y*n[9]+Y.z*n[10]),h=(e.position.y-150)/c-d;return Math.max(a*(f/s+d),r*(u/i+d))<2*(o-2)*h}function po(){}function wo({child:e}){e.updateMatrixWorld(!0),$e()}function fr(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=po,e.addEventListener("childadded",wo),e.addEventListener("childremoved",$e)}let y;const Jt=new Rt;function wa(){const e=new ct(1,1,{depthTexture:new ra(1,1,Ya),minFilter:X,magFilter:X}),t=new na;t.setAttribute("position",new sa([-1,-1,0,3,-1,0,-1,3,0],3));const a=new At(t,new lt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new at},border:{value:0},cubic:{value:!1},toOld:{value:new ie},toNew:{value:new ie},fresh:{value:!0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Qa}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new ie,view:new ie,stamp:-1/0,lens:new Ja,eye:new oe,orientation:new ia,previous:new ie,current:new ie,remaining:0}}async function dr(e,t,a,r){y||(y=wa(),t.add(y.copy)),await Ee(e,[y.copy],a,y.target),r&&await Ee(e,[y.copy],a,r)}function hr(e){y!=null&&y.borrowed&&y.full===e&&(y.version=-1)}function mr(e,t,a,r,o=null,n=!1,l=490){var S;y||(y=wa(),t.add(y.copy));const{copy:s,target:i,projection:c,view:f}=y,{width:u,height:d}=e.domElement,h=s.material.uniforms,m=!!o&&n,p=o?n?vo():0:te.value?0:mo,g=u+2*p,M=d+2*p,F=o?u:g,j=o?d:M,P=y.full===o&&y.day===te.value&&y.sky===me()&&y.version===Mt&&y.border===p&&i.width===F&&i.height===j&&c.equals(a.projectionMatrix)&&r>=y.stamp,C=P&&f.equals(a.matrixWorldInverse),v=p?y.lens:a;if(p&&!C){v.copy(a,!1);const x=v.projectionMatrix.elements;x[0]*=u/g,x[5]*=d/M,x[8]*=u/g,x[9]*=d/M,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),y.current.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)}const T=n&&a.position.y>=500&&!((S=a.view)!=null&&S.enabled)&&(!!o||!te.value),k=T&&P&&!C&&y.remaining>0&&r-y.stamp<37&&Math.abs(y.orientation.dot(a.quaternion))>.99999999&&y.eye.distanceTo(a.position)*d*a.projectionMatrix.elements[5]<(o?2*(p-2):40)*(a.position.y-150)&&yo(a,y.eye,u,d,p);if(h.fresh.value=!k,h.border.value=p,h.cubic.value=m&&te.value,k)y.remaining--,h.toOld.value.multiplyMatrices(y.previous,y.current.invert()),h.toNew.value.copy(h.toOld.value).invert();else if(!C||r-y.stamp>=l){y.borrowed=m,y.border=p,i.setSize(F,j),h.inverseSize.value.set(1/g,1/M),y.remaining=T?2:0,y.eye.copy(a.position),y.orientation.copy(a.quaternion),y.previous.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.full=o,y.day=te.value,y.sky=me(),y.stamp=r,y.version=Mt,c.copy(a.projectionMatrix),f.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||i);const x=e.getClearAlpha();e.getClearColor(Jt),e.setClearColor(0,0);try{e.render(je,v)}finally{e.setClearColor(Jt,x)}o&&!m&&(e.setRenderTarget(i),h.image.value=o.texture,h.depths.value=o.depthTexture,s.visible=!0,e.render(s,a))}catch(x){throw y.version=-1,x}finally{e.setRenderTarget(o),s.visible=!1,h.image.value=i.texture,h.depths.value=i.depthTexture,s.material.uniformsNeedUpdate=!0}}m&&(e.setRenderTarget(i),h.image.value=o.texture,h.depths.value=o.depthTexture,s.material.uniformsNeedUpdate=!0),je.visible=!1,s.visible=!0;try{return e.render(t,a),m?i:o}finally{je.visible=!0,s.visible=!1}}function zt(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const go=3e4;async function ga(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,l;try{return await new Promise((s,i)=>{r&&(l=()=>i(r.reason),r.addEventListener("abort",l,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>s(c),zt(o,i),n=setTimeout(()=>i(Error("Worker job timed out")),go),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(i):t!==void 0&&o.postMessage(t,a)})}finally{l&&r.removeEventListener("abort",l),clearTimeout(n),o.onmessage=null,zt(o,null),o.terminate()}}function xo(e){const t=globalThis.__hslBoot,a=ya(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function bo(e){const t=await xo(e);if(t)return t;const a=await Dt(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Et(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const xa=Et(xe[0],xe[2],xe[1]-xe[0],xe[3]-xe[2]),vr=Et(-3600,-7800,12e3),yr=Et(-2150,-1800,5200);function jt(e,t=Nt){const a=2**(Nt-t);return{size:U*a,scale:a,west:Math.floor((Ce+e.west/U)/a),north:Math.floor((Ue+e.north/U)/a),east:Math.ceil((Ce+e.x(1)/U)/a),south:Math.ceil((Ue+e.z(1)/U)/a)}}function pr(e){const t=jt(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-Ce,l=r-Ue;a.push({key:co(n,l),u:e.u(n*U),v:e.v(l*U),width:U/e.width,height:U/e.height})}return a}const rt=11,wr=1024,ve=jt(xa,rt),gr=ve.size,re=ve.scale,xr={west:(ve.west*re-Ce)*U,east:(ve.east*re-Ce)*U,north:(ve.north*re-Ue)*U},Mo=jt(xa,rt-1);function br(e,t,a){const r=e===rt?ve:e===rt-1?Mo:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function ba(){const{west:e,north:t,east:a,south:r}=ve,o=[];for(let n=e;n<a;n++)for(let l=t;l<r;l++){const s=n*re-Ce,i=l*re-Ue;o.push({key:n+"-"+l,dx:s,dz:i})}return o}const G=(_.east-_.west)*A+1,We=(_.south-_.north)*A+1;function yt(e){const t=new Int8Array(e),a=new Int16Array(We*G);let r=0;for(let n=0;n<We;n++){let l=0,s=0;for(let i=n*G;i<(n+1)*G;i++){const c=n?a[i-G]:0;let f=t[r++];f===-128&&(f=t[r++]&255|t[r++]<<8),l=a[i]=l+c-s+f,s=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:l}of ba())o.set(n+","+l,za(a,n,l));return{heights:a,regions:o}}const Ma=A*re/4;function za(e,t,a,r){const o=Ma+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const l=(t-_.west)*A,s=(a-_.north)*A,i=new Int16Array(o+1);i.fill(32767);for(let c=-1;c<o;c++){const f=s+c*4,u=Math.max(f,0),d=Math.min(We-1,f+4);let h=32767;for(let m=-1;m<o;m++){const p=l+m*4,g=Math.max(p,0),M=Math.min(G-1,p+4);let F=32767;for(let P=u;P<=d;P++){if(r){for(let v=g;v<=M;v++)F=Math.min(F,It(r,v,P));continue}const C=P*G+M;for(let v=P*G+g;v<=C;v++)F=Math.min(F,e[v])}const j=Math.min(i[m+1],F);i[m+1]=F,m>=0&&c>=0&&(n[c*o+m]=Math.min(j,h)*.1-2),h=j}}return n}const zo=Math.ceil(G/8);function It(e,t,a){const r=(a>>3)*zo+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const Me=4,W=Me*A+4,L=W*2+1;(-_.north*A-W)*G+-_.west*A-W;const qe=2,fe=(Me-qe)*A,ze=L-fe,ko=[[fe,fe,ze,ze]],Lo=[[0,0,L,fe],[0,fe,fe,ze],[ze,fe,L,ze],[0,ze,L,L]];function ka(e,t,a=new Int16Array(L*L)){const r=new Int8Array(e);let o=0;for(const[n,l,s,i]of t)for(let c=l;c<i;c++){let f=0,u=0;for(let d=c*L+n,h=c*L+s;d<h;d++){const m=c>l?a[d-L]:0;let p=r[o++];p===-128&&(p=r[o++]&255|r[o++]<<8),f=a[d]=p+f+m-u,u=m}}if(o!==r.length)throw Error("Invalid centre grid");return a}function To(e){const t=new Map,a=Ma+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of ba()){if(o>=Me||o+re<=-Me||n>=Me||n+re<=-Me){t.set(o+","+n,r);continue}const l=r.slice();t.set(o+","+n,l);for(let s=0;s<a;s++){const i=n*A+s*4;if(!(Math.abs(i)>W-4))for(let c=0;c<a;c++){const f=o*A+c*4;if(Math.abs(f)>W-4)continue;let u=32767;for(let d=-4;d<=4;d++){const h=(W+i+d)*L+W+f;for(let m=h-4;m<=h+4;m++)u=Math.min(u,e[m])}l[s*a+c]=u*.1-2}}}return t}let ke;async function So(e){if(typeof Worker>"u")return yt(e);try{return await ga(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-BfjLgrMq.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?yt(e):yt(await Ut())}}let Z,ee,Co,ye=G,Ie=We,Be=-_.west*A,ft=-_.north*A;async function Ut(e="/terrain.bin"){return bo(e)}let I=!1,_e=!1,Qe,pt,He=0;async function nt(e){const t=await Ut(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(Z=ka(t,ko),I=_e=!0):({heights:Z,blocks:ee,regions:ke}=await So(t),I=_e=!1),ye=I?L:G,Ie=I?L:We,Be=I?W:-_.west*A,ft=I?W:-_.north*A}async function La(){const e=await Ut("/surround.bin");ka(e,Lo,Z),ke=void 0,_e=!1,performance.mark("hsl-surround")}async function Fo(){await Ao(),_e&&(Qe??(Qe=La().catch(async()=>{try{await nt()}finally{Qe=void 0}})),await Qe)}function Po(e,t){return _e?(!Qe&&performance.now()>=He&&Fo().catch(()=>{He=performance.now()+5e3}),e>=-qe&&e<qe&&t>=-qe&&t<qe):!I||e>=-4&&e<4&&t>=-4&&t<4?!0:(!pt&&performance.now()>=He&&(pt=nt().catch(a=>{pt=null,He=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function Mr(){return I}async function Ro(){var e,t;if((e=pe)!=null&&e["/centre.bin"])try{await nt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await La();return}catch(a){console.warn("Loading full terrain",a)}return nt()}function Ao(){return Co??(Co=Ro().catch(e=>{console.warn("Terrain unavailable",e)}))}function K(e,t){return(ee?It(ee,e,t):Z[t*ye+e])*.1}function kt(e,t){if(!Z&&!ee)return 0;const a=e/De,r=t/De,o=Math.floor(a),n=Math.floor(r),l=a-o,s=r-n,i=o+Be,c=n+ft;if(I&&(i<0||c<0||i>=ye||c>=Ie))return 0;const f=Math.max(0,Math.min(ye-1,i)),u=Math.max(0,Math.min(Ie-1,c));if(l===0&&s===0)return K(f,u);const d=i<0||i>=ye-1?f:f+1,h=c<0||c>=Ie-1?u:u+1,m=K(d,u),p=K(f,h);if(l+s<=1){const M=K(f,u);return M+(m-M)*l+(p-M)*s}const g=K(d,h);return g+(p-g)*(1-l)+(m-g)*(1-s)}let Lt;const zr=e=>{Lt=e};function qo(e,t,a,r,o){const n=kt(e,t);return Lt?Lt(e,t,n,a,r,o):n}let Ta,Sa;const Do=(e,t)=>qo(e,t,Ta,Sa,4);function kr(e,t){return Ta=e,Sa=t,Do}function Lr(){if(I)return Z.slice();const e=new Int16Array(L*L);if(!Z&&!ee)return e;for(let t=0;t<L;t++){const a=ft-W+t;if(ee)for(let r=0;r<L;r++)e[t*L+r]=It(ee,Be-W+r,a);else{const r=a*ye+Be-W;e.set(Z.subarray(r,r+L),t*L)}}return e}function Tr(e,t){return I&&(ke??(ke=To(Z))),(ke==null?void 0:ke.get(e+","+t))??za(I?null:Z,e,t,ee)}function Re(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function Sr(e,t,a){const r=e/De,o=t/De,n=Math.floor(r),l=Math.floor(o),s=r-n,i=o-l,c=.5/De,f=n+Be,u=l+ft;if(!Z&&!ee||f<0||u<0||f>=ye-1||u>=Ie-1||s<=c||s>=1-c||i<=c||i>=1-c)return!1;const d=K(f,u),h=K(f+1,u),m=K(f,u+1),p=K(f+1,u+1);return a[0]=Re(d,h,m,p,s,i),a[1]=Re(d,h,m,p,s+c,i)-Re(d,h,m,p,s-c,i),a[2]=Re(d,h,m,p,s,i+c)-Re(d,h,m,p,s,i-c),!0}const Cr=Object.freeze({width:1024,height:512,spray:256,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Eo=19,Ca=3,Fa={value:[0,1,0]},dt=new ca(1,1);dt.deleteAttribute("uv");dt.deleteAttribute("normal");const Pa=new lt({uniforms:{season:Ga,crownRay:Fa},depthTest:!1,depthWrite:!1,transparent:!0,side:qt,blending:Ka,blendSrc:Ge,blendDst:Ge,blendSrcAlpha:Ge,blendDstAlpha:Ge,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Eo}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function jo(){const e=new la(dt,Pa,1);return e.setColorAt(0,new Rt),e.frustumCulled=!1,e}function Fr(e){const t=new la(dt,Pa,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(Ca),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const H=65;let E=Ke[0],st=2048,de=512;const B=new ua(-1,1,-1,1,1,600);B.layers.set(1);B.up.set(0,0,-1);const ce=B.clone();ce.layers.set(Ca);const Wt=new fa({side:qt});Wt.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Ae=e=>new ct(st,st,{format:ut,type:da,minFilter:X,magFilter:X,depthBuffer:!1,...e}),Ra=new na;Ra.setAttribute("position",new sa([-1,-1,0,3,-1,0,-1,3,0],3));const Io="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function ht(e,t){const a=new At(Ra,new lt({vertexShader:Io,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Oe=new ot(new Uint16Array(H*H),H,H,ut,da);Oe.minFilter=Oe.magFilter=X;const z={city:{value:null},shade:{value:null},ground:{value:Oe},leap:{value:new oe},level:{value:0},base:{value:0},metre:{value:1/E},ray:{value:$.sunRay.value},power:{value:new oe},air:{value:new oe}},Bt=ht(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:z.shade,leap:z.leap}),_t=ht(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(H-1)/H}+${.5/H},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${Ha}.,floorY+1.2);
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
}`,z),Aa=e=>ht(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:z.shade,metre:z.metre}),Ot=Aa("min"),$t=Aa("max"),ne=new eo,Gt=ht(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:z.shade}),qa=jo();let w,Da,Ea,Tt=!0,ja=0,q=0,Le=0,D,Je=-1,Ze,wt;function Ia(){Tt=!0,ja=performance.now()}function Ua(e){et()&&(st=1024,de=256);const t=()=>new ct(de*tt,de*oa/tt,{depthBuffer:!1,minFilter:X,magFilter:X});w={city:Ae({depthBuffer:!0,minFilter:Xt,magFilter:Xt}),shades:[Ae(),Ae()],houses:Ae(),shown:Ae({format:ha}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Te.cityFrame.value.w=0,q=Le=0,Je=-1,he=void 0,Ia()}),Da=Ee(e,[Bt,Ot,$t],ne,w.shades[0]).then(()=>Ee(e,[_t],ne,w.glow[0])).then(()=>Ee(e,[Gt,qa],ne,w.shown)).then(()=>{Ea=!0})}function Pr(e){return w||Ua(e),{linked:Da,camera:ne,casters:{material:Wt,camera:B,target:w.city},draws:[[Bt,w.houses],[Ot,w.houses],[$t,w.houses],[_t,w.glow[0]],[Gt,w.shown],[qa,w.shown]]}}let J,O,he;const gt=(e,t)=>e.every((a,r)=>a===t[r]);function Rr(e,t=2500){return O==null||O(),J=e,new Promise(a=>{const r=setTimeout(()=>O==null?void 0:O(),t);O=()=>{clearTimeout(r),J=O=void 0,a()}})}const Uo=()=>he&&$.dayMix.value===1&&gt(he.ray,$.sunRay.value)&&gt(he.sun,$.sunLight.value)&&gt(he.air,$.skyLight.value),Se=4;function Wo(e,t=E){const a=e%Se,r=Math.floor(e/Se),o=t/Se,n=a*o-t/2,l=t/2-r*o;return{column:a,row:r,left:n,right:n+o,bottom:l,top:l-o}}function Bo(e,t){const a=Math.floor(kt(e,t)/5)*5-5;D={x:e-E/2,z:t-E/2,size:E,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<H;r++)for(let n=0;n<H;n++,o++)Oe.image.data[o]=to.toHalfFloat(kt(D.x+n*E/(H-1),D.z+r*E/(H-1)));Oe.needsUpdate=!0,B.position.set(e,400,t),B.lookAt(e,0,t),B.updateMatrixWorld(),z.metre.value=1/E}function _o(e,t,a){const{column:r,row:o,left:n,right:l,bottom:s,top:i}=Wo(a),c=st/Se;Object.assign(B,{left:n,right:l,bottom:s,top:i}),B.updateProjectionMatrix();const{overrideMaterial:f,background:u}=t,d=e.getClearColor(new Rt),h=e.getClearAlpha();t.overrideMaterial=Wt,t.background=null,e.setClearColor(0,1),w.city.viewport.set(r*c,o*c,c,c),w.city.scissor.copy(w.city.viewport),w.city.scissorTest=!0,e.setRenderTarget(w.city);try{e.render(t,B)}finally{e.setClearColor(d,h),Object.assign(t,{overrideMaterial:f,background:u})}}function Oo(e){for(const[t,a,r]of[[Ot,w.city,w.shades[0]],[$t,w.shades[0],w.houses]]){const o=z.shade.value;z.shade.value=a.texture,e.setRenderTarget(r),e.render(t,ne),z.shade.value=o}}function $o(e){const[t,a,r]=z.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,l=D.size/Ke[0],s=Math.min(11,Math.ceil(Math.log2(90/n/l)));let i=w.houses.texture;const[c,f]=w.shades;for(let u=0;u<s;u++){const d=s-1-u&1?c:f,h=l*2**u;z.shade.value=i,z.leap.value.set(t/o*h/D.size,r/o*h/D.size,h*n),e.setRenderTarget(d),e.render(Bt,ne),i=d.texture}z.shade.value=i}function Go(e,t){const{autoClear:a}=e,{background:r}=t,{size:o}=D;Object.assign(ce,{left:-o/2,right:o/2,bottom:o/2,top:-o/2}),ce.position.copy(B.position),ce.quaternion.copy(B.quaternion),ce.updateMatrixWorld(),ce.updateProjectionMatrix(),Fa.value=z.ray.value,e.setRenderTarget(w.shown),e.render(Gt,ne),e.autoClear=!1,t.background=null;try{e.render(t,ce)}finally{e.autoClear=a,t.background=r}}function Wa(e){const t=[900,2e3];let a=Ke.indexOf(E);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return Ke[a]}function Ar(e,t,a,r,o,n){q&&Wa(o)!==E&&(q=Le=0);for(let l=0;l<3;l++)if(Ho(e,t,a,r,o,n),!q||!Te.cityFrame.value.w||Te.cityFrame.value.w===1/E)return}function Ho(e,t,a,r,o,n){if(!$.dayMix.value&&!J||!Po(a,r)||(w||Ua(e),!Ea))return;const l=e.getRenderTarget();if(!q){const s=Wa(o),i=s/16,c=Math.round(a/i)*i,f=Math.round(r/i)*i,u=Ze===void 0||s!==E||Math.max(Math.abs(a-Ze),Math.abs(r-wt))>i,d=performance.now()-ja>(D?400:0);if(n&&D&&s===E)return;if(Tt&&d||u)u&&(Ze=c,wt=f,E=s),Tt=!1,q=1;else if(J?he!==J:Je!==me()){if(!J&&Uo())return void(Je=me());q=2}else return void(O==null?void 0:O())}if(q===1)Le||Bo(Ze,wt),_o(e,t,Le),++Le===Se*Se&&(Le=0,Oo(e),q=2);else if(q===2){Je=J?-1:me(),he=J;const s=J??{ray:$.sunRay.value,sun:$.sunLight.value,air:$.skyLight.value};z.ray.value=s.ray,z.city.value=w.houses.texture,z.power.value.set(...s.sun).multiplyScalar(s.ray[1]>0?.5:0),z.air.value.set(...s.air).multiplyScalar(.34),z.base.value=D.base,$o(e),q=3}else{const s=q-3,i=w.glow[1];z.level.value=s;const c=s%tt,f=Math.floor(s/tt);i.viewport.set(c*de,f*de,de,de),e.setRenderTarget(i);const u=e.autoClear;e.autoClear=!1,e.render(_t,ne),e.autoClear=u,++q===3+oa&&(q=0,w.glow.reverse(),Te.cityGlow.value=i.texture,Go(e,t),Te.cityShade.value=w.shown.texture,Te.cityFrame.value.set(D.x,D.z,D.base,1/D.size),$e())}e.setRenderTarget(l)}const b=new ua(-1,1,1,-1,.5,2400),St=new oe,Ba=new ia;b.layers.set(1);let Kt;function Zo(){if(Kt===me())return;Kt=me();const[e,t,a]=$.sunRay.value;St.set(e,Math.max(t,.05),a).normalize(),b.position.copy(St),b.lookAt(0,0,0),Ba.copy(b.quaternion).invert(),se=!0}const _a=new fa({side:qt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),le={sunScroll:{value:new at},sunDepth:{value:null},sunMatrix:{value:new ie},sunParams:{value:new oe(0,0,0)},sunSoft:{value:new at}},qr=`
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
`;function Xo(e,t,a,r,o){const n=e>0?8-e:0,l=t>0?8-t:0;e&&ea(n,0,Math.abs(e),8,a,r,o),t&&ea(Math.max(0,-e),l,8-Math.abs(e),Math.abs(t),a,r,o)}function ea(e,t,a,r,o,n,l){for(let s=t;s<t+r;){const i=s+n&7,c=Math.min(8-i,t+r-s);for(let f=e;f<e+a;){const u=f+o&7,d=Math.min(8-u,e+a-f);l(f,s,u,i,d,c),f+=d}s+=c}}let Xe,Ne,ta,Ct=850,Oa=!1;function $a(){const e=et()?1024:2048,t=new ra(e,e,ao);return t.wrapS=t.wrapT=Ye,t.compareFunction=oo,t.magFilter=t.minFilter=X,new ct(e,e,{format:ut,depthTexture:t})}const Dr=()=>({material:_a,camera:b,target:R??$a()});let R,se=!0,Ft,Pt,ue;const ae=new oe;function Er(){Ia(),se=!0}function jr(e,t,a,r,o,n=!1){const l=le.sunParams.value,s=Za(),i=te.value&&$.sunLight.value[0]>0;if(l.z=i?1-ma.smoothstep(o,s?850:1900,s?1550:3e3):0,!l.z)return;Zo();const c=Oa&&o<Ct;if(n&&R&&ue&&!c&&!se)return;R||(R=$a(),R.width===1024&&(Ct=1300),l.x=1/R.width,e.domElement.addEventListener("webglcontextrestored",()=>{se=!0}));const f=o<86||ue===160&&o<116,u=o>440||ue===1024&&o>=300,d=!s&&R.width>=2048&&o>(ue===2048?620:760),h=f?160:d?2048:u?1024:448,m=h/8;ae.set(a,18,r).applyQuaternion(Ba);const p=Math.round(ae.x/m)*m,g=Math.round(ae.y/m)*m;!se&&!c&&Ft===p&&Pt===g&&ue===h||No(e,t,p,g,h,o)}function No(e,t,a,r,o,n){const l=le.sunParams.value,s=o/8,i=(a-Ft)/s,c=(r-Pt)/s,f=!se&&o===ue&&o>=1024&&Math.abs(a-Xe)<=o&&Math.abs(r-Ne)<=o&&n>=Ct&&Math.abs(ae.z-ta)<400&&Math.abs(i)+Math.abs(c)===1;f||(Xe=a,Ne=r,ta=ae.z,b.far=o>1024?6400:2400,ae.set(a,r,ae.z).applyQuaternion(b.quaternion),b.position.copy(ae).addScaledVector(St,b.far/2),b.updateMatrixWorld());const u=(a-Xe)/s&7,d=(r-Ne)/s&7,h=a-Xe-o/2,m=r-Ne-o/2,p=R.width/8;function g(C,v,T,k){b.left=h+C*s,b.bottom=m+v*s,b.right=b.left+T*s,b.top=b.bottom+k*s,b.updateProjectionMatrix()}function M(C,v,T,k,S,x){g(C,v,S,x),R.viewport.set(T*p,k*p,S*p,x*p),R.scissor.copy(R.viewport),R.scissorTest=f,e.setRenderTarget(R),e.render(t,b)}se=!1;const F=e.getRenderTarget(),j=t.overrideMaterial,P=t.background;try{t.background=null,t.overrideMaterial=_a,f?Xo(i,c,u,d,M):M(0,0,0,0,8,8),g(0,0,8,8),le.sunScroll.value.set(u/8,d/8),l.y=o/R.width*1.35,o>448||Xa("soft")?le.sunSoft.value.set(0,0):le.sunSoft.value.set(.42/o,16/(b.far-b.near)),le.sunMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Oa=f,Ft=a,Pt=r,ue=o,le.sunDepth.value=R.depthTexture}catch(C){throw se=!0,C}finally{e.setRenderTarget(F),t.overrideMaterial=j,t.background=P}}const Ve=192,it=new ot(new Uint8Array(Ve*Ve*4),Ve,Ve,ha);it.minFilter=it.magFilter=X;it.needsUpdate=!0;const Ir={lampField:{value:it},lampCorner:{value:new at(1e6,1e6)}},Ur={walls:new Map,stale:!1},Wr=`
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
`;async function Vo({source:e,options:t}){return{image:await createImageBitmap(e,t)}}const Yo=3e4;function Qo(e,t=Vo){let a,r=0,o=!1;const n=new Map;function l(){if(!o){o=!0,a==null||a.terminate(),a=void 0;for(const i of n.values())i.retry()}}function s({data:{id:i,image:c,error:f}}){const u=n.get(i);if(!u)return c==null?void 0:c.close();f?u.fail(new Error(f)):u.accept({image:c})}return function(c,f={},{signal:u}={}){return new Promise((d,h)=>{u==null||u.throwIfAborted();const m=++r;let p;function g(){n.delete(m),clearTimeout(p),u==null||u.removeEventListener("abort",F)}function M(v){g(),h(v)}function F(){M(u.reason)}function j({image:v}){if(g(),u!=null&&u.aborted)return v.close();d(v)}const P={id:m,source:c,options:f};function C(){n.delete(m),clearTimeout(p),t(P).then(j,M)}if(u==null||u.addEventListener("abort",F,{once:!0}),o)return C();if(!a)try{a=e(),a.onmessage=s,zt(a,l)}catch{return l(),C()}n.set(m,{accept:j,fail:M,retry:C}),p=setTimeout(l,Yo);try{a.postMessage(P)}catch{C()}})}}const Jo=Qo(()=>new Worker(new URL("/hsl-3d/assets/decode-map.worker-BbJV9yGn.js",import.meta.url),{type:"module"}));async function Ko(e,t,a){const r=await Dt(e,{signal:t});if(!r.ok)throw Error(e+" HTTP "+r.status);const o=await Jo(await r.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",...a&&{resizeWidth:a,resizeHeight:a,resizeQuality:"high"}},{signal:t});return t!=null&&t.aborted&&(o.close(),t.throwIfAborted()),o}const er={value:0},xt={cloudDome:{value:null},domeReady:{value:!1}},tr=`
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
`,ar=`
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
`,bt=4,be={seaIce:Na,waveField:{value:null},ferries:{value:Array.from({length:bt},()=>new ro)},bends:{value:new Float32Array(bt)},speeds:{value:new Float32Array(bt)},boatCount:{value:0}};function Br(e,t,a){let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(be.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),be.bends.value[r]=o.bend||0,be.speeds.value[r]=ma.smoothstep(o.speed||0,.35,5.6),++r===be.ferries.value.length)break}be.boatCount.value=r}const or=`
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
`;async function rr(){try{return await ga(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function _r(e){const t=new ot(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Ye,t.generateMipmaps=!0,t.anisotropy=et()?1:2,t.magFilter=X,t.minFilter=no,t.needsUpdate=!0,be.waveField.value=t,rr().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let r=8125;for(let s=0;s<a.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,a[s]=r>>>24;const o=new ot(a,256,256,ut);o.wrapS=o.wrapT=Ye,o.generateMipmaps=!0,o.magFilter=X,o.minFilter=so,o.needsUpdate=!0;const n=et();Ko(n?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const i=new io(s);i.wrapS=Ye,i.needsUpdate=!0,xt.cloudDome.value=i,xt.domeReady.value=!0}).catch(()=>console.warn("Using a cloudless sky"));const l=new At(new ca(2,2),new lt({depthWrite:!1,uniforms:{daylight:te,waveTime:er,...xt},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying vec3 direction;
      ${ar}
      ${or}
      ${tr}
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
}`}));return l.renderOrder=100,l.frustumCulled=!1,l.userData.first=!0,e.add(l),o}function nr({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:l,apron:s}){const{x:i,z:c,pixelsWide:f,pixelsHigh:u,metresPerPixel:d}=e,h=f*d,m=u*d,p=Pe(i,c);if(Pe(i+h,c+m)!==p)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||Pe(s.x,s.z)!==p||s.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const g=[],M=Math.cos(t),F=Math.sin(t);for(const[v,T,k,S="south"]of n){const x=k.split("/");if(S!=="north"&&S!=="south")throw Error("Invalid stall facing");x.forEach((N,Q)=>{for(let V=0;V<N.length;V++){const we=N[V];if(we===" ")continue;const ge=o[we];if(!ge||!["produce","textiles"].includes(ge.goods))throw Error("Unknown stall design "+we);const Fe=(V-(N.length-1)*.5)*a,Ht=(Q-(x.length-1)*.5)*r,mt=i+v*d+Fe*M+Ht*F,vt=c+T*d+Ht*M-Fe*F;if(!(mt>=i&&mt<i+h&&vt>=c&&vt<c+m))throw Error("Stall outside market crop");const Zt=Q===0&&(x.length>1||S==="north")?-1:1;g.push({x:mt,z:vt,canopy:ge,yaw:t,front:Zt,heading:t+(Zt<0?Math.PI:0)})}})}if(!g.length)throw Error("Empty market");for(const v of l){const[T,k,S,x]=v;if(v.length!==6||!v.every(Number.isFinite)||T===S&&k===x)throw Error("Invalid market lane");if(Pe(T,k)!==p||Pe(S,x)!==p)throw Error("Market lane outside tile")}function j(v,T,k,S,x){const N=x+Math.abs(k),Q=x+Math.abs(S);if(v+N<=i||T+Q<=c||v-N>=i+h||T-Q>=c+m)return!1;const V=x*(Math.abs(k)+Math.abs(S));for(const we of g){const ge=we.x-v,Fe=we.z-T;if(Math.abs(ge)<N&&Math.abs(Fe)<Q&&(!V||Math.abs(ge*S-Fe*k)<V))return!0}return!1}function P(v,T,k=1.92){return j(v,T,0,0,k)}function C({x:v,z:T,dx:k,dz:S,offset:x,length:N}){const Q=k*N/2,V=S*N/2;return j(v+S*x+Q,T-k*x+V,Q,V,2.4)}return{tile:p,frame:{x:i,z:c,width:h,depth:m},apron:s,yaw:t,stalls:g,lanes:l,obstructed:P,crossesStalls:C}}const sr={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Or=nr(sr);export{xr as $,be as A,br as B,ya as C,Et as D,vr as E,yr as F,pr as G,mr as H,vo as I,hr as J,dr as K,Sr as L,Jo as M,uo as N,ba as O,re as P,wr as Q,Ko as R,xo as S,Mr as T,gr as U,Tr as V,Ma as W,bt as X,Eo as Y,Cr as Z,Fr as _,Rr as a,je as a0,bo as a1,$e as a2,zr as a3,fr as a4,Po as a5,_r as a6,Ao as a7,jr as a8,Ar as a9,Br as aa,Dt as b,Pr as c,Lr as d,ar as e,qr as f,Wr as g,kt as h,Er as i,Ir as j,le as k,Fo as l,er as m,Or as n,qo as o,fo as p,Ee as q,Ur as r,Dr as s,or as t,xt as u,sr as v,ga as w,kr as x,zt as y,xa as z};
