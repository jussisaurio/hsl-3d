import{cC as F,ct as Y,b2 as T,V as S,cB as W,ag as H,M as I,cp as J,af as K,co as j,C as ee,cn as te,D as oe,cr as se}from"./core-ChOuTcgi.js";import{a5 as ae,e as ne,j as re,b as ie,l as ce,f as le,I as fe,U as P}from"./kauppatori-C8tgIGz5.js";import{bg as de,bL as pe,aC as he,ag as U,ah as me,b6 as ue}from"./index-DipMITR-.js";import{f as xe}from"./road-footings-RkWLBx71.js";import{r as be,c as ye,s as L}from"./parking-B29WfiVi.js";import{b as M,c as _,m as ge,d as ve}from"./walk-cycle-5uH6lTOO.js";import{m as we}from"./BufferGeometryUtils-1v_JjjYa.js";import{S as N}from"./shapes-D_QORfYP.js";import{i as ke,u as ze}from"./broad-list-C_Dn5mp3.js";import{b as Me,h as $e}from"./three-BF5CztdH.js";import{c as Ae}from"./crowd--y80kOc2.js";import{p as B}from"./street-life-CqPZC9zx.js";import{p as Ce}from"./shelter-life-D9BN0xY-.js";import{s as R,l as Q}from"./street-random-BXc0GSDN.js";import"/hsl-3d/assets/data-ba11e4c96a7f0ab80fe5b947.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-pilaA_pG.js";import"./pedestrian-rig-jLGnYWnM.js";import"./portrait-9Tpuk1kB.js";import"./portrait-sheet-BVy6SJ6M.js";import"./subway-entry-AlNN4mRu.js";import"./report-window-zNA1PPe4.js";const w=Object.freeze({frame:0,rubber:1,steel:2,stand:3,headlamp:4,tail:5}),A=Object.freeze({fixed:0,rear:1,front:2,crank:3,pedal:4}),f=w,g=A;function X(e,a){const i=[];function s(n,c,b=g.fixed,o=0){n.deleteAttribute("uv"),n=n.index?n.toNonIndexed():n;const l=n.attributes.position.count,d=new Float32Array(l*3);for(let h=0;h<l;h++)d.set([c,b,typeof o=="function"?o(n.attributes.position.getZ(h),n.attributes.position.getY(h)):o],h*3);n.setAttribute("part",new H(d,3)),i.push(n)}function p(n,c,b,o,l,d,h,r=e,t=!0){const y=new S(...o),x=new S(...l),v=x.clone().sub(y),z=new Y(b,c,v.length(),r,1,t);z.applyQuaternion(new W().setFromUnitVectors(new S(0,1,0),v.normalize())),s(z.translate(...y.add(x).multiplyScalar(.5)),n,d,h)}return{add:s,limb:p,ball:(n,[c,b,o],[l,d,h],r,t,y=0,x=a)=>s(new N(1,x,Math.max(3,Math.round(x*.6))).scale(l,d,h).rotateX(y).translate(c,b,o),n,r,t),box:(n,[c,b,o],[l,d,h],r,t,y=0)=>s(new T(l,d,h).rotateX(y).translate(c,b,o),n,r,t),done:()=>we(i)}}function Z({add:e,limb:a},{near:i,radius:s,axle:p,tyre:m,spokes:u}){for(const n of[-p,p]){const c=n<0?g.rear:g.front,b=s+m;e(new F(s,m,i?5:3,i?22:10).rotateY(Math.PI/2).translate(0,b,n),f.rubber,c,n>0?1:0),i&&e(new F(s-m*1.3,m*.4,3,18).rotateY(Math.PI/2).translate(0,b,n),f.steel,c,n>0?1:0);for(let o=0;o<u;o++){const l=o*Math.PI/u+.2,d=Math.cos(l)*(s-m),h=Math.sin(l)*(s-m);a(f.steel,.0035,.0035,[.02,b-d,n-h],[-.02,b+d,n+h],c,n>0?1:0,3)}}}function D(e=!0){const a=X(e?5:3,e?10:5),{add:i,limb:s,box:p}=a,{wheel:m,axle:u,hub:n,crank:c,step:b}=M,o=e?1:1.5;Z(a,{near:e,radius:m,axle:u,tyre:e?.021:.028,spokes:e?4:0});const l=[0,...c],d=[0,.86,-.2],h=[0,.83,M.steering];if(s(f.frame,.018*o,.018*o,l,d),s(f.frame,.02*o,.02*o,l,h),s(f.frame,.014*o,.014*o,h,[0,n,u],g.fixed,1),s(f.steel,.012*o,.012*o,h,[0,1.03,.27],g.fixed,1),s(f.steel,.014*o,.014*o,[-.2,1.045,.22],[.2,1.045,.22],g.fixed,1),s(f.frame,.01*o,.01*o,[0,n,-u],l),p(f.headlamp,[0,.9,.385],[.06,.06,.05],g.fixed,1),p(f.tail,[0,.69,-u-.2],[.07,.045,.03]),e){for(const t of[-u,u])i(new F(m+.045,.02,3,8,2.3).rotateY(Math.PI/2).translate(0,m+.02,t),f.frame,g.fixed,t>0?1:0);s(f.frame,.016,.016,[0,.62,-.14],h),s(f.frame,.01,.01,[0,n,-u],[0,.7,-.165]),s(f.steel,.012,.012,d,[0,.95,-.225]);for(const t of[-1,1])s(f.rubber,.016,.016,[t*.19,1.045,.222],[t*.31,1.04,.17],g.fixed,1),s(f.steel,.007,.007,[t*.07,n,-u],[t*.06,.73,-u-.02]),s(f.steel,.011,.011,[t*.055,c[0],c[1]],[t*.055,c[0]+t*_.crank,c[1]],g.crank),p(f.rubber,[t*b,-.002,0],[.09,.02,.075],g.pedal);p(f.steel,[0,.74,-u-.02],[.13,.015,.34]),i(new Y(.085,.085,.012,10).rotateZ(Math.PI/2).translate(.035,...c),f.steel);const r=-.17;for(const t of[-.3,.42])s(f.stand,.024,.024,[r,0,t],[r,.68,t]),p(f.stand,[r,.006,t],[.14,.012,.14]),s(f.stand,.024,.024,[r,.68,t],[r,.76,t<0?t+.08:t-.08])}else s(f.stand,.03,.03,[-.17,.02,.3],[-.17,.76,.3]);return s(f.stand,.024*o,.024*o,[-.17,.76,-.22],[-.17,.76,.34]),i(new N(.5,e?7:4,e?4:2).scale(.17,.08,.27).translate(0,.965,-.23),f.rubber),a.done()}function Se(){const e=X(6,8),{limb:a,box:i}=e,s=.44;Z(e,{near:!0,radius:.105,axle:.44,tyre:.024,spokes:0}),a(f.steel,.045,.045,[-.02,.129,-s],[.02,.129,-s],g.fixed,0,7,!1),a(f.steel,.045,.045,[-.02,.129,s],[.02,.129,s],g.fixed,1,7,!1),i(f.frame,[0,.15,-.04],[.16,.05,.56]),i(f.rubber,[0,.178,-.04],[.145,.008,.5]),i(f.frame,[0,.25,-s-.02],[.09,.02,.26],g.fixed,0,.35),a(f.frame,.026,.03,[0,.16,.2],[0,.27,.36]),a(f.frame,.03,.024,[0,.2,.4],[0,1.08,.27],g.fixed,1),a(f.steel,.012,.012,[-.25,1.1,.26],[.25,1.1,.26],g.fixed,1);for(const p of[-1,1])a(f.rubber,.018,.018,[p*.15,1.1,.26],[p*.26,1.1,.255],g.fixed,1);return i(f.headlamp,[0,.99,.315],[.05,.05,.03],g.fixed,1),i(f.tail,[0,.25,-s-.15],[.06,.03,.02]),a(f.stand,.01,.01,[.04,.13,-.12],[.16,.01,-.16]),e.done()}const qe=`
vec2 pedalAt(float side,float turn){
float a=6.2831853*(turn+(side>0.?0.:.5));
return vec2(${M.crank.map(e=>e.toFixed(3))})+${_.crank.toFixed(3)}*vec2(cos(a),sin(a));
}`,C=[[.05,.055,.06],[.13,.19,.27],[.34,.07,.06],[.72,.73,.72],[.1,.26,.2],[.42,.34,.17],[.3,.31,.33]],O=[[.06,.42,.4],[.86,.36,.09]],k=Object.freeze({near:26,far:210,scooters:120}),Fe=new K({defines:{MOVES:1},side:oe,uniforms:{daylight:Me,...le,...ce,...he},vertexShader:`
attribute vec3 part;   // finish, bone, share of the steering
attribute vec4 ride;   // turn of the pedals, turn of the wheels, lean, steering
attribute vec4 state;  // 0 parked or 1 ridden, opacity, looks, 1 for a scooter
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${qe}
void main(){
float finish=part.x,bone=part.y;
bool ridden=state.x>.5;
vec3 p=position,n=normal;
float a=fract(state.z*37.7),c=fract(state.z*91.3);

bool gone=ridden?finish==${w.stand}.:instanceColor.r<0.&&finish!=${w.stand}.;
if(bone==${A.rear}.||bone==${A.front}.){
float hub=bone==${A.rear}.?-1.:1.;
vec2 axle=state.w>.5?vec2(.129,.44*hub):vec2(${M.hub},${M.axle}*hub);
float s=sin(ride.y),k=cos(ride.y);
vec2 q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
n.yz=vec2(k*n.y-s*n.z,k*n.z+s*n.y);
}
if(bone==${A.crank}.){
float t=6.2831853*ride.x-1.5707963,s=sin(t),k=cos(t);
vec2 axle=vec2(${M.crank}),q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
}else if(bone==${A.pedal}.)p.yz+=pedalAt(p.x,ride.x);
if(part.z>0.&&bone<${A.crank}.){
float s=sin(ride.w)*part.z,k=1.-(1.-cos(ride.w))*part.z;
vec2 q=vec2(p.x,p.z-${M.steering});
p.xz=vec2(k*q.x+s*q.y,k*q.y-s*q.x+${M.steering});
n.xz=vec2(k*n.x+s*n.z,k*n.z-s*n.x);
}
if(ridden)p.x-=p.y*ride.z;
else if(finish!=${w.stand}.){

float turn=(a-.5)*.10;
p.x-=p.y*(.045+.03*c);
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
p.z+=(c-.5)*${ye.jitter};
}
if(gone)p=vec3(0.);
world=(instanceMatrix*vec4(p,1.)).xyz;
norm=mat3(instanceMatrix)*n;
kind=finish;solid=state.y;riding=state.x;
pigment=finish==${w.frame}.?instanceColor:finish==${w.rubber}.?vec3(.035):finish==${w.steel}.?vec3(.42,.43,.45):
finish==${w.stand}.?vec3(.50,.52,.54):finish==${w.headlamp}.?vec3(.55):vec3(.28,.02,.02);
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${ne}
${re}
${pe}
${ie}
void main(){
if(solid<.99&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>solid)discard;
vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
if(!gl_FrontFacing)n=-n;
float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
float shine=pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
:mix(vec3(.31,.275,.27),vec3(.60,.60,.70),.5+.5*n.y)+1.7*localLamp(world,n,view,.4)+passingLight(world,n);
vec3 c=pigment*light+(daylight?.5*shine:0.);
#ifdef SNOW
c=snowOn(c,n,eye);
#endif
if(riding>.5&&(kind==${w.headlamp}.||kind==${w.tail}.)){
vec3 glow=kind==${w.headlamp}.?vec3(1.,.98,.92):vec3(1.,.06,.03);
selfLit=daylight?.6:1.;c=glow*(daylight?.8:1.5);
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`});class q{constructor(a,i,s,p){const m=this.mesh=new J(ke(s),Fe,p);m.name=i,m.count=0,m.visible=m.frustumCulled=!1,m.instanceMatrix.setUsage(j),m.setColorAt(0,new ee);for(const u of["ride","state"])m.geometry.setAttribute(u,new te(new Float32Array(p*4),4).setUsage(j));a.add(m),this.capacity=p}get room(){return this.capacity-this.mesh.count}write(a,i,s,p,m,u,n,c,b,o){const{mesh:l}=this,d=l.count++,{ride:h,state:r}=l.geometry.attributes;l.instanceMatrix.array.set(a,d*16),l.instanceColor.array.set(i,d*3);const t=d*4,y=h.array,x=r.array;y[t]=s,y[t+1]=p,y[t+2]=m,y[t+3]=u,x[t]=n,x[t+1]=c,x[t+2]=b,x[t+3]=o}finish(){const{mesh:a}=this,{ride:i,state:s}=a.geometry.attributes;if(a.visible=a.count>0,a.visible)for(const p of[a.instanceMatrix,a.instanceColor,i,s])ze(p,a.count)}}function E(e,a,i,s,p){const m=ae(s,p),u=m(a+s*.53,i+p*.53),n=m(a-s*.53,i-p*.53),c=(u-n)/1.06,b=1/Math.sqrt(1+c*c);return e[0]=p,e[1]=0,e[2]=-s,e[3]=0,e[4]=-s*c*b,e[5]=b,e[6]=-p*c*b,e[7]=0,e[8]=s*b,e[9]=c*b,e[10]=p*b,e[11]=0,e[12]=a,e[13]=(u+n)/2+.006,e[14]=i,e[15]=1,e}const Le=[-1,-1,-1];function Ge(e){const a=new q(e,"Cycles near",D(),72),i=new q(e,"Cycles",D(!1),240),s=new q(e,"Scooters",Se(),72),p=[a,i,s],m=new I,u=new I;let n;const c=o=>Math.hypot(o[12]-n.x,o[13]-n.y,o[14]-n.z),b=(o,l,d)=>(o.close=de(l,k.near,o.close,4)&&a.room>=d,o.close?a:i);return{begin(o){n=o;for(const{mesh:l}of p)l.count=0},rack(o){const{bikes:l,seed:d}=o,{stands:h,pitch:r,slant:t}=be,y=c(o.matrix);if(y>k.far)return!1;const x=b(o,y,h);if(x.room<h)return!1;u.fromArray(o.matrix);for(let v=0,z=h-l;v<h;v++){const $=d*(v+3)*37.7%1,G=z>0&&$*(h-v)<z;G&&z--,m.makeRotationY(Math.PI/2+t).setPosition(0,0,(v-(h-1)/2)*r).premultiply(u),x.write(m.elements,G?Le:C[Math.floor($*97)%C.length],.1+$,$*6,0,0,0,1,$,0)}return!0},ride(o){const{matrix:l}=o,d=c(l);if(d>k.far||o.scooter&&d>k.scooters)return;const h=o.scooter?s:b(o,d,1);if(h.room<1)return;const r=o.alpha*Math.min(1,((o.scooter?k.scooters:k.far)-d)/15),t=o.scooter?O[Math.floor(o.look*2)]:C[Math.floor(o.look*97)%C.length];return h.write(l,t,o.phase,o.scooter?o.spin*.355/.129:o.spin,o.lean,o.steer,1,r,o.look,+o.scooter),!0},park(o){for(const l of o){const d=c(l.matrix);d>k.scooters||s.room<1||s.write(l.matrix,O[l.brand],0,l.look*6,0,l.steer,0,Math.min(1,(k.scooters-d)/15),l.look,1)}},finish(){for(const o of p)o.finish()}}}function Ie([e,a,i,s]){const p=Math.cos(i/1e3),m=Math.sin(i/1e3),u=Math.sign(s),n=Math.abs(s),c=R(Q([e,a,i]));c();const b=c()<.55?0:1;return Array.from({length:n},(o,l)=>{const d=(l-(n-1)/2)*L.pitch,h=(c()-.5)*.34,r=(c()-.5)*.16,t=m*u,y=-p*u,x=Math.cos(h),v=Math.sin(h);return{x:e/10+p*d+t*r,z:a/10+m*d+y*r,dx:t*x-y*v,dz:t*v+y*x,brand:c()<.85?b:1-b,look:c(),steer:(c()-.5)*.5,matrix:null}})}const V=[[.13,.165,.235],[.115,.12,.13],[.3,.33,.27],[.22,.3,.4],[.2,.21,.23],[.36,.24,.2],[.58,.09,.07],[.62,.72,.1]];function je(e){const a=R(Q([e.look*1e6,e.pace*1e3]));return a(),Ce({ride:e,prop:e.scooter?B.scooter:B.bicycle,size:.94+.09*a(),skin:a(),hair:a(),coat:V[Math.floor(a()*V.length)],ground:0,phase:0,grip:new Float32Array(4)})}function Pe(e){const a=e.body??(e.body=je(e)),i=e.matrix??(e.matrix=new Float32Array(16));E(i,e.px,e.pz,e.dx,e.dz),a.px=e.px,a.pz=e.pz,a.y=i[13];const s=i[9]/i[5];return a.dx=e.dx*s,a.dz=e.dz*s,a.dir=Math.atan2(e.dx,e.dz),a.gaze=-.9*e.steer,a.grip[1]=e.lean,a.grip[2]=e.steer,a.grip[3]=e.alpha,a}const Ue=520;async function rt(e,a){const{paths:i,scooters:s}=await fe("/cycling.json").then(r=>r.json()),p=[];for(let r=0;r<i.length;r+=60)await U(32),p.push(...ge(i.slice(r,r+60)));await U(32);const m=new se,u=Ge(m);a(m);const n=ve(p),c=s.map(r=>({x:r[0]/10,z:r[1]/10,row:r,parked:null,level:NaN})),b=ue();for(const{x:r,z:t,row:y}of c){const x=y[2]/1e3;b.add({x:r,z:t,get y(){return P(r,t,0,0)},c:Math.cos(x),s:Math.sin(x),boxes:[{x:0,z:0,halfLength:Math.abs(y[3])*L.pitch/2+.1,halfDepth:L.halfLength}]})}me("scooters",(r,t)=>b.near(r,t));let o=[],l=0;const d=[],h={};return{rack:u.rack,begin:u.begin,finish:u.finish,step({x:r,z:t,range:y},{clock:x,vehicles:v},z,$){return y<Ue?(Object.assign(h,{x:r,z:t,radius:k.far+40,dt:x-l,now:x,cars:z,vehicles:v,people:$,snow:$e.value>0}),l=x,o=n(h)):(o=[],o)},people(r){if(d.length=0,Ae())for(const t of o){const y=t.scooter?k.scooters:k.far,x=Math.hypot(t.px-r.x,t.pz-r.z);if(x>y)continue;const v=Pe(t);v.grip[3]*=Math.min(1,(y-x)/15),d.push(v)}return d},draw(r){for(const{ride:t}of d)e.hidden(t.px,t.pz)||u.ride(t)&&e.shade(t.matrix,xe.cycle,t.alpha,0,1+Math.min(.99,t.speed/26),+t.scooter);for(const t of c){if((t.x-r.x)**2+(t.z-r.z)**2>k.scooters**2||e.hidden(t.x,t.z))continue;const y=P(t.x,t.z,0,0);if(t.parked??(t.parked=Ie(t.row)),y!==t.level){t.level=y;for(const x of t.parked)x.matrix=E(x.matrix??new Float32Array(16),x.x,x.z,x.dx,x.dz)}u.park(t.parked)}}}}export{je as riderBody,Ie as scootersAt,Pe as seatRider,rt as streetCycles};
