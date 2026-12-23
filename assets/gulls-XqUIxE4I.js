import{cf as B,cg as C,M as G,a as L,ch as V,ci as W,cj as I,a8 as X,D as Y,ck as Z,aa as _,an as N}from"./core-bq6CZGIr.js";import{d as H}from"./three-DqTFmQD7.js";const g=[[804,758,10,32,22,9.5,1.6],[811,769,15,33,25,-10.2,4.1],[847,779,19,54,36,11,0],[921,799,23,45,37,12,4.3],[944,813,19,39,43,11.6,2.8],[908,904,25,77,89,-12.6,2.9],[1047,1031,21,94,65,12,1.9],[1570,1570,23,88,82,-13.1,1],[1624,1614,18,87,67,-12,0],[2431,2692,23,72,49,11.3,5.2],[2491,2733,19,50,41,-11.9,3.2],[2509,2732,15,48,36,-10.5,.3]];function O(){const h=[],s=[],r=[],v=[.98,.985,.99],n=[.5,.57,.64],t=[.11,.13,.15],b=[1,.72,.17];let i=0;for(const[f,d,c,u]of[[-.31,.036,.002,.002],[-.29,.042,.01,.011],[-.245,.046,.014,.015],[-.23,.05,.034,.033],[-.19,.048,.043,.043],[-.13,.013,.043,.047],[-.06,0,.066,.068],[.06,0,.063,.057],[.19,.017,.032,.022],[.272,.032,.083,.005],[.302,.032,.071,.003],[.314,.032,.002,.001]]){for(let l=0;l<10;l++){const m=l*Math.PI/5,o=Math.cos(m);if(h.push(c*Math.sin(m),d+u*o,f),s.push(...i<3?b:i>=6&&i<=8&&o>.3?n:v,0),i){const e=i*10+l,p=i*10+(l+1)%10;r.push(e-10,e,p,e-10,p,p-10)}}i++}for(const f of[-1,1])for(const[d,c,u,l]of[[.035,-.07,.105,n],[.12,-.078,.118,n],[.22,-.094,.116,n],[.34,-.116,.09,n],[.43,-.1,.086,n],[.52,-.06,.094,n],[.585,-.013,.112,t],[.65,.045,.134,t],[.688,.096,.15,v],[.712,.15,.158,t]]){const m=h.length/3;for(let o=0;o<3;o++)if(h.push(f*d,[.019,.029,.011][o],[c,c*.32+u*.68,u][o]),s.push(...o===2&&l===n?v:l,1),d>.035&&o){const e=m+o;r.push(e-4,e-3,e,e-4,e,e-1)}}const a=new _;return a.setAttribute("position",new N(h,3)),a.setAttribute("feather",new N(s,4)),a.setIndex(r),a.computeVertexNormals(),a}function T(){const h=O();h.setAttribute("bend",new W(new Float32Array(g.length*4),4).setUsage(I));const s=new X({side:Y,transparent:!0,forceSinglePass:!0,vertexShader:`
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
}`}),r=new Z(h,s,g.length);return r.name="Harbour gulls",r.instanceMatrix.setUsage(I),r.frustumCulled=!1,r}function K(h){const s=new B,r=new C(s.position,.8),v=new G,n=new L;let t;return(b,i)=>{const a=b.position;if(t&&(t.visible=!1),!H.value||a.y>320||a.x<400||a.z<400||a.x>2900||a.z>3100)return;let f=0,d=!1;for(let c=0;c<g.length;c++){const u=g[c];if((a.x-u[0])**2+(a.z-u[1])**2>390**2)continue;const[l,m,o,e,p,P,z]=u,x=2*P/(e+p),k=x*i+z,M=.53*i+c*1.4,q=Math.cos(k),S=Math.sin(k);if(s.position.set(l+e*q,o+1.25*Math.sin(M),m+p*S),s.position.distanceToSquared(a)>286**2||(d||(n.setFromProjectionMatrix(v.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),d=!0),!n.intersectsSphere(r)))continue;t||(t=T(),h.add(t));const y=-e*x*S,w=p*x*q,j=Math.sqrt(y*y+w*w);s.rotation.set(Math.atan2(.6625*Math.cos(M),j),Math.atan2(-y,-w),-Math.atan(e*p*x**3/(9.81*j)),"YXZ"),s.updateMatrix(),t.setMatrixAt(f,s.matrix);const A=i*(21+c*.31)+z,F=V.smoothstep(Math.sin(M*1.6),.48,.95),U=.19+F*.59*Math.sin(A),D=-.16+F*.85*Math.sin(A-.65);t.geometry.attributes.bend.setXYZW(f++,Math.cos(U),Math.sin(U),Math.cos(D),Math.sin(D))}f&&(t.visible=!0,t.count=f,t.instanceMatrix.needsUpdate=!0,t.geometry.attributes.bend.needsUpdate=!0)}}export{K as installGulls};
