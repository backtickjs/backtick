import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native" with { backtick: "client" };
import { Fonts, type ThemeColor } from "../constants/theme.js";
import { useTheme } from "../hooks/useTheme.js";

const styles = cs`$StyleSheet.create({
  default: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
  title: { fontSize: 48, lineHeight: 52, fontWeight: 600 },
  subtitle: { fontSize: 32, lineHeight: 44, fontWeight: 600 },
  small: { fontSize: 14, lineHeight: 20, fontWeight: 500 },
  smallBold: { fontSize: 14, lineHeight: 20, fontWeight: 700 },
  link: { fontSize: 14, lineHeight: 30 },
  linkPrimary: { fontSize: 14, lineHeight: 30, color: "#3c87f7" },
  code: { fontFamily: $Fonts.mono, fontSize: 12, fontWeight: 500 },
})`;

export const ThemedText = cs`(props: {
  type?:
    | "default"
    | "title"
    | "subtitle"
    | "small"
    | "smallBold"
    | "link"
    | "linkPrimary"
    | "code";
  themeColor?: ThemeColor;
  style?: object;
  children: ReactNode;
}) => {
  const theme = $useTheme();
  return (
    <$Text
      style={[
        { color: theme[props.themeColor ?? "text"] },
        $styles[props.type ?? "default"],
        props.style,
      ]}
    >
      {props.children}
    </$Text>
  );
}`;
