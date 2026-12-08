import {
  type ClientScript,
  isClientImport,
  isClientScript,
  isJsxElement,
  type JsxElement,
} from "@backtickjs/core";

const CYCLE_ERROR =
  "Can't splice a value that contains itself. Break the cycle before " +
  "splicing it.";

// The objects a value is inside of, innermost first. Each branch has its own,
// so siblings expanding at once never see each other's.
interface Ancestors {
  readonly value: object;
  readonly parent: Ancestors | null;
}

const contains = (ancestors: Ancestors | null, value: object): boolean => {
  for (let at = ancestors; at !== null; at = at.parent) {
    if (at.value === value) {
      return true;
    }
  }
  return false;
};

// Runs every server component in a value and answers with the value as drawn:
// each element of one replaced by what its component drew, expanded in turn.
// Siblings expand at once, so two components awaiting data wait together.
//
// A component runs once per element, as React's server renderer runs one: one
// element drawn in two places runs once, and two elements run twice. The
// component itself never leaves the host, and only the client code it bottoms
// out in reaches the bundle. A value holding no server component comes back as
// the same object.
//
// A script is one value, so what one splices is expanded once, however many
// places read it. `shared` holds each element's and each script's expansion
// for the call.
export async function expandServerComponents(
  spliceable: unknown,
  ancestors: Ancestors | null = null,
  shared = new Map<JsxElement | ClientScript, Promise<unknown>>(),
): Promise<unknown> {
  if (typeof spliceable !== "object" || spliceable === null) {
    return spliceable;
  }
  if (contains(ancestors, spliceable)) {
    throw new Error(CYCLE_ERROR);
  }
  const inside: Ancestors = { value: spliceable, parent: ancestors };
  const all = (entries: readonly unknown[]) =>
    Promise.all(
      entries.map((entry) => expandServerComponents(entry, inside, shared)),
    );

  // Each element and each script once, its expansion shared.
  const once = (
    key: JsxElement | ClientScript,
    expand: () => Promise<unknown>,
  ): Promise<unknown> => {
    let made = shared.get(key);
    if (made === undefined) {
      made = expand();
      shared.set(key, made);
    }
    return made;
  };

  // A value still coming, as an async component's answer: what it settles to.
  if (spliceable instanceof Promise) {
    return expandServerComponents(await spliceable, ancestors, shared);
  }

  if (isJsxElement(spliceable)) {
    const { type } = spliceable;
    // A tag the client draws is left for rendering to refuse.
    if (typeof type !== "function" || isClientImport(type)) {
      return spliceable;
    }
    return once(spliceable, async () =>
      expandServerComponents(
        await type(spliceable.props as never),
        inside,
        shared,
      ),
    );
  }
  if (isClientScript(spliceable)) {
    return once(spliceable, async () => {
      const args = await all(spliceable.args);
      return args.every((arg, index) => arg === spliceable.args[index])
        ? spliceable
        : { ...spliceable, args };
    });
  }
  if (Array.isArray(spliceable)) {
    const elements = await all(spliceable);
    return elements.every((element, index) => element === spliceable[index])
      ? spliceable
      : elements;
  }
  // Only plain objects cross; rendering refuses anything else.
  const prototype = Object.getPrototypeOf(spliceable);
  if (prototype !== Object.prototype && prototype !== null) {
    return spliceable;
  }
  const entries = Object.entries(spliceable);
  const expanded = await all(entries.map(([, entry]) => entry));
  if (expanded.every((entry, index) => entry === entries[index]![1])) {
    return spliceable;
  }
  // Defined, not assigned, so a `__proto__` key stays a key.
  return Object.fromEntries(
    entries.map(([key], index) => [key, expanded[index]]),
  );
}
