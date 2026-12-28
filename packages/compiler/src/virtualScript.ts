import type ts from "typescript";
import type { CodeInformation } from "./CodeInformation.js";
import type { ClientScript, Splice } from "./parseFile.js";
import type { RewrittenFile } from "./rewriteFile.js";
import { append, type Segment } from "./segmentsToString.js";
import { inTypePosition } from "./inTypePosition.js";
import { requiredPackage } from "./requires.js";
import { tagRoot } from "./tagRoot.js";
import { mangle } from "./unmangle.js";

// What the editor reads through a wrapper the virtual code adds: nothing.
const WRAPPER: CodeInformation = { semantic: false, navigation: false };
// What it reads through a name the virtual code adds over a span of the
// script: only what is reported there. Hover and navigation stay with the
// script's own names inside it.
const REPORTED: CodeInformation = { semantic: false, navigation: false };
// A host tag's name, written as a value: everything but its color, which stays
// the tag's, as JSX colors it.
const TAG_NAME: CodeInformation = {
  semantic: { shouldHighlight: () => false },
};

// `require`, typed by a function of ours: hover shows it, but its definition
// isn't where the script's `require` is from.
const REQUIRE: CodeInformation = { semantic: true, navigation: false };

/**
 * A script as the typechecker reads it: its text as written, wrapped in
 * `cs.lift(0 || (() => …)())`, with names edited only where they mean
 * something else on the client. Everything else, types included, is
 * TypeScript's to read as written. Each piece maps back to the text it came
 * from; what the wrapper adds maps to no editor feature.
 */
