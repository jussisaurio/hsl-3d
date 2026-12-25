import{ac as G,cv as H,a8 as L,cx as J,z as D,ce as K,aT as N,D as Q,co as V,an as Y,cy as $}from"./core-DPoXBQoV.js";import{aR as tt,aS as I,aT as et,aU as at,aq as P,ar as ot}from"./index-CbhdJavN.js";import{D as nt,h as st,j as B,E as rt,F as S}from"./kauppatori-CsaEIkZe.js";import{s as it}from"./wall-layout-CorZlIoe.js";import"./three-D27np0W2.js";import"./fleet-buffers-B-eanUoG.js";import"./coach-BiUMDt1y.js";import"./vehicle-datum-DvWVyh1k.js";import"/hsl-3d/assets/data-e8387712fe794eb16c5a943d.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-CEh-HBKL.js";const T=1600,A=7,lt=150,U=10,q=12,X=new Float32Array(T*A),w=new J(X,A);w.setUsage(V);const v=new H;v.setAttribute("position",new Y([-1,0,0,1,0,0,-1,1,0,1,1,0],3));v.setIndex([0,1,2,2,1,3]);v.setAttribute("head",new $(w,3,0));v.setAttribute("shore",new $(w,4,3));v.instanceCount=0;const ct=new L({uniforms:{seaWind:nt},vertexShader:`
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
}`,transparent:!0,depthWrite:!1,side:Q,blending:N,blendEquation:K,blendSrc:D,blendDst:D}),z=new G(v,ct);z.frustumCulled=!1;z.layers.set(2);function Z(a,n,t,e=lt){let s=0,l=0,o=0,r=0;for(let i=0;i<q;i++){const c=i*2*Math.PI/q,p=Math.cos(c),y=Math.sin(c);for(let h=U;h<=e;h+=U){const x=a+p*h,g=t+y*h;if(et(x,g)){s+=p,l+=y,o++,r=Math.max(r,1-.6*(h-U)/e);break}if(at(x,g)>.8*n)break}}return o?[s/o,l/o,r]:null}const ft=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],C=new WeakMap;let R,_,M=[],k=[];function pt(a,n){const t=[];for(let e=0;e<a.length;e+=n){const s=a[e]+a[e+3]*.92,l=a[e+1]+7*a[e+5],o=a[e+2]-a[e+4]*.92,r=Z(s,l,o);r&&t.push(s,l,o,...r,0)}return t}function j(){let a=0;const n=t=>{const e=t.slice(0,T*A-a);X.set(e,a),a+=e.length};n(ft.flatMap(([t,e,s,l])=>{const o=Z(t,e,s,260);return o?[t,e+st(t,s),s,...o,l]:[]}));for(const t of k)n(C.get(t)??[]);v.instanceCount=a/A,z.visible=a>0,w.clearUpdateRanges(),w.addUpdateRange(0,a),w.needsUpdate=!0}function At(a,n,t){if(R||((R=a).add(z),tt()),n&&(k=n,M=k.filter(s=>!C.has(s)),M.length||j()),_!==I()&&(_=I(),M=[...k]),!M.length)return;const e=M.pop();C.set(e,pt(e,t)),M.length||j()}const{data:u,width:f}=B.lampField.value.image,d=2,b=18,m=new Float32Array(u.length);let W=new WeakMap,E;function dt(a){E!==P.value[3]&&(E=P.value[3],W=new WeakMap);let n=W.get(a);if(n)return n;n=[];for(let t=0;t<a.length;t+=ot){const e=a[t+17],s=(a[t+6]-a[t+16]*e)/2;it(a,t,(l,o)=>{if(!(P.value[3]>>o&1))return;const r=s+(l+.5)*e;n.push(a[t]+a[t+4]*r,a[t+2]+5,a[t+1]+a[t+5]*r,.7)})}return n=new Float32Array(n),W.set(a,n),n}function zt(a,n,t,e){const s=Math.floor(a/d)*d-f,l=Math.floor(n/d)*d-f;B.lampCorner.value.set(s,l),Object.assign(rt,{points:t,count:e}),m.fill(0);for(let o=0;o<e*3;o+=3){const r=t[o]-s,i=t[o+2]-l,c=t[o+1];r<-b||i<-b||r>2*f+b||i>2*f+b||O(r,i,c)}S.stale=!1;for(const o of S.walls.values()){const r=dt(o);for(let i=0;i<r.length;i+=4){const c=r[i]-s,p=r[i+2]-l;c>0&&p>0&&c<2*f&&p<2*f&&O(c,p,r[i+1],8,20,r[i+3])}}u.fill(0);for(let o=0;o<u.length;o+=f*4)ht(o,o+f*4);return B.lampField.value.needsUpdate=!0,u}function O(a,n,t,e=b,s=55,l=1){const o=Math.min(f-1,Math.floor((a+e)/d)),r=Math.min(f-1,Math.floor((n+e)/d));for(let i=Math.max(0,Math.floor((n-e)/d));i<=r;i++)for(let c=Math.max(0,Math.floor((a-e)/d));c<=o;c++){const p=a-(c+.5)*d,y=n-(i+.5)*d,h=p*p+y*y;if(h>=e*e)continue;const x=1-h/(e*e),g=l*x*x/(1+h/s),F=4*(i*f+c);m[F]+=p*g,m[F+1]+=y*g,m[F+2]+=t*g,m[F+3]+=g}}function ht(a,n){for(let t=a;t<n;t+=4){const e=m[t+3];if(e<=0)continue;const s=Math.min(255,Math.round(128*e));u[t]=Math.round(s*(.5+m[t]/(36*e))),u[t+1]=Math.round(s*(.5+m[t+1]/(36*e))),u[t+2]=Math.round(s*Math.max(0,Math.min(1,(m[t+2]/e+10)/128))),u[t+3]=s}}export{At as lampPaths,zt as relight};
