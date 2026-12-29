import {
  type ClientScript,
  isClientScript,
  type Spliceable,
} from "@backtickjs/core";

import { array, call, literal, object } from "../print/code.js";
import { hashText } from "./hashText.js";

/**
 * For one bundle, gives a script's key in the cache the app's bundles share: a
 * hash of its module's id and of what it splices. A script among that is
 * written as its own key, so a change at any depth changes every key above it.
 */
export function createCacheKeys(): (script: ClientScript) => string {
  // Each script is hashed once, however many places splice it.
  const keys = new Map<ClientScript, string>();

  const keyOf = (script: ClientScript): string => {
    let key = keys.get(script);
    if (key === undefined) {
      key = hashText(call(script.module.id, script.args.map(write)));
      keys.set(script, key);
    }
    return key;
  };

  // A splice as code, where 1 and "1" differ, as do null and undefined.
  const write = (value: Spliceable): string => {
    if (isClientScript(value)) {
      return keyOf(value);
    }
    if (Array.isArray(value)) {
      // `from`, as `map` would skip a hole, which is spliced as undefined.
      return array(Array.from(value, write));
    }
    if (typeof value === "object" && value !== null) {
      return object(
        Object.entries(value).map(([name, entry]) => [name, write(entry)]),
      );
    }
    return literal(value);
  };

  return keyOf;
}
