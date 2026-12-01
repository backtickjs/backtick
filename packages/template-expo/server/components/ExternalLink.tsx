import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { openBrowserAsync } from "expo-web-browser" with { backtick: "client" };
import { Pressable } from "react-native" with { backtick: "client" };

// Opens a page in the in-app browser.
export const ExternalLink = cs`(props: {
  href: string;
  children: ReactNode;
}) => (
  <$Pressable
    style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
    onPress={() => $openBrowserAsync(props.href)}
  >
    {props.children}
  </$Pressable>
)`;
