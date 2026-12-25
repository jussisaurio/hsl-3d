import{aW as fe,aS as qe,x as _e,z as O,Z as P,r as ue,aT as Ae,aa as Le,an as $e,cs as je,b as me,T as he,K as Oe,H as Te,ah as Ce,M as z,ac as Ee,a8 as Ie,g as pe,a9 as h,ct as Re,bS as Be}from"./core-DPoXBQoV.js";import{h as ze,s as Ge,b as de,i as ge,o as xe}from"./three-BqYlIVtz.js";import{aa as Pe,a9 as We,ab as Se}from"./index-B_fALibY.js";import{q as W,r as ye}from"./kauppatori-CMJ4VIjd.js";import"./fleet-buffers-Bp7ReJyp.js";import"./coach-BhTswhSt.js";import"./vehicle-datum-C_jyikIH.js";import"/hsl-3d/assets/data-b6466c9fd338a94e397331bb.js";import"./road-car-BxvHQ4fO.js";import"./carriage-materials-DtlQlsNx.js";const Ve=`
varying vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Ne=`
precision highp float;
precision highp sampler2D;
uniform sampler2D frame,depths,glow,past;
uniform vec2 linearize,size,shift;
uniform bool still,valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${Se}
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
}`,Fe=(o,a,e)=>`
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
}`,De=`
uniform sampler2D lit;
uniform vec2 size,sourceScale,shift;
vec4 drawn(vec2 uv){return texture2D(lit,clamp(uv,.5/size,1.-.5/size)*sourceScale);}
${Fe("between","vec4","drawn")}`,He=`
varying vec2 st;
uniform sampler2D low,high,past;
uniform highp sampler2D reach;
uniform highp mat4 toPast;
uniform highp vec2 rayScale;
uniform highp vec3 rayOrigin;
uniform vec2 shown;
uniform bool still,valid,fresh;
uniform float doubt,ripe,turn,tight;
${De}
vec4 earlier(vec2 uv){return textureLod(past,uv,0.);}
${Fe("filtered","vec4","earlier")}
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
}`,Ue=`
varying vec2 st;
uniform sampler2D past,glow,wide;
uniform bool still;
${De}
${Se}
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
}`;function be(o,a){let e=1,r=0;for(;o>0;o=Math.floor(o/a))r+=(e/=a)*(o%a);return r}const V=new WeakSet,Me=({target:o})=>{o.removeEventListener("dispose",Me),ze.delete(o),V.delete(o)};function we(o){var a;for(const e of ze){V.has(e)||(V.add(e),e.addEventListener("dispose",Me));const r=!!((a=e.defines)!=null&&a.MOVES);if(!(!r&&e.transparent))if(o){const{blending:n,blendSrc:S,blendDst:F,blendSrcAlpha:D,blendDstAlpha:p}=e;e.userData.blend={blending:n,blendSrc:S,blendDst:F,blendSrcAlpha:D,blendDstAlpha:p},(n===fe||n===qe)&&(e.blendSrc=e.transparent?_e:O,e.blendDst=e.transparent?n===fe?O:ue:P,e.blending=Ae),e.blendSrcAlpha=r?P:O,e.blendDstAlpha=r?e.transparent?ue:P:O}else e.userData.blend&&Object.assign(e,e.userData.blend)}}function ot(){const o=new Le;o.setAttribute("position",new $e([-1,-1,0,3,-1,0,-1,3,0],3));const a=new je,e=()=>new me(1,1,{depthBuffer:!1,type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2"});let r=[e(),e()];const n=new me(1,1,{count:4,depthBuffer:!1,minFilter:he,magFilter:he}),[S,F,D,p]=n.textures;for(const l of[D,S,F])l.minFilter=l.magFilter=Oe;p.type=Te,p.format=Ce;const T=new z,C=new z,N=new z,E=new z,H=new pe,U=new Re;let d=!1,g,Z,K,Q,M=0,x=0,J=-1/0,I=0,X;const t={dayShare:Ge.dayMix,...We,...Pe,...Object.fromEntries(["frame","depths","glow","wide","past"].map(l=>[l,{value:null}])),...Object.fromEntries(Object.entries({low:S,high:F,lit:D,reach:p}).map(([l,s])=>[l,{value:s}])),linearize:{value:new h},size:{value:new h},shown:{value:new h},shift:{value:new h},sourceScale:{value:new h(1,1)},rayScale:{value:new h},rayOrigin:{value:new pe},toPast:{value:new z},still:{value:!1},valid:{value:!1},fresh:{value:!0},doubt:{value:1},ripe:{value:1},tight:{value:2},turn:{value:0}};function R(l,s){const q=new Ee(o,new Ie({uniforms:t,vertexShader:Ve,fragmentShader:l,depthTest:!1,depthWrite:!1,...s}));return q.frustumCulled=!1,q}const Y=R(Ne,{glslVersion:Be,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}"}),ee=R(He),te=R(Ue);function y(){d=!1}function k(l,s,q,i,{width:_,height:A,idle:L=0,maxAge:ae=490,held:ie=0,pan:b=0}){const oe=performance.now();g!==s.domElement&&(g=s.domElement,g.addEventListener("webglcontextrestored",y),y());const $=g.width,B=g.height;if(r[0].width!==$||r[0].height!==B){for(const f of r)f.setSize($,B);y()}C.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),(H.distanceToSquared(i.position)>2500||Math.abs(U.dot(i.quaternion))<.985)&&y();const u=d&&T.equals(C),re=b||L?1:ie<6?.75:i.position.y>=500?.71:1,ke=ie<6?1.5:1,c=Math.max(1,Math.round(_*re)),m=Math.max(1,Math.round(A*re)),G=Z===de.value&&K===ge()&&Q===ye();(!u||!G)&&(M=0);const se=oe-J,j=c===X&&(u?L&&M>40&&se<ae:b&&I<2&&se<37);if(j)I++;else{I=0,x++,J=oe;const f=32;t.shift.value.set(be(x%f+1,2)-.5,be(x%f+1,3)-.5)}t.fresh.value=!j,X=c;const{x:le,y:ne}=t.shift.value;t.toPast.value.copy(T).multiply(i.matrixWorld),t.still.value=u,t.tight.value=u?2:.7,t.valid.value=d,u&&G&&!j&&M++,t.doubt.value=G?1:.2,t.ripe.value=Math.min(64,5+M),t.turn.value=x%64,t.size.value.set(c,m),t.shown.value.set($,B),N.copy(i.projectionMatrix),E.copy(i.projectionMatrixInverse);const v=E.elements;t.rayScale.value.set(v[0],v[5]),t.rayOrigin.value.set(v[12],v[13],v[14]),t.linearize.value.set(v[11],v[15]),d=!1;try{const f=i.projectionMatrix.elements;f[8]-=2*le/c,f[9]-=2*ne/m,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),xe.value.set(2*le/c,2*ne/m,0),we(!0);let ce;s.drawnShare=c/$;try{ce=l(s,q,i,b||L,!0,c,m,{width:_,height:A,turn:x%32,detail:ke},b?37:L?ae:void 0,!!b)}finally{we(!1),xe.value.set(0,0,1),i.projectionMatrix.copy(N),i.projectionMatrixInverse.copy(E)}for(const w of["frame","depths","glow","wide"])t[w].value=ce[w].value;if(n.setSize(_,A),n.viewport.set(0,0,c,m),t.sourceScale.value.set(c/_,m/A),t.past.value=r[0].texture,s.setRenderTarget(n),s.render(Y,a),!u||!j){const[w,ve]=r;t.past.value=w.texture,s.setRenderTarget(ve),s.render(ee,a),r=[ve,w]}t.past.value=r[0].texture,s.setRenderTarget(null),s.render(te,a),d=!0}finally{s.setRenderTarget(null)}H.copy(i.position),U.copy(i.quaternion),T.copy(C),Z=de.value,K=ge(),Q=ye()}return k.reset=y,k.prepare=l=>Promise.all([W(l,[Y],a,n),W(l,[ee],a,r[0]),W(l,[te],a,null)]).then(()=>k),k}export{we as markMoving,ot as temporalCity};
