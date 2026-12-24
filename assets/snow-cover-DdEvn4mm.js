import{m as qe,v as $e,f as Fe,e as Le,k as Se,j as ue,x as Ae}from"./kauppatori-BCimmEFt.js";import{aa as we,an as Pe,ac as xe,a8 as be,z as Q,Z as De,aT as je,D as ke,az as Te,ab as B}from"./core-C_w0crWR.js";import{s as ne,i as We,b as He}from"./three-HoNuNNXC.js";import{s as y,j as Ce,n as Ue,b as ee}from"./surface-DOSZVC3J.js";import"/hsl-3d/assets/data-51dd6ba9511be68c851ffe4d.js";const te=120,Xe=3,_e=`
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
}`,Ge=`
uniform float waveTime,strength;
varying vec3 at;
varying vec3 ray;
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
float clear=smoothstep(.02,.14,ray.y);
float dim=1.-.27*at.z;
gl_FragColor=vec4(color*rays*bands*fall*ends*clear*dim*strength,0.);
}`;function Ie(e){const t=[],s=[];for(let u=0;u<Xe;u++)for(let v=0;v<=te;v++){const b=2*v/te-1,F=t.length/3;t.push(b,0,u,b,1,u),v<te&&s.push(F,F+1,F+2,F+2,F+1,F+3)}const n=new we;n.setAttribute("position",new Pe(t,3)),n.setIndex(s);const l={value:0},r=new xe(n,new be({uniforms:{waveTime:qe,strength:l},vertexShader:_e,fragmentShader:Ge,transparent:!0,depthWrite:!1,side:ke,forceSinglePass:!0,blending:je,blendSrc:Q,blendDst:Q,blendSrcAlpha:De,blendDstAlpha:Q}));r.name="Aurora",r.renderOrder=-12,r.frustumCulled=!1,r.layers.enable(1),e.add(r);const c=new Te(new Uint8Array([40,90,230,255]),1,1);c.needsUpdate=!0;const{cloudDome:p}=$e;let i;return u=>{l.value=u,r.visible=u>.01;const v=ne.skyParams.value[0]===0;v&&p.value!==c?(i=p.value,p.value=c):!v&&p.value===c&&(p.value=i)}}const R=8,V=.8,oe=16,re=[[-.4,0],[-.31,.36],[-.17,.76],[.04,1],[.27,.93],[.49,.68],[.7,.38],[.9,.14],[1.1,0]],W=re.length,O=(e,t)=>{const s=Math.sin(e*12.9898+t*78.233)*43758.5453;return s-Math.floor(s)};function I(e,t){const s=Math.floor(e),n=Math.floor(t),l=e-s,r=t-n,c=l*l*(3-2*l),p=r*r*(3-2*r);return(O(s,n)*(1-c)+O(s+1,n)*c)*(1-p)+(O(s,n+1)*(1-c)+O(s+1,n+1)*c)*p}const ze=(e,t,s)=>{const n=Math.min(1,Math.max(0,(s-e)/(t-e)));return n*n*(3-2*n)};function Re(e,t){return ze(.2,.56,I(e/9+40,t/9))*(.11+.21*I(e/5.3,t/5.3)+.12*I(e*.6,t*.6))}const Me=new Set([y.zebra,y.tactile]),Ze=new Set([y.road,y.junction,y.tram,y.exposedTram,y.railway,y.terminal,y.line,y.hatch,y.border,y.speed30,...Me]),ve=4;function*Ne(e,t,s){const n=new Map,l=[],r=(o,d)=>{const L=[e.getX(o[0]),e.getZ(o[0]),e.getX(o[1]),e.getZ(o[1]),e.getX(o[2]),e.getZ(o[2]),Me.has(d),d===y.road],[f,q,g,m,w,a]=L;for(let h=Math.floor(Math.min(f,g,w)/R);h<=Math.max(f,g,w)/R;h++)for(let k=Math.floor(Math.min(q,m,a)/R);k<=Math.max(q,m,a)/R;k++){const x=h*4096+k,z=n.get(x);z?z.push(L):n.set(x,[L])}},c=(o,d,L,f,q)=>{const g=Math.hypot(d[0]-o[0],d[1]-o[1]);if(g<.02)return;const m=(L-o[0])*(d[1]-o[1])-(f-o[1])*(d[0]-o[0])>0;l.push(m?{a:d,b:o,kind:q,length:g}:{a:o,b:d,kind:q,length:g})},p=o=>[e.getX(o),e.getZ(o),e.getY(o)];for(let o=0;o<t.count;o+=3){o%600===0&&(yield);const d=[t.getX(o),t.getX(o+1),t.getX(o+2)],L=s.getZ(d[0]),f=Ce(L),q=Ue(L);if(Ze.has(f)&&r(d,f),f===y.kerb){const g=[],m=[];for(let w=0;w<3;w++){const a=d[w],h=d[(w+1)%3],k=s.getX(a)-ve,x=s.getX(h)-ve;if(k<0&&m.push(a),k<0==x<0)continue;const z=p(a),M=p(h),T=k/(k-x);g.push(z.map((U,H)=>U+(M[H]-U)*T))}g.length===2&&c(...g,e.getX(m[0]),e.getZ(m[0]),f);continue}if(!(f!==y.road&&f!==y.junction||q<3))for(let g=0;g<3;g++){const m=d[g],w=d[(g+1)%3],a=d[(g+2)%3],h=s.getX(m),k=s.getX(w);Math.abs(q-Math.abs(h))>.02||Math.abs(q-Math.abs(k))>.02||h*k<0||c(p(m),p(w),e.getX(a),e.getZ(a),f)}}yield;const i=(o,d,L)=>{const f=n.get(Math.floor(o/R)*4096+Math.floor(d/R));if(f)for(const q of f){if(L&&!q[L])continue;const[g,m,w,a,h,k]=q,x=(w-g)*(d-m)-(a-m)*(o-g),z=(h-w)*(d-a)-(k-a)*(o-w),M=(g-h)*(d-k)-(m-k)*(o-h);if(x>=0&&z>=0&&M>=0||x<=0&&z<=0&&M<=0)return!0}return!1},u=6,v=7,b=yield*Ve(l),F=new Set,C=(o,d)=>Math.round(o)*4096+Math.round(d),j=[];let _=0;for(const{points:o,kind:d,closed:L}of b.sort((f,q)=>(f.kind===y.kerb)-(q.kind===y.kerb))){const f=Be(o);if(f.length*V<7)continue;const q=([a,h,,k,x])=>{const z=(M,T)=>i(a+k*M,h+x*M,T);if(z(.55)||z(1.4)||z(2.2))return!1;for(const M of[0,.9,1.7,-.9,-1.7])if(z(M,u))return!1;if(d===y.junction&&z(-.3,v))return!1;if(d!==y.kerb)return!0;for(let M=-1;M<=1;M++)for(let T=-1;T<=1;T++)if(F.has(C(a+M,h+T)))return!1;return!0},g=[];for(const a of f)g.push(q(a)),++_%40===0&&(yield);d!==y.kerb&&f.forEach(([a,h],k)=>{g[k]&&F.add(C(a,h))});const m=g.map((a,h)=>a?L?1/0:Math.min(h,f.length-1-h)*V:0);for(let a=1;a<m.length;a++)m[a]=Math.min(m[a],m[a-1]+V);for(let a=m.length-2;a>=0;a--)m[a]=Math.min(m[a],m[a+1]+V);let w=null;for(const[a,h]of f.entries()){const k=m[a]>0?Re(h[0],h[1])*ze(.3,4.2,m[a]):0;h.push(k>.012?k:0),h[5]&&!w&&j.push(w=a?[f[a-1]]:[]),w==null||w.push(h),h[5]||(w=null),a%200===199&&(yield)}}const D=[];for(const o of j)o.length<4||(D.push(Float32Array.from(o.flat())),D.length%20===0&&(yield));return D}function*Ve(e){const t=new Map,s=new Set,n=[],l=([i,u])=>Math.round(i*25)*131072+Math.round(u*25);for(const[i,u]of e.entries())t.has(l(u.a))||t.set(l(u.a),u),i%1e3===0&&(yield);let r=0;for(const i of t.values())l(i.a)!==l(i.b)&&s.add(l(i.b)),++r%1e3===0&&(yield);const c=new Set,p=i=>{const{kind:u,a:v}=i,b=[v];for(;i&&!c.has(i)&&i.kind===u;)c.add(i),b.push(i.b),i=t.get(l(i.b));b.length>1&&n.push({points:b,kind:u,closed:c.has(i)&&l(b[0])===l(b.at(-1))})};for(const[i,u]of t)s.has(i)||p(u),++r%1e3===0&&(yield);for(const i of t.values())c.has(i)||p(i),++r%1e3===0&&(yield);return n}function Be(e){const t=[];let s=0;for(let n=1;n<e.length;n++){const[l,r,c]=e[n-1],[p,i,u]=e[n],v=Math.hypot(p-l,i-r);for(;s<=v&&v;s+=V){const b=s/v;t.push([l+(p-l)*b,r+(i-r)*b,c+(u-c)*b])}s-=v}return t.forEach((n,l)=>{const r=t[Math.max(0,l-2)],c=t[Math.min(t.length-1,l+2)],p=Math.hypot(c[0]-r[0],c[1]-r[1])||1;n.push((c[1]-r[1])/p,(r[0]-c[0])/p)}),t}function ae(e,t,s,n){const l=e[t*6],r=e[t*6+1],c=e[t*6+2],p=e[t*6+3],i=e[t*6+4],u=e[t*6+5],v=(.62+1.15*u)*(.82+.36*I(l*.45+9,r*.45));for(let b=0;b<W;b++){const[F,C]=re[b],j=l+p*F*v,_=r+i*F*v,D=.66+.44*I(j*1.35,_*1.35)+.28*I(j*3.1+7,_*3.1),o=C?0:.16*(I(j*1.7,_*1.7+5)-.5);s[n+b*3]=j+p*o,s[n+b*3+1]=c+u*C*D-(C?0:.03),s[n+b*3+2]=_+i*o}}const Oe=`
attribute float rise;
varying vec3 pos,N;
varying float high;
void main(){
pos=position;N=normal;high=rise;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Ee=`
uniform bool daylight;
varying vec3 pos,N;
varying float high;
${Fe}
${Le}
void main(){
vec3 c=vec3(0.);
#ifdef SNOW
vec3 eye=cameraPosition-pos;
float range=length(eye),near=1.-smoothstep(12.,45.,range);

vec3 lump=snowDrift(pos.xz*2.6+pos.y*3.),clod=near>0.?snowDrift(pos.xz*9.+pos.y*11.):vec3(.5,0.,0.);
vec3 n=normalize(normalize(N)-vec3(lump.y,0.,lump.z)*.22-near*vec3(clod.y,0.,clod.z)*.13);
float seen=daylight?exposureAt(pos,normalize(N),1.):0.;
float sun=clamp(max(0.,dot(n,sunVector))/max(.35,sunVector.y),0.,1.25)*seen;
sunUsed=seen*.743;
sunHit=sunUsed*max(sqrt(max(0.,sunRay.y)/.743),max(0.,dot(n,sunVector))/.743);
c=snowLit(vec3(.20,.19,.18),pos,eye,sun,.8);

c*=.66+.34*n.y;


float reach=1.-high+.55*(lump.x-.5)+.40*(clod.x-.5)*near;
float grime=.55*smoothstep(.22,.80,reach)+.30*smoothstep(.78,1.05,reach);
c*=mix(vec3(1.),vec3(.56,.525,.49),grime);
#endif
gl_FragColor=vec4(airlight(cameraPosition-pos,c),1.);
}`;function Ye(e){const t=We(),s=t?1500:4200,n=t?95:190,l=s*W,r=new we,c=new B(new Float32Array(l*3),3),p=new B(new Float32Array(l*3),3),i=new B(new Float32Array(l),1),u=new B(new Uint16Array(s*(W-1)*6),1);r.setAttribute("position",c),r.setAttribute("normal",p),r.setAttribute("rise",i),r.setIndex(u),r.setDrawRange(0,0);const v=new xe(r,new be({uniforms:{daylight:He,...Se},vertexShader:Oe,fragmentShader:Ee,side:ke}));v.name="Snow banks",v.frustumCulled=!1,v.visible=!1,e.add(v);const b=new WeakMap;let F=1/0,C=1/0,j;function*_(D,o){const d=[];e.traverse(x=>{x.isMesh&&x.geometry.attributes.lane&&d.push(x)});const L=[];for(const{geometry:x,position:z}of d){const{x:M,y:T,z:U}=z;if(D<M-n||o<U-n||D>M+1216+n||o>U+1216+n)continue;let H=b.get(x);if(!H){const{position:P,lane:S}=x.attributes;H=yield*Ne(P,x.index,S);for(const $ of H)for(let A=0;A<$.length;A+=6)$[A]+=M,$[A+1]+=U,$[A+2]+=T;b.set(x,H)}for(const P of H)for(let S=0;S<P.length/6-1;S+=oe){const $=6*Math.min(P.length/6-1,S+oe/2),A=Math.hypot(P[$]-D,P[$+1]-o);A<n&&L.push([A,P,S])}yield}L.sort((x,z)=>x[0]-z[0]);const f=new Float32Array(c.array.length),q=new Float32Array(f.length),g=new Float32Array(i.array.length),m=[],w=new Float32Array(W*3),a=new Float32Array(W*3);let h=0,k=0;for(const[x,z,M]of L){const T=x<42?1:x<100?2:4,U=z.length/6,H=Math.min(U-1,M+oe);if(h+Math.ceil((H-M)/T)+1>s)break;for(let P=M;;P=Math.min(H,P+T)){const S=h*W*3;ae(z,P,f,S),ae(z,Math.max(0,P-1),w,0),ae(z,Math.min(U-1,P+1),a,0);for(let $=0;$<W;$++){const A=3*Math.max(0,$-1),G=3*Math.min(W-1,$+1),X=3*$,ie=a[X]-w[X],le=a[X+1]-w[X+1],ce=a[X+2]-w[X+2],fe=f[S+G]-f[S+A],he=f[S+G+1]-f[S+A+1],de=f[S+G+2]-f[S+A+2],pe=le*de-ce*he,J=ce*fe-ie*de,me=ie*he-le*fe,K=(Math.hypot(pe,J,me)||1)*(J<0?-1:1);q[S+X]=pe/K,q[S+X+1]=J/K,q[S+X+2]=me/K,g[h*W+$]=$<4?re[$][1]:1}if(P>M)for(let $=0;$<W-1;$++){const A=(h-1)*W+$,G=A+W;m.push(A,A+1,G,G,A+1,G+1)}if(h++,P===H)break}++k%12===0&&(yield)}c.array.set(f),p.array.set(q),i.array.set(g),u.array.set(m);for(const x of[c,p,i,u])x.needsUpdate=!0;r.setDrawRange(0,m.length)}return{mesh:v,update(D,o){if(v.visible=o>.55&&D.y<260,!v.visible)return;!j&&Math.hypot(D.x-F,D.z-C)>n*.22&&({x:F,z:C}=D,j=_(F,C));const d=performance.now();for(;j&&performance.now()-d<2.5;)j.next().done&&(j=null)},refresh(){F=1/0},dispose(){v.removeFromParent(),v.material.dispose(),r.dispose()}}}const N=[...Ae.lanes.map(([e,t,s,n,l])=>[e,t,s,n,.7+l*.13]),[735,747,754,743,1.6],[828,748.6,863,746.9,1.9],[826,760.3,861,757.5,1.8],[780,741.8,822,730.3,1.3],[809.9,751.5,811,761.4,1.2],[847,729.2,872,741.3,1.2],[899,755.8,938,752,1.6],[896,745.4,938,752,1.4],[728,768,753,763.8,1.6]],Z=e=>e.toFixed(2),E=[0,1].map(e=>[Math.min,Math.max].map(t=>t(...N.flatMap(s=>[s[e],s[e+2]])))),ot={snowLamps:ue.lampField,snowLampCorner:ue.lampCorner},at=`
uniform sampler2D snowLamps;
uniform vec2 snowLampCorner;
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
vec2 uv=(p.xz-snowLampCorner)/384.;
if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return 0.;
vec4 s=textureLod(snowLamps,uv,0.);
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
return vec3(.340,.355,.445)+vec3(.060,.032,.016)*weatherAir.x+glow/(.30+glow)*vec3(.58,.375,.09);
}
vec3 snowLit(vec3 c,vec3 p,vec3 eye,float sun,float clean){
vec3 s=snowTone(c,sun);
float glint=snowGlint(p,eye)*clean;
if(daylight)return s+glint*sun*vec3(.95,.90,.80);


float lamp=snowLamp(p);
lamp/=.85+lamp;
return s+lamp*vec3(1.15,.76,.20)+glint*(vec3(.16,.17,.22)+lamp*vec3(4.2,3.4,2.4));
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
slope+=mid*.13*(wide.yz*mat2(.82,.57,-.57,.82))*deep+near*(.10+.24*worn)*fine.yz;
float dent=0.;
if(foot>.01&&range<60.){
vec3 steps=snowSteps(way,foot,length(fwidth(way)));
slope+=.95*(steps.y*vec2(dir.y,-dir.x)+steps.z*dir);
dent=steps.x;
}
vec3 s=snowLit(c,p,eye,1.,deep*(1.-dirt)*(1.-dent));
vec2 key=daylight?sunVector.xz:vec2(.5,.3);
s*=clamp(1.+dot(slope,key)*(daylight?.2+.7*min(1.,sunLight.r):.4),.55,1.22);
s*=1.-dent*vec3(.23,.20,.15);

s*=mix(vec3(1.),vec3(.60,.575,.55),clamp(dirt+.10*(1.-wide.x)*worn,0.,1.));
if(near>0.&&worn>.1){
vec2 q=p.xz*61.,id=floor(q);
float h=snowHash(id);
s*=1.-.24*near*near*worn*step(.94,h)*(1.-smoothstep(.10,.30+.2*fract(h*77.),length(q-id-.5-.3*fract(h*vec2(531.,877.))+.15)));
}
return mix(c,s,clamp(1.-(1.-deep)*(1.-.92*worn),0.,1.));
}
const vec4 snowWays[${N.length}]=vec4[](${N.map(e=>`vec4(${e.slice(0,4).map(Z)})`)});
const float snowWidths[${N.length}]=float[](${N.map(e=>Z(e[4]))});

