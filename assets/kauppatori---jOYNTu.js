import{b as ye,H as Be,h as Mn,s as ee,P as Ct,n as Ca,e as Ke,Q as zn,R as Rt,T as Pt,V as kn,W as Sn,X as Ln,k as An,Y as Tn,i as Fn,Z as Cn,w as Rn,L as Pn}from"./three-DkepTMLo.js";import{a as In,M as H,cE as It,g as X,C as Ra,cp as qn,b as Xt,K as ne,ai as xo,am as jn,aa as bo,an as Mo,ac as Pa,a8 as Yt,z as xe,Z as qt,aT as zo,aN as En,a9 as jt,cy as ko,au as Bn,b0 as So,D as Ia,cm as Lo,ap as Ao,cF as To,az as Et,bc as Kt,H as Fo,cB as Wn,cP as Dn,ax as Co,T as Xa,cf as Ro,aF as $n,I as ma,a0 as _n,V as Po,L as Un,cQ as On}from"./core-DfHF9Fhm.js";import We from"/hsl-3d/assets/data-ca61c1e89ff1656574e4df18.js";import{h as Gn}from"./coach-BDmE-_2G.js";const Nn=14,Hn=9327,Vn=4742,Zn=1216,Xn=16,Yn=2,Kn={west:-4,east:4,north:-3,south:4},Qn={west:-23,east:17,north:-22,south:10},qa={zoom:Nn,originX:Hn,originZ:Vn,tileSize:Zn,terrainStep:Xn,roofStep:Yn,bundledBounds:Kn,bounds:Qn},{zoom:dt,originX:re,originZ:ce,tileSize:k,terrainStep:E,roofStep:bs}=qa,Io=Object.freeze(qa.bundledBounds),Ms=k/2,D=Object.freeze(qa.bounds),Ue=Object.freeze([D.west*k,D.east*k,D.north*k,D.south*k]),ht=2**dt,Qt=ht/2,Jn=e=>(e/360*ht+Qt-re)*k,er=e=>(Qt*(1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)-ce)*k,tr=e=>Math.atan(Math.sinh(Math.PI*(1-(ce+e/k)/Qt)))*180/Math.PI,ar=e=>(e/k+re-Qt)*360/ht;function zs(e,t){return[Jn(t),er(e)]}function ks(e,t){return[tr(t),ar(e)]}function Jt(e,t){return re+e+"-"+(ce+t)}function et(e,t){return Jt(Math.floor(e/k),Math.floor(t/k))}const Ss=Jt(0,0);function or(e){const t=/^(\d+)-(\d+)$/.exec(e);if(!t)throw new RangeError("Invalid tile key "+e);const a=Number(t[1]),o=Number(t[2]);if(a>=ht||o>=ht)throw new RangeError("Tile outside grid "+e);return[a-re,o-ce]}const qo="/detail-index.pack";function nr(e){return typeof e=="string"&&/^\/(city\/openings|ground|traffic)\//.test(e)}function rr(e,t,a=qo){let o;return function(){return o??(o=t(a).then(async r=>{if(!r.ok)throw Error("Detail index HTTP "+r.status);const s=await r.json();Object.assign(e,s)}).catch(r=>{throw o=void 0,r}))}}var wo;const it=((wo=We)==null?void 0:wo[qo])&&rr(We,ja);function Ls(){it==null||it().catch(()=>{})}function jo(e){return!We||typeof e!="string"||!e.startsWith("/")||e.startsWith("//")?e:"/hsl-3d/"+(We[e]??e.slice(1))}let Eo=!0;queueMicrotask(()=>{Eo=!1});async function ja(e,t){var n,r;Eo&&await Promise.resolve(),it&&!We[e]&&nr(e)&&((n=t==null?void 0:t.signal)==null||n.throwIfAborted(),await it(),(r=t==null?void 0:t.signal)==null||r.throwIfAborted());const a=jo(e),o=await globalThis.fetch(a,t);return!We||!o.ok||a===e||!a.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}const sr=4,Bo=2,ir=6,lr=1.125,Je=45,Wo=Float32Array.from({length:Je+1},(e,t)=>ir*lr**t),cr=Int32Array.from({length:Je},(e,t)=>2**Math.max(6,Math.ceil(Math.log2(Math.PI*Wo[t+1])))),ya=new Int32Array(Je+1);for(let e=0;e<Je;e++)ya[e+1]=ya[e]+cr[e];ya[Je];Wo[Je];const Do="https://tiles.openfreemap.org/planet/20261122_124456_pt",As={type:"vector",tiles:[Do+"/{z}/{x}/{y}.pbf"],minzoom:8,maxzoom:dt};function ur(){const{west:e,east:t,north:a,south:o}=Io,n=[];for(let r=e;r<t;r++)for(let s=a;s<o;s++)n.push(Jt(r,s));return n}function Ts(e,t){const{west:a,east:o,north:n,south:r}=Io;return e>=a&&e<o&&t>=n&&t<r}function Fs(e,t){return`${Do}/${dt}/${re+e}/${ce+t}.pbf`}const nt=96,na=nt;function fr(e,t=5,a,o){const n=a?a.length:e.length/t,r=o??new Float32Array(Math.ceil(n/na)*6);for(let s=0,i=0;s<n;s+=na){let l=1/0,c=1/0,f=1/0,h=-1/0,u=-1/0,m=-1/0;for(let v=s,d=Math.min(s+na,n);v<d;v++){const y=(a?a[v]:v)*t;l=Math.min(l,e[y]),h=Math.max(h,e[y]),c=Math.min(c,e[y+1]),u=Math.max(u,e[y+1]),f=Math.min(f,e[y+2]),m=Math.max(m,e[y+2])}r[i++]=l-.1,r[i++]=c-.1,r[i++]=f-.1,r[i++]=h+.1,r[i++]=u+.1,r[i++]=m+.1}return r}const vt=new In,Ne=vt.planes.slice(),ra=new H,sa=new H,Ya=new H,Ka=new H;let Qa=!1;const le={table:null,camera:null};let Bt=null,$o=0;const Ea=(e,t)=>!(Bt&&Bt[$o+t/6])&&Ba(e,t);function _o(e,t){if(!(Qa&&ra.equals(e.projectionMatrix)&&sa.equals(e.matrixWorldInverse)&&Ya.equals(t))){ra.copy(e.projectionMatrix),sa.copy(e.matrixWorldInverse),Ya.copy(t),Ka.multiplyMatrices(ra,sa),vt.setFromProjectionMatrix(Ka.multiply(t));for(const a of vt.planes)a.xCorner=a.normal.x>0?3:0,a.yCorner=a.normal.y>0?4:1,a.zCorner=a.normal.z>0?5:2;Qa=!0}}let lt=6;function Ba(e,t){for(let a=0;a<lt;a++){const o=Ne[a],n=o.normal;if(n.x*e[t+o.xCorner]+n.y*e[t+o.yCorner]+n.z*e[t+o.zCorner]+o.constant<0)return a&&(Ne[a]=Ne[0],Ne[0]=o),!1}return!0}const ea=16,ve=ea*6;function Ja(e,t){const a=t??new Float32Array(Math.floor(e.length/ve)*6);for(let o=0,n=0;n<a.length;o+=ve,n+=6)for(let r=0;r<3;r++){let s=e[o+r],i=e[o+r+3];for(let l=o+r+6;l<o+ve;l+=6)s=Math.min(s,e[l]),i=Math.max(i,e[l+3]);a[n+r]=s,a[n+r+3]=i}return a}function pa(e,t,a,o){for(;a<o;)if(a%ve===0&&a+ve<=o&&!Ba(t,a/ea))a+=ve;else{if(Ea(e,a))break;a+=6}return a}function eo(e,t,a,o){for(;a>o;)if(a%ve===0&&a-ve>=o&&!Ba(t,a/ea-6))a-=ve;else{if(Ea(e,a-6))break;a-=6}return a}const Cs=(e,t)=>!!le.table&&e.veilAt>=0&&le.table[e.veilAt+t]===1;function Uo(e,t){return Bt=le.table&&e.veilAt>=0&&e.veilAt+t.length/6<=le.table.length?le.table:null,$o=e.veilAt,Bt}function dr(e,t,a){if(!Uo(e,t))return!0;_o(le.camera,e.matrixWorld),lt=6;for(let o=0;o<6;o++)Ne[o]=vt.planes[o];return pa(t,a,0,t.length)<t.length}const to=new X;function hr(e,t,a){const o=new It,n=new It,r=new H;for(let s=0;s<a.length;s+=3)o.expandByPoint(to.fromArray(a,s));for(let s=a.length*ea;s<t.length;s+=3)o.expandByPoint(to.fromArray(t,s));return n.copy(o),e.intersectsFrustum=function(s){return s.intersectsObject(this)?(r.equals(this.matrixWorld)||(r.copy(this.matrixWorld),n.copy(o).applyMatrix4(r)),s.intersectsBox(n)&&(!le.table||dr(this,t,a))):!1},o}function Rs(e,t,a,o=!1){const n=e.geometry,r=Ja(t);e.clusters={boxes:t,refits:0};const s=!a&&t.length?hr(e,t,r):null,i=288,l=12,c=1+Math.floor(t.length/((o?l:i)+6)),f=c+(o?9:0);let h=new Int32Array(f),u=new Int32Array(f),m,v,d,y,M,T;function q(x,L){for(;y&&M<y.length;){const g=y[M],z=g[1],w=z+g[2];if(z>=L)break;if(z>x&&(h[d]=x*T,u[d++]=z-x),w>=L)return;x=Math.max(x,w),M++}L>x&&(h[d]=x*T,u[d++]=L-x)}return e.onBeforeRender=function(x,L,g,z,w,A){var $e,_e;a==null||a(x,L,g),d=0,v=n.drawRange.count;const b=Math.min(v,(($e=n.index)==null?void 0:$e.count)??n.attributes.position.count);if(!b)return;_o(g,this.matrixWorld),lt=0;for(let W=0;W<6;W++){const Le=vt.planes[W],fe=Le.normal;s&&fe.x*(fe.x>0?s.min.x:s.max.x)+fe.y*(fe.y>0?s.min.y:s.max.y)+fe.z*(fe.z>0?s.min.z:s.max.z)+Le.constant>=0||(Ne[lt++]=Le)}y=n.userData.hidden;const F=Uo(this,t)||lt;if(!F&&!(y!=null&&y.length)){n.setDrawRange(0,b);return}const C=F?pa(t,r,0,t.length):0;if(C===t.length){n.setDrawRange(0,0);return}const j=F?eo(t,r,t.length,C+6):t.length;let se=C/6*nt;const ue=Math.min(b,j/6*nt);if(M=0,y!=null&&y.length&&c+y.length>h.length){const W=c+Math.max(8,y.length*2);h=new Int32Array(W),u=new Int32Array(W)}m=o&&n.index&&!A&&!(w!=null&&w.wireframe)&&!(w!=null&&w.transparent)&&((_e=x==null?void 0:x.extensions)==null?void 0:_e.has("WEBGL_multi_draw"))&&x.extensions.get("WEBGL_multi_draw");const Se=g.userData.riding||g.position.y>=500,De=m?Se?48:l:i;T=m?n.index.array.BYTES_PER_ELEMENT:1;for(let W=C+De;W<j-6&&F;W+=De){if(Ea(t,W))continue;const Le=pa(t,r,W+6,j),fe=eo(t,r,W,C);W=Le,!(Le-fe<De)&&(q(se,Math.min(ue,fe/6*nt)),se=Le/6*nt)}q(se,ue),n.setDrawRange(d?h[0]/T:0,d?u[0]:0)},e.onAfterRender=function(x,L,g,z,w,A){try{if(d<2||x.missed)return;if(m){const b=x.getContext(),F=n.index.array.BYTES_PER_ELEMENT===2?b.UNSIGNED_SHORT:b.UNSIGNED_INT;m.multiDrawElementsWEBGL(b.TRIANGLES,u,1,F,h,1,d-1);let C=0;for(let j=1;j<d;j++)C+=u[j];x.info.update(C,b.TRIANGLES,1);return}for(let b=1;b<d;b++)n.setDrawRange(h[b],u[b]),x.renderBufferDirect(g,L,n,w,this,A)}finally{n.setDrawRange(0,v)}},()=>{const x=n.attributes.position;fr(x.data.array,x.data.stride,n.index.array,t),Ja(t,r),e.clusters.refits++}}function ao(e,t){e.onerror&&e.removeEventListener("messageerror",e.onerror),e.onerror=t,t&&e.addEventListener("messageerror",t)}const vr=3e4;async function Oo(e,t,a=[],o){o==null||o.throwIfAborted();const n=e();let r,s;try{return await new Promise((i,l)=>{o&&(s=()=>l(o.reason),o.addEventListener("abort",s,{once:!0}),o.throwIfAborted()),n.onmessage=({data:c})=>i(c),ao(n,l),r=setTimeout(()=>l(Error("Worker job timed out")),vr),t instanceof Promise?t.then(c=>{n.onmessage&&!(o!=null&&o.aborted)&&n.postMessage(c,a)}).catch(l):t!==void 0&&n.postMessage(t,a)})}finally{s&&o.removeEventListener("abort",s),clearTimeout(r),n.onmessage=null,ao(n,null),n.terminate()}}function mr(e){const t=globalThis.__hslBoot,a=jo(e),o=t==null?void 0:t.get(a);return o&&t.delete(a),o}async function yr(e){const t=await mr(e);if(t)return t;const a=await ja(e);if(!a.ok)throw Error(e+" HTTP "+a.status);return new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Wa(e,t,a,o=a){if(![e,t,a,o].every(Number.isFinite)||a<=0||o<=0)throw new RangeError("Invalid map bounds");return Object.freeze({west:e,north:t,width:a,height:o,u:n=>(n-e)/a,v:n=>(n-t)/o,x:n=>e+n*a,z:n=>t+n*o})}const Go=Wa(Ue[0],Ue[2],Ue[1]-Ue[0],Ue[3]-Ue[2]),Ps=Wa(-3600,-7800,12e3),Is=Wa(-2150,-1800,5200);function Da(e,t=dt){const a=2**(dt-t);return{size:k*a,scale:a,west:Math.floor((re+e.west/k)/a),north:Math.floor((ce+e.north/k)/a),east:Math.ceil((re+e.x(1)/k)/a),south:Math.ceil((ce+e.z(1)/k)/a)}}function qs(e){const t=Da(e),a=[];for(let o=t.north;o<t.south;o++)for(let n=t.west;n<t.east;n++){const r=n-re,s=o-ce;a.push({key:Jt(r,s),u:e.u(r*k),v:e.v(s*k),width:k/e.width,height:k/e.height})}return a}const Wt=11,js=1024,Ie=Da(Go,Wt),Es=Ie.size,be=Ie.scale,Bs={west:(Ie.west*be-re)*k,east:(Ie.east*be-re)*k,north:(Ie.north*be-ce)*k},pr=Da(Go,Wt-1);function Ws(e,t,a){const o=e===Wt?Ie:e===Wt-1?pr:null;return!!o&&t>=o.west&&t<o.east&&a>=o.north&&a<o.south}function No(){const{west:e,north:t,east:a,south:o}=Ie,n=[];for(let r=e;r<a;r++)for(let s=t;s<o;s++){const i=r*be-re,l=s*be-ce;n.push({key:r+"-"+s,dx:i,dz:l})}return n}const gr=Object.freeze({motorway:14,trunk:13,primary:12,secondary:10,tertiary:9,minor:7,service:4});Object.freeze({...gr,path:2,rail:3,transit:2});const At=Object.freeze({road:0,pavement:1,tram:2,railway:3,zebra:4,line:5,hatch:6,border:7,speed30:8,exposedTram:9,terminal:10,junction:11,tactile:12,kerb:13,garden:14}),Ds=30,$s=7.5,_s=Object.freeze({tram:{halfWidth:.83,gauge:1},railway:{halfWidth:1.55,gauge:1.524}}),Us="Street strips",Os=6,Ho=65536,wr=1e3;new Set(Object.values(At));const Gs=e=>Math.floor(e/Ho),Ns=e=>e%Ho/wr;At.railway+"",At.terminal+"",At.kerb+"";const $=k/E,tt=$+1;function Hs(e,t,a,o=new Float32Array(tt*tt)){for(let n=0;n<tt;n++)for(let r=0;r<tt;r++)o[n*tt+r]=a(e*k+E*r,t*k+E*n);return o}function oo(e,t,a,o,n){return e+(t-e)*o+(a-e)*n}function Vs(e,t,a){const o=Math.floor(t/E)*E,n=Math.floor(a/E)*E,r=(t-o)/E,s=(a-n)/E,i=e(o+E,n),l=e(o,n+E);return r+s<=1?oo(e(o,n),i,l,r,s):oo(e(o+E,n+E),l,i,1-r,1-s)}const te=(D.east-D.west)*$+1,mt=(D.south-D.north)*$+1;function ia(e){const t=new Int8Array(e),a=new Int16Array(mt*te);let o=0;for(let r=0;r<mt;r++){let s=0,i=0;for(let l=r*te;l<(r+1)*te;l++){const c=r?a[l-te]:0;let f=t[o++];f===-128&&(f=t[o++]&255|t[o++]<<8),s=a[l]=s+c-i+f,i=c}}if(o!==t.length)throw Error("Unexpected elevation grid size");const n=new Map;for(const{dx:r,dz:s}of No())n.set(r+","+s,Zo(a,r,s));return{heights:a,regions:n}}const Vo=$*be/4;function Zo(e,t,a,o){const n=Vo+1,r=new Float32Array(n*n);if(!e&&!o)return r.fill(-2);const s=(t-D.west)*$,i=(a-D.north)*$,l=new Int16Array(n+1);l.fill(32767);for(let c=-1;c<n;c++){const f=i+c*4,h=Math.max(f,0),u=Math.min(mt-1,f+4);let m=32767;for(let v=-1;v<n;v++){const d=s+v*4,y=Math.max(d,0),M=Math.min(te-1,d+4);let T=32767;for(let x=h;x<=u;x++){if(o){for(let g=y;g<=M;g++)T=Math.min(T,$a(o,g,x));continue}const L=x*te+M;for(let g=x*te+y;g<=L;g++)T=Math.min(T,e[g])}const q=Math.min(l[v+1],T);l[v+1]=T,v>=0&&c>=0&&(r[c*n+v]=Math.min(q,m)*.1-2),m=q}}return r}const xr=Math.ceil(te/8);function $a(e,t,a){const o=(a>>3)*xr+(t>>3),n=e.address[o];if(!n)return e.base[o];const r=(a&7)*8+(t&7);return n>0?e.base[o]+e.bytes[(n-1)*64+r]:e.full[(-n-1)*64+r]}const He=4,Z=He*$+4,I=Z*2+1;(-D.north*$-Z)*te+-D.west*$-Z;const rt=2,Ce=(He-rt)*$,Ve=I-Ce,br=[[Ce,Ce,Ve,Ve]],Mr=[[0,0,I,Ce],[0,Ce,Ce,Ve],[Ve,Ce,I,Ve],[0,Ve,I,I]];function Xo(e,t,a=new Int16Array(I*I)){const o=new Int8Array(e);let n=0;for(const[r,s,i,l]of t)for(let c=s;c<l;c++){let f=0,h=0;for(let u=c*I+r,m=c*I+i;u<m;u++){const v=c>s?a[u-I]:0;let d=o[n++];d===-128&&(d=o[n++]&255|o[n++]<<8),f=a[u]=d+f+v-h,h=v}}if(n!==o.length)throw Error("Invalid centre grid");return a}function zr(e){const t=new Map,a=Vo+1,o=new Float32Array(a*a).fill(-2);for(const{dx:n,dz:r}of No()){if(n>=He||n+be<=-He||r>=He||r+be<=-He){t.set(n+","+r,o);continue}const s=o.slice();t.set(n+","+r,s);for(let i=0;i<a;i++){const l=r*$+i*4;if(!(Math.abs(l)>Z-4))for(let c=0;c<a;c++){const f=n*$+c*4;if(Math.abs(f)>Z-4)continue;let h=32767;for(let u=-4;u<=4;u++){const m=(Z+l+u)*I+Z+f;for(let v=m-4;v<=m+4;v++)h=Math.min(h,e[v])}s[i*a+c]=h*.1-2}}}return t}let Ze;async function kr(e){if(typeof Worker>"u")return ia(e);try{return await Oo(()=>new Worker(new URL("/hsl-3d/assets/terrain.worker-DVgszL7r.js",import.meta.url),{type:"module"}),e,[e])}catch{return e.byteLength?ia(e):ia(await _a())}}let oe,me,Sr,qe=te,ct=mt,yt=-D.west*$,ta=-D.north*$;async function _a(e="/terrain.bin"){return yr(e)}let V=!1,pt=!1,Tt,la,Mt=0;async function Dt(e){const t=await _a(e);e==="/centre.bin"&&await new Promise(a=>setTimeout(a,0)),e==="/centre.bin"?(oe=Xo(t,br),V=pt=!0):({heights:oe,blocks:me,regions:Ze}=await kr(t),V=pt=!1),qe=V?I:te,ct=V?I:mt,yt=V?Z:-D.west*$,ta=V?Z:-D.north*$}async function Yo(){const e=await _a("/surround.bin");Xo(e,Mr,oe),Ze=void 0,pt=!1,performance.mark("hsl-surround")}async function Lr(){await Tr(),pt&&(Tt??(Tt=Yo().catch(async()=>{try{await Dt()}finally{Tt=void 0}})),await Tt)}function no(e,t,a=!1){return pt?(!Tt&&performance.now()>=Mt&&Lr().catch(()=>{Mt=performance.now()+5e3}),e>=-rt&&e<rt&&t>=-rt&&t<rt):!V||e>=-4&&e<4&&t>=-4&&t<4?!0:(!a&&!la&&performance.now()>=Mt&&(la=Dt().catch(o=>{la=null,Mt=performance.now()+5e3,console.warn("Regional terrain unavailable",o)})),!1)}function Zs(){return V}async function Ar(){var e,t;if((e=We)!=null&&e["/centre.bin"])try{await Dt("/centre.bin"),(t=globalThis.location)!=null&&t.search&&await Yo();return}catch(a){console.warn("Loading full terrain",a)}return Dt()}function Tr(){return Sr??(Sr=Ar().catch(e=>{console.warn("Terrain unavailable",e)}))}function de(e,t){return(me?$a(me,e,t):oe[t*qe+e])*.1}function $t(e,t){if(!oe&&!me)return 0;const a=e/E,o=t/E,n=Math.floor(a),r=Math.floor(o),s=a-n,i=o-r,l=n+yt,c=r+ta;if(V&&(l<0||c<0||l>=qe||c>=ct))return 0;const f=Math.max(0,Math.min(qe-1,l)),h=Math.max(0,Math.min(ct-1,c));if(s===0&&i===0)return de(f,h);const u=l<0||l>=qe-1?f:f+1,m=c<0||c>=ct-1?h:h+1,v=de(u,h),d=de(f,m);if(s+i<=1){const M=de(f,h);return M+(v-M)*s+(d-M)*i}const y=de(u,m);return y+(d-y)*(1-s)+(v-y)*(1-i)}let Ft;const Xs=e=>{Ft=e};function Fr(e,t,a,o,n,r){const s=$t(e,t);if(!Ft)return s;const i=Ft(e,t,s,a,o,n);if(r===void 0)return i;const l=Ft(e,t,s,void 0,void 0,n);return Math.abs(l-r)<Math.abs(i-r)?l:i}let Ko,Qo;const Cr=(e,t,a)=>Fr(e,t,Ko,Qo,4,a);function Ys(e,t){return Ko=e,Qo=t,Cr}function Ks(){if(V)return oe.slice();const e=new Int16Array(I*I);if(!oe&&!me)return e;for(let t=0;t<I;t++){const a=ta-Z+t;if(me)for(let o=0;o<I;o++)e[t*I+o]=$a(me,yt-Z+o,a);else{const o=a*qe+yt-Z;e.set(oe.subarray(o,o+I),t*I)}}return e}function Qs(e,t){return V&&(Ze??(Ze=zr(oe))),(Ze==null?void 0:Ze.get(e+","+t))??Zo(V?null:oe,e,t,me)}function at(e,t,a,o,n,r){return n+r<=1?e+(t-e)*n+(a-e)*r:o+(a-o)*(1-n)+(t-o)*(1-r)}function Js(e,t,a){const o=e/E,n=t/E,r=Math.floor(o),s=Math.floor(n),i=o-r,l=n-s,c=.5/E,f=r+yt,h=s+ta;if(!oe&&!me||f<0||h<0||f>=qe-1||h>=ct-1||i<=c||i>=1-c||l<=c||l>=1-c)return!1;const u=de(f,h),m=de(f+1,h),v=de(f,h+1),d=de(f+1,h+1);return a[0]=at(u,m,v,d,i,l),a[1]=at(u,m,v,d,i+c,l)-at(u,m,v,d,i-c,l),a[2]=at(u,m,v,d,i,l+c)-at(u,m,v,d,i,l-c),!0}const ro=.6,Rr=60,Xe=new It,pe=new It,ga=new X,ke=new Map,ut=new Set,ca=[];let ge,Jo,Ua=0,_t=0,Ut=0,wa=0,xa=!1,so=-1,Ot=-1/0,zt="",Ye=[],je=[],Pr=!0;const ua=new X,fa=new X;let io=0,ba=60,en=0;async function ei(){const e=await ja("/solids.bin");if(!e.ok)throw Error("solids.bin "+e.status);const t=await e.arrayBuffer(),a=ur();if(t.byteLength!==a.length*(k/sr)**2)throw Error("solids.bin belongs to other tiles");Jo=new Set(a),ge=new Worker(new URL("/hsl-3d/assets/behind-houses.worker-YL5c7tGm.js",import.meta.url),{type:"module"});const o=a.map(n=>{const[r,s]=or(n);return{key:n,column:r,row:s}});ge.postMessage({solids:t,tiles:o},[t]),ge.onmessage=({data:n})=>{if(xa=!1,ba+=(performance.now()-en-ba)*.3,!(n.epoch!==Ua||n.turn<wa)){n.meshes=[];for(const[r,s]of ke)s.first<n.hidden.length&&n.hidden[s.first]&&!r.children.length&&n.meshes.push(r);je=[n,...je].slice(0,2)}},ge.onerror=()=>{ge=void 0,je=[]}}const tn=(e,t)=>{var a,o;return e.geometry===t.geometry&&e.count===t.count&&e.version===((a=t.instanceMatrix)==null?void 0:a.version)&&e.refits===((o=t.clusters)==null?void 0:o.refits)&&e.pose.equals(t.matrixWorld)};function Ir(e){if(e.isInstancedMesh)return e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.getBoundingBox(Xe);const{geometry:t}=e;t.boundingSphere||t.computeBoundingSphere(),t.boundingSphere.getBoundingBox(Xe);const{position:a}=t.attributes;return!t.isInstancedBufferGeometry&&a&&(t.boundingBox||a.count<4e3)&&(t.boundingBox||t.computeBoundingBox(),pe.copy(t.boundingBox).expandByScalar(1),pe.isEmpty()||Xe.intersect(pe)),Xe}function qr(e){var i;const{clusters:t,matrixWorld:a}=e,o=t?t.boxes.length/6:0,n=new Float32Array((o+1)*6);if(Ir(e).applyMatrix4(a),Xe.min.toArray(n,0),Xe.max.toArray(n,3),!n.every(Number.isFinite))return 0;const r=a.elements;if(r[0]===1&&r[5]===1&&r[10]===1&&!r[1]&&!r[2]&&!r[4])for(let l=0;l<o*6;l++)n[l+6]=t.boxes[l]+r[12+l%3];else for(let l=0;l<o;l++)pe.min.fromArray(t.boxes,l*6),pe.max.fromArray(t.boxes,l*6+3),pe.applyMatrix4(a),pe.min.toArray(n,l*6+6),pe.max.toArray(n,l*6+9);const s={first:_t,size:o+1,geometry:e.geometry,count:e.count,version:(i=e.instanceMatrix)==null?void 0:i.version,refits:t==null?void 0:t.refits,pose:new H().copy(a),seen:Ot};return _t+=o+1,ke.set(e,s),e.veilAt=s.first+1,Ye.push({first:s.first,boxes:n}),o+1}function jr(){let e=0;for(const t of ut)if(ut.delete(t),ke.has(t)||(e+=qr(t)),e>3e3)break}function Ma(e,t){ke.delete(e),Ut+=t.size,e.veilAt=-1}function Er(e,t){Ot=t,e.traverse(a=>{if(!a.isMesh||!a.frustumCulled||!a.geometry)return;const o=ke.get(a);if(o){if(o.seen=t,tn(o,a)||(Ma(a,o),(a.veilMoves=(a.veilMoves??0)+1)>4))return}else if(a.veilMoves>4)return;a.veilAsked=t,ut.add(a)});for(const[a,o]of ke)o.seen!==t&&Ma(a,o);for(const a of ut)a.veilAsked!==t&&ut.delete(a);Ut>2e4&&Ut>_t/2&&Br()}function Br(){for(const[e,t]of ke)Ma(e,t);Ua++,_t=Ut=0,Ye=[],je=[]}function ti(e,t,a,o,n){if(!ge)return;const r=n-io;r>0&&(r<200&&ua.distanceTo(e)<4?fa.lerp(ga.copy(e).sub(ua).divideScalar(r),.3):fa.set(0,0,0),ua.copy(e),io=n);const s=[...o].filter(d=>Jo.has(d)),i=s.join(),l=i!==zt;if(l&&zt&&!zt.split(",").every(d=>s.includes(d))&&(je=[],wa++),xa||e.y>Rr)return;(so!==a||n-Ot>2e3)&&n-Ot>300&&(so=a,Er(t,n)),jr();const c=ga.copy(fa).multiplyScalar(ba+40),f=Math.hypot(c.x,c.z);f>6&&c.multiplyScalar(6/f);const h=e.x+c.x,u=e.z+c.z,m=e.y+Math.max(0,c.y)+ro,v=je[0];!l&&!Ye.length&&v&&Math.hypot(v.x-h,v.z-u)<.35*Bo&&v.top>=e.y+Math.max(0,c.y)&&v.top<e.y+3*ro||(xa=!0,en=n,ge.postMessage({epoch:Ua,turn:wa,x:h,top:m,z:u,things:Ye,standing:l?s:void 0},Ye.map(({boxes:d})=>d.buffer)),zt=i,Ye=[])}const Wr=({x:e,top:t,z:a},o)=>Math.hypot(o.x-e,o.z-a)<=Bo&&o.y<=t;function Dr(e,t,a){var r,s;const o=ga.setFromMatrixPosition(t.matrixWorld),n=ge&&Pr&&!((r=e.absent)!=null&&r.call(e))&&je.find(i=>Wr(i,o));if(!n||o.y<$t(o.x,o.z))return a();for(const i of n.meshes){const l=ke.get(i);!i.visible||!l||!tn(l,i)||((s=e.knows)==null?void 0:s.call(e,i))===!1||(i.visible=!1,ca.push(i))}le.table=n.hidden,le.camera=t;try{return a()}finally{for(le.table=null;ca.length;)ca.pop().visible=!0}}const lo=new WeakSet;let co=-1/0;async function $r(e,t,a=4e3){var n;const o=performance.now()+a;for(let r;(r=performance.now())<o&&e.info.programs.includes(t);){if(lo.has(t))return!0;r-co>6&&t.isReady()&&(co=r,t.getUniforms()&&lo.add(t)),(n=e.adopt)==null||n.call(e),await new Promise(requestAnimationFrame)}return!1}async function ft(e,t,a,o){const n=e.getRenderTarget();e.setRenderTarget(o);try{for(const r of t)e.compile(r,a)}finally{e.setRenderTarget(n)}await Promise.all(t.map(({material:r})=>$r(e,e.properties.get(r).currentProgram)))}class _r extends qn{updateMatrixWorld(t){this.visible&&super.updateMatrixWorld(t)}}const gt=new _r;let Gt=0;function xt(){Gt++}const ai=()=>Gt;gt.addEventListener("childadded",xt);gt.addEventListener("childremoved",xt);const Ur=24;function Or(){return ye.value?18:34}const ie=new X;function Gr(e,t,a,o,n){const r=e.matrixWorld.elements,s=e.projectionMatrix.elements,i=1/s[0],l=1/s[5],c=Math.abs(r[9])+Math.abs(r[1])*i+Math.abs(r[5])*l;ie.subVectors(e.position,t);const f=Math.abs(ie.x*r[0]+ie.y*r[1]+ie.z*r[2]),h=Math.abs(ie.x*r[4]+ie.y*r[5]+ie.z*r[6]),u=Math.abs(ie.x*r[8]+ie.y*r[9]+ie.z*r[10]),m=(e.position.y-150)/c-u;return Math.max(a*(f/i+u),o*(h/l+u))<2*(n-2)*m}function Nr(){}function Hr({child:e}){e.updateMatrixWorld(!0),xt()}function oi(e){e.updateMatrixWorld(!0),e.updateMatrixWorld=Nr,e.addEventListener("childadded",Hr),e.addEventListener("childremoved",xt)}let p;function uo(e,t){e.uniforms.raw.value=t,e.blendSrcAlpha=t?xe:qt,e.blendDstAlpha=t?qt:xe}const fo=new Ra;function an(){const e=new Xt(1,1,{depthTexture:new xo(1,1,jn),minFilter:ne,magFilter:ne}),t=new bo;t.setAttribute("position",new Mo([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Pa(t,new Yt({uniforms:{image:{value:e.texture},depths:{value:e.depthTexture},inverseSize:{value:new jt},border:{value:0},cubic:{value:!1},toOld:{value:new H},toNew:{value:new H},fresh:{value:!0},raw:{value:!1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
}`,depthFunc:En,alphaToCoverage:!0,blending:zo,blendSrc:xe,blendDst:qt,blendSrcAlpha:qt,blendDstAlpha:xe}));return a.renderOrder=-1/0,a.frustumCulled=!1,a.visible=!1,a.userData.vital=!0,{copy:a,target:e,projection:new H,view:new H,stamp:-1/0,lens:new Bn,eye:new X,orientation:new ko,previous:new H,current:new H,remaining:0}}async function ni(e,t,a,o){p||(p=an(),t.add(p.copy)),o!==null&&await ft(e,[p.copy],a,p.target),o!==void 0&&await ft(e,[p.copy],a,o)}function ri(e){p!=null&&p.borrowed&&p.full===e&&(p.version=-1)}function ho(e,t,a,o,n){const{copy:r,target:s}=p,{uniforms:i}=r.material;try{e.setRenderTarget(o||s);const l=e.getClearAlpha();e.getClearColor(fo),e.setClearColor(0,0);try{Dr(e,a,()=>e.render(gt,a))}finally{e.setClearColor(fo,l)}o&&!n&&(e.setRenderTarget(s),i.image.value=o.texture,i.depths.value=o.depthTexture,r.visible=!0,uo(r.material,!0),e.render(r,t))}catch(l){throw p.version=-1,l}finally{e.setRenderTarget(o),r.visible=!1,uo(r.material,!1),i.image.value=s.texture,i.depths.value=s.depthTexture,r.material.uniformsNeedUpdate=!0}}function si(e,t,a,o,n=null,r=!1,s=490,{width:i,height:l,part:c,renew:f}=e.domElement){var F;p||(p=an(),t.add(p.copy));const{copy:h,target:u,projection:m,view:v}=p,d=h.material.uniforms,y=!!n&&r,M=n?r?Or():0:ye.value?0:Ur,T=i+2*M,q=l+2*M,x=n?i:T,L=n?l:q,g=p.full===n&&p.day===ye.value&&p.sky===Be()&&p.version===Gt&&p.border===M&&u.width===x&&u.height===L&&m.equals(a.projectionMatrix)&&o>=p.stamp,z=g&&v.equals(a.matrixWorldInverse),w=M?p.lens:a;if(M&&!z){w.copy(a,!1);const C=w.projectionMatrix.elements;C[0]*=i/T,C[5]*=l/q,C[8]*=i/T,C[9]*=l/q,w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),p.current.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)}const A=r&&a.position.y>=500&&!((F=a.view)!=null&&F.enabled)&&(!!n||!ye.value),b=A&&g&&!z&&p.remaining>0&&o-p.stamp<37&&Math.abs(p.orientation.dot(a.quaternion))>.99999999&&p.eye.distanceTo(a.position)*l*a.projectionMatrix.elements[5]<(n?2*(M-2):40)*(a.position.y-150)&&Gr(a,p.eye,i,l,M);d.fresh.value=!b,d.border.value=M,d.cubic.value=y&&ye.value,b?(p.remaining--,d.toOld.value.multiplyMatrices(p.previous,p.current.invert()),d.toNew.value.copy(d.toOld.value).invert()):z&&c&&n&&!M&&o-p.stamp<s?(f(c,a,p.lens,[n,u],i,l,()=>ho(e,a,p.lens,n,!1)),e.setRenderTarget(n)):(!z||o-p.stamp>=s)&&(p.borrowed=y,p.border=M,u.setSize(x,L),d.inverseSize.value.set(1/T,1/q),p.remaining=A?2:0,p.eye.copy(a.position),p.orientation.copy(a.quaternion),p.previous.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),p.full=n,p.day=ye.value,p.sky=Be(),p.stamp=o,p.version=Gt,m.copy(a.projectionMatrix),v.copy(a.matrixWorldInverse),ho(e,a,w,n,y)),y&&(e.setRenderTarget(u),d.image.value=n.texture,d.depths.value=n.depthTexture,h.material.uniformsNeedUpdate=!0),gt.visible=!1,h.visible=!0;try{return e.render(t,a),y?u:n}finally{gt.visible=!0,h.visible=!1}}const ii=Object.freeze({width:1024,height:1024,spray:256,bare:512,tree:[85,170],elevations:[6,38,78],wide:1.3,high:1.2,middle:-.04}),li=`
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`,on=19,ci=e=>e===on?1.42:2.11,nn=3,rn={value:[0,1,0]},aa=new So(1,1);aa.deleteAttribute("uv");aa.deleteAttribute("normal");const sn=new Yt({uniforms:{season:Mn,crownRay:rn},depthTest:!1,depthWrite:!1,transparent:!0,side:Ia,blending:zo,blendSrc:xe,blendDst:xe,blendSrcAlpha:xe,blendDstAlpha:xe,vertexShader:`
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
gl_Position=center.y<-50.||genus==${on}.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p.x,0.,p.y,1.);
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
}`});function Vr(){const e=new Lo(aa,sn,1);return e.setColorAt(0,new Ra),e.frustumCulled=!1,e}function ui(e){const t=new Lo(aa,sn,0);return t.count=e.count,t.instanceMatrix=e.instanceMatrix,t.instanceColor=e.instanceColor,t.layers.set(nn),t.boundingSphere=e.boundingSphere.clone(),t.boundingSphere.radius+=110,t}const ae=65;let O=Ct[0],Nt=2048,Re=512;const Y=new Ao(-1,1,-1,1,1,600);Y.layers.set(1);Y.up.set(0,0,-1);const Ae=Y.clone();Ae.layers.set(nn);const Oa=new To({side:Ia});Oa.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("void main() {",`varying float altitude;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
    altitude = 400. + mvPosition.z;`),e.fragmentShader=`varying float altitude;
