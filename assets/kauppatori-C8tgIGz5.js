const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/compute-DsFXAIfT.js","assets/core-ChOuTcgi.js","assets/city-gather-BNBzGeYe.js","assets/three-BF5CztdH.js","assets/bounce-light-CNgf9VCc.js","assets/card-only-RD6dG7wJ.js"])))=>i.map(i=>d[i]);
import{b as zt,O as Vt,o as rr,s as ot,K as Qo,c as fn,Y as Se,j as Ge,k as $e,g as lt,Z as sr,_ as ir,$ as cr,u as lr,a0 as ur,q as fr,a1 as hr,w as dr,P as pr}from"./three-BF5CztdH.js";import{i as Jo,M as O,V as it,D as hn,ck as Zt,f as eo,C as no,cr as mr,j as oo,$ as bt,an as ta,ar as yr,B as ea,F as na,ah as ao,af as dn,Q as Tt,Z as He,aX as oa,aR as vr,a as Ve,cB as aa,ay as gr,b4 as ra,cp as sa,at as ia,cG as ca,aD as Ze,bg as pn,H as la,cE as wr,ci as kn,cK as xr,aB as ua,a2 as So,cj as fa,aJ as br,Y as Dn,a7 as Mr,m as zr,cL as Sr}from"./core-ChOuTcgi.js";import Xt from"/hsl-3d/assets/data-ba11e4c96a7f0ab80fe5b947.js";import{i as kr,p as Ar}from"./card-only-RD6dG7wJ.js";const Lr=14,Tr=9327,Fr=4742,Cr=1216,Pr=16,Rr=2,Ir={west:-4,east:4,north:-3,south:4},jr={west:-23,east:17,north:-22,south:10},ro={zoom:Lr,originX:Tr,originZ:Fr,tileSize:Cr,terrainStep:Pr,roofStep:Rr,bundledBounds:Ir,bounds:jr},{zoom:ke,originX:st,originZ:ht,tileSize:F,terrainStep:D,roofStep:pi}=ro,ha=Object.freeze(ro.bundledBounds),mi=F/2,U=Object.freeze(ro.bounds),Jt=Object.freeze([U.west*F,U.east*F,U.north*F,U.south*F]),Ae=2**ke,mn=Ae/2,Er=t=>(t/360*Ae+mn-st)*F,Br=t=>(mn*(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)-ht)*F,Wr=t=>Math.atan(Math.sinh(Math.PI*(1-(ht+t/F)/mn)))*180/Math.PI,_r=t=>(t/F+st-mn)*360/Ae;function yi(t,e){return[Er(e),Br(t)]}function vi(t,e){return[Wr(e),_r(t)]}function yn(t,e){return st+t+"-"+(ht+e)}function pe(t,e){return yn(Math.floor(t/F),Math.floor(e/F))}const gi=yn(0,0);function Dr(t){const e=/^(\d+)-(\d+)$/.exec(t);if(!e)throw new RangeError("Invalid tile key "+t);const n=Number(e[1]),o=Number(e[2]);if(n>=Ae||o>=Ae)throw new RangeError("Tile outside grid "+t);return[n-st,o-ht]}const da="/detail-index.pack";function $r(t){return typeof t=="string"&&/^\/(city\/openings|ground|traffic|vector|plots|stops\/(?!-?[01]_-?[01]\.))/.test(t)}function qr(t,e,n=da){let o;return function(){return o??(o=e(n).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(t,s)}).catch(r=>{throw o=void 0,r}))}}var Ko;const Ft=((Ko=Xt)==null?void 0:Ko[da])&&qr(Xt,vn);function wi(){Ft==null||Ft().catch(()=>{})}const xi=()=>Ft==null?void 0:Ft();function pa(t){return!Xt||typeof t!="string"||!t.startsWith("/")||t.startsWith("//")?t:"/hsl-3d/"+(Xt[t]??t.slice(1))}let ma=!0;queueMicrotask(()=>{ma=!1});async function vn(t,e){var a,r;ma&&await Promise.resolve(),Ft&&!Xt[t]&&$r(t)&&((a=e==null?void 0:e.signal)==null||a.throwIfAborted(),await Ft(),(r=e==null?void 0:e.signal)==null||r.throwIfAborted());const n=pa(t),o=await globalThis.fetch(n,e);return!Xt||!o.ok||n===t||!n.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}function ko(t,e){t.onerror&&t.removeEventListener("messageerror",t.onerror),t.onerror=e,e&&t.addEventListener("messageerror",e)}const Or=3e4;async function ya(t,e,n=[],o){o==null||o.throwIfAborted();const a=t();let r,s;try{return await new Promise((i,c)=>{o&&(s=()=>c(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),a.onmessage=({data:l})=>i(l),ko(a,c),r=setTimeout(()=>c(Error("Worker job timed out")),Or),e instanceof Promise?e.then(l=>{a.onmessage&&!(o!=null&&o.aborted)&&a.postMessage(l,n)}).catch(c):e!==void 0&&a.postMessage(e,n)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),a.onmessage=null,ko(a,null),a.terminate()}}function Ur(t){const e=globalThis.__hslBoot,n=pa(t),o=e==null?void 0:e.get(n);return o&&e.delete(n),o}async function Nr(t){const e=await Ur(t);if(e)return e;const n=await vn(t);if(!n.ok)throw Error(t+" HTTP "+n.status);return new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function so(t,e,n,o=n){if(![t,e,n,o].every(Number.isFinite)||n<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:t,north:e,width:n,height:o,u:a=>(a-t)/n,v:a=>(a-e)/o,x:a=>t+a*n,z:a=>e+a*o})}const va=so(Jt[0],Jt[2],Jt[1]-Jt[0],Jt[3]-Jt[2]),bi=so(-3600,-7800,12e3),Mi=so(-2150,-1800,5200);function io(t,e=ke){const n=2**(ke-e);return{size:F*n,scale:n,west:Math.floor((st+t.west/F)/n),north:Math.floor((ht+t.north/F)/n),east:Math.ceil((st+t.x(1)/F)/n),south:Math.ceil((ht+t.z(1)/F)/n)}}function zi(t){const e=io(t),n=[];for(let o=e.north;o<e.south;o++)for(let a=e.west;a<e.east;a++){const r=a-st,s=o-ht;n.push({key:yn(r,s),u:t.u(r*F),v:t.v(s*F),width:F/t.width,height:F/t.height})}return n}const Xe=11,Si=1024,qt=io(va,Xe),ki=qt.size,Ct=qt.scale,Ai={west:(qt.west*Ct-st)*F,east:(qt.east*Ct-st)*F,north:(qt.north*Ct-ht)*F},Gr=io(va,Xe-1);function Li(t,e,n){const o=t===Xe?qt:t===Xe-1?Gr:null;return!!o&&e>=o.west&&e<o.east&&n>=o.north&&n<o.south}function ga(){const{west:t,north:e,east:n,south:o}=qt,a=[];for(let r=t;r<n;r++)for(let s=e;s<o;s++){const i=r*Ct-st,c=s*Ct-ht;a.push({key:r+"-"+s,dx:i,dz:c})}return a}const Hr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Hr,path:2,rail:3,transit:2});const B=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Ti=[B.road,B.junction,B.tram,B.railway,B.terminal,B.garden],Fi=[B.pavement,B.kerb,B.tactile,B.zebra,B.line,B.hatch,B.border,B.speed30,B.exposedTram,B.junction],Ci=30,Pi=7.5,Ri=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Ii="Street strips",ji=6,Ei=65536,Bi=1e3;new Set(Object.values(B));B.railway+"",B.terminal+"",B.kerb+"";const $=F/D,me=$+1;function Wi(t,e,n,o=new Float32Array(me*me)){for(let a=0;a<me;a++)for(let r=0;r<me;r++)o[a*me+r]=n(t*F+D*r,e*F+D*a);return o}function Ao(t,e,n,o,a){return t+(e-t)*o+(n-t)*a}function _i(t,e,n){const o=Math.floor(e/D)*D,a=Math.floor(n/D)*D,r=(e-o)/D,s=(n-a)/D,i=t(o+D,a),c=t(o,a+D);return r+s<=1?Ao(t(o,a),i,c,r,s):Ao(t(o+D,a+D),c,i,1-r,1-s)}const at=(U.east-U.west)*$+1,Le=(U.south-U.north)*$+1;function An(t){const e=new Int8Array(t),n=new Int16Array(Le*at);let o=0;for(let r=0;r<Le;r++){let s=0,i=0;for(let c=r*at;c<(r+1)*at;c++){const l=r?n[c-at]:0;let u=e[o++];u===-128&&(u=e[o++]&255|e[o++]<<8),s=n[c]=s+l-i+u,i=l}}if(o!==e.length)throw Error("Unexpected elevation grid size");const a=new Map;for(const{dx:r,dz:s}of ga())a.set(r+","+s,Ma(n,r,s));return{heights:n,regions:a}}const wa=(t,e)=>t>=4&&t<=12&&e>=24&&e<=28,xa=12,ba=$*Ct/4;function Ma(t,e,n,o){const a=ba+1,r=new Float32Array(a*a);if(!t&&!o)return r.fill(-2);const s=(e-U.west)*$,i=(n-U.north)*$,c=new Int16Array(a+1);c.fill(32767);for(let l=-1;l<a;l++){const u=i+l*4,p=Math.max(u,0),f=Math.min(Le-1,u+4);let m=32767;for(let h=-1;h<a;h++){const d=s+h*4,y=Math.max(d,0),g=Math.min(at-1,d+4);let x=32767;for(let w=p;w<=f;w++){if(o){for(let v=y;v<=g;v++)x=Math.min(x,co(o,v,w));continue}const L=w*at+g;for(let v=w*at+y;v<=L;v++)x=Math.min(x,t[v])}const A=Math.min(c[h+1],x);c[h+1]=x,h>=0&&l>=0&&(r[l*a+h]=Math.min(A,m)*.1-(wa(e*$+h*4,n*$+l*4)?xa:2)),m=A}}return r}const Vr=Math.ceil(at/8);function co(t,e,n){const o=(n>>3)*Vr+(e>>3),a=t.address[o];if(!a)return t.base[o];const r=(n&7)*8+(e&7);return a>0?t.base[o]+t.bytes[(a-1)*64+r]:t.full[(-a-1)*64+r]}const ne=4,Q=ne*$+4,W=Q*2+1;(-U.north*$-Q)*at+-U.west*$-Q;const we=2,Dt=(ne-we)*$,oe=W-Dt,Zr=[[Dt,Dt,oe,oe]],Xr=[[0,0,W,Dt],[0,Dt,Dt,oe],[oe,Dt,W,oe],[0,oe,W,W]];function za(t,e,n=new Int16Array(W*W)){const o=new Int8Array(t);let a=0;for(const[r,s,i,c]of e)for(let l=s;l<c;l++){let u=0,p=0;for(let f=l*W+r,m=l*W+i;f<m;f++){const h=l>s?n[f-W]:0;let d=o[a++];d===-128&&(d=o[a++]&255|o[a++]<<8),u=n[f]=d+u+h-p,p=h}}if(a!==o.length)throw Error("Invalid centre grid");return n}function Kr(t){const e=new Map,n=ba+1,o=new Float32Array(n*n).fill(-2);for(const{dx:a,dz:r}of ga()){if(a>=ne||a+Ct<=-ne||r>=ne||r+Ct<=-ne){e.set(a+","+r,o);continue}const s=o.slice();e.set(a+","+r,s);for(let i=0;i<n;i++){const c=r*$+i*4;if(!(Math.abs(c)>Q-4))for(let l=0;l<n;l++){const u=a*$+l*4;if(Math.abs(u)>Q-4)continue;let p=32767;for(let f=-4;f<=4;f++){const m=(Q+c+f)*W+Q+u;for(let h=m-4;h<=m+4;h++)p=Math.min(p,t[h])}s[i*n+l]=p*.1-(wa(u,c)?xa:2)}}}return e}const Te=8,St=new Map,Ke=(t,e)=>(t+32768)*65536+e+32768;let Sa=0;const Yr=()=>Sa;function Di(t,e){const n=[],o=[],a=new Map,r=new Map,s=([u,p,f])=>{let m=a.get(u);m||a.set(u,m=new Map);let h=m.get(f);return h||m.set(f,h=new Map),h.has(p)||h.set(p,n.push(u,p,f)/3-1),h.get(p)};for(const u of t)if(u!=null&&u.treads)for(let p=0;p<u.treads.length;p+=2)for(let f=u.treads[p];f<u.treads[p+1];f+=3){const[m,h,d]=[0,1,2].map(C=>{const E=3*u.index[f+C];return u.xyz.subarray(E,E+3)});if([m,h,d].every(([C,E,H])=>E<Math.max(0,e(C,H))))continue;const y=h[0]-m[0],g=h[2]-m[2],x=d[0]-m[0],A=d[2]-m[2],w=Math.abs(y*A-g*x),L=h[1]-m[1],v=d[1]-m[1],k=Math.hypot(L*A-g*v,w,y*v-L*x);if(w<1e-4||w<.5*k)continue;const b=o.length/3;o.push(s(m),s(h),s(d));const[T,S,P,R]=[Math.min(m[0],h[0],d[0]),Math.max(m[0],h[0],d[0]),Math.min(m[2],h[2],d[2]),Math.max(m[2],h[2],d[2])].map(C=>Math.floor(C/Te));for(let C=T;C<=S;C++)for(let E=P;E<=R;E++){const H=r.get(Ke(C,E));H?H.push(b):r.set(Ke(C,E),[b])}}const i=Float64Array.from(r.keys()),c=new Uint32Array(i.length+1);[...r.values()].forEach((u,p)=>{c[p+1]=c[p]+u.length});const l=u=>u<=65536?Uint16Array:Uint32Array;return{xyz:Float32Array.from(n),corners:l(n.length/3).from(o),keys:i,starts:c,list:l(o.length/3).from([...r.values()].flat())}}const Ln=new Map;function $i(t,e){var o;const n=Ln.get(t);if(n)for(const a of n.keys){const r=(o=St.get(a))==null?void 0:o.filter(s=>s.floor!==n);r!=null&&r.length?St.set(a,r):St.delete(a)}Ln.delete(t),e&&(Ln.set(t,e),e.keys.forEach((a,r)=>{const s={floor:e,from:e.starts[r],to:e.starts[r+1]},i=St.get(a);i?i.push(s):St.set(a,[s])})),Sa++}const Qr=(t,e)=>St.has(Ke(Math.floor(t/Te),Math.floor(e/Te)));function ka(t,e,n){const o=St.size&&St.get(Ke(Math.floor(t/Te),Math.floor(e/Te)));if(!o)return n;let a=n;for(const{floor:{xyz:r,corners:s,list:i},from:c,to:l}of o)for(let u=c;u<l;u++){const p=3*i[u],f=3*s[p],m=3*s[p+1],h=3*s[p+2],d=r[f],y=r[f+2],g=r[m]-d,x=r[m+2]-y,A=r[h]-d,w=r[h+2]-y,L=t-d,v=e-y,k=g*w-x*A,b=(L*w-v*A)/k,T=(g*v-x*L)/k;if(b<-1e-6||T<-1e-6||b+T>1.000001)continue;const S=r[f+1]+b*(r[m+1]-r[f+1])+T*(r[h+1]-r[f+1]);S>a&&(a=S)}return a}let ae;async function Jr(t){if(typeof Worker>"u")return An(t);try{return await ya(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-D8Nzp6So.js",import.meta.url),{type:"module"}),t,[t])}catch{return t.byteLength?An(t):An(await lo())}}let rt,wt,ts,Ot=at,Me=Le,Fe=-U.west*$,gn=-U.north*$;async function lo(t="/terrain.bin"){return Nr(t)}let Y=!1,Ce=!1,qe,wn=0,Tn,Ee=0;async function Ye(t){const e=await lo(t);t==="/centre.bin"&&await new Promise(n=>setTimeout(n,0)),t==="/centre.bin"?(rt=za(e,Zr),Y=Ce=!0):({heights:rt,blocks:wt,regions:ae}=await Jr(e),Y=Ce=!1),Ot=Y?W:at,Me=Y?W:Le,Fe=Y?Q:-U.west*$,gn=Y?Q:-U.north*$,wn++}async function Aa(){const t=await lo("/surround.bin");za(t,Xr,rt),ae=void 0,wn++,Ce=!1,performance.mark("hsl-surround")}async function es(){await os(),Ce&&(qe??(qe=Aa().catch(async()=>{try{await Ye()}finally{qe=void 0}})),await qe)}function Lo(t,e,n=!1){return Ce?(!qe&&performance.now()>=Ee&&es().catch(()=>{Ee=performance.now()+5e3}),t>=-we&&t<we&&e>=-we&&e<we):!Y||t>=-4&&t<4&&e>=-4&&e<4?!0:(!n&&!Tn&&performance.now()>=Ee&&(Tn=Ye().catch(o=>{Tn=null,Ee=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function qi(){return Y}async function ns(){var t,e;if((t=Xt)!=null&&t["/centre.bin"])try{await Ye("/centre.bin"),(e=globalThis.location)!=null&&e.search&&await Aa();return}catch(n){console.warn("Loading full terrain",n)}return Ye()}function os(){return ts??(ts=ns().catch(t=>{console.warn("Terrain unavailable",t)}))}function mt(t,e){return(wt?co(wt,t,e):rt[e*Ot+t])*.1}function Pt(t,e){if(!rt&&!wt)return 0;const n=t/D,o=e/D,a=Math.floor(n),r=Math.floor(o),s=n-a,i=o-r,c=a+Fe,l=r+gn;if(Y&&(c<0||l<0||c>=Ot||l>=Me))return 0;const u=Math.max(0,Math.min(Ot-1,c)),p=Math.max(0,Math.min(Me-1,l));if(s===0&&i===0)return mt(u,p);const f=c<0||c>=Ot-1?u:u+1,m=l<0||l>=Me-1?p:p+1,h=mt(f,p),d=mt(u,m);if(s+i<=1){const g=mt(u,p);return g+(h-g)*s+(d-g)*i}const y=mt(f,m);return y+(d-y)*(1-s)+(h-y)*(1-i)}let ut;const Oi=t=>{ut!==t&&wn++,ut=t},Ui=()=>wn+Yr();function xn(t,e,n,o,a,r){if(n===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=Pt(t,e),i=ka(t,e,s);if(!ut)return i;const c=n===void 0?i:Math.max(i,ut(t,e,s,n,o,a));if(r===void 0)return c;const l=Math.max(i,ut(t,e,s,NaN,NaN,a));return Math.abs(l-r)<Math.abs(c-r)?l:c}const as=(t,e)=>xn(t,e,0,0),rs=(t,e)=>xn(t,e,NaN,NaN),ss=(t,e)=>ka(t,e,Pt(t,e)),Ni=(t,e,n,o,a)=>a>0?rs(t,e):a<0?ss(t,e):xn(t,e,n,o),Gi=(t,e)=>{var n;return Qr(t,e)||!!((n=ut==null?void 0:ut.near)!=null&&n.call(ut,t,e))};function Hi(t,e,n){const o=as(t,e);return n>0?Math.max(o,Pt(t,e)+n):o+(n||0)}let La,Ta;const is=(t,e,n)=>xn(t,e,La,Ta,4,n);function Vi(t,e){return La=t,Ta=e,is}function Zi(){if(Y)return rt.slice();const t=new Int16Array(W*W);if(!rt&&!wt)return t;for(let e=0;e<W;e++){const n=gn-Q+e;if(wt)for(let o=0;o<W;o++)t[e*W+o]=co(wt,Fe-Q+o,n);else{const o=n*Ot+Fe-Q;t.set(rt.subarray(o,o+W),e*W)}}return t}function Xi(t,e){return Y&&(ae??(ae=Kr(rt))),(ae==null?void 0:ae.get(t+","+e))??Ma(Y?null:rt,t,e,wt)}function ye(t,e,n,o,a,r){return a+r<=1?t+(e-t)*a+(n-t)*r:o+(n-o)*(1-a)+(e-o)*(1-r)}function Ki(t,e,n){const o=t/D,a=e/D,r=Math.floor(o),s=Math.floor(a),i=o-r,c=a-s,l=.5/D,u=r+Fe,p=s+gn;if(!rt&&!wt||u<0||p<0||u>=Ot-1||p>=Me-1||i<=l||i>=1-l||c<=l||c>=1-l)return!1;const f=mt(u,p),m=mt(u+1,p),h=mt(u,p+1),d=mt(u+1,p+1);return n[0]=ye(f,m,h,d,i,c),n[1]=ye(f,m,h,d,i+l,c)-ye(f,m,h,d,i-l,c),n[2]=ye(f,m,h,d,i,c+l)-ye(f,m,h,d,i,c-l),!0}const Fa="https://tiles.openfreemap.org/planet/20261122_124456_pt",Yi={type:"vector",tiles:[Fa+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:ke};function cs(){const{west:t,east:e,north:n,south:o}=ha,a=[];for(let r=t;r<e;r++)for(let s=n;s<o;s++)a.push(yn(r,s));return a}function Qi(t,e){const{west:n,east:o,north:a,south:r}=ha;return t>=n&&t<o&&e>=a&&e<r}function Ji(t,e){return`${Fa}/${ke}/${st+t}/${ht+e}.pbf`}const ls=4,Qe=2,Ca=6,Pa=1.125,Yt=45,To=2*Math.PI,bn=Float32Array.from({length:Yt+1},(t,e)=>Ca*Pa**e),Ra=Int32Array.from({length:Yt},(t,e)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*bn[e+1])))),Je=new Int32Array(Yt+1);for(let t=0;t<Yt;t++)Je[t+1]=Je[t]+Ra[t];Je[Yt];bn[Yt];const us=t=>{let e=Math.min(Yt-1,Math.max(0,Math.floor(Math.log(t/Ca)/Math.log(Pa))));for(;e&&bn[e]>t;)e--;return e};function fs(t,e,n,o,a,r=0,s=.3){const i=a[r]-s-e,c=a[r+3]+s-e,l=a[r+2]-s-o,u=a[r+5]+s-o,p=Math.hypot(Math.max(i,-c,0),Math.max(l,-u,0))-2*Qe;if(p<bn[1])return!1;const f=a[r+4]+s-n,m=f/(f>0?p:Math.hypot(Math.max(-i,c),Math.max(-l,u))+2*Qe),h=us(p),d=Ra[h],y=Je[h];let g,x,A,w;u<0?(g=i,x=i>0?l:u,A=c,w=c<0?l:u):l>0?(g=c,x=c<0?u:l,A=i,w=i>0?u:l):i>0?(g=A=i,x=l,w=u):(g=A=c,x=u,w=l);const L=Math.floor(Math.atan2(g,-x)/To*d)-1;let v=Math.floor(Math.atan2(A,-w)/To*d)+1;if(v<L&&(v+=d),v-L>=d)return!1;for(let k=L;k<=v;k++)if(t[y+(k+d)%d]<=m)return!1;return!0}const xe=96,Fn=xe;function hs(t,e=5,n,o){const a=n?n.length:t.length/e,r=o??new Float32Array(Math.ceil(a/Fn)*6);for(let s=0,i=0;s<a;s+=Fn){let c=1/0,l=1/0,u=1/0,p=-1/0,f=-1/0,m=-1/0;for(let h=s,d=Math.min(s+Fn,a);h<d;h++){const y=(n?n[h]:h)*e;c=Math.min(c,t[y]),p=Math.max(p,t[y]),l=Math.min(l,t[y+1]),f=Math.max(f,t[y+1]),u=Math.min(u,t[y+2]),m=Math.max(m,t[y+2])}r[i++]=c-.1,r[i++]=l-.1,r[i++]=u-.1,r[i++]=p+.1,r[i++]=f+.1,r[i++]=m+.1}return r}const he=new Jo,$t=he.planes.slice(),Cn=new O,Pn=new O,Fo=new O,Co=new O;let Po=!1;const Z={table:null,camera:null};let tn=null,Ia=0,Ut=null;const pt=new it,ja=new O,Ea=(t,e,n)=>{const o=Math.max(t[e]-pt.x,pt.x-t[e+3],0),a=Math.max(t[e+1]-pt.y,pt.y-t[e+4],0),r=Math.max(t[e+2]-pt.z,pt.z-t[e+5],0);return o*o+a*a+r*r>n*n},Mn=(t,e)=>!(tn&&tn[Ia+e/6])&&fo(t,e)&&!(Ut&&Ea(t,e,Ut[e/6]));function uo(t,e){if(!(Po&&Cn.equals(t.projectionMatrix)&&Pn.equals(t.matrixWorldInverse)&&Fo.equals(e))){Cn.copy(t.projectionMatrix),Pn.copy(t.matrixWorldInverse),Fo.copy(e),Co.multiplyMatrices(Cn,Pn),he.setFromProjectionMatrix(Co.multiply(e));for(const n of he.planes)n.xCorner=n.normal.x>0?3:0,n.yCorner=n.normal.y>0?4:1,n.zCorner=n.normal.z>0?5:2;Po=!0}}let le=6;function fo(t,e){for(let n=0;n<le;n++){const o=$t[n],a=o.normal;if(a.x*t[e+o.xCorner]+a.y*t[e+o.yCorner]+a.z*t[e+o.zCorner]+o.constant<0)return n&&($t[n]=$t[0],$t[0]=o),!1}return!0}const zn=16,xt=zn*6;function Ro(t,e){const n=e??new Float32Array(Math.floor(t.length/xt)*6);for(let o=0,a=0;a<n.length;o+=xt,a+=6)for(let r=0;r<3;r++){let s=t[o+r],i=t[o+r+3];for(let c=o+r+6;c<o+xt;c+=6)s=Math.min(s,t[c]),i=Math.max(i,t[c+3]);n[a+r]=s,n[a+r+3]=i}return n}function $n(t,e,n,o){for(;n<o;)if(n%xt===0&&n+xt<=o&&!fo(e,n/zn))n+=xt;else{if(Mn(t,n))break;n+=6}return n}function Io(t,e,n,o){for(;n>o;)if(n%xt===0&&n-xt>=o&&!fo(e,n/zn-6))n-=xt;else{if(Mn(t,n-6))break;n-=6}return n}const tc=(t,e)=>!!Z.table&&t.veilAt>=0&&Z.table[t.veilAt+e]===1;function ho(t,e){return tn=Z.table&&t.veilAt>=0&&t.veilAt+e.length/6<=Z.table.length?Z.table:null,Ia=t.veilAt,tn}function ds(t,e,n){if(!ho(t,e))return!0;Ut=null,uo(Z.camera,t.matrixWorld),le=6;for(let o=0;o<6;o++)$t[o]=he.planes[o];return $n(e,n,0,e.length)<e.length}const jo=new it;function ps(t,e,n){const o=new Zt,a=new Zt,r=new O;for(let s=0;s<n.length;s+=3)o.expandByPoint(jo.fromArray(n,s));for(let s=n.length*zn;s<e.length;s+=3)o.expandByPoint(jo.fromArray(e,s));return a.copy(o),t.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),a.copy(o).applyMatrix4(r)),s.intersectsBox(a)&&(!Z.table||ds(this,e,n))):!1},o}function ec(t,e,n,o=!1){const a=t.geometry,r=Ro(e);t.clusters={boxes:e,refits:0};const s=!n&&e.length?ps(t,e,r):null,i=288,c=18,l=1+Math.floor(e.length/((o?c:i)+6)),u=l+(o?9:0);let p=new Int32Array(u),f=new Int32Array(u),m,h,d,y,g,x;function A(w,L){for(;y&&g<y.length;){const v=y[g],k=v[1],b=k+v[2];if(k>=L)break;if(k>w&&(p[d]=w*x,f[d++]=k-w),b>=L)return;w=Math.max(w,b),g++}L>w&&(p[d]=w*x,f[d++]=L-w)}return t.onBeforeRender=function(w,L,v,k,b,T){var Qt;n==null||n(w,L,v),d=0,h=a.drawRange.count;const S=Math.min(h,((Qt=a.index)==null?void 0:Qt.count)??a.attributes.position.count);if(!S)return;uo(v,this.matrixWorld),le=0;for(let q=0;q<6;q++){const jt=he.planes[q],dt=jt.normal;s&&dt.x*(dt.x>0?s.min.x:s.max.x)+dt.y*(dt.y>0?s.min.y:s.max.y)+dt.z*(dt.z>0?s.min.z:s.max.z)+jt.constant>=0||($t[le++]=jt)}y=a.userData.hidden,Ut=v.isPerspectiveCamera&&this.reaches||null,Ut&&pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ja.copy(this.matrixWorld).invert());const P=ho(this,e)||le||Ut;if(!P&&!(y!=null&&y.length)){a.setDrawRange(0,S);return}const R=P?$n(e,r,0,e.length):0;if(R===e.length){a.setDrawRange(0,0);return}const C=P?Io(e,r,e.length,R+6):e.length;let E=R/6*xe;const H=Math.min(S,C/6*xe);if(g=0,y!=null&&y.length&&l+y.length>p.length){const q=l+Math.max(8,y.length*2);p=new Int32Array(q),f=new Int32Array(q)}const Rt=(b==null?void 0:b.transparent)&&b.side===hn&&!b.forceSinglePass;m=o&&a.index&&!T&&!(b!=null&&b.wireframe)&&!Rt&&w.extensions.get("WEBGL_multi_draw");const je=v.userData.riding||v.position.y>=500,It=m?je?84:c:i;x=m?a.index.array.BYTES_PER_ELEMENT:1;for(let q=R+It;q<C-6&&P;q+=It){if(Mn(e,q))continue;const jt=$n(e,r,q+6,C),dt=Io(e,r,q,R);q=jt,!(jt-dt<It)&&(A(E,Math.min(H,dt/6*xe)),E=jt/6*xe)}A(E,H),a.setDrawRange(d?p[0]/x:0,d?f[0]:0)},t.onAfterRender=function(w,L,v,k,b,T){try{if(d<2||w.missed)return;if(m){const S=w.getContext(),P=a.index.array.BYTES_PER_ELEMENT===2?S.UNSIGNED_SHORT:S.UNSIGNED_INT;m.multiDrawElementsWEBGL(S.TRIANGLES,f,1,P,p,1,d-1);let R=0;for(let C=1;C<d;C++)R+=f[C];w.info.update(R,S.TRIANGLES,1);return}for(let S=1;S<d;S++)a.setDrawRange(p[S],f[S]),w.renderBufferDirect(v,L,a,b,this,T)}finally{a.setDrawRange(0,h)}},()=>{const w=a.attributes.position;hs(w.array,3,a.index.array,e),Ro(e,r),t.clusters.refits++}}const ms=(t,e,{elements:n})=>Z.hides((t[e]+t[e+3])/2+n[12],(t[e+2]+t[e+5])/2+n[14],t[e+1]+n[13],t[e+4]+n[13],(t[e+3]-t[e])/2,(t[e+5]-t[e+2])/2);function nc(t,e,n,o=1/0,a=!1){const r=[];let s;return t.clusters={boxes:new Float32Array(0),refits:0},t.onBeforeRender=function(i,c,l){n==null||n(i,c,l),s=i.getContext().getExtension("HSL_copies");const{boxes:u}=this.clusters,p=this.geometry,f=this.isPoints?p.drawRange.start:0,m=f+(this.isPoints?Math.min(p.drawRange.count,p.attributes.position.count-f):this.isInstancedMesh?this.count:p.instanceCount);if(!s||u.length/6*e<m)return;uo(l,this.matrixWorld),le=6;for(let x=0;x<6;x++)$t[x]=he.planes[x];ho(this,u),Ut=null,r.length=0;const h=typeof o=="function",d=!h&&o<1/0,y=Z.hides&&!this.frustumCulled;(h||d)&&pt.setFromMatrixPosition(l.matrixWorld).applyMatrix4(ja.copy(this.matrixWorld).invert());const g=a?0:Math.floor(200/(this.isPoints?2:(p.index??p.attributes.position).count/3));for(let x=f,A=f/e*6;x<m;x+=e,A+=6){if(d&&Ea(u,A,o)||h&&!o(A/6,pt)||!Mn(u,A)||y&&ms(u,A,this.matrixWorld))continue;const w=r.length-2;w>=0&&x-r[w]-r[w+1]<=g?r[w+1]=x+e-r[w]:r.push(x,e)}s.next(r)},t.onAfterRender=()=>s==null?void 0:s.next(null),i=>{t.clusters={boxes:i,refits:t.clusters.refits+1}}}const Eo=new Zt,ys=new Zt,ve=new Zt,Bo=new O;function oc(t,e,n=.1){const{geometry:o,count:a}=t,r=new Float32Array(Math.ceil(a/e)*6);o.boundingBox||o.computeBoundingBox(),Eo.copy(o.boundingBox);for(let s=0,i=0;s<a;s+=e,i+=6){ve.makeEmpty();for(let c=s;c<Math.min(a,s+e);c++)t.getMatrixAt(c,Bo),ve.union(ys.copy(Eo).applyMatrix4(Bo));ve.expandByScalar(n),ve.min.toArray(r,i),ve.max.toArray(r,i+3)}return r}const Wo=.6,vs=60,re=new Zt,kt=new Zt,qn=new it,Mt=new Map,ze=new Set,Rn=[],gs=new Set,ue=new Set,In=new Jo,ws=new O;let yt,Ba,po=0,en=0,nn=0,On=0,Un=!1,_o=-1,on=-1/0,Be="",se=[],ft=[],Wa=!0,Nn=!1,ie;const jn=new it,En=new it;let Do=0,Gn=60,_a=0;async function ac(){const t=await vn("/solids.bin");if(!t.ok)throw Error("solids.bin "+t.status);const e=await t.arrayBuffer(),n=cs();if(e.byteLength!==n.length*(F/ls)**2)throw Error("solids.bin belongs to other tiles");Ba=new Set(n),yt=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-UVhtfpaM.js",import.meta.url),{type:"module"});const o=n.map(a=>{const[r,s]=Dr(a);return{key:a,column:r,row:s}});yt.postMessage({solids:e,tiles:o},[e]),yt.onmessage=({data:a})=>{if(Un=!1,Gn+=(performance.now()-_a-Gn)*.3,a.epoch!==po||a.turn<On)return void(ie=a.slopes);a.meshes=[];for(const[r,s]of Mt)s.first<a.hidden.length&&a.hidden[s.first]&&!r.children.length&&a.meshes.push(r);ft=[a,...ft],ft.length>2&&(ie=ft.pop().slopes)},yt.onerror=()=>{yt=void 0,ft=[]}}const Da=(t,e)=>{var n,o;return t.geometry===e.geometry&&t.count===e.count&&t.version===((n=e.instanceMatrix)==null?void 0:n.version)&&t.refits===((o=e.clusters)==null?void 0:o.refits)&&t.pose.equals(e.matrixWorld)};function xs(t){if(t.isInstancedMesh)return t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(re);const{geometry:e}=t;e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(re);const{position:n}=e.attributes;return!e.isInstancedBufferGeometry&&n&&(e.boundingBox||n.count<4e3)&&(e.boundingBox||e.computeBoundingBox(),kt.copy(e.boundingBox).expandByScalar(1),kt.isEmpty()||re.intersect(kt)),re}function bs(t){var i;const{clusters:e,matrixWorld:n}=t,o=e?e.boxes.length/6:0,a=new Float32Array((o+1)*6);if(xs(t).applyMatrix4(n),re.min.toArray(a,0),re.max.toArray(a,3),!a.every(Number.isFinite))return 0;const r=n.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let c=0;c<o*6;c++)a[c+6]=e.boxes[c]+r[12+c%3];else for(let c=0;c<o;c++)kt.min.fromArray(e.boxes,c*6),kt.max.fromArray(e.boxes,c*6+3),kt.applyMatrix4(n),kt.min.toArray(a,c*6+6),kt.max.toArray(a,c*6+9);const s={first:en,size:o+1,geometry:t.geometry,count:t.count,version:(i=t.instanceMatrix)==null?void 0:i.version,refits:e==null?void 0:e.refits,pose:new O().copy(n),seen:on};return en+=o+1,Mt.set(t,s),ue.add(t),se.push({first:s.first,boxes:a}),o+1}function Ms(){let t=0;for(const e of ze)if(ze.delete(e),Mt.has(e)||(t+=bs(e)),t>3e3)break}function Hn(t,e){Mt.delete(t),nn+=e.size,ue.delete(t),t.veilAt=-1}function zs(t,e){on=e;const n=o=>{if(!(o.isMesh||o.isPoints&&o.userData.roomy)||!o.frustumCulled||!o.geometry||o.userData.goesBelow)return;const a=Mt.get(o);if(a){if(a.seen=e,Da(a,o)||(Hn(o,a),(o.veilMoves=(o.veilMoves??0)+1)>4))return}else if(o.veilMoves>4)return;o.veilAsked=e,ze.add(o)};t.traverse(n);for(const o of gs)n(o);for(const[o,a]of Mt)a.seen!==e&&Hn(o,a);for(const o of ze)o.veilAsked!==e&&ze.delete(o);nn>2e4&&nn>en/2&&Ss()}function Ss(){for(const[t,e]of Mt)Hn(t,e);po++,en=nn=0,se=[],ft=[]}function rc(t,e,n,o,a){if(!yt)return;const r=a-Do;r>0&&(r<200&&jn.distanceTo(t)<4?En.lerp(qn.copy(t).sub(jn).divideScalar(r),.3):En.set(0,0,0),jn.copy(t),Do=a);const s=[...o].filter(d=>Ba.has(d)),i=s.join(),c=i!==Be;if(c&&Be&&!Be.split(",").every(d=>s.includes(d))&&(ft=[],On++),Un||t.y>vs)return;(_o!==n||a-on>2e3)&&a-on>300&&(_o=n,zs(e,a)),Ms();const l=qn.copy(En).multiplyScalar(Gn+40),u=Math.hypot(l.x,l.z);u>6&&l.multiplyScalar(6/u);const p=t.x+l.x,f=t.z+l.z,m=t.y+Math.max(0,l.y)+Wo,h=ft[0];!c&&!se.length&&h&&Math.hypot(h.x-p,h.z-f)<.35*Qe&&h.top>=t.y+Math.max(0,l.y)&&h.top<t.y+3*Wo||(Un=!0,_a=a,yt.postMessage({epoch:po,turn:On,x:p,top:m,z:f,things:se,standing:c?s:void 0,back:ie},[...se.map(({boxes:d})=>d.buffer),...ie?[ie.buffer]:[]]),ie=void 0,Be=i,se=[])}const Vn=[];function ks(t){var e;In.setFromProjectionMatrix(ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(const n of ue)n.visible&&(((e=n.intersectsFrustum)==null?void 0:e.call(n,In))??In.intersectsObject(n))&&Vn.push(n)}const $a=({x:t,top:e,z:n},o)=>Math.hypot(o.x-t,o.z-n)<=Qe&&o.y<=e,Et=new Float64Array(6);function As(t){const e=yt&&Wa&&Nn&&ft.find(o=>$a(o,t));if(!e||t.y<Pt(t.x,t.z))return;const n=(o,a,r,s,i,c=i)=>(Et[0]=o-i,Et[1]=r,Et[2]=a-c,Et[3]=o+i,Et[4]=s,Et[5]=a+c,fs(e.slopes,e.x,e.top,e.z,Et));return n.table=e,n}function Ls(t,e,n){var r,s;Nn=!((r=t.absent)!=null&&r.call(t));const o=qn.setFromMatrixPosition(e.matrixWorld),a=yt&&Wa&&Nn&&ft.find(i=>$a(i,o));if(!a||o.y<Pt(o.x,o.z))return n();for(const i of a.meshes){const c=Mt.get(i);!i.visible||!c||ue.has(i)||!Da(c,i)||((s=t.knows)==null?void 0:s.call(t,i))===!1||(i.visible=!1,Rn.push(i))}ue.size&&ks(e),Z.table=a.hidden,Z.camera=e,Z.hides=As(o);try{return n()}finally{for(Z.table=Z.hides=null;Rn.length;)Rn.pop().visible=!0;for(const i of Vn)ue.delete(i)&&(i.veilAt=Mt.get(i).first+1);Vn.length=0}}const $o=new WeakSet;let qo=-1/0;async function Ts(t,e,n=4e3){const o=performance.now()+n;for(let a;(a=performance.now())<o&&t.info.programs.includes(e);){if($o.has(e))return!0;a-qo>6&&e.isReady()&&(qo=a,e.getUniforms()&&$o.add(e)),await new Promise(requestAnimationFrame)}return!1}async function an(t,e,n,o){const a=t.getRenderTarget();t.setRenderTarget(o);try{for(const u of e)t.compile(u,n)}finally{t.setRenderTarget(a)}await Promise.all(e.map(({material:u})=>Ts(t,t.properties.get(u).currentProgram)));const r=t.autoClear,s=o?o.scissorTest:t.getScissorTest(),i=o?o.scissor.clone():t.getScissor(new eo),c=(u,p,f,m,h)=>{o?(o.scissorTest=u,o.scissor.set(p,f,m,h)):(t.setScissorTest(u),t.setScissor(p,f,m,h))},l=t.getRenderTarget();t.autoClear=!1,c(!0,0,0,0,0),t.setRenderTarget(o);try{for(const u of e)t.render(u,n)}finally{c(s,...i),t.autoClear=r,t.setRenderTarget(l)}await t.getContext().whole()}class Fs extends mr{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}const Pe=new Fs;let rn=0;function Re(){rn++}const sc=()=>rn;Pe.addEventListener("childadded",Re);Pe.addEventListener("childremoved",Re);const Cs=24;function Ps(){return zt.value?18:34}const ct=new it;function Rs(t,e,n,o,a){const r=t.matrixWorld.elements,s=t.projectionMatrix.elements,i=1/s[0],c=1/s[5],l=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*c;ct.subVectors(t.position,e);const u=Math.abs(ct.x*r[0]+ct.y*r[1]+ct.z*r[2]),p=Math.abs(ct.x*r[4]+ct.y*r[5]+ct.z*r[6]),f=Math.abs(ct.x*r[8]+ct.y*r[9]+ct.z*r[10]),m=(t.position.y-150)/l-f;return Math.max(n*(u/i+f),o*(p/c+f))<2*(a-2)*m}function Is(){}function js({child:t}){t.updateMatrixWorld(!0),Re()}function ic(t){t.updateMatrixWorld(!0),t.updateMatrixWorld=Is,t.addEventListener("childadded",js),t.addEventListener("childremoved",Re)}let M;function Oo(t,e){t.uniforms.raw.value=e,t.blendSrcAlpha=e?Tt:He,t.blendDstAlpha=e?He:Tt}const Uo=new no,Es=t=>t.sceneSamples?.75:0;function qa(){const t=new oo(1,1,{depthTexture:new ta(1,1,yr),minFilter:bt,magFilter:bt}),e=new ea;e.setAttribute("position",new na([-1,-1,0,3,-1,0,-1,3,0],3));const n=new ao(e,new dn({uniforms:{image:{value:t.texture},depths:{value:t.depthTexture},inverseSize:{value:new Ve},border:{value:0},cubic:{value:!1},toOld:{value:new O},toNew:{value:new O},fresh:{value:!0},raw:{value:!1},ground:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:vr,alphaToCoverage:!0,blending:oa,blendSrc:Tt,blendDst:He,blendSrcAlpha:He,blendDstAlpha:Tt}));return n.renderOrder=-1/0,n.frustumCulled=!1,n.visible=!1,n.userData.vital=!0,{copy:n,target:t,projection:new O,view:new O,stamp:-1/0,lens:new gr,eye:new it,orientation:new aa,previous:new O,current:new O,remaining:0}}async function cc(t,e,n,o){M||(M=qa(),e.add(M.copy)),o!==null&&await an(t,[M.copy],n,M.target),o!==void 0&&await an(t,[M.copy],n,o)}function lc(t){M!=null&&M.borrowed&&M.full===t&&(M.version=-1)}function No(t,e,n,o,a){const{copy:r,target:s}=M,{uniforms:i}=r.material;try{t.setRenderTarget(o||s);const c=t.getClearAlpha();t.getClearColor(Uo),t.setClearColor(0,i.ground.value=Es(t));try{Ls(t,n,()=>t.render(Pe,n))}finally{t.setClearColor(Uo,c)}o&&!a&&(t.setRenderTarget(s),i.image.value=o.texture,i.depths.value=o.depthTexture,r.visible=!0,Oo(r.material,!0),t.render(r,e))}catch(c){throw M.version=-1,c}finally{t.setRenderTarget(o),r.visible=!1,Oo(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function uc(t,e,n,o,a=null,r=!1,s=490,{width:i,height:c,part:l,renew:u}=t.domElement){var P;M||(M=qa(),e.add(M.copy));const{copy:p,target:f,projection:m,view:h}=M,d=p.material.uniforms,y=!!a&&r,g=a?r?Ps():0:zt.value?0:Cs,x=i+2*g,A=c+2*g,w=a?i:x,L=a?c:A,v=M.full===a&&M.day===zt.value&&M.sky===Vt()&&M.version===rn&&M.border===g&&f.width===w&&f.height===L&&m.equals(n.projectionMatrix)&&o>=M.stamp,k=v&&h.equals(n.matrixWorldInverse),b=g?M.lens:n;if(g&&!k){b.copy(n,!1);const R=b.projectionMatrix.elements;R[0]*=i/x,R[5]*=c/A,R[8]*=i/x,R[9]*=c/A,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),M.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const T=r&&n.position.y>=500&&!((P=n.view)!=null&&P.enabled)&&(!!a||!zt.value),S=T&&v&&!k&&M.remaining>0&&o-M.stamp<37&&Math.abs(M.orientation.dot(n.quaternion))>.99999999&&M.eye.distanceTo(n.position)*c*n.projectionMatrix.elements[5]<(a?2*(g-2):40)*(n.position.y-150)&&Rs(n,M.eye,i,c,g);d.fresh.value=!S,d.border.value=g,d.cubic.value=y&&zt.value,S?(M.remaining--,d.toOld.value.multiplyMatrices(M.previous,M.current.invert()),d.toNew.value.copy(d.toOld.value).invert()):k&&l&&a&&!g&&o-M.stamp<s?(u(l,n,M.lens,[a,f],i,c,()=>No(t,n,M.lens,a,!1)),t.setRenderTarget(a)):(!k||o-M.stamp>=s)&&(M.borrowed=y,M.border=g,f.setSize(w,L),d.inverseSize.value.set(1/x,1/A),M.remaining=T?2:0,M.eye.copy(n.position),M.orientation.copy(n.quaternion),M.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),M.full=a,M.day=zt.value,M.sky=Vt(),M.stamp=o,M.version=rn,m.copy(n.projectionMatrix),h.copy(n.matrixWorldInverse),No(t,n,b,a,y)),y&&(t.setRenderTarget(f),d.image.value=a.texture,d.depths.value=a.depthTexture,p.material.uniformsNeedUpdate=!0),Pe.visible=!1,p.visible=!0;try{return t.render(e,n),y?f:a}finally{Pe.visible=!0,p.visible=!1}}const Oa=Object.freeze({aurora:-12,stars:-10,doors:-3,windows:-2,christmasGround:-1.2,christmasWarmth:-1.1,marketSign:-1,bookshopGlass:-.9,treeShade:.01,marketLamps:.02,shopLight:.03,shipWash:.04,stopShade:.05,vehicleShade:.06,carShade:.07,crowdShade:.08,snowBanks:.09,wires:.1,gulls:.11,balconies:.12,stopGlass:.13,entryGlass:.14,hallGlass:.15,metroGlass:.16,stationRoof:.17,lampPaths:.18,lampGlow:.19,bulbs:.2,beacon:.21,cabinGlass:3,routeEdge:40,routeLine:41,crownShade:50}),fc=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),hc=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,Ua=19,dc=t=>t===Ua?1.42:2.11,Na=3,Ga={value:[0,1,0]},Sn=new ra(1,1);Sn.deleteAttribute("uv");Sn.deleteAttribute("normal");const Ha=new dn({uniforms:{season:rr,crownRay:Ga},depthTest:!1,depthWrite:!1,transparent:!0,side:hn,forceSinglePass:!0,blending:oa,blendSrc:Tt,blendDst:Tt,blendSrcAlpha:Tt,blendDstAlpha:Tt,vertexShader:`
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
gl_Position=center.y<-50.||genus==${Ua}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Bs(){const t=new sa(Sn,Ha,1);return t.renderOrder=Oa.crownShade,t.setColorAt(0,new no),t.frustumCulled=!1,t}function pc(t){const e=new sa(Sn,Ha,0);return e.renderOrder=Oa.crownShade,e.count=t.count,e.instanceMatrix=t.instanceMatrix,e.instanceColor=t.instanceColor,e.layers.set(Na),e.boundingSphere=t.boundingSphere.clone(),e.boundingSphere.radius+=110,e}let G=Se[0],sn=2048,At=512;const J=new ia(-1,1,-1,1,1,600);J.layers.set(1);J.up.set(0,0,-1);const Bt=J.clone();Bt.layers.set(Na);const mo=new ca({side:hn});mo.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),t.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const ge=t=>new oo(sn,sn,{format:pn,type:la,minFilter:bt,magFilter:bt,depthBuffer:!1,...t}),Va=new ea;Va.setAttribute("position",new na([-1,-1,0,3,-1,0,-1,3,0],3));const Ws="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function yo(t,e){const n=new ao(Va,new dn({vertexShader:Ws,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,n}const vt=65,Kt=new Ze(new Uint16Array(vt*vt),vt,vt,pn,la);Kt.minFilter=Kt.magFilter=bt;const X={shade:{value:null},leap:{value:new it},metre:{value:1/G}},Nt={ray:ot.sunRay.value,power:[0,0,0],air:[0,0,0]},vo=yo(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:X.shade,leap:X.leap}),Za=t=>yo(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${t}(a,${t}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${t}(a,${t}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:X.shade,metre:X.metre}),go=Za("min"),wo=Za("max"),de=new wr,xo=yo(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:X.shade}),Xa=Bs();var Yo;const bo=!Qo("bounce")&&(!fn()||!!((Yo=globalThis.location)!=null&&Yo.search.includes("bounce")));let z,Ka,Ya,Oe=!0,Zn=0,Xn,_=0,V=0,I,Ue=-1,te,be;function Qa(t){t&&I&&(t.max.x<I.x||t.min.x>I.x+I.size||t.max.z<I.z||t.min.z>I.z+I.size)||(Oe=!0,Zn=performance.now(),Xn??(Xn=Zn))}const _s=5e3;let cn=1/0;function Ds(){var r;cn=1/0;const{city:t,shades:e,houses:n,shown:o,glow:a}=z;for(const s of[t,...e])s.dispose();if((r=a[1])==null||r.dispose(),a[1]=null,!lt.cityFrame.value.w&&!bo)for(const s of[n,o])s.dispose()}function Ja(t){fn()&&(sn=1024,At=256);const e=Promise.all([kn(()=>import("./compute-DsFXAIfT.js"),__vite__mapDeps([0,1])),kn(()=>import("./city-gather-BNBzGeYe.js"),__vite__mapDeps([2,3,1]))]).then(([{computeOn:n,RGBA8:o},{gatherNumbers:a,gatherWGSL:r}])=>{const s=n(t);return Object.assign(z,{work:s,gatherNumbers:a,gather:s.kernel({name:"city light",code:r(vt)}),atlas:()=>s.texture(o,At*Ge,At*$e/Ge*1.5)}),z.gather.built}).catch(console.warn);z={city:ge({depthBuffer:!0,minFilter:So,magFilter:So}),shades:[ge(),ge()],houses:ge(),shown:ge({format:ua}),glow:[null,null],gather:null},Ka=an(t,[vo,go,wo],de,z.shades[0]).then(()=>e).then(()=>an(t,[xo,Xa],de,z.shown)).then(()=>{var n;Ya=!!((n=z.gather)!=null&&n.ready),cn=performance.now()}),bo&&kn(async()=>{const{bounce:n}=await import("./bounce-light-CNgf9VCc.js");return{bounce:n}},__vite__mapDeps([4,1,0,3,5])).then(({bounce:n})=>{sr.bounce=(o,a,r,s,i)=>n(o,a,r,s,i,qs(),Pt(a.position.x,a.position.z))}).catch(console.warn)}function mc(t){return z||Ja(t),{linked:Ka,camera:de,casters:{material:mo,camera:J,target:z.city},draws:[[vo,z.houses],[go,z.houses],[wo,z.houses],[xo,z.shown],[Xa,z.shown]]}}let gt,et,ce;const Bn=(t,e)=>t.every((n,o)=>n===e[o]);function yc(t,e=2500){return et==null||et(),gt=t,new Promise(n=>{const o=setTimeout(()=>et==null?void 0:et(),e);et=()=>{clearTimeout(o),gt=et=void 0,n()}})}const $s=()=>ce&&ot.dayMix.value===1&&Bn(ce.ray,ot.sunRay.value)&&Bn(ce.sun,ot.sunLight.value)&&Bn(ce.air,ot.skyLight.value),qs=()=>(z==null?void 0:z.frame)&&_!==1&&{city:z.houses.texture,ground:Kt,shade:lt.cityFrame.value.w?lt.cityShade.value:z.houses.texture,frame:z.frame,...Nt},fe=4;function Os(t,e=G){const n=t%fe,o=Math.floor(t/fe),a=e/fe,r=n*a-e/2,s=e/2-o*a;return{column:n,row:o,left:r,right:r+a,bottom:s,top:s-a}}function Us(t,e){const n=Math.floor(Pt(t,e)/5)*5-5;I={x:t-G/2,z:e-G/2,size:G,base:Math.max(-4,Math.min(n,0))};for(let o=0,a=0;o<vt;o++)for(let r=0;r<vt;r++,a++)Kt.image.data[a]=xr.toHalfFloat(Pt(I.x+r*G/(vt-1),I.z+o*G/(vt-1)));Kt.needsUpdate=!0,J.position.set(t,400,e),J.lookAt(t,0,e),J.updateMatrixWorld(),X.metre.value=1/G}function Ns(t,e,n){const{column:o,row:a,left:r,right:s,bottom:i,top:c}=Os(n),l=sn/fe;Object.assign(J,{left:r,right:s,bottom:i,top:c}),J.updateProjectionMatrix();const{overrideMaterial:u,background:p}=e,f=t.getClearColor(new no),m=t.getClearAlpha();e.overrideMaterial=mo,e.background=null,t.setClearColor(0,1),z.city.viewport.set(o*l,a*l,l,l),z.city.scissor.copy(z.city.viewport),z.city.scissorTest=!0,t.setRenderTarget(z.city);try{t.render(e,J)}finally{t.setClearColor(f,m),Object.assign(e,{overrideMaterial:u,background:p})}}function Gs(t){for(const[e,n,o]of[[go,z.city,z.shades[0]],[wo,z.shades[0],z.houses]]){const a=X.shade.value;X.shade.value=n.texture,t.setRenderTarget(o),t.render(e,de),X.shade.value=a}z.frame={...I}}function Hs(){Ue=gt?-1:Vt(),ce=gt;const{ray:t,sun:e,air:n}=gt??{ray:ot.sunRay.value,sun:ot.sunLight.value,air:ot.skyLight.value};Nt.ray=[...t],Nt.power=e.map(o=>o*(t[1]>0?.5:0)),Nt.air=n.map(o=>o*.34)}function Vs(t){const[e,n,o]=Nt.ray,a=Math.max(.001,Math.hypot(e,o)),r=Math.max(.02,n)/a,s=I.size/Se[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let c=V?X.shade.value:z.houses.texture;const[l,u]=z.shades;for(const p=Math.min(i,V+2);V<p;V++){const f=V,m=i-1-f&1?l:u,h=s*2**f;X.shade.value=c,X.leap.value.set(e/a*h/I.size,o/a*h/I.size,h*r),t.setRenderTarget(m),t.render(vo,de),c=m.texture}return X.shade.value=c,V<i?!1:(V=0,!0)}function Zs(t,e){const{autoClear:n}=t,{background:o}=e,{size:a}=I;Object.assign(Bt,{left:-a/2,right:a/2,bottom:a/2,top:-a/2}),Bt.position.copy(J.position),Bt.quaternion.copy(J.quaternion),Bt.updateMatrixWorld(),Bt.updateProjectionMatrix(),Ga.value=Nt.ray,t.setRenderTarget(z.shown),t.render(xo,de),t.autoClear=!1,e.background=null;try{t.render(e,Bt)}finally{t.autoClear=n,e.background=o}}function Ne(t){const e=[900,2e3];let n=Se.indexOf(G);for(;n<e.length&&t>e[n]*1.1;)n++;for(;n&&t<e[n-1]*.9;)n--;return Se[n]}function Go(t,e,n){const o=t-e,a=Math.abs(o)<1.5*n?.75*o:0;return Math.round((t+a)/n*4)*n/4}let Kn=!1;function vc(t,e,n,o,a,r,s,i=0){_?cn=performance.now():performance.now()-cn>_s&&Ds(),s?{x:n,z:o,range:a}=s:Kn&&Math.max(Math.abs(n-te),Math.abs(o-be))>G/8&&(_=V=0),Kn=!!s,_&&Ne(a)!==G&&(_=V=0);for(let c=0;c<3;c++)if(Ks(t,e,n,o,a,r,i),!_||!lt.cityFrame.value.w||lt.cityFrame.value.w===1/G)return}function Xs(t,e,n){const o=n/2/F,a=t/F,r=e/F;return Lo(a-o,r-o)&&Lo(a+o,r+o)}function Ks(t,e,n,o,a,r,s){var l,u,p;const i=!ot.dayMix.value&&!gt;if(i&&(!bo||Ne(a)!==Se[0]&&!_)||!_&&!Xs(n,o,Ne(a))||(z||Ja(t),!Ya)||Kn&&_===2+$e)return;const c=t.getRenderTarget();if(!_){const f=Ne(a),m=f/16,h=te===void 0||f!==G||Math.max(Math.abs(n-te),Math.abs(o-be))>m,d=performance.now(),y=Oe&&s&&d-(Xn??(Xn=d))<s,g=!y&&d-Zn>(I?400:0);if(!I&&y||r&&I&&f===G)return;if(Oe&&g||h)h&&(te=Go(n,te,m),be=Go(o,be,m),G=f),Oe=!1,Xn=void 0,_=1;else{if(i)return;if(gt?ce!==gt:Ue!==Vt()){if(!gt&&$s())return void(Ue=Vt());_=2}else return void(et==null?void 0:et())}}if(_===1)V||(Us(te,be),t.initTexture(Kt)),Ns(t,e,V),++V===fe*fe&&(V=0,Gs(t),_=i?0:2,i&&(Ue=-1,(u=lt.cityGlow).value??(u.value=(l=z.glow)[0]??(l[0]=z.atlas()))));else if(_===2)V||Hs(),Vs(t)&&(_=3);else{const f=_-3,{work:m,gather:h,gatherNumbers:d}=z,y=(p=z.glow)[1]??(p[1]=z.atlas()),g=m.numbers(d({level:f,cells:At,frame:I,...Nt}));if(h.run([{bind:[y,z.houses.texture,X.shade.value,Kt,m.soft,g],groups:[At/8,At/8]}]),++_===3+$e){_=0,z.glow.reverse();const x=At*$e/Ge;lt.cityGlow.value&&m.copy(z.glow[1-z.glow.indexOf(y)],y,0,x,At*Ge,x/2),lt.cityGlow.value=y,Zs(t,e),lt.cityShade.value=z.shown.texture,lt.cityFrame.value.set(I.x,I.z,I.base,1/I.size),Re()}}t.setRenderTarget(c)}const Ys=3,Qs=3,Gt=Ys*Qs,ln={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Gt*4)},castBody:{value:new Float32Array(Gt*4)},castRoof:{value:new Float32Array(Gt*4)}},Js=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Gt}],castBody[${Gt}],castRoof[${Gt}];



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
}`;function gc(){ln.castCount.value=0,ln.castTop.value=-1e4}const Ho=3.27;function wc({x:t,z:e,yaw:n,level:o,slope:a,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:c,castTop:l,castPose:u,castBody:p,castRoof:f}=ln,m=s.length/2,h=Math.tan(a),d=s.rail;l.value=Math.max(l.value,o+Ho+m*Math.abs(h));const y=d?[-m,d.front.pivot,d.rear.pivot,m]:[-m,m];for(let g=1;g<y.length&&c.value<Gt;g++){const x=(y[g-1]+y[g])/2,A=(y[g]-y[g-1])/2,w=kr(d,x),L=w&&(r==null?void 0:r[w.lane])||0,v=(w==null?void 0:w.pivot)??0,k=Math.sin(L)*(x-v),b=Math.cos(L)*(x-v)+v,T=Math.cos(n),S=Math.sin(n),P=4*c.value++;u.value.set([t+T*k+S*b,e-S*k+T*b,Math.cos(n+L),Math.sin(n+L)],P),p.value.set([s.width/2,A,o-b*h,h],P),f.value.set([Ho,Math.hypot(s.width/2,A),i,0],P)}}const j=new ia(-1,1,1,-1,.5,2400),Yn=new it,tr=new aa;j.layers.set(1);let Vo;function ti(){if(Vo===Vt())return;Vo=Vt();const[t,e,n]=ot.sunRay.value;Yn.set(t,Math.max(e,.05),n).normalize(),j.position.copy(Yn),j.lookAt(0,0,0),tr.copy(j.quaternion).invert(),Ht=!0}const Mo=new ca({side:hn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Wt={sunScroll:{value:new Ve},sunDepth:{value:null},sunMatrix:{value:new O},sunParams:{value:new it(0,0,0)},sunSoft:{value:new Ve},...ln},xc=`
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
`;function ei(t,e,n,o,a){const r=t>0?8-t:0,s=e>0?8-e:0;t&&Zo(r,0,Math.abs(t),8,n,o,a),e&&Zo(Math.max(0,-t),s,8-Math.abs(t),Math.abs(e),n,o,a)}function Zo(t,e,n,o,a,r,s){for(let i=e;i<e+o;){const c=i+r&7,l=Math.min(8-c,e+o-i);for(let u=t;u<t+n;){const p=u+a&7,f=Math.min(8-p,t+n-u);s(u,i,p,c,f,l),u+=f}i+=l}}let We,_e,Xo,Qn=850,er=!1;function nr(){const t=fn()?1024:2048,e=new ta(t,t,br);return e.wrapS=e.wrapT=Dn,e.compareFunction=Mr,e.magFilter=e.minFilter=bt,new oo(t,t,{format:pn,depthTexture:e})}const bc=()=>({material:Mo,camera:j,target:N??nr()});let N,Ht=!0,Jn,to,_t,zo=-1/0;const Lt=new it,Mc=t=>t===Mo?ni(!0):Qa();function ni(t=!1,e){t||Qa(e),Ht=!0}const zc=t=>zo>=t;function Sc(t,e,n,o,a,r=!1,s=0){const i=Wt.sunParams.value,c=ir(),l=zt.value&&ot.sunLight.value[0]>0;if(i.z=l?1-fa.smoothstep(a,c?850:1900,c?1550:3e3):0,!i.z)return;ti();const u=er&&a<Qn;if(r&&N&&_t&&!u&&!Ht)return;N||(N=nr(),N.width===1024&&(Qn=1300),i.x=1/N.width);const p=a<86||_t===160&&a<116,f=a>440||_t===1024&&a>=300,m=!c&&N.width>=2048&&a>(_t===2048?620:760),h=p?160:m?2048:f?1024:448,d=h/8;Lt.set(n,18,o).applyQuaternion(tr);const y=Math.round(Lt.x/d)*d,g=Math.round(Lt.y/d)*d;(!Ht||performance.now()-zo<Math.max(s,150))&&!u&&Jn===y&&to===g&&_t===h||oi(t,e,y,g,h,a)}function oi(t,e,n,o,a,r){const s=Wt.sunParams.value,i=a/8,c=(n-Jn)/i,l=(o-to)/i,u=!Ht&&a===_t&&a>=1024&&Math.abs(n-We)<=a&&Math.abs(o-_e)<=a&&r>=Qn&&Math.abs(Lt.z-Xo)<400&&Math.abs(c)+Math.abs(l)===1;u||(We=n,_e=o,Xo=Lt.z,j.far=a>1024?6400:2400,Lt.set(n,o,Lt.z).applyQuaternion(j.quaternion),j.position.copy(Lt).addScaledVector(Yn,j.far/2),j.updateMatrixWorld());const p=(n-We)/i&7,f=(o-_e)/i&7,m=n-We-a/2,h=o-_e-a/2,d=N.width/8;function y(L,v,k,b){j.left=m+L*i,j.bottom=h+v*i,j.right=j.left+k*i,j.top=j.bottom+b*i,j.updateProjectionMatrix()}function g(L,v,k,b,T,S){y(L,v,T,S),N.viewport.set(k*d,b*d,T*d,S*d),N.scissor.copy(N.viewport),N.scissorTest=u,t.setRenderTarget(N),t.render(e,j)}Ht=!1,zo=performance.now();const x=t.getRenderTarget(),A=e.overrideMaterial,w=e.background;try{e.background=null,e.overrideMaterial=Mo,u?ei(c,l,p,f,g):g(0,0,0,0,8,8),y(0,0,8,8),Wt.sunScroll.value.set(p/8,f/8),s.y=a/N.width*1.35,a>448||Qo("soft")?Wt.sunSoft.value.set(0,0):Wt.sunSoft.value.set(.42/a,16/(j.far-j.near)),Wt.sunMatrix.value.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),er=u,Jn=n,to=o,_t=a,Wt.sunDepth.value=N.depthTexture}catch(L){throw Ht=!0,L}finally{t.setRenderTarget(x),e.overrideMaterial=A,e.background=w}}const or={value:new eo},Ie=[.905,-.426,5.2];let K=Ie,nt=Ie,tt=Ie[2],Wn;function ar(){or.value.set(nt[0],nt[1],(.003+.00512*tt)/.0296,Math.sqrt(tt/Ie[2]))}ar();function kc({wd_10min:t,ws_10min:e}={}){if(!Number.isFinite(e)){K=Ie;return}const n=t*Math.PI/180;K=[...Number.isFinite(t)&&e>0?[-Math.sin(n),Math.cos(n)]:nt.slice(0,2),Math.min(18,Math.max(0,e))]}function ai(t){const e=Wn===void 0?1/0:Math.min(.1,Math.max(0,t-Wn));if(Wn=t,nt===K&&tt===K[2])return!1;const n=nt[0]*K[0]+nt[1]*K[1]<.985,o=n?0:K[2];return tt+=Math.min(Math.abs(o-tt),1.6*e)*Math.sign(o-tt),e===1/0&&(tt=K[2]),(!n||!tt||e===1/0)&&(n?nt=K:tt===K[2]&&(K=nt=[nt[0],nt[1],tt])),ar(),nt===K&&tt===K[2]}const ri=`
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
`,_n=4,ee={seaIce:hr,seaWind:or,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:_n},()=>new eo)},bends:{value:new Float32Array(_n)},speeds:{value:new Float32Array(_n)},boatCount:{value:0}};function Ac(t,e,n){ai(dr.value)&&pr();let o=0;for(const a of t){if(a.mode!=="ferry"||Math.hypot(e-a.x,n-a.z)>3800)continue;const r=(a.angle+(a.reverse?180:0))*Math.PI/180;if(ee.ferries.value[o].set(a.x,a.z,-Math.sin(r),Math.cos(r)),ee.bends.value[o]=a.bend||0,ee.speeds.value[o]=fa.smoothstep(a.speed||0,.35,5.6),++o===ee.ferries.value.length)break}ee.boatCount.value=o}const si=`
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
`;async function ii(){try{return await ya(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const t=await vn("/waves.bin");if(!t.ok)throw Error(t.status);return new Uint8Array(await t.arrayBuffer())}}function Lc(t){const e=new Ze(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=Dn,e.generateMipmaps=!0,e.anisotropy=fn()?1:2,e.magFilter=bt,e.minFilter=zr,e.needsUpdate=!0,ee.waveField.value=e,ii().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const n=new Uint8Array(256*256);let o=8125;for(let s=0;s<n.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,n[s]=o>>>24;const a=Ar(new Ze(n,256,256,pn));a.wrapS=a.wrapT=Dn,a.generateMipmaps=!0,a.magFilter=bt,a.minFilter=Sr,a.needsUpdate=!0;const r=new ao(new ra(2,2),new dn({depthWrite:!1,uniforms:{daylight:zt,grain:{value:a},...fr},vertexShader:`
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,t.add(r),a}const De=192,un=new Ze(new Uint8Array(De*De*4),De,De,ua);un.minFilter=un.magFilter=bt;un.needsUpdate=!0;const Tc={lampField:{value:un},lampCorner:{value:new Ve(1e6,1e6)}},Fc={points:null,count:0,from:0,to:0,turn:0},Cc={walls:new Map,doors:new Map,stale:!1},Pc=`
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
`;function ci({crop:t,yaw:e,pitchX:n,pitchZ:o,canopies:a,groups:r,lanes:s,apron:i}){const{x:c,z:l,pixelsWide:u,pixelsHigh:p,metresPerPixel:f}=t,m=u*f,h=p*f,d=pe(c,l);if(pe(c+m,l+h)!==d)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||pe(i.x,i.z)!==d||i.patches.some(v=>v.length!==4||!v.every(Number.isFinite)||!(v[2]>0&&v[3]>0)))throw Error("Invalid market apron");const y=[],g=Math.cos(e),x=Math.sin(e);for(const[v,k,b,T="south"]of r){const S=b.split("/");if(T!=="north"&&T!=="south")throw Error("Invalid stall facing");S.forEach((P,R)=>{for(let C=0;C<P.length;C++){const E=P[C];if(E===" ")continue;const H=a[E];if(!H||!["produce","textiles"].includes(H.goods))throw Error("Unknown stall design "+E);const Rt=(C-(P.length-1)*.5)*n,je=(R-(S.length-1)*.5)*o,It=c+v*f+Rt*g+je*x,Qt=l+k*f+je*g-Rt*x;if(!(It>=c&&It<c+m&&Qt>=l&&Qt<l+h))throw Error("Stall outside market crop");const q=R===0&&(S.length>1||T==="north")?-1:1;y.push({x:It,z:Qt,canopy:H,yaw:e,front:q,heading:e+(q<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const v of s){const[k,b,T,S]=v;if(v.length!==6||!v.every(Number.isFinite)||k===T&&b===S)throw Error("Invalid market lane");if(pe(k,b)!==d||pe(T,S)!==d)throw Error("Market lane outside tile")}function A(v,k,b,T,S){const P=S+Math.abs(b),R=S+Math.abs(T);if(v+P<=c||k+R<=l||v-P>=c+m||k-R>=l+h)return!1;const C=S*(Math.abs(b)+Math.abs(T));for(const E of y){const H=E.x-v,Rt=E.z-k;if(Math.abs(H)<P&&Math.abs(Rt)<R&&(!C||Math.abs(H*T-Rt*b)<C))return!0}return!1}function w(v,k,b=1.92){return A(v,k,0,0,b)}function L({x:v,z:k,dx:b,dz:T,offset:S,length:P}){const R=b*P/2,C=T*P/2;return A(v+T*S+R,k-b*S+C,R,C,2.4)}return{tile:d,frame:{x:c,z:l,width:m,depth:h},apron:i,yaw:e,stalls:y,lanes:s,obstructed:w,crossesStalls:L}}const li={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Rc=ci(li);export{As as $,Fi as A,Ti as B,_i as C,si as D,hc as E,or as F,ya as G,an as H,vn as I,Er as J,Br as K,_r as L,Wr as M,Fc as N,es as O,Di as P,$i as Q,ni as R,Zi as S,Ui as T,xn as U,Dr as V,qi as W,Hi as X,Yr as Y,as as Z,tc as _,yc as a,Ai as a$,gs as a0,hs as a1,Qa as a2,Pe as a3,ko as a4,Vi as a5,ln as a6,Js as a7,sc as a8,Cc as a9,uc as aA,Ps as aB,lc as aC,Ls as aD,pi as aE,_n as aF,xe as aG,gc as aH,wc as aI,mi as aJ,Ua as aK,ga as aL,Ct as aM,Si as aN,Ur as aO,ki as aP,Xi as aQ,ba as aR,Z as aS,$ as aT,Ki as aU,Gi as aV,Ni as aW,fc as aX,pc as aY,ht as aZ,st as a_,Wi as aa,va as ab,li as ac,yi as ad,vi as ae,ee as af,so as ag,kc as ah,qs as ai,xi as aj,Yi as ak,Li as al,pa as am,Ae as an,rs as ao,bi as ap,Mi as aq,zi as ar,$r as as,pe as at,Jt as au,U as av,Qi as aw,Ji as ax,qr as ay,cc as az,ri as b,ss as b0,Nr as b1,dc as b2,Re as b3,Lo as b4,Oi as b5,ic as b6,Mc as b7,wi as b8,Lc as b9,os as ba,rc as bb,Sc as bc,zc as bd,vc as be,Ac as bf,ac as bg,mc as c,Oa as d,xc as e,Wt as f,nc as g,Pt as h,oc as i,Pc as j,Rc as k,Tc as l,yn as m,ec as n,Ii as o,Ts as p,B as q,Ri as r,bc as s,F as t,gi as u,ji as v,Ei as w,Bi as x,Ci as y,Pi as z};
