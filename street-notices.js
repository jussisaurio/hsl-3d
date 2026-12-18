const bbox = "xMin=24.43&xMax=25.315&yMin=60.09&yMax=60.39";
export const sources = [
  ...["traffic-announcements", "roadworks"].map(
    (type) =>
      "https://tie.digitraffic.fi/api/traffic-message/v2/" + type + "?" + bbox,
  ),
  "https://kartta.hel.fi/ws/geoserver/avoindata/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=avoindata:Tilapainen_liikennejarjestely_alue&outputFormat=application/json&srsName=EPSG:4326&count=600&propertyName=singlegeom,hakemustunnus,osoite,liikennejarjestely_alkaa,liikennejarjestely_paattyy,status",
];
const day = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Helsinki",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const stamp = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
function point(p) {
  if (!Array.isArray(p)) return;
  const [lon, lat] = p;
  if (
    !Number.isFinite(lon) ||
    !Number.isFinite(lat) ||
    lon < 19 ||
    lon > 32 ||
    lat < 59 ||
    lat > 71
  )
    return;
  return [
    ((lon / 360) * 16384 + 8192 - 9327) * 1216,
    (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
      4742) *
      1216,
  ];
}
function geometry(g) {
  const c = g?.coordinates;
  if (!Array.isArray(c)) return [];
  // Exterior rings are outlines only. Never fill courtyards or join disjoint road segments.
  const lines =
    g.type === "Point"
      ? [[c]]
      : g.type === "LineString"
        ? [c]
        : g.type === "MultiLineString"
          ? c
          : g.type === "MultiPolygon"
            ? c.map((a) => a?.[0])
            : g.type === "Polygon"
              ? [c[0]]
              : [];
  return lines
    .filter((a) => Array.isArray(a) && a.length)
    .map((a) => a.map(point))
    .filter((a) => a.every(Boolean));
}
const clean = (s) =>
  typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, 170) : "";
