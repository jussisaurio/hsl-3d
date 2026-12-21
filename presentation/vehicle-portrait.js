import { coaches } from "../domain/coach.js";
import * as T from "three";
import { displayMaterial, renderPortrait } from "../optics.js";
import { fleetBodies } from "../domain/fleet.js";
import { train as trainLayout } from "../domain/train.js";

export function vehiclePortrait({ renderer, card, paintShader, geometry }) {
  // Three defines USE_INSTANCING only in the vertex program. A separate
  // fragment define keeps scene shadow and reflection maps out of previews.
  const previewPaint = paintShader.clone();
  const panel = new T.Vector3();
  previewPaint.uniforms = { ...paintShader.uniforms, previewPanel: { value: panel } };
  previewPaint.defines = { PREVIEW: 1 };
  const preview = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  preview.background = new T.Color("#0d192b");
  // The unlit clear colour follows the renderer transfer function.
  if (renderer.outputColorSpace === T.LinearSRGBColorSpace)
    preview.background.convertLinearToSRGB();

  const viewport = new T.Vector4();
  let trainSign, captured;
  return function show(v, family, display, light, hidden) {
    const marker = family === "marker";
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
    const subject = new T.Mesh(geometry(v.mode), previewPaint);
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
    const pw = Math.min(660, renderer.domElement.width),
      ph = Math.floor(pw * 0.43),
      ratio = renderer.getPixelRatio();
    camera.left = -span / 2;
    camera.right = span / 2;
    camera.top = span * 0.215;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    // Capture from the same GPU context once per selection, before drawing the city.

    renderer.getViewport(viewport);
    try {
      renderer.setViewport(0, 0, pw / ratio, ph / ratio);
      renderPortrait(renderer, preview, camera, pw, ph);
      card.width = pw;
      card.height = ph;
      card
        .getContext("2d")
        .drawImage(
          renderer.domElement,
          0,
          renderer.domElement.height - ph,
          pw,
          ph,
          0,
          0,
          pw,
          ph,
        );

      captured = { id: v.id, mode: v.mode, line: v.line, to: v.to, light };
    } finally {
      renderer.setViewport(viewport);
      preview.clear();
      if (trainSign) trainSign.material.map = null;
    }
  };
}
