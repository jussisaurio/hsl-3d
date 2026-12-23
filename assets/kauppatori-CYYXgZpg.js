import{q as Me,d as ve,s as pe,e as N,c as le,r as Le}from"./three-75C2z6Or.js";import{ap as Pe,cF as Se,D as Te,M as De,a9 as K,g as ne,ch as ye,ai as Fe,aF as Re,I as B,a0 as Ue,K as O,b as Ae,bc as we,cs as Ee,az as ee,ax as qe,V as Ie,L as Ce,cP as We,cb as Ge,ac as Ze,b0 as je,a8 as Ve}from"./core-bq6CZGIr.js";import G from"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import{k as j}from"./street-strips-DtaqybPs.js";const xe="/detail-index.pack";function He(a){return typeof a=="string"&&a.startsWith("/city/openings/")}function Xe(a,e,r=xe){let o;return function(){return o??(o=e(r).then(async n=>{if(!n.ok)throw Error("Detail index HTTP "+n.status);const c=await n.json();Object.assign(a,c)}).catch(n=>{throw o=void 0,n}))}}var he;const ue=((he=G)==null?void 0:he[xe])&&Xe(G,be);function Be(a){return!G||typeof a!="string"||!a.startsWith("/")||a.startsWith("//")?a:"/hsl-3d/"+(G[a]??a.slice(1))}let ge=!0;queueMicrotask(()=>{ge=!1});async function be(a,e){var t,n;ge&&await Promise.resolve(),ue&&!G[a]&&He(a)&&((t=e==null?void 0:e.signal)==null||t.throwIfAborted(),await ue(),(n=e==null?void 0:e.signal)==null||n.throwIfAborted());const r=Be(a),o=await globalThis.fetch(r,e);return!G||!o.ok||r===a||!r.endsWith(".pack")?o:new Response(o.body.pipeThrough(new DecompressionStream("gzip")))}const f=new Pe(-1,1,1,-1,.5,2400),te=new ne,ke=new Ee;f.layers.set(1);let me;function Oe(){if(me===le())return;me=le();const[a,e,r]=pe.sunRay.value;te.set(a,Math.max(e,.05),r).normalize(),f.position.copy(te),f.lookAt(0,0,0),ke.copy(f.quaternion).invert(),E=!0}const _e=new Se({side:Te,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:1}),U={sunScroll:{value:new K},sunDepth:{value:null},sunMatrix:{value:new De},sunParams:{value:new ne(0,0,0)},sunSoft:{value:new K}},ht=`
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunMatrix;
uniform vec2 sunScroll;
uniform vec3 sunParams;
uniform vec2 sunSoft;
float sunTap(vec3 q,vec2 at,float lift){return texture(sunDepth,q+vec3(at,-lift));}

bool sunCoarse=false;
float sunVisibility(vec3 p,vec3 normal,float outside){

outside=mix(.8,outside,skyParams.z);
if(sunParams.z<=0.)return outside;
vec3 q=(sunMatrix*vec4(p+normal*sunParams.y,1.)).xyz*.5+.5;
float edge=max(abs(q.x-.5),abs(q.y-.5));
if(edge>.497)return outside;


q.xy+=sunScroll;
q.z-=.00003;
float cover=(1.-smoothstep(.35,.495,edge))*sunParams.z;
if(sunCoarse)return mix(outside,texture(sunDepth,q),cover);
vec2 d=vec2(.34,.17)*sunParams.x;
float sun=.5*(sunTap(q,d,0.)+sunTap(q,-d,0.));





if(sun>0.&&sunSoft.x>0.){
float far=0.;
vec2 at=vec2(.96,.28);
for(int i=0;i<12;i++){
if(i==4&&far>3.99){far=12.;break;}
float t=sqrt(1.-float(i)/12.);
far+=sunTap(q,at*t*sunSoft.x,t*sunSoft.y);
at=mat2(-.73737,.67549,-.67549,-.73737)*at;
}


sun=min(sun,smoothstep(0.,1.,far/6.-1.));
}
return mix(outside,sun,cover);
}
float exposureAt(vec3 p,vec3 normal,float outside){

float facing=dot(normal,sunVector);
if(facing<=0.){sunHit=sunUsed=0.;return 0.;}
float visible=sunVisibility(p,normal,outside);
sunHit=sunUsed=visible*facing;
return visible;
}


