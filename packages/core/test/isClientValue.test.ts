import assert from "node:assert/strict";
import { test } from "node:test";
import {
  create,
  createImport,
  createJsxElement,
  isClientValue,
  runtime,
} from "../dist/index.js";

test("every kind of client value is one", () => {
  const script = create(
    { id: "x", code: "", map: "", params: [], scope: "module" },
    [],
  );
  for (const value of [
    script,
    createImport({ name: "Button", from: "acme-ui", version: "1.0.0" }),
    createJsxElement(() => null, {}),
    runtime,
  ]) {
    assert.equal(isClientValue(value), true);
  }
});

test("data is not", () => {
  for (const value of [null, undefined, "text", 1, [], { label: "row" }]) {
    assert.equal(isClientValue(value), false);
  }
});
