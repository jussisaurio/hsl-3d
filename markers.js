// Draw artwork and text at double density. Keep hit testing in CSS pixels
// so fractional panning and different device scales remain sharp.
export function markerArt() {
  const cache = new Map();
  const dots = new Map();
  function sprite(key, width, height, paint, top = height / 2) {
    let image = cache.get(key);
    if (!image) {
      image = document.createElement("canvas");
      image.width = Math.ceil(width * 2);
      image.height = height * 2;
      const ctx = image.getContext("2d");
      ctx.setTransform(2, 0, 0, 2, image.width / 2, top * 2);
      paint(ctx);
      if (cache.size >= 80) cache.delete(cache.keys().next().value);
      cache.set(key, image);
    }
    return image;
  }
  return {
    district(ctx, x, y, name) {
      // The fixed set of district names shares the bounded badge cache.
      // Keep subpixel movement but rasterize each shadow just once.
      const image = sprite("district/" + name, 180, 32, (c) => {
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = "600 11px Arial";
        c.letterSpacing = "2.6px";
        c.fillStyle = "#f1f7ffcc";
        c.shadowColor = "black";
        c.shadowBlur = 7;
        c.fillText(name, 0, 0);
      });
      ctx.drawImage(image, x - 90, y - 16, 180, 32);
    },
    city(ctx, x, y, name) {
      const image = sprite("city/" + name, 150, 26, (c) => {
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = "bold 13px Arial";
        c.letterSpacing = "2px";
        c.lineWidth = 3.5;
        c.lineJoin = "round";
        c.strokeStyle = "#ffffffed";
        c.fillStyle = "#233847";
        c.strokeText(name, 0, 0);
        c.fillText(name, 0, 0);
      });
      ctx.drawImage(image, x - 75, y - 13, 150, 26);
    },
    regional(ctx, x, y, color) {
      // Five immutable sprites, reused hundreds of times per frame. Avoid
      // flushing a mutable source canvas on every drawImage.
      let image = dots.get(color);
      if (!image) {
        const bitmap = typeof OffscreenCanvas !== "undefined" &&
          OffscreenCanvas.prototype.transferToImageBitmap;
        const source = bitmap ? new OffscreenCanvas(20,20) : document.createElement("canvas");
        source.width = source.height = 20;
        const c = source.getContext("2d");
        c.setTransform(2, 0, 0, 2, 10, 10);
        c.fillStyle = color;
        c.strokeStyle = "white";
        c.beginPath();
        c.arc(0, 0, 3.5, 0, 2 * Math.PI);
        c.fill();
        c.stroke();
        image = bitmap ? source.transferToImageBitmap() : source;
        dots.set(color, image);
      }
      ctx.drawImage(image, x - 5, y - 5, 10, 10);
    },
    dot(ctx, x, y, color) {
      const image = sprite(color, 42, 42, (c) => {
        c.fillStyle = c.shadowColor = color;
        c.shadowBlur = 14;
        c.beginPath();
        c.arc(0, 0, 4, 0, 7);
        c.fill();
        c.shadowBlur = 0;
        c.fillStyle = "white";
        c.beginPath();
        c.arc(0, 0, 2, 0, 7);
        c.fill();
      });
      ctx.drawImage(image, x - 21, y - 21, 42, 42);
    },
    badge(ctx, x, y, radius, color, selected, regional, line, mapOnly) {
      const key =
        color + (selected ? "s" : "n") + (regional ? (mapOnly ? "m" : "r") : "l") + line;
      // Regional badges have a fixed tether unless tracked. Cache the
      // stem under its badge, preserving the original drawing order.
      const fixed = regional && !selected;
      const top = fixed ? 25 : 32;
      const image = sprite(key, 2 * radius + 36, 64, (c) => {
        if (fixed) {
          c.fillStyle = color;
          c.fillRect(-.8, 0, 1.6, mapOnly ? 31 : 37);
        }
        c.shadowColor = "#030819";
        c.shadowBlur = regional ? 4 : 12;
        c.shadowOffsetY = 4;
        c.beginPath();
        c.roundRect(-radius, -13, radius * 2, 26, 9);
        c.fillStyle = selected ? color : "#091526";
        c.fill();
        c.shadowBlur = c.shadowOffsetY = 0;
        c.strokeStyle = selected ? "white" : color;
        c.lineWidth = 1.6;
        c.stroke();
        c.fillStyle = selected ? "#071221" : "white";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = "bold 14px Arial";
        c.fillText(line, 0, 1);
      }, top);
      ctx.drawImage(image, x - image.width / 4, y - top, image.width / 2, 64);
    },
  };
}

// Count all five vertical candidates together. Order breaks ties.
const offsets = [0, -18, 18, -34, 34];
const scores = new Uint32Array(offsets.length);
export function placeOffset(place, dots) {
  scores.fill(0);
  for (const dot of dots) {
    if (Math.abs(dot.x - place.x) >= 55) continue;
    const dy = dot.y - place.y;
    if (Math.abs(dy) >= 46) continue;
    for (let i = 0; i < offsets.length; i++)
      if (Math.abs(dy - offsets[i]) < 12) scores[i]++;
  }
  let best = 0;
  for (let i = 1; i < offsets.length; i++)
    if (scores[i] < scores[best]) best = i;
  return offsets[best];
}

export function markerOverlap(places, pins, x, y, r, wide) {
  for (const p of places)
    if (Math.abs(p.x - x) < r + 52 && Math.abs(p.y - y) < 24) return true;
  const dx = r + (wide ? 62 : 16),
    dy = wide ? 85 : 51;
  for (const a of pins)
    if (Math.abs(a.y - y) < dy && Math.abs(a.x - x) < dx + a.w) return true;
  return false;
}

// Visible markers always occupy a prefix of the pool. Reuse its last
// permutation on translations. Index breaks ties in original feed order.
function markerOrder(a, b) {
  return b.priority - a.priority || b.p.y - a.p.y || a.index - b.index;
}
export function orderMarkers(sorted, pool, count) {
  if (count !== sorted.length) {
    sorted.length = count;
    for (let i=0;i<count;i++) sorted[i]=pool[i];
    sorted.sort(markerOrder);
    return;
  }
  // Most frames have at most a few crossings. Bound insertion work when
  // a filter, a camera turn or new fleet data changes many positions.
  let budget = 32;
  for (let i=1;i<count;i++) {
    const current=sorted[i];
    if (markerOrder(sorted[i-1], current)<=0) continue;
    let j=i;
    do {
      sorted[j]=sorted[j-1];
      j--;
      budget--;
    } while (j && markerOrder(sorted[j-1],current)>0);
    sorted[j]=current;
    if (budget<=0) {
      sorted.sort(markerOrder);
      return;
    }
  }
}
