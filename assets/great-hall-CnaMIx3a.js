import{cp as ae,af as Qt,ah as Xt,b4 as se,cq as ne,V as yt,ag as gt,B as re,D as ie,f as _t,a as ce,M as le,bR as he,bg as fe,$ as ue,ce as de,cF as pe,cl as me}from"./core-sJdwnwAa.js";import{b as ge,d as ve,e as xe,g as ye}from"./kauppatori-Bg1SxNCW.js";import{d as j,c as bt,p as wt,n as c,b as I,e as D,g as C,r as $,l as be,h as dt,j as we,k as St,m as ze,o as jt,q as it,u as ke,v as Me,x as Ae,i as et,y as qe,z as vt,f as Ct,A as Pe,s as Lt,B as Nt,C as Se,D as Le}from"./great-hall-CLzzeoPO.js";import{L as De,b as Fe,s as Ie}from"./three-BCFa43L4.js";import{b as $e,r as Te,e as Re,a as Gt}from"./rail-feed-BujiiR1w.js";import{aj as Dt,cY as _e,cZ as je,bo as Ce,da as Ht,bn as Ne,db as Wt,b4 as Ge,dc as He}from"./index-CZoDM8_D.js";import{a as We}from"./hall-folk-eC2P0uma.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./card-only-BB7kUKy5.js";import"./platform-profile-hGgZhnVH.js";import"./large-parts-EDdkbuuV.js";import"./vehicle-datum-BL1Nox2Y.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";import"./street-life-CqPZC9zx.js";import"./walk-cycle-CcyE3luB.js";import"./street-random-BXc0GSDN.js";const Be=1024,Ee=784,Ue=[78906,70406,42310,43458,45592,48536,43650,44278,48298,47914,72268,63698,50468,46164,44470,44286,47802,47832,42398,43332,45540,48218],Ve=[.64308,1.3601,.11323,.097508,.069711,.039848,.16031,.11903,.072395,.048304,.079441,.039132,.050869,.061328,.16036,.11958,.07189,.051256,.11349,.097374,.069957,.040399],At={width:Be,height:Ee,lengths:Ue,peaks:Ve},zt={u:-.55,y:8.86,wide:7.5,high:1.9},$t={wide:1600,high:406},Tt=2,qt=8,Bt=38,Oe=75;function Ze(m,q){return!m||q-m.received>Re?[]:m.rows.filter(x=>x.at>q-45e3).slice(0,Tt*qt).map(x=>({time:Gt(x.scheduled,q),late:!x.cancelled&&x.delay>0?"~"+Gt(x.at,q):"",label:x.label,to:x.destination,track:x.cancelled?"":x.track,cancelled:x.cancelled}))}function Et(m,q){const{wide:x,high:k}=$t,A=x/Tt,T=(k-Bt)/qt;m.fillStyle="#0b1420",m.fillRect(0,0,x,k);const P=(S,y,s,v,h,d="left",w=400)=>{m.font=`${v>=28?600:400} ${v}px Arial`,m.textAlign=d,m.fillStyle=h,m.fillText(S,y,s,w)};m.textBaseline="middle";for(let S=0;S<Tt;S++){const y=S*A;for(const[s,v,h]of[["Lähtee  Departs",22],["Juna  Train",226],["Määränpää  To",356],["Raide  Track",A-24,"right"]])P(s,y+v,20,18,"#8fa6bd",h);for(let s=0;s<qt;s++){const v=Bt+(s+.5)*T,h=q[S*qt+s];if(s%2&&(m.fillStyle="#121f2f",m.fillRect(y+8,v-T/2,A-16,T)),!h)continue;const d=h.cancelled?"#8a97a5":"#f3f7fb";P(h.time,y+22,v,32,d,"left",96),h.cancelled?P("Peruttu",y+122,v,24,"#ff8a70","left",96):h.late&&P(h.late,y+122,v,27,"#ffcf57","left",98),P(h.label,y+226,v,32,d,"left",122),P(h.to,y+356,v,32,d,"left",A-356-80),P(h.track,y+A-24,v,32,d,"right",60)}}}function Je(){const m=document.createElement("canvas");m.width=$t.wide,m.height=$t.high;const q=m.getContext("2d"),x=new ae(m);x.anisotropy=4,Et(q,[]);const k=new Qt({uniforms:{picture:{value:x}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb*1.04+.012,1.);}"}),A=new Xt(new se(zt.wide,zt.high),k);A.position.set(zt.u,zt.y,j.north+.42);let T="[]",P=-1/0,S=-1/0,y;const s=new AbortController;return{mesh:A,update(v){const h=Date.now();if(A.visible=v.z>j.north&&v.distanceTo(A.position)<Oe,!A.visible||document.hidden||(h-P>$e&&(P=h,Te.board(s.signal).then(z=>{y=z,S=-1/0}).catch(()=>{})),h-S<5e3))return;S=h;const d=Ze(y,h),w=JSON.stringify(d);w!==T&&(T=w,Et(q,d),x.needsUpdate=!0,De())},release(){s.abort(),x.dispose(),k.dispose(),A.geometry.dispose()}}}const Ye=1024;function Ut(m,q=.16){const x=[],k=[],A=[],T=[],P=[],S=[],y=(h,d,w)=>(x.push(...h),k.push(...d),A.push(w),A.length-1),s=(h,d)=>Math.hypot(h[0]-d[0],h[1]-d[1],h[2]-d[2]);function v(h,d,w){const z=m[w]??q,L=H=>H.reduce((O,N,W)=>O+(W?s(N[0],H[W-1][0]):0),0),V=Math.max(...h.map(L)),E=Math.max(...h[0].map((H,O)=>L(h.map(N=>N[O])))),J=H=>Math.max(2,Math.min(250,Math.ceil(H/z)+1)),K={w:J(V),h:J(E),rows:h,first:d,id:w};P.push(K),h.forEach((H,O)=>H.forEach((N,W)=>S.push([K,W/(H.length-1),O/(h.length-1)])))}return{position:x,normal:k,ids:A,index:T,charts:P,spot:S,quad(h,d,w,z,L){const V=d.map((Y,U)=>Y-h[U]),E=z.map((Y,U)=>Y-h[U]),J=[V[1]*E[2]-V[2]*E[1],V[2]*E[0]-V[0]*E[2],V[0]*E[1]-V[1]*E[0]],K=Math.hypot(...J)||1,H=J.map(Y=>Y/K);v([[[h,H],[d,H]],[[z,H],[w,H]]],A.length,L);const[O,N,W,ct]=[h,d,z,w].map(Y=>y(Y,H,L));T.push(O,N,ct,O,ct,W)},strip(h,d){v(h,A.length,d);const w=h.map(z=>z.map(([L,V])=>y(L,V,d)));for(let z=1;z<w.length;z++)for(let L=1;L<w[z].length;L++)T.push(w[z-1][L-1],w[z][L-1],w[z][L],w[z-1][L-1],w[z][L],w[z-1][L])}}}function Ke(m){const q=(y,s,v,h,d,w,z=m)=>z([s,v,d],[y,v,d],[y,h,d],[s,h,d],w),x=(y,s,v,h,d,w,z=m)=>z([y,v,d],[s,v,d],[s,h,d],[y,h,d],w),k=(y,s,v,h,d,w,z=m)=>z([d,v,s],[d,v,y],[d,h,y],[d,h,s],w),A=(y,s,v,h,d,w,z=m)=>z([d,v,y],[d,v,s],[d,h,s],[d,h,y],w),T=(y,s,v,h,d,w,z=m)=>z([y,d,h],[s,d,h],[s,d,v],[y,d,v],w),P=(y,s,v,h,d,w,z=m)=>z([y,d,v],[s,d,v],[s,d,h],[y,d,h],w);function S(y,s,v,h,d,w,z,L=m){q(y,s,v,h,d,z,L),x(y,s,v,h,w,z,L),A(d,w,v,h,y,z,L),k(d,w,v,h,s,z,L),T(y,s,d,w,h,z,L),P(y,s,d,w,v,z,L)}return{north:q,south:x,east:k,west:A,up:T,down:P,box:S}}function Qe({charts:m}){let q=0,x=0,k=0;for(const A of[...m].sort((T,P)=>P.h-T.h||P.w-T.w))q+A.w>Ye&&(q=0,x+=k,k=0),Object.assign(A,{x:q,y:x}),q+=A.w,k=Math.max(k,A.h);return{charts:m,lightHeight:Math.ceil((x+k)/4)*4}}function Vt({position:m,normal:q,ids:x,index:k,spot:A},T=()=>!1){const P=new Float32Array(x.length*2);A.forEach(([{x:s=0,y:v=0,w:h,h:d},w,z],L)=>{P[2*L]=s+.5+w*(h-1),P[2*L+1]=v+.5+z*(d-1)});const S=[],y=[];for(let s=0;s<k.length;s+=3){const v=k.slice(s,s+3);(T(v)?y:S).push(...v)}return{lit:P,inner:S.length,position:new Float32Array(m),normal:Int8Array.from(q,s=>Math.round(s*127)),ids:Uint8Array.from(x),index:new(x.length>65535?Uint32Array:Uint16Array)([...S,...y])}}const Pt={plaster:0,vault:1,floor:2,tile:3,wood:4,brass:5,lamp:6,iron:7,brick:8,window:9,relief:10,copper:11,outside:12,glass:13,pane:14},{floor:Xe,plaster:_,vault:Ft,tile:kt,wood:B,brass:nt,lamp:pt,iron:ot,brick:to,window:It,relief:Mt,copper:Ot,outside:rt,glass:xt,pane:eo}=Pt,Zt={[Xe]:.14,[pt]:1e9,[xt]:1e9};function oo(){const m=Ut(Zt),q=Ut(Zt),{quad:x}=m,{north:k,south:A,east:T,west:P,up:S,down:y,box:s}=Ke(x),v=5.4,h=(t,e,n,a,l,r=C)=>{t(e,n,r,v,l,kt),t(e,n,v,a,l,_)},d=(t,e,n,a)=>S(t,e,n,a,C,Pt.floor);d(c.west,c.east,c.north,dt.north),d(c.west,dt.west,dt.north,c.south),d(dt.east,c.east,dt.north,c.south),d(dt.west,dt.east,dt.south,c.south),d(D.west,c.west,D.north,D.south),d(c.east,D.east,D.north,D.south),d($.west,$.east,$.north,$.south);for(const t of bt.centres)d(t-bt.width/2,t+bt.width/2,j.south,$.north);d(vt.west,vt.east,vt.north,vt.south+.35),x([j.west,Ct(j.south),j.south],[j.east,Ct(j.south),j.south],[j.east,j.level,j.north],[j.west,j.level,j.north],Pt.floor);for(const{west:t,east:e,north:n}of wt)S(t,e,n-.3,j.north,j.level,Pt.floor);const w=40,z=(t,e,n)=>[I+t*Math.cos(e),c.spring+t*Math.sin(e),n],L=(t,e,n=-1)=>Array.from({length:w+1},(a,l)=>{const r=Math.PI*l/w;return[z(t,r,e),[n*Math.cos(r),n*Math.sin(r),0]]}),V=Array.from({length:9},(t,e)=>c.south+(c.north-c.south)*e/8);m.strip(V.map(t=>L(c.radius,t)).reverse(),Ft);function E(t,e,n,a,l,r,p){const b=[[t,r],...Array.from({length:w+1},(u,F)=>[t,l,Math.PI*F/w]),[t,r,Math.PI]],f=u=>b.map(([,F,M])=>M===void 0||F===r&&M===Math.PI?[I+(M?-u:u),r,n]:[I+u*Math.cos(M),l+u*Math.sin(M),n]),g=f(t),o=f(e),i=[g,o].map(u=>u.map(F=>[F,[0,0,a]]));m.strip(i.reverse(),p)}function J(t,e,n,a,l,r){const p=b=>[[[I+t,l,b],[-1,0,0]],...Array.from({length:w+1},(f,g)=>{const o=Math.PI*g/w;return[[I+t*Math.cos(o),a+t*Math.sin(o),b],[-Math.cos(o),-Math.sin(o),0]]}),[[I-t,l,b],[1,0,0]]];m.strip([p(e),p(n)],r)}const K=15;for(let t=1;t<K;t++){const e=c.south+(c.north-c.south)*t/K,n=c.radius-.09;m.strip([L(n,e-.09),L(n,e+.09)],Ft);for(const[a,l]of[[e-.09,-1],[e+.09,1]]){const r=[L(n,a),L(c.radius,a)].map(p=>p.map(([b])=>[b,[0,0,l]]));m.strip(l>0?r.reverse():r,Ft)}}const{centre:H,radius:O,reveal:N,sill:W}=Me;{const t=(f,g,o)=>g+Math.sqrt(Math.max(0,f*f-o*o)),e=(f,g,o,i,u)=>{const F=g<0?(M,R,G,Z)=>x(R,M,Z,G,_):(M,R,G,Z)=>x(M,R,G,Z,_);for(let M=0;M<60;M++){const R=c.radius*(M/30-1),G=c.radius*((M+1)/30-1),Z=tt=>Math.abs(tt)>=o-1e-6?u:t(o,i,tt),mt=[R,...[-o,o].filter(tt=>tt>R+1e-6&&tt<G-1e-6),G];for(let tt=1;tt<mt.length;tt++){const ft=mt[tt-1],ut=mt[tt],te=(ft+ut)/2,Rt=Math.abs(te)>o,ee=Rt?u:Z(ft),oe=Rt?u:Z(ut);F([I+ft,ee,f],[I+ut,oe,f],[I+ut,t(c.radius,c.spring,ut),f],[I+ft,t(c.radius,c.spring,ft),f])}}};e(c.south,-1,N,H,W);const n=(f,g,o)=>[[f,o],...Array.from({length:w+1},(i,u)=>[f*Math.cos(Math.PI*u/w),H+f*Math.sin(Math.PI*u/w)]),[-f,o]].map(([i,u])=>[I+i,u,g]),a=5;for(let f=0;f<a;f++){const g=N+(O-N)*f/a,o=N+(O-N)*(f+1)/a,i=c.south+2.1*f/a,u=c.south+2.1*(f+1)/a;J(g-.001,i,u,H,W,f%2?Mt:_);const[F,M]=[n(g,u,W),n(o,u,W)];m.strip([M,F].map(R=>R.map(G=>[G,[0,0,-1]])),f%2?_:Mt)}S(I-N,I+N,c.south,c.south+2.3,W,_);const{height:l,half:r}=Ae,p=c.south+2.08;s(I-r+.1,I+r-.1,l-r+.1,l+r-.1,p+.04,p+.2,B),s(I-.42,I+.42,l-.42,l+.42,p-.02,p+.04,ot);for(const f of[-1,1])s(...[f*r,f*(r-.14)].map(g=>I+g).sort((g,o)=>g-o),l-r,l+r,p-.04,p+.22,nt),s(I-r+.14,I+r-.14,...[f*r,f*(r-.14)].map(g=>l+g).sort((g,o)=>g-o),p-.04,p+.22,nt);k(c.west,c.east,et.head,W,c.south,_);const b=et.pitch*et.count/2;for(const[f,g]of[[c.west,I-b],[I+b,c.east]])h(k,f,g,et.head,c.south);s(I-b-.2,I+b+.2,et.head-.12,et.head+.12,c.south-.14,c.south,_),s(I-N-.25,I+N+.25,W-.3,W,c.south-.22,c.south,_),e(c.north,1,N+.6,c.spring,D.ceiling),E(6.6,N+.6,c.north-.25,1,c.spring,D.ceiling,_),J(N+.6,c.north-.25,c.north,c.spring,D.ceiling,_),J(6.6,c.north-.5,c.north-.25,c.spring,D.ceiling,_);for(let f=0;f<40;f++){const g=6.6*(f/20-1),o=6.6*((f+1)/20-1);x([I+g,D.ceiling,c.north-.5],[I+o,D.ceiling,c.north-.5],[I+o,t(6.6,c.spring,o),c.north-.5],[I+g,t(6.6,c.spring,g),c.north-.5],_)}A(c.west,c.east,$.ceiling,D.ceiling,c.north,_),S(c.west,c.east,c.north-.5,c.north,D.ceiling,_)}for(const[t,e,n,a]of[[-1,c.west,T,P],[1,c.east,P,T]]){const l=(o,i,u,F)=>n(o,i,u,F,e,_);for(const[o,i]of[[D.south,c.south],[c.north,D.north]])h(n,o,i,c.spring,e);l(D.north,D.south,D.ceiling,c.spring);const r=t<0?D.west:D.east,[p,b]=t<0?[r,e]:[e,r];h(k,p,b,D.ceiling,D.south),h(A,p,b,D.ceiling,D.north),h(n,D.north,D.south,D.ceiling,r),y(p,b,D.north,D.south,D.ceiling,_);const f=(D.north+D.south)/2,g=r-t*.09;s(...[r,g].sort((o,i)=>o-i),C,8.6,f-3.6,f+3.6,B);for(const o of[D.south,D.north]){const i=o===D.south?1:-1,[u,F]=[o,o+i*1.7].sort((M,R)=>M-R);s(...[e,e-t*.12].sort((M,R)=>M-R),v,13.2,u,F,Mt),s(...[e+t*.1,e+t*2.2].sort((M,R)=>M-R),v,13.2,...[o,o-i*.12].sort((M,R)=>M-R),Mt)}for(const o of[-2.15,-4.9,-7.65,-10.4])s(...[e,e-t*.09].sort((i,u)=>i-u),v,12.9,o-.19,o+.19,_);s(...[e,e-t*.13].sort((o,i)=>o-i),12.9,13.2,D.south+1.7,c.south,_);for(const o of[c.north+.4,D.north-1.7-.3])s(...[e,e-t*.09].sort((i,u)=>i-u),v,13.2,o-.19,o+.19,_);s(...[e,e-t*.3].sort((o,i)=>o-i),c.spring-.22,c.spring,c.north,c.south,_);for(let o=c.south-.5;o>c.north;o-=.66)s(...[e,e-t*.24].sort((i,u)=>i-u),c.spring-.52,c.spring-.22,o-.13,o+.13,_)}y($.west,$.east,$.north,$.south,$.ceiling,_);for(const[t,e]of[[c.west,$.west],[$.east,c.east]])h(A,t,e,$.ceiling,c.north);h(T,$.north,$.south,$.ceiling,$.west),h(P,$.north,$.south,$.ceiling,$.east);const{centres:ct,width:Y,head:U}=bt,lt=ct.map(t=>[t-Y/2,t+Y/2]),ht=(t,e)=>[t,...lt.flat(),e];for(const[t,e,n,a,l]of[[A,$.north,$.west,$.east,$.ceiling],[k,j.south,j.west,j.east,j.ceiling]]){const r=ht(n,a);for(let p=0;p<r.length;p+=2)h(t,r[p],r[p+1],U,e);t(n,a,U,l,e,_)}for(const[t,e]of lt){T(j.south,$.north,C,U,t,B),P(j.south,$.north,C,U,e,B),y(t,e,j.south,$.north,U,B),s(t-.1,e+.1,U,U+.5,$.north-.1,$.north+.1,B),A(t,e,U+.5,U+3,$.north+.03,It);for(let n=0;n<=4;n++)s(t+(e-t)*n/4-.07,t+(e-t)*n/4+.07,U+.5,U+3,$.north,$.north+.12,B)}{const{west:t,east:e,south:n,north:a,ceiling:l}=vt;y(t,e,a,n+.4,l,_);for(const[p,b]of be)s(p-.27,p+.27,l-.07,l,b-.27,b+.27,nt),y(p-.23,p+.23,b-.23,b+.23,l-.08,pt);T(a,n+.4,C,l,t,B),P(a,n+.4,C,l,e,B);const r=et.count>>1;for(let p=-r;p<=r;p++){const b=I+p*et.pitch,f=c.south+.1;s(b-1.2,b-1.1,C,et.head,f-.12,f+.12,B),s(b+1.1,b+1.2,C,et.head,f-.12,f+.12,B);for(const g of[-1,1])at(b+g*1.1,-g,1.1,f,C,et.head-.12,et.open.includes(p),1)}}function at(t,e,n,a,l,r,p,b){const g=(u,F,M,R,G,Z)=>{const[mt,tt]=[t+e*u,t+e*F].sort((ft,ut)=>ft-ut);p?s(t-G,t+G,M,R,...[a+b*u,a+b*F].sort((ft,ut)=>ft-ut),Z):s(mt,tt,M,R,a-G,a+G,Z)};g(0,n,l+.02,r,.05,B);const o=4,i=(r-l-.9)/o;for(let u=0;u<o;u++)g(n*.3,n*.7,l+.95+i*u,l+.95+i*(u+.55),.05+.012,eo);g(n*.84,n*.9,l+.95,l+1.5,.05+.05,nt)}for(const t of Dt.open)for(const e of[-1,1])at(I+t*Dt.pitch+e*1.03,-e,1,1.55+.257*Math.max(0,Math.abs(t*Dt.pitch)-3.25),C+.05,7.55,!0,-1);{const{west:t,east:e,south:n,north:a,parapet:l}=dt,r=C-3.86,p=C+l;T(a,n,r,C,t,kt),P(a,n,r,C,e,kt),k(t,e,r,C,n,kt),s(t-.09,t,C,p,a,n,B),s(e,e+.09,C,p,a,n,B),s(t-.09,e+.09,C,p,n,n+.09,B);for(const o of[t,e])s(o-.07,o+.07,p,p+.06,a,n,nt);s(t,e,p-.06,p,a-.04,a+.02,nt);for(let o=t+.15;o<e;o+=.15)s(o-.012,o+.012,C,p,a-.02,a,ot);const b=n-a,f=3,g=(e-t)/f;x([t,C,a],[t,r,a+Math.min(b,7.6)],[e,r,a+Math.min(b,7.6)],[e,C,a],ot);for(let o=0;o<=f;o++){const i=t+g*o,u=.95;x([i-.09,C+u,a+.1],[i-.09,r+u,n-.02],[i+.09,r+u,n-.02],[i+.09,C+u,a+.1],nt)}for(const[o,i,u,F]of we)s(o,i,C+.4,C+.47,u,F,B),s(o+.12,i-.12,C,C+.4,u+.15,F-.15,ot)}for(const t of St.places){const{height:e,ring:n,reach:a}=St;Q(I,t,[[n-.05,e-.11],[n+.05,e-.11],[n+.05,e+.11],[n-.05,e+.11],[n-.05,e-.11]],32,nt);for(let l=0;l<11;l++){const r=Math.PI*2*l/11,p=I+a*Math.cos(r),b=t+a*Math.sin(r);Q(p,b,[[.24,e-.8],[.13,e-.12]],12,pt),Q(p,b,[[.135,e-.12],[.135,e+.12]],12,nt),Q(p,b,[[.13,e+.12],[.25,e+.92]],12,pt),Q(p,b,[[0,e-.8],[.24,e-.8]],12,pt)}for(let l=0;l<3;l++){const r=Math.PI*2*l/3+.4;s(I+Math.cos(r)*.5-.012,I+Math.cos(r)*.5+.012,e+.1,c.spring+c.radius-.1,t+Math.sin(r)*.5-.012,t+Math.sin(r)*.5+.012,ot)}}for(let t=0;t<ze.count;t++){const[e,n]=qe(t),a=c.south,l=16,r=(p,b,f)=>Array.from({length:l+1},(g,o)=>{const i=-Math.PI*2*o/l,u=Math.cos(i),F=Math.sin(i),M=Math.hypot(f,1-f);return[[e+p*u,n+p*F,a-b],[u*f/M,F*f/M,(f-1)/M]]});m.strip([r(.23,0,1),r(.23,.12,1),r(.17,.14,0)],nt),m.strip([r(.17,.14,.8),r(.13,.24,.5),r(0,.29,0)],pt)}for(const[t,e,n,a]of jt.places){const{height:l}=jt,r=(i,u)=>[t+n*i-Math.abs(a)*u,t+n*i+Math.abs(a)*u,e+a*i-Math.abs(n)*u,e+a*i+Math.abs(n)*u],[p,b]=[r(0,.03),r(.34,.03)],f=[Math.min(p[0],b[0]),Math.max(p[1],b[1]),Math.min(p[2],b[2]),Math.max(p[3],b[3])];s(f[0],f[1],l-.02,l+.02,f[2],f[3],ot);const[g,o]=[t+n*.3,e+a*.3];s(g-.13,g+.13,l-.19,l+.19,o-.13,o+.13,ot),S(g-.1,g+.1,o-.1,o+.1,l+.2,pt),y(g-.1,g+.1,o-.1,o+.1,l-.2,pt)}function Q(t,e,n,a,l){const r=n.map(([p,b],f)=>{const[g,o]=[n[Math.max(0,f-1)],n[Math.min(n.length-1,f+1)]],i=[o[1]-g[1],g[0]-o[0]],u=Math.hypot(...i)||1;return Array.from({length:a+1},(F,M)=>{const R=Math.PI*2*M/a,G=Math.cos(R),Z=Math.sin(R);return[[t+p*G,b,e+p*Z],[G*i[0]/u,i[1]/u,Z*i[0]/u]]})});m.strip(r,l)}{const{west:t,east:e,south:n,north:a,ceiling:l}=j;y(t,e,a,n,l,_),h(T,a,n,l,t,j.level-.02),h(P,a,n,l,e,j.level-.02);const r=2.32,p=Math.floor((e-t)/r),b=(t+e)/2-p*r/2;for(let o=0;o<=p;o++){const i=b+o*r;if(o%2===0&&s(i-.22,i+.22,l-.8,l,a,n,_),lt.some(([M,R])=>i>M-.35&&i<R+.35)||s(i-.36,i+.36,v,l-.8,n-.16,n,to),s(i-.3,i+.3,7.6,l,a,a+.2,_),o===p)break;const u=i+.485,F=i+r-.485;for(const[M,R]of[[a+.05,!0],[n-.05,!1]])if(!(!R&&lt.some(([G,Z])=>F>G&&u<Z))){(R?A:k)(u,F,9.9,12.7,M,It);for(let G=0;G<=3;G++){const Z=u+(F-u)*G/3;s(Z-.03,Z+.03,9.9,12.7,M-.05,M+.05,B)}for(let G=0;G<=4;G++)s(u,F,9.9+.7*G-.025,9.9+.7*G+.025,M-.04,M+.04,B)}}for(let o=0;o<it.count;o++)for(const i of it.rows){const u=Pe(o),{height:F,half:M}=it;s(u-M,u+M,F,F+.12,i-.2,i+.2,ot),y(u-M+.04,u+M-.04,i-.17,i+.17,F-.01,pt);for(const R of[-M+.1,M-.1])s(u+R-.01,u+R+.01,F+.1,l,i-.01,i+.01,ot)}s(-4.42,3.32,7.8,9.89,a,a+.4,ot);const f=[t,...wt.flatMap(o=>[o.west,o.east]),e],g=wt[0].ceiling;for(let o=0;o<f.length;o+=2)h(A,f[o],f[o+1],g,a+.06,j.level-.02),k(f[o],f[o+1],3.4,g,a-.24,rt);A(t,e,g,l,a,_),k(t,e,g,15.3,a-.24,rt),S(t,e,a-.24,a,15.3,rt);for(let o=0;o<=p;o++){const i=b+o*r;if(s(i-.26,i+.26,9.7,15,a-.38,a-.24,rt),o===p)break;s(i+.62,i+r-.62,14.36,14.86,a-.3,a-.24,rt),s(i+.76,i+r-.76,14.46,14.76,a-.34,a-.3,rt),s(i+.4,i+r-.4,10.52,10.7,a-.4,a-.24,rt),k(i+.485,i+r-.485,10.7,14.1,a-.26,It);for(let u=0;u<=3;u++){const F=i+.485+1.35*u/3;s(F-.03,F+.03,10.7,14.1,a-.31,a-.25,B)}for(let u=0;u<=5;u++)s(i+.485,i+r-.485,10.68+.68*u,10.72+.68*u,a-.3,a-.25,B)}s(t,e,8.35,9.7,a-.4,a-.24,rt),s(t,e,15,15.3,a-.5,a-.24,rt)}for(const t of wt){const{west:e,east:n,south:a,north:l,head:r,ceiling:p}=t,b=j.level;y(e,n,l,a,p,_),S(e,n,l,a,p+.2,Ot);for(const f of[l,a]){s(e,n,r,p+.2,f-.1,f+.1,Ot);for(const[g,o]of ke(t)){X(g,o,b,r,f);for(const i of[g,o])s(i-.04,i+.04,b,r,f-.05,f+.05,ot)}for(const g of t.doors)for(const o of[-1,1])X(...[g+o*t.clear/2,g+o*t.clear].sort((i,u)=>i-u),b+.04,r,f+.07)}for(const f of[e,n]){T(l,a,b,p,f+.02,xt,q.quad),P(l,a,b,p,f-.02,xt,q.quad);for(let g=l;g<=a;g+=(a-l)/4)s(f-.05,f+.05,b,p,g-.04,g+.04,ot)}}function X(t,e,n,a,l){A(t,e,n,a,l,xt,q.quad),k(t,e,n,a,l,xt,q.quad)}const st=({ids:t,position:e})=>n=>n.some(a=>t[a]===rt||e[3*a+2]<j.north-.1);return{...Qe(m),solid:Vt(m,st(m)),clear:Vt(q,st(q))}}const ao=`
attribute float finish;attribute vec2 lit;uniform vec3 colours[15];uniform vec2 lightSize;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind;
flat varying float reached;
uniform highp sampler2DShadow sunDepth;uniform mat4 sunMatrix;uniform vec2 sunScroll;uniform vec3 sunParams;


float freeWindow(float u,float y){
vec3 p=vec3(140.5+.998542*u+.053974*1.6,y,395.5-.053974*u+.998542*1.6);
vec3 q=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
if(sunParams.z<=0.||max(abs(q.x-.5),abs(q.y-.5))>.49)return 1.;
q.xy+=sunScroll;
return texture(sunDepth,q);
}
void main(){at=position;
reached=.2*(freeWindow(-3.2,10.4)+freeWindow(2.7,10.4)+freeWindow(-.24,13.)+freeWindow(-3.2,15.6)+freeWindow(2.7,15.6));facing=normal;tone=colours[int(finish+.5)];kind=finish;spot=lit/lightSize;
vec4 world=modelMatrix*vec4(position,1.);P=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,so=`

float bars(float x,float pitch,float wide,float blur){
float n=wide/pitch,a=(x+.5*(blur+wide))/pitch,b=(x+.5*(wide-blur))/pitch;
return 1.-(floor(a)+min(fract(a)/n,1.)-floor(b)-min(fract(b)/n,1.))*n*pitch/blur;
}
float arch(vec2 q,float blur){
float d=max(length(vec2(q.x,max(0.,q.y-13.45)))-5.5,8.6-q.y);
return 1.-smoothstep(-.5*blur,.5*blur,d);
}
float panes(vec2 q,float blur){
float open=arch(q,blur);
if(open<=0.)return 0.;
open*=smoothstep(-.5*blur,.5*blur,max(abs(q.x),abs(q.y-10.37))-1.);
return open*bars(q.x,.354,.035,blur)*bars(q.x,1.062,.2,blur)*bars(q.y-8.42,.536,.04,blur)*bars(q.y-8.5,1.072,.08,blur);
}`,no=m=>m.map(q=>q.toFixed(3)).join(","),ro=m=>[0,1,10].includes(m)?1:m===2?2:3,io=`
precision highp sampler2DArray;
uniform bool daylight;
uniform sampler2DArray baked;uniform sampler2D minerals;
uniform float peaks[22];uniform vec4 sunLayers,sunShares;

uniform vec3 sunAt,eyeAt;uniform float haze,used;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind,reached;
${ge}
${ve}
${so}
float stored(float layer){float v=texture(baked,vec3(spot,layer)).r;return v*v*peaks[int(layer)];}
float edge(float d,float blur){return smoothstep(-.5*blur,.5*blur,d);}



float pastHouses(vec3 p){
if(sunParams.z<=0.)return 1.;
vec3 q=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
if(max(abs(q.x-.5),abs(q.y-.5))>.49)return 1.;
q.xy+=sunScroll;vec3 d=vec3(vec2(.34,.17)*sunParams.x,0.);
return .5*(texture(sunDepth,q+d)+texture(sunDepth,q-d));
}

float sunPatch(vec3 p,vec3 n){
float f=dot(n,sunAt);
if(f<=0.||sunAt.z<=.03||sunAt.y<=.01||p.z>1.)return 0.;

if(p.z>-1.32&&p.y<7.5)return 0.;
float t=(1.05-p.z)/sunAt.z;
vec3 q=p+sunAt*t;
float x=q.x+.24,soft=max(.012,.0095*t);
if(abs(x)>5.7||q.y<8.3||q.y>19.2)return 0.;
float open=1.;

if(p.z<-1.3){
vec3 c=p+sunAt*(-1.3-p.z)/sunAt.z;
open*=edge(c.y-8.9,soft)*edge(7.-length(vec2(c.x+.24,max(0.,c.y-13.45))),soft);
}
float u=p.x+.24;
if(abs(u)>9.03&&p.z>-30.02){
vec3 c=p+sunAt*(sign(u)*9.-u)/sunAt.x;
open*=edge(c.z+26.5,soft)*edge(-12.5-c.z,soft)*edge(13.7-c.y,soft);
}else if(p.z<-30.02){
vec3 c=p+sunAt*(-30.-p.z)/sunAt.z;
open*=edge(8.-abs(c.x+.24),soft)*edge(12.6-c.y,soft);
if(p.z<-36.){
c=p+sunAt*(-36.4-p.z)/sunAt.z;
float middle=c.x+.24;middle-=4.9*clamp(floor(middle/4.9+.5),-1.,1.);
open*=edge(1.65-abs(middle),soft)*max(edge(8.9-c.y,soft),.7*edge(c.y-9.4,soft)*edge(11.9-c.y,soft)*bars(middle,.85,.14,soft));
}
}
if(open<=0.)return 0.;

vec3 low=(vec3(-2.19,4.22,-9.24)-p)/sunAt,high=(vec3(4.19,5.33,-3.41)-p)/sunAt,near=min(low,high),far=max(low,high);
float in0=max(near.x,max(near.y,near.z)),out0=min(far.x,min(far.y,far.z));
bool within=p.x>-2.12&&p.x<4.12&&p.z>-9.22&&p.z<-3.48;
if(!within&&in0>.02&&in0<out0)return 0.;
if(within&&p.y<4.2){
vec3 c=p+sunAt*(5.3-p.y)/sunAt.y;
open*=edge(-3.5-c.z,soft)*edge(c.x+2.1,soft)*edge(4.1-c.x,soft);
}
open*=panes(vec2(x,q.y),soft);
if(open<=.002)return 0.;

vec2 ground=vec2(140.5,395.5)+mat2(.998542,-.053974,.053974,.998542)*vec2(q.x,1.5+.2*sunAt.z);
return f*open*pastHouses(vec3(ground.x,q.y+.2*sunAt.y,ground.y));
}


vec3 mirrored(vec3 p,vec3 r,vec3 sky,float level){
bool back=p.z<-36.2,arm=p.z<-12.5&&p.z>-26.5;
float side=back?33.5:arm?17.6:p.z<-30.?8.:9.;
float wall=min((side-(p.x+.24)*sign(r.x))/max(1e-3,abs(r.x)),r.z>0.?((back?-36.9:-1.3)-p.z)/max(1e-3,r.z):((back?-52.5:-36.)-p.z)/min(-1e-3,r.z));
float height=p.y+r.y*wall,blur=.12+.045*wall;
vec3 seen=mix(vec3(.13,.17,.15),vec3(.80,.72,.55),edge(height-5.4,blur))*level;
if(r.z>0.&&!back){
float t=(1.05-p.z)/r.z;vec3 q=p+r*t;
seen=mix(seen,sky,panes(vec2(q.x+.24,q.y),.15+.03*t)*edge(9.-abs((p+r*(-1.3-p.z)/r.z).x+.24),.3));
}
if(r.z<0.){

float t=((back?-52.5:-35.9)-p.z)/r.z,soft=.2+.045*t;vec3 q=p+r*t;
float x=q.x+(back?.2:.24),open;
if(back)open=edge(q.y-9.9,soft)*edge(12.7-q.y,soft)*bars(x+1.16,2.32,.97,soft);
else{x-=4.9*clamp(floor(x/4.9+.5),-1.,1.);open=edge(1.7-abs(x),soft)*edge(q.y-9.4,soft)*edge(11.9-q.y,soft)*.8;}
seen=mix(seen,sky*.85,open);
}
vec3 lamp=daylight?vec3(1.05,1.,.9):vec3(4.6,3.5,2.1);
float middles[3]=float[3](${no(St.places)});
for(int i=0;i<3;i++){
vec3 c=vec3(-.24,${St.height.toFixed(2)},middles[i])-p;
float t=dot(c,r);
if(t<=0.||back)continue;
vec3 miss=r*t-c;float soft=.25+.045*t;
float ring=length(miss.xz)-1.3;
seen=mix(seen,lamp,(daylight?.35:.85)*(1.-smoothstep(.12,.45+soft,abs(ring)))*(1.-smoothstep(.5,1.+soft,abs(miss.y))));
}
if(back){
float t=(${it.height.toFixed(2)}-p.y)/max(.02,r.y),soft=.1+.045*t;vec3 q=p+r*t;
float row=min(abs(q.z-(${it.rows[0].toFixed(2)})),abs(q.z-(${it.rows[1].toFixed(2)})));
float x=abs(mod(q.x+.2+${(it.pitch/2).toFixed(2)},${it.pitch.toFixed(2)})-${(it.pitch/2).toFixed(2)});
seen=mix(seen,lamp,(daylight?.3:.9)*edge(.2-row,soft)*edge(${it.half.toFixed(2)}-x,soft)*min(1.,.4/soft));
}
return seen;
}

vec3 outdoors(vec3 n,vec3 view){
float facing=max(dot(n,sunVector),0.),sun=facing*min(citySun(P,n,1.),pastHouses(P+n*sunParams.y));
sunHit=sunUsed=sun;
float grain=texture2D(minerals,vec2(at.x+at.z,at.y)/3.1).r-.5,wash=texture2D(minerals,vec2(at.x*.21,at.y*.017)).r-.5;
vec3 r=reflect(-view,n);
if(kind==9.||kind==14.){
vec3 sky=horizonColor(vec3(r.x,abs(r.y),r.z));
return daylight?mix(vec3(.10,.13,.15),sky,.42+.4*pow(1.-max(0.,dot(n,view)),3.)):vec3(1.,.76,.46)*(.62+.2*grain)+.1*sky;
}
vec3 c=tone;
if(kind==12.){


c=mix(c,vec3(.60,.575,.54),edge(at.y-8.34,.02)*edge(9.72-at.y,.02));
c*=1.+.10*grain+.09*wash-.13*edge(8.34-at.y,.8)*edge(at.y-7.4,.8);
c*=.82+.18*smoothstep(3.9,6.,at.y);
}else c*=1.+.2*grain;
c*=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.40):vec3(.35,.47,.72)+vec3(.85,.56,.28)*(.25+.75*exp(-.35*abs(at.y-7.)));
return c;
}
#ifdef CLEAR


void paint(){
vec3 n=normalize(facing),view=normalize(eyeAt-at),eye=cameraPosition-P;
if(dot(n,view)<0.)n=-n;
if(at.z<-52.62){
vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x),r=reflect(-normalize(eye),N);
vec3 seen=horizonColor(vec3(r.x,abs(r.y),r.z));
gl_FragColor=vec4(airlight(eye,daylight?tone*.7+.2*seen:tone*vec3(.40,.45,.5)),.2);
return;
}
vec3 r=reflect(-view,n);
float bare=1.-max(0.,dot(n,view));
vec3 glow=daylight?skyLight*vec3(.93,.98,1.04)*1.2:vec3(.10,.13,.20);
vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*.62);
gl_FragColor=vec4(inAir(eye,shown(seen*min(.55,.06+.7*pow(bare,4.)))),.10+.6*pow(bare,4.));
}
#else
void paint(){
vec3 n=normalize(facing),view=normalize(eyeAt-at);
if(dot(n,view)<0.)n=-n;
vec3 eye=cameraPosition-P;
#if PART==0
vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x);
gl_FragColor=vec4(airlight(eye,outdoors(N,normalize(eye))),1.);
#else
vec3 sky=skyLight*vec3(.93,.98,1.04),light,shade;
float direct=0.,steady;
if(daylight){
steady=stored(0.)*GAIN;
float round=dot(sunShares,vec4(stored(sunLayers.x),stored(sunLayers.y),stored(sunLayers.z),stored(sunLayers.w)));
direct=sunPatch(at,n);
light=sky*steady+sunLight*vec3(1.,.93,.82)*(round*reached*SUNGAIN)+vec3(1.,.82,.56)*stored(1.)*LAMPS*mix(.16,.5,smoothstep(-33.,-38.,at.z));
}else{
steady=stored(1.)*LAMPS;
light=vec3(1.,.80,.53)*steady+vec3(.20,.27,.40)*stored(0.)*GAIN*.35;
}


light*=1.24/(.42+max(light.r,max(light.g,light.b)))*used*(1.-.14*reached*float(daylight));

light+=sunLight*vec3(1.,.93,.80)*direct*1.7;
vec3 c=tone;
float far=length(eyeAt-at),near=1.-smoothstep(14.,45.,far);
vec3 w=abs(n);
vec2 flat2=w.y>.7?at.xz:w.x>w.z?at.zy:at.xy;
float grain=texture2D(minerals,flat2/2.3).r-.5,cloud=texture2D(minerals,flat2/19.).r-.5;
float mirror=0.;vec3 glossy=n;
#if PART==1
if(kind==10.){


bool bow=at.z>-1.4;
vec2 q=bow?vec2(atan(at.y-13.45,at.x+.24)*22.,at.z*4.76+n.z*length(vec2(at.x+.24,at.y-13.45))*4.76):vec2((w.x>w.z?at.z:at.x)/.21,at.y/.29);
q.x+=.5*mod(floor(q.y),2.);
vec2 cell=fract(q)-.5,aa=fwidth(q);
float r2=dot(cell*vec2(2.3,2.05),cell*vec2(2.3,2.05)),fade=1.-smoothstep(.3,.9,max(aa.x,aa.y));
vec2 slope=cell*exp(-r2*1.6)*4.2;
vec3 side=w.x>w.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
vec3 to=normalize((daylight?vec3(-.24,13.5,1.):vec3(-.24,13.1,-15.))-at);
float bump=dot(slope,vec2(bow?.2:dot(side,to),to.y));
c*=1.+fade*(bump*.42-.14*smoothstep(.7,1.6,r2))+.05*grain;
}else if(kind<1.5){

c*=1.+.04*grain*near+.05*cloud;
c*=mix(.93,1.,smoothstep(5.4,7.2,at.y));
if(kind>.5&&w.y+w.x>.5){

float along2=atan(at.x+.24,at.y-14.2)*9./1.18,bay=(-1.3-at.z)/1.9133;
float aa=max(.001,fwidth(along2)),d=abs(fract(along2+.5*mod(floor(bay),2.))-.5),b=abs(fract(bay*3.)-.5),ab=max(.001,fwidth(bay*3.));
c*=1.-.13*(1.-smoothstep(.012,.03+aa,d))*(1.-smoothstep(.2,.7,aa))-.06*smoothstep(.485-ab,.5,b)*(1.-smoothstep(.2,.7,ab));
}
}
#elif PART==2
{
vec2 slab=at.xz/.6,cell=floor(slab),cut=abs(fract(slab)-.5),aa=max(vec2(.001),fwidth(slab));
float each=textureLod(minerals,(cell+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*1.7).r-.5;
vec2 line=smoothstep(.5-.004-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.25,.8,max(aa.x,aa.y)));

float worn=exp(-pow((at.x+.24-.9*sin(at.z*.13))/3.4,2.))*(.75+.5*cloud);
c*=1.+.12*each+.22*speck*near+.08*cloud+.06*worn;
c*=1.-.26*joint;
mirror=(1.-.8*joint)*(1.-.35*worn)*(.85+.5*cloud);
glossy=normalize(n+vec3(.010*each+.010*cloud,0.,.010*(each*7.-floor(each*7.)-.5)+.012*grain*near));
}
#else
if(kind<3.5){

vec2 brick=vec2(flat2.x/.11,at.y/.235),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5;
vec2 line=smoothstep(.46-aa,vec2(.5),cut);
float fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
c*=1.+(.7*each-.45*max(line.x,line.y))*fade+.2*cloud;
mirror=.55*(1.-max(line.x,line.y)*fade);glossy=normalize(n+vec3(.03*each,.04*each,.03*each)*fade);
}else if(kind<4.5){
bool upright=w.y<.7&&kind>0.;
float streak=texture2D(minerals,upright?vec2(flat2.x*.9,at.y*.045):vec2(flat2.y*.9,flat2.x*.045)).r-.5,fine=texture2D(minerals,upright?vec2(flat2.x*4.3,at.y*.11):vec2(flat2.y*4.3,flat2.x*.11)).r-.5;
c*=1.+.75*streak+.35*fine*near;
mirror=.35;glossy=normalize(n+vec3(.02*fine));
}else if(kind<5.5){mirror=2.;}
else if(kind==7.&&at.y<4.2&&at.z>-9.3&&at.z<-1.5&&n.y>.3){

float step=fract((at.z+9.2)/.4),rib=abs(fract(at.x/.045)-.5);
c=mix(vec3(.05),vec3(.24,.245,.25)*(1.-.35*smoothstep(.25,.4,rib)*near),smoothstep(.04,.12,step))*(.7+.6*step);
}else if(kind>7.5&&kind<8.5){
vec2 brick=vec2(flat2.x/.26,at.y/.075);brick.x+=.5*mod(floor(brick.y),2.);
vec2 aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
vec2 line=smoothstep(vec2(.47,.42)-aa,vec2(.5),cut);
c*=1.+fade*.5*each+.2*grain*near;
c=mix(c,vec3(.45,.42,.38),.55*fade*max(line.x,line.y));
}
#endif
vec3 glow=sky*1.2;
if(!daylight)glow=vec3(.10,.13,.20);
c*=light;
if(kind==6.)c=daylight?vec3(.98,.94,.84)*(.78+.3*min(1.,steady)):vec3(1.34,1.13,.80);
else if(kind==9.)c=(daylight?vec3(.90,.96,1.)*sky:vec3(.09,.12,.19))*(.93+.2*cloud);
else if(kind==14.){c=vec3(.03,.035,.035);mirror=2.2;}
#if PART!=1
if(mirror>0.){
vec3 r=reflect(-view,glossy);
float bare=1.-max(0.,dot(glossy,view)),shine=mirror*(.045+.62*pow(bare,4.));
vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*(.30+.45*min(1.,dot(light,vec3(.33)))));
if(kind==5.)c=c*.45+seen*tone*1.1;
else c=mix(c,seen,min(.55,shine));
}
#endif
#ifdef HAZE


if(daylight&&sunAt.z>.05&&sunAt.y>.02){
vec3 to=eyeAt-at;float sum=0.;
for(int i=0;i<8;i++){
vec3 p=at+to*((float(i)+.5)/8.);
if(p.z>1.||p.z<-36.||abs(p.x+.24)>9.)continue;
vec3 q=p+sunAt*(1.05-p.z)/sunAt.z;
sum+=arch(vec2(q.x+.24,q.y),1.6);
}
c+=sunLight*vec3(1.,.9,.74)*haze*sum*min(30.,far)/8.;
}
#endif
gl_FragColor=vec4(inAir(eye,shown(c)),1.);
#endif
}
#endif

void main(){paint();}`,co=[[.8,.72,.55],[.79,.715,.56],[.43,.42,.405],[.1,.16,.135],[.34,.19,.105],[.66,.49,.21],[1,.95,.84],[.09,.1,.1],[.36,.2,.15],[.8,.86,.9],[.82,.74,.57],[.3,.22,.16],[.555,.445,.365],[.62,.72,.74],[.13,.17,.19]],lo={GAIN:"22.",LAMPS:"2.4",SUNGAIN:"26.",HAZE:!0};async function Jt(m){const q=await ye("/great-hall-light.bin");if(!q.ok)throw Error("Light of the station hall unavailable");const x=await q.blob(),{width:k,height:A,lengths:T}=At,P=new he(null,k,A,T.length);P.format=fe,P.minFilter=P.magFilter=ue,P.source.dataReady=!1,P.needsUpdate=!0;let S=0;for(const[y,s]of T.entries()){const v=await createImageBitmap(x.slice(S,S+=s,"image/webp"),{premultiplyAlpha:"none",colorSpaceConversion:"none"});await Ge(),m.copyTextureToTexture(new de(v),P,null,new yt(0,0,y)),v.close()}return P}const Yt=Math.PI/180;function Kt(m,q){let x=0;for(;x<m.length-2&&q>m[x+1];)x++;return[x,Math.min(1,Math.max(0,(q-m[x])/(m[x+1]-m[x])))]}function ho(m,q){const x=[];for(let k=0;k<m.length;k+=3)q(m[k])&&x.push(m[k],m[k+1],m[k+2]);return new m.constructor(x)}function fo(m,q){const x=new pe,k=new yt;for(const A of q)x.expandByPoint(k.fromArray(m,3*A));return x.getBoundingSphere(new me)}async function Do(m,q,x){const k=new ne,{solid:A,clear:T}=oo(),P=await Jt(m);k.position.set(Lt.x,0,Lt.z),k.rotation.y=Lt.yaw,k.updateMatrixWorld(!0);const S={daylight:Fe,minerals:_e,...xe,colours:{value:co.map(z=>new yt(...z))},baked:{value:P},lightSize:{value:new ce(At.width,At.height)},peaks:{value:At.peaks},sunLayers:{value:new _t(2,2,2,2)},sunShares:{value:new _t},sunAt:{value:new yt(0,1,0)},eyeAt:{value:new yt},haze:{value:.007},used:{value:1}},y=[];for(const[z,L]of[[A,{PART:[0,1,2,3]}],[T,{CLEAR:[!1,!0]}]]){const{position:V,normal:E,lit:J,ids:K,index:H,inner:O}=z,N=z===T,W={position:new gt(V,3),normal:new gt(E,3,!0),lit:new gt(J,2),finish:new gt(K,1)},ct=H.subarray(0,O),Y=H.subarray(O);for(const[U,lt]of Object.entries(L))for(const ht of lt){const at=ht?N?ct:ho(ct,t=>ro(K[t])===ht):Y,Q={[U]:N||ht};if(!at.length)continue;const X=new re;for(const t in W)X.setAttribute(t,W[t]);X.setIndex(new gt(at,1)),X.boundingSphere=fo(V,at);const st=new Xt(X,new Qt({vertexShader:ao,fragmentShader:io,uniforms:S,defines:{...lo,...Q},transparent:N,depthWrite:!N,side:ie}));ht&&y.push(st),k.add(st)}}const s=Je(),v=[...k.children];k.add(s.mesh),await je(m,k.children,q,1,x);const h=new le().copy(k.matrixWorld).invert();let d="";const w=He({bring:async()=>{S.baked.value=await Jt(m)},drop:()=>S.baked.value.dispose()});return{group:k,lit:(z,L)=>w.there(z,L),open(){Ne([Ht]),Wt({...Le,people:We()})},update(z){s.update(S.eyeAt.value.copy(z).applyMatrix4(h));const{x:L,y:V,z:E}=S.eyeAt.value,J=Math.max(E-.5,-56-E,Math.abs(L)-34,V-23),K=J<=0||V<45&&(E>0?E<190:E<-50&&E>-170);for(const a of y)a.visible=K;S.used.value=1-.38*Math.min(1,Math.max(0,J/7));const[H,O,N]=Ie.sunRay.value,W=`${H},${O},${N}`;if(W===d)return;d=W;const{x:ct,y:Y,z:U}=S.sunAt.value.set(H,O,N).transformDirection(h),lt=Math.atan2(ct,U)/Yt,ht=Math.asin(Math.min(1,Y))/Yt,[at,Q]=Kt(Se,lt),[X,st]=Kt(Nt,ht),t=Nt.length,e=(a,l)=>2+a*t+l;S.sunLayers.value.set(e(at,X),e(at,X+1),e(at+1,X),e(at+1,X+1));const n=Math.min(1,Math.max(0,(88-Math.abs(lt))/24))*Math.min(1,Math.max(0,(ht+1)/4));S.sunShares.value.set((1-Q)*(1-st),(1-Q)*st,Q*(1-st),Q*st).multiplyScalar(n)},release(){Wt(),Ce([Ht]),w.end();for(const{geometry:z,material:L}of v)z.dispose(),L.dispose();s.release()}}}export{Do as greatHall};
