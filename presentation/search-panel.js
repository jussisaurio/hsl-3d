// A catalogue is shared with the route inspector and planner. Loading it
// alone never presents a query. Only the current search owns its results.
export function installSearchPanel({
  root,
  trigger,
  navigation,
  onToggle,
  onShow,
  create,
}) {
  const input = root.querySelector("input");
  const list = root.querySelector("#results");
  const shuffle = root.querySelector("#shuffle");
  let finder,
    loading,
    revision = 0;

  function load() {
    return (loading ??= create(panel)
      .then((value) => {
        finder = value;
        return value;
      })
      .catch((error) => {
        loading = undefined;
        throw error;
      }));
  }

  function show() {
    onShow?.();
    ++revision;
    root.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
  }

  function hide(returnFocus = false) {
    if (root.hidden) return;
    ++revision;
    // Disconnect pending result nodes before another query can reuse the panel.
    if (root.contains(root.ownerDocument.activeElement))
      root.ownerDocument.activeElement.blur();
    root.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    list.removeAttribute("aria-busy");
    finder?.resetResults();
    list.replaceChildren();
    if (returnFocus) trigger.focus({ preventScroll: true });
  }

  // Retrying either the module or the stop index may refresh the list.
  // Only the original link can move the camera, and only while current.
  function render(link, intent = navigation.revision()) {
    if (root.hidden) return;
    const request = ++revision;
    const current = () => request === revision && !root.hidden;
    const query = {
      get link() {
        if (current() && intent === navigation.revision() && input.value === link)
          return link;
      },
      retry() {
        if (current()) return render(link, intent);
      },
    };
    function present(api) {
      if (!current()) return;
      list.removeAttribute("aria-busy");
      api.results(query);
    }
    if (finder) return present(finder);
    list.setAttribute("aria-busy", "true");
    list.textContent = "Loading search…";
    return load().then(present, () => {
      if (!current()) return;
      list.removeAttribute("aria-busy");
      const retry = root.ownerDocument.createElement("button");
      retry.textContent = "Search unavailable · Retry";
      retry.onclick = query.retry;
      list.replaceChildren(retry);
    });
  }

  trigger.onclick = () => {
    navigation.cancel();
    onToggle();
    finder?.clear();
    if (!root.hidden) return hide();
    show();
    input.focus();
    render();
  };
  input.oninput = () => {
    if (root.hidden) return;
    navigation.cancel();
    render();
  };

  const panel = {
    input,
    list,
    shuffle,
    show,
    hide,
    load,
    refreshResults: () => render(),
    get finder() {
      return finder;
    },
    get visible() {
      return !root.hidden;
    },
    openLink(stop) {
      input.value = stop;
      show();
      return render(stop);
    },
    focus() {
      if (root.hidden) trigger.click();
      input.focus();
      input.select();
    },
    refresh() {
      if (!root.hidden && finder) {
        if (!list.children.length) render();
        else finder.refreshSaved();
      }
    },
  };
  return panel;
}
