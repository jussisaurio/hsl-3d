import { coaches } from "../domain/coach.js";
import * as T from "three";
import { displayMaterial, renderPortrait } from "../optics.js";
import { fleetBodies } from "../domain/fleet.js";
import { train as trainLayout } from "../domain/train.js";

export function vehiclePortrait({ renderer, card, paintShader, geometry }) {
  // Three defines USE_INSTANCING only in the vertex program. A separate
  // fragment define keeps scene shadow and reflection maps out of previews.
  // It shares the uniforms below. A copy of them would warn, as the city has
  // put its own maps into them by now.
  const previewPaint = new paintShader.constructor().copy(Object.create(paintShader, { uniforms: { value: {} } }));
  const panel = new T.Vector3();
  previewPaint.uniforms = { ...paintShader.uniforms, previewPanel: { value: panel } };
  previewPaint.defines = { PREVIEW: 1 };
  const preview = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  // Black disappears where the card screens the picture over its panel.
  preview.background = new T.Color(0);

  const viewport = new T.Vector4();
  let trainSign, captured;
  return function show(v, family, display, light, hidden) {
    const marker = family === "metro";
    if (card.hidden !== marker) card.hidden = marker;
    if (!v || marker) {
      preview.clear();
      if (trainSign) trainSign.material.map = null;
      captured = undefined;
      return;
    }
    if (
      hidden ||
      (captured &&
        captured.mode === v.mode &&
        captured.id === v.id &&
        captured.line === v.line &&
        captured.to === v.to &&
        captured.light === light)
    )
      return;
    const body = geometry(v.mode);
    if (!body) return;
    preview.clear();
    if (family === "rail") {
      if (!trainSign) {
        trainSign = new T.Mesh(
          new T.PlaneGeometry(1.39, 0.269),
          displayMaterial({ map: display }),
        );
        trainSign.position.set(0, 3.535, -trainLayout.length / 2 + 1.44);
        trainSign.rotation.set(0.59, Math.PI, 0);
      }
      trainSign.material.map = display;
      preview.add(trainSign);
    }
    const road = family === "coach";
    const subject = new T.Mesh(body, previewPaint);
    if (road) {
      const layout = coaches[v.mode];
      panel.set(layout.length, layout.cars[0].axle, layout.runningGear.height);
      subject.scale.x = -1;
    }
    preview.add(subject);
    const { length: l, width: w } = fleetBodies[v.mode];
    const target = l <= 34 ? 0 : -l / 2 + 10;
    const centerY = family === "ferry" ? 4 : 1.75;
    camera.position.set(road ? 29 : -29, centerY + 9, target - 22);
    camera.lookAt(0, centerY, target);
    const span = (l <= 34 ? l : 21) * 0.87 + w * 0.76 + 1;
    // One picture pixel per screen pixel, drawn at twice that and reduced.
    // Tiles keep the source inside a phone's small drawing buffer, and the
    // desktop's multisampled target at the size of a single tile.
    const { domElement: source } = renderer,
      ratio = renderer.getPixelRatio();
    const width = T.MathUtils.clamp(card.clientWidth || 0, 340, 400);
    const pw = Math.round(width * Math.min(2, globalThis.devicePixelRatio ?? 2)),
      ph = Math.floor(pw * 0.43);
    const tw = Math.min(720, source.width & ~1, 2 * pw),
      th = Math.min(310, source.height & ~1, 2 * ph);
    camera.left = -span / 2;
    camera.right = span / 2;
    camera.top = span * 0.215;
    camera.bottom = -camera.top;
    // Capture from the same GPU context once per selection, before drawing the city.

    renderer.getViewport(viewport);
    try {
      card.width = pw;
      card.height = ph;
      const picture = card.getContext("2d");
      picture.imageSmoothingQuality = "high";
      renderer.setViewport(0, 0, tw / ratio, th / ratio);
      const context = renderer.getContext(), { skipped } = context;
      for (let y = 0; y < 2 * ph; y += th)
        for (let x = 0; x < 2 * pw; x += tw) {
          camera.setViewOffset(2 * pw, 2 * ph, x, y, tw, th);
          renderPortrait(renderer, preview, camera, tw, th);
          context.flush();
          picture.drawImage(source, 0, source.height - th, tw, th, x / 2, y / 2, tw / 2, th / 2);
        }
      // WebGPU leaves out what it is still building. Then the next frame tries again.
      if (context.skipped === skipped) captured = { id: v.id, mode: v.mode, line: v.line, to: v.to, light };
    } finally {
      renderer.setViewport(viewport);
      preview.clear();
      if (trainSign) trainSign.material.map = null;
    }
  };
}
