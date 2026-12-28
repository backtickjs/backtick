import { prelude } from "@backtickjs/core";
import { useColors } from "../colors.js";

const cs = prelude`
  import type { ReactNode } from "react";
  import { StyleSheet, Text } from "react-native";
`;

const styles = cs`StyleSheet.create({
  default: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
  title: { fontSize: 44, lineHeight: 50, fontWeight: 700 },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: 700 },
  small: { fontSize: 14, lineHeight: 20, fontWeight: 500 },
  code: { fontFamily: "monospace", fontSize: 12, fontWeight: 500 },
})`;

// Text in one of the app's styles, in the phone's light or dark colors.
export const ThemedText = cs`(props: {
  type?: "default" | "title" | "heading" | "small" | "code";
  color?: "text" | "textSecondary" | "tint";
  style?: object;
  children: ReactNode;
}) => {
  const colors = $useColors();
  return (
    <Text
      style={[
        { color: colors[props.color ?? "text"] },
        $styles[props.type ?? "default"],
        props.style,
      ]}
    >
      {props.children}
    </Text>
  );
}`;
