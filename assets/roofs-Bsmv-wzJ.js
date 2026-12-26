import{p as oe}from"./card-only-RD6dG7wJ.js";import{b2 as Q,cp as Y,cn as Z,cB as se,cA as ie,M as ne,V as P,C as re,ck as le,cG as ce,aD as fe,aB as me,ao as he,af as H,D as pe,cv as de,cm as xe,ah as ue}from"./core-ChOuTcgi.js";import{g as T,i as ve,R as J,f as be,b as ge,e as ye}from"./kauppatori-BIgLzN2o.js";import{c as we,b as ze}from"./three-CenCGWqz.js";import{bl as ke,bm as C,bn as X,bo as Me,bp as K,bq as Fe,br as Ie}from"./index-CU_be_7Q.js";import"/hsl-3d/assets/data-e36ff4fb6891b9f718b3b305.js";import"./broad-list-C_Dn5mp3.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-pilaA_pG.js";function Se(s){const l=[],v=t=>459.96-(t-110)*.0476;function n(t,a,i,f,S,m,d,b=0){const x=new se().setFromEuler(new ie(0,.0475,b,"YXZ"));l.push([new ne().compose(new P(t,a,i),x,new P(f,S,m)),new re(d).convertLinearToSRGB()])}const A=82.5/40;for(let t=0;t<=40;t++){const a=110.35+t*A;if(n(a,34.71,v(a)+.99,.088,1.93,.11,11318711),t===40)break;const i=a+A/2;for(const f of[-1,1])n(i,35.04,v(i)+.99,Math.hypot(A,1.18),.063,.075,11318711,f*Math.atan2(1.18,A));n(a,34.18,v(a)+1.48,.11,.14,1.27,6186345)}for(const t of[34.45,35.65])n(151.6,t,v(151.6)+.99,82.64,.092,.125,11318711);for(const t of[133,169.5]){const a=t===133?43.9:28.6;n(t,34.73,v(t)+8,a,.15,.86,6186345);for(const i of[7.6,8.4]){n(t,35.46,v(t)+i,a,.04,.045,3356995);for(let f=-a/2;f<a/2;f+=2.5)n(t+f,34.8,v(t+f)+i,.044,1.42,.043,6186345)}}for(const[t,a,i,f,S]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){n(t,34.84,a,i+.35,1.11,f+.34,3356995),n(t,35.67,a,i,.92,f,11318711),n(t,36.16,a,i+.09,.07,f+.09,S?3356995:14277071);for(const m of[-1,1]){for(let d=0;d<6;d++)n(t+m*i*.5,35.41+.09*d,a,.046,.048,f-.16,6186345);n(t,36.22,a+m*(f*.5-.08),i,.055,.067,6186345)}if(S){for(let m=0;m<20;m++){const d=(m+.5)*Math.PI/10,b=.82*Math.cos(d),x=.82*Math.sin(d);n(t+b,36.26,a+x,.082,.14,.08,11318711)}for(let m=-6;m<=6;m++)n(t,36.22,a+m*.12,2*Math.sqrt(.62-(m*.12)**2),.034,.058,6186345)}else n(t,36.21,a,i,.052,.044,6186345)}const E=new Q,r=new Y(E,s,l.length),w=new Float32Array(l.length*4);return l.forEach(([t,a],i)=>{r.setMatrixAt(i,t),w.set([a.r,a.g,a.b,0],i*4)}),E.setAttribute("paint",new Z(w,4)),r.layers.enable(1),r.computeBoundingSphere(),T(r,8)(ve(r,8)),r}const V=new Q().translate(0,.5,0),ee=(...s)=>s.flatMap(l=>[...V.index.array.slice(l*6,l*6+6)]),$e=[0,2,4],te=V.clone();te.setIndex(ee(0,1,2,4,5));const y=s=>`abs(kind-${K[s]}.)<.5`,q={uniforms:{daylight:ze,keen:{value:1},...be},vertexShader:`
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
uniform float keen;
#ifdef FIXED
attribute vec4 paint;
#else
uniform highp sampler2D kit;
attribute float slot;
vec4 texel(int i){int at=int(slot)*${X}+i;return texelFetch(kit,ivec2(at%${C},at/${C}),0);}
   ${Me}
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
bool gable=abs(d.a-${K.gable}.)<.5;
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
   ${ge}
   ${ye}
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
if(${y("brick")}){
vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
}else if(${y("glass")}){
glass=top?1.-smoothstep(.045,.06,border):0.;
glass=top?1.-glass:0.;
base=mix(base,vec3(.30,.31,.32),.6);
glow=glass*step(.62,seed);
}else if(${y("plant")}){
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
}else if(${y("dormer")}){
if(face.z>.5){
vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
float inside=smoothstep(-.005,.005,min(e.x,e.y));
float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
glass=inside*(1.-bars);
glow=glass*step(.55,seed);
}else base*=1.-.3*comb(uv.x,.55,.012);
}else if(${y("gable")}){
if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
else base*=1.-.35*comb(q.z*size.z,.55,.012);
}else if(${y("rungs")}){
float along=q.z*size.z,gap=size.x>.6?.12:.31;


float aa=max(.0001,fwidth(along)),wide=max(.0001,fwidth(q.x*size.x));
float rail=smoothstep(-.5*wide,.5*wide,abs(q.x)*size.x-.5*size.x+max(.035,.6*wide));
float post=1.-smoothstep(-.5*aa,.5*aa,abs(fract(along/1.6)-.5)*1.6-max(.025,.5*aa));
cover=max(max(rail,post),line((fract(along/gap)-.5)*gap,.016)*(1.-smoothstep(.12*gap,.3*gap,aa)));

if(cover<(keen<1.?.5:.04))discard;
}else if(${y("solar")}){
if(top){
float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
glass=.55*(1.-frame);
}else base=vec3(.45,.47,.49);
}else if(${y("pot")}){

base*=1.-.62*step(size.y-.13,p.y-foot.y);
}else if(${y("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);

float occlusion=(top||${y("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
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
}`},Ae=new H({...q,defines:{FIXED:1}}),Pe=()=>Se(Ae),O=76,Be=new ce({colorWrite:!1});function Te(s){if(!s.kits||s.fittings)return;const l=s.kits,h=X*4,c=l.reduce((e,o)=>e+o.length,0)/h;if(s.kits=null,!c)return;const $=s.city.reduce((e,{geometry:o})=>e.union(o.boundingBox),new le),{min:M,max:v}=$,n=Math.max(1,Math.ceil((v.x-M.x)/O)),A=Math.max(1,Math.ceil((v.z-M.z)/O)),E=(e,o)=>Math.max(0,Math.min(o-1,Math.floor(e/O))),r=new Float32Array(c*h),w=new Uint16Array(c),t=new Float32Array(c);let a=0;for(const e of l)r.set(e,a),a+=e.length;const i=e=>[0,4,8].map(o=>Math.hypot(r[e+o],r[e+o+1],r[e+o+2]));for(let e=a=0;a<c;a++,e+=h)t[a]=ke(...i(e),r[e+15]),w[a]=E(r[e+14]-M.z,A)*n+E(r[e+12]-M.x,n);const f=Uint32Array.from(w.keys()).sort((e,o)=>w[e]-w[o]||t[o]-t[e]),S=Math.ceil(c*X/C),m=new Float32Array(C*S*4),d=new Float32Array(c),b=[],x=[],R=[],D=[];let U=-1;for(let e=0;e<c;e++){const o=f[e],p=o*h,G=i(p),u=Math.hypot(...G)/2;w[o]!==U&&(U=w[o],b.push(e),R.push(D.length/16),x.push(1/0,1/0,1/0,-1/0,-1/0,-1/0)),m.set(r.subarray(p,p+h),e*h),d[e]=t[o];const I=x.length-6,[B,_,j]=r.subarray(p+12,p+15);if([B-u,_-u,j-u].forEach((k,N)=>{x[I+N]=Math.min(x[I+N],k)}),[B+u,_+2*u,j+u].forEach((k,N)=>{x[I+3+N]=Math.max(x[I+3+N],k)}),Math.min(...G)>=.5)for(let k=0;k<16;k++)D.push(k%4<3?r[p+k]:k===15?1:0)}b.push(c),R.push(D.length/16);const z=new Y(te,Be,D.length/16);z.instanceMatrix.array.set(D);const W=oe(new fe(m,C,S,me,he));W.needsUpdate=!0,q.uniforms.keen.value=we()?.7:1;const ae=new H({...q,side:pe,alphaToCoverage:!0,uniforms:{...q.uniforms,kit:{value:W}}}),g=new de;g.setIndex(ee(...$e));for(const e of["position","normal"])g.setAttribute(e,V.attributes[e]);g.setAttribute("slot",new Z(Float32Array.from(d.keys()),1)),g.instanceCount=c,g.boundingBox=$.clone().expandByVector(new P(1,6,1)),g.boundingSphere=g.boundingBox.getBoundingSphere(new xe);const L=new ue(g,ae),F=new Float32Array(x);L.name="roofs",L.visible=!1,T(L,b,null,(e,o)=>{const p=e*6,G=Math.hypot(Math.max(F[p]-o.x,o.x-F[p+3],0),Math.max(F[p+1]-o.y,o.y-F[p+4],0),Math.max(F[p+2]-o.z,o.z-F[p+5],0));let u=b[e],I=b[e+1];for(;u<I;){const B=u+I>>1;d[B]*q.uniforms.keen.value>G-.1?u=B+1:I=B}return u-b[e]})(F),z.boundingSphere=g.boundingSphere,z.layers.set(1),z.name="roofs shadow",z.count&&T(z,R)(F),Fe(z),s.fittings={mesh:L,casters:z,bounds:$},s.group.add(L,z),J(!1,g.boundingBox)}function Xe(s,l){if(!s.fittings||!l)return;const{mesh:h,casters:c,bounds:$}=s.fittings,M=$.distanceToPoint(l.position);h.visible=M<q.uniforms.keen.value*Ie+8,c.visible=M<600}function Ve(s){const l=s.fittings;if(!l)return;const{mesh:h,casters:c}=l;s.group.remove(h,c),h.geometry.dispose(),h.material.uniforms.kit.value.dispose(),h.material.dispose(),c.dispose(),s.fittings=null,J(!1,h.geometry.boundingBox)}export{Ve as disposeRoofs,Pe as kaivokatu,Te as mountRoofs,Xe as trimRoofs};
