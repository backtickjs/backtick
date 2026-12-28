import assert from "node:assert";
import { describe, it } from "node:test";
import { parseSourceText, resolveBindings } from "@backtickjs/compiler";
import ts from "typescript";

// The names a file's scripts read that are the host's.
function hostReferences(host: string): string[] {
  const parsed = parseSourceText(ts, "host.tsx", host);
  const { hostReferences } = resolveBindings(ts, parsed, "hash");
  return [...hostReferences].map(({ text }) => text);
}

describe("a script's host references", () => {
  it("are the values and the types the host declares", () => {
    assert.deepStrictEqual(
      hostReferences(`
        import { db, type Row } from "./db.js";
        interface Props { row: Row }
        type Id = string;
        cs\`(props: Props, id: Id): Row => db.get(id) as typeof db\`;
      `),
      ["Props", "Id", "Row", "db", "db"],
    );
  });

  it("are none that a script declares, a global, or a member", () => {
    assert.deepStrictEqual(
      hostReferences(`
        interface Row { id: string }
        import * as Host from "./host.js";
        cs\`<Row,>(row: Row, at: Date) => row.id\`;
        cs\`(row: Host.Row) => row\`;
      `),
      ["Host"],
    );
    assert.deepStrictEqual(
      hostReferences(`
        namespace sizes { export const small = 1 }
        cs\`\${sizes}.small + $sizes.small\`;
      `),
      [],
    );
  });
});
