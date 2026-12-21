import { displayedReport } from "../domain/report-window.js";
import { serviceIdentity, sameService } from "../domain/service.js";

// Lazy recorder startup and its live radio subscription belong to the
// exact service that was inspected, including the source and selection.
export function recorderRequest(session) {
  const v = session.observed;
  if (v) return { selection: session.selection, service: serviceIdentity(v) };
}
export function recorderStream(ticket, session, history) {
  const v = session.observed;
  if (
    !ticket ||
    !v ||
    session.selection !== ticket.selection ||
    !sameService(ticket.service, v)
  )
    return;
  return observedStream(session, history);
}

// The sampler may have evicted a live point or advanced to another run
// between a click and a lazy import. Never use an unrelated cursor.
export function observedStream(session, history) {
  const v = session.observed;
  if (!v) return;
  const stream = history(v.id, session.online);
  if (displayedReport(v, stream)) return stream;
}
