import{af as G,cv as $,F as R,cz as V,a_ as q,D as J,cy as K,co as Q,cx as X,ah as Y}from"./core-ChOuTcgi.js";import{d as N,t as O,e as Z,b as ee,f as ae,h as D}from"./kauppatori-CFjjepqL.js";import{b as te,s as oe}from"./wall-layout-gEXJNPxz.js";import{aE as T,aF as ne}from"./index-CsrdqJAD.js";import{b as W,e as ie}from"./three-Dj-6U9jR.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const k=115,y=1.05;function se(){const e=[],a=[],i=[];function s(o,r,d,f,h,t,n){for(let c=0;c<3;c++)for(const l of[-1,1]){const m=[0,0,0],u=e.length/3;m[c]=l;for(const[A,C]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const x=[...m];x[(c+1)%3]=A*l,x[(c+2)%3]=C,e.push(o+x[0]*f/2,r+x[1]*h/2,d+x[2]*t/2),a.push(...m,n)}i.push(u,u+1,u+2,u,u+2,u+3)}}s(0,-.04,y/2,1,.13,y,0),s(0,.53,y-.035,.985,.9,.03,1),s(0,1,y-.035,.995,.045,.06,2);for(const o of[-1,1])s(o*.489,.53,y/2,.012,.9,y-.06,1),s(o*.489,1,y/2,.02,.045,y,2);const p=new $;return p.setAttribute("position",new R(e,3)),p.setAttribute("face",new V(a,4)),p.setIndex(i),p}let re;const le=e=>re??(re=new G({transparent:!0,uniforms:{grain:e,daylight:W,rooms:T,...ae},vertexShader:`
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
uniform vec4 rooms;
uniform sampler2D grain;
varying vec3 pos,N,local;
flat varying vec4 finish;
flat varying vec2 kind;
    ${Z}
    ${ee}
float cover(float x,float radius,float w){return clamp((radius-abs(x))/max(w,.002)+.5,0.,1.);}
void main(){
vec3 eye=cameraPosition-pos,n=normalize(N)*(gl_FrontFacing?1.:-1.);
float sun=daylight?exposureAt(pos,n,1.)*max(0.,dot(n,sunVector)):0.;
vec3 light=daylight?skyTone+sun*sunTone:vec3(.20,.26,.40);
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

if(rooms.x==1.&&fract(finish.w*37.)>.62&&kind.x==1.){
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
}`}));let ce;const fe=()=>ce??(ce=new G({transparent:!0,depthWrite:!1,side:J,forceSinglePass:!0,blending:q,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-3e3,uniforms:{daylight:W},vertexShader:`
attribute vec4 anchor,span,paint;
varying vec3 at;
flat varying vec4 tint;
void main(){
vec3 n=vec3(span.x,0.,span.y),r=vec3(span.y,0.,-span.x);
vec3 p=anchor.xyz+r*position.x*(anchor.w+6.4)+n*position.y*4.6;
p.y+=.05+span.z*position.x*(anchor.w+6.4)+span.w*position.y*4.6;
at=vec3(position.x*(anchor.w+6.4),position.y*4.6,anchor.w*.5);
vec4 world=modelMatrix*vec4(p,1.);
tint=paint*(1.-smoothstep(70.,${k}.,length(cameraPosition-world.xyz)));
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
}`})),S=e=>e-Math.floor(e);function pe(e,a,i){e=S(e*.1031),a=S(a*.103),i=S(i*.0973);const s=e*(a+33.33)+a*(i+33.33)+i*(e+33.33);return S((e+a+2*s)*(i+s))}function he(e,a,i){const s=e[a+17],p=(e[a+6]-e[a+16]*s)/2,o=e[a+4],r=e[a+5];oe(e,a,(d,f,h,t)=>{if(h||!(T.value[3]>>f&1))return;const n=p+(d+t/2)*s;i(e[a]+o*n,e[a+1]+r*n,r,-o,t*s-1,pe(d+17,16,e[a+3]*211+17))})}function j(e,a,i,s,p){let o,r;function d(h){const t=a(),n=new K(new Float32Array(h*12),12);n.setUsage(Q);for(const[c,l]of["anchor","span","paint"].entries())t.setAttribute(l,new X(n,4,c*4));o?(n.array.set(r.array),o.geometry.dispose(),o.geometry=t):(o=new Y(t,i),o.frustumCulled=!1,o.name=s,o.renderOrder=p,e.group.add(o)),r=n}d(96),o.visible=!1;let f=0;return{get mesh(){return o},start(){f=0},push(...h){f===r.array.length&&d(f/6),r.array.set(h,f),f+=12},finish(){o.visible=f>0,o.geometry.instanceCount=f/12,f&&(r.clearUpdateRanges(),r.addUpdateRange(0,f),r.needsUpdate=!0)}}}const ue=()=>{const e=new $;return e.setAttribute("position",new R([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setIndex([0,1,2,0,2,3]),e};function Ae(e){const a=j(e,se,le(e.ground.material.uniforms.grain),"Balconies",N.balconies),i=j(e,ue,fe(),"Shop light",N.shopLight),s=[];e.tables&&s.push([e.tables.walls.userData.walls,0,0]),e.frames&&s.push([e.frames.userData.walls,e.x*O,e.y*O]);let p=1/0,o=1/0,r=1/0;function d(){a.start(),i.start();for(const[t,n,c]of s)for(let l=0;l<t.length;l+=ne){const m=t[l+6];if(m<2.1)continue;const u=p-n-t[l]-t[l+4]*m*.5,A=r-c-t[l+1]-t[l+5]*m*.5,C=t[l+5],x=-t[l+4];u*u+A*A>(k+m*.5)**2||u*C+A*x<-13||(te(t,l,(g,v,w,z,P,F,M,I)=>{const B=(p-n-g)**2+(r-c-w)**2,L=t[l+3],U=S(L*47),E=U>.5?[0,1,2].map(b=>t[l+8+b]*.3+[.93,.92,.88][b]*.7):U>.25?[.52,.62,.66]:[.72,.56,.4];for(let b=0,H=z>>4;b<H;b++){const _=v+b*I;B+(o-_)**2<k*k&&a.push(g+n,_,w+c,z&15,P,F,M,I,...E,S(L*91+b*.37+g*.13))}}),he(t,l,(g,v,w,z,P,F)=>{if(g+=n,v+=c,(p-g)**2+(r-v)**2>k*k)return;const M=D(g,v),I=D(g+z,v-w)-M,B=D(g+w,v+z)-M;i.push(g,M+.1,v,P,w,z,I,B,.62,.36+F*.08,.15+F*.1,1)}))}a.finish(),i.finish()}function f(t){const n=t.position;(n.x-p)**2+(n.y-o)**2+(n.z-r)**2>12**2&&({x:p,y:o,z:r}=n,d()),h(!0)}function h(t){const{mesh:n}=a,c=i.mesh;n&&(n.visible=t&&n.geometry.instanceCount>0),c&&(c.visible=t&&ie()&&c.geometry.instanceCount>0)}return{update:f,hide:()=>h(!1),dispose(){a.mesh.geometry.dispose(),i.mesh.geometry.dispose()}}}export{pe as wallHash,Ae as wallProps};
