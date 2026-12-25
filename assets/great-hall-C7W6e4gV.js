import{cn as Pe,a8 as ve,ac as xe,b0 as Le,cp as Se,g as _t,aa as Ie,ab as zt,D as De,V as Yt,a9 as Fe,M as $e,bN as _e,bc as Ce,K as Re,cb as Te}from"./core-BPiLL4g0.js";import{b as je,d as Ee,e as Ge,g as Ne}from"./kauppatori-CyHRuqEV.js";import{cY as qt,J as We,bv as Ue,cZ as He,c_ as Ve,b6 as Be,b5 as Oe,c$ as Qt,af as Je}from"./index-Bn_3KTEq.js";import{L as Ze,b as Ke,s as Ye}from"./three-hUmQLgxP.js";import{b as Qe,r as Xe,e as to,a as Xt}from"./rail-feed-BURwS8Ng.js";import{p as Pt}from"./street-life-CqPZC9zx.js";import{s as eo}from"./walk-cycle-DJ1bDgeA.js";import{s as oo,l as ao}from"./street-random-BXc0GSDN.js";import"/hsl-3d/assets/data-ec80485c2a72929b45ae6b28.js";import"./coach-BDmE-_2G.js";import"./fleet-buffers-CZXWsKwI.js";import"./vehicle-datum-DwD3vuke.js";import"./portrait-sheet-BSyoFvK7.js";import"./face-shape-hNAYFYEM.js";import"./platform-profile-hGgZhnVH.js";const no=1024,so=784,ro=[78906,70406,42310,43458,45592,48536,43650,44278,48298,47914,72268,63698,50468,46164,44470,44286,47802,47832,42398,43332,45540,48218],io=[.64308,1.3601,.11323,.097508,.069711,.039848,.16031,.11903,.072395,.048304,.079441,.039132,.050869,.061328,.16036,.11958,.07189,.051256,.11349,.097374,.069957,.040399],Ct={width:no,height:so,lengths:ro,peaks:io},xt={x:140.5,z:395.5},Et=.998542,Gt=.053974,co=.054,te=(e,d)=>[xt.x+Et*e+Gt*d,xt.z-Gt*e+Et*d],ye=(e,d)=>[Et*(e-xt.x)-Gt*(d-xt.z),Gt*(e-xt.x)+Et*(d-xt.z)],Rt={...xt,yaw:co},x=-.24,T=4.22,h={west:x-9,east:x+9,south:-1.3,north:-30,spring:14.2,radius:9};h.spring+h.radius;const D={west:x-17.6,east:x+17.6,south:-12.5,north:-26.5,ceiling:13.7},F={west:x-8,east:x+8,south:-30,north:-35.8,ceiling:12.6},I={west:-34.1,east:33.7,south:-36.9,north:-52.5,ceiling:13.5,level:4.02},mt={west:x-6,east:x+6,south:.95,north:h.south,ceiling:7.3},lo={height:10.37,half:1.02},we={centre:13.45,radius:5.5,reveal:7,sill:8.9},Z={pitch:2.4,count:5,open:[-1,1],head:7},gt={centres:[x-4.9,x,x+4.9],width:3.4,head:8.9},vt=[{west:-20.25,east:-12.5,doors:[-18.2,-16.55,-14.7]},{west:-4.4,east:3.35,doors:[-2.3,.8]},{west:11.9,east:19.6,doors:[14,15.6,17.1]}].map(e=>({...e,south:-48.2,north:-55.4,head:6.7,ceiling:7.1,clear:1.5})),Nt={places:[-7.5,-15.5,-23.5],height:13.1,ring:1.05,reach:1.4},ot={rows:[-49.4,-40],height:12.35,half:.75,pitch:4.64,count:15},ho=e=>(I.west+I.east)/2+(e-(ot.count-1)/2)*ot.pitch,ee={height:7.9,places:[...[-1,1].flatMap(e=>[[x+e*9,-4.2,-e,0],[x+e*9,-9.8,-e,0],[x+e*17.6,-14.5,-e,0],[x+e*17.6,-24.5,-e,0]]),...[-7.6,7.6].map(e=>[x+e,-1.3,0,-1]),...[-13.5,13.5].flatMap(e=>[[x+e,-12.5,0,-1],[x+e,-26.5,0,1]]),...[-7.1,-2.45,2.45,7.1].map(e=>[x+e,-35.8,0,1])]},fo=[-4.8,-2.4,0,2.4,4.8].map(e=>[x+e,.05]),Mt={radius:7.95,count:11,from:.26},uo=e=>{const d=Mt.from+(Math.PI-2*Mt.from)*e/(Mt.count-1);return[x+Mt.radius*Math.cos(d),we.centre+Mt.radius*Math.sin(d)]},po=[-64,-32,0,32,64],oe=[6,18,33,50],U={west:-2.1,east:4.1,south:-3.5,north:-9.2,parapet:1.05},be=[[U.west-.62,U.west,U.north+1.2,U.south-.2],[U.east,U.east+.62,U.north+1.2,U.south-.2]],mo=be;function Me({west:e,east:d,doors:l,clear:v}){const y=[e,...l.flatMap(A=>[A-v/2,A+v/2]),d];return y.flatMap((A,k)=>k%2?[]:[[A,y[k+1]]])}const nt=.4,yt=({west:e,east:d,south:l,north:v})=>[e+nt,d-nt,v+nt,l-nt],Lt=(e,d,l,v)=>[e-d/2+nt,e+d/2-nt,l-nt-.1,v+nt+.1],go=e=>h.spring+Math.sqrt(Math.max(0,h.radius**2-(e-x)**2)),vo=[{area:yt({...h,north:F.south-.1}),ceiling:go},{area:yt(D),ceiling:()=>D.ceiling},{area:yt({...F,south:F.south+1.5}),ceiling:()=>F.ceiling},...gt.centres.map(e=>({area:Lt(e,gt.width,I.south,F.north),ceiling:()=>gt.head})),{area:yt(I),ceiling:()=>I.ceiling-.9},{area:yt(mt),ceiling:()=>mt.ceiling},...Z.open.map(e=>({area:Lt(x+e*Z.pitch,Z.pitch-.1,h.south,h.south+.2),ceiling:()=>Z.head})),...[-1.5,1.5].map(e=>({area:Lt(x+e*qt.pitch,qt.pitch*2,.1,2.2),ceiling:()=>7.4})),...vt.flatMap(e=>[{area:yt(e),ceiling:()=>e.ceiling},...e.doors.flatMap(d=>[e.south,e.north].map(l=>({area:Lt(d,e.clear,l,l),ceiling:()=>e.head}))),{area:[e.west+nt,e.east-nt,-62.5,e.north-nt],ceiling:()=>1/0}]),{area:[-10,9.5,1.95,6.5],ceiling:()=>1/0},{area:[-34,33.7,-65,-61],ceiling:()=>1/0}],xo=[[U.west,U.east,U.north,U.south],...be,...vt.flatMap(({west:e,east:d,south:l,doors:v,clear:y})=>[[e,e,I.north,l],[d,d,I.north,l],...Me({west:e,east:d,doors:v,clear:y}).map(([A,k])=>[A,k,l,l])])].map(([e,d,l,v])=>[e-.34,d+.34,l-.34,v+.34]),ae=([e,d,l,v],y,A)=>y>=e&&y<=d&&A>=l&&A<=v;function yo(e,d){const[l,v]=ye(e,d);let y=-1/0;for(const{area:A,ceiling:k}of vo)ae(A,l,v)&&(y=Math.max(y,k(l)-.35));return y>-1/0&&xo.some(A=>ae(A,l,v))?-1/0:y}function wo(e,d){const[l,v]=ye(e,d);return ke(l,v)?Wt(v):-1/0}const bo={ceiling:yo,floor:wo};function Wt(e){const d=Math.max(0,Math.min(1,(I.south-e)/(I.south-I.north)));return T+(I.level-T)*d}const Mo=[h,D,{...F,north:I.south},I,mt,...vt],ke=(e,d)=>Mo.some(({west:l,east:v,south:y,north:A})=>e>=l&&e<=v&&d>=A&&d<=y),St={u:-.55,y:8.86,wide:7.5,high:1.9},Jt={wide:1600,high:406},Zt=2,Tt=8,ne=38,ko=75;function zo(e,d){return!e||d-e.received>to?[]:e.rows.filter(l=>l.at>d-45e3).slice(0,Zt*Tt).map(l=>({time:Xt(l.scheduled,d),late:!l.cancelled&&l.delay>0?"~"+Xt(l.at,d):"",label:l.label,to:l.destination,track:l.cancelled?"":l.track,cancelled:l.cancelled}))}function se(e,d){const{wide:l,high:v}=Jt,y=l/Zt,A=(v-ne)/Tt;e.fillStyle="#0b1420",e.fillRect(0,0,l,v);const k=(L,q,r,z,u,w="left",S=400)=>{e.font=`${z>=28?600:400} ${z}px Arial`,e.textAlign=w,e.fillStyle=u,e.fillText(L,q,r,S)};e.textBaseline="middle";for(let L=0;L<Zt;L++){const q=L*y;for(const[r,z,u]of[["Lähtee  Departs",22],["Juna  Train",226],["Määränpää  To",356],["Raide  Track",y-24,"right"]])k(r,q+z,20,18,"#8fa6bd",u);for(let r=0;r<Tt;r++){const z=ne+(r+.5)*A,u=d[L*Tt+r];if(r%2&&(e.fillStyle="#121f2f",e.fillRect(q+8,z-A/2,y-16,A)),!u)continue;const w=u.cancelled?"#8a97a5":"#f3f7fb";k(u.time,q+22,z,32,w,"left",96),u.cancelled?k("Peruttu",q+122,z,24,"#ff8a70","left",96):u.late&&k(u.late,q+122,z,27,"#ffcf57","left",98),k(u.label,q+226,z,32,w,"left",122),k(u.to,q+356,z,32,w,"left",y-356-80),k(u.track,q+y-24,z,32,w,"right",60)}}}function Ao(){const e=document.createElement("canvas");e.width=Jt.wide,e.height=Jt.high;const d=e.getContext("2d"),l=new Pe(e);l.anisotropy=4,se(d,[]);const v=new ve({uniforms:{picture:{value:l}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb*1.04+.012,1.);}"}),y=new xe(new Le(St.wide,St.high),v);y.position.set(St.u,St.y,I.north+.42);let A="[]",k=-1/0,L=-1/0,q;const r=new AbortController;return{mesh:y,update(z){const u=Date.now();if(y.visible=z.z>I.north&&z.distanceTo(y.position)<ko,!y.visible||document.hidden||(u-k>Qe&&(k=u,Xe.board(r.signal).then(j=>{q=j,L=-1/0}).catch(()=>{})),u-L<5e3))return;L=u;const w=zo(q,u),S=JSON.stringify(w);S!==A&&(A=S,se(d,w),l.needsUpdate=!0,Ze())},release(){r.abort(),l.dispose(),v.dispose(),y.geometry.dispose()}}}const jt={plaster:0,vault:1,floor:2,tile:3,wood:4,brass:5,lamp:6,iron:7,brick:8,window:9,relief:10,copper:11,outside:12,glass:13,pane:14},{floor:qo,plaster:R,vault:Ht,tile:It,wood:H,brass:it,lamp:dt,iron:et,brick:Po,window:Vt,relief:Dt,copper:re,outside:ct,glass:At,pane:Lo}=jt,So=1024,Io={[qo]:.14,[dt]:1e9,[At]:1e9};function ie(){const e=[],d=[],l=[],v=[],y=[],A=[],k=(r,z,u)=>(e.push(...r),d.push(...z),l.push(u),l.length-1),L=(r,z)=>Math.hypot(r[0]-z[0],r[1]-z[1],r[2]-z[2]);function q(r,z,u){const w=Io[u]??.16,S=G=>G.reduce((O,V,K)=>O+(K?L(V[0],G[K-1][0]):0),0),j=Math.max(...r.map(S)),_=Math.max(...r[0].map((G,O)=>S(r.map(V=>V[O])))),X=G=>Math.max(2,Math.min(250,Math.ceil(G/w)+1)),st={w:X(j),h:X(_),rows:r,first:z,id:u};y.push(st),r.forEach((G,O)=>G.forEach((V,K)=>A.push([st,K/(G.length-1),O/(r.length-1)])))}return{position:e,normal:d,ids:l,index:v,charts:y,spot:A,quad(r,z,u,w,S){const j=z.map((W,at)=>W-r[at]),_=w.map((W,at)=>W-r[at]),X=[j[1]*_[2]-j[2]*_[1],j[2]*_[0]-j[0]*_[2],j[0]*_[1]-j[1]*_[0]],st=Math.hypot(...X)||1,G=X.map(W=>W/st);q([[[r,G],[z,G]],[[w,G],[u,G]]],l.length,S);const[O,V,K,N]=[r,z,w,u].map(W=>k(W,G,S));v.push(O,V,N,O,N,K)},strip(r,z){q(r,l.length,z);const u=r.map(w=>w.map(([S,j])=>k(S,j,z)));for(let w=1;w<u.length;w++)for(let S=1;S<u[w].length;S++)v.push(u[w-1][S-1],u[w][S-1],u[w][S],u[w-1][S-1],u[w][S],u[w-1][S])}}}function Do(){const e=ie(),d=ie(),{quad:l}=e,v=(t,o,n,a,s,c,f=l)=>f([o,n,s],[t,n,s],[t,a,s],[o,a,s],c),y=(t,o,n,a,s,c,f=l)=>f([t,n,s],[o,n,s],[o,a,s],[t,a,s],c),A=(t,o,n,a,s,c,f=l)=>f([s,n,o],[s,n,t],[s,a,t],[s,a,o],c),k=(t,o,n,a,s,c,f=l)=>f([s,n,t],[s,n,o],[s,a,o],[s,a,t],c),L=(t,o,n,a,s,c,f=l)=>f([t,s,a],[o,s,a],[o,s,n],[t,s,n],c),q=(t,o,n,a,s,c,f=l)=>f([t,s,n],[o,s,n],[o,s,a],[t,s,a],c);function r(t,o,n,a,s,c,f,b=l){v(t,o,n,a,s,f,b),y(t,o,n,a,c,f,b),k(s,c,n,a,t,f,b),A(s,c,n,a,o,f,b),L(t,o,s,c,a,f,b),q(t,o,s,c,n,f,b)}const z=5.4,u=(t,o,n,a,s,c=T)=>{t(o,n,c,z,s,It),t(o,n,z,a,s,R)},w=(t,o,n,a)=>L(t,o,n,a,T,jt.floor);w(h.west,h.east,h.north,U.north),w(h.west,U.west,U.north,h.south),w(U.east,h.east,U.north,h.south),w(U.west,U.east,U.south,h.south),w(D.west,h.west,D.north,D.south),w(h.east,D.east,D.north,D.south),w(F.west,F.east,F.north,F.south);for(const t of gt.centres)w(t-gt.width/2,t+gt.width/2,I.south,F.north);w(mt.west,mt.east,mt.north,mt.south+.35),l([I.west,Wt(I.south),I.south],[I.east,Wt(I.south),I.south],[I.east,I.level,I.north],[I.west,I.level,I.north],jt.floor);for(const{west:t,east:o,north:n}of vt)L(t,o,n-.3,I.north,I.level,jt.floor);const S=40,j=(t,o,n)=>[x+t*Math.cos(o),h.spring+t*Math.sin(o),n],_=(t,o,n=-1)=>Array.from({length:S+1},(a,s)=>{const c=Math.PI*s/S;return[j(t,c,o),[n*Math.cos(c),n*Math.sin(c),0]]}),X=Array.from({length:9},(t,o)=>h.south+(h.north-h.south)*o/8);e.strip(X.map(t=>_(h.radius,t)).reverse(),Ht);function st(t,o,n,a,s,c,f){const b=[[t,c],...Array.from({length:S+1},(g,$)=>[t,s,Math.PI*$/S]),[t,c,Math.PI]],m=g=>b.map(([,$,P])=>P===void 0||$===c&&P===Math.PI?[x+(P?-g:g),c,n]:[x+g*Math.cos(P),s+g*Math.sin(P),n]),M=m(t),i=m(o),p=[M,i].map(g=>g.map($=>[$,[0,0,a]]));e.strip(p.reverse(),f)}function G(t,o,n,a,s,c){const f=b=>[[[x+t,s,b],[-1,0,0]],...Array.from({length:S+1},(m,M)=>{const i=Math.PI*M/S;return[[x+t*Math.cos(i),a+t*Math.sin(i),b],[-Math.cos(i),-Math.sin(i),0]]}),[[x-t,s,b],[1,0,0]]];e.strip([f(o),f(n)],c)}const O=15;for(let t=1;t<O;t++){const o=h.south+(h.north-h.south)*t/O,n=h.radius-.09;e.strip([_(n,o-.09),_(n,o+.09)],Ht);for(const[a,s]of[[o-.09,-1],[o+.09,1]]){const c=[_(n,a),_(h.radius,a)].map(f=>f.map(([b])=>[b,[0,0,s]]));e.strip(s>0?c.reverse():c,Ht)}}const{centre:V,radius:K,reveal:N,sill:W}=we;{const t=(m,M,i)=>M+Math.sqrt(Math.max(0,m*m-i*i)),o=(m,M,i,p,g)=>{const $=M<0?(P,C,E,J)=>l(C,P,J,E,R):(P,C,E,J)=>l(P,C,E,J,R);for(let P=0;P<60;P++){const C=h.radius*(P/30-1),E=h.radius*((P+1)/30-1),J=tt=>Math.abs(tt)>=i-1e-6?g:t(i,p,tt),kt=[C,...[-i,i].filter(tt=>tt>C+1e-6&&tt<E-1e-6),E];for(let tt=1;tt<kt.length;tt++){const ft=kt[tt-1],ut=kt[tt],ze=(ft+ut)/2,Kt=Math.abs(ze)>i,Ae=Kt?g:J(ft),qe=Kt?g:J(ut);$([x+ft,Ae,m],[x+ut,qe,m],[x+ut,t(h.radius,h.spring,ut),m],[x+ft,t(h.radius,h.spring,ft),m])}}};o(h.south,-1,N,V,W);const n=(m,M,i)=>[[m,i],...Array.from({length:S+1},(p,g)=>[m*Math.cos(Math.PI*g/S),V+m*Math.sin(Math.PI*g/S)]),[-m,i]].map(([p,g])=>[x+p,g,M]),a=5;for(let m=0;m<a;m++){const M=N+(K-N)*m/a,i=N+(K-N)*(m+1)/a,p=h.south+2.1*m/a,g=h.south+2.1*(m+1)/a;G(M-.001,p,g,V,W,m%2?Dt:R);const[$,P]=[n(M,g,W),n(i,g,W)];e.strip([P,$].map(C=>C.map(E=>[E,[0,0,-1]])),m%2?R:Dt)}L(x-N,x+N,h.south,h.south+2.3,W,R);const{height:s,half:c}=lo,f=h.south+2.08;r(x-c+.1,x+c-.1,s-c+.1,s+c-.1,f+.04,f+.2,H),r(x-.42,x+.42,s-.42,s+.42,f-.02,f+.04,et);for(const m of[-1,1])r(...[m*c,m*(c-.14)].map(M=>x+M).sort((M,i)=>M-i),s-c,s+c,f-.04,f+.22,it),r(x-c+.14,x+c-.14,...[m*c,m*(c-.14)].map(M=>s+M).sort((M,i)=>M-i),f-.04,f+.22,it);v(h.west,h.east,Z.head,W,h.south,R);const b=Z.pitch*Z.count/2;for(const[m,M]of[[h.west,x-b],[x+b,h.east]])u(v,m,M,Z.head,h.south);r(x-b-.2,x+b+.2,Z.head-.12,Z.head+.12,h.south-.14,h.south,R),r(x-N-.25,x+N+.25,W-.3,W,h.south-.22,h.south,R),o(h.north,1,N+.6,h.spring,D.ceiling),st(6.6,N+.6,h.north-.25,1,h.spring,D.ceiling,R),G(N+.6,h.north-.25,h.north,h.spring,D.ceiling,R),G(6.6,h.north-.5,h.north-.25,h.spring,D.ceiling,R);for(let m=0;m<40;m++){const M=6.6*(m/20-1),i=6.6*((m+1)/20-1);l([x+M,D.ceiling,h.north-.5],[x+i,D.ceiling,h.north-.5],[x+i,t(6.6,h.spring,i),h.north-.5],[x+M,t(6.6,h.spring,M),h.north-.5],R)}y(h.west,h.east,F.ceiling,D.ceiling,h.north,R),L(h.west,h.east,h.north-.5,h.north,D.ceiling,R)}for(const[t,o,n,a]of[[-1,h.west,A,k],[1,h.east,k,A]]){const s=(i,p,g,$)=>n(i,p,g,$,o,R);for(const[i,p]of[[D.south,h.south],[h.north,D.north]])u(n,i,p,h.spring,o);s(D.north,D.south,D.ceiling,h.spring);const c=t<0?D.west:D.east,[f,b]=t<0?[c,o]:[o,c];u(v,f,b,D.ceiling,D.south),u(y,f,b,D.ceiling,D.north),u(n,D.north,D.south,D.ceiling,c),q(f,b,D.north,D.south,D.ceiling,R);const m=(D.north+D.south)/2,M=c-t*.09;r(...[c,M].sort((i,p)=>i-p),T,8.6,m-3.6,m+3.6,H);for(const i of[D.south,D.north]){const p=i===D.south?1:-1,[g,$]=[i,i+p*1.7].sort((P,C)=>P-C);r(...[o,o-t*.12].sort((P,C)=>P-C),z,13.2,g,$,Dt),r(...[o+t*.1,o+t*2.2].sort((P,C)=>P-C),z,13.2,...[i,i-p*.12].sort((P,C)=>P-C),Dt)}for(const i of[-2.15,-4.9,-7.65,-10.4])r(...[o,o-t*.09].sort((p,g)=>p-g),z,12.9,i-.19,i+.19,R);r(...[o,o-t*.13].sort((i,p)=>i-p),12.9,13.2,D.south+1.7,h.south,R);for(const i of[h.north+.4,D.north-1.7-.3])r(...[o,o-t*.09].sort((p,g)=>p-g),z,13.2,i-.19,i+.19,R);r(...[o,o-t*.3].sort((i,p)=>i-p),h.spring-.22,h.spring,h.north,h.south,R);for(let i=h.south-.5;i>h.north;i-=.66)r(...[o,o-t*.24].sort((p,g)=>p-g),h.spring-.52,h.spring-.22,i-.13,i+.13,R)}q(F.west,F.east,F.north,F.south,F.ceiling,R);for(const[t,o]of[[h.west,F.west],[F.east,h.east]])u(y,t,o,F.ceiling,h.north);u(A,F.north,F.south,F.ceiling,F.west),u(k,F.north,F.south,F.ceiling,F.east);const{centres:at,width:pt,head:B}=gt,Y=at.map(t=>[t-pt/2,t+pt/2]),lt=(t,o)=>[t,...Y.flat(),o];for(const[t,o,n,a,s]of[[y,F.north,F.west,F.east,F.ceiling],[v,I.south,I.west,I.east,I.ceiling]]){const c=lt(n,a);for(let f=0;f<c.length;f+=2)u(t,c[f],c[f+1],B,o);t(n,a,B,s,o,R)}for(const[t,o]of Y){A(I.south,F.north,T,B,t,H),k(I.south,F.north,T,B,o,H),q(t,o,I.south,F.north,B,H),r(t-.1,o+.1,B,B+.5,F.north-.1,F.north+.1,H),y(t,o,B+.5,B+3,F.north+.03,Vt);for(let n=0;n<=4;n++)r(t+(o-t)*n/4-.07,t+(o-t)*n/4+.07,B+.5,B+3,F.north,F.north+.12,H)}{const{west:t,east:o,south:n,north:a,ceiling:s}=mt;q(t,o,a,n+.4,s,R);for(const[f,b]of fo)r(f-.27,f+.27,s-.07,s,b-.27,b+.27,it),q(f-.23,f+.23,b-.23,b+.23,s-.08,dt);A(a,n+.4,T,s,t,H),k(a,n+.4,T,s,o,H);const c=Z.count>>1;for(let f=-c;f<=c;f++){const b=x+f*Z.pitch,m=h.south+.1;r(b-1.2,b-1.1,T,Z.head,m-.12,m+.12,H),r(b+1.1,b+1.2,T,Z.head,m-.12,m+.12,H);for(const M of[-1,1])rt(b+M*1.1,-M,1.1,m,T,Z.head-.12,Z.open.includes(f),1)}}function rt(t,o,n,a,s,c,f,b){const M=(g,$,P,C,E,J)=>{const[kt,tt]=[t+o*g,t+o*$].sort((ft,ut)=>ft-ut);f?r(t-E,t+E,P,C,...[a+b*g,a+b*$].sort((ft,ut)=>ft-ut),J):r(kt,tt,P,C,a-E,a+E,J)};M(0,n,s+.02,c,.05,H);const i=4,p=(c-s-.9)/i;for(let g=0;g<i;g++)M(n*.3,n*.7,s+.95+p*g,s+.95+p*(g+.55),.05+.012,Lo);M(n*.84,n*.9,s+.95,s+1.5,.05+.05,it)}for(const t of qt.open)for(const o of[-1,1])rt(x+t*qt.pitch+o*1.03,-o,1,1.55+.257*Math.max(0,Math.abs(t*qt.pitch)-3.25),T+.05,7.55,!0,-1);{const{west:t,east:o,south:n,north:a,parapet:s}=U,c=T-3.86,f=T+s;A(a,n,c,T,t,It),k(a,n,c,T,o,It),v(t,o,c,T,n,It),r(t-.09,t,T,f,a,n,H),r(o,o+.09,T,f,a,n,H),r(t-.09,o+.09,T,f,n,n+.09,H);for(const i of[t,o])r(i-.07,i+.07,f,f+.06,a,n,it);r(t,o,f-.06,f,a-.04,a+.02,it);for(let i=t+.15;i<o;i+=.15)r(i-.012,i+.012,T,f,a-.02,a,et);const b=n-a,m=3,M=(o-t)/m;l([t,T,a],[t,c,a+Math.min(b,7.6)],[o,c,a+Math.min(b,7.6)],[o,T,a],et);for(let i=0;i<=m;i++){const p=t+M*i,g=.95;l([p-.09,T+g,a+.1],[p-.09,c+g,n-.02],[p+.09,c+g,n-.02],[p+.09,T+g,a+.1],it)}for(const[i,p,g,$]of mo)r(i,p,T+.4,T+.47,g,$,H),r(i+.12,p-.12,T,T+.4,g+.15,$-.15,et)}for(const t of Nt.places){const{height:o,ring:n,reach:a}=Nt;Q(x,t,[[n-.05,o-.11],[n+.05,o-.11],[n+.05,o+.11],[n-.05,o+.11],[n-.05,o-.11]],32,it);for(let s=0;s<11;s++){const c=Math.PI*2*s/11,f=x+a*Math.cos(c),b=t+a*Math.sin(c);Q(f,b,[[.24,o-.8],[.13,o-.12]],12,dt),Q(f,b,[[.135,o-.12],[.135,o+.12]],12,it),Q(f,b,[[.13,o+.12],[.25,o+.92]],12,dt),Q(f,b,[[0,o-.8],[.24,o-.8]],12,dt)}for(let s=0;s<3;s++){const c=Math.PI*2*s/3+.4;r(x+Math.cos(c)*.5-.012,x+Math.cos(c)*.5+.012,o+.1,h.spring+h.radius-.1,t+Math.sin(c)*.5-.012,t+Math.sin(c)*.5+.012,et)}}for(let t=0;t<Mt.count;t++){const[o,n]=uo(t),a=h.south,s=16,c=(f,b,m)=>Array.from({length:s+1},(M,i)=>{const p=-Math.PI*2*i/s,g=Math.cos(p),$=Math.sin(p),P=Math.hypot(m,1-m);return[[o+f*g,n+f*$,a-b],[g*m/P,$*m/P,(m-1)/P]]});e.strip([c(.23,0,1),c(.23,.12,1),c(.17,.14,0)],it),e.strip([c(.17,.14,.8),c(.13,.24,.5),c(0,.29,0)],dt)}for(const[t,o,n,a]of ee.places){const{height:s}=ee,c=(p,g)=>[t+n*p-Math.abs(a)*g,t+n*p+Math.abs(a)*g,o+a*p-Math.abs(n)*g,o+a*p+Math.abs(n)*g],[f,b]=[c(0,.03),c(.34,.03)],m=[Math.min(f[0],b[0]),Math.max(f[1],b[1]),Math.min(f[2],b[2]),Math.max(f[3],b[3])];r(m[0],m[1],s-.02,s+.02,m[2],m[3],et);const[M,i]=[t+n*.3,o+a*.3];r(M-.13,M+.13,s-.19,s+.19,i-.13,i+.13,et),L(M-.1,M+.1,i-.1,i+.1,s+.2,dt),q(M-.1,M+.1,i-.1,i+.1,s-.2,dt)}function Q(t,o,n,a,s){const c=n.map(([f,b],m)=>{const[M,i]=[n[Math.max(0,m-1)],n[Math.min(n.length-1,m+1)]],p=[i[1]-M[1],M[0]-i[0]],g=Math.hypot(...p)||1;return Array.from({length:a+1},($,P)=>{const C=Math.PI*2*P/a,E=Math.cos(C),J=Math.sin(C);return[[t+f*E,b,o+f*J],[E*p[0]/g,p[1]/g,J*p[0]/g]]})});e.strip(c,s)}{const{west:t,east:o,south:n,north:a,ceiling:s}=I;q(t,o,a,n,s,R),u(A,a,n,s,t,I.level-.02),u(k,a,n,s,o,I.level-.02);const c=2.32,f=Math.floor((o-t)/c),b=(t+o)/2-f*c/2;for(let i=0;i<=f;i++){const p=b+i*c;if(i%2===0&&r(p-.22,p+.22,s-.8,s,a,n,R),Y.some(([P,C])=>p>P-.35&&p<C+.35)||r(p-.36,p+.36,z,s-.8,n-.16,n,Po),r(p-.3,p+.3,7.6,s,a,a+.2,R),i===f)break;const g=p+.485,$=p+c-.485;for(const[P,C]of[[a+.05,!0],[n-.05,!1]])if(!(!C&&Y.some(([E,J])=>$>E&&g<J))){(C?y:v)(g,$,9.9,12.7,P,Vt);for(let E=0;E<=3;E++){const J=g+($-g)*E/3;r(J-.03,J+.03,9.9,12.7,P-.05,P+.05,H)}for(let E=0;E<=4;E++)r(g,$,9.9+.7*E-.025,9.9+.7*E+.025,P-.04,P+.04,H)}}for(let i=0;i<ot.count;i++)for(const p of ot.rows){const g=ho(i),{height:$,half:P}=ot;r(g-P,g+P,$,$+.12,p-.2,p+.2,et),q(g-P+.04,g+P-.04,p-.17,p+.17,$-.01,dt);for(const C of[-P+.1,P-.1])r(g+C-.01,g+C+.01,$+.1,s,p-.01,p+.01,et)}r(-4.42,3.32,7.8,9.89,a,a+.4,et);const m=[t,...vt.flatMap(i=>[i.west,i.east]),o],M=vt[0].ceiling;for(let i=0;i<m.length;i+=2)u(y,m[i],m[i+1],M,a+.06,I.level-.02),v(m[i],m[i+1],3.4,M,a-.24,ct);y(t,o,M,s,a,R),v(t,o,M,15.3,a-.24,ct),L(t,o,a-.24,a,15.3,ct);for(let i=0;i<=f;i++){const p=b+i*c;if(r(p-.26,p+.26,9.7,15,a-.38,a-.24,ct),i===f)break;r(p+.62,p+c-.62,14.36,14.86,a-.3,a-.24,ct),r(p+.76,p+c-.76,14.46,14.76,a-.34,a-.3,ct),r(p+.4,p+c-.4,10.52,10.7,a-.4,a-.24,ct),v(p+.485,p+c-.485,10.7,14.1,a-.26,Vt);for(let g=0;g<=3;g++){const $=p+.485+1.35*g/3;r($-.03,$+.03,10.7,14.1,a-.31,a-.25,H)}for(let g=0;g<=5;g++)r(p+.485,p+c-.485,10.68+.68*g,10.72+.68*g,a-.3,a-.25,H)}r(t,o,8.35,9.7,a-.4,a-.24,ct),r(t,o,15,15.3,a-.5,a-.24,ct)}for(const t of vt){const{west:o,east:n,south:a,north:s,head:c,ceiling:f}=t,b=I.level;q(o,n,s,a,f,R),L(o,n,s,a,f+.2,re);for(const m of[s,a]){r(o,n,c,f+.2,m-.1,m+.1,re);for(const[M,i]of Me(t)){ht(M,i,b,c,m);for(const p of[M,i])r(p-.04,p+.04,b,c,m-.05,m+.05,et)}for(const M of t.doors)for(const i of[-1,1])ht(...[M+i*t.clear/2,M+i*t.clear].sort((p,g)=>p-g),b+.04,c,m+.07)}for(const m of[o,n]){A(s,a,b,f,m+.02,At,d.quad),k(s,a,b,f,m-.02,At,d.quad);for(let M=s;M<=a;M+=(a-s)/4)r(m-.05,m+.05,b,f,M-.04,M+.04,et)}}function ht(t,o,n,a,s){y(t,o,n,a,s,At,d.quad),v(t,o,n,a,s,At,d.quad)}return{...Fo(e),solid:ce(e),clear:ce(d)}}function Fo({charts:e}){let d=0,l=0,v=0;for(const y of[...e].sort((A,k)=>k.h-A.h||k.w-A.w))d+y.w>So&&(d=0,l+=v,v=0),Object.assign(y,{x:d,y:l}),d+=y.w,v=Math.max(v,y.h);return{charts:e,lightHeight:Math.ceil((l+v)/4)*4}}function ce({position:e,normal:d,ids:l,index:v,spot:y}){const A=new Float32Array(l.length*2);y.forEach(([{x:q=0,y:r=0,w:z,h:u},w,S],j)=>{A[2*j]=q+.5+w*(z-1),A[2*j+1]=r+.5+S*(u-1)});const k=[],L=[];for(let q=0;q<v.length;q+=3){const r=v.slice(q,q+3);(r.some(z=>l[z]===ct||e[3*z+2]<I.north-.1)?L:k).push(...r)}return{lit:A,inner:k.length,position:new Float32Array(e),normal:Int8Array.from(d,q=>Math.round(q*127)),ids:Uint8Array.from(l),index:new(l.length>65535?Uint32Array:Uint16Array)([...k,...L])}}const $o=`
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
vec4 world=modelMatrix*vec4(position,1.);P=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,_o=`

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
}`,Co=e=>e.map(d=>d.toFixed(3)).join(","),Ro=`
precision highp sampler2DArray;
uniform bool daylight;
uniform sampler2DArray baked;uniform sampler2D minerals;
uniform float peaks[22];uniform vec4 sunLayers,sunShares;

uniform vec3 sunAt,eyeAt;uniform float haze,used;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind,reached;
${je}
${Ee}
${_o}
float stored(float layer){float v=texture(baked,vec3(spot,layer)).r;return v*v*peaks[int(layer)];}
float edge(float d,float blur){return smoothstep(-.5*blur,.5*blur,d);}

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
return f*open*exposureAt(vec3(ground.x,q.y+.2*sunAt.y,ground.y),vec3(.053974,0.,.998542),1.);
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
float middles[3]=float[3](${Co(Nt.places)});
for(int i=0;i<3;i++){
vec3 c=vec3(-.24,${Nt.height.toFixed(2)},middles[i])-p;
float t=dot(c,r);
if(t<=0.||back)continue;
vec3 miss=r*t-c;float soft=.25+.045*t;
float ring=length(miss.xz)-1.3;
seen=mix(seen,lamp,(daylight?.35:.85)*(1.-smoothstep(.12,.45+soft,abs(ring)))*(1.-smoothstep(.5,1.+soft,abs(miss.y))));
}
if(back){
float t=(${ot.height.toFixed(2)}-p.y)/max(.02,r.y),soft=.1+.045*t;vec3 q=p+r*t;
float row=min(abs(q.z-(${ot.rows[0].toFixed(2)})),abs(q.z-(${ot.rows[1].toFixed(2)})));
float x=abs(mod(q.x+.2+${(ot.pitch/2).toFixed(2)},${ot.pitch.toFixed(2)})-${(ot.pitch/2).toFixed(2)});
seen=mix(seen,lamp,(daylight?.3:.9)*edge(.2-row,soft)*edge(${ot.half.toFixed(2)}-x,soft)*min(1.,.4/soft));
}
return seen;
}

vec3 outdoors(vec3 n,vec3 view){
float sun=max(dot(n,sunVector),0.)*exposureAt(P,n,1.),grain=texture2D(minerals,vec2(at.x+at.z,at.y)/3.1).r-.5,wash=texture2D(minerals,vec2(at.x*.21,at.y*.017)).r-.5;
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
void main(){
vec3 n=normalize(facing),view=normalize(eyeAt-at);
if(dot(n,view)<0.)n=-n;
vec3 eye=cameraPosition-P;
if(kind==12.||at.z<-52.62){
vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x);
gl_FragColor=vec4(airlight(eye,outdoors(N,normalize(eye))),1.);
#ifdef CLEAR
gl_FragColor.a=.2;
#endif
return;
}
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
}else if(kind<2.5){
vec2 slab=at.xz/.6,cell=floor(slab),cut=abs(fract(slab)-.5),aa=max(vec2(.001),fwidth(slab));
float each=textureLod(minerals,(cell+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*1.7).r-.5;
vec2 line=smoothstep(.5-.004-aa,vec2(.5),cut);
float joint=max(line.x,line.y)*(1.-smoothstep(.25,.8,max(aa.x,aa.y)));

float worn=exp(-pow((at.x+.24-.9*sin(at.z*.13))/3.4,2.))*(.75+.5*cloud);
c*=1.+.12*each+.22*speck*near+.08*cloud+.06*worn;
c*=1.-.26*joint;
mirror=(1.-.8*joint)*(1.-.35*worn)*(.85+.5*cloud);
glossy=normalize(n+vec3(.010*each+.010*cloud,0.,.010*(each*7.-floor(each*7.)-.5)+.012*grain*near));
}else if(kind<3.5){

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
vec3 glow=sky*1.2;
if(!daylight)glow=vec3(.10,.13,.20);
c*=light;
if(kind==6.)c=daylight?vec3(.98,.94,.84)*(.78+.3*min(1.,steady)):vec3(1.34,1.13,.80);
else if(kind==9.)c=(daylight?vec3(.90,.96,1.)*sky:vec3(.09,.12,.19))*(.93+.2*cloud);
else if(kind==14.){c=vec3(.03,.035,.035);mirror=2.2;}
#ifdef CLEAR
mirror=2.2;c=vec3(0.);
#endif
if(mirror>0.){
vec3 r=reflect(-view,glossy);
float bare=1.-max(0.,dot(glossy,view)),shine=mirror*(.045+.62*pow(bare,4.));
#ifdef CLEAR
shine=.06+.7*pow(bare,4.);
#endif
vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*(.30+.45*min(1.,dot(light,vec3(.33)))));
if(kind==5.)c=c*.45+seen*tone*1.1;
else c=mix(c,seen,min(.55,shine));
}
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
#ifdef CLEAR
gl_FragColor.a=.10+.6*pow(1.-max(0.,dot(n,view)),4.);
#endif
}`,le=[[.13,.165,.235],[.5,.12,.17],[.36,.34,.29],[.115,.12,.13],[.1,.28,.28],[.22,.3,.4],[.6,.58,.52],[.718,.32,.16]],Ut=Z.pitch,[Ft,,$t]=gt.centres,[he,fe,ue]=vt.map(e=>e.doors),Bt=[[-3.3,4.2],[-3.3,1],[x-Ut,-.4],[x-Ut,-2.3],[-4.7,-5],[-4.5,-12]],de=[[2.9,4.2],[2.9,1],[x+Ut,-.4],[x+Ut,-2],[5.8,-2.3],[6.6,-5],[6.4,-9.8]],wt=e=>[[e,-45],[e,-47.4],[e,-56],[e,-58]],To=[[[-9,12],...Bt,[-1.6,-21],[x,-33],[x,-39],...wt(fe[0]),[-2.2,-64]],[[9,12.5],...de,[2.4,-21],[x,-33],[x,-39],...wt(fe[1]),[.9,-63.5]],[[-13,11],...Bt,[-4.6,-22],[Ft,-33],[Ft,-39],...wt(he[2]),[-15.6,-64.5]],[[14,11.5],...de,[4.8,-22],[$t,-33],[$t,-39],...wt(ue[1]),[15.8,-65]],[[-15.4,-15.2],[-10,-18],[-4,-26],[Ft,-33],[Ft,-39],...wt(he[1]),[-17,-64]],[[14.8,-24],[9,-22],[4.6,-27],[$t,-33],[$t,-39],...wt(ue[0]),[13.6,-64.5]],[[7.4,-11],[4,-17],[x,-27],[x,-33],[x,-39],[10,-43.5],[25,-44.5]],[[-7.6,12.5],...Bt,[-7,-16],[-14.6,-23.8]],[[-3.6,-10.4],[-5.5,-14],[-1.2,-24],[x,-33],[x,-39],[-8,-42.5],[-24,-43.6]],[[15.2,-14.6],[8,-17],[-6,-23.5],[-15.2,-21]]];function jo(e){for(let l=0;l<3;l++)e=[e[0],...e.slice(1).flatMap(([v,y],A)=>{const[k,L]=e[A];return[[k+.25*(v-k),L+.25*(y-L)],[k+.75*(v-k),L+.75*(y-L)]]}),e.at(-1)];const d=[0];for(let l=1;l<e.length;l++)d.push(d[l-1]+Math.hypot(e[l][0]-e[l-1][0],e[l][1]-e[l-1][1]));return{points:e,at:d,length:d.at(-1)}}function Ot({points:e,at:d},l,v){let y=1,A=d.length-1;for(;y<A;){const L=y+A>>1;d[L]<l?y=L+1:A=L}const k=Math.min(1,Math.max(0,(l-d[y-1])/(d[y]-d[y-1]||1)));return v[0]=e[y-1][0]+k*(e[y][0]-e[y-1][0]),v[1]=e[y-1][1]+k*(e[y][1]-e[y-1][1]),v}const bt=e=>{const d=Math.min(1,Math.max(0,e));return d*d*(3-2*d)},Eo=44,Go=130;function No(){let e;const d=[],l=[0,0],v=[0,0],y=[0,0],A=To.map(jo),k=()=>Array.from({length:Eo},(L,q)=>{const r=oo(ao([q,1919]));r();const z=We({attendance:Ue(q*5+2),locked:!0,ground:0,phase:r(),size:.92+.12*r(),skin:Math.sqrt(r()),hair:r(),choice:r(),coat:le[Math.floor(r()*le.length)]}),u=A[q%A.length],w=1.12+.35*r();return z.speed=w,z.case=r()<.42,z.idles=r()<.6?Pt.phone:Pt.waiting,z.way={line:u,speed:w,waits:[6+45*r(),10+75*r()],beside:.16+.12*r(),shift:1e3*r(),turned:[.9*(r()-.5),.9*(r()-.5)]},z});return function(q,r,z){if(d.length=0,Math.hypot(q.x-139,q.z-370)>Go)return d;e??(e=k());for(const u of e){const{line:w,speed:S,waits:j,beside:_,shift:X,turned:st}=u.way,G=w.length/S,O=(r+X)%(2*G+j[0]+j[1]),V=O>=G+j[1],K=V?O-G-j[1]:O,N=Math.min(w.length,K*S),W=K-G,at=V?w.length-N:N,pt=V?-1:1;Ot(w,at,l),Ot(w,Math.max(0,at-.3),v),Ot(w,Math.min(w.length,at+.3),y);let B=pt*(y[0]-v[0]),Y=pt*(y[1]-v[1]);const lt=Math.hypot(B,Y)||1;B/=lt,Y/=lt;const rt=_*bt(Math.min(N,w.length-N)/2.5),Q=l[0]-Y*rt,ht=l[1]+B*rt,t=bt(W/.8),[o,n]=te(Q,ht),[a,s]=te(Q+B,ht+Y),c=j[V?0:1],f=Math.PI*bt((W-1.2)/1.6)+st[+V]*bt((W-4)/2)*(1-bt((W-c+3)/2));u.dir=Math.atan2(a-o,s-n)+f,u.dx=Math.sin(u.dir),u.dz=Math.cos(u.dir),u.walk=Math.min(bt(K/.8),1-t),u.rested=1-u.walk,u.phase=N/eo(u)%1,u.prop=u.case?Pt.luggage:u.walk<.5?u.idles:Pt.none,u.vx=u.dx*S*u.walk,u.vz=u.dz*S*u.walk,u.px=u.ax=o,u.pz=u.az=n,u.ground=ke(Q,ht)?0:1,u.y=Wt(ht),u.gaze=.4*Math.sin(r*.17+u.phase*6+X)*(1-u.walk),u.dt=0,u.time=r,u.wanted=u.attendance<z,d.push(u)}return d}}const pe={survey:Rt,clearing:[[-6.4,6.2,-.3,.3],[-34.8,34.4,-52.9,-52.2]]},Wo=[[.8,.72,.55],[.79,.715,.56],[.43,.42,.405],[.1,.16,.135],[.34,.19,.105],[.66,.49,.21],[1,.95,.84],[.09,.1,.1],[.36,.2,.15],[.8,.86,.9],[.82,.74,.57],[.3,.22,.16],[.555,.445,.365],[.62,.72,.74],[.13,.17,.19]],Uo={GAIN:"22.",LAMPS:"2.4",SUNGAIN:"26.",HAZE:!0};async function Ho(e){const d=await Ne("/great-hall-light.bin");if(!d.ok)throw Error("Light of the station hall unavailable");const l=await d.blob(),{width:v,height:y,lengths:A}=Ct,k=new _e(null,v,y,A.length);k.format=Ce,k.minFilter=k.magFilter=Re,k.source.dataReady=!1,k.needsUpdate=!0;let L=0;for(const[q,r]of A.entries()){const z=await createImageBitmap(l.slice(L,L+=r,"image/webp"),{premultiplyAlpha:"none",colorSpaceConversion:"none"});await Je(),e.copyTextureToTexture(new Te(z),k,null,new _t(0,0,q)),z.close()}return k}const me=Math.PI/180;function ge(e,d){let l=0;for(;l<e.length-2&&d>e[l+1];)l++;return[l,Math.min(1,Math.max(0,(d-e[l])/(e[l+1]-e[l])))]}async function ra(e,d,l){const v=new Se,{solid:y,clear:A}=Do(),k=await Ho(e);v.position.set(Rt.x,0,Rt.z),v.rotation.y=Rt.yaw,v.updateMatrixWorld(!0);const L={daylight:Ke,minerals:He,...Ge,colours:{value:Wo.map(w=>new _t(...w))},baked:{value:k},lightSize:{value:new Fe(Ct.width,Ct.height)},peaks:{value:Ct.peaks},sunLayers:{value:new Yt(2,2,2,2)},sunShares:{value:new Yt},sunAt:{value:new _t(0,1,0)},eyeAt:{value:new _t},haze:{value:.007},used:{value:1}};for(const[w,S,j]of[[y,{},!1],[A,{CLEAR:!0},!0]]){const _=new Ie;_.setAttribute("position",new zt(w.position,3)),_.setAttribute("normal",new zt(w.normal,3,!0)),_.setAttribute("lit",new zt(w.lit,2)),_.setAttribute("finish",new zt(w.ids,1)),_.setIndex(new zt(w.index,1)),_.computeBoundingSphere(),_.userData.inner=w.inner,v.add(new xe(_,new ve({vertexShader:$o,fragmentShader:Ro,uniforms:L,defines:{...Uo,...S},transparent:j,depthWrite:!j,side:De})))}const q=Ao(),r=[...v.children];v.add(q.mesh),await Ve(e,v.children,d,1,l);const z=new $e().copy(v.matrixWorld).invert();let u="";return{group:v,open(){Oe([pe]),Qt({...bo,people:No()})},update(w){q.update(L.eyeAt.value.copy(w).applyMatrix4(z));const{x:S,y:j,z:_}=L.eyeAt.value,X=Math.max(_-.5,-56-_,Math.abs(S)-34,j-23),st=X<=0||j<45&&(_>0?_<190:_<-50&&_>-170);for(const{geometry:n}of r)n.setDrawRange(st?0:n.userData.inner,1/0);L.used.value=1-.38*Math.min(1,Math.max(0,X/7));const[G,O,V]=Ye.sunRay.value,K=`${G},${O},${V}`;if(K===u)return;u=K;const{x:N,y:W,z:at}=L.sunAt.value.set(G,O,V).transformDirection(z),pt=Math.atan2(N,at)/me,B=Math.asin(Math.min(1,W))/me,[Y,lt]=ge(po,pt),[rt,Q]=ge(oe,B),ht=oe.length,t=(n,a)=>2+n*ht+a;L.sunLayers.value.set(t(Y,rt),t(Y,rt+1),t(Y+1,rt),t(Y+1,rt+1));const o=Math.min(1,Math.max(0,(88-Math.abs(pt))/24))*Math.min(1,Math.max(0,(B+1)/4));L.sunShares.value.set((1-lt)*(1-Q),(1-lt)*Q,lt*(1-Q),lt*Q).multiplyScalar(o)},release(){Qt(),Be([pe]),k.dispose();for(const{geometry:w,material:S}of r)w.dispose(),S.dispose();q.release()}}}export{ra as greatHall};
