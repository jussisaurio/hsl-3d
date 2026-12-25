import { farMaterial, farMesh } from "./far-walls-view.js";
import { cut } from "./lit-shader.js";
import { updateLandmarks, disposeLandmarks } from "./survey-landmarks.js";
import { tileSize, stationTile } from "./domain/grid.js";
import { prepareAtlas } from "./aerial-atlas.js";
import { clipSurvey } from "./survey-view.js";
import { westOfficesGLSL } from "./presentation/station-hall.js";
import { jettyGLSL, churchGLSL, churchRotation } from "./island-walls.js";
import { centre as churchCentre } from "./domain/island-church.js";
import { westTerminalGLSL } from "./west-terminal.js";
import {lampGLSL,lampUniforms,shops} from "./street-irradiance.js";
import { navigating, uploadSlot } from "./uploads.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { facadeEngine, rooms, wallVertex } from "./facade-engine.js";
import { roofEngine } from "./roof-engine.js";
import { roofRow, roofTexels } from "./roof-kinds.js";
import { disposeFronts, hasFront, openFronts, updateFronts } from "./street-fronts.js";
import { claimSurvey } from "./landmarks.js";
import { signSheet } from "./shop-signs.js";
import { clearWall, recordFloats, recordTexels, withShops } from "./wall-record.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// Walls and roofs are drawn from the records the tile worker measured.
// Landmarks with their own finish still ask which faces lack survey
// photography, so their tiles keep the texture coordinates.
const vertexShader = `
attribute float wall;
${wallVertex}
flat varying float wallId;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
void main(){
 world=position;faceNormal=normal;wallId=wall;placeWall(wall,position);
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
uniform sampler2D horizon,grain;
uniform vec2 origin;
uniform bool daylight;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
${atmosphereGLSL}
${sunlightGLSL}
${lampGLSL}
${facadeEngine}
${roofEngine}
flat varying float wallId;
varying vec2 st;
// Few surfaces in the city need these. Each looks at the place first, so that
// all tiles share one program instead of building a copy apiece.
${westTerminalGLSL}
${churchGLSL}
${jettyGLSL}
${westOfficesGLSL}
void main(){
 vec3 eye=cameraPosition-world;
 vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
 vec3 view=normalize(eye);
 vec2 coord=(world.xz-origin+1.6*n.xz)/${tileSize}.;
 vec2 field=textureLod(horizon,coord,0.).rg;
 float blocker=field.r*255.;
 lampWash=field.g;
 float openSky=smoothstep(-1.5,2.,world.y+2.-blocker);
 // A surface that faces away reads no depth, but must record that it is unlit.
 float facing=max(dot(n,sunVector),0.);
 float exposure=(.04+.96*exposureAt(world,n,openSky))*step(1e-6,facing);
 float ambient=1.-.19*smoothstep(0.,18.,blocker-world.y);
 vec3 c;
 if(wallId>=0.){placeWall(wallId,world);c=facade(world,n,view,facing/max(.02,facing)*exposure,ambient);}
 else if(wallId<-1.5)c=roofing(-2.-wallId,world,n,view,exposure,ambient);
 // Soffits and the undersides of bridges between houses.
 else c=vec3(.36,.355,.35)*(daylight?vec3(.62,.70,.82)*ambient+vec3(.68,.57,.41)*facing*exposure:vec3(.15,.20,.335));
 float sun=facing*exposure;
 c=westOffices(c,world,n,view);
 vec2 footprint=fwidth(st);
 bool placeholder=st.x<-.5||max(footprint.x,footprint.y)<.0000005;
 c=jettyWall(c,world,n,view,sun);
 vec2 parish=${churchRotation}*(world.xz-vec2(${churchCentre.join(",")}));
 if(placeholder&&dot(parish,parish)<24.*24.&&world.y>11.8)
   c=churchFinish(parish,world.y,n,view,sun);
 if(placeholder)c=westFinish(c,world,n,view,sun,openSky);
 #ifdef SNOW
 c=snowOn(c,n,eye);
 #endif
 gl_FragColor=vec4(airlight(eye,c),1.);
}`;

// Pace the tile's programs and vertex buffers, one sheet per upload slot,
// before committing the tile atomically.
export async function stageMunicipal(parts, renderer, wanted, prepare, opening) {
  if (!renderer) return;
  let began = -Infinity;
  for (const [step, part] of parts.entries()) {
    // As long as nobody moves the map, the steps of the first tile share a
    // frame as far as they fit. One each kept a finished station waiting.
    if (!opening || navigating() || performance.now() - began > 12) {
      await uploadSlot(opening ? 64 : prepare && part.small ? 48 : 125, opening);
      began = performance.now();
    }
    if (!wanted()) return;
    prepare?.(step);
  }
}

