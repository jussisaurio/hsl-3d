// Decode the City of Helsinki 3D Tiles GLBs with Three's bundled decoders.
// Keep the intermediate data in a pipe, never persist uncompressed textures.
const fs = require("node:fs"),
  path = require("node:path");
function load(dir, name, wasm) {
  const root = path.resolve("node_modules/three/examples/jsm/libs", dir);
  const mod = { exports: {} };
  new Function(
    "module",
    "exports",
    "__dirname",
    "__filename",
    "require",
    fs.readFileSync(path.join(root, name + ".js"), "utf8"),
  )(mod, mod.exports, root, path.join(root, name + ".js"), require);
  return mod.exports({
    wasmBinary: fs.readFileSync(path.join(root, wasm + ".wasm")),
  });
}
function send(data) {
  const bytes = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  const header = Buffer.alloc(4);
  header.writeUInt32LE(bytes.length);
  process.stdout.write(header);
  process.stdout.write(bytes);
}
async function decode() {
  const dm = await load("draco/gltf", "draco_wasm_wrapper", "draco_decoder");
  const basis = await load("basis", "basis_transcoder", "basis_transcoder");
  basis.initializeBasis();
  for (const filename of process.argv.slice(2)) {
    const raw = fs.readFileSync(filename);
    const size = raw.readUInt32LE(12);
    const meta = JSON.parse(raw.subarray(20, 20 + size));
    const bin = raw.subarray(28 + size);
    function view(i) {
      const { byteOffset = 0, byteLength } = meta.bufferViews[i];
      return bin.subarray(byteOffset, byteOffset + byteLength);
    }
    for (const p of meta.meshes[0].primitives) {
      const ext = p.extensions.KHR_draco_mesh_compression;
      const bytes = view(ext.bufferView);
      const decoder = new dm.Decoder(),
        mesh = new dm.Mesh(),
        db = new dm.DecoderBuffer();
      db.Init(new Int8Array(bytes), bytes.length);
      const stat = decoder.DecodeBufferToMesh(db, mesh);
      if (!stat.ok()) throw Error(stat.error_msg());
      const n = mesh.num_points(),
        count = mesh.num_faces() * 3;
      const idx = dm._malloc(count * 4);
      decoder.GetTrianglesUInt32Array(mesh, count * 4, idx);
      const indices = new Uint32Array(dm.HEAPF32.buffer, idx, count).slice();
      dm._free(idx);
      const out = new Float32Array(count * 6);
      function extract(name, k, offset) {
        if (ext.attributes[name] === undefined) return;
        const attr = decoder.GetAttributeByUniqueId(mesh, ext.attributes[name]);
        const loc = dm._malloc(n * k * 4);
        decoder.GetAttributeDataArrayForAllPoints(
          mesh,
          attr,
          dm.DT_FLOAT32,
          n * k * 4,
          loc,
        );
        const a = new Float32Array(dm.HEAPF32.buffer, loc, n * k);
        for (let i = 0; i < count; i++)
          for (let j = 0; j < k; j++)
            out[i * 6 + offset + j] = a[indices[i] * k + j];
        dm._free(loc);
      }
      extract("POSITION", 3, 0);
      extract("TEXCOORD_0", 2, 3);
      extract("_FEATURE_ID_0", 1, 5);
      send(out);
      dm.destroy(db);
      dm.destroy(decoder);
      dm.destroy(mesh);
      const mat = meta.materials[p.material].pbrMetallicRoughness;
      if (process.env.CITY_GEOMETRY_ONLY || !mat.baseColorTexture) {
        send(new Uint8Array());
        continue;
      }
      const tex =
        meta.textures[mat.baseColorTexture.index].extensions.KHR_texture_basisu
          .source;
      const im = meta.images[tex];
      const file = new basis.KTX2File(new Uint8Array(view(im.bufferView)));
      const level = filename.includes("/18/") && file.getLevels() > 1 ? 1 : 0;
      const w = Math.max(1, file.getWidth() >> level),
        h = Math.max(1, file.getHeight() >> level);
      if (!file.startTranscoding()) throw Error("KTX2");
      const rgba = new Uint8Array(
        file.getImageTranscodedSizeInBytes(level, 0, 0, 13),
      );
      if (!file.transcodeImage(rgba, level, 0, 0, 13, 0, -1, -1))
        throw Error("KTX2 decode");
      send(new Uint32Array([w, h]));
      send(rgba);
      file.close();
      file.delete();
    }
    send(new Uint8Array());
    if (!process.stdout.write(""))
      await new Promise((r) => process.stdout.once("drain", r));
  }
}
decode();
