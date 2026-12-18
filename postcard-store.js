// Keep the gallery index small. Only read an original when opening a card
// or printing a sheet. Pair both stores in one transaction on every write.
export const capacity = 24;
async function transaction(write, start) {
  const db = await new Promise((resolve, reject) => {
    const req = indexedDB.open("hsl3d-postcards", 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore("cards", {
        keyPath: "id",
        autoIncrement: true,
      });
      req.result.createObjectStore("originals");
    };
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(
        ["cards", "originals"],
        write ? "readwrite" : "readonly",
      );
      tx.onabort = () => reject(tx.error);
      const result = start(
        tx.objectStore("cards"),
        tx.objectStore("originals"),
      );
      tx.oncomplete = () => resolve(result.result);
    });
  } finally {
    db.close();
  }
}

function jpeg(bytes) {
  return new Blob([bytes], { type: "image/jpeg" });
}
export function listCards() {
  return transaction(false, (cards) => cards.getAll()).then((rows) =>
    rows.reverse().map((card) => ({ ...card, thumb: jpeg(card.thumb) })),
  );
}
export function readPhoto(id) {
  return transaction(false, (_, photos) => photos.get(id)).then(
    (bytes) => bytes && jpeg(bytes),
  );
}
export function removeCard(id) {
  return transaction(true, (cards, photos) => {
    photos.delete(id);
    return cards.delete(id);
  });
}
export async function keepPhoto(image, blob, ride) {
  const small = document.createElement("canvas");
  const width = image.naturalWidth,
    height = image.naturalHeight;
  const scale = Math.min(1, 360 / Math.max(width, height));
  small.width = Math.round(width * scale);
  small.height = Math.round(height * scale);
  small.getContext("2d").drawImage(image, 0, 0, small.width, small.height);
  const thumb = await new Promise((r) => small.toBlob(r, "image/jpeg", 0.82));
  small.width = small.height = 0;
  if (!thumb) throw Error("Thumbnail failed");
  // WebKit can reject Blob writes in ephemeral IndexedDB stores.
  const [preview, original] = await Promise.all([
    thumb.arrayBuffer(),
    blob.arrayBuffer(),
  ]);
  const { line, mode, to, time, online } = ride;
  return transaction(true, (cards, photos) => {
    const count = cards.count(),
      result = {};
    count.onsuccess = () => {
      if (count.result >= capacity) return;
      const added = cards.add({
        line,
        mode,
        to,
        time,
        online,
        thumb: preview,
        width,
        height,
      });
      added.onsuccess = () => {
        result.result = added.result;
        photos.add(original, added.result);
      };
    };
    return result;
  });
}
