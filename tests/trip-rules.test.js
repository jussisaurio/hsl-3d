import test from "node:test";
import assert from "node:assert/strict";
import { report } from "../domain/dispatch.js";
import {
  choices,
  fieldTrip,
  course,
  puzzle,
  signCount,
  inspectorRank,
} from "../domain/trip-games.js";
import { inspectionRound } from "../inspection-round.js";
import {
  readBook,
  fileTicket,
  ticketCandidate,
  ticketLimit,
  recordScore,
} from "../trip-book.js";
import { stampLayout } from "../presentation/stamp-layout.js";

import { modes, streetMode, transitMode } from "../domain/transit-modes.js";
import { supportsRide, vehicleProfiles } from "../domain/fleet-assets.js";
import { transitModes, colors, labels } from "../presentation/transit-modes.js";
import { tripLink } from "../application/trip-link.js";
import { Ship, TrainFrontTunnel } from "lucide";

test("the schedule metric survives filtering and reordering awards", () => {
  const vehicle = { mode: "tram", time: 5, speed: 2, delay: 0 };
  const cards = report([vehicle], 5).reverse();
  assert.equal(
    cards.find((c) => c.title === "Closest to schedule").metric,
    "delay",
  );
  assert.ok(
    cards
      .filter((c) => c.title !== "Closest to schedule")
      .every((c) => c.metric === "speed"),
  );
  assert.ok(
    report([{ ...vehicle, delay: null }], 5).every((c) => c.metric === "speed"),
  );
});

test("quiz keeps the answer attached to its text when shuffled and honours a short deck", () => {
  const note = {
    id: "new",
    answer: "right",
    distractors: ["one", "two", "three"],
  };
  const known = { id: "seen" };
  const deck = fieldTrip([known, note], ["seen"]);
  assert.deepEqual(deck, [note, known]);
  assert.deepEqual(fieldTrip(deck, [], 1), [note]);
  for (const n of [0, 0.3, 0.6, 0.99]) {
    const answers = choices(note, () => n);
    assert.equal(answers.filter((x) => x.right).length, 1);
    assert.equal(answers.find((x) => x.right).text, note.answer);
  }
  assert.equal(choices(note, () => 0).at(-1).right, true);
});

test("a custom map course honours view count and spacing even with sparse sites", () => {
  const sites = [0, 50, 100, 150, 200].map((x) => ({ view: [x, 0] }));
  assert.equal(
    course(sites, "same", { ...puzzle, views: 4, separationMetres: 20 }).length,
    4,
  );
  assert.equal(course(sites, "same").length, 1);
});

test("a two-sign shift needs only one decoy and one sign from each area", () => {
  const plan = { centre: 1, outer: 1, centreRadius: 100 };
  const names = { A: "X", B: "Y", C: "Z" };
  const stops = Object.keys(names).map((name, i) => ({
    name,
    x: i * 50,
    z: 0,
  }));
  const cards = inspectionRound(stops, names, () => 0, plan);
  assert.equal(cards.length, signCount(plan));
  assert.deepEqual(
    cards.map((c) => c.match),
    [false, true],
  );
  assert.ok(cards[0].actual.stop.x < plan.centreRadius);
  assert.ok(cards[1].actual.stop.x >= plan.centreRadius);
  assert.equal(inspectorRank(2, cards.length), "chief");
  assert.equal(inspectorRank(1, cards.length), "deputy");
  assert.throws(
    () => inspectionRound(stops.slice(1), names, () => 0, plan),
    /Insufficient/,
  );
});

test("new tickets respect the same capacity and inspector reward after reload", () => {
  const book = readBook(null);
  for (let serial = 1; serial <= ticketLimit + 1; serial++) {
    if (serial > ticketLimit) recordScore(book.signs, signCount(), signCount());
    fileTicket(
      book,
      {
        id: "v",
        line: "1",
        mode: "tram",
        time: 0,
        to: "Test",
      },
      () => {},
    );
  }
  const restored = readBook({ getItem: () => JSON.stringify(book) });
  assert.equal(restored.tickets.length, ticketLimit);
  assert.equal(restored.tickets[0].inspector, true);
  assert.ok(!restored.tickets[1].inspector);
  assert.equal(restored.tickets.at(-1).serial, 2);
});

test("stamp hit targets follow the artwork across row breaks and reordered modes", () => {
  for (const modes of [
    ["tram", "bus"],
    ["a", "b", "c", "d", "e", "f", "g"],
  ]) {
    const { slots, width, height } = stampLayout(modes);
    assert.deepEqual(
      slots.filter((s) => s.kind === "service").map((s) => s.mode),
      modes,
    );
    assert.equal(slots.filter((s) => s.kind === "bonus").length, 1);
    for (const { x, y, style } of slots) {
      assert.equal(Math.round((parseFloat(style.left) * width) / 100), x);
      assert.equal(Math.round((parseFloat(style.top) * height) / 100), y);
      assert.ok(y + 450 <= height && x + 500 <= width);
    }
  }
});

