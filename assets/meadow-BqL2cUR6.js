import{aa as A,an as T,a8 as P,D as L,ck as B,M as $,cv as D}from"./core-Dw9skMP8.js";import{s as k}from"./surface-pO7-YlmH.js";import{h as V}from"./index-BOexdHbE.js";import{s as j,b as G,c as O,d as _}from"./kauppatori-BvHKKPJq.js";import{e as q,d as F}from"./three-BaNCZ3QB.js";import{t as m}from"./street-strips-DtaqybPs.js";import"./fleet-buffers-DvJ3di5k.js";import"/hsl-3d/assets/data-9699b511ff91c616d4b2f4c7.js";import"./carriage-materials-DDEOH7pK.js";function I(){const a=[],f=[],v=[],r=[];let b=893;const e=()=>(b=b*16807%2147483647)/2147483647,i=22;for(let t=0;t<i;t++)for(let u=0;u<i;u++){const x=(u+e())/i,d=(t+e())/i,n=.033+.027*e(),l=e()*6.283,s=.06+.035*e(),y=e(),c=a.length/3,g=Math.floor(e()*4);for(const[z,p]of[[-1,0],[1,0],[-1,1],[1,1]])f.push((g+.5+.48*z)*.25,p),a.push(x,z,d),r.push(n,l,s,y);v.push(c,c+1,c+2,c+2,c+1,c+3)}const o=new A;return o.setAttribute("position",new T(a,3)),o.setAttribute("blade",new T(r,4)),o.setAttribute("uv",new T(f,2)),o.setIndex(v),o}let S,U;function E(){const a=document.createElement("canvas");a.width=512,a.height=64;const f=a.getContext("2d");let v=217;const r=()=>(v=v*16807%2147483647)/2147483647;for(let e=0;e<4;e++)for(let i=0;i<30;i++){const o=18+92*r(),t=r()*2-1,u=Math.min(122,Math.max(6,o+t*34)),x=3+30*r()**1.5,d=63-20*r(),n=1.2+r()*1.3,l=o+t*9,s=.55*d+.45*x;f.fillStyle="rgb("+Math.round(120+r()*135)+",0,0)",f.beginPath(),f.moveTo(128*e+o,d),f.quadraticCurveTo(128*e+l-2*n,s,128*e+u,x),f.quadraticCurveTo(128*e+l+2*n,s,128*e+o,d),f.fill()}const b=new D(a);return b.premultiplyAlpha=!0,b}function Y(a,f,v=V){const{ground:r}=a,e=a.compact?6:10,i=e+6;U??(U=E());const o=new P({uniforms:{daylight:F,waveTime:_,season:q,...O,turf:{value:U},dayMap:{value:a.sun},aerial:r.material.uniforms.aerial,base:r.material.uniforms.base},side:L,alphaToCoverage:!0,vertexShader:`
uniform sampler2D dayMap,aerial,base;
uniform bool daylight;
uniform float waveTime;
uniform vec2 season;
  ${j}
  ${G}
attribute vec4 blade;
varying vec3 color; varying vec2 bladeUV;
void main(){
gl_Position=vec4(2.,2.,2.,1.);
#ifdef SNOW
if(snowCover>.25)return;
#endif
vec2 cell=instanceMatrix[3].xz;
vec2 t=fract(position.xz+instanceMatrix[1].xy);
vec2 point=cell+2.*t;
vec4 h=instanceMatrix[0];
float y=t.x+t.y<1.?h.x+dot(t,h.yz-h.xx):h.w+dot(1.-t,h.zy-h.ww);
vec3 root=(modelMatrix*vec4(point.x,y,point.y,1.)).xyz;
float range=length(cameraPosition-root)/${e}.;

float thin=smoothstep(.2,.95,range)*.8;
if(range>1.||blade.w<thin)return;
vec2 st=vec2(point.x,${m}.-point.y)/${m}.;
vec3 field=textureLod(dayMap,st,0.).rgb;
float green=field.g/max(.02,max(field.r,field.b));
vec4 photo=textureLod(aerial,st,0.);
float lush=1.-smoothstep(.03,.14,max(photo.r,photo.b)-photo.g);
float size=(1.-smoothstep(.72,1.,range))*smoothstep(1.03,1.09,green)*mix(1.,lush,photo.a);
if(size<.05)return;
bladeUV=uv; float tip=uv.y;
float phase=dot(root.xz,vec2(.34,.23))-waveTime*1.52;
float lengthBlade=blade.x*size*(1.+.2*sin(root.x*.71+1.3*sin(root.z*.53)));
vec2 axis=vec2(cos(blade.y),sin(blade.y));

float steep=(cameraPosition.y-root.y)/(range*${e}.);
vec2 across=position.y*blade.z*(1.+1.2*thin)*size*vec2(axis.y,-axis.x);
vec3 at=root;
at.xz+=across+tip*lengthBlade*(axis*(.35+(.6+.9*fract(blade.w*13.7))*steep)+vec2(.16,.08)*sin(phase));
vec2 slope=(t.x+t.y<1.?h.yz-h.xx:h.ww-h.zy)*.5;
at.y+=dot(slope,across)+tip*(lengthBlade+.004)-.004;
vec3 soil=daylight?field:textureLod(base,st,0.).rgb;
vec3 lift=daylight?photo.rgb*1.1+.026:photo.rgb*vec3(.21,.30,.43)+vec3(.011,.026,.057)+soil*.86*smoothstep(.17,.53,soil.r);
color=mix(soil,lift,(daylight?.85:.74)*photo.a)*mix(vec3(1.,.95,.69),vec3(.89,.93,.67),fract(blade.w*7.3));
color=mix(color,dot(color,vec3(.27,.62,.11))*vec3(1.1,1.03,.76),.6*(1.-season.x));
color*=mix(.9,1.3,tip);
if(daylight){
float exposure=exposureAt(root,vec3(0.,1.,0.),1.);
color*=mix(mix(vec3(.87,.86,.83),vec3(.64,.73,.855),season.x),vec3(1.),exposure);
groundSun(exposure);
}
color=airlight(cameraPosition-at,color);
gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}`,fragmentShader:`
varying vec3 color; varying vec2 bladeUV;
uniform sampler2D turf;
void main(){
vec4 m=texture2D(turf,bladeUV);
#ifdef CUTOUT
if(m.a<.5)discard;
#endif
if(m.a<.14)discard;
gl_FragColor=vec4(color*(.7+.44*m.r/m.a),smoothstep(.12,.79,m.a));
}
  `});S??(S=I());const t=new B(S,o,i*i);t.position.copy(r.position),t.frustumCulled=!1,t.onBeforeRender=l=>{var s;!o.alphaToCoverage||l.sceneSamples||(s=l.getContext().getContextAttributes())!=null&&s.antialias||(o.alphaToCoverage=!1,o.defines={CUTOUT:1},o.needsUpdate=!0)},t.visible=!1,t.count=0,a.group.add(t),a.blades=t;let u,x;const d=(l,s)=>k(v,l+t.position.x,s+t.position.z),n=new $;return l=>{const s=l.position.x-t.position.x,y=l.position.z-t.position.z;if(s<-e||s>m+e||y<-e||y>m+e||Math.abs(l.position.y-d(s,y))>e+3){t.visible=!1;return}const c=Math.floor(s/2),g=Math.floor(y/2);if(c!==u||g!==x){u=c,x=g;let z=0;for(let p=c-i/2;p<c+i/2;p++)for(let h=g-i/2;h<g+i/2;h++){if(p<0||h<0||p>=m/2||h>=m/2||(p-c)**2+(h-g)**2>(e/2+2)**2)continue;const w=p*2,M=h*2,C=Math.floor((w+1)*768/m)+768*Math.floor((M+1)*768/m);f[C>>3]&1<<(C&7)&&(n.elements[0]=d(w,M),n.elements[1]=d(w+2,M),n.elements[2]=d(w,M+2),n.elements[3]=d(w+2,M+2),n.elements[4]=(p*71+h*937)%1021/1021,n.elements[5]=(p*581+h*43)%1031/1031,n.setPosition(w,0,M),t.setMatrixAt(z++,n))}t.count=z,t.instanceMatrix.needsUpdate=!0}t.visible=t.count>0}}export{I as bladePatch,Y as lawn};
