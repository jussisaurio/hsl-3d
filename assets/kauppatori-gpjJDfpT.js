import{b as xe,I as De,i as In,s as te,R as It,o as Bo,T as jn,V as jt,e as ut,W as qt,X as qn,Y as En,Z as Wn,n as Bn,$ as Dn,j as $n,a0 as _n,w as Un,J as Nn}from"./three-D0BUVBJE.js";import{a as Ta,M as G,cE as Et,g as Y,V as Do,C as $o,co as On,b as Kt,K as re,ai as Ca,am as Gn,aa as Fa,an as Ra,ac as _o,a8 as Jt,z as ke,Z as Wt,aT as Pa,aN as Hn,a9 as Bt,cz as Ia,au as Zn,b0 as ja,D as Uo,cm as qa,ap as Ea,cF as Wa,az as Dt,bc as Qt,H as Ba,cC as Vn,cR as Xn,ax as Da,T as na,cf as $a,aF as Yn,I as bo,a0 as Kn,L as Jn,cS as Qn}from"./core-DWkOksyo.js";import $e from"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import{h as er}from"./coach-_CHf2vE4.js";const tr=14,or=9327,ar=4742,nr=1216,rr=16,sr=2,ir={west:-4,east:4,north:-3,south:4},lr={west:-23,east:17,north:-22,south:10},No={zoom:tr,originX:or,originZ:ar,tileSize:nr,terrainStep:rr,roofStep:sr,bundledBounds:ir,bounds:lr},{zoom:yt,originX:se,originZ:fe,tileSize:L,terrainStep:W,roofStep:qs}=No,_a=Object.freeze(No.bundledBounds),Es=L/2,_=Object.freeze(No.bounds),Ne=Object.freeze([_.west*L,_.east*L,_.north*L,_.south*L]),pt=2**yt,eo=pt/2,cr=e=>(e/360*pt+eo-se)*L,ur=e=>(eo*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-fe)*L,fr=e=>Math.atan(Math.sinh(Math.PI*(1-(fe+e/L)/eo)))*180/Math.PI,dr=e=>(e/L+se-eo)*360/pt;function Ws(e,t){return[cr(t),ur(e)]}function Bs(e,t){return[fr(t),dr(e)]}function to(e,t){return se+e+"-"+(fe+t)}function at(e,t){return to(Math.floor(e/L),Math.floor(t/L))}const Ds=to(0,0);function hr(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const o=Number(t[1]),a=Number(t[2]);if(o>=pt||a>=pt)throw new RangeError("Tile outside grid "+e);return[o-se,a-fe]}const Ua="/detail-index.pack";function vr(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function mr(e,t,o=Ua){let a;return function(){return a??(a=t(o).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(e,s)}).catch(r=>{throw a=void 0,r}))}}var La;const ft=((La=$e)==null?void 0:La[Ua])&&mr($e,oo);function $s(){ft==null||ft().catch(()=>{})}function Na(e){return!$e||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+($e[e]??e.slice(1))}let Oa=!0;queueMicrotask(()=>{Oa=!1});async function oo(e,t){var n,r;Oa&&await Promise.resolve(),ft&&!$e[e]&&vr(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await ft(),(r=t==null?void 0:t.signal)==null||r.throwIfAborted());const o=Na(e),a=await globalThis.fetch(o,t);return!$e||!a.ok||o===e||!o.endsWith(".pack")?a:new Response(a.body.pipeThrough(new DecompressionStream("gzip")))}function ra(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const yr=3e4;async function Ga(e,t,o=[],a){a==null||a.throwIfAborted();const n=e();let r,s;try{return await new Promise((i,l)=>{a&&(s=()=>l(a.reason),a.addEventListener("abort",s,{once:!0}),a.throwIfAborted()),n.onmessage=({data:c})=>i(c),ra(n,l),r=setTimeout(()=>l(Error("Worker job timed out")),yr),t instanceof Promise?t.then(c=>{n.onmessage&&!(a!=null&&a.aborted)&&n.postMessage(c,o)}).catch(l):t!==void 0&&n.postMessage(t,o)})}finally{s&&a.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,ra(n,null),n.terminate()}}function pr(e){const t=globalThis.__hslBoot,o=Na(e),a=t==null?void 0:t.get(o);return a&&t.delete(o),a}async function gr(e){const t=await pr(e);if(t)return t;const o=await oo(e);if(!o.ok)throw Error(e+" HTTP "+o.status);return new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Oo(e,t,o,a=o){if(![e,t,o,a].every(Number.isFinite)||o<=0||a<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:o,height:a,u:n=>(n-e)/o,v:n=>(n-t)/a,x:n=>e+n*o,z:n=>t+n*a})}const Ha=Oo(Ne[0],Ne[2],Ne[1]-Ne[0],Ne[3]-Ne[2]),_s=Oo(-3600,-7800,12e3),Us=Oo(-2150,-1800,5200);function Go(e,t=yt){const o=2**(yt-t);return{size:L*o,scale:o,west:Math.floor((se+e.west/L)/o),north:Math.floor((fe+e.north/L)/o),east:Math.ceil((se+e.x(1)/L)/o),south:Math.ceil((fe+e.z(1)/L)/o)}}function Ns(e){const t=Go(e),o=[];for(let a=t.north;a<t.south;a++)for(let n=t.west;n<t.east;n++){const r=n-se,s=a-fe;o.push({key:to(r,s),u:e.u(r*L),v:e.v(s*L),width:L/e.width,height:L/e.height})}return o}const $t=11,Os=1024,je=Go(Ha,$t),Gs=je.size,Ae=je.scale,Hs={west:(je.west*Ae-se)*L,east:(je.east*Ae-se)*L,north:(je.north*Ae-fe)*L},wr=Go(Ha,$t-1);function Zs(e,t,o){const a=e===$t?je:e===$t-1?wr:null;return!!a&&t>=a.west&&t<a.east&&o>=a.north&&o<a.south}function Za(){const{west:e,north:t,east:o,south:a}=je,n=[];for(let r=e;r<o;r++)for(let s=t;s<a;s++){const i=r*Ae-se,l=s*Ae-fe;n.push({key:r+"-"+s,dx:i,dz:l})}return n}const xr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...xr,path:2,rail:3,transit:2});const j=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Vs=[j.road,j.junction,j.tram,j.railway,j.terminal,j.garden],Xs=[j.pavement,j.kerb,j.tactile,j.zebra,j.line,j.hatch,j.border,j.speed30,j.exposedTram,j.junction],Ys=30,Ks=7.5,Js=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Qs="Street strips",ei=6,Va=65536,br=1e3;new Set(Object.values(j));const ti=e=>Math.floor(e/Va),oi=e=>e%Va/br;j.railway+"",j.terminal+"",j.kerb+"";const B=L/W,nt=B+1;function ai(e,t,o,a=new Float32Array(nt*nt)){for(let n=0;n<nt;n++)for(let r=0;r<nt;r++)a[n*nt+r]=o(e*L+W*r,t*L+W*n);return a}function sa(e,t,o,a,n){return e+(t-e)*a+(o-e)*n}function ni(e,t,o){const a=Math.floor(t/W)*W,n=Math.floor(o/W)*W,r=(t-a)/W,s=(o-n)/W,i=e(a+W,n),l=e(a,n+W);return r+s<=1?sa(e(a,n),i,l,r,s):sa(e(a+W,n+W),l,i,1-r,1-s)}const oe=(_.east-_.west)*B+1,gt=(_.south-_.north)*B+1;function io(e){const t=new Int8Array(e),o=new Int16Array(gt*oe);let a=0;for(let r=0;r<gt;r++){let s=0,i=0;for(let l=r*oe;l<(r+1)*oe;l++){const c=r?o[l-oe]:0;let u=t[a++];u===-128&&(u=t[a++]&255|t[a++]<<8),s=o[l]=s+c-i+u,i=c}}if(a!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of Za())n.set(r+","+s,Ja(o,r,s));return{heights:o,regions:n}}const Xa=(e,t)=>e>=4&&e<=12&&t>=24&&t<=28,Ya=12,Ka=B*Ae/4;function Ja(e,t,o,a){const n=Ka+1,r=new Float32Array(n*n);if(!e&&!a)return r.fill(-2);const s=(t-_.west)*B,i=(o-_.north)*B,l=new Int16Array(n+1);l.fill(32767);for(let c=-1;c<n;c++){const u=i+c*4,f=Math.max(u,0),d=Math.min(gt-1,u+4);let m=32767;for(let h=-1;h<n;h++){const v=s+h*4,y=Math.max(v,0),M=Math.min(oe-1,v+4);let A=32767;for(let x=f;x<=d;x++){if(a){for(let p=y;p<=M;p++)A=Math.min(A,Ho(a,p,x));continue}const k=x*oe+M;for(let p=x*oe+y;p<=k;p++)A=Math.min(A,e[p])}const F=Math.min(l[h+1],A);l[h+1]=A,h>=0&&c>=0&&(r[c*n+h]=Math.min(F,m)*.1-(Xa(t*B+h*4,o*B+c*4)?Ya:2)),m=F}}return r}const Mr=Math.ceil(oe/8);function Ho(e,t,o){const a=(o>>3)*Mr+(t>>3),n=e.address[a];if(!n)return e.base[a];const r=(o&7)*8+(t&7);return n>0?e.base[a]+e.bytes[(n-1)*64+r]:e.full[(-n-1)*64+r]}const He=4,X=He*B+4,q=X*2+1;(-_.north*B-X)*oe+-_.west*B-X;const it=2,Pe=(He-it)*B,Ze=q-Pe,zr=[[Pe,Pe,Ze,Ze]],Sr=[[0,0,q,Pe],[0,Pe,Pe,Ze],[Ze,Pe,q,Ze],[0,Ze,q,q]];function Qa(e,t,o=new Int16Array(q*q)){const a=new Int8Array(e);let n=0;for(const[r,s,i,l]of t)for(let c=s;c<l;c++){let u=0,f=0;for(let d=c*q+r,m=c*q+i;d<m;d++){const h=c>s?o[d-q]:0;let v=a[n++];v===-128&&(v=a[n++]&255|a[n++]<<8),u=o[d]=v+u+h-f,f=h}}if(n!==a.length)throw Error("Invalid centre grid");return o}function kr(e){const t=new Map,o=Ka+1,a=new Float32Array(o*o).fill(-2);for(const{dx:n,dz:r}of Za()){if(n>=He||n+Ae<=-He||r>=He||r+Ae<=-He){t.set(n+","+r,a);continue}const s=a.slice();t.set(n+","+r,s);for(let i=0;i<o;i++){const l=r*B+i*4;if(!(Math.abs(l)>X-4))for(let c=0;c<o;c++){const u=n*B+c*4;if(Math.abs(u)>X-4)continue;let f=32767;for(let d=-4;d<=4;d++){const m=(X+l+d)*q+X+u;for(let h=m-4;h<=m+4;h++)f=Math.min(f,e[h])}s[i*o+c]=f*.1-(Xa(u,l)?Ya:2)}}}return t}const wt=8,be=new Map,_t=(e,t)=>(e+32768)*65536+t+32768;let en=0;const ri=()=>en;function si(e,t){const o=[],a=new Map;for(const s of e)if(s!=null&&s.treads)for(let i=0;i<s.treads.length;i+=2)for(let l=s.treads[i];l<s.treads[i+1];l+=3){const[c,u,f]=[0,1,2].map(z=>{const w=3*s.index[l+z];return s.xyz.subarray(w,w+3)});if([c,u,f].every(([z,w,T])=>w<Math.max(0,t(z,T))))continue;const d=u[0]-c[0],m=u[2]-c[2],h=f[0]-c[0],v=f[2]-c[2],y=Math.abs(d*v-m*h),M=u[1]-c[1],A=f[1]-c[1],F=Math.hypot(M*v-m*A,y,d*A-M*h);if(y<1e-4||y<.5*F)continue;const x=o.length/9;o.push(...c,...u,...f);const[k,p,S,b]=[Math.min(c[0],u[0],f[0]),Math.max(c[0],u[0],f[0]),Math.min(c[2],u[2],f[2]),Math.max(c[2],u[2],f[2])].map(z=>Math.floor(z/wt));for(let z=k;z<=p;z++)for(let w=S;w<=b;w++){const T=a.get(_t(z,w));T?T.push(x):a.set(_t(z,w),[x])}}const n=Float64Array.from(a.keys()),r=new Uint32Array(n.length+1);return[...a.values()].forEach((s,i)=>{r[i+1]=r[i]+s.length}),{xyz:Float32Array.from(o),keys:n,starts:r,list:Uint32Array.from([...a.values()].flat())}}const lo=new Map;function ii(e,t){var a;const o=lo.get(e);if(o)for(const n of o.keys){const r=(a=be.get(n))==null?void 0:a.filter(s=>s.floor!==o);r!=null&&r.length?be.set(n,r):be.delete(n)}lo.delete(e),t&&(lo.set(e,t),t.keys.forEach((n,r)=>{const s={floor:t,from:t.starts[r],to:t.starts[r+1]},i=be.get(n);i?i.push(s):be.set(n,[s])})),en++}const Ar=(e,t)=>be.has(_t(Math.floor(e/wt),Math.floor(t/wt)));function tn(e,t,o){const a=be.size&&be.get(_t(Math.floor(e/wt),Math.floor(t/wt)));if(!a)return o;let n=o;for(const{floor:{xyz:r,list:s},from:i,to:l}of a)for(let c=i;c<l;c++){const u=9*s[c],f=r[u],d=r[u+2],m=r[u+3]-f,h=r[u+5]-d,v=r[u+6]-f,y=r[u+8]-d,M=e-f,A=t-d,F=m*y-h*v,x=(M*y-A*v)/F,k=(m*A-h*M)/F;if(x<-1e-6||k<-1e-6||x+k>1.000001)continue;const p=r[u+1]+x*(r[u+4]-r[u+1])+k*(r[u+7]-r[u+1]);p>n&&(n=p)}return n}let Ve;async function Lr(e){if(typeof Worker>"u")return io(e);try{return await Ga(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?io(e):io(await Zo())}}let ne,pe,Tr,qe=oe,dt=gt,xt=-_.west*B,ao=-_.north*B;async function Zo(e="/terrain.bin"){return gr(e)}let V=!1,bt=!1,Pt,co,Lt=0;async function Ut(e){const t=await Zo(e);e==="/centre.bin"&&await new Promise(o=>setTimeout(o,0)),e==="/centre.bin"?(ne=Qa(t,zr),V=bt=!0):({heights:ne,blocks:pe,regions:Ve}=await Lr(t),V=bt=!1),qe=V?q:oe,dt=V?q:gt,xt=V?X:-_.west*B,ao=V?X:-_.north*B}async function on(){const e=await Zo("/surround.bin");Qa(e,Sr,ne),Ve=void 0,bt=!1,performance.mark("hsl-surround")}async function Cr(){await Rr(),bt&&(Pt??(Pt=on().catch(async()=>{try{await Ut()}finally{Pt=void 0}})),await Pt)}function ia(e,t,o=!1){return bt?(!Pt&&performance.now()>=Lt&&Cr().catch(()=>{Lt=performance.now()+5e3}),e>=-it&&e<it&&t>=-it&&t<it):!V||e>=-4&&e<4&&t>=-4&&t<4?!0:(!o&&!co&&performance.now()>=Lt&&(co=Ut().catch(a=>{co=null,Lt=performance.now()+5e3,console.warn("Regional terrain unavailable",a)})),!1)}function li(){return V}async function Fr(){var e,t;if((e=$e)!=null&&e["/centre.bin"])try{await Ut("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await on();return}catch(o){console.warn("Loading full terrain",o)}return Ut()}function Rr(){return Tr??(Tr=Fr().catch(e=>{console.warn("Terrain unavailable",e)}))}function ve(e,t){return(pe?Ho(pe,e,t):ne[t*qe+e])*.1}function tt(e,t){if(!ne&&!pe)return 0;const o=e/W,a=t/W,n=Math.floor(o),r=Math.floor(a),s=o-n,i=a-r,l=n+xt,c=r+ao;if(V&&(l<0||c<0||l>=qe||c>=dt))return 0;const u=Math.max(0,Math.min(qe-1,l)),f=Math.max(0,Math.min(dt-1,c));if(s===0&&i===0)return ve(u,f);const d=l<0||l>=qe-1?u:u+1,m=c<0||c>=dt-1?f:f+1,h=ve(d,f),v=ve(u,m);if(s+i<=1){const M=ve(u,f);return M+(h-M)*s+(v-M)*i}const y=ve(d,m);return y+(v-y)*(1-s)+(h-y)*(1-i)}let me;const ci=e=>{me=e};function Vo(e,t,o,a,n,r){if(o===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=tt(e,t),i=tn(e,t,s);if(!me)return i;const l=o===void 0?i:Math.max(i,me(e,t,s,o,a,n));if(r===void 0)return l;const c=Math.max(i,me(e,t,s,NaN,NaN,n));return Math.abs(c-r)<Math.abs(l-r)?c:l}const Pr=(e,t)=>Vo(e,t,0,0),ui=(e,t)=>Vo(e,t,NaN,NaN),fi=(e,t)=>tn(e,t,tt(e,t)),di=(e,t)=>{var o;return Ar(e,t)||!!((o=me==null?void 0:me.near)!=null&&o.call(me,e,t))};function hi(e,t,o){const a=Pr(e,t);return o>0?Math.max(a,tt(e,t)+o):a+(o||0)}let an,nn;const Ir=(e,t,o)=>Vo(e,t,an,nn,4,o);function vi(e,t){return an=e,nn=t,Ir}function mi(){if(V)return ne.slice();const e=new Int16Array(q*q);if(!ne&&!pe)return e;for(let t=0;t<q;t++){const o=ao-X+t;if(pe)for(let a=0;a<q;a++)e[t*q+a]=Ho(pe,xt-X+a,o);else{const a=o*qe+xt-X;e.set(ne.subarray(a,a+q),t*q)}}return e}function yi(e,t){return V&&(Ve??(Ve=kr(ne))),(Ve==null?void 0:Ve.get(e+","+t))??Ja(V?null:ne,e,t,pe)}function rt(e,t,o,a,n,r){return n+r<=1?e+(t-e)*n+(o-e)*r:a+(o-a)*(1-n)+(t-a)*(1-r)}function pi(e,t,o){const a=e/W,n=t/W,r=Math.floor(a),s=Math.floor(n),i=a-r,l=n-s,c=.5/W,u=r+xt,f=s+ao;if(!ne&&!pe||u<0||f<0||u>=qe-1||f>=dt-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const d=ve(u,f),m=ve(u+1,f),h=ve(u,f+1),v=ve(u+1,f+1);return o[0]=rt(d,m,h,v,i,l),o[1]=rt(d,m,h,v,i+c,l)-rt(d,m,h,v,i-c,l),o[2]=rt(d,m,h,v,i,l+c)-rt(d,m,h,v,i,l-c),!0}const jr=4,rn=2,qr=6,Er=1.125,ot=45,sn=Float32Array.from({length:ot+1},(e,t)=>qr*Er**t),Wr=Int32Array.from({length:ot},(e,t)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*sn[t+1])))),Mo=new Int32Array(ot+1);for(let e=0;e<ot;e++)Mo[e+1]=Mo[e]+Wr[e];Mo[ot];sn[ot];const ln="https://tiles.openfreemap.org/planet/20261122_124456_pt",gi={type:"vector",tiles:[ln+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:yt};function Br(){const{west:e,east:t,north:o,south:a}=_a,n=[];for(let r=e;r<t;r++)for(let s=o;s<a;s++)n.push(to(r,s));return n}function wi(e,t){const{west:o,east:a,north:n,south:r}=_a;return e>=o&&e<a&&t>=n&&t<r}function xi(e,t){return`${ln}/${yt}/${se+e}/${fe+t}.pbf`}const lt=96,uo=lt;function Dr(e,t=5,o,a){const n=o?o.length:e.length/t,r=a??new Float32Array(Math.ceil(n/uo)*6);for(let s=0,i=0;s<n;s+=uo){let l=1/0,c=1/0,u=1/0,f=-1/0,d=-1/0,m=-1/0;for(let h=s,v=Math.min(s+uo,n);h<v;h++){const y=(o?o[h]:h)*t;l=Math.min(l,e[y]),f=Math.max(f,e[y]),c=Math.min(c,e[y+1]),d=Math.max(d,e[y+1]),u=Math.min(u,e[y+2]),m=Math.max(m,e[y+2])}r[i++]=l-.1,r[i++]=c-.1,r[i++]=u-.1,r[i++]=f+.1,r[i++]=d+.1,r[i++]=m+.1}return r}const Mt=new Ta,Xe=Mt.planes.slice(),fo=new G,ho=new G,la=new G,ca=new G;let ua=!1;const ue={table:null,camera:null};let Nt=null,cn=0;const Xo=(e,t)=>!(Nt&&Nt[cn+t/6])&&Yo(e,t);function un(e,t){if(!(ua&&fo.equals(e.projectionMatrix)&&ho.equals(e.matrixWorldInverse)&&la.equals(t))){fo.copy(e.projectionMatrix),ho.copy(e.matrixWorldInverse),la.copy(t),ca.multiplyMatrices(fo,ho),Mt.setFromProjectionMatrix(ca.multiply(t));for(const o of Mt.planes)o.xCorner=o.normal.x>0?3:0,o.yCorner=o.normal.y>0?4:1,o.zCorner=o.normal.z>0?5:2;ua=!0}}let ht=6;function Yo(e,t){for(let o=0;o<ht;o++){const a=Xe[o],n=a.normal;if(n.x*e[t+a.xCorner]+n.y*e[t+a.yCorner]+n.z*e[t+a.zCorner]+a.constant<0)return o&&(Xe[o]=Xe[0],Xe[0]=a),!1}return!0}const no=16,ge=no*6;function fa(e,t){const o=t??new Float32Array(Math.floor(e.length/ge)*6);for(let a=0,n=0;n<o.length;a+=ge,n+=6)for(let r=0;r<3;r++){let s=e[a+r],i=e[a+r+3];for(let l=a+r+6;l<a+ge;l+=6)s=Math.min(s,e[l]),i=Math.max(i,e[l+3]);o[n+r]=s,o[n+r+3]=i}return o}function zo(e,t,o,a){for(;o<a;)if(o%ge===0&&o+ge<=a&&!Yo(t,o/no))o+=ge;else{if(Xo(e,o))break;o+=6}return o}function da(e,t,o,a){for(;o>a;)if(o%ge===0&&o-ge>=a&&!Yo(t,o/no-6))o-=ge;else{if(Xo(e,o-6))break;o-=6}return o}const bi=(e,t)=>!!ue.table&&e.veilAt>=0&&ue.table[e.veilAt+t]===1;function fn(e,t){return Nt=ue.table&&e.veilAt>=0&&e.veilAt+t.length/6<=ue.table.length?ue.table:null,cn=e.veilAt,Nt}function $r(e,t,o){if(!fn(e,t))return!0;un(ue.camera,e.matrixWorld),ht=6;for(let a=0;a<6;a++)Xe[a]=Mt.planes[a];return zo(t,o,0,t.length)<t.length}const ha=new Y;function _r(e,t,o){const a=new Et,n=new Et,r=new G;for(let s=0;s<o.length;s+=3)a.expandByPoint(ha.fromArray(o,s));for(let s=o.length*no;s<t.length;s+=3)a.expandByPoint(ha.fromArray(t,s));return n.copy(a),e.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(a).applyMatrix4(r)),s.intersectsBox(n)&&(!ue.table||$r(this,t,o))):!1},a}function Mi(e,t,o,a=!1){const n=e.geometry,r=fa(t);e.clusters={boxes:t,refits:0};const s=!o&&t.length?_r(e,t,r):null,i=288,l=12,c=1+Math.floor(t.length/((a?l:i)+6)),u=c+(a?9:0);let f=new Int32Array(u),d=new Int32Array(u),m,h,v,y,M,A;function F(x,k){for(;y&&M<y.length;){const p=y[M],S=p[1],b=S+p[2];if(S>=k)break;if(S>x&&(f[v]=x*A,d[v++]=S-x),b>=k)return;x=Math.max(x,b),M++}k>x&&(f[v]=x*A,d[v++]=k-x)}return e.onBeforeRender=function(x,k,p,S,b,z){var Ue;o==null||o(x,k,p),v=0,h=n.drawRange.count;const w=Math.min(h,((Ue=n.index)==null?void 0:Ue.count)??n.attributes.position.count);if(!w)return;un(p,this.matrixWorld),ht=0;for(let D=0;D<6;D++){const le=Mt.planes[D],he=le.normal;s&&he.x*(he.x>0?s.min.x:s.max.x)+he.y*(he.y>0?s.min.y:s.max.y)+he.z*(he.z>0?s.min.z:s.max.z)+le.constant>=0||(Xe[ht++]=le)}y=n.userData.hidden;const T=fn(this,t)||ht;if(!T&&!(y!=null&&y.length)){n.setDrawRange(0,w);return}const R=T?zo(t,r,0,t.length):0;if(R===t.length){n.setDrawRange(0,0);return}const E=T?da(t,r,t.length,R+6):t.length;let ie=R/6*lt;const de=Math.min(w,E/6*lt);if(M=0,y!=null&&y.length&&c+y.length>f.length){const D=c+Math.max(8,y.length*2);f=new Int32Array(D),d=new Int32Array(D)}m=a&&n.index&&!z&&!(b!=null&&b.wireframe)&&!(b!=null&&b.transparent)&&x.extensions.get("WEBGL_multi_draw");const Te=p.userData.riding||p.position.y>=500,_e=m?Te?48:l:i;A=m?n.index.array.BYTES_PER_ELEMENT:1;for(let D=R+_e;D<E-6&&T;D+=_e){if(Xo(t,D))continue;const le=zo(t,r,D+6,E),he=da(t,r,D,R);D=le,!(le-he<_e)&&(F(ie,Math.min(de,he/6*lt)),ie=le/6*lt)}F(ie,de),n.setDrawRange(v?f[0]/A:0,v?d[0]:0)},e.onAfterRender=function(x,k,p,S,b,z){try{if(v<2||x.missed)return;if(m){const w=x.getContext(),T=n.index.array.BYTES_PER_ELEMENT===2?w.UNSIGNED_SHORT:w.UNSIGNED_INT;m.multiDrawElementsWEBGL(w.TRIANGLES,d,1,T,f,1,v-1);let R=0;for(let E=1;E<v;E++)R+=d[E];x.info.update(R,w.TRIANGLES,1);return}for(let w=1;w<v;w++)n.setDrawRange(f[w],d[w]),x.renderBufferDirect(p,k,n,b,this,z)}finally{n.setDrawRange(0,h)}},()=>{const x=n.attributes.position;Dr(x.data.array,x.data.stride,n.index.array,t),fa(t,r),e.clusters.refits++}}const va=.6,Ur=60,Ye=new Et,Me=new Et,So=new Y,we=new Map,vt=new Set,vo=[],Qe=new Set,mo=new Ta,Nr=new G;let ze,dn,Ko=0,Ot=0,Gt=0,ko=0,Ao=!1,ma=-1,Ht=-1/0,Tt="",Ke=[],Ee=[],Or=!0;const yo=new Y,po=new Y;let ya=0,Lo=60,hn=0;async function zi(){const e=await oo("/solids.bin");if(!e.ok)throw Error("solids.bin "+e.status);const t=await e.arrayBuffer(),o=Br();if(t.byteLength!==o.length*(L/jr)**2)throw Error("solids.bin belongs to other tiles");dn=new Set(o),ze=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const a=o.map(n=>{const[r,s]=hr(n);return{key:n,column:r,row:s}});ze.postMessage({solids:t,tiles:a},[t]),ze.onmessage=({data:n})=>{if(Ao=!1,Lo+=(performance.now()-hn-Lo)*.3,!(n.epoch!==Ko||n.turn<ko)){n.meshes=[];for(const[r,s]of we)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);Ee=[n,...Ee].slice(0,2)}},ze.onerror=()=>{ze=void 0,Ee=[]}}const vn=(e,t)=>{var o,a;return e.geometry===t.geometry&&e.count===t.count&&e.version===((o=t.instanceMatrix)==null?void 0:o.version)&&e.refits===((a=t.clusters)==null?void 0:a.refits)&&e.pose.equals(t.matrixWorld)};function Gr(e){if(e.isInstancedMesh)return e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Ye);const{geometry:t}=e;t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Ye);const{position:o}=t.attributes;return!t.isInstancedBufferGeometry&&o&&(t.boundingBox||o.count<4e3)&&(t.boundingBox||t.computeBoundingBox(),Me.copy(t.boundingBox).expandByScalar(1),Me.isEmpty()||Ye.intersect(Me)),Ye}function Hr(e){var i;const{clusters:t,matrixWorld:o}=e,a=t?t.boxes.length/6:0,n=new Float32Array((a+1)*6);if(Gr(e).applyMatrix4(o),Ye.min.toArray(n,0),Ye.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=o.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let l=0;l<a*6;l++)n[l+6]=t.boxes[l]+r[12+l%3];else for(let l=0;l<a;l++)Me.min.fromArray(t.boxes,l*6),Me.max.fromArray(t.boxes,l*6+3),Me.applyMatrix4(o),Me.min.toArray(n,l*6+6),Me.max.toArray(n,l*6+9);const s={first:Ot,size:a+1,geometry:e.geometry,count:e.count,version:(i=e.instanceMatrix)==null?void 0:i.version,refits:t==null?void 0:t.refits,pose:new G().copy(o),seen:Ht};return Ot+=a+1,we.set(e,s),Qe.add(e),Ke.push({first:s.first,boxes:n}),a+1}function Zr(){let e=0;for(const t of vt)if(vt.delete(t),we.has(t)||(e+=Hr(t)),e>3e3)break}function To(e,t){we.delete(e),Gt+=t.size,Qe.delete(e),e.veilAt=-1}function Vr(e,t){Ht=t,e.traverse(o=>{if(!o.isMesh||!o.frustumCulled||!o.geometry)return;const a=we.get(o);if(a){if(a.seen=t,vn(a,o)||(To(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=t,vt.add(o)});for(const[o,a]of we)a.seen!==t&&To(o,a);for(const o of vt)o.veilAsked!==t&&vt.delete(o);Gt>2e4&&Gt>Ot/2&&Xr()}function Xr(){for(const[e,t]of we)To(e,t);Ko++,Ot=Gt=0,Ke=[],Ee=[]}function Si(e,t,o,a,n){if(!ze)return;const r=n-ya;r>0&&(r<200&&yo.distanceTo(e)<4?po.lerp(So.copy(e).sub(yo).divideScalar(r),.3):po.set(0,0,0),yo.copy(e),ya=n);const s=[...a].filter(v=>dn.has(v)),i=s.join(),l=i!==Tt;if(l&&Tt&&!Tt.split(",").every(v=>s.includes(v))&&(Ee=[],ko++),Ao||e.y>Ur)return;(ma!==o||n-Ht>2e3)&&n-Ht>300&&(ma=o,Vr(t,n)),Zr();const c=So.copy(po).multiplyScalar(Lo+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=e.x+c.x,d=e.z+c.z,m=e.y+Math.max(0,c.y)+va,h=Ee[0];!l&&!Ke.length&&h&&Math.hypot(h.x-f,h.z-d)<.35*rn&&h.top>=e.y+Math.max(0,c.y)&&h.top<e.y+3*va||(Ao=!0,hn=n,ze.postMessage({epoch:Ko,turn:ko,x:f,top:m,z:d,things:Ke,standing:l?s:void 0},Ke.map(({boxes:v})=>v.buffer)),Tt=i,Ke=[])}const Co=[];function Yr(e){var t;mo.setFromProjectionMatrix(Nr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);for(const o of Qe)o.visible&&(((t=o.intersectsFrustum)==null?void 0:t.call(o,mo))??mo.intersectsObject(o))&&Co.push(o)}const Kr=({x:e,top:t,z:o},a)=>Math.hypot(a.x-e,a.z-o)<=rn&&a.y<=t;function Jr(e,t,o){var r,s;const a=So.setFromMatrixPosition(t.matrixWorld),n=ze&&Or&&!((r=e.absent)!=null&&r.call(e))&&Ee.find(i=>Kr(i,a));if(!n||a.y<tt(a.x,a.z))return o();for(const i of n.meshes){const l=we.get(i);!i.visible||!l||Qe.has(i)||!vn(l,i)||((s=e.knows)==null?void 0:s.call(e,i))===!1||(i.visible=!1,vo.push(i))}Qe.size&&Yr(t),ue.table=n.hidden,ue.camera=t;try{return o()}finally{for(ue.table=null;vo.length;)vo.pop().visible=!0;for(const i of Co)Qe.delete(i)&&(i.veilAt=we.get(i).first+1);Co.length=0}}const pa=new WeakSet;let ga=-1/0;async function Qr(e,t,o=4e3){const a=performance.now()+o;for(let n;(n=performance.now())<a&&e.info.programs.includes(t);){if(pa.has(t))return!0;n-ga>6&&t.isReady()&&(ga=n,t.getUniforms()&&pa.add(t)),await new Promise(requestAnimationFrame)}return!1}async function mt(e,t,o,a){const n=e.getRenderTarget();e.setRenderTarget(a);try{for(const u of t)e.compile(u,o)}finally{e.setRenderTarget(n)}await Promise.all(t.map(({material:u})=>Qr(e,e.properties.get(u).currentProgram)));const r=e.autoClear,s=a?a.scissorTest:e.getScissorTest(),i=a?a.scissor.clone():e.getScissor(new Do),l=(u,f,d,m,h)=>{a?(a.scissorTest=u,a.scissor.set(f,d,m,h)):(e.setScissorTest(u),e.setScissor(f,d,m,h))},c=e.getRenderTarget();e.autoClear=!1,l(!0,0,0,0,0),e.setRenderTarget(a);try{for(const u of t)e.render(u,o)}finally{l(s,...i),e.autoClear=r,e.setRenderTarget(c)}await e.getContext().whole()}class es extends On{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const zt=new es;let Zt=0;function kt(){Zt++}const ki=()=>Zt;zt.addEventListener("childadded",kt);zt.addEventListener("childremoved",kt);const ts=24;function os(){return xe.value?18:34}const ce=new Y;function as(e,t,o,a,n){const r=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*l;ce.subVectors(e.position,t);const u=Math.abs(ce.x*r[0]+ce.y*r[1]+ce.z*r[2]),f=Math.abs(ce.x*r[4]+ce.y*r[5]+ce.z*r[6]),d=Math.abs(ce.x*r[8]+ce.y*r[9]+ce.z*r[10]),m=(e.position.y-150)/c-d;return Math.max(o*(u/i+d),a*(f/l+d))<2*(n-2)*m}function ns(){}function rs({child:e}){e.updateMatrixWorld(!0),kt()}function Ai(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=ns,e.addEventListener("childadded",rs),e.addEventListener("childremoved",kt)}let g;function wa(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?ke:Wt,e.blendDstAlpha=t?Wt:ke}const xa=new $o;function mn(){const e=new Kt(1,1,{depthTexture:new Ca(1,1,Gn),minFilter:re,magFilter:re}),t=new Fa;t.setAttribute("position",new Ra([-1,-1,0,3,-1,0,-1,3,0],3));const o=new _o(t,new Jt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Bt},border:{value:0},cubic:{value:!1},toOld:{value:new G},toNew:{value:new G},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Hn,alphaToCoverage:!0,blending:Pa,blendSrc:ke,blendDst:Wt,blendSrcAlpha:Wt,blendDstAlpha:ke}));return o.renderOrder=-1/0,o.frustumCulled=!1,o.visible=!1,o.userData.vital=!0,{copy:o,target:e,projection:new G,view:new G,stamp:-1/0,lens:new Zn,eye:new Y,orientation:new Ia,previous:new G,current:new G,remaining:0}}async function Li(e,t,o,a){g||(g=mn(),t.add(g.copy)),a!==null&&await mt(e,[g.copy],o,g.target),a!==void 0&&await mt(e,[g.copy],o,a)}function Ti(e){g!=null&&g.borrowed&&g.full===e&&(g.version=-1)}function ba(e,t,o,a,n){const{copy:r,target:s}=g,{uniforms:i}=r.material;try{e.setRenderTarget(a||s);const l=e.getClearAlpha();e.getClearColor(xa),e.setClearColor(0,0);try{Jr(e,o,()=>e.render(zt,o))}finally{e.setClearColor(xa,l)}a&&!n&&(e.setRenderTarget(s),i.image.value=a.texture,i.depths.value=a.depthTexture,r.visible=!0,wa(r.material,!0),e.render(r,t))}catch(l){throw g.version=-1,l}finally{e.setRenderTarget(a),r.visible=!1,wa(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function Ci(e,t,o,a,n=null,r=!1,s=490,{width:i,height:l,part:c,renew:u}=e.domElement){var T;g||(g=mn(),t.add(g.copy));const{copy:f,target:d,projection:m,view:h}=g,v=f.material.uniforms,y=!!n&&r,M=n?r?os():0:xe.value?0:ts,A=i+2*M,F=l+2*M,x=n?i:A,k=n?l:F,p=g.full===n&&g.day===xe.value&&g.sky===De()&&g.version===Zt&&g.border===M&&d.width===x&&d.height===k&&m.equals(o.projectionMatrix)&&a>=g.stamp,S=p&&h.equals(o.matrixWorldInverse),b=M?g.lens:o;if(M&&!S){b.copy(o,!1);const R=b.projectionMatrix.elements;R[0]*=i/A,R[5]*=l/F,R[8]*=i/A,R[9]*=l/F,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),g.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const z=r&&o.position.y>=500&&!((T=o.view)!=null&&T.enabled)&&(!!n||!xe.value),w=z&&p&&!S&&g.remaining>0&&a-g.stamp<37&&Math.abs(g.orientation.dot(o.quaternion))>.99999999&&g.eye.distanceTo(o.position)*l*o.projectionMatrix.elements[5]<(n?2*(M-2):40)*(o.position.y-150)&&as(o,g.eye,i,l,M);v.fresh.value=!w,v.border.value=M,v.cubic.value=y&&xe.value,w?(g.remaining--,v.toOld.value.multiplyMatrices(g.previous,g.current.invert()),v.toNew.value.copy(v.toOld.value).invert()):S&&c&&n&&!M&&a-g.stamp<s?(u(c,o,g.lens,[n,d],i,l,()=>ba(e,o,g.lens,n,!1)),e.setRenderTarget(n)):(!S||a-g.stamp>=s)&&(g.borrowed=y,g.border=M,d.setSize(x,k),v.inverseSize.value.set(1/A,1/F),g.remaining=z?2:0,g.eye.copy(o.position),g.orientation.copy(o.quaternion),g.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),g.full=n,g.day=xe.value,g.sky=De(),g.stamp=a,g.version=Zt,m.copy(o.projectionMatrix),h.copy(o.matrixWorldInverse),ba(e,o,b,n,y)),y&&(e.setRenderTarget(d),v.image.value=n.texture,v.depths.value=n.depthTexture,f.material.uniformsNeedUpdate=!0),zt.visible=!1,f.visible=!0;try{return e.render(t,o),y?d:n}finally{zt.visible=!0,f.visible=!1}}const Fi=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ri=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,yn=19,Pi=e=>e===yn?1.42:2.11,pn=3,gn={value:[0,1,0]},ro=new ja(1,1);ro.deleteAttribute("uv");ro.deleteAttribute("normal");const wn=new Jt({uniforms:{season:In,crownRay:gn},depthTest:!1,depthWrite:!1,transparent:!0,side:Uo,blending:Pa,blendSrc:ke,blendDst:ke,blendSrcAlpha:ke,blendDstAlpha:ke,vertexShader:`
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
gl_Position=center.y<-50.||genus==${yn}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function ss(){const e=new qa(ro,wn,1);return e.setColorAt(0,new $o),e.frustumCulled=!1,e}function Ii(e){const t=new qa(ro,wn,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(pn),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const ae=65;let N=It[0],Vt=2048,Ie=512;const K=new Ea(-1,1,-1,1,1,600);K.layers.set(1);K.up.set(0,0,-1);const Ce=K.clone();Ce.layers.set(pn);const Jo=new Wa({side:Uo});Jo.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const st=e=>new Kt(Vt,Vt,{format:Qt,type:Ba,minFilter:re,magFilter:re,depthBuffer:!1,...e}),xn=new Fa;xn.setAttribute("position",new Ra([-1,-1,0,3,-1,0,-1,3,0],3));const is="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function so(e,t){const o=new _o(xn,new Jt({vertexShader:is,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return o.frustumCulled=!1,o}const St=new Dt(new Uint16Array(ae*ae),ae,ae,Qt,Ba);St.minFilter=St.magFilter=re;const I={city:{value:null},shade:{value:null},ground:{value:St},leap:{value:new Y},level:{value:0},base:{value:0},metre:{value:1/N},ray:{value:te.sunRay.value},power:{value:new Y},air:{value:new Y}},Qo=so(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:I.shade,leap:I.leap}),ea=so(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(ae-1)/ae}+${.5/ae},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${jn}.,floorY+1.2);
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
}`,I),bn=e=>so(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:I.shade,metre:I.metre}),ta=bn("min"),oa=bn("max"),Le=new Vn,aa=so(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:I.shade}),Mn=ss();let C,zn,Sn,Fo=!0,kn=0,$=0,O=0,H,Ro=-1,Oe,ct;function ls(){Fo=!0,kn=performance.now()}function An(e){Bo()&&(Vt=1024,Ie=256);const t=()=>new Kt(Ie*qt,Ie*jt/qt,{depthBuffer:!1,minFilter:re,magFilter:re});C={city:st({depthBuffer:!0,minFilter:na,magFilter:na}),shades:[st(),st()],houses:st(),shown:st({format:Da}),glow:[t(),t()]},zn=mt(e,[Qo,ta,oa],Le,C.shades[0]).then(()=>mt(e,[ea],Le,C.glow[0])).then(()=>mt(e,[aa,Mn],Le,C.shown)).then(()=>{Sn=!0})}function ji(e){return C||An(e),{linked:zn,camera:Le,casters:{material:Jo,camera:K,target:C.city},draws:[[Qo,C.houses],[ta,C.houses],[oa,C.houses],[ea,C.glow[0]],[aa,C.shown],[Mn,C.shown]]}}let ye,Q,Je;const go=(e,t)=>e.every((o,a)=>o===t[a]);function qi(e,t=2500){return Q==null||Q(),ye=e,new Promise(o=>{const a=setTimeout(()=>Q==null?void 0:Q(),t);Q=()=>{clearTimeout(a),ye=Q=void 0,o()}})}const cs=()=>Je&&te.dayMix.value===1&&go(Je.ray,te.sunRay.value)&&go(Je.sun,te.sunLight.value)&&go(Je.air,te.skyLight.value),et=4;function us(e,t=N){const o=e%et,a=Math.floor(e/et),n=t/et,r=o*n-t/2,s=t/2-a*n;return{column:o,row:a,left:r,right:r+n,bottom:s,top:s-n}}function fs(e,t){const o=Math.floor(tt(e,t)/5)*5-5;H={x:e-N/2,z:t-N/2,size:N,base:Math.max(-4,Math.min(o,0))};for(let a=0,n=0;a<ae;a++)for(let r=0;r<ae;r++,n++)St.image.data[n]=Xn.toHalfFloat(tt(H.x+r*N/(ae-1),H.z+a*N/(ae-1)));St.needsUpdate=!0,K.position.set(e,400,t),K.lookAt(e,0,t),K.updateMatrixWorld(),I.metre.value=1/N}function ds(e,t,o){const{column:a,row:n,left:r,right:s,bottom:i,top:l}=us(o),c=Vt/et;Object.assign(K,{left:r,right:s,bottom:i,top:l}),K.updateProjectionMatrix();const{overrideMaterial:u,background:f}=t,d=e.getClearColor(new $o),m=e.getClearAlpha();t.overrideMaterial=Jo,t.background=null,e.setClearColor(0,1),C.city.viewport.set(a*c,n*c,c,c),C.city.scissor.copy(C.city.viewport),C.city.scissorTest=!0,e.setRenderTarget(C.city);try{e.render(t,K)}finally{e.setClearColor(d,m),Object.assign(t,{overrideMaterial:u,background:f})}}function hs(e){for(const[t,o,a]of[[ta,C.city,C.shades[0]],[oa,C.shades[0],C.houses]]){const n=I.shade.value;I.shade.value=o.texture,e.setRenderTarget(a),e.render(t,Le),I.shade.value=n}}function vs(){Ro=ye?-1:De(),Je=ye;const e=ye??{ray:te.sunRay.value,sun:te.sunLight.value,air:te.skyLight.value};I.ray.value=[...e.ray],I.city.value=C.houses.texture,I.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),I.air.value.set(...e.air).multiplyScalar(.34),I.base.value=H.base}function ms(e){const[t,o,a]=I.ray.value,n=Math.max(.001,Math.hypot(t,a)),r=Math.max(.02,o)/n,s=H.size/It[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let l=O?I.shade.value:C.houses.texture;const[c,u]=C.shades;for(const f=Math.min(i,O+2);O<f;O++){const d=O,m=i-1-d&1?c:u,h=s*2**d;I.shade.value=l,I.leap.value.set(t/n*h/H.size,a/n*h/H.size,h*r),e.setRenderTarget(m),e.render(Qo,Le),l=m.texture}return I.shade.value=l,O<i?!1:(O=0,!0)}function ys(e,t){const{autoClear:o}=e,{background:a}=t,{size:n}=H;Object.assign(Ce,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Ce.position.copy(K.position),Ce.quaternion.copy(K.quaternion),Ce.updateMatrixWorld(),Ce.updateProjectionMatrix(),gn.value=I.ray.value,e.setRenderTarget(C.shown),e.render(aa,Le),e.autoClear=!1,t.background=null;try{e.render(t,Ce)}finally{e.autoClear=o,t.background=a}}function Po(e){const t=[900,2e3];let o=It.indexOf(N);for(;o<t.length&&e>t[o]*1.1;)o++;for(;o&&e<t[o-1]*.9;)o--;return It[o]}function Ma(e,t,o){const a=e-t,n=Math.abs(a)<1.5*o?.75*a:0;return Math.round((e+n)/o*4)*o/4}let Io=!1;function Ei(e,t,o,a,n,r,s){s?{x:o,z:a,range:n}=s:Io&&Math.max(Math.abs(o-Oe),Math.abs(a-ct))>N/8&&($=O=0),Io=!!s,$&&Po(n)!==N&&($=O=0);for(let i=0;i<3;i++)if(gs(e,t,o,a,n,r),!$||!ut.cityFrame.value.w||ut.cityFrame.value.w===1/N)return}function ps(e,t,o){const a=o/2/L,n=e/L,r=t/L;return ia(n-a,r-a)&&ia(n+a,r+a)}function gs(e,t,o,a,n,r){if(!te.dayMix.value&&!ye||!$&&!ps(o,a,Po(n))||(C||An(e),!Sn)||Io&&$===2+jt)return;const s=e.getRenderTarget();if(!$){const i=Po(n),l=i/16,c=Oe===void 0||i!==N||Math.max(Math.abs(o-Oe),Math.abs(a-ct))>l,u=performance.now()-kn>(H?400:0);if(r&&H&&i===N)return;if(Fo&&u||c)c&&(Oe=Ma(o,Oe,l),ct=Ma(a,ct,l),N=i),Fo=!1,$=1;else if(ye?Je!==ye:Ro!==De()){if(!ye&&cs())return void(Ro=De());$=2}else return void(Q==null?void 0:Q())}if($===1)O||fs(Oe,ct),ds(e,t,O),++O===et*et&&(O=0,hs(e),$=2);else if($===2)O||vs(),ms(e)&&($=3);else{const i=$-3,l=C.glow[1];I.level.value=i;const c=i%qt,u=Math.floor(i/qt);l.viewport.set(c*Ie,u*Ie,Ie,Ie),e.setRenderTarget(l);const f=e.autoClear;e.autoClear=!1,e.render(ea,Le),e.autoClear=f,++$===3+jt&&($=0,C.glow.reverse(),ut.cityGlow.value=l.texture,ys(e,t),ut.cityShade.value=C.shown.texture,ut.cityFrame.value.set(H.x,H.z,H.base,1/H.size),kt())}e.setRenderTarget(s)}const ws=3,xs=3,We=ws*xs,Xt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(We*4)},castBody:{value:new Float32Array(We*4)},castRoof:{value:new Float32Array(We*4)}},bs=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${We}],castBody[${We}],castRoof[${We}];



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
}`;function Wi(){Xt.castCount.value=0,Xt.castTop.value=-1e4}const za=3.27;function Bi({x:e,z:t,yaw:o,level:a,slope:n,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:f,castRoof:d}=Xt,m=s.length/2,h=Math.tan(n),v=s.rail;c.value=Math.max(c.value,a+za+m*Math.abs(h));const y=v?[-m,v.front.pivot,v.rear.pivot,m]:[-m,m];for(let M=1;M<y.length&&l.value<We;M++){const A=(y[M-1]+y[M])/2,F=(y[M]-y[M-1])/2,x=er(v,A),k=x&&(r==null?void 0:r[x.lane])||0,p=(x==null?void 0:x.pivot)??0,S=Math.sin(k)*(A-p),b=Math.cos(k)*(A-p)+p,z=Math.cos(o),w=Math.sin(o),T=4*l.value++;u.value.set([e+z*S+w*b,t-w*S+z*b,Math.cos(o+k),Math.sin(o+k)],T),f.value.set([s.width/2,F,a-b*h,h],T),d.value.set([za,Math.hypot(s.width/2,F),i,0],T)}}const P=new Ea(-1,1,1,-1,.5,2400),jo=new Y,Ln=new Ia;P.layers.set(1);let Sa;function Ms(){if(Sa===De())return;Sa=De();const[e,t,o]=te.sunRay.value;jo.set(e,Math.max(t,.05),o).normalize(),P.position.copy(jo),P.lookAt(0,0,0),Ln.copy(P.quaternion).invert(),Be=!0}const Tn=new Wa({side:Uo,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Fe={sunScroll:{value:new Bt},sunDepth:{value:null},sunMatrix:{value:new G},sunParams:{value:new Y(0,0,0)},sunSoft:{value:new Bt},...Xt},Di=`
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
${bs}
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
`;function zs(e,t,o,a,n){const r=e>0?8-e:0,s=t>0?8-t:0;e&&ka(r,0,Math.abs(e),8,o,a,n),t&&ka(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),o,a,n)}function ka(e,t,o,a,n,r,s){for(let i=t;i<t+a;){const l=i+r&7,c=Math.min(8-l,t+a-i);for(let u=e;u<e+o;){const f=u+n&7,d=Math.min(8-f,e+o-u);s(u,i,f,l,d,c),u+=d}i+=c}}let Ct,Ft,Aa,qo=850,Cn=!1;function Fn(){const e=Bo()?1024:2048,t=new Ca(e,e,Yn);return t.wrapS=t.wrapT=bo,t.compareFunction=Kn,t.magFilter=t.minFilter=re,new Kt(e,e,{format:Qt,depthTexture:t})}const $i=()=>({material:Tn,camera:P,target:U??Fn()});let U,Be=!0,Eo,Wo,Re;const Se=new Y;function _i(e=!1){e||ls(),Be=!0}function Ui(e,t,o,a,n,r=!1){const s=Fe.sunParams.value,i=qn(),l=xe.value&&te.sunLight.value[0]>0;if(s.z=l?1-$a.smoothstep(n,i?850:1900,i?1550:3e3):0,!s.z)return;Ms();const c=Cn&&n<qo;if(r&&U&&Re&&!c&&!Be)return;U||(U=Fn(),U.width===1024&&(qo=1300),s.x=1/U.width);const u=n<86||Re===160&&n<116,f=n>440||Re===1024&&n>=300,d=!i&&U.width>=2048&&n>(Re===2048?620:760),m=u?160:d?2048:f?1024:448,h=m/8;Se.set(o,18,a).applyQuaternion(Ln);const v=Math.round(Se.x/h)*h,y=Math.round(Se.y/h)*h;!Be&&!c&&Eo===v&&Wo===y&&Re===m||Ss(e,t,v,y,m,n)}function Ss(e,t,o,a,n,r){const s=Fe.sunParams.value,i=n/8,l=(o-Eo)/i,c=(a-Wo)/i,u=!Be&&n===Re&&n>=1024&&Math.abs(o-Ct)<=n&&Math.abs(a-Ft)<=n&&r>=qo&&Math.abs(Se.z-Aa)<400&&Math.abs(l)+Math.abs(c)===1;u||(Ct=o,Ft=a,Aa=Se.z,P.far=n>1024?6400:2400,Se.set(o,a,Se.z).applyQuaternion(P.quaternion),P.position.copy(Se).addScaledVector(jo,P.far/2),P.updateMatrixWorld());const f=(o-Ct)/i&7,d=(a-Ft)/i&7,m=o-Ct-n/2,h=a-Ft-n/2,v=U.width/8;function y(k,p,S,b){P.left=m+k*i,P.bottom=h+p*i,P.right=P.left+S*i,P.top=P.bottom+b*i,P.updateProjectionMatrix()}function M(k,p,S,b,z,w){y(k,p,z,w),U.viewport.set(S*v,b*v,z*v,w*v),U.scissor.copy(U.viewport),U.scissorTest=u,e.setRenderTarget(U),e.render(t,P)}Be=!1;const A=e.getRenderTarget(),F=t.overrideMaterial,x=t.background;try{t.background=null,t.overrideMaterial=Tn,u?zs(l,c,f,d,M):M(0,0,0,0,8,8),y(0,0,8,8),Fe.sunScroll.value.set(f/8,d/8),s.y=n/U.width*1.35,n>448||En("soft")?Fe.sunSoft.value.set(0,0):Fe.sunSoft.value.set(.42/n,16/(P.far-P.near)),Fe.sunMatrix.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Cn=u,Eo=o,Wo=a,Re=n,Fe.sunDepth.value=U.depthTexture}catch(k){throw Be=!0,k}finally{e.setRenderTarget(A),t.overrideMaterial=F,t.background=x}}const Rn={value:new Do},At=[.905,-.426,5.2];let Z=At,ee=At,J=At[2],wo;function Pn(){Rn.value.set(ee[0],ee[1],(.003+.00512*J)/.0296,Math.sqrt(J/At[2]))}Pn();function Ni({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){Z=At;return}const o=e*Math.PI/180;Z=[...Number.isFinite(e)&&t>0?[-Math.sin(o),Math.cos(o)]:ee.slice(0,2),Math.min(18,Math.max(0,t))]}function ks(e){const t=wo===void 0?1/0:Math.min(.1,Math.max(0,e-wo));if(wo=e,ee===Z&&J===Z[2])return!1;const o=ee[0]*Z[0]+ee[1]*Z[1]<.985,a=o?0:Z[2];return J+=Math.min(Math.abs(a-J),1.6*t)*Math.sign(a-J),t===1/0&&(J=Z[2]),(!o||!J||t===1/0)&&(o?ee=Z:J===Z[2]&&(Z=ee=[ee[0],ee[1],J])),Pn(),ee===Z&&J===Z[2]}const As=`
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
`,xo=4,Ge={seaIce:_n,seaWind:Rn,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:xo},()=>new Do)},bends:{value:new Float32Array(xo)},speeds:{value:new Float32Array(xo)},boatCount:{value:0}};function Oi(e,t,o){ks(Un.value)&&Nn();let a=0;for(const n of e){if(n.mode!=="ferry"||Math.hypot(t-n.x,o-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(Ge.ferries.value[a].set(n.x,n.z,-Math.sin(r),Math.cos(r)),Ge.bends.value[a]=n.bend||0,Ge.speeds.value[a]=$a.smoothstep(n.speed||0,.35,5.6),++a===Ge.ferries.value.length)break}Ge.boatCount.value=a}const Ls=`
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
`;async function Ts(){try{return await Ga(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await oo("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Gi(e){const t=new Dt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=bo,t.generateMipmaps=!0,t.anisotropy=Bo()?1:2,t.magFilter=re,t.minFilter=Jn,t.needsUpdate=!0,Ge.waveField.value=t,Ts().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const o=new Uint8Array(256*256);let a=8125;for(let s=0;s<o.length;s++)a=Math.imul(a,1664525)+1013904223>>>0,o[s]=a>>>24;const n=new Dt(o,256,256,Qt);n.wrapS=n.wrapT=bo,n.generateMipmaps=!0,n.magFilter=re,n.minFilter=Qn,n.needsUpdate=!0;const r=new _o(new ja(2,2),new Jt({depthWrite:!1,uniforms:{daylight:xe,grain:{value:n},...$n},vertexShader:`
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
      ${As}
      ${Ls}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,e.add(r),n}const Rt=192,Yt=new Dt(new Uint8Array(Rt*Rt*4),Rt,Rt,Da);Yt.minFilter=Yt.magFilter=re;Yt.needsUpdate=!0;const Hi={lampField:{value:Yt},lampCorner:{value:new Bt(1e6,1e6)}},Zi={points:null,count:0},Vi={walls:new Map,doors:new Map,stale:!1},Xi=`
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
`;function Cs({crop:e,yaw:t,pitchX:o,pitchZ:a,canopies:n,groups:r,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:d}=e,m=u*d,h=f*d,v=at(l,c);if(at(l+m,c+h)!==v)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||at(i.x,i.z)!==v||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const y=[],M=Math.cos(t),A=Math.sin(t);for(const[p,S,b,z="south"]of r){const w=b.split("/");if(z!=="north"&&z!=="south")throw Error("Invalid stall facing");w.forEach((T,R)=>{for(let E=0;E<T.length;E++){const ie=T[E];if(ie===" ")continue;const de=n[ie];if(!de||!["produce","textiles"].includes(de.goods))throw Error("Unknown stall design "+ie);const Te=(E-(T.length-1)*.5)*o,_e=(R-(w.length-1)*.5)*a,Ue=l+p*d+Te*M+_e*A,D=c+S*d+_e*M-Te*A;if(!(Ue>=l&&Ue<l+m&&D>=c&&D<c+h))throw Error("Stall outside market crop");const le=R===0&&(w.length>1||z==="north")?-1:1;y.push({x:Ue,z:D,canopy:de,yaw:t,front:le,heading:t+(le<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const p of s){const[S,b,z,w]=p;if(p.length!==6||!p.every(Number.isFinite)||S===z&&b===w)throw Error("Invalid market lane");if(at(S,b)!==v||at(z,w)!==v)throw Error("Market lane outside tile")}function F(p,S,b,z,w){const T=w+Math.abs(b),R=w+Math.abs(z);if(p+T<=l||S+R<=c||p-T>=l+m||S-R>=c+h)return!1;const E=w*(Math.abs(b)+Math.abs(z));for(const ie of y){const de=ie.x-p,Te=ie.z-S;if(Math.abs(de)<T&&Math.abs(Te)<R&&(!E||Math.abs(de*z-Te*b)<E))return!0}return!1}function x(p,S,b=1.92){return F(p,S,0,0,b)}function k({x:p,z:S,dx:b,dz:z,offset:w,length:T}){const R=b*T/2,E=z*T/2;return F(p+z*w+R,S-b*w+E,R,E,2.4)}return{tile:v,frame:{x:l,z:c,width:m,depth:h},apron:i,yaw:t,stalls:y,lanes:s,obstructed:x,crossesStalls:k}}const Fs={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Yi=Cs(Fs);export{bs as $,si as A,ii as B,_i as C,mi as D,hr as E,hi as F,ri as G,Pr as H,bi as I,j as J,Va as K,Js as L,ei as M,Mi as N,Qs as O,Ds as P,br as Q,Ys as R,Ks as S,Xs as T,Vs as U,ti as V,oi as W,Fs as X,vi as Y,ra as Z,Xt as _,qi as a,Gi as a$,ki as a0,Zi as a1,Vi as a2,Ha as a3,ls as a4,zt as a5,at as a6,ai as a7,Ws as a8,Bs as a9,yn as aA,Za as aB,Ae as aC,Os as aD,pr as aE,li as aF,Gs as aG,yi as aH,Ka as aI,Dr as aJ,ue as aK,B as aL,pi as aM,di as aN,Fi as aO,Ii as aP,fe as aQ,se as aR,Hs as aS,fi as aT,gr as aU,Pi as aV,kt as aW,ia as aX,ci as aY,Ai as aZ,$s as a_,Ni as aa,Ge as ab,Oo as ac,gi as ad,Zs as ae,Na as af,pt as ag,ui as ah,_s as ai,Us as aj,Ns as ak,Ne as al,Li as am,Ci as an,os as ao,Ti as ap,Jr as aq,qs as ar,xo as as,Wi as at,Bi as au,Es as av,mr as aw,_ as ax,wi as ay,xi as az,As as b,Rr as b0,Si as b1,Ui as b2,Ei as b3,Oi as b4,zi as b5,ji as c,Di as d,Fe as e,Xi as f,oo as g,tt as h,Vo as i,to as j,Yi as k,Hi as l,ni as m,Ls as n,Ri as o,Qr as p,Rn as q,mt as r,$i as s,L as t,dr as u,fr as v,Ga as w,cr as x,Cr as y,ur as z};
