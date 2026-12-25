// One of the quick checks: npm run test:contracts
import { createWalkAccess } from "../application/walk-access.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  streetOffer,
  guidedBoarding,
  matchesStreetOffer,
} from "../domain/street-boarding.js";
import { boardingOption } from "../domain/boarding.js";
import { requestBoarding } from "../domain/boarding-request.js";

const row = {
  mode: "bus",
  code: "H2041",
  x: 0,
  z: 0,
  name: "Rautatientori",
  services: ["78"],
};
const wanted = { row, online: true, line: "78", to: "Latokartano" };
const context = { wanted, x: 0, z: 0, online: true };
function stopped(id, to, pole = row) {
  const v = {
    id,
    mode: "bus",
    line: "78",
    to,
    x: 0,
    z: 0,
    speed: 0,
    time: 70,
    angle: 0,
  };
  return boardingOption(v, 70, 0, 0, [pole], () => null);
}

test("a requested service takes priority without changing distance order for other riders", () => {
  const reverse = stopped("a", "Rautatientori");
  const across = stopped("b", "Latokartano", { ...row, code: "H2042" });
  const first = stopped("c", "Latokartano via Viikki");
  const second = stopped("d", "Latokartano");
  const nearby = Object.freeze([reverse, across, first, second]);
  assert.deepEqual(guidedBoarding([reverse, across], context).options, []);
  const result = guidedBoarding(nearby, context);
  assert.equal(result.arrived, true);
  assert.deepEqual(result.options, [
    { ...first, requested: true },
    reverse,
    across,
    second,
  ]);
  assert.equal(first.requested, undefined);
  assert.equal(
    guidedBoarding(nearby, { ...context, wanted: { ...wanted, arrived: true } })
      .arrived,
    false,
  );
});

test("a pole-only walk accepts either direction and waits past unrelated stops", () => {
  const other = stopped("a", "Latokartano", { ...row, code: "H2042" });
  const visit = { destination: row };
  assert.deepEqual(guidedBoarding([other], visit).options, []);
  const options = [stopped("b", "Rautatientori")];
  assert.deepEqual(guidedBoarding(options, visit), { options, arrived: true });
});

test("changing source or leaving the wait radius restores local choices", () => {
  const options = [stopped("a", "Rautatientori")];
  for (const change of [
    { online: false },
    { x: 36, wanted: { ...wanted, arrived: true } },
  ]) {
    assert.deepEqual(guidedBoarding(options, { ...context, ...change }), {
      options,
      cancel: true,
    });
  }
  assert.deepEqual(guidedBoarding(options, { ...context, x: 80 }).options, []);
});

test("a display filter cannot cancel a chosen walk or wait", () => {
  for (const goal of [{ wanted }, { destination: row }]) {
    const result = guidedBoarding([], {
      ...goal,
      online: true,
      filter: "tram",
    });
    assert.deepEqual(result, { options: [] });
  }
});

test("street offers bind to the pole code even if the register reuses the same row", () => {
  const pole = { ...row };
  const offer = streetOffer(stopped("a", "Latokartano", pole), true);
  assert(matchesStreetOffer(offer, stopped("a", "Latokartano"), true));
  pole.code = "H2042";
  assert(!matchesStreetOffer(offer, stopped("a", "Latokartano", pole), true));
  assert(!matchesStreetOffer(offer, stopped("a", "Latokartano"), false));
  assert(!matchesStreetOffer(offer, stopped("a", "Viikki"), true));
  for (const origin of ["walk", "transfer"])
    assert.throws(
      () => requestBoarding(offer.service, true, origin, 0),
      /requires a stop/,
    );
});

test("a route-only boarding station survives translation but distinguishes same-name piers", () => {
  const ferry = { mode: "ferry", x: 0, z: 0, speed: 0, time: 1, angle: 0 };
  const pier = (x, label) =>
    boardingOption(ferry, 1, 0, 0, [], () => ({ stops: [[x, 0, label]] }))
      .station;
  assert.equal(pier(1, "Kauppatori"), pier(1, "Salutorget"));
  assert.notEqual(pier(1, "Pier"), pier(2, "Pier"));
});

test("Walk offers and boarding access come from actors regardless of camera visibility", () => {
  const { v } = stopped("a", "Latokartano");
  const frame = {
    online: true,
    connected: true,
    time: 70,
    actors: [v],
    draw: [],
    vehicles: [v],
  };
  let position = { x: 0, z: 0 };
  let guide = { wanted, filter: "" };
  const walk = createWalkAccess({
    nearby: () => [row],
    route: assert.fail,
    position: () => position,
    guidance: () => guide,
  });
  const result = walk.survey(frame);
  assert(result.arrived && result.options[0].requested);
  const offer = streetOffer(result.options[0], true);
  assert.equal(walk.resolve(offer, frame), v);
  const disconnected = { ...frame, draw: [v], connected: false, actors: [] };
  assert.deepEqual(walk.survey(disconnected).options, []);
  assert.equal(walk.resolve(offer, disconnected), undefined);
  assert.equal(walk.reachable(v, disconnected), undefined);
  assert.equal(walk.resolve(offer, { ...frame, online: false }), undefined);
  // A filter or a panel can hide a prompt without cancelling a valid transfer.
  for (guide of [{ filter: "tram" }, undefined]) {
    assert.equal(walk.resolve(offer, frame), undefined);
    assert.equal(walk.reachable(v, frame).station, offer.station);
  }
  position = { x: 150, z: 0 };
  assert.equal(walk.reachable(v, frame), undefined);
  position = undefined;
  assert.equal(walk.reachable(v, frame), undefined);
});
