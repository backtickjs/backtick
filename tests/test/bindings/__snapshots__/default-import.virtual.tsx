import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { type Client, createRuntime, prelude } from "@backtickjs/core";
import { reactVersions } from "./reactVersions.tsx";

// A CommonJS package's default export is its `default` to a client, where Node
// reads all of `module.exports`: typed as the client gets it, however it's
// imported.
const cs = prelude`
  import Slider from "acme-ui/slider";
  import { default as Named } from "acme-ui/slider";
  import * as Package from "acme-ui/slider";
  import type Type from "acme-ui/slider";
`;

const modules = { "acme-ui/slider": "1.0.0" };

async function run<T>(input: Client<T>) {
  const { code } = await build({ input, modules });
  return createRuntime({
    // as an app's bundler gives it
    moduleMap: {
      "acme-ui/slider": createRequire(import.meta.url)("acme-ui/slider"),
    },
    installedPackages: { "acme-ui": "1.0.0" },
  }).exec(code);
}

describe("a default import in a prelude", () => {
  it("is the package's default export", async () => {
    assert.equal(await run(cs.lift(0 || (() => new __cs_Slider(3).value + __cs_Slider.max)())), 13);
    assert.equal(await run(cs.lift(0 || (() => new __cs_Named(4).value)())), 4);
    assert.equal(await run(cs.lift(0 || (() => new __cs_Package.default(5).value)())), 5);
  });

  it("is a type where it's a class, with its type arguments", async () => {
    const value = await run(cs.lift(0 || (() => ((__cs_slider: __cs_Slider<3>, __cs_same: __cs_Type<3>) => {
      const __cs_three: 3 = __cs_slider.value;
      const __cs_refs: { slider: __cs_Slider | null; props: __cs_Package.SliderProps } = {
        slider: __cs_same,
        props: { value: __cs_three },
      };
      return __cs_refs.props.value + Number(__cs_refs.slider === __cs_same);
    })(new __cs_Slider(3), new __cs_Slider(3)))()));
    assert.equal(value, 4);
  });

  it("can be extended by a class", async () => {
    const value = await run(cs.lift(0 || (() => (() => {
      class __cs_Doubled extends __cs_Slider {
        double = () => this.value * 2;
      }
      return new __cs_Doubled(2).double();
    })())()));
    assert.equal(value, 4);
  });
});

describe("a default import of a package without one", () => {
  it("is the package, however the app's module map has it", async () => {
    const { code } = await build({
      input: reactVersions,
      modules: { react: "19.2.3" },
    });
    const react = createRequire(import.meta.url)("react");
    for (const module of [
      react, // `require("react")`
      { ...react, default: react }, // `import * as React`, as Metro has it
    ]) {
      const runtime = createRuntime({
        moduleMap: { react: module },
        installedPackages: { react: "19.2.3" },
      });
      assert.deepEqual(runtime.exec(code), [react.version, react.version]);
    }
  });
});


  import __cs_Slider from "acme-ui/slider";
  import { default as __cs_Named } from "acme-ui/slider";
  import * as __cs_Package from "acme-ui/slider";
  import type __cs_Type from "acme-ui/slider";
