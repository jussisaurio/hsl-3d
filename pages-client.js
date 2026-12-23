import { DefaultLoadingManager } from "three";
import { assetURL } from "./asset-url.js";

DefaultLoadingManager.setURLModifier(assetURL);
if (
  import.meta.env?.BASE_URL &&
  import.meta.env.BASE_URL !== "/" &&
  "serviceWorker" in navigator
) {
  // Delay the one-time transfer until after the first scene has settled.
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    () => {
      setTimeout(
        () =>
          navigator.serviceWorker.controller?.postMessage({
            type: "retain-opening",
          }),
        3500,
      );
    },
    { once: true },
  );
  // Keep the initial service worker handshake out of module evaluation.
  // An existing controller still handles the current navigation.
  setTimeout(
    () =>
      navigator.serviceWorker
        .register(import.meta.env.BASE_URL + "sw.js", {
          updateViaCache: "none",
        })
        .catch((error) => console.warn("Local asset cache unavailable", error)),
    0,
  );
}
