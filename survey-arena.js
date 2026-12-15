// Allocate only on admission. Queue writes to a recycled address must
// follow submission of the last command buffer using the old page.
// Recorded bundles do not retain ownership of a retired slice.
export function surveyArena(
  device,
  inputBytes = 512 * 1024,
  outputBytes = 96 * 1024,
) {
  const B = GPUBufferUsage;
  const stats = {
    allocations: 0,
    requests: 0,
    spills: 0,
    liveBytes: 0,
    peakLiveBytes: 0,
    reservedBytes: 0,
    peakBytes: 0,
  };
  const alignment = device.limits.minStorageBufferOffsetAlignment;
  let closed = false;
  function pool(capacity, usage) {
    if (
      !Number.isSafeInteger(capacity) ||
      capacity < 0 ||
      capacity % 4 ||
      capacity > device.limits.maxBufferSize
    )
      throw Error("Invalid survey arena capacity");
    let slab;
    const free = [{ start: 0, end: capacity }];
    function create(size) {
      const buffer = device.createBuffer({ size, usage });
      stats.allocations++;
      stats.reservedBytes += size;
      stats.peakBytes = Math.max(stats.peakBytes, stats.reservedBytes);
      return buffer;
    }
    function release(start, end) {
      let i = 0;
      while (i < free.length && free[i].start < start) i++;
      if (free[i]?.start === end) end = free.splice(i, 1)[0].end;
      if (free[i - 1]?.end === start) free[i - 1].end = end;
      else free.splice(i, 0, { start, end });
    }
    function take(size, align = alignment) {
      if (
        closed ||
        !Number.isSafeInteger(size) ||
        size <= 0 ||
        size % 4 ||
        size > device.limits.maxBufferSize
      )
        throw Error("Invalid survey allocation");
      // Smallest fitting hole. Preserve alignment gaps for vertex uploads.
      let at = -1,
        offset = 0,
        best = Infinity;
      for (let i = 0; i < free.length; i++) {
        const { start, end } = free[i];
        const p = Math.ceil(start / align) * align;
        if (p + size <= end && end - start < best) {
          at = i;
          offset = p;
          best = end - start;
        }
      }
      let buffer;
      if (at < 0) {
        buffer = create(size);
        stats.spills++;
      } else {
        buffer = slab ??= create(capacity);
        const { start, end } = free.splice(at, 1)[0];
        if (offset + size < end)
          free.splice(at, 0, { start: offset + size, end });
        if (start < offset) free.splice(at, 0, { start, end: offset });
      }
      stats.requests++;
      stats.liveBytes += size;
      stats.peakLiveBytes = Math.max(stats.peakLiveBytes, stats.liveBytes);
      let active = true;
      return {
        buffer,
        offset,
        size,
        destroy() {
          if (!active) return;
          active = false;
          stats.liveBytes -= size;
          if (at < 0) {
            buffer.destroy();
            stats.reservedBytes -= size;
          } else release(offset, offset + size);
        },
      };
    }
    return {
      take,
      trim() {
        if (slab) {
          slab.destroy();
          slab = undefined;
          stats.reservedBytes -= capacity;
        }
      },
    };
  }
  // Compute reads and writes have different WebGPU usage scopes.
  const input = pool(inputBytes, B.STORAGE | B.COPY_DST | B.VERTEX);
  const output = pool(
    outputBytes,
    B.STORAGE | B.COPY_DST | B.COPY_SRC | B.INDIRECT | B.INDEX,
  );
  function trim() {
    if (stats.liveBytes) throw Error("Survey pages still resident");
    input.trim();
    output.trim();
  }
  return {
    stats,
    input: (size) => input.take(size),
    vertex: (size) => input.take(size, 4),
    output: (size) => output.take(size),
    trim,
    destroy() {
      trim();
      closed = true;
    },
  };
}
