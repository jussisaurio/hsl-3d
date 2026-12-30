import{f as x,V as y,ab as h}from"./core-ChOuTcgi.js";import{f as g,g as w,s as a,h as F}from"./three-kWXabk0O.js";import{l as b}from"./kauppatori-CjxHMb_m.js";import{ad as k,ae as l}from"./index-EQ6oLl0X.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const t={towardSun:a.sunRay,...w,...b,toWorld:{value:new h},eyeAt:{value:new y},thick:{value:new x}},e=7,j=`
varying vec2 st;
uniform sampler2D air;
void main(){
ivec2 at=ivec2(gl_FragCoord.xy),most=textureSize(air,0)-1;
float here=texelFetch(air,min(at,most),0).a;
vec3 sum=vec3(0.);
for(int i=0;i<9;i++){
ivec2 o=ivec2(i%3,i/3)-1;
vec4 s=texelFetch(air,clamp(at+o,ivec2(0),most),0);
sum+=vec3(s.rg,1.)*float((2-abs(o.x))*(2-abs(o.y)))/(.01+abs(s.a-here));
}
gl_FragColor=vec4(sum.rg/sum.b,0.,here);
}`,P={uniforms:t,glsl:`
uniform sampler2D cityShade,lampField;
uniform vec4 cityFrame,thick;
uniform vec3 towardSun,eyeAt;
uniform vec2 lampCorner;
uniform mat3 toWorld;
void main(){
vec2 uv=(floor(st/pixel)+.5)*pixel;
float d=depthAt(uv);
vec3 p=positionAt(min(d,.99999994),rayOrigin+vec3(rayScale*(uv*2.-1.),0.));
float away=length(p);
vec3 ray=toWorld*(p/away);
vec2 tile=mod(floor(gl_FragCoord.xy),2.);
float jitter=(tile.x+2.*abs(tile.x-tile.y)+.5)*.25;
float sun=0.,lamp=0.;
if(thick.x>0.&&cityFrame.w>0.){
float reach=min(away,1300.),before=0.;
for(int i=0;i<${e};i++){
float t=(float(i)+jitter)/${e}.;
t*=t;
vec3 q=eyeAt+ray*reach*t;
vec2 at=(q.xz-cityFrame.xy)/${g}.,edge=abs(at-.5);
float open=max(edge.x,edge.y)<.495?smoothstep(-1.5,1.5,q.y-textureLod(cityShade,at,0.).r):.6;
float next=(float(i)+1.)/${e}.;
next*=next;
sun+=open*exp(-max(0.,q.y-12.)*.012)*(next-before);
before=next;
}
float forward=max(0.,dot(ray,towardSun));
sun=1.-exp(-sun*reach*thick.x*(.16+.4*forward*forward+2.*pow(forward,16.)));
}
if(thick.y>0.){
float reach=min(away,thick.z);
for(int i=0;i<${e};i++){
float t=(float(i)+jitter)/${e}.;
vec3 q=eyeAt+ray*reach*t;
vec4 field=textureLod(lampField,(q.xz-lampCorner)/384.,0.);
if(field.a<.02)continue;
vec3 to=vec3((field.x/field.a-.5)*36.,field.z/field.a*128.-10.-q.y,(field.y/field.a-.5)*36.);

float below=smoothstep(-1.2,.6,to.y);
lamp+=min(1.,4.*field.a)*mix(.12,1.,below)/(.7+.30*dot(to,to));
}
lamp=1.-exp(-lamp*reach/${e}.*thick.y);
}
gl_FragColor=vec4(sqrt(sun),sqrt(lamp),0.,log2(max(1.,away))/16.);
}`};function V(o){const[,m]=a.skyParams.value,[s,i]=a.weatherAir.value,n=a.dayMix.value,c=a.lampMix.value,{y:r}=o.position,f=n*(1-s)*Math.min(1,Math.max(0,a.sunRay.value[1]/.02)),u=Math.max(0,1-r/260);t.thick.value.set(f*(8e-4+.0014*m+1.2*i)*(.35+.65*Math.max(0,1-r/900)),c*u*(1-k.airSpan.value.z)*(.018+12*i+.008*F.value),150,0),t.toWorld.value.setFromMatrix4(o.matrixWorld),t.eyeAt.value.setFromMatrixPosition(o.matrixWorld);const[v,d,p]=a.sunLight.value;return l.airSun.value.set(.62*v,.56*d,.47*p),l.airLamp.value.set(1,.68,.36),t.thick.value.x>0||t.thick.value.y>0}export{V as aimAir,P as airPass,j as settleGLSL};
