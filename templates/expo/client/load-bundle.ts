import Constants from "expo-constants";
import { Platform } from "react-native";
import { runtime } from "./runtime";

const devHost =
  Platform.OS === "web"
    ? window.location.hostname
    : Constants.expoConfig?.hostUri?.split(":")[0];

const origin = devHost
  ? `http://${devHost}:3000` // development
  : "https://api.yourapp.com"; // production

export async function loadBundle<T>(path: string): Promise<Awaited<T>> {
  const url = new URL(path, origin);
  if (url.origin !== origin) {
    throw new Error(`Invalid origin: ${url.origin}`);
  }
  const response = await runtime.fetch<T>(url);
  return runtime.exec(await response.text());
}
