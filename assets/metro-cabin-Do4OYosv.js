import{f as v}from"./core-sJdwnwAa.js";import{b as m}from"./metro-FcHrbAX-.js";import{l as h,a as g}from"./metro-leaves-B3eC8GLL.js";import{b as y}from"./vehicle-datum-8pNTZlu3.js";import{b as x,s as r,k as w}from"./three-D5RApjs3.js";const i={daylight:{value:!1},dayMix:{value:0},lampMix:{value:1},skyLight:{value:new Float32Array(3)},sunLight:{value:new Float32Array(3)}},d={value:1},p={value:new v};function C(e,s,t){d.value=e,i.daylight.value=x.value&&e>0,i.dayMix.value=e>0?r.dayMix.value:0,i.lampMix.value=e>0?r.lampMix.value:1;for(let a=0;a<3;a++)i.skyLight.value[a]=r.skyLight.value[a]*e,i.sunLight.value[a]=r.sunLight.value[a]*e*e;p.value.set(s%(100*m.lamp.every),1-e,t,0)}const{every:u,side:c,height:S}=m.lamp,b=`
uniform vec4 tunnelRun;
uniform float outside;
vec3 tunnelSweep(vec3 p,vec3 n){
if(tunnelRun.y<=0.)return vec3(0.);
float s=tunnelRun.x-p.z;
vec3 sum=vec3(0.);
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(s/${u.toFixed(1)}-shift+.5);
vec3 l=vec3((side==0?${c.toFixed(2)}:-${c.toFixed(2)})-p.x,${(S-y).toFixed(3)}-p.y,s-(cell+shift)*${u.toFixed(1)});
float d2=dot(l,l);
vec3 d=l*inversesqrt(d2);
sum+=vec3(1.,.87,.68)*opening(p,d,.05+.05*tunnelRun.z)*(.2+max(0.,dot(n,d)))/(1.+.35*d2);
}
return sum*tunnelRun.y;
}
`;function o(e,s,t){const a=s.split(/\s+/).map(n=>n.split(/(\W)/).filter(Boolean).map(f=>f.replace(/[^\w]/g,"\\$&")).join("\\s*")),l=new RegExp(a.join("\\s*"),"g");if(e.search(l)<0)throw Error("A shader of the metro has changed: "+s);return e.replace(l,()=>t)}const F="if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;",M=e=>o(e,F,""),R=e=>o(o(e,"vec3 p=position,nn=normal;","vec3 p=position,nn=normal;"+h),"gl_Position=projectionMatrix*seen;",g+"gl_Position=projectionMatrix*seen;");function $(e){w.call(this,e),Object.assign(e.uniforms,i)}function V(e,s){var l;for(const n of[e,s])n.fragmentShader=M(n.fragmentShader),n.vertexShader=R(n.vertexShader),n.uniforms={...n.uniforms,outside:d,tunnelRun:p},n.onBeforeCompile=$;let t=e.fragmentShader;t=o(t,"vec3 lampSweep(",b+" vec3 lampSweep(");const a=(l=/lit\s*=\s*daylight\s*\?[^:;]*?\(\s*(\d*\.\d+)\s*\+\s*2\.4\s*\*\s*seen\s*\)\s*\*\s*lamp/.exec(t))==null?void 0:l[1];if(!a)throw Error("A shader of the metro has changed: the lamps by day");t=o(t,`(${a}+2.4*seen)*lamp`,`(mix(1.55,${a},outside)+2.4*seen)*lamp`),t=o(t,"lit+=2.1*lampSweep(cameraPosition-V,p,cn);","lit+=2.1*(tunnelRun.y>0.?tunnelSweep(p,cn):lampSweep(cameraPosition-V,p,cn));"),e.fragmentShader=t}export{C as l,R as s,V as t,M as u};
