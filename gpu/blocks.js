// A finished picture made smaller on the card, in blocks of 4 x 4 texels. Every smaller level is
// made from the same level of the finished picture. Phones and Macs with an Apple card read
// ASTC, a quarter and with alpha. Other computers read BC1, an eighth and without. ETC2 was tried:
// half a block has one hue, and lit streets got teeth where their orange meets the blue.
const head = `
@group(0)@binding(0)var picture:texture_2d<f32>;
@group(0)@binding(1)var<storage,read_write>to:array<u32>;
@group(0)@binding(2)var<uniform>how:vec4u; // first word, words in a row of blocks, first row, last row
var<private>px:array<vec4f,16>; // column by column`;

// Two free colours and eight steps between them. A block with alpha has four steps.
//   bits 0 to 10    a grid of 4 x 4 weights, of three bits (0x53) or two (0x42)
//   bits 13 to 16   what the two ends hold: 8 is red, green, blue, 12 has alpha too
//   from 17 up      the ends, eight bits a number, by turns: r0 r1 g0 g1 b0 b1 (a0 a1)
//   from 127 down   the weights, row by row, their lowest bit first
// The ends are in the order of their sums, or the card reads them another way.
const astc = `
struct Fit{a:vec4f,b:vec4f,error:f32}
var<private>steps:array<u32,16>;
var<private>words:array<u32,4>;
fn weight(k:u32,fine:bool)->f32{if(fine){return array<f32,8>(0,9,18,27,37,46,55,64)[k]/64f;}return array<f32,4>(0,21,43,64)[k]/64f;}
fn put(at:u32,bits:u32,value:u32){
 let word=at/32u;let shift=at%32u;
 words[word]|=value<<shift;
 if(shift+bits>32u){words[word+1u]|=value>>(32u-shift);}
}
fn fit(p:vec4f,q:vec4f,fine:bool)->Fit{
 var a=round(clamp(p,vec4f(0),vec4f(255)));var b=round(clamp(q,vec4f(0),vec4f(255)));
 if(a.r+a.g+a.b>b.r+b.g+b.b){let c=a;a=b;b=c;}
 let line=b-a;let long=dot(line,line);let last=select(3f,7f,fine);var error=0f;
 for(var i=0u;i<16u;i++){
  var k=0u;if(long>0f){k=u32(round(clamp(dot(px[i]-a,line)/long,0f,1f)*last));}
  steps[i]=k;let d=a+line*weight(k,fine)-px[i];error+=dot(d,d);
 }
 return Fit(a,b,error);
}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
 let size=textureDimensions(picture);let block=vec2u(id.x,id.y+how.z);
 if(block.x>=(size.x+3u)/4u||block.y>=how.w){return;}
 var mean=vec4f(0);var low=vec4f(255);var high=vec4f(0);
 for(var i=0u;i<16u;i++){
  let c=textureLoad(picture,min(block*4u+vec2u(i/4u,i%4u),size-1u),0)*255f;
  px[i]=c;mean+=c/16f;low=min(low,c);high=max(high,c);
 }
 let fine=low.a>254.5;
 var line=high-low+vec4f(.01,.02,.005,0f);
 for(var n=0u;n<6u;n++){
  var next=vec4f(0);
  for(var i=0u;i<16u;i++){let d=px[i]-mean;next+=d*dot(d,line);}
  let most=max(max(abs(next.x),abs(next.y)),max(abs(next.z),abs(next.w)));
  if(most<1e-3){break;}
  line=next/most;
 }
 line=normalize(line);
 var least=1e9;var most=-1e9;
 for(var i=0u;i<16u;i++){let t=dot(px[i]-mean,line);least=min(least,t);most=max(most,t);}
 var best=fit(mean+line*least,mean+line*most,fine);var kept=steps;
 // Then the two colours that suit the chosen steps best.
 for(var n=0u;n<3u;n++){
  var aa=0f;var ab=0f;var bb=0f;var ax=vec4f(0);var bx=vec4f(0);
  for(var i=0u;i<16u;i++){let b=weight(kept[i],fine);let a=1f-b;aa+=a*a;ab+=a*b;bb+=b*b;ax+=a*px[i];bx+=b*px[i];}
  let whole=aa*bb-ab*ab;
  if(whole<1e-4){break;}
  let next=fit((ax*bb-bx*ab)/whole,(bx*aa-ax*ab)/whole,fine);
  if(next.error>=best.error){break;}
  best=next;kept=steps;
 }
 words[0]=select(0x42u|(12u<<13u),0x53u|(8u<<13u),fine);
 for(var c=0u;c<select(4u,3u,fine);c++){put(17u+c*16u,8u,u32(best.a[c]));put(25u+c*16u,8u,u32(best.b[c]));}
 let bits=select(2u,3u,fine);
 for(var i=0u;i<16u;i++){for(var n=0u;n<bits;n++){put(127u-((i%4u)*4u+i/4u)*bits-n,1u,(kept[i]>>n)&1u);}}
 let at=how.x+block.y*how.y+block.x*4u;
 for(var i=0u;i<4u;i++){to[at+i]=words[i];}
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
  for(var k=0u;k<select(4u,1u,w0==w1);k++){let d=four[k]-px[i].rgb;let e=dot(d,d);if(e<near){near=e;pick=k;}}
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
  px[i]=vec4f(c,1f);mean+=c/16f;low=min(low,c);high=max(high,c);
 }
 var line=high-low+vec3f(.01,.02,.005);
 for(var n=0u;n<6u;n++){
  var next=vec3f(0);
  for(var i=0u;i<16u;i++){let d=px[i].rgb-mean;next+=d*dot(d,line);}
  if(dot(next,next)<1e-6){break;}
  line=next/max(max(abs(next.x),abs(next.y)),abs(next.z));
 }
 line=normalize(line);
 var least=1e9;var most=-1e9;
 for(var i=0u;i<16u;i++){let t=dot(px[i].rgb-mean,line);least=min(least,t);most=max(most,t);}
 var best=fit(mean+line*most,mean+line*least);
 // Then the two colours that suit the chosen steps best.
 for(var n=0u;n<2u;n++){
  var aa=0f;var ab=0f;var bb=0f;var ax=vec3f(0);var bx=vec3f(0);
  for(var i=0u;i<16u;i++){
   let k=(best.words.y>>(2u*((i%4u)*4u+i/4u)))&3u;let a=array<f32,4>(1f,0f,2f/3f,1f/3f)[k];let b=1f-a;
   aa+=a*a;ab+=a*b;bb+=b*b;ax+=a*px[i].rgb;bx+=b*px[i].rgb;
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
// The first that the card has. `bytes` of a block, and whether it keeps alpha.
export const kinds = [
  { feature: "texture-compression-astc", format: "astc-4x4-unorm", bytes: 16, alpha: true, code: astc },
  { feature: "texture-compression-bc", format: "bc1-rgba-unorm", bytes: 8, alpha: false, code: bc1 },
];

const blocks = (side) => Math.ceil(side / 4);
// Where each level lies in one buffer. A row of blocks there starts every 256 bytes.
export function levelsOf(w, h, levels, each) {
  let bytes = 0;
  return { list: Array.from({ length: levels }, (_, level) => {
    const across = blocks(Math.max(1, w >> level)), down = blocks(Math.max(1, h >> level)), row = Math.ceil(across * each / 256) * 256, at = bytes;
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
  const kind = kinds.find(({ feature }) => gl.device.features.has(feature));
  if (!kind) return null;
  const { format, code } = kind, kernel = work.kernel({ name: "smaller pictures", code: head + code });
  return {
    alpha: kind.alpha,
    get ready() { return kernel.ready; },
    // One step for every next(). The last one puts the small picture in the place of the large.
    *shrink(t) {
      const { gpu, w, h, levels } = t, { list, bytes } = levelsOf(w, h, levels, kind.bytes), room = work.buffer(bytes);
      try {
        for (const step of stepsOf(list, 24)) {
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
