const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-wEbvCNae.js","assets/three-DwJn2kg-.js","assets/bounce-light-DJ-RCCEV.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as It,O as oe,o as Xa,s as ft,K as jr,c as On,$ as qe,j as vn,k as fn,g as gt,a0 as Ya,P as Qa,a1 as Ja,a2 as ts,u as es,a3 as ns,q as os,a4 as rs,w as as,Q as ss}from"./three-DwJn2kg-.js";import{M as _,i as Ir,V as mt,D as _n,ck as Ft,ab as is,ah as $n,B as Bo,f as gn,C as Do,cr as ls,j as Wo,$ as jt,an as Er,ar as cs,F as Br,af as qn,Q as Wt,Z as wn,aX as Dr,aR as us,a as Ue,cB as Wr,ay as fs,b4 as Or,cp as _r,at as $r,cG as qr,aD as xn,bg as Un,H as Ur,cE as hs,ci as no,cK as ds,aB as Nr,a2 as ar,cj as Gr,aJ as ps,Y as wo,a7 as ms,m as ys,cL as vs}from"./core-ChOuTcgi.js";import re from"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import{i as gs,p as ws}from"./card-only-RD6dG7wJ.js";const xs=14,bs=9327,Ms=4742,zs=1216,ks=16,Ss=2,As={west:-4,east:4,north:-3,south:4},Ts={west:-23,east:17,north:-22,south:10},Oo={zoom:xs,originX:bs,originZ:Ms,tileSize:zs,terrainStep:ks,roofStep:Ss,bundledBounds:As,bounds:Ts},{zoom:Ne,originX:pt,originZ:Mt,tileSize:R,terrainStep:$,roofStep:Sl}=Oo,Hr=Object.freeze(Oo.bundledBounds),Al=R/2,N=Object.freeze(Oo.bounds),se=Object.freeze([N.west*R,N.east*R,N.north*R,N.south*R]),Ge=2**Ne,Nn=Ge/2,Ls=t=>(t/360*Ge+Nn-pt)*R,Cs=t=>(Nn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-Mt)*R,Ps=t=>Math.atan(Math.sinh(Math.PI*(1-(Mt+t/R)/Nn)))*180/Math.PI,Rs=t=>(t/R+pt-Nn)*360/Ge;function Tl(t,e){return[Ls(e),Cs(t)]}function Ll(t,e){return[Ps(e),Rs(t)]}function Gn(t,e){return pt+t+"-"+(Mt+e)}function Se(t,e){return Gn(Math.floor(t/R),Math.floor(e/R))}const Cl=Gn(0,0);function Fs(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=Ge||o>=Ge)throw new RangeError("Tile outside grid "+t);return[n-pt,o-Mt]}const Vr="/detail-index.pack";function js(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function Is(t,e,n=Vr){let o;return function(){return o??(o=e(n).then(async a=>{if(!a.ok)throw Error("Detail index HTTP "+a.status);const s=await a.json();Object.assign(t,s)}).catch(a=>{throw o=void 0,a}))}}var Rr;const qt=((Rr=re)==null?void 0:Rr[Vr])&&Is(re,Hn);function Pl(){qt==null||qt().catch(()=>{})}const Rl=()=>qt==null?void 0:qt();function Zr(t){return!re||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(re[t]??t.slice(1))}let Kr=!0;queueMicrotask(()=>{Kr=!1});async function Hn(t,e){var r,a;Kr&&await Promise.resolve(),qt&&!re[t]&&js(t)&&((r=e==null?void 0:e.signal)==null||r.throwIfAborted(),await qt(),(a=e==null?void 0:e.signal)==null||a.throwIfAborted());const n=Zr(t),o=await globalThis.fetch(n,e);return!re||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function sr(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const Es=3e4;async function Xr(t,e,n=[],o){o==null||o.throwIfAborted();const r=t();let a,s;try{return await new Promise((c,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),r.onmessage=({data:l})=>c(l),sr(r,i),a=setTimeout(()=>i(Error("Worker job timed out")),Es),e instanceof Promise?e.then(l=>{r.onmessage&&!(o!=null&&o.aborted)&&r.postMessage(l,n)}).catch(i):e!==void 0&&r.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(a),r.onmessage=null,sr(r,null),r.terminate()}}function Bs(t){const e=globalThis.__hslBoot,n=Zr(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function Ds(t){const e=await Bs(t);if(e)return e;const n=await Hn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function _o(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:r=>(r-t)/n,v:r=>(r-e)/o,x:r=>t+r*n,z:r=>e+r*o})}const Yr=_o(se[0],se[2],se[1]-se[0],se[3]-se[2]),Fl=_o(-3600,-7800,12e3),jl=_o(-2150,-1800,5200);function $o(t,e=Ne){const n=2**(Ne-e);return{size:R*n,scale:n,west:Math.floor((pt+t.west/R)/n),north:Math.floor((Mt+t.north/R)/n),east:Math.ceil((pt+t.x(1)/R)/n),south:Math.ceil((Mt+t.z(1)/R)/n)}}function Il(t){const e=$o(t),n=[];for(let o=e.north;o<e.south;o++)for(let r=e.west;r<e.east;r++){const a=r-pt,s=o-Mt;n.push({key:Gn(a,s),u:t.u(a*R),v:t.v(s*R),width:R/t.width,height:R/t.height})}return n}const bn=11,El=1024,Xt=$o(Yr,bn),Bl=Xt.size,Ut=Xt.scale,Dl={west:(Xt.west*Ut-pt)*R,east:(Xt.east*Ut-pt)*R,north:(Xt.north*Ut-Mt)*R},Ws=$o(Yr,bn-1);function Wl(t,e,n){const o=t===bn?Xt:t===bn-1?Ws:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function Qr(){const{west:t,north:e,east:n,south:o}=Xt,r=[];for(let a=t;a<n;a++)for(let s=e;s<o;s++){const c=a*Ut-pt,i=s*Ut-Mt;r.push({key:a+"-"+s,dx:c,dz:i})}return r}const Os=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Os,path:2,rail:3,transit:2});const B=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Ol=[B.road,B.junction,B.tram,B.railway,B.terminal,B.garden],_l=[B.pavement,B.kerb,B.tactile,B.zebra,B.line,B.hatch,B.border,B.speed30,B.exposedTram,B.junction],$l=30,ql=7.5,Ul=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Nl="Street strips",Gl=6,Hl=65536,Vl=1e3;new Set(Object.values(B));B.railway+"",B.terminal+"",B.kerb+"";const q=R/$,Ae=q+1;function Zl(t,e,n,o=new Float32Array(Ae*Ae)){for(let r=0;r<Ae;r++)for(let a=0;a<Ae;a++)o[r*Ae+a]=n(t*R+$*a,e*R+$*r);return o}function ir(t,e,n,o,r){return t+(e-t)*o+(n-t)*r}function Kl(t,e,n){const o=Math.floor(e/$)*$,r=Math.floor(n/$)*$,a=(e-o)/$,s=(n-r)/$,c=t(o+$,r),i=t(o,r+$);return a+s<=1?ir(t(o,r),c,i,a,s):ir(t(o+$,r+$),i,c,1-a,1-s)}const ht=(N.east-N.west)*q+1,He=(N.south-N.north)*q+1;function oo(t){const e=new Int8Array(t),n=new Int16Array(He*ht);let o=0;for(let a=0;a<He;a++){let s=0,c=0;for(let i=a*ht;i<(a+1)*ht;i++){const l=a?n[i-ht]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+l-c+u,c=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const r=new Map;for(const{dx:a,dz:s}of Qr())r.set(a+","+s,na(n,a,s));return{heights:n,regions:r}}const Jr=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,ta=12,ea=q*Ut/4;function na(t,e,n,o){const r=ea+1,a=new Float32Array(r*r);if(!t&&!o)return a.fill(-2);const s=(e-N.west)*q,c=(n-N.north)*q,i=new Int16Array(r+1);i.fill(32767);for(let l=-1;l<r;l++){const u=c+l*4,d=Math.max(u,0),f=Math.min(He-1,u+4);let h=32767;for(let p=-1;p<r;p++){const m=s+p*4,y=Math.max(m,0),w=Math.min(ht-1,m+4);let x=32767;for(let v=d;v<=f;v++){if(o){for(let g=y;g<=w;g++)x=Math.min(x,qo(o,g,v));continue}const k=v*ht+w;for(let g=v*ht+y;g<=k;g++)x=Math.min(x,t[g])}const A=Math.min(i[p+1],x);i[p+1]=x,p>=0&&l>=0&&(a[l*r+p]=Math.min(A,h)*.1-(Jr(e*q+p*4,n*q+l*4)?ta:2)),h=A}}return a}const _s=Math.ceil(ht/8);function qo(t,e,n){const o=(n>>3)*_s+(e>>3),r=t.address[o];if(!r)return t.base[o];const a=(n&7)*8+(e&7);return r>0?t.base[o]+t.bytes[(r-1)*64+a]:t.full[(-r-1)*64+a]}const fe=4,ot=fe*q+4,D=ot*2+1;(-N.north*q-ot)*ht+-N.west*q-ot;const je=2,Kt=(fe-je)*q,he=D-Kt,$s=[[Kt,Kt,he,he]],qs=[[0,0,D,Kt],[0,Kt,Kt,he],[he,Kt,D,he],[0,he,D,D]];function oa(t,e,n=new Int16Array(D*D)){const o=new Int8Array(t);let r=0;for(const[a,s,c,i]of e)for(let l=s;l<i;l++){let u=0,d=0;for(let f=l*D+a,h=l*D+c;f<h;f++){const p=l>s?n[f-D]:0;let m=o[r++];m===-128&&(m=o[r++]&255|o[r++]<<8),u=n[f]=m+u+p-d,d=p}}if(r!==o.length)throw Error("Invalid centre grid");return n}function Us(t){const e=new Map,n=ea+1,o=new Float32Array(n*n).fill(-2);for(const{dx:r,dz:a}of Qr()){if(r>=fe||r+Ut<=-fe||a>=fe||a+Ut<=-fe){e.set(r+","+a,o);continue}const s=o.slice();e.set(r+","+a,s);for(let c=0;c<n;c++){const i=a*q+c*4;if(!(Math.abs(i)>ot-4))for(let l=0;l<n;l++){const u=r*q+l*4;if(Math.abs(u)>ot-4)continue;let d=32767;for(let f=-4;f<=4;f++){const h=(ot+i+f)*D+ot+u;for(let p=h-4;p<=h+4;p++)d=Math.min(d,t[p])}s[c*n+l]=d*.1-(Jr(u,i)?ta:2)}}}return e}const Ot=8,Et=new Map,Mn=(t,e)=>(t+32768)*65536+e+32768;let ra=0;const Ns=()=>ra;function Xl(t,e){const n=[],o=[],r=new Map,a=new Map,s=[];function c(h,p,m){const y=h*65536+m,w=r.get(y);for(let A=w;A!==void 0;A=s[A]){const v=A*3;if(n[v]===h&&n[v+1]===p&&n[v+2]===m)return A}const x=n.length/3;return n.push(h,p,m),s.push(w),r.set(y,x),x}for(const h of t)if(h!=null&&h.treads)for(let p=0;p<h.treads.length;p+=2)for(let m=h.treads[p];m<h.treads[p+1];m+=3){const{xyz:y,index:w}=h,x=3*w[m],A=3*w[m+1],v=3*w[m+2],k=y[x],g=y[x+1],b=y[x+2],M=y[A],L=y[A+1],S=y[A+2],C=y[v],P=y[v+1],I=y[v+2];if(g<Math.max(0,e(k,b))&&L<Math.max(0,e(M,S))&&P<Math.max(0,e(C,I)))continue;const X=M-k,Q=S-b,yt=C-k,Ht=I-b,st=Math.abs(X*Ht-Q*yt),zt=L-g,W=P-g,kt=Math.hypot(zt*Ht-Q*W,st,X*W-zt*yt);if(st<1e-4||st<.5*kt)continue;const J=o.length/3;o.push(c(k,g,b),c(M,L,S),c(C,P,I));const Ha=Math.floor(Math.min(k,M,C)/Ot),Va=Math.floor(Math.max(k,M,C)/Ot),Za=Math.floor(Math.min(b,S,I)/Ot),Ka=Math.floor(Math.max(b,S,I)/Ot);for(let en=Ha;en<=Va;en++)for(let nn=Za;nn<=Ka;nn++){const rr=a.get(Mn(en,nn));rr?rr.push(J):a.set(Mn(en,nn),[J])}}const i=Float64Array.from(a.keys()),l=new Uint32Array(i.length+1);let u=0;for(const h of a.values())l[u+1]=l[u]+h.length,u++;const d=h=>h<=65536?Uint16Array:Uint32Array,f=new(d(o.length/3))(l[u]);u=0;for(const h of a.values())f.set(h,l[u++]);return{xyz:Float32Array.from(n),corners:d(n.length/3).from(o),keys:i,starts:l,list:f}}const ro=new Map;function Yl(t,e){var o;const n=ro.get(t);if(n)for(const r of n.keys){const a=(o=Et.get(r))==null?void 0:o.filter(s=>s.floor!==n);a!=null&&a.length?Et.set(r,a):Et.delete(r)}ro.delete(t),e&&(ro.set(t,e),e.keys.forEach((r,a)=>{const s={floor:e,from:e.starts[a],to:e.starts[a+1]},c=Et.get(r);c?c.push(s):Et.set(r,[s])})),ra++}const Gs=(t,e)=>Et.has(Mn(Math.floor(t/Ot),Math.floor(e/Ot)));function aa(t,e,n){const o=Et.size&&Et.get(Mn(Math.floor(t/Ot),Math.floor(e/Ot)));if(!o)return n;let r=n;for(const{floor:{xyz:a,corners:s,list:c},from:i,to:l}of o)for(let u=i;u<l;u++){const d=3*c[u],f=3*s[d],h=3*s[d+1],p=3*s[d+2],m=a[f],y=a[f+2],w=a[h]-m,x=a[h+2]-y,A=a[p]-m,v=a[p+2]-y,k=t-m,g=e-y,b=w*v-x*A,M=(k*v-g*A)/b,L=(w*g-x*k)/b;if(M<-1e-6||L<-1e-6||M+L>1.000001)continue;const S=a[f+1]+M*(a[h+1]-a[f+1])+L*(a[p+1]-a[f+1]);S>r&&(r=S)}return r}let de;async function Hs(t){if(typeof Worker>"u")return oo(t);try{return await Xr(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?oo(t):oo(await Uo())}}let dt,Pt,Vs,Yt=ht,Be=He,Ve=-N.west*q,Vn=-N.north*q;async function Uo(t="/terrain.bin"){return Ds(t)}let et=!1,Ze=!1,hn,Zn=0,ao,on=0;async function zn(t){const e=await Uo(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(dt=oa(e,$s),et=Ze=!0):({heights:dt,blocks:Pt,regions:de}=await Hs(e),et=Ze=!1),Yt=et?D:ht,Be=et?D:He,Ve=et?ot:-N.west*q,Vn=et?ot:-N.north*q,Zn++}async function sa(){const t=await Uo("/surround.bin");oa(t,qs,dt),de=void 0,Zn++,Ze=!1,performance.mark("hsl-surround")}async function Zs(){await Xs(),Ze&&(hn??(hn=sa().catch(async()=>{try{await zn()}finally{hn=void 0}})),await hn)}function lr(t,e,n=!1){return Ze?(!hn&&performance.now()>=on&&Zs().catch(()=>{on=performance.now()+5e3}),t>=-je&&t<je&&e>=-je&&e<je):!et||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!ao&&performance.now()>=on&&(ao=zn().catch(o=>{ao=null,on=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Ql(){return et}async function Ks(){var t,e;if((t=re)!=null&&t["/centre.bin"])try{await zn("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await sa();return}catch(n){console.warn("Loading full terrain",n)}return zn()}function Xs(){return Vs??(Vs=Ks().catch(t=>{console.warn("Terrain unavailable",t)}))}function At(t,e){return(Pt?qo(Pt,t,e):dt[e*Yt+t])*.1}function Gt(t,e){if(!dt&&!Pt)return 0;const n=t/$,o=e/$,r=Math.floor(n),a=Math.floor(o),s=n-r,c=o-a,i=r+Ve,l=a+Vn;if(et&&(i<0||l<0||i>=Yt||l>=Be))return 0;const u=Math.max(0,Math.min(Yt-1,i)),d=Math.max(0,Math.min(Be-1,l));if(s===0&&c===0)return At(u,d);const f=i<0||i>=Yt-1?u:u+1,h=l<0||l>=Be-1?d:d+1,p=At(f,d),m=At(u,h);if(s+c<=1){const w=At(u,d);return w+(p-w)*s+(m-w)*c}const y=At(f,h);return y+(m-y)*(1-s)+(p-y)*(1-c)}let wt;const Jl=t=>{wt!==t&&Zn++,wt=t},tc=()=>Zn+Ns();function Kn(t,e,n,o,r,a){if(n===void 0&&a===void 0)throw Error("surfaceAt needs a direction or a level");const s=Gt(t,e),c=aa(t,e,s);if(!wt)return c;const i=n===void 0?c:Math.max(c,wt(t,e,s,n,o,r));if(a===void 0)return i;const l=Math.max(c,wt(t,e,s,NaN,NaN,r));return Math.abs(l-a)<Math.abs(i-a)?l:i}const Ys=(t,e)=>Kn(t,e,0,0),Qs=(t,e)=>Kn(t,e,NaN,NaN),Js=(t,e)=>aa(t,e,Gt(t,e)),ec=(t,e,n,o,r)=>r>0?Qs(t,e):r<0?Js(t,e):Kn(t,e,n,o),nc=(t,e)=>{var n;return Gs(t,e)||!!((n=wt==null?void 0:wt.near)!=null&&n.call(wt,t,e))};function oc(t,e,n){const o=Ys(t,e);return n>0?Math.max(o,Gt(t,e)+n):o+(n||0)}let ia,la;const ti=(t,e,n)=>Kn(t,e,ia,la,4,n);function rc(t,e){return ia=t,la=e,ti}function ac(){if(et)return dt.slice();const t=new Int16Array(D*D);if(!dt&&!Pt)return t;for(let e=0;e<D;e++){const n=Vn-ot+e;if(Pt)for(let o=0;o<D;o++)t[e*D+o]=qo(Pt,Ve-ot+o,n);else{const o=n*Yt+Ve-ot;t.set(dt.subarray(o,o+D),e*D)}}return t}function sc(t,e){return et&&(de??(de=Us(dt))),(de==null?void 0:de.get(t+","+e))??na(et?null:dt,t,e,Pt)}function Te(t,e,n,o,r,a){return r+a<=1?t+(e-t)*r+(n-t)*a:o+(n-o)*(1-r)+(e-o)*(1-a)}function ic(t,e,n){const o=t/$,r=e/$,a=Math.floor(o),s=Math.floor(r),c=o-a,i=r-s,l=.5/$,u=a+Ve,d=s+Vn;if(!dt&&!Pt||u<0||d<0||u>=Yt-1||d>=Be-1||c<=l||c>=1-l||i<=l||i>=1-l)return!1;const f=At(u,d),h=At(u+1,d),p=At(u,d+1),m=At(u+1,d+1);return n[0]=Te(f,h,p,m,c,i),n[1]=Te(f,h,p,m,c+l,i)-Te(f,h,p,m,c-l,i),n[2]=Te(f,h,p,m,c,i+l)-Te(f,h,p,m,c,i-l),!0}const ca="https://tiles.openfreemap.org/planet/20261122_124456_pt",lc={type:"vector",tiles:[ca+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:Ne};function ei(){const{west:t,east:e,north:n,south:o}=Hr,r=[];for(let a=t;a<e;a++)for(let s=n;s<o;s++)r.push(Gn(a,s));return r}function cc(t,e){const{west:n,east:o,north:r,south:a}=Hr;return t>=n&&t<o&&e>=r&&e<a}function uc(t,e){return`${ca}/${Ne}/${pt+t}/${Mt+e}.pbf`}const ni=4,Qt=2,ua=6,fa=1.125,ke=45,cr=2*Math.PI,No=Float32Array.from({length:ke+1},(t,e)=>ua*fa**e),ha=Int32Array.from({length:ke},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*No[e+1])))),kn=new Int32Array(ke+1);for(let t=0;t<ke;t++)kn[t+1]=kn[t]+ha[t];kn[ke];const oi=t=>{let e=Math.min(ke-1,Math.max(0,Math.floor(Math.log(t/ua)/Math.log(fa))));for(;e&&No[e]>t;)e--;return e};function ri(t,e,n,o,r,a=0,s=.3){const c=r[a]-s-e,i=r[a+3]+s-e,l=r[a+2]-s-o,u=r[a+5]+s-o,d=Math.sqrt(Math.max(c,-i,0)**2+Math.max(l,-u,0)**2)-2*Qt;if(d<No[1])return!1;const f=r[a+4]+s-n,h=f/(f>0?d:Math.sqrt(Math.max(-c,i)**2+Math.max(-l,u)**2)+2*Qt),p=oi(d),m=ha[p],y=kn[p];let w,x,A,v;u<0?(w=c,x=c>0?l:u,A=i,v=i<0?l:u):l>0?(w=i,x=i<0?u:l,A=c,v=c>0?u:l):c>0?(w=A=c,x=l,v=u):(w=A=i,x=u,v=l);const k=Math.floor(Math.atan2(w,-x)/cr*m)-1;let g=Math.floor(Math.atan2(A,-v)/cr*m)+1;if(g<k&&(g+=m),g-k>=m)return!1;for(let b=k;b<=g;b++)if(t[y+(b+m)%m]<=h)return!1;return!0}function ai([t,e,n],o,r=.3){const a=[0,2].map(i=>o.reduce((l,u)=>l+u[i],0)/o.length),s=o[0][1]-e;if(s<.05)return null;const c=o.map(i=>{const l=i[0]-a[0],u=i[2]-a[1],d=Math.hypot(l,u);return[i[0]+l/d*1.5*r-t,i[2]+u/d*1.5*r-n]});return c.map((i,l)=>{const u=c[(l+1)%c.length];let d=[s*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],s*(i[0]-u[0])];d[0]*(a[0]-t)+d[1]*s+d[2]*(a[1]-n)<0&&(d=d.map(h=>-h));const f=Math.hypot(...d);return d=d.map(h=>h/f),[...d,-(d[0]*t+d[1]*e+d[2]*n)]})}function Xn(t,e,n=0){for(const[o,r,a,s]of t)if(o*e[n+(o>0?3:0)]+r*e[n+(r>0?4:1)]+a*e[n+(a>0?5:2)]+s<0)return!0;return!1}const da=(t,e)=>t.map(([n,o,r,a])=>[0,1,2,3].map(s=>n*e[4*s]+o*e[4*s+1]+r*e[4*s+2]+a*e[4*s+3])),_t=96,so=_t;function si(t,e=5,n,o){const r=n?n.length:t.length/e,a=o??new Float32Array(Math.ceil(r/so)*6);for(let s=0,c=0;s<r;s+=so){let i=1/0,l=1/0,u=1/0,d=-1/0,f=-1/0,h=-1/0;for(let p=s,m=Math.min(s+so,r);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),d=Math.max(d,t[y]),l=Math.min(l,t[y+1]),f=Math.max(f,t[y+1]),u=Math.min(u,t[y+2]),h=Math.max(h,t[y+2])}a[c++]=i-.1,a[c++]=l-.1,a[c++]=u-.1,a[c++]=d+.1,a[c++]=f+.1,a[c++]=h+.1}return a}const $t=[],io=new _,lo=new _,ur=new _,ii=new _,Le=Array.from({length:8},()=>({world:new _,view:new Ir}));let Jt,Ce=0,rn=0;const j={table:null,camera:null,planes:null};let Sn=null,pa=0,An=null,Nt=null;const Tn=new mt,ma=new _;function li(t,e,n){const o=Math.max(t[e]-n.x,n.x-t[e+3],0),r=Math.max(t[e+1]-n.y,n.y-t[e+4],0),a=Math.max(t[e+2]-n.z,n.z-t[e+5],0);return o*o+r*r+a*a}function fc(t,e,n){const o=Math.max(n.x-t[e],t[e+3]-n.x),r=Math.max(n.y-t[e+1],t[e+4]-n.y),a=Math.max(n.z-t[e+2],t[e+5]-n.z);return o*o+r*r+a*a}const xo=(t,e,n)=>li(t,e,Tn)>n*n,Qe=(t,e)=>!(Sn&&Sn[pa+e/6])&&!(An&&Xn(An,t,e))&&Qn(t,e)&&!(Nt&&xo(t,e,Nt[e/6]));function Yn(t,e){(!Ce||!io.equals(t.projectionMatrix)||!lo.equals(t.matrixWorldInverse))&&(io.copy(t.projectionMatrix),lo.copy(t.matrixWorldInverse),ur.multiplyMatrices(io,lo),Ce=rn=0);for(let o=0;o<Ce;o++)if(Le[o].world.equals(e)){Jt=Le[o].view;return}const n=Le[rn];rn=(rn+1)%Le.length,Ce<Le.length&&Ce++,n.world.copy(e),Jt=n.view.setFromProjectionMatrix(ii.multiplyMatrices(ur,e));for(const o of Jt.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2}let te=6;function Qn(t,e){for(let n=0;n<te;n++){const o=$t[n],r=o.normal;if(r.x*t[e+o.xCorner]+r.y*t[e+o.yCorner]+r.z*t[e+o.zCorner]+o.constant<0)return n&&($t[n]=$t[0],$t[0]=o),!1}return!0}const we=16,rt=we*6;function bo(t,e){const n=e??new Float32Array(Math.floor(t.length/rt)*6);for(let o=0,r=0;r<n.length;o+=rt,r+=6)for(let a=0;a<3;a++){let s=t[o+a],c=t[o+a+3];for(let i=o+a+6;i<o+rt;i+=6)s=Math.min(s,t[i]),c=Math.max(c,t[i+3]);n[r+a]=s,n[r+a+3]=c}return n}function Mo(t,e,n,o){for(;n<o;)if(n%rt===0&&n+rt<=o&&!Qn(e,n/we))n+=rt;else{if(Qe(t,n))break;n+=6}return n}function fr(t,e,n,o){for(;n>o;)if(n%rt===0&&n-rt>=o&&!Qn(e,n/we-6))n-=rt;else{if(Qe(t,n-6))break;n-=6}return n}function hc(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),r=0,a;return{begin(s){({boxes:a}=t.clusters),Yn(s,t.matrixWorld),te=6;for(let c=0;c<6;c++)$t[c]=Jt.planes[c];Jn(t,a),Nt=null,r=0},add(s,c){for(let i=s,l=s+c;i<l;){const u=Math.floor(i/_t),d=Math.min(l,(u+1)*_t);if(Qe(a,6*u)){const f=r?i-n[r-1]-o[r-1]:-1;if(f===0||f>0&&f<=3*_t&&n[r-1]>=s)o[r-1]=d-n[r-1];else{if(r===n.length){const[h,p]=[n,o];(n=new Int32Array(2*r)).set(h),(o=new Int32Array(2*r)).set(p)}n[r]=i,o[r++]=d-i}}i=d}},first(){e.setDrawRange(r?n[0]:0,r?o[0]:0)},rest(s){if(r<2||s.missed)return;const c=s.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let l=0;for(let u=1;u<r;u++)n[u]*=i,l+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(c.TRIANGLES,o,1,i===2?c.UNSIGNED_SHORT:c.UNSIGNED_INT,n,1,r-1),s.info.update(l,c.TRIANGLES,1)}}}const dc=(t,e)=>t.veilAt>=0?!!j.table&&j.table[t.veilAt+e]===1||!!j.planes&&Xn(da(j.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function Jn(t,e){return Sn=j.table&&t.veilAt>=0&&t.veilAt+e.length/6<=j.table.length?j.table:null,pa=t.veilAt,An=j.planes&&t.veilAt>=0?da(j.planes,t.matrixWorld.elements):null,Sn||An}function ci(t,e,n){if(!Jn(t,e))return!0;Nt=null,Yn(j.camera,t.matrixWorld),te=6;for(let o=0;o<6;o++)$t[o]=Jt.planes[o];return Mo(e,n,0,e.length)<e.length}const hr=new mt;function ui(t,e,n){const o=new Ft,r=new Ft,a=new _;for(let s=0;s<n.length;s+=3)o.expandByPoint(hr.fromArray(n,s));for(let s=n.length*we;s<e.length;s+=3)o.expandByPoint(hr.fromArray(e,s));return r.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(a.equals(this.matrixWorld)||(a.copy(this.matrixWorld),r.copy(o).applyMatrix4(a)),s.intersectsBox(r)&&(!(j.table||j.planes)||ci(this,e,n))):!1},o}function pc(t,e,n,o=!1){const r=t.geometry,a=bo(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?ui(t,e,a):null,c=288,i=18,l=1+Math.floor(e.length/((o?i:c)+6)),u=l+(o?9:0);let d=new Int32Array(u),f=new Int32Array(u),h,p,m,y,w,x;function A(v,k){for(;y&&w<y.length;){const g=y[w],b=g[1],M=b+g[2];if(b>=k)break;if(b>v&&(d[m]=v*x,f[m++]=b-v),M>=k)return;v=Math.max(v,M),w++}k>v&&(d[m]=v*x,f[m++]=k-v)}return t.onBeforeRender=function(v,k,g,b,M,L){var zt;n==null||n(v,k,g),m=0,p=r.drawRange.count;const S=Math.min(p,((zt=r.index)==null?void 0:zt.count)??r.attributes.position.count);if(!S)return;Yn(g,this.matrixWorld),te=0;for(let W=0;W<6;W++){const kt=Jt.planes[W],J=kt.normal;s&&J.x*(J.x>0?s.min.x:s.max.x)+J.y*(J.y>0?s.min.y:s.max.y)+J.z*(J.z>0?s.min.z:s.max.z)+kt.constant>=0||($t[te++]=kt)}y=r.userData.hidden,Nt=g.isPerspectiveCamera&&this.reaches||null,Nt&&Tn.setFromMatrixPosition(g.matrixWorld).applyMatrix4(ma.copy(this.matrixWorld).invert());const C=Jn(this,e)||te||Nt;if(!C&&!(y!=null&&y.length)){r.setDrawRange(0,S);return}const P=C?Mo(e,a,0,e.length):0;if(P===e.length){r.setDrawRange(0,0);return}const I=C?fr(e,a,e.length,P+6):e.length;let X=P/6*_t;const Q=Math.min(S,I/6*_t);if(w=0,y!=null&&y.length&&l+y.length>d.length){const W=l+Math.max(8,y.length*2);d=new Int32Array(W),f=new Int32Array(W)}const yt=(M==null?void 0:M.transparent)&&M.side===_n&&!M.forceSinglePass;h=o&&r.index&&!L&&!(M!=null&&M.wireframe)&&!yt&&v.extensions.get("WEBGL_multi_draw");const Ht=g.userData.riding||g.position.y>=500,st=h?Ht?84:i:c;x=h?r.index.array.BYTES_PER_ELEMENT:1;for(let W=P+st;W<I-6&&C;W+=st){if(Qe(e,W))continue;const kt=Mo(e,a,W+6,I),J=fr(e,a,W,P);W=kt,!(kt-J<st)&&(A(X,Math.min(Q,J/6*_t)),X=kt/6*_t)}A(X,Q),r.setDrawRange(m?d[0]/x:0,m?f[0]:0)},t.onAfterRender=function(v,k,g,b,M,L){try{if(m<2||v.missed)return;if(h){const S=v.getContext(),C=r.index.array.BYTES_PER_ELEMENT===2?S.UNSIGNED_SHORT:S.UNSIGNED_INT;h.multiDrawElementsWEBGL(S.TRIANGLES,f,1,C,d,1,m-1);let P=0;for(let I=1;I<m;I++)P+=f[I];v.info.update(P,S.TRIANGLES,1);return}for(let S=1;S<m;S++)r.setDrawRange(d[S],f[S]),v.renderBufferDirect(g,k,r,M,this,L)}finally{r.setDrawRange(0,p)}},()=>{const v=r.attributes.position;si(v.array,3,r.index.array,e),bo(e,a),t.clusters.refits++}}const fi=(t,e,{elements:n})=>j.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function mc(t,e,n,o=1/0,r=!1,a=typeof o=="function"?o:null){const s=[],c=typeof e=="number"?null:e;let i,l;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,d,f){n==null||n(u,d,f),i=u.getContext().getExtension("HSL_copies");const{boxes:h}=this.clusters,p=this.geometry,m=this.isPoints?p.drawRange.start:0,y=m+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-m):this.isInstancedMesh?this.count:p.instanceCount);if(!i||!(p.index??p.attributes.position)||(c?c[h.length/6]:h.length/6*e)<y)return;Yn(f,this.matrixWorld),te=6;for(let v=0;v<6;v++)$t[v]=Jt.planes[v];Jn(this,h),Nt=null,s.length=0;const w=o<1/0,x=j.hides&&(!this.frustumCulled||this.userData.goesBelow);(a||w)&&Tn.setFromMatrixPosition(f.matrixWorld).applyMatrix4(ma.copy(this.matrixWorld).invert());const A=r?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let v=c?0:m/e*6;v<h.length;v+=6){const k=c?c[v/6]:v/6*e;if(k>=y)break;if(v%rt===0&&v+rt<=h.length&&(w&&xo(l,v/we,o)||!Qn(l,v/we))){v+=rt-6;continue}let g=c?c[v/6+1]-k:e;if(a){const M=a(v/6,Tn);g=c?Math.min(g,M):M?g:0}if(!g||w&&xo(h,v,o)||!Qe(h,v)||x&&fi(h,v,this.matrixWorld))continue;const b=s.length-2;b>=0&&k-s[b]-s[b+1]<=A?s[b+1]=k+g-s[b]:s.push(k,g)}i.next(s)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},l=bo(u)}}const dr=new Ft,hi=new Ft,Pe=new Ft,pr=new _;function yc(t,e,n=.1){const{geometry:o,count:r}=t,a=new Float32Array(Math.ceil(r/e)*6);o.boundingBox||o.computeBoundingBox(),dr.copy(o.boundingBox);for(let s=0,c=0;s<r;s+=e,c+=6){Pe.makeEmpty();for(let i=s;i<Math.min(r,s+e);i++)t.getMatrixAt(i,pr),Pe.union(hi.copy(dr).applyMatrix4(pr));Pe.expandByScalar(n),Pe.min.toArray(a,c),Pe.max.toArray(a,c+3)}return a}const G=new Ft,co=new Ft;function ya(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(G);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(G);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),co.copy(e.boundingBox).expandByScalar(1),co.isEmpty()||G.intersect(co)),G}const di=2;function vc(t,e=new Ft){return t==null||t.traverse(n=>{var r;if(!n.isMesh||!(n.layers.mask&di))return;n.updateWorldMatrix(!0,!1);const o=(r=n.clusters)==null?void 0:r.boxes;if(o!=null&&o.length){G.makeEmpty();for(let a=0;a<o.length;a+=6)G.min.set(Math.min(G.min.x,o[a]),Math.min(G.min.y,o[a+1]),Math.min(G.min.z,o[a+2])),G.max.set(Math.max(G.max.x,o[a+3]),Math.max(G.max.y,o[a+4]),Math.max(G.max.z,o[a+5]))}else ya(n);G.isEmpty()||e.union(G.applyMatrix4(n.matrixWorld))}),e}const va=.6,ga=60,Re=new Ft,Tt=new mt,xt=new Map,De=new Set,uo=[],pi=new Set,We={edge:null,below:null};let St=null;function wa(t){var n;const e=Oe&&((n=We.edge)==null?void 0:n.call(We,t));return e?(((St==null?void 0:St.x)!==t.x||St.y!==t.y||St.z!==t.z)&&(St={x:t.x,y:t.y,z:t.z,planes:ai([t.x,t.y,t.z],e)}),St.planes&&St):St=null}const ve=new Set,fo=new Ir,mi=new _;let nt,xa,Go=0,xe=0,Ln=0,zo=0,ko=!1,mr=-1,Cn=-1/0,an="",pe=[],tt=[],ba=!0,Oe=!1,me,yr=0,Pn=60,Ma=0;const yi=16,le=[0,0,0,0,0],dn=[0,0,0,0,0],Rn=(t,e)=>{const[n,o,r,a,s]=le,[c,i,l,u,d]=dn,f=r+l*t,h=Math.max(0,a+u*t);return e.set(n+c*t+Math.sin(f)*h,s+Math.max(0,d*t),o+i*t+Math.cos(f)*h)},vr=4;function vi(t,e,n){const o=n-yr;if(!o)return;const r=t.x-e.x,a=t.z-e.z,s=Math.hypot(r,a),c=s>.5?[e.x,e.z,Math.atan2(r,a),s,t.y]:[t.x,t.z,le[2],0,t.y],i=o>0&&o<200&&Rn(0,Tt).distanceTo(t)<vr&&Math.hypot(e.x-le[0],e.z-le[1])<2*vr;for(let l=0;l<5;l++){let u=c[l]-le[l];l===2&&(u-=2*Math.PI*Math.round(u/(2*Math.PI))),dn[l]=i?dn[l]+(u/o-dn[l])*.5:0,le[l]=c[l]}yr=n}async function gc(){const t=await Hn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=ei();if(e.byteLength!==n.length*(R/ni)**2)throw Error("solids.bin belongs to other tiles");xa=new Set(n),nt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-BelGHKvJ.js",import.meta.url),{type:"module"});const o=n.map(r=>{const[a,s]=Fs(r);return{key:r,column:a,row:s}});nt.postMessage({solids:e,tiles:o},[e]),nt.onmessage=({data:r})=>{if(ko=!1,Pn+=(Math.min(500,Math.max(0,performance.now()-Ma))-Pn)*.3,r.epoch!==Go||r.turn<zo)return void(me=r.slopes);r.meshes=[];for(const[a,s]of xt)s.first<r.hidden.length&&r.hidden[s.first]&&!a.children.length&&r.meshes.push(a);if(tt=[r,...tt],tt.length>yi){const{x:a,z:s}=Rn(0,Tt),c=l=>(l.x-a)**2+(l.z-s)**2,i=tt.reduce((l,u)=>c(u)>c(l)?u:l);tt.splice(tt.indexOf(i),1),me=i.slopes}},nt.onerror=()=>{nt=void 0,tt=[]}}const za={hidden:0,late:0,unready:0};globalThis.hslStart&&(globalThis.hslStart.houses=za);const ka=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function gi(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,r=new Float32Array((o+1)*6),a=ya(t).applyMatrix4(n);if(a.min.toArray(r,0),a.max.toArray(r,3),!r.every(Number.isFinite))return 0;const s=n.elements;if(s[0]===1&&s[5]===1&&s[10]===1&&!s[1]&&!s[2]&&!s[4])for(let l=0;l<o*6;l++)r[l+6]=e.boxes[l]+s[12+l%3];else for(let l=0;l<o;l++)Re.min.fromArray(e.boxes,l*6),Re.max.fromArray(e.boxes,l*6+3),Re.applyMatrix4(n),Re.min.toArray(r,l*6+6),Re.max.toArray(r,l*6+9);const c={first:xe,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:r.slice(0,6),pose:new _().copy(n),seen:Cn};return xe+=o+1,xt.set(t,c),ve.add(t),pe.push({first:c.first,boxes:r}),o+1}function wi(){let t=0;for(const e of De)if(De.delete(e),xt.has(e)||(t+=gi(e)),t>3e3)break}function So(t,e){xt.delete(t),Ln+=e.size,ve.delete(t),t.veilAt=-1}function xi(t,e){Cn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const r=xt.get(o);if(r){if(r.seen=e,ka(r,o)||(So(o,r),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,De.add(o)};t.traverse(n);for(const o of pi)n(o);for(const[o,r]of xt)r.seen!==e&&So(o,r);for(const o of De)o.veilAsked!==e&&De.delete(o);Ln>2e4&&Ln>xe/2&&bi()}function bi(){for(const[t,e]of xt)So(t,e);Go++,xe=Ln=0,pe=[],tt=[]}const sn=new mt,ie=new mt,Mi=({x:t,z:e,top:n,hidden:o},r,a)=>o.length>=xe&&(r.x-t)**2+(r.z-e)**2<=a*a&&n>=r.y&&n<r.y+3*va;function zi(t){function e(n,o=.9*Qt){for(let r=0;r<tt.length;r++)if(Mi(tt[r],n,o))return!0;return!1}for(let n=Pn;n<=Pn+400;n+=8)if(!e(Rn(n,sn))){Tt.copy(sn);for(let o=n+4;o<n+400&&(Rn(o,ie),!((ie.x-sn.x)**2+(ie.z-sn.z)**2>(.8*Qt)**2));o+=4)Tt.set(ie.x,Math.max(Tt.y,ie.y),ie.z);return!0}return Tt.copy(t),!e(t,.35*Qt)}function wc(t,e,n,o,r,a=t){if(!nt)return;vi(t,a,r);const s=[...o].filter(f=>xa.has(f)),c=s.join(),i=c!==an;if(i&&an&&!an.split(",").every(f=>s.includes(f))&&(tt=[],zo++),ko||t.y>ga||((mr!==n||r-Cn>2e3)&&r-Cn>300&&(mr=n,xi(e,r)),wi(),!zi(t)&&!i&&!pe.length))return;const{x:l,z:u}=Tt,d=Tt.y+va;ko=!0,Ma=r,nt.postMessage({epoch:Go,turn:zo,x:l,top:d,z:u,things:pe,standing:i?s:void 0,back:me},[...pe.map(({boxes:f})=>f.buffer),...me?[me.buffer]:[]]),me=void 0,an=c,pe=[]}const Ao=[];function ki(t){var e;fo.setFromProjectionMatrix(mi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of ve)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,fo))??fo.intersectsObject(n))&&Ao.push(n)}const Si=({x:t,top:e,z:n},o)=>(o.x-t)**2+(o.z-n)**2<=Qt*Qt&&o.y<=e;function Sa(t){let e;for(const n of tt)if(Si(n,t)&&(e??(e=n),n.hidden.length>=xe)){e=n;break}return e}const Z=new Float64Array(6);function Ai(t){const e=nt&&wa(t);if(e){const r=(a,s,c,i,l,u=l)=>We.below(a,s,c)?!1:(Z[0]=a-l,Z[1]=c,Z[2]=s-u,Z[3]=a+l,Z[4]=i,Z[5]=s+u,Xn(e.planes,Z));return r.table=e,r}const n=nt&&ba&&Oe&&Sa(t);if(!n||t.y<Gt(t.x,t.z))return;const o=(r,a,s,c,i,l=i)=>(Z[0]=r-i,Z[1]=s,Z[2]=a-l,Z[3]=r+i,Z[4]=c,Z[5]=a+l,ri(n.slopes,n.x,n.top,n.z,Z));return o.table=n,o}function Ti(t,e,n){var c,i;Oe=!((c=t.absent)!=null&&c.call(t));const o=Tt.setFromMatrixPosition(e.matrixWorld),r=nt&&wa(o),a=!r&&nt&&ba&&Oe&&Sa(o),s=o.y<Gt(o.x,o.z);if(!r&&nt&&!s&&o.y<=ga&&za[a?"hidden":Oe?"late":"unready"]++,!r&&(!a||s))return n();for(const l of r?xt.keys():a.meshes){const u=xt.get(l);r&&(l.children.length||!Xn(r.planes,u.box)||We.below((u.box[0]+u.box[3])/2,(u.box[2]+u.box[5])/2,u.box[1]))||!r&&(!u||a.hidden[u.first]!==1||l.children.length)||!l.visible||!u||ve.has(l)||!ka(u,l)||((i=t.knows)==null?void 0:i.call(t,l))===!1||(l.visible=!1,uo.push(l))}ve.size&&ki(e),j.table=r?null:a.hidden,j.planes=r?r.planes:null,j.camera=e,j.hides=Ai(o);try{return n()}finally{for(j.table=j.planes=j.hides=null;uo.length;)uo.pop().visible=!0;for(const l of Ao)ve.delete(l)&&(l.veilAt=xt.get(l).first+1);Ao.length=0}}const ho=8,Li=256,Ci=4,Aa=t=>t.elements??(ArrayBuffer.isView(t)?t:null);function Fn(t){if(t===null||typeof t!="object")return t;if(t.isTexture)return{texture:t,version:t.version};const e=Aa(t);return e?e.slice():Array.isArray(t)?t.map(Fn):t.toArray?t.toArray([]):Object.fromEntries(Object.entries(t).map(([n,o])=>[n,Fn(o)]))}const gr=[];function To(t,e){if(e===null||typeof e!="object")return Object.is(t,e);if(t===null||typeof t!="object")return!1;if(e.isTexture)return t.texture===e&&t.version===e.version;let n=Aa(e);if(!n&&!Array.isArray(e)&&e.toArray&&(gr.length=0,n=e.toArray(gr)),n)return Ho(t,n);if(Array.isArray(e))return t.length===e.length&&e.every((o,r)=>To(t[r],o));for(const o in e)if(!To(t[o],e[o]))return!1;return!0}function Ho(t,e){if(t===e)return!0;if(!t||!e||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(t[n]!==e[n])return!1;return!0}function Ta(t,e){var r,a,s;if(e.length=0,e.push(t.visible,t.children.length),!t.visible)return e;if(t.matrixAutoUpdate){const{position:c,quaternion:i,scale:l}=t;e.push(c.x,c.y,c.z,i.x,i.y,i.z,i.w,l.x,l.y,l.z)}const{geometry:n,material:o}=t;if(!n)return e;Object.hasOwn(t,"onBeforeRender")||e.push(n.drawRange.start,n.drawRange.count),e.push(n,t.veilAt,n.instanceCount,t.count,(r=n.index)==null?void 0:r.version,(a=t.instanceMatrix)==null?void 0:a.version,(s=t.instanceColor)==null?void 0:s.version);for(const c in n.attributes){const i=n.attributes[c];e.push(i,(i.data??i).version)}if(Array.isArray(o))for(const c of o)e.push(c,c.version,c.visible,c.opacity);else e.push(o,o.version,o.visible,o.opacity);return e}function Pi(t){const e=[];return(function n(o){if(e.push([o,Ta(o,[])]),o.visible)for(const r of o.children)n(r)})(t),e}const to=({at:t,step:e,of:n,most:o,three:r})=>[4*t,4*(t+e*(o-1)+(r?11:n))];function wr(t,e,n,o){const r=[],a=new Map,{skipped:s}=e,c=Object.hasOwn(t,"renderBufferDirect"),{renderBufferDirect:i}=t;t.renderBufferDirect=function(f,h,p,m,y,w){const x=r.length;i.call(t,f,h,p,m,y,w);const{uniforms:A,uniformsList:v,currentProgram:k}=t.properties.get(m);for(let g=x;g<r.length;g++)Object.assign(r[g],{uniforms:A,uniformsList:v,object:y,program:k})},e.tape=r;try{o()}finally{e.tape=null,c?t.renderBufferDirect=i:delete t.renderBufferDirect}if(!r.length||r.mixed||e.skipped!==s)return null;for(let f=0;f<r.length;f++){const h=r[f],p=r[f-1];if(!h.uniformsList&&(p==null?void 0:p.p)===h.p&&Object.assign(h,{uniforms:p.uniforms,uniformsList:p.uniformsList,object:p.object,program:p.program}),!h.uniformsList)return null;a.has(h.uniformsList)||a.set(h.uniformsList,{uniforms:h.uniforms,p:h.p,entries:[]}),a.get(h.uniformsList).entries.push(h)}const l=new Map;for(const[f,{uniforms:h,p,entries:m}]of a)for(const y of f){const w=h[y.id];if(!w)continue;let x=l.get(w);if(x||l.set(w,x={uniform:w,was:Fn(w.value),uses:[],own:!1}),y.seq||y.addr.sampler){x.uses.push(null);continue}const[A,v]=to(y.addr),k=m[0].raw;for(const{raw:g}of m)for(let b=A;b<v;b++)g[b]!==k[b]&&(x.own=!0);x.uses.push({setter:y,p,entries:m,from:A,to:v})}const u=Pi(n),d=u.map(([f])=>f).filter(f=>f.userData.tick).map(f=>({object:f,at:f.matrixWorld.clone(),entries:r.filter(h=>h.object===f)}));return Object.assign(r,{shared:[...l.values()].filter(f=>!f.own),nodes:u,ticking:d,table:j.table,planes:j.planes})}const po=new _,Ri=new is;function Fi({object:t,p:e,program:n,raw:o},r,a){const{map:s}=n.getUniforms();po.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);for(const[c,i]of[["modelViewMatrix",po],["normalMatrix",Ri.getNormalMatrix(po)],["modelMatrix",t.matrixWorld]])if(s[c]){s[c].setValue(r,i);const[l,u]=to(s[c].addr);o.set(e.raw.subarray(l,u),l)}}const ji=[],Ii=({held:t})=>{for(const[e,n]of t??[])if(e.gpu!==n)return"card"};function Ei(t,e,n){if(t.table!==j.table||t.planes!==j.planes)return"hidden";for(const[o,r]of t.nodes)if(o.isLOD&&o.autoUpdate&&o.update(n),!Ho(r,Ta(o,ji)))return"object";for(const o of t.ticking)if(o.object.userData.tick(),!o.at.equals(o.object.matrixWorld)){o.at.copy(o.object.matrixWorld);for(const r of o.entries)Fi(r,e,n)}for(const o of t.shared){const{value:r}=o.uniform;if(!To(o.was,r)){if(o.uses.includes(null))return"picture";o.was=Fn(r);for(const{setter:a,p:s,entries:c,from:i,to:l}of o.uses){a.setValue(e,r);const u=s.raw.subarray(i,l);for(const{raw:d}of c)d.set(u,i)}}}}const Bi=({program:t},e)=>{var n;return(n=t==null?void 0:t.getUniforms().seq.find(({addr:o})=>{if(!o||o.sampler)return!1;const[r,a]=to(o);return e>=r&&e<a}))==null?void 0:n.id};function Di(t,e){if(t.length!==e.length)return[`${t.length} draws, now ${e.length}`];const n=new Set;return t.forEach(({d:o,raw:r},a)=>{var c,i,l,u;const s=e[a];for(const d of["pipeline","group","index","instances"])o[d]!==s.d[d]&&n.add(d);for(const d of["buffers","ranges","some"])Ho(o[d],s.d[d])||n.add(d);for(let d=0;d<r.length;d++)r[d]!==s.raw[d]&&n.add(((c=s.uniformsList.find(({addr:f})=>{if(!f||f.sampler)return!1;const[h,p]=to(f);return d>=h&&d<p}))==null?void 0:c.id)??`${Bi(s,d)} of ${((i=s.object)==null?void 0:i.name)||((u=(l=s.object)==null?void 0:l.parent)==null?void 0:u.name)||"an object"}`)}),[...n]}function Wi(t,e,n,o=t.getContext()){let r=null,a=0,s=0,c=ho,i=!1;const l=new $n(new Bo,n);return l.geometry.setDrawRange(0,-1),l.frustumCulled=!1,l.onBeforeRender=()=>{i=o.replay(r)},{draw(u,d){var h;const f=()=>t.render(e,u);if(!o.replay)return f();if(!d)return r=null,s=0,c=ho,f();if(s>0)return s--,f();if(r){const p=Ii(r)??Ei(r,o,u);if(!p&&!o.checkKept&&(i=!1,t.render(l,u),i)){a++;return}if(!p&&o.checkKept){const m=wr(t,o,e,f);return o.checkKept(m?Di(r,m):["no list"],r)}if((h=o.checkKept)==null||h.call(o,[],null,p),a<Ci?(s=c,c=Math.min(Li,2*c)):c=ho,r=null,s)return f()}r=wr(t,o,e,f),a=0}}}const xr=new WeakSet;let br=-1/0;async function Oi(t,e,n=4e3){const o=performance.now()+n;for(let r;(r=performance.now())<o&&t.info.programs.includes(e);){if(xr.has(e))return!0;r-br>6&&e.isReady()&&(br=r,e.getUniforms()&&xr.add(e)),await new Promise(requestAnimationFrame)}return!1}async function jn(t,e,n,o){const r=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(r)}await Promise.all(e.map(({material:u})=>Oi(t,t.properties.get(u).currentProgram)));const a=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),c=o?o.scissor.clone():t.getScissor(new gn),i=(u,d,f,h,p)=>{o?(o.scissorTest=u,o.scissor.set(d,f,h,p)):(t.setScissorTest(u),t.setScissor(d,f,h,p))},l=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...c),t.autoClear=a,t.setRenderTarget(l)}await t.getContext().whole()}class _i extends ls{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Ke=new _i;let In=0;function Je(){In++}const xc=()=>In;Ke.addEventListener("childadded",Je);Ke.addEventListener("childremoved",Je);const $i=24;function qi(){return It.value?18:34}const vt=new mt;function Ui(t,e,n,o,r){const a=t.matrixWorld.elements,s=t.projectionMatrix.elements,c=1/s[0],i=1/s[5],l=Math.abs(a[9])+Math.abs(a[1])*c+Math.abs(a[5])*i;vt.subVectors(t.position,e);const u=Math.abs(vt.x*a[0]+vt.y*a[1]+vt.z*a[2]),d=Math.abs(vt.x*a[4]+vt.y*a[5]+vt.z*a[6]),f=Math.abs(vt.x*a[8]+vt.y*a[9]+vt.z*a[10]),h=(t.position.y-150)/l-f;return Math.max(n*(u/c+f),o*(d/i+f))<2*(r-2)*h}function Ni(){}function Gi({child:t}){t.updateMatrixWorld(!0),Je()}function bc(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Ni,t.addEventListener("childadded",Gi),t.addEventListener("childremoved",Je)}let z;function Mr(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Wt:wn,t.blendDstAlpha=e?wn:Wt}const zr=new Do,Hi=t=>t.sceneSamples?.75:0;function La(){const t=new Wo(1,1,{depthTexture:new Er(1,1,cs),minFilter:jt,magFilter:jt}),e=new Bo;e.setAttribute("position",new Br([-1,-1,0,3,-1,0,-1,3,0],3));const n=new $n(e,new qn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new Ue},border:{value:0},cubic:{value:!1},toOld:{value:new _},toNew:{value:new _},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:us,alphaToCoverage:!0,blending:Dr,blendSrc:Wt,blendDst:wn,blendSrcAlpha:wn,blendDstAlpha:Wt}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new _,view:new _,stamp:-1/0,lens:new fs,eye:new mt,orientation:new Wr,previous:new _,current:new _,remaining:0}}async function Mc(t,e,n,o){z||(z=La(),e.add(z.copy)),o!==null&&await jn(t,[z.copy],n,z.target),o!==void 0&&await jn(t,[z.copy],n,o)}function zc(t){z!=null&&z.borrowed&&z.full===t&&(z.version=-1)}function kr(t,e,n,o,r,a=!1){const{copy:s,target:c}=z,{uniforms:i}=s.material;try{t.setRenderTarget(o||c);const l=t.getClearAlpha();t.getClearColor(zr),t.setClearColor(0,i.ground.value=Hi(t));try{Ti(t,n,()=>(z.kept??(z.kept=Wi(t,Ke,s.material))).draw(n,a))}finally{t.setClearColor(zr,l)}o&&!r&&(t.setRenderTarget(c),i.image.value=o.texture,i.depths.value=o.depthTexture,s.visible=!0,Mr(s.material,!0),t.render(s,e))}catch(l){throw z.version=-1,l}finally{t.setRenderTarget(o),s.visible=!1,Mr(s.material,!1),i.image.value=c.texture,i.depths.value=c.depthTexture,s.material.uniformsNeedUpdate=!0}}function kc(t,e,n,o,r=null,a=!1,s=490,{width:c,height:i,part:l,renew:u}=t.domElement){var C;z||(z=La(),e.add(z.copy));const{copy:d,target:f,projection:h,view:p}=z,m=d.material.uniforms,y=!!r&&a,w=r?a?qi():0:It.value?0:$i,x=c+2*w,A=i+2*w,v=r?c:x,k=r?i:A,g=z.full===r&&z.day===It.value&&z.sky===oe()&&z.version===In&&z.border===w&&f.width===v&&f.height===k&&h.equals(n.projectionMatrix)&&o>=z.stamp,b=g&&p.equals(n.matrixWorldInverse),M=w?z.lens:n;if(w&&!b){M.copy(n,!1);const P=M.projectionMatrix.elements;P[0]*=c/x,P[5]*=i/A,P[8]*=c/x,P[9]*=i/A,M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),z.current.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)}const L=a&&n.position.y>=500&&!((C=n.view)!=null&&C.enabled)&&(!!r||!It.value),S=L&&g&&!b&&z.remaining>0&&o-z.stamp<37&&Math.abs(z.orientation.dot(n.quaternion))>.99999999&&z.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(r?2*(w-2):40)*(n.position.y-150)&&Ui(n,z.eye,c,i,w);m.fresh.value=!S,m.border.value=w,m.cubic.value=y&&It.value,S?(z.remaining--,m.toOld.value.multiplyMatrices(z.previous,z.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):b&&l&&r&&!w&&o-z.stamp<s?(u(l,n,z.lens,[r,f],c,i,()=>kr(t,n,z.lens,r,!1)),t.setRenderTarget(r)):(!b||o-z.stamp>=s)&&(z.borrowed=y,z.border=w,f.setSize(v,k),m.inverseSize.value.set(1/x,1/A),z.remaining=L?2:0,z.eye.copy(n.position),z.orientation.copy(n.quaternion),z.previous.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),z.full=r,z.day=It.value,z.sky=oe(),z.stamp=o,z.version=In,h.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),kr(t,n,M,r,y,b)),y&&(t.setRenderTarget(f),m.image.value=r.texture,m.depths.value=r.depthTexture,d.material.uniformsNeedUpdate=!0),Ke.visible=!1,d.visible=!0;try{return t.render(e,n),y?f:r}finally{Ke.visible=!0,d.visible=!1}}const Ca=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,stationGlass:.175,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),Sc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ac=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Pa=19,Tc=t=>t===Pa?1.42:2.11,Ra=3,Fa={value:[0,1,0]},eo=new Or(1,1);eo.deleteAttribute("uv");eo.deleteAttribute("normal");const ja=new qn({uniforms:{season:Xa,crownRay:Fa},depthTest:!1,depthWrite:!1,transparent:!0,side:_n,forceSinglePass:!0,blending:Dr,blendSrc:Wt,blendDst:Wt,blendSrcAlpha:Wt,blendDstAlpha:Wt,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Pa}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Vi(){const t=new _r(eo,ja,1);return t.renderOrder=Ca.crownShade,t.setColorAt(0,new Do),t.frustumCulled=!1,t}function Lc(t){const e=new _r(eo,ja,0);return e.renderOrder=Ca.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(Ra),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let V=qe[0],En=2048,Bt=512;const at=new $r(-1,1,-1,1,1,600);at.layers.set(1);at.up.set(0,0,-1);const Vt=at.clone();Vt.layers.set(Ra);const Vo=new qr({side:_n});Vo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Fe=t=>new Wo(En,En,{format:Un,type:Ur,minFilter:jt,magFilter:jt,depthBuffer:!1,...t}),Ia=new Bo;Ia.setAttribute("position",new Br([-1,-1,0,3,-1,0,-1,3,0],3));const Zi="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Zo(t,e){const n=new $n(Ia,new qn({vertexShader:Zi,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const Lt=65,ae=new xn(new Uint16Array(Lt*Lt),Lt,Lt,Un,Ur);ae.minFilter=ae.magFilter=jt;const K={shade:{value:null},leap:{value:new mt},metre:{value:1/V}},ee={ray:ft.sunRay.value,power:[0,0,0],air:[0,0,0]},Ko=Zo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:K.shade,leap:K.leap}),Ea=t=>Zo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:K.shade,metre:K.metre}),Xo=Ea("min"),Yo=Ea("max"),be=new hs,Qo=Zo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:K.shade}),Ba=Vi();var Fr;const Jo=!jr("bounce")&&(!On()||!!((Fr=globalThis.location)!=null&&Fr.search.includes("bounce")));let T,Da,Wa,_e=!0,Lo=0,Co,O=0,H=0,F,pn=-1,ce,Ie;const Rt=4,Me=2**(Rt*Rt)-1;let ge=Me,mo=0;function Ki(t){if(!t||!F)return Me;const e=o=>Math.max(0,Math.min(Rt-1,Math.floor(o/F.size*Rt)));let n=0;for(let o=e(t.min.z-F.z);o<=e(t.max.z-F.z);o++)for(let r=e(t.min.x-F.x);r<=e(t.max.x-F.x);r++)n|=1<<o*Rt+r;return n}function Sr(){O===1&&(_e=!0,ge=Me),O=H=0}function Oa(t){t&&F&&(t.max.x<F.x||t.min.x>F.x+F.size||t.max.z<F.z||t.min.z>F.z+F.size)||(ge|=Ki(t),_e=!0,Lo=performance.now(),Co??(Co=Lo))}const Xi=5e3;let Bn=1/0;function Yi(){var a;Bn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:r}=T;for(const s of[t,...e])s.dispose();if(ge=Me,(a=r[1])==null||a.dispose(),r[1]=null,!gt.cityFrame.value.w&&!Jo)for(const s of[n,o])s.dispose()}function _a(t){On()&&(En=1024,Bt=256);const e=Promise.all([no(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),no(()=>import("./city-gather-wEbvCNae.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:r,gatherWGSL:a}])=>{const s=n(t);return Object.assign(T,{work:s,gatherNumbers:r,gather:s.kernel({name:"city light",code:a(Lt)}),atlas:()=>s.texture(o,Bt*vn,Bt*fn/vn*1.5)}),T.gather.built}).catch(console.warn);T={city:Fe({depthBuffer:!0,minFilter:ar,magFilter:ar}),shades:[Fe(),Fe()],houses:Fe(),shown:Fe({format:Nr}),glow:[null,null],gather:null},Da=jn(t,[Ko,Xo,Yo],be,T.shades[0]).then(()=>e).then(()=>jn(t,[Qo,Ba],be,T.shown)).then(()=>{var n;Wa=!!((n=T.gather)!=null&&n.ready),Bn=performance.now()}),Jo&&no(async()=>{const{bounce:n}=await import("./bounce-light-DJ-RCCEV.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{Ya.bounce=(o,r,a,s,c)=>n(o,r,a,s,c,Ji(),Gt(r.position.x,r.position.z))}).catch(console.warn)}function Cc(t){return T||_a(t),{linked:Da,camera:be,casters:{material:Vo,camera:at,target:T.city},draws:[[Ko,T.houses],[Xo,T.houses],[Yo,T.houses],[Qo,T.shown],[Ba,T.shown]]}}let Ct,lt,ye;const yo=(t,e)=>t.every((n,o)=>n===e[o]);function Pc(t,e=2500){return lt==null||lt(),Ct=t,new Promise(n=>{const o=setTimeout(()=>lt==null?void 0:lt(),e);lt=()=>{clearTimeout(o),Ct=lt=void 0,n()}})}const Qi=()=>ye&&ft.dayMix.value===1&&yo(ye.ray,ft.sunRay.value)&&yo(ye.sun,ft.sunPower.value)&&yo(ye.air,ft.skyPower.value),Ji=()=>(T==null?void 0:T.frame)&&O!==1&&{city:T.houses.texture,ground:ae,shade:gt.cityFrame.value.w?gt.cityShade.value:T.houses.texture,frame:T.frame,...ee};function tl(t,e=V){const n=t%Rt,o=Math.floor(t/Rt),r=e/Rt,a=n*r-e/2,s=e/2-o*r;return{column:n,row:o,left:a,right:a+r,bottom:s,top:s-r}}function el(t,e){const n=Math.floor(Gt(t,e)/5)*5-5;F={x:t-V/2,z:e-V/2,size:V,base:Math.max(-4,Math.min(n,0))};for(let o=0,r=0;o<Lt;o++)for(let a=0;a<Lt;a++,r++)ae.image.data[r]=ds.toHalfFloat(Gt(F.x+a*V/(Lt-1),F.z+o*V/(Lt-1)));ae.needsUpdate=!0,at.position.set(t,400,e),at.lookAt(t,0,e),at.updateMatrixWorld(),K.metre.value=1/V}function nl(t,e,n){const{column:o,row:r,left:a,right:s,bottom:c,top:i}=tl(n),l=En/Rt;Object.assign(at,{left:a,right:s,bottom:c,top:i}),at.updateProjectionMatrix();const{overrideMaterial:u,background:d}=e,f=t.getClearColor(new Do),h=t.getClearAlpha();e.overrideMaterial=Vo,e.background=null,t.setClearColor(0,1),T.city.viewport.set(o*l,r*l,l,l),T.city.scissor.copy(T.city.viewport),T.city.scissorTest=!0,t.setRenderTarget(T.city);try{t.render(e,at)}finally{t.setClearColor(f,h),Object.assign(e,{overrideMaterial:u,background:d})}}function ol(t){for(const[e,n,o]of[[Xo,T.city,T.shades[0]],[Yo,T.shades[0],T.houses]]){const r=K.shade.value;K.shade.value=n.texture,t.setRenderTarget(o),t.render(e,be),K.shade.value=r}T.frame={...F}}function rl(){pn=Ct?-1:oe(),ye=Ct;const{ray:t,sun:e,air:n}=Ct??{ray:ft.sunRay.value,sun:ft.sunPower.value,air:ft.skyPower.value};ee.ray=[...t],ee.power=Array.from(e,o=>t[1]>0?.5*o:0),ee.air=Array.from(n,o=>.34*o)}function al(t){const[e,n,o]=ee.ray,r=Math.max(.001,Math.hypot(e,o)),a=Math.max(.02,n)/r,s=F.size/qe[0],c=Math.min(11,Math.ceil(Math.log2(90/a/s)));let i=H?K.shade.value:T.houses.texture;const[l,u]=T.shades;for(const d=Math.min(c,H+2);H<d;H++){const f=H,h=c-1-f&1?l:u,p=s*2**f;K.shade.value=i,K.leap.value.set(e/r*p/F.size,o/r*p/F.size,p*a),t.setRenderTarget(h),t.render(Ko,be),i=h.texture}return K.shade.value=i,H<c?!1:(H=0,!0)}function sl(t,e){const{autoClear:n}=t,{background:o}=e,{size:r}=F;Object.assign(Vt,{left:-r/2,right:r/2,bottom:r/2,top:-r/2}),Vt.position.copy(at.position),Vt.quaternion.copy(at.quaternion),Vt.updateMatrixWorld(),Vt.updateProjectionMatrix(),Fa.value=ee.ray,t.setRenderTarget(T.shown),t.render(Qo,be),t.autoClear=!1,e.background=null;try{t.render(e,Vt)}finally{t.autoClear=n,e.background=o}}function mn(t){const e=[900,2e3];let n=qe.indexOf(V);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return qe[n]}function Ar(t,e,n){const o=t-e,r=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+r)/n*4)*n/4}let Po=!1;function Rc(t,e,n,o,r,a,s,c=0){O?Bn=performance.now():performance.now()-Bn>Xi&&Yi(),s?{x:n,z:o,range:r}=s:Po&&Math.max(Math.abs(n-ce),Math.abs(o-Ie))>V/8&&Sr(),Po=!!s,O&&mn(r)!==V&&Sr();for(let i=0;i<3;i++)if(ll(t,e,n,o,r,a,c),!O||!gt.cityFrame.value.w||gt.cityFrame.value.w===1/V)return}function il(t,e,n){const o=n/2/R,r=t/R,a=e/R;return lr(r-o,a-o)&&lr(r+o,a+o)}function ll(t,e,n,o,r,a,s){var l,u,d;const c=!ft.dayMix.value&&!Ct;if(c&&(!Jo||mn(r)!==qe[0]&&!O)||!O&&!il(n,o,mn(r))||(T||_a(t),!Wa)||Po&&O===2+fn)return;const i=t.getRenderTarget();if(!O){const f=mn(r),h=f/16,p=ce===void 0||f!==V||Math.max(Math.abs(n-ce),Math.abs(o-Ie))>h,m=performance.now(),y=_e&&s&&m-(Co??(Co=m))<s,w=!y&&m-Lo>(F?400:0);if(!F&&y||a&&F&&f===V)return;if(_e&&w||p)p&&(ce=Ar(n,ce,h),Ie=Ar(o,Ie,h),V=f,ge=Me),_e=!1,mo=ge||Me,ge=0,Co=void 0,O=1;else{if(c)return;if(Ct?ye!==Ct:pn!==oe()){if(!Ct&&Qi())return void(pn=oe());O=2}else return void(lt==null?void 0:lt())}}if(O===1){for(H||(el(ce,Ie),t.initTexture(ae));!(mo>>H&1);)H++;nl(t,e,H++),mo>>H||(H=0,ol(t),O=c?0:2,c&&(pn=-1,(u=gt.cityGlow).value??(u.value=(l=T.glow)[0]??(l[0]=T.atlas()))))}else if(O===2)H||rl(),al(t)&&(O=3);else{const f=O-3,{work:h,gather:p,gatherNumbers:m}=T,y=(d=T.glow)[1]??(d[1]=T.atlas()),w=h.numbers(m({level:f,cells:Bt,frame:F,...ee}));if(p.run([{bind:[y,T.houses.texture,K.shade.value,ae,h.soft,w],groups:[Bt/8,Bt/8]}]),++O===3+fn){O=0,T.glow.reverse();const x=Bt*fn/vn;gt.cityGlow.value&&h.copy(T.glow[1-T.glow.indexOf(y)],y,0,x,Bt*vn,x/2),gt.cityGlow.value=y,sl(t,e),gt.cityShade.value=T.shown.texture,gt.cityFrame.value.set(F.x,F.z,F.base,1/F.size),Je()}}t.setRenderTarget(i)}const cl=3,ul=3,ne=cl*ul,Dn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(ne*4)},castBody:{value:new Float32Array(ne*4)},castRoof:{value:new Float32Array(ne*4)}},fl=`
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
}`;function Fc(){Dn.castCount.value=0,Dn.castTop.value=-1e4}const Tr=3.27;function jc({x:t,z:e,yaw:n,level:o,slope:r,hinges:a,layout:s,strength:c}){if(c<=0)return;const{castCount:i,castTop:l,castPose:u,castBody:d,castRoof:f}=Dn,h=s.length/2,p=Math.tan(r),m=s.rail;l.value=Math.max(l.value,o+Tr+h*Math.abs(p));const y=m?[-h,m.front.pivot,m.rear.pivot,h]:[-h,h];for(let w=1;w<y.length&&i.value<ne;w++){const x=(y[w-1]+y[w])/2,A=(y[w]-y[w-1])/2,v=gs(m,x),k=v&&(a==null?void 0:a[v.lane])||0,g=(v==null?void 0:v.pivot)??0,b=Math.sin(k)*(x-g),M=Math.cos(k)*(x-g)+g,L=Math.cos(n),S=Math.sin(n),C=4*i.value++;u.value.set([t+L*b+S*M,e-S*b+L*M,Math.cos(n+k),Math.sin(n+k)],C),d.value.set([s.width/2,A,o-M*p,p],C),f.value.set([Tr,Math.hypot(s.width/2,A),c,0],C)}}const E=new $r(-1,1,1,-1,.5,2400),Ro=new mt,Fo=new Wr,tr=new _;E.layers.set(1);let yn;const Ic=t=>{yn=t};let Lr;function hl(){if(Lr===oe())return;Lr=oe();const[t,e,n]=ft.sunRay.value;Ro.set(t,Math.max(e,.05),n).normalize(),E.position.copy(Ro),E.lookAt(0,0,0),Fo.copy(E.quaternion).invert(),tr.makeRotationFromQuaternion(Fo),bt=!0}const er=new qr({side:_n,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Zt={sunScroll:{value:new Ue},sunDepth:{value:null},sunMatrix:{value:new _},sunParams:{value:new mt(0,0,0)},sunSoft:{value:new Ue},...Dn},dl=t=>`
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
${fl}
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
sunHit*=mix(1.,${Qa},snowCover);
#endif
}
`,Ec=dl(!1);function pl(t,e,n,o,r){const a=t>0?8-t:0,s=e>0?8-e:0;t&&jo(a,0,Math.abs(t),8,n,o,r),e&&jo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,r)}function jo(t,e,n,o,r,a,s){for(let c=e;c<e+o;){const i=c+a&7,l=Math.min(8-i,e+o-c);for(let u=t;u<t+n;){const d=u+r&7,f=Math.min(8-d,t+n-u);s(u,c,d,i,f,l),u+=f}c+=l}}let ln,cn,Cr,Io=850,Eo=!1;function $a(){const t=On()?1024:2048,e=new Er(t,t,ps);return e.wrapS=e.wrapT=wo,e.compareFunction=ms,e.magFilter=e.minFilter=jt,new Wo(t,t,{format:Un,depthTexture:e})}const Bc=()=>({material:er,camera:E,target:U??$a()});let U,bt=!0,nr=!1,Xe,Ye,ut,$e=-1/0;const Dt=new mt,ze=[],or=[],Ee={x:0,y:0,w:0,h:0},Dc=t=>{t===er?bt=!0:Oa()};function Wc(t=!1,e){t||Oa(e),e?!bt&&!e.isEmpty()&&(t?or:ze).push(e.clone().applyMatrix4(tr)):t?nr=!0:bt=!0}function qa(t,e,n){let o=8,r=8,a=0,s=0;for(const{min:c,max:i}of ze){const l=Math.max(0,Math.floor((c.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),d=Math.max(0,Math.floor((c.y-e)/n-.01)),f=Math.min(8,Math.ceil((i.y-e)/n+.01));l>=u||d>=f||(o=Math.min(o,l),a=Math.max(a,u),r=Math.min(r,d),s=Math.max(s,f))}return o>=a?!1:(Object.assign(Ee,{x:o,y:r,w:a-o,h:s-r}),!0)}const Oc=t=>$e>=t;function _c(t,e,n,o,r,a=!1,s=0,c=a){const i=Zt.sunParams.value,l=Ja(),u=It.value&&ft.sunLight.value[0]>0;if(i.z=u?1-Gr.smoothstep(r,l?850:1900,l?1550:3e3):0,!i.z)return;hl();const d=Eo&&r<Io;if(!a&&!c&&(nr&&(bt=!0),ze.push(...or.splice(0))),a&&U&&ut&&!d&&!bt){performance.now()-$e>=Math.max(s,150)&&Pr(t,e);return}U||(U=$a(),U.width===1024&&(Io=1300),i.x=1/U.width);const f=r<86||ut===160&&r<116,h=r>440||ut===1024&&r>=300,p=!l&&U.width>=2048&&r>(ut===2048?620:760),m=f?160:p?2048:h?1024:448,y=m/8;Dt.set(n,18,o).applyQuaternion(Fo);const w=Math.round(Dt.x/y)*y,x=Math.round(Dt.y/y)*y;if((!bt||performance.now()-$e<Math.max(s,150))&&!d&&Xe===w&&Ye===x&&ut===m){performance.now()-$e>=Math.max(s,150)&&Pr(t,e);return}Ua(t,e,w,x,m,r)}function Pr(t,e){ze.length&&(qa(Xe-ut/2,Ye-ut/2,ut/8)&&Ua(t,e,Xe,Ye,ut,1/0,!0),ze.length=0)}function Ua(t,e,n,o,r,a,s=!1){const c=Zt.sunParams.value,i=r/8,l=(n-Xe)/i,u=(o-Ye)/i,d=s||!bt&&r===ut&&r>=1024&&Math.abs(n-ln)<=r&&Math.abs(o-cn)<=r&&a>=Io&&Math.abs(Dt.z-Cr)<400&&Math.abs(l)+Math.abs(u)===1&&!qa(n-r/2,o-r/2,i);d||(ln=n,cn=o,Cr=Dt.z,E.far=r>1024?6400:2400,Dt.set(n,o,Dt.z).applyQuaternion(E.quaternion),E.position.copy(Dt).addScaledVector(Ro,E.far/2),E.updateMatrixWorld());const f=(n-ln)/i&7,h=(o-cn)/i&7,p=n-ln-r/2,m=o-cn-r/2,y=U.width/8;function w(b,M,L,S){E.left=p+b*i,E.bottom=m+M*i,E.right=E.left+L*i,E.top=E.bottom+S*i,E.updateProjectionMatrix()}function x(b,M,L,S,C,P){w(b,M,C,P),U.viewport.set(L*y,S*y,C*y,P*y),U.scissor.copy(U.viewport),U.scissorTest=C*P<64,t.setRenderTarget(U),t.render(e,E)}bt=!1,!s&&!d&&(nr=!1,or.length=0),ze.length=0,$e=performance.now();const A=t.getRenderTarget(),v=e.overrideMaterial,k=e.background;let g;try{e.background=null,e.overrideMaterial=er,r===160&&(g=yn==null?void 0:yn({a:n,b:o,width:r,texel:r/U.width,rays:tr}))&&(g.visible=!0),s?jo(Ee.x,Ee.y,Ee.w,Ee.h,f,h,x):d?pl(l,u,f,h,x):x(0,0,0,0,8,8),w(0,0,8,8),Zt.sunScroll.value.set(f/8,h/8),c.y=r/U.width*1.35,r>448||jr("soft")?Zt.sunSoft.value.set(0,0):Zt.sunSoft.value.set(.42/r,16/(E.far-E.near)),Zt.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),Eo=s?Eo:d,Xe=n,Ye=o,ut=r,Zt.sunDepth.value=U.depthTexture}catch(b){throw bt=!0,b}finally{g&&(g.visible=!1),t.setRenderTarget(A),e.overrideMaterial=v,e.background=k}}const Na={value:new gn},tn=[.905,-.426,5.2];let Y=tn,ct=tn,it=tn[2],vo;function Ga(){Na.value.set(ct[0],ct[1],(.003+.00512*it)/.0296,Math.sqrt(it/tn[2]))}Ga();function $c({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Y=tn;return}const n=t*Math.PI/180;Y=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:ct.slice(0,2),Math.min(18,Math.max(0,e))]}function ml(t){const e=vo===void 0?1/0:Math.min(.1,Math.max(0,t-vo));if(vo=t,ct===Y&&it===Y[2])return!1;const n=ct[0]*Y[0]+ct[1]*Y[1]<.985,o=n?0:Y[2];return it+=Math.min(Math.abs(o-it),1.6*e)*Math.sign(o-it),e===1/0&&(it=Y[2]),(!n||!it||e===1/0)&&(n?ct=Y:it===Y[2]&&(Y=ct=[ct[0],ct[1],it])),Ga(),ct===Y&&it===Y[2]}const yl=`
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
${ts}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,go=4,ue={seaIce:rs,seaWind:Na,waveField:{value:null},skyMirror:{value:null},lampPaths:{value:null},lampView:{value:new gn},lampEye:{value:new Ue},ferries:{value:Array.from({length:go},()=>new gn)},bends:{value:new Float32Array(go)},speeds:{value:new Float32Array(go)},boatCount:{value:0}};function qc(t,e,n){ml(as.value)&&ss();let o=0;for(const r of t){if(r.mode!=="ferry"||Math.hypot(e-r.x,n-r.z)>3800)continue;const a=(r.angle+(r.reverse?180:0))*Math.PI/180;if(ue.ferries.value[o].set(r.x,r.z,-Math.sin(a),Math.cos(a)),ue.bends.value[o]=r.bend||0,ue.speeds.value[o]=Gr.smoothstep(r.speed||0,.35,5.6),++o===ue.ferries.value.length)break}ue.boatCount.value=o}const vl=`
uniform vec3 skyFire;
${es}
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
`;async function gl(){try{return await Xr(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await Hn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Uc(t){const e=new xn(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=wo,e.generateMipmaps=!0,e.anisotropy=On()?1:2,e.magFilter=jt,e.minFilter=ys,e.needsUpdate=!0,ue.waveField.value=e,gl().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const r=ws(new xn(n,256,256,Un));r.wrapS=r.wrapT=wo,r.generateMipmaps=!0,r.magFilter=jt,r.minFilter=vs,r.needsUpdate=!0;const a=new $n(new Or(2,2),new qn({depthWrite:!1,uniforms:{daylight:It,grain:{value:r},...os},vertexShader:`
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
      ${yl}
      ${vl}
      ${ns}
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
}`}));return a.renderOrder=100,a.frustumCulled=!1,t.add(a),r}const un=192,Wn=new xn(new Uint8Array(un*un*4),un,un,Nr);Wn.minFilter=Wn.magFilter=jt;Wn.needsUpdate=!0;const Nc={lampField:{value:Wn},lampCorner:{value:new Ue(1e6,1e6)}},Gc={points:null,count:0,from:0,to:0,turn:0},Hc={walls:new Map,doors:new Map,stale:!1},Vc=`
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
`;function wl({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:r,groups:a,lanes:s,apron:c}){const{x:i,z:l,pixelsWide:u,pixelsHigh:d,metresPerPixel:f}=t,h=u*f,p=d*f,m=Se(i,l);if(Se(i+h,l+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!c.patches.length||Se(c.x,c.z)!==m||c.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],w=Math.cos(e),x=Math.sin(e);for(const[g,b,M,L="south"]of a){const S=M.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");S.forEach((C,P)=>{for(let I=0;I<C.length;I++){const X=C[I];if(X===" ")continue;const Q=r[X];if(!Q||!["produce","textiles"].includes(Q.goods))throw Error("Unknown stall design "+X);const yt=(I-(C.length-1)*.5)*n,Ht=(P-(S.length-1)*.5)*o,st=i+g*f+yt*w+Ht*x,zt=l+b*f+Ht*w-yt*x;if(!(st>=i&&st<i+h&&zt>=l&&zt<l+p))throw Error("Stall outside market crop");const W=P===0&&(S.length>1||L==="north")?-1:1;y.push({x:st,z:zt,canopy:Q,yaw:e,front:W,heading:e+(W<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of s){const[b,M,L,S]=g;if(g.length!==6||!g.every(Number.isFinite)||b===L&&M===S)throw Error("Invalid market lane");if(Se(b,M)!==m||Se(L,S)!==m)throw Error("Market lane outside tile")}function A(g,b,M,L,S){const C=S+Math.abs(M),P=S+Math.abs(L);if(g+C<=i||b+P<=l||g-C>=i+h||b-P>=l+p)return!1;const I=S*(Math.abs(M)+Math.abs(L));for(const X of y){const Q=X.x-g,yt=X.z-b;if(Math.abs(Q)<C&&Math.abs(yt)<P&&(!I||Math.abs(Q*L-yt*M)<I))return!0}return!1}function v(g,b,M=1.92){return A(g,b,0,0,M)}function k({x:g,z:b,dx:M,dz:L,offset:S,length:C}){const P=M*C/2,I=L*C/2;return A(g+L*S+P,b-M*S+I,P,I,2.4)}return{tile:m,frame:{x:i,z:l,width:h,depth:p},apron:c,yaw:e,stalls:y,lanes:s,obstructed:v,crossesStalls:k}}const xl={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Zc=wl(xl);export{Ys as $,_l as A,Ol as B,Kl as C,vl as D,Ac as E,Na as F,Xr as G,jn as H,Hn as I,Ls as J,Cs as K,Rs as L,Ps as M,Gc as N,Zs as O,Xl as P,Yl as Q,Wc as R,ac as S,hc as T,si as U,Kn as V,Fs as W,tc as X,Ql as Y,oc as Z,Ns as _,Pc as a,ec as a$,dc as a0,vc as a1,li as a2,pi as a3,sr as a4,rc as a5,Dn as a6,fl as a7,xc as a8,ue as a9,cc as aA,uc as aB,Is as aC,Mc as aD,kc as aE,qi as aF,zc as aG,Ti as aH,Sl as aI,_t as aJ,go as aK,Fc as aL,jc as aM,Al as aN,Ic as aO,Pa as aP,Qr as aQ,Ut as aR,El as aS,Bs as aT,Bl as aU,sc as aV,ea as aW,j as aX,q as aY,ic as aZ,nc as a_,Hc as aa,Yr as ab,Oa as ac,Ke as ad,xl as ae,dl as af,Tl as ag,Ai as ah,Ll as ai,_o as aj,$c as ak,Ji as al,Rl as am,lc as an,Wl as ao,Zr as ap,Ge as aq,Qs as ar,We as as,Fl as at,jl as au,Il as av,js as aw,Se as ax,se as ay,N as az,yl as b,Sc as b0,fc as b1,Lc as b2,Mt as b3,pt as b4,Dl as b5,Js as b6,Ds as b7,Tc as b8,Je as b9,lr as ba,Zl as bb,Jl as bc,bc as bd,Dc as be,Pl as bf,Uc as bg,Xs as bh,wc as bi,_c as bj,Oc as bk,Rc as bl,qc as bm,gc as bn,Cc as c,Ca as d,Ec as e,Zt as f,mc as g,Gt as h,yc as i,Vc as j,Zc as k,Nc as l,Gn as m,pc as n,Nl as o,Oi as p,B as q,Ul as r,Bc as s,R as t,Cl as u,Gl as v,Hl as w,Vl as x,$l as y,ql as z};
