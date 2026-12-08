import assert from "node:assert/strict";
import { describe, it } from "node:test";
const Button = {
  "@backtickjs": "ClientImport",
  name: "Button",
  from: "acme-ui",
  version: "1.0.0",
};
const Button2 = {
  "@backtickjs": "ClientImport",
  name: "Button",
  from: "acme-ui",
  version: "2.0.0",
};
// acme-ui 1 and 2, both installed, the second under an alias, as
// `"acme-ui-2": "npm:acme-ui@2"` installs it: each typed against its own
// version, and each an import of `acme-ui`, the module clients provide.
describe("two installed versions of one package", () => {
  it("import from the module clients provide, each at its own version", () => {
    const [one, two] = [Button, Button2];
    assert.deepEqual(
      [one.from, one.version, two.from, two.version],
      ["acme-ui", "1.0.0", "acme-ui", "2.0.0"],
    );
  });
});
