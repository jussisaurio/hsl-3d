import { alertQuery, normalizeAlerts, translateAlerts } from "../alert-api.js";

const query = `query Journey($a: CoordinateValue!, $b: CoordinateValue!, $c: CoordinateValue!, $d: CoordinateValue!) {
  planConnection(
    origin: {location: {coordinate: {latitude: $a, longitude: $b}}}
    destination: {location: {coordinate: {latitude: $c, longitude: $d}}}
    first: 3
  ) {
    edges { node { duration legs {
      mode distance route { shortName gtfsId agency { gtfsId } } trip { gtfsId pattern { code } } headsign
      start { scheduledTime estimated { time } }
      end { scheduledTime estimated { time } }
      from { name lat lon stop { code gtfsId } }
      to { name lat lon stop { code gtfsId } }
    } } }
  }
}`;
const boardQuery = `query Board($id:String!) { stop(id:$id){code stoptimesWithoutPatterns(numberOfDepartures:8){serviceDay scheduledDeparture realtimeDeparture realtime realtimeState headsign trip {gtfsId pattern{code} route{shortName gtfsId agency{gtfsId}}}}}}`;

function departures(data) {
  const stop = data.data?.stop;
  if (data.errors?.length || !Array.isArray(stop?.stoptimesWithoutPatterns))
    return [502];
  const entry = {
    time: Date.now(),
    code: stop.code,
    rows: stop.stoptimesWithoutPatterns.map((t) => {
      const live = t.realtime && Number.isFinite(t.realtimeDeparture);
      return {
        line: t.trip?.route?.shortName,
        routeId: t.trip?.route?.gtfsId,
        agencyId: t.trip?.route?.agency?.gtfsId,
        tripId: t.trip?.gtfsId,
        pattern: t.trip?.pattern?.code,
        to: t.headsign,
        live: !!live,
        cancelled: t.realtimeState === "CANCELED",
        // Keep the timetable key stable when a live estimate moves.
        scheduledAt: t.serviceDay + t.scheduledDeparture,
        at: t.serviceDay + (live ? t.realtimeDeparture : t.scheduledDeparture),
      };
    }),
  };
  return [200, entry];
}

function journeys(data) {
  const edges = data.data?.planConnection?.edges;
  if (!Array.isArray(edges) || edges.some((edge) => !edge?.node)) return [502];
  return [200, edges.map((edge) => edge.node)];
}

export const operations = {
  journey: {
    query,
    timeout: 12000,
    decode: journeys,
    parse(value) {
      if (
        !Array.isArray(value) ||
        value.length !== 4 ||
        !value.every(Number.isFinite)
      )
        return;
      const [a, b, c, d] = value;
      if (
        Math.min(a, c) < 59.9 ||
        Math.max(a, c) > 60.7 ||
        Math.min(b, d) < 23.8 ||
        Math.max(b, d) > 25.8
      )
        return;
      return { variables: { a, b, c, d } };
    },
  },
  departures: {
    query: boardQuery,
    timeout: 12000,
    decode: departures,
    parse(value) {
      if (Number.isInteger(value) && value >= 1000000 && value <= 9999999)
        return { variables: { id: "HSL:" + value } };
    },
  },
  alerts: {
    query: alertQuery,
    present: (entry, { locale }) => translateAlerts(entry, locale),
    timeout: 10000,
    decode: (data) => [200, normalizeAlerts(data, Date.now())],
    parse: (locale) =>
      ["en", "fi", "sv"].includes(locale) ? { locale } : undefined,
  },
};

export async function lookup(key, { query, timeout, decode }, variables) {
  try {
    const response = await fetch(
      "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1",
      {
        method: "POST",
        signal: AbortSignal.timeout(timeout),
        redirect: "manual",
        headers: {
          "Content-Type": "application/json",
          "digitransit-subscription-key": key,
        },
        body: JSON.stringify({ query, variables }),
      },
    );
    if (!response.ok) return [[403, 429].includes(response.status) ? 429 : 502];
    return decode(await response.json());
  } catch {
    return [502];
  }
}
