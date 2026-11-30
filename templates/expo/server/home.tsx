import { cs } from "@backtickjs/core";
import { isDevice } from "expo-device" with { backtick: "client" };
import * as SplashScreen from "expo-splash-screen" with { backtick: "client" };
import { Platform } from "react-native" with { backtick: "client" };
import { SafeAreaView } from "react-native-safe-area-context" with {
  backtick: "client",
};
import {
  AnimatedIcon,
  HintRow,
  ThemedText,
  ThemedView,
  WebBadge,
} from "./components.js";
import { BottomTabInset, MaxContentWidth, Spacing } from "./theme.js";

// How to open the developer menu, wherever the app runs.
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
  return (
    <$ThemedText type="small">
      press{" "}
      <$ThemedText type="code">
        {$Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d"}
      </$ThemedText>
    </$ThemedText>
  );
}`;

// The first screen: drawn, it lets the native splash screen go.
export function Home({ origin }: { origin: string }) {
  return cs`(
    <$ThemedView
      style={{ flex: 1, justifyContent: "center", flexDirection: "row" }}
    >
      <$SafeAreaView
        onLayout={() => $SplashScreen.hide()}
        style={{
          flex: 1,
          paddingHorizontal: $Spacing.four,
          alignItems: "center",
          gap: $Spacing.three,
          paddingBottom: $BottomTabInset + $Spacing.three,
          maxWidth: $MaxContentWidth,
        }}
      >
        <$ThemedView
          style={{
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            paddingHorizontal: $Spacing.four,
            gap: $Spacing.four,
          }}
        >
          <$AnimatedIcon origin={$origin} />
          <$ThemedText type="title" style={{ textAlign: "center" }}>
            Welcome to{" "}Expo
          </$ThemedText>
        </$ThemedView>

        <$ThemedText type="code" style={{ textTransform: "uppercase" }}>
          get started
        </$ThemedText>

        <$ThemedView
          type="backgroundElement"
          style={{
            gap: $Spacing.three,
            alignSelf: "stretch",
            paddingHorizontal: $Spacing.three,
            paddingVertical: $Spacing.four,
            borderRadius: $Spacing.four,
          }}
        >
          <$HintRow
            title="Try editing"
            hint={<$ThemedText type="code">server/home.tsx</$ThemedText>}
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
