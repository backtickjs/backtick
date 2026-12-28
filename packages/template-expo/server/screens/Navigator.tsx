import { prelude } from "@backtickjs/core";
import { FetchedScreen } from "../components/FetchedScreen.js";

const cs = prelude`
  import {
    DarkTheme,
    DefaultTheme,
    NavigationContainer,
    NavigationIndependentTree,
  } from "@react-navigation/native";
  import { createNativeStackNavigator } from "@react-navigation/native-stack";
  import * as SplashScreen from "expo-splash-screen";
  import { StatusBar } from "expo-status-bar";
  import { type ReactNode, Suspense } from "react";
  import { ActivityIndicator, useColorScheme, View } from "react-native";
`;

const Stack = cs`createNativeStackNavigator()`;

export const Navigator = cs`(props: { home: ReactNode }) => {
  const theme = useColorScheme() === "dark" ? DarkTheme : DefaultTheme;
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <NavigationIndependentTree>
        <NavigationContainer theme={theme} onReady={() => SplashScreen.hide()}>
          <StatusBar style="auto" />
          <$Stack.Navigator
            screenLayout={({ children }) => (
              <Suspense fallback={<ActivityIndicator style={{ flex: 1 }} />}>
                {children}
              </Suspense>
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
        </NavigationContainer>
      </NavigationIndependentTree>
    </View>
  );
}`;
