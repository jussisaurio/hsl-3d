// One Escape belongs to one foreground action. Native dialogs and focused
// controls have first refusal before the map keyboard calls this function.
export function dismissMap({
  navigation,
  boarding,
  notices,
  search,
  sea,
  sprint,
  trips,
  session,
  interruptTour,
  steer,
  selectVehicle,
}) {
  const pending = navigation.pending || boarding.pending;
  navigation.cancel();
  if (pending) {
    boarding.cancel();
    return;
  }
  if (notices.close(true)) return;
  if (search.visible) return search.hide(true);
  if (sea.dismiss()) return;
  if (sprint) return sprint.close();
  if (trips?.active) return trips.close();
  if (search.finder?.clear()) return;
  // Selection can be an inspection in Walk or Fly. Session releases a
  // mounted camera itself when the selected service is dismissed.
  if (session.selected) return selectVehicle(null);
  interruptTour();
  steer("pan");
  selectVehicle(null);
}
