import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { getBacktickLanguagePlugin } from "@backtickjs/language-plugin";
import { decorateLanguageService } from "@backtickjs/language-service";
import { createLanguage, FileMap } from "@volar/language-core";
import {
  createProxyLanguageService,
  decorateLanguageServiceHost,
  resolveFileLanguageId,
} from "@volar/typescript";
import ts from "typescript";

// What an editor gets for a file with scripts in it: a language service built
// the way the tsserver plugin builds one, over the files on disk and `files`.
function languageServiceFor(
  fileName: string,
  files: Record<string, string> = {},
): ts.LanguageService {
  // Read from disk rather than through the host, which the language decorates
  // below to answer from itself.
  const readFile = (name: string) => files[name] ?? ts.sys.readFile(name);
  const snapshotOf = (name: string) => {
    const text = readFile(name);
    return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text);
  };
  const host: ts.LanguageServiceHost = {
    getScriptFileNames: () => [fileName, ...Object.keys(files)],
    getScriptVersion: () => "1",
    getScriptSnapshot: (name) => snapshotOf(name),
    getCurrentDirectory: () => import.meta.dirname,
    getCompilationSettings: () => ({
      strict: true,
      module: ts.ModuleKind.NodeNext,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      target: ts.ScriptTarget.ESNext,
      skipLibCheck: true,
      types: [],
      jsx: ts.JsxEmit.ReactJSX,
      jsxImportSource: "@backtickjs/jsx-solid",
    }),
    getDefaultLibFileName: (options) => ts.getDefaultLibFilePath(options),
    fileExists: (name) => name in files || ts.sys.fileExists(name),
    readFile,
    directoryExists: (name) =>
      Object.keys(files).some((file) => file.startsWith(join(name, "/"))) ||
      ts.sys.directoryExists(name),
    getDirectories: ts.sys.getDirectories,
    realpath: ts.sys.realpath,
  };
  const language = createLanguage<string>(
    [
      getBacktickLanguagePlugin<string>(ts, (name) => name),
      { getLanguageId: resolveFileLanguageId },
    ],
    new FileMap(ts.sys.useCaseSensitiveFileNames),
    (name) => {
      const snapshot = snapshotOf(name);
      if (snapshot) {
        language.scripts.set(name, snapshot);
      } else {
        language.scripts.delete(name);
      }
    },
  );
  decorateLanguageServiceHost(ts, language, host);
  const { proxy, initialize } = createProxyLanguageService(
    ts.createLanguageService(host),
  );
  initialize(language);
  return decorateLanguageService(ts, proxy, language);
}

const fixture = join(import.meta.dirname, "fixtures", "splices.ts");
const source = readFileSync(fixture, "utf8");
const service = languageServiceFor(fixture);

// Where `text` starts in the fixture, plus `offset`.
const at = (text: string, offset = 0) => {
  const index = source.indexOf(text);
  assert.notEqual(index, -1, `${text} is in the fixture`);
  return index + offset;
};

// What hovering shows at `offset` into the first `text` in the fixture.
const hover = (text: string, offset: number) =>
  ts.displayPartsToString(
    service.getQuickInfoAtPosition(fixture, at(text, offset))?.displayParts,
  );

// What the virtual code wraps a splice in, which hover must not show.
const wrapper = /\bcs\b|splice|lift/;

describe("a splice in the editor", () => {
  it("hovers as the value spliced, not as the splice", () => {
    // On the name, what was spliced.
    assert.equal(hover("$count`", 1), "const count: 1");
    // On the sigil, nothing: not the `cs.splice(…)` the script is checked
    // with.
    assert.doesNotMatch(hover("$count`", 0), wrapper);
  });

  it("hovers a braced splice as the value spliced", () => {
    assert.equal(hover("${count}", 3), "const count: 1");
    assert.doesNotMatch(hover("${count}", 0), wrapper);
    assert.doesNotMatch(hover("${count}", "${count".length), wrapper);
  });

  it("hovers a braced splice's braces as nothing of the wrapper", () => {
    assert.doesNotMatch(hover("${count}", 1), wrapper);
    assert.equal(hover("${count}", 2), "const count: 1");
  });

  // At the start of a script, the `cs.lift(…)` the script is written in
  // doesn't show through.
  it("hovers nothing of the wrapper at the start of a script", () => {
    assert.doesNotMatch(hover("$count + 1", 0), wrapper);
  });

  it("completes the host binding after the sigil", () => {
    // At the end of `$Po`: what the editor filters against the host's names,
    // and replaces, is `Po` alone, so accepting `Point` writes `$Point`.
    const completions = service.getCompletionsAtPosition(
      fixture,
      at("$Po", "$Po".length),
      {},
    );
    assert.ok(completions);
    assert.ok(completions.entries.some((entry) => entry.name === "Point"));
    assert.deepEqual(completions.optionalReplacementSpan, {
      start: at("$Po", 1),
      length: "Po".length,
    });
  });
});

