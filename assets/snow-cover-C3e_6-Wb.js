import{d as qt,b as Ft,f as St,l as rt,e as Lt,O as At,J as p,V as Dt,W as Wt,L as tt,X as Pt}from"./kauppatori-gpjJDfpT.js";import{aa as wt,an as jt,ac as xt,a8 as bt,z as et,Z as Tt,aT as Ht,D as kt,ab as O}from"./core-DWkOksyo.js";import{n as Ct,j as Xt,w as Gt,o as Ut,b as _t,s as ut}from"./three-D0BUVBJE.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./coach-_CHf2vE4.js";const ot=120,Nt=3,It=`
uniform float waveTime;
varying vec3 at;
varying vec3 ray;
void main(){


float s=position.x,k=position.z,t=waveTime*.035+k*2.7;
float bearing=s*(1.35-.16*k)+.070*sin(s*6.+t)+.020*sin(s*17.-t*1.9)+.34*k-.30;
float base=.07+.09*k+.09*cos(s*1.7+k)+.035*sin(s*6.-t*.8)+.012*sin(s*19.+t*2.1);
float reach=.50-.05*k+.10*sin(s*4.+t*.6);
ray=normalize(vec3(sin(bearing),base+reach*position.y,-cos(bearing)));
at=position;
gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray*100.,1.);
gl_Position.z=gl_Position.w*.9999995;
}`,Rt=`
uniform float waveTime,strength;
varying vec3 at;
varying vec3 ray;
${Ct}
float hash(float n){return fract(sin(n*91.17)*43758.5453);}
float ripple(float x){float i=floor(x),f=x-i;return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));}
void main(){
float x=at.x+at.z*3.7,y=at.y,t=waveTime;


float fine=ripple(x*110.+t*.22),wide=ripple(x*31.-t*.10);
float rays=.16+.34*wide+.50*fine*wide;
float bands=smoothstep(.12,.80,ripple(x*2.6+t*.030+3.));
float foot=smoothstep(0.,.07+.05*wide,y);
float tall=.16+.30*wide+.12*fine;
float fall=.72*exp(-y/(.45*tall))+.58*exp(-y/(1.35*tall))*foot;
fall*=foot*(1.-smoothstep(.55,1.,y));
float ends=1.-smoothstep(.55,1.,abs(at.x));
vec3 color=mix(vec3(.10,.86,.46),vec3(.20,.62,.55),smoothstep(.10,.34,y));
color=mix(color,vec3(.56,.30,.86),smoothstep(.22,.62,y));
vec3 way=normalize(ray);
float clear=smoothstep(.02,.14,ray.y)*(1.-cloudsAt(way,0.).a);
float dim=1.-.27*at.z;
gl_FragColor=vec4(color*rays*bands*fall*ends*clear*dim*strength,0.);
}`;function Vt(t){const e=[],s=[];for(let c=0;c<Nt;c++)for(let u=0;u<=ot;u++){const i=2*u/ot-1,v=e.length/3;e.push(i,0,c,i,1,c),u<ot&&s.push(v,v+1,v+2,v+2,v+1,v+3)}const n=new wt;n.setAttribute("position",new jt(e,3)),n.setIndex(s);const l={value:0},r=new xt(n,new bt({uniforms:{waveTime:Gt,strength:l,...Xt},vertexShader:It,fragmentShader:Rt,transparent:!0,depthWrite:!1,side:kt,forceSinglePass:!0,blending:Ht,blendSrc:et,blendDst:et,blendSrcAlpha:Tt,blendDstAlpha:et}));return r.name="Aurora",r.renderOrder=-12,r.frustumCulled=!1,r.layers.enable(1),t.add(r),c=>{l.value=c,r.visible=c>.01}}const I=8,Z=.8,at=16,Y=[[-.4,0],[-.31,.36],[-.17,.76],[.04,1],[.27,.93],[.49,.68],[.7,.38],[.9,.14],[1.1,0]],T=Y.length,B=(t,e)=>{const s=Math.sin(t*12.9898+e*78.233)*43758.5453;return s-Math.floor(s)};function N(t,e){const s=Math.floor(t),n=Math.floor(e),l=t-s,r=e-n,c=l*l*(3-2*l),u=r*r*(3-2*r);return(B(s,n)*(1-c)+B(s+1,n)*c)*(1-u)+(B(s,n+1)*(1-c)+B(s+1,n+1)*c)*u}const zt=(t,e,s)=>{const n=Math.min(1,Math.max(0,(s-t)/(e-t)));return n*n*(3-2*n)};function Zt(t,e){return zt(.2,.56,N(t/9+40,e/9))*(.11+.21*N(t/5.3,e/5.3)+.12*N(t*.6,e*.6))}const Mt=new Set([p.zebra,p.tactile]),Ot=new Set([...Mt,p.speed30]),Bt=new Set([p.road,p.junction,p.tram,p.exposedTram,p.railway,p.terminal,p.line,p.hatch,p.border,p.speed30,...Mt]),vt=4;function*Et(t,e,s){const n=new Map,l=[],r=(o,h)=>{const S=[t.getX(o[0]),t.getZ(o[0]),t.getX(o[1]),t.getZ(o[1]),t.getX(o[2]),t.getZ(o[2]),Ot.has(h),h===p.road],[f,$,y,m,g,a]=S;for(let d=Math.floor(Math.min(f,y,g)/I);d<=Math.max(f,y,g)/I;d++)for(let w=Math.floor(Math.min($,m,a)/I);w<=Math.max($,m,a)/I;w++){const x=d*4096+w,k=n.get(x);k?k.push(S):n.set(x,[S])}},c=(o,h,S,f,$)=>{const y=Math.hypot(h[0]-o[0],h[1]-o[1]);if(y<.02)return;const m=(S-o[0])*(h[1]-o[1])-(f-o[1])*(h[0]-o[0])>0;l.push(m?{a:h,b:o,kind:$,length:y}:{a:o,b:h,kind:$,length:y})},u=o=>[t.getX(o),t.getZ(o),t.getY(o)];for(let o=0;o<e.count;o+=3){o%600===0&&(yield);const h=[e.getX(o),e.getX(o+1),e.getX(o+2)],S=s.getZ(h[0]),f=Dt(S),$=Wt(S);if(Bt.has(f)&&r(h,f),f===p.kerb){const y=[],m=[];for(let g=0;g<3;g++){const a=h[g],d=h[(g+1)%3],w=s.getX(a)-vt,x=s.getX(d)-vt;if(w<0&&m.push(a),w<0==x<0)continue;const k=u(a),b=u(d),W=w/(w-x);y.push(k.map((_,X)=>_+(b[X]-_)*W))}y.length===2&&c(...y,t.getX(m[0]),t.getZ(m[0]),f);continue}if(!(f!==p.road&&f!==p.junction||$<3))for(let y=0;y<3;y++){const m=h[y],g=h[(y+1)%3],a=h[(y+2)%3],d=s.getX(m),w=s.getX(g);Math.abs($-Math.abs(d))>.02||Math.abs($-Math.abs(w))>.02||d*w<0||c(u(m),u(g),t.getX(a),t.getZ(a),f)}}yield;const i=(o,h,S)=>{const f=n.get(Math.floor(o/I)*4096+Math.floor(h/I));if(f)for(const $ of f){if(S&&!$[S])continue;const[y,m,g,a,d,w]=$,x=(g-y)*(h-m)-(a-m)*(o-y),k=(d-g)*(h-a)-(w-a)*(o-g),b=(y-d)*(h-w)-(m-w)*(o-d);if(x>=0&&k>=0&&b>=0||x<=0&&k<=0&&b<=0)return!0}return!1},v=6,z=7,M=yield*Jt(l),H=new Set,C=(o,h)=>Math.round(o)*4096+Math.round(h),P=[];let U=0;for(const{points:o,kind:h,closed:S}of M.sort((f,$)=>(f.kind===p.kerb)-($.kind===p.kerb))){const f=Yt(o);if(f.length*Z<7)continue;const $=([a,d,,w,x])=>{const k=(b,W)=>i(a+w*b,d+x*b,W);if(k(.55)||k(1.4)||k(2.2))return!1;for(const b of[0,.9,1.7,-.45,-.9,-1.7])if(k(b,v))return!1;if(h===p.junction&&k(-.3,z))return!1;if(h!==p.kerb)return!0;for(let b=-1;b<=1;b++)for(let W=-1;W<=1;W++)if(H.has(C(a+b,d+W)))return!1;return!0},y=[];for(const a of f)y.push($(a)),++U%40===0&&(yield);h!==p.kerb&&f.forEach(([a,d],w)=>{y[w]&&H.add(C(a,d))});const m=y.map((a,d)=>a?S?1/0:Math.min(d,f.length-1-d)*Z:0);for(let a=1;a<m.length;a++)m[a]=Math.min(m[a],m[a-1]+Z);for(let a=m.length-2;a>=0;a--)m[a]=Math.min(m[a],m[a+1]+Z);let g=null;for(const[a,d]of f.entries()){const w=m[a]>0?Zt(d[0],d[1])*zt(.3,4.2,m[a]):0;d.push(w>.012?w:0),d[5]&&!g&&P.push(g=a?[f[a-1]]:[]),g==null||g.push(d),d[5]||(g=null),a%200===199&&(yield)}}const D=[];for(const o of P)o.length<4||(D.push(Float32Array.from(o.flat())),D.length%20===0&&(yield));return D}function*Jt(t){const e=new Map,s=new Set,n=[],l=([i,v])=>Math.round(i*25)*131072+Math.round(v*25);for(const[i,v]of t.entries())e.has(l(v.a))||e.set(l(v.a),v),i%1e3===0&&(yield);let r=0;for(const i of e.values())l(i.a)!==l(i.b)&&s.add(l(i.b)),++r%1e3===0&&(yield);const c=new Set,u=i=>{const{kind:v,a:z}=i,M=[z];for(;i&&!c.has(i)&&i.kind===v;)c.add(i),M.push(i.b),i=e.get(l(i.b));M.length>1&&n.push({points:M,kind:v,closed:c.has(i)&&l(M[0])===l(M.at(-1))})};for(const[i,v]of e)s.has(i)||u(v),++r%1e3===0&&(yield);for(const i of e.values())c.has(i)||u(i),++r%1e3===0&&(yield);return n}function Yt(t){const e=[];let s=0;for(let n=1;n<t.length;n++){const[l,r,c]=t[n-1],[u,i,v]=t[n],z=Math.hypot(u-l,i-r);for(;s<=z&&z;s+=Z){const M=s/z;e.push([l+(u-l)*M,r+(i-r)*M,c+(v-c)*M])}s-=z}return e.forEach((n,l)=>{const r=e[Math.max(0,l-2)],c=e[Math.min(e.length-1,l+2)],u=Math.hypot(c[0]-r[0],c[1]-r[1])||1;n.push((c[1]-r[1])/u,(r[0]-c[0])/u)}),e}function st(t,e,s,n){const l=t[e*6],r=t[e*6+1],c=t[e*6+2],u=t[e*6+3],i=t[e*6+4],v=t[e*6+5],z=(.62+1.15*v)*(.82+.36*N(l*.45+9,r*.45));for(let M=0;M<T;M++){const[H,C]=Y[M],P=l+u*H*z,U=r+i*H*z,D=.66+.44*N(P*1.35,U*1.35)+.28*N(P*3.1+7,U*3.1),o=C?0:.16*(N(P*1.7,U*1.7+5)-.5);s[n+M*3]=P+u*o,s[n+M*3+1]=c+v*C*D-(C?0:.03),s[n+M*3+2]=U+i*o}}const Kt=`
attribute float rise;
varying vec3 pos,N,lamp;
varying float high,foot;
uniform bool daylight;
${St}
void main(){

pos=position;N=normal;high=min(rise,1.);foot=min(rise,2.-rise);

lamp=daylight?vec3(0.):localLamp(position,normalize(normal+vec3(0.,1.,0.)),vec3(0.,1.,0.),0.);
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Qt=`
uniform bool daylight;
varying vec3 pos,N,lamp;
varying float high,foot;
${qt}
${Ft}
void main(){
vec3 c=vec3(0.);
float cover=0.;
#ifdef SNOW
vec3 eye=cameraPosition-pos;
float range=length(eye),near=1.-smoothstep(12.,45.,range);


vec2 rolled=pos.xz+N.xz*(1.-high)*.45;
vec3 lump=snowDrift(rolled*2.6),clod=near>0.?snowDrift(rolled*9.):vec3(.5,0.,0.);
vec3 n=normalize(normalize(N)-vec3(lump.y,0.,lump.z)*.22-near*vec3(clod.y,0.,clod.z)*.13);
float seen=daylight?exposureAt(pos,normalize(N),1.):0.;
float sun=clamp(max(0.,dot(n,sunVector))/max(.35,sunVector.y),0.,1.25)*seen;
sunUsed=seen*.743;
sunHit=sunUsed*max(sqrt(max(0.,sunRay.y)/.743),max(0.,dot(n,sunVector))/.743);


float lit=daylight?0.:max(smoothstep(.01,.22,lamp.r),.5*smoothstep(55.,95.,range));
c=snowLit(mix(vec3(.20,.19,.18),vec3(.404,.29,.255),lit),pos,eye,sun,.8);

c*=daylight?.66+.34*n.y:.80+.20*n.y;


float reach=1.-high+.40*(lump.x-.5)+.16*(clod.x-.5)*near;
float grime=.55*smoothstep(.22,.80,reach)+.30*smoothstep(.78,1.05,reach);
c*=mix(vec3(1.),daylight?vec3(.56,.525,.49):vec3(.74,.70,.66),grime);
c+=(.7*c+.075)*lamp;

cover=smoothstep(.02,.42,foot+.12*(lump.x-.5));
#endif
gl_FragColor=vec4(airlight(cameraPosition-pos,c),cover);
}`,$t=t=>t.isMesh&&t.name===At;function te(t){const e=Ut(),s=e?1500:4200,n=e?95:190,l=s*T,r=new wt,c=new O(new Float32Array(l*3),3),u=new O(new Float32Array(l*3),3),i=new O(new Float32Array(l),1),v=new O(new Uint16Array(s*(T-1)*6),1);r.setAttribute("position",c),r.setAttribute("normal",u),r.setAttribute("rise",i),r.setIndex(v),r.setDrawRange(0,0);const z=new xt(r,new bt({uniforms:{daylight:_t,...Lt,...rt},vertexShader:Kt,fragmentShader:Qt,side:kt,transparent:!0}));z.name="Snow banks",z.frustumCulled=!1,z.visible=!1,t.add(z);const M=new WeakMap;let H=1/0,C=1/0,P;function*U(D,o){const h=[];t.traverse(x=>{$t(x)&&h.push(x)});const S=[];for(const{geometry:x,position:k}of h){const b=x.userData.strips??x,{x:W,y:_,z:X}=k;if(D<W-n||o<X-n||D>W+1216+n||o>X+1216+n)continue;let j=M.get(b);if(!j){const{position:F,lane:q}=b.attributes;j=yield*Et(F,b.index,q);for(const L of j)for(let A=0;A<L.length;A+=6)L[A]+=W,L[A+1]+=X,L[A+2]+=_;M.set(b,j)}for(const F of j)for(let q=0;q<F.length/6-1;q+=at){const L=6*Math.min(F.length/6-1,q+at/2),A=Math.hypot(F[L]-D,F[L+1]-o);A<n&&S.push([A,F,q])}yield}S.sort((x,k)=>x[0]-k[0]);const f=new Float32Array(c.array.length),$=new Float32Array(f.length),y=new Float32Array(i.array.length),m=[],g=new Float32Array(T*3),a=new Float32Array(T*3);let d=0,w=0;for(const[x,k,b]of S){const W=x<42?1:x<100?2:4,_=k.length/6,X=Math.min(_-1,b+at);if(d+Math.ceil((X-b)/W)+1>s)break;for(let j=b;;j=Math.min(X,j+W)){const F=d*T*3;st(k,j,f,F),st(k,Math.max(0,j-1),g,0),st(k,Math.min(_-1,j+1),a,0);for(let q=0;q<T;q++){const L=3*Math.max(0,q-1),A=3*Math.min(T-1,q+1),G=3*q,it=a[G]-g[G],lt=a[G+1]-g[G+1],ct=a[G+2]-g[G+2],ft=f[F+A]-f[F+L],dt=f[F+A+1]-f[F+L+1],ht=f[F+A+2]-f[F+L+2],pt=lt*ht-ct*dt,K=ct*ft-it*ht,mt=it*dt-lt*ft,Q=(Math.hypot(pt,K,mt)||1)*(K<0?-1:1);$[F+G]=pt/Q,$[F+G+1]=K/Q,$[F+G+2]=mt/Q,y[d*T+q]=q<4?Y[q][1]:2-Y[q][1]}if(j>b)for(let q=0;q<T-1;q++){const L=(d-1)*T+q,A=L+T;m.push(L,L+1,A,A,L+1,A+1)}if(d++,j===X)break}++w%12===0&&(yield)}c.array.set(f),u.array.set($),i.array.set(y),v.array.set(m);for(const x of[c,u,i,v])x.needsUpdate=!0;r.setDrawRange(0,m.length)}return{mesh:z,update(D,o){if(z.visible=o>.55&&D.y<260,!z.visible)return;!P&&Math.hypot(D.x-H,D.z-C)>n*.22&&({x:H,z:C}=D,P=U(H,C));const h=performance.now();for(;P&&performance.now()-h<2.5;)P.next().done&&(P=null)},refresh(){H=1/0},dispose(){z.removeFromParent(),z.material.dispose(),r.dispose()}}}const V=[...Pt.lanes.map(([t,e,s,n,l])=>[t,e,s,n,.7+l*.13]),[735,747,754,743,1.6],[828,748.6,863,746.9,1.9],[826,760.3,861,757.5,1.8],[780,741.8,822,730.3,1.3],[809.9,751.5,811,761.4,1.2],[847,729.2,872,741.3,1.2],[899,755.8,938,752,1.6],[896,745.4,938,752,1.4],[728,768,753,763.8,1.6]],R=t=>t.toFixed(2),E=[0,1].map(t=>[Math.min,Math.max].map(e=>e(...V.flatMap(s=>[s[t],s[t+2]])))),re={lampField:rt.lampField,lampCorner:rt.lampCorner},ie=`
uniform sampler2D lampField;
uniform vec2 lampCorner;
float snowHash(vec2 p){
vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
q+=dot(q,q.yzx+33.33);
return fract((q.x+q.y)*q.z);
}

