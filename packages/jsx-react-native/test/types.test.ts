import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { virtualize } from "@backtickjs/compiler";
import ts from "typescript";

// What a project with `"jsxImportSource": "@backtickjs/jsx-react-native"`
// gets, in host code and in scripts: React's JSX with no intrinsic elements.
// Each fixture marks what must fail with `@ts-expect-error`, so types that let
// it through fail here too.
const options: ts.CompilerOptions = {
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  module: ts.ModuleKind.NodeNext,
  moduleResolution: ts.ModuleResolutionKind.NodeNext,
  target: ts.ScriptTarget.ESNext,
  jsx: ts.JsxEmit.ReactJSX,
  jsxImportSource: "@backtickjs/jsx-react-native",
  lib: ["lib.esnext.d.ts"],
  types: [],
};

// The file checked as an editor checks it, as its virtual code: what the
// compiler reports, and the type errors.
function check(name: string): { compiler: string[]; types: string[] } {
  const file = join(import.meta.dirname, "fixtures", name);
  const { virtualCode, diagnostics } = virtualize(
    ts,
    file,
    readFileSync(file, "utf8"),
  );
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile;
  host.getSourceFile = (fileName, ...rest) =>
    fileName === file
      ? ts.createSourceFile(fileName, virtualCode, ts.ScriptTarget.ESNext, true)
      : getSourceFile(fileName, ...rest);
  const program = ts.createProgram([file], options, host);
  return {
    compiler: diagnostics.map((diagnostic) => diagnostic.message),
    types: ts
      .getPreEmitDiagnostics(program)
      .map((diagnostic) =>
        ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
      ),
  };
}

describe("as a jsxImportSource", () => {
  it("types host JSX with no intrinsic elements", () => {
    const { compiler, types } = check("host.tsx");
    assert.deepEqual(types, []);
    // The compiler refuses a host `<div>` on any target, for now.
    assert.deepEqual(compiler, [
      "`<div>` is drawn by the client, so it belongs in a script: cs`<div>…</div>`.",
    ]);
  });

  it("types a script's JSX with no intrinsic elements", () => {
    assert.deepEqual(check("scripts.tsx"), { compiler: [], types: [] });
  });
});
