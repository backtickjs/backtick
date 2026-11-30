import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { View } from "react-native" with { backtick: "client" };
import type { ThemeColor } from "../constants/theme.js";
import { useTheme } from "../hooks/useTheme.js";

export const ThemedView = cs`(props: {
  type?: ThemeColor;
  style?: object;
  children?: ReactNode;
}) => {
  const theme = $useTheme();
  return (
    <$View
      style={[
        { backgroundColor: theme[props.type ?? "background"] },
        props.style,
      ]}
    >
      {props.children}
    </$View>
  );
}`;
