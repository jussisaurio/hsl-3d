// A finished picture made eight times smaller on the card: 8 bytes for 4 x 4 texels, without
// alpha. Every smaller level is made from the same level of the finished picture. Phones and
// Macs with an Apple card read ETC2, other computers BC1.
const head = `
@group(0)@binding(0)var picture:texture_2d<f32>;
@group(0)@binding(1)var<storage,read_write>to:array<u32>;
@group(0)@binding(2)var<uniform>how:vec4u; // first word, words in a row of blocks, first row, last row
var<private>px:array<vec3f,16>; // column by column`;

// For every block both ways to halve it, with one colour and one of eight tables for each half,
// and a plane of three colours for soft light, whichever comes nearest.
const etc2 = `
const tables=array<vec2f,8>(vec2f(2,8),vec2f(5,17),vec2f(9,29),vec2f(13,42),vec2f(18,60),vec2f(24,80),vec2f(33,106),vec2f(47,183));
struct Half{table:u32,bits:u32,error:f32}
// Texels of the second half: the right two columns, or the lower two rows.
fn second(i:u32,flip:u32)->u32{return select(i/8u,(i/2u)&1u,flip==1u);}
fn fit(base:vec3f,flip:u32,half:u32)->Half{
 var best=Half(0u,0u,1e9);
 for(var t=0u;t<8u;t++){
  var bits=0u;var error=0f;let step=tables[t];
  for(var i=0u;i<16u;i++){
   if(second(i,flip)!=half){continue;}
   var near=1e9;var pick=0u;
   for(var m=0u;m<4u;m++){
    let size=select(step.x,step.y,(m&1u)==1u);
    let d=clamp(base+select(size,-size,m>1u),vec3f(0),vec3f(255))-px[i];let e=dot(d,d);
    if(e<near){near=e;pick=m;}
   }
   error+=near;bits|=((pick&1u)<<i)|((pick>>1u)<<(i+16u));
  }
  if(error<best.error){best=Half(t,bits,error);}
 }
 return best;
}
fn six(v:vec3u)->vec3f{return vec3f((v<<vec3u(2,1,2))|(v>>vec3u(4,6,4)));}
fn turned(v:u32)->u32{return(v<<24u)|((v&0xff00u)<<8u)|((v>>8u)&0xff00u)|(v>>24u);}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 let size=textureDimensions(picture);let block=vec2u(id.x,id.y+how.z);
 if(block.x>=(size.x+3u)/4u||block.y>=how.w){return;}
 var mean=vec3f(0);var gx=vec3f(0);var gy=vec3f(0);
 for(var i=0u;i<16u;i++){
  let at=vec2u(i/4u,i%4u);
  let c=textureLoad(picture,min(block*4u+at,size-1u),0).rgb*255f;
  px[i]=c;mean+=c/16f;gx+=c*(f32(at.x)-1.5)/20f;gy+=c*(f32(at.y)-1.5)/20f;
 }
 var high=0u;var low=0u;var least=1e9;
 for(var flip=0u;flip<2u;flip++){
  var a=vec3f(0);var b=vec3f(0);
  for(var i=0u;i<16u;i++){if(second(i,flip)==0u){a+=px[i]/8f;}else{b+=px[i]/8f;}}
  let a5=vec3i(round(a*31f/255f));let b5=vec3i(round(b*31f/255f));let d=b5-a5;
  let close=all(d>=vec3i(-4))&&all(d<=vec3i(3));
  let a4=vec3u(round(a/17f));let b4=vec3u(round(b/17f));
  let a0=select(vec3f(a4*17u),vec3f((a5<<vec3u(3))|(a5>>vec3u(2))),close);
  let b0=select(vec3f(b4*17u),vec3f((b5<<vec3u(3))|(b5>>vec3u(2))),close);
  let one=fit(a0,flip,0u);let two=fit(b0,flip,1u);
  if(one.error+two.error<least){
   least=one.error+two.error;low=one.bits|two.bits;
   let u=vec3u(a5);let v=vec3u(d&vec3i(7));
   let bases=select((a4.r<<28u)|(b4.r<<24u)|(a4.g<<20u)|(b4.g<<16u)|(a4.b<<12u)|(b4.b<<8u),(u.r<<27u)|(v.r<<24u)|(u.g<<19u)|(v.g<<16u)|(u.b<<11u)|(v.b<<8u),close);
   high=bases|(one.table<<5u)|(two.table<<2u)|(select(0u,1u,close)<<1u)|flip;
  }
 }
 let most=vec3f(63,127,63);let corner=mean-1.5*(gx+gy);
 let o=vec3u(round(clamp(corner/255f,vec3f(0),vec3f(1))*most));
 let h=vec3u(round(clamp((corner+4f*gx)/255f,vec3f(0),vec3f(1))*most));
 let v=vec3u(round(clamp((corner+4f*gy)/255f,vec3f(0),vec3f(1))*most));
 let o8=six(o);let h8=six(h);let v8=six(v);var plane=0f;
 for(var i=0u;i<16u;i++){
  let c=clamp(floor((f32(i/4u)*(h8-o8)+f32(i%4u)*(v8-o8)+4f*o8+2f)/4f),vec3f(0),vec3f(255))-px[i];plane+=dot(c,c);
 }
 if(plane<least){
  // Red and green must not run over as a base with a difference, blue must: that names the plane.
  let r=(o.r<<25u)|((o.g>>6u)<<24u);
  let g=((o.g&63u)<<17u)|((o.b>>5u)<<16u);
  let c=(o.b>>3u)&3u;let e=(o.b>>1u)&3u;
  high=r|g|(c<<11u)|(e<<8u)|((o.b&1u)<<7u)|((h.r>>1u)<<2u)|2u|(h.r&1u);
  let dr=i32((high>>24u)&7u);let dg=i32((high>>16u)&7u);
  if(i32((high>>27u)&15u)+select(dr,dr-8,dr>3)<0){high|=1u<<31u;}
  if(i32((high>>19u)&15u)+select(dg,dg-8,dg>3)<0){high|=1u<<23u;}
  if(c+e<4u){high|=1u<<10u;}else{high|=7u<<13u;}
  low=(h.g<<25u)|(h.b<<19u)|(v.r<<13u)|(v.g<<6u)|v.b;
 }
 let at=how.x+block.y*how.y+block.x*2u;
 to[at]=turned(high);to[at+1u]=turned(low);
}`;

