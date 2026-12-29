import { mangle } from "@backtickjs/compiler";
import type { Language } from "@volar/language-core";
import type ts from "typescript";
import { bundlePreludeImports } from "./bundlePreludeImports.js";
import { getBacktickDiagnostics } from "./getBacktickDiagnostics.js";
import { importOnItsSide } from "./importSides.js";
import {
  unmangleCompletionEntryDetails,
  unmangleCompletionInfo,
} from "./unmangleCompletions.js";
import { unmangleDiagnostic } from "./unmangleDiagnostics.js";
import { unmangleQuickInfo } from "./unmangleQuickInfo.js";

export function decorateLanguageService(
  ts: typeof import("typescript"),
  inner: ts.LanguageService,
  language: Language<string>,
): ts.LanguageService {
  const overrides: Partial<ts.LanguageService> = {
    // Where the server gets each new program, before anything checks it.
    getProgram: () => {
      const program = inner.getProgram();
      if (program !== undefined) {
        bundlePreludeImports(program);
      }
      return program;
    },

    getSemanticDiagnostics: (fileName) => [
      ...inner.getSemanticDiagnostics(fileName).map(unmangleDiagnostic),
      ...getBacktickDiagnostics(
        language,
        inner.getProgram()?.getSourceFile(fileName),
        fileName,
      ),
    ],

    getSyntacticDiagnostics: (fileName) =>
      inner.getSyntacticDiagnostics(fileName).map(unmangleDiagnostic),

    getSuggestionDiagnostics: (fileName) =>
      inner.getSuggestionDiagnostics(fileName).map(unmangleDiagnostic),

    getQuickInfoAtPosition: (fileName, position) => {
      const quickInfo = inner.getQuickInfoAtPosition(fileName, position);
      return quickInfo && unmangleQuickInfo(quickInfo);
    },

    getCompletionsAtPosition: (fileName, position, options, settings) => {
      const completions = inner.getCompletionsAtPosition(
        fileName,
        position,
        options,
        settings,
      );
      return completions && unmangleCompletionInfo(completions);
    },

    getCompletionEntryDetails: (
      fileName,
      position,
      name,
      formatOptions,
      source,
      ...rest
    ) => {
      const detailsOf = (entry: string) =>
        inner.getCompletionEntryDetails(
          fileName,
          position,
          entry,
          formatOptions,
          source,
          ...rest,
        );
      // The editor echoes back the unmangled `name` we returned above, but the
      // virtual code is keyed by the mangled name; look that up first, falling
      // back to the name as given for genuine (never-mangled) host symbols.
      // One with a source is imported when accepted, by its name as given.
      const details =
        source === undefined
          ? (detailsOf(mangle(name)) ?? detailsOf(name))
          : detailsOf(name);
      details?.codeActions?.forEach((action) => {
        action.changes = importOnItsSide(
          ts,
          language,
          position,
          action.changes,
        );
      });
      return details && unmangleCompletionEntryDetails(details);
    },

    getCodeFixesAtPosition: (fileName, start, end, ...rest) => {
      const fixes = inner.getCodeFixesAtPosition(fileName, start, end, ...rest);
      return fixes.map((fix) =>
        fix.fixName === "import"
          ? { ...fix, changes: importOnItsSide(ts, language, end, fix.changes) }
          : fix,
      );
    },
  };

  return new Proxy(inner, {
    get(target, property, receiver) {
      return Object.hasOwn(overrides, property)
        ? overrides[property as keyof ts.LanguageService]
        : Reflect.get(target, property, receiver);
    },
  });
}
