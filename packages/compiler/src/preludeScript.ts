import type ts from "typescript";
import type { ClientScript, Prelude } from "./parseFile.js";

/** A name a prelude imports. */
export interface ImportedName {
  name: ts.Identifier;
  // the code that reads it from its package, or null where it's a type
  code: string | null;
}

/** The names a prelude imports, in source order. */
export function importedNames(
  ts: typeof import("typescript"),
  { file }: Prelude,
): ImportedName[] {
  return file.statements.filter(ts.isImportDeclaration).flatMap((node) => {
    const { importClause, moduleSpecifier } = node;
    if (importClause === undefined) {
      return [];
    }
    const required = `require(${moduleSpecifier.getText(file)})`;
    // A package without a default export, as React, is its own, as TypeScript
    // types it. Not told by `__esModule`, as bundlers do: a module map may hold
    // an ES module, which has no such flag.
    const defaultExport = `${required}.default ?? ${required}`;
    const imported = (
      name: ts.Identifier,
      code: string,
      isType = false,
    ): ImportedName => ({
      name,
      code: importClause.isTypeOnly || isType ? null : code,
    });

    const { name, namedBindings } = importClause;
    const names: ImportedName[] = [];
    if (name !== undefined) {
      names.push(imported(name, defaultExport));
    }
    if (namedBindings === undefined) {
      return names;
    }
    if (ts.isNamespaceImport(namedBindings)) {
      return [...names, imported(namedBindings.name, required)];
    }
    for (const {
      name,
      propertyName = name,
      isTypeOnly,
    } of namedBindings.elements) {
      const code =
        propertyName.text === "default"
          ? defaultExport
          : ts.isStringLiteral(propertyName)
            ? `${required}[${propertyName.getText(file)}]`
            : `${required}.${propertyName.text}`;
      names.push(imported(name, code, isTypeOnly));
    }
    return names;
  });
}

/**
 * The script a prelude is short for, an object of what it imports:
 *
 *     prelude`import { useState } from "react";`
 *     cs`({ useState: require("react").useState })`
 */
export function preludeScript(
  ts: typeof import("typescript"),
  sourceFile: ts.SourceFile,
  prelude: Prelude,
): ClientScript {
  let text = "({";
  // Where each name's code starts, and where the host file has the name.
  const starts = [{ at: 0, source: prelude.start }];
  for (const { name, code } of importedNames(ts, prelude)) {
    if (code !== null) {
      starts.push({
        at: text.length,
        source: prelude.start + name.getStart(prelude.file),
      });
      text += ` ${name.text}: ${code},`;
    }
  }
  text += " })";
  const toSourceOffset = (offset: number) =>
    starts.findLast(({ at }) => at <= offset)!.source;
  return {
    sourceFile,
    sourceNode: prelude.sourceNode,
    textWithPlaceholders: text,
    fileWithPlaceholders: ts.createSourceFile(
      sourceFile.fileName,
      text,
      ts.ScriptTarget.Latest,
      true,
    ),
    splices: {},
    toSourceOffset,
    toSourceRange: (node) => ({
      start: toSourceOffset(node.getStart()),
      end: toSourceOffset(node.getEnd()),
    }),
  };
}
