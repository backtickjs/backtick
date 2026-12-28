import { unmangle } from "@backtickjs/compiler";
import type ts from "typescript";
import { unmangleDisplayPart } from "./unmangleDisplayPart";

export function unmangleCompletionInfo<T extends ts.CompletionInfo>(
  completions: T,
): T {
  const { entries } = completions;
  // A script's names: one a prelude imports isn't offered as an import again,
  // as TypeScript, which has it as `__cs_x`, would.
  const known = new Set(
    entries.filter(({ name }) => name !== unmangle(name)).map(unmangledName),
  );
  return {
    ...completions,
    entries: entries
      .filter(({ name, source }) => source === undefined || !known.has(name))
      .map((entry) => ({
        ...entry,
        name: unmangledName(entry),
        insertText: entry.insertText && unmangle(entry.insertText),
      })),
  };
}

const unmangledName = ({ name }: ts.CompletionEntry) => unmangle(name);

export function unmangleCompletionEntryDetails(
  details: ts.CompletionEntryDetails,
): ts.CompletionEntryDetails {
  return {
    ...details,
    name: unmangle(details.name),
    displayParts: details.displayParts.map(unmangleDisplayPart),
    documentation: details.documentation?.map(unmangleDisplayPart),
  };
}
