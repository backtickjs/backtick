import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { StyleSheet, Text, useColorScheme, View } from "react-native" with {
  backtick: "client",
};

// The app's colors in light and dark mode, as Expo's template has them.
export const Colors = {
  light: {
    text: "#000000",
    textSecondary: "#60646C",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    tint: "#208AEF",
  },
  dark: {
    text: "#ffffff",
    textSecondary: "#B0B4BA",
    background: "#000000",
    backgroundElement: "#212225",
    tint: "#3C9FFE",
  },
};

// The colors for the phone's light or dark mode.
export const useColors = cs`() =>
  $Colors[$useColorScheme() === "dark" ? "dark" : "light"]`;

const text = cs`$StyleSheet.create({
  default: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
  title: { fontSize: 44, lineHeight: 50, fontWeight: 700 },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: 700 },
  small: { fontSize: 14, lineHeight: 20, fontWeight: 500 },
  code: { fontFamily: "monospace", fontSize: 12, fontWeight: 500 },
})`;

export const ThemedText = cs`(props: {
  type?: "default" | "title" | "heading" | "small" | "code";
  color?: "text" | "textSecondary" | "tint";
  style?: object;
  children: ReactNode;
}) => {
  const colors = $useColors();
  return (
    <$Text
      style={[
        { color: colors[props.color ?? "text"] },
        $text[props.type ?? "default"],
        props.style,
      ]}
    >
      {props.children}
    </$Text>
  );
}`;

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
