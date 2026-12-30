import{i as O,$ as F,m as T,a0 as c,a1 as G,a2 as S,a3 as A,a4 as L,a5 as I,a6 as w,a7 as _,a8 as E,S as K}from"./index-Caf1x8Hd.js";import{a9 as k0}from"./index-Caf1x8Hd.js";import{l as V,f as W,b as q,e as H,j as J,d as N}from"./kauppatori-B_cxbPGx.js";import{cr as Q,b2 as R,cn as P,af as X,cp as Z,C as o0,M as t0}from"./core-ChOuTcgi.js";import{b as e0}from"./three-Bvh_oYfR.js";import{setGlass as B,facade as D}from"./glazing-B0T3ilEl.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-c521b11f1501c188a66ccb20.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function a0(){const g=[],x=[],p=[.232,.208,.164],y=[.115,.123,.114],f=[.66,.47,.29],u=[.67,.656,.62],i=[.87,.843,.757],l=[1,.872,.679];function t(o,e,s,a,r,n,m,d=0,z=[0,0,0,0]){const[$,j]=S((o+e)/2,(r+n)/2),M=e-o,Y=a-s,C=n-r,U=new t0().set(L*M,0,A*C,$,0,Y,0,(s+a)/2,-A*M,0,L*C,j,0,0,0,1);(d===5?x:g).push({matrix:U,color:m,kind:d,region:z})}const b=[.34,.372,.338],h=[.746,.745,.678];t(.01,40.04,10.72,31.12,.025,.213,b);for(let o=0;o<=c.bays;o++){const e=c.start+o*c.pitch;if(t(e-.097,e+.097,10.72,31.12,.202,.443,p),t(e-.052,e+.052,10.72,31.12,.438,.46,b),o!==c.bays)for(let s=0;s<c.rows;s++){const a=c.sill+s*c.rise;t(e+.114,e+2.665,a,a+2.91,.222,.278,h),t(e+.21,e+2.569,a+.111,a+2.806,.276,.29,y,6),t(e+.108,e+2.67,a-.066,a+.04,.242,.447,b),t(e+.108,e+2.67,a-.095,a-.058,.425,.456,p),t(e+.108,e+2.67,a+2.911,a+2.946,.22,.33,p)}}for(const[o,e]of[[0,w.left],[w.right,40.09]])t(o,e,4.98,10.72,-6.45,-6.32,i);t(w.left,w.right,9.12,10.72,-6.45,-6.32,i),t(25.4,31,5.1,9.42,-12.1,-11.99,f),t(25.4,31,9.15,9.34,-12,-6.34,i),t(25.4,31,5.08,6.35,-12,-6.4,u,4);for(const o of[25.39,30.81]){t(o,o+.12,5.08,9.18,-12,-6.35,i);for(let e=0;e<5;e++)t(o-.04,o+.16,6.1,9.16,-7.2-e,-7.14-e,f)}for(let o=0;o<6;o++)t(25.5,30.81,6.42+o*.38,6.76+o*.38,-11.95,-11.72,i,2,[0,96+o%4*128,1800,124]),t(25.47,30.82,6.36+o*.38,6.42+o*.38,-12,-11.69,f),t(26.02,30.2,9.11,9.16,-6.71-o*.86,-6.63-o*.86,l,1);for(const o of[0,39.96])t(o,o+.13,5,10.73,-6.42,.09,p);t(.01,40.08,5.1,6.35,-6.4,-3.19,u,4),t(.05,16.98,5.02,6.92,-3.18,.09,u),t(16.95,40.03,5.05,6.35,-3.19,.03,u,4),t(0,40.08,9.93,10.04,-6.42,.2,i),t(0,40.08,10.04,10.72,-6.43,.23,p),t(0,40.08,10.64,10.76,.21,.34,[.324,.376,.33]),t(.03,40.05,9.97,10.06,.18,.27,y);for(let o=1;o<30;o++)t(o*1.345,o*1.345+.009,10.06,10.64,.225,.238,y);t(19,37,10.051,10.641,.24,.253,i,3,[0,0,2048,88]);function v(o,e,s,a,r=!1){t(o,e,s,9.91,a-.025,a,i,5);for(const n of[o,e])t(n-.046,n+.046,s-.04,9.97,a-.09,a+.062,p);for(const n of[s+.06,9.84,...r?[8.76]:[]])t(o,e,n-.044,n+.044,a-.06,a+.055,y);if(r){const n=(o+e)/2;t(n-.038,n+.038,s,8.76,a-.077,a+.068,p);for(const m of[n-.142,n+.142]){t(m-.018,m+.018,6.91,7.77,a+.115,a+.148,[.801,.648,.391]);for(const d of[7.03,7.65])t(m-.016,m+.016,d,d+.03,a+.02,a+.14,p)}t(o+.07,e-.07,8.94,9.43,a+.017,a+.033,i,2,[0,850,1024,160])}}t(16.85,17.04,6.1,10,-3.32,.19,p);const k=[];for(const o of I)for(const{left:e,right:s,door:a,stand:r}of _(o))v(e,s,o.base,o.depth,a),r&&k.push(r);for(const o of E)t(o-.31,o+.31,5.12,9.96,-.73,-.125,u),t(o-.32,o+.32,5.11,6.46,-.75,-.1,y),t(o-.32,o+.32,9.74,9.96,-.75,-.1,p);for(let o=0;o<4;o++)for(let e=0;e<24;e++){const s=.86+e*1.66,a=-.67-o*1.56;t(s-.17,s+.17,9.857,9.94,a-.17,a+.17,y),t(s-.115,s+.115,9.848,9.861,a-.115,a+.115,l,1)}for(let o=0;o<22;o++){const e=.25+o*1.8,s=-5.85+o%3*.07;if(!(e+1.79>w.left&&e<w.right)){t(e,e+.045,6.16,9.14,-6.28,s+.04,f);for(let a=0;a<7;a++){const r=6.25+a*.407;t(e,e+1.79,r,r+.044,-6.29,s+.04,f),t(e+.05,e+1.78,r+.045,r+.406,-6.26,s,i,2,[(o*3+a)%4*512,96+128*((o+a)%4),505,124])}t(e,e+1.79,9.13,9.2,-6.3,s+.1,f)}}for(const[o,{x:e,y:s,z:a}]of k.entries()){t(e,e+1.85,s,s+.52,a-.91,a,f);for(let r=0;r<3;r++){const n=s+.52+r*.32,m=a-r*.305;t(e-.035,e+1.89,n,n+.04,m-.33,m+.04,i);for(let d=0;d<6;d++){const z=e+.047+d*.303,$=.165+.035*((d+r+o)%3),j=(o*7+r*3+d*5)%16;t(z,z+$,n+.04,n+.285+$*.3,m-.115,m-.044,i,2,[j*128+2,642,124,188])}}}return{solids:g,glass:x}}const s0=`
 ${F}
