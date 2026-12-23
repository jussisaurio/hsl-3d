import{d as Pe,h as De,s as Se,b as Te,c as He,l as ue,j as We}from"./kauppatori-DDvOEGzN.js";import{aa as we,an as Ce,ac as xe,a8 as be,z as re,Z as Ue,aT as je,D as ze,az as Xe,ab as O}from"./core-bq6CZGIr.js";import{s as de,e as _e,d as Ge}from"./three-kBG8eKvs.js";import{s as M,h as ve,i as Ze,b as ie}from"./street-strips-DtaqybPs.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";const le=120,Ie=3,Ne=`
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
}`,Re=`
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
}`;function Ve(e){const i=[],o=[];for(let a=0;a<Ie;a++)for(let t=0;t<=le;t++){const p=2*t/le-1,s=i.length/3;i.push(p,0,a,p,1,a),t<le&&o.push(s,s+1,s+2,s+2,s+1,s+3)}const l=new we;l.setAttribute("position",new Ce(i,3)),l.setIndex(o);const h={value:0},r=new xe(l,new be({uniforms:{waveTime:Pe,strength:h},vertexShader:Ne,fragmentShader:Re,transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0,blending:je,blendSrc:re,blendDst:re,blendSrcAlpha:Ue,blendDstAlpha:re}));r.name="Aurora",r.renderOrder=100.2,r.frustumCulled=!1,r.layers.enable(1),e.add(r);const m=new Xe(new Uint8Array([40,90,230,255]),1,1);m.needsUpdate=!0;const{cloudDome:c}=De;let D;return a=>{h.value=a,r.visible=a>.01;const t=de.skyParams.value[0]===0;t&&c.value!==m?(D=c.value,c.value=m):!t&&c.value===m&&(c.value=D)}}const I=8,Be=1.1,J=[[-.52,0],[-.24,.55],[.02,.94],[.32,1],[.62,.62],[.98,0]],W=J.length,B=(e,i)=>{const o=Math.sin(e*12.9898+i*78.233)*43758.5453;return o-Math.floor(o)};function ce(e,i){const o=Math.floor(e),l=Math.floor(i),h=e-o,r=i-l,m=h*h*(3-2*h),c=r*r*(3-2*r);return(B(o,l)*(1-m)+B(o+1,l)*m)*(1-c)+(B(o,l+1)*(1-m)+B(o+1,l+1)*m)*c}function Oe(e,i){return Math.min(1,Math.max(0,(ce(e/9+40,i/9)-.24)*6))*(.15+.3*ce(e/5.3,i/5.3)+.13*ce(e*.9,i*.9))}function Ye(e,i,o,l){const h=[],r=new Map,m=(a,t,p,s)=>{const b=[e.getX(a),e.getZ(a),e.getX(t),e.getZ(t),e.getX(p),e.getZ(p),s],[u,k,f,w,z,q]=b;for(let v=Math.floor(Math.min(u,f,z)/I);v<=Math.max(u,f,z)/I;v++)for(let y=Math.floor(Math.min(k,w,q)/I);y<=Math.max(k,w,q)/I;y++){const x=v*4096+y,A=r.get(x);A?A.push(b):r.set(x,[b])}};for(let a=0;a<i.count;a+=3){const t=[i.getX(a),i.getX(a+1),i.getX(a+2)],p=o.getZ(t[0]),s=Ze(p);if((s===M.road||s===M.zebra||s===M.tram||s===M.railway)&&m(...t,s===M.zebra),s!==M.road||ve(p)<3)continue;const b=ve(p);for(let u=0;u<3;u++){const k=t[u],f=t[(u+1)%3],w=o.getX(k),z=o.getX(f);if(b-Math.abs(w)>.02||b-Math.abs(z)>.02||w*z<0)continue;const q=t[(u+2)%3],v=e.getX(k),y=e.getZ(k),x=e.getX(f),A=e.getZ(f),C=Math.hypot(x-v,A-y);if(C<.05)continue;let T=(A-y)/C,$=(v-x)/C;(e.getX(q)-v)*T+(e.getZ(q)-y)*$>0&&(T=-T,$=-$),h.push({ax:v,az:y,bx:x,bz:A,ay:e.getY(k),by:e.getY(f),nx:T,nz:$,length:C})}}const c=(a,t,p)=>{const s=r.get(Math.floor(a/I)*4096+Math.floor(t/I));if(s)for(const[b,u,k,f,w,z,q]of s){if(p&&!q)continue;const v=(k-b)*(t-u)-(f-u)*(a-b),y=(w-k)*(t-f)-(z-f)*(a-k),x=(b-w)*(t-z)-(u-z)*(a-w);if(v>=0&&y>=0&&x>=0||v<=0&&y<=0&&x<=0)return!0}return!1};return{lines:h,clear:(a,t,p,s)=>!c(a+p*.7,t+s*.7)&&!c(a+p*1.6,t+s*1.6)&&!c(a-p*.9,t-s*.9,!0)&&!c(a-p*1.7,t-s*1.7,!0),x:l.x,y:l.y,z:l.z}}const Ee=`
attribute float rise;
varying vec3 pos,N;
varying float high;
void main(){
pos=position;N=normal;high=rise;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Je=`
uniform bool daylight;
varying vec3 pos,N;
varying float high;
${Se}
${Te}
void main(){
vec3 c=vec3(0.);
#ifdef SNOW
vec3 eye=cameraPosition-pos;
float range=length(eye),near=1.-smoothstep(12.,45.,range);

vec3 lump=snowDrift(pos.xz*3.3+pos.y*2.),clod=near>0.?snowDrift(pos.xz*11.+pos.y*7.):vec3(.5,0.,0.);
vec3 n=normalize(normalize(N)-vec3(lump.y,0.,lump.z)*.34-near*vec3(clod.y,0.,clod.z)*.20);
float seen=daylight?exposureAt(pos,normalize(N),1.):0.;
float sun=clamp(max(0.,dot(n,sunVector))/max(.35,sunVector.y),0.,1.25)*seen;
sunUsed=seen*.743;
sunHit=sunUsed*max(sqrt(max(0.,sunRay.y)/.743),max(0.,dot(n,sunVector))/.743);
c=snowLit(vec3(.20,.19,.18),pos,eye,sun,.8);
c*=.86+.14*n.y;

float grime=(1.-smoothstep(.10,.62,high+.35*(lump.x-.5)))*.85+.22*(1.-clod.x)*near*(1.-high);
c*=mix(vec3(1.),vec3(.50,.475,.455),clamp(grime,0.,1.));
#endif
gl_FragColor=vec4(airlight(cameraPosition-pos,c),1.);
}`;function Ke(e){const i=_e(),o=i?1500:4200,l=i?95:190,h=o*W,r=new we,m=new O(new Float32Array(h*3),3),c=new O(new Float32Array(h*3),3),D=new O(new Float32Array(h),1),a=new O(new Uint16Array(o*(W-1)*6),1);r.setAttribute("position",m),r.setAttribute("normal",c),r.setAttribute("rise",D),r.setIndex(a),r.setDrawRange(0,0);const t=new xe(r,new be({uniforms:{daylight:Ge,...He},vertexShader:Ee,fragmentShader:Je,side:ze}));t.name="Snow banks",t.frustumCulled=!1,t.visible=!1,e.add(t);const p=new WeakMap;let s=1/0,b=1/0,u;function*k(f,w){const z=[];e.traverse(d=>{d.isMesh&&d.geometry.attributes.lane&&z.push(d)});const q=[];for(const d of z){const{x:n,z:P}=d.position;if(f<n-l||w<P-l||f>n+1216+l||w>P+1216+l)continue;let L=p.get(d.geometry);if(!L){const{position:F,lane:S}=d.geometry.attributes;L=Ye(F,d.geometry.index,S,d.position),p.set(d.geometry,L),yield}for(const F of L.lines){const S=Math.hypot((F.ax+F.bx)/2+n-f,(F.az+F.bz)/2+P-w);S<l&&q.push([S,F,L])}yield}q.sort((d,n)=>d[0]-n[0]);const v=new Map,y=(d,n)=>Math.round(d*20)+","+Math.round(n*20);for(const[,{ax:d,az:n,bx:P,bz:L,nx:F,nz:S}]of q)for(const V of[y(d,n),y(P,L)]){const _=v.get(V);_?(_[0]+=F,_[1]+=S,_[2]++):v.set(V,[F,S,1])}const x=new Float32Array(m.array.length),A=new Float32Array(x.length),C=new Float32Array(D.array.length),T=[];let $=0,ke=0;for(const[d,n,P]of q){const L=Math.max(1,Math.ceil(n.length/(Be*(d>90?2.4:1))));if($+L+1>o)break;const F=v.get(y(n.ax,n.az)),S=v.get(y(n.bx,n.bz));let V=0;const _=$;for(let G=0;G<=L;G++){const K=G/L,pe=n.ax+(n.bx-n.ax)*K,he=n.az+(n.bz-n.az)*K,Me=n.ay+(n.by-n.ay)*K+P.y,H=G===0?F:G===L?S:null;let Q=n.nx,ee=n.nz;if(H){const g=Math.hypot(H[0],H[1]);g>.5&&(Q=H[0]/g,ee=H[1]/g)}const te=pe+P.x,ae=he+P.z;let Z=P.clear(pe,he,n.nx,n.nz)?Oe(te,ae):0;(H==null?void 0:H[2])===1&&(Z=0);for(let g=0;g<W;g++){const[U,j]=J[g],X=$*W+g,oe=.72+.9*Z,qe=j*(.8+.4*B(Math.round(te*2)+g*7,Math.round(ae*2)));x[X*3]=te+Q*U*oe,x[X*3+1]=Me+Z*qe-(j?0:.03),x[X*3+2]=ae+ee*U*oe;const[$e,Le]=J[Math.max(0,g-1)],[Fe,Ae]=J[Math.min(W-1,g+1)],me=(Fe-$e)*oe,se=(Ae-Le)*Z,ne=Math.hypot(me,se)||1;A[X*3]=-se/ne*Q,A[X*3+1]=me/ne,A[X*3+2]=-se/ne*ee,C[X]=U<.32?j:1}if(G&&(Z||V))for(let g=0;g<W-1;g++){const U=($-1)*W+g,j=$*W+g;T.push(U,U+1,j,j,U+1,j+1)}V=Z,$++}$!==_&&++ke%160===0&&(yield)}m.array.set(x),c.array.set(A),D.array.set(C),a.array.set(T);for(const d of[m,c,D,a])d.needsUpdate=!0;r.setDrawRange(0,T.length)}return{mesh:t,update(f,w){if(t.visible=w>.55&&f.y<260,!t.visible)return;!u&&Math.hypot(f.x-s,f.z-b)>l*.22&&({x:s,z:b}=f,u=k(s,b));const z=performance.now();for(;u&&performance.now()-z<2.5;)u.next().done&&(u=null)},refresh(){s=1/0},dispose(){t.removeFromParent(),t.material.dispose(),r.dispose()}}}const R=[...We.lanes.map(([e,i,o,l,h])=>[e,i,o,l,.7+h*.13]),[735,747,754,743,1.6],[828,748.6,863,746.9,1.9],[826,760.3,861,757.5,1.8],[780,741.8,822,730.3,1.3],[809.9,751.5,811,761.4,1.2],[847,729.2,872,741.3,1.2],[899,755.8,938,752,1.6],[896,745.4,938,752,1.4],[728,768,753,763.8,1.6]],N=e=>e.toFixed(2),Y=[0,1].map(e=>[Math.min,Math.max].map(i=>i(...R.flatMap(o=>[o[e],o[e+2]])))),st={snowLamps:ue.lampField,snowLampCorner:ue.lampCorner},nt=`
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
const vec4 snowWays[${R.length}]=vec4[](${R.map(e=>`vec4(${e.slice(0,4).map(N)})`)});
const float snowWidths[${R.length}]=float[](${R.map(e=>N(e[4]))});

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
if(all(greaterThan(at,vec2(${N(Y[0][0]-6)},${N(Y[1][0]-6)})))&&all(lessThan(at,vec2(${N(Y[0][1]+6)},${N(Y[1][1]+6)})))){
trodden=0.;
float best=1e3;
for(int i=0;i<${R.length};i++){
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
if(kind==${M.road}.){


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
}else if(kind==${M.pavement}.){
float in_=x-halfWidth;
float path=smoothstep(.35,.85,in_)*(1.-smoothstep(1.35,1.9,in_));
foot=.06+.80*path;
deep=.96*(1.-path)+.25*wear;
worn=1.02*path;
dirt=.20*path+.05+.10*wear*path;
}else if(kind==${M.tram}.||kind==${M.exposedTram}.){
float rail=1.-smoothstep(.06,.13,abs(x-${ie.tram.gauge/2}+.015));
deep=0.;
worn=(kind==${M.tram}.?.70+.6*patches:.34)*(1.-rail);
dirt=.52;
}else if(kind==${M.railway}.||kind==${M.terminal}.){
float rail=1.-smoothstep(.045,.09,abs(x-${ie.railway.gauge/2}));
float tie=abs(fract(st.y/.62)-.5);
deep=.90*(1.-rail);
worn=0.;
dirt=.10+.25*(1.-smoothstep(.0,.5,abs(x-${ie.railway.gauge/2})));
slope=.35*near*vec2(smoothstep(.12,.2,tie)-smoothstep(.2,.3,tie));
}else{
deep=0.;worn=.34+.5*wear;dirt=.6;
}
return snowGround(c,p,eye,deep*cover,worn*cover,dirt,slope,foot,st,dir);
}


vec3 snowLedge(vec3 c,float on,float bright,vec3 p){
return mix(c,snowLit(c*.45,p,cameraPosition-p,bright,.6),clamp(on,0.,1.)*smoothstep(.15,.6,snowCover));
}
`;let E,fe,ye=0,ge=0;function rt(e,i,o,l){if(!o&&!E)return;E??(E=Ke(e));const h=performance.now();if(h-ge>1500){ge=h;let r=0;e.traverse(m=>{var c;(c=m.geometry)!=null&&c.attributes.lane&&r++}),r!==ye&&E.refresh(),ye=r}E.update(i,o),fe??(fe=l?Ve(e):!1),fe&&fe((1-de.dayMix.value)*de.skyParams.value[3])}export{rt as furnish,nt as snowLibrary,R as snowRoutes,st as snowUniforms};
