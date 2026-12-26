import{B as g,ag as m,af as u,a_ as f,cD as p}from"./core-ChOuTcgi.js";import{d as w}from"./kauppatori-C8tgIGz5.js";import{u as M,q as v,w as y}from"./three-BF5CztdH.js";import"/hsl-3d/assets/data-ba11e4c96a7f0ab80fe5b947.js";import"./card-only-RD6dG7wJ.js";const d=Object.freeze([[11.062,61.75,1.8],[11.031,56.38,2.4],[11.897,53.69,2.4],[12.257,57.03,3.3],[12.9,55.96,1.8],[13.399,54.93,2.2],[13.792,49.31,1.9],[2.53,89.26,2],[14.845,74.16,2.1],[15.345,71.83,3],[17.537,86.59,4.4],[16.766,82.04,4.2],[15.734,77.79,4.3],[16.292,75.76,4.9],[.153,59.15,2.3],[.675,56.54,2.2],[.945,60.72,2.4],[1.43,60.24,2.7],[1.907,63.67,3.4],[5.919,7.41,.5],[5.242,-8.2,.1],[5.419,6.35,1.6],[5.533,-.3,2.2],[5.604,-1.2,1.7],[5.679,-1.94,1.8],[5.796,-9.67,2.1],[5.588,-5.91,2.8],[4.599,16.51,.9],[5.438,28.61,1.7],[5.627,21.14,3],[4.33,15.63,3.7],[4.477,19.18,3.5],[4.478,15.87,3.4],[3.791,24.11,2.9],[3.819,24.05,3.6],[3.747,24.11,3.7],[3.763,24.37,3.9],[3.772,23.95,4.2],[7.577,31.89,1.6],[7.755,28.03,1.1],[6.629,16.4,1.9],[6.383,22.51,2.9],[6.732,25.13,3],[7.335,21.98,3.5],[7.655,5.22,.3],[7.453,8.29,2.9],[6.752,-16.72,-1.5],[6.378,-17.96,2],[5.278,46,.1],[5.992,44.95,1.9],[5.995,37.21,2.6],[4.95,33.17,2.7],[3.405,49.86,1.8],[3.136,40.96,2.1],[3.08,53.51,2.9],[3.715,47.79,3],[3.964,40.01,2.9],[3.902,31.88,2.9],[18.616,38.78,0],[18.835,33.36,3.5],[18.982,32.69,3.2],[20.69,45.28,1.3],[20.37,40.26,2.2],[19.749,45.13,2.9],[20.77,33.97,2.5],[19.512,27.96,3.1],[19.846,8.87,.8],[19.771,10.61,2.7],[19.922,6.41,3.7],[.14,29.09,2.1],[23.063,28.08,2.4],[23.079,15.21,2.5],[.22,15.18,2.8],[21.736,9.88,2.4],[1.162,35.62,2.1],[2.065,42.33,2.1],[2.12,23.46,2],[14.261,19.18,-.1],[14.75,27.07,2.4],[13.911,18.4,2.7],[14.535,38.31,3],[15.032,40.39,3.5],[15.578,26.71,2.2],[15.464,29.11,3.7],[16.503,21.49,2.8],[16.688,31.6,2.8],[10.139,11.97,1.4],[10.333,19.84,2.1],[11.235,20.52,2.6],[11.818,14.57,2.1],[10.278,23.42,3.4],[9.764,23.77,3],[13.42,-11.16,1],[13.036,10.96,2.8],[17.943,51.49,2.2],[17.507,52.3,2.8],[16.4,61.51,2.7],[14.073,64.38,3.7],[21.31,62.59,2.5],[21.478,70.56,3.2],[23.656,77.63,3.2]]);function x(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/2**32}function P(a=1700){const n=[],l=[];function s(t,e,o,r){const c=Math.cos(e);n.push(c*Math.cos(t),c*Math.sin(t),Math.sin(e)),l.push(o,r)}for(const[t,e,o]of d){const r=[4.599,5.919,14.261,7.755].includes(t)?1:.35;s(t*Math.PI/12,e*Math.PI/180,o,r)}const i=x(4127),h=[-.8677,-.1981,.456];for(;l.length/2<a+d.length;){const t=2*i()-1,e=2*Math.PI*i(),o=Math.sqrt(1-t*t),r=Math.abs(o*Math.cos(e)*h[0]+o*Math.sin(e)*h[1]+t*h[2]);i()>.3+.7*Math.exp(-r*6)||s(e,Math.asin(t),3.6+2.6*Math.sqrt(i()),i())}return{position:new Float32Array(n),light:new Float32Array(l)}}function b({matrixWorld:{elements:a},projectionMatrix:{elements:n}}){return Math.asin(Math.max(-1,Math.min(1,-a[9])))+Math.atan(Math.hypot(1/n[0],1/n[5]))>0}function F(a){const{position:n,light:l}=P(),s=new g;s.setAttribute("position",new m(n,3)),s.setAttribute("light",new m(l,2));const i={value:1},h=new u({transparent:!0,depthWrite:!1,blending:f,uniforms:{waveTime:y,scale:i,...v},vertexShader:`
attribute vec2 light;
uniform float waveTime,scale;
      ${M}
varying vec3 glow;
void main(){
vec3 ray=starFrame*position;
float share=skyParams.w*(1.-dayMix)*smoothstep(.02,.22,ray.y);
if(share<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;glow=vec3(0.);return;}
float hidden=max(mistAt(ray),cloudsAt(ray,1.).a),clear=(1.-hidden)*(1.-smoothstep(.6,1.,hidden));

float power=pow(2.512,1.2-light.x);
clear=max(clear,.22*min(1.,power)*(1.-smoothstep(.5,.95,hidden)));
float twinkle=1.+.22*sin(waveTime*(3.+5.*light.y)+position.x*911.)*(1.-.6*ray.y);
float size=clamp(1.7+1.25*sqrt(power),1.7,5.2);
gl_PointSize=size*scale;
glow=mix(vec3(.80,.89,1.),vec3(1.,.83,.63),light.y*light.y)*share*clear*twinkle*clamp(.30+.80*power,0.,1.5);
gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray*100.,1.);
gl_Position.z=gl_Position.w*.9999995;
}`,fragmentShader:`
varying vec3 glow;
void main(){
float r=length(gl_PointCoord-.5)*2.;
gl_FragColor=vec4(glow,1.-smoothstep(.15,1.,r));
}`}),t=new p(s,h);return t.name="Stars",t.renderOrder=w.stars,t.frustumCulled=!1,t.visible=!1,a.add(t),(e,o,r)=>{t.visible=e>0&&(!r||b(r)),i.value=Math.max(1,o/900)}}export{F as installStars,b as skyInView,P as starField};