void main(){gl_FragColor=vec4(altitude,0.,0.,1.);}`};const ot=e=>new Xt(Nt,Nt,{format:Kt,type:Fo,minFilter:ne,magFilter:ne,depthBuffer:!1,...e}),ln=new bo;ln.setAttribute("position",new Mo([-1,-1,0,3,-1,0,-1,3,0],3));const Zr="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";function oa(e,t){const a=new Pa(ln,new Yt({vertexShader:Zr,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return a.frustumCulled=!1,a}const wt=new Et(new Uint16Array(ae*ae),ae,ae,Kt,Fo);wt.minFilter=wt.magFilter=ne;const P={city:{value:null},shade:{value:null},ground:{value:wt},leap:{value:new X},level:{value:0},base:{value:0},metre:{value:1/O},ray:{value:ee.sunRay.value},power:{value:new X},air:{value:new X}},Ga=oa(`
varying vec2 st;uniform sampler2D shade;uniform vec3 leap;
void main(){
vec2 q=st+leap.xy;
float here=textureLod(shade,st,0.).r;
if(all(lessThan(abs(q-.5),vec2(.5))))here=max(here,textureLod(shade,q,0.).r-leap.z);
gl_FragColor=vec4(here,0.,0.,1.);
}`,{shade:P.shade,leap:P.leap}),Na=oa(`
varying vec2 st;
uniform sampler2D city,shade,ground;
uniform float level,base,metre;
uniform vec3 ray,power,air;
float roof(vec2 q){return textureLod(city,q,0.).r;}
float land(vec2 q){return textureLod(ground,q*${(ae-1)/ae}+${.5/ae},0.).r;}
float sunAt(vec2 q,float y){return smoothstep(-1.,.4,y-textureLod(shade,q,0.).r);}
void main(){
vec2 at=st;
float floorY=land(at),y=max(base+level*${zn}.,floorY+1.2);
float own=roof(at);
if(level>${Rt-1.5}){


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
}`,P),cn=e=>oa(`
varying vec2 st;uniform sampler2D shade;uniform float metre;
void main(){
vec2 m=vec2(1.5*metre,0.);
float a=textureLod(shade,st,0.).r;
a=${e}(a,${e}(textureLod(shade,st+m.xx,0.).r,textureLod(shade,st-m.xx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m*vec2(1.,-1.).xy+m.yx*-1.,0.).r,textureLod(shade,st-m+m.yx,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m,0.).r,textureLod(shade,st-m,0.).r));
a=${e}(a,${e}(textureLod(shade,st+m.yx,0.).r,textureLod(shade,st-m.yx,0.).r));
gl_FragColor=vec4(a,0.,0.,1.);
}`,{shade:P.shade,metre:P.metre}),Ha=cn("min"),Va=cn("max"),Me=new Wn,Za=oa(`
varying vec2 st;uniform sampler2D shade;
void main(){gl_FragColor=vec4(textureLod(shade,st,0.).r,0.,0.,0.);}`,{shade:P.shade}),un=Vr();let S,fn,dn,za=!0,hn=0,B=0,U=0,G,Ht=-1,Oe,st;function vn(){za=!0,hn=performance.now()}function mn(e){Ca()&&(Nt=1024,Re=256);const t=()=>new Xt(Re*Pt,Re*Rt/Pt,{depthBuffer:!1,minFilter:ne,magFilter:ne});S={city:ot({depthBuffer:!0,minFilter:Xa,magFilter:Xa}),shades:[ot(),ot()],houses:ot(),shown:ot({format:Co}),glow:[t(),t()]},e.domElement.addEventListener("webglcontextrestored",()=>{Ke.cityFrame.value.w=0,B=U=0,Ht=-1,Pe=void 0,vn()}),fn=ft(e,[Ga,Ha,Va],Me,S.shades[0]).then(()=>ft(e,[Na],Me,S.glow[0])).then(()=>ft(e,[Za,un],Me,S.shown)).then(()=>{dn=!0})}function fi(e){return S||mn(e),{linked:fn,camera:Me,casters:{material:Oa,camera:Y,target:S.city},draws:[[Ga,S.houses],[Ha,S.houses],[Va,S.houses],[Na,S.glow[0]],[Za,S.shown],[un,S.shown]]}}let he,Q,Pe;const da=(e,t)=>e.every((a,o)=>a===t[o]);function di(e,t=2500){return Q==null||Q(),he=e,new Promise(a=>{const o=setTimeout(()=>Q==null?void 0:Q(),t);Q=()=>{clearTimeout(o),he=Q=void 0,a()}})}const Xr=()=>Pe&&ee.dayMix.value===1&&da(Pe.ray,ee.sunRay.value)&&da(Pe.sun,ee.sunLight.value)&&da(Pe.air,ee.skyLight.value),Qe=4;function Yr(e,t=O){const a=e%Qe,o=Math.floor(e/Qe),n=t/Qe,r=a*n-t/2,s=t/2-o*n;return{column:a,row:o,left:r,right:r+n,bottom:s,top:s-n}}function Kr(e,t){const a=Math.floor($t(e,t)/5)*5-5;G={x:e-O/2,z:t-O/2,size:O,base:Math.max(-4,Math.min(a,0))};for(let o=0,n=0;o<ae;o++)for(let r=0;r<ae;r++,n++)wt.image.data[n]=Dn.toHalfFloat($t(G.x+r*O/(ae-1),G.z+o*O/(ae-1)));wt.needsUpdate=!0,Y.position.set(e,400,t),Y.lookAt(e,0,t),Y.updateMatrixWorld(),P.metre.value=1/O}function Qr(e,t,a){const{column:o,row:n,left:r,right:s,bottom:i,top:l}=Yr(a),c=Nt/Qe;Object.assign(Y,{left:r,right:s,bottom:i,top:l}),Y.updateProjectionMatrix();const{overrideMaterial:f,background:h}=t,u=e.getClearColor(new Ra),m=e.getClearAlpha();t.overrideMaterial=Oa,t.background=null,e.setClearColor(0,1),S.city.viewport.set(o*c,n*c,c,c),S.city.scissor.copy(S.city.viewport),S.city.scissorTest=!0,e.setRenderTarget(S.city);try{e.render(t,Y)}finally{e.setClearColor(u,m),Object.assign(t,{overrideMaterial:f,background:h})}}function Jr(e){for(const[t,a,o]of[[Ha,S.city,S.shades[0]],[Va,S.shades[0],S.houses]]){const n=P.shade.value;P.shade.value=a.texture,e.setRenderTarget(o),e.render(t,Me),P.shade.value=n}}function es(){Ht=he?-1:Be(),Pe=he;const e=he??{ray:ee.sunRay.value,sun:ee.sunLight.value,air:ee.skyLight.value};P.ray.value=[...e.ray],P.city.value=S.houses.texture,P.power.value.set(...e.sun).multiplyScalar(e.ray[1]>0?.5:0),P.air.value.set(...e.air).multiplyScalar(.34),P.base.value=G.base}function ts(e){const[t,a,o]=P.ray.value,n=Math.max(.001,Math.hypot(t,o)),r=Math.max(.02,a)/n,s=G.size/Ct[0],i=Math.min(11,Math.ceil(Math.log2(90/r/s)));let l=U?P.shade.value:S.houses.texture;const[c,f]=S.shades;for(const h=Math.min(i,U+2);U<h;U++){const u=U,m=i-1-u&1?c:f,v=s*2**u;P.shade.value=l,P.leap.value.set(t/n*v/G.size,o/n*v/G.size,v*r),e.setRenderTarget(m),e.render(Ga,Me),l=m.texture}return P.shade.value=l,U<i?!1:(U=0,!0)}function as(e,t){const{autoClear:a}=e,{background:o}=t,{size:n}=G;Object.assign(Ae,{left:-n/2,right:n/2,bottom:n/2,top:-n/2}),Ae.position.copy(Y.position),Ae.quaternion.copy(Y.quaternion),Ae.updateMatrixWorld(),Ae.updateProjectionMatrix(),rn.value=P.ray.value,e.setRenderTarget(S.shown),e.render(Za,Me),e.autoClear=!1,t.background=null;try{e.render(t,Ae)}finally{e.autoClear=a,t.background=o}}function ka(e){const t=[900,2e3];let a=Ct.indexOf(O);for(;a<t.length&&e>t[a]*1.1;)a++;for(;a&&e<t[a-1]*.9;)a--;return Ct[a]}function vo(e,t,a){const o=e-t,n=Math.abs(o)<1.5*a?.75*o:0;return Math.round((e+n)/a*4)*a/4}let Sa=!1;function hi(e,t,a,o,n,r,s){s?{x:a,z:o,range:n}=s:Sa&&Math.max(Math.abs(a-Oe),Math.abs(o-st))>O/8&&(B=U=0),Sa=!!s,B&&ka(n)!==O&&(B=U=0);for(let i=0;i<3;i++)if(ns(e,t,a,o,n,r),!B||!Ke.cityFrame.value.w||Ke.cityFrame.value.w===1/O)return}function os(e,t,a){const o=a/2/k,n=e/k,r=t/k;return no(n-o,r-o)&&no(n+o,r+o)}function ns(e,t,a,o,n,r){if(!ee.dayMix.value&&!he||!B&&!os(a,o,ka(n))||(S||mn(e),!dn)||Sa&&B===2+Rt)return;const s=e.getRenderTarget();if(!B){const i=ka(n),l=i/16,c=Oe===void 0||i!==O||Math.max(Math.abs(a-Oe),Math.abs(o-st))>l,f=performance.now()-hn>(G?400:0);if(r&&G&&i===O)return;if(za&&f||c)c&&(Oe=vo(a,Oe,l),st=vo(o,st,l),O=i),za=!1,B=1;else if(he?Pe!==he:Ht!==Be()){if(!he&&Xr())return void(Ht=Be());B=2}else return void(Q==null?void 0:Q())}if(B===1)U||Kr(Oe,st),Qr(e,t,U),++U===Qe*Qe&&(U=0,Jr(e),B=2);else if(B===2)U||es(),ts(e)&&(B=3);else{const i=B-3,l=S.glow[1];P.level.value=i;const c=i%Pt,f=Math.floor(i/Pt);l.viewport.set(c*Re,f*Re,Re,Re),e.setRenderTarget(l);const h=e.autoClear;e.autoClear=!1,e.render(Na,Me),e.autoClear=h,++B===3+Rt&&(B=0,S.glow.reverse(),Ke.cityGlow.value=l.texture,as(e,t),Ke.cityShade.value=S.shown.texture,Ke.cityFrame.value.set(G.x,G.z,G.base,1/G.size),xt())}e.setRenderTarget(s)}const rs=3,ss=3,Ee=rs*ss,Vt={castCount:{value:0},castTop:{value:-1e4},castPose:{value:new Float32Array(Ee*4)},castBody:{value:new Float32Array(Ee*4)},castRoof:{value:new Float32Array(Ee*4)}},is=`
uniform int castCount;
uniform float castTop;
uniform vec4 castPose[${Ee}],castBody[${Ee}],castRoof[${Ee}];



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
}`;function vi(){Vt.castCount.value=0,Vt.castTop.value=-1e4}const mo=3.27;function mi({x:e,z:t,yaw:a,level:o,slope:n,hinges:r,layout:s,strength:i}){if(i<=0)return;const{castCount:l,castTop:c,castPose:f,castBody:h,castRoof:u}=Vt,m=s.length/2,v=Math.tan(n),d=s.rail;c.value=Math.max(c.value,o+mo+m*Math.abs(v));const y=d?[-m,d.front.pivot,d.rear.pivot,m]:[-m,m];for(let M=1;M<y.length&&l.value<Ee;M++){const T=(y[M-1]+y[M])/2,q=(y[M]-y[M-1])/2,x=Gn(d,T),L=x&&(r==null?void 0:r[x.lane])||0,g=(x==null?void 0:x.pivot)??0,z=Math.sin(L)*(T-g),w=Math.cos(L)*(T-g)+g,A=Math.cos(a),b=Math.sin(a),F=4*l.value++;f.value.set([e+A*z+b*w,t-b*z+A*w,Math.cos(a+L),Math.sin(a+L)],F),h.value.set([s.width/2,q,o-w*v,v],F),u.value.set([mo,Math.hypot(s.width/2,q),i,0],F)}}const R=new Ao(-1,1,1,-1,.5,2400),La=new X,yn=new ko;R.layers.set(1);let yo;function ls(){if(yo===Be())return;yo=Be();const[e,t,a]=ee.sunRay.value;La.set(e,Math.max(t,.05),a).normalize(),R.position.copy(La),R.lookAt(0,0,0),yn.copy(R.quaternion).invert(),ze=!0}const pn=new To({side:Ia,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),Te={sunScroll:{value:new jt},sunDepth:{value:null},sunMatrix:{value:new H},sunParams:{value:new X(0,0,0)},sunSoft:{value:new jt},...Vt},yi=`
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
${is}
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
`;function cs(e,t,a,o,n){const r=e>0?8-e:0,s=t>0?8-t:0;e&&po(r,0,Math.abs(e),8,a,o,n),t&&po(Math.max(0,-e),s,8-Math.abs(e),Math.abs(t),a,o,n)}function po(e,t,a,o,n,r,s){for(let i=t;i<t+o;){const l=i+r&7,c=Math.min(8-l,t+o-i);for(let f=e;f<e+a;){const h=f+n&7,u=Math.min(8-h,e+a-f);s(f,i,h,l,u,c),f+=u}i+=c}}let kt,St,go,Aa=850,gn=!1;function wn(){const e=Ca()?1024:2048,t=new xo(e,e,$n);return t.wrapS=t.wrapT=ma,t.compareFunction=_n,t.magFilter=t.minFilter=ne,new Xt(e,e,{format:Kt,depthTexture:t})}const pi=()=>({material:pn,camera:R,target:_??wn()});let _,ze=!0,Ta,Fa,Fe;const we=new X;function gi(e=!1){e||vn(),ze=!0}function wi(e,t,a,o,n,r=!1){const s=Te.sunParams.value,i=kn(),l=ye.value&&ee.sunLight.value[0]>0;if(s.z=l?1-Ro.smoothstep(n,i?850:1900,i?1550:3e3):0,!s.z)return;ls();const c=gn&&n<Aa;if(r&&_&&Fe&&!c&&!ze)return;_||(_=wn(),_.width===1024&&(Aa=1300),s.x=1/_.width,e.domElement.addEventListener("webglcontextrestored",()=>{ze=!0}));const f=n<86||Fe===160&&n<116,h=n>440||Fe===1024&&n>=300,u=!i&&_.width>=2048&&n>(Fe===2048?620:760),m=f?160:u?2048:h?1024:448,v=m/8;we.set(a,18,o).applyQuaternion(yn);const d=Math.round(we.x/v)*v,y=Math.round(we.y/v)*v;!ze&&!c&&Ta===d&&Fa===y&&Fe===m||us(e,t,d,y,m,n)}function us(e,t,a,o,n,r){const s=Te.sunParams.value,i=n/8,l=(a-Ta)/i,c=(o-Fa)/i,f=!ze&&n===Fe&&n>=1024&&Math.abs(a-kt)<=n&&Math.abs(o-St)<=n&&r>=Aa&&Math.abs(we.z-go)<400&&Math.abs(l)+Math.abs(c)===1;f||(kt=a,St=o,go=we.z,R.far=n>1024?6400:2400,we.set(a,o,we.z).applyQuaternion(R.quaternion),R.position.copy(we).addScaledVector(La,R.far/2),R.updateMatrixWorld());const h=(a-kt)/i&7,u=(o-St)/i&7,m=a-kt-n/2,v=o-St-n/2,d=_.width/8;function y(L,g,z,w){R.left=m+L*i,R.bottom=v+g*i,R.right=R.left+z*i,R.top=R.bottom+w*i,R.updateProjectionMatrix()}function M(L,g,z,w,A,b){y(L,g,A,b),_.viewport.set(z*d,w*d,A*d,b*d),_.scissor.copy(_.viewport),_.scissorTest=f,e.setRenderTarget(_),e.render(t,R)}ze=!1;const T=e.getRenderTarget(),q=t.overrideMaterial,x=t.background;try{t.background=null,t.overrideMaterial=pn,f?cs(l,c,h,u,M):M(0,0,0,0,8,8),y(0,0,8,8),Te.sunScroll.value.set(h/8,u/8),s.y=n/_.width*1.35,n>448||Sn("soft")?Te.sunSoft.value.set(0,0):Te.sunSoft.value.set(.42/n,16/(R.far-R.near)),Te.sunMatrix.value.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),gn=f,Ta=a,Fa=o,Fe=n,Te.sunDepth.value=_.depthTexture}catch(L){throw ze=!0,L}finally{e.setRenderTarget(T),t.overrideMaterial=q,t.background=x}}const xn={value:new Po},bt=[.905,-.426,5.2];let N=bt,J=bt,K=bt[2],ha;function bn(){xn.value.set(J[0],J[1],(.003+.00512*K)/.0296,Math.sqrt(K/bt[2]))}bn();function xi({wd_10min:e,ws_10min:t}={}){if(!Number.isFinite(t)){N=bt;return}const a=e*Math.PI/180;N=[...Number.isFinite(e)&&t>0?[-Math.sin(a),Math.cos(a)]:J.slice(0,2),Math.min(18,Math.max(0,t))]}function fs(e){const t=ha===void 0?1/0:Math.min(.1,Math.max(0,e-ha));if(ha=e,J===N&&K===N[2])return!1;const a=J[0]*N[0]+J[1]*N[1]<.985,o=a?0:N[2];return K+=Math.min(Math.abs(o-K),1.6*t)*Math.sign(o-K),t===1/0&&(K=N[2]),(!a||!K||t===1/0)&&(a?J=N:K===N[2]&&(N=J=[J[0],J[1],K])),bn(),J===N&&K===N[2]}const ds=`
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
${Ln}

