import{ca as me,ah as pe,I as ye,L as oe,K as ae,cs as ve,a9 as B,cp as he,ac as xe,aa as we,a8 as ge,b as ke,V as X,g as be,an as Le}from"./core-ChpSasZx.js";import{i as Me,o as G,p as Z,q as O,s as H,r as W,t as Fe,u as j,v as ze}from"./three-C8rxYLxJ.js";import{w as Ae,o as Se}from"./kauppatori-DRjhw6On.js";import"./surface-zVOWyB2-.js";import"/hsl-3d/assets/data-2c0e693fcc52f8f7b816fb70.js";import"./coach-BhTswhSt.js";const E=64;function Re(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/2**32}const qe=e=>e*e*e*(e*(e*6-15)+10);function Te(e,o,u){const x=new Float32Array(e**3),c=new Float32Array(o**3*3);for(let a=0;a<c.length;a++)c[a]=u();const s=o/e,r=a=>(a+o)%o,n=new Float32Array(81);for(let a=0;a<o;a++)for(let w=0;w<o;w++)for(let t=0;t<o;t++){let p=0;for(let i=-1;i<2;i++)for(let d=-1;d<2;d++)for(let m=-1;m<2;m++){const L=3*((r(a+i)*o+r(w+d))*o+r(t+m));n[p++]=t+m+c[L],n[p++]=w+d+c[L+1],n[p++]=a+i+c[L+2]}const b=i=>Math.ceil(i/s),z=i=>Math.ceil((i+1)/s);for(let i=b(a);i<z(a);i++)for(let d=b(w);d<z(w);d++)for(let m=b(t);m<z(t);m++){const L=m*s,f=d*s,y=i*s;let l=9;for(let g=0;g<81;g+=3){const q=n[g]-L,S=n[g+1]-f,T=n[g+2]-y,R=q*q+S*S+T*T;R<l&&(l=R)}x[(i*e+d)*e+m]=Math.max(0,1-Math.sqrt(l))}}return x}function Ce(e,o,u,x,c){const s=new Float32Array(o**3);for(let t=0;t<s.length;t++)s[t]=u()*2-1;const r=new Int32Array(e),n=new Int32Array(e),a=new Float32Array(e);for(let t=0;t<e;t++){const p=t*o/e;r[t]=Math.floor(p),n[t]=(r[t]+1)%o,a[t]=qe(p-r[t])}const w=o*o;for(let t=0,p=0;t<e;t++)for(let b=0;b<e;b++){const z=a[t],i=a[b],d=r[t]*w+r[b]*o,m=r[t]*w+n[b]*o,L=n[t]*w+r[b]*o,f=n[t]*w+n[b]*o;for(let y=0;y<e;y++,p++){const l=r[y],g=n[y],q=a[y],S=s[d+l]+(s[d+g]-s[d+l])*q,T=s[m+l]+(s[m+g]-s[m+l])*q,R=s[L+l]+(s[L+g]-s[L+l])*q,U=s[f+l]+(s[f+g]-s[f+l])*q,D=S+(T-S)*i,P=R+(U-R)*i;x[p]+=c*(D+(P-D)*z)}}}function re(e){let o=1/0,u=-1/0;for(const r of e)r<o&&(o=r),r>u&&(u=r);const x=4096,c=new Uint32Array(x+1),s=(x-1)/(u-o);for(const r of e)c[1+Math.floor((r-o)*s)]++;for(let r=1;r<=x;r++)c[r]+=c[r-1];return r=>{const n=(r-o)*s,a=Math.floor(n);return(c[a]+(c[a+1]-c[a])*(n-a))/e.length}}function $e(e=E){const o=Re(20611),u=new Float32Array(e**3),x=new Float32Array(e**3);for(const[n,a]of[[4,.9],[8,.42],[16,.2]])Ce(e,n,o,u,a);for(const[n,a,w]of[[4,.55,0],[8,.34,.55],[16,.16,.3],[32,0,.15]]){const t=Te(e,n,o);for(let p=0;p<t.length;p++)u[p]+=a*t[p],x[p]+=w*t[p]}const c=new Uint8Array(2*e**3),s=re(u),r=re(x);for(let n=0;n<u.length;n++)c[2*n]=255*s(u[n]),c[2*n+1]=255*r(x[n]);return c}const ie=`
uniform highp sampler3D noise;
uniform vec4 deck;    // underside, top, share of the sky (above 1 without a gap), 0 heaps to 1 sheet
uniform vec4 matter;  // thickness of the fog in it, how it is grouped, age, veil of ice above
uniform vec2 eye,drift;
const float ground=${O}.;
float height(vec3 p){return p.y+dot(p.xz-eye,p.xz-eye)*${(.5/O).toFixed(9)};}

vec2 body(vec3 p){
float h=(height(p)-deck.x)/(deck.y-deck.x);
if(h<=0.||h>=1.)return vec2(0.,h);
vec2 at=p.xz-drift;
float group=textureLod(noise,vec3(at/23.,.31+.02*matter.z),0.).r;
float share=clamp(min(deck.z,1.)+(group-.5)*matter.y,0.,1.1);

float wide=mix(4.3,6.1,deck.w);

vec2 turned=vec2(dot(at,vec2(.83,.56)),dot(at,vec2(-.56,.83)));
float form=textureLod(noise,vec3(at.x/wide,h*.23*(1.+.5*deck.w)+matter.z*.11,at.y/wide),0.).r;
form=.70*form+.30*textureLod(noise,vec3(turned.x/(.553*wide),h*.21+.5+matter.z*.13,turned.y/(.553*wide)),0.).r;

float need=1.-share+mix(.52*h*h+.14*h,.25*abs(h-.35),deck.w);
float d=(form-need)*mix(2.3,2.,deck.w);
return vec2(clamp(d,0.,1.)*smoothstep(0.,mix(.045,.30,deck.w),h-(1.-form)*.45*deck.w),h);
}

float cloud(vec3 p,float lod){
vec2 b=body(p);
if(b.x<=0.)return 0.;
vec3 at=vec3(p.x-drift.x,p.y,p.z-drift.y);
float fine=.58*textureLod(noise,at/1.37+vec3(0.,.17*matter.z,0.),lod).g;
fine+=.42*textureLod(noise,at.zxy/.47+vec3(0.,.5*matter.z,0.),lod+.7).g;

fine=mix(1.-fine,fine,smoothstep(.0,.22,b.y));

float d=b.x-(1.-b.x)*(1.-fine)*mix(.74*smoothstep(-.10,.15,b.y),.30,deck.w);
d=max(d,1.7*(deck.z-1.)*smoothstep(.12,.55,b.y)*smoothstep(1.,.6,b.y));

d=clamp(d/mix(.5,.9,deck.w),0.,1.);
return d*d*(1.6-.6*d)*matter.x;
}
`,Ge="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Be=e=>`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
${ie}
${Fe}
float reach(float y,float up){return ground*(sqrt(y*y+2.*up/ground)-y);}

