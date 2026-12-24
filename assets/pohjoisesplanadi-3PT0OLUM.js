import{aa as M,an as D,a8 as A,D as F,ac as G}from"./core-ChpSasZx.js";import{w as C,k as P,b as $}from"./three-C8rxYLxJ.js";import{e as B,t as U,f as _,k as I}from"./kauppatori-DRjhw6On.js";import"./surface-zVOWyB2-.js";import"/hsl-3d/assets/data-2c0e693fcc52f8f7b816fb70.js";import"./coach-BhTswhSt.js";const N=[[834.12,696.728,851.72,695.718,[39,87,133,178,224,269]],[851.74,695.9,856.28,695.69,[34]],[856.25,695.435,873.6,694.6,[10,54,100,146,193,239]]];function K(L={value:null}){const g=[],b=[],w=[];for(const[y,h,k,z,x]of N){let p=function(a,e,r,c,i){const t=g.length/3;for(const[s,o,f,l=0,j=0]of[a,e,r,c])g.push(y+s*S-f*q,o,h+s*q+f*S),b.push(l,j,i,s);w.push(t,t+1,t+2,t,t+2,t+3)},v=function(a,e,r,c,i,t){p([a,r,i,0,0],[e,r,i,1,0],[e,c,i,1,1],[a,c,i,0,1],t)},n=function(a,e,r,c,i,t=1,s=.162){v(a,e,r,c,i,t);for(const o of[a,e])p([o,r,s],[o,c,s],[o,c,i],[o,r,i],t);for(const o of[r,c])p([a,o,s],[e,o,s],[e,o,i],[a,o,i],t);s>.19&&v(a,e,r,c,s,t)};const m=Math.hypot(z-h,k-y),S=(k-y)/m,q=(z-h)/m;n(0,m,1.66,19.09,.166,0,-.08);for(const[a,e,r,c]of[[1.63,4.36,.21,2],[4.36,4.51,.258,1],[9.54,9.74,.26,1],[9.74,9.81,.345,1],[17.46,17.64,.25,1],[17.64,17.91,.37,1],[17.91,18.83,.32,2],[18.83,19.15,.42,1]])n(0,m,a,e,r,c);for(let a=0;a<m-.52;a+=.57)n(a,a+.15,17.92,18.82,.38,1,.313);if(x.length>1){const a=y<850?.194:m-.194;n(a-.062,a+.062,2.51,17.92,.47,5,.329);for(let e=3;e<17.5;e+=2.38)n(a-.087,a+.087,e,e+.056,.494,2,.294)}for(const a of x){const e=a/16,r=x.length===1,c=a===39||a===239;for(const[i,t]of[[6.51,8.82],[11.03,13.94],[15.48,17.05]]){const s=i===11.03;if(i===6.51&&r)continue;const o=c&&i===6.51?7.53:i;v(e-.65,e+.65,o,t,.192,3);for(const f of[-1,1]){const l=e+f*.705;n(l-.075,l+.075,o-.06,t+.085,.315),s&&n(l-.055,l+.055,o-.44,o-.08,.37)}if(n(e-.65,e+.65,t,t+.083,.315),n(e-.809,e+.809,o-.137,o,.391),s&&(n(e-.903,e+.903,t+.12,t+.25,.421),n(e-.969,e+.969,t+.25,t+.34,.501),c||r))for(const f of[-1,1]){const l=e+f*.99;p([l,t+.32,.42],[e,t+.89,.42],[e,t+1.02,.42],[l,t+.45,.42],1)}}if(r||c){const i=r?1.27:.723,t=r?6.97:4.99;v(e-i,e+i,2.1,t,.293,4);for(const s of[-1,1]){const o=e+s*.124;n(o-.028,o+.028,3.54,3.91,.37,8,.296);const f=e+s*(i+.15);n(f-.135,f+.135,2.17,t+.16,.48),n(f-.21,f+.21,t-.13,t+.18,.567)}if(n(e-i-.43,e+i+.43,t+.18,t+.41,.62),r){for(const s of[-1,1]){const o=e+s*1.52;n(o-.116,o+.116,2.33,6.83,2.488,2,2.256),n(o-.178,o+.178,2.2,3.012,2.55,1,2.19)}for(const s of[-1,1]){const o=e+s*1.859;p([o,7.165,2.74],[o,7.165,.24],[o,8.295,.24],[o,7.747,1.49],5)}n(e-1.83,e+1.83,6.83,7.17,2.74,5,.24),p([e-1.88,7.17,2.74],[e+1.88,7.17,2.74],[e+1.88,8.295,.24],[e-1.88,8.295,.24],5),n(e-.051,e+.051,18.9,27.34,0,1,-.101);for(let s=0;s<24;s++){const o=(f,l)=>[e+f*.143,24.93+l*2.15,0,f/24,l];p(o(s,0),o(s+1,0),o(s+1,1),o(s,1),6)}}}else v(e-.532,e+.532,3.065,3.84,.236,7),n(e-.61,e+.61,3.84,3.93,.273)}}const d=new M;d.setIndex(w),d.setAttribute("position",new D(g,3)),d.setAttribute("panel",new D(b,4));const T=new A({uniforms:{grain:L,daylight:$,...P,...I,waveTime:C},side:F,vertexShader:`
uniform float waveTime;
attribute vec4 panel;
varying vec3 p;
varying vec2 uv0;
flat varying float k;
void main(){
p=position;uv0=panel.xy;k=panel.z;
if(k==6.){
float t=uv0.x;
p.z+=t*(.33*sin(t*9.-waveTime*3.4)+.125*sin(t*18.-waveTime*5.));
p.y-=.53*t*t+.115*t*sin(t*10.-waveTime*4.);
p.x-=t*t*.31;
}
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform sampler2D grain;
uniform bool daylight;
uniform float waveTime;
varying vec3 p;
varying vec2 uv0;
flat varying float k;
  ${B}
  ${U}
  ${_}
void main(){
vec3 eye=cameraPosition-p;
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sun=daylight?max(0.,dot(n,sunVector))*exposureAt(p,n,1.):0.;
float lamp=.38+.62*pow(.5+.5*cos((p.x-854.)*1.087),2.);
float wash=exp(-abs(p.y-6.)*.118)*lamp;
vec3 light=daylight?vec3(.729,.762,.815)+vec3(.433,.403,.322)*sun:vec3(.248,.309,.431)+vec3(.654,.418,.23)*wash;
vec3 c=vec3(.918,.752,.557);
float stucco=texture2D(grain,p.xy/5.6).r-.5;
float rain=texture2D(grain,p.xy/vec2(29.,294.)).r-.5;
float warp=texture2D(grain,p.xy/104.).r-.5;
if(k==0.){
c*=1.+.144*stucco+.078*rain+.098*warp;
c*=.81+.19*smoothstep(4.31,5.86,p.y);
c*=1.-.092*smoothstep(.22,.4,rain)*exp(-abs(p.y-15.)*.75);
float a=abs(p.y-9.6);
c*=.81+.19*smoothstep(.0,.44,a);
c*=.73+.27*smoothstep(0.,.86,17.55-p.y);
}
if(k==1.)c=vec3(.912,.873,.778);
if(k==2.){
vec2 joint=fract(p.xy*vec2(.913,2.31));
c=vec3(.576,.54,.495)*(.84+.16*smoothstep(.0,.043,min(joint.x,joint.y)));
}
if(k==5.)c=vec3(.271,.416,.397)*(.83+.17*smoothstep(.0,.045,fract(p.x*2.17)));
if(k==6.)c=min(abs(uv0.x-.375)*1.6,abs(uv0.y-.5))<.1?vec3(1.,.839,.042):vec3(.031,.379,.624);
c*=light*(.82+.18*max(n.y,0.)+.12*abs(n.z));
if(k==8.)c=vec3(.914,.684,.315)*(.78+.18*n.y);
if(k==4.){
vec2 m=abs(fract(uv0*vec2(2.,3.))-.5);
float edge=max(m.x,m.y);
float moulding=smoothstep(.316,.34,edge)-smoothstep(.341,.363,edge);
c=light*vec3(.351,.208,.126)*(.72+.38*smoothstep(.356,.428,edge)+.68*moulding+.26*rain);
c+=vec3(.138,.089,.036)*step(.805,uv0.y);
}
if(k==3.||k==7.){
vec2 q=uv0-.5;
float seed=fract(floor(p.x-q.x*1.3+.38)*.417+(p.y>15.?3.:p.y>10.?2.:1.)*.31);
float lit=step(.49,seed);
vec3 v=normalize(eye);
vec3 ray=reflect(-v,normalize(n+vec3(.076*(seed-.5),.05*warp,.0)));
float blind=step(.73,fract(seed*6.37));
vec3 reflected=daylight?photographedSky(ray,1.6):horizonColor(ray);
vec2 room=q-.16*v.xy/max(.16,dot(n,v));
float folds=.74+.26*sin(room.x*83.);
vec3 glass=daylight?vec3(.123,.143,.162):mix(vec3(.065,.088,.146),vec3(.94,.642,.312)*(.62+.38*seed),lit);
glass*=1.-.33*abs(room.y);
float slats=1.+.078*cos(p.y*109.)*(1.-smoothstep(.01,.055,fwidth(p.y)));
glass=mix(glass,(daylight?vec3(.564,.535,.453):glass*.72)*slats,blind*smoothstep(.25-seed*.48,.27-seed*.48,room.y));
glass*=mix(1.,folds,smoothstep(.18,.47,abs(room.x)));
float skyline=smoothstep(-.215,.096,ray.y+.021*warp);
reflected=mix(daylight?vec3(.261,.304,.325):vec3(.09,.103,.119),reflected,skyline);
glass=mix(glass,reflected,(daylight?.37:.12)+.37*pow(1.-abs(dot(v,n)),3.));
vec2 grid=uv0*vec2(k==7.?5.:3.,k==7.?1.:p.y>15.?2.:p.y>10.?5.:4.);
vec2 aa=max(vec2(.002),fwidth(grid)*.56);
vec2 bars=smoothstep(.463-aa,.463+aa,abs(fract(grid)-.5));
float rim=max(abs(q.x),abs(q.y));
c=mix(glass,vec3(.77,.756,.697)*light,max(max(bars.x,bars.y),smoothstep(.428,.464,rim)));
c*=1.-.27*smoothstep(.38,.5,rim);
}
#ifdef SNOW
c=snowCap(c,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),u=new G(d,T);return u.layers.enable(1),u.name="Pohjoisesplanadi 7",u}export{K as frontage,N as fronts};
