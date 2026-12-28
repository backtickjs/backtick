import type { Client } from "./Client.js";
import { create } from "./ClientScript.js";
import type { Spliceable, SplicesAs, Spliced } from "./Spliceable.js";

// A string, so the error shows it: `void` has no members to name.
type NoValue =
  "a script that makes no value: a script is one value, made at load. To run code where it's used, make it a function, cs`() => …`, and call it";

// Virtual code only: a script, typed as the value it makes. `void` is refused.
function lift<
  // Exactly `void`: `never`, `any` and `undefined` pass.
  T extends (<U>() => U extends T ? 1 : 2) extends <U>() => U extends void
    ? 1
    : 2
    ? NoValue
    : unknown,
>(_: T): Client<T> {
  throw new Error("Don't call `cs.lift` directly: write cs`…` instead.");
}

// Virtual code only: a host value as the client gets it. What can't be
// spliced is refused once, where it's written, and is `any` after.
function splice<
  // `unknown`, not `Spliceable`, so a literal widens as a `let` would.
  T extends [T] extends [SplicesAs<T>] ? unknown : Spliceable,
>(_: T): unknown extends Spliced<T> ? any : Spliced<T> {
  throw new Error("Don't call `cs.splice` directly: write cs`…` instead.");
}

// Virtual code only: what the host's `await` gives, for a splice it awaits.
function awaited<T>(_: T): Awaited<T> {
  throw new Error("Don't call `cs.awaited` directly: write cs`…` instead.");
}

// Virtual code only: `require("x")`, typed as the module it names.
function require<Module>(_: string): Module {
  throw new Error("Don't call `cs.require` directly: write cs`…` instead.");
}

/**
 * A client script: code written on the host that runs on the client.
 *
 * One expression or one class. Statements go in a function, cs`() => { … }`:
 * a component, or code that runs where it's called. `$name` and `${expr}`
 * splice host values, read when the `cs` line runs.
 */
export const cs = Object.assign(
  (_strings: TemplateStringsArray, ..._values: unknown[]): Client<unknown> => {
    throw new Error(
      "`cs` was not compiled. Load the server with @backtickjs/node-plugin or @backtickjs/bun-plugin.",
    );
  },
  { awaited, create, lift, require, splice },
);

/**
 * A file's `cs`, with imports that all its scripts read by name.
 *
 *     const cs = prelude`
 *       import { useState } from "react";
 *       import { Text } from "react-native";
 *     `;
 */
export const prelude: (strings: TemplateStringsArray) => typeof cs =
  Object.assign(
    (_strings: TemplateStringsArray): typeof cs => {
      throw new Error(
        "`prelude` was not compiled. Load the server with @backtickjs/node-plugin or @backtickjs/bun-plugin.",
      );
    },
    // Compiled code only: `const cs = prelude.cs`. Not in the type.
    { cs },
  );
