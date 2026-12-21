import { createNoticeFeed } from "./application/notice-feed.js";
import { transitURL } from "./api-contract.js";
import { gtfsStop } from "./domain/stop-id.js";
import { createDialog } from "./presentation/dialog.js";
import { apiPost } from "./api-client.js";
import { applicable } from "./domain/notices.js";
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
let watch;
function listen(endpoint, paint) {
  watch ??= createNoticeFeed({
    document,
    request: (url, signal) => apiPost(url, "alerts", locale, signal),
  });
  return watch(transitURL(endpoint, "journey", location.href).href, paint);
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
  const subscription = listen(endpoint, (data, now) => {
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
    refresh: subscription.refresh,
    dispose() {
      subscription.dispose();
      node.remove();
    },
  };
}
export function openNotices(endpoint, stops, visit, opener) {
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
  const map = {
    stops: new Map(
      (stops || [])
        .filter((s) => s.code && gtfsStop(s.id))
        .map((s) => [gtfsStop(s.id), s]),
    ),
    visit(stop) {
      dialog.close();
      visit(stop);
    },
  };
  let future = false,
    signature;
  function paint(data, now, failure) {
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
      : failure === "update"
        ? "Update app to see HSL notices"
        : failure
          ? "HSL notices unavailable"
          : "Checking notices…";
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
  check.onchange = () => subscription.refresh();
  active.onclick = () => {
    future = false;
    subscription.refresh();
    panel.scrollTop = 0;
  };
  later.onclick = () => {
    future = true;
    subscription.refresh();
    panel.scrollTop = 0;
  };
  let subscription;
  const dialog = createDialog(panel, {
    closeButton: close,
    dispose: () => subscription?.dispose(),
  });
  dialog.open(opener);
  subscription = listen(endpoint, paint);
}
