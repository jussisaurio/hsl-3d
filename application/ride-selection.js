import { rideView } from "./ride-view.js";

// A user command supersedes other foreground work. Losing a sampled
// selection only retires that visit, even if a different ride is loading.
export function createRideSelection({
  session,
  boarding,
  navigation,
  online,
  prepareSelection,
  stopSteering,
  publish,
}) {
  function supersede() {
    boarding.cancel();
    navigation.cancel();
  }

  function change(apply, options) {
    const selection = session.selection;
    const chasing = session.chasing;
    const seated = session.seated;
    apply();
    const selectionChanged = selection !== session.selection;
    publish({
      selectionChanged,
      chasingChanged: chasing !== session.chasing,
      enteredRide:
        session.chasing &&
        (selectionChanged || !chasing || (session.seated && !seated)),
      options,
    });
  }

  function selectVehicle(vehicle, options) {
    const view = options?.view;
    if (view && (!vehicle || !rideView(vehicle.mode, view))) return false;
    supersede();
    prepareSelection(vehicle);
    change(() => {
      // Capture a recorded transfer before leaving the pavement. Publish
      // the selected vehicle and its requested view as a single change.
      session.select(vehicle, online(), options);
      if (view) {
        if (session.steering) stopSteering();
        session.track(view);
      }
    }, options);
    return true;
  }

  function trackCamera(view, options) {
    if (!session.pose || !session.canTrack(view)) return;
    supersede();
    if (session.steering) stopSteering();
    change(() => session.track(view), options);
  }

  function untrack() {
    if (!session.follow) return;
    supersede();
    change(() => session.navigate("pan"));
  }

  function retire(loss) {
    if (!loss || loss.selection !== session.selection) return;
    change(() => session.select(null));
    // Keep an in-progress request's status visible.
    if (boarding.pending || navigation.pending) return;
    if (loss.reason === "crossing") return "End of recorded ride";
    if (loss.reason === "expired")
      return "No new reports from this vehicle. Ride ended.";
    if (loss.tracked && loss.reason === "reassigned")
      return "This vehicle changed service. Ride ended.";
  }

  return { selectVehicle, trackCamera, untrack, retire };
}
