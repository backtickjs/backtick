import { cs } from "@backtickjs/core";
import { useColorScheme } from "react-native" with { backtick: "client" };
import { Colors } from "../constants/theme.js";

// The colors for the phone's light or dark mode.
export const useTheme = cs`() =>
  $Colors[$useColorScheme() === "dark" ? "dark" : "light"]`;
