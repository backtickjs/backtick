import { cs } from "@backtickjs/core";
import { Platform } from "react-native" with { backtick: "client" };

// The colors of the app, in light and dark mode, as Expo's template has them.
export const Colors = {
  light: {
    text: "#000000",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    textSecondary: "#60646C",
  },
  dark: {
    text: "#ffffff",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    textSecondary: "#B0B4BA",
  },
};

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = cs`$Platform.select({
  ios: { mono: "ui-monospace" },
  default: { mono: "monospace" },
})`;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
};

// Room for the tab bar, which the screens draw under.
export const BottomTabInset = cs`$Platform.select({ ios: 50, android: 80 }) ??
  0`;

export const MaxContentWidth = 800;
