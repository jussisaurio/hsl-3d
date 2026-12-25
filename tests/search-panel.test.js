// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import test from "node:test";
import { createNavigation } from "../application/navigation.js";
import { linkedPanel, prepareMap } from "../application/map-launch.js";
import { installSearchPanel } from "../presentation/search-panel.js";

function fixture() {
  const navigation = createNavigation();
  const document = { createElement: () => ({}), activeElement: null };
  function control() {
    return {
      attrs: new Map(),
      setAttribute(name, value) {
        this.attrs.set(name, value);
      },
      removeAttribute(name) {
        this.attrs.delete(name);
      },
      focus() {
        document.activeElement = this;
      },
      blur() {
        document.activeElement = null;
      },
      click() {
        return this.onclick();
      },
    };
  }
  const input = control(),
    trigger = control();
  const list = {
    ...control(),
    children: [],
    replaceChildren(...items) {
      this.children = items;
    },
  };
  const root = {
    hidden: true,
    ownerDocument: document,
    contains: (target) => target === input,
    querySelector: (key) => ({ input, "#results": list })[key],
  };
  const requests = [],
    rendered = [];
  const finder = {
    results(query) {
      rendered.push({ term: input.value, link: query.link });
    },
    clear() {},
    resetResults() {},
    refreshSaved() {},
  };
  const panel = installSearchPanel({
    root,
    trigger,
    navigation,
    onToggle() {},
    create() {
      const job = Promise.withResolvers();
      requests.push(job);
      return job.promise;
    },
  });
  return {
    document,
    panel,
    requests,
    finder,
    rendered,
    trigger,
    input,
    list,
    navigation,
  };
}

test("catalogue loading is shared and never presents a link on its own", async () => {
  const { panel, requests, finder, rendered } = fixture();
  const load = panel.load();
  assert.equal(panel.load(), load);
  requests[0].resolve(finder);
  await load;
  assert.equal(panel.visible, false);
  assert.deepEqual(rendered, []);
  await panel.openLink("H0070");
  assert.deepEqual(rendered, [{ term: "H0070", link: "H0070" }]);
});

test("dismissing a stop link and reopening the same query consumes its navigation intent", async () => {
  const { panel, requests, finder, rendered, trigger, document, list } =
    fixture();
  const pending = panel.openLink("H0070");
  panel.hide(true);
  assert.equal(document.activeElement, trigger);
  assert.equal(trigger.attrs.get("aria-expanded"), "false");
  assert(!list.attrs.has("aria-busy"));
  trigger.click();
  requests[0].resolve(finder);
  await pending;
  assert.equal(requests.length, 1);
  assert.deepEqual(rendered, [{ term: "H0070", link: undefined }]);
  assert.equal(trigger.attrs.get("aria-expanded"), "true");
});

test("editing a query or starting a different navigation revokes automatic camera movement", async () => {
  for (const edit of [false, true]) {
    const { panel, input, requests, finder, rendered, navigation } = fixture();
    const pending = panel.openLink("nearby");
    if (edit) {
      input.value = "Pasila";
      input.oninput();
    } else navigation.cancel();
    requests[0].resolve(finder);
    await pending;
    assert.deepEqual(rendered, [
      { term: edit ? "Pasila" : "nearby", link: undefined },
    ]);
  }
});

test("a stale failure stays silent and a visible failure retries on demand", async () => {
  const { panel, requests, finder, rendered, list } = fixture();
  const first = panel.openLink("H0070");
  panel.hide();
  requests[0].reject(Error("offline"));
  await first;
  assert.deepEqual(list.children, []);
  const second = panel.openLink("H0101");
  requests[1].reject(Error("offline"));
  await second;
  assert.match(list.children[0].textContent, /Retry/);
  panel.refresh();
  assert.equal(requests.length, 2);
  const retry = list.children[0].onclick();
  requests[2].resolve(finder);
  await retry;
  assert.deepEqual(rendered, [{ term: "H0101", link: "H0101" }]);
});

test("startup restores links only across its own camera changes", async () => {
  for (const cancel of ["preset", "terrain", null]) {
    const nav = createNavigation();
    const terrain = Promise.withResolvers(),
      preset = Promise.withResolvers();
    const applied = Promise.withResolvers();
    const ready = prepareMap(nav, terrain.promise, {
      load: () => preset.promise,
      apply() {
        nav.cancel();
        applied.resolve();
      },
      failed: assert.fail,
    });
    if (cancel === "preset") nav.cancel();
    else {
      preset.resolve();
      await applied.promise;
      if (cancel === "terrain") nav.cancel();
    }
    terrain.resolve();
    assert.equal(await ready, !cancel);
  }
  const nav = createNavigation();
  const ready = prepareMap(nav, Promise.resolve());
  nav.cancel();
  assert.equal(await ready, false);
});

test("activity links own the foreground and stop links respect explicit ride cameras", () => {
  const panel = (query, ride = false) =>
    linkedPanel(new URLSearchParams(query), ride);
  assert.deepEqual(panel("stop=H0070&ships=1", true), {
    trip: { kind: "ships" },
  });
  assert.equal(panel("stop=H0070", true), undefined);
  assert.deepEqual(panel("stop=H0070-1234567"), { stop: "H0070-1234567" });
  assert.deepEqual(panel("stop=nearby"), { stop: "nearby" });
  assert.equal(panel("stop=H0070-12"), undefined);
});

test("retrying a failed catalogue after navigating cannot revive the startup stop", async () => {
  for (const stop of ["H0101", "nearby"]) {
    const { panel, navigation, requests, finder, rendered, list } = fixture();
    const first = panel.openLink(stop);
    requests[0].reject(Error("offline"));
    await first;
    navigation.cancel();
    const retry = list.children[0].onclick();
    requests[1].resolve(finder);
    await retry;
    assert.deepEqual(rendered, [{ term: stop, link: undefined }]);
  }
});

test("the stop index can retry only its own query and cannot reclaim a cancelled link", async () => {
  const { panel, navigation, requests, finder, input } = fixture();
  const queries = [];
  finder.results = query => queries.push(query);
  const first = panel.openLink("H0101");
  requests[0].resolve(finder);
  await first;
  assert.equal(queries[0].link, "H0101");
  queries[0].retry();
  assert.equal(queries[1].link, "H0101");
  assert.equal(queries[0].link, undefined);
  navigation.cancel();
  assert.equal(queries[1].link, undefined);
  queries[1].retry();
  assert.equal(queries[2].link, undefined);
  input.value = "Pasila";
  input.oninput();
  queries[2].retry();
  assert.equal(queries.length, 4);
  panel.hide();
  queries[3].retry();
  assert.equal(queries.length, 4);
});

test("a detached module retry cannot supersede a newer link to the same stop", async () => {
  const { panel, requests, finder, rendered, list } = fixture();
  const pending = panel.openLink("H0101");
  requests[0].reject(Error("offline"));
  await pending;
  const retry = list.children[0].onclick;
  const next = panel.openLink("H0101");
  retry();
  requests[1].resolve(finder);
  await next;
  assert.deepEqual(rendered, [{ term: "H0101", link: "H0101" }]);
});
