import{co as oe,a8 as Qt,ac as Xt,b0 as ae,cp as se,g as yt,ab as gt,aa as ne,D as re,V as Rt,a9 as ie,M as ce,bN as le,bc as he,K as fe,cb as ue,cI as de,ck as pe}from"./core-BkOVT5Ga.js";import{b as me,d as ge,e as ve,g as xe}from"./kauppatori-C8aQz7XX.js";import{d as j,c as bt,p as wt,n as c,b as I,e as D,g as C,r as $,l as ye,h as ut,j as be,k as Lt,m as we,o as jt,q as it,u as ze,v as ke,x as Me,i as et,y as Ae,z as vt,f as Ct,A as qe,s as At,B as Nt,C as Pe,D as Se}from"./great-hall-_Rq4M2Pa.js";import{N as Le,b as De,s as Fe}from"./three-B0yUZc18.js";import{b as Ie,r as $e,e as Te,a as Gt}from"./rail-feed-BNSJtgjk.js";import{aj as Dt,cO as _e,cP as Re,bh as je,bg as Ce,c$ as Ht,aU as Ne}from"./index-D1hIROYf.js";import{a as Ge}from"./hall-folk-zxqxhS-3.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./coach-_CHf2vE4.js";import"./platform-profile-hGgZhnVH.js";import"./fleet-buffers-D9Jdkqx0.js";import"./vehicle-datum-BI5ijPIe.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";import"./street-life-CqPZC9zx.js";import"./walk-cycle-Z5atAvZa.js";import"./street-random-BXc0GSDN.js";const He=1024,Ue=784,We=[78906,70406,42310,43458,45592,48536,43650,44278,48298,47914,72268,63698,50468,46164,44470,44286,47802,47832,42398,43332,45540,48218],Be=[.64308,1.3601,.11323,.097508,.069711,.039848,.16031,.11903,.072395,.048304,.079441,.039132,.050869,.061328,.16036,.11958,.07189,.051256,.11349,.097374,.069957,.040399],qt={width:He,height:Ue,lengths:We,peaks:Be},zt={u:-.55,y:8.86,wide:7.5,high:1.9},$t={wide:1600,high:406},Tt=2,Pt=8,Ut=38,Ee=75;function Oe(m,P){return!m||P-m.received>Te?[]:m.rows.filter(y=>y.at>P-45e3).slice(0,Tt*Pt).map(y=>({time:Gt(y.scheduled,P),late:!y.cancelled&&y.delay>0?"~"+Gt(y.at,P):"",label:y.label,to:y.destination,track:y.cancelled?"":y.track,cancelled:y.cancelled}))}function Wt(m,P){const{wide:y,high:z}=$t,A=y/Tt,T=(z-Ut)/Pt;m.fillStyle="#0b1420",m.fillRect(0,0,y,z);const q=(S,b,s,v,l,d="left",x=400)=>{m.font=`${v>=28?600:400} ${v}px Arial`,m.textAlign=d,m.fillStyle=l,m.fillText(S,b,s,x)};m.textBaseline="middle";for(let S=0;S<Tt;S++){const b=S*A;for(const[s,v,l]of[["Lähtee  Departs",22],["Juna  Train",226],["Määränpää  To",356],["Raide  Track",A-24,"right"]])q(s,b+v,20,18,"#8fa6bd",l);for(let s=0;s<Pt;s++){const v=Ut+(s+.5)*T,l=P[S*Pt+s];if(s%2&&(m.fillStyle="#121f2f",m.fillRect(b+8,v-T/2,A-16,T)),!l)continue;const d=l.cancelled?"#8a97a5":"#f3f7fb";q(l.time,b+22,v,32,d,"left",96),l.cancelled?q("Peruttu",b+122,v,24,"#ff8a70","left",96):l.late&&q(l.late,b+122,v,27,"#ffcf57","left",98),q(l.label,b+226,v,32,d,"left",122),q(l.to,b+356,v,32,d,"left",A-356-80),q(l.track,b+A-24,v,32,d,"right",60)}}}function Ve(){const m=document.createElement("canvas");m.width=$t.wide,m.height=$t.high;const P=m.getContext("2d"),y=new oe(m);y.anisotropy=4,Wt(P,[]);const z=new Qt({uniforms:{picture:{value:y}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb*1.04+.012,1.);}"}),A=new Xt(new ae(zt.wide,zt.high),z);A.position.set(zt.u,zt.y,j.north+.42);let T="[]",q=-1/0,S=-1/0,b;const s=new AbortController;return{mesh:A,update(v){const l=Date.now();if(A.visible=v.z>j.north&&v.distanceTo(A.position)<Ee,!A.visible||document.hidden||(l-q>Ie&&(q=l,$e.board(s.signal).then(k=>{b=k,S=-1/0}).catch(()=>{})),l-S<5e3))return;S=l;const d=Oe(b,l),x=JSON.stringify(d);x!==T&&(T=x,Wt(P,d),y.needsUpdate=!0,Le())},release(){s.abort(),y.dispose(),z.dispose(),A.geometry.dispose()}}}const Je=1024;function Bt(m,P=.16){const y=[],z=[],A=[],T=[],q=[],S=[],b=(l,d,x)=>(y.push(...l),z.push(...d),A.push(x),A.length-1),s=(l,d)=>Math.hypot(l[0]-d[0],l[1]-d[1],l[2]-d[2]);function v(l,d,x){const k=m[x]??P,L=H=>H.reduce((O,G,W)=>O+(W?s(G[0],H[W-1][0]):0),0),U=Math.max(...l.map(L)),J=Math.max(...l[0].map((H,O)=>L(l.map(G=>G[O])))),K=H=>Math.max(2,Math.min(250,Math.ceil(H/k)+1)),X={w:K(U),h:K(J),rows:l,first:d,id:x};q.push(X),l.forEach((H,O)=>H.forEach((G,W)=>S.push([X,W/(H.length-1),O/(l.length-1)])))}return{position:y,normal:z,ids:A,index:T,charts:q,spot:S,quad(l,d,x,k,L){const U=d.map((Q,B)=>Q-l[B]),J=k.map((Q,B)=>Q-l[B]),K=[U[1]*J[2]-U[2]*J[1],U[2]*J[0]-U[0]*J[2],U[0]*J[1]-U[1]*J[0]],X=Math.hypot(...K)||1,H=K.map(Q=>Q/X);v([[[l,H],[d,H]],[[k,H],[x,H]]],A.length,L);const[O,G,W,pt]=[l,d,k,x].map(Q=>b(Q,H,L));T.push(O,G,pt,O,pt,W)},strip(l,d){v(l,A.length,d);const x=l.map(k=>k.map(([L,U])=>b(L,U,d)));for(let k=1;k<x.length;k++)for(let L=1;L<x[k].length;L++)T.push(x[k-1][L-1],x[k][L-1],x[k][L],x[k-1][L-1],x[k][L],x[k-1][L])}}}function Ze(m){const P=(b,s,v,l,d,x,k=m)=>k([s,v,d],[b,v,d],[b,l,d],[s,l,d],x),y=(b,s,v,l,d,x,k=m)=>k([b,v,d],[s,v,d],[s,l,d],[b,l,d],x),z=(b,s,v,l,d,x,k=m)=>k([d,v,s],[d,v,b],[d,l,b],[d,l,s],x),A=(b,s,v,l,d,x,k=m)=>k([d,v,b],[d,v,s],[d,l,s],[d,l,b],x),T=(b,s,v,l,d,x,k=m)=>k([b,d,l],[s,d,l],[s,d,v],[b,d,v],x),q=(b,s,v,l,d,x,k=m)=>k([b,d,v],[s,d,v],[s,d,l],[b,d,l],x);function S(b,s,v,l,d,x,k,L=m){P(b,s,v,l,d,k,L),y(b,s,v,l,x,k,L),A(d,x,v,l,b,k,L),z(d,x,v,l,s,k,L),T(b,s,d,x,l,k,L),q(b,s,d,x,v,k,L)}return{north:P,south:y,east:z,west:A,up:T,down:q,box:S}}function Ke({charts:m}){let P=0,y=0,z=0;for(const A of[...m].sort((T,q)=>q.h-T.h||q.w-T.w))P+A.w>Je&&(P=0,y+=z,z=0),Object.assign(A,{x:P,y}),P+=A.w,z=Math.max(z,A.h);return{charts:m,lightHeight:Math.ceil((y+z)/4)*4}}function Et({position:m,normal:P,ids:y,index:z,spot:A},T=()=>!1){const q=new Float32Array(y.length*2);A.forEach(([{x:s=0,y:v=0,w:l,h:d},x,k],L)=>{q[2*L]=s+.5+x*(l-1),q[2*L+1]=v+.5+k*(d-1)});const S=[],b=[];for(let s=0;s<z.length;s+=3){const v=z.slice(s,s+3);(T(v)?b:S).push(...v)}return{lit:q,inner:S.length,position:new Float32Array(m),normal:Int8Array.from(P,s=>Math.round(s*127)),ids:Uint8Array.from(y),index:new(y.length>65535?Uint32Array:Uint16Array)([...S,...b])}}const St={plaster:0,vault:1,floor:2,tile:3,wood:4,brass:5,lamp:6,iron:7,brick:8,window:9,relief:10,copper:11,outside:12,glass:13,pane:14},{floor:Qe,plaster:R,vault:Ft,tile:kt,wood:E,brass:nt,lamp:dt,iron:ot,brick:Xe,window:It,relief:Mt,copper:Ot,outside:rt,glass:xt,pane:Ye}=St,Vt={[Qe]:.14,[dt]:1e9,[xt]:1e9};function to(){const m=Bt(Vt),P=Bt(Vt),{quad:y}=m,{north:z,south:A,east:T,west:q,up:S,down:b,box:s}=Ze(y),v=5.4,l=(t,e,n,a,h,r=C)=>{t(e,n,r,v,h,kt),t(e,n,v,a,h,R)},d=(t,e,n,a)=>S(t,e,n,a,C,St.floor);d(c.west,c.east,c.north,ut.north),d(c.west,ut.west,ut.north,c.south),d(ut.east,c.east,ut.north,c.south),d(ut.west,ut.east,ut.south,c.south),d(D.west,c.west,D.north,D.south),d(c.east,D.east,D.north,D.south),d($.west,$.east,$.north,$.south);for(const t of bt.centres)d(t-bt.width/2,t+bt.width/2,j.south,$.north);d(vt.west,vt.east,vt.north,vt.south+.35),y([j.west,Ct(j.south),j.south],[j.east,Ct(j.south),j.south],[j.east,j.level,j.north],[j.west,j.level,j.north],St.floor);for(const{west:t,east:e,north:n}of wt)S(t,e,n-.3,j.north,j.level,St.floor);const x=40,k=(t,e,n)=>[I+t*Math.cos(e),c.spring+t*Math.sin(e),n],L=(t,e,n=-1)=>Array.from({length:x+1},(a,h)=>{const r=Math.PI*h/x;return[k(t,r,e),[n*Math.cos(r),n*Math.sin(r),0]]}),U=Array.from({length:9},(t,e)=>c.south+(c.north-c.south)*e/8);m.strip(U.map(t=>L(c.radius,t)).reverse(),Ft);function J(t,e,n,a,h,r,p){const w=[[t,r],...Array.from({length:x+1},(u,F)=>[t,h,Math.PI*F/x]),[t,r,Math.PI]],f=u=>w.map(([,F,M])=>M===void 0||F===r&&M===Math.PI?[I+(M?-u:u),r,n]:[I+u*Math.cos(M),h+u*Math.sin(M),n]),g=f(t),o=f(e),i=[g,o].map(u=>u.map(F=>[F,[0,0,a]]));m.strip(i.reverse(),p)}function K(t,e,n,a,h,r){const p=w=>[[[I+t,h,w],[-1,0,0]],...Array.from({length:x+1},(f,g)=>{const o=Math.PI*g/x;return[[I+t*Math.cos(o),a+t*Math.sin(o),w],[-Math.cos(o),-Math.sin(o),0]]}),[[I-t,h,w],[1,0,0]]];m.strip([p(e),p(n)],r)}const X=15;for(let t=1;t<X;t++){const e=c.south+(c.north-c.south)*t/X,n=c.radius-.09;m.strip([L(n,e-.09),L(n,e+.09)],Ft);for(const[a,h]of[[e-.09,-1],[e+.09,1]]){const r=[L(n,a),L(c.radius,a)].map(p=>p.map(([w])=>[w,[0,0,h]]));m.strip(h>0?r.reverse():r,Ft)}}const{centre:H,radius:O,reveal:G,sill:W}=ke;{const t=(f,g,o)=>g+Math.sqrt(Math.max(0,f*f-o*o)),e=(f,g,o,i,u)=>{const F=g<0?(M,_,N,V)=>y(_,M,V,N,R):(M,_,N,V)=>y(M,_,N,V,R);for(let M=0;M<60;M++){const _=c.radius*(M/30-1),N=c.radius*((M+1)/30-1),V=tt=>Math.abs(tt)>=o-1e-6?u:t(o,i,tt),mt=[_,...[-o,o].filter(tt=>tt>_+1e-6&&tt<N-1e-6),N];for(let tt=1;tt<mt.length;tt++){const ht=mt[tt-1],ft=mt[tt],Yt=(ht+ft)/2,_t=Math.abs(Yt)>o,te=_t?u:V(ht),ee=_t?u:V(ft);F([I+ht,te,f],[I+ft,ee,f],[I+ft,t(c.radius,c.spring,ft),f],[I+ht,t(c.radius,c.spring,ht),f])}}};e(c.south,-1,G,H,W);const n=(f,g,o)=>[[f,o],...Array.from({length:x+1},(i,u)=>[f*Math.cos(Math.PI*u/x),H+f*Math.sin(Math.PI*u/x)]),[-f,o]].map(([i,u])=>[I+i,u,g]),a=5;for(let f=0;f<a;f++){const g=G+(O-G)*f/a,o=G+(O-G)*(f+1)/a,i=c.south+2.1*f/a,u=c.south+2.1*(f+1)/a;K(g-.001,i,u,H,W,f%2?Mt:R);const[F,M]=[n(g,u,W),n(o,u,W)];m.strip([M,F].map(_=>_.map(N=>[N,[0,0,-1]])),f%2?R:Mt)}S(I-G,I+G,c.south,c.south+2.3,W,R);const{height:h,half:r}=Me,p=c.south+2.08;s(I-r+.1,I+r-.1,h-r+.1,h+r-.1,p+.04,p+.2,E),s(I-.42,I+.42,h-.42,h+.42,p-.02,p+.04,ot);for(const f of[-1,1])s(...[f*r,f*(r-.14)].map(g=>I+g).sort((g,o)=>g-o),h-r,h+r,p-.04,p+.22,nt),s(I-r+.14,I+r-.14,...[f*r,f*(r-.14)].map(g=>h+g).sort((g,o)=>g-o),p-.04,p+.22,nt);z(c.west,c.east,et.head,W,c.south,R);const w=et.pitch*et.count/2;for(const[f,g]of[[c.west,I-w],[I+w,c.east]])l(z,f,g,et.head,c.south);s(I-w-.2,I+w+.2,et.head-.12,et.head+.12,c.south-.14,c.south,R),s(I-G-.25,I+G+.25,W-.3,W,c.south-.22,c.south,R),e(c.north,1,G+.6,c.spring,D.ceiling),J(6.6,G+.6,c.north-.25,1,c.spring,D.ceiling,R),K(G+.6,c.north-.25,c.north,c.spring,D.ceiling,R),K(6.6,c.north-.5,c.north-.25,c.spring,D.ceiling,R);for(let f=0;f<40;f++){const g=6.6*(f/20-1),o=6.6*((f+1)/20-1);y([I+g,D.ceiling,c.north-.5],[I+o,D.ceiling,c.north-.5],[I+o,t(6.6,c.spring,o),c.north-.5],[I+g,t(6.6,c.spring,g),c.north-.5],R)}A(c.west,c.east,$.ceiling,D.ceiling,c.north,R),S(c.west,c.east,c.north-.5,c.north,D.ceiling,R)}for(const[t,e,n,a]of[[-1,c.west,T,q],[1,c.east,q,T]]){const h=(o,i,u,F)=>n(o,i,u,F,e,R);for(const[o,i]of[[D.south,c.south],[c.north,D.north]])l(n,o,i,c.spring,e);h(D.north,D.south,D.ceiling,c.spring);const r=t<0?D.west:D.east,[p,w]=t<0?[r,e]:[e,r];l(z,p,w,D.ceiling,D.south),l(A,p,w,D.ceiling,D.north),l(n,D.north,D.south,D.ceiling,r),b(p,w,D.north,D.south,D.ceiling,R);const f=(D.north+D.south)/2,g=r-t*.09;s(...[r,g].sort((o,i)=>o-i),C,8.6,f-3.6,f+3.6,E);for(const o of[D.south,D.north]){const i=o===D.south?1:-1,[u,F]=[o,o+i*1.7].sort((M,_)=>M-_);s(...[e,e-t*.12].sort((M,_)=>M-_),v,13.2,u,F,Mt),s(...[e+t*.1,e+t*2.2].sort((M,_)=>M-_),v,13.2,...[o,o-i*.12].sort((M,_)=>M-_),Mt)}for(const o of[-2.15,-4.9,-7.65,-10.4])s(...[e,e-t*.09].sort((i,u)=>i-u),v,12.9,o-.19,o+.19,R);s(...[e,e-t*.13].sort((o,i)=>o-i),12.9,13.2,D.south+1.7,c.south,R);for(const o of[c.north+.4,D.north-1.7-.3])s(...[e,e-t*.09].sort((i,u)=>i-u),v,13.2,o-.19,o+.19,R);s(...[e,e-t*.3].sort((o,i)=>o-i),c.spring-.22,c.spring,c.north,c.south,R);for(let o=c.south-.5;o>c.north;o-=.66)s(...[e,e-t*.24].sort((i,u)=>i-u),c.spring-.52,c.spring-.22,o-.13,o+.13,R)}b($.west,$.east,$.north,$.south,$.ceiling,R);for(const[t,e]of[[c.west,$.west],[$.east,c.east]])l(A,t,e,$.ceiling,c.north);l(T,$.north,$.south,$.ceiling,$.west),l(q,$.north,$.south,$.ceiling,$.east);const{centres:pt,width:Q,head:B}=bt,Y=pt.map(t=>[t-Q/2,t+Q/2]),at=(t,e)=>[t,...Y.flat(),e];for(const[t,e,n,a,h]of[[A,$.north,$.west,$.east,$.ceiling],[z,j.south,j.west,j.east,j.ceiling]]){const r=at(n,a);for(let p=0;p<r.length;p+=2)l(t,r[p],r[p+1],B,e);t(n,a,B,h,e,R)}for(const[t,e]of Y){T(j.south,$.north,C,B,t,E),q(j.south,$.north,C,B,e,E),b(t,e,j.south,$.north,B,E),s(t-.1,e+.1,B,B+.5,$.north-.1,$.north+.1,E),A(t,e,B+.5,B+3,$.north+.03,It);for(let n=0;n<=4;n++)s(t+(e-t)*n/4-.07,t+(e-t)*n/4+.07,B+.5,B+3,$.north,$.north+.12,E)}{const{west:t,east:e,south:n,north:a,ceiling:h}=vt;b(t,e,a,n+.4,h,R);for(const[p,w]of ye)s(p-.27,p+.27,h-.07,h,w-.27,w+.27,nt),b(p-.23,p+.23,w-.23,w+.23,h-.08,dt);T(a,n+.4,C,h,t,E),q(a,n+.4,C,h,e,E);const r=et.count>>1;for(let p=-r;p<=r;p++){const w=I+p*et.pitch,f=c.south+.1;s(w-1.2,w-1.1,C,et.head,f-.12,f+.12,E),s(w+1.1,w+1.2,C,et.head,f-.12,f+.12,E);for(const g of[-1,1])ct(w+g*1.1,-g,1.1,f,C,et.head-.12,et.open.includes(p),1)}}function ct(t,e,n,a,h,r,p,w){const g=(u,F,M,_,N,V)=>{const[mt,tt]=[t+e*u,t+e*F].sort((ht,ft)=>ht-ft);p?s(t-N,t+N,M,_,...[a+w*u,a+w*F].sort((ht,ft)=>ht-ft),V):s(mt,tt,M,_,a-N,a+N,V)};g(0,n,h+.02,r,.05,E);const o=4,i=(r-h-.9)/o;for(let u=0;u<o;u++)g(n*.3,n*.7,h+.95+i*u,h+.95+i*(u+.55),.05+.012,Ye);g(n*.84,n*.9,h+.95,h+1.5,.05+.05,nt)}for(const t of Dt.open)for(const e of[-1,1])ct(I+t*Dt.pitch+e*1.03,-e,1,1.55+.257*Math.max(0,Math.abs(t*Dt.pitch)-3.25),C+.05,7.55,!0,-1);{const{west:t,east:e,south:n,north:a,parapet:h}=ut,r=C-3.86,p=C+h;T(a,n,r,C,t,kt),q(a,n,r,C,e,kt),z(t,e,r,C,n,kt),s(t-.09,t,C,p,a,n,E),s(e,e+.09,C,p,a,n,E),s(t-.09,e+.09,C,p,n,n+.09,E);for(const o of[t,e])s(o-.07,o+.07,p,p+.06,a,n,nt);s(t,e,p-.06,p,a-.04,a+.02,nt);for(let o=t+.15;o<e;o+=.15)s(o-.012,o+.012,C,p,a-.02,a,ot);const w=n-a,f=3,g=(e-t)/f;y([t,C,a],[t,r,a+Math.min(w,7.6)],[e,r,a+Math.min(w,7.6)],[e,C,a],ot);for(let o=0;o<=f;o++){const i=t+g*o,u=.95;y([i-.09,C+u,a+.1],[i-.09,r+u,n-.02],[i+.09,r+u,n-.02],[i+.09,C+u,a+.1],nt)}for(const[o,i,u,F]of be)s(o,i,C+.4,C+.47,u,F,E),s(o+.12,i-.12,C,C+.4,u+.15,F-.15,ot)}for(const t of Lt.places){const{height:e,ring:n,reach:a}=Lt;Z(I,t,[[n-.05,e-.11],[n+.05,e-.11],[n+.05,e+.11],[n-.05,e+.11],[n-.05,e-.11]],32,nt);for(let h=0;h<11;h++){const r=Math.PI*2*h/11,p=I+a*Math.cos(r),w=t+a*Math.sin(r);Z(p,w,[[.24,e-.8],[.13,e-.12]],12,dt),Z(p,w,[[.135,e-.12],[.135,e+.12]],12,nt),Z(p,w,[[.13,e+.12],[.25,e+.92]],12,dt),Z(p,w,[[0,e-.8],[.24,e-.8]],12,dt)}for(let h=0;h<3;h++){const r=Math.PI*2*h/3+.4;s(I+Math.cos(r)*.5-.012,I+Math.cos(r)*.5+.012,e+.1,c.spring+c.radius-.1,t+Math.sin(r)*.5-.012,t+Math.sin(r)*.5+.012,ot)}}for(let t=0;t<we.count;t++){const[e,n]=Ae(t),a=c.south,h=16,r=(p,w,f)=>Array.from({length:h+1},(g,o)=>{const i=-Math.PI*2*o/h,u=Math.cos(i),F=Math.sin(i),M=Math.hypot(f,1-f);return[[e+p*u,n+p*F,a-w],[u*f/M,F*f/M,(f-1)/M]]});m.strip([r(.23,0,1),r(.23,.12,1),r(.17,.14,0)],nt),m.strip([r(.17,.14,.8),r(.13,.24,.5),r(0,.29,0)],dt)}for(const[t,e,n,a]of jt.places){const{height:h}=jt,r=(i,u)=>[t+n*i-Math.abs(a)*u,t+n*i+Math.abs(a)*u,e+a*i-Math.abs(n)*u,e+a*i+Math.abs(n)*u],[p,w]=[r(0,.03),r(.34,.03)],f=[Math.min(p[0],w[0]),Math.max(p[1],w[1]),Math.min(p[2],w[2]),Math.max(p[3],w[3])];s(f[0],f[1],h-.02,h+.02,f[2],f[3],ot);const[g,o]=[t+n*.3,e+a*.3];s(g-.13,g+.13,h-.19,h+.19,o-.13,o+.13,ot),S(g-.1,g+.1,o-.1,o+.1,h+.2,dt),b(g-.1,g+.1,o-.1,o+.1,h-.2,dt)}function Z(t,e,n,a,h){const r=n.map(([p,w],f)=>{const[g,o]=[n[Math.max(0,f-1)],n[Math.min(n.length-1,f+1)]],i=[o[1]-g[1],g[0]-o[0]],u=Math.hypot(...i)||1;return Array.from({length:a+1},(F,M)=>{const _=Math.PI*2*M/a,N=Math.cos(_),V=Math.sin(_);return[[t+p*N,w,e+p*V],[N*i[0]/u,i[1]/u,V*i[0]/u]]})});m.strip(r,h)}{const{west:t,east:e,south:n,north:a,ceiling:h}=j;b(t,e,a,n,h,R),l(T,a,n,h,t,j.level-.02),l(q,a,n,h,e,j.level-.02);const r=2.32,p=Math.floor((e-t)/r),w=(t+e)/2-p*r/2;for(let o=0;o<=p;o++){const i=w+o*r;if(o%2===0&&s(i-.22,i+.22,h-.8,h,a,n,R),Y.some(([M,_])=>i>M-.35&&i<_+.35)||s(i-.36,i+.36,v,h-.8,n-.16,n,Xe),s(i-.3,i+.3,7.6,h,a,a+.2,R),o===p)break;const u=i+.485,F=i+r-.485;for(const[M,_]of[[a+.05,!0],[n-.05,!1]])if(!(!_&&Y.some(([N,V])=>F>N&&u<V))){(_?A:z)(u,F,9.9,12.7,M,It);for(let N=0;N<=3;N++){const V=u+(F-u)*N/3;s(V-.03,V+.03,9.9,12.7,M-.05,M+.05,E)}for(let N=0;N<=4;N++)s(u,F,9.9+.7*N-.025,9.9+.7*N+.025,M-.04,M+.04,E)}}for(let o=0;o<it.count;o++)for(const i of it.rows){const u=qe(o),{height:F,half:M}=it;s(u-M,u+M,F,F+.12,i-.2,i+.2,ot),b(u-M+.04,u+M-.04,i-.17,i+.17,F-.01,dt);for(const _ of[-M+.1,M-.1])s(u+_-.01,u+_+.01,F+.1,h,i-.01,i+.01,ot)}s(-4.42,3.32,7.8,9.89,a,a+.4,ot);const f=[t,...wt.flatMap(o=>[o.west,o.east]),e],g=wt[0].ceiling;for(let o=0;o<f.length;o+=2)l(A,f[o],f[o+1],g,a+.06,j.level-.02),z(f[o],f[o+1],3.4,g,a-.24,rt);A(t,e,g,h,a,R),z(t,e,g,15.3,a-.24,rt),S(t,e,a-.24,a,15.3,rt);for(let o=0;o<=p;o++){const i=w+o*r;if(s(i-.26,i+.26,9.7,15,a-.38,a-.24,rt),o===p)break;s(i+.62,i+r-.62,14.36,14.86,a-.3,a-.24,rt),s(i+.76,i+r-.76,14.46,14.76,a-.34,a-.3,rt),s(i+.4,i+r-.4,10.52,10.7,a-.4,a-.24,rt),z(i+.485,i+r-.485,10.7,14.1,a-.26,It);for(let u=0;u<=3;u++){const F=i+.485+1.35*u/3;s(F-.03,F+.03,10.7,14.1,a-.31,a-.25,E)}for(let u=0;u<=5;u++)s(i+.485,i+r-.485,10.68+.68*u,10.72+.68*u,a-.3,a-.25,E)}s(t,e,8.35,9.7,a-.4,a-.24,rt),s(t,e,15,15.3,a-.5,a-.24,rt)}for(const t of wt){const{west:e,east:n,south:a,north:h,head:r,ceiling:p}=t,w=j.level;b(e,n,h,a,p,R),S(e,n,h,a,p+.2,Ot);for(const f of[h,a]){s(e,n,r,p+.2,f-.1,f+.1,Ot);for(const[g,o]of ze(t)){st(g,o,w,r,f);for(const i of[g,o])s(i-.04,i+.04,w,r,f-.05,f+.05,ot)}for(const g of t.doors)for(const o of[-1,1])st(...[g+o*t.clear/2,g+o*t.clear].sort((i,u)=>i-u),w+.04,r,f+.07)}for(const f of[e,n]){T(h,a,w,p,f+.02,xt,P.quad),q(h,a,w,p,f-.02,xt,P.quad);for(let g=h;g<=a;g+=(a-h)/4)s(f-.05,f+.05,w,p,g-.04,g+.04,ot)}}function st(t,e,n,a,h){A(t,e,n,a,h,xt,P.quad),z(t,e,n,a,h,xt,P.quad)}const lt=({ids:t,position:e})=>n=>n.some(a=>t[a]===rt||e[3*a+2]<j.north-.1);return{...Ke(m),solid:Et(m,lt(m)),clear:Et(P,lt(P))}}const eo=`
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
vec4 world=modelMatrix*vec4(position,1.);P=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,oo=`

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
}`,ao=m=>m.map(P=>P.toFixed(3)).join(","),so=m=>[0,1,10].includes(m)?1:m===2?2:3,no=`
precision highp sampler2DArray;
uniform bool daylight;
uniform sampler2DArray baked;uniform sampler2D minerals;
uniform float peaks[22];uniform vec4 sunLayers,sunShares;

uniform vec3 sunAt,eyeAt;uniform float haze,used;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind,reached;
${me}
${ge}
${oo}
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
float middles[3]=float[3](${ao(Lt.places)});
for(int i=0;i<3;i++){
vec3 c=vec3(-.24,${Lt.height.toFixed(2)},middles[i])-p;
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

void main(){paint();}`,Jt={survey:At,clearing:[[-6.4,6.2,-.3,.3],[-34.8,34.4,-52.9,-52.2]]},ro=[[.8,.72,.55],[.79,.715,.56],[.43,.42,.405],[.1,.16,.135],[.34,.19,.105],[.66,.49,.21],[1,.95,.84],[.09,.1,.1],[.36,.2,.15],[.8,.86,.9],[.82,.74,.57],[.3,.22,.16],[.555,.445,.365],[.62,.72,.74],[.13,.17,.19]],io={GAIN:"22.",LAMPS:"2.4",SUNGAIN:"26.",HAZE:!0};async function co(m){const P=await xe("/great-hall-light.bin");if(!P.ok)throw Error("Light of the station hall unavailable");const y=await P.blob(),{width:z,height:A,lengths:T}=qt,q=new le(null,z,A,T.length);q.format=he,q.minFilter=q.magFilter=fe,q.source.dataReady=!1,q.needsUpdate=!0;let S=0;for(const[b,s]of T.entries()){const v=await createImageBitmap(y.slice(S,S+=s,"image/webp"),{premultiplyAlpha:"none",colorSpaceConversion:"none"});await Ne(),m.copyTextureToTexture(new ue(v),q,null,new yt(0,0,b)),v.close()}return q}const Zt=Math.PI/180;function Kt(m,P){let y=0;for(;y<m.length-2&&P>m[y+1];)y++;return[y,Math.min(1,Math.max(0,(P-m[y])/(m[y+1]-m[y])))]}function lo(m,P){const y=[];for(let z=0;z<m.length;z+=3)P(m[z])&&y.push(m[z],m[z+1],m[z+2]);return new m.constructor(y)}function ho(m,P){const y=new de,z=new yt;for(const A of P)y.expandByPoint(z.fromArray(m,3*A));return y.getBoundingSphere(new pe)}async function Lo(m,P,y){const z=new se,{solid:A,clear:T}=to(),q=await co(m);z.position.set(At.x,0,At.z),z.rotation.y=At.yaw,z.updateMatrixWorld(!0);const S={daylight:De,minerals:_e,...ve,colours:{value:ro.map(x=>new yt(...x))},baked:{value:q},lightSize:{value:new ie(qt.width,qt.height)},peaks:{value:qt.peaks},sunLayers:{value:new Rt(2,2,2,2)},sunShares:{value:new Rt},sunAt:{value:new yt(0,1,0)},eyeAt:{value:new yt},haze:{value:.007},used:{value:1}},b=[];for(const[x,k]of[[A,{PART:[0,1,2,3]}],[T,{CLEAR:[!1,!0]}]]){const{position:L,normal:U,lit:J,ids:K,index:X,inner:H}=x,O=x===T,G={position:new gt(L,3),normal:new gt(U,3,!0),lit:new gt(J,2),finish:new gt(K,1)},W=X.subarray(0,H),pt=X.subarray(H);for(const[Q,B]of Object.entries(k))for(const Y of B){const at=Y?O?W:lo(W,lt=>so(K[lt])===Y):pt,ct={[Q]:O||Y};if(!at.length)continue;const Z=new ne;for(const lt in G)Z.setAttribute(lt,G[lt]);Z.setIndex(new gt(at,1)),Z.boundingSphere=ho(L,at);const st=new Xt(Z,new Qt({vertexShader:eo,fragmentShader:no,uniforms:S,defines:{...io,...ct},transparent:O,depthWrite:!O,side:re}));Y&&b.push(st),z.add(st)}}const s=Ve(),v=[...z.children];z.add(s.mesh),await Re(m,z.children,P,1,y);const l=new ce().copy(z.matrixWorld).invert();let d="";return{group:z,open(){Ce([Jt]),Ht({...Se,people:Ge()})},update(x){s.update(S.eyeAt.value.copy(x).applyMatrix4(l));const{x:k,y:L,z:U}=S.eyeAt.value,J=Math.max(U-.5,-56-U,Math.abs(k)-34,L-23),K=J<=0||L<45&&(U>0?U<190:U<-50&&U>-170);for(const n of b)n.visible=K;S.used.value=1-.38*Math.min(1,Math.max(0,J/7));const[X,H,O]=Fe.sunRay.value,G=`${X},${H},${O}`;if(G===d)return;d=G;const{x:W,y:pt,z:Q}=S.sunAt.value.set(X,H,O).transformDirection(l),B=Math.atan2(W,Q)/Zt,Y=Math.asin(Math.min(1,pt))/Zt,[at,ct]=Kt(Pe,B),[Z,st]=Kt(Nt,Y),lt=Nt.length,t=(n,a)=>2+n*lt+a;S.sunLayers.value.set(t(at,Z),t(at,Z+1),t(at+1,Z),t(at+1,Z+1));const e=Math.min(1,Math.max(0,(88-Math.abs(B))/24))*Math.min(1,Math.max(0,(Y+1)/4));S.sunShares.value.set((1-ct)*(1-st),(1-ct)*st,ct*(1-st),ct*st).multiplyScalar(e)},release(){Ht(),je([Jt]),q.dispose();for(const{geometry:x,material:k}of v)x.dispose(),k.dispose();s.release()}}}export{Lo as greatHall};
