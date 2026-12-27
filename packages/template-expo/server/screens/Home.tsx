// Server and client code share this file.
import { cs } from "@backtickjs/core";
import { useColors } from "../colors.js";
import { ThemedText } from "../components/ThemedText.js";
import { ThemedView } from "../components/ThemedView.js";

const Navigation = cs`require("@react-navigation/native")`;
const React = cs`require("react")`;
const RN = cs`require("react-native")`;
const SafeArea = cs`require("react-native-safe-area-context")`;

// A client value: made once, on the client.
const styles = cs`$RN.StyleSheet.create({
  screen: { flex: 1, padding: 24, gap: 16, justifyContent: "center" },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 18,
    marginBottom: 12,
    boxShadow: "0 0 48px 6px rgba(32, 138, 239, 0.45)",
  },
  label: { textTransform: "uppercase", marginTop: 24 },
  card: { padding: 20, gap: 20, borderRadius: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 999 },
})`;

// A client component: it runs on the client, like any React Native component.
const Counter = cs`() => {
  const [count, setCount] = $React.useState(0);
  const colors = $useColors();
  return (
    <$RN.Pressable
      style={[$styles.button, { backgroundColor: colors.tint }]}
      onPress={() => setCount(count + 1)}
    >
      <$ThemedText type="small" style={{ color: "white" }}>
        Tapped {count} {count === 1 ? "time" : "times"}
      </$ThemedText>
    </$RN.Pressable>
  );
}`;

// A server component: it runs on your server for each request.
export function Home({ origin }: { origin: string }) {
  return cs`(
    <$ThemedView style={{ flex: 1 }}>
      <$SafeArea.SafeAreaView style={$styles.screen}>
        <$RN.Image
          source={{ uri: $origin + "/assets/logo.png" }}
          style={$styles.logo}
        />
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
          <$RN.View style={$styles.row}>
            <$ThemedText type="small">Try editing</$ThemedText>
            <$ThemedText type="code">server/screens/Home.tsx</$ThemedText>
          </$RN.View>
          <$RN.View style={$styles.row}>
            <$ThemedText type="small">Client state</$ThemedText>
            <$Counter />
          </$RN.View>
          <$RN.View style={$styles.row}>
            <$ThemedText type="small">Learn more</$ThemedText>
            <$Navigation.Link
              action={$Navigation.StackActions.push("HowItWorks")}
            >
              <$ThemedText type="small" color="tint">
                How it works →
              </$ThemedText>
            </$Navigation.Link>
          </$RN.View>
        </$ThemedView>
      </$SafeArea.SafeAreaView>
    </$ThemedView>
  )`;
}
