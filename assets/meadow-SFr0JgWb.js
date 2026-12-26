import{aF as P,aG as $,aC as B,az as D}from"./index-Baro1tNC.js";import{B as G,F as U,af as O,D as V,co as _,M as j,cp as k}from"./core-sJdwnwAa.js";import{h as N,d as q,b as I,t as g,e as E,f as H,B as W}from"./kauppatori-D96NeXT8.js";import{n as X,w as Z,b as J}from"./three-B5Dx46Tl.js";import"./broad-list-DLXZt6yF.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-8pNTZlu3.js";import"/hsl-3d/assets/data-13a4531e731665d7e91cc685.js";import"./portrait-sheet-DWIKlaSv.js";import"./face-shape-hNAYFYEM.js";function K(){const s=[],l=[],b=[],n=[];let M=893;const e=()=>(M=M*16807%2147483647)/2147483647,o=22;for(let t=0;t<o;t++)for(let f=0;f<o;f++){const z=(f+e())/o,p=(t+e())/o,y=.033+.027*e(),d=e()*6.283,i=.06+.035*e(),c=e(),r=s.length/3,T=Math.floor(e()*4);for(const[m,w]of[[-1,0],[1,0],[-1,1],[1,1]])l.push((T+.5+.48*m)*.25,w),s.push(z,m,p),n.push(y,d,i,c);b.push(r,r+1,r+2,r+2,r+1,r+3)}const a=new G;return a.setAttribute("position",new U(s,3)),a.setAttribute("blade",new U(n,4)),a.setAttribute("uv",new U(l,2)),a.setIndex(b),a}let A,L;function Q(){const s=document.createElement("canvas");s.width=512,s.height=64;const l=s.getContext("2d");let b=217;const n=()=>(b=b*16807%2147483647)/2147483647;for(let e=0;e<4;e++)for(let o=0;o<30;o++){const a=18+92*n(),t=n()*2-1,f=Math.min(122,Math.max(6,a+t*34)),z=3+30*n()**1.5,p=63-20*n(),y=1.2+n()*1.3,d=a+t*9,i=.55*p+.45*z;l.fillStyle="rgb("+Math.round(120+n()*135)+",0,0)",l.beginPath(),l.moveTo(128*e+a,p),l.quadraticCurveTo(128*e+d-2*y,i,128*e+f,z),l.quadraticCurveTo(128*e+d+2*y,i,128*e+a,p),l.fill()}const M=new k(s);return M.premultiplyAlpha=!0,M}function le(s,l,b=N){const{ground:n}=s,e=s.compact?6:10,o=e+6;L??(L=Q());const a=new O({uniforms:{daylight:J,waveTime:Z,season:X,roadFilm:$.roadFilm,...E,turf:{value:L},dayMap:{value:s.sun},base:n.material.uniforms.base},side:V,alphaToCoverage:!0,vertexShader:`
uniform sampler2D dayMap,base;
uniform bool daylight;
uniform float waveTime,roadFilm;
uniform vec2 season;
  ${q}
  ${I}
  ${P}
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
vec2 st=vec2(point.x,${g}.-point.y)/${g}.;
vec3 field=textureLod(dayMap,st,0.).rgb;
float green=field.g/max(.02,max(field.r,field.b));


float size=(1.-smoothstep(.72,1.,range))*smoothstep(1.11,1.17,green);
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

const vec3 grass=vec3(${B[D.grass].map(c=>c.toFixed(3))});
color=(daylight?grass:groundNight(textureLod(base,st,0.).rgb,grass))*mix(vec3(1.,.95,.69),vec3(.89,.93,.67),fract(blade.w*7.3));

color=mix(color,dot(color,vec3(.27,.62,.11))*mix(vec3(.93,1.03,.80),vec3(1.12,1.03,.83),step(.45,fract(blade.w*17.3))),.85*(1.-season.x));
color*=mix(.9,1.3,tip)*(1.-.4*roadFilm);
if(daylight){
sunTrees=0.;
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
#ifdef CUTOUT
gl_FragColor.a=1.;
#endif
}
  `});A??(A=K());const t=new _(A,a,o*o);t.position.copy(n.position),t.frustumCulled=!1;const f=new Float32Array(o*o*6),z=H(t,1,c=>{!a.alphaToCoverage||c.sceneSamples||(a.alphaToCoverage=!1,a.defines={CUTOUT:1},a.needsUpdate=!0)});t.visible=!1,t.count=0,s.group.add(t),s.blades=t;let p,y;const d=(c,r)=>W(b,c+t.position.x,r+t.position.z),i=new j;return c=>{const r=c.position.x-t.position.x,T=c.position.z-t.position.z;if(r<-e||r>g+e||T<-e||T>g+e||Math.abs(c.position.y-d(r,T))>e+3){t.visible=!1;return}const m=Math.floor(r/2),w=Math.floor(T/2);if(m!==p||w!==y){p=m,y=w;let C=0;for(let u=m-o/2;u<m+o/2;u++)for(let h=w-o/2;h<w+o/2;h++){if(u<0||h<0||u>=g/2||h>=g/2||(u-m)**2+(h-w)**2>(e/2+2)**2)continue;const v=u*2,x=h*2,S=Math.floor((v+1)*768/g)+768*Math.floor((x+1)*768/g);if(!(l[S>>3]&1<<(S&7)))continue;i.elements[0]=d(v,x),i.elements[1]=d(v+2,x),i.elements[2]=d(v,x+2),i.elements[3]=d(v+2,x+2),i.elements[4]=(u*71+h*937)%1021/1021,i.elements[5]=(u*581+h*43)%1031/1031,i.setPosition(v,0,x);const F=i.elements.slice(0,4);f.set([v-.5,Math.min(...F)-.5,x-.5,v+2.5,Math.max(...F)+.5,x+2.5],C*6),t.setMatrixAt(C++,i)}t.count=C,z(f),t.instanceMatrix.needsUpdate=!0}t.visible=t.count>0}}export{K as bladePatch,le as lawn};
