import { cs } from "@backtickjs/core";
import { Image } from "expo-image" with { backtick: "client" };
import { StyleSheet, View } from "react-native" with { backtick: "client" };
import Animated, { Easing, Keyframe } from "react-native-reanimated" with {
  backtick: "client",
};

const grow = cs`new $Keyframe({
  0: { transform: [{ scale: 5 }] },
  100: { transform: [{ scale: 1 }], easing: $Easing.elastic(0.7) },
})`;
const appear = cs`new $Keyframe({
  0: { transform: [{ scale: 1.3 }], opacity: 0 },
  40: { transform: [{ scale: 1.3 }], opacity: 0, easing: $Easing.elastic(0.7) },
  100: { transform: [{ scale: 1 }], opacity: 1, easing: $Easing.elastic(0.7) },
})`;
const turn = cs`new $Keyframe({
  0: { transform: [{ rotateZ: "0deg" }] },
  100: { transform: [{ rotateZ: "7200deg" }] },
})`;

const styles = cs`$StyleSheet.create({
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 128,
    height: 128,
    zIndex: 100,
  },
  glow: { width: 201, height: 201, position: "absolute" },
  background: {
    borderRadius: 40,
    experimental_backgroundImage: "linear-gradient(180deg, #3C9FFE, #0274DF)",
    width: 128,
    height: 128,
    position: "absolute",
  },
  logo: { justifyContent: "center", alignItems: "center" },
})`;

// Expo's logo, growing into place on a blue tile, with a slowly turning glow.
export const AnimatedIcon = cs`(props: { origin: string }) => (
  <$View style={$styles.iconContainer}>
    <$Animated.View
      entering={$turn.duration(4 * 60 * 1000)}
      style={$styles.glow}
    >
      <$Image
        source={{ uri: props.origin + "/assets/logo-glow.png" }}
        style={{ width: 201, height: 201 }}
      />
    </$Animated.View>
    <$Animated.View entering={$grow.duration(600)} style={$styles.background} />
    <$Animated.View entering={$appear.duration(600)} style={$styles.logo}>
      <$Image
        source={{ uri: props.origin + "/assets/expo-logo.png" }}
        style={{ width: 76, height: 71 }}
      />
    </$Animated.View>
  </$View>
)`;
