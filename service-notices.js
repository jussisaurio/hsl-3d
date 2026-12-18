import { apiPost } from "./api-client.js";
import { applicable } from "./alert-match.js";
import "./service-notices.css";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const stamp = (t) => clock.format(t);
const lang = globalThis.navigator?.language?.slice(0, 2);
const locale = ["fi", "sv"].includes(lang) ? lang : "en";
const listeners = new Set();
let entry,
  controller,
  timer,
  next = 0,
  failure;
function tick() {
  clearTimeout(timer);
  if (!listeners.size || document.hidden) {
    controller?.abort();
    controller = null;
    return;
  }
  const now = Date.now();
  // Long backward clock changes should not leave a tab asleep for hours.
  if (next > now + 65000) next = 0;
  if (!controller && now >= next) {
    controller = new AbortController();
    const current = controller,
      url = listeners.values().next().value.url;
    apiPost(url, locale, current.signal)
      .then((data) => {
        if (current !== controller) return;
        if (
          !Array.isArray(data.rows) ||
          !Number.isFinite(data.time) ||
          data.time > Date.now() + 10000 ||
          data.time + 120000 <= Date.now()
        )
          throw Error("Invalid service notices");
        entry = data;
        failure = null;
        next = Math.min(
          Date.now() + 65000,
          Math.max(Date.now() + 15000, data.time + 62000),
        );
      })
      .catch((e) => {
        if (current !== controller) return;
        failure = e.minimum
          ? "Update app to see HSL notices"
          : "HSL notices unavailable";
        next = Date.now() + (e.message === "429" ? 60000 : 30000);
      })
      .finally(() => {
        if (controller === current) {
          controller = null;
          tick();
        }
      });
  }
  let wake = controller ? Infinity : next;
  const fresh = entry && now - entry.time < 120000 && entry.time <= now + 10000;
  if (fresh) {
    wake = Math.min(wake, entry.time + 120000);
    for (const row of entry.rows)
      for (const p of row.periods) {
        if (p.from > now) wake = Math.min(wake, p.from);
        if (p.to > now) wake = Math.min(wake, p.to);
      }
  }
  for (const v of listeners) {
    const end = v.paint(fresh ? entry : null, now);
    if (end > now) wake = Math.min(wake, end);
  }
  if (Number.isFinite(wake))
    timer = setTimeout(tick, Math.max(100, wake - now + 20));
}
function listen(endpoint, paint) {
  const url = new URL(endpoint, location.href);
  url.pathname = url.pathname.replace(/journey\/?$/, "alerts");
  url.search = url.hash = "";
  const viewer = { url: url.href, paint };
  listeners.add(viewer);
  if (listeners.size === 1) document.addEventListener("visibilitychange", tick);
  tick();
  return () => {
    listeners.delete(viewer);
    if (listeners.size) return;
    document.removeEventListener("visibilitychange", tick);
    clearTimeout(timer);
    controller?.abort();
    controller = null;
  };
}
function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
function article({ row, period, upcoming }, map) {
  const item = element("article");
  const tag = element("h5");
  const effect = (row.effect || "").replaceAll("_", " ").toLowerCase();
  const type =
    !effect || effect === "unknown effect" || effect === "other effect"
      ? "Service notice"
      : effect[0].toUpperCase() + effect.slice(1);
  // HSL can publish an advisory several days before its service change.
  // activityPeriods describe the message, not necessarily the disruption.
  tag.textContent =
    (upcoming ? "Upcoming notice" : "Current notice") +
    (type === "Service notice" ? "" : " · " + type);
  const title = element("h4", row.title);
  const message = element("p", row.body);
  title.lang = message.lang = row.lang;
  item.append(tag, title);
  if (row.body) item.append(message);
  if (row.lines.length || row.codes.length) {
    const describe = (prefix, v) =>
      v.length
        ? prefix +
          v.slice(0, 10).join(", ") +
          (v.length > 10 ? " +" + (v.length - 10) : "")
        : "";
    item.append(
      element(
        "h6",
        [describe("Lines ", row.lines), describe("Stops ", row.codes)]
          .filter(Boolean)
          .join(" · "),
      ),
    );
  }
  const when = [
    period.from != null && "From " + stamp(period.from),
    period.to != null && "Until " + stamp(period.to),
  ]
    .filter(Boolean)
    .join(" · ");
  if (when) item.append(element("h6", "Notice window · " + when));
  if (map) {
    const stops = new Set(
      row.scopes.map((s) => map.stops.get(s.stop)).filter(Boolean),
    );
    if (stops.size) {
      const links = element("div");
      links.className = "notice-poles";
      links.setAttribute("aria-label", "Inspect affected stops");
      for (const stop of stops) {
        const b = element(
          "button",
          stop.code + (stop.platform ? " · track " + stop.platform : ""),
        );
        b.title = stop.name + " · " + b.textContent;
        b.setAttribute("aria-label", "View " + b.title + " in 3D");
        b.onclick = () => map.visit(stop);
        links.append(b);
      }
      item.append(links);
    }
  }
  item.dataset.severity = row.severity || "";
  return item;
}
function cards(node, items, updated, map) {
  const fragment = document.createDocumentFragment();
  for (const item of items) fragment.append(article(item, map));
  fragment.append(
    element(
      "h6",
      "HSL via Digitransit · " + stamp(updated) + " · Helsinki time",
    ),
  );
  node.replaceChildren(fragment);
}
export function attachNotices(node, endpoint, contexts) {
  const list = element("aside"),
    fold = element("details"),
    summary = element("summary");
  node.classList.add("service-notices");
  node.hidden = true;
  fold.append(summary, list);
  node.append(fold);
  let signature;
  const stop = listen(endpoint, (data, now) => {
    const targets = contexts(now);
    const items = data ? applicable(data.rows, now, targets) : [];
    const end = Math.min(
      ...targets.map((c) => (!c.current && c.to >= now ? c.to + 1 : Infinity)),
    );
    node.hidden = !items.length;
    if (!items.length) {
      fold.open = false;
      signature = null;
      list.replaceChildren();
      return;
    }
    const key = JSON.stringify([
      data.time,
      items.map((i) => [i.row.id, i.period.from, i.upcoming]),
    ]);
    if (signature === key) return end;
    signature = key;
    summary.textContent =
      "⚠ " +
      items.length +
      " related HSL notice" +
      (items.length === 1 ? "" : "s");
    cards(list, items, data.time);
    return end;
  });
  return {
    refresh: tick,
    dispose() {
      stop();
      node.remove();
    },
  };
}
export function openNotices(endpoint, stops, visit) {
  if (document.getElementById("hsl-notices")) return;
  const panel = element("dialog");
  panel.id = "hsl-notices";
  panel.setAttribute("aria-label", "HSL service notices");
  panel.className = "service-notices";
  const close = element("button", "×");
  close.setAttribute("aria-label", "Close HSL notices");
  const heading = element("h2", "HSL service notices");
  const options = element("div"),
    active = element("button", "Current"),
    later = element("button", "Upcoming");
  options.append(active, later);
  const access = element("label");
  const check = element("input");
  check.type = "checkbox";
  access.append(check, " Accessibility notices only");
  access.className = "notice-access";
  const list = element("aside"),
    status = element("h6", "Checking notices…");
  status.setAttribute("role", "status");
  panel.append(close, heading, options, access, status, list);
  document.body.append(panel);
  panel.showModal();
  const map = {
    stops: new Map(
      (stops || [])
        .filter((s) => s.id && s.code)
        .map((s) => ["HSL:" + s.id, s]),
    ),
    visit(stop) {
      panel.close();
      visit(stop);
    },
  };
  let future = false,
    signature;
  function paint(data, now) {
    const all = data
      ? applicable(data.rows, now).filter(
          (i) => !check.checked || i.row.effect === "ACCESSIBILITY_ISSUE",
        )
      : [];
    const items = all.filter((i) => i.upcoming === future);
    for (const [button, upcoming, label] of [
      [active, false, "Current"],
      [later, true, "Upcoming"],
    ]) {
      button.setAttribute("aria-pressed", String(future === upcoming));
      button.textContent =
        label +
        (data ? " · " + all.filter((i) => i.upcoming === upcoming).length : "");
    }
    status.textContent = data
      ? check.checked
        ? (items.length
            ? "HSL accessibility notices · Helsinki time."
            : "No matching HSL accessibility tags.") +
          " Step-free access is not confirmed."
        : items.length
          ? "HSL via Digitransit · Helsinki time. Check the message for service dates."
          : "No " + (future ? "upcoming" : "active") + " notices returned."
      : failure || "Checking notices…";
    const key = JSON.stringify([
      data?.time,
      future,
      items.map((i) => [i.row.id, i.period.from]),
    ]);
    if (signature === key) return;
    signature = key;
    if (data) cards(list, items, data.time, map);
    else list.replaceChildren();
  }
  check.onchange = tick;
  active.onclick = () => {
    future = false;
    tick();
    panel.scrollTop = 0;
  };
  later.onclick = () => {
    future = true;
    tick();
    panel.scrollTop = 0;
  };
  panel.onkeydown = (e) => e.stopPropagation();
  close.onclick = () => panel.close();
  const stop = listen(endpoint, paint);
  panel.onclose = () => {
    stop();
    panel.remove();
  };
}
