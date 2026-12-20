import { modes } from "./domain/observation.js";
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
  return {
    serial: count(book?.serial),
    tickets: Array.isArray(book?.tickets)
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
      : [],
    stamps: Array.isArray(book?.stamps)
      ? book.stamps.filter((x) => typeof x === "string").slice(0, 100)
      : [],
    wins: count(book?.wins),
    rounds: count(book?.rounds),
    signs: records(book?.signs, book?.inspection, 7),
    guesses: records(book?.guesses, book?.best, 3000),
  };
}
export function souvenir(v, online, time, serial) {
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
    serial,
  };
}

export function fileTicket(book, ticket) {
  if (
    Object.entries(book.signs).some(([total, score]) => Number(total) === score)
  )
    ticket.inspector = true;
  book.serial = ticket.serial;
  book.tickets.unshift(ticket);
  book.tickets.length = Math.min(ticketLimit, book.tickets.length);
}
