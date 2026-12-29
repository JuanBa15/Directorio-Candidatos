import test from "node:test";
import assert from "node:assert/strict";
import { validateName } from "../index.js";

test("valida nombres compartidos", () => {
  for (const name of ["Ana", "  María López  ", "Jose\u0301", "a".repeat(50)]) {
    assert.equal(validateName(name), null);
  }
  for (const name of [null, 42, "", "   ", "Ana1", "Ana; DROP TABLE users", "a".repeat(51), "\nAna"]) {
    assert.notEqual(validateName(name), null);
  }
});
