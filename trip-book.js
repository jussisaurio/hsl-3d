import { sameService } from "./domain/service.js";
import { modes } from "./domain/transit-modes.js";
export const ticketLimit = 30;
// One entry per vehicle and departure snapshot. No account or remote storage.
export const key = "hsl3d-side-trips-v1";
// Group records by the maximum available on that course. Legacy saves
// predate configurable rounds and always used seven signs and 3,000 points.
function records(scores, legacyScore, legacyMaximum) {
  const valid = {};
  function accept(max, score) {
    if (
      Number.isSafeInteger(max) &&
      max > 0 &&
      Number.isSafeInteger(score) &&
      score > 0 &&
      score <= max
    )
      valid[max] = Math.max(valid[max] ?? 0, score);
  }
  accept(legacyMaximum, legacyScore);
  for (const [max, score] of Object.entries(scores ?? {}))
    accept(Number(max), score);
  return valid;
}

export function recordScore(records, score, maximum) {
  if (
    !Number.isSafeInteger(maximum) ||
    maximum < 1 ||
    !Number.isSafeInteger(score) ||
    score < 0 ||
    score > maximum
  )
    throw new RangeError("Invalid round result");
  if (score <= (records[maximum] ?? 0)) return false;
  records[maximum] = score;
  return true;
}

export function readBook(storage) {
  let book;
  try {
    book = JSON.parse(storage.getItem(key));
  } catch {}
  const count = (v) => (Number.isSafeInteger(v) && v > 0 ? v : 0);
  const tickets = Array.isArray(book?.tickets)
    ? book.tickets
        .filter(
          (t) =>
            t &&
            modes.includes(t.mode) &&
            typeof t.id === "string" &&
            typeof t.line === "string" &&
            typeof t.to === "string" &&
            Number.isFinite(t.time) &&
            count(t.serial),
        )
        .slice(0, ticketLimit)
    : [];
  return {
    serial: Math.max(count(book?.serial), ...tickets.map((t) => t.serial)),
    tickets,
    stamps: Array.isArray(book?.stamps)
      ? book.stamps.filter((x) => typeof x === "string").slice(0, 100)
      : [],
    wins: count(book?.wins),
    rounds: count(book?.rounds),
    signs: records(book?.signs, book?.inspection, 7),
    guesses: records(book?.guesses, book?.best, 3000),
  };
}
export function souvenir(v, online, time) {
  const { id, mode, line, to, speed, delay } = v;
  return {
    id,
    mode,
    line: String(line),
    to: String(to || "Helsinki"),
    speed,
    delay,
    online,
    time: Math.floor(time),
  };
}

// The ticket machine and stamp sheet offer the same set of fresh reports.
// Explicitly selected snapshots can also be printed after departure.
export function ticketCandidate(
  { vehicles, time },
  mode,
  exclude,
  random = Math.random,
) {
  const available = vehicles.filter(
    (v) =>
      v.mode === mode &&
      (!exclude || !sameService(v, exclude)) &&
      time >= v.time &&
      time - v.time <= 9,
  );
  if (available.length)
    return available[Math.floor(random() * available.length)];
}

// Stage the complete bounded collection, including any eviction and reward.
// A failed synchronous print must leave both the old serial and book intact.
export function fileTicket(book, snapshot, render) {
  const serial = book.serial + 1;
  if (!Number.isSafeInteger(serial))
    throw RangeError("Ticket serial exhausted");
  const ticket = { ...snapshot, serial };
  if (
    Object.entries(book.signs).some(([total, score]) => Number(total) === score)
  )
    ticket.inspector = true;
  const tickets = [ticket, ...book.tickets.slice(0, ticketLimit - 1)];
  render(ticket, tickets);
  book.serial = serial;
  book.tickets = tickets;
  return ticket;
}
