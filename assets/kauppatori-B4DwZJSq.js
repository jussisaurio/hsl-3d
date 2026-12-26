const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-Co_ko8SM.js","assets/three-4VSrGvoe.js","assets/bounce-light-C4FPCTaP.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as Pt,O as Qt,o as Ar,s as lt,K as va,c as kn,$ as Ie,j as on,k as Qe,g as pt,a0 as Tr,P as Lr,a1 as Cr,a2 as Pr,u as Fr,a3 as Rr,q as Ir,a4 as Er,w as jr,Q as Br}from"./three-4VSrGvoe.js";import{i as ga,M as q,V as ht,D as An,ck as Lt,f as bo,C as Mo,cr as Wr,j as zo,$ as Ct,an as wa,ar as _r,B as xa,F as ba,ah as So,af as Tn,Q as Et,Z as an,aX as Ma,aR as Dr,a as rn,cB as za,ay as $r,b4 as Sa,cp as ka,at as Aa,cG as Ta,aD as sn,bg as Ln,H as La,cE as Or,ci as $n,cK as qr,aB as Ca,a2 as No,cj as Pa,aJ as Nr,Y as no,a7 as Gr,m as Ur,cL as Hr}from"./core-ChOuTcgi.js";import Jt from"/hsl-3d/assets/data-2dcf63f9ad3f083777446b8f.js";import{i as Vr,p as Zr}from"./card-only-RD6dG7wJ.js";const Xr=14,Kr=9327,Yr=4742,Qr=1216,Jr=16,ts=2,es={west:-4,east:4,north:-3,south:4},ns={west:-23,east:17,north:-22,south:10},ko={zoom:Xr,originX:Kr,originZ:Yr,tileSize:Qr,terrainStep:Jr,roofStep:ts,bundledBounds:es,bounds:ns},{zoom:Ee,originX:ft,originZ:wt,tileSize:P,terrainStep:$,roofStep:Wi}=ko,Fa=Object.freeze(ko.bundledBounds),_i=P/2,U=Object.freeze(ko.bounds),oe=Object.freeze([U.west*P,U.east*P,U.north*P,U.south*P]),je=2**Ee,Cn=je/2,os=t=>(t/360*je+Cn-ft)*P,as=t=>(Cn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-wt)*P,rs=t=>Math.atan(Math.sinh(Math.PI*(1-(wt+t/P)/Cn)))*180/Math.PI,ss=t=>(t/P+ft-Cn)*360/je;function Di(t,e){return[os(e),as(t)]}function $i(t,e){return[rs(e),ss(t)]}function Pn(t,e){return ft+t+"-"+(wt+e)}function we(t,e){return Pn(Math.floor(t/P),Math.floor(e/P))}const Oi=Pn(0,0);function is(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=je||o>=je)throw new RangeError("Tile outside grid "+t);return[n-ft,o-wt]}const Ra="/detail-index.pack";function ls(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function cs(t,e,n=Ra){let o;return function(){return o??(o=e(n).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(t,s)}).catch(r=>{throw o=void 0,r}))}}var ma;const Wt=((ma=Jt)==null?void 0:ma[Ra])&&cs(Jt,Fn);function qi(){Wt==null||Wt().catch(()=>{})}const Ni=()=>Wt==null?void 0:Wt();function Ia(t){return!Jt||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(Jt[t]??t.slice(1))}let Ea=!0;queueMicrotask(()=>{Ea=!1});async function Fn(t,e){var a,r;Ea&&await Promise.resolve(),Wt&&!Jt[t]&&ls(t)&&((a=e==null?void 0:e.signal)==null||a.throwIfAborted(),await Wt(),(r=e==null?void 0:e.signal)==null||r.throwIfAborted());const n=Ia(t),o=await globalThis.fetch(n,e);return!Jt||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function Go(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const us=3e4;async function ja(t,e,n=[],o){o==null||o.throwIfAborted();const a=t();let r,s;try{return await new Promise((l,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),a.onmessage=({data:c})=>l(c),Go(a,i),r=setTimeout(()=>i(Error("Worker job timed out")),us),e instanceof Promise?e.then(c=>{a.onmessage&&!(o!=null&&o.aborted)&&a.postMessage(c,n)}).catch(i):e!==void 0&&a.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),a.onmessage=null,Go(a,null),a.terminate()}}function fs(t){const e=globalThis.__hslBoot,n=Ia(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function hs(t){const e=await fs(t);if(e)return e;const n=await Fn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Ao(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:a=>(a-t)/n,v:a=>(a-e)/o,x:a=>t+a*n,z:a=>e+a*o})}const Ba=Ao(oe[0],oe[2],oe[1]-oe[0],oe[3]-oe[2]),Gi=Ao(-3600,-7800,12e3),Ui=Ao(-2150,-1800,5200);function To(t,e=Ee){const n=2**(Ee-e);return{size:P*n,scale:n,west:Math.floor((ft+t.west/P)/n),north:Math.floor((wt+t.north/P)/n),east:Math.ceil((ft+t.x(1)/P)/n),south:Math.ceil((wt+t.z(1)/P)/n)}}function Hi(t){const e=To(t),n=[];for(let o=e.north;o<e.south;o++)for(let a=e.west;a<e.east;a++){const r=a-ft,s=o-wt;n.push({key:Pn(r,s),u:t.u(r*P),v:t.v(s*P),width:P/t.width,height:P/t.height})}return n}const ln=11,Vi=1024,Vt=To(Ba,ln),Zi=Vt.size,_t=Vt.scale,Xi={west:(Vt.west*_t-ft)*P,east:(Vt.east*_t-ft)*P,north:(Vt.north*_t-wt)*P},ds=To(Ba,ln-1);function Ki(t,e,n){const o=t===ln?Vt:t===ln-1?ds:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function Wa(){const{west:t,north:e,east:n,south:o}=Vt,a=[];for(let r=t;r<n;r++)for(let s=e;s<o;s++){const l=r*_t-ft,i=s*_t-wt;a.push({key:r+"-"+s,dx:l,dz:i})}return a}const ps=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...ps,path:2,rail:3,transit:2});const W=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Yi=[W.road,W.junction,W.tram,W.railway,W.terminal,W.garden],Qi=[W.pavement,W.kerb,W.tactile,W.zebra,W.line,W.hatch,W.border,W.speed30,W.exposedTram,W.junction],Ji=30,tl=7.5,el=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),nl="Street strips",ol=6,al=65536,rl=1e3;new Set(Object.values(W));W.railway+"",W.terminal+"",W.kerb+"";const O=P/$,xe=O+1;function sl(t,e,n,o=new Float32Array(xe*xe)){for(let a=0;a<xe;a++)for(let r=0;r<xe;r++)o[a*xe+r]=n(t*P+$*r,e*P+$*a);return o}function Uo(t,e,n,o,a){return t+(e-t)*o+(n-t)*a}function il(t,e,n){const o=Math.floor(e/$)*$,a=Math.floor(n/$)*$,r=(e-o)/$,s=(n-a)/$,l=t(o+$,a),i=t(o,a+$);return r+s<=1?Uo(t(o,a),l,i,r,s):Uo(t(o+$,a+$),i,l,1-r,1-s)}const ct=(U.east-U.west)*O+1,Be=(U.south-U.north)*O+1;function On(t){const e=new Int8Array(t),n=new Int16Array(Be*ct);let o=0;for(let r=0;r<Be;r++){let s=0,l=0;for(let i=r*ct;i<(r+1)*ct;i++){const c=r?n[i-ct]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+c-l+u,l=c}}if(o!==e.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:r,dz:s}of Wa())a.set(r+","+s,Oa(n,r,s));return{heights:n,regions:a}}const _a=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,Da=12,$a=O*_t/4;function Oa(t,e,n,o){const a=$a+1,r=new Float32Array(a*a);if(!t&&!o)return r.fill(-2);const s=(e-U.west)*O,l=(n-U.north)*O,i=new Int16Array(a+1);i.fill(32767);for(let c=-1;c<a;c++){const u=l+c*4,f=Math.max(u,0),h=Math.min(Be-1,u+4);let d=32767;for(let p=-1;p<a;p++){const m=s+p*4,y=Math.max(m,0),w=Math.min(ct-1,m+4);let z=32767;for(let v=f;v<=h;v++){if(o){for(let g=y;g<=w;g++)z=Math.min(z,Lo(o,g,v));continue}const A=v*ct+w;for(let g=v*ct+y;g<=A;g++)z=Math.min(z,t[g])}const T=Math.min(i[p+1],z);i[p+1]=z,p>=0&&c>=0&&(r[c*a+p]=Math.min(T,d)*.1-(_a(e*O+p*4,n*O+c*4)?Da:2)),d=T}}return r}const ms=Math.ceil(ct/8);function Lo(t,e,n){const o=(n>>3)*ms+(e>>3),a=t.address[o];if(!a)return t.base[o];const r=(n&7)*8+(e&7);return a>0?t.base[o]+t.bytes[(a-1)*64+r]:t.full[(-a-1)*64+r]}const se=4,tt=se*O+4,_=tt*2+1;(-U.north*O-tt)*ct+-U.west*O-tt;const ke=2,Ht=(se-ke)*O,ie=_-Ht,ys=[[Ht,Ht,ie,ie]],vs=[[0,0,_,Ht],[0,Ht,Ht,ie],[ie,Ht,_,ie],[0,ie,_,_]];function qa(t,e,n=new Int16Array(_*_)){const o=new Int8Array(t);let a=0;for(const[r,s,l,i]of e)for(let c=s;c<i;c++){let u=0,f=0;for(let h=c*_+r,d=c*_+l;h<d;h++){const p=c>s?n[h-_]:0;let m=o[a++];m===-128&&(m=o[a++]&255|o[a++]<<8),u=n[h]=m+u+p-f,f=p}}if(a!==o.length)throw Error("Invalid centre grid");return n}function gs(t){const e=new Map,n=$a+1,o=new Float32Array(n*n).fill(-2);for(const{dx:a,dz:r}of Wa()){if(a>=se||a+_t<=-se||r>=se||r+_t<=-se){e.set(a+","+r,o);continue}const s=o.slice();e.set(a+","+r,s);for(let l=0;l<n;l++){const i=r*O+l*4;if(!(Math.abs(i)>tt-4))for(let c=0;c<n;c++){const u=a*O+c*4;if(Math.abs(u)>tt-4)continue;let f=32767;for(let h=-4;h<=4;h++){const d=(tt+i+h)*_+tt+u;for(let p=d-4;p<=d+4;p++)f=Math.min(f,t[p])}s[l*n+c]=f*.1-(_a(u,i)?Da:2)}}}return e}const We=8,Ft=new Map,cn=(t,e)=>(t+32768)*65536+e+32768;let Na=0;const ws=()=>Na;function ll(t,e){const n=[],o=[],a=new Map,r=new Map,s=([u,f,h])=>{let d=a.get(u);d||a.set(u,d=new Map);let p=d.get(h);return p||d.set(h,p=new Map),p.has(f)||p.set(f,n.push(u,f,h)/3-1),p.get(f)};for(const u of t)if(u!=null&&u.treads)for(let f=0;f<u.treads.length;f+=2)for(let h=u.treads[f];h<u.treads[f+1];h+=3){const[d,p,m]=[0,1,2].map(R=>{const B=3*u.index[h+R];return u.xyz.subarray(B,B+3)});if([d,p,m].every(([R,B,X])=>B<Math.max(0,e(R,X))))continue;const y=p[0]-d[0],w=p[2]-d[2],z=m[0]-d[0],T=m[2]-d[2],v=Math.abs(y*T-w*z),A=p[1]-d[1],g=m[1]-d[1],b=Math.hypot(A*T-w*g,v,y*g-A*z);if(v<1e-4||v<.5*b)continue;const x=o.length/3;o.push(s(d),s(p),s(m));const[L,k,C,F]=[Math.min(d[0],p[0],m[0]),Math.max(d[0],p[0],m[0]),Math.min(d[2],p[2],m[2]),Math.max(d[2],p[2],m[2])].map(R=>Math.floor(R/We));for(let R=L;R<=k;R++)for(let B=C;B<=F;B++){const X=r.get(cn(R,B));X?X.push(x):r.set(cn(R,B),[x])}}const l=Float64Array.from(r.keys()),i=new Uint32Array(l.length+1);[...r.values()].forEach((u,f)=>{i[f+1]=i[f]+u.length});const c=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:c(n.length/3).from(o),keys:l,starts:i,list:c(o.length/3).from([...r.values()].flat())}}const qn=new Map;function cl(t,e){var o;const n=qn.get(t);if(n)for(const a of n.keys){const r=(o=Ft.get(a))==null?void 0:o.filter(s=>s.floor!==n);r!=null&&r.length?Ft.set(a,r):Ft.delete(a)}qn.delete(t),e&&(qn.set(t,e),e.keys.forEach((a,r)=>{const s={floor:e,from:e.starts[r],to:e.starts[r+1]},l=Ft.get(a);l?l.push(s):Ft.set(a,[s])})),Na++}const xs=(t,e)=>Ft.has(cn(Math.floor(t/We),Math.floor(e/We)));function Ga(t,e,n){const o=Ft.size&&Ft.get(cn(Math.floor(t/We),Math.floor(e/We)));if(!o)return n;let a=n;for(const{floor:{xyz:r,corners:s,list:l},from:i,to:c}of o)for(let u=i;u<c;u++){const f=3*l[u],h=3*s[f],d=3*s[f+1],p=3*s[f+2],m=r[h],y=r[h+2],w=r[d]-m,z=r[d+2]-y,T=r[p]-m,v=r[p+2]-y,A=t-m,g=e-y,b=w*v-z*T,x=(A*v-g*T)/b,L=(w*g-z*A)/b;if(x<-1e-6||L<-1e-6||x+L>1.000001)continue;const k=r[h+1]+x*(r[d+1]-r[h+1])+L*(r[p+1]-r[h+1]);k>a&&(a=k)}return a}let le;async function bs(t){if(typeof Worker>"u")return On(t);try{return await ja(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?On(t):On(await Co())}}let ut,At,Ms,Zt=ct,Le=Be,_e=-U.west*O,Rn=-U.north*O;async function Co(t="/terrain.bin"){return hs(t)}let J=!1,De=!1,Je,In=0,Nn,Ve=0;async function un(t){const e=await Co(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(ut=qa(e,ys),J=De=!0):({heights:ut,blocks:At,regions:le}=await bs(e),J=De=!1),Zt=J?_:ct,Le=J?_:Be,_e=J?tt:-U.west*O,Rn=J?tt:-U.north*O,In++}async function Ua(){const t=await Co("/surround.bin");qa(t,vs,ut),le=void 0,In++,De=!1,performance.mark("hsl-surround")}async function zs(){await ks(),De&&(Je??(Je=Ua().catch(async()=>{try{await un()}finally{Je=void 0}})),await Je)}function Ho(t,e,n=!1){return De?(!Je&&performance.now()>=Ve&&zs().catch(()=>{Ve=performance.now()+5e3}),t>=-ke&&t<ke&&e>=-ke&&e<ke):!J||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!Nn&&performance.now()>=Ve&&(Nn=un().catch(o=>{Nn=null,Ve=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function ul(){return J}async function Ss(){var t,e;if((t=Jt)!=null&&t["/centre.bin"])try{await un("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await Ua();return}catch(n){console.warn("Loading full terrain",n)}return un()}function ks(){return Ms??(Ms=Ss().catch(t=>{console.warn("Terrain unavailable",t)}))}function zt(t,e){return(At?Lo(At,t,e):ut[e*Zt+t])*.1}function $t(t,e){if(!ut&&!At)return 0;const n=t/$,o=e/$,a=Math.floor(n),r=Math.floor(o),s=n-a,l=o-r,i=a+_e,c=r+Rn;if(J&&(i<0||c<0||i>=Zt||c>=Le))return 0;const u=Math.max(0,Math.min(Zt-1,i)),f=Math.max(0,Math.min(Le-1,c));if(s===0&&l===0)return zt(u,f);const h=i<0||i>=Zt-1?u:u+1,d=c<0||c>=Le-1?f:f+1,p=zt(h,f),m=zt(u,d);if(s+l<=1){const w=zt(u,f);return w+(p-w)*s+(m-w)*l}const y=zt(h,d);return y+(m-y)*(1-s)+(p-y)*(1-l)}let mt;const fl=t=>{mt!==t&&In++,mt=t},hl=()=>In+ws();function En(t,e,n,o,a,r){if(n===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=$t(t,e),l=Ga(t,e,s);if(!mt)return l;const i=n===void 0?l:Math.max(l,mt(t,e,s,n,o,a));if(r===void 0)return i;const c=Math.max(l,mt(t,e,s,NaN,NaN,a));return Math.abs(c-r)<Math.abs(i-r)?c:i}const As=(t,e)=>En(t,e,0,0),Ts=(t,e)=>En(t,e,NaN,NaN),Ls=(t,e)=>Ga(t,e,$t(t,e)),dl=(t,e,n,o,a)=>a>0?Ts(t,e):a<0?Ls(t,e):En(t,e,n,o),pl=(t,e)=>{var n;return xs(t,e)||!!((n=mt==null?void 0:mt.near)!=null&&n.call(mt,t,e))};function ml(t,e,n){const o=As(t,e);return n>0?Math.max(o,$t(t,e)+n):o+(n||0)}let Ha,Va;const Cs=(t,e,n)=>En(t,e,Ha,Va,4,n);function yl(t,e){return Ha=t,Va=e,Cs}function vl(){if(J)return ut.slice();const t=new Int16Array(_*_);if(!ut&&!At)return t;for(let e=0;e<_;e++){const n=Rn-tt+e;if(At)for(let o=0;o<_;o++)t[e*_+o]=Lo(At,_e-tt+o,n);else{const o=n*Zt+_e-tt;t.set(ut.subarray(o,o+_),e*_)}}return t}function gl(t,e){return J&&(le??(le=gs(ut))),(le==null?void 0:le.get(t+","+e))??Oa(J?null:ut,t,e,At)}function be(t,e,n,o,a,r){return a+r<=1?t+(e-t)*a+(n-t)*r:o+(n-o)*(1-a)+(e-o)*(1-r)}function wl(t,e,n){const o=t/$,a=e/$,r=Math.floor(o),s=Math.floor(a),l=o-r,i=a-s,c=.5/$,u=r+_e,f=s+Rn;if(!ut&&!At||u<0||f<0||u>=Zt-1||f>=Le-1||l<=c||l>=1-c||i<=c||i>=1-c)return!1;const h=zt(u,f),d=zt(u+1,f),p=zt(u,f+1),m=zt(u+1,f+1);return n[0]=be(h,d,p,m,l,i),n[1]=be(h,d,p,m,l+c,i)-be(h,d,p,m,l-c,i),n[2]=be(h,d,p,m,l,i+c)-be(h,d,p,m,l,i-c),!0}const Za="https://tiles.openfreemap.org/planet/20261122_124456_pt",xl={type:"vector",tiles:[Za+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:Ee};function Ps(){const{west:t,east:e,north:n,south:o}=Fa,a=[];for(let r=t;r<e;r++)for(let s=n;s<o;s++)a.push(Pn(r,s));return a}function bl(t,e){const{west:n,east:o,north:a,south:r}=Fa;return t>=n&&t<o&&e>=a&&e<r}function Ml(t,e){return`${Za}/${Ee}/${ft+t}/${wt+e}.pbf`}const Fs=4,fn=2,Xa=6,Ka=1.125,ge=45,Vo=2*Math.PI,Po=Float32Array.from({length:ge+1},(t,e)=>Xa*Ka**e),Ya=Int32Array.from({length:ge},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Po[e+1])))),hn=new Int32Array(ge+1);for(let t=0;t<ge;t++)hn[t+1]=hn[t]+Ya[t];hn[ge];const Rs=t=>{let e=Math.min(ge-1,Math.max(0,Math.floor(Math.log(t/Xa)/Math.log(Ka))));for(;e&&Po[e]>t;)e--;return e};function Is(t,e,n,o,a,r=0,s=.3){const l=a[r]-s-e,i=a[r+3]+s-e,c=a[r+2]-s-o,u=a[r+5]+s-o,f=Math.hypot(Math.max(l,-i,0),Math.max(c,-u,0))-2*fn;if(f<Po[1])return!1;const h=a[r+4]+s-n,d=h/(h>0?f:Math.hypot(Math.max(-l,i),Math.max(-c,u))+2*fn),p=Rs(f),m=Ya[p],y=hn[p];let w,z,T,v;u<0?(w=l,z=l>0?c:u,T=i,v=i<0?c:u):c>0?(w=i,z=i<0?u:c,T=l,v=l>0?u:c):l>0?(w=T=l,z=c,v=u):(w=T=i,z=u,v=c);const A=Math.floor(Math.atan2(w,-z)/Vo*m)-1;let g=Math.floor(Math.atan2(T,-v)/Vo*m)+1;if(g<A&&(g+=m),g-A>=m)return!1;for(let b=A;b<=g;b++)if(t[y+(b+m)%m]<=d)return!1;return!0}function Es([t,e,n],o,a=.3){const r=[0,2].map(i=>o.reduce((c,u)=>c+u[i],0)/o.length),s=o[0][1]-e;if(s<.05)return null;const l=o.map(i=>{const c=i[0]-r[0],u=i[2]-r[1],f=Math.hypot(c,u);return[i[0]+c/f*1.5*a-t,i[2]+u/f*1.5*a-n]});return l.map((i,c)=>{const u=l[(c+1)%l.length];let f=[s*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],s*(i[0]-u[0])];f[0]*(r[0]-t)+f[1]*s+f[2]*(r[1]-n)<0&&(f=f.map(d=>-d));const h=Math.hypot(...f);return f=f.map(d=>d/h),[...f,-(f[0]*t+f[1]*e+f[2]*n)]})}function jn(t,e,n=0){for(const[o,a,r,s]of t)if(o*e[n+(o>0?3:0)]+a*e[n+(a>0?4:1)]+r*e[n+(r>0?5:2)]+s<0)return!0;return!1}const Qa=(t,e)=>t.map(([n,o,a,r])=>[0,1,2,3].map(s=>n*e[4*s]+o*e[4*s+1]+a*e[4*s+2]+r*e[4*s+3])),jt=96,Gn=jt;function js(t,e=5,n,o){const a=n?n.length:t.length/e,r=o??new Float32Array(Math.ceil(a/Gn)*6);for(let s=0,l=0;s<a;s+=Gn){let i=1/0,c=1/0,u=1/0,f=-1/0,h=-1/0,d=-1/0;for(let p=s,m=Math.min(s+Gn,a);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),f=Math.max(f,t[y]),c=Math.min(c,t[y+1]),h=Math.max(h,t[y+1]),u=Math.min(u,t[y+2]),d=Math.max(d,t[y+2])}r[l++]=i-.1,r[l++]=c-.1,r[l++]=u-.1,r[l++]=f+.1,r[l++]=h+.1,r[l++]=d+.1}return r}const te=new ga,Bt=te.planes.slice(),Un=new q,Hn=new q,Zo=new q,Xo=new q;let Ko=!1;const j={table:null,camera:null,planes:null};let dn=null,Ja=0,pn=null,Dt=null;const Mt=new ht,tr=new q,oo=(t,e,n)=>{const o=Math.max(t[e]-Mt.x,Mt.x-t[e+3],0),a=Math.max(t[e+1]-Mt.y,Mt.y-t[e+4],0),r=Math.max(t[e+2]-Mt.z,Mt.z-t[e+5],0);return o*o+a*a+r*r>n*n},Ne=(t,e)=>!(dn&&dn[Ja+e/6])&&!(pn&&jn(pn,t,e))&&Wn(t,e)&&!(Dt&&oo(t,e,Dt[e/6]));function Bn(t,e){if(!(Ko&&Un.equals(t.projectionMatrix)&&Hn.equals(t.matrixWorldInverse)&&Zo.equals(e))){Un.copy(t.projectionMatrix),Hn.copy(t.matrixWorldInverse),Zo.copy(e),Xo.multiplyMatrices(Un,Hn),te.setFromProjectionMatrix(Xo.multiply(e));for(const n of te.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;Ko=!0}}let Xt=6;function Wn(t,e){for(let n=0;n<Xt;n++){const o=Bt[n],a=o.normal;if(a.x*t[e+o.xCorner]+a.y*t[e+o.yCorner]+a.z*t[e+o.zCorner]+o.constant<0)return n&&(Bt[n]=Bt[0],Bt[0]=o),!1}return!0}const pe=16,et=pe*6;function ao(t,e){const n=e??new Float32Array(Math.floor(t.length/et)*6);for(let o=0,a=0;a<n.length;o+=et,a+=6)for(let r=0;r<3;r++){let s=t[o+r],l=t[o+r+3];for(let i=o+r+6;i<o+et;i+=6)s=Math.min(s,t[i]),l=Math.max(l,t[i+3]);n[a+r]=s,n[a+r+3]=l}return n}function ro(t,e,n,o){for(;n<o;)if(n%et===0&&n+et<=o&&!Wn(e,n/pe))n+=et;else{if(Ne(t,n))break;n+=6}return n}function Yo(t,e,n,o){for(;n>o;)if(n%et===0&&n-et>=o&&!Wn(e,n/pe-6))n-=et;else{if(Ne(t,n-6))break;n-=6}return n}function zl(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),a=0,r;return{begin(s){({boxes:r}=t.clusters),Bn(s,t.matrixWorld),Xt=6;for(let l=0;l<6;l++)Bt[l]=te.planes[l];_n(t,r),Dt=null,a=0},add(s,l){for(let i=s,c=s+l;i<c;){const u=Math.floor(i/jt),f=Math.min(c,(u+1)*jt);if(Ne(r,6*u)){const h=a?i-n[a-1]-o[a-1]:-1;if(h===0||h>0&&h<=3*jt&&n[a-1]>=s)o[a-1]=f-n[a-1];else{if(a===n.length){const[d,p]=[n,o];(n=new Int32Array(2*a)).set(d),(o=new Int32Array(2*a)).set(p)}n[a]=i,o[a++]=f-i}}i=f}},first(){e.setDrawRange(a?n[0]:0,a?o[0]:0)},rest(s){if(a<2||s.missed)return;const l=s.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let c=0;for(let u=1;u<a;u++)n[u]*=i,c+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(l.TRIANGLES,o,1,i===2?l.UNSIGNED_SHORT:l.UNSIGNED_INT,n,1,a-1),s.info.update(c,l.TRIANGLES,1)}}}const Sl=(t,e)=>t.veilAt>=0?!!j.table&&j.table[t.veilAt+e]===1||!!j.planes&&jn(Qa(j.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function _n(t,e){return dn=j.table&&t.veilAt>=0&&t.veilAt+e.length/6<=j.table.length?j.table:null,Ja=t.veilAt,pn=j.planes&&t.veilAt>=0?Qa(j.planes,t.matrixWorld.elements):null,dn||pn}function Bs(t,e,n){if(!_n(t,e))return!0;Dt=null,Bn(j.camera,t.matrixWorld),Xt=6;for(let o=0;o<6;o++)Bt[o]=te.planes[o];return ro(e,n,0,e.length)<e.length}const Qo=new ht;function Ws(t,e,n){const o=new Lt,a=new Lt,r=new q;for(let s=0;s<n.length;s+=3)o.expandByPoint(Qo.fromArray(n,s));for(let s=n.length*pe;s<e.length;s+=3)o.expandByPoint(Qo.fromArray(e,s));return a.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),a.copy(o).applyMatrix4(r)),s.intersectsBox(a)&&(!(j.table||j.planes)||Bs(this,e,n))):!1},o}function kl(t,e,n,o=!1){const a=t.geometry,r=ao(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?Ws(t,e,r):null,l=288,i=18,c=1+Math.floor(e.length/((o?i:l)+6)),u=c+(o?9:0);let f=new Int32Array(u),h=new Int32Array(u),d,p,m,y,w,z;function T(v,A){for(;y&&w<y.length;){const g=y[w],b=g[1],x=b+g[2];if(b>=A)break;if(b>v&&(f[m]=v*z,h[m++]=b-v),x>=A)return;v=Math.max(v,x),w++}A>v&&(f[m]=v*z,h[m++]=A-v)}return t.onBeforeRender=function(v,A,g,b,x,L){var ne;n==null||n(v,A,g),m=0,p=a.drawRange.count;const k=Math.min(p,((ne=a.index)==null?void 0:ne.count)??a.attributes.position.count);if(!k)return;Bn(g,this.matrixWorld),Xt=0;for(let N=0;N<6;N++){const Nt=te.planes[N],xt=Nt.normal;s&&xt.x*(xt.x>0?s.min.x:s.max.x)+xt.y*(xt.y>0?s.min.y:s.max.y)+xt.z*(xt.z>0?s.min.z:s.max.z)+Nt.constant>=0||(Bt[Xt++]=Nt)}y=a.userData.hidden,Dt=g.isPerspectiveCamera&&this.reaches||null,Dt&&Mt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(tr.copy(this.matrixWorld).invert());const C=_n(this,e)||Xt||Dt;if(!C&&!(y!=null&&y.length)){a.setDrawRange(0,k);return}const F=C?ro(e,r,0,e.length):0;if(F===e.length){a.setDrawRange(0,0);return}const R=C?Yo(e,r,e.length,F+6):e.length;let B=F/6*jt;const X=Math.min(k,R/6*jt);if(w=0,y!=null&&y.length&&c+y.length>f.length){const N=c+Math.max(8,y.length*2);f=new Int32Array(N),h=new Int32Array(N)}const Ot=(x==null?void 0:x.transparent)&&x.side===An&&!x.forceSinglePass;d=o&&a.index&&!L&&!(x!=null&&x.wireframe)&&!Ot&&v.extensions.get("WEBGL_multi_draw");const He=g.userData.riding||g.position.y>=500,qt=d?He?84:i:l;z=d?a.index.array.BYTES_PER_ELEMENT:1;for(let N=F+qt;N<R-6&&C;N+=qt){if(Ne(e,N))continue;const Nt=ro(e,r,N+6,R),xt=Yo(e,r,N,F);N=Nt,!(Nt-xt<qt)&&(T(B,Math.min(X,xt/6*jt)),B=Nt/6*jt)}T(B,X),a.setDrawRange(m?f[0]/z:0,m?h[0]:0)},t.onAfterRender=function(v,A,g,b,x,L){try{if(m<2||v.missed)return;if(d){const k=v.getContext(),C=a.index.array.BYTES_PER_ELEMENT===2?k.UNSIGNED_SHORT:k.UNSIGNED_INT;d.multiDrawElementsWEBGL(k.TRIANGLES,h,1,C,f,1,m-1);let F=0;for(let R=1;R<m;R++)F+=h[R];v.info.update(F,k.TRIANGLES,1);return}for(let k=1;k<m;k++)a.setDrawRange(f[k],h[k]),v.renderBufferDirect(g,A,a,x,this,L)}finally{a.setDrawRange(0,p)}},()=>{const v=a.attributes.position;js(v.array,3,a.index.array,e),ao(e,r),t.clusters.refits++}}const _s=(t,e,{elements:n})=>j.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function Al(t,e,n,o=1/0,a=!1,r=typeof o=="function"?o:null){const s=[],l=typeof e=="number"?null:e;let i,c;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,f,h){n==null||n(u,f,h),i=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,p=this.geometry,m=this.isPoints?p.drawRange.start:0,y=m+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-m):this.isInstancedMesh?this.count:p.instanceCount);if(!i||!(p.index??p.attributes.position)||(l?l[d.length/6]:d.length/6*e)<y)return;Bn(h,this.matrixWorld),Xt=6;for(let v=0;v<6;v++)Bt[v]=te.planes[v];_n(this,d),Dt=null,s.length=0;const w=o<1/0,z=j.hides&&(!this.frustumCulled||this.userData.goesBelow);(r||w)&&Mt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(tr.copy(this.matrixWorld).invert());const T=a?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let v=l?0:m/e*6;v<d.length;v+=6){const A=l?l[v/6]:v/6*e;if(A>=y)break;if(v%et===0&&v+et<=d.length&&(w&&oo(c,v/pe,o)||!Wn(c,v/pe))){v+=et-6;continue}let g=l?l[v/6+1]-A:e;if(r){const x=r(v/6,Mt);g=l?Math.min(g,x):x?g:0}if(!g||w&&oo(d,v,o)||!Ne(d,v)||z&&_s(d,v,this.matrixWorld))continue;const b=s.length-2;b>=0&&A-s[b]-s[b+1]<=T?s[b+1]=A+g-s[b]:s.push(A,g)}i.next(s)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},c=ao(u)}}const Jo=new Lt,Ds=new Lt,Me=new Lt,ta=new q;function Tl(t,e,n=.1){const{geometry:o,count:a}=t,r=new Float32Array(Math.ceil(a/e)*6);o.boundingBox||o.computeBoundingBox(),Jo.copy(o.boundingBox);for(let s=0,l=0;s<a;s+=e,l+=6){Me.makeEmpty();for(let i=s;i<Math.min(a,s+e);i++)t.getMatrixAt(i,ta),Me.union(Ds.copy(Jo).applyMatrix4(ta));Me.expandByScalar(n),Me.min.toArray(r,l),Me.max.toArray(r,l+3)}return r}const H=new Lt,Vn=new Lt;function er(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(H);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(H);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),Vn.copy(e.boundingBox).expandByScalar(1),Vn.isEmpty()||H.intersect(Vn)),H}const $s=2;function Ll(t,e=new Lt){return t==null||t.traverse(n=>{var a;if(!n.isMesh||!(n.layers.mask&$s))return;n.updateWorldMatrix(!0,!1);const o=(a=n.clusters)==null?void 0:a.boxes;if(o!=null&&o.length){H.makeEmpty();for(let r=0;r<o.length;r+=6)H.min.set(Math.min(H.min.x,o[r]),Math.min(H.min.y,o[r+1]),Math.min(H.min.z,o[r+2])),H.max.set(Math.max(H.max.x,o[r+3]),Math.max(H.max.y,o[r+4]),Math.max(H.max.z,o[r+5]))}else er(n);H.isEmpty()||e.union(H.applyMatrix4(n.matrixWorld))}),e}const ea=.6,Os=60,ze=new Lt,so=new ht,vt=new Map,Ce=new Set,Zn=[],qs=new Set,Pe={edge:null,below:null};let bt=null;function nr(t){var n;const e=gn&&((n=Pe.edge)==null?void 0:n.call(Pe,t));return e?(((bt==null?void 0:bt.x)!==t.x||bt.y!==t.y||bt.z!==t.z)&&(bt={x:t.x,y:t.y,z:t.z,planes:Es([t.x,t.y,t.z],e)}),bt.planes&&bt):bt=null}const he=new Set,Xn=new ga,Ns=new q;let st,or,Fo=0,mn=0,yn=0,io=0,lo=!1,na=-1,vn=-1/0,Ze="",ce=[],yt=[],ar=!0,gn=!1,ue;const Kn=new ht,Yn=new ht;let oa=0,co=60,rr=0;async function Cl(){const t=await Fn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=Ps();if(e.byteLength!==n.length*(P/Fs)**2)throw Error("solids.bin belongs to other tiles");or=new Set(n),st=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-Cs6-HgOT.js",import.meta.url),{type:"module"});const o=n.map(a=>{const[r,s]=is(a);return{key:a,column:r,row:s}});st.postMessage({solids:e,tiles:o},[e]),st.onmessage=({data:a})=>{if(lo=!1,co+=(performance.now()-rr-co)*.3,a.epoch!==Fo||a.turn<io)return void(ue=a.slopes);a.meshes=[];for(const[r,s]of vt)s.first<a.hidden.length&&a.hidden[s.first]&&!r.children.length&&a.meshes.push(r);yt=[a,...yt],yt.length>2&&(ue=yt.pop().slopes)},st.onerror=()=>{st=void 0,yt=[]}}const sr=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function Gs(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,a=new Float32Array((o+1)*6),r=er(t).applyMatrix4(n);if(r.min.toArray(a,0),r.max.toArray(a,3),!a.every(Number.isFinite))return 0;const s=n.elements;if(s[0]===1&&s[5]===1&&s[10]===1&&!s[1]&&!s[2]&&!s[4])for(let c=0;c<o*6;c++)a[c+6]=e.boxes[c]+s[12+c%3];else for(let c=0;c<o;c++)ze.min.fromArray(e.boxes,c*6),ze.max.fromArray(e.boxes,c*6+3),ze.applyMatrix4(n),ze.min.toArray(a,c*6+6),ze.max.toArray(a,c*6+9);const l={first:mn,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:a.slice(0,6),pose:new q().copy(n),seen:vn};return mn+=o+1,vt.set(t,l),he.add(t),ce.push({first:l.first,boxes:a}),o+1}function Us(){let t=0;for(const e of Ce)if(Ce.delete(e),vt.has(e)||(t+=Gs(e)),t>3e3)break}function uo(t,e){vt.delete(t),yn+=e.size,he.delete(t),t.veilAt=-1}function Hs(t,e){vn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const a=vt.get(o);if(a){if(a.seen=e,sr(a,o)||(uo(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Ce.add(o)};t.traverse(n);for(const o of qs)n(o);for(const[o,a]of vt)a.seen!==e&&uo(o,a);for(const o of Ce)o.veilAsked!==e&&Ce.delete(o);yn>2e4&&yn>mn/2&&Vs()}function Vs(){for(const[t,e]of vt)uo(t,e);Fo++,mn=yn=0,ce=[],yt=[]}function Pl(t,e,n,o,a){if(!st)return;const r=a-oa;r>0&&(r<200&&Kn.distanceTo(t)<4?Yn.lerp(so.copy(t).sub(Kn).divideScalar(r),.3):Yn.set(0,0,0),Kn.copy(t),oa=a);const s=[...o].filter(m=>or.has(m)),l=s.join(),i=l!==Ze;if(i&&Ze&&!Ze.split(",").every(m=>s.includes(m))&&(yt=[],io++),lo||t.y>Os)return;(na!==n||a-vn>2e3)&&a-vn>300&&(na=n,Hs(e,a)),Us();const c=so.copy(Yn).multiplyScalar(co+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=t.x+c.x,h=t.z+c.z,d=t.y+Math.max(0,c.y)+ea,p=yt[0];!i&&!ce.length&&p&&Math.hypot(p.x-f,p.z-h)<.35*fn&&p.top>=t.y+Math.max(0,c.y)&&p.top<t.y+3*ea||(lo=!0,rr=a,st.postMessage({epoch:Fo,turn:io,x:f,top:d,z:h,things:ce,standing:i?s:void 0,back:ue},[...ce.map(({boxes:m})=>m.buffer),...ue?[ue.buffer]:[]]),ue=void 0,Ze=l,ce=[])}const fo=[];function Zs(t){var e;Xn.setFromProjectionMatrix(Ns.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of he)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,Xn))??Xn.intersectsObject(n))&&fo.push(n)}const ir=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=fn&&o.y<=e,K=new Float64Array(6);function Xs(t){const e=st&&nr(t);if(e){const a=(r,s,l,i,c,u=c)=>Pe.below(r,s,l)?!1:(K[0]=r-c,K[1]=l,K[2]=s-u,K[3]=r+c,K[4]=i,K[5]=s+u,jn(e.planes,K));return a.table=e,a}const n=st&&ar&&gn&&yt.find(a=>ir(a,t));if(!n||t.y<$t(t.x,t.z))return;const o=(a,r,s,l,i,c=i)=>(K[0]=a-i,K[1]=s,K[2]=r-c,K[3]=a+i,K[4]=l,K[5]=r+c,Is(n.slopes,n.x,n.top,n.z,K));return o.table=n,o}function Ks(t,e,n){var s,l;gn=!((s=t.absent)!=null&&s.call(t));const o=so.setFromMatrixPosition(e.matrixWorld),a=st&&nr(o),r=!a&&st&&ar&&gn&&yt.find(i=>ir(i,o));if(!a&&(!r||o.y<$t(o.x,o.z)))return n();for(const i of a?vt.keys():r.meshes){const c=vt.get(i);a&&(i.children.length||!jn(a.planes,c.box)||Pe.below((c.box[0]+c.box[3])/2,(c.box[2]+c.box[5])/2,c.box[1]))||!i.visible||!c||he.has(i)||!sr(c,i)||((l=t.knows)==null?void 0:l.call(t,i))===!1||(i.visible=!1,Zn.push(i))}he.size&&Zs(e),j.table=a?null:r.hidden,j.planes=a?a.planes:null,j.camera=e,j.hides=Xs(o);try{return n()}finally{for(j.table=j.planes=j.hides=null;Zn.length;)Zn.pop().visible=!0;for(const i of fo)he.delete(i)&&(i.veilAt=vt.get(i).first+1);fo.length=0}}const aa=new WeakSet;let ra=-1/0;async function Ys(t,e,n=4e3){const o=performance.now()+n;for(let a;(a=performance.now())<o&&t.info.programs.includes(e);){if(aa.has(e))return!0;a-ra>6&&e.isReady()&&(ra=a,e.getUniforms()&&aa.add(e)),await new Promise(requestAnimationFrame)}return!1}async function wn(t,e,n,o){const a=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(a)}await Promise.all(e.map(({material:u})=>Ys(t,t.properties.get(u).currentProgram)));const r=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),l=o?o.scissor.clone():t.getScissor(new bo),i=(u,f,h,d,p)=>{o?(o.scissorTest=u,o.scissor.set(f,h,d,p)):(t.setScissorTest(u),t.setScissor(f,h,d,p))},c=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...l),t.autoClear=r,t.setRenderTarget(c)}await t.getContext().whole()}class Qs extends Wr{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const $e=new Qs;let xn=0;function Ge(){xn++}const Fl=()=>xn;$e.addEventListener("childadded",Ge);$e.addEventListener("childremoved",Ge);const Js=24;function ti(){return Pt.value?18:34}const dt=new ht;function ei(t,e,n,o,a){const r=t.matrixWorld.elements,s=t.projectionMatrix.elements,l=1/s[0],i=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*l+Math.abs(r[5])*i;dt.subVectors(t.position,e);const u=Math.abs(dt.x*r[0]+dt.y*r[1]+dt.z*r[2]),f=Math.abs(dt.x*r[4]+dt.y*r[5]+dt.z*r[6]),h=Math.abs(dt.x*r[8]+dt.y*r[9]+dt.z*r[10]),d=(t.position.y-150)/c-h;return Math.max(n*(u/l+h),o*(f/i+h))<2*(a-2)*d}function ni(){}function oi({child:t}){t.updateMatrixWorld(!0),Ge()}function Rl(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=ni,t.addEventListener("childadded",oi),t.addEventListener("childremoved",Ge)}let M;function sa(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Et:an,t.blendDstAlpha=e?an:Et}const ia=new Mo,ai=t=>t.sceneSamples?.75:0;function lr(){const t=new zo(1,1,{depthTexture:new wa(1,1,_r),minFilter:Ct,magFilter:Ct}),e=new xa;e.setAttribute("position",new ba([-1,-1,0,3,-1,0,-1,3,0],3));const n=new So(e,new Tn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new rn},border:{value:0},cubic:{value:!1},toOld:{value:new q},toNew:{value:new q},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Dr,alphaToCoverage:!0,blending:Ma,blendSrc:Et,blendDst:an,blendSrcAlpha:an,blendDstAlpha:Et}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new q,view:new q,stamp:-1/0,lens:new $r,eye:new ht,orientation:new za,previous:new q,current:new q,remaining:0}}async function Il(t,e,n,o){M||(M=lr(),e.add(M.copy)),o!==null&&await wn(t,[M.copy],n,M.target),o!==void 0&&await wn(t,[M.copy],n,o)}function El(t){M!=null&&M.borrowed&&M.full===t&&(M.version=-1)}function la(t,e,n,o,a){const{copy:r,target:s}=M,{uniforms:l}=r.material;try{t.setRenderTarget(o||s);const i=t.getClearAlpha();t.getClearColor(ia),t.setClearColor(0,l.ground.value=ai(t));try{Ks(t,n,()=>t.render($e,n))}finally{t.setClearColor(ia,i)}o&&!a&&(t.setRenderTarget(s),l.image.value=o.texture,l.depths.value=o.depthTexture,r.visible=!0,sa(r.material,!0),t.render(r,e))}catch(i){throw M.version=-1,i}finally{t.setRenderTarget(o),r.visible=!1,sa(r.material,!1),l.image.value=s.texture,l.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function jl(t,e,n,o,a=null,r=!1,s=490,{width:l,height:i,part:c,renew:u}=t.domElement){var C;M||(M=lr(),e.add(M.copy));const{copy:f,target:h,projection:d,view:p}=M,m=f.material.uniforms,y=!!a&&r,w=a?r?ti():0:Pt.value?0:Js,z=l+2*w,T=i+2*w,v=a?l:z,A=a?i:T,g=M.full===a&&M.day===Pt.value&&M.sky===Qt()&&M.version===xn&&M.border===w&&h.width===v&&h.height===A&&d.equals(n.projectionMatrix)&&o>=M.stamp,b=g&&p.equals(n.matrixWorldInverse),x=w?M.lens:n;if(w&&!b){x.copy(n,!1);const F=x.projectionMatrix.elements;F[0]*=l/z,F[5]*=i/T,F[8]*=l/z,F[9]*=i/T,x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),M.current.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse)}const L=r&&n.position.y>=500&&!((C=n.view)!=null&&C.enabled)&&(!!a||!Pt.value),k=L&&g&&!b&&M.remaining>0&&o-M.stamp<37&&Math.abs(M.orientation.dot(n.quaternion))>.99999999&&M.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(a?2*(w-2):40)*(n.position.y-150)&&ei(n,M.eye,l,i,w);m.fresh.value=!k,m.border.value=w,m.cubic.value=y&&Pt.value,k?(M.remaining--,m.toOld.value.multiplyMatrices(M.previous,M.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):b&&c&&a&&!w&&o-M.stamp<s?(u(c,n,M.lens,[a,h],l,i,()=>la(t,n,M.lens,a,!1)),t.setRenderTarget(a)):(!b||o-M.stamp>=s)&&(M.borrowed=y,M.border=w,h.setSize(v,A),m.inverseSize.value.set(1/z,1/T),M.remaining=L?2:0,M.eye.copy(n.position),M.orientation.copy(n.quaternion),M.previous.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),M.full=a,M.day=Pt.value,M.sky=Qt(),M.stamp=o,M.version=xn,d.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),la(t,n,x,a,y)),y&&(t.setRenderTarget(h),m.image.value=a.texture,m.depths.value=a.depthTexture,f.material.uniformsNeedUpdate=!0),$e.visible=!1,f.visible=!0;try{return t.render(e,n),y?h:a}finally{$e.visible=!0,f.visible=!1}}const cr=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,lampPaths:.18,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),Bl=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Wl=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,ur=19,_l=t=>t===ur?1.42:2.11,fr=3,hr={value:[0,1,0]},Dn=new Sa(1,1);Dn.deleteAttribute("uv");Dn.deleteAttribute("normal");const dr=new Tn({uniforms:{season:Ar,crownRay:hr},depthTest:!1,depthWrite:!1,transparent:!0,side:An,forceSinglePass:!0,blending:Ma,blendSrc:Et,blendDst:Et,blendSrcAlpha:Et,blendDstAlpha:Et,vertexShader:`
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
gl_Position=center.y<-50.||genus==${ur}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function ri(){const t=new ka(Dn,dr,1);return t.renderOrder=cr.crownShade,t.setColorAt(0,new Mo),t.frustumCulled=!1,t}function Dl(t){const e=new ka(Dn,dr,0);return e.renderOrder=cr.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(fr),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let Z=Ie[0],bn=2048,Rt=512;const nt=new Aa(-1,1,-1,1,1,600);nt.layers.set(1);nt.up.set(0,0,-1);const Gt=nt.clone();Gt.layers.set(fr);const Ro=new Ta({side:An});Ro.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Se=t=>new zo(bn,bn,{format:Ln,type:La,minFilter:Ct,magFilter:Ct,depthBuffer:!1,...t}),pr=new xa;pr.setAttribute("position",new ba([-1,-1,0,3,-1,0,-1,3,0],3));const si="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Io(t,e){const n=new So(pr,new Tn({vertexShader:si,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const St=65,ee=new sn(new Uint16Array(St*St),St,St,Ln,La);ee.minFilter=ee.magFilter=Ct;const Y={shade:{value:null},leap:{value:new ht},metre:{value:1/Z}},Kt={ray:lt.sunRay.value,power:[0,0,0],air:[0,0,0]},Eo=Io(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:Y.shade,leap:Y.leap}),mr=t=>Io(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:Y.shade,metre:Y.metre}),jo=mr("min"),Bo=mr("max"),me=new Or,Wo=Io(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:Y.shade}),yr=ri();var ya;const _o=!va("bounce")&&(!kn()||!!((ya=globalThis.location)!=null&&ya.search.includes("bounce")));let S,vr,gr,Fe=!0,ho=0,po,D=0,V=0,I,tn=-1,ae,Ae;const Tt=4,ye=2**(Tt*Tt)-1;let de=ye,Qn=0;function ii(t){if(!t||!I)return ye;const e=o=>Math.max(0,Math.min(Tt-1,Math.floor(o/I.size*Tt)));let n=0;for(let o=e(t.min.z-I.z);o<=e(t.max.z-I.z);o++)for(let a=e(t.min.x-I.x);a<=e(t.max.x-I.x);a++)n|=1<<o*Tt+a;return n}function ca(){D===1&&(Fe=!0,de=ye),D=V=0}function wr(t){t&&I&&(t.max.x<I.x||t.min.x>I.x+I.size||t.max.z<I.z||t.min.z>I.z+I.size)||(de|=ii(t),Fe=!0,ho=performance.now(),po??(po=ho))}const li=5e3;let Mn=1/0;function ci(){var r;Mn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:a}=S;for(const s of[t,...e])s.dispose();if(de=ye,(r=a[1])==null||r.dispose(),a[1]=null,!pt.cityFrame.value.w&&!_o)for(const s of[n,o])s.dispose()}function xr(t){kn()&&(bn=1024,Rt=256);const e=Promise.all([$n(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),$n(()=>import("./city-gather-Co_ko8SM.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:a,gatherWGSL:r}])=>{const s=n(t);return Object.assign(S,{work:s,gatherNumbers:a,gather:s.kernel({name:"city light",code:r(St)}),atlas:()=>s.texture(o,Rt*on,Rt*Qe/on*1.5)}),S.gather.built}).catch(console.warn);S={city:Se({depthBuffer:!0,minFilter:No,magFilter:No}),shades:[Se(),Se()],houses:Se(),shown:Se({format:Ca}),glow:[null,null],gather:null},vr=wn(t,[Eo,jo,Bo],me,S.shades[0]).then(()=>e).then(()=>wn(t,[Wo,yr],me,S.shown)).then(()=>{var n;gr=!!((n=S.gather)!=null&&n.ready),Mn=performance.now()}),_o&&$n(async()=>{const{bounce:n}=await import("./bounce-light-C4FPCTaP.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{Tr.bounce=(o,a,r,s,l)=>n(o,a,r,s,l,fi(),$t(a.position.x,a.position.z))}).catch(console.warn)}function $l(t){return S||xr(t),{linked:vr,camera:me,casters:{material:Ro,camera:nt,target:S.city},draws:[[Eo,S.houses],[jo,S.houses],[Bo,S.houses],[Wo,S.shown],[yr,S.shown]]}}let kt,at,fe;const Jn=(t,e)=>t.every((n,o)=>n===e[o]);function Ol(t,e=2500){return at==null||at(),kt=t,new Promise(n=>{const o=setTimeout(()=>at==null?void 0:at(),e);at=()=>{clearTimeout(o),kt=at=void 0,n()}})}const ui=()=>fe&&lt.dayMix.value===1&&Jn(fe.ray,lt.sunRay.value)&&Jn(fe.sun,lt.sunPower.value)&&Jn(fe.air,lt.skyPower.value),fi=()=>(S==null?void 0:S.frame)&&D!==1&&{city:S.houses.texture,ground:ee,shade:pt.cityFrame.value.w?pt.cityShade.value:S.houses.texture,frame:S.frame,...Kt};function hi(t,e=Z){const n=t%Tt,o=Math.floor(t/Tt),a=e/Tt,r=n*a-e/2,s=e/2-o*a;return{column:n,row:o,left:r,right:r+a,bottom:s,top:s-a}}function di(t,e){const n=Math.floor($t(t,e)/5)*5-5;I={x:t-Z/2,z:e-Z/2,size:Z,base:Math.max(-4,Math.min(n,0))};for(let o=0,a=0;o<St;o++)for(let r=0;r<St;r++,a++)ee.image.data[a]=qr.toHalfFloat($t(I.x+r*Z/(St-1),I.z+o*Z/(St-1)));ee.needsUpdate=!0,nt.position.set(t,400,e),nt.lookAt(t,0,e),nt.updateMatrixWorld(),Y.metre.value=1/Z}function pi(t,e,n){const{column:o,row:a,left:r,right:s,bottom:l,top:i}=hi(n),c=bn/Tt;Object.assign(nt,{left:r,right:s,bottom:l,top:i}),nt.updateProjectionMatrix();const{overrideMaterial:u,background:f}=e,h=t.getClearColor(new Mo),d=t.getClearAlpha();e.overrideMaterial=Ro,e.background=null,t.setClearColor(0,1),S.city.viewport.set(o*c,a*c,c,c),S.city.scissor.copy(S.city.viewport),S.city.scissorTest=!0,t.setRenderTarget(S.city);try{t.render(e,nt)}finally{t.setClearColor(h,d),Object.assign(e,{overrideMaterial:u,background:f})}}function mi(t){for(const[e,n,o]of[[jo,S.city,S.shades[0]],[Bo,S.shades[0],S.houses]]){const a=Y.shade.value;Y.shade.value=n.texture,t.setRenderTarget(o),t.render(e,me),Y.shade.value=a}S.frame={...I}}function yi(){tn=kt?-1:Qt(),fe=kt;const{ray:t,sun:e,air:n}=kt??{ray:lt.sunRay.value,sun:lt.sunPower.value,air:lt.skyPower.value};Kt.ray=[...t],Kt.power=Array.from(e,o=>t[1]>0?.5*o:0),Kt.air=Array.from(n,o=>.34*o)}function vi(t){const[e,n,o]=Kt.ray,a=Math.max(.001,Math.hypot(e,o)),r=Math.max(.02,n)/a,s=I.size/Ie[0],l=Math.min(11,Math.ceil(Math.log2(90/r/s)));let i=V?Y.shade.value:S.houses.texture;const[c,u]=S.shades;for(const f=Math.min(l,V+2);V<f;V++){const h=V,d=l-1-h&1?c:u,p=s*2**h;Y.shade.value=i,Y.leap.value.set(e/a*p/I.size,o/a*p/I.size,p*r),t.setRenderTarget(d),t.render(Eo,me),i=d.texture}return Y.shade.value=i,V<l?!1:(V=0,!0)}function gi(t,e){const{autoClear:n}=t,{background:o}=e,{size:a}=I;Object.assign(Gt,{left:-a/2,right:a/2,bottom:a/2,top:-a/2}),Gt.position.copy(nt.position),Gt.quaternion.copy(nt.quaternion),Gt.updateMatrixWorld(),Gt.updateProjectionMatrix(),hr.value=Kt.ray,t.setRenderTarget(S.shown),t.render(Wo,me),t.autoClear=!1,e.background=null;try{t.render(e,Gt)}finally{t.autoClear=n,e.background=o}}function en(t){const e=[900,2e3];let n=Ie.indexOf(Z);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return Ie[n]}function ua(t,e,n){const o=t-e,a=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+a)/n*4)*n/4}let mo=!1;function ql(t,e,n,o,a,r,s,l=0){D?Mn=performance.now():performance.now()-Mn>li&&ci(),s?{x:n,z:o,range:a}=s:mo&&Math.max(Math.abs(n-ae),Math.abs(o-Ae))>Z/8&&ca(),mo=!!s,D&&en(a)!==Z&&ca();for(let i=0;i<3;i++)if(xi(t,e,n,o,a,r,l),!D||!pt.cityFrame.value.w||pt.cityFrame.value.w===1/Z)return}function wi(t,e,n){const o=n/2/P,a=t/P,r=e/P;return Ho(a-o,r-o)&&Ho(a+o,r+o)}function xi(t,e,n,o,a,r,s){var c,u,f;const l=!lt.dayMix.value&&!kt;if(l&&(!_o||en(a)!==Ie[0]&&!D)||!D&&!wi(n,o,en(a))||(S||xr(t),!gr)||mo&&D===2+Qe)return;const i=t.getRenderTarget();if(!D){const h=en(a),d=h/16,p=ae===void 0||h!==Z||Math.max(Math.abs(n-ae),Math.abs(o-Ae))>d,m=performance.now(),y=Fe&&s&&m-(po??(po=m))<s,w=!y&&m-ho>(I?400:0);if(!I&&y||r&&I&&h===Z)return;if(Fe&&w||p)p&&(ae=ua(n,ae,d),Ae=ua(o,Ae,d),Z=h,de=ye),Fe=!1,Qn=de||ye,de=0,po=void 0,D=1;else{if(l)return;if(kt?fe!==kt:tn!==Qt()){if(!kt&&ui())return void(tn=Qt());D=2}else return void(at==null?void 0:at())}}if(D===1){for(V||(di(ae,Ae),t.initTexture(ee));!(Qn>>V&1);)V++;pi(t,e,V++),Qn>>V||(V=0,mi(t),D=l?0:2,l&&(tn=-1,(u=pt.cityGlow).value??(u.value=(c=S.glow)[0]??(c[0]=S.atlas()))))}else if(D===2)V||yi(),vi(t)&&(D=3);else{const h=D-3,{work:d,gather:p,gatherNumbers:m}=S,y=(f=S.glow)[1]??(f[1]=S.atlas()),w=d.numbers(m({level:h,cells:Rt,frame:I,...Kt}));if(p.run([{bind:[y,S.houses.texture,Y.shade.value,ee,d.soft,w],groups:[Rt/8,Rt/8]}]),++D===3+Qe){D=0,S.glow.reverse();const z=Rt*Qe/on;pt.cityGlow.value&&d.copy(S.glow[1-S.glow.indexOf(y)],y,0,z,Rt*on,z/2),pt.cityGlow.value=y,gi(t,e),pt.cityShade.value=S.shown.texture,pt.cityFrame.value.set(I.x,I.z,I.base,1/I.size),Ge()}}t.setRenderTarget(i)}const bi=3,Mi=3,Yt=bi*Mi,zn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Yt*4)},castBody:{value:new Float32Array(Yt*4)},castRoof:{value:new Float32Array(Yt*4)}},zi=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Yt}],castBody[${Yt}],castRoof[${Yt}];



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
}`;function Nl(){zn.castCount.value=0,zn.castTop.value=-1e4}const fa=3.27;function Gl({x:t,z:e,yaw:n,level:o,slope:a,hinges:r,layout:s,strength:l}){if(l<=0)return;const{castCount:i,castTop:c,castPose:u,castBody:f,castRoof:h}=zn,d=s.length/2,p=Math.tan(a),m=s.rail;c.value=Math.max(c.value,o+fa+d*Math.abs(p));const y=m?[-d,m.front.pivot,m.rear.pivot,d]:[-d,d];for(let w=1;w<y.length&&i.value<Yt;w++){const z=(y[w-1]+y[w])/2,T=(y[w]-y[w-1])/2,v=Vr(m,z),A=v&&(r==null?void 0:r[v.lane])||0,g=(v==null?void 0:v.pivot)??0,b=Math.sin(A)*(z-g),x=Math.cos(A)*(z-g)+g,L=Math.cos(n),k=Math.sin(n),C=4*i.value++;u.value.set([t+L*b+k*x,e-k*b+L*x,Math.cos(n+A),Math.sin(n+A)],C),f.value.set([s.width/2,T,o-x*p,p],C),h.value.set([fa,Math.hypot(s.width/2,T),l,0],C)}}const E=new Aa(-1,1,1,-1,.5,2400),yo=new ht,vo=new za,Do=new q;E.layers.set(1);let nn;const Ul=t=>{nn=t};let ha;function Si(){if(ha===Qt())return;ha=Qt();const[t,e,n]=lt.sunRay.value;yo.set(t,Math.max(e,.05),n).normalize(),E.position.copy(yo),E.lookAt(0,0,0),vo.copy(E.quaternion).invert(),Do.makeRotationFromQuaternion(vo),gt=!0}const $o=new Ta({side:An,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ut={sunScroll:{value:new rn},sunDepth:{value:null},sunMatrix:{value:new q},sunParams:{value:new ht(0,0,0)},sunSoft:{value:new rn},...zn},ki=t=>`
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
${zi}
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
sunHit*=mix(1.,${Lr},snowCover);
#endif
}
`,Hl=ki(!1);function Ai(t,e,n,o,a){const r=t>0?8-t:0,s=e>0?8-e:0;t&&go(r,0,Math.abs(t),8,n,o,a),e&&go(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,a)}function go(t,e,n,o,a,r,s){for(let l=e;l<e+o;){const i=l+r&7,c=Math.min(8-i,e+o-l);for(let u=t;u<t+n;){const f=u+a&7,h=Math.min(8-f,t+n-u);s(u,l,f,i,h,c),u+=h}l+=c}}let Xe,Ke,da,wo=850,xo=!1;function br(){const t=kn()?1024:2048,e=new wa(t,t,Nr);return e.wrapS=e.wrapT=no,e.compareFunction=Gr,e.magFilter=e.minFilter=Ct,new zo(t,t,{format:Ln,depthTexture:e})}const Vl=()=>({material:$o,camera:E,target:G??br()});let G,gt=!0,Oo=!1,Oe,qe,it,Re=-1/0;const It=new ht,ve=[],qo=[],Te={x:0,y:0,w:0,h:0},Zl=t=>{t===$o?gt=!0:wr()};function Xl(t=!1,e){t||wr(e),e?!gt&&!e.isEmpty()&&(t?qo:ve).push(e.clone().applyMatrix4(Do)):t?Oo=!0:gt=!0}function Mr(t,e,n){let o=8,a=8,r=0,s=0;for(const{min:l,max:i}of ve){const c=Math.max(0,Math.floor((l.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),f=Math.max(0,Math.floor((l.y-e)/n-.01)),h=Math.min(8,Math.ceil((i.y-e)/n+.01));c>=u||f>=h||(o=Math.min(o,c),r=Math.max(r,u),a=Math.min(a,f),s=Math.max(s,h))}return o>=r?!1:(Object.assign(Te,{x:o,y:a,w:r-o,h:s-a}),!0)}const Kl=t=>Re>=t;function Yl(t,e,n,o,a,r=!1,s=0,l=r){const i=Ut.sunParams.value,c=Cr(),u=Pt.value&&lt.sunLight.value[0]>0;if(i.z=u?1-Pa.smoothstep(a,c?850:1900,c?1550:3e3):0,!i.z)return;Si();const f=xo&&a<wo;if(!r&&!l&&(Oo&&(gt=!0),ve.push(...qo.splice(0))),r&&G&&it&&!f&&!gt){performance.now()-Re>=Math.max(s,150)&&pa(t,e);return}G||(G=br(),G.width===1024&&(wo=1300),i.x=1/G.width);const h=a<86||it===160&&a<116,d=a>440||it===1024&&a>=300,p=!c&&G.width>=2048&&a>(it===2048?620:760),m=h?160:p?2048:d?1024:448,y=m/8;It.set(n,18,o).applyQuaternion(vo);const w=Math.round(It.x/y)*y,z=Math.round(It.y/y)*y;if((!gt||performance.now()-Re<Math.max(s,150))&&!f&&Oe===w&&qe===z&&it===m){performance.now()-Re>=Math.max(s,150)&&pa(t,e);return}zr(t,e,w,z,m,a)}function pa(t,e){ve.length&&(Mr(Oe-it/2,qe-it/2,it/8)&&zr(t,e,Oe,qe,it,1/0,!0),ve.length=0)}function zr(t,e,n,o,a,r,s=!1){const l=Ut.sunParams.value,i=a/8,c=(n-Oe)/i,u=(o-qe)/i,f=s||!gt&&a===it&&a>=1024&&Math.abs(n-Xe)<=a&&Math.abs(o-Ke)<=a&&r>=wo&&Math.abs(It.z-da)<400&&Math.abs(c)+Math.abs(u)===1&&!Mr(n-a/2,o-a/2,i);f||(Xe=n,Ke=o,da=It.z,E.far=a>1024?6400:2400,It.set(n,o,It.z).applyQuaternion(E.quaternion),E.position.copy(It).addScaledVector(yo,E.far/2),E.updateMatrixWorld());const h=(n-Xe)/i&7,d=(o-Ke)/i&7,p=n-Xe-a/2,m=o-Ke-a/2,y=G.width/8;function w(b,x,L,k){E.left=p+b*i,E.bottom=m+x*i,E.right=E.left+L*i,E.top=E.bottom+k*i,E.updateProjectionMatrix()}function z(b,x,L,k,C,F){w(b,x,C,F),G.viewport.set(L*y,k*y,C*y,F*y),G.scissor.copy(G.viewport),G.scissorTest=C*F<64,t.setRenderTarget(G),t.render(e,E)}gt=!1,!s&&!f&&(Oo=!1,qo.length=0),ve.length=0,Re=performance.now();const T=t.getRenderTarget(),v=e.overrideMaterial,A=e.background;let g;try{e.background=null,e.overrideMaterial=$o,a===160&&(g=nn==null?void 0:nn({a:n,b:o,width:a,texel:a/G.width,rays:Do}))&&(g.visible=!0),s?go(Te.x,Te.y,Te.w,Te.h,h,d,z):f?Ai(c,u,h,d,z):z(0,0,0,0,8,8),w(0,0,8,8),Ut.sunScroll.value.set(h/8,d/8),l.y=a/G.width*1.35,a>448||va("soft")?Ut.sunSoft.value.set(0,0):Ut.sunSoft.value.set(.42/a,16/(E.far-E.near)),Ut.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),xo=s?xo:f,Oe=n,qe=o,it=a,Ut.sunDepth.value=G.depthTexture}catch(b){throw gt=!0,b}finally{g&&(g.visible=!1),t.setRenderTarget(T),e.overrideMaterial=v,e.background=A}}const Sr={value:new bo},Ue=[.905,-.426,5.2];let Q=Ue,rt=Ue,ot=Ue[2],to;function kr(){Sr.value.set(rt[0],rt[1],(.003+.00512*ot)/.0296,Math.sqrt(ot/Ue[2]))}kr();function Ql({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Q=Ue;return}const n=t*Math.PI/180;Q=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:rt.slice(0,2),Math.min(18,Math.max(0,e))]}function Ti(t){const e=to===void 0?1/0:Math.min(.1,Math.max(0,t-to));if(to=t,rt===Q&&ot===Q[2])return!1;const n=rt[0]*Q[0]+rt[1]*Q[1]<.985,o=n?0:Q[2];return ot+=Math.min(Math.abs(o-ot),1.6*e)*Math.sign(o-ot),e===1/0&&(ot=Q[2]),(!n||!ot||e===1/0)&&(n?rt=Q:ot===Q[2]&&(Q=rt=[rt[0],rt[1],ot])),kr(),rt===Q&&ot===Q[2]}const Li=`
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
${Pr}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,eo=4,re={seaIce:Er,seaWind:Sr,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:eo},()=>new bo)},bends:{value:new Float32Array(eo)},speeds:{value:new Float32Array(eo)},boatCount:{value:0}};function Jl(t,e,n){Ti(jr.value)&&Br();let o=0;for(const a of t){if(a.mode!=="ferry"||Math.hypot(e-a.x,n-a.z)>3800)continue;const r=(a.angle+(a.reverse?180:0))*Math.PI/180;if(re.ferries.value[o].set(a.x,a.z,-Math.sin(r),Math.cos(r)),re.bends.value[o]=a.bend||0,re.speeds.value[o]=Pa.smoothstep(a.speed||0,.35,5.6),++o===re.ferries.value.length)break}re.boatCount.value=o}const Ci=`
uniform vec3 skyFire;
${Fr}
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
`;async function Pi(){try{return await ja(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await Fn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function tc(t){const e=new sn(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=no,e.generateMipmaps=!0,e.anisotropy=kn()?1:2,e.magFilter=Ct,e.minFilter=Ur,e.needsUpdate=!0,re.waveField.value=e,Pi().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const a=Zr(new sn(n,256,256,Ln));a.wrapS=a.wrapT=no,a.generateMipmaps=!0,a.magFilter=Ct,a.minFilter=Hr,a.needsUpdate=!0;const r=new So(new Sa(2,2),new Tn({depthWrite:!1,uniforms:{daylight:Pt,grain:{value:a},...Ir},vertexShader:`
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
      ${Li}
      ${Ci}
      ${Rr}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,t.add(r),a}const Ye=192,Sn=new sn(new Uint8Array(Ye*Ye*4),Ye,Ye,Ca);Sn.minFilter=Sn.magFilter=Ct;Sn.needsUpdate=!0;const ec={lampField:{value:Sn},lampCorner:{value:new rn(1e6,1e6)}},nc={points:null,count:0,from:0,to:0,turn:0},oc={walls:new Map,doors:new Map,stale:!1},ac=`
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
`;function Fi({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:a,groups:r,lanes:s,apron:l}){const{x:i,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:h}=t,d=u*h,p=f*h,m=we(i,c);if(we(i+d,c+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!l.patches.length||we(l.x,l.z)!==m||l.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],w=Math.cos(e),z=Math.sin(e);for(const[g,b,x,L="south"]of r){const k=x.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");k.forEach((C,F)=>{for(let R=0;R<C.length;R++){const B=C[R];if(B===" ")continue;const X=a[B];if(!X||!["produce","textiles"].includes(X.goods))throw Error("Unknown stall design "+B);const Ot=(R-(C.length-1)*.5)*n,He=(F-(k.length-1)*.5)*o,qt=i+g*h+Ot*w+He*z,ne=c+b*h+He*w-Ot*z;if(!(qt>=i&&qt<i+d&&ne>=c&&ne<c+p))throw Error("Stall outside market crop");const N=F===0&&(k.length>1||L==="north")?-1:1;y.push({x:qt,z:ne,canopy:X,yaw:e,front:N,heading:e+(N<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of s){const[b,x,L,k]=g;if(g.length!==6||!g.every(Number.isFinite)||b===L&&x===k)throw Error("Invalid market lane");if(we(b,x)!==m||we(L,k)!==m)throw Error("Market lane outside tile")}function T(g,b,x,L,k){const C=k+Math.abs(x),F=k+Math.abs(L);if(g+C<=i||b+F<=c||g-C>=i+d||b-F>=c+p)return!1;const R=k*(Math.abs(x)+Math.abs(L));for(const B of y){const X=B.x-g,Ot=B.z-b;if(Math.abs(X)<C&&Math.abs(Ot)<F&&(!R||Math.abs(X*L-Ot*x)<R))return!0}return!1}function v(g,b,x=1.92){return T(g,b,0,0,x)}function A({x:g,z:b,dx:x,dz:L,offset:k,length:C}){const F=x*C/2,R=L*C/2;return T(g+L*k+F,b-x*k+R,F,R,2.4)}return{tile:m,frame:{x:i,z:c,width:d,depth:p},apron:l,yaw:e,stalls:y,lanes:s,obstructed:v,crossesStalls:A}}const Ri={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},rc=Fi(Ri);export{As as $,Qi as A,Yi as B,il as C,Ci as D,Wl as E,Sr as F,ja as G,wn as H,Fn as I,os as J,as as K,ss as L,rs as M,nc as N,zs as O,ll as P,cl as Q,Xl as R,vl as S,zl as T,js as U,hl as V,En as W,is as X,ul as Y,ml as Z,ws as _,Ol as a,Bl as a$,Sl as a0,Ll as a1,qs as a2,$e as a3,wr as a4,Go as a5,yl as a6,zn as a7,zi as a8,Fl as a9,Ml as aA,cs as aB,Il as aC,jl as aD,ti as aE,El as aF,Ks as aG,Wi as aH,eo as aI,jt as aJ,Nl as aK,Gl as aL,_i as aM,Ul as aN,ur as aO,Wa as aP,_t as aQ,Vi as aR,fs as aS,Zi as aT,gl as aU,$a as aV,j as aW,O as aX,wl as aY,pl as aZ,dl as a_,oc as aa,Ba as ab,Ri as ac,ki as ad,Di as ae,Xs as af,$i as ag,re as ah,Ao as ai,Ql as aj,fi as ak,Ni as al,xl as am,Ki as an,Ia as ao,je as ap,Ts as aq,Pe as ar,Gi as as,Ui as at,Hi as au,ls as av,we as aw,oe as ax,U as ay,bl as az,Li as b,Dl as b0,wt as b1,ft as b2,Xi as b3,Ls as b4,hs as b5,_l as b6,Ge as b7,Ho as b8,sl as b9,fl as ba,Rl as bb,Zl as bc,qi as bd,tc as be,ks as bf,Pl as bg,Yl as bh,Kl as bi,ql as bj,Jl as bk,Cl as bl,$l as c,cr as d,Hl as e,Ut as f,Al as g,$t as h,Tl as i,ac as j,rc as k,ec as l,Pn as m,kl as n,nl as o,Ys as p,W as q,el as r,Vl as s,P as t,Oi as u,ol as v,al as w,rl as x,Ji as y,tl as z};
