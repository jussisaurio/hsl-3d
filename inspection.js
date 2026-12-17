import "./inspection.css";
import { inspectionRound } from "./inspection-round.js";
import { loadStops } from "./stop-register.js";
import names from "./swedish-names.js";

export async function shift() {
  return inspectionRound(await loadStops(), names);
}

export function inspect(
  cards,
  { page, button, esc, book, save, visit, machine, again },
) {
  const hits = [];
  const title = "Stamp Duty";
  function punches() {
    return (
      '<div class="punches" aria-hidden="true">' +
      cards
        .map(
          (_, i) =>
            '<i class="' +
            (i >= hits.length ? "" : hits[i] ? "hit" : "miss") +
            '">' +
            (i >= hits.length ? i + 1 : hits[i] ? "✓" : "×") +
            "</i>",
        )
        .join("") +
      "</div>"
    );
  }
  function finish() {
    const score = hits.filter(Boolean).length;
    if (score > book.inspection) {
      book.inspection = score;
      save();
    }
    const perfect = score === cards.length;
    const rank = perfect
      ? "Chief Inspector"
      : score >= 5
        ? "Senior Sign Reader"
        : score >= 3
          ? "Deputy of Umlauts"
          : "Assistant to the gull";
    const message = perfect
      ? "A seagull in uniform will now appear on newly printed souvenirs. It has no enforcement powers."
      : score >= 5
        ? "Your promotion is pending a second opinion from a tram."
        : "The signs have been returned to the correct streets.";
    page(
      title,
      '<div class="trip-kicker">Shift complete · Best ' +
        book.inspection +
        " / 7</div>" +
        punches() +
        "<h3>" +
        rank +
        " · " +
        score +
        ' / 7</h3><div class="quip">' +
        message +
        "</div>" +
        button("again", "Another shift", "primary") +
        (perfect ? button("print", "Print a souvenir", "secondary") : ""),
      { again, print: machine },
      "inspection",
    );
  }
  function show(i) {
    if (i === cards.length) return finish();
    const { actual, printed, match } = cards[i];
    const sign =
      '<div class="sign-form"><div><b>HKI</b> SIGN OFFICE <span>№ 0' +
      (i + 1) +
      '</span></div><p lang="fi"><small>FI</small>' +
      esc(actual.stop.name) +
      '</p><p lang="sv"><small>SV</small>' +
      esc(printed.sv) +
      "</p></div>";
    const status = () =>
      '<div class="trip-kicker">Sign ' +
      (i + 1) +
      " / 7 · " +
      hits.filter(Boolean).length +
      " correct</div>" +
      punches();
    function stamp(choice) {
      const correct = choice === match;
      hits.push(correct);
      const pair = ({ stop, sv }) =>
        '<div class="sign-pair"><b lang="fi">' +
        esc(stop.name) +
        '</b> · <span lang="sv">' +
        esc(sv) +
        "</span></div>";
      const next = button(
        "next",
        i === 6 ? "End shift" : "Next sign →",
        "primary",
      );
      function locate(place, other) {
        const { stop } = place;
        page(
          title,
          '<div class="trip-kicker">' +
            (stop.mode === "bus" ? "Bus" : "Tram") +
            " · " +
            esc(stop.code) +
            " · " +
            esc(stop.lines) +
            "</div>" +
            pair(place) +
            '<div class="trip-actions">' +
            (match ? "" : button("switch", "Other stop", "secondary")) +
            next +
            "</div>",
          { switch: () => locate(other, place), next: () => show(i + 1) },
          "inspection",
        );
        visit(stop);
      }
      page(
        title,
        status() +
          '<div role="status"><div class="ink-verdict ' +
          (correct ? "pass" : "fail") +
          '">' +
          (correct ? "Correct" : "Overruled") +
          '</div><div class="quip">' +
          (match ? "One stop, two names." : "Two different stops.") +
          "</div>" +
          pair(actual) +
          (match ? "" : pair(printed)) +
          '</div><div class="trip-actions">' +
          button("visit", match ? "View stop" : "Compare stops", "secondary") +
          next +
          "</div>",
        {
          visit: () => locate(actual, printed),
          next: () => show(i + 1),
        },
        "inspection",
      );
    }
    page(
      title,
      status() +
        sign +
        '<div class="quip">Do both names belong to the same stop?</div><div class="trip-actions">' +
        button("accept", "✓ Same stop", "approve") +
        button("reject", "× Mismatch", "reject") +
        "</div><small>7 / 7 earns a uniformed gull for your tickets.</small>",
      { accept: () => stamp(true), reject: () => stamp(false) },
      "inspection",
    );
  }
  show(0);
}
