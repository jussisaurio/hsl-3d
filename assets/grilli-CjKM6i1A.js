import{t as j,D as s,aO as y,S as q}from"./index-EQ6oLl0X.js";import{af as E,ah as I,b2 as C,ct as _,b4 as O,B as U,F as Z,cA as H,V as L}from"./core-ChOuTcgi.js";import{b as J}from"./three-kWXabk0O.js";import{e as K,b as N,f as Q,h as Y}from"./kauppatori-CjxHMb_m.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function R(h){const i=[],l=[],n=[],r=[],c=h(s.x,s.z),G=new C,p=new _(.5,.5,1,12),x=s.yaw,F=y,f=new L,w=new L,$=new H;let u=x;function d(t,o,v,b,A,z,g,m,k=0){const M=Math.cos(u),D=Math.sin(u),V=s.x+o*M+b*D,X=s.z+b*M-o*D;$.set(k,u,0,"YXZ");for(const P of t.index.array)f.fromBufferAttribute(t.attributes.position,P),f.set(f.x*A,f.y*z,f.z*g).applyEuler($),w.fromBufferAttribute(t.attributes.normal,P).applyEuler($),i.push(f.x+V,f.y+c+v,f.z+X),l.push(w.x,w.y,w.z),n.push(t.attributes.uv.getX(P),t.attributes.uv.getY(P)),r.push(m)}const e=(...t)=>d(G,...t),a=5.98-c;e(0,a-.073,0,7.92,.055,7.92,2);for(let t=0;t<4;t++){u=x+Math.PI/2*t,e(0,a-.147,3.951,8,.296,.113,0),e(0,a-.017,3.955,8,.032,.144,1),e(3.84,(a-.61)/2,3.84,.186,a+.39,.186,0),e(3.85,.106,3.85,.254,.49,.254,1),d(p,3.663,a/2-.13,3.755,.119,a+.23,.119,1);for(const o of[.26,1.58,2.77])e(3.715,o,3.76,.241,.038,.15,0);e(0,a-.23,.094,7.83,.21,.174,0);for(let o=1;o<=5;o++)e(o*.657,a-.102,1.968,.039,.096,3.91,0);e(0,a-.264,2.855,4.35,.055,.046,1)}for(let t=0;t<4;t++){u=x+t*Math.PI/2;for(const o of[-1.724,1.724])e(o,a-.182,2.855,.018,.162,.018,0);e(0,a-.296,2.855,4.35,.014,.025,0)}u=F,e(0,1.228,0,2.648,2.45,2.19,3),e(0,.026,0,2.55,.305,2.14,0),e(0,2.487,0,2.75,.102,2.28,1),e(0,2.56,0,2.77,.061,2.31,0);for(const[t,o,v,b,A]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const z=new O,g=z.attributes.uv;for(let m=0;m<4;m++){const k=g.getY(m),M=g.getX(m);g.setXY(m,(304+M*641)/1200,1-(v+(b-v)*k)/900)}d(z,0,(t+o)/2,A,2.612,o-t,1,t===.126?4:5)}for(const t of[-1.322,1.322]){for(const o of[-1.086,1.108])e(t,1.317,o,.041,2.49,.044,1);for(let o=0;o<9;o++)e(t,1.29,-.953+o*.225,.019,2.27,.015,0)}for(const t of[-.429,.429])e(t,1.44,1.135,.045,.65,.051,0),e(t,.99,1.146,.025,.225,.039,1);for(const t of[.111,1.765,2.54])e(0,t,1.132,2.686,.032,.048,1);e(0,1.107,1.238,2.776,.046,.33,1),e(0,1.082,1.365,2.778,.028,.049,0);for(const t of[-.707,.707])e(t,2.588,1.186,1.41,.066,.094,1),e(t,2.574,1.209,1.31,.048,.077,6);for(const t of[-1.1,1.1])e(t,2.727,1.12,.041,.225,.041,1);d(p,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),e(0,1.141,-1.099,1.054,2.19,.047,0),e(0,1.141,-1.13,.97,2.128,.035,3);for(let t=0;t<13;t++)e(.07,1.59+t*.029,-1.156,.516,.019,.036,0);for(const t of[-1.06,0,1.06])e(1.369,2.734,t,.035,.15,.043,0);u=x,d(p,3.172,.414,3.657,.549,1.063,.549,1),d(p,3.172,.943,3.657,.561,.078,.561,0),d(p,3.172,.984,3.657,.432,.017,.432,7);const B=new U;for(const[t,o,v]of[["position",i,3],["normal",l,3],["uv",n,2],["kind",r,1]])B.setAttribute(t,new Z(o,v));return B}function T(){const h=Y(s.x,s.z),i=(n,r,c=.13)=>({x:n,z:r,halfLength:c,halfDepth:c}),l=(n,r)=>({x:s.x,z:s.z,y:h,c:Math.cos(n),s:-Math.sin(n),boxes:r});return[l(y,[{x:0,z:.12,halfLength:1.39,halfDepth:1.28}]),l(s.yaw,[i(3.84,3.84),i(-3.84,3.84),i(3.84,-3.84),i(-3.84,-3.84),i(3.172,3.657,.28)])]}let S=!1;function l0(h){S||j(T()),S=!0;const i={value:null},l={value:!1},n=new E({uniforms:{daylight:J,...Q,grain:h,picture:i,ready:l},vertexShader:`
attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
varying float id;varying vec3 world,n;varying vec2 st;
uniform bool daylight,ready;
uniform sampler2D picture,grain;
   ${K}
   ${N}