vec3 inAir(vec3 eye, vec3 color) {
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
vec3 p=cameraPosition-eye;
if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
return inAir(eye,shown(color));
}
`,va=4,Ge={seaIce:Cn,seaWind:xn,waveField:{value:null},skyMirror:{value:null},ferries:{value:Array.from({length:va},()=>new Po)},bends:{value:new Float32Array(va)},speeds:{value:new Float32Array(va)},boatCount:{value:0}};function bi(e,t,a){fs(Rn.value)&&Pn();let o=0;for(const n of e){if(n.mode!=="ferry"||Math.hypot(t-n.x,a-n.z)>3800)continue;const r=(n.angle+(n.reverse?180:0))*Math.PI/180;if(Ge.ferries.value[o].set(n.x,n.z,-Math.sin(r),Math.cos(r)),Ge.bends.value[o]=n.bend||0,Ge.speeds.value[o]=Ro.smoothstep(n.speed||0,.35,5.6),++o===Ge.ferries.value.length)break}Ge.boatCount.value=o}const hs=`
uniform vec3 skyFire;
${An}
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
`;async function vs(){try{return await Oo(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const e=await fetch("/waves.bin");if(!e.ok)throw Error(e.status);return new Uint8Array(await e.arrayBuffer())}}function Mi(e){const t=new Et(new Uint8Array([128,128,128,128]),1,1);t.wrapS=t.wrapT=ma,t.generateMipmaps=!0,t.anisotropy=Ca()?1:2,t.magFilter=ne,t.minFilter=Un,t.needsUpdate=!0,Ge.waveField.value=t,vs().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");t.dispose(),t.image={data:s,width:256,height:256},performance.mark("hsl-waves"),t.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const a=new Uint8Array(256*256);let o=8125;for(let s=0;s<a.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,a[s]=o>>>24;const n=new Et(a,256,256,Kt);n.wrapS=n.wrapT=ma,n.generateMipmaps=!0,n.magFilter=ne,n.minFilter=On,n.needsUpdate=!0;const r=new Pa(new So(2,2),new Yt({depthWrite:!1,uniforms:{daylight:ye,grain:{value:n},...Fn},vertexShader:`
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
      ${ds}
      ${hs}
      ${Tn}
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
}`}));return r.renderOrder=100,r.frustumCulled=!1,r.userData.first=!0,e.add(r),n}const Lt=192,Zt=new Et(new Uint8Array(Lt*Lt*4),Lt,Lt,Co);Zt.minFilter=Zt.magFilter=ne;Zt.needsUpdate=!0;const zi={lampField:{value:Zt},lampCorner:{value:new jt(1e6,1e6)}},ki={points:null,count:0},Si={walls:new Map,doors:new Map,stale:!1},Li=`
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
`;function ms({crop:e,yaw:t,pitchX:a,pitchZ:o,canopies:n,groups:r,lanes:s,apron:i}){const{x:l,z:c,pixelsWide:f,pixelsHigh:h,metresPerPixel:u}=e,m=f*u,v=h*u,d=et(l,c);if(et(l+m,c+v)!==d)throw Error("Invalid market crop or multiple tiles");if(!i.patches.length||et(i.x,i.z)!==d||i.patches.some(g=>g.length!==4||!g.every(Number.isFinite)||!(g[2]>0&&g[3]>0)))throw Error("Invalid market apron");const y=[],M=Math.cos(t),T=Math.sin(t);for(const[g,z,w,A="south"]of r){const b=w.split("/");if(A!=="north"&&A!=="south")throw Error("Invalid stall facing");b.forEach((F,C)=>{for(let j=0;j<F.length;j++){const se=F[j];if(se===" ")continue;const ue=n[se];if(!ue||!["produce","textiles"].includes(ue.goods))throw Error("Unknown stall design "+se);const Se=(j-(F.length-1)*.5)*a,De=(C-(b.length-1)*.5)*o,$e=l+g*u+Se*M+De*T,_e=c+z*u+De*M-Se*T;if(!($e>=l&&$e<l+m&&_e>=c&&_e<c+v))throw Error("Stall outside market crop");const W=C===0&&(b.length>1||A==="north")?-1:1;y.push({x:$e,z:_e,canopy:ue,yaw:t,front:W,heading:t+(W<0?Math.PI:0)})}})}if(!y.length)throw Error("Empty market");for(const g of s){const[z,w,A,b]=g;if(g.length!==6||!g.every(Number.isFinite)||z===A&&w===b)throw Error("Invalid market lane");if(et(z,w)!==d||et(A,b)!==d)throw Error("Market lane outside tile")}function q(g,z,w,A,b){const F=b+Math.abs(w),C=b+Math.abs(A);if(g+F<=l||z+C<=c||g-F>=l+m||z-C>=c+v)return!1;const j=b*(Math.abs(w)+Math.abs(A));for(const se of y){const ue=se.x-g,Se=se.z-z;if(Math.abs(ue)<F&&Math.abs(Se)<C&&(!j||Math.abs(ue*A-Se*w)<j))return!0}return!1}function x(g,z,w=1.92){return q(g,z,0,0,w)}function L({x:g,z,dx:w,dz:A,offset:b,length:F}){const C=w*F/2,j=A*F/2;return q(g+A*b+C,z-w*b+j,C,j,2.4)}return{tile:d,frame:{x:l,z:c,width:m,depth:v},apron:i,yaw:t,stalls:y,lanes:s,obstructed:x,crossesStalls:L}}const ys={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},Ai=ms(ys);export{zs as $,tr as A,er as B,Jn as C,or as D,Cs as E,At as F,Ho as G,_s as H,Os as I,Ss as J,Us as K,Rs as L,wr as M,Ds as N,$s as O,Gs as P,Ns as Q,ys as R,Ys as S,ao as T,Vt as U,is as V,ai as W,ki as X,Si as Y,Go as Z,Hs as _,di as a,gt as a0,ks as a1,xi as a2,Ge as a3,Wa as a4,As as a5,Ws as a6,jo as a7,ht as a8,Ps as a9,le as aA,$ as aB,Js as aC,ii as aD,on as aE,ui as aF,ce as aG,re as aH,Bs as aI,yr as aJ,ci as aK,xt as aL,no as aM,Xs as aN,oi as aO,Ls as aP,Mi as aQ,Tr as aR,ti as aS,wi as aT,hi as aU,bi as aV,ei as aW,Is as aa,qs as ab,Ue as ac,si as ad,Or as ae,ri as af,Dr as ag,ni as ah,bs as ai,va as aj,vi as ak,mi as al,Ms as am,rr as an,D as ao,Ts as ap,Fs as aq,No as ar,be as as,js as at,mr as au,Zs as av,Es as aw,Qs as ax,Vo as ay,fr as az,ds as b,fi as c,yi as d,Te as e,Li as f,et as g,$t as h,ja as i,Fr as j,Ai as k,zi as l,Jt as m,Vs as n,hs as o,$r as p,li as q,xn as r,pi as s,k as t,ft as u,Lr as v,Oo as w,gi as x,Ks as y,ar as z};
