import{cC as G,ct as N,b2 as W,V as q,cB as J,ag as K,M as j,cp as ee,af as te,co as P,C as oe,cn as se,D as ne,cr as ae}from"./core-ChOuTcgi.js";import{a2 as re,e as ie,j as ce,b as le,l as fe,f as de,I as pe,V}from"./kauppatori-CjxHMb_m.js";import{bt as me,bG as he,aH as ue,ai as B,am as xe,bc as be}from"./index-EQ6oLl0X.js";import{f as ye}from"./road-footings-RkWLBx71.js";import{c as ge,d as ve,s as I}from"./parking-BGBHu4V1.js";import{b as $,c as R,m as we,d as ke}from"./walk-cycle-TREbLBx1.js";import{m as ze}from"./BufferGeometryUtils-1v_JjjYa.js";import{S as T}from"./shapes-D_QORfYP.js";import{i as Me,u as $e}from"./broad-list-uRrbIZsR.js";import{b as Ae,h as Ce}from"./three-kWXabk0O.js";import{c as Se}from"./crowd-OWoEtwuc.js";import{p as D}from"./street-life-CqPZC9zx.js";import{p as qe}from"./shelter-life-Bl4wp9vc.js";import{s as Q,l as X}from"./street-random-BXc0GSDN.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";import"./pedestrian-rig-jLGnYWnM.js";import"./portrait-BDSc7ojN.js";import"./portrait-sheet-BVy6SJ6M.js";import"./subway-entry-B0szvFJ9.js";import"./report-window-CxwQ1QG5.js";const k=Object.freeze({frame:0,rubber:1,steel:2,stand:3,headlamp:4,tail:5}),A=Object.freeze({fixed:0,rear:1,front:2,crank:3,pedal:4}),d=k,v=A;function Z(e,n){const c=[];function s(r,l,x=v.fixed,t=0){r.deleteAttribute("uv"),r=r.index?r.toNonIndexed():r;const i=r.attributes.position.count,m=new Float32Array(i*3);for(let f=0;f<i;f++)m.set([l,x,typeof t=="function"?t(r.attributes.position.getZ(f),r.attributes.position.getY(f)):t],f*3);r.setAttribute("part",new K(m,3)),c.push(r)}function p(r,l,x,t,i,m,f,g=e,o=!0){const a=new q(...t),b=new q(...i),y=b.clone().sub(a),w=new N(x,l,y.length(),g,1,o);w.applyQuaternion(new J().setFromUnitVectors(new q(0,1,0),y.normalize())),s(w.translate(...a.add(b).multiplyScalar(.5)),r,m,f)}return{add:s,limb:p,ball:(r,[l,x,t],[i,m,f],g,o,a=0,b=n)=>s(new T(1,b,Math.max(3,Math.round(b*.6))).scale(i,m,f).rotateX(a).translate(l,x,t),r,g,o),box:(r,[l,x,t],[i,m,f],g,o,a=0)=>s(new W(i,m,f).rotateX(a).translate(l,x,t),r,g,o),done:()=>ze(c)}}function E({add:e,limb:n},{near:c,radius:s,axle:p,tyre:h,spokes:u}){for(const r of[-p,p]){const l=r<0?v.rear:v.front,x=s+h;e(new G(s,h,c?5:3,c?22:10).rotateY(Math.PI/2).translate(0,x,r),d.rubber,l,r>0?1:0),c&&e(new G(s-h*1.3,h*.4,3,18).rotateY(Math.PI/2).translate(0,x,r),d.steel,l,r>0?1:0);for(let t=0;t<u;t++){const i=t*Math.PI/u+.2,m=Math.cos(i)*(s-h),f=Math.sin(i)*(s-h);n(d.steel,.0035,.0035,[.02,x-m,r-f],[-.02,x+m,r+f],l,r>0?1:0,3)}}}function O(e=!0){const n=Z(e?5:3,e?10:5),{add:c,limb:s,box:p}=n,{wheel:h,axle:u,hub:r,crank:l,step:x}=$,t=e?1:1.5;E(n,{near:e,radius:h,axle:u,tyre:e?.021:.028,spokes:e?4:0});const i=[0,...l],m=[0,.86,-.2],f=[0,.83,$.steering];if(s(d.frame,.018*t,.018*t,i,m),s(d.frame,.02*t,.02*t,i,f),s(d.frame,.014*t,.014*t,f,[0,r,u],v.fixed,1),s(d.steel,.012*t,.012*t,f,[0,1.03,.27],v.fixed,1),s(d.steel,.014*t,.014*t,[-.2,1.045,.22],[.2,1.045,.22],v.fixed,1),s(d.frame,.01*t,.01*t,[0,r,-u],i),p(d.headlamp,[0,.9,.385],[.06,.06,.05],v.fixed,1),p(d.tail,[0,.69,-u-.2],[.07,.045,.03]),e){for(const o of[-u,u])c(new G(h+.045,.02,3,8,2.3).rotateY(Math.PI/2).translate(0,h+.02,o),d.frame,v.fixed,o>0?1:0);s(d.frame,.016,.016,[0,.62,-.14],f),s(d.frame,.01,.01,[0,r,-u],[0,.7,-.165]),s(d.steel,.012,.012,m,[0,.95,-.225]);for(const o of[-1,1])s(d.rubber,.016,.016,[o*.19,1.045,.222],[o*.31,1.04,.17],v.fixed,1),s(d.steel,.007,.007,[o*.07,r,-u],[o*.06,.73,-u-.02]),s(d.steel,.011,.011,[o*.055,l[0],l[1]],[o*.055,l[0]+o*R.crank,l[1]],v.crank),p(d.rubber,[o*x,-.002,0],[.09,.02,.075],v.pedal);p(d.steel,[0,.74,-u-.02],[.13,.015,.34]),c(new N(.085,.085,.012,10).rotateZ(Math.PI/2).translate(.035,...l),d.steel);const g=-.17;for(const o of[-.3,.42])s(d.stand,.024,.024,[g,0,o],[g,.68,o]),p(d.stand,[g,.006,o],[.14,.012,.14]),s(d.stand,.024,.024,[g,.68,o],[g,.76,o<0?o+.08:o-.08])}else s(d.stand,.03,.03,[-.17,.02,.3],[-.17,.76,.3]);return s(d.stand,.024*t,.024*t,[-.17,.76,-.22],[-.17,.76,.34]),c(new T(.5,e?7:4,e?4:2).scale(.17,.08,.27).translate(0,.965,-.23),d.rubber),n.done()}function Fe(){const e=Z(6,8),{limb:n,box:c}=e,s=.44;E(e,{near:!0,radius:.105,axle:.44,tyre:.024,spokes:0}),n(d.steel,.045,.045,[-.02,.129,-s],[.02,.129,-s],v.fixed,0,7,!1),n(d.steel,.045,.045,[-.02,.129,s],[.02,.129,s],v.fixed,1,7,!1),c(d.frame,[0,.15,-.04],[.16,.05,.56]),c(d.rubber,[0,.178,-.04],[.145,.008,.5]),c(d.frame,[0,.25,-s-.02],[.09,.02,.26],v.fixed,0,.35),n(d.frame,.026,.03,[0,.16,.2],[0,.27,.36]),n(d.frame,.03,.024,[0,.2,.4],[0,1.08,.27],v.fixed,1),n(d.steel,.012,.012,[-.25,1.1,.26],[.25,1.1,.26],v.fixed,1);for(const p of[-1,1])n(d.rubber,.018,.018,[p*.15,1.1,.26],[p*.26,1.1,.255],v.fixed,1);return c(d.headlamp,[0,.99,.315],[.05,.05,.03],v.fixed,1),c(d.tail,[0,.25,-s-.15],[.06,.03,.02]),n(d.stand,.01,.01,[.04,.13,-.12],[.16,.01,-.16]),e.done()}const Le=`
vec2 pedalAt(float side,float turn){
float a=6.2831853*(turn+(side>0.?0.:.5));
return vec2(${$.crank.map(e=>e.toFixed(3))})+${R.crank.toFixed(3)}*vec2(cos(a),sin(a));
}`,S=[[.05,.055,.06],[.13,.19,.27],[.34,.07,.06],[.72,.73,.72],[.1,.26,.2],[.42,.34,.17],[.3,.31,.33]],U=[[.06,.42,.4],[.86,.36,.09]],z=Object.freeze({near:26,far:210,scooters:120}),Ge=new te({defines:{MOVES:1},side:ne,uniforms:{daylight:Ae,...de,...fe,...ue},vertexShader:`
attribute vec3 part;   // finish, bone, share of the steering
attribute vec4 ride;   // turn of the pedals, turn of the wheels, lean, steering
attribute vec4 state;  // 0 parked or 1 ridden, opacity, looks, 1 for a scooter
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${Le}
void main(){
float finish=part.x,bone=part.y;
bool ridden=state.x>.5;
vec3 p=position,n=normal;
float a=fract(state.z*37.7),c=fract(state.z*91.3);

bool gone=ridden?finish==${k.stand}.:instanceColor.r<0.&&finish!=${k.stand}.;
if(bone==${A.rear}.||bone==${A.front}.){
float hub=bone==${A.rear}.?-1.:1.;
vec2 axle=state.w>.5?vec2(.129,.44*hub):vec2(${$.hub},${$.axle}*hub);
float s=sin(ride.y),k=cos(ride.y);
vec2 q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
n.yz=vec2(k*n.y-s*n.z,k*n.z+s*n.y);
}
if(bone==${A.crank}.){
float t=6.2831853*ride.x-1.5707963,s=sin(t),k=cos(t);
vec2 axle=vec2(${$.crank}),q=p.yz-axle;
p.yz=axle+vec2(k*q.x-s*q.y,k*q.y+s*q.x);
}else if(bone==${A.pedal}.)p.yz+=pedalAt(p.x,ride.x);
if(part.z>0.&&bone<${A.crank}.){
float s=sin(ride.w)*part.z,k=1.-(1.-cos(ride.w))*part.z;
vec2 q=vec2(p.x,p.z-${$.steering});
p.xz=vec2(k*q.x+s*q.y,k*q.y-s*q.x+${$.steering});
n.xz=vec2(k*n.x+s*n.z,k*n.z-s*n.x);
}
if(ridden)p.x-=p.y*ride.z;
else if(finish!=${k.stand}.){

float turn=(a-.5)*.10;
p.x-=p.y*(.045+.03*c);
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
p.z+=(c-.5)*${ve.jitter};
}
if(gone)p=vec3(0.);
world=(instanceMatrix*vec4(p,1.)).xyz;
norm=mat3(instanceMatrix)*n;
kind=finish;solid=state.y;riding=state.x;
pigment=finish==${k.frame}.?instanceColor:finish==${k.rubber}.?vec3(.035):finish==${k.steel}.?vec3(.42,.43,.45):
finish==${k.stand}.?vec3(.50,.52,.54):finish==${k.headlamp}.?vec3(.55):vec3(.28,.02,.02);
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
flat varying float kind,solid,riding;
varying vec3 world,norm,pigment;
${ie}
${ce}
${he}
${le}
void main(){
if(solid<.99&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>solid)discard;
vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
if(!gl_FrontFacing)n=-n;
float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
float shine=pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
vec3 light=daylight?skyTone*(.8+.2*n.y)+sunTone*sun
:mix(vec3(.31,.275,.27),vec3(.60,.60,.70),.5+.5*n.y)+1.7*localLamp(world,n,view,.4)+passingLight(world,n);
vec3 c=pigment*light+(daylight?.5*shine:0.);
#ifdef SNOW
c=snowOn(c,n,eye);
#endif
if(riding>.5&&(kind==${k.headlamp}.||kind==${k.tail}.)){
vec3 glow=kind==${k.headlamp}.?vec3(1.,.98,.92):vec3(1.,.06,.03);
selfLit=daylight?.6:1.;c=glow*(daylight?.8:1.5);
}
gl_FragColor=vec4(airlight(eye,c),1.);
}`});class F{constructor(n,c,s,p){const h=this.mesh=new ee(Me(s),Ge,p);h.name=c,h.count=0,h.visible=h.frustumCulled=!1,h.instanceMatrix.setUsage(P),h.setColorAt(0,new oe);for(const u of["ride","state"])h.geometry.setAttribute(u,new se(new Float32Array(p*4),4).setUsage(P));n.add(h),this.capacity=p}get room(){return this.capacity-this.mesh.count}write(n,c,s,p,h,u,r,l,x,t){const{mesh:i}=this,m=i.count++,{ride:f,state:g}=i.geometry.attributes;i.instanceMatrix.array.set(n,m*16),i.instanceColor.array.set(c,m*3);const o=m*4,a=f.array,b=g.array;a[o]=s,a[o+1]=p,a[o+2]=h,a[o+3]=u,b[o]=r,b[o+1]=l,b[o+2]=x,b[o+3]=t}finish(){const{mesh:n}=this,{ride:c,state:s}=n.geometry.attributes;if(n.visible=n.count>0,n.visible)for(const p of[n.instanceMatrix,n.instanceColor,c,s])$e(p,n.count)}}function H(e,n,c,s,p){const h=re(s,p),u=h(n+s*.53,c+p*.53),r=h(n-s*.53,c-p*.53),l=(u-r)/1.06,x=1/Math.sqrt(1+l*l);return e[0]=p,e[1]=0,e[2]=-s,e[3]=0,e[4]=-s*l*x,e[5]=x,e[6]=-p*l*x,e[7]=0,e[8]=s*x,e[9]=l*x,e[10]=p*x,e[11]=0,e[12]=n,e[13]=(u+r)/2+.006,e[14]=c,e[15]=1,e}const Ie=[-1,-1,-1];function je(e){const n=new F(e,"Cycles near",O(),72),c=new F(e,"Cycles",O(!1),240),s=new F(e,"Scooters",Fe(),72),p=[n,c,s],h=new j,u=new j;let r;const l=t=>Math.hypot(t[12]-r.x,t[13]-r.y,t[14]-r.z),x=(t,i,m)=>(t.close=me(i,z.near,t.close,4)&&n.room>=m,t.close?n:c);return{begin(t){r=t;for(const{mesh:i}of p)i.count=0},rack(t){const{bikes:i,seed:m}=t,{stands:f,pitch:g,slant:o}=ge,a=l(t.matrix);if(a>z.far)return!1;const b=x(t,a,f);if(b.room<f)return!1;u.fromArray(t.matrix);for(let y=0,w=f-i;y<f;y++){const M=m*(y+3)*37.7%1,C=w>0&&M*(f-y)<w;C&&w--,h.makeRotationY(Math.PI/2+o).setPosition(0,0,(y-(f-1)/2)*g).premultiply(u),b.write(h.elements,C?Ie:S[Math.floor(M*97)%S.length],.1+M,M*6,0,0,0,1,M,0)}return!0},ride(t){const{matrix:i}=t,m=l(i);if(m>z.far||t.scooter&&m>z.scooters)return;const f=t.scooter?s:x(t,m,1);if(f.room<1)return;const g=t.alpha*Math.min(1,((t.scooter?z.scooters:z.far)-m)/15),o=t.scooter?U[Math.floor(t.look*2)]:S[Math.floor(t.look*97)%S.length];return f.write(i,o,t.phase,t.scooter?t.spin*.355/.129:t.spin,t.lean,t.steer,1,g,t.look,+t.scooter),!0},park(t){for(const i of t){const m=l(i.matrix);m>z.scooters||s.room<1||s.write(i.matrix,U[i.brand],0,i.look*6,0,i.steer,0,Math.min(1,(z.scooters-m)/15),i.look,1)}},finish(){for(const t of p)t.finish()}}}function Pe([e,n,c,s]){const p=Math.cos(c/1e3),h=Math.sin(c/1e3),u=Math.sign(s),r=Math.abs(s),l=Q(X([e,n,c]));l();const x=l()<.55?0:1;return Array.from({length:r},(t,i)=>{const m=(i-(r-1)/2)*I.pitch,f=(l()-.5)*.34,g=(l()-.5)*.16,o=h*u,a=-p*u,b=Math.cos(f),y=Math.sin(f);return{x:e/10+p*m+o*g,z:n/10+h*m+a*g,dx:o*b-a*y,dz:o*y+a*b,brand:l()<.85?x:1-x,look:l(),steer:(l()-.5)*.5,matrix:null}})}const Y=[[.13,.165,.235],[.115,.12,.13],[.3,.33,.27],[.22,.3,.4],[.2,.21,.23],[.36,.24,.2],[.58,.09,.07],[.62,.72,.1]];function Ve(e){const n=Q(X([e.look*1e6,e.pace*1e3]));return n(),qe({ride:e,prop:e.scooter?D.scooter:D.bicycle,size:.94+.09*n(),skin:n(),hair:n(),coat:Y[Math.floor(n()*Y.length)],ground:0,phase:0,grip:new Float32Array(4)})}function Be(e){const n=e.body??(e.body=Ve(e)),c=e.matrix??(e.matrix=new Float32Array(16));H(c,e.px,e.pz,e.dx,e.dz),n.px=e.px,n.pz=e.pz,n.y=c[13];const s=c[9]/c[5];return n.dx=e.dx*s,n.dz=e.dz*s,n.dir=Math.atan2(e.dx,e.dz),n.gaze=-.9*e.steer,n.grip[1]=e.lean,n.grip[2]=e.steer,n.grip[3]=e.alpha,n}const L=z.far+40,_=520;async function ct(e,n){const{paths:c,scooters:s}=await pe("/cycling.json").then(o=>o.json()),p=[];for(let o=0;o<c.length;o+=60)await B(32),p.push(...we(c.slice(o,o+60)));await B(32);const h=new ae,u=je(h);n(h);const r=ke(p),l=s.map(o=>({x:o[0]/10,z:o[1]/10,row:o,parked:null,level:NaN})),x=be();for(const{x:o,z:a,row:b}of l){const y=b[2]/1e3;x.add({x:o,z:a,get y(){return V(o,a,0,0)},c:Math.cos(y),s:Math.sin(y),boxes:[{x:0,z:0,halfLength:Math.abs(b[3])*I.pitch/2+.1,halfDepth:I.halfLength}]})}xe("scooters",(o,a)=>x.near(o,a));const t=[];let i=t,m=0;const f=[],g={};return{rack:u.rack,begin:u.begin,finish:u.finish,step({x:o,z:a,range:b},{clock:y,vehicles:w},M,C){return b<_?(Object.assign(g,{x:o,z:a,radius:L,dt:y-m,now:y,cars:M,vehicles:w,people:C,snow:Ce.value>0}),m=y,i=r(g)):(b<_+L&&!m&&r({x:o,z:a,radius:L,cars:M,vehicles:w,people:C,preparing:!0}),i=t,i)},people(o){let a=0;if(Se())for(const b of i){const y=b.scooter?z.scooters:z.far,w=Math.hypot(b.px-o.x,b.pz-o.z);if(w>y)continue;const M=Be(b);M.grip[3]*=Math.min(1,(y-w)/15),f[a++]=M}return f.length=a,f},draw(o){for(const{ride:a}of f)e.hidden(a.px,a.pz)||u.ride(a)&&e.shade(a.matrix,ye.cycle,a.alpha,0,1+Math.min(.99,a.speed/26),+a.scooter);for(const a of l){if((a.x-o.x)**2+(a.z-o.z)**2>z.scooters**2||e.hidden(a.x,a.z))continue;const b=V(a.x,a.z,0,0);if(a.parked??(a.parked=Pe(a.row)),b!==a.level){a.level=b;for(const y of a.parked)y.matrix=H(y.matrix??new Float32Array(16),y.x,y.z,y.dx,y.dz)}u.park(a.parked)}}}}export{Ve as riderBody,Pe as scootersAt,Be as seatRider,ct as streetCycles};
