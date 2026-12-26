import{i as s,j as o,k as l}from"./three-CDJVdr04.js";import"./core-ChOuTcgi.js";function d({level:e,cells:r,frame:i,ray:a,power:f,air:n}){const t=new Float32Array(16);return t.set([...a,e,...f,i.base,...n,1/i.size]),t.set([e%o*r,Math.floor(e/o)*r,r],12),t}const c=e=>`
struct Light{ray:vec3f,level:f32,power:vec3f,base:f32,air:vec3f,metre:f32,corner:vec2f,cells:f32}
@group(0)@binding(0)var glow:texture_storage_2d<rgba8unorm,write>;
@group(0)@binding(1)var city:texture_2d<f32>;
@group(0)@binding(2)var shade:texture_2d<f32>;
@group(0)@binding(3)var ground:texture_2d<f32>;
@group(0)@binding(4)var soft:sampler;
@group(0)@binding(5)var<uniform> u:Light;
fn roof(q:vec2f)->f32{return textureSampleLevel(city,soft,q,0.).r;}
fn land(q:vec2f)->f32{return textureSampleLevel(ground,soft,q*${(e-1)/e}+${.5/e},0.).r;}
fn sunAt(q:vec2f,y:f32)->f32{return smoothstep(-1.,.4,y-textureSampleLevel(shade,soft,q,0.).r);}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 let st=(vec2f(id.xy)+.5)/u.cells;
 var at=st;
 let floorY=land(at);
 var y=max(u.base+u.level*${s}.,floorY+1.2);
 var own=roof(at);
 if(u.level>${l-1.5}){
  // The top level serves every roof above the field, up to its rim: there it
  // is the air over the highest roof within a cell or two.
  for(var i=0;i<8;i++){let a=f32(i)*.785398;own=max(own,roof(st+vec2f(cos(a),sin(a))*.0029));}
  y=max(y,own+1.);
 }else if(own>y){
  // A wall reads the street beside it, a roof the air above it.
  var found=false;
  for(var i=0;i<16&&!found;i++){
   let a=f32(i)*.785398;
   let q=st+vec2f(cos(a),sin(a))*select(6.,3.,i<8)*u.metre;
   if(roof(q)<y){at=q;found=true;}
  }
  if(!found){y=own+1.;}
 }
 var open=0.;var light=vec3f(0.);
 for(var i=0;i<16;i++){
  let a=(f32(i)+.5)*.39269908;
  let d=vec2f(cos(a),sin(a));
  var rise=0.;var wall=160.;
  let facing=max(0.,dot(-d,u.ray.xz));
  for(var k=0;k<11;k++){
   let r=2.+1.35*f32(k)*f32(k);
   let q=at+d*r*u.metre;
   let h=roof(q)-y;
   if(h<=0.){continue;}
   let s=h/sqrt(h*h+r*r);
   if(s<=rise){continue;}
   wall=min(wall,r);
   let mid=.5*(rise+s);let hit=y+r*mid/sqrt(max(.02,1.-mid*mid));
   var sunny=0.;
   if(facing>.05){sunny=sunAt(q-d*2.5*u.metre,hit);}
   light+=(s-rise)*(u.air*.42+u.power*facing*sunny);
   rise=s;
  }
  open+=1.-rise;
  // Paving below, seen as far as the first wall.
  let r=clamp(1.3*(y-floorY),1.5,wall*.75);
  let q=at+d*r*u.metre;
  light+=.7*(u.air*.5+u.power*max(0.,u.ray.y)*sunAt(q,land(q)+.6));
 }
 textureStore(glow,vec2i(id.xy)+vec2i(u.corner),vec4f(light/16.,open/16.));
}`;export{d as gatherNumbers,c as gatherWGSL};
