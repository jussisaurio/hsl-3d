import{aa as q0,ab as H,cj as r0,ac as D0,a8 as y0,D as v0,cA as L0}from"./core-DLfC1AW6.js";import{l as x0,t as F,k as j0,i as E0}from"./street-strips-BBuwB2Cd.js";import{b4 as F0,b0 as G0,aQ as O0,aT as R0,aM as C0,aw as T0,b5 as _0,b6 as w0,h as i0}from"./index-BfMq7x2F.js";import{p as c0,s as l0}from"./platform-profile-SQ3vKDKm.js";import{p as B0}from"./poster-art-DbMw-dpu.js";import{a as V0,i as K0,b as M0,s as m0,e as H0,l as W0,c as k0}from"./look-DVEldYbq.js";import{k as J0,d as z0}from"./three-DKOCxeaT.js";import"./fleet-buffers-D6y7bERu.js";import"/hsl-3d/assets/data-dbd7fee93cc0b2a56a87cfd3.js";import"./surface-5cTpeqpc.js";import"./carriage-materials-CMhW1ZzH.js";const N=Object.freeze({bench:0,bin:1,rack:2,bollard:3,planter:4,column:5,nameplate:6,cabinet:7,terrace:8,case:9,screen:10}),A0=Object.freeze([[.95,.34],[.26,.26],[1.15,.92],[.09,.09],[.8,.36],[.72,.72],[.07,.07],[.55,.24],[1.25,1.25],[.62,.1],[1.3,.62]]),Q0=Object.freeze(A0.map((t,s)=>s===N.terrace?[.92,.92]:t)),u0=50,X0=256,Y0=[Uint16Array,Uint16Array,Uint16Array,Uint8Array,Uint8Array],N0=t=>t+1&-2,Z0=t=>{let s=0;return Y0.map(r=>{const e=s;return s+=N0(t*r.BYTES_PER_ELEMENT),(o,a)=>new r(o,a+e,t)})};function tt(t){const s=new DataView(t).getUint32(0,!0),{names:r,tiles:e}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),o=e.reduce((u,[,f])=>u+f,0);if(4+s+6*o+2*N0(o)!==t.byteLength)throw Error("Invalid street kit");const[a,d,n,i,c]=Z0(o).map(u=>u(t,4+s)),l=new Map;let y=0;for(const[u,f]of e){const g=[];let b=0;for(let p=0;p<f;p++,y++)b+=a[y],g.push({x:b/u0,z:d[y]/u0,yaw:i[y]*2*Math.PI/X0,kind:c[y],variant:n[y]});l.set(u,g)}return{names:r,pieces:l}}const et=[[N.bench,5.5],[N.bin,7.6],[N.case,10.5],[N.screen,16],[N.bin,19.5],[N.bench,21.6],[N.case,26.5]],W=Math.PI/2-.054,ot=.55;function nt(){const t=new Map,s=Math.cos(W),r=Math.sin(W);for(const{ref:e,side:o,island:a}of F0.values()){if(o!=="east"||!a.west)continue;const d=c0[e],n=c0[a.west.ref];if(!d||!n)continue;const i=Math.max(...d.map(c=>c[1]));for(let c=-113;c<i;c+=32)for(const[l,y]of et){const u=c+y,f=l0(d,u),g=l0(n,u);if(!f||!g)continue;const b=f[0]+.35,p=l===N.bench,m=A0[l][1]+(p?.36:0)+.43+G0.radius+.05;if(![g,f].some(([x,w])=>Math.abs((x+w)/2-b)<m))for(const x of p?[-1,1]:[0]){const w=b-.36*x*r,z=u+.36*x*s,k=j0(w,z),[P,$]=x0(k);t.has(k)||t.set(k,[]),t.get(k).push({x:w-P*F,z:z-$*F,raise:ot,yaw:x<0?W+Math.PI:W,kind:l,variant:p?1:Math.abs(Math.round(c/32))%4})}}}return t}const h=Object.freeze({paint:0,metal:1,wood:2,leaf:3,cloth:4,light:5,poster:6,name:7,stone:8,sheet:9});function X(){const t=[],s=[],r={tint:[.2,.2,.2],role:h.paint,use(e,o=h.paint){return r.tint=e,r.role=o,r},vertex(e,o,a=0,d=0,n=1){const[i,c,l]=r.tint;return t.push(e[0],e[1],e[2],o[0],o[1],o[2],i*n,c*n,l*n,r.role,a,d),t.length/12-1},quad(e,o,a,d,n,i=1){const c=r.vertex(e,n,0,0,i);r.vertex(o,n,1,0,i),r.vertex(a,n,1,1,i),r.vertex(d,n,0,1,i),s.push(c,c+1,c+2,c,c+2,c+3)},link(...e){s.push(...e)},box(e,o,a,d,n,i,c=0,l=63){const y=Math.cos(c),u=Math.sin(c),f=(p,m,x)=>[e+p*d/2,o+(m*n*y-x*i*u)/2,a+(m*n*u+x*i*y)/2],g=(p,m,x)=>[p,m*y-x*u,m*u+x*y],b=(p,m,...x)=>{l&p&&r.quad(...x.map(w=>f(...w)),g(...m))};b(1,[0,0,1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]),b(2,[0,0,-1],[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]),b(4,[1,0,0],[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]),b(8,[-1,0,0],[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]),b(16,[0,1,0],[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]),b(32,[0,-1,0],[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1])},turn(e,o,a,d,n=1,i=1){const c=t.length/12;for(let l=0;l<a.length;l++){const[y,u,f=1]=a[l],[g,b]=a[Math.max(0,l-1)],[p,m]=a[Math.min(a.length-1,l+1)];let x=b-m,w=p-g;const z=Math.hypot(x,w)||1;x/=z,w/=z;for(let k=0;k<=d;k++){const P=k*2*Math.PI/d,$=Math.cos(P),v=Math.sin(P);if(r.vertex([e+u*$*n,y,o+u*v*i],[$*w,x,v*w],k/d,l/(a.length-1),f),l&&k){const M=c+l*(d+1)+k;s.push(M,M-1,M-d-2,M,M-d-2,M-d-1)}}}},bar(e,o,a=5){const d=t.length/12;for(let n=0;n<e.length;n++){const i=e[Math.max(0,n-1)],c=e[Math.min(e.length-1,n+1)];let l=[c[0]-i[0],c[1]-i[1],c[2]-i[2]];const y=Math.hypot(...l)||1;l=l.map(b=>b/y);const u=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],f=Y(l,u),g=Y(f,l);for(let b=0;b<=a;b++){const p=b*2*Math.PI/a,m=Math.cos(p),x=Math.sin(p),w=[0,1,2].map(z=>f[z]*m+g[z]*x);if(r.vertex(e[n].map((z,k)=>z+o*w[k]),w),n&&b){const z=d+n*(a+1)+b;s.push(z,z-1,z-a-2,z,z-a-2,z-a-1)}}}},ribbon(e,o){const a=t.length/12;e.forEach((d,n)=>{const i=e[Math.max(0,n-1)],c=e[Math.min(e.length-1,n+1)],l=Math.hypot(c[1]-i[1],c[2]-i[2])||1,y=o*(c[2]-i[2])/l,u=o*(i[1]-c[1])/l;r.vertex([d[0],d[1]+y,d[2]+u],[1,0,0]),r.vertex([d[0],d[1]-y,d[2]-u],[1,0,0]);const f=a+2*n;n&&s.push(f-2,f-1,f,f,f-1,f+1)})},done(){return{points:new Float32Array(t),corners:new Uint16Array(s),count:t.length/12}}};return r}function Y(t,s){const r=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],e=Math.hypot(...r)||1;return r.map(o=>o/e)}const S0=(t,s)=>Array.from({length:t+1},(r,e)=>s(e/t)),st=t=>{let s=t*7919+17;return()=>(s=s*16807%2147483647)/2147483647},C=[.105,.125,.125],U0=[.2,.215,.22],J=[.56,.59,.6],f0=[.56,.37,.21],Z=[.5,.48,.455];function at(t,s,r){if(!r){t.use(f0,h.wood).box(0,.44,.03,1.8,.05,.4),t.box(0,.7,-.24,1.8,.28,.04,-.2,3),t.use(C).box(0,.21,-.02,1.4,.42,.05,0,3);return}t.use(f0,h.wood);for(let e=0;e<4;e++)t.box(0,.445-.012*Math.sin(e*Math.PI/3),.2-e*.108,1.82,.034,.09);for(let e=0;e<3;e++)t.box(0,.57+e*.118,-.225-e*.03,1.82,.092,.03,-.24);t.use(C,h.metal);for(const e of[-.72,.72])t.bar([[e,.02,.25],[e,.3,.19],[e,.42,.2],[e,.415,-.17],[e,.6,-.25],[e,.85,-.315]],.021),t.bar([[e,.02,-.3],[e,.3,-.12],[e,.41,-.05]],.021),t.bar([[e,.42,.2],[e,.61,.2],[e,.65,.12],[e,.64,-.24]],.017)}function rt(t,s,r){const e=s%3?[.135,.2,.175]:U0;if(t.use(e),!r)return t.turn(0,0,[[.05,.19],[.92,.24],[1.02,0]],5);t.turn(0,0,[[0,.17,.5],[.05,.17,.6],[.05,.205,.7],[.74,.235],[.76,.247],[.79,.247],[.8,.235]],14),t.use([.03,.033,.035]).turn(0,0,[[.8,.21],[.9,.21]],14);for(const o of[.6,2.1,3.7,5.3])t.use(e).box(.22*Math.cos(o),.86,.22*Math.sin(o),.035,.16,.035);t.use(J,h.metal).turn(0,0,[[.9,.245],[.925,.25],[.985,.2],[1.02,.1],[1.03,0]],14),t.use([.93,.8,.25]).turn(0,0,[[.62,.2325],[.68,.2355]],14)}function it(t,s,r,e,o,a){const n=(g,b,p=0)=>[s+p,g,r+e*b];t.use([.045,.045,.05]);for(const g of[-.5,.52]){const b=S0(a?14:6,p=>n(.335+.335*Math.sin(p*2*Math.PI),g+.335*Math.cos(p*2*Math.PI)));if(!a){t.ribbon(b,.026);continue}t.bar(b,.02,3),t.use([.6,.62,.64],h.metal);for(let p=0;p<3;p++){const m=p*Math.PI/3+.3,x=.31*Math.sin(m),w=.31*Math.cos(m);t.bar([n(.335-x,g-w),n(.335+x,g+w)],.005,3)}t.use([.045,.045,.05])}t.use(o);const i=n(.29,-.06),c=n(.76,-.21),l=n(.79,.33),y=n(.335,-.5),u=n(.335,.52),f=[[i,c],[i,n(.7,.345)],[n(.72,-.19),n(.77,.33)],[y,i],[y,n(.7,-.19)],[u,l]];if(!a){for(const g of f)t.ribbon(g,.022);return t.ribbon([n(.89,-.4),n(.89,-.15)],.03)}for(const g of f)t.bar(g,.016,5);t.use([.06,.055,.05]).box(s,.9,r+e*-.27,.14,.05,.25),t.bar([c,n(.89,-.25)],.012,3),t.use(J,h.metal).bar([l,n(.99,.29)],.013,3),t.bar([n(1,.16,-.27),n(1.01,.28,-.15),n(1.01,.28,.15),n(1,.16,.27)],.012,3)}function ct(t,s,r){t.use(J,h.metal);for(const o of[-.78,0,.78])r?t.bar([[o,0,-.38],[o,.62,-.38],[o,.74,-.33],[o,.79,-.22],[o,.79,.22],[o,.74,.33],[o,.62,.38],[o,0,.38]],.024,6):t.ribbon([[o,0,-.38],[o,.76,-.36],[o,.76,.36],[o,0,.38]],.026);const e=[[.62,.12,.09],[.1,.22,.38],[.09,.1,.11],[.78,.79,.76],[.16,.36,.27],[.87,.62,.13]];[-.86,-.08,.7].forEach((o,a)=>{(s*5+a*3)%7<4&&it(t,o,(s%2?.04:-.05)*(a-1),(s+a)%2?1:-1,e[(s+2*a)%6],r)})}function lt(t,s,r){if(t.use(C,h.metal),!r)return t.turn(0,0,[[0,.07],[.85,.055],[.93,0]],5);t.turn(0,0,[[0,.095],[.07,.092],[.1,.066],[.7,.054],[.72,.07],[.76,.07],[.78,.054],[.84,.058],[.9,.045],[.93,0]],12),t.use([.9,.9,.86]).turn(0,0,[[.6,.0575],[.67,.0565]],12)}function ut(t,s,r){const e=st(s+3),o=[[.44,.26,.17],[.55,.54,.515],[.23,.245,.25]][s%3];t.use(o,s%3===1?h.stone:h.paint).box(0,.3,0,1.5,.52,.62,0,15),r&&(t.box(0,.57,.3,1.56,.06,.05,0,51),t.box(0,.57,-.3,1.56,.06,.05,0,51),t.box(.755,.57,0,.05,.06,.64),t.box(-.755,.57,0,.05,.06,.64),t.use([.05,.05,.05]).box(0,.03,0,1.36,.06,.5,0,15)),t.use([.13,.09,.06]).box(0,.5,0,1.48,.06,.6,0,16);const a=[[.86,.2,.2],[.93,.72,.2],[.72,.42,.72],[.94,.92,.86]][(s>>1)%4],d=r?72:11;for(let n=0;n<d;n++){const i=(e()-.5)*1.36,c=(e()-.5)*.46,l=e()*6.283,y=1-.5*Math.abs(i)/.7,u=(.2+.34*e())*y*(r?1:1.2),f=r?.042+.045*e():.21,g=.1+.2*e(),b=Math.cos(l),p=Math.sin(l),m=.55+.45*e();t.use([.22*m+.04,.42*m,.15*m],h.leaf);const x=.51+(r?.24*e()*y:0),w=[i+g*b,x+u,c+g*p],z=Y([-p,0,b],[g*b,u,g*p]).map(($,v)=>v===1?Math.abs($)+.5:$),k=t.vertex([i-p*f,x,c+b*f],z,0,0,.45);if(t.vertex([i+p*f,x,c-b*f],z,0,0,.45),t.vertex([i+g*b*.62+p*f*1.1,x+u*.72,c+g*p*.62-b*f*1.1],z),t.vertex(w,z,0,0,1.2),t.vertex([i+g*b*.62-p*f*1.1,x+u*.72,c+g*p*.62+b*f*1.1],z),t.link(k,k+1,k+2,k,k+2,k+4,k+4,k+2,k+3),n%4)continue;if(t.use(a,h.leaf),!r){const[$,v,M]=w;t.quad([$-.08,v-.03,M],[$,v-.03,M+.08],[$+.08,v+.05,M],[$,v+.05,M-.08],[0,1,0]);continue}const P=.032+.02*e();t.turn(w[0],w[2],[[w[1]-.01,.2*P,.6],[w[1]+.6*P,P],[w[1]+.9*P,0]],4)}}function ft(t,s,r){const e=r?28:10;t.use(Z,h.stone).turn(0,0,[[0,.68],[.24,.68],[.24,.66],[.27,.62]],e),t.use(C,h.metal).turn(0,0,[[.27,.625],[.42,.625],[.46,.605]],e),t.use([1,1,1],h.poster).turn(0,0,[[.46,.6],[2.74,.6]],e),t.use(C,h.metal).turn(0,0,[[2.74,.61],[2.8,.66],[2.88,.72],[2.93,.73],[2.97,.7],[3.13,.5],[3.27,.22],[3.33,.1],[3.42,.09],[3.5,.055],[3.56,0]],e),t.use([1,.87,.64],h.light).turn(0,0,[[2.735,.64],[2.745,.7]],e)}function ht(t,s,r){s<2&&t.use(U0,h.metal).turn(0,0,r?[[0,.045],[.12,.045],[.14,.034],[3.02,.03],[3.05,0]]:[[0,.035],[3.02,.03]],r?8:4);const e=s%2?2.86:2.5;t.use([.86,.88,.88],h.metal).box(.6,e,0,1.12,.31,.022,0,60),t.use([.03,.17,.42],h.name),t.quad([.04,e-.155,.012],[1.16,e-.155,.012],[1.16,e+.155,.012],[.04,e+.155,.012],[0,0,1]),t.quad([1.16,e-.155,-.012],[.04,e-.155,-.012],[.04,e+.155,-.012],[1.16,e+.155,-.012],[0,0,-1])}function dt(t,s,r){const e=[[.45,.49,.46],[.36,.38,.39],[.25,.34,.3]][s%3],o=s%2?1.02:.72;if(t.use(Z,h.stone).box(0,.06,0,o+.05,.13,.42,0,15),t.use(e).box(0,.72,0,o,1.2,.37,0,15),t.box(0,1.35,0,o+.07,.07,.45,.05),s%4===1)t.use([1,1,1],h.poster),t.quad([-.46,.2,.19],[.46,.2,.19],[.46,1.27,.19],[-.46,1.27,.19],[0,0,1]);else if(r){t.use(e.map(a=>a*.45));for(const a of s%2?[0,-o/2+.04,o/2-.04]:[-o/2+.04,o/2-.04])t.box(a,.72,.186,.012,1.08,.004,0,1);for(let a=0;a<6;a++)t.box(-o/4,1.05+a*.03,.187,.24,.011,.005,0,1);t.use(J,h.metal).box(.06,.78,.2,.025,.12,.03),t.use([.94,.78,.13]).box(o/4,1.12,.188,.1,.09,.005,0,1)}}function pt(t,s,r){const e=[[.9,.86,.74],[.62,.17,.14],[.16,.31,.26],[.86,.6,.22]][(s>>2)%4],o=8,a=1.42;t.use(e,h.cloth);for(let n=0;n<o;n++){const i=(n+.5)*2*Math.PI/o,c=(n+1.5)*2*Math.PI/o,l=(i+c)/2,y=(b,p,m)=>[p*Math.cos(b),m,p*Math.sin(b)],u=s%3&&n%2?1.12:1,f=t.vertex([0,2.78,0],[.42*Math.cos(l),.9,.42*Math.sin(l)],0,0,u);t.vertex(y(i,a,2.3),[.42*Math.cos(i),.9,.42*Math.sin(i)],0,1,u*.94),t.vertex(y(c,a,2.3),[.42*Math.cos(c),.9,.42*Math.sin(c)],1,1,u*.94),t.link(f,f+2,f+1);const g=[Math.cos(l),0,Math.sin(l)];t.quad(y(c,a,2.15),y(i,a,2.15),y(i,a,2.3),y(c,a,2.3),g,u*.9)}t.use([.72,.68,.6],r?h.wood:h.paint).turn(0,0,[[.05,.026],[2.9,.024],[2.94,0]],r?8:4),r&&t.use(Z,h.stone).turn(0,0,[[0,.27],[.07,.27],[.09,.25],[.1,0]],12),t.use([.34,.24,.16],h.wood).turn(0,0,[[.7,.36,.5],[.735,.38],[.74,.37],[.742,0]],r?18:6),r&&t.use([1,.78,.45],h.light).turn(.15,.13,[[.742,.03],[.82,.034],[.84,0]],6);const d=s%2?[.5,2.6,4.7]:[.2,3.35];for(const n of d){const i=Math.cos(n),c=Math.sin(n),l=(u,f,g)=>[i*u-c*g,f,c*u+i*g];if(!r){t.use(C).box(.78*i,.24,.78*c,.34,.48,.34);continue}t.use([.16,.17,.17],h.metal);for(const u of[-.18,.18])t.bar([l(.62,0,u),l(.64,.45,u)],.011,4),t.bar([l(.99,0,u),l(.96,.45,u),l(1.02,.84,u*.9)],.011,4);t.use([.46,.33,.21],h.wood);const y=(u,f,g,b,p,m)=>{t.quad(l(u,g,-p),l(u,g,p),l(f,b,p),l(f,b,-p),m),t.quad(l(u,g-.02,p),l(u,g-.02,-p),l(f,b-.02,-p),l(f,b-.02,p),m.map(x=>-x),.6)};y(.61,.98,.46,.45,.2,[0,1,0]),y(.995,1.02,.63,.84,.19,[-i,.1,-c])}}function bt(){const t=X(),s=X(),r=[.36,.39,.4],e=[.075,.105,.095];return t.use(r,h.metal).turn(0,0,[[0,.15,.55],[.03,.15,.7],[.05,.1,.8],[1.05,.098],[1.1,.082],[6.35,.052]],10),t.use([.17,.185,.19]).box(0,.62,.094,.085,.42,.014),t.use(r,h.metal).bar([[0,6.35,0],[.012,6.7,0],[.085,6.93,0],[.24,7.05,0],[.56,7.085,0]],.046,8),t.use([.19,.205,.21],h.metal).turn(.92,0,[[7.03,.98],[7.05,1.02],[7.085,.99],[7.115,.8],[7.13,.4],[7.133,0]],18,.41,.165),t.use([1,.9,.73],h.light).turn(.95,0,[[7.03,.86],[7.018,.8],[7.012,0]],14,.38,.145),s.use(e,h.metal).turn(0,0,[[0,.215,.6],[.1,.215],[.13,.17],[.52,.135],[.56,.16],[.6,.16],[.64,.105],[.92,.074],[.96,.098],[1,.098],[1.04,.062],[4.72,.045],[4.76,.075],[4.81,.075],[4.85,.044],[5.56,.036],[5.6,.06],[5.66,.05],[5.74,.018],[5.86,0]],10),s.bar([[.03,4.86,0],[.2,4.98,0],[.33,5.2,0],[.45,5.47,0],[.64,5.62,0],[.82,5.62,0],[.92,5.54,0]],.022,6),s.bar(S0(10,o=>[.17+(.13-.07*o)*Math.cos(1.2+7*o),5.3+(.13-.07*o)*Math.sin(1.2+7*o),0]),.012,4),s.bar([[.03,5.42,0],[.42,5.42,0]],.013,5),s.turn(.92,0,[[5.55,.03],[5.5,.045],[5.47,.13],[5.41,.235],[5.375,.26],[5.355,.255]],16),s.use([1,.84,.58],h.light).turn(.92,0,[[5.37,.2],[5.3,.225],[5.2,.215],[5.1,.155],[5.05,.07],[5.04,0]],16),[t.done(),s.done()]}const E=[];E[N.bench]=at;E[N.bin]=rt;E[N.rack]=ct;E[N.bollard]=lt;E[N.planter]=ut;E[N.column]=ft;E[N.nameplate]=ht;E[N.cabinet]=dt;E[N.terrace]=pt;E[N.case]=(t,s,r)=>{t.use(C,h.metal);for(const e of[-.56,.56])t.box(e,1.1,0,.06,2.2,.06,0,15);t.box(0,1.42,0,1.08,1.24,.1);for(const e of[-1,1]){const o=(a,d,n,i,c)=>t.quad([e*a,n,e*c],[e*d,n,e*c],[e*d,i,e*c],[e*a,i,e*c],[0,0,e]);if(t.use([.88,.89,.86],h.sheet),o(-.5,.5,.86,1.84,.054),t.use([.03,.17,.42]),o(-.5,.5,1.86,2,.054),!!r){t.use([.33,.37,.42]);for(let a=0;a<3;a++)for(let d=0;d<9;d++)o(-.46+a*.32,-.46+a*.32+.2+.07*((a*5+d*3+s)%3)/2,1.74-d*.095,1.765-d*.095,.056);t.use([.75,.14,.12]),o(-.46,-.3,1.9,1.96,.056)}}t.use([1,.93,.8],h.light).box(0,2.06,0,1.08,.03,.15)};E[N.screen]=(t,s,r)=>{t.use(C,h.metal);for(const e of[-1.24,0,1.24])t.box(e,1.12,0,.055,2.24,.055,0,15);for(const e of[.16,2.1])t.box(0,e,0,2.5,.045,.045);if(t.box(0,2.28,0,2.62,.07,1.22),r)for(const e of[-1.24,1.24])t.bar([[e,2.24,-.5],[e,2.02,0],[e,2.24,.5]],.016,4);t.use([.74,.82,.83],h.sheet);for(let e=0;e<(r?7:3);e++){const o=.95+e*(r?.09:.27);for(const a of[-.62,.62])t.quad([a-.59,o,0],[a+.59,o,0],[a+.59,o+.05,0],[a-.59,o+.05,0],[0,0,1])}t.use([1,.9,.72],h.light).box(0,2.235,0,2.2,.02,.07,0,32)};const h0=new Map;function gt(t,s,r){const e=t+16*(s+16*Number(r));let o=h0.get(e);if(!o){const a=X();E[t](a,s,r),h0.set(e,o=a.done())}return o}let I0=new Map,t0=new Map,P0;function yt(t,s=()=>0){I0=t,P0=s,t0=new Map,O0("street-kit",t.size?xt:null)}function vt(t,s,r){const e=R0();for(const{x:o,z:a,yaw:d,kind:n,variant:i}of I0.get(t)??[]){if(n===N.nameplate&&i>>15)continue;const[c,l]=Q0[n],y=o+s*F,u=a+r*F;e.add({x:y,z:u,y:P0(y,u),c:Math.cos(d),s:Math.sin(d),boxes:[{x:0,z:0,halfLength:c,halfDepth:l}]})}return t0.set(t,e),e}let d0,p0,Q;function xt(t,s){const r=Math.floor(t/F),e=Math.floor(s/F);return(r!==d0||e!==p0)&&(Q=E0(d0=r,p0=e)),(t0.get(Q)??vt(Q,r,e)).near(t,s)}const wt=26,K=340,b0=[[58,210],[46,170],[46,190],[58,150],[44,200],[90,K],[78,190],[58,190],[62,K],[60,200],[70,240]],V=96e3,$0=8,g0=256,Mt=64;function mt(){const t=new Array($0).fill(-1);let s="";function r(e,o,a){const[d,n]=a.split("|");e.save(),e.translate(512*((o>>1)%2)+446,512*(o>>2)+256*(o&1)+256),e.rotate(-Math.PI/2),e.fillStyle="#000",e.fillRect(0,-1,g0,Mt+2),e.fillStyle="#fff",e.textBaseline="middle";const i=(c,l,y)=>{e.font=`600 ${y}px Arial`,e.fillText(c,13,l,g0-26)};n?(i(d,20,29),i(n,47,23)):i(d,33,34),e.restore()}return{show(e,o){const a=[];for(const n of e){if(t.includes(n))continue;const i=t.findIndex(c=>!e.includes(c));t[i]=n,a.push(i)}if(!a.length)return;const d=s=t.join();T0().then(()=>{const n=_0();for(const i of a)r(n,i,o[t[i]]);d===s&&(w0.guideSheet.value.needsUpdate=!0)})},slot:e=>t.indexOf(e)}}const kt=()=>new y0({uniforms:{daylight:z0,...k0,...W0,guideSheet:w0.guideSheet},side:v0,vertexShader:`
attribute vec4 facing,pigment;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 role;
void main(){
world=position;
n=facing.xyz;
tint=pigment.rgb;
st=uv;
role=vec2(floor(pigment.a*255.+.5),floor(facing.w*127.+.5));
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D guideSheet;
varying vec3 world,n,tint;
varying vec2 st;
flat varying vec2 role;
  ${M0}
  ${m0}
  ${H0}
  ${B0}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye);
vec3 N=normalize(n);
if(dot(N,view)<0.)N=-N;
float kind=role.x;
vec3 base=tint;
float gloss=.10,glow=0.;
float close=1.-smoothstep(9.,30.,length(eye));
if(kind==${h.metal}.)gloss=.42;
if(kind==${h.wood}.&&close>0.){
float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
base*=1.+close*(.15*grain-.10);
}
if(kind==${h.stone}.&&close>0.){
float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
base*=1.+close*.22*(grit-.5);
}
if(kind==${h.poster}.){

vec2 uv=st;
float bill=0.;
if(role.y>=64.){
float turn=st.x*5.;
bill=floor(turn);
uv.x=fract(turn)*1.04-.02;
uv.y=st.y*1.05-.025;
}
float gap=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
base=gap<0.?vec3(.13,.15,.15):posterArt(uv,mod(role.y,64.)+bill*4.)*.93;
glow=role.y>=64.?.34*smoothstep(-.1,1.1,st.y):0.;
gloss=.16;
}
if(kind==${h.name}.){
vec2 edge=min(st,1.-st)*vec2(1.12,.31);
base=mix(base,vec3(.93,.95,.95),1.-smoothstep(.008,.013,min(edge.x,edge.y)));
if(role.y>=0.){

float strip=floor(role.y*.5),pair=role.y-2.*strip,column=mod(strip,2.);
vec2 at=clamp(st,.02,.98);
vec2 cell=vec2(512.*column+446.+64.*(1.-at.y),1024.-(512.*floor(strip*.5)+256.*pair+256.)+256.*at.x);
base=mix(base,vec3(.95,.96,.95),texture2D(guideSheet,cell/1024.).r);
}
gloss=.3;
}

if(kind==${h.sheet}.){gloss=.35;glow=.30;}
float sun=max(0.,dot(N,sunVector));

float through=kind==${h.leaf}.?.45:kind==${h.cloth}.?.38:0.;
sun=max(sun,through*(.35+.65*abs(dot(N,sunVector))));
vec3 c;
if(daylight){
if(sun>0.)sun*=exposureAt(world,N,1.);
vec3 h=normalize(view+sunVector);
c=base*(vec3(.60,.66,.74)*(.80+.20*N.y)+vec3(.70,.58,.45)*sun)+gloss*sun*pow(max(0.,dot(N,h)),38.);
c+=gloss*.10*vec3(.62,.73,.86)*pow(1.-max(0.,dot(N,view)),4.);
}else{
vec3 lamps=localLamp(world,N,view,gloss*.8);
c=base*(vec3(.25,.29,.38)*(.75+.25*N.y)+vec3(.27,.165,.08)*(1.-.4*N.y)+1.3*lamps+glow*vec3(1.4,1.2,.95));
if(kind==${h.cloth}.)c+=base*vec3(.62,.36,.15);
}
if(kind==${h.light}.)c=daylight?tint*.8:tint*1.7;
#ifdef SNOW
if(kind!=${h.light}.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),zt=new y0({uniforms:{daylight:z0,...k0},side:v0,vertexShader:`
attribute vec3 anchor,yaw;
attribute vec4 facing,pigment;
varying vec3 world,n,tint;
flat varying float role;
void main(){
mat2 turn=mat2(yaw.x,-yaw.y,yaw.y,yaw.x);
vec3 p=position;
p.xz=turn*p.xz;
world=anchor+p;
n=vec3(turn*facing.xz,facing.y).xzy;
tint=pigment.rgb;
role=floor(pigment.a*255.+.5);

gl_Position=abs(facing.w-yaw.z)<.05?projectionMatrix*viewMatrix*vec4(world,1.):vec4(2.,2.,2.,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,n,tint;
flat varying float role;
  ${M0}
  ${m0}
void main(){
vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
if(dot(N,view)<0.)N=-N;
vec3 c;
if(role==${h.light}.)c=tint*(daylight?.86:1.9);
else if(daylight){
float sun=max(0.,dot(N,sunVector));
if(sun>0.)sun*=exposureAt(world,N,1.);
c=tint*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)
+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
}else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
gl_FragColor=vec4(airlight(eye,c),1.);
}`});function At(t){const s=bt(),r=s[0].count+s[1].count,e=new Float32Array(3*r),o=new Int8Array(4*r),a=new Uint8Array(4*r),d=[];let n=0;for(const[c,{points:l,corners:y}]of s.entries()){for(const u of y)d.push(n+u);for(let u=0;u<l.length;u+=12,n++){e.set(l.subarray(u,u+3),3*n);for(let f=0;f<3;f++)o[4*n+f]=126*l[u+3+f],a[4*n+f]=Math.min(255,255*l[u+6+f]);o[4*n+3]=Math.round(127*(c?.77:1)),a[4*n+3]=l[u+9]}}const i=new L0;i.setIndex(d),i.setAttribute("position",new H(e,3)),i.setAttribute("facing",new H(o,4,!0)),i.setAttribute("pigment",new H(a,4,!0));for(const c of["anchor","yaw"])i.setAttribute(c,t.attributes[c]);return i.instanceCount=t.instanceCount,i}async function Ft(t,s,r){const e=await V0("/street-kit.bin");if(!e.ok)throw Error("Street kit HTTP "+e.status);const{names:o,pieces:a}=tt(await e.arrayBuffer());for(const[v,M]of nt())a.set(v,[...a.get(v)??[],...M]);yt(a,i0);const d=mt(),n=new q0,i=(v,M,L)=>{const A=new H(M,L,v!=="position");return A.setUsage(r0),n.setAttribute(v,A),A},c=i("position",new Float32Array(3*V),3),l=i("facing",new Int8Array(4*V),4),y=i("pigment",new Uint8Array(4*V),4),u=i("uv",new Uint16Array(2*V),2),f=new H(new Uint32Array(2.4*V),1);f.setUsage(r0),n.setIndex(f);const g=new D0(n,kt());g.name="street-kit",g.frustumCulled=!1,g.layers.enable(1),g.visible=!1,r==null||r(g),t.add(g);let b=0,p=0;function m({points:v,corners:M,count:L},A,U,T,B,j){if(b+L>V||p+M.length>f.array.length)return;const I=Math.cos(B),S=Math.sin(B),G=c.array,_=l.array,O=y.array,e0=u.array;for(let R=0,q=0;R<L;R++,q+=12){const D=b+R,o0=v[q],n0=v[q+2],s0=v[q+3],a0=v[q+5];G[3*D]=A+o0*I-n0*S,G[3*D+1]=U+v[q+1],G[3*D+2]=T+o0*S+n0*I,_[4*D]=126*(s0*I-a0*S),_[4*D+1]=126*v[q+4],_[4*D+2]=126*(s0*S+a0*I),_[4*D+3]=j,O[4*D]=Math.min(255,255*v[q+6]),O[4*D+1]=Math.min(255,255*v[q+7]),O[4*D+2]=Math.min(255,255*v[q+8]),O[4*D+3]=v[q+9],e0[2*D]=65535*v[q+10],e0[2*D+1]=65535*v[q+11]}for(let R=0;R<M.length;R++)f.array[p+R]=b+M[R];b+=L,p+=M.length}const x=J0()?.62:1;let w=1/0,z=1/0,k=-1;const P=[];function $(v,M){P.length=0;for(const[A,U]of a){const[T,B]=x0(A),j=T*F,I=B*F;if(!(v<j-K||M<I-K||v>j+F+K||M>I+F+K||!s(A)))for(const S of U){const G=Math.hypot(S.x+j-v,S.z+I-M);G>b0[S.kind][1]*x||(S.y??(S.y=i0(S.x+j,S.z+I)+(S.raise??0)),P.push({piece:S,d:G,x:S.x+j,z:S.z+I}))}}P.sort((A,U)=>A.d-U.d);const L=[];for(const{piece:A}of P){if(A.kind!==N.nameplate||L.length===$0)continue;const U=A.variant&32767;L.includes(U)||L.push(U)}d.show(L,o),b=p=0;for(const{piece:A,d:U,x:T,z:B}of P){const{kind:j,variant:I,y:S,yaw:G}=A;let _=I,O=I;j===N.nameplate?(_=I>>15?3:0,O=d.slot(I&32767)):j===N.column&&(O=64+I),m(gt(j,_,U<b0[j][0]*x),T,S,B,G,O)}for(const A of[c,l,y,u,f]){const U=A===f?p:b*A.itemSize;A.clearUpdateRanges(),U&&(A.addUpdateRange(0,U),A.needsUpdate=!0)}n.setDrawRange(0,p)}return{mesh:g,lampMaterial:zt,lamps:At,update(v,M,L,A){const U=C0(L,330,g.visible,50);if(U&&(k!==A||Math.hypot(v-w,M-z)>wt)){const T=k!==A||!g.visible;w=v,z=M,k=A,$(v,M),T&&K0()}g.visible=U&&p>0}}}export{b0 as spans,Ft as streetKit};
