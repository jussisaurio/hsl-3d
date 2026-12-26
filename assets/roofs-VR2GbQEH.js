import{p as ne}from"./card-only-B54GPs4d.js";import{b2 as J,co as K,cm as ee,cA as re,cz as le,M as ce,V as G,C as fe,cF as me,cG as de,aD as he,aB as pe,ao as ue,af as te,D as xe,cu as be,cn as ye,cl as ve,ah as ge}from"./core-sJdwnwAa.js";import{f as we,g as ze,T as oe,e as ke,b as Me,d as Ie,a1 as $e}from"./kauppatori-juChQ8wW.js";import{z as Fe,b as Se}from"./three-yaHE6_Ww.js";import{bp as O,bq as qe,br as P,bs as Q,bt as Be,bu as ae,bv as Ae,bw as Z}from"./index-DYjnco3q.js";import"/hsl-3d/assets/data-2a1305bfc661ab40ac739ca7.js";import"./broad-list-WBJQaGF2.js";import"./vehicle-datum-C00wjl4s.js";import"./portrait-sheet-D5909WJT.js";import"./face-shape-hNAYFYEM.js";function De(l){const r=[],p=o=>459.96-(o-110)*.0476;function c(o,a,n,f,u,m,h,A=0){const q=new re().setFromEuler(new le(0,.0475,A,"YXZ"));r.push([new ce().compose(new G(o,a,n),q,new G(f,u,m)),new fe(h).convertLinearToSRGB()])}const M=82.5/40;for(let o=0;o<=40;o++){const a=110.35+o*M;if(c(a,34.71,p(a)+.99,.088,1.93,.11,11318711),o===40)break;const n=a+M/2;for(const f of[-1,1])c(n,35.04,p(n)+.99,Math.hypot(M,1.18),.063,.075,11318711,f*Math.atan2(1.18,M));c(a,34.18,p(a)+1.48,.11,.14,1.27,6186345)}for(const o of[34.45,35.65])c(151.6,o,p(151.6)+.99,82.64,.092,.125,11318711);for(const o of[133,169.5]){const a=o===133?43.9:28.6;c(o,34.73,p(o)+8,a,.15,.86,6186345);for(const n of[7.6,8.4]){c(o,35.46,p(o)+n,a,.04,.045,3356995);for(let f=-a/2;f<a/2;f+=2.5)c(o+f,34.8,p(o+f)+n,.044,1.42,.043,6186345)}}for(const[o,a,n,f,u]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){c(o,34.84,a,n+.35,1.11,f+.34,3356995),c(o,35.67,a,n,.92,f,11318711),c(o,36.16,a,n+.09,.07,f+.09,u?3356995:14277071);for(const m of[-1,1]){for(let h=0;h<6;h++)c(o+m*n*.5,35.41+.09*h,a,.046,.048,f-.16,6186345);c(o,36.22,a+m*(f*.5-.08),n,.055,.067,6186345)}if(u){for(let m=0;m<20;m++){const h=(m+.5)*Math.PI/10,A=.82*Math.cos(h),q=.82*Math.sin(h);c(o+A,36.26,a+q,.082,.14,.08,11318711)}for(let m=-6;m<=6;m++)c(o,36.22,a+m*.12,2*Math.sqrt(.62-(m*.12)**2),.034,.058,6186345)}else c(o,36.21,a,n,.052,.044,6186345)}const I=new J,d=new K(I,l,r.length),w=new Float32Array(r.length*4);return r.forEach(([o,a],n)=>{d.setMatrixAt(n,o),w.set([a.r,a.g,a.b,0],n*4)}),I.setAttribute("paint",new ee(w,4)),d.layers.enable(1),d.computeBoundingSphere(),we(d,8)(ze(d,8)),d}const Y=new J().translate(0,.5,0),se=(...l)=>l.flatMap(r=>[...Y.index.array.slice(r*6,r*6+6)]),Ee=[0,2,4],ie=Y.clone();ie.setIndex(se(0,1,2,4,5));const $=l=>`abs(kind-${ae[l]}.)<.5`,X={uniforms:{daylight:Se,keen:{value:1},...ke},vertexShader:`
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
uniform float keen;
#ifdef FIXED
attribute vec4 paint;
#else
uniform highp sampler2D kit;
attribute float slot;
vec4 texel(int i){int at=int(slot)*${Q}+i;return texelFetch(kit,ivec2(at%${P},at/${P}),0);}
   ${Be}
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
bool gable=abs(d.a-${ae.gable}.)<.5;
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
   ${Me}
   ${Ie}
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
if(${$("brick")}){
vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
}else if(${$("glass")}){
glass=top?1.-smoothstep(.045,.06,border):0.;
glass=top?1.-glass:0.;
base=mix(base,vec3(.30,.31,.32),.6);
glow=glass*step(.62,seed);
}else if(${$("plant")}){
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
}else if(${$("dormer")}){
if(face.z>.5){
vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
float inside=smoothstep(-.005,.005,min(e.x,e.y));
float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
glass=inside*(1.-bars);
glow=glass*step(.55,seed);
}else base*=1.-.3*comb(uv.x,.55,.012);
}else if(${$("gable")}){
if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
else base*=1.-.35*comb(q.z*size.z,.55,.012);
}else if(${$("rungs")}){
float along=q.z*size.z,gap=size.x>.6?.12:.31;


float aa=max(.0001,fwidth(along)),wide=max(.0001,fwidth(q.x*size.x));
float rail=smoothstep(-.5*wide,.5*wide,abs(q.x)*size.x-.5*size.x+max(.035,.6*wide));
float post=1.-smoothstep(-.5*aa,.5*aa,abs(fract(along/1.6)-.5)*1.6-max(.025,.5*aa));
cover=max(max(rail,post),line((fract(along/gap)-.5)*gap,.016)*(1.-smoothstep(.12*gap,.3*gap,aa)));

if(cover<(keen<1.?.5:.04))discard;
}else if(${$("solar")}){
if(top){
float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
glass=.55*(1.-frame);
}else base=vec3(.45,.47,.49);
}else if(${$("pot")}){

base*=1.-.62*step(size.y-.13,p.y-foot.y);
}else if(${$("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);

float occlusion=(top||${$("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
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
}`},Ce=new te({...X,defines:{FIXED:1}}),je=()=>De(Ce),x=8,j=24,H=.12,Le=new de({colorWrite:!1});function _e(l){if(!l.kits||l.fittings)return;const r=l.kits,i=Q*4,g=r.reduce((e,t)=>e+t.length,0)/i;if(l.kits=null,!g)return;const F=l.city.reduce((e,{geometry:t})=>e.union(t.boundingBox),new me),{min:S,max:p}=F,c=(p.x-S.x)/x,M=(p.z-S.z)/x,I=(e,t)=>Math.max(0,Math.min(x-1,Math.floor(e/t))),d=new Uint32Array(O.length*x*x+1),w=new Uint16Array(g),o=Array.from({length:x*x},()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0]);let a=0,n=0;for(const e of r)for(let t=0;t<e.length;t+=i,a++){const b=Math.hypot(e[t],e[t+1],e[t+2]),v=Math.hypot(e[t+4],e[t+5],e[t+6]),s=Math.hypot(e[t+8],e[t+9],e[t+10]),D=qe(b,v,s,e[t+15]);let E=O.length-1;for(;E&&D>O[E];)E--;w[a]=(E*x+I(e[t+14]-S.z,M))*x+I(e[t+12]-S.x,c),d[w[a]+1]++;const C=o[w[a]%(x*x)],[T,L,_]=e.subarray(t+12,t+15),k=Math.hypot(b,v,s)/2;[T-k,L-k,_-k].forEach((N,B)=>{C[B]=Math.min(C[B],N)}),[T+k,L+2*k,_+k].forEach((N,B)=>{C[B+3]=Math.max(C[B+3],N)}),Math.min(b,v,s)>=.5&&n++}for(let e=1;e<d.length;e++)d[e]+=d[e-1];const f=d.slice(),u=Math.ceil(g*Q/P),m=new Float32Array(P*u*4),h=new K(ie,Le,n),A=h.instanceMatrix.array;a=0;let q=0;for(const e of r)for(let t=0;t<e.length;t+=i,a++){const b=f[w[a]]++*i;let v=1/0;for(let s=0;s<i;s++)m[b+s]=e[t+s];for(let s=0;s<12;s+=4)v=Math.min(v,Math.hypot(e[t+s],e[t+s+1],e[t+s+2]));if(!(v<.5)){for(let s=0;s<16;s++)A[q+s]=s%4<3?e[t+s]:s===15?1:0;q+=16}}const U=ne(new he(m,P,u,pe,ue));U.needsUpdate=!0,X.uniforms.keen.value=Fe()?.7:1;const V=new te({...X,side:xe,alphaToCoverage:!0,uniforms:{...X.uniforms,kit:{value:U}}}),y=new be;y.setIndex(se(...Ee));for(const e of["position","normal"])y.setAttribute(e,Y.attributes[e]);const W=new ee(new Float32Array(g),1).setUsage(ye);y.setAttribute("slot",W),y.instanceCount=0,y.boundingBox=F.clone().expandByVector(new G(1,6,1)),y.boundingSphere=y.boundingBox.getBoundingSphere(new ve);const z=new ge(y,V);z.name="roofs",z.visible=!1,z.onBeforeRender=(e,t,b)=>{y.instanceCount=b.isGlazingCamera?l.fittings.listed:l.fittings.seen},h.boundingSphere=y.boundingSphere,h.layers.set(1),h.name="roofs shadow",Ae(h),l.fittings={mesh:z,casters:h,bounds:F,starts:d,slots:W,rooms:o,table:void 0,eye:new G(1/0,0,0),ahead:new G,wide:0,seen:0,listed:0,across:c,down:M},l.group.add(z,h),oe(!1,F)}const R=new G;function Qe(l,r){const i=l.fittings;if(!i||!r)return;const{x:g,y:F,z:S}=r.position,{eye:p,mesh:c,starts:M,slots:I,across:d,down:w}=i,{min:o,max:a}=i.bounds,n=r.projectionMatrix.elements,f=Math.atan(1.15*Math.hypot((1+Math.abs(n[8]))/n[0],(1+Math.abs(n[9]))/n[5]));r.getWorldDirection(R);const u=$e(r.position);if((u==null?void 0:u.table)===i.table&&(g-p.x)**2+(F-p.y)**2+(S-p.z)**2<j*j&&R.dot(i.ahead)>Math.cos(H)&&Math.abs(f-i.wide)<.02)return;i.table=u==null?void 0:u.table,p.copy(r.position),i.ahead.copy(R),i.wide=f;const{keen:m}=X.uniforms,h=Math.max(0,F-a.y-6),A=I.array,q=(e,t,b)=>Math.max(0,t-1-e,e-t-b-1),U=(a.y+7-o.y)/2,V=Math.hypot(d/2+1,U,w/2+1)+j,y=o.y+U-F,W=i.rooms.map(([e,t,b,v,s,D])=>!!u&&e<v&&u((e+v)/2,(b+D)/2,t,s,(v-e)/2,(D-b)/2));let z=0;for(const e of[!1,!0]){e&&(i.seen=z);for(let t=0;t<x;t++){const b=o.z+t*w,v=q(S,b,w);for(let s=0;s<x;s++){const D=o.x+s*d,E=Math.hypot(q(g,D,d),h,v)-j;if(E>m.value*Z)continue;const C=D+d/2-g,T=b+w/2-S,L=Math.hypot(C,y,T);if((W[t*x+s]||L>V&&Math.acos((C*R.x+y*R.y+T*R.z)/L)>f+H+.03+Math.asin(V/L))===e)for(let k=0;k<O.length&&!(E>m.value*(k?O[k-1]:Z));k++){const N=(k*x+t)*x+s;for(let B=M[N];B<M[N+1];B++)A[z++]=B}}}}i.listed=z,c.geometry.instanceCount=i.seen,c.visible=z>0,i.casters.visible=i.bounds.distanceToPoint(p)<600,z&&(I.clearUpdateRanges(),I.addUpdateRange(0,z),I.needsUpdate=!0)}function Ye(l){const r=l.fittings;if(!r)return;const{mesh:i,casters:g}=r;l.group.remove(i,g),i.geometry.dispose(),i.material.uniforms.kit.value.dispose(),i.material.dispose(),g.dispose(),l.fittings=null,oe(!1,r.bounds)}export{Ye as disposeRoofs,je as kaivokatu,_e as mountRoofs,Qe as trimRoofs};
