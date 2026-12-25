import { workerErrors } from "../infrastructure/worker-errors.js";
import {
  beds,
  sampleCount,
  sampleRate,
  soundGroups,
} from "../domain/sound-layers.js";

// Each worker produces a finite group of sounds. Beds get silent nodes, held
// back until the last packet arrives. The rest is published as buffers for
// the voices to share. A partial failure rolls back only this group.
//
// Two playheads read each bed for the two ears, half a loop apart and at
// unlike speeds. That makes one buffer wide, and the pair does not come back
// to the same alignment within a visit.
const playheads = [1, 0.913];
export function soundLayers(ctx, output, spawn) {
  const groups = new Map(),
    layers = new Map(),
    buffers = new Map();

  function stage(name, buffer) {
    const merger = ctx.createChannelMerger(2),
      gain = ctx.createGain(),
      pan = ctx.createStereoPanner();
    const sources = playheads.map((rate, ear) => {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.playbackRate.value = rate;
      source.connect(merger, 0, ear);
      return source;
    });
    gain.gain.value = 0;
    merger.connect(gain).connect(pan).connect(output(name));
    return { sources, merger, gain, pan, started: 0 };
  }
  function start(layer) {
    layer.sources.forEach((source, ear) => {
      source.start(0, ear * source.buffer.duration * 0.5);
      layer.started++;
    });
  }

  function remove(group) {
    const job = groups.get(group);
    if (!job) return;
    groups.delete(group);
    job.worker?.terminate();
    for (const [name, layer] of job.nodes) {
      layers.delete(name);
      layer.sources.forEach((source, ear) => {
        if (ear < layer.started) source.stop();
        source.disconnect();
      });
      layer.merger.disconnect();
      layer.gain.disconnect();
      layer.pan.disconnect();
    }
    for (const name of job.buffers.keys()) buffers.delete(name);
    job.nodes.clear();
    job.buffers.clear();
  }

  function load(group, failed) {
    if (groups.has(group)) return;
    const job = { nodes: new Map(), buffers: new Map() };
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
          job.buffers.set(name, buffer);
          if (beds.has(name)) job.nodes.set(name, stage(name, buffer));
          if (expected.size) return;
          worker.terminate();
          job.worker = undefined;
          for (const [key, layer] of job.nodes) {
            start(layer);
            layers.set(key, layer);
          }
          for (const [key, value] of job.buffers) buffers.set(key, value);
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
    unload: remove,
    layers,
    buffers,
    dispose() {
      for (const group of groups.keys()) remove(group);
    },
  };
}
