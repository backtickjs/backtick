import { cs, runtime } from "@backtickjs/core";
import type { JSX } from "@backtickjs/jsx-react/jsx-runtime";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native" with { backtick: "client" };
import { createNativeStackNavigator } from "@react-navigation/native-stack" with {
  backtick: "client",
};
import { StatusBar } from "expo-status-bar" with { backtick: "client" };
import { Suspense, use, type ReactNode } from "react" with {
  backtick: "client",
};
import { useColorScheme, View } from "react-native" with {
  backtick: "client",
};

export type Screens = { Home: undefined; HowItWorks: undefined };

const Stack = cs`$createNativeStackNavigator<Screens>()`;

// Each screen it opens is a route of your server, loaded once and kept.
const screens = cs`new Map<string, Promise<ReactNode>>()`;
const FetchedScreen = cs`({ id, url }: { id: string; url: string }) => {
  if (!$screens.has(id)) {
    $screens.set(id, $runtime.load<ReactNode>(url));
  }
  return $use($screens.get(id)!);
}`;

const App = cs`({ home }: { home: ReactNode }) => {
  const theme = $useColorScheme() === "dark" ? $DarkTheme : $DefaultTheme;
  return (
    // Behind the screens, where a back gesture shows through.
    <$View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <$NavigationIndependentTree>
        <$NavigationContainer theme={theme}>
          <$StatusBar style="auto" />
          <$Stack.Navigator
            screenLayout={({ children }) => <$Suspense>{children}</$Suspense>}
          >
            <$Stack.Screen name="Home" options={{ headerShown: false }}>
              {() => home}
            </$Stack.Screen>
            <$Stack.Screen
              name="HowItWorks"
              options={{ title: "How it works" }}
            >
              {({ route }) => (
                <$FetchedScreen id={route.key} url="/how-it-works" />
              )}
            </$Stack.Screen>
          </$Stack.Navigator>
        </$NavigationContainer>
      </$NavigationIndependentTree>
    </$View>
  );
}`;

export function Navigator({ home }: { home: JSX.Element }) {
  return cs`<$App home={$home} />`;
}
