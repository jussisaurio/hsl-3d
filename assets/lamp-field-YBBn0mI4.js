import{ac as J,ct as K,a8 as N,cw as Q,z as _,ce as V,aT as Y,D as tt,cl as et,an as ot,cv as j}from"./core-BPiLL4g0.js";import{bE as nt,bF as q,bG as at,bH as st,at as G,as as C}from"./index-CyuyoOb4.js";import{r as rt,h as it,l as I,a0 as ct,a1 as F}from"./kauppatori-CUOZEePG.js";import{u as H,a as ft,s as lt}from"./wall-layout-DNMxF3SA.js";import"./three-DIyWzSGH.js";import"./fleet-buffers-CZXWsKwI.js";import"./coach-BDmE-_2G.js";import"./vehicle-datum-DwD3vuke.js";import"/hsl-3d/assets/data-2723bf6932f59d6ac853ff41.js";import"./portrait-sheet-BSyoFvK7.js";import"./face-shape-hNAYFYEM.js";const T=1600,P=7,ut=150,U=10,O=12,X=new Float32Array(T*P),k=new Q(X,P);k.setUsage(et);const x=new K;x.setAttribute("position",new ot([-1,0,0,1,0,0,-1,1,0,1,1,0],3));x.setIndex([0,1,2,2,1,3]);x.setAttribute("head",new j(k,3,0));x.setAttribute("shore",new j(k,4,3));x.instanceCount=0;const ht=new N({uniforms:{seaWind:rt},vertexShader:`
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
}`,transparent:!0,depthWrite:!1,side:tt,blending:Y,blendEquation:V,blendSrc:_,blendDst:_}),W=new J(x,ht);W.frustumCulled=!1;W.layers.set(2);function Z(t,a,o,e=ut){let n=0,l=0,c=0,f=0;for(let u=0;u<O;u++){const p=u*2*Math.PI/O,s=Math.cos(p),i=Math.sin(p);for(let r=U;r<=e;r+=U){const h=t+s*r,d=o+i*r;if(at(h,d)){n+=s,l+=i,c++,f=Math.max(f,1-.6*(r-U)/e);break}if(st(h,d)>.8*a)break}}return c?[n/c,l/c,f]:null}const dt=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],D=new WeakMap;let R,E,w=[],z=[];function pt(t,a){const o=[];for(let e=0;e<t.length;e+=a){const n=t[e]+t[e+3]*.92,l=t[e+1]+7*t[e+5],c=t[e+2]-t[e+4]*.92,f=Z(n,l,c);f&&o.push(n,l,c,...f,0)}return o}function L(){let t=0;const a=o=>{const e=o.slice(0,T*P-t);X.set(e,t),t+=e.length};a(dt.flatMap(([o,e,n,l])=>{const c=Z(o,e,n,260);return c?[o,e+it(o,n),n,...c,l]:[]}));for(const o of z)a(D.get(o)??[]);x.instanceCount=t/P,W.visible=t>0,k.clearUpdateRanges(),k.addUpdateRange(0,t),k.needsUpdate=!0}function Dt(t,a,o){if(R||((R=t).add(W),nt()),a&&(z=a,w=z.filter(n=>!D.has(n)),w.length||L()),E!==q()&&(E=q(),w=[...z]),!w.length)return;const e=w.pop();D.set(e,pt(e,o)),w.length||L()}function mt(t,a){const o=t[a+12],e=t[a+16],n=t[a+17],l=[];if(e<2||t[a+19]<=0||t[a+18]<=0||!(o>0||H(t[a+22],"door")))return l;const c=t[a+3],f=(t[a+6]-e*n)/2,u=Math.floor((c*7.7-Math.floor(c*7.7))*Math.min(e,6));for(let p=u;p<e;p+=6)l.push(f+(p+.5)*n);return l}function gt(t,a){const o=t[a+14],e=t[a+17];return t[a+12]>0?.2+2*(H(t[a+22],"arcade")?1.55:1.42):.12+2*Math.min(t[a+23]===1&&e>3.6&&o>3.4?1.7:1.2,o*.35)}const{data:M,width:m}=I.lampField.value.image,g=2,v=18,y=new Float32Array(M.length);let B=new WeakMap,$;function vt(t){$!==C.value[3]&&($=C.value[3],B=new WeakMap);let a=B.get(t);if(a)return a;a=[];for(let o=0;o<t.length;o+=G){const e=t[o+17],n=(t[o+6]-t[o+16]*e)/2;lt(t,o,(l,c)=>{if(!(C.value[3]>>c&1))return;const f=n+(l+.5)*e;a.push(t[o]+t[o+4]*f,t[o+2]+5,t[o+1]+t[o+5]*f,.7)})}return a=new Float32Array(a),B.set(t,a),a}const yt=6,S=new WeakMap;function Mt({walls:t,x:a,z:o}){let e=S.get(t);if(e)return e;e=[];for(let n=0;n<t.length;n+=G){if(!t[n+6]||t[n+7]<2.8||t[n+21]>2.5)continue;const l=t[n+4],c=t[n+5],f=t[n+2],u=ft(t,n);for(const p of mt(t,n)){const s=b=>[a+t[n]+l*p+c*b,o+t[n+1]+c*p-l*b],[i,r]=s(.9);if(e.push(i,f+gt(t,n),r,8,9,.8),!u)continue;const[h,d]=s(1.6);e.push(h,f+5.2,d,11,30,.22)}}return e=new Float32Array(e),S.set(t,e),e}const bt=6;function St(t,a,o,e,n=[],l=e,c=e){const f=Math.floor(t/g)*g-m,u=Math.floor(a/g)*g-m;I.lampCorner.value.set(f,u),Object.assign(ct,{points:o,count:e}),y.fill(0);for(let s=0;s<e*3&&(s===3*l&&(s=3*c),!(s>=3*e));s+=3){const i=o[s]-f,r=o[s+2]-u,h=o[s+1];i<-v||r<-v||i>2*m+v||r>2*m+v||A(i,r,h)}for(let s=0;s<n.length;s+=bt){const i=n[s]-f,r=n[s+2]-u;i>-v&&r>-v&&i<2*m+v&&r<2*m+v&&A(i,r,n[s+1],n[s+3],n[s+4],n[s+5])}F.stale=!1;for(const s of F.walls.values()){const i=vt(s);for(let r=0;r<i.length;r+=4){const h=i[r]-f,d=i[r+2]-u;h>0&&d>0&&h<2*m&&d<2*m&&A(h,d,i[r+1],8,20,i[r+3])}}let p=0;for(const s of F.doors.values()){if(!S.has(s.walls)&&p++){F.stale=!0;continue}const i=Mt(s);for(let r=0;r<i.length;r+=yt){const h=i[r]-f,d=i[r+2]-u;h>0&&d>0&&h<2*m&&d<2*m&&A(h,d,i[r+1],i[r+3],i[r+4],i[r+5])}}M.fill(0);for(let s=0;s<M.length;s+=m*4)xt(s,s+m*4);return I.lampField.value.needsUpdate=!0,M}function A(t,a,o,e=v,n=55,l=1){const c=Math.min(m-1,Math.floor((t+e)/g)),f=Math.min(m-1,Math.floor((a+e)/g));for(let u=Math.max(0,Math.floor((a-e)/g));u<=f;u++)for(let p=Math.max(0,Math.floor((t-e)/g));p<=c;p++){const s=t-(p+.5)*g,i=a-(u+.5)*g,r=s*s+i*i;if(r>=e*e)continue;const h=1-r/(e*e),d=l*h*h/(1+r/n),b=4*(u*m+p);y[b]+=s*d,y[b+1]+=i*d,y[b+2]+=o*d,y[b+3]+=d}}function xt(t,a){for(let o=t;o<a;o+=4){const e=y[o+3];if(e<=0)continue;const n=Math.min(255,Math.round(128*e));M[o]=Math.round(n*(.5+y[o]/(36*e))),M[o+1]=Math.round(n*(.5+y[o+1]/(36*e))),M[o+2]=Math.round(n*Math.max(0,Math.min(1,(y[o+2]/e+10)/128))),M[o+3]=n}}export{Mt as doorPoints,Dt as lampPaths,St as relight};
