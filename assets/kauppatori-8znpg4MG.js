import{b as ce,i as Se,k as yo,s as X,N as it,q as Ht,e as Ie,O as po,P as ct,Q as lt,R as wo,T as go,V as xo,p as bo,W as Mo,n as zo,X as ko,w as So,L as Lo}from"./three-Bc1u-En5.js";import{C as Nt,ck as To,b as xt,K as J,ai as za,am as Fo,aa as ka,an as Sa,ac as Vt,a8 as bt,z as ue,Z as ut,aT as La,aN as Co,M as me,a9 as ft,ct as Ta,g as fe,au as Ao,b0 as Fa,D as Zt,co as Ca,ap as Aa,cF as Pa,az as dt,bc as Mt,H as Ra,cs as Po,cP as Ro,ax as qa,T as la,cf as ja,aF as qo,I as jt,a0 as jo,V as Ia,L as Io,cQ as Do}from"./core-DFV4nfeM.js";import Le from"/hsl-3d/assets/data-dbbfd8c9d4897f255c633ac5.js";import{g as Wo}from"./coach-BiUMDt1y.js";const $o=14,Eo=9327,Uo=4742,Oo=1216,_o=16,Bo=2,Go={west:-4,east:4,north:-3,south:4},Ho={west:-23,east:17,north:-22,south:10},Xt={zoom:$o,originX:Eo,originZ:Uo,tileSize:Oo,terrainStep:_o,roofStep:Bo,bundledBounds:Go,bounds:Ho},{zoom:It,originX:ae,originZ:ie,tileSize:g,terrainStep:R,roofStep:Qr}=Xt,Yr=Object.freeze(Xt.bundledBounds),Kr=g/2,j=Object.freeze(Xt.bounds),Ce=Object.freeze([j.west*g,j.east*g,j.north*g,j.south*g]),Ze=2**It,zt=Ze/2,No=e=>(e/360*Ze+zt-ae)*g,Vo=e=>(zt*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-ie)*g,Zo=e=>Math.atan(Math.sinh(Math.PI*(1-(ie+e/g)/zt)))*180/Math.PI,Xo=e=>(e/g+ae-zt)*360/Ze;function Jr(e,t){return[No(t),Vo(e)]}function en(e,t){return[Zo(t),Xo(e)]}function Qt(e,t){return ae+e+"-"+(ie+t)}function $e(e,t){return Qt(Math.floor(e/g),Math.floor(t/g))}const tn=Qt(0,0);function an(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const a=Number(t[1]),r=Number(t[2]);if(a>=Ze||r>=Ze)throw new RangeError("Tile outside grid "+e);return[a-ae,r-ie]}const Da="/detail-index.pack";function Qo(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function Yo(e,t,a=Da){let r;return function(){return r??(r=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const s=await n.json();Object.assign(e,s)}).catch(n=>{throw r=void 0,n}))}}var Ma;const Ge=((Ma=Le)==null?void 0:Ma[Da])&&Yo(Le,Ea);function on(){Ge==null||Ge().catch(()=>{})}function Wa(e){return!Le||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(Le[e]??e.slice(1))}let $a=!0;queueMicrotask(()=>{$a=!1});async function Ea(e,t){var o,n;$a&&await Promise.resolve(),Ge&&!Le[e]&&Qo(e)&&((o=t==null?void 0:t.signal)==null||o.throwIfAborted(),await Ge(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=Wa(e),r=await globalThis.fetch(a,t);return!Le||!r.ok||a===e||!a.endsWith(".pack")?r:new Response(r.body.pipeThrough(new DecompressionStream("gzip")))}const ua=new WeakSet;let fa=-1/0;async function Ko(e,t,a=4e3){var o;const r=performance.now()+a;for(let n;(n=performance.now())<r&&e.info.programs.includes(t);){if(ua.has(t))return!0;n-fa>6&&t.isReady()&&(fa=n,t.getUniforms()&&ua.add(t)),(o=e.adopt)==null||o.call(e),await new Promise(requestAnimationFrame)}return!1}async function He(e,t,a,r){const o=e.getRenderTarget();e.setRenderTarget(r);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(o)}await Promise.all(t.map(({material:n})=>Ko(e,e.properties.get(n).currentProgram)))}class Jo extends To{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Ne=new Jo;let ht=0;function Je(){ht++}const rn=()=>ht;Ne.addEventListener("childadded",Je);Ne.addEventListener("childremoved",Je);const er=24;function tr(){return ce.value?18:34}const te=new fe;function ar(e,t,a,r,o){const n=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(n[9])+Math.abs(n[1])*i+Math.abs(n[5])*l;te.subVectors(e.position,t);const u=Math.abs(te.x*n[0]+te.y*n[1]+te.z*n[2]),v=Math.abs(te.x*n[4]+te.y*n[5]+te.z*n[6]),h=Math.abs(te.x*n[8]+te.y*n[9]+te.z*n[10]),f=(e.position.y-150)/c-h;return Math.max(a*(u/i+h),r*(v/l+h))<2*(o-2)*f}function or(){}function rr({child:e}){e.updateMatrixWorld(!0),Je()}function nn(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=or,e.addEventListener("childadded",rr),e.addEventListener("childremoved",Je)}let p;function da(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?ue:ut,e.blendDstAlpha=t?ut:ue}const ha=new Nt;function Ua(){const e=new xt(1,1,{depthTexture:new za(1,1,Fo),minFilter:J,magFilter:J}),t=new ka;t.setAttribute("position",new Sa([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Vt(t,new bt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new ft},border:{value:0},cubic:{value:!1},toOld:{value:new me},toNew:{value:new me},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Co,alphaToCoverage:!0,blending:La,blendSrc:ue,blendDst:ut,blendSrcAlpha:ut,blendDstAlpha:ue}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new me,view:new me,stamp:-1/0,lens:new Ao,eye:new fe,orientation:new Ta,previous:new me,current:new me,remaining:0}}async function sn(e,t,a,r){p||(p=Ua(),t.add(p.copy)),r!==null&&await He(e,[p.copy],a,p.target),r!==void 0&&await He(e,[p.copy],a,r)}function cn(e){p!=null&&p.borrowed&&p.full===e&&(p.version=-1)}function ln(e,t,a,r,o=null,n=!1,s=490,{width:i,height:l}=e.domElement){var S;p||(p=Ua(),t.add(p.copy));const{copy:c,target:u,projection:v,view:h}=p,f=c.material.uniforms,d=!!o&&n,m=o?n?tr():0:ce.value?0:er,x=i+2*m,M=l+2*m,C=o?i:x,O=o?l:M,A=p.full===o&&p.day===ce.value&&p.sky===Se()&&p.version===ht&&p.border===m&&u.width===C&&u.height===O&&v.equals(a.projectionMatrix)&&r>=p.stamp,P=A&&h.equals(a.matrixWorldInverse),y=m?p.lens:a;if(m&&!P){y.copy(a,!1);const b=y.projectionMatrix.elements;b[0]*=i/x,b[5]*=l/M,b[8]*=i/x,b[9]*=l/M,y.projectionMatrixInverse.copy(y.projectionMatrix).invert(),p.current.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)}const k=n&&a.position.y>=500&&!((S=a.view)!=null&&S.enabled)&&(!!o||!ce.value),z=k&&A&&!P&&p.remaining>0&&r-p.stamp<37&&Math.abs(p.orientation.dot(a.quaternion))>.99999999&&p.eye.distanceTo(a.position)*l*a.projectionMatrix.elements[5]<(o?2*(m-2):40)*(a.position.y-150)&&ar(a,p.eye,i,l,m);if(f.fresh.value=!z,f.border.value=m,f.cubic.value=d&&ce.value,z)p.remaining--,f.toOld.value.multiplyMatrices(p.previous,p.current.invert()),f.toNew.value.copy(f.toOld.value).invert();else if(!P||r-p.stamp>=s){p.borrowed=d,p.border=m,u.setSize(C,O),f.inverseSize.value.set(1/x,1/M),p.remaining=k?2:0,p.eye.copy(a.position),p.orientation.copy(a.quaternion),p.previous.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),p.full=o,p.day=ce.value,p.sky=Se(),p.stamp=r,p.version=ht,v.copy(a.projectionMatrix),h.copy(a.matrixWorldInverse);try{e.setRenderTarget(o||u);const b=e.getClearAlpha();e.getClearColor(ha),e.setClearColor(0,0);try{e.render(Ne,y)}finally{e.setClearColor(ha,b)}o&&!d&&(e.setRenderTarget(u),f.image.value=o.texture,f.depths.value=o.depthTexture,c.visible=!0,da(c.material,!0),e.render(c,a))}catch(b){throw p.version=-1,b}finally{e.setRenderTarget(o),c.visible=!1,da(c.material,!1),f.image.value=u.texture,f.depths.value=u.depthTexture,c.material.uniformsNeedUpdate=!0}}d&&(e.setRenderTarget(u),f.image.value=o.texture,f.depths.value=o.depthTexture,c.material.uniformsNeedUpdate=!0),Ne.visible=!1,c.visible=!0;try{return e.render(t,a),d?u:o}finally{Ne.visible=!0,c.visible=!1}}function va(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const nr=3e4;async function Oa(e,t,a=[],r){r==null||r.throwIfAborted();const o=e();let n,s;try{return await new Promise((i,l)=>{r&&(s=()=>l(r.reason),r.addEventListener("abort",s,{once:!0}),r.throwIfAborted()),o.onmessage=({data:c})=>i(c),va(o,l),n=setTimeout(()=>l(Error("Worker job timed out")),nr),t instanceof Promise?t.then(c=>{o.onmessage&&!(r!=null&&r.aborted)&&o.postMessage(c,a)}).catch(l):t!==void 0&&o.postMessage(t,a)})}finally{s&&r.removeEventListener("abort",s),clearTimeout(n),o.onmessage=null,va(o,null),o.terminate()}}function sr(e){const t=globalThis.__hslBoot,a=Wa(e),r=t==null?void 0:t.get(a);return r&&t.delete(a),r}async function ir(e){const t=await sr(e);if(t)return t;const a=await Ea(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Yt(e,t,a,r=a){if(![e,t,a,r].every(Number.isFinite)||a<=0||r<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:r,u:o=>(o-e)/a,v:o=>(o-t)/r,x:o=>e+o*a,z:o=>t+o*r})}const _a=Yt(Ce[0],Ce[2],Ce[1]-Ce[0],Ce[3]-Ce[2]),un=Yt(-3600,-7800,12e3),fn=Yt(-2150,-1800,5200);function Kt(e,t=It){const a=2**(It-t);return{size:g*a,scale:a,west:Math.floor((ae+e.west/g)/a),north:Math.floor((ie+e.north/g)/a),east:Math.ceil((ae+e.x(1)/g)/a),south:Math.ceil((ie+e.z(1)/g)/a)}}function dn(e){const t=Kt(e),a=[];for(let r=t.north;r<t.south;r++)for(let o=t.west;o<t.east;o++){const n=o-ae,s=r-ie;a.push({key:Qt(n,s),u:e.u(n*g),v:e.v(s*g),width:g/e.width,height:g/e.height})}return a}const vt=11,hn=1024,Me=Kt(_a,vt),vn=Me.size,de=Me.scale,mn={west:(Me.west*de-ae)*g,east:(Me.east*de-ae)*g,north:(Me.north*de-ie)*g},cr=Kt(_a,vt-1);function yn(e,t,a){const r=e===vt?Me:e===vt-1?cr:null;return!!r&&t>=r.west&&t<r.east&&a>=r.north&&a<r.south}function Ba(){const{west:e,north:t,east:a,south:r}=Me,o=[];for(let n=e;n<a;n++)for(let s=t;s<r;s++){const i=n*de-ae,l=s*de-ie;o.push({key:n+"-"+s,dx:i,dz:l})}return o}const lr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...lr,path:2,rail:3,transit:2});const nt=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),pn=30,wn=7.5,gn=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),xn="Street strips",bn=6,Ga=65536,ur=1e3;new Set(Object.values(nt));const Mn=e=>Math.floor(e/Ga),zn=e=>e%Ga/ur;nt.railway+"",nt.terminal+"",nt.kerb+"";const I=g/R,Ee=I+1;function kn(e,t,a,r=new Float32Array(Ee*Ee)){for(let o=0;o<Ee;o++)for(let n=0;n<Ee;n++)r[o*Ee+n]=a(e*g+R*n,t*g+R*o);return r}function ma(e,t,a,r,o){return e+(t-e)*r+(a-e)*o}function Sn(e,t,a){const r=Math.floor(t/R)*R,o=Math.floor(a/R)*R,n=(t-r)/R,s=(a-o)/R,i=e(r+R,o),l=e(r,o+R);return n+s<=1?ma(e(r,o),i,l,n,s):ma(e(r+R,o+R),l,i,1-n,1-s)}const Q=(j.east-j.west)*I+1,Xe=(j.south-j.north)*I+1;function Ct(e){const t=new Int8Array(e),a=new Int16Array(Xe*Q);let r=0;for(let n=0;n<Xe;n++){let s=0,i=0;for(let l=n*Q;l<(n+1)*Q;l++){const c=n?a[l-Q]:0;let u=t[r++];u===-128&&(u=t[r++]&255|t[r++]<<8),s=a[l]=s+c-i+u,i=c}}if(r!==t.length)throw Error("Unexpected elevation grid size");const o=new Map;for(const{dx:n,dz:s}of Ba())o.set(n+","+s,Na(a,n,s));return{heights:a,regions:o}}const Ha=I*de/4;function Na(e,t,a,r){const o=Ha+1,n=new Float32Array(o*o);if(!e&&!r)return n.fill(-2);const s=(t-j.west)*I,i=(a-j.north)*I,l=new Int16Array(o+1);l.fill(32767);for(let c=-1;c<o;c++){const u=i+c*4,v=Math.max(u,0),h=Math.min(Xe-1,u+4);let f=32767;for(let d=-1;d<o;d++){const m=s+d*4,x=Math.max(m,0),M=Math.min(Q-1,m+4);let C=32767;for(let A=v;A<=h;A++){if(r){for(let y=x;y<=M;y++)C=Math.min(C,Jt(r,y,A));continue}const P=A*Q+M;for(let y=A*Q+x;y<=P;y++)C=Math.min(C,e[y])}const O=Math.min(l[d+1],C);l[d+1]=C,d>=0&&c>=0&&(n[c*o+d]=Math.min(O,f)*.1-2),f=O}}return n}const fr=Math.ceil(Q/8);function Jt(e,t,a){const r=(a>>3)*fr+(t>>3),o=e.address[r];if(!o)return e.base[r];const n=(a&7)*8+(t&7);return o>0?e.base[r]+e.bytes[(o-1)*64+n]:e.full[(-o-1)*64+n]}const Re=4,G=Re*I+4,F=G*2+1;(-j.north*I-G)*Q+-j.west*I-G;const _e=2,ge=(Re-_e)*I,qe=F-ge,dr=[[ge,ge,qe,qe]],hr=[[0,0,F,ge],[0,ge,ge,qe],[qe,ge,F,qe],[0,qe,F,F]];function Va(e,t,a=new Int16Array(F*F)){const r=new Int8Array(e);let o=0;for(const[n,s,i,l]of t)for(let c=s;c<l;c++){let u=0,v=0;for(let h=c*F+n,f=c*F+i;h<f;h++){const d=c>s?a[h-F]:0;let m=r[o++];m===-128&&(m=r[o++]&255|r[o++]<<8),u=a[h]=m+u+d-v,v=d}}if(o!==r.length)throw Error("Invalid centre grid");return a}function vr(e){const t=new Map,a=Ha+1,r=new Float32Array(a*a).fill(-2);for(const{dx:o,dz:n}of Ba()){if(o>=Re||o+de<=-Re||n>=Re||n+de<=-Re){t.set(o+","+n,r);continue}const s=r.slice();t.set(o+","+n,s);for(let i=0;i<a;i++){const l=n*I+i*4;if(!(Math.abs(l)>G-4))for(let c=0;c<a;c++){const u=o*I+c*4;if(Math.abs(u)>G-4)continue;let v=32767;for(let h=-4;h<=4;h++){const f=(G+l+h)*F+G+u;for(let d=f-4;d<=f+4;d++)v=Math.min(v,e[d])}s[i*a+c]=v*.1-2}}}return t}let je;async function mr(e){if(typeof Worker>"u")return Ct(e);try{return await Oa(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?Ct(e):Ct(await ea())}}let K,se,yr,ze=Q,Ve=Xe,Qe=-j.west*I,kt=-j.north*I;async function ea(e="/terrain.bin"){return ir(e)}let B=!1,Ye=!1,st,At,tt=0;async function mt(e){const t=await ea(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(K=Va(t,dr),B=Ye=!0):({heights:K,blocks:se,regions:je}=await mr(t),B=Ye=!1),ze=B?F:Q,Ve=B?F:Xe,Qe=B?G:-j.west*I,kt=B?G:-j.north*I}async function Za(){const e=await ea("/surround.bin");Va(e,hr,K),je=void 0,Ye=!1,performance.mark("hsl-surround")}async function pr(){await gr(),Ye&&(st??(st=Za().catch(async()=>{try{await mt()}finally{st=void 0}})),await st)}function ya(e,t,a=!1){return Ye?(!st&&performance.now()>=tt&&pr().catch(()=>{tt=performance.now()+5e3}),e>=-_e&&e<_e&&t>=-_e&&t<_e):!B||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!At&&performance.now()>=tt&&(At=mt().catch(r=>{At=null,tt=performance.now()+5e3,console.warn("Regional terrain unavailable",r)})),!1)}function Ln(){return B}async function wr(){var e,t;if((e=Le)!=null&&e["/centre.bin"])try{await mt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Za();return}catch(a){console.warn("Loading full terrain",a)}return mt()}function gr(){return yr??(yr=wr().catch(e=>{console.warn("Terrain unavailable",e)}))}function re(e,t){return(se?Jt(se,e,t):K[t*ze+e])*.1}function Dt(e,t){if(!K&&!se)return 0;const a=e/R,r=t/R,o=Math.floor(a),n=Math.floor(r),s=a-o,i=r-n,l=o+Qe,c=n+kt;if(B&&(l<0||c<0||l>=ze||c>=Ve))return 0;const u=Math.max(0,Math.min(ze-1,l)),v=Math.max(0,Math.min(Ve-1,c));if(s===0&&i===0)return re(u,v);const h=l<0||l>=ze-1?u:u+1,f=c<0||c>=Ve-1?v:v+1,d=re(h,v),m=re(u,f);if(s+i<=1){const M=re(u,v);return M+(d-M)*s+(m-M)*i}const x=re(h,f);return x+(m-x)*(1-s)+(d-x)*(1-i)}let Wt;const Tn=e=>{Wt=e};function xr(e,t,a,r,o){const n=Dt(e,t);return Wt?Wt(e,t,n,a,r,o):n}let Xa,Qa;const br=(e,t)=>xr(e,t,Xa,Qa,4);function Fn(e,t){return Xa=e,Qa=t,br}function Cn(){if(B)return K.slice();const e=new Int16Array(F*F);if(!K&&!se)return e;for(let t=0;t<F;t++){const a=kt-G+t;if(se)for(let r=0;r<F;r++)e[t*F+r]=Jt(se,Qe-G+r,a);else{const r=a*ze+Qe-G;e.set(K.subarray(r,r+F),t*F)}}return e}function An(e,t){return B&&(je??(je=vr(K))),(je==null?void 0:je.get(e+","+t))??Na(B?null:K,e,t,se)}function Ue(e,t,a,r,o,n){return o+n<=1?e+(t-e)*o+(a-e)*n:r+(a-r)*(1-o)+(t-r)*(1-n)}function Pn(e,t,a){const r=e/R,o=t/R,n=Math.floor(r),s=Math.floor(o),i=r-n,l=o-s,c=.5/R,u=n+Qe,v=s+kt;if(!K&&!se||u<0||v<0||u>=ze-1||v>=Ve-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const h=re(u,v),f=re(u+1,v),d=re(u,v+1),m=re(u+1,v+1);return a[0]=Ue(h,f,d,m,i,l),a[1]=Ue(h,f,d,m,i+c,l)-Ue(h,f,d,m,i-c,l),a[2]=Ue(h,f,d,m,i,l+c)-Ue(h,f,d,m,i,l-c),!0}const Rn=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),qn=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Ya=19,jn=e=>e===Ya?1.42:2.11,Ka=3,Ja={value:[0,1,0]},St=new Fa(1,1);St.deleteAttribute("uv");St.deleteAttribute("normal");const eo=new bt({uniforms:{season:yo,crownRay:Ja},depthTest:!1,depthWrite:!1,transparent:!0,side:Zt,blending:La,blendSrc:ue,blendDst:ue,blendSrcAlpha:ue,blendDstAlpha:ue,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Ya}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Mr(){const e=new Ca(St,eo,1);return e.setColorAt(0,new Nt),e.frustumCulled=!1,e}function In(e){const t=new Ca(St,eo,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(Ka),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const Y=65;let $=it[0],yt=2048,xe=512;const H=new Aa(-1,1,-1,1,1,600);H.layers.set(1);H.up.set(0,0,-1);const ye=H.clone();ye.layers.set(Ka);const ta=new Pa({side:Zt});ta.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Oe=e=>new xt(yt,yt,{format:Mt,type:Ra,minFilter:J,magFilter:J,depthBuffer:!1,...e}),to=new ka;to.setAttribute("position",new Sa([-1,-1,0,3,-1,0,-1,3,0],3));const zr="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Lt(e,t){const a=new Vt(to,new bt({vertexShader:zr,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Ke=new dt(new Uint16Array(Y*Y),Y,Y,Mt,Ra);Ke.minFilter=Ke.magFilter=J;const T={city:{value:null},shade:{value:null},ground:{value:Ke},leap:{value:new fe},level:{value:0},base:{value:0},metre:{value:1/$},ray:{value:X.sunRay.value},power:{value:new fe},air:{value:new fe}},aa=Lt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:T.shade,leap:T.leap}),oa=Lt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(Y-1)/Y}+${.5/Y},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${po}.,floorY+1.2);
float own=roof(at);
if(level>${ct-1.5}){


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
}`,T),ao=e=>Lt(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:T.shade,metre:T.metre}),ra=ao("min"),na=ao("max"),he=new Po,sa=Lt(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:T.shade}),oo=Mr();let w,ro,no,$t=!0,so=0,q=0,W=0,U,pt=-1,Ae,Be;function io(){$t=!0,so=performance.now()}function co(e){Ht()&&(yt=1024,xe=256);const t=()=>new xt(xe*lt,xe*ct/lt,{depthBuffer:!1,minFilter:J,magFilter:J});w={city:Oe({depthBuffer:!0,minFilter:la,magFilter:la}),shades:[Oe(),Oe()],houses:Oe(),shown:Oe({format:qa}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Ie.cityFrame.value.w=0,q=W=0,pt=-1,be=void 0,io()}),ro=He(e,[aa,ra,na],he,w.shades[0]).then(()=>He(e,[oa],he,w.glow[0])).then(()=>He(e,[sa,oo],he,w.shown)).then(()=>{no=!0})}function Dn(e){return w||co(e),{linked:ro,camera:he,casters:{material:ta,camera:H,target:w.city},draws:[[aa,w.houses],[ra,w.houses],[na,w.houses],[oa,w.glow[0]],[sa,w.shown],[oo,w.shown]]}}let ne,V,be;const Pt=(e,t)=>e.every((a,r)=>a===t[r]);function Wn(e,t=2500){return V==null||V(),ne=e,new Promise(a=>{const r=setTimeout(()=>V==null?void 0:V(),t);V=()=>{clearTimeout(r),ne=V=void 0,a()}})}const kr=()=>be&&X.dayMix.value===1&&Pt(be.ray,X.sunRay.value)&&Pt(be.sun,X.sunLight.value)&&Pt(be.air,X.skyLight.value),De=4;function Sr(e,t=$){const a=e%De,r=Math.floor(e/De),o=t/De,n=a*o-t/2,s=t/2-r*o;return{column:a,row:r,left:n,right:n+o,bottom:s,top:s-o}}function Lr(e,t){const a=Math.floor(Dt(e,t)/5)*5-5;U={x:e-$/2,z:t-$/2,size:$,base:Math.max(-4,Math.min(a,0))};for(let r=0,o=0;r<Y;r++)for(let n=0;n<Y;n++,o++)Ke.image.data[o]=Ro.toHalfFloat(Dt(U.x+n*$/(Y-1),U.z+r*$/(Y-1)));Ke.needsUpdate=!0,H.position.set(e,400,t),H.lookAt(e,0,t),H.updateMatrixWorld(),T.metre.value=1/$}function Tr(e,t,a){const{column:r,row:o,left:n,right:s,bottom:i,top:l}=Sr(a),c=yt/De;Object.assign(H,{left:n,right:s,bottom:i,top:l}),H.updateProjectionMatrix();const{overrideMaterial:u,background:v}=t,h=e.getClearColor(new Nt),f=e.getClearAlpha();t.overrideMaterial=ta,t.background=null,e.setClearColor(0,1),w.city.viewport.set(r*c,o*c,c,c),w.city.scissor.copy(w.city.viewport),w.city.scissorTest=!0,e.setRenderTarget(w.city);try{e.render(t,H)}finally{e.setClearColor(h,f),Object.assign(t,{overrideMaterial:u,background:v})}}function Fr(e){for(const[t,a,r]of[[ra,w.city,w.shades[0]],[na,w.shades[0],w.houses]]){const o=T.shade.value;T.shade.value=a.texture,e.setRenderTarget(r),e.render(t,he),T.shade.value=o}}function Cr(){pt=ne?-1:Se(),be=ne;const e=ne??{ray:X.sunRay.value,sun:X.sunLight.value,air:X.skyLight.value};T.ray.value=[...e.ray],T.city.value=w.houses.texture,T.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),T.air.value.set(...e.air).multiplyScalar(.34),T.base.value=U.base}function Ar(e){const[t,a,r]=T.ray.value,o=Math.max(.001,Math.hypot(t,r)),n=Math.max(.02,a)/o,s=U.size/it[0],i=Math.min(11,Math.ceil(Math.log2(90/n/s)));let l=W?T.shade.value:w.houses.texture;const[c,u]=w.shades;for(const v=Math.min(i,W+2);W<v;W++){const h=W,f=i-1-h&1?c:u,d=s*2**h;T.shade.value=l,T.leap.value.set(t/o*d/U.size,r/o*d/U.size,d*n),e.setRenderTarget(f),e.render(aa,he),l=f.texture}return T.shade.value=l,W<i?!1:(W=0,!0)}function Pr(e,t){const{autoClear:a}=e,{background:r}=t,{size:o}=U;Object.assign(ye,{left:-o/2,right:o/2,bottom:o/2,top:-o/2}),ye.position.copy(H.position),ye.quaternion.copy(H.quaternion),ye.updateMatrixWorld(),ye.updateProjectionMatrix(),Ja.value=T.ray.value,e.setRenderTarget(w.shown),e.render(sa,he),e.autoClear=!1,t.background=null;try{e.render(t,ye)}finally{e.autoClear=a,t.background=r}}function Et(e){const t=[900,2e3];let a=it.indexOf($);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return it[a]}function pa(e,t,a){const r=e-t,o=Math.abs(r)<1.5*a?.75*r:0;return Math.round((e+o)/a*4)*a/4}let Ut=!1;function $n(e,t,a,r,o,n,s){s?{x:a,z:r,range:o}=s:Ut&&Math.max(Math.abs(a-Ae),Math.abs(r-Be))>$/8&&(q=W=0),Ut=!!s,q&&Et(o)!==$&&(q=W=0);for(let i=0;i<3;i++)if(qr(e,t,a,r,o,n),!q||!Ie.cityFrame.value.w||Ie.cityFrame.value.w===1/$)return}function Rr(e,t,a){const r=a/2/g,o=e/g,n=t/g;return ya(o-r,n-r)&&ya(o+r,n+r)}function qr(e,t,a,r,o,n){if(!X.dayMix.value&&!ne||!q&&!Rr(a,r,Et(o))||(w||co(e),!no)||Ut&&q===2+ct)return;const s=e.getRenderTarget();if(!q){const i=Et(o),l=i/16,c=Ae===void 0||i!==$||Math.max(Math.abs(a-Ae),Math.abs(r-Be))>l,u=performance.now()-so>(U?400:0);if(n&&U&&i===$)return;if($t&&u||c)c&&(Ae=pa(a,Ae,l),Be=pa(r,Be,l),$=i),$t=!1,q=1;else if(ne?be!==ne:pt!==Se()){if(!ne&&kr())return void(pt=Se());q=2}else return void(V==null?void 0:V())}if(q===1)W||Lr(Ae,Be),Tr(e,t,W),++W===De*De&&(W=0,Fr(e),q=2);else if(q===2)W||Cr(),Ar(e)&&(q=3);else{const i=q-3,l=w.glow[1];T.level.value=i;const c=i%lt,u=Math.floor(i/lt);l.viewport.set(c*xe,u*xe,xe,xe),e.setRenderTarget(l);const v=e.autoClear;e.autoClear=!1,e.render(oa,he),e.autoClear=v,++q===3+ct&&(q=0,w.glow.reverse(),Ie.cityGlow.value=l.texture,Pr(e,t),Ie.cityShade.value=w.shown.texture,Ie.cityFrame.value.set(U.x,U.z,U.base,1/U.size),Je())}e.setRenderTarget(s)}const jr=3,Ir=3,ke=jr*Ir,wt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(ke*4)},castBody:{value:new Float32Array(ke*4)},castRoof:{value:new Float32Array(ke*4)}},Dr=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${ke}],castBody[${ke}],castRoof[${ke}];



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
}`;function En(){wt.castCount.value=0,wt.castTop.value=-1e4}const wa=3.27;function Un({x:e,z:t,yaw:a,level:r,slope:o,hinges:n,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:v,castRoof:h}=wt,f=s.length/2,d=Math.tan(o),m=s.rail;c.value=Math.max(c.value,r+wa+f*Math.abs(d));const x=m?[-f,m.front.pivot,m.rear.pivot,f]:[-f,f];for(let M=1;M<x.length&&l.value<ke;M++){const C=(x[M-1]+x[M])/2,O=(x[M]-x[M-1])/2,A=Wo(m,C),P=A&&(n==null?void 0:n[A.lane])||0,y=(A==null?void 0:A.pivot)??0,k=Math.sin(P)*(C-y),z=Math.cos(P)*(C-y)+y,S=Math.cos(a),b=Math.sin(a),E=4*l.value++;u.value.set([e+S*k+b*z,t-b*k+S*z,Math.cos(a+P),Math.sin(a+P)],E),v.value.set([s.width/2,O,r-z*d,d],E),h.value.set([wa,Math.hypot(s.width/2,O),i,0],E)}}const L=new Aa(-1,1,1,-1,.5,2400),Ot=new fe,lo=new Ta;L.layers.set(1);let ga;function Wr(){if(ga===Se())return;ga=Se();const[e,t,a]=X.sunRay.value;Ot.set(e,Math.max(t,.05),a).normalize(),L.position.copy(Ot),L.lookAt(0,0,0),lo.copy(L.quaternion).invert(),ve=!0}const uo=new Pa({side:Zt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),pe={sunScroll:{value:new ft},sunDepth:{value:null},sunMatrix:{value:new me},sunParams:{value:new fe(0,0,0)},sunSoft:{value:new ft},...wt},On=`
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
${Dr}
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
`;function $r(e,t,a,r,o){const n=e>0?8-e:0,s=t>0?8-t:0;e&&xa(n,0,Math.abs(e),8,a,r,o),t&&xa(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),a,r,o)}function xa(e,t,a,r,o,n,s){for(let i=t;i<t+r;){const l=i+n&7,c=Math.min(8-l,t+r-i);for(let u=e;u<e+a;){const v=u+o&7,h=Math.min(8-v,e+a-u);s(u,i,v,l,h,c),u+=h}i+=c}}let at,ot,ba,_t=850,fo=!1;function ho(){const e=Ht()?1024:2048,t=new za(e,e,qo);return t.wrapS=t.wrapT=jt,t.compareFunction=jo,t.magFilter=t.minFilter=J,new xt(e,e,{format:Mt,depthTexture:t})}const _n=()=>({material:uo,camera:L,target:D??ho()});let D,ve=!0,Bt,Gt,we;const le=new fe;function Bn(e=!1){e||io(),ve=!0}function Gn(e,t,a,r,o,n=!1){const s=pe.sunParams.value,i=wo(),l=ce.value&&X.sunLight.value[0]>0;if(s.z=l?1-ja.smoothstep(o,i?850:1900,i?1550:3e3):0,!s.z)return;Wr();const c=fo&&o<_t;if(n&&D&&we&&!c&&!ve)return;D||(D=ho(),D.width===1024&&(_t=1300),s.x=1/D.width,e.domElement.addEventListener("webglcontextrestored",()=>{ve=!0}));const u=o<86||we===160&&o<116,v=o>440||we===1024&&o>=300,h=!i&&D.width>=2048&&o>(we===2048?620:760),f=u?160:h?2048:v?1024:448,d=f/8;le.set(a,18,r).applyQuaternion(lo);const m=Math.round(le.x/d)*d,x=Math.round(le.y/d)*d;!ve&&!c&&Bt===m&&Gt===x&&we===f||Er(e,t,m,x,f,o)}function Er(e,t,a,r,o,n){const s=pe.sunParams.value,i=o/8,l=(a-Bt)/i,c=(r-Gt)/i,u=!ve&&o===we&&o>=1024&&Math.abs(a-at)<=o&&Math.abs(r-ot)<=o&&n>=_t&&Math.abs(le.z-ba)<400&&Math.abs(l)+Math.abs(c)===1;u||(at=a,ot=r,ba=le.z,L.far=o>1024?6400:2400,le.set(a,r,le.z).applyQuaternion(L.quaternion),L.position.copy(le).addScaledVector(Ot,L.far/2),L.updateMatrixWorld());const v=(a-at)/i&7,h=(r-ot)/i&7,f=a-at-o/2,d=r-ot-o/2,m=D.width/8;function x(P,y,k,z){L.left=f+P*i,L.bottom=d+y*i,L.right=L.left+k*i,L.top=L.bottom+z*i,L.updateProjectionMatrix()}function M(P,y,k,z,S,b){x(P,y,S,b),D.viewport.set(k*m,z*m,S*m,b*m),D.scissor.copy(D.viewport),D.scissorTest=u,e.setRenderTarget(D),e.render(t,L)}ve=!1;const C=e.getRenderTarget(),O=t.overrideMaterial,A=t.background;try{t.background=null,t.overrideMaterial=uo,u?$r(l,c,v,h,M):M(0,0,0,0,8,8),x(0,0,8,8),pe.sunScroll.value.set(v/8,h/8),s.y=o/D.width*1.35,o>448||go("soft")?pe.sunSoft.value.set(0,0):pe.sunSoft.value.set(.42/o,16/(L.far-L.near)),pe.sunMatrix.value.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),fo=u,Bt=a,Gt=r,we=o,pe.sunDepth.value=D.depthTexture}catch(P){throw ve=!0,P}finally{e.setRenderTarget(C),t.overrideMaterial=O,t.background=A}}const vo={value:new Ia},et=[.905,-.426,5.2];let _=et,Z=et,N=et[2],Rt;function mo(){vo.value.set(Z[0],Z[1],(.003+.00512*N)/.0296,Math.sqrt(N/et[2]))}mo();function Hn({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){_=et;return}const a=e*Math.PI/180;_=[...Number.isFinite(e)&&t>0?[-Math.sin(a),Math.cos(a)]:Z.slice(0,2),Math.min(18,Math.max(0,t))]}function Ur(e){const t=Rt===void 0?1/0:Math.min(.1,Math.max(0,e-Rt));if(Rt=e,Z===_&&N===_[2])return!1;const a=Z[0]*_[0]+Z[1]*_[1]<.985,r=a?0:_[2];return N+=Math.min(Math.abs(r-N),1.6*t)*Math.sign(r-N),t===1/0&&(N=_[2]),(!a||!N||t===1/0)&&(a?Z=_:N===_[2]&&(_=Z=[Z[0],Z[1],N])),mo(),Z===_&&N===_[2]}const Or=`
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
${xo}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,qt=4,Pe={seaIce:ko,seaWind:vo,waveField:{value:null},ferries:{value:Array.from({length:qt},()=>new Ia)},bends:{value:new Float32Array(qt)},speeds:{value:new Float32Array(qt)},boatCount:{value:0}};function Nn(e,t,a){Ur(So.value)&&Lo();let r=0;for(const o of e){if(o.mode!=="ferry"||Math.hypot(t-o.x,a-o.z)>3800)continue;const n=(o.angle+(o.reverse?180:0))*Math.PI/180;if(Pe.ferries.value[r].set(o.x,o.z,-Math.sin(n),Math.cos(n)),Pe.bends.value[r]=o.bend||0,Pe.speeds.value[r]=ja.smoothstep(o.speed||0,.35,5.6),++r===Pe.ferries.value.length)break}Pe.boatCount.value=r}const _r=`
uniform vec3 skyFire;
${bo}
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
`;async function Br(){try{return await Oa(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Vn(e){const t=new dt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=jt,t.generateMipmaps=!0,t.anisotropy=Ht()?1:2,t.magFilter=J,t.minFilter=Io,t.needsUpdate=!0,Pe.waveField.value=t,Br().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let r=8125;for(let s=0;s<a.length;s++)r=Math.imul(r,1664525)+1013904223>>>0,a[s]=r>>>24;const o=new dt(a,256,256,Mt);o.wrapS=o.wrapT=jt,o.generateMipmaps=!0,o.magFilter=J,o.minFilter=Do,o.needsUpdate=!0;const n=new Vt(new Fa(2,2),new bt({depthWrite:!1,uniforms:{daylight:ce,grain:{value:o},...zo},vertexShader:`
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
      ${Or}
      ${_r}
      ${Mo}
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
}`}));return n.renderOrder=100,n.frustumCulled=!1,n.userData.first=!0,e.add(n),o}const rt=192,gt=new dt(new Uint8Array(rt*rt*4),rt,rt,qa);gt.minFilter=gt.magFilter=J;gt.needsUpdate=!0;const Zn={lampField:{value:gt},lampCorner:{value:new ft(1e6,1e6)}},Xn={points:null,count:0},Qn={walls:new Map,doors:new Map,stale:!1},Yn=`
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
`;function Gr({crop:e,yaw:t,pitchX:a,pitchZ:r,canopies:o,groups:n,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:v,metresPerPixel:h}=e,f=u*h,d=v*h,m=$e(l,c);if($e(l+f,c+d)!==m)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||$e(i.x,i.z)!==m||i.patches.some(y=>y.length!==4||!y.every(Number.isFinite)||!(y[2]>0&&y[3]>0)))throw Error("Invalid market apron");const x=[],M=Math.cos(t),C=Math.sin(t);for(const[y,k,z,S="south"]of n){const b=z.split("/");if(S!=="north"&&S!=="south")throw Error("Invalid stall facing");b.forEach((E,oe)=>{for(let ee=0;ee<E.length;ee++){const Te=E[ee];if(Te===" ")continue;const Fe=o[Te];if(!Fe||!["produce","textiles"].includes(Fe.goods))throw Error("Unknown stall design "+Te);const We=(ee-(E.length-1)*.5)*a,ia=(oe-(b.length-1)*.5)*r,Tt=l+y*h+We*M+ia*C,Ft=c+k*h+ia*M-We*C;if(!(Tt>=l&&Tt<l+f&&Ft>=c&&Ft<c+d))throw Error("Stall outside market crop");const ca=oe===0&&(b.length>1||S==="north")?-1:1;x.push({x:Tt,z:Ft,canopy:Fe,yaw:t,front:ca,heading:t+(ca<0?Math.PI:0)})}})}if(!x.length)throw Error("Empty market");for(const y of s){const[k,z,S,b]=y;if(y.length!==6||!y.every(Number.isFinite)||k===S&&z===b)throw Error("Invalid market lane");if($e(k,z)!==m||$e(S,b)!==m)throw Error("Market lane outside tile")}function O(y,k,z,S,b){const E=b+Math.abs(z),oe=b+Math.abs(S);if(y+E<=l||k+oe<=c||y-E>=l+f||k-oe>=c+d)return!1;const ee=b*(Math.abs(z)+Math.abs(S));for(const Te of x){const Fe=Te.x-y,We=Te.z-k;if(Math.abs(Fe)<E&&Math.abs(We)<oe&&(!ee||Math.abs(Fe*S-We*z)<ee))return!0}return!1}function A(y,k,z=1.92){return O(y,k,0,0,z)}function P({x:y,z:k,dx:z,dz:S,offset:b,length:E}){const oe=z*E/2,ee=S*E/2;return O(y+S*b+oe,k-z*b+ee,oe,ee,2.4)}return{tile:m,frame:{x:l,z:c,width:f,depth:d},apron:i,yaw:t,stalls:x,lanes:s,obstructed:A,crossesStalls:P}}const Hr={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Kn=Gr(Hr);export{Pe as $,Vo as A,No as B,an as C,nt as D,Ga as E,gn as F,bn as G,tn as H,xn as I,ur as J,pn as K,wn as L,Mn as M,zn as N,Hr as O,Fn as P,va as Q,vo as R,Xn as S,Qn as T,_a as U,kn as V,Jr as W,Ne as X,qn as Y,en as Z,Hn as _,Wn as a,Yt as a0,yn as a1,Wa as a2,Ze as a3,un as a4,fn as a5,dn as a6,Ce as a7,ln as a8,tr as a9,mn as aA,ir as aB,jn as aC,Je as aD,ya as aE,Tn as aF,nn as aG,on as aH,Vn as aI,gr as aJ,Gn as aK,$n as aL,Nn as aM,cn as aa,sn as ab,Qr as ac,En as ad,Un as ae,Kr as af,Yo as ag,Yr as ah,It as ai,ae as aj,ie as ak,j as al,Ba as am,de as an,hn as ao,sr as ap,Ln as aq,vn as ar,An as as,Ha as at,I as au,Pn as av,qt as aw,Rn as ax,Ya as ay,In as az,Ea as b,Dn as c,Cn as d,Or as e,On as f,Yn as g,Dt as h,Bn as i,Zn as j,pe as k,pr as l,Kn as m,$e as n,xr as o,Ko as p,He as q,rn as r,_n as s,g as t,Qt as u,Sn as v,Oa as w,_r as x,Xo as y,Zo as z};
