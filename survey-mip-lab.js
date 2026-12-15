// Compare subpixel camera motion with a 4x4 box integration of the same
// unfiltered photographs. Exclude pixels without full geometry coverage.
export async function compareMips({ move, select, draw }, detail) {
  const rows = [];
  for (const [name, ...args] of detail
    ? [
        ["station", 310, -0.16, 0.52, 150, 430],
        ["facade", 85, -0.16, 0.2, 150, 430],
      ]
    : [
        ["home", 1370, -2.38, 0.55, 185, 515],
        ["approach", 400, -2.2, 0.35, 185, 515],
        ["street", 10, 0, 0.12, 185, 515],
      ]) {
    const capture = async (x, y) => {
      move(args, x, y);
      return new Uint8Array((await draw(true)).image.buffer);
    };
    select(false);
    const base = await capture(0, 0);
    const sum = new Uint16Array(base.length);
    for (let i = 0; i < 16; i++) {
      const s = await capture(((i % 4) - 1.5) / 4, ((i >> 2) - 1.5) / 4);
      for (let j = 0; j < s.length; j++) sum[j] += s[j];
    }
    const row = { view: name };
    for (const enabled of [false, true]) {
      const key = enabled ? "mip" : "base";
      select(enabled);
      const a = await capture(0, 0),
        b = await capture(0.125, 0.125);
      let count = 0,
        error = 0,
        delta = 0;
      for (let i = 0; i < a.length; i += 4) {
        if (a[i + 3] !== base[i + 3]) throw Error("Coverage changed");
        if (sum[i + 3] !== 255 * 16 || !a[i + 3] || !b[i + 3]) continue;
        for (let j = i; j < i + 3; j++) {
          count++;
          error += (a[j] - sum[j] / 16) ** 2;
          delta += (a[j] - b[j]) ** 2;
        }
      }
      if (!count) throw Error("No covered pixels");
      row.pixels = count / 3;
      row[key + "Error"] = Math.sqrt(error / count);
      row[key + "Motion"] = Math.sqrt(delta / count);
    }
    move(args, 0, 0);
    const samples = [[], []];
    for (let block = 0; block < 16; block++) {
      const index = Number([false, true, true, false][block % 4]);
      select(!!index);
      await draw(false);
      for (let i = 0; i < 8; i++) samples[index].push((await draw(false)).time);
    }
    for (const [i, key] of ["base", "mip"].entries())
      row[key + "Ms"] = samples[i].reduce((a, b) => a + b) / samples[i].length;
    if (
      row.mipError > row.baseError * 1.01 ||
      row.mipMotion > row.baseMotion * 1.01
    )
      throw Error("Filtering regression " + JSON.stringify(row));
    if (name === "home" && row.mipError >= row.baseError * 0.98)
      throw Error("No minification gain");
    rows.push(row);
    console.log(JSON.stringify(row));
  }
  return rows;
}

