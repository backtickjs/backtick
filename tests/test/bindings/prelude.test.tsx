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

const Counter = cs`(props: { children: JSX.Element }) => {
  const [count, setCount] = createSignal(0);
  return (
    <Button variant="primary" onClick={() => setCount(count() + 1)}>
      {props.children} {count()}
    </Button>
  );
}`;

it("prelude", async (t) => {
  await snapshotCase(t, "prelude", cs`<$Counter>Pressed</$Counter>`);
});

describe("a file's prelude", () => {
  it("gives its scripts the app's packages", async () => {
    render(await evaluate(() => cs`<$Counter>{$Acme}</$Counter>`));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    await userEvent.click(button);
    assert.equal(button.textContent, "Saved 1");
  });

  it("gives way to a script's own names, in a nested one too", async () => {
    const value = await evaluate(
      cs`((createSignal: string) => ${cs`createSignal + typeof Acme.Button`})(
        "own ",
      )`,
    );
    assert.equal(value, "own function");
  });

  it("is its own file's, in a bundle of several", async () => {
    const modules = { "acme-ui": "1.0.0", "solid-js": "1.9.14" };
    const input = cs`[typeof Button, $reactVersion]`;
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
    await build({ input: cs`1`, modules: {} });
    await assert.rejects(
      build({ input: cs`Acme`, modules: {} }),
      /^UnsupportedModuleError: The bundle requires "solid-js"/,
    );
  });
});
