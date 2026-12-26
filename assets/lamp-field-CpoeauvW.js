import{ah as V,cu as Y,af as J,cx as K,Q as _,ch as N,aX as tt,D as et,cn as nt,F as ot,cw as j}from"./core-sJdwnwAa.js";import{bV as at,bW as q,bX as st,bY as rt,aE as Z,aD as C}from"./index-Baro1tNC.js";import{E as it,h as ct,l as D,M as E,a6 as F}from"./kauppatori-D96NeXT8.js";import{u as G,a as ft,s as ut}from"./wall-layout-BaBCN0_N.js";import"./broad-list-DLXZt6yF.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-8pNTZlu3.js";import"./three-B5Dx46Tl.js";import"/hsl-3d/assets/data-13a4531e731665d7e91cc685.js";import"./portrait-sheet-DWIKlaSv.js";import"./face-shape-hNAYFYEM.js";const H=1600,W=7,lt=150,U=10,O=12,Q=new Float32Array(H*W),k=new K(Q,W);k.setUsage(nt);const x=new Y;x.setAttribute("position",new ot([-1,0,0,1,0,0,-1,1,0,1,1,0],3));x.setIndex([0,1,2,2,1,3]);x.setAttribute("head",new j(k,3,0));x.setAttribute("shore",new j(k,4,3));x.instanceCount=0;const ht=new J({uniforms:{seaWind:it},vertexShader:`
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
}`,transparent:!0,depthWrite:!1,side:et,forceSinglePass:!0,blending:tt,blendEquation:N,blendSrc:_,blendDst:_}),z=new V(x,ht);z.frustumCulled=!1;z.layers.set(2);function T(t,a,n,e=lt){let o=0,u=0,c=0,f=0;for(let l=0;l<O;l++){const p=l*2*Math.PI/O,s=Math.cos(p),i=Math.sin(p);for(let r=U;r<=e;r+=U){const h=t+s*r,d=n+i*r;if(st(h,d)){o+=s,u+=i,c++,f=Math.max(f,1-.6*(r-U)/e);break}if(rt(h,d)>.8*a)break}}return c?[o/c,u/c,f]:null}const dt=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],I=new WeakMap;let R,X,w=[],P=[];function pt(t,a){const n=[];for(let e=0;e<t.length;e+=a){const o=t[e]+t[e+3]*.92,u=t[e+1]+7*t[e+5],c=t[e+2]-t[e+4]*.92,f=T(o,u,c);f&&n.push(o,u,c,...f,0)}return n}function L(){let t=0;const a=n=>{const e=n.slice(0,H*W-t);Q.set(e,t),t+=e.length};a(dt.flatMap(([n,e,o,u])=>{const c=T(n,e,o,260);return c?[n,e+ct(n,o),o,...c,u]:[]}));for(const n of P)a(I.get(n)??[]);x.instanceCount=t/W,z.visible=t>0,k.clearUpdateRanges(),k.addUpdateRange(0,t),k.needsUpdate=!0}function It(t,a,n){if(R||((R=t).add(z),at()),a&&(P=a,w=P.filter(o=>!I.has(o)),w.length||L()),X!==q()&&(X=q(),w=[...P]),!w.length)return;const e=w.pop();I.set(e,pt(e,n)),w.length||L()}function mt(t,a){const n=t[a+12],e=t[a+16],o=t[a+17],u=[];if(e<2||t[a+19]<=0||t[a+18]<=0||!(n>0||G(t[a+22],"door")))return u;const c=t[a+3],f=(t[a+6]-e*o)/2,l=Math.floor((c*7.7-Math.floor(c*7.7))*Math.min(e,6));for(let p=l;p<e;p+=6)u.push(f+(p+.5)*o);return u}function gt(t,a){const n=t[a+14],e=t[a+17];return t[a+12]>0?.2+2*(G(t[a+22],"arcade")?1.55:1.42):.12+2*Math.min(t[a+23]===1&&e>3.6&&n>3.4?1.7:1.2,n*.35)}const{data:M,width:m}=D.lampField.value.image,g=2,v=18,y=new Float32Array(M.length);let B=new WeakMap,$;function vt(t){$!==C.value[3]&&($=C.value[3],B=new WeakMap);let a=B.get(t);if(a)return a;a=[];for(let n=0;n<t.length;n+=Z){const e=t[n+17],o=(t[n+6]-t[n+16]*e)/2;ut(t,n,(u,c)=>{if(!(C.value[3]>>c&1))return;const f=o+(u+.5)*e;a.push(t[n]+t[n+4]*f,t[n+2]+5,t[n+1]+t[n+5]*f,.7)})}return a=new Float32Array(a),B.set(t,a),a}const yt=6,S=new WeakMap;function Mt({walls:t,x:a,z:n}){let e=S.get(t);if(e)return e;e=[];for(let o=0;o<t.length;o+=Z){if(!t[o+6]||t[o+7]<2.8||t[o+21]>2.5)continue;const u=t[o+4],c=t[o+5],f=t[o+2],l=ft(t,o);for(const p of mt(t,o)){const s=b=>[a+t[o]+u*p+c*b,n+t[o+1]+c*p-u*b],[i,r]=s(.9);if(e.push(i,f+gt(t,o),r,8,9,.8),!l)continue;const[h,d]=s(1.6);e.push(h,f+5.2,d,11,30,.22)}}return e=new Float32Array(e),S.set(t,e),e}const bt=6;function St(t,a,n,e,o=[],u=e,c=e){const f=Math.floor(t/g)*g-m,l=Math.floor(a/g)*g-m;D.lampCorner.value.set(f,l),Object.assign(E,{points:n,count:e,from:u,to:c,turn:E.turn+1}),y.fill(0);for(let s=0;s<e*3&&(s===3*u&&(s=3*c),!(s>=3*e));s+=3){const i=n[s]-f,r=n[s+2]-l,h=n[s+1];i<-v||r<-v||i>2*m+v||r>2*m+v||A(i,r,h)}for(let s=0;s<o.length;s+=bt){const i=o[s]-f,r=o[s+2]-l;i>-v&&r>-v&&i<2*m+v&&r<2*m+v&&A(i,r,o[s+1],o[s+3],o[s+4],o[s+5])}F.stale=!1;for(const s of F.walls.values()){const i=vt(s);for(let r=0;r<i.length;r+=4){const h=i[r]-f,d=i[r+2]-l;h>0&&d>0&&h<2*m&&d<2*m&&A(h,d,i[r+1],8,20,i[r+3])}}let p=0;for(const s of F.doors.values()){if(!S.has(s.walls)&&p++){F.stale=!0;continue}const i=Mt(s);for(let r=0;r<i.length;r+=yt){const h=i[r]-f,d=i[r+2]-l;h>0&&d>0&&h<2*m&&d<2*m&&A(h,d,i[r+1],i[r+3],i[r+4],i[r+5])}}M.fill(0);for(let s=0;s<M.length;s+=m*4)xt(s,s+m*4);return D.lampField.value.needsUpdate=!0,M}function A(t,a,n,e=v,o=55,u=1){const c=Math.min(m-1,Math.floor((t+e)/g)),f=Math.min(m-1,Math.floor((a+e)/g));for(let l=Math.max(0,Math.floor((a-e)/g));l<=f;l++)for(let p=Math.max(0,Math.floor((t-e)/g));p<=c;p++){const s=t-(p+.5)*g,i=a-(l+.5)*g,r=s*s+i*i;if(r>=e*e)continue;const h=1-r/(e*e),d=u*h*h/(1+r/o),b=4*(l*m+p);y[b]+=s*d,y[b+1]+=i*d,y[b+2]+=n*d,y[b+3]+=d}}function xt(t,a){for(let n=t;n<a;n+=4){const e=y[n+3];if(e<=0)continue;const o=Math.min(255,Math.round(128*e));M[n]=Math.round(o*(.5+y[n]/(36*e))),M[n+1]=Math.round(o*(.5+y[n+1]/(36*e))),M[n+2]=Math.round(o*Math.max(0,Math.min(1,(y[n+2]/e+10)/128))),M[n+3]=o}}export{Mt as doorPoints,It as lampPaths,St as relight};
