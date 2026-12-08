export type { SourceMapping } from "./buildMappings.js";
export type { CodeInformation } from "./CodeInformation.js";
export type { Diagnostic } from "./diagnostics.js";
export type { EmittedScript } from "./emitScript.js";
export { emitScripts, type EmittedScriptAt } from "./emitScripts.js";
export { flattenScripts } from "./flattenScripts.js";
export type { ClientScript, ParsedFile, Splice } from "./parseFile.js";
export { parseSourceFile, parseSourceText } from "./parseFile.js";
export { type ResolvedParam, resolveBindings } from "./resolveBindings.js";
export type { Plugin, Plugins } from "./compileScript.js";
export {
  type CompileModuleOptions,
  compileModule,
  pluginsFrom,
} from "./compileModule.js";
export { type TransformOptions, transform } from "./transform.js";
export { type TranspileOptions, transpile } from "./transpile.js";
export { mangle, unmangle } from "./unmangle.js";
export type { Virtualized } from "./virtualize.js";
export { virtualize } from "./virtualize.js";
