const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-CM4KS8Va.js","assets/three-Bvh_oYfR.js","assets/bounce-light-Crr6pujQ.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as Et,O as oe,o as os,s as ft,K as qr,c as Bn,$ as _e,j as mn,k as ln,g as wt,a0 as rs,P as as,a1 as ss,a2 as is,u as ls,a3 as cs,q as us,a4 as fs,w as hs,Q as ds}from"./three-Bvh_oYfR.js";import{M as _,i as Oo,V as pt,D as Wn,ck as Rt,ab as ms,ah as Dn,B as _o,f as pn,C as $o,cr as ps,j as qo,$ as jt,an as Ur,ar as ys,F as Nr,af as On,Q as Ot,Z as yn,aX as Gr,aR as vs,a as $e,cB as Hr,ay as gs,b4 as Vr,cp as Zr,at as Kr,cG as Xr,aD as vn,bg as _n,H as Yr,cE as ws,ci as Jn,cK as xs,aB as Qr,a2 as cr,cj as Jr,aJ as bs,Y as Mo,a7 as Ms,m as zs,cL as Ss}from"./core-ChOuTcgi.js";import re from"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import{i as ks,p as As}from"./card-only-RD6dG7wJ.js";const Ts=14,Ls=9327,Cs=4742,Ps=1216,Fs=16,Rs=2,js={west:-4,east:4,north:-3,south:4},Is={west:-23,east:17,north:-22,south:10},Uo={zoom:Ts,originX:Ls,originZ:Cs,tileSize:Ps,terrainStep:Fs,roofStep:Rs,bundledBounds:js,bounds:Is},{zoom:qe,originX:mt,originZ:zt,tileSize:F,terrainStep:O,roofStep:jl}=Uo,ta=Object.freeze(Uo.bundledBounds),Il=F/2,U=Object.freeze(Uo.bounds),se=Object.freeze([U.west*F,U.east*F,U.north*F,U.south*F]),Ue=2**qe,$n=Ue/2,Es=t=>(t/360*Ue+$n-mt)*F,Bs=t=>($n*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-zt)*F,Ws=t=>Math.atan(Math.sinh(Math.PI*(1-(zt+t/F)/$n)))*180/Math.PI,Ds=t=>(t/F+mt-$n)*360/Ue;function El(t,e){return[Es(e),Bs(t)]}function Bl(t,e){return[Ws(e),Ds(t)]}function qn(t,e){return mt+t+"-"+(zt+e)}function ke(t,e){return qn(Math.floor(t/F),Math.floor(e/F))}const Wl=qn(0,0);function Os(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=Ue||o>=Ue)throw new RangeError("Tile outside grid "+t);return[n-mt,o-zt]}const ea="/detail-index.pack";function _s(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function $s(t,e,n=ea){let o;return function(){return o??(o=e(n).then(async a=>{if(!a.ok)throw Error("Detail index HTTP "+a.status);const s=await a.json();Object.assign(t,s)}).catch(a=>{throw o=void 0,a}))}}var _r;const Ut=((_r=re)==null?void 0:_r[ea])&&$s(re,Un);function Dl(){Ut==null||Ut().catch(()=>{})}const Ol=()=>Ut==null?void 0:Ut();function na(t){return!re||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(re[t]??t.slice(1))}let oa=!0;queueMicrotask(()=>{oa=!1});async function Un(t,e){var r,a;oa&&await Promise.resolve(),Ut&&!re[t]&&_s(t)&&((r=e==null?void 0:e.signal)==null||r.throwIfAborted(),await Ut(),(a=e==null?void 0:e.signal)==null||a.throwIfAborted());const n=na(t),o=await globalThis.fetch(n,e);return!re||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function ur(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const qs=3e4;async function ra(t,e,n=[],o){o==null||o.throwIfAborted();const r=t();let a,s;try{return await new Promise((l,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),r.onmessage=({data:c})=>l(c),ur(r,i),a=setTimeout(()=>i(Error("Worker job timed out")),qs),e instanceof Promise?e.then(c=>{r.onmessage&&!(o!=null&&o.aborted)&&r.postMessage(c,n)}).catch(i):e!==void 0&&r.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(a),r.onmessage=null,ur(r,null),r.terminate()}}function Us(t){const e=globalThis.__hslBoot,n=na(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function Ns(t){const e=await Us(t);if(e)return e;const n=await Un(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function No(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:r=>(r-t)/n,v:r=>(r-e)/o,x:r=>t+r*n,z:r=>e+r*o})}const aa=No(se[0],se[2],se[1]-se[0],se[3]-se[2]),_l=No(-3600,-7800,12e3),$l=No(-2150,-1800,5200);function Go(t,e=qe){const n=2**(qe-e);return{size:F*n,scale:n,west:Math.floor((mt+t.west/F)/n),north:Math.floor((zt+t.north/F)/n),east:Math.ceil((mt+t.x(1)/F)/n),south:Math.ceil((zt+t.z(1)/F)/n)}}function ql(t){const e=Go(t),n=[];for(let o=e.north;o<e.south;o++)for(let r=e.west;r<e.east;r++){const a=r-mt,s=o-zt;n.push({key:qn(a,s),u:t.u(a*F),v:t.v(s*F),width:F/t.width,height:F/t.height})}return n}const gn=11,Ul=1024,Yt=Go(aa,gn),Nl=Yt.size,Nt=Yt.scale,Gl={west:(Yt.west*Nt-mt)*F,east:(Yt.east*Nt-mt)*F,north:(Yt.north*Nt-zt)*F},Gs=Go(aa,gn-1);function Hl(t,e,n){const o=t===gn?Yt:t===gn-1?Gs:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function sa(){const{west:t,north:e,east:n,south:o}=Yt,r=[];for(let a=t;a<n;a++)for(let s=e;s<o;s++){const l=a*Nt-mt,i=s*Nt-zt;r.push({key:a+"-"+s,dx:l,dz:i})}return r}const Hs=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Hs,path:2,rail:3,transit:2});const B=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Vl=[B.road,B.junction,B.tram,B.railway,B.terminal,B.garden],Zl=[B.pavement,B.kerb,B.tactile,B.zebra,B.line,B.hatch,B.border,B.speed30,B.exposedTram,B.junction],Kl=30,Xl=7.5,Yl=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Ql="Street strips",Jl=6,tc=65536,ec=1e3;new Set(Object.values(B));B.railway+"",B.terminal+"",B.kerb+"";const $=F/O,Ae=$+1;function nc(t,e,n,o=new Float32Array(Ae*Ae)){for(let r=0;r<Ae;r++)for(let a=0;a<Ae;a++)o[r*Ae+a]=n(t*F+O*a,e*F+O*r);return o}function fr(t,e,n,o,r){return t+(e-t)*o+(n-t)*r}function oc(t,e,n){const o=Math.floor(e/O)*O,r=Math.floor(n/O)*O,a=(e-o)/O,s=(n-r)/O,l=t(o+O,r),i=t(o,r+O);return a+s<=1?fr(t(o,r),l,i,a,s):fr(t(o+O,r+O),i,l,1-a,1-s)}const ht=(U.east-U.west)*$+1,Ne=(U.south-U.north)*$+1;function to(t){const e=new Int8Array(t),n=new Int16Array(Ne*ht);let o=0;for(let a=0;a<Ne;a++){let s=0,l=0;for(let i=a*ht;i<(a+1)*ht;i++){const c=a?n[i-ht]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+c-l+u,l=c}}if(o!==e.length)throw Error("Unexpected elevation grid size");const r=new Map;for(const{dx:a,dz:s}of sa())r.set(a+","+s,ua(n,a,s));return{heights:n,regions:r}}const ia=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,la=12,ca=$*Nt/4;function ua(t,e,n,o){const r=ca+1,a=new Float32Array(r*r);if(!t&&!o)return a.fill(-2);const s=(e-U.west)*$,l=(n-U.north)*$,i=new Int16Array(r+1);i.fill(32767);for(let c=-1;c<r;c++){const u=l+c*4,h=Math.max(u,0),f=Math.min(Ne-1,u+4);let d=32767;for(let m=-1;m<r;m++){const p=s+m*4,y=Math.max(p,0),g=Math.min(ht-1,p+4);let w=32767;for(let x=h;x<=f;x++){if(o){for(let v=y;v<=g;v++)w=Math.min(w,Ho(o,v,x));continue}const M=x*ht+g;for(let v=x*ht+y;v<=M;v++)w=Math.min(w,t[v])}const k=Math.min(i[m+1],w);i[m+1]=w,m>=0&&c>=0&&(a[c*r+m]=Math.min(k,d)*.1-(ia(e*$+m*4,n*$+c*4)?la:2)),d=k}}return a}const Vs=Math.ceil(ht/8);function Ho(t,e,n){const o=(n>>3)*Vs+(e>>3),r=t.address[o];if(!r)return t.base[o];const a=(n&7)*8+(e&7);return r>0?t.base[o]+t.bytes[(r-1)*64+a]:t.full[(-r-1)*64+a]}const fe=4,nt=fe*$+4,W=nt*2+1;(-U.north*$-nt)*ht+-U.west*$-nt;const Fe=2,Xt=(fe-Fe)*$,he=W-Xt,Zs=[[Xt,Xt,he,he]],Ks=[[0,0,W,Xt],[0,Xt,Xt,he],[he,Xt,W,he],[0,he,W,W]];function fa(t,e,n=new Int16Array(W*W)){const o=new Int8Array(t);let r=0;for(const[a,s,l,i]of e)for(let c=s;c<i;c++){let u=0,h=0;for(let f=c*W+a,d=c*W+l;f<d;f++){const m=c>s?n[f-W]:0;let p=o[r++];p===-128&&(p=o[r++]&255|o[r++]<<8),u=n[f]=p+u+m-h,h=m}}if(r!==o.length)throw Error("Invalid centre grid");return n}function Xs(t){const e=new Map,n=ca+1,o=new Float32Array(n*n).fill(-2);for(const{dx:r,dz:a}of sa()){if(r>=fe||r+Nt<=-fe||a>=fe||a+Nt<=-fe){e.set(r+","+a,o);continue}const s=o.slice();e.set(r+","+a,s);for(let l=0;l<n;l++){const i=a*$+l*4;if(!(Math.abs(i)>nt-4))for(let c=0;c<n;c++){const u=r*$+c*4;if(Math.abs(u)>nt-4)continue;let h=32767;for(let f=-4;f<=4;f++){const d=(nt+i+f)*W+nt+u;for(let m=d-4;m<=d+4;m++)h=Math.min(h,t[m])}s[l*n+c]=h*.1-(ia(u,i)?la:2)}}}return e}const _t=8,Bt=new Map,wn=(t,e)=>(t+32768)*65536+e+32768;let ha=0;const Ys=()=>ha;function rc(t,e){const n=[],o=[],r=new Map,a=new Map,s=[];function l(d,m,p){const y=d*65536+p,g=r.get(y);for(let k=g;k!==void 0;k=s[k]){const x=k*3;if(n[x]===d&&n[x+1]===m&&n[x+2]===p)return k}const w=n.length/3;return n.push(d,m,p),s.push(g),r.set(y,w),w}for(const d of t)if(d!=null&&d.treads)for(let m=0;m<d.treads.length;m+=2)for(let p=d.treads[m];p<d.treads[m+1];p+=3){const{xyz:y,index:g}=d,w=3*g[p],k=3*g[p+1],x=3*g[p+2],M=y[w],v=y[w+1],z=y[w+2],b=y[k],L=y[k+1],A=y[k+2],C=y[x],P=y[x+1],j=y[x+2];if(v<Math.max(0,e(M,z))&&L<Math.max(0,e(b,A))&&P<Math.max(0,e(C,j)))continue;const X=b-M,Y=A-z,at=C-M,Vt=j-z,St=Math.abs(X*Vt-Y*at),yt=L-v,It=P-v,N=Math.hypot(yt*Vt-Y*It,St,X*It-yt*at);if(St<1e-4||St<.5*N)continue;const vt=o.length/3;o.push(l(M,v,z),l(b,L,A),l(C,P,j));const st=Math.floor(Math.min(M,b,C)/_t),ts=Math.floor(Math.max(M,b,C)/_t),es=Math.floor(Math.min(z,A,j)/_t),ns=Math.floor(Math.max(z,A,j)/_t);for(let Je=st;Je<=ts;Je++)for(let tn=es;tn<=ns;tn++){const lr=a.get(wn(Je,tn));lr?lr.push(vt):a.set(wn(Je,tn),[vt])}}const i=Float64Array.from(a.keys()),c=new Uint32Array(i.length+1);let u=0;for(const d of a.values())c[u+1]=c[u]+d.length,u++;const h=d=>d<=65536?Uint16Array:Uint32Array,f=new(h(o.length/3))(c[u]);u=0;for(const d of a.values())f.set(d,c[u++]);return{xyz:Float32Array.from(n),corners:h(n.length/3).from(o),keys:i,starts:c,list:f}}const eo=new Map;function ac(t,e){var o;const n=eo.get(t);if(n)for(const r of n.keys){const a=(o=Bt.get(r))==null?void 0:o.filter(s=>s.floor!==n);a!=null&&a.length?Bt.set(r,a):Bt.delete(r)}eo.delete(t),e&&(eo.set(t,e),e.keys.forEach((r,a)=>{const s={floor:e,from:e.starts[a],to:e.starts[a+1]},l=Bt.get(r);l?l.push(s):Bt.set(r,[s])})),ha++}const Qs=(t,e)=>Bt.has(wn(Math.floor(t/_t),Math.floor(e/_t)));function da(t,e,n){const o=Bt.size&&Bt.get(wn(Math.floor(t/_t),Math.floor(e/_t)));if(!o)return n;let r=n;for(const{floor:{xyz:a,corners:s,list:l},from:i,to:c}of o)for(let u=i;u<c;u++){const h=3*l[u],f=3*s[h],d=3*s[h+1],m=3*s[h+2],p=a[f],y=a[f+2],g=a[d]-p,w=a[d+2]-y,k=a[m]-p,x=a[m+2]-y,M=t-p,v=e-y,z=g*x-w*k,b=(M*x-v*k)/z,L=(g*v-w*M)/z;if(b<-1e-6||L<-1e-6||b+L>1.000001)continue;const A=a[f+1]+b*(a[d+1]-a[f+1])+L*(a[m+1]-a[f+1]);A>r&&(r=A)}return r}let de;async function Js(t){if(typeof Worker>"u")return to(t);try{return await ra(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?to(t):to(await Vo())}}let dt,Pt,ti,Qt=ht,Ie=Ne,Ge=-U.west*$,Nn=-U.north*$;async function Vo(t="/terrain.bin"){return Ns(t)}let tt=!1,He=!1,cn,Gn=0,no,en=0;async function xn(t){const e=await Vo(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(dt=fa(e,Zs),tt=He=!0):({heights:dt,blocks:Pt,regions:de}=await Js(e),tt=He=!1),Qt=tt?W:ht,Ie=tt?W:Ne,Ge=tt?nt:-U.west*$,Nn=tt?nt:-U.north*$,Gn++}async function ma(){const t=await Vo("/surround.bin");fa(t,Ks,dt),de=void 0,Gn++,He=!1,performance.mark("hsl-surround")}async function ei(){await oi(),He&&(cn??(cn=ma().catch(async()=>{try{await xn()}finally{cn=void 0}})),await cn)}function hr(t,e,n=!1){return He?(!cn&&performance.now()>=en&&ei().catch(()=>{en=performance.now()+5e3}),t>=-Fe&&t<Fe&&e>=-Fe&&e<Fe):!tt||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!no&&performance.now()>=en&&(no=xn().catch(o=>{no=null,en=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function sc(){return tt}async function ni(){var t,e;if((t=re)!=null&&t["/centre.bin"])try{await xn("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await ma();return}catch(n){console.warn("Loading full terrain",n)}return xn()}function oi(){return ti??(ti=ni().catch(t=>{console.warn("Terrain unavailable",t)}))}function At(t,e){return(Pt?Ho(Pt,t,e):dt[e*Qt+t])*.1}function Ht(t,e){if(!dt&&!Pt)return 0;const n=t/O,o=e/O,r=Math.floor(n),a=Math.floor(o),s=n-r,l=o-a,i=r+Ge,c=a+Nn;if(tt&&(i<0||c<0||i>=Qt||c>=Ie))return 0;const u=Math.max(0,Math.min(Qt-1,i)),h=Math.max(0,Math.min(Ie-1,c));if(s===0&&l===0)return At(u,h);const f=i<0||i>=Qt-1?u:u+1,d=c<0||c>=Ie-1?h:h+1,m=At(f,h),p=At(u,d);if(s+l<=1){const g=At(u,h);return g+(m-g)*s+(p-g)*l}const y=At(f,d);return y+(p-y)*(1-s)+(m-y)*(1-l)}let xt;const ic=t=>{xt!==t&&Gn++,xt=t},lc=()=>Gn+Ys();function Hn(t,e,n,o,r,a){if(n===void 0&&a===void 0)throw Error("surfaceAt needs a direction or a level");const s=Ht(t,e),l=da(t,e,s);if(!xt)return l;const i=n===void 0?l:Math.max(l,xt(t,e,s,n,o,r));if(a===void 0)return i;const c=Math.max(l,xt(t,e,s,NaN,NaN,r));return Math.abs(c-a)<Math.abs(i-a)?c:i}const ri=(t,e)=>Hn(t,e,0,0),ai=(t,e)=>Hn(t,e,NaN,NaN),si=(t,e)=>da(t,e,Ht(t,e)),cc=(t,e,n,o,r)=>r>0?ai(t,e):r<0?si(t,e):Hn(t,e,n,o),uc=(t,e)=>{var n;return Qs(t,e)||!!((n=xt==null?void 0:xt.near)!=null&&n.call(xt,t,e))};function fc(t,e,n){const o=ri(t,e);return n>0?Math.max(o,Ht(t,e)+n):o+(n||0)}let pa,ya;const ii=(t,e,n)=>Hn(t,e,pa,ya,4,n);function hc(t,e){return pa=t,ya=e,ii}function dc(){if(tt)return dt.slice();const t=new Int16Array(W*W);if(!dt&&!Pt)return t;for(let e=0;e<W;e++){const n=Nn-nt+e;if(Pt)for(let o=0;o<W;o++)t[e*W+o]=Ho(Pt,Ge-nt+o,n);else{const o=n*Qt+Ge-nt;t.set(dt.subarray(o,o+W),e*W)}}return t}function mc(t,e){return tt&&(de??(de=Xs(dt))),(de==null?void 0:de.get(t+","+e))??ua(tt?null:dt,t,e,Pt)}function Te(t,e,n,o,r,a){return r+a<=1?t+(e-t)*r+(n-t)*a:o+(n-o)*(1-r)+(e-o)*(1-a)}function pc(t,e,n){const o=t/O,r=e/O,a=Math.floor(o),s=Math.floor(r),l=o-a,i=r-s,c=.5/O,u=a+Ge,h=s+Nn;if(!dt&&!Pt||u<0||h<0||u>=Qt-1||h>=Ie-1||l<=c||l>=1-c||i<=c||i>=1-c)return!1;const f=At(u,h),d=At(u+1,h),m=At(u,h+1),p=At(u+1,h+1);return n[0]=Te(f,d,m,p,l,i),n[1]=Te(f,d,m,p,l+c,i)-Te(f,d,m,p,l-c,i),n[2]=Te(f,d,m,p,l,i+c)-Te(f,d,m,p,l,i-c),!0}const va="https://tiles.openfreemap.org/planet/20261122_124456_pt",yc={type:"vector",tiles:[va+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:qe};function li(){const{west:t,east:e,north:n,south:o}=ta,r=[];for(let a=t;a<e;a++)for(let s=n;s<o;s++)r.push(qn(a,s));return r}function vc(t,e){const{west:n,east:o,north:r,south:a}=ta;return t>=n&&t<o&&e>=r&&e<a}function gc(t,e){return`${va}/${qe}/${mt+t}/${zt+e}.pbf`}const ci=4,Jt=2,ga=6,wa=1.125,Se=45,dr=2*Math.PI,Zo=Float32Array.from({length:Se+1},(t,e)=>ga*wa**e),xa=Int32Array.from({length:Se},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Zo[e+1])))),bn=new Int32Array(Se+1);for(let t=0;t<Se;t++)bn[t+1]=bn[t]+xa[t];bn[Se];const ui=t=>{let e=Math.min(Se-1,Math.max(0,Math.floor(Math.log(t/ga)/Math.log(wa))));for(;e&&Zo[e]>t;)e--;return e};function fi(t,e,n,o,r,a=0,s=.3){const l=r[a]-s-e,i=r[a+3]+s-e,c=r[a+2]-s-o,u=r[a+5]+s-o,h=Math.sqrt(Math.max(l,-i,0)**2+Math.max(c,-u,0)**2)-2*Jt;if(h<Zo[1])return!1;const f=r[a+4]+s-n,d=f/(f>0?h:Math.sqrt(Math.max(-l,i)**2+Math.max(-c,u)**2)+2*Jt),m=ui(h),p=xa[m],y=bn[m];let g,w,k,x;u<0?(g=l,w=l>0?c:u,k=i,x=i<0?c:u):c>0?(g=i,w=i<0?u:c,k=l,x=l>0?u:c):l>0?(g=k=l,w=c,x=u):(g=k=i,w=u,x=c);const M=Math.floor(Math.atan2(g,-w)/dr*p)-1;let v=Math.floor(Math.atan2(k,-x)/dr*p)+1;if(v<M&&(v+=p),v-M>=p)return!1;for(let z=M;z<=v;z++)if(t[y+(z+p)%p]<=d)return!1;return!0}function hi([t,e,n],o,r=.3){const a=[0,2].map(i=>o.reduce((c,u)=>c+u[i],0)/o.length),s=o[0][1]-e;if(s<.05)return null;const l=o.map(i=>{const c=i[0]-a[0],u=i[2]-a[1],h=Math.hypot(c,u);return[i[0]+c/h*1.5*r-t,i[2]+u/h*1.5*r-n]});return l.map((i,c)=>{const u=l[(c+1)%l.length];let h=[s*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],s*(i[0]-u[0])];h[0]*(a[0]-t)+h[1]*s+h[2]*(a[1]-n)<0&&(h=h.map(d=>-d));const f=Math.hypot(...h);return h=h.map(d=>d/f),[...h,-(h[0]*t+h[1]*e+h[2]*n)]})}function Vn(t,e,n=0){for(const[o,r,a,s]of t)if(o*e[n+(o>0?3:0)]+r*e[n+(r>0?4:1)]+a*e[n+(a>0?5:2)]+s<0)return!0;return!1}const ba=(t,e)=>t.map(([n,o,r,a])=>[0,1,2,3].map(s=>n*e[4*s]+o*e[4*s+1]+r*e[4*s+2]+a*e[4*s+3])),$t=96,oo=$t;function di(t,e=5,n,o){const r=n?n.length:t.length/e,a=o??new Float32Array(Math.ceil(r/oo)*6);for(let s=0,l=0;s<r;s+=oo){let i=1/0,c=1/0,u=1/0,h=-1/0,f=-1/0,d=-1/0;for(let m=s,p=Math.min(s+oo,r);m<p;m++){const y=(n?n[m]:m)*e;i=Math.min(i,t[y]),h=Math.max(h,t[y]),c=Math.min(c,t[y+1]),f=Math.max(f,t[y+1]),u=Math.min(u,t[y+2]),d=Math.max(d,t[y+2])}a[l++]=i-.1,a[l++]=c-.1,a[l++]=u-.1,a[l++]=h+.1,a[l++]=f+.1,a[l++]=d+.1}return a}const ro=new _,ao=new _,so=new _,mi=new _,io=new Oo,lo=new Oo,mr=[0,0,1,1,2,2],pr=[-1,1,1,-1,-1,1],co=new Float64Array(4),uo=new Float64Array(6);let yr=!1,fo,vr,gr;function wr(t){t.xCorner=t.normal.x>0?3:0,t.yCorner=t.normal.y>0?4:1,t.zCorner=t.normal.z>0?5:2}function Zn(t,e){const n=so.elements,o=e.elements;if(!yr||!ro.equals(t.projectionMatrix)||!ao.equals(t.matrixWorldInverse)){ro.copy(t.projectionMatrix),ao.copy(t.matrixWorldInverse),so.multiplyMatrices(ro,ao),yr=!0,fo=NaN;for(let l=0;l<6;l++){const i=mr[l],c=pr[l],u=io.planes[l],h=u.normal.set(n[3]+c*n[i],n[7]+c*n[i+4],n[11]+c*n[i+8]);uo[l]=1/h.length(),h.multiplyScalar(uo[l]),wr(u)}}if(o[0]!==1||o[5]!==1||o[10]!==1||o[15]!==1||o[1]||o[2]||o[3]||o[4]||o[6]||o[7]||o[8]||o[9]||o[11]){lo.setFromProjectionMatrix(mi.multiplyMatrices(so,e));for(const l of lo.planes)wr(l);return lo}const r=o[12],a=o[13],s=o[14];if(r!==fo||a!==vr||s!==gr){fo=r,vr=a,gr=s;for(let l=0;l<4;l++)co[l]=n[l]*r+n[l+4]*a+n[l+8]*s+n[l+12];for(let l=0;l<6;l++)io.planes[l].constant=(co[3]+pr[l]*co[mr[l]])*uo[l]}return io}const qt=[],I={table:null,camera:null,planes:null};let Mn=null,Ma=0,zn=null,Gt=null;const Sn=new pt,za=new _;function pi(t,e,n){const o=Math.max(t[e]-n.x,n.x-t[e+3],0),r=Math.max(t[e+1]-n.y,n.y-t[e+4],0),a=Math.max(t[e+2]-n.z,n.z-t[e+5],0);return o*o+r*r+a*a}function wc(t,e,n){const o=Math.max(n.x-t[e],t[e+3]-n.x),r=Math.max(n.y-t[e+1],t[e+4]-n.y),a=Math.max(n.z-t[e+2],t[e+5]-n.z);return o*o+r*r+a*a}const zo=(t,e,n)=>pi(t,e,Sn)>n*n,Xe=(t,e)=>!(Mn&&Mn[Ma+e/6])&&!(zn&&Vn(zn,t,e))&&Kn(t,e)&&!(Gt&&zo(t,e,Gt[e/6]));let te=6;function Kn(t,e){for(let n=0;n<te;n++){const o=qt[n],r=o.normal;if(r.x*t[e+o.xCorner]+r.y*t[e+o.yCorner]+r.z*t[e+o.zCorner]+o.constant<0)return n&&(qt[n]=qt[0],qt[0]=o),!1}return!0}const we=16,ot=we*6;function So(t,e){const n=e??new Float32Array(Math.floor(t.length/ot)*6);for(let o=0,r=0;r<n.length;o+=ot,r+=6)for(let a=0;a<3;a++){let s=t[o+a],l=t[o+a+3];for(let i=o+a+6;i<o+ot;i+=6)s=Math.min(s,t[i]),l=Math.max(l,t[i+3]);n[r+a]=s,n[r+a+3]=l}return n}function ko(t,e,n,o){for(;n<o;)if(n%ot===0&&n+ot<=o&&!Kn(e,n/we))n+=ot;else{if(Xe(t,n))break;n+=6}return n}function xr(t,e,n,o){for(;n>o;)if(n%ot===0&&n-ot>=o&&!Kn(e,n/we-6))n-=ot;else{if(Xe(t,n-6))break;n-=6}return n}function xc(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),r=0,a;return{begin(s){({boxes:a}=t.clusters);const l=Zn(s,t.matrixWorld);te=6;for(let i=0;i<6;i++)qt[i]=l.planes[i];Xn(t,a),Gt=null,r=0},add(s,l){for(let i=s,c=s+l;i<c;){const u=Math.floor(i/$t),h=Math.min(c,(u+1)*$t);if(Xe(a,6*u)){const f=r?i-n[r-1]-o[r-1]:-1;if(f===0||f>0&&f<=3*$t&&n[r-1]>=s)o[r-1]=h-n[r-1];else{if(r===n.length){const[d,m]=[n,o];(n=new Int32Array(2*r)).set(d),(o=new Int32Array(2*r)).set(m)}n[r]=i,o[r++]=h-i}}i=h}},first(){e.setDrawRange(r?n[0]:0,r?o[0]:0)},rest(s){if(r<2||s.missed)return;const l=s.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let c=0;for(let u=1;u<r;u++)n[u]*=i,c+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(l.TRIANGLES,o,1,i===2?l.UNSIGNED_SHORT:l.UNSIGNED_INT,n,1,r-1),s.info.update(c,l.TRIANGLES,1)}}}const bc=(t,e)=>t.veilAt>=0?!!I.table&&I.table[t.veilAt+e]===1||!!I.planes&&Vn(ba(I.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function Xn(t,e){return Mn=I.table&&t.veilAt>=0&&t.veilAt+e.length/6<=I.table.length?I.table:null,Ma=t.veilAt,zn=I.planes&&t.veilAt>=0?ba(I.planes,t.matrixWorld.elements):null,Mn||zn}function yi(t,e,n){if(!Xn(t,e))return!0;Gt=null;const o=Zn(I.camera,t.matrixWorld);te=6;for(let r=0;r<6;r++)qt[r]=o.planes[r];return ko(e,n,0,e.length)<e.length}const br=new pt;function vi(t,e,n){const o=new Rt,r=new Rt,a=new _;for(let s=0;s<n.length;s+=3)o.expandByPoint(br.fromArray(n,s));for(let s=n.length*we;s<e.length;s+=3)o.expandByPoint(br.fromArray(e,s));return r.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(a.equals(this.matrixWorld)||(a.copy(this.matrixWorld),r.copy(o).applyMatrix4(a)),s.intersectsBox(r)&&(!(I.table||I.planes)||yi(this,e,n))):!1},o}function Mc(t,e,n,o=!1){const r=t.geometry,a=So(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?vi(t,e,a):null,l=288,i=18,c=1+Math.floor(e.length/((o?i:l)+6)),u=c+(o?9:0);let h=new Int32Array(u),f=new Int32Array(u),d,m,p,y,g,w;function k(x,M){for(;y&&g<y.length;){const v=y[g],z=v[1],b=z+v[2];if(z>=M)break;if(z>x&&(h[p]=x*w,f[p++]=z-x),b>=M)return;x=Math.max(x,b),g++}M>x&&(h[p]=x*w,f[p++]=M-x)}return t.onBeforeRender=function(x,M,v,z,b,L){var It;n==null||n(x,M,v),p=0,m=r.drawRange.count;const A=Math.min(m,((It=r.index)==null?void 0:It.count)??r.attributes.position.count);if(!A)return;const C=Zn(v,this.matrixWorld);te=0;for(let N=0;N<6;N++){const vt=C.planes[N],st=vt.normal;s&&st.x*(st.x>0?s.min.x:s.max.x)+st.y*(st.y>0?s.min.y:s.max.y)+st.z*(st.z>0?s.min.z:s.max.z)+vt.constant>=0||(qt[te++]=vt)}y=r.userData.hidden,Gt=v.isPerspectiveCamera&&this.reaches||null,Gt&&Sn.setFromMatrixPosition(v.matrixWorld).applyMatrix4(za.copy(this.matrixWorld).invert());const P=Xn(this,e)||te||Gt;if(!P&&!(y!=null&&y.length)){r.setDrawRange(0,A);return}const j=P?ko(e,a,0,e.length):0;if(j===e.length){r.setDrawRange(0,0);return}const X=P?xr(e,a,e.length,j+6):e.length;let Y=j/6*$t;const at=Math.min(A,X/6*$t);if(g=0,y!=null&&y.length&&c+y.length>h.length){const N=c+Math.max(8,y.length*2);h=new Int32Array(N),f=new Int32Array(N)}const Vt=(b==null?void 0:b.transparent)&&b.side===Wn&&!b.forceSinglePass;d=o&&r.index&&!L&&!(b!=null&&b.wireframe)&&!Vt&&x.extensions.get("WEBGL_multi_draw");const St=v.userData.riding||v.position.y>=500,yt=d?St?84:i:l;w=d?r.index.array.BYTES_PER_ELEMENT:1;for(let N=j+yt;N<X-6&&P;N+=yt){if(Xe(e,N))continue;const vt=ko(e,a,N+6,X),st=xr(e,a,N,j);N=vt,!(vt-st<yt)&&(k(Y,Math.min(at,st/6*$t)),Y=vt/6*$t)}k(Y,at),r.setDrawRange(p?h[0]/w:0,p?f[0]:0)},t.onAfterRender=function(x,M,v,z,b,L){try{if(p<2||x.missed)return;if(d){const A=x.getContext(),C=r.index.array.BYTES_PER_ELEMENT===2?A.UNSIGNED_SHORT:A.UNSIGNED_INT;d.multiDrawElementsWEBGL(A.TRIANGLES,f,1,C,h,1,p-1);let P=0;for(let j=1;j<p;j++)P+=f[j];x.info.update(P,A.TRIANGLES,1);return}for(let A=1;A<p;A++)r.setDrawRange(h[A],f[A]),x.renderBufferDirect(v,M,r,b,this,L)}finally{r.setDrawRange(0,m)}},()=>{const x=r.attributes.position;di(x.array,3,r.index.array,e),So(e,a),t.clusters.refits++}}const gi=(t,e,{elements:n})=>I.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function zc(t,e,n,o=1/0,r=!1,a=typeof o=="function"?o:null){const s=[],l=typeof e=="number"?null:e;let i,c;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,h,f){n==null||n(u,h,f),i=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,m=this.geometry,p=this.isPoints?m.drawRange.start:0,y=p+(this.isPoints?Math.min(m.drawRange.count,m.attributes.position.count-p):this.isInstancedMesh?this.count:m.instanceCount);if(!i||!(m.index??m.attributes.position)||(l?l[d.length/6]:d.length/6*e)<y)return;const g=Zn(f,this.matrixWorld);te=6;for(let M=0;M<6;M++)qt[M]=g.planes[M];Xn(this,d),Gt=null,s.length=0;const w=o<1/0,k=I.hides&&(!this.frustumCulled||this.userData.goesBelow);(a||w)&&Sn.setFromMatrixPosition(f.matrixWorld).applyMatrix4(za.copy(this.matrixWorld).invert());const x=r?0:Math.floor(200/(this.isPoints?2:(m.index??m.attributes.position).count/3));for(let M=l?0:p/e*6;M<d.length;M+=6){const v=l?l[M/6]:M/6*e;if(v>=y)break;if(M%ot===0&&M+ot<=d.length&&(w&&zo(c,M/we,o)||!Kn(c,M/we))){M+=ot-6;continue}let z=l?l[M/6+1]-v:e;if(a){const L=a(M/6,Sn);z=l?Math.min(z,L):L?z:0}if(!z||w&&zo(d,M,o)||!Xe(d,M)||k&&gi(d,M,this.matrixWorld))continue;const b=s.length-2;b>=0&&v-s[b]-s[b+1]<=x?s[b+1]=v+z-s[b]:s.push(v,z)}i.next(s)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},c=So(u)}}const Mr=new Rt,wi=new Rt,Le=new Rt,zr=new _;function Sc(t,e,n=.1){const{geometry:o,count:r}=t,a=new Float32Array(Math.ceil(r/e)*6);o.boundingBox||o.computeBoundingBox(),Mr.copy(o.boundingBox);for(let s=0,l=0;s<r;s+=e,l+=6){Le.makeEmpty();for(let i=s;i<Math.min(r,s+e);i++)t.getMatrixAt(i,zr),Le.union(wi.copy(Mr).applyMatrix4(zr));Le.expandByScalar(n),Le.min.toArray(a,l),Le.max.toArray(a,l+3)}return a}const G=new Rt,ho=new Rt;function Sa(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(G);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(G);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),ho.copy(e.boundingBox).expandByScalar(1),ho.isEmpty()||G.intersect(ho)),G}const xi=2;function kc(t,e=new Rt){return t==null||t.traverse(n=>{var r;if(!n.isMesh||!(n.layers.mask&xi))return;n.updateWorldMatrix(!0,!1);const o=(r=n.clusters)==null?void 0:r.boxes;if(o!=null&&o.length){G.makeEmpty();for(let a=0;a<o.length;a+=6)G.min.set(Math.min(G.min.x,o[a]),Math.min(G.min.y,o[a+1]),Math.min(G.min.z,o[a+2])),G.max.set(Math.max(G.max.x,o[a+3]),Math.max(G.max.y,o[a+4]),Math.max(G.max.z,o[a+5]))}else Sa(n);G.isEmpty()||e.union(G.applyMatrix4(n.matrixWorld))}),e}const ka=.6,Aa=60,Ce=new Rt,Tt=new pt,bt=new Map,Ee=new Set,mo=[],bi=new Set,Be={edge:null,below:null};let kt=null;function Ta(t){var n;const e=We&&((n=Be.edge)==null?void 0:n.call(Be,t));return e?(((kt==null?void 0:kt.x)!==t.x||kt.y!==t.y||kt.z!==t.z)&&(kt={x:t.x,y:t.y,z:t.z,planes:hi([t.x,t.y,t.z],e)}),kt.planes&&kt):kt=null}const ve=new Set,po=new Oo,Mi=new _;let et,La,Ko=0,xe=0,kn=0,Ao=0,To=!1,Sr=-1,An=-1/0,nn="",me=[],J=[],Ca=!0,We=!1,pe,kr=0,Tn=60,Pa=0;const zi=16,le=[0,0,0,0,0],un=[0,0,0,0,0],Ln=(t,e)=>{const[n,o,r,a,s]=le,[l,i,c,u,h]=un,f=r+c*t,d=Math.max(0,a+u*t);return e.set(n+l*t+Math.sin(f)*d,s+Math.max(0,h*t),o+i*t+Math.cos(f)*d)},Ar=4;function Si(t,e,n){const o=n-kr;if(!o)return;const r=t.x-e.x,a=t.z-e.z,s=Math.hypot(r,a),l=s>.5?[e.x,e.z,Math.atan2(r,a),s,t.y]:[t.x,t.z,le[2],0,t.y],i=o>0&&o<200&&Ln(0,Tt).distanceTo(t)<Ar&&Math.hypot(e.x-le[0],e.z-le[1])<2*Ar;for(let c=0;c<5;c++){let u=l[c]-le[c];c===2&&(u-=2*Math.PI*Math.round(u/(2*Math.PI))),un[c]=i?un[c]+(u/o-un[c])*.5:0,le[c]=l[c]}kr=n}async function Ac(){const t=await Un("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=li();if(e.byteLength!==n.length*(F/ci)**2)throw Error("solids.bin belongs to other tiles");La=new Set(n),et=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-BelGHKvJ.js",import.meta.url),{type:"module"});const o=n.map(r=>{const[a,s]=Os(r);return{key:r,column:a,row:s}});et.postMessage({solids:e,tiles:o},[e]),et.onmessage=({data:r})=>{if(To=!1,Tn+=(Math.min(500,Math.max(0,performance.now()-Pa))-Tn)*.3,r.epoch!==Ko||r.turn<Ao)return void(pe=r.slopes);r.meshes=[];for(const[a,s]of bt)s.first<r.hidden.length&&r.hidden[s.first]&&!a.children.length&&r.meshes.push(a);if(J=[r,...J],J.length>zi){const{x:a,z:s}=Ln(0,Tt),l=c=>(c.x-a)**2+(c.z-s)**2,i=J.reduce((c,u)=>l(u)>l(c)?u:c);J.splice(J.indexOf(i),1),pe=i.slopes}},et.onerror=()=>{et=void 0,J=[]}}const Fa={hidden:0,late:0,unready:0};globalThis.hslStart&&(globalThis.hslStart.houses=Fa);const Ra=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function ki(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,r=new Float32Array((o+1)*6),a=Sa(t).applyMatrix4(n);if(a.min.toArray(r,0),a.max.toArray(r,3),!r.every(Number.isFinite))return 0;const s=n.elements;if(s[0]===1&&s[5]===1&&s[10]===1&&!s[1]&&!s[2]&&!s[4])for(let c=0;c<o*6;c++)r[c+6]=e.boxes[c]+s[12+c%3];else for(let c=0;c<o;c++)Ce.min.fromArray(e.boxes,c*6),Ce.max.fromArray(e.boxes,c*6+3),Ce.applyMatrix4(n),Ce.min.toArray(r,c*6+6),Ce.max.toArray(r,c*6+9);const l={first:xe,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:r.slice(0,6),pose:new _().copy(n),seen:An};return xe+=o+1,bt.set(t,l),ve.add(t),me.push({first:l.first,boxes:r}),o+1}function Ai(t){for(let e=t;e;e=e.parent)if(!e.visible)return!1;return!0}function Ti(){let t=0;for(const e of Ee)if(Ee.delete(e),!bt.has(e)&&Ai(e)&&(t+=ki(e)),t>3e3)break}function Lo(t,e){bt.delete(t),kn+=e.size,ve.delete(t),t.veilAt=-1}function Li(t,e){An=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const r=bt.get(o);if(r){if(r.seen=e,Ra(r,o)||(Lo(o,r),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Ee.add(o)};t.traverse(n);for(const o of bi)n(o);for(const[o,r]of bt)r.seen!==e&&Lo(o,r);for(const o of Ee)o.veilAsked!==e&&Ee.delete(o);kn>2e4&&kn>xe/2&&Ci()}function Ci(){for(const[t,e]of bt)Lo(t,e);Ko++,xe=kn=0,me=[],J=[]}const on=new pt,ie=new pt,Pi=({x:t,z:e,top:n,hidden:o},r,a)=>o.length>=xe&&(r.x-t)**2+(r.z-e)**2<=a*a&&n>=r.y&&n<r.y+3*ka;function Fi(t){function e(n,o=.9*Jt){for(let r=0;r<J.length;r++)if(Pi(J[r],n,o))return!0;return!1}for(let n=Tn;n<=Tn+400;n+=8)if(!e(Ln(n,on))){Tt.copy(on);for(let o=n+4;o<n+400&&(Ln(o,ie),!((ie.x-on.x)**2+(ie.z-on.z)**2>(.8*Jt)**2));o+=4)Tt.set(ie.x,Math.max(Tt.y,ie.y),ie.z);return!0}return Tt.copy(t),!e(t,.35*Jt)}function Tc(t,e,n,o,r,a=t){if(!et)return;Si(t,a,r);const s=[...o].filter(f=>La.has(f)),l=s.join(),i=l!==nn;if(i&&nn&&!nn.split(",").every(f=>s.includes(f))&&(J=[],Ao++),To||t.y>Aa||((Sr!==n||r-An>2e3)&&r-An>300&&(Sr=n,Li(e,r)),Ti(),!Fi(t)&&!i&&!me.length))return;const{x:c,z:u}=Tt,h=Tt.y+ka;To=!0,Pa=r,et.postMessage({epoch:Ko,turn:Ao,x:c,top:h,z:u,things:me,standing:i?s:void 0,back:pe},[...me.map(({boxes:f})=>f.buffer),...pe?[pe.buffer]:[]]),pe=void 0,nn=l,me=[]}const Co=[];function Ri(t){var e;po.setFromProjectionMatrix(Mi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of ve)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,po))??po.intersectsObject(n))&&Co.push(n)}const ji=({x:t,top:e,z:n},o)=>(o.x-t)**2+(o.z-n)**2<=Jt*Jt&&o.y<=e;function ja(t){let e;for(const n of J)if(ji(n,t)&&(e??(e=n),n.hidden.length>=xe)){e=n;break}return e}const Z=new Float64Array(6);function Ii(t){const e=et&&Ta(t);if(e){const r=(a,s,l,i,c,u=c)=>Be.below(a,s,l)?!1:(Z[0]=a-c,Z[1]=l,Z[2]=s-u,Z[3]=a+c,Z[4]=i,Z[5]=s+u,Vn(e.planes,Z));return r.table=e,r}const n=et&&Ca&&We&&ja(t);if(!n||t.y<Ht(t.x,t.z))return;const o=(r,a,s,l,i,c=i)=>(Z[0]=r-i,Z[1]=s,Z[2]=a-c,Z[3]=r+i,Z[4]=l,Z[5]=a+c,fi(n.slopes,n.x,n.top,n.z,Z));return o.table=n,o}function Ei(t,e,n){var l,i;We=!((l=t.absent)!=null&&l.call(t));const o=Tt.setFromMatrixPosition(e.matrixWorld),r=et&&Ta(o),a=!r&&et&&Ca&&We&&ja(o),s=o.y<Ht(o.x,o.z);if(!r&&et&&!s&&o.y<=Aa&&Fa[a?"hidden":We?"late":"unready"]++,!r&&(!a||s))return n();for(const c of r?bt.keys():a.meshes){const u=bt.get(c);r&&(c.children.length||!Vn(r.planes,u.box)||Be.below((u.box[0]+u.box[3])/2,(u.box[2]+u.box[5])/2,u.box[1]))||!r&&(!u||a.hidden[u.first]!==1||c.children.length)||!c.visible||!u||ve.has(c)||!Ra(u,c)||((i=t.knows)==null?void 0:i.call(t,c))===!1||(c.visible=!1,mo.push(c))}ve.size&&Ri(e),I.table=r?null:a.hidden,I.planes=r?r.planes:null,I.camera=e,I.hides=Ii(o);try{return n()}finally{for(I.table=I.planes=I.hides=null;mo.length;)mo.pop().visible=!0;for(const c of Co)ve.delete(c)&&(c.veilAt=bt.get(c).first+1);Co.length=0}}const yo=8,Bi=256,Wi=4,Ia=t=>t.elements??(ArrayBuffer.isView(t)?t:null);function Cn(t){if(t===null||typeof t!="object")return t;if(t.isTexture)return{texture:t,version:t.version};const e=Ia(t);return e?e.slice():Array.isArray(t)?t.map(Cn):t.toArray?t.toArray([]):Object.fromEntries(Object.entries(t).map(([n,o])=>[n,Cn(o)]))}const Tr=[];function Po(t,e){if(e===null||typeof e!="object")return Object.is(t,e);if(t===null||typeof t!="object")return!1;if(e.isTexture)return t.texture===e&&t.version===e.version;let n=Ia(e);if(!n&&!Array.isArray(e)&&e.toArray&&(Tr.length=0,n=e.toArray(Tr)),n)return Xo(t,n);if(Array.isArray(e))return t.length===e.length&&e.every((o,r)=>Po(t[r],o));for(const o in e)if(!Po(t[o],e[o]))return!1;return!0}function Xo(t,e){if(t===e)return!0;if(!t||!e||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function Ea(t,e){var r,a,s;if(e.length=0,e.push(t.visible,t.children.length),!t.visible)return e;if(t.matrixAutoUpdate){const{position:l,quaternion:i,scale:c}=t;e.push(l.x,l.y,l.z,i.x,i.y,i.z,i.w,c.x,c.y,c.z)}const{geometry:n,material:o}=t;if(!n)return e;Object.hasOwn(t,"onBeforeRender")||e.push(n.drawRange.start,n.drawRange.count),e.push(n,t.veilAt,n.instanceCount,t.count,(r=n.index)==null?void 0:r.version,(a=t.instanceMatrix)==null?void 0:a.version,(s=t.instanceColor)==null?void 0:s.version);for(const l in n.attributes){const i=n.attributes[l];e.push(i,(i.data??i).version)}if(Array.isArray(o))for(const l of o)e.push(l,l.version,l.visible,l.opacity);else e.push(o,o.version,o.visible,o.opacity);return e}function Di(t){const e=[];return(function n(o){if(e.push([o,Ea(o,[])]),o.visible)for(const r of o.children)n(r)})(t),e}const Yn=({at:t,step:e,of:n,most:o,three:r})=>[4*t,4*(t+e*(o-1)+(r?11:n))];function Lr(t,e,n,o){const r=[],a=new Map,{skipped:s}=e,l=Object.hasOwn(t,"renderBufferDirect"),{renderBufferDirect:i}=t;t.renderBufferDirect=function(f,d,m,p,y,g){const w=r.length;i.call(t,f,d,m,p,y,g);const{uniforms:k,uniformsList:x,currentProgram:M}=t.properties.get(p);for(let v=w;v<r.length;v++)Object.assign(r[v],{uniforms:k,uniformsList:x,object:y,program:M})},e.tape=r;try{o()}finally{e.tape=null,l?t.renderBufferDirect=i:delete t.renderBufferDirect}if(!r.length||r.mixed||e.skipped!==s)return null;for(let f=0;f<r.length;f++){const d=r[f],m=r[f-1];if(!d.uniformsList&&(m==null?void 0:m.p)===d.p&&Object.assign(d,{uniforms:m.uniforms,uniformsList:m.uniformsList,object:m.object,program:m.program}),!d.uniformsList)return null;a.has(d.uniformsList)||a.set(d.uniformsList,{uniforms:d.uniforms,p:d.p,entries:[]}),a.get(d.uniformsList).entries.push(d)}const c=new Map;for(const[f,{uniforms:d,p:m,entries:p}]of a)for(const y of f){const g=d[y.id];if(!g)continue;let w=c.get(g);if(w||c.set(g,w={uniform:g,was:Cn(g.value),uses:[],own:!1}),y.seq||y.addr.sampler){w.uses.push(null);continue}const[k,x]=Yn(y.addr),M=p[0].raw;for(const{raw:v}of p)for(let z=k;z<x;z++)v[z]!==M[z]&&(w.own=!0);w.uses.push({setter:y,p:m,entries:p,from:k,to:x})}const u=Di(n),h=u.map(([f])=>f).filter(f=>f.userData.tick).map(f=>({object:f,at:f.matrixWorld.clone(),entries:r.filter(d=>d.object===f)}));return Object.assign(r,{shared:[...c.values()].filter(f=>!f.own),nodes:u,ticking:h,table:I.table,planes:I.planes})}const vo=new _,Oi=new ms;function _i({object:t,p:e,program:n,raw:o},r,a){const{map:s}=n.getUniforms();vo.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);for(const[l,i]of[["modelViewMatrix",vo],["normalMatrix",Oi.getNormalMatrix(vo)],["modelMatrix",t.matrixWorld]])if(s[l]){s[l].setValue(r,i);const[c,u]=Yn(s[l].addr);o.set(e.raw.subarray(c,u),c)}}const $i=[],qi=({held:t})=>{for(const[e,n]of t??[])if(e.gpu!==n)return"card"};function Ui(t,e,n){if(t.table!==I.table||t.planes!==I.planes)return"hidden";for(const[o,r]of t.nodes)if(o.isLOD&&o.autoUpdate&&o.update(n),!Xo(r,Ea(o,$i)))return"object";for(const o of t.ticking)if(o.object.userData.tick(),!o.at.equals(o.object.matrixWorld)){o.at.copy(o.object.matrixWorld);for(const r of o.entries)_i(r,e,n)}for(const o of t.shared){const{value:r}=o.uniform;if(!Po(o.was,r)){if(o.uses.includes(null))return"picture";o.was=Cn(r);for(const{setter:a,p:s,entries:l,from:i,to:c}of o.uses){a.setValue(e,r);const u=s.raw.subarray(i,c);for(const{raw:h}of l)h.set(u,i)}}}}const Ni=({program:t},e)=>{var n;return(n=t==null?void 0:t.getUniforms().seq.find(({addr:o})=>{if(!o||o.sampler)return!1;const[r,a]=Yn(o);return e>=r&&e<a}))==null?void 0:n.id};function Gi(t,e){if(t.length!==e.length)return[`${t.length} draws, now ${e.length}`];const n=new Set;return t.forEach(({d:o,raw:r},a)=>{var l,i,c,u;const s=e[a];for(const h of["pipeline","group","index","instances"])o[h]!==s.d[h]&&n.add(h);for(const h of["buffers","ranges","some"])Xo(o[h],s.d[h])||n.add(h);for(let h=0;h<r.length;h++)r[h]!==s.raw[h]&&n.add(((l=s.uniformsList.find(({addr:f})=>{if(!f||f.sampler)return!1;const[d,m]=Yn(f);return h>=d&&h<m}))==null?void 0:l.id)??`${Ni(s,h)} of ${((i=s.object)==null?void 0:i.name)||((u=(c=s.object)==null?void 0:c.parent)==null?void 0:u.name)||"an object"}`)}),[...n]}function Hi(t,e,n,o=t.getContext()){let r=null,a=0,s=0,l=yo,i=!1;const c=new Dn(new _o,n);return c.geometry.setDrawRange(0,-1),c.frustumCulled=!1,c.onBeforeRender=()=>{i=o.replay(r)},{draw(u,h){var d;const f=()=>t.render(e,u);if(!o.replay)return f();if(!h)return r=null,s=0,l=yo,f();if(s>0)return s--,f();if(r){const m=qi(r)??Ui(r,o,u);if(!m&&!o.checkKept&&(i=!1,t.render(c,u),i)){a++;return}if(!m&&o.checkKept){const p=Lr(t,o,e,f);return o.checkKept(p?Gi(r,p):["no list"],r)}if((d=o.checkKept)==null||d.call(o,[],null,m),a<Wi?(s=l,l=Math.min(Bi,2*l)):l=yo,r=null,s)return f()}r=Lr(t,o,e,f),a=0}}}const Cr=new WeakSet;let Pr=-1/0;async function Vi(t,e,n=4e3){const o=performance.now()+n;for(let r;(r=performance.now())<o&&t.info.programs.includes(e);){if(Cr.has(e))return!0;r-Pr>6&&e.isReady()&&(Pr=r,e.getUniforms()&&Cr.add(e)),await new Promise(requestAnimationFrame)}return!1}async function Pn(t,e,n,o){const r=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(r)}await Promise.all(e.map(({material:u})=>Vi(t,t.properties.get(u).currentProgram)));const a=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),l=o?o.scissor.clone():t.getScissor(new pn),i=(u,h,f,d,m)=>{o?(o.scissorTest=u,o.scissor.set(h,f,d,m)):(t.setScissorTest(u),t.setScissor(h,f,d,m))},c=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...l),t.autoClear=a,t.setRenderTarget(c)}await t.getContext().whole()}class Zi extends ps{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Ve=new Zi;let Fn=0;function Ye(){Fn++}const Lc=()=>Fn;Ve.addEventListener("childadded",Ye);Ve.addEventListener("childremoved",Ye);const Ki=24;function Xi(){return Et.value?18:34}const gt=new pt;function Yi(t,e,n,o,r){const a=t.matrixWorld.elements,s=t.projectionMatrix.elements,l=1/s[0],i=1/s[5],c=Math.abs(a[9])+Math.abs(a[1])*l+Math.abs(a[5])*i;gt.subVectors(t.position,e);const u=Math.abs(gt.x*a[0]+gt.y*a[1]+gt.z*a[2]),h=Math.abs(gt.x*a[4]+gt.y*a[5]+gt.z*a[6]),f=Math.abs(gt.x*a[8]+gt.y*a[9]+gt.z*a[10]),d=(t.position.y-150)/c-f;return Math.max(n*(u/l+f),o*(h/i+f))<2*(r-2)*d}function Qi(){}function Ji({child:t}){t.updateMatrixWorld(!0),Ye()}function Cc(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Qi,t.addEventListener("childadded",Ji),t.addEventListener("childremoved",Ye)}let S;function Fr(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Ot:yn,t.blendDstAlpha=e?yn:Ot}const Rr=new $o,tl=t=>t.sceneSamples?.75:0;function Ba(){const t=new qo(1,1,{depthTexture:new Ur(1,1,ys),minFilter:jt,magFilter:jt}),e=new _o;e.setAttribute("position",new Nr([-1,-1,0,3,-1,0,-1,3,0],3));const n=new Dn(e,new On({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new $e},border:{value:0},cubic:{value:!1},toOld:{value:new _},toNew:{value:new _},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:vs,alphaToCoverage:!0,blending:Gr,blendSrc:Ot,blendDst:yn,blendSrcAlpha:yn,blendDstAlpha:Ot}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new _,view:new _,stamp:-1/0,lens:new gs,eye:new pt,orientation:new Hr,previous:new _,current:new _,remaining:0}}async function Pc(t,e,n,o){S||(S=Ba(),e.add(S.copy)),o!==null&&await Pn(t,[S.copy],n,S.target),o!==void 0&&await Pn(t,[S.copy],n,o)}function Fc(t){S!=null&&S.borrowed&&S.full===t&&(S.version=-1)}function jr(t,e,n,o,r,a=!1){const{copy:s,target:l}=S,{uniforms:i}=s.material;try{t.setRenderTarget(o||l);const c=t.getClearAlpha();t.getClearColor(Rr),t.setClearColor(0,i.ground.value=tl(t));try{Ei(t,n,()=>(S.kept??(S.kept=Hi(t,Ve,s.material))).draw(n,a))}finally{t.setClearColor(Rr,c)}o&&!r&&(t.setRenderTarget(l),i.image.value=o.texture,i.depths.value=o.depthTexture,s.visible=!0,Fr(s.material,!0),t.render(s,e))}catch(c){throw S.version=-1,c}finally{t.setRenderTarget(o),s.visible=!1,Fr(s.material,!1),i.image.value=l.texture,i.depths.value=l.depthTexture,s.material.uniformsNeedUpdate=!0}}function Rc(t,e,n,o,r=null,a=!1,s=490,{width:l,height:i,part:c,renew:u}=t.domElement){var C;S||(S=Ba(),e.add(S.copy));const{copy:h,target:f,projection:d,view:m}=S,p=h.material.uniforms,y=!!r&&a,g=r?a?Xi():0:Et.value?0:Ki,w=l+2*g,k=i+2*g,x=r?l:w,M=r?i:k,v=S.full===r&&S.day===Et.value&&S.sky===oe()&&S.version===Fn&&S.border===g&&f.width===x&&f.height===M&&d.equals(n.projectionMatrix)&&o>=S.stamp,z=v&&m.equals(n.matrixWorldInverse),b=g?S.lens:n;if(g&&!z){b.copy(n,!1);const P=b.projectionMatrix.elements;P[0]*=l/w,P[5]*=i/k,P[8]*=l/w,P[9]*=i/k,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),S.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const L=a&&n.position.y>=500&&!((C=n.view)!=null&&C.enabled)&&(!!r||!Et.value),A=L&&v&&!z&&S.remaining>0&&o-S.stamp<37&&Math.abs(S.orientation.dot(n.quaternion))>.99999999&&S.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(r?2*(g-2):40)*(n.position.y-150)&&Yi(n,S.eye,l,i,g);p.fresh.value=!A,p.border.value=g,p.cubic.value=y&&Et.value,A?(S.remaining--,p.toOld.value.multiplyMatrices(S.previous,S.current.invert()),p.toNew.value.copy(p.toOld.value).invert()):z&&c&&r&&!g&&o-S.stamp<s?(u(c,n,S.lens,[r,f],l,i,()=>jr(t,n,S.lens,r,!1)),t.setRenderTarget(r)):(!z||o-S.stamp>=s)&&(S.borrowed=y,S.border=g,f.setSize(x,M),p.inverseSize.value.set(1/w,1/k),S.remaining=L?2:0,S.eye.copy(n.position),S.orientation.copy(n.quaternion),S.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),S.full=r,S.day=Et.value,S.sky=oe(),S.stamp=o,S.version=Fn,d.copy(n.projectionMatrix),m.copy(n.matrixWorldInverse),jr(t,n,b,r,y,z)),y&&(t.setRenderTarget(f),p.image.value=r.texture,p.depths.value=r.depthTexture,h.material.uniformsNeedUpdate=!0),Ve.visible=!1,h.visible=!0;try{return t.render(e,n),y?f:r}finally{Ve.visible=!0,h.visible=!1}}const Wa=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,stationGlass:.175,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),jc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ic=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Da=19,Ec=t=>t===Da?1.42:2.11,Oa=3,_a={value:[0,1,0]},Qn=new Vr(1,1);Qn.deleteAttribute("uv");Qn.deleteAttribute("normal");const $a=new On({uniforms:{season:os,crownRay:_a},depthTest:!1,depthWrite:!1,transparent:!0,side:Wn,forceSinglePass:!0,blending:Gr,blendSrc:Ot,blendDst:Ot,blendSrcAlpha:Ot,blendDstAlpha:Ot,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Da}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function el(){const t=new Zr(Qn,$a,1);return t.renderOrder=Wa.crownShade,t.setColorAt(0,new $o),t.frustumCulled=!1,t}function Bc(t){const e=new Zr(Qn,$a,0);return e.renderOrder=Wa.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(Oa),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let V=_e[0],Rn=2048,Wt=512;const rt=new Kr(-1,1,-1,1,1,600);rt.layers.set(1);rt.up.set(0,0,-1);const Zt=rt.clone();Zt.layers.set(Oa);const Yo=new Xr({side:Wn});Yo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Pe=t=>new qo(Rn,Rn,{format:_n,type:Yr,minFilter:jt,magFilter:jt,depthBuffer:!1,...t}),qa=new _o;qa.setAttribute("position",new Nr([-1,-1,0,3,-1,0,-1,3,0],3));const nl="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Qo(t,e){const n=new Dn(qa,new On({vertexShader:nl,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const Lt=65,ae=new vn(new Uint16Array(Lt*Lt),Lt,Lt,_n,Yr);ae.minFilter=ae.magFilter=jt;const K={shade:{value:null},leap:{value:new pt},metre:{value:1/V}},ee={ray:ft.sunRay.value,power:[0,0,0],air:[0,0,0]},Jo=Qo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:K.shade,leap:K.leap}),Ua=t=>Qo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:K.shade,metre:K.metre}),tr=Ua("min"),er=Ua("max"),be=new ws,nr=Qo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:K.shade}),Na=el();var $r;const or=!qr("bounce")&&(!Bn()||!!(($r=globalThis.location)!=null&&$r.search.includes("bounce")));let T,Ga,Ha,De=!0,Fo=0,Ro,D=0,H=0,R,fn=-1,ce,Re;const Ft=4,Me=2**(Ft*Ft)-1;let ge=Me,go=0;function ol(t){if(!t||!R)return Me;const e=o=>Math.max(0,Math.min(Ft-1,Math.floor(o/R.size*Ft)));let n=0;for(let o=e(t.min.z-R.z);o<=e(t.max.z-R.z);o++)for(let r=e(t.min.x-R.x);r<=e(t.max.x-R.x);r++)n|=1<<o*Ft+r;return n}function Ir(){D===1&&(De=!0,ge=Me),D=H=0}function Va(t){t&&R&&(t.max.x<R.x||t.min.x>R.x+R.size||t.max.z<R.z||t.min.z>R.z+R.size)||(ge|=ol(t),De=!0,Fo=performance.now(),Ro??(Ro=Fo))}const rl=5e3;let jn=1/0;function al(){var a;jn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:r}=T;for(const s of[t,...e])s.dispose();if(ge=Me,(a=r[1])==null||a.dispose(),r[1]=null,!wt.cityFrame.value.w&&!or)for(const s of[n,o])s.dispose()}function Za(t){Bn()&&(Rn=1024,Wt=256);const e=Promise.all([Jn(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),Jn(()=>import("./city-gather-CM4KS8Va.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:r,gatherWGSL:a}])=>{const s=n(t);return Object.assign(T,{work:s,gatherNumbers:r,gather:s.kernel({name:"city light",code:a(Lt)}),atlas:()=>s.texture(o,Wt*mn,Wt*ln/mn*1.5)}),T.gather.built}).catch(console.warn);T={city:Pe({depthBuffer:!0,minFilter:cr,magFilter:cr}),shades:[Pe(),Pe()],houses:Pe(),shown:Pe({format:Qr}),glow:[null,null],gather:null},Ga=Pn(t,[Jo,tr,er],be,T.shades[0]).then(()=>e).then(()=>Pn(t,[nr,Na],be,T.shown)).then(()=>{var n;Ha=!!((n=T.gather)!=null&&n.ready),jn=performance.now()}),or&&Jn(async()=>{const{bounce:n}=await import("./bounce-light-Crr6pujQ.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{rs.bounce=(o,r,a,s,l)=>n(o,r,a,s,l,il(),Ht(r.position.x,r.position.z))}).catch(console.warn)}function Wc(t){return T||Za(t),{linked:Ga,camera:be,casters:{material:Yo,camera:rt,target:T.city},draws:[[Jo,T.houses],[tr,T.houses],[er,T.houses],[nr,T.shown],[Na,T.shown]]}}let Ct,lt,ye;const wo=(t,e)=>t.every((n,o)=>n===e[o]);function Dc(t,e=2500){return lt==null||lt(),Ct=t,new Promise(n=>{const o=setTimeout(()=>lt==null?void 0:lt(),e);lt=()=>{clearTimeout(o),Ct=lt=void 0,n()}})}const sl=()=>ye&&ft.dayMix.value===1&&wo(ye.ray,ft.sunRay.value)&&wo(ye.sun,ft.sunPower.value)&&wo(ye.air,ft.skyPower.value),il=()=>(T==null?void 0:T.frame)&&D!==1&&{city:T.houses.texture,ground:ae,shade:wt.cityFrame.value.w?wt.cityShade.value:T.houses.texture,frame:T.frame,...ee};function ll(t,e=V){const n=t%Ft,o=Math.floor(t/Ft),r=e/Ft,a=n*r-e/2,s=e/2-o*r;return{column:n,row:o,left:a,right:a+r,bottom:s,top:s-r}}function cl(t,e){const n=Math.floor(Ht(t,e)/5)*5-5;R={x:t-V/2,z:e-V/2,size:V,base:Math.max(-4,Math.min(n,0))};for(let o=0,r=0;o<Lt;o++)for(let a=0;a<Lt;a++,r++)ae.image.data[r]=xs.toHalfFloat(Ht(R.x+a*V/(Lt-1),R.z+o*V/(Lt-1)));ae.needsUpdate=!0,rt.position.set(t,400,e),rt.lookAt(t,0,e),rt.updateMatrixWorld(),K.metre.value=1/V}function ul(t,e,n,o){const{column:r,row:a,left:s,right:l,bottom:i,top:c}=ll(n),u=Rn/Ft;Object.assign(rt,{left:s,right:l,bottom:i,top:c}),rt.updateProjectionMatrix();const{overrideMaterial:h,background:f,matrixWorldAutoUpdate:d}=e,m=t.getClearColor(new $o),p=t.getClearAlpha();e.overrideMaterial=Yo,e.background=null,t.setClearColor(0,1),T.city.viewport.set(r*u,a*u,u,u),T.city.scissor.copy(T.city.viewport),T.city.scissorTest=!0,t.setRenderTarget(T.city),o&&(e.matrixWorldAutoUpdate=!1);try{t.render(e,rt)}finally{e.matrixWorldAutoUpdate=d,t.setClearColor(m,p),Object.assign(e,{overrideMaterial:h,background:f})}}function fl(t){for(const[e,n,o]of[[tr,T.city,T.shades[0]],[er,T.shades[0],T.houses]]){const r=K.shade.value;K.shade.value=n.texture,t.setRenderTarget(o),t.render(e,be),K.shade.value=r}T.frame={...R}}function hl(){fn=Ct?-1:oe(),ye=Ct;const{ray:t,sun:e,air:n}=Ct??{ray:ft.sunRay.value,sun:ft.sunPower.value,air:ft.skyPower.value};ee.ray=[...t],ee.power=Array.from(e,o=>t[1]>0?.5*o:0),ee.air=Array.from(n,o=>.34*o)}function dl(t){const[e,n,o]=ee.ray,r=Math.max(.001,Math.hypot(e,o)),a=Math.max(.02,n)/r,s=R.size/_e[0],l=Math.min(11,Math.ceil(Math.log2(90/a/s)));let i=H?K.shade.value:T.houses.texture;const[c,u]=T.shades;for(const h=Math.min(l,H+2);H<h;H++){const f=H,d=l-1-f&1?c:u,m=s*2**f;K.shade.value=i,K.leap.value.set(e/r*m/R.size,o/r*m/R.size,m*a),t.setRenderTarget(d),t.render(Jo,be),i=d.texture}return K.shade.value=i,H<l?!1:(H=0,!0)}function ml(t,e){const{autoClear:n}=t,{background:o}=e,{size:r}=R;Object.assign(Zt,{left:-r/2,right:r/2,bottom:r/2,top:-r/2}),Zt.position.copy(rt.position),Zt.quaternion.copy(rt.quaternion),Zt.updateMatrixWorld(),Zt.updateProjectionMatrix(),_a.value=ee.ray,t.setRenderTarget(T.shown),t.render(nr,be),t.autoClear=!1,e.background=null;try{t.render(e,Zt)}finally{t.autoClear=n,e.background=o}}function hn(t){const e=[900,2e3];let n=_e.indexOf(V);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return _e[n]}function Er(t,e,n){const o=t-e,r=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+r)/n*4)*n/4}let jo=!1;function Oc(t,e,n,o,r,a,s,l=0){D?jn=performance.now():performance.now()-jn>rl&&al(),s?{x:n,z:o,range:r}=s:jo&&Math.max(Math.abs(n-ce),Math.abs(o-Re))>V/8&&Ir(),jo=!!s,D&&hn(r)!==V&&Ir();for(let i=0;i<3;i++)if(yl(t,e,n,o,r,a,l,i>0),!D||!wt.cityFrame.value.w||wt.cityFrame.value.w===1/V)return}function pl(t,e,n){const o=n/2/F,r=t/F,a=e/F;return hr(r-o,a-o)&&hr(r+o,a+o)}function yl(t,e,n,o,r,a,s,l){var u,h,f;const i=!ft.dayMix.value&&!Ct;if(i&&(!or||hn(r)!==_e[0]&&!D)||!D&&!pl(n,o,hn(r))||(T||Za(t),!Ha)||jo&&D===2+ln)return;const c=t.getRenderTarget();if(!D){const d=hn(r),m=d/16,p=ce===void 0||d!==V||Math.max(Math.abs(n-ce),Math.abs(o-Re))>m,y=performance.now(),g=De&&s&&y-(Ro??(Ro=y))<s,w=!g&&y-Fo>(R?400:0);if(!R&&g||a&&R&&d===V)return;if(De&&w||p)p&&(ce=Er(n,ce,m),Re=Er(o,Re,m),V=d,ge=Me),De=!1,go=ge||Me,ge=0,Ro=void 0,D=1;else{if(i)return;if(Ct?ye!==Ct:fn!==oe()){if(!Ct&&sl())return void(fn=oe());D=2}else return void(lt==null?void 0:lt())}}if(D===1){for(H||(cl(ce,Re),t.initTexture(ae));!(go>>H&1);)H++;ul(t,e,H++,l),go>>H||(H=0,fl(t),D=i?0:2,i&&(fn=-1,(h=wt.cityGlow).value??(h.value=(u=T.glow)[0]??(u[0]=T.atlas()))))}else if(D===2)H||hl(),dl(t)&&(D=3);else{const d=D-3,{work:m,gather:p,gatherNumbers:y}=T,g=(f=T.glow)[1]??(f[1]=T.atlas()),w=m.numbers(y({level:d,cells:Wt,frame:R,...ee}));if(p.run([{bind:[g,T.houses.texture,K.shade.value,ae,m.soft,w],groups:[Wt/8,Wt/8]}]),++D===3+ln){D=0,T.glow.reverse();const k=Wt*ln/mn;wt.cityGlow.value&&m.copy(T.glow[1-T.glow.indexOf(g)],g,0,k,Wt*mn,k/2),wt.cityGlow.value=g,ml(t,e),wt.cityShade.value=T.shown.texture,wt.cityFrame.value.set(R.x,R.z,R.base,1/R.size),Ye()}}t.setRenderTarget(c)}const vl=3,gl=3,ne=vl*gl,In={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(ne*4)},castBody:{value:new Float32Array(ne*4)},castRoof:{value:new Float32Array(ne*4)}},wl=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${ne}],castBody[${ne}],castRoof[${ne}];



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
}`;function _c(){In.castCount.value=0,In.castTop.value=-1e4}const Br=3.27;function $c({x:t,z:e,yaw:n,level:o,slope:r,hinges:a,layout:s,strength:l}){if(l<=0)return;const{castCount:i,castTop:c,castPose:u,castBody:h,castRoof:f}=In,d=s.length/2,m=Math.tan(r),p=s.rail;c.value=Math.max(c.value,o+Br+d*Math.abs(m));const y=p?[-d,p.front.pivot,p.rear.pivot,d]:[-d,d];for(let g=1;g<y.length&&i.value<ne;g++){const w=(y[g-1]+y[g])/2,k=(y[g]-y[g-1])/2,x=ks(p,w),M=x&&(a==null?void 0:a[x.lane])||0,v=(x==null?void 0:x.pivot)??0,z=Math.sin(M)*(w-v),b=Math.cos(M)*(w-v)+v,L=Math.cos(n),A=Math.sin(n),C=4*i.value++;u.value.set([t+L*z+A*b,e-A*z+L*b,Math.cos(n+M),Math.sin(n+M)],C),h.value.set([s.width/2,k,o-b*m,m],C),f.value.set([Br,Math.hypot(s.width/2,k),l,0],C)}}const E=new Kr(-1,1,1,-1,.5,2400),Io=new pt,Eo=new Hr,rr=new _;E.layers.set(1);let dn;const qc=t=>{dn=t};let Wr;function xl(){if(Wr===oe())return;Wr=oe();const[t,e,n]=ft.sunRay.value;Io.set(t,Math.max(e,.05),n).normalize(),E.position.copy(Io),E.lookAt(0,0,0),Eo.copy(E.quaternion).invert(),rr.makeRotationFromQuaternion(Eo),Mt=!0}const ar=new Xr({side:Wn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Kt={sunScroll:{value:new $e},sunDepth:{value:null},sunMatrix:{value:new _},sunParams:{value:new pt(0,0,0)},sunSoft:{value:new $e},...In},bl=t=>`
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
${wl}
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
sunHit*=mix(1.,${as},snowCover);
#endif
}
`,Uc=bl(!1);function Ml(t,e,n,o,r){const a=t>0?8-t:0,s=e>0?8-e:0;t&&Bo(a,0,Math.abs(t),8,n,o,r),e&&Bo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,r)}function Bo(t,e,n,o,r,a,s){for(let l=e;l<e+o;){const i=l+a&7,c=Math.min(8-i,e+o-l);for(let u=t;u<t+n;){const h=u+r&7,f=Math.min(8-h,t+n-u);s(u,l,h,i,f,c),u+=f}l+=c}}let rn,an,Dr,Wo=850,Do=!1;function Ka(){const t=Bn()?1024:2048,e=new Ur(t,t,bs);return e.wrapS=e.wrapT=Mo,e.compareFunction=Ms,e.magFilter=e.minFilter=jt,new qo(t,t,{format:_n,depthTexture:e})}const Nc=()=>({material:ar,camera:E,target:q??Ka()});let q,Mt=!0,sr=!1,Ze,Ke,ut,Oe=-1/0;const Dt=new pt,ze=[],ir=[],je={x:0,y:0,w:0,h:0},Gc=t=>{t===ar?Mt=!0:Va()};function Hc(t=!1,e){t||Va(e),e?!Mt&&!e.isEmpty()&&(t?ir:ze).push(e.clone().applyMatrix4(rr)):t?sr=!0:Mt=!0}function Xa(t,e,n){let o=8,r=8,a=0,s=0;for(const{min:l,max:i}of ze){const c=Math.max(0,Math.floor((l.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),h=Math.max(0,Math.floor((l.y-e)/n-.01)),f=Math.min(8,Math.ceil((i.y-e)/n+.01));c>=u||h>=f||(o=Math.min(o,c),a=Math.max(a,u),r=Math.min(r,h),s=Math.max(s,f))}return o>=a?!1:(Object.assign(je,{x:o,y:r,w:a-o,h:s-r}),!0)}const Vc=t=>Oe>=t;function Zc(t,e,n,o,r,a=!1,s=0,l=a){const i=Kt.sunParams.value,c=ss(),u=Et.value&&ft.sunLight.value[0]>0;if(i.z=u?1-Jr.smoothstep(r,c?850:1900,c?1550:3e3):0,!i.z)return;xl();const h=Do&&r<Wo;if(!a&&!l&&(sr&&(Mt=!0),ze.push(...ir.splice(0))),a&&q&&ut&&!h&&!Mt){performance.now()-Oe>=Math.max(s,150)&&Or(t,e);return}q||(q=Ka(),q.width===1024&&(Wo=1300),i.x=1/q.width);const f=r<86||ut===160&&r<116,d=r>440||ut===1024&&r>=300,m=!c&&q.width>=2048&&r>(ut===2048?620:760),p=f?160:m?2048:d?1024:448,y=p/8;Dt.set(n,18,o).applyQuaternion(Eo);const g=Math.round(Dt.x/y)*y,w=Math.round(Dt.y/y)*y;if((!Mt||performance.now()-Oe<Math.max(s,150))&&!h&&Ze===g&&Ke===w&&ut===p){performance.now()-Oe>=Math.max(s,150)&&Or(t,e);return}Ya(t,e,g,w,p,r)}function Or(t,e){ze.length&&(Xa(Ze-ut/2,Ke-ut/2,ut/8)&&Ya(t,e,Ze,Ke,ut,1/0,!0),ze.length=0)}function Ya(t,e,n,o,r,a,s=!1){const l=Kt.sunParams.value,i=r/8,c=(n-Ze)/i,u=(o-Ke)/i,h=s||!Mt&&r===ut&&r>=1024&&Math.abs(n-rn)<=r&&Math.abs(o-an)<=r&&a>=Wo&&Math.abs(Dt.z-Dr)<400&&Math.abs(c)+Math.abs(u)===1&&!Xa(n-r/2,o-r/2,i);h||(rn=n,an=o,Dr=Dt.z,E.far=r>1024?6400:2400,Dt.set(n,o,Dt.z).applyQuaternion(E.quaternion),E.position.copy(Dt).addScaledVector(Io,E.far/2),E.updateMatrixWorld());const f=(n-rn)/i&7,d=(o-an)/i&7,m=n-rn-r/2,p=o-an-r/2,y=q.width/8;function g(z,b,L,A){E.left=m+z*i,E.bottom=p+b*i,E.right=E.left+L*i,E.top=E.bottom+A*i,E.updateProjectionMatrix()}function w(z,b,L,A,C,P){g(z,b,C,P),q.viewport.set(L*y,A*y,C*y,P*y),q.scissor.copy(q.viewport),q.scissorTest=C*P<64,t.setRenderTarget(q),t.render(e,E)}Mt=!1,!s&&!h&&(sr=!1,ir.length=0),ze.length=0,Oe=performance.now();const k=t.getRenderTarget(),x=e.overrideMaterial,M=e.background;let v;try{e.background=null,e.overrideMaterial=ar,r===160&&(v=dn==null?void 0:dn({a:n,b:o,width:r,texel:r/q.width,rays:rr}))&&(v.visible=!0),s?Bo(je.x,je.y,je.w,je.h,f,d,w):h?Ml(c,u,f,d,w):w(0,0,0,0,8,8),g(0,0,8,8),Kt.sunScroll.value.set(f/8,d/8),l.y=r/q.width*1.35,r>448||qr("soft")?Kt.sunSoft.value.set(0,0):Kt.sunSoft.value.set(.42/r,16/(E.far-E.near)),Kt.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),Do=s?Do:h,Ze=n,Ke=o,ut=r,Kt.sunDepth.value=q.depthTexture}catch(z){throw Mt=!0,z}finally{v&&(v.visible=!1),t.setRenderTarget(k),e.overrideMaterial=x,e.background=M}}const Qa={value:new pn},Qe=[.905,-.426,5.2];let Q=Qe,ct=Qe,it=Qe[2],xo;function Ja(){Qa.value.set(ct[0],ct[1],(.003+.00512*it)/.0296,Math.sqrt(it/Qe[2]))}Ja();function Kc({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Q=Qe;return}const n=t*Math.PI/180;Q=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:ct.slice(0,2),Math.min(18,Math.max(0,e))]}function zl(t){const e=xo===void 0?1/0:Math.min(.1,Math.max(0,t-xo));if(xo=t,ct===Q&&it===Q[2])return!1;const n=ct[0]*Q[0]+ct[1]*Q[1]<.985,o=n?0:Q[2];return it+=Math.min(Math.abs(o-it),1.6*e)*Math.sign(o-it),e===1/0&&(it=Q[2]),(!n||!it||e===1/0)&&(n?ct=Q:it===Q[2]&&(Q=ct=[ct[0],ct[1],it])),Ja(),ct===Q&&it===Q[2]}const Sl=`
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
${is}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,bo=4,ue={seaIce:fs,seaWind:Qa,waveField:{value:null},skyMirror:{value:null},lampPaths:{value:null},lampView:{value:new pn},lampEye:{value:new $e},ferries:{value:Array.from({length:bo},()=>new pn)},bends:{value:new Float32Array(bo)},speeds:{value:new Float32Array(bo)},boatCount:{value:0}};function Xc(t,e,n){zl(hs.value)&&ds();let o=0;for(const r of t){if(r.mode!=="ferry"||Math.hypot(e-r.x,n-r.z)>3800)continue;const a=(r.angle+(r.reverse?180:0))*Math.PI/180;if(ue.ferries.value[o].set(r.x,r.z,-Math.sin(a),Math.cos(a)),ue.bends.value[o]=r.bend||0,ue.speeds.value[o]=Jr.smoothstep(r.speed||0,.35,5.6),++o===ue.ferries.value.length)break}ue.boatCount.value=o}const kl=`
uniform vec3 skyFire;
${ls}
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
`;async function Al(){try{return await ra(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await Un("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Yc(t){const e=new vn(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=Mo,e.generateMipmaps=!0,e.anisotropy=Bn()?1:2,e.magFilter=jt,e.minFilter=zs,e.needsUpdate=!0,ue.waveField.value=e,Al().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const r=As(new vn(n,256,256,_n));r.wrapS=r.wrapT=Mo,r.generateMipmaps=!0,r.magFilter=jt,r.minFilter=Ss,r.needsUpdate=!0;const a=new Dn(new Vr(2,2),new On({depthWrite:!1,uniforms:{daylight:Et,grain:{value:r},...us},vertexShader:`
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
      ${Sl}
      ${kl}
      ${cs}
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
}`}));return a.renderOrder=100,a.frustumCulled=!1,t.add(a),r}const sn=192,En=new vn(new Uint8Array(sn*sn*4),sn,sn,Qr);En.minFilter=En.magFilter=jt;En.needsUpdate=!0;const Qc={lampField:{value:En},lampCorner:{value:new $e(1e6,1e6)}},Jc={points:null,count:0,from:0,to:0,turn:0},tu={walls:new Map,doors:new Map,stale:!1},eu=`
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
`;function Tl({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:r,groups:a,lanes:s,apron:l}){const{x:i,z:c,pixelsWide:u,pixelsHigh:h,metresPerPixel:f}=t,d=u*f,m=h*f,p=ke(i,c);if(ke(i+d,c+m)!==p)throw Error("Invalid market crop or multiple tiles");if(!l.patches.length||ke(l.x,l.z)!==p||l.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const y=[],g=Math.cos(e),w=Math.sin(e);for(const[v,z,b,L="south"]of a){const A=b.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");A.forEach((C,P)=>{for(let j=0;j<C.length;j++){const X=C[j];if(X===" ")continue;const Y=r[X];if(!Y||!["produce","textiles"].includes(Y.goods))throw Error("Unknown stall design "+X);const at=(j-(C.length-1)*.5)*n,Vt=(P-(A.length-1)*.5)*o,St=i+v*f+at*g+Vt*w,yt=c+z*f+Vt*g-at*w;if(!(St>=i&&St<i+d&&yt>=c&&yt<c+m))throw Error("Stall outside market crop");const It=P===0&&(A.length>1||L==="north")?-1:1;y.push({x:St,z:yt,canopy:Y,yaw:e,front:It,heading:e+(It<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const v of s){const[z,b,L,A]=v;if(v.length!==6||!v.every(Number.isFinite)||z===L&&b===A)throw Error("Invalid market lane");if(ke(z,b)!==p||ke(L,A)!==p)throw Error("Market lane outside tile")}function k(v,z,b,L,A){const C=A+Math.abs(b),P=A+Math.abs(L);if(v+C<=i||z+P<=c||v-C>=i+d||z-P>=c+m)return!1;const j=A*(Math.abs(b)+Math.abs(L));for(const X of y){const Y=X.x-v,at=X.z-z;if(Math.abs(Y)<C&&Math.abs(at)<P&&(!j||Math.abs(Y*L-at*b)<j))return!0}return!1}function x(v,z,b=1.92){return k(v,z,0,0,b)}function M({x:v,z,dx:b,dz:L,offset:A,length:C}){const P=b*C/2,j=L*C/2;return k(v+L*A+P,z-b*A+j,P,j,2.4)}return{tile:p,frame:{x:i,z:c,width:d,depth:m},apron:l,yaw:e,stalls:y,lanes:s,obstructed:x,crossesStalls:M}}const Ll={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},nu=Tl(Ll);export{ri as $,Zl as A,Vl as B,oc as C,kl as D,Ic as E,Qa as F,ra as G,Pn as H,Un as I,Es as J,Bs as K,Ds as L,Ws as M,Jc as N,ei as O,rc as P,ac as Q,Hc as R,dc as S,xc as T,di as U,Hn as V,Os as W,lc as X,sc as Y,fc as Z,Ys as _,Dc as a,uc as a$,bc as a0,kc as a1,pi as a2,bi as a3,ur as a4,hc as a5,In as a6,wl as a7,Lc as a8,ue as a9,ke as aA,U as aB,vc as aC,gc as aD,$s as aE,Pc as aF,Rc as aG,Xi as aH,Fc as aI,Ei as aJ,jl as aK,$t as aL,bo as aM,_c as aN,$c as aO,Il as aP,qc as aQ,Da as aR,sa as aS,Nt as aT,Ul as aU,Us as aV,mc as aW,ca as aX,I as aY,$ as aZ,pc as a_,tu as aa,aa as ab,Va as ac,Ve as ad,Ll as ae,bl as af,El as ag,Ii as ah,Bl as ai,No as aj,Kc as ak,il as al,ai as am,Be as an,Ue as ao,se as ap,gn as aq,Nl as ar,Ol as as,yc as at,Hl as au,na as av,_l as aw,$l as ax,ql as ay,_s as az,Sl as b,cc as b0,jc as b1,wc as b2,Bc as b3,zt as b4,mt as b5,Gl as b6,si as b7,Ns as b8,Ec as b9,Ye as ba,hr as bb,nc as bc,ic as bd,Cc as be,Gc as bf,Dl as bg,Yc as bh,oi as bi,Tc as bj,Zc as bk,Vc as bl,Oc as bm,Xc as bn,Ac as bo,Wc as c,Wa as d,Uc as e,Kt as f,zc as g,Ht as h,Sc as i,eu as j,nu as k,Qc as l,qn as m,Mc as n,Ql as o,Vi as p,B as q,Yl as r,Nc as s,F as t,Wl as u,Jl as v,tc as w,ec as x,Kl as y,Xl as z};
