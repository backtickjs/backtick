import assert from "node:assert/strict";
import { test } from "node:test";
import { cs, prelude } from "../dist/cs.js";

test("cs`...` throws when used without the compiler", () => {
  assert.throws(() => cs`"Hello World!"`, /was not compiled/);
});

test("cs.lift throws when called directly", () => {
  assert.throws(() => cs.lift("Hello World!"), /Don't call `cs\.lift`/);
});

test("cs.splice throws when called directly", () => {
  assert.throws(() => cs.splice("Hello World!"), /Don't call `cs\.splice`/);
});

test("prelude`...` throws when used without the compiler", () => {
  assert.throws(
    () => prelude`import { useState } from "react";`,
    /`prelude` was not compiled/,
  );
});

test("a compiled prelude's file reads `cs` off it", () => {
  assert.equal((prelude as unknown as { cs: typeof cs }).cs, cs);
});
