import { surveyEnvelope } from "./survey-envelope.js";
import { surveyClusterIndices as indicesPerCluster } from "./survey-view.js";

import { chunk, fitSurvey, planSurvey } from "./survey-ranges.js";

// Device-local, stable-order culling for the indexed municipal survey.
// Each independent workgroup emits one bounded draw. No frame readback,
// atomic append order, inter-workgroup spin, or indirect-first-instance.
const clusters = 128;

const compute = /* wgsl */ `
struct Box { x:f32, y:f32, z:f32, X:f32, Y:f32, Z:f32 }
struct Draw { count:u32, instances:u32, first:u32, base:i32, instance:u32 }
@group(0) @binding(0) var<uniform> planes:array<vec4f,6>;
@group(0) @binding(1) var<storage,read> boxes:array<Box>;
@group(0) @binding(2) var<storage,read> ranges:array<vec2u>;
@group(0) @binding(3) var<storage,read_write> draws:array<Draw>;
@group(0) @binding(4) var<storage,read_write> elements:array<vec4u>;
struct Arena { cursor:atomic<u32>, wide:u32 }
@group(0) @binding(5) var<storage,read_write> arena:Arena;
var<workgroup> output:u32;
var<workgroup> mask:array<atomic<u32>,4>;
fn inside(b:Box)->bool {
  for(var i=0u;i<6u;i++) {
    let p=planes[i];
    let far=select(vec3f(b.x,b.y,b.z),vec3f(b.X,b.Y,b.Z),p.xyz>=vec3f(0));
    if(dot(far,p.xyz)+p.w < -0.002){ return false; }
  }
  return true;
}
@compute @workgroup_size(${clusters})
fn cull(@builtin(workgroup_id) g:vec3u,@builtin(local_invocation_index) lane:u32) {
  let range=ranges[g.x];
  let limit=range.y&65535u;
  // Uniform across the workgroup. Clear retired slots on every dispatch
  // so an old bundle cannot draw an evicted range.
  if(limit==0u){
    if(lane==0u){draws[g.x]=Draw(0u,0u,0u,0,0u);}
    return;
  }
  let head=range.y>>16u;
  let cluster=range.x+lane;
  let stride=${indicesPerCluster}u;
  let word=lane>>5u;
  let bit=1u<<(lane&31u);
  let live=lane*stride<limit && inside(boxes[cluster]);
  if(live){atomicOr(&mask[word],bit);}
  workgroupBarrier();

  // Every lane sees the same four words. Rank by ascending source index,
  // independent of workgroup scheduling. Keep contiguous runs in place.
  let bits=vec4u(atomicLoad(&mask[0]),atomicLoad(&mask[1]),atomicLoad(&mask[2]),atomicLoad(&mask[3]));
  let counts=countOneBits(bits);
  let total=dot(counts,vec4u(1));
  let base=vec4u(0,32,64,96);
  let start=select(base+firstTrailingBit(bits),vec4u(128),bits==vec4u(0));
  let end=select(base+firstLeadingBit(bits)+1u,vec4u(0),bits==vec4u(0));
  let lo=min(min(start.x,start.y),min(start.z,start.w));
  let hi=max(max(end.x,end.y),max(end.z,end.w));
  // Reserve only fragmented spans. Workgroups can allocate in any order
  // because the indirect commands still execute in source order. On
  // overflow keep the conservative source interval without losing a face.
  // Reserve scratch in 16-bit units. The first wide clusters occupy
  // twice as many units. Draw offsets are in the bound index format.
  let wide=arena.wide;
  let scale=select(1u,2u,range.x<wide);
  let first=range.x+select(wide,0u,scale==2u);
  let original=(arrayLength(&boxes)+wide)*stride;
  if(lane==0u){
    let tail=hi*stride-min(hi*stride,limit);
    let extent=hi-min(lo,hi);
    var offset=(first+min(lo,hi))*stride;
    var count=extent;
    if(total<extent){
      let candidate=original+atomicAdd(&arena.cursor,total*stride*scale);
      if(candidate+total*stride*scale<=arrayLength(&elements)*8u){
        output=candidate/scale;
        offset=output;
        count=total;
      }
    }
    // Only the first cluster can contain the skipped prefix. A culled
    // first cluster already discarded it, even for an empty interval.
    let skip=select(0u,head,lo==0u);
    draws[g.x]=Draw(count*stride-tail-skip,1u,offset+skip,0,0u);
  }
  workgroupBarrier();
  if(output==0u || !live){return;}
  let dst=output;
  let prior=select(vec4u(0),counts,vec4u(0,1,2,3)<vec4u(word));
  let rank=dot(prior,vec4u(1))+countOneBits(bits[word]&(bit-1u));
  let vectors=stride*scale/8u;
  for(var i=0u;i<vectors;i++){
    elements[dst*scale/8u+rank*vectors+i]=elements[(first+lane)*vectors+i];
  }
}`;

