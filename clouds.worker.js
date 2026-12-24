import { cloudNoise } from "./cloud-noise.js";
const noise = cloudNoise();
self.postMessage(noise, [noise.buffer]);
self.close();
