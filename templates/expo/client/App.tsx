import * as SplashScreen from "expo-splash-screen";
import { Suspense, useState, type ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorScreen } from "./ErrorScreen";
import { runtime } from "./runtime";

// The native splash screen stays up until the screen hides it.
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [screen, setScreen] = useState(() => runtime.load<ReactNode>("/"));
  return (
    <ErrorBoundary
      onError={() => SplashScreen.hide()}
      onReset={() => setScreen(runtime.create().load<ReactNode>("/"))}
      FallbackComponent={ErrorScreen}
    >
      <Suspense>{screen}</Suspense>
    </ErrorBoundary>
  );
}
