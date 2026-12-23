import { signType, textType } from "./presentation/transit-modes.js";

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
      const image = sprite("district/" + name, 220, 32, (c) => {
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = "700 13px " + textType;
        c.letterSpacing = "3px";
        // A soft shade darkens pale roofs around the name, then a firm
        // edge keeps every letter apart from them. It needs no box.
        c.lineJoin = "round";
        c.shadowColor = c.strokeStyle = "#0b1c2d";
        c.shadowBlur = 16;
        c.lineWidth = 6;
        c.globalAlpha = 0.55;
        c.strokeText(name, 1.5, 0);
        c.shadowBlur = 0;
        c.lineWidth = 3.5;
        c.globalAlpha = 0.9;
        c.strokeText(name, 1.5, 0);
        c.globalAlpha = 1;
        c.fillStyle = "white";
        c.fillText(name, 1.5, 0);
      });
      ctx.drawImage(image, x - 110, y - 16, 220, 32);
    },
    city(ctx, x, y, name) {
      const image = sprite("city/" + name, 150, 26, (c) => {
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = "700 13px " + textType;
        c.letterSpacing = "2.4px";
        c.lineWidth = 3.5;
        c.lineJoin = "round";
        c.strokeStyle = "#ffffffed";
        c.fillStyle = "#1c2b38";
        c.strokeText(name, 1, 0);
        c.fillText(name, 1, 0);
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
      const image = sprite(color, 28, 28, (c) => {
        c.fillStyle = c.shadowColor = color;
        c.shadowBlur = 9;
        c.beginPath();
        c.arc(0, 0, 3.6, 0, 7);
        c.fill();
        c.shadowBlur = 0;
        c.fillStyle = "white";
        c.beginPath();
        c.arc(0, 0, 1.7, 0, 7);
        c.fill();
      });
      ctx.drawImage(image, x - 14, y - 14, 28, 28);
    },
    // A solid line plate, as on the vehicle. The one that matters is paper
    // white with the line's own colour, so it stands out by day and night.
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
        const half = selected ? 15 : 11.5;
        const wide = selected ? radius + 3 : radius - 2;
        c.shadowColor = "#020814b0";
        c.shadowBlur = regional ? 4 : 10;
        c.shadowOffsetY = 3;
        c.beginPath();
        c.roundRect(-wide, -half, wide * 2, half * 2, selected ? 7 : 5.5);
        // "go" is the ride on offer, in the amber of its boarding pass.
        const go = selected === "go";
        c.fillStyle = selected && !go ? "#fdfefe" : color;
        c.fill();
        c.shadowBlur = c.shadowOffsetY = 0;
        c.strokeStyle = go ? "#0c121b" : selected ? color : "#ffffff40";
        c.lineWidth = go ? 1.4 : selected ? 2.4 : 1;
        c.stroke();
        c.fillStyle = go ? "#0c121b" : selected ? color : "white";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = `bold ${selected ? 19 : 15}px ` + signType;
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

// Half the painted width of a district or city name.
export const nameWidth = (name) => name.length * 6.4 + 6;

// A plate hangs 37 px over its vehicle, so its stem can cross a name that
// the plate itself clears. "spread" thins out the far regional map.
export function markerOverlap(places, pins, x, y, r, spread = 1) {
  for (const p of places)
    if (Math.abs(p.x - x) < r + p.w && y < p.y + 24 && y > p.y - 45) return true;
  const dx = r + 30 * spread,
    dy = 58 * spread;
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
