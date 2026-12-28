import { prelude, runtime } from "@backtickjs/core";

const cs = prelude`
  import { useRoute } from "@react-navigation/native";
  import { type ReactNode, use } from "react";
`;

// Outside React: a component that suspends on its first render loses its state.
// Keyed by route, so each screen's request is freed when it closes.
const screens = cs`new WeakMap<object, Promise<ReactNode>>()`;

export const FetchedScreen = cs`(props: { src: string }) => {
  const route = useRoute();
  if (!$screens.has(route)) {
    $screens.set(route, $runtime.load<ReactNode>(props.src));
  }
  return use($screens.get(route)!);
}`;
