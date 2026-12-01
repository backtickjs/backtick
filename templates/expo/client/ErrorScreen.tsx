import { StatusBar } from "expo-status-bar";
import { getErrorMessage, type FallbackProps } from "react-error-boundary";
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

export function ErrorScreen({ error, resetErrorBoundary }: FallbackProps) {
  const dark = useColorScheme() === "dark";
  const ink = dark ? "#ffffff" : "#000000";
  const paper = dark ? "#000000" : "#ffffff";
  return (
    <View style={[styles.screen, { backgroundColor: paper }]}>
      <StatusBar style="auto" />
      <Text style={[styles.message, { color: ink }]}>
        {__DEV__
          ? getErrorMessage(error)
          : "Something went wrong. Try again later."}
      </Text>
      <Pressable
        style={[styles.button, { backgroundColor: ink }]}
        onPress={() => resetErrorBoundary()}
      >
        <Text style={[styles.label, { color: paper }]}>Retry</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
    padding: 24,
  },
  message: { fontSize: 16, textAlign: "center" },
  button: { borderRadius: 999, paddingHorizontal: 24, paddingVertical: 12 },
  label: { fontSize: 16, fontWeight: "600" },
});
