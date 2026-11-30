import { cs, runtime } from "@backtickjs/core";

// Fetches a bundle from the server and runs it, as client/load-bundle.ts does:
// its value, whether a screen, a component or any other value.
export const loadBundle = cs`<T,>(url: string): Promise<Awaited<T>> =>
  $runtime
    .fetch<T>(url)
    .then((response) => response.text())
    .then((bundle) => $runtime.exec(bundle))`;
