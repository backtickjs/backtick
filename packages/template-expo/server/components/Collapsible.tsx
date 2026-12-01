import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { SymbolView } from "expo-symbols" with { backtick: "client" };
import { useState } from "react" with { backtick: "client" };
import { Pressable, StyleSheet, View } from "react-native" with {
  backtick: "client",
};
import Animated, { FadeIn } from "react-native-reanimated" with {
  backtick: "client",
};
import { Spacing } from "../constants/theme.js";
import { useTheme } from "../hooks/useTheme.js";
import { ThemedText } from "./ThemedText.js";
import { ThemedView } from "./ThemedView.js";

const styles = cs`$StyleSheet.create({
  heading: { flexDirection: "row", alignItems: "center", gap: $Spacing.two },
  pressedHeading: { opacity: 0.7 },
  button: {
    width: $Spacing.four,
    height: $Spacing.four,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    marginTop: $Spacing.three,
    borderRadius: $Spacing.three,
    marginLeft: $Spacing.four,
    padding: $Spacing.four,
  },
})`;

// A section of the explore screen that opens when tapped.
export const Collapsible = cs`(props: {
  title: string;
  children: ReactNode;
}) => {
  const [open, setOpen] = $useState(false);
  const theme = $useTheme();
  return (
    <$View>
      <$Pressable
        style={({ pressed }) => [
          $styles.heading,
          pressed && $styles.pressedHeading,
        ]}
        onPress={() => setOpen(!open)}
      >
        <$ThemedView type="backgroundElement" style={$styles.button}>
          <$SymbolView
            name={{
              ios: "chevron.right",
              android: "chevron_right",
              web: "chevron_right",
            }}
            size={14}
            weight="bold"
            tintColor={theme.text}
            style={{ transform: [{ rotate: open ? "-90deg" : "90deg" }] }}
          />
        </$ThemedView>
        <$ThemedText type="small">{props.title}</$ThemedText>
      </$Pressable>
      {open ? (
        <$Animated.View entering={$FadeIn.duration(200)}>
          <$ThemedView type="backgroundElement" style={$styles.content}>
            {props.children}
          </$ThemedView>
        </$Animated.View>
      ) : null}
    </$View>
  );
}`;
