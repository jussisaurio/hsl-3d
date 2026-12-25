import{a as f,aA as h,i as j}from"./index-CbhdJavN.js";import{a8 as D,ac as E,a_ as I,cq as V,b0 as _,aa as C,an as F,cz as U,g as Y}from"./core-DPoXBQoV.js";import{b as Z}from"./three-D27np0W2.js";import{f as H,e as J,k as K,h as N}from"./kauppatori-CsaEIkZe.js";import"./fleet-buffers-B-eanUoG.js";import"./coach-BiUMDt1y.js";import"./vehicle-datum-DvWVyh1k.js";import"/hsl-3d/assets/data-e8387712fe794eb16c5a943d.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-CEh-HBKL.js";function O(G){const d=[],m=[],v=[],a=[],s=G(f.x,f.z),P=new I,y=new V(.5,.5,1,12),g=f.yaw,q=h,i=new Y,w=new Y,$=new U;let n=g;function c(t,o,u,x,k,b,p,l,A=0){const z=Math.cos(n),S=Math.sin(n),L=f.x+o*z+x*S,X=f.z+x*z-o*S;$.set(A,n,0,"YXZ");for(const M of t.index.array)i.fromBufferAttribute(t.attributes.position,M),i.set(i.x*k,i.y*b,i.z*p).applyEuler($),w.fromBufferAttribute(t.attributes.normal,M).applyEuler($),d.push(i.x+L,i.y+s+u,i.z+X),m.push(w.x,w.y,w.z),v.push(t.attributes.uv.getX(M),t.attributes.uv.getY(M)),a.push(l)}const e=(...t)=>c(P,...t),r=5.98-s;e(0,r-.073,0,7.92,.055,7.92,2);for(let t=0;t<4;t++){n=g+Math.PI/2*t,e(0,r-.147,3.951,8,.296,.113,0),e(0,r-.017,3.955,8,.032,.144,1),e(3.84,(r-.61)/2,3.84,.186,r+.39,.186,0),e(3.85,.106,3.85,.254,.49,.254,1),c(y,3.663,r/2-.13,3.755,.119,r+.23,.119,1);for(const o of[.26,1.58,2.77])e(3.715,o,3.76,.241,.038,.15,0);e(0,r-.23,.094,7.83,.21,.174,0);for(let o=1;o<=5;o++)e(o*.657,r-.102,1.968,.039,.096,3.91,0);e(0,r-.264,2.855,4.35,.055,.046,1)}for(let t=0;t<4;t++){n=g+t*Math.PI/2;for(const o of[-1.724,1.724])e(o,r-.182,2.855,.018,.162,.018,0);e(0,r-.296,2.855,4.35,.014,.025,0)}n=q,e(0,1.228,0,2.648,2.45,2.19,3),e(0,.026,0,2.55,.305,2.14,0),e(0,2.487,0,2.75,.102,2.28,1),e(0,2.56,0,2.77,.061,2.31,0);for(const[t,o,u,x,k]of[[.126,1.093,818,565,1.105],[1.127,1.745,548,398,1.106],[1.777,2.531,387,205,1.125]]){const b=new _,p=b.attributes.uv;for(let l=0;l<4;l++){const A=p.getY(l),z=p.getX(l);p.setXY(l,(304+z*641)/1200,1-(u+(x-u)*A)/900)}c(b,0,(t+o)/2,k,2.612,o-t,1,t===.126?4:5)}for(const t of[-1.322,1.322]){for(const o of[-1.086,1.108])e(t,1.317,o,.041,2.49,.044,1);for(let o=0;o<9;o++)e(t,1.29,-.953+o*.225,.019,2.27,.015,0)}for(const t of[-.429,.429])e(t,1.44,1.135,.045,.65,.051,0),e(t,.99,1.146,.025,.225,.039,1);for(const t of[.111,1.765,2.54])e(0,t,1.132,2.686,.032,.048,1);e(0,1.107,1.238,2.776,.046,.33,1),e(0,1.082,1.365,2.778,.028,.049,0);for(const t of[-.707,.707])e(t,2.588,1.186,1.41,.066,.094,1),e(t,2.574,1.209,1.31,.048,.077,6);for(const t of[-1.1,1.1])e(t,2.727,1.12,.041,.225,.041,1);c(y,1.379,2.624,0,.147,2.42,.147,1,Math.PI/2),e(0,1.141,-1.099,1.054,2.19,.047,0),e(0,1.141,-1.13,.97,2.128,.035,3);for(let t=0;t<13;t++)e(.07,1.59+t*.029,-1.156,.516,.019,.036,0);for(const t of[-1.06,0,1.06])e(1.369,2.734,t,.035,.15,.043,0);n=g,c(y,3.172,.414,3.657,.549,1.063,.549,1),c(y,3.172,.943,3.657,.561,.078,.561,0),c(y,3.172,.984,3.657,.432,.017,.432,7);const B=new C;for(const[t,o,u]of[["position",d,3],["normal",m,3],["uv",v,2],["kind",a,1]])B.setAttribute(t,new F(o,u));return B}function s0(G){const d={value:null},m={value:!1},v=new D({uniforms:{daylight:Z,...K,grain:G,picture:d,ready:m},vertexShader:`
attribute float kind;varying float id;varying vec3 world,n;varying vec2 st;
void main(){world=position;n=normal;id=kind;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
   `,fragmentShader:`
varying float id;varying vec3 world,n;varying vec2 st;
uniform bool daylight,ready;
uniform sampler2D picture,grain;
   ${H}
   ${J}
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
vec2 q=mat2(${Math.cos(h)},${Math.sin(h)},-${Math.sin(h)},${Math.cos(h)})*(world.xz-vec2(${f.x},${f.z}));
float glow=exp(-.64*length(vec3(q.x*.63,q.y-1.35,world.y-4.9)));
c+=vec3(.352,.231,.107)*glow;
}
c*=.758+.242*smoothstep(2.77,3.12,world.y);
c*=1.+wear*.091;
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),a=new E(O(N),v);a.layers.enable(1);let s;return a.updatePhoto=()=>{s??(s=j("/rautatieaseman-grilli.jpg",!0,P=>{d.value=P,m.value=!0}))},a.release=()=>{s==null||s.dispose(),a.geometry.dispose(),v.dispose()},a}export{O as grillGeometry,s0 as stationGrill};
