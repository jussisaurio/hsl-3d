import{b as ge,H as De,h as In,s as ee,P as qt,n as Bo,e as Je,Q as qn,R as jt,T as Et,V as jn,W as En,X as Wn,k as Bn,Y as Dn,i as $n,Z as _n,w as Un,L as Nn}from"./three-hUmQLgxP.js";import{a as Ta,M as O,cE as Wt,g as X,C as Do,cp as On,b as Jt,K as ne,ai as Fa,am as Gn,aa as Ca,an as Ra,ac as $o,a8 as eo,z as ze,Z as Bt,aT as Pa,aN as Hn,a9 as Dt,cz as Ia,au as Vn,b0 as qa,D as _o,cm as ja,ap as Ea,cF as Wa,az as $t,bc as to,H as Ba,cC as Zn,cP as Xn,ax as Da,T as na,cf as $a,aF as Yn,I as Mo,a0 as Kn,V as _a,L as Qn,cQ as Jn}from"./core-BPiLL4g0.js";import $e from"/hsl-3d/assets/data-ec80485c2a72929b45ae6b28.js";import{h as er}from"./coach-BDmE-_2G.js";const tr=14,or=9327,ar=4742,nr=1216,rr=16,sr=2,ir={west:-4,east:4,north:-3,south:4},lr={west:-23,east:17,north:-22,south:10},Uo={zoom:tr,originX:or,originZ:ar,tileSize:nr,terrainStep:rr,roofStep:sr,bundledBounds:ir,bounds:lr},{zoom:yt,originX:re,originZ:ce,tileSize:L,terrainStep:E,roofStep:qs}=Uo,Ua=Object.freeze(Uo.bundledBounds),js=L/2,D=Object.freeze(Uo.bounds),Oe=Object.freeze([D.west*L,D.east*L,D.north*L,D.south*L]),pt=2**yt,oo=pt/2,cr=e=>(e/360*pt+oo-re)*L,ur=e=>(oo*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-ce)*L,fr=e=>Math.atan(Math.sinh(Math.PI*(1-(ce+e/L)/oo)))*180/Math.PI,dr=e=>(e/L+re-oo)*360/pt;function Es(e,t){return[cr(t),ur(e)]}function Ws(e,t){return[fr(t),dr(e)]}function ao(e,t){return re+e+"-"+(ce+t)}function nt(e,t){return ao(Math.floor(e/L),Math.floor(t/L))}const Bs=ao(0,0);function hr(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const o=Number(t[1]),a=Number(t[2]);if(o>=pt||a>=pt)throw new RangeError("Tile outside grid "+e);return[o-re,a-ce]}const Na="/detail-index.pack";function vr(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function mr(e,t,o=Na){let a;return function(){return a??(a=t(o).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(e,s)}).catch(r=>{throw a=void 0,r}))}}var La;const ft=((La=$e)==null?void 0:La[Na])&&mr($e,No);function Ds(){ft==null||ft().catch(()=>{})}function Oa(e){return!$e||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+($e[e]??e.slice(1))}let Ga=!0;queueMicrotask(()=>{Ga=!1});async function No(e,t){var n,r;Ga&&await Promise.resolve(),ft&&!$e[e]&&vr(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await ft(),(r=t==null?void 0:t.signal)==null||r.throwIfAborted());const o=Oa(e),a=await globalThis.fetch(o,t);return!$e||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}function ra(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const yr=3e4;async function Ha(e,t,o=[],a){a==null||a.throwIfAborted();const n=e();let r,s;try{return await new Promise((i,l)=>{a&&(s=()=>l(a.reason),a.addEventListener("abort",s,{once:!0}),a.throwIfAborted()),n.onmessage=({data:c})=>i(c),ra(n,l),r=setTimeout(()=>l(Error("Worker job timed out")),yr),t instanceof Promise?t.then(c=>{n.onmessage&&!(a!=null&&a.aborted)&&n.postMessage(c,o)}).catch(l):t!==void 0&&n.postMessage(t,o)})}finally{s&&a.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,ra(n,null),n.terminate()}}function pr(e){const t=globalThis.__hslBoot,o=Oa(e),a=t==null?void 0:t.get(o);return a&&t.delete(o),a}async function gr(e){const t=await pr(e);if(t)return t;const o=await No(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Oo(e,t,o,a=o){if(![e,t,o,a].every(Number.isFinite)||o<=0||a<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:o,height:a,u:n=>(n-e)/o,v:n=>(n-t)/a,x:n=>e+n*o,z:n=>t+n*a})}const Va=Oo(Oe[0],Oe[2],Oe[1]-Oe[0],Oe[3]-Oe[2]),$s=Oo(-3600,-7800,12e3),_s=Oo(-2150,-1800,5200);function Go(e,t=yt){const o=2**(yt-t);return{size:L*o,scale:o,west:Math.floor((re+e.west/L)/o),north:Math.floor((ce+e.north/L)/o),east:Math.ceil((re+e.x(1)/L)/o),south:Math.ceil((ce+e.z(1)/L)/o)}}function Us(e){const t=Go(e),o=[];for(let a=t.north;a<t.south;a++)for(let n=t.west;n<t.east;n++){const r=n-re,s=a-ce;o.push({key:ao(r,s),u:e.u(r*L),v:e.v(s*L),width:L/e.width,height:L/e.height})}return o}const _t=11,Ns=1024,je=Go(Va,_t),Os=je.size,ke=je.scale,Gs={west:(je.west*ke-re)*L,east:(je.east*ke-re)*L,north:(je.north*ke-ce)*L},wr=Go(Va,_t-1);function Hs(e,t,o){const a=e===_t?je:e===_t-1?wr:null;return!!a&&t>=a.west&&t<a.east&&o>=a.north&&o<a.south}function Za(){const{west:e,north:t,east:o,south:a}=je,n=[];for(let r=e;r<o;r++)for(let s=t;s<a;s++){const i=r*ke-re,l=s*ke-ce;n.push({key:r+"-"+s,dx:i,dz:l})}return n}const xr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...xr,path:2,rail:3,transit:2});const Pt=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Vs=30,Zs=7.5,Xs=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Ys="Street strips",Ks=6,Xa=65536,br=1e3;new Set(Object.values(Pt));const Qs=e=>Math.floor(e/Xa),Js=e=>e%Xa/br;Pt.railway+"",Pt.terminal+"",Pt.kerb+"";const $=L/E,rt=$+1;function ei(e,t,o,a=new Float32Array(rt*rt)){for(let n=0;n<rt;n++)for(let r=0;r<rt;r++)a[n*rt+r]=o(e*L+E*r,t*L+E*n);return a}function sa(e,t,o,a,n){return e+(t-e)*a+(o-e)*n}function ti(e,t,o){const a=Math.floor(t/E)*E,n=Math.floor(o/E)*E,r=(t-a)/E,s=(o-n)/E,i=e(a+E,n),l=e(a,n+E);return r+s<=1?sa(e(a,n),i,l,r,s):sa(e(a+E,n+E),l,i,1-r,1-s)}const te=(D.east-D.west)*$+1,gt=(D.south-D.north)*$+1;function lo(e){const t=new Int8Array(e),o=new Int16Array(gt*te);let a=0;for(let r=0;r<gt;r++){let s=0,i=0;for(let l=r*te;l<(r+1)*te;l++){const c=r?o[l-te]:0;let u=t[a++];u===-128&&(u=t[a++]&255|t[a++]<<8),s=o[l]=s+c-i+u,i=c}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of Za())n.set(r+","+s,Ka(o,r,s));return{heights:o,regions:n}}const Ya=$*ke/4;function Ka(e,t,o,a){const n=Ya+1,r=new Float32Array(n*n);if(!e&&!a)return r.fill(-2);const s=(t-D.west)*$,i=(o-D.north)*$,l=new Int16Array(n+1);l.fill(32767);for(let c=-1;c<n;c++){const u=i+c*4,f=Math.max(u,0),d=Math.min(gt-1,u+4);let m=32767;for(let v=-1;v<n;v++){const h=s+v*4,y=Math.max(h,0),M=Math.min(te-1,h+4);let A=32767;for(let g=f;g<=d;g++){if(a){for(let p=y;p<=M;p++)A=Math.min(A,Ho(a,p,g));continue}const S=g*te+M;for(let p=g*te+y;p<=S;p++)A=Math.min(A,e[p])}const C=Math.min(l[v+1],A);l[v+1]=A,v>=0&&c>=0&&(r[c*n+v]=Math.min(C,m)*.1-2),m=C}}return r}const Mr=Math.ceil(te/8);function Ho(e,t,o){const a=(o>>3)*Mr+(t>>3),n=e.address[a];if(!n)return e.base[a];const r=(o&7)*8+(t&7);return n>0?e.base[a]+e.bytes[(n-1)*64+r]:e.full[(-n-1)*64+r]}const Ve=4,Z=Ve*$+4,q=Z*2+1;(-D.north*$-Z)*te+-D.west*$-Z;const lt=2,Pe=(Ve-lt)*$,Ze=q-Pe,zr=[[Pe,Pe,Ze,Ze]],kr=[[0,0,q,Pe],[0,Pe,Pe,Ze],[Ze,Pe,q,Ze],[0,Ze,q,q]];function Qa(e,t,o=new Int16Array(q*q)){const a=new Int8Array(e);let n=0;for(const[r,s,i,l]of t)for(let c=s;c<l;c++){let u=0,f=0;for(let d=c*q+r,m=c*q+i;d<m;d++){const v=c>s?o[d-q]:0;let h=a[n++];h===-128&&(h=a[n++]&255|a[n++]<<8),u=o[d]=h+u+v-f,f=v}}if(n!==a.length)throw Error("Invalid centre grid");return o}function Sr(e){const t=new Map,o=Ya+1,a=new Float32Array(o*o).fill(-2);for(const{dx:n,dz:r}of Za()){if(n>=Ve||n+ke<=-Ve||r>=Ve||r+ke<=-Ve){t.set(n+","+r,a);continue}const s=a.slice();t.set(n+","+r,s);for(let i=0;i<o;i++){const l=r*$+i*4;if(!(Math.abs(l)>Z-4))for(let c=0;c<o;c++){const u=n*$+c*4;if(Math.abs(u)>Z-4)continue;let f=32767;for(let d=-4;d<=4;d++){const m=(Z+l+d)*q+Z+u;for(let v=m-4;v<=m+4;v++)f=Math.min(f,e[v])}s[i*o+c]=f*.1-2}}}return t}const wt=8,we=new Map,Ut=(e,t)=>(e+32768)*65536+t+32768;let Ja=0;const oi=()=>Ja;function ai(e,t){const o=[],a=new Map;for(const s of e)if(s!=null&&s.treads)for(let i=0;i<s.treads.length;i+=2)for(let l=s.treads[i];l<s.treads[i+1];l+=3){const[c,u,f]=[0,1,2].map(z=>{const x=3*s.index[l+z];return s.xyz.subarray(x,x+3)});if([c,u,f].every(([z,x,T])=>x<Math.max(0,t(z,T))))continue;const d=u[0]-c[0],m=u[2]-c[2],v=f[0]-c[0],h=f[2]-c[2],y=Math.abs(d*h-m*v),M=u[1]-c[1],A=f[1]-c[1],C=Math.hypot(M*h-m*A,y,d*A-M*v);if(y<1e-4||y<.5*C)continue;const g=o.length/9;o.push(...c,...u,...f);const[S,p,k,b]=[Math.min(c[0],u[0],f[0]),Math.max(c[0],u[0],f[0]),Math.min(c[2],u[2],f[2]),Math.max(c[2],u[2],f[2])].map(z=>Math.floor(z/wt));for(let z=S;z<=p;z++)for(let x=k;x<=b;x++){const T=a.get(Ut(z,x));T?T.push(g):a.set(Ut(z,x),[g])}}const n=Float64Array.from(a.keys()),r=new Uint32Array(n.length+1);return[...a.values()].forEach((s,i)=>{r[i+1]=r[i]+s.length}),{xyz:Float32Array.from(o),keys:n,starts:r,list:Uint32Array.from([...a.values()].flat())}}const co=new Map;function ni(e,t){var a;const o=co.get(e);if(o)for(const n of o.keys){const r=(a=we.get(n))==null?void 0:a.filter(s=>s.floor!==o);r!=null&&r.length?we.set(n,r):we.delete(n)}co.delete(e),t&&(co.set(e,t),t.keys.forEach((n,r)=>{const s={floor:t,from:t.starts[r],to:t.starts[r+1]},i=we.get(n);i?i.push(s):we.set(n,[s])})),Ja++}const Ar=(e,t)=>we.has(Ut(Math.floor(e/wt),Math.floor(t/wt)));function en(e,t,o){const a=we.size&&we.get(Ut(Math.floor(e/wt),Math.floor(t/wt)));if(!a)return o;let n=o;for(const{floor:{xyz:r,list:s},from:i,to:l}of a)for(let c=i;c<l;c++){const u=9*s[c],f=r[u],d=r[u+2],m=r[u+3]-f,v=r[u+5]-d,h=r[u+6]-f,y=r[u+8]-d,M=e-f,A=t-d,C=m*y-v*h,g=(M*y-A*h)/C,S=(m*A-v*M)/C;if(g<-1e-6||S<-1e-6||g+S>1.000001)continue;const p=r[u+1]+g*(r[u+4]-r[u+1])+S*(r[u+7]-r[u+1]);p>n&&(n=p)}return n}let Xe;async function Lr(e){if(typeof Worker>"u")return lo(e);try{return await Ha(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?lo(e):lo(await Vo())}}let ae,me,Tr,Ee=te,dt=gt,xt=-D.west*$,no=-D.north*$;async function Vo(e="/terrain.bin"){return gr(e)}let V=!1,bt=!1,It,uo,Lt=0;async function Nt(e){const t=await Vo(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(ae=Qa(t,zr),V=bt=!0):({heights:ae,blocks:me,regions:Xe}=await Lr(t),V=bt=!1),Ee=V?q:te,dt=V?q:gt,xt=V?Z:-D.west*$,no=V?Z:-D.north*$}async function tn(){const e=await Vo("/surround.bin");Qa(e,kr,ae),Xe=void 0,bt=!1,performance.mark("hsl-surround")}async function Fr(){await Rr(),bt&&(It??(It=tn().catch(async()=>{try{await Nt()}finally{It=void 0}})),await It)}function ia(e,t,o=!1){return bt?(!It&&performance.now()>=Lt&&Fr().catch(()=>{Lt=performance.now()+5e3}),e>=-lt&&e<lt&&t>=-lt&&t<lt):!V||e>=-4&&e<4&&t>=-4&&t<4?!0:(!o&&!uo&&performance.now()>=Lt&&(uo=Nt().catch(a=>{uo=null,Lt=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function ri(){return V}async function Cr(){var e,t;if((e=$e)!=null&&e["/centre.bin"])try{await Nt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await tn();return}catch(o){console.warn("Loading full terrain",o)}return Nt()}function Rr(){return Tr??(Tr=Cr().catch(e=>{console.warn("Terrain unavailable",e)}))}function de(e,t){return(me?Ho(me,e,t):ae[t*Ee+e])*.1}function ot(e,t){if(!ae&&!me)return 0;const o=e/E,a=t/E,n=Math.floor(o),r=Math.floor(a),s=o-n,i=a-r,l=n+xt,c=r+no;if(V&&(l<0||c<0||l>=Ee||c>=dt))return 0;const u=Math.max(0,Math.min(Ee-1,l)),f=Math.max(0,Math.min(dt-1,c));if(s===0&&i===0)return de(u,f);const d=l<0||l>=Ee-1?u:u+1,m=c<0||c>=dt-1?f:f+1,v=de(d,f),h=de(u,m);if(s+i<=1){const M=de(u,f);return M+(v-M)*s+(h-M)*i}const y=de(d,m);return y+(h-y)*(1-s)+(v-y)*(1-i)}let he;const si=e=>{he=e};function Zo(e,t,o,a,n,r){if(o===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=ot(e,t),i=en(e,t,s);if(!he)return i;const l=o===void 0?i:Math.max(i,he(e,t,s,o,a,n));if(r===void 0)return l;const c=Math.max(i,he(e,t,s,NaN,NaN,n));return Math.abs(c-r)<Math.abs(l-r)?c:l}const Pr=(e,t)=>Zo(e,t,0,0),ii=(e,t)=>Zo(e,t,NaN,NaN),li=(e,t)=>en(e,t,ot(e,t)),ci=(e,t)=>{var o;return Ar(e,t)||!!((o=he==null?void 0:he.near)!=null&&o.call(he,e,t))};function ui(e,t,o){const a=Pr(e,t);return o>0?Math.max(a,ot(e,t)+o):a+(o||0)}let on,an;const Ir=(e,t,o)=>Zo(e,t,on,an,4,o);function fi(e,t){return on=e,an=t,Ir}function di(){if(V)return ae.slice();const e=new Int16Array(q*q);if(!ae&&!me)return e;for(let t=0;t<q;t++){const o=no-Z+t;if(me)for(let a=0;a<q;a++)e[t*q+a]=Ho(me,xt-Z+a,o);else{const a=o*Ee+xt-Z;e.set(ae.subarray(a,a+q),t*q)}}return e}function hi(e,t){return V&&(Xe??(Xe=Sr(ae))),(Xe==null?void 0:Xe.get(e+","+t))??Ka(V?null:ae,e,t,me)}function st(e,t,o,a,n,r){return n+r<=1?e+(t-e)*n+(o-e)*r:a+(o-a)*(1-n)+(t-a)*(1-r)}function vi(e,t,o){const a=e/E,n=t/E,r=Math.floor(a),s=Math.floor(n),i=a-r,l=n-s,c=.5/E,u=r+xt,f=s+no;if(!ae&&!me||u<0||f<0||u>=Ee-1||f>=dt-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const d=de(u,f),m=de(u+1,f),v=de(u,f+1),h=de(u+1,f+1);return o[0]=st(d,m,v,h,i,l),o[1]=st(d,m,v,h,i+c,l)-st(d,m,v,h,i-c,l),o[2]=st(d,m,v,h,i,l+c)-st(d,m,v,h,i,l-c),!0}const qr=4,nn=2,jr=6,Er=1.125,at=45,rn=Float32Array.from({length:at+1},(e,t)=>jr*Er**t),Wr=Int32Array.from({length:at},(e,t)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*rn[t+1])))),zo=new Int32Array(at+1);for(let e=0;e<at;e++)zo[e+1]=zo[e]+Wr[e];zo[at];rn[at];const sn="https://tiles.openfreemap.org/planet/20261122_124456_pt",mi={type:"vector",tiles:[sn+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:yt};function Br(){const{west:e,east:t,north:o,south:a}=Ua,n=[];for(let r=e;r<t;r++)for(let s=o;s<a;s++)n.push(ao(r,s));return n}function yi(e,t){const{west:o,east:a,north:n,south:r}=Ua;return e>=o&&e<a&&t>=n&&t<r}function pi(e,t){return`${sn}/${yt}/${re+e}/${ce+t}.pbf`}const ct=96,fo=ct;function Dr(e,t=5,o,a){const n=o?o.length:e.length/t,r=a??new Float32Array(Math.ceil(n/fo)*6);for(let s=0,i=0;s<n;s+=fo){let l=1/0,c=1/0,u=1/0,f=-1/0,d=-1/0,m=-1/0;for(let v=s,h=Math.min(s+fo,n);v<h;v++){const y=(o?o[v]:v)*t;l=Math.min(l,e[y]),f=Math.max(f,e[y]),c=Math.min(c,e[y+1]),d=Math.max(d,e[y+1]),u=Math.min(u,e[y+2]),m=Math.max(m,e[y+2])}r[i++]=l-.1,r[i++]=c-.1,r[i++]=u-.1,r[i++]=f+.1,r[i++]=d+.1,r[i++]=m+.1}return r}const Mt=new Ta,Ye=Mt.planes.slice(),ho=new O,vo=new O,la=new O,ca=new O;let ua=!1;const le={table:null,camera:null};let Ot=null,ln=0;const Xo=(e,t)=>!(Ot&&Ot[ln+t/6])&&Yo(e,t);function cn(e,t){if(!(ua&&ho.equals(e.projectionMatrix)&&vo.equals(e.matrixWorldInverse)&&la.equals(t))){ho.copy(e.projectionMatrix),vo.copy(e.matrixWorldInverse),la.copy(t),ca.multiplyMatrices(ho,vo),Mt.setFromProjectionMatrix(ca.multiply(t));for(const o of Mt.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;ua=!0}}let ht=6;function Yo(e,t){for(let o=0;o<ht;o++){const a=Ye[o],n=a.normal;if(n.x*e[t+a.xCorner]+n.y*e[t+a.yCorner]+n.z*e[t+a.zCorner]+a.constant<0)return o&&(Ye[o]=Ye[0],Ye[0]=a),!1}return!0}const ro=16,ye=ro*6;function fa(e,t){const o=t??new Float32Array(Math.floor(e.length/ye)*6);for(let a=0,n=0;n<o.length;a+=ye,n+=6)for(let r=0;r<3;r++){let s=e[a+r],i=e[a+r+3];for(let l=a+r+6;l<a+ye;l+=6)s=Math.min(s,e[l]),i=Math.max(i,e[l+3]);o[n+r]=s,o[n+r+3]=i}return o}function ko(e,t,o,a){for(;o<a;)if(o%ye===0&&o+ye<=a&&!Yo(t,o/ro))o+=ye;else{if(Xo(e,o))break;o+=6}return o}function da(e,t,o,a){for(;o>a;)if(o%ye===0&&o-ye>=a&&!Yo(t,o/ro-6))o-=ye;else{if(Xo(e,o-6))break;o-=6}return o}const gi=(e,t)=>!!le.table&&e.veilAt>=0&&le.table[e.veilAt+t]===1;function un(e,t){return Ot=le.table&&e.veilAt>=0&&e.veilAt+t.length/6<=le.table.length?le.table:null,ln=e.veilAt,Ot}function $r(e,t,o){if(!un(e,t))return!0;cn(le.camera,e.matrixWorld),ht=6;for(let a=0;a<6;a++)Ye[a]=Mt.planes[a];return ko(t,o,0,t.length)<t.length}const ha=new X;function _r(e,t,o){const a=new Wt,n=new Wt,r=new O;for(let s=0;s<o.length;s+=3)a.expandByPoint(ha.fromArray(o,s));for(let s=o.length*ro;s<t.length;s+=3)a.expandByPoint(ha.fromArray(t,s));return n.copy(a),e.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(a).applyMatrix4(r)),s.intersectsBox(n)&&(!le.table||$r(this,t,o))):!1},a}function wi(e,t,o,a=!1){const n=e.geometry,r=fa(t);e.clusters={boxes:t,refits:0};const s=!o&&t.length?_r(e,t,r):null,i=288,l=12,c=1+Math.floor(t.length/((a?l:i)+6)),u=c+(a?9:0);let f=new Int32Array(u),d=new Int32Array(u),m,v,h,y,M,A;function C(g,S){for(;y&&M<y.length;){const p=y[M],k=p[1],b=k+p[2];if(k>=S)break;if(k>g&&(f[h]=g*A,d[h++]=k-g),b>=S)return;g=Math.max(g,b),M++}S>g&&(f[h]=g*A,d[h++]=S-g)}return e.onBeforeRender=function(g,S,p,k,b,z){var Ue,Ne;o==null||o(g,S,p),h=0,v=n.drawRange.count;const x=Math.min(v,((Ue=n.index)==null?void 0:Ue.count)??n.attributes.position.count);if(!x)return;cn(p,this.matrixWorld),ht=0;for(let B=0;B<6;B++){const Te=Mt.planes[B],fe=Te.normal;s&&fe.x*(fe.x>0?s.min.x:s.max.x)+fe.y*(fe.y>0?s.min.y:s.max.y)+fe.z*(fe.z>0?s.min.z:s.max.z)+Te.constant>=0||(Ye[ht++]=Te)}y=n.userData.hidden;const T=un(this,t)||ht;if(!T&&!(y!=null&&y.length)){n.setDrawRange(0,x);return}const R=T?ko(t,r,0,t.length):0;if(R===t.length){n.setDrawRange(0,0);return}const j=T?da(t,r,t.length,R+6):t.length;let se=R/6*ct;const ue=Math.min(x,j/6*ct);if(M=0,y!=null&&y.length&&c+y.length>f.length){const B=c+Math.max(8,y.length*2);f=new Int32Array(B),d=new Int32Array(B)}m=a&&n.index&&!z&&!(b!=null&&b.wireframe)&&!(b!=null&&b.transparent)&&((Ne=g==null?void 0:g.extensions)==null?void 0:Ne.has("WEBGL_multi_draw"))&&g.extensions.get("WEBGL_multi_draw");const Le=p.userData.riding||p.position.y>=500,_e=m?Le?48:l:i;A=m?n.index.array.BYTES_PER_ELEMENT:1;for(let B=R+_e;B<j-6&&T;B+=_e){if(Xo(t,B))continue;const Te=ko(t,r,B+6,j),fe=da(t,r,B,R);B=Te,!(Te-fe<_e)&&(C(se,Math.min(ue,fe/6*ct)),se=Te/6*ct)}C(se,ue),n.setDrawRange(h?f[0]/A:0,h?d[0]:0)},e.onAfterRender=function(g,S,p,k,b,z){try{if(h<2||g.missed)return;if(m){const x=g.getContext(),T=n.index.array.BYTES_PER_ELEMENT===2?x.UNSIGNED_SHORT:x.UNSIGNED_INT;m.multiDrawElementsWEBGL(x.TRIANGLES,d,1,T,f,1,h-1);let R=0;for(let j=1;j<h;j++)R+=d[j];g.info.update(R,x.TRIANGLES,1);return}for(let x=1;x<h;x++)n.setDrawRange(f[x],d[x]),g.renderBufferDirect(p,S,n,b,this,z)}finally{n.setDrawRange(0,v)}},()=>{const g=n.attributes.position;Dr(g.data.array,g.data.stride,n.index.array,t),fa(t,r),e.clusters.refits++}}const va=.6,Ur=60,Ke=new Wt,xe=new Wt,So=new X,pe=new Map,vt=new Set,mo=[],et=new Set,yo=new Ta,Nr=new O;let be,fn,Ko=0,Gt=0,Ht=0,Ao=0,Lo=!1,ma=-1,Vt=-1/0,Tt="",Qe=[],We=[],Or=!0;const po=new X,go=new X;let ya=0,To=60,dn=0;async function xi(){const e=await No("/solids.bin");if(!e.ok)throw Error("solids.bin "+e.status);const t=await e.arrayBuffer(),o=Br();if(t.byteLength!==o.length*(L/qr)**2)throw Error("solids.bin belongs to other tiles");fn=new Set(o),be=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const a=o.map(n=>{const[r,s]=hr(n);return{key:n,column:r,row:s}});be.postMessage({solids:t,tiles:a},[t]),be.onmessage=({data:n})=>{if(Lo=!1,To+=(performance.now()-dn-To)*.3,!(n.epoch!==Ko||n.turn<Ao)){n.meshes=[];for(const[r,s]of pe)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);We=[n,...We].slice(0,2)}},be.onerror=()=>{be=void 0,We=[]}}const hn=(e,t)=>{var o,a;return e.geometry===t.geometry&&e.count===t.count&&e.version===((o=t.instanceMatrix)==null?void 0:o.version)&&e.refits===((a=t.clusters)==null?void 0:a.refits)&&e.pose.equals(t.matrixWorld)};function Gr(e){if(e.isInstancedMesh)return e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Ke);const{geometry:t}=e;t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Ke);const{position:o}=t.attributes;return!t.isInstancedBufferGeometry&&o&&(t.boundingBox||o.count<4e3)&&(t.boundingBox||t.computeBoundingBox(),xe.copy(t.boundingBox).expandByScalar(1),xe.isEmpty()||Ke.intersect(xe)),Ke}function Hr(e){var i;const{clusters:t,matrixWorld:o}=e,a=t?t.boxes.length/6:0,n=new Float32Array((a+1)*6);if(Gr(e).applyMatrix4(o),Ke.min.toArray(n,0),Ke.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=o.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let l=0;l<a*6;l++)n[l+6]=t.boxes[l]+r[12+l%3];else for(let l=0;l<a;l++)xe.min.fromArray(t.boxes,l*6),xe.max.fromArray(t.boxes,l*6+3),xe.applyMatrix4(o),xe.min.toArray(n,l*6+6),xe.max.toArray(n,l*6+9);const s={first:Gt,size:a+1,geometry:e.geometry,count:e.count,version:(i=e.instanceMatrix)==null?void 0:i.version,refits:t==null?void 0:t.refits,pose:new O().copy(o),seen:Vt};return Gt+=a+1,pe.set(e,s),et.add(e),Qe.push({first:s.first,boxes:n}),a+1}function Vr(){let e=0;for(const t of vt)if(vt.delete(t),pe.has(t)||(e+=Hr(t)),e>3e3)break}function Fo(e,t){pe.delete(e),Ht+=t.size,et.delete(e),e.veilAt=-1}function Zr(e,t){Vt=t,e.traverse(o=>{if(!o.isMesh||!o.frustumCulled||!o.geometry)return;const a=pe.get(o);if(a){if(a.seen=t,hn(a,o)||(Fo(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=t,vt.add(o)});for(const[o,a]of pe)a.seen!==t&&Fo(o,a);for(const o of vt)o.veilAsked!==t&&vt.delete(o);Ht>2e4&&Ht>Gt/2&&Xr()}function Xr(){for(const[e,t]of pe)Fo(e,t);Ko++,Gt=Ht=0,Qe=[],We=[]}function bi(e,t,o,a,n){if(!be)return;const r=n-ya;r>0&&(r<200&&po.distanceTo(e)<4?go.lerp(So.copy(e).sub(po).divideScalar(r),.3):go.set(0,0,0),po.copy(e),ya=n);const s=[...a].filter(h=>fn.has(h)),i=s.join(),l=i!==Tt;if(l&&Tt&&!Tt.split(",").every(h=>s.includes(h))&&(We=[],Ao++),Lo||e.y>Ur)return;(ma!==o||n-Vt>2e3)&&n-Vt>300&&(ma=o,Zr(t,n)),Vr();const c=So.copy(go).multiplyScalar(To+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=e.x+c.x,d=e.z+c.z,m=e.y+Math.max(0,c.y)+va,v=We[0];!l&&!Qe.length&&v&&Math.hypot(v.x-f,v.z-d)<.35*nn&&v.top>=e.y+Math.max(0,c.y)&&v.top<e.y+3*va||(Lo=!0,dn=n,be.postMessage({epoch:Ko,turn:Ao,x:f,top:m,z:d,things:Qe,standing:l?s:void 0},Qe.map(({boxes:h})=>h.buffer)),Tt=i,Qe=[])}const Co=[];function Yr(e){var t;yo.setFromProjectionMatrix(Nr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);for(const o of et)o.visible&&(((t=o.intersectsFrustum)==null?void 0:t.call(o,yo))??yo.intersectsObject(o))&&Co.push(o)}const Kr=({x:e,top:t,z:o},a)=>Math.hypot(a.x-e,a.z-o)<=nn&&a.y<=t;function Qr(e,t,o){var r,s;const a=So.setFromMatrixPosition(t.matrixWorld),n=be&&Or&&!((r=e.absent)!=null&&r.call(e))&&We.find(i=>Kr(i,a));if(!n||a.y<ot(a.x,a.z))return o();for(const i of n.meshes){const l=pe.get(i);!i.visible||!l||et.has(i)||!hn(l,i)||((s=e.knows)==null?void 0:s.call(e,i))===!1||(i.visible=!1,mo.push(i))}et.size&&Yr(t),le.table=n.hidden,le.camera=t;try{return o()}finally{for(le.table=null;mo.length;)mo.pop().visible=!0;for(const i of Co)et.delete(i)&&(i.veilAt=pe.get(i).first+1);Co.length=0}}const pa=new WeakSet;let ga=-1/0;async function Jr(e,t,o=4e3){var n;const a=performance.now()+o;for(let r;(r=performance.now())<a&&e.info.programs.includes(t);){if(pa.has(t))return!0;r-ga>6&&t.isReady()&&(ga=r,t.getUniforms()&&pa.add(t)),(n=e.adopt)==null||n.call(e),await new Promise(requestAnimationFrame)}return!1}async function mt(e,t,o,a){const n=e.getRenderTarget();e.setRenderTarget(a);try{for(const r of t)e.compile(r,o)}finally{e.setRenderTarget(n)}await Promise.all(t.map(({material:r})=>Jr(e,e.properties.get(r).currentProgram)))}class es extends On{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const zt=new es;let Zt=0;function St(){Zt++}const Mi=()=>Zt;zt.addEventListener("childadded",St);zt.addEventListener("childremoved",St);const ts=24;function os(){return ge.value?18:34}const ie=new X;function as(e,t,o,a,n){const r=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*l;ie.subVectors(e.position,t);const u=Math.abs(ie.x*r[0]+ie.y*r[1]+ie.z*r[2]),f=Math.abs(ie.x*r[4]+ie.y*r[5]+ie.z*r[6]),d=Math.abs(ie.x*r[8]+ie.y*r[9]+ie.z*r[10]),m=(e.position.y-150)/c-d;return Math.max(o*(u/i+d),a*(f/l+d))<2*(n-2)*m}function ns(){}function rs({child:e}){e.updateMatrixWorld(!0),St()}function zi(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=ns,e.addEventListener("childadded",rs),e.addEventListener("childremoved",St)}let w;function wa(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?ze:Bt,e.blendDstAlpha=t?Bt:ze}const xa=new Do;function vn(){const e=new Jt(1,1,{depthTexture:new Fa(1,1,Gn),minFilter:ne,magFilter:ne}),t=new Ca;t.setAttribute("position",new Ra([-1,-1,0,3,-1,0,-1,3,0],3));const o=new $o(t,new eo({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Dt},border:{value:0},cubic:{value:!1},toOld:{value:new O},toNew:{value:new O},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Hn,alphaToCoverage:!0,blending:Pa,blendSrc:ze,blendDst:Bt,blendSrcAlpha:Bt,blendDstAlpha:ze}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,o.userData.vital=!0,{copy:o,target:e,projection:new O,view:new O,stamp:-1/0,lens:new Vn,eye:new X,orientation:new Ia,previous:new O,current:new O,remaining:0}}async function ki(e,t,o,a){w||(w=vn(),t.add(w.copy)),a!==null&&await mt(e,[w.copy],o,w.target),a!==void 0&&await mt(e,[w.copy],o,a)}function Si(e){w!=null&&w.borrowed&&w.full===e&&(w.version=-1)}function ba(e,t,o,a,n){const{copy:r,target:s}=w,{uniforms:i}=r.material;try{e.setRenderTarget(a||s);const l=e.getClearAlpha();e.getClearColor(xa),e.setClearColor(0,0);try{Qr(e,o,()=>e.render(zt,o))}finally{e.setClearColor(xa,l)}a&&!n&&(e.setRenderTarget(s),i.image.value=a.texture,i.depths.value=a.depthTexture,r.visible=!0,wa(r.material,!0),e.render(r,t))}catch(l){throw w.version=-1,l}finally{e.setRenderTarget(a),r.visible=!1,wa(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function Ai(e,t,o,a,n=null,r=!1,s=490,{width:i,height:l,part:c,renew:u}=e.domElement){var T;w||(w=vn(),t.add(w.copy));const{copy:f,target:d,projection:m,view:v}=w,h=f.material.uniforms,y=!!n&&r,M=n?r?os():0:ge.value?0:ts,A=i+2*M,C=l+2*M,g=n?i:A,S=n?l:C,p=w.full===n&&w.day===ge.value&&w.sky===De()&&w.version===Zt&&w.border===M&&d.width===g&&d.height===S&&m.equals(o.projectionMatrix)&&a>=w.stamp,k=p&&v.equals(o.matrixWorldInverse),b=M?w.lens:o;if(M&&!k){b.copy(o,!1);const R=b.projectionMatrix.elements;R[0]*=i/A,R[5]*=l/C,R[8]*=i/A,R[9]*=l/C,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),w.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const z=r&&o.position.y>=500&&!((T=o.view)!=null&&T.enabled)&&(!!n||!ge.value),x=z&&p&&!k&&w.remaining>0&&a-w.stamp<37&&Math.abs(w.orientation.dot(o.quaternion))>.99999999&&w.eye.distanceTo(o.position)*l*o.projectionMatrix.elements[5]<(n?2*(M-2):40)*(o.position.y-150)&&as(o,w.eye,i,l,M);h.fresh.value=!x,h.border.value=M,h.cubic.value=y&&ge.value,x?(w.remaining--,h.toOld.value.multiplyMatrices(w.previous,w.current.invert()),h.toNew.value.copy(h.toOld.value).invert()):k&&c&&n&&!M&&a-w.stamp<s?(u(c,o,w.lens,[n,d],i,l,()=>ba(e,o,w.lens,n,!1)),e.setRenderTarget(n)):(!k||a-w.stamp>=s)&&(w.borrowed=y,w.border=M,d.setSize(g,S),h.inverseSize.value.set(1/A,1/C),w.remaining=z?2:0,w.eye.copy(o.position),w.orientation.copy(o.quaternion),w.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),w.full=n,w.day=ge.value,w.sky=De(),w.stamp=a,w.version=Zt,m.copy(o.projectionMatrix),v.copy(o.matrixWorldInverse),ba(e,o,b,n,y)),y&&(e.setRenderTarget(d),h.image.value=n.texture,h.depths.value=n.depthTexture,f.material.uniformsNeedUpdate=!0),zt.visible=!1,f.visible=!0;try{return e.render(t,o),y?d:n}finally{zt.visible=!0,f.visible=!1}}const Li=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ti=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,mn=19,Fi=e=>e===mn?1.42:2.11,yn=3,pn={value:[0,1,0]},so=new qa(1,1);so.deleteAttribute("uv");so.deleteAttribute("normal");const gn=new eo({uniforms:{season:In,crownRay:pn},depthTest:!1,depthWrite:!1,transparent:!0,side:_o,blending:Pa,blendSrc:ze,blendDst:ze,blendSrcAlpha:ze,blendDstAlpha:ze,vertexShader:`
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
gl_Position=center.y<-50.||genus==${mn}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function ss(){const e=new ja(so,gn,1);return e.setColorAt(0,new Do),e.frustumCulled=!1,e}function Ci(e){const t=new ja(so,gn,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(yn),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const oe=65;let N=qt[0],Xt=2048,Ie=512;const Y=new Ea(-1,1,-1,1,1,600);Y.layers.set(1);Y.up.set(0,0,-1);const Fe=Y.clone();Fe.layers.set(yn);const Qo=new Wa({side:_o});Qo.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const it=e=>new Jt(Xt,Xt,{format:to,type:Ba,minFilter:ne,magFilter:ne,depthBuffer:!1,...e}),wn=new Ca;wn.setAttribute("position",new Ra([-1,-1,0,3,-1,0,-1,3,0],3));const is="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function io(e,t){const o=new $o(wn,new eo({vertexShader:is,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return o.frustumCulled=!1,o}const kt=new $t(new Uint16Array(oe*oe),oe,oe,to,Ba);kt.minFilter=kt.magFilter=ne;const I={city:{value:null},shade:{value:null},ground:{value:kt},leap:{value:new X},level:{value:0},base:{value:0},metre:{value:1/N},ray:{value:ee.sunRay.value},power:{value:new X},air:{value:new X}},Jo=io(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:I.shade,leap:I.leap}),ea=io(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(oe-1)/oe}+${.5/oe},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${qn}.,floorY+1.2);
float own=roof(at);
if(level>${jt-1.5}){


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
}`,I),xn=e=>io(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:I.shade,metre:I.metre}),ta=xn("min"),oa=xn("max"),Se=new Zn,aa=io(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:I.shade}),bn=ss();let F,Mn,zn,Ro=!0,kn=0,W=0,U=0,G,Yt=-1,Ge,ut;function Sn(){Ro=!0,kn=performance.now()}function An(e){Bo()&&(Xt=1024,Ie=256);const t=()=>new Jt(Ie*Et,Ie*jt/Et,{depthBuffer:!1,minFilter:ne,magFilter:ne});F={city:it({depthBuffer:!0,minFilter:na,magFilter:na}),shades:[it(),it()],houses:it(),shown:it({format:Da}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Je.cityFrame.value.w=0,W=U=0,Yt=-1,qe=void 0,Sn()}),Mn=mt(e,[Jo,ta,oa],Se,F.shades[0]).then(()=>mt(e,[ea],Se,F.glow[0])).then(()=>mt(e,[aa,bn],Se,F.shown)).then(()=>{zn=!0})}function Ri(e){return F||An(e),{linked:Mn,camera:Se,casters:{material:Qo,camera:Y,target:F.city},draws:[[Jo,F.houses],[ta,F.houses],[oa,F.houses],[ea,F.glow[0]],[aa,F.shown],[bn,F.shown]]}}let ve,Q,qe;const wo=(e,t)=>e.every((o,a)=>o===t[a]);function Pi(e,t=2500){return Q==null||Q(),ve=e,new Promise(o=>{const a=setTimeout(()=>Q==null?void 0:Q(),t);Q=()=>{clearTimeout(a),ve=Q=void 0,o()}})}const ls=()=>qe&&ee.dayMix.value===1&&wo(qe.ray,ee.sunRay.value)&&wo(qe.sun,ee.sunLight.value)&&wo(qe.air,ee.skyLight.value),tt=4;function cs(e,t=N){const o=e%tt,a=Math.floor(e/tt),n=t/tt,r=o*n-t/2,s=t/2-a*n;return{column:o,row:a,left:r,right:r+n,bottom:s,top:s-n}}function us(e,t){const o=Math.floor(ot(e,t)/5)*5-5;G={x:e-N/2,z:t-N/2,size:N,base:Math.max(-4,Math.min(o,0))};for(let a=0,n=0;a<oe;a++)for(let r=0;r<oe;r++,n++)kt.image.data[n]=Xn.toHalfFloat(ot(G.x+r*N/(oe-1),G.z+a*N/(oe-1)));kt.needsUpdate=!0,Y.position.set(e,400,t),Y.lookAt(e,0,t),Y.updateMatrixWorld(),I.metre.value=1/N}function fs(e,t,o){const{column:a,row:n,left:r,right:s,bottom:i,top:l}=cs(o),c=Xt/tt;Object.assign(Y,{left:r,right:s,bottom:i,top:l}),Y.updateProjectionMatrix();const{overrideMaterial:u,background:f}=t,d=e.getClearColor(new Do),m=e.getClearAlpha();t.overrideMaterial=Qo,t.background=null,e.setClearColor(0,1),F.city.viewport.set(a*c,n*c,c,c),F.city.scissor.copy(F.city.viewport),F.city.scissorTest=!0,e.setRenderTarget(F.city);try{e.render(t,Y)}finally{e.setClearColor(d,m),Object.assign(t,{overrideMaterial:u,background:f})}}function ds(e){for(const[t,o,a]of[[ta,F.city,F.shades[0]],[oa,F.shades[0],F.houses]]){const n=I.shade.value;I.shade.value=o.texture,e.setRenderTarget(a),e.render(t,Se),I.shade.value=n}}function hs(){Yt=ve?-1:De(),qe=ve;const e=ve??{ray:ee.sunRay.value,sun:ee.sunLight.value,air:ee.skyLight.value};I.ray.value=[...e.ray],I.city.value=F.houses.texture,I.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),I.air.value.set(...e.air).multiplyScalar(.34),I.base.value=G.base}function vs(e){const[t,o,a]=I.ray.value,n=Math.max(.001,Math.hypot(t,a)),r=Math.max(.02,o)/n,s=G.size/qt[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let l=U?I.shade.value:F.houses.texture;const[c,u]=F.shades;for(const f=Math.min(i,U+2);U<f;U++){const d=U,m=i-1-d&1?c:u,v=s*2**d;I.shade.value=l,I.leap.value.set(t/n*v/G.size,a/n*v/G.size,v*r),e.setRenderTarget(m),e.render(Jo,Se),l=m.texture}return I.shade.value=l,U<i?!1:(U=0,!0)}function ms(e,t){const{autoClear:o}=e,{background:a}=t,{size:n}=G;Object.assign(Fe,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Fe.position.copy(Y.position),Fe.quaternion.copy(Y.quaternion),Fe.updateMatrixWorld(),Fe.updateProjectionMatrix(),pn.value=I.ray.value,e.setRenderTarget(F.shown),e.render(aa,Se),e.autoClear=!1,t.background=null;try{e.render(t,Fe)}finally{e.autoClear=o,t.background=a}}function Po(e){const t=[900,2e3];let o=qt.indexOf(N);for(;o<t.length&&e>t[o]*1.1;)o++;for(;o&&e<t[o-1]*.9;)o--;return qt[o]}function Ma(e,t,o){const a=e-t,n=Math.abs(a)<1.5*o?.75*a:0;return Math.round((e+n)/o*4)*o/4}let Io=!1;function Ii(e,t,o,a,n,r,s){s?{x:o,z:a,range:n}=s:Io&&Math.max(Math.abs(o-Ge),Math.abs(a-ut))>N/8&&(W=U=0),Io=!!s,W&&Po(n)!==N&&(W=U=0);for(let i=0;i<3;i++)if(ps(e,t,o,a,n,r),!W||!Je.cityFrame.value.w||Je.cityFrame.value.w===1/N)return}function ys(e,t,o){const a=o/2/L,n=e/L,r=t/L;return ia(n-a,r-a)&&ia(n+a,r+a)}function ps(e,t,o,a,n,r){if(!ee.dayMix.value&&!ve||!W&&!ys(o,a,Po(n))||(F||An(e),!zn)||Io&&W===2+jt)return;const s=e.getRenderTarget();if(!W){const i=Po(n),l=i/16,c=Ge===void 0||i!==N||Math.max(Math.abs(o-Ge),Math.abs(a-ut))>l,u=performance.now()-kn>(G?400:0);if(r&&G&&i===N)return;if(Ro&&u||c)c&&(Ge=Ma(o,Ge,l),ut=Ma(a,ut,l),N=i),Ro=!1,W=1;else if(ve?qe!==ve:Yt!==De()){if(!ve&&ls())return void(Yt=De());W=2}else return void(Q==null?void 0:Q())}if(W===1)U||us(Ge,ut),fs(e,t,U),++U===tt*tt&&(U=0,ds(e),W=2);else if(W===2)U||hs(),vs(e)&&(W=3);else{const i=W-3,l=F.glow[1];I.level.value=i;const c=i%Et,u=Math.floor(i/Et);l.viewport.set(c*Ie,u*Ie,Ie,Ie),e.setRenderTarget(l);const f=e.autoClear;e.autoClear=!1,e.render(ea,Se),e.autoClear=f,++W===3+jt&&(W=0,F.glow.reverse(),Je.cityGlow.value=l.texture,ms(e,t),Je.cityShade.value=F.shown.texture,Je.cityFrame.value.set(G.x,G.z,G.base,1/G.size),St())}e.setRenderTarget(s)}const gs=3,ws=3,Be=gs*ws,Kt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Be*4)},castBody:{value:new Float32Array(Be*4)},castRoof:{value:new Float32Array(Be*4)}},xs=`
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
}`;function qi(){Kt.castCount.value=0,Kt.castTop.value=-1e4}const za=3.27;function ji({x:e,z:t,yaw:o,level:a,slope:n,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:f,castRoof:d}=Kt,m=s.length/2,v=Math.tan(n),h=s.rail;c.value=Math.max(c.value,a+za+m*Math.abs(v));const y=h?[-m,h.front.pivot,h.rear.pivot,m]:[-m,m];for(let M=1;M<y.length&&l.value<Be;M++){const A=(y[M-1]+y[M])/2,C=(y[M]-y[M-1])/2,g=er(h,A),S=g&&(r==null?void 0:r[g.lane])||0,p=(g==null?void 0:g.pivot)??0,k=Math.sin(S)*(A-p),b=Math.cos(S)*(A-p)+p,z=Math.cos(o),x=Math.sin(o),T=4*l.value++;u.value.set([e+z*k+x*b,t-x*k+z*b,Math.cos(o+S),Math.sin(o+S)],T),f.value.set([s.width/2,C,a-b*v,v],T),d.value.set([za,Math.hypot(s.width/2,C),i,0],T)}}const P=new Ea(-1,1,1,-1,.5,2400),qo=new X,Ln=new Ia;P.layers.set(1);let ka;function bs(){if(ka===De())return;ka=De();const[e,t,o]=ee.sunRay.value;qo.set(e,Math.max(t,.05),o).normalize(),P.position.copy(qo),P.lookAt(0,0,0),Ln.copy(P.quaternion).invert(),Ae=!0}const Tn=new Wa({side:_o,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ce={sunScroll:{value:new Dt},sunDepth:{value:null},sunMatrix:{value:new O},sunParams:{value:new X(0,0,0)},sunSoft:{value:new Dt},...Kt},Ei=`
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
${xs}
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
`;function Ms(e,t,o,a,n){const r=e>0?8-e:0,s=t>0?8-t:0;e&&Sa(r,0,Math.abs(e),8,o,a,n),t&&Sa(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),o,a,n)}function Sa(e,t,o,a,n,r,s){for(let i=t;i<t+a;){const l=i+r&7,c=Math.min(8-l,t+a-i);for(let u=e;u<e+o;){const f=u+n&7,d=Math.min(8-f,e+o-u);s(u,i,f,l,d,c),u+=d}i+=c}}let Ft,Ct,Aa,jo=850,Fn=!1;function Cn(){const e=Bo()?1024:2048,t=new Fa(e,e,Yn);return t.wrapS=t.wrapT=Mo,t.compareFunction=Kn,t.magFilter=t.minFilter=ne,new Jt(e,e,{format:to,depthTexture:t})}const Wi=()=>({material:Tn,camera:P,target:_??Cn()});let _,Ae=!0,Eo,Wo,Re;const Me=new X;function Bi(e=!1){e||Sn(),Ae=!0}function Di(e,t,o,a,n,r=!1){const s=Ce.sunParams.value,i=jn(),l=ge.value&&ee.sunLight.value[0]>0;if(s.z=l?1-$a.smoothstep(n,i?850:1900,i?1550:3e3):0,!s.z)return;bs();const c=Fn&&n<jo;if(r&&_&&Re&&!c&&!Ae)return;_||(_=Cn(),_.width===1024&&(jo=1300),s.x=1/_.width,e.domElement.addEventListener("webglcontextrestored",()=>{Ae=!0}));const u=n<86||Re===160&&n<116,f=n>440||Re===1024&&n>=300,d=!i&&_.width>=2048&&n>(Re===2048?620:760),m=u?160:d?2048:f?1024:448,v=m/8;Me.set(o,18,a).applyQuaternion(Ln);const h=Math.round(Me.x/v)*v,y=Math.round(Me.y/v)*v;!Ae&&!c&&Eo===h&&Wo===y&&Re===m||zs(e,t,h,y,m,n)}function zs(e,t,o,a,n,r){const s=Ce.sunParams.value,i=n/8,l=(o-Eo)/i,c=(a-Wo)/i,u=!Ae&&n===Re&&n>=1024&&Math.abs(o-Ft)<=n&&Math.abs(a-Ct)<=n&&r>=jo&&Math.abs(Me.z-Aa)<400&&Math.abs(l)+Math.abs(c)===1;u||(Ft=o,Ct=a,Aa=Me.z,P.far=n>1024?6400:2400,Me.set(o,a,Me.z).applyQuaternion(P.quaternion),P.position.copy(Me).addScaledVector(qo,P.far/2),P.updateMatrixWorld());const f=(o-Ft)/i&7,d=(a-Ct)/i&7,m=o-Ft-n/2,v=a-Ct-n/2,h=_.width/8;function y(S,p,k,b){P.left=m+S*i,P.bottom=v+p*i,P.right=P.left+k*i,P.top=P.bottom+b*i,P.updateProjectionMatrix()}function M(S,p,k,b,z,x){y(S,p,z,x),_.viewport.set(k*h,b*h,z*h,x*h),_.scissor.copy(_.viewport),_.scissorTest=u,e.setRenderTarget(_),e.render(t,P)}Ae=!1;const A=e.getRenderTarget(),C=t.overrideMaterial,g=t.background;try{t.background=null,t.overrideMaterial=Tn,u?Ms(l,c,f,d,M):M(0,0,0,0,8,8),y(0,0,8,8),Ce.sunScroll.value.set(f/8,d/8),s.y=n/_.width*1.35,n>448||En("soft")?Ce.sunSoft.value.set(0,0):Ce.sunSoft.value.set(.42/n,16/(P.far-P.near)),Ce.sunMatrix.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Fn=u,Eo=o,Wo=a,Re=n,Ce.sunDepth.value=_.depthTexture}catch(S){throw Ae=!0,S}finally{e.setRenderTarget(A),t.overrideMaterial=C,t.background=g}}const Rn={value:new _a},At=[.905,-.426,5.2];let H=At,J=At,K=At[2],xo;function Pn(){Rn.value.set(J[0],J[1],(.003+.00512*K)/.0296,Math.sqrt(K/At[2]))}Pn();function $i({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){H=At;return}const o=e*Math.PI/180;H=[...Number.isFinite(e)&&t>0?[-Math.sin(o),Math.cos(o)]:J.slice(0,2),Math.min(18,Math.max(0,t))]}function ks(e){const t=xo===void 0?1/0:Math.min(.1,Math.max(0,e-xo));if(xo=e,J===H&&K===H[2])return!1;const o=J[0]*H[0]+J[1]*H[1]<.985,a=o?0:H[2];return K+=Math.min(Math.abs(a-K),1.6*t)*Math.sign(a-K),t===1/0&&(K=H[2]),(!o||!K||t===1/0)&&(o?J=H:K===H[2]&&(H=J=[J[0],J[1],K])),Pn(),J===H&&K===H[2]}const Ss=`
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
`,bo=4,He={seaIce:_n,seaWind:Rn,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:bo},()=>new _a)},bends:{value:new Float32Array(bo)},speeds:{value:new Float32Array(bo)},boatCount:{value:0}};function _i(e,t,o){ks(Un.value)&&Nn();let a=0;for(const n of e){if(n.mode!=="ferry"||Math.hypot(t-n.x,o-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(He.ferries.value[a].set(n.x,n.z,-Math.sin(r),Math.cos(r)),He.bends.value[a]=n.bend||0,He.speeds.value[a]=$a.smoothstep(n.speed||0,.35,5.6),++a===He.ferries.value.length)break}He.boatCount.value=a}const As=`
uniform vec3 skyFire;
${Bn}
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
`;async function Ls(){try{return await Ha(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Ui(e){const t=new $t(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=Mo,t.generateMipmaps=!0,t.anisotropy=Bo()?1:2,t.magFilter=ne,t.minFilter=Qn,t.needsUpdate=!0,He.waveField.value=t,Ls().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=new $t(o,256,256,to);n.wrapS=n.wrapT=Mo,n.generateMipmaps=!0,n.magFilter=ne,n.minFilter=Jn,n.needsUpdate=!0;const r=new $o(new qa(2,2),new eo({depthWrite:!1,uniforms:{daylight:ge,grain:{value:n},...$n},vertexShader:`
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
      ${Ss}
      ${As}
      ${Dn}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,r.userData.first=!0,e.add(r),n}const Rt=192,Qt=new $t(new Uint8Array(Rt*Rt*4),Rt,Rt,Da);Qt.minFilter=Qt.magFilter=ne;Qt.needsUpdate=!0;const Ni={lampField:{value:Qt},lampCorner:{value:new Dt(1e6,1e6)}},Oi={points:null,count:0},Gi={walls:new Map,doors:new Map,stale:!1},Hi=`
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
`;function Ts({crop:e,yaw:t,pitchX:o,pitchZ:a,canopies:n,groups:r,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:d}=e,m=u*d,v=f*d,h=nt(l,c);if(nt(l+m,c+v)!==h)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||nt(i.x,i.z)!==h||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const y=[],M=Math.cos(t),A=Math.sin(t);for(const[p,k,b,z="south"]of r){const x=b.split("/");if(z!=="north"&&z!=="south")throw Error("Invalid stall facing");x.forEach((T,R)=>{for(let j=0;j<T.length;j++){const se=T[j];if(se===" ")continue;const ue=n[se];if(!ue||!["produce","textiles"].includes(ue.goods))throw Error("Unknown stall design "+se);const Le=(j-(T.length-1)*.5)*o,_e=(R-(x.length-1)*.5)*a,Ue=l+p*d+Le*M+_e*A,Ne=c+k*d+_e*M-Le*A;if(!(Ue>=l&&Ue<l+m&&Ne>=c&&Ne<c+v))throw Error("Stall outside market crop");const B=R===0&&(x.length>1||z==="north")?-1:1;y.push({x:Ue,z:Ne,canopy:ue,yaw:t,front:B,heading:t+(B<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const p of s){const[k,b,z,x]=p;if(p.length!==6||!p.every(Number.isFinite)||k===z&&b===x)throw Error("Invalid market lane");if(nt(k,b)!==h||nt(z,x)!==h)throw Error("Market lane outside tile")}function C(p,k,b,z,x){const T=x+Math.abs(b),R=x+Math.abs(z);if(p+T<=l||k+R<=c||p-T>=l+m||k-R>=c+v)return!1;const j=x*(Math.abs(b)+Math.abs(z));for(const se of y){const ue=se.x-p,Le=se.z-k;if(Math.abs(ue)<T&&Math.abs(Le)<R&&(!j||Math.abs(ue*z-Le*b)<j))return!0}return!1}function g(p,k,b=1.92){return C(p,k,0,0,b)}function S({x:p,z:k,dx:b,dz:z,offset:x,length:T}){const R=b*T/2,j=z*T/2;return C(p+z*x+R,k-b*x+j,R,j,2.4)}return{tile:h,frame:{x:l,z:c,width:m,depth:v},apron:i,yaw:t,stalls:y,lanes:s,obstructed:g,crossesStalls:S}}const Fs={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Vi=Ts(Fs);export{Oi as $,dr as A,fr as B,ur as C,cr as D,hr as E,ui as F,oi as G,Pr as H,gi as I,Pt as J,Xa as K,Xs as L,Ks as M,Bs as N,Ys as O,wi as P,br as Q,Vs as R,Zs as S,Qs as T,Js as U,Fs as V,fi as W,ra as X,Kt as Y,xs as Z,Mi as _,Pi as a,Di as a$,Gi as a0,Va as a1,nt as a2,ei as a3,Es as a4,zt as a5,Ws as a6,$i as a7,He as a8,Oo as a9,Ns as aA,pr as aB,ri as aC,Os as aD,hi as aE,Ya as aF,Dr as aG,le as aH,$ as aI,vi as aJ,ci as aK,Li as aL,Ci as aM,ce as aN,re as aO,Gs as aP,li as aQ,gr as aR,Fi as aS,St as aT,ia as aU,si as aV,zi as aW,Ds as aX,Ui as aY,Rr as aZ,bi as a_,mi as aa,Hs as ab,Oa as ac,pt as ad,ii as ae,$s as af,_s as ag,Us as ah,Oe as ai,Ai as aj,os as ak,Si as al,Qr as am,ki as an,qs as ao,bo as ap,qi as aq,ji as ar,js as as,mr as at,D as au,yi as av,pi as aw,mn as ax,Za as ay,ke as az,Ss as b,Ii as b0,_i as b1,xi as b2,Ri as c,Ei as d,Ce as e,Hi as f,No as g,ot as h,Zo as i,ao as j,Vi as k,Ni as l,ti as m,As as n,Ti as o,Jr as p,Rn as q,mt as r,Wi as s,L as t,Fr as u,ai as v,Ha as w,ni as x,Bi as y,di as z};
