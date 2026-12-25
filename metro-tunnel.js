import { pictureOnly } from "./presentation/card-only.js";
import * as T from "three";
import { bore } from "./domain/metro.js";
import { railHeight, trackPoint } from "./domain/metro-line.js";

const ring = 1.5, slots = 512;
const part = { rock: 0, bed: 1, bench: 2, steel: 3, guard: 4, cable: 5, lamp: 6 };

// The section from the right foot over the crown to the left foot.
export function section() {
  const points = [[bore.wall, bore.bed], [bore.wall, 0.6], [bore.wall, 1.3], [bore.wall, 1.95]];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * i / 14;
    points.push([bore.wall * Math.cos(a), bore.spring + (bore.crown - bore.spring) * Math.sin(a)]);
  }
  points.push([-bore.wall, 1.95], [-bore.wall, 1.3], [-bore.wall, 0.6], [-bore.wall, bore.bed]);
  return points;
}
function strips() {
  const list = [], add = (a, b, kind, u0 = 0, u1 = Math.hypot(b[0] - a[0], b[1] - a[1]), normals) => list.push({ a, b, kind, u0, u1, normals });
  const wall = section();
  // Lumps push the rock along these. Two strips share them, or it would crack.
  const inward = wall.map((_, i) => {
    const p = wall[Math.max(0, i - 1)], q = wall[Math.min(wall.length - 1, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return [(p[1] - q[1]) / d, (q[0] - p[0]) / d];
  });
  let u = 0;
  for (let i = 1; i < wall.length; i++) {
    const d = Math.hypot(wall[i][0] - wall[i - 1][0], wall[i][1] - wall[i - 1][1]);
    add(wall[i - 1], wall[i], part.rock, u, u + d, [inward[i - 1], inward[i]]);
    u += d;
  }
  add([-bore.wall, bore.bed], [bore.wall, bore.bed], part.bed, -bore.wall, bore.wall);
  // A bench over the cable duct on the left.
  add([-bore.wall - 0.2, 0.32], [-2.1, 0.32], part.bench);
  add([-2.1, 0.32], [-2.1, bore.bed], part.bench, 0.65, 1.25);
  for (const o of [-0.762, 0.762]) {
    add([o - 0.036, 0], [o + 0.036, 0], part.steel, 1, 1.07);
    add([o - 0.036, -0.17], [o - 0.036, 0], part.steel);
    add([o + 0.036, 0], [o + 0.036, -0.17], part.steel);
    add([o - 0.12, bore.bed + 0.04], [o + 0.12, bore.bed + 0.04], part.steel, 0, 0.2);
  }
  add([1.54, 0.12], [1.68, 0.12], part.guard);
  add([1.54, -0.14], [1.54, 0.12], part.guard);
  add([1.68, 0.12], [1.68, -0.14], part.guard);
  for (const [side, heights] of [[1, [1.5, 1.62, 1.74, 2.42]], [-1, [0.86, 1.5, 1.62, 2.42, 2.54]]])
    for (const h of heights) {
      const o = side * (bore.wall - 0.2), r = 0.032;
      add([o, h - r], [o - side * r, h], part.cable, h, h);
      add([o - side * r, h], [o, h + r], part.cable, h, h);
    }
  const { side, height } = bore.lamp;
  for (const s of [1, -1]) {
    add([s * side, height - 0.07], [s * (side - 0.09), height], part.lamp, 0, 0.5);
    add([s * (side - 0.09), height], [s * side, height + 0.07], part.lamp, 0.5, 1);
  }
  return list;
}
// `every` how many rings of 1.5 m, and `plain` without what one only sees close by.
export function tube(rings, every = 1, plain = false) {
  const list = strips().filter(({ kind }) => !plain || kind !== part.cable && kind !== part.guard), at = [], shape = [], index = [], count = Math.ceil((rings - 1) / every) + 1;
  for (const { a, b, kind, u0, u1, normals } of list) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), first = at.length / 3, flat = [(a[1] - b[1]) / d, (b[0] - a[0]) / d], [na, nb] = normals ?? [flat, flat];
    for (let i = 0; i < count; i++) for (const [p, u, n] of [[a, u0, na], [b, u1, nb]]) {
      at.push(p[0], p[1], Math.min(rings - 1, i * every));
      shape.push(n[0], n[1], kind, u);
    }
    for (let i = 0; i < count - 1; i++) {
      const k = first + 2 * i;
      index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
  }
  const g = new T.BufferGeometry();
  // Across, up and the ring. Then the normal, the part and the way along the section.
  g.setAttribute("position", new T.Float32BufferAttribute(at, 3));
  g.setAttribute("shape", new T.Float32BufferAttribute(shape, 4));
  g.setIndex(index);
  return g;
}

const lights = `
uniform vec4 train;    // place of its middle, half its length, share of its lamps, headlamps
uniform vec4 mouth;    // place of the opening, light that falls in through it
uniform float gain;
const float every=${bore.lamp.every.toFixed(1)};
const vec3 lampTint=vec3(1.,.87,.68);
// Light of the lamps on either wall, in the frame of the track: across, up, along.
vec3 tunnelLight(vec3 p,vec3 n){
 float sum=0.;
 for(int side=0;side<2;side++){
  float shift=side==0?.25:.75,cell=floor(p.z/every-shift+.5);
  for(int k=-1;k<2;k++){
   vec3 l=vec3(side==0?${(bore.lamp.side - 0.12).toFixed(2)}:-${(bore.lamp.side - 0.12).toFixed(2)},${bore.lamp.height.toFixed(2)},(cell+float(k)+shift)*every)-p;
   float d2=dot(l,l);
   sum+=(.05+max(0.,dot(n,l)*inversesqrt(d2)))/(.35+d2);
  }
 }
 vec3 light=lampTint*sum*4.2+vec3(.006,.0065,.008);
 float into=abs(p.z-mouth.x);
 return light+mouth.yzw*(.9*exp(-into*.16)+.35*exp(-into*.05))*(.6+.4*abs(n.z));
}
`;
const vertexShader = `
precision highp sampler2D;
attribute vec4 shape;
uniform sampler2D way;
uniform float first,lid;
uniform vec2 reach;
uniform vec2 ends;     // where the rock begins and ends, between two rings
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
float hash(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
float swell(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
 float k=clamp(first+position.z,reach.x,reach.y),s=clamp(k*${ring.toFixed(1)},ends.x,ends.y);
 int slot=int(mod(k,${slots}.));
 vec4 p=texelFetch(way,ivec2(slot,0),0),d=texelFetch(way,ivec2(slot,1),0);
 vec2 o=position.xy;
 kind=shape.z;
 // Lumps as large as an arm, which the outline shows.
 if(kind<.5){
  float lump=swell(vec2(s*.42,shape.w*.9))+.5*swell(vec2(s*1.1+7.,shape.w*2.1));
  o+=shape.xy*(.02-.2*lump)*step(.3,position.y);
 }
 // Cables hang between their brackets.
 if(kind>4.5&&kind<5.5){float t=fract(s/6.);o.y-=.3*t*(1.-t)*(.6+.8*hash(vec2(floor(s/6.),shape.w)));}
 // Below a street the tunnel is no higher than its portal.
 o.y=min(o.y,lid);
 vec3 right=vec3(-d.z,0.,d.x);
 vec3 world=p.xyz+d.xyz*(s-k*${ring.toFixed(1)})+right*o.x+vec3(0.,o.y,0.);
 at=vec3(o,s);
 N=vec3(shape.xy,0.);
 q=vec2(s,shape.w);
 vec4 eye=modelMatrix*vec4(world,1.);
 V=cameraPosition-eye.xyz;
 gl_Position=projectionMatrix*viewMatrix*eye;
}`;
const fragmentShader = `
centroid varying vec3 at,N;
centroid varying vec2 q;
centroid varying vec3 V;
flat varying float kind;
uniform float smear;
uniform sampler2D grain;
${lights}
// Metres of a pixel, and of the way it takes while the shutter is open.
vec2 wide,across,down;
// The tile of rock, run together along the track as the train moves. The
// filter of the card does that, and gives the mean for what is too fine.
vec4 tile(vec2 p,vec2 f){
 vec2 a=across*f,b=down*f;
 a.x+=a.x<0.?-smear*f.x:smear*f.x;
 return textureGrad(grain,p*f,a,b);
}
// A stripe of a length that comes back after some metres, seen through the shutter.
float stripe(float s,float pitch,float half_){
 float w=max(wide.x,.004),d=abs(fract(s/pitch+.5)-.5)*pitch;
 return clamp((half_+.5*w-d)/w,0.,1.)*min(1.,2.*half_/w+step(w,2.*half_));
}
void main(){
 across=dFdx(q);
 down=dFdy(q);
 wide=abs(across)+abs(down)+vec2(smear,0.);
 vec3 n=normalize(N),v=normalize(V),c;
 float shine=0.,shade=1.;
 if(kind<.5){
  // Fine lumps, large ones, and streaks where all has run together.
  vec4 fine=tile(q,vec2(1./TILE)),large=tile(q+3.,vec2(.21/TILE));
  float h=.85*(fine.r-.5)+.6*(large.r-.5)+.2*(tile(q,vec2(.03,1.1)/TILE).r-.5)*smoothstep(.02,.12,smear);
  vec2 slope=(fine.gb-.5)*3.6+(large.gb-.5)*1.6;
  vec3 up=vec3(-n.y,n.x,0.);
  n=normalize(n-up*slope.y-vec3(0.,0.,1.)*slope.x);
  // Hollows of the blasted rock lie in shade.
  shade=clamp(.8+2.6*h,.18,1.3);
  // Water that came through.
  float wet=smoothstep(.58,.74,large.a);
  c=vec3(.33,.315,.295)*(.8+.7*h);
  c*=1.-.38*wet;
  shine=.05+.3*wet;
  // Soot and brake dust lie on the lower wall.
  c*=mix(vec3(.55,.5,.46),vec3(1.),smoothstep(-.2,2.2,at.y));
 }else if(kind<1.5){
  float x=abs(q.y);
  c=vec3(.25,.24,.225)*(.85+.5*(tile(q,vec2(1.3/TILE)).r-.5));
  // Blocks under the rails, a dark drain between them.
  c=mix(c,vec3(.34,.33,.31),stripe(q.x,.75,.14)*step(abs(x-.762),.32));
  c*=1.-.6*(1.-smoothstep(.1,.16,x));
  c*=mix(vec3(.62,.5,.4),vec3(1.),smoothstep(.1,.5,abs(x-.762)));
  shade=.55+.45*smoothstep(1.6,2.4,x);
 }else if(kind<2.5){
  c=vec3(.36,.35,.33)*(.9+.4*(tile(q,vec2(1.3/TILE)).r-.5));
  c*=1.-.5*stripe(q.x,1.,.008);
 }else if(kind<3.5){
  c=q.y>=1.?vec3(.5,.51,.53):vec3(.12,.075,.05);
  shine=q.y>=1.?.9:.05;
 }else if(kind<4.5)c=vec3(.42,.33,.12);
 else if(kind<5.5){
  c=mix(vec3(.045),vec3(.3,.31,.32),stripe(q.x,6.,.03));
  shine=.12;
 }else{
  // The lamps: a tube behind a cover. While it runs past it is a long streak.
  float shift=at.x>0.?.25:.75,w=max(smear,.01),d=abs(fract(q.x/every-shift+.5)-.5)*every;
  float lit=clamp((.62+.5*w-d)/w,0.,1.)*min(1.,1.24/w);
  // Between two lamps runs the tray that carries them. No pixel is given up:
  // that alone would keep the card from sorting out what is hidden.
  if(lit<.004)c=vec3(.1);else{
  gl_FragColor=vec4(min(vec3(1.),pow(lampTint*(.3+1.9*lit),vec3(1./2.2)))*mix(.55,1.,min(1.,lit*2.)),1.);
  return;
  }
 }
 vec3 light=tunnelLight(at,n);
 // The windows of the train light the rock beside it, its lamps the way ahead.
 float along=at.z-train.x,beside=1.-smoothstep(train.y-1.5,train.y+1.5,abs(along));
 float side=max(0.,abs(at.x)-1.5);
 float pane=.72+.28*smoothstep(-.35,.35,cos(along*2.992));
 light+=train.z*beside*pane*vec3(1.,.83,.62)*.30*exp(-pow((at.y-2.15)/.95,2.))*max(0.,abs(n.x)*.85+.15)*smoothstep(0.,.6,side);
 float ahead=along-train.y;
 if(ahead>0.)light+=train.w*vec3(.95,.97,1.)*26./(60.+ahead*ahead)*(.25+max(0.,-n.z))*exp(-pow((at.y-1.)/3.,2.));
 // Below the floor of the train it is dark.
 light*=1.-.8*beside*(1.-smoothstep(.2,1.1,at.y))*step(abs(at.x),2.2);
 c=c*light*shade+shine*light*pow(max(0.,1.-abs(dot(v,n))),3.)*.5;
 // Dust in the air hides what is far.
 float away=length(V);
 c=mix(vec3(.004,.0042,.0045),c,exp(-away*.0065))*gain;
 c=c/(1.+c*.35);
 gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}`;

// One tile of blasted rock under sprayed concrete, eight metres wide: height,
// its slope along and across, and where water comes through. Made once.
const size = 8, dots = 256;
let rock;
function grain() {
  for (const step of blastRock()) void step;
  return rock;
}
// In a few steps, for whoever has time before the first tunnel.
export function* blastRock() {
  if (rock) return;
  const height = new Float32Array(dots * dots), data = new Uint8Array(dots * dots * 4);
  function add(out, across, down, share, salt) {
    const grid = Float32Array.from({ length: across * down }, (_, i) => { const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453; return v - Math.floor(v) - 0.5; });
    for (let y = 0; y < dots; y++) for (let x = 0; x < dots; x++) {
      const u = x * across / dots, w = y * down / dots, i = Math.floor(u), j = Math.floor(w), a = (u - i) ** 2 * (3 - 2 * (u - i)), b = (w - j) ** 2 * (3 - 2 * (w - j));
      const right = (i + 1) % across, below = (j + 1) % down * across, row = j * across;
      out[y * dots + x] += share * ((grid[row + i] * (1 - a) + grid[row + right] * a) * (1 - b) + (grid[below + i] * (1 - a) + grid[below + right] * a) * b);
    }
  }
  for (let k = 0, across = 6, down = 7, share = 0.5; k < 5; k++, across *= 2, down *= 2, share *= 0.62) { add(height, across, down, share, k + 1); yield; }
  const water = new Float32Array(dots * dots);
  add(water, 5, 4, 0.7, 11);
  add(water, 13, 11, 0.3, 12);
  yield;
  const at = (x, y) => height[(y & dots - 1) * dots + (x & dots - 1)], byte = (v) => Math.max(0, Math.min(255, Math.round(255 * (0.5 + v))));
  for (let y = 0; y < dots; y++, y % 64 || (yield)) for (let x = 0; x < dots; x++) {
    const k = (y * dots + x) * 4;
    // Slopes in height per tenth of a metre, that fits a byte.
    data.set([byte(at(x, y) * 0.8), byte((at(x + 1, y) - at(x - 1, y)) * 1.2), byte((at(x, y + 1) - at(x, y - 1)) * 1.2), byte(water[y * dots + x])], k);
  }
  if (rock) return;
  rock = pictureOnly(new T.DataTexture(data, dots, dots, T.RGBAFormat, T.UnsignedByteType));
  rock.wrapS = rock.wrapT = T.RepeatWrapping;
  rock.magFilter = T.LinearFilter;
  rock.minFilter = T.LinearMipmapLinearFilter;
  rock.generateMipmaps = true;
  rock.anisotropy = 8;
  rock.needsUpdate = true;
}

const spot = [0, 0], next = [0, 0];
// One tunnel, bent along the rails in the vertex shader. Only the few points
// that come into reach are read and sent.
export function tunnel(rings, geometry = tube(rings)) {
  const data = new Float32Array(slots * 2 * 4);
  const way = new T.DataTexture(data, slots, 2, T.RGBAFormat, T.FloatType);
  const uniforms = {
    way: { value: way }, first: { value: 0 }, lid: { value: 99 }, reach: { value: new T.Vector2(0, 1e6) }, ends: { value: new T.Vector2(0, 1e6) },
    train: { value: new T.Vector4(0, 0, 0, 0) }, mouth: { value: new T.Vector4(-1e5, 0, 0, 0) },
    smear: { value: 0 }, gain: { value: 1 }, grain: { value: grain() },
  };
  const material = new T.ShaderMaterial({ defines: { MOVES: 1, TILE: size.toFixed(1) }, side: T.DoubleSide, uniforms, vertexShader, fragmentShader });
  const mesh = new T.Mesh(geometry, material), corner = mesh.position;
  mesh.frustumCulled = false;
  mesh.name = "Metro tunnel";
  let held, from = 0, until = -1;
  function read(track, k) {
    const s = k * ring, at = (k % slots) * 4;
    trackPoint(track, s - 0.5, spot);
    trackPoint(track, s + 0.5, next);
    const dx = next[0] - spot[0], dz = next[1] - spot[1], d = Math.hypot(dx, dz) || 1;
    data.set([(spot[0] + next[0]) / 2 - corner.x, railHeight(track, s), (spot[1] + next[1]) / 2 - corner.z, 0], at);
    data.set([dx / d, 0, dz / d, 0], at + slots * 4);
  }
  // Around place s, `back` of it behind. Between the ends of its rock.
  function place(track, s, back, lo, hi) {
    const first = Math.max(0, Math.floor((s - back) / ring)), last = Math.min(Math.floor(track.length / ring), first + rings - 1);
    trackPoint(track, s, spot);
    // Near numbers are exact ones.
    if (held !== track || first > until || last < from || Math.hypot(spot[0] - corner.x, spot[1] - corner.z) > 1500) {
      corner.set(Math.round(spot[0]), 0, Math.round(spot[1]));
      held = track;
      from = first;
      until = first - 1;
    }
    let changed = false;
    for (let k = until + 1; k <= last; k++, changed = true) read(track, k);
    for (let k = from - 1; k >= first; k--, changed = true) read(track, k);
    from = first;
    until = last;
    if (changed) way.needsUpdate = true;
    uniforms.first.value = first;
    uniforms.reach.value.set(Math.max(first, Math.floor(lo / ring)), Math.min(last, Math.ceil(hi / ring)));
    uniforms.ends.value.set(lo, hi);
  }
  function dispose() {
    mesh.removeFromParent();
    mesh.geometry.dispose();
    way.dispose();
    material.dispose();
  }
  return { mesh, uniforms, place, dispose };
}

// The open air at the end of a tunnel, too bright for eyes that are used to
// the dark. A long box, open towards the rock, since the train runs through it.
export function daylightAhead() {
  const wide = 7, high = 9, low = -2, long = 90, xyz = [], corners = [[-wide, low], [wide, low], [wide, high], [-wide, high]];
  corners.forEach(([x, y], i) => {
    const [u, w] = corners[(i + 1) % 4];
    xyz.push(x, y, 0, u, w, 0, x, y, -long, x, y, -long, u, w, 0, u, w, -long);
  });
  for (const i of [0, 1, 2, 0, 2, 3]) xyz.push(...corners[i], -long);
  const g = new T.BufferGeometry().setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  const mesh = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide, toneMapped: false }));
  mesh.name = "End of the tunnel";
  mesh.frustumCulled = false;
  return mesh;
}