test("mode labels, print artwork and filter icons resolve by feed ID", () => {
  assert.deepEqual(Object.keys(vehicleProfiles).sort(), [...modes].sort());
  assert.deepEqual(
    ["BUS", "TRAM", "RAIL", "SUBWAY", "FERRY"].map(transitMode),
    modes,
  );
  assert.equal(transitMode("constructor"), undefined);
  assert.deepEqual(modes.filter(streetMode), ["bus", "tram"]);
  assert.deepEqual(Object.keys(transitModes).sort(), [...modes].sort());
  for (const id of modes.toReversed()) {
    const style = transitModes[id];
    assert.ok(style.icon && style.stamp && style.label && style.regional);
    assert.match(style.pulse, /^#[0-9a-f]{6}$/i);
    assert.equal(!!style.postcard, supportsRide(id));
    assert.equal(colors[id], style.color);
    assert.equal(labels[id], style.label);
  }
  assert.equal(transitModes.ferry.icon, Ship);
  assert.equal(transitModes.metro.icon, TrainFrontTunnel);
});

test("a ride URL can request a single foreground activity", () => {
  const link = (s) => tripLink(new URLSearchParams(s));
  assert.deepEqual(link("crossing=day&sheet=1"), { kind: "sheet" });
  assert.deepEqual(link("challenge=abc123&ships=1&sheet=1"), {
    kind: "challenge",
    seed: "abc123",
  });
  assert.deepEqual(link("challenge=invalid!&ships=1"), { kind: "ships" });
  assert.equal(link("challenge=invalid!&sheet=0"), null);
});

test("older saves keep scores and rewards when a new round length is introduced", () => {
  const load = (data) => readBook({ getItem: () => JSON.stringify(data) });
  const book = load({ inspection: 5, best: 2800 });
  assert.equal(book.signs[7], 5);
  assert.equal(book.signs[5], undefined);
  assert.equal(book.guesses[3000], 2800);
  assert.ok(recordScore(book.guesses, 900, 1000));
  assert.ok(!recordScore(book.guesses, 899, 1000));
  const first = fileTicket(book, {}, () => {});
  assert.ok(!first.inspector);
  assert.ok(recordScore(book.signs, 5, 5));
  const saved = load(book);
  assert.deepEqual(saved.signs, { 5: 5, 7: 5 });
  const next = fileTicket(saved, {}, () => {});
  assert.ok(next.inspector);
  assert.throws(() => recordScore(book.signs, 6, 5), RangeError);
  assert.deepEqual(load({ signs: { 0: 0, 7: 8, wat: 2 } }).signs, {});
});

test("failed prints preserve a full book and retry uses the same serial and reward", () => {
  const snapshot = Object.freeze({
    mode: "bus",
    line: "67",
    id: "a",
    to: "Torpparinmäki",
    time: 70,
  });
  const tickets = Array.from({ length: ticketLimit }, (_, i) => ({
    ...snapshot,
    serial: ticketLimit - i,
    mode: i === ticketLimit - 1 ? "ferry" : "bus",
  }));
  const book = readBook({
    getItem: () => JSON.stringify({ tickets, serial: 1, signs: { 5: 5 } }),
  });
  const before = structuredClone(book);
  assert.throws(
    () =>
      fileTicket(book, snapshot, (ticket, staged) => {
        assert.equal(ticket.serial, ticketLimit + 1);
        assert.equal(ticket.inspector, true);
        assert.equal(staged.length, ticketLimit);
        assert.equal(staged[0], ticket);
        assert(!staged.some((t) => t.mode === "ferry"));
        throw Error("canvas unavailable");
      }),
    /canvas unavailable/,
  );
  assert.deepEqual(book, before);
  const retry = fileTicket(book, snapshot, () => {});
  assert.equal(retry.serial, ticketLimit + 1);
  assert.equal(retry.inspector, true);
  assert.equal(book.tickets[0], retry);
  assert.equal(book.tickets.length, ticketLimit);
});

test("stamp and ticket candidates ignore future, stale, selected and other-mode reports", () => {
  const bus = { id: "fresh", mode: "bus", time: 91 };
  const selected = { ...bus, id: "selected", time: 100 };
  const vehicles = [
    { ...bus, time: 101 },
    { ...bus, time: 90 },
    { ...selected },
    { ...bus, mode: "train" },
    bus,
  ];
  assert.equal(
    ticketCandidate({ vehicles, time: 100 }, "bus", selected, () => 0),
    bus,
  );
  assert.equal(ticketCandidate({ vehicles, time: 100 }, "tram"), undefined);
});
