import{cn as oe,a8 as Yt,ac as Qt,b0 as ae,co as se,g as xt,ab as gt,aa as ne,D as re,V as Ct,a9 as ie,M as ce,bN as le,bc as fe,K as he,cb as ue,cE as de,cj as pe}from"./core-DWkOksyo.js";import{b as me,d as ge,e as ve,g as ye}from"./kauppatori-B_GPhL9D.js";import{a as S,b as bt,p as wt,n as i,d as w,e as y,f as $,r as k,l as xe,w as ct,g as be,h as Lt,i as we,j as Nt,t as et,k as ze,m as ke,o as Me,q as V,u as Ae,v as vt,x as _t,y as qe,z as At,A as jt,B as Pe,C as Se,D as Le}from"./hall-folk-CMIf2vh5.js";import{J as De,b as Fe,s as Ie}from"./three-BgMn9ldl.js";import{b as $e,r as Te,e as Re,a as Gt}from"./rail-feed-BZWtwKwG.js";import{p as Ht,l as Ce,a as Ne,s as Bt}from"./indoor-sheets-rn9-nMhc.js";import{bi as Dt,cM as _e,cN as je,aZ as Ge,aY as He,cO as Wt,aO as Be}from"./index-Cqf0vz1M.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./coach-_CHf2vE4.js";import"./street-life-CqPZC9zx.js";import"./walk-cycle-DCTKcckh.js";import"./street-random-BXc0GSDN.js";import"./platform-profile-hGgZhnVH.js";import"./fleet-buffers-BQ71bzTE.js";import"./vehicle-datum-BI5ijPIe.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";const We=1024,Ee=784,Oe=[78906,70406,42310,43458,45592,48536,43650,44278,48298,47914,72268,63698,50468,46164,44470,44286,47802,47832,42398,43332,45540,48218],Ve=[.64308,1.3601,.11323,.097508,.069711,.039848,.16031,.11903,.072395,.048304,.079441,.039132,.050869,.061328,.16036,.11958,.07189,.051256,.11349,.097374,.069957,.040399],qt={width:We,height:Ee,lengths:Oe,peaks:Ve},zt={u:-.55,y:8.86,wide:7.5,high:1.9},$t={wide:1600,high:406},Tt=2,Pt=8,Et=38,Ue=75;function Je(p,M){return!p||M-p.received>Re?[]:p.rows.filter(v=>v.at>M-45e3).slice(0,Tt*Pt).map(v=>({time:Gt(v.scheduled,M),late:!v.cancelled&&v.delay>0?"~"+Gt(v.at,M):"",label:v.label,to:v.destination,track:v.cancelled?"":v.track,cancelled:v.cancelled}))}function Ot(p,M){const{wide:v,high:x}=$t,D=v/Tt,N=(x-Et)/Pt;p.fillStyle="#0b1420",p.fillRect(0,0,v,x);const A=(L,F,u,I,z,C="left",R=400)=>{p.font=`${I>=28?600:400} ${I}px Arial`,p.textAlign=C,p.fillStyle=z,p.fillText(L,F,u,R)};p.textBaseline="middle";for(let L=0;L<Tt;L++){const F=L*D;for(const[u,I,z]of[["Lähtee  Departs",22],["Juna  Train",226],["Määränpää  To",356],["Raide  Track",D-24,"right"]])A(u,F+I,20,18,"#8fa6bd",z);for(let u=0;u<Pt;u++){const I=Et+(u+.5)*N,z=M[L*Pt+u];if(u%2&&(p.fillStyle="#121f2f",p.fillRect(F+8,I-N/2,D-16,N)),!z)continue;const C=z.cancelled?"#8a97a5":"#f3f7fb";A(z.time,F+22,I,32,C,"left",96),z.cancelled?A("Peruttu",F+122,I,24,"#ff8a70","left",96):z.late&&A(z.late,F+122,I,27,"#ffcf57","left",98),A(z.label,F+226,I,32,C,"left",122),A(z.to,F+356,I,32,C,"left",D-356-80),A(z.track,F+D-24,I,32,C,"right",60)}}}function Ze(){const p=document.createElement("canvas");p.width=$t.wide,p.height=$t.high;const M=p.getContext("2d"),v=new oe(p);v.anisotropy=4,Ot(M,[]);const x=new Yt({uniforms:{picture:{value:v}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb*1.04+.012,1.);}"}),D=new Qt(new ae(zt.wide,zt.high),x);D.position.set(zt.u,zt.y,S.north+.42);let N="[]",A=-1/0,L=-1/0,F;const u=new AbortController;return{mesh:D,update(I){const z=Date.now();if(D.visible=I.z>S.north&&I.distanceTo(D.position)<Ue,!D.visible||document.hidden||(z-A>$e&&(A=z,Te.board(u.signal).then(ot=>{F=ot,L=-1/0}).catch(()=>{})),z-L<5e3))return;L=z;const C=Je(F,z),R=JSON.stringify(C);R!==N&&(N=R,Ot(M,C),v.needsUpdate=!0,De())},release(){u.abort(),v.dispose(),x.dispose(),D.geometry.dispose()}}}const St={plaster:0,vault:1,floor:2,tile:3,wood:4,brass:5,lamp:6,iron:7,brick:8,window:9,relief:10,copper:11,outside:12,glass:13,pane:14},{floor:Ke,plaster:P,vault:Ft,tile:kt,wood:_,brass:X,lamp:lt,iron:U,brick:Ye,window:It,relief:Mt,copper:Vt,outside:tt,glass:yt,pane:Qe}=St,Ut={[Ke]:.14,[lt]:1e9,[yt]:1e9};function Xe(){const p=Bt(Ut),M=Bt(Ut),{quad:v}=p,{north:x,south:D,east:N,west:A,up:L,down:F,box:u}=Ne(v),I=5.4,z=(t,e,s,a,c,n=$)=>{t(e,s,n,I,c,kt),t(e,s,I,a,c,P)},C=(t,e,s,a)=>L(t,e,s,a,$,St.floor);C(i.west,i.east,i.north,ct.north),C(i.west,ct.west,ct.north,i.south),C(ct.east,i.east,ct.north,i.south),C(ct.west,ct.east,ct.south,i.south),C(y.west,i.west,y.north,y.south),C(i.east,y.east,y.north,y.south),C(k.west,k.east,k.north,k.south);for(const t of bt.centres)C(t-bt.width/2,t+bt.width/2,S.south,k.north);C(vt.west,vt.east,vt.north,vt.south+.35),v([S.west,_t(S.south),S.south],[S.east,_t(S.south),S.south],[S.east,S.level,S.north],[S.west,S.level,S.north],St.floor);for(const{west:t,east:e,north:s}of wt)L(t,e,s-.3,S.north,S.level,St.floor);const R=40,ot=(t,e,s)=>[w+t*Math.cos(e),i.spring+t*Math.sin(e),s],J=(t,e,s=-1)=>Array.from({length:R+1},(a,c)=>{const n=Math.PI*c/R;return[ot(t,n,e),[s*Math.cos(n),s*Math.sin(n),0]]}),Z=Array.from({length:9},(t,e)=>i.south+(i.north-i.south)*e/8);p.strip(Z.map(t=>J(i.radius,t)).reverse(),Ft);function ut(t,e,s,a,c,n,h){const m=[[t,n],...Array.from({length:R+1},(f,b)=>[t,c,Math.PI*b/R]),[t,n,Math.PI]],l=f=>m.map(([,b,g])=>g===void 0||b===n&&g===Math.PI?[w+(g?-f:f),n,s]:[w+f*Math.cos(g),c+f*Math.sin(g),s]),d=l(t),o=l(e),r=[d,o].map(f=>f.map(b=>[b,[0,0,a]]));p.strip(r.reverse(),h)}function ft(t,e,s,a,c,n){const h=m=>[[[w+t,c,m],[-1,0,0]],...Array.from({length:R+1},(l,d)=>{const o=Math.PI*d/R;return[[w+t*Math.cos(o),a+t*Math.sin(o),m],[-Math.cos(o),-Math.sin(o),0]]}),[[w-t,c,m],[1,0,0]]];p.strip([h(e),h(s)],n)}const ht=15;for(let t=1;t<ht;t++){const e=i.south+(i.north-i.south)*t/ht,s=i.radius-.09;p.strip([J(s,e-.09),J(s,e+.09)],Ft);for(const[a,c]of[[e-.09,-1],[e+.09,1]]){const n=[J(s,a),J(i.radius,a)].map(h=>h.map(([m])=>[m,[0,0,c]]));p.strip(c>0?n.reverse():n,Ft)}}const{centre:at,radius:K,reveal:j,sill:W}=ke;{const t=(l,d,o)=>d+Math.sqrt(Math.max(0,l*l-o*o)),e=(l,d,o,r,f)=>{const b=d<0?(g,q,T,G)=>v(q,g,G,T,P):(g,q,T,G)=>v(g,q,T,G,P);for(let g=0;g<60;g++){const q=i.radius*(g/30-1),T=i.radius*((g+1)/30-1),G=O=>Math.abs(O)>=o-1e-6?f:t(o,r,O),mt=[q,...[-o,o].filter(O=>O>q+1e-6&&O<T-1e-6),T];for(let O=1;O<mt.length;O++){const rt=mt[O-1],it=mt[O],Xt=(rt+it)/2,Rt=Math.abs(Xt)>o,te=Rt?f:G(rt),ee=Rt?f:G(it);b([w+rt,te,l],[w+it,ee,l],[w+it,t(i.radius,i.spring,it),l],[w+rt,t(i.radius,i.spring,rt),l])}}};e(i.south,-1,j,at,W);const s=(l,d,o)=>[[l,o],...Array.from({length:R+1},(r,f)=>[l*Math.cos(Math.PI*f/R),at+l*Math.sin(Math.PI*f/R)]),[-l,o]].map(([r,f])=>[w+r,f,d]),a=5;for(let l=0;l<a;l++){const d=j+(K-j)*l/a,o=j+(K-j)*(l+1)/a,r=i.south+2.1*l/a,f=i.south+2.1*(l+1)/a;ft(d-.001,r,f,at,W,l%2?Mt:P);const[b,g]=[s(d,f,W),s(o,f,W)];p.strip([g,b].map(q=>q.map(T=>[T,[0,0,-1]])),l%2?P:Mt)}L(w-j,w+j,i.south,i.south+2.3,W,P);const{height:c,half:n}=Me,h=i.south+2.08;u(w-n+.1,w+n-.1,c-n+.1,c+n-.1,h+.04,h+.2,_),u(w-.42,w+.42,c-.42,c+.42,h-.02,h+.04,U);for(const l of[-1,1])u(...[l*n,l*(n-.14)].map(d=>w+d).sort((d,o)=>d-o),c-n,c+n,h-.04,h+.22,X),u(w-n+.14,w+n-.14,...[l*n,l*(n-.14)].map(d=>c+d).sort((d,o)=>d-o),h-.04,h+.22,X);x(i.west,i.east,V.head,W,i.south,P);const m=V.pitch*V.count/2;for(const[l,d]of[[i.west,w-m],[w+m,i.east]])z(x,l,d,V.head,i.south);u(w-m-.2,w+m+.2,V.head-.12,V.head+.12,i.south-.14,i.south,P),u(w-j-.25,w+j+.25,W-.3,W,i.south-.22,i.south,P),e(i.north,1,j+.6,i.spring,y.ceiling),ut(6.6,j+.6,i.north-.25,1,i.spring,y.ceiling,P),ft(j+.6,i.north-.25,i.north,i.spring,y.ceiling,P),ft(6.6,i.north-.5,i.north-.25,i.spring,y.ceiling,P);for(let l=0;l<40;l++){const d=6.6*(l/20-1),o=6.6*((l+1)/20-1);v([w+d,y.ceiling,i.north-.5],[w+o,y.ceiling,i.north-.5],[w+o,t(6.6,i.spring,o),i.north-.5],[w+d,t(6.6,i.spring,d),i.north-.5],P)}D(i.west,i.east,k.ceiling,y.ceiling,i.north,P),L(i.west,i.east,i.north-.5,i.north,y.ceiling,P)}for(const[t,e,s,a]of[[-1,i.west,N,A],[1,i.east,A,N]]){const c=(o,r,f,b)=>s(o,r,f,b,e,P);for(const[o,r]of[[y.south,i.south],[i.north,y.north]])z(s,o,r,i.spring,e);c(y.north,y.south,y.ceiling,i.spring);const n=t<0?y.west:y.east,[h,m]=t<0?[n,e]:[e,n];z(x,h,m,y.ceiling,y.south),z(D,h,m,y.ceiling,y.north),z(s,y.north,y.south,y.ceiling,n),F(h,m,y.north,y.south,y.ceiling,P);const l=(y.north+y.south)/2,d=n-t*.09;u(...[n,d].sort((o,r)=>o-r),$,8.6,l-3.6,l+3.6,_);for(const o of[y.south,y.north]){const r=o===y.south?1:-1,[f,b]=[o,o+r*1.7].sort((g,q)=>g-q);u(...[e,e-t*.12].sort((g,q)=>g-q),I,13.2,f,b,Mt),u(...[e+t*.1,e+t*2.2].sort((g,q)=>g-q),I,13.2,...[o,o-r*.12].sort((g,q)=>g-q),Mt)}for(const o of[-2.15,-4.9,-7.65,-10.4])u(...[e,e-t*.09].sort((r,f)=>r-f),I,12.9,o-.19,o+.19,P);u(...[e,e-t*.13].sort((o,r)=>o-r),12.9,13.2,y.south+1.7,i.south,P);for(const o of[i.north+.4,y.north-1.7-.3])u(...[e,e-t*.09].sort((r,f)=>r-f),I,13.2,o-.19,o+.19,P);u(...[e,e-t*.3].sort((o,r)=>o-r),i.spring-.22,i.spring,i.north,i.south,P);for(let o=i.south-.5;o>i.north;o-=.66)u(...[e,e-t*.24].sort((r,f)=>r-f),i.spring-.52,i.spring-.22,o-.13,o+.13,P)}F(k.west,k.east,k.north,k.south,k.ceiling,P);for(const[t,e]of[[i.west,k.west],[k.east,i.east]])z(D,t,e,k.ceiling,i.north);z(N,k.north,k.south,k.ceiling,k.west),z(A,k.north,k.south,k.ceiling,k.east);const{centres:pt,width:dt,head:H}=bt,E=pt.map(t=>[t-dt/2,t+dt/2]),Y=(t,e)=>[t,...E.flat(),e];for(const[t,e,s,a,c]of[[D,k.north,k.west,k.east,k.ceiling],[x,S.south,S.west,S.east,S.ceiling]]){const n=Y(s,a);for(let h=0;h<n.length;h+=2)z(t,n[h],n[h+1],H,e);t(s,a,H,c,e,P)}for(const[t,e]of E){N(S.south,k.north,$,H,t,_),A(S.south,k.north,$,H,e,_),F(t,e,S.south,k.north,H,_),u(t-.1,e+.1,H,H+.5,k.north-.1,k.north+.1,_),D(t,e,H+.5,H+3,k.north+.03,It);for(let s=0;s<=4;s++)u(t+(e-t)*s/4-.07,t+(e-t)*s/4+.07,H+.5,H+3,k.north,k.north+.12,_)}{const{west:t,east:e,south:s,north:a,ceiling:c}=vt;F(t,e,a,s+.4,c,P);for(const[h,m]of xe)u(h-.27,h+.27,c-.07,c,m-.27,m+.27,X),F(h-.23,h+.23,m-.23,m+.23,c-.08,lt);N(a,s+.4,$,c,t,_),A(a,s+.4,$,c,e,_);const n=V.count>>1;for(let h=-n;h<=n;h++){const m=w+h*V.pitch,l=i.south+.1;u(m-1.2,m-1.1,$,V.head,l-.12,l+.12,_),u(m+1.1,m+1.2,$,V.head,l-.12,l+.12,_);for(const d of[-1,1])st(m+d*1.1,-d,1.1,l,$,V.head-.12,V.open.includes(h),1)}}function st(t,e,s,a,c,n,h,m){const d=(f,b,g,q,T,G)=>{const[mt,O]=[t+e*f,t+e*b].sort((rt,it)=>rt-it);h?u(t-T,t+T,g,q,...[a+m*f,a+m*b].sort((rt,it)=>rt-it),G):u(mt,O,g,q,a-T,a+T,G)};d(0,s,c+.02,n,.05,_);const o=4,r=(n-c-.9)/o;for(let f=0;f<o;f++)d(s*.3,s*.7,c+.95+r*f,c+.95+r*(f+.55),.05+.012,Qe);d(s*.84,s*.9,c+.95,c+1.5,.05+.05,X)}for(const t of Dt.open)for(const e of[-1,1])st(w+t*Dt.pitch+e*1.03,-e,1,1.55+.257*Math.max(0,Math.abs(t*Dt.pitch)-3.25),$+.05,7.55,!0,-1);{const{west:t,east:e,south:s,north:a,parapet:c}=ct,n=$-3.86,h=$+c;N(a,s,n,$,t,kt),A(a,s,n,$,e,kt),x(t,e,n,$,s,kt),u(t-.09,t,$,h,a,s,_),u(e,e+.09,$,h,a,s,_),u(t-.09,e+.09,$,h,s,s+.09,_);for(const o of[t,e])u(o-.07,o+.07,h,h+.06,a,s,X);u(t,e,h-.06,h,a-.04,a+.02,X);for(let o=t+.15;o<e;o+=.15)u(o-.012,o+.012,$,h,a-.02,a,U);const m=s-a,l=3,d=(e-t)/l;v([t,$,a],[t,n,a+Math.min(m,7.6)],[e,n,a+Math.min(m,7.6)],[e,$,a],U);for(let o=0;o<=l;o++){const r=t+d*o,f=.95;v([r-.09,$+f,a+.1],[r-.09,n+f,s-.02],[r+.09,n+f,s-.02],[r+.09,$+f,a+.1],X)}for(const[o,r,f,b]of be)u(o,r,$+.4,$+.47,f,b,_),u(o+.12,r-.12,$,$+.4,f+.15,b-.15,U)}for(const t of Lt.places){const{height:e,ring:s,reach:a}=Lt;B(w,t,[[s-.05,e-.11],[s+.05,e-.11],[s+.05,e+.11],[s-.05,e+.11],[s-.05,e-.11]],32,X);for(let c=0;c<11;c++){const n=Math.PI*2*c/11,h=w+a*Math.cos(n),m=t+a*Math.sin(n);B(h,m,[[.24,e-.8],[.13,e-.12]],12,lt),B(h,m,[[.135,e-.12],[.135,e+.12]],12,X),B(h,m,[[.13,e+.12],[.25,e+.92]],12,lt),B(h,m,[[0,e-.8],[.24,e-.8]],12,lt)}for(let c=0;c<3;c++){const n=Math.PI*2*c/3+.4;u(w+Math.cos(n)*.5-.012,w+Math.cos(n)*.5+.012,e+.1,i.spring+i.radius-.1,t+Math.sin(n)*.5-.012,t+Math.sin(n)*.5+.012,U)}}for(let t=0;t<we.count;t++){const[e,s]=Ae(t),a=i.south,c=16,n=(h,m,l)=>Array.from({length:c+1},(d,o)=>{const r=-Math.PI*2*o/c,f=Math.cos(r),b=Math.sin(r),g=Math.hypot(l,1-l);return[[e+h*f,s+h*b,a-m],[f*l/g,b*l/g,(l-1)/g]]});p.strip([n(.23,0,1),n(.23,.12,1),n(.17,.14,0)],X),p.strip([n(.17,.14,.8),n(.13,.24,.5),n(0,.29,0)],lt)}for(const[t,e,s,a]of Nt.places){const{height:c}=Nt,n=(r,f)=>[t+s*r-Math.abs(a)*f,t+s*r+Math.abs(a)*f,e+a*r-Math.abs(s)*f,e+a*r+Math.abs(s)*f],[h,m]=[n(0,.03),n(.34,.03)],l=[Math.min(h[0],m[0]),Math.max(h[1],m[1]),Math.min(h[2],m[2]),Math.max(h[3],m[3])];u(l[0],l[1],c-.02,c+.02,l[2],l[3],U);const[d,o]=[t+s*.3,e+a*.3];u(d-.13,d+.13,c-.19,c+.19,o-.13,o+.13,U),L(d-.1,d+.1,o-.1,o+.1,c+.2,lt),F(d-.1,d+.1,o-.1,o+.1,c-.2,lt)}function B(t,e,s,a,c){const n=s.map(([h,m],l)=>{const[d,o]=[s[Math.max(0,l-1)],s[Math.min(s.length-1,l+1)]],r=[o[1]-d[1],d[0]-o[0]],f=Math.hypot(...r)||1;return Array.from({length:a+1},(b,g)=>{const q=Math.PI*2*g/a,T=Math.cos(q),G=Math.sin(q);return[[t+h*T,m,e+h*G],[T*r[0]/f,r[1]/f,G*r[0]/f]]})});p.strip(n,c)}{const{west:t,east:e,south:s,north:a,ceiling:c}=S;F(t,e,a,s,c,P),z(N,a,s,c,t,S.level-.02),z(A,a,s,c,e,S.level-.02);const n=2.32,h=Math.floor((e-t)/n),m=(t+e)/2-h*n/2;for(let o=0;o<=h;o++){const r=m+o*n;if(o%2===0&&u(r-.22,r+.22,c-.8,c,a,s,P),E.some(([g,q])=>r>g-.35&&r<q+.35)||u(r-.36,r+.36,I,c-.8,s-.16,s,Ye),u(r-.3,r+.3,7.6,c,a,a+.2,P),o===h)break;const f=r+.485,b=r+n-.485;for(const[g,q]of[[a+.05,!0],[s-.05,!1]])if(!(!q&&E.some(([T,G])=>b>T&&f<G))){(q?D:x)(f,b,9.9,12.7,g,It);for(let T=0;T<=3;T++){const G=f+(b-f)*T/3;u(G-.03,G+.03,9.9,12.7,g-.05,g+.05,_)}for(let T=0;T<=4;T++)u(f,b,9.9+.7*T-.025,9.9+.7*T+.025,g-.04,g+.04,_)}}for(let o=0;o<et.count;o++)for(const r of et.rows){const f=qe(o),{height:b,half:g}=et;u(f-g,f+g,b,b+.12,r-.2,r+.2,U),F(f-g+.04,f+g-.04,r-.17,r+.17,b-.01,lt);for(const q of[-g+.1,g-.1])u(f+q-.01,f+q+.01,b+.1,c,r-.01,r+.01,U)}u(-4.42,3.32,7.8,9.89,a,a+.4,U);const l=[t,...wt.flatMap(o=>[o.west,o.east]),e],d=wt[0].ceiling;for(let o=0;o<l.length;o+=2)z(D,l[o],l[o+1],d,a+.06,S.level-.02),x(l[o],l[o+1],3.4,d,a-.24,tt);D(t,e,d,c,a,P),x(t,e,d,15.3,a-.24,tt),L(t,e,a-.24,a,15.3,tt);for(let o=0;o<=h;o++){const r=m+o*n;if(u(r-.26,r+.26,9.7,15,a-.38,a-.24,tt),o===h)break;u(r+.62,r+n-.62,14.36,14.86,a-.3,a-.24,tt),u(r+.76,r+n-.76,14.46,14.76,a-.34,a-.3,tt),u(r+.4,r+n-.4,10.52,10.7,a-.4,a-.24,tt),x(r+.485,r+n-.485,10.7,14.1,a-.26,It);for(let f=0;f<=3;f++){const b=r+.485+1.35*f/3;u(b-.03,b+.03,10.7,14.1,a-.31,a-.25,_)}for(let f=0;f<=5;f++)u(r+.485,r+n-.485,10.68+.68*f,10.72+.68*f,a-.3,a-.25,_)}u(t,e,8.35,9.7,a-.4,a-.24,tt),u(t,e,15,15.3,a-.5,a-.24,tt)}for(const t of wt){const{west:e,east:s,south:a,north:c,head:n,ceiling:h}=t,m=S.level;F(e,s,c,a,h,P),L(e,s,c,a,h+.2,Vt);for(const l of[c,a]){u(e,s,n,h+.2,l-.1,l+.1,Vt);for(const[d,o]of ze(t)){Q(d,o,m,n,l);for(const r of[d,o])u(r-.04,r+.04,m,n,l-.05,l+.05,U)}for(const d of t.doors)for(const o of[-1,1])Q(...[d+o*t.clear/2,d+o*t.clear].sort((r,f)=>r-f),m+.04,n,l+.07)}for(const l of[e,s]){N(c,a,m,h,l+.02,yt,M.quad),A(c,a,m,h,l-.02,yt,M.quad);for(let d=c;d<=a;d+=(a-c)/4)u(l-.05,l+.05,m,h,d-.04,d+.04,U)}}function Q(t,e,s,a,c){D(t,e,s,a,c,yt,M.quad),x(t,e,s,a,c,yt,M.quad)}const nt=({ids:t,position:e})=>s=>s.some(a=>t[a]===tt||e[3*a+2]<S.north-.1);return{...Ce(p),solid:Ht(p,nt(p)),clear:Ht(M,nt(M))}}const to=`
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
vec4 world=modelMatrix*vec4(position,1.);P=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,eo=`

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
}`,oo=p=>p.map(M=>M.toFixed(3)).join(","),ao=p=>[0,1,10].includes(p)?1:p===2?2:3,so=`
precision highp sampler2DArray;
uniform bool daylight;
uniform sampler2DArray baked;uniform sampler2D minerals;
uniform float peaks[22];uniform vec4 sunLayers,sunShares;

uniform vec3 sunAt,eyeAt;uniform float haze,used;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind,reached;
${me}
${ge}
${eo}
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
float middles[3]=float[3](${oo(Lt.places)});
for(int i=0;i<3;i++){
vec3 c=vec3(-.24,${Lt.height.toFixed(2)},middles[i])-p;
float t=dot(c,r);
if(t<=0.||back)continue;
vec3 miss=r*t-c;float soft=.25+.045*t;
float ring=length(miss.xz)-1.3;
seen=mix(seen,lamp,(daylight?.35:.85)*(1.-smoothstep(.12,.45+soft,abs(ring)))*(1.-smoothstep(.5,1.+soft,abs(miss.y))));
}
if(back){
float t=(${et.height.toFixed(2)}-p.y)/max(.02,r.y),soft=.1+.045*t;vec3 q=p+r*t;
float row=min(abs(q.z-(${et.rows[0].toFixed(2)})),abs(q.z-(${et.rows[1].toFixed(2)})));
float x=abs(mod(q.x+.2+${(et.pitch/2).toFixed(2)},${et.pitch.toFixed(2)})-${(et.pitch/2).toFixed(2)});
seen=mix(seen,lamp,(daylight?.3:.9)*edge(.2-row,soft)*edge(${et.half.toFixed(2)}-x,soft)*min(1.,.4/soft));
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

void main(){paint();}`,Jt={survey:At,clearing:[[-6.4,6.2,-.3,.3],[-34.8,34.4,-52.9,-52.2]]},no=[[.8,.72,.55],[.79,.715,.56],[.43,.42,.405],[.1,.16,.135],[.34,.19,.105],[.66,.49,.21],[1,.95,.84],[.09,.1,.1],[.36,.2,.15],[.8,.86,.9],[.82,.74,.57],[.3,.22,.16],[.555,.445,.365],[.62,.72,.74],[.13,.17,.19]],ro={GAIN:"22.",LAMPS:"2.4",SUNGAIN:"26.",HAZE:!0};async function io(p){const M=await ye("/great-hall-light.bin");if(!M.ok)throw Error("Light of the station hall unavailable");const v=await M.blob(),{width:x,height:D,lengths:N}=qt,A=new le(null,x,D,N.length);A.format=fe,A.minFilter=A.magFilter=he,A.source.dataReady=!1,A.needsUpdate=!0;let L=0;for(const[F,u]of N.entries()){const I=await createImageBitmap(v.slice(L,L+=u,"image/webp"),{premultiplyAlpha:"none",colorSpaceConversion:"none"});await Be(),p.copyTextureToTexture(new ue(I),A,null,new xt(0,0,F)),I.close()}return A}const Zt=Math.PI/180;function Kt(p,M){let v=0;for(;v<p.length-2&&M>p[v+1];)v++;return[v,Math.min(1,Math.max(0,(M-p[v])/(p[v+1]-p[v])))]}function co(p,M){const v=[];for(let x=0;x<p.length;x+=3)M(p[x])&&v.push(p[x],p[x+1],p[x+2]);return new p.constructor(v)}function lo(p,M){const v=new de,x=new xt;for(const D of M)v.expandByPoint(x.fromArray(p,3*D));return v.getBoundingSphere(new pe)}async function So(p,M,v){const x=new se,{solid:D,clear:N}=Xe(),A=await io(p);x.position.set(At.x,0,At.z),x.rotation.y=At.yaw,x.updateMatrixWorld(!0);const L={daylight:Fe,minerals:_e,...ve,colours:{value:no.map(R=>new xt(...R))},baked:{value:A},lightSize:{value:new ie(qt.width,qt.height)},peaks:{value:qt.peaks},sunLayers:{value:new Ct(2,2,2,2)},sunShares:{value:new Ct},sunAt:{value:new xt(0,1,0)},eyeAt:{value:new xt},haze:{value:.007},used:{value:1}},F=[];for(const[R,ot]of[[D,{PART:[0,1,2,3]}],[N,{CLEAR:[!1,!0]}]]){const{position:J,normal:Z,lit:ut,ids:ft,index:ht,inner:at}=R,K=R===N,j={position:new gt(J,3),normal:new gt(Z,3,!0),lit:new gt(ut,2),finish:new gt(ft,1)},W=ht.subarray(0,at),pt=ht.subarray(at);for(const[dt,H]of Object.entries(ot))for(const E of H){const Y=E?K?W:co(W,nt=>ao(ft[nt])===E):pt,st={[dt]:K||E};if(!Y.length)continue;const B=new ne;for(const nt in j)B.setAttribute(nt,j[nt]);B.setIndex(new gt(Y,1)),B.boundingSphere=lo(J,Y);const Q=new Qt(B,new Yt({vertexShader:to,fragmentShader:so,uniforms:L,defines:{...ro,...st},transparent:K,depthWrite:!K,side:re}));E&&F.push(Q),x.add(Q)}}const u=Ze(),I=[...x.children];x.add(u.mesh),await je(p,x.children,M,1,v);const z=new ce().copy(x.matrixWorld).invert();let C="";return{group:x,open(){He([Jt]),Wt({...Le,people:Pe()})},update(R){u.update(L.eyeAt.value.copy(R).applyMatrix4(z));const{x:ot,y:J,z:Z}=L.eyeAt.value,ut=Math.max(Z-.5,-56-Z,Math.abs(ot)-34,J-23),ft=ut<=0||J<45&&(Z>0?Z<190:Z<-50&&Z>-170);for(const s of F)s.visible=ft;L.used.value=1-.38*Math.min(1,Math.max(0,ut/7));const[ht,at,K]=Ie.sunRay.value,j=`${ht},${at},${K}`;if(j===C)return;C=j;const{x:W,y:pt,z:dt}=L.sunAt.value.set(ht,at,K).transformDirection(z),H=Math.atan2(W,dt)/Zt,E=Math.asin(Math.min(1,pt))/Zt,[Y,st]=Kt(Se,H),[B,Q]=Kt(jt,E),nt=jt.length,t=(s,a)=>2+s*nt+a;L.sunLayers.value.set(t(Y,B),t(Y,B+1),t(Y+1,B),t(Y+1,B+1));const e=Math.min(1,Math.max(0,(88-Math.abs(H))/24))*Math.min(1,Math.max(0,(E+1)/4));L.sunShares.value.set((1-st)*(1-Q),(1-st)*Q,st*(1-Q),st*Q).multiplyScalar(e)},release(){Wt(),Ge([Jt]),A.dispose();for(const{geometry:R,material:ot}of I)R.dispose(),ot.dispose();u.release()}}}export{So as greatHall};