vec3 snowDrift(vec2 p){
vec2 i=floor(p),f=p-i,u=f*f*(3.-2.*f),d=6.*f*(1.-f);
float a=snowHash(i),b=snowHash(i+vec2(1.,0.)),c=snowHash(i+vec2(0.,1.)),e=snowHash(i+1.);
return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+e)*u.x*u.y,d*(vec2(b-a,c-a)+(a-b-c+e)*u.yx));
}

float snowPatch(vec2 at){
float drift=.5+.25*sin(dot(at,vec2(.41,.23))+1.3*sin(at.y*.17))+.25*sin(dot(at,vec2(-.19,.37))+1.7*sin(at.x*.11));
return smoothstep(0.,.35,snowCover*1.35-drift);
}

float snowLamp(vec3 p){
vec2 uv=(p.xz-lampCorner)/384.;
if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return 0.;
vec4 s=textureLod(lampField,uv,0.);
if(s.a<.014)return 0.;
vec3 at=s.rgb/s.a;
vec3 l=vec3((at.x-.5)*36.,at.z*128.-10.-p.y,(at.y-.5)*36.);
if(l.y<.2)return 0.;
float fall=s.a*max(0.,normalize(l).y)*(1.-smoothstep(56.,94.,length(p.xz-cameraPosition.xz)));
return fall;
}


