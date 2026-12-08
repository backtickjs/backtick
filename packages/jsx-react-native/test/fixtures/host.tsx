import { cs } from "@backtickjs/core";

const Label = cs`(props: { text: string }) => props.text`;

// A server component, as on any target.
function Greeting(props: { name: string }) {
  return cs`<$Label text={${props.name}} />`;
}

export const drawn = <Greeting name="Ada" />;

// @ts-expect-error: React Native has no `<div>`; its elements are components
export const intrinsic = <div />;
