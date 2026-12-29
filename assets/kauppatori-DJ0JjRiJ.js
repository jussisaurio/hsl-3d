const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-DLWknUDp.js","assets/three-DldkCG07.js","assets/bounce-light-BRwg-MMN.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as Pt,O as te,o as Ua,s as ct,K as Pr,c as Dn,$ as _e,j as mn,k as cn,g as mt,a0 as Na,P as Ga,a1 as Ha,a2 as Va,u as Za,a3 as Ka,q as Xa,a4 as Ya,w as Qa,Q as Ja}from"./three-DldkCG07.js";import{M as _,i as Rr,V as dt,D as Wn,ck as Lt,ab as ts,ah as On,B as Io,f as yn,C as Eo,cr as es,j as Bo,$ as Ct,an as Fr,ar as ns,F as jr,af as _n,Q as It,Z as vn,aX as Ir,aR as os,a as $e,cB as Er,ay as rs,b4 as Br,cp as Dr,at as Wr,cG as Or,aD as gn,bg as $n,H as _r,cE as as,ci as to,cK as ss,aB as $r,a2 as nr,cj as qr,aJ as is,Y as vo,a7 as ls,m as cs,cL as us}from"./core-ChOuTcgi.js";import ee from"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import{i as fs,p as hs}from"./card-only-RD6dG7wJ.js";const ds=14,ps=9327,ms=4742,ys=1216,vs=16,gs=2,ws={west:-4,east:4,north:-3,south:4},xs={west:-23,east:17,north:-22,south:10},Do={zoom:ds,originX:ps,originZ:ms,tileSize:ys,terrainStep:vs,roofStep:gs,bundledBounds:ws,bounds:xs},{zoom:qe,originX:ht,originZ:wt,tileSize:P,terrainStep:$,roofStep:gl}=Do,Ur=Object.freeze(Do.bundledBounds),wl=P/2,G=Object.freeze(Do.bounds),re=Object.freeze([G.west*P,G.east*P,G.north*P,G.south*P]),Ue=2**qe,qn=Ue/2,bs=t=>(t/360*Ue+qn-ht)*P,Ms=t=>(qn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-wt)*P,zs=t=>Math.atan(Math.sinh(Math.PI*(1-(wt+t/P)/qn)))*180/Math.PI,ks=t=>(t/P+ht-qn)*360/Ue;function xl(t,e){return[bs(e),Ms(t)]}function bl(t,e){return[zs(e),ks(t)]}function Un(t,e){return ht+t+"-"+(wt+e)}function ze(t,e){return Un(Math.floor(t/P),Math.floor(e/P))}const Ml=Un(0,0);function Ss(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=Ue||o>=Ue)throw new RangeError("Tile outside grid "+t);return[n-ht,o-wt]}const Nr="/detail-index.pack";function As(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function Ts(t,e,n=Nr){let o;return function(){return o??(o=e(n).then(async a=>{if(!a.ok)throw Error("Detail index HTTP "+a.status);const s=await a.json();Object.assign(t,s)}).catch(a=>{throw o=void 0,a}))}}var Lr;const Dt=((Lr=ee)==null?void 0:Lr[Nr])&&Ts(ee,Nn);function zl(){Dt==null||Dt().catch(()=>{})}const kl=()=>Dt==null?void 0:Dt();function Gr(t){return!ee||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(ee[t]??t.slice(1))}let Hr=!0;queueMicrotask(()=>{Hr=!1});async function Nn(t,e){var r,a;Hr&&await Promise.resolve(),Dt&&!ee[t]&&As(t)&&((r=e==null?void 0:e.signal)==null||r.throwIfAborted(),await Dt(),(a=e==null?void 0:e.signal)==null||a.throwIfAborted());const n=Gr(t),o=await globalThis.fetch(n,e);return!ee||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function or(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const Ls=3e4;async function Vr(t,e,n=[],o){o==null||o.throwIfAborted();const r=t();let a,s;try{return await new Promise((c,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),r.onmessage=({data:l})=>c(l),or(r,i),a=setTimeout(()=>i(Error("Worker job timed out")),Ls),e instanceof Promise?e.then(l=>{r.onmessage&&!(o!=null&&o.aborted)&&r.postMessage(l,n)}).catch(i):e!==void 0&&r.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(a),r.onmessage=null,or(r,null),r.terminate()}}function Cs(t){const e=globalThis.__hslBoot,n=Gr(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function Ps(t){const e=await Cs(t);if(e)return e;const n=await Nn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Wo(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:r=>(r-t)/n,v:r=>(r-e)/o,x:r=>t+r*n,z:r=>e+r*o})}const Zr=Wo(re[0],re[2],re[1]-re[0],re[3]-re[2]),Sl=Wo(-3600,-7800,12e3),Al=Wo(-2150,-1800,5200);function Oo(t,e=qe){const n=2**(qe-e);return{size:P*n,scale:n,west:Math.floor((ht+t.west/P)/n),north:Math.floor((wt+t.north/P)/n),east:Math.ceil((ht+t.x(1)/P)/n),south:Math.ceil((wt+t.z(1)/P)/n)}}function Tl(t){const e=Oo(t),n=[];for(let o=e.north;o<e.south;o++)for(let r=e.west;r<e.east;r++){const a=r-ht,s=o-wt;n.push({key:Un(a,s),u:t.u(a*P),v:t.v(s*P),width:P/t.width,height:P/t.height})}return n}const wn=11,Ll=1024,Vt=Oo(Zr,wn),Cl=Vt.size,Wt=Vt.scale,Pl={west:(Vt.west*Wt-ht)*P,east:(Vt.east*Wt-ht)*P,north:(Vt.north*Wt-wt)*P},Rs=Oo(Zr,wn-1);function Rl(t,e,n){const o=t===wn?Vt:t===wn-1?Rs:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function Kr(){const{west:t,north:e,east:n,south:o}=Vt,r=[];for(let a=t;a<n;a++)for(let s=e;s<o;s++){const c=a*Wt-ht,i=s*Wt-wt;r.push({key:a+"-"+s,dx:c,dz:i})}return r}const Fs=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Fs,path:2,rail:3,transit:2});const D=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Fl=[D.road,D.junction,D.tram,D.railway,D.terminal,D.garden],jl=[D.pavement,D.kerb,D.tactile,D.zebra,D.line,D.hatch,D.border,D.speed30,D.exposedTram,D.junction],Il=30,El=7.5,Bl=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Dl="Street strips",Wl=6,Ol=65536,_l=1e3;new Set(Object.values(D));D.railway+"",D.terminal+"",D.kerb+"";const q=P/$,ke=q+1;function $l(t,e,n,o=new Float32Array(ke*ke)){for(let r=0;r<ke;r++)for(let a=0;a<ke;a++)o[r*ke+a]=n(t*P+$*a,e*P+$*r);return o}function rr(t,e,n,o,r){return t+(e-t)*o+(n-t)*r}function ql(t,e,n){const o=Math.floor(e/$)*$,r=Math.floor(n/$)*$,a=(e-o)/$,s=(n-r)/$,c=t(o+$,r),i=t(o,r+$);return a+s<=1?rr(t(o,r),c,i,a,s):rr(t(o+$,r+$),i,c,1-a,1-s)}const ut=(G.east-G.west)*q+1,Ne=(G.south-G.north)*q+1;function eo(t){const e=new Int8Array(t),n=new Int16Array(Ne*ut);let o=0;for(let a=0;a<Ne;a++){let s=0,c=0;for(let i=a*ut;i<(a+1)*ut;i++){const l=a?n[i-ut]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+l-c+u,c=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const r=new Map;for(const{dx:a,dz:s}of Kr())r.set(a+","+s,Jr(n,a,s));return{heights:n,regions:r}}const Xr=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,Yr=12,Qr=q*Wt/4;function Jr(t,e,n,o){const r=Qr+1,a=new Float32Array(r*r);if(!t&&!o)return a.fill(-2);const s=(e-G.west)*q,c=(n-G.north)*q,i=new Int16Array(r+1);i.fill(32767);for(let l=-1;l<r;l++){const u=c+l*4,h=Math.max(u,0),f=Math.min(Ne-1,u+4);let d=32767;for(let p=-1;p<r;p++){const m=s+p*4,y=Math.max(m,0),w=Math.min(ut-1,m+4);let x=32767;for(let v=h;v<=f;v++){if(o){for(let g=y;g<=w;g++)x=Math.min(x,_o(o,g,v));continue}const S=v*ut+w;for(let g=v*ut+y;g<=S;g++)x=Math.min(x,t[g])}const T=Math.min(i[p+1],x);i[p+1]=x,p>=0&&l>=0&&(a[l*r+p]=Math.min(T,d)*.1-(Xr(e*q+p*4,n*q+l*4)?Yr:2)),d=T}}return a}const js=Math.ceil(ut/8);function _o(t,e,n){const o=(n>>3)*js+(e>>3),r=t.address[o];if(!r)return t.base[o];const a=(n&7)*8+(e&7);return r>0?t.base[o]+t.bytes[(r-1)*64+a]:t.full[(-r-1)*64+a]}const ce=4,nt=ce*q+4,W=nt*2+1;(-G.north*q-nt)*ut+-G.west*q-nt;const Re=2,Ht=(ce-Re)*q,ue=W-Ht,Is=[[Ht,Ht,ue,ue]],Es=[[0,0,W,Ht],[0,Ht,Ht,ue],[ue,Ht,W,ue],[0,ue,W,W]];function ta(t,e,n=new Int16Array(W*W)){const o=new Int8Array(t);let r=0;for(const[a,s,c,i]of e)for(let l=s;l<i;l++){let u=0,h=0;for(let f=l*W+a,d=l*W+c;f<d;f++){const p=l>s?n[f-W]:0;let m=o[r++];m===-128&&(m=o[r++]&255|o[r++]<<8),u=n[f]=m+u+p-h,h=p}}if(r!==o.length)throw Error("Invalid centre grid");return n}function Bs(t){const e=new Map,n=Qr+1,o=new Float32Array(n*n).fill(-2);for(const{dx:r,dz:a}of Kr()){if(r>=ce||r+Wt<=-ce||a>=ce||a+Wt<=-ce){e.set(r+","+a,o);continue}const s=o.slice();e.set(r+","+a,s);for(let c=0;c<n;c++){const i=a*q+c*4;if(!(Math.abs(i)>nt-4))for(let l=0;l<n;l++){const u=r*q+l*4;if(Math.abs(u)>nt-4)continue;let h=32767;for(let f=-4;f<=4;f++){const d=(nt+i+f)*W+nt+u;for(let p=d-4;p<=d+4;p++)h=Math.min(h,t[p])}s[c*n+l]=h*.1-(Xr(u,i)?Yr:2)}}}return e}const Ge=8,Rt=new Map,xn=(t,e)=>(t+32768)*65536+e+32768;let ea=0;const Ds=()=>ea;function Ul(t,e){const n=[],o=[],r=new Map,a=new Map,s=([u,h,f])=>{let d=r.get(u);d||r.set(u,d=new Map);let p=d.get(f);return p||d.set(f,p=new Map),p.has(h)||p.set(h,n.push(u,h,f)/3-1),p.get(h)};for(const u of t)if(u!=null&&u.treads)for(let h=0;h<u.treads.length;h+=2)for(let f=u.treads[h];f<u.treads[h+1];f+=3){const[d,p,m]=[0,1,2].map(F=>{const B=3*u.index[f+F];return u.xyz.subarray(B,B+3)});if([d,p,m].every(([F,B,K])=>B<Math.max(0,e(F,K))))continue;const y=p[0]-d[0],w=p[2]-d[2],x=m[0]-d[0],T=m[2]-d[2],v=Math.abs(y*T-w*x),S=p[1]-d[1],g=m[1]-d[1],M=Math.hypot(S*T-w*g,v,y*g-S*x);if(v<1e-4||v<.5*M)continue;const b=o.length/3;o.push(s(d),s(p),s(m));const[L,A,C,R]=[Math.min(d[0],p[0],m[0]),Math.max(d[0],p[0],m[0]),Math.min(d[2],p[2],m[2]),Math.max(d[2],p[2],m[2])].map(F=>Math.floor(F/Ge));for(let F=L;F<=A;F++)for(let B=C;B<=R;B++){const K=a.get(xn(F,B));K?K.push(b):a.set(xn(F,B),[b])}}const c=Float64Array.from(a.keys()),i=new Uint32Array(c.length+1);[...a.values()].forEach((u,h)=>{i[h+1]=i[h]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:l(n.length/3).from(o),keys:c,starts:i,list:l(o.length/3).from([...a.values()].flat())}}const no=new Map;function Nl(t,e){var o;const n=no.get(t);if(n)for(const r of n.keys){const a=(o=Rt.get(r))==null?void 0:o.filter(s=>s.floor!==n);a!=null&&a.length?Rt.set(r,a):Rt.delete(r)}no.delete(t),e&&(no.set(t,e),e.keys.forEach((r,a)=>{const s={floor:e,from:e.starts[a],to:e.starts[a+1]},c=Rt.get(r);c?c.push(s):Rt.set(r,[s])})),ea++}const Ws=(t,e)=>Rt.has(xn(Math.floor(t/Ge),Math.floor(e/Ge)));function na(t,e,n){const o=Rt.size&&Rt.get(xn(Math.floor(t/Ge),Math.floor(e/Ge)));if(!o)return n;let r=n;for(const{floor:{xyz:a,corners:s,list:c},from:i,to:l}of o)for(let u=i;u<l;u++){const h=3*c[u],f=3*s[h],d=3*s[h+1],p=3*s[h+2],m=a[f],y=a[f+2],w=a[d]-m,x=a[d+2]-y,T=a[p]-m,v=a[p+2]-y,S=t-m,g=e-y,M=w*v-x*T,b=(S*v-g*T)/M,L=(w*g-x*S)/M;if(b<-1e-6||L<-1e-6||b+L>1.000001)continue;const A=a[f+1]+b*(a[d+1]-a[f+1])+L*(a[p+1]-a[f+1]);A>r&&(r=A)}return r}let fe;async function Os(t){if(typeof Worker>"u")return eo(t);try{return await Vr(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?eo(t):eo(await $o())}}let ft,At,_s,Zt=ut,Ie=Ne,He=-G.west*q,Gn=-G.north*q;async function $o(t="/terrain.bin"){return Ps(t)}let tt=!1,Ve=!1,un,Hn=0,oo,en=0;async function bn(t){const e=await $o(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(ft=ta(e,Is),tt=Ve=!0):({heights:ft,blocks:At,regions:fe}=await Os(e),tt=Ve=!1),Zt=tt?W:ut,Ie=tt?W:Ne,He=tt?nt:-G.west*q,Gn=tt?nt:-G.north*q,Hn++}async function oa(){const t=await $o("/surround.bin");ta(t,Es,ft),fe=void 0,Hn++,Ve=!1,performance.mark("hsl-surround")}async function $s(){await Us(),Ve&&(un??(un=oa().catch(async()=>{try{await bn()}finally{un=void 0}})),await un)}function ar(t,e,n=!1){return Ve?(!un&&performance.now()>=en&&$s().catch(()=>{en=performance.now()+5e3}),t>=-Re&&t<Re&&e>=-Re&&e<Re):!tt||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!oo&&performance.now()>=en&&(oo=bn().catch(o=>{oo=null,en=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Gl(){return tt}async function qs(){var t,e;if((t=ee)!=null&&t["/centre.bin"])try{await bn("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await oa();return}catch(n){console.warn("Loading full terrain",n)}return bn()}function Us(){return _s??(_s=qs().catch(t=>{console.warn("Terrain unavailable",t)}))}function Mt(t,e){return(At?_o(At,t,e):ft[e*Zt+t])*.1}function _t(t,e){if(!ft&&!At)return 0;const n=t/$,o=e/$,r=Math.floor(n),a=Math.floor(o),s=n-r,c=o-a,i=r+He,l=a+Gn;if(tt&&(i<0||l<0||i>=Zt||l>=Ie))return 0;const u=Math.max(0,Math.min(Zt-1,i)),h=Math.max(0,Math.min(Ie-1,l));if(s===0&&c===0)return Mt(u,h);const f=i<0||i>=Zt-1?u:u+1,d=l<0||l>=Ie-1?h:h+1,p=Mt(f,h),m=Mt(u,d);if(s+c<=1){const w=Mt(u,h);return w+(p-w)*s+(m-w)*c}const y=Mt(f,d);return y+(m-y)*(1-s)+(p-y)*(1-c)}let yt;const Hl=t=>{yt!==t&&Hn++,yt=t},Vl=()=>Hn+Ds();function Vn(t,e,n,o,r,a){if(n===void 0&&a===void 0)throw Error("surfaceAt needs a direction or a level");const s=_t(t,e),c=na(t,e,s);if(!yt)return c;const i=n===void 0?c:Math.max(c,yt(t,e,s,n,o,r));if(a===void 0)return i;const l=Math.max(c,yt(t,e,s,NaN,NaN,r));return Math.abs(l-a)<Math.abs(i-a)?l:i}const Ns=(t,e)=>Vn(t,e,0,0),Gs=(t,e)=>Vn(t,e,NaN,NaN),Hs=(t,e)=>na(t,e,_t(t,e)),Zl=(t,e,n,o,r)=>r>0?Gs(t,e):r<0?Hs(t,e):Vn(t,e,n,o),Kl=(t,e)=>{var n;return Ws(t,e)||!!((n=yt==null?void 0:yt.near)!=null&&n.call(yt,t,e))};function Xl(t,e,n){const o=Ns(t,e);return n>0?Math.max(o,_t(t,e)+n):o+(n||0)}let ra,aa;const Vs=(t,e,n)=>Vn(t,e,ra,aa,4,n);function Yl(t,e){return ra=t,aa=e,Vs}function Ql(){if(tt)return ft.slice();const t=new Int16Array(W*W);if(!ft&&!At)return t;for(let e=0;e<W;e++){const n=Gn-nt+e;if(At)for(let o=0;o<W;o++)t[e*W+o]=_o(At,He-nt+o,n);else{const o=n*Zt+He-nt;t.set(ft.subarray(o,o+W),e*W)}}return t}function Jl(t,e){return tt&&(fe??(fe=Bs(ft))),(fe==null?void 0:fe.get(t+","+e))??Jr(tt?null:ft,t,e,At)}function Se(t,e,n,o,r,a){return r+a<=1?t+(e-t)*r+(n-t)*a:o+(n-o)*(1-r)+(e-o)*(1-a)}function tc(t,e,n){const o=t/$,r=e/$,a=Math.floor(o),s=Math.floor(r),c=o-a,i=r-s,l=.5/$,u=a+He,h=s+Gn;if(!ft&&!At||u<0||h<0||u>=Zt-1||h>=Ie-1||c<=l||c>=1-l||i<=l||i>=1-l)return!1;const f=Mt(u,h),d=Mt(u+1,h),p=Mt(u,h+1),m=Mt(u+1,h+1);return n[0]=Se(f,d,p,m,c,i),n[1]=Se(f,d,p,m,c+l,i)-Se(f,d,p,m,c-l,i),n[2]=Se(f,d,p,m,c,i+l)-Se(f,d,p,m,c,i-l),!0}const sa="https://tiles.openfreemap.org/planet/20261122_124456_pt",ec={type:"vector",tiles:[sa+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:qe};function Zs(){const{west:t,east:e,north:n,south:o}=Ur,r=[];for(let a=t;a<e;a++)for(let s=n;s<o;s++)r.push(Un(a,s));return r}function nc(t,e){const{west:n,east:o,north:r,south:a}=Ur;return t>=n&&t<o&&e>=r&&e<a}function oc(t,e){return`${sa}/${qe}/${ht+t}/${wt+e}.pbf`}const Ks=4,Kt=2,ia=6,la=1.125,Me=45,sr=2*Math.PI,qo=Float32Array.from({length:Me+1},(t,e)=>ia*la**e),ca=Int32Array.from({length:Me},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*qo[e+1])))),Mn=new Int32Array(Me+1);for(let t=0;t<Me;t++)Mn[t+1]=Mn[t]+ca[t];Mn[Me];const Xs=t=>{let e=Math.min(Me-1,Math.max(0,Math.floor(Math.log(t/ia)/Math.log(la))));for(;e&&qo[e]>t;)e--;return e};function Ys(t,e,n,o,r,a=0,s=.3){const c=r[a]-s-e,i=r[a+3]+s-e,l=r[a+2]-s-o,u=r[a+5]+s-o,h=Math.sqrt(Math.max(c,-i,0)**2+Math.max(l,-u,0)**2)-2*Kt;if(h<qo[1])return!1;const f=r[a+4]+s-n,d=f/(f>0?h:Math.sqrt(Math.max(-c,i)**2+Math.max(-l,u)**2)+2*Kt),p=Xs(h),m=ca[p],y=Mn[p];let w,x,T,v;u<0?(w=c,x=c>0?l:u,T=i,v=i<0?l:u):l>0?(w=i,x=i<0?u:l,T=c,v=c>0?u:l):c>0?(w=T=c,x=l,v=u):(w=T=i,x=u,v=l);const S=Math.floor(Math.atan2(w,-x)/sr*m)-1;let g=Math.floor(Math.atan2(T,-v)/sr*m)+1;if(g<S&&(g+=m),g-S>=m)return!1;for(let M=S;M<=g;M++)if(t[y+(M+m)%m]<=d)return!1;return!0}function Qs([t,e,n],o,r=.3){const a=[0,2].map(i=>o.reduce((l,u)=>l+u[i],0)/o.length),s=o[0][1]-e;if(s<.05)return null;const c=o.map(i=>{const l=i[0]-a[0],u=i[2]-a[1],h=Math.hypot(l,u);return[i[0]+l/h*1.5*r-t,i[2]+u/h*1.5*r-n]});return c.map((i,l)=>{const u=c[(l+1)%c.length];let h=[s*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],s*(i[0]-u[0])];h[0]*(a[0]-t)+h[1]*s+h[2]*(a[1]-n)<0&&(h=h.map(d=>-d));const f=Math.hypot(...h);return h=h.map(d=>d/f),[...h,-(h[0]*t+h[1]*e+h[2]*n)]})}function Zn(t,e,n=0){for(const[o,r,a,s]of t)if(o*e[n+(o>0?3:0)]+r*e[n+(r>0?4:1)]+a*e[n+(a>0?5:2)]+s<0)return!0;return!1}const ua=(t,e)=>t.map(([n,o,r,a])=>[0,1,2,3].map(s=>n*e[4*s]+o*e[4*s+1]+r*e[4*s+2]+a*e[4*s+3])),Et=96,ro=Et;function Js(t,e=5,n,o){const r=n?n.length:t.length/e,a=o??new Float32Array(Math.ceil(r/ro)*6);for(let s=0,c=0;s<r;s+=ro){let i=1/0,l=1/0,u=1/0,h=-1/0,f=-1/0,d=-1/0;for(let p=s,m=Math.min(s+ro,r);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),h=Math.max(h,t[y]),l=Math.min(l,t[y+1]),f=Math.max(f,t[y+1]),u=Math.min(u,t[y+2]),d=Math.max(d,t[y+2])}a[c++]=i-.1,a[c++]=l-.1,a[c++]=u-.1,a[c++]=h+.1,a[c++]=f+.1,a[c++]=d+.1}return a}const Bt=[],ao=new _,so=new _,ir=new _,ti=new _,Ae=Array.from({length:8},()=>({world:new _,view:new Rr}));let Xt,Te=0,nn=0;const I={table:null,camera:null,planes:null};let zn=null,fa=0,kn=null,Ot=null;const Sn=new dt,ha=new _;function ei(t,e,n){const o=Math.max(t[e]-n.x,n.x-t[e+3],0),r=Math.max(t[e+1]-n.y,n.y-t[e+4],0),a=Math.max(t[e+2]-n.z,n.z-t[e+5],0);return o*o+r*r+a*a}function rc(t,e,n){const o=Math.max(n.x-t[e],t[e+3]-n.x),r=Math.max(n.y-t[e+1],t[e+4]-n.y),a=Math.max(n.z-t[e+2],t[e+5]-n.z);return o*o+r*r+a*a}const go=(t,e,n)=>ei(t,e,Sn)>n*n,Ye=(t,e)=>!(zn&&zn[fa+e/6])&&!(kn&&Zn(kn,t,e))&&Xn(t,e)&&!(Ot&&go(t,e,Ot[e/6]));function Kn(t,e){(!Te||!ao.equals(t.projectionMatrix)||!so.equals(t.matrixWorldInverse))&&(ao.copy(t.projectionMatrix),so.copy(t.matrixWorldInverse),ir.multiplyMatrices(ao,so),Te=nn=0);for(let o=0;o<Te;o++)if(Ae[o].world.equals(e)){Xt=Ae[o].view;return}const n=Ae[nn];nn=(nn+1)%Ae.length,Te<Ae.length&&Te++,n.world.copy(e),Xt=n.view.setFromProjectionMatrix(ti.multiplyMatrices(ir,e));for(const o of Xt.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2}let Yt=6;function Xn(t,e){for(let n=0;n<Yt;n++){const o=Bt[n],r=o.normal;if(r.x*t[e+o.xCorner]+r.y*t[e+o.yCorner]+r.z*t[e+o.zCorner]+o.constant<0)return n&&(Bt[n]=Bt[0],Bt[0]=o),!1}return!0}const ve=16,ot=ve*6;function wo(t,e){const n=e??new Float32Array(Math.floor(t.length/ot)*6);for(let o=0,r=0;r<n.length;o+=ot,r+=6)for(let a=0;a<3;a++){let s=t[o+a],c=t[o+a+3];for(let i=o+a+6;i<o+ot;i+=6)s=Math.min(s,t[i]),c=Math.max(c,t[i+3]);n[r+a]=s,n[r+a+3]=c}return n}function xo(t,e,n,o){for(;n<o;)if(n%ot===0&&n+ot<=o&&!Xn(e,n/ve))n+=ot;else{if(Ye(t,n))break;n+=6}return n}function lr(t,e,n,o){for(;n>o;)if(n%ot===0&&n-ot>=o&&!Xn(e,n/ve-6))n-=ot;else{if(Ye(t,n-6))break;n-=6}return n}function ac(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),r=0,a;return{begin(s){({boxes:a}=t.clusters),Kn(s,t.matrixWorld),Yt=6;for(let c=0;c<6;c++)Bt[c]=Xt.planes[c];Yn(t,a),Ot=null,r=0},add(s,c){for(let i=s,l=s+c;i<l;){const u=Math.floor(i/Et),h=Math.min(l,(u+1)*Et);if(Ye(a,6*u)){const f=r?i-n[r-1]-o[r-1]:-1;if(f===0||f>0&&f<=3*Et&&n[r-1]>=s)o[r-1]=h-n[r-1];else{if(r===n.length){const[d,p]=[n,o];(n=new Int32Array(2*r)).set(d),(o=new Int32Array(2*r)).set(p)}n[r]=i,o[r++]=h-i}}i=h}},first(){e.setDrawRange(r?n[0]:0,r?o[0]:0)},rest(s){if(r<2||s.missed)return;const c=s.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let l=0;for(let u=1;u<r;u++)n[u]*=i,l+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c.TRIANGLES,o,1,i===2?c.UNSIGNED_SHORT:c.UNSIGNED_INT,n,1,r-1),s.info.update(l,c.TRIANGLES,1)}}}const sc=(t,e)=>t.veilAt>=0?!!I.table&&I.table[t.veilAt+e]===1||!!I.planes&&Zn(ua(I.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function Yn(t,e){return zn=I.table&&t.veilAt>=0&&t.veilAt+e.length/6<=I.table.length?I.table:null,fa=t.veilAt,kn=I.planes&&t.veilAt>=0?ua(I.planes,t.matrixWorld.elements):null,zn||kn}function ni(t,e,n){if(!Yn(t,e))return!0;Ot=null,Kn(I.camera,t.matrixWorld),Yt=6;for(let o=0;o<6;o++)Bt[o]=Xt.planes[o];return xo(e,n,0,e.length)<e.length}const cr=new dt;function oi(t,e,n){const o=new Lt,r=new Lt,a=new _;for(let s=0;s<n.length;s+=3)o.expandByPoint(cr.fromArray(n,s));for(let s=n.length*ve;s<e.length;s+=3)o.expandByPoint(cr.fromArray(e,s));return r.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(a.equals(this.matrixWorld)||(a.copy(this.matrixWorld),r.copy(o).applyMatrix4(a)),s.intersectsBox(r)&&(!(I.table||I.planes)||ni(this,e,n))):!1},o}function ic(t,e,n,o=!1){const r=t.geometry,a=wo(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?oi(t,e,a):null,c=288,i=18,l=1+Math.floor(e.length/((o?i:c)+6)),u=l+(o?9:0);let h=new Int32Array(u),f=new Int32Array(u),d,p,m,y,w,x;function T(v,S){for(;y&&w<y.length;){const g=y[w],M=g[1],b=M+g[2];if(M>=S)break;if(M>v&&(h[m]=v*x,f[m++]=M-v),b>=S)return;v=Math.max(v,b),w++}S>v&&(h[m]=v*x,f[m++]=S-v)}return t.onBeforeRender=function(v,S,g,M,b,L){var oe;n==null||n(v,S,g),m=0,p=r.drawRange.count;const A=Math.min(p,((oe=r.index)==null?void 0:oe.count)??r.attributes.position.count);if(!A)return;Kn(g,this.matrixWorld),Yt=0;for(let U=0;U<6;U++){const Ut=Xt.planes[U],xt=Ut.normal;s&&xt.x*(xt.x>0?s.min.x:s.max.x)+xt.y*(xt.y>0?s.min.y:s.max.y)+xt.z*(xt.z>0?s.min.z:s.max.z)+Ut.constant>=0||(Bt[Yt++]=Ut)}y=r.userData.hidden,Ot=g.isPerspectiveCamera&&this.reaches||null,Ot&&Sn.setFromMatrixPosition(g.matrixWorld).applyMatrix4(ha.copy(this.matrixWorld).invert());const C=Yn(this,e)||Yt||Ot;if(!C&&!(y!=null&&y.length)){r.setDrawRange(0,A);return}const R=C?xo(e,a,0,e.length):0;if(R===e.length){r.setDrawRange(0,0);return}const F=C?lr(e,a,e.length,R+6):e.length;let B=R/6*Et;const K=Math.min(A,F/6*Et);if(w=0,y!=null&&y.length&&l+y.length>h.length){const U=l+Math.max(8,y.length*2);h=new Int32Array(U),f=new Int32Array(U)}const $t=(b==null?void 0:b.transparent)&&b.side===Wn&&!b.forceSinglePass;d=o&&r.index&&!L&&!(b!=null&&b.wireframe)&&!$t&&v.extensions.get("WEBGL_multi_draw");const tn=g.userData.riding||g.position.y>=500,qt=d?tn?84:i:c;x=d?r.index.array.BYTES_PER_ELEMENT:1;for(let U=R+qt;U<F-6&&C;U+=qt){if(Ye(e,U))continue;const Ut=xo(e,a,U+6,F),xt=lr(e,a,U,R);U=Ut,!(Ut-xt<qt)&&(T(B,Math.min(K,xt/6*Et)),B=Ut/6*Et)}T(B,K),r.setDrawRange(m?h[0]/x:0,m?f[0]:0)},t.onAfterRender=function(v,S,g,M,b,L){try{if(m<2||v.missed)return;if(d){const A=v.getContext(),C=r.index.array.BYTES_PER_ELEMENT===2?A.UNSIGNED_SHORT:A.UNSIGNED_INT;d.multiDrawElementsWEBGL(A.TRIANGLES,f,1,C,h,1,m-1);let R=0;for(let F=1;F<m;F++)R+=f[F];v.info.update(R,A.TRIANGLES,1);return}for(let A=1;A<m;A++)r.setDrawRange(h[A],f[A]),v.renderBufferDirect(g,S,r,b,this,L)}finally{r.setDrawRange(0,p)}},()=>{const v=r.attributes.position;Js(v.array,3,r.index.array,e),wo(e,a),t.clusters.refits++}}const ri=(t,e,{elements:n})=>I.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function lc(t,e,n,o=1/0,r=!1,a=typeof o=="function"?o:null){const s=[],c=typeof e=="number"?null:e;let i,l;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,h,f){n==null||n(u,h,f),i=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,p=this.geometry,m=this.isPoints?p.drawRange.start:0,y=m+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-m):this.isInstancedMesh?this.count:p.instanceCount);if(!i||!(p.index??p.attributes.position)||(c?c[d.length/6]:d.length/6*e)<y)return;Kn(f,this.matrixWorld),Yt=6;for(let v=0;v<6;v++)Bt[v]=Xt.planes[v];Yn(this,d),Ot=null,s.length=0;const w=o<1/0,x=I.hides&&(!this.frustumCulled||this.userData.goesBelow);(a||w)&&Sn.setFromMatrixPosition(f.matrixWorld).applyMatrix4(ha.copy(this.matrixWorld).invert());const T=r?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let v=c?0:m/e*6;v<d.length;v+=6){const S=c?c[v/6]:v/6*e;if(S>=y)break;if(v%ot===0&&v+ot<=d.length&&(w&&go(l,v/ve,o)||!Xn(l,v/ve))){v+=ot-6;continue}let g=c?c[v/6+1]-S:e;if(a){const b=a(v/6,Sn);g=c?Math.min(g,b):b?g:0}if(!g||w&&go(d,v,o)||!Ye(d,v)||x&&ri(d,v,this.matrixWorld))continue;const M=s.length-2;M>=0&&S-s[M]-s[M+1]<=T?s[M+1]=S+g-s[M]:s.push(S,g)}i.next(s)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},l=wo(u)}}const ur=new Lt,ai=new Lt,Le=new Lt,fr=new _;function cc(t,e,n=.1){const{geometry:o,count:r}=t,a=new Float32Array(Math.ceil(r/e)*6);o.boundingBox||o.computeBoundingBox(),ur.copy(o.boundingBox);for(let s=0,c=0;s<r;s+=e,c+=6){Le.makeEmpty();for(let i=s;i<Math.min(r,s+e);i++)t.getMatrixAt(i,fr),Le.union(ai.copy(ur).applyMatrix4(fr));Le.expandByScalar(n),Le.min.toArray(a,c),Le.max.toArray(a,c+3)}return a}const H=new Lt,io=new Lt;function da(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(H);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(H);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),io.copy(e.boundingBox).expandByScalar(1),io.isEmpty()||H.intersect(io)),H}const si=2;function uc(t,e=new Lt){return t==null||t.traverse(n=>{var r;if(!n.isMesh||!(n.layers.mask&si))return;n.updateWorldMatrix(!0,!1);const o=(r=n.clusters)==null?void 0:r.boxes;if(o!=null&&o.length){H.makeEmpty();for(let a=0;a<o.length;a+=6)H.min.set(Math.min(H.min.x,o[a]),Math.min(H.min.y,o[a+1]),Math.min(H.min.z,o[a+2])),H.max.set(Math.max(H.max.x,o[a+3]),Math.max(H.max.y,o[a+4]),Math.max(H.max.z,o[a+5]))}else da(n);H.isEmpty()||e.union(H.applyMatrix4(n.matrixWorld))}),e}const pa=.6,ma=60,Ce=new Lt,zt=new dt,vt=new Map,Ee=new Set,lo=[],ii=new Set,Be={edge:null,below:null};let bt=null;function ya(t){var n;const e=De&&((n=Be.edge)==null?void 0:n.call(Be,t));return e?(((bt==null?void 0:bt.x)!==t.x||bt.y!==t.y||bt.z!==t.z)&&(bt={x:t.x,y:t.y,z:t.z,planes:Qs([t.x,t.y,t.z],e)}),bt.planes&&bt):bt=null}const me=new Set,co=new Rr,li=new _;let et,va,Uo=0,ge=0,An=0,bo=0,Mo=!1,hr=-1,Tn=-1/0,on="",he=[],J=[],ga=!0,De=!1,de,dr=0,Ln=60,wa=0;const ci=16,se=[0,0,0,0,0],fn=[0,0,0,0,0],Cn=(t,e)=>{const[n,o,r,a,s]=se,[c,i,l,u,h]=fn,f=r+l*t,d=Math.max(0,a+u*t);return e.set(n+c*t+Math.sin(f)*d,s+Math.max(0,h*t),o+i*t+Math.cos(f)*d)},pr=4;function ui(t,e,n){const o=n-dr;if(!o)return;const r=t.x-e.x,a=t.z-e.z,s=Math.hypot(r,a),c=s>.5?[e.x,e.z,Math.atan2(r,a),s,t.y]:[t.x,t.z,se[2],0,t.y],i=o>0&&o<200&&Cn(0,zt).distanceTo(t)<pr&&Math.hypot(e.x-se[0],e.z-se[1])<2*pr;for(let l=0;l<5;l++){let u=c[l]-se[l];l===2&&(u-=2*Math.PI*Math.round(u/(2*Math.PI))),fn[l]=i?fn[l]+(u/o-fn[l])*.5:0,se[l]=c[l]}dr=n}async function fc(){const t=await Nn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=Zs();if(e.byteLength!==n.length*(P/Ks)**2)throw Error("solids.bin belongs to other tiles");va=new Set(n),et=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-BelGHKvJ.js",import.meta.url),{type:"module"});const o=n.map(r=>{const[a,s]=Ss(r);return{key:r,column:a,row:s}});et.postMessage({solids:e,tiles:o},[e]),et.onmessage=({data:r})=>{if(Mo=!1,Ln+=(Math.min(500,Math.max(0,performance.now()-wa))-Ln)*.3,r.epoch!==Uo||r.turn<bo)return void(de=r.slopes);r.meshes=[];for(const[a,s]of vt)s.first<r.hidden.length&&r.hidden[s.first]&&!a.children.length&&r.meshes.push(a);if(J=[r,...J],J.length>ci){const{x:a,z:s}=Cn(0,zt),c=l=>(l.x-a)**2+(l.z-s)**2,i=J.reduce((l,u)=>c(u)>c(l)?u:l);J.splice(J.indexOf(i),1),de=i.slopes}},et.onerror=()=>{et=void 0,J=[]}}const xa={hidden:0,late:0,unready:0};globalThis.hslStart&&(globalThis.hslStart.houses=xa);const ba=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function fi(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,r=new Float32Array((o+1)*6),a=da(t).applyMatrix4(n);if(a.min.toArray(r,0),a.max.toArray(r,3),!r.every(Number.isFinite))return 0;const s=n.elements;if(s[0]===1&&s[5]===1&&s[10]===1&&!s[1]&&!s[2]&&!s[4])for(let l=0;l<o*6;l++)r[l+6]=e.boxes[l]+s[12+l%3];else for(let l=0;l<o;l++)Ce.min.fromArray(e.boxes,l*6),Ce.max.fromArray(e.boxes,l*6+3),Ce.applyMatrix4(n),Ce.min.toArray(r,l*6+6),Ce.max.toArray(r,l*6+9);const c={first:ge,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:r.slice(0,6),pose:new _().copy(n),seen:Tn};return ge+=o+1,vt.set(t,c),me.add(t),he.push({first:c.first,boxes:r}),o+1}function hi(){let t=0;for(const e of Ee)if(Ee.delete(e),vt.has(e)||(t+=fi(e)),t>3e3)break}function zo(t,e){vt.delete(t),An+=e.size,me.delete(t),t.veilAt=-1}function di(t,e){Tn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const r=vt.get(o);if(r){if(r.seen=e,ba(r,o)||(zo(o,r),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Ee.add(o)};t.traverse(n);for(const o of ii)n(o);for(const[o,r]of vt)r.seen!==e&&zo(o,r);for(const o of Ee)o.veilAsked!==e&&Ee.delete(o);An>2e4&&An>ge/2&&pi()}function pi(){for(const[t,e]of vt)zo(t,e);Uo++,ge=An=0,he=[],J=[]}const rn=new dt,ae=new dt,mi=({x:t,z:e,top:n,hidden:o},r,a)=>o.length>=ge&&(r.x-t)**2+(r.z-e)**2<=a*a&&n>=r.y&&n<r.y+3*pa;function yi(t){function e(n,o=.9*Kt){for(let r=0;r<J.length;r++)if(mi(J[r],n,o))return!0;return!1}for(let n=Ln;n<=Ln+400;n+=8)if(!e(Cn(n,rn))){zt.copy(rn);for(let o=n+4;o<n+400&&(Cn(o,ae),!((ae.x-rn.x)**2+(ae.z-rn.z)**2>(.8*Kt)**2));o+=4)zt.set(ae.x,Math.max(zt.y,ae.y),ae.z);return!0}return zt.copy(t),!e(t,.35*Kt)}function hc(t,e,n,o,r,a=t){if(!et)return;ui(t,a,r);const s=[...o].filter(f=>va.has(f)),c=s.join(),i=c!==on;if(i&&on&&!on.split(",").every(f=>s.includes(f))&&(J=[],bo++),Mo||t.y>ma||((hr!==n||r-Tn>2e3)&&r-Tn>300&&(hr=n,di(e,r)),hi(),!yi(t)&&!i&&!he.length))return;const{x:l,z:u}=zt,h=zt.y+pa;Mo=!0,wa=r,et.postMessage({epoch:Uo,turn:bo,x:l,top:h,z:u,things:he,standing:i?s:void 0,back:de},[...he.map(({boxes:f})=>f.buffer),...de?[de.buffer]:[]]),de=void 0,on=c,he=[]}const ko=[];function vi(t){var e;co.setFromProjectionMatrix(li.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of me)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,co))??co.intersectsObject(n))&&ko.push(n)}const gi=({x:t,top:e,z:n},o)=>(o.x-t)**2+(o.z-n)**2<=Kt*Kt&&o.y<=e;function Ma(t){let e;for(const n of J)if(gi(n,t)&&(e??(e=n),n.hidden.length>=ge)){e=n;break}return e}const X=new Float64Array(6);function wi(t){const e=et&&ya(t);if(e){const r=(a,s,c,i,l,u=l)=>Be.below(a,s,c)?!1:(X[0]=a-l,X[1]=c,X[2]=s-u,X[3]=a+l,X[4]=i,X[5]=s+u,Zn(e.planes,X));return r.table=e,r}const n=et&&ga&&De&&Ma(t);if(!n||t.y<_t(t.x,t.z))return;const o=(r,a,s,c,i,l=i)=>(X[0]=r-i,X[1]=s,X[2]=a-l,X[3]=r+i,X[4]=c,X[5]=a+l,Ys(n.slopes,n.x,n.top,n.z,X));return o.table=n,o}function xi(t,e,n){var c,i;De=!((c=t.absent)!=null&&c.call(t));const o=zt.setFromMatrixPosition(e.matrixWorld),r=et&&ya(o),a=!r&&et&&ga&&De&&Ma(o),s=o.y<_t(o.x,o.z);if(!r&&et&&!s&&o.y<=ma&&xa[a?"hidden":De?"late":"unready"]++,!r&&(!a||s))return n();for(const l of r?vt.keys():a.meshes){const u=vt.get(l);r&&(l.children.length||!Zn(r.planes,u.box)||Be.below((u.box[0]+u.box[3])/2,(u.box[2]+u.box[5])/2,u.box[1]))||!r&&(!u||a.hidden[u.first]!==1||l.children.length)||!l.visible||!u||me.has(l)||!ba(u,l)||((i=t.knows)==null?void 0:i.call(t,l))===!1||(l.visible=!1,lo.push(l))}me.size&&vi(e),I.table=r?null:a.hidden,I.planes=r?r.planes:null,I.camera=e,I.hides=wi(o);try{return n()}finally{for(I.table=I.planes=I.hides=null;lo.length;)lo.pop().visible=!0;for(const l of ko)me.delete(l)&&(l.veilAt=vt.get(l).first+1);ko.length=0}}const uo=8,bi=256,Mi=4,za=t=>t.elements??(ArrayBuffer.isView(t)?t:null);function Pn(t){if(t===null||typeof t!="object")return t;if(t.isTexture)return{texture:t,version:t.version};const e=za(t);return e?e.slice():Array.isArray(t)?t.map(Pn):t.toArray?t.toArray([]):Object.fromEntries(Object.entries(t).map(([n,o])=>[n,Pn(o)]))}const mr=[];function So(t,e){if(e===null||typeof e!="object")return Object.is(t,e);if(t===null||typeof t!="object")return!1;if(e.isTexture)return t.texture===e&&t.version===e.version;let n=za(e);if(!n&&!Array.isArray(e)&&e.toArray&&(mr.length=0,n=e.toArray(mr)),n)return No(t,n);if(Array.isArray(e))return t.length===e.length&&e.every((o,r)=>So(t[r],o));for(const o in e)if(!So(t[o],e[o]))return!1;return!0}function No(t,e){if(t===e)return!0;if(!t||!e||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function ka(t,e){var r,a,s;if(e.length=0,e.push(t.visible,t.children.length),!t.visible)return e;if(t.matrixAutoUpdate){const{position:c,quaternion:i,scale:l}=t;e.push(c.x,c.y,c.z,i.x,i.y,i.z,i.w,l.x,l.y,l.z)}const{geometry:n,material:o}=t;if(!n)return e;Object.hasOwn(t,"onBeforeRender")||e.push(n.drawRange.start,n.drawRange.count),e.push(n,t.veilAt,n.instanceCount,t.count,(r=n.index)==null?void 0:r.version,(a=t.instanceMatrix)==null?void 0:a.version,(s=t.instanceColor)==null?void 0:s.version);for(const c in n.attributes){const i=n.attributes[c];e.push(i,(i.data??i).version)}if(Array.isArray(o))for(const c of o)e.push(c,c.version,c.visible,c.opacity);else e.push(o,o.version,o.visible,o.opacity);return e}function zi(t){const e=[];return(function n(o){if(e.push([o,ka(o,[])]),o.visible)for(const r of o.children)n(r)})(t),e}const Qn=({at:t,step:e,of:n,most:o,three:r})=>[4*t,4*(t+e*(o-1)+(r?11:n))];function yr(t,e,n,o){const r=[],a=new Map,{skipped:s}=e,c=Object.hasOwn(t,"renderBufferDirect"),{renderBufferDirect:i}=t;t.renderBufferDirect=function(f,d,p,m,y,w){const x=r.length;i.call(t,f,d,p,m,y,w);const{uniforms:T,uniformsList:v,currentProgram:S}=t.properties.get(m);for(let g=x;g<r.length;g++)Object.assign(r[g],{uniforms:T,uniformsList:v,object:y,program:S})},e.tape=r;try{o()}finally{e.tape=null,c?t.renderBufferDirect=i:delete t.renderBufferDirect}if(!r.length||r.mixed||e.skipped!==s)return null;for(let f=0;f<r.length;f++){const d=r[f],p=r[f-1];if(!d.uniformsList&&(p==null?void 0:p.p)===d.p&&Object.assign(d,{uniforms:p.uniforms,uniformsList:p.uniformsList,object:p.object,program:p.program}),!d.uniformsList)return null;a.has(d.uniformsList)||a.set(d.uniformsList,{uniforms:d.uniforms,p:d.p,entries:[]}),a.get(d.uniformsList).entries.push(d)}const l=new Map;for(const[f,{uniforms:d,p,entries:m}]of a)for(const y of f){const w=d[y.id];if(!w)continue;let x=l.get(w);if(x||l.set(w,x={uniform:w,was:Pn(w.value),uses:[],own:!1}),y.seq||y.addr.sampler){x.uses.push(null);continue}const[T,v]=Qn(y.addr),S=m[0].raw;for(const{raw:g}of m)for(let M=T;M<v;M++)g[M]!==S[M]&&(x.own=!0);x.uses.push({setter:y,p,entries:m,from:T,to:v})}const u=zi(n),h=u.map(([f])=>f).filter(f=>f.userData.tick).map(f=>({object:f,at:f.matrixWorld.clone(),entries:r.filter(d=>d.object===f)}));return Object.assign(r,{shared:[...l.values()].filter(f=>!f.own),nodes:u,ticking:h,table:I.table,planes:I.planes})}const fo=new _,ki=new ts;function Si({object:t,p:e,program:n,raw:o},r,a){const{map:s}=n.getUniforms();fo.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);for(const[c,i]of[["modelViewMatrix",fo],["normalMatrix",ki.getNormalMatrix(fo)],["modelMatrix",t.matrixWorld]])if(s[c]){s[c].setValue(r,i);const[l,u]=Qn(s[c].addr);o.set(e.raw.subarray(l,u),l)}}const Ai=[],Ti=({held:t})=>{for(const[e,n]of t??[])if(e.gpu!==n)return"card"};function Li(t,e,n){if(t.table!==I.table||t.planes!==I.planes)return"hidden";for(const[o,r]of t.nodes)if(o.isLOD&&o.autoUpdate&&o.update(n),!No(r,ka(o,Ai)))return"object";for(const o of t.ticking)if(o.object.userData.tick(),!o.at.equals(o.object.matrixWorld)){o.at.copy(o.object.matrixWorld);for(const r of o.entries)Si(r,e,n)}for(const o of t.shared){const{value:r}=o.uniform;if(!So(o.was,r)){if(o.uses.includes(null))return"picture";o.was=Pn(r);for(const{setter:a,p:s,entries:c,from:i,to:l}of o.uses){a.setValue(e,r);const u=s.raw.subarray(i,l);for(const{raw:h}of c)h.set(u,i)}}}}const Ci=({program:t},e)=>{var n;return(n=t==null?void 0:t.getUniforms().seq.find(({addr:o})=>{if(!o||o.sampler)return!1;const[r,a]=Qn(o);return e>=r&&e<a}))==null?void 0:n.id};function Pi(t,e){if(t.length!==e.length)return[`${t.length} draws, now ${e.length}`];const n=new Set;return t.forEach(({d:o,raw:r},a)=>{var c,i,l,u;const s=e[a];for(const h of["pipeline","group","index","instances"])o[h]!==s.d[h]&&n.add(h);for(const h of["buffers","ranges","some"])No(o[h],s.d[h])||n.add(h);for(let h=0;h<r.length;h++)r[h]!==s.raw[h]&&n.add(((c=s.uniformsList.find(({addr:f})=>{if(!f||f.sampler)return!1;const[d,p]=Qn(f);return h>=d&&h<p}))==null?void 0:c.id)??`${Ci(s,h)} of ${((i=s.object)==null?void 0:i.name)||((u=(l=s.object)==null?void 0:l.parent)==null?void 0:u.name)||"an object"}`)}),[...n]}function Ri(t,e,n,o=t.getContext()){let r=null,a=0,s=0,c=uo,i=!1;const l=new On(new Io,n);return l.geometry.setDrawRange(0,-1),l.frustumCulled=!1,l.onBeforeRender=()=>{i=o.replay(r)},{draw(u,h){var d;const f=()=>t.render(e,u);if(!o.replay)return f();if(!h)return r=null,s=0,c=uo,f();if(s>0)return s--,f();if(r){const p=Ti(r)??Li(r,o,u);if(!p&&!o.checkKept&&(i=!1,t.render(l,u),i)){a++;return}if(!p&&o.checkKept){const m=yr(t,o,e,f);return o.checkKept(m?Pi(r,m):["no list"],r)}if((d=o.checkKept)==null||d.call(o,[],null,p),a<Mi?(s=c,c=Math.min(bi,2*c)):c=uo,r=null,s)return f()}r=yr(t,o,e,f),a=0}}}const vr=new WeakSet;let gr=-1/0;async function Fi(t,e,n=4e3){const o=performance.now()+n;for(let r;(r=performance.now())<o&&t.info.programs.includes(e);){if(vr.has(e))return!0;r-gr>6&&e.isReady()&&(gr=r,e.getUniforms()&&vr.add(e)),await new Promise(requestAnimationFrame)}return!1}async function Rn(t,e,n,o){const r=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(r)}await Promise.all(e.map(({material:u})=>Fi(t,t.properties.get(u).currentProgram)));const a=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),c=o?o.scissor.clone():t.getScissor(new yn),i=(u,h,f,d,p)=>{o?(o.scissorTest=u,o.scissor.set(h,f,d,p)):(t.setScissorTest(u),t.setScissor(h,f,d,p))},l=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...c),t.autoClear=a,t.setRenderTarget(l)}await t.getContext().whole()}class ji extends es{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Ze=new ji;let Fn=0;function Qe(){Fn++}const dc=()=>Fn;Ze.addEventListener("childadded",Qe);Ze.addEventListener("childremoved",Qe);const Ii=24;function Ei(){return Pt.value?18:34}const pt=new dt;function Bi(t,e,n,o,r){const a=t.matrixWorld.elements,s=t.projectionMatrix.elements,c=1/s[0],i=1/s[5],l=Math.abs(a[9])+Math.abs(a[1])*c+Math.abs(a[5])*i;pt.subVectors(t.position,e);const u=Math.abs(pt.x*a[0]+pt.y*a[1]+pt.z*a[2]),h=Math.abs(pt.x*a[4]+pt.y*a[5]+pt.z*a[6]),f=Math.abs(pt.x*a[8]+pt.y*a[9]+pt.z*a[10]),d=(t.position.y-150)/l-f;return Math.max(n*(u/c+f),o*(h/i+f))<2*(r-2)*d}function Di(){}function Wi({child:t}){t.updateMatrixWorld(!0),Qe()}function pc(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Di,t.addEventListener("childadded",Wi),t.addEventListener("childremoved",Qe)}let z;function wr(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?It:vn,t.blendDstAlpha=e?vn:It}const xr=new Eo,Oi=t=>t.sceneSamples?.75:0;function Sa(){const t=new Bo(1,1,{depthTexture:new Fr(1,1,ns),minFilter:Ct,magFilter:Ct}),e=new Io;e.setAttribute("position",new jr([-1,-1,0,3,-1,0,-1,3,0],3));const n=new On(e,new _n({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new $e},border:{value:0},cubic:{value:!1},toOld:{value:new _},toNew:{value:new _},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:os,alphaToCoverage:!0,blending:Ir,blendSrc:It,blendDst:vn,blendSrcAlpha:vn,blendDstAlpha:It}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new _,view:new _,stamp:-1/0,lens:new rs,eye:new dt,orientation:new Er,previous:new _,current:new _,remaining:0}}async function mc(t,e,n,o){z||(z=Sa(),e.add(z.copy)),o!==null&&await Rn(t,[z.copy],n,z.target),o!==void 0&&await Rn(t,[z.copy],n,o)}function yc(t){z!=null&&z.borrowed&&z.full===t&&(z.version=-1)}function br(t,e,n,o,r,a=!1){const{copy:s,target:c}=z,{uniforms:i}=s.material;try{t.setRenderTarget(o||c);const l=t.getClearAlpha();t.getClearColor(xr),t.setClearColor(0,i.ground.value=Oi(t));try{xi(t,n,()=>(z.kept??(z.kept=Ri(t,Ze,s.material))).draw(n,a))}finally{t.setClearColor(xr,l)}o&&!r&&(t.setRenderTarget(c),i.image.value=o.texture,i.depths.value=o.depthTexture,s.visible=!0,wr(s.material,!0),t.render(s,e))}catch(l){throw z.version=-1,l}finally{t.setRenderTarget(o),s.visible=!1,wr(s.material,!1),i.image.value=c.texture,i.depths.value=c.depthTexture,s.material.uniformsNeedUpdate=!0}}function vc(t,e,n,o,r=null,a=!1,s=490,{width:c,height:i,part:l,renew:u}=t.domElement){var C;z||(z=Sa(),e.add(z.copy));const{copy:h,target:f,projection:d,view:p}=z,m=h.material.uniforms,y=!!r&&a,w=r?a?Ei():0:Pt.value?0:Ii,x=c+2*w,T=i+2*w,v=r?c:x,S=r?i:T,g=z.full===r&&z.day===Pt.value&&z.sky===te()&&z.version===Fn&&z.border===w&&f.width===v&&f.height===S&&d.equals(n.projectionMatrix)&&o>=z.stamp,M=g&&p.equals(n.matrixWorldInverse),b=w?z.lens:n;if(w&&!M){b.copy(n,!1);const R=b.projectionMatrix.elements;R[0]*=c/x,R[5]*=i/T,R[8]*=c/x,R[9]*=i/T,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),z.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const L=a&&n.position.y>=500&&!((C=n.view)!=null&&C.enabled)&&(!!r||!Pt.value),A=L&&g&&!M&&z.remaining>0&&o-z.stamp<37&&Math.abs(z.orientation.dot(n.quaternion))>.99999999&&z.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(r?2*(w-2):40)*(n.position.y-150)&&Bi(n,z.eye,c,i,w);m.fresh.value=!A,m.border.value=w,m.cubic.value=y&&Pt.value,A?(z.remaining--,m.toOld.value.multiplyMatrices(z.previous,z.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):M&&l&&r&&!w&&o-z.stamp<s?(u(l,n,z.lens,[r,f],c,i,()=>br(t,n,z.lens,r,!1)),t.setRenderTarget(r)):(!M||o-z.stamp>=s)&&(z.borrowed=y,z.border=w,f.setSize(v,S),m.inverseSize.value.set(1/x,1/T),z.remaining=L?2:0,z.eye.copy(n.position),z.orientation.copy(n.quaternion),z.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),z.full=r,z.day=Pt.value,z.sky=te(),z.stamp=o,z.version=Fn,d.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),br(t,n,b,r,y,M)),y&&(t.setRenderTarget(f),m.image.value=r.texture,m.depths.value=r.depthTexture,h.material.uniformsNeedUpdate=!0),Ze.visible=!1,h.visible=!0;try{return t.render(e,n),y?f:r}finally{Ze.visible=!0,h.visible=!1}}const Aa=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,stationGlass:.175,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),gc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),wc=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Ta=19,xc=t=>t===Ta?1.42:2.11,La=3,Ca={value:[0,1,0]},Jn=new Br(1,1);Jn.deleteAttribute("uv");Jn.deleteAttribute("normal");const Pa=new _n({uniforms:{season:Ua,crownRay:Ca},depthTest:!1,depthWrite:!1,transparent:!0,side:Wn,forceSinglePass:!0,blending:Ir,blendSrc:It,blendDst:It,blendSrcAlpha:It,blendDstAlpha:It,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Ta}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function _i(){const t=new Dr(Jn,Pa,1);return t.renderOrder=Aa.crownShade,t.setColorAt(0,new Eo),t.frustumCulled=!1,t}function bc(t){const e=new Dr(Jn,Pa,0);return e.renderOrder=Aa.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(La),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let Z=_e[0],jn=2048,Ft=512;const rt=new Wr(-1,1,-1,1,1,600);rt.layers.set(1);rt.up.set(0,0,-1);const Nt=rt.clone();Nt.layers.set(La);const Go=new Or({side:Wn});Go.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Pe=t=>new Bo(jn,jn,{format:$n,type:_r,minFilter:Ct,magFilter:Ct,depthBuffer:!1,...t}),Ra=new Io;Ra.setAttribute("position",new jr([-1,-1,0,3,-1,0,-1,3,0],3));const $i="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Ho(t,e){const n=new On(Ra,new _n({vertexShader:$i,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const kt=65,ne=new gn(new Uint16Array(kt*kt),kt,kt,$n,_r);ne.minFilter=ne.magFilter=Ct;const Y={shade:{value:null},leap:{value:new dt},metre:{value:1/Z}},Qt={ray:ct.sunRay.value,power:[0,0,0],air:[0,0,0]},Vo=Ho(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:Y.shade,leap:Y.leap}),Fa=t=>Ho(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:Y.shade,metre:Y.metre}),Zo=Fa("min"),Ko=Fa("max"),we=new as,Xo=Ho(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:Y.shade}),ja=_i();var Cr;const Yo=!Pr("bounce")&&(!Dn()||!!((Cr=globalThis.location)!=null&&Cr.search.includes("bounce")));let k,Ia,Ea,We=!0,Ao=0,To,O=0,V=0,j,hn=-1,ie,Fe;const Tt=4,xe=2**(Tt*Tt)-1;let ye=xe,ho=0;function qi(t){if(!t||!j)return xe;const e=o=>Math.max(0,Math.min(Tt-1,Math.floor(o/j.size*Tt)));let n=0;for(let o=e(t.min.z-j.z);o<=e(t.max.z-j.z);o++)for(let r=e(t.min.x-j.x);r<=e(t.max.x-j.x);r++)n|=1<<o*Tt+r;return n}function Mr(){O===1&&(We=!0,ye=xe),O=V=0}function Ba(t){t&&j&&(t.max.x<j.x||t.min.x>j.x+j.size||t.max.z<j.z||t.min.z>j.z+j.size)||(ye|=qi(t),We=!0,Ao=performance.now(),To??(To=Ao))}const Ui=5e3;let In=1/0;function Ni(){var a;In=1/0;const{city:t,shades:e,houses:n,shown:o,glow:r}=k;for(const s of[t,...e])s.dispose();if(ye=xe,(a=r[1])==null||a.dispose(),r[1]=null,!mt.cityFrame.value.w&&!Yo)for(const s of[n,o])s.dispose()}function Da(t){Dn()&&(jn=1024,Ft=256);const e=Promise.all([to(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),to(()=>import("./city-gather-DLWknUDp.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:r,gatherWGSL:a}])=>{const s=n(t);return Object.assign(k,{work:s,gatherNumbers:r,gather:s.kernel({name:"city light",code:a(kt)}),atlas:()=>s.texture(o,Ft*mn,Ft*cn/mn*1.5)}),k.gather.built}).catch(console.warn);k={city:Pe({depthBuffer:!0,minFilter:nr,magFilter:nr}),shades:[Pe(),Pe()],houses:Pe(),shown:Pe({format:$r}),glow:[null,null],gather:null},Ia=Rn(t,[Vo,Zo,Ko],we,k.shades[0]).then(()=>e).then(()=>Rn(t,[Xo,ja],we,k.shown)).then(()=>{var n;Ea=!!((n=k.gather)!=null&&n.ready),In=performance.now()}),Yo&&to(async()=>{const{bounce:n}=await import("./bounce-light-BRwg-MMN.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{Na.bounce=(o,r,a,s,c)=>n(o,r,a,s,c,Hi(),_t(r.position.x,r.position.z))}).catch(console.warn)}function Mc(t){return k||Da(t),{linked:Ia,camera:we,casters:{material:Go,camera:rt,target:k.city},draws:[[Vo,k.houses],[Zo,k.houses],[Ko,k.houses],[Xo,k.shown],[ja,k.shown]]}}let St,st,pe;const po=(t,e)=>t.every((n,o)=>n===e[o]);function zc(t,e=2500){return st==null||st(),St=t,new Promise(n=>{const o=setTimeout(()=>st==null?void 0:st(),e);st=()=>{clearTimeout(o),St=st=void 0,n()}})}const Gi=()=>pe&&ct.dayMix.value===1&&po(pe.ray,ct.sunRay.value)&&po(pe.sun,ct.sunPower.value)&&po(pe.air,ct.skyPower.value),Hi=()=>(k==null?void 0:k.frame)&&O!==1&&{city:k.houses.texture,ground:ne,shade:mt.cityFrame.value.w?mt.cityShade.value:k.houses.texture,frame:k.frame,...Qt};function Vi(t,e=Z){const n=t%Tt,o=Math.floor(t/Tt),r=e/Tt,a=n*r-e/2,s=e/2-o*r;return{column:n,row:o,left:a,right:a+r,bottom:s,top:s-r}}function Zi(t,e){const n=Math.floor(_t(t,e)/5)*5-5;j={x:t-Z/2,z:e-Z/2,size:Z,base:Math.max(-4,Math.min(n,0))};for(let o=0,r=0;o<kt;o++)for(let a=0;a<kt;a++,r++)ne.image.data[r]=ss.toHalfFloat(_t(j.x+a*Z/(kt-1),j.z+o*Z/(kt-1)));ne.needsUpdate=!0,rt.position.set(t,400,e),rt.lookAt(t,0,e),rt.updateMatrixWorld(),Y.metre.value=1/Z}function Ki(t,e,n){const{column:o,row:r,left:a,right:s,bottom:c,top:i}=Vi(n),l=jn/Tt;Object.assign(rt,{left:a,right:s,bottom:c,top:i}),rt.updateProjectionMatrix();const{overrideMaterial:u,background:h}=e,f=t.getClearColor(new Eo),d=t.getClearAlpha();e.overrideMaterial=Go,e.background=null,t.setClearColor(0,1),k.city.viewport.set(o*l,r*l,l,l),k.city.scissor.copy(k.city.viewport),k.city.scissorTest=!0,t.setRenderTarget(k.city);try{t.render(e,rt)}finally{t.setClearColor(f,d),Object.assign(e,{overrideMaterial:u,background:h})}}function Xi(t){for(const[e,n,o]of[[Zo,k.city,k.shades[0]],[Ko,k.shades[0],k.houses]]){const r=Y.shade.value;Y.shade.value=n.texture,t.setRenderTarget(o),t.render(e,we),Y.shade.value=r}k.frame={...j}}function Yi(){hn=St?-1:te(),pe=St;const{ray:t,sun:e,air:n}=St??{ray:ct.sunRay.value,sun:ct.sunPower.value,air:ct.skyPower.value};Qt.ray=[...t],Qt.power=Array.from(e,o=>t[1]>0?.5*o:0),Qt.air=Array.from(n,o=>.34*o)}function Qi(t){const[e,n,o]=Qt.ray,r=Math.max(.001,Math.hypot(e,o)),a=Math.max(.02,n)/r,s=j.size/_e[0],c=Math.min(11,Math.ceil(Math.log2(90/a/s)));let i=V?Y.shade.value:k.houses.texture;const[l,u]=k.shades;for(const h=Math.min(c,V+2);V<h;V++){const f=V,d=c-1-f&1?l:u,p=s*2**f;Y.shade.value=i,Y.leap.value.set(e/r*p/j.size,o/r*p/j.size,p*a),t.setRenderTarget(d),t.render(Vo,we),i=d.texture}return Y.shade.value=i,V<c?!1:(V=0,!0)}function Ji(t,e){const{autoClear:n}=t,{background:o}=e,{size:r}=j;Object.assign(Nt,{left:-r/2,right:r/2,bottom:r/2,top:-r/2}),Nt.position.copy(rt.position),Nt.quaternion.copy(rt.quaternion),Nt.updateMatrixWorld(),Nt.updateProjectionMatrix(),Ca.value=Qt.ray,t.setRenderTarget(k.shown),t.render(Xo,we),t.autoClear=!1,e.background=null;try{t.render(e,Nt)}finally{t.autoClear=n,e.background=o}}function dn(t){const e=[900,2e3];let n=_e.indexOf(Z);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return _e[n]}function zr(t,e,n){const o=t-e,r=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+r)/n*4)*n/4}let Lo=!1;function kc(t,e,n,o,r,a,s,c=0){O?In=performance.now():performance.now()-In>Ui&&Ni(),s?{x:n,z:o,range:r}=s:Lo&&Math.max(Math.abs(n-ie),Math.abs(o-Fe))>Z/8&&Mr(),Lo=!!s,O&&dn(r)!==Z&&Mr();for(let i=0;i<3;i++)if(el(t,e,n,o,r,a,c),!O||!mt.cityFrame.value.w||mt.cityFrame.value.w===1/Z)return}function tl(t,e,n){const o=n/2/P,r=t/P,a=e/P;return ar(r-o,a-o)&&ar(r+o,a+o)}function el(t,e,n,o,r,a,s){var l,u,h;const c=!ct.dayMix.value&&!St;if(c&&(!Yo||dn(r)!==_e[0]&&!O)||!O&&!tl(n,o,dn(r))||(k||Da(t),!Ea)||Lo&&O===2+cn)return;const i=t.getRenderTarget();if(!O){const f=dn(r),d=f/16,p=ie===void 0||f!==Z||Math.max(Math.abs(n-ie),Math.abs(o-Fe))>d,m=performance.now(),y=We&&s&&m-(To??(To=m))<s,w=!y&&m-Ao>(j?400:0);if(!j&&y||a&&j&&f===Z)return;if(We&&w||p)p&&(ie=zr(n,ie,d),Fe=zr(o,Fe,d),Z=f,ye=xe),We=!1,ho=ye||xe,ye=0,To=void 0,O=1;else{if(c)return;if(St?pe!==St:hn!==te()){if(!St&&Gi())return void(hn=te());O=2}else return void(st==null?void 0:st())}}if(O===1){for(V||(Zi(ie,Fe),t.initTexture(ne));!(ho>>V&1);)V++;Ki(t,e,V++),ho>>V||(V=0,Xi(t),O=c?0:2,c&&(hn=-1,(u=mt.cityGlow).value??(u.value=(l=k.glow)[0]??(l[0]=k.atlas()))))}else if(O===2)V||Yi(),Qi(t)&&(O=3);else{const f=O-3,{work:d,gather:p,gatherNumbers:m}=k,y=(h=k.glow)[1]??(h[1]=k.atlas()),w=d.numbers(m({level:f,cells:Ft,frame:j,...Qt}));if(p.run([{bind:[y,k.houses.texture,Y.shade.value,ne,d.soft,w],groups:[Ft/8,Ft/8]}]),++O===3+cn){O=0,k.glow.reverse();const x=Ft*cn/mn;mt.cityGlow.value&&d.copy(k.glow[1-k.glow.indexOf(y)],y,0,x,Ft*mn,x/2),mt.cityGlow.value=y,Ji(t,e),mt.cityShade.value=k.shown.texture,mt.cityFrame.value.set(j.x,j.z,j.base,1/j.size),Qe()}}t.setRenderTarget(i)}const nl=3,ol=3,Jt=nl*ol,En={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Jt*4)},castBody:{value:new Float32Array(Jt*4)},castRoof:{value:new Float32Array(Jt*4)}},rl=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Jt}],castBody[${Jt}],castRoof[${Jt}];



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
}`;function Sc(){En.castCount.value=0,En.castTop.value=-1e4}const kr=3.27;function Ac({x:t,z:e,yaw:n,level:o,slope:r,hinges:a,layout:s,strength:c}){if(c<=0)return;const{castCount:i,castTop:l,castPose:u,castBody:h,castRoof:f}=En,d=s.length/2,p=Math.tan(r),m=s.rail;l.value=Math.max(l.value,o+kr+d*Math.abs(p));const y=m?[-d,m.front.pivot,m.rear.pivot,d]:[-d,d];for(let w=1;w<y.length&&i.value<Jt;w++){const x=(y[w-1]+y[w])/2,T=(y[w]-y[w-1])/2,v=fs(m,x),S=v&&(a==null?void 0:a[v.lane])||0,g=(v==null?void 0:v.pivot)??0,M=Math.sin(S)*(x-g),b=Math.cos(S)*(x-g)+g,L=Math.cos(n),A=Math.sin(n),C=4*i.value++;u.value.set([t+L*M+A*b,e-A*M+L*b,Math.cos(n+S),Math.sin(n+S)],C),h.value.set([s.width/2,T,o-b*p,p],C),f.value.set([kr,Math.hypot(s.width/2,T),c,0],C)}}const E=new Wr(-1,1,1,-1,.5,2400),Co=new dt,Po=new Er,Qo=new _;E.layers.set(1);let pn;const Tc=t=>{pn=t};let Sr;function al(){if(Sr===te())return;Sr=te();const[t,e,n]=ct.sunRay.value;Co.set(t,Math.max(e,.05),n).normalize(),E.position.copy(Co),E.lookAt(0,0,0),Po.copy(E.quaternion).invert(),Qo.makeRotationFromQuaternion(Po),gt=!0}const Jo=new Or({side:Wn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Gt={sunScroll:{value:new $e},sunDepth:{value:null},sunMatrix:{value:new _},sunParams:{value:new dt(0,0,0)},sunSoft:{value:new $e},...En},sl=t=>`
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
${rl}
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
sunHit*=mix(1.,${Ga},snowCover);
#endif
}
`,Lc=sl(!1);function il(t,e,n,o,r){const a=t>0?8-t:0,s=e>0?8-e:0;t&&Ro(a,0,Math.abs(t),8,n,o,r),e&&Ro(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,r)}function Ro(t,e,n,o,r,a,s){for(let c=e;c<e+o;){const i=c+a&7,l=Math.min(8-i,e+o-c);for(let u=t;u<t+n;){const h=u+r&7,f=Math.min(8-h,t+n-u);s(u,c,h,i,f,l),u+=f}c+=l}}let an,sn,Ar,Fo=850,jo=!1;function Wa(){const t=Dn()?1024:2048,e=new Fr(t,t,is);return e.wrapS=e.wrapT=vo,e.compareFunction=ls,e.magFilter=e.minFilter=Ct,new Bo(t,t,{format:$n,depthTexture:e})}const Cc=()=>({material:Jo,camera:E,target:N??Wa()});let N,gt=!0,tr=!1,Ke,Xe,lt,Oe=-1/0;const jt=new dt,be=[],er=[],je={x:0,y:0,w:0,h:0},Pc=t=>{t===Jo?gt=!0:Ba()};function Rc(t=!1,e){t||Ba(e),e?!gt&&!e.isEmpty()&&(t?er:be).push(e.clone().applyMatrix4(Qo)):t?tr=!0:gt=!0}function Oa(t,e,n){let o=8,r=8,a=0,s=0;for(const{min:c,max:i}of be){const l=Math.max(0,Math.floor((c.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),h=Math.max(0,Math.floor((c.y-e)/n-.01)),f=Math.min(8,Math.ceil((i.y-e)/n+.01));l>=u||h>=f||(o=Math.min(o,l),a=Math.max(a,u),r=Math.min(r,h),s=Math.max(s,f))}return o>=a?!1:(Object.assign(je,{x:o,y:r,w:a-o,h:s-r}),!0)}const Fc=t=>Oe>=t;function jc(t,e,n,o,r,a=!1,s=0,c=a){const i=Gt.sunParams.value,l=Ha(),u=Pt.value&&ct.sunLight.value[0]>0;if(i.z=u?1-qr.smoothstep(r,l?850:1900,l?1550:3e3):0,!i.z)return;al();const h=jo&&r<Fo;if(!a&&!c&&(tr&&(gt=!0),be.push(...er.splice(0))),a&&N&&lt&&!h&&!gt){performance.now()-Oe>=Math.max(s,150)&&Tr(t,e);return}N||(N=Wa(),N.width===1024&&(Fo=1300),i.x=1/N.width);const f=r<86||lt===160&&r<116,d=r>440||lt===1024&&r>=300,p=!l&&N.width>=2048&&r>(lt===2048?620:760),m=f?160:p?2048:d?1024:448,y=m/8;jt.set(n,18,o).applyQuaternion(Po);const w=Math.round(jt.x/y)*y,x=Math.round(jt.y/y)*y;if((!gt||performance.now()-Oe<Math.max(s,150))&&!h&&Ke===w&&Xe===x&&lt===m){performance.now()-Oe>=Math.max(s,150)&&Tr(t,e);return}_a(t,e,w,x,m,r)}function Tr(t,e){be.length&&(Oa(Ke-lt/2,Xe-lt/2,lt/8)&&_a(t,e,Ke,Xe,lt,1/0,!0),be.length=0)}function _a(t,e,n,o,r,a,s=!1){const c=Gt.sunParams.value,i=r/8,l=(n-Ke)/i,u=(o-Xe)/i,h=s||!gt&&r===lt&&r>=1024&&Math.abs(n-an)<=r&&Math.abs(o-sn)<=r&&a>=Fo&&Math.abs(jt.z-Ar)<400&&Math.abs(l)+Math.abs(u)===1&&!Oa(n-r/2,o-r/2,i);h||(an=n,sn=o,Ar=jt.z,E.far=r>1024?6400:2400,jt.set(n,o,jt.z).applyQuaternion(E.quaternion),E.position.copy(jt).addScaledVector(Co,E.far/2),E.updateMatrixWorld());const f=(n-an)/i&7,d=(o-sn)/i&7,p=n-an-r/2,m=o-sn-r/2,y=N.width/8;function w(M,b,L,A){E.left=p+M*i,E.bottom=m+b*i,E.right=E.left+L*i,E.top=E.bottom+A*i,E.updateProjectionMatrix()}function x(M,b,L,A,C,R){w(M,b,C,R),N.viewport.set(L*y,A*y,C*y,R*y),N.scissor.copy(N.viewport),N.scissorTest=C*R<64,t.setRenderTarget(N),t.render(e,E)}gt=!1,!s&&!h&&(tr=!1,er.length=0),be.length=0,Oe=performance.now();const T=t.getRenderTarget(),v=e.overrideMaterial,S=e.background;let g;try{e.background=null,e.overrideMaterial=Jo,r===160&&(g=pn==null?void 0:pn({a:n,b:o,width:r,texel:r/N.width,rays:Qo}))&&(g.visible=!0),s?Ro(je.x,je.y,je.w,je.h,f,d,x):h?il(l,u,f,d,x):x(0,0,0,0,8,8),w(0,0,8,8),Gt.sunScroll.value.set(f/8,d/8),c.y=r/N.width*1.35,r>448||Pr("soft")?Gt.sunSoft.value.set(0,0):Gt.sunSoft.value.set(.42/r,16/(E.far-E.near)),Gt.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),jo=s?jo:h,Ke=n,Xe=o,lt=r,Gt.sunDepth.value=N.depthTexture}catch(M){throw gt=!0,M}finally{g&&(g.visible=!1),t.setRenderTarget(T),e.overrideMaterial=v,e.background=S}}const $a={value:new yn},Je=[.905,-.426,5.2];let Q=Je,it=Je,at=Je[2],mo;function qa(){$a.value.set(it[0],it[1],(.003+.00512*at)/.0296,Math.sqrt(at/Je[2]))}qa();function Ic({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Q=Je;return}const n=t*Math.PI/180;Q=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:it.slice(0,2),Math.min(18,Math.max(0,e))]}function ll(t){const e=mo===void 0?1/0:Math.min(.1,Math.max(0,t-mo));if(mo=t,it===Q&&at===Q[2])return!1;const n=it[0]*Q[0]+it[1]*Q[1]<.985,o=n?0:Q[2];return at+=Math.min(Math.abs(o-at),1.6*e)*Math.sign(o-at),e===1/0&&(at=Q[2]),(!n||!at||e===1/0)&&(n?it=Q:at===Q[2]&&(Q=it=[it[0],it[1],at])),qa(),it===Q&&at===Q[2]}const cl=`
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
${Va}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,yo=4,le={seaIce:Ya,seaWind:$a,waveField:{value:null},skyMirror:{value:null},lampPaths:{value:null},lampView:{value:new yn},lampEye:{value:new $e},ferries:{value:Array.from({length:yo},()=>new yn)},bends:{value:new Float32Array(yo)},speeds:{value:new Float32Array(yo)},boatCount:{value:0}};function Ec(t,e,n){ll(Qa.value)&&Ja();let o=0;for(const r of t){if(r.mode!=="ferry"||Math.hypot(e-r.x,n-r.z)>3800)continue;const a=(r.angle+(r.reverse?180:0))*Math.PI/180;if(le.ferries.value[o].set(r.x,r.z,-Math.sin(a),Math.cos(a)),le.bends.value[o]=r.bend||0,le.speeds.value[o]=qr.smoothstep(r.speed||0,.35,5.6),++o===le.ferries.value.length)break}le.boatCount.value=o}const ul=`
uniform vec3 skyFire;
${Za}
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
`;async function fl(){try{return await Vr(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await Nn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Bc(t){const e=new gn(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=vo,e.generateMipmaps=!0,e.anisotropy=Dn()?1:2,e.magFilter=Ct,e.minFilter=cs,e.needsUpdate=!0,le.waveField.value=e,fl().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const r=hs(new gn(n,256,256,$n));r.wrapS=r.wrapT=vo,r.generateMipmaps=!0,r.magFilter=Ct,r.minFilter=us,r.needsUpdate=!0;const a=new On(new Br(2,2),new _n({depthWrite:!1,uniforms:{daylight:Pt,grain:{value:r},...Xa},vertexShader:`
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
      ${cl}
      ${ul}
      ${Ka}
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
}`}));return a.renderOrder=100,a.frustumCulled=!1,t.add(a),r}const ln=192,Bn=new gn(new Uint8Array(ln*ln*4),ln,ln,$r);Bn.minFilter=Bn.magFilter=Ct;Bn.needsUpdate=!0;const Dc={lampField:{value:Bn},lampCorner:{value:new $e(1e6,1e6)}},Wc={points:null,count:0,from:0,to:0,turn:0},Oc={walls:new Map,doors:new Map,stale:!1},_c=`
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
`;function hl({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:r,groups:a,lanes:s,apron:c}){const{x:i,z:l,pixelsWide:u,pixelsHigh:h,metresPerPixel:f}=t,d=u*f,p=h*f,m=ze(i,l);if(ze(i+d,l+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!c.patches.length||ze(c.x,c.z)!==m||c.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],w=Math.cos(e),x=Math.sin(e);for(const[g,M,b,L="south"]of a){const A=b.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");A.forEach((C,R)=>{for(let F=0;F<C.length;F++){const B=C[F];if(B===" ")continue;const K=r[B];if(!K||!["produce","textiles"].includes(K.goods))throw Error("Unknown stall design "+B);const $t=(F-(C.length-1)*.5)*n,tn=(R-(A.length-1)*.5)*o,qt=i+g*f+$t*w+tn*x,oe=l+M*f+tn*w-$t*x;if(!(qt>=i&&qt<i+d&&oe>=l&&oe<l+p))throw Error("Stall outside market crop");const U=R===0&&(A.length>1||L==="north")?-1:1;y.push({x:qt,z:oe,canopy:K,yaw:e,front:U,heading:e+(U<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of s){const[M,b,L,A]=g;if(g.length!==6||!g.every(Number.isFinite)||M===L&&b===A)throw Error("Invalid market lane");if(ze(M,b)!==m||ze(L,A)!==m)throw Error("Market lane outside tile")}function T(g,M,b,L,A){const C=A+Math.abs(b),R=A+Math.abs(L);if(g+C<=i||M+R<=l||g-C>=i+d||M-R>=l+p)return!1;const F=A*(Math.abs(b)+Math.abs(L));for(const B of y){const K=B.x-g,$t=B.z-M;if(Math.abs(K)<C&&Math.abs($t)<R&&(!F||Math.abs(K*L-$t*b)<F))return!0}return!1}function v(g,M,b=1.92){return T(g,M,0,0,b)}function S({x:g,z:M,dx:b,dz:L,offset:A,length:C}){const R=b*C/2,F=L*C/2;return T(g+L*A+R,M-b*A+F,R,F,2.4)}return{tile:m,frame:{x:i,z:l,width:d,depth:p},apron:c,yaw:e,stalls:y,lanes:s,obstructed:v,crossesStalls:S}}const dl={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},$c=hl(dl);export{Ns as $,jl as A,Fl as B,ql as C,ul as D,wc as E,$a as F,Vr as G,Rn as H,Nn as I,bs as J,Ms as K,ks as L,zs as M,Wc as N,$s as O,Ul as P,Nl as Q,Rc as R,Ql as S,ac as T,Js as U,Vl as V,Vn as W,Ss as X,Gl as Y,Xl as Z,Ds as _,zc as a,Zl as a$,sc as a0,uc as a1,ei as a2,ii as a3,or as a4,Yl as a5,En as a6,rl as a7,dc as a8,le as a9,nc as aA,oc as aB,Ts as aC,mc as aD,vc as aE,Ei as aF,yc as aG,xi as aH,gl as aI,yo as aJ,Et as aK,Sc as aL,Ac as aM,wl as aN,Tc as aO,Ta as aP,Kr as aQ,Wt as aR,Ll as aS,Cs as aT,Cl as aU,Jl as aV,Qr as aW,I as aX,q as aY,tc as aZ,Kl as a_,Oc as aa,Zr as ab,Ba as ac,Ze as ad,dl as ae,sl as af,xl as ag,wi as ah,bl as ai,Wo as aj,Ic as ak,Hi as al,kl as am,ec as an,Rl as ao,Gr as ap,Ue as aq,Gs as ar,Be as as,Sl as at,Al as au,Tl as av,As as aw,ze as ax,re as ay,G as az,cl as b,gc as b0,rc as b1,bc as b2,wt as b3,ht as b4,Pl as b5,Hs as b6,Ps as b7,xc as b8,Qe as b9,ar as ba,$l as bb,Hl as bc,pc as bd,Pc as be,zl as bf,Bc as bg,Us as bh,hc as bi,jc as bj,Fc as bk,kc as bl,Ec as bm,fc as bn,Mc as c,Aa as d,Lc as e,Gt as f,lc as g,_t as h,cc as i,_c as j,$c as k,Dc as l,Un as m,ic as n,Dl as o,Fi as p,D as q,Bl as r,Cc as s,P as t,Ml as u,Wl as v,Ol as w,_l as x,Il as y,El as z};
