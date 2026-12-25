// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { fieldNotes } from "../field-notes.js";

assert.ok(fieldNotes.length >= 10);
const ids = new Set(), views = new Set();
for (const { id, title, view, question, answer, distractors, fact, source, sourceName } of fieldNotes) {
  assert.match(id, /^[a-z][a-z0-9-]*$/);
  assert(!ids.has(id), id);
  ids.add(id);
  assert(view.length === 5 || view.length === 6, id);
  assert(view.every(Number.isFinite), id);
  const [x, z, distance, , elevation] = view;
  assert(Math.hypot(x, z) < 5500, id);
  assert(distance > 0 && distance < 3900, id);
  assert(elevation > 0 && elevation <= Math.PI / 2, id);
  assert(!views.has(view.join(",")), id);
  views.add(view.join(","));
  assert(title.trim() && sourceName.trim(), id);
  assert(question.endsWith("?") && question.length <= 90, id);
  const answers = [answer, ...distractors];
  assert.ok(distractors.length > 0, id);
  assert.equal(new Set(answers).size, answers.length, id);
  assert(answers.every(a => a.trim() && a.length <= 40), id);
  assert(fact.trim() && fact.length <= 160, id);
  assert.equal(new URL(source).protocol, "https:", id);
}
console.log("Verified", ids.size, "Helsinki field notes and distinct camera shots");
