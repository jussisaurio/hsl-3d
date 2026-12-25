import{b3 as y,bh as m,bi as H,bj as Y,bk as u,b2 as U}from"./index-CbhdJavN.js";import{aa as _,an as q,cG as I,a8 as O,D as W,ac as X}from"./core-DPoXBQoV.js";import{I as Z,e as J,f as K,k as N,h as Q}from"./kauppatori-CsaEIkZe.js";import{b as R}from"./three-D27np0W2.js";import{m as ne}from"./subway-entry-CA783Sb3.js";import"./fleet-buffers-B-eanUoG.js";import"./coach-BiUMDt1y.js";import"./vehicle-datum-DvWVyh1k.js";import"/hsl-3d/assets/data-e8387712fe794eb16c5a943d.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-CEh-HBKL.js";const e=Object.freeze({rubber:0,oxide:1,polished:2,steel:3,safetyYellow:4,white:5,red:6,concrete:7,glazing:8,paving:9,lamp:10});function T(F,A){const L=[],D=[];function f(o,s,a,d,h){for(const g of[o,s,a,o,a,d])L.push(...g),D.push(h)}function P(o,s,a,d,h){const g=(t,x,c)=>[o+t*h+c*d,s+x,a-t*d+c*h];function S(t,x,c,i,r,v,p,w=0){const l=j=>g(t+(j&1?i:-i)*.5,x+(j&2?r:-r)*.5+(j&4?w:-w)*.5,c+(j&4?v:-v)*.5),b=l(0),k=l(1),$=l(2),z=l(3),M=l(4),B=l(5),C=l(6),E=l(7);f(b,$,z,k,p),f(M,B,E,C,p),f($,C,E,z,p),f(b,k,B,M,p),f(b,M,C,$,p),f(k,z,E,B,p)}return{pt:g,box:S}}for(const{ux:o,uz:s,stop:a}of F){if(!a)continue;const{x:d,z:h,tail:g}=a,S=A(d,h),{box:t,pt:x}=P(d,S,h,o,s);for(const c of[-1,1]){const i=c*Z.railway.gauge/2;for(let r=-12;r<g;r+=4){const v=Math.min(r+4,g),p=k=>{const[$,,z]=x(i,0,k);return A($,z)-S},w=p(r),l=p(v),b=(w+l)/2;t(i,b+.017,(r+v)/2,.083,.15,v-r,e.oxide,l-w),t(i,b+.102,(r+v)/2,.073,.035,v-r,e.polished,l-w)}t(i,.18,y.shoe.centre,y.shoe.width,.19,y.shoe.length,e.steel),t(i,.33,y.shoe.centre,.165,.22,4.08,e.safetyYellow),t(i,.85,.58,.21,1.08,.29,e.safetyYellow),t(i,1.35,1.14,.2,.17,1.43,e.safetyYellow),t(i,.874,2.57,.196,.24,2.26,e.safetyYellow,-.92),t(i,.86,1.63,.153,.18,1.71,e.safetyYellow,.86),t(i,.5,3.8,.26,.23,.49,e.safetyYellow);for(const r of[.47,1.15,2.4,3.45,4.04])t(i,.229,r,.34,.23,.149,e.steel),t(i+c*.176,.25,r,.034,.074,.079,e.polished);t(i,1.105,.255,.47,.48,.29,e.oxide),t(i,1.105,.114,.52,.52,.15,e.steel),t(i,1.1,.022,.49,.49,.044,e.rubber)}for(const c of[.55,1.67,3.84])t(0,c>2?.48:1.32,c,1.53,.174,.159,e.safetyYellow);t(0,1.082,y.beam.centre,y.beam.width,.345,y.beam.length,e.safetyYellow),t(0,1.107,.388,.79,.292,.061,e.steel),t(0,1.107,.348,.68,.193,.038,e.white);for(const c of[-1,1])t(c*.24,1.107,.321,.13,.194,.022,e.red)}const{box:n}=P(m.x,0,m.z,m.s,m.c),V=.04;n(-m.width/2,H-.095,m.depth/2,m.width+V,.22,m.depth+V,e.concrete),n(-73.6,6.86,.26,19.1,7.66,.52,e.glazing),n(-Y,6.86,18.74,.35,7.66,37.45,e.glazing),n(-32.08,6.86,37.12,64.16,7.66,.44,e.glazing),n(-32.08,4.02,32.26,64.12,.66,9.3,e.paving),n(-Y/2,10.36,.04,Y,.58,.39,e.steel),n(-.085,10.36,18.66,.32,.58,37.32,e.steel);for(let o=0;o<5;o++){const s=o===0?.032:-12.54-(o-1)*15.96;n(s,10.15,18.54,.8,.68,37.05,e.concrete);for(const a of[1.05,13.54,26.03,36.4])n(s,6.95,a,.56,6.99,.64,e.concrete),n(s,4.86,a,.62,1.25,.7,e.steel),n(s,5.46,a,.625,.102,.706,e.safetyYellow),n(s,9.71,a,.87,.49,.94,e.concrete)}for(let o=0;o<u.columns;o++){const s=u.firstX-o*u.across;for(let a=0;a<u.rows;a++){const d=u.firstZ+a*u.along;n(s,10.28,d,.37,.28,3.66,e.steel),n(s,10.108,d,.28,.09,3.55,e.lamp)}}for(let o=0;o<u.rows;o++)n(-Y/2,9.85,1.14+u.along*o,Y,.31,.22,e.steel);const G=new _;return G.setAttribute("position",new q(L,3)),G.setAttribute("finish",new I(D,1)),G}function pe(F,A,L=T(F,Q)){const D=new O({uniforms:{daylight:R,grain:A,...N},side:W,vertexShader:`
attribute float finish;
flat varying float kind;
varying vec3 p;
void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,fragmentShader:`
uniform bool daylight;
uniform sampler2D grain;
flat varying float kind;
varying vec3 p;
    ${J}
    ${K}
${U}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
vec3 eye=cameraPosition-p;
vec3 view=normalize(eye);
vec2 uv=westHallPosition(p.xz);
float indoor=westHallCover(uv);
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.)*(1.-indoor);
float pool=westHallLight(uv);
vec3 light=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.4):vec3(.35,.47,.72);
light=mix(light,vec3(.29,.33,.41)+vec3(.54,.44,.319)*pool,indoor*.86);
float spec=pow(max(0.,dot(n,normalize(sunVector+view))),34.)*sun;
vec2 sampleAt=vec2(uv.x+.56*uv.y,uv.y*.76+p.y);
float patina=texture2D(grain,sampleAt/4.7).r-.5;
float dust=texture2D(grain,sampleAt/27.).r-.5;
float scuff=texture2D(grain,sampleAt*vec2(.031,.01)).r-.5;
vec3 c=vec3(.071,.077,.081);
if(kind==${e.oxide}.)c=vec3(.323,.193,.132);
if(kind==${e.polished}.)c=mix(vec3(.409,.434,.449),horizonColor(reflect(-view,n)),.54);
if(kind==${e.steel}.)c=vec3(.195,.229,.244);
if(kind==${e.safetyYellow}.)c=vec3(.994,.742,.18);
if(kind==${e.white}.)c=vec3(.923,.891,.813);
if(kind==${e.red}.)c=vec3(.822,.124,.086);
if(kind==${e.concrete}.)c=vec3(.56,.555,.53);
if(kind==${e.glazing}.){
float along=abs(n.x)>.5?uv.y:uv.x;
vec2 grid=abs(fract(vec2(along/1.53,(p.y-4.)/3.15))-.5);
float frame=smoothstep(.454,.486,max(grid.x,grid.y));
c=mix(vec3(.135,.202,.24)+pool*vec3(.345,.221,.1),vec3(.392,.423,.451),frame);
if(p.y>8.1)c=vec3(.35,.372,.38);
}
if(kind==${e.paving}.)c=vec3(.543,.537,.515)*(1.-.24*smoothstep(.46,.51,max(abs(fract(uv.x*1.26)-.5),abs(fract(uv.y*1.26)-.5))));
float facet=dot(n,normalize(vec3(-.413,.86,-.286)));
float coat=.894+.184*facet+.16*patina+.114*dust;
if(kind==${e.safetyYellow}.){
float wear=smoothstep(.32,.54,dust+.72*scuff+.47*patina);
c=mix(c,vec3(.375,.226,.103),wear*.74);
c*=.81+.19*smoothstep(4.05,4.87,p.y);
}
if(kind==${e.concrete}.){
float groove=1.-smoothstep(.01,.024+fwidth(p.y),abs(fract(p.y*.63)-.5));
c*=1.+.23*scuff-.18*groove-.28*exp(-abs(p.y-9.78)*3.);
}
c*=light*coat;
if(kind==${e.rubber}.) c+=vec3(.069,.077,.081)*(.55+.35*facet+.22*patina);
if(kind==${e.polished}.) c+=vec3(.14,.147,.152)*max(0.,n.y);
if(kind==${e.steel}.||kind==${e.safetyYellow}.) c+=vec3(.18,.156,.118)*pow(max(0.,dot(n,normalize(view+vec3(.15,1.,-.1)))),12.);
c+=spec*(kind==${e.polished}.?.47:.127);
if(kind==${e.lamp}.)c=vec3(1.,.945,.799)*1.24;
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),f=new X(L,D);return f.name="Central station track ends",f.layers.enable(1),f}export{ne as mountEntries,pe as trackEnds};
