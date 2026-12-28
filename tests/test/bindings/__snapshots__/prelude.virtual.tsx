import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
import { reactVersion } from "./reactVersion.tsx";

const cs = prelude`
  import { createSignal, type JSX } from "solid-js";
  import * as Acme from "acme-ui";
  import { Button } from "acme-ui";
`;

// The host's, which a script reads as `$Acme`.
const Acme = "Saved";

const Counter = cs.lift(0 || (() => (__cs_props: { children: __cs_JSX.Element }) => {
  const [__cs_count, __cs_setCount] = __cs_createSignal(0);
  return (
    <__cs_Button variant="primary" onClick={() => __cs_setCount(__cs_count() + 1)}>
      {__cs_props.children} {__cs_count()}
    </__cs_Button>
  );
})());

it("prelude", async (t) => {
  await snapshotCase(t, "prelude", cs.lift(0 || (() => (void (Counter), (($Counter) => <$Counter>Pressed</$Counter>)(cs.splice((Counter)))))()));
});

describe("a file's prelude", () => {
  it("gives its scripts the app's packages", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (void (Counter), (($Counter) => <$Counter>{(cs.splice((Acme)))}</$Counter>)(cs.splice((Counter)))))())));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    await userEvent.click(button);
    assert.equal(button.textContent, "Saved 1");
  });

  it("gives way to a script's own names, in a nested one too", async () => {
    const value = await evaluate(
      cs.lift(0 || (() => ((__cs_createSignal: string) => (cs.splice(cs.lift(0 || (() => __cs_createSignal + typeof __cs_Acme.Button)()))))(
        "own ",
      ))()),
    );
    assert.equal(value, "own function");
  });

  it("is its own file's, in a bundle of several", async () => {
    const modules = { "acme-ui": "1.0.0", "solid-js": "1.9.14" };
    const input = cs.lift(0 || (() => [typeof __cs_Button, (cs.splice((reactVersion)))])());
    const { code } = await build({
      input,
      modules: { ...modules, react: "19.0.0" },
    });
    const module = { exports: undefined as unknown };
    new Function("module", "exports", "require", code)(
      module,
      module.exports,
      (name: string) =>
        name === "react" ? { version: "19.0.0" } : { Button: () => null },
    );
    assert.deepEqual(module.exports, ["function", "19.0.0"]);
    await assert.rejects(
      build({ input, modules }),
      /^UnsupportedModuleError: The bundle requires "react"/,
    );
  });

  it("is needed only where a script reads it", async () => {
    await build({ input: cs.lift(0 || (() => 1)()), modules: {} });
    await assert.rejects(
      build({ input: cs.lift(0 || (() => __cs_Acme)()), modules: {} }),
      /^UnsupportedModuleError: The bundle requires "solid-js"/,
    );
  });
});


  import { createSignal as __cs_createSignal, type JSX as __cs_JSX } from "solid-js";
  import * as __cs_Acme from "acme-ui";
  import { Button as __cs_Button } from "acme-ui";
