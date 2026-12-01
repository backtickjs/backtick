import { cs } from "@backtickjs/core";
import { FetchedScreen } from "../components/FetchedScreen.js";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native" with { backtick: "client" };
import { createNativeStackNavigator } from "@react-navigation/native-stack" with { backtick: "client" };
import * as SplashScreen from "expo-splash-screen" with { backtick: "client" };
import { StatusBar } from "expo-status-bar" with { backtick: "client" };
import { Suspense, type ReactNode } from "react" with { backtick: "client" };
import {
  ActivityIndicator,
  useColorScheme,
  View,
} from "react-native" with { backtick: "client" };

const Stack = cs`$createNativeStackNavigator()`;

export const Navigator = cs`(props: { home: ReactNode }) => {
  const theme = $useColorScheme() === "dark" ? $DarkTheme : $DefaultTheme;
  return (
    <$View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <$NavigationIndependentTree>
        <$NavigationContainer
          theme={theme}
          onReady={() => $SplashScreen.hide()}
        >
          <$StatusBar style="auto" />
          <$Stack.Navigator
            screenLayout={({ children }) => (
              <$Suspense fallback={<$ActivityIndicator style={{ flex: 1 }} />}>
                {children}
              </$Suspense>
            )}
          >
            <$Stack.Screen name="Home" options={{ headerShown: false }}>
              {() => props.home}
            </$Stack.Screen>
            <$Stack.Screen
              name="HowItWorks"
              options={{ title: "How it works" }}
            >
              {() => <$FetchedScreen url="/how-it-works" />}
            </$Stack.Screen>
          </$Stack.Navigator>
        </$NavigationContainer>
      </$NavigationIndependentTree>
    </$View>
  );
}`;
