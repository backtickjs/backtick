import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build, supports } from "@backtickjs/bundler";
import { type Client, cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

const Acme = cs.lift(0 || (() => cs.require<typeof import("acme-ui")>("acme-ui"))());
const Acme2 = cs.lift(0 || (() => cs.require<typeof import("acme-ui")>("acme-ui") as unknown as typeof import("acme-ui-2"))());

// acme-ui 1 and 2, both installed, the second under an alias, as
// `"acme-ui-2": "npm:acme-ui@2"` installs it. Clients provide either as
// `acme-ui`, so both are required by that name, the second cast to its own
// version's types. The server draws each client the one it has.
function Save() {
  return supports("acme-ui", "^2.0.0")
    ? cs.lift(0 || (() => (
        (void (Acme2), (($Acme2) => <$Acme2.Button tone="primary" onClick={() => {}}>
          Save
        </$Acme2.Button>)(cs.splice((Acme2))))
      ))())
    : cs.lift(0 || (() => (
        (void (Acme), (($Acme) => <$Acme.Button variant="primary" onClick={() => {}}>
          Save
        </$Acme.Button>)(cs.splice((Acme))))
      ))());
}

const solid = {
  "solid-js": "1.9.14",
  "solid-js/store": "1.9.14",
  "solid-js/web": "1.9.14",
};

async function bundleFor(input: Client<unknown>, acme: string) {
  const { code } = await build({
    input,
    modules: { ...solid, "acme-ui": acme },
  });
  return code;
}

describe("two installed versions of one package", () => {
  it("bundle each client the version it provides", async () => {
    const one = await bundleFor(<Save />, "1.0.0");
    assert.match(one, /require\("acme-ui"/);
    assert.match(one, /variant: "primary"/);
    const two = await bundleFor(<Save />, "2.1.0");
    assert.match(two, /require\("acme-ui"/);
    assert.match(two, /tone: "primary"/);
    assert.doesNotMatch(two, /acme-ui-2/);
  });

  it("draw what the client's own version draws", async () => {
    // The tests' client provides acme-ui 1.0.0: see `evaluate.ts`.
    render(await evaluate(() => <Save />));
    assert.equal(screen.getByRole("button").className, "primary");
    assert.ok(screen.getByText("Save"));
  });
});
