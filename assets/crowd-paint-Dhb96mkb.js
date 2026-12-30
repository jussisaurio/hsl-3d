import{af as u,D as A}from"./core-ChOuTcgi.js";import{s as D,r as T,c as p,d as V,k as M,h as c,e as N,w as E,t as x,b as g}from"./pedestrian-rig-jLGnYWnM.js";import{c0 as _,bG as H,$ as U,b6 as I}from"./index-BX1K-Aku.js";import{e as z,j as G,b as Y,af as O}from"./kauppatori-BeM12QNk.js";import{p as X,c as f,a as B,b as W,r as J}from"./portrait-CNpbV85I.js";import{c as a,d as n,q as K,r as Q,a as j}from"./broad-list-uRrbIZsR.js";import{f as l,b}from"./walk-cycle-Dp16j2QD.js";import{b as v,h as C}from"./commuters-B9PiTrzf.js";import"./vehicle-datum-Cws8wCYW.js";import"./card-only-RD6dG7wJ.js";import"./three-D3PJCD5W.js";import"/hsl-3d/assets/data-888a60f51aac539737b38131.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";import"./portrait-sheet-BVy6SJ6M.js";import"./shelter-life-xHY7OC6Z.js";import"./report-window-D3Ogj8HX.js";import"./street-random-BXc0GSDN.js";const Z=`

vec2 auricleAt(vec3 c){
float up=(c.y-1.655)/.0305;
return vec2((c.z+.005+(c.y-1.655)*.2)/(.0175*(up<0.?1.-.42*up*up:1.+.1*up)),up);
}
float auricle(vec3 c,out float shut){
vec2 q=auricleAt(c);
float r=length(q),back=smoothstep(.55,-.15,q.x),lobe=smoothstep(-.42,-.72,q.y);

float rim=exp(-pow((r-.89)*8.5,2.))*max(back,smoothstep(.1,.5,q.y))*(1.-lobe);
float furrow=exp(-pow((r-.7)*9.,2.))*back*(1.-lobe);
vec2 fork=q-vec2(.16,.0);
float ridge=exp(-pow((length(fork*vec2(1.,.86))-.5)*8.,2.))*smoothstep(.35,-.1,fork.x)*(1.-lobe);
float bowl=1.-smoothstep(.16,.46,length((q-vec2(.24,-.12))*vec2(1.,.8)));
float flap=exp(-dot((q-vec2(.72,-.16))*vec2(5.5,4.),(q-vec2(.72,-.16))*vec2(5.5,4.)));
float notch=exp(-dot((q-vec2(.18,-.56))*5.5,(q-vec2(.18,-.56))*5.5));
shut=clamp(.62*furrow+.95*bowl*(1.-flap)-.2*ridge,0.,1.);
return .0024*rim+.002*ridge+.0022*flap+.0012*notch+.0008*lobe-.0014*furrow-.0042*bowl;
}`,k=1.1,ee=e=>[...new Set(e.map(o=>o.joint))].map(o=>`kind==${o}.`).join("||"),i=e=>`kind==${j[e].joint}.`,t="{gl_Position=vec4(2.,2.,2.,1.);return;}",w=C.map(e=>{const o=[1,3,5].map(r=>parseInt(e.slice(r,r+2),16)/255),d=.3*o[0]+.6*o[1]+.1*o[2];return`vec3(${o.map(r=>(.84*(.72*r+.28*d)).toFixed(3))})`}),y=e=>`vec${e.length}(${e.map(o=>o.toFixed(4))})`,te=`
if(face){

bool strand=false;
if(${i("locks")}&&joint.y>.5){
float code=joint.y-1.,sheet=floor(code/${n*a.length}.);
code-=sheet*${n*a.length}.;
int row=int(floor(code/${n}.));
float column=code-${n}.*float(row);
bool inside=mod(sheet,2.)>.5;
if(woman>.5&&tied<.5){
float i=sheet==1.?${n-1}.-column:column;
p=curtainAt(i,curtain[row]);
vec3 across=curtainAt(i+.5,curtain[row])-curtainAt(i-.5,curtain[row]);
vec3 upward=curtainAt(i,curtain[min(row+1,${a.length-1})])-curtainAt(i,curtain[max(row-1,0)]);
n=normalize(cross(across,upward));
if(inside){p.xz*=vec2(.89,.87);n=-n;}
cloth=p;rootward=0.;
}else{
if(hat||bald||sheet>1.5)${t}
strand=true;garment.x=2.;garment.w=sheet+1.;
float way=curtainWay[row];
rootward=way>.99?1.:min(1.,way*(1.797-position.y)*10./(1.-way)*curtainLean[int(column)]);
}
}
vec3 rest=cloth;
float y=rest.y;
float shape=fract(13.45*gait.w+7.82*gait.z);
if(${i("glasses")}){
if(dice.w>.27+.3*age)${t}
pigment=mix(vec3(.06,.05,.045),vec3(.3,.25,.18),step(.7,style));
}
float jaw=smoothstep(1.528,1.569,y)*(1.-smoothstep(1.58,1.657,y));
p.x*=1.+jaw*((shape-.5)*.08-.05*woman+.02);
if(${i("scalp")}){
p.x*=1.+(1.-smoothstep(1.52,1.57,y))*(.06-.12*woman);
shade=.76+.24*smoothstep(1.51,1.585,y);

float line=mix(1.6,bald?1.68:1.72,smoothstep(.01,.07,rest.z));
float top=smoothstep(line,line+.022,y)*(bald?1.-smoothstep(1.69,1.71,y):1.);
p.xz*=1.-(bald?0.:.14*(1.-.8*thin)*smoothstep(1.742,1.77,y));
p.y-=bald?0.:.012*(1.-thin)*smoothstep(1.74,1.77,y);

mane=hat&&!helmet&&y>1.7?wool*.5:hair*.9;
pigment=mix(skin,mane,top);

garment.y=hat?.01:woman>.5?(cut>.7?-.034:.004):cut<.28?recess-.012:recess+.013*fract(cut*5.3);
garment.z=bald?1.:curly>.5&&!hat?-1.:.45*thin;


float glance=shoes.w*.55+gait.w*31.,was=floor(glance);
vec2 flick=fract(sin(vec2(was,was+1.)*12.9898+gait.z*78.233)*43758.5453);
flick=sign(flick-.72)*smoothstep(vec2(.17),vec2(.27),abs(flick-.72));
flick=mix(flick,vec2(0.),step(flick,vec2(-.5))*step(.4,fract(flick*7.3+gait.z)));
float eyes=mix(flick.x,flick.y,smoothstep(0.,.05,glance-was));

eyes=clamp(eyes+.34*sign(fract(gait.z*97.3)-.5)*(.45+.55*fract(gait.z*41.9)),-1.,1.);
garment.w=floor(15.*fract(gait.z*351.7))+(kid?32.:0.)+.5+.45*eyes;

if(joint.y>0.){
shade=joint.y;garment.z=2.;
if(hat||(woman>.5&&tied<.5))p.x*=.86;
}
}
if(${i("shadow")})pigment=mix(vec3(.051,.041,.039),skin,y<1.64?.4:.0);
if(${i("brow")})pigment=hair*.65;
if(${i("lip")})pigment=skin*vec3(.89,.625,.66);
if(${i("eye")})pigment=skin*.54+vec3(.224,.219,.205);
float root=1.-smoothstep(1.70,1.775,y);
float front=smoothstep(.02,.095,rest.z);
float crown=smoothstep(1.66,1.795,y),rootless=smoothstep(.02,.22,rootward);
if(${i("hair")}||strand){
pigment=hair;


if(!strand)garment.w=woman>.5&&tied<.5?3.:0.;

if(bald)${t}
garment.y=curly;garment.z=thin;
mane=mix(hair*1.25+.01,vec3(.5,.49,.47),smoothstep(.3,.7,age)*.8);
shade=(.66+.34*smoothstep(1.6,1.73,y))*(.84+.16*smoothstep(.0,.12,rootward));
if(helmet){

pigment=y>1.692?wool:hair;
if(y>1.692){
garment.x=42.;mane=wool;
p.y=max(p.y+.016*crown,1.706);
p.xz*=1.+.1*smoothstep(1.692,1.72,y)-.03*crown;p.z*=1.03;
}
}else if(hat){
mane=wool;

pigment=mix(hair,wool,step(1.692,y));
if(y>1.692)garment.x=cap?39.:16.;
p.y+=(cap?.012:.03)*crown*crown-.062*front*root;

if(y>1.692)p.y=max(p.y,1.712);
p.xz*=1.+.075*smoothstep(1.69,1.71,y)*(1.-.4*crown);
}else if(woman>.5){

float fringe=step(.7,cut)*front*root;
p.y-=.042*fringe;
p.z+=.005*fringe;
p.y+=.012*crown*(1.+tied*.4);
p.xz*=1.+.03*(1.-tied)*smoothstep(1.64,1.72,y);
p.y-=.007*exp(-pow((rest.x-.026)*70.,2.))*crown*(1.-step(.7,cut));
}else{

float sweep=fract(cut*5.3)*(1.-thin);
if(cut<.28){p.xz*=1.-.01*rootless;p.y-=.016*crown;sweep=0.;}
p.y+=crown*(.004+.021*sweep);
p.y+=front*root*(recess*.9+.004*sin(rest.x*52.+cut*40.));
p.z+=front*.014*sweep*smoothstep(1.735,1.77,y);
p.x+=.014*crown*(cut-.5);
p.y+=.012*crown*rest.x*9.*(sweep-.4);

p-=n*rootless*(garment.w*(cut<.28?.0018:.0014*thin)+.004*thin);
}
if(curly>.5&&!hat&&!bald)
p+=n*rootless*smoothstep(1.6,1.68,y)*(.006+.0024*garment.w*step(garment.w,2.5)+.002*sin(rest.x*70.+cut*30.)*sin(rest.z*64.));

if(!hat)p.z-=front*root*max(0.,p.y-y)*1.05;
}
if(${i("locks")}){
if(woman<.5||tied>.5)${t}
pigment=hair;garment.w=hat?1.:0.;
float loose=1.-smoothstep(1.47,1.7,y);
shade=.55+.45*smoothstep(-.02,.05,abs(rest.x)-.03+loose*.06);

p.y+=loose*(.075-.15*cut);
p.xz*=1.+.05*loose*sin(cut*31.);
p.z-=.012*loose;
p.x+=.012*loose*sin(shoes.w*2.+7.*gait.w)*gait.y;
}
if(${i("cuff")}){
if(!hat)${t}
pigment=wool*.86;
if(helmet){
garment.x=42.;mane=wool;
p.y+=.012+.012*smoothstep(-.04,.09,rest.z);p.xz*=1.045;p.z*=1.03;
}else if(cap){


garment.x=39.;
float ahead=smoothstep(.055,.1,rest.z),edge=step(1.6855,y)*step(y,1.7);
p.y=1.713+(y>1.7?.004:-.002)-edge*(.012+2.4*rest.x*rest.x);
p.xz*=mix(.9,.985+.02*edge,ahead);
p.z+=ahead*edge*(.066-6.*rest.x*rest.x);
}else{p.y+=.017;p.xz*=1.012;}
}
if(${i("tail")}){
if(hat?cap||helmet||dice.w<.45:(woman<.5||tied<.5))${t}
vec3 q=rest-vec3(0.,1.62,-.122);
pigment=hair;
if(hat){
pigment=wool*1.2+.04;garment.x=31.;
q.z-=.034*smoothstep(1.68,1.738,y);
p=vec3(q.x*1.05,1.845+q.y*.3,.012+q.z*1.05);
}else if(cut<.45)p=vec3(q.x*1.15,1.715+(q.y-.02)*.3,-.098+q.z*1.1);
else{
p.x+=.02*sin(gait.x)*gait.y*(1.73-y)*4.;
p.z-=.01;
}
}


vec4 form=fract(gait.z*vec4(83.1,29.7,61.3,17.9)+gait.w*vec4(5.3,37.1,11.7,71.9))-.5;
float fore=smoothstep(.03,.09,p.z),below=1.665-p.y,neck=smoothstep(1.515,1.57,p.y);
float full=stout,old=smoothstep(.5,.9,age),x=abs(p.x);
p.x*=1.+neck*(.12*form.x+.035*full);
p.z+=neck*(p.z<0.?.13:.05)*form.y*p.z;

float low=smoothstep(.02,.085,below)*neck;
p.x*=1.+low*((woman>.5?.07:.13)*form.z+.09*full-(kid?.05:0.));
p.x*=1.+(.06*full+(kid?.05:0.)-.05*old)*exp(-pow((below-.035)*30.,2.));
p.y-=neck*max(0.,below)*(.17*form.w+(woman>.5?-.045:.015)+(kid?-.14:0.)+.03*old);
p.z+=low*fore*(.009*form.y+(woman>.5?-.002:.002));

p.y+=max(0.,p.y-1.69)*(.22*form.y*form.x*4.+.12*form.z-(kid?-.1:.11));

float ridge=exp(-pow(x*62.,2.)-pow((below-.027)*42.,2.))*smoothstep(.1,.118,p.z);
p.z+=ridge*(.014*(form.z-form.x)+(woman>.5?-.0025:.002)+.004*old-(kid?.008:0.));
p.y-=ridge*.004*old;
}
`,oe=`
if(kind==3.||(kind>=20.&&kind<=34.)){
vec3 webbing=vec3(.113,.121,.136);
float dye=fract(gait.z*41.7+gait.w*21.3);
vec3 canvas=dye<.33?vec3(.24,.155,.091):
dye<.67?vec3(.103,.146,.175):vec3(.157,.17,.138);
bool visible=true;
if(kind==3.||kind==20.||kind==21.||kind==27.||kind==28.){
visible=carrying;
pigment=kind==3.?canvas:kind==20.?mix(webbing,canvas,.35):kind==21.?webbing*.48:
kind==27.?canvas*1.14:webbing*.61;
if(kind==20.)p.xz*=puff(p.y,padding);
if(position.z<-.1)p.z-=.02*(padding-1.)*10.+(hood?.026*smoothstep(1.17,1.41,p.y):0.);
}
if(kind==33.||kind==34.){
visible=!carrying&&!seated&&dice2.x>(woman>.5?.5:.82);
pigment=(dye<.5?vec3(.15,.085,.05):vec3(.075,.07,.074))*(kind==34.?.75:1.);
p.xz*=kind==34.?puff(p.y,padding)*1.02:1.;
if(kind==33.){p.x-=.04*(build.z-.9);p.z+=.03*cos(gait.x)*gait.y;}
}
if(kind==23.||kind==26.){
visible=hood;
pigment=kind==26.?jacket*.93:mix(jacket,webbing,.67);
if(kind==26.)shade=.6+.4*smoothstep(1.29,1.5,p.y);
if(kind==26.&&carrying){
p.y+=.078*(1.-smoothstep(1.32,1.51,p.y));
p.z*=.78;
}
}
if(kind==25.){visible=overcoat;pigment=jacket*1.06;}
if(!visible)${t}
}
`,F=`
uniform float lensNear;
float lensCoverage(vec3 foot){
vec3 look=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
float depth=dot(look,cameraPosition-foot);
return smoothstep(.2,.3,min(depth,depth-1.75*look.y)-lensNear);
}`,ie=`
const vec4 dogForm[3]=vec4[3](vec4(.8,1.,.9,1.02),vec4(.7,.45,1.34,.94),vec4(1.08,1.,1.06,1.05));
const vec4 dogTrim[3]=vec4[3](vec4(.6,.7,1.,1.),vec4(.0,1.2,0.,.0),vec4(.5,1.05,0.,.0));
const vec3 dogCoat[6]=vec3[6](vec3(.5,.25,.11),vec3(.22,.1,.05),vec3(.55,.4,.24),vec3(.09,.078,.07),vec3(.05,.042,.038),vec3(.66,.55,.4));
const vec3 dogPatch[6]=vec3[6](vec3(.68,.5,.33),vec3(.3,.15,.075),vec3(.67,.55,.39),vec3(.42,.36,.3),vec3(.36,.19,.085),vec3(.75,.67,.54));
`,se=`
if(kind==35.&&!load)${t}
if(load&&(kind==3.||kind==21.||kind==23.||kind==27.||kind==28.||kind==35.||(kind==26.&&prop>1.5)||(kind==20.&&prop==3.))){
ground=true;garment.x=36.;
float dye=fract(gait.z*41.7+gait.w*21.3),wheel=joint.y;
vec3 q=(position-vec3(0.,1.21,-.165))/vec3(.147,.215,.092);
vec3 pocket=(position-vec3(0.,1.14,-.234))/vec3(.134,.093,.054);
vec3 drum=(position-vec3(0.,1.1,0.))/vec3(.02,.1,.1);
float loop=(position.y-1.396)/.06,across=mod(wheel,2.)*2.-1.,rear=step(1.5,mod(wheel,4.));
bool bar=kind==28.&&position.y>1.39;
if(prop==1.){

float tilt=mix(.04,.64,pace),reach=mix(.93,1.12,pace);
if(kind==21.||kind==23.||(kind==35.&&rear>.5&&joint.y<3.5))${t}
p=vec3(q.x*.19,.325+q.y*.27,q.z*.115);
pigment=dye<.3?vec3(.07,.075,.085):dye<.5?vec3(.09,.14,.22):dye<.68?vec3(.33,.09,.1):dye<.85?vec3(.1,.24,.24):vec3(.45,.39,.29);
if(kind==27.)pigment*=.86;
if(kind==28.)pigment=vec3(.36,.37,.39);
if(bar)p=vec3(position.x*1.7,mix(.56,reach,loop),.03+position.z+.17);
if(kind==35.){p=vec3(across*.14+drum.x*.016,.045+drum.y*.045,.05+drum.z*.045);pigment=vec3(.04);}

if(kind==35.&&rear>.5){p=vec3(across*.07+drum.y*.012,mix(.56,reach,.5+.5*drum.x),drum.z*.012);pigment=vec3(.36);}
mat2 tip=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
p.yz=tip*p.yz;n.yz=tip*n.yz;
p+=vec3(.27,0.,mix(-.1,-.25,pace)-reach*sin(tilt));
}else if(prop==2.){
if(kind==23.)${t}
vec3 lining=dye<.35?vec3(.16,.17,.19):dye<.6?vec3(.21,.27,.23):dye<.8?vec3(.42,.37,.31):vec3(.15,.2,.32);
pigment=lining;
if(kind==26.){

float up=(position.y-1.239)/.287;
p=vec3(position.x*(1.36+.35*(1.-up)),.70+up*.34,.97+(position.z+.106)*(2.1-.3*up)-.05*up);
pigment=lining*1.2;
}else if(bar){
p=vec3(position.x*3.9,mix(.8,1.03,loop),mix(.46,.34,loop)+position.z+.17);
pigment=vec3(.05);
}else if(kind==35.&&joint.y>3.5){

float up=.5+.5*drum.x;
p=vec3(across*mix(.25,.15,up)+drum.y*mix(.05,.02,up),.74*up,mix(mix(.5,1.1,rear),.8,up)+drum.z*mix(.09,.02,up));
pigment=mix(vec3(.05),vec3(.36),smoothstep(.1,.35,up));
}else if(kind==35.){
float size=rear>.5?.09:.12;
p=vec3(across*.25+drum.x*.02,size+drum.y*size,mix(.5,1.1,rear)+drum.z*size);
pigment=mix(vec3(.5),vec3(.03),smoothstep(0.,.6,length(drum.yz)));
}else if(kind==21.){

vec3 d=position-vec3(sign(position.x)*.121,1.298,.138);
p=vec3(sign(position.x)*.215+d.x*.4,.4+d.y*25.,.8+d.y*25.*sign(position.x)+d.z*1.6);
pigment=vec3(.42,.43,.45);
}else{
p=kind==27.?vec3(pocket.x*.19,.36+pocket.z*.075,.8-pocket.y*.25):vec3(q.x*.2,.73+(q.z>0.?.075:.13)*q.z,.8-q.y*.38);
n=vec3(n.x,n.z,-n.y);
if(kind==27.)pigment=vec3(.1);
}
}else{


int breed=int(fract(dye*7.3)*3.);
vec4 form=dogForm[breed],trim=dogTrim[breed];
float size=form.x*(.95+.1*fract(dye*53.)),other=step(.5,fract(dye*29.));
float mid=.375*form.y+.052*(1.-form.y),lower=mid-.375,ahead=.29*(form.z-1.);
float rhythm=float(int[3](3,4,2)[breed]),beat=rhythm*gait.x;
vec3 neck=vec3(0.,.47+lower,.33+ahead);
vec3 brow=vec3(0.,.61+lower+.01*pace*sin(beat),.42+ahead);
garment=vec4(37.,trim.x,.05+.085*trim.y,1.);
pigment=mix(dogCoat[breed],dogCoat[breed+3],other);
bare=mix(dogPatch[breed],dogPatch[breed+3],other);
if(kind==23.){
if(position.x<0.)${t}
float t=clamp((position.y-1.349)/.119,0.,1.);
p=mix(neck*size+vec3(.44,0.,.14),vec3(.28,.93,.16),t);
p.x+=(position.x-mix(.051,.063,t))*.8;
p.y+=position.z*.1-.012-.09*sin(3.14*t);
pigment=vec3(.3,.05,.05);garment.x=36.;
}else{
if((kind==35.&&joint.y<3.5)||(kind==28.&&!bar))${t}
if(kind==3.){

float t=-q.y;
p=vec3(q.x*.1*form.w*(1.+.12*t),mid+q.z*(.112+.022*t)*form.w,t*.29*form.z);
if(q.z<0.)p.y+=.035*smoothstep(.1,-.9,t);
p.y+=.006*pace*cos(2.*beat);
n=vec3(n.x,n.z,-n.y);
cloth=p-vec3(0.,mid,0.);
}else if(kind==26.&&joint.y>.5){

float t=clamp((position.y-1.28)/.215,0.,1.),lift=min(1.,t*2.65);
float snout=smoothstep(.72,1.,t);
vec2 ring=normalize(vec2(position.x,position.z+.106)+1e-4)*mix(.1*form.w,mix(.082,.036,snout),lift);
p=vec3(ring.x,mix(.38,.62,lift)-.03*snout-ring.y*lift,mix(.2,.38,lift)+.15*trim.y*snout+ring.y*(1.-lift));
p+=vec3(0.,lower,ahead);
}else if(kind==26.){

float t=(position.y-1.239)/.287,z=position.z+.106,ruff=1.+.3*trim.x*sin(3.1*clamp(t,0.,1.));
p=vec3(position.x*(.74-.3*t)*mix(1.,form.w,1.-t)*ruff,.36+t*.24-z*.62*ruff,.13+t*.2+z*.8*ruff);
n=vec3(n.x,.8*n.y-.6*n.z,.6*n.y+.8*n.z);
p+=vec3(0.,lower,ahead);
garment.w=2.;cloth=p-vec3(0.,mid,0.);
}else if(kind==27.){

float nose=-pocket.y,snout=smoothstep(-.4,.5,nose);
float z=nose<.0?.045*nose-.02:nose<.7?.047:mix(.047,.052+.085*trim.y,smoothstep(.7,.85,nose))+.012*smoothstep(.85,1.,nose);
p=vec3(pocket.x*mix(.074,.041,snout),pocket.z*mix(.068,.036,snout)-.018*snout-.008*smoothstep(.6,.9,nose),z);
n=vec3(n.x,n.z,-n.y);
garment.w=3.;cloth=p;p+=brow;
}else if(kind==21.){
vec3 d=position-vec3(sign(position.x)*.121,1.298,.138);
float s=sign(position.x),high=step(0.,d.y);

vec3 prick=vec3(s*(.04+.012*high)+d.x*1.2*(1.-.9*high),.044+.068*high,-.026+d.z*3.*(1.-.85*high));
vec3 flop=vec3(s*mix(.084,.05,high)+d.x*.24,mix(-.052,.042,high),-.022+d.z*mix(5.,2.6,high));
p=mix(flop,prick,trim.z);
if(trim.z<.5)n=normalize(vec3(s,.15,d.z*30.));
garment.w=4.;cloth=p;p+=brow;
pigment*=trim.z>.5?.86:.74;
}else if(kind==28.){
float t=floor(joint.y)/6.,a=fract(joint.y)*8.*1.0472;
vec3 root=vec3(0.,mid+.075*form.w,-.27*form.z);
vec2 line,along;float bulge=sin(3.1416*min(1.,t*1.04+.02));
if(trim.w>.5){

along=vec2(sin(3.9-4.4*t),-cos(3.9-4.4*t));
line=vec2(-along.y,along.x)*.078+vec2(.062,.058);
}else{
line=vec2(-.27*t,-.16*t+.17*t*t);
along=normalize(vec2(-.27,-.16+.34*t));
}
float thick=(.012+(.009+.036*trim.x)*bulge)*step(t,.99);
vec2 up=vec2(-along.y,along.x);
p=root+vec3(cos(a)*thick,(line.yx+up.yx*sin(a)*thick));
n=vec3(cos(a),up.yx*sin(a));
p.x+=.09*t*(trim.w>.5?.3:1.)*sin(shoes.w*9.+gait.z*50.)*(.45+.55*idle);
garment.w=5.;cloth=vec3(a*.02,sin(a)*up.y,t*.25);
}else{

bool afar=kind==35.;
float ring=floor(mod(joint.y,16.)),hind=afar?rear:step(5.5,ring);
float s=afar?across:sign(joint.y-15.9);
float u=afar?.8*(.5-.5*drum.x):(hind>.5?11.-ring:ring)/5.;
float a=fract(joint.y)*8.*1.0472;
vec2 round=afar?drum.yz:vec2(cos(a),sin(a));

float f=fract(beat/6.2832+.5*abs(step(0.,s)-hind)),swing=max(0.,2.*f-1.);
float reach=.635/(rhythm*size);
float step=reach*(f<.5?.5-2.*f:swing*swing*(3.-2.*swing)-.5)*pace;
float lift=.085*form.y*sin(3.1416*swing)*pace;
vec3 top=vec3(s*.058*form.w,mid+.01,mix(.2,-.19,hind)*form.z);
vec3 foot=vec3(s*.05,.022+lift,top.z+step+mix(.0,-.03,hind));
float t=min(1.,u/.8);
p=mix(top,foot,t);

float fold=1.+1.6*sin(3.1416*swing)*pace;
p.z+=form.y*fold*(hind>.5?.035*sin(6.2832*t)-.018*sin(3.1416*t):-.016*sin(6.2832*t)+.012*sin(3.1416*t));
float girth=hind>.5?mix(.066,.021,smoothstep(.0,.62,t)):mix(.05,.021,smoothstep(.0,.6,t));
girth*=mix(1.,form.w,.5)*(1.+.3*trim.x*(1.-t))*mix(.55,1.,min(1.,t*4.));
if(u>.75){girth=.03;p.z+=.012;}

if(u>.95){girth=0.;p.y-=.02;}
p.xz+=round*girth*vec2(1.,1.+.35*(1.-t));
n=normalize(vec3(round.x,u>.75?-.3:.12,round.y));
garment.w=6.;cloth=vec3(round.x*.03,1.-t,round.y*.03);
shade=mix(.62,1.,smoothstep(.0,.3,t));
}
p=p*size+vec3(.44,0.,.14);
}
}
}
`,ae=`
uniform bool faceReady,fabricReady;
uniform float chill;
 ${F}
uniform vec4 faceCast[${f}];
const vec3 castHair[${f}]=vec3[${f}](${w});
 ${B}
 ${ie}
attribute vec3 origin,axisScale,coatTint;
attribute vec2 joint;
attribute vec4 gait,legs,shoes,grip;
attribute vec4 grade;
varying vec3 cloth;
varying vec2 shading;
flat varying vec4 garment;flat varying vec3 bare,mane;
flat varying vec2 identity;flat varying float waiting,eyeCoverage;

flat varying vec3 headRight,headUp;


flat varying vec4 body,frame,tread;
varying vec3 pigment,wPos,N;
void bend(inout vec3 p,inout vec3 n,float y,float a){
float c=cos(a),s=sin(a);
mat2 rot=mat2(c,s,-s,c);
p.y-=y;p.yz=rot*p.yz;p.y+=y;
n.yz=rot*n.yz;
}

float puff(float y,float padding){
return mix(padding,max(1.,padding),smoothstep(1.24,1.38,y));
}


void deltoid(inout vec3 n,vec3 p,float width,float amount){
float x=abs(p.x)/width;
vec3 round=normalize(vec3(sign(p.x)*(x-.125),(p.y-1.345)*1.15,p.z*.8));
n=normalize(mix(n,round,.35*amount));
}

vec3 aimDown(vec3 v,vec3 axis){
vec3 k=vec3(-axis.z,0.,axis.x);
return v+cross(k,v)+cross(k,cross(k,v))/max(.001,1.-axis.y);
}
const vec4 curtain[${a.length}]=vec4[${a.length}](${K.map(y)});
const float curtainWay[${a.length}]=float[${a.length}](${a.map(e=>e.toFixed(3))});

const float curtainLean[${n}]=float[${n}](${Q.map(e=>e.toFixed(3))});

vec3 curtainAt(float i,vec4 row){
float a=1.02+.21215*i,r=1.+row.w*.05*sin(i*2.4);
return vec3(r*row.y*sin(a),row.x+row.w*(.009*cos(i*1.75)+.005*sin(i)),.006+r*(row.z+.006)*cos(a));
}
void main(){



bool riding=grade.z>7.5,kick=grade.z>8.5;
eyeCoverage=lensCoverage(origin)*(riding?-grip.w:1.);
vec3 p=position,n=normal,headX=vec3(1.,0.,0.),headY=vec3(0.,1.,0.),spare=vec3(0.);
float kind=joint.x;
bool face=${ee(Object.values(j))};

float side=face||kind==20.||kind==26.||kind==28.?0.:kind==9.?sign(joint.y):joint.y;
cloth=position;

float pace=min(1.,gait.y),run=max(0.,gait.y-1.);
float prop=grade.z,gaze=grade.w;
bool load=prop>.5&&prop<3.5,ground=false,kid=axisScale.z<.8;


float shade=1.,rootward=joint.y;
float seatBack=kick?${l.scooter.hip[1].toFixed(3)}:${l.bicycle.hip[1].toFixed(3)};

vec3 jacket=mix(vec3(dot(coatTint,vec3(.3,.6,.1))),coatTint,.82)*.92;
vec3 hair;
vec4 dice=fract(gait.z*vec4(33.33,4.79,21.79,7.61)+gait.w*vec4(3.1,17.26,8.78,17.23));
vec4 dice2=fract(gait.z*vec4(57.1,91.7,13.9,71.3)+gait.w*vec4(29.3,5.7,43.1,11.9));
float style=dice.x;
float haircut=dice.y;
   ${W}

hair=castHair[int(id)]*(.72+.4*dice2.w)+.01;
vec4 role=faceCast[int(id)];
float woman=step(1.,role.w),age=fract(role.w);
if(kid)age=0.;
if(woman>.5&&dice2.y>.8)hair=mix(vec3(.25,.14,.1),vec3(.47,.395,.285),step(.9,dice2.y))*(.8+.4*dice2.w);

vec3 tint=1.+(fract(gait.z*vec3(${f}.))-.5)*vec3(.13,.17,.19);
vec3 skin=role.rgb*tint;

vec3 limb=skin*vec3(.92,.875,.84);bare=face?skin:limb;mane=vec3(0.);
hair=mix(hair,vec3(.42,.41,.395),smoothstep(.55,.95,age)*(woman>.5?.35:.6));

hair/=1.+.5*max(0.,hair.g-.18);

float cold=chill+.3*(dice2.x-.5);
float top=cold<.3?2.:cold<.62&&dice2.y<.5?1.:0.;
if(top<.5&&cold<.62)style=mix(.28,.6,style);
bool overcoat=top<.5&&style>.61&&!kid&&!riding,hood=top<.5&&style<.48&&(prop<1.5||prop>3.5);
bool skirt=woman>.5&&dice2.z<.26&&!riding;
float drop=overcoat?.13+.17*dice2.z:skirt&&top>.5?.27:style<.27&&top<.5&&dice2.z>.6?.1:top>1.5?-.035:-.012;
float padding=top>1.5?.9:top>.5?.94:style<.27?1.07:1.;
bool seated=shoes.z<-.18;waiting=seated&&prop<5.5?1.:0.;
bool carrying=gait.w>=.62&&!seated&&!load;

bool hat=haircut<mix(-.1,.52,cold),cap=cold<.35&&haircut>.86&&woman*dice.w<.5;

bool helmet=riding&&dice2.w<(kick?.12:.66);
if(helmet)cap=false;
hat=hat||cap||helmet;
float cut=fract(haircut*7.31);
bool bald=!hat&&woman<.5&&age>.45&&cut<.1+.22*age;
float tied=step(.62,fract(haircut*3.7));

float curly=step(.8,fract(haircut*23.7+gait.z*5.1)),thin=0.;
if(woman<.5&&!hat&&!bald)thin=smoothstep(.3,.6,age)*smoothstep(.35,.75,fract(cut*9.3));
vec3 wool=dice.w<.36?mix(jacket*.7,vec3(.17,.18,.21),.4):dice.w<.5?vec3(.13,.135,.15):dice.w<.61?vec3(.34,.1,.085):
dice.w<.72?vec3(.5,.47,.42):dice.w<.82?vec3(.12,.16,.25):dice.w<.91?vec3(.44,.31,.13):vec3(.17,.25,.2);
if(helmet)wool=dice.w<.34?vec3(.7,.71,.7):dice.w<.66?vec3(.055,.06,.068):dice.w<.8?vec3(.13,.2,.3):dice.w<.9?vec3(.42,.08,.07):vec3(.35,.5,.42);

float heft=dice.w*(kid?.35:1.),stout=heft*heft;

vec4 build=vec4(mix(1.02,.89,woman)+.09*heft,mix(.93,.84,woman)+.05*heft+.25*stout*(.6+.5*age)+(top<.5?.04:0.),
mix(.91,.95,woman)+.03*heft+.15*stout,(.012+.05*heft)*age+.034*stout);
float attention=seated?grip.z:0.;
bool checking=prop==4.?abs(gaze)<.2:dice.z<(seated?.59:.17)&&!load&&prop!=5.&&prop<6.5&&run<.1&&!kid;
bool device=kind==40.||kind==41.,arm=kind==7.||kind==9.||device;


float digits=.0,twist=0.;
if(arm){
if(riding||prop==2.||(prop==1.&&side>0.)){digits=1.;twist=1.;}
else if(prop==3.&&side>0.)digits=1.;
else if(grip.x*side>0.&&!seated)digits=grip.z>1.?1.:.45;
else if(checking&&side>0.){digits=-1.;twist=-1.;}
else if(seated){digits=.12;twist=1.;}
else digits=.1+.15*dice.y+.3*run;
}
float idle=riding?0.:1.-pace;
float stride=cos(gait.x-.22)*side*pace;


float loose=step(abs(grip.x),.01),verve=mix(1.,(.75+.6*dice2.y)*(1.-.35*age*age),loose);

float settle=smoothstep(-.35,.35,sin(shoes.w*.24+gait.z*61.))-.5;
float free=1.-abs(grip.x)*step(.1,grip.x*side);
float stoop=riding?0.:(.015+.19*age*age)*(1.-abs(seated?0.:grip.x));
float lean=riding?(kick?${l.scooter.lean.toFixed(3)}:${l.bicycle.lean.toFixed(3)}):(.012+.03*dice2.w)*(pace+.3)+(seated?.05+.095*grip.w:0.)+.15*run;
garment=vec4(kind,style,top,0.);
pigment=jacket;
if(!face&&!arm&&!(kind>=4.&&kind<=6.)){
p.x*=mix(mix(build.z,build.y,smoothstep(.93,1.12,p.y)),build.x,smoothstep(1.14,1.38,p.y));
float chest=smoothstep(-.02,.1,p.z);
p.z+=chest*(build.w*exp(-pow((p.y-1.1)*7.,2.))+.017*woman*exp(-pow((p.y-1.3)*13.,2.)));
if(!seated&&kind==0.)p.y-=drop*(1.-smoothstep(.87,1.19,p.y));
}
if(kind==0.){
p.xz*=puff(p.y,padding);
shade=1.-.44*abs(n.x)*smoothstep(.98,1.1,p.y)*(1.-smoothstep(1.33,1.4,p.y));

if(top<.5&&style<.27)p.xz*=1.+.022*cos(p.y*62.);
deltoid(n,p,build.x,smoothstep(.12,.172,abs(position.x))*smoothstep(1.24,1.35,p.y)*(1.-smoothstep(1.44,1.475,position.y)));

if(top>.5){p.xz*=1.-.1*smoothstep(1.45,1.478,position.y)-.12*smoothstep(1.48,1.51,position.y);if(top>1.5)p.y-=.016*smoothstep(1.43,1.49,position.y);}
}
if(kind==10.){
bool scarf=cold>.6&&dice2.y<.5;
if(scarf){
pigment=mix(mix(jacket*.55,vec3(.57,.48,.34),step(.74,gait.w)),vec3(.42,.38,.34),.21);
p.xz*=1.13;p.y-=.02*dice.w;
}else if(top<.5){

pigment=jacket*.9;
p.y-=.012+.03*smoothstep(.03,.09,p.z);
garment.x=0.;
}
shade=.7+.3*smoothstep(1.42,1.5,p.y);
if(!scarf&&top>.5){

float row=joint.y,knit=top>1.5?1.:1.55;
vec2 q=normalize(vec2(p.x/build.x,p.z-.004));

float reach=(.013-.03*row-.012*row*row)*knit-.022*(1.-smoothstep(.0,.2,row));
p.x=q.x*(.079*mix(1.,build.x,.7)+reach);
p.z=q.y*(mix(.074,.081,step(0.,q.y))+reach)-.001;
p.y=(top>1.5?1.488:1.503)-.037*smoothstep(-.1,1.,q.y)-knit*(row<.4?.018*(.4-row):.036*(row-.4)*(row-.4)*2.);
n=normalize(vec3(q.x*(1.-2.*row),.35+.3*row,q.y*(1.-2.*row)));
pigment=jacket*.93;
shade=1.-.45*smoothstep(.4,1.,row);
}
}
   ${te}

if(face&&kid){p.xz*=1.2;p.y=1.51+(p.y-1.51)*1.2;}
if(kind==9.){
bool glove=cold>.72&&dice2.z>.2;
pigment=glove?mix(vec3(.09,.085,.09),jacket*.6,step(.75,dice2.z)):limb;

float digit=floor(10.*abs(joint.y)-9.5);
if(digit>.5){
vec2 v=vec2((p.x-side*.19)*-side,p.y);
if(digit<4.5){
vec3 fold=digits<0.?vec3(.05,.1,.08):mix(vec3(.16+.05*digit,.3,.2),vec3(1.3,1.45,.75),digits);
for(int i=2;i>=0;i--){
vec2 hinge=vec2(.004+.001*float(i),i==0?.805:i==1?.776:.754);
if(v.y>=hinge.y)continue;
float s=sin(fold[i]),c=cos(fold[i]);
v-=hinge;v=hinge+vec2(c*v.x-s*v.y,c*v.y+s*v.x);
n.xy=vec2(c*n.x*-side-s*n.y,c*n.y+s*n.x*-side);n.x*=-side;
}
}else{

float t=smoothstep(.875,.79,p.y);
v.x+=t*(digits<0.?.018:.014+.026*max(0.,digits));
p.z-=t*(digits<0.?.0:.012+.03*max(0.,digits));
}
p.x=side*(.19-v.x);p.y=v.y;
}
p.xz=vec2(side*.19,0.)+(p.xz-vec2(side*.19,0.))*(glove?1.1:.93);
if(!glove)garment.x=19.5;
}
if(device){
if(!checking)${t}
pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
}
   ${se}
if(!ground){
   ${oe}


if(kind==0.){
float drape=1.-smoothstep(.72,1.04,p.y);
float reach=max(0.,.99-p.y);
float lead=mix(-legs.z,-legs.x,smoothstep(-.095,.095,p.x));

p.z*=1.+(top>.5?.25:.17+.45*max(0.,drop)+.1*run)*drape;
p.x*=1.+(skirt?.2:.09)*drape;

p.x+=.03*max(0.,drop)*drape*sin(gait.x-.9)*pace;
if(seated)p.z+=reach*lead*.5;
else{


float front=smoothstep(-.05,.07,position.z);
float push=max(0.,lead)*front+min(0.,lead)*(1.-front);
p.z+=reach*(lead*(.88-.26*run)+push*(.12+.3*run)+(.42+.9*run)*push*push*push);
p.y+=reach*run*.55*push*push*front;
}
}
if(kind>=4.&&kind<=6.){
float y=position.y;
float dye=dice2.w;
vec3 cloths=dye<.42?mix(vec3(.075,.1,.15),vec3(.235,.32,.41),dye*2.38):
dye<.68?vec3(.095,.098,.108):dye<.84?vec3(.17,.168,.167):vec3(.31,.265,.2);
pigment=cloths;
garment.w=dye<.42?0.:1.;

bool shorts=cold<.22&&dice.w<.45;
if(skirt||shorts)garment.w=cold<.4?2.:3.;
vec3 leather=cold>.5?(dice.y<.55?vec3(.062,.058,.06):dice.y<.8?vec3(.16,.1,.065):vec3(.2,.19,.18)):
dice.y<.35?vec3(.5,.5,.485):dice.y<.7?vec3(.06,.058,.06):vec3(.19,.115,.07);

if(garment.w==3.){pigment=vec3(.085,.08,.09);bare=leather;}
float slim=garment.w>=2.?(1.-smoothstep(.55,.62,y))*(garment.w>2.5?.05+.1*smoothstep(.27,.36,y):.24)+(skirt?.12:0.):.05*woman+.07*step(.5,dice2.y);
vec2 angles=side>0.?legs.xy:legs.zw;
rootward=side*(1.+clamp(angles.y,0.,1.5));
float hem=.852-max(0.,drop);
if(kind==4.){

slim+=.2*smoothstep(.8,.88,y)+(skirt?.25*smoothstep(.85,.95,y):0.);
p.x=side*(.088-.014*smoothstep(.8,.88,y))+(p.x-side*.088)*(.9+.05*heft+.16*stout-slim);
p.z*=.91+.05*heft+.16*stout-slim;
p.x*=mix(1.,build.z,smoothstep(.5,.85,y));
shade=mix(.42,1.,smoothstep(-.02,.2,hem-y))*(1.-.4*max(0.,-n.x*side)*smoothstep(.3,.75,y));
}else{
pigment=leather;

p.x+=side*.15*position.z;
if(woman>.5)p.x=side*.088+(p.x-side*.088)*.9;


float tilt=angles.x+angles.y+(side>0.?shoes.x:shoes.y),since=fract(gait.x/6.2832+(side>0.?0.:.5))-${D}+${T}*run;
float flex=riding||seated?0.:max(0.,tilt)*(1.-pace*smoothstep(0.,.17,since));
if(position.z>${p-.03}&&flex>0.){
float c=cos(flex*.5*(1.+smoothstep(${p-.03},${p+.02},position.z))),s=sqrt(1.-c*c);
vec2 q=vec2(p.z-${p},p.y-.024);
p.zy=vec2(${p},.024)+vec2(c*q.x-s*q.y,c*q.y+s*q.x);n.zy=vec2(c*n.z-s*n.y,c*n.y+s*n.z);
}
bend(p,n,${V},side>0.?shoes.x:shoes.y);
}
bend(p,n,${M},angles.y*(1.-smoothstep(.445,.57,y)));
bend(p,n,${c},angles.x*(1.-.55*smoothstep(.9,.985,y)));

p.x-=side*.026*pace*(1.-smoothstep(.05,.8,y));
float hipLine=smoothstep(.15,.85,y);
p.z+=position.x*.11*verve*cos(gait.x)*pace*hipLine;

p.y+=position.x*(.075*sin(gait.x+.3)*pace+.09*idle*settle)*hipLine;
}else{
if(arm){
float thick=(kind==7.?padding*(style<.27&&top<.5?1.08:top>.5?.95:.98):1.)*(.9+.06*heft+.15*stout)*(1.-.08*woman);
float sx=side*(top>.5?.176:.183)*build.x,y=position.y;
bool tee=top>1.5&&kind==7.;
if(tee){

float skinRow=1.-step(1.24,y);
y+=y>1.25&&y<1.3?-.026:y>1.19&&y<1.22?.034:0.;

float limbs=.70+.10*smoothstep(1.17,1.235,y)-.05*exp(-pow((y-1.17)*32.,2.))+.13*exp(-pow((y-1.09)*17.,2.))-.055*smoothstep(1.04,.94,y)-.1*smoothstep(.925,.893,y);
thick=mix(thick*1.02,(.87+.07*heft+.2*stout)*(1.-.09*woman)*limbs,skinRow);
p.y=y;

p.z-=skinRow*.011*exp(-pow((y-1.155)*36.,2.))*step(p.z,0.);
}
p=vec3(sx+(p.x-side*.19)*thick,p.y,p.z*thick);
if(kind==7.)deltoid(n,p,build.x,smoothstep(1.27,1.36,y));
vec3 src=p,rest=n;
float fore=kind==7.?1.-smoothstep(1.115,1.21,y):1.;
shade=1.-.4*max(0.,-n.x*side)*(1.-.5*fore);


float swing=.36*verve+.12*run;
float back=.5+.5*mix(1.,cos(gait.x-.75)*side,pace);
float raise=swing*(stride+.06)+.03*idle-stoop-lean;
if(kind==9.)bend(p,n,.9,(-.1-.17*verve*cos(gait.x-1.25)*side*pace)*smoothstep(.925,.87,y));

float palmar=side*.62*smoothstep(1.13,.9,y);
{float c=cos(palmar),s=sin(palmar);vec2 q=p.xz-vec2(sx,.008);
p.xz=vec2(sx,.008)+vec2(c*q.x-s*q.y,c*q.y+s*q.x);n.xz=vec2(c*n.x-s*n.z,c*n.z+s*n.x);}
p.x+=side*clamp((1.42-y)*2.,0.,1.)*(.022+.035*(padding-.9)+.05*max(0.,build.z-.92)+.09*max(0.,build.y-1.));
p.x-=side*(.012+.05*(1.-back)*pace)*fore*clamp((1.16-y)*3.,0.,1.);
float crook=.17+.4*verve*(1.-back)*pace+.08*idle+.95*run;

if(kind==7.)p.z+=(p.z<.0?-.013:-.007)*min(1.,1.6*crook)*exp(-pow((y-1.16)*27.,2.))*smoothstep(.0,.035,abs(p.z));
bend(p,n,1.16,-crook*fore);
bend(p,n,1.42,raise);

vec4 hold=vec4(0.);
float talk=sin(shoes.w*2.6+gait.w*50.+side)*smoothstep(-.2,.6,sin(shoes.w*.7+gait.z*60.));
if(riding){

vec3 bar=kick?${y(l.scooter.grip)}:${y(l.bicycle.grip)};
vec2 q=vec2(bar.x*side,bar.z-${b.steering.toFixed(3)});
float s=sin(grip.z),c=cos(grip.z);

bar=vec3(c*q.x+s*q.y,bar.y+.034,c*q.y-s*q.x+${b.steering.toFixed(3)}-seatBack-.04)/axisScale.z;
bar.y+=.018-shoes.z-${c};
s=sin(lean);c=cos(lean);
hold=vec4(1.,bar.x,${c}+c*bar.y+s*bar.z,c*bar.z-s*bar.y);
}
else if(grip.x*side>0.)hold=vec4(abs(grip.x),grip.yzw);
else if(prop==1.){if(side>0.)hold=vec4(1.,.27,mix(.93,.9,pace),mix(-.1,-.25,pace));}
else if(prop==2.)hold=vec4(1.,side*.16,1.03,.34);
else if(prop==3.){if(side>0.)hold=vec4(1.,.28,.93,.16);}
else if(run>.1);
else if(checking&&side>0.)hold=vec4(1.,.055,mix(1.2,1.06,attention)+.012*stride,.285);
else if(seated)hold=vec4(1.,side*.1,1.02,.27);


else if(prop==7.&&side*(dice2.z-.4)>0.)hold=vec4(idle,side*.13,1.12+.05*talk,.25);
else if(cold>.45&&top<.5&&dice2.w>.6)hold=vec4(dice2.w>.8?1.:idle,side*.15*build.z,.925,.075);
if(kind==7.)rootward=side*(1.+crook);
if(hold.x>0.){
bool pocket=!load&&!riding&&cold>.45&&!seated&&hold.z<1.&&hold.x>.9&&free>.9;
if(pocket&&kind==9.)${t}


vec3 shoulder=vec3(sx,1.42,0.);
vec3 axis=normalize(hold.yzw-shoulder);
float span=min(.575,length(hold.yzw-shoulder));
vec3 wrist=shoulder+axis*span;
vec3 pole=vec3(side*(pocket?.2:.3),0.,-1.);
vec3 outDir=normalize(pole-axis*dot(axis,pole));
float along=(span*span+.26*.26-.32*.32)/max(.01,2.*span);
vec3 elbow=shoulder+along*axis+sqrt(max(.0,.26*.26-along*along))*outDir;
vec3 upper=normalize(elbow-shoulder),lower=normalize(wrist-elbow);
if(kind==7.)rootward=side*(1.+mix(crook,acos(clamp(dot(upper,lower),-1.,1.)),hold.x));
float roll=side*twist*1.571*hold.x*smoothstep(.93,.87,position.y);
if(kind!=7.&&roll!=0.){
float c=cos(roll),s=sin(roll);
src.xz-=vec2(sx,.013);
src.xz=vec2(c*src.x-s*src.z,c*src.z+s*src.x);rest.xz=vec2(c*rest.x-s*rest.z,c*rest.z+s*rest.x);
src.xz+=vec2(sx,.013);
}
vec3 b=kind==7.?elbow+aimDown(src-vec3(sx,1.16,0.),lower):
wrist+aimDown(src-vec3(sx,.84,.013),lower);
p=mix(p,mix(shoulder+aimDown(src-shoulder,upper),b,fore),hold.x);
n=mix(n,mix(aimDown(rest,upper),aimDown(rest,lower),fore),hold.x);
}
}

float look=sin(shoes.w*.9+gait.w*21.);
look=(.16+.42*idle)*sign(look)*smoothstep(.45,.8,abs(look))+.17*(fract(gait.z*53.7)-.5);

look=mix(look,gaze,min(1.,abs(gaze)*8.));
if(face){
float pitch=(checking?.36:.03+.09*(fract(gait.z*29.3)-.4)+.05*sin(shoes.w*1.35+gait.w*54.)*idle)-stoop*.7;
pitch=mix(pitch,-.13,attention);

if(riding)pitch=.05-.85*lean;
bend(p,n,1.535,pitch);
bend(spare,headY,0.,pitch);
p.y-=.026*smoothstep(1.5,1.58,position.y);
p.z+=.05*age*age;
}
float high=arm||face?1.:smoothstep(.93,1.42,position.y);

float turn=face?(checking?-.12:look):mix(.11*cos(gait.x),-${N}*cos(gait.x-.2*loose),high)*verve*pace;
if(seated)turn=mix(turn,grip.y*(face?1.:.22),attention);
mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
p.xz=rot*p.xz;n.xz=rot*n.xz;
headX.xz=rot*headX.xz;headY.xz=rot*headY.xz;
float breath=sin(shoes.w*2.15+gait.z*37.);

p.y+=p.x*mix(.075,-.045,high)*(sin(gait.x+.3)*pace+1.2*idle*settle)*(face?0.:free);

p.y+=.011*pace*(1.-run)*loose*cos(2.*gait.x-.565)*smoothstep(1.05,1.5,position.y);
if(!face)bend(p,n,1.2,stoop*(arm?1.:smoothstep(1.06,1.4,position.y)));
else p.z+=sin(stoop)*.33;

float weight=idle*(.05*settle+.005*breath);
p.y+=idle*.004*breath*smoothstep(1.,1.4,p.y)*free;
p.x+=weight*smoothstep(.86,1.54,p.y)*free*(seated?.3:1.);

float hang=kind==0.?smoothstep(.7,1.,p.y):1.;
float forward=(lean+.012*idle*breath)*free*hang;
bend(p,n,${c},forward);
bend(spare,headX,0.,forward);
bend(spare,headY,0.,forward);
}
if(!seated)p.x+=.05*idle*settle*smoothstep(.1,.93,position.y)*(arm?free:1.);
p.y+=shoes.z;
p.x+=${E}*sin(gait.x)*pace*smoothstep(.15,.83,position.y);


p.y-=.018;
}
if(riding){p.z+=seatBack/axisScale.z;p.x-=p.y*grip.y;}
mat3 basis=mat3(axisScale.x,0.,-axisScale.y,0.,axisScale.z,0.,axisScale.y,0.,axisScale.x);
wPos=basis*p+origin;
if(riding){

wPos.xz-=grade.xy*(wPos.y-origin.y);
wPos.y+=dot(grade.xy,wPos.xz-origin.xz);
}else wPos.y+=dot(grade.xy,wPos.xz-origin.xz)*(1.-smoothstep(.15,.83,p.y));
N=basis*n;
body=vec4(origin.x,origin.y+axisScale.z*shoes.z,origin.z,axisScale.z);
frame=vec4(axisScale.xy/axisScale.z,.36*verve*pace*cos(gait.x-.22),.85-max(0.,drop));
tread=-tan(clamp(vec4(legs.x,legs.x+legs.y,legs.z,legs.z+legs.w),-1.2,1.2));
headRight=normalize(basis*headX);headUp=normalize(basis*headY);
shading=vec2(shade,kind==1.?tint.y:rootward);
gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);
}`,{across:$,low:m,high:q,near:ne,far:re}=J,s=e=>(e/1e3).toFixed(4),le=`
uniform sampler2D faceShape;
uniform bool shapeReady;
vec4 faceTexel(vec2 at){
return texture2D(faceShape,vec2(abs(at.x)/${s($)},(at.y-${s(m)})/${s(q-m)}));
}


float faceDepth(vec2 at){return mix(${s(ne)},${s(re)},textureLod(faceShape,vec2(abs(at.x)/${s($)},(at.y-${s(m)})/${s(q-m)}),0.).a);}

float sculpt(inout vec3 n,vec3 at,vec3 right,vec3 up){
if(!shapeReady||at.z<.0||at.y<1.545||at.y>1.74)return 1.;
vec4 t=faceTexel(at.xy);
vec2 q=(t.xy*2.-1.)*vec2(at.x<0.?-1.:1.,1.);
float ahead=sqrt(max(0.,1.-dot(q,q)));
float share=smoothstep(.0,.03,at.z)*smoothstep(.12,.42,ahead)*smoothstep(1.545,1.56,at.y)*(1.-smoothstep(1.72,1.74,at.y));
n=normalize(mix(n,right*q.x+up*q.y+cross(right,up)*ahead,share));
return mix(1.,t.b,share);
}


float faceShade(vec3 at,vec3 ray){
if(!shapeReady||at.z<.03||at.y<1.55||at.y>1.72||ray.z<-.3)return 1.;
vec3 from=vec3(at.xy,max(at.z-.004,faceDepth(at.xy)+.0006));
float clear=1.,far=.004;
for(int i=0;i<6;i++){
vec3 q=from+ray*far;
clear=min(clear,1.-smoothstep(.02,.26,(faceDepth(q.xy)-q.z)/far));
far*=1.62;
}
return mix(1.,clear,smoothstep(.03,.055,at.z));
}`,ce=`
const float beards[${v.length}]=float[${v.length}](${v.map(e=>e.toFixed(2))});
const vec3 beardDye[${C.length}]=vec3[${w.length}](${w});
flat varying vec3 headRight,headUp;
flat varying vec4 body,frame,tread;
varying vec3 pigment,wPos,N;
varying vec3 cloth;
varying vec2 shading;
flat varying vec4 garment;flat varying vec3 bare,mane;
flat varying vec2 identity;flat varying float waiting,eyeCoverage;
uniform sampler2D fabricSheet,foldSheet;
uniform bool fabricReady,foldsReady;
uniform float chill;
 ${X}
 ${le}


float ownShade(vec3 ray){
mat2 turn=mat2(frame.x,frame.y,-frame.y,frame.x);
vec3 q=(wPos-body.xyz)/body.w,s=ray;
q.xz=turn*q.xz;s.xz=turn*s.xz;
float kind=garment.x,dark=0.;
bool limb=kind==7.||kind==9.||kind==19.5,leg=kind==4.||kind==6.;
if(limb||leg||kind==33.){
vec2 size=vec2(.168,.118),o=q.xz/size,d=s.xz/size;
if(leg){

float t=(frame.w-q.y)/max(.05,s.y);
if(t>0.){dark=1.-smoothstep(.8,1.15,length(o+d*t));}
}
float t=-dot(o,d)/max(.01,dot(d,d)),y=q.y+t*s.y;
if(t>.04)dark=max(dark,(1.-smoothstep(.78,1.05,length(o+d*t)))*smoothstep(frame.w-.05,frame.w+.03,y)*(1.-smoothstep(1.38,1.48,y)));
}
if(!limb&&kind<34.)for(int i=0;i<2;i++){
float side=i==0?1.:-1.,t=(side*.215-q.x)*sign(s.x)/max(.02,abs(s.x)),y=q.y+t*s.y,down=1.42-y;
if(t<.03)continue;
float z=q.z+t*s.z+side*frame.z*down-.35*max(0.,down-.26)-.01;
dark=max(dark,(1.-smoothstep(.028,.062+.05*t,abs(z)))*smoothstep(0.,.05,down)*(1.-smoothstep(.55,.66,down)));
}
if(leg){
float side=q.x>0.?-1.:1.,t=(side*.075-q.x)*sign(s.x)/max(.02,abs(s.x)),y=q.y+t*s.y;
vec2 way=side>0.?tread.xy:tread.zw;
float knee=.5,z=y>knee?way.x*(.94-y):way.x*(.94-knee)+way.y*(knee-y);
if(t>.03&&y>.05)dark=max(dark,1.-smoothstep(.04,.075+.05*t,abs(q.z+t*s.z-z)));
}
if(kind!=1.&&s.y>.05&&q.y>1.2){
float t=(1.62-q.y)/s.y;
if(t>0.)dark=max(dark,1.-smoothstep(.07,.115,length(q.xz+t*s.xz-vec2(0.,.03))));
}
return 1.-dark;
}

vec3 emboss(vec3 n,float h){
vec3 u=dFdx(wPos),v=dFdy(wPos);
vec3 r=cross(v,n),s=cross(n,u);
float det=dot(u,r);
vec3 tilt=(dFdx(h)*r+dFdy(h)*s)*sign(det)/max(abs(det),1e-9);

return normalize(n-tilt*min(1.,.7/(length(tilt)+.001)));
}


vec3 slope(vec3 n,float f){
vec3 u=dFdx(wPos),v=dFdy(wPos);
vec3 r=cross(v,n),s=cross(n,u);
float det=dot(u,r);
return (dFdx(f)*r+dFdy(f)*s)*sign(det)/max(abs(det),1e-9);
}
vec3 rib(vec3 n,float f,float size,float phase){
vec3 tilt=slope(n,f);
float bend=min(1.,.8/(size*length(tilt)+.001));
return normalize(n+tilt*size*bend*sin(phase));
}


vec3 fold(vec2 corner,float wide,vec2 at,float level){
float edge=.5*exp2(level);
vec2 q=vec2(clamp(fract(at.x+.5)*wide,edge,wide-edge),clamp(at.y*512.,edge,512.-edge));
return (textureLod(foldSheet,(corner+q)/1024.,level).rgb*2.-1.)*vec3(${k},${k},1.);
}

vec3 crease(float corner,vec2 at,float level,float bent){
if(bent<.03)return fold(vec2(corner,512.),256.,at,level);
if(bent>.97)return fold(vec2(corner+256.,512.),256.,at,level);
return mix(fold(vec2(corner,512.),256.,at,level),fold(vec2(corner+256.,512.),256.,at,level),bent);
}
vec3 drape(vec3 n,vec3 lean,float side){
vec3 up=slope(n,cloth.y);
up/=max(.2,length(up));
return normalize(n+cross(up,n)*(lean.x*side)+up*lean.y);
}
float outerwear(bool sleeve,float style){
float cell=garment.z>.5?2.:style<.27?0.:style<.48?1.:style<.61?2.:3.;
vec2 panel=vec2(mod(cell,2.),floor(cell*.5));
float h=cloth.y,x=cloth.x,u,t=(1.495-h)*1.53;
if(sleeve){
u=.244+.167*sin(atan(abs(x)-.19,cloth.z)+.84);
t=(1.475-h)*1.62;
}else if(garment.x==26.||garment.x==25.){
u=.242+x*1.07;
t=(1.58-h)*2.65;
}else{

float rear=garment.z>.5?1.:1.-smoothstep(-.09,.035,cloth.z);
u=mix(.5+x*2.16,.24+.83*x,rear);
t+=.028*sin(19.*x+style*7.)*(1.-smoothstep(.92,1.24,h));
}
vec2 uv=.5*(panel+clamp(vec2(u,t),.019,.981));

return texture(fabricSheet,uv,2.).r-(cell==2.?.491:cell==3.?.437:.399);
}
float lattice(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float tuft(vec2 p){
vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(lattice(i),lattice(i+vec2(1.,0.)),f.x),mix(lattice(i+vec2(0.,1.)),lattice(i+vec2(1.,1.)),f.x),f.y)-.5;
}

float opacity=1.;

float pelt(inout vec3 dye,vec3 n,out float relief){
float part=garment.w,x=abs(cloth.x),h=cloth.y,z=cloth.z;
dye=mix(dye,bare,part==1.?smoothstep(.1,-.6,n.y):part==2.?smoothstep(.15,-.45,n.y+x*3.):
part==3.?smoothstep(.045,.07,z)*smoothstep(.0,-.02,h):part==5.?smoothstep(.1,-.5,h)*.8:
part==6.?1.-smoothstep(.38,.62,h):0.);
vec2 lie=part>5.5?vec2(cloth.x+z,h*.3):part>4.5?vec2(cloth.x*3.,z):
vec2(mix(h*.9-z*.45,cloth.x*1.1,abs(n.y)),z+h*.5);
lie*=vec2(95.,16.);
float fur=tuft(lie)*(1.-smoothstep(.4,1.4,fwidth(lie.x)+fwidth(lie.y)));
dye*=1.+(.2+.35*garment.y)*fur;
relief=(.001+.003*garment.y)*fur;
if(part!=3.)return .05;
float eye=(1.-smoothstep(.0085,.0115,length(vec2(x-.034,(h-.017)*1.15))))*step(-.01,z)*step(z,.062);
float leather=max(eye,smoothstep(garment.z-.017,garment.z-.012,z)*smoothstep(-.03,-.024,h));
dye=mix(dye,vec3(.017,.013,.012),leather);
dye*=1.-.6*smoothstep(.0035,.001,abs(h+.036))*smoothstep(.05,.07,z);
relief*=1.-leather;
return .04+.4*leather;
}
bool flesh=false;


float open=1.,brim=0.,rooted=0.;

vec3 shine=vec3(0.);


vec3 countenance(vec3 c,vec3 base,float range){
float code=floor(garment.w),child=step(31.5,code);
float smile=smoothstep(4.,15.,code-32.*child),gaze=(fract(garment.w)-.5)/.45;
float s=c.x<0.?-1.:1.,ex=abs(c.x)-.032,ey=c.y-1.665,my=c.y-1.604;
vec3 q=c;
float socket=exp(-ex*ex*2600.-ey*ey*4200.);
q.x-=s*ex*.17*socket*child;q.y-=ey*.17*socket*child;

q.y+=(.0024+.0014*fract(identity.x*.37))*exp(-ex*ex*5000.)*smoothstep(-.0005,.0045,ey)*(1.-smoothstep(.011,.018,ey));
q.y-=.0011*smile*exp(-ex*ex*4000.)*smoothstep(-.001,-.006,ey)*(1.-smoothstep(.01,.017,-ey));
q.x-=.0034*gaze*exp(-ex*ex*14000.-ey*ey*42000.);
float corner=exp(-pow((abs(c.x)-.026)*62.,2.)-my*my*3600.);
q.y+=(.0014-.0046*smile)*corner;
q.x*=1.-.07*smile*exp(-my*my*2600.);
vec3 texel=complexion(q,base,identity);

float keep=max(exp(-ex*ex*2200.-(ey-.006)*(ey-.006)*2600.),exp(-c.x*c.x*900.-my*my*9000.));
texel=mix(texel,base,.3*(1.-min(1.,1.3*keep))*step(1.572,c.y));
texel*=mix(1.,shading.y,.8);

texel*=1.-vec3(.2,.22,.22)*exp(-ex*ex*3200.-pow((ey-.0095)*135.,2.))-vec3(.2)*exp(-ex*ex*5200.-pow((ey-.0042)*420.,2.));

vec2 spark=vec2(c.x-s*.032-.0016,ey-.0021);
float grain=max(.0011,.6*fwidth(c.y));
float glint=(1.-smoothstep(.55*grain,1.35*grain,length(spark)))*min(1.,.0016/grain);
return texel+glint*.62*(1.-identity.y)*(1.-smoothstep(6.,11.,range));
}
 ${Z}


float wisp=.5;

float hairEdge(vec3 c,float raised){
return mix(1.602,1.622,smoothstep(-.05,-.01,c.z))+(.083+raised)*smoothstep(.022,.06,c.z)+.017*smoothstep(.055,.1,c.z);
}

float sparse(vec3 c){
float r=length(vec3(c.x,c.z+.02,(c.y-1.79)*.8));
return smoothstep(.088,.03,r+.006*sin(c.x*83.+c.z*51.)+.004*sin(c.z*137.-c.x*71.)+.02*(wisp-.5));
}
float strands(inout vec3 dye,inout vec3 n,vec3 v,float h){
float angle=atan(cloth.x,cloth.z-.022),flow;
bool crown=garment.x<2.5,curl=garment.x==2.?garment.y>.5:garment.x==1.&&garment.z<-.5;
if(curl){

vec2 q=vec2(14.*angle,h*170.+cloth.z*70.);
q+=1.3*sin(q.yx+1.3)+.7*sin(3.*q.yx+2.);
flow=3.2*sin(q.x)*sin(q.y)+1.6*sin(2.*q.x+q.y);
}else if(crown&&(garment.x==1.||garment.w<2.5)){


vec2 w=vec2(cloth.x,cloth.z+.034);
float hand=sin(identity.x*3.74)<0.?-1.:1.;
w.x-=.014*hand;
float away=length(w);
flow=20.*(atan(w.x,w.y)+hand*(3.2*away+3.6*smoothstep(-.1,.1,cloth.z)*(h-1.7)));
flow+=.35*sin(.65*flow+h*31.);
}else

flow=angle*20.+7.*sin(identity.x*3.74)*smoothstep(1.63,1.79,h)+.8*sin(13.*angle+h*23.);

float wide=fwidth(flow),blur=1.-smoothstep(.42,1.8,wide);
float locks=.5*sin(flow)+.35*sin(flow*2.7+.51)+.3*sin(4.5*flow+cos(flow*2.2));
float fine=sin(flow*11.+4.*sin(flow*1.3))*(1.-smoothstep(.06,.3,wide));
float hairs=sin(flow*23.+3.*sin(flow*3.1)+h*40.)*(1.-smoothstep(.03,.14,wide));
wisp=.5+.16*locks*blur+.2*fine+.2*hairs;

dye*=.9+(crown&&!curl?.1:.14)*locks*blur+.13*fine+.12*hairs;

if(garment.x!=1.)dye=mix(dye,mane,.6*smoothstep(.56,.9,wisp));
if(curl)wisp=.5+.36*sin(flow)*(1.-smoothstep(.25,.9,wide))+.12*fine;

dye+=.022*smoothstep(.3,.85,wisp)*(.35+.65*max(0.,n.y));
n=rib(n,flow,(curl?.0005:.0011)*blur,flow*2.7);


vec3 t=normalize(vec3(0.,1.,0.)-n*n.y+vec3(.001)),mid=normalize(sunVector+v);
float a=dot(normalize(t+n*(.02+.1*locks)),mid),b=dot(normalize(t-n*(.16-.12*locks)),mid);
shine=vec3(.06)*pow(max(0.,1.-a*a),46.)*(1.+.6*fine)+(dye*.42+.01)*pow(max(0.,1.-b*b),11.);
shine*=1.-.75*smoothstep(.15,.5,dye.g);
return .045*sin(flow*1.9)*blur+.03*locks*blur+.035*fine+.03*hairs;
}

float dress(inout vec3 dye,inout vec3 n,vec3 v,float range){
float kind=garment.x,h=cloth.y,x=abs(cloth.x),relief=0.,gloss=0.;
float focus=1.-smoothstep(14.,40.,range),fine=focus*(1.-smoothstep(13.,22.,range));
float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
if(kind==37.){
float sheen=pelt(dye,n,relief);
n=emboss(n,relief*focus);
return sheen;
}
if(kind==1.){
if(range<34.){
open=sculpt(n,cloth,headRight,headUp);

float angle=atan(cloth.x,cloth.z-.022),wide=fwidth(angle);
float line=hairEdge(cloth,garment.y);
float stray=.003*sin(angle*61.+4.*sin(angle*23.))*sin(angle*97.)*(1.-smoothstep(.01,.03,wide))+
.0025*sin(angle*233.+5.*sin(angle*41.))*(1.-smoothstep(.004,.012,wide));


float steep=smoothstep(.022,.06,cloth.z);
float rise=(h+stray-line)/(.02+.12*steep*(1.-steep)),cover=0.;
vec3 root=mane,lie=n;
if(rise>-.6&&garment.z<1.5){
strands(root,lie,v,h);
cover=smoothstep(.1,.8,rise*.8+1.1*(wisp-.5)+.12);
if(garment.z>.5)cover*=1.-smoothstep(1.67,1.712,h-stray*2.);

else if(garment.z>0.)cover*=1.-garment.z*2.*sparse(cloth)*(1.-.6*smoothstep(.45,.8,wisp));
}
dye=bare;

dye*=1.-vec3(.0,.075,.07)*exp(-pow((x-.043)*32.,2.)-pow((h-1.632)*34.,2.))*step(.03,cloth.z);
if(faceReady&&h>1.54&&cloth.z>.029){
dye=countenance(cloth,dye,range);

float frost=smoothstep(.55,1.1,chill);
dye*=1.-frost*vec3(.02,.17,.13)*(exp(-pow(x*62.,2.)-pow((h-1.637)*62.,2.))*smoothstep(.1,.125,cloth.z)+.62*exp(-pow((x-.041)*36.,2.)-pow((h-1.634)*40.,2.)));

relief=.0011*dot(dye,vec3(.3,.6,.1))*(1.-smoothstep(2.,5.,range))*smoothstep(.05,.08,cloth.z);
}
if(garment.z>1.5&&range<12.){
float shut;
relief=auricle(cloth,shut);
dye*=mix(vec3(1.),vec3(.42,.27,.24),shut)*mix(vec3(1.),vec3(1.04,.9,.87),smoothstep(.55,1.,length(auricleAt(cloth))));
}
if(range<5.||(garment.z>1.5&&range<12.))n=emboss(n,relief);

float turn=degrees(abs(angle)),jaw=beards[int(identity.x)]*smoothstep(38.,64.,turn)*(1.-smoothstep(84.,106.,turn))
*(1.-smoothstep(-.02,.016,h+stray*2.-mix(1.606,1.652,smoothstep(50.,86.,turn))))*smoothstep(1.553,1.572,h);
float stubble=(tuft(vec2(angle*150.,h*420.))+.7*tuft(vec2(angle*310.,h*900.)))*(1.-smoothstep(.003,.012,wide));
dye=mix(dye,mix(bare*.72,beardDye[int(identity.x)]*.8,.5),jaw*clamp(.6+.75*stubble,0.,1.));
brim=smoothstep(line-.024,line-.001,h)*step(garment.z,.5)*smoothstep(.0,.05,cloth.z);
if(cover>0.){
dye=mix(dye,root,cover);n=normalize(mix(n,lie,cover));shine*=cover;flesh=cover<.98;rooted=cover;
}else{flesh=true;shine=vec3(0.);}
}else if(faceReady&&h>1.54&&cloth.z>.029)dye=complexion(cloth,dye,identity);
return .035+.09*fres;
}
if(kind==0.||kind==7.||kind==25.||kind==26.){
bool sleeve=kind==7.;
if(garment.z>1.5&&sleeve&&h<1.238){
dye=bare;flesh=true;

dye*=1.-.36*smoothstep(1.168,1.212,h);
float joint=exp(-pow((h-1.16)*30.,2.));
dye*=1.-vec3(.10,.17,.18)*joint*smoothstep(.01,-.03,cloth.z);
dye*=1.-.11*exp(-pow((h-1.166)*95.,2.))*smoothstep(.0,.03,cloth.z)*focus;
dye*=1.+.05*smoothstep(.0,.05,cloth.z);
return .04+.08*fres;
}
bool down=garment.y<.27&&garment.z<.5,coat=garment.y>.61&&garment.z<.5,shell=garment.z<.5&&!coat;
float weave=fabricReady?outerwear(sleeve,garment.y)*smoothstep(.86,.92,h)*(sleeve?1.-smoothstep(1.39,1.43,h):1.):0.;
dye*=1.+(garment.z>.5?.5:.75)*weave*focus;
if(foldsReady&&kind!=25.&&range<22.){

float hand=garment.y*7.-floor(garment.y*7.)>.5?1.:-1.,level=log2(max(1.,(length(dFdx(cloth))+length(dFdy(cloth)))*620.));
vec3 lean;float side=hand,own=fract(garment.y*57.3);
if(sleeve){
side=sign(shading.y);
vec2 at=vec2(atan((x-.19),cloth.z)*.15915,(1.45-h)/.558);

lean=crease(0.,at,level,smoothstep(.35,1.1,abs(shading.y)-1.));
if(garment.z>1.5)lean*=1.-smoothstep(1.27,1.24,h);
}else if(kind==0.){
vec2 at=vec2(atan(cloth.x*hand,cloth.z*1.4)*.15915,(1.45-h)/.6);


if(!shell||down)at.x+=own;
at.y=1.-(1.-at.y)*(.82+.3*fract(own*7.));
lean=fold(vec2(shell&&!down?512.:0.,0.),512.,at,level);
lean*=smoothstep(1.43,1.35,h);
}else lean=vec3(0.);

float calm=tuft(vec2(cloth.x*8.+own*40.+(sleeve?side*9.:0.),h*6.5+cloth.z*6.));
lean*=mix(.25,1.2,smoothstep(-.3,.3,calm));
lean.xy*=fine*(down?.55:coat?.85:shell?1.1:garment.z>1.5?1.15:.35);
if(garment.z>.5&&garment.z<1.5)lean.z*=.35;
if(down){

float tube=fract(h*9.87+.25)*2.-1.;
lean.y+=.85*tube*tube*tube*focus;
lean.x+=.3*tube*tube*sin(cloth.x*230.+cloth.z*190.+7.*sin(h*9.))*focus;
lean.z-=.7*smoothstep(.75,1.,abs(tube));
}
if(coat&&!sleeve&&kind==0.&&cloth.z>0.&&h<1.43){

float flap=cloth.x-.022,seam=.0009+fwidth(cloth.x);
float row=abs(fract((h-.93)*7.4+.5)-.5)/7.4;
float knob=1.-smoothstep(.0095,.0105+fwidth(h),length(vec2(cloth.x,row)))*1.;
knob*=step(.9,h)*step(h,1.23);
lean.z=min(lean.z,.0-.9*(1.-smoothstep(0.,seam*2.5,abs(flap))));
dye*=1.-.55*knob*focus;gloss=.25*knob;
}
n=drape(n,lean,side);
dye*=1.+.5*lean.z*fine;

float inset=x-.166-.12*max(0.,1.4-h),set=smoothstep(1.27,1.33,h)*(1.-smoothstep(5.,11.,range));
if(set>0.&&(kind==0.||sleeve)&&!down){
float d=inset/(.0016+.5*fwidth(x)),dip=exp(-.5*d*d);
n=normalize(n-slope(n,x)*.45*d*dip*set*min(1.,.0016/max(1e-5,fwidth(x))));
dye*=1.-.34*dip*set;

dye*=1.-.07*set*smoothstep(.03,.0,inset)*step(0.,inset)*(.5+.5*sin(cloth.z*330.+own*30.));
}
}
if(garment.z<.5){
if(sleeve)dye*=1.-.35*smoothstep(.918,.91,h);
dye+=(garment.y<.48?.05:.022)*(.3+fres*2.)*vec3(.94,.97,1.);
gloss=max(gloss,garment.y<.48?.16:.0);
}else dye*=.95+.1*fres;
}else if(kind==2.||kind==15.||kind==19.){
float ends=strands(dye,n,v,h);
if(kind==2.){


float sheet=garment.w>2.5?-1.:garment.w;


float fore=smoothstep(.035,.085,cloth.z)*(sheet>.5?1.:sheet<-.5?.35:0.);
opacity=smoothstep(.0,.14+.16*fore,shading.y-.03*max(0.,sheet)+(.2+.1*fore)*(wisp-.5)+.9*fore*ends)*smoothstep(-.03,-.01,h-hairEdge(cloth,0.));
if(sheet>.5)opacity*=smoothstep(.2*sheet-.1,.2*sheet+.3,wisp);

if(sheet>-.5)dye*=mix(1.,.78+.14*sheet,smoothstep(.02,.2,shading.y));
if(garment.z>0.)opacity*=1.-garment.z*sparse(cloth)*smoothstep(1.,.5,wisp);
}


if(range<9.&&!(kind==2.&&garment.w<.5))opacity*=mix(smoothstep(.05,.42,abs(dot(normalize(N),v))+.7*(wisp-.25)),1.,smoothstep(5.,9.,range));


if(kind==15.){
float side=abs(atan(cloth.x,cloth.z-.006))-1.03-.035*sin(h*41.+identity.x*2.3)-.02*sin(h*97.+3.*sin(h*31.));
opacity=smoothstep(1.485,1.503,h+.12*ends+fwidth(h)*.5)*smoothstep(.0,.09,side-.085+.6*ends)

*max(garment.w,1.-smoothstep(1.685,1.725,h+.5*ends));
}
}else if(kind==4.){
if(garment.w==2.&&h<.565){dye=bare;flesh=true;return .04;}
if(garment.w==3.&&h<.31)dye=bare*(.8+.2*smoothstep(.0,.006,.31-h));
if(foldsReady&&garment.w<1.5&&range<22.){
float side=sign(shading.y),level=log2(max(1.,(length(dFdx(cloth))+length(dFdy(cloth)))*430.));
vec2 at=vec2(atan(x-.088,cloth.z)*.15915,(.95-h)/.86);
vec3 lean=crease(512.,at,level,smoothstep(.3,1.,abs(shading.y)-1.));
lean.xy*=fine;
n=drape(n,lean,side);
dye*=1.+.45*lean.z*fine;
}
if(garment.w<.5){

float seam=smoothstep(.006,.001,abs(cloth.z))*step(.08,x);
dye*=.88+.3*smoothstep(-.01,.08,cloth.z)*smoothstep(.45,.62,h)*(1.-smoothstep(.72,.88,h))+.2*seam*focus;
}
}else if(kind==9.||kind==19.5){

float low=1.-smoothstep(.775,.812,h);
if(kind==19.5){
dye*=1.-vec3(.02,.12,.12)*(1.-smoothstep(.735,.76,h));
dye*=1.-.16*focus*(exp(-pow((h-.776)*420.,2.))+exp(-pow((h-.753)*420.,2.)));
}
dye*=1.-.3*low*(1.-abs(n.y))*exp(-pow((abs(fract((cloth.z+.0237)*49.6)-.5)-.5)*7.,2.))*step(x,.215);
return .03;
}else if(kind==3.||kind==20.||kind==27.||kind==33.){
if(kind==3.)dye*=.64+.36*smoothstep(.004,.03,abs(h-1.128));
if(kind==33.){dye*=.6+.4*smoothstep(.0,.006,abs(h-.93-.02*cos(cloth.z*20.)));gloss=.12;}
}else if(kind==10.||kind==16.){
bool band=kind==10.&&garment.z>1.5;
float knit=atan(cloth.x,cloth.z)*(band?37.:14.)+sin(49.*h)*.12;
float near=(1.-smoothstep(.22,.96,fwidth(knit)))*(band?.4:1.);
float round=knit*6.283;
n=rib(n,round,.0011*near,round);
n=rib(n,h*105.,.0016*(1.-smoothstep(.0,.6,fwidth(h)*105.)),h*105.+1.57);
dye*=1.+.13*cos(round)*near;
}else if(kind==6.){
dye=mix(n.y<-.4?vec3(.1):vec3(.36,.35,.33),dye,smoothstep(.034,.04,h));
dye*=1.-.35*smoothstep(.0,.003,.004-abs(h-.04))*focus;
relief=.002*sin(cloth.z*130.)*smoothstep(.02,.05,cloth.z)*smoothstep(.12,.07,cloth.z)*step(.06,h);
gloss=.1;
}else if(kind==42.){

float lane=abs(abs(cloth.x)-.026)-.0085,rows=abs(fract((cloth.z+.12)*13.)-.5);
float vent=(1.-smoothstep(-.001,.002+fwidth(cloth.x),lane))*smoothstep(.1,.16,rows)*smoothstep(1.722,1.74,h);
dye*=1.-.88*vent*(1.-smoothstep(20.,40.,range));
dye*=1.-.5*smoothstep(1.7,1.688,h);
gloss=.35*(1.-vent);
}else if(kind==17.)gloss=.6;
if(relief!=0.)n=emboss(n,relief*focus);
return gloss;
}
`,P=`
uniform vec4 crowdExtent;
float pedestrianCoverage(vec2 pos){
return crowdExtent.w*(1.-smoothstep(crowdExtent.z*.78,crowdExtent.z,length(pos-crowdExtent.xy)));
}`,S=52,pe=`
varying vec3 pigment,wPos,N,cloth;
varying vec2 shading;
flat varying vec4 garment;flat varying float waiting,eyeCoverage;`;function Ce(e,o){const d=h=>new u({defines:h?{MOVES:1,PLAIN:1}:{MOVES:1},uniforms:{...e,...I,chill:o},vertexShader:ae,alphaToCoverage:!0,fragmentShader:`
uniform bool daylight;
 ${h?pe:ce}
 ${h?z:O(!0)}
 ${G}
${H}
${U}
 ${Y}
 ${P}
void main(){
float coverage=eyeCoverage<0.?-eyeCoverage:pedestrianCoverage(wPos.xz)*eyeCoverage;
if(coverage<=0.)discard;
vec3 n=normalize(N);
vec3 dye=pigment;
vec3 eye=cameraPosition-wPos;
float range=length(eye);
#ifdef PLAIN
bool flesh=garment.x==1.||garment.x==19.5;
const float open=1.,brim=0.,rooted=0.;
sunCoarse=true;
#else
float gloss=0.;
if(range<${S}.)gloss=dress(dye,n,eye/range,range);
coverage*=opacity;
flesh=flesh||(garment.x==1.&&range>=34.)||garment.x==19.5;

sunEase=1.-smoothstep(21.,28.,range);
sunCoarse=sunEase<=0.;
#endif
if(flesh)dye*=mix(vec3(1.,.955,.89),vec3(1.),rooted);
float slope=dot(n,sunVector),lit;
vec3 sun;
if(flesh){

lit=exposureAt(wPos,normalize(n+.24*sunVector),1.);
#ifndef PLAIN
if(garment.x==1.&&daylight&&lit>0.&&range<14.){
vec3 ray=vec3(dot(sunVector,headRight),dot(sunVector,headUp),dot(sunVector,cross(headRight,headUp)));
float own=faceShade(cloth,ray)*(1.-.8*brim*smoothstep(-.1,.4,ray.y));

float drop=mix(.004,.045,smoothstep(.2,.95,cloth.z/length(cloth.xz)))*max(0.,ray.y)/max(.2,length(ray.xz));

float front=smoothstep(.1,.8,cloth.z/length(cloth.xz)),edge=mix(.034,.003,front);
own*=1.-.9*smoothstep(-.004,.004,drop-abs(1.566-cloth.y))*(1.-smoothstep(1.566-edge*.6,1.566+edge*.4,cloth.y));
lit*=mix(own,1.,smoothstep(9.,14.,range));
}
if(garment.x!=1.&&daylight&&lit>0.&&slope>-.22&&range<17.)lit*=mix(ownShade(sunVector),1.,smoothstep(11.,17.,range));
#endif
vec3 bleed=vec3(.22,.1,.07);
sun=lit*.86*pow(max(vec3(0.),(slope+bleed)/(1.+bleed)),vec3(1.2));
#ifndef PLAIN
if(garment.x==1.&&garment.z>1.5&&daylight&&slope<.1&&range<9.){

float side=dot(sunVector,headRight)*sign(cloth.x);
if(side>-.25)sun+=exposureAt(wPos,sunVector,1.)*smoothstep(-.25,.1,side)*smoothstep(.1,-.3,slope)*
smoothstep(.5,.95,shading.x)*vec3(.62,.15,.07)*(1.-smoothstep(6.,9.,range));
}
#endif

sunHit=sunUsed=lit*max(0.,slope);
sun=mix(sun,vec3(sunHit),rooted);
}else{
lit=exposureAt(wPos,n,1.);
#ifndef PLAIN
if(daylight&&lit>0.&&slope>0.&&range<17.&&garment.x<35.&&garment.x!=2.&&garment.x!=15.&&garment.x!=16.){
lit*=mix(ownShade(sunVector),1.,smoothstep(11.,17.,range));
sunHit=sunUsed=lit*max(0.,slope);
}
#endif
sun=vec3(lit*max(slope,0.));
}
vec3 key=daylight?skyTone*shading.x*(.86+.30*n.y)+vec3(.09,.075,.058)*max(0.,-n.y)+sun*sunTone*(.6+.4*shading.x):
(vec3(.44,.397,.38)+n.y*.18)*shading.x;
#ifndef PLAIN
if(gloss>0.&&daylight){
float spec=max(0.,dot(n,normalize(sunVector+eye/range)));
dye+=gloss*lit*pow(spec,garment.x==17.?90.:22.)*vec3(1.,.93,.8);
}

dye+=shine*(daylight?.2+lit*smoothstep(-.1,.3,slope):.3);
if(range<${S}.){
float rim=1.-max(0.,dot(n,eye/range));
key+=.16*rim*rim*max(.0,n.y+.3)*shading.x;
}
#endif
if(!daylight){


key+=1.5*localLamp(wPos,normalize(n+vec3(0.,.3+.5*max(0.,-n.y),0.)),eye/range,.12)+passingLight(wPos,n);
if(wPos.x>232.&&wPos.x<278.&&wPos.z>722.&&wPos.z<736.){
float z=shopCoords(wPos.xz).y;
float bounce=smoothstep(-3.,.0,z)*(1.-smoothstep(.0,7.,z));
key+=vec3(.69,.46,.263)*bounce*max(.0,.32-.61*n.z+.24*n.y);
}
if(waiting>.5){
key+=vec3(.47,.523,.547)*(.58+.42*n.y)*smoothstep(.24,1.71,cloth.y);
if(flesh)key+=vec3(.164,.209,.248)*max(0.,-n.y)*(1.-rooted);
}

vec2 local=mat2(.9985,.054,-.054,.9985)*(wPos.xz-vec2(140.5,395.5));
float pool=(1.-smoothstep(27.,36.,abs(local.x)))*exp(-.235*abs(local.y-3.));
key+=vec3(.92,.62,.345)*pool*(.56+.42*n.y-.31*n.z);
}
if(wPos.x>99.&&wPos.x<184.&&wPos.z>390.&&wPos.z<405.){
vec2 delta=wPos.xz-vec2(140.5,395.5);
vec2 q=mat2(.99854,.05397,-.05397,.99854)*delta;
float d=34.5-abs(q.x);
float lit=smoothstep(-3.,.5,d)*(1.-smoothstep(2.,3.45,abs(q.y-1.8)))*(1.-smoothstep(16.,21.,d));
key=mix(key,vec3(1.06,.852,.647)*(.76+.26*n.y+.09*cos(d*5.37)),lit);
}
if(flesh){
if(daylight){

key+=vec3(.15,.105,.07)*(.6-.4*n.y)*(1.-rooted);


key*=mix(mix(1.,open,.75)*(1.-.42*brim)*mix(1.04,.86,lit*smoothstep(-.24,.35,slope)),1.,rooted);
}else{
key+=vec3(.162,.143,.126)*(1.-smoothstep(.68,1.33,key.g))*smoothstep(1.51,1.59,cloth.y)*(1.-rooted);
key*=1.-.42*brim*(1.-rooted);
}
}
if(garment.x==41.)key=vec3(1.);
gl_FragColor=vec4(airlight(eye,dye*key*(daylight?1.:.91+.18*n.y)),
coverage);
}`}),r=d(!1),L=d(!0),R=new u({defines:{MOVES:1},uniforms:{...e,chill:o},transparent:!0,depthWrite:!1,..._,side:A,forceSinglePass:!0,vertexShader:`
uniform float chill,breathClock;
flat varying vec2 breath;
attribute vec4 legs;
attribute vec3 origin,axisScale;
attribute vec4 pavement;
varying vec2 offset;
flat varying vec3 foot;
flat varying vec4 knees,ankles,soles;
flat varying vec2 weight;
flat varying vec2 forward;
flat varying float size;
flat varying vec4 load;
flat varying vec2 bulk;
void main(){
foot=origin;
forward=axisScale.yx;
size=length(forward);
vec2 sun=sunThrow()*size;
vec2 side=vec2(axisScale.x,-axisScale.y)*.078;
vec2 hip=sun*(${c}+pavement.z);
knees.xy=hip+side-${x}*(forward*sin(legs.x)+sun*cos(legs.x));
knees.zw=hip-side-${x}*(forward*sin(legs.z)+sun*cos(legs.z));
ankles.xy=knees.xy-${g}*(forward*sin(legs.x+legs.y)+sun*cos(legs.x+legs.y));
ankles.zw=knees.zw-${g}*(forward*sin(legs.z+legs.w)+sun*cos(legs.z+legs.w));
vec2 thighAngle=legs.xz;
vec2 shinAngle=legs.xz+legs.yw;
vec2 elevation=vec2(${c}+pavement.z)-${x}*cos(thighAngle)-${g}*cos(shinAngle);


soles=ankles-vec4(sun*elevation.x,sun*elevation.y);
weight=1.-smoothstep(vec2(.104),vec2(.174),elevation);


vec2 middle=.84*sun,span=vec2(length(middle)+.74,.74),dir=normalize(sun);
mat2 along=mat2(dir,vec2(-dir.y,dir.x));

bulk=vec2(0.);
load=vec4(9.);
breath=vec2(0.);
if(position.y>1.){

float seed=fract(pavement.w)*37.;
float age=2.4*fract(breathClock*.27+seed);
vec3 mouth=origin+vec3(forward.x,0.,forward.y)*(.17+.26*sqrt(age))+vec3(0.,size*(1.58+.07*age),0.);
breath=vec2(.5*smoothstep(.72,1.1,chill)*pow(max(0.,1.-age),1.5)*smoothstep(0.,.15,age)*
(1.-smoothstep(12.,20.,distance(cameraPosition,origin))),seed+floor(breathClock*.27+seed));
if(breath.x<.004||pavement.w>=9.){gl_Position=vec4(2.,2.,2.,1.);return;}
offset=position.xz;
gl_Position=projectionMatrix*(viewMatrix*vec4(mouth,1.)+vec4(position.xz*(.045+.13*age),0.,0.));
return;
}
if(pavement.w>.5&&pavement.w<3.5){
float moving=smoothstep(.02,.2,max(abs(legs.x-legs.z),max(abs(legs.y),abs(legs.w))));
vec3 line=pavement.w<1.5?vec3(.27,mix(-.1,-.72,moving),mix(-.18,-.95,moving)):
pavement.w<2.5?vec3(0.,.5,1.1):vec3(.44,-.08,.36);
bulk=pavement.w<1.5?vec2(.13,.35):pavement.w<2.5?vec2(.27,.65):vec2(.1,.3);
vec2 across=vec2(axisScale.x,-axisScale.y)*line.x;
load=vec4(across+forward*line.y,across+forward*line.z);
vec2 beside=.5*(load.xy+load.zw)-middle;
span=max(span,abs(beside*along)+.5*abs((load.xy-load.zw)*along)+vec2(bulk.y*length(sun),0.)+bulk.x+.12);
}
offset=middle+along*(position.xz*span);
vec3 surface=foot+vec3(offset.x,position.y+dot(offset,pavement.xy),offset.y);
gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying vec2 breath;
varying vec2 offset;
flat varying vec3 foot;
flat varying vec4 knees,ankles,soles;
flat varying vec2 weight;
flat varying vec2 forward;
flat varying float size;
flat varying vec4 load;
flat varying vec2 bulk;
 ${z}
 ${F}
 ${P}
float capsule(vec2 a,vec2 b,float radius,float blur){
vec2 ab=b-a;
float t=clamp(dot(offset-a,ab)/max(.00001,dot(ab,ab)),0.,1.);
return 1.-smoothstep(radius*size-blur,radius*size+blur,length(offset-a-ab*t));
}
void main(){
if(breath.x>0.){
vec2 q=offset*3.+breath.y;
float wisp=.5+.25*sin(q.x+2.*sin(q.y*1.3))+.25*sin(q.y*1.7+1.5*sin(q.x*.9));
float r=dot(offset,offset);
gl_FragColor=vec4(daylight?vec3(.86,.89,.93):vec3(.5,.5,.53),
breath.x*(.45+.9*wisp)*exp(-3.*r)*(1.-smoothstep(.5,1.,r))*lensCoverage(foot));
return;
}


if(!daylight){
float reach=.235*size+.057;
vec2 lo=min(vec2(-.541),min(soles.xy,soles.zw)-reach);
vec2 hi=max(vec2(.541),max(soles.xy,soles.zw)+reach);
if(bulk.x>0.){lo=min(lo,min(load.xy,load.zw)-.6);hi=max(hi,max(load.xy,load.zw)+.6);}
if(any(lessThan(offset,lo))||any(greaterThan(offset,hi))){
gl_FragColor=vec4(0.);
return;
}
}
vec2 d=sunThrow()*size;
float ao=.28*(1.-smoothstep(.0,.54,length(offset)));


float contact=max(weight.x*capsule(soles.xy-.05*forward,soles.xy+.135*forward,.052,.05),
weight.y*capsule(soles.zw-.05*forward,soles.zw+.135*forward,.052,.05));
if(bulk.x>0.)ao=max(ao,.4*capsule(load.xy,load.zw,bulk.x,.12));
float shadow=0.;
if(daylight){
float upper=max(capsule(.85*d,1.39*d,.239,.088),capsule(1.47*d,1.68*d,.128,.083));
float lower=max(capsule(.93*d,knees.xy,.116,.06),capsule(.93*d,knees.zw,.116,.06));
lower=max(lower,max(capsule(knees.xy,ankles.xy,.082,.041),capsule(knees.zw,ankles.zw,.082,.041)));
if(bulk.x>0.)upper=max(upper,capsule(load.xy+bulk.y*d,load.zw+bulk.y*d,bulk.x,.07));
shadow=.45*max(upper,lower)*min(1.,sunLight.r)*sunThrown();

sunCoarse=true;
if(shadow>.004)shadow*=exposureAt(foot+vec3(offset.x,.4,offset.y),vec3(0.,1.,0.),1.);
}
gl_FragColor=vec4(.023,.037,.058,max(ao+.63*contact,shadow)*pedestrianCoverage(foot.xz)*lensCoverage(foot));
}`});return{figure:r,plain:L,ground:R}}export{Ce as crowdPaint,S as plainRange};