export async function surveyGPU(device) {
  const B = GPUBufferUsage;
  let revision = 0;
  const previous = [];
  const padding = 6;
  const envelope = surveyEnvelope(padding);
  let cached = -1;
  const extent = new Float64Array(6);
  const pipeline = await device.createComputePipelineAsync({
    label: "Survey visibility",
    layout: "auto",
    compute: {
      module: device.createShaderModule({ code: compute }),
      entryPoint: "cull",
    },
  });
  const planes = device.createBuffer({
    size: 96,
    usage: B.UNIFORM | B.COPY_DST,
  });
  const data = new Float32Array(24);
  // writeBuffer snapshots its source before returning.
  const boundary = new Uint32Array(1),
    tail = new Uint16Array(2);
  return {
    // Discard the cached result if a recorded frame is never submitted.
    invalidate() {
      cached = -1;
      previous.length = 0;
    },
    // Call once before encoding the frame. Never reuse commands written
    // by another pass, a replaced page set, or a previous geometry order.
    dispatchVisible(encoder, batches, frustum, descriptor) {
      if (
        cached === revision &&
        previous.length === batches.length &&
        batches.every((batch, i) => batch === previous[i]) &&
        envelope.covers(frustum, extent)
      )
        return false;
      previous.length = batches.length;
      for (let j = 0; j < batches.length; j++) previous[j] = batches[j];
      extent.fill(Infinity, 0, 3);
      extent.fill(-Infinity, 3);
      for (const batch of batches) {
        for (let i = 0; i < 3; i++) {
          extent[i] = Math.min(extent[i], batch.bounds[i]);
          extent[i + 3] = Math.max(extent[i + 3], batch.bounds[i + 3]);
        }
      }
      envelope.reset(frustum);
      this.update(frustum, padding);
      this.dispatch(encoder, batches, descriptor);
      cached = revision;
      return true;
    },
    update(frustum, padding = 0) {
      frustum.planes.forEach(({ normal, constant }, i) => {
        normal.toArray(data, i * 4);
        data[i * 4 + 3] = constant + padding;
      });
      device.queue.writeBuffer(planes, 0, data);
    },
    // Clear scratch reservations before opening the pass. Resident detail
    // batches can then share one visibility pipeline and one pass boundary.
    dispatch(encoder, batches, descriptor, compact = true) {
      revision++;
      for (const batch of batches)
        encoder.clearBuffer(batch.cursor, batch.cursorOffset, 4);
      const pass = encoder.beginComputePass(descriptor);
      pass.setPipeline(pipeline);
      for (const batch of batches) batch.cull(pass, compact);
      pass.end();
    },
    // One dispatch covers all resident sheets. Only a change to the set of
    // sheets requires a new batch. A material reorder refits a single page.
    batch(parts, scratchFraction = 0.25, extraGroups = 0, arena) {
      // Physically place wide sheets first without changing draw order.
      // One boundary suffices for all clusters and replacement ranges.
      const wide = parts.reduce(
        (sum, { indices }) =>
          sum +
          (indices instanceof Uint32Array
            ? Math.ceil(indices.length / indicesPerCluster)
            : 0),
        0,
      );
      let narrowBox = wide,
        wideBox = 0;
      let boxCount = 0,
        groups = 0;
      const spans = parts.map(({ indices, boxes }) => {
        const length = indices.length;
        if (
          !(indices instanceof Uint16Array || indices instanceof Uint32Array) ||
          !(boxes instanceof Float32Array) ||
          !length ||
          length % 3 ||
          boxes.length !== 6 * Math.ceil(length / indicesPerCluster)
        )
          throw Error("Invalid survey page");
        const narrow = indices instanceof Uint16Array;
        const box = narrow ? narrowBox : wideBox;
        const first = (box + (narrow ? wide : 0)) * indicesPerCluster;
        const span = {
          box,
          length,
          first,
          bytes: narrow ? 2 : 4,
          format: narrow ? "uint16" : "uint32",
        };
        if (narrow) narrowBox += boxes.length / 6;
        else wideBox += boxes.length / 6;
        groups += Math.ceil(length / chunk);
        boxCount += boxes.length / 6;
        return span;
      });
      if (!Number.isSafeInteger(extraGroups) || extraGroups < 0)
        throw Error("Invalid survey range budget");
      const capacity = groups + extraGroups;
      if (!groups || capacity > device.limits.maxComputeWorkgroupsPerDimension)
        throw Error("Invalid survey batch");
      if (!(scratchFraction >= 0 && scratchFraction <= 1))
        throw Error("Invalid scratch budget");
      const sourceBytes = (boxCount + wide) * indicesPerCluster * 2;
      const scratchBytes =
        Math.ceil((boxCount + wide) * scratchFraction) * indicesPerCluster * 2;
      if (
        sourceBytes + scratchBytes >
        device.limits.maxStorageBufferBindingSize
      )
        throw Error(
          "Survey index and scratch exceed the device storage binding limit",
        );
      function storage(size, flags, writable = false) {
        if (arena) return writable ? arena.output(size) : arena.input(size);
        const buffer = device.createBuffer({ size, usage: B.STORAGE | flags });
        return { buffer, offset: 0, size, destroy: () => buffer.destroy() };
      }
      const bounds = storage(boxCount * 24, B.COPY_DST);
      const ranges = storage(capacity * 8, B.COPY_DST);
      const indirect = storage(capacity * 20, B.INDIRECT | B.COPY_SRC, true);
      const cursor = storage(8, B.COPY_DST, true);
      boundary[0] = wide;
      device.queue.writeBuffer(cursor.buffer, cursor.offset + 4, boundary);
      const source = storage(
        sourceBytes + scratchBytes,
        B.INDEX | B.COPY_DST | B.COPY_SRC,
        true,
      );
      const extent = new Float64Array([
        Infinity,
        Infinity,
        Infinity,
        -Infinity,
        -Infinity,
        -Infinity,
      ]);
      let retired = false;
      function requireResident() {
        if (retired) throw Error("Retired survey batch");
      }
      let plan,
        rangeBytes = 0;
      // Preserve slot addresses until a sheet grows. Publish the changed
      // window in one queue write, including any holes left by eviction.
      function replace(hidden, layout = plan) {
        requireResident();
        const next = fitSurvey(planSurvey(spans, hidden), layout, capacity);
        const reencode =
          !plan || next.sheets.some((s, i) => s.end !== plan.sheets[i].end);
        const old = plan?.words;
        const words = next.words;
        let first = 0,
          end = words.length;
        if (old) {
          while (first < end && old[first] === words[first]) first++;
          while (end > first && old[end - 1] === words[end - 1]) end--;
        }
        rangeBytes = (end - first) * 4;
        if (rangeBytes)
          device.queue.writeBuffer(
            ranges.buffer,
            ranges.offset + first * 4,
            words,
            first,
            end - first,
          );
        if (rangeBytes || reencode) revision++;
        plan = next;
        groups = words.length / 2;
        return reencode;
      }
      function refit(page, { boxes, indices }) {
        requireResident();
        const { box, length, first, bytes } = spans[page];
        if (
          !(indices instanceof (bytes === 2 ? Uint16Array : Uint32Array)) ||
          indices.length !== length ||
          !(boxes instanceof Float32Array) ||
          boxes.length !== 6 * Math.ceil(length / indicesPerCluster)
        )
          throw Error("Refit requires matching survey bounds and index count");
        revision++;
        for (let i = 0; i < boxes.length; i += 6) {
          for (let k = 0; k < 3; k++) {
            extent[k] = Math.min(extent[k], boxes[i + k]);
            extent[k + 3] = Math.max(extent[k + 3], boxes[i + k + 3]);
          }
        }
        device.queue.writeBuffer(
          bounds.buffer,
          bounds.offset + box * 24,
          boxes,
        );
        // WebGPU writes whole words. Use the existing cluster padding for
        // an odd final triangle, without copying the rest of the sheet.
        const offset = source.offset + first * bytes;
        if (indices.byteLength % 4) {
          if (length > 1)
            device.queue.writeBuffer(
              source.buffer,
              offset,
              indices,
              0,
              length - 1,
            );
          tail[0] = indices[length - 1];
          device.queue.writeBuffer(
            source.buffer,
            offset + (length - 1) * 2,
            tail,
          );
        } else device.queue.writeBuffer(source.buffer, offset, indices);
      }
      for (const [i, part] of parts.entries()) refit(i, part);
      replace();
      const bindingFor = (size) =>
        device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          // Exact binding lengths keep WGSL arrayLength local to this
          // page even when another batch occupies the next byte.
          entries: [
            { buffer: planes },
            bounds,
            ranges,
            indirect,
            source,
            cursor,
          ].map((slice, binding) => ({
            binding,
            resource: {
              buffer: slice.buffer,
              offset: slice.offset ?? 0,
              size: slice === source ? size : slice.size,
            },
          })),
        });
      const bind = bindingFor(source.size),
        intervals = bindingFor(sourceBytes);
      return {
        bounds: extent,
        refit,
        replace,
        get rangeBytes() {
          return rangeBytes;
        },
        get plan() {
          return plan;
        },
        source: source.buffer,
        sourceOffset: source.offset,
        indirect: indirect.buffer,
        indirectOffset: indirect.offset,
        spans,
        sourceBytes,
        scratchBytes,
        get cursor() {
          requireResident();
          return cursor.buffer;
        },
        cursorOffset: cursor.offset,
        cull(pass, compact) {
          requireResident();
          if (!groups) return;
          pass.setBindGroup(0, compact ? bind : intervals);
          pass.dispatchWorkgroups(groups);
        },
        draw(pass, page) {
          requireResident();
          const { first, end } = plan.sheets[page];
          for (let i = first; i < end; i++)
            pass.drawIndexedIndirect(indirect.buffer, indirect.offset + i * 20);
        },
        destroy() {
          if (retired) return;
          retired = true;
          revision++;
          if (previous.includes(this)) previous.length = 0;
          for (const buffer of [bounds, source, ranges, indirect, cursor])
            buffer.destroy();
        },
      };
    },
    destroy() {
      planes.destroy();
    },
  };
}
