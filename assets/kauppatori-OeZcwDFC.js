const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-CsKpfgRp.js","assets/three-BJWsxplW.js","assets/bounce-light-lQfXUfD0.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as Ft,O as Jt,o as Rr,s as ct,K as xa,c as In,$ as De,j as dn,k as sn,g as mt,a0 as Ir,P as Er,a1 as jr,a2 as Br,u as Wr,a3 as _r,q as Dr,a4 as $r,w as Or,Q as qr}from"./three-BJWsxplW.js";import{i as ba,M as q,V as dt,D as En,ck as Pt,f as pn,C as ko,cr as Nr,j as Ao,$ as Ct,an as Ma,ar as Gr,B as za,F as Sa,ah as To,af as jn,Q as jt,Z as mn,aX as ka,aR as Ur,a as $e,cB as Aa,ay as Hr,b4 as Ta,cp as La,at as Pa,cG as Ca,aD as yn,bg as Bn,H as Fa,cE as Vr,ci as Zn,cK as Zr,aB as Ra,a2 as Ho,cj as Ia,aJ as Xr,Y as lo,a7 as Kr,m as Yr,cL as Qr}from"./core-ChOuTcgi.js";import te from"/hsl-3d/assets/data-cd5262d4309a92c8b07fc078.js";import{i as Jr,p as ts}from"./card-only-RD6dG7wJ.js";const es=14,ns=9327,os=4742,as=1216,rs=16,ss=2,is={west:-4,east:4,north:-3,south:4},ls={west:-23,east:17,north:-22,south:10},Lo={zoom:es,originX:ns,originZ:os,tileSize:as,terrainStep:rs,roofStep:ss,bundledBounds:is,bounds:ls},{zoom:Oe,originX:ht,originZ:wt,tileSize:C,terrainStep:$,roofStep:Vi}=Lo,Ea=Object.freeze(Lo.bundledBounds),Zi=C/2,U=Object.freeze(Lo.bounds),ae=Object.freeze([U.west*C,U.east*C,U.north*C,U.south*C]),qe=2**Oe,Wn=qe/2,cs=t=>(t/360*qe+Wn-ht)*C,us=t=>(Wn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-wt)*C,fs=t=>Math.atan(Math.sinh(Math.PI*(1-(wt+t/C)/Wn)))*180/Math.PI,hs=t=>(t/C+ht-Wn)*360/qe;function Xi(t,e){return[cs(e),us(t)]}function Ki(t,e){return[fs(e),hs(t)]}function _n(t,e){return ht+t+"-"+(wt+e)}function Se(t,e){return _n(Math.floor(t/C),Math.floor(e/C))}const Yi=_n(0,0);function ds(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=qe||o>=qe)throw new RangeError("Tile outside grid "+t);return[n-ht,o-wt]}const ja="/detail-index.pack";function ps(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function ms(t,e,n=ja){let o;return function(){return o??(o=e(n).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(t,s)}).catch(r=>{throw o=void 0,r}))}}var ga;const _t=((ga=te)==null?void 0:ga[ja])&&ms(te,Dn);function Qi(){_t==null||_t().catch(()=>{})}const Ji=()=>_t==null?void 0:_t();function Ba(t){return!te||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(te[t]??t.slice(1))}let Wa=!0;queueMicrotask(()=>{Wa=!1});async function Dn(t,e){var a,r;Wa&&await Promise.resolve(),_t&&!te[t]&&ps(t)&&((a=e==null?void 0:e.signal)==null||a.throwIfAborted(),await _t(),(r=e==null?void 0:e.signal)==null||r.throwIfAborted());const n=Ba(t),o=await globalThis.fetch(n,e);return!te||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function Vo(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const ys=3e4;async function _a(t,e,n=[],o){o==null||o.throwIfAborted();const a=t();let r,s;try{return await new Promise((c,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),a.onmessage=({data:l})=>c(l),Vo(a,i),r=setTimeout(()=>i(Error("Worker job timed out")),ys),e instanceof Promise?e.then(l=>{a.onmessage&&!(o!=null&&o.aborted)&&a.postMessage(l,n)}).catch(i):e!==void 0&&a.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),a.onmessage=null,Vo(a,null),a.terminate()}}function vs(t){const e=globalThis.__hslBoot,n=Ba(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function gs(t){const e=await vs(t);if(e)return e;const n=await Dn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Po(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:a=>(a-t)/n,v:a=>(a-e)/o,x:a=>t+a*n,z:a=>e+a*o})}const Da=Po(ae[0],ae[2],ae[1]-ae[0],ae[3]-ae[2]),tl=Po(-3600,-7800,12e3),el=Po(-2150,-1800,5200);function Co(t,e=Oe){const n=2**(Oe-e);return{size:C*n,scale:n,west:Math.floor((ht+t.west/C)/n),north:Math.floor((wt+t.north/C)/n),east:Math.ceil((ht+t.x(1)/C)/n),south:Math.ceil((wt+t.z(1)/C)/n)}}function nl(t){const e=Co(t),n=[];for(let o=e.north;o<e.south;o++)for(let a=e.west;a<e.east;a++){const r=a-ht,s=o-wt;n.push({key:_n(r,s),u:t.u(r*C),v:t.v(s*C),width:C/t.width,height:C/t.height})}return n}const vn=11,ol=1024,Zt=Co(Da,vn),al=Zt.size,Dt=Zt.scale,rl={west:(Zt.west*Dt-ht)*C,east:(Zt.east*Dt-ht)*C,north:(Zt.north*Dt-wt)*C},ws=Co(Da,vn-1);function sl(t,e,n){const o=t===vn?Zt:t===vn-1?ws:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function $a(){const{west:t,north:e,east:n,south:o}=Zt,a=[];for(let r=t;r<n;r++)for(let s=e;s<o;s++){const c=r*Dt-ht,i=s*Dt-wt;a.push({key:r+"-"+s,dx:c,dz:i})}return a}const xs=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...xs,path:2,rail:3,transit:2});const W=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),il=[W.road,W.junction,W.tram,W.railway,W.terminal,W.garden],ll=[W.pavement,W.kerb,W.tactile,W.zebra,W.line,W.hatch,W.border,W.speed30,W.exposedTram,W.junction],cl=30,ul=7.5,fl=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),hl="Street strips",dl=6,pl=65536,ml=1e3;new Set(Object.values(W));W.railway+"",W.terminal+"",W.kerb+"";const O=C/$,ke=O+1;function yl(t,e,n,o=new Float32Array(ke*ke)){for(let a=0;a<ke;a++)for(let r=0;r<ke;r++)o[a*ke+r]=n(t*C+$*r,e*C+$*a);return o}function Zo(t,e,n,o,a){return t+(e-t)*o+(n-t)*a}function vl(t,e,n){const o=Math.floor(e/$)*$,a=Math.floor(n/$)*$,r=(e-o)/$,s=(n-a)/$,c=t(o+$,a),i=t(o,a+$);return r+s<=1?Zo(t(o,a),c,i,r,s):Zo(t(o+$,a+$),i,c,1-r,1-s)}const ut=(U.east-U.west)*O+1,Ne=(U.south-U.north)*O+1;function Xn(t){const e=new Int8Array(t),n=new Int16Array(Ne*ut);let o=0;for(let r=0;r<Ne;r++){let s=0,c=0;for(let i=r*ut;i<(r+1)*ut;i++){const l=r?n[i-ut]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+l-c+u,c=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:r,dz:s}of $a())a.set(r+","+s,Ga(n,r,s));return{heights:n,regions:a}}const Oa=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,qa=12,Na=O*Dt/4;function Ga(t,e,n,o){const a=Na+1,r=new Float32Array(a*a);if(!t&&!o)return r.fill(-2);const s=(e-U.west)*O,c=(n-U.north)*O,i=new Int16Array(a+1);i.fill(32767);for(let l=-1;l<a;l++){const u=c+l*4,f=Math.max(u,0),h=Math.min(Ne-1,u+4);let d=32767;for(let p=-1;p<a;p++){const m=s+p*4,y=Math.max(m,0),w=Math.min(ut-1,m+4);let z=32767;for(let v=f;v<=h;v++){if(o){for(let g=y;g<=w;g++)z=Math.min(z,Fo(o,g,v));continue}const A=v*ut+w;for(let g=v*ut+y;g<=A;g++)z=Math.min(z,t[g])}const T=Math.min(i[p+1],z);i[p+1]=z,p>=0&&l>=0&&(r[l*a+p]=Math.min(T,d)*.1-(Oa(e*O+p*4,n*O+l*4)?qa:2)),d=T}}return r}const bs=Math.ceil(ut/8);function Fo(t,e,n){const o=(n>>3)*bs+(e>>3),a=t.address[o];if(!a)return t.base[o];const r=(n&7)*8+(e&7);return a>0?t.base[o]+t.bytes[(a-1)*64+r]:t.full[(-a-1)*64+r]}const ce=4,et=ce*O+4,_=et*2+1;(-U.north*O-et)*ut+-U.west*O-et;const Ce=2,Vt=(ce-Ce)*O,ue=_-Vt,Ms=[[Vt,Vt,ue,ue]],zs=[[0,0,_,Vt],[0,Vt,Vt,ue],[ue,Vt,_,ue],[0,ue,_,_]];function Ua(t,e,n=new Int16Array(_*_)){const o=new Int8Array(t);let a=0;for(const[r,s,c,i]of e)for(let l=s;l<i;l++){let u=0,f=0;for(let h=l*_+r,d=l*_+c;h<d;h++){const p=l>s?n[h-_]:0;let m=o[a++];m===-128&&(m=o[a++]&255|o[a++]<<8),u=n[h]=m+u+p-f,f=p}}if(a!==o.length)throw Error("Invalid centre grid");return n}function Ss(t){const e=new Map,n=Na+1,o=new Float32Array(n*n).fill(-2);for(const{dx:a,dz:r}of $a()){if(a>=ce||a+Dt<=-ce||r>=ce||r+Dt<=-ce){e.set(a+","+r,o);continue}const s=o.slice();e.set(a+","+r,s);for(let c=0;c<n;c++){const i=r*O+c*4;if(!(Math.abs(i)>et-4))for(let l=0;l<n;l++){const u=a*O+l*4;if(Math.abs(u)>et-4)continue;let f=32767;for(let h=-4;h<=4;h++){const d=(et+i+h)*_+et+u;for(let p=d-4;p<=d+4;p++)f=Math.min(f,t[p])}s[c*n+l]=f*.1-(Oa(u,i)?qa:2)}}}return e}const Ge=8,Rt=new Map,gn=(t,e)=>(t+32768)*65536+e+32768;let Ha=0;const ks=()=>Ha;function gl(t,e){const n=[],o=[],a=new Map,r=new Map,s=([u,f,h])=>{let d=a.get(u);d||a.set(u,d=new Map);let p=d.get(h);return p||d.set(h,p=new Map),p.has(f)||p.set(f,n.push(u,f,h)/3-1),p.get(f)};for(const u of t)if(u!=null&&u.treads)for(let f=0;f<u.treads.length;f+=2)for(let h=u.treads[f];h<u.treads[f+1];h+=3){const[d,p,m]=[0,1,2].map(R=>{const B=3*u.index[h+R];return u.xyz.subarray(B,B+3)});if([d,p,m].every(([R,B,X])=>B<Math.max(0,e(R,X))))continue;const y=p[0]-d[0],w=p[2]-d[2],z=m[0]-d[0],T=m[2]-d[2],v=Math.abs(y*T-w*z),A=p[1]-d[1],g=m[1]-d[1],b=Math.hypot(A*T-w*g,v,y*g-A*z);if(v<1e-4||v<.5*b)continue;const x=o.length/3;o.push(s(d),s(p),s(m));const[L,k,P,F]=[Math.min(d[0],p[0],m[0]),Math.max(d[0],p[0],m[0]),Math.min(d[2],p[2],m[2]),Math.max(d[2],p[2],m[2])].map(R=>Math.floor(R/Ge));for(let R=L;R<=k;R++)for(let B=P;B<=F;B++){const X=r.get(gn(R,B));X?X.push(x):r.set(gn(R,B),[x])}}const c=Float64Array.from(r.keys()),i=new Uint32Array(c.length+1);[...r.values()].forEach((u,f)=>{i[f+1]=i[f]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:l(n.length/3).from(o),keys:c,starts:i,list:l(o.length/3).from([...r.values()].flat())}}const Kn=new Map;function wl(t,e){var o;const n=Kn.get(t);if(n)for(const a of n.keys){const r=(o=Rt.get(a))==null?void 0:o.filter(s=>s.floor!==n);r!=null&&r.length?Rt.set(a,r):Rt.delete(a)}Kn.delete(t),e&&(Kn.set(t,e),e.keys.forEach((a,r)=>{const s={floor:e,from:e.starts[r],to:e.starts[r+1]},c=Rt.get(a);c?c.push(s):Rt.set(a,[s])})),Ha++}const As=(t,e)=>Rt.has(gn(Math.floor(t/Ge),Math.floor(e/Ge)));function Va(t,e,n){const o=Rt.size&&Rt.get(gn(Math.floor(t/Ge),Math.floor(e/Ge)));if(!o)return n;let a=n;for(const{floor:{xyz:r,corners:s,list:c},from:i,to:l}of o)for(let u=i;u<l;u++){const f=3*c[u],h=3*s[f],d=3*s[f+1],p=3*s[f+2],m=r[h],y=r[h+2],w=r[d]-m,z=r[d+2]-y,T=r[p]-m,v=r[p+2]-y,A=t-m,g=e-y,b=w*v-z*T,x=(A*v-g*T)/b,L=(w*g-z*A)/b;if(x<-1e-6||L<-1e-6||x+L>1.000001)continue;const k=r[h+1]+x*(r[d+1]-r[h+1])+L*(r[p+1]-r[h+1]);k>a&&(a=k)}return a}let fe;async function Ts(t){if(typeof Worker>"u")return Xn(t);try{return await _a(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?Xn(t):Xn(await Ro())}}let ft,Tt,Ls,Xt=ut,Ie=Ne,Ue=-U.west*O,$n=-U.north*O;async function Ro(t="/terrain.bin"){return gs(t)}let J=!1,He=!1,ln,On=0,Yn,tn=0;async function wn(t){const e=await Ro(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(ft=Ua(e,Ms),J=He=!0):({heights:ft,blocks:Tt,regions:fe}=await Ts(e),J=He=!1),Xt=J?_:ut,Ie=J?_:Ne,Ue=J?et:-U.west*O,$n=J?et:-U.north*O,On++}async function Za(){const t=await Ro("/surround.bin");Ua(t,zs,ft),fe=void 0,On++,He=!1,performance.mark("hsl-surround")}async function Ps(){await Fs(),He&&(ln??(ln=Za().catch(async()=>{try{await wn()}finally{ln=void 0}})),await ln)}function Xo(t,e,n=!1){return He?(!ln&&performance.now()>=tn&&Ps().catch(()=>{tn=performance.now()+5e3}),t>=-Ce&&t<Ce&&e>=-Ce&&e<Ce):!J||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!Yn&&performance.now()>=tn&&(Yn=wn().catch(o=>{Yn=null,tn=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function xl(){return J}async function Cs(){var t,e;if((t=te)!=null&&t["/centre.bin"])try{await wn("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await Za();return}catch(n){console.warn("Loading full terrain",n)}return wn()}function Fs(){return Ls??(Ls=Cs().catch(t=>{console.warn("Terrain unavailable",t)}))}function zt(t,e){return(Tt?Fo(Tt,t,e):ft[e*Xt+t])*.1}function Ot(t,e){if(!ft&&!Tt)return 0;const n=t/$,o=e/$,a=Math.floor(n),r=Math.floor(o),s=n-a,c=o-r,i=a+Ue,l=r+$n;if(J&&(i<0||l<0||i>=Xt||l>=Ie))return 0;const u=Math.max(0,Math.min(Xt-1,i)),f=Math.max(0,Math.min(Ie-1,l));if(s===0&&c===0)return zt(u,f);const h=i<0||i>=Xt-1?u:u+1,d=l<0||l>=Ie-1?f:f+1,p=zt(h,f),m=zt(u,d);if(s+c<=1){const w=zt(u,f);return w+(p-w)*s+(m-w)*c}const y=zt(h,d);return y+(m-y)*(1-s)+(p-y)*(1-c)}let yt;const bl=t=>{yt!==t&&On++,yt=t},Ml=()=>On+ks();function qn(t,e,n,o,a,r){if(n===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=Ot(t,e),c=Va(t,e,s);if(!yt)return c;const i=n===void 0?c:Math.max(c,yt(t,e,s,n,o,a));if(r===void 0)return i;const l=Math.max(c,yt(t,e,s,NaN,NaN,a));return Math.abs(l-r)<Math.abs(i-r)?l:i}const Rs=(t,e)=>qn(t,e,0,0),Is=(t,e)=>qn(t,e,NaN,NaN),Es=(t,e)=>Va(t,e,Ot(t,e)),zl=(t,e,n,o,a)=>a>0?Is(t,e):a<0?Es(t,e):qn(t,e,n,o),Sl=(t,e)=>{var n;return As(t,e)||!!((n=yt==null?void 0:yt.near)!=null&&n.call(yt,t,e))};function kl(t,e,n){const o=Rs(t,e);return n>0?Math.max(o,Ot(t,e)+n):o+(n||0)}let Xa,Ka;const js=(t,e,n)=>qn(t,e,Xa,Ka,4,n);function Al(t,e){return Xa=t,Ka=e,js}function Tl(){if(J)return ft.slice();const t=new Int16Array(_*_);if(!ft&&!Tt)return t;for(let e=0;e<_;e++){const n=$n-et+e;if(Tt)for(let o=0;o<_;o++)t[e*_+o]=Fo(Tt,Ue-et+o,n);else{const o=n*Xt+Ue-et;t.set(ft.subarray(o,o+_),e*_)}}return t}function Ll(t,e){return J&&(fe??(fe=Ss(ft))),(fe==null?void 0:fe.get(t+","+e))??Ga(J?null:ft,t,e,Tt)}function Ae(t,e,n,o,a,r){return a+r<=1?t+(e-t)*a+(n-t)*r:o+(n-o)*(1-a)+(e-o)*(1-r)}function Pl(t,e,n){const o=t/$,a=e/$,r=Math.floor(o),s=Math.floor(a),c=o-r,i=a-s,l=.5/$,u=r+Ue,f=s+$n;if(!ft&&!Tt||u<0||f<0||u>=Xt-1||f>=Ie-1||c<=l||c>=1-l||i<=l||i>=1-l)return!1;const h=zt(u,f),d=zt(u+1,f),p=zt(u,f+1),m=zt(u+1,f+1);return n[0]=Ae(h,d,p,m,c,i),n[1]=Ae(h,d,p,m,c+l,i)-Ae(h,d,p,m,c-l,i),n[2]=Ae(h,d,p,m,c,i+l)-Ae(h,d,p,m,c,i-l),!0}const Ya="https://tiles.openfreemap.org/planet/20261122_124456_pt",Cl={type:"vector",tiles:[Ya+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:Oe};function Bs(){const{west:t,east:e,north:n,south:o}=Ea,a=[];for(let r=t;r<e;r++)for(let s=n;s<o;s++)a.push(_n(r,s));return a}function Fl(t,e){const{west:n,east:o,north:a,south:r}=Ea;return t>=n&&t<o&&e>=a&&e<r}function Rl(t,e){return`${Ya}/${Oe}/${ht+t}/${wt+e}.pbf`}const Ws=4,me=2,Qa=6,Ja=1.125,ze=45,Ko=2*Math.PI,Io=Float32Array.from({length:ze+1},(t,e)=>Qa*Ja**e),tr=Int32Array.from({length:ze},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Io[e+1])))),xn=new Int32Array(ze+1);for(let t=0;t<ze;t++)xn[t+1]=xn[t]+tr[t];xn[ze];const _s=t=>{let e=Math.min(ze-1,Math.max(0,Math.floor(Math.log(t/Qa)/Math.log(Ja))));for(;e&&Io[e]>t;)e--;return e};function Ds(t,e,n,o,a,r=0,s=.3){const c=a[r]-s-e,i=a[r+3]+s-e,l=a[r+2]-s-o,u=a[r+5]+s-o,f=Math.hypot(Math.max(c,-i,0),Math.max(l,-u,0))-2*me;if(f<Io[1])return!1;const h=a[r+4]+s-n,d=h/(h>0?f:Math.hypot(Math.max(-c,i),Math.max(-l,u))+2*me),p=_s(f),m=tr[p],y=xn[p];let w,z,T,v;u<0?(w=c,z=c>0?l:u,T=i,v=i<0?l:u):l>0?(w=i,z=i<0?u:l,T=c,v=c>0?u:l):c>0?(w=T=c,z=l,v=u):(w=T=i,z=u,v=l);const A=Math.floor(Math.atan2(w,-z)/Ko*m)-1;let g=Math.floor(Math.atan2(T,-v)/Ko*m)+1;if(g<A&&(g+=m),g-A>=m)return!1;for(let b=A;b<=g;b++)if(t[y+(b+m)%m]<=d)return!1;return!0}function $s([t,e,n],o,a=.3){const r=[0,2].map(i=>o.reduce((l,u)=>l+u[i],0)/o.length),s=o[0][1]-e;if(s<.05)return null;const c=o.map(i=>{const l=i[0]-r[0],u=i[2]-r[1],f=Math.hypot(l,u);return[i[0]+l/f*1.5*a-t,i[2]+u/f*1.5*a-n]});return c.map((i,l)=>{const u=c[(l+1)%c.length];let f=[s*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],s*(i[0]-u[0])];f[0]*(r[0]-t)+f[1]*s+f[2]*(r[1]-n)<0&&(f=f.map(d=>-d));const h=Math.hypot(...f);return f=f.map(d=>d/h),[...f,-(f[0]*t+f[1]*e+f[2]*n)]})}function Nn(t,e,n=0){for(const[o,a,r,s]of t)if(o*e[n+(o>0?3:0)]+a*e[n+(a>0?4:1)]+r*e[n+(r>0?5:2)]+s<0)return!0;return!1}const er=(t,e)=>t.map(([n,o,a,r])=>[0,1,2,3].map(s=>n*e[4*s]+o*e[4*s+1]+a*e[4*s+2]+r*e[4*s+3])),Bt=96,Qn=Bt;function Os(t,e=5,n,o){const a=n?n.length:t.length/e,r=o??new Float32Array(Math.ceil(a/Qn)*6);for(let s=0,c=0;s<a;s+=Qn){let i=1/0,l=1/0,u=1/0,f=-1/0,h=-1/0,d=-1/0;for(let p=s,m=Math.min(s+Qn,a);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),f=Math.max(f,t[y]),l=Math.min(l,t[y+1]),h=Math.max(h,t[y+1]),u=Math.min(u,t[y+2]),d=Math.max(d,t[y+2])}r[c++]=i-.1,r[c++]=l-.1,r[c++]=u-.1,r[c++]=f+.1,r[c++]=h+.1,r[c++]=d+.1}return r}const ee=new ba,Wt=ee.planes.slice(),Jn=new q,to=new q,Yo=new q,Qo=new q;let Jo=!1;const j={table:null,camera:null,planes:null};let bn=null,nr=0,Mn=null,$t=null;const Mt=new dt,or=new q,co=(t,e,n)=>{const o=Math.max(t[e]-Mt.x,Mt.x-t[e+3],0),a=Math.max(t[e+1]-Mt.y,Mt.y-t[e+4],0),r=Math.max(t[e+2]-Mt.z,Mt.z-t[e+5],0);return o*o+a*a+r*r>n*n},Ke=(t,e)=>!(bn&&bn[nr+e/6])&&!(Mn&&Nn(Mn,t,e))&&Un(t,e)&&!($t&&co(t,e,$t[e/6]));function Gn(t,e){if(!(Jo&&Jn.equals(t.projectionMatrix)&&to.equals(t.matrixWorldInverse)&&Yo.equals(e))){Jn.copy(t.projectionMatrix),to.copy(t.matrixWorldInverse),Yo.copy(e),Qo.multiplyMatrices(Jn,to),ee.setFromProjectionMatrix(Qo.multiply(e));for(const n of ee.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;Jo=!0}}let Kt=6;function Un(t,e){for(let n=0;n<Kt;n++){const o=Wt[n],a=o.normal;if(a.x*t[e+o.xCorner]+a.y*t[e+o.yCorner]+a.z*t[e+o.zCorner]+o.constant<0)return n&&(Wt[n]=Wt[0],Wt[0]=o),!1}return!0}const ge=16,nt=ge*6;function uo(t,e){const n=e??new Float32Array(Math.floor(t.length/nt)*6);for(let o=0,a=0;a<n.length;o+=nt,a+=6)for(let r=0;r<3;r++){let s=t[o+r],c=t[o+r+3];for(let i=o+r+6;i<o+nt;i+=6)s=Math.min(s,t[i]),c=Math.max(c,t[i+3]);n[a+r]=s,n[a+r+3]=c}return n}function fo(t,e,n,o){for(;n<o;)if(n%nt===0&&n+nt<=o&&!Un(e,n/ge))n+=nt;else{if(Ke(t,n))break;n+=6}return n}function ta(t,e,n,o){for(;n>o;)if(n%nt===0&&n-nt>=o&&!Un(e,n/ge-6))n-=nt;else{if(Ke(t,n-6))break;n-=6}return n}function Il(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),a=0,r;return{begin(s){({boxes:r}=t.clusters),Gn(s,t.matrixWorld),Kt=6;for(let c=0;c<6;c++)Wt[c]=ee.planes[c];Hn(t,r),$t=null,a=0},add(s,c){for(let i=s,l=s+c;i<l;){const u=Math.floor(i/Bt),f=Math.min(l,(u+1)*Bt);if(Ke(r,6*u)){const h=a?i-n[a-1]-o[a-1]:-1;if(h===0||h>0&&h<=3*Bt&&n[a-1]>=s)o[a-1]=f-n[a-1];else{if(a===n.length){const[d,p]=[n,o];(n=new Int32Array(2*a)).set(d),(o=new Int32Array(2*a)).set(p)}n[a]=i,o[a++]=f-i}}i=f}},first(){e.setDrawRange(a?n[0]:0,a?o[0]:0)},rest(s){if(a<2||s.missed)return;const c=s.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let l=0;for(let u=1;u<a;u++)n[u]*=i,l+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c.TRIANGLES,o,1,i===2?c.UNSIGNED_SHORT:c.UNSIGNED_INT,n,1,a-1),s.info.update(l,c.TRIANGLES,1)}}}const El=(t,e)=>t.veilAt>=0?!!j.table&&j.table[t.veilAt+e]===1||!!j.planes&&Nn(er(j.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function Hn(t,e){return bn=j.table&&t.veilAt>=0&&t.veilAt+e.length/6<=j.table.length?j.table:null,nr=t.veilAt,Mn=j.planes&&t.veilAt>=0?er(j.planes,t.matrixWorld.elements):null,bn||Mn}function qs(t,e,n){if(!Hn(t,e))return!0;$t=null,Gn(j.camera,t.matrixWorld),Kt=6;for(let o=0;o<6;o++)Wt[o]=ee.planes[o];return fo(e,n,0,e.length)<e.length}const ea=new dt;function Ns(t,e,n){const o=new Pt,a=new Pt,r=new q;for(let s=0;s<n.length;s+=3)o.expandByPoint(ea.fromArray(n,s));for(let s=n.length*ge;s<e.length;s+=3)o.expandByPoint(ea.fromArray(e,s));return a.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),a.copy(o).applyMatrix4(r)),s.intersectsBox(a)&&(!(j.table||j.planes)||qs(this,e,n))):!1},o}function jl(t,e,n,o=!1){const a=t.geometry,r=uo(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?Ns(t,e,r):null,c=288,i=18,l=1+Math.floor(e.length/((o?i:c)+6)),u=l+(o?9:0);let f=new Int32Array(u),h=new Int32Array(u),d,p,m,y,w,z;function T(v,A){for(;y&&w<y.length;){const g=y[w],b=g[1],x=b+g[2];if(b>=A)break;if(b>v&&(f[m]=v*z,h[m++]=b-v),x>=A)return;v=Math.max(v,x),w++}A>v&&(f[m]=v*z,h[m++]=A-v)}return t.onBeforeRender=function(v,A,g,b,x,L){var oe;n==null||n(v,A,g),m=0,p=a.drawRange.count;const k=Math.min(p,((oe=a.index)==null?void 0:oe.count)??a.attributes.position.count);if(!k)return;Gn(g,this.matrixWorld),Kt=0;for(let N=0;N<6;N++){const Gt=ee.planes[N],xt=Gt.normal;s&&xt.x*(xt.x>0?s.min.x:s.max.x)+xt.y*(xt.y>0?s.min.y:s.max.y)+xt.z*(xt.z>0?s.min.z:s.max.z)+Gt.constant>=0||(Wt[Kt++]=Gt)}y=a.userData.hidden,$t=g.isPerspectiveCamera&&this.reaches||null,$t&&Mt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(or.copy(this.matrixWorld).invert());const P=Hn(this,e)||Kt||$t;if(!P&&!(y!=null&&y.length)){a.setDrawRange(0,k);return}const F=P?fo(e,r,0,e.length):0;if(F===e.length){a.setDrawRange(0,0);return}const R=P?ta(e,r,e.length,F+6):e.length;let B=F/6*Bt;const X=Math.min(k,R/6*Bt);if(w=0,y!=null&&y.length&&l+y.length>f.length){const N=l+Math.max(8,y.length*2);f=new Int32Array(N),h=new Int32Array(N)}const qt=(x==null?void 0:x.transparent)&&x.side===En&&!x.forceSinglePass;d=o&&a.index&&!L&&!(x!=null&&x.wireframe)&&!qt&&v.extensions.get("WEBGL_multi_draw");const Je=g.userData.riding||g.position.y>=500,Nt=d?Je?84:i:c;z=d?a.index.array.BYTES_PER_ELEMENT:1;for(let N=F+Nt;N<R-6&&P;N+=Nt){if(Ke(e,N))continue;const Gt=fo(e,r,N+6,R),xt=ta(e,r,N,F);N=Gt,!(Gt-xt<Nt)&&(T(B,Math.min(X,xt/6*Bt)),B=Gt/6*Bt)}T(B,X),a.setDrawRange(m?f[0]/z:0,m?h[0]:0)},t.onAfterRender=function(v,A,g,b,x,L){try{if(m<2||v.missed)return;if(d){const k=v.getContext(),P=a.index.array.BYTES_PER_ELEMENT===2?k.UNSIGNED_SHORT:k.UNSIGNED_INT;d.multiDrawElementsWEBGL(k.TRIANGLES,h,1,P,f,1,m-1);let F=0;for(let R=1;R<m;R++)F+=h[R];v.info.update(F,k.TRIANGLES,1);return}for(let k=1;k<m;k++)a.setDrawRange(f[k],h[k]),v.renderBufferDirect(g,A,a,x,this,L)}finally{a.setDrawRange(0,p)}},()=>{const v=a.attributes.position;Os(v.array,3,a.index.array,e),uo(e,r),t.clusters.refits++}}const Gs=(t,e,{elements:n})=>j.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function Bl(t,e,n,o=1/0,a=!1,r=typeof o=="function"?o:null){const s=[],c=typeof e=="number"?null:e;let i,l;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,f,h){n==null||n(u,f,h),i=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,p=this.geometry,m=this.isPoints?p.drawRange.start:0,y=m+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-m):this.isInstancedMesh?this.count:p.instanceCount);if(!i||!(p.index??p.attributes.position)||(c?c[d.length/6]:d.length/6*e)<y)return;Gn(h,this.matrixWorld),Kt=6;for(let v=0;v<6;v++)Wt[v]=ee.planes[v];Hn(this,d),$t=null,s.length=0;const w=o<1/0,z=j.hides&&(!this.frustumCulled||this.userData.goesBelow);(r||w)&&Mt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(or.copy(this.matrixWorld).invert());const T=a?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let v=c?0:m/e*6;v<d.length;v+=6){const A=c?c[v/6]:v/6*e;if(A>=y)break;if(v%nt===0&&v+nt<=d.length&&(w&&co(l,v/ge,o)||!Un(l,v/ge))){v+=nt-6;continue}let g=c?c[v/6+1]-A:e;if(r){const x=r(v/6,Mt);g=c?Math.min(g,x):x?g:0}if(!g||w&&co(d,v,o)||!Ke(d,v)||z&&Gs(d,v,this.matrixWorld))continue;const b=s.length-2;b>=0&&A-s[b]-s[b+1]<=T?s[b+1]=A+g-s[b]:s.push(A,g)}i.next(s)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},l=uo(u)}}const na=new Pt,Us=new Pt,Te=new Pt,oa=new q;function Wl(t,e,n=.1){const{geometry:o,count:a}=t,r=new Float32Array(Math.ceil(a/e)*6);o.boundingBox||o.computeBoundingBox(),na.copy(o.boundingBox);for(let s=0,c=0;s<a;s+=e,c+=6){Te.makeEmpty();for(let i=s;i<Math.min(a,s+e);i++)t.getMatrixAt(i,oa),Te.union(Us.copy(na).applyMatrix4(oa));Te.expandByScalar(n),Te.min.toArray(r,c),Te.max.toArray(r,c+3)}return r}const H=new Pt,eo=new Pt;function ar(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(H);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(H);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),eo.copy(e.boundingBox).expandByScalar(1),eo.isEmpty()||H.intersect(eo)),H}const Hs=2;function _l(t,e=new Pt){return t==null||t.traverse(n=>{var a;if(!n.isMesh||!(n.layers.mask&Hs))return;n.updateWorldMatrix(!0,!1);const o=(a=n.clusters)==null?void 0:a.boxes;if(o!=null&&o.length){H.makeEmpty();for(let r=0;r<o.length;r+=6)H.min.set(Math.min(H.min.x,o[r]),Math.min(H.min.y,o[r+1]),Math.min(H.min.z,o[r+2])),H.max.set(Math.max(H.max.x,o[r+3]),Math.max(H.max.y,o[r+4]),Math.max(H.max.z,o[r+5]))}else ar(n);H.isEmpty()||e.union(H.applyMatrix4(n.matrixWorld))}),e}const rr=.6,sr=60,Le=new Pt,St=new dt,vt=new Map,Ee=new Set,no=[],Vs=new Set,je={edge:null,below:null};let bt=null;function ir(t){var n;const e=Be&&((n=je.edge)==null?void 0:n.call(je,t));return e?(((bt==null?void 0:bt.x)!==t.x||bt.y!==t.y||bt.z!==t.z)&&(bt={x:t.x,y:t.y,z:t.z,planes:$s([t.x,t.y,t.z],e)}),bt.planes&&bt):bt=null}const ye=new Set,oo=new ba,Zs=new q;let tt,lr,Eo=0,we=0,zn=0,ho=0,po=!1,aa=-1,Sn=-1/0,en="",he=[],it=[],cr=!0,Be=!1,de,ra=0,kn=60,ur=0;const Xs=16,se=[0,0,0,0,0],cn=[0,0,0,0,0],An=(t,e)=>{const[n,o,a,r,s]=se,[c,i,l,u,f]=cn,h=a+l*t,d=Math.max(0,r+u*t);return e.set(n+c*t+Math.sin(h)*d,s+Math.max(0,f*t),o+i*t+Math.cos(h)*d)},sa=4;function Ks(t,e,n){const o=n-ra;if(!o)return;const a=t.x-e.x,r=t.z-e.z,s=Math.hypot(a,r),c=s>.5?[e.x,e.z,Math.atan2(a,r),s,t.y]:[t.x,t.z,se[2],0,t.y],i=o>0&&o<200&&An(0,St).distanceTo(t)<sa&&Math.hypot(e.x-se[0],e.z-se[1])<2*sa;for(let l=0;l<5;l++){let u=c[l]-se[l];l===2&&(u-=2*Math.PI*Math.round(u/(2*Math.PI))),cn[l]=i?cn[l]+(u/o-cn[l])*.5:0,se[l]=c[l]}ra=n}async function Dl(){const t=await Dn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=Bs();if(e.byteLength!==n.length*(C/Ws)**2)throw Error("solids.bin belongs to other tiles");lr=new Set(n),tt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-Cs6-HgOT.js",import.meta.url),{type:"module"});const o=n.map(a=>{const[r,s]=ds(a);return{key:a,column:r,row:s}});tt.postMessage({solids:e,tiles:o},[e]),tt.onmessage=({data:a})=>{if(po=!1,kn+=(Math.min(500,Math.max(0,performance.now()-ur))-kn)*.3,a.epoch!==Eo||a.turn<ho)return void(de=a.slopes);a.meshes=[];for(const[r,s]of vt)s.first<a.hidden.length&&a.hidden[s.first]&&!r.children.length&&a.meshes.push(r);if(it=[a,...it],it.length>Xs){const{x:r,z:s}=An(0,St),c=l=>Math.hypot(l.x-r,l.z-s),i=it.reduce((l,u)=>c(u)>c(l)?u:l);it.splice(it.indexOf(i),1),de=i.slopes}},tt.onerror=()=>{tt=void 0,it=[]}}const fr={hidden:0,late:0,unready:0};globalThis.hslStart&&(globalThis.hslStart.houses=fr);const hr=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function Ys(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,a=new Float32Array((o+1)*6),r=ar(t).applyMatrix4(n);if(r.min.toArray(a,0),r.max.toArray(a,3),!a.every(Number.isFinite))return 0;const s=n.elements;if(s[0]===1&&s[5]===1&&s[10]===1&&!s[1]&&!s[2]&&!s[4])for(let l=0;l<o*6;l++)a[l+6]=e.boxes[l]+s[12+l%3];else for(let l=0;l<o;l++)Le.min.fromArray(e.boxes,l*6),Le.max.fromArray(e.boxes,l*6+3),Le.applyMatrix4(n),Le.min.toArray(a,l*6+6),Le.max.toArray(a,l*6+9);const c={first:we,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:a.slice(0,6),pose:new q().copy(n),seen:Sn};return we+=o+1,vt.set(t,c),ye.add(t),he.push({first:c.first,boxes:a}),o+1}function Qs(){let t=0;for(const e of Ee)if(Ee.delete(e),vt.has(e)||(t+=Ys(e)),t>3e3)break}function mo(t,e){vt.delete(t),zn+=e.size,ye.delete(t),t.veilAt=-1}function Js(t,e){Sn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const a=vt.get(o);if(a){if(a.seen=e,hr(a,o)||(mo(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Ee.add(o)};t.traverse(n);for(const o of Vs)n(o);for(const[o,a]of vt)a.seen!==e&&mo(o,a);for(const o of Ee)o.veilAsked!==e&&Ee.delete(o);zn>2e4&&zn>we/2&&ti()}function ti(){for(const[t,e]of vt)mo(t,e);Eo++,we=zn=0,he=[],it=[]}const nn=new dt,re=new dt,ei=({x:t,z:e,top:n,hidden:o},a,r)=>o.length>=we&&Math.hypot(a.x-t,a.z-e)<=r&&n>=a.y&&n<a.y+3*rr;function ni(t){const e=(n,o=.9*me)=>it.some(a=>ei(a,n,o));for(let n=kn;n<=kn+400;n+=8)if(!e(An(n,nn))){St.copy(nn);for(let o=n+4;o<n+400&&(An(o,re),!(Math.hypot(re.x-nn.x,re.z-nn.z)>.8*me));o+=4)St.set(re.x,Math.max(St.y,re.y),re.z);return!0}return St.copy(t),!e(t,.35*me)}function $l(t,e,n,o,a,r=t){if(!tt)return;Ks(t,r,a);const s=[...o].filter(h=>lr.has(h)),c=s.join(),i=c!==en;if(i&&en&&!en.split(",").every(h=>s.includes(h))&&(it=[],ho++),po||t.y>sr||((aa!==n||a-Sn>2e3)&&a-Sn>300&&(aa=n,Js(e,a)),Qs(),!ni(t)&&!i&&!he.length))return;const{x:l,z:u}=St,f=St.y+rr;po=!0,ur=a,tt.postMessage({epoch:Eo,turn:ho,x:l,top:f,z:u,things:he,standing:i?s:void 0,back:de},[...he.map(({boxes:h})=>h.buffer),...de?[de.buffer]:[]]),de=void 0,en=c,he=[]}const yo=[];function oi(t){var e;oo.setFromProjectionMatrix(Zs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of ye)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,oo))??oo.intersectsObject(n))&&yo.push(n)}const ai=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=me&&o.y<=e;function dr(t){let e;for(const n of it)if(ai(n,t)&&(e??(e=n),n.hidden.length>=we)){e=n;break}return e}const K=new Float64Array(6);function ri(t){const e=tt&&ir(t);if(e){const a=(r,s,c,i,l,u=l)=>je.below(r,s,c)?!1:(K[0]=r-l,K[1]=c,K[2]=s-u,K[3]=r+l,K[4]=i,K[5]=s+u,Nn(e.planes,K));return a.table=e,a}const n=tt&&cr&&Be&&dr(t);if(!n||t.y<Ot(t.x,t.z))return;const o=(a,r,s,c,i,l=i)=>(K[0]=a-i,K[1]=s,K[2]=r-l,K[3]=a+i,K[4]=c,K[5]=r+l,Ds(n.slopes,n.x,n.top,n.z,K));return o.table=n,o}function si(t,e,n){var c,i;Be=!((c=t.absent)!=null&&c.call(t));const o=St.setFromMatrixPosition(e.matrixWorld),a=tt&&ir(o),r=!a&&tt&&cr&&Be&&dr(o),s=o.y<Ot(o.x,o.z);if(!a&&tt&&!s&&o.y<=sr&&fr[r?"hidden":Be?"late":"unready"]++,!a&&(!r||s))return n();for(const l of a?vt.keys():r.meshes){const u=vt.get(l);a&&(l.children.length||!Nn(a.planes,u.box)||je.below((u.box[0]+u.box[3])/2,(u.box[2]+u.box[5])/2,u.box[1]))||!a&&(!u||r.hidden[u.first]!==1||l.children.length)||!l.visible||!u||ye.has(l)||!hr(u,l)||((i=t.knows)==null?void 0:i.call(t,l))===!1||(l.visible=!1,no.push(l))}ye.size&&oi(e),j.table=a?null:r.hidden,j.planes=a?a.planes:null,j.camera=e,j.hides=ri(o);try{return n()}finally{for(j.table=j.planes=j.hides=null;no.length;)no.pop().visible=!0;for(const l of yo)ye.delete(l)&&(l.veilAt=vt.get(l).first+1);yo.length=0}}const ia=new WeakSet;let la=-1/0;async function ii(t,e,n=4e3){const o=performance.now()+n;for(let a;(a=performance.now())<o&&t.info.programs.includes(e);){if(ia.has(e))return!0;a-la>6&&e.isReady()&&(la=a,e.getUniforms()&&ia.add(e)),await new Promise(requestAnimationFrame)}return!1}async function Tn(t,e,n,o){const a=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(a)}await Promise.all(e.map(({material:u})=>ii(t,t.properties.get(u).currentProgram)));const r=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),c=o?o.scissor.clone():t.getScissor(new pn),i=(u,f,h,d,p)=>{o?(o.scissorTest=u,o.scissor.set(f,h,d,p)):(t.setScissorTest(u),t.setScissor(f,h,d,p))},l=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...c),t.autoClear=r,t.setRenderTarget(l)}await t.getContext().whole()}class li extends Nr{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Ve=new li;let Ln=0;function Ye(){Ln++}const Ol=()=>Ln;Ve.addEventListener("childadded",Ye);Ve.addEventListener("childremoved",Ye);const ci=24;function ui(){return Ft.value?18:34}const pt=new dt;function fi(t,e,n,o,a){const r=t.matrixWorld.elements,s=t.projectionMatrix.elements,c=1/s[0],i=1/s[5],l=Math.abs(r[9])+Math.abs(r[1])*c+Math.abs(r[5])*i;pt.subVectors(t.position,e);const u=Math.abs(pt.x*r[0]+pt.y*r[1]+pt.z*r[2]),f=Math.abs(pt.x*r[4]+pt.y*r[5]+pt.z*r[6]),h=Math.abs(pt.x*r[8]+pt.y*r[9]+pt.z*r[10]),d=(t.position.y-150)/l-h;return Math.max(n*(u/c+h),o*(f/i+h))<2*(a-2)*d}function hi(){}function di({child:t}){t.updateMatrixWorld(!0),Ye()}function ql(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=hi,t.addEventListener("childadded",di),t.addEventListener("childremoved",Ye)}let M;function ca(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?jt:mn,t.blendDstAlpha=e?mn:jt}const ua=new ko,pi=t=>t.sceneSamples?.75:0;function pr(){const t=new Ao(1,1,{depthTexture:new Ma(1,1,Gr),minFilter:Ct,magFilter:Ct}),e=new za;e.setAttribute("position",new Sa([-1,-1,0,3,-1,0,-1,3,0],3));const n=new To(e,new jn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new $e},border:{value:0},cubic:{value:!1},toOld:{value:new q},toNew:{value:new q},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D image;
uniform highp sampler2D depths;
uniform mat4 toOld,toNew;
uniform vec2 inverseSize;
uniform float border;
uniform bool cubic;
uniform bool fresh,raw;
uniform float ground;


vec4 whole(vec4 c){return c.a>0.?vec4(c.rgb/c.a,1.):vec4(0.);}

vec4 shared(vec4 c){
if(ground==0.)return c;
return vec4(c.rgb,c.a<ground-.01?1.:clamp((c.a-ground)/(1.-ground),0.,1.));
}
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
c=shared(c);
float r=depthAt(px+ivec2(1,0)),l=depthAt(px-ivec2(1,0)),t=depthAt(px+ivec2(0,1)),b=depthAt(px-ivec2(0,1));


if(ground>0.?c.a>.99:max(depth,max(max(l,r),max(t,b)))<1.)return;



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
vec4 c=shared(cubic?resolveCity(uv):textureLod(image,uv,0.));


vec2 s=2.*inverseSize;
float far=max(z,max(max(textureLod(depths,uv+vec2(s.x,0.),0.).r,textureLod(depths,uv-vec2(s.x,0.),0.).r),
max(textureLod(depths,uv+vec2(0.,s.y),0.).r,textureLod(depths,uv-vec2(0.,s.y),0.).r)));
gl_FragColor=far==1.?whole(c):vec4(c.rgb,1.);
}`,depthFunc:Ur,alphaToCoverage:!0,blending:ka,blendSrc:jt,blendDst:mn,blendSrcAlpha:mn,blendDstAlpha:jt}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new q,view:new q,stamp:-1/0,lens:new Hr,eye:new dt,orientation:new Aa,previous:new q,current:new q,remaining:0}}async function Nl(t,e,n,o){M||(M=pr(),e.add(M.copy)),o!==null&&await Tn(t,[M.copy],n,M.target),o!==void 0&&await Tn(t,[M.copy],n,o)}function Gl(t){M!=null&&M.borrowed&&M.full===t&&(M.version=-1)}function fa(t,e,n,o,a){const{copy:r,target:s}=M,{uniforms:c}=r.material;try{t.setRenderTarget(o||s);const i=t.getClearAlpha();t.getClearColor(ua),t.setClearColor(0,c.ground.value=pi(t));try{si(t,n,()=>t.render(Ve,n))}finally{t.setClearColor(ua,i)}o&&!a&&(t.setRenderTarget(s),c.image.value=o.texture,c.depths.value=o.depthTexture,r.visible=!0,ca(r.material,!0),t.render(r,e))}catch(i){throw M.version=-1,i}finally{t.setRenderTarget(o),r.visible=!1,ca(r.material,!1),c.image.value=s.texture,c.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function Ul(t,e,n,o,a=null,r=!1,s=490,{width:c,height:i,part:l,renew:u}=t.domElement){var P;M||(M=pr(),e.add(M.copy));const{copy:f,target:h,projection:d,view:p}=M,m=f.material.uniforms,y=!!a&&r,w=a?r?ui():0:Ft.value?0:ci,z=c+2*w,T=i+2*w,v=a?c:z,A=a?i:T,g=M.full===a&&M.day===Ft.value&&M.sky===Jt()&&M.version===Ln&&M.border===w&&h.width===v&&h.height===A&&d.equals(n.projectionMatrix)&&o>=M.stamp,b=g&&p.equals(n.matrixWorldInverse),x=w?M.lens:n;if(w&&!b){x.copy(n,!1);const F=x.projectionMatrix.elements;F[0]*=c/z,F[5]*=i/T,F[8]*=c/z,F[9]*=i/T,x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),M.current.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse)}const L=r&&n.position.y>=500&&!((P=n.view)!=null&&P.enabled)&&(!!a||!Ft.value),k=L&&g&&!b&&M.remaining>0&&o-M.stamp<37&&Math.abs(M.orientation.dot(n.quaternion))>.99999999&&M.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(a?2*(w-2):40)*(n.position.y-150)&&fi(n,M.eye,c,i,w);m.fresh.value=!k,m.border.value=w,m.cubic.value=y&&Ft.value,k?(M.remaining--,m.toOld.value.multiplyMatrices(M.previous,M.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):b&&l&&a&&!w&&o-M.stamp<s?(u(l,n,M.lens,[a,h],c,i,()=>fa(t,n,M.lens,a,!1)),t.setRenderTarget(a)):(!b||o-M.stamp>=s)&&(M.borrowed=y,M.border=w,h.setSize(v,A),m.inverseSize.value.set(1/z,1/T),M.remaining=L?2:0,M.eye.copy(n.position),M.orientation.copy(n.quaternion),M.previous.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),M.full=a,M.day=Ft.value,M.sky=Jt(),M.stamp=o,M.version=Ln,d.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),fa(t,n,x,a,y)),y&&(t.setRenderTarget(h),m.image.value=a.texture,m.depths.value=a.depthTexture,f.material.uniformsNeedUpdate=!0),Ve.visible=!1,f.visible=!0;try{return t.render(e,n),y?h:a}finally{Ve.visible=!0,f.visible=!1}}const mr=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),Hl=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Vl=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,yr=19,Zl=t=>t===yr?1.42:2.11,vr=3,gr={value:[0,1,0]},Vn=new Ta(1,1);Vn.deleteAttribute("uv");Vn.deleteAttribute("normal");const wr=new jn({uniforms:{season:Rr,crownRay:gr},depthTest:!1,depthWrite:!1,transparent:!0,side:En,forceSinglePass:!0,blending:ka,blendSrc:jt,blendDst:jt,blendSrcAlpha:jt,blendDstAlpha:jt,vertexShader:`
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
gl_Position=center.y<-50.||genus==${yr}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function mi(){const t=new La(Vn,wr,1);return t.renderOrder=mr.crownShade,t.setColorAt(0,new ko),t.frustumCulled=!1,t}function Xl(t){const e=new La(Vn,wr,0);return e.renderOrder=mr.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(vr),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let Z=De[0],Pn=2048,It=512;const ot=new Pa(-1,1,-1,1,1,600);ot.layers.set(1);ot.up.set(0,0,-1);const Ut=ot.clone();Ut.layers.set(vr);const jo=new Ca({side:En});jo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Pe=t=>new Ao(Pn,Pn,{format:Bn,type:Fa,minFilter:Ct,magFilter:Ct,depthBuffer:!1,...t}),xr=new za;xr.setAttribute("position",new Sa([-1,-1,0,3,-1,0,-1,3,0],3));const yi="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Bo(t,e){const n=new To(xr,new jn({vertexShader:yi,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const kt=65,ne=new yn(new Uint16Array(kt*kt),kt,kt,Bn,Fa);ne.minFilter=ne.magFilter=Ct;const Y={shade:{value:null},leap:{value:new dt},metre:{value:1/Z}},Yt={ray:ct.sunRay.value,power:[0,0,0],air:[0,0,0]},Wo=Bo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:Y.shade,leap:Y.leap}),br=t=>Bo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:Y.shade,metre:Y.metre}),_o=br("min"),Do=br("max"),xe=new Vr,$o=Bo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:Y.shade}),Mr=mi();var wa;const Oo=!xa("bounce")&&(!In()||!!((wa=globalThis.location)!=null&&wa.search.includes("bounce")));let S,zr,Sr,We=!0,vo=0,go,D=0,V=0,I,un=-1,ie,Fe;const Lt=4,be=2**(Lt*Lt)-1;let ve=be,ao=0;function vi(t){if(!t||!I)return be;const e=o=>Math.max(0,Math.min(Lt-1,Math.floor(o/I.size*Lt)));let n=0;for(let o=e(t.min.z-I.z);o<=e(t.max.z-I.z);o++)for(let a=e(t.min.x-I.x);a<=e(t.max.x-I.x);a++)n|=1<<o*Lt+a;return n}function ha(){D===1&&(We=!0,ve=be),D=V=0}function kr(t){t&&I&&(t.max.x<I.x||t.min.x>I.x+I.size||t.max.z<I.z||t.min.z>I.z+I.size)||(ve|=vi(t),We=!0,vo=performance.now(),go??(go=vo))}const gi=5e3;let Cn=1/0;function wi(){var r;Cn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:a}=S;for(const s of[t,...e])s.dispose();if(ve=be,(r=a[1])==null||r.dispose(),a[1]=null,!mt.cityFrame.value.w&&!Oo)for(const s of[n,o])s.dispose()}function Ar(t){In()&&(Pn=1024,It=256);const e=Promise.all([Zn(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),Zn(()=>import("./city-gather-CsKpfgRp.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:a,gatherWGSL:r}])=>{const s=n(t);return Object.assign(S,{work:s,gatherNumbers:a,gather:s.kernel({name:"city light",code:r(kt)}),atlas:()=>s.texture(o,It*dn,It*sn/dn*1.5)}),S.gather.built}).catch(console.warn);S={city:Pe({depthBuffer:!0,minFilter:Ho,magFilter:Ho}),shades:[Pe(),Pe()],houses:Pe(),shown:Pe({format:Ra}),glow:[null,null],gather:null},zr=Tn(t,[Wo,_o,Do],xe,S.shades[0]).then(()=>e).then(()=>Tn(t,[$o,Mr],xe,S.shown)).then(()=>{var n;Sr=!!((n=S.gather)!=null&&n.ready),Cn=performance.now()}),Oo&&Zn(async()=>{const{bounce:n}=await import("./bounce-light-lQfXUfD0.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{Ir.bounce=(o,a,r,s,c)=>n(o,a,r,s,c,bi(),Ot(a.position.x,a.position.z))}).catch(console.warn)}function Kl(t){return S||Ar(t),{linked:zr,camera:xe,casters:{material:jo,camera:ot,target:S.city},draws:[[Wo,S.houses],[_o,S.houses],[Do,S.houses],[$o,S.shown],[Mr,S.shown]]}}let At,rt,pe;const ro=(t,e)=>t.every((n,o)=>n===e[o]);function Yl(t,e=2500){return rt==null||rt(),At=t,new Promise(n=>{const o=setTimeout(()=>rt==null?void 0:rt(),e);rt=()=>{clearTimeout(o),At=rt=void 0,n()}})}const xi=()=>pe&&ct.dayMix.value===1&&ro(pe.ray,ct.sunRay.value)&&ro(pe.sun,ct.sunPower.value)&&ro(pe.air,ct.skyPower.value),bi=()=>(S==null?void 0:S.frame)&&D!==1&&{city:S.houses.texture,ground:ne,shade:mt.cityFrame.value.w?mt.cityShade.value:S.houses.texture,frame:S.frame,...Yt};function Mi(t,e=Z){const n=t%Lt,o=Math.floor(t/Lt),a=e/Lt,r=n*a-e/2,s=e/2-o*a;return{column:n,row:o,left:r,right:r+a,bottom:s,top:s-a}}function zi(t,e){const n=Math.floor(Ot(t,e)/5)*5-5;I={x:t-Z/2,z:e-Z/2,size:Z,base:Math.max(-4,Math.min(n,0))};for(let o=0,a=0;o<kt;o++)for(let r=0;r<kt;r++,a++)ne.image.data[a]=Zr.toHalfFloat(Ot(I.x+r*Z/(kt-1),I.z+o*Z/(kt-1)));ne.needsUpdate=!0,ot.position.set(t,400,e),ot.lookAt(t,0,e),ot.updateMatrixWorld(),Y.metre.value=1/Z}function Si(t,e,n){const{column:o,row:a,left:r,right:s,bottom:c,top:i}=Mi(n),l=Pn/Lt;Object.assign(ot,{left:r,right:s,bottom:c,top:i}),ot.updateProjectionMatrix();const{overrideMaterial:u,background:f}=e,h=t.getClearColor(new ko),d=t.getClearAlpha();e.overrideMaterial=jo,e.background=null,t.setClearColor(0,1),S.city.viewport.set(o*l,a*l,l,l),S.city.scissor.copy(S.city.viewport),S.city.scissorTest=!0,t.setRenderTarget(S.city);try{t.render(e,ot)}finally{t.setClearColor(h,d),Object.assign(e,{overrideMaterial:u,background:f})}}function ki(t){for(const[e,n,o]of[[_o,S.city,S.shades[0]],[Do,S.shades[0],S.houses]]){const a=Y.shade.value;Y.shade.value=n.texture,t.setRenderTarget(o),t.render(e,xe),Y.shade.value=a}S.frame={...I}}function Ai(){un=At?-1:Jt(),pe=At;const{ray:t,sun:e,air:n}=At??{ray:ct.sunRay.value,sun:ct.sunPower.value,air:ct.skyPower.value};Yt.ray=[...t],Yt.power=Array.from(e,o=>t[1]>0?.5*o:0),Yt.air=Array.from(n,o=>.34*o)}function Ti(t){const[e,n,o]=Yt.ray,a=Math.max(.001,Math.hypot(e,o)),r=Math.max(.02,n)/a,s=I.size/De[0],c=Math.min(11,Math.ceil(Math.log2(90/r/s)));let i=V?Y.shade.value:S.houses.texture;const[l,u]=S.shades;for(const f=Math.min(c,V+2);V<f;V++){const h=V,d=c-1-h&1?l:u,p=s*2**h;Y.shade.value=i,Y.leap.value.set(e/a*p/I.size,o/a*p/I.size,p*r),t.setRenderTarget(d),t.render(Wo,xe),i=d.texture}return Y.shade.value=i,V<c?!1:(V=0,!0)}function Li(t,e){const{autoClear:n}=t,{background:o}=e,{size:a}=I;Object.assign(Ut,{left:-a/2,right:a/2,bottom:a/2,top:-a/2}),Ut.position.copy(ot.position),Ut.quaternion.copy(ot.quaternion),Ut.updateMatrixWorld(),Ut.updateProjectionMatrix(),gr.value=Yt.ray,t.setRenderTarget(S.shown),t.render($o,xe),t.autoClear=!1,e.background=null;try{t.render(e,Ut)}finally{t.autoClear=n,e.background=o}}function fn(t){const e=[900,2e3];let n=De.indexOf(Z);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return De[n]}function da(t,e,n){const o=t-e,a=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+a)/n*4)*n/4}let wo=!1;function Ql(t,e,n,o,a,r,s,c=0){D?Cn=performance.now():performance.now()-Cn>gi&&wi(),s?{x:n,z:o,range:a}=s:wo&&Math.max(Math.abs(n-ie),Math.abs(o-Fe))>Z/8&&ha(),wo=!!s,D&&fn(a)!==Z&&ha();for(let i=0;i<3;i++)if(Ci(t,e,n,o,a,r,c),!D||!mt.cityFrame.value.w||mt.cityFrame.value.w===1/Z)return}function Pi(t,e,n){const o=n/2/C,a=t/C,r=e/C;return Xo(a-o,r-o)&&Xo(a+o,r+o)}function Ci(t,e,n,o,a,r,s){var l,u,f;const c=!ct.dayMix.value&&!At;if(c&&(!Oo||fn(a)!==De[0]&&!D)||!D&&!Pi(n,o,fn(a))||(S||Ar(t),!Sr)||wo&&D===2+sn)return;const i=t.getRenderTarget();if(!D){const h=fn(a),d=h/16,p=ie===void 0||h!==Z||Math.max(Math.abs(n-ie),Math.abs(o-Fe))>d,m=performance.now(),y=We&&s&&m-(go??(go=m))<s,w=!y&&m-vo>(I?400:0);if(!I&&y||r&&I&&h===Z)return;if(We&&w||p)p&&(ie=da(n,ie,d),Fe=da(o,Fe,d),Z=h,ve=be),We=!1,ao=ve||be,ve=0,go=void 0,D=1;else{if(c)return;if(At?pe!==At:un!==Jt()){if(!At&&xi())return void(un=Jt());D=2}else return void(rt==null?void 0:rt())}}if(D===1){for(V||(zi(ie,Fe),t.initTexture(ne));!(ao>>V&1);)V++;Si(t,e,V++),ao>>V||(V=0,ki(t),D=c?0:2,c&&(un=-1,(u=mt.cityGlow).value??(u.value=(l=S.glow)[0]??(l[0]=S.atlas()))))}else if(D===2)V||Ai(),Ti(t)&&(D=3);else{const h=D-3,{work:d,gather:p,gatherNumbers:m}=S,y=(f=S.glow)[1]??(f[1]=S.atlas()),w=d.numbers(m({level:h,cells:It,frame:I,...Yt}));if(p.run([{bind:[y,S.houses.texture,Y.shade.value,ne,d.soft,w],groups:[It/8,It/8]}]),++D===3+sn){D=0,S.glow.reverse();const z=It*sn/dn;mt.cityGlow.value&&d.copy(S.glow[1-S.glow.indexOf(y)],y,0,z,It*dn,z/2),mt.cityGlow.value=y,Li(t,e),mt.cityShade.value=S.shown.texture,mt.cityFrame.value.set(I.x,I.z,I.base,1/I.size),Ye()}}t.setRenderTarget(i)}const Fi=3,Ri=3,Qt=Fi*Ri,Fn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Qt*4)},castBody:{value:new Float32Array(Qt*4)},castRoof:{value:new Float32Array(Qt*4)}},Ii=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Qt}],castBody[${Qt}],castRoof[${Qt}];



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
}`;function Jl(){Fn.castCount.value=0,Fn.castTop.value=-1e4}const pa=3.27;function tc({x:t,z:e,yaw:n,level:o,slope:a,hinges:r,layout:s,strength:c}){if(c<=0)return;const{castCount:i,castTop:l,castPose:u,castBody:f,castRoof:h}=Fn,d=s.length/2,p=Math.tan(a),m=s.rail;l.value=Math.max(l.value,o+pa+d*Math.abs(p));const y=m?[-d,m.front.pivot,m.rear.pivot,d]:[-d,d];for(let w=1;w<y.length&&i.value<Qt;w++){const z=(y[w-1]+y[w])/2,T=(y[w]-y[w-1])/2,v=Jr(m,z),A=v&&(r==null?void 0:r[v.lane])||0,g=(v==null?void 0:v.pivot)??0,b=Math.sin(A)*(z-g),x=Math.cos(A)*(z-g)+g,L=Math.cos(n),k=Math.sin(n),P=4*i.value++;u.value.set([t+L*b+k*x,e-k*b+L*x,Math.cos(n+A),Math.sin(n+A)],P),f.value.set([s.width/2,T,o-x*p,p],P),h.value.set([pa,Math.hypot(s.width/2,T),c,0],P)}}const E=new Pa(-1,1,1,-1,.5,2400),xo=new dt,bo=new Aa,qo=new q;E.layers.set(1);let hn;const ec=t=>{hn=t};let ma;function Ei(){if(ma===Jt())return;ma=Jt();const[t,e,n]=ct.sunRay.value;xo.set(t,Math.max(e,.05),n).normalize(),E.position.copy(xo),E.lookAt(0,0,0),bo.copy(E.quaternion).invert(),qo.makeRotationFromQuaternion(bo),gt=!0}const No=new Ca({side:En,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ht={sunScroll:{value:new $e},sunDepth:{value:null},sunMatrix:{value:new q},sunParams:{value:new dt(0,0,0)},sunSoft:{value:new $e},...Fn},ji=t=>`
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec2 sunScroll;
uniform vec3 sunParams;
uniform vec2 sunSoft;
float sunTap(vec3 q,vec2 at,float lift){return texture(sunDepth,q+vec3(at,-lift));}

bool sunCoarse=false;
${t?`float sunEase=1.;
`:""}// Cleared by ground that carries shadow cards of its trees, and by the trees.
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
vec2 d=vec2(.34,.17)*sunParams.x${t?"*sunEase":""};
float sun=.5*(sunTap(q,d,0.)+sunTap(q,-d,0.));





if(sun>0.&&sunSoft.x>0.){
float far=0.;
vec2 at=vec2(.96,.28);
for(int i=0;i<12;i++){
if(i==4&&far>3.99){far=12.;break;}
float t=sqrt(1.-float(i)/12.);
far+=sunTap(q,at*t*sunSoft.x${t?"*sunEase":""},t*sunSoft.y);
at=mat2(-.73737,.67549,-.67549,-.73737)*at;
}


sun=min(sun,smoothstep(0.,1.,far/6.-1.)${t?"+1.-sunEase":""});
}
return mix(outside,sun,cover);
}
${Ii}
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
sunUsed=exposure*groundUsed;
sunHit=exposure*max(0.,sunRay.y);
#ifdef SNOW
sunHit*=mix(1.,${Er},snowCover);
#endif
}
`,nc=ji(!1);function Bi(t,e,n,o,a){const r=t>0?8-t:0,s=e>0?8-e:0;t&&Mo(r,0,Math.abs(t),8,n,o,a),e&&Mo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,a)}function Mo(t,e,n,o,a,r,s){for(let c=e;c<e+o;){const i=c+r&7,l=Math.min(8-i,e+o-c);for(let u=t;u<t+n;){const f=u+a&7,h=Math.min(8-f,t+n-u);s(u,c,f,i,h,l),u+=h}c+=l}}let on,an,ya,zo=850,So=!1;function Tr(){const t=In()?1024:2048,e=new Ma(t,t,Xr);return e.wrapS=e.wrapT=lo,e.compareFunction=Kr,e.magFilter=e.minFilter=Ct,new Ao(t,t,{format:Bn,depthTexture:e})}const oc=()=>({material:No,camera:E,target:G??Tr()});let G,gt=!0,Go=!1,Ze,Xe,lt,_e=-1/0;const Et=new dt,Me=[],Uo=[],Re={x:0,y:0,w:0,h:0},ac=t=>{t===No?gt=!0:kr()};function rc(t=!1,e){t||kr(e),e?!gt&&!e.isEmpty()&&(t?Uo:Me).push(e.clone().applyMatrix4(qo)):t?Go=!0:gt=!0}function Lr(t,e,n){let o=8,a=8,r=0,s=0;for(const{min:c,max:i}of Me){const l=Math.max(0,Math.floor((c.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),f=Math.max(0,Math.floor((c.y-e)/n-.01)),h=Math.min(8,Math.ceil((i.y-e)/n+.01));l>=u||f>=h||(o=Math.min(o,l),r=Math.max(r,u),a=Math.min(a,f),s=Math.max(s,h))}return o>=r?!1:(Object.assign(Re,{x:o,y:a,w:r-o,h:s-a}),!0)}const sc=t=>_e>=t;function ic(t,e,n,o,a,r=!1,s=0,c=r){const i=Ht.sunParams.value,l=jr(),u=Ft.value&&ct.sunLight.value[0]>0;if(i.z=u?1-Ia.smoothstep(a,l?850:1900,l?1550:3e3):0,!i.z)return;Ei();const f=So&&a<zo;if(!r&&!c&&(Go&&(gt=!0),Me.push(...Uo.splice(0))),r&&G&&lt&&!f&&!gt){performance.now()-_e>=Math.max(s,150)&&va(t,e);return}G||(G=Tr(),G.width===1024&&(zo=1300),i.x=1/G.width);const h=a<86||lt===160&&a<116,d=a>440||lt===1024&&a>=300,p=!l&&G.width>=2048&&a>(lt===2048?620:760),m=h?160:p?2048:d?1024:448,y=m/8;Et.set(n,18,o).applyQuaternion(bo);const w=Math.round(Et.x/y)*y,z=Math.round(Et.y/y)*y;if((!gt||performance.now()-_e<Math.max(s,150))&&!f&&Ze===w&&Xe===z&&lt===m){performance.now()-_e>=Math.max(s,150)&&va(t,e);return}Pr(t,e,w,z,m,a)}function va(t,e){Me.length&&(Lr(Ze-lt/2,Xe-lt/2,lt/8)&&Pr(t,e,Ze,Xe,lt,1/0,!0),Me.length=0)}function Pr(t,e,n,o,a,r,s=!1){const c=Ht.sunParams.value,i=a/8,l=(n-Ze)/i,u=(o-Xe)/i,f=s||!gt&&a===lt&&a>=1024&&Math.abs(n-on)<=a&&Math.abs(o-an)<=a&&r>=zo&&Math.abs(Et.z-ya)<400&&Math.abs(l)+Math.abs(u)===1&&!Lr(n-a/2,o-a/2,i);f||(on=n,an=o,ya=Et.z,E.far=a>1024?6400:2400,Et.set(n,o,Et.z).applyQuaternion(E.quaternion),E.position.copy(Et).addScaledVector(xo,E.far/2),E.updateMatrixWorld());const h=(n-on)/i&7,d=(o-an)/i&7,p=n-on-a/2,m=o-an-a/2,y=G.width/8;function w(b,x,L,k){E.left=p+b*i,E.bottom=m+x*i,E.right=E.left+L*i,E.top=E.bottom+k*i,E.updateProjectionMatrix()}function z(b,x,L,k,P,F){w(b,x,P,F),G.viewport.set(L*y,k*y,P*y,F*y),G.scissor.copy(G.viewport),G.scissorTest=P*F<64,t.setRenderTarget(G),t.render(e,E)}gt=!1,!s&&!f&&(Go=!1,Uo.length=0),Me.length=0,_e=performance.now();const T=t.getRenderTarget(),v=e.overrideMaterial,A=e.background;let g;try{e.background=null,e.overrideMaterial=No,a===160&&(g=hn==null?void 0:hn({a:n,b:o,width:a,texel:a/G.width,rays:qo}))&&(g.visible=!0),s?Mo(Re.x,Re.y,Re.w,Re.h,h,d,z):f?Bi(l,u,h,d,z):z(0,0,0,0,8,8),w(0,0,8,8),Ht.sunScroll.value.set(h/8,d/8),c.y=a/G.width*1.35,a>448||xa("soft")?Ht.sunSoft.value.set(0,0):Ht.sunSoft.value.set(.42/a,16/(E.far-E.near)),Ht.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),So=s?So:f,Ze=n,Xe=o,lt=a,Ht.sunDepth.value=G.depthTexture}catch(b){throw gt=!0,b}finally{g&&(g.visible=!1),t.setRenderTarget(T),e.overrideMaterial=v,e.background=A}}const Cr={value:new pn},Qe=[.905,-.426,5.2];let Q=Qe,st=Qe,at=Qe[2],so;function Fr(){Cr.value.set(st[0],st[1],(.003+.00512*at)/.0296,Math.sqrt(at/Qe[2]))}Fr();function lc({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Q=Qe;return}const n=t*Math.PI/180;Q=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:st.slice(0,2),Math.min(18,Math.max(0,e))]}function Wi(t){const e=so===void 0?1/0:Math.min(.1,Math.max(0,t-so));if(so=t,st===Q&&at===Q[2])return!1;const n=st[0]*Q[0]+st[1]*Q[1]<.985,o=n?0:Q[2];return at+=Math.min(Math.abs(o-at),1.6*e)*Math.sign(o-at),e===1/0&&(at=Q[2]),(!n||!at||e===1/0)&&(n?st=Q:at===Q[2]&&(Q=st=[st[0],st[1],at])),Fr(),st===Q&&at===Q[2]}const _i=`
vec3 horizonColor(vec3 ray) {
if(!daylight) {

float city = .5-.5*ray.z;
return mix(mix(vec3(.092,.142,.242),vec3(.170,.168,.206),city*city),vec3(.222,.200,.186),.75*weatherAir.x);
}
float facing = max(0.,dot(ray.xz,sunSide));
float lobe = facing*facing*(1.-.85*smoothstep(0.,.30,-ray.y));

return mix(skyAway,skyGlow,mix(lobe*lobe,lobe,skyParams.y));
}



vec3 streetLight(vec3 p, vec4 city) {
sunHit*=cloudSun(p);
vec3 light=sunPower*sunHit+skyPower*city.a*(.5+.5*skyward)+.6*city.rgb;
return mix(sqrt(light)/(skyTone+sunUsed*sunTone),vec3(1.),selfLit);
}
${Br}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,io=4,le={seaIce:$r,seaWind:Cr,waveField:{value:null},skyMirror:{value:null},lampPaths:{value:null},lampView:{value:new pn},lampEye:{value:new $e},ferries:{value:Array.from({length:io},()=>new pn)},bends:{value:new Float32Array(io)},speeds:{value:new Float32Array(io)},boatCount:{value:0}};function cc(t,e,n){Wi(Or.value)&&qr();let o=0;for(const a of t){if(a.mode!=="ferry"||Math.hypot(e-a.x,n-a.z)>3800)continue;const r=(a.angle+(a.reverse?180:0))*Math.PI/180;if(le.ferries.value[o].set(a.x,a.z,-Math.sin(r),Math.cos(r)),le.bends.value[o]=a.bend||0,le.speeds.value[o]=Ia.smoothstep(a.speed||0,.35,5.6),++o===le.ferries.value.length)break}le.boatCount.value=o}const Di=`
uniform vec3 skyFire;
${Wr}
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
color=skyFire*sun*vec3(.635,.62,.60)+above*(.88+.86*weatherAir.x)*(cloud.g+.26*cloud.b)+back*cloud.b;

color=mix(color,above*1.22*cloud.a,.5*weatherAir.x);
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
`;async function $i(){try{return await _a(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await Dn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function uc(t){const e=new yn(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=lo,e.generateMipmaps=!0,e.anisotropy=In()?1:2,e.magFilter=Ct,e.minFilter=Yr,e.needsUpdate=!0,le.waveField.value=e,$i().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const a=ts(new yn(n,256,256,Bn));a.wrapS=a.wrapT=lo,a.generateMipmaps=!0,a.magFilter=Ct,a.minFilter=Qr,a.needsUpdate=!0;const r=new To(new Ta(2,2),new jn({depthWrite:!1,uniforms:{daylight:Ft,grain:{value:a},...Dr},vertexShader:`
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
      ${_i}
      ${Di}
      ${_r}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,t.add(r),a}const rn=192,Rn=new yn(new Uint8Array(rn*rn*4),rn,rn,Ra);Rn.minFilter=Rn.magFilter=Ct;Rn.needsUpdate=!0;const fc={lampField:{value:Rn},lampCorner:{value:new $e(1e6,1e6)}},hc={points:null,count:0,from:0,to:0,turn:0},dc={walls:new Map,doors:new Map,stale:!1},pc=`
uniform sampler2D lampField;
uniform vec2 lampCorner;
vec3 lampAt(vec3 p,vec3 n,vec3 viewDir,float gloss){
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


vec3 lightUp(vec3 c,vec3 more){return sqrt(c*c+more*more);}
vec3 localLamp(vec3 p,vec3 n,vec3 viewDir,float gloss){
vec4 back=bounced(p,n);
return lightUp(lampAt(p,n,viewDir,gloss),back.rgb*back.a);
}
`;function Oi({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:a,groups:r,lanes:s,apron:c}){const{x:i,z:l,pixelsWide:u,pixelsHigh:f,metresPerPixel:h}=t,d=u*h,p=f*h,m=Se(i,l);if(Se(i+d,l+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!c.patches.length||Se(c.x,c.z)!==m||c.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],w=Math.cos(e),z=Math.sin(e);for(const[g,b,x,L="south"]of r){const k=x.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");k.forEach((P,F)=>{for(let R=0;R<P.length;R++){const B=P[R];if(B===" ")continue;const X=a[B];if(!X||!["produce","textiles"].includes(X.goods))throw Error("Unknown stall design "+B);const qt=(R-(P.length-1)*.5)*n,Je=(F-(k.length-1)*.5)*o,Nt=i+g*h+qt*w+Je*z,oe=l+b*h+Je*w-qt*z;if(!(Nt>=i&&Nt<i+d&&oe>=l&&oe<l+p))throw Error("Stall outside market crop");const N=F===0&&(k.length>1||L==="north")?-1:1;y.push({x:Nt,z:oe,canopy:X,yaw:e,front:N,heading:e+(N<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of s){const[b,x,L,k]=g;if(g.length!==6||!g.every(Number.isFinite)||b===L&&x===k)throw Error("Invalid market lane");if(Se(b,x)!==m||Se(L,k)!==m)throw Error("Market lane outside tile")}function T(g,b,x,L,k){const P=k+Math.abs(x),F=k+Math.abs(L);if(g+P<=i||b+F<=l||g-P>=i+d||b-F>=l+p)return!1;const R=k*(Math.abs(x)+Math.abs(L));for(const B of y){const X=B.x-g,qt=B.z-b;if(Math.abs(X)<P&&Math.abs(qt)<F&&(!R||Math.abs(X*L-qt*x)<R))return!0}return!1}function v(g,b,x=1.92){return T(g,b,0,0,x)}function A({x:g,z:b,dx:x,dz:L,offset:k,length:P}){const F=x*P/2,R=L*P/2;return T(g+L*k+F,b-x*k+R,F,R,2.4)}return{tile:m,frame:{x:i,z:l,width:d,depth:p},apron:c,yaw:e,stalls:y,lanes:s,obstructed:v,crossesStalls:A}}const qi={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},mc=Oi(qi);export{Rs as $,ll as A,il as B,vl as C,Di as D,Vl as E,Cr as F,_a as G,Tn as H,Dn as I,cs as J,us as K,hs as L,fs as M,hc as N,Ps as O,gl as P,wl as Q,rc as R,Tl as S,Il as T,Os as U,Ml as V,qn as W,ds as X,xl as Y,kl as Z,ks as _,Yl as a,Hl as a$,El as a0,_l as a1,Vs as a2,Ve as a3,kr as a4,Vo as a5,Al as a6,Fn as a7,Ii as a8,Ol as a9,Rl as aA,ms as aB,Nl as aC,Ul as aD,ui as aE,Gl as aF,si as aG,Vi as aH,io as aI,Bt as aJ,Jl as aK,tc as aL,Zi as aM,ec as aN,yr as aO,$a as aP,Dt as aQ,ol as aR,vs as aS,al as aT,Ll as aU,Na as aV,j as aW,O as aX,Pl as aY,Sl as aZ,zl as a_,le as aa,dc as ab,Da as ac,qi as ad,ji as ae,Xi as af,ri as ag,Ki as ah,Po as ai,lc as aj,bi as ak,Ji as al,Cl as am,sl as an,Ba as ao,qe as ap,Is as aq,je as ar,tl as as,el as at,nl as au,ps as av,Se as aw,ae as ax,U as ay,Fl as az,_i as b,Xl as b0,wt as b1,ht as b2,rl as b3,Es as b4,gs as b5,Zl as b6,Ye as b7,Xo as b8,yl as b9,bl as ba,ql as bb,ac as bc,Qi as bd,uc as be,Fs as bf,$l as bg,ic as bh,sc as bi,Ql as bj,cc as bk,Dl as bl,Kl as c,mr as d,nc as e,Ht as f,Bl as g,Ot as h,Wl as i,pc as j,mc as k,fc as l,_n as m,jl as n,hl as o,ii as p,W as q,fl as r,oc as s,C as t,Yi as u,dl as v,pl as w,ml as x,cl as y,ul as z};
