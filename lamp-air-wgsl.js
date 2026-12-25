// The kernel of lamp-air.js. For each column of the picture it walks away from the
// eye, adds the light that every lamp sends through the points on the way, and how
// much of it falling snow, rain or haze has turned towards the eye by then.
export const slices = 64, mostLamps = 64;
export const lampAirWGSL = (columns, rows) => `
struct Air{toWorld:mat4x4f,rays:vec4f,depth:vec4f,low:vec3f,cells:f32,near:vec3f,panes:f32,lamps:array<vec4f,${mostLamps * 3}>}
@group(0)@binding(0)var<uniform> u:Air;
@group(0)@binding(1)var around:texture_2d<f32>;
@group(0)@binding(2)var soft:sampler;
@group(0)@binding(3)var light:texture_storage_3d<rgba16float,write>;
@group(0)@binding(4)var sum:texture_storage_3d<rgba16float,write>;
const N=${slices};
var<private> lit:array<vec3f,${slices}>;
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
  let row=${2 / 3}+(face+at.y)/18.;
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
 if(id.x>=${columns}u||id.y>=${rows}u){return;}
 let at=(vec2f(id.xy)+.5)/vec2f(${columns}.,${rows}.)*2.-1.;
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
}`;
