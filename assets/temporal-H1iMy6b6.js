import{aW as me,aS as Le,x as je,z as $,Z as P,r as he,aT as Te,aa as $e,an as Oe,cs as Ce,b as pe,T as de,K as Ee,H as Ie,ah as Re,M as S,ac as Be,a8 as Ge,g as ge,a9 as p,ct as Pe,bS as We}from"./core-DPoXBQoV.js";import{h as De,s as Ve,b as xe,i as ye,j as W,w as be,o as we}from"./three-D27np0W2.js";import{aa as Ne,a9 as He,ab as Me}from"./index-CbhdJavN.js";import{q as V,r as ze}from"./kauppatori-CsaEIkZe.js";import"./fleet-buffers-B-eanUoG.js";import"./coach-BiUMDt1y.js";import"./vehicle-datum-DvWVyh1k.js";import"/hsl-3d/assets/data-e8387712fe794eb16c5a943d.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-CEh-HBKL.js";const Ue=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Ze=`
precision highp float;
precision highp sampler2D;
uniform sampler2D frame,depths,glow,past;
uniform vec2 linearize,size,shift;
uniform bool still,valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${Me}
layout(location=0) out vec4 low;
layout(location=1) out vec4 high;
layout(location=2) out vec4 lit;
layout(location=3) out vec4 reach;
uniform sampler2D wide;
void main(){
ivec2 at=ivec2(gl_FragCoord.xy),last=ivec2(size)-1;
vec4 c=texelFetch(frame,at,0),lo=c,hi=c,sum=c;
float here=texelFetch(depths,at,0).r,near=here;
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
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
if(still&&valid&&lo.a>.99){


const vec3 grey=vec3(.3,.59,.11);
vec2 mid=(vec2(at)+.5-shift)/size,d=.6/size,e=vec2(d.x,-d.y);
vec3 was=texture(past,mid+d).rgb+texture(past,mid-d).rgb+texture(past,mid+e).rgb+texture(past,mid-e).rgb;
float change=dot(LAID(sum.rgb*.2)-.25*was,grey)/(.006+.12*dot(high.rgb-low.rgb,grey));
high.a=.5+.125*clamp(change,-4.,4.);
}
reach=vec4(log2(far),0.,1.);
}`,ke=(o,a,e)=>`
${a} ${o}(vec2 uv,vec2 size){
vec2 p=uv*size-.5,f=fract(p),a=floor(p)+.5;
vec2 l=-.5*f*(1.-f)*(1.-f),r=-.5*f*f*(1.-f),mid=1.-l-r;
vec2 m=(a+(f*f*(3.-2.*f)-l)/mid)/size;
  ${a} c=${e}(m)*mid.x*mid.y;
c+=${e}(vec2((a.x-1.)/size.x,m.y))*l.x*mid.y;
c+=${e}(vec2((a.x+2.)/size.x,m.y))*r.x*mid.y;
c+=${e}(vec2(m.x,(a.y-1.)/size.y))*l.y*mid.x;
c+=${e}(vec2(m.x,(a.y+2.)/size.y))*r.y*mid.x;
return c/(1.-(l.x+r.x)*(l.y+r.y));
}`,qe=`
uniform sampler2D lit;
uniform vec2 size,sourceScale,shift;
vec4 drawn(vec2 uv){return texture2D(lit,clamp(uv,.5/size,1.-.5/size)*sourceScale);}
${ke("between","vec4","drawn")}`,Ke=`
varying vec2 st;
uniform sampler2D low,high,past;
uniform highp sampler2D reach;
uniform highp mat4 toPast;
uniform highp vec2 rayScale;
uniform highp vec3 rayOrigin;
uniform vec2 shown;
uniform bool still,valid,fresh;
uniform float doubt,ripe,turn,tight;
${qe}
vec4 earlier(vec2 uv){return textureLod(past,uv,0.);}
${ke("filtered","vec4","earlier")}
vec4 memory(vec2 q){return clamp(filtered(q,shown),0.,1.);}
float stir(vec2 uv){return texture2D(high,clamp(uv,.5/size,1.-.5/size)*sourceScale).a-.5;}

highp vec2 origin(highp float z){
highp vec4 old=toPast*vec4((rayOrigin+vec3(rayScale*(st*2.-1.),0.))*z,1.);
return old.w>0.?old.xy/old.w*.5+.5:vec2(-1.);
}
bool inside(vec2 q){return all(lessThan(abs(q-.5),vec2(.5)));}
void main(){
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

if(still&&own>0.&&before.a>.1){gl_FragColor=before;return;}
float level=before.a*3.;
float age=doubt*sure*(level<1.?level:level<2.?2.*level-1.:mix(3.,ripe,level-2.));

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
age*=1.-.9*smoothstep(.8,1.8,abs(change)*2.);
}
if(still)weight*=1.-own;else age*=1.-own;

c=age+weight>0.?mix(kept,c,weight/(age+weight)):now.rgb;
age+=weight;
level=age<1.?max(age,.7):age<3.?.5*age+.5:2.+min(1.,(age-3.)*.5);
if(own>.5)level=0.;

float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy+turn*5.588238,vec2(.06711056,.00583715))));
gl_FragColor=vec4(c+(noise-.5)/1023.,floor(level+noise)/3.);
}`,Qe=`
varying vec2 st;
uniform sampler2D past,glow,wide;
uniform bool still;
${qe}
${Me}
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
}`;function Se(o,a){let e=1,r=0;for(;o>0;o=Math.floor(o/a))r+=(e/=a)*(o%a);return r}const N=new WeakSet,_e=({target:o})=>{o.removeEventListener("dispose",_e),De.delete(o),N.delete(o)};function Fe(o){var a;for(const e of De){N.has(e)||(N.add(e),e.addEventListener("dispose",_e));const r=!!((a=e.defines)!=null&&a.MOVES);if(!(!r&&e.transparent))if(o){const{blending:n,blendSrc:F,blendDst:D,blendSrcAlpha:M,blendDstAlpha:d}=e;e.userData.blend={blending:n,blendSrc:F,blendDst:D,blendSrcAlpha:M,blendDstAlpha:d},(n===me||n===Le)&&(e.blendSrc=e.transparent?je:$,e.blendDst=e.transparent?n===me?$:he:P,e.blending=Te),e.blendSrcAlpha=r?P:$,e.blendDstAlpha=r?e.transparent?he:P:$}else e.userData.blend&&Object.assign(e,e.userData.blend)}}function lt(){const o=new $e;o.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));const a=new Ce,e=()=>new pe(1,1,{depthBuffer:!1,type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2"});let r=[e(),e()];const n=new pe(1,1,{count:4,depthBuffer:!1,minFilter:de,magFilter:de}),[F,D,M,d]=n.textures;for(const l of[M,F,D])l.minFilter=l.magFilter=Ee;d.type=Ie,d.format=Re;const O=new S,C=new S,H=new S,E=new S,U=new ge,Z=new Pe;let g=!1,x,K,Q,J,y=0,u=0,X=0,Y=-1/0,I=0,ee;const t={dayShare:Ve.dayMix,...He,...Ne,...Object.fromEntries(["frame","depths","glow","wide","past"].map(l=>[l,{value:null}])),...Object.fromEntries(Object.entries({low:F,high:D,lit:M,reach:d}).map(([l,s])=>[l,{value:s}])),linearize:{value:new p},size:{value:new p},shown:{value:new p},shift:{value:new p},sourceScale:{value:new p(1,1)},rayScale:{value:new p},rayOrigin:{value:new ge},toPast:{value:new S},still:{value:!1},valid:{value:!1},fresh:{value:!0},doubt:{value:1},ripe:{value:1},tight:{value:2},turn:{value:0}};function R(l,s){const q=new Be(o,new Ge({uniforms:t,vertexShader:Ue,fragmentShader:l,depthTest:!1,depthWrite:!1,...s}));return q.frustumCulled=!1,q}const te=R(Ze,{glslVersion:We,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}"}),ae=R(Ke),ie=R(Qe);function b(){g=!1}function k(l,s,q,i,{width:_,height:A,idle:L=0,maxAge:oe=490,held:re=0,pan:w=0}){const se=performance.now();x!==s.domElement&&(x=s.domElement,x.addEventListener("webglcontextrestored",b),b());const j=x.width,B=x.height;if(r[0].width!==j||r[0].height!==B){for(const f of r)f.setSize(j,B);b()}C.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),(U.distanceToSquared(i.position)>2500||Math.abs(Z.dot(i.quaternion))<.985)&&b();const m=g&&O.equals(C),le=w||L?1:re<6?.75:i.position.y>=500?.71:1,Ae=re<6?1.5:1,c=Math.max(1,Math.round(_*le)),h=Math.max(1,Math.round(A*le)),G=K===xe.value&&Q===ye()&&J===ze();(!m||!G)&&(y=0),W.value.x+=Math.max(0,be.value-X)*Math.min(1,y/20),X=be.value;const ne=se-Y,T=c===ee&&(m?L&&y>40&&ne<oe:w&&I<2&&ne<37);if(T)I++;else{I=0,u++,Y=se;const f=32;t.shift.value.set(Se(u%f+1,2)-.5,Se(u%f+1,3)-.5)}t.fresh.value=!T,ee=c;const{x:ce,y:ve}=t.shift.value;t.toPast.value.copy(O).multiply(i.matrixWorld),t.still.value=m,t.tight.value=m?2:.7,t.valid.value=g,m&&G&&!T&&y++,t.doubt.value=G?1:.2,t.ripe.value=Math.min(64,5+y),t.turn.value=u%64,t.size.value.set(c,h),t.shown.value.set(j,B),H.copy(i.projectionMatrix),E.copy(i.projectionMatrixInverse);const v=E.elements;t.rayScale.value.set(v[0],v[5]),t.rayOrigin.value.set(v[12],v[13],v[14]),t.linearize.value.set(v[11],v[15]),g=!1;try{const f=i.projectionMatrix.elements;f[8]-=2*ce/c,f[9]-=2*ve/h,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),we.value.set(2*ce/c,2*ve/h,0),W.value.y=u%64+1,Fe(!0);let fe;s.drawnShare=c/j;try{fe=l(s,q,i,w||L,!0,c,h,{width:_,height:A,turn:u%32,detail:Ae},w?37:L?oe:void 0,!!w)}finally{Fe(!1),we.value.set(0,0,1),W.value.y=0,i.projectionMatrix.copy(H),i.projectionMatrixInverse.copy(E)}for(const z of["frame","depths","glow","wide"])t[z].value=fe[z].value;if(n.setSize(_,A),n.viewport.set(0,0,c,h),t.sourceScale.value.set(c/_,h/A),t.past.value=r[0].texture,s.setRenderTarget(n),s.render(te,a),!m||!T){const[z,ue]=r;t.past.value=z.texture,s.setRenderTarget(ue),s.render(ae,a),r=[ue,z]}t.past.value=r[0].texture,s.setRenderTarget(null),s.render(ie,a),g=!0}finally{s.setRenderTarget(null)}U.copy(i.position),Z.copy(i.quaternion),O.copy(C),K=xe.value,Q=ye(),J=ze()}return k.reset=b,k.prepare=l=>Promise.all([V(l,[te],a,n),V(l,[ae],a,r[0]),V(l,[ie],a,null)]).then(()=>k),k}export{Fe as markMoving,lt as temporalCity};
