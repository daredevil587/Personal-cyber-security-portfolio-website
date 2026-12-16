import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { analyzeEmail } from "../src/checker/engine.js";
import { examples } from "../src/checker/examples.js";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const model = read("../public/model.json");

// python-scores.json was written by the original Python detector.
for (const { email, expected } of read("./python-scores.json")) {
  test(`same score as Python: ${email.subject || "(empty email)"}`, () => {
    const { score, ruleScore, modelScore } = analyzeEmail(email, model);
    assert.deepEqual({ score, ruleScore, modelScore }, expected);
  });
}

test("each example lands where its note says", () => {
  const levels = Object.fromEntries(examples.map((e) => [e.id, analyzeEmail(e, model).level]));
  assert.deepEqual(levels, { paypal: "high", document: "high", google: "low", parcel: "low" });
});
