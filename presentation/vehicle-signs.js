import * as T from "three";

// RGBA8 instance data. Six bits per glyph leave the high bits of the
// first channel for flags, even on distant vehicles without a full sign.
export const alphabet = " 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const brake = 1 << 6,
  selected = brake << 1;
// The second glyph carries the indicators: right, and left.
const right = 1 << 6, left = right << 1;
if (alphabet.length > brake) throw Error("Line glyph exceeds six bits");
export function routeCode(target, i, line, braking = false, active = false, signal = 0) {
  const value = String(line ?? "").toUpperCase();
  const digit = (k) => Math.max(0, alphabet.indexOf(value[k] || " "));
  target.setXYZW(
    i,
    digit(0) | (braking ? brake : 0) | (active ? selected : 0),
    digit(1) | (signal > 0 ? right : signal < 0 ? left : 0),
    digit(2),
    digit(3),
  );
}

const cell = 64,
  columns = 8,
  rows = Math.ceil(alphabet.length / columns);
export function digitSurface(surface) {
  const width = columns * cell,
    height = rows * cell;
  return surface(width, height, (g) => {
    g.fillStyle = "#000";
    g.fillRect(0, 0, width, height);
    g.font = "bold 54px Arial";
    g.textBaseline = "middle";
    g.textAlign = "center";
    g.fillStyle = "#fff";
    for (let i = 1; i < alphabet.length; i++)
      g.fillText(
        alphabet[i],
        ((i % columns) + 0.5) * cell,
        (Math.floor(i / columns) + 0.5) * cell + 2,
        53,
      );
  });
}

const width = 512,
  height = 96;
export const atlas = { rows: 16, scale: 0.5 };
export function signShader(layout = atlas) {
  const guard = 2 / (height * layout.scale);
  return {
    active: `(service.x>=${selected}.)`,
    braking: `(mod(service.x,${selected}.)>=${brake}.)`,
    // Put out in the vertex shader for the dark half of each blink. The phase
    // differs from line to line.
    blink: `if(service.y>=${right}.&&fract(waveTime*1.45+dot(service.yzw,vec3(.37,.23,.31)))>.5)service.y=mod(service.y,${right}.);`,
    // Which side shines: 1 right, -1 left.
    indicator: `(service.y>=${left}.?-1.:service.y>=${right}.?1.:0.)`,
    second: `mod(service.y,${right}.)`,
    digits: `
    float id=mod(service[clamp(int(floor(grid.x)),0,3)],${brake}.);
    const vec2 cells=vec2(${columns}.,${rows}.);
    vec2 st=(vec2(mod(id,cells.x),cells.y-1.-floor(id/cells.x))+fract(grid))/cells;
    float led=textureGrad(digits,st,dFdx(grid)/cells,dFdy(grid)/cells).r;`,
    nearby: `vec2(uv.x,(${layout.rows - 1}.-row+clamp(uv.y,${guard},${1 - guard}))/${layout.rows}.)`,
  };
}

function paintSign(c, v) {
  c.fillStyle = "#070d13";
  c.fillRect(0, 0, width, height);
  c.fillStyle = v.mode === "bus" ? "#effaff" : "#ffbd48";
  c.font = "bold 76px Arial";
  c.fillText(v.line, 8, 76, v.mode === "train" ? 82 : 145);
  if (v.mode === "train") {
    c.font = "bold 62px Arial";
    c.fillText((v.to || "").toUpperCase(), 94, 70, 410);
  } else {
    c.font = "bold 52px Arial";
    c.fillText(v.to || "", 155, 66, 344);
  }
}

function panel(scale, count) {
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale * count;
  const ctx = canvas.getContext("2d");
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return {
    texture,
    paint(v, row) {
      ctx.setTransform(scale, 0, 0, scale, 0, height * scale * row);
      paintSign(ctx, v);
      texture.needsUpdate = true;
    },
  };
}

function matches(slot, v) {
  return slot.mode === v.mode && slot.line === v.line && slot.to === v.to;
}
function remember(slot, v) {
  slot.mode = v.mode;
  slot.line = v.line;
  slot.to = v.to;
}

// Pin each referenced row until the next draw. When all are pinned,
// additional vehicles keep their route digits.
export function nearbySigns(
  { rows, scale } = atlas,
  sheet = panel(scale, rows),
) {
  const slots = Array.from({ length: rows }, () => ({ last: -1 }));
  let frame = 0;
  return {
    texture: sheet.texture,
    begin() {
      frame++;
    },
    index(v) {
      let oldest = frame,
        candidate = -1;
      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        if (matches(slot, v)) {
          slot.last = frame;
          return i;
        }
        if (slot.last < oldest) {
          oldest = slot.last;
          candidate = i;
        }
      }
      if (candidate < 0) return -1;
      sheet.paint(v, candidate);
      remember(slots[candidate], v);
      slots[candidate].last = frame;
      return candidate;
    },
  };
}

// A single selected display, borrowed by the portrait and the city.
// Snapshot fields because the live feed mutates its records in place.
export function selectedSign(front, rail, create = panel) {
  const previous = {};
  let sheet;
  return function sync(v, family) {
    const target = family === "coach" ? front : family === "rail" || family === "metro" ? rail : null;
    if (!target) {
      if (sheet) {
        front.value = rail.value = null;
        sheet.texture.dispose();
        sheet = undefined;
      }
      return;
    }
    if (!sheet || !matches(previous, v)) {
      if (!sheet) {
        sheet = create(1, 1);
        sheet.texture.anisotropy = 4;
      }
      sheet.paint(v, 0);
      remember(previous, v);
      front.value = rail.value = null;
      target.value = sheet.texture;
    }
    return sheet.texture;
  };
}
