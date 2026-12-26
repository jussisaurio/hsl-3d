const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-esWAp_mf.js","assets/three-CenCGWqz.js","assets/bounce-light-DzTcwCM8.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as Ct,O as Kt,o as bs,s as lt,K as fa,c as Mn,Y as Fe,j as tn,k as Xe,g as pt,Z as Ms,_ as zs,$ as Ss,u as ks,a0 as As,q as Ls,a1 as Ts,w as Cs,P as Fs}from"./three-CenCGWqz.js";import{i as ha,M as q,V as ht,D as zn,ck as Lt,f as vo,C as go,cr as Rs,j as wo,$ as Tt,an as da,ar as Ps,B as pa,F as ma,ah as xo,af as Sn,Q as It,Z as en,aX as ya,aR as Is,a as nn,cB as va,ay as Es,b4 as ga,cp as wa,at as xa,cG as ba,aD as on,bg as kn,H as Ma,cE as js,ci as Wn,cK as Bs,aB as za,a2 as _o,cj as Sa,aJ as Ws,Y as Qn,a7 as _s,m as Ds,cL as $s}from"./core-ChOuTcgi.js";import Qt from"/hsl-3d/assets/data-e36ff4fb6891b9f718b3b305.js";import{i as Os,p as qs}from"./card-only-RD6dG7wJ.js";const Ns=14,Us=9327,Gs=4742,Hs=1216,Vs=16,Zs=2,Xs={west:-4,east:4,north:-3,south:4},Ys={west:-23,east:17,north:-22,south:10},bo={zoom:Ns,originX:Us,originZ:Gs,tileSize:Hs,terrainStep:Vs,roofStep:Zs,bundledBounds:Xs,bounds:Ys},{zoom:Re,originX:ft,originZ:wt,tileSize:F,terrainStep:$,roofStep:Fi}=bo,ka=Object.freeze(bo.bundledBounds),Ri=F/2,U=Object.freeze(bo.bounds),ne=Object.freeze([U.west*F,U.east*F,U.north*F,U.south*F]),Pe=2**Re,An=Pe/2,Ks=t=>(t/360*Pe+An-ft)*F,Qs=t=>(An*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-wt)*F,Js=t=>Math.atan(Math.sinh(Math.PI*(1-(wt+t/F)/An)))*180/Math.PI,tr=t=>(t/F+ft-An)*360/Pe;function Pi(t,e){return[Ks(e),Qs(t)]}function Ii(t,e){return[Js(e),tr(t)]}function Ln(t,e){return ft+t+"-"+(wt+e)}function ve(t,e){return Ln(Math.floor(t/F),Math.floor(e/F))}const Ei=Ln(0,0);function er(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=Pe||o>=Pe)throw new RangeError("Tile outside grid "+t);return[n-ft,o-wt]}const Aa="/detail-index.pack";function nr(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function or(t,e,n=Aa){let o;return function(){return o??(o=e(n).then(async s=>{if(!s.ok)throw Error("Detail index HTTP "+s.status);const r=await s.json();Object.assign(t,r)}).catch(s=>{throw o=void 0,s}))}}var ca;const Bt=((ca=Qt)==null?void 0:ca[Aa])&&or(Qt,Tn);function ji(){Bt==null||Bt().catch(()=>{})}const Bi=()=>Bt==null?void 0:Bt();function La(t){return!Qt||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(Qt[t]??t.slice(1))}let Ta=!0;queueMicrotask(()=>{Ta=!1});async function Tn(t,e){var a,s;Ta&&await Promise.resolve(),Bt&&!Qt[t]&&nr(t)&&((a=e==null?void 0:e.signal)==null||a.throwIfAborted(),await Bt(),(s=e==null?void 0:e.signal)==null||s.throwIfAborted());const n=La(t),o=await globalThis.fetch(n,e);return!Qt||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function Do(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const ar=3e4;async function Ca(t,e,n=[],o){o==null||o.throwIfAborted();const a=t();let s,r;try{return await new Promise((l,i)=>{o&&(r=()=>i(o.reason),o.addEventListener("abort",r,{once:!0}),o.throwIfAborted()),a.onmessage=({data:c})=>l(c),Do(a,i),s=setTimeout(()=>i(Error("Worker job timed out")),ar),e instanceof Promise?e.then(c=>{a.onmessage&&!(o!=null&&o.aborted)&&a.postMessage(c,n)}).catch(i):e!==void 0&&a.postMessage(e,n)})}finally{r&&o.removeEventListener("abort",r),clearTimeout(s),a.onmessage=null,Do(a,null),a.terminate()}}function sr(t){const e=globalThis.__hslBoot,n=La(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function rr(t){const e=await sr(t);if(e)return e;const n=await Tn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Mo(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:a=>(a-t)/n,v:a=>(a-e)/o,x:a=>t+a*n,z:a=>e+a*o})}const Fa=Mo(ne[0],ne[2],ne[1]-ne[0],ne[3]-ne[2]),Wi=Mo(-3600,-7800,12e3),_i=Mo(-2150,-1800,5200);function zo(t,e=Re){const n=2**(Re-e);return{size:F*n,scale:n,west:Math.floor((ft+t.west/F)/n),north:Math.floor((wt+t.north/F)/n),east:Math.ceil((ft+t.x(1)/F)/n),south:Math.ceil((wt+t.z(1)/F)/n)}}function Di(t){const e=zo(t),n=[];for(let o=e.north;o<e.south;o++)for(let a=e.west;a<e.east;a++){const s=a-ft,r=o-wt;n.push({key:Ln(s,r),u:t.u(s*F),v:t.v(r*F),width:F/t.width,height:F/t.height})}return n}const an=11,$i=1024,Ht=zo(Fa,an),Oi=Ht.size,Wt=Ht.scale,qi={west:(Ht.west*Wt-ft)*F,east:(Ht.east*Wt-ft)*F,north:(Ht.north*Wt-wt)*F},ir=zo(Fa,an-1);function Ni(t,e,n){const o=t===an?Ht:t===an-1?ir:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function Ra(){const{west:t,north:e,east:n,south:o}=Ht,a=[];for(let s=t;s<n;s++)for(let r=e;r<o;r++){const l=s*Wt-ft,i=r*Wt-wt;a.push({key:s+"-"+r,dx:l,dz:i})}return a}const lr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...lr,path:2,rail:3,transit:2});const W=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Ui=[W.road,W.junction,W.tram,W.railway,W.terminal,W.garden],Gi=[W.pavement,W.kerb,W.tactile,W.zebra,W.line,W.hatch,W.border,W.speed30,W.exposedTram,W.junction],Hi=30,Vi=7.5,Zi=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Xi="Street strips",Yi=6,Ki=65536,Qi=1e3;new Set(Object.values(W));W.railway+"",W.terminal+"",W.kerb+"";const O=F/$,ge=O+1;function Ji(t,e,n,o=new Float32Array(ge*ge)){for(let a=0;a<ge;a++)for(let s=0;s<ge;s++)o[a*ge+s]=n(t*F+$*s,e*F+$*a);return o}function $o(t,e,n,o,a){return t+(e-t)*o+(n-t)*a}function tl(t,e,n){const o=Math.floor(e/$)*$,a=Math.floor(n/$)*$,s=(e-o)/$,r=(n-a)/$,l=t(o+$,a),i=t(o,a+$);return s+r<=1?$o(t(o,a),l,i,s,r):$o(t(o+$,a+$),i,l,1-s,1-r)}const ct=(U.east-U.west)*O+1,Ie=(U.south-U.north)*O+1;function _n(t){const e=new Int8Array(t),n=new Int16Array(Ie*ct);let o=0;for(let s=0;s<Ie;s++){let r=0,l=0;for(let i=s*ct;i<(s+1)*ct;i++){const c=s?n[i-ct]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),r=n[i]=r+c-l+u,l=c}}if(o!==e.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:s,dz:r}of Ra())a.set(s+","+r,ja(n,s,r));return{heights:n,regions:a}}const Pa=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,Ia=12,Ea=O*Wt/4;function ja(t,e,n,o){const a=Ea+1,s=new Float32Array(a*a);if(!t&&!o)return s.fill(-2);const r=(e-U.west)*O,l=(n-U.north)*O,i=new Int16Array(a+1);i.fill(32767);for(let c=-1;c<a;c++){const u=l+c*4,f=Math.max(u,0),h=Math.min(Ie-1,u+4);let d=32767;for(let p=-1;p<a;p++){const m=r+p*4,y=Math.max(m,0),w=Math.min(ct-1,m+4);let M=32767;for(let v=f;v<=h;v++){if(o){for(let g=y;g<=w;g++)M=Math.min(M,So(o,g,v));continue}const A=v*ct+w;for(let g=v*ct+y;g<=A;g++)M=Math.min(M,t[g])}const L=Math.min(i[p+1],M);i[p+1]=M,p>=0&&c>=0&&(s[c*a+p]=Math.min(L,d)*.1-(Pa(e*O+p*4,n*O+c*4)?Ia:2)),d=L}}return s}const cr=Math.ceil(ct/8);function So(t,e,n){const o=(n>>3)*cr+(e>>3),a=t.address[o];if(!a)return t.base[o];const s=(n&7)*8+(e&7);return a>0?t.base[o]+t.bytes[(a-1)*64+s]:t.full[(-a-1)*64+s]}const se=4,tt=se*O+4,_=tt*2+1;(-U.north*O-tt)*ct+-U.west*O-tt;const ze=2,Gt=(se-ze)*O,re=_-Gt,ur=[[Gt,Gt,re,re]],fr=[[0,0,_,Gt],[0,Gt,Gt,re],[re,Gt,_,re],[0,re,_,_]];function Ba(t,e,n=new Int16Array(_*_)){const o=new Int8Array(t);let a=0;for(const[s,r,l,i]of e)for(let c=r;c<i;c++){let u=0,f=0;for(let h=c*_+s,d=c*_+l;h<d;h++){const p=c>r?n[h-_]:0;let m=o[a++];m===-128&&(m=o[a++]&255|o[a++]<<8),u=n[h]=m+u+p-f,f=p}}if(a!==o.length)throw Error("Invalid centre grid");return n}function hr(t){const e=new Map,n=Ea+1,o=new Float32Array(n*n).fill(-2);for(const{dx:a,dz:s}of Ra()){if(a>=se||a+Wt<=-se||s>=se||s+Wt<=-se){e.set(a+","+s,o);continue}const r=o.slice();e.set(a+","+s,r);for(let l=0;l<n;l++){const i=s*O+l*4;if(!(Math.abs(i)>tt-4))for(let c=0;c<n;c++){const u=a*O+c*4;if(Math.abs(u)>tt-4)continue;let f=32767;for(let h=-4;h<=4;h++){const d=(tt+i+h)*_+tt+u;for(let p=d-4;p<=d+4;p++)f=Math.min(f,t[p])}r[l*n+c]=f*.1-(Pa(u,i)?Ia:2)}}}return e}const Ee=8,Ft=new Map,sn=(t,e)=>(t+32768)*65536+e+32768;let Wa=0;const dr=()=>Wa;function el(t,e){const n=[],o=[],a=new Map,s=new Map,r=([u,f,h])=>{let d=a.get(u);d||a.set(u,d=new Map);let p=d.get(h);return p||d.set(h,p=new Map),p.has(f)||p.set(f,n.push(u,f,h)/3-1),p.get(f)};for(const u of t)if(u!=null&&u.treads)for(let f=0;f<u.treads.length;f+=2)for(let h=u.treads[f];h<u.treads[f+1];h+=3){const[d,p,m]=[0,1,2].map(R=>{const B=3*u.index[h+R];return u.xyz.subarray(B,B+3)});if([d,p,m].every(([R,B,Z])=>B<Math.max(0,e(R,Z))))continue;const y=p[0]-d[0],w=p[2]-d[2],M=m[0]-d[0],L=m[2]-d[2],v=Math.abs(y*L-w*M),A=p[1]-d[1],g=m[1]-d[1],z=Math.hypot(A*L-w*g,v,y*g-A*M);if(v<1e-4||v<.5*z)continue;const x=o.length/3;o.push(r(d),r(p),r(m));const[T,k,C,P]=[Math.min(d[0],p[0],m[0]),Math.max(d[0],p[0],m[0]),Math.min(d[2],p[2],m[2]),Math.max(d[2],p[2],m[2])].map(R=>Math.floor(R/Ee));for(let R=T;R<=k;R++)for(let B=C;B<=P;B++){const Z=s.get(sn(R,B));Z?Z.push(x):s.set(sn(R,B),[x])}}const l=Float64Array.from(s.keys()),i=new Uint32Array(l.length+1);[...s.values()].forEach((u,f)=>{i[f+1]=i[f]+u.length});const c=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:c(n.length/3).from(o),keys:l,starts:i,list:c(o.length/3).from([...s.values()].flat())}}const Dn=new Map;function nl(t,e){var o;const n=Dn.get(t);if(n)for(const a of n.keys){const s=(o=Ft.get(a))==null?void 0:o.filter(r=>r.floor!==n);s!=null&&s.length?Ft.set(a,s):Ft.delete(a)}Dn.delete(t),e&&(Dn.set(t,e),e.keys.forEach((a,s)=>{const r={floor:e,from:e.starts[s],to:e.starts[s+1]},l=Ft.get(a);l?l.push(r):Ft.set(a,[r])})),Wa++}const pr=(t,e)=>Ft.has(sn(Math.floor(t/Ee),Math.floor(e/Ee)));function _a(t,e,n){const o=Ft.size&&Ft.get(sn(Math.floor(t/Ee),Math.floor(e/Ee)));if(!o)return n;let a=n;for(const{floor:{xyz:s,corners:r,list:l},from:i,to:c}of o)for(let u=i;u<c;u++){const f=3*l[u],h=3*r[f],d=3*r[f+1],p=3*r[f+2],m=s[h],y=s[h+2],w=s[d]-m,M=s[d+2]-y,L=s[p]-m,v=s[p+2]-y,A=t-m,g=e-y,z=w*v-M*L,x=(A*v-g*L)/z,T=(w*g-M*A)/z;if(x<-1e-6||T<-1e-6||x+T>1.000001)continue;const k=s[h+1]+x*(s[d+1]-s[h+1])+T*(s[p+1]-s[h+1]);k>a&&(a=k)}return a}let ie;async function mr(t){if(typeof Worker>"u")return _n(t);try{return await Ca(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?_n(t):_n(await ko())}}let ut,At,yr,Vt=ct,Ae=Ie,je=-U.west*O,Cn=-U.north*O;async function ko(t="/terrain.bin"){return rr(t)}let J=!1,Be=!1,Ye,Fn=0,$n,Ue=0;async function rn(t){const e=await ko(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(ut=Ba(e,ur),J=Be=!0):({heights:ut,blocks:At,regions:ie}=await mr(e),J=Be=!1),Vt=J?_:ct,Ae=J?_:Ie,je=J?tt:-U.west*O,Cn=J?tt:-U.north*O,Fn++}async function Da(){const t=await ko("/surround.bin");Ba(t,fr,ut),ie=void 0,Fn++,Be=!1,performance.mark("hsl-surround")}async function vr(){await wr(),Be&&(Ye??(Ye=Da().catch(async()=>{try{await rn()}finally{Ye=void 0}})),await Ye)}function Oo(t,e,n=!1){return Be?(!Ye&&performance.now()>=Ue&&vr().catch(()=>{Ue=performance.now()+5e3}),t>=-ze&&t<ze&&e>=-ze&&e<ze):!J||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!$n&&performance.now()>=Ue&&($n=rn().catch(o=>{$n=null,Ue=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function ol(){return J}async function gr(){var t,e;if((t=Qt)!=null&&t["/centre.bin"])try{await rn("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await Da();return}catch(n){console.warn("Loading full terrain",n)}return rn()}function wr(){return yr??(yr=gr().catch(t=>{console.warn("Terrain unavailable",t)}))}function zt(t,e){return(At?So(At,t,e):ut[e*Vt+t])*.1}function Dt(t,e){if(!ut&&!At)return 0;const n=t/$,o=e/$,a=Math.floor(n),s=Math.floor(o),r=n-a,l=o-s,i=a+je,c=s+Cn;if(J&&(i<0||c<0||i>=Vt||c>=Ae))return 0;const u=Math.max(0,Math.min(Vt-1,i)),f=Math.max(0,Math.min(Ae-1,c));if(r===0&&l===0)return zt(u,f);const h=i<0||i>=Vt-1?u:u+1,d=c<0||c>=Ae-1?f:f+1,p=zt(h,f),m=zt(u,d);if(r+l<=1){const w=zt(u,f);return w+(p-w)*r+(m-w)*l}const y=zt(h,d);return y+(m-y)*(1-r)+(p-y)*(1-l)}let mt;const al=t=>{mt!==t&&Fn++,mt=t},sl=()=>Fn+dr();function Rn(t,e,n,o,a,s){if(n===void 0&&s===void 0)throw Error("surfaceAt needs a direction or a level");const r=Dt(t,e),l=_a(t,e,r);if(!mt)return l;const i=n===void 0?l:Math.max(l,mt(t,e,r,n,o,a));if(s===void 0)return i;const c=Math.max(l,mt(t,e,r,NaN,NaN,a));return Math.abs(c-s)<Math.abs(i-s)?c:i}const xr=(t,e)=>Rn(t,e,0,0),br=(t,e)=>Rn(t,e,NaN,NaN),Mr=(t,e)=>_a(t,e,Dt(t,e)),rl=(t,e,n,o,a)=>a>0?br(t,e):a<0?Mr(t,e):Rn(t,e,n,o),il=(t,e)=>{var n;return pr(t,e)||!!((n=mt==null?void 0:mt.near)!=null&&n.call(mt,t,e))};function ll(t,e,n){const o=xr(t,e);return n>0?Math.max(o,Dt(t,e)+n):o+(n||0)}let $a,Oa;const zr=(t,e,n)=>Rn(t,e,$a,Oa,4,n);function cl(t,e){return $a=t,Oa=e,zr}function ul(){if(J)return ut.slice();const t=new Int16Array(_*_);if(!ut&&!At)return t;for(let e=0;e<_;e++){const n=Cn-tt+e;if(At)for(let o=0;o<_;o++)t[e*_+o]=So(At,je-tt+o,n);else{const o=n*Vt+je-tt;t.set(ut.subarray(o,o+_),e*_)}}return t}function fl(t,e){return J&&(ie??(ie=hr(ut))),(ie==null?void 0:ie.get(t+","+e))??ja(J?null:ut,t,e,At)}function we(t,e,n,o,a,s){return a+s<=1?t+(e-t)*a+(n-t)*s:o+(n-o)*(1-a)+(e-o)*(1-s)}function hl(t,e,n){const o=t/$,a=e/$,s=Math.floor(o),r=Math.floor(a),l=o-s,i=a-r,c=.5/$,u=s+je,f=r+Cn;if(!ut&&!At||u<0||f<0||u>=Vt-1||f>=Ae-1||l<=c||l>=1-c||i<=c||i>=1-c)return!1;const h=zt(u,f),d=zt(u+1,f),p=zt(u,f+1),m=zt(u+1,f+1);return n[0]=we(h,d,p,m,l,i),n[1]=we(h,d,p,m,l+c,i)-we(h,d,p,m,l-c,i),n[2]=we(h,d,p,m,l,i+c)-we(h,d,p,m,l,i-c),!0}const qa="https://tiles.openfreemap.org/planet/20261122_124456_pt",dl={type:"vector",tiles:[qa+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:Re};function Sr(){const{west:t,east:e,north:n,south:o}=ka,a=[];for(let s=t;s<e;s++)for(let r=n;r<o;r++)a.push(Ln(s,r));return a}function pl(t,e){const{west:n,east:o,north:a,south:s}=ka;return t>=n&&t<o&&e>=a&&e<s}function ml(t,e){return`${qa}/${Re}/${ft+t}/${wt+e}.pbf`}const kr=4,ln=2,Na=6,Ua=1.125,ye=45,qo=2*Math.PI,Ao=Float32Array.from({length:ye+1},(t,e)=>Na*Ua**e),Ga=Int32Array.from({length:ye},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Ao[e+1])))),cn=new Int32Array(ye+1);for(let t=0;t<ye;t++)cn[t+1]=cn[t]+Ga[t];cn[ye];const Ar=t=>{let e=Math.min(ye-1,Math.max(0,Math.floor(Math.log(t/Na)/Math.log(Ua))));for(;e&&Ao[e]>t;)e--;return e};function Lr(t,e,n,o,a,s=0,r=.3){const l=a[s]-r-e,i=a[s+3]+r-e,c=a[s+2]-r-o,u=a[s+5]+r-o,f=Math.hypot(Math.max(l,-i,0),Math.max(c,-u,0))-2*ln;if(f<Ao[1])return!1;const h=a[s+4]+r-n,d=h/(h>0?f:Math.hypot(Math.max(-l,i),Math.max(-c,u))+2*ln),p=Ar(f),m=Ga[p],y=cn[p];let w,M,L,v;u<0?(w=l,M=l>0?c:u,L=i,v=i<0?c:u):c>0?(w=i,M=i<0?u:c,L=l,v=l>0?u:c):l>0?(w=L=l,M=c,v=u):(w=L=i,M=u,v=c);const A=Math.floor(Math.atan2(w,-M)/qo*m)-1;let g=Math.floor(Math.atan2(L,-v)/qo*m)+1;if(g<A&&(g+=m),g-A>=m)return!1;for(let z=A;z<=g;z++)if(t[y+(z+m)%m]<=d)return!1;return!0}function Tr([t,e,n],o,a=.3){const s=[0,2].map(i=>o.reduce((c,u)=>c+u[i],0)/o.length),r=o[0][1]-e;if(r<.05)return null;const l=o.map(i=>{const c=i[0]-s[0],u=i[2]-s[1],f=Math.hypot(c,u);return[i[0]+c/f*1.5*a-t,i[2]+u/f*1.5*a-n]});return l.map((i,c)=>{const u=l[(c+1)%l.length];let f=[r*(u[1]-i[1]),i[1]*u[0]-i[0]*u[1],r*(i[0]-u[0])];f[0]*(s[0]-t)+f[1]*r+f[2]*(s[1]-n)<0&&(f=f.map(d=>-d));const h=Math.hypot(...f);return f=f.map(d=>d/h),[...f,-(f[0]*t+f[1]*e+f[2]*n)]})}function Pn(t,e,n=0){for(const[o,a,s,r]of t)if(o*e[n+(o>0?3:0)]+a*e[n+(a>0?4:1)]+s*e[n+(s>0?5:2)]+r<0)return!0;return!1}const Ha=(t,e)=>t.map(([n,o,a,s])=>[0,1,2,3].map(r=>n*e[4*r]+o*e[4*r+1]+a*e[4*r+2]+s*e[4*r+3])),Et=96,On=Et;function Cr(t,e=5,n,o){const a=n?n.length:t.length/e,s=o??new Float32Array(Math.ceil(a/On)*6);for(let r=0,l=0;r<a;r+=On){let i=1/0,c=1/0,u=1/0,f=-1/0,h=-1/0,d=-1/0;for(let p=r,m=Math.min(r+On,a);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),f=Math.max(f,t[y]),c=Math.min(c,t[y+1]),h=Math.max(h,t[y+1]),u=Math.min(u,t[y+2]),d=Math.max(d,t[y+2])}s[l++]=i-.1,s[l++]=c-.1,s[l++]=u-.1,s[l++]=f+.1,s[l++]=h+.1,s[l++]=d+.1}return s}const Jt=new ha,jt=Jt.planes.slice(),qn=new q,Nn=new q,No=new q,Uo=new q;let Go=!1;const j={table:null,camera:null,planes:null};let un=null,Va=0,fn=null,_t=null;const Mt=new ht,Za=new q,Jn=(t,e,n)=>{const o=Math.max(t[e]-Mt.x,Mt.x-t[e+3],0),a=Math.max(t[e+1]-Mt.y,Mt.y-t[e+4],0),s=Math.max(t[e+2]-Mt.z,Mt.z-t[e+5],0);return o*o+a*a+s*s>n*n},$e=(t,e)=>!(un&&un[Va+e/6])&&!(fn&&Pn(fn,t,e))&&En(t,e)&&!(_t&&Jn(t,e,_t[e/6]));function In(t,e){if(!(Go&&qn.equals(t.projectionMatrix)&&Nn.equals(t.matrixWorldInverse)&&No.equals(e))){qn.copy(t.projectionMatrix),Nn.copy(t.matrixWorldInverse),No.copy(e),Uo.multiplyMatrices(qn,Nn),Jt.setFromProjectionMatrix(Uo.multiply(e));for(const n of Jt.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;Go=!0}}let Zt=6;function En(t,e){for(let n=0;n<Zt;n++){const o=jt[n],a=o.normal;if(a.x*t[e+o.xCorner]+a.y*t[e+o.yCorner]+a.z*t[e+o.zCorner]+o.constant<0)return n&&(jt[n]=jt[0],jt[0]=o),!1}return!0}const de=16,et=de*6;function to(t,e){const n=e??new Float32Array(Math.floor(t.length/et)*6);for(let o=0,a=0;a<n.length;o+=et,a+=6)for(let s=0;s<3;s++){let r=t[o+s],l=t[o+s+3];for(let i=o+s+6;i<o+et;i+=6)r=Math.min(r,t[i]),l=Math.max(l,t[i+3]);n[a+s]=r,n[a+s+3]=l}return n}function eo(t,e,n,o){for(;n<o;)if(n%et===0&&n+et<=o&&!En(e,n/de))n+=et;else{if($e(t,n))break;n+=6}return n}function Ho(t,e,n,o){for(;n>o;)if(n%et===0&&n-et>=o&&!En(e,n/de-6))n-=et;else{if($e(t,n-6))break;n-=6}return n}function yl(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),a=0,s;return{begin(r){({boxes:s}=t.clusters),In(r,t.matrixWorld),Zt=6;for(let l=0;l<6;l++)jt[l]=Jt.planes[l];jn(t,s),_t=null,a=0},add(r,l){for(let i=r,c=r+l;i<c;){const u=Math.floor(i/Et),f=Math.min(c,(u+1)*Et);if($e(s,6*u)){const h=a?i-n[a-1]-o[a-1]:-1;if(h===0||h>0&&h<=3*Et&&n[a-1]>=r)o[a-1]=f-n[a-1];else{if(a===n.length){const[d,p]=[n,o];(n=new Int32Array(2*a)).set(d),(o=new Int32Array(2*a)).set(p)}n[a]=i,o[a++]=f-i}}i=f}},first(){e.setDrawRange(a?n[0]:0,a?o[0]:0)},rest(r){if(a<2||r.missed)return;const l=r.getContext(),i=e.index.array.BYTES_PER_ELEMENT;let c=0;for(let u=1;u<a;u++)n[u]*=i,c+=o[u];r.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(l.TRIANGLES,o,1,i===2?l.UNSIGNED_SHORT:l.UNSIGNED_INT,n,1,a-1),r.info.update(c,l.TRIANGLES,1)}}}const vl=(t,e)=>t.veilAt>=0?!!j.table&&j.table[t.veilAt+e]===1||!!j.planes&&Pn(Ha(j.planes,t.matrixWorld.elements),t.clusters.boxes,6*e):!1;function jn(t,e){return un=j.table&&t.veilAt>=0&&t.veilAt+e.length/6<=j.table.length?j.table:null,Va=t.veilAt,fn=j.planes&&t.veilAt>=0?Ha(j.planes,t.matrixWorld.elements):null,un||fn}function Fr(t,e,n){if(!jn(t,e))return!0;_t=null,In(j.camera,t.matrixWorld),Zt=6;for(let o=0;o<6;o++)jt[o]=Jt.planes[o];return eo(e,n,0,e.length)<e.length}const Vo=new ht;function Rr(t,e,n){const o=new Lt,a=new Lt,s=new q;for(let r=0;r<n.length;r+=3)o.expandByPoint(Vo.fromArray(n,r));for(let r=n.length*de;r<e.length;r+=3)o.expandByPoint(Vo.fromArray(e,r));return a.copy(o),t.intersectsFrustum=function(r){return r.intersectsObject(this)?(s.equals(this.matrixWorld)||(s.copy(this.matrixWorld),a.copy(o).applyMatrix4(s)),r.intersectsBox(a)&&(!(j.table||j.planes)||Fr(this,e,n))):!1},o}function gl(t,e,n,o=!1){const a=t.geometry,s=to(e);t.clusters={boxes:e,refits:0};const r=!n&&e.length?Rr(t,e,s):null,l=288,i=18,c=1+Math.floor(e.length/((o?i:l)+6)),u=c+(o?9:0);let f=new Int32Array(u),h=new Int32Array(u),d,p,m,y,w,M;function L(v,A){for(;y&&w<y.length;){const g=y[w],z=g[1],x=z+g[2];if(z>=A)break;if(z>v&&(f[m]=v*M,h[m++]=z-v),x>=A)return;v=Math.max(v,x),w++}A>v&&(f[m]=v*M,h[m++]=A-v)}return t.onBeforeRender=function(v,A,g,z,x,T){var ee;n==null||n(v,A,g),m=0,p=a.drawRange.count;const k=Math.min(p,((ee=a.index)==null?void 0:ee.count)??a.attributes.position.count);if(!k)return;In(g,this.matrixWorld),Zt=0;for(let N=0;N<6;N++){const qt=Jt.planes[N],xt=qt.normal;r&&xt.x*(xt.x>0?r.min.x:r.max.x)+xt.y*(xt.y>0?r.min.y:r.max.y)+xt.z*(xt.z>0?r.min.z:r.max.z)+qt.constant>=0||(jt[Zt++]=qt)}y=a.userData.hidden,_t=g.isPerspectiveCamera&&this.reaches||null,_t&&Mt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(Za.copy(this.matrixWorld).invert());const C=jn(this,e)||Zt||_t;if(!C&&!(y!=null&&y.length)){a.setDrawRange(0,k);return}const P=C?eo(e,s,0,e.length):0;if(P===e.length){a.setDrawRange(0,0);return}const R=C?Ho(e,s,e.length,P+6):e.length;let B=P/6*Et;const Z=Math.min(k,R/6*Et);if(w=0,y!=null&&y.length&&c+y.length>f.length){const N=c+Math.max(8,y.length*2);f=new Int32Array(N),h=new Int32Array(N)}const $t=(x==null?void 0:x.transparent)&&x.side===zn&&!x.forceSinglePass;d=o&&a.index&&!T&&!(x!=null&&x.wireframe)&&!$t&&v.extensions.get("WEBGL_multi_draw");const Ne=g.userData.riding||g.position.y>=500,Ot=d?Ne?84:i:l;M=d?a.index.array.BYTES_PER_ELEMENT:1;for(let N=P+Ot;N<R-6&&C;N+=Ot){if($e(e,N))continue;const qt=eo(e,s,N+6,R),xt=Ho(e,s,N,P);N=qt,!(qt-xt<Ot)&&(L(B,Math.min(Z,xt/6*Et)),B=qt/6*Et)}L(B,Z),a.setDrawRange(m?f[0]/M:0,m?h[0]:0)},t.onAfterRender=function(v,A,g,z,x,T){try{if(m<2||v.missed)return;if(d){const k=v.getContext(),C=a.index.array.BYTES_PER_ELEMENT===2?k.UNSIGNED_SHORT:k.UNSIGNED_INT;d.multiDrawElementsWEBGL(k.TRIANGLES,h,1,C,f,1,m-1);let P=0;for(let R=1;R<m;R++)P+=h[R];v.info.update(P,k.TRIANGLES,1);return}for(let k=1;k<m;k++)a.setDrawRange(f[k],h[k]),v.renderBufferDirect(g,A,a,x,this,T)}finally{a.setDrawRange(0,p)}},()=>{const v=a.attributes.position;Cr(v.array,3,a.index.array,e),to(e,s),t.clusters.refits++}}const Pr=(t,e,{elements:n})=>j.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function wl(t,e,n,o=1/0,a=!1,s=typeof o=="function"?o:null){const r=[],l=typeof e=="number"?null:e;let i,c;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,f,h){n==null||n(u,f,h),i=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,p=this.geometry,m=this.isPoints?p.drawRange.start:0,y=m+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-m):this.isInstancedMesh?this.count:p.instanceCount);if(!i||!(p.index??p.attributes.position)||(l?l[d.length/6]:d.length/6*e)<y)return;In(h,this.matrixWorld),Zt=6;for(let v=0;v<6;v++)jt[v]=Jt.planes[v];jn(this,d),_t=null,r.length=0;const w=o<1/0,M=j.hides&&(!this.frustumCulled||this.userData.goesBelow);(s||w)&&Mt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(Za.copy(this.matrixWorld).invert());const L=a?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let v=l?0:m/e*6;v<d.length;v+=6){const A=l?l[v/6]:v/6*e;if(A>=y)break;if(v%et===0&&v+et<=d.length&&(w&&Jn(c,v/de,o)||!En(c,v/de))){v+=et-6;continue}let g=l?l[v/6+1]-A:e;if(s){const x=s(v/6,Mt);g=l?Math.min(g,x):x?g:0}if(!g||w&&Jn(d,v,o)||!$e(d,v)||M&&Pr(d,v,this.matrixWorld))continue;const z=r.length-2;z>=0&&A-r[z]-r[z+1]<=L?r[z+1]=A+g-r[z]:r.push(A,g)}i.next(r)},t.onAfterRender=()=>i==null?void 0:i.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},c=to(u)}}const Zo=new Lt,Ir=new Lt,xe=new Lt,Xo=new q;function xl(t,e,n=.1){const{geometry:o,count:a}=t,s=new Float32Array(Math.ceil(a/e)*6);o.boundingBox||o.computeBoundingBox(),Zo.copy(o.boundingBox);for(let r=0,l=0;r<a;r+=e,l+=6){xe.makeEmpty();for(let i=r;i<Math.min(a,r+e);i++)t.getMatrixAt(i,Xo),xe.union(Ir.copy(Zo).applyMatrix4(Xo));xe.expandByScalar(n),xe.min.toArray(s,l),xe.max.toArray(s,l+3)}return s}const G=new Lt,Un=new Lt;function Xa(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(G);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(G);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),Un.copy(e.boundingBox).expandByScalar(1),Un.isEmpty()||G.intersect(Un)),G}const Er=2;function bl(t,e=new Lt){return t==null||t.traverse(n=>{var a;if(!n.isMesh||!(n.layers.mask&Er))return;n.updateWorldMatrix(!0,!1);const o=(a=n.clusters)==null?void 0:a.boxes;if(o!=null&&o.length){G.makeEmpty();for(let s=0;s<o.length;s+=6)G.min.set(Math.min(G.min.x,o[s]),Math.min(G.min.y,o[s+1]),Math.min(G.min.z,o[s+2])),G.max.set(Math.max(G.max.x,o[s+3]),Math.max(G.max.y,o[s+4]),Math.max(G.max.z,o[s+5]))}else Xa(n);G.isEmpty()||e.union(G.applyMatrix4(n.matrixWorld))}),e}const Yo=.6,jr=60,be=new Lt,no=new ht,vt=new Map,Le=new Set,Gn=[],Br=new Set,Te={edge:null,below:null};let bt=null;function Ya(t){var n;const e=mn&&((n=Te.edge)==null?void 0:n.call(Te,t));return e?(((bt==null?void 0:bt.x)!==t.x||bt.y!==t.y||bt.z!==t.z)&&(bt={x:t.x,y:t.y,z:t.z,planes:Tr([t.x,t.y,t.z],e)}),bt.planes&&bt):bt=null}const fe=new Set,Hn=new ha,Wr=new q;let rt,Ka,Lo=0,hn=0,dn=0,oo=0,ao=!1,Ko=-1,pn=-1/0,Ge="",le=[],yt=[],Qa=!0,mn=!1,ce;const Vn=new ht,Zn=new ht;let Qo=0,so=60,Ja=0;async function Ml(){const t=await Tn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=Sr();if(e.byteLength!==n.length*(F/kr)**2)throw Error("solids.bin belongs to other tiles");Ka=new Set(n),rt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-Cs6-HgOT.js",import.meta.url),{type:"module"});const o=n.map(a=>{const[s,r]=er(a);return{key:a,column:s,row:r}});rt.postMessage({solids:e,tiles:o},[e]),rt.onmessage=({data:a})=>{if(ao=!1,so+=(performance.now()-Ja-so)*.3,a.epoch!==Lo||a.turn<oo)return void(ce=a.slopes);a.meshes=[];for(const[s,r]of vt)r.first<a.hidden.length&&a.hidden[r.first]&&!s.children.length&&a.meshes.push(s);yt=[a,...yt],yt.length>2&&(ce=yt.pop().slopes)},rt.onerror=()=>{rt=void 0,yt=[]}}const ts=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function _r(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,a=new Float32Array((o+1)*6),s=Xa(t).applyMatrix4(n);if(s.min.toArray(a,0),s.max.toArray(a,3),!a.every(Number.isFinite))return 0;const r=n.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let c=0;c<o*6;c++)a[c+6]=e.boxes[c]+r[12+c%3];else for(let c=0;c<o;c++)be.min.fromArray(e.boxes,c*6),be.max.fromArray(e.boxes,c*6+3),be.applyMatrix4(n),be.min.toArray(a,c*6+6),be.max.toArray(a,c*6+9);const l={first:hn,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,box:a.slice(0,6),pose:new q().copy(n),seen:pn};return hn+=o+1,vt.set(t,l),fe.add(t),le.push({first:l.first,boxes:a}),o+1}function Dr(){let t=0;for(const e of Le)if(Le.delete(e),vt.has(e)||(t+=_r(e)),t>3e3)break}function ro(t,e){vt.delete(t),dn+=e.size,fe.delete(t),t.veilAt=-1}function $r(t,e){pn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const a=vt.get(o);if(a){if(a.seen=e,ts(a,o)||(ro(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Le.add(o)};t.traverse(n);for(const o of Br)n(o);for(const[o,a]of vt)a.seen!==e&&ro(o,a);for(const o of Le)o.veilAsked!==e&&Le.delete(o);dn>2e4&&dn>hn/2&&Or()}function Or(){for(const[t,e]of vt)ro(t,e);Lo++,hn=dn=0,le=[],yt=[]}function zl(t,e,n,o,a){if(!rt)return;const s=a-Qo;s>0&&(s<200&&Vn.distanceTo(t)<4?Zn.lerp(no.copy(t).sub(Vn).divideScalar(s),.3):Zn.set(0,0,0),Vn.copy(t),Qo=a);const r=[...o].filter(m=>Ka.has(m)),l=r.join(),i=l!==Ge;if(i&&Ge&&!Ge.split(",").every(m=>r.includes(m))&&(yt=[],oo++),ao||t.y>jr)return;(Ko!==n||a-pn>2e3)&&a-pn>300&&(Ko=n,$r(e,a)),Dr();const c=no.copy(Zn).multiplyScalar(so+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=t.x+c.x,h=t.z+c.z,d=t.y+Math.max(0,c.y)+Yo,p=yt[0];!i&&!le.length&&p&&Math.hypot(p.x-f,p.z-h)<.35*ln&&p.top>=t.y+Math.max(0,c.y)&&p.top<t.y+3*Yo||(ao=!0,Ja=a,rt.postMessage({epoch:Lo,turn:oo,x:f,top:d,z:h,things:le,standing:i?r:void 0,back:ce},[...le.map(({boxes:m})=>m.buffer),...ce?[ce.buffer]:[]]),ce=void 0,Ge=l,le=[])}const io=[];function qr(t){var e;Hn.setFromProjectionMatrix(Wr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of fe)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,Hn))??Hn.intersectsObject(n))&&io.push(n)}const es=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=ln&&o.y<=e,X=new Float64Array(6);function Nr(t){const e=rt&&Ya(t);if(e){const a=(s,r,l,i,c,u=c)=>Te.below(s,r,l)?!1:(X[0]=s-c,X[1]=l,X[2]=r-u,X[3]=s+c,X[4]=i,X[5]=r+u,Pn(e.planes,X));return a.table=e,a}const n=rt&&Qa&&mn&&yt.find(a=>es(a,t));if(!n||t.y<Dt(t.x,t.z))return;const o=(a,s,r,l,i,c=i)=>(X[0]=a-i,X[1]=r,X[2]=s-c,X[3]=a+i,X[4]=l,X[5]=s+c,Lr(n.slopes,n.x,n.top,n.z,X));return o.table=n,o}function Ur(t,e,n){var r,l;mn=!((r=t.absent)!=null&&r.call(t));const o=no.setFromMatrixPosition(e.matrixWorld),a=rt&&Ya(o),s=!a&&rt&&Qa&&mn&&yt.find(i=>es(i,o));if(!a&&(!s||o.y<Dt(o.x,o.z)))return n();for(const i of a?vt.keys():s.meshes){const c=vt.get(i);a&&(i.children.length||!Pn(a.planes,c.box)||Te.below((c.box[0]+c.box[3])/2,(c.box[2]+c.box[5])/2,c.box[1]))||!i.visible||!c||fe.has(i)||!ts(c,i)||((l=t.knows)==null?void 0:l.call(t,i))===!1||(i.visible=!1,Gn.push(i))}fe.size&&qr(e),j.table=a?null:s.hidden,j.planes=a?a.planes:null,j.camera=e,j.hides=Nr(o);try{return n()}finally{for(j.table=j.planes=j.hides=null;Gn.length;)Gn.pop().visible=!0;for(const i of io)fe.delete(i)&&(i.veilAt=vt.get(i).first+1);io.length=0}}const Jo=new WeakSet;let ta=-1/0;async function Gr(t,e,n=4e3){const o=performance.now()+n;for(let a;(a=performance.now())<o&&t.info.programs.includes(e);){if(Jo.has(e))return!0;a-ta>6&&e.isReady()&&(ta=a,e.getUniforms()&&Jo.add(e)),await new Promise(requestAnimationFrame)}return!1}async function yn(t,e,n,o){const a=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(a)}await Promise.all(e.map(({material:u})=>Gr(t,t.properties.get(u).currentProgram)));const s=t.autoClear,r=o?o.scissorTest:t.getScissorTest(),l=o?o.scissor.clone():t.getScissor(new vo),i=(u,f,h,d,p)=>{o?(o.scissorTest=u,o.scissor.set(f,h,d,p)):(t.setScissorTest(u),t.setScissor(f,h,d,p))},c=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(r,...l),t.autoClear=s,t.setRenderTarget(c)}await t.getContext().whole()}class Hr extends Rs{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const We=new Hr;let vn=0;function Oe(){vn++}const Sl=()=>vn;We.addEventListener("childadded",Oe);We.addEventListener("childremoved",Oe);const Vr=24;function Zr(){return Ct.value?18:34}const dt=new ht;function Xr(t,e,n,o,a){const s=t.matrixWorld.elements,r=t.projectionMatrix.elements,l=1/r[0],i=1/r[5],c=Math.abs(s[9])+Math.abs(s[1])*l+Math.abs(s[5])*i;dt.subVectors(t.position,e);const u=Math.abs(dt.x*s[0]+dt.y*s[1]+dt.z*s[2]),f=Math.abs(dt.x*s[4]+dt.y*s[5]+dt.z*s[6]),h=Math.abs(dt.x*s[8]+dt.y*s[9]+dt.z*s[10]),d=(t.position.y-150)/c-h;return Math.max(n*(u/l+h),o*(f/i+h))<2*(a-2)*d}function Yr(){}function Kr({child:t}){t.updateMatrixWorld(!0),Oe()}function kl(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Yr,t.addEventListener("childadded",Kr),t.addEventListener("childremoved",Oe)}let b;function ea(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?It:en,t.blendDstAlpha=e?en:It}const na=new go,Qr=t=>t.sceneSamples?.75:0;function ns(){const t=new wo(1,1,{depthTexture:new da(1,1,Ps),minFilter:Tt,magFilter:Tt}),e=new pa;e.setAttribute("position",new ma([-1,-1,0,3,-1,0,-1,3,0],3));const n=new xo(e,new Sn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new nn},border:{value:0},cubic:{value:!1},toOld:{value:new q},toNew:{value:new q},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Is,alphaToCoverage:!0,blending:ya,blendSrc:It,blendDst:en,blendSrcAlpha:en,blendDstAlpha:It}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new q,view:new q,stamp:-1/0,lens:new Es,eye:new ht,orientation:new va,previous:new q,current:new q,remaining:0}}async function Al(t,e,n,o){b||(b=ns(),e.add(b.copy)),o!==null&&await yn(t,[b.copy],n,b.target),o!==void 0&&await yn(t,[b.copy],n,o)}function Ll(t){b!=null&&b.borrowed&&b.full===t&&(b.version=-1)}function oa(t,e,n,o,a){const{copy:s,target:r}=b,{uniforms:l}=s.material;try{t.setRenderTarget(o||r);const i=t.getClearAlpha();t.getClearColor(na),t.setClearColor(0,l.ground.value=Qr(t));try{Ur(t,n,()=>t.render(We,n))}finally{t.setClearColor(na,i)}o&&!a&&(t.setRenderTarget(r),l.image.value=o.texture,l.depths.value=o.depthTexture,s.visible=!0,ea(s.material,!0),t.render(s,e))}catch(i){throw b.version=-1,i}finally{t.setRenderTarget(o),s.visible=!1,ea(s.material,!1),l.image.value=r.texture,l.depths.value=r.depthTexture,s.material.uniformsNeedUpdate=!0}}function Tl(t,e,n,o,a=null,s=!1,r=490,{width:l,height:i,part:c,renew:u}=t.domElement){var C;b||(b=ns(),e.add(b.copy));const{copy:f,target:h,projection:d,view:p}=b,m=f.material.uniforms,y=!!a&&s,w=a?s?Zr():0:Ct.value?0:Vr,M=l+2*w,L=i+2*w,v=a?l:M,A=a?i:L,g=b.full===a&&b.day===Ct.value&&b.sky===Kt()&&b.version===vn&&b.border===w&&h.width===v&&h.height===A&&d.equals(n.projectionMatrix)&&o>=b.stamp,z=g&&p.equals(n.matrixWorldInverse),x=w?b.lens:n;if(w&&!z){x.copy(n,!1);const P=x.projectionMatrix.elements;P[0]*=l/M,P[5]*=i/L,P[8]*=l/M,P[9]*=i/L,x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),b.current.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse)}const T=s&&n.position.y>=500&&!((C=n.view)!=null&&C.enabled)&&(!!a||!Ct.value),k=T&&g&&!z&&b.remaining>0&&o-b.stamp<37&&Math.abs(b.orientation.dot(n.quaternion))>.99999999&&b.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(a?2*(w-2):40)*(n.position.y-150)&&Xr(n,b.eye,l,i,w);m.fresh.value=!k,m.border.value=w,m.cubic.value=y&&Ct.value,k?(b.remaining--,m.toOld.value.multiplyMatrices(b.previous,b.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):z&&c&&a&&!w&&o-b.stamp<r?(u(c,n,b.lens,[a,h],l,i,()=>oa(t,n,b.lens,a,!1)),t.setRenderTarget(a)):(!z||o-b.stamp>=r)&&(b.borrowed=y,b.border=w,h.setSize(v,A),m.inverseSize.value.set(1/M,1/L),b.remaining=T?2:0,b.eye.copy(n.position),b.orientation.copy(n.quaternion),b.previous.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),b.full=a,b.day=Ct.value,b.sky=Kt(),b.stamp=o,b.version=vn,d.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),oa(t,n,x,a,y)),y&&(t.setRenderTarget(h),m.image.value=a.texture,m.depths.value=a.depthTexture,f.material.uniformsNeedUpdate=!0),We.visible=!1,f.visible=!0;try{return t.render(e,n),y?h:a}finally{We.visible=!0,f.visible=!1}}const os=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,lampPaths:.18,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),Cl=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Fl=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,as=19,Rl=t=>t===as?1.42:2.11,ss=3,rs={value:[0,1,0]},Bn=new ga(1,1);Bn.deleteAttribute("uv");Bn.deleteAttribute("normal");const is=new Sn({uniforms:{season:bs,crownRay:rs},depthTest:!1,depthWrite:!1,transparent:!0,side:zn,forceSinglePass:!0,blending:ya,blendSrc:It,blendDst:It,blendSrcAlpha:It,blendDstAlpha:It,vertexShader:`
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
gl_Position=center.y<-50.||genus==${as}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Jr(){const t=new wa(Bn,is,1);return t.renderOrder=os.crownShade,t.setColorAt(0,new go),t.frustumCulled=!1,t}function Pl(t){const e=new wa(Bn,is,0);return e.renderOrder=os.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(ss),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let V=Fe[0],gn=2048,Rt=512;const nt=new xa(-1,1,-1,1,1,600);nt.layers.set(1);nt.up.set(0,0,-1);const Nt=nt.clone();Nt.layers.set(ss);const To=new ba({side:zn});To.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const Me=t=>new wo(gn,gn,{format:kn,type:Ma,minFilter:Tt,magFilter:Tt,depthBuffer:!1,...t}),ls=new pa;ls.setAttribute("position",new ma([-1,-1,0,3,-1,0,-1,3,0],3));const ti="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function Co(t,e){const n=new xo(ls,new Sn({vertexShader:ti,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const St=65,te=new on(new Uint16Array(St*St),St,St,kn,Ma);te.minFilter=te.magFilter=Tt;const K={shade:{value:null},leap:{value:new ht},metre:{value:1/V}},Xt={ray:lt.sunRay.value,power:[0,0,0],air:[0,0,0]},Fo=Co(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:K.shade,leap:K.leap}),cs=t=>Co(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:K.shade,metre:K.metre}),Ro=cs("min"),Po=cs("max"),pe=new js,Io=Co(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:K.shade}),us=Jr();var ua;const Eo=!fa("bounce")&&(!Mn()||!!((ua=globalThis.location)!=null&&ua.search.includes("bounce")));let S,fs,hs,Ke=!0,lo=0,co,D=0,Y=0,I,Qe=-1,oe,Se;function ds(t){t&&I&&(t.max.x<I.x||t.min.x>I.x+I.size||t.max.z<I.z||t.min.z>I.z+I.size)||(Ke=!0,lo=performance.now(),co??(co=lo))}const ei=5e3;let wn=1/0;function ni(){var s;wn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:a}=S;for(const r of[t,...e])r.dispose();if((s=a[1])==null||s.dispose(),a[1]=null,!pt.cityFrame.value.w&&!Eo)for(const r of[n,o])r.dispose()}function ps(t){Mn()&&(gn=1024,Rt=256);const e=Promise.all([Wn(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),Wn(()=>import("./city-gather-esWAp_mf.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:a,gatherWGSL:s}])=>{const r=n(t);return Object.assign(S,{work:r,gatherNumbers:a,gather:r.kernel({name:"city light",code:s(St)}),atlas:()=>r.texture(o,Rt*tn,Rt*Xe/tn*1.5)}),S.gather.built}).catch(console.warn);S={city:Me({depthBuffer:!0,minFilter:_o,magFilter:_o}),shades:[Me(),Me()],houses:Me(),shown:Me({format:za}),glow:[null,null],gather:null},fs=yn(t,[Fo,Ro,Po],pe,S.shades[0]).then(()=>e).then(()=>yn(t,[Io,us],pe,S.shown)).then(()=>{var n;hs=!!((n=S.gather)!=null&&n.ready),wn=performance.now()}),Eo&&Wn(async()=>{const{bounce:n}=await import("./bounce-light-DzTcwCM8.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{Ms.bounce=(o,a,s,r,l)=>n(o,a,s,r,l,ai(),Dt(a.position.x,a.position.z))}).catch(console.warn)}function Il(t){return S||ps(t),{linked:fs,camera:pe,casters:{material:To,camera:nt,target:S.city},draws:[[Fo,S.houses],[Ro,S.houses],[Po,S.houses],[Io,S.shown],[us,S.shown]]}}let kt,at,ue;const Xn=(t,e)=>t.every((n,o)=>n===e[o]);function El(t,e=2500){return at==null||at(),kt=t,new Promise(n=>{const o=setTimeout(()=>at==null?void 0:at(),e);at=()=>{clearTimeout(o),kt=at=void 0,n()}})}const oi=()=>ue&&lt.dayMix.value===1&&Xn(ue.ray,lt.sunRay.value)&&Xn(ue.sun,lt.sunLight.value)&&Xn(ue.air,lt.skyLight.value),ai=()=>(S==null?void 0:S.frame)&&D!==1&&{city:S.houses.texture,ground:te,shade:pt.cityFrame.value.w?pt.cityShade.value:S.houses.texture,frame:S.frame,...Xt},he=4;function si(t,e=V){const n=t%he,o=Math.floor(t/he),a=e/he,s=n*a-e/2,r=e/2-o*a;return{column:n,row:o,left:s,right:s+a,bottom:r,top:r-a}}function ri(t,e){const n=Math.floor(Dt(t,e)/5)*5-5;I={x:t-V/2,z:e-V/2,size:V,base:Math.max(-4,Math.min(n,0))};for(let o=0,a=0;o<St;o++)for(let s=0;s<St;s++,a++)te.image.data[a]=Bs.toHalfFloat(Dt(I.x+s*V/(St-1),I.z+o*V/(St-1)));te.needsUpdate=!0,nt.position.set(t,400,e),nt.lookAt(t,0,e),nt.updateMatrixWorld(),K.metre.value=1/V}function ii(t,e,n){const{column:o,row:a,left:s,right:r,bottom:l,top:i}=si(n),c=gn/he;Object.assign(nt,{left:s,right:r,bottom:l,top:i}),nt.updateProjectionMatrix();const{overrideMaterial:u,background:f}=e,h=t.getClearColor(new go),d=t.getClearAlpha();e.overrideMaterial=To,e.background=null,t.setClearColor(0,1),S.city.viewport.set(o*c,a*c,c,c),S.city.scissor.copy(S.city.viewport),S.city.scissorTest=!0,t.setRenderTarget(S.city);try{t.render(e,nt)}finally{t.setClearColor(h,d),Object.assign(e,{overrideMaterial:u,background:f})}}function li(t){for(const[e,n,o]of[[Ro,S.city,S.shades[0]],[Po,S.shades[0],S.houses]]){const a=K.shade.value;K.shade.value=n.texture,t.setRenderTarget(o),t.render(e,pe),K.shade.value=a}S.frame={...I}}function ci(){Qe=kt?-1:Kt(),ue=kt;const{ray:t,sun:e,air:n}=kt??{ray:lt.sunRay.value,sun:lt.sunLight.value,air:lt.skyLight.value};Xt.ray=[...t],Xt.power=e.map(o=>o*(t[1]>0?.5:0)),Xt.air=n.map(o=>o*.34)}function ui(t){const[e,n,o]=Xt.ray,a=Math.max(.001,Math.hypot(e,o)),s=Math.max(.02,n)/a,r=I.size/Fe[0],l=Math.min(11,Math.ceil(Math.log2(90/s/r)));let i=Y?K.shade.value:S.houses.texture;const[c,u]=S.shades;for(const f=Math.min(l,Y+2);Y<f;Y++){const h=Y,d=l-1-h&1?c:u,p=r*2**h;K.shade.value=i,K.leap.value.set(e/a*p/I.size,o/a*p/I.size,p*s),t.setRenderTarget(d),t.render(Fo,pe),i=d.texture}return K.shade.value=i,Y<l?!1:(Y=0,!0)}function fi(t,e){const{autoClear:n}=t,{background:o}=e,{size:a}=I;Object.assign(Nt,{left:-a/2,right:a/2,bottom:a/2,top:-a/2}),Nt.position.copy(nt.position),Nt.quaternion.copy(nt.quaternion),Nt.updateMatrixWorld(),Nt.updateProjectionMatrix(),rs.value=Xt.ray,t.setRenderTarget(S.shown),t.render(Io,pe),t.autoClear=!1,e.background=null;try{t.render(e,Nt)}finally{t.autoClear=n,e.background=o}}function Je(t){const e=[900,2e3];let n=Fe.indexOf(V);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return Fe[n]}function aa(t,e,n){const o=t-e,a=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+a)/n*4)*n/4}let uo=!1;function jl(t,e,n,o,a,s,r,l=0){D?wn=performance.now():performance.now()-wn>ei&&ni(),r?{x:n,z:o,range:a}=r:uo&&Math.max(Math.abs(n-oe),Math.abs(o-Se))>V/8&&(D=Y=0),uo=!!r,D&&Je(a)!==V&&(D=Y=0);for(let i=0;i<3;i++)if(di(t,e,n,o,a,s,l),!D||!pt.cityFrame.value.w||pt.cityFrame.value.w===1/V)return}function hi(t,e,n){const o=n/2/F,a=t/F,s=e/F;return Oo(a-o,s-o)&&Oo(a+o,s+o)}function di(t,e,n,o,a,s,r){var c,u,f;const l=!lt.dayMix.value&&!kt;if(l&&(!Eo||Je(a)!==Fe[0]&&!D)||!D&&!hi(n,o,Je(a))||(S||ps(t),!hs)||uo&&D===2+Xe)return;const i=t.getRenderTarget();if(!D){const h=Je(a),d=h/16,p=oe===void 0||h!==V||Math.max(Math.abs(n-oe),Math.abs(o-Se))>d,m=performance.now(),y=Ke&&r&&m-(co??(co=m))<r,w=!y&&m-lo>(I?400:0);if(!I&&y||s&&I&&h===V)return;if(Ke&&w||p)p&&(oe=aa(n,oe,d),Se=aa(o,Se,d),V=h),Ke=!1,co=void 0,D=1;else{if(l)return;if(kt?ue!==kt:Qe!==Kt()){if(!kt&&oi())return void(Qe=Kt());D=2}else return void(at==null?void 0:at())}}if(D===1)Y||(ri(oe,Se),t.initTexture(te)),ii(t,e,Y),++Y===he*he&&(Y=0,li(t),D=l?0:2,l&&(Qe=-1,(u=pt.cityGlow).value??(u.value=(c=S.glow)[0]??(c[0]=S.atlas()))));else if(D===2)Y||ci(),ui(t)&&(D=3);else{const h=D-3,{work:d,gather:p,gatherNumbers:m}=S,y=(f=S.glow)[1]??(f[1]=S.atlas()),w=d.numbers(m({level:h,cells:Rt,frame:I,...Xt}));if(p.run([{bind:[y,S.houses.texture,K.shade.value,te,d.soft,w],groups:[Rt/8,Rt/8]}]),++D===3+Xe){D=0,S.glow.reverse();const M=Rt*Xe/tn;pt.cityGlow.value&&d.copy(S.glow[1-S.glow.indexOf(y)],y,0,M,Rt*tn,M/2),pt.cityGlow.value=y,fi(t,e),pt.cityShade.value=S.shown.texture,pt.cityFrame.value.set(I.x,I.z,I.base,1/I.size),Oe()}}t.setRenderTarget(i)}const pi=3,mi=3,Yt=pi*mi,xn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Yt*4)},castBody:{value:new Float32Array(Yt*4)},castRoof:{value:new Float32Array(Yt*4)}},yi=`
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
}`;function Bl(){xn.castCount.value=0,xn.castTop.value=-1e4}const sa=3.27;function Wl({x:t,z:e,yaw:n,level:o,slope:a,hinges:s,layout:r,strength:l}){if(l<=0)return;const{castCount:i,castTop:c,castPose:u,castBody:f,castRoof:h}=xn,d=r.length/2,p=Math.tan(a),m=r.rail;c.value=Math.max(c.value,o+sa+d*Math.abs(p));const y=m?[-d,m.front.pivot,m.rear.pivot,d]:[-d,d];for(let w=1;w<y.length&&i.value<Yt;w++){const M=(y[w-1]+y[w])/2,L=(y[w]-y[w-1])/2,v=Os(m,M),A=v&&(s==null?void 0:s[v.lane])||0,g=(v==null?void 0:v.pivot)??0,z=Math.sin(A)*(M-g),x=Math.cos(A)*(M-g)+g,T=Math.cos(n),k=Math.sin(n),C=4*i.value++;u.value.set([t+T*z+k*x,e-k*z+T*x,Math.cos(n+A),Math.sin(n+A)],C),f.value.set([r.width/2,L,o-x*p,p],C),h.value.set([sa,Math.hypot(r.width/2,L),l,0],C)}}const E=new xa(-1,1,1,-1,.5,2400),fo=new ht,ho=new va,ms=new q;E.layers.set(1);let ra;function vi(){if(ra===Kt())return;ra=Kt();const[t,e,n]=lt.sunRay.value;fo.set(t,Math.max(e,.05),n).normalize(),E.position.copy(fo),E.lookAt(0,0,0),ho.copy(E.quaternion).invert(),ms.makeRotationFromQuaternion(ho),gt=!0}const jo=new ba({side:zn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ut={sunScroll:{value:new nn},sunDepth:{value:null},sunMatrix:{value:new q},sunParams:{value:new ht(0,0,0)},sunSoft:{value:new nn},...xn},gi=t=>`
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
${yi}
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
`,_l=gi(!1);function wi(t,e,n,o,a){const s=t>0?8-t:0,r=e>0?8-e:0;t&&po(s,0,Math.abs(t),8,n,o,a),e&&po(Math.max(0,-t),r,8-Math.abs(t),Math.abs(e),n,o,a)}function po(t,e,n,o,a,s,r){for(let l=e;l<e+o;){const i=l+s&7,c=Math.min(8-i,e+o-l);for(let u=t;u<t+n;){const f=u+a&7,h=Math.min(8-f,t+n-u);r(u,l,f,i,h,c),u+=h}l+=c}}let He,Ve,ia,mo=850,yo=!1;function ys(){const t=Mn()?1024:2048,e=new da(t,t,Ws);return e.wrapS=e.wrapT=Qn,e.compareFunction=_s,e.magFilter=e.minFilter=Tt,new wo(t,t,{format:kn,depthTexture:e})}const Dl=()=>({material:jo,camera:E,target:H??ys()});let H,gt=!0,Bo=!1,_e,De,it,Ce=-1/0;const Pt=new ht,me=[],Wo=[],ke={x:0,y:0,w:0,h:0},$l=t=>{t===jo?gt=!0:ds()};function Ol(t=!1,e){t||ds(e),e?!gt&&!e.isEmpty()&&(t?Wo:me).push(e.clone().applyMatrix4(ms)):t?Bo=!0:gt=!0}function vs(t,e,n){let o=8,a=8,s=0,r=0;for(const{min:l,max:i}of me){const c=Math.max(0,Math.floor((l.x-t)/n-.01)),u=Math.min(8,Math.ceil((i.x-t)/n+.01)),f=Math.max(0,Math.floor((l.y-e)/n-.01)),h=Math.min(8,Math.ceil((i.y-e)/n+.01));c>=u||f>=h||(o=Math.min(o,c),s=Math.max(s,u),a=Math.min(a,f),r=Math.max(r,h))}return o>=s?!1:(Object.assign(ke,{x:o,y:a,w:s-o,h:r-a}),!0)}const ql=t=>Ce>=t;function Nl(t,e,n,o,a,s=!1,r=0,l=s){const i=Ut.sunParams.value,c=zs(),u=Ct.value&&lt.sunLight.value[0]>0;if(i.z=u?1-Sa.smoothstep(a,c?850:1900,c?1550:3e3):0,!i.z)return;vi();const f=yo&&a<mo;if(!s&&!l&&(Bo&&(gt=!0),me.push(...Wo.splice(0))),s&&H&&it&&!f&&!gt){performance.now()-Ce>=Math.max(r,150)&&la(t,e);return}H||(H=ys(),H.width===1024&&(mo=1300),i.x=1/H.width);const h=a<86||it===160&&a<116,d=a>440||it===1024&&a>=300,p=!c&&H.width>=2048&&a>(it===2048?620:760),m=h?160:p?2048:d?1024:448,y=m/8;Pt.set(n,18,o).applyQuaternion(ho);const w=Math.round(Pt.x/y)*y,M=Math.round(Pt.y/y)*y;if((!gt||performance.now()-Ce<Math.max(r,150))&&!f&&_e===w&&De===M&&it===m){performance.now()-Ce>=Math.max(r,150)&&la(t,e);return}gs(t,e,w,M,m,a)}function la(t,e){me.length&&(vs(_e-it/2,De-it/2,it/8)&&gs(t,e,_e,De,it,1/0,!0),me.length=0)}function gs(t,e,n,o,a,s,r=!1){const l=Ut.sunParams.value,i=a/8,c=(n-_e)/i,u=(o-De)/i,f=r||!gt&&a===it&&a>=1024&&Math.abs(n-He)<=a&&Math.abs(o-Ve)<=a&&s>=mo&&Math.abs(Pt.z-ia)<400&&Math.abs(c)+Math.abs(u)===1&&!vs(n-a/2,o-a/2,i);f||(He=n,Ve=o,ia=Pt.z,E.far=a>1024?6400:2400,Pt.set(n,o,Pt.z).applyQuaternion(E.quaternion),E.position.copy(Pt).addScaledVector(fo,E.far/2),E.updateMatrixWorld());const h=(n-He)/i&7,d=(o-Ve)/i&7,p=n-He-a/2,m=o-Ve-a/2,y=H.width/8;function w(g,z,x,T){E.left=p+g*i,E.bottom=m+z*i,E.right=E.left+x*i,E.top=E.bottom+T*i,E.updateProjectionMatrix()}function M(g,z,x,T,k,C){w(g,z,k,C),H.viewport.set(x*y,T*y,k*y,C*y),H.scissor.copy(H.viewport),H.scissorTest=k*C<64,t.setRenderTarget(H),t.render(e,E)}gt=!1,!r&&!f&&(Bo=!1,Wo.length=0),me.length=0,Ce=performance.now();const L=t.getRenderTarget(),v=e.overrideMaterial,A=e.background;try{e.background=null,e.overrideMaterial=jo,r?po(ke.x,ke.y,ke.w,ke.h,h,d,M):f?wi(c,u,h,d,M):M(0,0,0,0,8,8),w(0,0,8,8),Ut.sunScroll.value.set(h/8,d/8),l.y=a/H.width*1.35,a>448||fa("soft")?Ut.sunSoft.value.set(0,0):Ut.sunSoft.value.set(.42/a,16/(E.far-E.near)),Ut.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),yo=r?yo:f,_e=n,De=o,it=a,Ut.sunDepth.value=H.depthTexture}catch(g){throw gt=!0,g}finally{t.setRenderTarget(L),e.overrideMaterial=v,e.background=A}}const ws={value:new vo},qe=[.905,-.426,5.2];let Q=qe,st=qe,ot=qe[2],Yn;function xs(){ws.value.set(st[0],st[1],(.003+.00512*ot)/.0296,Math.sqrt(ot/qe[2]))}xs();function Ul({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Q=qe;return}const n=t*Math.PI/180;Q=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:st.slice(0,2),Math.min(18,Math.max(0,e))]}function xi(t){const e=Yn===void 0?1/0:Math.min(.1,Math.max(0,t-Yn));if(Yn=t,st===Q&&ot===Q[2])return!1;const n=st[0]*Q[0]+st[1]*Q[1]<.985,o=n?0:Q[2];return ot+=Math.min(Math.abs(o-ot),1.6*e)*Math.sign(o-ot),e===1/0&&(ot=Q[2]),(!n||!ot||e===1/0)&&(n?st=Q:ot===Q[2]&&(Q=st=[st[0],st[1],ot])),xs(),st===Q&&ot===Q[2]}const bi=`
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
vec3 shade=mix(vec3(1.12,1.09,1.06),vec3(1.10,1.09,1.08),weatherAir.x);

shade*=mix(.90,1.18,skyward);
vec3 grade=relight(city)*mix(mix(shade,vec3(1.22,1.18,1.11),lit),vec3(1.),selfLit);


grade*=1.+(1.-smoothstep(.05,.45,sunRay.y))*(.14+.34*smoothstep(-.02,.045,sunRay.y)*(1.-lit)*(1.-selfLit));


grade*=1.+smoothstep(.2,.7,taken)*(1.-weatherAir.x)*vec3(.26,.14,0.);
return grade*vec3(1.02,1.,.968);
}
${Ss}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,Kn=4,ae={seaIce:Ts,seaWind:ws,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:Kn},()=>new vo)},bends:{value:new Float32Array(Kn)},speeds:{value:new Float32Array(Kn)},boatCount:{value:0}};function Gl(t,e,n){xi(Cs.value)&&Fs();let o=0;for(const a of t){if(a.mode!=="ferry"||Math.hypot(e-a.x,n-a.z)>3800)continue;const s=(a.angle+(a.reverse?180:0))*Math.PI/180;if(ae.ferries.value[o].set(a.x,a.z,-Math.sin(s),Math.cos(s)),ae.bends.value[o]=a.bend||0,ae.speeds.value[o]=Sa.smoothstep(a.speed||0,.35,5.6),++o===ae.ferries.value.length)break}ae.boatCount.value=o}const Mi=`
uniform vec3 skyFire;
${ks}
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
`;async function zi(){try{return await Ca(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await Tn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Hl(t){const e=new on(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=Qn,e.generateMipmaps=!0,e.anisotropy=Mn()?1:2,e.magFilter=Tt,e.minFilter=Ds,e.needsUpdate=!0,ae.waveField.value=e,zi().then(r=>{if(r.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:r,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(r=>console.warn("Using calm water",r));const n=new Uint8Array(256*256);let o=8125;for(let r=0;r<n.length;r++)o=Math.imul(o,1664525)+1013904223>>>0,n[r]=o>>>24;const a=qs(new on(n,256,256,kn));a.wrapS=a.wrapT=Qn,a.generateMipmaps=!0,a.magFilter=Tt,a.minFilter=$s,a.needsUpdate=!0;const s=new xo(new ga(2,2),new Sn({depthWrite:!1,uniforms:{daylight:Ct,grain:{value:a},...Ls},vertexShader:`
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
      ${bi}
      ${Mi}
      ${As}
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
}`}));return s.renderOrder=100,s.frustumCulled=!1,t.add(s),a}const Ze=192,bn=new on(new Uint8Array(Ze*Ze*4),Ze,Ze,za);bn.minFilter=bn.magFilter=Tt;bn.needsUpdate=!0;const Vl={lampField:{value:bn},lampCorner:{value:new nn(1e6,1e6)}},Zl={points:null,count:0,from:0,to:0,turn:0},Xl={walls:new Map,doors:new Map,stale:!1},Yl=`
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
`;function Si({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:a,groups:s,lanes:r,apron:l}){const{x:i,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:h}=t,d=u*h,p=f*h,m=ve(i,c);if(ve(i+d,c+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!l.patches.length||ve(l.x,l.z)!==m||l.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],w=Math.cos(e),M=Math.sin(e);for(const[g,z,x,T="south"]of s){const k=x.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");k.forEach((C,P)=>{for(let R=0;R<C.length;R++){const B=C[R];if(B===" ")continue;const Z=a[B];if(!Z||!["produce","textiles"].includes(Z.goods))throw Error("Unknown stall design "+B);const $t=(R-(C.length-1)*.5)*n,Ne=(P-(k.length-1)*.5)*o,Ot=i+g*h+$t*w+Ne*M,ee=c+z*h+Ne*w-$t*M;if(!(Ot>=i&&Ot<i+d&&ee>=c&&ee<c+p))throw Error("Stall outside market crop");const N=P===0&&(k.length>1||T==="north")?-1:1;y.push({x:Ot,z:ee,canopy:Z,yaw:e,front:N,heading:e+(N<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of r){const[z,x,T,k]=g;if(g.length!==6||!g.every(Number.isFinite)||z===T&&x===k)throw Error("Invalid market lane");if(ve(z,x)!==m||ve(T,k)!==m)throw Error("Market lane outside tile")}function L(g,z,x,T,k){const C=k+Math.abs(x),P=k+Math.abs(T);if(g+C<=i||z+P<=c||g-C>=i+d||z-P>=c+p)return!1;const R=k*(Math.abs(x)+Math.abs(T));for(const B of y){const Z=B.x-g,$t=B.z-z;if(Math.abs(Z)<C&&Math.abs($t)<P&&(!R||Math.abs(Z*T-$t*x)<R))return!0}return!1}function v(g,z,x=1.92){return L(g,z,0,0,x)}function A({x:g,z,dx:x,dz:T,offset:k,length:C}){const P=x*C/2,R=T*C/2;return L(g+T*k+P,z-x*k+R,P,R,2.4)}return{tile:m,frame:{x:i,z:c,width:d,depth:p},apron:l,yaw:e,stalls:y,lanes:r,obstructed:v,crossesStalls:A}}const ki={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Kl=Si(ki);export{xr as $,Gi as A,Ui as B,tl as C,Mi as D,Fl as E,ws as F,Ca as G,yn as H,Tn as I,Ks as J,Qs as K,tr as L,Js as M,Zl as N,vr as O,el as P,nl as Q,Ol as R,ul as S,yl as T,Cr as U,sl as V,Rn as W,er as X,ol as Y,ll as Z,dr as _,El as a,Pl as a$,vl as a0,bl as a1,Br as a2,We as a3,ds as a4,Do as a5,cl as a6,xn as a7,yi as a8,Sl as a9,ml as aA,or as aB,Al as aC,Tl as aD,Zr as aE,Ll as aF,Ur as aG,Fi as aH,Kn as aI,Et as aJ,Bl as aK,Wl as aL,Ri as aM,as as aN,Ra as aO,Wt as aP,$i as aQ,sr as aR,Oi as aS,fl as aT,Ea as aU,j as aV,O as aW,hl as aX,il as aY,rl as aZ,Cl as a_,Xl as aa,Fa as ab,ki as ac,gi as ad,Pi as ae,Nr as af,Ii as ag,ae as ah,Mo as ai,Ul as aj,ai as ak,Bi as al,dl as am,Ni as an,La as ao,Pe as ap,br as aq,Te as ar,Wi as as,_i as at,Di as au,nr as av,ve as aw,ne as ax,U as ay,pl as az,bi as b,wt as b0,ft as b1,qi as b2,Mr as b3,rr as b4,Rl as b5,Oe as b6,Oo as b7,Ji as b8,al as b9,kl as ba,$l as bb,ji as bc,Hl as bd,wr as be,zl as bf,Nl as bg,ql as bh,jl as bi,Gl as bj,Ml as bk,Il as c,os as d,_l as e,Ut as f,wl as g,Dt as h,xl as i,Yl as j,Kl as k,Vl as l,Ln as m,gl as n,Xi as o,Gr as p,W as q,Zi as r,Dl as s,F as t,Ei as u,Yi as v,Ki as w,Qi as x,Hi as y,Vi as z};
