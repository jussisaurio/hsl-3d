import{cd as ge,am as ke,Y as be,m as ne,$ as se,a as G,cj as Me,ah as Ae,B as Fe,af as Le,j as ze,V as Be,f as K,cE as Se,F as Re}from"./core-ChOuTcgi.js";import{v as D,x as O,y as ee,s as Q,c as Te,t as qe,z as V,A as Ce,B as H,C as $e,D as De}from"./three-Bvh_oYfR.js";import{G as Ge,H as Ne}from"./kauppatori-B_cxbPGx.js";import{a$ as ie}from"./index-Caf1x8Hd.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const J=64;function Ue(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/2**32}const We=e=>e*e*e*(e*(e*6-15)+10);function je(e,t,m,y){const f=new Float32Array(t**3*3);for(let o=0;o<f.length;o++)f[o]=m();const a=t/e,r=o=>(o+t)%t;y.fill(1);const p=o=>Math.max(0,Math.ceil((o-1)/a)),i=o=>Math.min(e,Math.ceil((o+1)/a));for(let o=-1;o<=t;o++)for(let n=-1;n<=t;n++)for(let s=-1;s<=t;s++){const x=3*((r(o)*t+r(n))*t+r(s)),$=Math.fround(s+f[x]),k=Math.fround(n+f[x+1]),h=Math.fround(o+f[x+2]),b=p($),F=i($),S=p(k),l=i(k),d=i(h);for(let c=p(h);c<d;c++){const M=h-c*a;for(let R=S;R<l;R++){const L=k-R*a;if(L*L+M*M>=1)continue;const T=(c*e+R)*e;for(let g=b;g<F;g++){const N=$-g*a,U=N*N+L*L+M*M;U<y[T+g]&&(y[T+g]=U)}}}}}function Ie(e,t,m,y,f){const a=new Float32Array(t**3);for(let n=0;n<a.length;n++)a[n]=m()*2-1;const r=new Int32Array(e),p=new Int32Array(e),i=new Float32Array(e);for(let n=0;n<e;n++){const s=n*t/e;r[n]=Math.floor(s),p[n]=(r[n]+1)%t,i[n]=We(s-r[n])}const o=t*t;for(let n=0,s=0;n<e;n++)for(let x=0;x<e;x++){const $=i[n],k=i[x],h=r[n]*o+r[x]*t,b=r[n]*o+p[x]*t,F=p[n]*o+r[x]*t,S=p[n]*o+p[x]*t;for(let l=0;l<e;l++,s++){const d=r[l],c=p[l],M=i[l],R=a[h+d]+(a[h+c]-a[h+d])*M,L=a[b+d]+(a[b+c]-a[b+d])*M,T=a[F+d]+(a[F+c]-a[F+d])*M,g=a[S+d]+(a[S+c]-a[S+d])*M,N=R+(L-R)*k,U=T+(g-T)*k;y[s]+=f*(N+(U-N)*$)}}}function le(e){let t=1/0,m=-1/0;for(const r of e)r<t&&(t=r),r>m&&(m=r);const y=4096,f=new Uint32Array(y+1),a=(y-1)/(m-t);for(const r of e)f[1+Math.floor((r-t)*a)]++;for(let r=1;r<=y;r++)f[r]+=f[r-1];return r=>{const p=(r-t)*a,i=Math.floor(p);return(f[i]+(f[i+1]-f[i])*(p-i))/e.length}}function Ve(e=J){const t=Ue(20611),m=new Float32Array(e**3),y=new Float32Array(e**3);for(const[i,o]of[[4,.9],[8,.42],[16,.2]])Ie(e,i,t,m,o);const f=new Float64Array(e**3);for(const[i,o,n]of[[4,.55,0],[8,.34,.55],[16,.16,.3],[32,0,.15]]){je(e,i,t,f);for(let s=0;s<f.length;s++){const x=Math.fround(1-Math.sqrt(f[s]));m[s]+=o*x,y[s]+=n*x}}const a=new Uint8Array(2*e**3),r=le(m),p=le(y);for(let i=0;i<m.length;i++)a[2*i]=255*r(m[i]),a[2*i+1]=255*p(y[i]);return a}const de=`
uniform highp sampler3D noise;
uniform vec4 deck;    // underside, top, share of the sky (above 1 without a gap), 0 heaps to 1 sheet
uniform vec4 matter;  // thickness of the fog in it, how it is grouped, age, veil of ice above
uniform vec2 eye,drift;
uniform vec4 showerA,showerB; // metres
const float ground=${ee}.;
float height(vec3 p){return p.y+dot(p.xz-eye,p.xz-eye)*${(.5/ee).toFixed(9)};}

