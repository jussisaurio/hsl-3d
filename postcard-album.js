import {used} from "./metrics.js";
import {
  capacity,
  listCards,
  readPhoto,
  removeCard,
} from "./postcard-store.js";
export { keepPhoto } from "./postcard-store.js";
import "./postcard-album.css";

function button(title, action) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = title;
  el.onclick = action;
  return el;
}
const label = (c) => c.mode.toUpperCase() + " " + c.line + " · " + c.to;
export function album() {
  const panel = document.createElement("dialog");
  panel.id = "postcards";
  panel.setAttribute("aria-label", "Postcard album");
  panel.innerHTML = `<div class="album-head"><div><small>HELSINKI · HELSINGFORS</small><h2>Postcard album</h2></div><button aria-label="Close album" autofocus>×</button></div>
 <div role="status">Loading postcards…</div><div class="album-photos"></div><div class="album-actions"></div>`;
  const $ = (s) => panel.querySelector(s),
    photos = $(".album-photos"),
    note = $("[role=status]"),
    actions = $(".album-actions");
  const picks = new Set(),
    removed = new Set(),
    urls = [];
  let cards = [],
    revision = 0;
  function imageFile(data) {
    const url = URL.createObjectURL(data);
    urls.push(url);
    return url;
  }
  function release() {
    revision++;
    for (const url of urls) URL.revokeObjectURL(url);
    urls.length = 0;
  }
  function reset() {
    release();
    $("button").focus({ preventScroll: true });
    photos.replaceChildren();
    actions.replaceChildren();
    photos.inert = false;
    photos.scrollTop = 0;
    photos.classList.remove("album-view");
  }
  function showPhoto(blob, title, name, card) {
    reset();
    photos.classList.add("album-view");
    const img = new Image();
    img.alt = title;
    img.src = imageFile(blob);
    photos.append(img);
    note.textContent = title;
    const back = button("Album", grid),
      save = document.createElement("a");
    save.href = img.src;
    save.download = name;
    save.textContent = "Save JPEG";
    actions.append(back);
    if (card) {
      const del = button("Remove", () => {
        note.textContent = "Remove this postcard from this browser?";
        actions.replaceChildren(
          button("Cancel", () => showPhoto(blob, title, name, card)),
          button("Remove postcard", async (e) => {
            const token = revision;
            actions.firstChild.focus();
            e.currentTarget.disabled = true;
            try {
              await removeCard(card.id);
              removed.add(card.id);
              picks.delete(card);
              cards = cards.filter((c) => c !== card);
              if (revision === token) grid();
            } catch {
              if (revision === token)
                note.textContent = "Could not remove this card.";
            }
          }),
        );
        actions.firstChild.focus();
      });
      actions.append(del);
    }
    actions.append(save);
    back.focus({ preventScroll: true });
  }
  function grid() {
    reset();
    const token = revision;
    if (!cards.length) {
      note.textContent = "0 / " + capacity + " · Stored only in this browser";
      photos.innerHTML = `<div class="empty-album"><b>Nothing to declare.</b><p>Board a vehicle and use the camera or press P. Choose <strong>Keep in album</strong> to file your first postcard.</p></div>`;
      actions.append(button("Back", () => panel.close()));
      return;
    }
    const print = button("Make travel print", async () => {
      $("button").focus({ preventScroll: true });
      photos.inert = true;
      print.disabled = true;
      note.textContent = "Arranging the prints…";
      try {
        const selected = [...picks];
        const { sheet } = await import("./postcard-sheet.js");
        const blob = await sheet(selected, () => revision === token);
        if (token === revision)
          showPhoto(
            blob,
            "Ikkunapaikka · Window seat",
            "helsinki-ikkunapaikka.jpg",
          );
      } catch {
        if (token === revision) {
          note.textContent = "Print unavailable. Try fewer cards.";
          photos.inert = false;
          print.disabled = false;
        }
      }
    });
    const count = document.createElement("strong");
    actions.append(count, print);
    function update() {
      count.textContent = picks.size + " / 4";
      print.disabled = !picks.size;
      note.textContent =
        cards.length +
        " / " +
        capacity +
        " saved here · Pick up to four in print order.";
      [...photos.children].forEach((el, i) => {
        const select = el.lastChild,
          at = [...picks].indexOf(cards[i]);
        select.textContent = at === -1 ? "+" : String(at + 1);
        select.setAttribute("aria-pressed", String(at !== -1));
        select.disabled = at === -1 && picks.size === 4;
      });
    }
    for (const card of cards) {
      const el = document.createElement("div");
      const open = button("", async () => {
        try {
          const original = await readPhoto(card.id);
          if (!original) throw Error("Missing card");
          if (token === revision)
            showPhoto(
              original,
              label(card),
              "helsinki-" +
                card.mode +
                "-" +
                card.line +
                "-" +
                Math.floor(card.time) +
                ".jpg",
              card,
            );
        } catch {
          if (token === revision)
            note.textContent = "Could not open this postcard.";
        }
      });
      const img = new Image(),
        caption = document.createElement("span");
      img.alt = "";
      img.src = imageFile(card.thumb);
      caption.textContent = label(card);
      open.append(img, caption);
      const pick = button("+", () => {
        if (!picks.delete(card) && picks.size < 4) picks.add(card);
        update();
      });
      pick.setAttribute("aria-label", "Select " + label(card));
      el.append(open, pick);
      photos.append(el);
    }
    update();
  }
  $("button").onclick = () => panel.close();
  panel.onkeydown = (e) => e.stopPropagation();
  panel.onclick = (e) => {
    if (e.target === panel) panel.close();
  };
  document.body.append(panel);
  panel.showModal();
  used("album");
  listCards()
    .then((rows) => {
      if (panel.open) {
        cards = rows;
        grid();
      }
    })
    .catch(() => {
      note.textContent =
        "Album storage is unavailable in this browser. You can still download individual postcards.";
    });
  return new Promise(
    (resolve) =>
      (panel.onclose = () => {
        release();
        panel.remove();
        resolve(removed);
      }),
  );
}
