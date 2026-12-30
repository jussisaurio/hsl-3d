import{aD as G,$ as U,V as Z,bW as A,j as H,H as E,a2 as S,am as N}from"./core-ChOuTcgi.js";import{g as L,A as O,s as d,C as P}from"./three-kWXabk0O.js";import{Y as B,h as V,l as _,H as I}from"./kauppatori-CjxHMb_m.js";import{bd as M,be as Y,ad as J,a$ as u,bf as K,bg as h,bh as Q,bi as X}from"./index-EQ6oLl0X.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./card-only-RD6dG7wJ.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const e=128,q=14e3,k=-6500,b=-6300,g=q/e,ee=(t,a,n)=>{const s=Math.min(1,Math.max(0,(n-t)/(a-t)));return s*s*(3-2*s)};function z(t,a){let n=Float32Array.from(t),s=new Float32Array(n.length);for(let f=0;f<6;f++){const o=f%2?e:1,r=f%2?1:e;for(let l=0;l<e;l++){const y=i=>n[l*r+Math.min(e-1,Math.max(0,i))*o];let m=0;for(let i=-a;i<=a;i++)m+=y(i);for(let i=0;i<e;i++)s[l*r+i*o]=m/(2*a+1),m+=y(i+a+1)-y(i-a)}[n,s]=[s,n]}return n}function ae(t){const a=new Float32Array(e*e),n=new Float32Array(e*e);for(let o=0,r=0;o<e;o++)for(let l=0;l<e;l++,r++)a[r]=t(k+(l+.5)*g,b+(o+.5)*g),n[r]=a[r]<.15?1:0;const s=z(n,3),f=z(a,1);return s.map((o,r)=>Math.min(37,Math.max(23+13*ee(.08,.55,o),f[r]+10)))}function te(){const t=new Uint8Array(e*e*4),a=new G(t,e,e);a.minFilter=a.magFilter=U;let n,s,f=-1/0;function o(){const r=performance.now();if(!(r-f<2e3)&&(f=r,n!==B()&&(n=B(),ae(V).forEach((l,y)=>{t[4*y]=l*4}),a.needsUpdate=!0),s!==M())){s=M();const l=new Float32Array(e*e);Y((y,m)=>{const i=Math.floor((y-k)/g),c=Math.floor((m-b)/g);i>=0&&c>=0&&i<e&&c<e&&l[c*e+i]++}),z(l,1).forEach((y,m)=>{t[4*m+1]=255*(1-Math.exp(-y/5))}),a.needsUpdate=!0}}return o(),{texture:a,x:k,z:b,side:q,follow:o}}const p=14,v={matter:P,ground:{value:null},groundFrame:{value:new Z},fogBank:u.fogBank,fogDrift:u.fogDrift,showerA:u.showerA,showerB:u.showerB,showerFall:u.showerFall,sunSide:d.sunSide,sunLight:d.sunLight,skyFire:d.skyFire,skyZenith:d.skyZenith,skyAway:d.skyAway,lampMix:d.lampMix,moonRay:O.moonRay,cityShade:L.cityShade,cityFrame:L.cityFrame,..._,...J,breath:{value:0}},oe=`
layout(location=0) out vec4 light;
layout(location=1) out vec4 ends;
uniform highp sampler3D matter;
uniform sampler2D ground,cityShade,lampField;
uniform vec3 groundFrame,showerFall,sunLight,skyFire,skyZenith,skyAway,moonRay;
uniform vec4 fogBank,showerA,showerB,cityFrame;
uniform vec2 fogDrift,sunSide,lampCorner;
uniform float lampMix,breath;
${Q}
${X}

vec3 pale(float k){vec3 c=mix(skyZenith,skyAway,.70);return mix(vec3(dot(c,vec3(.3,.55,.15))),c,k);}
float heap(vec2 p,float lod){return textureLod(matter,vec3(p.x,breath,p.y)/860.,lod).r;}

vec3 inside(vec3 q,vec3 ray,float under,float slope,float lamps){
float deep=under*fogBank.x;
vec3 day=vec3(0.),night=vec3(0.);
if(dayShare>0.){
float up=max(.12,sunAt.y),open=1.;
if(cityFrame.w>0.){
vec2 at=(q.xz-cityFrame.xy)*cityFrame.w,edge=abs(at-.5);
if(max(edge.x,edge.y)<.495)open=smoothstep(-2.,2.,q.y-textureLod(cityShade,at,0.).r);
}
float sun=exp(-.34*deep/up)*slope*mix(.18,1.,open)*(1.-.5*damp.x);
day=skyFire*sun*vec3(.43,.41,.385)*(1.+.8*pow(max(0.,dot(ray,sunAt)),6.))+pale(.5)*(.66+.20*exp(-deep)+.20*damp.x);
}
if(dayShare<1.){
float moon=smoothstep(-.03,.12,moonRay.y)*(.5-.5*dot(moonRay,sunAt));

night=vec3(.105,.115,.150)+vec3(.09,.11,.15)*moon*exp(-deep)*slope+vec3(.46,.295,.135)*lamps*lampMix*(eyeToWorld[3].y<fogBank.y?.55:1.)*(.45+.55*(1.-exp(-deep)));
}
return mix(night,day,dayShare);
}


