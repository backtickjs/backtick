import { prelude } from "@backtickjs/core";

const cs = prelude`
  import { type Accessor, createSignal } from "solid-js";
`;

export const count = cs`(n: Accessor<number>) => createSignal(n())`;
export const half = cs`createSig`;
export const other = cs`createMem`;
