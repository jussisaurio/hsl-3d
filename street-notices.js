import { sources, fetchStreetSource } from "./infrastructure/street-sources.js";
import { createStreetFeed } from "./application/street-feed.js";
import { visible, pickStreetNotice } from "./domain/street-notices.js";

const feed = createStreetFeed({
  sources: Object.values(sources),
  request: fetchStreetSource,
});
const styles = {
  alerts: {
    color: "#ff826e",
    singular: "alert",
    plural: "alerts",
    radius: 4,
    detail: ({ end, effects }) =>
      (effects.includes("Tie on suljettu liikenteeltä")
        ? "Closure notice"
        : "Traffic notice") +
      " · until " +
      stamp.format(end) +
      (effects.length ? " · " + effects.slice(0, 2).join(" · ") : ""),
  },
  works: {
    color: "#ffcc62",
    singular: "work site",
    plural: "work sites",
    radius: 4,
    detail: ({ end }) => "Works window · until " + stamp.format(end),
  },
  permits: {
    color: "#82e1fa",
    singular: "permit",
    plural: "permits",
    radius: 2.8,
    detail: ({ id, end }) =>
      "Temporary arrangement · " + id + " · through " + end,
  },
};
export const describe = (row) => styles[row.kind].detail(row);
const stamp = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
export function streets({ el, control, api, signal, refresh, reports = feed }) {
  let rows = [],
    selected,
    view,
    previousHealth;
  const counts = el(".notice-counts");
  const counters = Object.values(sources).map(({ id }) => {
    const node = counts.ownerDocument.createElement("b");
    node.style.color = styles[id].color;
    return { node, id };
  });
  counts.replaceChildren(...counters.map(({ node }) => node));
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
      const hit = pickStreetNotice(rows, view, u, v);
      if (hit) choose(hit);
    },
    draw(ctx, lens, now, force) {
      if (signal.aborted) return;
      const changed = view !== lens;
      view = lens;
      reports.update(signal, refresh);
      const data = reports.snapshot(now);
      const incomplete = [
        ...data.missing,
        ...data.partial.map((id) => id + " (partial)"),
      ];
      const health = incomplete.length
        ? (data.pending ? "Checking " : "Unavailable or incomplete · ") +
          incomplete.join(", ")
        : "";
      const fresh = visible(data.rows, view, now);
      if (
        !force &&
        fresh.length === rows.length &&
        fresh.every((r, i) => r.lines === rows[i].lines) &&
        !changed &&
        health === previousHealth
      )
        return;
      previousHealth = health;
      rows = fresh;
      const old = selected;
      selected = rows.find((a) => a.key === old?.key) ?? rows[0];
      if (
        old &&
        old.key === selected?.key &&
        view.contains(...old.anchor) &&
        selected.lines === old.lines
      )
        selected.anchor = old.anchor;

      const text = (s, t) => {
        const a = el(s);
        if (a.textContent !== t) a.textContent = t;
      };
      for (const { node, id } of counters) {
        const count = rows.filter((item) => item.kind === id).length;
        const amount = data.missing.includes(id)
          ? "—"
          : data.partial.includes(id)
            ? count + "+"
            : count;
        node.textContent =
          amount +
          " " +
          (amount === 1 ? styles[id].singular : styles[id].plural);
      }
      text(
        ".notice-name",
        selected?.title ??
          (data.pending
            ? "Checking road notices…"
            : data.missing.length === counters.length
              ? "Street notices unavailable"
              : "No notices to show in this view"),
      );
      text(".notice-info", selected ? describe(selected) : "");
      text(".notice-health", health);
      for (const key of ["earlier", "later"])
        control(key).disabled = rows.length < 2;
      control("visit").disabled = !selected;
      ctx.save();
      ctx.clearRect(0, 0, view.width, view.height);
      const { screenX: X, screenY: Z } = view;
      ctx.lineJoin = ctx.lineCap = "round";
      function plot(item) {
        ctx.strokeStyle = ctx.fillStyle = styles[item.kind].color;
        ctx.lineWidth = item === selected ? 5 : 2;
        for (const line of item.lines) {
          ctx.beginPath();
          ctx.moveTo(X(line[0][0]), Z(line[0][1]));
          for (const [a, b] of line) ctx.lineTo(X(a), Z(b));
          ctx.stroke();
          const p = line[Math.floor(line.length / 2)];
          ctx.beginPath();
          ctx.arc(X(p[0]), Z(p[1]), styles[item.kind].radius, 0, Math.PI * 2);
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
