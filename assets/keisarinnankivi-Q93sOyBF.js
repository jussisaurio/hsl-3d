import{ct as v,ah as w,af as z,F as k,V as q}from"./core-ChOuTcgi.js";import{m as M}from"./BufferGeometryUtils-1v_JjjYa.js";import{T as S,U as F,t as A}from"./index-CsrdqJAD.js";import{b as C,e as G,f as N,h as T}from"./kauppatori-CFjjepqL.js";import{b as L}from"./three-Dj-6U9jR.js";import{g as R}from"./broad-list-uRrbIZsR.js";import{T as V,C as j,S as P}from"./shapes-D_QORfYP.js";import"./vehicle-datum-Cws8wCYW.js";import"./card-only-RD6dG7wJ.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function H(){const l=[];function m(t,a=0){t.deleteAttribute("uv"),t.setAttribute("finish",new k(new Float32Array(t.attributes.position.count).fill(a),1)),l.push(t)}function e(t,a,o,s=o,i=0){const c=new v(s/Math.SQRT2,o/Math.SQRT2,a,4);m(c.rotateY(Math.PI/4).translate(0,t+a/2,0),i)}function r(t,a,o,s,i,c,g=2,b=0,h=10){m(new P(1,h,Math.ceil(h*.68)).scale(s,i,c).rotateZ(b).translate(t,a,o),g)}e(-.24,.39,5.6),e(.15,.16,4.92),e(.31,.17,4.32),e(.48,.16,3.8),e(.64,.26,2.38),e(.9,.15,2.36,2.03),e(1.05,.14,2.05,2.05,1),e(1.19,1.56,1.86),e(2.75,.09,1.96),e(2.84,.17,1.98,2.16,1),e(3.01,.14,2.21),e(3.15,.22,2.12,1.47),e(3.37,.11,1.44,1.44,1),e(3.48,6.52,1.31,.72),e(10,.23,.72,.44),e(10.23,.1,.54,.54,1),r(0,10.76,0,.49,.49,.49,2,0,24),r(0,11.56,0,.234,.38,.175);for(const t of[-1,1]){r(.115*t,11.87,0,.085,.181,.086,2,-t*.39),r(.204*t,12.01,0,.109,.081,.09),r(.3*t,11.99,0,.081,.032,.041,3,-t*.34),r(.383*t,11.775,0,.159,.319,.086,2,-t*.87);for(let a=0;a<9;a++){const o=a/8;r(t*(.313+o*.42),11.62+o*.236,-.02,.067,.25+.087*o,.043,2,t*(.4+o*.53),8)}r(0,11.55,.16*t,.125,.165,.04,3);for(const a of[-1,1]){const o=t*1.68;m(new v(.076,.097,.58,10).translate(o,.93,a*1.68),1),r(o,1.247,a*1.68,.112,.112,.112,1);const s=[];for(let i=0;i<=12;i++){const c=i/6-1;s.push(new q(a*1.68,.824+.35*c*c,c*1.68))}if(t<0)for(const i of s)[i.x,i.z]=[i.z,i.x];m(new V(new j(s),16,.018,5,!1),1)}}const f=M(l),y=R(f.attributes.position.array,f.index.array),n=new w(f,new z({uniforms:{daylight:L,...N},vertexShader:`
attribute float finish;
varying vec3 p,n,q;
flat varying float k;
void main(){
k=finish;q=position;
p=(modelMatrix*vec4(position,1.)).xyz;
n=mat3(modelMatrix)*normal;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 p,n,q;
flat varying float k;
 ${C}
 ${G}
float fleck(vec3 v){
v=fract(v*vec3(.1031,.11369,.13787));
v+=dot(v,v.yzx+19.19);
return fract((v.x+v.y)*v.z)-.5;
}
void main(){
vec3 N=normalize(n),eye=cameraPosition-p;
float sun=daylight?max(dot(N,sunVector),0.)*exposureAt(p,N,1.):0.;
float spec=pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),31.);
vec3 c=k<.5?vec3(.643,.45,.399):k<1.5?vec3(.212,.21,.205):k<2.5?vec3(.227,.282,.242):vec3(.876,.623,.22);
if(k<.5){
float m=length(eye);
c*=1.+.27*fleck(floor(q*22.))*(1.-smoothstep(20.,57.,m))+.52*fleck(floor(q*109.))*(1.-smoothstep(6.,19.,m));
c*=.81+.19*smoothstep(.0,.22,abs(q.y-2.75));
}
if(k==1.&&q.y>1.05&&q.y<3.01&&max(abs(q.x),abs(q.z))<1.13)
c*=1.24+.32*cos((q.x+q.z)*58.);
if(daylight)c=c*(.588+.15*N.y+.54*sun)+spec*sun*(k<.5?.083:.62);
else c*=vec3(.39,.415,.518)+vec3(.684,.368,.134)*max(.0,dot(N,normalize(vec3(.44,-.54,.8))))*(.54+.46*exp(-abs(q.y-4.)*.2));
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));n.name="Keisarinnankivi",n.onBeforeRender=(t,a,o)=>f.setDrawRange(0,o.isOrthographicCamera?1/0:S(y,o.position.distanceTo(n.position),.5*F(t).height*o.projectionMatrix.elements[5])),n.position.set(856.37,T(856.37,739.4),739.4),n.rotation.y=.046,n.layers.enable(1);const{x:u,y:d,z:x}=n.position,p=n.rotation.y;return A([{x:u,y:d,z:x,c:Math.cos(p),s:-Math.sin(p),boxes:[{x:0,z:0,halfLength:2.8,halfDepth:2.8}]}]),n}export{H as memorial};
