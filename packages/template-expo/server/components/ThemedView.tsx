import { prelude } from "@backtickjs/core";
import { useColors } from "../colors.js";

const cs = prelude`
  import type { ReactNode } from "react";
  import { View } from "react-native";
`;

// A view with the phone's light or dark background.
export const ThemedView = cs`(props: {
  type?: "background" | "backgroundElement";
  style?: object;
  children?: ReactNode;
}) => {
  const colors = $useColors();
  return (
    <View
      style={[
        { backgroundColor: colors[props.type ?? "background"] },
        props.style,
      ]}
    >
      {props.children}
    </View>
  );
}`;
