import{ci as V,cj as W,M as C,a as G,ck as L,cl as N,a8 as O,D as _,cm as E,cf as H,aa as T,an as X}from"./core-DWkOksyo.js";import{b as J}from"./three-lpf6LbEp.js";const U=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];for(const[h,[s,M,y,u]]of[[840,800,24,6],[990,900,30,5],[1200,1260,30,5],[1500,1480,26,6],[-1420,2700,34,5],[-650,1660,34,5],[1960,1900,15,5],[2170,2360,14,5],[2480,2760,30,5],[2300,3400,22,5],[2650,4030,20,5],[1480,60,24,4],[1300,-300,24,4]].entries())for(let e=0;e<u;e++){const l=e%3?1:-1,p=17+(e*7+h*5)%6*6;U.push([s+13*Math.sin(e*2.4+h),M+13*Math.cos(e*2.4+h),y+2.6*e,p,p*(.72+.09*(e%4)),l*(8.6+e%4*.8),e*1.9+h])}const Y=[[838.9,794.6,1.38],[859.2,808.4,1.39],[886.8,806.8,1.5],[928.9,798.1,1.38],[823.8,954.4,1.38],[822.6,852.7,1.52],[1966,1893,2.67],[1962,1905,1.58],[1973,1899,3.19],[1950,1900,.93]],D=40,K=5;function Q(){const h=[],s=[],M=[],y=[.98,.985,.99],u=[.5,.57,.64],e=[.11,.13,.15],l=[1,.72,.17];let p=0;for(const[d,r,v,n]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.272,.032,.083,.005],[.302,.032,.071,.003],[.314,.032,.002,.001]]){for(let t=0;t<10;t++){const c=t*Math.PI/5,a=Math.cos(c);if(h.push(v*Math.sin(c),r+n*a,d),s.push(...p<3?l:p>=6&&p<=8&&a>.3?u:y,0),p){const o=p*10+t,i=p*10+(t+1)%10;M.push(o-10,o,i,o-10,i,i-10)}}p++}for(const d of[-1,1])for(const[r,v,n,t]of[[.035,-.07,.105,u],[.12,-.078,.118,u],[.22,-.094,.116,u],[.34,-.116,.09,u],[.43,-.1,.086,u],[.52,-.06,.094,u],[.585,-.013,.112,e],[.65,.045,.134,e],[.688,.096,.15,y],[.712,.15,.158,e]]){const c=h.length/3;for(let a=0;a<3;a++)if(h.push(d*r,[.019,.029,.011][a],[v,v*.32+n*.68,n][a]),s.push(...a===2&&t===u?y:t,1),r>.035&&a){const o=c+a;M.push(o-4,o-3,o,o-4,o,o-1)}}const b=new T;return b.setAttribute("position",new X(h,3)),b.setAttribute("feather",new X(s,4)),b.setIndex(M),b.computeVertexNormals(),b}function R(){const h=Q();h.setAttribute("bend",new L(new Float32Array(D*4),4).setUsage(N));const s=new O({defines:{MOVES:1},side:_,transparent:!0,forceSinglePass:!0,vertexShader:`
attribute vec4 feather;
attribute vec4 bend;
varying vec3 p, tint, smoothN;
varying vec4 local;
varying vec3 back;
void main() {
vec3 q = position;
if(feather.w > .5) {
float arm = max(0., abs(q.x)-.035);
vec2 offset = min(.305, arm)*bend.xy + max(0.,arm-.305)*bend.zw;
q.xy = vec2(sign(q.x)*(.035+offset.x), q.y+offset.y);
}
local = vec4(position,feather.w);
smoothN = mat3(instanceMatrix)*normal;
tint = feather.rgb;
back = instanceMatrix[1].xyz;
vec4 world = instanceMatrix*vec4(q,1.);
p = world.xyz-cameraPosition;
gl_Position = projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
varying vec3 p, tint, smoothN;
varying vec4 local;
varying vec3 back;
void main(){
vec3 n = normalize(cross(dFdx(p),dFdy(p)));
vec3 base = tint;
float eye = distance(local.yz,vec2(.055,-.214));
float aa = max(.0001,fwidth(eye));
if(local.w < .5){
n = normalize(smoothN);
float pupil = 1.-smoothstep(.004-aa*.5,.004+aa*.5,eye);
base = mix(base,vec3(.06,.046,.025),pupil*step(.02,abs(local.x)));
}else{


float under = step(dot(n,back),0.);
float dark = 1.-smoothstep(.2,.42,tint.r);
base = mix(base,mix(vec3(.90,.92,.94),vec3(.30,.33,.36),dark),under);

float vane = abs(local.x)*32.-max(0.,abs(local.x)-.35)*local.z*34.;
float lines = .5+.5*cos(vane*6.283);
base *= 1.-.13*lines*lines*smoothstep(-.02,.105,local.z)
*(1.-smoothstep(5.,22.,length(p)));
}
float sun = max(0.,dot(n,sunVector));
vec3 c = base*(vec3(.62,.68,.77)*skyLight+sun*vec3(.47,.40,.31)*sunLight);
float d = length(p);
gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
}`}),M=new E(h,s,D);return M.name="Harbour gulls",M.instanceMatrix.setUsage(N),M.frustumCulled=!1,M}function e0(h){const s=new V,M=new W(s.position,.8),y=new C,u=new G;let e;const l=R();l.visible=!1,h.add(l);function p(d,r,v,n,t,c,a,o,i){const m=Math.sqrt(t*t+c*c);s.rotation.set(Math.atan2(a,m),Math.atan2(-t,-c),-Math.atan(o),"YXZ"),s.scale.setScalar(1),s.updateMatrix(),l.setMatrixAt(e,s.matrix);const x=v*(17+d%5*.9)+r,w=H.smoothstep(Math.sin(n*1.6)+i,.48,.95),g=.17+.03*Math.sin(n*2.3)+w*(.08+.56*Math.sin(x)),f=-.17+w*(.04+.85*Math.sin(x-.75));l.geometry.attributes.bend.setXYZW(e++,Math.cos(g),Math.sin(g),Math.cos(f),Math.sin(f))}function b(d){return e<D&&s.position.distanceToSquared(d)<=286**2&&u.intersectsSphere(M)}return(d,r,v)=>{const n=d.position;if(l.visible=!1,!(!J.value||n.y>320||n.x<-1800||n.z<-700||n.x>3100||n.z>4400)){e=0,u.setFromProjectionMatrix(y.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));for(let t=0;t<U.length;t++){const c=U[t];if((n.x-c[0])**2+(n.z-c[1])**2>390**2)continue;const[a,o,i,m,x,w,g]=c,f=2*w/(m+x),q=f*r+g,F=.53*r+t*1.4,I=Math.cos(q),P=Math.sin(q),k=t<12?0:.34*m,z=f*.41,S=z*r+g*2.1;if(s.position.set(a+m*I+k*Math.sin(S),i+1.25*Math.sin(F),o+x*P+k*Math.cos(S)),!b(n))continue;const A=-m*f*P+k*z*Math.cos(S),j=x*f*I-k*z*Math.sin(S),Z=-m*f*f*I-k*z*z*Math.sin(S),B=-x*f*f*P-k*z*z*Math.cos(S);p(t,g,r,F,A,j,.6625*Math.cos(F),(A*B-j*Z)/(9.81*Math.sqrt(A*A+j*j)),0)}if(v)for(const t of v){if(t.mode!=="ferry"||!(t.speed>1.6)||(n.x-t.x)**2+(n.z-t.z)**2>300**2)continue;const c=(t.angle+(t.reverse?180:0))*Math.PI/180,a=Math.sin(c),o=-Math.cos(c);for(let i=0;i<K;i++){const m=.31*r+i*2.3,x=.23*r+i*1.7,w=(i%2?1:-1)*7+5.5*Math.sin(m),g=11+6*i+5*Math.sin(x),f=5.5*.31*Math.cos(m),q=t.speed-5*.23*Math.cos(x);s.position.set(t.x-a*g-o*w,9.5+1.1*i+1.5*Math.sin(.47*r+i),t.z-o*g+a*w),b(n)&&p(i,i*2.2,r,.53*r+i*1.9,a*q-o*f,o*q+a*f,.7*Math.cos(.47*r+i),-.055*Math.sin(m)*5.5*.31,.35)}}for(let t=0;t<Y.length;t++){const[c,a,o]=Y[t];s.position.set(c,o+.09,a),b(n)&&(s.rotation.set(.3,2.2+.5*Math.sin(Math.floor(r*.4+t*1.7)*2.1)+.3*t,0,"YXZ"),s.scale.setScalar(.92),s.updateMatrix(),l.setMatrixAt(e,s.matrix),l.geometry.attributes.bend.setXYZW(e++,.12,-.02,.03,-.05))}e&&(l.visible=!0,l.count=e,l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.bend.needsUpdate=!0)}}}export{e0 as installGulls,U as patrols,Y as perches};
