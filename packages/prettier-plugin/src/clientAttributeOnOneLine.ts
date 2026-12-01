import { type Doc, doc as prettierDoc } from "prettier";

const { mapDoc, removeLines } = prettierDoc.utils;

/**
 * `printed` with `with { backtick: "client" }` kept on one line, as Prettier
 * keeps `with { type: "json" }`, when `node` is a client import: a long
 * import breaks its names instead.
 */
export function clientAttributeOnOneLine(node: unknown, printed: Doc): Doc {
  if (!isClientImport(node)) {
    return printed;
  }
  return mapDoc(printed, (doc) =>
    Array.isArray(doc) && doc[0] === " with " ? removeLines(doc) : doc,
  );
}

function isClientImport(node: unknown): boolean {
  const { type, attributes } = node as {
    type?: string;
    attributes?: {
      key: { name?: string; value?: string };
      value: { value?: unknown };
    }[];
  };
  if (type !== "ImportDeclaration" || attributes?.length !== 1) {
    return false;
  }
  const [{ key, value }] = attributes;
  return (key.name ?? key.value) === "backtick" && value.value === "client";
}