float snowGlint(vec3 p,vec3 eye){
float range=length(eye);
if(range>70.)return 0.;
float cell=.0034*exp2(floor(log2(max(range,1.5))));
vec2 q=p.xz/cell,id=floor(q);
float h=snowHash(id);
if(h<.972)return 0.;
float turn=fract(h*917.+dot(eye/range,vec3(13.,9.,11.)));
return smoothstep(.86,1.,turn)*(1.-smoothstep(.2,.5,length(q-id-.5)))*(1.-smoothstep(40.,70.,range));
}


vec3 snowTone(vec3 below,float sun){


if(daylight)return mix(vec3(.69,.785,.93),vec3(1.02,1.05,1.12),sun)*mix(vec3(1.),dot(skyLight,vec3(.3333))/skyLight,.55);


float glow=max(0.,dot(below,vec3(.55,.40,.05))-.075);
return vec3(.215,.230,.305)+vec3(.045,.024,.012)*weatherAir.x+glow/(.30+glow)*vec3(.40,.27,.085);
}
vec3 snowLit(vec3 c,vec3 p,vec3 eye,float sun,float clean){
vec3 s=snowTone(c,sun);
float glint=snowGlint(p,eye)*clean;
if(daylight)return s+glint*sun*vec3(.95,.90,.80);



float lamp=snowLamp(p);
lamp/=.85+lamp;
s=max(s,vec3(.215,.230,.305)+lamp*vec3(.78,.53,.17));


float most=max(s.r,max(s.g,s.b));
if(most>.62)s=mix(s,vec3(most),.22*smoothstep(.62,1.4,most))*((.62+.27*(1.-exp((.62-most)/.27)))/most);
return s+glint*(vec3(.16,.17,.22)+lamp*vec3(4.2,3.4,2.4));
}

