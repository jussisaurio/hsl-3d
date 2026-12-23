// Alpha distinguishes windscreen, lights and painted composite panels.
export function cabPaint(g) {
  g.scale(0.768, 0.768);
  const band = g.createLinearGradient(0, 0, 0, 1200);
  for (const [at, col] of [
    [0, "#d4d7de"],
    [0.09, "#f6fbff"],
    [0.46, "#edf3fc"],
    [0.54, "#e0e1ec"],
    [0.55, "#894cbe"],
    [0.72, "#753aa7"],
    [0.86, "#5b278c"],
    [0.864, "#363746"],
    [1, "#191f2c"],
  ])
    band.addColorStop(at, col);
  g.fillStyle = band;
  g.fillRect(0, 0, 1000, 1200);
  function path(s, fill, edge, width = 4) {
    const p = new Path2D(s);
    g.fillStyle = fill;
    g.fill(p);
    if (edge) {
      g.lineWidth = width;
      g.strokeStyle = edge;
      g.stroke(p);
    }
    return p;
  }
  function rect(x, y, w, h, r, c) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fillStyle = c;
    g.fill();
  }
  const bezel =
    "M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z";
  path(bezel, "#0b111c", "#384250", 7);
  const glass = path(
    "M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z",
    "#2d4356",
    "#445363",
    5,
  );
  g.save();
  g.clip(glass);
  g.globalCompositeOperation = "copy";
  g.fillStyle = "rgba(39,57,76,0.706)";
  g.fillRect(90, 180, 820, 490);
  g.restore();
  rect(262, 109, 476, 97, 10, "#101a23");
  for (const x of [278, 624]) {
    path("M " + x + " 623 l -40 -224 l 8 -1 l 45 226 Z", "#0a111c");
    rect(x - 49, 307, 12, 199, 5, "#0b1220");
  }
  g.font = "bold 34px Arial";
  g.textAlign = "center";
  g.fillStyle = "#ece7fa";
  g.fillText("HSL  HRT", 500, 755);
  rect(345, 855, 310, 302, 47, "#202433");
  rect(368, 875, 264, 224, 31, "#080f17");
  for (const s of [-1, 1]) {
    g.save();
    g.translate(500, 0);
    g.scale(s, 1);
    path(
      "M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z",
      "#e6ebf0",
    );
    path(
      "M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z",
      "#171923",
      "#474557",
      6,
    );
    for (const [x, y, r] of [
      [295, 839, 32],
      [386, 807, 41],
    ]) {
      for (const [scale, c] of [
        [1, "#808491"],
        [0.84, "#222433"],
        [0.68, "#c6cdd6"],
      ]) {
        g.beginPath();
        g.arc(x, y, r * scale, 0, Math.PI * 2);
        g.fillStyle = c;
        g.fill();
      }
    }
    rect(281, 986, 134, 25, 9, "#101721");
    for (let j = 0; j < 4; j++) rect(250, 1074 + j * 16, 167, 6, 2, "#111823");
    g.restore();
  }
}
