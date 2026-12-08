import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { type Client, cs } from "@backtickjs/core";
declare const { onMount }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

// A component forwarding an optional prop it wasn't given: `undefined` reaches
// the script, where the element takes it as JSX and TypeScript read an absent
// prop.
async function Pill({
  label,
  buttonRef,
}: {
  label: string;
  buttonRef?: Client<(element: HTMLButtonElement) => void>;
}) {
  // A component, drawn where the element stands, as its ref acts on mount.
  return cs.lift(0 || (() => () => <button ref={(cs.splice((buttonRef)))}>{(cs.splice((label)))}</button>)());
}

describe("an undefined prop", () => {
  it("lets a component forward an optional prop it wasn't given", async () => {
    render(await evaluate(() => <Pill label="plain" />));
    assert.ok(screen.getByRole("button", { name: "plain" }));
  });

  it("still reaches the element when it is given", async () => {
    render(
      await evaluate(() => (
        <Pill
          label="focused"
          buttonRef={cs.lift(0 || (() => (__cs_el) => (cs.splice((onMount)))(() => __cs_el.focus()))())}
        />
      )),
    );
    assert.equal(document.activeElement, screen.getByRole("button"));
  });
});
