import * as T from "three";
import { preparePage } from "./detail-mesh.js";
import { flatDetail } from "./detail-flat.js";
import { clipSurvey } from "./survey-view.js";

export async function check(first) {
  const renderer = new T.WebGLRenderer(),
    gl = renderer.getContext();
  if (first) {
    const pv = gl.getExtension("WEBGL_provoking_vertex");
    if (!pv) throw Error("First vertex convention unavailable");
    pv.provokingVertexWEBGL(pv.FIRST_VERTEX_CONVENTION_WEBGL);
  }
  const target = new T.WebGLRenderTarget(960, 600);
  renderer.setClearColor(0, 0);
  renderer.setRenderTarget(target);
  const camera = new T.PerspectiveCamera(45, 1.6, 0.5, 5000);
  const scenes = [new T.Scene(), new T.Scene()];
  const walls = await (await fetch("/city/walls/index.json")).json();
  const keys = [
    "17-74616-37939",
    "17-74617-37940",
    "17-74617-37938",
    "17-74616-37938",
    "18-149234-75875",
  ];
  const modes = [{ value: 0 }, { value: 0 }];
  for (const key of keys) {
    const [source, blob] = await Promise.all(
      ["bin", "webp"].map(async (suffix) =>
        (await fetch("/city/detail/" + key + "." + suffix)).blob(),
      ),
    );
    const mesh = await preparePage({ source, key, centre: true });
    const photo = new T.Texture(await createImageBitmap(blob));
    photo.flipY = false;
    photo.needsUpdate = true;
    for (const [index, part] of [
      mesh,
      flatDetail(mesh, walls[key], first),
    ].entries()) {
      const g = new T.BufferGeometry(),
        b = new T.InterleavedBuffer(part.vertices, 5);
      g.setAttribute("position", new T.InterleavedBufferAttribute(b, 3, 0));
      g.setAttribute("uv", new T.InterleavedBufferAttribute(b, 2, 3));
      g.setAttribute("normal", new T.BufferAttribute(part.normals, 3));
      if (index) g.setIndex(new T.BufferAttribute(part.indices, 1));
      const qualifier = index ? "flat " : "";
      const m = new T.ShaderMaterial({
        uniforms: { photo: { value: photo }, mode: modes[index] },
        side: T.DoubleSide,
        vertexShader: `
          ${qualifier}out vec3 faceNormal;
          varying vec2 st;
          void main(){
            faceNormal=normal;
            st=uv;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`,
        fragmentShader: `
          ${qualifier}in vec3 faceNormal;
          varying vec2 st;
          uniform sampler2D photo;
          uniform int mode;
          void main(){
            vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
            vec3 tex=texture2D(photo,st).rgb;
            float sun=max(dot(n,normalize(vec3(.4,.6,-.2))),0.);
            gl_FragColor=vec4(mode==1?n*.5+.5:tex*(.4+.6*sun),1.);
          }`,
      });
      const object = new T.Mesh(g, m);
      clipSurvey(object, mesh.boxes);
      scenes[index].add(object);
    }
  }
  const pixels = new Uint8Array(960 * 600 * 4),
    ref = pixels.slice();
  const depth = new T.MeshDepthMaterial({
    side: T.DoubleSide,
    depthPacking: T.RGBADepthPacking,
  });
  const rows = [];
  for (const mode of [0, 1, 2]) {
    let max = 0,
      changed = 0,
      coverage = 0,
      views = 0;
    for (const distance of [25, 120, 400]) {
      for (let i = 0; i < 6; i++) {
        const yaw = (i * Math.PI) / 3;
        camera.position.set(
          150 + distance * Math.sin(yaw),
          8 + distance * 0.38,
          430 + distance * Math.cos(yaw),
        );
        camera.lookAt(150, 6, 430);
        for (let j = 0; j < 2; j++) {
          modes[j].value = mode;
          scenes[j].overrideMaterial = mode === 2 ? depth : null;
          renderer.render(scenes[j], camera);
          renderer.readRenderTargetPixels(
            target,
            0,
            0,
            960,
            600,
            j ? pixels : ref,
          );
          if (gl.getError() !== gl.NO_ERROR) throw Error("WebGL error");
        }
        views++;
        for (let k = 0; k < ref.length; k++) {
          if (mode !== 2 && k % 4 === 3) {
            if (pixels[k] !== ref[k]) throw Error("Coverage changed");
            if (pixels[k]) coverage++;
          }
          if (pixels[k] !== ref[k]) {
            changed++;
            max = Math.max(max, Math.abs(pixels[k] - ref[k]));
          }
        }
      }
    }
    const row = { mode, views, coverage, changed, max };
    console.log(JSON.stringify(row));
    if (changed || (mode !== 2 && coverage < 1000000))
      throw Error("Flat detail mismatch");
    rows.push(row);
  }
  const ext = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  if (!ext) throw Error("GPU timer unavailable");
  for (const [j, scene] of scenes.entries()) {
    modes[j].value = 0;
    scene.overrideMaterial = null;
  }
  for (const distance of [25, 120, 400]) {
    const samples = [[], []],
      queries = [];
    const repeats = 8;
    for (let i = 0; i < 36; i++) {
      const yaw = (i * Math.PI) / 3;
      camera.position.set(
        150 + distance * Math.sin(yaw),
        8 + distance * 0.38,
        430 + distance * Math.cos(yaw),
      );
      camera.lookAt(150, 6, 430);
      for (const j of Math.floor(i / 6) % 2 ? [1, 0] : [0, 1]) {
        const query = gl.createQuery();
        gl.beginQuery(ext.TIME_ELAPSED_EXT, query);
        for (let r = 0; r < repeats; r++) renderer.render(scenes[j], camera);
        gl.endQuery(ext.TIME_ELAPSED_EXT);
        queries.push({ j, i, query });
      }
      if (i % 3 === 2) await new Promise(requestAnimationFrame);
    }
    while (
      !gl.getQueryParameter(queries.at(-1).query, gl.QUERY_RESULT_AVAILABLE)
    )
      await new Promise(requestAnimationFrame);
    if (gl.getParameter(ext.GPU_DISJOINT_EXT))
      throw Error("GPU timer disjoint");
    for (const { j, i, query } of queries) {
      if (i >= 12)
        samples[j].push(
          gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e3 / repeats,
        );
      gl.deleteQuery(query);
    }
    const [regular, flat] = samples.map(
      (list) => list.reduce((a, b) => a + b) / list.length,
    );
    console.log("Mean GPU us", distance, regular, flat);
  }
  renderer.dispose();
  return rows;
}
