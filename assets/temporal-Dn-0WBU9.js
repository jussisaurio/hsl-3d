import{M as R,V as Re,aW as Ce,aS as tt,x as at,z as re,Z as me,r as Te,aT as ot,aa as rt,an as st,cC as it,b as Ae,T as qe,K as nt,H as lt,ah as ct,ac as ut,a8 as ft,g as _e,a9 as W,cz as vt,bS as mt}from"./core-DWkOksyo.js";import{b as H,s as ce,F as P,G as Pe,H as xe,I as je,k as he,w as Ee}from"./three-BgMn9ldl.js";import{ao as ht,ad as pt,ac as gt,bB as Ge}from"./index-BPfxA8Jh.js";import{Y as j,Z as dt,r as pe,_ as Oe}from"./kauppatori-B_GPhL9D.js";import"./fleet-buffers-BQ71bzTE.js";import"./coach-_CHf2vE4.js";import"./vehicle-datum-BI5ijPIe.js";import"/hsl-3d/assets/data-ec0e1d2f4fece604ac3e084c.js";import"./portrait-sheet-D_wfvQIm.js";import"./face-shape-hNAYFYEM.js";const{coachCount:We,coachPose:Be,coachGrade:He,coachJoints:yt,tailPower:xt}=ht,be=[[Be,4,[.005,.005,3e-4,3e-4]],[He,4,[.01,.005,3e-4,.001]],[yt,3,[.01,.001,.001]],[xt,1,[.01]]],ie=be.map(([t])=>t.value.slice());let ne=-1,ge=[];const Ve=()=>Array.from({length:j.castCount.value},(t,a)=>j.castRoof.value[4*a+2]);function bt(){ne=We.value,be.forEach(([t],a)=>ie[a].set(t.value)),ge=Ve()}const Ne=()=>!H.value||ce.skyLight.value[1]<.86,Ue=new R,se=Array.from({length:32},()=>new Re);function $e(t,a,r){const[e,l,s,m]=t.subarray(4*r,4*r+4),[n,o,c]=a.subarray(4*r,4*r+3),y=1+Math.abs(c)*n,h=o-3-y,x=o+3.3+y;let b=0;const z=(u,f,A,i=0,q=0)=>{for(const U of[-u,u])for(const Z of[-f,A])for(const X of[h,x])se[b++].set(e+s*U+m*Z+i,X,l-m*U+s*Z+q,1)};z(4,n+2,n+2);const[w,g,Y]=ce.sunRay.value;if(H.value){const u=(x-h)/Math.max(.03,g);z(4,n+2,n+2,-w*u,-Y*u),Ne()&&z(9,n+2,n+2)}(!H.value||Pe())&&z(9,n+22,n+8);const V=b;for(let u=0;u<b;u++)se[u].applyMatrix4(Ue);let E=1,M=1,S=-1,O=-1;const N=(u,f)=>{E=Math.min(E,u),M=Math.min(M,f),S=Math.max(S,u),O=Math.max(O,f)},k=.05;for(let u=0;u<V;u++){const f=se[u];if(f.w>=k){N(f.x/f.w,f.y/f.w);continue}for(let A=0;A<V;A++){const i=se[A],q=(k-f.w)/(i.w-f.w);i.w>=k&&N((f.x+q*(i.x-f.x))/k,(f.y+q*(i.y-f.y))/k)}}return E>=1||M>=1||S<=-1||O<=-1?null:[Math.max(-1,E),Math.max(-1,M),Math.min(1,S),Math.min(1,O)].map(u=>u/2+.5)}const wt=500;let B=[];function zt(t,a){const r=St(t);return B=B.filter(e=>a-e.time<wt&&a>=e.time),r&&B.push({place:r,time:a}),B.length?[0,1,2,3].map(e=>(e<2?Math.min:Math.max)(...B.map(l=>l.place[e]))):null}function Mt(){B=[]}function St(t){const a=We.value,r=Math.max(a,ne),e=Ve(),l=e.length!==ge.length||e.some((o,c)=>Math.abs(o-ge[c])>.004);let s=null,m=!1;const n=o=>{o&&(s=s?[0,1,2,3].map(c=>(c<2?Math.min:Math.max)(s[c],o[c])):o)};for(let o=0;o<r;o++)(l||o>=a||o>=ne||be.some(([y,h,x],b)=>x.some((z,w)=>Math.abs(y.value[h*o+w]-ie[b][h*o+w])>z)))&&(m||Ue.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),m=!0,o<a&&n($e(Be.value,He.value,o)),o<ne&&n($e(ie[0],ie[1],o)));return s}function Ft(t,a,r,e,l,s,m){const[n,o]=[t[0]*l,t[1]*s].map(g=>Math.max(0,Math.floor(g)-2)),c=Math.min(l,Math.ceil(t[2]*l)+2)-n,y=Math.min(s,Math.ceil(t[3]*s)+2)-o;r.copy(a,!1);const h=r.projectionMatrix.elements,x=l/c,b=s/y;h[8]=x*(h[8]+(2*n+c)/l-1),h[9]=b*(h[9]+(2*o+y)/s-1),h[0]*=x,h[5]*=b,r.projectionMatrixInverse.copy(r.projectionMatrix).invert();const{x:z,y:w}=P.value;P.value.x*=x,P.value.y*=b,e[0].viewport.set(n,o,c,y);for(const g of e)g.scissor.set(n,o,c,y),g.scissorTest=!0;try{m()}finally{P.value.x=z,P.value.y=w,e[0].viewport.set(0,0,l,s);for(const g of e)g.scissorTest=!1}}const de=["castPose","castBody","castRoof"],Ie=()=>({count:0,top:-1e4,...Object.fromEntries(de.map(t=>[t,j[t].value.slice()]))});function Dt(){const t={...j,trailRay:ce.sunRay,goneCount:{value:0},goneTop:{value:-1e4},...Object.fromEntries(de.map(e=>[e.replace("cast","gone"),{value:j[e].value.slice()}])),trailing:{value:!1},around:{value:[1,1]},toWorld:{value:new R}},a=e=>t[e.replace("cast","gone")],r=[Ie(),Ie()];return{uniforms:t,step(e){const l=j.castCount.value,s=r.shift();a("castCount").value=s.count;let m=s.count!==l;for(const n of de){const o=j[n].value;a(n).value.set(s[n]);for(let c=0;c<4*Math.max(l,s.count);c++)m||(m=Math.abs(o[c]-s[n][c])>.001);s[n].set(o)}a("castTop").value=s.top,r.push(Object.assign(s,{count:l,top:j.castTop.value})),t.trailing.value=m,t.around.value=!H.value||Pe()?[7,22]:Ne()?[7,1]:[1,1],t.toWorld.value.copy(e.matrixWorld)}}}const Ze=dt.replaceAll("sunRay","trailRay"),kt=Ze.replace(/cast(?=Count|Top|Pose|Body|Roof)/g,"gone").replace("coachSun","goneSun"),Ct=`
uniform highp vec3 trailRay;
uniform bool trailing;
uniform vec2 around;
uniform highp mat4 toWorld;
${Ze}
${kt}

float notOlder(highp vec3 p){
if(p.y<max(castTop,goneTop)&&abs(coachSun(p)-goneSun(p))>.01)return 0.;
for(int i=0;i<max(castCount,goneCount);i++){
if(i<castCount&&i<goneCount&&distance(castPose[i],gonePose[i])<.001)continue;
vec4 at=i<castCount?castPose[i]:gonePose[i],body=i<castCount?castBody[i]:goneBody[i];
vec2 d=p.xz-at.xy,q=abs(mat2(at.z,at.w,-at.w,at.z)*d)-body.xy;
if(q.x<around.x&&q.y<around.y&&abs(p.y-body.z)<4.)return 5.;
}
return 99.;
}`,Tt=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Je=`uniform vec4 part;
bool newIn(vec2 uv,vec2 slack){return all(greaterThanEqual(uv,part.xy-slack))&&all(lessThan(uv,part.zw+slack));}`,At=`
precision highp float;
precision highp sampler2D;
uniform sampler2D frame,depths,glow,past;
uniform vec2 linearize,size,shift;
uniform bool still,valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${Ge}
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
}`,Ke=(t,a,r)=>`
${a} ${t}(vec2 uv,vec2 size){
vec2 p=uv*size-.5,f=fract(p),a=floor(p)+.5;
vec2 l=-.5*f*(1.-f)*(1.-f),r=-.5*f*f*(1.-f),mid=1.-l-r;
vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)/size;
  ${a} c=${r}(m)*mid.x*mid.y;
c+=${r}(vec2((a.x-1.)/size.x,m.y))*l.x*mid.y;
c+=${r}(vec2((a.x+2.)/size.x,m.y))*r.x*mid.y;
c+=${r}(vec2(m.x,(a.y-1.)/size.y))*l.y*mid.x;
c+=${r}(vec2(m.x,(a.y+2.)/size.y))*r.y*mid.x;
return c/(1.-(l.x+r.x)*(l.y+r.y));
}`,Qe=`
uniform sampler2D lit;
uniform vec2 size,sourceScale,shift;
vec4 drawn(vec2 uv){return texture2D(lit,clamp(uv,.5/size,1.-.5/size)*sourceScale);}
${Ke("between","vec4","drawn")}`,qt=`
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
${Ct}
${Qe}
vec4 earlier(vec2 uv){return textureLod(past,uv,0.);}
${Ke("filtered","vec4","earlier")}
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
}`,_t=`
varying vec2 st;
uniform sampler2D past,glow,wide;
uniform bool still;
${Qe}
${Ge}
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
}`;function Le(t,a){let r=1,e=0;for(;t>0;t=Math.floor(t/a))e+=(r/=a)*(t%a);return e}const ye=new WeakSet,Ye=({target:t})=>{t.removeEventListener("dispose",Ye),xe.delete(t),ye.delete(t)};function le(t,a=xe){var r;for(const e of a){ye.has(e)||(ye.add(e),e.addEventListener("dispose",Ye));const l=!!((r=e.defines)!=null&&r.MOVES);if(!(!l&&e.transparent))if(t){const{blending:s,blendSrc:m,blendDst:n,blendSrcAlpha:o,blendDstAlpha:c}=e;e.userData.blend={blending:s,blendSrc:m,blendDst:n,blendSrcAlpha:o,blendDstAlpha:c},(s===Ce||s===tt)&&(e.blendSrc=e.transparent?at:re,e.blendDst=e.transparent?s===Ce?re:Te:me,e.blending=ot),e.blendSrcAlpha=l?me:re,e.blendDstAlpha=l?e.transparent?Te:me:re}else e.userData.blend&&Object.assign(e,e.userData.blend)}}function Bt(t,a){if(xe.has(t)){le(!0,[t]);try{a()}finally{le(!1,[t])}}}function Ht(){const t=new rt;t.setAttribute("position",new st([-1,-1,0,3,-1,0,-1,3,0],3));const a=new it,r=()=>new Ae(1,1,{depthBuffer:!1,type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2"});let e=[r(),r()];const l=new Ae(1,1,{count:4,depthBuffer:!1,minFilter:qe,magFilter:qe}),[s,m,n,o]=l.textures;for(const d of[n,s,m])d.minFilter=d.magFilter=nt;o.type=lt,o.format=ct;const c=new R,y=new R,h=new R,x=new R,b=new _e,z=new vt;let w=!1,g,Y,V,E,M=0,S=0,O=0,N=-1/0,k=0,u,f=!1;const A=Dt(),i={...A.uniforms,dayShare:ce.dayMix,...gt,...pt,...Object.fromEntries(["frame","depths","glow","wide","past"].map(d=>[d,{value:null}])),...Object.fromEntries(Object.entries({low:s,high:m,lit:n,reach:o}).map(([d,p])=>[d,{value:p}])),linearize:{value:new W},size:{value:new W},shown:{value:new W},shift:{value:new W},sourceScale:{value:new W(1,1)},rayScale:{value:new W},rayOrigin:{value:new _e},toPast:{value:new R},still:{value:!1},valid:{value:!1},complete:{value:!1},part:{value:new Re(0,0,1,1)},doubt:{value:1},ripe:{value:1},tight:{value:2},turn:{value:0}};function q(d,p){const ee=new ut(t,new ft({uniforms:i,vertexShader:Tt,fragmentShader:d,depthTest:!1,depthWrite:!1,...p}));return ee.frustumCulled=!1,ee}const U=q(At,{glslVersion:mt,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}"}),Z=q(qt),X=q(_t);function J(){w=!1}function K(d,p,ee,v,{width:te,height:ae,idle:D=0,maxAge:Xe=490,held:we=0,pan:$=0}){const ue=performance.now();g!==p.domElement&&(g=p.domElement,g.addEventListener("webglcontextrestored",J),J());const oe=g.width,fe=g.height;if(e[0].width!==oe||e[0].height!==fe){for(const L of e)L.setSize(oe,fe);J()}y.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),(b.distanceToSquared(v.position)>2500||Math.abs(z.dot(v.quaternion))<.985)&&J();const C=w&&c.equals(y),ze=$||D?1:we<6?.75:v.position.y>=500?.71:1,et=we<6?1.5:1,T=Math.max(1,Math.round(te*ze)),G=Math.max(1,Math.round(ae*ze)),ve=Y===H.value&&V===je()&&E===Oe();(!C||!ve)&&(M=0),he.value.x+=Math.max(0,Ee.value-O)*Math.min(1,M/20),O=Ee.value,D&&!$&&(!C||M<=40)&&(D=0),D||Mt();let F=D&&!$?zt(v,ue):null;F&&(F[2]-F[0])*(F[3]-F[1])>.4&&(D=0);const Me=ue-N,_=T===u&&(C?D&&f&&Me<Xe:$&&k<2&&Me<37);if(f=!!D,(!_||!C)&&(F=null),(!_||F)&&(bt(),A.step(v)),K.kept=!!(C&&_&&!F),_)k++;else{k=0,S++,N=ue;const L=32;i.shift.value.set(Le(S%L+1,2)-.5,Le(S%L+1,3)-.5)}i.part.value.fromArray(F??(_?[2,2,2,2]:[0,0,1,1])),u=T;const{x:Se,y:Fe}=i.shift.value;i.toPast.value.copy(c).multiply(v.matrixWorld),i.still.value=C,i.tight.value=C?2:.7,i.valid.value=w,C&&ve&&!_&&M++,i.doubt.value=ve?1:.2,i.ripe.value=Math.min(64,5+M),i.complete.value=M>40,i.turn.value=S%64,i.size.value.set(T,G),i.shown.value.set(oe,fe),h.copy(v.projectionMatrix),x.copy(v.projectionMatrixInverse);const I=x.elements;i.rayScale.value.set(I[0],I[5]),i.rayOrigin.value.set(I[12],I[13],I[14]),i.linearize.value.set(I[11],I[15]),w=!1;try{const L=v.projectionMatrix.elements;L[8]-=2*Se/T,L[9]-=2*Fe/G,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),P.value.set(2*Se/T,2*Fe/G,0),he.value.y=S%64+1,le(!0);let De;p.drawnShare=T/oe;try{De=d(p,ee,v,$||D,!0,T,G,{width:te,height:ae,turn:S%32,detail:et,part:F,renew:Ft},$?37:D?_?1/0:0:void 0,!!$)}finally{le(!1),P.value.set(0,0,1),he.value.y=0,v.projectionMatrix.copy(h),v.projectionMatrixInverse.copy(x)}for(const Q of["frame","depths","glow","wide"])i[Q].value=De[Q].value;if(l.setSize(te,ae),l.viewport.set(0,0,T,G),i.sourceScale.value.set(T/te,G/ae),i.past.value=e[0].texture,p.setRenderTarget(l),p.render(U,a),!C||!_||F){const[Q,ke]=e;i.past.value=Q.texture,p.setRenderTarget(ke),p.render(Z,a),e=[ke,Q]}i.past.value=e[0].texture,p.setRenderTarget(null),p.render(X,a),w=!0}finally{p.setRenderTarget(null)}b.copy(v.position),z.copy(v.quaternion),c.copy(y),Y=H.value,V=je(),E=Oe()}return K.reset=J,K.prepare=d=>Promise.all([pe(d,[U],a,l),pe(d,[Z],a,e[0]),pe(d,[X],a,null)]).then(()=>K),K}export{Bt as drawMarked,le as markMoving,Ht as temporalCity};
