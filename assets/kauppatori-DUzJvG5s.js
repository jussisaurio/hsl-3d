import{b as ge,H as De,h as In,c as ee,P as qt,n as Wa,g as Je,Q as qn,R as jt,T as Et,V as jn,W as En,X as Wn,k as Bn,Y as Dn,i as $n,Z as _n,w as Un,L as Nn}from"./three-fG_WfEpr.js";import{a as To,M as O,cE as Wt,g as X,C as Ba,cp as On,b as Jt,K as ne,ai as Fo,am as Gn,aa as Co,an as Ro,ac as Da,a8 as ea,z as ze,Z as Bt,aT as Po,aN as Hn,a9 as Dt,cz as Io,au as Vn,b0 as qo,D as $a,cm as jo,ap as Eo,cF as Wo,az as $t,bc as ta,H as Bo,cC as Zn,cP as Xn,ax as Do,T as oo,cf as $o,aF as Yn,I as ba,a0 as Kn,V as _o,L as Qn,cQ as Jn}from"./core-BPiLL4g0.js";import $e from"/hsl-3d/assets/data-29b2a1faba85ec468e446858.js";import{h as er}from"./coach-BDmE-_2G.js";const tr=14,ar=9327,or=4742,nr=1216,rr=16,sr=2,ir={west:-4,east:4,north:-3,south:4},lr={west:-23,east:17,north:-22,south:10},_a={zoom:tr,originX:ar,originZ:or,tileSize:nr,terrainStep:rr,roofStep:sr,bundledBounds:ir,bounds:lr},{zoom:yt,originX:re,originZ:ce,tileSize:L,terrainStep:E,roofStep:qs}=_a,Uo=Object.freeze(_a.bundledBounds),js=L/2,D=Object.freeze(_a.bounds),Oe=Object.freeze([D.west*L,D.east*L,D.north*L,D.south*L]),pt=2**yt,aa=pt/2,cr=e=>(e/360*pt+aa-re)*L,ur=e=>(aa*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-ce)*L,fr=e=>Math.atan(Math.sinh(Math.PI*(1-(ce+e/L)/aa)))*180/Math.PI,dr=e=>(e/L+re-aa)*360/pt;function Es(e,t){return[cr(t),ur(e)]}function Ws(e,t){return[fr(t),dr(e)]}function oa(e,t){return re+e+"-"+(ce+t)}function nt(e,t){return oa(Math.floor(e/L),Math.floor(t/L))}const Bs=oa(0,0);function hr(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const a=Number(t[1]),o=Number(t[2]);if(a>=pt||o>=pt)throw new RangeError("Tile outside grid "+e);return[a-re,o-ce]}const No="/detail-index.pack";function vr(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function mr(e,t,a=No){let o;return function(){return o??(o=t(a).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(e,s)}).catch(r=>{throw o=void 0,r}))}}var Lo;const ft=((Lo=$e)==null?void 0:Lo[No])&&mr($e,Ua);function Ds(){ft==null||ft().catch(()=>{})}function Oo(e){return!$e||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+($e[e]??e.slice(1))}let Go=!0;queueMicrotask(()=>{Go=!1});async function Ua(e,t){var n,r;Go&&await Promise.resolve(),ft&&!$e[e]&&vr(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await ft(),(r=t==null?void 0:t.signal)==null||r.throwIfAborted());const a=Oo(e),o=await globalThis.fetch(a,t);return!$e||!o.ok||a===e||!a.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}const yr=4,Ho=2,pr=6,gr=1.125,ot=45,Vo=Float32Array.from({length:ot+1},(e,t)=>pr*gr**t),wr=Int32Array.from({length:ot},(e,t)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Vo[t+1])))),Ma=new Int32Array(ot+1);for(let e=0;e<ot;e++)Ma[e+1]=Ma[e]+wr[e];Ma[ot];Vo[ot];const Zo="https://tiles.openfreemap.org/planet/20261122_124456_pt",$s={type:"vector",tiles:[Zo+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:yt};function xr(){const{west:e,east:t,north:a,south:o}=Uo,n=[];for(let r=e;r<t;r++)for(let s=a;s<o;s++)n.push(oa(r,s));return n}function _s(e,t){const{west:a,east:o,north:n,south:r}=Uo;return e>=a&&e<o&&t>=n&&t<r}function Us(e,t){return`${Zo}/${yt}/${re+e}/${ce+t}.pbf`}const lt=96,la=lt;function br(e,t=5,a,o){const n=a?a.length:e.length/t,r=o??new Float32Array(Math.ceil(n/la)*6);for(let s=0,i=0;s<n;s+=la){let l=1/0,c=1/0,u=1/0,f=-1/0,d=-1/0,m=-1/0;for(let v=s,h=Math.min(s+la,n);v<h;v++){const y=(a?a[v]:v)*t;l=Math.min(l,e[y]),f=Math.max(f,e[y]),c=Math.min(c,e[y+1]),d=Math.max(d,e[y+1]),u=Math.min(u,e[y+2]),m=Math.max(m,e[y+2])}r[i++]=l-.1,r[i++]=c-.1,r[i++]=u-.1,r[i++]=f+.1,r[i++]=d+.1,r[i++]=m+.1}return r}const gt=new To,Ve=gt.planes.slice(),ca=new O,ua=new O,no=new O,ro=new O;let so=!1;const le={table:null,camera:null};let _t=null,Xo=0;const Na=(e,t)=>!(_t&&_t[Xo+t/6])&&Oa(e,t);function Yo(e,t){if(!(so&&ca.equals(e.projectionMatrix)&&ua.equals(e.matrixWorldInverse)&&no.equals(t))){ca.copy(e.projectionMatrix),ua.copy(e.matrixWorldInverse),no.copy(t),ro.multiplyMatrices(ca,ua),gt.setFromProjectionMatrix(ro.multiply(t));for(const a of gt.planes)a.xCorner=a.normal.x>0?3:0,a.yCorner=a.normal.y>0?4:1,a.zCorner=a.normal.z>0?5:2;so=!0}}let dt=6;function Oa(e,t){for(let a=0;a<dt;a++){const o=Ve[a],n=o.normal;if(n.x*e[t+o.xCorner]+n.y*e[t+o.yCorner]+n.z*e[t+o.zCorner]+o.constant<0)return a&&(Ve[a]=Ve[0],Ve[0]=o),!1}return!0}const na=16,me=na*6;function io(e,t){const a=t??new Float32Array(Math.floor(e.length/me)*6);for(let o=0,n=0;n<a.length;o+=me,n+=6)for(let r=0;r<3;r++){let s=e[o+r],i=e[o+r+3];for(let l=o+r+6;l<o+me;l+=6)s=Math.min(s,e[l]),i=Math.max(i,e[l+3]);a[n+r]=s,a[n+r+3]=i}return a}function za(e,t,a,o){for(;a<o;)if(a%me===0&&a+me<=o&&!Oa(t,a/na))a+=me;else{if(Na(e,a))break;a+=6}return a}function lo(e,t,a,o){for(;a>o;)if(a%me===0&&a-me>=o&&!Oa(t,a/na-6))a-=me;else{if(Na(e,a-6))break;a-=6}return a}const Ns=(e,t)=>!!le.table&&e.veilAt>=0&&le.table[e.veilAt+t]===1;function Ko(e,t){return _t=le.table&&e.veilAt>=0&&e.veilAt+t.length/6<=le.table.length?le.table:null,Xo=e.veilAt,_t}function Mr(e,t,a){if(!Ko(e,t))return!0;Yo(le.camera,e.matrixWorld),dt=6;for(let o=0;o<6;o++)Ve[o]=gt.planes[o];return za(t,a,0,t.length)<t.length}const co=new X;function zr(e,t,a){const o=new Wt,n=new Wt,r=new O;for(let s=0;s<a.length;s+=3)o.expandByPoint(co.fromArray(a,s));for(let s=a.length*na;s<t.length;s+=3)o.expandByPoint(co.fromArray(t,s));return n.copy(o),e.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(o).applyMatrix4(r)),s.intersectsBox(n)&&(!le.table||Mr(this,t,a))):!1},o}function Os(e,t,a,o=!1){const n=e.geometry,r=io(t);e.clusters={boxes:t,refits:0};const s=!a&&t.length?zr(e,t,r):null,i=288,l=12,c=1+Math.floor(t.length/((o?l:i)+6)),u=c+(o?9:0);let f=new Int32Array(u),d=new Int32Array(u),m,v,h,y,M,A;function C(g,S){for(;y&&M<y.length;){const p=y[M],k=p[1],b=k+p[2];if(k>=S)break;if(k>g&&(f[h]=g*A,d[h++]=k-g),b>=S)return;g=Math.max(g,b),M++}S>g&&(f[h]=g*A,d[h++]=S-g)}return e.onBeforeRender=function(g,S,p,k,b,z){var Ue,Ne;a==null||a(g,S,p),h=0,v=n.drawRange.count;const x=Math.min(v,((Ue=n.index)==null?void 0:Ue.count)??n.attributes.position.count);if(!x)return;Yo(p,this.matrixWorld),dt=0;for(let B=0;B<6;B++){const Te=gt.planes[B],fe=Te.normal;s&&fe.x*(fe.x>0?s.min.x:s.max.x)+fe.y*(fe.y>0?s.min.y:s.max.y)+fe.z*(fe.z>0?s.min.z:s.max.z)+Te.constant>=0||(Ve[dt++]=Te)}y=n.userData.hidden;const T=Ko(this,t)||dt;if(!T&&!(y!=null&&y.length)){n.setDrawRange(0,x);return}const R=T?za(t,r,0,t.length):0;if(R===t.length){n.setDrawRange(0,0);return}const j=T?lo(t,r,t.length,R+6):t.length;let se=R/6*lt;const ue=Math.min(x,j/6*lt);if(M=0,y!=null&&y.length&&c+y.length>f.length){const B=c+Math.max(8,y.length*2);f=new Int32Array(B),d=new Int32Array(B)}m=o&&n.index&&!z&&!(b!=null&&b.wireframe)&&!(b!=null&&b.transparent)&&((Ne=g==null?void 0:g.extensions)==null?void 0:Ne.has("WEBGL_multi_draw"))&&g.extensions.get("WEBGL_multi_draw");const Le=p.userData.riding||p.position.y>=500,_e=m?Le?48:l:i;A=m?n.index.array.BYTES_PER_ELEMENT:1;for(let B=R+_e;B<j-6&&T;B+=_e){if(Na(t,B))continue;const Te=za(t,r,B+6,j),fe=lo(t,r,B,R);B=Te,!(Te-fe<_e)&&(C(se,Math.min(ue,fe/6*lt)),se=Te/6*lt)}C(se,ue),n.setDrawRange(h?f[0]/A:0,h?d[0]:0)},e.onAfterRender=function(g,S,p,k,b,z){try{if(h<2||g.missed)return;if(m){const x=g.getContext(),T=n.index.array.BYTES_PER_ELEMENT===2?x.UNSIGNED_SHORT:x.UNSIGNED_INT;m.multiDrawElementsWEBGL(x.TRIANGLES,d,1,T,f,1,h-1);let R=0;for(let j=1;j<h;j++)R+=d[j];g.info.update(R,x.TRIANGLES,1);return}for(let x=1;x<h;x++)n.setDrawRange(f[x],d[x]),g.renderBufferDirect(p,S,n,b,this,z)}finally{n.setDrawRange(0,v)}},()=>{const g=n.attributes.position;br(g.data.array,g.data.stride,n.index.array,t),io(t,r),e.clusters.refits++}}function uo(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const kr=3e4;async function Qo(e,t,a=[],o){o==null||o.throwIfAborted();const n=e();let r,s;try{return await new Promise((i,l)=>{o&&(s=()=>l(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),n.onmessage=({data:c})=>i(c),uo(n,l),r=setTimeout(()=>l(Error("Worker job timed out")),kr),t instanceof Promise?t.then(c=>{n.onmessage&&!(o!=null&&o.aborted)&&n.postMessage(c,a)}).catch(l):t!==void 0&&n.postMessage(t,a)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,uo(n,null),n.terminate()}}function Sr(e){const t=globalThis.__hslBoot,a=Oo(e),o=t==null?void 0:t.get(a);return o&&t.delete(a),o}async function Ar(e){const t=await Sr(e);if(t)return t;const a=await Ua(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Ga(e,t,a,o=a){if(![e,t,a,o].every(Number.isFinite)||a<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:o,u:n=>(n-e)/a,v:n=>(n-t)/o,x:n=>e+n*a,z:n=>t+n*o})}const Jo=Ga(Oe[0],Oe[2],Oe[1]-Oe[0],Oe[3]-Oe[2]),Gs=Ga(-3600,-7800,12e3),Hs=Ga(-2150,-1800,5200);function Ha(e,t=yt){const a=2**(yt-t);return{size:L*a,scale:a,west:Math.floor((re+e.west/L)/a),north:Math.floor((ce+e.north/L)/a),east:Math.ceil((re+e.x(1)/L)/a),south:Math.ceil((ce+e.z(1)/L)/a)}}function Vs(e){const t=Ha(e),a=[];for(let o=t.north;o<t.south;o++)for(let n=t.west;n<t.east;n++){const r=n-re,s=o-ce;a.push({key:oa(r,s),u:e.u(r*L),v:e.v(s*L),width:L/e.width,height:L/e.height})}return a}const Ut=11,Zs=1024,je=Ha(Jo,Ut),Xs=je.size,ke=je.scale,Ys={west:(je.west*ke-re)*L,east:(je.east*ke-re)*L,north:(je.north*ke-ce)*L},Lr=Ha(Jo,Ut-1);function Ks(e,t,a){const o=e===Ut?je:e===Ut-1?Lr:null;return!!o&&t>=o.west&&t<o.east&&a>=o.north&&a<o.south}function en(){const{west:e,north:t,east:a,south:o}=je,n=[];for(let r=e;r<a;r++)for(let s=t;s<o;s++){const i=r*ke-re,l=s*ke-ce;n.push({key:r+"-"+s,dx:i,dz:l})}return n}const Tr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...Tr,path:2,rail:3,transit:2});const Pt=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Qs=30,Js=7.5,ei=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),ti="Street strips",ai=6,tn=65536,Fr=1e3;new Set(Object.values(Pt));const oi=e=>Math.floor(e/tn),ni=e=>e%tn/Fr;Pt.railway+"",Pt.terminal+"",Pt.kerb+"";const $=L/E,rt=$+1;function ri(e,t,a,o=new Float32Array(rt*rt)){for(let n=0;n<rt;n++)for(let r=0;r<rt;r++)o[n*rt+r]=a(e*L+E*r,t*L+E*n);return o}function fo(e,t,a,o,n){return e+(t-e)*o+(a-e)*n}function si(e,t,a){const o=Math.floor(t/E)*E,n=Math.floor(a/E)*E,r=(t-o)/E,s=(a-n)/E,i=e(o+E,n),l=e(o,n+E);return r+s<=1?fo(e(o,n),i,l,r,s):fo(e(o+E,n+E),l,i,1-r,1-s)}const te=(D.east-D.west)*$+1,wt=(D.south-D.north)*$+1;function fa(e){const t=new Int8Array(e),a=new Int16Array(wt*te);let o=0;for(let r=0;r<wt;r++){let s=0,i=0;for(let l=r*te;l<(r+1)*te;l++){const c=r?a[l-te]:0;let u=t[o++];u===-128&&(u=t[o++]&255|t[o++]<<8),s=a[l]=s+c-i+u,i=c}}if(o!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of en())n.set(r+","+s,on(a,r,s));return{heights:a,regions:n}}const an=$*ke/4;function on(e,t,a,o){const n=an+1,r=new Float32Array(n*n);if(!e&&!o)return r.fill(-2);const s=(t-D.west)*$,i=(a-D.north)*$,l=new Int16Array(n+1);l.fill(32767);for(let c=-1;c<n;c++){const u=i+c*4,f=Math.max(u,0),d=Math.min(wt-1,u+4);let m=32767;for(let v=-1;v<n;v++){const h=s+v*4,y=Math.max(h,0),M=Math.min(te-1,h+4);let A=32767;for(let g=f;g<=d;g++){if(o){for(let p=y;p<=M;p++)A=Math.min(A,Va(o,p,g));continue}const S=g*te+M;for(let p=g*te+y;p<=S;p++)A=Math.min(A,e[p])}const C=Math.min(l[v+1],A);l[v+1]=A,v>=0&&c>=0&&(r[c*n+v]=Math.min(C,m)*.1-2),m=C}}return r}const Cr=Math.ceil(te/8);function Va(e,t,a){const o=(a>>3)*Cr+(t>>3),n=e.address[o];if(!n)return e.base[o];const r=(a&7)*8+(t&7);return n>0?e.base[o]+e.bytes[(n-1)*64+r]:e.full[(-n-1)*64+r]}const Ze=4,Z=Ze*$+4,q=Z*2+1;(-D.north*$-Z)*te+-D.west*$-Z;const ct=2,Pe=(Ze-ct)*$,Xe=q-Pe,Rr=[[Pe,Pe,Xe,Xe]],Pr=[[0,0,q,Pe],[0,Pe,Pe,Xe],[Xe,Pe,q,Xe],[0,Xe,q,q]];function nn(e,t,a=new Int16Array(q*q)){const o=new Int8Array(e);let n=0;for(const[r,s,i,l]of t)for(let c=s;c<l;c++){let u=0,f=0;for(let d=c*q+r,m=c*q+i;d<m;d++){const v=c>s?a[d-q]:0;let h=o[n++];h===-128&&(h=o[n++]&255|o[n++]<<8),u=a[d]=h+u+v-f,f=v}}if(n!==o.length)throw Error("Invalid centre grid");return a}function Ir(e){const t=new Map,a=an+1,o=new Float32Array(a*a).fill(-2);for(const{dx:n,dz:r}of en()){if(n>=Ze||n+ke<=-Ze||r>=Ze||r+ke<=-Ze){t.set(n+","+r,o);continue}const s=o.slice();t.set(n+","+r,s);for(let i=0;i<a;i++){const l=r*$+i*4;if(!(Math.abs(l)>Z-4))for(let c=0;c<a;c++){const u=n*$+c*4;if(Math.abs(u)>Z-4)continue;let f=32767;for(let d=-4;d<=4;d++){const m=(Z+l+d)*q+Z+u;for(let v=m-4;v<=m+4;v++)f=Math.min(f,e[v])}s[i*a+c]=f*.1-2}}}return t}const xt=8,we=new Map,Nt=(e,t)=>(e+32768)*65536+t+32768;let rn=0;const ii=()=>rn;function li(e,t){const a=[],o=new Map;for(const s of e)if(s!=null&&s.treads)for(let i=0;i<s.treads.length;i+=2)for(let l=s.treads[i];l<s.treads[i+1];l+=3){const[c,u,f]=[0,1,2].map(z=>{const x=3*s.index[l+z];return s.xyz.subarray(x,x+3)});if([c,u,f].every(([z,x,T])=>x<Math.max(0,t(z,T))))continue;const d=u[0]-c[0],m=u[2]-c[2],v=f[0]-c[0],h=f[2]-c[2],y=Math.abs(d*h-m*v),M=u[1]-c[1],A=f[1]-c[1],C=Math.hypot(M*h-m*A,y,d*A-M*v);if(y<1e-4||y<.5*C)continue;const g=a.length/9;a.push(...c,...u,...f);const[S,p,k,b]=[Math.min(c[0],u[0],f[0]),Math.max(c[0],u[0],f[0]),Math.min(c[2],u[2],f[2]),Math.max(c[2],u[2],f[2])].map(z=>Math.floor(z/xt));for(let z=S;z<=p;z++)for(let x=k;x<=b;x++){const T=o.get(Nt(z,x));T?T.push(g):o.set(Nt(z,x),[g])}}const n=Float64Array.from(o.keys()),r=new Uint32Array(n.length+1);return[...o.values()].forEach((s,i)=>{r[i+1]=r[i]+s.length}),{xyz:Float32Array.from(a),keys:n,starts:r,list:Uint32Array.from([...o.values()].flat())}}const da=new Map;function ci(e,t){var o;const a=da.get(e);if(a)for(const n of a.keys){const r=(o=we.get(n))==null?void 0:o.filter(s=>s.floor!==a);r!=null&&r.length?we.set(n,r):we.delete(n)}da.delete(e),t&&(da.set(e,t),t.keys.forEach((n,r)=>{const s={floor:t,from:t.starts[r],to:t.starts[r+1]},i=we.get(n);i?i.push(s):we.set(n,[s])})),rn++}const qr=(e,t)=>we.has(Nt(Math.floor(e/xt),Math.floor(t/xt)));function sn(e,t,a){const o=we.size&&we.get(Nt(Math.floor(e/xt),Math.floor(t/xt)));if(!o)return a;let n=a;for(const{floor:{xyz:r,list:s},from:i,to:l}of o)for(let c=i;c<l;c++){const u=9*s[c],f=r[u],d=r[u+2],m=r[u+3]-f,v=r[u+5]-d,h=r[u+6]-f,y=r[u+8]-d,M=e-f,A=t-d,C=m*y-v*h,g=(M*y-A*h)/C,S=(m*A-v*M)/C;if(g<-1e-6||S<-1e-6||g+S>1.000001)continue;const p=r[u+1]+g*(r[u+4]-r[u+1])+S*(r[u+7]-r[u+1]);p>n&&(n=p)}return n}let Ye;async function jr(e){if(typeof Worker>"u")return fa(e);try{return await Qo(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?fa(e):fa(await Za())}}let oe,ye,Er,Ee=te,ht=wt,bt=-D.west*$,ra=-D.north*$;async function Za(e="/terrain.bin"){return Ar(e)}let V=!1,Mt=!1,It,ha,Lt=0;async function Ot(e){const t=await Za(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(oe=nn(t,Rr),V=Mt=!0):({heights:oe,blocks:ye,regions:Ye}=await jr(t),V=Mt=!1),Ee=V?q:te,ht=V?q:wt,bt=V?Z:-D.west*$,ra=V?Z:-D.north*$}async function ln(){const e=await Za("/surround.bin");nn(e,Pr,oe),Ye=void 0,Mt=!1,performance.mark("hsl-surround")}async function Wr(){await Dr(),Mt&&(It??(It=ln().catch(async()=>{try{await Ot()}finally{It=void 0}})),await It)}function ho(e,t,a=!1){return Mt?(!It&&performance.now()>=Lt&&Wr().catch(()=>{Lt=performance.now()+5e3}),e>=-ct&&e<ct&&t>=-ct&&t<ct):!V||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!ha&&performance.now()>=Lt&&(ha=Ot().catch(o=>{ha=null,Lt=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function ui(){return V}async function Br(){var e,t;if((e=$e)!=null&&e["/centre.bin"])try{await Ot("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await ln();return}catch(a){console.warn("Loading full terrain",a)}return Ot()}function Dr(){return Er??(Er=Br().catch(e=>{console.warn("Terrain unavailable",e)}))}function de(e,t){return(ye?Va(ye,e,t):oe[t*Ee+e])*.1}function at(e,t){if(!oe&&!ye)return 0;const a=e/E,o=t/E,n=Math.floor(a),r=Math.floor(o),s=a-n,i=o-r,l=n+bt,c=r+ra;if(V&&(l<0||c<0||l>=Ee||c>=ht))return 0;const u=Math.max(0,Math.min(Ee-1,l)),f=Math.max(0,Math.min(ht-1,c));if(s===0&&i===0)return de(u,f);const d=l<0||l>=Ee-1?u:u+1,m=c<0||c>=ht-1?f:f+1,v=de(d,f),h=de(u,m);if(s+i<=1){const M=de(u,f);return M+(v-M)*s+(h-M)*i}const y=de(d,m);return y+(h-y)*(1-s)+(v-y)*(1-i)}let he;const fi=e=>{he=e};function Xa(e,t,a,o,n,r){if(a===void 0&&r===void 0)throw Error("surfaceAt needs a direction or a level");const s=at(e,t),i=sn(e,t,s);if(!he)return i;const l=a===void 0?i:Math.max(i,he(e,t,s,a,o,n));if(r===void 0)return l;const c=Math.max(i,he(e,t,s,NaN,NaN,n));return Math.abs(c-r)<Math.abs(l-r)?c:l}const $r=(e,t)=>Xa(e,t,0,0),di=(e,t)=>Xa(e,t,NaN,NaN),hi=(e,t)=>sn(e,t,at(e,t)),vi=(e,t)=>{var a;return qr(e,t)||!!((a=he==null?void 0:he.near)!=null&&a.call(he,e,t))};function mi(e,t,a){const o=$r(e,t);return a>0?Math.max(o,at(e,t)+a):o+(a||0)}let cn,un;const _r=(e,t,a)=>Xa(e,t,cn,un,4,a);function yi(e,t){return cn=e,un=t,_r}function pi(){if(V)return oe.slice();const e=new Int16Array(q*q);if(!oe&&!ye)return e;for(let t=0;t<q;t++){const a=ra-Z+t;if(ye)for(let o=0;o<q;o++)e[t*q+o]=Va(ye,bt-Z+o,a);else{const o=a*Ee+bt-Z;e.set(oe.subarray(o,o+q),t*q)}}return e}function gi(e,t){return V&&(Ye??(Ye=Ir(oe))),(Ye==null?void 0:Ye.get(e+","+t))??on(V?null:oe,e,t,ye)}function st(e,t,a,o,n,r){return n+r<=1?e+(t-e)*n+(a-e)*r:o+(a-o)*(1-n)+(t-o)*(1-r)}function wi(e,t,a){const o=e/E,n=t/E,r=Math.floor(o),s=Math.floor(n),i=o-r,l=n-s,c=.5/E,u=r+bt,f=s+ra;if(!oe&&!ye||u<0||f<0||u>=Ee-1||f>=ht-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const d=de(u,f),m=de(u+1,f),v=de(u,f+1),h=de(u+1,f+1);return a[0]=st(d,m,v,h,i,l),a[1]=st(d,m,v,h,i+c,l)-st(d,m,v,h,i-c,l),a[2]=st(d,m,v,h,i,l+c)-st(d,m,v,h,i,l-c),!0}const vo=.6,Ur=60,Ke=new Wt,xe=new Wt,ka=new X,pe=new Map,vt=new Set,va=[],et=new Set,ma=new To,Nr=new O;let be,fn,Ya=0,Gt=0,Ht=0,Sa=0,Aa=!1,mo=-1,Vt=-1/0,Tt="",Qe=[],We=[],Or=!0;const ya=new X,pa=new X;let yo=0,La=60,dn=0;async function xi(){const e=await Ua("/solids.bin");if(!e.ok)throw Error("solids.bin "+e.status);const t=await e.arrayBuffer(),a=xr();if(t.byteLength!==a.length*(L/yr)**2)throw Error("solids.bin belongs to other tiles");fn=new Set(a),be=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const o=a.map(n=>{const[r,s]=hr(n);return{key:n,column:r,row:s}});be.postMessage({solids:t,tiles:o},[t]),be.onmessage=({data:n})=>{if(Aa=!1,La+=(performance.now()-dn-La)*.3,!(n.epoch!==Ya||n.turn<Sa)){n.meshes=[];for(const[r,s]of pe)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);We=[n,...We].slice(0,2)}},be.onerror=()=>{be=void 0,We=[]}}const hn=(e,t)=>{var a,o;return e.geometry===t.geometry&&e.count===t.count&&e.version===((a=t.instanceMatrix)==null?void 0:a.version)&&e.refits===((o=t.clusters)==null?void 0:o.refits)&&e.pose.equals(t.matrixWorld)};function Gr(e){if(e.isInstancedMesh)return e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Ke);const{geometry:t}=e;t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Ke);const{position:a}=t.attributes;return!t.isInstancedBufferGeometry&&a&&(t.boundingBox||a.count<4e3)&&(t.boundingBox||t.computeBoundingBox(),xe.copy(t.boundingBox).expandByScalar(1),xe.isEmpty()||Ke.intersect(xe)),Ke}function Hr(e){var i;const{clusters:t,matrixWorld:a}=e,o=t?t.boxes.length/6:0,n=new Float32Array((o+1)*6);if(Gr(e).applyMatrix4(a),Ke.min.toArray(n,0),Ke.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=a.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let l=0;l<o*6;l++)n[l+6]=t.boxes[l]+r[12+l%3];else for(let l=0;l<o;l++)xe.min.fromArray(t.boxes,l*6),xe.max.fromArray(t.boxes,l*6+3),xe.applyMatrix4(a),xe.min.toArray(n,l*6+6),xe.max.toArray(n,l*6+9);const s={first:Gt,size:o+1,geometry:e.geometry,count:e.count,version:(i=e.instanceMatrix)==null?void 0:i.version,refits:t==null?void 0:t.refits,pose:new O().copy(a),seen:Vt};return Gt+=o+1,pe.set(e,s),et.add(e),Qe.push({first:s.first,boxes:n}),o+1}function Vr(){let e=0;for(const t of vt)if(vt.delete(t),pe.has(t)||(e+=Hr(t)),e>3e3)break}function Ta(e,t){pe.delete(e),Ht+=t.size,et.delete(e),e.veilAt=-1}function Zr(e,t){Vt=t,e.traverse(a=>{if(!a.isMesh||!a.frustumCulled||!a.geometry)return;const o=pe.get(a);if(o){if(o.seen=t,hn(o,a)||(Ta(a,o),(a.veilMoves=(a.veilMoves??0)+1)>4))return}else if(a.veilMoves>4)return;a.veilAsked=t,vt.add(a)});for(const[a,o]of pe)o.seen!==t&&Ta(a,o);for(const a of vt)a.veilAsked!==t&&vt.delete(a);Ht>2e4&&Ht>Gt/2&&Xr()}function Xr(){for(const[e,t]of pe)Ta(e,t);Ya++,Gt=Ht=0,Qe=[],We=[]}function bi(e,t,a,o,n){if(!be)return;const r=n-yo;r>0&&(r<200&&ya.distanceTo(e)<4?pa.lerp(ka.copy(e).sub(ya).divideScalar(r),.3):pa.set(0,0,0),ya.copy(e),yo=n);const s=[...o].filter(h=>fn.has(h)),i=s.join(),l=i!==Tt;if(l&&Tt&&!Tt.split(",").every(h=>s.includes(h))&&(We=[],Sa++),Aa||e.y>Ur)return;(mo!==a||n-Vt>2e3)&&n-Vt>300&&(mo=a,Zr(t,n)),Vr();const c=ka.copy(pa).multiplyScalar(La+40),u=Math.hypot(c.x,c.z);u>6&&c.multiplyScalar(6/u);const f=e.x+c.x,d=e.z+c.z,m=e.y+Math.max(0,c.y)+vo,v=We[0];!l&&!Qe.length&&v&&Math.hypot(v.x-f,v.z-d)<.35*Ho&&v.top>=e.y+Math.max(0,c.y)&&v.top<e.y+3*vo||(Aa=!0,dn=n,be.postMessage({epoch:Ya,turn:Sa,x:f,top:m,z:d,things:Qe,standing:l?s:void 0},Qe.map(({boxes:h})=>h.buffer)),Tt=i,Qe=[])}const Fa=[];function Yr(e){var t;ma.setFromProjectionMatrix(Nr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);for(const a of et)a.visible&&(((t=a.intersectsFrustum)==null?void 0:t.call(a,ma))??ma.intersectsObject(a))&&Fa.push(a)}const Kr=({x:e,top:t,z:a},o)=>Math.hypot(o.x-e,o.z-a)<=Ho&&o.y<=t;function Qr(e,t,a){var r,s;const o=ka.setFromMatrixPosition(t.matrixWorld),n=be&&Or&&!((r=e.absent)!=null&&r.call(e))&&We.find(i=>Kr(i,o));if(!n||o.y<at(o.x,o.z))return a();for(const i of n.meshes){const l=pe.get(i);!i.visible||!l||et.has(i)||!hn(l,i)||((s=e.knows)==null?void 0:s.call(e,i))===!1||(i.visible=!1,va.push(i))}et.size&&Yr(t),le.table=n.hidden,le.camera=t;try{return a()}finally{for(le.table=null;va.length;)va.pop().visible=!0;for(const i of Fa)et.delete(i)&&(i.veilAt=pe.get(i).first+1);Fa.length=0}}const po=new WeakSet;let go=-1/0;async function Jr(e,t,a=4e3){var n;const o=performance.now()+a;for(let r;(r=performance.now())<o&&e.info.programs.includes(t);){if(po.has(t))return!0;r-go>6&&t.isReady()&&(go=r,t.getUniforms()&&po.add(t)),(n=e.adopt)==null||n.call(e),await new Promise(requestAnimationFrame)}return!1}async function mt(e,t,a,o){const n=e.getRenderTarget();e.setRenderTarget(o);try{for(const r of t)e.compile(r,a)}finally{e.setRenderTarget(n)}await Promise.all(t.map(({material:r})=>Jr(e,e.properties.get(r).currentProgram)))}class es extends On{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const zt=new es;let Zt=0;function St(){Zt++}const Mi=()=>Zt;zt.addEventListener("childadded",St);zt.addEventListener("childremoved",St);const ts=24;function as(){return ge.value?18:34}const ie=new X;function os(e,t,a,o,n){const r=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*l;ie.subVectors(e.position,t);const u=Math.abs(ie.x*r[0]+ie.y*r[1]+ie.z*r[2]),f=Math.abs(ie.x*r[4]+ie.y*r[5]+ie.z*r[6]),d=Math.abs(ie.x*r[8]+ie.y*r[9]+ie.z*r[10]),m=(e.position.y-150)/c-d;return Math.max(a*(u/i+d),o*(f/l+d))<2*(n-2)*m}function ns(){}function rs({child:e}){e.updateMatrixWorld(!0),St()}function zi(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=ns,e.addEventListener("childadded",rs),e.addEventListener("childremoved",St)}let w;function wo(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?ze:Bt,e.blendDstAlpha=t?Bt:ze}const xo=new Ba;function vn(){const e=new Jt(1,1,{depthTexture:new Fo(1,1,Gn),minFilter:ne,magFilter:ne}),t=new Co;t.setAttribute("position",new Ro([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Da(t,new ea({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new Dt},border:{value:0},cubic:{value:!1},toOld:{value:new O},toNew:{value:new O},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:Hn,alphaToCoverage:!0,blending:Po,blendSrc:ze,blendDst:Bt,blendSrcAlpha:Bt,blendDstAlpha:ze}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new O,view:new O,stamp:-1/0,lens:new Vn,eye:new X,orientation:new Io,previous:new O,current:new O,remaining:0}}async function ki(e,t,a,o){w||(w=vn(),t.add(w.copy)),o!==null&&await mt(e,[w.copy],a,w.target),o!==void 0&&await mt(e,[w.copy],a,o)}function Si(e){w!=null&&w.borrowed&&w.full===e&&(w.version=-1)}function bo(e,t,a,o,n){const{copy:r,target:s}=w,{uniforms:i}=r.material;try{e.setRenderTarget(o||s);const l=e.getClearAlpha();e.getClearColor(xo),e.setClearColor(0,0);try{Qr(e,a,()=>e.render(zt,a))}finally{e.setClearColor(xo,l)}o&&!n&&(e.setRenderTarget(s),i.image.value=o.texture,i.depths.value=o.depthTexture,r.visible=!0,wo(r.material,!0),e.render(r,t))}catch(l){throw w.version=-1,l}finally{e.setRenderTarget(o),r.visible=!1,wo(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function Ai(e,t,a,o,n=null,r=!1,s=490,{width:i,height:l,part:c,renew:u}=e.domElement){var T;w||(w=vn(),t.add(w.copy));const{copy:f,target:d,projection:m,view:v}=w,h=f.material.uniforms,y=!!n&&r,M=n?r?as():0:ge.value?0:ts,A=i+2*M,C=l+2*M,g=n?i:A,S=n?l:C,p=w.full===n&&w.day===ge.value&&w.sky===De()&&w.version===Zt&&w.border===M&&d.width===g&&d.height===S&&m.equals(a.projectionMatrix)&&o>=w.stamp,k=p&&v.equals(a.matrixWorldInverse),b=M?w.lens:a;if(M&&!k){b.copy(a,!1);const R=b.projectionMatrix.elements;R[0]*=i/A,R[5]*=l/C,R[8]*=i/A,R[9]*=l/C,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),w.current.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)}const z=r&&a.position.y>=500&&!((T=a.view)!=null&&T.enabled)&&(!!n||!ge.value),x=z&&p&&!k&&w.remaining>0&&o-w.stamp<37&&Math.abs(w.orientation.dot(a.quaternion))>.99999999&&w.eye.distanceTo(a.position)*l*a.projectionMatrix.elements[5]<(n?2*(M-2):40)*(a.position.y-150)&&os(a,w.eye,i,l,M);h.fresh.value=!x,h.border.value=M,h.cubic.value=y&&ge.value,x?(w.remaining--,h.toOld.value.multiplyMatrices(w.previous,w.current.invert()),h.toNew.value.copy(h.toOld.value).invert()):k&&c&&n&&!M&&o-w.stamp<s?(u(c,a,w.lens,[n,d],i,l,()=>bo(e,a,w.lens,n,!1)),e.setRenderTarget(n)):(!k||o-w.stamp>=s)&&(w.borrowed=y,w.border=M,d.setSize(g,S),h.inverseSize.value.set(1/A,1/C),w.remaining=z?2:0,w.eye.copy(a.position),w.orientation.copy(a.quaternion),w.previous.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),w.full=n,w.day=ge.value,w.sky=De(),w.stamp=o,w.version=Zt,m.copy(a.projectionMatrix),v.copy(a.matrixWorldInverse),bo(e,a,b,n,y)),y&&(e.setRenderTarget(d),h.image.value=n.texture,h.depths.value=n.depthTexture,f.material.uniformsNeedUpdate=!0),zt.visible=!1,f.visible=!0;try{return e.render(t,a),y?d:n}finally{zt.visible=!0,f.visible=!1}}const Li=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),Ti=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,mn=19,Fi=e=>e===mn?1.42:2.11,yn=3,pn={value:[0,1,0]},sa=new qo(1,1);sa.deleteAttribute("uv");sa.deleteAttribute("normal");const gn=new ea({uniforms:{season:In,crownRay:pn},depthTest:!1,depthWrite:!1,transparent:!0,side:$a,blending:Po,blendSrc:ze,blendDst:ze,blendSrcAlpha:ze,blendDstAlpha:ze,vertexShader:`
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
}`});function ss(){const e=new jo(sa,gn,1);return e.setColorAt(0,new Ba),e.frustumCulled=!1,e}function Ci(e){const t=new jo(sa,gn,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(yn),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const ae=65;let N=qt[0],Xt=2048,Ie=512;const Y=new Eo(-1,1,-1,1,1,600);Y.layers.set(1);Y.up.set(0,0,-1);const Fe=Y.clone();Fe.layers.set(yn);const Ka=new Wo({side:$a});Ka.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const it=e=>new Jt(Xt,Xt,{format:ta,type:Bo,minFilter:ne,magFilter:ne,depthBuffer:!1,...e}),wn=new Co;wn.setAttribute("position",new Ro([-1,-1,0,3,-1,0,-1,3,0],3));const is="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function ia(e,t){const a=new Da(wn,new ea({vertexShader:is,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const kt=new $t(new Uint16Array(ae*ae),ae,ae,ta,Bo);kt.minFilter=kt.magFilter=ne;const I={city:{value:null},shade:{value:null},ground:{value:kt},leap:{value:new X},level:{value:0},base:{value:0},metre:{value:1/N},ray:{value:ee.sunRay.value},power:{value:new X},air:{value:new X}},Qa=ia(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:I.shade,leap:I.leap}),Ja=ia(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(ae-1)/ae}+${.5/ae},0.).r;}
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
}`,I),xn=e=>ia(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:I.shade,metre:I.metre}),eo=xn("min"),to=xn("max"),Se=new Zn,ao=ia(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:I.shade}),bn=ss();let F,Mn,zn,Ca=!0,kn=0,W=0,U=0,G,Yt=-1,Ge,ut;function Sn(){Ca=!0,kn=performance.now()}function An(e){Wa()&&(Xt=1024,Ie=256);const t=()=>new Jt(Ie*Et,Ie*jt/Et,{depthBuffer:!1,minFilter:ne,magFilter:ne});F={city:it({depthBuffer:!0,minFilter:oo,magFilter:oo}),shades:[it(),it()],houses:it(),shown:it({format:Do}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Je.cityFrame.value.w=0,W=U=0,Yt=-1,qe=void 0,Sn()}),Mn=mt(e,[Qa,eo,to],Se,F.shades[0]).then(()=>mt(e,[Ja],Se,F.glow[0])).then(()=>mt(e,[ao,bn],Se,F.shown)).then(()=>{zn=!0})}function Ri(e){return F||An(e),{linked:Mn,camera:Se,casters:{material:Ka,camera:Y,target:F.city},draws:[[Qa,F.houses],[eo,F.houses],[to,F.houses],[Ja,F.glow[0]],[ao,F.shown],[bn,F.shown]]}}let ve,Q,qe;const ga=(e,t)=>e.every((a,o)=>a===t[o]);function Pi(e,t=2500){return Q==null||Q(),ve=e,new Promise(a=>{const o=setTimeout(()=>Q==null?void 0:Q(),t);Q=()=>{clearTimeout(o),ve=Q=void 0,a()}})}const ls=()=>qe&&ee.dayMix.value===1&&ga(qe.ray,ee.sunRay.value)&&ga(qe.sun,ee.sunLight.value)&&ga(qe.air,ee.skyLight.value),tt=4;function cs(e,t=N){const a=e%tt,o=Math.floor(e/tt),n=t/tt,r=a*n-t/2,s=t/2-o*n;return{column:a,row:o,left:r,right:r+n,bottom:s,top:s-n}}function us(e,t){const a=Math.floor(at(e,t)/5)*5-5;G={x:e-N/2,z:t-N/2,size:N,base:Math.max(-4,Math.min(a,0))};for(let o=0,n=0;o<ae;o++)for(let r=0;r<ae;r++,n++)kt.image.data[n]=Xn.toHalfFloat(at(G.x+r*N/(ae-1),G.z+o*N/(ae-1)));kt.needsUpdate=!0,Y.position.set(e,400,t),Y.lookAt(e,0,t),Y.updateMatrixWorld(),I.metre.value=1/N}function fs(e,t,a){const{column:o,row:n,left:r,right:s,bottom:i,top:l}=cs(a),c=Xt/tt;Object.assign(Y,{left:r,right:s,bottom:i,top:l}),Y.updateProjectionMatrix();const{overrideMaterial:u,background:f}=t,d=e.getClearColor(new Ba),m=e.getClearAlpha();t.overrideMaterial=Ka,t.background=null,e.setClearColor(0,1),F.city.viewport.set(o*c,n*c,c,c),F.city.scissor.copy(F.city.viewport),F.city.scissorTest=!0,e.setRenderTarget(F.city);try{e.render(t,Y)}finally{e.setClearColor(d,m),Object.assign(t,{overrideMaterial:u,background:f})}}function ds(e){for(const[t,a,o]of[[eo,F.city,F.shades[0]],[to,F.shades[0],F.houses]]){const n=I.shade.value;I.shade.value=a.texture,e.setRenderTarget(o),e.render(t,Se),I.shade.value=n}}function hs(){Yt=ve?-1:De(),qe=ve;const e=ve??{ray:ee.sunRay.value,sun:ee.sunLight.value,air:ee.skyLight.value};I.ray.value=[...e.ray],I.city.value=F.houses.texture,I.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),I.air.value.set(...e.air).multiplyScalar(.34),I.base.value=G.base}function vs(e){const[t,a,o]=I.ray.value,n=Math.max(.001,Math.hypot(t,o)),r=Math.max(.02,a)/n,s=G.size/qt[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let l=U?I.shade.value:F.houses.texture;const[c,u]=F.shades;for(const f=Math.min(i,U+2);U<f;U++){const d=U,m=i-1-d&1?c:u,v=s*2**d;I.shade.value=l,I.leap.value.set(t/n*v/G.size,o/n*v/G.size,v*r),e.setRenderTarget(m),e.render(Qa,Se),l=m.texture}return I.shade.value=l,U<i?!1:(U=0,!0)}function ms(e,t){const{autoClear:a}=e,{background:o}=t,{size:n}=G;Object.assign(Fe,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Fe.position.copy(Y.position),Fe.quaternion.copy(Y.quaternion),Fe.updateMatrixWorld(),Fe.updateProjectionMatrix(),pn.value=I.ray.value,e.setRenderTarget(F.shown),e.render(ao,Se),e.autoClear=!1,t.background=null;try{e.render(t,Fe)}finally{e.autoClear=a,t.background=o}}function Ra(e){const t=[900,2e3];let a=qt.indexOf(N);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return qt[a]}function Mo(e,t,a){const o=e-t,n=Math.abs(o)<1.5*a?.75*o:0;return Math.round((e+n)/a*4)*a/4}let Pa=!1;function Ii(e,t,a,o,n,r,s){s?{x:a,z:o,range:n}=s:Pa&&Math.max(Math.abs(a-Ge),Math.abs(o-ut))>N/8&&(W=U=0),Pa=!!s,W&&Ra(n)!==N&&(W=U=0);for(let i=0;i<3;i++)if(ps(e,t,a,o,n,r),!W||!Je.cityFrame.value.w||Je.cityFrame.value.w===1/N)return}function ys(e,t,a){const o=a/2/L,n=e/L,r=t/L;return ho(n-o,r-o)&&ho(n+o,r+o)}function ps(e,t,a,o,n,r){if(!ee.dayMix.value&&!ve||!W&&!ys(a,o,Ra(n))||(F||An(e),!zn)||Pa&&W===2+jt)return;const s=e.getRenderTarget();if(!W){const i=Ra(n),l=i/16,c=Ge===void 0||i!==N||Math.max(Math.abs(a-Ge),Math.abs(o-ut))>l,u=performance.now()-kn>(G?400:0);if(r&&G&&i===N)return;if(Ca&&u||c)c&&(Ge=Mo(a,Ge,l),ut=Mo(o,ut,l),N=i),Ca=!1,W=1;else if(ve?qe!==ve:Yt!==De()){if(!ve&&ls())return void(Yt=De());W=2}else return void(Q==null?void 0:Q())}if(W===1)U||us(Ge,ut),fs(e,t,U),++U===tt*tt&&(U=0,ds(e),W=2);else if(W===2)U||hs(),vs(e)&&(W=3);else{const i=W-3,l=F.glow[1];I.level.value=i;const c=i%Et,u=Math.floor(i/Et);l.viewport.set(c*Ie,u*Ie,Ie,Ie),e.setRenderTarget(l);const f=e.autoClear;e.autoClear=!1,e.render(Ja,Se),e.autoClear=f,++W===3+jt&&(W=0,F.glow.reverse(),Je.cityGlow.value=l.texture,ms(e,t),Je.cityShade.value=F.shown.texture,Je.cityFrame.value.set(G.x,G.z,G.base,1/G.size),St())}e.setRenderTarget(s)}const gs=3,ws=3,Be=gs*ws,Kt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Be*4)},castBody:{value:new Float32Array(Be*4)},castRoof:{value:new Float32Array(Be*4)}},xs=`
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
}`;function qi(){Kt.castCount.value=0,Kt.castTop.value=-1e4}const zo=3.27;function ji({x:e,z:t,yaw:a,level:o,slope:n,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:u,castBody:f,castRoof:d}=Kt,m=s.length/2,v=Math.tan(n),h=s.rail;c.value=Math.max(c.value,o+zo+m*Math.abs(v));const y=h?[-m,h.front.pivot,h.rear.pivot,m]:[-m,m];for(let M=1;M<y.length&&l.value<Be;M++){const A=(y[M-1]+y[M])/2,C=(y[M]-y[M-1])/2,g=er(h,A),S=g&&(r==null?void 0:r[g.lane])||0,p=(g==null?void 0:g.pivot)??0,k=Math.sin(S)*(A-p),b=Math.cos(S)*(A-p)+p,z=Math.cos(a),x=Math.sin(a),T=4*l.value++;u.value.set([e+z*k+x*b,t-x*k+z*b,Math.cos(a+S),Math.sin(a+S)],T),f.value.set([s.width/2,C,o-b*v,v],T),d.value.set([zo,Math.hypot(s.width/2,C),i,0],T)}}const P=new Eo(-1,1,1,-1,.5,2400),Ia=new X,Ln=new Io;P.layers.set(1);let ko;function bs(){if(ko===De())return;ko=De();const[e,t,a]=ee.sunRay.value;Ia.set(e,Math.max(t,.05),a).normalize(),P.position.copy(Ia),P.lookAt(0,0,0),Ln.copy(P.quaternion).invert(),Ae=!0}const Tn=new Wo({side:$a,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Ce={sunScroll:{value:new Dt},sunDepth:{value:null},sunMatrix:{value:new O},sunParams:{value:new X(0,0,0)},sunSoft:{value:new Dt},...Kt},Ei=`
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
`;function Ms(e,t,a,o,n){const r=e>0?8-e:0,s=t>0?8-t:0;e&&So(r,0,Math.abs(e),8,a,o,n),t&&So(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),a,o,n)}function So(e,t,a,o,n,r,s){for(let i=t;i<t+o;){const l=i+r&7,c=Math.min(8-l,t+o-i);for(let u=e;u<e+a;){const f=u+n&7,d=Math.min(8-f,e+a-u);s(u,i,f,l,d,c),u+=d}i+=c}}let Ft,Ct,Ao,qa=850,Fn=!1;function Cn(){const e=Wa()?1024:2048,t=new Fo(e,e,Yn);return t.wrapS=t.wrapT=ba,t.compareFunction=Kn,t.magFilter=t.minFilter=ne,new Jt(e,e,{format:ta,depthTexture:t})}const Wi=()=>({material:Tn,camera:P,target:_??Cn()});let _,Ae=!0,ja,Ea,Re;const Me=new X;function Bi(e=!1){e||Sn(),Ae=!0}function Di(e,t,a,o,n,r=!1){const s=Ce.sunParams.value,i=jn(),l=ge.value&&ee.sunLight.value[0]>0;if(s.z=l?1-$o.smoothstep(n,i?850:1900,i?1550:3e3):0,!s.z)return;bs();const c=Fn&&n<qa;if(r&&_&&Re&&!c&&!Ae)return;_||(_=Cn(),_.width===1024&&(qa=1300),s.x=1/_.width,e.domElement.addEventListener("webglcontextrestored",()=>{Ae=!0}));const u=n<86||Re===160&&n<116,f=n>440||Re===1024&&n>=300,d=!i&&_.width>=2048&&n>(Re===2048?620:760),m=u?160:d?2048:f?1024:448,v=m/8;Me.set(a,18,o).applyQuaternion(Ln);const h=Math.round(Me.x/v)*v,y=Math.round(Me.y/v)*v;!Ae&&!c&&ja===h&&Ea===y&&Re===m||zs(e,t,h,y,m,n)}function zs(e,t,a,o,n,r){const s=Ce.sunParams.value,i=n/8,l=(a-ja)/i,c=(o-Ea)/i,u=!Ae&&n===Re&&n>=1024&&Math.abs(a-Ft)<=n&&Math.abs(o-Ct)<=n&&r>=qa&&Math.abs(Me.z-Ao)<400&&Math.abs(l)+Math.abs(c)===1;u||(Ft=a,Ct=o,Ao=Me.z,P.far=n>1024?6400:2400,Me.set(a,o,Me.z).applyQuaternion(P.quaternion),P.position.copy(Me).addScaledVector(Ia,P.far/2),P.updateMatrixWorld());const f=(a-Ft)/i&7,d=(o-Ct)/i&7,m=a-Ft-n/2,v=o-Ct-n/2,h=_.width/8;function y(S,p,k,b){P.left=m+S*i,P.bottom=v+p*i,P.right=P.left+k*i,P.top=P.bottom+b*i,P.updateProjectionMatrix()}function M(S,p,k,b,z,x){y(S,p,z,x),_.viewport.set(k*h,b*h,z*h,x*h),_.scissor.copy(_.viewport),_.scissorTest=u,e.setRenderTarget(_),e.render(t,P)}Ae=!1;const A=e.getRenderTarget(),C=t.overrideMaterial,g=t.background;try{t.background=null,t.overrideMaterial=Tn,u?Ms(l,c,f,d,M):M(0,0,0,0,8,8),y(0,0,8,8),Ce.sunScroll.value.set(f/8,d/8),s.y=n/_.width*1.35,n>448||En("soft")?Ce.sunSoft.value.set(0,0):Ce.sunSoft.value.set(.42/n,16/(P.far-P.near)),Ce.sunMatrix.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Fn=u,ja=a,Ea=o,Re=n,Ce.sunDepth.value=_.depthTexture}catch(S){throw Ae=!0,S}finally{e.setRenderTarget(A),t.overrideMaterial=C,t.background=g}}const Rn={value:new _o},At=[.905,-.426,5.2];let H=At,J=At,K=At[2],wa;function Pn(){Rn.value.set(J[0],J[1],(.003+.00512*K)/.0296,Math.sqrt(K/At[2]))}Pn();function $i({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){H=At;return}const a=e*Math.PI/180;H=[...Number.isFinite(e)&&t>0?[-Math.sin(a),Math.cos(a)]:J.slice(0,2),Math.min(18,Math.max(0,t))]}function ks(e){const t=wa===void 0?1/0:Math.min(.1,Math.max(0,e-wa));if(wa=e,J===H&&K===H[2])return!1;const a=J[0]*H[0]+J[1]*H[1]<.985,o=a?0:H[2];return K+=Math.min(Math.abs(o-K),1.6*t)*Math.sign(o-K),t===1/0&&(K=H[2]),(!a||!K||t===1/0)&&(a?J=H:K===H[2]&&(H=J=[J[0],J[1],K])),Pn(),J===H&&K===H[2]}const Ss=`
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
`,xa=4,He={seaIce:_n,seaWind:Rn,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:xa},()=>new _o)},bends:{value:new Float32Array(xa)},speeds:{value:new Float32Array(xa)},boatCount:{value:0}};function _i(e,t,a){ks(Un.value)&&Nn();let o=0;for(const n of e){if(n.mode!=="ferry"||Math.hypot(t-n.x,a-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(He.ferries.value[o].set(n.x,n.z,-Math.sin(r),Math.cos(r)),He.bends.value[o]=n.bend||0,He.speeds.value[o]=$o.smoothstep(n.speed||0,.35,5.6),++o===He.ferries.value.length)break}He.boatCount.value=o}const As=`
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
`;async function Ls(){try{return await Qo(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Ui(e){const t=new $t(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=ba,t.generateMipmaps=!0,t.anisotropy=Wa()?1:2,t.magFilter=ne,t.minFilter=Qn,t.needsUpdate=!0,He.waveField.value=t,Ls().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let o=8125;for(let s=0;s<a.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,a[s]=o>>>24;const n=new $t(a,256,256,ta);n.wrapS=n.wrapT=ba,n.generateMipmaps=!0,n.magFilter=ne,n.minFilter=Jn,n.needsUpdate=!0;const r=new Da(new qo(2,2),new ea({depthWrite:!1,uniforms:{daylight:ge,grain:{value:n},...$n},vertexShader:`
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,r.userData.first=!0,e.add(r),n}const Rt=192,Qt=new $t(new Uint8Array(Rt*Rt*4),Rt,Rt,Do);Qt.minFilter=Qt.magFilter=ne;Qt.needsUpdate=!0;const Ni={lampField:{value:Qt},lampCorner:{value:new Dt(1e6,1e6)}},Oi={points:null,count:0},Gi={walls:new Map,doors:new Map,stale:!1},Hi=`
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
`;function Ts({crop:e,yaw:t,pitchX:a,pitchZ:o,canopies:n,groups:r,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:u,pixelsHigh:f,metresPerPixel:d}=e,m=u*d,v=f*d,h=nt(l,c);if(nt(l+m,c+v)!==h)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||nt(i.x,i.z)!==h||i.patches.some(p=>p.length!==4||!p.every(Number.isFinite)||!(p[2]>0&&p[3]>0)))throw Error("Invalid market apron");const y=[],M=Math.cos(t),A=Math.sin(t);for(const[p,k,b,z="south"]of r){const x=b.split("/");if(z!=="north"&&z!=="south")throw Error("Invalid stall facing");x.forEach((T,R)=>{for(let j=0;j<T.length;j++){const se=T[j];if(se===" ")continue;const ue=n[se];if(!ue||!["produce","textiles"].includes(ue.goods))throw Error("Unknown stall design "+se);const Le=(j-(T.length-1)*.5)*a,_e=(R-(x.length-1)*.5)*o,Ue=l+p*d+Le*M+_e*A,Ne=c+k*d+_e*M-Le*A;if(!(Ue>=l&&Ue<l+m&&Ne>=c&&Ne<c+v))throw Error("Stall outside market crop");const B=R===0&&(x.length>1||z==="north")?-1:1;y.push({x:Ue,z:Ne,canopy:ue,yaw:t,front:B,heading:t+(B<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const p of s){const[k,b,z,x]=p;if(p.length!==6||!p.every(Number.isFinite)||k===z&&b===x)throw Error("Invalid market lane");if(nt(k,b)!==h||nt(z,x)!==h)throw Error("Market lane outside tile")}function C(p,k,b,z,x){const T=x+Math.abs(b),R=x+Math.abs(z);if(p+T<=l||k+R<=c||p-T>=l+m||k-R>=c+v)return!1;const j=x*(Math.abs(b)+Math.abs(z));for(const se of y){const ue=se.x-p,Le=se.z-k;if(Math.abs(ue)<T&&Math.abs(Le)<R&&(!j||Math.abs(ue*z-Le*b)<j))return!0}return!1}function g(p,k,b=1.92){return C(p,k,0,0,b)}function S({x:p,z:k,dx:b,dz:z,offset:x,length:T}){const R=b*T/2,j=z*T/2;return C(p+z*x+R,k-b*x+j,R,j,2.4)}return{tile:h,frame:{x:l,z:c,width:m,depth:v},apron:i,yaw:t,stalls:y,lanes:s,obstructed:g,crossesStalls:S}}const Fs={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Vi=Ts(Fs);export{Mi as $,pi as A,dr as B,fr as C,ur as D,cr as E,hr as F,mi as G,ii as H,$r as I,Ns as J,Pt as K,tn as L,ei as M,ai as N,Bs as O,ti as P,Os as Q,Fr as R,Qs as S,Js as T,oi as U,ni as V,Fs as W,yi as X,uo as Y,Kt as Z,xs as _,Pi as a,Di as a$,Oi as a0,Gi as a1,Jo as a2,ri as a3,Es as a4,zt as a5,Ws as a6,$i as a7,He as a8,Ga as a9,Sr as aA,ui as aB,Xs as aC,gi as aD,an as aE,br as aF,le as aG,$ as aH,wi as aI,vi as aJ,Li as aK,mn as aL,Ci as aM,ce as aN,re as aO,Ys as aP,hi as aQ,Ar as aR,Fi as aS,St as aT,ho as aU,fi as aV,zi as aW,Ds as aX,Ui as aY,Dr as aZ,bi as a_,$s as aa,Ks as ab,Oo as ac,pt as ad,di as ae,Gs as af,Hs as ag,Vs as ah,Oe as ai,Ai as aj,as as ak,Si as al,Qr as am,ki as an,qs as ao,xa as ap,qi as aq,ji as ar,js as as,mr as at,D as au,_s as av,Us as aw,en as ax,ke as ay,Zs as az,Ss as b,Ii as b0,_i as b1,xi as b2,Ri as c,Ei as d,Ce as e,Hi as f,nt as g,at as h,Ua as i,Xa as j,Vi as k,Ni as l,oa as m,si as n,As as o,Jr as p,Ti as q,Rn as r,Wi as s,L as t,mt as u,Wr as v,Qo as w,li as x,ci as y,Bi as z};
