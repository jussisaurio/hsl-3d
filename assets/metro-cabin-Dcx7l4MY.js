import{f as v}from"./core-sJdwnwAa.js";import{b as m}from"./metro-0_7b5fSY.js";import{b as h}from"./vehicle-datum-C00wjl4s.js";import{b as y,s as o,h as g}from"./three-BjYzRBdT.js";const i={daylight:{value:!1},dayMix:{value:0},lampMix:{value:1},skyLight:{value:new Float32Array(3)},sunLight:{value:new Float32Array(3)}},d={value:1},f={value:new v};function k(e,n,t){d.value=e,i.daylight.value=y.value&&e>0,i.dayMix.value=e>0?o.dayMix.value:0,i.lampMix.value=e>0?o.lampMix.value:1;for(let a=0;a<3;a++)i.skyLight.value[a]=o.skyLight.value[a]*e,i.sunLight.value[a]=o.sunLight.value[a]*e*e;f.value.set(n%(100*m.lamp.every),1-e,t,0)}const{every:u,side:c,height:x}=m.lamp,w=`
uniform vec4 tunnelRun;
uniform float outside;
vec3 tunnelSweep(vec3 p,vec3 n){
if(tunnelRun.y<=0.)return vec3(0.);
float s=tunnelRun.x-p.z;
vec3 sum=vec3(0.);
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(s/${u.toFixed(1)}-shift+.5);
vec3 l=vec3((side==0?${c.toFixed(2)}:-${c.toFixed(2)})-p.x,${(x-h).toFixed(3)}-p.y,s-(cell+shift)*${u.toFixed(1)});
float d2=dot(l,l);
vec3 d=l*inversesqrt(d2);
sum+=vec3(1.,.87,.68)*opening(p,d,.05+.05*tunnelRun.z)*(.2+max(0.,dot(n,d)))/(1.+.35*d2);
}
return sum*tunnelRun.y;
}
`;function r(e,n,t){const a=n.split(/\s+/).map(s=>s.split(/(\W)/).filter(Boolean).map(p=>p.replace(/[^\w]/g,"\\$&")).join("\\s*")),l=new RegExp(a.join("\\s*"),"g");if(e.search(l)<0)throw Error("A shader of the metro has changed: "+n);return e.replace(l,()=>t)}const S="if(cameraPosition.y<0. && V.y>cameraPosition.y)discard;",b=e=>r(e,S,"");function R(e){g.call(this,e),Object.assign(e.uniforms,i)}function A(e,n){var l;for(const s of[e,n])s.fragmentShader=b(s.fragmentShader),s.uniforms={...s.uniforms,outside:d,tunnelRun:f},s.onBeforeCompile=R;let t=e.fragmentShader;t=r(t,"vec3 lampSweep(",w+" vec3 lampSweep(");const a=(l=/lit\s*=\s*daylight\s*\?[^:;]*?\(\s*(\d*\.\d+)\s*\+\s*2\.4\s*\*\s*seen\s*\)\s*\*\s*lamp/.exec(t))==null?void 0:l[1];if(!a)throw Error("A shader of the metro has changed: the lamps by day");t=r(t,`(${a}+2.4*seen)*lamp`,`(mix(1.55,${a},outside)+2.4*seen)*lamp`),t=r(t,"lit+=2.1*lampSweep(cameraPosition-V,p,cn);","lit+=2.1*(tunnelRun.y>0.?tunnelSweep(p,cn):lampSweep(cameraPosition-V,p,cn));"),e.fragmentShader=t}export{k as l,A as t,b as u};
