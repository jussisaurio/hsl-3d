// Reuse the blurred artwork. Keep label text and hit testing in CSS pixels
// so fractional panning and different device scales remain sharp.
export function markerArt() {
  const cache = new Map();
  function sprite(key, width, height, paint) {
    let image = cache.get(key);
    if (!image) {
      image = document.createElement("canvas");
      image.width = Math.ceil(width * 2);
      image.height = height * 2;
      const ctx = image.getContext("2d");
      ctx.setTransform(2, 0, 0, 2, image.width / 2, height);
      paint(ctx);
      if (cache.size >= 128) cache.clear();
      cache.set(key, image);
    }
    return image;
  }
  return {
    dot(ctx, x, y, color) {
      const image = sprite(color, 42, 42, c => {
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
    badge(ctx, x, y, radius, color, selected, regional) {
      const key = color + (selected ? "s" : "n") + (regional ? "r" : "l") + radius;
      const image = sprite(key, 2 * radius + 36, 64, c => {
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
      });
      ctx.drawImage(image, x - image.width / 4, y - 32, image.width / 2, 64);
    }
  };
}
