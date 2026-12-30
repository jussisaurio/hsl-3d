const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/doorway-BofAhWyw.js","assets/index-C5yoStiM.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-B_cxbPGx.js","assets/three-Bvh_oYfR.js","assets/carriage-materials-DwkqJ94K.js","assets/stream-prefix-T_fmCed_.js","assets/index-CXU-7X4V.css","assets/glazing-Bel8la3g.js","assets/market-front-Dtce5mnA.js"])))=>i.map(i=>d[i]);
import{ci as P,cp as S,af as A,C as _,M as E,B as O,F as M}from"./core-ChOuTcgi.js";import{I as V,b as D,t as R,e as G,f as Y,d as $}from"./kauppatori-B_cxbPGx.js";import{S as B,cQ as J,bu as H,ai as Q,aX as K,cR as N,m as tt,i as et}from"./index-C5yoStiM.js";import{setGlass as j,roomPlanes as ot}from"./glazing-Bel8la3g.js";import{b as at}from"./three-Bvh_oYfR.js";const it=8,zt=0,nt=1,F=2,w=t=>t<0?~t&3:void 0,kt=t=>t<0?~t>>>2:t;function rt(t,e){if(e!=null&&e.stationFront||e!=null&&e.awning)return!0;for(let o=0;o<t.length;o+=it)if(w(t[o])===F)return!0;return!1}const st=[1,2,0,3,4,5,0,2,3,4,0,5,2,3,0,4,5,1];function lt(t){let e,o=1/0,i=1/0,a=0;for(let r=0;r<t.length;r+=8){if(t[r]>=0)continue;const l=w(t[r]),s=t[r+1],c=t[r+3];let n;if(l===nt)n=st[Math.round((1045.781-c)/3.6465)];else{if(l===F||t[r+6]<1.65||t[r+7]<2.3||(s-o)**2+(c-i)**2<6.2**2)continue;n=6+Math.abs(Math.round(s*13+c*7))%3,n===a&&(n=n===8?6:n+1),a=n,o=s,i=c}n&&(e??(e=new Uint8Array(t.length/8)),e[r/8]=n)}return e}let L=0,h;const g={value:null};function ct(t){L++||(h=B("/city/prints.webp",!1,o=>{g.value=o})),t.uniforms.prints=g;function e(){t.removeEventListener("dispose",e),--L||(h.dispose(),h=g.value=null)}t.addEventListener("dispose",e)}const v=32,y=[87,73,78,1];function ft(t){if(!(t.byteLength%v))return new Float32Array(t);const e=new Uint8Array(t);if(e.length%v!==y.length||y.some((a,r)=>e[r]!==a))throw Error("Invalid window tile");const o=new Uint8Array(e.length-y.length);let i=y.length;for(let a=0;a<v;a++){let r=0;for(let l=a;l<o.length;l+=v)o[l]=r+=e[i++]}return new Float32Array(o.buffer)}function pt(t,e){let o=0;for(let i=0;i<t.length;i+=8){const a=i+e,r=t[a],l=t[a+2],s=J(r,l);s.x>=-H.width-.03&&s.x<=.04&&Math.abs(s.z)<.095||(i!==o&&t.copyWithin(o,i,i+8),o+=8)}return t.subarray(0,o)}const b=t=>Math.abs(Math.sin(t)*43758.5453)%1;function dt(t,e,o){return[b(t*7+e*13+o*2),.21+.65*b(Math.round(e/4)*4+Math.floor(t/36)+Math.floor(o/36)),b(o*7+t*3)]}function vt(){const t=[],e=[],o=[];for(const[l,s,c,n]of[[.5,.5,.049,0],[.5,.5,.118,1],[.458,.469,.118,1],[.458,.469,.048,2]])for(const[f,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(f*l,p*s,c),e.push(n);for(let l=0;l<3;l++)for(let s=0;s<4;s++){const c=l*4+s,n=l*4+(s+1)%4;o.push(c,n,n+4,c,n+4,c+4)}const i=t.length/3;for(const[l,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(.458*l,.469*s,.048),e.push(3);o.push(i,i+1,i+2,i,i+2,i+3);const a=t.length/3;for(const[l,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(.69*l,.5*s-.16,.031),e.push(4);o.unshift(a,a+1,a+2,a,a+2,a+3);const r=new O;return r.setAttribute("position",new M(t,3)),r.setAttribute("part",new M(e,1)),r.setIndex(o),r}const C=vt(),W=`
uniform bool daylight;
attribute float part;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${D}
 ${G}
void main(){
vec3 center=instanceMatrix[3].xyz;
normalXZ=instanceMatrix[2].xz;
vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
if(distance(cameraPosition,center)>106.||dot(n,cameraPosition-center)<.3){
gl_Position=vec4(2.,2.,2.,1.);return;
}

vec3 profile=position;
if(instanceColor.y>1.){
if(abs(profile.x)==.458)profile.x=sign(profile.x)*(.5-.033/length(instanceMatrix[0].xz));
if(abs(profile.y)==.469)profile.y=sign(profile.y)*(.5-.048/instanceMatrix[1].y);
if(part==1.)profile.z+=.048;
}
extent=vec2(length(instanceMatrix[0].xz),instanceMatrix[1].y);


if(part==4.)profile.xy=sign(position.xy)*(.5+vec2(.23,position.y<0.?.34:.07)/extent);
vec4 p=instanceMatrix*vec4(profile,1.);
if(part==1.&&position.y<-.49)p.xyz+=n*.084;
eye=cameraPosition-p.xyz;
surface=part;
uvLocal=profile.xy;
variation=vec4(instanceColor.xy,fract(instanceColor.z),floor(instanceColor.z));


if(daylight&&instanceColor.y<1.)
variation.w=-.5-.5*sin(dot(center.xz,normalXZ)*.37);
beam=exposureAt(center+n*.16,n,1.)*max(0.,dot(n,sunVector));
gl_Position=projectionMatrix*viewMatrix*p;
}`,q=`
uniform sampler2D horizon,prints;
uniform vec2 origin;
uniform bool daylight;
varying vec2 uvLocal;
varying vec3 eye;
varying float surface;
flat varying vec2 extent,normalXZ;
flat varying vec4 variation;
flat varying float beam;
 ${D}
 ${tt}
float strip(float x,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(x));}
void main(){
float d=length(eye);
float fade=1.-smoothstep(66.,104.,d);
vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
vec3 tangent=vec3(n.z,0.,-n.x);
vec3 v=normalize(eye);
vec3 ray=vec3(-dot(tangent,v),-v.y,max(.03,dot(v,n)));
vec3 plaster=mix(vec3(.27,.235,.19),vec3(.69,.655,.566),variation.y);
sunHit=sunUsed=beam;
vec3 paint=plaster*(daylight?skyTone+beam*sunTone:vec3(.30,.34,.47));
bool shop=variation.y>1.;
bool signPane=variation.y>2.&&variation.y<3.;
bool door=variation.y>3.&&variation.y<4.;
if(daylight&&!shop){
float finish=smoothstep(.03,.52,-variation.w*.78+variation.y*.22);
vec3 enamel=mix(vec3(.32,.273,.225),vec3(.90,.874,.805),finish);
paint=enamel*(skyTone+beam*sunTone);
}
if(shop)paint=vec3(.21,.236,.253)*(daylight?.93+beam*.65:.62);
if(signPane)paint=daylight?vec3(.69,.66,.54):vec3(.33,.31,.215);
vec3 col=paint;
float opacity=.91;
if(surface>3.5){
vec2 outside=(abs(uvLocal)-.5)*extent;
vec2 offset=uvLocal*extent;
vec2 footprint=fwidth(offset);
if(max(outside.x,outside.y)<0.)discard;
float below=max(0.,(-uvLocal.y-.5)*extent.y);
float reach=min(.14,extent.y*.15);
float side=1.-smoothstep(.0,.11,max(0.,outside.x));
float sill=(1.-smoothstep(.01,reach,below))*side*step(.5,-uvLocal.y);
float recess=1.-smoothstep(.0,.06,length(max(outside,vec2(0.))));
col=vec3(.034,.031,.028);
opacity=.26*recess+.23*sill;
if(daylight&&beam>.0){


vec2 slope=vec2(dot(tangent,sunVector),sunVector.y)/max(.18,dot(n,sunVector));
vec2 halfSize=extent*.5;
vec2 projected=clamp(slope*(shop?.135:.087),vec2(-.18,0.),vec2(.18,.26));
vec2 delta=abs(offset+.5*projected)-halfSize-.5*abs(projected);

vec2 across=normalize(vec2(projected.y,-projected.x));
float bevel=abs(dot(offset,across))-dot(halfSize,abs(across));
float soft=clamp(.65*(footprint.x+footprint.y),.013,.044);
float shade=1.-smoothstep(-soft,soft,max(bevel,max(delta.x,delta.y)));
float lip=min(.28,slope.y*(shop?.22:.17));
float skew=clamp(below*slope.x/max(slope.y,.001),-.16,.16);
float ledge=(1.-smoothstep(lip-soft,lip+soft,below))*step(.5,-uvLocal.y)
*(1.-smoothstep(-soft,soft,abs(offset.x+skew)-halfSize.x));
opacity+=.52*beam*max(shade,ledge)*(1.-opacity);
}
}else if(surface<2.5){
col*=1.-.52*abs(surface-1.);
vec2 edge=(.5-abs(uvLocal))*extent;
float trim=min(edge.x,edge.y);
float width=max(.002,fwidth(trim)*.6);
col*=1.02+.26*strip(trim-.012,.006,width)-.38*strip(trim-.024,.004,width);
if(uvLocal.y<-.469)col*=1.24;
if(!shop&&daylight){


vec2 bead=edge-extent*vec2(.042,.031);
float inset=-min(bead.x,bead.y);
float sharp=1.-smoothstep(.01,.04,width);
float ledge=step(uvLocal.y,-.469);
float joint=strip(inset-.009,.004,width);
float glint=strip(inset-.016,.004,width);
col*=1.+sharp*(.29*glint-.45*joint);
vec3 metal=vec3(.52,.56,.58)*(.85+.46*beam);
metal*=1.+sharp*(.41*strip(edge.y-.009,.007,width)-.53*strip(edge.y-.019,.004,width));
col=mix(col,metal,ledge*.88);
}
}else{

vec2 local=uvLocal*extent;
vec2 box=vec2(max(1.7,extent.x*.8),max(1.61,extent.y*.69));
vec2 t=(box-sign(ray.xy)*local)/max(abs(ray.xy),vec2(.0001));
float back=(3.6+variation.z*1.65)/ray.z;
float hit=min(back,min(t.x,t.y));
vec3 q=vec3(local,0.)+ray*hit;
float ceiling=step(t.y,min(back,t.x))*step(0.,q.y);
float lit=smoothstep(.56,.735,variation.x);
vec3 light=mix(vec3(1.,.616,.305),vec3(.98,.877,.691),smoothstep(.38,.93,variation.z));
float wall=.66+.16*step(back,min(t.x,t.y))+.21*ceiling;
float corner=min(box.x-abs(q.x),box.y-abs(q.y));
if(hit==t.y)corner=min(box.x-abs(q.x),back*ray.z-q.z);
if(hit==t.x)corner=min(box.y-abs(q.y),back*ray.z-q.z);
wall*=.64+.36*smoothstep(0.,.42,corner);
float fixture=ceiling*strip(q.x,.56,.05)*strip(q.z-2.27,.14,.045);
vec3 room=daylight?vec3(.125,.129,.135)*wall:mix(vec3(.093,.116,.176),light*(.315+.56*variation.y),lit)*wall+fixture*lit*light*.49;


vec2 behind=(local+.18*ray.xy/ray.z)/extent;
float folds=.79+.21*sin(behind.x*61.+variation.z*18.);
float curtain=smoothstep(.25+.15*variation.z,.34+.14*variation.z,abs(behind.x));
room=mix(room,(daylight?vec3(.23,.223,.201):mix(vec3(.127,.14,.181),light*.82,lit))*folds,curtain);


float closed=smoothstep(.68,.75,variation.z);
float edge=.19-.34*variation.y;
float blind=closed*smoothstep(edge-.008,edge+.008,behind.y);
float line=behind.y*extent.y/.052;
float slat=.83+.16*cos(line*6.283)*(1.-smoothstep(.15,.55,fwidth(line)));
vec3 fabric=daylight?vec3(.387,.399,.387):mix(vec3(.146,.159,.178),light*.74,lit);
room=mix(room,fabric*slat,blind);
if(shop){


vec2 p=vec2(dot(tangent,cameraPosition-eye),local.y);
vec2 display=p+1.24*ray.xy/ray.z;
vec2 cell=display*vec2(4.,2.65);
vec2 fw=fwidth(cell);
float detail=1.-smoothstep(.24,.75,max(fw.x,fw.y));
float seed=fract(sin(dot(floor(cell),vec2(7.43,45.66)))*4136.);
float goods=step(.12,fract(cell.x))*step(fract(cell.y),.52+.39*seed);
float shelf=strip(fract(cell.y+.5)-.5,.052,max(.003,fw.y*.6));
vec3 item=mix(vec3(.57,.24,.14),vec3(.24,.46,.39),seed);
item=mix(item,vec3(.82,.71,.44),step(.74,seed));
vec3 rack=mix(vec3(.11,.12,.12),item,goods*.7);
rack=mix(rack,vec3(.49,.43,.33),shelf);
float bay=1.-smoothstep(.88,.96,abs(fract(display.x*.174)*2.-1.));
float stock=bay*(1.-smoothstep(.08,.14,display.y))*smoothstep(-1.22,-1.13,display.y);
vec2 lightPos=p+3.1*ray.xy/ray.z;
float rail=strip(lightPos.y-.92,.043,max(.004,fwidth(lightPos.y)*.5));
float spot=1.-smoothstep(.38,.43,abs(fract(lightPos.x*.28)-.5));
room=mix(vec3(.082,.098,.107),mix(vec3(.26,.22,.18),rack,detail),stock);
room*=daylight?.56:1.28;
float table=strip(display.y+.34,.047,max(.004,fwidth(display.y)*.5));
float post=strip(fract(display.x*.55)-.5,.025,max(.002,fwidth(display.x)*.33));
float counter=max(table,post*step(display.y,-.34));
if(variation.y>3.){
room=vec3(.124,.15,.156)+vec3(.11,.076,.044)*smoothstep(.85,1.,abs(sin(lightPos.x*.82)));
if(!door)room+=vec3(.39,.27,.15)*counter;
}
room+=mix(vec3(1.,.73,.42),vec3(.89,.94,1.),variation.x)*spot*rail*(daylight?.48:.98);
}


bool printed=variation.w>.5&&textureSize(prints,0).x>1;
if(printed){
vec2 size=signPane?extent:vec2(1.08,.90);
vec2 at=(local+ray.xy/ray.z*(signPane?.026:.19))/size;
vec2 fw=max(vec2(.001),fwidth(at));
float edge=max(abs(at.x),abs(at.y));
float aa=max(fw.x,fw.y)*.55;
float tile=variation.w-1.;
vec2 cell=vec2(mod(tile,4.),floor(tile*.25));
vec2 uv=(cell+.5+clamp(at,vec2(-.485),vec2(.485))*vec2(1.,-1.))*vec2(.25,.5);
vec3 ink=textureLod(prints,uv,clamp(log2(max(fw.x*384.,fw.y*320.)),0.,3.)).rgb;
ink*=daylight?.84+.16*beam:signPane?.82:.61;
if(signPane)room=ink*(.76+.24*smoothstep(0.,.065,.49-edge));
else{
float wire=strip(abs(at.x)-.38,.003,fw.x)*step(.5,at.y);
room*=1.-.7*wire;
vec3 paper=mix(ink,vec3(.76,.72,.64),smoothstep(.465-aa,.465+aa,edge));
room=mix(room,paper,1.-smoothstep(.5-aa,.5+aa,edge));
}
}
vec3 reflected=reflect(-v,n);
vec3 pos=cameraPosition-eye;
vec3 opposite=pos+reflected*(32./max(.3,ray.z));
float skyline=textureLod(horizon,(opposite.xz-origin)/${R}.,0.).r*255.;
float sky=smoothstep(-3.,4.,opposite.y-skyline);
vec2 uv=vec2(dot(tangent,opposite),opposite.y)/vec2(23.,20.);

vec2 bays=abs(fract(uv*vec2(7.,6.))-.5),soft=.5*fwidth(uv)*vec2(7.,6.)+.02;
vec2 dark=1.-smoothstep(vec2(.21,.27)-soft,vec2(.21,.27)+soft,bays);
vec3 buildings=mix(vec3(.62,.56,.47),vec3(.16,.20,.24),dark.x*dark.y);
vec3 reflection=mix(buildings*(daylight?.69:.18),horizonColor(reflected),sky);
reflection=streetImage(reflection,pos,n,.013*(variation.xz-.5));
float fresnel=pow(1.-ray.z,4.);
col=mix(room,reflection,(daylight?.36:.105)+.47*fresnel);



vec2 aa=max(vec2(.002),.61*fwidth(local));
float relief=1.-smoothstep(27.,58.,d);
vec2 shift=ray.xy/ray.z*(shop?.062:.046)*relief;
vec2 front=local-shift;
vec2 mid=local-.5*shift;
vec2 radius=.5*abs(shift);
float barY=extent.y*(shop?.31:.20);
float rail=shop?.019:.025;
float face=strip(front.y-barY,rail,aa.y);
float body=strip(mid.y-barY,rail+radius.y,aa.y);
float seal=strip(local.y-barY,rail+.011,aa.y);
if(!shop&&extent.x>1.){
float pitch=extent.x*.24;
float center=extent.x>1.82?clamp(floor(mid.x/pitch+.5),-1.,1.)*pitch:0.;

if(extent.x>1.82&&extent.x<2.36)center=(mid.x<0.?-1.:1.)*extent.x*.157;
float width=abs(center)>.0?.021:.026;
face=max(face,strip(front.x-center,width,aa.x));
body=max(body,strip(mid.x-center,width+radius.x,aa.x));
seal=max(seal,strip(local.x-center,width+.012,aa.x));
}
vec2 surround=(.5-abs(uvLocal))*extent-(shop?vec2(.033,.048):vec2(.042,.031)*extent);
col*=.60+.40*smoothstep(0.,.068,min(surround.x,surround.y));
col*=1.-.56*seal;
col=mix(col,paint*.42,body);
col=mix(col,paint*(.93+.26*strip(front.y-barY-rail+.004,.004,aa.y)*relief),face);
if(door){
float mark=strip(local.y+.03,.038,max(.003,.61*fwidth(local.y)));
col=mix(col,vec3(.85,.89,.87),.63*mark);
}
if(signPane)col=printed?mix(room,reflection,.135+.48*fresnel)
:reflection*(daylight?.74:.2)+vec3(.17,.18,.16);


opacity=signPane?(printed?.987:.19):shop?(daylight?.87:.93):.973;
if(!signPane)opacity=mix(opacity,.98,max(face,body));
}
gl_FragColor=vec4(airlight(eye,col),opacity*fade);
}`;let m;function yt(){return m||(m=new S(C,new A({vertexShader:W,fragmentShader:q,transparent:!0,depthWrite:!1}),1),m.setColorAt(0,new _)),m}function T(t,e,o){const i=new A({uniforms:{daylight:at,...Y,...et,prints:{value:null},horizon:e.horizon,origin:e.origin},transparent:!0,depthWrite:!1,vertexShader:W,fragmentShader:q}),a=new S(C,i,t.length/8);return a.name="Recessed windows",a.renderOrder=$.windows,a.userData.layout=lt(t),X(a,t,o),a}function X(t,e,o){var c;let i=0,a=!1;const r=o?new Float32Array(e.length):e,l=new E,s=new _;for(let n=0;n<e.length;n+=8){const[,f,p,d,x,u,z,U]=e.subarray(n,n+8);if(!(o&&(f-o.x)**2+(d-o.z)**2>21025)){if(o&&r.set(e.subarray(n,n+8),i*8),l.set(u*z,0,x,f,0,U,0,p,-x*z,0,u,d,0,0,0,1),t.setMatrixAt(i,l),s.fromArray(dt(f,p,d)),e[n]<0){const Z=w(e[n]);s.g+=1+Z;const k=(c=t.userData.layout)==null?void 0:c[n/8];k&&(a=!0,s.b=k+Math.min(.99999,s.b)),s.r=Math.abs(Math.sin(Math.round((x*f+u*d)*2)*7.31))}t.setColorAt(i++,s)}}a&&!t.userData.prints&&(ct(t.material),t.userData.prints=!0),t.count=i,t.visible=i>0,t.boundingSphere=null;for(const n of[t.instanceMatrix,t.instanceColor])!n||!i||(n.clearUpdateRanges(),n.addUpdateRange(0,i*n.itemSize),n.needsUpdate=!0);j(t,ot(r.subarray(0,i*8))),o&&(t.userData.center={x:o.x,z:o.z})}function I(t){const e=t.userData.windowJob;e&&(e.controller.abort(),e.doors&&(e.doors.removeFromParent(),e.doors.dispose(),e.doors.geometry.dispose(),e.doors.material.dispose()),e.front&&(e.front.removeFromParent(),e.front.geometry.dispose(),e.front.material.dispose()),e.panes&&(j(e.panes,null),e.panes.removeFromParent(),e.panes.material.dispose(),e.panes.dispose()),delete t.userData.windowJob)}function mt(t,e){let o=0;for(let i=0;i<t.length;i+=8)e(t[i+1],t[i+3])&&(i!==o&&t.copyWithin(o,i,i+8),o+=8);return t.subarray(0,o)}function xt(t,e,o){var s;if(e>131){I(t);return}const i=t.userData.windowJob;if(i){const c=(s=i.panes)==null?void 0:s.userData.center;o&&c&&(o.x-c.x)**2+(o.z-c.z)**2>900&&X(i.panes,i.data,o);return}if(e>98)return;const a=t.userData.windowJob={controller:new AbortController},r=a.controller.signal,l=(Array.isArray(t.material)?t.material[0]:t.material).uniforms;V("/city/openings/"+t.name+".bin",{signal:AbortSignal.any([r,AbortSignal.timeout(12e3)])}).then(c=>{if(!c.ok)throw Error(c.status);return c.arrayBuffer()}).then(async c=>{if(!c.byteLength||r.aborted||(await Q(),r.aborted))return;a.data=ft(c);const n=K(t.name);if(t.name===N.page&&(a.data=pt(a.data,1)),t.userData.keep&&(a.data=mt(a.data,t.userData.keep)),a.panes=T(a.data,l,o),t.add(a.panes),l.grain&&rt(a.data,n)&&P(async()=>{const{doorwayDetails:f}=await import("./doorway-BofAhWyw.js");return{doorwayDetails:f}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11])).then(({doorwayDetails:f})=>{r.aborted||(a.doors=f(t.name,a.data,l.grain),a.doors&&t.add(a.doors))}).catch(f=>{r.aborted||console.warn("Door details unavailable",f)}),n!=null&&n.market){const{marketFront:f}=await P(async()=>{const{marketFront:p}=await import("./market-front-Dtce5mnA.js");return{marketFront:p}},__vite__mapDeps([12,2,6,7,4]));if(r.aborted)return;a.front=f(),t.add(a.front)}}).catch(c=>{r.aborted||console.warn("Window details unavailable",c)})}const Pt=Object.freeze(Object.defineProperty({__proto__:null,disposeWindows:I,updateWindows:xt,windowTemplate:yt,windows:T},Symbol.toStringTag,{value:"Module"}));export{F as a,w as b,kt as c,zt as d,it as o,Pt as r};
