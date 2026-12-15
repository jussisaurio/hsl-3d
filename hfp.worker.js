import { batchReports } from "./hfp-batch.js";
import { listenHfp } from "./hfp-stream.js";

// Keep both MQTT framing and JSON off the rendering thread.
listenHfp(batchReports((rows) => self.postMessage(rows)));
