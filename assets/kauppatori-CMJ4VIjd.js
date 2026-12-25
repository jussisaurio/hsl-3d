import{b as ne,i as Me,k as io,s as N,L as ot,j as Ut,e as Re,M as co,N as rt,O as nt,P as lo,Q as uo,R as fo,p as ho,T as vo,n as mo,V as po}from"./three-BqYlIVtz.js";import{C as Ot,ck as yo,b as pt,K as Q,ai as wa,am as wo,aa as ga,an as xa,ac as Bt,a8 as yt,z as ie,Z as st,aT as ba,aN as go,M as de,a9 as it,ct as Ma,g as ce,au as xo,b0 as za,D as _t,cl as ka,ap as Sa,cF as La,az as ct,bc as wt,H as Ta,cs as bo,cP as Mo,ax as Ca,T as ra,cf as Fa,aF as zo,I as Ft,a0 as ko,V as So,L as Lo,cQ as To}from"./core-DPoXBQoV.js";import ze from"/hsl-3d/assets/data-b6466c9fd338a94e397331bb.js";import{e as Co}from"./coach-BhTswhSt.js";const Fo=14,Ao=9327,Po=4742,Ro=1216,qo=16,jo=2,Do={west:-4,east:4,north:-3,south:4},Io={west:-23,east:17,north:-22,south:10},Ht={zoom:Fo,originX:Ao,originZ:Po,tileSize:Ro,terrainStep:qo,roofStep:jo,bundledBounds:Do,bounds:Io},{zoom:At,originX:J,originZ:re,tileSize:g,terrainStep:R,roofStep:Ur}=Ht,Or=Object.freeze(Ht.bundledBounds),Br=g/2,j=Object.freeze(Ht.bounds),Le=Object.freeze([j.west*g,j.east*g,j.north*g,j.south*g]),Ge=2**At,gt=Ge/2,Eo=e=>(e/360*Ge+gt-J)*g,Wo=e=>(gt*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-re)*g,$o=e=>Math.atan(Math.sinh(Math.PI*(1-(re+e/g)/gt)))*180/Math.PI,Uo=e=>(e/g+J-gt)*360/Ge;function _r(e,t){return[Eo(t),Wo(e)]}function Hr(e,t){return[$o(t),Uo(e)]}function Gt(e,t){return J+e+"-"+(re+t)}function De(e,t){return Gt(Math.floor(e/g),Math.floor(t/g))}const Gr=Gt(0,0);function Nr(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const a=Number(t[1]),r=Number(t[2]);if(a>=Ge||r>=Ge)throw new RangeError("Tile outside grid "+e);return[a-J,r-re]}const Aa="/detail-index.pack";function Oo(e){return typeof e=="string"&&/^\/(city\/openings|ground)\//.test(e)}function Bo(e,t,a=Aa){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const s=await n.json();Object.assign(e,s)}).catch(n=>{throw r=void 0,n}))}}var ya;const Oe=((ya=ze)==null?void 0:ya[Aa])&&Bo(ze,qa);function Vr(){Oe==null||Oe().catch(()=>{})}function Pa(e){return!ze||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(ze[e]??e.slice(1))}let Ra=!0;queueMicrotask(()=>{Ra=!1});async function qa(e,t){var o,n;Ra&&await Promise.resolve(),Oe&&!ze[e]&&Oo(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await Oe(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=Pa(e),r=await globalThis.fetch(a,t);return!ze||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const na=new WeakSet;let sa=-1/0;async function _o(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(na.has(t))return!0;n-sa>6&&t.isReady()&&(sa=n,t.getUniforms()&&na.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function Be(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>_o(e,e.properties.get(n).currentProgram)))}class Ho extends yo{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const _e=new Ho;let lt=0;function Qe(){lt++}const Zr=()=>lt;_e.addEventListener("childadded",Qe);_e.addEventListener("childremoved",Qe);const Go=24;function No(){return ne.value?18:34}const K=new ce;function Vo(e,t,a,r,o){const n=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(n[9])+Math.abs(n[1])*i+Math.abs(n[5])*l;K.subVectors(e.position,t);const u=Math.abs(K.x*n[0]+K.y*n[1]+K.z*n[2]),v=Math.abs(K.x*n[4]+K.y*n[5]+K.z*n[6]),h=Math.abs(K.x*n[8]+K.y*n[9]+K.z*n[10]),f=(e.position.y-150)/c-h;return Math.max(a*(u/i+h),r*(v/l+h))<2*(o-2)*f}function Zo(){}function Xo({child:e}){e.updateMatrixWorld(!0),Qe()}function Xr(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=Zo,e.addEventListener("childadded",Xo),e.addEventListener("childremoved",Qe)}let y;function ia(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?ie:st,e.blendDstAlpha=t?st:ie}const ca=new Ot;function ja(){const e=new pt(1,1,{depthTexture:new wa(1,1,wo),minFilter:Q,magFilter:Q}),t=new ga;t.setAttribute("position",new xa([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Bt(t,new yt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new it},border:{value:0},cubic:{value:!1},toOld:{value:new de},toNew:{value:new de},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:go,alphaToCoverage:!0,blending:ba,blendSrc:ie,blendDst:st,blendSrcAlpha:st,blendDstAlpha:ie}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new de,view:new de,stamp:-1/0,lens:new xo,eye:new ce,orientation:new Ma,previous:new de,current:new de,remaining:0}}async function Qr(e,t,a,r){y||(y=ja(),t.add(y.copy)),r!==null&&await Be(e,[y.copy],a,y.target),r!==void 0&&await Be(e,[y.copy],a,r)}function Yr(e){y!=null&&y.borrowed&&y.full===e&&(y.version=-1)}function Kr(e,t,a,r,o=null,n=!1,s=490,{width:i,height:l}=e.domElement){var S;y||(y=ja(),t.add(y.copy));const{copy:c,target:u,projection:v,view:h}=y,f=c.material.uniforms,d=!!o&&n,m=o?n?No():0:ne.value?0:Go,x=i+2*m,M=l+2*m,F=o?i:x,O=o?l:M,A=y.full===o&&y.day===ne.value&&y.sky===Me()&&y.version===lt&&y.border===m&&u.width===F&&u.height===O&&v.equals(a.projectionMatrix)&&r>=y.stamp,P=A&&h.equals(a.matrixWorldInverse),p=m?y.lens:a;if(m&&!P){p.copy(a,!1);const b=p.projectionMatrix.elements;b[0]*=i/x,b[5]*=l/M,b[8]*=i/x,b[9]*=l/M,p.projectionMatrixInverse.copy(p.projectionMatrix).invert(),y.current.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)}const k=n&&a.position.y>=500&&!((S=a.view)!=null&&S.enabled)&&(!!o||!ne.value),z=k&&A&&!P&&y.remaining>0&&r-y.stamp<37&&Math.abs(y.orientation.dot(a.quaternion))>.99999999&&y.eye.distanceTo(a.position)*l*a.projectionMatrix.elements[5]<(o?2*(m-2):40)*(a.position.y-150)&&Vo(a,y.eye,i,l,m);if(f.fresh.value=!z,f.border.value=m,f.cubic.value=d&&ne.value,z)y.remaining--,f.toOld.value.multiplyMatrices(y.previous,y.current.invert()),f.toNew.value.copy(f.toOld.value).invert();else if(!P||r-y.stamp>=s){y.borrowed=d,y.border=m,u.setSize(F,O),f.inverseSize.value.set(1/x,1/M),y.remaining=k?2:0,y.eye.copy(a.position),y.orientation.copy(a.quaternion),y.previous.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),y.full=o,y.day=ne.value,y.sky=Me(),y.stamp=r,y.version=lt,v.copy(a.projectionMatrix),h.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||u);const b=e.getClearAlpha();e.getClearColor(ca),e.setClearColor(0,0);try{e.render(_e,p)}finally{e.setClearColor(ca,b)}o&&!d&&(e.setRenderTarget(u),f.image.value=o.texture,f.depths.value=o.depthTexture,c.visible=!0,ia(c.material,!0),e.render(c,a))}catch(b){throw y.version=-1,b}finally{e.setRenderTarget(o),c.visible=!1,ia(c.material,!1),f.image.value=u.texture,f.depths.value=u.depthTexture,c.material.uniformsNeedUpdate=!0}}d&&(e.setRenderTarget(u),f.image.value=o.texture,f.depths.value=o.depthTexture,c.material.uniformsNeedUpdate=!0),_e.visible=!1,c.visible=!0;try{return e.render(t,a),d?u:o}finally{_e.visible=!0,c.visible=!1}}function la(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const Qo=3e4;async function Da(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,s;try{return await new Promise((i,l)=>{r&&(s=()=>l(r.reason),r.addEventListener("abort",s,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>i(c),la(o,l),n=setTimeout(()=>l(Error("Worker job timed out")),Qo),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(l):t!==void 0&&o.postMessage(t,a)})}finally{s&&r.removeEventListener("abort",s),clearTimeout(n),o.onmessage=null,la(o,null),o.terminate()}}function Yo(e){const t=globalThis.__hslBoot,a=Pa(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function Ko(e){const t=await Yo(e);if(t)return t;const a=await qa(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Nt(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const Ia=Nt(Le[0],Le[2],Le[1]-Le[0],Le[3]-Le[2]),Jr=Nt(-3600,-7800,12e3),en=Nt(-2150,-1800,5200);function Vt(e,t=At){const a=2**(At-t);return{size:g*a,scale:a,west:Math.floor((J+e.west/g)/a),north:Math.floor((re+e.north/g)/a),east:Math.ceil((J+e.x(1)/g)/a),south:Math.ceil((re+e.z(1)/g)/a)}}function tn(e){const t=Vt(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-J,s=r-re;a.push({key:Gt(n,s),u:e.u(n*g),v:e.v(s*g),width:g/e.width,height:g/e.height})}return a}const ut=11,an=1024,ge=Vt(Ia,ut),on=ge.size,le=ge.scale,rn={west:(ge.west*le-J)*g,east:(ge.east*le-J)*g,north:(ge.north*le-re)*g},Jo=Vt(Ia,ut-1);function nn(e,t,a){const r=e===ut?ge:e===ut-1?Jo:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function Ea(){const{west:e,north:t,east:a,south:r}=ge,o=[];for(let n=e;n<a;n++)for(let s=t;s<r;s++){const i=n*le-J,l=s*le-re;o.push({key:n+"-"+s,dx:i,dz:l})}return o}const er=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...er,path:2,rail:3,transit:2});const tt=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),sn=30,cn=7.5,ln=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),un=6,Wa=65536,tr=1e3;new Set(Object.values(tt));const fn=e=>Math.floor(e/Wa),dn=e=>e%Wa/tr;tt.railway+"",tt.terminal+"",tt.kerb+"";const D=g/R,Ie=D+1;function hn(e,t,a,r=new Float32Array(Ie*Ie)){for(let o=0;o<Ie;o++)for(let n=0;n<Ie;n++)r[o*Ie+n]=a(e*g+R*n,t*g+R*o);return r}function ua(e,t,a,r,o){return e+(t-e)*r+(a-e)*o}function vn(e,t,a){const r=Math.floor(t/R)*R,o=Math.floor(a/R)*R,n=(t-r)/R,s=(a-o)/R,i=e(r+R,o),l=e(r,o+R);return n+s<=1?ua(e(r,o),i,l,n,s):ua(e(r+R,o+R),l,i,1-n,1-s)}const V=(j.east-j.west)*D+1,Ne=(j.south-j.north)*D+1;function St(e){const t=new Int8Array(e),a=new Int16Array(Ne*V);let r=0;for(let n=0;n<Ne;n++){let s=0,i=0;for(let l=n*V;l<(n+1)*V;l++){const c=n?a[l-V]:0;let u=t[r++];u===-128&&(u=t[r++]&255|t[r++]<<8),s=a[l]=s+c-i+u,i=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:s}of Ea())o.set(n+","+s,Ua(a,n,s));return{heights:a,regions:o}}const $a=D*le/4;function Ua(e,t,a,r){const o=$a+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const s=(t-j.west)*D,i=(a-j.north)*D,l=new Int16Array(o+1);l.fill(32767);for(let c=-1;c<o;c++){const u=i+c*4,v=Math.max(u,0),h=Math.min(Ne-1,u+4);let f=32767;for(let d=-1;d<o;d++){const m=s+d*4,x=Math.max(m,0),M=Math.min(V-1,m+4);let F=32767;for(let A=v;A<=h;A++){if(r){for(let p=x;p<=M;p++)F=Math.min(F,Zt(r,p,A));continue}const P=A*V+M;for(let p=A*V+x;p<=P;p++)F=Math.min(F,e[p])}const O=Math.min(l[d+1],F);l[d+1]=F,d>=0&&c>=0&&(n[c*o+d]=Math.min(O,f)*.1-2),f=O}}return n}const ar=Math.ceil(V/8);function Zt(e,t,a){const r=(a>>3)*ar+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const Fe=4,_=Fe*D+4,C=_*2+1;(-j.north*D-_)*V+-j.west*D-_;const $e=2,pe=(Fe-$e)*D,Ae=C-pe,or=[[pe,pe,Ae,Ae]],rr=[[0,0,C,pe],[0,pe,pe,Ae],[Ae,pe,C,Ae],[0,Ae,C,C]];function Oa(e,t,a=new Int16Array(C*C)){const r=new Int8Array(e);let o=0;for(const[n,s,i,l]of t)for(let c=s;c<l;c++){let u=0,v=0;for(let h=c*C+n,f=c*C+i;h<f;h++){const d=c>s?a[h-C]:0;let m=r[o++];m===-128&&(m=r[o++]&255|r[o++]<<8),u=a[h]=m+u+d-v,v=d}}if(o!==r.length)throw Error("Invalid centre grid");return a}function nr(e){const t=new Map,a=$a+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of Ea()){if(o>=Fe||o+le<=-Fe||n>=Fe||n+le<=-Fe){t.set(o+","+n,r);continue}const s=r.slice();t.set(o+","+n,s);for(let i=0;i<a;i++){const l=n*D+i*4;if(!(Math.abs(l)>_-4))for(let c=0;c<a;c++){const u=o*D+c*4;if(Math.abs(u)>_-4)continue;let v=32767;for(let h=-4;h<=4;h++){const f=(_+l+h)*C+_+u;for(let d=f-4;d<=f+4;d++)v=Math.min(v,e[d])}s[i*a+c]=v*.1-2}}}return t}let Pe;async function sr(e){if(typeof Worker>"u")return St(e);try{return await Da(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?St(e):St(await Xt())}}let X,oe,ir,xe=V,He=Ne,Ve=-j.west*D,xt=-j.north*D;async function Xt(e="/terrain.bin"){return Ko(e)}let B=!1,Ze=!1,at,Lt,Ye=0;async function ft(e){const t=await Xt(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(X=Oa(t,or),B=Ze=!0):({heights:X,blocks:oe,regions:Pe}=await sr(t),B=Ze=!1),xe=B?C:V,He=B?C:Ne,Ve=B?_:-j.west*D,xt=B?_:-j.north*D}async function Ba(){const e=await Xt("/surround.bin");Oa(e,rr,X),Pe=void 0,Ze=!1,performance.mark("hsl-surround")}async function cr(){await ur(),Ze&&(at??(at=Ba().catch(async()=>{try{await ft()}finally{at=void 0}})),await at)}function fa(e,t,a=!1){return Ze?(!at&&performance.now()>=Ye&&cr().catch(()=>{Ye=performance.now()+5e3}),e>=-$e&&e<$e&&t>=-$e&&t<$e):!B||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!Lt&&performance.now()>=Ye&&(Lt=ft().catch(r=>{Lt=null,Ye=performance.now()+5e3,console.warn("Regional terrain unavailable",r)})),!1)}function mn(){return B}async function lr(){var e,t;if((e=ze)!=null&&e["/centre.bin"])try{await ft("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Ba();return}catch(a){console.warn("Loading full terrain",a)}return ft()}function ur(){return ir??(ir=lr().catch(e=>{console.warn("Terrain unavailable",e)}))}function te(e,t){return(oe?Zt(oe,e,t):X[t*xe+e])*.1}function Pt(e,t){if(!X&&!oe)return 0;const a=e/R,r=t/R,o=Math.floor(a),n=Math.floor(r),s=a-o,i=r-n,l=o+Ve,c=n+xt;if(B&&(l<0||c<0||l>=xe||c>=He))return 0;const u=Math.max(0,Math.min(xe-1,l)),v=Math.max(0,Math.min(He-1,c));if(s===0&&i===0)return te(u,v);const h=l<0||l>=xe-1?u:u+1,f=c<0||c>=He-1?v:v+1,d=te(h,v),m=te(u,f);if(s+i<=1){const M=te(u,v);return M+(d-M)*s+(m-M)*i}const x=te(h,f);return x+(m-x)*(1-s)+(d-x)*(1-i)}let Rt;const pn=e=>{Rt=e};function fr(e,t,a,r,o){const n=Pt(e,t);return Rt?Rt(e,t,n,a,r,o):n}let _a,Ha;const dr=(e,t)=>fr(e,t,_a,Ha,4);function yn(e,t){return _a=e,Ha=t,dr}function wn(){if(B)return X.slice();const e=new Int16Array(C*C);if(!X&&!oe)return e;for(let t=0;t<C;t++){const a=xt-_+t;if(oe)for(let r=0;r<C;r++)e[t*C+r]=Zt(oe,Ve-_+r,a);else{const r=a*xe+Ve-_;e.set(X.subarray(r,r+C),t*C)}}return e}function gn(e,t){return B&&(Pe??(Pe=nr(X))),(Pe==null?void 0:Pe.get(e+","+t))??Ua(B?null:X,e,t,oe)}function Ee(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function xn(e,t,a){const r=e/R,o=t/R,n=Math.floor(r),s=Math.floor(o),i=r-n,l=o-s,c=.5/R,u=n+Ve,v=s+xt;if(!X&&!oe||u<0||v<0||u>=xe-1||v>=He-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const h=te(u,v),f=te(u+1,v),d=te(u,v+1),m=te(u+1,v+1);return a[0]=Ee(h,f,d,m,i,l),a[1]=Ee(h,f,d,m,i+c,l)-Ee(h,f,d,m,i-c,l),a[2]=Ee(h,f,d,m,i,l+c)-Ee(h,f,d,m,i,l-c),!0}const bn=Object.freeze({width:1024,height:512,spray:256,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ga=19,Mn=e=>e===Ga?1.42:2.11,Na=3,Va={value:[0,1,0]},bt=new za(1,1);bt.deleteAttribute("uv");bt.deleteAttribute("normal");const Za=new yt({uniforms:{season:io,crownRay:Va},depthTest:!1,depthWrite:!1,transparent:!0,side:_t,blending:ba,blendSrc:ie,blendDst:ie,blendSrcAlpha:ie,blendDstAlpha:ie,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Ga}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function hr(){const e=new ka(bt,Za,1);return e.setColorAt(0,new Ot),e.frustumCulled=!1,e}function zn(e){const t=new ka(bt,Za,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(Na),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const Z=65;let W=ot[0],dt=2048,ye=512;const H=new Sa(-1,1,-1,1,1,600);H.layers.set(1);H.up.set(0,0,-1);const he=H.clone();he.layers.set(Na);const Qt=new La({side:_t});Qt.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const We=e=>new pt(dt,dt,{format:wt,type:Ta,minFilter:Q,magFilter:Q,depthBuffer:!1,...e}),Xa=new ga;Xa.setAttribute("position",new xa([-1,-1,0,3,-1,0,-1,3,0],3));const vr="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Mt(e,t){const a=new Bt(Xa,new yt({vertexShader:vr,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Xe=new ct(new Uint16Array(Z*Z),Z,Z,wt,Ta);Xe.minFilter=Xe.magFilter=Q;const T={city:{value:null},shade:{value:null},ground:{value:Xe},leap:{value:new ce},level:{value:0},base:{value:0},metre:{value:1/W},ray:{value:N.sunRay.value},power:{value:new ce},air:{value:new ce}},Yt=Mt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:T.shade,leap:T.leap}),Kt=Mt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(Z-1)/Z}+${.5/Z},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${co}.,floorY+1.2);
float own=roof(at);
if(level>${rt-1.5}){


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
}`,T),Qa=e=>Mt(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:T.shade,metre:T.metre}),Jt=Qa("min"),ea=Qa("max"),ue=new bo,ta=Mt(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:T.shade}),Ya=hr();let w,Ka,Ja,qt=!0,eo=0,q=0,E=0,U,ht=-1,Te,Ue;function to(){qt=!0,eo=performance.now()}function ao(e){Ut()&&(dt=1024,ye=256);const t=()=>new pt(ye*nt,ye*rt/nt,{depthBuffer:!1,minFilter:Q,magFilter:Q});w={city:We({depthBuffer:!0,minFilter:ra,magFilter:ra}),shades:[We(),We()],houses:We(),shown:We({format:Ca}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Re.cityFrame.value.w=0,q=E=0,ht=-1,we=void 0,to()}),Ka=Be(e,[Yt,Jt,ea],ue,w.shades[0]).then(()=>Be(e,[Kt],ue,w.glow[0])).then(()=>Be(e,[ta,Ya],ue,w.shown)).then(()=>{Ja=!0})}function kn(e){return w||ao(e),{linked:Ka,camera:ue,casters:{material:Qt,camera:H,target:w.city},draws:[[Yt,w.houses],[Jt,w.houses],[ea,w.houses],[Kt,w.glow[0]],[ta,w.shown],[Ya,w.shown]]}}let ae,G,we;const Tt=(e,t)=>e.every((a,r)=>a===t[r]);function Sn(e,t=2500){return G==null||G(),ae=e,new Promise(a=>{const r=setTimeout(()=>G==null?void 0:G(),t);G=()=>{clearTimeout(r),ae=G=void 0,a()}})}const mr=()=>we&&N.dayMix.value===1&&Tt(we.ray,N.sunRay.value)&&Tt(we.sun,N.sunLight.value)&&Tt(we.air,N.skyLight.value),qe=4;function pr(e,t=W){const a=e%qe,r=Math.floor(e/qe),o=t/qe,n=a*o-t/2,s=t/2-r*o;return{column:a,row:r,left:n,right:n+o,bottom:s,top:s-o}}function yr(e,t){const a=Math.floor(Pt(e,t)/5)*5-5;U={x:e-W/2,z:t-W/2,size:W,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<Z;r++)for(let n=0;n<Z;n++,o++)Xe.image.data[o]=Mo.toHalfFloat(Pt(U.x+n*W/(Z-1),U.z+r*W/(Z-1)));Xe.needsUpdate=!0,H.position.set(e,400,t),H.lookAt(e,0,t),H.updateMatrixWorld(),T.metre.value=1/W}function wr(e,t,a){const{column:r,row:o,left:n,right:s,bottom:i,top:l}=pr(a),c=dt/qe;Object.assign(H,{left:n,right:s,bottom:i,top:l}),H.updateProjectionMatrix();const{overrideMaterial:u,background:v}=t,h=e.getClearColor(new Ot),f=e.getClearAlpha();t.overrideMaterial=Qt,t.background=null,e.setClearColor(0,1),w.city.viewport.set(r*c,o*c,c,c),w.city.scissor.copy(w.city.viewport),w.city.scissorTest=!0,e.setRenderTarget(w.city);try{e.render(t,H)}finally{e.setClearColor(h,f),Object.assign(t,{overrideMaterial:u,background:v})}}function gr(e){for(const[t,a,r]of[[Jt,w.city,w.shades[0]],[ea,w.shades[0],w.houses]]){const o=T.shade.value;T.shade.value=a.texture,e.setRenderTarget(r),e.render(t,ue),T.shade.value=o}}function xr(){ht=ae?-1:Me(),we=ae;const e=ae??{ray:N.sunRay.value,sun:N.sunLight.value,air:N.skyLight.value};T.ray.value=[...e.ray],T.city.value=w.houses.texture,T.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),T.air.value.set(...e.air).multiplyScalar(.34),T.base.value=U.base}function br(e){const[t,a,r]=T.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,s=U.size/ot[0],i=Math.min(11,Math.ceil(Math.log2(90/n/s)));let l=E?T.shade.value:w.houses.texture;const[c,u]=w.shades;for(const v=Math.min(i,E+2);E<v;E++){const h=E,f=i-1-h&1?c:u,d=s*2**h;T.shade.value=l,T.leap.value.set(t/o*d/U.size,r/o*d/U.size,d*n),e.setRenderTarget(f),e.render(Yt,ue),l=f.texture}return T.shade.value=l,E<i?!1:(E=0,!0)}function Mr(e,t){const{autoClear:a}=e,{background:r}=t,{size:o}=U;Object.assign(he,{left:-o/2,right:o/2,bottom:o/2,top:-o/2}),he.position.copy(H.position),he.quaternion.copy(H.quaternion),he.updateMatrixWorld(),he.updateProjectionMatrix(),Va.value=T.ray.value,e.setRenderTarget(w.shown),e.render(ta,ue),e.autoClear=!1,t.background=null;try{e.render(t,he)}finally{e.autoClear=a,t.background=r}}function jt(e){const t=[900,2e3];let a=ot.indexOf(W);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return ot[a]}function da(e,t,a){const r=e-t,o=Math.abs(r)<1.5*a?.75*r:0;return Math.round((e+o)/a*4)*a/4}let Dt=!1;function Ln(e,t,a,r,o,n,s){s?{x:a,z:r,range:o}=s:Dt&&Math.max(Math.abs(a-Te),Math.abs(r-Ue))>W/8&&(q=E=0),Dt=!!s,q&&jt(o)!==W&&(q=E=0);for(let i=0;i<3;i++)if(kr(e,t,a,r,o,n),!q||!Re.cityFrame.value.w||Re.cityFrame.value.w===1/W)return}function zr(e,t,a){const r=a/2/g,o=e/g,n=t/g;return fa(o-r,n-r)&&fa(o+r,n+r)}function kr(e,t,a,r,o,n){if(!N.dayMix.value&&!ae||!q&&!zr(a,r,jt(o))||(w||ao(e),!Ja)||Dt&&q===2+rt)return;const s=e.getRenderTarget();if(!q){const i=jt(o),l=i/16,c=Te===void 0||i!==W||Math.max(Math.abs(a-Te),Math.abs(r-Ue))>l,u=performance.now()-eo>(U?400:0);if(n&&U&&i===W)return;if(qt&&u||c)c&&(Te=da(a,Te,l),Ue=da(r,Ue,l),W=i),qt=!1,q=1;else if(ae?we!==ae:ht!==Me()){if(!ae&&mr())return void(ht=Me());q=2}else return void(G==null?void 0:G())}if(q===1)E||yr(Te,Ue),wr(e,t,E),++E===qe*qe&&(E=0,gr(e),q=2);else if(q===2)E||xr(),br(e)&&(q=3);else{const i=q-3,l=w.glow[1];T.level.value=i;const c=i%nt,u=Math.floor(i/nt);l.viewport.set(c*ye,u*ye,ye,ye),e.setRenderTarget(l);const v=e.autoClear;e.autoClear=!1,e.render(Kt,ue),e.autoClear=v,++q===3+rt&&(q=0,w.glow.reverse(),Re.cityGlow.value=l.texture,Mr(e,t),Re.cityShade.value=w.shown.texture,Re.cityFrame.value.set(U.x,U.z,U.base,1/U.size),Qe())}e.setRenderTarget(s)}const Sr=3,Lr=3,be=Sr*Lr,vt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(be*4)},castBody:{value:new Float32Array(be*4)},castRoof:{value:new Float32Array(be*4)}},Tr=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${be}],castBody[${be}],castRoof[${be}];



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
}`;function Tn(){vt.castCount.value=0,vt.castTop.value=-1e4}const ha=3.27;function Cn({x:e,z:t,yaw:a,level:r,slope:o,hinges:n,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:v,castRoof:h}=vt,f=s.length/2,d=Math.tan(o),m=s.rail;c.value=Math.max(c.value,r+ha+f*Math.abs(d));const x=m?[-f,m.front.pivot,m.rear.pivot,f]:[-f,f];for(let M=1;M<x.length&&l.value<be;M++){const F=(x[M-1]+x[M])/2,O=(x[M]-x[M-1])/2,A=Co(m,F),P=A&&(n==null?void 0:n[A.lane])||0,p=(A==null?void 0:A.pivot)??0,k=Math.sin(P)*(F-p),z=Math.cos(P)*(F-p)+p,S=Math.cos(a),b=Math.sin(a),$=4*l.value++;u.value.set([e+S*k+b*z,t-b*k+S*z,Math.cos(a+P),Math.sin(a+P)],$),v.value.set([s.width/2,O,r-z*d,d],$),h.value.set([ha,Math.hypot(s.width/2,O),i,0],$)}}const L=new Sa(-1,1,1,-1,.5,2400),It=new ce,oo=new Ma;L.layers.set(1);let va;function Cr(){if(va===Me())return;va=Me();const[e,t,a]=N.sunRay.value;It.set(e,Math.max(t,.05),a).normalize(),L.position.copy(It),L.lookAt(0,0,0),oo.copy(L.quaternion).invert(),fe=!0}const ro=new La({side:_t,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),ve={sunScroll:{value:new it},sunDepth:{value:null},sunMatrix:{value:new de},sunParams:{value:new ce(0,0,0)},sunSoft:{value:new it},...vt},Fn=`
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
${Tr}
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
`;function Fr(e,t,a,r,o){const n=e>0?8-e:0,s=t>0?8-t:0;e&&ma(n,0,Math.abs(e),8,a,r,o),t&&ma(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),a,r,o)}function ma(e,t,a,r,o,n,s){for(let i=t;i<t+r;){const l=i+n&7,c=Math.min(8-l,t+r-i);for(let u=e;u<e+a;){const v=u+o&7,h=Math.min(8-v,e+a-u);s(u,i,v,l,h,c),u+=h}i+=c}}let Ke,Je,pa,Et=850,no=!1;function so(){const e=Ut()?1024:2048,t=new wa(e,e,zo);return t.wrapS=t.wrapT=Ft,t.compareFunction=ko,t.magFilter=t.minFilter=Q,new pt(e,e,{format:wt,depthTexture:t})}const An=()=>({material:ro,camera:L,target:I??so()});let I,fe=!0,Wt,$t,me;const se=new ce;function Pn(e=!1){e||to(),fe=!0}function Rn(e,t,a,r,o,n=!1){const s=ve.sunParams.value,i=lo(),l=ne.value&&N.sunLight.value[0]>0;if(s.z=l?1-Fa.smoothstep(o,i?850:1900,i?1550:3e3):0,!s.z)return;Cr();const c=no&&o<Et;if(n&&I&&me&&!c&&!fe)return;I||(I=so(),I.width===1024&&(Et=1300),s.x=1/I.width,e.domElement.addEventListener("webglcontextrestored",()=>{fe=!0}));const u=o<86||me===160&&o<116,v=o>440||me===1024&&o>=300,h=!i&&I.width>=2048&&o>(me===2048?620:760),f=u?160:h?2048:v?1024:448,d=f/8;se.set(a,18,r).applyQuaternion(oo);const m=Math.round(se.x/d)*d,x=Math.round(se.y/d)*d;!fe&&!c&&Wt===m&&$t===x&&me===f||Ar(e,t,m,x,f,o)}function Ar(e,t,a,r,o,n){const s=ve.sunParams.value,i=o/8,l=(a-Wt)/i,c=(r-$t)/i,u=!fe&&o===me&&o>=1024&&Math.abs(a-Ke)<=o&&Math.abs(r-Je)<=o&&n>=Et&&Math.abs(se.z-pa)<400&&Math.abs(l)+Math.abs(c)===1;u||(Ke=a,Je=r,pa=se.z,L.far=o>1024?6400:2400,se.set(a,r,se.z).applyQuaternion(L.quaternion),L.position.copy(se).addScaledVector(It,L.far/2),L.updateMatrixWorld());const v=(a-Ke)/i&7,h=(r-Je)/i&7,f=a-Ke-o/2,d=r-Je-o/2,m=I.width/8;function x(P,p,k,z){L.left=f+P*i,L.bottom=d+p*i,L.right=L.left+k*i,L.top=L.bottom+z*i,L.updateProjectionMatrix()}function M(P,p,k,z,S,b){x(P,p,S,b),I.viewport.set(k*m,z*m,S*m,b*m),I.scissor.copy(I.viewport),I.scissorTest=u,e.setRenderTarget(I),e.render(t,L)}fe=!1;const F=e.getRenderTarget(),O=t.overrideMaterial,A=t.background;try{t.background=null,t.overrideMaterial=ro,u?Fr(l,c,v,h,M):M(0,0,0,0,8,8),x(0,0,8,8),ve.sunScroll.value.set(v/8,h/8),s.y=o/I.width*1.35,o>448||uo("soft")?ve.sunSoft.value.set(0,0):ve.sunSoft.value.set(.42/o,16/(L.far-L.near)),ve.sunMatrix.value.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),no=u,Wt=a,$t=r,me=o,ve.sunDepth.value=I.depthTexture}catch(P){throw fe=!0,P}finally{e.setRenderTarget(F),t.overrideMaterial=O,t.background=A}}const Pr=`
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
${fo}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,Ct=4,Ce={seaIce:po,waveField:{value:null},ferries:{value:Array.from({length:Ct},()=>new So)},bends:{value:new Float32Array(Ct)},speeds:{value:new Float32Array(Ct)},boatCount:{value:0}};function qn(e,t,a){let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(Ce.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),Ce.bends.value[r]=o.bend||0,Ce.speeds.value[r]=Fa.smoothstep(o.speed||0,.35,5.6),++r===Ce.ferries.value.length)break}Ce.boatCount.value=r}const Rr=`
uniform vec3 skyFire;
${ho}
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
`;async function qr(){try{return await Da(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function jn(e){const t=new ct(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Ft,t.generateMipmaps=!0,t.anisotropy=Ut()?1:2,t.magFilter=Q,t.minFilter=Lo,t.needsUpdate=!0,Ce.waveField.value=t,qr().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let r=8125;for(let s=0;s<a.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,a[s]=r>>>24;const o=new ct(a,256,256,wt);o.wrapS=o.wrapT=Ft,o.generateMipmaps=!0,o.magFilter=Q,o.minFilter=To,o.needsUpdate=!0;const n=new Bt(new za(2,2),new yt({depthWrite:!1,uniforms:{daylight:ne,grain:{value:o},...mo},vertexShader:`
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
      ${Pr}
      ${Rr}
      ${vo}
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
}`}));return n.renderOrder=100,n.frustumCulled=!1,n.userData.first=!0,e.add(n),o}const et=192,mt=new ct(new Uint8Array(et*et*4),et,et,Ca);mt.minFilter=mt.magFilter=Q;mt.needsUpdate=!0;const Dn={lampField:{value:mt},lampCorner:{value:new it(1e6,1e6)}},In={points:null,count:0},En={walls:new Map,stale:!1},Wn=`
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
`;function jr({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:v,metresPerPixel:h}=e,f=u*h,d=v*h,m=De(l,c);if(De(l+f,c+d)!==m)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||De(i.x,i.z)!==m||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const x=[],M=Math.cos(t),F=Math.sin(t);for(const[p,k,z,S="south"]of n){const b=z.split("/");if(S!=="north"&&S!=="south")throw Error("Invalid stall facing");b.forEach(($,ee)=>{for(let Y=0;Y<$.length;Y++){const ke=$[Y];if(ke===" ")continue;const Se=o[ke];if(!Se||!["produce","textiles"].includes(Se.goods))throw Error("Unknown stall design "+ke);const je=(Y-($.length-1)*.5)*a,aa=(ee-(b.length-1)*.5)*r,zt=l+p*h+je*M+aa*F,kt=c+k*h+aa*M-je*F;if(!(zt>=l&&zt<l+f&&kt>=c&&kt<c+d))throw Error("Stall outside market crop");const oa=ee===0&&(b.length>1||S==="north")?-1:1;x.push({x:zt,z:kt,canopy:Se,yaw:t,front:oa,heading:t+(oa<0?Math.PI:0)})}})}if(!x.length)throw Error("Empty market");for(const p of s){const[k,z,S,b]=p;if(p.length!==6||!p.every(Number.isFinite)||k===S&&z===b)throw Error("Invalid market lane");if(De(k,z)!==m||De(S,b)!==m)throw Error("Market lane outside tile")}function O(p,k,z,S,b){const $=b+Math.abs(z),ee=b+Math.abs(S);if(p+$<=l||k+ee<=c||p-$>=l+f||k-ee>=c+d)return!1;const Y=b*(Math.abs(z)+Math.abs(S));for(const ke of x){const Se=ke.x-p,je=ke.z-k;if(Math.abs(Se)<$&&Math.abs(je)<ee&&(!Y||Math.abs(Se*S-je*z)<Y))return!0}return!1}function A(p,k,z=1.92){return O(p,k,0,0,z)}function P({x:p,z:k,dx:z,dz:S,offset:b,length:$}){const ee=z*$/2,Y=S*$/2;return O(p+S*b+ee,k-z*b+Y,ee,Y,2.4)}return{tile:m,frame:{x:l,z:c,width:f,depth:d},apron:i,yaw:t,stalls:x,lanes:s,obstructed:A,crossesStalls:P}}const Dr={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},$n=jr(Dr);export{Ge as $,Rr as A,Uo as B,$o as C,Wo as D,Eo as E,tt as F,Wa as G,ln as H,un as I,Gr as J,tr as K,sn as L,cn as M,fn as N,dn as O,Dr as P,yn as Q,la as R,Ia as S,hn as T,_r as U,_e as V,Hr as W,Ce as X,Nt as Y,nn as Z,Pa as _,Sn as a,Jr as a0,en as a1,tn as a2,Le as a3,Kr as a4,No as a5,Yr as a6,Qr as a7,Ur as a8,Tn as a9,fa as aA,pn as aB,Xr as aC,Vr as aD,jn as aE,ur as aF,Rn as aG,Ln as aH,qn as aI,Cn as aa,Br as ab,Bo as ac,Or as ad,At as ae,J as af,re as ag,j as ah,Ea as ai,le as aj,an as ak,Yo as al,mn as am,on as an,gn as ao,$a as ap,D as aq,xn as ar,Ct as as,bn as at,Ga as au,zn as av,rn as aw,Ko as ax,Mn as ay,Qe as az,qa as b,kn as c,wn as d,Pr as e,Fn as f,Wn as g,Pt as h,Pn as i,Dn as j,ve as k,cr as l,$n as m,De as n,fr as o,_o as p,Be as q,Zr as r,An as s,Nr as t,g as u,Gt as v,Da as w,In as x,En as y,vn as z};
