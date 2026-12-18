import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tripGroups, tripMenu } from "../trip-menu.mjs";
const require = createRequire(new URL("../package.json", import.meta.url));
const css = require("postcss").parse(
  readFileSync(new URL("../trip-menu.css", import.meta.url), "utf8"),
);
const source = readFileSync(
  new URL("../excursions.js", import.meta.url),
  "utf8",
);
const tuples = source.split("function menu(")[1].split("tripMenu(items")[0];
const items = [...tuples.matchAll(/\[\s*"([^"]+)",\s*(\w+),\s*"([^"]+)"/g)].map(
  ([, id, icon, label]) => [id, icon, label, "Test description"],
);
const fixed = [
  "derby",
  "spotting",
  "radar",
  "ships",
  "weather",
  "lost",
  "quiz",
  "inspect",
  "print",
  "album",
  "music",
  "radio",
  "ride",
];
const additions = [
  ["beat", "TramFront", "Beat the tram"],
  ["pulse", "Activity", "City pulse"],
  ["reach", "Compass", "How far can I get?"],
  ["timeMachine", "Images", "Time machine"],
];
const future = items.concat(
  additions
    .filter(([id]) => !items.some(([key]) => key === id))
    .map((row) => [...row, "Upcoming"]),
);
const render = (input, last) =>
  tripMenu(input, {
    button: (id, body, css) =>
      '<button data-go="' + id + '" class="' + css + '">' + body + "</button>",
    esc: (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;"),
    icon: (s) => '<svg data-icon="' + s + '"></svg>',
    book: { tickets: [1], stamps: [1, 2], inspection: 5 },
    total: 30,
    last,
  });
test("one direct target per installed activity, no premature feature links", () => {
  const html = render(items, "ships");
  const ids = [...html.matchAll(/data-go="([^"]+)"/g)].map((m) => m[1]);
  for (const id of fixed) assert.ok(ids.includes(id), id);
  assert.deepEqual(ids.sort(), items.map((r) => r[0]).sort());
  assert.equal(new Set(ids).size, ids.length);
  for (const [id, icon, name] of items)
    assert.ok(
      html.includes(
        'data-go="' +
          id +
          '" class="trip-tile' +
          (id === "ships" ? " trip-recent" : "") +
          '"><svg data-icon="' +
          icon +
          '"></svg><span title="Test description"><b>' +
          name +
          "</b>",
      ),
    );
  assert.equal(items.find((i) => i[0] === "radar")[2], "Fleet radar");
  assert.match(html, /2 \/ 30 stamped/);
  assert.match(html, /Best 5 \/ 7/);
  assert.match(html, /1 collected/);
  assert.match(source, /recent\.focus\(/);
});
test("planned activities have a stable home and unknown ones stay available", () => {
  const sets = tripGroups(future);
  assert.deepEqual(
    sets.map((s) => s.title),
    ["Observe", "Play", "Explore"],
  );
  for (const [id, column] of [
    ["beat", 1],
    ["pulse", 0],
    ["timeMachine", 2],
    ["reach", 0],
  ])
    assert.ok(sets[column].rows.some((r) => r[0] === id));
  const html = render(
    future.concat([["new", "Ticket", "Next", 'A "quoted" activity']]),
  );
  assert.match(html, /data-go="new"/);
  assert.match(html, /A &quot;quoted&quot; activity/);
});
// Conservative sizing model. It uses CSS tile heights and gaps and allows
// one two-line title per row. Browser harness checks actual DOM geometry.
function budget(width, height) {
  const phone = width <= 700;
  const compact = height <= 520 || (phone && height <= 650) || width <= 359;
  const mid = !phone && height <= 745;
  const variables = {};
  css.walkRules("#excursion.trip-menu", (rule) => {
    const cond = rule.parent.params || "";
    const match =
      !cond ||
      (cond === "(max-width: 700px)" && phone) ||
      (cond.includes("745px") && mid) ||
      (cond.includes("520px") && compact);
    if (match)
      rule.walkDecls((d) => {
        if (d.prop.startsWith("--tile-"))
          variables[d.prop] = parseFloat(d.value);
      });
  });
  const title = variables["--tile-title"],
    gap = variables["--tile-gap"];
  const card = Math.max(
    variables["--tile-height"],
    Math.ceil(10 + 2 * 1.16 * title + (compact ? 0 : 14.65)),
  );
  const groups = tripGroups(future),
    rows = phone
      ? groups.reduce((sum, g) => sum + Math.ceil(g.rows.length / 2), 0)
      : Math.max(...groups.map((g) => g.rows.length));
  const count = phone ? 3 : 1;
  const top = compact ? 45 : 53;
  const padding = compact ? 10 : phone ? 18 : 22;
  const group = compact ? 18 : 21;
  const used =
    top +
    padding +
    count * group +
    (count - 1) * (compact ? 4 : 6) +
    rows * card +
    (rows - count) * gap;
  const reserved = phone
    ? height <= 805
      ? 18
      : 146
    : height <= 680
      ? 18
      : 213;
  return { used, available: height - reserved, card };
}
for (const [w, h] of [
  [320, 568],
  [390, 844],
  [375, 812],
  [980, 700],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [390, 1024],
  [844, 390],
  [2560, 720],
]) {
  test("17-entry estimated layout " + w + "×" + h, () => {
    const { used, available, card } = budget(w, h);
    assert.ok(card >= 44);
    assert.ok(used <= available, used + " > " + available);
    console.log(w, h, used, available);
  });
}
