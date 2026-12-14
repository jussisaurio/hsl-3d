import { localHour } from "./helsinki-time.js";
const now = Date.now();
self.postMessage({ hours: [now - 3000, now, now + 3600000].map(localHour) });
self.onmessage = ({ data }) =>
  self.postMessage({
    done: true,
    hours: data.map((seconds) => localHour(seconds * 1000)),
  });
