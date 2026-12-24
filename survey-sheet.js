import { faceNormals } from "./survey-normals.js";
import { indexSurvey } from "./survey-index.js";
import { surveyBounds } from "./survey-view.js";
import { unpackSurvey } from "./survey-codec.js";
import { footSurvey } from "./survey-feet.js";
import { repairOpenings } from "./survey-openings.js";
import styles from "./survey-styles.json" with { type: "json" };
import { fitWalls } from "./wall-height.js";
export function prepareMesh(v, packed = false) {
  const normals = faceNormals(v, packed);
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];
  for (let j = 0; j < v.length; j += 5) {
    for (let d = 0; d < 3; d++) {
      min[d] = Math.min(min[d], v[j + d]);
      max[d] = Math.max(max[d], v[j + d]);
    }
  }
  const center = min.map((a, i) => (a + max[i]) * 0.5);
  let r2 = 0;
  for (let j = 0; j < v.length; j += 5) {
    const x = v[j] - center[0],
      y = v[j + 1] - center[1],
      z = v[j + 2] - center[2];
    r2 = Math.max(r2, x * x + y * y + z * z);
  }
  return { normals, min, max, center, radius: Math.sqrt(r2) };
}

export function repairSheet(vertices, key, record, path) {
  fitWalls(vertices, record, styles[path]);
  // The colours of the walls count them as they came.
  footSurvey(vertices, path);
  repairOpenings(vertices, key, "tile");
  return prepareMesh(vertices, true);
}

export function readSheet(buffer, key, path) {
  const vertices = new Float32Array(unpackSurvey(buffer));
  if (!vertices.length || vertices.length % 15 !== 0)
    throw Error("Invalid municipal mesh");
  const { normals, ...bounds } = repairSheet(vertices, key, undefined, path);
  const boxes = surveyBounds(vertices);
  return { boxes, ...bounds, ...indexSurvey(vertices, normals) };
}
