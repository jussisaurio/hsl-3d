import{cn as v,co as h,cp as y,ac as d,a8 as x,cq as g,an as q,g as b}from"./core-BeBOqBH0.js";import{m as k}from"./BufferGeometryUtils-OlBzXULk.js";import{h as w}from"./index-fZNi-tGK.js";import{d as z}from"./three-CkKr9rKU.js";import{b as M,s as S,c as A}from"./kauppatori-D4q3aOS4.js";import"./fleet-buffers-X_6k7_md.js";import"./street-strips-xeaxPStP.js";import"/hsl-3d/assets/data-c9e66b14965a84e475b0c229.js";import"./surface-B-QZI3vF.js";import"./carriage-materials-DrGggX4B.js";function Q(){const m=[];function l(e,o=0){e.deleteAttribute("uv"),e.setAttribute("finish",new q(new Float32Array(e.attributes.position.count).fill(o),1)),m.push(e)}function t(e,o,a,n=a,r=0){const s=new v(n/Math.SQRT2,a/Math.SQRT2,o,4);l(s.rotateY(Math.PI/4).translate(0,e+o/2,0),r)}function i(e,o,a,n,r,s,p=2,u=0,f=10){l(new g(1,f,Math.ceil(f*.68)).scale(n,r,s).rotateZ(u).translate(e,o,a),p)}t(-.24,.39,5.6),t(.15,.16,4.92),t(.31,.17,4.32),t(.48,.16,3.8),t(.64,.26,2.38),t(.9,.15,2.36,2.03),t(1.05,.14,2.05,2.05,1),t(1.19,1.56,1.86),t(2.75,.09,1.96),t(2.84,.17,1.98,2.16,1),t(3.01,.14,2.21),t(3.15,.22,2.12,1.47),t(3.37,.11,1.44,1.44,1),t(3.48,6.52,1.31,.72),t(10,.23,.72,.44),t(10.23,.1,.54,.54,1),i(0,10.76,0,.49,.49,.49,2,0,24),i(0,11.56,0,.234,.38,.175);for(const e of[-1,1]){i(.115*e,11.87,0,.085,.181,.086,2,-e*.39),i(.204*e,12.01,0,.109,.081,.09),i(.3*e,11.99,0,.081,.032,.041,3,-e*.34),i(.383*e,11.775,0,.159,.319,.086,2,-e*.87);for(let o=0;o<9;o++){const a=o/8;i(e*(.313+a*.42),11.62+a*.236,-.02,.067,.25+.087*a,.043,2,e*(.4+a*.53),8)}i(0,11.55,.16*e,.125,.165,.04,3);for(const o of[-1,1]){const a=e*1.68;l(new v(.076,.097,.58,10).translate(a,.93,o*1.68),1),i(a,1.247,o*1.68,.112,.112,.112,1);const n=[];for(let r=0;r<=12;r++){const s=r/6-1;n.push(new b(o*1.68,.824+.35*s*s,s*1.68))}if(e<0)for(const r of n)[r.x,r.z]=[r.z,r.x];l(new h(new y(n),16,.018,5,!1),1)}}const c=new d(k(m),new x({uniforms:{daylight:z,...A},vertexShader:`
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
 ${M}
 ${S}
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
}`}));return c.name="Keisarinnankivi",c.position.set(856.37,w(856.37,739.4),739.4),c.rotation.y=.046,c.layers.enable(1),c}export{Q as memorial};