// One table each for the walls and roofs of a tile. Offset every sheet's
// numbers to its own rows.
function mergeRecords({ parts, shops: cells }) {
  const total = (name) => parts.reduce((sum, part) => sum + part[name], 0);
  const wallRows = total("recordRows"), roofRows = total("roofRows");
  const walls = new Float32Array(wallRows * 256 * recordFloats);
  const roofs = new Float32Array(roofRows * roofRow * 4);
  let row = 0, at = 0;
  for (const part of parts) {
    walls.set(part.records, row * 256 * recordFloats);
    // A roof number addresses its record directly, so sheets start on a
    // multiple of the record size.
    const start = at * roofRow, planes = Math.ceil(start / roofTexels), shift = planes * roofTexels;
    for (let i = 0; i < part.planes; i++) part.roofs[(i * roofTexels + 2) * 4 + 3] += shift * 32;
    roofs.set(part.roofs.subarray(0, (part.roofRows * roofRow - (shift - start)) * 4), shift * 4);
    const { wall } = part;
    for (let i = 0; i < wall.length; i++)
      if (wall[i] >= 0) wall[i] += row * 256;
      else if (wall[i] < -1) wall[i] -= planes;
    row += part.recordRows;
    at += part.roofRows;
  }
  const table = new T.DataTexture(roofs, roofRow, Math.max(1, roofRows), T.RGBAFormat, T.FloatType);
  table.needsUpdate = true;
  // Modelled shopfronts bring their own architecture.
  for (let o = 0; o < walls.length; o += recordFloats) {
    const half = walls[o + 6] * 0.5;
    if (half > 2.5 && hasFront(walls[o] + walls[o + 4] * half, walls[o + 1] + walls[o + 5] * half)) {
      // High above any plinth.
      walls[o + 21] = 9;
      clearWall(walls, o);
    }
  }
  return { walls: wallTexture(walls, cells), roofs: table };
}

export function wallTexture(walls, cells) {
  const records = withShops(walls, cells);
  const map = new T.DataTexture(records, 256 * recordTexels, records.length / (256 * recordFloats), T.RGBAFormat, T.FloatType);
  map.needsUpdate = true;
  map.userData.walls = records.subarray(0, walls.length);
  return map;
}

export function surveyMaterial(uniforms = {}) {
  return new T.ShaderMaterial({ vertexShader, fragmentShader, side: T.DoubleSide, uniforms });
}

export function mountMunicipal(entry, data, map) {
  const { parts } = data;
  entry.signs ??= signSheet(data.signs);
  entry.city = [];
  entry.far = [];
  entry.tables = mergeRecords(data);
  if (!cut("shops")) shops.walls.set(entry.key, entry.tables.walls.userData.walls);
  shops.stale = true;
  entry.kits = parts.map((part) => part.kit);
  for (const { vertices, indices, boxes, normals, min, max, center, radius, wall, far } of parts) {
      openFronts(entry.key, { vertices, wall });
      const geo = new T.BufferGeometry();
      geo.setIndex(new T.BufferAttribute(indices, 1));
      geo.setDrawRange(0, indices.length);
      const buffer = new T.InterleavedBuffer(vertices, 5);
      geo.setAttribute(
        "position",
        new T.InterleavedBufferAttribute(buffer, 3, 0),
      );
      geo.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 3));
      geo.setAttribute("normal", new T.BufferAttribute(normals, 4, true));
      geo.setAttribute("wall", new T.BufferAttribute(wall, 1));
      geo.boundingBox = new T.Box3(
        new T.Vector3(...min),
        new T.Vector3(...max),
      );
      geo.boundingSphere = new T.Sphere(new T.Vector3(...center), radius);
      claimSurvey(geo, entry.key);
      const mat = surveyMaterial({
        daylight,
        ...lampUniforms, ...sunUniforms,
        roofLimit: { value: max[1] },
        grain: entry.ground.material.uniforms.grain,
        horizon: { value: map },
        shopSigns: { value: entry.signs }, rooms,
        wallRecords: { value: entry.tables.walls },
        roofRecords: { value: entry.tables.roofs },
        origin: { value: new T.Vector2(entry.x * tileSize, entry.y * tileSize) },
      });
      const mesh = new T.Mesh(geo, mat);
      mesh.layers.enable(1);
      clipSurvey(mesh, boxes, undefined, true);
      entry.city.push(mesh);
      entry.group.add(mesh);
      const afar = farMesh(mesh, far, boxes, entry.far[0]?.material ?? farMaterial(mat.uniforms));
      entry.far.push(afar);
      entry.group.add(afar);
  }
}
export function disposeMunicipal(entry) {
  disposeLandmarks(entry);
  disposeFronts(entry);
  entry.tables?.walls.dispose();
  entry.tables?.roofs.dispose();
  entry.tables = entry.kits = null;
  shops.walls.delete(entry.key);
  for (const mesh of [...entry.city || [], ...entry.far || []]) {
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
}

export function cityDetail(entry, x, z, distance, camera, renderer, baseReady) {
  if (!entry.city) return;
  prepareAtlas(entry, renderer, camera, baseReady);
  updateLandmarks(entry,x,z,distance);
  updateFronts(entry, camera?.position);
}
