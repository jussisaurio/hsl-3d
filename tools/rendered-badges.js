export function observeBadges(page, line) {
  return page.addInitScript((wanted) => {
    const labels = new WeakMap();
    const canvas = CanvasRenderingContext2D.prototype;
    const { fillText, drawImage, clearRect } = canvas;
    canvas.fillText = function (line, ...args) {
      if (this.canvas.height === 128 && this.font.includes("14px"))
        labels.set(this.canvas, String(line));
      return fillText.call(this, line, ...args);
    };
    canvas.clearRect = function (...args) {
      if (this.canvas.id === "overlay") window.badge = undefined;
      return clearRect.apply(this, args);
    };
    canvas.drawImage = function (image, ...args) {
      if (
        this.canvas.id === "overlay" &&
        labels.has(image) &&
        (wanted == null || labels.get(image) === wanted) &&
        !window.badge
      ) {
        const [left, top, width, height] = args;
        const rect = this.canvas.getBoundingClientRect();
        const x = rect.left + left + width / 2,
          y = rect.top + top + height / 2;
        if (document.elementFromPoint(x, y) === this.canvas)
          window.badge = { x, y, line: labels.get(image) };
      }
      return drawImage.call(this, image, ...args);
    };
  }, line);
}