void groundSun(float exposure){
sunUsed=exposure*.743;
sunHit=sunUsed*pow(max(0.,sunRay.y)/.743,.5);
}
`;function Qe(a,e,r,o,t){const n=a>0?8-a:0,c=e>0?8-e:0;a&&fe(n,0,Math.abs(a),8,r,o,t),e&&fe(Math.max(0,-a),c,8-Math.abs(a),Math.abs(e),r,o,t)}function fe(a,e,r,o,t,n,c){for(let s=e;s<e+o;){const i=s+n&7,l=Math.min(8-i,e+o-s);for(let d=a;d<a+r;){const u=d+t&7,b=Math.min(8-u,a+r-d);c(d,s,u,i,b,l),d+=b}s+=l}}let V,H,de,ae=850,ze=!1,P,E=!0,oe,re,A;const F=new ne;function vt(){E=!0}function pt(a,e,r,o,t,n=!1){const c=U.sunParams.value,s=Me(),i=ve.value&&pe.sunLight.value[0]>0;if(c.z=i?1-ye.smoothstep(t,s?850:1900,s?1550:3e3):0,!c.z)return;Oe();const l=ze&&t<ae;if(n&&P&&A&&!l&&!E)return;if(!P){const y=N()?1024:2048;y===1024&&(ae=1300);const k=new Fe(y,y,Re);k.wrapS=k.wrapT=B,k.compareFunction=Ue,k.magFilter=k.minFilter=O,P=new Ae(y,y,{format:we,depthTexture:k}),c.x=1/y}const d=t<86||A===160&&t<116,u=t>440||A===1024&&t>=300,b=!s&&P.width>=2048&&t>(A===2048?620:760),M=d?160:b?2048:u?1024:448,p=M/8;F.set(r,18,o).applyQuaternion(ke);const h=Math.round(F.x/p)*p,z=Math.round(F.y/p)*p;!E&&!l&&oe===h&&re===z&&A===M||Je(a,e,h,z,M,t)}function Je(a,e,r,o,t,n){const c=U.sunParams.value,s=t/8,i=(r-oe)/s,l=(o-re)/s,d=!E&&t===A&&t>=1024&&Math.abs(r-V)<=t&&Math.abs(o-H)<=t&&n>=ae&&Math.abs(F.z-de)<400&&Math.abs(i)+Math.abs(l)===1;d||(V=r,H=o,de=F.z,f.far=t>1024?6400:2400,F.set(r,o,F.z).applyQuaternion(f.quaternion),f.position.copy(F).addScaledVector(te,f.far/2),f.updateMatrixWorld());const u=(r-V)/s&7,b=(o-H)/s&7,M=r-V-t/2,p=o-H-t/2,h=P.width/8;function z(L,m,w,v){f.left=M+L*s,f.bottom=p+m*s,f.right=f.left+w*s,f.top=f.bottom+v*s,f.updateProjectionMatrix()}function y(L,m,w,v,x,g){z(L,m,x,g),P.viewport.set(w*h,v*h,x*h,g*h),P.scissor.copy(P.viewport),P.scissorTest=d,a.setRenderTarget(P),a.render(e,f)}E=!1;const k=a.getRenderTarget(),R=e.overrideMaterial,q=e.background;try{e.background=null,e.overrideMaterial=_e,d?Qe(i,l,u,b,y):y(0,0,0,0,8,8),z(0,0,8,8),U.sunScroll.value.set(u/8,b/8),c.y=t/P.width*1.35,t>448||Le("soft")?U.sunSoft.value.set(0,0):U.sunSoft.value.set(.42/t,16/(f.far-f.near)),U.sunMatrix.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),ze=d,oe=r,re=o,A=t,U.sunDepth.value=P.depthTexture}catch(L){throw E=!0,L}finally{a.setRenderTarget(k),e.overrideMaterial=R,e.background=q}}function se(a,e){a.onerror&&a.removeEventListener("messageerror",a.onerror),a.onerror=e,e&&a.addEventListener("messageerror",e)}const Ye=3e4;async function $e(a,e,r=[],o){o==null||o.throwIfAborted();const t=a();let n,c;try{return await new Promise((s,i)=>{o&&(c=()=>i(o.reason),o.addEventListener("abort",c,{once:!0}),o.throwIfAborted()),t.onmessage=({data:l})=>s(l),se(t,i),n=setTimeout(()=>i(Error("Worker job timed out")),Ye),e instanceof Promise?e.then(l=>{t.onmessage&&!(o!=null&&o.aborted)&&t.postMessage(l,r)}).catch(i):e!==void 0&&t.postMessage(e,r)})}finally{c&&o.removeEventListener("abort",c),clearTimeout(n),t.onmessage=null,se(t,null),t.terminate()}}const X=192,_=new ee(new Uint8Array(X*X*4),X,X,qe);_.minFilter=_.magFilter=O;_.needsUpdate=!0;const yt={lampField:{value:_},lampCorner:{value:new K(1e6,1e6)}},wt={walls:new Map,stale:!1},xt=`
uniform sampler2D lampField;
uniform vec2 lampCorner;
vec3 localLamp(vec3 p,vec3 n,vec3 viewDir,float gloss){
float away=length(p.xz-cameraPosition.xz);
if(away>96.)return vec3(0.);
vec2 uv=(p.xz-lampCorner)/384.;
if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return vec3(0.);
vec4 sampleLight=textureLod(lampField,uv,0.);
if(sampleLight.a<.014)return vec3(0.);
vec3 source=sampleLight.rgb/sampleLight.a;
vec2 delta=(source.xy-.5)*36.;
float dy=source.z*128.-10.-p.y;
float weight=sampleLight.a*smoothstep(-1.5,2.,dy)*(1.-smoothstep(8.,13.,dy));


weight*=1.75/(1.+.03*dy*dy);
weight*=1.-smoothstep(59.,96.,away);
vec3 l=normalize(vec3(delta.x,max(.2,dy),delta.y));
float diffuse=max(0.,dot(n,l));
float shine=max(0.,dot(reflect(-viewDir,n),l));
return weight*vec3(1.,.726,.438)*(.13+1.15*diffuse+gloss*pow(shine,29.));
}
`;async function Ne({source:a,options:e}){return{image:await createImageBitmap(a,e)}}const Ke=3e4;function et(a,e=Ne){let r,o=0,t=!1;const n=new Map;function c(){if(!t){t=!0,r==null||r.terminate(),r=void 0;for(const i of n.values())i.retry()}}function s({data:{id:i,image:l,error:d}}){const u=n.get(i);if(!u)return l==null?void 0:l.close();d?u.fail(new Error(d)):u.accept({image:l})}return function(l,d={},{signal:u}={}){return new Promise((b,M)=>{u==null||u.throwIfAborted();const p=++o;let h;function z(){n.delete(p),clearTimeout(h),u==null||u.removeEventListener("abort",k)}function y(m){z(),M(m)}function k(){y(u.reason)}function R({image:m}){if(z(),u!=null&&u.aborted)return m.close();b(m)}const q={id:p,source:l,options:d};function L(){n.delete(p),clearTimeout(h),e(q).then(R,y)}if(u==null||u.addEventListener("abort",k,{once:!0}),t)return L();if(!r)try{r=a(),r.onmessage=s,se(r,c)}catch{return c(),L()}n.set(p,{accept:R,fail:y,retry:L}),h=setTimeout(c,Ke);try{r.postMessage(q)}catch{L()}})}}const tt=et(()=>new Worker(new URL("/hsl-3d/assets/decode-map.worker-BbJV9yGn.js",import.meta.url),{type:"module"}));async function at(a,e){const r=await be(a,{signal:e});if(!r.ok)throw Error(a+" HTTP "+r.status);const o=await tt(await r.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"},{signal:e});return e!=null&&e.aborted&&(o.close(),e.throwIfAborted()),o}const ot={value:0},Y={cloudDome:{value:null},domeReady:{value:!1}},rt=`
vec3 nightLights(vec3 ray,vec3 sky){
if(moonRay.y<-.03)return sky;
const float radius=.0078;
float c=dot(ray,moonRay);
if(c<.96)return sky;
float night=daylight?.0:skyParams.w;
float phase=.5-.5*dot(moonRay,sunRay);
sky+=vec3(.12,.135,.16)*night*phase*pow(max(0.,(c-.96)*25.),5.);
vec3 right=normalize(cross(vec3(0.,1.,0.),moonRay));
vec3 up=cross(moonRay,right);
vec2 p=vec2(dot(ray,right),dot(ray,up))/radius;
float r=length(p),aa=max(.02,fwidth(r));
if(r>1.+aa)return sky;
vec3 n=normalize(right*p.x+up*p.y-moonRay*sqrt(max(0.,1.-min(1.,r*r))));
float lit=smoothstep(-.03,.16,dot(n,sunRay));
float maria=.5+.25*sin(p.x*4.1+1.7*sin(p.y*3.2))+.25*sin(p.y*5.3+1.3*sin(p.x*4.7+.8));
vec3 disc=vec3(.98,.96,.90)*(.76+.24*maria);
float low=1.-smoothstep(.02,.32,moonRay.y);
disc*=mix(vec3(1.),vec3(1.,.77,.52),low);

float strength=daylight?.42*(1.-.55*skyParams.y):1.;
vec3 dark=daylight?sky:max(sky,sky*.8+vec3(.022,.026,.034)*night);
return mix(sky,mix(dark,disc,lit*strength),1.-smoothstep(1.-aa,1.+aa,r));
}
`,st=`
vec3 horizonColor(vec3 ray) {
if(!daylight) {
float facing = max(0.,dot(ray.xz,vec2(.8,.6)));
float lobe = facing*facing;

return mix(mix(vec3(.122,.196,.321),vec3(.335,.232,.262),lobe*lobe),vec3(.268,.222,.236),.75*weatherAir.x);
}
float facing = max(0.,dot(ray.xz,sunSide));
float lobe = facing*facing;

return mix(skyAway,skyGlow,mix(lobe*lobe,lobe,skyParams.y));
}


