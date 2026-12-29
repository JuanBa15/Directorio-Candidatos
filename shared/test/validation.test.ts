import test from "node:test";
import assert from "node:assert/strict";
import { isNameInputAllowed, validateName } from "../index.js";

test("valida nombres compartidos", () => {
  for (const name of ["Ana", "  María López  ", "Jose\u0301", "a".repeat(50)]) {
    assert.equal(validateName(name), null);
  }
  for (const name of [null, 42, "", "   ", "Ana1", "Ana; DROP TABLE users", "a".repeat(51), "\nAna"]) {
    assert.notEqual(validateName(name), null);
  }
});

test("permite editar nombres y rechaza números y símbolos", () => {
  for (const value of ["", " ", "María López"]) assert.equal(isNameInputAllowed(value), true);
  for (const value of ["Ana1", "123", "Ana;"]) assert.equal(isNameInputAllowed(value), false);
});