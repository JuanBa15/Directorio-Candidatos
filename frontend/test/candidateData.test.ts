import test from "node:test";
import assert from "node:assert/strict";
import { parseCandidates } from "../src/services/candidateData.js";

test("valida respuestas de candidatos", () => {
  assert.deepEqual(parseCandidates([{ id: 1, name: "Ana" }]), [{ id: 1, name: "Ana" }]);
  for (const value of [null, {}, [null], [{ id: "1", name: "Ana" }], [{ id: 1, name: "" }]]) {
    assert.throws(() => parseCandidates(value));
  }
});
