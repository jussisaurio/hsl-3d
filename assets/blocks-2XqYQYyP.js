const z=`
@group(0)@binding(0)var picture:texture_2d<f32>;
@group(0)@binding(1)var<storage,read_write>to:array<u32>;
@group(0)@binding(2)var<uniform>how:vec4u; // first word, words in a row of blocks, first row, last row
var<private>px:array<vec3f,16>; // column by column`,_=`
struct Fit{a:vec3f,b:vec3f,error:f32}
var<private>steps:array<u32,16>;
var<private>words:array<u32,4>;
fn weight(k:u32)->f32{return array<f32,8>(0,9,18,27,37,46,55,64)[k]/64f;}
fn put(at:u32,bits:u32,value:u32){
 let word=at/32u;let shift=at%32u;
 words[word]|=value<<shift;
 if(shift+bits>32u){words[word+1u]|=value>>(32u-shift);}
}
fn fit(p:vec3f,q:vec3f)->Fit{
 var a=round(clamp(p,vec3f(0),vec3f(255)));var b=round(clamp(q,vec3f(0),vec3f(255)));
 if(a.r+a.g+a.b>b.r+b.g+b.b){let c=a;a=b;b=c;}
 let line=b-a;let long=dot(line,line);var error=0f;
 for(var i=0u;i<16u;i++){
  var k=0u;if(long>0f){k=u32(round(clamp(dot(px[i]-a,line)/long,0f,1f)*7f));}
  steps[i]=k;let d=a+line*weight(k)-px[i];error+=dot(d,d);
 }
 return Fit(a,b,error);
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
  let most=max(max(abs(next.x),abs(next.y)),abs(next.z));
  if(most<1e-3){break;}
  line=next/most;
 }
 line=normalize(line);
 var least=1e9;var most=-1e9;
 for(var i=0u;i<16u;i++){let t=dot(px[i]-mean,line);least=min(least,t);most=max(most,t);}
 var best=fit(mean+line*least,mean+line*most);var kept=steps;
 // Then the two colours that suit the chosen steps best.
 for(var n=0u;n<3u;n++){
  var aa=0f;var ab=0f;var bb=0f;var ax=vec3f(0);var bx=vec3f(0);
  for(var i=0u;i<16u;i++){let b=weight(kept[i]);let a=1f-b;aa+=a*a;ab+=a*b;bb+=b*b;ax+=a*px[i];bx+=b*px[i];}
  let whole=aa*bb-ab*ab;
  if(whole<1e-4){break;}
  let next=fit((ax*bb-bx*ab)/whole,(bx*aa-ax*ab)/whole);
  if(next.error>=best.error){break;}
  best=next;kept=steps;
 }
 words[0]=0x53u|(8u<<13u);
 for(var c=0u;c<3u;c++){put(17u+c*16u,8u,u32(best.a[c]));put(25u+c*16u,8u,u32(best.b[c]));}
 for(var i=0u;i<16u;i++){for(var n=0u;n<3u;n++){put(127u-((i%4u)*4u+i/4u)*3u-n,1u,(kept[i]>>n)&1u);}}
 let at=how.x+block.y*how.y+block.x*4u;
 for(var i=0u;i<4u;i++){to[at+i]=words[i];}
}`,M=`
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
}`,F=[{feature:"texture-compression-astc",format:"astc-4x4-unorm",bytes:16,code:_},{feature:"texture-compression-bc",format:"bc1-rgba-unorm",bytes:8,code:M}],w=e=>Math.ceil(e/4);function q(e,i,a,r){let u=0;return{list:Array.from({length:a},(l,t)=>{const o=w(Math.max(1,e>>t)),n=w(Math.max(1,i>>t)),c=Math.ceil(o*r/256)*256,b=u;return u+=c*n,{level:t,across:o,down:n,row:c,at:b}}),bytes:u}}function L(e,i){const a=[];for(let r=0;r<e[0].down;r+=i)a.push([{...e[0],from:r,to:Math.min(e[0].down,r+i)}]);return e.length>1&&a.push(e.slice(1).map(r=>({...r,from:0,to:r.down}))),a}function T(e,i){const a=F.find(({feature:t})=>e.device.features.has(t));if(!a)return null;const{format:r,code:u}=a,l=i.kernel({name:"smaller pictures",code:z+u});return{get ready(){return l.ready},*shrink(t){const{gpu:o,w:n,h:c,levels:b}=t,{list:p,bytes:h}=q(n,c,b,a.bytes),v=i.buffer(h);try{for(const x of L(p,24)){if(t.gpu!==o)return;t.used=e.epoch,l.run(x.map(({level:m,across:d,from:f,to:s,at:g,row:y})=>({bind:[o.createView({baseMipLevel:m,mipLevelCount:1}),v,i.numbers(new Uint32Array([g/4,y/4,f,s]))],groups:[Math.ceil(d/8),Math.ceil((s-f)/8)]}))),yield}if(t.gpu!==o)return;const k=e.swapFor(t,r);for(const{level:x,across:m,down:d,row:f,at:s}of p)e.encoder().copyBufferToTexture({buffer:v,offset:s,bytesPerRow:f},{texture:k,mipLevel:x},[m*4,d*4])}finally{e.later(v)}}}}export{F as kinds,q as levelsOf,T as makeBlocks,L as stepsOf};
