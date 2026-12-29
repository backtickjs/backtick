import type ts from "typescript";
import type { Diagnostic } from "./diagnostics.js";
import { type EmittedScript, emitScript, scriptEdits } from "./emitScript.js";
import { isClass } from "./isClass.js";
import type { CompiledScript } from "./compileScript.js";
import { hashText } from "./hashText.js";
import { isComponentTag } from "./isComponentTag.js";
import { constant } from "./nodeFactory.js";
import type { ClientScript } from "./parseFile.js";
import type { BindingResolution, ResolvedParam } from "./resolveBindings.js";
import { readsRequire, requiredPackage } from "./requires.js";
import type { SourceRange } from "./SourceRange.js";
import { tagRoot } from "./tagRoot.js";

/** What `cs.create` is handed for a script: which it is, and what it runs. */
export interface RuntimeScript {
  // where its `cs` is written, `<fileHash>:<line>:<column>`
  location: string;
  // the module's `scope`
  scope: "module" | "function";
  // the module's `params`, an array literal of literals
  params: ts.Expression;
  // the script's `args`, an array literal of host expressions
  args: ts.Expression;
  emitted: EmittedScript;
}

/**
 * A script's module, declared once at the top of its host file, every run of
 * the script sharing it: `const $module_1 = { id, code, … };`.
 */
export function moduleDeclaration(
  ts: typeof import("typescript"),
  name: ts.Identifier,
  { location, scope, params }: RuntimeScript,
  { code, map, dependencies }: CompiledScript,
): ts.VariableStatement {
  const f = ts.factory;
  const string = (text: string) => f.createStringLiteral(text);
  // With its code, which a new version of a plugin changes too.
  const id = hashText(`${location}\n${code}`);
  return constant(
    ts,
    name,
    f.createObjectLiteralExpression(
      [
        f.createPropertyAssignment("id", string(id)),
        f.createPropertyAssignment("code", string(code)),
        f.createPropertyAssignment("map", string(map)),
        f.createPropertyAssignment("params", params),
        f.createPropertyAssignment(
          "dependencies",
          f.createArrayLiteralExpression(dependencies.map(string), false),
        ),
        f.createPropertyAssignment("scope", string(scope)),
      ],
      true,
    ),
  );
}

/** A script as the client gets it, `cs.create($module_1, [...args])`. */
export function createCall(
  ts: typeof import("typescript"),
  cs: ts.Expression,
  moduleName: ts.Identifier,
  { args }: RuntimeScript,
): ts.Expression {
  return ts.factory.createCallExpression(
    ts.factory.createPropertyAccessExpression(cs, "create"),
    undefined,
    [moduleName, args],
  );
}

export interface RewrittenScript {
  // what the client runs (null where the script did not parse, which is left
  // as written)
  runtime: RuntimeScript | null;
  // left as written: checked as nothing, its errors already said
  leftAsWritten: boolean;
  diagnostics: Diagnostic[];
}

