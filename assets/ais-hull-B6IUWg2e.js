import{a8 as u0,D as m0}from"./core-DWkOksyo.js";import{b as b0}from"./three-D0BUVBJE.js";import{b as h0}from"./kauppatori-gpjJDfpT.js";const i0=[[.085,.17,.27],[.1,.235,.32],[.42,.095,.085],[.085,.1,.115],[.07,.215,.175],[.13,.155,.36],[.25,.075,.085]],j0=u=>i0[(Math.imul(u,2654435761)>>>12)%i0.length];function F0(){return new u0({defines:{MOVES:1},side:m0,uniforms:{daylight:b0},vertexShader:`
attribute vec4 finish;
varying vec3 p,local;
flat varying vec3 paint;
flat varying float kind;
void main(){
local=position;
kind=finish.a;
paint=kind==5.?instanceColor:finish.rgb/255.;
vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
p=world.xyz;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform bool daylight;
    ${h0}
varying vec3 p,local;
flat varying vec3 paint;
flat varying float kind;
float line(float u,float w,float a){return (1.-smoothstep(w,w+a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.2,.9,a));}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
vec3 view=cameraPosition-p;
vec3 ray=normalize(view);
if(dot(n,ray)<0.)n=-n;
float sun=daylight?max(0.,dot(n,sunVector)):0.;
sunHit=sunUsed=sun;

vec3 fill=daylight?vec3(.54,.61,.69)+.15*n.y+vec3(.03,.06,.06)*max(0.,-n.y):vec3(.155,.215,.33)+.07*n.y;
vec3 light=fill+vec3(.62,.54,.42)*sun;
vec3 c=paint;

vec3 wall=abs(cross(dFdx(local),dFdy(local)));
float u=wall.x>wall.z?local.z:local.x;
float a=fwidth(u)+.0001, b=fwidth(local.y)+.0001;
float gloss=.0;
if(kind==3.){
gl_FragColor=vec4(airlight(view,daylight?paint*.92:paint*1.15),1.);
return;
}
if(kind==4.){
c*=1.-.19*step(.6,fract(u*4.))*(1.-smoothstep(.06,.18,a));
c*=.77+.23*smoothstep(.03,.12,fract((local.y-10.4)/2.6));
c*=1.-.45*line(u/12.05,.004,a/12.);
}else if(kind==5.||kind==10.){

c*=1.-.10*max(line(u/7.2,.004,a/7.2),line(local.y/2.4,.012,b/2.4));
float streak=fract(sin(floor(u*1.7)*12.9898)*43758.5453);
c=mix(c,vec3(.36,.21,.13),.20*smoothstep(.86,1.,streak)*smoothstep(0.,2.5,local.y)*(1.-smoothstep(.2,.7,a)));
gloss=.55;
}else if(kind==7.){
c*=1.-.24*line(local.x*3.2,.05,fwidth(local.x)*3.2);
}else if(kind==11.){
c*=.8+.35*n.y;
}
bool wide=kind==9.;
if(kind==1.||kind==2.||kind==6.||kind==8.||kind==9.||kind==12.){

vec2 row=kind==8.?vec2(1.68,1.78):kind==12.?vec2(2.5,2.45):vec2(3.,10.);
float bay=kind==1.?1.5:kind==8.?1.42:kind==12.?1.7:wide?3.1:2.4;
vec2 st=vec2(u/bay,(local.y-row.y)/row.x);
vec2 at=fract(st), cell=abs(at-.5);
vec2 blur=min(vec2(.49),.5*vec2(a/bay,b/row.x)+.001);

vec2 room=vec2(floor(st.x),kind==1.?floor(local.y/9.):floor(st.y));
float rnd=fract(52.982*fract(dot(room,vec2(.06711,.005837))+.37));
float home=fract(rnd*7.31);
vec3 mirror=reflect(-ray,n);
float fresnel=.06+.94*pow(1.-max(0.,dot(ray,n)),5.);
vec3 sky=daylight?mix(horizonColor(mirror),skyZenith,smoothstep(0.,.8,mirror.y))*mix(.35,1.,smoothstep(-.25,.05,mirror.y)):horizonColor(mirror);
vec3 pane=mix((daylight?vec3(.055,.085,.10)*skyLight:vec3(.02,.028,.045))*(.7+.6*rnd),sky,min(.8,fresnel+.16));
float lit=daylight?0.:step(kind==1.?.18:wide?.52:.44,rnd);
vec3 lamplight=mix(vec3(1.,.66,.34),vec3(1.,.86,.64),home)*(.62+.38*home);
pane+=lamplight*lit;
if(wide){

float slab=1.-smoothstep(.075-blur.y,.075+blur.y,at.y);
float party=smoothstep(.455-blur.x,.455+blur.x,cell.x);
float front=1.-smoothstep(.40-blur.y,.40+blur.y,at.y);
float rim=(1.-smoothstep(.012,.012+2.*blur.y,abs(at.y-.41)))*(1.-smoothstep(.05,.3,blur.y));
float shade=mix(.34,.62,smoothstep(.95,.3,at.y));
vec3 inside=mix(c*shade*light,pane,(1.-smoothstep(.30-blur.x,.30+blur.x,abs(at.x-.44)))*(1.-smoothstep(.78-blur.y,.78+blur.y,at.y)));
vec3 balustrade=mix(inside,sky*vec3(.72,.86,.88)+vec3(.02,.05,.05),daylight?.42:.12);
vec3 cabin=mix(inside,balustrade,front);
cabin=mix(cabin,c*light,max(rim*.8,max(slab,party)));
c=cabin;
}else{
float mask=kind==1.?1.-smoothstep(.465-blur.x,.465+blur.x,cell.x):
kind==2.?1.-smoothstep(.15-blur.x,.15+blur.x,length(cell*vec2(bay,row.x)/2.6)):
(1.-smoothstep(.27-blur.x,.27+blur.x,cell.x))*(1.-smoothstep(.24-blur.y,.24+blur.y,cell.y));

if(kind!=2.&&kind!=1.){
float edge=max(cell.x-.27,cell.y-.24), w=max(blur.x,blur.y);
c*=.80+.20*smoothstep(-w,.045+w,edge);
}
c=mix(c*light,pane,mask);
}

if(!daylight)c+=paint*vec3(.10,.064,.030);
}else c*=light;
if(gloss>0.){
vec3 mirror=reflect(-ray,n);
float f=pow(1.-max(0.,dot(ray,n)),5.)*gloss;
c=mix(c,horizonColor(mirror)*(daylight?.8:1.),f);
if(daylight)c+=vec3(1.,.93,.8)*sunLight*pow(max(0.,dot(mirror,sunVector)),60.)*.35;
}

float splash=smoothstep(.05,1.1,p.y+.22*sin(u*1.7+p.y));
c*=mix(vec3(.40,.47,.43),vec3(1.),splash);
gl_FragColor=vec4(airlight(view,c),1.);
}`})}const y0={ropax:[200,30],liner:[190,32],coaster:[100,15],cargo:[160,25],tanker:[160,25],tug:[30,11],boat:[32,8],pilot:[16,5],fast:[40,11],launch:[28,7],cabin:[9,3],covered:[9,3],sail:[26,6],utility:[75,16]},g0={ropax:10,coaster:6.4,boat:2.3,pilot:1.7,fast:3.4,liner:10,cargo:9,tanker:9,tug:2.45,launch:1.75,cabin:1.15,covered:1.15,sail:1.45,utility:5.8},a=15723744,C=11780032,S=7305852,V=7634557,D=5861482,p=1385520,H=1776927,U=9189164,j=15430194,_=9732970,F=2178386,q=16770754,x0={ship:[[-.5,.002,.82,.3],[-.485,.17,.6,.27],[-.46,.38,.45,.22],[-.425,.62,.3,.15],[-.37,.84,.17,.07],[-.3,.96,.07,.02],[-.21,1,.02,0],[.26,1,.02,0],[.41,.97,.07,0],[.474,.93,.16,0],[.5,.86,.24,0]],tug:[[-.5,.3,.55,.75],[-.485,.5,.45,.7],[-.45,.7,.34,.6],[-.39,.88,.2,.45],[-.3,.98,.1,.25],[-.18,1,.05,.08],[0,1,.04,-.08],[.25,1,.05,-.16],[.41,.94,.09,-.14],[.474,.8,.15,-.12],[.5,.58,.22,-.1]],ferry:[[-.5,.03,.6,.2],[-.488,.26,.62,.19],[-.465,.52,.52,.16],[-.43,.76,.36,.11],[-.38,.92,.2,.05],[-.31,.99,.08,.01],[-.22,1,.02,0],[.26,1,.01,0],[.41,.99,.03,0],[.474,.97,.08,0],[.5,.95,.12,0]],yacht:[[-.5,.002,.9,.42],[-.47,.17,.62,.38],[-.42,.37,.46,.32],[-.34,.62,.32,.22],[-.24,.83,.22,.12],[-.12,.96,.14,.05],[0,1,.1,.01],[.2,.99,.1,0],[.36,.92,.14,.03],[.46,.8,.2,.06],[.5,.7,.26,.08]]},v0=[0,3,5,8,10];function z0(u,y){const[X,B]=y0[u],p0=g0[u],O=[],Y=[],K=[];let N=0;function o0([o,t,r],c,f){t>N&&(N=t),O.push(o,t,r),Y.push(c>>16,c>>8&255,c&255,f)}function k(o,t,r,c,f,n=0){const l=O.length/3;for(const s of[o,t,r,c])o0(s,f,n);K.push(l,l+1,l+2,l,l+2,l+3)}function Q(o,t,r,c,f=0){const n=O.length/3;for(const l of[o,t,r])o0(l,c,f);K.push(n,n+1,n+2)}function e(o,t,r,c,f,n,l=0,{x:s=0,rake:x=0,stern:h=0,taper:m=0,ends:A=l,roof:I=V,flat:$=0}={}){const c0=(P,E,n0,J)=>[[s-J,P,E],[s+J,P,E],[s+J,P,n0],[s-J,P,n0]],l0=c0(o,r,c,f/2),W=c0(t,r+x,c-h,f/2-m);for(let P=0;P<4;P++){const E=(P+1)%4;k(l0[P],l0[E],W[E],W[P],n,P%2?l:A)}k(...W,I,$)}const d=(o,t,r,c,f,n,l,s=0)=>e(t,t+f,r-n/2,r+n/2,c,l,s,{x:o,roof:l,flat:s===3?3:0});function v(o,t,r,c,f=0){const l=Math.abs(o[1]-t[1])<.6*Math.hypot(o[0]-t[0],o[2]-t[2])?[0,r,0]:Math.abs(o[0]-t[0])>Math.abs(o[2]-t[2])?[0,0,r]:[r*.7,0,r*.7],s=(x,h)=>x.map((m,A)=>m+h*l[A]);k(s(o,-1),s(t,-1),s(t,1),s(o,1),c,f)}function i(o,t,r){for(let c=1;c<o.length;c++){const f=o[c-1],n=o[c],l=Math.ceil(Math.hypot(f[0]-n[0],f[2]-n[2])/r),s=(x,h)=>f.map((m,A)=>m+x*(n[A]-m)+(A===1?h*t:0));for(const x of[.5,.97])v(s(0,x),s(1,x),.033*t,a);for(let x=0;x<l;x++)v(s(x/l,0),s(x/l,1),.03*t,C)}}function b(o,t,r,c,f,n,l=c,s=0,x=y?10:5){const h=(m,A,I)=>{const $=2*Math.PI*m/x;return[o+I*Math.cos($),t+A*f,r+I*Math.sin($)]};for(let m=0;m<x;m++)l>0?(k(h(m,0,c),h(m+1,0,c),h(m+1,1,l),h(m,1,l),n,s),Q([o,t+f,r],h(m,1,l),h(m+1,1,l),n,s)):Q(h(m,0,c),h(m+1,0,c),[o,t+f,r],n,s)}function t0(o,t,r,c,f){const l=(s,x,h)=>{const m=2*Math.PI*s/10;return[o*(t+h),r+x*Math.sin(m),c+x*Math.cos(m)]};for(let s=0;s<10;s++)k(l(s,f,0),l(s+1,f,0),l(s+1,f*.92,f*.42),l(s,f*.92,f*.42),H,11),k(l(s,f*.92,f*.42),l(s+1,f*.92,f*.42),l(s+1,f*.5,f*.36),l(s,f*.5,f*.36),2895665,11)}function e0(o,t,r,c){const f=(x,h,m)=>[[-.45,-1],[.45,-1],[1,-.7],[1,.7],[.45,1],[-.45,1],[-1,.7],[-1,-.7]].map(([A,I])=>[o*t+x*A,r+h,c+m*I]),n=f(.55,0,4.4),l=f(1.15,1.15,5.2),s=f(.7,2.25,4);for(let x=0;x<8;x++){const h=(x+1)%8;k(n[x],n[h],l[h],l[x],a),k(l[x],l[h],s[h],s[x],j)}k(s[0],s[1],s[4],s[5],16751175),k(s[1],s[2],s[3],s[4],16751175),k(s[5],s[6],s[7],s[0],16751175);for(const x of[-3.4,3.4])v([o*(t-1.4),r+3.3,c+x],[o*(t+.2),r+2.2,c+x],.16,C)}function M(o,t,r,c=.2){const f=.018*r;if(e(t,t+r,o-f*1.6,o+f*1.6,f*3,a,0,{taper:f*.8,rake:f,stern:f,roof:a}),d(0,t+r,o,.05*r,.035*r,.05*r,q,3),!!y){for(const[n,l]of[[.42,1],[.66,.7],[.84,.4]])d(0,t+n*r,o,c*r*l*2,.018*r,.03*r,a);d(0,t+.42*r,o-.08*r,.05*r,.05*r,.05*r,C),d(0,t+.47*r,o-.08*r,.24*r,.022*r,.03*r,16185074)}}const L=(o,t,r,c)=>{for(const f of[-1,1])d(f*o,t,r,c,c,c*1.6,f<0?16726048:4390811,3)},R=u==="tug"?"tug":u==="ropax"?"ferry":/launch|sail|boat|pilot|cabin|covered/.test(u)?"yacht":"ship",G=y?x0[R]:v0.map(o=>x0[R][o]),w=(o,t,r,c=0)=>{const[f,n,l,s]=G[o],x=1-l*(1-r)**1.4-(r<0?.09*r*r*4:0);return[t*(n*B*.5*x+c),p0*r*(r>0?1+s*r:1),X*(f-f*.064*(1-r)*l)]},T=/liner|sail|boat|fast|cabin|covered/.test(u),r0=T?a:p,a0=T?10:5,f0={liner:[[-.5,.07,U,10],[.07,.13,p,0],[.13,.34,a,10],[.34,.52,p,5],[.52,.76,a,10],[.76,1,a,2]],ropax:[[-.5,.07,U,10],[.07,.11,a,0],[.11,.5,p,5],[.5,.56,a,0],[.56,.78,a,10],[.78,1,a,2]],boat:[[-.5,.1,U,10],[.1,.3,p,5],[.3,.62,a,10],[.62,1,a,10]],pilot:[[-.5,.1,U,10],[.1,.5,p,5],[.5,.66,a,0],[.66,1,H,11]],fast:[[-.5,.05,p,0],[.05,.4,a,10],[.4,.62,p,5],[.62,1,a,10]],tug:[[-.5,.1,U,10],[.1,.2,a,0],[.2,.8,p,5],[.8,1,H,11]]}[u]??[[-.5,.08,U,10],[.08,.17,T?2574947:a,0],[.17,.6,r0,a0],[.6,1,r0,a0]],s0=y?f0:f0.slice(1).map((o,t)=>t?o:[-.5,o[1],U,0]),d0=u==="launch"||u==="sail"?_:/liner|ropax/.test(u)?D:V;for(let o=1;o<G.length;o++){for(const t of[-1,1]){for(const[r,c,f,n]of s0)k(w(o-1,t,r),w(o,t,r),w(o,t,c),w(o-1,t,c),f,n);if(y&&!/liner|ropax|fast/.test(u)){const r=[[.82,0],[.86,.012*B],[.93,.012*B],[.97,0]],c=(f,[n,l])=>w(f,t,n,Math.min(l,.505*B-Math.abs(w(f,1,n)[0])));for(let f=1;f<4;f++)k(c(o-1,r[f-1]),c(o,r[f-1]),c(o,r[f]),c(o-1,r[f]),u==="sail"?_:H,11)}}k(w(o-1,-1,1),w(o-1,1,1),w(o,1,1),w(o,-1,1),d0,R==="yacht"?7:0)}for(const o of[0,G.length-1])for(const[t,r,c,f]of s0)k(w(o,-1,t),w(o,1,t),w(o,1,r),w(o,-1,r),c,f===2?0:f);const z=(o,t,r,c=.97)=>{const f=[];for(let n=0;n<G.length;n++)if(G[n][0]>=t&&G[n][0]<=r){const l=w(n,o,1);f.push([l[0]*c,l[1],l[2]])}return f};function Z(o,t,r,c){if(y)for(const f of[-1,1]){const n=z(f,-.49,o,1);for(let l=1;l<n.length;l++){const[s,x]=[n[l-1],n[l]],h=m=>[m[0],m[1]+t,m[2]];k(s,x,h(x),h(s),r,c)}}}const g=[-1,1];if(u==="ropax"){e(10,16,-76,92,29.6,a,6,{rake:1.6,stern:.4,roof:D}),e(16,19,-72,84,29.6,a,6,{rake:2,stern:.6,ends:1,roof:D}),e(19,21.8,-70,60,25.6,F,1,{rake:1}),e(19,21.8,-69.8,-44,29.4,a,1,{rake:1.6,roof:D}),e(19,21.8,44,72,29.4,a,1,{stern:1,roof:D}),e(21.8,24.8,-67,66,29.6,a,6,{rake:2.4,stern:1.6,roof:9279375}),e(24.8,25.3,-66,-48,30.5,a),e(25.3,27.8,-65,-50,30,F,1,{rake:-1.1,taper:.2}),e(27.8,28.4,-67,-49,30.5,a,0,{roof:10134428}),e(24.8,27.6,-46,-6,20,a,1,{rake:1,stern:1.6,roof:9279375}),e(24.8,28.4,24,48,12,a,4,{roof:9279375}),e(28.4,37,27,45,9,p,5,{rake:3.4,stern:-1.4,taper:.9,roof:p}),e(37,38.2,30.8,46,7,1712423,0,{rake:.5,roof:1316891}),e(33,34.2,29.2,46.6,8.6,a,0,{rake:.4,stern:-.2}),M(-54,28.4,9,.24);for(const o of g)d(o*6.4,1.6,99.75,10.4,6.2,.5,S,4);if(y){for(const o of g){for(let t=0;t<5;t++)e0(o,13.45,19.2,-34+t*14.5);for(let t=0;t<6;t++)v([o*14.6,19,-41+t*14.5],[o*14.6,21.8,-41+t*14.5],.3,a);i([[o*14.6,19,-43],[o*14.6,19,43]],1.05,3.2),i([[o*14.2,24.8,-5],[o*14.2,24.8,63]],1.1,3),i([[o*14.4,16,84],[o*14.4,16,91]],1.1,2.4);for(let t=0;t<3;t++)b(o*1.9,38.1,34+t*4,.7,1.3,2106922);b(o*6,28.4,-60,1.5,1.9,a,.7);for(const t of[2,12,54])e(24.8,26.4,t,t+5,3,C,4,{x:o*9});for(let t=0;t<10;t++)d(o*14.5,21.4,-40+t*9,.5,.22,.6,q,3);b(o*4.4,12,-86,.9,1.2,S);for(const t of[-82,90])d(o*(t<0?12.95:14.6),t<0?8.3:7.2,t,.4,1.5,4,1317148)}L(14.6,26.2,-65,.5),i([[-14.2,24.8,63],[14.2,24.8,63]],1.1,3),i([[-14.4,16,91],[14.4,16,91]],1.1,2.4),i([[-14.4,19,82],[14.4,19,82]],1.1,2.4),M(-87,12,7)}else for(const o of g)d(o*13.4,19.6,-5,2,2,66,j)}else if(u==="liner")if(e(10,16,-64,85,31,a,6,{rake:2.2,roof:D}),e(16,19,-58,80,26,F,1,{rake:1.4}),e(18.75,19.05,-61,84.5,31.4,a,0,{roof:D}),e(19.05,28,-59,72,31,a,9,{rake:5.5,stern:0,ends:6,roof:D}),e(28,28.5,-56,-40,32.4,a),e(28.5,30.8,-54,-43,32,F,1,{rake:-1.3}),e(30.8,31.4,-56,-42,32.4,a),e(28,31,-40,60,26,F,1,{roof:D}),e(31,31.45,-42,63,28,a,0,{roof:9279375}),e(31.45,34,-34,-8,18,a,1,{rake:3,stern:2,roof:a}),e(31.45,41,28,47,10,p,5,{rake:7,stern:-2,taper:1,roof:p}),e(41,42.4,35.2,49.3,8.2,1712423,0,{rake:.9,stern:.3,roof:1316891}),e(36.4,37.6,30.8,49.4,9.5,a,0,{rake:1,stern:-.3}),M(-44,31.4,9.5,.25),y){for(const o of g){for(let t=0;t<6;t++)e0(o,14.35,16.35,-38+t*17);for(let t=0;t<9;t++)v([o*15.3,16,-52+t*16.5],[o*15.3,18.8,-52+t*16.5],.28,a);i([[o*15.2,16,-58],[o*15.2,16,84]],1.05,3.2),i([[o*14,31.45,-8],[o*14,31.45,62.5]],1.1,3),i([[o*15.2,28,60],[o*15.2,28,71.6]],1.1,2.4);for(let t=0;t<2;t++)b(o*2.2,42.3,41+t*4,.95,2-.5*t,2106922);b(o*7,31.45,-39,1.7,1.2,a),b(o*7,32.65,-39,1.7,1.5,a,.8);for(const t of[2,10,18])e(31.45,33,t,t+4,3,C,0,{x:o*9});for(let t=0;t<14;t++)d(o*15.1,18.35,-52+t*10,.5,.22,.6,q,3);b(o*5,13.1,-82,1,1.1,S),d(o*2.7,2.2,95-.3,4.6,5.6,.5,S,4)}L(15.6,29.4,-55,.5),i([[-15.2,28,71.6],[15.2,28,71.6]],1.1,2.4),i([[-15.2,19.05,84],[15.2,19.05,84]],1.1,2.4),i([[-14,31.45,62.5],[14,31.45,62.5]],1.1,3),e(31.45,32.1,6,22,9,a,0,{roof:4169136}),e(28,28.5,62,69,12,a,0,{roof:_,flat:7}),M(-84,13,6)}else for(const o of g)d(o*14.4,16.6,4,2.2,2,88,j);else if(u==="cargo"||u==="tanker"){if(e(9,10,46,62,19,a),e(10,22,47,61,17.5,a,6,{roof:V}),e(22,24.6,46,58,21,F,1,{rake:-.7}),e(24.6,25.1,44.8,59,24.4,a),e(9,25.5,63.5,71,6.5,p,5,{rake:.5,stern:.5,x:-4}),e(25.5,27,64,70.4,6,1712423,0,{x:-4,roof:1316891}),M(50,25.1,8),Z(-.3,1.3,p,5),y){M(-70,11.4,8,.12),L(11.7,23.6,47,.45);for(const o of g){i(z(o,-.38,.5),1.1,3.4),i([[o*8.7,22,47],[o*8.7,22,61]],1.1,3),b(o*4,10.8,-66,.9,1,S);for(let t=0;t<4;t++)d(o*8.95,12.8+t*3,54,.5,.2,13,C)}e(12,14.6,71,78,2.6,j,0,{x:5,rake:1,stern:1,taper:.5,roof:16751175}),v([5,9,78],[5,12.4,70],.8,C)}if(u==="cargo"){const o=[9323572,5862265,3361376,2254184,11558729,10394757,6122303];e(9,10.4,-62,44,21,S,4,{roof:S});for(let t=0;t<8;t++){const r=-55+12.6*t,c=y?8:2,f=20/c;for(let n=0;n<c;n++){const l=2+(t*3+(y?n>>1:n*2)*5)%3-(t===0?1:0);for(let s=0;s<(y?l:1);s++)d((n-(c-1)/2)*f,10.4+s*2.6,r,f-.08,y?2.55:l*2.6,12.05,o[(t*5+n*3+s*2)%7],4)}}}else{for(let o=0;o<7;o++)e(9,9.55,-57+14*o,-46+14*o,19,U,0,{roof:8141360});for(const o of[-1.4,0,1.4])d(o,10,-6,.6,.6,104,o?C:12158794);if(e(12.2,12.5,-58,44,1.4,S),y){for(const o of g)for(let t=0;t<9;t++)b(6*o,9.55,-51+t*11,1.1,.8,C);for(let o=0;o<12;o++)v([0,9,-56+o*9],[0,12.2,-56+o*9],.35,S);d(0,10.6,-4,21,.6,1,C);for(const o of[-6,6])b(o,9.5,0,.6,8,j),v([o,17.2,0],[o*.7,18.5,-13],.4,j)}}}else if(u==="coaster"){e(6.4,8.2,-36,27,12.4,S,4,{roof:7164232});for(let o=0;o<9;o++)e(8.2,8.75,-35.6+o*7,-29+o*7,12.8,9067338,0,{roof:o%2?8213060:8804682});if(e(6.4,7.6,29,45,13,a),e(7.6,13.6,30,43.5,12,a,8,{roof:V}),e(13.6,16.2,29.6,38,12.6,F,1,{rake:-.7,taper:-.2}),e(16.2,16.7,28.6,39.4,14,a),e(13.6,18,40,43.4,4,p,5,{rake:.5,taper:.3,roof:1316891}),M(33,16.7,7),Z(-.3,1.2,p,5),y){M(-43,7.6,7,.1),L(6.4,15,29.4,.36);for(const o of g)i(z(o,-.38,.5),1.05,3),i([[o*6,13.6,38.6],[o*6,13.6,43.4]],1.05,2),b(o*2.6,7.4,-40,.5,.9,p);for(const o of g)d(o*6.7,6.4,20,.5,4.4,1.4,14198332);d(0,10.4,20,13.9,.7,1.4,14198332),e(9.6,11.8,44,49,2.2,j,0,{x:3.4,rake:.8,stern:.6,taper:.4,roof:16751175})}}else if(u==="boat"){if(e(2.3,4.7,-8.5,11.5,6.5,a,1,{rake:1,stern:.2,taper:.1,roof:12107189}),e(2.3,3.05,-8.6,11.6,6.6,a),e(4.55,4.75,-9,13.6,7,a,0,{roof:_,flat:7}),e(4.75,7,-7.6,-2.6,4.6,F,1,{rake:.5,stern:.1,taper:.2}),e(4.75,5.5,-7.7,-2.5,4.7,a),e(7,7.2,-8,-2,5,a,0,{roof:a}),e(7.1,7.25,0,10.5,5.6,15131350,0,{taper:.2,roof:15328986}),e(4.75,6.9,11,12.4,1.2,p,5,{rake:.2,taper:.1,x:1.6,roof:1316891}),M(-3.6,7.2,3.6),y){for(const o of g){i(z(o,-.49,-.27,.95),.9,1.4),i(z(o,.36,.5,.95),.9,1.3),i([[o*3.4,4.75,-1.8],[o*3.4,4.75,13.4]],1,1.7);for(const t of[.4,5.2,10])v([o*2.7,4.75,t],[o*2.7,7.1,t],.06,a);for(let t=0;t<5;t++)d(o*1.5,4.75,1+t*1.9,1.9,.45,.5,_,7);for(let t=0;t<4;t++)t0(o,3.83,1.35,-3.6+t*4,.36);b(o*1.1,2.7,-13,.12,.5,p)}i([[-3.4,4.75,13.4],[3.4,4.75,13.4]],1,1.7),L(2.55,6.4,-6.6,.18),b(-1.6,4.75,11.7,.36,.6,j)}}else if(u==="pilot"){if(e(1.7,2.5,-3.6,3.4,3.4,a,0,{rake:.5,taper:.1,roof:V}),e(2.5,3.8,-3,2.2,3.1,F,1,{rake:.75,stern:.3,taper:.22}),e(3.8,3.98,-2.6,2.3,2.9,j,0,{rake:.1,taper:.1,roof:j}),M(.8,3.98,2.6,.18),y){for(const o of g)i(z(o,-.49,-.24,.94),.75,1),i([[o*1.35,1.9,-5.4],[o*1.95,1.9,3.4]],.95,1.1),d(o*1.1,4,-2.2,.24,.2,.2,q,3),e(1.7,2.7,4,5.2,.5,j,0,{x:o*1.1,roof:j});i([[-1.7,1.75,7.6],[1.7,1.75,7.6]],.8,1),L(1.6,3.4,-2,.13),b(0,1.75,5.6,.3,.6,p)}}else if(u==="fast"){e(3.4,5.9,-12,17,10.6,a,1,{rake:3.4,stern:.6,taper:.4,roof:13225673}),e(3.4,4,-12.2,17.1,10.7,a,0),e(5.9,8,-6,10,8.6,a,1,{rake:2.6,stern:1,taper:.4,roof:13225673}),e(8,9.8,-3.2,1.6,6,F,1,{rake:1,stern:.2,taper:.3}),e(9.8,10,-2.6,2,5.8,a,0,{roof:a}),M(1,10,3.4);for(const o of g)e(5.9,8.6,11.4,14.4,1.4,p,5,{x:o*3.4,rake:.8,taper:.1,roof:1316891});if(y){for(const o of g){i(z(o,-.49,-.3,.95),.9,1.6),i([[o*4.6,5.9,10.4],[o*4.6,5.9,16.2]],1,1.5);for(const t of[-6,12])d(o*5.15,2.4,t,.4,.5,3,H,11)}i([[-4.6,5.9,16.2],[4.6,5.9,16.2]],1,1.5),L(3,9.2,-2.2,.2)}}else if(u==="tug"){e(2.4,5,-8.6,4.4,7.2,a,12,{rake:.4,roof:V}),e(5,5.9,-7.2,-.6,5,a,0),e(5.9,7.7,-7.4,-.8,5,F,1,{rake:-.6,stern:-.5,taper:-.4}),e(7.7,7.98,-8.6,.3,6.6,a,0,{roof:13225414}),M(-2.6,7.98,5.6,.17);for(const o of g)e(5,8.8,1.3,3.3,1.1,p,5,{x:o*2.35,rake:.3,stern:.1,roof:p}),e(8.8,9.3,1.6,3.2,1,1712423,0,{x:o*2.35,roof:1316891});if(Z(-.18,.75,p,5),y){for(const o of g){for(let t=0;t<7;t++)t0(o,5.39,1.5,-4.6+t*2.15,.5);i([[o*3.4,5,.4],[o*3.4,5,4.2]],.95,1.2),i(z(o,0,.42),.8,1.5),b(o*.75,2,11.4,.2,1.1,p),b(o*2.2,3.7,-11.4,.22,.8,p),d(o*2.7,8.1,-7.6,.4,.4,.3,q,3)}i([[-3.4,5,4.2],[3.4,5,4.2]],.95,1.2),d(0,2.1,6.8,3.4,.5,2,S);for(const o of[-1.5,1.5])d(o,2.5,6.8,.3,1.4,1.6,14198332);e(2.75,3.7,6.3,7.3,2.7,5523514,11,{taper:0,rake:.2,stern:.2,roof:5523514}),d(0,2.55,11.4,2.6,.22,.24,p),L(3.15,6.7,-7.4,.24),b(-2.9,5,2.6,.34,.95,j)}}else if(u==="utility"){if(e(5.8,7,-24,15,13,a),e(7,10,-23.4,14,13,a,6,{rake:.8,roof:V}),e(10,10.6,-22,0,10.5,a),e(10.6,12.9,-22.4,-9,13.4,F,1,{rake:-.9,taper:-.3}),e(12.9,13.4,-24,-8,15.4,a),e(10,16.4,2,9,5,p,5,{rake:1.4,taper:.4,roof:p}),e(16.4,17.2,3.6,8.8,4,1712423,0,{roof:1316891}),M(-13,13.4,9),Z(-.3,1.1,p,5),y){for(const o of g)i(z(o,-.3,.5),1.05,2.4),i([[o*6.2,10,1],[o*6.2,10,13.6]],1.05,2),b(o*3.2,6.2,-31,.4,1.1,p);i([[-6.2,10,13.6],[6.2,10,13.6]],1.05,2),L(7.2,12,-22,.36),b(0,5.8,19,.9,4.4,14198332),v([0,10,19],[0,8.6,32],.5,14198332),e(5.8,6.5,22,31,7,S),e(10.4,11.7,10,13.4,2,j,0,{x:4,rake:.8,taper:.4,roof:16751175})}}else if(u==="cabin"){if(e(1.1,1.75,-2.9,.4,1.9,a,0,{rake:1.1,taper:.25,roof:15131866}),e(1.7,2.45,-1.5,.5,1.7,F,1,{rake:.7,stern:.1,taper:.2}),e(2.45,2.55,-.9,.7,1.5,a,0,{roof:a}),e(1.05,1.3,1,3.6,2,4871e3,0,{roof:6050631}),e(.7,1.75,4.1,4.5,.5,2238251,0,{rake:.05,roof:2238251}),y)for(const o of g)i(z(o,-.49,-.2,.9),.5,1),b(o*1.36,.5,1.4,.1,.5,15987694)}else if(u==="covered"){const o=[[-4.2,1.5],[-2.6,2.15],[3,2.3],[4.45,1.95]],t=[.35,1.25,1.42,1.1];for(let r=1;r<4;r++)for(const c of g){const[f,n]=[o[r-1],o[r]];k([c*t[r-1],1.02,f[0]],[c*t[r],1.02,n[0]],[0,n[1],n[0]],[0,f[1],f[0]],p,5)}Q([-1.1,1.02,4.45],[1.1,1.02,4.45],[0,1.95,4.45],p,5)}else if(u==="launch"){e(1.78,3.35,-6.6,7.6,4.9,a,8,{rake:1.1,taper:.16,roof:14277330}),e(3.35,4.75,-5.4,.6,4.3,F,1,{rake:1.25,stern:.1,taper:.22}),e(4.75,4.93,-4.7,1.3,4.5,a,0,{rake:.3,taper:.1,roof:a});for(const o of g)v([o*1.75,4.9,.6],[o*1.35,6.3,1.7],.16,a);if(d(0,6.25,1.8,2.9,.16,.42,a),M(1.8,6.4,2.6),y){for(const o of g){i(z(o,-.49,-.2,.95),.75,1.3),i(z(o,0,.5,.95),.75,1.5);for(let t=0;t<4;t++)b(o*3.43,.55,-2+t*3,.14,.85,t%2?15987694:2703964),v([o*3.43,1.35,-2+t*3],[o*3.32,1.85,-2+t*3],.03,a);b(o*1,2.05,-11,.1,.45,p),d(o*1.6,4.95,-4.2,.24,.2,.16,q,3)}i([[-2.3,1.95,13.7],[2.3,1.95,13.7]],.75,1.2);for(const o of[-.8,.8])e(1.8,2.25,9.4,11.6,1.1,_,7,{x:o,roof:3231851});b(0,3.35,5,.42,.55,a),b(1.1,6.4,1.8,.3,.42,a,.12),d(-.9,6.42,1.7,1.15,.12,.16,16185074),L(2.2,4.1,-4.5,.17)}}else{e(1.5,2.25,-6.4,3.6,3.1,a,1,{rake:1.6,stern:.1,taper:.3,roof:a});const o=-2.2,t=24;if(e(1.5,t,o-.13,o+.13,.2,14672866,0,{taper:.03,rake:.04,stern:.04}),e(3.35,3.55,o,6.6,.18,14672866),e(3.55,4.2,o+.2,6.3,.46,15328466,0,{taper:.17,rake:.1,stern:1.6,roof:15328466}),v([0,2.1,-12.6],[0,t-1,o],.1,3890038),d(0,t,o,.14,.2,.14,q,3),y){for(const r of g)v([r*2.8,1.5,o+.5],[r*1.05,12.6,o],.018,C),v([r*1.05,12.6,o],[0,t-.4,o],.018,C),v([0,12.6,o],[r*1.05,12.6,o],.05,14672866),i(z(r,-.49,.5,.95),.6,2),b(r*1.5,1.55,6.2,.12,.25,13620435);v([0,1.6,12.8],[0,t-.2,o],.018,C),e(1.52,1.8,4,10.6,2.9,_,7,{roof:2831416}),e(1.7,2.6,8.6,8.8,.3,a),b(0,2.2,8.4,.5,.05,12173760),v([0,1.6,12.8],[0,3.4,12.95],.04,a),L(.5,2.3,-12,.14)}}return{length:X,beam:B,airDraft:N,positions:new Float32Array(O),finish:new Uint8Array(Y),indices:new Uint16Array(K)}}export{z0 as h,j0 as p,F0 as s};
