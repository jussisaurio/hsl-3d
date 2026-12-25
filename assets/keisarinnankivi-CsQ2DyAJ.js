import{cs as v,ah as g,af as b,F as z,V as k}from"./core-sJdwnwAa.js";import{m as q}from"./BufferGeometryUtils-CzUI4CAw.js";import{L as w}from"./index-CZoDM8_D.js";import{b as M,d as S,e as A,h as G}from"./kauppatori-Bg1SxNCW.js";import{b as L}from"./three-BCFa43L4.js";import{T as N,C,S as F}from"./shapes-CLeprYtF.js";import"./large-parts-EDdkbuuV.js";import"./card-only-BB7kUKy5.js";import"./vehicle-datum-BL1Nox2Y.js";import"/hsl-3d/assets/data-34cfa18f25affaee6d1586a9.js";import"./portrait-sheet-Ccc1iTSu.js";import"./face-shape-hNAYFYEM.js";function U(){const l=[];function m(t,o=0){t.deleteAttribute("uv"),t.setAttribute("finish",new z(new Float32Array(t.attributes.position.count).fill(o),1)),l.push(t)}function e(t,o,a,s=a,r=0){const c=new v(s/Math.SQRT2,a/Math.SQRT2,o,4);m(c.rotateY(Math.PI/4).translate(0,t+o/2,0),r)}function i(t,o,a,s,r,c,d=2,x=0,p=10){m(new F(1,p,Math.ceil(p*.68)).scale(s,r,c).rotateZ(x).translate(t,o,a),d)}e(-.24,.39,5.6),e(.15,.16,4.92),e(.31,.17,4.32),e(.48,.16,3.8),e(.64,.26,2.38),e(.9,.15,2.36,2.03),e(1.05,.14,2.05,2.05,1),e(1.19,1.56,1.86),e(2.75,.09,1.96),e(2.84,.17,1.98,2.16,1),e(3.01,.14,2.21),e(3.15,.22,2.12,1.47),e(3.37,.11,1.44,1.44,1),e(3.48,6.52,1.31,.72),e(10,.23,.72,.44),e(10.23,.1,.54,.54,1),i(0,10.76,0,.49,.49,.49,2,0,24),i(0,11.56,0,.234,.38,.175);for(const t of[-1,1]){i(.115*t,11.87,0,.085,.181,.086,2,-t*.39),i(.204*t,12.01,0,.109,.081,.09),i(.3*t,11.99,0,.081,.032,.041,3,-t*.34),i(.383*t,11.775,0,.159,.319,.086,2,-t*.87);for(let o=0;o<9;o++){const a=o/8;i(t*(.313+a*.42),11.62+a*.236,-.02,.067,.25+.087*a,.043,2,t*(.4+a*.53),8)}i(0,11.55,.16*t,.125,.165,.04,3);for(const o of[-1,1]){const a=t*1.68;m(new v(.076,.097,.58,10).translate(a,.93,o*1.68),1),i(a,1.247,o*1.68,.112,.112,.112,1);const s=[];for(let r=0;r<=12;r++){const c=r/6-1;s.push(new k(o*1.68,.824+.35*c*c,c*1.68))}if(t<0)for(const r of s)[r.x,r.z]=[r.z,r.x];m(new N(new C(s),16,.018,5,!1),1)}}const n=new g(q(l),new b({uniforms:{daylight:L,...A},vertexShader:`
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
}`}));n.name="Keisarinnankivi",n.position.set(856.37,G(856.37,739.4),739.4),n.rotation.y=.046,n.layers.enable(1);const{x:h,y:u,z:y}=n.position,f=n.rotation.y;return w([{x:h,y:u,z:y,c:Math.cos(f),s:-Math.sin(f),boxes:[{x:0,z:0,halfLength:2.8,halfDepth:2.8}]}]),n}export{U as memorial};
