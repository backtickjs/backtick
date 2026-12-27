import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { type Client, cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

// A component forwarding an optional prop it wasn't given: `undefined` reaches
// the script, where the element takes it as JSX and TypeScript read an absent
// prop.
async function Pill({
  label,
  ref,
}: {
  label: string;
  ref?: Client<(element: HTMLButtonElement) => void>;
}) {
  // A component, drawn where the element stands, as its ref acts on mount.
  return cs.lift(0 || (() => () => <button ref={(cs.splice((ref)))}>{(cs.splice((label)))}</button>)());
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
          ref={cs.lift(0 || (() => (__cs_el) => (cs.splice((Solid))).onMount(() => __cs_el.focus()))())}
        />
      )),
    );
    assert.equal(document.activeElement, screen.getByRole("button"));
  });
});
