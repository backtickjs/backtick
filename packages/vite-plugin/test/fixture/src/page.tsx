import { cs } from "@backtickjs/core";

const Counter = cs`<b>{1}</b>`;

export const page = <main>{Counter}</main>;
