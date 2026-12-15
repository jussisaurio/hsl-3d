import { surveyClusterIndices as indicesPerCluster } from "./survey-view.js";

// Device-local, stable-order culling for the indexed municipal survey.
// Each independent workgroup emits one bounded draw. No frame readback,
// atomic append order, inter-workgroup spin, or indirect-first-instance.
const clusters = 128;

export const chunk = clusters * indicesPerCluster;
const compute = /* wgsl */ `
struct Box { x:f32, y:f32, z:f32, X:f32, Y:f32, Z:f32 }
struct Draw { count:u32, instances:u32, first:u32, base:i32, instance:u32 }
@group(0) @binding(0) var<uniform> planes:array<vec4f,6>;
@group(0) @binding(1) var<storage,read> boxes:array<Box>;
@group(0) @binding(2) var<storage,read> ranges:array<vec2u>;
@group(0) @binding(3) var<storage,read_write> draws:array<Draw>;
var<workgroup> first:atomic<u32>;
var<workgroup> end:atomic<u32>;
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
  let cluster=range.x+lane;
  if(lane==0u){atomicStore(&first,${clusters}u);}
  workgroupBarrier();
  if(lane*${indicesPerCluster}u<range.y && inside(boxes[cluster])){
    atomicMin(&first,lane);
    atomicMax(&end,lane+1u);
  }
  workgroupBarrier();
  if(lane==0u){
    let hi=atomicLoad(&end);
    let lo=min(hi,atomicLoad(&first));
    let offset=lo*${indicesPerCluster}u;
    let limit=min(hi*${indicesPerCluster}u,range.y);
    draws[g.x]=Draw(limit-offset,1u,offset+range.x*${indicesPerCluster}u,0,0u);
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
    // One dispatch covers all resident sheets. Only a change to the set of
    // sheets requires a new batch. A material reorder refits a single page.
    batch(parts) {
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
        const span = { first: groups, box: boxCount, length };
        groups += Math.ceil(length / chunk);
        boxCount += boxes.length / 6;
        return span;
      });
      if (!groups || groups > device.limits.maxComputeWorkgroupsPerDimension)
        throw Error("Invalid survey batch");
      const storage = (size, flags) =>
        device.createBuffer({ size, usage: B.STORAGE | flags });
      const bounds = storage(boxCount * 24, B.COPY_DST);
      const ranges = storage(groups * 8, B.COPY_DST);
      const indirect = storage(groups * 20, B.INDIRECT | B.COPY_SRC);
      const source = device.createBuffer({
        size: boxCount * indicesPerCluster * 4,
        usage: B.INDEX | B.COPY_DST,
      });
      const meta = new Uint32Array(2 * groups);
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
      for (const [i, span] of spans.entries()) {
        refit(i, parts[i]);
        for (
          let start = 0, j = 2 * span.first;
          start < span.length;
          start += chunk
        ) {
          meta[j++] = span.box + start / indicesPerCluster;
          meta[j++] = Math.min(chunk, span.length - start);
        }
      }
      device.queue.writeBuffer(ranges, 0, meta);
      const bind = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [planes, bounds, ranges, indirect].map((buffer, binding) => ({
          binding,
          resource: { buffer },
        })),
      });
      return {
        refit,
        source,
        indirect,
        spans,
        dispatch(pass) {
          pass.setPipeline(pipeline);
          pass.setBindGroup(0, bind);
          pass.dispatchWorkgroups(groups);
        },
        draw(pass, page) {
          const { first, length } = spans[page];
          for (let offset = 0, i = first; offset < length; offset += chunk, i++)
            pass.drawIndexedIndirect(indirect, i * 20);
        },
        destroy() {
          for (const buffer of [bounds, source, ranges, indirect])
            buffer.destroy();
        },
      };
    },
    destroy() {
      planes.destroy();
    },
  };
}
