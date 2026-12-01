// Server and client code share this file. Server imports, as usual:
import { cs } from "@backtickjs/core";
import { AnimatedIcon } from "../components/AnimatedIcon.js";
import { HintRow } from "../components/HintRow.js";
import { ThemedText } from "../components/ThemedText.js";
import { ThemedView } from "../components/ThemedView.js";
import { WebBadge } from "../components/WebBadge.js";
import {
  BottomTabInset,
  MaxContentWidth,
  Spacing,
} from "../constants/theme.js";

// Client imports. Use them only inside client scripts, cs`…`, spliced in with $:
import { isDevice } from "expo-device" with { backtick: "client" };
import * as SplashScreen from "expo-splash-screen" with { backtick: "client" };
import { Platform, StyleSheet } from "react-native" with { backtick: "client" };
import { SafeAreaView } from "react-native-safe-area-context" with {
  backtick: "client",
};

// A client value: made once, on the client.
const styles = cs`$StyleSheet.create({
  container: { flex: 1, justifyContent: "center", flexDirection: "row" },
  safeArea: {
    flex: 1,
    paddingHorizontal: $Spacing.four,
    alignItems: "center",
    gap: $Spacing.three,
    paddingBottom: $BottomTabInset + $Spacing.three,
    maxWidth: $MaxContentWidth,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: $Spacing.four,
    gap: $Spacing.four,
  },
  title: { textAlign: "center" },
  code: { textTransform: "uppercase" },
  stepContainer: {
    gap: $Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: $Spacing.three,
    paddingVertical: $Spacing.four,
    borderRadius: $Spacing.four,
  },
})`;

// A client component: it runs on the client, like any React Native component.
const DevMenuHint = cs`() => {
  if ($Platform.OS === "web") {
    return <$ThemedText type="small">use browser devtools</$ThemedText>;
  }
  if ($isDevice) {
    return (
      <$ThemedText type="small">
        shake device or press <$ThemedText type="code">m</$ThemedText> in
        terminal
      </$ThemedText>
    );
  }
  const shortcut = $Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d";
  return (
    <$ThemedText type="small">
      press <$ThemedText type="code">{shortcut}</$ThemedText>
    </$ThemedText>
  );
}`;

// A server component: it runs on your server for each request. Drawn, it hides
// the native splash screen.
export function Home({ origin }: { origin: string }) {
  return cs`(
    <$ThemedView style={$styles.container}>
      <$SafeAreaView
        style={$styles.safeArea}
        onLayout={() => $SplashScreen.hide()}
      >
        <$ThemedView style={$styles.heroSection}>
          <$AnimatedIcon origin={$origin} />
          <$ThemedText type="title" style={$styles.title}>
            Welcome to&nbsp;Expo
          </$ThemedText>
        </$ThemedView>

        <$ThemedText type="code" style={$styles.code}>
          get started
        </$ThemedText>

        <$ThemedView type="backgroundElement" style={$styles.stepContainer}>
          <$HintRow
            title="Try editing"
            hint={
              <$ThemedText type="code">server/screens/Home.tsx</$ThemedText>
            }
          />
          <$HintRow title="Dev tools" hint={<$DevMenuHint />} />
          <$HintRow
            title="Read the docs"
            hint={<$ThemedText type="code">backtickjs.dev</$ThemedText>}
          />
        </$ThemedView>

        {$Platform.OS === "web" ? <$WebBadge origin={$origin} /> : null}
      </$SafeAreaView>
    </$ThemedView>
  )`;
}
