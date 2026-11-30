import { cs } from "@backtickjs/core";
import { createRequire } from "node:module";
import { Image } from "expo-image" with { backtick: "client" };
import { SymbolView } from "expo-symbols" with { backtick: "client" };
import { openBrowserAsync } from "expo-web-browser" with { backtick: "client" };
import { useState, type ReactNode } from "react" with { backtick: "client" };
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native" with { backtick: "client" };
import Animated, {
  Easing,
  FadeIn,
  Keyframe,
} from "react-native-reanimated" with { backtick: "client" };
import { mono, Spacing, useTheme, type ThemeColor } from "./theme.js";

// Expo's version, read on the server, for the badge on web.
const expo: { version: string } = createRequire(import.meta.url)(
  "expo/package.json",
);

const text = cs`$StyleSheet.create({
  default: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
  title: { fontSize: 48, lineHeight: 52, fontWeight: 600 },
  subtitle: { fontSize: 32, lineHeight: 44, fontWeight: 600 },
  small: { fontSize: 14, lineHeight: 20, fontWeight: 500 },
  smallBold: { fontSize: 14, lineHeight: 20, fontWeight: 700 },
  link: { fontSize: 14, lineHeight: 30 },
  linkPrimary: { fontSize: 14, lineHeight: 30, color: "#3c87f7" },
  code: { fontFamily: $mono, fontSize: 12, fontWeight: 500 },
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
        $text[props.type ?? "default"],
        props.style,
      ]}
    >
      {props.children}
    </$Text>
  );
}`;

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

// A row of the home screen's card: what to do, and where.
export const HintRow = cs`(props: { title: string; hint: ReactNode }) => (
  <$View style={{ flexDirection: "row", justifyContent: "space-between" }}>
    <$ThemedText type="small">{props.title}</$ThemedText>
    <$ThemedView
      type="backgroundSelected"
      style={{
        borderRadius: $Spacing.two,
        paddingVertical: $Spacing.half,
        paddingHorizontal: $Spacing.two,
      }}
    >
      <$ThemedText themeColor="textSecondary">{props.hint}</$ThemedText>
    </$ThemedView>
  </$View>
)`;

// Opens a page in the in-app browser.
export const ExternalLink = cs`(props: {
  href: string;
  children: ReactNode;
}) => (
  <$Pressable
    style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
    onPress={() => $openBrowserAsync(props.href)}
  >
    {props.children}
  </$Pressable>
)`;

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
          { flexDirection: "row", alignItems: "center", gap: $Spacing.two },
          pressed ? { opacity: 0.7 } : null,
        ]}
        onPress={() => setOpen(!open)}
      >
        <$ThemedView
          type="backgroundElement"
          style={{
            width: $Spacing.four,
            height: $Spacing.four,
            borderRadius: 12,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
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
          <$ThemedView
            type="backgroundElement"
            style={{
              marginTop: $Spacing.three,
              borderRadius: $Spacing.three,
              marginLeft: $Spacing.four,
              padding: $Spacing.four,
            }}
          >
            {props.children}
          </$ThemedView>
        </$Animated.View>
      ) : null}
    </$View>
  );
}`;

// Expo's version and badge, at the bottom of each screen on web.
export const WebBadge = cs`(props: { origin: string }) => {
  const dark = $useColorScheme() === "dark";
  return (
    <$View
      style={{
        padding: $Spacing.five,
        alignItems: "center",
        gap: $Spacing.two,
      }}
    >
      <$ThemedText
        type="code"
        themeColor="textSecondary"
        style={{ textAlign: "center" }}
      >
        {"v" + $expo.version}
      </$ThemedText>
      <$Image
        source={{
          uri:
            props.origin +
            (dark ? "/assets/expo-badge-white.png" : "/assets/expo-badge.png"),
        }}
        style={{ width: 123, aspectRatio: 123 / 24 }}
      />
    </$View>
  );
}`;

// Expo's logo, growing into place on a blue tile, with a slowly turning glow.
const grow = cs`new $Keyframe({
  0: { transform: [{ scale: 5 }] },
  100: { transform: [{ scale: 1 }], easing: $Easing.elastic(0.7) },
})`;
const appear = cs`new $Keyframe({
  0: { transform: [{ scale: 1.3 }], opacity: 0 },
  40: { transform: [{ scale: 1.3 }], opacity: 0, easing: $Easing.elastic(0.7) },
  100: { transform: [{ scale: 1 }], opacity: 1, easing: $Easing.elastic(0.7) },
})`;
const turn = cs`new $Keyframe({
  0: { transform: [{ rotateZ: "0deg" }] },
  100: { transform: [{ rotateZ: "7200deg" }] },
})`;

export const AnimatedIcon = cs`(props: { origin: string }) => (
  <$View
    style={{
      justifyContent: "center",
      alignItems: "center",
      width: 128,
      height: 128,
      zIndex: 100,
    }}
  >
    <$Animated.View
      entering={$turn.duration(4 * 60 * 1000)}
      style={{ width: 201, height: 201, position: "absolute" }}
    >
      <$Image
        source={{ uri: props.origin + "/assets/logo-glow.png" }}
        style={{ width: 201, height: 201 }}
      />
    </$Animated.View>
    <$Animated.View
      entering={$grow.duration(600)}
      style={{
        borderRadius: 40,
        experimental_backgroundImage:
          "linear-gradient(180deg, #3C9FFE, #0274DF)",
        width: 128,
        height: 128,
        position: "absolute",
      }}
    />
    <$Animated.View
      entering={$appear.duration(600)}
      style={{ justifyContent: "center", alignItems: "center" }}
    >
      <$Image
        source={{ uri: props.origin + "/assets/expo-logo.png" }}
        style={{ width: 76, height: 71 }}
      />
    </$Animated.View>
  </$View>
)`;