const tagsFixture = join(import.meta.dirname, "fixtures", "tags.tsx");
const tagsSource = readFileSync(tagsFixture, "utf8");
const tagsService = languageServiceFor(tagsFixture);

// Where the `nth` `text` starts in the tags fixture, plus `offset`.
const inTags = (text: string, nth = 0, offset = 0) => {
  let index = -1;
  for (let i = 0; i <= nth; i++) {
    index = tagsSource.indexOf(text, index + 1);
    assert.notEqual(index, -1, `${text} #${nth} is in the fixture`);
  }
  return index + offset;
};

// The text each span covers, in the fixture.
const texts = (spans: readonly { textSpan: ts.TextSpan }[] | undefined) =>
  (spans ?? []).map(({ textSpan }) =>
    tagsSource.slice(textSpan.start, textSpan.start + textSpan.length),
  );

// A client component held on the host, spliced as a tag inside a script
// (`<$Card>`), is the host's binding to an editor: what it reaches, renames and
// colors as, whatever the virtual code writes the tag as
// (`cs.splice((Card))({ … })`, each tag's own name mapped to it).
describe("a host tag in a script, in the editor", () => {
  const declaration = inTags("Card =");
  const cardTags = [
    inTags("<$Card", 0, 2),
    inTags("<$Card", 1, 2),
    inTags("</$Card", 0, 3),
  ];

  it("goes to the host binding's declaration", () => {
    for (const position of cardTags) {
      const definitions = tagsService.getDefinitionAtPosition(
        tagsFixture,
        position,
      );
      assert.deepEqual(
        definitions?.map(({ textSpan }) => textSpan.start),
        [declaration],
        `from ${position}`,
      );
    }
  });

  it("renames the host binding and every tag naming it together", () => {
    for (const from of [declaration, inTags("</$Card", 0, 3)]) {
      const locations = tagsService.findRenameLocations(
        tagsFixture,
        from,
        false,
        false,
        {},
      );
      assert.deepEqual(
        locations?.map(({ textSpan }) => textSpan.start).sort((a, b) => a - b),
        [declaration, ...cardTags],
        `from ${from}`,
      );
      assert.ok(texts(locations).every((text) => text === "Card"));
    }
  });

  it("leaves a tag's name to be colored as JSX colors a tag", () => {
    const { spans } = tagsService.getEncodedSemanticClassifications(
      tagsFixture,
      { start: 0, length: tagsSource.length },
      ts.SemanticClassificationFormat.TwentyTwenty,
    );
    const starts = new Set(spans.filter((_, index) => index % 3 === 0));
    for (const position of cardTags) {
      assert.ok(!starts.has(position), `colored at ${position}`);
    }
  });

  it("colors nothing in a comment above the tag", () => {
    const start = inTags("// a comment above the tag");
    const end = tagsSource.indexOf("\n", start);
    const { spans } = tagsService.getEncodedSemanticClassifications(
      tagsFixture,
      { start, length: end - start },
      ts.SemanticClassificationFormat.TwentyTwenty,
    );
    const inComment: string[] = [];
    for (let i = 0; i < spans.length; i += 3) {
      if (spans[i]! >= start && spans[i]! < end) {
        inComment.push(tagsSource.slice(spans[i], spans[i]! + spans[i + 1]!));
      }
    }
    assert.deepEqual(inComment, []);
  });

  it("goes only to the host binding from anywhere in a tag's name", () => {
    const end = inTags("<$Card", 0, "<$Card".length);
    assert.deepEqual(
      tagsService
        .getDefinitionAtPosition(tagsFixture, end)
        ?.map(({ textSpan }) => textSpan.start),
      [declaration],
    );
  });

  it("hovers and goes to a tag nested in another as its own binding", () => {
    const inner = inTags("<$Box", 1, 2);
    const hover = tagsService.getQuickInfoAtPosition(tagsFixture, inner);
    assert.match(ts.displayPartsToString(hover?.displayParts), /^const Box:/);
    assert.deepEqual(
      tagsService
        .getDefinitionAtPosition(tagsFixture, inner)
        ?.map(({ textSpan }) => textSpan.start),
      [inTags("Box =")],
    );
  });

  it("goes to the host value and its member from a member tag", () => {
    const definitionsAt = (position: number) =>
      tagsService
        .getDefinitionAtPosition(tagsFixture, position)
        ?.map(({ textSpan }) => textSpan.start);
    for (const tag of [
      inTags("<$ui.Badge", 0, 2),
      inTags("</$ui.Badge", 0, 3),
    ]) {
      assert.deepEqual(definitionsAt(tag), [inTags("ui =")], `$ui at ${tag}`);
      // The member, and, as TSX answers for a component, its function.
      assert.ok(
        definitionsAt(tag + "ui.".length)?.includes(inTags("Badge:")),
        `Badge at ${tag}`,
      );
    }
  });

  it("refuses a server component, under its tag", () => {
    const diagnostics = tagsService.getSemanticDiagnostics(tagsFixture);
    assert.deepEqual(
      diagnostics.map(({ start, length }) =>
        tagsSource.slice(start, start! + length!),
      ),
      ["Server"],
    );
    assert.equal(diagnostics[0]!.start, inTags("<$Server", 0, 2));
  });
});

