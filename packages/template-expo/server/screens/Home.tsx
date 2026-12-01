// Server and client code share this file. Server imports, as usual:
import { cs } from "@backtickjs/core";
import { useColors } from "../colors.js";
import { ThemedText } from "../components/ThemedText.js";
import { ThemedView } from "../components/ThemedView.js";

// Client imports. Use them only inside client scripts, cs`…`, spliced in with $:
import { Link, StackActions } from "@react-navigation/native" with {
  backtick: "client",
};
import * as SplashScreen from "expo-splash-screen" with { backtick: "client" };
import { useState } from "react" with { backtick: "client" };
import { Image, Pressable, StyleSheet, View } from "react-native" with {
  backtick: "client",
};
import { SafeAreaView } from "react-native-safe-area-context" with {
  backtick: "client",
};

// A client value: made once, on the client.
const styles = cs`$StyleSheet.create({
  screen: { flex: 1, padding: 24, gap: 16, justifyContent: "center" },
  logo: { width: 72, height: 72, marginBottom: 12 },
  glow: {
    position: "absolute",
    inset: 0,
    borderRadius: 18,
    backgroundColor: "#181818",
    boxShadow: "0 0 48px 6px rgba(32, 138, 239, 0.45)",
  },
  logoImage: { width: 72, height: 72, borderRadius: 18 },
  label: { textTransform: "uppercase", marginTop: 24 },
  card: { padding: 20, gap: 20, borderRadius: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 999 },
  pressed: { transform: [{ scale: 0.94 }], opacity: 0.85 },
})`;

// A client component: it runs on the client, like any React Native component.
const Counter = cs`() => {
  const [count, setCount] = $useState(0);
  const colors = $useColors();
  return (
    <$Pressable
      style={({ pressed }) => [
        $styles.button,
        { backgroundColor: colors.tint },
        pressed && $styles.pressed,
      ]}
      onPress={() => setCount(count + 1)}
    >
      <$ThemedText type="small" style={{ color: "white" }}>
        Tapped {count} {count === 1 ? "time" : "times"}
      </$ThemedText>
    </$Pressable>
  );
}`;

// A server component: it runs on your server for each request. Once laid out,
// it hides the splash screen.
export function Home({ origin }: { origin: string }) {
  return cs`(
    <$ThemedView style={{ flex: 1 }}>
      <$SafeAreaView
        style={$styles.screen}
        onLayout={() => $SplashScreen.hide()}
      >
        <$View style={$styles.logo}>
          <$View style={$styles.glow} />
          <$Image
            source={{ uri: $origin + "/assets/logo.png" }}
            style={$styles.logoImage}
          />
        </$View>
        <$ThemedText type="title">
          Welcome to{" "}
          <$ThemedText type="title" color="tint">
            Backtick.js
          </$ThemedText>
        </$ThemedText>
        <$ThemedText color="textSecondary">
          Every screen in this app comes from your server.
        </$ThemedText>
        <$ThemedText type="code" color="textSecondary" style={$styles.label}>
          Get started
        </$ThemedText>
        <$ThemedView type="backgroundElement" style={$styles.card}>
          <$View style={$styles.row}>
            <$ThemedText type="small">Try editing</$ThemedText>
            <$ThemedText type="code">server/screens/Home.tsx</$ThemedText>
          </$View>
          <$View style={$styles.row}>
            <$ThemedText type="small">Client state</$ThemedText>
            <$Counter />
          </$View>
          <$View style={$styles.row}>
            <$ThemedText type="small">Learn more</$ThemedText>
            <$Link action={$StackActions.push("HowItWorks")}>
              <$ThemedText type="small" color="tint">
                How it works →
              </$ThemedText>
            </$Link>
          </$View>
        </$ThemedView>
      </$SafeAreaView>
    </$ThemedView>
  )`;
}
