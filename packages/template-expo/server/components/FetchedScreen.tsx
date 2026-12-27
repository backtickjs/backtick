import { cs, runtime } from "@backtickjs/core";
import type { ReactNode } from "react";

const Navigation = cs`require("@react-navigation/native")`;
const React = cs`require("react")`;

// Outside React: a component that suspends on its first render loses its state.
// Keyed by route, so each screen's request is freed when it closes.
const screens = cs`new WeakMap<object, Promise<ReactNode>>()`;

export const FetchedScreen = cs`(props: { src: string }) => {
  const route = $Navigation.useRoute();
  if (!$screens.has(route)) {
    $screens.set(route, $runtime.load<ReactNode>(props.src));
  }
  return $React.use($screens.get(route)!);
}`;
