/**
 * Backtick.js: the `cs` tag, what a host may hand a client, and what a template
 * compiles to.
 */

// The tag, and how a host language spells a script standing in for a value;
// a script as one value for the bundle.
export { cs } from "./cs.js";
export { isClientValue, type Client } from "./Client.js";

// What a host may hand a client: data, a script, or an export of a module the
// client provides.
export type { Spliceable, SplicesAs, Spliced } from "./Spliceable.js";
export {
  createImport,
  isClientImport,
  type ClientImport,
} from "./ClientImport.js";
export type { ClientModule } from "./ClientModule.js";
// A bundle's code, typed by what it runs to, and, in a script, executing
// another as this one was. The one an app starts from is run by a runtime.
export type { Bundle, BundleResponse } from "./Bundle.js";
export { runtime, isClientRuntime, type ClientRuntime } from "./runtime.js";
// What runs an app's bundles, with the modules it provides.
export {
  createRuntime,
  type Runtime,
  type RuntimeOptions,
} from "./createRuntime.js";

// A drawing as a host builds one: what a JSX package's runtime makes, and
// what the bundler expands.
export {
  createJsxElement,
  isJsxElement,
  type JsxElement,
  type JsxElementOf,
  type ServerComponent,
} from "./JsxElement.js";

// What a template compiles to: the compiler writes one and the bundler reads
// it, so the shape is neither end's.
export {
  create,
  type ScriptModule,
  type ClientScript,
  isClientScript,
  type Param,
} from "./ClientScript.js";

// What a framework's plugin compiles with: the plugin makes it, the compiler
// runs it.
export type { Plugin } from "./Plugin.js";
export type { TransformHook } from "./TransformHook.js";
