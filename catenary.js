import { tileSize } from "./domain/grid.js";
import * as T from "three";
import { daylight } from "./lighting.js";

// Expand each segment in screen space. A wire thinner than one pixel keeps
// its integrated coverage as it crosses pixel centres, including at oblique angles.
const viewport = new T.Vector2(), farthest = 310;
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
   visibility=1.-smoothstep(122.,${farthest}.,length(mix(a,b,position.x)));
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
// The draw lists the wires near the camera, first those ahead of it. The rest can
// still show in a shop window. A list holds for a few metres and a small turn.
const cell = 32, slack = 8, sway = 0.1, ahead = new T.Vector3(), ball = new T.Sphere(), end = new T.Vector3();
export function mountCatenary(entry, wires) {
  if (!wires?.length) return;
  const g = new T.InstancedBufferGeometry(), total = wires.length / 8, cells = new Map();
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3),
  );
  g.setIndex([0, 1, 2, 2, 3, 0]);
  const whole = new T.Box3();
  let diameter = 0;
  for (let i = 0; i < total; i++) {
    const o = i * 8, key = Math.floor((wires[o] + wires[o + 3]) / 2 / cell) + "," + Math.floor((wires[o + 2] + wires[o + 5]) / 2 / cell);
    const one = cells.get(key) ?? cells.set(key, { rows: [], box: new T.Box3() }).get(key);
    one.rows.push(i);
    for (const k of [0, 3]) one.box.expandByPoint(end.fromArray(wires, o + k));
    diameter = Math.max(diameter, wires[o + 6]);
  }
  const plots = [...cells.values()].map(({ rows, box }) => {
    // The position attribute describes a unit quad. Cull by the wire runs,
    // including segments that continue beyond the tile edge.
    whole.union(box.expandByScalar(diameter / 2));
    const lines = new Float32Array(rows.length * 8);
    rows.forEach((row, n) => lines.set(wires.subarray(row * 8, row * 8 + 8), n * 8));
    return { lines, box, ball: box.getBoundingSphere(new T.Sphere()) };
  });
  const data = new T.InstancedInterleavedBuffer(new Float32Array(wires.length), 8).setUsage(T.DynamicDrawUsage);
  g.instanceCount = 0;
  g.setAttribute("startPoint", new T.InterleavedBufferAttribute(data, 3, 0));
  g.setAttribute("endPoint", new T.InterleavedBufferAttribute(data, 3, 3));
  g.setAttribute("gauge", new T.InterleavedBufferAttribute(data, 2, 6));
  g.boundingSphere = whole.getBoundingSphere(new T.Sphere());
  const mesh = new T.Mesh(g, material);
  mesh.position.set(entry.x * tileSize, 0, entry.y * tileSize);
  mesh.onBeforeRender = (renderer, scene, camera) => {
    g.instanceCount = camera.isGlazingCamera ? mesh.userData.listed : mesh.userData.seen;
    renderer.getDrawingBufferSize(viewport).multiplyScalar(renderer.drawnShare || 1);
  };
  Object.assign(mesh.userData, { plots, data, listed: 0, seen: 0, eye: new T.Vector3(Infinity, 0, 0), ahead: new T.Vector3(), order: "" });
  mesh.visible = false;
  entry.group.add(mesh);
  entry.wires = mesh;
}
// Before each picture. `frustum` is that of the camera.
export function trimWires({ wires: mesh }, camera, frustum) {
  if (!mesh?.visible) return;
  const kit = mesh.userData, eye = camera.position;
  camera.getWorldDirection(ahead);
  const lens = camera.projectionMatrix.elements[5] + camera.projectionMatrix.elements[0];
  if (kit.eye.distanceTo(eye) < slack && ahead.dot(kit.ahead) > Math.cos(sway) && Math.abs(lens - kit.lens) < 0.02) return;
  kit.eye.copy(eye);
  kit.ahead.copy(ahead);
  kit.lens = lens;
  const near = [[], []];
  kit.plots.forEach(({ box, ball: { center, radius } }, i) => {
    ball.center.copy(center).add(mesh.position);
    const away = ball.center.distanceTo(eye);
    end.copy(eye).sub(mesh.position);
    if (box.distanceToPoint(end) > farthest + slack) return;
    ball.radius = radius + slack + (sway + 0.05) * away;
    near[frustum.intersectsSphere(ball) ? 0 : 1].push(i);
  });
  const order = near.join("|");
  if (order === kit.order) return;
  kit.order = order;
  let n = 0;
  near.forEach((list, behind) => {
    for (const i of list) { kit.data.array.set(kit.plots[i].lines, n); n += kit.plots[i].lines.length; }
    if (!behind) kit.seen = n / 8;
  });
  kit.listed = n / 8;
  mesh.geometry.instanceCount = kit.seen;
  if (!n) return;
  kit.data.clearUpdateRanges();
  kit.data.addUpdateRange(0, n);
  kit.data.needsUpdate = true;
}
