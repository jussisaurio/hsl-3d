// Capture user intent before a button starts a new request. Keyboard actions
// run on bubble so focused controls can consume their own shortcuts first.
export function installMapActivity(
  host,
  {
    wake,
    cancelNavigation,
    cancelBoarding,
    interruptTour,
    closeTrips,
    resetCameraInput,
  },
) {
  const lifetime = new AbortController();
  const { signal } = lifetime;
  const capture = { signal, capture: true, passive: true };

  function pointer(event) {
    wake();
    cancelNavigation(event);
    interrupt(event);
  }
  function interrupt(event) {
    if (event.target.closest?.("#flyover,#lighting,#clock,#sky-dial")) return;
    cancelBoarding();
    interruptTour();
  }
  function activate(event) {
    wake();
    interrupt(event);
    if (
      event.target.closest?.("#home,#region,#flyover,#search,nav,#status,#help")
    )
      closeTrips();
  }

  for (const name of ["pointerdown", "wheel", "gesturestart"])
    host.addEventListener(name, pointer, capture);
  for (const name of ["keydown", "gesturechange", "resize", "visibilitychange"])
    host.addEventListener(name, wake, capture);
  host.addEventListener(
    "pointermove",
    (event) => {
      if (event.buttons) wake();
    },
    { signal, passive: true },
  );
  host.addEventListener("click", activate, capture);
  host.addEventListener("blur", resetCameraInput, { signal });
  return () => lifetime.abort();
}
