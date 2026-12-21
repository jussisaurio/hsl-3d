import layout from "./central-layout.json" with { type: "json" };
import { platformFaces, platformAtlas } from "./domain/platform-layout.js";

export const faces = platformFaces(layout.islands);
export const { railEnds, gantry } = layout;
export const signs = platformAtlas(faces.keys());
