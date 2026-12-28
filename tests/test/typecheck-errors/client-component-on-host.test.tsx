import { prelude } from "@backtickjs/core";

const cs = prelude`
  import { For } from "solid-js";
`;

// A client component is client code, a tag in a script. On the host,
// TypeScript refuses it as a tag: a package's isn't in scope, as the prelude's
// names are its scripts', and a script isn't callable.
const Badge = cs`(props: { n: number }) => <b>{props.n}</b>`;

// @ts-expect-error: Cannot find name 'For'.
export const forOnHost = <For each={[1, 2]}>{(n: number) => n}</For>;

// @ts-expect-error: JSX element type 'Badge' does not have any construct or call signatures.
export const badgeOnHost = <Badge n={1} />;

// In a script, both are what they are on the client.
export const inScript = cs`<For each={[1, 2]}>{(n) => <$Badge n={n} />}</For>`;
