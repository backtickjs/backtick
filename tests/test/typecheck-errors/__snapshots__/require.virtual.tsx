import { cs } from "@backtickjs/core";

// `require` is typed as the package it names, so what's wrong with either is
// reported where it's written.
const React = cs.lift(0 || (() => cs.require<typeof import("react")>("react"))());

// @ts-expect-error: the package isn't installed.
export const missing = cs.lift(0 || (() => cs.require<typeof import("not-installed")>("not-installed"))());

// @ts-expect-error: the package has no such export.
export const noExport = cs.lift(0 || (() => (cs.splice((React))).nope)());

// @ts-expect-error: the package is the client's.
export const onServer = React.useState(0);
