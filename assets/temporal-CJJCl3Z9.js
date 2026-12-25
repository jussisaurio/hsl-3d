import{M as R,V as Le,aW as ke,aS as et,x as tt,z as oe,Z as ve,r as Ce,aT as at,aa as ot,an as rt,cD as st,b as Te,T as Ae,K as nt,H as it,ah as lt,ac as ct,a8 as ut,g as qe,a9 as B,cA as ft,bS as vt}from"./core-BkOVT5Ga.js";import{b as V,s as le,G as P,H as Re,I as ye,J as je,k as me,w as _e}from"./three-B0yUZc18.js";import{ar as mt,ad as ht,ac as pt,bU as Pe}from"./index-D1hIROYf.js";import{$ as j,a0 as gt,r as he,a1 as $e}from"./kauppatori-C8aQz7XX.js";import"./fleet-buffers-D9Jdkqx0.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";const{coachCount:Ge,coachPose:We,coachGrade:Be,coachJoints:dt,tailPower:yt}=mt,xe=[[We,4,[.005,.005,3e-4,3e-4]],[Be,4,[.01,.005,3e-4,.001]],[dt,3,[.01,.001,.001]],[yt,1,[.01]]],se=xe.map(([e])=>e.value.slice());let ne=-1,pe=[];const He=()=>Array.from({length:j.castCount.value},(e,a)=>j.castRoof.value[4*a+2]);function xt(){ne=Ge.value,xe.forEach(([e],a)=>se[a].set(e.value)),pe=He()}const Ve=()=>!V.value||le.skyLight.value[1]<.86,Ne=new R,re=Array.from({length:32},()=>new Le);function Oe(e,a,s){const[o,t,n,m]=e.subarray(4*s,4*s+4),[i,r,c]=a.subarray(4*s,4*s+3),d=1+Math.abs(c)*i,h=r-3-d,y=r+3.3+d;let x=0;const w=(u,f,l,F=0,O=0)=>{for(const U of[-u,u])for(const J of[-f,l])for(const Z of[h,y])re[x++].set(o+n*U+m*J+F,Z,t-m*U+n*J+O,1)};w(4,i+2,i+2);const[b,z,X]=le.sunRay.value;if(V.value){const u=(y-h)/Math.max(.03,z);w(4,i+2,i+2,-b*u,-X*u),Ve()&&w(9,i+2,i+2)}(!V.value||Re())&&w(9,i+22,i+8);const N=x;for(let u=0;u<x;u++)re[u].applyMatrix4(Ne);let M=1,S=1,_=-1,$=-1;const G=(u,f)=>{M=Math.min(M,u),S=Math.min(S,f),_=Math.max(_,u),$=Math.max($,f)},A=.05;for(let u=0;u<N;u++){const f=re[u];if(f.w>=A){G(f.x/f.w,f.y/f.w);continue}for(let l=0;l<N;l++){const F=re[l],O=(A-f.w)/(F.w-f.w);F.w>=A&&G((f.x+O*(F.x-f.x))/A,(f.y+O*(F.y-f.y))/A)}}return M>=1||S>=1||_<=-1||$<=-1?null:[Math.max(-1,M),Math.max(-1,S),Math.min(1,_),Math.min(1,$)].map(u=>u/2+.5)}const bt=500;let H=[];function wt(e,a){const s=Mt(e);return H=H.filter(o=>a-o.time<bt&&a>=o.time),s&&H.push({place:s,time:a}),H.length?[0,1,2,3].map(o=>(o<2?Math.min:Math.max)(...H.map(t=>t.place[o]))):null}function zt(){H=[]}function Mt(e){const a=Ge.value,s=Math.max(a,ne),o=He(),t=o.length!==pe.length||o.some((r,c)=>Math.abs(r-pe[c])>.004);let n=null,m=!1;const i=r=>{r&&(n=n?[0,1,2,3].map(c=>(c<2?Math.min:Math.max)(n[c],r[c])):r)};for(let r=0;r<s;r++)(t||r>=a||r>=ne||xe.some(([d,h,y],x)=>y.some((w,b)=>Math.abs(d.value[h*r+b]-se[x][h*r+b])>w)))&&(m||Ne.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),m=!0,r<a&&i(Oe(We.value,Be.value,r)),r<ne&&i(Oe(se[0],se[1],r)));return n}function St(e,a,s,o,t,n,m){const[i,r]=[e[0]*t,e[1]*n].map(z=>Math.max(0,Math.floor(z)-2)),c=Math.min(t,Math.ceil(e[2]*t)+2)-i,d=Math.min(n,Math.ceil(e[3]*n)+2)-r;s.copy(a,!1);const h=s.projectionMatrix.elements,y=t/c,x=n/d;h[8]=y*(h[8]+(2*i+c)/t-1),h[9]=x*(h[9]+(2*r+d)/n-1),h[0]*=y,h[5]*=x,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();const{x:w,y:b}=P.value;P.value.x*=y,P.value.y*=x,o[0].viewport.set(i,r,c,d);for(const z of o)z.scissor.set(i,r,c,d),z.scissorTest=!0;try{m()}finally{P.value.x=w,P.value.y=b,o[0].viewport.set(0,0,t,n);for(const z of o)z.scissorTest=!1}}const ge=["castPose","castBody","castRoof"],Ee=()=>({count:0,top:-1e4,...Object.fromEntries(ge.map(e=>[e,j[e].value.slice()]))});function Dt(){const e={...j,trailRay:le.sunRay,goneCount:{value:0},goneTop:{value:-1e4},...Object.fromEntries(ge.map(o=>[o.replace("cast","gone"),{value:j[o].value.slice()}])),trailing:{value:!1},around:{value:[1,1]},toWorld:{value:new R}},a=o=>e[o.replace("cast","gone")],s=[Ee(),Ee()];return{uniforms:e,step(o){const t=j.castCount.value,n=s.shift();a("castCount").value=n.count;let m=n.count!==t;for(const i of ge){const r=j[i].value;a(i).value.set(n[i]);for(let c=0;c<4*Math.max(t,n.count);c++)m||(m=Math.abs(r[c]-n[i][c])>.001);n[i].set(r)}a("castTop").value=n.top,s.push(Object.assign(n,{count:t,top:j.castTop.value})),e.trailing.value=m,e.around.value=!V.value||Re()?[7,22]:Ve()?[7,1]:[1,1],e.toWorld.value.copy(o.matrixWorld)}}}const Ue=gt.replaceAll("sunRay","trailRay"),Ft=Ue.replace(/cast(?=Count|Top|Pose|Body|Roof)/g,"gone").replace("coachSun","goneSun"),kt=`
uniform highp vec3 trailRay;
uniform bool trailing;
uniform vec2 around;
uniform highp mat4 toWorld;
${Ue}
${Ft}

float notOlder(highp vec3 p){
if(p.y<max(castTop,goneTop)&&abs(coachSun(p)-goneSun(p))>.01)return 0.;
for(int i=0;i<max(castCount,goneCount);i++){
if(i<castCount&&i<goneCount&&distance(castPose[i],gonePose[i])<.001)continue;
vec4 at=i<castCount?castPose[i]:gonePose[i],body=i<castCount?castBody[i]:goneBody[i];
vec2 d=p.xz-at.xy,q=abs(mat2(at.z,at.w,-at.w,at.z)*d)-body.xy;
if(q.x<around.x&&q.y<around.y&&abs(p.y-body.z)<4.)return 5.;
}
return 99.;
}`,Ct=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Je=`uniform vec4 part;
bool newIn(vec2 uv,vec2 slack){return all(greaterThanEqual(uv,part.xy-slack))&&all(lessThan(uv,part.zw+slack));}`,Tt=`
precision highp float;
precision highp sampler2D;
uniform sampler2D frame,depths,glow,past;
uniform vec2 linearize,size,shift;
uniform bool still,valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${Pe}
${Je}
layout(location=0) out vec4 low;
layout(location=1) out vec4 high;
layout(location=2) out vec4 lit;
layout(location=3) out vec4 reach;
uniform sampler2D wide;
void main(){
ivec2 at=ivec2(gl_FragCoord.xy),last=ivec2(size)-1;
vec4 c=texelFetch(frame,at,0),lo=c,hi=c,sum=c;
float here=texelFetch(depths,at,0).r,near=here;

bool fresh=newIn(gl_FragCoord.xy/size,2./size);
if(!still||fresh)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
if(x==0&&y==0)continue;
ivec2 p=clamp(at+ivec2(x,y),ivec2(0),last);
vec4 d=texelFetch(frame,p,0);
lo=min(lo,d);hi=max(hi,d);sum+=d*.5;
if(x==0||y==0)near=min(near,texelFetch(depths,p,0).r);
}
vec2 uv=gl_FragCoord.xy/size,far=1./max(linearize.x*(2.*vec2(near,here)-1.)+linearize.y,vec2(1e-5));
vec4 around=nearby(glow,uv,1./size);
float away=far.y*length(rayOrigin+vec3(rayScale*(uv*2.-1.),0.));
vec3 haze=airAt(uv,away)+sunTint*farGlow(wide,uv,away).a;
#define LAID(c) lifted(shade(c,around),haze)
lit=vec4(LAID(c.rgb),c.a);

low=vec4(min(LAID(lo.rgb),lit.rgb),lo.a);
high=vec4(max(LAID(hi.rgb),lit.rgb),.5);



vec4 bare=vec4(around.rgb,0.),deep=vec4(around.rgb,min(.8,around.a*1.8+.04));
#define SHADED(c,near) lifted(shade(c,near),haze)
if(still&&fresh){
low.rgb=min(low.rgb,SHADED(lo.rgb,deep));
high.rgb=max(high.rgb,SHADED(hi.rgb,bare));
}
if(still&&fresh&&valid&&lo.a>.99){


const vec3 grey=vec3(.3,.59,.11);
vec2 mid=(vec2(at)+.5-shift)/size,d=.6/size,e=vec2(d.x,-d.y);
vec3 was=texture(past,mid+d).rgb+texture(past,mid-d).rgb+texture(past,mid+e).rgb+texture(past,mid-e).rgb;
float old=.25*dot(was,grey),least=dot(SHADED(sum.rgb*.2,deep),grey),most=dot(SHADED(sum.rgb*.2,bare),grey);
float change=(max(0.,least-old)-max(0.,old-most))/(.006+.12*dot(high.rgb-low.rgb,grey));
high.a=.5+.125*clamp(change,-4.,4.);
}
reach=vec4(log2(far),0.,1.);
}`,Ze=(e,a,s)=>`
${a} ${e}(vec2 uv,vec2 size){
vec2 p=uv*size-.5,f=fract(p),a=floor(p)+.5;
vec2 l=-.5*f*(1.-f)*(1.-f),r=-.5*f*f*(1.-f),mid=1.-l-r;
vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)/size;
  ${a} c=${s}(m)*mid.x*mid.y;
c+=${s}(vec2((a.x-1.)/size.x,m.y))*l.x*mid.y;
c+=${s}(vec2((a.x+2.)/size.x,m.y))*r.x*mid.y;
c+=${s}(vec2(m.x,(a.y-1.)/size.y))*l.y*mid.x;
c+=${s}(vec2(m.x,(a.y+2.)/size.y))*r.y*mid.x;
return c/(1.-(l.x+r.x)*(l.y+r.y));
}`,Ke=`
uniform sampler2D lit;
uniform vec2 size,sourceScale,shift;
vec4 drawn(vec2 uv){return texture2D(lit,clamp(uv,.5/size,1.-.5/size)*sourceScale);}
${Ze("between","vec4","drawn")}`,At=`
varying vec2 st;
uniform sampler2D low,high,past;
uniform highp sampler2D reach;
uniform highp mat4 toPast;
uniform highp vec2 rayScale;
uniform highp vec3 rayOrigin;
uniform vec2 shown;
uniform bool still,valid,complete;
${Je}
uniform float doubt,ripe,turn,tight;
uniform highp sampler2D depths;
uniform vec2 linearize;
${kt}
${Ke}
vec4 earlier(vec2 uv){return textureLod(past,uv,0.);}
${Ze("filtered","vec4","earlier")}
vec4 memory(vec2 q){return clamp(filtered(q,shown),0.,1.);}
float stir(vec2 uv){return texture2D(high,clamp(uv,.5/size,1.-.5/size)*sourceScale).a-.5;}

highp vec2 origin(highp float z){
highp vec4 old=toPast*vec4((rayOrigin+vec3(rayScale*(st*2.-1.),0.))*z,1.);
return old.w>0.?old.xy/old.w*.5+.5:vec2(-1.);
}
bool inside(vec2 q){return all(lessThan(abs(q-.5),vec2(.5)));}
void main(){
bool fresh=newIn(st,vec2(0.));
if(still&&!fresh){gl_FragColor=texelFetch(past,ivec2(gl_FragCoord.xy),0);return;}
vec2 p=st*size+shift;
ivec2 at=clamp(ivec2(p),ivec2(0),ivec2(size)-1);
vec4 now=texelFetch(lit,at,0);

float own=smoothstep(.01,.1,1.-now.a);
vec4 before=vec4(0.);
float sure=1.;
if(valid){
if(still)before=texelFetch(past,ivec2(gl_FragCoord.xy),0);
else{
vec2 z=exp2(texelFetch(reach,at,0).rg);
vec2 q=origin(z.x);
if(inside(q))before=memory(q);
if(z.y>z.x*1.05){


vec2 behind=origin(z.y),apart=(behind-q)*shown;
if(dot(apart,apart)>.09){
vec3 seen=between(st+shift/size,size).rgb;
vec4 other=inside(behind)?memory(behind):vec4(0.);
vec3 a=before.rgb-seen,b=other.rgb-seen;
float mine=dot(a,a)+1e-4,its=dot(b,b)+1e-4;
before=other.a<.1?before:before.a<.1?other:mix(before,other,mine/(mine+its));
sure=.35;
}
}
}
}



if(still&&complete&&own>.5&&before.a>.1){gl_FragColor=before;return;}
float level=before.a*3.;
float age=doubt*sure*(level<1.?level:level<2.?2.*level-1.:mix(3.,ripe,level-2.));
if(trailing){
highp float far=1./max(linearize.x*(2.*texelFetch(depths,at,0).r-1.)+linearize.y,1e-5);
vec2 seen=(vec2(at)+.5)/size;
age=min(age,notOlder((toWorld*vec4((rayOrigin+vec3(rayScale*(seen*2.-1.),0.))*far,1.)).xyz));
}

vec2 off=(vec2(at)+.5-p)*shown/size;
float weight=max(.02,exp(-tight*dot(off,off)));
vec3 c=now.rgb;
if(!fresh)weight*=.02;
vec4 least=texelFetch(low,at,0);
if(age<3.){

float young=1.-smoothstep(1.5,3.,age);
weight=max(weight,.35*young);
if(least.a>.99)c=mix(c,between(st+shift/size,size).rgb,young);
}
vec4 most=texelFetch(high,at,0);
vec3 a=least.rgb,b=most.rgb;
if(!still){

vec2 q=clamp(p/size,.5/size,1.-.5/size)*sourceScale;
a=texture2D(low,q).rgb;b=texture2D(high,q).rgb;
}
vec3 slack=(b-a)*(still?.5:.12)+.004;
vec3 kept=clamp(before.rgb,a-slack,b+slack);
vec3 lost=abs(kept-before.rgb);
age*=1.-smoothstep(.01,.2,max(lost.r,max(lost.g,lost.b)));
if(still){



vec2 mid=p/size,d=1.5/size,e=vec2(d.x,-d.y);
float change=stir(mid+d)+stir(mid-d)+stir(mid+e)+stir(mid-e);
if(own==0.)age*=1.-.9*smoothstep(.8,1.8,abs(change)*2.);
}
if(still)weight*=1.-own;else age*=1.-own;

c=age+weight>0.?mix(kept,c,weight/(age+weight)):now.rgb;
age+=weight;
level=age<1.?max(age,.7):age<3.?.5*age+.5:2.+min(1.,(age-3.)*.5);
if(own>.5)level=0.;

float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy+turn*5.588238,vec2(.06711056,.00583715))));
gl_FragColor=vec4(c+(noise-.5)/1023.,floor(level+noise)/3.);
}`,qt=`
varying vec2 st;
uniform sampler2D past,glow,wide;
uniform bool still;
${Ke}
${Pe}
vec3 kept(ivec2 p){return texelFetch(past,clamp(p,ivec2(0),textureSize(past,0)-1),0).rgb;}
void main(){
ivec2 at=ivec2(gl_FragCoord.xy);
vec4 here=texelFetch(past,at,0);
vec3 c=here.rgb;
vec3 n=kept(at+ivec2(0,1)),s=kept(at-ivec2(0,1)),e=kept(at+ivec2(1,0)),w=kept(at-ivec2(1,0));

vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));
vec3 slack=(hi-lo)*.1;
c=clamp(c+(still?.7:.5)*here.a*(c-.25*(n+s+e+w)),lo-slack,hi+slack);
float own=1.-drawn(st).a;
if(own>.008){


float solid=smoothstep(.008,.05,own);
vec3 now=between(st+shift/size*(1.-solid),size).rgb;
if(own<.16){



vec4 more=vec4(0.);
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
vec2 q=st+vec2(x,y)*2.5/size;
vec4 d=drawn(q+shift/size);
more+=step(.84,d.a)*vec4(d.rgb-texture2D(past,q).rgb,1.);
}
now=mix(here.rgb+more.rgb/max(more.a,1.),now,max(smoothstep(.08,.16,own),step(more.a,.5)));
}
c=mix(c,now,solid);
}
gl_FragColor=vec4(grade(c,texture2D(glow,st+shift/size),vec4(texture2D(wide,st).rgb,0.),vec3(0.)),1.);
}`;function Ie(e,a){let s=1,o=0;for(;e>0;e=Math.floor(e/a))o+=(s/=a)*(e%a);return o}const de=new WeakSet,Qe=({target:e})=>{e.removeEventListener("dispose",Qe),ye.delete(e),de.delete(e)},jt=["blending","blendSrc","blendDst","blendSrcAlpha","blendDstAlpha"];function ie(e,a=ye){var s,o;for(const t of a){de.has(t)||(de.add(t),t.addEventListener("dispose",Qe));const n=!!((s=t.defines)!=null&&s.MOVES);if(!(!n&&t.transparent))if(e){const{blending:m}=t,i=(o=t.userData).blend??(o.blend={});for(const r of jt)i[r]=t[r];(m===ke||m===et)&&(t.blendSrc=t.transparent?tt:oe,t.blendDst=t.transparent?m===ke?oe:Ce:ve,t.blending=at),t.blendSrcAlpha=n?ve:oe,t.blendDstAlpha=n?t.transparent?Ce:ve:oe}else t.userData.blend&&Object.assign(t,t.userData.blend)}}function Bt(e,a){if(ye.has(e)){ie(!0,[e]);try{a()}finally{ie(!1,[e])}}}function Ht(){const e=new ot;e.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));const a=new st,s=()=>new Te(1,1,{depthBuffer:!1,type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2"});let o=[s(),s()];const t=new Te(1,1,{count:4,depthBuffer:!1,minFilter:Ae,magFilter:Ae}),[n,m,i,r]=t.textures;for(const p of[i,n,m])p.minFilter=p.magFilter=nt;r.type=it,r.format=lt;const c=new R,d=new R,h=new R,y=new R,x=new qe,w=new ft;let b=!1,z,X,N,M=0,S=0,_=0,$=-1/0,G=0,A,u=!1;const f=Dt(),l={...f.uniforms,dayShare:le.dayMix,...pt,...ht,...Object.fromEntries(["frame","depths","glow","wide","past"].map(p=>[p,{value:null}])),...Object.fromEntries(Object.entries({low:n,high:m,lit:i,reach:r}).map(([p,g])=>[p,{value:g}])),linearize:{value:new B},size:{value:new B},shown:{value:new B},shift:{value:new B},sourceScale:{value:new B(1,1)},rayScale:{value:new B},rayOrigin:{value:new qe},toPast:{value:new R},still:{value:!1},valid:{value:!1},complete:{value:!1},part:{value:new Le(0,0,1,1)},doubt:{value:1},ripe:{value:1},tight:{value:2},turn:{value:0}};function F(p,g){const Y=new ct(e,new ut({uniforms:l,vertexShader:Ct,fragmentShader:p,depthTest:!1,depthWrite:!1,...g}));return Y.frustumCulled=!1,Y}const O=F(Tt,{glslVersion:vt,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}"}),U=F(At),J=F(qt);function Z(){b=!1}function K(p,g,Y,v,{width:ee,height:te,idle:k=0,maxAge:Xe=490,held:be=0,pan:E=0}){const ce=performance.now(),{width:ae,height:ue}=g.domElement;if(o[0].width!==ae||o[0].height!==ue){for(const L of o)L.setSize(ae,ue);Z()}d.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),(x.distanceToSquared(v.position)>2500||Math.abs(w.dot(v.quaternion))<.985)&&Z();const C=b&&c.equals(d),we=E||k?1:be<6?.75:v.position.y>=500?.71:1,Ye=be<6?1.5:1,T=Math.max(1,Math.round(ee*we)),W=Math.max(1,Math.round(te*we)),fe=z===V.value&&X===je()&&N===$e();(!C||!fe)&&(M=0),me.value.x+=Math.max(0,_e.value-_)*Math.min(1,M/20),_=_e.value,k&&!E&&(!C||M<=40)&&(k=0),k||zt();let D=k&&!E?wt(v,ce):null;D&&(D[2]-D[0])*(D[3]-D[1])>.4&&(k=0);const ze=ce-$,q=T===A&&(C?k&&u&&ze<Xe:E&&G<2&&ze<37);if(u=!!k,(!q||!C)&&(D=null),(!q||D)&&(xt(),f.step(v)),K.kept=!!(C&&q&&!D),q)G++;else{G=0,S++,$=ce;const L=32;l.shift.value.set(Ie(S%L+1,2)-.5,Ie(S%L+1,3)-.5)}l.part.value.fromArray(D??(q?[2,2,2,2]:[0,0,1,1])),A=T;const{x:Me,y:Se}=l.shift.value;l.toPast.value.copy(c).multiply(v.matrixWorld),l.still.value=C,l.tight.value=C?2:.7,l.valid.value=b,C&&fe&&!q&&M++,l.doubt.value=fe?1:.2,l.ripe.value=Math.min(64,5+M),l.complete.value=M>40,l.turn.value=S%64,l.size.value.set(T,W),l.shown.value.set(ae,ue),h.copy(v.projectionMatrix),y.copy(v.projectionMatrixInverse);const I=y.elements;l.rayScale.value.set(I[0],I[5]),l.rayOrigin.value.set(I[12],I[13],I[14]),l.linearize.value.set(I[11],I[15]),b=!1;try{const L=v.projectionMatrix.elements;L[8]-=2*Me/T,L[9]-=2*Se/W,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),P.value.set(2*Me/T,2*Se/W,0),me.value.y=S%64+1,ie(!0);let De;g.drawnShare=T/ae;try{De=p(g,Y,v,E||k,!0,T,W,{width:ee,height:te,turn:S%32,detail:Ye,part:D,renew:St},E?37:k?q?1/0:0:void 0,!!E)}finally{ie(!1),P.value.set(0,0,1),me.value.y=0,v.projectionMatrix.copy(h),v.projectionMatrixInverse.copy(y)}for(const Q of["frame","depths","glow","wide"])l[Q].value=De[Q].value;if(t.setSize(ee,te),t.viewport.set(0,0,T,W),l.sourceScale.value.set(T/ee,W/te),l.past.value=o[0].texture,g.setRenderTarget(t),g.render(O,a),!C||!q||D){const[Q,Fe]=o;l.past.value=Q.texture,g.setRenderTarget(Fe),g.render(U,a),o=[Fe,Q]}l.past.value=o[0].texture,g.setRenderTarget(null),g.render(J,a),b=!0}finally{g.setRenderTarget(null)}x.copy(v.position),w.copy(v.quaternion),c.copy(d),z=V.value,X=je(),N=$e()}return K.reset=Z,K.prepare=p=>Promise.all([he(p,[O],a,t),he(p,[U],a,o[0]),he(p,[J],a,null)]).then(()=>K),K}export{Bt as drawMarked,ie as markMoving,Ht as temporalCity};
