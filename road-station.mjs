// Fixed Fintraffic road station 1002 on kt51. Two probes can disagree.
// Never infer city-wide slipperiness, road safety or film strength from either.
const endpoint = "https://tie.digitraffic.fi/api/weather/v1/stations/1002/data";
const lifetime = 15 * 60000;

export function probes(data, now) {
  if (data?.id !== 1002 || !Array.isArray(data.sensorValues)) return [];
  const values = data.sensorValues.filter((s) => {
    const time = Date.parse(s?.measuredTime);
    return s?.stationId === 1002 && time <= now && now - time <= lifetime;
  });
  const result = [];
  for (const n of [1, 2]) {
    const status = values.find((s) => s.name === "KELI_" + n);
    const description = status?.sensorValueDescriptionEn?.trim?.();
    if (!description || description.length > 64) continue;
    const time = Date.parse(status.measuredTime);
    const reading = values.find(
      (s) =>
        s.name === "TIE_" + n &&
        s.unit === "°C" &&
        Date.parse(s.measuredTime) === time,
    );
    const temp = reading?.value;
    result.push({
      n,
      time,
      description,
      temp: Number.isFinite(temp) && temp >= -60 && temp <= 80 ? temp : null,
    });
  }
  return result;
}

export function roadReader(fetchData = fetch, now = Date.now) {
  let next = 0,
    cache;
  return async (signal) => {
    if (now() >= next) {
      next = now() + 90000;
      let response;
      try {
        response = await fetchData(endpoint, {
          signal,
          headers: { "Digitraffic-User": "jussisaurio/hsl-3d" },
          credentials: "omit",
          referrerPolicy: "no-referrer",
          redirect: "error",
        });
        if (response.status === 429) {
          const wait = Number(response.headers.get("retry-after"));
          if (Number.isFinite(wait)) next = Math.max(next, now() + wait * 1000);
        }
        if (!response.ok) throw Error("Station unavailable");
        const data = await response.json();
        signal.throwIfAborted();
        cache = data;
      } catch (error) {
        if (signal.aborted && !response) next = now() + 5000;
        throw error;
      }
    }
    return probes(cache, now());
  };
}
