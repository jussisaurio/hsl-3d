import"./glazing-Vw_6Ha60.js";import{B as A,F as L,af as F,D as B,ah as P}from"./core-ChOuTcgi.js";import{w as C,q as E,b as G}from"./three-D3PJCD5W.js";import{b as $,e as j,D as M,f as D}from"./kauppatori-BeM12QNk.js";import{m as U,i as I}from"./index-BX1K-Aku.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-888a60f51aac539737b38131.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function V(m,x,u,b,y){function a(n,r,t,s,o,i,l){const e=n-s/2,c=n+s/2,p=r-o/2,g=r+o/2,k=t-i/2,z=t+i/2;for(const d of[e,c])x([d,p,k],[d,p,z],[d,g,z],[d,g,k],l);for(const d of[p,g])x([e,d,k],[c,d,k],[c,d,z],[e,d,z],l);for(const d of[k,z])u(e,c,p,g,d,l)}u(0,m,1.43,8.15,.095,3);for(let n=0;n<60;n++)a((n+.5)*m/60,4.78,.139,.068,6.69,.062,1);for(const n of[2.41,4.92,5.23,7.77])a(m*.5,n,.16,m,.095,.096,1);for(let n=0;n<12;n++){const r=3.12+n*6.82;for(const t of[-1,1])a(r+t*.31,4.85,.539,.442,6.56,.74,4);a(r,2.1,.54,1.16,.83,.76,1)}a(.5*m,8.04,.552,m,.22,.93,4);for(const[n,r]of[[7.5,14.4],[67.6,26.8]])a(n,5.24,1.19,r,.22,2.03,4),a(n,5.09,1.2,r-.05,.08,2,6),a(n,5.22,2.23,r,.139,.068,1);for(const[n,r,t,s]of[[26.66,-.28,2.8,79.7],[29.74,-2.36,5.6,77.4]]){a((t+s)/2,n+1.01,r,s-t,.059,.063,1),a((t+s)/2,n+.14,r,s-t,.046,.048,1);for(let o=t;o<s;o+=1.46)a(o,n+.52,r,.033,1.04,.045,1)}const w=1.96,h=33.57,f=-4.15,v=27.8;a(v,h-.084,f-.16,11.86,.098,.128,1),a(v,h+.77,f-.22,11.86,.075,.075,1);for(const[n,r]of[..."PALACE"].entries()){const t=_[r],s=t.flat(),o=v+(2.5-n)*2.02+.76;a(o-.72,h+.44,f-.22,.075,1.15,.075,1);const i=([e,c],p)=>[o-w*e,h+w*c,p],l=N[r];for(const e of[f,f-.155]){const c=b(...i(s[0],e),5);for(const p of s.slice(1))b(...i(p,e),5);for(const p of l)y.push(c+p)}for(const e of t)e.forEach((c,p)=>{const g=e[(p+1)%e.length];x(i(c,f),i(g,f),i(g,f-.155),i(c,f-.155),5)})}}const _={P:[[[0,0],[.16,0],[.16,.38],[.49,.38],[.65,.43],[.75,.56],[.75,.82],[.64,.95],[.51,1],[0,1]],[[.16,.515],[.16,.862],[.47,.862],[.588,.788],[.588,.595],[.465,.515]]],A:[[[0,0],[.168,0],[.25,.25],[.61,.25],[.7,0],[.87,0],[.514,1],[.357,1]],[[.295,.39],[.43,.81],[.565,.39]]],L:[[[0,0],[.66,0],[.66,.14],[.16,.14],[.16,1],[0,1]]],C:[[[.79,.15],[.69,.28],[.555,.154],[.326,.154],[.189,.292],[.165,.475],[.19,.706],[.316,.842],[.534,.852],[.69,.736],[.79,.872],[.585,1],[.265,1],[.055,.801],[0,.51],[.062,.201],[.264,0],[.578,0]]],E:[[[0,0],[.69,0],[.69,.14],[.16,.14],[.16,.457],[.616,.457],[.616,.594],[.16,.594],[.16,.858],[.685,.858],[.685,1],[0,1]]]},N={P:[0,10,11,0,1,2,2,3,4,2,4,5,5,6,7,5,7,8,9,0,11,9,11,12,10,0,2,8,9,12,8,12,13,15,10,2,15,2,5,5,8,13,5,13,14,5,14,15],A:[0,8,9,8,0,1,8,1,2,8,2,3,3,4,5,3,5,6,6,7,0,6,0,9,6,9,10,10,8,3,10,3,6],L:[4,5,0,0,1,2,0,2,3,0,3,4],C:[16,17,0,0,1,2,0,2,3,8,9,10,8,10,11,8,11,12,12,13,14,14,15,16,16,0,3,16,3,4,7,8,12,7,12,14,14,16,4,14,4,5,14,5,6,14,6,7],E:[0,1,2,0,2,3,0,3,4,4,5,6,4,6,7,8,9,10,8,10,11,8,11,0,0,4,7,0,7,8]},S=73,T=962.57,O=1044.04;function ot(){const m=[],x=[],u=[];function b(t,s,o,i){const l=T+t;return m.push(743.07+(l-1004.25)*.06035+o,s,l-o*.06035),x.push(t,s,o,i),m.length/3-1}function y(t,s,o,i,l){const e=m.length/3;for(const c of[t,s,o,i])b(...c,l);u.push(e,e+1,e+2,e,e+2,e+3)}const a=O-T,w=a/S;function h(t,s,o,i,l,e){y([t,o,l],[t,i,l],[s,i,l],[s,o,l],e)}function f(t,s,o){y([0,t,.09],[a,t,.09],[a,t,s],[0,t,s],o)}for(let t=0;t<6;t++){const s=9.74+t*2.965,o=s-.89,i=s+.89;h(0,a,o,i,.09,0);for(let l=0;l<=S;l++){const e=l*w;h(e-.041,e+.041,o,i,.162,1);for(const c of[e-.041,e+.041])y([c,o,.09],[c,i,.09],[c,i,.162],[c,o,.162],1)}for(const l of[o,i])f(l,.27,2),h(0,a,l-.034,l+.034,.273,1);h(0,a,i,t===5?26.59:o+2.965,.27,2)}h(0,a,8.15,8.85,.27,2),f(8.15,.27,2),f(26.59,.27,2);for(const t of[0,a])y([t,8.15,.04],[t,26.59,.04],[t,26.59,.27],[t,8.15,.27],2);V(a,y,h,b,u);const v=new A;v.setIndex(u),v.setAttribute("position",new L(m,3)),v.setAttribute("panel",new L(x,4)),v.computeBoundingBox();const n=new F({uniforms:{daylight:G,...I,...E,...D,waveTime:C},side:B,vertexShader:`
attribute vec4 panel;
varying vec3 p;
varying vec3 st;
flat varying float kind;
void main(){
p=position;st=panel.xyz;kind=panel.w;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,fragmentShader:`
varying vec3 p;
varying vec3 st;
flat varying float kind;
uniform bool daylight;
uniform float waveTime;
   ${$}
   ${j}
   ${M}
   ${U}
float hash(float n){return fract(sin(n*15.361)*1896.73);}
void main(){
vec3 eye=cameraPosition-p;
vec3 v=normalize(eye);
vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
vec3 n=normalize(vec3(1.,0.,-.06035));
float sun=exposureAt(p+n*.1,n,1.)*max(0.,dot(normal,sunVector));
float bay=st.x/${w.toFixed(7)};
float band=(st.y-9.74)/2.965;
float row=round(band);
float id=floor((floor(bay)+mod(row*7.,4.))/(2.+floor(hash(row+37.)*3.)))+row*41.;
float aa=max(.001,fwidth(st.x));
float py=max(.001,fwidth(st.y));
float y=st.y-9.74-row*2.965;
float x=fract(bay)-.5;
vec3 tint;
float pool=pow(.5+.5*cos((st.x-3.1)*.9213),5.);
if(kind>5.5){
tint=vec3(.32,.204,.123)*(.64+.36*sin(st.x*40.));
if(!daylight)tint+=vec3(.82,.56,.27)*smoothstep(.88,.965,cos(st.x*2.7));
}else if(kind>4.5){
float edge=.52+.48*max(0.,dot(normal,n));
tint=edge*(daylight?vec3(1.,.74,.21)*(skyTone+sun*sunTone):vec3(1.,.693,.22));
}else if(kind>3.5){
float side=.6+.4*max(0.,dot(normal,n));
tint=side*(daylight?vec3(.69,.62,.53)*(skyTone+sun*sunTone):vec3(.48,.415,.36)*(.53+.47*smoothstep(2.,6.,p.y)));
}else if(kind>2.5){
vec2 slope=vec2(dot(normalize(vec3(.06035,0.,1.)),v),v.y)/max(.2,dot(n,v));
vec2 back=st.xy-3.3*slope;
float storey=step(5.2,st.y);
float cell=floor(st.x/6.82);
float lit=step(.24,hash(cell+storey*21.+5.));
float mullion=smoothstep(.03,.065+aa,abs(fract(back.x*.28)-.5));
float ceiling=smoothstep(4.35,4.62,back.y-storey*2.75);
float lamp=step(.84,cos(back.x*2.65))*ceiling;
float wall=(.57+.21*cos(back.x*.78)+.13*ceiling+.67*lamp)*(.55+.45*mullion);
tint=daylight?vec3(.193,.238,.253)*(.79+.47*wall):vec3(.058,.093,.162)+vec3(.96,.68,.422)*lit*wall*.77;
tint+=vec3(.52,.46,.39)*(.084+.072*cos(st.x*.9))*smoothstep(3.,7.,st.y);
tint*=.44+.56*smoothstep(1.7,3.3,st.y);
}else if(kind>1.5){
float top=abs(normal.y);
float joint=abs(fract(bay*.5+.5)-.5)*2.23;
float edge=1.-smoothstep(.005,.012+aa,joint);
float shade=mix(.69,1.,smoothstep(.89,1.04,abs(y)));
float grit=hash(floor(st.x*135.)+132.*floor(st.y*141.));
float grain=(grit-.5)*.11*(1.-smoothstep(.005,.032,aa));
float stone=.79+grain+.038*hash(floor(bay*.5)+17.*floor(band));
tint=vec3(1.,.992,.952)*stone*shade*(1.-.39*edge*(1.-smoothstep(.03,.37,aa)));
tint*=daylight?skyTone+sun*sunTone:vec3(.24,.32,.49);
tint*=1.-top*.32;
if(!daylight)tint+=vec3(.28,.155,.069)*(.35+.65*pool)*exp(-.12*(st.y-8.));
}else if(kind>.5){
tint=vec3(.134,.158,.17)*(daylight?.78+sun*.6:.46);
tint+=vec3(.26,.26,.23)*pow(max(0.,dot(reflect(-v,normal),sunVector)),29.)*sun;
}else{
vec3 tangent=normalize(vec3(.06035,0.,1.));
vec2 slope=vec2(dot(tangent,v),v.y)/max(.2,dot(n,v));
float lit=step(.51,hash(id+17.));
float pane=floor(bay)+row*89.;
vec2 back=vec2(st.x,y)-slope*3.1;
float desk=smoothstep(-.31,-.27,back.y);
float ceiling=smoothstep(.86,.95,back.y);
float stripe=abs(fract(back.x*.32)-.5);
float divider=1.-smoothstep(.025,.034+aa,stripe);
float line=abs(fract((back.y+.32)*.37)-.5);
float tube=(1.-smoothstep(.024,.033+py,line))*step(.15,stripe);
float cabinet=(1.-smoothstep(.08,.14,abs(fract(back.x*.64)-.5)))*(1.-smoothstep(-.21,.04,back.y));
float fixture=.84+.16*hash(floor(back.x*.32)+row*36.);
float wall=(.44+.25*desk+.18*ceiling-.28*divider+.46*tube-.22*cabinet)*fixture;
float blind=hash(id*4.77+4.)*.88+.12*hash(pane+18.);
float lowered=smoothstep(.56,.91,blind);
float fabric=smoothstep(.91-lowered*1.72-py,.91-lowered*1.72+py,y-slope.y*.15);
float slat=.91+.09*cos((y-slope.y*.15)*140.)*(1.-smoothstep(.012,.05,py));
vec3 light=mix(vec3(1.,.66,.35),vec3(.82,.92,1.),hash(id*.47));
vec3 interior=daylight?vec3(.17,.22,.24)*wall:mix(vec3(.038,.071,.122),light*wall*(.54+.34*hash(id+28.)),lit);
interior=mix(interior,(daylight?vec3(.41,.46,.437):light*(.081+.3*lit))*slat,fabric);
vec3 reflection=reflect(-v,normalize(n+vec3(0.,.008*(hash(pane)-.5),.004*x)));
vec3 sky=photographedSky(reflection,1.4);
float fres=pow(1.-max(0.,dot(v,n)),4.);
vec3 water=daylight?vec3(.23,.317,.342):vec3(.031,.055,.091);
vec3 outside=mix(water,sky,smoothstep(-.03,.026,reflection.y));
outside=streetImage(outside,p,n,vec2(x*.016,.026*(hash(pane)-.5)));
tint=mix(interior,outside*vec3(.79,.94,.98),(daylight?.39:.13)+.46*fres);
tint*=.71+.29*smoothstep(-.02,.16+py,.89-abs(y));
tint*=.85+.15*smoothstep(.0,.13+aa,.5-abs(x));
}
#ifdef SNOW
tint=snowCap(tint,eye);
#endif
gl_FragColor=vec4(airlight(eye,tint),1.);
}`}),r=new P(v,n);return r.name="Palace · Eteläranta 10",r.layers.enable(1),r}export{S as palaceBays,ot as palaceFacade};
