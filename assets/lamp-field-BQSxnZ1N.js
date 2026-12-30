import{cv as he,af as ge,j as de,H as ve,cE as ye,ah as xe,V as we,cy as be,Q as L,A as Me,aX as ke,D as ze,co as Fe,F as Ae,cx as re}from"./core-ChOuTcgi.js";import{bN as I,bO as Ve,bP as Ce,bQ as We,bR as Pe,bS as j,bT as qe,aF as se,aE as T}from"./index-C5yoStiM.js";import{a9 as W,H as Re,F as ie,h as Te,l as S,N as H,aa as A}from"./kauppatori-B_cxbPGx.js";import{c as Ue}from"./three-Bvh_oYfR.js";import{u as le,a as $e,s as Be}from"./wall-layout-m4P8zMjd.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const fe=4e3,R=7,Ie=150,U=10,_=12,G=40,Se=64,P=4,$=.65,De=.6,ce=new Float32Array(fe*R),k=new be(ce,R);k.setUsage(Fe);const w=new he;w.setAttribute("position",new Ae(Array.from({length:P+1},(e,n)=>[-1,n/P,0,1,n/P,0]).flat(),3));w.setIndex(Array.from({length:P},(e,n)=>[0,1,2,2,1,3].map(a=>2*n+a)).flat());w.setAttribute("head",new re(k,3,0));w.setAttribute("shore",new re(k,4,3));w.instanceCount=0;const ue={value:new we},pe=new ge({uniforms:{seaWind:ie,eye:ue,texel:{value:1/512},lampView:W.lampView},vertexShader:`
uniform vec4 seaWind,lampView;
uniform vec3 eye;
uniform float texel;
attribute vec3 head;
attribute vec4 shore;
varying vec3 glow;
varying vec2 at;
varying vec4 lamp;
void main(){
vec2 to=head.xz-eye.xz;
float away=length(to),height=max(1.,eye.y),rise=max(2.,head.y),slack=sqrt(.012*seaWind.z+.001);
float bearing=atan(dot(to,vec2(-lampView.y,lampView.x)),dot(to,lampView.xy));

float open=smoothstep(.15,.65,dot(-to/max(1.,away),shore.xy)+1.-length(shore.xy))*abs(shore.z);

float first=${Pe.toFixed(1)}*exp2(-1./lampView.w),from=log2(max(first,away-700.)/first),last=log2(max(first,away)/first);
float row=mix(from,last,position.y),range=first*exp2(row),gap=max(1.,away-range);
float steep=height/length(vec2(height,range))+rise/length(vec2(rise,gap));
float side=2.1*max(${$}*slack*steep*gap/max(1.,away),.7*texel/lampView.z);
at=vec2(bearing+position.x*side,log2(range));
lamp=vec4(bearing,away,rise,slack);

glow=(shore.w>0.?.17*vec3(1.,.96,.89):vec3(1.,.55,.18))*open;

gl_Position=open>.01&&away>first?vec4(2.*at.x*lampView.z,2.*row*lampView.w-1.,0.,1.):vec4(2.,2.,2.,1.);
}`,fragmentShader:`
uniform vec4 lampView;
uniform vec3 eye;
uniform float texel;
varying vec3 glow;
varying vec2 at;
varying vec4 lamp;
void main(){
float height=max(1.,eye.y),range=exp2(at.y),turn=at.x-lamp.x,rest=max(1.,lamp.y-range);

float narrow=${$}*lamp.w*(height/length(vec2(height,range))+lamp.z/length(vec2(lamp.z,rest)))*rest/lamp.y;
float spread=max(1.,.7*texel/(lampView.z*narrow));
turn/=spread;

vec2 gap=vec2(lamp.y*(1.-.5*turn*turn)-range,-lamp.y*turn);
float far=dot(gap,gap)+lamp.z*lamp.z;
vec3 down=normalize(vec3(range,0.,height)),up=vec3(gap,lamp.z)*inversesqrt(far);

vec2 facet=(up.xy-down.xy)/(up.z+down.z);
float lean=dot(facet,facet),square=lamp.w*lamp.w;

float light=exp(-(facet.x*facet.x*${De}+facet.y*facet.y*${($**-2).toFixed(3)})/square)*(1.+lean)*(1.+lean)/(square*max(down.z,.5*lamp.w)*far);

vec3 tone=glow*(1.+step(glow.b,.5*glow.r)*exp(-rest/120.)*vec3(0.,.24,.6));
gl_FragColor=vec4(tone*light/spread,1.);
}`,transparent:!0,depthTest:!1,depthWrite:!1,side:ze,forceSinglePass:!0,blending:ke,blendEquation:Me,blendSrc:L,blendDst:L}),D=new xe(w,pe);D.frustumCulled=!1;function me(e,n,a,t=Ie){let o=0,u=0,l=0,f=0;for(let m=0;m<_;m++){const p=m*2*Math.PI/_,s=Math.cos(p),i=Math.sin(p);for(let r=U;r<=t;r+=U){const c=e+s*r,h=a+i*r;if(j(c,h)){if(!j(e+s*(r+G),a+i*(r+G)))break;o+=s,u+=i,l++,f=Math.max(f,1-.6*(r-U)/t);break}if(qe(c,h)>.8*n)break}}return l?[o/l,u/l,f]:null}const Oe=[[1085,39,848,1],[1075,22,855,1],[1095,22,841,1],[1158,40,644,0],[1158,26,644,0]],O=new WeakMap;let X,N,b=[],q=[];function Ee(e,n){const a=[];for(let t=0;t<e.length;t+=n){const o=e[t]+e[t+3]*.92,u=e[t+1]+7*e[t+5],l=e[t+2]-e[t+4]*.92,f=me(o,u,l);f&&a.push(o,u,l,...f,0)}return a}function Q(){let e=0;const n=a=>{const t=a.slice(0,fe*R-e);ce.set(t,e),e+=t.length};n(Oe.flatMap(([a,t,o,u])=>{const l=me(a,t,o,260);return l?[a,t+Te(a,o),o,...l,u]:[]}));for(const a of q)n(O.get(a)??[]);w.instanceCount=e/R,M=null,k.clearUpdateRanges(),k.addUpdateRange(0,e),k.needsUpdate=!0}function st(e,n){if(e&&(q=e,b=q.filter(t=>!O.has(t)),b.length||Q()),N!==I()&&(N=I(),b=[...q]),!b.length)return;const a=b.pop();O.set(a,Ee(a,n)),b.length||Q()}let V;const Z=new ye,J={share:0,reach:0};let K=!1,M=null,Y=null,ee=0,te="",ae=-1/0,ne="";function it(e,n,a,t){const o=W.lampView.value;if(!a||!w.instanceCount){o.w=0,M=null;return}if(!X){X=!0;const c=Ue()?384:512;pe.uniforms.texel.value=1/c,V=new de(c,Se,{depthBuffer:!1,type:ve}),Re(e,[D],Z,V).then(()=>{K=!0})}if(!K)return;const u=n.matrixWorld.elements,l=n.projectionMatrix.elements,f=ie.value,m=[...u,l[0],l[5]],p=[...m,l[8],l[9],f.x,f.y,f.z,I()].join();if(p===M)return;const s=p!==te;if(te=p,M&&s&&Math.abs(t-ee)<120&&Ve(Y,m))return;if(p!==ne&&Math.abs(t-ae)>150&&(Ce(n,6e3,J),ae=t,ne=p),!J.share){o.w=0,M=null;return}M=p,Y=m,ee=t,W.lampEye.value.set(n.position.x,n.position.z),ue.value.copy(n.position),o.set(...We(u,l));const i=e.getRenderTarget(),r=e.autoClear;e.autoClear=!0,e.setRenderTarget(V),e.render(D,Z),e.autoClear=r,e.setRenderTarget(i),W.lampPaths.value=V.texture}function Le(e,n){const a=e[n+12],t=e[n+16],o=e[n+17],u=[];if(t<2||e[n+19]<=0||e[n+18]<=0||!(a>0||le(e[n+22],"door")))return u;const l=e[n+3],f=(e[n+6]-t*o)/2,m=Math.floor((l*7.7-Math.floor(l*7.7))*Math.min(t,6));for(let p=m;p<t;p+=6)u.push(f+(p+.5)*o);return u}function je(e,n){const a=e[n+14],t=e[n+17];return e[n+12]>0?.2+2*(le(e[n+22],"arcade")?1.55:1.42):.12+2*Math.min(e[n+23]===1&&t>3.6&&a>3.4?1.7:1.2,a*.35)}const{data:y,width:g}=S.lampField.value.image,d=2,x=18,v=new Float32Array(y.length);let B=new WeakMap,oe;function He(e){oe!==T.value[3]&&(oe=T.value[3],B=new WeakMap);let n=B.get(e);if(n)return n;n=[];for(let a=0;a<e.length;a+=se){const t=e[a+17],o=(e[a+6]-e[a+16]*t)/2;Be(e,a,(u,l)=>{if(!(T.value[3]>>l&1))return;const f=o+(u+.5)*t;n.push(e[a]+e[a+4]*f,e[a+2]+5,e[a+1]+e[a+5]*f,.7)})}return n=new Float32Array(n),B.set(e,n),n}const _e=6,E=new WeakMap;function Ge({walls:e,x:n,z:a}){let t=E.get(e);if(t)return t;t=[];for(let o=0;o<e.length;o+=se){if(!e[o+6]||e[o+7]<2.8||e[o+21]>2.5)continue;const u=e[o+4],l=e[o+5],f=e[o+2],m=$e(e,o);for(const p of Le(e,o)){const s=z=>[n+e[o]+u*p+l*z,a+e[o+1]+l*p-u*z],[i,r]=s(.9);if(t.push(i,f+je(e,o),r,8,9,.8),!m)continue;const[c,h]=s(1.6);t.push(c,f+5.2,h,11,30,.22)}}return t=new Float32Array(t),E.set(e,t),t}const Xe=6;function lt(e,n,a,t,o=[],u=t,l=t){const f=Math.floor(e/d)*d-g,m=Math.floor(n/d)*d-g;S.lampCorner.value.set(f,m),Object.assign(H,{points:a,count:t,from:u,to:l,turn:H.turn+1}),v.fill(0);for(let s=0;s<t*3&&(s===3*u&&(s=3*l),!(s>=3*t));s+=3){const i=a[s]-f,r=a[s+2]-m,c=a[s+1];i<-x||r<-x||i>2*g+x||r>2*g+x||C(i,r,c)}for(let s=0;s<o.length;s+=Xe){const i=o[s]-f,r=o[s+2]-m,c=o[s+3];i>-c&&r>-c&&i<2*g+c&&r<2*g+c&&C(i,r,o[s+1],c,o[s+4],o[s+5])}A.stale=!1;for(const s of A.walls.values()){const i=He(s);for(let r=0;r<i.length;r+=4){const c=i[r]-f,h=i[r+2]-m;c>0&&h>0&&c<2*g&&h<2*g&&C(c,h,i[r+1],8,20,i[r+3])}}let p=0;for(const s of A.doors.values()){if(!E.has(s.walls)&&p++){A.stale=!0;continue}const i=Ge(s);for(let r=0;r<i.length;r+=_e){const c=i[r]-f,h=i[r+2]-m;c>0&&h>0&&c<2*g&&h<2*g&&C(c,h,i[r+1],i[r+3],i[r+4],i[r+5])}}y.fill(0);for(let s=0;s<y.length;s+=g*4)Ne(s,s+g*4);return S.lampField.value.needsUpdate=!0,y}function C(e,n,a,t=x,o=55,u=1){const l=Math.min(g-1,Math.floor((e+t)/d)),f=Math.min(g-1,Math.floor((n+t)/d));for(let m=Math.max(0,Math.floor((n-t)/d));m<=f;m++)for(let p=Math.max(0,Math.floor((e-t)/d));p<=l;p++){const s=e-(p+.5)*d,i=n-(m+.5)*d,r=s*s+i*i;if(r>=t*t)continue;const c=1-r/(t*t),h=u*c*c/(1+r/o),z=r>x*x?h*x/Math.sqrt(r):h,F=4*(m*g+p);v[F]+=s*z,v[F+1]+=i*z,v[F+2]+=a*h,v[F+3]+=h}}function Ne(e,n){for(let a=e;a<n;a+=4){const t=v[a+3];if(t<=0)continue;const o=Math.min(255,Math.round(128*t));y[a]=Math.round(o*(.5+v[a]/(36*t))),y[a+1]=Math.round(o*(.5+v[a+1]/(36*t))),y[a+2]=Math.round(o*Math.max(0,Math.min(1,(v[a+2]/t+10)/128))),y[a+3]=o}}export{Ge as doorPoints,st as lampPaths,it as paintLampPaths,lt as relight};
