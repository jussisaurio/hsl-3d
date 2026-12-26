import{M as V}from"./core-ChOuTcgi.js";import{computeOn as Y}from"./compute-CzCwkwqG.js";import{g as u,s as G,c as C}from"./three-BJWsxplW.js";import{l as m}from"./kauppatori-OeZcwDFC.js";import"/hsl-3d/assets/data-cd5262d4309a92c8b07fc078.js";import"./card-only-RD6dG7wJ.js";const F=128,d=16,I=6,h=e=>`
struct View{toEye:mat4x4f,toWorld:mat4x4f,part:vec2f,size:vec2f,jitter:vec2f,turn:f32,rate:f32,
 low:vec3i,day:f32,cell:f32,metre:f32,corner:vec2f,ray:vec3f,row:f32,power:vec3f,strength:f32,air:vec3f,lampMix:f32,lampCorner:vec2f,full:f32,spare:f32}
// Four storeys a picture, or all when the eye has moved on by a cell.
fn storey(y:u32)->i32{return i32(y)+select(4*i32(u.turn),0,u.full>0.);}
const N=${e};const H=${d};
fn slot(c:vec3i)->u32{let m=vec3u(c&vec3i(N-1,H-1,N-1));return m.x+N*(m.z+N*m.y);}
// Which of the many places that share a slot this is.
fn mark(c:vec3i)->u32{let b=vec3u((c>>vec3u(${Math.log2(e)},${Math.log2(d)},${Math.log2(e)}))&vec3i(31,15,31));return 1u+b.x+32u*(b.z+32u*b.y);}
fn inside(c:vec3i)->bool{let q=c-u.low;return all(q>=vec3i(0))&&all(q<vec3i(N,H,N));}
`,D=e=>`${h(e)}
@group(0)@binding(0)var<uniform> u:View;
@group(0)@binding(1)var picture:texture_2d<f32>;
@group(0)@binding(2)var depths:texture_2d<f32>;
@group(0)@binding(3)var<storage,read_write> seen:array<atomic<u32>>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 let at=(vec2f(id.xy)+u.jitter)*8./u.size;
 if(any(at>=vec2f(1.))){return;}
 let grid=vec2f(textureDimensions(depths));
 let d=textureLoad(depths,vec2i(at*u.part*grid),0).r;
 if(d>=1.){return;}
 let e=u.toEye*vec4f(at*2.-1.,d*2.-1.,1.);
 let eye=e.xyz/e.w;
 // The cabin around a rider, or a hand, is no part of the street.
 if(-eye.z<2.5){return;}
 let p=(u.toWorld*vec4f(eye,1.)).xyz;
 let c=vec3i(floor(p/u.cell));
 if(!inside(c)){return;}
 let s=textureLoad(picture,vec2i(at*u.part*vec2f(textureDimensions(picture))),0).rgb;
 let peak=max(s.r,max(s.g,s.b));
 // Lit glass ends at white in the picture, but not in the street. Not much
 // more: the lamps light the street by themselves already.
 let l=s*s*(1.+(1.-u.day)*smoothstep(.8,1.,peak));
 let i=4u*slot(c);
 atomicAdd(&seen[i],u32(l.r*1024.));atomicAdd(&seen[i+1u],u32(l.g*1024.));atomicAdd(&seen[i+2u],u32(l.b*1024.));atomicAdd(&seen[i+3u],1u);
}`,E=e=>`${h(e)}
@group(0)@binding(0)var<uniform> u:View;
@group(0)@binding(1)var<storage,read_write> seen:array<vec4u>;
@group(0)@binding(2)var<storage,read_write> known:array<vec4f>;
@compute @workgroup_size(64)fn main(@builtin(global_invocation_id)id:vec3u,@builtin(workgroup_id)w:vec3u){
 let i=id.x+id.y*N*4;
 let s=seen[i];
 if(s.w==0u){return;}
 seen[i]=vec4u(0u);
 let m=vec3i(vec3u(i%N,i/(N*N),(i/N)%N));
 let c=u.low+((m-u.low)&vec3i(N-1,H-1,N-1));
 let now=vec3f(s.xyz)/(1024.*f32(s.w));
 let old=known[i];
 let mine=f32(mark(c));
 // The fourth number: whose cell this is, and how sure we are of it.
 var sure=select(0.,fract(old.w),floor(old.w)==mine);
 let part=max(u.rate,1./(1.+sure*40.));
 sure=min(.95,sure+.0245*min(1.,f32(s.w)));
 known[i]=vec4f(mix(old.rgb,now,select(part,1.,floor(old.w)!=mine)),mine+sure);
}`,B=e=>`${h(e)}
@group(0)@binding(0)var<uniform> u:View;
@group(0)@binding(1)var<storage,read> known:array<vec4f>;
@group(0)@binding(2)var<storage,read_write> light:array<array<u32,8>>;
@group(0)@binding(3)var city:texture_2d<f32>;
@group(0)@binding(4)var ground:texture_2d<f32>;
@group(0)@binding(5)var lamps:texture_2d<f32>;
@group(0)@binding(6)var shade:texture_2d<f32>;
@group(0)@binding(7)var soft:sampler;
fn uvOf(q:vec2f)->vec2f{return (q-u.corner)*u.metre;}
fn roof(q:vec2f)->f32{return textureSampleLevel(city,soft,uvOf(q),0.).r;}
fn land(q:vec2f)->f32{return textureSampleLevel(ground,soft,uvOf(q)*${64/65}+${.5/65},0.).r;}
fn sunAt(q:vec2f,y:f32)->f32{return smoothstep(-1.,.4,y-textureSampleLevel(shade,soft,uvOf(q),0.).r);}
// What a place looks like that nobody has looked at yet: grey, in the light of
// the sun, the sky and the street lamps.
fn guess(q:vec2f,y:f32,d:vec2f,flat:f32)->vec3f{
 var c=vec3f(0.);
 if(u.day>0.){
  let s=sunAt(q-d*1.5,y+flat*.6);
  c=u.day*mix(u.air*.42+u.power*max(0.,dot(-d,u.ray.xz))*s,.7*(u.air*.5+u.power*max(0.,u.ray.y)*s),flat);
 }
 if(u.lampMix>0.){
  let a=textureSampleLevel(lamps,soft,(q-d-u.lampCorner)/384.,0.).a;
  c=max(c,u.lampMix*(vec3f(.05,.05,.06)+a*vec3f(.42,.31,.19)));
 }
 return c*c;
}
fn look(q:vec2f,y:f32,d:vec2f,flat:f32)->vec3f{
 var sum=vec3f(0.);var sure=0.;
 // A wall stands a little before or behind the place where the map has it.
 for(var k=0;k<3;k++){
  let c=vec3i(floor(vec3f(q.x-d.x*(1.2-f32(k)*1.2)*(1.-flat),y,q.y-d.y*(1.2-f32(k)*1.2)*(1.-flat))/u.cell));
  let got=known[slot(c)];
  if(inside(c)&&floor(got.w)==f32(mark(c))){let w=fract(got.w);sum+=got.rgb*w;sure+=w;}
  if(flat>0.){break;}
 }
 if(sure>.6){return sum/sure;}
 return sum+(1.-sure)*guess(q,y,d,flat);
}
fn side(s:f32)->f32{return .5*(asin(clamp(s,-1.,1.))+s*sqrt(max(0.,1.-s*s)));}
fn pack(c:vec3f)->u32{let q=vec3u(clamp(sqrt(c)*.5,vec3f(0.),vec3f(1.))*vec3f(2047.,2047.,1023.)+.5);return q.x|(q.y<<11u)|(q.z<<22u);}
fn unpack(v:u32)->vec3f{let s=vec3f(f32(v&2047u)/2047.,f32((v>>11u)&2047u)/2047.,f32(v>>22u)/1023.)*2.;return s*s;}
@compute @workgroup_size(4,4,4)fn main(@builtin(global_invocation_id)id:vec3u){
 let c=u.low+vec3i(i32(id.x),storey(id.y),i32(id.z));
 let i=slot(c);
 let mine=mark(c);
 let old=light[i][6]>>2u==mine;
 // The storeys whose turn it is, and at once those cells that are new.
 if(old&&(c.y-u.low.y)/4!=i32(u.turn)){return;}
 let p=(vec3f(c)+.5)*u.cell;
 let floorY=land(p.xz);
 let own=roof(p.xz);
 light[i][6]=mine<<2u;
 if(p.y<floorY-.1||(own>p.y&&own>floorY+2.)){
  // In a house, or under one: an arcade takes what stands at its mouth, less
  // with every cell. A wall never asks here while a cell in the open is near.
  var given=array<vec3f,6>();var count=0.;
  if(p.y>=floorY-.1){for(var k=0;k<4;k++){
   let j=c+array<vec3i,4>(vec3i(1,0,0),vec3i(-1,0,0),vec3i(0,0,1),vec3i(0,0,-1))[k];
   let o=slot(j);let flags=light[o][6];
   if(!inside(j)||flags>>2u!=mark(j)||(flags&3u)==0u){continue;}
   count+=1.;
   for(var f=0;f<6;f++){given[f]+=unpack(light[o][f]);}
  }}
  for(var f=0;f<6;f++){light[i][f]=pack(given[f]*.7/max(1.,count));}
  if(count>0.){light[i][6]|=2u;}
  return;
 }
 light[i][6]=(mine<<2u)|1u;
 let high=max(.3,p.y-floorY);
 var sum=array<vec3f,6>();
 for(var a=0;a<16;a++){
  let turn=(f32(a)+.5)*.39269908;
  let d=vec2f(cos(turn),sin(turn));
  let toward=vec4f(max(d.x,0.),max(-d.x,0.),max(d.y,0.),max(-d.y,0.));
  var rise=0.;var wall=60.;var across=vec3f(0.);
  for(var k=0;k<11;k++){
   let r=.8+.55*f32(k)*f32(k);
   let q=p.xz+d*r;
   let h=roof(q)-p.y;
   if(h<=0.){continue;}
   let s=h/sqrt(h*h+r*r);
   if(s<=rise){continue;}
   if(rise==0.){wall=r;}
   let mid=.5*(rise+s);
   // A corner smaller than a cell sees itself, and its light would feed itself.
   let l=look(q,p.y+r*mid/sqrt(max(.02,1.-mid*mid)),d,0.)*min(1.,r/2.5);
   sum[2]+=l*.5*(s*s-rise*rise);
   across+=l*(side(s)-side(rise));
   rise=s;
  }
  var steep=1.;var near=0.;
  for(var k=0;k<4;k++){
   let far=min(wall,high*array<f32,4>(1.,2.5,6.5,16.)[k]);
   let s=high/sqrt(high*high+far*far);
   let q=p.xz+d*.5*(near+far);
   let l=look(q,land(q)+.3,d,1.);
   sum[3]+=l*.5*(steep*steep-s*s);
   across+=l*(side(steep)-side(s));
   steep=s;near=far;
   if(far>=wall){break;}
  }
  if(wall<60.&&near>=wall){
   let l=look(p.xz+d*wall,p.y-.5*high,d,0.)*min(1.,wall/2.5);
   sum[3]+=l*.5*steep*steep;
   across+=l*side(steep);
  }
  sum[0]+=across*toward.x;sum[1]+=across*toward.y;sum[4]+=across*toward.z;sum[5]+=across*toward.w;
 }
 for(var f=0;f<6;f++){
  let now=sum[f]*${(.39269908/Math.PI).toFixed(6)};
  light[i][f]=pack(select(now,mix(unpack(light[i][f]),now,.25),old));
 }
}`,P=e=>`${h(e)}
@group(0)@binding(0)var<uniform> u:View;
@group(0)@binding(1)var<storage,read> light:array<array<u32,8>>;
@group(0)@binding(2)var glow:texture_storage_2d<rgba8unorm,write>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 let up=storey(id.x/N);
 let c=u.low+vec3i(i32(id.x)%N,up,i32(id.y)%N);
 let i=slot(c);
 let v=light[i][id.y/N];
 let s=vec3f(f32(v&2047u)/2047.,f32((v>>11u)&2047u)/2047.,f32(v>>22u)/1023.);
 // How far to trust the cell. The light is stored times that, because the
 // shader divides by what it has mixed from several cells.
 let trust=array<f32,4>(0.,1.,.25,1.)[light[i][6]&3u];
 textureStore(glow,vec2i(i32(id.x)%N+up*N,i32(id.y)+i32(u.row)),vec4f(s,1.)*trust);
}`,p=1.5;let g,f=0,c;const T=new V,O=new ArrayBuffer(256),l=new Float32Array(O),U=new Int32Array(O);function J(e){const i=C()?F/2:F,t=Y(e),o=i*i*d;g={n:i,work:t,seen:t.buffer(o*16),known:t.buffer(o*16),light:t.buffer(o*32)};for(const[n,r]of Object.entries({splat:D,settle:E,trace:B,unroll:P}))g[n]=t.kernel({name:"bounce "+n,code:r(i)})}function te(e,i,t,o,n,r,x){const b=u.nearFrame.value;if(!u.cityGlow.value||i.position.y-x>70){b.w=0,c=void 0;return}if(g||J(e),!r)return;const{n:a,work:k,seen:q,known:_,light:z,splat:N,settle:M,trace:A,unroll:$}=g;if(![N,M,A,$].every(({ready:y})=>y))return;const L=i.position,s=[Math.floor(L.x/p)-a/2,Math.floor((x-3)/p),Math.floor(L.z/p)-a/2],S=u.cityGlow.value,W=!c||c.map!==S||s.some((y,H)=>y!==c.low[H]),j=W?d:4;c={map:S,low:s},f=(f+1)%64,T.copy(i.projectionMatrixInverse),l.set(T.elements,0),l.set(i.matrixWorld.elements,16),l.set([o/t.width,n/t.height,o,n,f*.7549%1,f*.5698%1,f%4,.06],32),U.set(s,40);const{frame:w}=r;l.set([G.dayMix.value,p,1/w.size,w.x,w.z],43),l.set([...r.ray,u.cityGlow.value.sourceTexture.h*2/3],48),l.set([...r.power,1,...r.air,G.lampMix.value],52),l.set([m.lampCorner.value.x,m.lampCorner.value.y,W?1:0],60);const v=k.numbers(l);N.run([{bind:[v,t.texture,t.depthTexture,q],groups:[Math.ceil(o/64),Math.ceil(n/64)]}]),M.run([{bind:[v,q,_],groups:[a*4/64,a*d/4]}]),e.initTexture(m.lampField.value),A.run([{bind:[v,_,z,r.city,r.ground,m.lampField.value,r.shade,k.soft],groups:[a/4,j/4,a/4]}]),$.run([{bind:[v,z,u.cityGlow.value],groups:[a*j/8,a*I/8]}]),b.set(s[0],s[1],s[2],a)}export{te as bounce};
