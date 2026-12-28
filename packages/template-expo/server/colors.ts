import { prelude } from "@backtickjs/core";

const cs = prelude`
  import { useColorScheme } from "react-native";
`;

// The app's colors in light and dark mode, as Expo's template has them.
export const Colors = {
  light: {
    text: "#000000",
    textSecondary: "#60646C",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    tint: "#208AEF",
  },
  dark: {
    text: "#ffffff",
    textSecondary: "#B0B4BA",
    background: "#000000",
    backgroundElement: "#212225",
    tint: "#3C9FFE",
  },
};

// The colors for the phone's light or dark mode.
export const useColors = cs`() =>
  $Colors[useColorScheme() === "dark" ? "dark" : "light"]`;
