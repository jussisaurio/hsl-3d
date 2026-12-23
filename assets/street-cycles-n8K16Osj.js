import{cA as Q,cn as ie,cq as re,a_ as xe,g as Z,cs as ue,ab as ve,M as H,ck as ge,a8 as ke,cj as J,C as ye,ci as be,D as Me,cm as ze}from"./core-bq6CZGIr.js";import{s as we,e as $e,b as je,l as qe,c as Ae,a as Fe}from"./kauppatori-BPkODcjc.js";import{$ as ce,a0 as fe,b6 as _,b7 as K,h as O,ad as Ce,b4 as Ie,aA as Se,ae as ee,a1 as Pe,a4 as Le}from"./index-CrCA3CKG.js";import{a as Ge}from"./road-footings-B7-1hThJ.js";import{a as Oe,c as Ue,s as R}from"./parking-BcMYv4Ks.js";import{m as De}from"./BufferGeometryUtils-DAjQ8SGl.js";import{r as Xe,q as Ze,a as _e,u as Be}from"./fleet-buffers-Dt0rG1h8.js";import{d as Ve,n as Ye}from"./three-CqD0TaGV.js";import"/hsl-3d/assets/data-c9e66b14965a84e475b0c229.js";import"./street-strips-xeaxPStP.js";import"./surface-B-QZI3vF.js";import"./carriage-materials-Dy88TFHr.js";const Ne=105,Qe=.3,Re=.13,Te=9.81,I=Object.freeze({crank:.17,development:5.2,wheel:.355,braking:2.8,pickUp:1.1});function We(n){const s=n.length/2,o=new Float32Array(s*3);let a=0,r=0,c=0,x=1/0,i=1/0,d=-1/0,g=-1/0;for(let u=0;u<s;u++){const e=n[u*2]/10,l=n[u*2+1]/10;a+=e,r+=l,u&&(c+=Math.hypot(e,l)),o.set([a,r,c],u*3),x=Math.min(x,a),d=Math.max(d,a),i=Math.min(i,r),g=Math.max(g,r)}return{points:o,length:c,minX:x,minZ:i,maxX:d,maxZ:g,riders:[],near:!1}}function B({points:n,length:s},o,a){o=Math.max(0,Math.min(s,o));let r=0,c=n.length/3-1;for(;c-r>1;){const i=r+c>>1;n[i*3+2]>o?c=i:r=i}r*=3,c*=3;const x=(o-n[r+2])/(n[c+2]-n[r+2]||1);return a.x=n[r]+(n[c]-n[r])*x,a.z=n[r+1]+(n[c+1]-n[r+1])*x,a}const P={},V={},L={};function te(n,s,o){B(n,s-1.6,P),B(n,s,V),B(n,s+1.6,L);const a=L.x-P.x,r=L.z-P.z,c=1/(Math.hypot(a,r)||1);return o.dx=a*c,o.dz=r*c,o.x=(P.x+2*V.x+L.x)/4,o.z=(P.z+2*V.z+L.z)/4,o}function Ee(n){return n.map(s=>{const o=We(s),a=ce(fe(s));a();const r=Math.max(1,Math.round(o.length/Ne));for(let c=0;c<r;c++)o.riders.push({path:o,start:(c+a()*.8)/r*o.length,pace:4.1+2.3*a(),hardy:a()<Qe,scooter:a()<Re,look:a(),t:0,speed:0,phase:a(),spin:0,effort:1,shift:0,lean:0,steer:0,alpha:0,stuck:0,live:!1,x:0,z:0,dx:0,dz:1,px:0,pz:0,vx:0,vz:0,raise:0});return o})}function He(n,s,o,a,r){const c=s/Math.max(2.2,n.speed),x=n.px+n.dx*s-o.x-o.dx*o.speed*c,i=n.pz+n.dz*s-o.z-o.dz*o.speed*c;return Math.abs(x*o.dx+i*o.dz)<a&&Math.abs(x*o.dz-i*o.dx)<r}function ne(n,s,o,a){const r=s.x-n.px,c=s.z-n.pz,x=o+24;if(!(Math.abs(r)>x||Math.abs(c)>x)){for(let i=1;i<9;i+=1.3)if(He(n,i,s,o,a)){n.desired=Math.min(n.desired,Math.sqrt(2*2.2*Math.max(0,i-1.6)));return}}}const Y={},C={};function Je(n){const s=[],o=[];let a=1/0,r=0,c=0;function x(i,d,g){a=i,r=d,c=g,s.length=0;const u=g+40;for(const e of n)if(e.minX<i+u&&e.maxX>i-u&&e.minZ<d+u&&e.maxZ>d-u)s.push(e);else for(const f of e.riders)f.live=!1}return function({x:d,z:g,radius:u,dt:e,now:l,cars:f,vehicles:h,people:v,snow:m}){o.length=0,(!((d-a)**2+(g-r)**2<30**2)||u!==c)&&x(d,g,u),e=Math.max(0,Math.min(.1,e));for(const y of s)for(const t of y.riders){if(m&&(!t.hardy||t.scooter)){t.live=!1;continue}t.live||(t.live=!0,t.speed=t.pace,t.t=(t.start+t.pace*l)%y.length,t.shift=0),t.t+=t.speed*e,t.t>=y.length&&(t.t%=y.length),te(y,t.t,t);const M=t.x-d,w=t.z-g;if(t.px=t.x-t.dz*t.shift,t.pz=t.z+t.dx*t.shift,t.vx=t.dx*t.speed,t.vz=t.dz*t.speed,M*M+w*w>u*u)continue;te(y,t.t+5,Y);const A=t.dz*Y.dx-t.dx*Y.dz,S=A/5;t.desired=t.pace*(m?.72:1)*Math.max(.4,1-1.1*Math.abs(A));for(const z of y.riders){const $=z.t-t.t;z!==t&&z.live&&$>0&&$<7&&(t.desired=Math.min(t.desired,Math.max(0,z.speed+($-3)*.6)))}if(f)for(const z of f)z.alpha>.3&&ne(t,z,z.half+.6,1.6);if(h)for(const z of h){if(!Xe.includes(z.mode))continue;const $=z.angle*Math.PI/180;C.x=z.x,C.z=z.z,C.dx=Math.sin($),C.dz=-Math.cos($),C.speed=z.speed||0,ne(t,C,Ze[z.mode].length/2+.9,2.1)}let T=0;if(v)for(const z of v){const $=z.px-t.x,U=z.pz-t.z;if(Math.abs($)>9||Math.abs(U)>9||z.raise>.6)continue;const D=$*t.dx+U*t.dz,X=U*t.dx-$*t.dz;if(D<-.6||D>9||Math.abs(X)>1.3)continue;T=X>0?-.85:.85,Math.abs(X-t.shift)<.7?t.desired=Math.min(t.desired,Math.max(0,(D-1.1)*.8)):t.desired=Math.min(t.desired,3.2)}t.shift+=Math.max(-.7*e,Math.min(.7*e,T-t.shift));const W=Math.max(-I.braking*e,Math.min(I.pickUp*e,t.desired-t.speed));t.speed=Math.max(0,t.speed+W);const me=t.speed>.4&&W>-.4*e?1:0;t.effort+=(me-t.effort)*(1-Math.exp(-e*6)),t.phase=(t.phase+t.speed*e*t.effort/I.development)%1,t.spin=(t.spin+t.speed*e/I.wheel)%(2*Math.PI);const E=1-Math.exp(-e*5);t.lean+=(Math.max(-.32,Math.min(.32,Math.atan(S*t.speed*t.speed/Te)))-t.lean)*E,t.steer+=(Math.max(-.5,Math.min(.5,S*1.06))-t.steer)*E,t.stuck=t.speed<.3?t.stuck+e:Math.max(0,t.stuck-4*e),t.stuck>9&&(t.t=(t.t+18)%y.length,t.stuck=0),t.alpha=Math.min(1,(9-t.stuck)/1.5,t.t/6,(y.length-t.t)/6,(u-Math.sqrt(M*M+w*w))/20),t.alpha>.02&&o.push(t)}return o}}const b=Object.freeze({frame:0,rubber:1,steel:2,stand:3,headlamp:4,tail:5,jacket:6,trousers:7,skin:8,shoe:9,helmet:10,pack:11}),F=Object.freeze({fixed:0,rear:1,front:2,crank:3,pedal:4,thigh:5,shin:6}),p=b,k=F,q=Object.freeze({wheel:.335,axle:.53,hub:.355,crank:[.3,-.06],hip:[1.02,-.2],step:.105,steering:.33});function le(n,s){const o=[];function a(i,d,g=k.fixed,u=0){i.deleteAttribute("uv"),i=i.index?i.toNonIndexed():i;const e=i.attributes.position.count,l=new Float32Array(e*3);for(let f=0;f<e;f++)l.set([d,g,typeof u=="function"?u(i.attributes.position.getZ(f),i.attributes.position.getY(f)):u],f*3);i.setAttribute("part",new ve(l,3)),o.push(i)}function r(i,d,g,u,e,l,f,h=n,v=!0){const m=new Z(...u),y=new Z(...e),t=y.clone().sub(m),M=new ie(g,d,t.length(),h,1,v);M.applyQuaternion(new ue().setFromUnitVectors(new Z(0,1,0),t.normalize())),a(M.translate(...m.add(y).multiplyScalar(.5)),i,l,f)}return{add:a,limb:r,ball:(i,[d,g,u],[e,l,f],h,v,m=0)=>a(new re(1,s,Math.max(3,Math.round(s*.6))).scale(e,l,f).rotateX(m).translate(d,g,u),i,h,v),box:(i,[d,g,u],[e,l,f],h,v,m=0)=>a(new xe(e,l,f).rotateX(m).translate(d,g,u),i,h,v),done:()=>De(o)}}function he({add:n,limb:s},{near:o,radius:a,axle:r,tyre:c,spokes:x}){for(const i of[-r,r]){const d=i<0?k.rear:k.front,g=a+c;n(new Q(a,c,o?5:3,o?22:10).rotateY(Math.PI/2).translate(0,g,i),p.rubber,d,i>0?1:0),o&&n(new Q(a-c*1.3,c*.4,3,18).rotateY(Math.PI/2).translate(0,g,i),p.steel,d,i>0?1:0);for(let u=0;u<x;u++){const e=u*Math.PI/x+.2,l=Math.cos(e)*(a-c),f=Math.sin(e)*(a-c);s(p.steel,.0035,.0035,[.02,g-l,i-f],[-.02,g+l,i+f],d,i>0?1:0,3)}}}function de({limb:n,ball:s,box:o},{near:a,hip:r,chest:c,grip:x,elbow:i,seated:d}){const[g,u]=r,[e,l]=c,f=a?9:5,h=Math.atan2(l-u,e-g);n(p.jacket,.155,.185,[0,g-.03,u],[0,e-.05,l-.02],k.fixed,0,f),s(p.jacket,[0,e-.05,l-.015],[.195,.1,.125]),a&&s(p.trousers,[0,g,u],[.165,.12,.15]),n(p.skin,.055,.05,[0,e,l],[0,e+.1,l+.03],k.fixed,0,a?6:3),s(p.skin,[0,e+.165,l+.045],[.079,.112,.097]),s(p.helmet,[0,e+.212,l+.03],[.096,.088,.124],k.fixed,0,.12),a&&s(p.pack,[0,(e+g)/2+.08,(l+u)/2-.2],[.14,.21,.09],k.fixed,0,h);for(const v of[-1,1]){const m=[v*.19,e-.055,l],y=[v*x[0],x[1],x[2]],t=[v*i[0],i[1],i[2]];if(n(p.jacket,.058,.048,m,t,k.fixed,0,a?7:3),n(p.jacket,.049,.036,t,y,k.fixed,w=>Math.abs(w-y[2])<Math.abs(w-t[2])?1:0,a?7:3),a&&s(p.jacket,t,[.05,.05,.05]),s(p.shoe,[y[0],y[1]+.005,y[2]+.01],[.038,.032,.05],k.fixed,1),!d)continue;const M=v*q.step;n(p.trousers,.082,.062,[M,0,0],[M,1,0],k.thigh,0,a?8:4),n(p.trousers,.06,.043,[M,0,0],[M,1,0],k.shin,0,a?8:4),a&&s(p.trousers,[M,1,0],[.063,.075,.065],k.thigh,1),o(p.shoe,[M,.055,.045],[.088,.085,.27],k.pedal)}}function ae(n=!0){const s=le(n?5:3,n?10:5),{add:o,limb:a,box:r}=s,{wheel:c,axle:x,hub:i,crank:d,hip:g,step:u}=q,e=n?1:1.5;he(s,{near:n,radius:c,axle:x,tyre:n?.021:.028,spokes:n?4:0});const l=[0,...d],f=[0,.86,-.2],h=[0,.83,q.steering];if(a(p.frame,.018*e,.018*e,l,f),a(p.frame,.02*e,.02*e,l,h),a(p.frame,.014*e,.014*e,h,[0,i,x],k.fixed,1),a(p.steel,.012*e,.012*e,h,[0,1.03,.27],k.fixed,1),a(p.steel,.014*e,.014*e,[-.24,1.045,.22],[.24,1.045,.22],k.fixed,1),a(p.frame,.01*e,.01*e,[0,i,-x],l),r(p.headlamp,[0,.9,.385],[.06,.06,.05],k.fixed,1),r(p.tail,[0,.69,-x-.2],[.07,.045,.03]),n){for(const m of[-x,x])o(new Q(c+.045,.02,3,8,2.3).rotateY(Math.PI/2).translate(0,c+.02,m),p.frame,k.fixed,m>0?1:0);a(p.frame,.016,.016,[0,.62,-.14],h),a(p.frame,.01,.01,[0,i,-x],[0,.7,-.165]),a(p.steel,.012,.012,f,[0,.95,-.225]);for(const m of[-1,1])a(p.rubber,.016,.016,[m*.24,1.045,.22],[m*.28,1.04,.1],k.fixed,1),a(p.steel,.007,.007,[m*.07,i,-x],[m*.06,.73,-x-.02]),a(p.steel,.011,.011,[m*.055,d[0],d[1]],[m*.055,d[0]+m*I.crank,d[1]],k.crank),r(p.rubber,[m*u,-.002,0],[.09,.02,.075],k.pedal);r(p.steel,[0,.74,-x-.02],[.13,.015,.34]),o(new ie(.085,.085,.012,10).rotateZ(Math.PI/2).translate(.035,...d),p.steel);const v=-.17;for(const m of[-.3,.42])a(p.stand,.024,.024,[v,0,m],[v,.68,m]),r(p.stand,[v,.006,m],[.14,.012,.14]),a(p.stand,.024,.024,[v,.68,m],[v,.76,m<0?m+.08:m-.08])}else a(p.stand,.03,.03,[-.17,.02,.3],[-.17,.76,.3]);return a(p.stand,.024*e,.024*e,[-.17,.76,-.22],[-.17,.76,.34]),o(new re(.5,n?7:4,n?4:2).scale(.17,.08,.27).translate(0,.965,-.23),p.rubber),de(s,{near:n,hip:g,chest:[1.5,-.01],grip:[.275,1.06,.13],elbow:[.285,1.2,-.13],seated:!0}),s.done()}function Ke(){const n=le(6,8),{limb:s,box:o}=n,a=.44;he(n,{near:!0,radius:.105,axle:.44,tyre:.024,spokes:0}),s(p.steel,.045,.045,[-.02,.129,-a],[.02,.129,-a],k.fixed,0,7,!1),s(p.steel,.045,.045,[-.02,.129,a],[.02,.129,a],k.fixed,1,7,!1),o(p.frame,[0,.15,-.04],[.16,.05,.56]),o(p.rubber,[0,.178,-.04],[.145,.008,.5]),o(p.frame,[0,.25,-a-.02],[.09,.02,.26],k.fixed,0,.35),s(p.frame,.026,.03,[0,.16,.2],[0,.27,.36]),s(p.frame,.03,.024,[0,.2,.4],[0,1.08,.27],k.fixed,1),s(p.steel,.012,.012,[-.25,1.1,.26],[.25,1.1,.26],k.fixed,1);for(const r of[-1,1])s(p.rubber,.018,.018,[r*.15,1.1,.26],[r*.26,1.1,.255],k.fixed,1);o(p.headlamp,[0,.99,.315],[.05,.05,.03],k.fixed,1),o(p.tail,[0,.25,-a-.15],[.06,.03,.02]),s(p.stand,.01,.01,[.04,.13,-.12],[.16,.01,-.16]),de(n,{near:!0,hip:[1.05,-.1],chest:[1.6,-.03],grip:[.215,1.11,.25],elbow:[.29,1.27,.02]});for(const[r,c]of[[-1,-.16],[1,.08]]){const x=[r*.085,.63,c*.5+.02];s(p.trousers,.082,.06,[r*.08,1.05,-.1],x,k.fixed,0,8),s(p.trousers,.06,.044,x,[r*.045,.24,c],k.fixed,0,8),o(p.shoe,[r*.045,.225,c+.05],[.088,.085,.27])}return n.done()}const se=n=>`vec2(${n.map(s=>s.toFixed(3))})`,et=`
vec2 pedalAt(float side,float turn){
float a=6.2831853*(turn+(side>0.?0.:.5));
return ${se(q.crank)}+${I.crank.toFixed(3)}*vec2(cos(a),sin(a));
}
vec2 kneeOf(vec2 hip,vec2 ankle){
vec2 d=ankle-hip;
float far=min(length(d),${(_+K-.004).toFixed(4)});
float a=(${(_**2-K**2).toFixed(5)}+far*far)/(2.*far);
vec2 u=d/length(d);

return hip+u*a+vec2(u.y,-u.x)*sqrt(max(0.,${(_**2).toFixed(5)}-a*a));
}
void limbPose(inout vec3 p,inout vec3 n,float bone,float turn,float weight){
float side=p.x;
vec2 pedal=pedalAt(side,turn),hip=${se(q.hip)};
vec2 ankle=pedal+vec2(.115,-.045);
if(bone==${k.pedal}.){p.yz+=pedal;return;}
vec2 knee=kneeOf(hip,ankle);
vec2 from=bone==${k.thigh}.?hip:knee,to=bone==${k.thigh}.?knee:ankle;
vec2 along=normalize(to-from);

float t=weight>.5?1.:p.y;
float over=weight>.5?p.y-1.:0.;
p.yz=mix(from,to,t)+along*over+vec2(along.y,-along.x)*p.z*-1.;
n.yz=along*n.y+vec2(along.y,-along.x)*n.z*-1.;
}`,G=[[.05,.055,.06],[.13,.19,.27],[.34,.07,.06],[.72,.73,.72],[.1,.26,.2],[.42,.34,.17],[.3,.31,.33]],oe=[[.06,.42,.4],[.86,.36,.09]],j=Object.freeze({near:26,far:210,scooters:120}),tt=new ke({side:Me,uniforms:{daylight:Ve,...Ae,...qe,...Se},vertexShader:`
attribute vec3 part;   // finish, bone, share of the steering
attribute vec4 ride;   // turn of the pedals, turn of the wheels, lean, steering
attribute vec4 state;  // 0 parked or 1 ridden, opacity, looks, 1 for a scooter
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${et}
vec3 pick(float t,vec3 a,vec3 b,vec3 c,vec3 d){return t<.25?a:t<.5?b:t<.75?c:d;}
void main(){
float finish=part.x,bone=part.y;
bool ridden=state.x>.5;
vec3 p=position,n=normal;
float a=fract(state.z*37.7),c=fract(state.z*91.3),e=fract(state.z*211.9);

bool gone=ridden?finish==${b.stand}.:finish>=${b.jacket}.||instanceColor.r<0.&&finish!=${b.stand}.;
if(finish==${b.pack}.&&a>.55)gone=true;
if(bone==${F.rear}.||bone==${F.front}.){
float hub=bone==${F.rear}.?-1.:1.;
vec2 axle=state.w>.5?vec2(.129,.44*hub):vec2(${q.hub},${q.axle}*hub);
float s=sin(ride.y),k=cos(ride.y);
vec2 q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
n.yz=vec2(k*n.y-s*n.z,k*n.z+s*n.y);
}
if(bone==${F.crank}.){
float t=6.2831853*ride.x-1.5707963,s=sin(t),k=cos(t);
vec2 axle=vec2(${q.crank}),q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
}else if(bone>=${F.pedal}.)limbPose(p,n,bone,ride.x,part.z);
if(part.z>0.&&bone<${F.crank}.){
float s=sin(ride.w)*part.z,k=1.-(1.-cos(ride.w))*part.z;
vec2 q=vec2(p.x,p.z-${q.steering});
p.xz=vec2(k*q.x+s*q.y,k*q.y-s*q.x+${q.steering});
n.xz=vec2(k*n.x+s*n.z,k*n.z-s*n.x);
}
if(ridden)p.x-=p.y*ride.z;
else if(finish!=${b.stand}.){

float turn=(a-.5)*.10;
p.x-=p.y*(.045+.03*c);
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
p.z+=(c-.5)*${Ue.jitter};
}
if(gone)p=vec3(0.);
world=(instanceMatrix*vec4(p,1.)).xyz;
norm=mat3(instanceMatrix)*n;
kind=finish;solid=state.y;riding=state.x;

vec3 coat=e>.86?vec3(.62,.72,.10):e>.76?vec3(.58,.09,.07):pick(a,vec3(.13,.165,.235),vec3(.115,.12,.13),vec3(.30,.33,.27),vec3(.22,.30,.40));
vec3 legs=pick(c,vec3(.10,.11,.14),vec3(.075,.077,.085),vec3(.17,.21,.28),vec3(.23,.21,.18));
pigment=finish==${b.frame}.?instanceColor:finish==${b.rubber}.||finish==${b.shoe}.?vec3(.035):finish==${b.steel}.?vec3(.42,.43,.45):
finish==${b.stand}.?vec3(.50,.52,.54):finish==${b.headlamp}.?vec3(.55):finish==${b.tail}.?vec3(.28,.02,.02):
finish==${b.jacket}.?coat:finish==${b.trousers}.?legs:finish==${b.skin}.?mix(vec3(.62,.43,.33),vec3(.35,.22,.16),step(.8,a)):
finish==${b.pack}.?vec3(.16,.18,.21)+.14*c:c>.5?vec3(.74,.75,.74):e>.5?vec3(.05,.055,.065):vec3(.13,.20,.30);
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${we}
${$e}
${Ie}
${je}
void main(){
if(solid<.99&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>solid)discard;
vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
if(!gl_FrontFacing)n=-n;
bool cloth=kind>=${b.jacket}.&&kind<${b.helmet}.||kind==${b.pack}.;
float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
float shine=cloth?0.:pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
:mix(vec3(.31,.275,.27),vec3(.60,.60,.70),.5+.5*n.y)+1.7*localLamp(world,n,view,cloth?0.:.4)+passingLight(world,n);
vec3 c=pigment*light+(daylight?.5*shine:0.);
if(cloth){float rim=1.-max(0.,dot(n,view));c+=pigment*light*.35*rim*rim;}
#ifdef SNOW
if(!cloth)c=snowOn(c,n,eye);
#endif
if(riding>.5&&(kind==${b.headlamp}.||kind==${b.tail}.)){
vec3 glow=kind==${b.headlamp}.?vec3(1.,.98,.92):vec3(1.,.06,.03);
selfLit=daylight?.6:1.;c=glow*(daylight?.8:1.5);
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`});class N{constructor(s,o,a,r){const c=this.mesh=new ge(_e(a),tt,r);c.name=o,c.count=0,c.visible=c.frustumCulled=!1,c.instanceMatrix.setUsage(J),c.setColorAt(0,new ye);for(const x of["ride","state"])c.geometry.setAttribute(x,new be(new Float32Array(r*4),4).setUsage(J));s.add(c),this.capacity=r}get room(){return this.capacity-this.mesh.count}write(s,o,a,r,c,x,i,d,g,u){const{mesh:e}=this,l=e.count++,{ride:f,state:h}=e.geometry.attributes;e.instanceMatrix.array.set(s,l*16),e.instanceColor.array.set(o,l*3);const v=l*4,m=f.array,y=h.array;m[v]=a,m[v+1]=r,m[v+2]=c,m[v+3]=x,y[v]=i,y[v+1]=d,y[v+2]=g,y[v+3]=u}finish(){const{mesh:s}=this,{ride:o,state:a}=s.geometry.attributes;if(s.visible=s.count>0,s.visible)for(const r of[s.instanceMatrix,s.instanceColor,o,a])Be(r,s.count)}}function pe(n,s,o,a,r){const c=O(s+a*.53,o+r*.53),x=O(s-a*.53,o-r*.53),i=(c-x)/1.06,d=1/Math.sqrt(1+i*i);return n[0]=r,n[1]=0,n[2]=-a,n[3]=0,n[4]=-a*i*d,n[5]=d,n[6]=-r*i*d,n[7]=0,n[8]=a*d,n[9]=i*d,n[10]=r*d,n[11]=0,n[12]=s,n[13]=(c+x)/2+.006,n[14]=o,n[15]=1,n}const nt=[-1,-1,-1];function at(n){const s=new N(n,"Cycles near",ae(),72),o=new N(n,"Cycles",ae(!1),240),a=new N(n,"Scooters",Ke(),72),r=[s,o,a],c=new H,x=new H,i=new Float32Array(16);let d;const g=e=>Math.hypot(e[12]-d.x,e[13]-d.y,e[14]-d.z),u=(e,l,f)=>(e.close=Ce(l,j.near,e.close,4)&&s.room>=f,e.close?s:o);return{begin(e){d=e;for(const{mesh:l}of r)l.count=0},rack(e){const{bikes:l,seed:f}=e,{stands:h,pitch:v,slant:m}=Oe,y=g(e.matrix);if(y>j.far)return!1;const t=u(e,y,h);if(t.room<h)return!1;x.fromArray(e.matrix);for(let M=0,w=h-l;M<h;M++){const A=f*(M+3)*37.7%1,S=w>0&&A*(h-M)<w;S&&w--,c.makeRotationY(Math.PI/2+m).setPosition(0,0,(M-(h-1)/2)*v).premultiply(x),t.write(c.elements,S?nt:G[Math.floor(A*97)%G.length],.1+A,A*6,0,0,0,1,A,0)}return!0},ride(e){pe(i,e.px,e.pz,e.dx,e.dz);const l=g(i);if(l>j.far||e.scooter&&l>j.scooters)return;const f=e.scooter?a:u(e,l,1);if(f.room<1)return;const h=e.alpha*Math.min(1,((e.scooter?j.scooters:j.far)-l)/15),v=e.scooter?oe[Math.floor(e.look*2)]:G[Math.floor(e.look*97)%G.length];return f.write(i,v,e.phase,e.scooter?e.spin*.355/.129:e.spin,e.lean,e.steer,1,h,e.look,+e.scooter),i},park(e){for(const l of e){const f=g(l.matrix);f>j.scooters||a.room<1||a.write(l.matrix,oe[l.brand],0,l.look*6,0,l.steer,0,Math.min(1,(j.scooters-f)/15),l.look,1)}},finish(){for(const e of r)e.finish()}}}function st([n,s,o,a]){const r=Math.cos(o/1e3),c=Math.sin(o/1e3),x=Math.sign(a),i=Math.abs(a),d=ce(fe([n,s,o]));d();const g=d()<.55?0:1;return Array.from({length:i},(u,e)=>{const l=(e-(i-1)/2)*R.pitch,f=(d()-.5)*.34,h=(d()-.5)*.16,v=c*x,m=-r*x,y=Math.cos(f),t=Math.sin(f);return{x:n/10+r*l+v*h,z:s/10+c*l+m*h,dx:v*y-m*t,dz:v*t+m*y,brand:d()<.85?g:1-g,look:d(),steer:(d()-.5)*.5,matrix:null}})}const ot=520;async function kt(n,s){const{paths:o,scooters:a}=await Fe("/cycling.json").then(f=>f.json()),r=[];for(let f=0;f<o.length;f+=60)await ee(32),r.push(...Ee(o.slice(f,f+60)));await ee(32);const c=new ze,x=at(c);s(c);const i=Je(r),d=a.map(f=>({x:f[0]/10,z:f[1]/10,row:f,parked:null,level:NaN})),g=Le();for(const{x:f,z:h,row:v}of d){const m=v[2]/1e3;g.add({x:f,z:h,get y(){return O(f,h)},c:Math.cos(m),s:Math.sin(m),boxes:[{x:0,z:0,halfLength:Math.abs(v[3])*R.pitch/2+.1,halfDepth:R.halfLength}]})}Pe("scooters",(f,h)=>g.near(f,h));let u=[],e=0;const l={};return{rack:x.rack,begin:x.begin,finish:x.finish,step({x:f,z:h,range:v},{clock:m,vehicles:y},t,M){return v<ot?(Object.assign(l,{x:f,z:h,radius:j.far+40,dt:m-e,now:m,cars:t,vehicles:y,people:M,snow:Ye.value>0}),e=m,u=i(l)):(u=[],u)},draw(f){for(const h of u){if(n.hidden(h.px,h.pz))continue;const v=x.ride(h);v&&n.shade(v,Ge.cycle,h.alpha,0,1+Math.min(.99,h.speed/26),+h.scooter)}for(const h of d){if((h.x-f.x)**2+(h.z-f.z)**2>j.scooters**2||n.hidden(h.x,h.z))continue;const v=O(h.x,h.z);if(h.parked??(h.parked=st(h.row)),v!==h.level){h.level=v;for(const m of h.parked)m.matrix=pe(m.matrix??new Float32Array(16),m.x,m.z,m.dx,m.dz)}x.park(h.parked)}}}}export{st as scootersAt,kt as streetCycles};