float depthTo(vec3 p,float lod){
float sum=0.,step=.045,t=step*.6;
for(int i=0;i<6;i++){
sum+=cloud(p+lamp*t,max(lod,min(3.,float(i)*.5)))*step;
t+=step*(.5+.85);
step*=1.7;
}
return sum;
}
void main(){
vec2 at=(tile.xy+st*tile.zw);
vec3 ray=rayAt(at);
float from=reach(ray.y,deck.x),to=min(reach(ray.y,deck.y),from+34.);
vec3 start=vec3(eye.x,0.,eye.y);
float noisy=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
float left=1.;
vec3 light=vec3(0.);

float stride=(to-from)/${e}.,fine=max(.03,max(stride*.14,from*.009)),t=from+noisy*stride,pace=fine;
bool near=false,inside=false;
int clear=0;
for(int i=0;i<${3*e};i++){
if(t>to)break;
vec3 p=start+ray*t;
if(!near){
if(body(p).x>0.){near=true;clear=0;t=max(from,t-stride*(.5+.5*noisy));}
else t+=stride;
continue;
}
float lod=max(0.,log2(t*.07)),d=cloud(p,lod);
fine=max(fine,.014*t);
if(d<=0.){if(++clear>9)near=false;inside=false;t+=fine;continue;}
clear=0;
if(!inside){

float a=max(from,t-fine),b=t;
for(int k=0;k<4;k++){float c=.5*(a+b);if(cloud(start+ray*c,lod)>0.)b=c;else a=c;}
inside=true;
pace=.03;
t=b+.4*pace;
p=start+ray*t;
d=cloud(p,lod);
}
float h=(height(p)-deck.x)/(deck.y-deck.x);
float deep=depthTo(p,lod);

float sun=.46*exp(-deep)+.28*exp(-.22*deep)+.26*exp(-.035*deep);

sun*=mix(.74,1.,smoothstep(.0,.7,d/matter.x));

float over=cloud(p+vec3(0.,.10,0.),lod+1.)*.16+cloud(p+vec3(0.,.32,0.),lod+2.)*.30;
float open=(.47+.44*exp(-.34*over)+.09*h)*(1.-.18*d/matter.x);
float below=exp(-mix(2.4,3.2,deck.w)*h);
float pass=exp(-d*pace);
light+=left*(1.-pass)*vec3(sun,open,below);
left*=pass;
t+=pace;

pace=min(pace*(1.22+.16*noisy),fine);
if(left<.012){left=0.;break;}
}

if(deck.z>1.){light=left<.9?light/(1.-left):vec3(.12,.62,.5);left=0.;}

if(deck.w>0.){
vec2 q=(start+ray*from).xz-drift;
float lod=max(0.,log2(from*.05));
float relief=.62*textureLod(noise,vec3(q.x/5.3,.13+matter.z*.09,q.y/3.9),lod).r+.38*textureLod(noise,vec3(q.y/1.7,.57+matter.z*.15,q.x/2.3),lod).r;
light*=1.+deck.w*.62*(smoothstep(.1,.9,relief)-.5);
}

if(matter.w>0.&&left>0.){
vec2 q=(start+ray*reach(ray.y,8.)).xz-eye-(drift-eye)*8./deck.x;
vec2 comb=vec2(dot(q,vec2(.86,.51)),dot(q,vec2(-.51,.86)));
float bend=textureLod(noise,vec3(comb/71.,.77),0.).r;
comb.y+=3.5*bend;
float bank=textureLod(noise,vec3(comb/vec2(118.,74.),.42+.01*matter.z),0.).r;
float hair=textureLod(noise,vec3(comb/vec2(46.,9.),.12),0.).r*.55+textureLod(noise,vec3(comb/vec2(21.,3.1),.61),0.).g*.45;
float a=matter.w*smoothstep(.46,.95,bank)*smoothstep(.30,.95,hair*(.55+.6*bank))*.62;
light+=left*a*vec3(.92,1.,.35);
left*=1.-a;
}
gl_FragColor=vec4(light,1.-left);
}`,De=`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
uniform float side;
uniform sampler2D last;
uniform vec2 shift;
${ie}
void main(){
vec2 at=eye+(tile.xy+st*tile.zw-.5)*side;
vec3 slope=vec3(lamp.x/lamp.y,1.,lamp.z/lamp.y);
float gap=(deck.y-deck.x)/10.,sun=0.;

for(int k=0;k<5;k++){
vec2 aside=k==4?vec2(0.):.13*vec2(k<2?1:-1,k%2==0?1:-1);
float sum=0.;
for(int i=0;i<10;i++)sum+=cloud(vec3(at.x+aside.x,0.,at.y+aside.y)+slope*(deck.x+(float(i)+.5)*gap),2.);
sun+=.2*exp(-sum*gap*length(slope)*.35);
}

at=clamp(tile.xy+st*tile.zw+shift,.003,.997);
gl_FragColor=vec4(textureLod(last,vec2(mix(${j.toFixed(8)},1.,at.x),at.y),0.).g,sun,0.,1.);
}`,le=new we;le.setAttribute("position",new Le([-1,-1,0,3,-1,0,-1,3,0],3));const ne=new ve;function se(e,o){const u=new xe(le,new ge({vertexShader:Ge,fragmentShader:e,uniforms:o,depthTest:!1,depthWrite:!1}));return u.frustumCulled=!1,u}const Ie=(e,o)=>Math.abs(e.share-o.share)>.1||Math.abs(e.sheet-o.sheet)>.2||Math.abs(e.low-o.low)>.2,Ne=1.6,Ue=.7,We=new B(-9,-19);async function Ke(e){const o=Me(),u=o?1728:3456,x=o?384:768,c=o?8:15,s=o?8:16,r=24;let n;try{n=await Ae(()=>new Worker(new URL("/hsl-3d/assets/clouds.worker-C_EQl-84.js",import.meta.url),{type:"module"}))}catch{n=$e()}const a=new me(n,E,E,E);a.format=pe,a.wrapS=a.wrapT=a.wrapR=ye,a.minFilter=oe,a.magFilter=ae,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0;const w=()=>new ke(u,x,{depthBuffer:!1,magFilter:ae,minFilter:oe,generateMipmaps:!0}),t={noise:{value:a},deck:{value:new X},matter:{value:new X},eye:{value:new B},drift:{value:new B},lamp:{value:new be},tile:{value:new X},side:{value:r},last:{value:null},shift:{value:new B}},p=se(Be(o?36:64),t),b=se(De,t),z=[w(),w()];await Se(e,[p,b],ne,z[0]);const i=new B,d=new B,m=new B,L=new B;let f=[],y=0,l=1,g=0,q,S=!0,T=!1,R=0;const U=c*s,D=8;e.domElement.addEventListener("webglcontextrestored",()=>{f=[],y=g=0,l=1,S=!0});function P(v){var A;const k=i.clone(),{windX:h,windZ:M}=W.asked;v?L.set(0,0):(m.x!==h||m.y!==M)&&(L.x+=(m.x-h)*R,L.y+=(m.y-M)*R),m.set(h,M),i.copy(m).multiplyScalar(R).add(L).multiplyScalar(.001).add(We),v&&((A=f[0])==null||A.wind.add(i).sub(k))}function ce(){const v=y?f[1]:f[0];if(!v)return!1;const[k,h,M]=Y();return v.deck!==W.asked&&Ie(v.deck,W.asked)||v.eye.distanceTo(d)>2||v.lamp[0]*k+v.lamp[1]*h+v.lamp[2]*M<.985}const Y=()=>H.sunRay.value[1]>-.07?H.sunRay.value:ze.moonRay.value;function fe(){const{share:v,sheet:k,low:h,high:M,thick:A,groups:I,ice:$}=W.asked;t.deck.value.set(h,M,v,k),t.matter.value.set(A,I,R/330,$),t.eye.value.copy(d),t.drift.value.copy(i);const F=Y();t.lamp.value.set(...F),f[1]={back:T,eye:d.clone(),wind:i.clone(),low:h+.15,deck:W.asked,lamp:[...F]},T=!1;const C=f[0]??f[1];t.last.value=z[0].texture,t.shift.value.copy(C.wind).sub(i).add(d).sub(C.eye).divideScalar(r)}function ee(v,k,h,M,A,I,$){const F=z[1];F.texture.generateMipmaps=y===U+D-1,F.viewport.set((k+M*h)*u,A*x,I*h*u,$*x),F.scissor.copy(F.viewport),F.scissorTest=!0,t.tile.value.set(M,A,I,$);const C=e.getRenderTarget(),_=e.autoClear;e.autoClear=!1,e.setRenderTarget(F),e.render(v,ne),e.setRenderTarget(C),e.autoClear=_}function de(){if(y||fe(),y<U)ee(p,0,j,y%c/c,Math.floor(y/c)/s,1/c,1/s);else{const v=y-U,k=t.lamp.value,h=k.y;k.y=Math.max(h,.1),ee(b,j,1-j,0,v/D,1,1/D),k.y=h}++y<U+D||(y=0,S=!1,l=0,G.cloudNow.value=z[0].texture,G.cloudNext.value=z[1].texture,f[0]||(l=1,J()))}function J(){z.reverse(),f=[f[1]],G.cloudNow.value=G.cloudNext.value=z[0].texture}return function(k,h){var te;const M=(k-q)/1e3;q=k,R=k/1e3;const A=!(M>=0&&M<=3),I=Math.min(Math.max(M,0)||0,.5);if(A&&l<1&&(l=1,J()),P(A),d.set(h.x,h.z).multiplyScalar(.001),l<1)l=Math.min(1,l+I/(f[1].back?Ue:Ne)),l===1&&J();else{(A||!S&&ce())&&(y=0,S=!0,T||(T=A&&f.length>0));for(let N=T||(te=f[1])!=null&&te.back?7:S?4:1;N>0&&l===1;N--)de()}f[0]&&(g=Math.min(1,g+I/.8));const[$,F=$]=l<1?f:[f[0]],C=F==null?void 0:F.low;if(!$){G.cloudBlend.value.y=Z.cloudFrame.value.w=0;return}const _=N=>[(d.x-N.eye.x-i.x+N.wind.x)/C,(d.y-N.eye.y-i.y+N.wind.y)/C];G.cloudDrift.value.set(..._($),..._(F)),G.cloudWind.value.copy(d).sub(i).divideScalar(C);const K=G.cloudBlend.value;K.set(l*l*(3-2*l),g,2*C/O,K.w);const V=f.at(l<1?1:0),Q=1/r,[,ue]=H.sunRay.value;Z.cloudFrame.value.set(.5-(V.eye.x+i.x-V.wind.x)*Q,.5-(V.eye.y+i.y-V.wind.y)*Q,Q*.001,g*he.smoothstep(ue,0,.1)),Z.cloudTurn.value=K.x}}export{Ke as createClouds};