vec3 snowPlain(vec3 c,vec3 p,vec3 eye,float park,vec2 tilt,float water,float cleared){

float dry=(1.-smoothstep(.0,.22,water))*smoothstep(.12,.45,p.y);
if(dry<=0.)return c;
vec2 at=p.xz;


vec3 bend=snowDrift(at/27.+5.);
float ragged=snowDrift(at*.8).x-.5;
float d=abs(bend.x-.5)*27./max(.35,length(bend.yz))+.5*ragged;
float trodden=(1.-smoothstep(.55,1.35,d))*mix(.95,.8,park);
float a=floor(atan(bend.y,-bend.z)*5.0930+.5)/5.0930;
vec2 dir=vec2(cos(a),sin(a));
if(all(greaterThan(at,vec2(${Z(E[0][0]-6)},${Z(E[1][0]-6)})))&&all(lessThan(at,vec2(${Z(E[0][1]+6)},${Z(E[1][1]+6)})))){
trodden=0.;
float best=1e3;
for(int i=0;i<${N.length};i++){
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
if(kind==${y.road}.){


float quiet=1.-smoothstep(3.2,5.4,halfWidth);
float wander=.13*sin(st.y*.21)+.08*sin(st.y*.57+x);
float lane=abs(x-halfWidth*.5+wander);
float track=1.-smoothstep(.13,.46,abs(lane-.78)+wear*.14);
float ridge=smoothstep(.30,.46,abs(lane-.78))*(1.-smoothstep(.46,.80,abs(lane-.78)));
float gutter=1.-smoothstep(.25,1.25,edge+wear*.6);
float crust=clamp(mix(.44,.80,quiet)+.9*patches+.5*wear,0.,1.);
worn=max(crust*(1.-track*mix(1.,.62,quiet)),.86*gutter);
worn=max(worn,.62*ridge*(.6+wear));
deep=.55*gutter;
dirt=mix(.74,.46,quiet)-.30*gutter+.3*wear+.12*track;

float rib=sin(st.y*52.+sign(lane-.78)*abs(fract((lane-.6)*9.)-.5)*9.);
worn*=1.+.30*near*track*rib;
c*=mix(1.,.70,track*cover);
slope=vec2(0.);
worn*=mix(1.,.72,far);
}else if(kind==${y.pavement}.){
float in_=x-halfWidth;
float path=smoothstep(.35,.85,in_)*(1.-smoothstep(1.35,1.9,in_));
foot=.06+.80*path;
deep=.96*(1.-path)+.25*wear;
worn=1.02*path;
dirt=.20*path+.05+.10*wear*path;
}else if(kind==${y.tram}.||kind==${y.exposedTram}.){
float rail=1.-smoothstep(.06,.13,abs(x-${ee.tram.gauge/2}+.015));
deep=0.;
worn=(kind==${y.tram}.?.70+.6*patches:.34)*(1.-rail);
dirt=.52;
}else if(kind==${y.garden}.){

float path=halfWidth<.6?0.:1.-smoothstep(.30,.62,x+.2*wear);
foot=.7*path;
deep=.95*(1.-path)+.2*wear*path;
worn=.9*path;
dirt=.14*path;
}else if(kind==${y.railway}.||kind==${y.terminal}.){
float rail=1.-smoothstep(.045,.09,abs(x-${ee.railway.gauge/2}));
float tie=abs(fract(st.y/.62)-.5);
deep=.90*(1.-rail);
worn=0.;
dirt=.10+.25*(1.-smoothstep(.0,.5,abs(x-${ee.railway.gauge/2})));
slope=.35*near*vec2(smoothstep(.12,.2,tie)-smoothstep(.2,.3,tie));
}else{
deep=0.;worn=.34+.5*wear;dirt=.6;
}
return snowGround(c,p,eye,deep*cover,worn*cover,dirt,slope,foot,st,dir);
}


vec3 snowLedge(vec3 c,float on,float bright,vec3 p){
return mix(c,snowLit(c*.45,p,cameraPosition-p,bright,.6),clamp(on,0.,1.)*smoothstep(.15,.6,snowCover));
}
`;let Y,se,ye=0,ge=0;function st(e,t,s,n){if(!s&&!Y)return;Y??(Y=Ye(e));const l=performance.now();if(l-ge>1500){ge=l;let r=0;e.traverse(c=>{var p;(p=c.geometry)!=null&&p.attributes.lane&&r++}),r!==ye&&Y.refresh(),ye=r}Y.update(t,s),se??(se=n?Ie(e):!1),se&&se((1-ne.dayMix.value)*ne.skyParams.value[3])}export{st as furnish,at as snowLibrary,N as snowRoutes,ot as snowUniforms};
