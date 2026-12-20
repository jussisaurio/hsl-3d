import { workerErrors } from "../infrastructure/worker-errors.js";
import {
  sampleCount,
  sampleRate,
  soundGroups,
} from "../domain/sound-layers.js";

// Each worker produces a finite group of loops. Stage silent nodes until
// the last packet arrives. A partial failure rolls back only this group.
export function soundLayers(ctx, output, spawn) {
  const groups = new Map(),
    layers = new Map();

  function remove(group) {
    const job = groups.get(group);
    if (!job) return;
    groups.delete(group);
    job.worker?.terminate();
    for (const [name, layer] of job.nodes) {
      layers.delete(name);
      if (layer.started) layer.source.stop();
      layer.source.disconnect();
      layer.gain.disconnect();
      layer.pan.disconnect();
    }
    job.nodes.clear();
  }

  function load(group, failed) {
    if (groups.has(group)) return;
    const job = { nodes: new Map() };
    groups.set(group, job);
    function current() {
      return groups.get(group) === job && !!job.worker;
    }
    function reject(error) {
      if (groups.get(group) !== job) return;
      remove(group);
      failed(error);
    }
    try {
      const expected = new Set(Object.keys(soundGroups[group]));
      const worker = (job.worker = spawn(group));
      workerErrors(worker, (error) => {
        if (current()) reject(error);
      });
      worker.onmessage = (event) => {
        if (!current()) return;
        try {
          const { name, pcm, sampleRate: rate } = event.data;
          if (
            !expected.delete(name) ||
            rate !== sampleRate ||
            !(pcm instanceof Float32Array) ||
            pcm.length !== sampleCount(name)
          )
            throw Error("Invalid " + group + " audio layer");
          const buffer = ctx.createBuffer(1, pcm.length, rate);
          buffer.copyToChannel(pcm, 0);
          const source = ctx.createBufferSource(),
            gain = ctx.createGain(),
            pan = ctx.createStereoPanner();
          job.nodes.set(name, { source, gain, pan });
          source.buffer = buffer;
          source.loop = true;
          gain.gain.value = 0;
          source.connect(gain).connect(pan).connect(output);
          if (expected.size) return;
          worker.terminate();
          job.worker = undefined;
          for (const [key, layer] of job.nodes) {
            layer.source.start();
            layer.started = true;
            layers.set(key, layer);
          }
        } catch (error) {
          reject(error);
        }
      };
    } catch (error) {
      reject(error);
    }
  }

  return {
    load,
    layers,
    dispose() {
      for (const group of groups.keys()) remove(group);
    },
  };
}
