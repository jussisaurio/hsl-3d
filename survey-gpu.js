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
@group(0) @binding(5) var<storage,read_write> cursor:atomic<u32>;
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
  let original=arrayLength(&boxes)*stride;
  if(lane==0u){
    let tail=hi*stride-min(hi*stride,limit);
    let extent=hi-min(lo,hi);
    var offset=(range.x+min(lo,hi))*stride;
    var count=extent;
    if(total<extent){
      let candidate=original+atomicAdd(&cursor,total*stride);
      if(candidate+total*stride<=arrayLength(&elements)*4u){
        output=candidate;
        offset=candidate;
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
  for(var i=0u;i<stride/4u;i++){
    elements[(dst+rank*stride)/4u+i]=elements[cluster*(stride/4u)+i];
  }
}`;

export async function surveyGPU(device) {
  const B = GPUBufferUsage;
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
  return {
    update(frustum) {
      frustum.planes.forEach(({ normal, constant }, i) => {
        normal.toArray(data, i * 4);
        data[i * 4 + 3] = constant;
      });
      device.queue.writeBuffer(planes, 0, data);
    },
    // Clear scratch reservations before opening the pass. Resident detail
    // batches can then share one visibility pipeline and one pass boundary.
    dispatch(encoder, batches, descriptor, compact = true) {
      for (const batch of batches) encoder.clearBuffer(batch.cursor);
      const pass = encoder.beginComputePass(descriptor);
      pass.setPipeline(pipeline);
      for (const batch of batches) batch.cull(pass, compact);
      pass.end();
    },
    // One dispatch covers all resident sheets. Only a change to the set of
    // sheets requires a new batch. A material reorder refits a single page.
    batch(parts, scratchFraction = 0.25, extraGroups = 0) {
      let boxCount = 0,
        groups = 0;
      const spans = parts.map(({ indices, boxes }) => {
        const length = indices.length;
        if (
          !length ||
          length % 3 ||
          boxes.length !== 6 * Math.ceil(length / indicesPerCluster)
        )
          throw Error("Invalid survey page");
        const span = { box: boxCount, length };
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
      const sourceBytes = boxCount * indicesPerCluster * 4;
      const scratchBytes =
        Math.ceil(boxCount * scratchFraction) * indicesPerCluster * 4;
      if (
        sourceBytes + scratchBytes >
        device.limits.maxStorageBufferBindingSize
      )
        throw Error(
          "Survey index and scratch exceed the device storage binding limit",
        );
      const storage = (size, flags) =>
        device.createBuffer({ size, usage: B.STORAGE | flags });
      const bounds = storage(boxCount * 24, B.COPY_DST);
      const ranges = storage(capacity * 8, B.COPY_DST);
      const indirect = storage(capacity * 20, B.INDIRECT | B.COPY_SRC);
      const cursor = storage(4, B.COPY_DST);
      const source = device.createBuffer({
        size: sourceBytes + scratchBytes,
        usage: B.INDEX | B.COPY_DST | B.COPY_SRC | B.STORAGE,
      });
      let plan,
        rangeBytes = 0;
      // Preserve slot addresses until a sheet grows. Publish the changed
      // window in one queue write, including any holes left by eviction.
      function replace(hidden, layout = plan) {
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
            ranges,
            first * 4,
            words,
            first,
            end - first,
          );
        plan = next;
        groups = words.length / 2;
        return reencode;
      }
      function refit(page, { boxes, indices }) {
        const { box, length } = spans[page];
        if (
          indices.length !== length ||
          !(boxes instanceof Float32Array) ||
          boxes.length !== 6 * Math.ceil(length / indicesPerCluster)
        )
          throw Error("Refit requires matching survey bounds and index count");
        device.queue.writeBuffer(bounds, box * 24, boxes);
        device.queue.writeBuffer(
          source,
          box * indicesPerCluster * 4,
          indices instanceof Uint32Array ? indices : new Uint32Array(indices),
        );
      }
      for (const [i, part] of parts.entries()) refit(i, part);
      replace();
      const bindingFor = (size) =>
        device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [planes, bounds, ranges, indirect, source, cursor].map(
            (buffer, binding) => ({
              binding,
              resource: {
                buffer,
                size: buffer === source ? size : buffer.size,
              },
            }),
          ),
        });
      const bind = bindingFor(source.size),
        intervals = bindingFor(sourceBytes);
      return {
        refit,
        replace,
        get rangeBytes() {
          return rangeBytes;
        },
        get plan() {
          return plan;
        },
        source,
        indirect,
        spans,
        sourceBytes,
        scratchBytes,
        cursor,
        cull(pass, compact) {
          if (!groups) return;
          pass.setBindGroup(0, compact ? bind : intervals);
          pass.dispatchWorkgroups(groups);
        },
        draw(pass, page) {
          const { first, end } = plan.sheets[page];
          for (let i = first; i < end; i++)
            pass.drawIndexedIndirect(indirect, i * 20);
        },
        destroy() {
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
