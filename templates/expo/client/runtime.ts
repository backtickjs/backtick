import * as BottomTabs from "@react-navigation/bottom-tabs/unstable";
import * as Navigation from "@react-navigation/native";
import * as Device from "expo-device";
import * as ExpoImage from "expo-image";
import * as Symbols from "expo-symbols";
import * as WebBrowser from "expo-web-browser";
import * as Reanimated from "react-native-reanimated";
import { createRuntime } from "@backtickjs/core";
import * as React from "react";
import * as JSXRuntime from "react/jsx-runtime";
import * as ReactNative from "react-native";
import * as SafeArea from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import * as StatusBar from "expo-status-bar";
import installedPackages from "../installed-packages.json";

export const runtime = createRuntime({
  moduleMap: {
    react: React,
    "react/jsx-runtime": JSXRuntime,
    "react-native": ReactNative,
    "react-native-safe-area-context": SafeArea,
    "expo-splash-screen": SplashScreen,
    "expo-status-bar": StatusBar,
    "@react-navigation/native": Navigation,
    "@react-navigation/bottom-tabs/unstable": BottomTabs,
    "react-native-reanimated": Reanimated,
    "expo-image": ExpoImage,
    "expo-symbols": Symbols,
    "expo-device": Device,
    "expo-web-browser": WebBrowser,
  },
  installedPackages,
});
