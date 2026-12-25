import{p as oe}from"./card-only-BB7kUKy5.js";import{b2 as Y,co as Z,cm as H,cA as se,cz as ie,M as ne,V as E,C as re,cF as ce,cG as le,aD as fe,aB as de,ao as me,af as J,D as he,cu as pe,cn as ue,cl as xe,ah as ve}from"./core-sJdwnwAa.js";import{v as be,b as ge}from"./three-BCFa43L4.js";import{O as K,e as ye,b as we,d as ze}from"./kauppatori-Bg1SxNCW.js";import{bp as N,bq as ke,br as R,bs as X,bt as Me,bu as ee,bv as $e,bw as _}from"./index-CZoDM8_D.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./large-parts-EDdkbuuV.js";import"./vehicle-datum-BL1Nox2Y.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";function Se(c){const l=[],m=t=>459.96-(t-110)*.0476;function f(t,o,i,d,k,n,x,F=0){const q=new se().setFromEuler(new ie(0,.0475,F,"YXZ"));l.push([new ne().compose(new E(t,o,i),q,new E(d,k,n)),new re(x).convertLinearToSRGB()])}const w=82.5/40;for(let t=0;t<=40;t++){const o=110.35+t*w;if(f(o,34.71,m(o)+.99,.088,1.93,.11,11318711),t===40)break;const i=o+w/2;for(const d of[-1,1])f(i,35.04,m(i)+.99,Math.hypot(w,1.18),.063,.075,11318711,d*Math.atan2(1.18,w));f(o,34.18,m(o)+1.48,.11,.14,1.27,6186345)}for(const t of[34.45,35.65])f(151.6,t,m(151.6)+.99,82.64,.092,.125,11318711);for(const t of[133,169.5]){const o=t===133?43.9:28.6;f(t,34.73,m(t)+8,o,.15,.86,6186345);for(const i of[7.6,8.4]){f(t,35.46,m(t)+i,o,.04,.045,3356995);for(let d=-o/2;d<o/2;d+=2.5)f(t+d,34.8,m(t+d)+i,.044,1.42,.043,6186345)}}for(const[t,o,i,d,k]of[[130.1,463.25,2.1,3.3,!1],[167.4,462.14,1.93,1.93,!0],[177.2,459.97,2.01,3.56,!1]]){f(t,34.84,o,i+.35,1.11,d+.34,3356995),f(t,35.67,o,i,.92,d,11318711),f(t,36.16,o,i+.09,.07,d+.09,k?3356995:14277071);for(const n of[-1,1]){for(let x=0;x<6;x++)f(t+n*i*.5,35.41+.09*x,o,.046,.048,d-.16,6186345);f(t,36.22,o+n*(d*.5-.08),i,.055,.067,6186345)}if(k){for(let n=0;n<20;n++){const x=(n+.5)*Math.PI/10,F=.82*Math.cos(x),q=.82*Math.sin(x);f(t+F,36.26,o+q,.082,.14,.08,11318711)}for(let n=-6;n<=6;n++)f(t,36.22,o+n*.12,2*Math.sqrt(.62-(n*.12)**2),.034,.058,6186345)}else f(t,36.21,o,i,.052,.044,6186345)}const z=new Y,h=new Z(z,c,l.length),v=new Float32Array(l.length*4);return l.forEach(([t,o],i)=>{h.setMatrixAt(i,t),v.set([o.r,o.g,o.b,0],i*4)}),z.setAttribute("paint",new H(v,4)),h.layers.enable(1),h.computeBoundingSphere(),h}const V=new Y().translate(0,.5,0),te=(...c)=>c.flatMap(l=>[...V.index.array.slice(l*6,l*6+6)]),Fe=[0,2,4],ae=V.clone();ae.setIndex(te(0,1,2,4,5));const M=c=>`abs(kind-${ee[c]}.)<.5`,C={uniforms:{daylight:ge,keen:{value:1},...ye},vertexShader:`
flat varying vec4 look;
flat varying vec3 size,face,foot;
varying vec3 p,q;
uniform float keen;
#ifdef FIXED
attribute vec4 paint;
#else
uniform highp sampler2D kit;
attribute float slot;
vec4 texel(int i){int at=int(slot)*${X}+i;return texelFetch(kit,ivec2(at%${R},at/${R}),0);}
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
   ${we}
   ${ze}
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
}`},qe=new J({...C,defines:{FIXED:1}}),Pe=()=>Se(qe),y=8,O=24,Q=.12,Be=new le({colorWrite:!1});function Te(c){if(!c.kits||c.fittings)return;const l=c.kits,s=X*4,u=l.reduce((e,a)=>e+a.length,0)/s;if(c.kits=null,!u)return;const $=c.city.reduce((e,{geometry:a})=>e.union(a.boundingBox),new ce),{min:S,max:m}=$,f=(m.x-S.x)/y,w=(m.z-S.z)/y,z=(e,a)=>Math.max(0,Math.min(y-1,Math.floor(e/a))),h=new Uint32Array(N.length*y*y+1),v=new Uint16Array(u);let t=0,o=0;for(const e of l)for(let a=0;a<e.length;a+=s,t++){const D=Math.hypot(e[a],e[a+1],e[a+2]),g=Math.hypot(e[a+4],e[a+5],e[a+6]),r=Math.hypot(e[a+8],e[a+9],e[a+10]),U=ke(D,g,r,e[a+15]);let I=N.length-1;for(;I&&U>N[I];)I--;v[t]=(I*y+z(e[a+14]-S.z,w))*y+z(e[a+12]-S.x,f),h[v[t]+1]++,Math.min(D,g,r)>=.5&&o++}for(let e=1;e<h.length;e++)h[e]+=h[e-1];const i=h.slice(),d=Math.ceil(u*X/R),k=new Float32Array(R*d*4),n=new Z(ae,Be,o),x=n.instanceMatrix.array;t=0;let F=0;for(const e of l)for(let a=0;a<e.length;a+=s,t++){const D=i[v[t]]++*s;let g=1/0;for(let r=0;r<s;r++)k[D+r]=e[a+r];for(let r=0;r<12;r+=4)g=Math.min(g,Math.hypot(e[a+r],e[a+r+1],e[a+r+2]));if(!(g<.5)){for(let r=0;r<16;r++)x[F+r]=r%4<3?e[a+r]:r===15?1:0;F+=16}}const q=oe(new fe(k,R,d,de,me));q.needsUpdate=!0,C.uniforms.keen.value=be()?.7:1;const G=new J({...C,side:he,alphaToCoverage:!0,uniforms:{...C.uniforms,kit:{value:q}}}),p=new pe;p.setIndex(te(...Fe));for(const e of["position","normal"])p.setAttribute(e,V.attributes[e]);const B=new H(new Float32Array(u),1).setUsage(ue);p.setAttribute("slot",B),p.instanceCount=0,p.boundingBox=$.clone().expandByVector(new E(1,6,1)),p.boundingSphere=p.boundingBox.getBoundingSphere(new xe);const b=new ve(p,G);b.name="roofs",b.visible=!1,b.onBeforeRender=(e,a,D)=>{p.instanceCount=D.isGlazingCamera?c.fittings.listed:c.fittings.seen},n.boundingSphere=p.boundingSphere,n.layers.set(1),n.name="roofs shadow",$e(n),c.fittings={mesh:b,casters:n,bounds:$,starts:h,slots:B,eye:new E(1/0,0,0),ahead:new E,wide:0,seen:0,listed:0,across:f,down:w},c.group.add(b,n),K(!1,$)}const A=new E;function Xe(c,l){const s=c.fittings;if(!s||!l)return;const{x:u,y:$,z:S}=l.position,{eye:m,mesh:f,starts:w,slots:z,across:h,down:v}=s,{min:t,max:o}=s.bounds,i=l.projectionMatrix.elements,d=Math.atan(1.15*Math.hypot((1+Math.abs(i[8]))/i[0],(1+Math.abs(i[9]))/i[5]));if(l.getWorldDirection(A),(u-m.x)**2+($-m.y)**2+(S-m.z)**2<O*O&&A.dot(s.ahead)>Math.cos(Q)&&Math.abs(d-s.wide)<.02)return;m.copy(l.position),s.ahead.copy(A),s.wide=d;const{keen:k}=C.uniforms,n=Math.max(0,$-o.y-6),x=z.array,F=(b,e,a)=>Math.max(0,e-1-b,b-e-a-1),q=(o.y+7-t.y)/2,G=Math.hypot(h/2+1,q,v/2+1)+O,p=t.y+q-$;let B=0;for(const b of[!1,!0]){b&&(s.seen=B);for(let e=0;e<y;e++){const a=t.z+e*v,D=F(S,a,v);for(let g=0;g<y;g++){const r=t.x+g*h,U=Math.hypot(F(u,r,h),n,D)-O;if(U>k.value*_)continue;const I=r+h/2-u,W=a+v/2-S,P=Math.hypot(I,p,W);if((P>G&&Math.acos((I*A.x+p*A.y+W*A.z)/P)>d+Q+.03+Math.asin(G/P))===b)for(let L=0;L<N.length&&!(U>k.value*(L?N[L-1]:_));L++){const j=(L*y+e)*y+g;for(let T=w[j];T<w[j+1];T++)x[B++]=T}}}}s.listed=B,f.geometry.instanceCount=s.seen,f.visible=B>0,s.casters.visible=s.bounds.distanceToPoint(m)<600,B&&(z.clearUpdateRanges(),z.addUpdateRange(0,B),z.needsUpdate=!0)}function Ve(c){const l=c.fittings;if(!l)return;const{mesh:s,casters:u}=l;c.group.remove(s,u),s.geometry.dispose(),s.material.uniforms.kit.value.dispose(),s.material.dispose(),u.dispose(),c.fittings=null,K(!1,l.bounds)}export{Ve as disposeRoofs,Pe as kaivokatu,Te as mountRoofs,Xe as trimRoofs};
