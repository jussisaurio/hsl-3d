import{b as gt,I as Bt,i as qn,s as tt,Q as je,o as Bo,e as Jt,R as En,T as qe,V as Ee,W as Dn,X as Wn,Y as Bn,n as $n,Z as _n,j as Un,$ as Nn,w as On,J as Gn}from"./three-CgSrvEv9.js";import{a as Fa,M as O,cE as De,g as X,V as $o,C as _o,co as Hn,b as Je,K as nt,ai as Ca,am as Zn,aa as Ra,an as Pa,ac as Uo,a8 as to,z as zt,Z as We,aT as Ia,aN as Vn,a9 as Be,cz as ja,au as Xn,b0 as qa,D as No,cm as Ea,ap as Da,cF as Wa,az as $e,bc as eo,H as Ba,cC as Yn,cR as Kn,ax as $a,T as ra,cf as _a,aF as Qn,I as zo,a0 as Jn,L as tr,cS as er}from"./core-DWkOksyo.js";import $t from"/hsl-3d/assets/data-5081ec7ad15055e9611ed54d.js";import{h as or}from"./coach-_CHf2vE4.js";const ar=14,nr=9327,rr=4742,sr=1216,ir=16,lr=2,cr={west:-4,east:4,north:-3,south:4},ur={west:-23,east:17,north:-22,south:10},Oo={zoom:ar,originX:nr,originZ:rr,tileSize:sr,terrainStep:ir,roofStep:lr,bundledBounds:cr,bounds:ur},{zoom:ye,originX:rt,originZ:ct,tileSize:L,terrainStep:E,roofStep:Es}=Oo,Ua=Object.freeze(Oo.bundledBounds),Ds=L/2,$=Object.freeze(Oo.bounds),Ot=Object.freeze([$.west*L,$.east*L,$.north*L,$.south*L]),pe=2**ye,oo=pe/2,fr=t=>(t/360*pe+oo-rt)*L,dr=t=>(oo*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-ct)*L,hr=t=>Math.atan(Math.sinh(Math.PI*(1-(ct+t/L)/oo)))*180/Math.PI,vr=t=>(t/L+rt-oo)*360/pe;function Ws(t,e){return[fr(e),dr(t)]}function Bs(t,e){return[hr(e),vr(t)]}function ao(t,e){return rt+t+"-"+(ct+e)}function ne(t,e){return ao(Math.floor(t/L),Math.floor(e/L))}const $s=ao(0,0);function mr(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const o=Number(e[1]),a=Number(e[2]);if(o>=pe||a>=pe)throw new RangeError("Tile outside grid "+t);return[o-rt,a-ct]}const Na="/detail-index.pack";function yr(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic)\//.test(t)}function pr(t,e,o=Na){let a;return function(){return a??(a=e(o).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(t,s)}).catch(r=>{throw a=void 0,r}))}}var Ta;const fe=((Ta=$t)==null?void 0:Ta[Na])&&pr($t,no);function _s(){fe==null||fe().catch(()=>{})}function Oa(t){return!$t||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+($t[t]??t.slice(1))}let Ga=!0;queueMicrotask(()=>{Ga=!1});async function no(t,e){var n,r;Ga&&await Promise.resolve(),fe&&!$t[t]&&yr(t)&&((n=e==null?void 0:e.signal)==null||n.throwIfAborted(),await fe(),(r=e==null?void 0:e.signal)==null||r.throwIfAborted());const o=Oa(t),a=await globalThis.fetch(o,e);return!$t||!a.ok||o===t||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}function sa(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const gr=3e4;async function Ha(t,e,o=[],a){a==null||a.throwIfAborted();const n=t();let r,s;try{return await new Promise((i,l)=>{a&&(s=()=>l(a.reason),a.addEventListener("abort",s,{once:!0}),a.throwIfAborted()),n.onmessage=({data:c})=>i(c),sa(n,l),r=setTimeout(()=>l(Error("Worker job timed out")),gr),e instanceof Promise?e.then(c=>{n.onmessage&&!(a!=null&&a.aborted)&&n.postMessage(c,o)}).catch(l):e!==void 0&&n.postMessage(e,o)})}finally{s&&a.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,sa(n,null),n.terminate()}}function wr(t){const e=globalThis.__hslBoot,o=Oa(t),a=e==null?void 0:e.get(o);return a&&e.delete(o),a}async function xr(t){const e=await wr(t);if(e)return e;const o=await no(t);if(!o.ok)throw Error(t+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Go(t,e,o,a=o){if(![t,e,o,a].every(Number.isFinite)||o<=0||a<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:o,height:a,u:n=>(n-t)/o,v:n=>(n-e)/a,x:n=>t+n*o,z:n=>e+n*a})}const Za=Go(Ot[0],Ot[2],Ot[1]-Ot[0],Ot[3]-Ot[2]),Us=Go(-3600,-7800,12e3),Ns=Go(-2150,-1800,5200);function Ho(t,e=ye){const o=2**(ye-e);return{size:L*o,scale:o,west:Math.floor((rt+t.west/L)/o),north:Math.floor((ct+t.north/L)/o),east:Math.ceil((rt+t.x(1)/L)/o),south:Math.ceil((ct+t.z(1)/L)/o)}}function Os(t){const e=Ho(t),o=[];for(let a=e.north;a<e.south;a++)for(let n=e.west;n<e.east;n++){const r=n-rt,s=a-ct;o.push({key:ao(r,s),u:t.u(r*L),v:t.v(s*L),width:L/t.width,height:L/t.height})}return o}const _e=11,Gs=1024,qt=Ho(Za,_e),Hs=qt.size,kt=qt.scale,Zs={west:(qt.west*kt-rt)*L,east:(qt.east*kt-rt)*L,north:(qt.north*kt-ct)*L},br=Ho(Za,_e-1);function Vs(t,e,o){const a=t===_e?qt:t===_e-1?br:null;return!!a&&e>=a.west&&e<a.east&&o>=a.north&&o<a.south}function Va(){const{west:t,north:e,east:o,south:a}=qt,n=[];for(let r=t;r<o;r++)for(let s=e;s<a;s++){const i=r*kt-rt,l=s*kt-ct;n.push({key:r+"-"+s,dx:i,dz:l})}return n}const Mr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Mr,path:2,rail:3,transit:2});const Pe=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Xs=30,Ys=7.5,Ks=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Qs="Street strips",Js=6,Xa=65536,zr=1e3;new Set(Object.values(Pe));const ti=t=>Math.floor(t/Xa),ei=t=>t%Xa/zr;Pe.railway+"",Pe.terminal+"",Pe.kerb+"";const D=L/E,re=D+1;function oi(t,e,o,a=new Float32Array(re*re)){for(let n=0;n<re;n++)for(let r=0;r<re;r++)a[n*re+r]=o(t*L+E*r,e*L+E*n);return a}function ia(t,e,o,a,n){return t+(e-t)*a+(o-t)*n}function ai(t,e,o){const a=Math.floor(e/E)*E,n=Math.floor(o/E)*E,r=(e-a)/E,s=(o-n)/E,i=t(a+E,n),l=t(a,n+E);return r+s<=1?ia(t(a,n),i,l,r,s):ia(t(a+E,n+E),l,i,1-r,1-s)}const et=($.east-$.west)*D+1,ge=($.south-$.north)*D+1;function co(t){const e=new Int8Array(t),o=new Int16Array(ge*et);let a=0;for(let r=0;r<ge;r++){let s=0,i=0;for(let l=r*et;l<(r+1)*et;l++){const c=r?o[l-et]:0;let u=e[a++];u===-128&&(u=e[a++]&255|e[a++]<<8),s=o[l]=s+c-i+u,i=c}}if(a!==e.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of Va())n.set(r+","+s,Ja(o,r,s));return{heights:o,regions:n}}const Ya=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,Ka=12,Qa=D*kt/4;function Ja(t,e,o,a){const n=Qa+1,r=new Float32Array(n*n);if(!t&&!a)return r.fill(-2);const s=(e-$.west)*D,i=(o-$.north)*D,l=new Int16Array(n+1);l.fill(32767);for(let c=-1;c<n;c++){const u=i+c*4,f=Math.max(u,0),d=Math.min(ge-1,u+4);let m=32767;for(let v=-1;v<n;v++){const h=s+v*4,y=Math.max(h,0),M=Math.min(et-1,h+4);let A=32767;for(let g=f;g<=d;g++){if(a){for(let p=y;p<=M;p++)A=Math.min(A,Zo(a,p,g));continue}const S=g*et+M;for(let p=g*et+y;p<=S;p++)A=Math.min(A,t[p])}const C=Math.min(l[v+1],A);l[v+1]=A,v>=0&&c>=0&&(r[c*n+v]=Math.min(C,m)*.1-(Ya(e*D+v*4,o*D+c*4)?Ka:2)),m=C}}return r}const kr=Math.ceil(et/8);function Zo(t,e,o){const a=(o>>3)*kr+(e>>3),n=t.address[a];if(!n)return t.base[a];const r=(o&7)*8+(e&7);return n>0?t.base[a]+t.bytes[(n-1)*64+r]:t.full[(-n-1)*64+r]}const Zt=4,V=Zt*D+4,j=V*2+1;(-$.north*D-V)*et+-$.west*D-V;const le=2,Pt=(Zt-le)*D,Vt=j-Pt,Sr=[[Pt,Pt,Vt,Vt]],Ar=[[0,0,j,Pt],[0,Pt,Pt,Vt],[Vt,Pt,j,Vt],[0,Vt,j,j]];function tn(t,e,o=new Int16Array(j*j)){const a=new Int8Array(t);let n=0;for(const[r,s,i,l]of e)for(let c=s;c<l;c++){let u=0,f=0;for(let d=c*j+r,m=c*j+i;d<m;d++){const v=c>s?o[d-j]:0;let h=a[n++];h===-128&&(h=a[n++]&255|a[n++]<<8),u=o[d]=h+u+v-f,f=v}}if(n!==a.length)throw Error("Invalid centre grid");return o}function Lr(t){const e=new Map,o=Qa+1,a=new Float32Array(o*o).fill(-2);for(const{dx:n,dz:r}of Va()){if(n>=Zt||n+kt<=-Zt||r>=Zt||r+kt<=-Zt){e.set(n+","+r,a);continue}const s=a.slice();e.set(n+","+r,s);for(let i=0;i<o;i++){const l=r*D+i*4;if(!(Math.abs(l)>V-4))for(let c=0;c<o;c++){const u=n*D+c*4;if(Math.abs(u)>V-4)continue;let f=32767;for(let d=-4;d<=4;d++){const m=(V+l+d)*j+V+u;for(let v=m-4;v<=m+4;v++)f=Math.min(f,t[v])}s[i*o+c]=f*.1-(Ya(u,l)?Ka:2)}}}return e}const we=8,wt=new Map,Ue=(t,e)=>(t+32768)*65536+e+32768;let en=0;const ni=()=>en;function ri(t,e){const o=[],a=new Map;for(const s of t)if(s!=null&&s.treads)for(let i=0;i<s.treads.length;i+=2)for(let l=s.treads[i];l<s.treads[i+1];l+=3){const[c,u,f]=[0,1,2].map(z=>{const x=3*s.index[l+z];return s.xyz.subarray(x,x+3)});if([c,u,f].every(([z,x,T])=>x<Math.max(0,e(z,T))))continue;const d=u[0]-c[0],m=u[2]-c[2],v=f[0]-c[0],h=f[2]-c[2],y=Math.abs(d*h-m*v),M=u[1]-c[1],A=f[1]-c[1],C=Math.hypot(M*h-m*A,y,d*A-M*v);if(y<1e-4||y<.5*C)continue;const g=o.length/9;o.push(...c,...u,...f);const[S,p,k,b]=[Math.min(c[0],u[0],f[0]),Math.max(c[0],u[0],f[0]),Math.min(c[2],u[2],f[2]),Math.max(c[2],u[2],f[2])].map(z=>Math.floor(z/we));for(let z=S;z<=p;z++)for(let x=k;x<=b;x++){const T=a.get(Ue(z,x));T?T.push(g):a.set(Ue(z,x),[g])}}const n=Float64Array.from(a.keys()),r=new Uint32Array(n.length+1);return[...a.values()].forEach((s,i)=>{r[i+1]=r[i]+s.length}),{xyz:Float32Array.from(o),keys:n,starts:r,list:Uint32Array.from([...a.values()].flat())}}const uo=new Map;function si(t,e){var a;const o=uo.get(t);if(o)for(const n of o.keys){const r=(a=wt.get(n))==null?void 0:a.filter(s=>s.floor!==o);r!=null&&r.length?wt.set(n,r):wt.delete(n)}uo.delete(t),e&&(uo.set(t,e),e.keys.forEach((n,r)=>{const s={floor:e,from:e.starts[r],to:e.starts[r+1]},i=wt.get(n);i?i.push(s):wt.set(n,[s])})),en++}const Tr=(t,e)=>wt.has(Ue(Math.floor(t/we),Math.floor(e/we)));function on(t,e,o){const a=wt.size&&wt.get(Ue(Math.floor(t/we),Math.floor(e/we)));if(!a)return o;let n=o;for(const{floor:{xyz:r,list:s},from:i,to:l}of a)for(let c=i;c<l;c++){const u=9*s[c],f=r[u],d=r[u+2],m=r[u+3]-f,v=r[u+5]-d,h=r[u+6]-f,y=r[u+8]-d,M=t-f,A=e-d,C=m*y-v*h,g=(M*y-A*h)/C,S=(m*A-v*M)/C;if(g<-1e-6||S<-1e-6||g+S>1.000001)continue;const p=r[u+1]+g*(r[u+4]-r[u+1])+S*(r[u+7]-r[u+1]);p>n&&(n=p)}return n}let Xt;async function Fr(t){if(typeof Worker>"u")return co(t);try{return await Ha(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DtDsMp3-.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?co(t):co(await Vo())}}let at,mt,Cr,Et=et,de=ge,xe=-$.west*D,ro=-$.north*D;async function Vo(t="/terrain.bin"){return xr(t)}let Z=!1,be=!1,Ie,fo,Le=0;async function Ne(t){const e=await Vo(t);t==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),t==="/centre.bin"?(at=tn(e,Sr),Z=be=!0):({heights:at,blocks:mt,regions:Xt}=await Fr(e),Z=be=!1),Et=Z?j:et,de=Z?j:ge,xe=Z?V:-$.west*D,ro=Z?V:-$.north*D}async function an(){const t=await Vo("/surround.bin");tn(t,Ar,at),Xt=void 0,be=!1,performance.mark("hsl-surround")}async function Rr(){await Ir(),be&&(Ie??(Ie=an().catch(async()=>{try{await Ne()}finally{Ie=void 0}})),await Ie)}function la(t,e,o=!1){return be?(!Ie&&performance.now()>=Le&&Rr().catch(()=>{Le=performance.now()+5e3}),t>=-le&&t<le&&e>=-le&&e<le):!Z||t>=-4&&t<4&&e>=-4&&e<4?!0:(!o&&!fo&&performance.now()>=Le&&(fo=Ne().catch(a=>{fo=null,Le=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function ii(){return Z}async function Pr(){var t,e;if((t=$t)!=null&&t["/centre.bin"])try{await Ne("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await an();return}catch(o){console.warn("Loading full terrain",o)}return Ne()}function Ir(){return Cr??(Cr=Pr().catch(t=>{console.warn("Terrain unavailable",t)}))}function dt(t,e){return(mt?Zo(mt,t,e):at[e*Et+t])*.1}function oe(t,e){if(!at&&!mt)return 0;const o=t/E,a=e/E,n=Math.floor(o),r=Math.floor(a),s=o-n,i=a-r,l=n+xe,c=r+ro;if(Z&&(l<0||c<0||l>=Et||c>=de))return 0;const u=Math.max(0,Math.min(Et-1,l)),f=Math.max(0,Math.min(de-1,c));if(s===0&&i===0)return dt(u,f);const d=l<0||l>=Et-1?u:u+1,m=c<0||c>=de-1?f:f+1,v=dt(d,f),h=dt(u,m);if(s+i<=1){const M=dt(u,f);return M+(v-M)*s+(h-M)*i}const y=dt(d,m);return y+(h-y)*(1-s)+(v-y)*(1-i)}let ht;const li=t=>{ht=t};function Xo(t,e,o,a,n,r){if(o===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=oe(t,e),i=on(t,e,s);if(!ht)return i;const l=o===void 0?i:Math.max(i,ht(t,e,s,o,a,n));if(r===void 0)return l;const c=Math.max(i,ht(t,e,s,NaN,NaN,n));return Math.abs(c-r)<Math.abs(l-r)?c:l}const jr=(t,e)=>Xo(t,e,0,0),ci=(t,e)=>Xo(t,e,NaN,NaN),ui=(t,e)=>on(t,e,oe(t,e)),fi=(t,e)=>{var o;return Tr(t,e)||!!((o=ht==null?void 0:ht.near)!=null&&o.call(ht,t,e))};function di(t,e,o){const a=jr(t,e);return o>0?Math.max(a,oe(t,e)+o):a+(o||0)}let nn,rn;const qr=(t,e,o)=>Xo(t,e,nn,rn,4,o);function hi(t,e){return nn=t,rn=e,qr}function vi(){if(Z)return at.slice();const t=new Int16Array(j*j);if(!at&&!mt)return t;for(let e=0;e<j;e++){const o=ro-V+e;if(mt)for(let a=0;a<j;a++)t[e*j+a]=Zo(mt,xe-V+a,o);else{const a=o*Et+xe-V;t.set(at.subarray(a,a+j),e*j)}}return t}function mi(t,e){return Z&&(Xt??(Xt=Lr(at))),(Xt==null?void 0:Xt.get(t+","+e))??Ja(Z?null:at,t,e,mt)}function se(t,e,o,a,n,r){return n+r<=1?t+(e-t)*n+(o-t)*r:a+(o-a)*(1-n)+(e-a)*(1-r)}function yi(t,e,o){const a=t/E,n=e/E,r=Math.floor(a),s=Math.floor(n),i=a-r,l=n-s,c=.5/E,u=r+xe,f=s+ro;if(!at&&!mt||u<0||f<0||u>=Et-1||f>=de-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const d=dt(u,f),m=dt(u+1,f),v=dt(u,f+1),h=dt(u+1,f+1);return o[0]=se(d,m,v,h,i,l),o[1]=se(d,m,v,h,i+c,l)-se(d,m,v,h,i-c,l),o[2]=se(d,m,v,h,i,l+c)-se(d,m,v,h,i,l-c),!0}const Er=4,sn=2,Dr=6,Wr=1.125,ae=45,ln=Float32Array.from({length:ae+1},(t,e)=>Dr*Wr**e),Br=Int32Array.from({length:ae},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*ln[e+1])))),ko=new Int32Array(ae+1);for(let t=0;t<ae;t++)ko[t+1]=ko[t]+Br[t];ko[ae];ln[ae];const cn="https://tiles.openfreemap.org/planet/20261122_124456_pt",pi={type:"vector",tiles:[cn+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:ye};function $r(){const{west:t,east:e,north:o,south:a}=Ua,n=[];for(let r=t;r<e;r++)for(let s=o;s<a;s++)n.push(ao(r,s));return n}function gi(t,e){const{west:o,east:a,north:n,south:r}=Ua;return t>=o&&t<a&&e>=n&&e<r}function wi(t,e){return`${cn}/${ye}/${rt+t}/${ct+e}.pbf`}const ce=96,ho=ce;function _r(t,e=5,o,a){const n=o?o.length:t.length/e,r=a??new Float32Array(Math.ceil(n/ho)*6);for(let s=0,i=0;s<n;s+=ho){let l=1/0,c=1/0,u=1/0,f=-1/0,d=-1/0,m=-1/0;for(let v=s,h=Math.min(s+ho,n);v<h;v++){const y=(o?o[v]:v)*e;l=Math.min(l,t[y]),f=Math.max(f,t[y]),c=Math.min(c,t[y+1]),d=Math.max(d,t[y+1]),u=Math.min(u,t[y+2]),m=Math.max(m,t[y+2])}r[i++]=l-.1,r[i++]=c-.1,r[i++]=u-.1,r[i++]=f+.1,r[i++]=d+.1,r[i++]=m+.1}return r}const Me=new Fa,Yt=Me.planes.slice(),vo=new O,mo=new O,ca=new O,ua=new O;let fa=!1;const lt={table:null,camera:null};let Oe=null,un=0;const Yo=(t,e)=>!(Oe&&Oe[un+e/6])&&Ko(t,e);function fn(t,e){if(!(fa&&vo.equals(t.projectionMatrix)&&mo.equals(t.matrixWorldInverse)&&ca.equals(e))){vo.copy(t.projectionMatrix),mo.copy(t.matrixWorldInverse),ca.copy(e),ua.multiplyMatrices(vo,mo),Me.setFromProjectionMatrix(ua.multiply(e));for(const o of Me.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;fa=!0}}let he=6;function Ko(t,e){for(let o=0;o<he;o++){const a=Yt[o],n=a.normal;if(n.x*t[e+a.xCorner]+n.y*t[e+a.yCorner]+n.z*t[e+a.zCorner]+a.constant<0)return o&&(Yt[o]=Yt[0],Yt[0]=a),!1}return!0}const so=16,yt=so*6;function da(t,e){const o=e??new Float32Array(Math.floor(t.length/yt)*6);for(let a=0,n=0;n<o.length;a+=yt,n+=6)for(let r=0;r<3;r++){let s=t[a+r],i=t[a+r+3];for(let l=a+r+6;l<a+yt;l+=6)s=Math.min(s,t[l]),i=Math.max(i,t[l+3]);o[n+r]=s,o[n+r+3]=i}return o}function So(t,e,o,a){for(;o<a;)if(o%yt===0&&o+yt<=a&&!Ko(e,o/so))o+=yt;else{if(Yo(t,o))break;o+=6}return o}function ha(t,e,o,a){for(;o>a;)if(o%yt===0&&o-yt>=a&&!Ko(e,o/so-6))o-=yt;else{if(Yo(t,o-6))break;o-=6}return o}const xi=(t,e)=>!!lt.table&&t.veilAt>=0&&lt.table[t.veilAt+e]===1;function dn(t,e){return Oe=lt.table&&t.veilAt>=0&&t.veilAt+e.length/6<=lt.table.length?lt.table:null,un=t.veilAt,Oe}function Ur(t,e,o){if(!dn(t,e))return!0;fn(lt.camera,t.matrixWorld),he=6;for(let a=0;a<6;a++)Yt[a]=Me.planes[a];return So(e,o,0,e.length)<e.length}const va=new X;function Nr(t,e,o){const a=new De,n=new De,r=new O;for(let s=0;s<o.length;s+=3)a.expandByPoint(va.fromArray(o,s));for(let s=o.length*so;s<e.length;s+=3)a.expandByPoint(va.fromArray(e,s));return n.copy(a),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(a).applyMatrix4(r)),s.intersectsBox(n)&&(!lt.table||Ur(this,e,o))):!1},a}function bi(t,e,o,a=!1){const n=t.geometry,r=da(e);t.clusters={boxes:e,refits:0};const s=!o&&e.length?Nr(t,e,r):null,i=288,l=12,c=1+Math.floor(e.length/((a?l:i)+6)),u=c+(a?9:0);let f=new Int32Array(u),d=new Int32Array(u),m,v,h,y,M,A;function C(g,S){for(;y&&M<y.length;){const p=y[M],k=p[1],b=k+p[2];if(k>=S)break;if(k>g&&(f[h]=g*A,d[h++]=k-g),b>=S)return;g=Math.max(g,b),M++}S>g&&(f[h]=g*A,d[h++]=S-g)}return t.onBeforeRender=function(g,S,p,k,b,z){var Ut,Nt;o==null||o(g,S,p),h=0,v=n.drawRange.count;const x=Math.min(v,((Ut=n.index)==null?void 0:Ut.count)??n.attributes.position.count);if(!x)return;fn(p,this.matrixWorld),he=0;for(let B=0;B<6;B++){const Tt=Me.planes[B],ft=Tt.normal;s&&ft.x*(ft.x>0?s.min.x:s.max.x)+ft.y*(ft.y>0?s.min.y:s.max.y)+ft.z*(ft.z>0?s.min.z:s.max.z)+Tt.constant>=0||(Yt[he++]=Tt)}y=n.userData.hidden;const T=dn(this,e)||he;if(!T&&!(y!=null&&y.length)){n.setDrawRange(0,x);return}const R=T?So(e,r,0,e.length):0;if(R===e.length){n.setDrawRange(0,0);return}const q=T?ha(e,r,e.length,R+6):e.length;let st=R/6*ce;const ut=Math.min(x,q/6*ce);if(M=0,y!=null&&y.length&&c+y.length>f.length){const B=c+Math.max(8,y.length*2);f=new Int32Array(B),d=new Int32Array(B)}m=a&&n.index&&!z&&!(b!=null&&b.wireframe)&&!(b!=null&&b.transparent)&&((Nt=g==null?void 0:g.extensions)==null?void 0:Nt.has("WEBGL_multi_draw"))&&g.extensions.get("WEBGL_multi_draw");const Lt=p.userData.riding||p.position.y>=500,_t=m?Lt?48:l:i;A=m?n.index.array.BYTES_PER_ELEMENT:1;for(let B=R+_t;B<q-6&&T;B+=_t){if(Yo(e,B))continue;const Tt=So(e,r,B+6,q),ft=ha(e,r,B,R);B=Tt,!(Tt-ft<_t)&&(C(st,Math.min(ut,ft/6*ce)),st=Tt/6*ce)}C(st,ut),n.setDrawRange(h?f[0]/A:0,h?d[0]:0)},t.onAfterRender=function(g,S,p,k,b,z){try{if(h<2||g.missed)return;if(m){const x=g.getContext(),T=n.index.array.BYTES_PER_ELEMENT===2?x.UNSIGNED_SHORT:x.UNSIGNED_INT;m.multiDrawElementsWEBGL(x.TRIANGLES,d,1,T,f,1,h-1);let R=0;for(let q=1;q<h;q++)R+=d[q];g.info.update(R,x.TRIANGLES,1);return}for(let x=1;x<h;x++)n.setDrawRange(f[x],d[x]),g.renderBufferDirect(p,S,n,b,this,z)}finally{n.setDrawRange(0,v)}},()=>{const g=n.attributes.position;_r(g.data.array,g.data.stride,n.index.array,e),da(e,r),t.clusters.refits++}}const ma=.6,Or=60,Kt=new De,xt=new De,Ao=new X,pt=new Map,ve=new Set,yo=[],te=new Set,po=new Fa,Gr=new O;let bt,hn,Qo=0,Ge=0,He=0,Lo=0,To=!1,ya=-1,Ze=-1/0,Te="",Qt=[],Dt=[],Hr=!0;const go=new X,wo=new X;let pa=0,Fo=60,vn=0;async function Mi(){const t=await no("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),o=$r();if(e.byteLength!==o.length*(L/Er)**2)throw Error("solids.bin belongs to other tiles");hn=new Set(o),bt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const a=o.map(n=>{const[r,s]=mr(n);return{key:n,column:r,row:s}});bt.postMessage({solids:e,tiles:a},[e]),bt.onmessage=({data:n})=>{if(To=!1,Fo+=(performance.now()-vn-Fo)*.3,!(n.epoch!==Qo||n.turn<Lo)){n.meshes=[];for(const[r,s]of pt)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);Dt=[n,...Dt].slice(0,2)}},bt.onerror=()=>{bt=void 0,Dt=[]}}const mn=(t,e)=>{var o,a;return t.geometry===e.geometry&&t.count===e.count&&t.version===((o=e.instanceMatrix)==null?void 0:o.version)&&t.refits===((a=e.clusters)==null?void 0:a.refits)&&t.pose.equals(e.matrixWorld)};function Zr(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Kt);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Kt);const{position:o}=e.attributes;return!e.isInstancedBufferGeometry&&o&&(e.boundingBox||o.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),xt.copy(e.boundingBox).expandByScalar(1),xt.isEmpty()||Kt.intersect(xt)),Kt}function Vr(t){var i;const{clusters:e,matrixWorld:o}=t,a=e?e.boxes.length/6:0,n=new Float32Array((a+1)*6);if(Zr(t).applyMatrix4(o),Kt.min.toArray(n,0),Kt.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=o.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let l=0;l<a*6;l++)n[l+6]=e.boxes[l]+r[12+l%3];else for(let l=0;l<a;l++)xt.min.fromArray(e.boxes,l*6),xt.max.fromArray(e.boxes,l*6+3),xt.applyMatrix4(o),xt.min.toArray(n,l*6+6),xt.max.toArray(n,l*6+9);const s={first:Ge,size:a+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,pose:new O().copy(o),seen:Ze};return Ge+=a+1,pt.set(t,s),te.add(t),Qt.push({first:s.first,boxes:n}),a+1}function Xr(){let t=0;for(const e of ve)if(ve.delete(e),pt.has(e)||(t+=Vr(e)),t>3e3)break}function Co(t,e){pt.delete(t),He+=e.size,te.delete(t),t.veilAt=-1}function Yr(t,e){Ze=e,t.traverse(o=>{if(!o.isMesh||!o.frustumCulled||!o.geometry)return;const a=pt.get(o);if(a){if(a.seen=e,mn(a,o)||(Co(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,ve.add(o)});for(const[o,a]of pt)a.seen!==e&&Co(o,a);for(const o of ve)o.veilAsked!==e&&ve.delete(o);He>2e4&&He>Ge/2&&Kr()}function Kr(){for(const[t,e]of pt)Co(t,e);Qo++,Ge=He=0,Qt=[],Dt=[]}function zi(t,e,o,a,n){if(!bt)return;const r=n-pa;r>0&&(r<200&&go.distanceTo(t)<4?wo.lerp(Ao.copy(t).sub(go).divideScalar(r),.3):wo.set(0,0,0),go.copy(t),pa=n);const s=[...a].filter(h=>hn.has(h)),i=s.join(),l=i!==Te;if(l&&Te&&!Te.split(",").every(h=>s.includes(h))&&(Dt=[],Lo++),To||t.y>Or)return;(ya!==o||n-Ze>2e3)&&n-Ze>300&&(ya=o,Yr(e,n)),Xr();const c=Ao.copy(wo).multiplyScalar(Fo+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=t.x+c.x,d=t.z+c.z,m=t.y+Math.max(0,c.y)+ma,v=Dt[0];!l&&!Qt.length&&v&&Math.hypot(v.x-f,v.z-d)<.35*sn&&v.top>=t.y+Math.max(0,c.y)&&v.top<t.y+3*ma||(To=!0,vn=n,bt.postMessage({epoch:Qo,turn:Lo,x:f,top:m,z:d,things:Qt,standing:l?s:void 0},Qt.map(({boxes:h})=>h.buffer)),Te=i,Qt=[])}const Ro=[];function Qr(t){var e;po.setFromProjectionMatrix(Gr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const o of te)o.visible&&(((e=o.intersectsFrustum)==null?void 0:e.call(o,po))??po.intersectsObject(o))&&Ro.push(o)}const Jr=({x:t,top:e,z:o},a)=>Math.hypot(a.x-t,a.z-o)<=sn&&a.y<=e;function ts(t,e,o){var r,s;const a=Ao.setFromMatrixPosition(e.matrixWorld),n=bt&&Hr&&!((r=t.absent)!=null&&r.call(t))&&Dt.find(i=>Jr(i,a));if(!n||a.y<oe(a.x,a.z))return o();for(const i of n.meshes){const l=pt.get(i);!i.visible||!l||te.has(i)||!mn(l,i)||((s=t.knows)==null?void 0:s.call(t,i))===!1||(i.visible=!1,yo.push(i))}te.size&&Qr(e),lt.table=n.hidden,lt.camera=e;try{return o()}finally{for(lt.table=null;yo.length;)yo.pop().visible=!0;for(const i of Ro)te.delete(i)&&(i.veilAt=pt.get(i).first+1);Ro.length=0}}const ga=new WeakSet;let wa=-1/0;async function es(t,e,o=4e3){var n;const a=performance.now()+o;for(let r;(r=performance.now())<a&&t.info.programs.includes(e);){if(ga.has(e))return!0;r-wa>6&&e.isReady()&&(wa=r,e.getUniforms()&&ga.add(e)),(n=t.adopt)==null||n.call(t),await new Promise(requestAnimationFrame)}return!1}async function me(t,e,o,a){const n=t.getRenderTarget();t.setRenderTarget(a);try{for(const f of e)t.compile(f,o)}finally{t.setRenderTarget(n)}await Promise.all(e.map(({material:f})=>es(t,t.properties.get(f).currentProgram)));const r=t.getContext();if(!r.whole)return;const s=t.autoClear,i=a?a.scissorTest:t.getScissorTest(),l=a?a.scissor.clone():t.getScissor(new $o),c=(f,d,m,v,h)=>{a?(a.scissorTest=f,a.scissor.set(d,m,v,h)):(t.setScissorTest(f),t.setScissor(d,m,v,h))},u=t.getRenderTarget();t.autoClear=!1,c(!0,0,0,0,0),t.setRenderTarget(a);try{for(const f of e)t.render(f,o)}finally{c(i,...l),t.autoClear=s,t.setRenderTarget(u)}await r.whole()}class os extends Hn{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const ze=new os;let Ve=0;function Se(){Ve++}const ki=()=>Ve;ze.addEventListener("childadded",Se);ze.addEventListener("childremoved",Se);const as=24;function ns(){return gt.value?18:34}const it=new X;function rs(t,e,o,a,n){const r=t.matrixWorld.elements,s=t.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*l;it.subVectors(t.position,e);const u=Math.abs(it.x*r[0]+it.y*r[1]+it.z*r[2]),f=Math.abs(it.x*r[4]+it.y*r[5]+it.z*r[6]),d=Math.abs(it.x*r[8]+it.y*r[9]+it.z*r[10]),m=(t.position.y-150)/c-d;return Math.max(o*(u/i+d),a*(f/l+d))<2*(n-2)*m}function ss(){}function is({child:t}){t.updateMatrixWorld(!0),Se()}function Si(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=ss,t.addEventListener("childadded",is),t.addEventListener("childremoved",Se)}let w;function xa(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?zt:We,t.blendDstAlpha=e?We:zt}const ba=new _o;function yn(){const t=new Je(1,1,{depthTexture:new Ca(1,1,Zn),minFilter:nt,magFilter:nt}),e=new Ra;e.setAttribute("position",new Pa([-1,-1,0,3,-1,0,-1,3,0],3));const o=new Uo(e,new to({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new Be},border:{value:0},cubic:{value:!1},toOld:{value:new O},toNew:{value:new O},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Vn,alphaToCoverage:!0,blending:Ia,blendSrc:zt,blendDst:We,blendSrcAlpha:We,blendDstAlpha:zt}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,o.userData.vital=!0,{copy:o,target:t,projection:new O,view:new O,stamp:-1/0,lens:new Xn,eye:new X,orientation:new ja,previous:new O,current:new O,remaining:0}}async function Ai(t,e,o,a){w||(w=yn(),e.add(w.copy)),a!==null&&await me(t,[w.copy],o,w.target),a!==void 0&&await me(t,[w.copy],o,a)}function Li(t){w!=null&&w.borrowed&&w.full===t&&(w.version=-1)}function Ma(t,e,o,a,n){const{copy:r,target:s}=w,{uniforms:i}=r.material;try{t.setRenderTarget(a||s);const l=t.getClearAlpha();t.getClearColor(ba),t.setClearColor(0,0);try{ts(t,o,()=>t.render(ze,o))}finally{t.setClearColor(ba,l)}a&&!n&&(t.setRenderTarget(s),i.image.value=a.texture,i.depths.value=a.depthTexture,r.visible=!0,xa(r.material,!0),t.render(r,e))}catch(l){throw w.version=-1,l}finally{t.setRenderTarget(a),r.visible=!1,xa(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function Ti(t,e,o,a,n=null,r=!1,s=490,{width:i,height:l,part:c,renew:u}=t.domElement){var T;w||(w=yn(),e.add(w.copy));const{copy:f,target:d,projection:m,view:v}=w,h=f.material.uniforms,y=!!n&&r,M=n?r?ns():0:gt.value?0:as,A=i+2*M,C=l+2*M,g=n?i:A,S=n?l:C,p=w.full===n&&w.day===gt.value&&w.sky===Bt()&&w.version===Ve&&w.border===M&&d.width===g&&d.height===S&&m.equals(o.projectionMatrix)&&a>=w.stamp,k=p&&v.equals(o.matrixWorldInverse),b=M?w.lens:o;if(M&&!k){b.copy(o,!1);const R=b.projectionMatrix.elements;R[0]*=i/A,R[5]*=l/C,R[8]*=i/A,R[9]*=l/C,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),w.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const z=r&&o.position.y>=500&&!((T=o.view)!=null&&T.enabled)&&(!!n||!gt.value),x=z&&p&&!k&&w.remaining>0&&a-w.stamp<37&&Math.abs(w.orientation.dot(o.quaternion))>.99999999&&w.eye.distanceTo(o.position)*l*o.projectionMatrix.elements[5]<(n?2*(M-2):40)*(o.position.y-150)&&rs(o,w.eye,i,l,M);h.fresh.value=!x,h.border.value=M,h.cubic.value=y&&gt.value,x?(w.remaining--,h.toOld.value.multiplyMatrices(w.previous,w.current.invert()),h.toNew.value.copy(h.toOld.value).invert()):k&&c&&n&&!M&&a-w.stamp<s?(u(c,o,w.lens,[n,d],i,l,()=>Ma(t,o,w.lens,n,!1)),t.setRenderTarget(n)):(!k||a-w.stamp>=s)&&(w.borrowed=y,w.border=M,d.setSize(g,S),h.inverseSize.value.set(1/A,1/C),w.remaining=z?2:0,w.eye.copy(o.position),w.orientation.copy(o.quaternion),w.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),w.full=n,w.day=gt.value,w.sky=Bt(),w.stamp=a,w.version=Ve,m.copy(o.projectionMatrix),v.copy(o.matrixWorldInverse),Ma(t,o,b,n,y)),y&&(t.setRenderTarget(d),h.image.value=n.texture,h.depths.value=n.depthTexture,f.material.uniformsNeedUpdate=!0),ze.visible=!1,f.visible=!0;try{return t.render(e,o),y?d:n}finally{ze.visible=!0,f.visible=!1}}const Fi=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ci=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,pn=19,Ri=t=>t===pn?1.42:2.11,gn=3,wn={value:[0,1,0]},io=new qa(1,1);io.deleteAttribute("uv");io.deleteAttribute("normal");const xn=new to({uniforms:{season:qn,crownRay:wn},depthTest:!1,depthWrite:!1,transparent:!0,side:No,blending:Ia,blendSrc:zt,blendDst:zt,blendSrcAlpha:zt,blendDstAlpha:zt,vertexShader:`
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
gl_Position=center.y<-50.||genus==${pn}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function ls(){const t=new Ea(io,xn,1);return t.setColorAt(0,new _o),t.frustumCulled=!1,t}function Pi(t){const e=new Ea(io,xn,0);return e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(gn),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}const ot=65;let N=je[0],Xe=2048,It=512;const Y=new Da(-1,1,-1,1,1,600);Y.layers.set(1);Y.up.set(0,0,-1);const Ft=Y.clone();Ft.layers.set(gn);const Jo=new Wa({side:No});Jo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const ie=t=>new Je(Xe,Xe,{format:eo,type:Ba,minFilter:nt,magFilter:nt,depthBuffer:!1,...t}),bn=new Ra;bn.setAttribute("position",new Pa([-1,-1,0,3,-1,0,-1,3,0],3));const cs="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function lo(t,e){const o=new Uo(bn,new to({vertexShader:cs,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return o.frustumCulled=!1,o}const ke=new $e(new Uint16Array(ot*ot),ot,ot,eo,Ba);ke.minFilter=ke.magFilter=nt;const I={city:{value:null},shade:{value:null},ground:{value:ke},leap:{value:new X},level:{value:0},base:{value:0},metre:{value:1/N},ray:{value:tt.sunRay.value},power:{value:new X},air:{value:new X}},ta=lo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:I.shade,leap:I.leap}),ea=lo(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(ot-1)/ot}+${.5/ot},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${En}.,floorY+1.2);
float own=roof(at);
if(level>${qe-1.5}){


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
}`,I),Mn=t=>lo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:I.shade,metre:I.metre}),oa=Mn("min"),aa=Mn("max"),St=new Yn,na=lo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:I.shade}),zn=ls();let F,kn,Sn,Po=!0,An=0,W=0,U=0,G,Ye=-1,Gt,ue;function Ln(){Po=!0,An=performance.now()}function Tn(t){Bo()&&(Xe=1024,It=256);const e=()=>new Je(It*Ee,It*qe/Ee,{depthBuffer:!1,minFilter:nt,magFilter:nt});F={city:ie({depthBuffer:!0,minFilter:ra,magFilter:ra}),shades:[ie(),ie()],houses:ie(),shown:ie({format:$a}),glow:[e(),e()]},t.domElement.addEventListener("webglcontextrestored",()=>{Jt.cityFrame.value.w=0,W=U=0,Ye=-1,jt=void 0,Ln()}),kn=me(t,[ta,oa,aa],St,F.shades[0]).then(()=>me(t,[ea],St,F.glow[0])).then(()=>me(t,[na,zn],St,F.shown)).then(()=>{Sn=!0})}function Ii(t){return F||Tn(t),{linked:kn,camera:St,casters:{material:Jo,camera:Y,target:F.city},draws:[[ta,F.houses],[oa,F.houses],[aa,F.houses],[ea,F.glow[0]],[na,F.shown],[zn,F.shown]]}}let vt,Q,jt;const xo=(t,e)=>t.every((o,a)=>o===e[a]);function ji(t,e=2500){return Q==null||Q(),vt=t,new Promise(o=>{const a=setTimeout(()=>Q==null?void 0:Q(),e);Q=()=>{clearTimeout(a),vt=Q=void 0,o()}})}const us=()=>jt&&tt.dayMix.value===1&&xo(jt.ray,tt.sunRay.value)&&xo(jt.sun,tt.sunLight.value)&&xo(jt.air,tt.skyLight.value),ee=4;function fs(t,e=N){const o=t%ee,a=Math.floor(t/ee),n=e/ee,r=o*n-e/2,s=e/2-a*n;return{column:o,row:a,left:r,right:r+n,bottom:s,top:s-n}}function ds(t,e){const o=Math.floor(oe(t,e)/5)*5-5;G={x:t-N/2,z:e-N/2,size:N,base:Math.max(-4,Math.min(o,0))};for(let a=0,n=0;a<ot;a++)for(let r=0;r<ot;r++,n++)ke.image.data[n]=Kn.toHalfFloat(oe(G.x+r*N/(ot-1),G.z+a*N/(ot-1)));ke.needsUpdate=!0,Y.position.set(t,400,e),Y.lookAt(t,0,e),Y.updateMatrixWorld(),I.metre.value=1/N}function hs(t,e,o){const{column:a,row:n,left:r,right:s,bottom:i,top:l}=fs(o),c=Xe/ee;Object.assign(Y,{left:r,right:s,bottom:i,top:l}),Y.updateProjectionMatrix();const{overrideMaterial:u,background:f}=e,d=t.getClearColor(new _o),m=t.getClearAlpha();e.overrideMaterial=Jo,e.background=null,t.setClearColor(0,1),F.city.viewport.set(a*c,n*c,c,c),F.city.scissor.copy(F.city.viewport),F.city.scissorTest=!0,t.setRenderTarget(F.city);try{t.render(e,Y)}finally{t.setClearColor(d,m),Object.assign(e,{overrideMaterial:u,background:f})}}function vs(t){for(const[e,o,a]of[[oa,F.city,F.shades[0]],[aa,F.shades[0],F.houses]]){const n=I.shade.value;I.shade.value=o.texture,t.setRenderTarget(a),t.render(e,St),I.shade.value=n}}function ms(){Ye=vt?-1:Bt(),jt=vt;const t=vt??{ray:tt.sunRay.value,sun:tt.sunLight.value,air:tt.skyLight.value};I.ray.value=[...t.ray],I.city.value=F.houses.texture,I.power.value.set(...t.sun).multiplyScalar(t.ray[1]>0?.5:0),I.air.value.set(...t.air).multiplyScalar(.34),I.base.value=G.base}function ys(t){const[e,o,a]=I.ray.value,n=Math.max(.001,Math.hypot(e,a)),r=Math.max(.02,o)/n,s=G.size/je[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let l=U?I.shade.value:F.houses.texture;const[c,u]=F.shades;for(const f=Math.min(i,U+2);U<f;U++){const d=U,m=i-1-d&1?c:u,v=s*2**d;I.shade.value=l,I.leap.value.set(e/n*v/G.size,a/n*v/G.size,v*r),t.setRenderTarget(m),t.render(ta,St),l=m.texture}return I.shade.value=l,U<i?!1:(U=0,!0)}function ps(t,e){const{autoClear:o}=t,{background:a}=e,{size:n}=G;Object.assign(Ft,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Ft.position.copy(Y.position),Ft.quaternion.copy(Y.quaternion),Ft.updateMatrixWorld(),Ft.updateProjectionMatrix(),wn.value=I.ray.value,t.setRenderTarget(F.shown),t.render(na,St),t.autoClear=!1,e.background=null;try{t.render(e,Ft)}finally{t.autoClear=o,e.background=a}}function Io(t){const e=[900,2e3];let o=je.indexOf(N);for(;o<e.length&&t>e[o]*1.1;)o++;for(;o&&t<e[o-1]*.9;)o--;return je[o]}function za(t,e,o){const a=t-e,n=Math.abs(a)<1.5*o?.75*a:0;return Math.round((t+n)/o*4)*o/4}let jo=!1;function qi(t,e,o,a,n,r,s){s?{x:o,z:a,range:n}=s:jo&&Math.max(Math.abs(o-Gt),Math.abs(a-ue))>N/8&&(W=U=0),jo=!!s,W&&Io(n)!==N&&(W=U=0);for(let i=0;i<3;i++)if(ws(t,e,o,a,n,r),!W||!Jt.cityFrame.value.w||Jt.cityFrame.value.w===1/N)return}function gs(t,e,o){const a=o/2/L,n=t/L,r=e/L;return la(n-a,r-a)&&la(n+a,r+a)}function ws(t,e,o,a,n,r){if(!tt.dayMix.value&&!vt||!W&&!gs(o,a,Io(n))||(F||Tn(t),!Sn)||jo&&W===2+qe)return;const s=t.getRenderTarget();if(!W){const i=Io(n),l=i/16,c=Gt===void 0||i!==N||Math.max(Math.abs(o-Gt),Math.abs(a-ue))>l,u=performance.now()-An>(G?400:0);if(r&&G&&i===N)return;if(Po&&u||c)c&&(Gt=za(o,Gt,l),ue=za(a,ue,l),N=i),Po=!1,W=1;else if(vt?jt!==vt:Ye!==Bt()){if(!vt&&us())return void(Ye=Bt());W=2}else return void(Q==null?void 0:Q())}if(W===1)U||ds(Gt,ue),hs(t,e,U),++U===ee*ee&&(U=0,vs(t),W=2);else if(W===2)U||ms(),ys(t)&&(W=3);else{const i=W-3,l=F.glow[1];I.level.value=i;const c=i%Ee,u=Math.floor(i/Ee);l.viewport.set(c*It,u*It,It,It),t.setRenderTarget(l);const f=t.autoClear;t.autoClear=!1,t.render(ea,St),t.autoClear=f,++W===3+qe&&(W=0,F.glow.reverse(),Jt.cityGlow.value=l.texture,ps(t,e),Jt.cityShade.value=F.shown.texture,Jt.cityFrame.value.set(G.x,G.z,G.base,1/G.size),Se())}t.setRenderTarget(s)}const xs=3,bs=3,Wt=xs*bs,Ke={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Wt*4)},castBody:{value:new Float32Array(Wt*4)},castRoof:{value:new Float32Array(Wt*4)}},Ms=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Wt}],castBody[${Wt}],castRoof[${Wt}];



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
}`;function Ei(){Ke.castCount.value=0,Ke.castTop.value=-1e4}const ka=3.27;function Di({x:t,z:e,yaw:o,level:a,slope:n,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:f,castRoof:d}=Ke,m=s.length/2,v=Math.tan(n),h=s.rail;c.value=Math.max(c.value,a+ka+m*Math.abs(v));const y=h?[-m,h.front.pivot,h.rear.pivot,m]:[-m,m];for(let M=1;M<y.length&&l.value<Wt;M++){const A=(y[M-1]+y[M])/2,C=(y[M]-y[M-1])/2,g=or(h,A),S=g&&(r==null?void 0:r[g.lane])||0,p=(g==null?void 0:g.pivot)??0,k=Math.sin(S)*(A-p),b=Math.cos(S)*(A-p)+p,z=Math.cos(o),x=Math.sin(o),T=4*l.value++;u.value.set([t+z*k+x*b,e-x*k+z*b,Math.cos(o+S),Math.sin(o+S)],T),f.value.set([s.width/2,C,a-b*v,v],T),d.value.set([ka,Math.hypot(s.width/2,C),i,0],T)}}const P=new Da(-1,1,1,-1,.5,2400),qo=new X,Fn=new ja;P.layers.set(1);let Sa;function zs(){if(Sa===Bt())return;Sa=Bt();const[t,e,o]=tt.sunRay.value;qo.set(t,Math.max(e,.05),o).normalize(),P.position.copy(qo),P.lookAt(0,0,0),Fn.copy(P.quaternion).invert(),At=!0}const Cn=new Wa({side:No,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ct={sunScroll:{value:new Be},sunDepth:{value:null},sunMatrix:{value:new O},sunParams:{value:new X(0,0,0)},sunSoft:{value:new Be},...Ke},Wi=`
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
${Ms}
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
`;function ks(t,e,o,a,n){const r=t>0?8-t:0,s=e>0?8-e:0;t&&Aa(r,0,Math.abs(t),8,o,a,n),e&&Aa(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),o,a,n)}function Aa(t,e,o,a,n,r,s){for(let i=e;i<e+a;){const l=i+r&7,c=Math.min(8-l,e+a-i);for(let u=t;u<t+o;){const f=u+n&7,d=Math.min(8-f,t+o-u);s(u,i,f,l,d,c),u+=d}i+=c}}let Fe,Ce,La,Eo=850,Rn=!1;function Pn(){const t=Bo()?1024:2048,e=new Ca(t,t,Qn);return e.wrapS=e.wrapT=zo,e.compareFunction=Jn,e.magFilter=e.minFilter=nt,new Je(t,t,{format:eo,depthTexture:e})}const Bi=()=>({material:Cn,camera:P,target:_??Pn()});let _,At=!0,Do,Wo,Rt;const Mt=new X;function $i(t=!1){t||Ln(),At=!0}function _i(t,e,o,a,n,r=!1){const s=Ct.sunParams.value,i=Dn(),l=gt.value&&tt.sunLight.value[0]>0;if(s.z=l?1-_a.smoothstep(n,i?850:1900,i?1550:3e3):0,!s.z)return;zs();const c=Rn&&n<Eo;if(r&&_&&Rt&&!c&&!At)return;_||(_=Pn(),_.width===1024&&(Eo=1300),s.x=1/_.width,t.domElement.addEventListener("webglcontextrestored",()=>{At=!0}));const u=n<86||Rt===160&&n<116,f=n>440||Rt===1024&&n>=300,d=!i&&_.width>=2048&&n>(Rt===2048?620:760),m=u?160:d?2048:f?1024:448,v=m/8;Mt.set(o,18,a).applyQuaternion(Fn);const h=Math.round(Mt.x/v)*v,y=Math.round(Mt.y/v)*v;!At&&!c&&Do===h&&Wo===y&&Rt===m||Ss(t,e,h,y,m,n)}function Ss(t,e,o,a,n,r){const s=Ct.sunParams.value,i=n/8,l=(o-Do)/i,c=(a-Wo)/i,u=!At&&n===Rt&&n>=1024&&Math.abs(o-Fe)<=n&&Math.abs(a-Ce)<=n&&r>=Eo&&Math.abs(Mt.z-La)<400&&Math.abs(l)+Math.abs(c)===1;u||(Fe=o,Ce=a,La=Mt.z,P.far=n>1024?6400:2400,Mt.set(o,a,Mt.z).applyQuaternion(P.quaternion),P.position.copy(Mt).addScaledVector(qo,P.far/2),P.updateMatrixWorld());const f=(o-Fe)/i&7,d=(a-Ce)/i&7,m=o-Fe-n/2,v=a-Ce-n/2,h=_.width/8;function y(S,p,k,b){P.left=m+S*i,P.bottom=v+p*i,P.right=P.left+k*i,P.top=P.bottom+b*i,P.updateProjectionMatrix()}function M(S,p,k,b,z,x){y(S,p,z,x),_.viewport.set(k*h,b*h,z*h,x*h),_.scissor.copy(_.viewport),_.scissorTest=u,t.setRenderTarget(_),t.render(e,P)}At=!1;const A=t.getRenderTarget(),C=e.overrideMaterial,g=e.background;try{e.background=null,e.overrideMaterial=Cn,u?ks(l,c,f,d,M):M(0,0,0,0,8,8),y(0,0,8,8),Ct.sunScroll.value.set(f/8,d/8),s.y=n/_.width*1.35,n>448||Wn("soft")?Ct.sunSoft.value.set(0,0):Ct.sunSoft.value.set(.42/n,16/(P.far-P.near)),Ct.sunMatrix.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Rn=u,Do=o,Wo=a,Rt=n,Ct.sunDepth.value=_.depthTexture}catch(S){throw At=!0,S}finally{t.setRenderTarget(A),e.overrideMaterial=C,e.background=g}}const In={value:new $o},Ae=[.905,-.426,5.2];let H=Ae,J=Ae,K=Ae[2],bo;function jn(){In.value.set(J[0],J[1],(.003+.00512*K)/.0296,Math.sqrt(K/Ae[2]))}jn();function Ui({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){H=Ae;return}const o=t*Math.PI/180;H=[...Number.isFinite(t)&&e>0?[-Math.sin(o),Math.cos(o)]:J.slice(0,2),Math.min(18,Math.max(0,e))]}function As(t){const e=bo===void 0?1/0:Math.min(.1,Math.max(0,t-bo));if(bo=t,J===H&&K===H[2])return!1;const o=J[0]*H[0]+J[1]*H[1]<.985,a=o?0:H[2];return K+=Math.min(Math.abs(a-K),1.6*e)*Math.sign(a-K),e===1/0&&(K=H[2]),(!o||!K||e===1/0)&&(o?J=H:K===H[2]&&(H=J=[J[0],J[1],K])),jn(),J===H&&K===H[2]}const Ls=`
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
${Bn}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,Mo=4,Ht={seaIce:Nn,seaWind:In,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:Mo},()=>new $o)},bends:{value:new Float32Array(Mo)},speeds:{value:new Float32Array(Mo)},boatCount:{value:0}};function Ni(t,e,o){As(On.value)&&Gn();let a=0;for(const n of t){if(n.mode!=="ferry"||Math.hypot(e-n.x,o-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(Ht.ferries.value[a].set(n.x,n.z,-Math.sin(r),Math.cos(r)),Ht.bends.value[a]=n.bend||0,Ht.speeds.value[a]=_a.smoothstep(n.speed||0,.35,5.6),++a===Ht.ferries.value.length)break}Ht.boatCount.value=a}const Ts=`
uniform vec3 skyFire;
${$n}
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
`;async function Fs(){try{return await Ha(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await no("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Oi(t){const e=new $e(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=zo,e.generateMipmaps=!0,e.anisotropy=Bo()?1:2,e.magFilter=nt,e.minFilter=tr,e.needsUpdate=!0,Ht.waveField.value=e,Fs().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=new $e(o,256,256,eo);n.wrapS=n.wrapT=zo,n.generateMipmaps=!0,n.magFilter=nt,n.minFilter=er,n.needsUpdate=!0;const r=new Uo(new qa(2,2),new to({depthWrite:!1,uniforms:{daylight:gt,grain:{value:n},...Un},vertexShader:`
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
      ${Ls}
      ${Ts}
      ${_n}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,r.userData.first=!0,t.add(r),n}const Re=192,Qe=new $e(new Uint8Array(Re*Re*4),Re,Re,$a);Qe.minFilter=Qe.magFilter=nt;Qe.needsUpdate=!0;const Gi={lampField:{value:Qe},lampCorner:{value:new Be(1e6,1e6)}},Hi={points:null,count:0},Zi={walls:new Map,doors:new Map,stale:!1},Vi=`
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
`;function Cs({crop:t,yaw:e,pitchX:o,pitchZ:a,canopies:n,groups:r,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:d}=t,m=u*d,v=f*d,h=ne(l,c);if(ne(l+m,c+v)!==h)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||ne(i.x,i.z)!==h||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const y=[],M=Math.cos(e),A=Math.sin(e);for(const[p,k,b,z="south"]of r){const x=b.split("/");if(z!=="north"&&z!=="south")throw Error("Invalid stall facing");x.forEach((T,R)=>{for(let q=0;q<T.length;q++){const st=T[q];if(st===" ")continue;const ut=n[st];if(!ut||!["produce","textiles"].includes(ut.goods))throw Error("Unknown stall design "+st);const Lt=(q-(T.length-1)*.5)*o,_t=(R-(x.length-1)*.5)*a,Ut=l+p*d+Lt*M+_t*A,Nt=c+k*d+_t*M-Lt*A;if(!(Ut>=l&&Ut<l+m&&Nt>=c&&Nt<c+v))throw Error("Stall outside market crop");const B=R===0&&(x.length>1||z==="north")?-1:1;y.push({x:Ut,z:Nt,canopy:ut,yaw:e,front:B,heading:e+(B<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const p of s){const[k,b,z,x]=p;if(p.length!==6||!p.every(Number.isFinite)||k===z&&b===x)throw Error("Invalid market lane");if(ne(k,b)!==h||ne(z,x)!==h)throw Error("Market lane outside tile")}function C(p,k,b,z,x){const T=x+Math.abs(b),R=x+Math.abs(z);if(p+T<=l||k+R<=c||p-T>=l+m||k-R>=c+v)return!1;const q=x*(Math.abs(b)+Math.abs(z));for(const st of y){const ut=st.x-p,Lt=st.z-k;if(Math.abs(ut)<T&&Math.abs(Lt)<R&&(!q||Math.abs(ut*z-Lt*b)<q))return!0}return!1}function g(p,k,b=1.92){return C(p,k,0,0,b)}function S({x:p,z:k,dx:b,dz:z,offset:x,length:T}){const R=b*T/2,q=z*T/2;return C(p+z*x+R,k-b*x+q,R,q,2.4)}return{tile:h,frame:{x:l,z:c,width:m,depth:v},apron:i,yaw:e,stalls:y,lanes:s,obstructed:g,crossesStalls:S}}const Rs={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Xi=Cs(Rs);export{Hi as $,ri as A,si as B,$i as C,vi as D,mr as E,di as F,ni as G,jr as H,xi as I,Pe as J,Xa as K,Ks as L,Js as M,$s as N,Qs as O,bi as P,zr as Q,Xs as R,Ys as S,ti as T,ei as U,Rs as V,hi as W,sa as X,Ke as Y,Ms as Z,ki as _,ji as a,zi as a$,Zi as a0,Za as a1,Ln as a2,ze as a3,ne as a4,oi as a5,Ws as a6,Bs as a7,Ui as a8,Ht as a9,kt as aA,Gs as aB,wr as aC,ii as aD,Hs as aE,mi as aF,Qa as aG,_r as aH,lt as aI,D as aJ,yi as aK,fi as aL,Fi as aM,Pi as aN,ct as aO,rt as aP,Zs as aQ,ui as aR,xr as aS,Ri as aT,Se as aU,la as aV,li as aW,Si as aX,_s as aY,Oi as aZ,Ir as a_,Go as aa,pi as ab,Vs as ac,Oa as ad,pe as ae,ci as af,Us as ag,Ns as ah,Os as ai,Ot as aj,Ai as ak,Ti as al,ns as am,Li as an,ts as ao,Es as ap,Mo as aq,Ei as ar,Di as as,Ds as at,pr as au,$ as av,gi as aw,wi as ax,pn as ay,Va as az,Ls as b,_i as b0,qi as b1,Ni as b2,Mi as b3,Ii as c,Wi as d,Ct as e,Vi as f,no as g,oe as h,Xo as i,ao as j,Xi as k,Gi as l,ai as m,Ts as n,Ci as o,es as p,In as q,me as r,Bi as s,L as t,vr as u,hr as v,Ha as w,fr as x,Rr as y,dr as z};
