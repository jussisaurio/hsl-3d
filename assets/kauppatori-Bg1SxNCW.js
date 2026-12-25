import{b as xe,K as $e,i as En,s as ae,T as jt,v as Uo,V as Bn,W as qt,e as Je,X as Et,Y as Dn,Z as $n,_ as Wn,n as _n,$ as Un,j as Nn,a0 as On,w as Gn,L as Hn}from"./three-BCFa43L4.js";import{i as Pa,M as V,cF as Bt,V as Q,f as No,C as Oo,cq as Zn,j as Jt,$ as ie,an as Ia,ar as Vn,B as ja,F as qa,ah as Go,af as eo,Q as Se,Z as Dt,aX as Ea,aR as Xn,a as $t,cA as Ba,ay as Yn,b4 as Da,D as Ho,co as $a,at as Wa,cG as _a,aD as Wt,bg as to,H as Ua,cD as Kn,cK as Qn,aB as Na,a2 as ca,cj as Oa,aJ as Jn,Y as ko,a7 as er,m as tr,cL as or}from"./core-sJdwnwAa.js";import We from"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import{i as ar,p as nr}from"./card-only-BB7kUKy5.js";const rr=14,sr=9327,ir=4742,cr=1216,lr=16,ur=2,fr={west:-4,east:4,north:-3,south:4},dr={west:-23,east:17,north:-22,south:10},Zo={zoom:rr,originX:sr,originZ:ir,tileSize:cr,terrainStep:lr,roofStep:ur,bundledBounds:fr,bounds:dr},{zoom:yt,originX:ce,originZ:de,tileSize:T,terrainStep:$,roofStep:Ns}=Zo,Ga=Object.freeze(Zo.bundledBounds),Os=T/2,N=Object.freeze(Zo.bounds),Ne=Object.freeze([N.west*T,N.east*T,N.north*T,N.south*T]),pt=2**yt,oo=pt/2,hr=e=>(e/360*pt+oo-ce)*T,mr=e=>(oo*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-de)*T,vr=e=>Math.atan(Math.sinh(Math.PI*(1-(de+e/T)/oo)))*180/Math.PI,yr=e=>(e/T+ce-oo)*360/pt;function Gs(e,t){return[hr(t),mr(e)]}function Hs(e,t){return[vr(t),yr(e)]}function ao(e,t){return ce+e+"-"+(de+t)}function nt(e,t){return ao(Math.floor(e/T),Math.floor(t/T))}const Zs=ao(0,0);function pr(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const o=Number(t[1]),a=Number(t[2]);if(o>=pt||a>=pt)throw new RangeError("Tile outside grid "+e);return[o-ce,a-de]}const Ha="/detail-index.pack";function gr(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function wr(e,t,o=Ha){let a;return function(){return a??(a=t(o).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(e,s)}).catch(r=>{throw a=void 0,r}))}}var Ra;const ft=((Ra=We)==null?void 0:Ra[Ha])&&wr(We,no);function Vs(){ft==null||ft().catch(()=>{})}function Za(e){return!We||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(We[e]??e.slice(1))}let Va=!0;queueMicrotask(()=>{Va=!1});async function no(e,t){var n,r;Va&&await Promise.resolve(),ft&&!We[e]&&gr(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await ft(),(r=t==null?void 0:t.signal)==null||r.throwIfAborted());const o=Za(e),a=await globalThis.fetch(o,t);return!We||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}function la(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const xr=3e4;async function Xa(e,t,o=[],a){a==null||a.throwIfAborted();const n=e();let r,s;try{return await new Promise((c,i)=>{a&&(s=()=>i(a.reason),a.addEventListener("abort",s,{once:!0}),a.throwIfAborted()),n.onmessage=({data:l})=>c(l),la(n,i),r=setTimeout(()=>i(Error("Worker job timed out")),xr),t instanceof Promise?t.then(l=>{n.onmessage&&!(a!=null&&a.aborted)&&n.postMessage(l,o)}).catch(i):t!==void 0&&n.postMessage(t,o)})}finally{s&&a.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,la(n,null),n.terminate()}}function br(e){const t=globalThis.__hslBoot,o=Za(e),a=t==null?void 0:t.get(o);return a&&t.delete(o),a}async function Mr(e){const t=await br(e);if(t)return t;const o=await no(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Vo(e,t,o,a=o){if(![e,t,o,a].every(Number.isFinite)||o<=0||a<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:o,height:a,u:n=>(n-e)/o,v:n=>(n-t)/a,x:n=>e+n*o,z:n=>t+n*a})}const Ya=Vo(Ne[0],Ne[2],Ne[1]-Ne[0],Ne[3]-Ne[2]),Xs=Vo(-3600,-7800,12e3),Ys=Vo(-2150,-1800,5200);function Xo(e,t=yt){const o=2**(yt-t);return{size:T*o,scale:o,west:Math.floor((ce+e.west/T)/o),north:Math.floor((de+e.north/T)/o),east:Math.ceil((ce+e.x(1)/T)/o),south:Math.ceil((de+e.z(1)/T)/o)}}function Ks(e){const t=Xo(e),o=[];for(let a=t.north;a<t.south;a++)for(let n=t.west;n<t.east;n++){const r=n-ce,s=a-de;o.push({key:ao(r,s),u:e.u(r*T),v:e.v(s*T),width:T/e.width,height:T/e.height})}return o}const _t=11,Qs=1024,je=Xo(Ya,_t),Js=je.size,Ae=je.scale,ei={west:(je.west*Ae-ce)*T,east:(je.east*Ae-ce)*T,north:(je.north*Ae-de)*T},zr=Xo(Ya,_t-1);function ti(e,t,o){const a=e===_t?je:e===_t-1?zr:null;return!!a&&t>=a.west&&t<a.east&&o>=a.north&&o<a.south}function Ka(){const{west:e,north:t,east:o,south:a}=je,n=[];for(let r=e;r<o;r++)for(let s=t;s<a;s++){const c=r*Ae-ce,i=s*Ae-de;n.push({key:r+"-"+s,dx:c,dz:i})}return n}const kr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...kr,path:2,rail:3,transit:2});const B=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),oi=[B.road,B.junction,B.tram,B.railway,B.terminal,B.garden],ai=[B.pavement,B.kerb,B.tactile,B.zebra,B.line,B.hatch,B.border,B.speed30,B.exposedTram,B.junction],ni=30,ri=7.5,si=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),ii="Street strips",ci=6,li=65536,ui=1e3;new Set(Object.values(B));B.railway+"",B.terminal+"",B.kerb+"";const W=T/$,rt=W+1;function fi(e,t,o,a=new Float32Array(rt*rt)){for(let n=0;n<rt;n++)for(let r=0;r<rt;r++)a[n*rt+r]=o(e*T+$*r,t*T+$*n);return a}function ua(e,t,o,a,n){return e+(t-e)*a+(o-e)*n}function di(e,t,o){const a=Math.floor(t/$)*$,n=Math.floor(o/$)*$,r=(t-a)/$,s=(o-n)/$,c=e(a+$,n),i=e(a,n+$);return r+s<=1?ua(e(a,n),c,i,r,s):ua(e(a+$,n+$),i,c,1-r,1-s)}const ne=(N.east-N.west)*W+1,gt=(N.south-N.north)*W+1;function uo(e){const t=new Int8Array(e),o=new Int16Array(gt*ne);let a=0;for(let r=0;r<gt;r++){let s=0,c=0;for(let i=r*ne;i<(r+1)*ne;i++){const l=r?o[i-ne]:0;let u=t[a++];u===-128&&(u=t[a++]&255|t[a++]<<8),s=o[i]=s+l-c+u,c=l}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of Ka())n.set(r+","+s,tn(o,r,s));return{heights:o,regions:n}}const Qa=(e,t)=>e>=4&&e<=12&&t>=24&&t<=28,Ja=12,en=W*Ae/4;function tn(e,t,o,a){const n=en+1,r=new Float32Array(n*n);if(!e&&!a)return r.fill(-2);const s=(t-N.west)*W,c=(o-N.north)*W,i=new Int16Array(n+1);i.fill(32767);for(let l=-1;l<n;l++){const u=c+l*4,d=Math.max(u,0),f=Math.min(gt-1,u+4);let m=32767;for(let h=-1;h<n;h++){const v=s+h*4,y=Math.max(v,0),b=Math.min(ne-1,v+4);let k=32767;for(let x=d;x<=f;x++){if(a){for(let p=y;p<=b;p++)k=Math.min(k,Yo(a,p,x));continue}const S=x*ne+b;for(let p=x*ne+y;p<=S;p++)k=Math.min(k,e[p])}const P=Math.min(i[h+1],k);i[h+1]=k,h>=0&&l>=0&&(r[l*n+h]=Math.min(P,m)*.1-(Qa(t*W+h*4,o*W+l*4)?Ja:2)),m=P}}return r}const Sr=Math.ceil(ne/8);function Yo(e,t,o){const a=(o>>3)*Sr+(t>>3),n=e.address[a];if(!n)return e.base[a];const r=(o&7)*8+(t&7);return n>0?e.base[a]+e.bytes[(n-1)*64+r]:e.full[(-n-1)*64+r]}const He=4,K=He*W+4,D=K*2+1;(-N.north*W-K)*ne+-N.west*W-K;const ct=2,Pe=(He-ct)*W,Ze=D-Pe,Ar=[[Pe,Pe,Ze,Ze]],Lr=[[0,0,D,Pe],[0,Pe,Pe,Ze],[Ze,Pe,D,Ze],[0,Ze,D,D]];function on(e,t,o=new Int16Array(D*D)){const a=new Int8Array(e);let n=0;for(const[r,s,c,i]of t)for(let l=s;l<i;l++){let u=0,d=0;for(let f=l*D+r,m=l*D+c;f<m;f++){const h=l>s?o[f-D]:0;let v=a[n++];v===-128&&(v=a[n++]&255|a[n++]<<8),u=o[f]=v+u+h-d,d=h}}if(n!==a.length)throw Error("Invalid centre grid");return o}function Tr(e){const t=new Map,o=en+1,a=new Float32Array(o*o).fill(-2);for(const{dx:n,dz:r}of Ka()){if(n>=He||n+Ae<=-He||r>=He||r+Ae<=-He){t.set(n+","+r,a);continue}const s=a.slice();t.set(n+","+r,s);for(let c=0;c<o;c++){const i=r*W+c*4;if(!(Math.abs(i)>K-4))for(let l=0;l<o;l++){const u=n*W+l*4;if(Math.abs(u)>K-4)continue;let d=32767;for(let f=-4;f<=4;f++){const m=(K+i+f)*D+K+u;for(let h=m-4;h<=m+4;h++)d=Math.min(d,e[h])}s[c*o+l]=d*.1-(Qa(u,i)?Ja:2)}}}return t}const wt=8,be=new Map,Ut=(e,t)=>(e+32768)*65536+t+32768;let an=0;const hi=()=>an;function mi(e,t){const o=[],a=[],n=new Map,r=new Map,s=([u,d,f])=>{let m=n.get(u);m||n.set(u,m=new Map);let h=m.get(f);return h||m.set(f,h=new Map),h.has(d)||h.set(d,o.push(u,d,f)/3-1),h.get(d)};for(const u of e)if(u!=null&&u.treads)for(let d=0;d<u.treads.length;d+=2)for(let f=u.treads[d];f<u.treads[d+1];f+=3){const[m,h,v]=[0,1,2].map(F=>{const E=3*u.index[f+F];return u.xyz.subarray(E,E+3)});if([m,h,v].every(([F,E,H])=>E<Math.max(0,t(F,H))))continue;const y=h[0]-m[0],b=h[2]-m[2],k=v[0]-m[0],P=v[2]-m[2],x=Math.abs(y*P-b*k),S=h[1]-m[1],p=v[1]-m[1],z=Math.hypot(S*P-b*p,x,y*p-S*k);if(x<1e-4||x<.5*z)continue;const g=a.length/3;a.push(s(m),s(h),s(v));const[A,M,C,R]=[Math.min(m[0],h[0],v[0]),Math.max(m[0],h[0],v[0]),Math.min(m[2],h[2],v[2]),Math.max(m[2],h[2],v[2])].map(F=>Math.floor(F/wt));for(let F=A;F<=M;F++)for(let E=C;E<=R;E++){const H=r.get(Ut(F,E));H?H.push(g):r.set(Ut(F,E),[g])}}const c=Float64Array.from(r.keys()),i=new Uint32Array(c.length+1);[...r.values()].forEach((u,d)=>{i[d+1]=i[d]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(o),corners:l(o.length/3).from(a),keys:c,starts:i,list:l(a.length/3).from([...r.values()].flat())}}const fo=new Map;function vi(e,t){var a;const o=fo.get(e);if(o)for(const n of o.keys){const r=(a=be.get(n))==null?void 0:a.filter(s=>s.floor!==o);r!=null&&r.length?be.set(n,r):be.delete(n)}fo.delete(e),t&&(fo.set(e,t),t.keys.forEach((n,r)=>{const s={floor:t,from:t.starts[r],to:t.starts[r+1]},c=be.get(n);c?c.push(s):be.set(n,[s])})),an++}const Fr=(e,t)=>be.has(Ut(Math.floor(e/wt),Math.floor(t/wt)));function nn(e,t,o){const a=be.size&&be.get(Ut(Math.floor(e/wt),Math.floor(t/wt)));if(!a)return o;let n=o;for(const{floor:{xyz:r,corners:s,list:c},from:i,to:l}of a)for(let u=i;u<l;u++){const d=3*c[u],f=3*s[d],m=3*s[d+1],h=3*s[d+2],v=r[f],y=r[f+2],b=r[m]-v,k=r[m+2]-y,P=r[h]-v,x=r[h+2]-y,S=e-v,p=t-y,z=b*x-k*P,g=(S*x-p*P)/z,A=(b*p-k*S)/z;if(g<-1e-6||A<-1e-6||g+A>1.000001)continue;const M=r[f+1]+g*(r[m+1]-r[f+1])+A*(r[h+1]-r[f+1]);M>n&&(n=M)}return n}let Ve;async function Cr(e){if(typeof Worker>"u")return uo(e);try{return await Xa(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?uo(e):uo(await Ko())}}let se,pe,Rr,qe=ne,dt=gt,xt=-N.west*W,ro=-N.north*W;async function Ko(e="/terrain.bin"){return Mr(e)}let Y=!1,bt=!1,Pt,ho,Lt=0;async function Nt(e){const t=await Ko(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(se=on(t,Ar),Y=bt=!0):({heights:se,blocks:pe,regions:Ve}=await Cr(t),Y=bt=!1),qe=Y?D:ne,dt=Y?D:gt,xt=Y?K:-N.west*W,ro=Y?K:-N.north*W}async function rn(){const e=await Ko("/surround.bin");on(e,Lr,se),Ve=void 0,bt=!1,performance.mark("hsl-surround")}async function Pr(){await jr(),bt&&(Pt??(Pt=rn().catch(async()=>{try{await Nt()}finally{Pt=void 0}})),await Pt)}function fa(e,t,o=!1){return bt?(!Pt&&performance.now()>=Lt&&Pr().catch(()=>{Lt=performance.now()+5e3}),e>=-ct&&e<ct&&t>=-ct&&t<ct):!Y||e>=-4&&e<4&&t>=-4&&t<4?!0:(!o&&!ho&&performance.now()>=Lt&&(ho=Nt().catch(a=>{ho=null,Lt=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function yi(){return Y}async function Ir(){var e,t;if((e=We)!=null&&e["/centre.bin"])try{await Nt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await rn();return}catch(o){console.warn("Loading full terrain",o)}return Nt()}function jr(){return Rr??(Rr=Ir().catch(e=>{console.warn("Terrain unavailable",e)}))}function me(e,t){return(pe?Yo(pe,e,t):se[t*qe+e])*.1}function ot(e,t){if(!se&&!pe)return 0;const o=e/$,a=t/$,n=Math.floor(o),r=Math.floor(a),s=o-n,c=a-r,i=n+xt,l=r+ro;if(Y&&(i<0||l<0||i>=qe||l>=dt))return 0;const u=Math.max(0,Math.min(qe-1,i)),d=Math.max(0,Math.min(dt-1,l));if(s===0&&c===0)return me(u,d);const f=i<0||i>=qe-1?u:u+1,m=l<0||l>=dt-1?d:d+1,h=me(f,d),v=me(u,m);if(s+c<=1){const b=me(u,d);return b+(h-b)*s+(v-b)*c}const y=me(f,m);return y+(v-y)*(1-s)+(h-y)*(1-c)}let ve;const pi=e=>{ve=e};function so(e,t,o,a,n,r){if(o===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=ot(e,t),c=nn(e,t,s);if(!ve)return c;const i=o===void 0?c:Math.max(c,ve(e,t,s,o,a,n));if(r===void 0)return i;const l=Math.max(c,ve(e,t,s,NaN,NaN,n));return Math.abs(l-r)<Math.abs(i-r)?l:i}const qr=(e,t)=>so(e,t,0,0),Er=(e,t)=>so(e,t,NaN,NaN),Br=(e,t)=>nn(e,t,ot(e,t)),gi=(e,t,o,a,n)=>n>0?Er(e,t):n<0?Br(e,t):so(e,t,o,a),wi=(e,t)=>{var o;return Fr(e,t)||!!((o=ve==null?void 0:ve.near)!=null&&o.call(ve,e,t))};function xi(e,t,o){const a=qr(e,t);return o>0?Math.max(a,ot(e,t)+o):a+(o||0)}let sn,cn;const Dr=(e,t,o)=>so(e,t,sn,cn,4,o);function bi(e,t){return sn=e,cn=t,Dr}function Mi(){if(Y)return se.slice();const e=new Int16Array(D*D);if(!se&&!pe)return e;for(let t=0;t<D;t++){const o=ro-K+t;if(pe)for(let a=0;a<D;a++)e[t*D+a]=Yo(pe,xt-K+a,o);else{const a=o*qe+xt-K;e.set(se.subarray(a,a+D),t*D)}}return e}function zi(e,t){return Y&&(Ve??(Ve=Tr(se))),(Ve==null?void 0:Ve.get(e+","+t))??tn(Y?null:se,e,t,pe)}function st(e,t,o,a,n,r){return n+r<=1?e+(t-e)*n+(o-e)*r:a+(o-a)*(1-n)+(t-a)*(1-r)}function ki(e,t,o){const a=e/$,n=t/$,r=Math.floor(a),s=Math.floor(n),c=a-r,i=n-s,l=.5/$,u=r+xt,d=s+ro;if(!se&&!pe||u<0||d<0||u>=qe-1||d>=dt-1||c<=l||c>=1-l||i<=l||i>=1-l)return!1;const f=me(u,d),m=me(u+1,d),h=me(u,d+1),v=me(u+1,d+1);return o[0]=st(f,m,h,v,c,i),o[1]=st(f,m,h,v,c+l,i)-st(f,m,h,v,c-l,i),o[2]=st(f,m,h,v,c,i+l)-st(f,m,h,v,c,i-l),!0}const ln="https://tiles.openfreemap.org/planet/20261122_124456_pt",Si={type:"vector",tiles:[ln+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:yt};function $r(){const{west:e,east:t,north:o,south:a}=Ga,n=[];for(let r=e;r<t;r++)for(let s=o;s<a;s++)n.push(ao(r,s));return n}function Ai(e,t){const{west:o,east:a,north:n,south:r}=Ga;return e>=o&&e<a&&t>=n&&t<r}function Li(e,t){return`${ln}/${yt}/${ce+e}/${de+t}.pbf`}const Wr=4,un=2,_r=6,Ur=1.125,at=45,fn=Float32Array.from({length:at+1},(e,t)=>_r*Ur**t),Nr=Int32Array.from({length:at},(e,t)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*fn[t+1])))),So=new Int32Array(at+1);for(let e=0;e<at;e++)So[e+1]=So[e]+Nr[e];So[at];fn[at];const lt=96,mo=lt;function Or(e,t=5,o,a){const n=o?o.length:e.length/t,r=a??new Float32Array(Math.ceil(n/mo)*6);for(let s=0,c=0;s<n;s+=mo){let i=1/0,l=1/0,u=1/0,d=-1/0,f=-1/0,m=-1/0;for(let h=s,v=Math.min(s+mo,n);h<v;h++){const y=(o?o[h]:h)*t;i=Math.min(i,e[y]),d=Math.max(d,e[y]),l=Math.min(l,e[y+1]),f=Math.max(f,e[y+1]),u=Math.min(u,e[y+2]),m=Math.max(m,e[y+2])}r[c++]=i-.1,r[c++]=l-.1,r[c++]=u-.1,r[c++]=d+.1,r[c++]=f+.1,r[c++]=m+.1}return r}const Mt=new Pa,Xe=Mt.planes.slice(),vo=new V,yo=new V,da=new V,ha=new V;let ma=!1;const fe={table:null,camera:null};let Ot=null,dn=0;const Qo=(e,t)=>!(Ot&&Ot[dn+t/6])&&Jo(e,t);function hn(e,t){if(!(ma&&vo.equals(e.projectionMatrix)&&yo.equals(e.matrixWorldInverse)&&da.equals(t))){vo.copy(e.projectionMatrix),yo.copy(e.matrixWorldInverse),da.copy(t),ha.multiplyMatrices(vo,yo),Mt.setFromProjectionMatrix(ha.multiply(t));for(const o of Mt.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;ma=!0}}let ht=6;function Jo(e,t){for(let o=0;o<ht;o++){const a=Xe[o],n=a.normal;if(n.x*e[t+a.xCorner]+n.y*e[t+a.yCorner]+n.z*e[t+a.zCorner]+a.constant<0)return o&&(Xe[o]=Xe[0],Xe[0]=a),!1}return!0}const io=16,ge=io*6;function va(e,t){const o=t??new Float32Array(Math.floor(e.length/ge)*6);for(let a=0,n=0;n<o.length;a+=ge,n+=6)for(let r=0;r<3;r++){let s=e[a+r],c=e[a+r+3];for(let i=a+r+6;i<a+ge;i+=6)s=Math.min(s,e[i]),c=Math.max(c,e[i+3]);o[n+r]=s,o[n+r+3]=c}return o}function Ao(e,t,o,a){for(;o<a;)if(o%ge===0&&o+ge<=a&&!Jo(t,o/io))o+=ge;else{if(Qo(e,o))break;o+=6}return o}function ya(e,t,o,a){for(;o>a;)if(o%ge===0&&o-ge>=a&&!Jo(t,o/io-6))o-=ge;else{if(Qo(e,o-6))break;o-=6}return o}const Ti=(e,t)=>!!fe.table&&e.veilAt>=0&&fe.table[e.veilAt+t]===1;function mn(e,t){return Ot=fe.table&&e.veilAt>=0&&e.veilAt+t.length/6<=fe.table.length?fe.table:null,dn=e.veilAt,Ot}function Gr(e,t,o){if(!mn(e,t))return!0;hn(fe.camera,e.matrixWorld),ht=6;for(let a=0;a<6;a++)Xe[a]=Mt.planes[a];return Ao(t,o,0,t.length)<t.length}const pa=new Q;function Hr(e,t,o){const a=new Bt,n=new Bt,r=new V;for(let s=0;s<o.length;s+=3)a.expandByPoint(pa.fromArray(o,s));for(let s=o.length*io;s<t.length;s+=3)a.expandByPoint(pa.fromArray(t,s));return n.copy(a),e.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(a).applyMatrix4(r)),s.intersectsBox(n)&&(!fe.table||Gr(this,t,o))):!1},a}function Fi(e,t,o,a=!1){const n=e.geometry,r=va(t);e.clusters={boxes:t,refits:0};const s=!o&&t.length?Hr(e,t,r):null,c=288,i=12,l=1+Math.floor(t.length/((a?i:c)+6)),u=l+(a?9:0);let d=new Int32Array(u),f=new Int32Array(u),m,h,v,y,b,k;function P(x,S){for(;y&&b<y.length;){const p=y[b],z=p[1],g=z+p[2];if(z>=S)break;if(z>x&&(d[v]=x*k,f[v++]=z-x),g>=S)return;x=Math.max(x,g),b++}S>x&&(d[v]=x*k,f[v++]=S-x)}return e.onBeforeRender=function(x,S,p,z,g,A){var Ue;o==null||o(x,S,p),v=0,h=n.drawRange.count;const M=Math.min(h,((Ue=n.index)==null?void 0:Ue.count)??n.attributes.position.count);if(!M)return;hn(p,this.matrixWorld),ht=0;for(let _=0;_<6;_++){const le=Mt.planes[_],he=le.normal;s&&he.x*(he.x>0?s.min.x:s.max.x)+he.y*(he.y>0?s.min.y:s.max.y)+he.z*(he.z>0?s.min.z:s.max.z)+le.constant>=0||(Xe[ht++]=le)}y=n.userData.hidden;const C=mn(this,t)||ht;if(!C&&!(y!=null&&y.length)){n.setDrawRange(0,M);return}const R=C?Ao(t,r,0,t.length):0;if(R===t.length){n.setDrawRange(0,0);return}const F=C?ya(t,r,t.length,R+6):t.length;let E=R/6*lt;const H=Math.min(M,F/6*lt);if(b=0,y!=null&&y.length&&l+y.length>d.length){const _=l+Math.max(8,y.length*2);d=new Int32Array(_),f=new Int32Array(_)}m=a&&n.index&&!A&&!(g!=null&&g.wireframe)&&!(g!=null&&g.transparent)&&x.extensions.get("WEBGL_multi_draw");const Te=p.userData.riding||p.position.y>=500,_e=m?Te?48:i:c;k=m?n.index.array.BYTES_PER_ELEMENT:1;for(let _=R+_e;_<F-6&&C;_+=_e){if(Qo(t,_))continue;const le=Ao(t,r,_+6,F),he=ya(t,r,_,R);_=le,!(le-he<_e)&&(P(E,Math.min(H,he/6*lt)),E=le/6*lt)}P(E,H),n.setDrawRange(v?d[0]/k:0,v?f[0]:0)},e.onAfterRender=function(x,S,p,z,g,A){try{if(v<2||x.missed)return;if(m){const M=x.getContext(),C=n.index.array.BYTES_PER_ELEMENT===2?M.UNSIGNED_SHORT:M.UNSIGNED_INT;m.multiDrawElementsWEBGL(M.TRIANGLES,f,1,C,d,1,v-1);let R=0;for(let F=1;F<v;F++)R+=f[F];x.info.update(R,M.TRIANGLES,1);return}for(let M=1;M<v;M++)n.setDrawRange(d[M],f[M]),x.renderBufferDirect(p,S,n,g,this,A)}finally{n.setDrawRange(0,h)}},()=>{const x=n.attributes.position;Or(x.data.array,x.data.stride,n.index.array,t),va(t,r),e.clusters.refits++}}const ga=.6,Zr=60,Ye=new Bt,Me=new Bt,Lo=new Q,we=new Map,mt=new Set,po=[],et=new Set,go=new Pa,Vr=new V;let ze,vn,ea=0,Gt=0,Ht=0,To=0,Fo=!1,wa=-1,Zt=-1/0,Tt="",Ke=[],Ee=[],Xr=!0;const wo=new Q,xo=new Q;let xa=0,Co=60,yn=0;async function Ci(){const e=await no("/solids.bin");if(!e.ok)throw Error("solids.bin "+e.status);const t=await e.arrayBuffer(),o=$r();if(t.byteLength!==o.length*(T/Wr)**2)throw Error("solids.bin belongs to other tiles");vn=new Set(o),ze=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const a=o.map(n=>{const[r,s]=pr(n);return{key:n,column:r,row:s}});ze.postMessage({solids:t,tiles:a},[t]),ze.onmessage=({data:n})=>{if(Fo=!1,Co+=(performance.now()-yn-Co)*.3,!(n.epoch!==ea||n.turn<To)){n.meshes=[];for(const[r,s]of we)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);Ee=[n,...Ee].slice(0,2)}},ze.onerror=()=>{ze=void 0,Ee=[]}}const pn=(e,t)=>{var o,a;return e.geometry===t.geometry&&e.count===t.count&&e.version===((o=t.instanceMatrix)==null?void 0:o.version)&&e.refits===((a=t.clusters)==null?void 0:a.refits)&&e.pose.equals(t.matrixWorld)};function Yr(e){if(e.isInstancedMesh)return e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Ye);const{geometry:t}=e;t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Ye);const{position:o}=t.attributes;return!t.isInstancedBufferGeometry&&o&&(t.boundingBox||o.count<4e3)&&(t.boundingBox||t.computeBoundingBox(),Me.copy(t.boundingBox).expandByScalar(1),Me.isEmpty()||Ye.intersect(Me)),Ye}function Kr(e){var c;const{clusters:t,matrixWorld:o}=e,a=t?t.boxes.length/6:0,n=new Float32Array((a+1)*6);if(Yr(e).applyMatrix4(o),Ye.min.toArray(n,0),Ye.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=o.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let i=0;i<a*6;i++)n[i+6]=t.boxes[i]+r[12+i%3];else for(let i=0;i<a;i++)Me.min.fromArray(t.boxes,i*6),Me.max.fromArray(t.boxes,i*6+3),Me.applyMatrix4(o),Me.min.toArray(n,i*6+6),Me.max.toArray(n,i*6+9);const s={first:Gt,size:a+1,geometry:e.geometry,count:e.count,version:(c=e.instanceMatrix)==null?void 0:c.version,refits:t==null?void 0:t.refits,pose:new V().copy(o),seen:Zt};return Gt+=a+1,we.set(e,s),et.add(e),Ke.push({first:s.first,boxes:n}),a+1}function Qr(){let e=0;for(const t of mt)if(mt.delete(t),we.has(t)||(e+=Kr(t)),e>3e3)break}function Ro(e,t){we.delete(e),Ht+=t.size,et.delete(e),e.veilAt=-1}function Jr(e,t){Zt=t,e.traverse(o=>{if(!o.isMesh||!o.frustumCulled||!o.geometry)return;const a=we.get(o);if(a){if(a.seen=t,pn(a,o)||(Ro(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=t,mt.add(o)});for(const[o,a]of we)a.seen!==t&&Ro(o,a);for(const o of mt)o.veilAsked!==t&&mt.delete(o);Ht>2e4&&Ht>Gt/2&&es()}function es(){for(const[e,t]of we)Ro(e,t);ea++,Gt=Ht=0,Ke=[],Ee=[]}function Ri(e,t,o,a,n){if(!ze)return;const r=n-xa;r>0&&(r<200&&wo.distanceTo(e)<4?xo.lerp(Lo.copy(e).sub(wo).divideScalar(r),.3):xo.set(0,0,0),wo.copy(e),xa=n);const s=[...a].filter(v=>vn.has(v)),c=s.join(),i=c!==Tt;if(i&&Tt&&!Tt.split(",").every(v=>s.includes(v))&&(Ee=[],To++),Fo||e.y>Zr)return;(wa!==o||n-Zt>2e3)&&n-Zt>300&&(wa=o,Jr(t,n)),Qr();const l=Lo.copy(xo).multiplyScalar(Co+40),u=Math.hypot(l.x,l.z);u>6&&l.multiplyScalar(6/u);const d=e.x+l.x,f=e.z+l.z,m=e.y+Math.max(0,l.y)+ga,h=Ee[0];!i&&!Ke.length&&h&&Math.hypot(h.x-d,h.z-f)<.35*un&&h.top>=e.y+Math.max(0,l.y)&&h.top<e.y+3*ga||(Fo=!0,yn=n,ze.postMessage({epoch:ea,turn:To,x:d,top:m,z:f,things:Ke,standing:i?s:void 0},Ke.map(({boxes:v})=>v.buffer)),Tt=c,Ke=[])}const Po=[];function ts(e){var t;go.setFromProjectionMatrix(Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);for(const o of et)o.visible&&(((t=o.intersectsFrustum)==null?void 0:t.call(o,go))??go.intersectsObject(o))&&Po.push(o)}const os=({x:e,top:t,z:o},a)=>Math.hypot(a.x-e,a.z-o)<=un&&a.y<=t;function as(e,t,o){var r,s;const a=Lo.setFromMatrixPosition(t.matrixWorld),n=ze&&Xr&&!((r=e.absent)!=null&&r.call(e))&&Ee.find(c=>os(c,a));if(!n||a.y<ot(a.x,a.z))return o();for(const c of n.meshes){const i=we.get(c);!c.visible||!i||et.has(c)||!pn(i,c)||((s=e.knows)==null?void 0:s.call(e,c))===!1||(c.visible=!1,po.push(c))}et.size&&ts(t),fe.table=n.hidden,fe.camera=t;try{return o()}finally{for(fe.table=null;po.length;)po.pop().visible=!0;for(const c of Po)et.delete(c)&&(c.veilAt=we.get(c).first+1);Po.length=0}}const ba=new WeakSet;let Ma=-1/0;async function ns(e,t,o=4e3){const a=performance.now()+o;for(let n;(n=performance.now())<a&&e.info.programs.includes(t);){if(ba.has(t))return!0;n-Ma>6&&t.isReady()&&(Ma=n,t.getUniforms()&&ba.add(t)),await new Promise(requestAnimationFrame)}return!1}async function vt(e,t,o,a){const n=e.getRenderTarget();e.setRenderTarget(a);try{for(const u of t)e.compile(u,o)}finally{e.setRenderTarget(n)}await Promise.all(t.map(({material:u})=>ns(e,e.properties.get(u).currentProgram)));const r=e.autoClear,s=a?a.scissorTest:e.getScissorTest(),c=a?a.scissor.clone():e.getScissor(new No),i=(u,d,f,m,h)=>{a?(a.scissorTest=u,a.scissor.set(d,f,m,h)):(e.setScissorTest(u),e.setScissor(d,f,m,h))},l=e.getRenderTarget();e.autoClear=!1,i(!0,0,0,0,0),e.setRenderTarget(a);try{for(const u of t)e.render(u,o)}finally{i(s,...c),e.autoClear=r,e.setRenderTarget(l)}await e.getContext().whole()}class rs extends Zn{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const zt=new rs;let Vt=0;function St(){Vt++}const Pi=()=>Vt;zt.addEventListener("childadded",St);zt.addEventListener("childremoved",St);const ss=24;function is(){return xe.value?18:34}const ue=new Q;function cs(e,t,o,a,n){const r=e.matrixWorld.elements,s=e.projectionMatrix.elements,c=1/s[0],i=1/s[5],l=Math.abs(r[9])+Math.abs(r[1])*c+Math.abs(r[5])*i;ue.subVectors(e.position,t);const u=Math.abs(ue.x*r[0]+ue.y*r[1]+ue.z*r[2]),d=Math.abs(ue.x*r[4]+ue.y*r[5]+ue.z*r[6]),f=Math.abs(ue.x*r[8]+ue.y*r[9]+ue.z*r[10]),m=(e.position.y-150)/l-f;return Math.max(o*(u/c+f),a*(d/i+f))<2*(n-2)*m}function ls(){}function us({child:e}){e.updateMatrixWorld(!0),St()}function Ii(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=ls,e.addEventListener("childadded",us),e.addEventListener("childremoved",St)}let w;function za(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?Se:Dt,e.blendDstAlpha=t?Dt:Se}const ka=new Oo,fs=e=>e.sceneSamples?.75:0;function gn(){const e=new Jt(1,1,{depthTexture:new Ia(1,1,Vn),minFilter:ie,magFilter:ie}),t=new ja;t.setAttribute("position",new qa([-1,-1,0,3,-1,0,-1,3,0],3));const o=new Go(t,new eo({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new $t},border:{value:0},cubic:{value:!1},toOld:{value:new V},toNew:{value:new V},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Xn,alphaToCoverage:!0,blending:Ea,blendSrc:Se,blendDst:Dt,blendSrcAlpha:Dt,blendDstAlpha:Se}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,o.userData.vital=!0,{copy:o,target:e,projection:new V,view:new V,stamp:-1/0,lens:new Yn,eye:new Q,orientation:new Ba,previous:new V,current:new V,remaining:0}}async function ji(e,t,o,a){w||(w=gn(),t.add(w.copy)),a!==null&&await vt(e,[w.copy],o,w.target),a!==void 0&&await vt(e,[w.copy],o,a)}function qi(e){w!=null&&w.borrowed&&w.full===e&&(w.version=-1)}function Sa(e,t,o,a,n){const{copy:r,target:s}=w,{uniforms:c}=r.material;try{e.setRenderTarget(a||s);const i=e.getClearAlpha();e.getClearColor(ka),e.setClearColor(0,c.ground.value=fs(e));try{as(e,o,()=>e.render(zt,o))}finally{e.setClearColor(ka,i)}a&&!n&&(e.setRenderTarget(s),c.image.value=a.texture,c.depths.value=a.depthTexture,r.visible=!0,za(r.material,!0),e.render(r,t))}catch(i){throw w.version=-1,i}finally{e.setRenderTarget(a),r.visible=!1,za(r.material,!1),c.image.value=s.texture,c.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function Ei(e,t,o,a,n=null,r=!1,s=490,{width:c,height:i,part:l,renew:u}=e.domElement){var C;w||(w=gn(),t.add(w.copy));const{copy:d,target:f,projection:m,view:h}=w,v=d.material.uniforms,y=!!n&&r,b=n?r?is():0:xe.value?0:ss,k=c+2*b,P=i+2*b,x=n?c:k,S=n?i:P,p=w.full===n&&w.day===xe.value&&w.sky===$e()&&w.version===Vt&&w.border===b&&f.width===x&&f.height===S&&m.equals(o.projectionMatrix)&&a>=w.stamp,z=p&&h.equals(o.matrixWorldInverse),g=b?w.lens:o;if(b&&!z){g.copy(o,!1);const R=g.projectionMatrix.elements;R[0]*=c/k,R[5]*=i/P,R[8]*=c/k,R[9]*=i/P,g.projectionMatrixInverse.copy(g.projectionMatrix).invert(),w.current.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)}const A=r&&o.position.y>=500&&!((C=o.view)!=null&&C.enabled)&&(!!n||!xe.value),M=A&&p&&!z&&w.remaining>0&&a-w.stamp<37&&Math.abs(w.orientation.dot(o.quaternion))>.99999999&&w.eye.distanceTo(o.position)*i*o.projectionMatrix.elements[5]<(n?2*(b-2):40)*(o.position.y-150)&&cs(o,w.eye,c,i,b);v.fresh.value=!M,v.border.value=b,v.cubic.value=y&&xe.value,M?(w.remaining--,v.toOld.value.multiplyMatrices(w.previous,w.current.invert()),v.toNew.value.copy(v.toOld.value).invert()):z&&l&&n&&!b&&a-w.stamp<s?(u(l,o,w.lens,[n,f],c,i,()=>Sa(e,o,w.lens,n,!1)),e.setRenderTarget(n)):(!z||a-w.stamp>=s)&&(w.borrowed=y,w.border=b,f.setSize(x,S),v.inverseSize.value.set(1/k,1/P),w.remaining=A?2:0,w.eye.copy(o.position),w.orientation.copy(o.quaternion),w.previous.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),w.full=n,w.day=xe.value,w.sky=$e(),w.stamp=a,w.version=Vt,m.copy(o.projectionMatrix),h.copy(o.matrixWorldInverse),Sa(e,o,g,n,y)),y&&(e.setRenderTarget(f),v.image.value=n.texture,v.depths.value=n.depthTexture,d.material.uniformsNeedUpdate=!0),zt.visible=!1,d.visible=!0;try{return e.render(t,o),y?f:n}finally{zt.visible=!0,d.visible=!1}}const Bi=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Di=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,wn=19,$i=e=>e===wn?1.42:2.11,xn=3,bn={value:[0,1,0]},co=new Da(1,1);co.deleteAttribute("uv");co.deleteAttribute("normal");const Mn=new eo({uniforms:{season:En,crownRay:bn},depthTest:!1,depthWrite:!1,transparent:!0,side:Ho,blending:Ea,blendSrc:Se,blendDst:Se,blendSrcAlpha:Se,blendDstAlpha:Se,vertexShader:`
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
gl_Position=center.y<-50.||genus==${wn}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function ds(){const e=new $a(co,Mn,1);return e.setColorAt(0,new Oo),e.frustumCulled=!1,e}function Wi(e){const t=new $a(co,Mn,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(xn),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const re=65;let G=jt[0],Xt=2048,Ie=512;const J=new Wa(-1,1,-1,1,1,600);J.layers.set(1);J.up.set(0,0,-1);const Fe=J.clone();Fe.layers.set(xn);const ta=new _a({side:Ho});ta.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const it=e=>new Jt(Xt,Xt,{format:to,type:Ua,minFilter:ie,magFilter:ie,depthBuffer:!1,...e}),zn=new ja;zn.setAttribute("position",new qa([-1,-1,0,3,-1,0,-1,3,0],3));const hs="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function lo(e,t){const o=new Go(zn,new eo({vertexShader:hs,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return o.frustumCulled=!1,o}const kt=new Wt(new Uint16Array(re*re),re,re,to,Ua);kt.minFilter=kt.magFilter=ie;const q={city:{value:null},shade:{value:null},ground:{value:kt},leap:{value:new Q},level:{value:0},base:{value:0},metre:{value:1/G},ray:{value:ae.sunRay.value},power:{value:new Q},air:{value:new Q}},oa=lo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:q.shade,leap:q.leap}),aa=lo(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(re-1)/re}+${.5/re},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${Bn}.,floorY+1.2);
float own=roof(at);
if(level>${qt-1.5}){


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
}`,q),kn=e=>lo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:q.shade,metre:q.metre}),na=kn("min"),ra=kn("max"),Le=new Kn,sa=lo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:q.shade}),Sn=ds();let L,An,Ln,It=!0,Io=0,jo,U=0,Z=0,j,qo=-1,Oe,ut;function Tn(e){e&&j&&(e.max.x<j.x||e.min.x>j.x+j.size||e.max.z<j.z||e.min.z>j.z+j.size)||(It=!0,Io=performance.now(),jo??(jo=Io))}const ms=5e3;let Yt=1/0;function vs(){Yt=1/0;const{city:e,shades:t,houses:o,shown:a,glow:n}=L;for(const r of[e,...t,n[1]])r.dispose();if(!Je.cityFrame.value.w)for(const r of[o,a,n[0]])r.dispose()}function Fn(e){Uo()&&(Xt=1024,Ie=256);const t=()=>new Jt(Ie*Et,Ie*qt/Et,{depthBuffer:!1,minFilter:ie,magFilter:ie});L={city:it({depthBuffer:!0,minFilter:ca,magFilter:ca}),shades:[it(),it()],houses:it(),shown:it({format:Na}),glow:[t(),t()]},An=vt(e,[oa,na,ra],Le,L.shades[0]).then(()=>vt(e,[aa],Le,L.glow[0])).then(()=>vt(e,[sa,Sn],Le,L.shown)).then(()=>{Ln=!0,Yt=performance.now()})}function _i(e){return L||Fn(e),{linked:An,camera:Le,casters:{material:ta,camera:J,target:L.city},draws:[[oa,L.houses],[na,L.houses],[ra,L.houses],[aa,L.glow[0]],[sa,L.shown],[Sn,L.shown]]}}let ye,te,Qe;const bo=(e,t)=>e.every((o,a)=>o===t[a]);function Ui(e,t=2500){return te==null||te(),ye=e,new Promise(o=>{const a=setTimeout(()=>te==null?void 0:te(),t);te=()=>{clearTimeout(a),ye=te=void 0,o()}})}const ys=()=>Qe&&ae.dayMix.value===1&&bo(Qe.ray,ae.sunRay.value)&&bo(Qe.sun,ae.sunLight.value)&&bo(Qe.air,ae.skyLight.value),tt=4;function ps(e,t=G){const o=e%tt,a=Math.floor(e/tt),n=t/tt,r=o*n-t/2,s=t/2-a*n;return{column:o,row:a,left:r,right:r+n,bottom:s,top:s-n}}function gs(e,t){const o=Math.floor(ot(e,t)/5)*5-5;j={x:e-G/2,z:t-G/2,size:G,base:Math.max(-4,Math.min(o,0))};for(let a=0,n=0;a<re;a++)for(let r=0;r<re;r++,n++)kt.image.data[n]=Qn.toHalfFloat(ot(j.x+r*G/(re-1),j.z+a*G/(re-1)));kt.needsUpdate=!0,J.position.set(e,400,t),J.lookAt(e,0,t),J.updateMatrixWorld(),q.metre.value=1/G}function ws(e,t,o){const{column:a,row:n,left:r,right:s,bottom:c,top:i}=ps(o),l=Xt/tt;Object.assign(J,{left:r,right:s,bottom:c,top:i}),J.updateProjectionMatrix();const{overrideMaterial:u,background:d}=t,f=e.getClearColor(new Oo),m=e.getClearAlpha();t.overrideMaterial=ta,t.background=null,e.setClearColor(0,1),L.city.viewport.set(a*l,n*l,l,l),L.city.scissor.copy(L.city.viewport),L.city.scissorTest=!0,e.setRenderTarget(L.city);try{e.render(t,J)}finally{e.setClearColor(f,m),Object.assign(t,{overrideMaterial:u,background:d})}}function xs(e){for(const[t,o,a]of[[na,L.city,L.shades[0]],[ra,L.shades[0],L.houses]]){const n=q.shade.value;q.shade.value=o.texture,e.setRenderTarget(a),e.render(t,Le),q.shade.value=n}}function bs(){qo=ye?-1:$e(),Qe=ye;const e=ye??{ray:ae.sunRay.value,sun:ae.sunLight.value,air:ae.skyLight.value};q.ray.value=[...e.ray],q.city.value=L.houses.texture,q.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),q.air.value.set(...e.air).multiplyScalar(.34),q.base.value=j.base}function Ms(e){const[t,o,a]=q.ray.value,n=Math.max(.001,Math.hypot(t,a)),r=Math.max(.02,o)/n,s=j.size/jt[0],c=Math.min(11,Math.ceil(Math.log2(90/r/s)));let i=Z?q.shade.value:L.houses.texture;const[l,u]=L.shades;for(const d=Math.min(c,Z+2);Z<d;Z++){const f=Z,m=c-1-f&1?l:u,h=s*2**f;q.shade.value=i,q.leap.value.set(t/n*h/j.size,a/n*h/j.size,h*r),e.setRenderTarget(m),e.render(oa,Le),i=m.texture}return q.shade.value=i,Z<c?!1:(Z=0,!0)}function zs(e,t){const{autoClear:o}=e,{background:a}=t,{size:n}=j;Object.assign(Fe,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Fe.position.copy(J.position),Fe.quaternion.copy(J.quaternion),Fe.updateMatrixWorld(),Fe.updateProjectionMatrix(),bn.value=q.ray.value,e.setRenderTarget(L.shown),e.render(sa,Le),e.autoClear=!1,t.background=null;try{e.render(t,Fe)}finally{e.autoClear=o,t.background=a}}function Eo(e){const t=[900,2e3];let o=jt.indexOf(G);for(;o<t.length&&e>t[o]*1.1;)o++;for(;o&&e<t[o-1]*.9;)o--;return jt[o]}function Aa(e,t,o){const a=e-t,n=Math.abs(a)<1.5*o?.75*a:0;return Math.round((e+n)/o*4)*o/4}let Bo=!1;function Ni(e,t,o,a,n,r,s,c=0){U?Yt=performance.now():performance.now()-Yt>ms&&vs(),s?{x:o,z:a,range:n}=s:Bo&&Math.max(Math.abs(o-Oe),Math.abs(a-ut))>G/8&&(U=Z=0),Bo=!!s,U&&Eo(n)!==G&&(U=Z=0);for(let i=0;i<3;i++)if(Ss(e,t,o,a,n,r,c),!U||!Je.cityFrame.value.w||Je.cityFrame.value.w===1/G)return}function ks(e,t,o){const a=o/2/T,n=e/T,r=t/T;return fa(n-a,r-a)&&fa(n+a,r+a)}function Ss(e,t,o,a,n,r,s){if(!ae.dayMix.value&&!ye||!U&&!ks(o,a,Eo(n))||(L||Fn(e),!Ln)||Bo&&U===2+qt)return;const c=e.getRenderTarget();if(!U){const i=Eo(n),l=i/16,u=Oe===void 0||i!==G||Math.max(Math.abs(o-Oe),Math.abs(a-ut))>l,d=performance.now(),f=It&&s&&d-(jo??(jo=d))<s,m=!f&&d-Io>(j?400:0);if(!j&&f||r&&j&&i===G)return;if(It&&m||u)u&&(Oe=Aa(o,Oe,l),ut=Aa(a,ut,l),G=i),It=!1,jo=void 0,U=1;else if(ye?Qe!==ye:qo!==$e()){if(!ye&&ys())return void(qo=$e());U=2}else return void(te==null?void 0:te())}if(U===1)Z||gs(Oe,ut),ws(e,t,Z),++Z===tt*tt&&(Z=0,xs(e),U=2);else if(U===2)Z||bs(),Ms(e)&&(U=3);else{const i=U-3,l=L.glow[1];q.level.value=i;const u=i%Et,d=Math.floor(i/Et);l.viewport.set(u*Ie,d*Ie,Ie,Ie),e.setRenderTarget(l);const f=e.autoClear;e.autoClear=!1,e.render(aa,Le),e.autoClear=f,++U===3+qt&&(U=0,L.glow.reverse(),Je.cityGlow.value=l.texture,zs(e,t),Je.cityShade.value=L.shown.texture,Je.cityFrame.value.set(j.x,j.z,j.base,1/j.size),St())}e.setRenderTarget(c)}const As=3,Ls=3,Be=As*Ls,Kt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Be*4)},castBody:{value:new Float32Array(Be*4)},castRoof:{value:new Float32Array(Be*4)}},Ts=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Be}],castBody[${Be}],castRoof[${Be}];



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
}`;function Oi(){Kt.castCount.value=0,Kt.castTop.value=-1e4}const La=3.27;function Gi({x:e,z:t,yaw:o,level:a,slope:n,hinges:r,layout:s,strength:c}){if(c<=0)return;const{castCount:i,castTop:l,castPose:u,castBody:d,castRoof:f}=Kt,m=s.length/2,h=Math.tan(n),v=s.rail;l.value=Math.max(l.value,a+La+m*Math.abs(h));const y=v?[-m,v.front.pivot,v.rear.pivot,m]:[-m,m];for(let b=1;b<y.length&&i.value<Be;b++){const k=(y[b-1]+y[b])/2,P=(y[b]-y[b-1])/2,x=ar(v,k),S=x&&(r==null?void 0:r[x.lane])||0,p=(x==null?void 0:x.pivot)??0,z=Math.sin(S)*(k-p),g=Math.cos(S)*(k-p)+p,A=Math.cos(o),M=Math.sin(o),C=4*i.value++;u.value.set([e+A*z+M*g,t-M*z+A*g,Math.cos(o+S),Math.sin(o+S)],C),d.value.set([s.width/2,P,a-g*h,h],C),f.value.set([La,Math.hypot(s.width/2,P),c,0],C)}}const I=new Wa(-1,1,1,-1,.5,2400),Do=new Q,Cn=new Ba;I.layers.set(1);let Ta;function Fs(){if(Ta===$e())return;Ta=$e();const[e,t,o]=ae.sunRay.value;Do.set(e,Math.max(t,.05),o).normalize(),I.position.copy(Do),I.lookAt(0,0,0),Cn.copy(I.quaternion).invert(),De=!0}const ia=new _a({side:Ho,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ce={sunScroll:{value:new $t},sunDepth:{value:null},sunMatrix:{value:new V},sunParams:{value:new Q(0,0,0)},sunSoft:{value:new $t},...Kt},Hi=`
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
${Ts}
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
`;function Cs(e,t,o,a,n){const r=e>0?8-e:0,s=t>0?8-t:0;e&&Fa(r,0,Math.abs(e),8,o,a,n),t&&Fa(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),o,a,n)}function Fa(e,t,o,a,n,r,s){for(let c=t;c<t+a;){const i=c+r&7,l=Math.min(8-i,t+a-c);for(let u=e;u<e+o;){const d=u+n&7,f=Math.min(8-d,e+o-u);s(u,c,d,i,f,l),u+=f}c+=l}}let Ft,Ct,Ca,$o=850,Rn=!1;function Pn(){const e=Uo()?1024:2048,t=new Ia(e,e,Jn);return t.wrapS=t.wrapT=ko,t.compareFunction=er,t.magFilter=t.minFilter=ie,new Jt(e,e,{format:to,depthTexture:t})}const Zi=()=>({material:ia,camera:I,target:O??Pn()});let O,De=!0,Wo,_o,Re,In=-1/0;const ke=new Q,Vi=e=>e===ia?Rs(!0):Tn();function Rs(e=!1,t){e||Tn(t),De=!0}function Xi(e,t,o,a,n,r=!1,s=0){const c=Ce.sunParams.value,i=Dn(),l=xe.value&&ae.sunLight.value[0]>0;if(c.z=l?1-Oa.smoothstep(n,i?850:1900,i?1550:3e3):0,!c.z)return;Fs();const u=Rn&&n<$o;if(r&&O&&Re&&!u&&!De)return;O||(O=Pn(),O.width===1024&&($o=1300),c.x=1/O.width);const d=n<86||Re===160&&n<116,f=n>440||Re===1024&&n>=300,m=!i&&O.width>=2048&&n>(Re===2048?620:760),h=d?160:m?2048:f?1024:448,v=h/8;ke.set(o,18,a).applyQuaternion(Cn);const y=Math.round(ke.x/v)*v,b=Math.round(ke.y/v)*v;(!De||performance.now()-In<Math.max(s,150))&&!u&&Wo===y&&_o===b&&Re===h||Ps(e,t,y,b,h,n)}function Ps(e,t,o,a,n,r){const s=Ce.sunParams.value,c=n/8,i=(o-Wo)/c,l=(a-_o)/c,u=!De&&n===Re&&n>=1024&&Math.abs(o-Ft)<=n&&Math.abs(a-Ct)<=n&&r>=$o&&Math.abs(ke.z-Ca)<400&&Math.abs(i)+Math.abs(l)===1;u||(Ft=o,Ct=a,Ca=ke.z,I.far=n>1024?6400:2400,ke.set(o,a,ke.z).applyQuaternion(I.quaternion),I.position.copy(ke).addScaledVector(Do,I.far/2),I.updateMatrixWorld());const d=(o-Ft)/c&7,f=(a-Ct)/c&7,m=o-Ft-n/2,h=a-Ct-n/2,v=O.width/8;function y(S,p,z,g){I.left=m+S*c,I.bottom=h+p*c,I.right=I.left+z*c,I.top=I.bottom+g*c,I.updateProjectionMatrix()}function b(S,p,z,g,A,M){y(S,p,A,M),O.viewport.set(z*v,g*v,A*v,M*v),O.scissor.copy(O.viewport),O.scissorTest=u,e.setRenderTarget(O),e.render(t,I)}De=!1,In=performance.now();const k=e.getRenderTarget(),P=t.overrideMaterial,x=t.background;try{t.background=null,t.overrideMaterial=ia,u?Cs(i,l,d,f,b):b(0,0,0,0,8,8),y(0,0,8,8),Ce.sunScroll.value.set(d/8,f/8),s.y=n/O.width*1.35,n>448||$n("soft")?Ce.sunSoft.value.set(0,0):Ce.sunSoft.value.set(.42/n,16/(I.far-I.near)),Ce.sunMatrix.value.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Rn=u,Wo=o,_o=a,Re=n,Ce.sunDepth.value=O.depthTexture}catch(S){throw De=!0,S}finally{e.setRenderTarget(k),t.overrideMaterial=P,t.background=x}}const jn={value:new No},At=[.905,-.426,5.2];let X=At,oe=At,ee=At[2],Mo;function qn(){jn.value.set(oe[0],oe[1],(.003+.00512*ee)/.0296,Math.sqrt(ee/At[2]))}qn();function Yi({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){X=At;return}const o=e*Math.PI/180;X=[...Number.isFinite(e)&&t>0?[-Math.sin(o),Math.cos(o)]:oe.slice(0,2),Math.min(18,Math.max(0,t))]}function Is(e){const t=Mo===void 0?1/0:Math.min(.1,Math.max(0,e-Mo));if(Mo=e,oe===X&&ee===X[2])return!1;const o=oe[0]*X[0]+oe[1]*X[1]<.985,a=o?0:X[2];return ee+=Math.min(Math.abs(a-ee),1.6*t)*Math.sign(a-ee),t===1/0&&(ee=X[2]),(!o||!ee||t===1/0)&&(o?oe=X:ee===X[2]&&(X=oe=[oe[0],oe[1],ee])),qn(),oe===X&&ee===X[2]}const js=`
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
${Wn}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,zo=4,Ge={seaIce:On,seaWind:jn,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:zo},()=>new No)},bends:{value:new Float32Array(zo)},speeds:{value:new Float32Array(zo)},boatCount:{value:0}};function Ki(e,t,o){Is(Gn.value)&&Hn();let a=0;for(const n of e){if(n.mode!=="ferry"||Math.hypot(t-n.x,o-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(Ge.ferries.value[a].set(n.x,n.z,-Math.sin(r),Math.cos(r)),Ge.bends.value[a]=n.bend||0,Ge.speeds.value[a]=Oa.smoothstep(n.speed||0,.35,5.6),++a===Ge.ferries.value.length)break}Ge.boatCount.value=a}const qs=`
uniform vec3 skyFire;
${_n}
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
`;async function Es(){try{return await Xa(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await no("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Qi(e){const t=new Wt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=ko,t.generateMipmaps=!0,t.anisotropy=Uo()?1:2,t.magFilter=ie,t.minFilter=tr,t.needsUpdate=!0,Ge.waveField.value=t,Es().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=nr(new Wt(o,256,256,to));n.wrapS=n.wrapT=ko,n.generateMipmaps=!0,n.magFilter=ie,n.minFilter=or,n.needsUpdate=!0;const r=new Go(new Da(2,2),new eo({depthWrite:!1,uniforms:{daylight:xe,grain:{value:n},...Nn},vertexShader:`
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
      ${js}
      ${qs}
      ${Un}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,e.add(r),n}const Rt=192,Qt=new Wt(new Uint8Array(Rt*Rt*4),Rt,Rt,Na);Qt.minFilter=Qt.magFilter=ie;Qt.needsUpdate=!0;const Ji={lampField:{value:Qt},lampCorner:{value:new $t(1e6,1e6)}},ec={points:null,count:0},tc={walls:new Map,doors:new Map,stale:!1},oc=`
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
`;function Bs({crop:e,yaw:t,pitchX:o,pitchZ:a,canopies:n,groups:r,lanes:s,apron:c}){const{x:i,z:l,pixelsWide:u,pixelsHigh:d,metresPerPixel:f}=e,m=u*f,h=d*f,v=nt(i,l);if(nt(i+m,l+h)!==v)throw Error("Invalid market crop or multiple tiles");if(!c.patches.length||nt(c.x,c.z)!==v||c.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const y=[],b=Math.cos(t),k=Math.sin(t);for(const[p,z,g,A="south"]of r){const M=g.split("/");if(A!=="north"&&A!=="south")throw Error("Invalid stall facing");M.forEach((C,R)=>{for(let F=0;F<C.length;F++){const E=C[F];if(E===" ")continue;const H=n[E];if(!H||!["produce","textiles"].includes(H.goods))throw Error("Unknown stall design "+E);const Te=(F-(C.length-1)*.5)*o,_e=(R-(M.length-1)*.5)*a,Ue=i+p*f+Te*b+_e*k,_=l+z*f+_e*b-Te*k;if(!(Ue>=i&&Ue<i+m&&_>=l&&_<l+h))throw Error("Stall outside market crop");const le=R===0&&(M.length>1||A==="north")?-1:1;y.push({x:Ue,z:_,canopy:H,yaw:t,front:le,heading:t+(le<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const p of s){const[z,g,A,M]=p;if(p.length!==6||!p.every(Number.isFinite)||z===A&&g===M)throw Error("Invalid market lane");if(nt(z,g)!==v||nt(A,M)!==v)throw Error("Market lane outside tile")}function P(p,z,g,A,M){const C=M+Math.abs(g),R=M+Math.abs(A);if(p+C<=i||z+R<=l||p-C>=i+m||z-R>=l+h)return!1;const F=M*(Math.abs(g)+Math.abs(A));for(const E of y){const H=E.x-p,Te=E.z-z;if(Math.abs(H)<C&&Math.abs(Te)<R&&(!F||Math.abs(H*A-Te*g)<F))return!0}return!1}function x(p,z,g=1.92){return P(p,z,0,0,g)}function S({x:p,z,dx:g,dz:A,offset:M,length:C}){const R=g*C/2,F=A*C/2;return P(p+A*M+R,z-g*M+F,R,F,2.4)}return{tile:v,frame:{x:i,z:l,width:m,depth:h},apron:c,yaw:t,stalls:y,lanes:s,obstructed:x,crossesStalls:S}}const Ds={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},ac=Bs(Ds);export{Ts as $,oi as A,di as B,qs as C,Di as D,jn as E,Xa as F,vt as G,hr as H,mr as I,yr as J,vr as K,Pr as L,mi as M,vi as N,Rs as O,Mi as P,yi as Q,pr as R,xi as S,hi as T,qr as U,Ti as V,Tn as W,zt as X,bi as Y,la as Z,Kt as _,Ui as a,Qi as a$,Pi as a0,ec as a1,tc as a2,fi as a3,Ya as a4,Ds as a5,Gs as a6,Hs as a7,Ge as a8,Vo as a9,Ka as aA,Ae as aB,Qs as aC,br as aD,Js as aE,zi as aF,en as aG,Or as aH,fe as aI,W as aJ,ki as aK,wi as aL,gi as aM,Bi as aN,Wi as aO,de as aP,ce as aQ,ei as aR,Br as aS,Mr as aT,$i as aU,St as aV,fa as aW,pi as aX,Ii as aY,Vi as aZ,Vs as a_,Yi as aa,Si as ab,ti as ac,Za as ad,pt as ae,Er as af,Xs as ag,Ys as ah,Ks as ai,nt as aj,Ne as ak,N as al,Ai as am,Li as an,ji as ao,Ei as ap,is as aq,qi as ar,as,Ns as at,zo as au,Oi as av,Gi as aw,Os as ax,wr as ay,wn as az,js as b,jr as b0,Ri as b1,Xi as b2,Ni as b3,Ki as b4,Ci as b5,_i as c,Hi as d,Ce as e,oc as f,no as g,ot as h,so as i,ao as j,ac as k,Ji as l,Fi as m,ii as n,B as o,ns as p,si as q,Zs as r,Zi as s,T as t,li as u,ci as v,ui as w,ni as x,ri as y,ai as z};