vec3 snowOn(vec3 c,vec3 n,vec3 eye){
vec3 p=cameraPosition-eye;
float near=1.-smoothstep(30.,90.,length(eye));
vec3 lump=near>0.?snowDrift(p.xz*2.1+p.y):vec3(.5,0.,0.);
float lie=smoothstep(.40,.72,n.y+near*.30*(lump.x-.5));
if(lie<=0.)return c;
float sun=clamp(sunHit/max(.05,sunVector.y),0.,1.);

float used=sun*.743;
sunHit=mix(sunHit,used*sqrt(max(0.,sunRay.y)/.743),lie);
sunUsed=mix(sunUsed,used,lie);
vec3 s=snowLit(c,p,eye,sun,1.);
s*=1.+near*.16*dot(lump.yz,sunVector.xz);
return mix(c,s,lie*snowPatch(p.xz)*.96);
}

vec3 snowCap(vec3 c,vec3 eye){
vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
return snowOn(c,n*sign(dot(n,eye)),eye);
}



vec3 snowSteps(vec2 way,float busy,float pixel){
vec3 sum=vec3(0.);
float sharp=1.-smoothstep(.03,.11,pixel);
if(sharp<=0.)return sum;
for(int k=0;k<3;k++){
float turn=float(k)*.23-.19,co=cos(turn),si=sin(turn);
vec2 q=mat2(co,si,-si,co)*way+float(k)*3.7;
float column=floor(q.x/.56),part=floor(q.y/14.4);
float h=snowHash(vec2(column+40.*float(k),part));
if(h>busy)continue;
h=fract(h*173.);
float size=.74+.38*fract(h*13.),heading=fract(h*57.)<.5?1.:-1.;
float x=q.x-(column+.5)*.56-.12*(fract(h*31.)-.5)-.05*sin(q.y*.9+h*40.);
float y=q.y*heading/.72+fract(h*71.),n=floor(y),side=2.*mod(n,2.)-1.;
float j=snowHash(vec2(n,column+7.*float(k)));
vec2 d=vec2(x*heading-side*.085-.035*(j-.5),(y-n-.5)*.72+.11*(fract(j*7.)-.5));
d.x-=side*.17*d.y;
d/=size;
vec2 sole=(d-vec2(0.,.05))/vec2(.050,.100),heel=(d+vec2(0.,.105))/vec2(.037,.047);
float a=dot(sole,sole),b=dot(heel,heel),soft=.28+pixel*10.;
float fresh=.25+.75*fract(j*19.);
sum.x=max(sum.x,fresh*(1.-smoothstep(1.-soft,1.+soft,min(a,1.1*b))));
vec2 wall=a<b?sole*(smoothstep(.35,.9,a)-smoothstep(.95,1.5,a)):heel*(smoothstep(.35,.9,b)-smoothstep(.95,1.5,b));
sum.yz-=fresh*heading*(wall*mat2(co,si,-si,co));
}
return sum*sharp;
}


