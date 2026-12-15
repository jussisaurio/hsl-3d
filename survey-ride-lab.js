import * as T from "three";
import { surveyEnvelope } from "./survey-envelope.js";
import { clipSurvey, setMargin, surveyClusterIndices } from "./survey-view.js";

export async function profile() {
  const frames = [],
    sheets = new Map();
  let frame;
  window.captureSurvey = (mesh, camera, boxes, bounds) => {
    if (!frame) return;
    let sheet = sheets.get(mesh);
    if (!sheet) {
      const copy = new T.Mesh();
      copy.geometry.setIndex(mesh.geometry.index);
      copy.matrixWorld.copy(mesh.matrixWorld);
      clipSurvey(copy, boxes, undefined, true);
      sheet = { copy, boxes, bounds: [...bounds.min, ...bounds.max] };
      sheets.set(mesh, sheet);
    }
    if (!sheet.copy.matrixWorld.equals(mesh.matrixWorld))
      throw Error("Moving sheet");
    const hidden = mesh.geometry.userData.hidden ?? [];
    if (
      !sheet.hidden ||
      sheet.hidden.length !== hidden.length ||
      hidden.some((r, i) => sheet.hidden[i] !== r)
    )
      sheet.hidden = hidden.slice();
    if (!frame.camera)
      frame.camera = {
        projectionMatrix: camera.projectionMatrix.clone(),
        matrixWorldInverse: camera.matrixWorldInverse.clone(),
      };
    if (
      !frame.camera.projectionMatrix.equals(camera.projectionMatrix) ||
      !frame.camera.matrixWorldInverse.equals(camera.matrixWorldInverse)
    )
      throw Error("Multiple primary cameras");
    frame.draws.push({
      sheet,
      hidden: sheet.hidden,
      count: mesh.geometry.drawRange.count,
    });
  };
  for (let i = 0; i < 180; i++) {
    frame = { draws: [] };
    await new Promise(requestAnimationFrame);
    if (frame.camera) frames.push(frame);
  }
  delete window.captureSurvey;
  if (frames.length < 150 || !sheets.size)
    throw Error("Insufficient ride frames " + frames.length);
  const view = new T.Frustum(),
    clip = new T.Matrix4();
  // Check every potentially visible triangle against the submitted runs
  // outside timing. Hidden spans can split even a single cluster.
  const box = new T.Box3();
  function verifyRuns(sheet, hidden, count) {
    const { runs, boxes } = sheet;
    let r = 0,
      previous = 0;
    for (let i = 0; i < runs.length; i += 2) {
      const start = runs[i],
        end = runs[i + 1];
      if (
        start < previous ||
        start % 3 ||
        end % 3 ||
        end <= start ||
        end > count ||
        hidden.some(([, s, n]) => s < end && s + n > start)
      )
        throw Error("Invalid draw interval");
      previous = end;
    }
    let cut = 0;
    for (let i = 0; i < boxes.length; i += 6) {
      box.min.fromArray(boxes, i);
      box.max.fromArray(boxes, i + 3);
      if (!view.intersectsBox(box)) continue;
      let start = (i / 6) * surveyClusterIndices;
      const end = Math.min(start + surveyClusterIndices, count);
      while (start < end) {
        while (cut < hidden.length && hidden[cut][1] + hidden[cut][2] <= start)
          cut++;
        if (cut < hidden.length && hidden[cut][1] <= start) {
          start = hidden[cut][1] + hidden[cut][2];
          continue;
        }
        while (r < runs.length && runs[r + 1] <= start) r += 2;
        if (r >= runs.length || runs[r] > start)
          throw Error("Visible triangles missing");
        start = runs[r + 1];
      }
    }
  }
  let submitted = 0,
    record,
    bytes;
  const multi = {
    multiDrawElementsWEBGL(mode, counts, offset, type, starts, first, n) {
      for (let j = 0; j < n; j++) {
        submitted += counts[offset + j];
        if (record) {
          const start = starts[first + j] / bytes;
          record.push(start, start + counts[offset + j]);
        }
      }
    },
  };
  const renderer = {
    extensions: { has: () => true, get: () => multi },
    getContext: () => ({}),
    info: { update() {} },
  };
  function replay(margin, verify = false) {
    setMargin(margin);
    for (const sheet of sheets.values()) sheet.last = null;
    let total = 0,
      hits = 0,
      calls = 0;
    const start = performance.now();
    for (const { camera, draws } of frames) {
      if (margin || verify)
        clip.multiplyMatrices(
          camera.projectionMatrix,
          camera.matrixWorldInverse,
        );
      let world;
      for (const { sheet, hidden, count } of draws) {
        const { copy, cache, bounds } = sheet,
          g = copy.geometry;
        calls++;
        if (margin || verify) {
          if (!world || !world.equals(copy.matrixWorld)) {
            world = copy.matrixWorld;
            view.setFromProjectionMatrix(
              temporary.multiplyMatrices(clip, world),
            );
          }
          if (
            margin &&
            sheet.last === hidden &&
            sheet.count === count &&
            cache.covers(view, bounds)
          ) {
            if (verify)
              verifyRuns(sheet, hidden, Math.min(count, g.index.count));
            hits++;
            total += sheet.submitted;
            continue;
          }
          cache.reset(view);
          sheet.last = hidden;
          sheet.count = count;
        }
        g.userData.hidden = hidden;
        g.setDrawRange(0, count);
        copy.onBeforeRender(renderer, null, camera);
        submitted = g.drawRange.count;
        if (verify) {
          record = sheet.runs = [];
          bytes = g.index.array.BYTES_PER_ELEMENT;
          if (submitted)
            record.push(g.drawRange.start, g.drawRange.start + submitted);
        }
        copy.onAfterRender(renderer, null, camera);
        if (verify) {
          record = null;
          verifyRuns(sheet, hidden, Math.min(count, g.index.count));
        }
        sheet.submitted = submitted;
        total += submitted;
      }
    }
    const us = ((performance.now() - start) * 1000) / frames.length;
    setMargin(0);
    return {
      us,
      hits,
      calls,
      triangles: Math.round(total / 3 / frames.length),
    };
  }
  const temporary = new T.Matrix4();
  const margins = [0, 1, 3, 6],
    samples = margins.map(() => []);
  const rows = [];
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < margins.length; j++) {
      const k = (i + j) % margins.length;
      for (const sheet of sheets.values())
        sheet.cache = surveyEnvelope(margins[k]);
      const row = replay(margins[k]);
      if (i >= 6) samples[k].push(row.us);
      rows[k] = row;
    }
  }
  for (const margin of margins) {
    for (const sheet of sheets.values()) sheet.cache = surveyEnvelope(margin);
    replay(margin, true);
  }
  return {
    path: frames.map(({ camera }) => [
      camera.projectionMatrix.toArray(),
      camera.matrixWorldInverse.toArray(),
    ]),
    frames: frames.length,
    sheets: sheets.size,
    rows: rows.map((row, k) => ({
      ...row,
      margin: margins[k],
      us: +samples[k].sort((a, b) => a - b)[9].toFixed(2),
    })),
  };
}
