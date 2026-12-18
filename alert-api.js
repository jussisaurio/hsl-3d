// Fixed network-wide query. A rider's location, stop and line never enter
// this request. All three translations share one upstream request and TTL.
export const alertQuery = `query ServiceNotices {
 alerts {
  id feed alertEffect alertSeverityLevel
  en: alertHeaderText(language:"en") enText: alertDescriptionText(language:"en")
  fi: alertHeaderText(language:"fi") fiText: alertDescriptionText(language:"fi")
  sv: alertHeaderText(language:"sv") svText: alertDescriptionText(language:"sv")
  activityPeriods { start end }
  entities {
   __typename
   ... on Route { gtfsId shortName }
   ... on Stop { gtfsId code }
   ... on Trip { gtfsId route { shortName } }
   ... on Pattern { pattern: code route { shortName } }
   ... on Agency { gtfsId }
   ... on StopOnRoute { stop { gtfsId code } route { gtfsId shortName } }
   ... on StopOnTrip { stop { gtfsId code } trip { gtfsId route { shortName } } }
  }
 }
}`;
const text = (s) => (typeof s === "string" ? s.trim() : "");
function scope(e) {
  const stop = e.stop?.gtfsId,
    route = e.route?.gtfsId,
    trip = e.trip?.gtfsId;
  switch (e.__typename) {
    case "Agency":
      return e.gtfsId && { agency: e.gtfsId };
    case "Stop":
      return e.gtfsId && { stop: e.gtfsId };
    case "Trip":
      return e.gtfsId && { trip: e.gtfsId };
    case "Pattern":
      return e.pattern && { pattern: e.pattern };
    case "Route":
      return e.gtfsId && { route: e.gtfsId };
    case "StopOnRoute":
      return stop && route && { stop, route };
    case "StopOnTrip":
      return stop && trip && { stop, trip };
  }
}
export function normalizeAlerts(data, now) {
  const items = data?.data?.alerts;
  if (!Array.isArray(items) || data.errors?.length)
    throw Error("Incomplete HSL alert feed");
  const rows = [];
  for (const a of items) {
    if (a.feed !== "HSL" || !a.id) continue;
    const periods = [];
    for (const p of a.activityPeriods ?? []) {
      const from = p.start == null ? null : Date.parse(p.start),
        to = p.end == null ? null : Date.parse(p.end);
      if (
        Number.isNaN(from) ||
        Number.isNaN(to) ||
        (to !== null && (to <= now || (from !== null && to <= from)))
      )
        continue;
      periods.push({ from, to });
    }
    if (!periods.length) continue;
    const languages = {};
    for (const lang of ["en", "fi", "sv"]) {
      const title = text(a[lang]),
        body = text(a[lang + "Text"]);
      if (title || body)
        languages[lang] = {
          title: title || body,
          body: title && title !== body ? body : "",
        };
    }
    if (!Object.keys(languages).length) continue;
    const scopes = [],
      lines = new Set(),
      codes = new Set();
    for (const e of a.entities ?? []) {
      const match = scope(e);
      if (match) scopes.push(match);
      const line =
        e.shortName || e.route?.shortName || e.trip?.route?.shortName;
      const code = e.__typename === "Stop" ? e.code : e.stop?.code;
      if (line) lines.add(line);
      if (code) codes.add(code);
    }
    rows.push({
      id: a.id,
      effect: a.alertEffect,
      severity: a.alertSeverityLevel,
      periods,
      languages,
      scopes,
      lines: [...lines],
      codes: [...codes],
    });
  }
  return { time: now, rows };
}
export function translateAlerts({ time, rows }, locale) {
  return {
    time,
    rows: rows.map(({ languages, ...a }) => {
      const lang = [locale, "en", "fi", "sv"].find((k) => languages[k]);
      return { ...a, lang, ...languages[lang] };
    }),
  };
}