export function virtualScript(
  ts: typeof import("typescript"),
  script: ClientScript,
  { bindings, hostReferences }: RewrittenFile,
  renderSplice: (splice: Splice) => Segment[],
): Segment[] {
  const file = script.fileWithPlaceholders;
  const text = script.textWithPlaceholders;
  const out: Segment[] = [];

  const verbatim = (from: number, to: number): void => {
    if (to > from) {
      out.push([
        text.slice(from, to),
        undefined,
        script.toSourceOffset(from),
        to - from,
      ]);
    }
  };
  const mapped = (
    written: string,
    node: ts.Node,
    data?: CodeInformation,
  ): void => {
    const { start, end } = script.toSourceRange(node);
    out.push(
      data === undefined
        ? [written, undefined, start, end - start]
        : [written, undefined, start, end - start, data],
    );
  };
  // Text the virtual code adds, reported at `at` in the host file if at all.
  const added = (written: string, at?: number, data = WRAPPER): void => {
    out.push(at === undefined ? written : [written, undefined, at, 0, data]);
  };

  const emit = (node: ts.Node, from = node.getStart(file)): void => {
    if (ts.isIdentifier(node)) {
      identifier(node);
      return;
    }
    if (
      (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) &&
      isHostTag(node)
    ) {
      hostTag(node);
      return;
    }
    // `require("x")` as `cs.require<typeof import("x")>("x")`, the name in the
    // type mapped to the one written, so a missing package is reported
    // there, and its definition is the package's.
    const required = requiredPackage(ts, node);
    if (required !== undefined) {
      const { expression } = node as ts.CallExpression;
      added("cs.");
      mapped("require", expression, REQUIRE);
      added("<typeof import(");
      mapped(required.getText(file), required);
      added(")>");
      verbatim(expression.getEnd(), node.getEnd());
      return;
    }
    const children = node.getChildren(file);
    if (children.length === 0) {
      verbatim(from, node.getEnd());
      return;
    }
    let at = from;
    for (const child of children) {
      if (child.getEnd() <= at) {
        continue;
      }
      verbatim(at, child.getStart(file));
      emit(child);
      at = child.getEnd();
    }
    verbatim(at, node.getEnd());
  };

  // The splice an identifier is, if it's one.
  const spliceAt = (node: ts.Identifier): Splice | undefined =>
    Object.values(script.splices).find((splice) => splice.refs.includes(node));

  const identifier = (node: ts.Identifier): void => {
    // A type is read as written, but for the prelude's, renamed below.
    if (inTypePosition(ts, node) && !bindings.has(node)) {
      verbatim(node.getStart(file), node.getEnd());
      return;
    }
    // A splice, as the host value the client is handed: `$x` as
    // `cs.splice((x))`, `${…}` as `cs.splice(…)` around the host code.
    const splice = spliceAt(node);
    if (splice !== undefined) {
      // Parenthesized whole, so what it stands in reads it as one value: in
      // `new $Animated.Value(0)`, `new` takes `$Animated.Value`, not the call.
      const range = script.toSourceRange(node);
      if (splice.kind === "braced") {
        added("(cs.splice(", splice.expression.getStart(script.sourceFile));
        append(out, renderSplice(splice));
        added("))", splice.expression.getEnd());
      } else {
        // The name parenthesized too, as 1-char padding: `(count)` against
        // `$count` starts the name where it follows the sigil, so a
        // completion's replacement span round-trips to the bare name.
        added("(cs.splice(", range.start);
        mapped(`(${splice.expression.text})`, node);
        added("))", range.end);
      }
      return;
    }
    const parent = node.parent;
    const shorthand =
      (ts.isShorthandPropertyAssignment(parent) && parent.name === node) ||
      (ts.isBindingElement(parent) &&
        parent.name === node &&
        parent.propertyName === undefined &&
        parent.dotDotDotToken === undefined &&
        ts.isObjectBindingPattern(parent.parent));
    // The script's own binding, renamed (`x` to `__cs_x`) so it can't hide a
    // host binding a splice names; a shorthand keeps its key (`x: __cs_x`).
    // HACK: a host reference is renamed the same way. `__cs_x` is declared
    // nowhere, so TypeScript reports "Cannot find name '__cs_x'", which
    // `unmangle` turns into "Cannot find name 'x'": true of the client, and
    // the nearest TypeScript gets to "splice it".
    if (bindings.has(node) || hostReferences.has(node)) {
      if (shorthand) {
        mapped(node.text, node);
        added(": ");
      }
      mapped(mangle(node.text), node);
      return;
    }
    // A name nothing declares is the client's global, as written: one declared
    // with `const` or `let`, as React Native's `__DEV__` is, is no property of
    // `typeof globalThis`, so only its bare name reads it.
    verbatim(node.getStart(file), node.getEnd());
  };

  // A tag that splices a host value, `<$Card>`, which the client is handed
  // as a component.
  const isHostTag = (
    node: ts.JsxElement | ts.JsxSelfClosingElement,
  ): boolean => {
    const root = tagRoot(
      ts,
      ts.isJsxElement(node) ? node.openingElement.tagName : node.tagName,
    );
    return root !== undefined && spliceAt(root) !== undefined;
  };

  // A host tag is checked as JSX, as a tag is anywhere: on a parameter the
  // host value is handed to, `(($Card) => <$Card …>…</$Card>)(cs.splice((Card)))`.
  // JSX then checks it however the component is declared (a class, generic,
  // overloaded) and allows what the framework allows on any tag (React's
  // `key`). Its props and children are written as they were. The parameter
  // takes the tag's written name, which a script can't otherwise bind, so an
  // error about the tag names it as written, and is reported there; the name
  // itself is read through `(Card)`, mapped to it, so definition, rename and
  // references reach the host binding. Where the tag closes, `void (Card)`
  // beside it does the same for the closing tag's name.
  const hostTag = (node: ts.JsxElement | ts.JsxSelfClosingElement): void => {
    const opening = ts.isJsxElement(node) ? node.openingElement : node;
    const tagName = opening.tagName;
    // What the tag starts with, `$Card`, or `$Animated` in `<$Animated.View>`:
    // the splice. The rest, `.View`, is written as it was.
    const root = tagRoot(ts, tagName)!;
    const tag = script.toSourceRange(root);
    // The binding's name, parenthesized over its `$` as an unbraced splice is.
    const name = `(${(spliceAt(root)!.expression as ts.Identifier).text})`;
    // Where JSX stands, an expression is written in braces: a child of an
    // element or fragment, or an attribute's value.
    const parent = node.parent;
    const braced =
      ts.isJsxAttribute(parent) ||
      ts.isJsxElement(parent) ||
      ts.isJsxFragment(parent);
    if (braced) {
      added("{");
    }
    const closing = ts.isJsxElement(node)
      ? tagRoot(ts, node.closingElement.tagName)!
      : undefined;
    if (closing !== undefined) {
      added("(void ");
      mapped(name, closing, TAG_NAME);
      added(", ");
    }
    added(`((${root.text}) => <`);
    mapped(root.text, root, REPORTED);
    verbatim(root.getEnd(), tagName.getEnd());
    // Its attributes and the opening's end, as written. What stands between
    // the name and the first attribute maps to nothing: the end of the name is
    // the name's, not the attribute's.
    let at = tagName.getEnd();
    for (const [index, attribute] of opening.attributes.properties.entries()) {
      if (index === 0) {
        added(text.slice(at, attribute.getStart(file)));
      } else {
        verbatim(at, attribute.getStart(file));
      }
      emit(attribute);
      at = attribute.getEnd();
    }
    if (opening.attributes.properties.length === 0) {
      added(text.slice(at, opening.getEnd()));
    } else {
      verbatim(at, opening.getEnd());
    }
    if (ts.isJsxElement(node)) {
      at = opening.getEnd();
      for (const child of node.children) {
        verbatim(at, child.getStart(file));
        emit(child);
        at = child.getEnd();
      }
      verbatim(at, node.closingElement.getStart(file));
      added("</");
      mapped(root.text, closing!, REPORTED);
      verbatim(closing!.getEnd(), node.closingElement.tagName.getEnd());
      added(">");
    }
    added(")(cs.splice(", tag.start);
    mapped(name, tagName, TAG_NAME);
    added("))", tag.end);
    if (ts.isJsxElement(node)) {
      added(")");
    }
    if (braced) {
      added("}");
    }
  };

  // The wrapper, mapped to `cs\`` and the closing backtick, so it meets the
  // script where the script starts and ends. Called at once, so a splice is
  // read where the `cs` line is; behind `0 ||`, which TypeScript can't rule
  // out, so a script that throws leaves the host code after it reachable.
  const tag = script.sourceNode.getStart(script.sourceFile);
  const opened = script.sourceNode.template.getStart(script.sourceFile) + 1;
  const closed = script.sourceNode.getEnd() - 1;
  out.push(["cs.lift(0 || (() => ", undefined, tag, opened - tag, WRAPPER]);
  emit(file, 0);
  out.push([")())", undefined, closed, 1, WRAPPER]);
  return out;
}
