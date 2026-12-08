import type { TransformHook } from "@backtickjs/core";
import react from "@backtickjs/jsx-react/plugin";

/**
 * React's JSX transform as a build's plugin, as `@backtickjs/jsx-react` has
 * it: React Native's scripts compile as React's do.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-react-native/plugin"] }`.
 */
export default function reactNative(): TransformHook {
  return react();
}
