import { cs } from "@backtickjs/core";
import { createRequire } from "node:module";
import { Image } from "expo-image" with { backtick: "client" };
import { StyleSheet, useColorScheme, View } from "react-native" with {
  backtick: "client",
};
import { Spacing } from "../constants/theme.js";
import { ThemedText } from "./ThemedText.js";

// Expo's version, read on the server.
const expo: { version: string } = createRequire(import.meta.url)(
  "expo/package.json",
);

const styles = cs`$StyleSheet.create({
  container: {
    padding: $Spacing.five,
    alignItems: "center",
    gap: $Spacing.two,
  },
  versionText: { textAlign: "center" },
  badgeImage: { width: 123, aspectRatio: 123 / 24 },
})`;

// Expo's version and badge, at the bottom of each screen on web.
export const WebBadge = cs`(props: { origin: string }) => {
  const dark = $useColorScheme() === "dark";
  const badge = dark
    ? "/assets/expo-badge-white.png"
    : "/assets/expo-badge.png";
  return (
    <$View style={$styles.container}>
      <$ThemedText
        type="code"
        themeColor="textSecondary"
        style={$styles.versionText}
      >
        v{$expo.version}
      </$ThemedText>
      <$Image
        source={{ uri: props.origin + badge }}
        style={$styles.badgeImage}
      />
    </$View>
  );
}`;