export function rewriteScript(
  ts: typeof import("typescript"),
  clientScript: ClientScript,
  fileHash: string,
  bindings: BindingResolution,
  // what the compiled file calls its prelude
  preludeName: ts.Identifier,
  params: readonly ResolvedParam[] = [],
): RewrittenScript {
  const { sourceFile, sourceNode, fileWithPlaceholders } = clientScript;

  // A script that can't be rewritten is left as written at runtime, and
  // checked as nothing, so nothing else is reported for it.
  const leftAsWritten = (diagnostics: Diagnostic[]): RewrittenScript => ({
    runtime: null,
    leftAsWritten: true,
    diagnostics,
  });

  const scriptRange: SourceRange = {
    start: sourceNode.getStart(sourceFile),
    end: sourceNode.getEnd(),
  };

  const errors = syntaxErrors(ts, clientScript);
  if (errors.length > 0) {
    return leftAsWritten(errors);
  }

  const imports = importsIn(ts, fileWithPlaceholders);
  if (imports.length > 0) {
    return leftAsWritten(
      imports.map((node) => ({
        range: clientScript.toSourceRange(node),
        message:
          "A `cs` client script can't hold an import. Write it in the file's " +
          `prelude: const cs = prelude\`${node.getText()}\`;`,
        category: ts.DiagnosticCategory.Error,
        code: 0,
      })),
    );
  }

  // A script is one expression or one class: statements go in a function.
  // A class is written as a declaration, `class Foo {}`.
  const [statement] = fileWithPlaceholders.statements;
  if (
    fileWithPlaceholders.statements.length !== 1 ||
    !(ts.isExpressionStatement(statement!) || isClass(ts, statement!))
  ) {
    return leftAsWritten([
      {
        range: scriptRange,
        message:
          "A client script must be one expression or one class. Wrap statements " +
          "in a function: cs`() => { … }` runs each time it's called (a " +
          "component or an action); cs`(() => { … })()` runs once, when the " +
          "bundle loads (a value).",
        category: ts.DiagnosticCategory.Error,
        code: 0,
      },
    ]);
  }

  // A `${…}` written where the script has text rather than code is no splice.
  const unspliced = unsplicedSpans(ts, clientScript);
  if (unspliced.length > 0) {
    return leftAsWritten(unspliced);
  }

  // Nor is a script that writes what it can't: emitting it may not be
  // possible, as a declared `$` name is a splice, not a name. A warning
  // alone is the script's to keep: it's compiled, and the warning goes with it.
  const refused = refusals(ts, clientScript, bindings);
  if (
    refused.some(
      (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
    )
  ) {
    return leftAsWritten(refused);
  }

  // Where its `cs` is written (see `ScriptModule.scope`): in a function, a class
  // or a loop of the host file, it may run more than once; else once, as the
  // module loads.
  let scope: "module" | "function" = "module";
  for (
    let at: ts.Node = sourceNode.parent;
    !ts.isSourceFile(at);
    at = at.parent
  ) {
    if (
      ts.isFunctionLike(at) ||
      ts.isClassLike(at) ||
      ts.isIterationStatement(at, false)
    ) {
      scope = "function";
      break;
    }
  }

  // Its line from 1, and its column from 0.
  const { line, character } = sourceFile.getLineAndCharacterOfPosition(
    scriptRange.start,
  );
  const location = `${fileHash}:${line + 1}:${character}`;

  // The function's parameters, as `ScriptModule.params` describes them, and
  // what a run passes: for each splice and tag, the host expression written
  // there.
  const objectLiteral = (properties: Record<string, ts.Expression>) =>
    ts.factory.createObjectLiteralExpression(
      Object.entries(properties).map(([name, value]) =>
        ts.factory.createPropertyAssignment(name, value),
      ),
      false,
    );
  const string = (text: string) => ts.factory.createStringLiteral(text);
  const paramsLiteral = ts.factory.createArrayLiteralExpression(
    params.map((param) => {
      switch (param.kind) {
        case "prelude":
          return objectLiteral({
            kind: string("splice"),
            bindings: ts.factory.createArrayLiteralExpression([], false),
          });
        case "splice":
          return objectLiteral({
            kind: string("splice"),
            bindings: ts.factory.createArrayLiteralExpression(
              param.bindings.map(string),
              false,
            ),
          });
        case "capture":
          return objectLiteral({
            kind: string("capture"),
            key: string(param.key),
          });
      }
    }),
    false,
  );
  const argsLiteral = ts.factory.createArrayLiteralExpression(
    params.flatMap((param) => {
      switch (param.kind) {
        case "prelude":
          return [preludeName];
        case "splice":
          return [param.expression];
        case "capture":
          return [];
      }
    }),
    false,
  );

  const emitted = emitScript(
    ts,
    clientScript,
    params,
    scriptEdits(clientScript, bindings, params),
  );

  return {
    runtime: {
      location,
      scope,
      params: paramsLiteral,
      args: argsLiteral,
      emitted,
    },
    leftAsWritten: false,
    diagnostics: refused,
  };
}

// Whether host code at `node` may `await`: in an async function's body, or at
// a module's top level, but not in a parameter's default, a class field's
// initializer or a static block, where JavaScript refuses it.
export function mayAwait(
  ts: typeof import("typescript"),
  node: ts.Node,
): boolean {
  for (let child = node, parent = node.parent; parent; ) {
    if (ts.isParameter(child) || ts.isClassStaticBlockDeclaration(child)) {
      return false;
    }
    if (ts.isPropertyDeclaration(parent) && parent.initializer === child) {
      return false;
    }
    if (ts.isFunctionLike(parent)) {
      return (
        ts
          .getModifiers(parent as ts.FunctionLikeDeclaration)
          ?.some((modifier) => modifier.kind === ts.SyntaxKind.AsyncKeyword) ??
        false
      );
    }
    child = parent;
    parent = parent.parent;
  }
  return true;
}

// Each `${…}` that isn't a splice: written in text (JSX text, a string, a
// comment) rather than code, where nothing reads its placeholder.
function unsplicedSpans(
  ts: typeof import("typescript"),
  { sourceFile, sourceNode, splices }: ClientScript,
): Diagnostic[] {
  const spans = ts.isTemplateExpression(sourceNode.template)
    ? sourceNode.template.templateSpans
    : [];
  return spans
    .filter((_, index) => splices[`$0splice${index}`] === undefined)
    .map((span) => ({
      range: {
        start: span.expression.getFullStart() - 2, // at `${`
        end: span.literal.getStart(sourceFile) + 1, // past `}`
      },
      message:
        "This `${…}` is in text, not code, so it isn't spliced. As an " +
        "element's child, write it in braces: `{${…}}`.",
      category: ts.DiagnosticCategory.Error,
      code: 0,
    }));
}

// A script that doesn't parse is reported as TypeScript's parser read it,
// except for a `\`` in its code: the host's template reads it as an escape,
// but the script's text is taken as written, where it's a backslash and a
// stray backtick. In a string or a comment it is a backtick, and parses.
function syntaxErrors(
  ts: typeof import("typescript"),
  clientScript: ClientScript,
): Diagnostic[] {
  const parseErrors = parseDiagnostics(clientScript.fileWithPlaceholders);
  const escapedBacktick = parseErrors.find(
    (diagnostic) =>
      clientScript.textWithPlaceholders.slice(
        diagnostic.start!,
        diagnostic.start! + 2,
      ) === "\\`",
  );
  if (escapedBacktick !== undefined) {
    return [
      {
        range: {
          start: clientScript.toSourceOffset(escapedBacktick.start!),
          end: clientScript.toSourceOffset(escapedBacktick.start! + 2),
        },
        message:
          "A `cs` client script can't hold a template literal, which `\\`` " +
          'would start. Build the string with `+`, e.g. n + "%".',
        category: ts.DiagnosticCategory.Error,
        code: 0,
      },
    ];
  }
  return parseErrors.map((diagnostic) => ({
    range: {
      start: clientScript.toSourceOffset(diagnostic.start!),
      end: clientScript.toSourceOffset(diagnostic.start! + diagnostic.length!),
    },
    message: ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
    category: ts.DiagnosticCategory.Error,
    code: diagnostic.code,
  }));
}

// What a script may not write, though TypeScript would read it.
function refusals(
  ts: typeof import("typescript"),
  script: ClientScript,
  bindings: BindingResolution,
): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];
  const refuse = (node: ts.Node, message: string): void => {
    diagnostics.push({
      range: script.toSourceRange(node),
      message,
      category: ts.DiagnosticCategory.Error,
      code: 0,
    });
  };
  const visit = (node: ts.Node): void => {
    const name =
      (ts.isVariableDeclaration(node) ||
        ts.isBindingElement(node) ||
        ts.isParameter(node) ||
        ts.isFunctionDeclaration(node) ||
        ts.isClassDeclaration(node)) &&
      node.name !== undefined &&
      ts.isIdentifier(node.name)
        ? node.name
        : undefined;
    if (name !== undefined) {
      // `$`-prefixed names splice host bindings, so a client script can't
      // declare one: the declaration would shadow the shorthand.
      if (name.text.startsWith("$")) {
        refuse(
          name,
          "`$`-prefixed names are reserved for unbraced splices in a `cs` " +
            "client script.",
        );
      } else {
        // Checked here rather than left to TypeScript: the virtual code binds
        // renamed names, so its strict-mode checks never see these, and
        // without strict mode it wouldn't check them at all.
        const reason = strictReason(name.text);
        if (reason !== null) {
          refuse(
            name,
            `\`${name.text}\` is not allowed as a ${
              ts.isParameter(node) ? "parameter" : "variable declaration"
            } name: ${reason}.`,
          );
        }
      }
    }
    // `require` is the client's wherever it's written, which is what lets a
    // compiled script's dependencies be read off its code.
    const declared =
      ts.isFunctionExpression(node) || ts.isClassExpression(node)
        ? node.name
        : name;
    if (declared?.text === "require") {
      refuse(
        declared,
        "A `cs` client script can't declare `require`: it's what gives it " +
          "the app's packages. Use another name.",
      );
    }
    // A component tag is the script's own or a host value spliced, `<$Card>`:
    // the virtual code is checked in the host file, where an unmarked `<Card>`
    // would quietly read the host's.
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      // What the tag starts with: `Card`, or `ui` in `<ui.Card>`.
      const root = tagRoot(ts, node.tagName);
      const written = node.tagName.getText(script.fileWithPlaceholders);
      if (root?.text.startsWith("$0splice")) {
        refuse(
          root,
          "A tag splices a host value by its name, e.g. `<$Card>`, not " +
            "with `${…}`.",
        );
      } else if (
        root !== undefined &&
        !root.text.startsWith("$") &&
        // a name alone is a component's where it starts uppercase; a member
        // of anything is one
        (root !== node.tagName || isComponentTag(root.text)) &&
        !bindings.has(root)
      ) {
        refuse(
          root,
          `\`<${written}>\` names nothing this script declares. Import it in ` +
            "the file's prelude if it's a package's. A host value used as a " +
            `tag is spliced: \`<$${written}>\`.`,
        );
      }
    }
    // Hermes can't parse it, so a phone would refuse the whole bundle.
    if (node.kind === ts.SyntaxKind.ImportKeyword) {
      refuse(
        node.parent,
        "A `cs` client script can't use `import()`: React Native can't run " +
          "it. For one of the app's packages, use `require`, e.g. " +
          'require("react-native").',
      );
    }
    // Left to TypeScript, Node's types would make it `any`.
    if (
      readsRequire(ts, node) &&
      requiredPackage(ts, node.parent) === undefined
    ) {
      refuse(
        node,
        "`require` takes a package's name, written out, e.g. " +
          'require("react-native").',
      );
    }
    // A script is code as written, not a string the host's template escapes:
    // a regex's `\\d` is a backslash and a `d`. Warned, not refused: that's
    // occasionally what's meant.
    if (ts.isRegularExpressionLiteral(node)) {
      const [doubled, letter] = /\\\\([A-Za-z])/.exec(node.text) ?? [];
      if (doubled !== undefined) {
        diagnostics.push({
          range: script.toSourceRange(node),
          message:
            `\`${doubled}\` in this regex matches a backslash and \`${letter}\`. ` +
            "A `cs` client script is code as written, not a string, so " +
            `write \`\\${letter}\`.`,
          category: ts.DiagnosticCategory.Warning,
          code: 0,
        });
      }
    }
    node.forEachChild(visit);
  };
  visit(script.fileWithPlaceholders);
  // A `$`-prefixed host binding has no shorthand: `$$x` stacks sigils
  // unreadably, so it splices braced.
  for (const splice of Object.values(script.splices)) {
    if (splice.kind === "unbraced" && splice.expression.text.startsWith("$")) {
      for (const ref of splice.refs) {
        refuse(
          ref,
          `Can't splice \`${splice.expression.text}\` unbraced: a ` +
            "`$`-prefixed host binding splices with braces, e.g. " +
            `\`\${${splice.expression.text}}\`.`,
        );
      }
    }
  }
  return diagnostics;
}

// Why strict mode forbids binding a name, or null where it doesn't.
function strictReason(name: string): string | null {
  switch (name) {
    case "eval":
    case "arguments":
      return "strict mode forbids binding it";
    case "let":
    case "static":
    case "yield":
    case "implements":
    case "interface":
    case "package":
    case "private":
    case "protected":
    case "public":
      return "it is reserved in strict mode";
    case "await":
      return "it is reserved in module code";
    default:
      return null;
  }
}

// A file's parse errors. Internal to TypeScript, which reports them only
// through a program; a script has no program of its own.
export function parseDiagnostics(
  file: ts.SourceFile,
): readonly ts.Diagnostic[] {
  return (file as unknown as { parseDiagnostics: ts.Diagnostic[] })
    .parseDiagnostics;
}

// A script's imports, wherever they stand: in a function too, where they
// aren't JavaScript but TypeScript parses them.
function importsIn(
  ts: typeof import("typescript"),
  file: ts.SourceFile,
): ts.ImportDeclaration[] {
  const imports: ts.ImportDeclaration[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node)) {
      imports.push(node);
    } else {
      ts.forEachChild(node, visit);
    }
  };
  visit(file);
  return imports;
}
