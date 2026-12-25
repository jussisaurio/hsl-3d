import{a8 as F,aa as q,cH as W,ab as j,ck as O,g as I,ac as E,a as G,M as A,V as _}from"./core-BkOVT5Ga.js";import{b as C,d as R,e as B,J as P}from"./kauppatori-C8aQz7XX.js";import{bf as T,bg as H,bh as U}from"./index-D1hIROYf.js";import{b as $}from"./three-B0yUZc18.js";import"/hsl-3d/assets/data-29208194f820db8bbc48b08b.js";import"./coach-_CHf2vE4.js";import"./fleet-buffers-D9Jdkqx0.js";import"./vehicle-datum-BI5ijPIe.js";import"./portrait-sheet-8mCUkxw9.js";import"./face-shape-hNAYFYEM.js";const re=r=>new F({uniforms:{daylight:$,...B,...r},vertexShader:`
uniform highp sampler2D landmarkFinishes;


attribute vec4 finish;
flat varying float finishId;
varying vec3 o, on;
varying vec2 dial;
varying vec3 baked;
void main() {
finishId=finish.x;
vec4 surface=texelFetch(landmarkFinishes,ivec2(int(finish.x+.5),0),0);
o = position; on = normal;


if(surface.w>6.5 && surface.w<8.5){
float nearWeight=1.-smoothstep(42.,95.,length(cameraPosition-(modelMatrix*vec4(position,1.)).xyz));
o.y+=nearWeight*uv.x;
if(uv.y==0.)on=mix(vec3(0.,.935,.355),normal,nearWeight);
}
dial = uv * 2. - 1.;
baked = finish.yzw/255.;
gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(o,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform vec4 hands;
uniform sampler2D grain;
    ${C}
${R}
uniform mat4 modelMatrix;
uniform highp sampler2D landmarkFinishes;
flat varying float finishId;
varying vec3 o, on;
varying vec2 dial;
varying vec3 baked;

float hand(vec2 dir, float len, float width, float aa) {
float d = length(dial - dir * clamp(dot(dial,dir),-.1,len));
return 1. - smoothstep(width-aa,width+aa,d);
}
float joint(float phase,float halfWidth,float footprint){
float w=max(.001,footprint);
float d=abs(fract(phase+.5)-.5);
float coverage=clamp((halfWidth+.5*w-d)/w,0.,min(1.,2.*halfWidth/w));
return mix(coverage,2.*halfWidth,smoothstep(.32,.85,w));
}
float blocks(vec2 coord,vec2 widths){
vec2 aa=fwidth(coord);
coord.x+=.5*mod(floor(coord.y),2.);
return max(joint(coord.x,widths.x,aa.x),joint(coord.y,widths.y,aa.y));
}
float cell(vec2 coord){
coord.x+=.5*mod(floor(coord.y),2.);
return textureLod(grain,(floor(coord)+.5)/256.,0.).r-.5;
}
void main(){
vec4 surface=texelFetch(landmarkFinishes,ivec2(int(finishId+.5),0),0);
vec3 n=mat3(modelMatrix)*on,p=(modelMatrix*vec4(o,1.)).xyz;
vec3 N=normalize(n),G=N,view=cameraPosition-p,V=normalize(view),L=sunVector,O=normalize(on);
float kind=surface.w,range=length(view),near=1.-smoothstep(35.,120.,range);
vec2 q=o.xz;

vec2 plane=abs(O.y)>.72?q:vec2(abs(O.x)>.72?o.z:abs(O.z)>.72?o.x:o.x*O.z-o.z*O.x+3.*atan(O.x,O.z),o.y);
float grit=texture2D(grain,plane/1.7).r-.5;
float flecks=texture2D(grain,plane/11.).r-.5;
float wear=texture2D(grain,plane/83.).r-.5;
float runoff=texture2D(grain,plane*vec2(.31,.011)).r-.5;
vec3 stone=surface.rgb;
float relief=0.,gloss=0.,sheen=0.;
if(kind<.5){
stone*=1.+.05*grit*near+.05*flecks+.06*wear+.09*runoff*(1.-abs(O.y));
}else if(kind<1.5){

stone*=1.+.12*flecks+.16*wear+.42*runoff*(1.-abs(O.y))+.1*grit*near;
stone=mix(stone,stone*vec3(.74,.68,.62),smoothstep(.12,.5,-flecks-wear));
gloss=.34; sheen=.16;
}else if(kind<2.5){
vec2 grid=plane*vec2(.78,1.62);
float seam=blocks(grid,vec2(.011,.02)),tone=cell(grid);
stone*=1.+.15*tone+.34*grit*near+.13*flecks+.12*wear+.12*runoff;
stone=mix(stone,stone*vec3(1.05,.97,.93),clamp(tone*2.,0.,1.));
stone*=1.-.5*seam;

relief=near*(-.012*seam+.006*grit+.004*flecks);
}else if(kind>10.5&&kind<11.5){

vec2 grid=plane*vec2(3.7,12.6);
float seam=blocks(grid,vec2(.03,.085)),tone=cell(grid);
float far=smoothstep(.3,1.,fwidth(grid.y));
stone*=1.+(.32*tone)*(1.-far)+.12*flecks+.16*wear+.1*runoff;
stone=mix(stone,vec3(.47,.42,.38),.55*seam);
relief=near*(-.007*seam+.002*grit);
}else if(kind>13.5&&kind<14.5){

vec2 axis=normalize(vec2(-O.z,O.x)+vec2(1e-4,0.));
float u=dot(q,axis)/.62,w=fwidth(u);
float seam=joint(u,.035,w),edge=joint(u-.06,.025,w);
float along=dot(q,vec2(axis.y,-axis.x));
float lap=joint(along/2.4+.37*floor(u),.008,fwidth(along)/2.4);
float sheet=textureLod(grain,vec2(floor(u)+.5,floor(along/2.4+.37*floor(u))+.5)/256.,0.).r-.5;

float aged=stone.r>.55?.3:1.;
stone*=1.+aged*(.2*sheet+.18*flecks+.22*wear+.2*(texture2D(grain,vec2(u*.11,along*.009)).r-.5));
stone*=1.-.3*seam+.2*edge-.22*lap;
gloss=.3; sheen=.14;
}else if(kind>8.5&&kind<9.5){
vec2 sheets=(dial+1.)*vec2(24.,6.),aa=fwidth(sheets);
float seam=joint(sheets.x,.03,aa.x),edge=joint(sheets.x-.05,.02,aa.x);
float overlap=joint(sheets.y+.5*mod(floor(sheets.x),2.),.016,aa.y);
float streak=texture2D(grain,sheets*vec2(.041,.0023)).r-.5;
float sheet=textureLod(grain,(floor(sheets+vec2(0.,.5*mod(floor(sheets.x),2.)))+.5)/256.,0.).r-.5;
stone*=1.+streak*.34+wear*.22+.16*sheet-.34*seam-.25*overlap+.24*edge;
gloss=.36; sheen=.2;
}else if(kind>15.5&&kind<16.5){

float along=(abs(on.z)>.8*length(on)?o.x:o.z)/.19,w=fwidth(along),board=floor(along);
float tone=textureLod(grain,vec2(board*1.37+.5,floor((o.y+board*1.7)*.21)+.5)/256.,0.).r-.5;
float fibre=texture2D(grain,vec2(along*.9,(o.y+o.x*.6)*.09)).r-.5;
stone*=1.+.3*tone*(1.-smoothstep(.4,1.4,w))+.16*fibre*near+.09*flecks+.13*wear;
stone*=1.-.62*joint(along,.045,w);
gloss=.12; sheen=.02;
}else if(kind>16.5){

vec3 face=abs(O);
vec2 r=face.y>max(face.x,face.z)?o.xz:face.x>face.z?o.zy:o.xy;
float big=texture2D(grain,r/29.).r-.5,mid=texture2D(grain,r.yx/7.3+.31).r-.5;
float crack=1.-smoothstep(.0,.035+fwidth(big),abs(big+.35*mid));
stone*=1.+.42*big+.26*mid+.3*grit*near+.12*flecks;
stone=mix(stone,stone*vec3(1.12,.95,.84),clamp(.5+2.*mid,0.,1.)*.5);
stone*=1.-.35*crack*near;
stone=mix(stone,vec3(.3,.35,.2),smoothstep(.55,.95,O.y)*smoothstep(.02,.22,mid+.5*big)*.6);
relief=near*(.03*big+.02*mid+.006*grit);
}else if(kind>11.5&&kind<12.5){
stone*=1.+.14*flecks+.1*grit*near;
gloss=1.; sheen=.8;
}
if(relief!=0.){

vec3 dx=dFdx(p),dy=dFdy(p),r1=cross(dy,N),r2=cross(N,dx);
float det=dot(dx,r1);
vec3 slope=sign(det)*(dFdx(relief)*r1+dFdy(relief)*r2);
N=normalize(max(abs(det),1e-9)*N-slope);
}
float facing=max(0.,dot(N,L));
float sun=facing>0.?facing*exposureAt(p,G,1.):0.;
float open=baked.x;


bool flight=kind>6.5&&kind<8.5;
if(flight)open=.45+.55*open;
vec3 ambient,light;

float graze=clamp(1.+1.4*(G.y-N.y),.4,1.7);
vec3 flood=mix(vec3(1.62,1.2,.74),vec3(1.36,1.33,1.24),baked.z)*baked.y*1.5*graze;
if(daylight){
ambient=mix(vec3(.66,.62,.56),vec3(.6,.69,.84),.5+.5*N.y)*(.24+.76*open);
light=ambient+vec3(.66,.55,.39)*sun;
}else{
ambient=vec3(.17,.215,.32)*(.75+.35*N.y)*(.3+.7*open);
light=ambient+flood;
#ifdef SNOW

if(flight)light+=vec3(.26,.28,.35)*open*(1.-max(0.,N.y));
#endif
}
vec3 col=stone*light;
if(gloss>0.){
vec3 ray=reflect(-V,N),H=normalize(L+V);
float fresnel=pow(1.-max(0.,dot(V,N)),4.);
vec3 env=horizonColor(ray)*(.3+.7*open);
float spec=pow(max(0.,dot(N,H)),mix(18.,70.,sheen));
if(kind>11.5&&kind<12.5){

vec3 warm=daylight?env*vec3(1.15,.83,.36)+vec3(.2,.13,.03):vec3(.12,.1,.07)+flood*vec3(.95,.66,.25);
col=mix(stone*light,warm*1.25,.6)+vec3(1.3,.98,.5)*spec*sun*2.2;
}else{
col=mix(col,env*mix(vec3(1.),stone*1.6,.6),(sheen*.55+.5*fresnel*gloss)*(daylight?1.:.6));
col+=vec3(.62,.6,.5)*spec*sun*gloss*1.5;
}
}
if(kind>9.5&&kind<10.5){
float r=length(dial);
float aa=max(.001,.5*length(fwidth(dial)));
float a=atan(dial.y,dial.x);
vec2 ticks=vec2(sin(a*6.)*r/6.,r-.84);
float bead=length(vec2(sin(a*30.)*r/30.,r-.973));
float minute=1.-smoothstep(.013-aa,.013+aa,bead);
float outline=1.-smoothstep(.104-aa,.104+aa,length(ticks));
float ring=1.-smoothstep(.012-aa,.012+aa,abs(r-.714));
float fill=1.-smoothstep(.088-aa,.088+aa,length(ticks));
float tick=1.-smoothstep(.024-aa,.024+aa,abs(ticks.x));
vec3 black=vec3(.042,.062,.07);
vec3 enamel=daylight?vec3(.91,.952,.96):vec3(1.,.817,.485)*1.24;
col=mix(col,black,.65*max(ring,outline));
col=mix(col,mix(enamel,black,tick),fill);
col+=vec3(.98,.77,.398)*minute*(1.-smoothstep(.02,.096,aa));
float h=dot(dial,hands.xy);
float m=dot(dial,hands.zw);
float wh=.053+.031*smoothstep(.15,.43,h)-.046*smoothstep(.43,.69,h);
float wm=.034+.021*smoothstep(.18,.67,m)-.038*smoothstep(.67,.91,m);
float border=max(hand(hands.xy,.665,wh+.028,aa), hand(hands.zw,.9,wm+.024,aa));
float core=max(hand(hands.xy,.665,wh,aa),hand(hands.zw,.9,wm,aa));
col=mix(col,black,max(border,1.-smoothstep(.117-aa,.117+aa,r)));
col=mix(col,enamel,max(core,1.-smoothstep(.068-aa,.068+aa,r)));
}else if(kind>6.5&&kind<8.5){
bool upper=kind>7.5;
float phase=upper?(q.y-28.79)/.42:(q.y-40.)*(36./17.);
float aa=fwidth(phase);
float nose=joint(phase,.045,aa);
float line=joint(phase-.118,.057,aa);
float joins=joint(q.x*.64+.5*mod(floor(phase),2.),.006,fwidth(q.x)*.64);
float slab=textureLod(grain,vec2(floor(q.x*.64+.5*mod(floor(phase),2.))+.5,floor(phase)+.5)/256.,0.).r-.5;
col*=.94-.24*nose+.105*line-.16*joins*(1.-smoothstep(.25,.68,aa));
col*=1.+.14*wear+.13*grit*near+.14*slab*(1.-smoothstep(.2,.6,aa));
if(!upper)col*=.72+.28*smoothstep(.0,3.8,31.43-abs(q.x));
}else if(kind>4.5&&kind<6.5){
if(kind>5.5){
float gutter=blocks(q*vec2(.82,1.58),vec2(.006,.011));
col*=1.-.33*gutter+.11*wear+.13*grit*near;
}else{
float jointMask=blocks(q*vec2(3.92,6.45),vec2(.029,.044));
vec2 grid=(q-vec2(0.,97.))/3.07;
vec2 w=fwidth(grid);
float stripe=max(joint(grid.x,.021,w.x),joint(grid.y,.021,w.y));
col*=.97-.32*jointMask+.14*stripe+.12*wear+.16*grit*near;
}
}else if(kind>3.5&&kind<4.5){

float aa = max(.001, .5*length(fwidth(dial)));
float r = length(dial);
float a = atan(dial.y,dial.x);
float marks = abs(sin(a * 6.)) * r / 6.;
float ink = (1.-smoothstep(.025-aa,.025+aa,marks))*smoothstep(.72-aa,.72+aa,r);
ink = max(ink,max(hand(hands.xy,.55,.047,aa), hand(hands.zw,.82,.029,aa)));
ink = max(ink,1.-smoothstep(.085-aa,.085+aa,r));
col = mix(daylight ? vec3(.93,.88,.77) : vec3(1.,.83,.47),vec3(.12,.13,.14),ink*(1.-smoothstep(.08,.33,aa)));
}else if(kind>14.5&&kind<15.5){

if(!daylight)col=stone*1.3;
}else if(kind>12.5&&kind<13.5){


float wall=1.-smoothstep(.5,.8,abs(O.y)),t=clamp(dial.y*.5+.5,0.,1.),across=plane.x/1.62;
float mullion=wall*max(joint(across,.03,fwidth(across)),joint(plane.y/3.1,.011,fwidth(plane.y)/3.1));

float inside=plane.x-3.*dot(V,normalize(vec3(O.z,0.,-O.x)+1e-4))/max(.25,abs(dot(V,N)));
float shelf=step(t,.2+.08*(textureLod(grain,vec2(floor(inside/2.6)+.5,7.5)/256.,0.).r-.5));
float spots=textureLod(grain,vec2(floor(inside/1.3)+.5,floor(t*7.)+.5)/256.,0.).r;
if(daylight){
vec3 room=mix(vec3(.17,.17,.16),vec3(.42,.41,.38),t)*(.45+.55*open);
room=mix(room,vec3(.21,.15,.1)*(.7+.6*spots),shelf*wall);
float fresnel=pow(1.-abs(dot(N,V)),3.);
col=mix(room,horizonColor(reflect(-V,N))*vec3(.9,.97,1.),.3+.6*fresnel)+vec3(.5,.45,.35)*pow(max(0.,dot(reflect(-V,N),L)),90.)*sun;

col=mix(col,vec3(.8,.82,.82)*light,wall*.8*smoothstep(.45,1.,t+.05*sin(plane.x*.21)));
col=mix(col,vec3(.62,.64,.64)*light,.75*mullion);
}else{
vec3 room=vec3(1.02,.83,.58)*(.42+.5*t+.16*(spots-.5));
room=mix(room,vec3(.5,.29,.14)*(.55+.9*spots),shelf*wall);
col=mix(room,vec3(.1,.09,.08),.8*mullion);
}
if(wall<.5){


vec2 grid=q/vec2(.95,2.4),aa=fwidth(grid);
float bars=max(joint(grid.x,.05,aa.x),joint(grid.y,.025,aa.y));
float lone=textureLod(grain,(floor(grid)+.5)/256.,0.).r-.5;
vec3 ray=reflect(-V,N);
float fresnel=.12+.88*pow(1.-clamp(dot(N,V),0.,1.),4.);
col=daylight?mix(vec3(.33,.40,.39)*light*(1.+.16*lone),mix(horizonColor(ray),skyZenith,clamp(ray.y,0.,1.)),.18+.6*fresnel):vec3(.30,.25,.18)*(1.+.3*lone);
col=mix(col,vec3(.50,.52,.51)*light,bars);
}
}else if(kind>2.5&&kind<3.5){
float angle=atan(N.x,N.z);
float rim=smoothstep(.7,1.,max(abs(dial.x),abs(dial.y)));
if(daylight){
vec3 reflection=reflect(-V,N);
float fresnel=pow(1.-abs(dot(N,V)),4.);
col=mix(vec3(.07,.1,.125),horizonColor(reflection),(.2+.55*fresnel)*(.35+.65*open));
col*=1.-.3*rim+.1*wear;
}else{
float bay=.62+.2*sin(7.*angle+floor(o.x*.24)*2.+floor(o.z*.24))+.12*cos(angle*3.+o.y);
float pool=smoothstep(-1.,.25,dial.y)*(1.-smoothstep(.4,.99,dial.y));
col=mix(vec3(.06,.09,.14),vec3(1.12,.66,.29),bay*(.5+.6*pool)*(1.-rim*.5));
}
}
#ifdef SNOW
if(kind<2.5||(kind>4.5&&kind<12.5)||(kind>13.5&&kind<14.5)||kind>15.5){


if(flight&&N.y<.6&&dial.y<0.){
float high=(dial.x+1.)*2.5,row=floor((o.z-28.)/.42);

float drift=texture2D(grain,vec2(o.x*.0061+row*.37,row*.193)).r-.5;
float lip=smoothstep(.38,.92,high+.5*drift);
N=normalize(mix(N,vec3(0.,1.,0.),.36+.56*lip));
}
col=snowOn(col,N,view);
}
#endif
gl_FragColor=vec4(airlight(view,col),1.);
}`});function J({far:r,stages:e=[]},f){let g=r;for(const s of e)s.cell<=2*f&&({range:g}=s);return g}const Y=new _,p=new O,M=new G,Z=new A,k=new Set,L=new Set;function se(r,e,f,g){const s=new q,{parts:c}=e;for(const[a,{array:n,itemSize:o,normalized:m,half:h}]of Object.entries(e.attributes))s.setAttribute(a,new(h?W:j)(n,o,m));s.setIndex(new j(e.index,1)),s.boundingSphere=new O(new I(...e.center),e.radius);const l=new E(s,f);l.name=c.map(({site:a})=>a).join(),l.rotation.y=e.yaw,l.position.set(e.x,e.y,e.z),l.layers.enable(1);const x=new Int32Array(c.length),d=new Int32Array(c.length);let i=0;l.clusters={refits:0,boxes:Float32Array.from(c.flatMap(({centre:a,radius:n})=>[...a.map(o=>o-n),...a.map(o=>o+n)]))},l.onBeforeRender=(a,n,o)=>{e.clock&&T(),M.setFromProjectionMatrix(Z.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),o.coordinateSystem,o.reversedDepth);const m=o.layers.mask===2,h=2/(a.getCurrentViewport(Y).w*o.projectionMatrix.elements[5]);i=0;for(let t=0;t<c.length;t++){const{site:S,centre:D,radius:b,near:z,coarse:V}=c[t];if(P(l,t)||e.outline&&k.has(S)||(p.center.fromArray(D).applyMatrix4(l.matrixWorld),p.radius=b,!M.intersectsSphere(p)))continue;const u=o.matrixWorld.elements,w=p.center,v=m?0:Math.hypot(u[12]-w.x,u[13]-w.y,u[14]-w.z),y=v>420?J(c[t],h*(v-b)):z,N=v>420?y[1]:m||v>260?V:z[1];i&&x[i-1]+d[i-1]===y[0]?d[i-1]+=N:(x[i]=y[0],d[i++]=N)}s.setDrawRange(x[0],i?d[0]:0)},l.onAfterRender=a=>{if(i<2||a.missed)return;const n=a.getContext(),o=e.index.BYTES_PER_ELEMENT,m=o>2?n.UNSIGNED_INT:n.UNSIGNED_SHORT;for(let t=1;t<i;t++)x[t]*=o;a.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n.TRIANGLES,d,1,m,x,1,i-1);let h=0;for(let t=1;t<i;t++)h+=d[t];a.info.update(h,n.TRIANGLES,1)};for(const{id:a}of g)(e.outline?L:k).add(a);return r.add(l),H(g),l}function fe(r,e){r.removeFromParent(),r.geometry.dispose();for(const{id:f}of e)k.delete(f);U(e.filter(({id:f})=>!L.has(f)))}export{J as farRange,re as monumentMaterial,se as raise,fe as raze};
