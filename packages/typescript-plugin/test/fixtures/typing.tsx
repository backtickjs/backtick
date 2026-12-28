import { prelude } from "@backtickjs/core";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

const user = { name: "Ada" };

export const member = cs`(props: { title: string }) => { return props. }`;
export const spliced = cs`() => { return $user. }`;
export const call = cs`() => createSignal(`;
export const tag = cs`() => <div><Sho</div>`;
export const wrong: string = 1;
