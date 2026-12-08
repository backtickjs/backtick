import { cs } from "@backtickjs/core";

const Label = cs`(props: { text: string }) => props.text`;

// a client component, as a tag in a script
export const drawn = cs`<$Label text="Ada" />`;

// `key`, as React's JSX allows on any tag
export const keyed = cs`<$Label key="a" text="Ada" />`;

// @ts-expect-error: React Native has no `<div>`, in a script either
export const intrinsic = cs`<div />`;

// @ts-expect-error: `txt` is no prop of `Label`
export const typo = cs`<$Label txt="Ada" />`;
