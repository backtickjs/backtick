import { cs } from "@backtickjs/core";
import { FetchedScreen } from "../components/FetchedScreen.js";
import type { ReactNode } from "react";

const Navigation = cs`require("@react-navigation/native")`;
const NativeStack = cs`require("@react-navigation/native-stack")`;
const SplashScreen = cs`require("expo-splash-screen")`;
const StatusBar = cs`require("expo-status-bar")`;
const React = cs`require("react")`;
const RN = cs`require("react-native")`;

const Stack = cs`$NativeStack.createNativeStackNavigator()`;

export const Navigator = cs`(props: { home: ReactNode }) => {
  const theme =
    $RN.useColorScheme() === "dark"
      ? $Navigation.DarkTheme
      : $Navigation.DefaultTheme;
  return (
    <$RN.View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <$Navigation.NavigationIndependentTree>
        <$Navigation.NavigationContainer
          theme={theme}
          onReady={() => $SplashScreen.hide()}
        >
          <$StatusBar.StatusBar style="auto" />
          <$Stack.Navigator
            screenLayout={({ children }) => (
              <$React.Suspense
                fallback={<$RN.ActivityIndicator style={{ flex: 1 }} />}
              >
                {children}
              </$React.Suspense>
            )}
          >
            <$Stack.Screen name="Home" options={{ headerShown: false }}>
              {() => props.home}
            </$Stack.Screen>
            <$Stack.Screen
              name="HowItWorks"
              options={{ title: "How it works" }}
            >
              {() => <$FetchedScreen src="/how-it-works" />}
            </$Stack.Screen>
          </$Stack.Navigator>
        </$Navigation.NavigationContainer>
      </$Navigation.NavigationIndependentTree>
    </$RN.View>
  );
}`;
