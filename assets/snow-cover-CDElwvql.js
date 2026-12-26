import{d as ge,q as n,e as De,b as Pe,j as We,l as ne,f as He,o as Te,r as te,ac as Ce}from"./kauppatori-CqCvNlGX.js";import{B as be,F as je,ah as ke,af as ze,Q as oe,Z as Ge,aX as Ue,D as Me,ag as O}from"./core-ChOuTcgi.js";import{u as _e,q as Ne,w as Be,c as Ie,b as Oe,s as ye}from"./three-DVntXMBe.js";import"/hsl-3d/assets/data-143c7ca744639dfbeec60198.js";import"./card-only-RD6dG7wJ.js";const ae=120,Re=3,Ve=`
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
}`,Ke=`
uniform float waveTime,strength;
varying vec3 at;
varying vec3 ray;
${_e}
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
}`;function Qe(e){const s=[],t=[];for(let r=0;r<Re;r++)for(let l=0;l<=ae;l++){const c=2*l/ae-1,f=s.length/3;s.push(c,0,r,c,1,r),l<ae&&t.push(f,f+1,f+2,f+2,f+1,f+3)}const o=new be;o.setAttribute("position",new je(s,3)),o.setIndex(t);const i={value:0},a=new ke(o,new ze({uniforms:{waveTime:Be,strength:i,...Ne},vertexShader:Ve,fragmentShader:Ke,transparent:!0,depthWrite:!1,side:Me,forceSinglePass:!0,blending:Ue,blendSrc:oe,blendDst:oe,blendSrcAlpha:Ge,blendDstAlpha:oe}));return a.name="Aurora",a.renderOrder=ge.aurora,a.frustumCulled=!1,a.layers.enable(1),e.add(a),r=>{i.value=r,a.visible=r>.01}}const R=(e,s)=>{const t=Math.sin(e*12.9898+s*78.233)*43758.5453;return t-Math.floor(t)};function V(e,s){const t=Math.floor(e),o=Math.floor(s),i=e-t,a=s-o,r=i*i*(3-2*i),l=a*a*(3-2*a);return(R(t,o)*(1-r)+R(t+1,o)*r)*(1-l)+(R(t,o+1)*(1-r)+R(t+1,o+1)*r)*l}const qe=new Set([n.zebra,n.tactile]);[...qe,n.speed30];[n.road,n.junction,n.tram,n.exposedTram,n.railway,n.terminal,n.line,n.hatch,n.border,n.speed30,...qe];const ie=5,$e=.02,Ze=100,Ee=65536/(2*Math.PI),Fe=({rows:e,x:s},t)=>e[t*ie]*$e+s,Se=({rows:e,z:s},t)=>e[t*ie+1]*$e+s;function Je(e,s,t){const o=new Float32Array((t-s)*6),{rows:i}=e;for(let a=s,r=0;a<t;a++,r+=6){const l=a*ie,c=i[l+3]/Ee;o[r]=Fe(e,a),o[r+1]=Se(e,a),o[r+2]=i[l+2]/100-Ze,o[r+3]=Math.cos(c),o[r+4]=Math.sin(c),o[r+5]=i[l+4]/1e3}return o}const K=16,E=[[-.4,0],[-.31,.36],[-.17,.76],[.04,1],[.27,.93],[.49,.68],[.7,.38],[.9,.14],[1.1,0]],h=E.length;function se(e,s,t,o){const i=e[s*6],a=e[s*6+1],r=e[s*6+2],l=e[s*6+3],c=e[s*6+4],f=e[s*6+5],d=(.62+1.15*f)*(.82+.36*V(i*.45+9,a*.45));for(let v=0;v<h;v++){const[D,x]=E[v],P=i+l*D*d,p=a+c*D*d,$=.66+.44*V(P*1.35,p*1.35)+.28*V(P*3.1+7,p*3.1),F=x?0:.16*(V(P*1.7,p*1.7+5)-.5);t[o+v*3]=P+l*F,t[o+v*3+1]=r+f*x*$-(x?0:.03),t[o+v*3+2]=p+c*F}}const Xe=`
attribute float rise;
varying vec3 pos,N,lamp;
varying float high,foot;
uniform bool daylight;
${We}
void main(){

pos=position;N=normal;high=min(rise,1.);foot=min(rise,2.-rise);

lamp=daylight?vec3(0.):localLamp(position,normalize(normal+vec3(0.,1.,0.)),vec3(0.,1.,0.),0.);
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Ye=`
uniform bool daylight;
varying vec3 pos,N,lamp;
varying float high,foot;
${De}
${Pe}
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
}`,Ae=e=>e.isMesh&&e.name===Te;function et(e){const s=Ie(),t=s?1500:4200,o=s?95:190,i=t*h,a=new be,r=new O(new Float32Array(i*3),3),l=new O(new Float32Array(i*3),3),c=new O(new Float32Array(i),1),f=new O(new Uint16Array(t*(h-1)*6),1);a.setAttribute("position",r),a.setAttribute("normal",l),a.setAttribute("rise",c),a.setIndex(f),a.setDrawRange(0,0);const d=new ke(a,new ze({uniforms:{daylight:Oe,...He,...ne},vertexShader:Xe,fragmentShader:Ye,side:Me,transparent:!0}));d.name="Snow banks",d.renderOrder=ge.snowBanks,d.frustumCulled=!1,d.visible=!1,e.add(d);let v=1/0,D=1/0,x;function*P(p,$){const F=[];e.traverse(u=>{Ae(u)&&F.push(u)});const J=[];for(const{userData:u,position:j}of F){const{x:G,z:U}=j;if(p<G-o||$<U-o||p>G+1216+o||$>U+1216+o)continue;const{kerbs:y}=u;if(y){for(let k=1;k<y.starts.length;k++){const z=y.starts[k-1],M=y.starts[k]-z;for(let S=0;S<M-1;S+=K){const I=z+Math.min(M-1,S+K/2),W=Math.hypot(Fe(y,I)-p,Se(y,I)-$);W<o&&J.push([W,y,z,M,S])}}yield}}J.sort((u,j)=>u[0]-j[0]);const g=new Float32Array(r.array.length),_=new Float32Array(g.length),le=new Float32Array(c.array.length),X=[],N=new Float32Array(h*3),B=new Float32Array(h*3);let C=0,Le=0;for(const[u,j,G,U,y]of J){const k=Math.max(0,y-1),z=Je(j,G+k,G+Math.min(U,y+K+2)),M=y-k,S=u<42?1:u<100?2:4,I=z.length/6,W=Math.min(U-1-k,M+K);if(C+Math.ceil((W-M)/S)+1>t)break;for(let A=M;;A=Math.min(W,A+S)){const w=C*h*3;se(z,A,g,w),se(z,Math.max(0,A-1),N,0),se(z,Math.min(I-1,A+1),B,0);for(let m=0;m<h;m++){const q=3*Math.max(0,m-1),L=3*Math.min(h-1,m+1),b=3*m,ce=B[b]-N[b],fe=B[b+1]-N[b+1],de=B[b+2]-N[b+2],pe=g[w+L]-g[w+q],me=g[w+L+1]-g[w+q+1],he=g[w+L+2]-g[w+q+2],ve=fe*he-de*me,Y=de*pe-ce*he,ue=ce*me-fe*pe,ee=(Math.hypot(ve,Y,ue)||1)*(Y<0?-1:1);_[w+b]=ve/ee,_[w+b+1]=Y/ee,_[w+b+2]=ue/ee,le[C*h+m]=m<4?E[m][1]:2-E[m][1]}if(A>M)for(let m=0;m<h-1;m++){const q=(C-1)*h+m,L=q+h;X.push(q,q+1,L,L,q+1,L+1)}if(C++,A===W)break}++Le%12===0&&(yield)}r.array.set(g),l.array.set(_),c.array.set(le),f.array.set(X);for(const u of[r,l,c,f])u.needsUpdate=!0;a.setDrawRange(0,X.length)}return{mesh:d,update(p,$){if(d.visible=$>.55&&p.y<260,!d.visible)return;!x&&Math.hypot(p.x-v,p.z-D)>o*.22&&({x:v,z:D}=p,x=P(v,D));const F=performance.now();for(;x&&performance.now()-F<2.5;)x.next().done&&(x=null)},refresh(){v=1/0},dispose(){d.removeFromParent(),d.material.dispose(),a.dispose()}}}const T=[...Ce.lanes.map(([e,s,t,o,i])=>[e,s,t,o,.7+i*.13]),[735,747,754,743,1.6],[828,748.6,863,746.9,1.9],[826,760.3,861,757.5,1.8],[780,741.8,822,730.3,1.3],[809.9,751.5,811,761.4,1.2],[847,729.2,872,741.3,1.2],[899,755.8,938,752,1.6],[896,745.4,938,752,1.4],[728,768,753,763.8,1.6]],H=e=>e.toFixed(2),Q=[0,1].map(e=>[Math.min,Math.max].map(s=>s(...T.flatMap(t=>[t[e],t[e+2]])))),nt={lampField:ne.lampField,lampCorner:ne.lampCorner},it=`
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
vec4 back=bounced(p,vec3(0.,1.,0.));
back.rgb*=.8*back.a;
s=sqrt(s*s+back.rgb*back.rgb);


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
const vec4 snowWays[${T.length}]=vec4[](${T.map(e=>`vec4(${e.slice(0,4).map(H)})`)});
const float snowWidths[${T.length}]=float[](${T.map(e=>H(e[4]))});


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
if(all(greaterThan(at,vec2(${H(Q[0][0]-6)},${H(Q[1][0]-6)})))&&all(lessThan(at,vec2(${H(Q[0][1]+6)},${H(Q[1][1]+6)})))){
trodden=0.;
float best=1e3;
for(int i=0;i<${T.length};i++){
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
if(kind==${n.road}.||kind==${n.junction}.){


float quiet=1.-smoothstep(3.2,5.4,halfWidth);
float wander=.12*sin(st.y*.13)+.04*sin(st.y*.41+x);


vec3 drag=far<1.?snowDrift(vec2(st.x*1.7,st.y*.11)+7.):vec3(.5,0.,0.);
vec3 fray=near>0.?snowDrift(vec2(st.x*7.,st.y*.8)):vec3(.5,0.,0.);
float strand=(drag.x-.5)*(1.-far),torn=(fray.x-.5)*near;

float wide=halfWidth/max(1.,floor(halfWidth/3.3+.4)),across=halfWidth<2.7?st.x+wander:mod(x,wide)-wide*.5+wander;
float lane=abs(across),off=lane-.78,t=abs(off)+.09*strand+.10*torn;
float track=1.-smoothstep(.15,.34,t);
float ridge=smoothstep(.22,.36,t)*(1.-smoothstep(.40,.74,t));

float gutter=kind==${n.road}.?1.-smoothstep(.35,1.15,edge+.5*strand+.35*torn):0.;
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
}else if(kind==${n.pavement}.){
float in_=x-halfWidth;
float path=smoothstep(.35,.85,in_)*(1.-smoothstep(1.35,1.9,in_));
foot=.06+.80*path;
deep=.96*(1.-path)+.25*wear;
worn=1.02*path;
dirt=.20*path+.05+.10*wear*path;
}else if(kind==${n.tram}.||kind==${n.exposedTram}.){
float rail=1.-smoothstep(.06,.13,abs(x-${te.tram.gauge/2}+.015));
deep=0.;
worn=(kind==${n.tram}.?.70+.6*patches:.34)*(1.-rail);
dirt=.52;
}else if(kind==${n.garden}.){

float path=halfWidth<.6?0.:1.-smoothstep(.30,.62,x+.2*wear);
foot=.7*path;
deep=.95*(1.-path)+.2*wear*path;
worn=.9*path;
dirt=.14*path;
}else if(kind==${n.railway}.||kind==${n.terminal}.){
float rail=1.-smoothstep(.045,.09,abs(x-${te.railway.gauge/2}));
float tie=abs(fract(st.y/.62)-.5);
deep=.90*(1.-rail);
worn=0.;
dirt=.10+.25*(1.-smoothstep(.0,.5,abs(x-${te.railway.gauge/2})));
slope=.35*near*vec2(smoothstep(.12,.2,tie)-smoothstep(.2,.3,tie));
}else{
deep=0.;worn=.34+.5*wear;dirt=.6;
}
return snowGround(c,p,eye,deep*cover,worn*cover,dirt,slope,foot,st,dir);
}


vec3 snowLedge(vec3 c,float on,float bright,vec3 p){
return mix(c,snowLit(c*.45,p,cameraPosition-p,bright,.6),clamp(on,0.,1.)*smoothstep(.15,.6,snowCover));
}
`;let Z,re,we=0,xe=0;function lt(e,s,t,o){if(!t&&!Z)return;Z??(Z=et(e));const i=performance.now();if(i-xe>1500){xe=i;let a=0;e.traverse(r=>{Ae(r)&&a++}),a!==we&&Z.refresh(),we=a}Z.update(s,t),re??(re=o?Qe(e):!1),re&&re((1-ye.dayMix.value)*ye.skyParams.value[3])}export{lt as furnish,it as snowLibrary,T as snowRoutes,nt as snowUniforms};
