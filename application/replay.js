import {
  arrivalSkip,
  introRide,
  replaySecond,
  rideSpan,
} from "../domain/replay.js";

// The frame clock is in milliseconds. Recording timestamps are HFP seconds.
// All streams share one playhead, including during a seek from the pavement.
export function createReplay(streams) {
  let span, origin, pausedAt, voyage;
  let playback = Object.freeze({ streams, crossing: false });

  function start(interval, now, crossing) {
    span = interval;
    voyage = crossing;
    playback = Object.freeze({
      streams,
      from: span.from,
      until: span.until,
      crossing: !!voyage,
    });
    origin = pausedAt ?? now;
  }

  function time(now) {
    return replaySecond(span, ((pausedAt ?? now) - origin) / 1000);
  }

  function extend(interval, now) {
    // Capture the current phase before replacing the looping opening pack.
    const current = time(now);
    start(interval, now);
    origin -= Math.max(0, current - interval.from) * 1000;
  }

  function pause(now) {
    pausedAt ??= now;
  }

  function resume(now) {
    if (pausedAt === undefined) return;
    if (span) origin += now - pausedAt;
    pausedAt = undefined;
  }

  function intro() {
    if (
      !span ||
      voyage ||
      span.start > introRide.departure ||
      span.end < introRide.departure + introRide.minimumSeconds
    )
      return;
    const ride = rideSpan(introRide, streams);
    if (ride && ride.end - ride.start >= introRide.minimumSeconds) return ride;
  }

  function replayIntro(now) {
    if (pausedAt !== undefined) return;
    const ride = intro();
    if (!ride) return;
    origin = now - (ride.from - span.from) * 1000;
    return introRide;
  }

  function watchArrival(cue, now) {
    if (!voyage || cue?.window !== playback || pausedAt !== undefined) return;
    const current = time(now);
    const seconds = cue.due - current;
    // Recheck the advertised call at activation. Never seek into another
    // loop because a button survived a chapter change or a long pause.
    if (
      current < cue.observed ||
      !(seconds > arrivalSkip.minimumWait && seconds <= span.period)
    )
      return false;
    origin -= (seconds - arrivalSkip.lead) * 1000;
    return true;
  }

  return {
    start,
    extend,
    time,
    pause,
    resume,
    replayIntro,
    watchArrival,
    canReplayIntro: () => !!intro(),
    crossingFor: (id) => (voyage?.id === id ? voyage : undefined),
    window: () => playback,
  };
}
