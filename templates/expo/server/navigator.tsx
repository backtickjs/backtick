import { cs } from "@backtickjs/core";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native" with { backtick: "client" };
import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable" with {
  backtick: "client",
};
import { Suspense, use, type ReactNode } from "react" with {
  backtick: "client",
};
import { StatusBar } from "expo-status-bar" with { backtick: "client" };
import { useColorScheme } from "react-native" with { backtick: "client" };
import { SafeAreaProvider } from "react-native-safe-area-context" with {
  backtick: "client",
};
import { loadBundle } from "./load-bundle.js";
import { Colors } from "./theme.js";

const Tabs = cs`$createNativeBottomTabNavigator()`;

// Each screen is a route of this server, fetched once and kept.
const screens = cs`new Map<string, Promise<ReactNode>>()`;
const FetchedScreen = cs`({ id, url }: { id: string; url: string }) => {
  if (!$screens.has(id)) {
    $screens.set(id, $loadBundle<ReactNode>(url));
  }
  return $use($screens.get(id)!);
}`;

// The app: two tabs, Home and Explore, as Expo's template has them.
const App = cs`({ origin }: { origin: string }) => {
  const dark = $useColorScheme() === "dark";
  const colors = dark ? $Colors.dark : $Colors.light;
  return (
    <$SafeAreaProvider>
      <$StatusBar style={dark ? "light" : "dark"} />
      <$NavigationIndependentTree>
        <$NavigationContainer theme={dark ? $DarkTheme : $DefaultTheme}>
          <$Tabs.Navigator
            screenLayout={({ children }) => <$Suspense>{children}</$Suspense>}
            screenOptions={{
              headerShown: false,
              tabBarStyle: { backgroundColor: colors.background },
              tabBarActiveIndicatorColor: colors.backgroundElement,
              tabBarActiveTintColor: colors.text,
            }}
          >
            <$Tabs.Screen
              name="Home"
              options={{
                tabBarIcon: {
                  type: "image",
                  source: { uri: origin + "/assets/tabIcons/home.png" },
                },
              }}
            >
              {({ route }) => (
                <$FetchedScreen id={route.key} url={origin + "/home"} />
              )}
            </$Tabs.Screen>
            <$Tabs.Screen
              name="Explore"
              options={{
                tabBarIcon: {
                  type: "image",
                  source: { uri: origin + "/assets/tabIcons/explore.png" },
                },
              }}
            >
              {({ route }) => (
                <$FetchedScreen id={route.key} url={origin + "/explore"} />
              )}
            </$Tabs.Screen>
          </$Tabs.Navigator>
        </$NavigationContainer>
      </$NavigationIndependentTree>
    </$SafeAreaProvider>
  );
}`;

export function Navigator({ origin }: { origin: string }) {
  return cs`<$App origin={$origin} />`;
}
