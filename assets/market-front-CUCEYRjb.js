import{cq as w,B as z,F as S,af as A,D as M,ah as C}from"./core-ChOuTcgi.js";import{b as D,d as F}from"./kauppatori-CpVgDY_H.js";import{b as I}from"./three-DWDGjvkb.js";import"/hsl-3d/assets/data-1492fef4a28c7b732f680d0f.js";import"./card-only-RD6dG7wJ.js";function j(){const f=document.createElement("canvas");f.width=1024,f.height=128;const s=f.getContext("2d");s.fillStyle="#123e77",s.fillRect(0,0,1024,128),s.fillStyle="#fff",s.font="italic 900 101px Arial, sans-serif",s.fillText("S-MARKET",32,99),s.fillStyle="#f3ce62",s.font="bold 58px Arial, sans-serif",s.fillText("Kasarmitori",650,85,341);const d=new w(f);d.anisotropy=4;const p=[],g=[],u=[];function c(o,t,r,i,a){const e=p.length/3;let n=0;for(const[y,b,x]of[o,t,r,i])p.push(527.78526-.060721*y/16+.998155*x,b,1047.68384-.998155*y/16-.060721*x),g.push(+(n===1||n===2),+(n>=2),a),n++;u.push(e,e+1,e+2,e,e+2,e+3)}function l(o,t,r,i,a,e,n=1){c([o,r,e],[t,r,e],[t,i,e],[o,i,e],n),c([o,r,a],[o,r,e],[o,i,e],[o,i,a],0),c([t,r,e],[t,r,a],[t,i,a],[t,i,e],0),c([o,i,e],[t,i,e],[t,i,a],[o,i,a],2),c([o,r,a],[t,r,a],[t,r,e],[o,r,e],0)}l(30,189,15.31,16.33,-.03,.3,3);for(let o=0;o<19;o++){const t=1.5+58.45*o;for(const r of[-4,0,4])t+r>0&&t+r<1054&&l(t+r-.67,t+r+.67,13.16,15.51,0,.24,2)}for(const[o,t,r]of[[120,181,4],[410,626,12]]){l(o-1,t+1,11.91,12.98,0,.06,0),l(o,t,12.95,13.03,0,.15),l(o,t,12.52,12.63,1.51,1.62);for(let i=0;i<=r;i++){const a=o+(t-o)*i/r;(i===0||i===r||i%4===0)&&l(a-.76,a+.76,9.3,12.57,1.49,1.6);for(const e of[-.54,.54]){const n=a+e;c([n,12.9,.03],[n,12.98,.03],[n,12.62,1.6],[n,12.54,1.6],1)}if(c([a-.54,12.98,.03],[a+.54,12.98,.03],[a+.54,12.62,1.6],[a-.54,12.62,1.6],2),i<r){const e=a+(t-o)/r;c([a,12.94,.04],[e,12.94,.04],[e,12.58,1.56],[a,12.58,1.56],4)}}}const m=new z;m.setAttribute("position",new S(p,3)),m.setAttribute("panel",new S(g,3)),m.setIndex(u);const v=new A({uniforms:{daylight:I,signImage:{value:d}},side:M,transparent:!0,forceSinglePass:!0,vertexShader:`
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
}`});v.addEventListener("dispose",()=>d.dispose());const h=new C(m,v);return h.renderOrder=F.marketSign,h}export{j as marketFront};
