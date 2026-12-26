import{ah as N,cv as J,af as K,cy as V,Q as D,ch as Y,aX as tt,D as et,co as nt,F as ot,cx as E}from"./core-ChOuTcgi.js";import{F as at,d as st,h as rt,l as U,N as R,aa as A}from"./kauppatori-B4DwZJSq.js";import{bQ as it,bR as _,bS as ct,bT as ft,aB as Q,aA as B}from"./index-Bm4ejd6n.js";import{u as T,a as lt,s as ut}from"./wall-layout-BA5Dn9OH.js";import"./three-4VSrGvoe.js";import"/hsl-3d/assets/data-2dcf63f9ad3f083777446b8f.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-C_Dn5mp3.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-pilaA_pG.js";const Z=1600,W=7,dt=150,C=10,q=12,G=new Float32Array(Z*W),k=new V(G,W);k.setUsage(nt);const x=new J;x.setAttribute("position",new ot([-1,0,0,1,0,0,-1,1,0,1,1,0],3));x.setIndex([0,1,2,2,1,3]);x.setAttribute("head",new E(k,3,0));x.setAttribute("shore",new E(k,4,3));x.instanceCount=0;const ht=new K({uniforms:{seaWind:at},vertexShader:`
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
}`,transparent:!0,depthWrite:!1,side:et,forceSinglePass:!0,blending:tt,blendEquation:Y,blendSrc:D,blendDst:D}),F=new N(x,ht);F.frustumCulled=!1;F.layers.set(2);F.renderOrder=st.lampPaths;function H(t,a,n,e=dt){let o=0,l=0,c=0,f=0;for(let u=0;u<q;u++){const p=u*2*Math.PI/q,s=Math.cos(p),i=Math.sin(p);for(let r=C;r<=e;r+=C){const d=t+s*r,h=n+i*r;if(ct(d,h)){o+=s,l+=i,c++,f=Math.max(f,1-.6*(r-C)/e);break}if(ft(d,h)>.8*a)break}}return c?[o/c,l/c,f]:null}const pt=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],I=new WeakMap;let L,X,w=[],z=[];function mt(t,a){const n=[];for(let e=0;e<t.length;e+=a){const o=t[e]+t[e+3]*.92,l=t[e+1]+7*t[e+5],c=t[e+2]-t[e+4]*.92,f=H(o,l,c);f&&n.push(o,l,c,...f,0)}return n}function $(){let t=0;const a=n=>{const e=n.slice(0,Z*W-t);G.set(e,t),t+=e.length};a(pt.flatMap(([n,e,o,l])=>{const c=H(n,e,o,260);return c?[n,e+rt(n,o),o,...c,l]:[]}));for(const n of z)a(I.get(n)??[]);x.instanceCount=t/W,F.visible=t>0,k.clearUpdateRanges(),k.addUpdateRange(0,t),k.needsUpdate=!0}function It(t,a,n){if(L||((L=t).add(F),it()),a&&(z=a,w=z.filter(o=>!I.has(o)),w.length||$()),X!==_()&&(X=_(),w=[...z]),!w.length)return;const e=w.pop();I.set(e,mt(e,n)),w.length||$()}function gt(t,a){const n=t[a+12],e=t[a+16],o=t[a+17],l=[];if(e<2||t[a+19]<=0||t[a+18]<=0||!(n>0||T(t[a+22],"door")))return l;const c=t[a+3],f=(t[a+6]-e*o)/2,u=Math.floor((c*7.7-Math.floor(c*7.7))*Math.min(e,6));for(let p=u;p<e;p+=6)l.push(f+(p+.5)*o);return l}function vt(t,a){const n=t[a+14],e=t[a+17];return t[a+12]>0?.2+2*(T(t[a+22],"arcade")?1.55:1.42):.12+2*Math.min(t[a+23]===1&&e>3.6&&n>3.4?1.7:1.2,n*.35)}const{data:M,width:m}=U.lampField.value.image,g=2,v=18,y=new Float32Array(M.length);let S=new WeakMap,j;function yt(t){j!==B.value[3]&&(j=B.value[3],S=new WeakMap);let a=S.get(t);if(a)return a;a=[];for(let n=0;n<t.length;n+=Q){const e=t[n+17],o=(t[n+6]-t[n+16]*e)/2;ut(t,n,(l,c)=>{if(!(B.value[3]>>c&1))return;const f=o+(l+.5)*e;a.push(t[n]+t[n+4]*f,t[n+2]+5,t[n+1]+t[n+5]*f,.7)})}return a=new Float32Array(a),S.set(t,a),a}const Mt=6,O=new WeakMap;function bt({walls:t,x:a,z:n}){let e=O.get(t);if(e)return e;e=[];for(let o=0;o<t.length;o+=Q){if(!t[o+6]||t[o+7]<2.8||t[o+21]>2.5)continue;const l=t[o+4],c=t[o+5],f=t[o+2],u=lt(t,o);for(const p of gt(t,o)){const s=b=>[a+t[o]+l*p+c*b,n+t[o+1]+c*p-l*b],[i,r]=s(.9);if(e.push(i,f+vt(t,o),r,8,9,.8),!u)continue;const[d,h]=s(1.6);e.push(d,f+5.2,h,11,30,.22)}}return e=new Float32Array(e),O.set(t,e),e}const xt=6;function Ot(t,a,n,e,o=[],l=e,c=e){const f=Math.floor(t/g)*g-m,u=Math.floor(a/g)*g-m;U.lampCorner.value.set(f,u),Object.assign(R,{points:n,count:e,from:l,to:c,turn:R.turn+1}),y.fill(0);for(let s=0;s<e*3&&(s===3*l&&(s=3*c),!(s>=3*e));s+=3){const i=n[s]-f,r=n[s+2]-u,d=n[s+1];i<-v||r<-v||i>2*m+v||r>2*m+v||P(i,r,d)}for(let s=0;s<o.length;s+=xt){const i=o[s]-f,r=o[s+2]-u;i>-v&&r>-v&&i<2*m+v&&r<2*m+v&&P(i,r,o[s+1],o[s+3],o[s+4],o[s+5])}A.stale=!1;for(const s of A.walls.values()){const i=yt(s);for(let r=0;r<i.length;r+=4){const d=i[r]-f,h=i[r+2]-u;d>0&&h>0&&d<2*m&&h<2*m&&P(d,h,i[r+1],8,20,i[r+3])}}let p=0;for(const s of A.doors.values()){if(!O.has(s.walls)&&p++){A.stale=!0;continue}const i=bt(s);for(let r=0;r<i.length;r+=Mt){const d=i[r]-f,h=i[r+2]-u;d>0&&h>0&&d<2*m&&h<2*m&&P(d,h,i[r+1],i[r+3],i[r+4],i[r+5])}}M.fill(0);for(let s=0;s<M.length;s+=m*4)wt(s,s+m*4);return U.lampField.value.needsUpdate=!0,M}function P(t,a,n,e=v,o=55,l=1){const c=Math.min(m-1,Math.floor((t+e)/g)),f=Math.min(m-1,Math.floor((a+e)/g));for(let u=Math.max(0,Math.floor((a-e)/g));u<=f;u++)for(let p=Math.max(0,Math.floor((t-e)/g));p<=c;p++){const s=t-(p+.5)*g,i=a-(u+.5)*g,r=s*s+i*i;if(r>=e*e)continue;const d=1-r/(e*e),h=l*d*d/(1+r/o),b=4*(u*m+p);y[b]+=s*h,y[b+1]+=i*h,y[b+2]+=n*h,y[b+3]+=h}}function wt(t,a){for(let n=t;n<a;n+=4){const e=y[n+3];if(e<=0)continue;const o=Math.min(255,Math.round(128*e));M[n]=Math.round(o*(.5+y[n]/(36*e))),M[n+1]=Math.round(o*(.5+y[n+1]/(36*e))),M[n+2]=Math.round(o*Math.max(0,Math.min(1,(y[n+2]/e+10)/128))),M[n+3]=o}}export{bt as doorPoints,It as lampPaths,Ot as relight};
