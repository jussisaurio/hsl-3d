import { pagesOrigin, transitPaths, workerOrigin } from "./api-contract.js";

export const endpoint = import.meta.env.DEV
  ? transitPaths.journey
  : (import.meta.env.VITE_JOURNEY_ENDPOINT ??
    (location.origin === pagesOrigin ? workerOrigin + transitPaths.journey : ""));
