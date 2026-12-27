import { cs } from "@backtickjs/core";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

// A host tag is checked as a call, and each of its errors is reported where the
// JSX that made it is written: a prop's under the prop, a missing one and an
// unknown one under the tag, a child's over the children.
const Card = cs.lift(0 || (() => (__cs_props: { title: string; children?: unknown }) => (
  <section>{__cs_props.title}</section>
))());

// @ts-expect-error: Property 'title' is missing.
export const missing = cs.lift(0 || (() => (($Card) => <$Card />)(cs.splice((Card))))());

// @ts-expect-error: Type 'number' is not assignable to type 'string'.
export const wrong = cs.lift(0 || (() => (($Card) => <$Card title={1} />)(cs.splice((Card))))());

// @ts-expect-error: Object literal may only specify known properties.
export const unknown = cs.lift(0 || (() => (($Card) => <$Card title="x" nope={1} />)(cs.splice((Card))))());

export const wrongChild = cs.lift(0 || (() => (
  // @ts-expect-error: the child reads each item as a string, not a number.
  (void (Solid), (($Solid) => <$Solid.For each={[1]}>{(__cs_n: string) => __cs_n}</$Solid.For>)(cs.splice((Solid))))
))());

// @ts-expect-error: Solid's JSX takes no `key`, so neither does a host tag.
export const keyed = cs.lift(0 || (() => (($Card) => <$Card key="a" title="x" />)(cs.splice((Card))))());
