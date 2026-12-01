import { createRuntime } from "@backtickjs/core";
import Constants from "expo-constants";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as ReactNative from "react-native";
import * as ReactNativeSafeAreaContext from "react-native-safe-area-context";
import * as ExpoSplashScreen from "expo-splash-screen";
import * as ExpoStatusBar from "expo-status-bar";
import * as ReactNavigationNative from "@react-navigation/native";
import * as ReactNavigationNativeStack from "@react-navigation/native-stack";
import installedPackages from "../installed-packages.json";

const devHost =
  ReactNative.Platform.OS === "web"
    ? window.location.hostname
    : Constants.expoConfig?.hostUri?.split(":")[0];

const origin = devHost
  ? `http://${devHost}:3000` // development
  : "https://api.yourapp.com"; // production: your server's URL

export const runtime = createRuntime({
  moduleMap: {
    react: React,
    "react/jsx-runtime": ReactJsxRuntime,
    "react-native": ReactNative,
    "react-native-safe-area-context": ReactNativeSafeAreaContext,
    "expo-splash-screen": ExpoSplashScreen,
    "expo-status-bar": ExpoStatusBar,
    "@react-navigation/native": ReactNavigationNative,
    "@react-navigation/native-stack": ReactNavigationNativeStack,
  },
  installedPackages,
  load: async (input, init, runtime) => {
    const url = new URL(input instanceof Request ? input.url : input, origin);
    if (url.origin !== origin) {
      throw new Error(`Invalid origin: ${url.origin}`);
    }
    const response = await runtime.fetch(url, init);
    return runtime.exec(await response.text());
  },
});
