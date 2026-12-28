import { prelude } from "@backtickjs/core";

// A prelude's names are typed as the packages it imports them from, in the
// file's scripts alone, and what's wrong is reported where it's written.
const cs = prelude`
  import { type JSX, createSignal } from "solid-js";
  import { Button } from "acme-ui";
  // @ts-expect-error: the package has no such export.
  import { nope } from "solid-js";
  // @ts-expect-error: the package isn't installed.
  import missing from "not-installed";
`;

export const wrongArgument = cs.lift(0 || (() => () => {
  const [, __cs_setCount] = __cs_createSignal(0);
  // @ts-expect-error: a number's setter takes no string.
  __cs_setCount("1");
})());

export const wrongProp = cs.lift(0 || (() => (
  // @ts-expect-error: the button has no such variant.
  <__cs_Button variant="large" onClick={() => {}}>
    Save
  </__cs_Button>
))());

// @ts-expect-error: a type has no value.
export const typeAsValue = cs.lift(0 || (() => __cs_JSX)());

// @ts-expect-error: no script's, nor the prelude's.
export const notImported = cs.lift(0 || (() => createEffect(() => {}))());

// @ts-expect-error: the prelude is the client's.
export const onServer = createSignal(0);

export const used = cs.lift(0 || (() => [__cs_nope, __cs_missing])());


  import { type JSX as __cs_JSX, createSignal as __cs_createSignal } from "solid-js";
  import { Button as __cs_Button } from "acme-ui";
  // @ts-expect-error: the package has no such export.
  import { nope as __cs_nope } from "solid-js";
  // @ts-expect-error: the package isn't installed.
  import __cs_missing from "not-installed";
