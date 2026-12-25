import{ca as we,ah as ge,I as ke,L as ne,K as se,cD as be,a9 as B,cg as Le,ac as Me,aa as Fe,a8 as ze,b as Ae,V as H,g as Se,an as Re}from"./core-BkOVT5Ga.js";import{o as G,q as O,r as ee,s as Y,u as qe,t as Te,v as W,x as Ce,y as J,z as $e}from"./three-B0yUZc18.js";import{w as De,r as Ge}from"./kauppatori-C8aQz7XX.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./coach-_CHf2vE4.js";const K=64;function Be(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/2**32}const Ie=e=>e*e*e*(e*(e*6-15)+10);function Ne(e,t,v){const g=new Float32Array(e**3),m=new Float32Array(t**3*3);for(let s=0;s<m.length;s++)m[s]=v();const r=t/e,a=s=>(s+t)%t,n=new Float32Array(81);for(let s=0;s<t;s++)for(let f=0;f<t;f++)for(let o=0;o<t;o++){let i=0;for(let d=-1;d<2;d++)for(let l=-1;l<2;l++)for(let y=-1;y<2;y++){const k=3*((a(s+d)*t+a(f+l))*t+a(o+y));n[i++]=o+y+m[k],n[i++]=f+l+m[k+1],n[i++]=s+d+m[k+2]}const b=d=>Math.ceil(d/r),$=d=>Math.ceil((d+1)/r);for(let d=b(s);d<$(s);d++)for(let l=b(f);l<$(f);l++)for(let y=b(o);y<$(o);y++){const k=y*r,A=l*r,u=d*r;let p=9;for(let c=0;c<81;c+=3){const M=n[c]-k,D=n[c+1]-A,S=n[c+2]-u,R=M*M+D*D+S*S;R<p&&(p=R)}g[(d*e+l)*e+y]=Math.max(0,1-Math.sqrt(p))}}return g}function Ue(e,t,v,g,m){const r=new Float32Array(t**3);for(let o=0;o<r.length;o++)r[o]=v()*2-1;const a=new Int32Array(e),n=new Int32Array(e),s=new Float32Array(e);for(let o=0;o<e;o++){const i=o*t/e;a[o]=Math.floor(i),n[o]=(a[o]+1)%t,s[o]=Ie(i-a[o])}const f=t*t;for(let o=0,i=0;o<e;o++)for(let b=0;b<e;b++){const $=s[o],d=s[b],l=a[o]*f+a[b]*t,y=a[o]*f+n[b]*t,k=n[o]*f+a[b]*t,A=n[o]*f+n[b]*t;for(let u=0;u<e;u++,i++){const p=a[u],c=n[u],M=s[u],D=r[l+p]+(r[l+c]-r[l+p])*M,S=r[y+p]+(r[y+c]-r[y+p])*M,R=r[k+p]+(r[k+c]-r[k+p])*M,q=r[A+p]+(r[A+c]-r[A+p])*M,_=D+(S-D)*d,V=R+(q-R)*d;g[i]+=m*(_+(V-_)*$)}}}function ie(e){let t=1/0,v=-1/0;for(const a of e)a<t&&(t=a),a>v&&(v=a);const g=4096,m=new Uint32Array(g+1),r=(g-1)/(v-t);for(const a of e)m[1+Math.floor((a-t)*r)]++;for(let a=1;a<=g;a++)m[a]+=m[a-1];return a=>{const n=(a-t)*r,s=Math.floor(n);return(m[s]+(m[s+1]-m[s])*(n-s))/e.length}}function We(e=K){const t=Be(20611),v=new Float32Array(e**3),g=new Float32Array(e**3);for(const[n,s]of[[4,.9],[8,.42],[16,.2]])Ue(e,n,t,v,s);for(const[n,s,f]of[[4,.55,0],[8,.34,.55],[16,.16,.3],[32,0,.15]]){const o=Ne(e,n,t);for(let i=0;i<o.length;i++)v[i]+=s*o[i],g[i]+=f*o[i]}const m=new Uint8Array(2*e**3),r=ie(v),a=ie(g);for(let n=0;n<v.length;n++)m[2*n]=255*r(v[n]),m[2*n+1]=255*a(g[n]);return m}const fe=`
uniform highp sampler3D noise;
uniform vec4 deck;    // underside, top, share of the sky (above 1 without a gap), 0 heaps to 1 sheet
uniform vec4 matter;  // thickness of the fog in it, how it is grouped, age, veil of ice above
uniform vec2 eye,drift;
const float ground=${ee}.;
float height(vec3 p){return p.y+dot(p.xz-eye,p.xz-eye)*${(.5/ee).toFixed(9)};}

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
`,_e="varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Ve=e=>`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
${fe}
${Ce}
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
}`,je=`
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
uniform float side;
uniform sampler2D last;
uniform vec2 shift;
${fe}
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
gl_FragColor=vec4(textureLod(last,vec2(mix(${J.toFixed(8)},1.,at.x),at.y),0.).g,sun,0.,1.);
}`,de=new Fe;de.setAttribute("position",new Re([-1,-1,0,3,-1,0,-1,3,0],3));const le=new be;function ce(e,t){const v=new Me(de,new ze({vertexShader:_e,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));return v.frustumCulled=!1,v}const Pe=(e,t)=>Math.abs(e.share-t.share)>.1||Math.abs(e.sheet-t.sheet)>.2||Math.abs(e.low-t.low)>.2,Ee=1.6,Je=.7,Ke=new B(-9,-19);async function Ye(e,{compact:t=qe(),touch:v=Te}={}){const g=t?1728:3456,m=t?384:768,r=t?8:15,a=t?8:16,n=24;let s;try{s=await De(()=>new Worker(new URL("/hsl-3d/assets/clouds.worker-C_EQl-84.js",import.meta.url),{type:"module"}))}catch{s=We()}const f=new we(s,K,K,K);f.format=ge,f.wrapS=f.wrapT=f.wrapR=ke,f.minFilter=ne,f.magFilter=se,f.generateMipmaps=!0,f.unpackAlignment=1,f.needsUpdate=!0;const o=()=>new Ae(g,m,{depthBuffer:!1,magFilter:se,minFilter:ne,generateMipmaps:!0}),i={noise:{value:f},deck:{value:new H},matter:{value:new H},eye:{value:new B},drift:{value:new B},lamp:{value:new Se},tile:{value:new H},side:{value:n},last:{value:null},shift:{value:new B}},b=ce(Ve(t?36:64),i),$=ce(je,i),d=[o(),o()];await Ge(e,[b,$],le,d[0]);const l=new B,y=new B,k=new B,A=new B;let u=[],p=0,c=1,M=0,D,S=!0,R=!1,q=0;const _=v?10:0;let V=0,ue=0;const pe=()=>{var x;const h=R||(x=u[1])!=null&&x.back?7:S?4:1;return v?h>1?1:++ue%2:h},j=r*a,P=8;function me(h){var z;const x=l.clone(),{windX:w,windZ:F}=W.asked;h?A.set(0,0):(k.x!==w||k.y!==F)&&(A.x+=(k.x-w)*q,A.y+=(k.y-F)*q),k.set(w,F),l.copy(k).multiplyScalar(q).add(A).multiplyScalar(.001).add(Ke),h&&((z=u[0])==null||z.wind.add(l).sub(x))}function ye(){const h=p?u[1]:u[0];if(!h)return!1;const[x,w,F]=te();return h.deck!==W.asked&&Pe(h.deck,W.asked)||h.eye.distanceTo(y)>2||h.lamp[0]*x+h.lamp[1]*w+h.lamp[2]*F<.985}const te=()=>Y.sunRay.value[1]>-.07?Y.sunRay.value:$e.moonRay.value;function he(){const{share:h,sheet:x,low:w,high:F,thick:z,groups:T,ice:I}=W.asked;i.deck.value.set(w,F,h,x),i.matter.value.set(z,T,q/330,I),i.eye.value.copy(y),i.drift.value.copy(l);const L=te();i.lamp.value.set(...L),u[1]={back:R,eye:y.clone(),wind:l.clone(),low:w+.15,deck:W.asked,lamp:[...L]},R=!1;const C=u[0]??u[1];i.last.value=d[0].texture,i.shift.value.copy(C.wind).sub(l).add(y).sub(C.eye).divideScalar(n)}function oe(h,x,w,F,z,T,I){const L=d[1];L.texture.generateMipmaps=p===j+P-1,L.viewport.set((x+F*w)*g,z*m,T*w*g,I*m),L.scissor.copy(L.viewport),L.scissorTest=!0,i.tile.value.set(F,z,T,I);const C=e.getRenderTarget(),N=e.autoClear;e.autoClear=!1,e.setRenderTarget(L),e.render(h,le),e.setRenderTarget(C),e.autoClear=N}function ve(){if(p||he(),p<j)oe(b,0,J,p%r/r,Math.floor(p/r)/a,1/r,1/a);else{const h=p-j,x=i.lamp.value,w=x.y;x.y=Math.max(w,.1),oe($,J,1-J,0,h/P,1,1/P),x.y=w}++p<j+P||(p=0,S=!1,c=0,G.cloudNow.value=d[0].texture,G.cloudNext.value=d[1].texture,u[0]||(c=1,Q()))}function Q(){d.reverse(),u=[u[1]],V=q,G.cloudNow.value=G.cloudNext.value=d[0].texture}return function(x,w,F=!0){const z=(x-D)/1e3;D=x,q=x/1e3;const T=!(z>=0&&z<=3),I=Math.min(Math.max(z,0)||0,.5);if(T&&c<1&&(c=1,Q()),me(T),y.set(w.x,w.z).multiplyScalar(.001),c<1)c=Math.min(1,c+I/(u[1].back?Je:Ee)),c===1&&Q();else{(T||!S&&ye())&&(p=0,S=!0,R||(R=T&&u.length>0));const U=!F||!p&&!S&&q-V<_;for(let re=U?0:pe();re>0&&c===1;re--)ve()}u[0]&&(M=Math.min(1,M+I/.8));const[L,C=L]=c<1?u:[u[0]],N=C==null?void 0:C.low;if(!L){G.cloudBlend.value.y=O.cloudFrame.value.w=0;return}const ae=U=>[(y.x-U.eye.x-l.x+U.wind.x)/N,(y.y-U.eye.y-l.y+U.wind.y)/N];G.cloudDrift.value.set(...ae(L),...ae(C)),G.cloudWind.value.copy(y).sub(l).divideScalar(N);const X=G.cloudBlend.value;X.set(c*c*(3-2*c),M,2*N/ee,X.w);const E=u.at(c<1?1:0),Z=1/n,[,xe]=Y.sunRay.value;O.cloudFrame.value.set(.5-(E.eye.x+l.x-E.wind.x)*Z,.5-(E.eye.y+l.y-E.wind.y)*Z,Z*.001,M*Le.smoothstep(xe,0,.1)),O.cloudTurn.value=X.x}}export{Ye as createClouds};