// Compare every channel of every level with a CPU area integral, including
// the last row/column and partial workgroups at both ends of a chain.
export async function checkMips(device, build) {
  const U = GPUTextureUsage,
    B = GPUBufferUsage;
  for (const [w, h] of [
    [64, 64],
    [512, 512],
    [1024, 1024],
    [1536, 1405],
    [1024, 3],
    [24, 40],
    [19, 27],
    [40, 41],
    [32, 13],
    [24, 7],
    [22, 3],
    [12, 9],
    [8, 5],
    [6, 2],
    [1, 17],
    [16, 1],
    [16, 15],
    [17, 16],
    [16, 7],
    [17, 3],
    [17, 17],
    [31, 31],
    [31, 18],
    [24, 23],
    [127, 93],
    [128, 117],
    [1024, 937],
    [1024, 130],
    [1024, 253],
    [1024, 1012],
    [1024, 931],
    [1536, 1406],
  ]) {
    const t = device.createTexture({
      size: [w, h],
      format: "rgba8unorm",
      usage: U.COPY_DST | U.TEXTURE_BINDING | U.STORAGE_BINDING | U.COPY_SRC,
      mipLevelCount: 1 + Math.floor(Math.log2(Math.max(w, h))),
    });
    const data = Uint8Array.from(
      { length: 4 * w * h },
      (_, i) => (i * 41 + (i >> 4) * 23) % 256,
    );
    device.queue.writeTexture({ texture: t }, data, { bytesPerRow: 4 * w }, [
      w,
      h,
    ]);
    const count = build(t);
    if (w === 64 && count !== 2) throw Error("Missing fused reduction");
    const pitch = 256 * Math.ceil(Math.max(1, w >> 1) / 64);
    const buffer = device.createBuffer({
      size: pitch * Math.max(1, h >> 1),
      usage: B.MAP_READ | B.COPY_DST,
    });
    let max = 0,
      source = data,
      sw = w,
      sh = h;
    for (let i = 1; i < t.mipLevelCount; i++) {
      const width = Math.max(1, w >> i),
        height = Math.max(1, h >> i);
      const enc = device.createCommandEncoder();
      enc.copyTextureToBuffer(
        { texture: t, mipLevel: i },
        { buffer, bytesPerRow: pitch },
        [width, height],
      );
      device.queue.submit([enc.finish()]);
      await buffer.mapAsync(GPUMapMode.READ);
      const actual = new Uint8Array(buffer.getMappedRange());
      const next = new Uint8Array(width * height * 4);
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const l = (x * sw) / width,
            r = ((x + 1) * sw) / width,
            a = (y * sh) / height,
            b = ((y + 1) * sh) / height;
          for (let c = 0; c < 4; c++) {
            let sum = 0;
            for (let j = Math.floor(a); j < b; j++)
              for (let k = Math.floor(l); k < r; k++) {
                const area =
                  (Math.min(b, j + 1) - Math.max(a, j)) *
                  (Math.min(r, k + 1) - Math.max(l, k));
                sum += area * source[(j * sw + k) * 4 + c];
              }
            const value = sum / ((r - l) * (b - a));
            next[(y * width + x) * 4 + c] = Math.round(value);
            max = Math.max(
              max,
              Math.abs(actual[pitch * y + 4 * x + c] - value),
            );
          }
        }
      source = next;
      sw = width;
      sh = height;
      buffer.unmap();
    }
    buffer.destroy();
    t.destroy();
    if (max > 1.5) throw Error("Incorrect filter " + max);
    console.log("Mip check", w, h, count, max);
  }
}

export async function uploadCost(device, build) {
  const U = GPUTextureUsage,
    B = GPUBufferUsage;
  const n = 96;
  const querySet = device.createQuerySet({ type: "timestamp", count: n * 2 });
  const resolve = device.createBuffer({
    size: n * 16,
    usage: B.QUERY_RESOLVE | B.COPY_SRC,
  });
  const result = device.createBuffer({
    size: n * 16,
    usage: B.COPY_DST | B.MAP_READ,
  });
  for (const [w, h] of [
    [512, 512],
    [1024, 1024],
    [1024, 937],
    [1024, 130],
    [1024, 253],
    [1024, 1012],
    [1024, 931],
    [1536, 1406],
  ]) {
    const t = device.createTexture({
      size: [w, h],
      format: "rgba8unorm",
      usage: U.COPY_DST | U.TEXTURE_BINDING | U.STORAGE_BINDING,
      mipLevelCount: 1 + Math.floor(Math.log2(Math.max(w, h))),
    });
    device.queue.writeTexture(
      { texture: t },
      Uint8Array.from(
        { length: 4 * w * h },
        (_, i) => (i * 41 + (i >> 4) * 23) % 256,
      ),
      { bytesPerRow: 4 * w },
      [w, h],
    );
    const counts = build.map((run) => run(t));
    if (counts[0] !== counts[1]) throw Error("Dispatch schedules differ");
    await device.queue.onSubmittedWorkDone();
    const groups = new URLSearchParams(location.search).has("reverse")
      ? [1, 0, 0, 1]
      : [0, 1, 1, 0];
    for (let i = 0; i < n; i++)
      build[groups[i % 4]](t, {
        querySet,
        beginningOfPassWriteIndex: i * 2,
        endOfPassWriteIndex: i * 2 + 1,
      });
    const enc = device.createCommandEncoder();
    enc.resolveQuerySet(querySet, 0, n * 2, resolve, 0);
    enc.copyBufferToBuffer(resolve, 0, result, 0, result.size);
    device.queue.submit([enc.finish()]);
    await result.mapAsync(GPUMapMode.READ);
    const times = new BigUint64Array(result.getMappedRange());
    const ms = [0, 0];
    for (let i = 0; i < n; i++)
      ms[groups[i % 4]] +=
        ((Number(times[i * 2 + 1] - times[i * 2]) / 1e6) * 2) / n;
    console.log("Filtering", w, h, "dispatches", ...counts, "GPU ms", ...ms);
    result.unmap();
    t.destroy();
  }
  querySet.destroy();
  resolve.destroy();
  result.destroy();
}