// Two colours and two between them, along the line on which the texels of the block lie.
const bc1 = `
struct Fit{words:vec2u,error:f32}
fn five(c:vec3u)->vec3f{return vec3f((c<<vec3u(3,2,3))|(c>>vec3u(2,4,2)));}
fn fit(a:vec3f,b:vec3f)->Fit{
 let most=vec3f(31,63,31);
 var c0=vec3u(round(clamp(a/255f,vec3f(0),vec3f(1))*most));var c1=vec3u(round(clamp(b/255f,vec3f(0),vec3f(1))*most));
 var w0=(c0.r<<11u)|(c0.g<<5u)|c0.b;var w1=(c1.r<<11u)|(c1.g<<5u)|c1.b;
 // The larger number first, or the card reads three colours and black.
 if(w0<w1){let c=c0;c0=c1;c1=c;let w=w0;w0=w1;w1=w;}
 let p=five(c0);let q=five(c1);let four=array<vec3f,4>(p,q,(2f*p+q)/3f,(p+2f*q)/3f);
 var bits=0u;var error=0f;
 for(var i=0u;i<16u;i++){
  var near=1e9;var pick=0u;
  for(var k=0u;k<select(4u,1u,w0==w1);k++){let d=four[k]-px[i];let e=dot(d,d);if(e<near){near=e;pick=k;}}
  error+=near;bits|=pick<<(2u*((i%4u)*4u+i/4u));
 }
 return Fit(vec2u(w0|(w1<<16u),bits),error);
}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 let size=textureDimensions(picture);let block=vec2u(id.x,id.y+how.z);
 if(block.x>=(size.x+3u)/4u||block.y>=how.w){return;}
 var mean=vec3f(0);var low=vec3f(255);var high=vec3f(0);
 for(var i=0u;i<16u;i++){
  let c=textureLoad(picture,min(block*4u+vec2u(i/4u,i%4u),size-1u),0).rgb*255f;
  px[i]=c;mean+=c/16f;low=min(low,c);high=max(high,c);
 }
 var line=high-low+vec3f(.01,.02,.005);
 for(var n=0u;n<6u;n++){
  var next=vec3f(0);
  for(var i=0u;i<16u;i++){let d=px[i]-mean;next+=d*dot(d,line);}
  if(dot(next,next)<1e-6){break;}
  line=next/max(max(abs(next.x),abs(next.y)),abs(next.z));
 }
 line=normalize(line);
 var least=1e9;var most=-1e9;
 for(var i=0u;i<16u;i++){let t=dot(px[i]-mean,line);least=min(least,t);most=max(most,t);}
 var best=fit(mean+line*most,mean+line*least);
 // Then the two colours that suit the chosen steps best.
 for(var n=0u;n<2u;n++){
  var aa=0f;var ab=0f;var bb=0f;var ax=vec3f(0);var bx=vec3f(0);
  for(var i=0u;i<16u;i++){
   let k=(best.words.y>>(2u*((i%4u)*4u+i/4u)))&3u;let a=array<f32,4>(1f,0f,2f/3f,1f/3f)[k];let b=1f-a;
   aa+=a*a;ab+=a*b;bb+=b*b;ax+=a*px[i];bx+=b*px[i];
  }
  let whole=aa*bb-ab*ab;
  if(whole<1e-4){break;}
  let next=fit((ax*bb-bx*ab)/whole,(bx*aa-ax*ab)/whole);
  if(next.error>=best.error){break;}
  best=next;
 }
 let at=how.x+block.y*how.y+block.x*2u;
 to[at]=best.words.x;to[at+1u]=best.words.y;
}`;
// The feature of the card, the format, the shader. The first that the card has.
export const kinds = [["texture-compression-etc2", "etc2-rgb8unorm", etc2], ["texture-compression-bc", "bc1-rgba-unorm", bc1]];

