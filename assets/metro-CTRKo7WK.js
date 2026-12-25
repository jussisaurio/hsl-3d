import{co as T,M as q,ck as D,b as H,cl as W,aa as F,an as A,a8 as I,D as O,ac as X}from"./core-BRgaDBVu.js";import{m as C}from"./metro-DR5HdY39.js";import{af as L,ag as Y,ac as Z,ah as G,ai as _,aj as $,ak as N,al as U,am as E,an as P,ao as J,ap as K,aq as Q,ar as tt}from"./index-ePLOd-06.js";import{b as V}from"./coach-BDmE-_2G.js";import{b as j}from"./vehicle-datum-B3h6v1bo.js";import{i as et,n as ot}from"./fleet-buffers-DwHHJqy_.js";import{b as at}from"./metro-model-DQZVBCxB.js";import{e as st,f as nt,k as rt,h as B}from"./kauppatori-CfBR31vg.js";import{b as ct}from"./three-DWl1UGjk.js";import"/hsl-3d/assets/data-9ec3210260ed36881fab2177.js";import"./portrait-sheet-BYQeQoC4.js";import"./face-shape-hNAYFYEM.js";import"./vehicle-model-BKjcX7VK.js";import"./commuters-DfBuLz5X.js";const c={ballast:0,concrete:1,steel:2,guard:3,grass:4},M=(v,l,y)=>[v.x-v.az*l,v.y+y,v.z+v.ax*l];function it(v,l){const y=P(v,l,[0,0]),b=P(v,l+1,[0,0]),z=b[0]-y[0],d=b[1]-y[1],u=Math.hypot(z,d)||1;return{x:y[0],z:y[1],ax:z/u,az:d/u,y:J(y[0]),s:l}}function ft(){const v=[],l=[],y=[];function b(u,x,s,i,n,t,e,r,g){v.push(...u,...x,...s,...s,...x,...i),l.push(t,r,e,r,t,g,t,g,e,r,e,g);for(let f=0;f<6;f++)y.push(n)}function z(u,x,s,i,n,t,e,r,g=c.concrete){const f=(m,o,a)=>[u+(i*r*a-n*t*m)/2,x+e*o,s+(n*r*a+i*t*m)/2];for(const[m,o]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=m?[m,m]:[-o,o],p=m?[m,-m]:[o,o];b(f(a[0],0,a[1]),f(p[0],0,p[1]),f(a[0],1,a[1]),f(p[0],1,p[1]),g,0,m?r:t,0,e)}b(f(1,1,-1),f(1,1,1),f(-1,1,-1),f(-1,1,1),g,0,r,0,t)}for(const u of G){const x=[];for(let i=6;i<u.length-6;i+=10)x.push(it(u,i));const s=(i,n,t)=>{const e=M(i,n,0);return t?M(i,n,-1.5):(e[1]=Math.min(e[1]-.3,B(e[0],e[2])-.3),e)};for(let i=1;i<x.length;i++){const n=x[i-1],t=x[i];if(Math.max(n.x,t.x)<_)continue;const e=$(n.x,t.x),r=(o,a,p,h,k,w=o,S=p)=>b(M(n,o,a),M(t,o,a),M(n,p,h),M(t,p,h),k,n.s,t.s,w,S);r(2.15,-.2,-2.15,-.2,c.ballast);for(const o of[-.762,.762])r(o+.036,0,o-.036,0,c.steel),r(o+.036,-.17,o+.036,0,c.steel),r(o-.036,0,o-.036,-.17,c.steel);r(1.68,.12,1.54,.12,c.guard),r(1.68,-.2,1.68,.12,c.guard),r(1.54,.12,1.54,-.12,c.guard);for(const o of[2.15,-2.15]){const a=o*(e?1:2.1),p=s(n,a,e),h=s(t,a,e),k=[M(n,o,-.2),M(t,o,-.2)];o>0?b(p,h,k[0],k[1],e?c.concrete:c.grass,n.s,t.s,0,1.4):b(k[0],k[1],p,h,e?c.concrete:c.grass,n.s,t.s,0,1.4)}if(!e){for(const[o,a]of[[n,x[i-2]],[t,x[i+1]]])a&&$(a.x,o.x)&&b(s(o,4.515,!1),s(o,-4.515,!1),M(o,2.15,-.2),M(o,-2.15,-.2),c.concrete,0,9,0,4);continue}if(r(-2.15,-1.5,2.15,-1.5,c.concrete),r(2.15,-.2,2.15,.75,c.concrete),r(2.15,.75,1.95,.75,c.concrete),r(1.95,.75,1.95,-.2,c.concrete),i%4||u!==G[0])continue;const[g,,f]=M(n,-2,0),m=Math.min(B(g,f),.5)-3;z(g,n.y-2.3,f,n.ax,n.az,7.4,.8,1.8),z(g,m,f,n.ax,n.az,3.6,n.y-2.3-m,1.3)}}const d=new F;return d.setAttribute("position",new A(v,3)),d.setAttribute("uv",new A(l,2)),d.setAttribute("kind",new A(y,1)),d.computeVertexNormals(),d.computeBoundingSphere(),d}function lt(){const v=new I({uniforms:{daylight:ct,...rt},side:O,vertexShader:`
attribute float kind;
flat varying float k;varying vec3 p,N;varying vec2 at;
void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
uniform bool daylight;
flat varying float k;varying vec3 p,N;varying vec2 at;
    ${st}
    ${nt}
float cellHash(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
void main(){
vec3 n=normalize(N),eye=cameraPosition-p,v=normalize(eye);
if(dot(n,v)<0.)n=-n;
vec2 aa=max(vec2(.001),fwidth(at));
float fine=1.-smoothstep(.04,.2,max(aa.x,aa.y));
float stones=mix(.5,cellHash(floor(at*14.)),fine);
vec3 c=vec3(.40,.375,.345)*(.72+.5*stones);
if(k==${c.ballast}.){

float tie=abs(fract(at.x/.65)-.5)*.65;
float cover=(1.-smoothstep(.12,.12+aa.x,tie))*(1.-smoothstep(1.2,1.22+aa.y,abs(at.y)));
cover=mix(.38*step(abs(at.y),1.2),cover,1.-smoothstep(.15,.5,aa.x));
c=mix(c*(1.-.25*(1.-smoothstep(.5,1.,abs(abs(at.y)-.76)))),vec3(.56,.55,.525),cover);
}else if(k==${c.concrete}.){
float stain=.5+.5*sin(at.x*1.7+2.*sin(at.x*.37));
c=vec3(.60,.595,.575)*(.9+.08*stain-.06*stones);
c*=1.-.35*(1.-smoothstep(.01,.012+aa.x,abs(fract(at.x/12.)-.5)*12.))*fine;
}else if(k==${c.steel}.)c=n.y>.5?vec3(.68,.69,.7):vec3(.33,.22,.16);
else if(k==${c.guard}.)c=vec3(.60,.50,.23);
else if(k==${c.grass}.)c=mix(vec3(.27,.30,.17),vec3(.40,.37,.27),stones*.2+.25+.2*sin(at.x*.21))*(daylight?1.:1.5);
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 light=daylight?vec3(.62,.70,.79)*(.82+.18*n.y)+sun*vec3(.66,.55,.42):vec3(.25,.31,.44)*(.8+.3*n.y);
c*=light;
if(k==${c.steel}.&&n.y>.5)c=mix(c,horizonColor(reflect(-v,n)),.35);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),l=new X(ft(),v);return l.name="Surface metro track",l.layers.enable(1),l}const R=24;async function St({scene:v,renderer:l,camera:y,paint:b,link:z}){const d=lt(),u=[];for(const t of[!1,!0]){await L();const e=new T(et(at(t).body),b,R);Y(e,"train",t),e.frustumCulled=!1,e.setMatrixAt(0,new q),e.count=1,u.push(e)}if(!Z.titled){const t=new D;t.add(d,...u),await Promise.resolve(z(t)).catch(()=>{});const e=new H(4,4,{samples:l.sceneSamples||0});d.frustumCulled=!1;for(const r of[d,...u]){await L();const g=l.getRenderTarget();l.setRenderTarget(e),l.render(r,y),l.setRenderTarget(g)}e.dispose(),d.frustumCulled=!0}for(const t of u)t.count=0;v.add(d,...u);const x=new W,s={x:0,y:0,z:0,yaw:0,offsets:[0,0,0,0],grades:[0,0,0,0]},i=({track:t,s:e})=>K(t,Math.min(t.length-40,Math.max(40,e)),s);Q.metro=(t,e,r,g)=>{const f=N(t);if(!f)return null;i(f);const m=Math.sin(s.yaw),o=Math.cos(s.yaw);return tt(C,g,r,({x:a,y:p,z:h})=>{const k=a+V(C.rail,s.offsets,h);return{x:s.x-t.x+k*o+h*m,y:p+s.y+j+V(C.rail,s.grades,h)-e,z:s.z-t.z+h*o-k*m}})};function n(t,e,r,g,f,m){const o=ot(e);for(const a of u)a.count=0,a.position.copy(o);for(const a of t){if(a.mode!=="metro")continue;const p=N(a);if(a.surfaced=!!p,!p||r>=4e3)continue;i(p);const h=a===f?m:u[+(Math.hypot(s.x-e.x,s.z-e.z,e.y-s.y)<330)];if(h.count>=R)continue;x.position.set(s.x,s.y+j,s.z).sub(o),x.rotation.y=s.yaw,x.updateMatrix();const{offsets:k,grades:w,lineCode:S}=h.geometry.attributes;k.setXYZW(h.count,...s.offsets),w.setXYZW(h.count,...s.grades),U(S,h.count,a.line,!1,a===f),h.setMatrixAt(h.count++,x.matrix),$(s.x)||g(s)}for(const a of u)a.visible=a.count>0,a.count&&E(a)}return{draw:n,track:d}}export{St as metroLine,ft as trackGeometry};