vec3 snowGround(vec3 c,vec3 p,vec3 eye,float deep,float worn,float dirt,vec2 slope,float foot,vec2 way,vec2 dir){
float range=length(eye),near=1.-smoothstep(18.,55.,range),mid=1.-smoothstep(140.,460.,range);

vec3 wide=mid>0.?snowDrift(mat2(.82,.57,-.57,.82)*p.xz*vec2(.085,.21)):vec3(.5,0.,0.);
vec3 fine=near>0.?snowDrift(p.xz*3.1):vec3(.5,0.,0.);
slope+=mid*.13*(wide.yz*mat2(.82,.57,-.57,.82))*deep+near*(foot>0.?.10+.24*worn:.10*deep)*fine.yz;
float dent=0.;
if(foot>.01&&range<60.){
vec3 steps=snowSteps(way,foot,length(fwidth(way)));
slope+=.95*(steps.y*vec2(dir.y,-dir.x)+steps.z*dir);
dent=steps.x;
}
vec3 s=snowLit(c,p,eye,1.,deep*(1.-dirt)*(1.-dent));
vec2 key=daylight?sunVector.xz:vec2(.5,.3);
s*=clamp(1.+dot(slope,key)*(daylight?.2+.7*min(1.,sunLight.r):.85),.55,1.22);
s*=1.-dent*vec3(.23,.20,.15);

s*=mix(vec3(1.),vec3(.60,.575,.55),clamp(dirt+.10*(1.-wide.x)*worn,0.,1.));
if(near>0.&&worn>.1){
vec2 q=p.xz*61.,id=floor(q);
float h=snowHash(id);
s*=1.-.24*near*near*worn*step(.94,h)*(1.-smoothstep(.10,.30+.2*fract(h*77.),length(q-id-.5-.3*fract(h*vec2(531.,877.))+.15)));
}
return mix(c,s,clamp(1.-(1.-deep)*(1.-.92*worn),0.,1.));
}
const vec4 snowWays[${V.length}]=vec4[](${V.map(t=>`vec4(${t.slice(0,4).map(R)})`)});
const float snowWidths[${V.length}]=float[](${V.map(t=>R(t[4]))});