vec2 body(vec3 p){
float h=(height(p)-deck.x)/(deck.y-deck.x);
if(h<=0.||h>=1.)return vec2(0.,h);
vec2 at=p.xz-drift;
float group=textureLod(noise,vec3(at/23.,.31+.02*matter.z),0.).r;
float share=min(deck.z,1.)+(group-.5)*matter.y;

if(showerA.w>0.)share=max(share,1.15-.75*smoothstep(.75,1.7,distance(p.xz*1e3,showerA.xy)/showerA.z));
if(showerB.w>0.)share=max(share,1.15-.75*smoothstep(.75,1.7,distance(p.xz*1e3,showerB.xy)/showerB.z));
share=clamp(share,0.,1.1);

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
`,_e="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Pe=e=>`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
${de}
${De}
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
}`,Ee=`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
uniform float side;
uniform sampler2D last;
uniform vec2 shift;
${de}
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
gl_FragColor=vec4(textureLod(last,vec2(mix(${H.toFixed(8)},1.,at.x),at.y),0.).g,sun,0.,1.);
}`,ue=new Fe;ue.setAttribute("position",new Re([-1,-1,0,3,-1,0,-1,3,0],3));const ce=new Se;function fe(e,t){const m=new Ae(ue,new Le({vertexShader:_e,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return m.frustumCulled=!1,m}const He=(e,t)=>Math.abs(e.share-t.share)>.1||Math.abs(e.sheet-t.sheet)>.2||Math.abs(e.low-t.low)>.2,Je=1.6,Xe=.7,Ye=new G(-9,-19);async function st(e,{compact:t=Te(),touch:m=qe}={}){const y=t?1728:3456,f=t?384:768,a=t?8:15,r=t?8:16,p=24;let i;try{i=await Ge(()=>new Worker(new URL("/hsl-3d/assets/clouds.worker-D4vwR2vf.js",import.meta.url),{type:"module"}))}catch{i=Ve()}const o=new ge(i,J,J,J);o.format=ke,o.wrapS=o.wrapT=o.wrapR=be,o.minFilter=ne,o.magFilter=se,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,$e.value=o;const n=()=>new ze(y,f,{depthBuffer:!1,magFilter:se,minFilter:ne,generateMipmaps:!0}),s={noise:{value:o},deck:{value:new K},matter:{value:new K},eye:{value:new G},drift:{value:new G},lamp:{value:new Be},tile:{value:new K},side:{value:p},showerA:{value:new Float32Array(4)},showerB:{value:new Float32Array(4)},last:{value:null},shift:{value:new G}},x=fe(Pe(t?36:64),s),$=fe(Ee,s),k=[n(),n()];await Ne(e,[x,$],ce,k[0]);const h=new G,b=new G,F=new G,S=new G;let l=[],d=0,c=1,M=0,R,L=!0,T=!1,g=0;const N=m?10:0;let U=0,me=0;const pe=()=>{var v;const u=T||(v=l[1])!=null&&v.back?7:L?4:1;return m?u>1?1:++me%2:u},_=a*r,P=8;function he(u){var B;const v=h.clone(),{windX:w,windZ:z}=V.asked;u?S.set(0,0):(F.x!==w||F.y!==z)&&(S.x+=(F.x-w)*g,S.y+=(F.y-z)*g),F.set(w,z),h.copy(F).multiplyScalar(g).add(S).multiplyScalar(.001).add(Ye),u&&((B=l[0])==null||B.wind.add(h).sub(v))}function ve(){const u=d?l[1]:l[0];if(!u)return!1;const[v,w,z]=te();return u.deck!==V.asked&&He(u.deck,V.asked)||u.eye.distanceTo(b)>2||u.lamp[0]*v+u.lamp[1]*w+u.lamp[2]*z<.985}const te=()=>Q.sunRay.value[1]>-.07?Q.sunRay.value:Ce.moonRay.value;function ye(){const{share:u,sheet:v,low:w,high:z,thick:B,groups:q,ice:W}=V.asked;s.deck.value.set(w,z,u,v),s.matter.value.set(B,q,g/330,W),s.eye.value.copy(b),s.drift.value.copy(h),s.showerA.value.set(ie.showerA.value),s.showerB.value.set(ie.showerB.value);const A=te();s.lamp.value.set(...A),l[1]={back:T,eye:b.clone(),wind:h.clone(),low:w+.15,deck:V.asked,lamp:[...A]},T=!1;const C=l[0]??l[1];s.last.value=k[0].texture,s.shift.value.copy(C.wind).sub(h).add(b).sub(C.eye).divideScalar(p)}function oe(u,v,w,z,B,q,W){const A=k[1];A.texture.generateMipmaps=d===_+P-1,A.viewport.set((v+z*w)*y,B*f,q*w*y,W*f),A.scissor.copy(A.viewport),A.scissorTest=!0,s.tile.value.set(z,B,q,W);const C=e.getRenderTarget(),j=e.autoClear;e.autoClear=!1,e.setRenderTarget(A),e.render(u,ce),e.setRenderTarget(C),e.autoClear=j}function xe(){if(d||ye(),d<_)oe(x,0,H,d%a/a,Math.floor(d/a)/r,1/a,1/r);else{const u=d-_,v=s.lamp.value,w=v.y;v.y=Math.max(w,.1),oe($,H,1-H,0,u/P,1,1/P),v.y=w}++d<_+P||(d=0,L=!1,c=0,D.cloudNow.value=k[0].texture,D.cloudNext.value=k[1].texture,l[0]||(c=1,X()))}function X(){k.reverse(),l=[l[1]],U=g,D.cloudNow.value=D.cloudNext.value=k[0].texture}return function(v,w,z=!0){const B=(v-R)/1e3;R=v,g=v/1e3;const q=!(B>=0&&B<=3),W=Math.min(Math.max(B,0)||0,.5);if(q&&c<1&&(c=1,X()),he(q),b.set(w.x,w.z).multiplyScalar(.001),c<1)c=Math.min(1,c+W/(l[1].back?Xe:Je)),c===1&&X();else{(q||!L&&ve())&&(d=0,L=!0,T||(T=q&&l.length>0));const I=!z||!d&&!L&&g-U<N;for(let re=I?0:pe();re>0&&c===1;re--)xe()}l[0]&&(M=Math.min(1,M+W/.8));const[A,C=A]=c<1?l:[l[0]],j=C==null?void 0:C.low;if(!A){D.cloudBlend.value.y=O.cloudFrame.value.w=0;return}const ae=I=>[(b.x-I.eye.x-h.x+I.wind.x)/j,(b.y-I.eye.y-h.y+I.wind.y)/j];D.cloudDrift.value.set(...ae(A),...ae(C)),D.cloudWind.value.copy(b).sub(h).divideScalar(j);const Y=D.cloudBlend.value;Y.set(c*c*(3-2*c),M,2*j/ee,Y.w);const E=l.at(c<1?1:0),Z=1/p,[,we]=Q.sunRay.value;O.cloudFrame.value.set(.5-(E.eye.x+h.x-E.wind.x)*Z,.5-(E.eye.y+h.y-E.wind.y)*Z,Z*.001,M*Me.smoothstep(we,0,.1)),O.cloudTurn.value=Y.x}}export{st as createClouds};
