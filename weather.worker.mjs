import { fetchRadar, fetchStation } from "./fmi-weather.mjs";
let previous;
self.onmessage = async ({ data: { key, time } }) => {
  const signal = AbortSignal.timeout(10500);
  try {
    if (key === "grid") {
      previous = await fetchRadar({ previous: previous ?? { time }, signal });
      if (!previous?.values) {
        self.postMessage({ key, repeat: previous?.time === time && !!time });
        return;
      }
      self.postMessage({ key, value: previous });
    } else if (key === "station") {
      self.postMessage({ key, value: await fetchStation({ signal }) });
    }
  } catch {
    self.postMessage({ key });
  }
};
