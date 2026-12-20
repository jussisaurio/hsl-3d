import layout from "./central-layout.json" with { type: "json" };
import { platformFaces } from "./domain/platform-layout.js";

export const faces = platformFaces(layout.islands);
export const { railEnds, gantry } = layout;
