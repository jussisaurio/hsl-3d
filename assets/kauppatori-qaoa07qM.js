const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-COsVlCLz.js","assets/three-llATFpaI.js","assets/bounce-light-AMRg8X6u.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as Rt,O as Jt,o as qa,s as ct,K as Cr,c as In,$ as Oe,j as dn,k as sn,g as mt,a0 as Ua,P as Na,a1 as Ga,a2 as Ha,u as Va,a3 as Za,q as Ka,a4 as Xa,w as Ya,Q as Qa}from"./three-llATFpaI.js";import{i as Pr,M as $,V as dt,D as En,ck as Ct,ab as Ja,ah as Bn,B as Ro,f as pn,C as Fo,cr as ts,j as jo,$ as Pt,an as Rr,ar as es,F as Fr,af as Dn,Q as Et,Z as mn,aX as jr,aR as ns,a as _e,cB as Ir,ay as os,b4 as Er,cp as Br,at as Dr,cG as Wr,aD as yn,bg as Wn,H as Or,cE as rs,ci as Yn,cK as as,aB as _r,a2 as Jo,cj as $r,aJ as ss,Y as po,a7 as is,m as ls,cL as cs}from"./core-ChOuTcgi.js";import te from"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import{i as us,p as fs}from"./card-only-RD6dG7wJ.js";const hs=14,ds=9327,ps=4742,ms=1216,ys=16,vs=2,gs={west:-4,east:4,north:-3,south:4},ws={west:-23,east:17,north:-22,south:10},Io={zoom:hs,originX:ds,originZ:ps,tileSize:ms,terrainStep:ys,roofStep:vs,bundledBounds:gs,bounds:ws},{zoom:$e,originX:ht,originZ:wt,tileSize:P,terrainStep:_,roofStep:ml}=Io,qr=Object.freeze(Io.bundledBounds),yl=P/2,G=Object.freeze(Io.bounds),re=Object.freeze([G.west*P,G.east*P,G.north*P,G.south*P]),qe=2**$e,On=qe/2,xs=t=>(t/360*qe+On-ht)*P,bs=t=>(On*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-wt)*P,Ms=t=>Math.atan(Math.sinh(Math.PI*(1-(wt+t/P)/On)))*180/Math.PI,zs=t=>(t/P+ht-On)*360/qe;function vl(t,e){return[xs(e),bs(t)]}function gl(t,e){return[Ms(e),zs(t)]}function _n(t,e){return ht+t+"-"+(wt+e)}function ke(t,e){return _n(Math.floor(t/P),Math.floor(e/P))}const wl=_n(0,0);function ks(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=qe||o>=qe)throw new RangeError("Tile outside grid "+t);return[n-ht,o-wt]}const Ur="/detail-index.pack";function Ss(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function As(t,e,n=Ur){let o;return function(){return o??(o=e(n).then(async a=>{if(!a.ok)throw Error("Detail index HTTP "+a.status);const s=await a.json();Object.assign(t,s)}).catch(a=>{throw o=void 0,a}))}}var Tr;const Wt=((Tr=te)==null?void 0:Tr[Ur])&&As(te,$n);function xl(){Wt==null||Wt().catch(()=>{})}const bl=()=>Wt==null?void 0:Wt();function Nr(t){return!te||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(te[t]??t.slice(1))}let Gr=!0;queueMicrotask(()=>{Gr=!1});async function $n(t,e){var r,a;Gr&&await Promise.resolve(),Wt&&!te[t]&&Ss(t)&&((r=e==null?void 0:e.signal)==null||r.throwIfAborted(),await Wt(),(a=e==null?void 0:e.signal)==null||a.throwIfAborted());const n=Nr(t),o=await globalThis.fetch(n,e);return!te||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function tr(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const Ts=3e4;async function Hr(t,e,n=[],o){o==null||o.throwIfAborted();const r=t();let a,s;try{return await new Promise((c,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),r.onmessage=({data:l})=>c(l),tr(r,i),a=setTimeout(()=>i(Error("Worker job timed out")),Ts),e instanceof Promise?e.then(l=>{r.onmessage&&!(o!=null&&o.aborted)&&r.postMessage(l,n)}).catch(i):e!==void 0&&r.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(a),r.onmessage=null,tr(r,null),r.terminate()}}function Ls(t){const e=globalThis.__hslBoot,n=Nr(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function Cs(t){const e=await Ls(t);if(e)return e;const n=await $n(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Eo(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:r=>(r-t)/n,v:r=>(r-e)/o,x:r=>t+r*n,z:r=>e+r*o})}const Vr=Eo(re[0],re[2],re[1]-re[0],re[3]-re[2]),Ml=Eo(-3600,-7800,12e3),zl=Eo(-2150,-1800,5200);function Bo(t,e=$e){const n=2**($e-e);return{size:P*n,scale:n,west:Math.floor((ht+t.west/P)/n),north:Math.floor((wt+t.north/P)/n),east:Math.ceil((ht+t.x(1)/P)/n),south:Math.ceil((wt+t.z(1)/P)/n)}}function kl(t){const e=Bo(t),n=[];for(let o=e.north;o<e.south;o++)for(let r=e.west;r<e.east;r++){const a=r-ht,s=o-wt;n.push({key:_n(a,s),u:t.u(a*P),v:t.v(s*P),width:P/t.width,height:P/t.height})}return n}const vn=11,Sl=1024,Zt=Bo(Vr,vn),Al=Zt.size,Ot=Zt.scale,Tl={west:(Zt.west*Ot-ht)*P,east:(Zt.east*Ot-ht)*P,north:(Zt.north*Ot-wt)*P},Ps=Bo(Vr,vn-1);function Ll(t,e,n){const o=t===vn?Zt:t===vn-1?Ps:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function Zr(){const{west:t,north:e,east:n,south:o}=Zt,r=[];for(let a=t;a<n;a++)for(let s=e;s<o;s++){const c=a*Ot-ht,i=s*Ot-wt;r.push({key:a+"-"+s,dx:c,dz:i})}return r}const Rs=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Rs,path:2,rail:3,transit:2});const D=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Cl=[D.road,D.junction,D.tram,D.railway,D.terminal,D.garden],Pl=[D.pavement,D.kerb,D.tactile,D.zebra,D.line,D.hatch,D.border,D.speed30,D.exposedTram,D.junction],Rl=30,Fl=7.5,jl=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Il="Street strips",El=6,Bl=65536,Dl=1e3;new Set(Object.values(D));D.railway+"",D.terminal+"",D.kerb+"";const q=P/_,Se=q+1;function Wl(t,e,n,o=new Float32Array(Se*Se)){for(let r=0;r<Se;r++)for(let a=0;a<Se;a++)o[r*Se+a]=n(t*P+_*a,e*P+_*r);return o}function er(t,e,n,o,r){return t+(e-t)*o+(n-t)*r}function Ol(t,e,n){const o=Math.floor(e/_)*_,r=Math.floor(n/_)*_,a=(e-o)/_,s=(n-r)/_,c=t(o+_,r),i=t(o,r+_);return a+s<=1?er(t(o,r),c,i,a,s):er(t(o+_,r+_),i,c,1-a,1-s)}const ut=(G.east-G.west)*q+1,Ue=(G.south-G.north)*q+1;function Qn(t){const e=new Int8Array(t),n=new Int16Array(Ue*ut);let o=0;for(let a=0;a<Ue;a++){let s=0,c=0;for(let i=a*ut;i<(a+1)*ut;i++){const l=a?n[i-ut]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+l-c+u,c=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const r=new Map;for(const{dx:a,dz:s}of Zr())r.set(a+","+s,Qr(n,a,s));return{heights:n,regions:r}}const Kr=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,Xr=12,Yr=q*Ot/4;function Qr(t,e,n,o){const r=Yr+1,a=new Float32Array(r*r);if(!t&&!o)return a.fill(-2);const s=(e-G.west)*q,c=(n-G.north)*q,i=new Int16Array(r+1);i.fill(32767);for(let l=-1;l<r;l++){const u=c+l*4,h=Math.max(u,0),f=Math.min(Ue-1,u+4);let d=32767;for(let p=-1;p<r;p++){const m=s+p*4,y=Math.max(m,0),w=Math.min(ut-1,m+4);let x=32767;for(let v=h;v<=f;v++){if(o){for(let g=y;g<=w;g++)x=Math.min(x,Do(o,g,v));continue}const S=v*ut+w;for(let g=v*ut+y;g<=S;g++)x=Math.min(x,t[g])}const T=Math.min(i[p+1],x);i[p+1]=x,p>=0&&l>=0&&(a[l*r+p]=Math.min(T,d)*.1-(Kr(e*q+p*4,n*q+l*4)?Xr:2)),d=T}}return a}const Fs=Math.ceil(ut/8);function Do(t,e,n){const o=(n>>3)*Fs+(e>>3),r=t.address[o];if(!r)return t.base[o];const a=(n&7)*8+(e&7);return r>0?t.base[o]+t.bytes[(r-1)*64+a]:t.full[(-r-1)*64+a]}const ce=4,et=ce*q+4,W=et*2+1;(-G.north*q-et)*ut+-G.west*q-et;const Pe=2,Vt=(ce-Pe)*q,ue=W-Vt,js=[[Vt,Vt,ue,ue]],Is=[[0,0,W,Vt],[0,Vt,Vt,ue],[ue,Vt,W,ue],[0,ue,W,W]];function Jr(t,e,n=new Int16Array(W*W)){const o=new Int8Array(t);let r=0;for(const[a,s,c,i]of e)for(let l=s;l<i;l++){let u=0,h=0;for(let f=l*W+a,d=l*W+c;f<d;f++){const p=l>s?n[f-W]:0;let m=o[r++];m===-128&&(m=o[r++]&255|o[r++]<<8),u=n[f]=m+u+p-h,h=p}}if(r!==o.length)throw Error("Invalid centre grid");return n}function Es(t){const e=new Map,n=Yr+1,o=new Float32Array(n*n).fill(-2);for(const{dx:r,dz:a}of Zr()){if(r>=ce||r+Ot<=-ce||a>=ce||a+Ot<=-ce){e.set(r+","+a,o);continue}const s=o.slice();e.set(r+","+a,s);for(let c=0;c<n;c++){const i=a*q+c*4;if(!(Math.abs(i)>et-4))for(let l=0;l<n;l++){const u=r*q+l*4;if(Math.abs(u)>et-4)continue;let h=32767;for(let f=-4;f<=4;f++){const d=(et+i+f)*W+et+u;for(let p=d-4;p<=d+4;p++)h=Math.min(h,t[p])}s[c*n+l]=h*.1-(Kr(u,i)?Xr:2)}}}return e}const Ne=8,Ft=new Map,gn=(t,e)=>(t+32768)*65536+e+32768;let ta=0;const Bs=()=>ta;function _l(t,e){const n=[],o=[],r=new Map,a=new Map,s=([u,h,f])=>{let d=r.get(u);d||r.set(u,d=new Map);let p=d.get(f);return p||d.set(f,p=new Map),p.has(h)||p.set(h,n.push(u,h,f)/3-1),p.get(h)};for(const u of t)if(u!=null&&u.treads)for(let h=0;h<u.treads.length;h+=2)for(let f=u.treads[h];f<u.treads[h+1];f+=3){const[d,p,m]=[0,1,2].map(F=>{const B=3*u.index[f+F];return u.xyz.subarray(B,B+3)});if([d,p,m].every(([F,B,K])=>B<Math.max(0,e(F,K))))continue;const y=p[0]-d[0],w=p[2]-d[2],x=m[0]-d[0],T=m[2]-d[2],v=Math.abs(y*T-w*x),S=p[1]-d[1],g=m[1]-d[1],M=Math.hypot(S*T-w*g,v,y*g-S*x);if(v<1e-4||v<.5*M)continue;const b=o.length/3;o.push(s(d),s(p),s(m));const[L,A,C,R]=[Math.min(d[0],p[0],m[0]),Math.max(d[0],p[0],m[0]),Math.min(d[2],p[2],m[2]),Math.max(d[2],p[2],m[2])].map(F=>Math.floor(F/Ne));for(let F=L;F<=A;F++)for(let B=C;B<=R;B++){const K=a.get(gn(F,B));K?K.push(b):a.set(gn(F,B),[b])}}const c=Float64Array.from(a.keys()),i=new Uint32Array(c.length+1);[...a.values()].forEach((u,h)=>{i[h+1]=i[h]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:l(n.length/3).from(o),keys:c,starts:i,list:l(o.length/3).from([...a.values()].flat())}}const Jn=new Map;function $l(t,e){var o;const n=Jn.get(t);if(n)for(const r of n.keys){const a=(o=Ft.get(r))==null?void 0:o.filter(s=>s.floor!==n);a!=null&&a.length?Ft.set(r,a):Ft.delete(r)}Jn.delete(t),e&&(Jn.set(t,e),e.keys.forEach((r,a)=>{const s={floor:e,from:e.starts[a],to:e.starts[a+1]},c=Ft.get(r);c?c.push(s):Ft.set(r,[s])})),ta++}const Ds=(t,e)=>Ft.has(gn(Math.floor(t/Ne),Math.floor(e/Ne)));function ea(t,e,n){const o=Ft.size&&Ft.get(gn(Math.floor(t/Ne),Math.floor(e/Ne)));if(!o)return n;let r=n;for(const{floor:{xyz:a,corners:s,list:c},from:i,to:l}of o)for(let u=i;u<l;u++){const h=3*c[u],f=3*s[h],d=3*s[h+1],p=3*s[h+2],m=a[f],y=a[f+2],w=a[d]-m,x=a[d+2]-y,T=a[p]-m,v=a[p+2]-y,S=t-m,g=e-y,M=w*v-x*T,b=(S*v-g*T)/M,L=(w*g-x*S)/M;if(b<-1e-6||L<-1e-6||b+L>1.000001)continue;const A=a[f+1]+b*(a[d+1]-a[f+1])+L*(a[p+1]-a[f+1]);A>r&&(r=A)}return r}let fe;async function Ws(t){if(typeof Worker>"u")return Qn(t);try{return await Hr(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?Qn(t):Qn(await Wo())}}let ft,Tt,Os,Kt=ut,je=Ue,Ge=-G.west*q,qn=-G.north*q;async function Wo(t="/terrain.bin"){return Cs(t)}let J=!1,He=!1,ln,Un=0,to,tn=0;async function wn(t){const e=await Wo(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(ft=Jr(e,js),J=He=!0):({heights:ft,blocks:Tt,regions:fe}=await Ws(e),J=He=!1),Kt=J?W:ut,je=J?W:Ue,Ge=J?et:-G.west*q,qn=J?et:-G.north*q,Un++}async function na(){const t=await Wo("/surround.bin");Jr(t,Is,ft),fe=void 0,Un++,He=!1,performance.mark("hsl-surround")}async function _s(){await qs(),He&&(ln??(ln=na().catch(async()=>{try{await wn()}finally{ln=void 0}})),await ln)}function nr(t,e,n=!1){return He?(!ln&&performance.now()>=tn&&_s().catch(()=>{tn=performance.now()+5e3}),t>=-Pe&&t<Pe&&e>=-Pe&&e<Pe):!J||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!to&&performance.now()>=tn&&(to=wn().catch(o=>{to=null,tn=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function ql(){return J}async function $s(){var t,e;if((t=te)!=null&&t["/centre.bin"])try{await wn("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await na();return}catch(n){console.warn("Loading full terrain",n)}return wn()}function qs(){return Os??(Os=$s().catch(t=>{console.warn("Terrain unavailable",t)}))}function zt(t,e){return(Tt?Do(Tt,t,e):ft[e*Kt+t])*.1}function $t(t,e){if(!ft&&!Tt)return 0;const n=t/_,o=e/_,r=Math.floor(n),a=Math.floor(o),s=n-r,c=o-a,i=r+Ge,l=a+qn;if(J&&(i<0||l<0||i>=Kt||l>=je))return 0;const u=Math.max(0,Math.min(Kt-1,i)),h=Math.max(0,Math.min(je-1,l));if(s===0&&c===0)return zt(u,h);const f=i<0||i>=Kt-1?u:u+1,d=l<0||l>=je-1?h:h+1,p=zt(f,h),m=zt(u,d);if(s+c<=1){const w=zt(u,h);return w+(p-w)*s+(m-w)*c}const y=zt(f,d);return y+(m-y)*(1-s)+(p-y)*(1-c)}let yt;const Ul=t=>{yt!==t&&Un++,yt=t},Nl=()=>Un+Bs();function Nn(t,e,n,o,r,a){if(n===void 0&&a===void 0)throw Error("surfaceAt needs a direction or a level");const s=$t(t,e),c=ea(t,e,s);if(!yt)return c;const i=n===void 0?c:Math.max(c,yt(t,e,s,n,o,r));if(a===void 0)return i;const l=Math.max(c,yt(t,e,s,NaN,NaN,r));return Math.abs(l-a)<Math.abs(i-a)?l:i}const Us=(t,e)=>Nn(t,e,0,0),Ns=(t,e)=>Nn(t,e,NaN,NaN),Gs=(t,e)=>ea(t,e,$t(t,e)),Gl=(t,e,n,o,r)=>r>0?Ns(t,e):r<0?Gs(t,e):Nn(t,e,n,o),Hl=(t,e)=>{var n;return Ds(t,e)||!!((n=yt==null?void 0:yt.near)!=null&&n.call(yt,t,e))};function Vl(t,e,n){const o=Us(t,e);return n>0?Math.max(o,$t(t,e)+n):o+(n||0)}let oa,ra;const Hs=(t,e,n)=>Nn(t,e,oa,ra,4,n);function Zl(t,e){return oa=t,ra=e,Hs}function Kl(){if(J)return ft.slice();const t=new Int16Array(W*W);if(!ft&&!Tt)return t;for(let e=0;e<W;e++){const n=qn-et+e;if(Tt)for(let o=0;o<W;o++)t[e*W+o]=Do(Tt,Ge-et+o,n);else{const o=n*Kt+Ge-et;t.set(ft.subarray(o,o+W),e*W)}}return t}function Xl(t,e){return J&&(fe??(fe=Es(ft))),(fe==null?void 0:fe.get(t+","+e))??Qr(J?null:ft,t,e,Tt)}function Ae(t,e,n,o,r,a){return r+a<=1?t+(e-t)*r+(n-t)*a:o+(n-o)*(1-r)+(e-o)*(1-a)}function Yl(t,e,n){const o=t/_,r=e/_,a=Math.floor(o),s=Math.floor(r),c=o-a,i=r-s,l=.5/_,u=a+Ge,h=s+qn;if(!ft&&!Tt||u<0||h<0||u>=Kt-1||h>=je-1||c<=l||c>=1-l||i<=l||i>=1-l)return!1;const f=zt(u,h),d=zt(u+1,h),p=zt(u,h+1),m=zt(u+1,h+1);return n[0]=Ae(f,d,p,m,c,i),n[1]=Ae(f,d,p,m,c+l,i)-Ae(f,d,p,m,c-l,i),n[2]=Ae(f,d,p,m,c,i+l)-Ae(f,d,p,m,c,i-l),!0}const aa="https://tiles.openfreemap.org/planet/20261122_124456_pt",Ql={type:"vector",tiles:[aa+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:$e};function Vs(){const{west:t,east:e,north:n,south:o}=qr,r=[];for(let a=t;a<e;a++)for(let s=n;s<o;s++)r.push(_n(a,s));return r}function Jl(t,e){const{west:n,east:o,north:r,south:a}=qr;return t>=n&&t<o&&e>=r&&e<a}function tc(t,e){return`${aa}/${$e}/${ht+t}/${wt+e}.pbf`}const Zs=4,me=2,sa=6,ia=1.125,ze=45,or=2*Math.PI,Oo=Float32Array.from({length:ze+1},(t,e)=>sa*ia**e),la=Int32Array.from({length:ze},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Oo[e+1])))),xn=new Int32Array(ze+1);for(let t=0;t<ze;t++)xn[t+1]=xn[t]+la[t];xn[ze];const Ks=t=>{let e=Math.min(ze-1,Math.max(0,Math.floor(Math.log(t/sa)/Math.log(ia))));for(;e&&Oo[e]>t;)e--;return e};function Xs(t,e,n,o,r,a=0,s=.3){const c=r[a]-s-e,i=r[a+3]+s-e,l=r[a+2]-s-o,u=r[a+5]+s-o,h=Math.hypot(Math.max(c,-i,0),Math.max(l,-u,0))-2*me;if(h<Oo[1])return!1;const f=r[a+4]+s-n,d=f/(f>0?h:Math.hypot(Math.max(-c,i),Math.max(-l,u))+2*me),p=Ks(h),m=la[p],y=xn[p];let w,x,T,v;u<0?(w=c,x=c>0?l:u,T=i,v=i<0?l:u):l>0?(w=i,x=i<0?u:l,T=c,v=c>0?u:l):c>0?(w=T=c,x=l,v=u):(w=T=i,x=u,v=l);const S=Math.floor(Math.atan2(w,-x)/or*m)-1;let g=Math.floor(Math.atan2(T,-v)/or*m)+1;if(g<S&&(g+=m),g-S>=m)return!1;for(let M=S;M<=g;M++)if(t[y+(M+m)%m]<=d)return!1;return!0}function Ys([t,e,n],o,r=.3){const a=[0,2].map(i=>o.reduce((l,u)=>l+u[i],0)/o.length),s=o[0][1]-e;if(s<.05)return null;const c=o.map(i=>{const l=i[0]-a[0],u=i[2]-a[1],h=Math.hypot(l,u);return[i[0]+l/h*1.5*r-t,i[2]+u/h*1.5*r-n]});return c.map((i,l)=>{const u=c[(l+1)%c.length];let h=[s*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],s*(i[0]-u[0])];h[0]*(a[0]-t)+h[1]*s+h[2]*(a[1]-n)<0&&(h=h.map(d=>-d));const f=Math.hypot(...h);return h=h.map(d=>d/f),[...h,-(h[0]*t+h[1]*e+h[2]*n)]})}function Gn(t,e,n=0){for(const[o,r,a,s]of t)if(o*e[n+(o>0?3:0)]+r*e[n+(r>0?4:1)]+a*e[n+(a>0?5:2)]+s<0)return!0;return!1}const ca=(t,e)=>t.map(([n,o,r,a])=>[0,1,2,3].map(s=>n*e[4*s]+o*e[4*s+1]+r*e[4*s+2]+a*e[4*s+3])),Bt=96,eo=Bt;function Qs(t,e=5,n,o){const r=n?n.length:t.length/e,a=o??new Float32Array(Math.ceil(r/eo)*6);for(let s=0,c=0;s<r;s+=eo){let i=1/0,l=1/0,u=1/0,h=-1/0,f=-1/0,d=-1/0;for(let p=s,m=Math.min(s+eo,r);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),h=Math.max(h,t[y]),l=Math.min(l,t[y+1]),f=Math.max(f,t[y+1]),u=Math.min(u,t[y+2]),d=Math.max(d,t[y+2])}a[c++]=i-.1,a[c++]=l-.1,a[c++]=u-.1,a[c++]=h+.1,a[c++]=f+.1,a[c++]=d+.1}return a}const ee=new Pr,Dt=ee.planes.slice(),no=new $,oo=new $,rr=new $,ar=new $;let sr=!1;const I={table:null,camera:null,planes:null};let bn=null,ua=0,Mn=null,_t=null;const Mt=new dt,fa=new $,mo=(t,e,n)=>{const o=Math.max(t[e]-Mt.x,Mt.x-t[e+3],0),r=Math.max(t[e+1]-Mt.y,Mt.y-t[e+4],0),a=Math.max(t[e+2]-Mt.z,Mt.z-t[e+5],0);return o*o+r*r+a*a>n*n},Xe=(t,e)=>!(bn&&bn[ua+e/6])&&!(Mn&&Gn(Mn,t,e))&&Vn(t,e)&&!(_t&&mo(t,e,_t[e/6]));function Hn(t,e){if(!(sr&&no.equals(t.projectionMatrix)&&oo.equals(t.matrixWorldInverse)&&rr.equals(e))){no.copy(t.projectionMatrix),oo.copy(t.matrixWorldInverse),rr.copy(e),ar.multiplyMatrices(no,oo),ee.setFromProjectionMatrix(ar.multiply(e));for(const n of ee.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;sr=!0}}let Xt=6;function Vn(t,e){for(let n=0;n<Xt;n++){const o=Dt[n],r=o.normal;if(r.x*t[e+o.xCorner]+r.y*t[e+o.yCorner]+r.z*t[e+o.zCorner]+o.constant<0)return n&&(Dt[n]=Dt[0],Dt[0]=o),!1}return!0}const ge=16,nt=ge*6;function yo(t,e){const n=e??new Float32Array(Math.floor(t.length/nt)*6);for(let o=0,r=0;r<n.length;o+=nt,r+=6)for(let a=0;a<3;a++){let s=t[o+a],c=t[o+a+3];for(let i=o+a+6;i<o+nt;i+=6)s=Math.min(s,t[i]),c=Math.max(c,t[i+3]);n[r+a]=s,n[r+a+3]=c}return n}function vo(t,e,n,o){for(;n<o;)if(n%nt===0&&n+nt<=o&&!Vn(e,n/ge))n+=nt;else{if(Xe(t,n))break;n+=6}return n}function ir(t,e,n,o){for(;n>o;)if(n%nt===0&&n-nt>=o&&!Vn(e,n/ge-6))n-=nt;else{if(Xe(t,n-6))break;n-=6}return n}function ec(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),r=0,a;return{begin(s){({boxes:a}=t.clusters),Hn(s,t.matrixWorld),Xt=6;for(let c=0;c<6;c++)Dt[c]=ee.planes[c];Zn(t,a),_t=null,r=0},add(s,c){for(let i=s,l=s+c;i<l;){const u=Math.floor(i/Bt),h=Math.min(l,(u+1)*Bt);if(Xe(a,6*u)){const f=r?i-n[r-1]-o[r-1]:-1;if(f===0||f>0&&f<=3*Bt&&n[r-1]>=s)o[r-1]=h-n[r-1];else{if(r===n.length){const[d,p]=[n,o];(n=new Int32Array(2*r)).set(d),(o=new Int32Array(2*r)).set(p)}n[r]=i,o[r++]=h-i}}i=h}},first(){e.setDrawRange(r?n[0]:0,r?o[0]:0)},rest(s){if(r<2||s.missed)return;const c=s.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let l=0;for(let u=1;u<r;u++)n[u]*=i,l+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c.TRIANGLES,o,1,i===2?c.UNSIGNED_SHORT:c.UNSIGNED_INT,n,1,r-1),s.info.update(l,c.TRIANGLES,1)}}}const nc=(t,e)=>t.veilAt>=0?!!I.table&&I.table[t.veilAt+e]===1||!!I.planes&&Gn(ca(I.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function Zn(t,e){return bn=I.table&&t.veilAt>=0&&t.veilAt+e.length/6<=I.table.length?I.table:null,ua=t.veilAt,Mn=I.planes&&t.veilAt>=0?ca(I.planes,t.matrixWorld.elements):null,bn||Mn}function Js(t,e,n){if(!Zn(t,e))return!0;_t=null,Hn(I.camera,t.matrixWorld),Xt=6;for(let o=0;o<6;o++)Dt[o]=ee.planes[o];return vo(e,n,0,e.length)<e.length}const lr=new dt;function ti(t,e,n){const o=new Ct,r=new Ct,a=new $;for(let s=0;s<n.length;s+=3)o.expandByPoint(lr.fromArray(n,s));for(let s=n.length*ge;s<e.length;s+=3)o.expandByPoint(lr.fromArray(e,s));return r.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(a.equals(this.matrixWorld)||(a.copy(this.matrixWorld),r.copy(o).applyMatrix4(a)),s.intersectsBox(r)&&(!(I.table||I.planes)||Js(this,e,n))):!1},o}function oc(t,e,n,o=!1){const r=t.geometry,a=yo(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?ti(t,e,a):null,c=288,i=18,l=1+Math.floor(e.length/((o?i:c)+6)),u=l+(o?9:0);let h=new Int32Array(u),f=new Int32Array(u),d,p,m,y,w,x;function T(v,S){for(;y&&w<y.length;){const g=y[w],M=g[1],b=M+g[2];if(M>=S)break;if(M>v&&(h[m]=v*x,f[m++]=M-v),b>=S)return;v=Math.max(v,b),w++}S>v&&(h[m]=v*x,f[m++]=S-v)}return t.onBeforeRender=function(v,S,g,M,b,L){var oe;n==null||n(v,S,g),m=0,p=r.drawRange.count;const A=Math.min(p,((oe=r.index)==null?void 0:oe.count)??r.attributes.position.count);if(!A)return;Hn(g,this.matrixWorld),Xt=0;for(let U=0;U<6;U++){const Nt=ee.planes[U],xt=Nt.normal;s&&xt.x*(xt.x>0?s.min.x:s.max.x)+xt.y*(xt.y>0?s.min.y:s.max.y)+xt.z*(xt.z>0?s.min.z:s.max.z)+Nt.constant>=0||(Dt[Xt++]=Nt)}y=r.userData.hidden,_t=g.isPerspectiveCamera&&this.reaches||null,_t&&Mt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(fa.copy(this.matrixWorld).invert());const C=Zn(this,e)||Xt||_t;if(!C&&!(y!=null&&y.length)){r.setDrawRange(0,A);return}const R=C?vo(e,a,0,e.length):0;if(R===e.length){r.setDrawRange(0,0);return}const F=C?ir(e,a,e.length,R+6):e.length;let B=R/6*Bt;const K=Math.min(A,F/6*Bt);if(w=0,y!=null&&y.length&&l+y.length>h.length){const U=l+Math.max(8,y.length*2);h=new Int32Array(U),f=new Int32Array(U)}const qt=(b==null?void 0:b.transparent)&&b.side===En&&!b.forceSinglePass;d=o&&r.index&&!L&&!(b!=null&&b.wireframe)&&!qt&&v.extensions.get("WEBGL_multi_draw");const Je=g.userData.riding||g.position.y>=500,Ut=d?Je?84:i:c;x=d?r.index.array.BYTES_PER_ELEMENT:1;for(let U=R+Ut;U<F-6&&C;U+=Ut){if(Xe(e,U))continue;const Nt=vo(e,a,U+6,F),xt=ir(e,a,U,R);U=Nt,!(Nt-xt<Ut)&&(T(B,Math.min(K,xt/6*Bt)),B=Nt/6*Bt)}T(B,K),r.setDrawRange(m?h[0]/x:0,m?f[0]:0)},t.onAfterRender=function(v,S,g,M,b,L){try{if(m<2||v.missed)return;if(d){const A=v.getContext(),C=r.index.array.BYTES_PER_ELEMENT===2?A.UNSIGNED_SHORT:A.UNSIGNED_INT;d.multiDrawElementsWEBGL(A.TRIANGLES,f,1,C,h,1,m-1);let R=0;for(let F=1;F<m;F++)R+=f[F];v.info.update(R,A.TRIANGLES,1);return}for(let A=1;A<m;A++)r.setDrawRange(h[A],f[A]),v.renderBufferDirect(g,S,r,b,this,L)}finally{r.setDrawRange(0,p)}},()=>{const v=r.attributes.position;Qs(v.array,3,r.index.array,e),yo(e,a),t.clusters.refits++}}const ei=(t,e,{elements:n})=>I.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function rc(t,e,n,o=1/0,r=!1,a=typeof o=="function"?o:null){const s=[],c=typeof e=="number"?null:e;let i,l;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,h,f){n==null||n(u,h,f),i=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,p=this.geometry,m=this.isPoints?p.drawRange.start:0,y=m+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-m):this.isInstancedMesh?this.count:p.instanceCount);if(!i||!(p.index??p.attributes.position)||(c?c[d.length/6]:d.length/6*e)<y)return;Hn(f,this.matrixWorld),Xt=6;for(let v=0;v<6;v++)Dt[v]=ee.planes[v];Zn(this,d),_t=null,s.length=0;const w=o<1/0,x=I.hides&&(!this.frustumCulled||this.userData.goesBelow);(a||w)&&Mt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(fa.copy(this.matrixWorld).invert());const T=r?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let v=c?0:m/e*6;v<d.length;v+=6){const S=c?c[v/6]:v/6*e;if(S>=y)break;if(v%nt===0&&v+nt<=d.length&&(w&&mo(l,v/ge,o)||!Vn(l,v/ge))){v+=nt-6;continue}let g=c?c[v/6+1]-S:e;if(a){const b=a(v/6,Mt);g=c?Math.min(g,b):b?g:0}if(!g||w&&mo(d,v,o)||!Xe(d,v)||x&&ei(d,v,this.matrixWorld))continue;const M=s.length-2;M>=0&&S-s[M]-s[M+1]<=T?s[M+1]=S+g-s[M]:s.push(S,g)}i.next(s)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},l=yo(u)}}const cr=new Ct,ni=new Ct,Te=new Ct,ur=new $;function ac(t,e,n=.1){const{geometry:o,count:r}=t,a=new Float32Array(Math.ceil(r/e)*6);o.boundingBox||o.computeBoundingBox(),cr.copy(o.boundingBox);for(let s=0,c=0;s<r;s+=e,c+=6){Te.makeEmpty();for(let i=s;i<Math.min(r,s+e);i++)t.getMatrixAt(i,ur),Te.union(ni.copy(cr).applyMatrix4(ur));Te.expandByScalar(n),Te.min.toArray(a,c),Te.max.toArray(a,c+3)}return a}const H=new Ct,ro=new Ct;function ha(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(H);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(H);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),ro.copy(e.boundingBox).expandByScalar(1),ro.isEmpty()||H.intersect(ro)),H}const oi=2;function sc(t,e=new Ct){return t==null||t.traverse(n=>{var r;if(!n.isMesh||!(n.layers.mask&oi))return;n.updateWorldMatrix(!0,!1);const o=(r=n.clusters)==null?void 0:r.boxes;if(o!=null&&o.length){H.makeEmpty();for(let a=0;a<o.length;a+=6)H.min.set(Math.min(H.min.x,o[a]),Math.min(H.min.y,o[a+1]),Math.min(H.min.z,o[a+2])),H.max.set(Math.max(H.max.x,o[a+3]),Math.max(H.max.y,o[a+4]),Math.max(H.max.z,o[a+5]))}else ha(n);H.isEmpty()||e.union(H.applyMatrix4(n.matrixWorld))}),e}const da=.6,pa=60,Le=new Ct,kt=new dt,vt=new Map,Ie=new Set,ao=[],ri=new Set,Ee={edge:null,below:null};let bt=null;function ma(t){var n;const e=Be&&((n=Ee.edge)==null?void 0:n.call(Ee,t));return e?(((bt==null?void 0:bt.x)!==t.x||bt.y!==t.y||bt.z!==t.z)&&(bt={x:t.x,y:t.y,z:t.z,planes:Ys([t.x,t.y,t.z],e)}),bt.planes&&bt):bt=null}const ye=new Set,so=new Pr,ai=new $;let tt,ya,_o=0,we=0,zn=0,go=0,wo=!1,fr=-1,kn=-1/0,en="",he=[],it=[],va=!0,Be=!1,de,hr=0,Sn=60,ga=0;const si=16,se=[0,0,0,0,0],cn=[0,0,0,0,0],An=(t,e)=>{const[n,o,r,a,s]=se,[c,i,l,u,h]=cn,f=r+l*t,d=Math.max(0,a+u*t);return e.set(n+c*t+Math.sin(f)*d,s+Math.max(0,h*t),o+i*t+Math.cos(f)*d)},dr=4;function ii(t,e,n){const o=n-hr;if(!o)return;const r=t.x-e.x,a=t.z-e.z,s=Math.hypot(r,a),c=s>.5?[e.x,e.z,Math.atan2(r,a),s,t.y]:[t.x,t.z,se[2],0,t.y],i=o>0&&o<200&&An(0,kt).distanceTo(t)<dr&&Math.hypot(e.x-se[0],e.z-se[1])<2*dr;for(let l=0;l<5;l++){let u=c[l]-se[l];l===2&&(u-=2*Math.PI*Math.round(u/(2*Math.PI))),cn[l]=i?cn[l]+(u/o-cn[l])*.5:0,se[l]=c[l]}hr=n}async function ic(){const t=await $n("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=Vs();if(e.byteLength!==n.length*(P/Zs)**2)throw Error("solids.bin belongs to other tiles");ya=new Set(n),tt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-Cs6-HgOT.js",import.meta.url),{type:"module"});const o=n.map(r=>{const[a,s]=ks(r);return{key:r,column:a,row:s}});tt.postMessage({solids:e,tiles:o},[e]),tt.onmessage=({data:r})=>{if(wo=!1,Sn+=(Math.min(500,Math.max(0,performance.now()-ga))-Sn)*.3,r.epoch!==_o||r.turn<go)return void(de=r.slopes);r.meshes=[];for(const[a,s]of vt)s.first<r.hidden.length&&r.hidden[s.first]&&!a.children.length&&r.meshes.push(a);if(it=[r,...it],it.length>si){const{x:a,z:s}=An(0,kt),c=l=>Math.hypot(l.x-a,l.z-s),i=it.reduce((l,u)=>c(u)>c(l)?u:l);it.splice(it.indexOf(i),1),de=i.slopes}},tt.onerror=()=>{tt=void 0,it=[]}}const wa={hidden:0,late:0,unready:0};globalThis.hslStart&&(globalThis.hslStart.houses=wa);const xa=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function li(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,r=new Float32Array((o+1)*6),a=ha(t).applyMatrix4(n);if(a.min.toArray(r,0),a.max.toArray(r,3),!r.every(Number.isFinite))return 0;const s=n.elements;if(s[0]===1&&s[5]===1&&s[10]===1&&!s[1]&&!s[2]&&!s[4])for(let l=0;l<o*6;l++)r[l+6]=e.boxes[l]+s[12+l%3];else for(let l=0;l<o;l++)Le.min.fromArray(e.boxes,l*6),Le.max.fromArray(e.boxes,l*6+3),Le.applyMatrix4(n),Le.min.toArray(r,l*6+6),Le.max.toArray(r,l*6+9);const c={first:we,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:r.slice(0,6),pose:new $().copy(n),seen:kn};return we+=o+1,vt.set(t,c),ye.add(t),he.push({first:c.first,boxes:r}),o+1}function ci(){let t=0;for(const e of Ie)if(Ie.delete(e),vt.has(e)||(t+=li(e)),t>3e3)break}function xo(t,e){vt.delete(t),zn+=e.size,ye.delete(t),t.veilAt=-1}function ui(t,e){kn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const r=vt.get(o);if(r){if(r.seen=e,xa(r,o)||(xo(o,r),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Ie.add(o)};t.traverse(n);for(const o of ri)n(o);for(const[o,r]of vt)r.seen!==e&&xo(o,r);for(const o of Ie)o.veilAsked!==e&&Ie.delete(o);zn>2e4&&zn>we/2&&fi()}function fi(){for(const[t,e]of vt)xo(t,e);_o++,we=zn=0,he=[],it=[]}const nn=new dt,ae=new dt,hi=({x:t,z:e,top:n,hidden:o},r,a)=>o.length>=we&&Math.hypot(r.x-t,r.z-e)<=a&&n>=r.y&&n<r.y+3*da;function di(t){const e=(n,o=.9*me)=>it.some(r=>hi(r,n,o));for(let n=Sn;n<=Sn+400;n+=8)if(!e(An(n,nn))){kt.copy(nn);for(let o=n+4;o<n+400&&(An(o,ae),!(Math.hypot(ae.x-nn.x,ae.z-nn.z)>.8*me));o+=4)kt.set(ae.x,Math.max(kt.y,ae.y),ae.z);return!0}return kt.copy(t),!e(t,.35*me)}function lc(t,e,n,o,r,a=t){if(!tt)return;ii(t,a,r);const s=[...o].filter(f=>ya.has(f)),c=s.join(),i=c!==en;if(i&&en&&!en.split(",").every(f=>s.includes(f))&&(it=[],go++),wo||t.y>pa||((fr!==n||r-kn>2e3)&&r-kn>300&&(fr=n,ui(e,r)),ci(),!di(t)&&!i&&!he.length))return;const{x:l,z:u}=kt,h=kt.y+da;wo=!0,ga=r,tt.postMessage({epoch:_o,turn:go,x:l,top:h,z:u,things:he,standing:i?s:void 0,back:de},[...he.map(({boxes:f})=>f.buffer),...de?[de.buffer]:[]]),de=void 0,en=c,he=[]}const bo=[];function pi(t){var e;so.setFromProjectionMatrix(ai.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of ye)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,so))??so.intersectsObject(n))&&bo.push(n)}const mi=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=me&&o.y<=e;function ba(t){let e;for(const n of it)if(mi(n,t)&&(e??(e=n),n.hidden.length>=we)){e=n;break}return e}const X=new Float64Array(6);function yi(t){const e=tt&&ma(t);if(e){const r=(a,s,c,i,l,u=l)=>Ee.below(a,s,c)?!1:(X[0]=a-l,X[1]=c,X[2]=s-u,X[3]=a+l,X[4]=i,X[5]=s+u,Gn(e.planes,X));return r.table=e,r}const n=tt&&va&&Be&&ba(t);if(!n||t.y<$t(t.x,t.z))return;const o=(r,a,s,c,i,l=i)=>(X[0]=r-i,X[1]=s,X[2]=a-l,X[3]=r+i,X[4]=c,X[5]=a+l,Xs(n.slopes,n.x,n.top,n.z,X));return o.table=n,o}function vi(t,e,n){var c,i;Be=!((c=t.absent)!=null&&c.call(t));const o=kt.setFromMatrixPosition(e.matrixWorld),r=tt&&ma(o),a=!r&&tt&&va&&Be&&ba(o),s=o.y<$t(o.x,o.z);if(!r&&tt&&!s&&o.y<=pa&&wa[a?"hidden":Be?"late":"unready"]++,!r&&(!a||s))return n();for(const l of r?vt.keys():a.meshes){const u=vt.get(l);r&&(l.children.length||!Gn(r.planes,u.box)||Ee.below((u.box[0]+u.box[3])/2,(u.box[2]+u.box[5])/2,u.box[1]))||!r&&(!u||a.hidden[u.first]!==1||l.children.length)||!l.visible||!u||ye.has(l)||!xa(u,l)||((i=t.knows)==null?void 0:i.call(t,l))===!1||(l.visible=!1,ao.push(l))}ye.size&&pi(e),I.table=r?null:a.hidden,I.planes=r?r.planes:null,I.camera=e,I.hides=yi(o);try{return n()}finally{for(I.table=I.planes=I.hides=null;ao.length;)ao.pop().visible=!0;for(const l of bo)ye.delete(l)&&(l.veilAt=vt.get(l).first+1);bo.length=0}}const io=8,gi=256,wi=4,Ma=t=>t.elements??(ArrayBuffer.isView(t)?t:null);function Tn(t){if(t===null||typeof t!="object")return t;if(t.isTexture)return{texture:t,version:t.version};const e=Ma(t);return e?e.slice():Array.isArray(t)?t.map(Tn):t.toArray?t.toArray([]):Object.fromEntries(Object.entries(t).map(([n,o])=>[n,Tn(o)]))}const pr=[];function Mo(t,e){if(e===null||typeof e!="object")return Object.is(t,e);if(t===null||typeof t!="object")return!1;if(e.isTexture)return t.texture===e&&t.version===e.version;let n=Ma(e);if(!n&&!Array.isArray(e)&&e.toArray&&(pr.length=0,n=e.toArray(pr)),n)return $o(t,n);if(Array.isArray(e))return t.length===e.length&&e.every((o,r)=>Mo(t[r],o));for(const o in e)if(!Mo(t[o],e[o]))return!1;return!0}function $o(t,e){if(t===e)return!0;if(!t||!e||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function za(t,e){var r,a,s;if(e.length=0,e.push(t.visible,t.children.length),!t.visible)return e;if(t.matrixAutoUpdate){const{position:c,quaternion:i,scale:l}=t;e.push(c.x,c.y,c.z,i.x,i.y,i.z,i.w,l.x,l.y,l.z)}const{geometry:n,material:o}=t;if(!n)return e;Object.hasOwn(t,"onBeforeRender")||e.push(n.drawRange.start,n.drawRange.count),e.push(n,t.veilAt,n.instanceCount,t.count,(r=n.index)==null?void 0:r.version,(a=t.instanceMatrix)==null?void 0:a.version,(s=t.instanceColor)==null?void 0:s.version);for(const c in n.attributes){const i=n.attributes[c];e.push(i,(i.data??i).version)}if(Array.isArray(o))for(const c of o)e.push(c,c.version,c.visible,c.opacity);else e.push(o,o.version,o.visible,o.opacity);return e}function xi(t){const e=[];return(function n(o){if(e.push([o,za(o,[])]),o.visible)for(const r of o.children)n(r)})(t),e}const Kn=({at:t,step:e,of:n,most:o,three:r})=>[4*t,4*(t+e*(o-1)+(r?11:n))];function mr(t,e,n,o){const r=[],a=new Map,{skipped:s}=e,c=Object.hasOwn(t,"renderBufferDirect"),{renderBufferDirect:i}=t;t.renderBufferDirect=function(f,d,p,m,y,w){const x=r.length;i.call(t,f,d,p,m,y,w);const{uniforms:T,uniformsList:v,currentProgram:S}=t.properties.get(m);for(let g=x;g<r.length;g++)Object.assign(r[g],{uniforms:T,uniformsList:v,object:y,program:S})},e.tape=r;try{o()}finally{e.tape=null,c?t.renderBufferDirect=i:delete t.renderBufferDirect}if(!r.length||r.mixed||e.skipped!==s)return null;for(let f=0;f<r.length;f++){const d=r[f],p=r[f-1];if(!d.uniformsList&&(p==null?void 0:p.p)===d.p&&Object.assign(d,{uniforms:p.uniforms,uniformsList:p.uniformsList,object:p.object,program:p.program}),!d.uniformsList)return null;a.has(d.uniformsList)||a.set(d.uniformsList,{uniforms:d.uniforms,p:d.p,entries:[]}),a.get(d.uniformsList).entries.push(d)}const l=new Map;for(const[f,{uniforms:d,p,entries:m}]of a)for(const y of f){const w=d[y.id];if(!w)continue;let x=l.get(w);if(x||l.set(w,x={uniform:w,was:Tn(w.value),uses:[],own:!1}),y.seq||y.addr.sampler){x.uses.push(null);continue}const[T,v]=Kn(y.addr),S=m[0].raw;for(const{raw:g}of m)for(let M=T;M<v;M++)g[M]!==S[M]&&(x.own=!0);x.uses.push({setter:y,p,entries:m,from:T,to:v})}const u=xi(n),h=u.map(([f])=>f).filter(f=>f.userData.tick).map(f=>({object:f,at:f.matrixWorld.clone(),entries:r.filter(d=>d.object===f)}));return Object.assign(r,{shared:[...l.values()].filter(f=>!f.own),nodes:u,ticking:h,table:I.table,planes:I.planes})}const lo=new $,bi=new Ja;function Mi({object:t,p:e,program:n,raw:o},r,a){const{map:s}=n.getUniforms();lo.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);for(const[c,i]of[["modelViewMatrix",lo],["normalMatrix",bi.getNormalMatrix(lo)],["modelMatrix",t.matrixWorld]])if(s[c]){s[c].setValue(r,i);const[l,u]=Kn(s[c].addr);o.set(e.raw.subarray(l,u),l)}}const zi=[],ki=({held:t})=>{for(const[e,n]of t??[])if(e.gpu!==n)return"card"};function Si(t,e,n){if(t.table!==I.table||t.planes!==I.planes)return"hidden";for(const[o,r]of t.nodes)if(o.isLOD&&o.autoUpdate&&o.update(n),!$o(r,za(o,zi)))return"object";for(const o of t.ticking)if(o.object.userData.tick(),!o.at.equals(o.object.matrixWorld)){o.at.copy(o.object.matrixWorld);for(const r of o.entries)Mi(r,e,n)}for(const o of t.shared){const{value:r}=o.uniform;if(!Mo(o.was,r)){if(o.uses.includes(null))return"picture";o.was=Tn(r);for(const{setter:a,p:s,entries:c,from:i,to:l}of o.uses){a.setValue(e,r);const u=s.raw.subarray(i,l);for(const{raw:h}of c)h.set(u,i)}}}}const Ai=({program:t},e)=>{var n;return(n=t==null?void 0:t.getUniforms().seq.find(({addr:o})=>{if(!o||o.sampler)return!1;const[r,a]=Kn(o);return e>=r&&e<a}))==null?void 0:n.id};function Ti(t,e){if(t.length!==e.length)return[`${t.length} draws, now ${e.length}`];const n=new Set;return t.forEach(({d:o,raw:r},a)=>{var c,i,l,u;const s=e[a];for(const h of["pipeline","group","index","instances"])o[h]!==s.d[h]&&n.add(h);for(const h of["buffers","ranges","some"])$o(o[h],s.d[h])||n.add(h);for(let h=0;h<r.length;h++)r[h]!==s.raw[h]&&n.add(((c=s.uniformsList.find(({addr:f})=>{if(!f||f.sampler)return!1;const[d,p]=Kn(f);return h>=d&&h<p}))==null?void 0:c.id)??`${Ai(s,h)} of ${((i=s.object)==null?void 0:i.name)||((u=(l=s.object)==null?void 0:l.parent)==null?void 0:u.name)||"an object"}`)}),[...n]}function Li(t,e,n,o=t.getContext()){let r=null,a=0,s=0,c=io,i=!1;const l=new Bn(new Ro,n);return l.geometry.setDrawRange(0,-1),l.frustumCulled=!1,l.onBeforeRender=()=>{i=o.replay(r)},{draw(u,h){var d;const f=()=>t.render(e,u);if(!o.replay)return f();if(!h)return r=null,s=0,c=io,f();if(s>0)return s--,f();if(r){const p=ki(r)??Si(r,o,u);if(!p&&!o.checkKept&&(i=!1,t.render(l,u),i)){a++;return}if(!p&&o.checkKept){const m=mr(t,o,e,f);return o.checkKept(m?Ti(r,m):["no list"],r)}if((d=o.checkKept)==null||d.call(o,[],null,p),a<wi?(s=c,c=Math.min(gi,2*c)):c=io,r=null,s)return f()}r=mr(t,o,e,f),a=0}}}const yr=new WeakSet;let vr=-1/0;async function Ci(t,e,n=4e3){const o=performance.now()+n;for(let r;(r=performance.now())<o&&t.info.programs.includes(e);){if(yr.has(e))return!0;r-vr>6&&e.isReady()&&(vr=r,e.getUniforms()&&yr.add(e)),await new Promise(requestAnimationFrame)}return!1}async function Ln(t,e,n,o){const r=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(r)}await Promise.all(e.map(({material:u})=>Ci(t,t.properties.get(u).currentProgram)));const a=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),c=o?o.scissor.clone():t.getScissor(new pn),i=(u,h,f,d,p)=>{o?(o.scissorTest=u,o.scissor.set(h,f,d,p)):(t.setScissorTest(u),t.setScissor(h,f,d,p))},l=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...c),t.autoClear=a,t.setRenderTarget(l)}await t.getContext().whole()}class Pi extends ts{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Ve=new Pi;let Cn=0;function Ye(){Cn++}const cc=()=>Cn;Ve.addEventListener("childadded",Ye);Ve.addEventListener("childremoved",Ye);const Ri=24;function Fi(){return Rt.value?18:34}const pt=new dt;function ji(t,e,n,o,r){const a=t.matrixWorld.elements,s=t.projectionMatrix.elements,c=1/s[0],i=1/s[5],l=Math.abs(a[9])+Math.abs(a[1])*c+Math.abs(a[5])*i;pt.subVectors(t.position,e);const u=Math.abs(pt.x*a[0]+pt.y*a[1]+pt.z*a[2]),h=Math.abs(pt.x*a[4]+pt.y*a[5]+pt.z*a[6]),f=Math.abs(pt.x*a[8]+pt.y*a[9]+pt.z*a[10]),d=(t.position.y-150)/l-f;return Math.max(n*(u/c+f),o*(h/i+f))<2*(r-2)*d}function Ii(){}function Ei({child:t}){t.updateMatrixWorld(!0),Ye()}function uc(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Ii,t.addEventListener("childadded",Ei),t.addEventListener("childremoved",Ye)}let z;function gr(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Et:mn,t.blendDstAlpha=e?mn:Et}const wr=new Fo,Bi=t=>t.sceneSamples?.75:0;function ka(){const t=new jo(1,1,{depthTexture:new Rr(1,1,es),minFilter:Pt,magFilter:Pt}),e=new Ro;e.setAttribute("position",new Fr([-1,-1,0,3,-1,0,-1,3,0],3));const n=new Bn(e,new Dn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new _e},border:{value:0},cubic:{value:!1},toOld:{value:new $},toNew:{value:new $},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:ns,alphaToCoverage:!0,blending:jr,blendSrc:Et,blendDst:mn,blendSrcAlpha:mn,blendDstAlpha:Et}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new $,view:new $,stamp:-1/0,lens:new os,eye:new dt,orientation:new Ir,previous:new $,current:new $,remaining:0}}async function fc(t,e,n,o){z||(z=ka(),e.add(z.copy)),o!==null&&await Ln(t,[z.copy],n,z.target),o!==void 0&&await Ln(t,[z.copy],n,o)}function hc(t){z!=null&&z.borrowed&&z.full===t&&(z.version=-1)}function xr(t,e,n,o,r,a=!1){const{copy:s,target:c}=z,{uniforms:i}=s.material;try{t.setRenderTarget(o||c);const l=t.getClearAlpha();t.getClearColor(wr),t.setClearColor(0,i.ground.value=Bi(t));try{vi(t,n,()=>(z.kept??(z.kept=Li(t,Ve,s.material))).draw(n,a))}finally{t.setClearColor(wr,l)}o&&!r&&(t.setRenderTarget(c),i.image.value=o.texture,i.depths.value=o.depthTexture,s.visible=!0,gr(s.material,!0),t.render(s,e))}catch(l){throw z.version=-1,l}finally{t.setRenderTarget(o),s.visible=!1,gr(s.material,!1),i.image.value=c.texture,i.depths.value=c.depthTexture,s.material.uniformsNeedUpdate=!0}}function dc(t,e,n,o,r=null,a=!1,s=490,{width:c,height:i,part:l,renew:u}=t.domElement){var C;z||(z=ka(),e.add(z.copy));const{copy:h,target:f,projection:d,view:p}=z,m=h.material.uniforms,y=!!r&&a,w=r?a?Fi():0:Rt.value?0:Ri,x=c+2*w,T=i+2*w,v=r?c:x,S=r?i:T,g=z.full===r&&z.day===Rt.value&&z.sky===Jt()&&z.version===Cn&&z.border===w&&f.width===v&&f.height===S&&d.equals(n.projectionMatrix)&&o>=z.stamp,M=g&&p.equals(n.matrixWorldInverse),b=w?z.lens:n;if(w&&!M){b.copy(n,!1);const R=b.projectionMatrix.elements;R[0]*=c/x,R[5]*=i/T,R[8]*=c/x,R[9]*=i/T,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),z.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const L=a&&n.position.y>=500&&!((C=n.view)!=null&&C.enabled)&&(!!r||!Rt.value),A=L&&g&&!M&&z.remaining>0&&o-z.stamp<37&&Math.abs(z.orientation.dot(n.quaternion))>.99999999&&z.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(r?2*(w-2):40)*(n.position.y-150)&&ji(n,z.eye,c,i,w);m.fresh.value=!A,m.border.value=w,m.cubic.value=y&&Rt.value,A?(z.remaining--,m.toOld.value.multiplyMatrices(z.previous,z.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):M&&l&&r&&!w&&o-z.stamp<s?(u(l,n,z.lens,[r,f],c,i,()=>xr(t,n,z.lens,r,!1)),t.setRenderTarget(r)):(!M||o-z.stamp>=s)&&(z.borrowed=y,z.border=w,f.setSize(v,S),m.inverseSize.value.set(1/x,1/T),z.remaining=L?2:0,z.eye.copy(n.position),z.orientation.copy(n.quaternion),z.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),z.full=r,z.day=Rt.value,z.sky=Jt(),z.stamp=o,z.version=Cn,d.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),xr(t,n,b,r,y,M)),y&&(t.setRenderTarget(f),m.image.value=r.texture,m.depths.value=r.depthTexture,h.material.uniformsNeedUpdate=!0),Ve.visible=!1,h.visible=!0;try{return t.render(e,n),y?f:r}finally{Ve.visible=!0,h.visible=!1}}const Sa=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,stationGlass:.175,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),pc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),mc=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Aa=19,yc=t=>t===Aa?1.42:2.11,Ta=3,La={value:[0,1,0]},Xn=new Er(1,1);Xn.deleteAttribute("uv");Xn.deleteAttribute("normal");const Ca=new Dn({uniforms:{season:qa,crownRay:La},depthTest:!1,depthWrite:!1,transparent:!0,side:En,forceSinglePass:!0,blending:jr,blendSrc:Et,blendDst:Et,blendSrcAlpha:Et,blendDstAlpha:Et,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Aa}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Di(){const t=new Br(Xn,Ca,1);return t.renderOrder=Sa.crownShade,t.setColorAt(0,new Fo),t.frustumCulled=!1,t}function vc(t){const e=new Br(Xn,Ca,0);return e.renderOrder=Sa.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(Ta),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let Z=Oe[0],Pn=2048,jt=512;const ot=new Dr(-1,1,-1,1,1,600);ot.layers.set(1);ot.up.set(0,0,-1);const Gt=ot.clone();Gt.layers.set(Ta);const qo=new Wr({side:En});qo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Ce=t=>new jo(Pn,Pn,{format:Wn,type:Or,minFilter:Pt,magFilter:Pt,depthBuffer:!1,...t}),Pa=new Ro;Pa.setAttribute("position",new Fr([-1,-1,0,3,-1,0,-1,3,0],3));const Wi="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Uo(t,e){const n=new Bn(Pa,new Dn({vertexShader:Wi,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const St=65,ne=new yn(new Uint16Array(St*St),St,St,Wn,Or);ne.minFilter=ne.magFilter=Pt;const Y={shade:{value:null},leap:{value:new dt},metre:{value:1/Z}},Yt={ray:ct.sunRay.value,power:[0,0,0],air:[0,0,0]},No=Uo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:Y.shade,leap:Y.leap}),Ra=t=>Uo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:Y.shade,metre:Y.metre}),Go=Ra("min"),Ho=Ra("max"),xe=new rs,Vo=Uo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:Y.shade}),Fa=Di();var Lr;const Zo=!Cr("bounce")&&(!In()||!!((Lr=globalThis.location)!=null&&Lr.search.includes("bounce")));let k,ja,Ia,De=!0,zo=0,ko,O=0,V=0,j,un=-1,ie,Re;const Lt=4,be=2**(Lt*Lt)-1;let ve=be,co=0;function Oi(t){if(!t||!j)return be;const e=o=>Math.max(0,Math.min(Lt-1,Math.floor(o/j.size*Lt)));let n=0;for(let o=e(t.min.z-j.z);o<=e(t.max.z-j.z);o++)for(let r=e(t.min.x-j.x);r<=e(t.max.x-j.x);r++)n|=1<<o*Lt+r;return n}function br(){O===1&&(De=!0,ve=be),O=V=0}function Ea(t){t&&j&&(t.max.x<j.x||t.min.x>j.x+j.size||t.max.z<j.z||t.min.z>j.z+j.size)||(ve|=Oi(t),De=!0,zo=performance.now(),ko??(ko=zo))}const _i=5e3;let Rn=1/0;function $i(){var a;Rn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:r}=k;for(const s of[t,...e])s.dispose();if(ve=be,(a=r[1])==null||a.dispose(),r[1]=null,!mt.cityFrame.value.w&&!Zo)for(const s of[n,o])s.dispose()}function Ba(t){In()&&(Pn=1024,jt=256);const e=Promise.all([Yn(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),Yn(()=>import("./city-gather-COsVlCLz.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:r,gatherWGSL:a}])=>{const s=n(t);return Object.assign(k,{work:s,gatherNumbers:r,gather:s.kernel({name:"city light",code:a(St)}),atlas:()=>s.texture(o,jt*dn,jt*sn/dn*1.5)}),k.gather.built}).catch(console.warn);k={city:Ce({depthBuffer:!0,minFilter:Jo,magFilter:Jo}),shades:[Ce(),Ce()],houses:Ce(),shown:Ce({format:_r}),glow:[null,null],gather:null},ja=Ln(t,[No,Go,Ho],xe,k.shades[0]).then(()=>e).then(()=>Ln(t,[Vo,Fa],xe,k.shown)).then(()=>{var n;Ia=!!((n=k.gather)!=null&&n.ready),Rn=performance.now()}),Zo&&Yn(async()=>{const{bounce:n}=await import("./bounce-light-AMRg8X6u.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{Ua.bounce=(o,r,a,s,c)=>n(o,r,a,s,c,Ui(),$t(r.position.x,r.position.z))}).catch(console.warn)}function gc(t){return k||Ba(t),{linked:ja,camera:xe,casters:{material:qo,camera:ot,target:k.city},draws:[[No,k.houses],[Go,k.houses],[Ho,k.houses],[Vo,k.shown],[Fa,k.shown]]}}let At,at,pe;const uo=(t,e)=>t.every((n,o)=>n===e[o]);function wc(t,e=2500){return at==null||at(),At=t,new Promise(n=>{const o=setTimeout(()=>at==null?void 0:at(),e);at=()=>{clearTimeout(o),At=at=void 0,n()}})}const qi=()=>pe&&ct.dayMix.value===1&&uo(pe.ray,ct.sunRay.value)&&uo(pe.sun,ct.sunPower.value)&&uo(pe.air,ct.skyPower.value),Ui=()=>(k==null?void 0:k.frame)&&O!==1&&{city:k.houses.texture,ground:ne,shade:mt.cityFrame.value.w?mt.cityShade.value:k.houses.texture,frame:k.frame,...Yt};function Ni(t,e=Z){const n=t%Lt,o=Math.floor(t/Lt),r=e/Lt,a=n*r-e/2,s=e/2-o*r;return{column:n,row:o,left:a,right:a+r,bottom:s,top:s-r}}function Gi(t,e){const n=Math.floor($t(t,e)/5)*5-5;j={x:t-Z/2,z:e-Z/2,size:Z,base:Math.max(-4,Math.min(n,0))};for(let o=0,r=0;o<St;o++)for(let a=0;a<St;a++,r++)ne.image.data[r]=as.toHalfFloat($t(j.x+a*Z/(St-1),j.z+o*Z/(St-1)));ne.needsUpdate=!0,ot.position.set(t,400,e),ot.lookAt(t,0,e),ot.updateMatrixWorld(),Y.metre.value=1/Z}function Hi(t,e,n){const{column:o,row:r,left:a,right:s,bottom:c,top:i}=Ni(n),l=Pn/Lt;Object.assign(ot,{left:a,right:s,bottom:c,top:i}),ot.updateProjectionMatrix();const{overrideMaterial:u,background:h}=e,f=t.getClearColor(new Fo),d=t.getClearAlpha();e.overrideMaterial=qo,e.background=null,t.setClearColor(0,1),k.city.viewport.set(o*l,r*l,l,l),k.city.scissor.copy(k.city.viewport),k.city.scissorTest=!0,t.setRenderTarget(k.city);try{t.render(e,ot)}finally{t.setClearColor(f,d),Object.assign(e,{overrideMaterial:u,background:h})}}function Vi(t){for(const[e,n,o]of[[Go,k.city,k.shades[0]],[Ho,k.shades[0],k.houses]]){const r=Y.shade.value;Y.shade.value=n.texture,t.setRenderTarget(o),t.render(e,xe),Y.shade.value=r}k.frame={...j}}function Zi(){un=At?-1:Jt(),pe=At;const{ray:t,sun:e,air:n}=At??{ray:ct.sunRay.value,sun:ct.sunPower.value,air:ct.skyPower.value};Yt.ray=[...t],Yt.power=Array.from(e,o=>t[1]>0?.5*o:0),Yt.air=Array.from(n,o=>.34*o)}function Ki(t){const[e,n,o]=Yt.ray,r=Math.max(.001,Math.hypot(e,o)),a=Math.max(.02,n)/r,s=j.size/Oe[0],c=Math.min(11,Math.ceil(Math.log2(90/a/s)));let i=V?Y.shade.value:k.houses.texture;const[l,u]=k.shades;for(const h=Math.min(c,V+2);V<h;V++){const f=V,d=c-1-f&1?l:u,p=s*2**f;Y.shade.value=i,Y.leap.value.set(e/r*p/j.size,o/r*p/j.size,p*a),t.setRenderTarget(d),t.render(No,xe),i=d.texture}return Y.shade.value=i,V<c?!1:(V=0,!0)}function Xi(t,e){const{autoClear:n}=t,{background:o}=e,{size:r}=j;Object.assign(Gt,{left:-r/2,right:r/2,bottom:r/2,top:-r/2}),Gt.position.copy(ot.position),Gt.quaternion.copy(ot.quaternion),Gt.updateMatrixWorld(),Gt.updateProjectionMatrix(),La.value=Yt.ray,t.setRenderTarget(k.shown),t.render(Vo,xe),t.autoClear=!1,e.background=null;try{t.render(e,Gt)}finally{t.autoClear=n,e.background=o}}function fn(t){const e=[900,2e3];let n=Oe.indexOf(Z);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return Oe[n]}function Mr(t,e,n){const o=t-e,r=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+r)/n*4)*n/4}let So=!1;function xc(t,e,n,o,r,a,s,c=0){O?Rn=performance.now():performance.now()-Rn>_i&&$i(),s?{x:n,z:o,range:r}=s:So&&Math.max(Math.abs(n-ie),Math.abs(o-Re))>Z/8&&br(),So=!!s,O&&fn(r)!==Z&&br();for(let i=0;i<3;i++)if(Qi(t,e,n,o,r,a,c),!O||!mt.cityFrame.value.w||mt.cityFrame.value.w===1/Z)return}function Yi(t,e,n){const o=n/2/P,r=t/P,a=e/P;return nr(r-o,a-o)&&nr(r+o,a+o)}function Qi(t,e,n,o,r,a,s){var l,u,h;const c=!ct.dayMix.value&&!At;if(c&&(!Zo||fn(r)!==Oe[0]&&!O)||!O&&!Yi(n,o,fn(r))||(k||Ba(t),!Ia)||So&&O===2+sn)return;const i=t.getRenderTarget();if(!O){const f=fn(r),d=f/16,p=ie===void 0||f!==Z||Math.max(Math.abs(n-ie),Math.abs(o-Re))>d,m=performance.now(),y=De&&s&&m-(ko??(ko=m))<s,w=!y&&m-zo>(j?400:0);if(!j&&y||a&&j&&f===Z)return;if(De&&w||p)p&&(ie=Mr(n,ie,d),Re=Mr(o,Re,d),Z=f,ve=be),De=!1,co=ve||be,ve=0,ko=void 0,O=1;else{if(c)return;if(At?pe!==At:un!==Jt()){if(!At&&qi())return void(un=Jt());O=2}else return void(at==null?void 0:at())}}if(O===1){for(V||(Gi(ie,Re),t.initTexture(ne));!(co>>V&1);)V++;Hi(t,e,V++),co>>V||(V=0,Vi(t),O=c?0:2,c&&(un=-1,(u=mt.cityGlow).value??(u.value=(l=k.glow)[0]??(l[0]=k.atlas()))))}else if(O===2)V||Zi(),Ki(t)&&(O=3);else{const f=O-3,{work:d,gather:p,gatherNumbers:m}=k,y=(h=k.glow)[1]??(h[1]=k.atlas()),w=d.numbers(m({level:f,cells:jt,frame:j,...Yt}));if(p.run([{bind:[y,k.houses.texture,Y.shade.value,ne,d.soft,w],groups:[jt/8,jt/8]}]),++O===3+sn){O=0,k.glow.reverse();const x=jt*sn/dn;mt.cityGlow.value&&d.copy(k.glow[1-k.glow.indexOf(y)],y,0,x,jt*dn,x/2),mt.cityGlow.value=y,Xi(t,e),mt.cityShade.value=k.shown.texture,mt.cityFrame.value.set(j.x,j.z,j.base,1/j.size),Ye()}}t.setRenderTarget(i)}const Ji=3,tl=3,Qt=Ji*tl,Fn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Qt*4)},castBody:{value:new Float32Array(Qt*4)},castRoof:{value:new Float32Array(Qt*4)}},el=`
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
}`;function bc(){Fn.castCount.value=0,Fn.castTop.value=-1e4}const zr=3.27;function Mc({x:t,z:e,yaw:n,level:o,slope:r,hinges:a,layout:s,strength:c}){if(c<=0)return;const{castCount:i,castTop:l,castPose:u,castBody:h,castRoof:f}=Fn,d=s.length/2,p=Math.tan(r),m=s.rail;l.value=Math.max(l.value,o+zr+d*Math.abs(p));const y=m?[-d,m.front.pivot,m.rear.pivot,d]:[-d,d];for(let w=1;w<y.length&&i.value<Qt;w++){const x=(y[w-1]+y[w])/2,T=(y[w]-y[w-1])/2,v=us(m,x),S=v&&(a==null?void 0:a[v.lane])||0,g=(v==null?void 0:v.pivot)??0,M=Math.sin(S)*(x-g),b=Math.cos(S)*(x-g)+g,L=Math.cos(n),A=Math.sin(n),C=4*i.value++;u.value.set([t+L*M+A*b,e-A*M+L*b,Math.cos(n+S),Math.sin(n+S)],C),h.value.set([s.width/2,T,o-b*p,p],C),f.value.set([zr,Math.hypot(s.width/2,T),c,0],C)}}const E=new Dr(-1,1,1,-1,.5,2400),Ao=new dt,To=new Ir,Ko=new $;E.layers.set(1);let hn;const zc=t=>{hn=t};let kr;function nl(){if(kr===Jt())return;kr=Jt();const[t,e,n]=ct.sunRay.value;Ao.set(t,Math.max(e,.05),n).normalize(),E.position.copy(Ao),E.lookAt(0,0,0),To.copy(E.quaternion).invert(),Ko.makeRotationFromQuaternion(To),gt=!0}const Xo=new Wr({side:En,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ht={sunScroll:{value:new _e},sunDepth:{value:null},sunMatrix:{value:new $},sunParams:{value:new dt(0,0,0)},sunSoft:{value:new _e},...Fn},ol=t=>`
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
${el}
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
sunHit*=mix(1.,${Na},snowCover);
#endif
}
`,kc=ol(!1);function rl(t,e,n,o,r){const a=t>0?8-t:0,s=e>0?8-e:0;t&&Lo(a,0,Math.abs(t),8,n,o,r),e&&Lo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,r)}function Lo(t,e,n,o,r,a,s){for(let c=e;c<e+o;){const i=c+a&7,l=Math.min(8-i,e+o-c);for(let u=t;u<t+n;){const h=u+r&7,f=Math.min(8-h,t+n-u);s(u,c,h,i,f,l),u+=f}c+=l}}let on,rn,Sr,Co=850,Po=!1;function Da(){const t=In()?1024:2048,e=new Rr(t,t,ss);return e.wrapS=e.wrapT=po,e.compareFunction=is,e.magFilter=e.minFilter=Pt,new jo(t,t,{format:Wn,depthTexture:e})}const Sc=()=>({material:Xo,camera:E,target:N??Da()});let N,gt=!0,Yo=!1,Ze,Ke,lt,We=-1/0;const It=new dt,Me=[],Qo=[],Fe={x:0,y:0,w:0,h:0},Ac=t=>{t===Xo?gt=!0:Ea()};function Tc(t=!1,e){t||Ea(e),e?!gt&&!e.isEmpty()&&(t?Qo:Me).push(e.clone().applyMatrix4(Ko)):t?Yo=!0:gt=!0}function Wa(t,e,n){let o=8,r=8,a=0,s=0;for(const{min:c,max:i}of Me){const l=Math.max(0,Math.floor((c.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),h=Math.max(0,Math.floor((c.y-e)/n-.01)),f=Math.min(8,Math.ceil((i.y-e)/n+.01));l>=u||h>=f||(o=Math.min(o,l),a=Math.max(a,u),r=Math.min(r,h),s=Math.max(s,f))}return o>=a?!1:(Object.assign(Fe,{x:o,y:r,w:a-o,h:s-r}),!0)}const Lc=t=>We>=t;function Cc(t,e,n,o,r,a=!1,s=0,c=a){const i=Ht.sunParams.value,l=Ga(),u=Rt.value&&ct.sunLight.value[0]>0;if(i.z=u?1-$r.smoothstep(r,l?850:1900,l?1550:3e3):0,!i.z)return;nl();const h=Po&&r<Co;if(!a&&!c&&(Yo&&(gt=!0),Me.push(...Qo.splice(0))),a&&N&&lt&&!h&&!gt){performance.now()-We>=Math.max(s,150)&&Ar(t,e);return}N||(N=Da(),N.width===1024&&(Co=1300),i.x=1/N.width);const f=r<86||lt===160&&r<116,d=r>440||lt===1024&&r>=300,p=!l&&N.width>=2048&&r>(lt===2048?620:760),m=f?160:p?2048:d?1024:448,y=m/8;It.set(n,18,o).applyQuaternion(To);const w=Math.round(It.x/y)*y,x=Math.round(It.y/y)*y;if((!gt||performance.now()-We<Math.max(s,150))&&!h&&Ze===w&&Ke===x&&lt===m){performance.now()-We>=Math.max(s,150)&&Ar(t,e);return}Oa(t,e,w,x,m,r)}function Ar(t,e){Me.length&&(Wa(Ze-lt/2,Ke-lt/2,lt/8)&&Oa(t,e,Ze,Ke,lt,1/0,!0),Me.length=0)}function Oa(t,e,n,o,r,a,s=!1){const c=Ht.sunParams.value,i=r/8,l=(n-Ze)/i,u=(o-Ke)/i,h=s||!gt&&r===lt&&r>=1024&&Math.abs(n-on)<=r&&Math.abs(o-rn)<=r&&a>=Co&&Math.abs(It.z-Sr)<400&&Math.abs(l)+Math.abs(u)===1&&!Wa(n-r/2,o-r/2,i);h||(on=n,rn=o,Sr=It.z,E.far=r>1024?6400:2400,It.set(n,o,It.z).applyQuaternion(E.quaternion),E.position.copy(It).addScaledVector(Ao,E.far/2),E.updateMatrixWorld());const f=(n-on)/i&7,d=(o-rn)/i&7,p=n-on-r/2,m=o-rn-r/2,y=N.width/8;function w(M,b,L,A){E.left=p+M*i,E.bottom=m+b*i,E.right=E.left+L*i,E.top=E.bottom+A*i,E.updateProjectionMatrix()}function x(M,b,L,A,C,R){w(M,b,C,R),N.viewport.set(L*y,A*y,C*y,R*y),N.scissor.copy(N.viewport),N.scissorTest=C*R<64,t.setRenderTarget(N),t.render(e,E)}gt=!1,!s&&!h&&(Yo=!1,Qo.length=0),Me.length=0,We=performance.now();const T=t.getRenderTarget(),v=e.overrideMaterial,S=e.background;let g;try{e.background=null,e.overrideMaterial=Xo,r===160&&(g=hn==null?void 0:hn({a:n,b:o,width:r,texel:r/N.width,rays:Ko}))&&(g.visible=!0),s?Lo(Fe.x,Fe.y,Fe.w,Fe.h,f,d,x):h?rl(l,u,f,d,x):x(0,0,0,0,8,8),w(0,0,8,8),Ht.sunScroll.value.set(f/8,d/8),c.y=r/N.width*1.35,r>448||Cr("soft")?Ht.sunSoft.value.set(0,0):Ht.sunSoft.value.set(.42/r,16/(E.far-E.near)),Ht.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),Po=s?Po:h,Ze=n,Ke=o,lt=r,Ht.sunDepth.value=N.depthTexture}catch(M){throw gt=!0,M}finally{g&&(g.visible=!1),t.setRenderTarget(T),e.overrideMaterial=v,e.background=S}}const _a={value:new pn},Qe=[.905,-.426,5.2];let Q=Qe,st=Qe,rt=Qe[2],fo;function $a(){_a.value.set(st[0],st[1],(.003+.00512*rt)/.0296,Math.sqrt(rt/Qe[2]))}$a();function Pc({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Q=Qe;return}const n=t*Math.PI/180;Q=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:st.slice(0,2),Math.min(18,Math.max(0,e))]}function al(t){const e=fo===void 0?1/0:Math.min(.1,Math.max(0,t-fo));if(fo=t,st===Q&&rt===Q[2])return!1;const n=st[0]*Q[0]+st[1]*Q[1]<.985,o=n?0:Q[2];return rt+=Math.min(Math.abs(o-rt),1.6*e)*Math.sign(o-rt),e===1/0&&(rt=Q[2]),(!n||!rt||e===1/0)&&(n?st=Q:rt===Q[2]&&(Q=st=[st[0],st[1],rt])),$a(),st===Q&&rt===Q[2]}const sl=`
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
${Ha}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,ho=4,le={seaIce:Xa,seaWind:_a,waveField:{value:null},skyMirror:{value:null},lampPaths:{value:null},lampView:{value:new pn},lampEye:{value:new _e},ferries:{value:Array.from({length:ho},()=>new pn)},bends:{value:new Float32Array(ho)},speeds:{value:new Float32Array(ho)},boatCount:{value:0}};function Rc(t,e,n){al(Ya.value)&&Qa();let o=0;for(const r of t){if(r.mode!=="ferry"||Math.hypot(e-r.x,n-r.z)>3800)continue;const a=(r.angle+(r.reverse?180:0))*Math.PI/180;if(le.ferries.value[o].set(r.x,r.z,-Math.sin(a),Math.cos(a)),le.bends.value[o]=r.bend||0,le.speeds.value[o]=$r.smoothstep(r.speed||0,.35,5.6),++o===le.ferries.value.length)break}le.boatCount.value=o}const il=`
uniform vec3 skyFire;
${Va}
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
`;async function ll(){try{return await Hr(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await $n("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Fc(t){const e=new yn(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=po,e.generateMipmaps=!0,e.anisotropy=In()?1:2,e.magFilter=Pt,e.minFilter=ls,e.needsUpdate=!0,le.waveField.value=e,ll().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const r=fs(new yn(n,256,256,Wn));r.wrapS=r.wrapT=po,r.generateMipmaps=!0,r.magFilter=Pt,r.minFilter=cs,r.needsUpdate=!0;const a=new Bn(new Er(2,2),new Dn({depthWrite:!1,uniforms:{daylight:Rt,grain:{value:r},...Ka},vertexShader:`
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
      ${sl}
      ${il}
      ${Za}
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
}`}));return a.renderOrder=100,a.frustumCulled=!1,t.add(a),r}const an=192,jn=new yn(new Uint8Array(an*an*4),an,an,_r);jn.minFilter=jn.magFilter=Pt;jn.needsUpdate=!0;const jc={lampField:{value:jn},lampCorner:{value:new _e(1e6,1e6)}},Ic={points:null,count:0,from:0,to:0,turn:0},Ec={walls:new Map,doors:new Map,stale:!1},Bc=`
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
`;function cl({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:r,groups:a,lanes:s,apron:c}){const{x:i,z:l,pixelsWide:u,pixelsHigh:h,metresPerPixel:f}=t,d=u*f,p=h*f,m=ke(i,l);if(ke(i+d,l+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!c.patches.length||ke(c.x,c.z)!==m||c.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],w=Math.cos(e),x=Math.sin(e);for(const[g,M,b,L="south"]of a){const A=b.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");A.forEach((C,R)=>{for(let F=0;F<C.length;F++){const B=C[F];if(B===" ")continue;const K=r[B];if(!K||!["produce","textiles"].includes(K.goods))throw Error("Unknown stall design "+B);const qt=(F-(C.length-1)*.5)*n,Je=(R-(A.length-1)*.5)*o,Ut=i+g*f+qt*w+Je*x,oe=l+M*f+Je*w-qt*x;if(!(Ut>=i&&Ut<i+d&&oe>=l&&oe<l+p))throw Error("Stall outside market crop");const U=R===0&&(A.length>1||L==="north")?-1:1;y.push({x:Ut,z:oe,canopy:K,yaw:e,front:U,heading:e+(U<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of s){const[M,b,L,A]=g;if(g.length!==6||!g.every(Number.isFinite)||M===L&&b===A)throw Error("Invalid market lane");if(ke(M,b)!==m||ke(L,A)!==m)throw Error("Market lane outside tile")}function T(g,M,b,L,A){const C=A+Math.abs(b),R=A+Math.abs(L);if(g+C<=i||M+R<=l||g-C>=i+d||M-R>=l+p)return!1;const F=A*(Math.abs(b)+Math.abs(L));for(const B of y){const K=B.x-g,qt=B.z-M;if(Math.abs(K)<C&&Math.abs(qt)<R&&(!F||Math.abs(K*L-qt*b)<F))return!0}return!1}function v(g,M,b=1.92){return T(g,M,0,0,b)}function S({x:g,z:M,dx:b,dz:L,offset:A,length:C}){const R=b*C/2,F=L*C/2;return T(g+L*A+R,M-b*A+F,R,F,2.4)}return{tile:m,frame:{x:i,z:l,width:d,depth:p},apron:c,yaw:e,stalls:y,lanes:s,obstructed:v,crossesStalls:S}}const ul={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Dc=cl(ul);export{Us as $,Pl as A,Cl as B,Ol as C,il as D,mc as E,_a as F,Hr as G,Ln as H,$n as I,xs as J,bs as K,zs as L,Ms as M,Ic as N,_s as O,_l as P,$l as Q,Tc as R,Kl as S,ec as T,Qs as U,Nl as V,Nn as W,ks as X,ql as Y,Vl as Z,Bs as _,wc as a,pc as a$,nc as a0,sc as a1,ri as a2,tr as a3,Zl as a4,Fn as a5,el as a6,cc as a7,le as a8,Ec as a9,tc as aA,As as aB,fc as aC,dc as aD,Fi as aE,hc as aF,vi as aG,ml as aH,ho as aI,Bt as aJ,bc as aK,Mc as aL,yl as aM,zc as aN,Aa as aO,Zr as aP,Ot as aQ,Sl as aR,Ls as aS,Al as aT,Xl as aU,Yr as aV,I as aW,q as aX,Yl as aY,Hl as aZ,Gl as a_,Vr as aa,Ea as ab,Ve as ac,ul as ad,ol as ae,vl as af,yi as ag,gl as ah,Eo as ai,Pc as aj,Ui as ak,bl as al,Ql as am,Ll as an,Nr as ao,qe as ap,Ns as aq,Ee as ar,Ml as as,zl as at,kl as au,Ss as av,ke as aw,re as ax,G as ay,Jl as az,sl as b,vc as b0,wt as b1,ht as b2,Tl as b3,Gs as b4,Cs as b5,yc as b6,Ye as b7,nr as b8,Wl as b9,Ul as ba,uc as bb,Ac as bc,xl as bd,Fc as be,qs as bf,lc as bg,Cc as bh,Lc as bi,xc as bj,Rc as bk,ic as bl,gc as c,Sa as d,kc as e,Ht as f,rc as g,$t as h,ac as i,Bc as j,Dc as k,jc as l,_n as m,oc as n,Il as o,Ci as p,D as q,jl as r,Sc as s,P as t,wl as u,El as v,Bl as w,Dl as x,Rl as y,Fl as z};
