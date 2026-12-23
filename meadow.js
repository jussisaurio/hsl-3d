import * as T from "three";
import { localHeight, span } from "./surface.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { daylight, season } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Lawns beyond the blades: mower bands while they are wider than a pixel,
// then drier and lusher patches that never repeat within a view.
export const turfGLSL = `
uniform vec2 season;
vec3 turf(vec3 c,vec2 p,vec2 dx,vec2 dy,float park,float field){
 float light=dot(c,vec3(.27,.62,.11));
 float cover=park*smoothstep(-.025,.03,c.g-max(c.r,c.b));
 if(cover<=0.)return c;
 // Neighbouring lawns are cut in different directions.
 vec2 way=sin(p.x/71.)+sin(p.y/59.+1.)>0.?vec2(.87,.49):vec2(-.34,.94);
 float pixel=(abs(dot(dx,way))+abs(dot(dy,way)))*.5;
 float band=smoothstep(-.4,.4,sin(dot(p,way)*2.9))-.5;
 band*=(1.-smoothstep(.18,.6,pixel))*smoothstep(.2,.36,light);
 const mat2 turn=mat2(.8,.6,-.6,.8)/1700.;
 float dry=textureGrad(grain,turn*p,turn*dx,turn*dy).r-.5+.25*field;
 c*=mix(vec3(1.),mix(vec3(.93,1.03,.92),vec3(1.08,1.04,.90),smoothstep(-.3,.3,dry))+.1*band,cover);
 // Without snow, winter lawns fade towards straw.
 return mix(c,light*vec3(1.17,1.03,.74),cover*.6*(1.-season.x));
}
`;

// Each two-metre square shares the terrain's triangle diagonal. Only
// squares within a few metres of the lens are submitted for drawing.
export function bladePatch() {
  const pos = [],
    uv = [],
    idx = [],
    shape = [];
  let seed = 893;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const across = 18;
  for (let j = 0; j < across; j++)
    for (let i = 0; i < across; i++) {
      const x = (i + rand()) / across, z = (j + rand()) / across;
      const length = 0.055 + 0.075 * rand() ** 2, angle = rand() * 6.283,
        width = 0.1 + 0.06 * rand(), rank = rand();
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
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  let seed = 217;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < 36; i++) {
      const x = 128 * k + 20 + 88 * rand(),
        slope = rand() * 2 - 1;
      const tip =
        128 * k + Math.min(119, Math.max(9, x - 128 * k + slope * 24));
      const y = 5 + 51 * rand(),
        w = 1 + rand() * 2;
      ctx.fillStyle = "rgb(" + Math.round(98 + rand() * 157) + ",0,0)";
      ctx.beginPath();
      ctx.moveTo(x - w, 96);
      ctx.quadraticCurveTo(x - w + slope * 8, y + 18, tip, y);
      ctx.quadraticCurveTo(x + w + slope * 8, y + 18, x + w, 96);
      ctx.fill();
    }
  const tex = new T.CanvasTexture(canvas);
  tex.premultiplyAlpha = true;
  return tex;
}
export function lawn(entry, mask) {
  const { ground, grid } = entry;
  const compact = entry.compact;
  const reach = compact ? 8 : 14;
  const side = reach + 6;
  tufts ??= bladeTexture();
  const material = new T.ShaderMaterial({
    uniforms: {
      daylight,
      waveTime,
      season,
      ...sunUniforms,
      turf: { value: tufts },
      dayMap: { value: entry.sun },
      aerial: ground.material.uniforms.aerial,
      base: ground.material.uniforms.base,
    },
    side: T.DoubleSide,
    alphaToCoverage: true,
    vertexShader: `
  uniform sampler2D dayMap,aerial,base;
  uniform bool daylight;
  uniform float waveTime;
  uniform vec2 season;
  ${sunlightGLSL}
  ${atmosphereGLSL}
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
   float thin=smoothstep(.12,.9,range)*.8;
   if(range>1.||blade.w<thin)return;
   vec2 st=vec2(point.x,${span}.-point.y)/${span}.;
   vec3 field=textureLod(dayMap,st,0.).rgb;
   float green=field.g/max(.02,max(field.r,field.b));
   vec4 photo=textureLod(aerial,st,0.);
   float lush=1.-smoothstep(.03,.14,max(photo.r,photo.b)-photo.g);
   float size=(1.-smoothstep(.72,1.,range))*smoothstep(1.03,1.09,green)*mix(1.,lush,photo.a);
   if(size<.05)return;
   bladeUV=uv; float tip=uv.y;
   float phase=dot(root.xz,vec2(.34,.23))-waveTime*1.52;
   float lengthBlade=blade.x*size*(1.+.45*sin(root.x*.71+1.3*sin(root.z*.53)));
   vec2 axis=vec2(cos(blade.y),sin(blade.y));
   vec2 across=position.y*blade.z*(1.+1.4*thin)*size*vec2(axis.y,-axis.x);
   vec3 at=root;
   at.xz+=across+tip*lengthBlade*(axis*.3+vec2(.21,.105)*sin(phase));
   vec2 slope=(t.x+t.y<1.?h.yz-h.xx:h.ww-h.zy)*.5;
   at.y+=dot(slope,across)+tip*(lengthBlade+.005)-.005;
   vec3 soil=daylight?field:textureLod(base,st,0.).rgb;
   vec3 lift=daylight?photo.rgb*1.1+.026:photo.rgb*vec3(.21,.30,.43)+vec3(.011,.026,.057);
   color=mix(soil,lift,.85*photo.a)*mix(vec3(1.12,1.04,.72),vec3(.86,1.04,.80),fract(blade.w*7.3));
   color=mix(color,dot(color,vec3(.27,.62,.11))*vec3(1.17,1.03,.74),.6*(1.-season.x));
   color*=mix(.74,1.42,tip);
   if(daylight){
    float exposure=exposureAt(root,vec3(0.,1.,0.),1.);
    color*=mix(vec3(.64,.73,.855),vec3(1.),exposure);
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
     if(m.a<.14)discard;
     gl_FragColor=vec4(color*(.66+.62*m.r/m.a),smoothstep(.12,.79,m.a));
   }
  `,
  });
  shared ??= bladePatch();
  const mesh = new T.InstancedMesh(shared, material, side * side);
  mesh.position.copy(ground.position);
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.count = 0;
  entry.group.add(mesh);
  entry.blades = mesh;
  let previousX, previousZ;
  const h = (x, z) => localHeight(grid, x, z);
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
          mesh.setMatrixAt(n++, matrix);
        }
      mesh.count = n;
      mesh.instanceMatrix.needsUpdate = true;
    }
    mesh.visible = mesh.count > 0;
  };
}
