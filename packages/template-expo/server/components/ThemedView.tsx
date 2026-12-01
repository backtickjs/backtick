import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { useColors } from "../colors.js";
import { View } from "react-native" with { backtick: "client" };

// A view with the phone's light or dark background.
export const ThemedView = cs`(props: {
  type?: "background" | "backgroundElement";
  style?: object;
  children?: ReactNode;
}) => {
  const colors = $useColors();
  return (
    <$View
      style={[
        { backgroundColor: colors[props.type ?? "background"] },
        props.style,
      ]}
    >
      {props.children}
    </$View>
  );
}`;
