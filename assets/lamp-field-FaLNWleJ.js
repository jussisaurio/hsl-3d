import{ah as T,cu as V,af as J,cx as K,Q as _,ch as N,aX as Y,D as tt,cn as et,F as ot,cw as $}from"./core-sJdwnwAa.js";import{bU as nt,bV as q,bW as at,bX as st,aE as j,aD as C}from"./index-BJ8bYcaU.js";import{C as rt,h as it,l as D,a2 as ft,a3 as F}from"./kauppatori-CPiLmKjg.js";import{u as Z,a as ct,s as lt}from"./wall-layout-yVHFI7Qe.js";import"./large-parts-BML6BtFK.js";import"./card-only-B54GPs4d.js";import"./vehicle-datum-C00wjl4s.js";import"./three-BjYzRBdT.js";import"/hsl-3d/assets/data-5b39baa5d48a99e6242dfb1f.js";import"./portrait-sheet-Dd_AF4nK.js";import"./face-shape-hNAYFYEM.js";const G=1600,W=7,ut=150,U=10,O=12,H=new Float32Array(G*W),k=new K(H,W);k.setUsage(et);const x=new V;x.setAttribute("position",new ot([-1,0,0,1,0,0,-1,1,0,1,1,0],3));x.setIndex([0,1,2,2,1,3]);x.setAttribute("head",new $(k,3,0));x.setAttribute("shore",new $(k,4,3));x.instanceCount=0;const ht=new J({uniforms:{seaWind:rt},vertexShader:`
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
}`,transparent:!0,depthWrite:!1,side:tt,blending:Y,blendEquation:N,blendSrc:_,blendDst:_}),z=new T(x,ht);z.frustumCulled=!1;z.layers.set(2);function Q(t,a,o,e=ut){let n=0,l=0,f=0,c=0;for(let u=0;u<O;u++){const p=u*2*Math.PI/O,s=Math.cos(p),i=Math.sin(p);for(let r=U;r<=e;r+=U){const h=t+s*r,d=o+i*r;if(at(h,d)){n+=s,l+=i,f++,c=Math.max(c,1-.6*(r-U)/e);break}if(st(h,d)>.8*a)break}}return f?[n/f,l/f,c]:null}const dt=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],I=new WeakMap;let R,X,w=[],P=[];function pt(t,a){const o=[];for(let e=0;e<t.length;e+=a){const n=t[e]+t[e+3]*.92,l=t[e+1]+7*t[e+5],f=t[e+2]-t[e+4]*.92,c=Q(n,l,f);c&&o.push(n,l,f,...c,0)}return o}function E(){let t=0;const a=o=>{const e=o.slice(0,G*W-t);H.set(e,t),t+=e.length};a(dt.flatMap(([o,e,n,l])=>{const f=Q(o,e,n,260);return f?[o,e+it(o,n),n,...f,l]:[]}));for(const o of P)a(I.get(o)??[]);x.instanceCount=t/W,z.visible=t>0,k.clearUpdateRanges(),k.addUpdateRange(0,t),k.needsUpdate=!0}function It(t,a,o){if(R||((R=t).add(z),nt()),a&&(P=a,w=P.filter(n=>!I.has(n)),w.length||E()),X!==q()&&(X=q(),w=[...P]),!w.length)return;const e=w.pop();I.set(e,pt(e,o)),w.length||E()}function mt(t,a){const o=t[a+12],e=t[a+16],n=t[a+17],l=[];if(e<2||t[a+19]<=0||t[a+18]<=0||!(o>0||Z(t[a+22],"door")))return l;const f=t[a+3],c=(t[a+6]-e*n)/2,u=Math.floor((f*7.7-Math.floor(f*7.7))*Math.min(e,6));for(let p=u;p<e;p+=6)l.push(c+(p+.5)*n);return l}function gt(t,a){const o=t[a+14],e=t[a+17];return t[a+12]>0?.2+2*(Z(t[a+22],"arcade")?1.55:1.42):.12+2*Math.min(t[a+23]===1&&e>3.6&&o>3.4?1.7:1.2,o*.35)}const{data:M,width:m}=D.lampField.value.image,g=2,v=18,y=new Float32Array(M.length);let B=new WeakMap,L;function vt(t){L!==C.value[3]&&(L=C.value[3],B=new WeakMap);let a=B.get(t);if(a)return a;a=[];for(let o=0;o<t.length;o+=j){const e=t[o+17],n=(t[o+6]-t[o+16]*e)/2;lt(t,o,(l,f)=>{if(!(C.value[3]>>f&1))return;const c=n+(l+.5)*e;a.push(t[o]+t[o+4]*c,t[o+2]+5,t[o+1]+t[o+5]*c,.7)})}return a=new Float32Array(a),B.set(t,a),a}const yt=6,S=new WeakMap;function Mt({walls:t,x:a,z:o}){let e=S.get(t);if(e)return e;e=[];for(let n=0;n<t.length;n+=j){if(!t[n+6]||t[n+7]<2.8||t[n+21]>2.5)continue;const l=t[n+4],f=t[n+5],c=t[n+2],u=ct(t,n);for(const p of mt(t,n)){const s=b=>[a+t[n]+l*p+f*b,o+t[n+1]+f*p-l*b],[i,r]=s(.9);if(e.push(i,c+gt(t,n),r,8,9,.8),!u)continue;const[h,d]=s(1.6);e.push(h,c+5.2,d,11,30,.22)}}return e=new Float32Array(e),S.set(t,e),e}const bt=6;function St(t,a,o,e,n=[],l=e,f=e){const c=Math.floor(t/g)*g-m,u=Math.floor(a/g)*g-m;D.lampCorner.value.set(c,u),Object.assign(ft,{points:o,count:e}),y.fill(0);for(let s=0;s<e*3&&(s===3*l&&(s=3*f),!(s>=3*e));s+=3){const i=o[s]-c,r=o[s+2]-u,h=o[s+1];i<-v||r<-v||i>2*m+v||r>2*m+v||A(i,r,h)}for(let s=0;s<n.length;s+=bt){const i=n[s]-c,r=n[s+2]-u;i>-v&&r>-v&&i<2*m+v&&r<2*m+v&&A(i,r,n[s+1],n[s+3],n[s+4],n[s+5])}F.stale=!1;for(const s of F.walls.values()){const i=vt(s);for(let r=0;r<i.length;r+=4){const h=i[r]-c,d=i[r+2]-u;h>0&&d>0&&h<2*m&&d<2*m&&A(h,d,i[r+1],8,20,i[r+3])}}let p=0;for(const s of F.doors.values()){if(!S.has(s.walls)&&p++){F.stale=!0;continue}const i=Mt(s);for(let r=0;r<i.length;r+=yt){const h=i[r]-c,d=i[r+2]-u;h>0&&d>0&&h<2*m&&d<2*m&&A(h,d,i[r+1],i[r+3],i[r+4],i[r+5])}}M.fill(0);for(let s=0;s<M.length;s+=m*4)xt(s,s+m*4);return D.lampField.value.needsUpdate=!0,M}function A(t,a,o,e=v,n=55,l=1){const f=Math.min(m-1,Math.floor((t+e)/g)),c=Math.min(m-1,Math.floor((a+e)/g));for(let u=Math.max(0,Math.floor((a-e)/g));u<=c;u++)for(let p=Math.max(0,Math.floor((t-e)/g));p<=f;p++){const s=t-(p+.5)*g,i=a-(u+.5)*g,r=s*s+i*i;if(r>=e*e)continue;const h=1-r/(e*e),d=l*h*h/(1+r/n),b=4*(u*m+p);y[b]+=s*d,y[b+1]+=i*d,y[b+2]+=o*d,y[b+3]+=d}}function xt(t,a){for(let o=t;o<a;o+=4){const e=y[o+3];if(e<=0)continue;const n=Math.min(255,Math.round(128*e));M[o]=Math.round(n*(.5+y[o]/(36*e))),M[o+1]=Math.round(n*(.5+y[o+1]/(36*e))),M[o+2]=Math.round(n*Math.max(0,Math.min(1,(y[o+2]/e+10)/128))),M[o+3]=n}}export{Mt as doorPoints,It as lampPaths,St as relight};
