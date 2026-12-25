import{a_ as Y,cm as Z,ck as H,cz as oe,cy as se,M as ie,g as A,C as ne,cE as re,cF as ce,az as le,ax as fe,aj as de,a8 as J,D as me,ct as he,cl as pe,cj as xe,ac as ue}from"./core-BPiLL4g0.js";import{n as ve,b as be}from"./three-DIyWzSGH.js";import{z as K,e as ge,b as ye,d as we}from"./kauppatori-CUOZEePG.js";import{bd as N,be as ze,bf as R,bg as j,bh as ke,bi as ee,bj as Me,bk as _}from"./index-CyuyoOb4.js";import"/hsl-3d/assets/data-2723bf6932f59d6ac853ff41.js";import"./coach-BDmE-_2G.js";import"./fleet-buffers-CZXWsKwI.js";import"./vehicle-datum-DwD3vuke.js";import"./portrait-sheet-BSyoFvK7.js";import"./face-shape-hNAYFYEM.js";function $e(c){const d=[],m=t=>459.96-(t-110)*.0476;function l(t,o,i,f,k,n,u,S=0){const F=new oe().setFromEuler(new se(0,.0475,S,"YXZ"));d.push([new ie().compose(new A(t,o,i),F,new A(f,k,n)),new ne(u).convertLinearToSRGB()])}const w=82.5/40;for(let t=0;t<=40;t++){const o=110.35+t*w;if(l(o,34.71,m(o)+.99,.088,1.93,.11,11318711),t===40)break;const i=o+w/2;for(const f of[-1,1])l(i,35.04,m(i)+.99,Math.hypot(w,1.18),.063,.075,11318711,f*Math.atan2(1.18,w));l(o,34.18,m(o)+1.48,.11,.14,1.27,6186345)}for(const t of[34.45,35.65])l(151.6,t,m(151.6)+.99,82.64,.092,.125,11318711);for(const t of[133,169.5]){const o=t===133?43.9:28.6;l(t,34.73,m(t)+8,o,.15,.86,6186345);for(const i of[7.6,8.4]){l(t,35.46,m(t)+i,o,.04,.045,3356995);for(let f=-o/2;f<o/2;f+=2.5)l(t+f,34.8,m(t+f)+i,.044,1.42,.043,6186345)}}for(const[t,o,i,f,k]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){l(t,34.84,o,i+.35,1.11,f+.34,3356995),l(t,35.67,o,i,.92,f,11318711),l(t,36.16,o,i+.09,.07,f+.09,k?3356995:14277071);for(const n of[-1,1]){for(let u=0;u<6;u++)l(t+n*i*.5,35.41+.09*u,o,.046,.048,f-.16,6186345);l(t,36.22,o+n*(f*.5-.08),i,.055,.067,6186345)}if(k){for(let n=0;n<20;n++){const u=(n+.5)*Math.PI/10,S=.82*Math.cos(u),F=.82*Math.sin(u);l(t+S,36.26,o+F,.082,.14,.08,11318711)}for(let n=-6;n<=6;n++)l(t,36.22,o+n*.12,2*Math.sqrt(.62-(n*.12)**2),.034,.058,6186345)}else l(t,36.21,o,i,.052,.044,6186345)}const z=new Y,h=new Z(z,c,d.length),v=new Float32Array(d.length*4);return d.forEach(([t,o],i)=>{h.setMatrixAt(i,t),v.set([o.r,o.g,o.b,0],i*4)}),z.setAttribute("paint",new H(v,4)),h.layers.enable(1),h.computeBoundingSphere(),h}const O=new Y().translate(0,.5,0),te=(...c)=>c.flatMap(d=>[...O.index.array.slice(d*6,d*6+6)]),Se=[0,2,4],ae=O.clone();ae.setIndex(te(0,1,2,4,5));const M=c=>`abs(kind-${ee[c]}.)<.5`,C={uniforms:{daylight:be,keen:{value:1},...ge},vertexShader:`
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
uniform float keen;
#ifdef FIXED
attribute vec4 paint;
#else
uniform highp sampler2D kit;
attribute float slot;
vec4 texel(int i){int at=int(slot)*${j}+i;return texelFetch(kit,ivec2(at%${R},at/${R}),0);}
   ${ke}
#endif
void main(){
#ifdef FIXED
mat3 m=mat3(instanceMatrix);
foot=instanceMatrix[3].xyz;look=paint;
#else
vec4 a=texel(0),b=texel(1),c=texel(2),d=texel(3);
mat3 m=mat3(a.xyz,b.xyz,c.xyz);
foot=d.xyz;look=vec4(a.a,b.a,c.a,d.a);
#endif
face=normal;
size=vec3(length(m[0]),length(m[1]),length(m[2]));
vec3 at=position;
#ifndef FIXED
bool gable=abs(d.a-${ee.gable}.)<.5;
vec3 toEye=((cameraPosition-foot)*m)/(size*size);
vec3 turn=vec3(toEye.x<0.?-1.:1.,toEye.y<(gable?0.:.5)?-1.:1.,toEye.z<0.?-1.:1.);
at=(at-vec3(0.,.5,0.))*turn+vec3(0.,.5,0.);
face*=turn;
if(gable&&face.y>.5){


at=vec3(-.5*turn.x,position.x+.5,at.z);
face=vec3(-turn.x,0.,0.);
}
#endif
q=at;
#ifndef FIXED

if(gable&&at.y>.5)at.x=0.;

float reach=keen*reachOf(size,d.a);
at*=1.-smoothstep(.86*reach,reach,length(cameraPosition-foot));
#endif
p=foot+m*at;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float keen;
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
   ${ye}
   ${we}
float hashed(vec2 v){return fract(sin(dot(floor(v*7.),vec2(12.9898,78.233)))*43758.5453);}

float line(float d,float w){
float aa=max(.0001,fwidth(d));
return (1.-smoothstep(w-.5*aa,w+.5*aa,abs(d)))*(1.-smoothstep(2.*w,8.*w,aa));
}
float comb(float x,float period,float w){return line((fract(x/period)-.5)*period,w);}
vec3 mirror(vec3 N,vec3 view){
vec3 ray=reflect(-view,N);
vec3 sky=mix(horizonColor(ray),daylight?vec3(.36,.53,.75)*skyLight:vec3(.05,.075,.14),clamp(ray.y,0.,1.));
if(daylight)sky+=vec3(1.,.86,.62)*sunLight*pow(max(0.,dot(ray,sunVector)),220.)*2.;
return sky;
}
void main(){
float kind=look.a;
vec3 N=normalize(cross(dFdx(p),dFdy(p)));
vec3 eye=cameraPosition-p,view=normalize(eye);
float facing=max(0.,dot(N,sunVector)),sun=facing>0.?facing*exposureAt(p,N,1.):0.;
bool top=face.y>.5;
vec2 uv=top?q.xz*size.xz:vec2(abs(face.x)>.5?q.z*size.z:q.x*size.x,q.y*size.y);
vec2 rim=.5*(top?size.xz:vec2(abs(face.x)>.5?size.z:size.x,size.y))-abs(top?uv:uv-vec2(0.,.5*size.y));
float border=min(rim.x,rim.y),glow=0.,glass=0.,cover=1.,seed=hashed(foot.xz);
vec3 base=look.rgb;
if(${M("brick")}){
vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
}else if(${M("glass")}){
glass=top?1.-smoothstep(.045,.06,border):0.;
glass=top?1.-glass:0.;
base=mix(base,vec3(.30,.31,.32),.6);
glow=glass*step(.62,seed);
}else if(${M("plant")}){
if(top){
float pitch=max(1.15,size.z*.8),n=max(1.,floor(size.x/pitch));
vec2 f=vec2((fract(q.x*n+.5*mod(n,2.))-.5)*size.x/n,uv.y);
float r=length(f),wide=min(.44*size.z,.42*size.x/n);
float fan=1.-smoothstep(wide-.02,wide+.02,r);
base=mix(base,vec3(.13,.14,.15)+.16*max(comb(r,.075,.008),line(f.x,.02)),fan);
base=mix(base,vec3(.42),line(r-wide,.03));
}else{
float grille=step(.12,border)*step(.06,abs(fract(uv.x/1.2)-.5)*1.2-.02);
base*=1.-grille*(.42+.30*(comb(uv.y,.095,.022)-.4));
}
}else if(${M("dormer")}){
if(face.z>.5){
vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
float inside=smoothstep(-.005,.005,min(e.x,e.y));
float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
glass=inside*(1.-bars);
glow=glass*step(.55,seed);
}else base*=1.-.3*comb(uv.x,.55,.012);
}else if(${M("gable")}){
if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
else base*=1.-.35*comb(q.z*size.z,.55,.012);
}else if(${M("rungs")}){
float along=q.z*size.z,gap=size.x>.6?.12:.31;


float aa=max(.0001,fwidth(along)),wide=max(.0001,fwidth(q.x*size.x));
float rail=smoothstep(-.5*wide,.5*wide,abs(q.x)*size.x-.5*size.x+max(.035,.6*wide));
float post=1.-smoothstep(-.5*aa,.5*aa,abs(fract(along/1.6)-.5)*1.6-max(.025,.5*aa));
cover=max(max(rail,post),line((fract(along/gap)-.5)*gap,.016)*(1.-smoothstep(.12*gap,.3*gap,aa)));

if(cover<(keen<1.?.5:.04))discard;
}else if(${M("solar")}){
if(top){
float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
glass=.55*(1.-frame);
}else base=vec3(.45,.47,.49);
}else if(${M("pot")}){

base*=1.-.62*step(size.y-.13,p.y-foot.y);
}else if(${M("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);

float occlusion=(top||${M("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
vec3 c=base*(daylight?vec3(.60,.685,.81)*occlusion+sun*vec3(.70,.585,.42):vec3(.46,.455,.520)*occlusion);
if(glass>0.){
float fresnel=.06+.94*pow(1.-clamp(dot(view,N),0.,1.),5.);
vec3 room=daylight?vec3(.055,.065,.075)*skyLight:vec3(.02,.026,.04);
if(!daylight&&glow>0.)room=vec3(1.05,.70,.35)*(.75+.4*fract(seed*91.));
c=mix(c,mix(room,mirror(N,view),daylight?.30+.7*fresnel:fresnel),glass);
}
#ifdef SNOW
if(glow<=0.)c=snowOn(c,N,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),cover);
}`},Fe=new J({...C,defines:{FIXED:1}}),Pe=()=>$e(Fe),y=8,P=24,Q=.12,qe=new ce({colorWrite:!1});function Te(c){if(!c.kits||c.fittings)return;const d=c.kits,s=j*4,x=d.reduce((e,a)=>e+a.length,0)/s;if(c.kits=null,!x)return;const B=c.city.reduce((e,{geometry:a})=>e.union(a.boundingBox),new re),{min:$,max:m}=B,l=(m.x-$.x)/y,w=(m.z-$.z)/y,z=(e,a)=>Math.max(0,Math.min(y-1,Math.floor(e/a))),h=new Uint32Array(N.length*y*y+1),v=new Uint16Array(x);let t=0,o=0;for(const e of d)for(let a=0;a<e.length;a+=s,t++){const I=Math.hypot(e[a],e[a+1],e[a+2]),g=Math.hypot(e[a+4],e[a+5],e[a+6]),r=Math.hypot(e[a+8],e[a+9],e[a+10]),G=ze(I,g,r,e[a+15]);let D=N.length-1;for(;D&&G>N[D];)D--;v[t]=(D*y+z(e[a+14]-$.z,w))*y+z(e[a+12]-$.x,l),h[v[t]+1]++,Math.min(I,g,r)>=.5&&o++}for(let e=1;e<h.length;e++)h[e]+=h[e-1];const i=h.slice(),f=Math.ceil(x*j/R),k=new Float32Array(R*f*4),n=new Z(ae,qe,o),u=n.instanceMatrix.array;t=0;let S=0;for(const e of d)for(let a=0;a<e.length;a+=s,t++){const I=i[v[t]]++*s;let g=1/0;for(let r=0;r<s;r++)k[I+r]=e[a+r];for(let r=0;r<12;r+=4)g=Math.min(g,Math.hypot(e[a+r],e[a+r+1],e[a+r+2]));if(!(g<.5)){for(let r=0;r<16;r++)u[S+r]=r%4<3?e[a+r]:r===15?1:0;S+=16}}const F=new le(k,R,f,fe,de);F.needsUpdate=!0,C.uniforms.keen.value=ve()?.7:1;const U=new J({...C,side:me,alphaToCoverage:!0,uniforms:{...C.uniforms,kit:{value:F}}}),p=new he;p.setIndex(te(...Se));for(const e of["position","normal"])p.setAttribute(e,O.attributes[e]);const q=new H(new Float32Array(x),1).setUsage(pe);p.setAttribute("slot",q),p.instanceCount=0,p.boundingBox=B.clone().expandByVector(new A(1,6,1)),p.boundingSphere=p.boundingBox.getBoundingSphere(new xe);const b=new ue(p,U);b.name="roofs",b.visible=!1,b.onBeforeRender=(e,a,I)=>{p.instanceCount=I.isGlazingCamera?c.fittings.listed:c.fittings.seen},n.boundingSphere=p.boundingSphere,n.layers.set(1),n.name="roofs shadow",Me(n),c.fittings={mesh:b,casters:n,bounds:B,starts:h,slots:q,eye:new A(1/0,0,0),ahead:new A,wide:0,seen:0,listed:0,across:l,down:w},c.group.add(b,n),K()}const E=new A;function Xe(c,d){const s=c.fittings;if(!s||!d)return;const{x,y:B,z:$}=d.position,{eye:m,mesh:l,starts:w,slots:z,across:h,down:v}=s,{min:t,max:o}=s.bounds,i=d.projectionMatrix.elements,f=Math.atan(1.15*Math.hypot((1+Math.abs(i[8]))/i[0],(1+Math.abs(i[9]))/i[5]));if(d.getWorldDirection(E),(x-m.x)**2+(B-m.y)**2+($-m.z)**2<P*P&&E.dot(s.ahead)>Math.cos(Q)&&Math.abs(f-s.wide)<.02)return;m.copy(d.position),s.ahead.copy(E),s.wide=f;const{keen:k}=C.uniforms,n=Math.max(0,B-o.y-6),u=z.array,S=(b,e,a)=>Math.max(0,e-1-b,b-e-a-1),F=(o.y+7-t.y)/2,U=Math.hypot(h/2+1,F,v/2+1)+P,p=t.y+F-B;let q=0;for(const b of[!1,!0]){b&&(s.seen=q);for(let e=0;e<y;e++){const a=t.z+e*v,I=S($,a,v);for(let g=0;g<y;g++){const r=t.x+g*h,G=Math.hypot(S(x,r,h),n,I)-P;if(G>k.value*_)continue;const D=r+h/2-x,V=a+v/2-$,T=Math.hypot(D,p,V);if((T>U&&Math.acos((D*E.x+p*E.y+V*E.z)/T)>f+Q+.03+Math.asin(U/T))===b)for(let L=0;L<N.length&&!(G>k.value*(L?N[L-1]:_));L++){const W=(L*y+e)*y+g;for(let X=w[W];X<w[W+1];X++)u[q++]=X}}}}s.listed=q,l.geometry.instanceCount=s.seen,l.visible=q>0,s.casters.visible=s.bounds.distanceToPoint(m)<600,q&&(z.clearUpdateRanges(),z.addUpdateRange(0,q),z.needsUpdate=!0)}function je(c){const d=c.fittings;if(!d)return;const{mesh:s,casters:x}=d;c.group.remove(s,x),s.geometry.dispose(),s.material.uniforms.kit.value.dispose(),s.material.dispose(),x.dispose(),c.fittings=null,K()}export{je as disposeRoofs,Pe as kaivokatu,Te as mountRoofs,Xe as trimRoofs};