vec3 relight() {
if(skyParams.z>=1.)return vec3(1.);
const vec3 fill=vec3(.65,.73,.83), key=vec3(.55,.46,.35);

vec3 around=mix(vec3(dot(skyLight,vec3(.333))),skyLight,.5);
return mix((fill*around+sunHit*key*sunLight)/(fill+sunUsed*key),vec3(1.),selfLit);
}
vec3 airlight(vec3 eye, vec3 color) {
float rangeXZ=length(eye.xz);
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));


float haze=1.-exp2(-rangeXZ*(.000235+.00022*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(3500.,9400.,rangeXZ)*(1.-aerial));
if(daylight) {

haze=1.-(1.-haze)*exp2(-rangeXZ*.00042*(1.-smoothstep(40.,320.,cameraPosition.y)));
color*=relight();



float lit=smoothstep(0.,.58,sunHit*(1.-weatherAir.x));
vec2 p=(cameraPosition-eye).xz;
float up=upward(eye);
vec3 shade=mix(vec3(1.32,1.28,1.24),vec3(1.12,1.065,.99),up);

shade+=vec3(.16,.115,.035)*weatherAir.x;

shade+=vec3(.42,.32,.19)*(1.-up)*exp2(-.13*max(0.,cameraPosition.y-eye.y));
color*=mix(mix(shade,vec3(1.23,1.155,1.04),lit),vec3(1.),selfLit);

float shadow=sin(dot(p,vec2(.0031,-.002)))+.57*sin(dot(p,vec2(.0028,.0067)));
color*=mix(vec3(1.02,1.,.968),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow)*(1.-skyParams.y));
color=shown(color);

if(skyParams.y>0.){
float forward=pow(max(0.,dot(ray,sunRay)),6.);
float low=(1.-smoothstep(60.,420.,cameraPosition.y))*(1.-smoothstep(.2,.8,abs(ray.y)));
haze=1.-(1.-haze)*exp2(-rangeXZ*skyParams.y*low*(.0006+.0036*forward));
}
}else color=shown(color);
haze=1.-(1.-haze)*exp2(-rangeXZ*weatherAir.y*(1.-aerial));
return mix(color,horizonColor(ray),haze);
}
`,$=4,W={waveField:{value:null},ferries:{value:Array.from({length:$},()=>new Ie)},bends:{value:new Float32Array($)},speeds:{value:new Float32Array($)},boatCount:{value:0}};function gt(a,e,r){let o=0;for(const t of a){if(t.mode!=="ferry"||Math.hypot(e-t.x,r-t.z)>3800)continue;const n=(t.angle+(t.reverse?180:0))*Math.PI/180;if(W.ferries.value[o].set(t.x,t.z,-Math.sin(n),Math.cos(n)),W.bends.value[o]=t.bend||0,W.speeds.value[o]=ye.smoothstep(t.speed||0,.35,5.6),++o===W.ferries.value.length)break}W.boatCount.value=o}const nt=`
uniform sampler2D cloudDome;
uniform bool domeReady;
vec3 photographedSky(vec3 ray,float lod){



vec2 azimuth=daylight?sunSide:vec2(.8,.6);
vec3 photoSun=normalize(vec3(azimuth.x,1.11111,azimuth.y));
vec2 wind=vec2(sin(waveTime*.018),cos(waveTime*.013))*.077;
vec3 at=normalize(ray+vec3(wind.x,0.,wind.y)*ray.y*(1.-smoothstep(.82,.99,dot(ray,photoSun))));
vec2 axis=vec2(dot(at.xz,azimuth),dot(at.xz,vec2(-azimuth.y,azimuth.x)));
vec2 uv=vec2(.5+atan(axis.y,axis.x)*.15915494,asin(clamp(at.y,0.,1.))*.63661977);
vec3 radiance=textureLod(cloudDome,uv,lod).rgb;
vec3 horizon=horizonColor(at);

float overcast=1.-smoothstep(.02,.31,radiance.b-radiance.r);
if(daylight&&skyParams.x<1.){

vec3 soft=textureLod(cloudDome,uv,max(lod,2.6)).rgb;
radiance=mix(radiance,soft,.55*(1.-skyParams.x));
overcast=mix(overcast,1.-smoothstep(.0,.36,soft.b-soft.r),1.-skyParams.x);
}
if(!daylight){


vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,at.y));
vec3 bounce=mix(vec3(.28,.211,.195),vec3(.085,.096,.156),smoothstep(.0,.47,at.y));
float relief=textureLod(cloudDome,uv,lod+4.).g-radiance.g;
radiance=mix(clear,bounce*clamp(1.12+.9*relief-.3*radiance.g,.5,1.4),overcast);
return mix(horizon,radiance,smoothstep(.002,.145,at.y));
}
if(skyParams.x<1.){
float cosine=dot(ray,sunRay), glow=max(0.,cosine);
float height=clamp(at.y,0.,1.);


vec3 clear=mix(horizon,skyZenith,smoothstep(0.,.62,height));

float facing=max(0.,.5+.5*dot(normalize(at.xz+.0001),azimuth));
float band=exp(-pow((height-.17)*8.,2.));
clear+=vec3(.15,.035,.05)*skyParams.y*band*(1.-facing);
clear+=(skyGlow-clear)*skyParams.y*.55*pow(facing,3.)*exp(-height*4.6);
clear+=(vec3(.2,.13,.07)*pow(glow,20.)+vec3(.2,.17,.12)*pow(glow,240.))*(.25+.75*min(1.,sunLight.r));

float bright=smoothstep(.35,.98,radiance.g);
float under=pow(facing,1.5);
vec3 shade=mix(skyZenith,skyAway,.62)*.82;
vec3 fire=mix(skyAway,skyGlow,.35+.65*under)*(.82+.32*under);
vec3 cloud=mix(shade,fire,bright*(.4+.6*under));
clear=mix(clear,cloud,overcast*.86);
clear+=skyGlow*pow(glow,9.)*overcast*(1.-overcast)*1.5*skyParams.y;
radiance=mix(clear,radiance,skyParams.x);
radiance=mix(horizon,radiance,smoothstep(.0,.05+.095*skyParams.x,at.y));
float disc=smoothstep(.99994,.99998,cosine)*min(1.,sunLight.r)*(1.-.8*overcast);
return mix(radiance,vec3(1.,.97,.86),disc);
}
return mix(horizon,radiance,smoothstep(.002,.145,at.y));
}
`;async function it(){try{return await $e(()=>new Worker(new URL("/hsl-3d/assets/sea.worker-BJMQanL9.js",import.meta.url),{type:"module"}))}catch{const a=await fetch("/waves.bin");if(!a.ok)throw Error(a.status);return new Uint8Array(await a.arrayBuffer())}}function bt(a){const e=new ee(new Uint8Array([128,128,128,128]),1,1);e.wrapS=e.wrapT=B,e.generateMipmaps=!0,e.anisotropy=N()?1:2,e.magFilter=O,e.minFilter=Ce,e.needsUpdate=!0,W.waveField.value=e,it().then(s=>{if(s.length!==256*256*4)throw Error("Invalid wave field");e.dispose(),e.image={data:s,width:256,height:256},performance.mark("hsl-waves"),e.needsUpdate=!0}).catch(s=>console.warn("Using calm water",s));const r=new Uint8Array(256*256);let o=8125;for(let s=0;s<r.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,r[s]=o>>>24;const t=new ee(r,256,256,we);t.wrapS=t.wrapT=B,t.generateMipmaps=!0,t.magFilter=O,t.minFilter=We,t.needsUpdate=!0;const n=N();at(n?"/sky-2048.webp":"/sky-4096.webp").then(s=>{const i=new Ge(s);i.wrapS=B,i.needsUpdate=!0,Y.cloudDome.value=i,Y.domeReady.value=!0}).catch(()=>console.warn("Using procedural cloud cover"));const c=new Ze(new je(2,2),new Ve({depthWrite:!1,uniforms:{daylight:ve,waveTime:ot,...Y,weather:{value:t}},vertexShader:`
varying vec3 direction;
void main(){
vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
direction=ray*mat3(viewMatrix);
gl_Position=vec4(position.xy,1.,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D weather;
uniform float waveTime;
float clouds(vec2 uv){
mat2 r=mat2(1.71,1.19,-1.19,1.71);
float sum=0.,amp=.48;
for(int i=0;i<6;i++){
sum+=amp*texture2D(weather,uv).r;
uv=r*uv;
amp*=.535;
}
return sum;
}
varying vec3 direction;
      ${st}
      ${nt}
      ${rt}
void main(){
vec3 ray=normalize(direction);
if(domeReady){
gl_FragColor=vec4(nightLights(ray,photographedSky(ray,0.)),1.);
return;
}
vec3 horizon=horizonColor(ray);
vec3 zenith=daylight?skyZenith:vec3(.018,.035,.092);
vec3 sky=mix(horizon,zenith,sqrt(clamp(ray.y*1.7,0.,1.)));
if(daylight)sky+=vec3(.31,.22,.11)*sunLight*pow(max(0.,dot(ray,sunVector)),16.);
vec2 p=(cameraPosition.xz+ray.xz*1350./max(.045,ray.y+.035)+vec2(8.,3.)*waveTime)/184000.;
float layer=clouds(p);
float depth=smoothstep(.45,.7,layer)*smoothstep(.0,.11,ray.y);
float shade=clamp(.75+3.*(layer-clouds(p+.00062))-.63*(layer-.44),0.,1.);
vec3 vapor=daylight?mix(vec3(.58,.68,.78),vec3(1.,.992,.956),shade)*skyLight:mix(vec3(.19,.168,.197),vec3(.086,.112,.173),shade);
sky=mix(sky,vapor,depth*.94);
gl_FragColor=vec4(sky,1.);
}`}));return c.renderOrder=100,c.frustumCulled=!1,c.userData.first=!0,a.add(c),t}function ct({crop:a,yaw:e,pitchX:r,pitchZ:o,canopies:t,groups:n,lanes:c,apron:s}){const{x:i,z:l,pixelsWide:d,pixelsHigh:u,metresPerPixel:b}=a,M=d*b,p=u*b,h=j(i,l);if(j(i+M,l+p)!==h)throw Error("Invalid market crop or multiple tiles");if(!s.patches.length||j(s.x,s.z)!==h||s.patches.some(m=>m.length!==4||!m.every(Number.isFinite)||!(m[2]>0&&m[3]>0)))throw Error("Invalid market apron");const z=[],y=Math.cos(e),k=Math.sin(e);for(const[m,w,v,x="south"]of n){const g=v.split("/");if(x!=="north"&&x!=="south")throw Error("Invalid stall facing");g.forEach((S,D)=>{for(let T=0;T<S.length;T++){const I=S[T];if(I===" ")continue;const C=t[I];if(!C||!["produce","textiles"].includes(C.goods))throw Error("Unknown stall design "+I);const Z=(T-(S.length-1)*.5)*r,ie=(D-(g.length-1)*.5)*o,Q=i+m*b+Z*y+ie*k,J=l+w*b+ie*y-Z*k;if(!(Q>=i&&Q<i+M&&J>=l&&J<l+p))throw Error("Stall outside market crop");const ce=D===0&&(g.length>1||x==="north")?-1:1;z.push({x:Q,z:J,canopy:C,yaw:e,front:ce,heading:e+(ce<0?Math.PI:0)})}})}if(!z.length)throw Error("Empty market");for(const m of c){const[w,v,x,g]=m;if(m.length!==6||!m.every(Number.isFinite)||w===x&&v===g)throw Error("Invalid market lane");if(j(w,v)!==h||j(x,g)!==h)throw Error("Market lane outside tile")}function R(m,w,v,x,g){const S=g+Math.abs(v),D=g+Math.abs(x);if(m+S<=i||w+D<=l||m-S>=i+M||w-D>=l+p)return!1;const T=g*(Math.abs(v)+Math.abs(x));for(const I of z){const C=I.x-m,Z=I.z-w;if(Math.abs(C)<S&&Math.abs(Z)<D&&(!T||Math.abs(C*x-Z*v)<T))return!0}return!1}function q(m,w,v=1.92){return R(m,w,0,0,v)}function L({x:m,z:w,dx:v,dz:x,offset:g,length:S}){const D=v*S/2,T=x*S/2;return R(m+x*g+D,w-v*g+T,D,T,2.4)}return{tile:h,frame:{x:i,z:l,width:M,depth:p},apron:s,yaw:e,stalls:z,lanes:c,obstructed:q,crossesStalls:L}}const lt={crop:{x:750,z:726,pixelsWide:1600,pixelsHigh:640,metresPerPixel:.1},yaw:.046,pitchX:3.1,pitchZ:3.08,canopies:{o:{color:[.996,.464,.092],bounce:1,goods:"produce"},c:{color:[.954,.779,.496],bounce:.49,goods:"textiles"},w:{color:[.94,.935,.914],bounce:.08,goods:"textiles"}},groups:[[262,111,"oo/oo"],[444,116,"cc"],[762,98,"ww"],[851,96,"ww"],[938,89,"ww"],[358,203,"co/co"],[464,199,"o/o"],[537,195,"oo/oo"],[675,187,"cc/cc"],[748,184,"c/c"],[870,190,"w"],[929,157,"w"],[964,187,"w"],[174,307,"ooo/ oo"],[271,302,"oc/oo"],[347,298,"c/o"],[437,293,"o/o"],[541,288,"oo/oo"],[787,275,"o/o"],[859,274,"oc/oc"],[949,272,"oo/oo"],[990,373,"ww","north"],[1074,360,"o","north"],[1159,81,"w"],[1162,141,"w"],[1269,154,"w /ww"],[1377,164,"w"],[1452,159,"ww"],[1183,258,"w /ww"],[1273,254,"ww/w "],[1364,248,"ww/w "],[1453,244,"ww/ww"],[1415,342,"w","north"],[1492,340,"ww","north"],[1343,510,"oo/oo"],[1452,515,"oo/oo/o "]],apron:{x:825,z:749,patches:[[0,-2,75,18],[48,21,41,23]]},lanes:[[754,743,780,741.8,7,0],[772,750.8,828,748.6,9,0],[753,763.8,826,760.34,8,0],[809.3,739.9,809.9,751.5,4,0],[863,746.9,896,745.45,7,0],[861,757.5,899,755.8,7,0],[872.1,741.3,872.6,753,4,0],[854,765.8,894,764.2,6,0],[822,730.3,847,729.2,6,0]]},kt=ct(lt);export{be as a,st as b,U as c,ot as d,xt as e,wt as f,nt as g,Y as h,vt as i,lt as j,kt as k,yt as l,se as m,Be as n,W as o,tt as p,Xe as q,at as r,ht as s,$ as t,bt as u,pt as v,$e as w,gt as x};
