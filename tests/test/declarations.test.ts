import assert from "node:assert";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { createProgram } from "@backtickjs/tsc";
import ts from "typescript";

const dir = join(import.meta.dirname, "..", ".cache", "declarations");
const options: ts.CompilerOptions = {
  strict: true,
  declaration: true,
  emitDeclarationOnly: true,
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.NodeNext,
  moduleResolution: ts.ModuleResolutionKind.NodeNext,
  jsx: ts.JsxEmit.Preserve,
  types: [],
};

// What `backtick-tsc --emitDeclarationOnly` writes for a file, once checked
// that TypeScript finds nothing wrong with the file or its declarations.
function declarations(...lines: string[]): string[] {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "file.tsx");
  writeFileSync(file, lines.join("\n"));

  const errors = (program: ts.Program) =>
    program
      .getSemanticDiagnostics()
      .map(({ messageText }) =>
        ts.flattenDiagnosticMessageText(messageText, "\n"),
      );
  const program = createProgram({
    rootNames: [file],
    options,
    host: ts.createCompilerHost(options),
  });
  assert.deepStrictEqual(errors(program), []);
  program.emit();

  const written = join(dir, "file.d.ts");
  rmSync(file);
  assert.deepStrictEqual(errors(ts.createProgram([written], options)), []);
  return readFileSync(written, "utf8").trim().split("\n");
}

describe("declarations", () => {
  it("name a script's parameters as they're written", () => {
    assert.deepStrictEqual(
      declarations(
        'import { cs } from "@backtickjs/core";',
        "export const double = cs`(n: number) => n * 2`;",
      ),
      [
        'export declare const double: import("@backtickjs/core").Client<' +
          "(n: number) => number>;",
      ],
    );
  });

  it("tell a prelude's import from the host's of the same name", () => {
    assert.deepStrictEqual(
      declarations(
        'import { prelude } from "@backtickjs/core";',
        'import type { Accessor } from "solid-js";',
        'const cs = prelude`import type { Accessor } from "solid-js";`;',
        "export type Host = Accessor<string>;",
        "export const read = cs`(a: Accessor<number>): number => a()`;",
      ),
      [
        'import type { Accessor } from "solid-js";',
        "export type Host = Accessor<string>;",
        'export declare const read: import("@backtickjs/core").Client<' +
          "(a: __cs_Accessor<number>) => number>;",
        'import type { Accessor as __cs_Accessor } from "solid-js";',
      ],
    );
  });
});
