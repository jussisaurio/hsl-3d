import{computeOn as Q,RGBA8 as U,RGBA16F as V}from"./compute-CzCwkwqG.js";import{c as X,s as Y,K as Z,g as j}from"./three-D3PJCD5W.js";import{ad as A}from"./index-BX1K-Aku.js";import{N as $}from"./kauppatori-BeM12QNk.js";import{c as tt}from"./card-only-RD6dG7wJ.js";import{c as et,a as at}from"./road-car-BxvHQ4fO.js";import"./core-ChOuTcgi.js";import"./broad-list-uRrbIZsR.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-888a60f51aac539737b38131.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const q=64,L=64,rt=(t,f)=>`
struct Air{toWorld:mat4x4f,rays:vec4f,depth:vec4f,low:vec3f,cells:f32,near:vec3f,panes:f32,lamps:array<vec4f,${L*3}>}
@group(0)@binding(0)var<uniform> u:Air;
@group(0)@binding(1)var around:texture_2d<f32>;
@group(0)@binding(2)var soft:sampler;
@group(0)@binding(3)var light:texture_storage_3d<rgba16float,write>;
@group(0)@binding(4)var sum:texture_storage_3d<rgba16float,write>;
const N=${q};
var<private> lit:array<vec3f,${q}>;
fn far(k:f32)->f32{return u.depth.x*exp(u.depth.y*k);}
fn slice(t:f32)->f32{return log(max(t,u.depth.x)/u.depth.x)/u.depth.y;}
// Walls, lit windows and snow around, from the rows of bounce-light.js: four sides
// of the cell, filtered along the ground.
fn room(p:vec3f)->vec3f{
 let q=p/1.5-u.low;
 let at=q.xz/u.cells;
 if(any(at<vec2f(.02))||any(at>vec2f(.98))||q.y<0.||q.y>=15.){return vec3f(0.);}
 let level=clamp(q.y-.5,0.,14.99);let storey=floor(level);let up=level-storey;
 var all=vec4f(0.);
 for(var f=0;f<4;f++){
  let face=array<f32,4>(0.,1.,4.,5.)[f];
  let row=${2/3}+(face+at.y)/18.;
  all+=mix(textureSampleLevel(around,soft,vec2f((storey+at.x)/16.,row),0.),textureSampleLevel(around,soft,vec2f((min(storey+1.,15.)+at.x)/16.,row),0.),up);
 }
 // The map holds half the square root of light, and nothing inside of walls.
 let half=all.rgb/max(1.,all.a);
 return 4.*half*half*min(1.,all.a);
}
// Flakes and drops pass on most of the light nearly straight ahead: what comes
// towards you glares, what shines past you is a pale beam.
fn onward(c:f32)->f32{let g=max(0.,c);let h=g*g;return .55+.35*h+2.6*h*h*h*h;}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 if(id.x>=${t}u||id.y>=${f}u){return;}
 let at=(vec2f(id.xy)+.5)/vec2f(${t}.,${f}.)*2.-1.;
 let ray=normalize((u.toWorld*vec4f(at*u.rays.xy+u.rays.zw,-1.,0.)).xyz);
 let eye=u.toWorld[3].xyz;
 let count=i32(u.depth.w);
 for(var i=0;i<count;i++){
  let a=u.lamps[i*3];let b=u.lamps[i*3+1];let c=u.lamps[i*3+2];
  // Only the slices within its reach.
  let to=a.xyz-eye;let mid=dot(to,ray);let off=dot(to,to)-mid*mid;let span=a.w*a.w-off;
  if(span<=0.||mid+sqrt(span)<=u.near.x){continue;}
  let half=sqrt(span);
  let first=max(0,i32(slice(mid-half)));let last=min(N-1,i32(slice(mid+half)));
  for(var k=first;k<=last;k++){
   // The middle of a slice may miss a lamp that stands close to the sight.
   let t0=far(f32(k));let t1=far(f32(k)+1.);let t=clamp(mid,t0,t1)*.5+.25*(t0+t1);
   var d=a.xyz-(eye+ray*t);
   var shape=1.;var core=.10;
   if(b.w>1.5){
    // Along the lit panes of a tram or a bus.
    d+=b.xyz*clamp(-dot(d,b.xyz)/dot(b.xyz,b.xyz),-1.,1.);
   }
   let r2=dot(d,d);let away=sqrt(r2);
   if(b.w<.5){shape=.08+.92*smoothstep(c.w,min(1.,c.w+.45),-dot(d,b.xyz)/max(.05,away));}
   else if(b.w<1.5){
    let ahead=-dot(d,b.xyz);
    if(ahead<=0.){continue;}
    let aside=length(d+b.xyz*ahead)/ahead;
    // A headlight is a hand wide, and its beam only opens in front of it.
    core=.8;
    // Dipped: hardly anything above the height of the lamp.
    shape=exp(-aside*aside*c.w)*(1.-.85*smoothstep(-.01,.05,-d.y/ahead));
   }
   let fade=max(0.,1.-r2/(a.w*a.w));
   // What a slice sees of a light that is closer than the slice is thick.
   let thick=.12*(t1-t0);
   lit[k]+=c.rgb*shape*fade*fade*onward(dot(ray,d)/max(.05,away))/(r2+core+thick*thick);
  }
 }
 var gone=vec3f(0.);var left=1.;
 // Every second slice asks the cells, the others lie between.
 var now=vec3f(0.);var next=vec3f(0.);
 if(u.panes>0.){next=room(eye+ray*far(.5));}
 for(var k=0;k<N;k++){
  let t0=far(f32(k));let t1=far(f32(k)+1.);
  var here=lit[k];
  if(u.panes>0.){
   if((k&1)==0){now=next;let on=far(f32(k)+2.5);next=vec3f(0.);if(on<90.){next=room(eye+ray*on);}here+=u.panes*now;}
   else{here+=u.panes*.5*(now+next);}
  }
  let share=exp(-u.depth.z*(t1-t0));
  gone+=left*(1.-share)*here;
  left*=share;
  textureStore(light,vec3u(id.xy,u32(k)),vec4f(here,1.));
  textureStore(sum,vec3u(id.xy,u32(k)),vec4f(gone,left));
 }
}`,D=.5,N=120,ot=130;let y;const M=new Float32Array(40+L*12),B=Math.log(N/D)/q;function H(t){const f=Q(t),h=X(),[c,e]=h?[64,64]:[160,96],a=()=>f.texture(V,c,e,q);y={work:f,columns:c,rows:e,dark:f.texture(U,1,1),light:a(),sum:a(),fill:f.kernel({name:"light in the air",code:rt(c,e)})},A.airLight.value=y.light,A.airSum.value=y.sum}const kt=t=>(y||H(t),y.fill.built),F=[];let E=null,K,G=1/0,I=1/0;function lt(t,f){const{points:h,count:c,turn:e}=$;if(!h||E===h&&K===e&&Math.hypot(t.x-G,t.z-I)<6)return;E=h,K=e,G=t.x,I=t.z,F.length=0;const a=new Map;for(let l=0;l<c;l++){const[r,s,o]=h.subarray(3*l,3*l+3);if(!(Math.hypot(r-G,o-I)>ot))if(l<$.from||l<$.to){const n=l<$.from?1:Math.max(1,(s-f(r,o))/7);F.push([r,s,o,17*n,.3,34*n*n])}else{const n=Math.floor(r/5)+","+Math.floor(s/5)+","+Math.floor(o/5),i=a.get(n);i?(i[0]+=r,i[1]+=s,i[2]+=o,i[3]++):a.set(n,[r,s,o,1])}}for(const[l,r,s,o]of a.values())F.push([l/o,r/o,s/o,6,-2,Math.min(4,.6*o)])}const W=[];let b=0;function w(t,f,h,c,e,a,l,r,s,o=1){const n=Math.hypot(f-t.x,h-t.y,c-t.z);if(n-e>N)return;const i=W[b]??(W[b]=new Float32Array(13));b++,i.set([f,h,c,e,a[0],a[1],a[2],l,r[0]*o,r[1]*o,r[2]*o,s,n-e])}const nt=[1,.7,.4],O=[.86,.93,1],R=[1,.06,.02],it=[1,.86,.62],st=[0,-1,0];function ft(t,f,h,c){for(const{x:e,z:a,dx:l,dz:r,shape:s,alpha:o}of f??[]){if(Math.hypot(e-t.x,a-t.z)>N||!Number.isFinite(l+r))continue;const{half:n,lamps:i}=et[at(s)],u=c(e,a),p=.62*i[0]+.38*i[1],x=Math.hypot(e-t.x,a-t.z)<30?[-1,1]:[0];for(const g of x)w(t,e+l*n-r*p*g,u+(i[2]+i[3])/2,a+r*n+l*p*g,34,[l,-.022,r],1,O,22,120*o/x.length);w(t,e-l*n,u+(i[6]+i[7])/2,a-r*n,3.5,[-l,0,-r],1,R,1.2,3*o)}for(const{x:e,z:a,angle:l,mode:r}of h??[]){const s=tt[r];if(!s||Math.hypot(e-t.x,a-t.z)>N+20)continue;const o=l*Math.PI/180,n=Math.sin(o),i=-Math.cos(o),u=s.length/2,p=c(e,a),{front:x,rear:g}=s.lamps;for(const v of[-1,1])w(t,e+n*u-i*x.offset*v,p+x.height,a+i*u+n*x.offset*v,40,[n,-.022,i],1,O,18,130);w(t,e-n*u,p+g.height,a-i*u,4,[-n,0,-i],1,R,1.2,4),w(t,e,p+1.9,a,6,[n*u*.9,0,i*u*.9],2,it,0,3)}}function zt(t,f,{cars:h,actors:c,heightAt:e,thick:a,gather:l=!0}){const r=Y.lampMix.value;if(!(r>.02)||l&&!(a>0)||Z("lampair")||(y||H(t),!y.fill.ready))return T();const s=f.position,{work:o,columns:n,rows:i,light:u,sum:p,fill:x,dark:g}=y;lt(s,e),b=0;for(const[d,z,m,P,C,J]of F)w(s,d,z,m,P,st,0,nt,C,J);ft(s,h,c,e);const v=f.matrixWorld.elements,S=W.slice(0,b).filter(d=>(d[0]-s.x)*v[8]+(d[1]-s.y)*v[9]+(d[2]-s.z)*v[10]<d[3]);S.length>L&&(S.sort((d,z)=>d[12]-z[12]).length=L),M.set(v,0);const _=f.projectionMatrixInverse.elements,k=j.nearFrame.value;return M.set([_[0],_[5],_[12],_[13],D,B,a,S.length],16),M.set([k.x,k.y,k.z,k.w,0,0,0,k.w>0?1:0],24),S.forEach((d,z)=>{for(let m=0;m<12;m++)M[32+z*12+m]=m>7&&m<11?d[m]*r:d[m]}),x.run([{bind:[o.numbers(M),j.cityGlow.value??g,o.soft,u,p],groups:[Math.ceil(n/8),Math.ceil(i/8)]}]),A.airSpan.value.set(D,1/(B*q),1,l?1:0),!0}function T(){return A.airSpan.value.z=A.airSpan.value.w=0,!1}export{zt as lightAir,kt as prepareLampAir,T as rest};
