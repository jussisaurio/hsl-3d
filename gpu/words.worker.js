import { translate } from "./wgsl.js";

self.onmessage = ({ data: { key, vertex, fragment, points } }) => {
  try {
    self.postMessage({ key, words: translate(vertex, fragment, { points }) });
  } catch (error) {
    self.postMessage({ key, fault: error.message });
  }
};