attribute float kind;
attribute vec4 crop;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
void main(){
p=(instanceMatrix*vec4(position,1.)).xyz;
if(kind==4.&&p.y>6.){


float depth=shopCoords(p.xz).y;
p.y=6.404-.016*(p.x-251.88)+.089*clamp(-depth/3.15,0.,1.);
}
n=normalize(mat3(instanceMatrix)*normal);
base=instanceColor;
st=(crop.xy+vec2(uv.x,1.-uv.y)*crop.zw)/vec2(2048.,1024.);
k=kind;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,r0=`
 ${F}
uniform bool daylight,ready;
uniform sampler2D grain,ink;
varying vec3 p,n,base;
varying vec2 st;
flat varying float k;
 ${q}
 ${H}
 ${J}
 ${T}
void main(){
vec3 eye=cameraPosition-p;
vec3 v=normalize(eye);
vec2 localShop=shopCoords(p.xz);
float x=localShop.x,z=localShop.y;
float facing=dot(shopAxis,n.xz);
float inside=1.-smoothstep(-.57,.14,z);
float y=p.y;
vec2 coord=vec2(x+z,y+z);
float grit=texture2D(grain,coord*.24).r-.5;
float stain=texture2D(grain,coord*vec2(.153,.011)).r-.5;
vec3 color=base;
float alpha=1.;
if(k>5.5){
vec3 ray=reflect(-v,n);
float row=floor((y-11.)/${c.rise});
float col=floor((x-${c.start})/${c.pitch});
float seed=fract(sin(row*13.+col*43.)*328.18);
float blind=smoothstep(.57,.61,seed)*smoothstep(.0,.045,y-(12.2+row*${c.rise}+seed*1.6)-.16*v.y);
float sky=smoothstep(.12,.58,ray.y);
vec3 env=streetImage(mix(daylight?vec3(.21,.26,.25):vec3(.049,.061,.099),horizonColor(ray),sky),p,n,vec2(.004*seed));
float light=step(.73,fract(seed*7.));
vec3 room=daylight?vec3(.16,.18,.184):mix(vec3(.061,.083,.127),vec3(.94,.677,.375),light);

float localY=y-(${c.sill}+${c.rise}*row);
float slope=max(.02,-v.y);
float ceiling=(3.24-localY)/slope;
float back=4.8/max(.05,dot(shopAxis,v.xz));
float t=min(ceiling,back);
float across=x-t*dot(vec2(shopAxis.y,-shopAxis.x),v.xz);
float inward=t*dot(shopAxis,v.xz);
float cell=fract((across-${c.start})/${c.pitch});
float band=fract(inward/2.4);
float panel=1.-smoothstep(.0,.06,min(min(cell,1.-cell),min(band,1.-band)));
float tube=(1.-smoothstep(.19,.225,abs(cell-.5)))*(1.-smoothstep(.05,.074,abs(band-.5)));
room*=.76+.18*seed;
if(ceiling<back){
room*=.93-.29*panel;
room+=vec3(.62,.54,.42)*tube*(daylight?.17:light);
}else{
room*=.8+.23*step(.38,cell);
}
float slats=1.-smoothstep(.043,.13,fwidth(y));
room=mix(room,vec3(.26,.26,.226)+light*vec3(.44,.26,.144),blind*.81);
room*=1.+blind*slats*.08*cos(y*95.);
room*=.61+.39*smoothstep(.07,.38,min(localY,2.95-localY));

color=mix(room,env,(daylight?.53:.16)+.34*pow(1.-clamp(dot(n,v),0.,1.),4.));
}else if(k>4.5){
vec3 r=reflect(-v,n);
vec3 fallback=mix(daylight?vec3(.17,.24,.22):vec3(.087,.113,.135),horizonColor(r),smoothstep(.0,.45,r.y));
vec3 env=streetImage(fallback,p,n,.002*vec2(sin(x*5.),sin(y*6.)));
float edge=pow(1.-clamp(dot(n,v),0.,1.),4.);
color=env*vec3(.88,.975,1.);
alpha=(daylight?.37:.16)+.54*edge;
if(z< -3. && abs(y-7.34)<.023 && abs(x-${G.center})<${G.width/2-.01}){
alpha=.63;color=vec3(.88,.87,.803);
}
}else{
vec3 pic=texture2D(ink,st).rgb;
float sun=daylight?max(dot(n,sunVector),0.)*exposureAt(p,n,1.):0.;
float skylight=(.78+.22*n.y)*(1.-.44*inside);
vec3 streetLight=daylight?skyTone*skylight+sun*sunTone:vec3(.234,.31,.466)*skylight;


if(!daylight && z> -3.2 && y<12.)
streetLight+=smoothstep(-3.2,.0,z)*localLamp(p,n,v,.08);
vec2 d=mod(vec2(x-.86,z+.67)+vec2(.83,.78),vec2(1.66,1.56))-vec2(.83,.78);
float spots=.46+.54*exp(-dot(d,d)*3.);
vec3 warm=vec3(1.,.819,.568);
vec3 light=streetLight+warm*(.34+.42*spots)*inside*(.85+.15*n.y);
float contact=.57+.43*smoothstep(0.,.26,abs(y-6.15));
if(k==2.&&ready&&facing>.97)color=pic;
if(z< -5.3)light*=.8+.17*sin(x*1.04+y*.68);
if(k==2.&&z< -5.3){
float edge=fract((y-6.295)/.407);
light*=.66+.34*smoothstep(.0,.17,min(edge,1.-edge));
}
if(y<9.91 && y>8.9 && n.y<-.9)light+=warm*.48*exp(-dot(d,d)*6.);
if(base.r==.66)color*=.93+.065*sin(y*245.+.8*sin(x*2.9)+grit*.6);
color*=light*contact*(1.+grit*.092+stain*.069);
if(k==1.)color=vec3(1.,.969,.824);
if(k==3.&&ready&&facing>.97){
float glyph=smoothstep(.22,.83,pic.r);
color=mix(vec3(.166,.176,.157)*light,daylight?vec3(.98,.976,.91):vec3(1.,.942,.799),glyph);
}
if(k==0.&&base.r<.3)color+=.12*pow(1.-abs(dot(v,n)),3.)*vec3(.77,.85,.89);
if(k==4.&&n.y>.95){
vec2 tile=fract(vec2(x,z)/.65);
vec2 joint=min(tile,1.-tile);
color*=.72+.28*smoothstep(.0,.012,min(joint.x,joint.y));
color+=warm*.17*spots;
color*=1.-.52*exp(-2.7*abs(z+.44)-2.4*shopPierDistance(x));
}
}
gl_FragColor=vec4(airlight(eye,color),alpha);
}`;function i0(){const g={value:!1},x={value:null};return typeof document<"u"&&(x.value=K("/kirjatalo.webp",!1,()=>{g.value=!0})),{ink:x,ready:g}}function x0(g,x,{ink:p,ready:y}=i0()){const f=new Q;g.add(f);const{solids:u,glass:i}=a0();for(const l of[u,i]){const t=new R;t.setAttribute("kind",new P(Float32Array.from(l,v=>v.kind),1)),t.setAttribute("crop",new P(new Float32Array(l.flatMap(v=>v.region)),4));const b=new X({vertexShader:s0,fragmentShader:r0,uniforms:{...W,...V,...O,daylight:e0,grain:x??{value:null},ink:p,ready:y},transparent:l===i,depthWrite:l!==i}),h=new Z(t,b,l.length);l.forEach(({matrix:v,color:k},o)=>{h.setMatrixAt(o,v),h.setColorAt(o,new o0(...k))}),h.name=l===i?"Bookstore glass":"Kirjatalo",l===i?h.renderOrder=N.bookshopGlass:h.layers.enable(1),f.add(h)}return B(f,[D(...S(20,.29),A,L,39.2,c.sill,30.52,.62),...I.map(({start:l,pitch:t,bays:b,depth:h,base:v})=>{const k=t*b;return D(...S(l+k/2,h),A,L,k,v,9.91)})]),()=>{var l;B(f,null),f.removeFromParent();for(const t of f.children)t.geometry.dispose(),t.material.dispose(),t.dispose();(l=p.value)==null||l.dispose()}}export{i0 as bookshopPrint,a0 as fittings,x0 as installBookshop,k0 as shopPage};
