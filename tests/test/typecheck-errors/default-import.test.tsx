import { prelude } from "@backtickjs/core";

// A default import is what the client gets, the package's `default`, not all
// of `module.exports` as in Node.
const cs = prelude`
  import Slider from "acme-ui/slider";
  import type Type from "acme-ui/slider";
  import * as Package from "acme-ui/slider";
`;

// @ts-expect-error: the default is the class itself.
export const nested = cs`new Slider.default(1)`;

// @ts-expect-error: the default is the class itself.
export const twice = cs`Package.default.default`;

// @ts-expect-error: a value takes the class's argument.
export const wrongArgument = cs`new Slider("1")`;

// @ts-expect-error: a slider's value is a number.
export const wrongType = cs`(slider: Slider): string => slider.value`;

// @ts-expect-error: a type has no value.
export const typeAsValue = cs`new Type(1)`;
