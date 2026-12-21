import{ch as w,aa as b,an as S,a8 as A,D as M,ac as C}from"./core-CVm3kkks.js";import{v as D,y as I}from"./index-B9x9lNtP.js";import"./fleet-buffers-b44kti3V.js";import"./surface-CTfowg72.js";import"/hsl-3d/assets/data-d52cd71bd946897896d005d0.js";import"./three-DyrxqdTD.js";import"./carriage-materials-BHFT2z7r.js";function G(){const f=document.createElement("canvas");f.width=1024,f.height=128;const s=f.getContext("2d");s.fillStyle="#123e77",s.fillRect(0,0,1024,128),s.fillStyle="#fff",s.font="italic 900 101px Arial, sans-serif",s.fillText("S-MARKET",32,99),s.fillStyle="#f3ce62",s.font="bold 58px Arial, sans-serif",s.fillText("Kasarmitori",650,85,341);const d=new w(f);d.anisotropy=4;const p=[],u=[],g=[];function c(o,t,a,r,i){const e=p.length/3;let n=0;for(const[y,z,x]of[o,t,a,r])p.push(527.78526-.060721*y/16+.998155*x,z,1047.68384-.998155*y/16-.060721*x),u.push(+(n===1||n===2),+(n>=2),i),n++;g.push(e,e+1,e+2,e,e+2,e+3)}function l(o,t,a,r,i,e,n=1){c([o,a,e],[t,a,e],[t,r,e],[o,r,e],n),c([o,a,i],[o,a,e],[o,r,e],[o,r,i],0),c([t,a,e],[t,a,i],[t,r,i],[t,r,e],0),c([o,r,e],[t,r,e],[t,r,i],[o,r,i],2),c([o,a,i],[t,a,i],[t,a,e],[o,a,e],0)}l(30,189,15.31,16.33,-.03,.3,3);for(let o=0;o<19;o++){const t=1.5+58.45*o;for(const a of[-4,0,4])t+a>0&&t+a<1054&&l(t+a-.67,t+a+.67,13.16,15.51,0,.24,2)}for(const[o,t,a]of[[120,181,4],[410,626,12]]){l(o-1,t+1,11.91,12.98,0,.06,0),l(o,t,12.95,13.03,0,.15),l(o,t,12.52,12.63,1.51,1.62);for(let r=0;r<=a;r++){const i=o+(t-o)*r/a;(r===0||r===a||r%4===0)&&l(i-.76,i+.76,9.3,12.57,1.49,1.6);for(const e of[-.54,.54]){const n=i+e;c([n,12.9,.03],[n,12.98,.03],[n,12.62,1.6],[n,12.54,1.6],1)}if(c([i-.54,12.98,.03],[i+.54,12.98,.03],[i+.54,12.62,1.6],[i-.54,12.62,1.6],2),r<a){const e=i+(t-o)/a;c([i,12.94,.04],[e,12.94,.04],[e,12.58,1.56],[i,12.58,1.56],4)}}}const m=new b;m.setAttribute("position",new S(p,3)),m.setAttribute("panel",new S(u,3)),m.setIndex(g);const v=new A({uniforms:{daylight:I,signImage:{value:d}},side:M,transparent:!0,forceSinglePass:!0,vertexShader:`
attribute vec3 panel;
varying vec3 eye,board;
void main(){
board=panel; eye=cameraPosition-position;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform sampler2D signImage;
uniform bool daylight;
varying vec3 eye,board;
    ${D}
void main(){
float fade=1.-smoothstep(70.,96.,length(eye));
if(fade<.005)discard;
vec3 color=board.z<.5?vec3(.11,.126,.14):board.z<1.5?vec3(.29,.295,.286):vec3(.62,.605,.535);
if(!daylight)color*=vec3(.39,.42,.55);
if(board.z>3.5){
vec3 ray=reflect(-normalize(eye),normalize(vec3(.23,1.,-.014)));
color=mix(color,horizonColor(ray),.65);
}else if(board.z>2.5)color=texture2D(signImage,board.xy).rgb;
gl_FragColor=vec4(airlight(eye,color),fade);
}`});v.addEventListener("dispose",()=>d.dispose());const h=new C(m,v);return h.renderOrder=-1,h}export{G as marketFront};
