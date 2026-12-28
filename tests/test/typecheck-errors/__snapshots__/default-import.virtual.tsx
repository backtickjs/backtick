import { prelude } from "@backtickjs/core";

// A default import is what the client gets, the package's `default`, not all
// of `module.exports` as in Node.
const cs = prelude`
  import Slider from "acme-ui/slider";
  import type Type from "acme-ui/slider";
  import * as Package from "acme-ui/slider";
`;

// @ts-expect-error: the default is the class itself.
export const nested = cs.lift(0 || (() => new __cs_Slider.default(1))());

// @ts-expect-error: the default is the class itself.
export const twice = cs.lift(0 || (() => __cs_Package.default.default)());

// @ts-expect-error: a value takes the class's argument.
export const wrongArgument = cs.lift(0 || (() => new __cs_Slider("1"))());

// @ts-expect-error: a slider's value is a number.
export const wrongType = cs.lift(0 || (() => (__cs_slider: __cs_Slider): string => __cs_slider.value)());

// @ts-expect-error: a type has no value.
export const typeAsValue = cs.lift(0 || (() => new __cs_Type(1))());


  import __cs_Slider from "acme-ui/slider";
  import type __cs_Type from "acme-ui/slider";
  import * as __cs_Package from "acme-ui/slider";