// A splice's host code is checked as the host's, where it is written: an
// `await` in a sync function is refused under the `await`.
describe("a splice's `await`, in the editor", () => {
  const fixture = join(import.meta.dirname, "fixtures", "awaits.ts");
  const source = readFileSync(fixture, "utf8");

  it("is refused under the `await`, in a sync function", () => {
    const diagnostics = languageServiceFor(fixture)
      .getSemanticDiagnostics(fixture)
      .filter(({ code }) => code === 1308);
    assert.deepEqual(
      diagnostics.map(({ start }) => start),
      [source.indexOf("await fetchGreeting")],
    );
  });
});

describe("a required module in the editor", () => {
  const fixture = join(import.meta.dirname, "fixtures", "requires.ts");
  const source = readFileSync(fixture, "utf8");
  const service = languageServiceFor(fixture);

  it("has the types of the package it names", () => {
    const at = source.indexOf("createProgram") + 2;
    const info = service.getQuickInfoAtPosition(fixture, at);
    const shown = info?.displayParts?.map(({ text }) => text).join("");
    assert.match(shown ?? "", /createProgram\(/);
    const [definition] = service.getDefinitionAtPosition(fixture, at) ?? [];
    assert.match(definition?.fileName ?? "", /typescript\.d\.ts$/);
  });

  it("goes from the package's name to its types", () => {
    const start = source.indexOf('"typescript"');
    const found = service.getDefinitionAndBoundSpan(fixture, start + 3);
    assert.deepEqual(
      found?.definitions?.map(({ fileName }) => fileName.split("/").pop()),
      ["typescript.d.ts"],
    );
    // What the editor underlines: the name, with or without its quotes.
    const { textSpan } = found!;
    assert.match(
      source.slice(textSpan.start, textSpan.start + textSpan.length),
      /^"?typescript"?$/,
    );
  });

  it("completes its exports", () => {
    const at = source.indexOf("$TS.") + "$TS.".length;
    const names = service
      .getCompletionsAtPosition(fixture, at, undefined)
      ?.entries.map(({ name }) => name);
    assert.ok(names?.includes("createProgram"));
  });
});

describe("a prelude in the editor", () => {
  const fixture = join(import.meta.dirname, "fixtures", "prelude.ts");
  const source = readFileSync(fixture, "utf8");
  const service = languageServiceFor(fixture);
  // Where a name is imported, and where a script reads it.
  const imported = source.indexOf("createSignal }");
  const read = source.indexOf("createSignal(");

  it("hovers and goes to a name as the package's", () => {
    for (const position of [imported, read]) {
      const info = service.getQuickInfoAtPosition(fixture, position);
      const shown = ts.displayPartsToString(info?.displayParts);
      assert.match(shown, /createSignal</);
      assert.doesNotMatch(shown, /__cs_/);
      const definitions = service.getDefinitionAtPosition(fixture, position);
      assert.match(definitions?.[0]?.fileName ?? "", /signal\.d\.ts$/);
    }
  });

  it("types a default import as the package's default export", () => {
    // A CommonJS package, whose default is all of its exports to Node.
    const slider = join(import.meta.dirname, "node_modules", "slider");
    const file = join(import.meta.dirname, "default.mts");
    const service = languageServiceFor(file, {
      [file]:
        'import { prelude } from "@backtickjs/core";\n' +
        'const cs = prelude`import Slider from "slider";`;\n' +
        "export const make = cs`(): Slider => new Slider(1)`;\n",
      [join(slider, "package.json")]: '{ "name": "slider" }',
      [join(slider, "index.d.ts")]:
        "export default class Slider { constructor(value: number); }",
    });
    assert.deepEqual(
      service
        .getSemanticDiagnostics(file)
        .map(({ messageText }) => messageText),
      [],
    );
  });

  // What an editor suggests for `name` at the end of the first `text`.
  const preferences = { includeCompletionsForModuleExports: true };
  const suggested = (text: string, name: string) => {
    const position = source.indexOf(text) + text.length;
    const entries = service
      .getCompletionsAtPosition(fixture, position, preferences)
      ?.entries.filter((entry) => entry.name === name);
    return { position, entries: entries ?? [] };
  };

  it("suggests a name it imports once, not to import it again", () => {
    const { entries } = suggested("cs`createSig", "createSignal");
    assert.deepEqual(
      entries.map((entry) => entry.source),
      [undefined],
    );
  });

  it("takes the import of a name a script completes", () => {
    const { position, entries } = suggested("cs`createMem", "createMemo");
    assert.equal(entries.length, 1);
    const details = service.getCompletionEntryDetails(
      fixture,
      position,
      "createMemo",
      ts.getDefaultFormatCodeSettings(),
      entries[0]!.source,
      preferences,
      entries[0]!.data,
    );
    const [change] = details?.codeActions?.[0]?.changes ?? [];
    const [edit] = change?.textChanges ?? [];
    assert.ok(edit);
    const { start, length } = edit.span;
    const text =
      source.slice(0, start) + edit.newText + source.slice(start + length);
    assert.match(
      text,
      /import \{ type Accessor, createSignal, createMemo \} from "solid-js";/,
    );
  });
});

// Most of what's typed doesn't parse until it's finished.
describe("a script half typed, in the editor", () => {
  const fixture = join(import.meta.dirname, "fixtures", "typing.tsx");
  const source = readFileSync(fixture, "utf8");
  const service = languageServiceFor(fixture);
  const after = (text: string) => source.indexOf(text) + text.length;
  const suggested = (text: string) =>
    service
      .getCompletionsAtPosition(fixture, after(text), {
        includeCompletionsForModuleExports: true,
      })
      ?.entries.map(({ name }) => name) ?? [];

  it("completes members, the script's and a splice's", () => {
    assert.deepEqual(suggested("return props."), ["title"]);
    assert.deepEqual(suggested("return $user."), ["name"]);
  });

  it("completes a tag that isn't imported yet", () => {
    assert.ok(suggested("<Sho").includes("Show"));
  });

  it("shows a call's parameters", () => {
    const help = service.getSignatureHelpItems(
      fixture,
      after("=> createSignal("),
      {},
    );
    assert.ok(help && help.items.length > 0);
  });

  it("leaves the errors in the rest of the file as they are", () => {
    const wrong = service
      .getSemanticDiagnostics(fixture)
      .filter(({ code }) => code !== 0 && code !== 1003 && code !== 1005);
    assert.deepEqual(
      wrong.map(({ start, code }) => [start, code]),
      [[source.indexOf("wrong:"), 2322]],
    );
  });
});

// A script's imports go to the prelude, and the host code's to the top.
describe("an import an editor adds", () => {
  const dir = join(import.meta.dirname, "fixtures");
  const file = join(dir, "importing.tsx");
  const preferences = { includeCompletionsForModuleExports: true };
  const format = ts.getDefaultFormatCodeSettings();

  // The imports of the host code and of the prelude, once `name` is imported
  // where `|` is in `code`: as completed there, or by the quick fix.
  function imports(
    code: string,
    name: string,
    how: "completion" | "fix",
    { host = "", prelude = 'import { createSignal } from "solid-js";' } = {},
  ): { host: string[]; prelude: string[] } {
    const top =
      `import { prelude } from "@backtickjs/core";\n${host}` +
      `const cs = prelude\`${prelude}\`;\n`;
    const text = top + code.replace("|", "");
    const position = top.length + code.indexOf("|");
    const service = languageServiceFor(file, {
      [file]: text,
      [join(dir, "own.ts")]: "export const OwnCard = () => null;",
      [join(dir, "uses.ts")]: 'import "solid-js"; import "typescript";',
    });

    let changes: readonly ts.FileTextChanges[] | undefined;
    if (how === "completion") {
      const entry = service
        .getCompletionsAtPosition(file, position, preferences)
        ?.entries.find((each) => each.name === name && each.source);
      changes = service.getCompletionEntryDetails(
        file,
        position,
        name,
        format,
        entry?.source,
        preferences,
        entry?.data,
      )?.codeActions?.[0]?.changes;
    } else {
      changes = service
        .getCodeFixesAtPosition(
          file,
          position - name.length,
          position,
          [2304],
          format,
          preferences,
        )
        .find(({ fixName }) => fixName === "import")?.changes;
    }
    const [edit] = changes?.[0]?.textChanges ?? [];
    assert.ok(edit, `an import of ${name} in ${code}`);
    const { start, length } = edit.span;
    const after =
      text.slice(0, start) + edit.newText + text.slice(start + length);
    const [before, inside] = after.split("const cs = prelude`");
    const lines = (part: string) => part.match(/import .*?;/g) ?? [];
    return {
      host: lines(before!).slice(1),
      prelude: lines(inside!.split("`")[0]!),
    };
  }

  const signal = 'import { createSignal } from "solid-js";';

  it("goes to the prelude from a script", () => {
    for (const how of ["completion", "fix"] as const) {
      assert.deepEqual(
        imports("export const a = cs`createMemo|`;", "createMemo", how),
        {
          host: [],
          prelude: ['import { createSignal, createMemo } from "solid-js";'],
        },
      );
      assert.deepEqual(
        imports("export const a = cs`createProgram|`;", "createProgram", how),
        {
          host: [],
          prelude: [signal, 'import { createProgram } from "typescript";'],
        },
      );
    }
    // Where it's empty, and where the host imports from the same package.
    const memo = 'import { createMemo } from "solid-js";';
    const code = "export const a = cs`createMemo|`;";
    assert.deepEqual(
      imports(code, "createMemo", "completion", { prelude: "" }),
      { host: [], prelude: [memo] },
    );
    const root = 'import { createRoot } from "solid-js";';
    assert.deepEqual(
      imports(code, "createMemo", "completion", { host: `${root}\n` }),
      { host: [root], prelude: [signal, memo] },
    );
  });

  it("goes to the top from host code, a splice's included", () => {
    const own = 'import { OwnCard } from "./own.js";';
    for (const code of [
      "export const h = OwnCard|;",
      "export const a = cs`$OwnCard|`;",
      "export const a = cs`${OwnCard|}`;",
    ]) {
      assert.deepEqual(
        imports(code, "OwnCard", "completion"),
        { host: [own], prelude: [signal] },
        code,
      );
    }
    for (const code of [
      "export const h = OwnCard|;",
      "export const a = cs`$OwnCard|`;",
    ]) {
      assert.deepEqual(
        imports(code, "OwnCard", "fix"),
        { host: [own], prelude: [signal] },
        code,
      );
    }
    // A package that only the prelude imports from.
    assert.deepEqual(
      imports("export const h = createMemo|;", "createMemo", "completion"),
      {
        host: ['import { createMemo } from "solid-js";'],
        prelude: [signal],
      },
    );
  });
});
