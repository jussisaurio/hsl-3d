import{b as ce,H as Se,h as po,s as Y,P as ct,n as Gt,e as Ie,Q as wo,R as lt,T as ut,V as go,W as xo,X as bo,k as Mo,Y as zo,i as ko,Z as So,w as Lo,N as To}from"./three-DWl1UGjk.js";import{C as Nt,ck as Fo,b as bt,K as ee,ai as ka,am as Co,aa as Sa,an as La,ac as Zt,a8 as Mt,z as ue,Z as ft,aT as Ta,aN as Ao,M as me,a9 as dt,cy as Fa,g as fe,au as Po,b0 as Ca,D as Vt,co as Aa,ap as Pa,cF as Ra,az as ht,bc as zt,H as qa,cB as Ro,cP as qo,ax as ja,T as la,cf as Ia,aF as jo,I as It,a0 as Io,V as Da,L as Do,cQ as Wo}from"./core-BRgaDBVu.js";import Le from"/hsl-3d/assets/data-9ec3210260ed36881fab2177.js";import{h as $o}from"./coach-BDmE-_2G.js";const Eo=14,Uo=9327,Oo=4742,_o=1216,Bo=16,Ho=2,Go={west:-4,east:4,north:-3,south:4},No={west:-23,east:17,north:-22,south:10},Xt={zoom:Eo,originX:Uo,originZ:Oo,tileSize:_o,terrainStep:Bo,roofStep:Ho,bundledBounds:Go,bounds:No},{zoom:Dt,originX:oe,originZ:ie,tileSize:M,terrainStep:P,roofStep:Qr}=Xt,Kr=Object.freeze(Xt.bundledBounds),Jr=M/2,I=Object.freeze(Xt.bounds),Ce=Object.freeze([I.west*M,I.east*M,I.north*M,I.south*M]),Ze=2**Dt,kt=Ze/2,Zo=e=>(e/360*Ze+kt-oe)*M,Vo=e=>(kt*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-ie)*M,Xo=e=>Math.atan(Math.sinh(Math.PI*(1-(ie+e/M)/kt)))*180/Math.PI,Yo=e=>(e/M+oe-kt)*360/Ze;function en(e,t){return[Zo(t),Vo(e)]}function tn(e,t){return[Xo(t),Yo(e)]}function Yt(e,t){return oe+e+"-"+(ie+t)}function $e(e,t){return Yt(Math.floor(e/M),Math.floor(t/M))}const an=Yt(0,0);function on(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const a=Number(t[1]),o=Number(t[2]);if(a>=Ze||o>=Ze)throw new RangeError("Tile outside grid "+e);return[a-oe,o-ie]}const Wa="/detail-index.pack";function Qo(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function Ko(e,t,a=Wa){let o;return function(){return o??(o=t(a).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const s=await n.json();Object.assign(e,s)}).catch(n=>{throw o=void 0,n}))}}var za;const He=((za=Le)==null?void 0:za[Wa])&&Ko(Le,Ua);function rn(){He==null||He().catch(()=>{})}function $a(e){return!Le||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(Le[e]??e.slice(1))}let Ea=!0;queueMicrotask(()=>{Ea=!1});async function Ua(e,t){var r,n;Ea&&await Promise.resolve(),He&&!Le[e]&&Qo(e)&&((r=t==null?void 0:t.signal)==null||r.throwIfAborted(),await He(),(n=t==null?void 0:t.signal)==null||n.throwIfAborted());const a=$a(e),o=await globalThis.fetch(a,t);return!Le||!o.ok||a===e||!a.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}const ua=new WeakSet;let fa=-1/0;async function Jo(e,t,a=4e3){var r;const o=performance.now()+a;for(let n;(n=performance.now())<o&&e.info.programs.includes(t);){if(ua.has(t))return!0;n-fa>6&&t.isReady()&&(fa=n,t.getUniforms()&&ua.add(t)),(r=e.adopt)==null||r.call(e),await new Promise(requestAnimationFrame)}return!1}async function Ge(e,t,a,o){const r=e.getRenderTarget();e.setRenderTarget(o);try{for(const n of t)e.compile(n,a)}finally{e.setRenderTarget(r)}await Promise.all(t.map(({material:n})=>Jo(e,e.properties.get(n).currentProgram)))}class er extends Fo{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Ve=new er;let vt=0;function Je(){vt++}const nn=()=>vt;Ve.addEventListener("childadded",Je);Ve.addEventListener("childremoved",Je);const tr=24;function ar(){return ce.value?18:34}const ae=new fe;function or(e,t,a,o,r){const n=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],c=1/s[5],l=Math.abs(n[9])+Math.abs(n[1])*i+Math.abs(n[5])*c;ae.subVectors(e.position,t);const u=Math.abs(ae.x*n[0]+ae.y*n[1]+ae.z*n[2]),h=Math.abs(ae.x*n[4]+ae.y*n[5]+ae.z*n[6]),f=Math.abs(ae.x*n[8]+ae.y*n[9]+ae.z*n[10]),y=(e.position.y-150)/l-f;return Math.max(a*(u/i+f),o*(h/c+f))<2*(r-2)*y}function rr(){}function nr({child:e}){e.updateMatrixWorld(!0),Je()}function sn(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=rr,e.addEventListener("childadded",nr),e.addEventListener("childremoved",Je)}let d;function da(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?ue:ft,e.blendDstAlpha=t?ft:ue}const ha=new Nt;function Oa(){const e=new bt(1,1,{depthTexture:new ka(1,1,Co),minFilter:ee,magFilter:ee}),t=new Sa;t.setAttribute("position",new La([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Zt(t,new Mt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new dt},border:{value:0},cubic:{value:!1},toOld:{value:new me},toNew:{value:new me},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Ao,alphaToCoverage:!0,blending:Ta,blendSrc:ue,blendDst:ft,blendSrcAlpha:ft,blendDstAlpha:ue}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new me,view:new me,stamp:-1/0,lens:new Po,eye:new fe,orientation:new Fa,previous:new me,current:new me,remaining:0}}async function cn(e,t,a,o){d||(d=Oa(),t.add(d.copy)),o!==null&&await Ge(e,[d.copy],a,d.target),o!==void 0&&await Ge(e,[d.copy],a,o)}function ln(e){d!=null&&d.borrowed&&d.full===e&&(d.version=-1)}function va(e,t,a,o,r){const{copy:n,target:s}=d,{uniforms:i}=n.material;try{e.setRenderTarget(o||s);const c=e.getClearAlpha();e.getClearColor(ha),e.setClearColor(0,0);try{e.render(Ve,a)}finally{e.setClearColor(ha,c)}o&&!r&&(e.setRenderTarget(s),i.image.value=o.texture,i.depths.value=o.depthTexture,n.visible=!0,da(n.material,!0),e.render(n,t))}catch(c){throw d.version=-1,c}finally{e.setRenderTarget(o),n.visible=!1,da(n.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,n.material.uniformsNeedUpdate=!0}}function un(e,t,a,o,r=null,n=!1,s=490,{width:i,height:c,part:l,renew:u}=e.domElement){var q;d||(d=Oa(),t.add(d.copy));const{copy:h,target:f,projection:y,view:v}=d,m=h.material.uniforms,x=!!r&&n,g=r?n?ar():0:ce.value?0:tr,F=i+2*g,W=c+2*g,A=r?i:F,R=r?c:W,p=d.full===r&&d.day===ce.value&&d.sky===Se()&&d.version===vt&&d.border===g&&f.width===A&&f.height===R&&y.equals(a.projectionMatrix)&&o>=d.stamp,z=p&&v.equals(a.matrixWorldInverse),w=g?d.lens:a;if(g&&!z){w.copy(a,!1);const O=w.projectionMatrix.elements;O[0]*=i/F,O[5]*=c/W,O[8]*=i/F,O[9]*=c/W,w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),d.current.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)}const k=n&&a.position.y>=500&&!((q=a.view)!=null&&q.enabled)&&(!!r||!ce.value),S=k&&p&&!z&&d.remaining>0&&o-d.stamp<37&&Math.abs(d.orientation.dot(a.quaternion))>.99999999&&d.eye.distanceTo(a.position)*c*a.projectionMatrix.elements[5]<(r?2*(g-2):40)*(a.position.y-150)&&or(a,d.eye,i,c,g);m.fresh.value=!S,m.border.value=g,m.cubic.value=x&&ce.value,S?(d.remaining--,m.toOld.value.multiplyMatrices(d.previous,d.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):z&&l&&r&&!g&&o-d.stamp<s?(u(l,a,d.lens,[r,f],i,c,()=>va(e,a,d.lens,r,!1)),e.setRenderTarget(r)):(!z||o-d.stamp>=s)&&(d.borrowed=x,d.border=g,f.setSize(A,R),m.inverseSize.value.set(1/F,1/W),d.remaining=k?2:0,d.eye.copy(a.position),d.orientation.copy(a.quaternion),d.previous.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),d.full=r,d.day=ce.value,d.sky=Se(),d.stamp=o,d.version=vt,y.copy(a.projectionMatrix),v.copy(a.matrixWorldInverse),va(e,a,w,r,x)),x&&(e.setRenderTarget(f),m.image.value=r.texture,m.depths.value=r.depthTexture,h.material.uniformsNeedUpdate=!0),Ve.visible=!1,h.visible=!0;try{return e.render(t,a),x?f:r}finally{Ve.visible=!0,h.visible=!1}}function ma(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const sr=3e4;async function _a(e,t,a=[],o){o==null||o.throwIfAborted();const r=e();let n,s;try{return await new Promise((i,c)=>{o&&(s=()=>c(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),r.onmessage=({data:l})=>i(l),ma(r,c),n=setTimeout(()=>c(Error("Worker job timed out")),sr),t instanceof Promise?t.then(l=>{r.onmessage&&!(o!=null&&o.aborted)&&r.postMessage(l,a)}).catch(c):t!==void 0&&r.postMessage(t,a)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(n),r.onmessage=null,ma(r,null),r.terminate()}}function ir(e){const t=globalThis.__hslBoot,a=$a(e),o=t==null?void 0:t.get(a);return o&&t.delete(a),o}async function cr(e){const t=await ir(e);if(t)return t;const a=await Ua(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Qt(e,t,a,o=a){if(![e,t,a,o].every(Number.isFinite)||a<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:o,u:r=>(r-e)/a,v:r=>(r-t)/o,x:r=>e+r*a,z:r=>t+r*o})}const Ba=Qt(Ce[0],Ce[2],Ce[1]-Ce[0],Ce[3]-Ce[2]),fn=Qt(-3600,-7800,12e3),dn=Qt(-2150,-1800,5200);function Kt(e,t=Dt){const a=2**(Dt-t);return{size:M*a,scale:a,west:Math.floor((oe+e.west/M)/a),north:Math.floor((ie+e.north/M)/a),east:Math.ceil((oe+e.x(1)/M)/a),south:Math.ceil((ie+e.z(1)/M)/a)}}function hn(e){const t=Kt(e),a=[];for(let o=t.north;o<t.south;o++)for(let r=t.west;r<t.east;r++){const n=r-oe,s=o-ie;a.push({key:Yt(n,s),u:e.u(n*M),v:e.v(s*M),width:M/e.width,height:M/e.height})}return a}const mt=11,vn=1024,Me=Kt(Ba,mt),mn=Me.size,de=Me.scale,yn={west:(Me.west*de-oe)*M,east:(Me.east*de-oe)*M,north:(Me.north*de-ie)*M},lr=Kt(Ba,mt-1);function pn(e,t,a){const o=e===mt?Me:e===mt-1?lr:null;return!!o&&t>=o.west&&t<o.east&&a>=o.north&&a<o.south}function Ha(){const{west:e,north:t,east:a,south:o}=Me,r=[];for(let n=e;n<a;n++)for(let s=t;s<o;s++){const i=n*de-oe,c=s*de-ie;r.push({key:n+"-"+s,dx:i,dz:c})}return r}const ur=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...ur,path:2,rail:3,transit:2});const nt=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),wn=30,gn=7.5,xn=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),bn="Street strips",Mn=6,Ga=65536,fr=1e3;new Set(Object.values(nt));const zn=e=>Math.floor(e/Ga),kn=e=>e%Ga/fr;nt.railway+"",nt.terminal+"",nt.kerb+"";const D=M/P,Ee=D+1;function Sn(e,t,a,o=new Float32Array(Ee*Ee)){for(let r=0;r<Ee;r++)for(let n=0;n<Ee;n++)o[r*Ee+n]=a(e*M+P*n,t*M+P*r);return o}function ya(e,t,a,o,r){return e+(t-e)*o+(a-e)*r}function Ln(e,t,a){const o=Math.floor(t/P)*P,r=Math.floor(a/P)*P,n=(t-o)/P,s=(a-r)/P,i=e(o+P,r),c=e(o,r+P);return n+s<=1?ya(e(o,r),i,c,n,s):ya(e(o+P,r+P),c,i,1-n,1-s)}const Q=(I.east-I.west)*D+1,Xe=(I.south-I.north)*D+1;function At(e){const t=new Int8Array(e),a=new Int16Array(Xe*Q);let o=0;for(let n=0;n<Xe;n++){let s=0,i=0;for(let c=n*Q;c<(n+1)*Q;c++){const l=n?a[c-Q]:0;let u=t[o++];u===-128&&(u=t[o++]&255|t[o++]<<8),s=a[c]=s+l-i+u,i=l}}if(o!==t.length)throw Error("Unexpected elevation grid size");const r=new Map;for(const{dx:n,dz:s}of Ha())r.set(n+","+s,Za(a,n,s));return{heights:a,regions:r}}const Na=D*de/4;function Za(e,t,a,o){const r=Na+1,n=new Float32Array(r*r);if(!e&&!o)return n.fill(-2);const s=(t-I.west)*D,i=(a-I.north)*D,c=new Int16Array(r+1);c.fill(32767);for(let l=-1;l<r;l++){const u=i+l*4,h=Math.max(u,0),f=Math.min(Xe-1,u+4);let y=32767;for(let v=-1;v<r;v++){const m=s+v*4,x=Math.max(m,0),g=Math.min(Q-1,m+4);let F=32767;for(let A=h;A<=f;A++){if(o){for(let p=x;p<=g;p++)F=Math.min(F,Jt(o,p,A));continue}const R=A*Q+g;for(let p=A*Q+x;p<=R;p++)F=Math.min(F,e[p])}const W=Math.min(c[v+1],F);c[v+1]=F,v>=0&&l>=0&&(n[l*r+v]=Math.min(W,y)*.1-2),y=W}}return n}const dr=Math.ceil(Q/8);function Jt(e,t,a){const o=(a>>3)*dr+(t>>3),r=e.address[o];if(!r)return e.base[o];const n=(a&7)*8+(t&7);return r>0?e.base[o]+e.bytes[(r-1)*64+n]:e.full[(-r-1)*64+n]}const Re=4,G=Re*D+4,C=G*2+1;(-I.north*D-G)*Q+-I.west*D-G;const _e=2,ge=(Re-_e)*D,qe=C-ge,hr=[[ge,ge,qe,qe]],vr=[[0,0,C,ge],[0,ge,ge,qe],[qe,ge,C,qe],[0,qe,C,C]];function Va(e,t,a=new Int16Array(C*C)){const o=new Int8Array(e);let r=0;for(const[n,s,i,c]of t)for(let l=s;l<c;l++){let u=0,h=0;for(let f=l*C+n,y=l*C+i;f<y;f++){const v=l>s?a[f-C]:0;let m=o[r++];m===-128&&(m=o[r++]&255|o[r++]<<8),u=a[f]=m+u+v-h,h=v}}if(r!==o.length)throw Error("Invalid centre grid");return a}function mr(e){const t=new Map,a=Na+1,o=new Float32Array(a*a).fill(-2);for(const{dx:r,dz:n}of Ha()){if(r>=Re||r+de<=-Re||n>=Re||n+de<=-Re){t.set(r+","+n,o);continue}const s=o.slice();t.set(r+","+n,s);for(let i=0;i<a;i++){const c=n*D+i*4;if(!(Math.abs(c)>G-4))for(let l=0;l<a;l++){const u=r*D+l*4;if(Math.abs(u)>G-4)continue;let h=32767;for(let f=-4;f<=4;f++){const y=(G+c+f)*C+G+u;for(let v=y-4;v<=y+4;v++)h=Math.min(h,e[v])}s[i*a+l]=h*.1-2}}}return t}let je;async function yr(e){if(typeof Worker>"u")return At(e);try{return await _a(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?At(e):At(await ea())}}let J,se,pr,ze=Q,Ne=Xe,Ye=-I.west*D,St=-I.north*D;async function ea(e="/terrain.bin"){return cr(e)}let H=!1,Qe=!1,st,Pt,tt=0;async function yt(e){const t=await ea(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(J=Va(t,hr),H=Qe=!0):({heights:J,blocks:se,regions:je}=await yr(t),H=Qe=!1),ze=H?C:Q,Ne=H?C:Xe,Ye=H?G:-I.west*D,St=H?G:-I.north*D}async function Xa(){const e=await ea("/surround.bin");Va(e,vr,J),je=void 0,Qe=!1,performance.mark("hsl-surround")}async function wr(){await xr(),Qe&&(st??(st=Xa().catch(async()=>{try{await yt()}finally{st=void 0}})),await st)}function pa(e,t,a=!1){return Qe?(!st&&performance.now()>=tt&&wr().catch(()=>{tt=performance.now()+5e3}),e>=-_e&&e<_e&&t>=-_e&&t<_e):!H||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!Pt&&performance.now()>=tt&&(Pt=yt().catch(o=>{Pt=null,tt=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Tn(){return H}async function gr(){var e,t;if((e=Le)!=null&&e["/centre.bin"])try{await yt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Xa();return}catch(a){console.warn("Loading full terrain",a)}return yt()}function xr(){return pr??(pr=gr().catch(e=>{console.warn("Terrain unavailable",e)}))}function re(e,t){return(se?Jt(se,e,t):J[t*ze+e])*.1}function Wt(e,t){if(!J&&!se)return 0;const a=e/P,o=t/P,r=Math.floor(a),n=Math.floor(o),s=a-r,i=o-n,c=r+Ye,l=n+St;if(H&&(c<0||l<0||c>=ze||l>=Ne))return 0;const u=Math.max(0,Math.min(ze-1,c)),h=Math.max(0,Math.min(Ne-1,l));if(s===0&&i===0)return re(u,h);const f=c<0||c>=ze-1?u:u+1,y=l<0||l>=Ne-1?h:h+1,v=re(f,h),m=re(u,y);if(s+i<=1){const g=re(u,h);return g+(v-g)*s+(m-g)*i}const x=re(f,y);return x+(m-x)*(1-s)+(v-x)*(1-i)}let it;const Fn=e=>{it=e};function br(e,t,a,o,r,n){const s=Wt(e,t);if(!it)return s;const i=it(e,t,s,a,o,r);if(n===void 0)return i;const c=it(e,t,s,void 0,void 0,r);return Math.abs(c-n)<Math.abs(i-n)?c:i}let Ya,Qa;const Mr=(e,t,a)=>br(e,t,Ya,Qa,4,a);function Cn(e,t){return Ya=e,Qa=t,Mr}function An(){if(H)return J.slice();const e=new Int16Array(C*C);if(!J&&!se)return e;for(let t=0;t<C;t++){const a=St-G+t;if(se)for(let o=0;o<C;o++)e[t*C+o]=Jt(se,Ye-G+o,a);else{const o=a*ze+Ye-G;e.set(J.subarray(o,o+C),t*C)}}return e}function Pn(e,t){return H&&(je??(je=mr(J))),(je==null?void 0:je.get(e+","+t))??Za(H?null:J,e,t,se)}function Ue(e,t,a,o,r,n){return r+n<=1?e+(t-e)*r+(a-e)*n:o+(a-o)*(1-r)+(t-o)*(1-n)}function Rn(e,t,a){const o=e/P,r=t/P,n=Math.floor(o),s=Math.floor(r),i=o-n,c=r-s,l=.5/P,u=n+Ye,h=s+St;if(!J&&!se||u<0||h<0||u>=ze-1||h>=Ne-1||i<=l||i>=1-l||c<=l||c>=1-l)return!1;const f=re(u,h),y=re(u+1,h),v=re(u,h+1),m=re(u+1,h+1);return a[0]=Ue(f,y,v,m,i,c),a[1]=Ue(f,y,v,m,i+l,c)-Ue(f,y,v,m,i-l,c),a[2]=Ue(f,y,v,m,i,c+l)-Ue(f,y,v,m,i,c-l),!0}const qn=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),jn=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Ka=19,In=e=>e===Ka?1.42:2.11,Ja=3,eo={value:[0,1,0]},Lt=new Ca(1,1);Lt.deleteAttribute("uv");Lt.deleteAttribute("normal");const to=new Mt({uniforms:{season:po,crownRay:eo},depthTest:!1,depthWrite:!1,transparent:!0,side:Vt,blending:Ta,blendSrc:ue,blendDst:ue,blendSrcAlpha:ue,blendDstAlpha:ue,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Ka}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function zr(){const e=new Aa(Lt,to,1);return e.setColorAt(0,new Nt),e.frustumCulled=!1,e}function Dn(e){const t=new Aa(Lt,to,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(Ja),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const K=65;let U=ct[0],pt=2048,xe=512;const N=new Pa(-1,1,-1,1,1,600);N.layers.set(1);N.up.set(0,0,-1);const ye=N.clone();ye.layers.set(Ja);const ta=new Ra({side:Vt});ta.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Oe=e=>new bt(pt,pt,{format:zt,type:qa,minFilter:ee,magFilter:ee,depthBuffer:!1,...e}),ao=new Sa;ao.setAttribute("position",new La([-1,-1,0,3,-1,0,-1,3,0],3));const kr="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Tt(e,t){const a=new Zt(ao,new Mt({vertexShader:kr,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const Ke=new ht(new Uint16Array(K*K),K,K,zt,qa);Ke.minFilter=Ke.magFilter=ee;const T={city:{value:null},shade:{value:null},ground:{value:Ke},leap:{value:new fe},level:{value:0},base:{value:0},metre:{value:1/U},ray:{value:Y.sunRay.value},power:{value:new fe},air:{value:new fe}},aa=Tt(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:T.shade,leap:T.leap}),oa=Tt(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(K-1)/K}+${.5/K},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${wo}.,floorY+1.2);
float own=roof(at);
if(level>${lt-1.5}){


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
}`,T),oo=e=>Tt(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:T.shade,metre:T.metre}),ra=oo("min"),na=oo("max"),he=new Ro,sa=Tt(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:T.shade}),ro=zr();let b,no,so,$t=!0,io=0,j=0,E=0,_,wt=-1,Ae,Be;function co(){$t=!0,io=performance.now()}function lo(e){Gt()&&(pt=1024,xe=256);const t=()=>new bt(xe*ut,xe*lt/ut,{depthBuffer:!1,minFilter:ee,magFilter:ee});b={city:Oe({depthBuffer:!0,minFilter:la,magFilter:la}),shades:[Oe(),Oe()],houses:Oe(),shown:Oe({format:ja}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Ie.cityFrame.value.w=0,j=E=0,wt=-1,be=void 0,co()}),no=Ge(e,[aa,ra,na],he,b.shades[0]).then(()=>Ge(e,[oa],he,b.glow[0])).then(()=>Ge(e,[sa,ro],he,b.shown)).then(()=>{so=!0})}function Wn(e){return b||lo(e),{linked:no,camera:he,casters:{material:ta,camera:N,target:b.city},draws:[[aa,b.houses],[ra,b.houses],[na,b.houses],[oa,b.glow[0]],[sa,b.shown],[ro,b.shown]]}}let ne,V,be;const Rt=(e,t)=>e.every((a,o)=>a===t[o]);function $n(e,t=2500){return V==null||V(),ne=e,new Promise(a=>{const o=setTimeout(()=>V==null?void 0:V(),t);V=()=>{clearTimeout(o),ne=V=void 0,a()}})}const Sr=()=>be&&Y.dayMix.value===1&&Rt(be.ray,Y.sunRay.value)&&Rt(be.sun,Y.sunLight.value)&&Rt(be.air,Y.skyLight.value),De=4;function Lr(e,t=U){const a=e%De,o=Math.floor(e/De),r=t/De,n=a*r-t/2,s=t/2-o*r;return{column:a,row:o,left:n,right:n+r,bottom:s,top:s-r}}function Tr(e,t){const a=Math.floor(Wt(e,t)/5)*5-5;_={x:e-U/2,z:t-U/2,size:U,base:Math.max(-4,Math.min(a,0))};for(let o=0,r=0;o<K;o++)for(let n=0;n<K;n++,r++)Ke.image.data[r]=qo.toHalfFloat(Wt(_.x+n*U/(K-1),_.z+o*U/(K-1)));Ke.needsUpdate=!0,N.position.set(e,400,t),N.lookAt(e,0,t),N.updateMatrixWorld(),T.metre.value=1/U}function Fr(e,t,a){const{column:o,row:r,left:n,right:s,bottom:i,top:c}=Lr(a),l=pt/De;Object.assign(N,{left:n,right:s,bottom:i,top:c}),N.updateProjectionMatrix();const{overrideMaterial:u,background:h}=t,f=e.getClearColor(new Nt),y=e.getClearAlpha();t.overrideMaterial=ta,t.background=null,e.setClearColor(0,1),b.city.viewport.set(o*l,r*l,l,l),b.city.scissor.copy(b.city.viewport),b.city.scissorTest=!0,e.setRenderTarget(b.city);try{e.render(t,N)}finally{e.setClearColor(f,y),Object.assign(t,{overrideMaterial:u,background:h})}}function Cr(e){for(const[t,a,o]of[[ra,b.city,b.shades[0]],[na,b.shades[0],b.houses]]){const r=T.shade.value;T.shade.value=a.texture,e.setRenderTarget(o),e.render(t,he),T.shade.value=r}}function Ar(){wt=ne?-1:Se(),be=ne;const e=ne??{ray:Y.sunRay.value,sun:Y.sunLight.value,air:Y.skyLight.value};T.ray.value=[...e.ray],T.city.value=b.houses.texture,T.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),T.air.value.set(...e.air).multiplyScalar(.34),T.base.value=_.base}function Pr(e){const[t,a,o]=T.ray.value,r=Math.max(.001,Math.hypot(t,o)),n=Math.max(.02,a)/r,s=_.size/ct[0],i=Math.min(11,Math.ceil(Math.log2(90/n/s)));let c=E?T.shade.value:b.houses.texture;const[l,u]=b.shades;for(const h=Math.min(i,E+2);E<h;E++){const f=E,y=i-1-f&1?l:u,v=s*2**f;T.shade.value=c,T.leap.value.set(t/r*v/_.size,o/r*v/_.size,v*n),e.setRenderTarget(y),e.render(aa,he),c=y.texture}return T.shade.value=c,E<i?!1:(E=0,!0)}function Rr(e,t){const{autoClear:a}=e,{background:o}=t,{size:r}=_;Object.assign(ye,{left:-r/2,right:r/2,bottom:r/2,top:-r/2}),ye.position.copy(N.position),ye.quaternion.copy(N.quaternion),ye.updateMatrixWorld(),ye.updateProjectionMatrix(),eo.value=T.ray.value,e.setRenderTarget(b.shown),e.render(sa,he),e.autoClear=!1,t.background=null;try{e.render(t,ye)}finally{e.autoClear=a,t.background=o}}function Et(e){const t=[900,2e3];let a=ct.indexOf(U);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return ct[a]}function wa(e,t,a){const o=e-t,r=Math.abs(o)<1.5*a?.75*o:0;return Math.round((e+r)/a*4)*a/4}let Ut=!1;function En(e,t,a,o,r,n,s){s?{x:a,z:o,range:r}=s:Ut&&Math.max(Math.abs(a-Ae),Math.abs(o-Be))>U/8&&(j=E=0),Ut=!!s,j&&Et(r)!==U&&(j=E=0);for(let i=0;i<3;i++)if(jr(e,t,a,o,r,n),!j||!Ie.cityFrame.value.w||Ie.cityFrame.value.w===1/U)return}function qr(e,t,a){const o=a/2/M,r=e/M,n=t/M;return pa(r-o,n-o)&&pa(r+o,n+o)}function jr(e,t,a,o,r,n){if(!Y.dayMix.value&&!ne||!j&&!qr(a,o,Et(r))||(b||lo(e),!so)||Ut&&j===2+lt)return;const s=e.getRenderTarget();if(!j){const i=Et(r),c=i/16,l=Ae===void 0||i!==U||Math.max(Math.abs(a-Ae),Math.abs(o-Be))>c,u=performance.now()-io>(_?400:0);if(n&&_&&i===U)return;if($t&&u||l)l&&(Ae=wa(a,Ae,c),Be=wa(o,Be,c),U=i),$t=!1,j=1;else if(ne?be!==ne:wt!==Se()){if(!ne&&Sr())return void(wt=Se());j=2}else return void(V==null?void 0:V())}if(j===1)E||Tr(Ae,Be),Fr(e,t,E),++E===De*De&&(E=0,Cr(e),j=2);else if(j===2)E||Ar(),Pr(e)&&(j=3);else{const i=j-3,c=b.glow[1];T.level.value=i;const l=i%ut,u=Math.floor(i/ut);c.viewport.set(l*xe,u*xe,xe,xe),e.setRenderTarget(c);const h=e.autoClear;e.autoClear=!1,e.render(oa,he),e.autoClear=h,++j===3+lt&&(j=0,b.glow.reverse(),Ie.cityGlow.value=c.texture,Rr(e,t),Ie.cityShade.value=b.shown.texture,Ie.cityFrame.value.set(_.x,_.z,_.base,1/_.size),Je())}e.setRenderTarget(s)}const Ir=3,Dr=3,ke=Ir*Dr,gt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(ke*4)},castBody:{value:new Float32Array(ke*4)},castRoof:{value:new Float32Array(ke*4)}},Wr=`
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
}`;function Un(){gt.castCount.value=0,gt.castTop.value=-1e4}const ga=3.27;function On({x:e,z:t,yaw:a,level:o,slope:r,hinges:n,layout:s,strength:i}){if(i<=0)return;const{castCount:c,castTop:l,castPose:u,castBody:h,castRoof:f}=gt,y=s.length/2,v=Math.tan(r),m=s.rail;l.value=Math.max(l.value,o+ga+y*Math.abs(v));const x=m?[-y,m.front.pivot,m.rear.pivot,y]:[-y,y];for(let g=1;g<x.length&&c.value<ke;g++){const F=(x[g-1]+x[g])/2,W=(x[g]-x[g-1])/2,A=$o(m,F),R=A&&(n==null?void 0:n[A.lane])||0,p=(A==null?void 0:A.pivot)??0,z=Math.sin(R)*(F-p),w=Math.cos(R)*(F-p)+p,k=Math.cos(a),S=Math.sin(a),q=4*c.value++;u.value.set([e+k*z+S*w,t-S*z+k*w,Math.cos(a+R),Math.sin(a+R)],q),h.value.set([s.width/2,W,o-w*v,v],q),f.value.set([ga,Math.hypot(s.width/2,W),i,0],q)}}const L=new Pa(-1,1,1,-1,.5,2400),Ot=new fe,uo=new Fa;L.layers.set(1);let xa;function $r(){if(xa===Se())return;xa=Se();const[e,t,a]=Y.sunRay.value;Ot.set(e,Math.max(t,.05),a).normalize(),L.position.copy(Ot),L.lookAt(0,0,0),uo.copy(L.quaternion).invert(),ve=!0}const fo=new Ra({side:Vt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),pe={sunScroll:{value:new dt},sunDepth:{value:null},sunMatrix:{value:new me},sunParams:{value:new fe(0,0,0)},sunSoft:{value:new dt},...gt},_n=`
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
${Wr}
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
`;function Er(e,t,a,o,r){const n=e>0?8-e:0,s=t>0?8-t:0;e&&ba(n,0,Math.abs(e),8,a,o,r),t&&ba(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),a,o,r)}function ba(e,t,a,o,r,n,s){for(let i=t;i<t+o;){const c=i+n&7,l=Math.min(8-c,t+o-i);for(let u=e;u<e+a;){const h=u+r&7,f=Math.min(8-h,e+a-u);s(u,i,h,c,f,l),u+=f}i+=l}}let at,ot,Ma,_t=850,ho=!1;function vo(){const e=Gt()?1024:2048,t=new ka(e,e,jo);return t.wrapS=t.wrapT=It,t.compareFunction=Io,t.magFilter=t.minFilter=ee,new bt(e,e,{format:zt,depthTexture:t})}const Bn=()=>({material:fo,camera:L,target:$??vo()});let $,ve=!0,Bt,Ht,we;const le=new fe;function Hn(e=!1){e||co(),ve=!0}function Gn(e,t,a,o,r,n=!1){const s=pe.sunParams.value,i=go(),c=ce.value&&Y.sunLight.value[0]>0;if(s.z=c?1-Ia.smoothstep(r,i?850:1900,i?1550:3e3):0,!s.z)return;$r();const l=ho&&r<_t;if(n&&$&&we&&!l&&!ve)return;$||($=vo(),$.width===1024&&(_t=1300),s.x=1/$.width,e.domElement.addEventListener("webglcontextrestored",()=>{ve=!0}));const u=r<86||we===160&&r<116,h=r>440||we===1024&&r>=300,f=!i&&$.width>=2048&&r>(we===2048?620:760),y=u?160:f?2048:h?1024:448,v=y/8;le.set(a,18,o).applyQuaternion(uo);const m=Math.round(le.x/v)*v,x=Math.round(le.y/v)*v;!ve&&!l&&Bt===m&&Ht===x&&we===y||Ur(e,t,m,x,y,r)}function Ur(e,t,a,o,r,n){const s=pe.sunParams.value,i=r/8,c=(a-Bt)/i,l=(o-Ht)/i,u=!ve&&r===we&&r>=1024&&Math.abs(a-at)<=r&&Math.abs(o-ot)<=r&&n>=_t&&Math.abs(le.z-Ma)<400&&Math.abs(c)+Math.abs(l)===1;u||(at=a,ot=o,Ma=le.z,L.far=r>1024?6400:2400,le.set(a,o,le.z).applyQuaternion(L.quaternion),L.position.copy(le).addScaledVector(Ot,L.far/2),L.updateMatrixWorld());const h=(a-at)/i&7,f=(o-ot)/i&7,y=a-at-r/2,v=o-ot-r/2,m=$.width/8;function x(R,p,z,w){L.left=y+R*i,L.bottom=v+p*i,L.right=L.left+z*i,L.top=L.bottom+w*i,L.updateProjectionMatrix()}function g(R,p,z,w,k,S){x(R,p,k,S),$.viewport.set(z*m,w*m,k*m,S*m),$.scissor.copy($.viewport),$.scissorTest=u,e.setRenderTarget($),e.render(t,L)}ve=!1;const F=e.getRenderTarget(),W=t.overrideMaterial,A=t.background;try{t.background=null,t.overrideMaterial=fo,u?Er(c,l,h,f,g):g(0,0,0,0,8,8),x(0,0,8,8),pe.sunScroll.value.set(h/8,f/8),s.y=r/$.width*1.35,r>448||xo("soft")?pe.sunSoft.value.set(0,0):pe.sunSoft.value.set(.42/r,16/(L.far-L.near)),pe.sunMatrix.value.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ho=u,Bt=a,Ht=o,we=r,pe.sunDepth.value=$.depthTexture}catch(R){throw ve=!0,R}finally{e.setRenderTarget(F),t.overrideMaterial=W,t.background=A}}const mo={value:new Da},et=[.905,-.426,5.2];let B=et,X=et,Z=et[2],qt;function yo(){mo.value.set(X[0],X[1],(.003+.00512*Z)/.0296,Math.sqrt(Z/et[2]))}yo();function Nn({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){B=et;return}const a=e*Math.PI/180;B=[...Number.isFinite(e)&&t>0?[-Math.sin(a),Math.cos(a)]:X.slice(0,2),Math.min(18,Math.max(0,t))]}function Or(e){const t=qt===void 0?1/0:Math.min(.1,Math.max(0,e-qt));if(qt=e,X===B&&Z===B[2])return!1;const a=X[0]*B[0]+X[1]*B[1]<.985,o=a?0:B[2];return Z+=Math.min(Math.abs(o-Z),1.6*t)*Math.sign(o-Z),t===1/0&&(Z=B[2]),(!a||!Z||t===1/0)&&(a?X=B:Z===B[2]&&(B=X=[X[0],X[1],Z])),yo(),X===B&&Z===B[2]}const _r=`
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


grade*=1.+(1.-smoothstep(.05,.45,sunRay.y))*(.20+.60*smoothstep(-.02,.045,sunRay.y)*(1.-lit)*(1.-selfLit));


grade*=1.+smoothstep(.2,.7,taken)*(1.-weatherAir.x)*vec3(.26,.14,0.);
return grade*vec3(1.02,1.,.968);
}
${bo}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,jt=4,Pe={seaIce:So,seaWind:mo,waveField:{value:null},ferries:{value:Array.from({length:jt},()=>new Da)},bends:{value:new Float32Array(jt)},speeds:{value:new Float32Array(jt)},boatCount:{value:0}};function Zn(e,t,a){Or(Lo.value)&&To();let o=0;for(const r of e){if(r.mode!=="ferry"||Math.hypot(t-r.x,a-r.z)>3800)continue;const n=(r.angle+(r.reverse?180:0))*Math.PI/180;if(Pe.ferries.value[o].set(r.x,r.z,-Math.sin(n),Math.cos(n)),Pe.bends.value[o]=r.bend||0,Pe.speeds.value[o]=Ia.smoothstep(r.speed||0,.35,5.6),++o===Pe.ferries.value.length)break}Pe.boatCount.value=o}const Br=`
uniform vec3 skyFire;
${Mo}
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
float facing=max(0.,.5+.5*dot(normalize(ray.xz+.0001),sunSide));
float early=(1.-skyParams.x)*min(1.,2.*skyParams.y)*(1.-facing);
vec3 clear=mix(horizon,skyZenith,smoothstep(0.,mix(.34,.62,high)*(1.-.55*early),height));

vec3 noon=mix(mix(horizon,vec3(.475,.60,.79),smoothstep(0.,.17,height)),vec3(.21,.375,.655),smoothstep(.08,.80,height));
clear=mix(clear,noon+vec3(.10,.09,.07)*glow*glow*(1.-height),skyParams.x);
if(skyParams.x<1.){
float band=exp(-pow((height-.17)*8.,2.));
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
`;async function Hr(){try{return await _a(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Vn(e){const t=new ht(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=It,t.generateMipmaps=!0,t.anisotropy=Gt()?1:2,t.magFilter=ee,t.minFilter=Do,t.needsUpdate=!0,Pe.waveField.value=t,Hr().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let o=8125;for(let s=0;s<a.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,a[s]=o>>>24;const r=new ht(a,256,256,zt);r.wrapS=r.wrapT=It,r.generateMipmaps=!0,r.magFilter=ee,r.minFilter=Wo,r.needsUpdate=!0;const n=new Zt(new Ca(2,2),new Mt({depthWrite:!1,uniforms:{daylight:ce,grain:{value:r},...ko},vertexShader:`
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
      ${_r}
      ${Br}
      ${zo}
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
}`}));return n.renderOrder=100,n.frustumCulled=!1,n.userData.first=!0,e.add(n),r}const rt=192,xt=new ht(new Uint8Array(rt*rt*4),rt,rt,ja);xt.minFilter=xt.magFilter=ee;xt.needsUpdate=!0;const Xn={lampField:{value:xt},lampCorner:{value:new dt(1e6,1e6)}},Yn={points:null,count:0},Qn={walls:new Map,doors:new Map,stale:!1},Kn=`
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
`;function Gr({crop:e,yaw:t,pitchX:a,pitchZ:o,canopies:r,groups:n,lanes:s,apron:i}){const{x:c,z:l,pixelsWide:u,pixelsHigh:h,metresPerPixel:f}=e,y=u*f,v=h*f,m=$e(c,l);if($e(c+y,l+v)!==m)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||$e(i.x,i.z)!==m||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const x=[],g=Math.cos(t),F=Math.sin(t);for(const[p,z,w,k="south"]of n){const S=w.split("/");if(k!=="north"&&k!=="south")throw Error("Invalid stall facing");S.forEach((q,O)=>{for(let te=0;te<q.length;te++){const Te=q[te];if(Te===" ")continue;const Fe=r[Te];if(!Fe||!["produce","textiles"].includes(Fe.goods))throw Error("Unknown stall design "+Te);const We=(te-(q.length-1)*.5)*a,ia=(O-(S.length-1)*.5)*o,Ft=c+p*f+We*g+ia*F,Ct=l+z*f+ia*g-We*F;if(!(Ft>=c&&Ft<c+y&&Ct>=l&&Ct<l+v))throw Error("Stall outside market crop");const ca=O===0&&(S.length>1||k==="north")?-1:1;x.push({x:Ft,z:Ct,canopy:Fe,yaw:t,front:ca,heading:t+(ca<0?Math.PI:0)})}})}if(!x.length)throw Error("Empty market");for(const p of s){const[z,w,k,S]=p;if(p.length!==6||!p.every(Number.isFinite)||z===k&&w===S)throw Error("Invalid market lane");if($e(z,w)!==m||$e(k,S)!==m)throw Error("Market lane outside tile")}function W(p,z,w,k,S){const q=S+Math.abs(w),O=S+Math.abs(k);if(p+q<=c||z+O<=l||p-q>=c+y||z-O>=l+v)return!1;const te=S*(Math.abs(w)+Math.abs(k));for(const Te of x){const Fe=Te.x-p,We=Te.z-z;if(Math.abs(Fe)<q&&Math.abs(We)<O&&(!te||Math.abs(Fe*k-We*w)<te))return!0}return!1}function A(p,z,w=1.92){return W(p,z,0,0,w)}function R({x:p,z,dx:w,dz:k,offset:S,length:q}){const O=w*q/2,te=k*q/2;return W(p+k*S+O,z-w*S+te,O,te,2.4)}return{tile:m,frame:{x:c,z:l,width:y,depth:v},apron:i,yaw:t,stalls:x,lanes:s,obstructed:A,crossesStalls:R}}const Nr={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Jn=Gr(Nr);export{tn as $,Xo as A,Vo as B,Zo as C,on as D,nt as E,Ga as F,xn as G,Mn as H,an as I,bn as J,fr as K,wn as L,gn as M,zn as N,kn as O,Nr as P,Cn as Q,ma as R,gt as S,Wr as T,nn as U,Yn as V,Qn as W,Ba as X,Sn as Y,en as Z,Ve as _,$n as a,Nn as a0,Pe as a1,Qt as a2,pn as a3,$a as a4,Ze as a5,fn as a6,dn as a7,hn as a8,Ce as a9,Ka as aA,Dn as aB,yn as aC,cr as aD,In as aE,Je as aF,pa as aG,Fn as aH,sn as aI,rn as aJ,Vn as aK,xr as aL,Gn as aM,En as aN,Zn as aO,un as aa,ar as ab,ln as ac,cn as ad,Qr as ae,Un as af,On as ag,Jr as ah,Ko as ai,Kr as aj,Dt as ak,oe as al,ie as am,I as an,Ha as ao,de as ap,vn as aq,ir as ar,Tn as as,mn as at,Pn as au,Na as av,D as aw,Rn as ax,jt as ay,qn as az,Ua as b,Wn as c,An as d,_r as e,_n as f,Kn as g,Wt as h,Hn as i,Xn as j,pe as k,wr as l,Jn as m,$e as n,br as o,Jo as p,Yt as q,Ln as r,Bn as s,M as t,Br as u,jn as v,_a as w,mo as x,Ge as y,Yo as z};
