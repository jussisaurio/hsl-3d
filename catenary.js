import { tileSize } from "./domain/grid.js";
import { drawOrder } from "./domain/draw-order.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { clipCopies } from "./survey-view.js";

// Expand each segment in screen space. A wire thinner than one pixel keeps
// its integrated coverage as it crosses pixel centres, including at oblique angles.
const viewport = new T.Vector2();
const material = new T.ShaderMaterial({
  uniforms: { daylight, viewport: { value: viewport } },
  transparent: true,
  // Wires and masts are drawn after everything solid. Their depth tells the
  // collected image how they move past the houses behind them.
  side: T.DoubleSide,
  forceSinglePass: true,
  vertexShader: `
 uniform vec2 viewport;
 attribute vec3 startPoint,endPoint;
 attribute vec2 gauge;
 varying float offset,radius,category,visibility,along;
 void main(){
   along=position.x*distance(startPoint,endPoint);
   vec3 a=(modelViewMatrix*vec4(startPoint,1.)).xyz;
   vec3 b=(modelViewMatrix*vec4(endPoint,1.)).xyz;
   // Clip before dividing by w to prevent spikes behind the eye.
   if(a.z>=-.05&&b.z>=-.05){gl_Position=vec4(2.,2.,2.,1.);return;}
   if(a.z>-.05)a=mix(a,b,(-.05-a.z)/(b.z-a.z));
   if(b.z>-.05)b=mix(b,a,(-.05-b.z)/(a.z-b.z));
   vec4 p=projectionMatrix*vec4(a,1.),q=projectionMatrix*vec4(b,1.);
   vec2 axis=(q.xy/q.w-p.xy/p.w)*viewport;
   vec2 side=vec2(-axis.y,axis.x)*inversesqrt(max(.0000001,dot(axis,axis)));
   vec4 clip=mix(p,q,position.x);
   radius=clamp(.25*viewport.y*projectionMatrix[1][1]*gauge.x/clip.w,.0,18.);
   offset=(radius+.8)*position.y;
   category=gauge.y;
   visibility=1.-smoothstep(122.,310.,length(mix(a,b,position.x)));
   clip.xy+=side*offset*2.*clip.w/viewport;
   gl_Position=clip;
 }`,
  fragmentShader: `
 uniform bool daylight;
 varying float offset,radius,category,visibility,along;
 void main(){
  float aa=clamp(fwidth(offset),.88,1.42);
  float girth=radius;
  // Porcelain sheds, averaged once they fall below a pixel.
  float shed=.5+.5*cos(along*92.);
  if(category>2.5)girth*=mix(.8,.58+.42*shed,1.-smoothstep(.25,.6,fwidth(along)*15.));
  float cover=clamp((girth+.5*aa-abs(offset))/aa,0.,min(1.,2.*girth/aa));
  float t=offset/max(.5,girth);
  vec3 colour=daylight?vec3(.07,.085,.09)*skyLight:vec3(.031,.041,.058);
  if(category>.5){
   // Round section: a sunlit flank, a sky-lit edge and a dark core line.
   float glow=exp(-6.*(t+.27)*(t+.27)),rim=t*t*t*t;
   vec3 steel=category>2.5?vec3(.15,.098,.072):category>1.5?vec3(.088,.103,.10):vec3(.125,.146,.143);
   colour+=steel*(.80+glow*1.75+.55*rim)*(daylight?skyLight.g:.50);
   if(category>2.5)colour+=vec3(.34,.33,.30)*glow*glow*(daylight?1.:.4);
   if(!daylight)colour+=vec3(.045,.027,.012)*(.6+glow);
  }else if(daylight)colour+=vec3(.05,.036,.022)*skyLight*(1.-min(1.,t*t));
  if(cover*visibility<.03)discard;
  gl_FragColor=vec4(colour,cover*visibility);
 }`,
});
// Neighbours in the list hang near each other. A wire is at least a pixel wide, also
// where that is more than the wire itself, so the boxes are larger by a metre.
const run = 8;
function runs(wires) {
  const boxes = new Float32Array(Math.ceil(wires.length / 8 / run) * 6);
  for (let i = 0; i < boxes.length; i += 6) for (let k = 0; k < 3; k++) {
    let low = Infinity, high = -Infinity;
    const from = i / 6 * run * 8;
    for (let o = from; o < Math.min(wires.length, from + run * 8); o += 8) {
      low = Math.min(low, wires[o + k], wires[o + 3 + k]);
      high = Math.max(high, wires[o + k], wires[o + 3 + k]);
    }
    boxes[i + k] = low - 1;
    boxes[i + 3 + k] = high + 1;
  }
  return boxes;
}
export function mountCatenary(entry, wires) {
  if (!wires?.length) return;
  const g = new T.InstancedBufferGeometry();
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3),
  );
  g.setIndex([0, 1, 2, 2, 3, 0]);
  const data = new T.InstancedInterleavedBuffer(wires, 8);
  g.instanceCount = wires.length / 8;
  g.setAttribute("startPoint", new T.InterleavedBufferAttribute(data, 3, 0));
  g.setAttribute("endPoint", new T.InterleavedBufferAttribute(data, 3, 3));
  g.setAttribute("gauge", new T.InterleavedBufferAttribute(data, 2, 6));
  // The position attribute describes a unit quad. Cull by the wire runs,
  // including segments that continue beyond the tile edge.
  const bounds = new T.Box3().setFromBufferAttribute(g.attributes.startPoint);
  bounds.union(new T.Box3().setFromBufferAttribute(g.attributes.endPoint));
  let diameter = 0;
  for (let i = 0; i < g.instanceCount; i++)
    diameter = Math.max(diameter, g.attributes.gauge.getX(i));
  g.boundingSphere = bounds
    .expandByScalar(diameter / 2)
    .getBoundingSphere(new T.Sphere());
  const mesh = new T.Mesh(g, material);
  mesh.renderOrder = drawOrder.wires;
  mesh.position.set(entry.x * tileSize, 0, entry.y * tileSize);
  clipCopies(mesh, run, (renderer) => renderer.getDrawingBufferSize(viewport).multiplyScalar(renderer.drawnShare || 1), 311)(runs(wires));
  mesh.visible = false;
  entry.group.add(mesh);
  entry.wires = mesh;
}
