import{b as x,m as be}from"./metro-FcHrbAX-.js";import{bP as B,bQ as Me,bR as R,bS as ze,bT as Fe,bU as qe,bK as Ie,aj as ke}from"./index-Baro1tNC.js";import{z as Ae,s as N}from"./three-B5Dx46Tl.js";import{l as se}from"./metro-cabin-BOe1XwGr.js";import{p as Te}from"./card-only-RD6dG7wJ.js";import{aD as de,aB as pe,U as Le,Y as Ee,$ as Re,m as _e,B as me,F as Z,ao as $e,af as Be,f as oe,a as ie,D as ue,ah as ve,cG as De}from"./core-sJdwnwAa.js";import{l as Se,h as D}from"./metro-way-DkAmApwt.js";import{t as Ve,a as ge}from"./great-hall-BXO9H66Z.js";const $=1.5,j=512,F={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function Pe(){const c=[[x.wall,x.bed],[x.wall,.6],[x.wall,1.3],[x.wall,1.95]];for(let i=0;i<=14;i++){const a=Math.PI*i/14;c.push([x.wall*Math.cos(a),x.spring+(x.crown-x.spring)*Math.sin(a)])}return c.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,x.bed]),c}function je(){const c=[],i=(e,s,r,h=0,p=Math.hypot(s[0]-e[0],s[1]-e[1]),q)=>c.push({a:e,b:s,kind:r,u0:h,u1:p,normals:q}),a=Pe(),l=a.map((e,s)=>{const r=a[Math.max(0,s-1)],h=a[Math.min(a.length-1,s+1)],p=Math.hypot(h[0]-r[0],h[1]-r[1]);return[(r[1]-h[1])/p,(h[0]-r[0])/p]});let o=0;for(let e=1;e<a.length;e++){const s=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);i(a[e-1],a[e],F.rock,o,o+s,[l[e-1],l[e]]),o+=s}i([-2.75,x.bed],[x.wall,x.bed],F.bed,-2.75,x.wall),i([-2.75-.2,.32],[-2.1,.32],F.bench),i([-2.1,.32],[-2.1,x.bed],F.bench,.65,1.25);for(const e of[-.762,.762])i([e-.036,0],[e+.036,0],F.steel,1,1.07),i([e-.036,-.17],[e-.036,0],F.steel),i([e+.036,0],[e+.036,-.17],F.steel),i([e-.12,x.bed+.04],[e+.12,x.bed+.04],F.steel,0,.2);i([1.54,.12],[1.68,.12],F.guard),i([1.54,-.14],[1.54,.12],F.guard),i([1.68,.12],[1.68,-.14],F.guard);for(const[e,s]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const r of s){const h=e*(x.wall-.2),p=.032;i([h,r-p],[h-e*p,r],F.cable,r,r),i([h-e*p,r],[h,r+p],F.cable,r,r)}const{side:n,height:t}=x.lamp;for(const e of[1,-1])i([e*n,t-.07],[e*(n-.09),t],F.lamp,0,.5),i([e*(n-.09),t],[e*n,t+.07],F.lamp,.5,1);return c}function xe(c,i=1,a=!1){const l=je().filter(({kind:r})=>!a||r!==F.cable&&r!==F.guard),o=[],n=[],t=[],e=Math.ceil((c-1)/i)+1;for(const{a:r,b:h,kind:p,u0:q,u1:I,normals:y}of l){const d=Math.hypot(h[0]-r[0],h[1]-r[1]),v=o.length/3,g=[(r[1]-h[1])/d,(h[0]-r[0])/d],[w,m]=y??[g,g];for(let f=0;f<e;f++)for(const[u,M,U]of[[r,q,w],[h,I,m]])o.push(u[0],u[1],Math.min(c-1,f*i)),n.push(U[0],U[1],p,M);for(let f=0;f<e-1;f++){const u=v+2*f;t.push(u,u+1,u+2,u+2,u+1,u+3)}}const s=new me;return s.setAttribute("position",new Z(o,3)),s.setAttribute("shape",new Z(n,4)),s.setIndex(t),s}const Ce=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${x.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(x.lamp.side-.12).toFixed(2)}:-${(x.lamp.side-.12).toFixed(2)},${x.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,Ue=`
precision highp sampler2D;
attribute vec4 shape;
uniform sampler2D way;
uniform float first,lid;
uniform vec2 reach;
uniform vec2 ends;     // where the rock begins and ends, between two rings
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
float hash(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
float swell(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${$.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${j}.));
vec4 p=texelFetch(way,ivec2(slot,0),0),d=texelFetch(way,ivec2(slot,1),0);
vec2 o=position.xy;
kind=shape.z;

if(kind<.5){
float lump=swell(vec2(s*.42,shape.w*.9))+.5*swell(vec2(s*1.1+7.,shape.w*2.1));
o+=shape.xy*(.02-.2*lump)*step(.3,position.y);
}

if(kind>4.5&&kind<5.5){float t=fract(s/6.);o.y-=.3*t*(1.-t)*(.6+.8*hash(vec2(floor(s/6.),shape.w)));}

o.y=min(o.y,lid);
vec3 right=vec3(-d.z,0.,d.x);
vec3 world=p.xyz+d.xyz*(s-k*${$.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,Ge=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${Ce}

vec2 wide,across,down;


vec4 tile(vec2 p,vec2 f){
vec2 a=across*f,b=down*f;
a.x+=a.x<0.?-smear*f.x:smear*f.x;
return textureGrad(grain,p*f,a,b);
}

float stripe(float s,float pitch,float half_){
float w=max(wide.x,.004),d=abs(fract(s/pitch+.5)-.5)*pitch;
return clamp((half_+.5*w-d)/w,0.,1.)*min(1.,2.*half_/w+step(w,2.*half_));
}
void main(){
across=dFdx(q);
down=dFdy(q);
wide=abs(across)+abs(down)+vec2(smear,0.);
vec3 n=normalize(N),v=normalize(V),c;
float shine=0.,shade=1.;
if(kind<.5){

vec4 fine=tile(q,vec2(1./TILE)),large=tile(q+3.,vec2(.21/TILE));
float h=.85*(fine.r-.5)+.6*(large.r-.5)+.2*(tile(q,vec2(.03,1.1)/TILE).r-.5)*smoothstep(.02,.12,smear);
vec2 slope=(fine.gb-.5)*3.6+(large.gb-.5)*1.6;
vec3 up=vec3(-n.y,n.x,0.);
n=normalize(n-up*slope.y-vec3(0.,0.,1.)*slope.x);

shade=clamp(.8+2.6*h,.18,1.3);

float wet=smoothstep(.58,.74,large.a);
c=vec3(.33,.315,.295)*(.8+.7*h);
c*=1.-.38*wet;
shine=.05+.3*wet;

c*=mix(vec3(.55,.5,.46),vec3(1.),smoothstep(-.2,2.2,at.y));
}else if(kind<1.5){
float x=abs(q.y);
c=vec3(.25,.24,.225)*(.85+.5*(tile(q,vec2(1.3/TILE)).r-.5));

c=mix(c,vec3(.34,.33,.31),stripe(q.x,.75,.14)*step(abs(x-.762),.32));
c*=1.-.6*(1.-smoothstep(.1,.16,x));
c*=mix(vec3(.62,.5,.4),vec3(1.),smoothstep(.1,.5,abs(x-.762)));
shade=.55+.45*smoothstep(1.6,2.4,x);
}else if(kind<2.5){
c=vec3(.36,.35,.33)*(.9+.4*(tile(q,vec2(1.3/TILE)).r-.5));
c*=1.-.5*stripe(q.x,1.,.008);
}else if(kind<3.5){
c=q.y>=1.?vec3(.5,.51,.53):vec3(.12,.075,.05);
shine=q.y>=1.?.9:.05;
}else if(kind<4.5)c=vec3(.42,.33,.12);
else if(kind<5.5){
c=mix(vec3(.045),vec3(.3,.31,.32),stripe(q.x,6.,.03));
shine=.12;
}else{

float shift=at.x>0.?.25:.75,w=max(smear,.01),d=abs(fract(q.x/every-shift+.5)-.5)*every;
float lit=clamp((.62+.5*w-d)/w,0.,1.)*min(1.,1.24/w);


if(lit<.004)c=vec3(.1);else{
gl_FragColor=vec4(min(vec3(1.),pow(lampTint*(.3+1.9*lit),vec3(1./2.2)))*mix(.55,1.,min(1.,lit*2.)),1.);
return;
}
}
vec3 light=tunnelLight(at,n);

float along=at.z-train.x,beside=1.-smoothstep(train.y-1.5,train.y+1.5,abs(along));
float side=max(0.,abs(at.x)-1.5);
float pane=.72+.28*smoothstep(-.35,.35,cos(along*2.992));
light+=train.z*beside*pane*vec3(1.,.83,.62)*.30*exp(-pow((at.y-2.15)/.95,2.))*max(0.,abs(n.x)*.85+.15)*smoothstep(0.,.6,side);
float ahead=along-train.y;
if(ahead>0.)light+=train.w*vec3(.95,.97,1.)*26./(60.+ahead*ahead)*(.25+max(0.,-n.z))*exp(-pow((at.y-1.)/3.,2.));

light*=1.-.8*beside*(1.-smoothstep(.2,1.1,at.y))*step(abs(at.x),2.2);
c=c*light*shade+shine*light*pow(max(0.,1.-abs(dot(v,n))),3.)*.5;

float away=length(V);
c=mix(vec3(.004,.0042,.0045),c,exp(-away*.0065))*gain;
c=c/(1.+c*.35);
gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}`,Oe=8,b=256;let T;function Ne(){for(const c of We());return T}function*We(){if(T)return;const c=new Float32Array(b*b),i=new Uint8Array(b*b*4);function a(t,e,s,r,h){const p=Float32Array.from({length:e*s},(q,I)=>{const y=Math.sin(I*127.1+h*311.7)*43758.5453;return y-Math.floor(y)-.5});for(let q=0;q<b;q++)for(let I=0;I<b;I++){const y=I*e/b,d=q*s/b,v=Math.floor(y),g=Math.floor(d),w=(y-v)**2*(3-2*(y-v)),m=(d-g)**2*(3-2*(d-g)),f=(v+1)%e,u=(g+1)%s*e,M=g*e;t[q*b+I]+=r*((p[M+v]*(1-w)+p[M+f]*w)*(1-m)+(p[u+v]*(1-w)+p[u+f]*w)*m)}}for(let t=0,e=6,s=7,r=.5;t<5;t++,e*=2,s*=2,r*=.62)a(c,e,s,r,t+1),yield;const l=new Float32Array(b*b);a(l,5,4,.7,11),a(l,13,11,.3,12),yield;const o=(t,e)=>c[(e&b-1)*b+(t&b-1)],n=t=>Math.max(0,Math.min(255,Math.round(255*(.5+t))));for(let t=0;t<b;t++,t%64||(yield))for(let e=0;e<b;e++){const s=(t*b+e)*4;i.set([n(o(e,t)*.8),n((o(e+1,t)-o(e-1,t))*1.2),n((o(e,t+1)-o(e,t-1))*1.2),n(l[t*b+e])],s)}T||(T=Te(new de(i,b,b,pe,Le)),T.wrapS=T.wrapT=Ee,T.magFilter=Re,T.minFilter=_e,T.generateMipmaps=!0,T.anisotropy=8,T.needsUpdate=!0)}const L=[0,0],V=[0,0];function re(c,i=xe(c)){const a=new Float32Array(j*2*4),l=new de(a,j,2,pe,$e),o={way:{value:l},first:{value:0},lid:{value:99},reach:{value:new ie(0,1e6)},ends:{value:new ie(0,1e6)},train:{value:new oe(0,0,0,0)},mouth:{value:new oe(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:Ne()}},n=new Be({defines:{MOVES:1,TILE:Oe.toFixed(1)},side:ue,uniforms:o,vertexShader:Ue,fragmentShader:Ge}),t=new ve(i,n),e=t.position;t.frustumCulled=!1,t.name="Metro tunnel";let s,r=0,h=-1;function p(y,d){const v=d*$,g=d%j*4;B(y,v-.5,L),B(y,v+.5,V);const w=V[0]-L[0],m=V[1]-L[1],f=Math.hypot(w,m)||1;a.set([(L[0]+V[0])/2-e.x,Me(y,v),(L[1]+V[1])/2-e.z,0],g),a.set([w/f,0,m/f,0],g+j*4)}function q(y,d,v,g,w){const m=Math.max(0,Math.floor((d-v)/$)),f=Math.min(Math.floor(y.length/$),m+c-1);B(y,d,L),(s!==y||m>h||f<r||Math.hypot(L[0]-e.x,L[1]-e.z)>1500)&&(e.set(Math.round(L[0]),0,Math.round(L[1])),s=y,r=m,h=m-1);let u=!1;for(let M=h+1;M<=f;M++,u=!0)p(y,M);for(let M=r-1;M>=m;M--,u=!0)p(y,M);r=m,h=f,u&&(l.needsUpdate=!0),o.first.value=m,o.reach.value.set(Math.max(m,Math.floor(g/$)),Math.min(f,Math.ceil(w/$))),o.ends.value.set(g,w)}function I(){t.removeFromParent(),t.geometry.dispose(),l.dispose(),n.dispose()}return{mesh:t,uniforms:o,place:q,dispose:I}}function He(){const l=[],o=[[-7,-2],[7,-2],[7,9],[-7,9]];o.forEach(([e,s],r)=>{const[h,p]=o[(r+1)%4];l.push(e,s,0,h,p,0,e,s,-90,e,s,-90,h,p,0,h,p,-90)});for(const e of[0,1,2,0,2,3])l.push(...o[e],-90);const n=new me().setAttribute("position",new Z(l,3)),t=new ve(n,new De({side:ue,toneMapped:!1}));return t.name="End of the tunnel",t.frustumCulled=!1,t}const le=be.length/2,W=260,Q=130,Ke=2e4,Qe=1.1,Ye=[],Je=(c,i,a)=>{for(const{spans:l}of Ye)for(const o of l)if(o.track===c&&i>o.from-a&&i<o.to+a)return o};function Xe(c,i){var t;const{mouths:a}=c;let l=((t=a[0])==null?void 0:t.into)===!1||!a.length&&Fe(c,i)===qe.tunnel?0:1/0,o;function n(e,s){const r=Math.min(e>0?i-e:1/0,s<c.length?s-i:1/0);(!o||r>o.into)&&(o={from:e,to:s,into:r,mouth:e>0&&(s>=c.length||i-e<s-i)?e:s<c.length?s:-1e5})}for(const e of a)e.into?l=e.s:(n(l,e.s),l=1/0);return l<1/0&&n(l,c.length),o}const Y=[0,0],P=[0,0],J=[0,0];function Ze(c,i){B(c,i-12,Y),B(c,i,P),B(c,i+12,J);const a=P[0]-Y[0],l=P[1]-Y[1],o=J[0]-P[0],n=J[1]-P[1];return(a*n-l*o)/(Math.hypot(a,l)*Math.hypot(o,n)||1)/12}function ht({clock:c=()=>performance.now(),phone:i=Ae()}={}){let a,l,o=-1/0,n,t=1;const e=[],s={},r={track:void 0,at:0};function h(d){return r.track=void 0,R.deep=!1,R.portal=1/0,R.ride=void 0,n=void 0,t=1,se(1,0,0),a&&d-o>Ke&&(a.dispose(),l.geometry.dispose(),l.material.dispose(),a=l=void 0,e.length=0),!1}function p(d,v,g,w){if(!n||n.id!==d||n.track!==v||Math.abs(g-n.s)>60)return n={id:d,track:v,s:g,now:w,speed:0,effort:0,fresh:!0},1;const m=Math.min(.25,(w-n.now)/1e3);if(m<=0)return 0;const f=(g-n.s)/m,u=n.speed;n.speed=n.fresh?f:u+(f-u)*-Math.expm1(-m/.12);const M=n.fresh?0:(n.speed-u)/m;return n.effort+=(M-n.effort)*-Math.expm1(-m/.35),Object.assign(n,{s:g,now:w,fresh:!1}),m}function q(d,v,g,w){var ne;const m=c();if(!d)return h(m);const{track:f,s:u}=d,M=w(d),U=p(v.id,f,u,m),A=u-(g.x-M.x)*Math.sin(M.yaw)-(g.z-M.z)*Math.cos(M.yaw),z=Xe(f,A),_=(z==null?void 0:z.into)??-1/0;_>-700&&!a&&(a=i?re(W,xe(W,4,!0)):re(W),l=He(),e.push(a.mesh,l)),R.deep=_>((z==null?void 0:z.mouth)===(z==null?void 0:z.to)?3:0),R.portal=Math.abs(_);const ee=_>0?0:1;t+=Math.sign(ee-t)*Math.min(Math.abs(ee-t),U/1.1);const k=Je(f,A,Q+W*1.5),te=k?Math.min(1,Math.max(0,.5+Math.min(A-k.from,k.to-A)/8)):0;Object.assign(r,{track:f,at:A});const ae=Math.min(30,Math.max(0,n.speed))/120;if(se(t,u,ae),a&&_>-700){o=m;const{uniforms:G}=a,we=k&&A>k.to?k.to:z.from,ye=k&&A<k.from?k.from:z.to;if(a.mesh.visible=!k||A<=k.from||A>=k.to,a.mesh.visible&&a.place(f,A,Q,Math.max(we,z.from),Math.min(ye,z.to)),G.train.value.set(u,le,1,1),G.smear.value=ae,G.gain.value=1-.5*t,I(G.mouth.value,z.mouth),l.visible=R.portal<Q+160,l.visible&&z.mouth>0){const O=w({track:f,s:z.mouth});l.position.set(O.x,O.y,O.z),l.rotation.y=O.yaw+(z.mouth===z.from?Math.PI:0);const K=N.dayMix.value;l.material.color.setRGB(.04+.9*K,.05+.9*K,.08+.9*K),w(d)}}return R.ride=Object.assign(s,{id:v.id,inside:!0,speed:Math.max(0,n.speed),effort:n.effort,bend:Ze(f,A),tunnel:Math.min(1,Math.max(0,.5+_/12)),hall:te,walls:_>0?Qe+6*te:0,portal:R.portal,doors:+!!v.doorsReleased,closing:!!v.doorsClosing,next:(ne=ze(f,u))==null?void 0:ne.name,crowd:0}),R.deep}function I(d,v){const[g,w,m]=N.skyLight.value,f=N.dayMix.value;d.set(v,.01+1.5*g*f,.012+1.5*w*f,.018+1.5*m*f)}function y(d){I(d.mouth.value,d.mouth.value.x),d.gain.value=1-.5*N.dayMix.value,n?d.train.value.set(n.s,le,1,1):d.train.value.z=d.train.value.w=0}return{update:q,dimmed:y,parts:e,place:r}}const S={west:-151.8,east:-17.8},et="Rautatientori",{platform:C}=Se,ce=1.65,fe=2.95,H={spring:3.2,rise:3},dt=C+H.spring+H.rise,tt=[-139,-122,-49,-34].flatMap(c=>[30.6,40.5].map(i=>({u:c,w:i,long:2.4,deep:.55})));function X(c){const i=c.stations.find(o=>o.name===et),a=[],l=[0,0];for(let o=i.from-24;o<=i.to+24;o+=2)B(c,o,l),a.push([...ge(...l),o]);return a[0][0]>a.at(-1)[0]&&a.reverse(),(o,n=1)=>{let t=1;for(;t<a.length-1&&a[t][0]<o;)t++;const[e,s]=[a[t-1],a[t]],r=(o-e[0])/(s[0]-e[0]);return e[n]+(s[n]-e[n])*r}}function pt(c=Ie){const i=X(c[0]),a=X(c[1]),l=c.slice(0,4).map(n=>{const t=X(n),[e,s]=[t(S.west,2),t(S.east,2)];return{track:n,from:Math.min(e,s),to:Math.max(e,s)}}),o=n=>[a(n)-fe,i(n)+fe];return{north:a,south:i,spans:l,walls:o,edges:n=>[a(n)+ce,i(n)-ce],over(n,t){const[e,s]=o(n),r=(2*t-e-s)/(s-e);return C+H.spring+H.rise*Math.sqrt(Math.max(0,1-r*r))}}}const E=.36,at=.95,he=.45;function mt(c){function i(t,e){if(t<S.west+E||t>S.east-E)return!1;const[s,r]=c.edges(t);if(e<s+he||e>r-he)return!1;const h=e>D.panes[0]-E&&e<D.panes[1]+E?at:E;return t>D.west-h&&t<D.east+E&&e>D.north-E&&e<D.south+E?!1:!tt.some(p=>Math.abs(t-p.u)<p.long/2+E&&Math.abs(e-p.w)<p.deep/2+E)}const a=(t,e,s)=>ke(C,s)&&i(...ge(t,e)),l=[S.west,S.east].flatMap(t=>c.walls(t).map(e=>Ve(t,e))),o=l.map(t=>t[0]),n=l.map(t=>t[1]);return{box:[Math.min(...o),Math.max(...o),Math.min(...n),Math.max(...n)],deep:!0,floor:(t,e,s)=>a(t,e,s)?C:-1/0,ceiling:(t,e,s)=>a(t,e,s)?C+2.3:-1/0}}export{xe as a,Pe as b,dt as c,We as d,S as e,Ye as h,ht as m,et as n,mt as p,pt as s,re as t};
