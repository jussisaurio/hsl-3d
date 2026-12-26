import{b as z,m as ee}from"./metro-Bqh2XIwX.js";import{cu as T,cv as te,aW as E,cF as $e,cs as He,ct as Ee,bI as se,bi as Pe}from"./index-DOAbI_DR.js";import{c as Re,s as C}from"./three-CDJVdr04.js";import{l as he}from"./metro-cabin-BjjdvfT0.js";import{p as _e}from"./card-only-RD6dG7wJ.js";import{aD as Me,aB as be,U as je,Y as Be,$ as De,m as Oe,B as ze,F as Q,ao as Ve,af as We,f as ce,a as fe,D as ke,ah as Fe,cG as Ce}from"./core-ChOuTcgi.js";import{p as Ue,a as Ge}from"./shelter-life-Dkp_eykO.js";import{p as de}from"./street-life-CqPZC9zx.js";import{f as Ne,t as Ke,a as Ye,c as pe}from"./hall-folk-BsrveKwA.js";import{h as Je,l as Qe,n as Xe}from"./footpath-CLa-FWqZ.js";import{s as Ze,l as et}from"./street-random-BXc0GSDN.js";const R=1.5,O=512,A={rock:0,bed:1,bench:2,steel:3,guard:4,cable:5,lamp:6};function tt(){const n=[[z.wall,z.bed],[z.wall,.6],[z.wall,1.3],[z.wall,1.95]];for(let s=0;s<=14;s++){const o=Math.PI*s/14;n.push([z.wall*Math.cos(o),z.spring+(z.crown-z.spring)*Math.sin(o)])}return n.push([-2.75,1.95],[-2.75,1.3],[-2.75,.6],[-2.75,z.bed]),n}function st(){const n=[],s=(e,l,f,h=0,m=Math.hypot(l[0]-e[0],l[1]-e[1]),w)=>n.push({a:e,b:l,kind:f,u0:h,u1:m,normals:w}),o=tt(),d=o.map((e,l)=>{const f=o[Math.max(0,l-1)],h=o[Math.min(o.length-1,l+1)],m=Math.hypot(h[0]-f[0],h[1]-f[1]);return[(f[1]-h[1])/m,(h[0]-f[0])/m]});let i=0;for(let e=1;e<o.length;e++){const l=Math.hypot(o[e][0]-o[e-1][0],o[e][1]-o[e-1][1]);s(o[e-1],o[e],A.rock,i,i+l,[d[e-1],d[e]]),i+=l}s([-2.75,z.bed],[z.wall,z.bed],A.bed,-2.75,z.wall),s([-2.75-.2,.32],[-2.1,.32],A.bench),s([-2.1,.32],[-2.1,z.bed],A.bench,.65,1.25);for(const e of[-.762,.762])s([e-.036,0],[e+.036,0],A.steel,1,1.07),s([e-.036,-.17],[e-.036,0],A.steel),s([e+.036,0],[e+.036,-.17],A.steel),s([e-.12,z.bed+.04],[e+.12,z.bed+.04],A.steel,0,.2);s([1.54,.12],[1.68,.12],A.guard),s([1.54,-.14],[1.54,.12],A.guard),s([1.68,.12],[1.68,-.14],A.guard);for(const[e,l]of[[1,[1.5,1.62,1.74,2.42]],[-1,[.86,1.5,1.62,2.42,2.54]]])for(const f of l){const h=e*(z.wall-.2),m=.032;s([h,f-m],[h-e*m,f],A.cable,f,f),s([h-e*m,f],[h,f+m],A.cable,f,f)}const{side:c,height:r}=z.lamp;for(const e of[1,-1])s([e*c,r-.07],[e*(c-.09),r],A.lamp,0,.5),s([e*(c-.09),r],[e*c,r+.07],A.lamp,.5,1);return n}function Ie(n,s=1,o=!1){const d=st().filter(({kind:f})=>!o||f!==A.cable&&f!==A.guard),i=[],c=[],r=[],e=Math.ceil((n-1)/s)+1;for(const{a:f,b:h,kind:m,u0:w,u1:p,normals:t}of d){const a=Math.hypot(h[0]-f[0],h[1]-f[1]),u=i.length/3,g=[(f[1]-h[1])/a,(h[0]-f[0])/a],[y,v]=t??[g,g];for(let x=0;x<e;x++)for(const[M,b,F]of[[f,w,y],[h,p,v]])i.push(M[0],M[1],Math.min(n-1,x*s)),c.push(F[0],F[1],m,b);for(let x=0;x<e-1;x++){const M=u+2*x;r.push(M,M+1,M+2,M+2,M+1,M+3)}}const l=new ze;return l.setAttribute("position",new Q(i,3)),l.setAttribute("shape",new Q(c,4)),l.setIndex(r),l}const at=`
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
`,nt=`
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
float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${R.toFixed(1)},ends.x,ends.y);
int slot=int(mod(k,${O}.));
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
vec3 world=p.xyz+d.xyz*(s-k*${R.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
at=vec3(o,s);
N=vec3(shape.xy,0.);
q=vec2(s,shape.w);
vec4 eye=modelMatrix*vec4(world,1.);
V=cameraPosition-eye.xyz;
gl_Position=projectionMatrix*viewMatrix*eye;
}`,ot=`
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${at}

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
}`,it=8,k=256;let S;function rt(){for(const n of lt());return S}function*lt(){if(S)return;const n=new Float32Array(k*k),s=new Uint8Array(k*k*4);function o(r,e,l,f,h){const m=Float32Array.from({length:e*l},(w,p)=>{const t=Math.sin(p*127.1+h*311.7)*43758.5453;return t-Math.floor(t)-.5});for(let w=0;w<k;w++)for(let p=0;p<k;p++){const t=p*e/k,a=w*l/k,u=Math.floor(t),g=Math.floor(a),y=(t-u)**2*(3-2*(t-u)),v=(a-g)**2*(3-2*(a-g)),x=(u+1)%e,M=(g+1)%l*e,b=g*e;r[w*k+p]+=f*((m[b+u]*(1-y)+m[b+x]*y)*(1-v)+(m[M+u]*(1-y)+m[M+x]*y)*v)}}for(let r=0,e=6,l=7,f=.5;r<5;r++,e*=2,l*=2,f*=.62)o(n,e,l,f,r+1),yield;const d=new Float32Array(k*k);o(d,5,4,.7,11),o(d,13,11,.3,12),yield;const i=(r,e)=>n[(e&k-1)*k+(r&k-1)],c=r=>Math.max(0,Math.min(255,Math.round(255*(.5+r))));for(let r=0;r<k;r++,r%64||(yield))for(let e=0;e<k;e++){const l=(r*k+e)*4;s.set([c(i(e,r)*.8),c((i(e+1,r)-i(e-1,r))*1.2),c((i(e,r+1)-i(e,r-1))*1.2),c(d[r*k+e])],l)}S||(S=_e(new Me(s,k,k,be,je)),S.wrapS=S.wrapT=Be,S.magFilter=De,S.minFilter=Oe,S.generateMipmaps=!0,S.anisotropy=8,S.needsUpdate=!0)}const $=[0,0],_=[0,0];function ue(n,s=Ie(n)){const o=new Float32Array(O*2*4),d=new Me(o,O,2,be,Ve),i={way:{value:d},first:{value:0},lid:{value:99},reach:{value:new fe(0,1e6)},ends:{value:new fe(0,1e6)},train:{value:new ce(0,0,0,0)},mouth:{value:new ce(-1e5,0,0,0)},smear:{value:0},gain:{value:1},grain:{value:rt()}},c=new We({defines:{MOVES:1,TILE:it.toFixed(1)},side:ke,uniforms:i,vertexShader:nt,fragmentShader:ot}),r=new Fe(s,c),e=r.position;r.frustumCulled=!1,r.name="Metro tunnel";let l,f=0,h=-1;function m(t,a){const u=a*R,g=a%O*4;T(t,u-.5,$),T(t,u+.5,_);const y=_[0]-$[0],v=_[1]-$[1],x=Math.hypot(y,v)||1;o.set([($[0]+_[0])/2-e.x,te(t,u),($[1]+_[1])/2-e.z,0],g),o.set([y/x,0,v/x,0],g+O*4)}function w(t,a,u,g,y){const v=Math.max(0,Math.floor((a-u)/R)),x=Math.min(Math.floor(t.length/R),v+n-1);T(t,a,$),(l!==t||v>h||x<f||Math.hypot($[0]-e.x,$[1]-e.z)>1500)&&(e.set(Math.round($[0]),0,Math.round($[1])),l=t,f=v,h=v-1);let M=!1;for(let b=h+1;b<=x;b++,M=!0)m(t,b);for(let b=f-1;b>=v;b--,M=!0)m(t,b);f=v,h=x,M&&(d.needsUpdate=!0),i.first.value=v,i.reach.value.set(Math.max(v,Math.floor(g/R)),Math.min(x,Math.ceil(y/R))),i.ends.value.set(g,y)}function p(){r.removeFromParent(),r.geometry.dispose(),d.dispose(),c.dispose()}return{mesh:r,uniforms:i,place:w,dispose:p}}function ht(){const d=[],i=[[-7,-2],[7,-2],[7,9],[-7,9]];i.forEach(([e,l],f)=>{const[h,m]=i[(f+1)%4];d.push(e,l,0,h,m,0,e,l,-90,e,l,-90,h,m,0,h,m,-90)});for(const e of[0,1,2,0,2,3])d.push(...i[e],-90);const c=new ze().setAttribute("position",new Q(d,3)),r=new Fe(c,new Ce({side:ke,toneMapped:!1}));return r.name="End of the tunnel",r.frustumCulled=!1,r}const me=ee.length/2,U=260,N=130,ct=2e4,ft=1.1,dt=[],Dt=new Map,pt=(n,s,o)=>{for(const{spans:d}of dt)for(const i of d)if(i.track===n&&s>i.from-o&&s<i.to+o)return i};function ut(n,s){var r;const{mouths:o}=n;let d=((r=o[0])==null?void 0:r.into)===!1||!o.length&&He(n,s)===Ee.tunnel?0:1/0,i;function c(e,l){const f=Math.min(e>0?s-e:1/0,l<n.length?l-s:1/0);(!i||f>i.into)&&(i={from:e,to:l,into:f,mouth:e>0&&(l>=n.length||s-e<l-s)?e:l<n.length?l:-1e5})}for(const e of o)e.into?d=e.s:(c(d,e.s),d=1/0);return d<1/0&&c(d,n.length),i}const K=[0,0],j=[0,0],Y=[0,0];function mt(n,s){T(n,s-12,K),T(n,s,j),T(n,s+12,Y);const o=j[0]-K[0],d=j[1]-K[1],i=Y[0]-j[0],c=Y[1]-j[1];return(o*c-d*i)/(Math.hypot(o,d)*Math.hypot(i,c)||1)/12}function Ot({clock:n=()=>performance.now(),phone:s=Re()}={}){let o,d,i=-1/0,c,r=1;const e=[],l={},f={track:void 0,at:0};function h(a){return f.track=void 0,E.deep=!1,E.portal=1/0,E.ride=void 0,c=void 0,r=1,he(1,0,0),o&&a-i>ct&&(o.dispose(),d.geometry.dispose(),d.material.dispose(),o=d=void 0,e.length=0),!1}function m(a,u,g,y){if(!c||c.id!==a||c.track!==u||Math.abs(g-c.s)>60)return c={id:a,track:u,s:g,now:y,speed:0,effort:0,fresh:!0},1;const v=Math.min(.25,(y-c.now)/1e3);if(v<=0)return 0;const x=(g-c.s)/v,M=c.speed;c.speed=c.fresh?x:M+(x-M)*-Math.expm1(-v/.12);const b=c.fresh?0:(c.speed-M)/v;return c.effort+=(b-c.effort)*-Math.expm1(-v/.35),Object.assign(c,{s:g,now:y,fresh:!1}),v}function w(a,u,g,y){var le;const v=n();if(!a)return h(v);const{track:x,s:M}=a,b=y(a),F=m(u.id,x,M,v),I=M-(g.x-b.x)*Math.sin(b.yaw)-(g.z-b.z)*Math.cos(b.yaw),q=ut(x,I),P=(q==null?void 0:q.into)??-1/0;P>-700&&!o&&(o=s?ue(U,Ie(U,4,!0)):ue(U),d=ht(),e.push(o.mesh,d)),E.deep=P>((q==null?void 0:q.mouth)===(q==null?void 0:q.to)?3:0),E.portal=Math.abs(P);const oe=P>0?0:1;r+=Math.sign(oe-r)*Math.min(Math.abs(oe-r),F/1.1);const L=pt(x,I,N+U*1.5),ie=L?Math.min(1,Math.max(0,.5+Math.min(I-L.from,L.to-I)/8)):0;Object.assign(f,{track:x,at:I});const re=Math.min(30,Math.max(0,c.speed))/120;if(he(r,M,re),o&&P>-700){i=v;const{uniforms:V}=o,Te=L&&I>L.to?L.to:q.from,Se=L&&I<L.from?L.from:q.to;if(o.mesh.visible=!L||I<=L.from||I>=L.to,o.mesh.visible&&o.place(x,I,N,Math.max(Te,q.from),Math.min(Se,q.to)),V.train.value.set(M,me,1,1),V.smear.value=re,V.gain.value=1-.5*r,p(V.mouth.value,q.mouth),d.visible=E.portal<N+160,d.visible&&q.mouth>0){const W=y({track:x,s:q.mouth});d.position.set(W.x,W.y,W.z),d.rotation.y=W.yaw+(q.mouth===q.from?Math.PI:0);const G=C.dayMix.value;d.material.color.setRGB(.04+.9*G,.05+.9*G,.08+.9*G),y(a)}}return E.ride=Object.assign(l,{id:u.id,inside:!0,speed:Math.max(0,c.speed),effort:c.effort,bend:mt(x,I),tunnel:Math.min(1,Math.max(0,.5+P/12)),hall:ie,walls:P>0?ft+6*ie:0,portal:E.portal,doors:+!!u.doorsReleased,closing:!!u.doorsClosing,next:(le=$e(x,M))==null?void 0:le.name,crowd:0}),E.deep}function p(a,u){const[g,y,v]=C.skyLight.value,x=C.dayMix.value;a.set(u,.01+1.5*g*x,.012+1.5*y*x,.018+1.5*v*x)}function t(a){p(a.mouth.value,a.mouth.value.x),a.gain.value=1-.5*C.dayMix.value,c?a.train.value.set(c.s,me,1,1):a.train.value.z=a.train.value.w=0}return{update:w,dimmed:t,parts:e,place:f}}const qe={west:-151.8,east:-17.8},wt="Rautatientori",{platform:ae}=Qe,gt=1.65,vt=2.95,X={spring:3.2,rise:3},Vt=ae+X.spring+X.rise,yt={height:4.35,lines:[24.95,28.6,31.9,35.55,39.2,42.5,46.15],from:qe.west+2,pitch:5},xt=[-139,-122,-49,-34].flatMap(n=>[30.6,40.5].map(s=>({u:n,w:s,long:2.4,deep:.55}))),Mt={w:38,half:.62,height:2.15},bt={name:wt,ends:qe,level:ae,toLocal:Ye,toWorld:Ke,vault:X,grid:yt,benches:xt,edge:gt,beyond:vt,house:Je,site:Ne,lift:Mt,openings:[],way:!0,folk:[26,40]};function J({name:n,toLocal:s},o){const d=o.stations.find(r=>r.name===n),i=[],c=[0,0];for(let r=d.from-24;r<=d.to+24;r+=2)T(o,r,c),i.push([...s(...c),r]);return i[0][0]>i.at(-1)[0]&&i.reverse(),(r,e=1)=>{let l=1;for(;l<i.length-1&&i[l][0]<r;)l++;const[f,h]=[i[l-1],i[l]],m=(r-f[0])/(h[0]-f[0]);return f[e]+(h[e]-f[e])*m}}const Wt=(n=se)=>ne(bt,n);function ne(n,s=se){const{ends:o,vault:d,edge:i,beyond:c,lane:r,wide:e,siding:l}=n,f=r!==1&&J(n,s[0]),h=r!==0&&J(n,s[1]),m=s.slice(0,4).map((a,u)=>({track:a,lane:u%2})).filter(a=>r===void 0||a.lane===r).map(({track:a,lane:u})=>{const g=J(n,a),[y,v]=[g(o.west,2),g(o.east,2)];return{track:a,lane:u,from:Math.min(y,v),to:Math.max(y,v)}}),w=a=>[h?h(a)-c:f(a)-i-e,l!==void 0?f(a)+i+e:f?f(a)+c:h(a)+i+e],p=a=>[h?h(a)+i:w(a)[0],l!==void 0?l-i:f?f(a)-i:w(a)[1]],t=a=>[f(a)+i,w(a)[1]];return{...n,north:h,south:f,spans:m,walls:w,edges:p,decks:l===void 0?[p]:[p,t],houses:n.houses??(n.house?[n.house]:[]),boards:[{edge:a=>p(a)[0],inward:1},l===void 0?{edge:a=>p(a)[1],inward:-1}:{edge:a=>t(a)[0],inward:1}],over(a,u){const[g,y]=w(a),v=(2*u-g-y)/(y-g);return ae+d.spring+d.rise*Math.sqrt(Math.max(0,1-v*v))}}}const H=.36,zt=.95,we=.45;function Ct(n){const{ends:s,level:o,house:d,houses:i,benches:c,toLocal:r,toWorld:e}=n;function l(p,t){if(p<s.west+H||p>s.east-H||!n.decks.some(u=>{const[g,y]=u(p);return t>=g+we&&t<=y-we}))return!1;const a=n.way&&t>d.panes[0]-H&&t<d.panes[1]+H?zt:H;return i.some(u=>p>u.west-a&&p<u.east+H&&t>u.north-H&&t<u.south+H)?!1:!c.some(u=>Math.abs(p-u.u)<u.long/2+H&&Math.abs(t-u.w)<u.deep/2+H)}const f=(p,t,a)=>Pe(o,a)&&l(...r(p,t)),h=[s.west,s.east].flatMap(p=>n.walls(p).map(t=>e(p,t))),m=h.map(p=>p[0]),w=h.map(p=>p[1]);return{box:[Math.min(...m),Math.max(...m),Math.min(...w),Math.max(...w)],deep:!0,floor:(p,t,a)=>f(p,t,a)?o:-1/0,ceiling:(p,t,a)=>f(p,t,a)?o+2.3:-1/0}}const Ae=ee.cars.flatMap(({doors:n})=>n.map(({z:s})=>s)),kt=(n,s)=>[Ae[n]+(s?.42:-.42),.75+.35*s],ge=(n,s)=>n*2+s;function Ft(n,s){const o=Ze(et([n,s]));o();const d=Ue({attendance:Ge(n*7+1),locked:!0,ground:0,phase:o(),size:.92+.12*o(),skin:Math.sqrt(o()),hair:o(),choice:o(),coat:pe[Math.floor(o()*pe.length)]});return d.look=o,d.idles=o()<.6?de.phone:de.waiting,d.speed=1.2+.3*o(),d.stepping=Xe(),d.shift=100*o(),d}const B=[0,0],D=[0,0];function It({track:n,s},o,d,i,c){const[r,e]=kt(d,i);T(n,s+r-.5,B),T(n,s+r+.5,D);const l=D[0]-B[0],f=D[1]-B[1],h=o*(ee.width/2-e)/(Math.hypot(l,f)||1);return c.x=(B[0]+D[0])/2-f*h,c.z=(B[1]+D[1])/2+l*h,c.y=te(n,s+r)+1.05,c.dx=f*Math.sign(o),c.dz=-l*Math.sign(o),c}const qt=9;function Ut(n=5){const s=[],o=[],d={};let i,c,r=0,e,l=!1;function f(h,m,w){s.length=0,i=h.id,r++;const p=new Set;for(let t=0;s.length<n&&t<40;t++){const a=Ft(t+100*r,1982),u=Math.floor(a.look()*Ae.length),g=a.look()<.5?0:1;p.has(ge(u,g))||(p.add(ge(u,g)),Object.assign(a,{doing:"aboard",door:u,k:g,hand:a.look()<.5?1:-1,from:m,fresh:!0}),w&&(a.aboard=!1),s.push(a))}}return{list:s,follow(h,m,w,p){l=!!h,h&&(h.id!==i&&f(h,w,p),c=h,e=m)},take(h,m,w){const p=s.findIndex(t=>t.door===h.door&&t.k===h.k&&t.hand===m);p>=0&&s.splice(p,1),Object.assign(h,{doing:"aboard",hand:m,from:w,train:void 0,off:!1,fresh:!1,feet:void 0}),s.push(h)},leaving(h,m){const w=[];for(const p of s)p.from!==h&&m(p.door)&&(p.look()<.55||s.length-w.length>qt)&&w.push(p);for(const p of w)s.splice(s.indexOf(p),1);return w},people(h,m,w){const p=c&&e(c);if(!p)return o;if(!l&&Math.hypot(c.x-h.x,c.z-h.z)>230)return s.length=0,i=c=void 0,o;for(const t of s){It(p,t.hand,t.door,t.k,d);const a=.25*Math.sin(m*.05+t.shift),u=Math.atan2(d.dx,d.dz)+a,g=Math.min(.1,Math.max(0,m-(t.time??m))),y=t.dir===void 0?0:Math.atan2(Math.sin(u-t.dir),Math.cos(u-t.dir))*Math.exp(-g*7);t.dir=u-y,t.dx=Math.sin(t.dir),t.dz=Math.cos(t.dir),t.px=t.ax=d.x,t.pz=t.az=d.z,t.y=d.y,t.ground=0,t.walk=t.vx=t.vz=t.dt=0,t.rested=1,t.prop=t.idles,t.shown=!0,t.gaze=.4*Math.sin(m*.17+t.shift),t.time=m,t.wanted=t.attendance<w}return s}}}const ve={low:!0,edge:1.65,beyond:2.95,vault:{spring:3.65,rise:0},paint:{wall:[.74,.72,.67],stone:[.66,.65,.62]},benches:[],deep:.25,rows:[.2,.8]},Le={edge:1.65,wide:6.2,beyond:2.95,vault:{spring:3.2,rise:2.4},folk:[10,14]},ye={...Le,name:"Helsingin yliopisto",swedish:"Helsingfors universitet",paint:{rock:[.36,.47,.6]}},xe={...Le,name:"Sörnäinen",swedish:"Sörnäs",paint:{wall:[.74,.56,.14]}},Z={"Helsingin yliopisto east":{...ye,lane:0,file:"yliopisto-east",ends:{west:-87.4,east:87.4},openings:[{at:"inner",u:-84.6,half:1.6,height:2.4,way:!0}],seats:[-52,-20,20,52]},"Helsingin yliopisto west":{...ye,lane:1,file:"yliopisto-west",ends:{west:-86.3,east:86.3},openings:[{at:"inner",u:-83.5,half:1.6,height:2.4,way:!0}],seats:[-52,-20,20,52]},"Sörnäinen east":{...xe,lane:0,file:"sornainen-east",ends:{west:-60,east:60},openings:[{at:"inner",u:57,half:1.6,height:2.4,way:!0}],seats:[-38,-8,24]},"Sörnäinen west":{...xe,lane:1,file:"sornainen-west",ends:{west:-59.8,east:59.8},openings:[{at:"inner",u:56.8,half:1.6,height:2.4,way:!0}],seats:[-38,-8,24]},Hakaniemi:{file:"hakaniemi",swedish:"Hagnäs",level:-21,ends:{west:-74.2,east:74.2},edge:1.65,beyond:2.95,vault:{spring:3.2,rise:2.7},grid:{height:4.35,lines:[-3.55,.05,3.65],pitch:5},benches:[-52,-30,48,62].map(n=>({u:n,w:0,long:2.4,deep:.55})),house:{west:14,east:34.2,north:-1.75,south:1.85},wayUp:"hakaniemi",bridge:{west:23.2,east:27.8,north:-9.05,low:4},openings:[{at:"house west",w:.05,half:1.5,height:2.6,way:!0},{at:"house east",w:.05,half:1.3,height:2.6,way:!0},{at:"west",w:-.17,half:1.6,height:2.6},{at:"east",w:.28,half:.5,height:2.15,lift:!0},{at:"east",w:-1.62,half:.5,height:2.15,lift:!0}],folk:[14,20],paint:{wall:[.17,.33,.52]}},Herttoniemi:{...ve,file:"herttoniemi",swedish:"Hertonäs",level:8.05,ends:{west:-92.8,east:40.2},houses:[{west:4.2,east:27.9,north:-2.2,south:2},{west:-92.7,east:-77.7,north:-2.8,south:.8}],openings:[{at:"house west",w:-.45,half:1.5,height:2.4},{at:"house east",w:-.4,half:1.2,height:2.4},{at:"house east",of:1,w:-1,half:1.6,height:2.4}],benches:[-62,-45,-28,-11].map(n=>({u:n,w:-.4,long:2.4,deep:.55})),folk:[14,20]},Itäkeskus:{...ve,file:"itakeskus",swedish:"Östra centrum",level:2,ends:{west:-68.7,east:68.7},siding:3.75,wide:6.2,houses:[{west:-68.6,east:-52.9,north:-4.2,south:.4},{west:-50.1,east:-38.3,north:-4,south:-.4},{west:-29.8,east:-18,north:-4,south:-.5},{west:46.9,east:68.6,north:-4.3,south:-.1},{west:-51.1,east:-37.8,north:12.8,south:16.2},{west:-30.6,east:-18,north:12.5,south:16.2},{west:50.2,east:68.6,north:12.2,south:16.2}],openings:[{at:"house west",of:1,w:-1.15,half:.6,height:2.4},{at:"house east",of:1,w:-2.8,half:.5,height:2.15,lift:!0},{at:"house east",of:2,w:-2.25,half:1.5,height:2.4},{at:"house west",of:3,w:-2.6,half:1.5,height:2.4},{at:"house west",of:4,w:13.5,half:.6,height:2.4},{at:"house east",of:4,w:14.7,half:.5,height:2.15,lift:!0},{at:"house east",of:5,w:14.3,half:1.4,height:2.4},{at:"house west",of:6,w:14,half:1.5,height:2.4},{at:"east",w:.5,half:.45,height:2.15,lift:!0},{at:"east",w:11.6,half:.45,height:2.15,lift:!0},{at:"inner",u:21.5,half:1.5,height:2.4}],benches:[[-8,-2.2],[8,-2.2],[34,-2.2],[-8,15.2],[6,15.2],[33,15.2]].map(([n,s])=>({u:n,w:s,long:2.4,deep:.55})),folk:[14,20]}};function Gt(n,s=se){if(Z[n].lane!==void 0)return At(n,s);const o=n,d=Z[n],[i,c]=s.map(t=>{const{s:a}=t.stations.find(u=>u.name===o);return[T(t,a,[0,0]),T(t,a+1,[0,0])]}),r=Math.hypot(i[1][0]-i[0][0],i[1][1]-i[0][1]),e=(i[1][0]-i[0][0])/r,l=(i[1][1]-i[0][1])/r,f=-(c[0][0]-i[0][0])*l+(c[0][1]-i[0][1])*e,h=i[0][0]-l*f/2,m=i[0][1]+e*f/2;return ne({...d,key:n,name:o,toWorld:(t,a)=>[h+e*t-l*a,m+l*t+e*a],toLocal:(t,a)=>[e*(t-h)+l*(a-m),-l*(t-h)+e*(a-m)],site:{x:h,z:m,yaw:-Math.atan2(l,e)},grid:{...d.grid,from:d.ends.west+2}},s)}function At(n,s){const o=Z[n],{lane:d,ends:i,edge:c,wide:r,seats:e}=o,l=s[d],{s:f}=l.stations.find(({name:F})=>F===o.name),h=d?-1:1,[m,w,p]=[i.west+6,i.east-6,0].map(F=>T(l,f+h*F,[0,0])),t=Math.hypot(w[0]-m[0],w[1]-m[1]),a=(w[0]-m[0])/t,u=(w[1]-m[1])/t,g=h*(c+r/2),y=p[0]+u*g,v=p[1]-a*g,b=ne({...o,key:n,toWorld:(F,I)=>[y+a*F-u*I,v+u*F+a*I],toLocal:(F,I)=>[a*(F-y)+u*(I-v),-u*(F-y)+a*(I-v)],site:{x:y,z:v,yaw:-Math.atan2(u,a)},level:te(l,f)+1.05,benches:[],grid:{height:4,lines:[-1.5*h,1.7*h].sort((F,I)=>F-I),from:i.west+2,pitch:5}},s);return b.benches=e.map(F=>({u:F,w:b.walls(F)[d]+h*.5,long:2.4,deep:.55})),b}export{Z as a,ue as b,tt as c,lt as d,Dt as e,Ut as f,Ae as g,dt as h,Ft as i,It as j,Wt as k,Ct as l,Ot as m,wt as n,Vt as o,ge as p,Gt as s,Ie as t};
