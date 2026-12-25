import{ac as V,ct as J,a8 as K,cv as N,z as S,ce as Q,aT as Y,D as tt,cn as et,an as ot,cw as L}from"./core--uUMq7Ws.js";import{bv as nt,bw as _,bx as at,by as st,ar as T,aq as W}from"./index-CyLht-v8.js";import{U as rt,h as it,j as I,V as ct,W as A}from"./kauppatori-7V7JGLL_.js";import{u as X,a as ft,s as lt}from"./wall-layout-Bc-OORjV.js";import"./three-CNLjXY4k.js";import"./fleet-buffers-CEwcC5X-.js";import"./coach-DHO5fZmj.js";import"./vehicle-datum-CLR_Teo4.js";import"/hsl-3d/assets/data-03f5a5c5f7f23c0987136d53.js";import"./portrait-sheet-BKywXXph.js";import"./face-shape-hNAYFYEM.js";const Z=1600,z=7,ut=150,U=10,O=12,G=new Float32Array(Z*z),w=new N(G,z);w.setUsage(et);const x=new J;x.setAttribute("position",new ot([-1,0,0,1,0,0,-1,1,0,1,1,0],3));x.setIndex([0,1,2,2,1,3]);x.setAttribute("head",new L(w,3,0));x.setAttribute("shore",new L(w,4,3));x.instanceCount=0;const pt=new K({uniforms:{seaWind:rt},vertexShader:`
uniform vec4 seaWind;
attribute vec3 head;
attribute vec4 shore;
varying vec3 glow;
varying vec2 at;
void main(){
vec2 to=cameraPosition.xz-head.xz;
float away=max(1.,length(to)),spread=.24*sqrt(max(.12,seaWind.z));
to/=away;

float open=smoothstep(.15,.65,dot(to,shore.xy)+1.-length(shore.xy))*abs(shore.z);

float steep=smoothstep(.06,.42,abs(cameraPosition.y)/away);
open*=1.-.45*steep;
at=vec2(position.x,position.y*2.4*spread);
float wide=.005+.06*at.y+.022*steep;
vec3 p=head+vec3(-to.y,0.,to.x)*(position.x*wide*away);
p.y+=(at.y-.004)*away;
at.y/=spread;

glow=(shore.w>0.?vec3(1.,.96,.89):vec3(1.,.69,.36))*(open*min(.95,19./sqrt(away))*lampMix);
gl_Position=open>.01&&away>14.?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.);

gl_Position.z=min(gl_Position.z,.9999*gl_Position.w);
}`,fragmentShader:`
varying vec3 glow;
varying vec2 at;
void main(){
gl_FragColor=vec4(glow*exp(-.5*at.y*at.y-3.*at.x*at.x)/(1.+.6*at.y),0.);
}`,transparent:!0,depthWrite:!1,side:tt,blending:Y,blendEquation:Q,blendSrc:S,blendDst:S}),P=new V(x,pt);P.frustumCulled=!1;P.layers.set(2);function H(t,n,o,e=ut){let a=0,c=0,f=0,r=0;for(let i=0;i<O;i++){const s=i*2*Math.PI/O,l=Math.cos(s),u=Math.sin(s);for(let h=U;h<=e;h+=U){const y=t+l*h,m=o+u*h;if(at(y,m)){a+=l,c+=u,f++,r=Math.max(r,1-.6*(h-U)/e);break}if(st(y,m)>.8*n)break}}return f?[a/f,c/f,r]:null}const ht=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],q=new WeakMap;let R,j,b=[],F=[];function dt(t,n){const o=[];for(let e=0;e<t.length;e+=n){const a=t[e]+t[e+3]*.92,c=t[e+1]+7*t[e+5],f=t[e+2]-t[e+4]*.92,r=H(a,c,f);r&&o.push(a,c,f,...r,0)}return o}function $(){let t=0;const n=o=>{const e=o.slice(0,Z*z-t);G.set(e,t),t+=e.length};n(ht.flatMap(([o,e,a,c])=>{const f=H(o,e,a,260);return f?[o,e+it(o,a),a,...f,c]:[]}));for(const o of F)n(q.get(o)??[]);x.instanceCount=t/z,P.visible=t>0,w.clearUpdateRanges(),w.addUpdateRange(0,t),w.needsUpdate=!0}function It(t,n,o){if(R||((R=t).add(P),nt()),n&&(F=n,b=F.filter(a=>!q.has(a)),b.length||$()),j!==_()&&(j=_(),b=[...F]),!b.length)return;const e=b.pop();q.set(e,dt(e,o)),b.length||$()}function mt(t,n){const o=t[n+12],e=t[n+16],a=t[n+17],c=[];if(e<2||t[n+19]<=0||t[n+18]<=0||!(o>0||X(t[n+22],"door")))return c;const f=t[n+3],r=(t[n+6]-e*a)/2,i=Math.floor((f*7.7-Math.floor(f*7.7))*Math.min(e,6));for(let s=i;s<e;s+=6)c.push(r+(s+.5)*a);return c}function gt(t,n){const o=t[n+14],e=t[n+17];return t[n+12]>0?.2+2*(X(t[n+22],"arcade")?1.55:1.42):.12+2*Math.min(t[n+23]===1&&e>3.6&&o>3.4?1.7:1.2,o*.35)}const{data:v,width:p}=I.lampField.value.image,d=2,k=18,g=new Float32Array(v.length);let C=new WeakMap,E;function vt(t){E!==W.value[3]&&(E=W.value[3],C=new WeakMap);let n=C.get(t);if(n)return n;n=[];for(let o=0;o<t.length;o+=T){const e=t[o+17],a=(t[o+6]-t[o+16]*e)/2;lt(t,o,(c,f)=>{if(!(W.value[3]>>f&1))return;const r=a+(c+.5)*e;n.push(t[o]+t[o+4]*r,t[o+2]+5,t[o+1]+t[o+5]*r,.7)})}return n=new Float32Array(n),C.set(t,n),n}const yt=6,D=new WeakMap;function Mt({walls:t,x:n,z:o}){let e=D.get(t);if(e)return e;e=[];for(let a=0;a<t.length;a+=T){if(!t[a+6]||t[a+7]<2.8||t[a+21]>2.5)continue;const c=t[a+4],f=t[a+5],r=t[a+2],i=ft(t,a);for(const s of mt(t,a)){const l=M=>[n+t[a]+c*s+f*M,o+t[a+1]+f*s-c*M],[u,h]=l(.9);if(e.push(u,r+gt(t,a),h,8,9,.8),!i)continue;const[y,m]=l(1.6);e.push(y,r+5.2,m,11,30,.22)}}return e=new Float32Array(e),D.set(t,e),e}function qt(t,n,o,e){const a=Math.floor(t/d)*d-p,c=Math.floor(n/d)*d-p;I.lampCorner.value.set(a,c),Object.assign(ct,{points:o,count:e}),g.fill(0);for(let r=0;r<e*3;r+=3){const i=o[r]-a,s=o[r+2]-c,l=o[r+1];i<-k||s<-k||i>2*p+k||s>2*p+k||B(i,s,l)}A.stale=!1;for(const r of A.walls.values()){const i=vt(r);for(let s=0;s<i.length;s+=4){const l=i[s]-a,u=i[s+2]-c;l>0&&u>0&&l<2*p&&u<2*p&&B(l,u,i[s+1],8,20,i[s+3])}}let f=0;for(const r of A.doors.values()){if(!D.has(r.walls)&&f++){A.stale=!0;continue}const i=Mt(r);for(let s=0;s<i.length;s+=yt){const l=i[s]-a,u=i[s+2]-c;l>0&&u>0&&l<2*p&&u<2*p&&B(l,u,i[s+1],i[s+3],i[s+4],i[s+5])}}v.fill(0);for(let r=0;r<v.length;r+=p*4)xt(r,r+p*4);return I.lampField.value.needsUpdate=!0,v}function B(t,n,o,e=k,a=55,c=1){const f=Math.min(p-1,Math.floor((t+e)/d)),r=Math.min(p-1,Math.floor((n+e)/d));for(let i=Math.max(0,Math.floor((n-e)/d));i<=r;i++)for(let s=Math.max(0,Math.floor((t-e)/d));s<=f;s++){const l=t-(s+.5)*d,u=n-(i+.5)*d,h=l*l+u*u;if(h>=e*e)continue;const y=1-h/(e*e),m=c*y*y/(1+h/a),M=4*(i*p+s);g[M]+=l*m,g[M+1]+=u*m,g[M+2]+=o*m,g[M+3]+=m}}function xt(t,n){for(let o=t;o<n;o+=4){const e=g[o+3];if(e<=0)continue;const a=Math.min(255,Math.round(128*e));v[o]=Math.round(a*(.5+g[o]/(36*e))),v[o+1]=Math.round(a*(.5+g[o+1]/(36*e))),v[o+2]=Math.round(a*Math.max(0,Math.min(1,(g[o+2]/e+10)/128))),v[o+3]=a}}export{Mt as doorPoints,It as lampPaths,qt as relight};
