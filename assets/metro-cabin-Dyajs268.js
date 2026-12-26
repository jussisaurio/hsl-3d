import{f as p}from"./core-ChOuTcgi.js";import{b as m}from"./metro-Bqh2XIwX.js";import{l as h,a as y}from"./metro-leaves-B3eC8GLL.js";import{d as g}from"./vehicle-datum-Cws8wCYW.js";import{b as w,s as l,n as x}from"./three-4VSrGvoe.js";const n={daylight:{value:!1},dayMix:{value:0},lampMix:{value:1},skyLight:{value:new Float32Array(3)},sunLight:{value:new Float32Array(3)},skyPower:{value:new Float32Array(3)},sunPower:{value:new Float32Array(3)}},d={value:1},v={value:new p};function C(e,i,t){d.value=e,n.daylight.value=w.value&&e>0,n.dayMix.value=e>0?l.dayMix.value:0,n.lampMix.value=e>0?l.lampMix.value:1;for(let a=0;a<3;a++)n.skyLight.value[a]=l.skyLight.value[a]*e,n.sunLight.value[a]=l.sunLight.value[a]*e*e,n.skyPower.value[a]=l.skyPower.value[a]*e**2,n.sunPower.value[a]=l.sunPower.value[a]*e**4;v.value.set(i%(100*m.lamp.every),1-e,t,0)}const{every:u,side:c,height:S}=m.lamp,P=`
uniform vec4 tunnelRun;
uniform float outside;
vec3 tunnelSweep(vec3 p,vec3 n){
if(tunnelRun.y<=0.)return vec3(0.);
float s=tunnelRun.x-p.z;
vec3 sum=vec3(0.);
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(s/${u.toFixed(1)}-shift+.5);
vec3 l=vec3((side==0?${c.toFixed(2)}:-${c.toFixed(2)})-p.x,${(S-g).toFixed(3)}-p.y,s-(cell+shift)*${u.toFixed(1)});
float d2=dot(l,l);
vec3 d=l*inversesqrt(d2);
sum+=vec3(1.,.87,.68)*opening(p,d,.05+.05*tunnelRun.z)*(.2+max(0.,dot(n,d)))/(1.+.35*d2);
}
return sum*tunnelRun.y;
}
`;function o(e,i,t){const a=i.split(/\s+/).map(s=>s.split(/(\W)/).filter(Boolean).map(f=>f.replace(/[^\w]/g,"\\$&")).join("\\s*")),r=new RegExp(a.join("\\s*"),"g");if(e.search(r)<0)throw Error("A shader of the metro has changed: "+i);return e.replace(r,()=>t)}const F="if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;",M=e=>o(e,F,""),R=e=>o(o(e,"vec3 p=position,nn=normal;","vec3 p=position,nn=normal;"+h),"gl_Position=projectionMatrix*seen;",y+"gl_Position=projectionMatrix*seen;");function $(e){x.call(this,e),Object.assign(e.uniforms,n)}function V(e,i){var r;for(const s of[e,i])s.fragmentShader=M(s.fragmentShader),s.vertexShader=R(s.vertexShader),s.uniforms={...s.uniforms,outside:d,tunnelRun:v},s.onBeforeCompile=$;let t=e.fragmentShader;t=o(t,"vec3 lampSweep(",P+" vec3 lampSweep(");const a=(r=/lit\s*=\s*daylight\s*\?[^:;]*?\(\s*(\d*\.\d+)\s*\+\s*2\.4\s*\*\s*seen\s*\)\s*\*\s*lamp/.exec(t))==null?void 0:r[1];if(!a)throw Error("A shader of the metro has changed: the lamps by day");t=o(t,`(${a}+2.4*seen)*lamp`,`(mix(1.55,${a},outside)+2.4*seen)*lamp`),t=o(t,"lit+=2.1*lampSweep(cameraPosition-V,p,cn);","lit+=2.1*(tunnelRun.y>0.?tunnelSweep(p,cn):lampSweep(cameraPosition-V,p,cn));"),e.fragmentShader=t}export{C as l,R as s,V as t,M as u};
