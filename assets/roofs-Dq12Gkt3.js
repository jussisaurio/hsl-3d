import{p as C}from"./card-only-RD6dG7wJ.js";import{b2 as F,cp as L,cn as D,cB as G,cA as P,M as X,V as $,C as O,ck as V,cG as W,aD as U,aB as _,ao as j,af as E,D as Q,cv as Y,cm as Z,ah as H}from"./core-ChOuTcgi.js";import{g as q,i as J,R as I,f as K,b as ee,e as te,$ as oe,t as ae}from"./kauppatori-CjxHMb_m.js";import{c as se,b as ie}from"./three-kWXabk0O.js";import{bm as k,bn as R,bo as ne,bp as T,bq as re,br as le,bs as ce}from"./index-CK_sgxzH.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function fe(s){const i=[],x=e=>459.96-(e-110)*.0476;function r(e,o,n,a,b,t,l,u=0){const d=new G().setFromEuler(new P(0,.0475,u,"YXZ"));i.push([new X().compose(new $(e,o,n),d,new $(a,b,t)),new O(l).convertLinearToSRGB()])}const y=82.5/40;for(let e=0;e<=40;e++){const o=110.35+e*y;if(r(o,34.71,x(o)+.99,.088,1.93,.11,11318711),e===40)break;const n=o+y/2;for(const a of[-1,1])r(n,35.04,x(n)+.99,Math.hypot(y,1.18),.063,.075,11318711,a*Math.atan2(1.18,y));r(o,34.18,x(o)+1.48,.11,.14,1.27,6186345)}for(const e of[34.45,35.65])r(151.6,e,x(151.6)+.99,82.64,.092,.125,11318711);for(const e of[133,169.5]){const o=e===133?43.9:28.6;r(e,34.73,x(e)+8,o,.15,.86,6186345);for(const n of[7.6,8.4]){r(e,35.46,x(e)+n,o,.04,.045,3356995);for(let a=-o/2;a<o/2;a+=2.5)r(e+a,34.8,x(e+a)+n,.044,1.42,.043,6186345)}}for(const[e,o,n,a,b]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){r(e,34.84,o,n+.35,1.11,a+.34,3356995),r(e,35.67,o,n,.92,a,11318711),r(e,36.16,o,n+.09,.07,a+.09,b?3356995:14277071);for(const t of[-1,1]){for(let l=0;l<6;l++)r(e+t*n*.5,35.41+.09*l,o,.046,.048,a-.16,6186345);r(e,36.22,o+t*(a*.5-.08),n,.055,.067,6186345)}if(b){for(let t=0;t<20;t++){const l=(t+.5)*Math.PI/10,u=.82*Math.cos(l),d=.82*Math.sin(l);r(e+u,36.26,o+d,.082,.14,.08,11318711)}for(let t=-6;t<=6;t++)r(e,36.22,o+t*.12,2*Math.sqrt(.62-(t*.12)**2),.034,.058,6186345)}else r(e,36.21,o,n,.052,.044,6186345)}const z=new F,h=new L(z,s,i.length),m=new Float32Array(i.length*4);return i.forEach(([e,o],n)=>{h.setMatrixAt(n,e),m.set([o.r,o.g,o.b,0],n*4)}),z.setAttribute("paint",new D(m,4)),h.layers.enable(1),h.computeBoundingSphere(),q(h,8)(J(h,8)),h}const B=new F().translate(0,.5,0),A=(...s)=>s.flatMap(i=>[...B.index.array.slice(i*6,i*6+6)]),me=[0,2,4],N=B.clone();N.setIndex(A(0,1,2,4,5));const g=s=>`abs(kind-${T[s]}.)<.5`,w={uniforms:{daylight:ie,keen:{value:1},...K},vertexShader:`
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
uniform float keen;
#ifdef FIXED
attribute vec4 paint;
#else
uniform highp sampler2D kit;
attribute float slot;
vec4 texel(int i){int at=int(slot)*${R}+i;return texelFetch(kit,ivec2(at%${k},at/${k}),0);}
   ${ne}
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
bool gable=abs(d.a-${T.gable}.)<.5;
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
   ${ee}
   ${te}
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
if(${g("brick")}){
vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
}else if(${g("glass")}){
glass=top?1.-smoothstep(.045,.06,border):0.;
glass=top?1.-glass:0.;
base=mix(base,vec3(.30,.31,.32),.6);
glow=glass*step(.62,seed);
}else if(${g("plant")}){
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
}else if(${g("dormer")}){
if(face.z>.5){
vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
float inside=smoothstep(-.005,.005,min(e.x,e.y));
float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
glass=inside*(1.-bars);
glow=glass*step(.55,seed);
}else base*=1.-.3*comb(uv.x,.55,.012);
}else if(${g("gable")}){
if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
else base*=1.-.35*comb(q.z*size.z,.55,.012);
}else if(${g("rungs")}){
float along=q.z*size.z,gap=size.x>.6?.12:.31;


float aa=max(.0001,fwidth(along)),wide=max(.0001,fwidth(q.x*size.x));
float rail=smoothstep(-.5*wide,.5*wide,abs(q.x)*size.x-.5*size.x+max(.035,.6*wide));
float post=1.-smoothstep(-.5*aa,.5*aa,abs(fract(along/1.6)-.5)*1.6-max(.025,.5*aa));
cover=max(max(rail,post),line((fract(along/gap)-.5)*gap,.016)*(1.-smoothstep(.12*gap,.3*gap,aa)));

if(cover<(keen<1.?.5:.04))discard;
}else if(${g("solar")}){
if(top){
float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
glass=.55*(1.-frame);
}else base=vec3(.45,.47,.49);
}else if(${g("pot")}){

base*=1.-.62*step(size.y-.13,p.y-foot.y);
}else if(${g("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);

float occlusion=(top||${g("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
vec3 c=base*(daylight?skyTone*occlusion+sun*sunTone:vec3(.46,.455,.520)*occlusion);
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
}`},ue=new E({...w,defines:{FIXED:1}}),Me=()=>fe(ue),de=new W({colorWrite:!1});function Se(s){if(!s.roofLayout||s.fittings)return;const{data:i,reaches:c,shadowSlots:f,boxes:p,starts:v,wideStarts:x}=s.roofLayout;s.roofLayout=null;const r=s.city.reduce((t,{geometry:l})=>t.union(l.boundingBox),new V),y=c.length,z=i.length/(k*4),h=new Float32Array(y);for(let t=0;t<y;t++)h[t]=t;const m=new L(N,de,f.length),e=m.instanceMatrix.array;for(let t=0;t<f.length;t++){const l=f[t]*R*4;for(let u=0;u<16;u+=4){const d=t*16+u;e[d]=i[l+u],e[d+1]=i[l+u+1],e[d+2]=i[l+u+2]}}const o=C(new U(i,k,z,_,j));o.needsUpdate=!0,w.uniforms.keen.value=se()?.7:1;const n=new E({...w,side:Q,alphaToCoverage:!0,uniforms:{...w.uniforms,kit:{value:o}}}),a=new Y;a.setIndex(A(...me));for(const t of["position","normal"])a.setAttribute(t,B.attributes[t]);a.setAttribute("slot",new D(h,1)),a.instanceCount=y,a.boundingBox=r.clone().expandByVector(new $(1,6,1)),a.boundingSphere=a.boundingBox.getBoundingSphere(new Z);const b=new H(a,n);b.name="roofs",b.visible=!1,q(b,v,null,(t,l)=>{const u=Math.sqrt(oe(p,t*6,l));let d=v[t],M=v[t+1];for(;d<M;){const S=d+M>>1;c[S]*w.uniforms.keen.value>u-.1?d=S+1:M=S}return d-v[t]})(p),m.boundingSphere=a.boundingSphere,m.layers.set(1),m.name="roofs shadow",m.count&&q(m,x)(p),re(m),s.fittings={mesh:b,casters:m,bounds:r},s.group.add(b,m),I(!1,a.boundingBox)}function $e(s,i,c){if(!i.getRenderTarget())for(const f of s){const p=f.fittings;if(!p||p.prepared||le(c,f,ae)>=650)continue;p.prepared=!0;const v=p.mesh.material.uniforms.kit.value;if(v.source.dataReady){try{i.initTexture(v)}catch(x){console.warn("Roof preview unavailable",x)}return}}}function qe(s,i){if(!s.fittings||!i)return;const{mesh:c,casters:f,bounds:p}=s.fittings,v=p.distanceToPoint(i.position);c.visible=v<w.uniforms.keen.value*ce+8,f.visible=v<600}function Be(s){const i=s.fittings;if(!i)return;const{mesh:c,casters:f}=i;s.group.remove(c,f),c.geometry.dispose(),c.material.uniforms.kit.value.dispose(),c.material.dispose(),f.dispose(),s.fittings=null,I(!1,c.geometry.boundingBox)}export{Be as disposeRoofs,Me as kaivokatu,Se as mountRoofs,$e as prepareRoofTexture,qe as trimRoofs};