export function decode(data, i, now) {
  if (
    data?.type !== "FeatureCollection" ||
    !Array.isArray(data.features) ||
    data.features.length > 600
  )
    throw Error("Invalid collection");
  const published = Date.parse(i === 2 ? data.timeStamp : data.dataUpdatedTime);
  // Fintraffic timestamps indicate when the feed changed, not the age of an HTTP response.
  if (
    !Number.isFinite(published) ||
    published > now + 120000 ||
    (i === 2 && now - published > 1800000)
  )
    throw Error("Invalid timestamp");
  const groups = new Map();
  for (const f of data.features) {
    const p = f?.properties;
    if (!p) continue;
    const lines = geometry(f.geometry);
    if (!lines.length) continue;
    if (i === 2) {
      const id = clean(p.hakemustunnus),
        start = p.liikennejarjestely_alkaa,
        end = p.liikennejarjestely_paattyy;
      if (
        !id ||
        p.status !== "Käynnissä" ||
        ![start, end].every(
          (x) =>
            /^\d{4}-\d{2}-\d{2}$/.test(x) && Number.isFinite(Date.parse(x)),
        )
      )
        continue;
      if (!groups.has(id))
        groups.set(id, {
          key: "city-" + id,
          kind: 2,
          title: clean(p.osoite) || id,
          detail: "Temporary arrangement · " + id + " · through " + end,
          start,
          end,
          lines: [],
        });
      const g = groups.get(id);
      if (g.start === start && g.end === end) g.lines.push(...lines);
      continue;
    }
    const a = p.announcements?.find?.((x) => x?.language === "fi"),
      id = clean(p.situationId);
    if (!id || !a || !clean(a.title)) continue;
    const start = Date.parse(a.timeAndDuration?.startTime),
      end = Date.parse(a.timeAndDuration?.endTime);
    if (!Number.isFinite(start) || !(end > start)) continue;
    // Only a traffic bulletin can explicitly report a closed road. Works can contain overnight restrictions.
    const effects = Array.isArray(a.features)
      ? a.features.map((x) => clean(x?.name)).filter(Boolean)
      : [];
    const label =
      i === 1
        ? "Works window"
        : effects.includes("Tie on suljettu liikenteeltä")
          ? "Closure notice"
          : "Traffic notice";
    groups.set(id, {
      key: i + "-" + id,
      kind: i,
      title: clean(a.title),
      detail:
        label +
        " · until " +
        stamp.format(end) +
        (i === 0 && effects.length
          ? " · " + effects.slice(0, 2).join(" · ")
          : ""),
      start,
      end,
      lines,
    });
  }
  return {
    rows: [...groups.values()],
    partial: data.numberMatched > data.features.length,
  };
}
export function visible(rows, [x, z, span], now) {
  const today = day.format(now);
  const result = [];
  for (const item of rows) {
    if (
      item.kind === 2
        ? today < item.start || today > item.end
        : now < item.start || now >= item.end
    )
      continue;
    let anchor;
    for (const line of item.lines) {
      for (const p of line)
        if (Math.abs(p[0] - x) <= span / 2 && Math.abs(p[1] - z) <= span / 3) {
          anchor = p;
          break;
        }
      if (anchor) break;
    }
    if (anchor) result.push({ ...item, anchor });
  }
  return result;
}
const entries = sources.map(() => ({ next: 0 }));
// Keep a bounded tab-local cache. Loading the street layer never sends camera coordinates.
export async function read(i, signal) {
  const e = entries[i],
    now = Date.now();
  if (now < e.next) return;
  e.next = now + 120000;
  try {
    const response = await fetch(sources[i], {
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
      headers: i === 2 ? {} : { "Digitraffic-User": "jussisaurio/hsl-3d" },
    });
    if (response.status === 429)
      e.next =
        now +
        Math.max(
          300000,
          (Number(response.headers.get("Retry-After")) || 0) * 1000,
        );
    if (
      !response.ok ||
      Number(response.headers.get("Age")) > (i === 2 ? 1800 : 180)
    )
      throw Error("Unavailable");
    const value = decode(await response.json(), i, Date.now());
    if (signal.aborted) return;
    e.value = value;
    e.time = now;
    e.next = now + (i === 2 ? 900000 : 120000);
  } catch {
    if (signal.aborted) e.next = Math.min(e.next, now + 5000);
  }
}
export function snapshot(now) {
  const rows = [],
    missing = [];
  for (const [i, e] of entries.entries()) {
    const label = ["alerts", "works", "permits"][i];
    if (
      !e.value ||
      now - e.time > (i === 2 ? 1800000 : 180000) ||
      now < e.time
    ) {
      missing.push(label);
      continue;
    }
    rows.push(...e.value.rows);
    if (e.value.partial) missing.push(label + " (partial)");
  }
  return { rows, missing };
}
const palette = ["#ff826e", "#ffcc62", "#82e1fa"];
export function streets({ el, control, api, signal, refresh }) {
  let rows = [],
    selected,
    view,
    pending = 0,
    after = 0;
  function choose(item) {
    if (item) selected = item;
    refresh();
  }
  return {
    step(d) {
      if (rows.length)
        choose(rows[(rows.indexOf(selected) + d + rows.length) % rows.length]);
    },
    visit() {
      if (selected) api.view(...selected.anchor, 175, 0, 0.93);
    },
    tap(u, v) {
      if (!view) return;
      const [x, z, span] = view;
      let best = 24,
        hit;
      for (const item of rows)
        for (const line of item.lines)
          for (const p of line) {
            const d = Math.hypot(
              ((p[0] - x) * 600) / span + 300 - u,
              ((p[1] - z) * 600) / span + 200 - v,
            );
            if (d < best) {
              best = d;
              hit = { ...item, anchor: p };
            }
          }
      if (hit) choose(hit);
    },
    draw(ctx, lens, now, force) {
      view = lens;
      if (!pending && now >= after) {
        after = now + 10000;
        for (let i = 0; i < entries.length; i++) {
          if (now < entries[i].next) continue;
          pending++;
          read(i, signal).finally(() => {
            pending--;
            if (!signal.aborted) refresh();
          });
        }
      }
      const data = snapshot(now);
      const fresh = visible(data.rows, view, now);
      if (
        !force &&
        fresh.length === rows.length &&
        fresh.every((r, i) => r.lines === rows[i].lines) &&
        !data.missing.length
      )
        return;
      rows = fresh;
      const old = selected;
      selected = rows.find((a) => a.key === old?.key) ?? rows[0];
      const [x, z, span] = view;
      if (
        old &&
        old.key === selected?.key &&
        Math.abs(old.anchor[0] - x) <= span / 2 &&
        Math.abs(old.anchor[1] - z) <= span / 3 &&
        selected.lines === old.lines
      )
        selected.anchor = old.anchor;
      const counts = [0, 0, 0];
      for (const item of rows) counts[item.kind]++;
      const text = (s, t) => {
        const a = el(s);
        if (a.textContent !== t) a.textContent = t;
      };
      for (let i = 0; i < 3; i++)
        text(
          ".notice-counts b:nth-child(" + (i + 1) + ")",
          counts[i] +
            (counts[i] === 1
              ? [" alert", " work site", " permit"][i]
              : [" alerts", " work sites", " permits"][i]),
        );
      text(
        ".notice-name",
        selected?.title ??
          (pending
            ? "Checking road notices…"
            : "No notices to show in this view"),
      );
      text(".notice-info", selected?.detail ?? "");
      text(
        ".notice-health",
        data.missing.length
          ? (pending ? "Checking " : "Unavailable or incomplete · ") +
              data.missing.join(", ")
          : "",
      );
      for (const key of ["earlier", "later"])
        control(key).disabled = rows.length < 2;
      control("visit").disabled = !selected;
      ctx.save();
      ctx.clearRect(0, 0, 600, 400);
      const X = (n) => ((n - x) * 600) / span + 300,
        Z = (n) => ((n - z) * 600) / span + 200;
      ctx.lineJoin = ctx.lineCap = "round";
      function plot(item) {
        ctx.strokeStyle = ctx.fillStyle = palette[item.kind];
        ctx.lineWidth = item === selected ? 5 : 2;
        for (const line of item.lines) {
          ctx.beginPath();
          ctx.moveTo(X(line[0][0]), Z(line[0][1]));
          for (const [a, b] of line) ctx.lineTo(X(a), Z(b));
          ctx.stroke();
          const p = line[Math.floor(line.length / 2)];
          ctx.beginPath();
          ctx.arc(X(p[0]), Z(p[1]), item.kind === 2 ? 2.8 : 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (let i = rows.length - 1; i >= 0; i--)
        if (rows[i] !== selected) plot(rows[i]);
      if (selected) {
        plot(selected);
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(
          X(selected.anchor[0]),
          Z(selected.anchor[1]),
          10,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.restore();
    },
  };
}