float nearLamp(vec3 q){
vec2 at=(q.xz-lampCorner)/384.;
if(any(lessThan(at,vec2(.01)))||any(greaterThan(at,vec2(.99))))return 0.;
vec4 field=textureLod(lampField,at,0.);
if(field.a<.02)return 0.;
vec3 to=vec3((field.x/field.a-.5)*36.,field.z/field.a*128.-10.-q.y,(field.y/field.a-.5)*36.);
return min(1.,4.*field.a)*mix(.25,1.,smoothstep(-2.,1.,to.y))/(1.+.10*dot(to,to));
}



vec4 column(vec3 from,vec3 ray,float far,vec4 shower){
if(shower.w<=0.)return vec4(0.);
float level=max(1e-4,dot(ray.xz,ray.xz)),wide=sqrt(level),near=-dot(from.xz-shower.xy,ray.xz)/level;
float y=clamp(from.y+ray.y*max(near,0.),0.,showerFall.z);
vec2 off=from.xz-shower.xy-showerFall.xy*y*y*.6/showerFall.z;
near=-dot(off,ray.xz)/level;
float s=dot(off,vec2(-ray.z,ray.x))/wide,radius=shower.z,span=radius*radius-s*s;
if(span<=0.)return vec4(0.);
span=sqrt(span);
float a=max(0.,near-span/wide),b=min(far,near+span/wide);
if(ray.y>0.)b=min(b,(showerFall.z-from.y)/ray.y);
if(b<=a)return vec4(0.);
float high=clamp((from.y+ray.y*.5*(a+b))/showerFall.z,0.,1.);

float lod=max(0.,log2(max(1.,near*.0012)));
vec2 at=vec2(s+shower.x*.3,y*.10);
float streak=1.5*textureLod(matter,vec3(at.x/2100.,.35,at.y/900.),lod).r+.9*textureLod(matter,vec3(at.x/620.,.7,at.y/420.),lod).r-1.2;
float depth=span/radius,thick=shower.w*(b-a)*pow(depth,2.2)*max(.10,1.+streak*(1.45-.8*depth))*(1.-smoothstep(.84,1.,high));
return vec4(thick,high,streak,a);
}
void main(){
vec2 uv=(floor(st/pixel)+.5)*pixel;
vec3 p=positionAt(min(depthAt(uv),.99999994),rayOrigin+vec3(rayScale*(uv*2.-1.),0.));
float away=length(p);
vec3 eye=eyeToWorld[3].xyz,ray=mat3(eyeToWorld)*(p/away);
away=min(away,3e4);
vec3 sum=vec3(0.);
float left=1.;
if(fogBank.x>0.){
float most=fogBank.y+fogBank.w+3.,from=0.,to=away;
if(eye.y>most)from=ray.y<-1e-4?(eye.y-most)/-ray.y:1e9;
else if(ray.y>1e-4)to=min(to,(most-eye.y)/ray.y);
if(from<to){
vec2 tile=mod(floor(gl_FragCoord.xy),2.);
float jitter=fract((tile.x+2.*abs(tile.x-tile.y)+.5)*.25+turn*.7548777);

float reach=min(to-from,max(7./fogBank.x,(most+4.)/max(abs(ray.y),.02)));
float first=min(1.,max(4.,.008*from)*${p}./reach),wide=from,lamp=0.;
float print=8.*rayScale.y*pixel.y;
vec3 last=vec3(0.),q=eye;
vec4 at=vec4(0.);
for(int i=0;i<${p};i++){
float s=(float(i)+jitter)/${p}.,way=from+reach*s*(first+(1.-first)*s),part=reach*(first+2.*(1.-first)*s)/${p}.;
q=eye+ray*way;
at=textureLod(ground,(q.xz-groundFrame.xy)*groundFrame.z,0.);
float lod=log2(max(1.,way*print/13.));
vec2 w=q.xz-fogDrift;
float big=heap(w,lod),top=at.r*64.*(1.+${(9/36).toFixed(3)}*(2.*big-1.)),under=top-q.y;
if(under<=0.)continue;
float fine=textureLod(matter,vec3(w.x,1.5*q.y-breath,w.y)/170.,log2(max(1.,way*print/2.7))).g;


float thick=fogBank.x*clamp(under/5.-1.2*fine,0.,1.)*(.8+.4*fine)*(1.+3.*clamp(q.y/26.,0.,1.));
if(thick<=0.)continue;

vec2 side=dayShare>.5?sunSide:moonRay.xz;
float slope=clamp(1.+(big-heap(w+side*70.,lod))*.40/max(.12,dayShare>.5?sunAt.y:moonRay.y),.45,1.7);
last=inside(q,ray,under,slope,at.g);
vec3 here=last;
if(airSpan.z>0.){
vec3 lit=.16*lampLight(uv,way);
here+=lit/(1.+.5*max(lit.r,max(lit.g,lit.b)));
}else if(lampMix>0.)here+=vec3(1.,.72,.44)*.75*lampMix*nearLamp(q);
float gone=exp(-thick*part);
sum+=left*(1.-gone)*here;
left*=gone;
if(left<.004)break;
}

float rest=to-from-reach;
if(rest>1.&&left>.004){
vec3 end=eye+ray*(from+reach);
at=textureLod(ground,(end.xz-groundFrame.xy)*groundFrame.z,0.);
float gone=exp(-fogAlong(end.y,ray.y,rest,vec4(fogBank.x,at.r*64.,fogBank.zw)));
if(last==vec3(0.))last=inside(end,ray,4.,1.,at.g);
sum+=left*(1.-gone)*last;
left*=gone;
}


float over=smoothstep(fogBank.y-2.,fogBank.y+12.,eye.y);
if(over>0.){
float clear=1.-over*hazeShare(-ray*min(away,from+40.),eye.y,dayShare>.5,dusk.y,sunAt,damp.y);
sum*=clear;
left=1.-(1.-left)*clear;
}
}
}
vec4 a=column(eye,ray,away,showerA),b=column(eye,ray,away,showerB);
float thick=a.x+b.x;
if(thick>.002){
vec3 seen=(a.x*a.yzw+b.x*b.yzw)/thick;

float lit=.5-.5*dot(ray.xz,sunSide)/max(.01,length(ray.xz));
vec3 day=pale(.20)*mix(1.04,.62,seen.x)+sunLight*vec3(.24,.225,.205)*lit*lit*(1.-.7*seen.x);
vec3 grey=mix(vec3(.145,.155,.19)*mix(1.12,.8,seen.x),day,dayShare)*(1.+.09*seen.y);

grey=mix(mix(vec3(.105,.115,.150),pale(.7),dayShare),grey,exp2(-seen.z*.00016));
float share=1.-exp(-thick);
sum+=left*share*grey;
left*=1.-share;
}
light=vec4(sum,left);
ends=vec4(log2(max(1.,away)),0.,0.,1.);
}`,re=`
layout(location=0) out vec4 light;
layout(location=1) out vec4 ends;
uniform sampler2D veil,veilFar;
void main(){
ivec2 at=ivec2(gl_FragCoord.xy),most=textureSize(veil,0)-1;
float here=texelFetch(veilFar,min(at,most),0).r,all=0.;
vec4 sum=vec4(0.);
for(int i=0;i<9;i++){
ivec2 o=ivec2(i%3,i/3)-1,p=clamp(at+o,ivec2(0),most);
float weight=float((2-abs(o.x))*(2-abs(o.y)))/(.05+abs(texelFetch(veilFar,p,0).r-here));
sum+=texelFetch(veil,p,0)*weight;
all+=weight;
}
light=sum/all;
ends=vec4(here,0.,0.,1.);
}`,x=()=>{const t=new H(1,1,{count:2,depthBuffer:!1,type:E});return Object.assign(t.textures[1],{format:N,minFilter:S,magFilter:S}),t};async function he(t,{pass:a,rays:n,uniforms:s,camera:f}){const o=te(),r={veil:{value:null},veilFar:{value:null}};v.ground.value=o.texture,v.groundFrame.value.set(o.x,o.z,1/o.side);const l=a(n+oe,{...s,...v},A),y=a(re,r,A),m=[[x(),x()],[x(),x()]];return await I(t,[l,y],f,m[0][0]),function(c,R,T,D){const[w,F]=m[+D];for(const C of[w,F])C.setSize(Math.ceil(R/4),Math.ceil(T/4));v.breath.value=performance.now()/1e3*.8%860,K()&&o.follow(),t.setRenderTarget(w),t.render(l,f),[r.veil.value,r.veilFar.value]=w.textures,t.setRenderTarget(F),t.render(y,f),[h.veil.value,h.veilFar.value]=F.textures;const[$,W,j]=u.fogBank.value;h.veilBank.value.set($,W,j,c.position.y),h.veilWorld.value.setFromMatrix4(c.matrixWorld)}}export{he as fogAir};
