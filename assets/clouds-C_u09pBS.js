import{cd as ke,am as ge,Y as be,m as ne,$ as se,cD as Fe,a as D,cj as Ae,ah as Me,B as Le,af as ze,j as Se,f as H,V as Be,F as Re}from"./core-sJdwnwAa.js";import{o as qe,q as G,r as K,u as ee,s as O,v as Te,t as Ce,x as W,y as $e,z as E,A as Ge}from"./three-BCFa43L4.js";import{F as De,G as je}from"./kauppatori-Bg1SxNCW.js";import{aZ as ie}from"./index-CZoDM8_D.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./card-only-BB7kUKy5.js";import"./large-parts-EDdkbuuV.js";import"./vehicle-datum-BL1Nox2Y.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";const J=64;function Ne(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/2**32}const Ue=e=>e*e*e*(e*(e*6-15)+10);function We(e,t,y){const k=new Float32Array(e**3),p=new Float32Array(t**3*3);for(let s=0;s<p.length;s++)p[s]=y();const r=t/e,a=s=>(s+t)%t,n=new Float32Array(81);for(let s=0;s<t;s++)for(let l=0;l<t;l++)for(let o=0;o<t;o++){let i=0;for(let d=-1;d<2;d++)for(let c=-1;c<2;c++)for(let h=-1;h<2;h++){const g=3*((a(s+d)*t+a(l+c))*t+a(o+h));n[i++]=o+h+p[g],n[i++]=l+c+p[g+1],n[i++]=s+d+p[g+2]}const b=d=>Math.ceil(d/r),C=d=>Math.ceil((d+1)/r);for(let d=b(s);d<C(s);d++)for(let c=b(l);c<C(l);c++)for(let h=b(o);h<C(o);h++){const g=h*r,z=c*r,u=d*r;let m=9;for(let f=0;f<81;f+=3){const A=n[f]-g,$=n[f+1]-z,S=n[f+2]-u,B=A*A+$*$+S*S;B<m&&(m=B)}k[(d*e+c)*e+h]=Math.max(0,1-Math.sqrt(m))}}return k}function _e(e,t,y,k,p){const r=new Float32Array(t**3);for(let o=0;o<r.length;o++)r[o]=y()*2-1;const a=new Int32Array(e),n=new Int32Array(e),s=new Float32Array(e);for(let o=0;o<e;o++){const i=o*t/e;a[o]=Math.floor(i),n[o]=(a[o]+1)%t,s[o]=Ue(i-a[o])}const l=t*t;for(let o=0,i=0;o<e;o++)for(let b=0;b<e;b++){const C=s[o],d=s[b],c=a[o]*l+a[b]*t,h=a[o]*l+n[b]*t,g=n[o]*l+a[b]*t,z=n[o]*l+n[b]*t;for(let u=0;u<e;u++,i++){const m=a[u],f=n[u],A=s[u],$=r[c+m]+(r[c+f]-r[c+m])*A,S=r[h+m]+(r[h+f]-r[h+m])*A,B=r[g+m]+(r[g+f]-r[g+m])*A,R=r[z+m]+(r[z+f]-r[z+m])*A,_=$+(S-$)*d,I=B+(R-B)*d;k[i]+=p*(_+(I-_)*C)}}}function le(e){let t=1/0,y=-1/0;for(const a of e)a<t&&(t=a),a>y&&(y=a);const k=4096,p=new Uint32Array(k+1),r=(k-1)/(y-t);for(const a of e)p[1+Math.floor((a-t)*r)]++;for(let a=1;a<=k;a++)p[a]+=p[a-1];return a=>{const n=(a-t)*r,s=Math.floor(n);return(p[s]+(p[s+1]-p[s])*(n-s))/e.length}}function Ie(e=J){const t=Ne(20611),y=new Float32Array(e**3),k=new Float32Array(e**3);for(const[n,s]of[[4,.9],[8,.42],[16,.2]])_e(e,n,t,y,s);for(const[n,s,l]of[[4,.55,0],[8,.34,.55],[16,.16,.3],[32,0,.15]]){const o=We(e,n,t);for(let i=0;i<o.length;i++)y[i]+=s*o[i],k[i]+=l*o[i]}const p=new Uint8Array(2*e**3),r=le(y),a=le(k);for(let n=0;n<y.length;n++)p[2*n]=255*r(y[n]),p[2*n+1]=255*a(k[n]);return p}const de=`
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
`,Ve="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Pe=e=>`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
${de}
${$e}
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
}`,Ze=`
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
gl_FragColor=vec4(textureLod(last,vec2(mix(${E.toFixed(8)},1.,at.x),at.y),0.).g,sun,0.,1.);
}`,ue=new Le;ue.setAttribute("position",new Re([-1,-1,0,3,-1,0,-1,3,0],3));const ce=new Fe;function fe(e,t){const y=new Me(ue,new ze({vertexShader:Ve,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return y.frustumCulled=!1,y}const Ee=(e,t)=>Math.abs(e.share-t.share)>.1||Math.abs(e.sheet-t.sheet)>.2||Math.abs(e.low-t.low)>.2,Je=1.6,Qe=.7,Xe=new D(-9,-19);async function st(e,{compact:t=Te(),touch:y=Ce}={}){const k=t?1728:3456,p=t?384:768,r=t?8:15,a=t?8:16,n=24;let s;try{s=await De(()=>new Worker(new URL("/hsl-3d/assets/clouds.worker-C_EQl-84.js",import.meta.url),{type:"module"}))}catch{s=Ie()}const l=new ke(s,J,J,J);l.format=ge,l.wrapS=l.wrapT=l.wrapR=be,l.minFilter=ne,l.magFilter=se,l.generateMipmaps=!0,l.unpackAlignment=1,l.needsUpdate=!0,qe.value=l;const o=()=>new Se(k,p,{depthBuffer:!1,magFilter:se,minFilter:ne,generateMipmaps:!0}),i={noise:{value:l},deck:{value:new H},matter:{value:new H},eye:{value:new D},drift:{value:new D},lamp:{value:new Be},tile:{value:new H},side:{value:n},showerA:{value:new Float32Array(4)},showerB:{value:new Float32Array(4)},last:{value:null},shift:{value:new D}},b=fe(Pe(t?36:64),i),C=fe(Ze,i),d=[o(),o()];await je(e,[b,C],ce,d[0]);const c=new D,h=new D,g=new D,z=new D;let u=[],m=0,f=1,A=0,$,S=!0,B=!1,R=0;const _=y?10:0;let I=0,me=0;const pe=()=>{var x;const v=B||(x=u[1])!=null&&x.back?7:S?4:1;return y?v>1?1:++me%2:v},V=r*a,P=8;function he(v){var L;const x=c.clone(),{windX:w,windZ:M}=W.asked;v?z.set(0,0):(g.x!==w||g.y!==M)&&(z.x+=(g.x-w)*R,z.y+=(g.y-M)*R),g.set(w,M),c.copy(g).multiplyScalar(R).add(z).multiplyScalar(.001).add(Xe),v&&((L=u[0])==null||L.wind.add(c).sub(x))}function ve(){const v=m?u[1]:u[0];if(!v)return!1;const[x,w,M]=te();return v.deck!==W.asked&&Ee(v.deck,W.asked)||v.eye.distanceTo(h)>2||v.lamp[0]*x+v.lamp[1]*w+v.lamp[2]*M<.985}const te=()=>O.sunRay.value[1]>-.07?O.sunRay.value:Ge.moonRay.value;function ye(){const{share:v,sheet:x,low:w,high:M,thick:L,groups:q,ice:j}=W.asked;i.deck.value.set(w,M,v,x),i.matter.value.set(L,q,R/330,j),i.eye.value.copy(h),i.drift.value.copy(c),i.showerA.value.set(ie.showerA.value),i.showerB.value.set(ie.showerB.value);const F=te();i.lamp.value.set(...F),u[1]={back:B,eye:h.clone(),wind:c.clone(),low:w+.15,deck:W.asked,lamp:[...F]},B=!1;const T=u[0]??u[1];i.last.value=d[0].texture,i.shift.value.copy(T.wind).sub(c).add(h).sub(T.eye).divideScalar(n)}function oe(v,x,w,M,L,q,j){const F=d[1];F.texture.generateMipmaps=m===V+P-1,F.viewport.set((x+M*w)*k,L*p,q*w*k,j*p),F.scissor.copy(F.viewport),F.scissorTest=!0,i.tile.value.set(M,L,q,j);const T=e.getRenderTarget(),N=e.autoClear;e.autoClear=!1,e.setRenderTarget(F),e.render(v,ce),e.setRenderTarget(T),e.autoClear=N}function xe(){if(m||ye(),m<V)oe(b,0,E,m%r/r,Math.floor(m/r)/a,1/r,1/a);else{const v=m-V,x=i.lamp.value,w=x.y;x.y=Math.max(w,.1),oe(C,E,1-E,0,v/P,1,1/P),x.y=w}++m<V+P||(m=0,S=!1,f=0,G.cloudNow.value=d[0].texture,G.cloudNext.value=d[1].texture,u[0]||(f=1,Q()))}function Q(){d.reverse(),u=[u[1]],I=R,G.cloudNow.value=G.cloudNext.value=d[0].texture}return function(x,w,M=!0){const L=(x-$)/1e3;$=x,R=x/1e3;const q=!(L>=0&&L<=3),j=Math.min(Math.max(L,0)||0,.5);if(q&&f<1&&(f=1,Q()),he(q),h.set(w.x,w.z).multiplyScalar(.001),f<1)f=Math.min(1,f+j/(u[1].back?Qe:Je)),f===1&&Q();else{(q||!S&&ve())&&(m=0,S=!0,B||(B=q&&u.length>0));const U=!M||!m&&!S&&R-I<_;for(let re=U?0:pe();re>0&&f===1;re--)xe()}u[0]&&(A=Math.min(1,A+j/.8));const[F,T=F]=f<1?u:[u[0]],N=T==null?void 0:T.low;if(!F){G.cloudBlend.value.y=K.cloudFrame.value.w=0;return}const ae=U=>[(h.x-U.eye.x-c.x+U.wind.x)/N,(h.y-U.eye.y-c.y+U.wind.y)/N];G.cloudDrift.value.set(...ae(F),...ae(T)),G.cloudWind.value.copy(h).sub(c).divideScalar(N);const X=G.cloudBlend.value;X.set(f*f*(3-2*f),A,2*N/ee,X.w);const Z=u.at(f<1?1:0),Y=1/n,[,we]=O.sunRay.value;K.cloudFrame.value.set(.5-(Z.eye.x+c.x-Z.wind.x)*Y,.5-(Z.eye.y+c.y-Z.wind.y)*Y,Y*.001,A*Ae.smoothstep(we,0,.1)),K.cloudTurn.value=X.x}}export{st as createClouds};
