import { pictureOnly } from "./presentation/card-only.js";
import * as T from "three";
import { roofStructure } from "./kaivokatu.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { skipInWater } from "./mirror-cull.js";
import { tileDistance } from "./visibility.js";
import { tileSize } from "./domain/grid.js";
import { compactDevice } from "./device.js";
import { farthest, kitRow, kitTexels, parts, reachGLSL } from "./roof-kinds.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { clipCopies, nearestSquared } from "./survey-view.js";

// Every piece of rooftop equipment is a box standing on its anchor. Its
// kind chooses what is drawn on the faces. A camera sees three faces of a
// box at most, so only those exist: the vertex shader turns the corner
// where they meet towards the eye.
const whole = new T.BoxGeometry().translate(0, 0.5, 0);
const faces = (...ids) => ids.flatMap((id) => [...whole.index.array.slice(id * 6, id * 6 + 6)]);
const corner = [0, 2, 4], shell = whole.clone();
// Nothing looks at the bottom of a box from the sun.
shell.setIndex(faces(0, 1, 2, 4, 5));
const is = (kind) => `abs(kind-${parts[kind]}.)<.5`;
const shader = {
  uniforms: { daylight, keen: { value: 1 }, ...sunUniforms },
  vertexShader: `
   flat varying vec4 look;
   flat varying vec3 size,face,foot;
   varying vec3 p,q;
   uniform float keen;
   #ifdef FIXED
   attribute vec4 paint;
   #else
   uniform highp sampler2D kit;
   attribute float slot;
   vec4 texel(int i){int at=int(slot)*${kitTexels}+i;return texelFetch(kit,ivec2(at%${kitRow},at/${kitRow}),0);}
   ${reachGLSL}
   #endif
   void main(){
    #ifdef FIXED
    mat3 m=mat3(instanceMatrix);
    foot=instanceMatrix[3].xyz;look=paint;
    #else
    vec4 a=texel(0),b=texel(1),c=texel(2),d=texel(3);
    mat3 m=mat3(a.xyz,b.xyz,c.xyz);
    foot=d.xyz;look=vec4(a.a,b.a,c.a,d.a);
    #endif
    face=normal;
    size=vec3(length(m[0]),length(m[1]),length(m[2]));
    vec3 at=position;
    #ifndef FIXED
    bool gable=abs(d.a-${parts.gable}.)<.5;
    vec3 toEye=((cameraPosition-foot)*m)/(size*size);
    vec3 turn=vec3(toEye.x<0.?-1.:1.,toEye.y<(gable?0.:.5)?-1.:1.,toEye.z<0.?-1.:1.);
    at=(at-vec3(0.,.5,0.))*turn+vec3(0.,.5,0.);
    face*=turn;
    if(gable&&face.y>.5){
      // From above both slopes of a dormer roof show. The face that would
      // be its flat top becomes the second one.
      at=vec3(-.5*turn.x,position.x+.5,at.z);
      face=vec3(-turn.x,0.,0.);
    }
    #endif
    q=at;
    #ifndef FIXED
    // Dormer roofs meet in a ridge.
    if(gable&&at.y>.5)at.x=0.;
    // Fold away once the piece is too thin to draw.
    float reach=keen*reachOf(size,d.a);
    at*=1.-smoothstep(.86*reach,reach,length(cameraPosition-foot));
    #endif
    p=foot+m*at;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader: `
   uniform bool daylight;
   uniform float keen;
   flat varying vec4 look;
   flat varying vec3 size,face,foot;
   varying vec3 p,q;
   ${atmosphereGLSL}
   ${sunlightGLSL}
   float hashed(vec2 v){return fract(sin(dot(floor(v*7.),vec2(12.9898,78.233)))*43758.5453);}
   // Lines of a given half width, faded out below a pixel.
   float line(float d,float w){
    float aa=max(.0001,fwidth(d));
    return (1.-smoothstep(w-.5*aa,w+.5*aa,abs(d)))*(1.-smoothstep(2.*w,8.*w,aa));
   }
   float comb(float x,float period,float w){return line((fract(x/period)-.5)*period,w);}
   vec3 mirror(vec3 N,vec3 view){
    vec3 ray=reflect(-view,N);
    vec3 sky=mix(horizonColor(ray),daylight?vec3(.36,.53,.75)*skyLight:vec3(.05,.075,.14),clamp(ray.y,0.,1.));
    if(daylight)sky+=vec3(1.,.86,.62)*sunLight*pow(max(0.,dot(ray,sunVector)),220.)*2.;
    return sky;
   }
   void main(){
    float kind=look.a;
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    vec3 eye=cameraPosition-p,view=normalize(eye);
    float facing=max(0.,dot(N,sunVector)),sun=facing>0.?facing*exposureAt(p,N,1.):0.;
    bool top=face.y>.5;
    vec2 uv=top?q.xz*size.xz:vec2(abs(face.x)>.5?q.z*size.z:q.x*size.x,q.y*size.y);
    vec2 rim=.5*(top?size.xz:vec2(abs(face.x)>.5?size.z:size.x,size.y))-abs(top?uv:uv-vec2(0.,.5*size.y));
    float border=min(rim.x,rim.y),glow=0.,glass=0.,cover=1.,seed=hashed(foot.xz);
    vec3 base=look.rgb;
    if(${is("brick")}){
      vec2 b=vec2(uv.x/.27,uv.y/.085);b.x+=.5*mod(floor(b.y),2.);
      if(!top&&base.r>base.b*1.8)base=mix(base*(.86+.28*hashed(floor(b)/7.+seed)),vec3(.60,.55,.49),.7*max(comb(uv.y,.085,.006),line((fract(b.x)-.5)*.27-.13,.006)));
      base*=1.-.45*smoothstep(size.y-.5,size.y,p.y-foot.y);
    }else if(${is("glass")}){
      glass=top?1.-smoothstep(.045,.06,border):0.;
      glass=top?1.-glass:0.;
      base=mix(base,vec3(.30,.31,.32),.6);
      glow=glass*step(.62,seed);
    }else if(${is("plant")}){
      if(top){
        float pitch=max(1.15,size.z*.8),n=max(1.,floor(size.x/pitch));
        vec2 f=vec2((fract(q.x*n+.5*mod(n,2.))-.5)*size.x/n,uv.y);
        float r=length(f),wide=min(.44*size.z,.42*size.x/n);
        float fan=1.-smoothstep(wide-.02,wide+.02,r);
        base=mix(base,vec3(.13,.14,.15)+.16*max(comb(r,.075,.008),line(f.x,.02)),fan);
        base=mix(base,vec3(.42),line(r-wide,.03));
      }else{
        float grille=step(.12,border)*step(.06,abs(fract(uv.x/1.2)-.5)*1.2-.02);
        base*=1.-grille*(.42+.30*(comb(uv.y,.095,.022)-.4));
      }
    }else if(${is("dormer")}){
      if(face.z>.5){
        vec2 w=vec2(uv.x,uv.y-size.y*.55),h=vec2(.43,size.y*.31),e=h-abs(w);
        float inside=smoothstep(-.005,.005,min(e.x,e.y));
        float bars=max(1.-smoothstep(.05,.06,min(e.x,e.y)),max(line(w.x,.022),line(w.y-h.y*.3,.018)));
        base=mix(base,vec3(.90,.89,.85),max(inside*bars,step(-.07,min(e.x,e.y))*(1.-inside)));
        glass=inside*(1.-bars);
        glow=glass*step(.55,seed);
      }else base*=1.-.3*comb(uv.x,.55,.012);
    }else if(${is("gable")}){
      if(face.z>.5)base=mix(base,vec3(.85,.83,.77),.75);
      else base*=1.-.35*comb(q.z*size.z,.55,.012);
    }else if(${is("rungs")}){
      float along=q.z*size.z,gap=size.x>.6?.12:.31;
      // Rails, posts and bars, with bars left out once they are too fine
      // to draw. Coverage smooths what remains.
      float aa=max(.0001,fwidth(along)),wide=max(.0001,fwidth(q.x*size.x));
      float rail=smoothstep(-.5*wide,.5*wide,abs(q.x)*size.x-.5*size.x+max(.035,.6*wide));
      float post=1.-smoothstep(-.5*aa,.5*aa,abs(fract(along/1.6)-.5)*1.6-max(.025,.5*aa));
      cover=max(max(rail,post),line((fract(along/gap)-.5)*gap,.016)*(1.-smoothstep(.12*gap,.3*gap,aa)));
      // Without multisampling a pixel is either drawn or not.
      if(cover<(keen<1.?.5:.04))discard;
    }else if(${is("solar")}){
      if(top){
        float frame=max(1.-smoothstep(.02,.03,rim.y),comb(uv.x+.5,1.,.018));
        base=mix(base*(1.+.8*comb(uv.x,.167,.004)+.8*comb(uv.y,.175,.004)),vec3(.55,.57,.59),frame);
        glass=.55*(1.-frame);
      }else base=vec3(.45,.47,.49);
    }else if(${is("pot")}){
      // A flue under its rain cap.
      base*=1.-.62*step(size.y-.13,p.y-foot.y);
    }else if(${is("shrub")})base*=.65+.7*hashed(p.xz*1.7+p.y*2.3);
    // Whatever faces up sees the whole sky, however thin the piece is.
    float occlusion=(top||${is("gable")}?1.:mix(.66,1.,smoothstep(0.,.55,p.y-foot.y)))*(.86+.14*N.y);
    vec3 c=base*(daylight?skyTone*occlusion+sun*sunTone:vec3(.46,.455,.520)*occlusion);
    if(glass>0.){
      float fresnel=.06+.94*pow(1.-clamp(dot(view,N),0.,1.),5.);
      vec3 room=daylight?vec3(.055,.065,.075)*skyLight:vec3(.02,.026,.04);
      if(!daylight&&glow>0.)room=vec3(1.05,.70,.35)*(.75+.4*fract(seed*91.));
      c=mix(c,mix(room,mirror(N,view),daylight?.30+.7*fresnel:fresnel),glass);
    }
    #ifdef SNOW
     if(glow<=0.)c=snowOn(c,N,eye);
    #endif
    gl_FragColor=vec4(airlight(eye,c),cover);
   }`,
};
// The lattice over Kaivokatu has its own range.
const fixed = new T.ShaderMaterial({ ...shader, defines: { FIXED: 1 } });
export const kaivokatu = () => roofStructure(fixed);

const depthOnly = new T.MeshBasicMaterial({ colorWrite: false });

// All pieces of a tile lie in one texture, plot by plot, and in a plot in the order
// of how far they are seen. The list never changes: of every plot in the view
// a picture draws the first few, up to those that have folded away. See clipCopies.
export function mountRoofs(entry) {
  if (!entry.roofLayout || entry.fittings) return;
  const { data, reaches, shadowSlots, boxes: all, starts, wideStarts } = entry.roofLayout;
  entry.roofLayout = null;
  const bounds = entry.city.reduce((all, { geometry: g }) => all.union(g.boundingBox), new T.Box3());
  const total = reaches.length, rows = data.length / (kitRow * 4);
  const slots = new Float32Array(total);
  for (let i = 0; i < total; i++) slots[i] = i;
  // Only the slots travel with the tile, not a second copy of the transforms.
  const casters = new T.InstancedMesh(shell, depthOnly, shadowSlots.length);
  const frame = casters.instanceMatrix.array;
  for (let i = 0; i < shadowSlots.length; i++) {
    // The matrix starts as identity. Leave its last row intact.
    const o = shadowSlots[i] * kitTexels * 4;
    for (let n = 0; n < 16; n += 4) {
      const at = i * 16 + n;
      frame[at] = data[o + n];
      frame[at + 1] = data[o + n + 1];
      frame[at + 2] = data[o + n + 2];
    }
  }
  const texture = pictureOnly(new T.DataTexture(data, kitRow, rows, T.RGBAFormat, T.FloatType));
  texture.needsUpdate = true;
  shader.uniforms.keen.value = compactDevice() ? 0.7 : 1;
  const material = new T.ShaderMaterial({ ...shader, side: T.DoubleSide, alphaToCoverage: true, uniforms: { ...shader.uniforms, kit: { value: texture } } });
  const geometry = new T.InstancedBufferGeometry();
  geometry.setIndex(faces(...corner));
  for (const name of ["position", "normal"]) geometry.setAttribute(name, whole.attributes[name]);
  geometry.setAttribute("slot", new T.InstancedBufferAttribute(slots, 1));
  geometry.instanceCount = total;
  // Equipment stands a few metres above the surveyed roofs.
  geometry.boundingBox = bounds.clone().expandByVector(new T.Vector3(1, 6, 1));
  geometry.boundingSphere = geometry.boundingBox.getBoundingSphere(new T.Sphere());
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "roofs";
  mesh.visible = false;
  // How many of a plot stand open for an eye: its box is nearer than they reach.
  clipCopies(mesh, starts, null, (k, eye) => {
    const away = Math.sqrt(nearestSquared(all, k * 6, eye));
    let from = starts[k], to = starts[k + 1];
    while (from < to) {
      const middle = from + to >> 1;
      if (reaches[middle] * shader.uniforms.keen.value > away - 0.1) from = middle + 1; else to = middle;
    }
    return from - starts[k];
  })(all);
  // Only stacks, dormers and cabinets are wide enough for the shadow map.
  casters.boundingSphere = geometry.boundingSphere;
  casters.layers.set(1);
  casters.name = "roofs shadow";
  if (casters.count) clipCopies(casters, wideStarts)(all);
  // They leave no colour, so in a mirror they would cut holes.
  skipInWater(casters);
  entry.fittings = { mesh, casters, bounds };
  entry.group.add(mesh, casters);
  // With what stands on the roofs.
  invalidateSun(false, geometry.boundingBox);
}

// Several neighbouring tiles can show their equipment in the same pinch
// frame. Send one immutable table per spare frame under the title. Use the
// same footprint as the street strips and leave visibility to trimRoofs.
export function prepareRoofTexture(entries, renderer, view) {
  if (renderer.getRenderTarget()) return;
  for (const entry of entries) {
    const kit = entry.fittings;
    if (!kit || kit.prepared || tileDistance(view, entry, tileSize) >= 650) continue;
    kit.prepared = true;
    const texture = kit.mesh.material.uniforms.kit.value;
    if (!texture.source.dataReady) continue; // Already sent by a draw.
    try { renderer.initTexture(texture); }
    catch (error) { console.warn("Roof preview unavailable", error); }
    return;
  }
}

export function trimRoofs(entry, camera) {
  if (!entry.fittings || !camera) return;
  const { mesh, casters, bounds } = entry.fittings, away = bounds.distanceToPoint(camera.position);
  mesh.visible = away < shader.uniforms.keen.value * farthest + 8;
  // A stack is narrower than a texel of the wide shadow map.
  casters.visible = away < 600;
}

export function disposeRoofs(entry) {
  const kit = entry.fittings;
  if (!kit) return;
  const { mesh, casters } = kit;
  entry.group.remove(mesh, casters);
  // The corners are shared with the other tiles.
  mesh.geometry.dispose();
  mesh.material.uniforms.kit.value.dispose();
  mesh.material.dispose();
  casters.dispose();
  entry.fittings = null;
  invalidateSun(false, mesh.geometry.boundingBox);
}
