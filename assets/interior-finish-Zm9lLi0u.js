import{di as me,h as Se,C as Te,B as Re,cz as Ee,ai as Ve,dj as Ue,dk as Fe,cc as He,aH as Ne}from"./index-CK_sgxzH.js";import{a as g,r as O,b as De}from"./carriage-materials-DwkqJ94K.js";import{g as q,c as v,v as ge,t as Be}from"./vehicle-datum-Cws8wCYW.js";import{h as u,z as Me,x as ve}from"./broad-list-uRrbIZsR.js";import{m as Oe}from"./metro-Bqh2XIwX.js";import{a as M,c as ee,b as P,s as Pe,h as Ge,d as xe}from"./commuters-B9PiTrzf.js";import{h as ne,c as le}from"./card-only-RD6dG7wJ.js";import{c as We,p as Ye}from"./portrait-CmAxvoLu.js";import{n as je}from"./route-stops-DC4pziUS.js";import{cq as Xe,cd as Ze,aB as Ke,$ as ye,aD as Je,am as Qe,V as ue,cB as et}from"./core-ChOuTcgi.js";import{I as be}from"./kauppatori-CjxHMb_m.js";import{t as tt}from"./metro-cabin-CozAvcP2.js";import{h as at}from"./three-kWXabk0O.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./stream-prefix-T_fmCed_.js";import"./portrait-sheet-BVy6SJ6M.js";import"./metro-leaves-B3eC8GLL.js";const ce=e=>{const[a,i,o]=Pe[e];return`int ${e}Of(float slot){
float n=mod(slot*${a}.+${i}.,101.);
return ${o.map(s=>`int(step(${s}.,n))`).join("+")};
}`},G=ee.flat(),te=(e,a)=>`const vec3 ${e}[${a.length}]=vec3[${a.length}](${a.map(i=>`vec3(${[1,3,5].map(o=>((parseInt(i.slice(o,o+2),16)/255)**2.2).toFixed(4))})`)});`,ot=`
 ${ce("group")}
 ${ce("pursuit")}
const int castOrder[${G.length}]=int[${G.length}](${G});
const ivec2 castRange[4]=ivec2[4](${ee.map((e,a)=>`ivec2(${ee.slice(0,a).flat().length},${e.length})`)});
 ${te("castHair",Ge)}
 ${te("castSkin",xe)}
int faceOf(float slot,float vehicle){
ivec2 range=castRange[groupOf(slot)];
return castOrder[range.x+int(mod(slot*3.+floor(vehicle*97.),float(range.y)))];
}`,W=me(),ae=`(coat.a==${v.passenger}.||coat.a==${g.passenger}.)`,we=e=>e.toFixed(4),qe="(-20.)",ke=`
float lightly(float seed){
float cold=chill+.3*(fract(seed*17.3)-.5);
return step(cold,.6)+step(cold,.3);
}

float wearOf(float v){float w=floor(v);return w>=${q.sleeve}.?w-${q.sleeve}.:w;}`;function Y(e,a){const i=new Float32Array(Math.ceil((e.at(-1).slot+1)/a)*3),o=new Float32Array(a);for(const{slot:s,x:l,y:f,z:m,facing:c}of e)i.set([m,f,c],Math.floor(s/a)*3),o[s%a]=l;return{defines:{SEAT_ROWS:i.length/3,SEATS_ACROSS:a},uniforms:{seatRows:{value:i},seatColumns:{value:o}}}}const st=`
#if defined(CABIN) || defined(CARRIAGE)
uniform bool faceReady;
uniform vec3 seatRows[SEAT_ROWS];
uniform float seatColumns[SEATS_ACROSS];
uniform float chill;
 ${ke}

flat varying vec4 person;
flat varying vec3 mane;
varying vec3 restHead;
 ${ot}
#endif`,it=`
#if defined(CABIN) || defined(CARRIAGE)
#ifdef CABIN
float journey=motion.y;
#else
float journey=${W.active}?0.:.328;
#endif
bool head=coat.a>=${u.skin}.&&coat.a<=${u.ear}.;
restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-${Me});
person=vec4(0.);mane=vec3(0.);
if(coat.a==${u.fallback}.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
#ifdef CABIN
if((head&&floor(uv.x)==${ne}.)||coat.a==${v.hand}.){
float seed=fract(${ne}.*.618034+journey);
person=vec4(floor(seed*${We}.),1.-smoothstep(.004,.023,abs(fract(waveTime*(.217+.093*seed)+seed*31.7)-.5)),${M.rest}.,seed);
if(head){
vec2 neck=DRIVER_PIVOT;
float turn=.049*sin(waveTime*.87+seed*51.)+.104*pow(max(0.,sin(waveTime*.54+seed*7.)),18.);
mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
p.xz=neck+rot*(p.xz-neck);
nn.xz=rot*nn.xz;
}
}else
#endif
if(head||${ae}){
float slot=floor(uv.x),seed=fract(slot*.618034+journey),wear=wearOf(uv.y);
#ifdef CABIN
if(seed<.14){gl_Position=vec4(0.,0.,2.,1.);return;}
#else
if(!${W.active}&&seed<.41){gl_Position=vec4(0.,0.,2.,1.);return;}
#endif
vec3 row=seatRows[int(slot/float(SEATS_ACROSS))];
vec3 hip=vec3(seatColumns[int(mod(slot,float(SEATS_ACROSS)))],row.y,row.x);
float high=max(0.,p.y-hip.y),t=waveTime,own=seed*43.;
int pursuit=pursuitOf(slot);
bool asleep=pursuit==${M.doze},reading=pursuit==${M.phone}||pursuit==${M.book};
float blink=1.-smoothstep(.004,.023,abs(fract(t*(.217+.093*seed)+own)-.5));
person=vec4(float(faceOf(slot,journey)),asleep?1.:max(blink,reading?.42:0.),float(pursuit),seed);

float breath=sin(t*(asleep?1.05:1.35+.35*seed)+own),chest=smoothstep(.1,.42,high);
if(!head&&wear<4.)p.xz+=nn.xz*.0032*breath*chest*(1.-smoothstep(.5,.6,high));
p.y+=.003*breath*chest;


vec2 give=vec2(.007*sin(t*.37+own),.006*cos(t*.29+own*2.));
if(${W.active})give+=sway*.17;
p.xz+=give*high*(.35+.65*high);
if(!head&&lightly(seed)>0.){
float along=fract(uv.y);
if(wear<4.){

p.xz-=nn.xz*.011*smoothstep(0.,.1,high)*(1.-smoothstep(.54,.57,high));
p.y-=.6*max(0.,high-.6);
}else if(wear==${q.knit}.){
if(high>.68){
if(along<.06){gl_Position=vec4(0.,0.,2.,1.);return;}

p-=nn*.007;restHead.y=${qe};
}else if(high>.5&&along>.095&&along<.205){

vec2 neck=hip.xz+vec2(0.,.02*row.z);
p.xz=neck+(p.xz-neck)*mix(.92,.62,smoothstep(.1,.15,along));
}
}
}

if(head||(high>.68&&(wear==${q.knit}.||wear==${q.plastic}.))){
float glance=smoothstep(.55,.85,sin(t*(.21+.1*seed)+own))-smoothstep(.62,.9,sin(t*(.17+.08*seed)+own*1.7));
float yaw=asleep?0.:(reading?.11:.3)*glance+.02*sin(t*.53+own);

float drowse=fract(t*.041+seed),nod=asleep?.17*smoothstep(0.,.8,drowse)*(1.-smoothstep(.9,.93,drowse)):.03*sin(t*.31+own)-(reading?.12*max(0.,glance):0.);
vec3 q=p-hip-vec3(0.,.651,.02*row.z);
mat2 rot=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
q.xz=rot*q.xz;nn.xz=rot*nn.xz;
vec2 tip=vec2(0.,row.z*nod)+1.6*give;
p=hip+vec3(0.,.651,.02*row.z)+q+vec3(tip*q.y,-dot(tip,q.xz)).xzy;
}
}
#endif`,nt=`
if(head||finish==${v.hand}.||${ae}){
int cast_=int(person.x);
vec3 bare=castSkin[cast_];
mane=castHair[cast_];
if(finish==${u.skin}.||finish==${u.ear}.)tint=bare;
if(finish==${u.hair}.)tint=mane;
#ifdef CABIN
if(finish==${v.hand}.)tint=bare*vec3(.9,.86,.83);
#endif
if(${ae}){
float wear=wearOf(uv.y),light=lightly(person.w);
if(wear==${q.skin}.)tint=bare*vec3(.9,.86,.83);

if(wear<4.&&fract(journey*5.3+person.w*7.)>.5)tint=mix(tint.brg,tint.ggg,.25);


if(wear<4.&&light>1.){
float shirt=fract(person.w*29.);
tint=mix(tint,shirt<.28?vec3(.6,.59,.55):shirt<.44?vec3(.3,.42,.58):shirt<.57?vec3(.5,.19,.17):shirt<.69?vec3(.22,.31,.2):
shirt<.8?vec3(.58,.4,.12):vec3(.06,.085,.15),.85);
}
if(wear==${q.knit}.&&light>0.)tint=p.y-seatRows[int(floor(uv.x)/float(SEATS_ACROSS))].y>.68?mane:bare*vec3(.9,.86,.83);
}
}`,re=`
flat varying vec4 person;
flat varying vec3 mane;
varying vec3 restHead;
 ${Ye}
uniform sampler2D fabricSheet;
uniform bool fabricReady;
uniform float waveTime,chill;
 ${ke}
 ${te("castSkin",xe)}
const float beards[${P.length}]=float[${P.length}](${P.map(we)});


vec3 visage(vec3 skin){
vec3 q=restHead;
float x=abs(q.x),angle=degrees(atan(x,q.z-.022)),fine=fwidth(q.y);
vec3 c=skin;
if(faceReady){
vec3 neutral=pow(skin,vec3(1./2.2));
c*=pow(clamp(complexion(q,neutral,person.xy)/neutral,vec3(.07),vec3(1.6)),vec3(2.));
}



vec2 socket=vec2((x-.024)*48.,(q.y-1.669)*95.),wing=vec2((x-.017)*150.,(q.y-1.634)*70.),mouth=vec2(x*38.,(q.y-1.6035)*330.),lip=vec2(x*50.,(q.y-1.589)*140.);
float shut=(.42*exp(-dot(socket,socket))+.3*exp(-dot(wing,wing))+.25*exp(-dot(mouth,mouth))+.2*exp(-dot(lip,lip)))*smoothstep(.05,.08,q.z);
c*=1.-shut*vec3(.85,1.,1.05);
vec2 cheek=vec2((x-.05)*27.,(q.y-1.632)*30.);
c*=1.-vec3(0.,.08,.07)*exp(-dot(cheek,cheek));

float line=mix(1.726+.007*smoothstep(12.,32.,angle),1.7,smoothstep(42.,62.,angle));
line=mix(line,1.648,smoothstep(66.,79.,angle));
line=mix(line,1.6,smoothstep(97.,116.,angle));
float stray=(.0026*sin(angle*2.9+3.*sin(angle*1.1))+.0018*sin(angle*8.3))*(1.-smoothstep(.0012,.004,fine));

float cover=smoothstep(line-.012,line+.006+fine,q.y+2.2*stray);

c*=1.-.24*smoothstep(line-.03,line-.006,q.y)*smoothstep(.0,.05,q.z);
float grain=.87+.1*sin(angle*3.7+2.*sin(angle*1.3))*(1.-smoothstep(.0008,.003,fine));
float beard=beards[int(person.x)]*smoothstep(47.,60.,angle)*(1.-smoothstep(94.,106.,angle))
*(1.-smoothstep(-.012,.012,q.y+stray-mix(1.606,1.652,smoothstep(50.,86.,angle))))*smoothstep(1.553,1.572,q.y);

c*=1.-.24*smoothstep(38.,84.,angle)*(1.-.5*smoothstep(1.66,1.7,q.y));
c=mix(c,mix(skin*.6,mane,.55),.7*beard);
c=mix(c,mane*grain,cover);

return c*mix(.62,1.,smoothstep(1.54,1.58,q.y));
}

vec3 gaze(vec3 c){
float x=abs(restHead.x),y=restHead.y;
float eye=(1.-smoothstep(.003,.01,abs(y-1.665)))*(1.-smoothstep(.008,.018,abs(x-.032)))*smoothstep(.06,.099,restHead.z)*(1.-person.y);
vec2 shine=vec2(x-.0305,y-1.667);
return c*(1.-.25*eye)+vec3(.4,.46,.55)*eye*(1.-smoothstep(.0005,.0018+fwidth(y)*.44,length(shine)));
}


vec3 strands(vec3 c,vec3 q){
float a=atan(q.x,q.z),wide=length(fwidth(q.xz))/max(.04,length(q.xz));


float comb=person.w*13.-floor(person.w*13.)>.5?1.:-1.,ahead=smoothstep(-.3,.5,q.z);
float part=abs(a*comb-.62+.1*sin(q.y*19.))*length(q.xz);
float shade=1.-.5*ahead*smoothstep(.2,.45,q.y)*(1.-smoothstep(.01,.06+wide*.05,part));
shade*=mix(.84,1.,smoothstep(.05,.35,mapUV.y));
a+=comb*ahead*1.5*q.y;
float phase=31.*a+1.6*sin(7.*a+local.y*23.)+.8*sin(17.*a);
float locks=sin(phase)*(1.-smoothstep(.9,3.2,38.*wide));
float fibre=sin(173.*a+2.*sin(phase))*(1.-smoothstep(.9,3.2,190.*wide));
float satin=pow(1.-abs(q.y-.42),9.);
float mass=sin(9.*a+2.1*sin(4.*a+person.w*40.))*(1.-smoothstep(.9,3.2,12.*wide));
return shade*(c*(.8+.1*mass+.13*locks+.13*fibre+.22*max(0.,q.y))+(c*.5+.004)*satin*(1.+.44*locks+.57*fibre));
}
float wearing(){return wearOf(mapUV.y);}
vec3 garment(vec3 dye,vec3 m){
float wear=wearing(),px=length(fwidth(local));
vec2 q=vec2(fract(mapUV.x),fract(mapUV.y));
float light=lightly(person.w);
if(wear==${q.knit}.&&light>0.)return dye;
if(wear<4.&&light>0.){


bool sleeve=mapUV.y>=${q.sleeve}.;
float hem=.3,edge=fwidth(q.y);
float crease=sin(q.y*(sleeve?46.:31.)+5.*sin(q.x*(sleeve?9.:7.)+person.w*30.))*(1.-smoothstep(.1,.35,edge*4.));
dye*=(1.+.07*crease)*(.8+.2*smoothstep(-.8,.6,m.y));
if(sleeve&&light>1.){
vec3 arm=castSkin[int(person.x)]*vec3(.9,.86,.83)*(.8+.2*smoothstep(-.8,.6,m.y));
dye=mix(dye*(1.-.3*smoothstep(hem-.03,hem,q.y)),arm*mix(.7,1.,smoothstep(hem,hem+.06,q.y)),smoothstep(hem-edge,hem+edge,q.y));
}
return dye;
}
if(wear<4.){

if(fabricReady){
vec2 panel=vec2(mod(wear,2.),floor(wear*.5));
float weave=texture(fabricSheet,.5*(panel+clamp(vec2(q.x,q.y),.02,.98)),.5).r-(wear==2.?.491:wear==3.?.437:.399);
dye=dye*(1.+(wear==3.?1.7:2.1)*weave)+max(0.,weave)*(wear<2.?.07:.015);
}
return dye*(.8+.2*smoothstep(-.8,.6,m.y));
}
if(wear==${q.trousers}.){
float bunch=exp(-pow((q.y-.62)*7.,2.))+.6*smoothstep(.8,1.,q.y);
float twill=sin((local.x+local.y+local.z)*2600.)*(1.-smoothstep(.0004,.0014,px));
return dye*(1.+.12*bunch*sin(q.y*70.+9.*sin(q.x*17.))+.12*twill)*(.62+.38*smoothstep(-1.,.5,m.y));
}
if(wear==${q.knit}.){

float a=atan(m.x,m.z),fold=q.y>.65?1.6:1.;
float rib=cos(a*24.*fold)*(1.-smoothstep(.25,1.4,length(fwidth(m.xz))*24.)),stitch=sin(local.y*820.+cos(a*24.*fold)*1.5)*(1.-smoothstep(.0012,.004,px));
return dye*(.9+.16*rib+.12*stitch)*(q.y>.65?1.08:1.);
}
if(wear==${q.bag}.){
vec2 e=min(q,1.-q);
float web=sin(local.x*1900.)*sin((local.y+local.z)*1900.)*(1.-smoothstep(.0005,.0016,px));
float zip=1.-smoothstep(.008,.014+fwidth(q.y),abs(q.y-.74));
float strap_=1.-smoothstep(.05,.055+fwidth(q.x),abs(abs(q.x-.5)-.24));
return dye*(1.+.15*web)*(1.-.35*strap_)*mix(.7,1.,smoothstep(0.,.05,min(e.x,e.y)))+zip*.05;
}
if(wear==${q.book}.){
vec2 e=min(q,1.-q);
float fade=1.-smoothstep(.3,.9,fwidth(q.y*21.)),line=step(.42,fract(q.y*21.))*step(.09,e.x)*step(.08,e.y)*step(q.x,.91-.25*step(.93,fract(floor(q.y*21.)*.377)));
return dye*(1.-.5*mix(.45*step(.09,e.x)*step(.08,e.y),line,fade))*mix(.72,1.,smoothstep(0.,.2,e.x));
}
if(wear==${q.skin}.){


dye*=1.-.36*smoothstep(.1,.36,q.y)*step(q.y,.41);
float lane=abs(fract(q.x*8.)-.5),finger=smoothstep(.5,.62,q.y);
return dye*(1.-.4*finger*smoothstep(.36,.5,lane)*(1.-smoothstep(.25,.8,fwidth(q.x*8.))))*(1.-vec3(0.,.1,.09)*exp(-pow((q.y-.5)*9.,2.)));
}
if(wear==${q.boot}.)return dye*(m.y<-.3?.4:1.)+.03*smoothstep(.4,1.,m.y);
return dye;
}

vec3 handset(){
vec2 q=vec2(fract(mapUV.x),fract(mapUV.y));
float scroll=q.y*7.-floor(waveTime*.31+person.w*20.)-smoothstep(0.,.12,fract(waveTime*.31+person.w*20.));
vec2 id=vec2(floor(scroll),person.w*31.),f=vec2(q.x,fract(scroll));
vec3 pick_=hash3(id);
float mine=step(.5,pick_.x),long_=.35+.45*pick_.y;
float bubble=step(.12,f.y)*step(f.y,.86)*(mine>.5?step(1.-long_,f.x)*step(f.x,.94):step(.06,f.x)*step(f.x,long_));
vec3 c=mix(vec3(.55,.6,.66),mix(vec3(.9),vec3(.1,.42,.75),mine),bubble);
if(person.w>.6)c=mix(vec3(.08,.09,.11),mix(vec3(pick_.x),pick_,.35)*vec3(.62,.58,.55)+.1,step(.04,f.y)*step(.06,f.x)*step(f.x,.94));
c=mix(c,vec3(.12,.22,.34),step(.9,q.y));
return c*(daylight?.62:.8)*step(max(abs(q.x-.5)*2.,abs(q.y-.5)*2.),.95);
}`,$e=`
vec3 worn=vec3(dot(n,cabinX),n.y,dot(n,cabinZ));
bool dressed=finish==RIDER;
if(dressed)albedo=garment(albedo,worn);
if(finish==${u.skin}.)albedo=visage(albedo);
if(finish==${u.hair}.&&mapUV.y<.2){

float turn=atan(worn.x,worn.z);
if(mapUV.y<.1+.015*sin(turn*7.+person.w*50.)+.02*sin(turn*23.)+.035*sin(turn*61.+2.*sin(turn*9.))+.035*sin(turn*190.)*(1.-smoothstep(.004,.016,fwidth(turn))))discard;
}
if(finish==${u.ear}.){

float in_=mapUV.y;
albedo*=1.-vec3(.5,.62,.64)*(.55*exp(-pow((in_-.5)*9.,2.))+smoothstep(.72,1.,in_));
}`,ze=`
 if(finish==${u.hair}.||(dressed&&wearing()==${q.knit}.&&lightly(person.w)>0.&&restHead.y<.5*${qe}))c=strands(c,worn);
 if(finish==${u.skin}.&&faceReady)c=gaze(c);
 if(dressed&&wearing()==${q.phone}.)c=handset();`,lt=e=>({RIDER:we(e?g.passenger:v.passenger)});function ct(){const e={value:null},a={value:!1},i={value:0};let o,s,l=-1/0,f={},m={};function c(n,t,d,p,x="#e1eff9",C=470){o.font="600 "+p+"px Arial",o.fillStyle=x,o.fillText(n,t,d,C)}function h(n,t,d,p,x){o.fillStyle=x,o.fillRect(n,t,d,p)}function F(n,t,d,p,x,C){const b=(k,z,y,E,A,L=150)=>c(k,z,y,E,A,Math.min(L,.33*E*String(k).length));h(12,524,488,232,"#060d14");for(let k=0;k<=32;k++){const z=(.75+1.5*k/32)*Math.PI,y=k%4===0,E=k*2.5<=t;h(256+63*Math.cos(z)-3,646+104*Math.sin(z)-(y?8:4),6,y?16:8,E?d:y?"#6d8593":"#294451")}const R=String(t).length;b(t,256-R*15.5,676,94,"#e7fcff"),b("km/h",238,728,28,"#a6bdc5"),b(n.line,36,624,88,d),b(n.to||"—",36,692,38,"#c6d4de",140),h(352,560,2,160,"#253c4a"),p&&b(p,370,624,44,"#ffd991",118),x&&(b(C?"SEURAAVA":"LÄHIN",370,664,26,"#a6bdc5",118),b(x[2],370,706,38,"#e1eff9",118))}function H(n,t,d){if(!d||!(t!=null&&t[d.index]))return void(f={});const x=f.stops===t&&f.id===n.id&&f.to===n.to&&d.index===f.index+1&&(d.past<14||d.past<40&&n.speed<2.5);return x||(f={stops:t,id:n.id,to:n.to,index:d.index}),{index:f.index,left:x?0:d.left,waiting:x,requested:d.requested}}function _(n,t){return Number.isFinite(n.acceleration)?Ee(n):(m.id!==n.id||!(t-m.at<5)||t<m.at?m={id:n.id,at:t,speed:n.speed,rate:0}:t-m.at>=1&&(m={id:n.id,at:t,speed:n.speed,rate:(n.speed-m.speed)/(t-m.at)}),n.speed>=.7&&m.rate<=-.4)}function B(n,t,d,p,x){if(a.value=!!n,!n){s=void 0,i.value=0,f={};return}if(!o){const w=document.createElement("canvas");w.width=512,w.height=768,o=w.getContext("2d");const U=new Xe(w);U.anisotropy=4,e.value=U}const C=Se(n),b=C==null?"–":Math.max(0,Math.round(C*3.6)),R=ve[n.mode],k=!!R.carriage,z=(t==null?void 0:t.id)===n.id?t.stops:void 0;x=H(n,z,x);const y=!!x,E=_(n,d),A=n.doors===1||y&&(x.waiting||x.requested||x.left<180&&E)||i.value===1&&n.speed<3;i.value=+A;const L=s&&s.stopping===A&&s.known===y&&Te(s.service,n)&&s.stops===z&&s.speed===b&&s.priority===p;if(L&&d>=l&&d-l<.25)return;l=d;const r=y?x.index:je(n,t);if(L&&s.nearest===r)return;if(s={service:Re(n),stops:z,speed:b,nearest:r,priority:p,stopping:A,known:y},k){h(0,0,512,768,"#edf1ee");const w="#192837",U="#087cae";if(h(0,0,512,102,"#f8f8f3"),h(13,10,89,82,"#864388"),c(n.line,32,75,63,"white",60),c(n.to||"—",120,69,55,w,382),h(0,102,512,3,"#a4abb2"),r>=0){const V=Math.min(4,t.stops.length-r);h(55,153,9,83*(V-1),"#864388");for(let S=0;S<V;S++){const N=153+83*S;o.beginPath(),o.arc(59,N,S?11:18,0,Math.PI*2),o.fillStyle="#864388",o.fill(),c(t.stops[r+S][2],102,N+15,45,w,396)}}else c(n.to||n.line,35,288,54,w,436);h(0,430,512,82,U),c(A?"Pysähtyy":r>=0?y?"Seuraava":"Lähin · arvio":"HSL",18,484,35,"white",234),c(b+" km/h",301,484,39,"white",196),h(0,512,512,256,"#060d14"),F(n,b,"#c58bf0",p,t==null?void 0:t.stops[r],y),e.value.needsUpdate=!0;return}const I=R.surface==="rail"?"#45ddba":"#51caff";h(0,0,512,768,"#08151e"),h(8,8,496,45,"#253d4d"),c("LINJA",20,39,23),p&&c(p,115,40,26,"#ffd991",226),c(n.id.split("/")[0],354,39,23,I,136),c(n.line,18,142,87,I,143),c(n.to||"—",171,120,41,void 0,317),h(16,161,480,2,"#495968"),c(b,20,225,53),c("km/h",114,223,25,"#b5cadc");for(let w=0;w<32;w++)h(209+w*9,193,6,26,w*2.5<b?I:"#294451");if(h(8,264,496,45,"#253d4d"),c(y?"SEURAAVA · NÄSTA":"PYSÄKIT",20,295,23),A?(h(330,268,162,37,"#c3271b"),c("PYSÄHTYY",341,295,24,"#fff",140)):c("ARVIO",399,294,19,I),r>=0){const w=y?r:Math.max(0,r-1),U=Math.min(3,t.stops.length-w);h(35,345,5,(U-1)*60,I);for(let V=0;V<U;V++){const S=V+w===r,N=346+60*V;o.beginPath(),o.arc(37,N,S?13:9,0,2*Math.PI),o.fillStyle=S?I:"#c6d4de",o.fill(),c(t.stops[w+V][2],69,N+11,34,S?I:"#c6d4de",416)}}else c(n.to||"—",24,419,41);F(n,b,I,p,t==null?void 0:t.stops[r],y),e.value.needsUpdate=!0}return{uniforms:{instruments:e,riding:a,halt:i},update:B}}const j=88,fe=56,X=72,Z=32,rt=1.125,pe=.375,Ae=Object.freeze({width:j,height:fe,depth:X,scale:Z,lower:rt,overhang:pe,halfWidth:j/(2*Z),end:X/Z-pe,cells:j*fe*X}),{width:Ie,height:_e,depth:Ce,scale:ft,lower:pt,overhang:ht,halfWidth:dt,end:he}=Ae;function mt(e){const a=Ae.cells;if(e.length!==a*2)throw Error("Incorrect coach light volume");const i=new Uint8Array(a*4);for(let s=0;s<a;s++){i[4*s+3]=255;const l=e[2*s]*256+e[2*s+1];i[4*s]=Math.round(255*(l>>10)/63),i[4*s+1]=Math.round(255*(l>>5&31)/31),i[4*s+2]=Math.round(255*(l&31)/31)}const o=new Ze(i,Ie,_e,Ce);return o.format=Ke,o.magFilter=o.minFilter=ye,o.needsUpdate=!0,o}function gt(e){const a={cabLight:{value:null},litCab:{value:!1}};let i=!1;async function o(){if(!i){i=!0;try{const s=await be("/"+e+"-irradiance.bin");if(!s.ok)throw Error("Missing coach light volume");const l=await new Response(s.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();a.cabLight.value=mt(new Uint8Array(l)),a.litCab.value=!0}catch{console.warn("Using ambient cab lighting",e)}}}return{uniforms:a,load:o}}const vt=`
uniform highp sampler3D cabLight;
uniform bool litCab;
varying vec3 coachNormal;
vec3 insideLight(vec3 c,vec3 albedo,vec3 pos,vec3 normal,vec3 v,float key,float kind){
float depth=pos.z-(CAB_NOSE);
float seat=DRIVER_PIVOT.x;
if(!litCab||depth>=${he.toFixed(5)}||kind==${v.diffuser}.)return c;
vec3 N=normalize(coachNormal);
vec3 cell=vec3(pos.x+${dt.toFixed(5)},pos.y-${pt.toFixed(5)},depth+${ht.toFixed(5)});
vec3 sampleAt=(cell+N*.048)*${ft}./vec3(${Ie}.,${_e}.,${Ce}.);
vec3 light=texture(cabLight,sampleAt).rgb;
float ao=smoothstep(.15,.94,light.r);
float openLight=light.g;
float strip=light.b;
float facing=max(0.,dot(N,normalize(vec3(-.32*pos.x,.36,-1.))));
float lateral=smoothstep(.28,1.3,abs(pos.x))*max(0.,N.x*sign(pos.x));
vec3 sky=vec3(.69,.85,1.09)*(.38+1.17*facing)*openLight;
vec3 ceiling=vec3(1.,.928,.81)*strip*(.43+.75*max(N.y,0.));
vec3 base=daylight?vec3(.346,.395,.469):vec3(.236,.224,.211);
vec3 lighting=base*(.34+.87*ao);
if(daylight){
lighting+=sky+vec3(.54,.677,.815)*lateral+.21*ceiling;
lighting+=key*vec3(.98,.85,.67)*min(1.,openLight*1.52+lateral);
}else{
lighting+=ceiling*1.42+openLight*vec3(.192,.273,.466);
float hand=length(vec3(abs(pos.x-seat)-.35,pos.y-1.69,depth-.37));
lighting+=vec3(.05,.15,.27)*exp(-hand*3.48)*(.65+.4*facing);

lighting*=mix(.42,1.,smoothstep(.7,1.35,depth));
}
vec3 result=albedo*lighting;
float mask=1.-smoothstep(1.38,${(he-.005).toFixed(5)},depth);
float rim=pow(1.-clamp(dot(normal,v),0.,1.),3.);
if(kind==${u.skin}.||kind==${u.ear}.||kind==${v.hand}.){

result*=daylight?vec3(1.04,.89,.79):vec3(1.08,1.,.95);
result+=albedo*vec3(.094,.133,.188)*(.44+.56*facing)*(1.-openLight);
result+=vec3(.036,.024,.021)*pow(facing,12.)*openLight;
}else{
float edge=pow(max(0.,dot(reflect(-v,normal),vec3(.37,.891,.26))),18.);
result+=vec3(.079,.091,.111)*(rim*.44+edge)*(.11+openLight+strip);
if(kind==${v.upholstery}.||kind==${u.hair}.)result+=.19*c;
if(kind==${ge.matte}. || kind==${v.sleeve}.){

vec2 centre=vec2(pos.x-seat, pos.z-(DRIVER_Z));
bool uniformCoat=abs(centre.x)<.26 && centre.y<.13 && centre.y>-.36 && pos.y<1.92;
if(uniformCoat){
float phase=163.*pos.y+28.*abs(centre.x)+84.*depth;
result*=.93+.065*sin(phase)*(1.-smoothstep(1.,3.,fwidth(phase)));
if(albedo.r>.28)result*=daylight?.78:.54;
result+=vec3(.015,.021,.029)*rim;
}
}
}
return mix(c,result,mask);
}`;function xt(e,a){const{width:i,height:o,signature:s}=a,l=new DataView(e);if(l.getUint32(0,!0)!==i||l.getUint32(4,!0)!==o||l.getUint32(8,!0)!==s||e.byteLength!==12+2*i*o)throw Error("Lightmap and train geometry differ");const f=new Je(new Uint8Array(e,12),i,o,Qe);return f.minFilter=f.magFilter=ye,f.generateMipmaps=!1,f.needsUpdate=!0,f}function yt(e){const a={carriageLight:{value:null},litCarriage:{value:!1}};let i=!1;async function o(){if(!(i||!e)){i=!0;try{const s=await be("/carriage-light.bin");if(!s.ok)throw Error("Train lightmap unavailable");const l=await new Response(s.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f=xt(l,e);await Ve(),a.carriageLight.value=f,a.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:a,load:o}}const K=new ue,J=new ue,de=new et;function ut(e,{side:a,along:i,roll:o,heave:s,heading:l}){if(!(a||i||o||s))return;const f=Math.sin(l),m=Math.cos(l);K.set(f,0,-m),J.set(m,0,f),e.position.addScaledVector(J,-.13*a+.004*o).addScaledVector(K,-.16*i),e.position.y+=.0015*s,e.quaternion.premultiply(de.setFromAxisAngle(J,.045*i+8e-4*s)).premultiply(de.setFromAxisAngle(K,-.055*a+.0012*o)),e.updateMatrixWorld()}const bt=58,wt=3.1,qt=.42,Q=(e,a)=>Math.min(a,Math.max(-a,e));function kt(){const e={value:new Float32Array(2)},a=[0,0],i=[0,0],o=[0,0],s=[0,0],l={side:0,along:0,roll:0,heave:0,heading:0};let f=0,m,c,h,F,H,_;function B(){e.value.fill(0),a[0]=a[1]=i[0]=i[1]=0,_=void 0,s[0]=s[1]=0,o[0]=o[1]=l.side=l.along=l.roll=l.heave=0}function n(t,d){const p=(d-c)/1e3;if(!(t&&t.id===m)||!(p>=0&&p<.4))B();else if(p>.004){const C=t.pace??Math.hypot(t.x-h,t.z-F)/p,b=((t.angle-H+540)%360-180)*Math.PI/180/p;if(C>45)B();else{const R=1-Math.exp(-p*5),k=_??C;_=k+(C-k)*R,i[0]+=(Q(_*b/9.8,.3)-i[0])*R,i[1]+=(Q((_-k)/p/9.8,.3)-i[1])*R,f+=_*p;const z=Fe(f,_),y=Ue(t.mode,f,_),E=[.02*z,.012*z+.03*y];for(let A=Math.ceil(p/.02),L=p/A;A;A--)for(let r=0;r<2;r++){s[r]+=L*(30*(i[r]-o[r])-11*s[r]),o[r]+=L*s[r];const I=e.value[r];a[r]+=L*(bt*(i[r]+E[r]-I)-wt*a[r]),e.value[r]=Q(I+L*a[r],qt)}l.heading=t.angle*Math.PI/180,l.side=o[0],l.along=o[1],l.roll=z,l.heave=y}}else return;m=t==null?void 0:t.id,c=d,h=t==null?void 0:t.x,F=t==null?void 0:t.z,H=t==null?void 0:t.angle}return{uniform:e,lean:l,update:n}}const T=me(),$t=De.map(e=>`finish==${e}.`).join("||"),$=(...e)=>e.map(a=>`finish==${v[a]}.`).join("||"),D=e=>e.toFixed(6),oe=ct(),ie=kt();function oa(e,a,i,o,s){ie.update(e,performance.now()),oe.update(e,a,i,o,s)}const zt=matchMedia("(prefers-reduced-motion: reduce)");function sa(e){zt.matches||ut(e,ie.lean)}function At(e){const{width:a,pitch:i,depth:o,segment:s,design:l}=e;return{HALF_WIDTH:D(a/2),BAY_PITCH:D(i),BAY_PHASE:D((l.bayCount-1)/2%1),CAR_PITCH:D(s),CAR_HALF:D(o/2)}}const It=`
varying vec3 cabinX,cabinZ;
uniform vec2 sway;
 ${st}
#if defined(CABIN) || defined(GLAZING)
varying vec4 lampRay;
uniform sampler2D lampField;
uniform vec2 lampCorner;
#endif
#ifdef CABIN
varying vec3 room;


vec3 saloonField(vec3 p,vec3 n){
vec2 a=vec2(-HALF_WIDTH-p.x,2.03-p.y),b=vec2(HALF_WIDTH-p.x,a.y);
float da=dot(a,a),db=dot(b,b);
float sky=max(0.,.34+.66*dot(n.xy,a)*inversesqrt(da+.01))/(.62+1.25*da)
+max(0.,.34+.66*dot(n.xy,b)*inversesqrt(db+.01))/(.62+1.25*db);
vec2 u=vec2(-CEILING_LIGHT.x-p.x,CEILING_LIGHT.y-p.y),w=vec2(CEILING_LIGHT.x-p.x,u.y);
float lu=inversesqrt(dot(u,u)+.012),lw=inversesqrt(dot(w,w)+.012);
float strip=max(0.,.2+.8*dot(n.xy,u)*lu)*lu+max(0.,.2+.8*dot(n.xy,w)*lw)*lw;

float low=smoothstep(.6,1.75,p.y);
float ao=(.36+.64*low)*(1.-.42*smoothstep(.36,.6,abs(p.x))*(1.-smoothstep(.72,1.12,p.y)));
return ao*vec3(sky,strip,.3-.1*n.y);
}
#endif`,_t=`
 ${it}
#ifdef CABIN
if(coat.a==${v.strap}.){

vec2 swing=(${T.active}?sway:vec2(0.))+.022*vec2(sin(waveTime*2.3+p.z*5.),cos(waveTime*1.9+p.z*9.));
p.xz+=uv.y*swing;
p.y+=.5*uv.y*dot(swing,swing);
}
#endif`,Ct=`
cabinX=m[0].xyz;cabinZ=m[2].xyz;
#if defined(ARTICULATED) && defined(USE_INSTANCING)
cabinX=mat3(m)*vec3(joint[0].x,0.,joint[0].y);
cabinZ=mat3(m)*vec3(joint[1].x,0.,joint[1].y);
#endif
#ifdef CABIN


room=saloonField(normal.y<-.9&&abs(position.x)<.6?vec3(.3*position.x,position.yz):position,normal);
#endif
#if defined(CABIN) || defined(GLAZING)

lampRay=vec4(0.);
vec2 st=(wp.xz-lampCorner)/384.;
if(all(greaterThan(st,vec2(.01)))&&all(lessThan(st,vec2(.99)))){
vec4 field=textureLod(lampField,st,0.);
if(field.a>.014){
vec3 source=field.rgb/field.a;
vec3 l=vec3((source.x-.5)*36.,max(.4,source.z*128.-10.-wp.y),(source.y-.5)*36.);
lampRay=vec4(dot(l,cabinX),l.y,dot(l,cabinZ),field.a);
}
}
#endif`,se=`
varying vec3 cabinX,cabinZ;
uniform float roadFilm,halt,frost;

vec3 switchCap(vec3 c){
vec2 q=vec2(fract(mapUV.x)-.5,mapUV.y-.5),a=abs(q);
float id=floor(mapUV.x),px=length(fwidth(mapUV));
float d=id<1.?abs(length(q)-.2):id<2.?abs(max(a.x,a.y)-.17):id<3.?max(a.x-.04,a.y-.22):max(a.y-.04,a.x-.22);
float mark=1.-smoothstep(.035,.05+px,d);
return c*(.75+.5*smoothstep(.5,.36,max(a.x,a.y)))+mark*(daylight?vec3(.4,.43,.42):vec3(.3,.37,.3));
}


float newsprint(){
vec2 q=vec2(mapUV.x,fract(mapUV.y*2.));
float fine=1.-smoothstep(.25,.7,fwidth(q.y*46.));
float column=step(abs(fract(q.x*4.)-.5),.455)*step(abs(q.x-.5),.46);
float line=step(.45,fract(q.y*46.))*step(.12,fract(sin(floor(q.y*46.)*12.9+floor(q.x*4.)*78.2)*437.5)*1.2+.5-fract(q.x*4.)*.6);
float ink=mix(.4,line,fine)*column*step(q.y,.8)*step(.05,q.y);
if(mapUV.y>.5){
vec2 photo=abs(q-vec2(.68,.55))-vec2(.25,.17);
if(max(photo.x,photo.y)<0.)ink=.45+.35*sin(q.x*19.+2.*sin(q.y*13.));
ink=max(ink,step(abs(q.y-.9),.045)*step(abs(q.x-.4),.32)*.95);
}
return ink;
}
vec3 toCabin(vec3 d){return vec3(dot(d,cabinX),d.y,dot(d,cabinZ));}


float seenLit(){
vec3 seat=local+toCabin(V);
return ${T.active}&&abs(seat.x)<1.5&&abs(seat.y-1.9)<.95?0.:litWithin();
}
vec3 hash3(vec2 p){
return fract(sin(vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))))*43758.5453);
}


float opening(vec3 p,vec3 d,float soft){
float s=d.x<0.?-1.:1.;
#ifdef EMU
float t=(1.59-s*p.x)/max(.001,abs(d.x));
vec2 q=vec2(p.z,p.y)+vec2(d.z,d.y)*t;
float b=soft+.006*t;
return smoothstep(1.62-b,1.66+b,q.y)*(1.-smoothstep(2.71-b,2.75+b,q.y));
#elif defined(HALF_WIDTH)
float t=(HALF_WIDTH-s*p.x)/max(.001,abs(d.x));
float ahead=(p.z-(CAB_NOSE)-.12)/max(.001,-d.z);
if(ahead<t){
vec2 screen=p.xy+d.xy*ahead;
float b=soft+.006*ahead;
return step(p.z,CAB_NOSE+1.3)*smoothstep(1.34-b,1.38+b,screen.y)*(1.-smoothstep(2.6-b,2.64+b,screen.y))
*(1.-smoothstep(1.06-b,1.1+b,abs(screen.x)));
}
vec2 q=vec2(p.z,p.y)+vec2(d.z,d.y)*t;
float b=soft+.006*t;
#ifdef ARTICULATED
float along=q.x-CAR_PITCH*floor(q.x/CAR_PITCH+.5);
#else
float along=q.x;
#endif
float post=abs(fract(along/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
return smoothstep(1.38-b,1.41+b,q.y)*(1.-smoothstep(2.6-b,2.64+b,q.y))
*smoothstep(.05-b,.06+b,post)*(1.-smoothstep(CAR_HALF-.27-b,CAR_HALF-.25+b,abs(along)));
#else
return 0.;
#endif
}


vec3 lampSweep(vec3 world,vec3 p,vec3 n){
vec2 st=(world.xz-lampCorner)/384.;
if(any(lessThan(st,vec2(.01)))||any(greaterThan(st,vec2(.99))))return vec3(0.);
vec4 field=textureLod(lampField,st,0.);
if(field.a<.014)return vec3(0.);
vec3 source=field.rgb/field.a;
vec3 l=normalize(toCabin(vec3((source.x-.5)*36.,max(.4,source.z*128.-10.-world.y),(source.y-.5)*36.)));
return field.a*vec3(1.,.66,.34)*opening(p,l,.09)*(.22+max(0.,dot(n,l)));
}`,Lt=`
 ${vt}
const float stripX=CEILING_LIGHT.x, stripY=CEILING_LIGHT.y;
varying vec3 room;
varying vec4 lampRay;
vec3 saloonLight(vec3 p,vec3 n,float key){
float lamps=room.y*.3+room.z*.72,seen=seenLit();
if(daylight){

vec3 light=vec3(.36,.414,.48)*skyLight*(.78*room.x+room.z)+vec3(.058,.052,.043)*room.y+2.6*seen*lamps*saloonLamp;
return key>.001?light+vec3(1.9,1.68,1.36)*sunLight*key*opening(p,toCabin(sunVector),.004):light;
}
vec3 light=vec3(1.,.83,.62)*lamps*(1.+2.2*seen);

if(lampRay.w>.014){
vec3 l=normalize(lampRay.xyz);
light+=lampRay.w*vec3(2.3,1.52,.78)*opening(p,l,.09)*(.22+max(0.,dot(n,l)));
}
return light;
}

float stripShine(vec3 p,vec3 r,float sharp){
vec2 u=vec2(-stripX-p.x,stripY-p.y),w=vec2(stripX-p.x,u.y);
vec2 a=max(vec2(0.),vec2(dot(r.xy,u),dot(r.xy,w)));
float reach=dot(r.xy,r.xy);

a=pow(a*a/(max(1.e-5,reach)*vec2(dot(u,u),dot(w,w))+1.e-6),vec2(.5*sharp));
return (a.x+a.y)*smoothstep(.01,.25,reach);
}


vec3 cabinGleam(vec3 p,vec3 r,float sharp,float soft){
vec3 out_=daylight?vec3(.82,.93,1.08)*skyLight*smoothstep(-.35,.3,r.y):vec3(.05,.06,.1);
vec3 room=daylight?vec3(.2,.22,.24)*skyLight:vec3(.17,.14,.105);
return mix(room,out_,opening(p,r,soft))+vec3(1.,.87,.66)*stripShine(p,r,sharp)*(daylight?.5:1.25);
}
vec3 cabinMirror(vec3 p,vec3 r,float sharp){return cabinGleam(p,r,sharp,.05);}
#ifdef ARTICULATED
const vec3 threadA=vec3(.24,.42,.09),threadB=vec3(.5,.46,.32),cardInk=vec3(.0,.24,.13);
#else
const vec3 threadA=vec3(.14,.36,.62),threadB=vec3(.62,.25,.07),cardInk=vec3(.0,.16,.42);
#endif


vec3 moquette(vec2 q,vec3 base){
vec2 g=q*61.;
float aa=length(fwidth(g));

vec2 block=sin(q*vec2(41.,37.)+1.3*sin(q.yx*19.));
base*=1.+.2*smoothstep(-.25,.25,block.x*block.y)-.1;
if(aa<1.5){
vec2 id=floor(g),f=fract(g)-.5;
vec3 h=hash3(id);
float a=floor(h.x*4.)*.7854,c=cos(a),s=sin(a);
vec2 d=abs(vec2(c*f.x+s*f.y,c*f.y-s*f.x)-vec2(0.,.12*(h.z-.5)));
float dash=(1.-smoothstep(.075-.4*aa,.085+.5*aa,d.y))*(1.-smoothstep(.29-.4*aa,.3+.5*aa,d.x));
base=mix(base,h.y<.42?threadA:h.y<.6?threadB:base*2.4,dash*step(.5,h.z)*(.35+.45*h.x)*(1.-smoothstep(.6,1.5,aa)));
vec2 yarn=q*vec2(930.,1150.);
float fine=1.-smoothstep(.7,2.4,length(fwidth(yarn)));
base*=1.+fine*(.2*sin(yarn.x)*sin(yarn.y)+.1*sin(yarn.x*.31+7.*h.y));
}
return base;
}`,St=`
   ${$e}


if((finish==${ge.matte}.||finish==${v.sleeve}.)&&length(V)<.75
&&(local.z>DRIVER_Z-.14||abs(local.x-DRIVER_PIVOT.x)<.125))discard;
vec3 cn=normalize(coachNormal);
vec3 rl=toCabin(r);
float nail=0.;
if(finish==${v.hand}.){

float across=mapUV.x*2.-1.,t=mapUV.y;
if(t<1.01){

float mid=(t-.43)*30.,far=(t-.72)*38.;
float crease=(.55+.45*cos(mid*7.))*exp(-mid*mid)+.7*(.5+.5*cos(far*7.))*exp(-far*far);
albedo*=mix(vec3(1.),vec3(1.07,.83,.8),.75*exp(-mid*mid*.12)+.7*smoothstep(.72,.95,t));
albedo*=1.-.2*crease;
vec2 q=vec2(across/.7,(t-.905)/.068);
float d=dot(q*q,q*q),aa=fwidth(d)+.05;
nail=1.-smoothstep(1.-aa,1.+aa,d);
float rim=nail*smoothstep(.35,1.,d);
albedo=mix(albedo,mix(albedo,vec3(.62,.42,.37),.55),nail)*(1.-.28*rim);
albedo=mix(albedo,vec3(.68,.6,.53),nail*smoothstep(.55,.8,q.y)*.7);
}else{

float k=smoothstep(2.35,2.95,t),lane=across*2.35;
float ridge=cos(6.2832*lane)*k;
albedo*=(1.+.07*ridge)*mix(vec3(1.),vec3(1.05,.88,.85),k*.7);
}

vec2 pore=local.xz*1700.+local.y*900.;
albedo*=1.+.045*sin(pore.x)*sin(pore.y)*(1.-smoothstep(.7,2.4,length(fwidth(pore))));
}
vec3 fill=saloonLight(local,cn,key);
c=albedo*fill;
if(finish==${u.skin}.||finish==${u.ear}.||finish==${v.hand}.)
c*=vec3(1.1,1.05,1.);
c=insideLight(c,albedo,local,n,v,key,finish);
if(finish==${v.hand}.){

c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,vec3(.74,.76,.8));


float gloss=pow(max(0.,rl.y),mix(5.,26.,nail))*smoothstep(.15,-.5,rl.z);
c+=(daylight?vec3(.75,.85,.95)*skyLight:vec3(.1,.1,.12))*gloss*mix(.045,.2,nail);
float edge=1.-abs(dot(v,n));
c+=albedo*vec3(.13,.028,.012)*edge*edge*(daylight?1.:.25);
}`,Tt=`
   ${ze}
if(finish==${v.diffuser}.){

float tube=1.-smoothstep(.1,.52,abs(mapUV.x-.5));
c=albedo*(daylight?1.05:1.5)*(.82+.3*tube);
if(riding&&${T.active}&&h<2.1&&coachNormal.z>.71){
#ifdef ARTICULATED
float band=abs(local.x)<.21?2.:local.x>0.?1.:0.;
#else
float band=local.x>.44?2.:0.;
#endif
vec2 q=vec2(mapUV.x,(2.-band+mapUV.y)/3.);
vec3 lcd=texture2D(instruments,q).rgb;
c=lcd*lcd*(daylight?1.06:.86)+vec3(.003,.008,.012);
c+=.05*cabinMirror(local,rl,30.)*(.4+fres);
}
}else if(${$("grip","pole")}){


bool steel=finish==${v.grip}.;
vec3 mirror=cabinMirror(local,rl,steel?26.:44.);

float brush=.45+.55*smoothstep(-.35,.5,rl.y);
c=steel?albedo*(.3*fill+.95*mirror)*brush+.2*fres*mirror
:c+mirror*(.07+.6*fres);
}else if(${$("ceiling")}){

float z=local.z*.78,x=abs(local.x);
float seam=abs(fract(z)-.5)/.78,aa=fwidth(local.z);
float gap=1.-smoothstep(.0025,.004+aa,seam);
float edge=x<.62?1.-smoothstep(.003,.006+fwidth(x),abs(x-.36)):0.;
vec2 slot=vec2(fract(local.z*64.)-.5,(x-.44)*9.);
float vent=x<.62&&abs(fract(z*.5)-.5)<.17?step(abs(slot.x),.24)*step(abs(slot.y),.38)*(1.-smoothstep(.25,.7,fwidth(local.z*64.))):0.;
float near=exp(-7.*abs(x-stripX));
c+=albedo*near*(daylight?vec3(.16,.145,.12):vec3(.5,.41,.29));
c*=1.-.55*max(gap,edge)-.6*vent;
}else if(${$("floor")}){

float worn_=sin(local.x*5.3+1.9*sin(local.z*2.1))*sin(local.z*3.1+2.3*sin(local.x*3.7));
float walked=1.-smoothstep(.12,.34,abs(local.x));
c*=.93+.09*worn_+.06*walked;
vec2 smear=vec2(local.x*7.+3.*sin(local.z*.9),local.z*2.3);
vec3 mark=hash3(floor(smear));
vec2 at=fract(smear)-.5;
c*=1.-.3*step(.72,mark.x)*(1.-smoothstep(.01,.03+fwidth(smear.x),abs(at.x+.25*(mark.y-.5)-.35*at.y*(mark.z-.5))))*(1.-smoothstep(.1,.42,abs(at.y)));

vec2 g=local.xz*105.;
float aa=length(fwidth(g));
vec3 chip=hash3(floor(g));
c*=1.+(1.-smoothstep(.5,1.6,aa))*(chip.x>.83?1.1*chip.y:-.2*chip.z);
float x=abs(local.x);
float rib=abs(fract(local.x*31.)-.5);
c*=1.-.32*(1.-smoothstep(.3,.6,fwidth(local.x*31.)))*(1.-smoothstep(.07,.13,rib))*(1.-smoothstep(.3,.36,x));
float gloss=.05+.5*fres;
float wet=max(roadFilm,.8*frost);
if(wet>.02){


float well=max(1.-smoothstep(.25,.5,x),smoothstep(.45,.7,-local.x)*.8);
float blot=sin(local.x*9.+2.1*sin(local.z*3.7))*sin(local.z*5.3+1.7*sin(local.x*6.1))+.35*sin(local.z*17.+3.*sin(local.x*13.));

float pool=smoothstep(-.1,1.,blot)*well*wet;
c*=1.-.14*wet*well-.13*pool;
gloss+=wet*well*(.04+.3*fres)+pool*(.05+.4*fres);
float slush=frost*well*smoothstep(.75,.95,blot+.5*chip.z);
c=mix(c,fill*vec3(.5,.52,.55),.6*slush);
}


c+=gloss*cabinGleam(local,rl,20.,.4);
}else if(${$("poster")}){

vec2 q=mapUV*vec2(1.5,1.);
float px=length(fwidth(q));
c=vec3(.84,.85,.82);
c=mix(c,cardInk,smoothstep(.86-px,.86,q.y));
vec3 inks[4]=vec3[4](vec3(.0,.35,.18),vec3(.02,.24,.62),vec3(.78,.2,.05),vec3(.45,.06,.35));
for(int i=0;i<4;i++){
float k=float(i);
float y=.16+.17*k+.1*clamp((q.x-.35-.13*k)*4.,-1.,1.)*(k>1.5?-1.:1.);
float d=abs(q.y-y);
c=mix(inks[i],c,smoothstep(.011,.013+px,d));
vec2 stop_=vec2((fract(q.x*7.+.3*k)-.5)/7.,q.y-y);
c=mix(vec3(.93),c,smoothstep(.009,.011+px,length(stop_)));
}
float frame=min(min(mapUV.x,1.-mapUV.x)*1.5,min(mapUV.y,1.-mapUV.y));
c*=smoothstep(.0,.03,frame)*fill;
c+=.05*cabinMirror(local,rl,60.)*(.5+4.*fres);
}else if(${$("paper")}){
c*=1.-.62*newsprint();
}else if(${$("screen")}){
vec2 q=vec2(mapUV.x,(1.+mapUV.y)/3.);
c=riding&&${T.active}?pow(texture2D(instruments,q).rgb,vec3(2.))*(daylight?1.5:1.15):vec3(.004,.012,.018);
c+=.06*cabinMirror(local,rl,60.)*(.4+3.*fres);
}else if(${$("signal")}){

vec2 q=mapUV-.5;
float d=length(q),px=fwidth(d);
float face=step(.5,abs(cn.z));
vec3 cap=mix(vec3(.8,.52,.05),vec3(.25,.03,.02),smoothstep(.1+px,.1,max(abs(q.x)*.45,abs(q.y)*1.9)));
c=mix(c,cap*fill,face*(1.-smoothstep(.3-px,.3,d)));

bool lit=${T.active}&&halt>.5;
c+=face*(daylight?.2:.8)*(lit?2.6:1.)*vec3(1.,.13,.04)*(1.-smoothstep(.0,.04+px,abs(d-.36)));
if(lit)c+=face*vec3(.75,.16,.05)*(1.-smoothstep(.1,.42,d));
c+=.05*stripShine(local,rl,20.);
}else if(${$("strap")}){
float web=sin(mapUV.y*1450.)*(1.-smoothstep(.001,.004,fwidth(mapUV.y)));
float hem=1.-smoothstep(.0,.1,min(mapUV.x,1.-mapUV.x)-.05);
c*=1.+.22*web-.3*hem;
c+=.05*stripShine(local,rl,9.);
}else if(${$("gloss")}){
c=c*.35+(.045+.7*fres)*cabinMirror(local,rl,70.);
}else if(${$("key")}){
if(coachNormal.y>.3||coachNormal.z>.5)c=switchCap(c);
c+=.06*stripShine(local,rl,12.);
}else if(${$("dash","hide")}){

vec2 g=(abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*1500.;
float aa=length(fwidth(g));
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6));
c*=1.+.14*grain*(1.-smoothstep(.8,2.6,aa));
float sheen=pow(1.-abs(dot(v,n)),3.);
c+=vec3(.05,.058,.066)*(daylight?skyLight:vec3(.1))*(.4*sheen+.5*smoothstep(.55,1.,cn.y))*(1.+.3*grain*(1.-smoothstep(.8,2.6,aa)));
c+=(daylight?.045:.02)*stripShine(local,rl,8.);
if(finish==${v.hide}.){

float dash=smoothstep(.2,.35,abs(fract(mapUV.x*88.)-.5));
c+=fill*.34*dash*(1.-smoothstep(.012,.02+fwidth(mapUV.y),abs(mapUV.y-.5)));
}
}else if(${$("pad","upholstery")}){
vec2 q=abs(cn.x)>.72?local.zy:vec2(local.x,abs(cn.y)>.62?local.z:local.y);
vec3 cloth=moquette(q,albedo);

float rim=1.-abs(dot(v,n));
c*=cloth/max(albedo,vec3(.004));
c*=.84+.3*rim*rim;
if(finish==${v.upholstery}.){
vec2 e=min(mapUV,1.-mapUV)*vec2(.43,.5);
float d=min(e.x,e.y),aa=max(.0008,fwidth(d));

float pipe=1.-smoothstep(.006,.006+aa,d);
float seam=1.-smoothstep(.0012,.0014+aa,abs(d-.0095));
c=mix(c,fill*albedo*.55+.05*stripShine(local,rl,6.),pipe*.85);
c*=1.-.55*seam*min(1.,.003/aa);
}
}else if(${$("moulding","seatback")}){
float px=length(fwidth(local));


if(px<.011){


vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
float det=abs(du.x*dv.y-du.y*dv.x);
vec3 dx=dFdx(local), dy=dFdy(local);
vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
vec2 edge=min(mapUV,1.-mapUV)*size;
float d=min(edge.x,edge.y);
if(d<.012){
float aa=max(.0006,.6*px);
float bevel=min(1.,.0022/aa)*(1.-smoothstep(.0022-aa,.0022+aa,d))*smoothstep(.011,.007,px);
c+=fill*(.05+.12*albedo)*bevel*((edge.y<edge.x ? mapUV.y : .39)-.15);
}
}

if(px<.00139){
vec2 g=floor((abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*720.);
c*=1.+(1.-smoothstep(.35,1.,px*720.))*.13*(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-.5);
}
if(finish==${v.seatback}.&&abs(cn.x)<.6){

vec2 q=vec2(abs(mapUV.x-.5)*.422,mapUV.y*.715);
vec2 in_=vec2(.165,.27)-abs(vec2(q.x,q.y-.37));
float d=min(in_.x,in_.y),aa=max(.0012,fwidth(d));
c*=1.-.34*(1.-smoothstep(.0015,.0015+aa,abs(d)))-.05*smoothstep(0.,aa,d);
float rub=sin(local.x*47.+3.*sin(local.y*31.))*sin(local.y*23.+2.*sin(local.x*61.));
c*=1.-.1*smoothstep(.2,.9,rub)*smoothstep(.5,.2,q.y);
c*=1.-.3*smoothstep(.09,.085,q.y);
}

c+=(.02+.2*fres)*((daylight?.4*skyLight:vec3(.12))+(daylight?.5:1.25)*vec3(1.,.87,.66)*stripShine(local,rl,9.));
}`,Rt=`
   ${$e}
vec3 p=local;
float x=abs(p.x);
float ceiling=1.-smoothstep(.0,1.63,x);
float edge=1.-smoothstep(1.18,1.53,x);
float up=smoothstep(.86,2.88,h);
float panel=abs(fract(p.z/1.69)-.5);
vec3 cn=vec3(dot(n,cabinX),n.y,dot(n,cabinZ));
vec3 rl=toCabin(r);
float warmth=(.44+.33*up+.14*n.y+.18*ceiling)*(1.-.16*smoothstep(.36,.5,panel)*up);
float shadow=1.-.28*smoothstep(1.21,1.48,x);
shadow*=1.-.27*exp(-abs(h-2.67)*7.)*smoothstep(.97,1.37,x);
shadow*=1.-.32*exp(-abs(h-1.58)*12.)*smoothstep(1.24,1.48,x);
vec3 indirect=mix(vec3(.24,.275,.34),vec3(.44,.49,.59),edge);
float seen=seenLit();
vec3 lit=vec3(1.,.817,.614)*warmth*((daylight?.32:1.)+1.3*seen)+indirect*(daylight?.52*skyLight:vec3(.34));


bool baked=litCarriage&&(${$t});
if(baked){
vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
vec3 skylight=energy.x*vec3(.89,1.04,1.27);
vec3 lamp=energy.y*vec3(1.,.844,.677);
lit=daylight?.76*skylight*skyLight+(.27+2.4*seen)*lamp:(1.55+1.6*seen)*lamp+.12*skylight;
shadow=.95+.05*shadow;
}
vec3 surface=albedo;
vec3 coat_=vec3(0.);

vec2 lampAxis=normalize(vec2(-p.x,2.947-h)+.0001);
float lampLine=max(0.,dot(rl.xy,lampAxis));
vec3 pane=daylight?vec3(.8,.92,1.08)*skyLight*smoothstep(-.35,.3,rl.y):vec3(.04,.05,.09);
if(finish==${g.floor}.){

vec2 g=p.xz*95.;
vec3 chip=hash3(floor(g));
surface*=1.+(1.-smoothstep(.5,1.6,length(fwidth(g))))*(chip.x>.82?.7*chip.y:-.12*chip.z);
float aisle=1.-smoothstep(.18,.37,abs(p.x-AISLE));
if(!baked){
surface*=.43+.58*aisle;
shadow*=.53+.47*aisle;
}
coat_=(.05+.55*fres)*(pane*opening(p,rl,.12)+vec3(1.,.82,.6)*pow(lampLine,30.)*2.2);
}
if(finish==${g.upholstery}.){


float across=(p.x+(p.x<AISLE-.055?SEAT_LEFT:SEAT_RIGHT))/.47+.5;
float centre=abs(fract(across)-.5);
vec2 q=vec2(p.x,abs(cn.y)>.62?p.z:h);
vec2 g=vec2(q.x+q.y,q.x-q.y)*74.;
float aa=length(fwidth(g));
vec2 f=abs(fract(g)-.5);
vec3 seed=hash3(floor(g));
float check=smoothstep(.36-aa,.36+aa,max(f.x,f.y));
surface*=1.+(1.-smoothstep(.4,1.2,aa))*(.34*(seed.x-.45)-.3*check);
surface=mix(surface,FLECK,(1.-smoothstep(.2,.7,aa))*step(.9,seed.y)*(1.-check)*.75);
vec2 yarn=q*1050.;
surface*=1.+.16*sin(yarn.x)*sin(yarn.y)*(1.-smoothstep(.7,2.4,length(fwidth(yarn))));
if(!baked)surface*=.65+.35*smoothstep(1.28,1.62,h);
float bolster=smoothstep(.27,.36,centre);
float seam=1.-smoothstep(.004,.007+fwidth(across),abs(centre-.335));
surface*=1.-.45*seam;
shadow*=1.-.36*smoothstep(.41,.5,centre)+.1*bolster*(1.-smoothstep(.4,.46,centre));
shadow*=1.-.44*exp(-15.*abs(h-1.809))*(1.-smoothstep(.28,.37,centre));
surface*=.88+.4*pow(1.-abs(dot(v,n)),2.);
}
if(finish==${g.headrest}.){

float centre=abs(fract((p.x+(p.x<AISLE-.055?SEAT_LEFT:SEAT_RIGHT))/.47+.5)-.5)*.47;
vec2 g=(abs(cn.y)>.6?p.xz:abs(cn.x)>.6?p.zy:p.xy)*610.;
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
surface*=1.+.16*grain;
float px=fwidth(centre);
float row=1.-smoothstep(.0009,.0011+px,abs(centre-.138));
surface=mix(surface,vec3(.55,.36,.33),row*step(.6,abs(cn.z))*step(.35,fract(h*130.))*min(1.,.0018/max(px,.0002)));
coat_=vec3(1.,.85,.66)*(.1*pow(lampLine,9.)+.2*pow(lampLine,60.))*(1.+.5*grain)+pane*.1*opening(p,rl,.15)*(.3+fres);
coat_+=vec3(.039,.022,.018)*(1.-smoothstep(.0,.053,abs(h-2.059)));
}
if(finish==${g.paper}.)surface*=1.-.62*newsprint();
if(finish==${g.threshold}.){
vec2 grid=p.xz*48.;
float d=length(fract(grid)-.5);
float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
}
if(finish==${g.partition}.){
vec2 q=vec2(x-1.189,h-2.32);
float seam=max(abs(q.x)-.172,abs(q.y)-.281);
surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
float latch=length(vec2(q.x-.128,q.y));
surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
surface*=.7+.3*smoothstep(.637,.74,x);
coat_=.035*pane*opening(p,rl,.2);
}
if(finish==${g.metal}.){

float brush=1.+.06*sin(p.z*4200.+h*700.)*(1.-smoothstep(.0003,.0012,length(fwidth(p))));
vec3 room=daylight?vec3(.3,.32,.35)*skyLight:vec3(.3,.25,.19);
lit=lit*.22+brush*(mix(room*(.55+.6*max(0.,rl.y)),pane,opening(p,rl,.08))+vec3(1.,.85,.64)*pow(lampLine,34.)*1.5);
coat_=vec3(.12,.109,.105)*fres;
}
if(finish==${g.passenger}.||finish==${u.skin}.||finish==${u.hair}.){
shadow*=.76+.24*n.y+.13*abs(dot(n,v));
shadow*=.6+.4*smoothstep(1.3,1.81,h);
}
if(finish==${g.grille}.){
float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
}
if(finish==${g.rack}.){


float u=p.z*${O.frequency.toFixed(6)},wide=fwidth(u);
float gap=${O.halfGap}*(1.-smoothstep(.22,.6,wide));
float off=abs(fract(u)-.5);
float runner=min(abs(x-1.13),abs(x-1.33));
if(off<gap&&runner>.006&&x<${O.edge})discard;
float turn=runner<.006&&off<gap?runner/.006:clamp((.5-off)/(.5-gap),0.,1.);
float round_=sqrt(max(0.,1.-turn*turn));
surface*=mix(.42+.62*round_,.5,smoothstep(.22,.6,wide));
coat_=(daylight?vec3(.3,.33,.37)*skyLight:vec3(.3,.25,.19))*pow(round_,9.)*(1.-smoothstep(.2,.5,wide))*.6;
}
if(finish==${g.bellows}.)surface*=.78+.22*cos(p.z*56.);
if(daylight){

float rise=(1.59+sign(roofCast.x)*p.x)/max(.001,abs(roofCast.x));
float stanchion=abs(fract((p.z-roofCast.y*rise+.29)/2.055+.5)-.5);
float sun=key>.001?key*opening(p,toCabin(sunVector),.004)*smoothstep(.027,.058,stanchion):0.;
lit+=vec3(.89,.99,1.21)*skyLight*.12*smoothstep(.32,1.5,x)+vec3(2.5,2.24,1.85)*sunLight*sun;
}else lit+=2.1*lampSweep(cameraPosition-V,p,cn);
c=surface*lit*shadow+coat_;`,Et=`
   ${ze}
if(finish==${g.lamp}.){
float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
}
if(finish==${g.monitor}.){
vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
vec3 screen=texture2D(instruments,q).rgb;
c=${T.active} && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
c+=.02*fres+.05*pane*opening(p,rl,.03);
}
if(finish>=${g.desk}.&&finish<=${g.toggle}.){

if(!riding||!${T.active}||length(V)>3.2)discard;
vec2 g=(abs(cn.y)>.6?p.xz:p.xy)*1500.;
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
float up=.5+.5*cn.y,rim=pow(1.-abs(dot(v,n)),3.);
vec3 sky=daylight?vec3(.62,.74,.9)*skyLight:vec3(.13,.145,.185);
c=albedo*(sky*(.35+.75*up)+(daylight?vec3(1.,.87,.68)*key*.8:vec3(0.)))*(1.+.13*grain);
c+=sky*(daylight?1.:.5)*(.035*rim+.03*smoothstep(.55,1.,cn.y)*(1.+.3*grain));
if(finish==${g.toggle}.)c=switchCap(c);
if(finish==${g.gauge}.){
vec3 lcd=texture2D(instruments,mapUV).rgb;
c=lcd*lcd*(daylight?.8:.36)+.03*sky;
}
}
if(finish==${g.destination}.)c=${T.active}?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);`,Vt=`
vec3 beads(vec2 q,float px,float amount,float cut){
vec2 id=floor(q),f=fract(q)-.5;
vec3 h=hash3(id);

float patch_=.5+.5*sin(id.x*cut+2.*sin(id.y*cut*.7))*sin(id.y*cut*1.3+1.7*sin(id.x*cut*.6));
float live=step(h.z,(.2+.75*amount)*(.25+.95*patch_));
if(live<.5)return vec3(0.);
vec3 k=hash3(id+31.);


vec2 a=f-(h.xy-.5)*.42,b=a-(k.xy-.5)*.5;
a+=.035*sin(a.yx*17.+h.xy*6.);
a.y*=a.y>0.?.82:1.12;
float r=.09+.23*k.z*k.z,s=r*(.4+.45*h.x);
float u=max(0.,1.-dot(a,a)/(r*r)),w=max(0.,1.-dot(b,b)/(s*s));
float body=u+w,soft=min(1.,px/r);
return vec3((u*a/r+w*b/s)/max(.02,body),smoothstep(.02,.1+soft,body))*(1.-smoothstep(.45,1.1,soft));
}
vec4 waterDrops(vec2 g,float px,float amount){
float streak=0.;
vec3 drop=beads(g*vec2(118.,109.)+3.7,px*114.,amount,.31);
drop.z*=.7;
vec3 large=beads(mat2(.96,-.28,.28,.96)*g*33.,px*33.,amount*.8,.67);
drop=mix(drop,large,step(.02,large.z));
vec2 lane=g*vec2(8.5,2.1);
vec3 s=hash3(vec2(floor(lane.x),7.));

float t=waveTime*(.05+.17*s.x)+s.y*9.;
float fall=t+.13*sin(6.2832*t);
vec3 e=hash3(vec2(floor(lane.x),floor(lane.y+fall)));
float live=step(e.y,.2+.7*amount);
if(live>.5){
float bend=.16*sin(g.y*7.+s.z*6.)+.07*sin(g.y*23.+s.x*9.);
vec2 m=vec2(fract(lane.x)-.5-bend-.3*(s.z-.5),fract(lane.y+fall)-.14-.2*e.x)/vec2(8.5,2.1);
float r=.003+.0028*e.z*e.z;
vec2 q=vec2(m.x,m.y*(m.y>0.?.55:1.))/r;
float head=1.-smoothstep(.75-px/r,1.+px/r,length(q));

float up=smoothstep(0.,.006,m.y)*(1.-smoothstep(.04,.27,m.y));
float path=(1.-smoothstep(.45*r,.95*r+px,abs(m.x)))*up;
float pearl=smoothstep(.25,.8,sin(g.y*310.+4.*sin(g.y*83.)))*smoothstep(.05,.12,m.y);
drop.z*=1.-.95*path;
drop=mix(drop,vec3(m.x/r,.35,(.5+.5*pearl)*(1.-smoothstep(.12,.27,m.y))),path);
drop=mix(drop,vec3(q,1.),head);
streak=path*(1.-head);
}
return vec4(drop,streak);
}`,Ut=se+`
uniform float waveTime;
varying vec4 lampRay;
 ${Vt}
#ifdef HALF_WIDTH




vec3 mirroredCabin(vec3 p,vec3 d,float px){
float s=p.x<0.?-1.:1.;
if(d.x*s>-.02)return vec3(0.);
float inward=-d.x*s;
float far=(abs(p.x)+HALF_WIDTH)/inward;
float roof=d.y>.001?(2.66-p.y)/d.y:1.e3,ground=d.y<-.001?(p.y-.63)/-d.y:1.e3;

vec3 q=p+d*((abs(p.x)-.62)/inward);
float row=abs(fract(q.z/BAY_PITCH*2.+BAY_PHASE*2.)-.5);
float seat=(1.-smoothstep(1.76,1.8,q.y))*(1.-smoothstep(.16,.22,row));
q=p+d*((abs(p.x)-.47)/inward);
float pole=abs(fract(q.z/(BAY_PITCH*2.)+.4)-.5)*BAY_PITCH*2.;
if(pole<.018||abs(q.y-2.368)<.017)return vec3(.1,.07,.018);
float t=min(far,min(roof,ground));
q=p+d*t;
if(t==roof){
float band=abs(abs(q.x)-CEILING_LIGHT.x);


float aa=.0015+px*t/max(.12,d.y);
float tube=min(1.,.02/aa)*(1.-smoothstep(.02-aa,.02+aa,band));
float cover=1.-smoothstep(.053-aa,.053+aa,band);
#ifdef CAB_NOSE
tube*=.25+.75*smoothstep(1.5,6.5,q.z-(CAB_NOSE));
#endif
return vec3(1.,.86,.66)*(2.1*tube+.2*cover+.045+.07*exp(-14.*band));
}
vec3 near=vec3(.012,.018,.02);
if(t==ground)return mix(vec3(.014),near,seat);
float post=abs(fract(q.z/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
float hole=smoothstep(1.38,1.42,q.y)*(1.-smoothstep(2.6,2.64,q.y))*smoothstep(.045,.06,post);
return mix(vec3(.05,.045,.037)*(1.-hole),near,seat);
}
#endif`,Ft=`
vec3 rl=toCabin(r);
vec3 film=vec3(0.);
float side=step(.5,abs(dot(n,cabinX)));
vec2 pane=vec2(mix(local.x,local.z,side),h);

float smudge=onboard?.5+.5*sin(pane.x*7.+3.1*sin(pane.y*5.3))*sin(pane.y*11.+2.3*sin(pane.x*4.1)):0.;
#ifdef HALF_WIDTH
if(onboard&&!daylight&&!rear&&side>.5)film=mirroredCabin(local,rl,length(fwidth(rl)));
#endif
#ifdef EMU
if(onboard&&!daylight){

float across=max(.05,abs(rl.x));
float slope=rl.y/across;
float y=h+slope*1.59;
float z=local.z+rl.z/across*1.59;
float led=(1.-smoothstep(.012,.02+fwidth(y),abs(y-2.95)))*(1.-smoothstep(.43,.49,abs(fract(z/1.69)-.5)));
float rack=1.-smoothstep(.018,.056,abs(h+2.6*slope-2.68));
float high=h+slope*.75;
float seat=(1.-smoothstep(1.92,2.08,high))*(1.-smoothstep(.13,.27,abs(fract((local.z+rl.z/across*.75)/1.065)-.5)));
film=vec3(1.,.823,.614)*(1.9*led+.05*rack+.07*exp(-abs(y-2.91)*9.)+.03*smoothstep(2.3,2.9,y));
film=mix(film,mix(vec3(.014,.014,.018),vec3(.05,.008,.011),smoothstep(1.7,1.82,high)),seat);
}
#endif
if(onboard){
if(!daylight){
film*=(.15+.75*edgeFade*sqrt(edgeFade))*(1.+.3*smudge);
float bright=max(film.r,max(film.g,film.b));


float cover=clamp(1.7*bright/(1.+bright),0.,.8);
coated=mix(coated,film/max(.001,bright),cover/(alpha+cover+.0001));
alpha+=cover*(1.-alpha);
}
float glint=daylight?pow(max(0.,dot(-v,sun)),6.)*beam:.12;
coated+=vec3(.3,.29,.26)*smudge*glint*.4;
alpha+=.06*smudge*glint;
}
#ifdef CAB_NOSE
float swept=side>.5?0.:1.-smoothstep(.95,1.06,length(vec2(local.x,h-1.29)));
#else
float swept=0.;
#endif
if(frost>.02&&onboard&&!rear){


float cling=.05*sin(pane.x*13.+2.*sin(pane.y*9.))+.02*sin(pane.x*41.);
vec2 rim=vec2(min(mapUV.x,1.-mapUV.x)*1.3,h-1.4);
#if defined(HALF_WIDTH) && !defined(EMU)

#ifdef ARTICULATED
float along=local.z-CAR_PITCH*floor(local.z/CAR_PITCH+.5);
#else
float along=local.z;
#endif
if(side>.5)rim.x=min(rim.x,abs(fract(along/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH);
#elif defined(EMU)
rim.y=h-1.66;
#endif
float fog=frost*max(smoothstep(.34,.02,rim.y+cling),.85*smoothstep(.24,.04,rim.x+cling-.12*smoothstep(1.2,.2,rim.y)));
vec3 breath=daylight?vec3(.6,.66,.72)*skyLight:vec3(.13,.115,.1);
coated=mix(coated,breath,.72*fog/(alpha+.72*fog+.001));
alpha+=.72*fog*(1.-alpha);
}

if(roadFilm>.02){
float px=length(fwidth(pane));
if(${T.active}&&!gl_FrontFacing&&length(V)<5.&&px<.012){
vec4 drop=waterDrops(pane,px,roadFilm*(1.-.75*swept));
if(drop.z>.004){


float bend=min(1.,length(drop.xy));
vec3 through=normalize(-v*vec3(1.,.4,1.)+vec3(0.,-drop.y*1.1,0.)-cabinZ*drop.x*(daylight?.7:1.3)*side);
float lamp=0.;
vec3 seen=daylight?mix(vec3(.1,.105,.105),.6*skyAway*skyAway+.12,smoothstep(-.6,.5,through.y))
:mix(vec3(.012,.012,.02),vec3(.07,.062,.07),smoothstep(-.6,.5,through.y));
#ifndef PREVIEW
if(probeWeight>0.){
vec4 street=textureCube(streetscape,through);
vec3 light=street.rgb*street.rgb;


if(!daylight){
float peak=max(light.r,light.g);
lamp=probeWeight*street.a*smoothstep(.1,.5,peak);
light*=3.4+5.*lamp;
}
seen=mix(seen,mix(seen,light,street.a),probeWeight);
}
#endif
float shade=smoothstep(.55,1.,bend)*smoothstep(-.1,.75,drop.y);
seen*=1.-.65*shade;
if(!daylight&&lampRay.w>.014){

vec3 to=normalize(lampRay.xyz),along=-toCabin(v);
vec2 off=side>.5?vec2(to.z-along.z,to.y-along.y):vec2(to.x-along.x,to.y-along.y);
vec2 at=-.62*off/max(.62,length(off));
float outside=smoothstep(0.,.2,dot(to,along)+.35);
float spark=outside*min(1.,5.*lampRay.w)*(1.-smoothstep(.05,.42,length(drop.xy-at)));
seen+=vec3(1.3,.78,.34)*spark;
lamp=max(lamp,2.*spark);
}
float shine=1.-smoothstep(.06,.2,length(drop.xy-vec2(-.28,.42)));
seen+=(daylight?vec3(.5)*skyLight:vec3(.42,.32,.2))*shine;

float wet=drop.z*clamp(.2+.16*bend*bend+.34*shade+.4*shine+.22*drop.w+.5*lamp*(1.-bend*bend),0.,.85);
coated=mix(coated,seen,wet/(alpha+wet));
alpha+=wet*(1.-alpha);
}
}
}`,Le={INTERIOR_VARYINGS:It,INTERIOR_MOTION:_t,INTERIOR_AXES:Ct,INTERIOR_DYE:nt,CABIN_DECLARE:se+Lt+re,CABIN_LIGHT:St,CABIN_FINISH:Tt,CARRIAGE_DECLARE:se+re,CARRIAGE_LIGHT:Rt,CARRIAGE_FINISH:Et,WINDOW_DECLARE:Ut,WINDOW_FINISH:Ft},Ht=new RegExp("\\b("+Object.keys(Le).join("|")+");","g"),Nt={train:{SEAT_LEFT:".29",SEAT_RIGHT:"(-.755)",AISLE:".235",FLECK:"vec3(.42,.055,.1)"},metro:{SEAT_LEFT:".795",SEAT_RIGHT:"(-.795)",AISLE:"0.",FLECK:"vec3(.62,.16,.02)"}};function ia(e,a,i,o){const s=!!ve[e].carriage,l=s?yt(o):gt(e),{roadFilm:f}=Ne,m=e==="metro"?Y(Oe.seats,4):s?Y(Be.seats,5):Y(le[e].seats,4);for(const c of[a,i]){for(const h of["vertexShader","fragmentShader"])c[h]=c[h].replace(Ht,(F,H)=>Le[H]);Object.assign(c.defines,{FURNISHED:1},Nt[e],!s&&At(le[e]),c===a&&{...m.defines,...lt(s)}),c.uniforms={...c.uniforms,roadFilm:f,frost:at,halt:oe.uniforms.halt,sway:ie.uniform,...c===a&&{...m.uniforms,...l.uniforms,...oe.uniforms,chill:He}}}return e==="metro"&&tt(a,i),l.load}export{ia as furnish,oa as instruments,sa as lean};