const blocks = (side) => Math.ceil(side / 4);
// Where each level lies in one buffer. A row of blocks there starts every 256 bytes.
export function levelsOf(w, h, levels) {
  let bytes = 0;
  return { list: Array.from({ length: levels }, (_, level) => {
    const across = blocks(Math.max(1, w >> level)), down = blocks(Math.max(1, h >> level)), row = Math.ceil(across * 8 / 256) * 256, at = bytes;
    bytes += row * down;
    return { level, across, down, row, at };
  }), bytes };
}
// The steps, about as much work each. `rows` of blocks are one step of the largest level.
export function stepsOf(list, rows) {
  const steps = [];
  for (let from = 0; from < list[0].down; from += rows) steps.push([{ ...list[0], from, to: Math.min(list[0].down, from + rows) }]);
  if (list.length > 1) steps.push(list.slice(1).map((one) => ({ ...one, from: 0, to: one.down })));
  return steps;
}

// Null where the card cannot read it: then pictures stay as they are.
export function makeBlocks(gl, work) {
  const kind = kinds.find(([feature]) => gl.device.features.has(feature));
  if (!kind) return null;
  const [, format, code] = kind, kernel = work.kernel({ name: "smaller pictures", code: head + code });
  return {
    // Never beside a hand on the map.
    get ready() { return kernel.ready && gl.quiet(); },
    // One step for every next(). The last one puts the small picture in the place of the large.
    *shrink(t) {
      const { gpu, w, h, levels } = t, { list, bytes } = levelsOf(w, h, levels), room = work.buffer(bytes);
      try {
        for (const step of stepsOf(list, 48)) {
          if (t.gpu !== gpu) return;
          t.used = gl.epoch;
          kernel.run(step.map(({ level, across, from, to, at, row }) => ({
            bind: [gpu.createView({ baseMipLevel: level, mipLevelCount: 1 }), room, work.numbers(new Uint32Array([at / 4, row / 4, from, to]))],
            groups: [Math.ceil(across / 8), Math.ceil((to - from) / 8)],
          })));
          yield;
        }
        if (t.gpu !== gpu) return;
        const small = gl.swapFor(t, format);
        for (const { level, across, down, row, at } of list)
          gl.encoder().copyBufferToTexture({ buffer: room, offset: at, bytesPerRow: row }, { texture: small, mipLevel: level }, [across * 4, down * 4]);
      } finally { gl.later(room); }
    },
  };
}
