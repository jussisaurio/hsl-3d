import{a8 as W,cA as $,an as H,cC as E,aW as J,D as K,cD as Q,cj as T,cu as X,ac as Y}from"./core-Dw9skMP8.js";import{a7 as O,b6 as Z,a6 as tt,h as D}from"./index-BOexdHbE.js";import{s as et,b as at,c as ot}from"./kauppatori-BvHKKPJq.js";import{d as R,b as nt}from"./three-BaNCZ3QB.js";import{t as _}from"./street-strips-DtaqybPs.js";import"./fleet-buffers-DvJ3di5k.js";import"/hsl-3d/assets/data-9699b511ff91c616d4b2f4c7.js";import"./surface-pO7-YlmH.js";import"./carriage-materials-DDEOH7pK.js";const st=Object.freeze({plaster:0,rubble:1,brick:2,panel:3,boards:4,slats:5,metal:6,blank:7}),it=(t,e)=>Math.floor(t/2**O[e][0])%O[e][1],{plaster:zt,rubble:At,brick:St,panel:Ct,boards:It,slats:Bt,metal:Ft,blank:Pt}=st;function rt(t,e,f){const r=t[e+23]%2048;if(r<512)return;const u=r%16,n=Math.floor(r/16)%16,l=Math.floor(r/256)%2,m=Math.floor(r/512),c=t[e+4],d=t[e+5],a=t[e+12],o=t[e+13],s=t[e+14],i=t[e+16],p=t[e+17],h=(t[e+6]-i*p)/2,v=o-1-l;if(v<1)return;const w=Math.min(p-.24,m===1?2.5:3.1);for(let y=u;y<i;y+=n){const g=h+(y+.5)*p;f(t[e]+c*g,t[e+2]+a+s,t[e+1]+d*g,v*16+m,d,-c,w,s)}}const S=115,x=1.05;function lt(){const t=[],e=[],f=[];function r(n,l,m,c,d,a,o){for(let s=0;s<3;s++)for(const i of[-1,1]){const p=[0,0,0],h=t.length/3;p[s]=i;for(const[v,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const y=[...p];y[(s+1)%3]=v*i,y[(s+2)%3]=w,t.push(n+y[0]*c/2,l+y[1]*d/2,m+y[2]*a/2),e.push(...p,o)}f.push(h,h+1,h+2,h,h+2,h+3)}}r(0,-.04,x/2,1,.13,x,0),r(0,.53,x-.035,.985,.9,.03,1),r(0,1,x-.035,.995,.045,.06,2);for(const n of[-1,1])r(n*.489,.53,x/2,.012,.9,x-.06,1),r(n*.489,1,x/2,.02,.045,x,2);const u=new $;return u.setAttribute("position",new H(t,3)),u.setAttribute("face",new E(e,4)),u.setIndex(f),u}let ct;const ft=t=>ct??(ct=new W({transparent:!0,uniforms:{grain:t,daylight:R,candles:Z,...ot},vertexShader:`
attribute vec4 anchor,span,paint,face;
varying vec3 pos,N,local;
flat varying vec4 finish;
flat varying vec2 kind;
void main(){
vec3 center=(modelMatrix*vec4(anchor.xyz,1.)).xyz;
vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
float range=length(cameraPosition-center);

float near=1.-smoothstep(60.,108.,range);
if(near<=0.||dot(cameraPosition-center,n)<-.1){gl_Position=vec4(2.,2.,2.,1.);return;}
local=position*vec3(span.z,1.,1.);
pos=center+r*local.x+n*(.011+max(0.,local.z)*near);
pos.y+=local.y;
N=r*face.x+n*face.z;
N.y=face.y;
finish=paint;kind=vec2(face.w,anchor.w);
gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float candles;
uniform sampler2D grain;
varying vec3 pos,N,local;
flat varying vec4 finish;
flat varying vec2 kind;
    ${et}
    ${at}
float cover(float x,float radius,float w){return clamp((radius-abs(x))/max(w,.002)+.5,0.,1.);}
void main(){
vec3 eye=cameraPosition-pos,n=normalize(N)*(gl_FrontFacing?1.:-1.);
float sun=daylight?exposureAt(pos,n,1.)*max(0.,dot(n,sunVector)):0.;
vec3 light=daylight?vec3(.62,.70,.80)+sun*vec3(.68,.57,.42):vec3(.20,.26,.40);
float u=local.x+local.z,aa=max(.002,fwidth(u)),alpha=1.;
bool iron=kind.y<1.5,glass=kind.y>2.5;
vec3 color=vec3(.70,.685,.64);
if(kind.x==0.)color*=.92+.16*(texture2D(grain,vec2(u,local.z)*.42).r-.5);
else if(iron){
color=vec3(.055,.06,.065);
if(kind.x==1.){
float y=local.y-.08;
float bars=cover((fract(u/.115)-.5)*.115,.009,aa);
bars=max(bars,cover(length(vec2((fract(u/.46)-.5)*.46,y-.55))-.15,.012,aa));
bars=max(bars,max(cover(y-.03,.018,aa),cover(y-.80,.014,aa)));
alpha=mix(bars,.30,smoothstep(.05,.10,aa));
}
}else if(kind.x==2.)color=glass?vec3(.42,.44,.46):vec3(.22,.24,.25);
else if(glass){
color=vec3(.34,.44,.48);
alpha=.5+.4*cover((fract(u/.9)-.5)*.9,.018,aa);
}else{

float rib=finish.w>.5?(fract(u*9.)-.5)*(1.-smoothstep(.03,.09,aa)):0.;
color=finish.rgb*(1.+.22*rib);
}
if(!iron||kind.x==0.)color*=(.80+.20*smoothstep(0.,.9,local.z))*(1.+.42*min(0.,n.y));

color*=n.y<-.5?(daylight?vec3(.44,.42,.38):vec3(.30,.20,.13)):light;
if(glass&&kind.x>.5){
vec3 view=normalize(eye);
float angle=1.-max(0.,dot(view,n));
color+=horizonColor(reflect(-view,n))*(.10+.5*angle*angle*angle)*(daylight?1.:.5);
}

if(candles>.5&&fract(finish.w*37.)>.62&&kind.x==1.){
float x=fract(u/.21)-.5,hang=.86-.09*abs(sin(u*2.6));
float bulb=length(vec2(x*.21,local.y-hang));
float glow=smoothstep(.02,.006,bulb)+(daylight?0.:.30*exp(-bulb*26.));
color+=vec3(1.,.70,.32)*glow*(daylight?.4:1.6);
alpha=max(alpha,min(1.,glow));
}
#ifdef SNOW
if(!iron||kind.x!=1.)color=snowCap(color,eye);
#endif
if(alpha<.02)discard;
gl_FragColor=vec4(airlight(eye,color),alpha);
}`}));let pt;const ut=()=>pt??(pt=new W({transparent:!0,depthWrite:!1,side:K,blending:J,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-3e3,uniforms:{daylight:R},vertexShader:`
attribute vec4 anchor,span,paint;
varying vec3 at;
flat varying vec4 tint;
void main(){
vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
vec3 p=anchor.xyz+r*position.x*(anchor.w+6.4)+n*position.y*4.6;
p.y+=.05+span.z*position.x*(anchor.w+6.4)+span.w*position.y*4.6;
at=vec3(position.x*(anchor.w+6.4),position.y*4.6,anchor.w*.5);
vec4 world=modelMatrix*vec4(p,1.);
tint=paint*(1.-smoothstep(70.,${S}.,length(cameraPosition-world.xyz)));
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform bool daylight;
varying vec3 at;
flat varying vec4 tint;
void main(){

float fan=at.z+at.y*.36,edge=.22+at.y*.42;
float across=1.-smoothstep(fan-edge,fan+edge,abs(at.x));
float along=smoothstep(-.3,.5,at.y)*exp(-at.y*.40)*(1.-smoothstep(2.6,4.6,at.y));
gl_FragColor=vec4(daylight?vec3(0.):tint.rgb*across*along,1.);
}`})),M=t=>t-Math.floor(t);function j(t,e,f){t=M(t*.1031),e=M(e*.103),f=M(f*.0973);const r=t*(e+33.33)+e*(f+33.33)+f*(t+33.33);return M((t+e+2*r)*(f+r))}function ht(t,e,f){const r=t[e+22];if(!t[e+12]||!it(r,"shops")||t[e+21]>1)return;const n=t[e+16],l=t[e+17],m=l*(n%2?1:2),c=Math.round(n*l/m),d=(t[e+6]-n*l)/2,a=t[e+4],o=t[e+5],s=t[e+3],i=Math.floor(M(s*7.7)*Math.min(c,6));for(let p=0;p<c;p++){if(j(p,-1,s*211)<.12)continue;const h=c>1&&((p-i)%6+6)%6===0,v=d+(p+.5)*m,w=j(p+17,16,s*211+17);f(t[e]+a*v,t[e+1]+o*v,o,-a,h?1.2:m-1,w)}}function G(t,e,f,r,u=0){let n,l;function m(d){const a=e(),o=new Q(new Float32Array(d*12),12);o.setUsage(T);for(const[s,i]of["anchor","span","paint"].entries())a.setAttribute(i,new X(o,4,s*4));n?(o.array.set(l.array),n.geometry.dispose(),n.geometry=a):(n=new Y(a,f),n.frustumCulled=!1,n.name=r,n.renderOrder=u,t.group.add(n)),l=o}let c=0;return{get mesh(){return n},start(){c=0},push(...d){(!l||c===l.array.length)&&m(c?c/6:96),l.array.set(d,c),c+=12},finish(){n&&(n.visible=c>0,n.geometry.instanceCount=c/12,c&&(l.clearUpdateRanges(),l.addUpdateRange(0,c),l.needsUpdate=!0))}}}const dt=()=>{const t=new $;return t.setAttribute("position",new H([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),t.setIndex([0,1,2,0,2,3]),t};function Dt(t){const e=G(t,lt,ft(t.ground.material.uniforms.grain),"Balconies"),f=G(t,dt,ut(),"Shop light",.75),r=[];t.tables&&r.push([t.tables.walls.image.data,0,0]),t.frames&&r.push([t.frames.image.data,t.x*_,t.y*_]);let u=1/0,n=1/0,l=1/0;function m(){e.start(),f.start();for(const[a,o,s]of r)for(let i=0;i<a.length;i+=tt){const p=a[i+6];if(p<2.1)continue;const h=u-o-a[i]-a[i+4]*p*.5,v=l-s-a[i+1]-a[i+5]*p*.5,w=a[i+5],y=-a[i+4];h*h+v*v>(S+p*.5)**2||h*w+v*y<-13||(rt(a,i,(g,b,z,A,F,I,C,B)=>{const P=(u-o-g)**2+(l-s-z)**2,U=a[i+3],L=M(U*47),V=L>.5?[0,1,2].map(k=>a[i+8+k]*.3+[.93,.92,.88][k]*.7):L>.25?[.52,.62,.66]:[.72,.56,.4];for(let k=0,q=A>>4;k<q;k++){const N=b+k*B;P+(n-N)**2<S*S&&e.push(g+o,N,z+s,A&15,F,I,C,B,...V,M(U*91+k*.37+g*.13))}}),ht(a,i,(g,b,z,A,F,I)=>{if(g+=o,b+=s,(u-g)**2+(l-b)**2>S*S)return;const C=D(g,b),B=D(g+A,b-z)-C,P=D(g+z,b+A)-C;f.push(g,C+.1,b,F,z,A,B,P,.62,.36+I*.08,.15+I*.1,1)}))}e.finish(),f.finish()}function c(a){const o=a.position;(o.x-u)**2+(o.y-n)**2+(o.z-l)**2>12**2&&({x:u,y:n,z:l}=o,m()),d(!0)}function d(a){const{mesh:o}=e,s=f.mesh;o&&(o.visible=a&&o.geometry.instanceCount>0),s&&(s.visible=a&&nt()&&s.geometry.instanceCount>0)}return{update:c,hide:()=>d(!1),dispose(){var a,o;(a=e.mesh)==null||a.geometry.dispose(),(o=f.mesh)==null||o.geometry.dispose()}}}export{j as wallHash,Dt as wallProps};
