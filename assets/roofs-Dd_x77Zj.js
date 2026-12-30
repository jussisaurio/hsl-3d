import{p as T}from"./card-only-RD6dG7wJ.js";import{b2 as F,cp as L,cn as E,cB as R,cA as P,M as X,V as $,C as O,ck as V,cG as W,aD as U,aB as _,ao as j,af as I,D as Q,cv as Y,cm as Z,ah as H}from"./core-ChOuTcgi.js";import{g as q,i as J,R as D,f as K,b as ee,e as oe,a2 as te}from"./kauppatori-B_cxbPGx.js";import{c as ae,b as se}from"./three-Bvh_oYfR.js";import{bo as k,bp as A,bq as ie,br as N,bs as ne,bt as re}from"./index-C5yoStiM.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function le(s){const i=[],x=e=>459.96-(e-110)*.0476;function r(e,t,n,a,p,o,l,f=0){const m=new R().setFromEuler(new P(0,.0475,f,"YXZ"));i.push([new X().compose(new $(e,t,n),m,new $(a,p,o)),new O(l).convertLinearToSRGB()])}const h=82.5/40;for(let e=0;e<=40;e++){const t=110.35+e*h;if(r(t,34.71,x(t)+.99,.088,1.93,.11,11318711),e===40)break;const n=t+h/2;for(const a of[-1,1])r(n,35.04,x(n)+.99,Math.hypot(h,1.18),.063,.075,11318711,a*Math.atan2(1.18,h));r(t,34.18,x(t)+1.48,.11,.14,1.27,6186345)}for(const e of[34.45,35.65])r(151.6,e,x(151.6)+.99,82.64,.092,.125,11318711);for(const e of[133,169.5]){const t=e===133?43.9:28.6;r(e,34.73,x(e)+8,t,.15,.86,6186345);for(const n of[7.6,8.4]){r(e,35.46,x(e)+n,t,.04,.045,3356995);for(let a=-t/2;a<t/2;a+=2.5)r(e+a,34.8,x(e+a)+n,.044,1.42,.043,6186345)}}for(const[e,t,n,a,p]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){r(e,34.84,t,n+.35,1.11,a+.34,3356995),r(e,35.67,t,n,.92,a,11318711),r(e,36.16,t,n+.09,.07,a+.09,p?3356995:14277071);for(const o of[-1,1]){for(let l=0;l<6;l++)r(e+o*n*.5,35.41+.09*l,t,.046,.048,a-.16,6186345);r(e,36.22,t+o*(a*.5-.08),n,.055,.067,6186345)}if(p){for(let o=0;o<20;o++){const l=(o+.5)*Math.PI/10,f=.82*Math.cos(l),m=.82*Math.sin(l);r(e+f,36.26,t+m,.082,.14,.08,11318711)}for(let o=-6;o<=6;o++)r(e,36.22,t+o*.12,2*Math.sqrt(.62-(o*.12)**2),.034,.058,6186345)}else r(e,36.21,t,n,.052,.044,6186345)}const z=new F,b=new L(z,s,i.length),c=new Float32Array(i.length*4);return i.forEach(([e,t],n)=>{b.setMatrixAt(n,e),c.set([t.r,t.g,t.b,0],n*4)}),z.setAttribute("paint",new E(c,4)),b.layers.enable(1),b.computeBoundingSphere(),q(b,8)(J(b,8)),b}const B=new F().translate(0,.5,0),C=(...s)=>s.flatMap(i=>[...B.index.array.slice(i*6,i*6+6)]),ce=[0,2,4],G=B.clone();G.setIndex(C(0,1,2,4,5));const v=s=>`abs(kind-${N[s]}.)<.5`,w={uniforms:{daylight:se,keen:{value:1},...K},vertexShader:`
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
uniform float keen;
#ifdef FIXED
attribute vec4 paint;
#else
uniform highp sampler2D kit;
attribute float slot;
vec4 texel(int i){int at=int(slot)*${A}+i;return texelFetch(kit,ivec2(at%${k},at/${k}),0);}
   ${ie}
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
bool gable=abs(d.a-${N.gable}.)<.5;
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
   ${oe}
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
if(${v("brick")}){
vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
}else if(${v("glass")}){
glass=top?1.-smoothstep(.045,.06,border):0.;
glass=top?1.-glass:0.;
base=mix(base,vec3(.30,.31,.32),.6);
glow=glass*step(.62,seed);
}else if(${v("plant")}){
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
}else if(${v("dormer")}){
if(face.z>.5){
vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
float inside=smoothstep(-.005,.005,min(e.x,e.y));
float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
glass=inside*(1.-bars);
glow=glass*step(.55,seed);
}else base*=1.-.3*comb(uv.x,.55,.012);
}else if(${v("gable")}){
if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
else base*=1.-.35*comb(q.z*size.z,.55,.012);
}else if(${v("rungs")}){
float along=q.z*size.z,gap=size.x>.6?.12:.31;


float aa=max(.0001,fwidth(along)),wide=max(.0001,fwidth(q.x*size.x));
float rail=smoothstep(-.5*wide,.5*wide,abs(q.x)*size.x-.5*size.x+max(.035,.6*wide));
float post=1.-smoothstep(-.5*aa,.5*aa,abs(fract(along/1.6)-.5)*1.6-max(.025,.5*aa));
cover=max(max(rail,post),line((fract(along/gap)-.5)*gap,.016)*(1.-smoothstep(.12*gap,.3*gap,aa)));

if(cover<(keen<1.?.5:.04))discard;
}else if(${v("solar")}){
if(top){
float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
glass=.55*(1.-frame);
}else base=vec3(.45,.47,.49);
}else if(${v("pot")}){

base*=1.-.62*step(size.y-.13,p.y-foot.y);
}else if(${v("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);

float occlusion=(top||${v("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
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
}`},fe=new I({...w,defines:{FIXED:1}}),ze=()=>le(fe),me=new W({colorWrite:!1});function ke(s){if(!s.roofLayout||s.fittings)return;const{data:i,reaches:d,shadowSlots:u,boxes:y,starts:g,wideStarts:x}=s.roofLayout;s.roofLayout=null;const r=s.city.reduce((o,{geometry:l})=>o.union(l.boundingBox),new V),h=d.length,z=i.length/(k*4),b=new Float32Array(h);for(let o=0;o<h;o++)b[o]=o;const c=new L(G,me,u.length),e=c.instanceMatrix.array;for(let o=0;o<u.length;o++){const l=u[o]*A*4;for(let f=0;f<16;f+=4){const m=o*16+f;e[m]=i[l+f],e[m+1]=i[l+f+1],e[m+2]=i[l+f+2]}}const t=T(new U(i,k,z,_,j));t.needsUpdate=!0,w.uniforms.keen.value=ae()?.7:1;const n=new I({...w,side:Q,alphaToCoverage:!0,uniforms:{...w.uniforms,kit:{value:t}}}),a=new Y;a.setIndex(C(...ce));for(const o of["position","normal"])a.setAttribute(o,B.attributes[o]);a.setAttribute("slot",new E(b,1)),a.instanceCount=h,a.boundingBox=r.clone().expandByVector(new $(1,6,1)),a.boundingSphere=a.boundingBox.getBoundingSphere(new Z);const p=new H(a,n);p.name="roofs",p.visible=!1,q(p,g,null,(o,l)=>{const f=Math.sqrt(te(y,o*6,l));let m=g[o],M=g[o+1];for(;m<M;){const S=m+M>>1;d[S]*w.uniforms.keen.value>f-.1?m=S+1:M=S}return m-g[o]})(y),c.boundingSphere=a.boundingSphere,c.layers.set(1),c.name="roofs shadow",c.count&&q(c,x)(y),ne(c),s.fittings={mesh:p,casters:c,bounds:r},s.group.add(p,c),D(!1,a.boundingBox)}function Me(s,i){if(!s.fittings||!i)return;const{mesh:d,casters:u,bounds:y}=s.fittings,g=y.distanceToPoint(i.position);d.visible=g<w.uniforms.keen.value*re+8,u.visible=g<600}function Se(s){const i=s.fittings;if(!i)return;const{mesh:d,casters:u}=i;s.group.remove(d,u),d.geometry.dispose(),d.material.uniforms.kit.value.dispose(),d.material.dispose(),u.dispose(),s.fittings=null,D(!1,d.geometry.boundingBox)}export{Se as disposeRoofs,ze as kaivokatu,ke as mountRoofs,Me as trimRoofs};
