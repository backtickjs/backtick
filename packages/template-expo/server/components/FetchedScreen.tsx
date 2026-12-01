import { cs, runtime } from "@backtickjs/core";
import { useRoute } from "@react-navigation/native" with { backtick: "client" };
import { use, type ReactNode } from "react" with { backtick: "client" };

// Outside React: a component that suspends on its first render loses its state.
// Keyed by route, so each screen's request is freed when it closes.
const screens = cs`new WeakMap<object, Promise<ReactNode>>()`;

export const FetchedScreen = cs`(props: { src: string }) => {
  const route = $useRoute();
  if (!$screens.has(route)) {
    $screens.set(route, $runtime.load<ReactNode>(props.src));
  }
  return $use($screens.get(route)!);
}`;
