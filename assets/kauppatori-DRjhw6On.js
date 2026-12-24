import{b as ae,h as ge,j as Ya,s as H,I as et,i as qt,e as Fe,J as Qa,K as Dt,L as tt,M as Ja,N as eo,O as to,n as ao,P as oo,k as ro,Q as no}from"./three-C8rxYLxJ.js";import{C as jt,ch as so,b as ft,K as X,ai as ua,am as io,aa as fa,an as da,ac as Et,a8 as dt,z as re,Z as at,aT as ha,aN as lo,M as ce,a9 as ot,ct as va,g as ne,au as co,b0 as ma,D as It,ci as ya,ap as pa,cF as wa,az as rt,bc as ht,H as ga,cs as uo,cK as fo,ax as xa,T as Kt,cp as ba,aF as ho,I as zt,a0 as vo,V as mo,L as yo,cS as po}from"./core-ChpSasZx.js";import{w as ze,y as Yt,A as Be,t as q,B as Ae,a as wo,C as O,D,E as Ie,k as Pe}from"./surface-zVOWyB2-.js";import xe from"/hsl-3d/assets/data-2c0e693fcc52f8f7b816fb70.js";import{e as go}from"./coach-BhTswhSt.js";const Ma="/detail-index.pack";function xo(e){return typeof e=="string"&&/^\/(city\/openings|ground)\//.test(e)}function bo(e,t,a=Ma){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const i=await n.json();Object.assign(e,i)}).catch(n=>{throw r=void 0,n}))}}var ca;const We=((ca=xe)==null?void 0:ca[Ma])&&bo(xe,La);function gr(){We==null||We().catch(()=>{})}function za(e){return!xe||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(xe[e]??e.slice(1))}let ka=!0;queueMicrotask(()=>{ka=!1});async function La(e,t){var o,n;ka&&await Promise.resolve(),We&&!xe[e]&&xo(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await We(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=za(e),r=await globalThis.fetch(a,t);return!xe||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const Qt=new WeakSet;let Jt=-1/0;async function Mo(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(Qt.has(t))return!0;n-Jt>6&&t.isReady()&&(Jt=n,t.getUniforms()&&Qt.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function Ue(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>Mo(e,e.properties.get(n).currentProgram)))}class zo extends so{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const _e=new zo;let kt=0;function Ve(){kt++}_e.addEventListener("childadded",Ve);_e.addEventListener("childremoved",Ve);const ko=24;function Lo(){return ae.value?18:34}const Y=new ne;function So(e,t,a,r,o){const n=e.matrixWorld.elements,i=e.projectionMatrix.elements,s=1/i[0],l=1/i[5],c=Math.abs(n[9])+Math.abs(n[1])*s+Math.abs(n[5])*l;Y.subVectors(e.position,t);const u=Math.abs(Y.x*n[0]+Y.y*n[1]+Y.z*n[2]),v=Math.abs(Y.x*n[4]+Y.y*n[5]+Y.z*n[6]),d=Math.abs(Y.x*n[8]+Y.y*n[9]+Y.z*n[10]),f=(e.position.y-150)/c-d;return Math.max(a*(u/s+d),r*(v/l+d))<2*(o-2)*f}function Co(){}function Fo({child:e}){e.updateMatrixWorld(!0),Ve()}function xr(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=Co,e.addEventListener("childadded",Fo),e.addEventListener("childremoved",Ve)}let p;function ea(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?re:at,e.blendDstAlpha=t?at:re}const ta=new jt;function Sa(){const e=new ft(1,1,{depthTexture:new ua(1,1,io),minFilter:X,magFilter:X}),t=new fa;t.setAttribute("position",new da([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Et(t,new dt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new ot},border:{value:0},cubic:{value:!1},toOld:{value:new ce},toNew:{value:new ce},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
vec4 c=cubic?resolveCity(uv):textureLod(image,uv,0.);


vec2 s=2.*inverseSize;
float far=max(z,max(max(textureLod(depths,uv+vec2(s.x,0.),0.).r,textureLod(depths,uv-vec2(s.x,0.),0.).r),
max(textureLod(depths,uv+vec2(0.,s.y),0.).r,textureLod(depths,uv-vec2(0.,s.y),0.).r)));
gl_FragColor=far==1.?whole(c):vec4(c.rgb,1.);
}`,depthFunc:lo,alphaToCoverage:!0,blending:ha,blendSrc:re,blendDst:at,blendSrcAlpha:at,blendDstAlpha:re}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new ce,view:new ce,stamp:-1/0,lens:new co,eye:new ne,orientation:new va,previous:new ce,current:new ce,remaining:0}}async function br(e,t,a,r){p||(p=Sa(),t.add(p.copy)),r!==null&&await Ue(e,[p.copy],a,p.target),r!==void 0&&await Ue(e,[p.copy],a,r)}function Mr(e){p!=null&&p.borrowed&&p.full===e&&(p.version=-1)}function zr(e,t,a,r,o=null,n=!1,i=490){var k;p||(p=Sa(),t.add(p.copy));const{copy:s,target:l,projection:c,view:u}=p,{width:v,height:d}=e.domElement,f=s.material.uniforms,h=!!o&&n,m=o?n?Lo():0:ae.value?0:ko,g=v+2*m,b=d+2*m,F=o?v:g,U=o?d:b,T=p.full===o&&p.day===ae.value&&p.sky===ge()&&p.version===kt&&p.border===m&&l.width===F&&l.height===U&&c.equals(a.projectionMatrix)&&r>=p.stamp,A=T&&u.equals(a.matrixWorldInverse),y=m?p.lens:a;if(m&&!A){y.copy(a,!1);const x=y.projectionMatrix.elements;x[0]*=v/g,x[5]*=d/b,x[8]*=v/g,x[9]*=d/b,y.projectionMatrixInverse.copy(y.projectionMatrix).invert(),p.current.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)}const z=n&&a.position.y>=500&&!((k=a.view)!=null&&k.enabled)&&(!!o||!ae.value),M=z&&T&&!A&&p.remaining>0&&r-p.stamp<37&&Math.abs(p.orientation.dot(a.quaternion))>.99999999&&p.eye.distanceTo(a.position)*d*a.projectionMatrix.elements[5]<(o?2*(m-2):40)*(a.position.y-150)&&So(a,p.eye,v,d,m);if(f.fresh.value=!M,f.border.value=m,f.cubic.value=h&&ae.value,M)p.remaining--,f.toOld.value.multiplyMatrices(p.previous,p.current.invert()),f.toNew.value.copy(f.toOld.value).invert();else if(!A||r-p.stamp>=i){p.borrowed=h,p.border=m,l.setSize(F,U),f.inverseSize.value.set(1/g,1/b),p.remaining=z?2:0,p.eye.copy(a.position),p.orientation.copy(a.quaternion),p.previous.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),p.full=o,p.day=ae.value,p.sky=ge(),p.stamp=r,p.version=kt,c.copy(a.projectionMatrix),u.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||l);const x=e.getClearAlpha();e.getClearColor(ta),e.setClearColor(0,0);try{e.render(_e,y)}finally{e.setClearColor(ta,x)}o&&!h&&(e.setRenderTarget(l),f.image.value=o.texture,f.depths.value=o.depthTexture,s.visible=!0,ea(s.material,!0),e.render(s,a))}catch(x){throw p.version=-1,x}finally{e.setRenderTarget(o),s.visible=!1,ea(s.material,!1),f.image.value=l.texture,f.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}h&&(e.setRenderTarget(l),f.image.value=o.texture,f.depths.value=o.depthTexture,s.material.uniformsNeedUpdate=!0),_e.visible=!1,s.visible=!0;try{return e.render(t,a),h?l:o}finally{_e.visible=!0,s.visible=!1}}function aa(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const To=3e4;async function Ca(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,i;try{return await new Promise((s,l)=>{r&&(i=()=>l(r.reason),r.addEventListener("abort",i,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>s(c),aa(o,l),n=setTimeout(()=>l(Error("Worker job timed out")),To),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(l):t!==void 0&&o.postMessage(t,a)})}finally{i&&r.removeEventListener("abort",i),clearTimeout(n),o.onmessage=null,aa(o,null),o.terminate()}}function Ao(e){const t=globalThis.__hslBoot,a=za(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function Ro(e){const t=await Ao(e);if(t)return t;const a=await La(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Wt(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const Fa=Wt(ze[0],ze[2],ze[1]-ze[0],ze[3]-ze[2]),kr=Wt(-3600,-7800,12e3),Lr=Wt(-2150,-1800,5200);function Ut(e,t=Yt){const a=2**(Yt-t);return{size:q*a,scale:a,west:Math.floor((Ae+e.west/q)/a),north:Math.floor((Be+e.north/q)/a),east:Math.ceil((Ae+e.x(1)/q)/a),south:Math.ceil((Be+e.z(1)/q)/a)}}function Sr(e){const t=Ut(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-Ae,i=r-Be;a.push({key:wo(n,i),u:e.u(n*q),v:e.v(i*q),width:q/e.width,height:q/e.height})}return a}const nt=11,Cr=1024,ye=Ut(Fa,nt),Fr=ye.size,se=ye.scale,Tr={west:(ye.west*se-Ae)*q,east:(ye.east*se-Ae)*q,north:(ye.north*se-Be)*q},Po=Ut(Fa,nt-1);function Ar(e,t,a){const r=e===nt?ye:e===nt-1?Po:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function Ta(){const{west:e,north:t,east:a,south:r}=ye,o=[];for(let n=e;n<a;n++)for(let i=t;i<r;i++){const s=n*se-Ae,l=i*se-Be;o.push({key:n+"-"+i,dx:s,dz:l})}return o}const N=(O.east-O.west)*D+1,Oe=(O.south-O.north)*D+1;function gt(e){const t=new Int8Array(e),a=new Int16Array(Oe*N);let r=0;for(let n=0;n<Oe;n++){let i=0,s=0;for(let l=n*N;l<(n+1)*N;l++){const c=n?a[l-N]:0;let u=t[r++];u===-128&&(u=t[r++]&255|t[r++]<<8),i=a[l]=i+c-s+u,s=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:i}of Ta())o.set(n+","+i,Ra(a,n,i));return{heights:a,regions:o}}const Aa=D*se/4;function Ra(e,t,a,r){const o=Aa+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const i=(t-O.west)*D,s=(a-O.north)*D,l=new Int16Array(o+1);l.fill(32767);for(let c=-1;c<o;c++){const u=s+c*4,v=Math.max(u,0),d=Math.min(Oe-1,u+4);let f=32767;for(let h=-1;h<o;h++){const m=i+h*4,g=Math.max(m,0),b=Math.min(N-1,m+4);let F=32767;for(let T=v;T<=d;T++){if(r){for(let y=g;y<=b;y++)F=Math.min(F,_t(r,y,T));continue}const A=T*N+b;for(let y=T*N+g;y<=A;y++)F=Math.min(F,e[y])}const U=Math.min(l[h+1],F);l[h+1]=F,h>=0&&c>=0&&(n[c*o+h]=Math.min(U,f)*.1-2),f=U}}return n}const qo=Math.ceil(N/8);function _t(e,t,a){const r=(a>>3)*qo+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const Le=4,$=Le*D+4,C=$*2+1;(-O.north*D-$)*N+-O.west*D-$;const Ee=2,he=(Le-Ee)*D,Se=C-he,Do=[[he,he,Se,Se]],jo=[[0,0,C,he],[0,he,he,Se],[Se,he,C,Se],[0,Se,C,C]];function Pa(e,t,a=new Int16Array(C*C)){const r=new Int8Array(e);let o=0;for(const[n,i,s,l]of t)for(let c=i;c<l;c++){let u=0,v=0;for(let d=c*C+n,f=c*C+s;d<f;d++){const h=c>i?a[d-C]:0;let m=r[o++];m===-128&&(m=r[o++]&255|r[o++]<<8),u=a[d]=m+u+h-v,v=h}}if(o!==r.length)throw Error("Invalid centre grid");return a}function Eo(e){const t=new Map,a=Aa+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of Ta()){if(o>=Le||o+se<=-Le||n>=Le||n+se<=-Le){t.set(o+","+n,r);continue}const i=r.slice();t.set(o+","+n,i);for(let s=0;s<a;s++){const l=n*D+s*4;if(!(Math.abs(l)>$-4))for(let c=0;c<a;c++){const u=o*D+c*4;if(Math.abs(u)>$-4)continue;let v=32767;for(let d=-4;d<=4;d++){const f=($+l+d)*C+$+u;for(let h=f-4;h<=f+4;h++)v=Math.min(v,e[h])}i[s*a+c]=v*.1-2}}}return t}let Ce;async function Io(e){if(typeof Worker>"u")return gt(e);try{return await Ca(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?gt(e):gt(await $t())}}let Z,te,Wo,pe=N,$e=Oe,Ge=-O.west*D,vt=-O.north*D;async function $t(e="/terrain.bin"){return Ro(e)}let _=!1,He=!1,Je,xt,Ze=0;async function st(e){const t=await $t(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(Z=Pa(t,Do),_=He=!0):({heights:Z,blocks:te,regions:Ce}=await Io(t),_=He=!1),pe=_?C:N,$e=_?C:Oe,Ge=_?$:-O.west*D,vt=_?$:-O.north*D}async function qa(){const e=await $t("/surround.bin");Pa(e,jo,Z),Ce=void 0,He=!1,performance.mark("hsl-surround")}async function Uo(){await $o(),He&&(Je??(Je=qa().catch(async()=>{try{await st()}finally{Je=void 0}})),await Je)}function oa(e,t,a=!1){return He?(!Je&&performance.now()>=Ze&&Uo().catch(()=>{Ze=performance.now()+5e3}),e>=-Ee&&e<Ee&&t>=-Ee&&t<Ee):!_||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!xt&&performance.now()>=Ze&&(xt=st().catch(r=>{xt=null,Ze=performance.now()+5e3,console.warn("Regional terrain unavailable",r)})),!1)}function Rr(){return _}async function _o(){var e,t;if((e=xe)!=null&&e["/centre.bin"])try{await st("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await qa();return}catch(a){console.warn("Loading full terrain",a)}return st()}function $o(){return Wo??(Wo=_o().catch(e=>{console.warn("Terrain unavailable",e)}))}function J(e,t){return(te?_t(te,e,t):Z[t*pe+e])*.1}function Lt(e,t){if(!Z&&!te)return 0;const a=e/Ie,r=t/Ie,o=Math.floor(a),n=Math.floor(r),i=a-o,s=r-n,l=o+Ge,c=n+vt;if(_&&(l<0||c<0||l>=pe||c>=$e))return 0;const u=Math.max(0,Math.min(pe-1,l)),v=Math.max(0,Math.min($e-1,c));if(i===0&&s===0)return J(u,v);const d=l<0||l>=pe-1?u:u+1,f=c<0||c>=$e-1?v:v+1,h=J(d,v),m=J(u,f);if(i+s<=1){const b=J(u,v);return b+(h-b)*i+(m-b)*s}const g=J(d,f);return g+(m-g)*(1-i)+(h-g)*(1-s)}let St;const Pr=e=>{St=e};function Bo(e,t,a,r,o){const n=Lt(e,t);return St?St(e,t,n,a,r,o):n}let Da,ja;const Oo=(e,t)=>Bo(e,t,Da,ja,4);function qr(e,t){return Da=e,ja=t,Oo}function Dr(){if(_)return Z.slice();const e=new Int16Array(C*C);if(!Z&&!te)return e;for(let t=0;t<C;t++){const a=vt-$+t;if(te)for(let r=0;r<C;r++)e[t*C+r]=_t(te,Ge-$+r,a);else{const r=a*pe+Ge-$;e.set(Z.subarray(r,r+C),t*C)}}return e}function jr(e,t){return _&&(Ce??(Ce=Eo(Z))),(Ce==null?void 0:Ce.get(e+","+t))??Ra(_?null:Z,e,t,te)}function qe(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function Er(e,t,a){const r=e/Ie,o=t/Ie,n=Math.floor(r),i=Math.floor(o),s=r-n,l=o-i,c=.5/Ie,u=n+Ge,v=i+vt;if(!Z&&!te||u<0||v<0||u>=pe-1||v>=$e-1||s<=c||s>=1-c||l<=c||l>=1-c)return!1;const d=J(u,v),f=J(u+1,v),h=J(u,v+1),m=J(u+1,v+1);return a[0]=qe(d,f,h,m,s,l),a[1]=qe(d,f,h,m,s+c,l)-qe(d,f,h,m,s-c,l),a[2]=qe(d,f,h,m,s,l+c)-qe(d,f,h,m,s,l-c),!0}const Ir=Object.freeze({width:1024,height:512,spray:256,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Go=19,Ea=3,Ia={value:[0,1,0]},mt=new ma(1,1);mt.deleteAttribute("uv");mt.deleteAttribute("normal");const Wa=new dt({uniforms:{season:Ya,crownRay:Ia},depthTest:!1,depthWrite:!1,transparent:!0,side:It,blending:ha,blendSrc:re,blendDst:re,blendSrcAlpha:re,blendDstAlpha:re,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Go}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Ho(){const e=new ya(mt,Wa,1);return e.setColorAt(0,new jt),e.frustumCulled=!1,e}function Wr(e){const t=new ya(mt,Wa,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(Ea),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const V=65;let I=et[0],it=2048,ve=512;const B=new pa(-1,1,-1,1,1,600);B.layers.set(1);B.up.set(0,0,-1);const ue=B.clone();ue.layers.set(Ea);const Bt=new wa({side:It});Bt.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const De=e=>new ft(it,it,{format:ht,type:ga,minFilter:X,magFilter:X,depthBuffer:!1,...e}),Ua=new fa;Ua.setAttribute("position",new da([-1,-1,0,3,-1,0,-1,3,0],3));const No="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function yt(e,t){const a=new Et(Ua,new dt({vertexShader:No,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Ne=new rt(new Uint16Array(V*V),V,V,ht,ga);Ne.minFilter=Ne.magFilter=X;const S={city:{value:null},shade:{value:null},ground:{value:Ne},leap:{value:new ne},level:{value:0},base:{value:0},metre:{value:1/I},ray:{value:H.sunRay.value},power:{value:new ne},air:{value:new ne}},Ot=yt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:S.shade,leap:S.leap}),Gt=yt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(V-1)/V}+${.5/V},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${Qa}.,floorY+1.2);
float own=roof(at);
if(level>${Dt-1.5}){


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
}`,S),_a=e=>yt(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:S.shade,metre:S.metre}),Ht=_a("min"),Nt=_a("max"),ie=new uo,Vt=yt(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:S.shade}),$a=Ho();let w,Ba,Oa,Ct=!0,Ga=0,R=0,E=0,W,lt=-1,je,Xe;function Ha(){Ct=!0,Ga=performance.now()}function Na(e){qt()&&(it=1024,ve=256);const t=()=>new ft(ve*tt,ve*Dt/tt,{depthBuffer:!1,minFilter:X,magFilter:X});w={city:De({depthBuffer:!0,minFilter:Kt,magFilter:Kt}),shades:[De(),De()],houses:De(),shown:De({format:xa}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Fe.cityFrame.value.w=0,R=E=0,lt=-1,me=void 0,Ha()}),Ba=Ue(e,[Ot,Ht,Nt],ie,w.shades[0]).then(()=>Ue(e,[Gt],ie,w.glow[0])).then(()=>Ue(e,[Vt,$a],ie,w.shown)).then(()=>{Oa=!0})}function Ur(e){return w||Na(e),{linked:Ba,camera:ie,casters:{material:Bt,camera:B,target:w.city},draws:[[Ot,w.houses],[Ht,w.houses],[Nt,w.houses],[Gt,w.glow[0]],[Vt,w.shown],[$a,w.shown]]}}let ee,G,me;const bt=(e,t)=>e.every((a,r)=>a===t[r]);function _r(e,t=2500){return G==null||G(),ee=e,new Promise(a=>{const r=setTimeout(()=>G==null?void 0:G(),t);G=()=>{clearTimeout(r),ee=G=void 0,a()}})}const Vo=()=>me&&H.dayMix.value===1&&bt(me.ray,H.sunRay.value)&&bt(me.sun,H.sunLight.value)&&bt(me.air,H.skyLight.value),Te=4;function Zo(e,t=I){const a=e%Te,r=Math.floor(e/Te),o=t/Te,n=a*o-t/2,i=t/2-r*o;return{column:a,row:r,left:n,right:n+o,bottom:i,top:i-o}}function Xo(e,t){const a=Math.floor(Lt(e,t)/5)*5-5;W={x:e-I/2,z:t-I/2,size:I,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<V;r++)for(let n=0;n<V;n++,o++)Ne.image.data[o]=fo.toHalfFloat(Lt(W.x+n*I/(V-1),W.z+r*I/(V-1)));Ne.needsUpdate=!0,B.position.set(e,400,t),B.lookAt(e,0,t),B.updateMatrixWorld(),S.metre.value=1/I}function Ko(e,t,a){const{column:r,row:o,left:n,right:i,bottom:s,top:l}=Zo(a),c=it/Te;Object.assign(B,{left:n,right:i,bottom:s,top:l}),B.updateProjectionMatrix();const{overrideMaterial:u,background:v}=t,d=e.getClearColor(new jt),f=e.getClearAlpha();t.overrideMaterial=Bt,t.background=null,e.setClearColor(0,1),w.city.viewport.set(r*c,o*c,c,c),w.city.scissor.copy(w.city.viewport),w.city.scissorTest=!0,e.setRenderTarget(w.city);try{e.render(t,B)}finally{e.setClearColor(d,f),Object.assign(t,{overrideMaterial:u,background:v})}}function Yo(e){for(const[t,a,r]of[[Ht,w.city,w.shades[0]],[Nt,w.shades[0],w.houses]]){const o=S.shade.value;S.shade.value=a.texture,e.setRenderTarget(r),e.render(t,ie),S.shade.value=o}}function Qo(){lt=ee?-1:ge(),me=ee;const e=ee??{ray:H.sunRay.value,sun:H.sunLight.value,air:H.skyLight.value};S.ray.value=[...e.ray],S.city.value=w.houses.texture,S.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),S.air.value.set(...e.air).multiplyScalar(.34),S.base.value=W.base}function Jo(e){const[t,a,r]=S.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,i=W.size/et[0],s=Math.min(11,Math.ceil(Math.log2(90/n/i)));let l=E?S.shade.value:w.houses.texture;const[c,u]=w.shades;for(const v=Math.min(s,E+2);E<v;E++){const d=E,f=s-1-d&1?c:u,h=i*2**d;S.shade.value=l,S.leap.value.set(t/o*h/W.size,r/o*h/W.size,h*n),e.setRenderTarget(f),e.render(Ot,ie),l=f.texture}return S.shade.value=l,E<s?!1:(E=0,!0)}function er(e,t){const{autoClear:a}=e,{background:r}=t,{size:o}=W;Object.assign(ue,{left:-o/2,right:o/2,bottom:o/2,top:-o/2}),ue.position.copy(B.position),ue.quaternion.copy(B.quaternion),ue.updateMatrixWorld(),ue.updateProjectionMatrix(),Ia.value=S.ray.value,e.setRenderTarget(w.shown),e.render(Vt,ie),e.autoClear=!1,t.background=null;try{e.render(t,ue)}finally{e.autoClear=a,t.background=r}}function Ft(e){const t=[900,2e3];let a=et.indexOf(I);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return et[a]}function ra(e,t,a){const r=e-t,o=Math.abs(r)<1.5*a?.75*r:0;return Math.round((e+o)/a*4)*a/4}function $r(e,t,a,r,o,n){R&&Ft(o)!==I&&(R=E=0);for(let i=0;i<3;i++)if(ar(e,t,a,r,o,n),!R||!Fe.cityFrame.value.w||Fe.cityFrame.value.w===1/I)return}function tr(e,t,a){const r=a/2/q,o=e/q,n=t/q;return oa(o-r,n-r)&&oa(o+r,n+r)}function ar(e,t,a,r,o,n){if(!H.dayMix.value&&!ee||!R&&!tr(a,r,Ft(o))||(w||Na(e),!Oa))return;const i=e.getRenderTarget();if(!R){const s=Ft(o),l=s/16,c=je===void 0||s!==I||Math.max(Math.abs(a-je),Math.abs(r-Xe))>l,u=performance.now()-Ga>(W?400:0);if(n&&W&&s===I)return;if(Ct&&u||c)c&&(je=ra(a,je,l),Xe=ra(r,Xe,l),I=s),Ct=!1,R=1;else if(ee?me!==ee:lt!==ge()){if(!ee&&Vo())return void(lt=ge());R=2}else return void(G==null?void 0:G())}if(R===1)E||Xo(je,Xe),Ko(e,t,E),++E===Te*Te&&(E=0,Yo(e),R=2);else if(R===2)E||Qo(),Jo(e)&&(R=3);else{const s=R-3,l=w.glow[1];S.level.value=s;const c=s%tt,u=Math.floor(s/tt);l.viewport.set(c*ve,u*ve,ve,ve),e.setRenderTarget(l);const v=e.autoClear;e.autoClear=!1,e.render(Gt,ie),e.autoClear=v,++R===3+Dt&&(R=0,w.glow.reverse(),Fe.cityGlow.value=l.texture,er(e,t),Fe.cityShade.value=w.shown.texture,Fe.cityFrame.value.set(W.x,W.z,W.base,1/W.size),Ve())}e.setRenderTarget(i)}const or=3,rr=3,we=or*rr,ct={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(we*4)},castBody:{value:new Float32Array(we*4)},castRoof:{value:new Float32Array(we*4)}},nr=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${we}],castBody[${we}],castRoof[${we}];



