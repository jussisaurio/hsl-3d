// Follow only the same rendered model. A replacement track or a discontinuity
// after sleep must not take the viewer abruptly across the harbour.
export function shipCamera(track, tracks, release, doc = document) {
  const button = doc.createElement("button");
  button.className = "glass ship-camera";
  button.title = "Stop following ship";
  const name = doc.createElement("strong");
  name.textContent = track.meta.name || "Vessel " + track.fix.mmsi;
  const reading = doc.createElement("small");
  const exit = doc.createElement("span");
  exit.textContent = "Stop following";
  button.append(name, reading, exit);
  button.onclick = release;
  doc.querySelector("#viewport").append(button);
  let next = 0,
    x = track.x,
    z = track.z;
  const view = {
    track,
    minRange: Math.max(24, track.length * 0.62),
    update(now) {
      if (
        !track.visible ||
        tracks.get(track.fix.mmsi) !== track ||
        !(Math.hypot(track.x - x, track.z - z) < 80)
      )
        return false;
      x = track.x;
      z = track.z;
      if (now >= next) {
        const { speed, time } = track.fix;
        const age = Math.max(0, Math.floor(Date.now() / 1000 - time));
        const text =
          "AIS · " +
          (Number.isFinite(speed)
            ? ((speed * 3600) / 1852).toFixed(1) + " kn · "
            : "") +
          age +
          " s ago";
        if (reading.textContent !== text) reading.textContent = text;
        next = now + 1000;
      }
      return true;
    },
    dispose() {
      button.onclick = null;
      button.remove();
    },
  };
  view.update(0);
  return view;
}

export function shipViewpoint(track) {
  const fit = Math.max(1, innerHeight / innerWidth);
  return [
    track.x,
    track.z,
    Math.max(70, track.length * 1.6) * fit,
    Math.PI * 0.5 - (track.angle * Math.PI) / 180,
    0.38,
    Math.min(16, track.length * 0.07),
  ];
}

// Both a hull tap and Harbour Watch request the same initial camera cut.
// The DOM and live track registry stay with the lazy harbour feature.
export function shipFollow(track, tracks) {
  const [x, z, distance, yaw, elevation, height] = shipViewpoint(track);
  return {
    x, z, distance, yaw, elevation, height,
    mount: release => shipCamera(track, tracks, release),
  };
}