vec3 snowPlain(vec3 c,vec3 p,vec3 eye,float park,vec2 tilt,float water,float cleared,float pools){

float dry=(1.-smoothstep(.0,.22,water))*smoothstep(.12,.45,p.y);
if(dry<=0.)return c;
vec2 at=p.xz;


vec3 bend=snowDrift(at/27.+5.);
float ragged=snowDrift(at*.8).x-.5;
float d=abs(bend.x-.5)*27./max(.35,length(bend.yz))+.5*ragged;
float trodden=(1.-smoothstep(.55,1.35,d))*mix(.95,.8,park);
float a=floor(atan(bend.y,-bend.z)*5.0930+.5)/5.0930;
vec2 dir=vec2(cos(a),sin(a));
if(all(greaterThan(at,vec2(${R(E[0][0]-6)},${R(E[1][0]-6)})))&&all(lessThan(at,vec2(${R(E[0][1]+6)},${R(E[1][1]+6)})))){
trodden=0.;
float best=1e3;
for(int i=0;i<${V.length};i++){
vec2 o=snowWays[i].xy,l=snowWays[i].zw-o;
float gap=length(at-o-l*clamp(dot(at-o,l)/dot(l,l),0.,1.))/snowWidths[i];
if(gap<best){best=gap;dir=normalize(l);}
}
trodden=1.-smoothstep(.70,1.35,best+.45*ragged);
}

vec2 hall=mat2(.9985,.054,-.054,.9985)*(at-vec2(140.5,395.5));
float plaza=1.-smoothstep(0.,7.,max(abs(hall.x+16.)-80.,abs(hall.y-6.)-14.)+4.*ragged);
if(plaza>0.){trodden=max(trodden,.80*plaza);dir=vec2(.9985,-.054);}
vec2 way=vec2(dot(at,vec2(dir.y,-dir.x)),dot(at,dir));
vec3 s=snowGround(c,p,eye,mix(.97,.10,trodden),.96*trodden,.13*trodden,tilt*(park>.3?1.4:.8),.04+.80*trodden,way,dir);

if(!daylight)s+=max(vec3(0.),pools*vec3(.52,.355,.12)-max(vec3(0.),s-vec3(.215,.230,.305)));
return mix(c,s,snowPatch(at*.6)*dry*mix(1.,.16,cleared));
}

