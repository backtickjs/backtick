import type { Plugin } from "@backtickjs/core";
import { reactPlugin } from "@backtickjs/jsx-react/plugin";

/**
 * React's JSX transform as a build's plugin, as `@backtickjs/jsx-react` has
 * it: React Native's scripts compile as React's do, and its host files' JSX
 * as calls of this package's `jsx`.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-react-native/plugin"] }`.
 */
export default function reactNative(): Plugin {
  return reactPlugin("@backtickjs/jsx-react-native");
}
