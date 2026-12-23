import{s as Y,e as _,b as B,l as N,c as $,a as Q}from"./kauppatori-B4Rn5kxy.js";import{a3 as R,bh as Z,bi as q,h as S,aN as T,aI as W,a4 as X}from"./index-x7CLQyzV.js";import{a8 as E,D as H,ck as J,cj as K,C as tt,M as G,cA as A,a_ as L,cq as et,cn as P,ab as nt,g as I,cs as at}from"./core-bq6CZGIr.js";import{m as ot}from"./BufferGeometryUtils-DAjQ8SGl.js";import{u as j}from"./fleet-buffers-BHxLg-nM.js";import{d as rt}from"./three-IEhsUcIu.js";import{c as st}from"./surface-BG9W0aKo.js";import{carLook as it}from"./car-fleet-Bi7UHmp7.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import"./street-strips-DtaqybPs.js";import"./carriage-materials-KurRai1H.js";import"./car-model-BetkRHgi.js";const F=Object.freeze({pitch:5.7,inset:1.02});function*ct([l,w,e,o]){const t=Math.cos(e/1e3),f=Math.sin(e/1e3),h=o<0?-1:1;for(let r=0;r<Math.abs(o);r++)yield{x:l/10+t*F.pitch*r,z:w/10+f*F.pitch*r,dx:t*h,dz:f*h}}const O=240,D=95,V=Object.freeze({stands:5,pitch:.88,slant:.66}),U=[[.05,.055,.06],[.13,.19,.27],[.34,.07,.06],[.72,.73,.72],[.1,.26,.2],[.42,.34,.17],[.3,.31,.33]];function lt(){const l=[];function o(n,u){n.deleteAttribute("uv"),n=n.index?n.toNonIndexed():n,n.setAttribute("finish",new nt(new Float32Array(n.attributes.position.count).fill(u),1)),l.push(n)}function t(n,u,[x,M,v],[a,s,d]){const i=new I(x,M,v),c=new I(a,s,d),m=c.clone().sub(i),p=new P(u,u,m.length(),5,1,!0);p.applyQuaternion(new at().setFromUnitVectors(new I(0,1,0),m.normalize())),o(p.translate(...i.add(c).multiplyScalar(.5)),n)}for(const n of[-.53,.53]){o(new A(.335,.021,5,24).rotateY(Math.PI/2).translate(0,.335+.02,n),1),o(new A(.335-.027,.008,3,20).rotateY(Math.PI/2).translate(0,.335+.02,n),2);for(let u=0;u<4;u++){const x=u*Math.PI/4+.2,M=Math.cos(x)*.31,v=Math.sin(x)*.31;t(2,.0035,[.02,.355-M,n-v],[-.02,.355+M,n+v])}o(new A(.335+.045,.02,3,8,2.3).rotateY(Math.PI/2).translate(0,.335+.02,n),0)}const f=[0,.3,-.06],h=[0,.86,-.2],r=[0,.83,.33],g=[0,.355,-.53];t(0,.018,f,h),t(0,.02,f,r),t(0,.016,[0,.62,-.14],r),t(0,.01,g,f),t(0,.01,g,[0,.7,-.165]),t(0,.014,r,[0,.355,.53]),t(2,.012,h,[0,.95,-.225]),t(2,.012,r,[0,1.03,.27]);for(const n of[-1,1])t(2,.011,[0,1.03,.27],[n*.22,1.05,.24]),t(1,.016,[n*.22,1.05,.24],[n*.28,1.04,.1]),t(2,.007,[n*.07,.355,-.53],[n*.06,.73,-.53-.02]);o(new L(.13,.015,.34).translate(0,.74,-.53-.02),2),o(new et(.5,7,4).scale(.17,.08,.27).translate(0,.965,-.23),1),o(new P(.085,.085,.012,10).rotateZ(Math.PI/2).translate(.035,.3,-.06),2);const y=-.17;for(const n of[-.3,.42])t(3,.024,[y,0,n],[y,.68,n]),o(new L(.14,.012,.14).translate(y,.006,n),3),t(3,.024,[y,.68,n],[y,.76,n<0?n+.08:n-.08]);return t(3,.024,[y,.76,-.22],[y,.76,.34]),ot(l)}function ft(l){const w=new E({side:H,uniforms:{daylight:rt,...$,...N},vertexShader:`
attribute float finish;
varying vec3 world,norm,pigment;
varying float kind;
void main(){
vec3 p=position,n=normal;
if(finish<2.5){

if(instanceColor.r<0.)p=vec3(0.);
float vary=fract(sin(dot(instanceMatrix[3].xz,vec2(12.99,78.23)))*4375.5);
float a=(vary-.5)*.10,lean=.045+.03*vary;
p.x-=p.y*lean;
p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
p.z+=(vary-.5)*.22;
n.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*n.xz;
}
world=(instanceMatrix*vec4(p,1.)).xyz;
norm=mat3(instanceMatrix)*n;
kind=finish;
pigment=finish<.5?instanceColor:finish<1.5?vec3(.035):finish<2.5?vec3(.42,.43,.45):vec3(.50,.52,.54);
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,fragmentShader:`
uniform bool daylight;
varying vec3 world,norm,pigment;
varying float kind;
${Y}
${_}
${B}
void main(){
vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
if(!gl_FrontFacing)n=-n;
float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
float shine=pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
:mix(vec3(.20,.175,.175),vec3(.38,.385,.47),.5+.5*n.y)+1.35*localLamp(world,n,view,.4);
vec3 c=pigment*light+(daylight?.5*shine:0.);
#ifdef SNOW
c=snowOn(c,n,eye);
#endif
gl_FragColor=vec4(airlight(eye,c),1.);
}`}),e=new J(lt(),w,O);e.name="Bicycles",e.count=0,e.visible=e.frustumCulled=!1,e.instanceMatrix.setUsage(K),e.setColorAt(0,new tt),l.add(e);const o=new G,t=new G;let f;return{begin(h){f=h,e.count=0},add({x:h,z:r,bikes:g,seed:y,matrix:n}){const{stands:u,pitch:x,slant:M}=V;if((h-f.x)**2+(n[13]-f.y)**2+(r-f.z)**2>D*D||e.count+u>O)return!1;t.fromArray(n);const{array:v}=e.instanceColor;for(let a=0,s=u-g;a<u;a++){const d=y*(a+3)*37.7%1,i=s>0&&d*(u-a)<s;i&&s--,o.makeRotationY(Math.PI/2+M).setPosition(0,0,(a-(u-1)/2)*x);const c=e.count++,m=U[Math.floor(d*97)%U.length];e.setMatrixAt(c,o.premultiply(t));for(let p=0;p<3;p++)v[c*3+p]=i?-1:m[p]}return!0},finish(){e.visible=e.count>0,e.count&&(j(e.instanceMatrix,e.count),j(e.instanceColor,e.count))}}}const b=80,ht=.17,ut=.045,z=(l,w)=>l*4096+w;function dt({x:l,z:w,dx:e,dz:o}){const t=T(W([Math.round(l*10),Math.round(w*10)]));t();const f=t();if(f<ht)return;if(f>1-ut)return{x:l,z:w,dx:e,dz:o,bikes:V.stands-Math.floor(t()*3),seed:t(),alpha:1,matrix:null};const h=(t()-.5)*.5,r=(t()-.5)*.12,g=(t()-.5)*.03,y=it({shape:t(),paint:t()},!0);return{x:l+e*h-o*r,z:w+o*h+e*r,dx:e-o*g,dz:o+e*g,look:y,alpha:1,level:3,spin:t()*6,steer:(t()-.5)*.3,matrix:null}}function mt({x:l,z:w,dx:e,dz:o,look:t},f=0){const{half:h,width:r}=t?st[t.kind]:{half:2.45,width:.85};return{x:l,z:w,y:f,c:e,s:o,boxes:[{x:0,z:0,halfLength:h,halfDepth:r}]}}async function It(l){const w=await Q("/parking.json").then(a=>a.json()),e=new Map;for(const a of w){const s=z(Math.floor(a[0]/10/b),Math.floor(a[1]/10/b));e.has(s)?e.get(s).push(a):e.set(s,[a])}const o=new Map,t=X(),f=new Set;R("parking",(a,s)=>{const d=Math.floor(a/b),i=Math.floor(s/b);if(!f.has(z(d,i))){f.add(z(d,i));for(let c=d-1;c<=d+1;c++)for(let m=i-1;m<=i+1;m++)h(z(c,m))}return t.near(a,s)});function h(a){if(o.has(a))return o.get(a);const s=[];for(const d of e.get(a)??[])for(const i of ct(d)){const c=dt(i);c&&(s.push(c),t.add(mt(c,S(c.x,c.z))))}return o.set(a,s),s}const r=[];let g=1/0,y,n=0,u=0;const x=()=>r.length?S(r[0].x,r[0].z)+S(r.at(-1).x,r.at(-1).z):0;function M(a,s,d){g=a,y=s,n=d,r.length=0;const i=d+120;for(let c=Math.floor((a-i)/b);c<=Math.floor((a+i)/b);c++)for(let m=Math.floor((s-i)/b);m<=Math.floor((s+i)/b);m++)for(const p of h(z(c,m)))(p.x-a)**2+(p.z-s)**2<i*i&&(l.place(p),r.push(p));u=x()}const v=ft(l.group);return function(s,d){const{x:i,z:c}=s,m=Z(s.range);v.begin(d),(!((i-g)**2+(c-y)**2<60**2)||Math.abs(m-n)>40||x()!==u)&&M(i,c,m);for(let p=0;p<r.length;p++){const k=r[p],C=q(k,s,m);C<=.01||(k.look?l.park(k,C):!l.hidden(k.x,k.z)&&v.add(k)&&l.shade(k,.42))}v.finish()}}export{mt as groundOf,It as kerbside,dt as parkedAt};
