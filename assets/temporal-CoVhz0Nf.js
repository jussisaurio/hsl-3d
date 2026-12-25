import{M as E,V as Re,aW as De,aS as tt,x as at,z as se,Z as ve,r as ke,aT as ot,aa as st,an as rt,cB as it,b as Ce,T as Te,K as nt,H as lt,ah as ct,ac as ut,a8 as ft,g as je,a9 as W,cy as vt,bS as mt}from"./core-BRgaDBVu.js";import{b as V,s as le,E as P,F as Ee,G as Pe,H as qe,j as me,w as _e}from"./three-SG1wqP_z.js";import{av as pt,ab as ht,aa as gt,bw as Ge}from"./index-BvlT9bly.js";import{S as A,T as dt,y as pe,U as Ae}from"./kauppatori-N6ATEdKt.js";import"./fleet-buffers-DwHHJqy_.js";import"./coach-BDmE-_2G.js";import"./vehicle-datum-B3h6v1bo.js";import"/hsl-3d/assets/data-27eefb2e083e9b9a3eeb734a.js";import"./portrait-sheet-BYQeQoC4.js";import"./face-shape-hNAYFYEM.js";const{coachCount:We,coachPose:Be,coachGrade:Ve,coachJoints:yt,tailPower:xt}=pt,ye=[[Be,4,[.005,.005,3e-4,3e-4]],[Ve,4,[.01,.005,3e-4,.001]],[yt,3,[.01,.001,.001]],[xt,1,[.01]]],ie=ye.map(([t])=>t.value.slice());let ne=-1,he=[];const Ne=()=>Array.from({length:A.castCount.value},(t,o)=>A.castRoof.value[4*o+2]);function bt(){ne=We.value,ye.forEach(([t],o)=>ie[o].set(t.value)),he=Ne()}const Ue=()=>!V.value||le.skyLight.value[1]<.86,He=new E,re=Array.from({length:32},()=>new Re);function Le(t,o,e){const[a,l,i,m]=t.subarray(4*e,4*e+4),[n,s,c]=o.subarray(4*e,4*e+3),y=1+Math.abs(c)*n,p=s-3-y,x=s+3.3+y;let b=0;const z=(u,f,j,r=0,q=0)=>{for(const H of[-u,u])for(const Z of[-f,j])for(const Y of[p,x])re[b++].set(a+i*H+m*Z+r,Y,l-m*H+i*Z+q,1)};z(4,n+2,n+2);const[w,g,X]=le.sunRay.value;if(V.value){const u=(x-p)/Math.max(.03,g);z(4,n+2,n+2,-w*u,-X*u),Ue()&&z(9,n+2,n+2)}(!V.value||Ee())&&z(9,n+22,n+8);const N=b;for(let u=0;u<b;u++)re[u].applyMatrix4(He);let L=1,M=1,S=-1,O=-1;const U=(u,f)=>{L=Math.min(L,u),M=Math.min(M,f),S=Math.max(S,u),O=Math.max(O,f)},k=.05;for(let u=0;u<N;u++){const f=re[u];if(f.w>=k){U(f.x/f.w,f.y/f.w);continue}for(let j=0;j<N;j++){const r=re[j],q=(k-f.w)/(r.w-f.w);r.w>=k&&U((f.x+q*(r.x-f.x))/k,(f.y+q*(r.y-f.y))/k)}}return L>=1||M>=1||S<=-1||O<=-1?null:[Math.max(-1,L),Math.max(-1,M),Math.min(1,S),Math.min(1,O)].map(u=>u/2+.5)}const wt=500;let B=[];function zt(t,o){const e=St(t);return B=B.filter(a=>o-a.time<wt&&o>=a.time),e&&B.push({place:e,time:o}),B.length?[0,1,2,3].map(a=>(a<2?Math.min:Math.max)(...B.map(l=>l.place[a]))):null}function Mt(){B=[]}function St(t){const o=We.value,e=Math.max(o,ne),a=Ne(),l=a.length!==he.length||a.some((s,c)=>Math.abs(s-he[c])>.004);let i=null,m=!1;const n=s=>{s&&(i=i?[0,1,2,3].map(c=>(c<2?Math.min:Math.max)(i[c],s[c])):s)};for(let s=0;s<e;s++)(l||s>=o||s>=ne||ye.some(([y,p,x],b)=>x.some((z,w)=>Math.abs(y.value[p*s+w]-ie[b][p*s+w])>z)))&&(m||He.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),m=!0,s<o&&n(Le(Be.value,Ve.value,s)),s<ne&&n(Le(ie[0],ie[1],s)));return i}function Ft(t,o,e,a,l,i,m){const[n,s]=[t[0]*l,t[1]*i].map(g=>Math.max(0,Math.floor(g)-2)),c=Math.min(l,Math.ceil(t[2]*l)+2)-n,y=Math.min(i,Math.ceil(t[3]*i)+2)-s;e.copy(o,!1);const p=e.projectionMatrix.elements,x=l/c,b=i/y;p[8]=x*(p[8]+(2*n+c)/l-1),p[9]=b*(p[9]+(2*s+y)/i-1),p[0]*=x,p[5]*=b,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();const{x:z,y:w}=P.value;P.value.x*=x,P.value.y*=b,a[0].viewport.set(n,s,c,y);for(const g of a)g.scissor.set(n,s,c,y),g.scissorTest=!0;try{m()}finally{P.value.x=z,P.value.y=w,a[0].viewport.set(0,0,l,i);for(const g of a)g.scissorTest=!1}}const ge=["castPose","castBody","castRoof"],Oe=()=>({count:0,top:-1e4,...Object.fromEntries(ge.map(t=>[t,A[t].value.slice()]))});function Dt(){const t={...A,trailRay:le.sunRay,goneCount:{value:0},goneTop:{value:-1e4},...Object.fromEntries(ge.map(a=>[a.replace("cast","gone"),{value:A[a].value.slice()}])),trailing:{value:!1},around:{value:[1,1]},toWorld:{value:new E}},o=a=>t[a.replace("cast","gone")],e=[Oe(),Oe()];return{uniforms:t,step(a){const l=A.castCount.value,i=e.shift();o("castCount").value=i.count;let m=i.count!==l;for(const n of ge){const s=A[n].value;o(n).value.set(i[n]);for(let c=0;c<4*Math.max(l,i.count);c++)m||(m=Math.abs(s[c]-i[n][c])>.001);i[n].set(s)}o("castTop").value=i.top,e.push(Object.assign(i,{count:l,top:A.castTop.value})),t.trailing.value=m,t.around.value=!V.value||Ee()?[7,22]:Ue()?[7,1]:[1,1],t.toWorld.value.copy(a.matrixWorld)}}}const Ze=dt.replaceAll("sunRay","trailRay"),kt=Ze.replace(/cast(?=Count|Top|Pose|Body|Roof)/g,"gone").replace("coachSun","goneSun"),Ct=`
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
bool newIn(vec2 uv,vec2 slack){return all(greaterThanEqual(uv,part.xy-slack))&&all(lessThan(uv,part.zw+slack));}`,jt=`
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
if(still&&fresh&&valid&&lo.a>.99){


const vec3 grey=vec3(.3,.59,.11);
vec2 mid=(vec2(at)+.5-shift)/size,d=.6/size,e=vec2(d.x,-d.y);
vec3 was=texture(past,mid+d).rgb+texture(past,mid-d).rgb+texture(past,mid+e).rgb+texture(past,mid-e).rgb;
float change=dot(LAID(sum.rgb*.2)-.25*was,grey)/(.006+.12*dot(high.rgb-low.rgb,grey));
high.a=.5+.125*clamp(change,-4.,4.);
}
reach=vec4(log2(far),0.,1.);
}`,Ke=(t,o,e)=>`
${o} ${t}(vec2 uv,vec2 size){
vec2 p=uv*size-.5,f=fract(p),a=floor(p)+.5;
vec2 l=-.5*f*(1.-f)*(1.-f),r=-.5*f*f*(1.-f),mid=1.-l-r;
vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)/size;
  ${o} c=${e}(m)*mid.x*mid.y;
c+=${e}(vec2((a.x-1.)/size.x,m.y))*l.x*mid.y;
c+=${e}(vec2((a.x+2.)/size.x,m.y))*r.x*mid.y;
c+=${e}(vec2(m.x,(a.y-1.)/size.y))*l.y*mid.x;
c+=${e}(vec2(m.x,(a.y+2.)/size.y))*r.y*mid.x;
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
}`;function $e(t,o){let e=1,a=0;for(;t>0;t=Math.floor(t/o))a+=(e/=o)*(t%o);return a}const de=new WeakSet,Xe=({target:t})=>{t.removeEventListener("dispose",Xe),Pe.delete(t),de.delete(t)};function Ie(t){var o;for(const e of Pe){de.has(e)||(de.add(e),e.addEventListener("dispose",Xe));const a=!!((o=e.defines)!=null&&o.MOVES);if(!(!a&&e.transparent))if(t){const{blending:l,blendSrc:i,blendDst:m,blendSrcAlpha:n,blendDstAlpha:s}=e;e.userData.blend={blending:l,blendSrc:i,blendDst:m,blendSrcAlpha:n,blendDstAlpha:s},(l===De||l===tt)&&(e.blendSrc=e.transparent?at:se,e.blendDst=e.transparent?l===De?se:ke:ve,e.blending=ot),e.blendSrcAlpha=a?ve:se,e.blendDstAlpha=a?e.transparent?ke:ve:se}else e.userData.blend&&Object.assign(e,e.userData.blend)}}function Bt(){const t=new st;t.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));const o=new it,e=()=>new Ce(1,1,{depthBuffer:!1,type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2"});let a=[e(),e()];const l=new Ce(1,1,{count:4,depthBuffer:!1,minFilter:Te,magFilter:Te}),[i,m,n,s]=l.textures;for(const d of[n,i,m])d.minFilter=d.magFilter=nt;s.type=lt,s.format=ct;const c=new E,y=new E,p=new E,x=new E,b=new je,z=new vt;let w=!1,g,X,N,L,M=0,S=0,O=0,U=-1/0,k=0,u,f=!1;const j=Dt(),r={...j.uniforms,dayShare:le.dayMix,...gt,...ht,...Object.fromEntries(["frame","depths","glow","wide","past"].map(d=>[d,{value:null}])),...Object.fromEntries(Object.entries({low:i,high:m,lit:n,reach:s}).map(([d,h])=>[d,{value:h}])),linearize:{value:new W},size:{value:new W},shown:{value:new W},shift:{value:new W},sourceScale:{value:new W(1,1)},rayScale:{value:new W},rayOrigin:{value:new je},toPast:{value:new E},still:{value:!1},valid:{value:!1},complete:{value:!1},part:{value:new Re(0,0,1,1)},doubt:{value:1},ripe:{value:1},tight:{value:2},turn:{value:0}};function q(d,h){const ee=new ut(t,new ft({uniforms:r,vertexShader:Tt,fragmentShader:d,depthTest:!1,depthWrite:!1,...h}));return ee.frustumCulled=!1,ee}const H=q(jt,{glslVersion:mt,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}"}),Z=q(qt),Y=q(_t);function J(){w=!1}function K(d,h,ee,v,{width:te,height:ae,idle:D=0,maxAge:Ye=490,held:xe=0,pan:$=0}){const ce=performance.now();g!==h.domElement&&(g=h.domElement,g.addEventListener("webglcontextrestored",J),J());const oe=g.width,ue=g.height;if(a[0].width!==oe||a[0].height!==ue){for(const R of a)R.setSize(oe,ue);J()}y.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),(b.distanceToSquared(v.position)>2500||Math.abs(z.dot(v.quaternion))<.985)&&J();const C=w&&c.equals(y),be=$||D?1:xe<6?.75:v.position.y>=500?.71:1,et=xe<6?1.5:1,T=Math.max(1,Math.round(te*be)),G=Math.max(1,Math.round(ae*be)),fe=X===V.value&&N===qe()&&L===Ae();(!C||!fe)&&(M=0),me.value.x+=Math.max(0,_e.value-O)*Math.min(1,M/20),O=_e.value,D&&!$&&(!C||M<=40)&&(D=0),D||Mt();let F=D&&!$?zt(v,ce):null;F&&(F[2]-F[0])*(F[3]-F[1])>.4&&(D=0);const we=ce-U,_=T===u&&(C?D&&f&&we<Ye:$&&k<2&&we<37);if(f=!!D,(!_||!C)&&(F=null),(!_||F)&&(bt(),j.step(v)),K.kept=!!(C&&_&&!F),_)k++;else{k=0,S++,U=ce;const R=32;r.shift.value.set($e(S%R+1,2)-.5,$e(S%R+1,3)-.5)}r.part.value.fromArray(F??(_?[2,2,2,2]:[0,0,1,1])),u=T;const{x:ze,y:Me}=r.shift.value;r.toPast.value.copy(c).multiply(v.matrixWorld),r.still.value=C,r.tight.value=C?2:.7,r.valid.value=w,C&&fe&&!_&&M++,r.doubt.value=fe?1:.2,r.ripe.value=Math.min(64,5+M),r.complete.value=M>40,r.turn.value=S%64,r.size.value.set(T,G),r.shown.value.set(oe,ue),p.copy(v.projectionMatrix),x.copy(v.projectionMatrixInverse);const I=x.elements;r.rayScale.value.set(I[0],I[5]),r.rayOrigin.value.set(I[12],I[13],I[14]),r.linearize.value.set(I[11],I[15]),w=!1;try{const R=v.projectionMatrix.elements;R[8]-=2*ze/T,R[9]-=2*Me/G,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),P.value.set(2*ze/T,2*Me/G,0),me.value.y=S%64+1,Ie(!0);let Se;h.drawnShare=T/oe;try{Se=d(h,ee,v,$||D,!0,T,G,{width:te,height:ae,turn:S%32,detail:et,part:F,renew:Ft},$?37:D?_?1/0:0:void 0,!!$)}finally{Ie(!1),P.value.set(0,0,1),me.value.y=0,v.projectionMatrix.copy(p),v.projectionMatrixInverse.copy(x)}for(const Q of["frame","depths","glow","wide"])r[Q].value=Se[Q].value;if(l.setSize(te,ae),l.viewport.set(0,0,T,G),r.sourceScale.value.set(T/te,G/ae),r.past.value=a[0].texture,h.setRenderTarget(l),h.render(H,o),!C||!_||F){const[Q,Fe]=a;r.past.value=Q.texture,h.setRenderTarget(Fe),h.render(Z,o),a=[Fe,Q]}r.past.value=a[0].texture,h.setRenderTarget(null),h.render(Y,o),w=!0}finally{h.setRenderTarget(null)}b.copy(v.position),z.copy(v.quaternion),c.copy(y),X=V.value,N=qe(),L=Ae()}return K.reset=J,K.prepare=d=>Promise.all([pe(d,[H],o,l),pe(d,[Z],o,a[0]),pe(d,[Y],o,null)]).then(()=>K),K}export{Ie as markMoving,Bt as temporalCity};
