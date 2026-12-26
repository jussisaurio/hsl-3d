const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-CzCwkwqG.js","assets/core-ChOuTcgi.js","assets/city-gather-LSy3Y4Ab.js","assets/three-DWDGjvkb.js","assets/bounce-light-BFR42U-c.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as zt,O as Xt,o as rr,s as at,K as Jo,c as dn,Y as ke,j as Ve,k as Oe,g as ut,Z as sr,_ as ir,$ as cr,u as lr,a0 as ur,q as fr,a1 as hr,w as dr,P as pr}from"./three-DWDGjvkb.js";import{i as ta,M as O,V as ct,D as pn,ck as Yt,f as ro,C as so,cr as mr,j as io,$ as bt,an as ea,ar as yr,B as na,F as oa,ah as co,af as mn,Q as Tt,Z as Ze,aX as aa,aR as vr,a as Xe,cB as ra,ay as gr,b4 as sa,cp as ia,at as ca,cG as la,aD as Ye,bg as yn,H as ua,cE as wr,ci as Ln,cK as xr,aB as fa,a2 as Ao,cj as ha,aJ as br,Y as qn,a7 as Mr,m as zr,cL as Sr}from"./core-ChOuTcgi.js";import Kt from"/hsl-3d/assets/data-1492fef4a28c7b732f680d0f.js";import{i as kr,p as Ar}from"./card-only-RD6dG7wJ.js";const Lr=14,Tr=9327,Cr=4742,Fr=1216,Rr=16,Pr=2,Ir={west:-4,east:4,north:-3,south:4},Er={west:-23,east:17,north:-22,south:10},lo={zoom:Lr,originX:Tr,originZ:Cr,tileSize:Fr,terrainStep:Rr,roofStep:Pr,bundledBounds:Ir,bounds:Er},{zoom:Ae,originX:it,originZ:dt,tileSize:C,terrainStep:W,roofStep:pi}=lo,da=Object.freeze(lo.bundledBounds),mi=C/2,N=Object.freeze(lo.bounds),ee=Object.freeze([N.west*C,N.east*C,N.north*C,N.south*C]),Le=2**Ae,vn=Le/2,jr=t=>(t/360*Le+vn-it)*C,Br=t=>(vn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-dt)*C,_r=t=>Math.atan(Math.sinh(Math.PI*(1-(dt+t/C)/vn)))*180/Math.PI,Dr=t=>(t/C+it-vn)*360/Le;function yi(t,e){return[jr(e),Br(t)]}function vi(t,e){return[_r(e),Dr(t)]}function gn(t,e){return it+t+"-"+(dt+e)}function ye(t,e){return gn(Math.floor(t/C),Math.floor(e/C))}const gi=gn(0,0);function Wr(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=Le||o>=Le)throw new RangeError("Tile outside grid "+t);return[n-it,o-dt]}const pa="/detail-index.pack";function $r(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function qr(t,e,n=pa){let o;return function(){return o??(o=e(n).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(t,s)}).catch(r=>{throw o=void 0,r}))}}var Ko;const Rt=((Ko=Kt)==null?void 0:Ko[pa])&&qr(Kt,wn);function wi(){Rt==null||Rt().catch(()=>{})}const xi=()=>Rt==null?void 0:Rt();function ma(t){return!Kt||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(Kt[t]??t.slice(1))}let ya=!0;queueMicrotask(()=>{ya=!1});async function wn(t,e){var a,r;ya&&await Promise.resolve(),Rt&&!Kt[t]&&$r(t)&&((a=e==null?void 0:e.signal)==null||a.throwIfAborted(),await Rt(),(r=e==null?void 0:e.signal)==null||r.throwIfAborted());const n=ma(t),o=await globalThis.fetch(n,e);return!Kt||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function Lo(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const Or=3e4;async function va(t,e,n=[],o){o==null||o.throwIfAborted();const a=t();let r,s;try{return await new Promise((i,c)=>{o&&(s=()=>c(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),a.onmessage=({data:l})=>i(l),Lo(a,c),r=setTimeout(()=>c(Error("Worker job timed out")),Or),e instanceof Promise?e.then(l=>{a.onmessage&&!(o!=null&&o.aborted)&&a.postMessage(l,n)}).catch(c):e!==void 0&&a.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),a.onmessage=null,Lo(a,null),a.terminate()}}function Nr(t){const e=globalThis.__hslBoot,n=ma(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function Ur(t){const e=await Nr(t);if(e)return e;const n=await wn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function uo(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:a=>(a-t)/n,v:a=>(a-e)/o,x:a=>t+a*n,z:a=>e+a*o})}const ga=uo(ee[0],ee[2],ee[1]-ee[0],ee[3]-ee[2]),bi=uo(-3600,-7800,12e3),Mi=uo(-2150,-1800,5200);function fo(t,e=Ae){const n=2**(Ae-e);return{size:C*n,scale:n,west:Math.floor((it+t.west/C)/n),north:Math.floor((dt+t.north/C)/n),east:Math.ceil((it+t.x(1)/C)/n),south:Math.ceil((dt+t.z(1)/C)/n)}}function zi(t){const e=fo(t),n=[];for(let o=e.north;o<e.south;o++)for(let a=e.west;a<e.east;a++){const r=a-it,s=o-dt;n.push({key:gn(r,s),u:t.u(r*C),v:t.v(s*C),width:C/t.width,height:C/t.height})}return n}const Ke=11,Si=1024,Nt=fo(ga,Ke),ki=Nt.size,Pt=Nt.scale,Ai={west:(Nt.west*Pt-it)*C,east:(Nt.east*Pt-it)*C,north:(Nt.north*Pt-dt)*C},Gr=fo(ga,Ke-1);function Li(t,e,n){const o=t===Ke?Nt:t===Ke-1?Gr:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function wa(){const{west:t,north:e,east:n,south:o}=Nt,a=[];for(let r=t;r<n;r++)for(let s=e;s<o;s++){const i=r*Pt-it,c=s*Pt-dt;a.push({key:r+"-"+s,dx:i,dz:c})}return a}const Hr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Hr,path:2,rail:3,transit:2});const B=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Ti=[B.road,B.junction,B.tram,B.railway,B.terminal,B.garden],Ci=[B.pavement,B.kerb,B.tactile,B.zebra,B.line,B.hatch,B.border,B.speed30,B.exposedTram,B.junction],Fi=30,Ri=7.5,Pi=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Ii="Street strips",Ei=6,ji=65536,Bi=1e3;new Set(Object.values(B));B.railway+"",B.terminal+"",B.kerb+"";const $=C/W,ve=$+1;function _i(t,e,n,o=new Float32Array(ve*ve)){for(let a=0;a<ve;a++)for(let r=0;r<ve;r++)o[a*ve+r]=n(t*C+W*r,e*C+W*a);return o}function To(t,e,n,o,a){return t+(e-t)*o+(n-t)*a}function Di(t,e,n){const o=Math.floor(e/W)*W,a=Math.floor(n/W)*W,r=(e-o)/W,s=(n-a)/W,i=t(o+W,a),c=t(o,a+W);return r+s<=1?To(t(o,a),i,c,r,s):To(t(o+W,a+W),c,i,1-r,1-s)}const rt=(N.east-N.west)*$+1,Te=(N.south-N.north)*$+1;function Tn(t){const e=new Int8Array(t),n=new Int16Array(Te*rt);let o=0;for(let r=0;r<Te;r++){let s=0,i=0;for(let c=r*rt;c<(r+1)*rt;c++){const l=r?n[c-rt]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[c]=s+l-i+u,i=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:r,dz:s}of wa())a.set(r+","+s,za(n,r,s));return{heights:n,regions:a}}const xa=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,ba=12,Ma=$*Pt/4;function za(t,e,n,o){const a=Ma+1,r=new Float32Array(a*a);if(!t&&!o)return r.fill(-2);const s=(e-N.west)*$,i=(n-N.north)*$,c=new Int16Array(a+1);c.fill(32767);for(let l=-1;l<a;l++){const u=i+l*4,m=Math.max(u,0),h=Math.min(Te-1,u+4);let d=32767;for(let f=-1;f<a;f++){const p=s+f*4,v=Math.max(p,0),w=Math.min(rt-1,p+4);let S=32767;for(let y=m;y<=h;y++){if(o){for(let g=v;g<=w;g++)S=Math.min(S,ho(o,g,y));continue}const k=y*rt+w;for(let g=y*rt+v;g<=k;g++)S=Math.min(S,t[g])}const L=Math.min(c[f+1],S);c[f+1]=S,f>=0&&l>=0&&(r[l*a+f]=Math.min(L,d)*.1-(xa(e*$+f*4,n*$+l*4)?ba:2)),d=L}}return r}const Vr=Math.ceil(rt/8);function ho(t,e,n){const o=(n>>3)*Vr+(e>>3),a=t.address[o];if(!a)return t.base[o];const r=(n&7)*8+(e&7);return a>0?t.base[o]+t.bytes[(a-1)*64+r]:t.full[(-a-1)*64+r]}const ae=4,Q=ae*$+4,_=Q*2+1;(-N.north*$-Q)*rt+-N.west*$-Q;const be=2,Ot=(ae-be)*$,re=_-Ot,Zr=[[Ot,Ot,re,re]],Xr=[[0,0,_,Ot],[0,Ot,Ot,re],[re,Ot,_,re],[0,re,_,_]];function Sa(t,e,n=new Int16Array(_*_)){const o=new Int8Array(t);let a=0;for(const[r,s,i,c]of e)for(let l=s;l<c;l++){let u=0,m=0;for(let h=l*_+r,d=l*_+i;h<d;h++){const f=l>s?n[h-_]:0;let p=o[a++];p===-128&&(p=o[a++]&255|o[a++]<<8),u=n[h]=p+u+f-m,m=f}}if(a!==o.length)throw Error("Invalid centre grid");return n}function Yr(t){const e=new Map,n=Ma+1,o=new Float32Array(n*n).fill(-2);for(const{dx:a,dz:r}of wa()){if(a>=ae||a+Pt<=-ae||r>=ae||r+Pt<=-ae){e.set(a+","+r,o);continue}const s=o.slice();e.set(a+","+r,s);for(let i=0;i<n;i++){const c=r*$+i*4;if(!(Math.abs(c)>Q-4))for(let l=0;l<n;l++){const u=a*$+l*4;if(Math.abs(u)>Q-4)continue;let m=32767;for(let h=-4;h<=4;h++){const d=(Q+c+h)*_+Q+u;for(let f=d-4;f<=d+4;f++)m=Math.min(m,t[f])}s[i*n+l]=m*.1-(xa(u,c)?ba:2)}}}return e}const Ce=8,St=new Map,Qe=(t,e)=>(t+32768)*65536+e+32768;let ka=0;const Kr=()=>ka;function Wi(t,e){const n=[],o=[],a=new Map,r=new Map,s=([u,m,h])=>{let d=a.get(u);d||a.set(u,d=new Map);let f=d.get(h);return f||d.set(h,f=new Map),f.has(m)||f.set(m,n.push(u,m,h)/3-1),f.get(m)};for(const u of t)if(u!=null&&u.treads)for(let m=0;m<u.treads.length;m+=2)for(let h=u.treads[m];h<u.treads[m+1];h+=3){const[d,f,p]=[0,1,2].map(F=>{const j=3*u.index[h+F];return u.xyz.subarray(j,j+3)});if([d,f,p].every(([F,j,H])=>j<Math.max(0,e(F,H))))continue;const v=f[0]-d[0],w=f[2]-d[2],S=p[0]-d[0],L=p[2]-d[2],y=Math.abs(v*L-w*S),k=f[1]-d[1],g=p[1]-d[1],M=Math.hypot(k*L-w*g,y,v*g-k*S);if(y<1e-4||y<.5*M)continue;const x=o.length/3;o.push(s(d),s(f),s(p));const[T,A,R,P]=[Math.min(d[0],f[0],p[0]),Math.max(d[0],f[0],p[0]),Math.min(d[2],f[2],p[2]),Math.max(d[2],f[2],p[2])].map(F=>Math.floor(F/Ce));for(let F=T;F<=A;F++)for(let j=R;j<=P;j++){const H=r.get(Qe(F,j));H?H.push(x):r.set(Qe(F,j),[x])}}const i=Float64Array.from(r.keys()),c=new Uint32Array(i.length+1);[...r.values()].forEach((u,m)=>{c[m+1]=c[m]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:l(n.length/3).from(o),keys:i,starts:c,list:l(o.length/3).from([...r.values()].flat())}}const Cn=new Map;function $i(t,e){var o;const n=Cn.get(t);if(n)for(const a of n.keys){const r=(o=St.get(a))==null?void 0:o.filter(s=>s.floor!==n);r!=null&&r.length?St.set(a,r):St.delete(a)}Cn.delete(t),e&&(Cn.set(t,e),e.keys.forEach((a,r)=>{const s={floor:e,from:e.starts[r],to:e.starts[r+1]},i=St.get(a);i?i.push(s):St.set(a,[s])})),ka++}const Qr=(t,e)=>St.has(Qe(Math.floor(t/Ce),Math.floor(e/Ce)));function Aa(t,e,n){const o=St.size&&St.get(Qe(Math.floor(t/Ce),Math.floor(e/Ce)));if(!o)return n;let a=n;for(const{floor:{xyz:r,corners:s,list:i},from:c,to:l}of o)for(let u=c;u<l;u++){const m=3*i[u],h=3*s[m],d=3*s[m+1],f=3*s[m+2],p=r[h],v=r[h+2],w=r[d]-p,S=r[d+2]-v,L=r[f]-p,y=r[f+2]-v,k=t-p,g=e-v,M=w*y-S*L,x=(k*y-g*L)/M,T=(w*g-S*k)/M;if(x<-1e-6||T<-1e-6||x+T>1.000001)continue;const A=r[h+1]+x*(r[d+1]-r[h+1])+T*(r[f+1]-r[h+1]);A>a&&(a=A)}return a}let se;async function Jr(t){if(typeof Worker>"u")return Tn(t);try{return await va(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?Tn(t):Tn(await po())}}let st,xt,ts,Ut=rt,ze=Te,Fe=-N.west*$,xn=-N.north*$;async function po(t="/terrain.bin"){return Ur(t)}let K=!1,Re=!1,Ne,bn=0,Fn,_e=0;async function Je(t){const e=await po(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(st=Sa(e,Zr),K=Re=!0):({heights:st,blocks:xt,regions:se}=await Jr(e),K=Re=!1),Ut=K?_:rt,ze=K?_:Te,Fe=K?Q:-N.west*$,xn=K?Q:-N.north*$,bn++}async function La(){const t=await po("/surround.bin");Sa(t,Xr,st),se=void 0,bn++,Re=!1,performance.mark("hsl-surround")}async function es(){await os(),Re&&(Ne??(Ne=La().catch(async()=>{try{await Je()}finally{Ne=void 0}})),await Ne)}function Co(t,e,n=!1){return Re?(!Ne&&performance.now()>=_e&&es().catch(()=>{_e=performance.now()+5e3}),t>=-be&&t<be&&e>=-be&&e<be):!K||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!Fn&&performance.now()>=_e&&(Fn=Je().catch(o=>{Fn=null,_e=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function qi(){return K}async function ns(){var t,e;if((t=Kt)!=null&&t["/centre.bin"])try{await Je("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await La();return}catch(n){console.warn("Loading full terrain",n)}return Je()}function os(){return ts??(ts=ns().catch(t=>{console.warn("Terrain unavailable",t)}))}function yt(t,e){return(xt?ho(xt,t,e):st[e*Ut+t])*.1}function Et(t,e){if(!st&&!xt)return 0;const n=t/W,o=e/W,a=Math.floor(n),r=Math.floor(o),s=n-a,i=o-r,c=a+Fe,l=r+xn;if(K&&(c<0||l<0||c>=Ut||l>=ze))return 0;const u=Math.max(0,Math.min(Ut-1,c)),m=Math.max(0,Math.min(ze-1,l));if(s===0&&i===0)return yt(u,m);const h=c<0||c>=Ut-1?u:u+1,d=l<0||l>=ze-1?m:m+1,f=yt(h,m),p=yt(u,d);if(s+i<=1){const w=yt(u,m);return w+(f-w)*s+(p-w)*i}const v=yt(h,d);return v+(p-v)*(1-s)+(f-v)*(1-i)}let ft;const Oi=t=>{ft!==t&&bn++,ft=t},Ni=()=>bn+Kr();function Mn(t,e,n,o,a,r){if(n===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=Et(t,e),i=Aa(t,e,s);if(!ft)return i;const c=n===void 0?i:Math.max(i,ft(t,e,s,n,o,a));if(r===void 0)return c;const l=Math.max(i,ft(t,e,s,NaN,NaN,a));return Math.abs(l-r)<Math.abs(c-r)?l:c}const as=(t,e)=>Mn(t,e,0,0),rs=(t,e)=>Mn(t,e,NaN,NaN),ss=(t,e)=>Aa(t,e,Et(t,e)),Ui=(t,e,n,o,a)=>a>0?rs(t,e):a<0?ss(t,e):Mn(t,e,n,o),Gi=(t,e)=>{var n;return Qr(t,e)||!!((n=ft==null?void 0:ft.near)!=null&&n.call(ft,t,e))};function Hi(t,e,n){const o=as(t,e);return n>0?Math.max(o,Et(t,e)+n):o+(n||0)}let Ta,Ca;const is=(t,e,n)=>Mn(t,e,Ta,Ca,4,n);function Vi(t,e){return Ta=t,Ca=e,is}function Zi(){if(K)return st.slice();const t=new Int16Array(_*_);if(!st&&!xt)return t;for(let e=0;e<_;e++){const n=xn-Q+e;if(xt)for(let o=0;o<_;o++)t[e*_+o]=ho(xt,Fe-Q+o,n);else{const o=n*Ut+Fe-Q;t.set(st.subarray(o,o+_),e*_)}}return t}function Xi(t,e){return K&&(se??(se=Yr(st))),(se==null?void 0:se.get(t+","+e))??za(K?null:st,t,e,xt)}function ge(t,e,n,o,a,r){return a+r<=1?t+(e-t)*a+(n-t)*r:o+(n-o)*(1-a)+(e-o)*(1-r)}function Yi(t,e,n){const o=t/W,a=e/W,r=Math.floor(o),s=Math.floor(a),i=o-r,c=a-s,l=.5/W,u=r+Fe,m=s+xn;if(!st&&!xt||u<0||m<0||u>=Ut-1||m>=ze-1||i<=l||i>=1-l||c<=l||c>=1-l)return!1;const h=yt(u,m),d=yt(u+1,m),f=yt(u,m+1),p=yt(u+1,m+1);return n[0]=ge(h,d,f,p,i,c),n[1]=ge(h,d,f,p,i+l,c)-ge(h,d,f,p,i-l,c),n[2]=ge(h,d,f,p,i,c+l)-ge(h,d,f,p,i,c-l),!0}const Fa="https://tiles.openfreemap.org/planet/20261122_124456_pt",Ki={type:"vector",tiles:[Fa+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:Ae};function cs(){const{west:t,east:e,north:n,south:o}=da,a=[];for(let r=t;r<e;r++)for(let s=n;s<o;s++)a.push(gn(r,s));return a}function Qi(t,e){const{west:n,east:o,north:a,south:r}=da;return t>=n&&t<o&&e>=a&&e<r}function Ji(t,e){return`${Fa}/${Ae}/${it+t}/${dt+e}.pbf`}const ls=4,tn=2,Ra=6,Pa=1.125,me=45,Fo=2*Math.PI,mo=Float32Array.from({length:me+1},(t,e)=>Ra*Pa**e),Ia=Int32Array.from({length:me},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*mo[e+1])))),en=new Int32Array(me+1);for(let t=0;t<me;t++)en[t+1]=en[t]+Ia[t];en[me];const us=t=>{let e=Math.min(me-1,Math.max(0,Math.floor(Math.log(t/Ra)/Math.log(Pa))));for(;e&&mo[e]>t;)e--;return e};function fs(t,e,n,o,a,r=0,s=.3){const i=a[r]-s-e,c=a[r+3]+s-e,l=a[r+2]-s-o,u=a[r+5]+s-o,m=Math.hypot(Math.max(i,-c,0),Math.max(l,-u,0))-2*tn;if(m<mo[1])return!1;const h=a[r+4]+s-n,d=h/(h>0?m:Math.hypot(Math.max(-i,c),Math.max(-l,u))+2*tn),f=us(m),p=Ia[f],v=en[f];let w,S,L,y;u<0?(w=i,S=i>0?l:u,L=c,y=c<0?l:u):l>0?(w=c,S=c<0?u:l,L=i,y=i>0?u:l):i>0?(w=L=i,S=l,y=u):(w=L=c,S=u,y=l);const k=Math.floor(Math.atan2(w,-S)/Fo*p)-1;let g=Math.floor(Math.atan2(L,-y)/Fo*p)+1;if(g<k&&(g+=p),g-k>=p)return!1;for(let M=k;M<=g;M++)if(t[v+(M+p)%p]<=d)return!1;return!0}const Ct=96,Rn=Ct;function hs(t,e=5,n,o){const a=n?n.length:t.length/e,r=o??new Float32Array(Math.ceil(a/Rn)*6);for(let s=0,i=0;s<a;s+=Rn){let c=1/0,l=1/0,u=1/0,m=-1/0,h=-1/0,d=-1/0;for(let f=s,p=Math.min(s+Rn,a);f<p;f++){const v=(n?n[f]:f)*e;c=Math.min(c,t[v]),m=Math.max(m,t[v]),l=Math.min(l,t[v+1]),h=Math.max(h,t[v+1]),u=Math.min(u,t[v+2]),d=Math.max(d,t[v+2])}r[i++]=c-.1,r[i++]=l-.1,r[i++]=u-.1,r[i++]=m+.1,r[i++]=h+.1,r[i++]=d+.1}return r}const Qt=new ta,Ft=Qt.planes.slice(),Pn=new O,In=new O,Ro=new O,Po=new O;let Io=!1;const Z={table:null,camera:null};let nn=null,Ea=0,It=null;const mt=new ct,ja=new O,On=(t,e,n)=>{const o=Math.max(t[e]-mt.x,mt.x-t[e+3],0),a=Math.max(t[e+1]-mt.y,mt.y-t[e+4],0),r=Math.max(t[e+2]-mt.z,mt.z-t[e+5],0);return o*o+a*a+r*r>n*n},Ie=(t,e)=>!(nn&&nn[Ea+e/6])&&Sn(t,e)&&!(It&&On(t,e,It[e/6]));function zn(t,e){if(!(Io&&Pn.equals(t.projectionMatrix)&&In.equals(t.matrixWorldInverse)&&Ro.equals(e))){Pn.copy(t.projectionMatrix),In.copy(t.matrixWorldInverse),Ro.copy(e),Po.multiplyMatrices(Pn,In),Qt.setFromProjectionMatrix(Po.multiply(e));for(const n of Qt.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;Io=!0}}let Gt=6;function Sn(t,e){for(let n=0;n<Gt;n++){const o=Ft[n],a=o.normal;if(a.x*t[e+o.xCorner]+a.y*t[e+o.yCorner]+a.z*t[e+o.zCorner]+o.constant<0)return n&&(Ft[n]=Ft[0],Ft[0]=o),!1}return!0}const de=16,J=de*6;function Nn(t,e){const n=e??new Float32Array(Math.floor(t.length/J)*6);for(let o=0,a=0;a<n.length;o+=J,a+=6)for(let r=0;r<3;r++){let s=t[o+r],i=t[o+r+3];for(let c=o+r+6;c<o+J;c+=6)s=Math.min(s,t[c]),i=Math.max(i,t[c+3]);n[a+r]=s,n[a+r+3]=i}return n}function Un(t,e,n,o){for(;n<o;)if(n%J===0&&n+J<=o&&!Sn(e,n/de))n+=J;else{if(Ie(t,n))break;n+=6}return n}function Eo(t,e,n,o){for(;n>o;)if(n%J===0&&n-J>=o&&!Sn(e,n/de-6))n-=J;else{if(Ie(t,n-6))break;n-=6}return n}function tc(t){const e=t.geometry;let n=new Int32Array(64),o=new Int32Array(64),a=0,r;return{begin(s){({boxes:r}=t.clusters),zn(s,t.matrixWorld),Gt=6;for(let i=0;i<6;i++)Ft[i]=Qt.planes[i];kn(t,r),It=null,a=0},add(s,i){for(let c=s,l=s+i;c<l;){const u=Math.floor(c/Ct),m=Math.min(l,(u+1)*Ct);if(Ie(r,6*u)){const h=a?c-n[a-1]-o[a-1]:-1;if(h===0||h>0&&h<=3*Ct&&n[a-1]>=s)o[a-1]=m-n[a-1];else{if(a===n.length){const[d,f]=[n,o];(n=new Int32Array(2*a)).set(d),(o=new Int32Array(2*a)).set(f)}n[a]=c,o[a++]=m-c}}c=m}},first(){e.setDrawRange(a?n[0]:0,a?o[0]:0)},rest(s){if(a<2||s.missed)return;const i=s.getContext(),c=e.index.array.BYTES_PER_ELEMENT;let l=0;for(let u=1;u<a;u++)n[u]*=c,l+=o[u];s.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i.TRIANGLES,o,1,c===2?i.UNSIGNED_SHORT:i.UNSIGNED_INT,n,1,a-1),s.info.update(l,i.TRIANGLES,1)}}}const ec=(t,e)=>!!Z.table&&t.veilAt>=0&&Z.table[t.veilAt+e]===1;function kn(t,e){return nn=Z.table&&t.veilAt>=0&&t.veilAt+e.length/6<=Z.table.length?Z.table:null,Ea=t.veilAt,nn}function ds(t,e,n){if(!kn(t,e))return!0;It=null,zn(Z.camera,t.matrixWorld),Gt=6;for(let o=0;o<6;o++)Ft[o]=Qt.planes[o];return Un(e,n,0,e.length)<e.length}const jo=new ct;function ps(t,e,n){const o=new Yt,a=new Yt,r=new O;for(let s=0;s<n.length;s+=3)o.expandByPoint(jo.fromArray(n,s));for(let s=n.length*de;s<e.length;s+=3)o.expandByPoint(jo.fromArray(e,s));return a.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),a.copy(o).applyMatrix4(r)),s.intersectsBox(a)&&(!Z.table||ds(this,e,n))):!1},o}function nc(t,e,n,o=!1){const a=t.geometry,r=Nn(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?ps(t,e,r):null,i=288,c=18,l=1+Math.floor(e.length/((o?c:i)+6)),u=l+(o?9:0);let m=new Int32Array(u),h=new Int32Array(u),d,f,p,v,w,S;function L(y,k){for(;v&&w<v.length;){const g=v[w],M=g[1],x=M+g[2];if(M>=k)break;if(M>y&&(m[p]=y*S,h[p++]=M-y),x>=k)return;y=Math.max(y,x),w++}k>y&&(m[p]=y*S,h[p++]=k-y)}return t.onBeforeRender=function(y,k,g,M,x,T){var te;n==null||n(y,k,g),p=0,f=a.drawRange.count;const A=Math.min(f,((te=a.index)==null?void 0:te.count)??a.attributes.position.count);if(!A)return;zn(g,this.matrixWorld),Gt=0;for(let q=0;q<6;q++){const _t=Qt.planes[q],pt=_t.normal;s&&pt.x*(pt.x>0?s.min.x:s.max.x)+pt.y*(pt.y>0?s.min.y:s.max.y)+pt.z*(pt.z>0?s.min.z:s.max.z)+_t.constant>=0||(Ft[Gt++]=_t)}v=a.userData.hidden,It=g.isPerspectiveCamera&&this.reaches||null,It&&mt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(ja.copy(this.matrixWorld).invert());const R=kn(this,e)||Gt||It;if(!R&&!(v!=null&&v.length)){a.setDrawRange(0,A);return}const P=R?Un(e,r,0,e.length):0;if(P===e.length){a.setDrawRange(0,0);return}const F=R?Eo(e,r,e.length,P+6):e.length;let j=P/6*Ct;const H=Math.min(A,F/6*Ct);if(w=0,v!=null&&v.length&&l+v.length>m.length){const q=l+Math.max(8,v.length*2);m=new Int32Array(q),h=new Int32Array(q)}const jt=(x==null?void 0:x.transparent)&&x.side===pn&&!x.forceSinglePass;d=o&&a.index&&!T&&!(x!=null&&x.wireframe)&&!jt&&y.extensions.get("WEBGL_multi_draw");const Be=g.userData.riding||g.position.y>=500,Bt=d?Be?84:c:i;S=d?a.index.array.BYTES_PER_ELEMENT:1;for(let q=P+Bt;q<F-6&&R;q+=Bt){if(Ie(e,q))continue;const _t=Un(e,r,q+6,F),pt=Eo(e,r,q,P);q=_t,!(_t-pt<Bt)&&(L(j,Math.min(H,pt/6*Ct)),j=_t/6*Ct)}L(j,H),a.setDrawRange(p?m[0]/S:0,p?h[0]:0)},t.onAfterRender=function(y,k,g,M,x,T){try{if(p<2||y.missed)return;if(d){const A=y.getContext(),R=a.index.array.BYTES_PER_ELEMENT===2?A.UNSIGNED_SHORT:A.UNSIGNED_INT;d.multiDrawElementsWEBGL(A.TRIANGLES,h,1,R,m,1,p-1);let P=0;for(let F=1;F<p;F++)P+=h[F];y.info.update(P,A.TRIANGLES,1);return}for(let A=1;A<p;A++)a.setDrawRange(m[A],h[A]),y.renderBufferDirect(g,k,a,x,this,T)}finally{a.setDrawRange(0,f)}},()=>{const y=a.attributes.position;hs(y.array,3,a.index.array,e),Nn(e,r),t.clusters.refits++}}const ms=(t,e,{elements:n})=>Z.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function oc(t,e,n,o=1/0,a=!1,r=typeof o=="function"?o:null){const s=[],i=typeof e=="number"?null:e;let c,l;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(u,m,h){n==null||n(u,m,h),c=u.getContext().getExtension("HSL_copies");const{boxes:d}=this.clusters,f=this.geometry,p=this.isPoints?f.drawRange.start:0,v=p+(this.isPoints?Math.min(f.drawRange.count,f.attributes.position.count-p):this.isInstancedMesh?this.count:f.instanceCount);if(!c||!(f.index??f.attributes.position)||(i?i[d.length/6]:d.length/6*e)<v)return;zn(h,this.matrixWorld),Gt=6;for(let y=0;y<6;y++)Ft[y]=Qt.planes[y];kn(this,d),It=null,s.length=0;const w=o<1/0,S=Z.hides&&(!this.frustumCulled||this.userData.goesBelow);(r||w)&&mt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(ja.copy(this.matrixWorld).invert());const L=a?0:Math.floor(200/(this.isPoints?2:(f.index??f.attributes.position).count/3));for(let y=i?0:p/e*6;y<d.length;y+=6){const k=i?i[y/6]:y/6*e;if(k>=v)break;if(y%J===0&&y+J<=d.length&&(w&&On(l,y/de,o)||!Sn(l,y/de))){y+=J-6;continue}let g=i?i[y/6+1]-k:e;if(r){const x=r(y/6,mt);g=i?Math.min(g,x):x?g:0}if(!g||w&&On(d,y,o)||!Ie(d,y)||S&&ms(d,y,this.matrixWorld))continue;const M=s.length-2;M>=0&&k-s[M]-s[M+1]<=L?s[M+1]=k+g-s[M]:s.push(k,g)}c.next(s)},t.onAfterRender=()=>c==null?void 0:c.next(null),u=>{t.clusters={boxes:u,refits:t.clusters.refits+1},l=Nn(u)}}const Bo=new Yt,ys=new Yt,we=new Yt,_o=new O;function ac(t,e,n=.1){const{geometry:o,count:a}=t,r=new Float32Array(Math.ceil(a/e)*6);o.boundingBox||o.computeBoundingBox(),Bo.copy(o.boundingBox);for(let s=0,i=0;s<a;s+=e,i+=6){we.makeEmpty();for(let c=s;c<Math.min(a,s+e);c++)t.getMatrixAt(c,_o),we.union(ys.copy(Bo).applyMatrix4(_o));we.expandByScalar(n),we.min.toArray(r,i),we.max.toArray(r,i+3)}return r}const Do=.6,vs=60,ie=new Yt,kt=new Yt,Gn=new ct,Mt=new Map,Se=new Set,En=[],gs=new Set,fe=new Set,jn=new ta,ws=new O;let vt,Ba,yo=0,on=0,an=0,Hn=0,Vn=!1,Wo=-1,rn=-1/0,De="",ce=[],ht=[],_a=!0,Zn=!1,le;const Bn=new ct,_n=new ct;let $o=0,Xn=60,Da=0;async function rc(){const t=await wn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=cs();if(e.byteLength!==n.length*(C/ls)**2)throw Error("solids.bin belongs to other tiles");Ba=new Set(n),vt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-Cs6-HgOT.js",import.meta.url),{type:"module"});const o=n.map(a=>{const[r,s]=Wr(a);return{key:a,column:r,row:s}});vt.postMessage({solids:e,tiles:o},[e]),vt.onmessage=({data:a})=>{if(Vn=!1,Xn+=(performance.now()-Da-Xn)*.3,a.epoch!==yo||a.turn<Hn)return void(le=a.slopes);a.meshes=[];for(const[r,s]of Mt)s.first<a.hidden.length&&a.hidden[s.first]&&!r.children.length&&a.meshes.push(r);ht=[a,...ht],ht.length>2&&(le=ht.pop().slopes)},vt.onerror=()=>{vt=void 0,ht=[]}}const Wa=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function xs(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(ie);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(ie);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),kt.copy(e.boundingBox).expandByScalar(1),kt.isEmpty()||ie.intersect(kt)),ie}function bs(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,a=new Float32Array((o+1)*6);if(xs(t).applyMatrix4(n),ie.min.toArray(a,0),ie.max.toArray(a,3),!a.every(Number.isFinite))return 0;const r=n.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let c=0;c<o*6;c++)a[c+6]=e.boxes[c]+r[12+c%3];else for(let c=0;c<o;c++)kt.min.fromArray(e.boxes,c*6),kt.max.fromArray(e.boxes,c*6+3),kt.applyMatrix4(n),kt.min.toArray(a,c*6+6),kt.max.toArray(a,c*6+9);const s={first:on,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,pose:new O().copy(n),seen:rn};return on+=o+1,Mt.set(t,s),fe.add(t),ce.push({first:s.first,boxes:a}),o+1}function Ms(){let t=0;for(const e of Se)if(Se.delete(e),Mt.has(e)||(t+=bs(e)),t>3e3)break}function Yn(t,e){Mt.delete(t),an+=e.size,fe.delete(t),t.veilAt=-1}function zs(t,e){rn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const a=Mt.get(o);if(a){if(a.seen=e,Wa(a,o)||(Yn(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Se.add(o)};t.traverse(n);for(const o of gs)n(o);for(const[o,a]of Mt)a.seen!==e&&Yn(o,a);for(const o of Se)o.veilAsked!==e&&Se.delete(o);an>2e4&&an>on/2&&Ss()}function Ss(){for(const[t,e]of Mt)Yn(t,e);yo++,on=an=0,ce=[],ht=[]}function sc(t,e,n,o,a){if(!vt)return;const r=a-$o;r>0&&(r<200&&Bn.distanceTo(t)<4?_n.lerp(Gn.copy(t).sub(Bn).divideScalar(r),.3):_n.set(0,0,0),Bn.copy(t),$o=a);const s=[...o].filter(p=>Ba.has(p)),i=s.join(),c=i!==De;if(c&&De&&!De.split(",").every(p=>s.includes(p))&&(ht=[],Hn++),Vn||t.y>vs)return;(Wo!==n||a-rn>2e3)&&a-rn>300&&(Wo=n,zs(e,a)),Ms();const l=Gn.copy(_n).multiplyScalar(Xn+40),u=Math.hypot(l.x,l.z);u>6&&l.multiplyScalar(6/u);const m=t.x+l.x,h=t.z+l.z,d=t.y+Math.max(0,l.y)+Do,f=ht[0];!c&&!ce.length&&f&&Math.hypot(f.x-m,f.z-h)<.35*tn&&f.top>=t.y+Math.max(0,l.y)&&f.top<t.y+3*Do||(Vn=!0,Da=a,vt.postMessage({epoch:yo,turn:Hn,x:m,top:d,z:h,things:ce,standing:c?s:void 0,back:le},[...ce.map(({boxes:p})=>p.buffer),...le?[le.buffer]:[]]),le=void 0,De=i,ce=[])}const Kn=[];function ks(t){var e;jn.setFromProjectionMatrix(ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of fe)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,jn))??jn.intersectsObject(n))&&Kn.push(n)}const $a=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=tn&&o.y<=e,Dt=new Float64Array(6);function As(t){const e=vt&&_a&&Zn&&ht.find(o=>$a(o,t));if(!e||t.y<Et(t.x,t.z))return;const n=(o,a,r,s,i,c=i)=>(Dt[0]=o-i,Dt[1]=r,Dt[2]=a-c,Dt[3]=o+i,Dt[4]=s,Dt[5]=a+c,fs(e.slopes,e.x,e.top,e.z,Dt));return n.table=e,n}function Ls(t,e,n){var r,s;Zn=!((r=t.absent)!=null&&r.call(t));const o=Gn.setFromMatrixPosition(e.matrixWorld),a=vt&&_a&&Zn&&ht.find(i=>$a(i,o));if(!a||o.y<Et(o.x,o.z))return n();for(const i of a.meshes){const c=Mt.get(i);!i.visible||!c||fe.has(i)||!Wa(c,i)||((s=t.knows)==null?void 0:s.call(t,i))===!1||(i.visible=!1,En.push(i))}fe.size&&ks(e),Z.table=a.hidden,Z.camera=e,Z.hides=As(o);try{return n()}finally{for(Z.table=Z.hides=null;En.length;)En.pop().visible=!0;for(const i of Kn)fe.delete(i)&&(i.veilAt=Mt.get(i).first+1);Kn.length=0}}const qo=new WeakSet;let Oo=-1/0;async function Ts(t,e,n=4e3){const o=performance.now()+n;for(let a;(a=performance.now())<o&&t.info.programs.includes(e);){if(qo.has(e))return!0;a-Oo>6&&e.isReady()&&(Oo=a,e.getUniforms()&&qo.add(e)),await new Promise(requestAnimationFrame)}return!1}async function sn(t,e,n,o){const a=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(a)}await Promise.all(e.map(({material:u})=>Ts(t,t.properties.get(u).currentProgram)));const r=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),i=o?o.scissor.clone():t.getScissor(new ro),c=(u,m,h,d,f)=>{o?(o.scissorTest=u,o.scissor.set(m,h,d,f)):(t.setScissorTest(u),t.setScissor(m,h,d,f))},l=t.getRenderTarget();t.autoClear=!1,c(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{c(s,...i),t.autoClear=r,t.setRenderTarget(l)}await t.getContext().whole()}class Cs extends mr{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Pe=new Cs;let cn=0;function Ee(){cn++}const ic=()=>cn;Pe.addEventListener("childadded",Ee);Pe.addEventListener("childremoved",Ee);const Fs=24;function Rs(){return zt.value?18:34}const lt=new ct;function Ps(t,e,n,o,a){const r=t.matrixWorld.elements,s=t.projectionMatrix.elements,i=1/s[0],c=1/s[5],l=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*c;lt.subVectors(t.position,e);const u=Math.abs(lt.x*r[0]+lt.y*r[1]+lt.z*r[2]),m=Math.abs(lt.x*r[4]+lt.y*r[5]+lt.z*r[6]),h=Math.abs(lt.x*r[8]+lt.y*r[9]+lt.z*r[10]),d=(t.position.y-150)/l-h;return Math.max(n*(u/i+h),o*(m/c+h))<2*(a-2)*d}function Is(){}function Es({child:t}){t.updateMatrixWorld(!0),Ee()}function cc(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Is,t.addEventListener("childadded",Es),t.addEventListener("childremoved",Ee)}let b;function No(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Tt:Ze,t.blendDstAlpha=e?Ze:Tt}const Uo=new so,js=t=>t.sceneSamples?.75:0;function qa(){const t=new io(1,1,{depthTexture:new ea(1,1,yr),minFilter:bt,magFilter:bt}),e=new na;e.setAttribute("position",new oa([-1,-1,0,3,-1,0,-1,3,0],3));const n=new co(e,new mn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new Xe},border:{value:0},cubic:{value:!1},toOld:{value:new O},toNew:{value:new O},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:vr,alphaToCoverage:!0,blending:aa,blendSrc:Tt,blendDst:Ze,blendSrcAlpha:Ze,blendDstAlpha:Tt}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new O,view:new O,stamp:-1/0,lens:new gr,eye:new ct,orientation:new ra,previous:new O,current:new O,remaining:0}}async function lc(t,e,n,o){b||(b=qa(),e.add(b.copy)),o!==null&&await sn(t,[b.copy],n,b.target),o!==void 0&&await sn(t,[b.copy],n,o)}function uc(t){b!=null&&b.borrowed&&b.full===t&&(b.version=-1)}function Go(t,e,n,o,a){const{copy:r,target:s}=b,{uniforms:i}=r.material;try{t.setRenderTarget(o||s);const c=t.getClearAlpha();t.getClearColor(Uo),t.setClearColor(0,i.ground.value=js(t));try{Ls(t,n,()=>t.render(Pe,n))}finally{t.setClearColor(Uo,c)}o&&!a&&(t.setRenderTarget(s),i.image.value=o.texture,i.depths.value=o.depthTexture,r.visible=!0,No(r.material,!0),t.render(r,e))}catch(c){throw b.version=-1,c}finally{t.setRenderTarget(o),r.visible=!1,No(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function fc(t,e,n,o,a=null,r=!1,s=490,{width:i,height:c,part:l,renew:u}=t.domElement){var R;b||(b=qa(),e.add(b.copy));const{copy:m,target:h,projection:d,view:f}=b,p=m.material.uniforms,v=!!a&&r,w=a?r?Rs():0:zt.value?0:Fs,S=i+2*w,L=c+2*w,y=a?i:S,k=a?c:L,g=b.full===a&&b.day===zt.value&&b.sky===Xt()&&b.version===cn&&b.border===w&&h.width===y&&h.height===k&&d.equals(n.projectionMatrix)&&o>=b.stamp,M=g&&f.equals(n.matrixWorldInverse),x=w?b.lens:n;if(w&&!M){x.copy(n,!1);const P=x.projectionMatrix.elements;P[0]*=i/S,P[5]*=c/L,P[8]*=i/S,P[9]*=c/L,x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),b.current.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse)}const T=r&&n.position.y>=500&&!((R=n.view)!=null&&R.enabled)&&(!!a||!zt.value),A=T&&g&&!M&&b.remaining>0&&o-b.stamp<37&&Math.abs(b.orientation.dot(n.quaternion))>.99999999&&b.eye.distanceTo(n.position)*c*n.projectionMatrix.elements[5]<(a?2*(w-2):40)*(n.position.y-150)&&Ps(n,b.eye,i,c,w);p.fresh.value=!A,p.border.value=w,p.cubic.value=v&&zt.value,A?(b.remaining--,p.toOld.value.multiplyMatrices(b.previous,b.current.invert()),p.toNew.value.copy(p.toOld.value).invert()):M&&l&&a&&!w&&o-b.stamp<s?(u(l,n,b.lens,[a,h],i,c,()=>Go(t,n,b.lens,a,!1)),t.setRenderTarget(a)):(!M||o-b.stamp>=s)&&(b.borrowed=v,b.border=w,h.setSize(y,k),p.inverseSize.value.set(1/S,1/L),b.remaining=T?2:0,b.eye.copy(n.position),b.orientation.copy(n.quaternion),b.previous.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),b.full=a,b.day=zt.value,b.sky=Xt(),b.stamp=o,b.version=cn,d.copy(n.projectionMatrix),f.copy(n.matrixWorldInverse),Go(t,n,x,a,v)),v&&(t.setRenderTarget(h),p.image.value=a.texture,p.depths.value=a.depthTexture,m.material.uniformsNeedUpdate=!0),Pe.visible=!1,m.visible=!0;try{return t.render(e,n),v?h:a}finally{Pe.visible=!0,m.visible=!1}}const Oa=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,tunnelGlass:.165,stationRoof:.17,lampPaths:.18,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),hc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),dc=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Na=19,pc=t=>t===Na?1.42:2.11,Ua=3,Ga={value:[0,1,0]},An=new sa(1,1);An.deleteAttribute("uv");An.deleteAttribute("normal");const Ha=new mn({uniforms:{season:rr,crownRay:Ga},depthTest:!1,depthWrite:!1,transparent:!0,side:pn,forceSinglePass:!0,blending:aa,blendSrc:Tt,blendDst:Tt,blendSrcAlpha:Tt,blendDstAlpha:Tt,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Na}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Bs(){const t=new ia(An,Ha,1);return t.renderOrder=Oa.crownShade,t.setColorAt(0,new so),t.frustumCulled=!1,t}function mc(t){const e=new ia(An,Ha,0);return e.renderOrder=Oa.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(Ua),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let G=ke[0],ln=2048,At=512;const tt=new ca(-1,1,-1,1,1,600);tt.layers.set(1);tt.up.set(0,0,-1);const Wt=tt.clone();Wt.layers.set(Ua);const vo=new la({side:pn});vo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const xe=t=>new io(ln,ln,{format:yn,type:ua,minFilter:bt,magFilter:bt,depthBuffer:!1,...t}),Va=new na;Va.setAttribute("position",new oa([-1,-1,0,3,-1,0,-1,3,0],3));const _s="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function go(t,e){const n=new co(Va,new mn({vertexShader:_s,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const gt=65,Jt=new Ye(new Uint16Array(gt*gt),gt,gt,yn,ua);Jt.minFilter=Jt.magFilter=bt;const X={shade:{value:null},leap:{value:new ct},metre:{value:1/G}},Ht={ray:at.sunRay.value,power:[0,0,0],air:[0,0,0]},wo=go(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:X.shade,leap:X.leap}),Za=t=>go(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:X.shade,metre:X.metre}),xo=Za("min"),bo=Za("max"),pe=new wr,Mo=go(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:X.shade}),Xa=Bs();var Qo;const zo=!Jo("bounce")&&(!dn()||!!((Qo=globalThis.location)!=null&&Qo.search.includes("bounce")));let z,Ya,Ka,Ue=!0,Qn=0,Jn,D=0,V=0,I,Ge=-1,ne,Me;function Qa(t){t&&I&&(t.max.x<I.x||t.min.x>I.x+I.size||t.max.z<I.z||t.min.z>I.z+I.size)||(Ue=!0,Qn=performance.now(),Jn??(Jn=Qn))}const Ds=5e3;let un=1/0;function Ws(){var r;un=1/0;const{city:t,shades:e,houses:n,shown:o,glow:a}=z;for(const s of[t,...e])s.dispose();if((r=a[1])==null||r.dispose(),a[1]=null,!ut.cityFrame.value.w&&!zo)for(const s of[n,o])s.dispose()}function Ja(t){dn()&&(ln=1024,At=256);const e=Promise.all([Ln(()=>import("./compute-CzCwkwqG.js"),__vite__mapDeps([0,1])),Ln(()=>import("./city-gather-LSy3Y4Ab.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:a,gatherWGSL:r}])=>{const s=n(t);return Object.assign(z,{work:s,gatherNumbers:a,gather:s.kernel({name:"city light",code:r(gt)}),atlas:()=>s.texture(o,At*Ve,At*Oe/Ve*1.5)}),z.gather.built}).catch(console.warn);z={city:xe({depthBuffer:!0,minFilter:Ao,magFilter:Ao}),shades:[xe(),xe()],houses:xe(),shown:xe({format:fa}),glow:[null,null],gather:null},Ya=sn(t,[wo,xo,bo],pe,z.shades[0]).then(()=>e).then(()=>sn(t,[Mo,Xa],pe,z.shown)).then(()=>{var n;Ka=!!((n=z.gather)!=null&&n.ready),un=performance.now()}),zo&&Ln(async()=>{const{bounce:n}=await import("./bounce-light-BFR42U-c.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{sr.bounce=(o,a,r,s,i)=>n(o,a,r,s,i,qs(),Et(a.position.x,a.position.z))}).catch(console.warn)}function yc(t){return z||Ja(t),{linked:Ya,camera:pe,casters:{material:vo,camera:tt,target:z.city},draws:[[wo,z.houses],[xo,z.houses],[bo,z.houses],[Mo,z.shown],[Xa,z.shown]]}}let wt,nt,ue;const Dn=(t,e)=>t.every((n,o)=>n===e[o]);function vc(t,e=2500){return nt==null||nt(),wt=t,new Promise(n=>{const o=setTimeout(()=>nt==null?void 0:nt(),e);nt=()=>{clearTimeout(o),wt=nt=void 0,n()}})}const $s=()=>ue&&at.dayMix.value===1&&Dn(ue.ray,at.sunRay.value)&&Dn(ue.sun,at.sunLight.value)&&Dn(ue.air,at.skyLight.value),qs=()=>(z==null?void 0:z.frame)&&D!==1&&{city:z.houses.texture,ground:Jt,shade:ut.cityFrame.value.w?ut.cityShade.value:z.houses.texture,frame:z.frame,...Ht},he=4;function Os(t,e=G){const n=t%he,o=Math.floor(t/he),a=e/he,r=n*a-e/2,s=e/2-o*a;return{column:n,row:o,left:r,right:r+a,bottom:s,top:s-a}}function Ns(t,e){const n=Math.floor(Et(t,e)/5)*5-5;I={x:t-G/2,z:e-G/2,size:G,base:Math.max(-4,Math.min(n,0))};for(let o=0,a=0;o<gt;o++)for(let r=0;r<gt;r++,a++)Jt.image.data[a]=xr.toHalfFloat(Et(I.x+r*G/(gt-1),I.z+o*G/(gt-1)));Jt.needsUpdate=!0,tt.position.set(t,400,e),tt.lookAt(t,0,e),tt.updateMatrixWorld(),X.metre.value=1/G}function Us(t,e,n){const{column:o,row:a,left:r,right:s,bottom:i,top:c}=Os(n),l=ln/he;Object.assign(tt,{left:r,right:s,bottom:i,top:c}),tt.updateProjectionMatrix();const{overrideMaterial:u,background:m}=e,h=t.getClearColor(new so),d=t.getClearAlpha();e.overrideMaterial=vo,e.background=null,t.setClearColor(0,1),z.city.viewport.set(o*l,a*l,l,l),z.city.scissor.copy(z.city.viewport),z.city.scissorTest=!0,t.setRenderTarget(z.city);try{t.render(e,tt)}finally{t.setClearColor(h,d),Object.assign(e,{overrideMaterial:u,background:m})}}function Gs(t){for(const[e,n,o]of[[xo,z.city,z.shades[0]],[bo,z.shades[0],z.houses]]){const a=X.shade.value;X.shade.value=n.texture,t.setRenderTarget(o),t.render(e,pe),X.shade.value=a}z.frame={...I}}function Hs(){Ge=wt?-1:Xt(),ue=wt;const{ray:t,sun:e,air:n}=wt??{ray:at.sunRay.value,sun:at.sunLight.value,air:at.skyLight.value};Ht.ray=[...t],Ht.power=e.map(o=>o*(t[1]>0?.5:0)),Ht.air=n.map(o=>o*.34)}function Vs(t){const[e,n,o]=Ht.ray,a=Math.max(.001,Math.hypot(e,o)),r=Math.max(.02,n)/a,s=I.size/ke[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let c=V?X.shade.value:z.houses.texture;const[l,u]=z.shades;for(const m=Math.min(i,V+2);V<m;V++){const h=V,d=i-1-h&1?l:u,f=s*2**h;X.shade.value=c,X.leap.value.set(e/a*f/I.size,o/a*f/I.size,f*r),t.setRenderTarget(d),t.render(wo,pe),c=d.texture}return X.shade.value=c,V<i?!1:(V=0,!0)}function Zs(t,e){const{autoClear:n}=t,{background:o}=e,{size:a}=I;Object.assign(Wt,{left:-a/2,right:a/2,bottom:a/2,top:-a/2}),Wt.position.copy(tt.position),Wt.quaternion.copy(tt.quaternion),Wt.updateMatrixWorld(),Wt.updateProjectionMatrix(),Ga.value=Ht.ray,t.setRenderTarget(z.shown),t.render(Mo,pe),t.autoClear=!1,e.background=null;try{t.render(e,Wt)}finally{t.autoClear=n,e.background=o}}function He(t){const e=[900,2e3];let n=ke.indexOf(G);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return ke[n]}function Ho(t,e,n){const o=t-e,a=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+a)/n*4)*n/4}let to=!1;function gc(t,e,n,o,a,r,s,i=0){D?un=performance.now():performance.now()-un>Ds&&Ws(),s?{x:n,z:o,range:a}=s:to&&Math.max(Math.abs(n-ne),Math.abs(o-Me))>G/8&&(D=V=0),to=!!s,D&&He(a)!==G&&(D=V=0);for(let c=0;c<3;c++)if(Ys(t,e,n,o,a,r,i),!D||!ut.cityFrame.value.w||ut.cityFrame.value.w===1/G)return}function Xs(t,e,n){const o=n/2/C,a=t/C,r=e/C;return Co(a-o,r-o)&&Co(a+o,r+o)}function Ys(t,e,n,o,a,r,s){var l,u,m;const i=!at.dayMix.value&&!wt;if(i&&(!zo||He(a)!==ke[0]&&!D)||!D&&!Xs(n,o,He(a))||(z||Ja(t),!Ka)||to&&D===2+Oe)return;const c=t.getRenderTarget();if(!D){const h=He(a),d=h/16,f=ne===void 0||h!==G||Math.max(Math.abs(n-ne),Math.abs(o-Me))>d,p=performance.now(),v=Ue&&s&&p-(Jn??(Jn=p))<s,w=!v&&p-Qn>(I?400:0);if(!I&&v||r&&I&&h===G)return;if(Ue&&w||f)f&&(ne=Ho(n,ne,d),Me=Ho(o,Me,d),G=h),Ue=!1,Jn=void 0,D=1;else{if(i)return;if(wt?ue!==wt:Ge!==Xt()){if(!wt&&$s())return void(Ge=Xt());D=2}else return void(nt==null?void 0:nt())}}if(D===1)V||(Ns(ne,Me),t.initTexture(Jt)),Us(t,e,V),++V===he*he&&(V=0,Gs(t),D=i?0:2,i&&(Ge=-1,(u=ut.cityGlow).value??(u.value=(l=z.glow)[0]??(l[0]=z.atlas()))));else if(D===2)V||Hs(),Vs(t)&&(D=3);else{const h=D-3,{work:d,gather:f,gatherNumbers:p}=z,v=(m=z.glow)[1]??(m[1]=z.atlas()),w=d.numbers(p({level:h,cells:At,frame:I,...Ht}));if(f.run([{bind:[v,z.houses.texture,X.shade.value,Jt,d.soft,w],groups:[At/8,At/8]}]),++D===3+Oe){D=0,z.glow.reverse();const S=At*Oe/Ve;ut.cityGlow.value&&d.copy(z.glow[1-z.glow.indexOf(v)],v,0,S,At*Ve,S/2),ut.cityGlow.value=v,Zs(t,e),ut.cityShade.value=z.shown.texture,ut.cityFrame.value.set(I.x,I.z,I.base,1/I.size),Ee()}}t.setRenderTarget(c)}const Ks=3,Qs=3,Vt=Ks*Qs,fn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Vt*4)},castBody:{value:new Float32Array(Vt*4)},castRoof:{value:new Float32Array(Vt*4)}},Js=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Vt}],castBody[${Vt}],castRoof[${Vt}];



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
}`;function wc(){fn.castCount.value=0,fn.castTop.value=-1e4}const Vo=3.27;function xc({x:t,z:e,yaw:n,level:o,slope:a,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:c,castTop:l,castPose:u,castBody:m,castRoof:h}=fn,d=s.length/2,f=Math.tan(a),p=s.rail;l.value=Math.max(l.value,o+Vo+d*Math.abs(f));const v=p?[-d,p.front.pivot,p.rear.pivot,d]:[-d,d];for(let w=1;w<v.length&&c.value<Vt;w++){const S=(v[w-1]+v[w])/2,L=(v[w]-v[w-1])/2,y=kr(p,S),k=y&&(r==null?void 0:r[y.lane])||0,g=(y==null?void 0:y.pivot)??0,M=Math.sin(k)*(S-g),x=Math.cos(k)*(S-g)+g,T=Math.cos(n),A=Math.sin(n),R=4*c.value++;u.value.set([t+T*M+A*x,e-A*M+T*x,Math.cos(n+k),Math.sin(n+k)],R),m.value.set([s.width/2,L,o-x*f,f],R),h.value.set([Vo,Math.hypot(s.width/2,L),i,0],R)}}const E=new ca(-1,1,1,-1,.5,2400),eo=new ct,tr=new ra;E.layers.set(1);let Zo;function ti(){if(Zo===Xt())return;Zo=Xt();const[t,e,n]=at.sunRay.value;eo.set(t,Math.max(e,.05),n).normalize(),E.position.copy(eo),E.lookAt(0,0,0),tr.copy(E.quaternion).invert(),Zt=!0}const So=new la({side:pn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),$t={sunScroll:{value:new Xe},sunDepth:{value:null},sunMatrix:{value:new O},sunParams:{value:new ct(0,0,0)},sunSoft:{value:new Xe},...fn},bc=`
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
${Js}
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
`;function ei(t,e,n,o,a){const r=t>0?8-t:0,s=e>0?8-e:0;t&&Xo(r,0,Math.abs(t),8,n,o,a),e&&Xo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,a)}function Xo(t,e,n,o,a,r,s){for(let i=e;i<e+o;){const c=i+r&7,l=Math.min(8-c,e+o-i);for(let u=t;u<t+n;){const m=u+a&7,h=Math.min(8-m,t+n-u);s(u,i,m,c,h,l),u+=h}i+=l}}let We,$e,Yo,no=850,er=!1;function nr(){const t=dn()?1024:2048,e=new ea(t,t,br);return e.wrapS=e.wrapT=qn,e.compareFunction=Mr,e.magFilter=e.minFilter=bt,new io(t,t,{format:yn,depthTexture:e})}const Mc=()=>({material:So,camera:E,target:U??nr()});let U,Zt=!0,oo,ao,qt,ko=-1/0;const Lt=new ct,zc=t=>t===So?ni(!0):Qa();function ni(t=!1,e){t||Qa(e),Zt=!0}const Sc=t=>ko>=t;function kc(t,e,n,o,a,r=!1,s=0){const i=$t.sunParams.value,c=ir(),l=zt.value&&at.sunLight.value[0]>0;if(i.z=l?1-ha.smoothstep(a,c?850:1900,c?1550:3e3):0,!i.z)return;ti();const u=er&&a<no;if(r&&U&&qt&&!u&&!Zt)return;U||(U=nr(),U.width===1024&&(no=1300),i.x=1/U.width);const m=a<86||qt===160&&a<116,h=a>440||qt===1024&&a>=300,d=!c&&U.width>=2048&&a>(qt===2048?620:760),f=m?160:d?2048:h?1024:448,p=f/8;Lt.set(n,18,o).applyQuaternion(tr);const v=Math.round(Lt.x/p)*p,w=Math.round(Lt.y/p)*p;(!Zt||performance.now()-ko<Math.max(s,150))&&!u&&oo===v&&ao===w&&qt===f||oi(t,e,v,w,f,a)}function oi(t,e,n,o,a,r){const s=$t.sunParams.value,i=a/8,c=(n-oo)/i,l=(o-ao)/i,u=!Zt&&a===qt&&a>=1024&&Math.abs(n-We)<=a&&Math.abs(o-$e)<=a&&r>=no&&Math.abs(Lt.z-Yo)<400&&Math.abs(c)+Math.abs(l)===1;u||(We=n,$e=o,Yo=Lt.z,E.far=a>1024?6400:2400,Lt.set(n,o,Lt.z).applyQuaternion(E.quaternion),E.position.copy(Lt).addScaledVector(eo,E.far/2),E.updateMatrixWorld());const m=(n-We)/i&7,h=(o-$e)/i&7,d=n-We-a/2,f=o-$e-a/2,p=U.width/8;function v(k,g,M,x){E.left=d+k*i,E.bottom=f+g*i,E.right=E.left+M*i,E.top=E.bottom+x*i,E.updateProjectionMatrix()}function w(k,g,M,x,T,A){v(k,g,T,A),U.viewport.set(M*p,x*p,T*p,A*p),U.scissor.copy(U.viewport),U.scissorTest=u,t.setRenderTarget(U),t.render(e,E)}Zt=!1,ko=performance.now();const S=t.getRenderTarget(),L=e.overrideMaterial,y=e.background;try{e.background=null,e.overrideMaterial=So,u?ei(c,l,m,h,w):w(0,0,0,0,8,8),v(0,0,8,8),$t.sunScroll.value.set(m/8,h/8),s.y=a/U.width*1.35,a>448||Jo("soft")?$t.sunSoft.value.set(0,0):$t.sunSoft.value.set(.42/a,16/(E.far-E.near)),$t.sunMatrix.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),er=u,oo=n,ao=o,qt=a,$t.sunDepth.value=U.depthTexture}catch(k){throw Zt=!0,k}finally{t.setRenderTarget(S),e.overrideMaterial=L,e.background=y}}const or={value:new ro},je=[.905,-.426,5.2];let Y=je,ot=je,et=je[2],Wn;function ar(){or.value.set(ot[0],ot[1],(.003+.00512*et)/.0296,Math.sqrt(et/je[2]))}ar();function Ac({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Y=je;return}const n=t*Math.PI/180;Y=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:ot.slice(0,2),Math.min(18,Math.max(0,e))]}function ai(t){const e=Wn===void 0?1/0:Math.min(.1,Math.max(0,t-Wn));if(Wn=t,ot===Y&&et===Y[2])return!1;const n=ot[0]*Y[0]+ot[1]*Y[1]<.985,o=n?0:Y[2];return et+=Math.min(Math.abs(o-et),1.6*e)*Math.sign(o-et),e===1/0&&(et=Y[2]),(!n||!et||e===1/0)&&(n?ot=Y:et===Y[2]&&(Y=ot=[ot[0],ot[1],et])),ar(),ot===Y&&et===Y[2]}const ri=`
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
${cr}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,$n=4,oe={seaIce:hr,seaWind:or,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:$n},()=>new ro)},bends:{value:new Float32Array($n)},speeds:{value:new Float32Array($n)},boatCount:{value:0}};function Lc(t,e,n){ai(dr.value)&&pr();let o=0;for(const a of t){if(a.mode!=="ferry"||Math.hypot(e-a.x,n-a.z)>3800)continue;const r=(a.angle+(a.reverse?180:0))*Math.PI/180;if(oe.ferries.value[o].set(a.x,a.z,-Math.sin(r),Math.cos(r)),oe.bends.value[o]=a.bend||0,oe.speeds.value[o]=ha.smoothstep(a.speed||0,.35,5.6),++o===oe.ferries.value.length)break}oe.boatCount.value=o}const si=`
uniform vec3 skyFire;
${lr}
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
`;async function ii(){try{return await va(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await wn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Tc(t){const e=new Ye(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=qn,e.generateMipmaps=!0,e.anisotropy=dn()?1:2,e.magFilter=bt,e.minFilter=zr,e.needsUpdate=!0,oe.waveField.value=e,ii().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const a=Ar(new Ye(n,256,256,yn));a.wrapS=a.wrapT=qn,a.generateMipmaps=!0,a.magFilter=bt,a.minFilter=Sr,a.needsUpdate=!0;const r=new co(new sa(2,2),new mn({depthWrite:!1,uniforms:{daylight:zt,grain:{value:a},...fr},vertexShader:`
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
      ${ri}
      ${si}
      ${ur}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,t.add(r),a}const qe=192,hn=new Ye(new Uint8Array(qe*qe*4),qe,qe,fa);hn.minFilter=hn.magFilter=bt;hn.needsUpdate=!0;const Cc={lampField:{value:hn},lampCorner:{value:new Xe(1e6,1e6)}},Fc={points:null,count:0,from:0,to:0,turn:0},Rc={walls:new Map,doors:new Map,stale:!1},Pc=`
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
`;function ci({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:a,groups:r,lanes:s,apron:i}){const{x:c,z:l,pixelsWide:u,pixelsHigh:m,metresPerPixel:h}=t,d=u*h,f=m*h,p=ye(c,l);if(ye(c+d,l+f)!==p)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||ye(i.x,i.z)!==p||i.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const v=[],w=Math.cos(e),S=Math.sin(e);for(const[g,M,x,T="south"]of r){const A=x.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");A.forEach((R,P)=>{for(let F=0;F<R.length;F++){const j=R[F];if(j===" ")continue;const H=a[j];if(!H||!["produce","textiles"].includes(H.goods))throw Error("Unknown stall design "+j);const jt=(F-(R.length-1)*.5)*n,Be=(P-(A.length-1)*.5)*o,Bt=c+g*h+jt*w+Be*S,te=l+M*h+Be*w-jt*S;if(!(Bt>=c&&Bt<c+d&&te>=l&&te<l+f))throw Error("Stall outside market crop");const q=P===0&&(A.length>1||T==="north")?-1:1;v.push({x:Bt,z:te,canopy:H,yaw:e,front:q,heading:e+(q<0?Math.PI:0)})}})}if(!v.length)throw Error("Empty market");for(const g of s){const[M,x,T,A]=g;if(g.length!==6||!g.every(Number.isFinite)||M===T&&x===A)throw Error("Invalid market lane");if(ye(M,x)!==p||ye(T,A)!==p)throw Error("Market lane outside tile")}function L(g,M,x,T,A){const R=A+Math.abs(x),P=A+Math.abs(T);if(g+R<=c||M+P<=l||g-R>=c+d||M-P>=l+f)return!1;const F=A*(Math.abs(x)+Math.abs(T));for(const j of v){const H=j.x-g,jt=j.z-M;if(Math.abs(H)<R&&Math.abs(jt)<P&&(!F||Math.abs(H*T-jt*x)<F))return!0}return!1}function y(g,M,x=1.92){return L(g,M,0,0,x)}function k({x:g,z:M,dx:x,dz:T,offset:A,length:R}){const P=x*R/2,F=T*R/2;return L(g+T*A+P,M-x*A+F,P,F,2.4)}return{tile:p,frame:{x:c,z:l,width:d,depth:f},apron:i,yaw:e,stalls:v,lanes:s,obstructed:y,crossesStalls:k}}const li={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Ic=ci(li);export{as as $,Ci as A,Ti as B,Di as C,si as D,dc as E,or as F,va as G,sn as H,wn as I,jr as J,Br as K,Dr as L,_r as M,Fc as N,es as O,Wi as P,$i as Q,ni as R,Zi as S,tc as T,hs as U,Ni as V,Mn as W,Wr as X,qi as Y,Hi as Z,Kr as _,vc as a,it as a$,ec as a0,gs as a1,Qa as a2,Pe as a3,Lo as a4,Vi as a5,fn as a6,Js as a7,ic as a8,Rc as a9,lc as aA,fc as aB,Rs as aC,uc as aD,Ls as aE,pi as aF,$n as aG,Ct as aH,wc as aI,xc as aJ,mi as aK,Na as aL,wa as aM,Pt as aN,Si as aO,Nr as aP,ki as aQ,Xi as aR,Ma as aS,Z as aT,$ as aU,Yi as aV,Gi as aW,Ui as aX,hc as aY,mc as aZ,dt as a_,_i as aa,ga as ab,li as ac,yi as ad,As as ae,vi as af,oe as ag,uo as ah,Ac as ai,qs as aj,xi as ak,Ki as al,Li as am,ma as an,Le as ao,rs as ap,bi as aq,Mi as ar,zi as as,$r as at,ye as au,ee as av,N as aw,Qi as ax,Ji as ay,qr as az,ri as b,Ai as b0,ss as b1,Ur as b2,pc as b3,Ee as b4,Co as b5,Oi as b6,cc as b7,zc as b8,wi as b9,Tc as ba,os as bb,sc as bc,kc as bd,Sc as be,gc as bf,Lc as bg,rc as bh,yc as c,Oa as d,bc as e,$t as f,oc as g,Et as h,ac as i,Pc as j,Ic as k,Cc as l,gn as m,nc as n,Ii as o,Ts as p,B as q,Pi as r,Mc as s,C as t,gi as u,Ei as v,ji as w,Bi as x,Fi as y,Ri as z};
