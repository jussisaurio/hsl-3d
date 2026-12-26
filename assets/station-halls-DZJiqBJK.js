import{b as z,m as ee}from"./metro-FcHrbAX-.js";import{cv as T,cx as te,cy as E,d5 as Se,cX as $e,cY as je,bK as ne,bg as Ee,O as Oe,bj as Pe}from"./index-CVwA1Vzv.js";import{z as Re,s as C}from"./three-5TL42oG8.js";import{l as ce}from"./metro-cabin-DKgK_Llm.js";import{p as _e}from"./card-only-RD6dG7wJ.js";import{aD as ye,aB as Me,U as Be,Y as De,$ as He,m as Ve,B as be,F as J,ao as We,af as Ce,f as he,a as fe,D as ze,ah as ke,cG as Ge}from"./core-sJdwnwAa.js";import{p as de}from"./street-life-CqPZC9zx.js";import{f as Ue,t as Ne,a as Ke,c as pe}from"./hall-folk-CHn5lwAA.js";import{b as Ye,i as Xe,n as Je}from"./footpath-CZHFDsbz.js";import{s as Qe,l as Ze}from"./street-random-BXc0GSDN.js";const P=1.5,H=512,A={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function et(){const r=[[z.wall,z.bed],[z.wall,.6],[z.wall,1.3],[z.wall,1.95]];for(let t=0;t<=14;t++){const a=Math.PI*t/14;r.push([z.wall*Math.cos(a),z.spring+(z.crown-z.spring)*Math.sin(a)])}return r.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,z.bed]),r}function tt(){const r=[],t=(e,i,f,d=0,m=Math.hypot(i[0]-e[0],i[1]-e[1]),h)=>r.push({a:e,b:i,kind:f,u0:d,u1:m,normals:h}),a=et(),l=a.map((e,i)=>{const f=a[Math.max(0,i-1)],d=a[Math.min(a.length-1,i+1)],m=Math.hypot(d[0]-f[0],d[1]-f[1]);return[(f[1]-d[1])/m,(d[0]-f[0])/m]});let s=0;for(let e=1;e<a.length;e++){const i=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);t(a[e-1],a[e],A.rock,s,s+i,[l[e-1],l[e]]),s+=i}t([-2.75,z.bed],[z.wall,z.bed],A.bed,-2.75,z.wall),t([-2.75-.2,.32],[-2.1,.32],A.bench),t([-2.1,.32],[-2.1,z.bed],A.bench,.65,1.25);for(const e of[-.762,.762])t([e-.036,0],[e+.036,0],A.steel,1,1.07),t([e-.036,-.17],[e-.036,0],A.steel),t([e+.036,0],[e+.036,-.17],A.steel),t([e-.12,z.bed+.04],[e+.12,z.bed+.04],A.steel,0,.2);t([1.54,.12],[1.68,.12],A.guard),t([1.54,-.14],[1.54,.12],A.guard),t([1.68,.12],[1.68,-.14],A.guard);for(const[e,i]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const f of i){const d=e*(z.wall-.2),m=.032;t([d,f-m],[d-e*m,f],A.cable,f,f),t([d-e*m,f],[d,f+m],A.cable,f,f)}const{side:c,height:o}=z.lamp;for(const e of[1,-1])t([e*c,o-.07],[e*(c-.09),o],A.lamp,0,.5),t([e*(c-.09),o],[e*c,o+.07],A.lamp,.5,1);return r}function Fe(r,t=1,a=!1){const l=tt().filter(({kind:f})=>!a||f!==A.cable&&f!==A.guard),s=[],c=[],o=[],e=Math.ceil((r-1)/t)+1;for(const{a:f,b:d,kind:m,u0:h,u1:u,normals:n}of l){const p=Math.hypot(d[0]-f[0],d[1]-f[1]),g=s.length/3,w=[(f[1]-d[1])/p,(d[0]-f[0])/p],[y,x]=n??[w,w];for(let v=0;v<e;v++)for(const[M,b,F]of[[f,h,y],[d,u,x]])s.push(M[0],M[1],Math.min(r-1,v*t)),c.push(F[0],F[1],m,b);for(let v=0;v<e-1;v++){const M=g+2*v;o.push(M,M+1,M+2,M+2,M+1,M+3)}}const i=new be;return i.setAttribute("position",new J(s,3)),i.setAttribute("shape",new J(c,4)),i.setIndex(o),i}const nt=`
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${z.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);

vec3 tunnelLight(vec3 p,vec3 n){
float sum=0.;
for(int side=0;side<2;side++){
float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
for(int k=-1;k<2;k++){
vec3 l=vec3(side==0?${(z.lamp.side-.12).toFixed(2)}:-${(z.lamp.side-.12).toFixed(2)},${z.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
float d2=dot(l,l);
sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
}
}
vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
float into=abs(p.z-mouth.x);
return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`,at=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${P.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${H}.));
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
vec3 world=p.xyz+d.xyz*(s-k*${P.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,st=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${nt}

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
}`,ot=8,k=256;let S;function it(){for(const r of rt());return S}function*rt(){if(S)return;const r=new Float32Array(k*k),t=new Uint8Array(k*k*4);function a(o,e,i,f,d){const m=Float32Array.from({length:e*i},(h,u)=>{const n=Math.sin(u*127.1+d*311.7)*43758.5453;return n-Math.floor(n)-.5});for(let h=0;h<k;h++)for(let u=0;u<k;u++){const n=u*e/k,p=h*i/k,g=Math.floor(n),w=Math.floor(p),y=(n-g)**2*(3-2*(n-g)),x=(p-w)**2*(3-2*(p-w)),v=(g+1)%e,M=(w+1)%i*e,b=w*e;o[h*k+u]+=f*((m[b+g]*(1-y)+m[b+v]*y)*(1-x)+(m[M+g]*(1-y)+m[M+v]*y)*x)}}for(let o=0,e=6,i=7,f=.5;o<5;o++,e*=2,i*=2,f*=.62)a(r,e,i,f,o+1),yield;const l=new Float32Array(k*k);a(l,5,4,.7,11),a(l,13,11,.3,12),yield;const s=(o,e)=>r[(e&k-1)*k+(o&k-1)],c=o=>Math.max(0,Math.min(255,Math.round(255*(.5+o))));for(let o=0;o<k;o++,o%64||(yield))for(let e=0;e<k;e++){const i=(o*k+e)*4;t.set([c(s(e,o)*.8),c((s(e+1,o)-s(e-1,o))*1.2),c((s(e,o+1)-s(e,o-1))*1.2),c(l[o*k+e])],i)}S||(S=_e(new ye(t,k,k,Me,Be)),S.wrapS=S.wrapT=De,S.magFilter=He,S.minFilter=Ve,S.generateMipmaps=!0,S.anisotropy=8,S.needsUpdate=!0)}const $=[0,0],R=[0,0];function me(r,t=Fe(r)){const a=new Float32Array(H*2*4),l=new ye(a,H,2,Me,We),s={way:{value:l},first:{value:0},lid:{value:99},reach:{value:new fe(0,1e6)},ends:{value:new fe(0,1e6)},train:{value:new he(0,0,0,0)},mouth:{value:new he(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:it()}},c=new Ce({defines:{MOVES:1,TILE:ot.toFixed(1)},side:ze,uniforms:s,vertexShader:at,fragmentShader:st}),o=new ke(t,c),e=o.position;o.frustumCulled=!1,o.name="Metro tunnel";let i,f=0,d=-1;function m(n,p){const g=p*P,w=p%H*4;T(n,g-.5,$),T(n,g+.5,R);const y=R[0]-$[0],x=R[1]-$[1],v=Math.hypot(y,x)||1;a.set([($[0]+R[0])/2-e.x,te(n,g),($[1]+R[1])/2-e.z,0],w),a.set([y/v,0,x/v,0],w+H*4)}function h(n,p,g,w,y){const x=Math.max(0,Math.floor((p-g)/P)),v=Math.min(Math.floor(n.length/P),x+r-1);T(n,p,$),(i!==n||x>d||v<f||Math.hypot($[0]-e.x,$[1]-e.z)>1500)&&(e.set(Math.round($[0]),0,Math.round($[1])),i=n,f=x,d=x-1);let M=!1;for(let b=d+1;b<=v;b++,M=!0)m(n,b);for(let b=f-1;b>=x;b--,M=!0)m(n,b);f=x,d=v,M&&(l.needsUpdate=!0),s.first.value=x,s.reach.value.set(Math.max(x,Math.floor(w/P)),Math.min(v,Math.ceil(y/P))),s.ends.value.set(w,y)}function u(){o.removeFromParent(),o.geometry.dispose(),l.dispose(),c.dispose()}return{mesh:o,uniforms:s,place:h,dispose:u}}function lt(){const l=[],s=[[-7,-2],[7,-2],[7,9],[-7,9]];s.forEach(([e,i],f)=>{const[d,m]=s[(f+1)%4];l.push(e,i,0,d,m,0,e,i,-90,e,i,-90,d,m,0,d,m,-90)});for(const e of[0,1,2,0,2,3])l.push(...s[e],-90);const c=new be().setAttribute("position",new J(l,3)),o=new ke(c,new Ge({side:ze,toneMapped:!1}));return o.name="End of the tunnel",o.frustumCulled=!1,o}const ue=ee.length/2,G=260,N=130,ct=2e4,ht=1.1,ft=[],dt=(r,t,a)=>{for(const{spans:l}of ft)for(const s of l)if(s.track===r&&t>s.from-a&&t<s.to+a)return s};function pt(r,t){var o;const{mouths:a}=r;let l=((o=a[0])==null?void 0:o.into)===!1||!a.length&&$e(r,t)===je.tunnel?0:1/0,s;function c(e,i){const f=Math.min(e>0?t-e:1/0,i<r.length?i-t:1/0);(!s||f>s.into)&&(s={from:e,to:i,into:f,mouth:e>0&&(i>=r.length||t-e<i-t)?e:i<r.length?i:-1e5})}for(const e of a)e.into?l=e.s:(c(l,e.s),l=1/0);return l<1/0&&c(l,r.length),s}const K=[0,0],_=[0,0],Y=[0,0];function mt(r,t){T(r,t-12,K),T(r,t,_),T(r,t+12,Y);const a=_[0]-K[0],l=_[1]-K[1],s=Y[0]-_[0],c=Y[1]-_[1];return(a*c-l*s)/(Math.hypot(a,l)*Math.hypot(s,c)||1)/12}function _t({clock:r=()=>performance.now(),phone:t=Re()}={}){let a,l,s=-1/0,c,o=1;const e=[],i={},f={track:void 0,at:0};function d(p){return f.track=void 0,E.deep=!1,E.portal=1/0,E.ride=void 0,c=void 0,o=1,ce(1,0,0),a&&p-s>ct&&(a.dispose(),l.geometry.dispose(),l.material.dispose(),a=l=void 0,e.length=0),!1}function m(p,g,w,y){if(!c||c.id!==p||c.track!==g||Math.abs(w-c.s)>60)return c={id:p,track:g,s:w,now:y,speed:0,effort:0,fresh:!0},1;const x=Math.min(.25,(y-c.now)/1e3);if(x<=0)return 0;const v=(w-c.s)/x,M=c.speed;c.speed=c.fresh?v:M+(v-M)*-Math.expm1(-x/.12);const b=c.fresh?0:(c.speed-M)/x;return c.effort+=(b-c.effort)*-Math.expm1(-x/.35),Object.assign(c,{s:w,now:y,fresh:!1}),x}function h(p,g,w,y){var le;const x=r();if(!p)return d(x);const{track:v,s:M}=p,b=y(p),F=m(g.id,v,M,x),q=M-(w.x-b.x)*Math.sin(b.yaw)-(w.z-b.z)*Math.cos(b.yaw),I=pt(v,q),O=(I==null?void 0:I.into)??-1/0;O>-700&&!a&&(a=t?me(G,Fe(G,4,!0)):me(G),l=lt(),e.push(a.mesh,l)),E.deep=O>((I==null?void 0:I.mouth)===(I==null?void 0:I.to)?3:0),E.portal=Math.abs(O);const oe=O>0?0:1;o+=Math.sign(oe-o)*Math.min(Math.abs(oe-o),F/1.1);const L=dt(v,q,N+G*1.5),ie=L?Math.min(1,Math.max(0,.5+Math.min(q-L.from,L.to-q)/8)):0;Object.assign(f,{track:v,at:q});const re=Math.min(30,Math.max(0,c.speed))/120;if(ce(o,M,re),a&&O>-700){s=x;const{uniforms:V}=a,Le=L&&q>L.to?L.to:I.from,Te=L&&q<L.from?L.from:I.to;if(a.mesh.visible=!L||q<=L.from||q>=L.to,a.mesh.visible&&a.place(v,q,N,Math.max(Le,I.from),Math.min(Te,I.to)),V.train.value.set(M,ue,1,1),V.smear.value=re,V.gain.value=1-.5*o,u(V.mouth.value,I.mouth),l.visible=E.portal<N+160,l.visible&&I.mouth>0){const W=y({track:v,s:I.mouth});l.position.set(W.x,W.y,W.z),l.rotation.y=W.yaw+(I.mouth===I.from?Math.PI:0);const U=C.dayMix.value;l.material.color.setRGB(.04+.9*U,.05+.9*U,.08+.9*U),y(p)}}return E.ride=Object.assign(i,{id:g.id,inside:!0,speed:Math.max(0,c.speed),effort:c.effort,bend:mt(v,q),tunnel:Math.min(1,Math.max(0,.5+O/12)),hall:ie,walls:O>0?ht+6*ie:0,portal:E.portal,doors:+!!g.doorsReleased,closing:!!g.doorsClosing,next:(le=Se(v,M))==null?void 0:le.name,crowd:0}),E.deep}function u(p,g){const[w,y,x]=C.skyLight.value,v=C.dayMix.value;p.set(g,.01+1.5*w*v,.012+1.5*y*v,.018+1.5*x*v)}function n(p){u(p.mouth.value,p.mouth.value.x),p.gain.value=1-.5*C.dayMix.value,c?p.train.value.set(c.s,ue,1,1):p.train.value.z=p.train.value.w=0}return{update:h,dimmed:n,parts:e,place:f}}const qe={west:-151.8,east:-17.8},ut="Rautatientori",{platform:ae}=Ye,gt=1.65,wt=2.95,Q={spring:3.2,rise:3},Bt=ae+Q.spring+Q.rise,vt={height:4.35,lines:[24.95,28.6,31.9,35.55,39.2,42.5,46.15],from:qe.west+2,pitch:5},xt=[-139,-122,-49,-34].flatMap(r=>[30.6,40.5].map(t=>({u:r,w:t,long:2.4,deep:.55}))),yt={w:38,half:.62,height:2.15},Mt={name:ut,ends:qe,level:ae,toLocal:Ke,toWorld:Ne,vault:Q,grid:vt,benches:xt,edge:gt,beyond:wt,house:Xe,site:Ue,lift:yt,openings:[],way:!0,folk:[26,40]};function X({name:r,toLocal:t},a){const l=a.stations.find(o=>o.name===r),s=[],c=[0,0];for(let o=l.from-24;o<=l.to+24;o+=2)T(a,o,c),s.push([...t(...c),o]);return s[0][0]>s.at(-1)[0]&&s.reverse(),(o,e=1)=>{let i=1;for(;i<s.length-1&&s[i][0]<o;)i++;const[f,d]=[s[i-1],s[i]],m=(o-f[0])/(d[0]-f[0]);return f[e]+(d[e]-f[e])*m}}const Dt=(r=ne)=>se(Mt,r);function se(r,t=ne){const{ends:a,vault:l,edge:s,beyond:c,lane:o,wide:e}=r,i=o!==1&&X(r,t[0]),f=o!==0&&X(r,t[1]),d=t.slice(0,4).map((h,u)=>({track:h,lane:u%2})).filter(h=>o===void 0||h.lane===o).map(({track:h,lane:u})=>{const n=X(r,h),[p,g]=[n(a.west,2),n(a.east,2)];return{track:h,lane:u,from:Math.min(p,g),to:Math.max(p,g)}}),m=h=>[f?f(h)-c:i(h)-s-e,i?i(h)+c:f(h)+s+e];return{...r,north:f,south:i,spans:d,walls:m,edges:h=>[f?f(h)+s:m(h)[0],i?i(h)-s:m(h)[1]],over(h,u){const[n,p]=m(h),g=(2*u-n-p)/(p-n);return ae+l.spring+l.rise*Math.sqrt(Math.max(0,1-g*g))}}}const j=.36,bt=.95,ge=.45;function Ht(r){const{ends:t,level:a,house:l,benches:s,toLocal:c,toWorld:o}=r;function e(h,u){if(h<t.west+j||h>t.east-j)return!1;const[n,p]=r.edges(h);if(u<n+ge||u>p-ge)return!1;const g=r.way&&u>l.panes[0]-j&&u<l.panes[1]+j?bt:j;return l&&h>l.west-g&&h<l.east+j&&u>l.north-j&&u<l.south+j?!1:!s.some(w=>Math.abs(h-w.u)<w.long/2+j&&Math.abs(u-w.w)<w.deep/2+j)}const i=(h,u,n)=>Ee(a,n)&&e(...c(h,u)),f=[t.west,t.east].flatMap(h=>r.walls(h).map(u=>o(h,u))),d=f.map(h=>h[0]),m=f.map(h=>h[1]);return{box:[Math.min(...d),Math.max(...d),Math.min(...m),Math.max(...m)],deep:!0,floor:(h,u,n)=>i(h,u,n)?a:-1/0,ceiling:(h,u,n)=>i(h,u,n)?a+2.3:-1/0}}const Ie=ee.cars.flatMap(({doors:r})=>r.map(({z:t})=>t)),zt=(r,t)=>[Ie[r]+(t?.42:-.42),.75+.35*t],we=(r,t)=>r*2+t;function kt(r,t){const a=Qe(Ze([r,t]));a();const l=Oe({attendance:Pe(r*7+1),locked:!0,ground:0,phase:a(),size:.92+.12*a(),skin:Math.sqrt(a()),hair:a(),choice:a(),coat:pe[Math.floor(a()*pe.length)]});return l.look=a,l.idles=a()<.6?de.phone:de.waiting,l.speed=1.2+.3*a(),l.stepping=Je(),l.shift=100*a(),l}const B=[0,0],D=[0,0];function Ft({track:r,s:t},a,l,s,c){const[o,e]=zt(l,s);T(r,t+o-.5,B),T(r,t+o+.5,D);const i=D[0]-B[0],f=D[1]-B[1],d=a*(ee.width/2-e)/(Math.hypot(i,f)||1);return c.x=(B[0]+D[0])/2-f*d,c.z=(B[1]+D[1])/2+i*d,c.y=te(r,t+o)+1.05,c.dx=f*Math.sign(a),c.dz=-i*Math.sign(a),c}const qt=9;function Vt(r=5){const t=[],a=[],l={};let s,c,o=0,e,i=!1;function f(d,m,h){t.length=0,s=d.id,o++;const u=new Set;for(let n=0;t.length<r&&n<40;n++){const p=kt(n+100*o,1982),g=Math.floor(p.look()*Ie.length),w=p.look()<.5?0:1;u.has(we(g,w))||(u.add(we(g,w)),Object.assign(p,{doing:"aboard",door:g,k:w,hand:p.look()<.5?1:-1,from:m,fresh:!0}),h&&(p.aboard=!1),t.push(p))}}return{list:t,follow(d,m,h,u){i=!!d,d&&(d.id!==s&&f(d,h,u),c=d,e=m)},take(d,m,h){const u=t.findIndex(n=>n.door===d.door&&n.k===d.k&&n.hand===m);u>=0&&t.splice(u,1),Object.assign(d,{doing:"aboard",hand:m,from:h,train:void 0,off:!1,fresh:!1,feet:void 0}),t.push(d)},leaving(d,m){const h=[];for(const u of t)u.from!==d&&m(u.door)&&(u.look()<.55||t.length-h.length>qt)&&h.push(u);for(const u of h)t.splice(t.indexOf(u),1);return h},people(d,m,h){const u=c&&e(c);if(!u)return a;if(!i&&Math.hypot(c.x-d.x,c.z-d.z)>230)return t.length=0,s=c=void 0,a;for(const n of t){Ft(u,n.hand,n.door,n.k,l);const p=.25*Math.sin(m*.05+n.shift),g=Math.atan2(l.dx,l.dz)+p,w=Math.min(.1,Math.max(0,m-(n.time??m))),y=n.dir===void 0?0:Math.atan2(Math.sin(g-n.dir),Math.cos(g-n.dir))*Math.exp(-w*7);n.dir=g-y,n.dx=Math.sin(n.dir),n.dz=Math.cos(n.dir),n.px=n.ax=l.x,n.pz=n.az=l.z,n.y=l.y,n.ground=0,n.walk=n.vx=n.vz=n.dt=0,n.rested=1,n.prop=n.idles,n.shown=!0,n.gaze=.4*Math.sin(m*.17+n.shift),n.time=m,n.wanted=n.attendance<h}return t}}}const Ae={edge:1.65,wide:6.2,beyond:2.95,vault:{spring:3.2,rise:2.4},folk:[10,14]},ve={...Ae,name:"Helsingin yliopisto",swedish:"Helsingfors universitet",paint:{rock:[.36,.47,.6]}},xe={...Ae,name:"Sörnäinen",swedish:"Sörnäs",paint:{wall:[.74,.56,.14]}},Z={"Helsingin yliopisto east":{...ve,lane:0,file:"yliopisto-east",ends:{west:-87.4,east:87.4},openings:[{at:"inner",u:-84.6,half:1.6,height:2.4}],seats:[-52,-20,20,52]},"Helsingin yliopisto west":{...ve,lane:1,file:"yliopisto-west",ends:{west:-86.3,east:86.3},openings:[{at:"inner",u:-83.5,half:1.6,height:2.4}],seats:[-52,-20,20,52]},"Sörnäinen east":{...xe,lane:0,file:"sornainen-east",ends:{west:-60,east:60},openings:[{at:"inner",u:57,half:1.6,height:2.4}],seats:[-38,-8,24]},"Sörnäinen west":{...xe,lane:1,file:"sornainen-west",ends:{west:-59.8,east:59.8},openings:[{at:"inner",u:56.8,half:1.6,height:2.4}],seats:[-38,-8,24]},Hakaniemi:{file:"hakaniemi",swedish:"Hagnäs",level:-21,ends:{west:-74.2,east:74.2},edge:1.65,beyond:2.95,vault:{spring:3.2,rise:2.7},grid:{height:4.35,lines:[-3.55,.05,3.65],pitch:5},benches:[-52,-30,48,62].map(r=>({u:r,w:0,long:2.4,deep:.55})),house:{west:15.2,east:32.4,north:-1.75,south:1.85},openings:[{at:"house west",w:.05,half:1.5,height:2.6},{at:"house east",w:.05,half:1.2,height:2.6},{at:"west",w:-.17,half:1.6,height:2.6},{at:"east",w:.28,half:.5,height:2.15,lift:!0},{at:"east",w:-1.62,half:.5,height:2.15,lift:!0}],folk:[14,20],paint:{wall:[.17,.33,.52]}}};function Wt(r,t=ne){if(Z[r].lane!==void 0)return It(r,t);const a=r,l=Z[r],[s,c]=t.map(n=>{const{s:p}=n.stations.find(g=>g.name===a);return[T(n,p,[0,0]),T(n,p+1,[0,0])]}),o=Math.hypot(s[1][0]-s[0][0],s[1][1]-s[0][1]),e=(s[1][0]-s[0][0])/o,i=(s[1][1]-s[0][1])/o,f=-(c[0][0]-s[0][0])*i+(c[0][1]-s[0][1])*e,d=s[0][0]-i*f/2,m=s[0][1]+e*f/2;return se({...l,key:r,name:a,toWorld:(n,p)=>[d+e*n-i*p,m+i*n+e*p],toLocal:(n,p)=>[e*(n-d)+i*(p-m),-i*(n-d)+e*(p-m)],site:{x:d,z:m,yaw:-Math.atan2(i,e)},grid:{...l.grid,from:l.ends.west+2}},t)}function It(r,t){const a=Z[r],{lane:l,ends:s,edge:c,wide:o,seats:e}=a,i=t[l],{s:f}=i.stations.find(({name:F})=>F===a.name),d=l?-1:1,[m,h,u]=[s.west+6,s.east-6,0].map(F=>T(i,f+d*F,[0,0])),n=Math.hypot(h[0]-m[0],h[1]-m[1]),p=(h[0]-m[0])/n,g=(h[1]-m[1])/n,w=d*(c+o/2),y=u[0]+g*w,x=u[1]-p*w,b=se({...a,key:r,toWorld:(F,q)=>[y+p*F-g*q,x+g*F+p*q],toLocal:(F,q)=>[p*(F-y)+g*(q-x),-g*(F-y)+p*(q-x)],site:{x:y,z:x,yaw:-Math.atan2(g,p)},level:te(i,f)+1.05,benches:[],grid:{height:4,lines:[-1.5*d,1.7*d].sort((F,q)=>F-q),from:s.west+2,pitch:5}},t);return b.benches=e.map(F=>({u:F,w:b.walls(F)[l]+d*.5,long:2.4,deep:.55})),b}export{ut as a,Z as b,Wt as c,Ie as d,Dt as e,Fe as f,Ht as g,ft as h,Bt as i,et as j,rt as k,Vt as l,_t as m,kt as n,we as p,Ft as s,me as t};
