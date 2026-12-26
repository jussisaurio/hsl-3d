import { duskOnce } from "./dusk-once.js";
import { translate } from "./wgsl.js";

self.onmessage = ({ data: { key, vertex, fragment, points } }) => {
  try {
    self.postMessage({ key, words: translate(vertex, fragment, { points, once: duskOnce }) });
  } catch (error) {
    self.postMessage({ key, fault: error.message });
  }
};
