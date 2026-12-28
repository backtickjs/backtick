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

export const wrongArgument = cs`() => {
  const [, setCount] = createSignal(0);
  // @ts-expect-error: a number's setter takes no string.
  setCount("1");
}`;

export const wrongProp = cs`(
  // @ts-expect-error: the button has no such variant.
  <Button variant="large" onClick={() => {}}>
    Save
  </Button>
)`;

// @ts-expect-error: a type has no value.
export const typeAsValue = cs`JSX`;

// @ts-expect-error: no script's, nor the prelude's.
export const notImported = cs`createEffect(() => {})`;

// @ts-expect-error: the prelude is the client's.
export const onServer = createSignal(0);

export const used = cs`[nope, missing]`;