void main(){
vec3 eye=cameraPosition-world;
vec3 v=normalize(eye);
float sun=daylight?max(dot(n,sunVector),0.)*exposureAt(world,n,1.):0.;
float fres=pow(1.-clamp(dot(n,v),0.,1.),4.);
float wear=texture2D(grain,world.xz*.19+world.y*.28).r-.5;
vec3 c=id<.5?vec3(.143,.188,.196):id<1.5?vec3(.568,.582,.55):id<3.5?vec3(.491,.167,.121):vec3(.066);
c*=daylight?.72+.42*sun+.13*n.y:.38+.16*n.y;
if(id<1.5){
c+=vec3(.33,.378,.42)*(.14+fres)*(daylight?1.:.57);
c+=pow(max(0.,dot(n,normalize(sunVector+v))),42.)*sun*.47;
}else if(id<2.5){
float edge=smoothstep(.0,.13,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
c=(daylight?vec3(.732,.801,.781):vec3(.308,.365,.382))*(.817+.18*edge+.09*wear);
if(n.y>.5)c*=.72;
}else if(id>3.5&&id<5.5){
c=ready?texture2D(picture,st).rgb:vec3(.615,.214,.107);
c*=daylight?vec3(.951,.956,.97)+sun*.17:id>4.5?vec3(1.43,1.285,1.07):vec3(.638,.515,.432);
c+=vec3(.151,.182,.208)*fres;
}else if(id==6.)c=daylight?vec3(.953,.917,.832):vec3(1.84,1.644,1.21);
if(!daylight&&id<3.5){
vec2 q=mat2(${Math.cos(y)},${Math.sin(y)},-${Math.sin(y)},${Math.cos(y)})*(world.xz-vec2(${s.x},${s.z}));
float glow=exp(-.64*length(vec3(q.x*.63,q.y-1.35,world.y-4.9)));
c+=vec3(.352,.231,.107)*glow;
}
c*=.758+.242*smoothstep(2.77,3.12,world.y);
c*=1.+wear*.091;
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),r=new I(R(Y),n);r.layers.enable(1);let c;return r.updatePhoto=()=>{c??(c=q("/rautatieaseman-grilli.jpg",!0,G=>{i.value=G,l.value=!0}))},r.release=()=>{c==null||c.dispose(),r.geometry.dispose(),n.dispose()},r}export{R as grillGeometry,l0 as stationGrill};
