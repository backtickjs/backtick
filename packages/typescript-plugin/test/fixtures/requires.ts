import { cs } from "@backtickjs/core";

const TS = cs`require("typescript")`;

export const program = cs`$TS.createProgram`;
