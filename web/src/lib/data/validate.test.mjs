import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const seed = JSON.parse(
  await readFile(new URL("./seed.json", import.meta.url), "utf8"),
);

test("counts: 125 bills, 63 general questions, 28 councilors", () => {
  assert.equal(seed.bills.length, 125);
  assert.equal(seed.general_questions.length, 63);
  assert.equal(seed.councilors.length, 28);
  const bySession = {};
  for (const b of seed.bills) bySession[b.session_id] = (bySession[b.session_id] ?? 0) + 1;
  assert.deepEqual(bySession, {
    "r8-rinji2": 15,
    "r8-teirei2": 31,
    "r8-rinji3": 7,
    "r8-teirei3": 31,
    "r8-teirei4": 41,
  });
});

test("every record has an official source URL and worded result", () => {
  for (const b of seed.bills) {
    assert.match(b.source_url, /^https:\/\/www\.city\.ishinomaki\.lg\.jp\//);
    assert.ok(b.result && b.result !== "ー" && b.result !== "-");
    assert.ok(b.id && b.title && b.number_label);
  }
  for (const q of seed.general_questions) {
    assert.match(q.source_url, /^https:\/\/www\.city\.ishinomaki\.lg\.jp\//);
    assert.ok(q.topics.length >= 1);
  }
  assert.equal(new Set(seed.bills.map((b) => b.id)).size, seed.bills.length);
});
