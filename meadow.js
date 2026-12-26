import { cover, tones } from "./domain/paving-layers.js";
import { groundNightGLSL } from "./presentation/ground-tone.js";
import * as T from "three";
import { clipCopies } from "./survey-view.js";
import { roadUniforms } from "./road-light.js";
import { span, surfaceHeight } from "./surface.js";
import { heightAt } from "./terrain.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { daylight, season } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Each two-metre square shares the terrain's triangle diagonal. Only
// squares within a few metres of the lens are submitted for drawing.
export function bladePatch() {
  const pos = [],
    uv = [],
    idx = [],
    shape = [];
  let seed = 893;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const across = 22;
  for (let j = 0; j < across; j++)
    for (let i = 0; i < across; i++) {
      const x = (i + rand()) / across, z = (j + rand()) / across;
      // Town lawns are mown: three to six centimetres.
      const length = 0.033 + 0.027 * rand(), angle = rand() * 6.283,
        width = 0.06 + 0.035 * rand(), rank = rand();
      const b = pos.length / 3, strip = Math.floor(rand() * 4);
      for (const [side, tip] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) {
        uv.push((strip + 0.5 + 0.48 * side) * 0.25, tip);
        pos.push(x, side, z);
        shape.push(length, angle, width, rank);
      }
      idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("blade", new T.Float32BufferAttribute(shape, 4));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  return geo;
}
let shared, tufts;
function bladeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  let seed = 217;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < 30; i++) {
      // Slivers start at different heights and taper both ways, so a tuft
      // has no edge along the ground.
      const x = 18 + 92 * rand(), slope = rand() * 2 - 1;
      const tip = Math.min(122, Math.max(6, x + slope * 34));
      const y = 3 + 30 * rand() ** 1.5, foot = 63 - 20 * rand(),
        w = 1.2 + rand() * 1.3, bend = x + slope * 9, middle = 0.55 * foot + 0.45 * y;
      ctx.fillStyle = "rgb(" + Math.round(120 + rand() * 135) + ",0,0)";
      ctx.beginPath();
      ctx.moveTo(128 * k + x, foot);
      ctx.quadraticCurveTo(128 * k + bend - 2 * w, middle, 128 * k + tip, y);
      ctx.quadraticCurveTo(128 * k + bend + 2 * w, middle, 128 * k + x, foot);
      ctx.fill();
    }
  const tex = new T.CanvasTexture(canvas);
  tex.premultiplyAlpha = true;
  return tex;
}
export function lawn(entry, mask, height = heightAt) {
  const { ground } = entry;
  const compact = entry.compact;
  const reach = compact ? 6 : 10;
  const side = reach + 6;
  tufts ??= bladeTexture();
  const material = new T.ShaderMaterial({
    uniforms: {
      daylight,
      waveTime,
      season,
      roadFilm: roadUniforms.roadFilm,
      ...sunUniforms,
      turf: { value: tufts },
      dayMap: { value: entry.sun },
      base: ground.material.uniforms.base,
    },
    side: T.DoubleSide,
    alphaToCoverage: true,
    vertexShader: `
  uniform sampler2D dayMap,base;
  uniform bool daylight;
  uniform float waveTime,roadFilm;
  uniform vec2 season;
  ${sunlightGLSL}
  ${atmosphereGLSL}
  ${groundNightGLSL}
  attribute vec4 blade;
  varying vec3 color; varying vec2 bladeUV;
  void main(){
   gl_Position=vec4(2.,2.,2.,1.);
   #ifdef SNOW
   if(snowCover>.25)return;
   #endif
   vec2 cell=instanceMatrix[3].xz;
   vec2 t=fract(position.xz+instanceMatrix[1].xy);
   vec2 point=cell+2.*t;
   vec4 h=instanceMatrix[0];
   float y=t.x+t.y<1.?h.x+dot(t,h.yz-h.xx):h.w+dot(1.-t,h.zy-h.ww);
   vec3 root=(modelMatrix*vec4(point.x,y,point.y,1.)).xyz;
   float range=length(cameraPosition-root)/${reach}.;
   // Fewer, wider tufts further out keep the cover even.
   float thin=smoothstep(.2,.95,range)*.8;
   if(range>1.||blade.w<thin)return;
   vec2 st=vec2(point.x,${span}.-point.y)/${span}.;
   vec3 field=textureLod(dayMap,st,0.).rgb;
   float green=field.g/max(.02,max(field.r,field.b));
   // A lawn has 1.21, and half of it with slabs 1.08, with asphalt 1.13. The
   // map is soft, so tufts below that would stand on the paving.
   float size=(1.-smoothstep(.72,1.,range))*smoothstep(1.11,1.17,green);
   if(size<.05)return;
   bladeUV=uv; float tip=uv.y;
   float phase=dot(root.xz,vec2(.34,.23))-waveTime*1.52;
   float lengthBlade=blade.x*size*(1.+.2*sin(root.x*.71+1.3*sin(root.z*.53)));
   vec2 axis=vec2(cos(blade.y),sin(blade.y));
   // Seen from above an upright tuft is only an edge. Lay it open.
   float steep=(cameraPosition.y-root.y)/(range*${reach}.);
   vec2 across=position.y*blade.z*(1.+1.2*thin)*size*vec2(axis.y,-axis.x);
   vec3 at=root;
   at.xz+=across+tip*lengthBlade*(axis*(.35+(.6+.9*fract(blade.w*13.7))*steep)+vec2(.16,.08)*sin(phase));
   vec2 slope=(t.x+t.y<1.?h.yz-h.xx:h.ww-h.zy)*.5;
   at.y+=dot(slope,across)+tip*(lengthBlade+.004)-.004;
   // The picture also shows crowns. Below them the lawn keeps its colour.
   const vec3 grass=vec3(${tones[cover.grass].map((v) => v.toFixed(3))});
   color=(daylight?grass:groundNight(textureLod(base,st,0.).rgb,grass))*mix(vec3(1.,.95,.69),vec3(.89,.93,.67),fract(blade.w*7.3));
   // Dead blades stand among green ones. Compare the patches in turf.js.
   color=mix(color,dot(color,vec3(.27,.62,.11))*mix(vec3(.93,1.03,.80),vec3(1.12,1.03,.83),step(.45,fract(blade.w*17.3))),.85*(1.-season.x));
   color*=mix(.9,1.3,tip)*(1.-.4*roadFilm);
   if(daylight){
    sunTrees=0.;
    float exposure=exposureAt(root,vec3(0.,1.,0.),1.);
    color*=mix(mix(vec3(.87,.86,.83),vec3(.64,.73,.855),season.x),vec3(1.),exposure);
    groundSun(exposure);
   }
   color=airlight(cameraPosition-at,color);
   gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
  }`,
    fragmentShader: `
   varying vec3 color; varying vec2 bladeUV;
   uniform sampler2D turf;
   void main(){
     vec4 m=texture2D(turf,bladeUV);
     #ifdef CUTOUT
     if(m.a<.5)discard;
     #endif
     if(m.a<.14)discard;
     gl_FragColor=vec4(color*(.7+.44*m.r/m.a),smoothstep(.12,.79,m.a));
     #ifdef CUTOUT
     gl_FragColor.a=1.;
     #endif
   }
  `,
  });
  shared ??= bladePatch();
  const mesh = new T.InstancedMesh(shared, material, side * side);
  mesh.position.copy(ground.position);
  mesh.frustumCulled = false;
  // Without MSAA every faint edge would turn solid. See vegetation.js.
  const boxes = new Float32Array(side * side * 6);
  // A copy is two metres of lawn with 968 triangles.
  const fit = clipCopies(mesh, 1, (renderer) => {
    if (!material.alphaToCoverage || renderer.sceneSamples) return;
    material.alphaToCoverage = false;
    material.defines = { CUTOUT: 1 };
    material.needsUpdate = true;
  });
  mesh.visible = false;
  mesh.count = 0;
  entry.group.add(mesh);
  entry.blades = mesh;
  let previousX, previousZ;
  // The tile's own height grid goes back to the worker with the next tile.
  const h = (x, z) => surfaceHeight(height, x + mesh.position.x, z + mesh.position.z);
  const matrix = new T.Matrix4();
  return (camera) => {
    const x = camera.position.x - mesh.position.x,
      z = camera.position.z - mesh.position.z;
    if (
      x < -reach ||
      x > span + reach ||
      z < -reach ||
      z > span + reach ||
      Math.abs(camera.position.y - h(x, z)) > reach + 3
    ) {
      mesh.visible = false;
      return;
    }
    const cx = Math.floor(x / 2),
      cz = Math.floor(z / 2);
    if (cx !== previousX || cz !== previousZ) {
      previousX = cx;
      previousZ = cz;
      let n = 0;
      for (let i = cx - side / 2; i < cx + side / 2; i++)
        for (let j = cz - side / 2; j < cz + side / 2; j++) {
          if (i < 0 || j < 0 || i >= span / 2 || j >= span / 2) continue;
          if ((i - cx) ** 2 + (j - cz) ** 2 > (reach / 2 + 2) ** 2) continue;
          const u = i * 2,
            v = j * 2;
          const k =
            Math.floor(((u + 1) * 768) / span) +
            768 * Math.floor(((v + 1) * 768) / span);
          if (!(mask[k >> 3] & (1 << (k & 7)))) continue;
          matrix.elements[0] = h(u, v);
          matrix.elements[1] = h(u + 2, v);
          matrix.elements[2] = h(u, v + 2);
          matrix.elements[3] = h(u + 2, v + 2);
          matrix.elements[4] = ((i * 71 + j * 937) % 1021) / 1021;
          matrix.elements[5] = ((i * 581 + j * 43) % 1031) / 1031;
          matrix.setPosition(u, 0, v);
          const heights = matrix.elements.slice(0, 4);
          boxes.set([u - .5, Math.min(...heights) - .5, v - .5, u + 2.5, Math.max(...heights) + .5, v + 2.5], n * 6);
          mesh.setMatrixAt(n++, matrix);
        }
      mesh.count = n;
      fit(boxes);
      mesh.instanceMatrix.needsUpdate = true;
    }
    mesh.visible = mesh.count > 0;
  };
}
