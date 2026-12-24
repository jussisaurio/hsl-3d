import{cA as R,cl as re,co as O,cG as xe,a_ as ue,g as B,ct as ve,ab as ye,M as H,ci as ge,a8 as be,cq as J,C as ke,cj as Me,D as ze,ch as we}from"./core-C_w0crWR.js";import{f as $e,g as je,e as Ie,j as Ae,k as qe,y as Ce,b as Fe,o as K}from"./kauppatori-BCimmEFt.js";import{aa as ce,ab as fe,B as Y,C as ee,ak as Pe,bg as Se,aC as Ge,al as te,ac as Le,af as Oe}from"./index-Sn65xIFo.js";import{a as Ue}from"./road-footings-B7-1hThJ.js";import{a as Xe,c as De,s as T}from"./parking-BcMYv4Ks.js";import{m as Ze}from"./BufferGeometryUtils-P7aYLFun.js";import{p as Be,A as Ye,d as _e,u as Ve}from"./fleet-buffers-DlZxEpdy.js";import{b as Ne,g as Qe}from"./three-HoNuNNXC.js";import"./surface-DOSZVC3J.js";import"/hsl-3d/assets/data-51dd6ba9511be68c851ffe4d.js";import"./landmarks-CJTgqJ01.js";import"./carriage-materials-mGIbAFnD.js";const Re=105,Te=.3,We=.13,Ee=9.81,P=Object.freeze({crank:.17,development:5.2,wheel:.355,braking:2.8,pickUp:1.1});function He(s){const i=s.length/2,o=new Float32Array(i*3);let n=0,a=0,f=0,x=1/0,r=1/0,p=-1/0,v=-1/0;for(let u=0;u<i;u++){const t=s[u*2]/10,l=s[u*2+1]/10;n+=t,a+=l,u&&(f+=Math.hypot(t,l)),o.set([n,a,f],u*3),x=Math.min(x,n),p=Math.max(p,n),r=Math.min(r,a),v=Math.max(v,a)}return{points:o,length:f,minX:x,minZ:r,maxX:p,maxZ:v,riders:[],near:!1}}function _({points:s,length:i},o,n){o=Math.max(0,Math.min(i,o));let a=0,f=s.length/3-1;for(;f-a>1;){const r=a+f>>1;s[r*3+2]>o?f=r:a=r}a*=3,f*=3;const x=(o-s[a+2])/(s[f+2]-s[a+2]||1);return n.x=s[a]+(s[f]-s[a])*x,n.z=s[a+1]+(s[f+1]-s[a+1])*x,n}const G={},V={},L={};function se(s,i,o){_(s,i-1.6,G),_(s,i,V),_(s,i+1.6,L);const n=L.x-G.x,a=L.z-G.z,f=1/(Math.hypot(n,a)||1);return o.dx=n*f,o.dz=a*f,o.x=(G.x+2*V.x+L.x)/4,o.z=(G.z+2*V.z+L.z)/4,o}function Je(s){return s.map(i=>{const o=He(i),n=ce(fe(i));n();const a=Math.max(1,Math.round(o.length/Re));for(let f=0;f<a;f++)o.riders.push({path:o,start:(f+n()*.8)/a*o.length,pace:4.1+2.3*n(),hardy:n()<Te,scooter:n()<We,look:n(),t:0,speed:0,phase:n(),spin:0,effort:1,shift:0,lean:0,steer:0,alpha:0,stuck:0,live:!1,x:0,z:0,dx:0,dz:1,px:0,pz:0,vx:0,vz:0,raise:0});return o})}function Ke(s,i,o,n,a){const f=i/Math.max(2.2,s.speed),x=s.px+s.dx*i-o.x-o.dx*o.speed*f,r=s.pz+s.dz*i-o.z-o.dz*o.speed*f;return Math.abs(x*o.dx+r*o.dz)<n&&Math.abs(x*o.dz-r*o.dx)<a}function ae(s,i,o,n){const a=i.x-s.px,f=i.z-s.pz,x=o+24;if(!(Math.abs(a)>x||Math.abs(f)>x)){for(let r=1;r<9;r+=1.3)if(Ke(s,r,i,o,n)){s.desired=Math.min(s.desired,Math.sqrt(2*2.2*Math.max(0,r-1.6)));return}}}const N={},F={};function e0(s){const i=[],o=[];let n=1/0,a=0,f=0;function x(r,p,v){n=r,a=p,f=v,i.length=0;const u=v+40;for(const t of s)if(t.minX<r+u&&t.maxX>r-u&&t.minZ<p+u&&t.maxZ>p-u)i.push(t);else for(const c of t.riders)c.live=!1}return function({x:p,z:v,radius:u,dt:t,now:l,cars:c,vehicles:m,people:y,snow:d}){o.length=0,(!((p-n)**2+(v-a)**2<30**2)||u!==f)&&x(p,v,u),t=Math.max(0,Math.min(.1,t));for(const b of i)for(const e of b.riders){if(d&&(!e.hardy||e.scooter)){e.live=!1;continue}e.live||(e.live=!0,e.speed=e.pace,e.t=(e.start+e.pace*l)%b.length,e.shift=0),e.t+=e.speed*t,e.t>=b.length&&(e.t%=b.length),se(b,e.t,e);const z=e.x-p,w=e.z-v;if(e.px=e.x-e.dz*e.shift,e.pz=e.z+e.dx*e.shift,e.vx=e.dx*e.speed,e.vz=e.dz*e.speed,z*z+w*w>u*u)continue;se(b,e.t+5,N);const $=e.dz*N.dx-e.dx*N.dz,j=$/5;e.desired=e.pace*(d?.72:1)*Math.max(.4,1-1.1*Math.abs($));for(const M of b.riders){const I=M.t-e.t;M!==e&&M.live&&I>0&&I<7&&(e.desired=Math.min(e.desired,Math.max(0,M.speed+(I-3)*.6)))}if(c)for(const M of c)M.alpha>.3&&ae(e,M,M.half+.6,1.6);if(m)for(const M of m){if(!Be.includes(M.mode))continue;const I=M.angle*Math.PI/180;F.x=M.x,F.z=M.z,F.dx=Math.sin(I),F.dz=-Math.cos(I),F.speed=M.speed||0,ae(e,F,Ye[M.mode].length/2+.9,2.1)}let S=0;if(y)for(const M of y){const I=M.px-e.x,X=M.pz-e.z;if(Math.abs(I)>9||Math.abs(X)>9||M.raise>.6)continue;const D=I*e.dx+X*e.dz,Z=X*e.dx-I*e.dz;if(D<-.6||D>9||Math.abs(Z)>1.3)continue;S=Z>0?-.85:.85,Math.abs(Z-e.shift)<.7?e.desired=Math.min(e.desired,Math.max(0,(D-1.1)*.8)):e.desired=Math.min(e.desired,3.2)}e.shift+=Math.max(-.7*t,Math.min(.7*t,S-e.shift));const W=Math.max(-P.braking*t,Math.min(P.pickUp*t,e.desired-e.speed));e.speed=Math.max(0,e.speed+W);const me=e.speed>.4&&W>-.4*t?1:0;e.effort+=(me-e.effort)*(1-Math.exp(-t*6)),e.phase=(e.phase+e.speed*t*e.effort/P.development)%1,e.spin=(e.spin+e.speed*t/P.wheel)%(2*Math.PI);const E=1-Math.exp(-t*5);e.lean+=(Math.max(-.32,Math.min(.32,Math.atan(j*e.speed*e.speed/Ee)))-e.lean)*E,e.steer+=(Math.max(-.5,Math.min(.5,j*1.06))-e.steer)*E,e.stuck=e.speed<.3?e.stuck+t:Math.max(0,e.stuck-4*t),e.stuck>9&&(e.t=(e.t+18)%b.length,e.stuck=0),e.alpha=Math.min(1,(9-e.stuck)/1.5,e.t/6,(b.length-e.t)/6,(u-Math.sqrt(z*z+w*w))/20),e.alpha>.02&&o.push(e)}return o}}const k=Object.freeze({frame:0,rubber:1,steel:2,stand:3,headlamp:4,tail:5,jacket:6,trousers:7,skin:8,shoe:9,helmet:10,pack:11,face:12,hair:13}),C=Object.freeze({fixed:0,rear:1,front:2,crank:3,pedal:4,thigh:5,shin:6}),h=k,g=C,q=Object.freeze({wheel:.335,axle:.53,hub:.355,crank:[.3,-.06],hip:[1.02,-.2],step:.105,steering:.33});function le(s,i){const o=[];function n(r,p,v=g.fixed,u=0){r.deleteAttribute("uv"),r=r.index?r.toNonIndexed():r;const t=r.attributes.position.count,l=new Float32Array(t*3);for(let c=0;c<t;c++)l.set([p,v,typeof u=="function"?u(r.attributes.position.getZ(c),r.attributes.position.getY(c)):u],c*3);r.setAttribute("part",new ye(l,3)),o.push(r)}function a(r,p,v,u,t,l,c,m=s,y=!0){const d=new B(...u),b=new B(...t),e=b.clone().sub(d),z=new re(v,p,e.length(),m,1,y);z.applyQuaternion(new ve().setFromUnitVectors(new B(0,1,0),e.normalize())),n(z.translate(...d.add(b).multiplyScalar(.5)),r,l,c)}return{add:n,limb:a,ball:(r,[p,v,u],[t,l,c],m,y,d=0,b=i)=>n(new O(1,b,Math.max(3,Math.round(b*.6))).scale(t,l,c).rotateX(d).translate(p,v,u),r,m,y),box:(r,[p,v,u],[t,l,c],m,y,d=0)=>n(new ue(t,l,c).rotateX(d).translate(p,v,u),r,m,y),done:()=>Ze(o)}}function he({add:s,limb:i},{near:o,radius:n,axle:a,tyre:f,spokes:x}){for(const r of[-a,a]){const p=r<0?g.rear:g.front,v=n+f;s(new R(n,f,o?5:3,o?22:10).rotateY(Math.PI/2).translate(0,v,r),h.rubber,p,r>0?1:0),o&&s(new R(n-f*1.3,f*.4,3,18).rotateY(Math.PI/2).translate(0,v,r),h.steel,p,r>0?1:0);for(let u=0;u<x;u++){const t=u*Math.PI/x+.2,l=Math.cos(t)*(n-f),c=Math.sin(t)*(n-f);i(h.steel,.0035,.0035,[.02,v-l,r-c],[-.02,v+l,r+c],p,r>0?1:0,3)}}}function de({add:s,limb:i,ball:o,box:n},{near:a,hip:f,chest:x,grip:r,elbow:p,seated:v}){const[u,t]=f,[l,c]=x,m=a?9:5,y=Math.atan2(c-t,l-u);i(h.jacket,.155,.185,[0,u-.03,t],[0,l-.05,c-.02],g.fixed,0,m),o(h.jacket,[0,l-.05,c-.015],[.195,.1,.125]),a&&o(h.trousers,[0,u,t],[.165,.12,.15]),i(h.skin,.055,.05,[0,l,c],[0,l+.1,c+.03],g.fixed,0,a?6:3);const d=c+.045;if(s(new O(1,a?10:5,a?6:3).scale(.077,.116,.098).translate(0,l+.165,d),h.face),a){s(new xe(.014,.05,4,1,!0).rotateY(Math.PI/4).rotateX(-.3).translate(0,l+.158,d+.1),h.skin);for(const e of[-1,1])o(h.skin,[e*.079,l+.158,d-.012],[.01,.03,.019],g.fixed,0,0,5);s(new O(1,7,4,Math.PI*.94,Math.PI*1.12,.3,1.5).scale(.083,.12,.104).translate(0,l+.168,d-.004),h.hair)}const b=a?[10,4]:[5,2];s(new O(1,...b,0,Math.PI*2,0,Math.PI*.53).scale(.097,.096,.128).rotateX(-.1).translate(0,l+.206,d-.012),h.helmet),a&&o(h.pack,[0,(l+u)/2+.08,(c+t)/2-.2],[.14,.21,.09],g.fixed,0,y);for(const e of[-1,1]){const z=[e*.19,l-.055,c],w=[e*r[0],r[1],r[2]],$=[e*p[0],p[1],p[2]];if(i(h.jacket,.058,.048,z,$,g.fixed,0,a?7:3),i(h.jacket,.049,.036,$,w,g.fixed,S=>Math.abs(S-w[2])<Math.abs(S-$[2])?1:0,a?7:3),a&&(o(h.jacket,$,[.05,.05,.05],g.fixed,0,0,6),o(h.jacket,[e*.178,l-.055,c],[.066,.066,.064],g.fixed,0,0,6)),o(h.shoe,[w[0],w[1]+.005,w[2]+.01],[.038,.032,.05],g.fixed,1,0,a?6:5),!v)continue;const j=e*q.step;i(h.trousers,.082,.062,[j,0,0],[j,1,0],g.thigh,0,a?8:4),i(h.trousers,.06,.043,[j,0,0],[j,1,0],g.shin,0,a?8:4),a&&o(h.trousers,[j,1,0],[.063,.075,.065],g.thigh,1),n(h.shoe,[j,.055,.045],[.088,.085,.27],g.pedal)}}function ne(s=!0){const i=le(s?5:3,s?10:5),{add:o,limb:n,box:a}=i,{wheel:f,axle:x,hub:r,crank:p,hip:v,step:u}=q,t=s?1:1.5;he(i,{near:s,radius:f,axle:x,tyre:s?.021:.028,spokes:s?4:0});const l=[0,...p],c=[0,.86,-.2],m=[0,.83,q.steering];if(n(h.frame,.018*t,.018*t,l,c),n(h.frame,.02*t,.02*t,l,m),n(h.frame,.014*t,.014*t,m,[0,r,x],g.fixed,1),n(h.steel,.012*t,.012*t,m,[0,1.03,.27],g.fixed,1),n(h.steel,.014*t,.014*t,[-.24,1.045,.22],[.24,1.045,.22],g.fixed,1),n(h.frame,.01*t,.01*t,[0,r,-x],l),a(h.headlamp,[0,.9,.385],[.06,.06,.05],g.fixed,1),a(h.tail,[0,.69,-x-.2],[.07,.045,.03]),s){for(const d of[-x,x])o(new R(f+.045,.02,3,8,2.3).rotateY(Math.PI/2).translate(0,f+.02,d),h.frame,g.fixed,d>0?1:0);n(h.frame,.016,.016,[0,.62,-.14],m),n(h.frame,.01,.01,[0,r,-x],[0,.7,-.165]),n(h.steel,.012,.012,c,[0,.95,-.225]);for(const d of[-1,1])n(h.rubber,.016,.016,[d*.24,1.045,.22],[d*.28,1.04,.1],g.fixed,1),n(h.steel,.007,.007,[d*.07,r,-x],[d*.06,.73,-x-.02]),n(h.steel,.011,.011,[d*.055,p[0],p[1]],[d*.055,p[0]+d*P.crank,p[1]],g.crank),a(h.rubber,[d*u,-.002,0],[.09,.02,.075],g.pedal);a(h.steel,[0,.74,-x-.02],[.13,.015,.34]),o(new re(.085,.085,.012,10).rotateZ(Math.PI/2).translate(.035,...p),h.steel);const y=-.17;for(const d of[-.3,.42])n(h.stand,.024,.024,[y,0,d],[y,.68,d]),a(h.stand,[y,.006,d],[.14,.012,.14]),n(h.stand,.024,.024,[y,.68,d],[y,.76,d<0?d+.08:d-.08])}else n(h.stand,.03,.03,[-.17,.02,.3],[-.17,.76,.3]);return n(h.stand,.024*t,.024*t,[-.17,.76,-.22],[-.17,.76,.34]),o(new O(.5,s?7:4,s?4:2).scale(.17,.08,.27).translate(0,.965,-.23),h.rubber),de(i,{near:s,hip:v,chest:[1.5,-.01],grip:[.275,1.06,.13],elbow:[.285,1.2,-.13],seated:!0}),i.done()}function t0(){const s=le(6,8),{limb:i,box:o}=s,n=.44;he(s,{near:!0,radius:.105,axle:.44,tyre:.024,spokes:0}),i(h.steel,.045,.045,[-.02,.129,-n],[.02,.129,-n],g.fixed,0,7,!1),i(h.steel,.045,.045,[-.02,.129,n],[.02,.129,n],g.fixed,1,7,!1),o(h.frame,[0,.15,-.04],[.16,.05,.56]),o(h.rubber,[0,.178,-.04],[.145,.008,.5]),o(h.frame,[0,.25,-n-.02],[.09,.02,.26],g.fixed,0,.35),i(h.frame,.026,.03,[0,.16,.2],[0,.27,.36]),i(h.frame,.03,.024,[0,.2,.4],[0,1.08,.27],g.fixed,1),i(h.steel,.012,.012,[-.25,1.1,.26],[.25,1.1,.26],g.fixed,1);for(const a of[-1,1])i(h.rubber,.018,.018,[a*.15,1.1,.26],[a*.26,1.1,.255],g.fixed,1);o(h.headlamp,[0,.99,.315],[.05,.05,.03],g.fixed,1),o(h.tail,[0,.25,-n-.15],[.06,.03,.02]),i(h.stand,.01,.01,[.04,.13,-.12],[.16,.01,-.16]),de(s,{near:!0,hip:[1.05,-.1],chest:[1.6,-.03],grip:[.215,1.11,.25],elbow:[.29,1.27,.02]});for(const[a,f]of[[-1,-.16],[1,.08]]){const x=[a*.085,.63,f*.5+.02];i(h.trousers,.082,.06,[a*.08,1.05,-.1],x,g.fixed,0,8),i(h.trousers,.06,.044,x,[a*.045,.24,f],g.fixed,0,8),o(h.shoe,[a*.045,.225,f+.05],[.088,.085,.27])}return s.done()}const oe=s=>`vec2(${s.map(i=>i.toFixed(3))})`,s0=`
vec2 pedalAt(float side,float turn){
float a=6.2831853*(turn+(side>0.?0.:.5));
return ${oe(q.crank)}+${P.crank.toFixed(3)}*vec2(cos(a),sin(a));
}
vec2 kneeOf(vec2 hip,vec2 ankle){
vec2 d=ankle-hip;
float far=min(length(d),${(Y+ee-.004).toFixed(4)});
float a=(${(Y**2-ee**2).toFixed(5)}+far*far)/(2.*far);
vec2 u=d/length(d);

return hip+u*a+vec2(u.y,-u.x)*sqrt(max(0.,${(Y**2).toFixed(5)}-a*a));
}
void limbPose(inout vec3 p,inout vec3 n,float bone,float turn,float weight){
float side=p.x;
vec2 pedal=pedalAt(side,turn),hip=${oe(q.hip)};
vec2 ankle=pedal+vec2(.115,-.045);
if(bone==${g.pedal}.){p.yz+=pedal;return;}
vec2 knee=kneeOf(hip,ankle);
vec2 from=bone==${g.thigh}.?hip:knee,to=bone==${g.thigh}.?knee:ankle;
vec2 along=normalize(to-from);

float t=weight>.5?1.:p.y;
float over=weight>.5?p.y-1.:0.;
p.yz=mix(from,to,t)+along*over+vec2(along.y,-along.x)*p.z*-1.;
n.yz=along*n.y+vec2(along.y,-along.x)*n.z*-1.;
}`,U=[[.05,.055,.06],[.13,.19,.27],[.34,.07,.06],[.72,.73,.72],[.1,.26,.2],[.42,.34,.17],[.3,.31,.33]],ie=[[.06,.42,.4],[.86,.36,.09]],A=Object.freeze({near:26,far:210,scooters:120}),a0=new be({side:ze,uniforms:{daylight:Ne,...qe,...Ae,...Ge},vertexShader:`
attribute vec3 part;   // finish, bone, share of the steering
attribute vec4 ride;   // turn of the pedals, turn of the wheels, lean, steering
attribute vec4 state;  // 0 parked or 1 ridden, opacity, looks, 1 for a scooter
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment,brow;
${s0}
vec3 pick(float t,vec3 a,vec3 b,vec3 c,vec3 d){return t<.25?a:t<.5?b:t<.75?c:d;}
void main(){
float finish=part.x,bone=part.y;
bool ridden=state.x>.5;
vec3 p=position,n=normal;
float a=fract(state.z*37.7),c=fract(state.z*91.3),e=fract(state.z*211.9);

bool gone=ridden?finish==${k.stand}.:finish>=${k.jacket}.||instanceColor.r<0.&&finish!=${k.stand}.;
if(finish==${k.pack}.&&a>.55)gone=true;
if(bone==${C.rear}.||bone==${C.front}.){
float hub=bone==${C.rear}.?-1.:1.;
vec2 axle=state.w>.5?vec2(.129,.44*hub):vec2(${q.hub},${q.axle}*hub);
float s=sin(ride.y),k=cos(ride.y);
vec2 q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
n.yz=vec2(k*n.y-s*n.z,k*n.z+s*n.y);
}
if(bone==${C.crank}.){
float t=6.2831853*ride.x-1.5707963,s=sin(t),k=cos(t);
vec2 axle=vec2(${q.crank}),q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
}else if(bone>=${C.pedal}.)limbPose(p,n,bone,ride.x,part.z);
if(part.z>0.&&bone<${C.crank}.){
float s=sin(ride.w)*part.z,k=1.-(1.-cos(ride.w))*part.z;
vec2 q=vec2(p.x,p.z-${q.steering});
p.xz=vec2(k*q.x+s*q.y,k*q.y-s*q.x+${q.steering});
n.xz=vec2(k*n.x+s*n.z,k*n.z-s*n.x);
}
if(ridden)p.x-=p.y*ride.z;
else if(finish!=${k.stand}.){

float turn=(a-.5)*.10;
p.x-=p.y*(.045+.03*c);
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
p.z+=(c-.5)*${De.jitter};
}
if(gone)p=vec3(0.);
world=(instanceMatrix*vec4(p,1.)).xyz;
norm=mat3(instanceMatrix)*n;
kind=finish;solid=state.y;riding=state.x;brow=normal;

vec3 coat=e>.86?vec3(.62,.72,.10):e>.76?vec3(.58,.09,.07):pick(a,vec3(.13,.165,.235),vec3(.115,.12,.13),vec3(.30,.33,.27),vec3(.22,.30,.40));
vec3 legs=pick(c,vec3(.10,.11,.14),vec3(.075,.077,.085),vec3(.17,.21,.28),vec3(.23,.21,.18));
pigment=finish==${k.frame}.?instanceColor:finish==${k.rubber}.||finish==${k.shoe}.?vec3(.035):finish==${k.steel}.?vec3(.42,.43,.45):
finish==${k.stand}.?vec3(.50,.52,.54):finish==${k.headlamp}.?vec3(.55):finish==${k.tail}.?vec3(.28,.02,.02):
finish==${k.jacket}.?coat:finish==${k.trousers}.?legs:finish==${k.skin}.||finish==${k.face}.?mix(vec3(.62,.43,.33),vec3(.35,.22,.16),step(.8,a)):
finish==${k.hair}.?pick(e,vec3(.10,.07,.05),vec3(.27,.18,.10),vec3(.46,.34,.19),vec3(.05,.04,.035)):
finish==${k.pack}.?vec3(.16,.18,.21)+.14*c:c>.5?vec3(.74,.75,.74):e>.5?vec3(.05,.055,.065):vec3(.13,.20,.30);
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment,brow;
${$e}
${je}
${Se}
${Ie}
void main(){
if(solid<.99&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>solid)discard;
vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
if(!gl_FrontFacing)n=-n;
bool cloth=kind>=${k.jacket}.&&kind<${k.helmet}.||kind==${k.pack}.;
float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
float shine=cloth?0.:pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
:mix(vec3(.31,.275,.27),vec3(.60,.60,.70),.5+.5*n.y)+1.7*localLamp(world,n,view,cloth?0.:.4)+passingLight(world,n);
vec3 dye=pigment;
if(kind==${k.face}.&&brow.z>0.){

vec3 r=normalize(brow);
float x=abs(r.x),y=r.y,soft=.02+fwidth(r.x)+fwidth(r.y);
vec2 lid=vec2((x-.40)/.15,(y-.01)/.046),iris=vec2(x-.40,y-.018)/.056;
float ridge=y-.175+.8*(x-.38)*(x-.38);
dye*=1.-.30*exp(-dot(lid,lid)*.45);
dye=mix(dye,mix(pigment,vec3(.56,.55,.53),.7),1.-smoothstep(1.-6.*soft,1.+6.*soft,length(lid)));
dye=mix(dye,vec3(.07,.075,.08),1.-smoothstep(1.-8.*soft,1.+8.*soft,length(iris)));
dye=mix(dye,pigment*.42,(1.-smoothstep(.010,.022+soft,abs(ridge)))*smoothstep(.12,.2,x)*(1.-smoothstep(.56,.64,x)));
dye=mix(dye,pigment*vec3(.80,.55,.54),(1.-smoothstep(.018,.034+soft,abs(y+.46-.35*x*x)))*(1.-smoothstep(.24,.36,x)));
dye*=1.+vec3(.10,-.04,-.05)*exp(-20.*((x-.52)*(x-.52)+(y+.2)*(y+.2)));
}
vec3 c=dye*light+(daylight?.5*shine:0.);
if(cloth){float rim=1.-max(0.,dot(n,view));c+=pigment*light*.35*rim*rim;}
#ifdef SNOW
if(!cloth)c=snowOn(c,n,eye);
#endif
if(riding>.5&&(kind==${k.headlamp}.||kind==${k.tail}.)){
vec3 glow=kind==${k.headlamp}.?vec3(1.,.98,.92):vec3(1.,.06,.03);
selfLit=daylight?.6:1.;c=glow*(daylight?.8:1.5);
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`});class Q{constructor(i,o,n,a){const f=this.mesh=new ge(_e(n),a0,a);f.name=o,f.count=0,f.visible=f.frustumCulled=!1,f.instanceMatrix.setUsage(J),f.setColorAt(0,new ke);for(const x of["ride","state"])f.geometry.setAttribute(x,new Me(new Float32Array(a*4),4).setUsage(J));i.add(f),this.capacity=a}get room(){return this.capacity-this.mesh.count}write(i,o,n,a,f,x,r,p,v,u){const{mesh:t}=this,l=t.count++,{ride:c,state:m}=t.geometry.attributes;t.instanceMatrix.array.set(i,l*16),t.instanceColor.array.set(o,l*3);const y=l*4,d=c.array,b=m.array;d[y]=n,d[y+1]=a,d[y+2]=f,d[y+3]=x,b[y]=r,b[y+1]=p,b[y+2]=v,b[y+3]=u}finish(){const{mesh:i}=this,{ride:o,state:n}=i.geometry.attributes;if(i.visible=i.count>0,i.visible)for(const a of[i.instanceMatrix,i.instanceColor,o,n])Ve(a,i.count)}}function pe(s,i,o,n,a){const f=Ce(n,a),x=f(i+n*.53,o+a*.53),r=f(i-n*.53,o-a*.53),p=(x-r)/1.06,v=1/Math.sqrt(1+p*p);return s[0]=a,s[1]=0,s[2]=-n,s[3]=0,s[4]=-n*p*v,s[5]=v,s[6]=-a*p*v,s[7]=0,s[8]=n*v,s[9]=p*v,s[10]=a*v,s[11]=0,s[12]=i,s[13]=(x+r)/2+.006,s[14]=o,s[15]=1,s}const n0=[-1,-1,-1];function o0(s){const i=new Q(s,"Cycles near",ne(),72),o=new Q(s,"Cycles",ne(!1),240),n=new Q(s,"Scooters",t0(),72),a=[i,o,n],f=new H,x=new H,r=new Float32Array(16);let p;const v=t=>Math.hypot(t[12]-p.x,t[13]-p.y,t[14]-p.z),u=(t,l,c)=>(t.close=Pe(l,A.near,t.close,4)&&i.room>=c,t.close?i:o);return{begin(t){p=t;for(const{mesh:l}of a)l.count=0},rack(t){const{bikes:l,seed:c}=t,{stands:m,pitch:y,slant:d}=Xe,b=v(t.matrix);if(b>A.far)return!1;const e=u(t,b,m);if(e.room<m)return!1;x.fromArray(t.matrix);for(let z=0,w=m-l;z<m;z++){const $=c*(z+3)*37.7%1,j=w>0&&$*(m-z)<w;j&&w--,f.makeRotationY(Math.PI/2+d).setPosition(0,0,(z-(m-1)/2)*y).premultiply(x),e.write(f.elements,j?n0:U[Math.floor($*97)%U.length],.1+$,$*6,0,0,0,1,$,0)}return!0},ride(t){pe(r,t.px,t.pz,t.dx,t.dz);const l=v(r);if(l>A.far||t.scooter&&l>A.scooters)return;const c=t.scooter?n:u(t,l,1);if(c.room<1)return;const m=t.alpha*Math.min(1,((t.scooter?A.scooters:A.far)-l)/15),y=t.scooter?ie[Math.floor(t.look*2)]:U[Math.floor(t.look*97)%U.length];return c.write(r,y,t.phase,t.scooter?t.spin*.355/.129:t.spin,t.lean,t.steer,1,m,t.look,+t.scooter),r},park(t){for(const l of t){const c=v(l.matrix);c>A.scooters||n.room<1||n.write(l.matrix,ie[l.brand],0,l.look*6,0,l.steer,0,Math.min(1,(A.scooters-c)/15),l.look,1)}},finish(){for(const t of a)t.finish()}}}function i0([s,i,o,n]){const a=Math.cos(o/1e3),f=Math.sin(o/1e3),x=Math.sign(n),r=Math.abs(n),p=ce(fe([s,i,o]));p();const v=p()<.55?0:1;return Array.from({length:r},(u,t)=>{const l=(t-(r-1)/2)*T.pitch,c=(p()-.5)*.34,m=(p()-.5)*.16,y=f*x,d=-a*x,b=Math.cos(c),e=Math.sin(c);return{x:s/10+a*l+y*m,z:i/10+f*l+d*m,dx:y*b-d*e,dz:y*e+d*b,brand:p()<.85?v:1-v,look:p(),steer:(p()-.5)*.5,matrix:null}})}const r0=520;async function k0(s,i){const{paths:o,scooters:n}=await Fe("/cycling.json").then(c=>c.json()),a=[];for(let c=0;c<o.length;c+=60)await te(32),a.push(...Je(o.slice(c,c+60)));await te(32);const f=new we,x=o0(f);i(f);const r=e0(a),p=n.map(c=>({x:c[0]/10,z:c[1]/10,row:c,parked:null,level:NaN})),v=Oe();for(const{x:c,z:m,row:y}of p){const d=y[2]/1e3;v.add({x:c,z:m,get y(){return K(c,m,0,0)},c:Math.cos(d),s:Math.sin(d),boxes:[{x:0,z:0,halfLength:Math.abs(y[3])*T.pitch/2+.1,halfDepth:T.halfLength}]})}Le("scooters",(c,m)=>v.near(c,m));let u=[],t=0;const l={};return{rack:x.rack,begin:x.begin,finish:x.finish,step({x:c,z:m,range:y},{clock:d,vehicles:b},e,z){return y<r0?(Object.assign(l,{x:c,z:m,radius:A.far+40,dt:d-t,now:d,cars:e,vehicles:b,people:z,snow:Qe.value>0}),t=d,u=r(l)):(u=[],u)},draw(c){for(const m of u){if(s.hidden(m.px,m.pz))continue;const y=x.ride(m);y&&s.shade(y,Ue.cycle,m.alpha,0,1+Math.min(.99,m.speed/26),+m.scooter)}for(const m of p){if((m.x-c.x)**2+(m.z-c.z)**2>A.scooters**2||s.hidden(m.x,m.z))continue;const y=K(m.x,m.z,0,0);if(m.parked??(m.parked=i0(m.row)),y!==m.level){m.level=y;for(const d of m.parked)d.matrix=pe(d.matrix??new Float32Array(16),d.x,d.z,d.dx,d.dz)}x.park(m.parked)}}}}export{i0 as scootersAt,k0 as streetCycles};