float coachSun(vec3 p){
float lit=1.;
for(int i=0;i<castCount;i++){
vec4 at=castPose[i],roof=castRoof[i];
vec2 d=p.xz-at.xy;

if(abs(d.x*sunRay.z-d.y*sunRay.x)>roof.y||dot(d,sunRay.xz)>roof.y)continue;
vec4 body=castBody[i];
mat2 frame=mat2(at.z,at.w,-at.w,at.z);
vec2 q=frame*d,s=frame*sunRay.xz;
float h=p.y-body.z+q.y*body.w;

if(h>roof.x||h>.12&&abs(q.x)<body.x+.12&&abs(q.y)<body.y+.12)continue;
vec3 ray=vec3(s.x,max(.03,sunRay.y),s.y)+1e-5;
vec3 mid=-vec3(q.x,h-.5*roof.x+.25,q.y)/ray;
vec3 half_=abs(vec3(body.x-.1,.5*roof.x+.25,body.y-.1)/ray);
vec3 a=mid-half_,b=mid+half_;
float near=max(0.,max(a.x,max(a.y,a.z))),path=min(b.x,min(b.y,b.z))-near;
if(path<=0.)continue;

float pane=h+ray.y*mid.x;
float glass=smoothstep(1.3,1.5,pane)*(1.-smoothstep(2.45,2.65,pane));

lit*=1.-roof.z*(1.-.26*glass)*smoothstep(0.,.08+.04*near,path);
}
return lit;
}`;function Br(){ct.castCount.value=0,ct.castTop.value=-1e4}const na=3.27;function Or({x:e,z:t,yaw:a,level:r,slope:o,hinges:n,layout:i,strength:s}){if(s<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:v,castRoof:d}=ct,f=i.length/2,h=Math.tan(o),m=i.rail;c.value=Math.max(c.value,r+na+f*Math.abs(h));const g=m?[-f,m.front.pivot,m.rear.pivot,f]:[-f,f];for(let b=1;b<g.length&&l.value<we;b++){const F=(g[b-1]+g[b])/2,U=(g[b]-g[b-1])/2,T=go(m,F),A=T&&(n==null?void 0:n[T.lane])||0,y=(T==null?void 0:T.pivot)??0,z=Math.sin(A)*(F-y),M=Math.cos(A)*(F-y)+y,k=Math.cos(a),x=Math.sin(a),j=4*l.value++;u.value.set([e+k*z+x*M,t-x*z+k*M,Math.cos(a+A),Math.sin(a+A)],j),v.value.set([i.width/2,U,r-M*h,h],j),d.value.set([na,Math.hypot(i.width/2,U),s,0],j)}}const L=new pa(-1,1,1,-1,.5,2400),Tt=new ne,Va=new va;L.layers.set(1);let sa;function sr(){if(sa===ge())return;sa=ge();const[e,t,a]=H.sunRay.value;Tt.set(e,Math.max(t,.05),a).normalize(),L.position.copy(Tt),L.lookAt(0,0,0),Va.copy(L.quaternion).invert(),le=!0}const Za=new wa({side:It,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),fe={sunScroll:{value:new ot},sunDepth:{value:null},sunMatrix:{value:new ce},sunParams:{value:new ne(0,0,0)},sunSoft:{value:new ot},...ct},Gr=`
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
${nr}
float sunVisibility(vec3 p,vec3 normal,float outside){
float visible=sunPastHouses(p,normal,outside);
if(p.y<castTop&&visible>0.)visible*=coachSun(p);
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
`;function ir(e,t,a,r,o){const n=e>0?8-e:0,i=t>0?8-t:0;e&&ia(n,0,Math.abs(e),8,a,r,o),t&&ia(Math.max(0,-e),i,8-Math.abs(e),Math.abs(t),a,r,o)}function ia(e,t,a,r,o,n,i){for(let s=t;s<t+r;){const l=s+n&7,c=Math.min(8-l,t+r-s);for(let u=e;u<e+a;){const v=u+o&7,d=Math.min(8-v,e+a-u);i(u,s,v,l,d,c),u+=d}s+=c}}let Ke,Ye,la,At=850,Xa=!1;function Ka(){const e=qt()?1024:2048,t=new ua(e,e,ho);return t.wrapS=t.wrapT=zt,t.compareFunction=vo,t.magFilter=t.minFilter=X,new ft(e,e,{format:ht,depthTexture:t})}const Hr=()=>({material:Za,camera:L,target:P??Ka()});let P,le=!0,Rt,Pt,de;const oe=new ne;function Nr(e=!1){e||Ha(),le=!0}function Vr(e,t,a,r,o,n=!1){const i=fe.sunParams.value,s=Ja(),l=ae.value&&H.sunLight.value[0]>0;if(i.z=l?1-ba.smoothstep(o,s?850:1900,s?1550:3e3):0,!i.z)return;sr();const c=Xa&&o<At;if(n&&P&&de&&!c&&!le)return;P||(P=Ka(),P.width===1024&&(At=1300),i.x=1/P.width,e.domElement.addEventListener("webglcontextrestored",()=>{le=!0}));const u=o<86||de===160&&o<116,v=o>440||de===1024&&o>=300,d=!s&&P.width>=2048&&o>(de===2048?620:760),f=u?160:d?2048:v?1024:448,h=f/8;oe.set(a,18,r).applyQuaternion(Va);const m=Math.round(oe.x/h)*h,g=Math.round(oe.y/h)*h;!le&&!c&&Rt===m&&Pt===g&&de===f||lr(e,t,m,g,f,o)}function lr(e,t,a,r,o,n){const i=fe.sunParams.value,s=o/8,l=(a-Rt)/s,c=(r-Pt)/s,u=!le&&o===de&&o>=1024&&Math.abs(a-Ke)<=o&&Math.abs(r-Ye)<=o&&n>=At&&Math.abs(oe.z-la)<400&&Math.abs(l)+Math.abs(c)===1;u||(Ke=a,Ye=r,la=oe.z,L.far=o>1024?6400:2400,oe.set(a,r,oe.z).applyQuaternion(L.quaternion),L.position.copy(oe).addScaledVector(Tt,L.far/2),L.updateMatrixWorld());const v=(a-Ke)/s&7,d=(r-Ye)/s&7,f=a-Ke-o/2,h=r-Ye-o/2,m=P.width/8;function g(A,y,z,M){L.left=f+A*s,L.bottom=h+y*s,L.right=L.left+z*s,L.top=L.bottom+M*s,L.updateProjectionMatrix()}function b(A,y,z,M,k,x){g(A,y,k,x),P.viewport.set(z*m,M*m,k*m,x*m),P.scissor.copy(P.viewport),P.scissorTest=u,e.setRenderTarget(P),e.render(t,L)}le=!1;const F=e.getRenderTarget(),U=t.overrideMaterial,T=t.background;try{t.background=null,t.overrideMaterial=Za,u?ir(l,c,v,d,b):b(0,0,0,0,8,8),g(0,0,8,8),fe.sunScroll.value.set(v/8,d/8),i.y=o/P.width*1.35,o>448||eo("soft")?fe.sunSoft.value.set(0,0):fe.sunSoft.value.set(.42/o,16/(L.far-L.near)),fe.sunMatrix.value.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Xa=u,Rt=a,Pt=r,de=o,fe.sunDepth.value=P.depthTexture}catch(A){throw le=!0,A}finally{e.setRenderTarget(F),t.overrideMaterial=U,t.background=T}}const cr=`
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
float taken=sunHit*(1.-cloudSun(p));
sunHit-=taken;


float lit=smoothstep(0.,.58,sunHit*(1.-weatherAir.x));
vec3 shade=mix(vec3(1.02,.99,.96),vec3(1.30,1.20,1.05),weatherAir.x);
vec3 grade=relight(city)*mix(mix(shade,vec3(1.32,1.235,1.10),lit),vec3(1.),selfLit);

grade*=mix(1.20,1.,smoothstep(.05,.45,sunRay.y));


grade*=1.+smoothstep(.2,.7,taken)*(1.-weatherAir.x)*vec3(.26,.14,0.);
return grade*vec3(1.02,1.,.968);
}
${to}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,Mt=4,ke={seaIce:no,waveField:{value:null},ferries:{value:Array.from({length:Mt},()=>new mo)},bends:{value:new Float32Array(Mt)},speeds:{value:new Float32Array(Mt)},boatCount:{value:0}};function Zr(e,t,a){let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(ke.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),ke.bends.value[r]=o.bend||0,ke.speeds.value[r]=ba.smoothstep(o.speed||0,.35,5.6),++r===ke.ferries.value.length)break}ke.boatCount.value=r}const ur=`
uniform vec3 skyFire;
${ao}
vec3 clearSky(vec3 ray){
vec3 horizon=horizonColor(ray);
float height=clamp(ray.y,0.,1.);
if(!daylight){
vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,height));
float moon=max(0.,moonRay.y)*(.5-.5*dot(moonRay,sunRay));
return mix(horizon,clear+vec3(.020,.034,.060)*moon,smoothstep(.002,.145,height));
}
float glow=max(0.,dot(ray,sunRay));
float high=min(1.,2.*(skyParams.x+skyParams.y));
vec3 clear=mix(horizon,skyZenith,smoothstep(0.,mix(.34,.62,high),height));

vec3 noon=mix(mix(horizon,vec3(.475,.60,.79),smoothstep(0.,.17,height)),vec3(.21,.375,.655),smoothstep(.08,.80,height));
clear=mix(clear,noon+vec3(.10,.09,.07)*glow*glow*(1.-height),skyParams.x);
if(skyParams.x<1.){
float facing=max(0.,.5+.5*dot(normalize(ray.xz+.0001),sunSide)),band=exp(-pow((height-.17)*8.,2.));
vec3 late=band*mix(vec3(.15,.035,.05)*skyParams.y,vec3(-.02,.10,.055)*(1.-high),facing*facing);
late+=(skyGlow-clear)*skyParams.y*.55*pow(facing,3.)*exp(-height*4.6);
clear+=late*(1.-skyParams.x);
}
clear+=(vec3(.2,.13,.07)*pow(glow,20.)+vec3(.2,.17,.12)*pow(glow,240.))*(.25+.75*min(1.,sunLight.r));
return mix(horizon,clear,smoothstep(.0,.05,height));
}
vec3 clouded(vec3 clear,vec3 ray,vec4 cloud){
vec3 horizon=horizonColor(ray),color;
float mist=mistAt(ray);
if(cloud.a<=0.)return mix(clear,horizon,mist);
if(daylight){
float toward=max(0.,dot(ray,sunRay)),thin=1.-cloud.a;
float sun=cloud.r*(.86+.5*pow(toward,6.)+1.6*thin*pow(toward,24.));
vec3 above=mix(skyZenith,skyAway,.70);
above=mix(vec3(dot(above,vec3(.3,.55,.15))),above,.48);

vec3 back=skyFire*vec3(.27,.29,.35)*skyParams.x*(1.-.75*weatherAir.x);
color=skyFire*sun*vec3(.635,.62,.60)+above*(.88+.38*weatherAir.x)*(cloud.g+.26*cloud.b)+back*cloud.b;
}else{

cloud*=.25+.75*cloud.a;
float city=.5-.5*ray.z,toward=max(0.,dot(ray,moonRay));
float moon=smoothstep(-.03,.12,moonRay.y)*(.5-.5*dot(moonRay,sunRay));
color=mix(vec3(.125,.125,.165),vec3(.265,.200,.170),city)*(1.+.75*weatherAir.x)*(.42*cloud.g+.62*cloud.b);
color+=vec3(.30,.34,.42)*moon*cloud.r*(.45+.6*pow(toward,6.)+2.*(1.-cloud.a)*pow(toward,30.));
}
float far=exp(-(.07+.04*weatherAir.x)*length(cloudPlace(ray)));
color=mix(horizon*cloud.a,color,far);
return mix(horizon,clear*(1.-cloud.a)+color,smoothstep(.0,.05,ray.y)*(1.-mist));
}
vec3 photographedSky(vec3 ray,float lod){
return clouded(clearSky(ray),ray,cloudsAt(ray,lod));
}
`;async function fr(){try{return await Ca(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Xr(e){const t=new rt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=zt,t.generateMipmaps=!0,t.anisotropy=qt()?1:2,t.magFilter=X,t.minFilter=yo,t.needsUpdate=!0,ke.waveField.value=t,fr().then(i=>{if(i.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:i,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(i=>console.warn("Using calm water",i));const a=new Uint8Array(256*256);let r=8125;for(let i=0;i<a.length;i++)r=Math.imul(r,1664525)+1013904223>>>0,a[i]=r>>>24;const o=new rt(a,256,256,ht);o.wrapS=o.wrapT=zt,o.generateMipmaps=!0,o.magFilter=X,o.minFilter=po,o.needsUpdate=!0;const n=new Et(new ma(2,2),new dt({depthWrite:!1,uniforms:{daylight:ae,grain:{value:o},...ro},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
#define SKY_BLEND
uniform sampler2D grain;
uniform vec2 cloudWind;
varying vec3 direction;
      ${cr}
      ${ur}
      ${oo}
void main(){
vec3 ray=normalize(direction);


vec2 place=cloudPlace(ray),at=(place+cloudWind)*.21;
vec2 fray=.62*(texture(grain,at).r*vec2(1.,0.)+texture(grain,at.yx+.37).r*vec2(0.,1.));
at=mat2(1.9,1.7,-1.7,1.9)*at;
fray+=.38*(texture(grain,at).r*vec2(1.,0.)+texture(grain,at.yx+.71).r*vec2(0.,1.));
fray=(fray-.5)*.004*min(1.,2.6/length(place));
vec4 cloud=cloudsAt(normalize(ray+vec3(-ray.z,0.,ray.x)*fray.x+vec3(0.,fray.y,0.)),0.);
vec3 clear=clearSky(ray);
float disc=daylight?smoothstep(.99994,.99998,dot(ray,sunRay))*min(1.,sunLight.r):0.;
clear=mix(nightLights(ray,clear),vec3(1.,.97,.86),disc);
gl_FragColor=vec4(clouded(clear,ray,cloud),1.);
}`}));return n.renderOrder=100,n.frustumCulled=!1,n.userData.first=!0,e.add(n),o}const Qe=192,ut=new rt(new Uint8Array(Qe*Qe*4),Qe,Qe,xa);ut.minFilter=ut.magFilter=X;ut.needsUpdate=!0;const Kr={lampField:{value:ut},lampCorner:{value:new ot(1e6,1e6)}},Yr={points:null,count:0},Qr={walls:new Map,stale:!1},Jr=`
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
`;function dr({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:i,apron:s}){const{x:l,z:c,pixelsWide:u,pixelsHigh:v,metresPerPixel:d}=e,f=u*d,h=v*d,m=Pe(l,c);if(Pe(l+f,c+h)!==m)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||Pe(s.x,s.z)!==m||s.patches.some(y=>y.length!==4||!y.every(Number.isFinite)||!(y[2]>0&&y[3]>0)))throw Error("Invalid market apron");const g=[],b=Math.cos(t),F=Math.sin(t);for(const[y,z,M,k="south"]of n){const x=M.split("/");if(k!=="north"&&k!=="south")throw Error("Invalid stall facing");x.forEach((j,Q)=>{for(let K=0;K<j.length;K++){const be=j[K];if(be===" ")continue;const Me=o[be];if(!Me||!["produce","textiles"].includes(Me.goods))throw Error("Unknown stall design "+be);const Re=(K-(j.length-1)*.5)*a,Zt=(Q-(x.length-1)*.5)*r,pt=l+y*d+Re*b+Zt*F,wt=c+z*d+Zt*b-Re*F;if(!(pt>=l&&pt<l+f&&wt>=c&&wt<c+h))throw Error("Stall outside market crop");const Xt=Q===0&&(x.length>1||k==="north")?-1:1;g.push({x:pt,z:wt,canopy:Me,yaw:t,front:Xt,heading:t+(Xt<0?Math.PI:0)})}})}if(!g.length)throw Error("Empty market");for(const y of i){const[z,M,k,x]=y;if(y.length!==6||!y.every(Number.isFinite)||z===k&&M===x)throw Error("Invalid market lane");if(Pe(z,M)!==m||Pe(k,x)!==m)throw Error("Market lane outside tile")}function U(y,z,M,k,x){const j=x+Math.abs(M),Q=x+Math.abs(k);if(y+j<=l||z+Q<=c||y-j>=l+f||z-Q>=c+h)return!1;const K=x*(Math.abs(M)+Math.abs(k));for(const be of g){const Me=be.x-y,Re=be.z-z;if(Math.abs(Me)<j&&Math.abs(Re)<Q&&(!K||Math.abs(Me*k-Re*M)<K))return!0}return!1}function T(y,z,M=1.92){return U(y,z,0,0,M)}function A({x:y,z,dx:M,dz:k,offset:x,length:j}){const Q=M*j/2,K=k*j/2;return U(y+k*x+Q,z-M*x+K,Q,K,2.4)}return{tile:m,frame:{x:l,z:c,width:f,depth:h},apron:s,yaw:t,stalls:g,lanes:i,obstructed:T,crossesStalls:A}}const hr={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},en=dr(hr);export{Tr as $,ke as A,Wt as B,Ar as C,za as D,kr as E,Lr as F,Sr as G,zr as H,Lo as I,Mr as J,br as K,Br as L,Or as M,bo as N,Ta as O,se as P,Cr as Q,Ao as R,Rr as S,Fr as T,jr as U,Aa as V,Er as W,Mt as X,Ir as Y,Go as Z,Wr as _,_r as a,Ro as a0,Ve as a1,oa as a2,Pr as a3,xr as a4,gr as a5,Xr as a6,$o as a7,Vr as a8,$r as a9,Zr as aa,La as b,Ur as c,Dr as d,cr as e,Gr as f,Jr as g,Lt as h,Nr as i,Kr as j,fe as k,Uo as l,en as m,Bo as n,Ue as o,Mo as p,Yr as q,Qr as r,Hr as s,ur as t,hr as u,qr as v,Ca as w,aa as x,Fa as y,_e as z};
