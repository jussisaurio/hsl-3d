import { prepareMesh } from "./survey-sheet.js";
import { surveyBounds } from "./survey-view.js";
import { shopPage, openArcade } from "./arcade.js";
import { openWestHall } from "./west-hall.js";
import { clearCanopy } from "./kiosk-footprint.js";
import styles from "./detail-styles.json" with { type: "json" };
import { fitWalls } from "./wall-height.js";

// Keep the high-resolution replacements on the same path as the base
// mesh. The largest district page has over 56,000 unindexed vertices.
export async function preparePage({ source, key, centre }) {
  if (!source.size || source.size % 60) throw Error("Invalid city detail page");
  const vertices = new Float32Array(await source.arrayBuffer());
  fitWalls(vertices, undefined, styles[key]);
  const bookshop = key === shopPage && openArcade(vertices);
  if (centre) clearCanopy(vertices);
  if (key === "17-74616-37937") openWestHall(vertices);
  return {
    vertices,
    boxes: surveyBounds(vertices),
    bookshop,
    ...prepareMesh(vertices),
  };
}
