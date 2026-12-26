const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/city-gather-Cq7qFfVi.js","assets/three-yaHE6_Ww.js","assets/core-sJdwnwAa.js","assets/bounce-light-DHJnDb2X.js","assets/card-only-B54GPs4d.js"])))=>i.map(i=>d[i]);
import{b as zt,O as Gt,n as er,s as ot,K as Ko,z as un,Y as ze,e as lt,i as We,j as Ne,Z as nr,_ as or,$ as ar,r as rr,a0 as sr,o as ir,a1 as cr,w as lr,P as ur}from"./three-yaHE6_Ww.js";import{i as Qo,M as U,D as fn,cF as Ht,V as it,f as Jn,C as to,cq as fr,j as eo,$ as xt,an as Jo,ar as dr,B as ta,F as ea,ah as no,af as dn,Q as Lt,Z as Ge,aX as na,aR as hr,a as He,cA as oa,ay as pr,b4 as aa,co as ra,b8 as mr,at as sa,cG as ia,aD as Ve,bg as hn,H as ca,cD as yr,ci as Mo,cK as vr,aB as la,a2 as zo,cj as ua,aJ as gr,Y as Dn,a7 as wr,m as xr,cL as br}from"./core-sJdwnwAa.js";import Vt from"/hsl-3d/assets/data-2a1305bfc661ab40ac739ca7.js";import{i as Mr,p as zr}from"./card-only-B54GPs4d.js";const Sr=14,kr=9327,Ar=4742,Tr=1216,Lr=16,Cr=2,Fr={west:-4,east:4,north:-3,south:4},Pr={west:-23,east:17,north:-22,south:10},oo={zoom:Sr,originX:kr,originZ:Ar,tileSize:Tr,terrainStep:Lr,roofStep:Cr,bundledBounds:Fr,bounds:Pr},{zoom:Se,originX:st,originZ:dt,tileSize:C,terrainStep:W,roofStep:yi}=oo,fa=Object.freeze(oo.bundledBounds),vi=C/2,O=Object.freeze(oo.bounds),Kt=Object.freeze([O.west*C,O.east*C,O.north*C,O.south*C]),ke=2**Se,pn=ke/2,Rr=t=>(t/360*ke+pn-st)*C,Ir=t=>(pn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-dt)*C,jr=t=>Math.atan(Math.sinh(Math.PI*(1-(dt+t/C)/pn)))*180/Math.PI,Br=t=>(t/C+st-pn)*360/ke;function gi(t,e){return[Rr(e),Ir(t)]}function wi(t,e){return[jr(e),Br(t)]}function mn(t,e){return st+t+"-"+(dt+e)}function de(t,e){return mn(Math.floor(t/C),Math.floor(e/C))}const xi=mn(0,0);function Er(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=ke||o>=ke)throw new RangeError("Tile outside grid "+t);return[n-st,o-dt]}const da="/detail-index.pack";function Dr(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic)\//.test(t)}function _r(t,e,n=da){let o;return function(){return o??(o=e(n).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(t,s)}).catch(r=>{throw o=void 0,r}))}}var Xo;const xe=((Xo=Vt)==null?void 0:Xo[da])&&_r(Vt,yn);function bi(){xe==null||xe().catch(()=>{})}function ha(t){return!Vt||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(Vt[t]??t.slice(1))}let pa=!0;queueMicrotask(()=>{pa=!1});async function yn(t,e){var a,r;pa&&await Promise.resolve(),xe&&!Vt[t]&&Dr(t)&&((a=e==null?void 0:e.signal)==null||a.throwIfAborted(),await xe(),(r=e==null?void 0:e.signal)==null||r.throwIfAborted());const n=ha(t),o=await globalThis.fetch(n,e);return!Vt||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function So(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const Wr=3e4;async function ma(t,e,n=[],o){o==null||o.throwIfAborted();const a=t();let r,s;try{return await new Promise((c,i)=>{o&&(s=()=>i(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),a.onmessage=({data:l})=>c(l),So(a,i),r=setTimeout(()=>i(Error("Worker job timed out")),Wr),e instanceof Promise?e.then(l=>{a.onmessage&&!(o!=null&&o.aborted)&&a.postMessage(l,n)}).catch(i):e!==void 0&&a.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),a.onmessage=null,So(a,null),a.terminate()}}function $r(t){const e=globalThis.__hslBoot,n=ha(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function qr(t){const e=await $r(t);if(e)return e;const n=await yn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function ao(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:a=>(a-t)/n,v:a=>(a-e)/o,x:a=>t+a*n,z:a=>e+a*o})}const ya=ao(Kt[0],Kt[2],Kt[1]-Kt[0],Kt[3]-Kt[2]),Mi=ao(-3600,-7800,12e3),zi=ao(-2150,-1800,5200);function ro(t,e=Se){const n=2**(Se-e);return{size:C*n,scale:n,west:Math.floor((st+t.west/C)/n),north:Math.floor((dt+t.north/C)/n),east:Math.ceil((st+t.x(1)/C)/n),south:Math.ceil((dt+t.z(1)/C)/n)}}function Si(t){const e=ro(t),n=[];for(let o=e.north;o<e.south;o++)for(let a=e.west;a<e.east;a++){const r=a-st,s=o-dt;n.push({key:mn(r,s),u:t.u(r*C),v:t.v(s*C),width:C/t.width,height:C/t.height})}return n}const Ze=11,ki=1024,$t=ro(ya,Ze),Ai=$t.size,Ct=$t.scale,Ti={west:($t.west*Ct-st)*C,east:($t.east*Ct-st)*C,north:($t.north*Ct-dt)*C},Ur=ro(ya,Ze-1);function Li(t,e,n){const o=t===Ze?$t:t===Ze-1?Ur:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function va(){const{west:t,north:e,east:n,south:o}=$t,a=[];for(let r=t;r<n;r++)for(let s=e;s<o;s++){const c=r*Ct-st,i=s*Ct-dt;a.push({key:r+"-"+s,dx:c,dz:i})}return a}const Or=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Or,path:2,rail:3,transit:2});const E=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Ci=[E.road,E.junction,E.tram,E.railway,E.terminal,E.garden],Fi=[E.pavement,E.kerb,E.tactile,E.zebra,E.line,E.hatch,E.border,E.speed30,E.exposedTram,E.junction],Pi=30,Ri=7.5,Ii=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),ji="Street strips",Bi=6,Ei=65536,Di=1e3;new Set(Object.values(E));E.railway+"",E.terminal+"",E.kerb+"";const $=C/W,he=$+1;function _i(t,e,n,o=new Float32Array(he*he)){for(let a=0;a<he;a++)for(let r=0;r<he;r++)o[a*he+r]=n(t*C+W*r,e*C+W*a);return o}function ko(t,e,n,o,a){return t+(e-t)*o+(n-t)*a}function Wi(t,e,n){const o=Math.floor(e/W)*W,a=Math.floor(n/W)*W,r=(e-o)/W,s=(n-a)/W,c=t(o+W,a),i=t(o,a+W);return r+s<=1?ko(t(o,a),c,i,r,s):ko(t(o+W,a+W),i,c,1-r,1-s)}const at=(O.east-O.west)*$+1,Ae=(O.south-O.north)*$+1;function Sn(t){const e=new Int8Array(t),n=new Int16Array(Ae*at);let o=0;for(let r=0;r<Ae;r++){let s=0,c=0;for(let i=r*at;i<(r+1)*at;i++){const l=r?n[i-at]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[i]=s+l-c+u,c=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:r,dz:s}of va())a.set(r+","+s,ba(n,r,s));return{heights:n,regions:a}}const ga=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,wa=12,xa=$*Ct/4;function ba(t,e,n,o){const a=xa+1,r=new Float32Array(a*a);if(!t&&!o)return r.fill(-2);const s=(e-O.west)*$,c=(n-O.north)*$,i=new Int16Array(a+1);i.fill(32767);for(let l=-1;l<a;l++){const u=c+l*4,f=Math.max(u,0),d=Math.min(Ae-1,u+4);let h=32767;for(let p=-1;p<a;p++){const m=s+p*4,y=Math.max(m,0),v=Math.min(at-1,m+4);let x=32767;for(let g=f;g<=d;g++){if(o){for(let w=y;w<=v;w++)x=Math.min(x,so(o,w,g));continue}const T=g*at+v;for(let w=g*at+y;w<=T;w++)x=Math.min(x,t[w])}const k=Math.min(i[p+1],x);i[p+1]=x,p>=0&&l>=0&&(r[l*a+p]=Math.min(k,h)*.1-(ga(e*$+p*4,n*$+l*4)?wa:2)),h=k}}return r}const Nr=Math.ceil(at/8);function so(t,e,n){const o=(n>>3)*Nr+(e>>3),a=t.address[o];if(!a)return t.base[o];const r=(n&7)*8+(e&7);return a>0?t.base[o]+t.bytes[(a-1)*64+r]:t.full[(-a-1)*64+r]}const te=4,Q=te*$+4,D=Q*2+1;(-O.north*$-Q)*at+-O.west*$-Q;const ve=2,_t=(te-ve)*$,ee=D-_t,Gr=[[_t,_t,ee,ee]],Hr=[[0,0,D,_t],[0,_t,_t,ee],[ee,_t,D,ee],[0,ee,D,D]];function Ma(t,e,n=new Int16Array(D*D)){const o=new Int8Array(t);let a=0;for(const[r,s,c,i]of e)for(let l=s;l<i;l++){let u=0,f=0;for(let d=l*D+r,h=l*D+c;d<h;d++){const p=l>s?n[d-D]:0;let m=o[a++];m===-128&&(m=o[a++]&255|o[a++]<<8),u=n[d]=m+u+p-f,f=p}}if(a!==o.length)throw Error("Invalid centre grid");return n}function Vr(t){const e=new Map,n=xa+1,o=new Float32Array(n*n).fill(-2);for(const{dx:a,dz:r}of va()){if(a>=te||a+Ct<=-te||r>=te||r+Ct<=-te){e.set(a+","+r,o);continue}const s=o.slice();e.set(a+","+r,s);for(let c=0;c<n;c++){const i=r*$+c*4;if(!(Math.abs(i)>Q-4))for(let l=0;l<n;l++){const u=a*$+l*4;if(Math.abs(u)>Q-4)continue;let f=32767;for(let d=-4;d<=4;d++){const h=(Q+i+d)*D+Q+u;for(let p=h-4;p<=h+4;p++)f=Math.min(f,t[p])}s[c*n+l]=f*.1-(ga(u,i)?wa:2)}}}return e}const Te=8,St=new Map,Xe=(t,e)=>(t+32768)*65536+e+32768;let za=0;const Zr=()=>za;function $i(t,e){const n=[],o=[],a=new Map,r=new Map,s=([u,f,d])=>{let h=a.get(u);h||a.set(u,h=new Map);let p=h.get(d);return p||h.set(d,p=new Map),p.has(f)||p.set(f,n.push(u,f,d)/3-1),p.get(f)};for(const u of t)if(u!=null&&u.treads)for(let f=0;f<u.treads.length;f+=2)for(let d=u.treads[f];d<u.treads[f+1];d+=3){const[h,p,m]=[0,1,2].map(F=>{const B=3*u.index[d+F];return u.xyz.subarray(B,B+3)});if([h,p,m].every(([F,B,H])=>B<Math.max(0,e(F,H))))continue;const y=p[0]-h[0],v=p[2]-h[2],x=m[0]-h[0],k=m[2]-h[2],g=Math.abs(y*k-v*x),T=p[1]-h[1],w=m[1]-h[1],A=Math.hypot(T*k-v*w,g,y*w-T*x);if(g<1e-4||g<.5*A)continue;const b=o.length/3;o.push(s(h),s(p),s(m));const[L,S,P,R]=[Math.min(h[0],p[0],m[0]),Math.max(h[0],p[0],m[0]),Math.min(h[2],p[2],m[2]),Math.max(h[2],p[2],m[2])].map(F=>Math.floor(F/Te));for(let F=L;F<=S;F++)for(let B=P;B<=R;B++){const H=r.get(Xe(F,B));H?H.push(b):r.set(Xe(F,B),[b])}}const c=Float64Array.from(r.keys()),i=new Uint32Array(c.length+1);[...r.values()].forEach((u,f)=>{i[f+1]=i[f]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:l(n.length/3).from(o),keys:c,starts:i,list:l(o.length/3).from([...r.values()].flat())}}const kn=new Map;function qi(t,e){var o;const n=kn.get(t);if(n)for(const a of n.keys){const r=(o=St.get(a))==null?void 0:o.filter(s=>s.floor!==n);r!=null&&r.length?St.set(a,r):St.delete(a)}kn.delete(t),e&&(kn.set(t,e),e.keys.forEach((a,r)=>{const s={floor:e,from:e.starts[r],to:e.starts[r+1]},c=St.get(a);c?c.push(s):St.set(a,[s])})),za++}const Xr=(t,e)=>St.has(Xe(Math.floor(t/Te),Math.floor(e/Te)));function Sa(t,e,n){const o=St.size&&St.get(Xe(Math.floor(t/Te),Math.floor(e/Te)));if(!o)return n;let a=n;for(const{floor:{xyz:r,corners:s,list:c},from:i,to:l}of o)for(let u=i;u<l;u++){const f=3*c[u],d=3*s[f],h=3*s[f+1],p=3*s[f+2],m=r[d],y=r[d+2],v=r[h]-m,x=r[h+2]-y,k=r[p]-m,g=r[p+2]-y,T=t-m,w=e-y,A=v*g-x*k,b=(T*g-w*k)/A,L=(v*w-x*T)/A;if(b<-1e-6||L<-1e-6||b+L>1.000001)continue;const S=r[d+1]+b*(r[h+1]-r[d+1])+L*(r[p+1]-r[d+1]);S>a&&(a=S)}return a}let ne;async function Yr(t){if(typeof Worker>"u")return Sn(t);try{return await ma(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?Sn(t):Sn(await io())}}let rt,gt,Kr,qt=at,be=Ae,Le=-O.west*$,vn=-O.north*$;async function io(t="/terrain.bin"){return qr(t)}let K=!1,Ce=!1,$e,gn=0,An,je=0;async function Ye(t){const e=await io(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(rt=Ma(e,Gr),K=Ce=!0):({heights:rt,blocks:gt,regions:ne}=await Yr(e),K=Ce=!1),qt=K?D:at,be=K?D:Ae,Le=K?Q:-O.west*$,vn=K?Q:-O.north*$,gn++}async function ka(){const t=await io("/surround.bin");Ma(t,Hr,rt),ne=void 0,gn++,Ce=!1,performance.mark("hsl-surround")}async function Qr(){await ts(),Ce&&($e??($e=ka().catch(async()=>{try{await Ye()}finally{$e=void 0}})),await $e)}function Ao(t,e,n=!1){return Ce?(!$e&&performance.now()>=je&&Qr().catch(()=>{je=performance.now()+5e3}),t>=-ve&&t<ve&&e>=-ve&&e<ve):!K||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!An&&performance.now()>=je&&(An=Ye().catch(o=>{An=null,je=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Ui(){return K}async function Jr(){var t,e;if((t=Vt)!=null&&t["/centre.bin"])try{await Ye("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await ka();return}catch(n){console.warn("Loading full terrain",n)}return Ye()}function ts(){return Kr??(Kr=Jr().catch(t=>{console.warn("Terrain unavailable",t)}))}function pt(t,e){return(gt?so(gt,t,e):rt[e*qt+t])*.1}function Ft(t,e){if(!rt&&!gt)return 0;const n=t/W,o=e/W,a=Math.floor(n),r=Math.floor(o),s=n-a,c=o-r,i=a+Le,l=r+vn;if(K&&(i<0||l<0||i>=qt||l>=be))return 0;const u=Math.max(0,Math.min(qt-1,i)),f=Math.max(0,Math.min(be-1,l));if(s===0&&c===0)return pt(u,f);const d=i<0||i>=qt-1?u:u+1,h=l<0||l>=be-1?f:f+1,p=pt(d,f),m=pt(u,h);if(s+c<=1){const v=pt(u,f);return v+(p-v)*s+(m-v)*c}const y=pt(d,h);return y+(m-y)*(1-s)+(p-y)*(1-c)}let ut;const Oi=t=>{ut!==t&&gn++,ut=t},Ni=()=>gn+Zr();function wn(t,e,n,o,a,r){if(n===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=Ft(t,e),c=Sa(t,e,s);if(!ut)return c;const i=n===void 0?c:Math.max(c,ut(t,e,s,n,o,a));if(r===void 0)return i;const l=Math.max(c,ut(t,e,s,NaN,NaN,a));return Math.abs(l-r)<Math.abs(i-r)?l:i}const es=(t,e)=>wn(t,e,0,0),ns=(t,e)=>wn(t,e,NaN,NaN),os=(t,e)=>Sa(t,e,Ft(t,e)),Gi=(t,e,n,o,a)=>a>0?ns(t,e):a<0?os(t,e):wn(t,e,n,o),Hi=(t,e)=>{var n;return Xr(t,e)||!!((n=ut==null?void 0:ut.near)!=null&&n.call(ut,t,e))};function Vi(t,e,n){const o=es(t,e);return n>0?Math.max(o,Ft(t,e)+n):o+(n||0)}let Aa,Ta;const as=(t,e,n)=>wn(t,e,Aa,Ta,4,n);function Zi(t,e){return Aa=t,Ta=e,as}function Xi(){if(K)return rt.slice();const t=new Int16Array(D*D);if(!rt&&!gt)return t;for(let e=0;e<D;e++){const n=vn-Q+e;if(gt)for(let o=0;o<D;o++)t[e*D+o]=so(gt,Le-Q+o,n);else{const o=n*qt+Le-Q;t.set(rt.subarray(o,o+D),e*D)}}return t}function Yi(t,e){return K&&(ne??(ne=Vr(rt))),(ne==null?void 0:ne.get(t+","+e))??ba(K?null:rt,t,e,gt)}function pe(t,e,n,o,a,r){return a+r<=1?t+(e-t)*a+(n-t)*r:o+(n-o)*(1-a)+(e-o)*(1-r)}function Ki(t,e,n){const o=t/W,a=e/W,r=Math.floor(o),s=Math.floor(a),c=o-r,i=a-s,l=.5/W,u=r+Le,f=s+vn;if(!rt&&!gt||u<0||f<0||u>=qt-1||f>=be-1||c<=l||c>=1-l||i<=l||i>=1-l)return!1;const d=pt(u,f),h=pt(u+1,f),p=pt(u,f+1),m=pt(u+1,f+1);return n[0]=pe(d,h,p,m,c,i),n[1]=pe(d,h,p,m,c+l,i)-pe(d,h,p,m,c-l,i),n[2]=pe(d,h,p,m,c,i+l)-pe(d,h,p,m,c,i-l),!0}const La="https://tiles.openfreemap.org/planet/20261122_124456_pt",Qi={type:"vector",tiles:[La+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:Se};function rs(){const{west:t,east:e,north:n,south:o}=fa,a=[];for(let r=t;r<e;r++)for(let s=n;s<o;s++)a.push(mn(r,s));return a}function Ji(t,e){const{west:n,east:o,north:a,south:r}=fa;return t>=n&&t<o&&e>=a&&e<r}function tc(t,e){return`${La}/${Se}/${st+t}/${dt+e}.pbf`}const ss=4,Ke=2,Ca=6,Fa=1.125,Xt=45,To=2*Math.PI,xn=Float32Array.from({length:Xt+1},(t,e)=>Ca*Fa**e),Pa=Int32Array.from({length:Xt},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*xn[e+1])))),Qe=new Int32Array(Xt+1);for(let t=0;t<Xt;t++)Qe[t+1]=Qe[t]+Pa[t];Qe[Xt];xn[Xt];const is=t=>{let e=Math.min(Xt-1,Math.max(0,Math.floor(Math.log(t/Ca)/Math.log(Fa))));for(;e&&xn[e]>t;)e--;return e};function cs(t,e,n,o,a,r=0,s=.3){const c=a[r]-s-e,i=a[r+3]+s-e,l=a[r+2]-s-o,u=a[r+5]+s-o,f=Math.hypot(Math.max(c,-i,0),Math.max(l,-u,0))-2*Ke;if(f<xn[1])return!1;const d=a[r+4]+s-n,h=d/(d>0?f:Math.hypot(Math.max(-c,i),Math.max(-l,u))+2*Ke),p=is(f),m=Pa[p],y=Qe[p];let v,x,k,g;u<0?(v=c,x=c>0?l:u,k=i,g=i<0?l:u):l>0?(v=i,x=i<0?u:l,k=c,g=c>0?u:l):c>0?(v=k=c,x=l,g=u):(v=k=i,x=u,g=l);const T=Math.floor(Math.atan2(v,-x)/To*m)-1;let w=Math.floor(Math.atan2(k,-g)/To*m)+1;if(w<T&&(w+=m),w-T>=m)return!1;for(let A=T;A<=w;A++)if(t[y+(A+m)%m]<=h)return!1;return!0}const ge=96,Tn=ge;function ls(t,e=5,n,o){const a=n?n.length:t.length/e,r=o??new Float32Array(Math.ceil(a/Tn)*6);for(let s=0,c=0;s<a;s+=Tn){let i=1/0,l=1/0,u=1/0,f=-1/0,d=-1/0,h=-1/0;for(let p=s,m=Math.min(s+Tn,a);p<m;p++){const y=(n?n[p]:p)*e;i=Math.min(i,t[y]),f=Math.max(f,t[y]),l=Math.min(l,t[y+1]),d=Math.max(d,t[y+1]),u=Math.min(u,t[y+2]),h=Math.max(h,t[y+2])}r[c++]=i-.1,r[c++]=l-.1,r[c++]=u-.1,r[c++]=f+.1,r[c++]=d+.1,r[c++]=h+.1}return r}const ue=new Qo,Wt=ue.planes.slice(),Ln=new U,Cn=new U,Lo=new U,Co=new U;let Fo=!1;const Z={table:null,camera:null};let Je=null,Ra=0;const bn=(t,e)=>!(Je&&Je[Ra+e/6])&&lo(t,e);function co(t,e){if(!(Fo&&Ln.equals(t.projectionMatrix)&&Cn.equals(t.matrixWorldInverse)&&Lo.equals(e))){Ln.copy(t.projectionMatrix),Cn.copy(t.matrixWorldInverse),Lo.copy(e),Co.multiplyMatrices(Ln,Cn),ue.setFromProjectionMatrix(Co.multiply(e));for(const n of ue.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;Fo=!0}}let ie=6;function lo(t,e){for(let n=0;n<ie;n++){const o=Wt[n],a=o.normal;if(a.x*t[e+o.xCorner]+a.y*t[e+o.yCorner]+a.z*t[e+o.zCorner]+o.constant<0)return n&&(Wt[n]=Wt[0],Wt[0]=o),!1}return!0}const Mn=16,wt=Mn*6;function Po(t,e){const n=e??new Float32Array(Math.floor(t.length/wt)*6);for(let o=0,a=0;a<n.length;o+=wt,a+=6)for(let r=0;r<3;r++){let s=t[o+r],c=t[o+r+3];for(let i=o+r+6;i<o+wt;i+=6)s=Math.min(s,t[i]),c=Math.max(c,t[i+3]);n[a+r]=s,n[a+r+3]=c}return n}function _n(t,e,n,o){for(;n<o;)if(n%wt===0&&n+wt<=o&&!lo(e,n/Mn))n+=wt;else{if(bn(t,n))break;n+=6}return n}function Ro(t,e,n,o){for(;n>o;)if(n%wt===0&&n-wt>=o&&!lo(e,n/Mn-6))n-=wt;else{if(bn(t,n-6))break;n-=6}return n}const ec=(t,e)=>!!Z.table&&t.veilAt>=0&&Z.table[t.veilAt+e]===1;function uo(t,e){return Je=Z.table&&t.veilAt>=0&&t.veilAt+e.length/6<=Z.table.length?Z.table:null,Ra=t.veilAt,Je}function us(t,e,n){if(!uo(t,e))return!0;co(Z.camera,t.matrixWorld),ie=6;for(let o=0;o<6;o++)Wt[o]=ue.planes[o];return _n(e,n,0,e.length)<e.length}const Io=new it;function fs(t,e,n){const o=new Ht,a=new Ht,r=new U;for(let s=0;s<n.length;s+=3)o.expandByPoint(Io.fromArray(n,s));for(let s=n.length*Mn;s<e.length;s+=3)o.expandByPoint(Io.fromArray(e,s));return a.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),a.copy(o).applyMatrix4(r)),s.intersectsBox(a)&&(!Z.table||us(this,e,n))):!1},o}function nc(t,e,n,o=!1){const a=t.geometry,r=Po(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?fs(t,e,r):null,c=288,i=18,l=1+Math.floor(e.length/((o?i:c)+6)),u=l+(o?9:0);let f=new Int32Array(u),d=new Int32Array(u),h,p,m,y,v,x;function k(g,T){for(;y&&v<y.length;){const w=y[v],A=w[1],b=A+w[2];if(A>=T)break;if(A>g&&(f[m]=g*x,d[m++]=A-g),b>=T)return;g=Math.max(g,b),v++}T>g&&(f[m]=g*x,d[m++]=T-g)}return t.onBeforeRender=function(g,T,w,A,b,L){var Yt;n==null||n(g,T,w),m=0,p=a.drawRange.count;const S=Math.min(p,((Yt=a.index)==null?void 0:Yt.count)??a.attributes.position.count);if(!S)return;co(w,this.matrixWorld),ie=0;for(let q=0;q<6;q++){const It=ue.planes[q],ht=It.normal;s&&ht.x*(ht.x>0?s.min.x:s.max.x)+ht.y*(ht.y>0?s.min.y:s.max.y)+ht.z*(ht.z>0?s.min.z:s.max.z)+It.constant>=0||(Wt[ie++]=It)}y=a.userData.hidden;const P=uo(this,e)||ie;if(!P&&!(y!=null&&y.length)){a.setDrawRange(0,S);return}const R=P?_n(e,r,0,e.length):0;if(R===e.length){a.setDrawRange(0,0);return}const F=P?Ro(e,r,e.length,R+6):e.length;let B=R/6*ge;const H=Math.min(S,F/6*ge);if(v=0,y!=null&&y.length&&l+y.length>f.length){const q=l+Math.max(8,y.length*2);f=new Int32Array(q),d=new Int32Array(q)}const Pt=(b==null?void 0:b.transparent)&&b.side===fn&&!b.forceSinglePass;h=o&&a.index&&!L&&!(b!=null&&b.wireframe)&&!Pt&&g.extensions.get("WEBGL_multi_draw");const Ie=w.userData.riding||w.position.y>=500,Rt=h?Ie?84:i:c;x=h?a.index.array.BYTES_PER_ELEMENT:1;for(let q=R+Rt;q<F-6&&P;q+=Rt){if(bn(e,q))continue;const It=_n(e,r,q+6,F),ht=Ro(e,r,q,R);q=It,!(It-ht<Rt)&&(k(B,Math.min(H,ht/6*ge)),B=It/6*ge)}k(B,H),a.setDrawRange(m?f[0]/x:0,m?d[0]:0)},t.onAfterRender=function(g,T,w,A,b,L){try{if(m<2||g.missed)return;if(h){const S=g.getContext(),P=a.index.array.BYTES_PER_ELEMENT===2?S.UNSIGNED_SHORT:S.UNSIGNED_INT;h.multiDrawElementsWEBGL(S.TRIANGLES,d,1,P,f,1,m-1);let R=0;for(let F=1;F<m;F++)R+=d[F];g.info.update(R,S.TRIANGLES,1);return}for(let S=1;S<m;S++)a.setDrawRange(f[S],d[S]),g.renderBufferDirect(w,T,a,b,this,L)}finally{a.setDrawRange(0,p)}},()=>{const g=a.attributes.position;ls(g.data.array,g.data.stride,a.index.array,e),Po(e,r),t.clusters.refits++}}const Mt=new it,ds=new U,hs=(t,e,{elements:n})=>Z.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2),ps=(t,e,n)=>{const o=Math.max(t[e]-Mt.x,Mt.x-t[e+3],0),a=Math.max(t[e+1]-Mt.y,Mt.y-t[e+4],0),r=Math.max(t[e+2]-Mt.z,Mt.z-t[e+5],0);return o*o+a*a+r*r>n*n};function oc(t,e,n,o=1/0,a=!1){const r=[];let s;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(c,i,l){n==null||n(c,i,l),s=c.getContext().getExtension("HSL_copies");const{boxes:u}=this.clusters,f=this.geometry,d=this.isPoints?f.drawRange.start:0,h=d+(this.isPoints?Math.min(f.drawRange.count,f.attributes.position.count-d):this.isInstancedMesh?this.count:f.instanceCount);if(!s||u.length/6*e<h)return;co(l,this.matrixWorld),ie=6;for(let x=0;x<6;x++)Wt[x]=ue.planes[x];uo(this,u),r.length=0;const p=typeof o=="function",m=!p&&o<1/0,y=Z.hides&&!this.frustumCulled;(p||m)&&Mt.setFromMatrixPosition(l.matrixWorld).applyMatrix4(ds.copy(this.matrixWorld).invert());const v=a?0:Math.floor(200/(this.isPoints?2:(f.index??f.attributes.position).count/3));for(let x=d,k=d/e*6;x<h;x+=e,k+=6){if(m&&ps(u,k,o)||p&&!o(k/6,Mt)||!bn(u,k)||y&&hs(u,k,this.matrixWorld))continue;const g=r.length-2;g>=0&&x-r[g]-r[g+1]<=v?r[g+1]=x+e-r[g]:r.push(x,e)}s.next(r)},t.onAfterRender=()=>s==null?void 0:s.next(null),c=>{t.clusters={boxes:c,refits:t.clusters.refits+1}}}const jo=new Ht,ms=new Ht,me=new Ht,Bo=new U;function ac(t,e,n=.1){const{geometry:o,count:a}=t,r=new Float32Array(Math.ceil(a/e)*6);o.boundingBox||o.computeBoundingBox(),jo.copy(o.boundingBox);for(let s=0,c=0;s<a;s+=e,c+=6){me.makeEmpty();for(let i=s;i<Math.min(a,s+e);i++)t.getMatrixAt(i,Bo),me.union(ms.copy(jo).applyMatrix4(Bo));me.expandByScalar(n),me.min.toArray(r,c),me.max.toArray(r,c+3)}return r}const Eo=.6,ys=60,oe=new Ht,kt=new Ht,Wn=new it,bt=new Map,Me=new Set,Fn=[],vs=new Set,ce=new Set,Pn=new Qo,gs=new U;let mt,Ia,fo=0,tn=0,en=0,$n=0,qn=!1,Do=-1,nn=-1/0,Be="",ae=[],ft=[],ja=!0,Un=!1,re;const Rn=new it,In=new it;let _o=0,On=60,Ba=0;async function rc(){const t=await yn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=rs();if(e.byteLength!==n.length*(C/ss)**2)throw Error("solids.bin belongs to other tiles");Ia=new Set(n),mt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-UVhtfpaM.js",import.meta.url),{type:"module"});const o=n.map(a=>{const[r,s]=Er(a);return{key:a,column:r,row:s}});mt.postMessage({solids:e,tiles:o},[e]),mt.onmessage=({data:a})=>{if(qn=!1,On+=(performance.now()-Ba-On)*.3,a.epoch!==fo||a.turn<$n)return void(re=a.slopes);a.meshes=[];for(const[r,s]of bt)s.first<a.hidden.length&&a.hidden[s.first]&&!r.children.length&&a.meshes.push(r);ft=[a,...ft],ft.length>2&&(re=ft.pop().slopes)},mt.onerror=()=>{mt=void 0,ft=[]}}const Ea=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function ws(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(oe);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(oe);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),kt.copy(e.boundingBox).expandByScalar(1),kt.isEmpty()||oe.intersect(kt)),oe}function xs(t){var c;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,a=new Float32Array((o+1)*6);if(ws(t).applyMatrix4(n),oe.min.toArray(a,0),oe.max.toArray(a,3),!a.every(Number.isFinite))return 0;const r=n.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let i=0;i<o*6;i++)a[i+6]=e.boxes[i]+r[12+i%3];else for(let i=0;i<o;i++)kt.min.fromArray(e.boxes,i*6),kt.max.fromArray(e.boxes,i*6+3),kt.applyMatrix4(n),kt.min.toArray(a,i*6+6),kt.max.toArray(a,i*6+9);const s={first:tn,size:o+1,geometry:t.geometry,count:t.count,version:(c=t.instanceMatrix)==null?void 0:c.version,refits:e==null?void 0:e.refits,pose:new U().copy(n),seen:nn};return tn+=o+1,bt.set(t,s),ce.add(t),ae.push({first:s.first,boxes:a}),o+1}function bs(){let t=0;for(const e of Me)if(Me.delete(e),bt.has(e)||(t+=xs(e)),t>3e3)break}function Nn(t,e){bt.delete(t),en+=e.size,ce.delete(t),t.veilAt=-1}function Ms(t,e){nn=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const a=bt.get(o);if(a){if(a.seen=e,Ea(a,o)||(Nn(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,Me.add(o)};t.traverse(n);for(const o of vs)n(o);for(const[o,a]of bt)a.seen!==e&&Nn(o,a);for(const o of Me)o.veilAsked!==e&&Me.delete(o);en>2e4&&en>tn/2&&zs()}function zs(){for(const[t,e]of bt)Nn(t,e);fo++,tn=en=0,ae=[],ft=[]}function sc(t,e,n,o,a){if(!mt)return;const r=a-_o;r>0&&(r<200&&Rn.distanceTo(t)<4?In.lerp(Wn.copy(t).sub(Rn).divideScalar(r),.3):In.set(0,0,0),Rn.copy(t),_o=a);const s=[...o].filter(m=>Ia.has(m)),c=s.join(),i=c!==Be;if(i&&Be&&!Be.split(",").every(m=>s.includes(m))&&(ft=[],$n++),qn||t.y>ys)return;(Do!==n||a-nn>2e3)&&a-nn>300&&(Do=n,Ms(e,a)),bs();const l=Wn.copy(In).multiplyScalar(On+40),u=Math.hypot(l.x,l.z);u>6&&l.multiplyScalar(6/u);const f=t.x+l.x,d=t.z+l.z,h=t.y+Math.max(0,l.y)+Eo,p=ft[0];!i&&!ae.length&&p&&Math.hypot(p.x-f,p.z-d)<.35*Ke&&p.top>=t.y+Math.max(0,l.y)&&p.top<t.y+3*Eo||(qn=!0,Ba=a,mt.postMessage({epoch:fo,turn:$n,x:f,top:h,z:d,things:ae,standing:i?s:void 0,back:re},[...ae.map(({boxes:m})=>m.buffer),...re?[re.buffer]:[]]),re=void 0,Be=c,ae=[])}const Gn=[];function Ss(t){var e;Pn.setFromProjectionMatrix(gs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of ce)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,Pn))??Pn.intersectsObject(n))&&Gn.push(n)}const Da=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=Ke&&o.y<=e,jt=new Float64Array(6);function ks(t){const e=mt&&ja&&Un&&ft.find(o=>Da(o,t));if(!e||t.y<Ft(t.x,t.z))return;const n=(o,a,r,s,c,i=c)=>(jt[0]=o-c,jt[1]=r,jt[2]=a-i,jt[3]=o+c,jt[4]=s,jt[5]=a+i,cs(e.slopes,e.x,e.top,e.z,jt));return n.table=e,n}function As(t,e,n){var r,s;Un=!((r=t.absent)!=null&&r.call(t));const o=Wn.setFromMatrixPosition(e.matrixWorld),a=mt&&ja&&Un&&ft.find(c=>Da(c,o));if(!a||o.y<Ft(o.x,o.z))return n();for(const c of a.meshes){const i=bt.get(c);!c.visible||!i||ce.has(c)||!Ea(i,c)||((s=t.knows)==null?void 0:s.call(t,c))===!1||(c.visible=!1,Fn.push(c))}ce.size&&Ss(e),Z.table=a.hidden,Z.camera=e,Z.hides=ks(o);try{return n()}finally{for(Z.table=Z.hides=null;Fn.length;)Fn.pop().visible=!0;for(const c of Gn)ce.delete(c)&&(c.veilAt=bt.get(c).first+1);Gn.length=0}}const Wo=new WeakSet;let $o=-1/0;async function Ts(t,e,n=4e3){const o=performance.now()+n;for(let a;(a=performance.now())<o&&t.info.programs.includes(e);){if(Wo.has(e))return!0;a-$o>6&&e.isReady()&&($o=a,e.getUniforms()&&Wo.add(e)),await new Promise(requestAnimationFrame)}return!1}async function on(t,e,n,o){const a=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(a)}await Promise.all(e.map(({material:u})=>Ts(t,t.properties.get(u).currentProgram)));const r=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),c=o?o.scissor.clone():t.getScissor(new Jn),i=(u,f,d,h,p)=>{o?(o.scissorTest=u,o.scissor.set(f,d,h,p)):(t.setScissorTest(u),t.setScissor(f,d,h,p))},l=t.getRenderTarget();t.autoClear=!1,i(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{i(s,...c),t.autoClear=r,t.setRenderTarget(l)}await t.getContext().whole()}class Ls extends fr{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Fe=new Ls;let an=0;function Pe(){an++}const ic=()=>an;Fe.addEventListener("childadded",Pe);Fe.addEventListener("childremoved",Pe);const Cs=24;function Fs(){return zt.value?18:34}const ct=new it;function Ps(t,e,n,o,a){const r=t.matrixWorld.elements,s=t.projectionMatrix.elements,c=1/s[0],i=1/s[5],l=Math.abs(r[9])+Math.abs(r[1])*c+Math.abs(r[5])*i;ct.subVectors(t.position,e);const u=Math.abs(ct.x*r[0]+ct.y*r[1]+ct.z*r[2]),f=Math.abs(ct.x*r[4]+ct.y*r[5]+ct.z*r[6]),d=Math.abs(ct.x*r[8]+ct.y*r[9]+ct.z*r[10]),h=(t.position.y-150)/l-d;return Math.max(n*(u/c+d),o*(f/i+d))<2*(a-2)*h}function Rs(){}function Is({child:t}){t.updateMatrixWorld(!0),Pe()}function cc(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Rs,t.addEventListener("childadded",Is),t.addEventListener("childremoved",Pe)}let M;function qo(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Lt:Ge,t.blendDstAlpha=e?Ge:Lt}const Uo=new to,js=t=>t.sceneSamples?.75:0;function _a(){const t=new eo(1,1,{depthTexture:new Jo(1,1,dr),minFilter:xt,magFilter:xt}),e=new ta;e.setAttribute("position",new ea([-1,-1,0,3,-1,0,-1,3,0],3));const n=new no(e,new dn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new He},border:{value:0},cubic:{value:!1},toOld:{value:new U},toNew:{value:new U},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:hr,alphaToCoverage:!0,blending:na,blendSrc:Lt,blendDst:Ge,blendSrcAlpha:Ge,blendDstAlpha:Lt}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new U,view:new U,stamp:-1/0,lens:new pr,eye:new it,orientation:new oa,previous:new U,current:new U,remaining:0}}async function lc(t,e,n,o){M||(M=_a(),e.add(M.copy)),o!==null&&await on(t,[M.copy],n,M.target),o!==void 0&&await on(t,[M.copy],n,o)}function uc(t){M!=null&&M.borrowed&&M.full===t&&(M.version=-1)}function Oo(t,e,n,o,a){const{copy:r,target:s}=M,{uniforms:c}=r.material;try{t.setRenderTarget(o||s);const i=t.getClearAlpha();t.getClearColor(Uo),t.setClearColor(0,c.ground.value=js(t));try{As(t,n,()=>t.render(Fe,n))}finally{t.setClearColor(Uo,i)}o&&!a&&(t.setRenderTarget(s),c.image.value=o.texture,c.depths.value=o.depthTexture,r.visible=!0,qo(r.material,!0),t.render(r,e))}catch(i){throw M.version=-1,i}finally{t.setRenderTarget(o),r.visible=!1,qo(r.material,!1),c.image.value=s.texture,c.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function fc(t,e,n,o,a=null,r=!1,s=490,{width:c,height:i,part:l,renew:u}=t.domElement){var P;M||(M=_a(),e.add(M.copy));const{copy:f,target:d,projection:h,view:p}=M,m=f.material.uniforms,y=!!a&&r,v=a?r?Fs():0:zt.value?0:Cs,x=c+2*v,k=i+2*v,g=a?c:x,T=a?i:k,w=M.full===a&&M.day===zt.value&&M.sky===Gt()&&M.version===an&&M.border===v&&d.width===g&&d.height===T&&h.equals(n.projectionMatrix)&&o>=M.stamp,A=w&&p.equals(n.matrixWorldInverse),b=v?M.lens:n;if(v&&!A){b.copy(n,!1);const R=b.projectionMatrix.elements;R[0]*=c/x,R[5]*=i/k,R[8]*=c/x,R[9]*=i/k,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),M.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const L=r&&n.position.y>=500&&!((P=n.view)!=null&&P.enabled)&&(!!a||!zt.value),S=L&&w&&!A&&M.remaining>0&&o-M.stamp<37&&Math.abs(M.orientation.dot(n.quaternion))>.99999999&&M.eye.distanceTo(n.position)*i*n.projectionMatrix.elements[5]<(a?2*(v-2):40)*(n.position.y-150)&&Ps(n,M.eye,c,i,v);m.fresh.value=!S,m.border.value=v,m.cubic.value=y&&zt.value,S?(M.remaining--,m.toOld.value.multiplyMatrices(M.previous,M.current.invert()),m.toNew.value.copy(m.toOld.value).invert()):A&&l&&a&&!v&&o-M.stamp<s?(u(l,n,M.lens,[a,d],c,i,()=>Oo(t,n,M.lens,a,!1)),t.setRenderTarget(a)):(!A||o-M.stamp>=s)&&(M.borrowed=y,M.border=v,d.setSize(g,T),m.inverseSize.value.set(1/x,1/k),M.remaining=L?2:0,M.eye.copy(n.position),M.orientation.copy(n.quaternion),M.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),M.full=a,M.day=zt.value,M.sky=Gt(),M.stamp=o,M.version=an,h.copy(n.projectionMatrix),p.copy(n.matrixWorldInverse),Oo(t,n,b,a,y)),y&&(t.setRenderTarget(d),m.image.value=a.texture,m.depths.value=a.depthTexture,f.material.uniformsNeedUpdate=!0),Fe.visible=!1,f.visible=!0;try{return t.render(e,n),y?d:a}finally{Fe.visible=!0,f.visible=!1}}const dc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),hc=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Wa=19,pc=t=>t===Wa?1.42:2.11,$a=3,qa={value:[0,1,0]},zn=new aa(1,1);zn.deleteAttribute("uv");zn.deleteAttribute("normal");const Ua=new dn({uniforms:{season:er,crownRay:qa},depthTest:!1,depthWrite:!1,transparent:!0,side:fn,forceSinglePass:!0,blending:na,blendSrc:Lt,blendDst:Lt,blendSrcAlpha:Lt,blendDstAlpha:Lt,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Wa}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Bs(){const t=new ra(zn,Ua,1);return t.setColorAt(0,new to),t.frustumCulled=!1,t}function mc(t){const e=new ra(zn,Ua,0);return e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set($a),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}const Es=32856,yc=34842,Ds=32879;function _s(t){const e=t.getContext(),{device:n}=e,{STORAGE:o,COPY_DST:a,COPY_SRC:r}=GPUBufferUsage,s=n.createSampler({minFilter:"linear",magFilter:"linear"}),c=i=>{if(i.isTexture){const l=i.isExternalTexture?i.sourceTexture:t.properties.get(i).__webglTexture;if(!(l!=null&&l.gpu))throw Error("A compute pass reads a texture that has not been drawn yet");return e.viewOf(l)}return i instanceof GPUBuffer?{buffer:i}:i};return{soft:s,numbers:e.numbers,buffer:i=>n.createBuffer({size:i,usage:o|a|r}),texture(i,l,u,f){const d=e.workTexture(i,l,u,f,f?Ds:void 0),h=new mr(d);return f&&(t.properties.get(h).__webglTexture=d),h.addEventListener("dispose",()=>e.deleteTexture(d)),h},copy(i,l,u,f,d,h){const[p,m]=[i,l].map(({sourceTexture:y})=>(y.used=e.epoch,{texture:y.gpu,origin:[u,f]}));e.encoder().copyTextureToTexture(p,m,[d,h])},kernel({name:i,code:l,entry:u="main"}){let f=null;return{built:e.learn({compute:{code:l,entry:u}}).then(()=>n.createComputePipelineAsync({label:i,layout:"auto",compute:{module:n.createShaderModule({label:i,code:l}),entryPoint:u}})).then(h=>{f=h},h=>e.fault(`Compute ${i}: ${h.message}`)),get ready(){return!!f},run(h){const p=f.getBindGroupLayout(0),m=h.map(({bind:v})=>n.createBindGroup({layout:p,entries:v.map((x,k)=>({binding:k,resource:c(x)}))})),y=e.encoder().beginComputePass({label:i});y.setPipeline(f),h.forEach(({groups:[v,x=1,k=1]},g)=>{y.setBindGroup(0,m[g]),y.dispatchWorkgroups(v,x,k)}),y.end()}}}}}let G=ze[0],rn=2048,At=512;const J=new sa(-1,1,-1,1,1,600);J.layers.set(1);J.up.set(0,0,-1);const Bt=J.clone();Bt.layers.set($a);const ho=new ia({side:fn});ho.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const ye=t=>new eo(rn,rn,{format:hn,type:ca,minFilter:xt,magFilter:xt,depthBuffer:!1,...t}),Oa=new ta;Oa.setAttribute("position",new ea([-1,-1,0,3,-1,0,-1,3,0],3));const Ws="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function po(t,e){const n=new no(Oa,new dn({vertexShader:Ws,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const yt=65,Zt=new Ve(new Uint16Array(yt*yt),yt,yt,hn,ca);Zt.minFilter=Zt.magFilter=xt;const X={shade:{value:null},leap:{value:new it},metre:{value:1/G}},Ut={ray:ot.sunRay.value,power:[0,0,0],air:[0,0,0]},mo=po(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:X.shade,leap:X.leap}),Na=t=>po(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:X.shade,metre:X.metre}),yo=Na("min"),vo=Na("max"),fe=new yr,go=po(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:X.shade}),Ga=Bs();var Yo;const wo=!Ko("bounce")&&(!un()||!!((Yo=globalThis.location)!=null&&Yo.search.includes("bounce")));let z,Ha,Va,qe=!0,Hn=0,Vn,_=0,V=0,I,Ue=-1,Qt,we;function Za(t){t&&I&&(t.max.x<I.x||t.min.x>I.x+I.size||t.max.z<I.z||t.min.z>I.z+I.size)||(qe=!0,Hn=performance.now(),Vn??(Vn=Hn))}const $s=5e3;let sn=1/0;function qs(){var r;sn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:a}=z;for(const s of[t,...e])s.dispose();if((r=a[1])==null||r.dispose(),a[1]=null,!lt.cityFrame.value.w&&!wo)for(const s of[n,o])s.dispose()}function Xa(t){un()&&(rn=1024,At=256);const e=()=>n.texture(Es,At*Ne,At*We/Ne*1.5),n=_s(t),o=Mo(async()=>{const{gatherNumbers:a,gatherWGSL:r}=await import("./city-gather-Cq7qFfVi.js");return{gatherNumbers:a,gatherWGSL:r}},__vite__mapDeps([0,1,2])).then(({gatherNumbers:a,gatherWGSL:r})=>(Object.assign(z,{gatherNumbers:a,gather:n.kernel({name:"city light",code:r(yt)})}),z.gather.built)).catch(console.warn);z={city:ye({depthBuffer:!0,minFilter:zo,magFilter:zo}),shades:[ye(),ye()],houses:ye(),shown:ye({format:la}),glow:[null,null],atlas:e,work:n,gather:null},Ha=on(t,[mo,yo,vo],fe,z.shades[0]).then(()=>o).then(()=>on(t,[go,Ga],fe,z.shown)).then(()=>{var a;Va=!!((a=z.gather)!=null&&a.ready),sn=performance.now()}),wo&&Mo(async()=>{const{bounce:a}=await import("./bounce-light-DHJnDb2X.js");return{bounce:a}},__vite__mapDeps([3,2,1,4])).then(({bounce:a})=>{nr.bounce=(r,s,c,i,l)=>a(r,s,c,i,l,Os(),Ft(s.position.x,s.position.z))}).catch(console.warn)}function vc(t){return z||Xa(t),{linked:Ha,camera:fe,casters:{material:ho,camera:J,target:z.city},draws:[[mo,z.houses],[yo,z.houses],[vo,z.houses],[go,z.shown],[Ga,z.shown]]}}let vt,et,se;const jn=(t,e)=>t.every((n,o)=>n===e[o]);function gc(t,e=2500){return et==null||et(),vt=t,new Promise(n=>{const o=setTimeout(()=>et==null?void 0:et(),e);et=()=>{clearTimeout(o),vt=et=void 0,n()}})}const Us=()=>se&&ot.dayMix.value===1&&jn(se.ray,ot.sunRay.value)&&jn(se.sun,ot.sunLight.value)&&jn(se.air,ot.skyLight.value),Os=()=>(z==null?void 0:z.frame)&&_!==1&&{city:z.houses.texture,ground:Zt,shade:lt.cityFrame.value.w?lt.cityShade.value:z.houses.texture,frame:z.frame,...Ut},le=4;function Ns(t,e=G){const n=t%le,o=Math.floor(t/le),a=e/le,r=n*a-e/2,s=e/2-o*a;return{column:n,row:o,left:r,right:r+a,bottom:s,top:s-a}}function Gs(t,e){const n=Math.floor(Ft(t,e)/5)*5-5;I={x:t-G/2,z:e-G/2,size:G,base:Math.max(-4,Math.min(n,0))};for(let o=0,a=0;o<yt;o++)for(let r=0;r<yt;r++,a++)Zt.image.data[a]=vr.toHalfFloat(Ft(I.x+r*G/(yt-1),I.z+o*G/(yt-1)));Zt.needsUpdate=!0,J.position.set(t,400,e),J.lookAt(t,0,e),J.updateMatrixWorld(),X.metre.value=1/G}function Hs(t,e,n){const{column:o,row:a,left:r,right:s,bottom:c,top:i}=Ns(n),l=rn/le;Object.assign(J,{left:r,right:s,bottom:c,top:i}),J.updateProjectionMatrix();const{overrideMaterial:u,background:f}=e,d=t.getClearColor(new to),h=t.getClearAlpha();e.overrideMaterial=ho,e.background=null,t.setClearColor(0,1),z.city.viewport.set(o*l,a*l,l,l),z.city.scissor.copy(z.city.viewport),z.city.scissorTest=!0,t.setRenderTarget(z.city);try{t.render(e,J)}finally{t.setClearColor(d,h),Object.assign(e,{overrideMaterial:u,background:f})}}function Vs(t){for(const[e,n,o]of[[yo,z.city,z.shades[0]],[vo,z.shades[0],z.houses]]){const a=X.shade.value;X.shade.value=n.texture,t.setRenderTarget(o),t.render(e,fe),X.shade.value=a}z.frame={...I}}function Zs(){Ue=vt?-1:Gt(),se=vt;const{ray:t,sun:e,air:n}=vt??{ray:ot.sunRay.value,sun:ot.sunLight.value,air:ot.skyLight.value};Ut.ray=[...t],Ut.power=e.map(o=>o*(t[1]>0?.5:0)),Ut.air=n.map(o=>o*.34)}function Xs(t){const[e,n,o]=Ut.ray,a=Math.max(.001,Math.hypot(e,o)),r=Math.max(.02,n)/a,s=I.size/ze[0],c=Math.min(11,Math.ceil(Math.log2(90/r/s)));let i=V?X.shade.value:z.houses.texture;const[l,u]=z.shades;for(const f=Math.min(c,V+2);V<f;V++){const d=V,h=c-1-d&1?l:u,p=s*2**d;X.shade.value=i,X.leap.value.set(e/a*p/I.size,o/a*p/I.size,p*r),t.setRenderTarget(h),t.render(mo,fe),i=h.texture}return X.shade.value=i,V<c?!1:(V=0,!0)}function Ys(t,e){const{autoClear:n}=t,{background:o}=e,{size:a}=I;Object.assign(Bt,{left:-a/2,right:a/2,bottom:a/2,top:-a/2}),Bt.position.copy(J.position),Bt.quaternion.copy(J.quaternion),Bt.updateMatrixWorld(),Bt.updateProjectionMatrix(),qa.value=Ut.ray,t.setRenderTarget(z.shown),t.render(go,fe),t.autoClear=!1,e.background=null;try{t.render(e,Bt)}finally{t.autoClear=n,e.background=o}}function Oe(t){const e=[900,2e3];let n=ze.indexOf(G);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return ze[n]}function No(t,e,n){const o=t-e,a=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+a)/n*4)*n/4}let Zn=!1;function wc(t,e,n,o,a,r,s,c=0){_?sn=performance.now():performance.now()-sn>$s&&qs(),s?{x:n,z:o,range:a}=s:Zn&&Math.max(Math.abs(n-Qt),Math.abs(o-we))>G/8&&(_=V=0),Zn=!!s,_&&Oe(a)!==G&&(_=V=0);for(let i=0;i<3;i++)if(Qs(t,e,n,o,a,r,c),!_||!lt.cityFrame.value.w||lt.cityFrame.value.w===1/G)return}function Ks(t,e,n){const o=n/2/C,a=t/C,r=e/C;return Ao(a-o,r-o)&&Ao(a+o,r+o)}function Qs(t,e,n,o,a,r,s){var l,u,f;const c=!ot.dayMix.value&&!vt;if(c&&(!wo||Oe(a)!==ze[0]&&!_)||!_&&!Ks(n,o,Oe(a))||(z||Xa(t),!Va)||Zn&&_===2+We)return;const i=t.getRenderTarget();if(!_){const d=Oe(a),h=d/16,p=Qt===void 0||d!==G||Math.max(Math.abs(n-Qt),Math.abs(o-we))>h,m=performance.now(),y=qe&&s&&m-(Vn??(Vn=m))<s,v=!y&&m-Hn>(I?400:0);if(!I&&y||r&&I&&d===G)return;if(qe&&v||p)p&&(Qt=No(n,Qt,h),we=No(o,we,h),G=d),qe=!1,Vn=void 0,_=1;else{if(c)return;if(vt?se!==vt:Ue!==Gt()){if(!vt&&Us())return void(Ue=Gt());_=2}else return void(et==null?void 0:et())}}if(_===1)V||(Gs(Qt,we),t.initTexture(Zt)),Hs(t,e,V),++V===le*le&&(V=0,Vs(t),_=c?0:2,c&&(Ue=-1,(u=lt.cityGlow).value??(u.value=(l=z.glow)[0]??(l[0]=z.atlas()))));else if(_===2)V||Zs(),Xs(t)&&(_=3);else{const d=_-3,{work:h,gather:p,gatherNumbers:m}=z,y=(f=z.glow)[1]??(f[1]=z.atlas()),v=h.numbers(m({level:d,cells:At,frame:I,...Ut}));if(p.run([{bind:[y,z.houses.texture,X.shade.value,Zt,h.soft,v],groups:[At/8,At/8]}]),++_===3+We){_=0,z.glow.reverse();const x=At*We/Ne;lt.cityGlow.value&&h.copy(z.glow[1-z.glow.indexOf(y)],y,0,x,At*Ne,x/2),lt.cityGlow.value=y,Ys(t,e),lt.cityShade.value=z.shown.texture,lt.cityFrame.value.set(I.x,I.z,I.base,1/I.size),Pe()}}t.setRenderTarget(i)}const Js=3,ti=3,Ot=Js*ti,cn={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Ot*4)},castBody:{value:new Float32Array(Ot*4)},castRoof:{value:new Float32Array(Ot*4)}},ei=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Ot}],castBody[${Ot}],castRoof[${Ot}];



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
}`;function xc(){cn.castCount.value=0,cn.castTop.value=-1e4}const Go=3.27;function bc({x:t,z:e,yaw:n,level:o,slope:a,hinges:r,layout:s,strength:c}){if(c<=0)return;const{castCount:i,castTop:l,castPose:u,castBody:f,castRoof:d}=cn,h=s.length/2,p=Math.tan(a),m=s.rail;l.value=Math.max(l.value,o+Go+h*Math.abs(p));const y=m?[-h,m.front.pivot,m.rear.pivot,h]:[-h,h];for(let v=1;v<y.length&&i.value<Ot;v++){const x=(y[v-1]+y[v])/2,k=(y[v]-y[v-1])/2,g=Mr(m,x),T=g&&(r==null?void 0:r[g.lane])||0,w=(g==null?void 0:g.pivot)??0,A=Math.sin(T)*(x-w),b=Math.cos(T)*(x-w)+w,L=Math.cos(n),S=Math.sin(n),P=4*i.value++;u.value.set([t+L*A+S*b,e-S*A+L*b,Math.cos(n+T),Math.sin(n+T)],P),f.value.set([s.width/2,k,o-b*p,p],P),d.value.set([Go,Math.hypot(s.width/2,k),c,0],P)}}const j=new sa(-1,1,1,-1,.5,2400),Xn=new it,Ya=new oa;j.layers.set(1);let Ho;function ni(){if(Ho===Gt())return;Ho=Gt();const[t,e,n]=ot.sunRay.value;Xn.set(t,Math.max(e,.05),n).normalize(),j.position.copy(Xn),j.lookAt(0,0,0),Ya.copy(j.quaternion).invert(),Nt=!0}const xo=new ia({side:fn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Et={sunScroll:{value:new He},sunDepth:{value:null},sunMatrix:{value:new U},sunParams:{value:new it(0,0,0)},sunSoft:{value:new He},...cn},Mc=`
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
${ei}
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
`;function oi(t,e,n,o,a){const r=t>0?8-t:0,s=e>0?8-e:0;t&&Vo(r,0,Math.abs(t),8,n,o,a),e&&Vo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,a)}function Vo(t,e,n,o,a,r,s){for(let c=e;c<e+o;){const i=c+r&7,l=Math.min(8-i,e+o-c);for(let u=t;u<t+n;){const f=u+a&7,d=Math.min(8-f,t+n-u);s(u,c,f,i,d,l),u+=d}c+=l}}let Ee,De,Zo,Yn=850,Ka=!1;function Qa(){const t=un()?1024:2048,e=new Jo(t,t,gr);return e.wrapS=e.wrapT=Dn,e.compareFunction=wr,e.magFilter=e.minFilter=xt,new eo(t,t,{format:hn,depthTexture:e})}const zc=()=>({material:xo,camera:j,target:N??Qa()});let N,Nt=!0,Kn,Qn,Dt,bo=-1/0;const Tt=new it,Sc=t=>t===xo?ai(!0):Za();function ai(t=!1,e){t||Za(e),Nt=!0}const kc=t=>bo>=t;function Ac(t,e,n,o,a,r=!1,s=0){const c=Et.sunParams.value,i=or(),l=zt.value&&ot.sunLight.value[0]>0;if(c.z=l?1-ua.smoothstep(a,i?850:1900,i?1550:3e3):0,!c.z)return;ni();const u=Ka&&a<Yn;if(r&&N&&Dt&&!u&&!Nt)return;N||(N=Qa(),N.width===1024&&(Yn=1300),c.x=1/N.width);const f=a<86||Dt===160&&a<116,d=a>440||Dt===1024&&a>=300,h=!i&&N.width>=2048&&a>(Dt===2048?620:760),p=f?160:h?2048:d?1024:448,m=p/8;Tt.set(n,18,o).applyQuaternion(Ya);const y=Math.round(Tt.x/m)*m,v=Math.round(Tt.y/m)*m;(!Nt||performance.now()-bo<Math.max(s,150))&&!u&&Kn===y&&Qn===v&&Dt===p||ri(t,e,y,v,p,a)}function ri(t,e,n,o,a,r){const s=Et.sunParams.value,c=a/8,i=(n-Kn)/c,l=(o-Qn)/c,u=!Nt&&a===Dt&&a>=1024&&Math.abs(n-Ee)<=a&&Math.abs(o-De)<=a&&r>=Yn&&Math.abs(Tt.z-Zo)<400&&Math.abs(i)+Math.abs(l)===1;u||(Ee=n,De=o,Zo=Tt.z,j.far=a>1024?6400:2400,Tt.set(n,o,Tt.z).applyQuaternion(j.quaternion),j.position.copy(Tt).addScaledVector(Xn,j.far/2),j.updateMatrixWorld());const f=(n-Ee)/c&7,d=(o-De)/c&7,h=n-Ee-a/2,p=o-De-a/2,m=N.width/8;function y(T,w,A,b){j.left=h+T*c,j.bottom=p+w*c,j.right=j.left+A*c,j.top=j.bottom+b*c,j.updateProjectionMatrix()}function v(T,w,A,b,L,S){y(T,w,L,S),N.viewport.set(A*m,b*m,L*m,S*m),N.scissor.copy(N.viewport),N.scissorTest=u,t.setRenderTarget(N),t.render(e,j)}Nt=!1,bo=performance.now();const x=t.getRenderTarget(),k=e.overrideMaterial,g=e.background;try{e.background=null,e.overrideMaterial=xo,u?oi(i,l,f,d,v):v(0,0,0,0,8,8),y(0,0,8,8),Et.sunScroll.value.set(f/8,d/8),s.y=a/N.width*1.35,a>448||Ko("soft")?Et.sunSoft.value.set(0,0):Et.sunSoft.value.set(.42/a,16/(j.far-j.near)),Et.sunMatrix.value.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Ka=u,Kn=n,Qn=o,Dt=a,Et.sunDepth.value=N.depthTexture}catch(T){throw Nt=!0,T}finally{t.setRenderTarget(x),e.overrideMaterial=k,e.background=g}}const Ja={value:new Jn},Re=[.905,-.426,5.2];let Y=Re,nt=Re,tt=Re[2],Bn;function tr(){Ja.value.set(nt[0],nt[1],(.003+.00512*tt)/.0296,Math.sqrt(tt/Re[2]))}tr();function Tc({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){Y=Re;return}const n=t*Math.PI/180;Y=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:nt.slice(0,2),Math.min(18,Math.max(0,e))]}function si(t){const e=Bn===void 0?1/0:Math.min(.1,Math.max(0,t-Bn));if(Bn=t,nt===Y&&tt===Y[2])return!1;const n=nt[0]*Y[0]+nt[1]*Y[1]<.985,o=n?0:Y[2];return tt+=Math.min(Math.abs(o-tt),1.6*e)*Math.sign(o-tt),e===1/0&&(tt=Y[2]),(!n||!tt||e===1/0)&&(n?nt=Y:tt===Y[2]&&(Y=nt=[nt[0],nt[1],tt])),tr(),nt===Y&&tt===Y[2]}const ii=`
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
${ar}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,En=4,Jt={seaIce:cr,seaWind:Ja,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:En},()=>new Jn)},bends:{value:new Float32Array(En)},speeds:{value:new Float32Array(En)},boatCount:{value:0}};function Lc(t,e,n){si(lr.value)&&ur();let o=0;for(const a of t){if(a.mode!=="ferry"||Math.hypot(e-a.x,n-a.z)>3800)continue;const r=(a.angle+(a.reverse?180:0))*Math.PI/180;if(Jt.ferries.value[o].set(a.x,a.z,-Math.sin(r),Math.cos(r)),Jt.bends.value[o]=a.bend||0,Jt.speeds.value[o]=ua.smoothstep(a.speed||0,.35,5.6),++o===Jt.ferries.value.length)break}Jt.boatCount.value=o}const ci=`
uniform vec3 skyFire;
${rr}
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
`;async function li(){try{return await ma(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await yn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Cc(t){const e=new Ve(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=Dn,e.generateMipmaps=!0,e.anisotropy=un()?1:2,e.magFilter=xt,e.minFilter=xr,e.needsUpdate=!0,Jt.waveField.value=e,li().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const a=zr(new Ve(n,256,256,hn));a.wrapS=a.wrapT=Dn,a.generateMipmaps=!0,a.magFilter=xt,a.minFilter=br,a.needsUpdate=!0;const r=new no(new aa(2,2),new dn({depthWrite:!1,uniforms:{daylight:zt,grain:{value:a},...ir},vertexShader:`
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
      ${ii}
      ${ci}
      ${sr}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,t.add(r),a}const _e=192,ln=new Ve(new Uint8Array(_e*_e*4),_e,_e,la);ln.minFilter=ln.magFilter=xt;ln.needsUpdate=!0;const Fc={lampField:{value:ln},lampCorner:{value:new He(1e6,1e6)}},Pc={points:null,count:0,from:0,to:0,turn:0},Rc={walls:new Map,doors:new Map,stale:!1},Ic=`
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
`;function ui({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:a,groups:r,lanes:s,apron:c}){const{x:i,z:l,pixelsWide:u,pixelsHigh:f,metresPerPixel:d}=t,h=u*d,p=f*d,m=de(i,l);if(de(i+h,l+p)!==m)throw Error("Invalid market crop or multiple tiles");if(!c.patches.length||de(c.x,c.z)!==m||c.patches.some(w=>w.length!==4||!w.every(Number.isFinite)||!(w[2]>0&&w[3]>0)))throw Error("Invalid market apron");const y=[],v=Math.cos(e),x=Math.sin(e);for(const[w,A,b,L="south"]of r){const S=b.split("/");if(L!=="north"&&L!=="south")throw Error("Invalid stall facing");S.forEach((P,R)=>{for(let F=0;F<P.length;F++){const B=P[F];if(B===" ")continue;const H=a[B];if(!H||!["produce","textiles"].includes(H.goods))throw Error("Unknown stall design "+B);const Pt=(F-(P.length-1)*.5)*n,Ie=(R-(S.length-1)*.5)*o,Rt=i+w*d+Pt*v+Ie*x,Yt=l+A*d+Ie*v-Pt*x;if(!(Rt>=i&&Rt<i+h&&Yt>=l&&Yt<l+p))throw Error("Stall outside market crop");const q=R===0&&(S.length>1||L==="north")?-1:1;y.push({x:Rt,z:Yt,canopy:H,yaw:e,front:q,heading:e+(q<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const w of s){const[A,b,L,S]=w;if(w.length!==6||!w.every(Number.isFinite)||A===L&&b===S)throw Error("Invalid market lane");if(de(A,b)!==m||de(L,S)!==m)throw Error("Market lane outside tile")}function k(w,A,b,L,S){const P=S+Math.abs(b),R=S+Math.abs(L);if(w+P<=i||A+R<=l||w-P>=i+h||A-R>=l+p)return!1;const F=S*(Math.abs(b)+Math.abs(L));for(const B of y){const H=B.x-w,Pt=B.z-A;if(Math.abs(H)<P&&Math.abs(Pt)<R&&(!F||Math.abs(H*L-Pt*b)<F))return!0}return!1}function g(w,A,b=1.92){return k(w,A,0,0,b)}function T({x:w,z:A,dx:b,dz:L,offset:S,length:P}){const R=b*P/2,F=L*P/2;return k(w+L*S+R,A-b*S+F,R,F,2.4)}return{tile:m,frame:{x:i,z:l,width:h,depth:p},apron:c,yaw:e,stalls:y,lanes:s,obstructed:g,crossesStalls:T}}const fi={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},jc=ui(fi);export{es as $,Ci as A,Wi as B,ci as C,hc as D,Ja as E,ma as F,on as G,yn as H,Rr as I,Ir as J,Br as K,jr as L,_s as M,yc as N,Pc as O,Qr as P,$i as Q,Es as R,qi as S,ai as T,Xi as U,Ni as V,wn as W,Er as X,Ui as Y,Vi as Z,Zr as _,gc as a,os as a$,ec as a0,ks as a1,Za as a2,Fe as a3,So as a4,Zi as a5,cn as a6,ei as a7,ic as a8,Rc as a9,Fs as aA,uc as aB,As as aC,yi as aD,En as aE,xc as aF,bc as aG,vi as aH,_r as aI,Wa as aJ,va as aK,Ct as aL,ki as aM,$r as aN,Ai as aO,Yi as aP,xa as aQ,Z as aR,$ as aS,Ki as aT,Hi as aU,Gi as aV,dc as aW,mc as aX,dt as aY,st as aZ,Ti as a_,_i as aa,ya as ab,fi as ac,ls as ad,gi as ae,wi as af,vs as ag,Jt as ah,ao as ai,Tc as aj,Os as ak,Qi as al,Li as am,ha as an,ke as ao,ns as ap,Mi as aq,zi as ar,Si as as,de as at,Kt as au,O as av,Ji as aw,tc as ax,lc as ay,fc as az,ii as b,qr as b0,pc as b1,Pe as b2,Ao as b3,Oi as b4,cc as b5,Sc as b6,bi as b7,Cc as b8,ts as b9,sc as ba,Ac as bb,kc as bc,wc as bd,Lc as be,rc as bf,vc as c,Mc as d,Et as e,oc as f,ac as g,Ft as h,Ic as i,mn as j,jc as k,Fc as l,nc as m,ji as n,E as o,Ts as p,Ii as q,xi as r,zc as s,C as t,Ei as u,Bi as v,Di as w,Pi as x,Ri as y,Fi as z};
