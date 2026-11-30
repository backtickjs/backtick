import * as SplashScreen from "expo-splash-screen";
import { Suspense, useState, type ReactNode } from "react";
import { loadBundle } from "./load-bundle";

// The native splash screen stays up until the screen hides it.
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [screen] = useState(() => loadBundle<ReactNode>("/"));
  return <Suspense>{screen}</Suspense>;
}