vec3 snowStreet(vec3 c,float kind,vec2 st,float halfWidth,vec3 p,vec3 eye,float patches,float wear){
float x=abs(st.x),edge=halfWidth-x,range=length(eye);
float near=1.-smoothstep(16.,60.,range),far=smoothstep(120.,420.,range);
float cover=snowPatch(p.xz*.6);

vec2 u=dFdx(p.xz),v=dFdy(p.xz);
vec2 dir=normalize((dFdx(st.y)*vec2(v.y,-v.x)+dFdy(st.y)*vec2(-u.y,u.x))*sign(u.x*v.y-u.y*v.x)+1e-7);
float foot=0.;
float deep,worn,dirt;
vec2 slope=vec2(0.);
if(kind==${p.road}.||kind==${p.junction}.){


float quiet=1.-smoothstep(3.2,5.4,halfWidth);
float wander=.12*sin(st.y*.13)+.04*sin(st.y*.41+x);


vec3 drag=far<1.?snowDrift(vec2(st.x*1.7,st.y*.11)+7.):vec3(.5,0.,0.);
vec3 fray=near>0.?snowDrift(vec2(st.x*7.,st.y*.8)):vec3(.5,0.,0.);
float strand=(drag.x-.5)*(1.-far),torn=(fray.x-.5)*near;

float wide=halfWidth/max(1.,floor(halfWidth/3.3+.4)),across=halfWidth<2.7?st.x+wander:mod(x,wide)-wide*.5+wander;
float lane=abs(across),off=lane-.78,t=abs(off)+.09*strand+.10*torn;
float track=1.-smoothstep(.15,.34,t);
float ridge=smoothstep(.22,.36,t)*(1.-smoothstep(.40,.74,t));

float gutter=kind==${p.road}.?1.-smoothstep(.35,1.15,edge+.5*strand+.35*torn):0.;
float crust=clamp(mix(.40,.86,quiet)+.55*strand+.25*torn,0.,1.);
worn=crust*(1.-track*mix(.92,.55,quiet));
worn=max(worn,(.66+.5*torn)*ridge);

worn=max(worn,.90*gutter);
deep=.35*gutter;
dirt=mix(.70,.42,quiet)-.16*gutter-.12*ridge+.12*track-.3*strand;

float rib=sin(st.y*52.+sign(lane-.78)*abs(fract((lane-.6)*9.)-.5)*9.);
worn*=1.+.30*near*track*rib;
c*=mix(1.,.70,track*cover);

float rim=smoothstep(.10,.24,t)*(1.-smoothstep(.30,.50,t))*sign(off)*sign(across)*(halfWidth<2.7?1.:sign(st.x));
slope=near*vec2(dir.y,-dir.x)*(-.55*rim-.10*fray.y*(.4+gutter));
worn*=mix(1.,.72,far);
}else if(kind==${p.pavement}.){
float in_=x-halfWidth;
float path=smoothstep(.35,.85,in_)*(1.-smoothstep(1.35,1.9,in_));
foot=.06+.80*path;
deep=.96*(1.-path)+.25*wear;
worn=1.02*path;
dirt=.20*path+.05+.10*wear*path;
}else if(kind==${p.tram}.||kind==${p.exposedTram}.){
float rail=1.-smoothstep(.06,.13,abs(x-${tt.tram.gauge/2}+.015));
deep=0.;
worn=(kind==${p.tram}.?.70+.6*patches:.34)*(1.-rail);
dirt=.52;
}else if(kind==${p.garden}.){

float path=halfWidth<.6?0.:1.-smoothstep(.30,.62,x+.2*wear);
foot=.7*path;
deep=.95*(1.-path)+.2*wear*path;
worn=.9*path;
dirt=.14*path;
}else if(kind==${p.railway}.||kind==${p.terminal}.){
float rail=1.-smoothstep(.045,.09,abs(x-${tt.railway.gauge/2}));
float tie=abs(fract(st.y/.62)-.5);
deep=.90*(1.-rail);
worn=0.;
dirt=.10+.25*(1.-smoothstep(.0,.5,abs(x-${tt.railway.gauge/2})));
slope=.35*near*vec2(smoothstep(.12,.2,tie)-smoothstep(.2,.3,tie));
}else{
deep=0.;worn=.34+.5*wear;dirt=.6;
}
return snowGround(c,p,eye,deep*cover,worn*cover,dirt,slope,foot,st,dir);
}


vec3 snowLedge(vec3 c,float on,float bright,vec3 p){
return mix(c,snowLit(c*.45,p,cameraPosition-p,bright,.6),clamp(on,0.,1.)*smoothstep(.15,.6,snowCover));
}
`;let J,nt,yt=0,gt=0;function le(t,e,s,n){if(!s&&!J)return;J??(J=te(t));const l=performance.now();if(l-gt>1500){gt=l;let r=0;t.traverse(c=>{$t(c)&&r++}),r!==yt&&J.refresh(),yt=r}J.update(e,s),nt??(nt=n?Vt(t):!1),nt&&nt((1-ut.dayMix.value)*ut.skyParams.value[3])}export{le as furnish,ie as snowLibrary,V as snowRoutes,re as snowUniforms};
