import{b as pe,H as De,h as Fn,c as ee,P as It,n as qa,g as Je,Q as Cn,R as qt,T as Et,V as Rn,W as Pn,X as In,k as qn,Y as En,i as jn,Z as Bn,w as Wn,L as Dn}from"./three-mFQu-05W.js";import{a as $n,M as H,cE as jt,g as X,C as Ea,cp as _n,b as Qt,K as ne,ai as So,am as Un,aa as Ao,an as Lo,ac as ja,a8 as Jt,z as Me,Z as Bt,aT as To,aN as Nn,a9 as Wt,cz as Fo,au as On,b0 as Co,D as Ba,cm as Ro,ap as Po,cF as Io,az as Dt,bc as ea,H as qo,cC as Gn,cP as Hn,ax as Eo,T as eo,cf as jo,aF as Vn,I as wa,a0 as Zn,V as Bo,L as Xn,cQ as Yn}from"./core-BPiLL4g0.js";import $e from"/hsl-3d/assets/data-29b2a1faba85ec468e446858.js";import{h as Kn}from"./coach-BDmE-_2G.js";const Qn=14,Jn=9327,er=4742,tr=1216,ar=16,or=2,nr={west:-4,east:4,north:-3,south:4},rr={west:-23,east:17,north:-22,south:10},Wa={zoom:Qn,originX:Jn,originZ:er,tileSize:tr,terrainStep:ar,roofStep:or,bundledBounds:nr,bounds:rr},{zoom:mt,originX:re,originZ:ce,tileSize:L,terrainStep:j,roofStep:Fs}=Wa,Wo=Object.freeze(Wa.bundledBounds),Cs=L/2,D=Object.freeze(Wa.bounds),Oe=Object.freeze([D.west*L,D.east*L,D.north*L,D.south*L]),yt=2**mt,ta=yt/2,sr=e=>(e/360*yt+ta-re)*L,ir=e=>(ta*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-ce)*L,lr=e=>Math.atan(Math.sinh(Math.PI*(1-(ce+e/L)/ta)))*180/Math.PI,cr=e=>(e/L+re-ta)*360/yt;function Rs(e,t){return[sr(t),ir(e)]}function Ps(e,t){return[lr(t),cr(e)]}function aa(e,t){return re+e+"-"+(ce+t)}function ot(e,t){return aa(Math.floor(e/L),Math.floor(t/L))}const Is=aa(0,0);function ur(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const a=Number(t[1]),o=Number(t[2]);if(a>=yt||o>=yt)throw new RangeError("Tile outside grid "+e);return[a-re,o-ce]}const Do="/detail-index.pack";function fr(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function dr(e,t,a=Do){let o;return function(){return o??(o=t(a).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(e,s)}).catch(r=>{throw o=void 0,r}))}}var ko;const ut=((ko=$e)==null?void 0:ko[Do])&&dr($e,Da);function qs(){ut==null||ut().catch(()=>{})}function $o(e){return!$e||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+($e[e]??e.slice(1))}let _o=!0;queueMicrotask(()=>{_o=!1});async function Da(e,t){var n,r;_o&&await Promise.resolve(),ut&&!$e[e]&&fr(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await ut(),(r=t==null?void 0:t.signal)==null||r.throwIfAborted());const a=$o(e),o=await globalThis.fetch(a,t);return!$e||!o.ok||a===e||!a.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}const hr=4,Uo=2,vr=6,mr=1.125,at=45,No=Float32Array.from({length:at+1},(e,t)=>vr*mr**t),yr=Int32Array.from({length:at},(e,t)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*No[t+1])))),xa=new Int32Array(at+1);for(let e=0;e<at;e++)xa[e+1]=xa[e]+yr[e];xa[at];No[at];const Oo="https://tiles.openfreemap.org/planet/20261122_124456_pt",Es={type:"vector",tiles:[Oo+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:mt};function pr(){const{west:e,east:t,north:a,south:o}=Wo,n=[];for(let r=e;r<t;r++)for(let s=a;s<o;s++)n.push(aa(r,s));return n}function js(e,t){const{west:a,east:o,north:n,south:r}=Wo;return e>=a&&e<o&&t>=n&&t<r}function Bs(e,t){return`${Oo}/${mt}/${re+e}/${ce+t}.pbf`}const it=96,ia=it;function gr(e,t=5,a,o){const n=a?a.length:e.length/t,r=o??new Float32Array(Math.ceil(n/ia)*6);for(let s=0,i=0;s<n;s+=ia){let l=1/0,c=1/0,u=1/0,f=-1/0,d=-1/0,m=-1/0;for(let v=s,h=Math.min(s+ia,n);v<h;v++){const y=(a?a[v]:v)*t;l=Math.min(l,e[y]),f=Math.max(f,e[y]),c=Math.min(c,e[y+1]),d=Math.max(d,e[y+1]),u=Math.min(u,e[y+2]),m=Math.max(m,e[y+2])}r[i++]=l-.1,r[i++]=c-.1,r[i++]=u-.1,r[i++]=f+.1,r[i++]=d+.1,r[i++]=m+.1}return r}const pt=new $n,Ve=pt.planes.slice(),la=new H,ca=new H,to=new H,ao=new H;let oo=!1;const le={table:null,camera:null};let $t=null,Go=0;const $a=(e,t)=>!($t&&$t[Go+t/6])&&_a(e,t);function Ho(e,t){if(!(oo&&la.equals(e.projectionMatrix)&&ca.equals(e.matrixWorldInverse)&&to.equals(t))){la.copy(e.projectionMatrix),ca.copy(e.matrixWorldInverse),to.copy(t),ao.multiplyMatrices(la,ca),pt.setFromProjectionMatrix(ao.multiply(t));for(const a of pt.planes)a.xCorner=a.normal.x>0?3:0,a.yCorner=a.normal.y>0?4:1,a.zCorner=a.normal.z>0?5:2;oo=!0}}let ft=6;function _a(e,t){for(let a=0;a<ft;a++){const o=Ve[a],n=o.normal;if(n.x*e[t+o.xCorner]+n.y*e[t+o.yCorner]+n.z*e[t+o.zCorner]+o.constant<0)return a&&(Ve[a]=Ve[0],Ve[0]=o),!1}return!0}const oa=16,me=oa*6;function no(e,t){const a=t??new Float32Array(Math.floor(e.length/me)*6);for(let o=0,n=0;n<a.length;o+=me,n+=6)for(let r=0;r<3;r++){let s=e[o+r],i=e[o+r+3];for(let l=o+r+6;l<o+me;l+=6)s=Math.min(s,e[l]),i=Math.max(i,e[l+3]);a[n+r]=s,a[n+r+3]=i}return a}function ba(e,t,a,o){for(;a<o;)if(a%me===0&&a+me<=o&&!_a(t,a/oa))a+=me;else{if($a(e,a))break;a+=6}return a}function ro(e,t,a,o){for(;a>o;)if(a%me===0&&a-me>=o&&!_a(t,a/oa-6))a-=me;else{if($a(e,a-6))break;a-=6}return a}const Ws=(e,t)=>!!le.table&&e.veilAt>=0&&le.table[e.veilAt+t]===1;function Vo(e,t){return $t=le.table&&e.veilAt>=0&&e.veilAt+t.length/6<=le.table.length?le.table:null,Go=e.veilAt,$t}function wr(e,t,a){if(!Vo(e,t))return!0;Ho(le.camera,e.matrixWorld),ft=6;for(let o=0;o<6;o++)Ve[o]=pt.planes[o];return ba(t,a,0,t.length)<t.length}const so=new X;function xr(e,t,a){const o=new jt,n=new jt,r=new H;for(let s=0;s<a.length;s+=3)o.expandByPoint(so.fromArray(a,s));for(let s=a.length*oa;s<t.length;s+=3)o.expandByPoint(so.fromArray(t,s));return n.copy(o),e.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(o).applyMatrix4(r)),s.intersectsBox(n)&&(!le.table||wr(this,t,a))):!1},o}function Ds(e,t,a,o=!1){const n=e.geometry,r=no(t);e.clusters={boxes:t,refits:0};const s=!a&&t.length?xr(e,t,r):null,i=288,l=12,c=1+Math.floor(t.length/((o?l:i)+6)),u=c+(o?9:0);let f=new Int32Array(u),d=new Int32Array(u),m,v,h,y,M,A;function C(g,S){for(;y&&M<y.length;){const p=y[M],k=p[1],b=k+p[2];if(k>=S)break;if(k>g&&(f[h]=g*A,d[h++]=k-g),b>=S)return;g=Math.max(g,b),M++}S>g&&(f[h]=g*A,d[h++]=S-g)}return e.onBeforeRender=function(g,S,p,k,b,z){var Ue,Ne;a==null||a(g,S,p),h=0,v=n.drawRange.count;const x=Math.min(v,((Ue=n.index)==null?void 0:Ue.count)??n.attributes.position.count);if(!x)return;Ho(p,this.matrixWorld),ft=0;for(let W=0;W<6;W++){const Te=pt.planes[W],fe=Te.normal;s&&fe.x*(fe.x>0?s.min.x:s.max.x)+fe.y*(fe.y>0?s.min.y:s.max.y)+fe.z*(fe.z>0?s.min.z:s.max.z)+Te.constant>=0||(Ve[ft++]=Te)}y=n.userData.hidden;const T=Vo(this,t)||ft;if(!T&&!(y!=null&&y.length)){n.setDrawRange(0,x);return}const R=T?ba(t,r,0,t.length):0;if(R===t.length){n.setDrawRange(0,0);return}const E=T?ro(t,r,t.length,R+6):t.length;let se=R/6*it;const ue=Math.min(x,E/6*it);if(M=0,y!=null&&y.length&&c+y.length>f.length){const W=c+Math.max(8,y.length*2);f=new Int32Array(W),d=new Int32Array(W)}m=o&&n.index&&!z&&!(b!=null&&b.wireframe)&&!(b!=null&&b.transparent)&&((Ne=g==null?void 0:g.extensions)==null?void 0:Ne.has("WEBGL_multi_draw"))&&g.extensions.get("WEBGL_multi_draw");const Le=p.userData.riding||p.position.y>=500,_e=m?Le?48:l:i;A=m?n.index.array.BYTES_PER_ELEMENT:1;for(let W=R+_e;W<E-6&&T;W+=_e){if($a(t,W))continue;const Te=ba(t,r,W+6,E),fe=ro(t,r,W,R);W=Te,!(Te-fe<_e)&&(C(se,Math.min(ue,fe/6*it)),se=Te/6*it)}C(se,ue),n.setDrawRange(h?f[0]/A:0,h?d[0]:0)},e.onAfterRender=function(g,S,p,k,b,z){try{if(h<2||g.missed)return;if(m){const x=g.getContext(),T=n.index.array.BYTES_PER_ELEMENT===2?x.UNSIGNED_SHORT:x.UNSIGNED_INT;m.multiDrawElementsWEBGL(x.TRIANGLES,d,1,T,f,1,h-1);let R=0;for(let E=1;E<h;E++)R+=d[E];g.info.update(R,x.TRIANGLES,1);return}for(let x=1;x<h;x++)n.setDrawRange(f[x],d[x]),g.renderBufferDirect(p,S,n,b,this,z)}finally{n.setDrawRange(0,v)}},()=>{const g=n.attributes.position;gr(g.data.array,g.data.stride,n.index.array,t),no(t,r),e.clusters.refits++}}function io(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const br=3e4;async function Zo(e,t,a=[],o){o==null||o.throwIfAborted();const n=e();let r,s;try{return await new Promise((i,l)=>{o&&(s=()=>l(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),n.onmessage=({data:c})=>i(c),io(n,l),r=setTimeout(()=>l(Error("Worker job timed out")),br),t instanceof Promise?t.then(c=>{n.onmessage&&!(o!=null&&o.aborted)&&n.postMessage(c,a)}).catch(l):t!==void 0&&n.postMessage(t,a)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,io(n,null),n.terminate()}}function Mr(e){const t=globalThis.__hslBoot,a=$o(e),o=t==null?void 0:t.get(a);return o&&t.delete(a),o}async function zr(e){const t=await Mr(e);if(t)return t;const a=await Da(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Ua(e,t,a,o=a){if(![e,t,a,o].every(Number.isFinite)||a<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:o,u:n=>(n-e)/a,v:n=>(n-t)/o,x:n=>e+n*a,z:n=>t+n*o})}const Xo=Ua(Oe[0],Oe[2],Oe[1]-Oe[0],Oe[3]-Oe[2]),$s=Ua(-3600,-7800,12e3),_s=Ua(-2150,-1800,5200);function Na(e,t=mt){const a=2**(mt-t);return{size:L*a,scale:a,west:Math.floor((re+e.west/L)/a),north:Math.floor((ce+e.north/L)/a),east:Math.ceil((re+e.x(1)/L)/a),south:Math.ceil((ce+e.z(1)/L)/a)}}function Us(e){const t=Na(e),a=[];for(let o=t.north;o<t.south;o++)for(let n=t.west;n<t.east;n++){const r=n-re,s=o-ce;a.push({key:aa(r,s),u:e.u(r*L),v:e.v(s*L),width:L/e.width,height:L/e.height})}return a}const _t=11,Ns=1024,Ee=Na(Xo,_t),Os=Ee.size,ze=Ee.scale,Gs={west:(Ee.west*ze-re)*L,east:(Ee.east*ze-re)*L,north:(Ee.north*ze-ce)*L},kr=Na(Xo,_t-1);function Hs(e,t,a){const o=e===_t?Ee:e===_t-1?kr:null;return!!o&&t>=o.west&&t<o.east&&a>=o.north&&a<o.south}function Yo(){const{west:e,north:t,east:a,south:o}=Ee,n=[];for(let r=e;r<a;r++)for(let s=t;s<o;s++){const i=r*ze-re,l=s*ze-ce;n.push({key:r+"-"+s,dx:i,dz:l})}return n}const Sr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Sr,path:2,rail:3,transit:2});const Rt=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Vs=30,Zs=7.5,Xs=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Ys="Street strips",Ks=6,Ko=65536,Ar=1e3;new Set(Object.values(Rt));const Qs=e=>Math.floor(e/Ko),Js=e=>e%Ko/Ar;Rt.railway+"",Rt.terminal+"",Rt.kerb+"";const $=L/j,nt=$+1;function ei(e,t,a,o=new Float32Array(nt*nt)){for(let n=0;n<nt;n++)for(let r=0;r<nt;r++)o[n*nt+r]=a(e*L+j*r,t*L+j*n);return o}function lo(e,t,a,o,n){return e+(t-e)*o+(a-e)*n}function ti(e,t,a){const o=Math.floor(t/j)*j,n=Math.floor(a/j)*j,r=(t-o)/j,s=(a-n)/j,i=e(o+j,n),l=e(o,n+j);return r+s<=1?lo(e(o,n),i,l,r,s):lo(e(o+j,n+j),l,i,1-r,1-s)}const te=(D.east-D.west)*$+1,gt=(D.south-D.north)*$+1;function ua(e){const t=new Int8Array(e),a=new Int16Array(gt*te);let o=0;for(let r=0;r<gt;r++){let s=0,i=0;for(let l=r*te;l<(r+1)*te;l++){const c=r?a[l-te]:0;let u=t[o++];u===-128&&(u=t[o++]&255|t[o++]<<8),s=a[l]=s+c-i+u,i=c}}if(o!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of Yo())n.set(r+","+s,Jo(a,r,s));return{heights:a,regions:n}}const Qo=$*ze/4;function Jo(e,t,a,o){const n=Qo+1,r=new Float32Array(n*n);if(!e&&!o)return r.fill(-2);const s=(t-D.west)*$,i=(a-D.north)*$,l=new Int16Array(n+1);l.fill(32767);for(let c=-1;c<n;c++){const u=i+c*4,f=Math.max(u,0),d=Math.min(gt-1,u+4);let m=32767;for(let v=-1;v<n;v++){const h=s+v*4,y=Math.max(h,0),M=Math.min(te-1,h+4);let A=32767;for(let g=f;g<=d;g++){if(o){for(let p=y;p<=M;p++)A=Math.min(A,Oa(o,p,g));continue}const S=g*te+M;for(let p=g*te+y;p<=S;p++)A=Math.min(A,e[p])}const C=Math.min(l[v+1],A);l[v+1]=A,v>=0&&c>=0&&(r[c*n+v]=Math.min(C,m)*.1-2),m=C}}return r}const Lr=Math.ceil(te/8);function Oa(e,t,a){const o=(a>>3)*Lr+(t>>3),n=e.address[o];if(!n)return e.base[o];const r=(a&7)*8+(t&7);return n>0?e.base[o]+e.bytes[(n-1)*64+r]:e.full[(-n-1)*64+r]}const Ze=4,Z=Ze*$+4,q=Z*2+1;(-D.north*$-Z)*te+-D.west*$-Z;const lt=2,Pe=(Ze-lt)*$,Xe=q-Pe,Tr=[[Pe,Pe,Xe,Xe]],Fr=[[0,0,q,Pe],[0,Pe,Pe,Xe],[Xe,Pe,q,Xe],[0,Xe,q,q]];function en(e,t,a=new Int16Array(q*q)){const o=new Int8Array(e);let n=0;for(const[r,s,i,l]of t)for(let c=s;c<l;c++){let u=0,f=0;for(let d=c*q+r,m=c*q+i;d<m;d++){const v=c>s?a[d-q]:0;let h=o[n++];h===-128&&(h=o[n++]&255|o[n++]<<8),u=a[d]=h+u+v-f,f=v}}if(n!==o.length)throw Error("Invalid centre grid");return a}function Cr(e){const t=new Map,a=Qo+1,o=new Float32Array(a*a).fill(-2);for(const{dx:n,dz:r}of Yo()){if(n>=Ze||n+ze<=-Ze||r>=Ze||r+ze<=-Ze){t.set(n+","+r,o);continue}const s=o.slice();t.set(n+","+r,s);for(let i=0;i<a;i++){const l=r*$+i*4;if(!(Math.abs(l)>Z-4))for(let c=0;c<a;c++){const u=n*$+c*4;if(Math.abs(u)>Z-4)continue;let f=32767;for(let d=-4;d<=4;d++){const m=(Z+l+d)*q+Z+u;for(let v=m-4;v<=m+4;v++)f=Math.min(f,e[v])}s[i*a+c]=f*.1-2}}}return t}const wt=8,ge=new Map,Ut=(e,t)=>(e+32768)*65536+t+32768;let tn=0;const ai=()=>tn;function oi(e,t){const a=[],o=new Map;for(const s of e)if(s!=null&&s.treads)for(let i=0;i<s.treads.length;i+=2)for(let l=s.treads[i];l<s.treads[i+1];l+=3){const[c,u,f]=[0,1,2].map(z=>{const x=3*s.index[l+z];return s.xyz.subarray(x,x+3)});if([c,u,f].every(([z,x,T])=>x<Math.max(0,t(z,T))))continue;const d=u[0]-c[0],m=u[2]-c[2],v=f[0]-c[0],h=f[2]-c[2],y=Math.abs(d*h-m*v),M=u[1]-c[1],A=f[1]-c[1],C=Math.hypot(M*h-m*A,y,d*A-M*v);if(y<1e-4||y<.5*C)continue;const g=a.length/9;a.push(...c,...u,...f);const[S,p,k,b]=[Math.min(c[0],u[0],f[0]),Math.max(c[0],u[0],f[0]),Math.min(c[2],u[2],f[2]),Math.max(c[2],u[2],f[2])].map(z=>Math.floor(z/wt));for(let z=S;z<=p;z++)for(let x=k;x<=b;x++){const T=o.get(Ut(z,x));T?T.push(g):o.set(Ut(z,x),[g])}}const n=Float64Array.from(o.keys()),r=new Uint32Array(n.length+1);return[...o.values()].forEach((s,i)=>{r[i+1]=r[i]+s.length}),{xyz:Float32Array.from(a),keys:n,starts:r,list:Uint32Array.from([...o.values()].flat())}}const fa=new Map;function ni(e,t){var o;const a=fa.get(e);if(a)for(const n of a.keys){const r=(o=ge.get(n))==null?void 0:o.filter(s=>s.floor!==a);r!=null&&r.length?ge.set(n,r):ge.delete(n)}fa.delete(e),t&&(fa.set(e,t),t.keys.forEach((n,r)=>{const s={floor:t,from:t.starts[r],to:t.starts[r+1]},i=ge.get(n);i?i.push(s):ge.set(n,[s])})),tn++}const Rr=(e,t)=>ge.has(Ut(Math.floor(e/wt),Math.floor(t/wt)));function an(e,t,a){const o=ge.size&&ge.get(Ut(Math.floor(e/wt),Math.floor(t/wt)));if(!o)return a;let n=a;for(const{floor:{xyz:r,list:s},from:i,to:l}of o)for(let c=i;c<l;c++){const u=9*s[c],f=r[u],d=r[u+2],m=r[u+3]-f,v=r[u+5]-d,h=r[u+6]-f,y=r[u+8]-d,M=e-f,A=t-d,C=m*y-v*h,g=(M*y-A*h)/C,S=(m*A-v*M)/C;if(g<-1e-6||S<-1e-6||g+S>1.000001)continue;const p=r[u+1]+g*(r[u+4]-r[u+1])+S*(r[u+7]-r[u+1]);p>n&&(n=p)}return n}let Ye;async function Pr(e){if(typeof Worker>"u")return ua(e);try{return await Zo(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?ua(e):ua(await Ga())}}let oe,ye,Ir,je=te,dt=gt,xt=-D.west*$,na=-D.north*$;async function Ga(e="/terrain.bin"){return zr(e)}let V=!1,bt=!1,Pt,da,At=0;async function Nt(e){const t=await Ga(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(oe=en(t,Tr),V=bt=!0):({heights:oe,blocks:ye,regions:Ye}=await Pr(t),V=bt=!1),je=V?q:te,dt=V?q:gt,xt=V?Z:-D.west*$,na=V?Z:-D.north*$}async function on(){const e=await Ga("/surround.bin");en(e,Fr,oe),Ye=void 0,bt=!1,performance.mark("hsl-surround")}async function qr(){await jr(),bt&&(Pt??(Pt=on().catch(async()=>{try{await Nt()}finally{Pt=void 0}})),await Pt)}function co(e,t,a=!1){return bt?(!Pt&&performance.now()>=At&&qr().catch(()=>{At=performance.now()+5e3}),e>=-lt&&e<lt&&t>=-lt&&t<lt):!V||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!da&&performance.now()>=At&&(da=Nt().catch(o=>{da=null,At=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function ri(){return V}async function Er(){var e,t;if((e=$e)!=null&&e["/centre.bin"])try{await Nt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await on();return}catch(a){console.warn("Loading full terrain",a)}return Nt()}function jr(){return Ir??(Ir=Er().catch(e=>{console.warn("Terrain unavailable",e)}))}function de(e,t){return(ye?Oa(ye,e,t):oe[t*je+e])*.1}function tt(e,t){if(!oe&&!ye)return 0;const a=e/j,o=t/j,n=Math.floor(a),r=Math.floor(o),s=a-n,i=o-r,l=n+xt,c=r+na;if(V&&(l<0||c<0||l>=je||c>=dt))return 0;const u=Math.max(0,Math.min(je-1,l)),f=Math.max(0,Math.min(dt-1,c));if(s===0&&i===0)return de(u,f);const d=l<0||l>=je-1?u:u+1,m=c<0||c>=dt-1?f:f+1,v=de(d,f),h=de(u,m);if(s+i<=1){const M=de(u,f);return M+(v-M)*s+(h-M)*i}const y=de(d,m);return y+(h-y)*(1-s)+(v-y)*(1-i)}let he;const si=e=>{he=e};function Ha(e,t,a,o,n,r){if(a===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=tt(e,t),i=an(e,t,s);if(!he)return i;const l=a===void 0?i:Math.max(i,he(e,t,s,a,o,n));if(r===void 0)return l;const c=Math.max(i,he(e,t,s,NaN,NaN,n));return Math.abs(c-r)<Math.abs(l-r)?c:l}const Br=(e,t)=>Ha(e,t,0,0),ii=(e,t)=>Ha(e,t,NaN,NaN),li=(e,t)=>an(e,t,tt(e,t)),ci=(e,t)=>{var a;return Rr(e,t)||!!((a=he==null?void 0:he.near)!=null&&a.call(he,e,t))};function ui(e,t,a){const o=Br(e,t);return a>0?Math.max(o,tt(e,t)+a):o+(a||0)}let nn,rn;const Wr=(e,t,a)=>Ha(e,t,nn,rn,4,a);function fi(e,t){return nn=e,rn=t,Wr}function di(){if(V)return oe.slice();const e=new Int16Array(q*q);if(!oe&&!ye)return e;for(let t=0;t<q;t++){const a=na-Z+t;if(ye)for(let o=0;o<q;o++)e[t*q+o]=Oa(ye,xt-Z+o,a);else{const o=a*je+xt-Z;e.set(oe.subarray(o,o+q),t*q)}}return e}function hi(e,t){return V&&(Ye??(Ye=Cr(oe))),(Ye==null?void 0:Ye.get(e+","+t))??Jo(V?null:oe,e,t,ye)}function rt(e,t,a,o,n,r){return n+r<=1?e+(t-e)*n+(a-e)*r:o+(a-o)*(1-n)+(t-o)*(1-r)}function vi(e,t,a){const o=e/j,n=t/j,r=Math.floor(o),s=Math.floor(n),i=o-r,l=n-s,c=.5/j,u=r+xt,f=s+na;if(!oe&&!ye||u<0||f<0||u>=je-1||f>=dt-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const d=de(u,f),m=de(u+1,f),v=de(u,f+1),h=de(u+1,f+1);return a[0]=rt(d,m,v,h,i,l),a[1]=rt(d,m,v,h,i+c,l)-rt(d,m,v,h,i-c,l),a[2]=rt(d,m,v,h,i,l+c)-rt(d,m,v,h,i,l-c),!0}const uo=.6,Dr=60,Ke=new jt,we=new jt,Ma=new X,Ae=new Map,ht=new Set,ha=[];let xe,sn,Va=0,Ot=0,Gt=0,za=0,ka=!1,fo=-1,Ht=-1/0,Lt="",Qe=[],Be=[],$r=!0;const va=new X,ma=new X;let ho=0,Sa=60,ln=0;async function mi(){const e=await Da("/solids.bin");if(!e.ok)throw Error("solids.bin "+e.status);const t=await e.arrayBuffer(),a=pr();if(t.byteLength!==a.length*(L/hr)**2)throw Error("solids.bin belongs to other tiles");sn=new Set(a),xe=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const o=a.map(n=>{const[r,s]=ur(n);return{key:n,column:r,row:s}});xe.postMessage({solids:t,tiles:o},[t]),xe.onmessage=({data:n})=>{if(ka=!1,Sa+=(performance.now()-ln-Sa)*.3,!(n.epoch!==Va||n.turn<za)){n.meshes=[];for(const[r,s]of Ae)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);Be=[n,...Be].slice(0,2)}},xe.onerror=()=>{xe=void 0,Be=[]}}const cn=(e,t)=>{var a,o;return e.geometry===t.geometry&&e.count===t.count&&e.version===((a=t.instanceMatrix)==null?void 0:a.version)&&e.refits===((o=t.clusters)==null?void 0:o.refits)&&e.pose.equals(t.matrixWorld)};function _r(e){if(e.isInstancedMesh)return e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Ke);const{geometry:t}=e;t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Ke);const{position:a}=t.attributes;return!t.isInstancedBufferGeometry&&a&&(t.boundingBox||a.count<4e3)&&(t.boundingBox||t.computeBoundingBox(),we.copy(t.boundingBox).expandByScalar(1),we.isEmpty()||Ke.intersect(we)),Ke}function Ur(e){var i;const{clusters:t,matrixWorld:a}=e,o=t?t.boxes.length/6:0,n=new Float32Array((o+1)*6);if(_r(e).applyMatrix4(a),Ke.min.toArray(n,0),Ke.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=a.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let l=0;l<o*6;l++)n[l+6]=t.boxes[l]+r[12+l%3];else for(let l=0;l<o;l++)we.min.fromArray(t.boxes,l*6),we.max.fromArray(t.boxes,l*6+3),we.applyMatrix4(a),we.min.toArray(n,l*6+6),we.max.toArray(n,l*6+9);const s={first:Ot,size:o+1,geometry:e.geometry,count:e.count,version:(i=e.instanceMatrix)==null?void 0:i.version,refits:t==null?void 0:t.refits,pose:new H().copy(a),seen:Ht};return Ot+=o+1,Ae.set(e,s),e.veilAt=s.first+1,Qe.push({first:s.first,boxes:n}),o+1}function Nr(){let e=0;for(const t of ht)if(ht.delete(t),Ae.has(t)||(e+=Ur(t)),e>3e3)break}function Aa(e,t){Ae.delete(e),Gt+=t.size,e.veilAt=-1}function Or(e,t){Ht=t,e.traverse(a=>{if(!a.isMesh||!a.frustumCulled||!a.geometry)return;const o=Ae.get(a);if(o){if(o.seen=t,cn(o,a)||(Aa(a,o),(a.veilMoves=(a.veilMoves??0)+1)>4))return}else if(a.veilMoves>4)return;a.veilAsked=t,ht.add(a)});for(const[a,o]of Ae)o.seen!==t&&Aa(a,o);for(const a of ht)a.veilAsked!==t&&ht.delete(a);Gt>2e4&&Gt>Ot/2&&Gr()}function Gr(){for(const[e,t]of Ae)Aa(e,t);Va++,Ot=Gt=0,Qe=[],Be=[]}function yi(e,t,a,o,n){if(!xe)return;const r=n-ho;r>0&&(r<200&&va.distanceTo(e)<4?ma.lerp(Ma.copy(e).sub(va).divideScalar(r),.3):ma.set(0,0,0),va.copy(e),ho=n);const s=[...o].filter(h=>sn.has(h)),i=s.join(),l=i!==Lt;if(l&&Lt&&!Lt.split(",").every(h=>s.includes(h))&&(Be=[],za++),ka||e.y>Dr)return;(fo!==a||n-Ht>2e3)&&n-Ht>300&&(fo=a,Or(t,n)),Nr();const c=Ma.copy(ma).multiplyScalar(Sa+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=e.x+c.x,d=e.z+c.z,m=e.y+Math.max(0,c.y)+uo,v=Be[0];!l&&!Qe.length&&v&&Math.hypot(v.x-f,v.z-d)<.35*Uo&&v.top>=e.y+Math.max(0,c.y)&&v.top<e.y+3*uo||(ka=!0,ln=n,xe.postMessage({epoch:Va,turn:za,x:f,top:m,z:d,things:Qe,standing:l?s:void 0},Qe.map(({boxes:h})=>h.buffer)),Lt=i,Qe=[])}const Hr=({x:e,top:t,z:a},o)=>Math.hypot(o.x-e,o.z-a)<=Uo&&o.y<=t;function Vr(e,t,a){var r,s;const o=Ma.setFromMatrixPosition(t.matrixWorld),n=xe&&$r&&!((r=e.absent)!=null&&r.call(e))&&Be.find(i=>Hr(i,o));if(!n||o.y<tt(o.x,o.z))return a();for(const i of n.meshes){const l=Ae.get(i);!i.visible||!l||!cn(l,i)||((s=e.knows)==null?void 0:s.call(e,i))===!1||(i.visible=!1,ha.push(i))}le.table=n.hidden,le.camera=t;try{return a()}finally{for(le.table=null;ha.length;)ha.pop().visible=!0}}const vo=new WeakSet;let mo=-1/0;async function Zr(e,t,a=4e3){var n;const o=performance.now()+a;for(let r;(r=performance.now())<o&&e.info.programs.includes(t);){if(vo.has(t))return!0;r-mo>6&&t.isReady()&&(mo=r,t.getUniforms()&&vo.add(t)),(n=e.adopt)==null||n.call(e),await new Promise(requestAnimationFrame)}return!1}async function vt(e,t,a,o){const n=e.getRenderTarget();e.setRenderTarget(o);try{for(const r of t)e.compile(r,a)}finally{e.setRenderTarget(n)}await Promise.all(t.map(({material:r})=>Zr(e,e.properties.get(r).currentProgram)))}class Xr extends _n{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const Mt=new Xr;let Vt=0;function kt(){Vt++}const pi=()=>Vt;Mt.addEventListener("childadded",kt);Mt.addEventListener("childremoved",kt);const Yr=24;function Kr(){return pe.value?18:34}const ie=new X;function Qr(e,t,a,o,n){const r=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*l;ie.subVectors(e.position,t);const u=Math.abs(ie.x*r[0]+ie.y*r[1]+ie.z*r[2]),f=Math.abs(ie.x*r[4]+ie.y*r[5]+ie.z*r[6]),d=Math.abs(ie.x*r[8]+ie.y*r[9]+ie.z*r[10]),m=(e.position.y-150)/c-d;return Math.max(a*(u/i+d),o*(f/l+d))<2*(n-2)*m}function Jr(){}function es({child:e}){e.updateMatrixWorld(!0),kt()}function gi(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=Jr,e.addEventListener("childadded",es),e.addEventListener("childremoved",kt)}let w;function yo(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?Me:Bt,e.blendDstAlpha=t?Bt:Me}const po=new Ea;function un(){const e=new Qt(1,1,{depthTexture:new So(1,1,Un),minFilter:ne,magFilter:ne}),t=new Ao;t.setAttribute("position",new Lo([-1,-1,0,3,-1,0,-1,3,0],3));const a=new ja(t,new Jt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Wt},border:{value:0},cubic:{value:!1},toOld:{value:new H},toNew:{value:new H},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Nn,alphaToCoverage:!0,blending:To,blendSrc:Me,blendDst:Bt,blendSrcAlpha:Bt,blendDstAlpha:Me}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new H,view:new H,stamp:-1/0,lens:new On,eye:new X,orientation:new Fo,previous:new H,current:new H,remaining:0}}async function wi(e,t,a,o){w||(w=un(),t.add(w.copy)),o!==null&&await vt(e,[w.copy],a,w.target),o!==void 0&&await vt(e,[w.copy],a,o)}function xi(e){w!=null&&w.borrowed&&w.full===e&&(w.version=-1)}function go(e,t,a,o,n){const{copy:r,target:s}=w,{uniforms:i}=r.material;try{e.setRenderTarget(o||s);const l=e.getClearAlpha();e.getClearColor(po),e.setClearColor(0,0);try{Vr(e,a,()=>e.render(Mt,a))}finally{e.setClearColor(po,l)}o&&!n&&(e.setRenderTarget(s),i.image.value=o.texture,i.depths.value=o.depthTexture,r.visible=!0,yo(r.material,!0),e.render(r,t))}catch(l){throw w.version=-1,l}finally{e.setRenderTarget(o),r.visible=!1,yo(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function bi(e,t,a,o,n=null,r=!1,s=490,{width:i,height:l,part:c,renew:u}=e.domElement){var T;w||(w=un(),t.add(w.copy));const{copy:f,target:d,projection:m,view:v}=w,h=f.material.uniforms,y=!!n&&r,M=n?r?Kr():0:pe.value?0:Yr,A=i+2*M,C=l+2*M,g=n?i:A,S=n?l:C,p=w.full===n&&w.day===pe.value&&w.sky===De()&&w.version===Vt&&w.border===M&&d.width===g&&d.height===S&&m.equals(a.projectionMatrix)&&o>=w.stamp,k=p&&v.equals(a.matrixWorldInverse),b=M?w.lens:a;if(M&&!k){b.copy(a,!1);const R=b.projectionMatrix.elements;R[0]*=i/A,R[5]*=l/C,R[8]*=i/A,R[9]*=l/C,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),w.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const z=r&&a.position.y>=500&&!((T=a.view)!=null&&T.enabled)&&(!!n||!pe.value),x=z&&p&&!k&&w.remaining>0&&o-w.stamp<37&&Math.abs(w.orientation.dot(a.quaternion))>.99999999&&w.eye.distanceTo(a.position)*l*a.projectionMatrix.elements[5]<(n?2*(M-2):40)*(a.position.y-150)&&Qr(a,w.eye,i,l,M);h.fresh.value=!x,h.border.value=M,h.cubic.value=y&&pe.value,x?(w.remaining--,h.toOld.value.multiplyMatrices(w.previous,w.current.invert()),h.toNew.value.copy(h.toOld.value).invert()):k&&c&&n&&!M&&o-w.stamp<s?(u(c,a,w.lens,[n,d],i,l,()=>go(e,a,w.lens,n,!1)),e.setRenderTarget(n)):(!k||o-w.stamp>=s)&&(w.borrowed=y,w.border=M,d.setSize(g,S),h.inverseSize.value.set(1/A,1/C),w.remaining=z?2:0,w.eye.copy(a.position),w.orientation.copy(a.quaternion),w.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),w.full=n,w.day=pe.value,w.sky=De(),w.stamp=o,w.version=Vt,m.copy(a.projectionMatrix),v.copy(a.matrixWorldInverse),go(e,a,b,n,y)),y&&(e.setRenderTarget(d),h.image.value=n.texture,h.depths.value=n.depthTexture,f.material.uniformsNeedUpdate=!0),Mt.visible=!1,f.visible=!0;try{return e.render(t,a),y?d:n}finally{Mt.visible=!0,f.visible=!1}}const Mi=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),zi=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,fn=19,ki=e=>e===fn?1.42:2.11,dn=3,hn={value:[0,1,0]},ra=new Co(1,1);ra.deleteAttribute("uv");ra.deleteAttribute("normal");const vn=new Jt({uniforms:{season:Fn,crownRay:hn},depthTest:!1,depthWrite:!1,transparent:!0,side:Ba,blending:To,blendSrc:Me,blendDst:Me,blendSrcAlpha:Me,blendDstAlpha:Me,vertexShader:`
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
gl_Position=center.y<-50.||genus==${fn}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function ts(){const e=new Ro(ra,vn,1);return e.setColorAt(0,new Ea),e.frustumCulled=!1,e}function Si(e){const t=new Ro(ra,vn,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(dn),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const ae=65;let N=It[0],Zt=2048,Ie=512;const Y=new Po(-1,1,-1,1,1,600);Y.layers.set(1);Y.up.set(0,0,-1);const Fe=Y.clone();Fe.layers.set(dn);const Za=new Io({side:Ba});Za.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const st=e=>new Qt(Zt,Zt,{format:ea,type:qo,minFilter:ne,magFilter:ne,depthBuffer:!1,...e}),mn=new Ao;mn.setAttribute("position",new Lo([-1,-1,0,3,-1,0,-1,3,0],3));const as="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function sa(e,t){const a=new ja(mn,new Jt({vertexShader:as,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const zt=new Dt(new Uint16Array(ae*ae),ae,ae,ea,qo);zt.minFilter=zt.magFilter=ne;const I={city:{value:null},shade:{value:null},ground:{value:zt},leap:{value:new X},level:{value:0},base:{value:0},metre:{value:1/N},ray:{value:ee.sunRay.value},power:{value:new X},air:{value:new X}},Xa=sa(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:I.shade,leap:I.leap}),Ya=sa(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(ae-1)/ae}+${.5/ae},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${Cn}.,floorY+1.2);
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
}`,I),yn=e=>sa(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:I.shade,metre:I.metre}),Ka=yn("min"),Qa=yn("max"),ke=new Gn,Ja=sa(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:I.shade}),pn=ts();let F,gn,wn,La=!0,xn=0,B=0,U=0,O,Xt=-1,Ge,ct;function bn(){La=!0,xn=performance.now()}function Mn(e){qa()&&(Zt=1024,Ie=256);const t=()=>new Qt(Ie*Et,Ie*qt/Et,{depthBuffer:!1,minFilter:ne,magFilter:ne});F={city:st({depthBuffer:!0,minFilter:eo,magFilter:eo}),shades:[st(),st()],houses:st(),shown:st({format:Eo}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Je.cityFrame.value.w=0,B=U=0,Xt=-1,qe=void 0,bn()}),gn=vt(e,[Xa,Ka,Qa],ke,F.shades[0]).then(()=>vt(e,[Ya],ke,F.glow[0])).then(()=>vt(e,[Ja,pn],ke,F.shown)).then(()=>{wn=!0})}function Ai(e){return F||Mn(e),{linked:gn,camera:ke,casters:{material:Za,camera:Y,target:F.city},draws:[[Xa,F.houses],[Ka,F.houses],[Qa,F.houses],[Ya,F.glow[0]],[Ja,F.shown],[pn,F.shown]]}}let ve,Q,qe;const ya=(e,t)=>e.every((a,o)=>a===t[o]);function Li(e,t=2500){return Q==null||Q(),ve=e,new Promise(a=>{const o=setTimeout(()=>Q==null?void 0:Q(),t);Q=()=>{clearTimeout(o),ve=Q=void 0,a()}})}const os=()=>qe&&ee.dayMix.value===1&&ya(qe.ray,ee.sunRay.value)&&ya(qe.sun,ee.sunLight.value)&&ya(qe.air,ee.skyLight.value),et=4;function ns(e,t=N){const a=e%et,o=Math.floor(e/et),n=t/et,r=a*n-t/2,s=t/2-o*n;return{column:a,row:o,left:r,right:r+n,bottom:s,top:s-n}}function rs(e,t){const a=Math.floor(tt(e,t)/5)*5-5;O={x:e-N/2,z:t-N/2,size:N,base:Math.max(-4,Math.min(a,0))};for(let o=0,n=0;o<ae;o++)for(let r=0;r<ae;r++,n++)zt.image.data[n]=Hn.toHalfFloat(tt(O.x+r*N/(ae-1),O.z+o*N/(ae-1)));zt.needsUpdate=!0,Y.position.set(e,400,t),Y.lookAt(e,0,t),Y.updateMatrixWorld(),I.metre.value=1/N}function ss(e,t,a){const{column:o,row:n,left:r,right:s,bottom:i,top:l}=ns(a),c=Zt/et;Object.assign(Y,{left:r,right:s,bottom:i,top:l}),Y.updateProjectionMatrix();const{overrideMaterial:u,background:f}=t,d=e.getClearColor(new Ea),m=e.getClearAlpha();t.overrideMaterial=Za,t.background=null,e.setClearColor(0,1),F.city.viewport.set(o*c,n*c,c,c),F.city.scissor.copy(F.city.viewport),F.city.scissorTest=!0,e.setRenderTarget(F.city);try{e.render(t,Y)}finally{e.setClearColor(d,m),Object.assign(t,{overrideMaterial:u,background:f})}}function is(e){for(const[t,a,o]of[[Ka,F.city,F.shades[0]],[Qa,F.shades[0],F.houses]]){const n=I.shade.value;I.shade.value=a.texture,e.setRenderTarget(o),e.render(t,ke),I.shade.value=n}}function ls(){Xt=ve?-1:De(),qe=ve;const e=ve??{ray:ee.sunRay.value,sun:ee.sunLight.value,air:ee.skyLight.value};I.ray.value=[...e.ray],I.city.value=F.houses.texture,I.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),I.air.value.set(...e.air).multiplyScalar(.34),I.base.value=O.base}function cs(e){const[t,a,o]=I.ray.value,n=Math.max(.001,Math.hypot(t,o)),r=Math.max(.02,a)/n,s=O.size/It[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let l=U?I.shade.value:F.houses.texture;const[c,u]=F.shades;for(const f=Math.min(i,U+2);U<f;U++){const d=U,m=i-1-d&1?c:u,v=s*2**d;I.shade.value=l,I.leap.value.set(t/n*v/O.size,o/n*v/O.size,v*r),e.setRenderTarget(m),e.render(Xa,ke),l=m.texture}return I.shade.value=l,U<i?!1:(U=0,!0)}function us(e,t){const{autoClear:a}=e,{background:o}=t,{size:n}=O;Object.assign(Fe,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Fe.position.copy(Y.position),Fe.quaternion.copy(Y.quaternion),Fe.updateMatrixWorld(),Fe.updateProjectionMatrix(),hn.value=I.ray.value,e.setRenderTarget(F.shown),e.render(Ja,ke),e.autoClear=!1,t.background=null;try{e.render(t,Fe)}finally{e.autoClear=a,t.background=o}}function Ta(e){const t=[900,2e3];let a=It.indexOf(N);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return It[a]}function wo(e,t,a){const o=e-t,n=Math.abs(o)<1.5*a?.75*o:0;return Math.round((e+n)/a*4)*a/4}let Fa=!1;function Ti(e,t,a,o,n,r,s){s?{x:a,z:o,range:n}=s:Fa&&Math.max(Math.abs(a-Ge),Math.abs(o-ct))>N/8&&(B=U=0),Fa=!!s,B&&Ta(n)!==N&&(B=U=0);for(let i=0;i<3;i++)if(ds(e,t,a,o,n,r),!B||!Je.cityFrame.value.w||Je.cityFrame.value.w===1/N)return}function fs(e,t,a){const o=a/2/L,n=e/L,r=t/L;return co(n-o,r-o)&&co(n+o,r+o)}function ds(e,t,a,o,n,r){if(!ee.dayMix.value&&!ve||!B&&!fs(a,o,Ta(n))||(F||Mn(e),!wn)||Fa&&B===2+qt)return;const s=e.getRenderTarget();if(!B){const i=Ta(n),l=i/16,c=Ge===void 0||i!==N||Math.max(Math.abs(a-Ge),Math.abs(o-ct))>l,u=performance.now()-xn>(O?400:0);if(r&&O&&i===N)return;if(La&&u||c)c&&(Ge=wo(a,Ge,l),ct=wo(o,ct,l),N=i),La=!1,B=1;else if(ve?qe!==ve:Xt!==De()){if(!ve&&os())return void(Xt=De());B=2}else return void(Q==null?void 0:Q())}if(B===1)U||rs(Ge,ct),ss(e,t,U),++U===et*et&&(U=0,is(e),B=2);else if(B===2)U||ls(),cs(e)&&(B=3);else{const i=B-3,l=F.glow[1];I.level.value=i;const c=i%Et,u=Math.floor(i/Et);l.viewport.set(c*Ie,u*Ie,Ie,Ie),e.setRenderTarget(l);const f=e.autoClear;e.autoClear=!1,e.render(Ya,ke),e.autoClear=f,++B===3+qt&&(B=0,F.glow.reverse(),Je.cityGlow.value=l.texture,us(e,t),Je.cityShade.value=F.shown.texture,Je.cityFrame.value.set(O.x,O.z,O.base,1/O.size),kt())}e.setRenderTarget(s)}const hs=3,vs=3,We=hs*vs,Yt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(We*4)},castBody:{value:new Float32Array(We*4)},castRoof:{value:new Float32Array(We*4)}},ms=`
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
}`;function Fi(){Yt.castCount.value=0,Yt.castTop.value=-1e4}const xo=3.27;function Ci({x:e,z:t,yaw:a,level:o,slope:n,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:f,castRoof:d}=Yt,m=s.length/2,v=Math.tan(n),h=s.rail;c.value=Math.max(c.value,o+xo+m*Math.abs(v));const y=h?[-m,h.front.pivot,h.rear.pivot,m]:[-m,m];for(let M=1;M<y.length&&l.value<We;M++){const A=(y[M-1]+y[M])/2,C=(y[M]-y[M-1])/2,g=Kn(h,A),S=g&&(r==null?void 0:r[g.lane])||0,p=(g==null?void 0:g.pivot)??0,k=Math.sin(S)*(A-p),b=Math.cos(S)*(A-p)+p,z=Math.cos(a),x=Math.sin(a),T=4*l.value++;u.value.set([e+z*k+x*b,t-x*k+z*b,Math.cos(a+S),Math.sin(a+S)],T),f.value.set([s.width/2,C,o-b*v,v],T),d.value.set([xo,Math.hypot(s.width/2,C),i,0],T)}}const P=new Po(-1,1,1,-1,.5,2400),Ca=new X,zn=new Fo;P.layers.set(1);let bo;function ys(){if(bo===De())return;bo=De();const[e,t,a]=ee.sunRay.value;Ca.set(e,Math.max(t,.05),a).normalize(),P.position.copy(Ca),P.lookAt(0,0,0),zn.copy(P.quaternion).invert(),Se=!0}const kn=new Io({side:Ba,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ce={sunScroll:{value:new Wt},sunDepth:{value:null},sunMatrix:{value:new H},sunParams:{value:new X(0,0,0)},sunSoft:{value:new Wt},...Yt},Ri=`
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
${ms}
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
`;function ps(e,t,a,o,n){const r=e>0?8-e:0,s=t>0?8-t:0;e&&Mo(r,0,Math.abs(e),8,a,o,n),t&&Mo(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),a,o,n)}function Mo(e,t,a,o,n,r,s){for(let i=t;i<t+o;){const l=i+r&7,c=Math.min(8-l,t+o-i);for(let u=e;u<e+a;){const f=u+n&7,d=Math.min(8-f,e+a-u);s(u,i,f,l,d,c),u+=d}i+=c}}let Tt,Ft,zo,Ra=850,Sn=!1;function An(){const e=qa()?1024:2048,t=new So(e,e,Vn);return t.wrapS=t.wrapT=wa,t.compareFunction=Zn,t.magFilter=t.minFilter=ne,new Qt(e,e,{format:ea,depthTexture:t})}const Pi=()=>({material:kn,camera:P,target:_??An()});let _,Se=!0,Pa,Ia,Re;const be=new X;function Ii(e=!1){e||bn(),Se=!0}function qi(e,t,a,o,n,r=!1){const s=Ce.sunParams.value,i=Rn(),l=pe.value&&ee.sunLight.value[0]>0;if(s.z=l?1-jo.smoothstep(n,i?850:1900,i?1550:3e3):0,!s.z)return;ys();const c=Sn&&n<Ra;if(r&&_&&Re&&!c&&!Se)return;_||(_=An(),_.width===1024&&(Ra=1300),s.x=1/_.width,e.domElement.addEventListener("webglcontextrestored",()=>{Se=!0}));const u=n<86||Re===160&&n<116,f=n>440||Re===1024&&n>=300,d=!i&&_.width>=2048&&n>(Re===2048?620:760),m=u?160:d?2048:f?1024:448,v=m/8;be.set(a,18,o).applyQuaternion(zn);const h=Math.round(be.x/v)*v,y=Math.round(be.y/v)*v;!Se&&!c&&Pa===h&&Ia===y&&Re===m||gs(e,t,h,y,m,n)}function gs(e,t,a,o,n,r){const s=Ce.sunParams.value,i=n/8,l=(a-Pa)/i,c=(o-Ia)/i,u=!Se&&n===Re&&n>=1024&&Math.abs(a-Tt)<=n&&Math.abs(o-Ft)<=n&&r>=Ra&&Math.abs(be.z-zo)<400&&Math.abs(l)+Math.abs(c)===1;u||(Tt=a,Ft=o,zo=be.z,P.far=n>1024?6400:2400,be.set(a,o,be.z).applyQuaternion(P.quaternion),P.position.copy(be).addScaledVector(Ca,P.far/2),P.updateMatrixWorld());const f=(a-Tt)/i&7,d=(o-Ft)/i&7,m=a-Tt-n/2,v=o-Ft-n/2,h=_.width/8;function y(S,p,k,b){P.left=m+S*i,P.bottom=v+p*i,P.right=P.left+k*i,P.top=P.bottom+b*i,P.updateProjectionMatrix()}function M(S,p,k,b,z,x){y(S,p,z,x),_.viewport.set(k*h,b*h,z*h,x*h),_.scissor.copy(_.viewport),_.scissorTest=u,e.setRenderTarget(_),e.render(t,P)}Se=!1;const A=e.getRenderTarget(),C=t.overrideMaterial,g=t.background;try{t.background=null,t.overrideMaterial=kn,u?ps(l,c,f,d,M):M(0,0,0,0,8,8),y(0,0,8,8),Ce.sunScroll.value.set(f/8,d/8),s.y=n/_.width*1.35,n>448||Pn("soft")?Ce.sunSoft.value.set(0,0):Ce.sunSoft.value.set(.42/n,16/(P.far-P.near)),Ce.sunMatrix.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Sn=u,Pa=a,Ia=o,Re=n,Ce.sunDepth.value=_.depthTexture}catch(S){throw Se=!0,S}finally{e.setRenderTarget(A),t.overrideMaterial=C,t.background=g}}const Ln={value:new Bo},St=[.905,-.426,5.2];let G=St,J=St,K=St[2],pa;function Tn(){Ln.value.set(J[0],J[1],(.003+.00512*K)/.0296,Math.sqrt(K/St[2]))}Tn();function Ei({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){G=St;return}const a=e*Math.PI/180;G=[...Number.isFinite(e)&&t>0?[-Math.sin(a),Math.cos(a)]:J.slice(0,2),Math.min(18,Math.max(0,t))]}function ws(e){const t=pa===void 0?1/0:Math.min(.1,Math.max(0,e-pa));if(pa=e,J===G&&K===G[2])return!1;const a=J[0]*G[0]+J[1]*G[1]<.985,o=a?0:G[2];return K+=Math.min(Math.abs(o-K),1.6*t)*Math.sign(o-K),t===1/0&&(K=G[2]),(!a||!K||t===1/0)&&(a?J=G:K===G[2]&&(G=J=[J[0],J[1],K])),Tn(),J===G&&K===G[2]}const xs=`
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
vec3 shade=mix(vec3(1.02,.99,.96),vec3(1.30,1.20,1.05),weatherAir.x);
vec3 grade=relight(city)*mix(mix(shade,vec3(1.32,1.235,1.10),lit),vec3(1.),selfLit);


grade*=1.+(1.-smoothstep(.05,.45,sunRay.y))*(.20+.60*smoothstep(-.02,.045,sunRay.y)*(1.-lit)*(1.-selfLit));


grade*=1.+smoothstep(.2,.7,taken)*(1.-weatherAir.x)*vec3(.26,.14,0.);
return grade*vec3(1.02,1.,.968);
}
${In}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,ga=4,He={seaIce:Bn,seaWind:Ln,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:ga},()=>new Bo)},bends:{value:new Float32Array(ga)},speeds:{value:new Float32Array(ga)},boatCount:{value:0}};function ji(e,t,a){ws(Wn.value)&&Dn();let o=0;for(const n of e){if(n.mode!=="ferry"||Math.hypot(t-n.x,a-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(He.ferries.value[o].set(n.x,n.z,-Math.sin(r),Math.cos(r)),He.bends.value[o]=n.bend||0,He.speeds.value[o]=jo.smoothstep(n.speed||0,.35,5.6),++o===He.ferries.value.length)break}He.boatCount.value=o}const bs=`
uniform vec3 skyFire;
${qn}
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
color=skyFire*sun*vec3(.635,.62,.60)+above*(.88+.38*weatherAir.x)*(cloud.g+.26*cloud.b)+back*cloud.b;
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
`;async function Ms(){try{return await Zo(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Bi(e){const t=new Dt(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=wa,t.generateMipmaps=!0,t.anisotropy=qa()?1:2,t.magFilter=ne,t.minFilter=Xn,t.needsUpdate=!0,He.waveField.value=t,Ms().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let o=8125;for(let s=0;s<a.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,a[s]=o>>>24;const n=new Dt(a,256,256,ea);n.wrapS=n.wrapT=wa,n.generateMipmaps=!0,n.magFilter=ne,n.minFilter=Yn,n.needsUpdate=!0;const r=new ja(new Co(2,2),new Jt({depthWrite:!1,uniforms:{daylight:pe,grain:{value:n},...jn},vertexShader:`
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
      ${xs}
      ${bs}
      ${En}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,r.userData.first=!0,e.add(r),n}const Ct=192,Kt=new Dt(new Uint8Array(Ct*Ct*4),Ct,Ct,Eo);Kt.minFilter=Kt.magFilter=ne;Kt.needsUpdate=!0;const Wi={lampField:{value:Kt},lampCorner:{value:new Wt(1e6,1e6)}},Di={points:null,count:0},$i={walls:new Map,doors:new Map,stale:!1},_i=`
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
`;function zs({crop:e,yaw:t,pitchX:a,pitchZ:o,canopies:n,groups:r,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:d}=e,m=u*d,v=f*d,h=ot(l,c);if(ot(l+m,c+v)!==h)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||ot(i.x,i.z)!==h||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const y=[],M=Math.cos(t),A=Math.sin(t);for(const[p,k,b,z="south"]of r){const x=b.split("/");if(z!=="north"&&z!=="south")throw Error("Invalid stall facing");x.forEach((T,R)=>{for(let E=0;E<T.length;E++){const se=T[E];if(se===" ")continue;const ue=n[se];if(!ue||!["produce","textiles"].includes(ue.goods))throw Error("Unknown stall design "+se);const Le=(E-(T.length-1)*.5)*a,_e=(R-(x.length-1)*.5)*o,Ue=l+p*d+Le*M+_e*A,Ne=c+k*d+_e*M-Le*A;if(!(Ue>=l&&Ue<l+m&&Ne>=c&&Ne<c+v))throw Error("Stall outside market crop");const W=R===0&&(x.length>1||z==="north")?-1:1;y.push({x:Ue,z:Ne,canopy:ue,yaw:t,front:W,heading:t+(W<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const p of s){const[k,b,z,x]=p;if(p.length!==6||!p.every(Number.isFinite)||k===z&&b===x)throw Error("Invalid market lane");if(ot(k,b)!==h||ot(z,x)!==h)throw Error("Market lane outside tile")}function C(p,k,b,z,x){const T=x+Math.abs(b),R=x+Math.abs(z);if(p+T<=l||k+R<=c||p-T>=l+m||k-R>=c+v)return!1;const E=x*(Math.abs(b)+Math.abs(z));for(const se of y){const ue=se.x-p,Le=se.z-k;if(Math.abs(ue)<T&&Math.abs(Le)<R&&(!E||Math.abs(ue*z-Le*b)<E))return!0}return!1}function g(p,k,b=1.92){return C(p,k,0,0,b)}function S({x:p,z:k,dx:b,dz:z,offset:x,length:T}){const R=b*T/2,E=z*T/2;return C(p+z*x+R,k-b*x+E,R,E,2.4)}return{tile:h,frame:{x:l,z:c,width:m,depth:v},apron:i,yaw:t,stalls:y,lanes:s,obstructed:g,crossesStalls:S}}const ks={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Ui=zs(ks);export{pi as $,di as A,cr as B,lr as C,ir as D,sr as E,ur as F,ui as G,ai as H,Br as I,Ws as J,Rt as K,Ko as L,Xs as M,Ks as N,Is as O,Ys as P,Ds as Q,Ar as R,Vs as S,Zs as T,Qs as U,Js as V,ks as W,fi as X,io as Y,Yt as Z,ms as _,Li as a,qi as a$,Di as a0,$i as a1,Xo as a2,ei as a3,Rs as a4,Mt as a5,Ps as a6,Ei as a7,He as a8,Ua as a9,Mr as aA,ri as aB,Os as aC,hi as aD,Qo as aE,gr as aF,le as aG,$ as aH,vi as aI,ci as aJ,Mi as aK,fn as aL,Si as aM,ce as aN,re as aO,Gs as aP,li as aQ,zr as aR,ki as aS,kt as aT,co as aU,si as aV,gi as aW,qs as aX,Bi as aY,jr as aZ,yi as a_,Es as aa,Hs as ab,$o as ac,yt as ad,ii as ae,$s as af,_s as ag,Us as ah,Oe as ai,bi as aj,Kr as ak,xi as al,Vr as am,wi as an,Fs as ao,ga as ap,Fi as aq,Ci as ar,Cs as as,dr as at,D as au,js as av,Bs as aw,Yo as ax,ze as ay,Ns as az,xs as b,Ti as b0,ji as b1,mi as b2,Ai as c,Ri as d,Ce as e,_i as f,ot as g,tt as h,Da as i,Ha as j,Ui as k,Wi as l,aa as m,ti as n,bs as o,Zr as p,zi as q,Ln as r,Pi as s,L as t,vt as u,qr as v,Zo as w,oi as x,ni as y,Ii as z};
